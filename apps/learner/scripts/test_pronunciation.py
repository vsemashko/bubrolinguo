"""Signal and alignment tests. Run with the existing speech venv. No microphone or Metal needed."""
import unittest
from unittest.mock import patch

import numpy as np

from pronunciation import RATE, Segment, assess, classify, focus_word, prepare, synthesise


class PronunciationTest(unittest.TestCase):
    def setUp(self):
        self.rng = np.random.default_rng(42)
        samples = np.arange(RATE * 2) / RATE
        self.speech = (.2 * np.sin(2 * np.pi * 140 * samples) *
                       np.sin(2 * np.pi * 3 * samples) ** 2 +
                       .06 * np.sin(2 * np.pi * 700 * samples)).astype('f')

    def test_bad_recordings_have_no_grade(self):
        for x, reason in [
            (np.zeros(RATE), 'quiet'),
            (self.speech * .001, 'quiet'),
            (self.speech[:1200], 'short'),
            (np.tile(self.speech, 17), 'long'),
            (np.clip(self.speech * 30, -1, 1), 'noise'),
            (self.rng.normal(0, .1, RATE), 'noise'),
            (np.full(20000, np.nan), 'uncertain'),
        ]:
            with self.subTest(reason=reason):
                self.assertEqual(assess(x, 'Nie dam rady', None, None),
                                 {'band': 'unclear', 'reason': reason})

    def test_short_function_words_and_unsafe_input_never_reach_the_synthesiser(self):
        with patch('pronunciation.subprocess.run') as run:
            self.assertEqual(assess(self.speech, 'w', None, None)['reason'], 'short')
            for invalid in ['', '[[rate 300]]', 'foo\nbar', '-o tmp', 'p.' * 400]:
                self.assertIsNone(synthesise(invalid))
            run.assert_not_called()

    def test_gaps_around_a_recording_and_moderate_gain_do_not_affect_frames(self):
        original = prepare(self.speech)
        quieter = prepare(np.pad(.2 * self.speech, (RATE, RATE * 2)))
        self.assertIsInstance(original, Segment)
        self.assertIsInstance(quieter, Segment)
        np.testing.assert_allclose(original.wave, quieter.wave[640:-640], atol=1e-5)

    def test_grade_requires_a_consistent_acoustic_match(self):
        self.assertEqual(classify(np.full(100, .75), False), 'close')
        self.assertEqual(classify(np.full(100, .51), False), 'fair')
        self.assertEqual(classify(np.full(100, .41), False), 'practice')
        self.assertEqual(classify(np.full(100, .13), False), 'unclear')
        self.assertNotEqual(classify(np.r_[np.full(80, .75), np.full(20, .09)], False), 'close')

    def test_point_to_a_specific_word_only_if_the_alignment_supports_it(self):
        spans = [(0, 15), (15, 30), (30, 45)]
        good = np.full(45, .70)
        weak = good.copy()
        weak[16:29] = .15
        self.assertEqual(focus_word(weak, spans), 1)
        self.assertIsNone(focus_word(good, spans))
        self.assertIsNone(focus_word(weak, [(0, 10), (18, 19), (32, 45)]))
        self.assertIsNone(focus_word(good - .40, spans))


if __name__ == '__main__':
    unittest.main()
