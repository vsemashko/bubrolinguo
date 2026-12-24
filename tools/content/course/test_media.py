import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import media_manifest


class MediaTests(unittest.TestCase):
    def test_delivered_clip_and_truncation(self):
        source = media_manifest.CONTENT / "media/greeting.m4a"
        self.assertAlmostEqual(media_manifest.inspect(source)["durationMs"], 789, delta=100)
        with tempfile.TemporaryDirectory() as directory:
            p = Path(directory) / "sample.m4a"
            p.write_bytes(source.read_bytes()[:-2000])
            with self.assertRaisesRegex(ValueError, "truncated"):
                media_manifest.inspect(p)

    def test_empty_file_is_reported_fail_and_missing_is_blocked(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "media").mkdir()
            (root / "media/greeting.m4a").write_bytes(b"")
            with patch.object(media_manifest, "CONTENT", root):
                report = media_manifest.build()
            self.assertEqual(report["status"], "FAIL")
            self.assertEqual(report["records"][0]["decodeStatus"], "FAIL")
            self.assertEqual(report["records"][1]["decodeStatus"], "BLOCKED")
            self.assertFalse(any(r["acceptedForRelease"] for r in report["records"]))


if __name__ == "__main__":
    unittest.main()
