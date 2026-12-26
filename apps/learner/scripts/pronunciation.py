"""Coarse acoustic feedback for a Polish take. No decoding of the learner's words here.

The transcription can select a reference. Only the two waveforms enter the comparison.
The intermediate representations come from the already loaded mlx-whisper 0.4.3 encoder.
"""
import re
import subprocess
import tempfile
import wave
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

import numpy as np

RATE = 16000
FRAME = 320  # one Whisper encoder step, 20 ms
MAX_FRAMES = 1500
SAY = '/usr/bin/say'
VOICE = 'Zosia'
PHRASE = re.compile(r'[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż ]{1,320}')


@dataclass
class Segment:
    wave: np.ndarray
    active: np.ndarray


def unclear(reason):
    return {'band': 'unclear', 'reason': reason}


def prepare(samples):
    """Reject unreliable input before synthesis. Ignore a quiet lead-in and trailing silence."""
    if len(samples) < FRAME * 10:
        return unclear('short')
    if not np.isfinite(samples).all():
        return unclear('uncertain')
    frames = samples[:len(samples) // FRAME * FRAME].reshape(-1, FRAME)
    energy = np.sqrt(np.mean(frames ** 2, axis=1))
    peak = max(np.quantile(energy, .98), np.max(energy) * .4)
    if peak < .0025:
        return unclear('quiet')
    active = energy > peak * .035
    audible = np.flatnonzero(active)
    if len(audible) < 10:
        return unclear('short')
    peak = np.quantile(energy[active], .98)
    start = max(0, audible[0] - 2)
    end = min(len(frames), audible[-1] + 3)
    if end - start > MAX_FRAMES:
        return unclear('long')
    speech = frames[start:end].reshape(-1)
    # Reject clipping and steady background noise. Gain by itself is not a pronunciation feature.
    if np.mean(np.abs(speech) >= .998) > .01 or np.quantile(energy[start:end], .15) > peak * .35:
        return unclear('noise')
    return Segment((speech * (.15 / peak)).astype(np.float32), active[start:end])


@lru_cache(maxsize=1)
def has_voice():
    voices = subprocess.run([SAY, '-v', '?'], capture_output=True, check=True, timeout=4)
    return any(s.split()[:2] == [VOICE, 'pl_PL'] for s in voices.stdout.decode().splitlines())


def synthesise(text):
    """Only the Polish reference is rendered to a private, temporary file. No learner audio."""
    if not PHRASE.fullmatch(text) or not 1 <= len(text.split()) <= 50 or not has_voice():
        return None
    with tempfile.TemporaryDirectory(prefix='bubrolinguo-reference-') as folder:
        path = Path(folder) / 'reference.wav'
        subprocess.run(
            [SAY, '-v', VOICE, '-r', '170', '-o', str(path), '--data-format=LEI16@16000'],
            input=text.encode('utf-8'), check=True, capture_output=True, timeout=5,
        )
        with wave.open(str(path)) as f:
            if (f.getnchannels(), f.getframerate(), f.getsampwidth()) != (1, RATE, 2):
                return None
            return np.frombuffer(f.readframes(f.getnframes()), '<i2').astype('f') / 32768


def features(segment, model):
    """Extract acoustic frames at three depths, removing each voice's average and gain."""
    import mlx.core as mx
    import mlx.nn as nn
    from mlx_whisper.audio import log_mel_spectrogram

    count = len(segment.active)
    size = min(MAX_FRAMES, max(300, ((count + 124) // 100) * 100))
    mel = log_mel_spectrogram(segment.wave, n_mels=model.dims.n_mels, padding=(size-count) * FRAME)
    encoder = model.encoder
    # Short requests do not need the full thirty-second window or the text decoder.
    x = nn.gelu(encoder.conv1(mel[None].astype(mx.float16)))
    x = nn.gelu(encoder.conv2(x)) + encoder._positional_embedding[:size]
    layers = []
    for depth, block in enumerate(encoder.blocks[:26], 1):
        x, _, _ = block(x)
        if depth in (15, 21, 26):
            layers.append(x[0, :count])
    frames = np.array(mx.stack(layers), dtype=np.float32)
    frames -= frames[:, segment.active].mean(axis=1, keepdims=True)
    return frames / np.maximum(np.linalg.norm(frames, axis=-1, keepdims=True), 1e-6)


def aligned(take, reference, model):
    """Dynamic time warping lets two speakers say the same sounds at different speeds."""
    from mlx_whisper.timing import dtw

    a, b = features(take, model), features(reference, model)
    similarities = (a @ b.transpose(0, 2, 1)).mean(axis=0)
    left, right = dtw(1 - similarities)
    include = take.active[left] | reference.active[right]
    match = similarities[left, right]
    # One value per reference frame, including frames traversed more than once.
    local = np.bincount(right, weights=match) / np.maximum(1, np.bincount(right))
    return match[include], local


def classify(matches, single):
    """Broad practice bands calibrated on different synthetic voices, never exam percentages."""
    if len(matches) < 10 or not np.isfinite(matches).all():
        return 'unclear'
    mean = matches.mean()
    weak = np.quantile(matches, .15)
    if mean < .33 or weak < .025:
        return 'unclear'
    # A shared vowel can dominate a short word. Reserve the top band for a stronger match.
    if mean >= (.69 if single else .575) and weak >= (.50 if single else .39):
        return 'close'
    if mean >= .48 and weak >= .225:
        return 'fair'
    return 'practice'


def word_spans(reference, text, model, tokenizer):
    """Align the known synthetic reference only. Skip uncertain word boundaries."""
    import mlx.core as mx
    from mlx_whisper.audio import log_mel_spectrogram
    from mlx_whisper.timing import find_alignment

    n = len(reference.active)
    mel = log_mel_spectrogram(reference.wave, n_mels=model.dims.n_mels, padding=(MAX_FRAMES-n)*FRAME)
    timing = find_alignment(model, tokenizer, tokenizer.encode(' ' + text), mel.astype(mx.float16), n*2)
    if [w.word.strip() for w in timing] != text.split():
        return []
    spans = [(round(w.start * 50), round(w.end * 50)) for w in timing]
    if spans and n - spans[-1][1] <= 20:
        spans[-1] = (spans[-1][0], n)
    return spans


def focus_word(local, spans):
    """Suggest one local contrast, never guess a faulty phoneme from spelling."""
    if not spans:
        return None
    typical = np.median(local)
    candidates = []
    for i, (start, end) in enumerate(spans):
        if 0 <= start <= end - 7 and end <= len(local):
            score = np.mean(local[start:end])
            if score < .41 and typical - score > .15:
                candidates.append((score, i))
    return min(candidates)[1] if candidates else None


def assess(samples, text, model, tokenizer):
    """Return neutral feedback for weak signals, unrelated phrases, or missing support."""
    take = prepare(samples)
    if not isinstance(take, Segment):
        return take
    if len(text.replace(' ', '')) < 3:
        return unclear('short')
    rendered = synthesise(text)
    if rendered is None:
        return None
    reference = prepare(rendered)
    if not isinstance(reference, Segment):
        return unclear('long' if reference['reason'] == 'long' else 'uncertain')
    if not .40 <= take.active.sum() / reference.active.sum() <= 2.5:
        return unclear('different')
    matches, local = aligned(take, reference, model)
    single = ' ' not in text
    band = classify(matches, single)
    if single and band == 'practice' and len(take.active) < 32:
        return unclear('uncertain')
    if band == 'unclear':
        return unclear('different')
    result = {'band': band}
    if not single and band != 'close':
        word = focus_word(local, word_spans(reference, text, model, tokenizer))
        if word is not None:
            result['word'] = int(word)
    return result
