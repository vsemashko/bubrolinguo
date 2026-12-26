"""Compare the focus sound in one Polish word against every member of a fixed set.

The worker receives no target index. These are conservative practice hints.
Never turn an ambiguous recording into a correction.
"""
import hashlib
import json
import re
import subprocess
from pathlib import Path

import numpy as np

from pronunciation import FRAME, RATE, Segment, features, prepare, synthesise

INDEX = Path(__file__).resolve().parents[1] / 'public' / 'sound-audio' / 'index.json'
VOICELESS_FRICATIVES = ('kasa', 'prosze', 'sok', 'sala', 'sanie')
# Search only the relevant part of the word for the release. In tacka this excludes t and k.
AFFRICATES = {'plac': (.5, 1), 'tacka': (.2, .65), 'cala': (0, .5), 'czary': (0, .5)}
VOICED_FRICATIVES = ('zebra', 'ziarna', 'koza')
# One encoder per speech worker. Only fixed reference features go into this cache.
_references = {}


def _options(group):
    """Read the same ordered options as the client. A missing trainer cannot break dictation."""
    try:
        rows = json.loads(INDEX.read_text(encoding='utf-8'))[group]
        if not isinstance(rows, list) or not 2 <= len(rows) <= 3:
            return None
        words = [row['word'] for row in rows]
        if not all(isinstance(w, str) and w.isalpha() and len(w) <= 20 for w in words):
            return None
        if group not in VOICELESS_FRICATIVES and any(
            not isinstance(row.get('clip'), str) for row in rows
        ):
            return None
        return rows
    except (OSError, ValueError, KeyError, TypeError):
        return None


def _bundled(clip):
    """Only decode a checked, content-addressed AAC file shipped with this trainer."""
    match = re.fullmatch(r'/sound-audio/([a-f0-9]{20})\.m4a', clip)
    if not match:
        return None
    source = INDEX.parent / (match[1] + '.m4a')
    try:
        if not source.is_file() or source.resolve() != source or source.stat().st_size > 256 * 1024:
            return None
        data = source.read_bytes()
        if hashlib.sha256(data).hexdigest()[:20] != match[1]:
            return None
        pcm = subprocess.run(
            ['ffmpeg', '-v', 'error', '-protocol_whitelist', 'pipe', '-i', 'pipe:0',
             '-t', '2', '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-'],
            input=data, capture_output=True, check=True, timeout=3,
        )
        return np.frombuffer(pcm.stdout, np.float32)
    except (OSError, ValueError, subprocess.SubprocessError):
        return None


def _window(wave, group=None):
    """Locate sustained frication. Include the release or the start of the following vowel."""
    frames = wave.reshape(-1, FRAME)
    power = np.abs(np.fft.rfft(frames * np.hanning(FRAME), axis=1)) ** 2
    hz = np.fft.rfftfreq(FRAME, 1 / RATE)
    high = power[:, hz >= 2000].sum(axis=1)
    if high.sum() < .001 * power.sum():
        return 'uncertain'
    # Telephone-band speech can erase most of an s, making another candidate win by default.
    if power[:, hz >= 4500].sum() < .001 * high.sum():
        return 'bandwidth'
    # Voicing can obscure frication. Keep the consonant together with the vowel transition.
    if group in VOICED_FRICATIVES:
        return slice(0, len(frames))
    # An affricate release can peak sharply between two frames.
    floor = .005 if group in AFFRICATES else .035
    hiss = (high > .55 * power.sum(axis=1)) & (high > floor * high.max())
    spans = np.flatnonzero(np.diff(np.r_[False, hiss, False])).reshape(-1, 2)
    if not len(spans):
        return 'uncertain'
    start, end = max(spans, key=lambda span: span[1] - span[0])
    if end - start < 2:
        return 'uncertain'
    if group == 'plac':  # word-final affricate, with its preceding closure
        return slice(max(0, start - 4), min(len(frames), end + 1))
    if group == 'tacka':  # before k
        return slice(max(0, start - 2), min(len(frames), end + 2))
    if end + 3 > len(frames):
        return 'uncertain'
    return slice(start, end + 3)


def focus_window(wave, group):
    """Return a slice in 20 ms frames, shared by listening examples and spoken comparisons."""
    frames = wave[:len(wave) // FRAME * FRAME].reshape(-1, FRAME)
    if len(frames) < 10:
        return 'short'
    if group in VOICELESS_FRICATIVES:
        return _window(frames)
    # Locate the word independently of the silence on either side of the microphone take.
    energy = np.sqrt(np.mean(frames ** 2, axis=1))
    audible = np.flatnonzero(energy > .035 * max(np.quantile(energy, .98), .4 * energy.max()))
    if len(audible) < 10:
        return 'short'
    start = int(audible[0])
    n = int(audible[-1] + 1 - start)
    # These broad positions include the transitions on either side of the voiced sound.
    if group in AFFRICATES:
        first, last = AFFRICATES[group]
    elif group in ('zebra', 'ziarna', 'laska', 'lata'):
        first, last = 0, .35
    elif group in ('koza', 'pola'):
        first, last = .28, .70
    elif group in ('byc', 'pyl', 'wyje'):
        first, last = .10, .53  # first vowel, before the final ć, ł or je
    else:
        return 'uncertain'
    i, j = start + round(n * first), start + round(n * last)
    if group not in AFFRICATES and group not in VOICED_FRICATIVES:
        return slice(i, j)
    region = _window(frames[i:j], group)
    if isinstance(region, str):
        return region
    return slice(i + region.start, i + region.stop)


def _reference(row, source, group, model):
    value = row[source]
    key = (group, source, value)
    if key not in _references:
        wave = synthesise(value) if source == 'word' else _bundled(value)
        if wave is None:
            return None
        part = prepare(wave)
        if not isinstance(part, Segment):
            return None
        window = focus_window(part.wave, group)
        if not isinstance(window, slice):
            return None
        _references[key] = features(part, model), part.active, window
    return _references[key]


def _similarity(take, reference, group=None):
    """Align the acoustic window separately. The rest of the word only checks the context."""
    from mlx_whisper.timing import dtw

    a, active, window = take
    b, speaking, target = reference
    layers = a @ b.transpose(0, 2, 1)
    whole = layers.mean(axis=0)
    local = whole[window, target]
    i, j = dtw(1 - local)
    left, right = dtw(1 - whole)
    keep = active[left] | speaking[right]
    score = local[i, j].mean()
    if group in AFFRICATES:
        # A release can be only two frames long. Also score the same reference frames where
        # the full-word alignment puts them, to avoid letting a single displaced frame decide.
        aligned = (right >= target.start) & (right < target.stop)
        score = (score + whole[left[aligned], right[aligned]].mean()) / 2
    # The deepest encoder layer helps reject other words with a similar local sound.
    context = np.quantile(layers[-1, left[keep], right[keep]], .15)
    return score, whole[left[keep], right[keep]].mean(), context


def _choose(matches):
    """Abstain on weak evidence, including a near tie unless the whole word corroborates it."""
    if not np.isfinite(matches).all():
        return {'reason': 'uncertain'}
    best, *others = sorted(range(len(matches)), key=lambda i: matches[i][0], reverse=True)
    score, whole, context = matches[best]
    # A shared onset can produce a high average even when the rest is a different word.
    if whole < .50 or context < max(.43, whole - .15):
        return {'reason': 'different'}
    gap = score - matches[others[0]][0]
    support = whole - max(matches[i][1] for i in others)
    if score < .46 or gap < .015 or (gap < .03 and support < .01):
        return {'reason': 'uncertain'}
    return {'choice': best}


def _consensus(voices):
    """Require a decisive match to at least one voice and no conflicting correction."""
    if len(voices) == 1:
        return _choose(voices[0])
    pooled = _choose(np.mean(voices, axis=0))
    if 'choice' in pooled:
        votes = {_choose(scores).get('choice') for scores in voices}
        if votes - {None} != {pooled['choice']}:
            return {'reason': 'uncertain'}
    return pooled


def _faded_out(samples):
    """Some WebM streams end on a frame boundary just as the last vowel reaches silence."""
    if len(samples) % FRAME or np.any(samples[:2 * FRAME]) or np.max(np.abs(samples)) >= .998:
        return False
    # Require a steady fall to quiet over the last four 5 ms intervals. A cut through speech
    # or a recording that is already quiet cannot benefit from an extra frame.
    tail = np.sqrt(np.mean(samples[-FRAME:].reshape(4, -1) ** 2, axis=1))
    if not (tail[0] > .0025 > tail[-1] and np.all(np.diff(tail) < 0)):
        return False
    # Require a periodic vowel just before the fade, even if the room noise also fades out.
    voiced = samples[-3 * FRAME:-FRAME]
    centred = voiced - voiced.mean()
    corr = np.correlate(centred, centred, 'full')[len(centred) - 1:]
    return corr[RATE // 400:RATE // 80].max() > .5 * corr[0]


def compare(samples, group, model):
    """Return one zero-based option, a reason to retry, or None if the set is unavailable."""
    options = _options(group)
    if not options:
        return None
    take = prepare(samples)
    if (not isinstance(take, Segment) and take['reason'] == 'noise'
            and group not in VOICELESS_FRICATIVES and _faded_out(samples)):
        # Re-run all signal checks with one frame of silence after the detected end.
        take = prepare(np.pad(samples, (0, FRAME)))
    if not isinstance(take, Segment):
        return {'reason': take['reason']}
    if len(take.active) > 90:  # These prompts contain a single short word.
        return {'reason': 'long'}
    window = focus_window(take.wave, group)
    if isinstance(window, str):
        return {'reason': window}
    # Keep the original sibilant comparison. A second voice helps with the other contrasts,
    # where a single speaker's vowel transitions can favour the wrong consonant.
    voices = []
    sources = ('word',) if group in VOICELESS_FRICATIVES else ('clip', 'word')
    for source in sources:
        references = []
        for row in options:
            ref = _reference(row, source, group, model)
            if ref is None:
                return None
            references.append(ref)
        voices.append(references)
    sample = features(take, model), take.active, window
    return _consensus([[_similarity(sample, ref, group) for ref in voice] for voice in voices])
