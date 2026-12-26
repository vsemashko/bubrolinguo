"""Rebuild the short listening examples from the fixed, public sound-trainer recordings."""
import hashlib
import json
from pathlib import Path
import subprocess

import numpy as np

from contrasts import INDEX, _window
from pronunciation import FRAME, RATE


def fragment(clip):
    """Keep the fricative and the start of the vowel. Fade the cut and leave a beat between clips."""
    source = INDEX.parent / Path(clip).name
    samples = np.frombuffer(subprocess.check_output([
        'ffmpeg', '-v', 'error', '-i', str(source), '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-',
    ]), np.float32)
    region = _window(samples[:len(samples) // FRAME * FRAME])
    if not isinstance(region, slice):
        raise ValueError(f'No clear fricative in {source.name}')
    start = max(0, region.start * FRAME / RATE - .008)
    length = region.stop * FRAME / RATE - start
    filters = (f'atrim=start={start}:duration={length},asetpts=PTS-STARTPTS,'
               f'afade=t=in:d=0.005,afade=t=out:st={length - .012}:d=0.012,'
               'adelay=40:all=1,apad=pad_dur=0.25')
    return subprocess.check_output([
        'ffmpeg', '-v', 'error', '-i', str(source), '-af', filters, '-ac', '1',
        '-ar', '48000', '-c:a', 'aac', '-b:a', '96k', '-movflags', 'frag_keyframe+empty_moov',
        '-f', 'mp4', '-',
    ])


if __name__ == '__main__':
    groups = json.loads(INDEX.read_text(encoding='utf-8'))
    for words in groups.values():
        for word in words:
            data = fragment(word['clip'])
            name = hashlib.sha256(data).hexdigest()[:20] + '.m4a'
            (INDEX.parent / name).write_bytes(data)
            word['fragment'] = '/sound-audio/' + name
    INDEX.write_text(json.dumps(groups, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
