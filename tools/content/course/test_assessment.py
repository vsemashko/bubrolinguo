import copy
import unittest

from authored import ASSESSMENT
from assessment_oracle import expected_response, score_assessment


def all_correct():
    return [{"questionId": f"A{i:02}", "response": expected_response(q), "revealed": False}
            for i, q in enumerate(ASSESSMENT, 1)]


class AssessmentTests(unittest.TestCase):
    def test_every_binary_score_sequence_and_exact_unlock(self):
        # Exercise all 1024 point masks. Reveal loses credit even for a correct answer.
        for mask in range(1024):
            submissions = all_correct()
            for i, s in enumerate(submissions):
                s["revealed"] = not bool(mask & (1 << i))
            result = score_assessment(submissions)
            score = mask.bit_count()
            self.assertEqual(result["score"], score)
            self.assertEqual(result["passed"], score >= 8)
            self.assertEqual(result["nextAccessibleLesson"], 7 if score >= 8 else 1)
            self.assertEqual(result["outlineTopicsUnlocked"], [])
            self.assertEqual(result["completedLessonsGranted"], [])
            self.assertEqual(result["wordRecallCreditsGranted"], [])

    def test_seven_vs_eight_preserves_existing_higher_boundary(self):
        for score in (7, 8):
            for prior in (1, 4, 7, 8, 9):
                answers = all_correct()
                for a in answers[score:]:
                    a["revealed"] = True
                self.assertEqual(score_assessment(answers, prior)["nextAccessibleLesson"],
                                 max(prior, 7) if score == 8 else prior)

    def test_wrong_known_option_loses_point(self):
        answers = all_correct()
        answers[0]["response"] = 0
        self.assertEqual(score_assessment(answers)["score"], 9)

    def test_missing_diacritics_count_as_correct(self):
        answers = all_correct()
        answers[2]["response"] = "Mam na imie Anna"
        answers[4]["response"] = "Dziekuje"
        answers[9]["response"] = "Nazywam sie Jan Nowak"
        result = score_assessment(answers)
        self.assertEqual(result["score"], 10)
        self.assertEqual(result["items"][4]["result"], "correct_spelling_feedback")

    def test_matching_is_all_or_nothing(self):
        answers = all_correct()
        answers[6]["response"] = [1, 0, 2]
        self.assertEqual(score_assessment(answers)["score"], 9)

    def test_invalid_payloads_fail_closed(self):
        mutations = [lambda a: a.pop(),
                     lambda a: a.append(copy.deepcopy(a[0])),
                     lambda a: a[0].update(questionId="A11"),
                     lambda a: a[0].update(questionId="A02"),
                     lambda a: a[0].update(response=4),
                     lambda a: a[0].update(response=True),
                     lambda a: a[0].update(score=100),
                     lambda a: a[0].update(revealed="false"),
                     lambda a: a[6].update(response=[0, 0, 2]),
                     lambda a: a[6].update(response=[0, 1]),
                     lambda a: a[9].update(response={"answer": "Nazywam się Jan Nowak."})]
        for mutation in mutations:
            answers = all_correct()
            mutation(answers)
            with self.assertRaises(ValueError):
                score_assessment(answers)
        with self.assertRaises(ValueError):
            score_assessment(all_correct(), 10)


if __name__ == "__main__":
    unittest.main()
