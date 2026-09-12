"""Executable content acceptance oracle; not the app/server implementation.

Inputs are authoring IDs A01–A10 and zero-based option/pair indexes.
App-contract adapter must replace these with its canonical stable IDs.
"""
from authored import ASSESSMENT
from validate import grade_text


def expected_response(item):
    if item["kind"] == "choice":
        return item["correct"]
    if item["kind"] == "matching":
        return list(range(len(item["pairs"])))
    return item["answer"]


def score_assessment(submissions, prior_boundary=1):
    """Fail closed on malformed identity/type/option payloads; ignore no client score."""
    if type(prior_boundary) is not int or not 1 <= prior_boundary <= 9:
        raise ValueError("prior boundary must be within authored topic lessons 1–9")
    if not isinstance(submissions, list) or len(submissions) != 10:
        raise ValueError("exactly ten submissions required")
    expected_ids = {f"A{i:02}" for i in range(1, 11)}
    if any(not isinstance(s, dict) or set(s) != {"questionId", "response", "revealed"} for s in submissions):
        raise ValueError("submission fields must be questionId, response, revealed")
    ids = [s["questionId"] for s in submissions]
    if any(not isinstance(i, str) for i in ids) or set(ids) != expected_ids:
        raise ValueError("unknown, missing or duplicate question ID")
    results = []
    for sub in sorted(submissions, key=lambda s: s["questionId"]):
        item = ASSESSMENT[int(sub["questionId"][1:]) - 1]
        response = sub["response"]
        if type(sub["revealed"]) is not bool:
            raise ValueError("revealed must be a boolean")
        if item["kind"] == "choice":
            if type(response) is not int or not 0 <= response < len(item["options"]):
                raise ValueError("unknown choice option")
            result = "correct" if response == item["correct"] else "incorrect"
        elif item["kind"] == "matching":
            size = len(item["pairs"])
            if (not isinstance(response, list) or len(response) != size
                    or any(type(i) is not int for i in response) or set(response) != set(range(size))):
                raise ValueError("matching response must map every distinct pair exactly once")
            result = "correct" if response == list(range(size)) else "incorrect"
        else:
            if not isinstance(response, str):
                raise ValueError("text response required")
            result = grade_text(response, item["answer"], item["variants"])
        if sub["revealed"]:
            result = "revealed_no_credit"
        results.append({"questionId": sub["questionId"], "result": result})
    score = sum(r["result"] in {"correct", "correct_spelling_feedback"} for r in results)
    passed = score >= 8
    return {"score": score, "passed": passed,
            "nextAccessibleLesson": max(prior_boundary, 7 if passed else prior_boundary),
            "bypassedLessons": list(range(1, 7)) if passed else [],
            "completedLessonsGranted": [], "wordRecallCreditsGranted": [],
            "outlineTopicsUnlocked": [], "items": results}
