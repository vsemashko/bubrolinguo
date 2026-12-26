"""Makes the sample of a voice ready for course-voices.py, so that all sound like one studio.

  python scripts/voice-sample.py <a recording> scripts/voices/<name>.flac

A voice is copied with everything around it. Hiss and whistles of the sample come back in every
line, a dull sample makes dull lines, and without silence at its end the last syllable slips into
the next line: „Siema!” after „…piętnaście” came out as „Cie siema!”.
"""
import subprocess
import sys

import numpy as np
import soundfile as sf
from scipy.signal import firwin2, istft, stft

RATE = 24000
SILENCE = 0.35
# The share of each band in the sound, in decibels: what Karolina and Bociana have by themselves.
BANDS = [(80, 300, -5), (300, 1000, -3.5), (1000, 2500, -8), (2500, 5000, -13), (5000, 8000, -17)]
MOST = 6

source, target = sys.argv[1:3]
sound = subprocess.run(
    ['ffmpeg', '-loglevel', 'error', '-i', source, '-ac', '1', '-ar', str(RATE)]
    + ['-af', 'highpass=f=60', '-f', 'f32le', '-'],
    capture_output=True,
    check=True,
).stdout
wave = np.frombuffer(sound, np.float32)

# What is there in the pauses as well is not the voice.
hertz, _, bins = stft(wave, RATE, nperseg=1024, noverlap=768)
size = np.abs(bins)
level = (size**2).sum(0)
pauses = size[:, level <= np.percentile(level, 12)].mean(1, keepdims=True)
keep = np.clip(1 - (2.2 * pauses / (size + 1e-9)) ** 2, 0.03, 1)
keep = np.apply_along_axis(lambda row: np.convolve(row, np.ones(3) / 3, 'same'), 1, keep)
wave = istft(bins * keep, RATE, nperseg=1024, noverlap=768)[1]

# Half of the way to the common tone: the voices are to share a room and not to become alike.
spoken = (size[:, level > np.percentile(level, 50)] ** 2).mean(1)
at, gain = [0], []
for low, high, wanted in BANDS:
    share = 10 * np.log10(spoken[(hertz >= low) & (hertz < high)].sum() / spoken.sum())
    # A high voice has nothing down there, and turning it up would bring only rumble.
    gain.append(0 if share < -20 and low < 100 else np.clip((wanted - share) / 2, -MOST, MOST))
    at.append((low * high) ** 0.5)
print('turned by', [round(float(g), 1) for g in gain], 'dB')
curve = 10 ** (np.array([gain[0], *gain, gain[-1]]) / 20)
wave = np.convolve(wave, firwin2(513, [*at, RATE / 2], curve, fs=RATE), 'same')

loud = np.flatnonzero(np.abs(wave) > np.abs(wave).max() * 0.02)
wave = wave[max(0, loud[0] - RATE // 20) : loud[-1] + RATE // 8]
edge = np.linspace(0, 1, RATE // 100)
wave[: len(edge)] *= edge
wave[-len(edge) :] *= edge[::-1]
wave = wave / np.abs(wave).max() * 0.7
sf.write(target, np.concatenate([wave, np.zeros(int(RATE * SILENCE))]), RATE, subtype='PCM_16')
