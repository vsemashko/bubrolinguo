#!/usr/bin/env python3
"""Inspect actual local WAVs. Missing recordings remain explicit blocked entries."""
import argparse
import hashlib
import json
from pathlib import Path
import struct
import sys
import wave

from authored import TRANSLATIONS
from validate import iter_items

ROOT = Path(__file__).resolve().parents[3]
CONTENT = ROOT / "content/course"
FILES = {"Dzień dobry!": "greeting.wav", "Mam na imię Anna.": "first-name.wav",
         "Jak masz na imię?": "ask-name.wav", "Dziękuję bardzo.": "thanks.wav",
         "Dobrze, dziękuję.": "wellbeing.wav", "Jestem z Polski.": "origin.wav",
         "Proszę powtórzyć.": "repeat.wav", "Poproszę wodę.": "water.wav",
         "Miło mi.": "nice-to-meet.wav", "Nazywam się Jan Nowak.": "full-name.wav"}


def inspect(path):
    if path.stat().st_size > 16 * 1024 * 1024:
        raise ValueError("recording exceeds bounded lesson-clip size")
    with wave.open(str(path), "rb") as w:
        if w.getsampwidth() != 2 or w.getnchannels() != 1 or w.getcomptype() != "NONE":
            raise ValueError("expected mono 16-bit PCM")
        if w.getframerate() not in {22050, 44100, 48000}:
            raise ValueError("unsupported recording sample rate")
        expected_bytes = w.getnframes() * w.getsampwidth() * w.getnchannels()
        if expected_bytes > 16 * 1024 * 1024:
            raise ValueError("declared recording exceeds bounded lesson-clip size")
        frames = w.readframes(w.getnframes())
        if len(frames) != expected_bytes:
            raise ValueError("truncated WAV: actual PCM differs from declared frame count")
        samples = struct.unpack(f"<{len(frames)//2}h", frames)
        peak = max(abs(s) for s in samples) if samples else 0
        duration = w.getnframes() / w.getframerate()
        if duration < .3 or peak < 32:
            raise ValueError("recording too short or silent")
        return {"sampleRateHz": w.getframerate(), "channels": w.getnchannels(),
                "durationMs": round(duration * 1000), "peakPcm": peak,
                "bytes": path.stat().st_size,
                "sha256": hashlib.sha256(path.read_bytes()).hexdigest()}


def build():
    records = []
    for script, filename in FILES.items():
        path = CONTENT / "media" / filename
        record = {"sourceMediaKey": filename.removesuffix(".wav"),
                  "canonicalMediaId": None, "script": script, "translation": TRANSLATIONS[script],
                  "usedByAuthoringItems": [i for i, q in iter_items() if q.get("script") == script],
                  "mimeType": "audio/wav", "path": f"media/{filename}" if path.exists() else None,
                  "generationStatus": "PASS" if path.exists() else "BLOCKED",
                  "pronunciationReview": "BLOCKED", "humanReview": "BLOCKED",
                  "devicePlayback": "BLOCKED", "acceptedForRelease": False}
        if path.exists():
            try:
                record.update(inspect(path))
                record["decodeStatus"] = "PASS"
            except (ValueError, wave.Error, EOFError, OSError, struct.error) as exc:
                record["decodeStatus"] = "FAIL"
                record["error"] = str(exc)
        else:
            record["decodeStatus"] = "BLOCKED"
            record["reason"] = "Required local recording is missing; no substitute/remote link counted as audio."
        records.append(record)
    return {"version": "course-media-inventory/0.1.0-draft", "appContractVersion": None,
            "status": "FAIL" if any(r["decodeStatus"] == "FAIL" for r in records) else "BLOCKED",
            "scope": "authoring inventory, not runtime import manifest",
            "engine": "Piper via Quick TTS browser-local WASM",
            "voiceObserved": "Gosia - Medium", "modelId": "pl_PL-gosia-medium",
            "modelCard": "https://huggingface.co/rhasspy/piper-voices/raw/main/pl/pl_PL/gosia/medium/MODEL_CARD",
            "toolUrl": "https://quick-tts.com/pl/", "modelDatasetLicense": "CC0-1.0",
            "modelRepositoryLicense": "MIT", "generationCost": "No payment/account or metered API used",
            "notes": ["UI verified selected Gosia, no fallback observed; upstream model bytes not captured/checksummed.",
                      "Browser WAV export is 44100 Hz; upstream model is 22050 Hz. Auditory/rate fidelity review remains required.",
                      "No audio-capable evaluator was available in this text session. Decoding is not pronunciation acceptance.",
                      "Text was verified before each export; an unrelated clipboard value was detected and cancelled before generation."],
            "records": records}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--require-complete", action="store_true")
    args = parser.parse_args()
    data = build()
    if args.write:
        (CONTENT / "drafts/media-inventory.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"status": data["status"], "required": len(data["records"]),
                      "generated": sum(r["generationStatus"] == "PASS" for r in data["records"]),
                      "accepted": sum(r["acceptedForRelease"] for r in data["records"]),
                      "bytes": sum(r.get("bytes", 0) for r in data["records"])}))
    if any(r.get("decodeStatus") == "FAIL" for r in data["records"]):
        return 1
    if args.require_complete and not all(r["acceptedForRelease"] for r in data["records"]):
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
