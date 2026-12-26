"""Local sound trainer tests. No microphone, speech synthesizer or Metal device needed."""
import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import numpy as np

from contrasts import (
    _bundled, _choose, _consensus, _options, _similarity, _window, compare, focus_window,
)
from pronunciation import FRAME, RATE, prepare


def word(hz=5600):
    """A brief high-frequency burst between two quieter vowel-like tones."""
    t = np.arange(FRAME) / RATE
    frames = np.zeros((28, FRAME), dtype='f')
    frames[2:26] = np.sin(2 * np.pi * 200 * t) * .04
    frames[7:12] = np.sin(2 * np.pi * hz * t) * .2
    return frames.ravel()


def vowel():
    """Reproduce the silent start and four declining 5 ms levels of a Chrome WebM ending."""
    frames = np.zeros((48, FRAME), dtype='f')
    frames[-28:] = .16 * np.sin(2 * np.pi * 200 * np.arange(FRAME) / RATE)
    frames[-28] *= .05
    frames[-2] *= .25
    frames[-1].reshape(4, -1)[:] *= np.array([.20, .10, .03, .008])[:, None]
    return frames.ravel()


class ContrastsTest(unittest.TestCase):
    def test_group_order_matches_the_sound_cards(self):
        for group, words in [
            ('kasa', ['kasa', 'kasza', 'Kasia']),
            ('prosze', ['proszę', 'prosię']),
            ('sok', ['sok', 'szok']),
            ('sala', ['sala', 'szala']),
            ('sanie', ['sanie', 'sianie']),
            ('plac', ['płac', 'płacz', 'płać']),
            ('cala', ['cała', 'ciała']),
            ('czary', ['czary', 'ciary']),
            ('tacka', ['tacka', 'taczka']),
            ('zebra', ['zebra', 'żebra']),
            ('ziarna', ['żarna', 'ziarna']),
            ('koza', ['koza', 'kozia']),
            ('laska', ['laska', 'łaska']),
            ('lata', ['lata', 'łata']),
            ('pola', ['pola', 'poła']),
            ('byc', ['być', 'bić']),
            ('pyl', ['pył', 'pił']),
            ('wyje', ['wyje', 'wije']),
        ]:
            self.assertEqual([row['word'] for row in _options(group)], words)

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

    def test_affricates_are_located_at_the_start_middle_or_end(self):
        x = word().reshape(-1, FRAME)
        # A longer initial release and a final release must not steal the middle of tacka.
        x[7:12] = x[5]
        x[2:6] = x[11:14] = x[20:26] = np.sin(2 * np.pi * 5600 * np.arange(FRAME) / RATE) * .2
        wave = x.ravel()
        for group, expected in [('cala', slice(2, 9)), ('czary', slice(2, 9)),
                                ('tacka', slice(9, 16)), ('plac', slice(16, 26))]:
            with self.subTest(group=group):
                self.assertEqual(focus_window(wave, group), expected)

    def test_voiced_focus_includes_transitions_and_ignores_silence(self):
        wave = word()
        padded = np.pad(wave, (FRAME * 35, FRAME * 60))
        for group in ('zebra', 'ziarna', 'koza', 'lata', 'laska', 'pola', 'byc', 'pyl', 'wyje'):
            with self.subTest(group=group):
                focus = focus_window(wave, group)
                self.assertIsInstance(focus, slice)
                self.assertLess(focus.stop - focus.start, len(wave) // FRAME)
                shifted = slice(focus.start + 35, focus.stop + 35)
                self.assertEqual(focus_window(padded, group), shifted)
        self.assertLess(focus_window(wave, 'laska').start, focus_window(wave, 'pola').start)
        self.assertLess(focus_window(wave, 'byc').stop, focus_window(wave, 'pola').stop)
        self.assertEqual(focus_window(word(3000), 'zebra'), 'bandwidth')
        self.assertEqual(focus_window(word(3000), 'koza'), 'bandwidth')
        self.assertEqual(focus_window(wave, 'unknown'), 'uncertain')

    def test_only_a_content_addressed_clip_in_the_pack_reaches_the_decoder(self):
        payload = b'trainer sample'
        name = hashlib.sha256(payload).hexdigest()[:20] + '.m4a'
        clip = '/sound-audio/' + name
        with tempfile.TemporaryDirectory() as folder, patch('contrasts.subprocess.run') as run:
            root = Path(folder).resolve()
            with patch('contrasts.INDEX', root / 'index.json'):
                for bad in [clip, 'file:///tmp/' + name, '../' + name, clip + '?x', clip + '/..']:
                    self.assertIsNone(_bundled(bad))
                (root / name).write_bytes(b'changed')
                self.assertIsNone(_bundled(clip))
                (root / 'nested').mkdir()
                (root / 'nested' / name).symlink_to(root / name)
                (root / name).write_bytes(payload)
                with patch('contrasts.INDEX', root / 'nested' / 'index.json'):
                    self.assertIsNone(_bundled(clip))
                run.assert_not_called()
                run.return_value.stdout = word().tobytes()
                np.testing.assert_array_equal(_bundled(clip), word())
                self.assertEqual(run.call_args.kwargs['input'], payload)
                self.assertIn('pipe:0', run.call_args.args[0])

    def test_two_voices_need_support_and_must_not_disagree(self):
        first = [(.80, .72, .68), (.42, .52, .48)]
        unclear = [(.60, .65, .60), (.60, .65, .60)]
        other = [(.57, .60, .55), (.64, .62, .60)]
        self.assertEqual(_consensus([first, unclear]), {'choice': 0})
        self.assertEqual(_consensus([first, other]), {'reason': 'uncertain'})
        low_context = [(.80, .56, .42), (.50, .50, .48)]
        low_score = [(.45, .64, .65), (.39, .60, .58)]
        self.assertEqual(_consensus([low_context, low_score]), {'reason': 'uncertain'})

    def test_missing_clip_does_not_fall_back_to_one_voice_for_a_new_group(self):
        catalog = {'byc': [{'word': 'być', 'clip': '/other'}, {'word': 'bić', 'clip': '/file'}]}
        with patch('contrasts.INDEX') as index, patch('contrasts.features') as encode:
            index.read_text.return_value = json.dumps(catalog)
            self.assertIsNone(compare(word(), 'byc', None))
            encode.assert_not_called()

    def test_chrome_ending_rechecks_a_finished_vowel_before_scoring_both_voices(self):
        samples = vowel()
        self.assertEqual(prepare(samples)['reason'], 'noise')
        with (
            patch('contrasts._references', {}),
            patch('contrasts._bundled', return_value=word()) as local,
            patch('contrasts.synthesise', return_value=word()) as render,
            patch('contrasts.features') as encode,
            patch('contrasts._similarity', side_effect=[(.80, .72, .68), (.42, .52, .48)] * 4),
        ):
            self.assertEqual(compare(samples, 'kasa', None), {'reason': 'noise'})
            for _ in range(2):
                self.assertEqual(compare(samples, 'wyje', None), {'choice': 0})
            self.assertEqual([call.args[0] for call in render.call_args_list], ['wyje', 'wije'])
            self.assertEqual(local.call_count, 2)
            self.assertEqual(encode.call_count, 6)

    def test_clipping_truncation_and_fading_noise_never_get_a_recovery_frame(self):
        rng = np.random.default_rng(42)
        fading_noise = vowel()
        fading_noise[-3 * FRAME:-FRAME] = rng.normal(0, .1, 2 * FRAME)
        abrupt = vowel()
        abrupt[-FRAME:] = abrupt[-3 * FRAME:-2 * FRAME]
        with patch('contrasts.features') as encode, patch('contrasts._reference') as lookup:
            for samples in (rng.normal(0, .1, RATE), fading_noise, abrupt, vowel()[:-1],
                            np.clip(vowel() * 20, -1, 1)):
                self.assertEqual(compare(samples, 'wyje', None), {'reason': 'noise'})
            lookup.assert_not_called()
            encode.assert_not_called()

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
            expected = [row['word'] for row in _options('kasa')]
            self.assertEqual([call.args[0] for call in render.call_args_list], expected)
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
