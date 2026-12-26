"""Local sound trainer tests. No microphone, speech synthesizer or Metal device needed."""
import unittest
from unittest.mock import Mock, patch

import numpy as np

from contrasts import _choose, _similarity, _window, _words, compare
from pronunciation import FRAME, RATE


def word(hz=5600):
    """A brief high-frequency burst between two quieter vowel-like tones."""
    t = np.arange(FRAME) / RATE
    frames = np.zeros((28, FRAME), dtype='f')
    frames[2:26] = np.sin(2 * np.pi * 200 * t) * .04
    frames[7:12] = np.sin(2 * np.pi * hz * t) * .2
    return frames.ravel()


class ContrastsTest(unittest.TestCase):
    def test_group_order_matches_the_sound_cards(self):
        self.assertEqual(_words('kasa'), ['kasa', 'kasza', 'Kasia'])
        self.assertEqual(_words('prosze'), ['proszę', 'prosię'])
        self.assertEqual(_words('sok'), ['sok', 'szok'])
        self.assertEqual(_words('sala'), ['sala', 'szala'])
        self.assertEqual(_words('sanie'), ['sanie', 'sianie'])

    def test_no_arbitrary_reference_or_dependency_on_a_valid_index_at_startup(self):
        with patch('contrasts.synthesise') as render:
            self.assertIsNone(compare(word(), '../kasa', None))
            with patch('contrasts.INDEX') as index:
                for content in ['{', 'null', '{"g":[]}', '{"g":[1,2]}',
                                '{"g":[{"word":"[[rate 1]]"},{"word":"szok"}]}']:
                    index.read_text.return_value = content
                    self.assertIsNone(compare(word(), 'g', None))
                index.read_text.side_effect = FileNotFoundError()
                self.assertIsNone(compare(word(), 'g', None))
            render.assert_not_called()

    def test_bad_signal_never_reaches_model_or_synthesizer(self):
        rng = np.random.default_rng(42)
        with patch('contrasts.synthesise') as render, patch('contrasts.features') as encode:
            for samples, reason in [
                (np.zeros(RATE), 'quiet'),
                (word()[:1000], 'short'),
                (np.tile(word(), 4), 'long'),
                (rng.normal(0, .1, RATE), 'noise'),
                (np.full(RATE, np.nan), 'uncertain'),
                (word(3000), 'bandwidth'),
                (word(500), 'uncertain'),
            ]:
                with self.subTest(reason=reason):
                    self.assertEqual(compare(samples, 'sok', None), {'reason': reason})
            render.assert_not_called()
            encode.assert_not_called()

    def test_window_keeps_the_transition_and_ignores_a_single_spike(self):
        self.assertEqual(_window(word()), slice(7, 15))
        frames = word().reshape(-1, FRAME)
        frames[8:12] = 0
        self.assertEqual(_window(frames.ravel()), 'uncertain')
        self.assertEqual(_window(word()[:13 * FRAME]), 'uncertain')

    def test_unclear_when_the_word_is_different_or_the_sounds_are_too_close(self):
        for scores, reason in [
            ([(.90, .28, .50), (.47, .24, .45)], 'different'),
            ([(.90, .60, .12), (.42, .60, .20)], 'different'),
            ([(.88, .75, .50), (.66, .64, .48)], 'different'),
            ([(.70, .70, .61), (.69, .60, .59)], 'uncertain'),
            ([(.70, .70, .61), (.68, .69, .59), (.58, .76, .64)], 'uncertain'),
            ([(.37, .80, .72), (.25, .65, .60)], 'uncertain'),
            ([(.90, .88, .70), (np.nan, .55, .50)], 'uncertain'),
        ]:
            self.assertEqual(_choose(scores), {'reason': reason})

    def test_clear_local_evidence_is_not_overruled_by_a_shared_vowel(self):
        self.assertEqual(_choose([(.54, .62, .53), (.65, .60, .55)]), {'choice': 1})
        self.assertEqual(_choose([(.68, .60, .50), (.70, .64, .54)]), {'choice': 1})

    def test_local_window_has_its_own_alignment_and_context_ignores_padding(self):
        timing = Mock()
        timing.dtw.side_effect = [(np.arange(n), np.arange(n)) for n in (2, 6)]
        active = np.array([False, True, True, True, True, False])
        a = np.ones((3, 6, 1))
        b = a.copy()
        b[:, [0, 5]] = 0
        b[:, 2:4] = .6
        with patch.dict('sys.modules', {'mlx_whisper.timing': timing}):
            score = _similarity((a, active, slice(1, 3)), (b, active, slice(2, 4)))
        np.testing.assert_allclose(score, [.6, .8, .6])
        self.assertEqual([call.args[0].shape for call in timing.dtw.call_args_list],
                         [(2, 2), (6, 6)])

    def test_all_candidates_are_compared_and_only_reference_features_are_reused(self):
        with (
            patch('contrasts._references', {}),
            patch('contrasts.synthesise', return_value=word()) as render,
            patch('contrasts.features') as encode,
            patch('contrasts._similarity', side_effect=[
                (.60, .60, .52), (.70, .65, .57), (.78, .65, .59),
                (.83, .67, .54), (.62, .65, .56), (.61, .65, .56),
            ]) as match,
        ):
            self.assertEqual(compare(word(), 'kasa', None), {'choice': 2})
            self.assertEqual(compare(word(6200), 'kasa', None), {'choice': 0})
            self.assertEqual([call.args[0] for call in render.call_args_list], _words('kasa'))
            self.assertEqual(encode.call_count, 5)
            self.assertEqual(match.call_count, 6)

    def test_missing_reference_does_not_turn_the_other_candidate_into_a_winner(self):
        with (
            patch('contrasts._references', {}),
            patch('contrasts.features'),
            patch('contrasts.synthesise', side_effect=[word(), None]),
        ):
            self.assertIsNone(compare(word(), 'sok', None))


if __name__ == '__main__':
    unittest.main()
