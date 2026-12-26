"""Cut the studio performances using the existing voice environment and ffmpeg.

From apps/learner:
  node --experimental-strip-types scripts/radio-audio.mjs --score |
    .speech/voice-venv/bin/python scripts/radio-mix.py /tmp/radio-audio

The output directory must contain the clean guest takes and their index.json.
Keep the original course-audio files for slow, isolated and clean playback.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import sys

import numpy as np
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from scipy.signal import butter, sosfilt
import soundfile as sf

ROOT = Path(__file__).resolve().parent
PUBLIC = ROOT.parent / 'public'
HZ = 24000
MS = HZ // 1000
ROOMS = ('cafe', 'hall', 'street', 'platform')


def ffmpeg(args, data=None):
    return subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', *args], input=data,
                          stdout=subprocess.PIPE, check=True).stdout


def load_turn(source, tempo):
    # The small pad protects the last consonant through atempo's overlap window.
    filters = ['-af', f'apad=pad_dur=0.15,atempo={tempo}'] if tempo > 1 else []
    pcm = ffmpeg(['-i', str(source), *filters, '-ar', str(HZ), '-ac', '1', '-f', 'f32le', '-'])
    w = np.frombuffer(pcm, np.float32)
    frame = 10 * MS
    power = (w[:len(w) // frame * frame].reshape(-1, frame) ** 2).mean(axis=1)
    heard = np.flatnonzero(power > max(power.max() * .000015, 1e-8))
    if not len(heard):
        raise ValueError(f'Silent turn in {source}')
    a, b = max(0, heard[0] - 6) * frame, (heard[-1] + 10) * frame
    return fade(w[a:b].copy(), 5, 6)


def fade(x, start, end):
    for w, ms in [(x, start), (x[::-1], end)]:
        n = min(len(x) // 2, ms * MS)
        w[:n] *= np.sin(np.linspace(0, np.pi / 2, n)) ** 2
    return x


def colour(w, channel):
    # A little direct sound keeps consonants audible through the handset.
    low, high = (190, 5350) if channel == 'phone' else (230, 6200)
    band = sosfilt(butter(3, [low, high], btype='band', fs=HZ, output='sos'), w)
    shaped = .24 * w + .76 * band
    if channel == 'pa':
        for length, volume in [(32, .11), (71, .06)]:
            shaped[length * MS:] += volume * band[:-length * MS]
    return shaped * np.sqrt((w @ w) / max(shaped @ shaped, .00001))


def write_mix(out, task, samples):
    # Only reduce short peaks that the mix pushed too near clipping.
    gain = np.minimum(1, .77 / np.maximum(np.abs(samples), 1e-8))
    samples *= uniform_filter1d(minimum_filter1d(gain, 20 * MS), 10 * MS)
    tmp = out / (task + '.tmp.m4a')
    ffmpeg(['-f', 'f32le', '-ar', str(HZ), '-ac', '1', '-i', '-', '-map_metadata', '-1',
            '-c:a', 'aac', '-b:a', '48k', '-movflags', '+faststart', '-y', str(tmp)],
           samples.astype('float32').tobytes())
    name = task + '-' + hashlib.sha256(tmp.read_bytes()).hexdigest()[:20] + '.m4a'
    tmp.replace(out / name)
    return '/radio-audio/' + name


def render(out, clips, rooms, task, scene):
    lines, mix = scene['lines'], scene['mix']
    # Across the two topics the pace picks up and answers come in sooner.
    step = (int(task[2]) - 1) * 5 + int(task[4]) - 1
    turns, starts = [], []
    cursor = 0
    for i, (who, text) in enumerate(lines):
        src = clips[json.dumps([who, text], ensure_ascii=False, separators=(',', ':'))]
        # The narrator and short exclamations keep their original tempo.
        tempo = 1 if who == 'narrator' or len(text) < 22 else 1 + .007 * step
        if text.endswith('!') and len(text) > 40:
            tempo += .025
        w = load_turn(src, round(tempo, 3))
        for effect in ('phone', 'pa'):
            if i in mix.get(effect, []):
                w = colour(w, effect)
        if i:
            previous = lines[i - 1][1]
            # Let interruptions meet on the outgoing breath. Keep an audible beat
            # before a considered reply, and room for the punch line.
            gap = 152 - step * 11
            if previous.endswith('?'):
                gap += 52
            if i == len(lines) - 1 and len(text) < 38:
                gap += 80
            if i in mix.get('cutIn', []):
                gap = 35 if task in ("t02u2l4.08", "t02u4l4.08") else -85 - 4 * step
            elif previous.endswith('…'):
                gap = -30
            cursor += gap * MS
        starts.append(cursor // MS)
        turns.append(w)
        cursor += len(w)

    samples = np.zeros(cursor + 80 * MS, dtype='float32')
    for start, w in zip(starts, turns):
        begin = start * MS
        samples[begin:begin + len(w)] += w

    for room, tone in rooms.items():
        if room not in mix:
            continue
        first, last = mix[room][0], mix[room][-1]
        a = starts[first] * MS
        b = starts[last] * MS + len(turns[last])
        size = min(b - a, len(tone))
        # One short burst of real room tone, never a repeated loop.
        offset = min(len(tone) - size, MS * (370 if room == 'platform' else 60 * step))
        bed = fade(tone[offset:offset + size].copy(), 85, 420)
        # Beds are mastered at -23 LUFS. Even late in the course they sit at
        # least 18 dB under the voices. Duck them a little further during speech.
        energy = uniform_filter1d(np.abs(samples[a:a + size]), 120 * MS)
        duck = 1 - .38 * np.clip(energy / .024, 0, 1)
        samples[a:a + size] += bed * (10 ** ((-22 + .65 * step) / 20)) * duck

    return {'url': write_mix(out, task, samples), 'starts': starts, 'ms': len(samples) // MS,
            'script': scene['script'], 'effects': any(k != 'cutIn' for k in mix)}


def main():
    out = Path(sys.argv[1])
    score = json.load(sys.stdin)
    clips = {}
    for folder in (PUBLIC / 'course-audio', out):
        for key, url in json.loads((folder / 'index.json').read_text()).items():
            clips[key] = folder / Path(url).name
    rooms = {}
    for room in ROOMS:
        tone, hz = sf.read(ROOT / 'radio-rooms' / (room + '.flac'), dtype='float32')
        assert hz == HZ and tone.ndim == 1
        rooms[room] = tone
    tracks = {task: render(out, clips, rooms, task, scene) for task, scene in score.items()}
    (out / 'tracks.json').write_text(json.dumps(tracks, indent=2) + '\n')
    print(f'Edited {len(tracks)} scenes')


if __name__ == '__main__':
    main()
