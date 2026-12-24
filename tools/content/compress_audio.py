"""Encode WAV masters as AAC clips for delivery. Requires ffmpeg.

Masters stay outside git in archive/. Each clip is decoded again and must match
its master in length and level before it is accepted.

    python3 tools/content/compress_audio.py archive/content/course/media content/course/media
"""
import argparse
import array
import json
from pathlib import Path
import subprocess
import sys
import wave

from m4a import inspect_m4a

BITRATE = "48k"


def pcm_facts(samples, rate):
    peak = max(map(abs, samples), default=0)
    rms = (sum(x * x for x in samples) / len(samples)) ** 0.5 if samples else 0
    return {"seconds": len(samples) / rate, "peak": peak, "rms": rms}


def master_facts(path):
    with wave.open(str(path), "rb") as wav:
        if wav.getsampwidth() != 2 or wav.getnchannels() != 1:
            raise ValueError(f"{path.name}: expected mono 16-bit PCM")
        samples = array.array("h", wav.readframes(wav.getnframes()))
        if len(samples) != wav.getnframes():
            raise ValueError(f"{path.name}: truncated WAV")
        return pcm_facts(samples, wav.getframerate()), wav.getframerate()


def encode(master, target):
    before, rate = master_facts(master)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", master, "-map_metadata", "-1",
                    "-c:a", "aac", "-b:a", BITRATE, "-movflags", "+faststart",
                    "-fflags", "+bitexact", "-flags:a", "+bitexact", target], check=True)
    facts = inspect_m4a(target.read_bytes())
    decoded = subprocess.run(["ffmpeg", "-v", "error", "-i", target, "-f", "s16le", "-ac", "1",
                              "-ar", str(rate), "-"], check=True, capture_output=True).stdout
    after = pcm_facts(array.array("h", decoded), rate)
    if abs(after["seconds"] - before["seconds"]) > 0.1:
        raise ValueError(f"{master.name}: length changed {before['seconds']:.3f} -> {after['seconds']:.3f} s")
    if not 0.8 <= after["rms"] / before["rms"] <= 1.25:
        raise ValueError(f"{master.name}: level changed")
    return facts["bytes"]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("masters", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    masters = sorted(args.masters.glob("*.wav"))
    if not masters:
        raise ValueError("no WAV masters found")
    args.output.mkdir(parents=True, exist_ok=True)
    delivered = sum(encode(m, args.output / (m.stem + ".m4a")) for m in masters)
    print(json.dumps({"clips": len(masters), "masterBytes": sum(m.stat().st_size for m in masters),
                      "deliveredBytes": delivered}))


if __name__ == "__main__":
    sys.exit(main())
