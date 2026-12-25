#!/bin/bash
# Puts Whisper into apps/learner/.speech, so that this Mac takes down what the learner says.
# It needs Apple silicon, Python 3.10 to 3.13, ffmpeg and 4 GB of disk space. Nothing is installed
# anywhere else: to remove it, delete the folder.
set -euo pipefail
cd "$(dirname "$0")/.."
command -v ffmpeg >/dev/null || { echo 'ffmpeg is missing: brew install ffmpeg'; exit 1; }
for python in "${PYTHON:-}" python3.13 python3.12 python3.11 python3.10; do
  [ -n "$python" ] && "$python" -c 'pass' 2>/dev/null && break
  python=
done
[ -n "$python" ] || { echo 'Python 3.10 to 3.13 is missing. Name one with PYTHON=…'; exit 1; }
[ -x .speech/venv/bin/python ] || "$python" -m venv .speech/venv
.speech/venv/bin/python -m pip install --quiet --disable-pip-version-check 'mlx-whisper==0.4.3'
from=https://huggingface.co/mlx-community/whisper-large-v3-mlx/resolve/main
mkdir -p .speech/model
for file in config.json weights.npz; do
  [ -s ".speech/model/$file" ] && continue
  curl --fail --location --progress-bar --output ".speech/model/$file.part" "$from/$file"
  mv ".speech/model/$file.part" ".speech/model/$file"
done
echo 'Ready. The local server finds it by itself.'
