"""Speaks the lines of the course in the voices of the characters, on this Mac.

  node --experimental-strip-types scripts/course-voices.mjs --missing t01u1 \
    | python scripts/course-voices.py <model of VoxCPM2> <model of Whisper> [<folder of the samples>]

It reads one line per row, ["rudek", "Nie dam rady."], says it after the sample of the speaker, lets
Whisper write it down again, and tries another time when a word has come out wrong. What fails every
time gets no recording: the voice of the browser reads it. It can be stopped and started again.
"""
import difflib
import hashlib
import json
import pathlib
import re
import subprocess
import sys
import time

import mlx.core as mx
import numpy as np
import soundfile as sf
from mlx_audio.tts.utils import load
from mlx_whisper import transcribe
from mlx_whisper.tokenizer import get_tokenizer
from scipy.signal import resample_poly

here = pathlib.Path(__file__).resolve().parent
out = here.parent / 'public' / 'course-audio'
speaker, listener = sys.argv[1:3]
samples = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else here / 'voices'
TRIES = 5
# Letters per second: slower is a drawl or an echo, faster has swallowed something.
PACE = (5.5, 24)
# A line may be higher or lower than the sample, but somebody else must not say it.
DRIFT = 1.5

said_by = json.loads((samples / 'voices.json').read_text())
index = out / 'index.json'
clips = json.loads(index.read_text()) if index.exists() else {}
known = get_tokenizer(multilingual=True, num_languages=100, language='pl', task='transcribe')
digits = [t for t in range(known.eot) if any(c in '0123456789%' for c in known.decode([t]))]
voice = load(speaker)
rate = voice.sample_rate


def words(text):
    return re.findall(r'\w+', text.lower())


def heard(wave):
    small = resample_poly(wave, 1, rate // 16000).astype(np.float32)
    text = transcribe(
        small,
        path_or_hf_repo=listener,
        language='pl',
        temperature=0.0,
        condition_on_previous_text=False,
        suppress_tokens=[-1, *digits],
    )['text']
    return text.strip()


def pitch(wave):
    """The usual height of a voice in hertz, or nothing for a whisper."""
    small = resample_poly(wave, 1, rate // 8000)
    size, found = 512, []
    frames = np.lib.stride_tricks.sliding_window_view(small, size)[::128]
    loud = (frames**2).mean(1)
    for frame in frames[loud > np.median(loud)]:
        frame = frame - frame.mean()
        same = np.correlate(frame, frame, 'full')[size - 1 :]
        same = same / (same[0] + 1e-9) / (1 - np.arange(size) / size + 1e-3)
        lags = np.arange(8000 // 520, 8000 // 60)
        best = same[lags].max()
        if best > 0.55:
            # The shortest lag that is nearly as good, or the voice seems an octave too low.
            found.append(8000 / lags[np.argmax(same[lags] > 0.88 * best)])
    return float(np.median(found)) if len(found) > 5 else None


def usual(who):
    if who not in heights:
        wave, _ = sf.read(samples / (who + '.flac'), dtype='float32')
        heights[who] = pitch(resample_poly(wave, rate // 24000, 1))
    return heights[who]


heights = {}


def trimmed(wave):
    """Without the silence around the voice, and as loud as every other line."""
    step = rate // 100
    level = np.sqrt((wave[: len(wave) // step * step].reshape(-1, step) ** 2).mean(1))
    loud = np.flatnonzero(level > max(level.max() * 0.02, 0.002))
    if not len(loud):
        return wave[:0]
    wave = wave[max(0, loud[0] - 6) * step : (loud[-1] + 13) * step].copy()
    voiced = level[level > level.max() * 0.15]
    wave *= min(0.1 / np.sqrt((voiced**2).mean()), 0.84 / np.abs(wave).max())
    edge = np.linspace(0, 1, step)
    wave[:step] *= edge
    wave[-step:] *= edge[::-1]
    return wave


def attempt(who, text, seed):
    mx.random.seed(seed)
    sample = str(samples / (who + '.flac'))
    spoken = re.sub('[„”]', '', text)
    made = next(
        voice.generate(
            text=spoken, ref_audio=sample, prompt_audio=sample, prompt_text=said_by[who]
        )
    )
    wave = trimmed(np.array(made.audio, dtype=np.float32).reshape(-1))
    if not len(wave):
        return 0, wave, ''
    back = heard(wave)
    # „no to” and „noto” sound the same, so the letters count and not the gaps between them.
    match = difflib.SequenceMatcher(None, ''.join(words(text)), ''.join(words(back))).ratio()
    letters = len(''.join(words(text)))
    pace = letters / (len(wave) / rate)
    if letters > 12 and not PACE[0] < pace < PACE[1]:
        match *= 0.8
    height, own = pitch(wave), usual(who)
    if height and own and not own / DRIFT < height < own * DRIFT:
        match *= 0.85
    return match, wave, back


def save(who, text, wave):
    made = subprocess.run(
        ['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', 'pipe:0']
        + ['-ar', '24000', '-c:a', 'aac', '-b:a', '40k', '-movflags', '+faststart', '-y', str(out / 'new.m4a')],
        input=wave.astype(np.float32).tobytes(),
        check=True,
    )
    assert made.returncode == 0
    data = (out / 'new.m4a').read_bytes()
    name = f'{who}-{hashlib.sha256(data).hexdigest()[:20]}.m4a'
    (out / 'new.m4a').rename(out / name)
    clips[json.dumps([who, text], ensure_ascii=False, separators=(',', ':'))] = '/course-audio/' + name
    index.with_suffix('.new').write_text(json.dumps(clips, ensure_ascii=False, indent=1) + '\n')
    index.with_suffix('.new').rename(index)


out.mkdir(parents=True, exist_ok=True)
lines = [json.loads(row) for row in sys.stdin if row.strip()]
begun = time.time()
failed = []
for n, (who, text) in enumerate(lines, 1):
    best = (0, None, '')
    for seed in range(1, TRIES + 1):
        tried = attempt(who, text, seed)
        best = max(best, tried, key=lambda x: x[0])
        if best[0] >= 0.97:
            break
    if best[0] >= 0.9:
        save(who, text, best[1])
    else:
        failed.append([who, text, best[2], round(best[0], 2)])
    if n % 10 == 0 or n == len(lines):
        left = (time.time() - begun) / n * (len(lines) - n) / 60
        print(f'{n} of {len(lines)}, {len(failed)} failed, {left:.0f} minutes left', flush=True)
for row in failed:
    print('failed', json.dumps(row, ensure_ascii=False), flush=True)
