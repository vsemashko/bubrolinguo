#!/usr/bin/env python3
"""Validate every authored course item using only the Python standard library."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

from authored import ASSESSMENT, LESSONS, STORIES, TRANSLATIONS

ROOT = Path(__file__).resolve().parents[3]
MARKS = dict(zip("ąćęłńóśźż", "acelnoszz"))
KINDS = {"choice", "matching", "fill_blank", "typed", "listening"}


def normalize(text):
    return re.sub(r"\s+", " ", unicodedata.normalize("NFC", text).strip().lower()).rstrip(".!?").rstrip()


def grade_text(value, canonical, variants=()):
    """Authoring oracle only; application owns its production grading implementation."""
    actual = normalize(value)
    expected = [normalize(v) for v in [canonical, *variants]]
    if actual in expected:
        return "correct"
    for target in expected:
        if len(actual) == len(target) and all(
                a == t or (t in MARKS and a == MARKS[t]) for a, t in zip(actual, target)):
            return "correct_spelling_feedback"
    return "incorrect"


def iter_items():
    for ln, lesson in enumerate(LESSONS, 1):
        for qn, item in enumerate(lesson["items"], 1):
            yield f"L{ln:02}Q{qn:02}", item
    for qn, item in enumerate(ASSESSMENT, 1):
        yield f"A{qn:02}", item


def validate(lessons=LESSONS, assessment=ASSESSMENT, stories=STORIES, translations=TRANSLATIONS):
    try:
        return _validate(lessons, assessment, stories, translations)
    except (KeyError, TypeError, AttributeError, ValueError) as exc:
        return [f"Malformed authoring data: {type(exc).__name__}: {exc}"]


def _validate(lessons, assessment, stories, translations):
    errors = []
    def check(ok, message):
        if not ok:
            errors.append(message)
    def localized(value, location):
        check(isinstance(value, dict) and set(value) == {"en", "ru"}
              and all(isinstance(v, str) and v.strip() for v in value.values()),
              f"{location}: needs nonempty EN/RU")

    check(8 <= len(lessons) <= 10, "topic: needs 8–10 lessons")
    check(len(assessment) == 10, "assessment: needs exactly 10 items")
    seen_kinds = set()
    for ln, lesson in enumerate(lessons, 1):
        localized(lesson.get("title"), f"L{ln} title")
        localized(lesson.get("support"), f"L{ln} support")
        check(8 <= len(lesson.get("items", [])) <= 10, f"L{ln}: needs 8–10 interactions")
        check(any(i.get("kind") == "listening" for i in lesson["items"]), f"L{ln}: needs listening")
    items = [(f"L{l+1:02}Q{q+1:02}", item) for l, lesson in enumerate(lessons)
             for q, item in enumerate(lesson["items"])]
    items += [(f"A{q+1:02}", item) for q, item in enumerate(assessment)]
    for location, item in items:
        kind = item.get("kind")
        check(kind in KINDS, f"{location}: unsupported kind")
        seen_kinds.add(kind)
        localized(item.get("prompt"), f"{location} prompt")
        localized(item.get("explanation"), f"{location} explanation")
        check(bool(item.get("objective")), f"{location}: missing objective")
        if kind == "choice":
            opts = item.get("options", [])
            check(len(opts) == 4 and all(isinstance(o, str) and o.strip() for o in opts),
                  f"{location}: choice requires four nonempty options")
            check(len(set(map(normalize, opts))) == len(opts), f"{location}: duplicate options")
            check(type(item.get("correct")) is int and 0 <= item["correct"] < len(opts),
                  f"{location}: invalid correct option")
        elif kind == "matching":
            pairs = item.get("pairs", [])
            check(3 <= len(pairs) <= 4, f"{location}: matching needs 3–4 pairs")
            check(len({p.get("pl") for p in pairs}) == len(pairs), f"{location}: duplicate left pair")
            for p in pairs:
                check(isinstance(p.get("pl"), str) and bool(p["pl"].strip()),
                      f"{location}: needs nonempty Polish matching phrase")
                localized(p.get("meaning"), f"{location} pair")
            for lang in ("en", "ru"):
                values = [p.get("meaning", {}).get(lang) for p in pairs]
                check(len(set(values)) == len(values), f"{location}: ambiguous {lang} matches")
        elif kind in {"typed", "fill_blank", "listening"}:
            answer = item.get("answer")
            check(isinstance(answer, str) and bool(answer.strip()), f"{location}: empty answer")
            variants = item.get("variants")
            check(isinstance(variants, list) and all(isinstance(v, str) and v.strip() for v in variants),
                  f"{location}: invalid variants")
            if isinstance(answer, str) and isinstance(variants, list):
                all_answers = [normalize(v) for v in [answer, *variants]]
                check(len(set(all_answers)) == len(all_answers), f"{location}: duplicate variants")
            if kind == "fill_blank":
                check(item.get("sentence", "").count("___") == 1, f"{location}: needs one blank")
            if kind == "listening":
                check(item.get("script") == answer, f"{location}: transcript does not match answer")
                check(answer in translations, f"{location}: missing transcript translation")
    check(seen_kinds == KINDS, "topic: all five exercise types required")
    prereq_objectives = {lesson["objective"] for lesson in lessons[:6]}
    check({i["objective"] for i in assessment} <= prereq_objectives,
          "assessment: assesses material beyond unlock boundary")
    check({i["objective"] for i in assessment} == prereq_objectives,
          "assessment: missing first-six-lesson objective")
    for text, meaning in translations.items():
        check(bool(text.strip()), "translation: empty target")
        localized(meaning, f"translation {text}")
    for story in stories:
        localized(story.get("title"), f"{story['id']} title")
        localized(story.get("context"), f"{story['id']} context")
        localized(story.get("interaction"), f"{story['id']} interaction")
        check(1 <= story["lesson"] <= len(lessons), f"{story['id']}: invalid lesson")
        for role, text in story["turns"]:
            check(role in {"role.guide", "role.newcomer", "role.cafe-host"}, f"{story['id']}: unknown role")
            check(text in translations, f"{story['id']}: missing translation for {text}")
    return errors


def review_markdown():
    lines = ["# First topic — review copy", "", "Original authoring source, not app-import serialization. Acceptance pending.", ""]
    for ln, lesson in enumerate(LESSONS, 1):
        lines += [f"## Lesson {ln}: {lesson['title']['en']} / {lesson['title']['ru']}", "",
                  f"Support EN: {lesson['support']['en']}", f"Support RU: {lesson['support']['ru']}", ""]
        for qn, item in enumerate(lesson["items"], 1):
            lines += render_item(f"L{ln:02}Q{qn:02}", item)
    lines += ["## Skip assessment — 8/10 → lesson 07", ""]
    for qn, item in enumerate(ASSESSMENT, 1):
        lines += render_item(f"A{qn:02}", item)
    lines += ["## Stories", ""]
    for story in STORIES:
        lines += [f"### {story['id']}", "", story["context"]["en"], story["context"]["ru"], ""]
        for role, text in story["turns"]:
            meaning = TRANSLATIONS[text]
            lines += [f"- {role}: **{text}** — {meaning['en']} / {meaning['ru']}"]
        lines += [""]
    return "\n".join(line.rstrip() for line in lines).rstrip() + "\n"


def render_item(location, item):
    lines = [f"### {location} · {item['kind']} · {item['objective']}", "",
             f"EN: {item['prompt']['en']}", f"RU: {item['prompt']['ru']}"]
    if "sentence" in item:
        lines += [f"Text: {item['sentence']}"]
    if item["kind"] == "choice":
        lines += [f"- {'✓' if i == item['correct'] else '✗'} {o}" for i, o in enumerate(item["options"])]
    elif item["kind"] == "matching":
        lines += [f"- {p['pl']} ↔ {p['meaning']['en']} / {p['meaning']['ru']}" for p in item["pairs"]]
    else:
        lines += [f"Answer: **{item['answer']}**", f"Variants: {', '.join(item['variants']) or '(canonical only)'}"]
    if "script" in item:
        lines += [f"Listening script: {item['script']}"]
    lines += [f"Feedback EN: {item['explanation']['en']}", f"Feedback RU: {item['explanation']['ru']}", ""]
    return lines


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--review-copy", action="store_true")
    args = parser.parse_args()
    errors = validate()
    report = {"status": "FAIL" if errors else "PASS", "scope": "authoring structure only",
              "lessons": len(LESSONS), "lessonItems": sum(len(l["items"]) for l in LESSONS),
              "assessmentItems": len(ASSESSMENT), "stories": len(STORIES),
              "sourceSha256": hashlib.sha256(Path(__file__).with_name("authored.py").read_bytes()).hexdigest(),
              "errors": errors, "notProven": ["language acceptance", "media", "human review", "app integration", "learner timing"]}
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if args.review_copy and not errors:
        (ROOT / "content/course/drafts/review-copy.md").write_text(review_markdown())
    return bool(errors)


if __name__ == "__main__":
    sys.exit(main())
