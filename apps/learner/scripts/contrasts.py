"""Compare the sibilant in one Polish word against every member of a fixed set.

The worker receives no target index. These are conservative practice hints for s, sz and ś.
Never turn an ambiguous recording into a correction.
"""
import json
from pathlib import Path

import numpy as np

from pronunciation import FRAME, RATE, Segment, features, prepare, synthesise

INDEX = Path(__file__).resolve().parents[1] / 'public' / 'sound-audio' / 'index.json'
# One encoder per speech worker. Only fixed reference features go into this cache.
_references = {}


def _words(group):
    """Read the same ordered options as the client. A missing trainer cannot break dictation."""
    try:
        rows = json.loads(INDEX.read_text(encoding='utf-8'))[group]
        if not isinstance(rows, list) or not 2 <= len(rows) <= 3:
            return None
        words = [row['word'] for row in rows]
        if not all(isinstance(w, str) and w.isalpha() and len(w) <= 20 for w in words):
            return None
        return words
    except (OSError, ValueError, KeyError, TypeError):
        return None


def _window(wave):
    """Locate a sustained burst of frication, retaining 60 ms of the transition to the vowel."""
    frames = wave.reshape(-1, FRAME)
    power = np.abs(np.fft.rfft(frames * np.hanning(FRAME), axis=1)) ** 2
    hz = np.fft.rfftfreq(FRAME, 1 / RATE)
    high = power[:, hz >= 2000].sum(axis=1)
    if high.sum() < .001 * power.sum():
        return 'uncertain'
    # Telephone-band speech can erase most of an s, making another candidate win by default.
    if power[:, hz >= 4500].sum() < .001 * high.sum():
        return 'bandwidth'
    hiss = (high > .55 * power.sum(axis=1)) & (high > .035 * high.max())
    spans = np.flatnonzero(np.diff(np.r_[False, hiss, False])).reshape(-1, 2)
    if not len(spans):
        return 'uncertain'
    start, end = max(spans, key=lambda span: span[1] - span[0])
    if end - start < 2 or end + 3 > len(frames):
        return 'uncertain'
    return slice(start, end + 3)


def _reference(word, model):
    if word not in _references:
        wave = synthesise(word)
        if wave is None:
            return None
        part = prepare(wave)
        if not isinstance(part, Segment):
            return None
        window = _window(part.wave)
        if not isinstance(window, slice):
            return None
        _references[word] = features(part, model), part.active, window
    return _references[word]


def _similarity(take, reference):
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
    # The deepest encoder layer helps reject other words with a similar hiss.
    context = np.quantile(layers[-1, left[keep], right[keep]], .15)
    return local[i, j].mean(), whole[left[keep], right[keep]].mean(), context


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


def compare(samples, group, model):
    """Return one zero-based option, a reason to retry, or None if the set is unavailable."""
    words = _words(group)
    if not words:
        return None
    take = prepare(samples)
    if not isinstance(take, Segment):
        return {'reason': take['reason']}
    if len(take.active) > 90:  # These prompts contain a single short word.
        return {'reason': 'long'}
    window = _window(take.wave)
    if isinstance(window, str):
        return {'reason': window}
    references = []
    for word in words:
        ref = _reference(word, model)
        if ref is None:
            return None
        references.append(ref)
    sample = features(take, model), take.active, window
    return _choose([_similarity(sample, ref) for ref in references])
