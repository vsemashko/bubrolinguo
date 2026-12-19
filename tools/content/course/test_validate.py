"""Content-level regression tests; these do not prove app behavior."""
import copy
import unittest

from authored import ASSESSMENT, LESSONS, STORIES, TRANSLATIONS
from validate import grade_text, iter_items, validate


class AuthoringTests(unittest.TestCase):
    def test_all_authored_material_is_structurally_valid(self):
        self.assertEqual(validate(), [])

    def test_missing_locale_is_rejected(self):
        lessons = copy.deepcopy(LESSONS)
        del lessons[0]["items"][0]["prompt"]["ru"]
        self.assertTrue(any("EN/RU" in e for e in validate(lessons=lessons)))

    def test_unknown_exercise_is_rejected(self):
        lessons = copy.deepcopy(LESSONS)
        lessons[0]["items"][0]["kind"] = "guess"
        self.assertTrue(any("unsupported" in e for e in validate(lessons=lessons)))

    def test_choice_key_and_duplicate_options_are_rejected(self):
        lessons = copy.deepcopy(LESSONS)
        q = lessons[0]["items"][0]
        q["correct"] = 4
        q["options"][1] = q["options"][0]
        errors = validate(lessons=lessons)
        self.assertTrue(any("invalid correct option" in e for e in errors))
        self.assertTrue(any("duplicate options" in e for e in errors))

    def test_listening_transcript_and_translation_are_required(self):
        lessons = copy.deepcopy(LESSONS)
        lessons[0]["items"][4]["script"] = "Do widzenia!"
        self.assertTrue(any("transcript" in e for e in validate(lessons=lessons)))
        translations = dict(TRANSLATIONS)
        del translations["Dzień dobry!"]
        self.assertTrue(any("translation" in e for e in validate(translations=translations)))

    def test_assessment_cannot_assess_unimplemented_boundary(self):
        assessment = copy.deepcopy(ASSESSMENT)
        assessment[0]["objective"] = "b2-argument"
        self.assertTrue(any("beyond unlock" in e for e in validate(assessment=assessment)))

    def test_matching_translation_collisions_are_rejected(self):
        lessons = copy.deepcopy(LESSONS)
        pairs = lessons[0]["items"][1]["pairs"]
        pairs[1]["meaning"]["ru"] = pairs[0]["meaning"]["ru"]
        self.assertTrue(any("ambiguous ru" in e for e in validate(lessons=lessons)))

    def test_story_roles_and_translations_are_required(self):
        stories = copy.deepcopy(STORIES)
        stories[0]["turns"][0] = ("invented-character", "missing transcript")
        errors = validate(stories=stories)
        self.assertTrue(any("unknown role" in e for e in errors))
        self.assertTrue(any("missing translation" in e for e in errors))

    def test_empty_or_missing_polish_matching_phrase_is_rejected(self):
        for value in ("", "   ", None):
            lessons = copy.deepcopy(LESSONS)
            lessons[0]["items"][1]["pairs"][0]["pl"] = value
            self.assertTrue(validate(lessons=lessons))
        del lessons[0]["items"][1]["pairs"][0]["pl"]
        self.assertTrue(validate(lessons=lessons))

    def test_malformed_shapes_report_errors_without_crashing(self):
        for mutate in (lambda q: q.update(options=[None, 1, {}, []]),
                       lambda q: q.pop("objective"),
                       lambda q: q.update(kind=[])):
            lessons = copy.deepcopy(LESSONS)
            mutate(lessons[0]["items"][0])
            self.assertTrue(validate(lessons=lessons))
        lessons = copy.deepcopy(LESSONS)
        lessons[0]["items"][5]["variants"] = [None]
        self.assertTrue(validate(lessons=lessons))


class AnswerPolicyTests(unittest.TestCase):
    def test_all_canonical_and_authored_variants(self):
        for location, item in iter_items():
            if "answer" not in item:
                continue
            for answer in [item["answer"], *item["variants"]]:
                with self.subTest(item=location, answer=answer):
                    self.assertEqual(grade_text(answer, item["answer"], item["variants"]), "correct")

    def test_explicit_missing_mark_oracles(self):
        for typed, canonical in [("Dzien dobry", "Dzień dobry!"),
                                 ("Mam na imie Anna", "Mam na imię Anna."),
                                 ("Dziekuje", "Dziękuję."),
                                 ("Skad jesteś", "Skąd jesteś?"),
                                 ("Prosze powtorzyc", "Proszę powtórzyć."),
                                 ("Swietnie", "Świetnie!")]:
            with self.subTest(typed=typed):
                self.assertEqual(grade_text(typed, canonical), "correct_spelling_feedback")

    def test_wrong_case_negation_and_wrong_marks_are_not_typos(self):
        for typed, canonical in [("Jestem z Polska", "Jestem z Polski."),
                                 ("Mieszkam w Warszawa", "Mieszkam w Warszawie."),
                                 ("Rozumiem", "Nie rozumiem."),
                                 ("Poproszę kawa", "Poproszę kawę."),
                                 ("Miłó mi", "Miło mi."),
                                 ("Skad jestes Anna", "Skąd jesteś?"),
                                 ("Dziękujeę", "Dziękuję."),
                                 ("Dobranoc", "Dobry wieczór!")]:
            with self.subTest(typed=typed):
                self.assertEqual(grade_text(typed, canonical), "incorrect")

    def test_case_spacing_terminal_punctuation_and_nfc(self):
        self.assertEqual(grade_text("  DZIEŃ   DOBRY!!! ", "Dzień dobry!"), "correct")
        self.assertEqual(grade_text("Dzien\u0301 dobry", "Dzień dobry!"), "correct")

    def test_internal_punctuation_only_when_explicit_variant(self):
        self.assertEqual(grade_text("Dobrze dziękuję", "Dobrze, dziękuję."), "incorrect")
        self.assertEqual(grade_text("Dobrze dziękuję", "Dobrze, dziękuję.",
                                    ["Dobrze dziękuję."]), "correct")

    def test_no_arbitrary_reordering_or_semantic_guess(self):
        self.assertEqual(grade_text("Polski z jestem", "Jestem z Polski."), "incorrect")
        self.assertEqual(grade_text("Thanks", "Dziękuję."), "incorrect")


if __name__ == "__main__":
    unittest.main()
