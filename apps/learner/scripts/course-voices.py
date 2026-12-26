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
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from scipy.signal import lfilter, resample_poly

here = pathlib.Path(__file__).resolve().parent
out = here.parent / 'public' / 'course-audio'
speaker, listener = sys.argv[1:3]
samples = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else here / 'voices'
TRIES = 6
# How much of a line Whisper has to hear for the first try to be good enough.
SURE = 0.97
# Letters per second: slower is a drawl or an echo, faster has swallowed something.
PACE = (5.5, 24)
# A line may be higher or lower than the sample, but somebody else must not say it.
DRIFT = 1.5
# How loud every line is, in LUFS: as the ear hears it, so a dark voice does not seem further away.
LOUD = -21
# What is left of a gasp between two words.
QUIET = 0.4
# What the model reads wrongly as it is written: „Dzejson” came out as „Dzejason”.
SPELL = {'Dzejson': 'Jason'}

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
    told = transcribe(
        small,
        path_or_hf_repo=listener,
        language='pl',
        temperature=0.0,
        condition_on_previous_text=False,
        suppress_tokens=[-1, *digits],
        word_timestamps=True,
    )
    spans = [(w['start'], w['end']) for part in told['segments'] for w in part['words']]
    return told['text'].strip(), spans


def begins(wave, spoken):
    """Whether the first word is whole.

    In a sentence Whisper guesses it from the rest: „Fąwinien, jeżeli…” is written down as
    „Powinien, jeżeli…”. When it gets only the beginning, it writes what it hears.
    """
    wanted = ''.join(words(spoken))
    first = len((words(spoken) or [''])[0])
    for seconds in (0.6, 0.9):
        start = np.concatenate([wave[: int(seconds * rate)], np.zeros(rate // 2, np.float32)])
        told = ''.join(words(heard(start)[0]))
        size = min(len(told), len(wanted), max(first, 5), 8)
        if size > 1:
            same = difflib.SequenceMatcher(None, wanted[:size], told[:size]).ratio()
            if same >= 0.8:
                return True
    return False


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


def loudness(wave):
    """In LUFS after ITU-R BS.1770, for one channel of 48 kHz."""
    assert rate == 48000
    heard = lfilter(
        [1.53512485958697, -2.69169618940638, 1.19839281085285],
        [1, -1.69065929318241, 0.73248077421585],
        wave,
    )
    heard = lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], heard)
    size = min(len(heard), rate * 2 // 5)
    power = (np.lib.stride_tricks.sliding_window_view(heard, size)[:: rate // 10] ** 2).mean(1)
    power = power[power > 1e-7]
    if not len(power):
        return -70.0
    # Pauses do not count.
    return -0.691 + 10 * np.log10(power[power > power.mean() * 0.1].mean())


def held(wave, top=0.84):
    """Turns down only the peaks, for 10 ms each: a rough voice has high ones and would stay too quiet."""
    size = rate // 100
    gain = np.minimum(1, top / np.maximum(np.abs(wave), 1e-9))
    return (wave * uniform_filter1d(minimum_filter1d(gain, size), size)).astype(np.float32)


def trimmed(wave):
    """Without the silence around the voice, and as loud as every other line."""
    step = rate // 100
    level = np.sqrt((wave[: len(wave) // step * step].reshape(-1, step) ** 2).mean(1))
    loud = np.flatnonzero(level > max(level.max() * 0.02, 0.002))
    if not len(loud):
        return wave[:0]
    # The last consonant of „list” or „piątek” is a faint click after a gap, so look for it.
    after = level[loud[-1] : loud[-1] + 40] > max(level.max() * 0.004, 0.0004)
    end = loud[-1] + max(13, np.flatnonzero(after)[-1] + 4)
    wave = wave[max(0, loud[0] - 6) * step : end * step].copy()
    wave = held(wave * 10 ** ((LOUD - loudness(wave)) / 20))
    edge = np.linspace(0, 1, step)
    wave[:step] *= edge
    wave[-step:] *= edge[::-1]
    return wave


def calm(wave, spans):
    """Softens the gasps between two words, and the noise there. Words stay as they are."""
    gain = np.ones(len(wave), dtype=np.float32)
    ramp = rate // 25
    for (_, end), (start, _) in zip([(0, -0.06), *spans], spans):
        # Whisper is not exact: a margin keeps the last sound of a word and the first of the next.
        a, b = max(0, int((end + 0.09) * rate)), int((start - 0.06) * rate)
        if b - a < 3 * ramp or (pitch(wave[a:b]) if b - a > rate // 6 else None):
            continue
        gain[a:b] = QUIET
        gain[a : a + ramp] = np.linspace(1, QUIET, ramp)
        gain[b - ramp : b] = np.linspace(QUIET, 1, ramp)
    return wave * gain


def attempt(who, text, seed):
    mx.random.seed(seed)
    sample = str(samples / (who + '.flac'))
    spoken = re.sub('[„”]', '', text)
    for written, read in SPELL.items():
        spoken = spoken.replace(written, read)
    made = next(
        voice.generate(
            text=spoken, ref_audio=sample, prompt_audio=sample, prompt_text=said_by[who]
        )
    )
    wave = trimmed(np.array(made.audio, dtype=np.float32).reshape(-1))
    if not len(wave):
        return 0, wave, ''
    back, spans = heard(wave)
    # „no to” and „noto” sound the same, so the letters count and not the gaps between them.
    match = difflib.SequenceMatcher(None, ''.join(words(spoken)), ''.join(words(back))).ratio()
    letters = len(''.join(words(spoken)))
    pace = letters / (len(wave) / rate)
    if letters > 12 and not PACE[0] < pace < PACE[1]:
        match *= 0.8
    height, own = pitch(wave), usual(who)
    if height and own and not own / DRIFT < height < own * DRIFT:
        match *= 0.85
    if match >= SURE and not begins(wave, spoken):
        match *= 0.93
    return match, calm(wave, spans), back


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
failed, doubtful = [], []
for n, (who, text) in enumerate(lines, 1):
    best = (0, None, '')
    for seed in range(1, TRIES + 1):
        tried = attempt(who, text, seed)
        best = max(best, tried, key=lambda x: x[0])
        if best[0] >= SURE:
            break
    if best[0] >= 0.9:
        save(who, text, best[1])
        if best[0] < SURE:
            doubtful.append([who, text, best[2], round(best[0], 2)])
    else:
        failed.append([who, text, best[2], round(best[0], 2)])
    if n % 10 == 0 or n == len(lines):
        left = (time.time() - begun) / n * (len(lines) - n) / 60
        print(f'{n} of {len(lines)}, {len(failed)} failed, {left:.0f} minutes left', flush=True)
for word, rows in (('listen to', doubtful), ('failed', failed)):
    for row in rows:
        print(word, json.dumps(row, ensure_ascii=False), flush=True)
