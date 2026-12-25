"""Takes down Polish speech with Whisper. One JSON line in, {"id", "audio"}, and one out, {"id", "text"}.

The model is not told which sentence is expected: it would hear that sentence whatever was said.
"""
import base64
import contextlib
import json
import subprocess
import sys

import numpy as np
from mlx_whisper import transcribe
from mlx_whisper.tokenizer import get_tokenizer

RATE = 16000
model = sys.argv[1]
known = get_tokenizer(multilingual=True, num_languages=100, language='pl', task='transcribe')
# „o 15” would not match „o piętnastej”, so numbers have to be written as words.
digits = [
    token
    for token in range(known.eot)
    if any(sign in '0123456789%' for sign in known.decode([token]))
]


def sound(data):
    """Any recording of a browser as the waveform that the model expects. Nothing touches the disk."""
    made = subprocess.run(
        ['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-f', 'f32le', '-ac', '1', '-ar', str(RATE), '-'],
        input=data,
        capture_output=True,
        check=True,
    )
    return np.frombuffer(made.stdout, np.float32)


def heard(wave):
    said = transcribe(
        wave,
        path_or_hf_repo=model,
        language='pl',
        temperature=0.0,
        condition_on_previous_text=False,
        suppress_tokens=[-1, *digits],
    )
    # In silence the model makes up a sentence of its own, and knows that nobody spoke.
    return ' '.join(
        part['text'].strip() for part in said['segments'] if part['no_speech_prob'] < 0.6
    ).strip()


# Whatever the libraries print must not end up between the answers.
answers = sys.stdout
with contextlib.redirect_stdout(sys.stderr):
    heard(np.zeros(RATE, np.float32))
    for line in sys.stdin:
        asked = json.loads(line)
        try:
            text = heard(sound(base64.b64decode(asked['audio'])))
        except subprocess.CalledProcessError:
            text = ''
        answers.write(json.dumps({'id': asked['id'], 'text': text}) + '\n')
        answers.flush()
