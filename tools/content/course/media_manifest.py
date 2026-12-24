#!/usr/bin/env python3
"""Inspect delivered AAC clips. Missing recordings remain explicit blocked entries."""
import argparse
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from m4a import inspect_m4a
from authored import TRANSLATIONS
from validate import iter_items

ROOT = Path(__file__).resolve().parents[3]
CONTENT = ROOT / "content/course"
FILES = {"Dzień dobry!": "greeting.m4a", "Mam na imię Anna.": "first-name.m4a",
         "Jak masz na imię?": "ask-name.m4a", "Dziękuję bardzo.": "thanks.m4a",
         "Dobrze, dziękuję.": "wellbeing.m4a", "Jestem z Polski.": "origin.m4a",
         "Proszę powtórzyć.": "repeat.m4a", "Poproszę wodę.": "water.m4a",
         "Miło mi.": "nice-to-meet.m4a", "Nazywam się Jan Nowak.": "full-name.m4a"}


def inspect(path):
    if path.stat().st_size > 2 * 1024 * 1024:
        raise ValueError("recording exceeds bounded lesson-clip size")
    facts = inspect_m4a(path.read_bytes())
    if facts["durationMs"] < 300:
        raise ValueError("recording too short")
    return facts


def build():
    records = []
    for script, filename in FILES.items():
        path = CONTENT / "media" / filename
        record = {"sourceMediaKey": filename.removesuffix(".m4a"),
                  "canonicalMediaId": None, "script": script, "translation": TRANSLATIONS[script],
                  "usedByAuthoringItems": [i for i, q in iter_items() if q.get("script") == script],
                  "mimeType": "audio/mp4", "path": f"media/{filename}" if path.exists() else None,
                  "generationStatus": "PASS" if path.exists() else "BLOCKED",
                  "pronunciationReview": "BLOCKED", "humanReview": "BLOCKED",
                  "devicePlayback": "BLOCKED", "acceptedForRelease": False}
        if path.exists():
            try:
                record.update(inspect(path))
                record["decodeStatus"] = "PASS"
            except (ValueError, OSError) as exc:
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
                      "Masters are 44100 Hz browser WAV exports; the upstream model is 22050 Hz. Clips are AAC encoded from those masters.",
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
