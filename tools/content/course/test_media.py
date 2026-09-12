import tempfile
import unittest
import wave
from pathlib import Path
from unittest.mock import patch

import media_manifest


class MediaTests(unittest.TestCase):
    def make_wav(self, path):
        with wave.open(str(path), "wb") as wav:
            wav.setnchannels(1)
            wav.setsampwidth(2)
            wav.setframerate(22050)
            wav.writeframes(b"\x00\x10" * 22050)

    def test_valid_bounded_pcm_and_truncation(self):
        with tempfile.TemporaryDirectory() as directory:
            p = Path(directory) / "sample.wav"
            self.make_wav(p)
            self.assertEqual(media_manifest.inspect(p)["durationMs"], 1000)
            p.write_bytes(p.read_bytes()[:-2000])
            with self.assertRaisesRegex(ValueError, "truncated"):
                media_manifest.inspect(p)

    def test_empty_file_is_reported_fail_and_missing_is_blocked(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "media").mkdir()
            (root / "media/greeting.wav").write_bytes(b"")
            with patch.object(media_manifest, "CONTENT", root):
                report = media_manifest.build()
            self.assertEqual(report["status"], "FAIL")
            self.assertEqual(report["records"][0]["decodeStatus"], "FAIL")
            self.assertEqual(report["records"][1]["decodeStatus"], "BLOCKED")
            self.assertFalse(any(r["acceptedForRelease"] for r in report["records"]))


if __name__ == "__main__":
    unittest.main()
