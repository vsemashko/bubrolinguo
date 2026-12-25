"""Words that look like a slip and are another word: wyłącz and włącz, zamienić and zmienić.

A typed answer may have one wrong letter in a word. That must not turn „switch it on” into „switch
it off”. For every word of the accepted answers this script looks for other Polish words one letter
away: verbs that differ in the beginning, and words that the course itself uses. The marks of Polish
letters do not count, because the grader forgives them. Forms of the same word are no twins: the
grader knows them by their tails. The few it would take for a slip, such as może for mogę, stand in
a list of their own.

Run it after new exercises, from apps/learner, with the environment of word-forms.py:

    /tmp/morfeusz/bin/python scripts/word-twins.py
"""

import json
import os
import subprocess
import unicodedata

import morfeusz2

LETTERS = 'aąbcćdeęfghijklłmnńoóprsśtuwyzźż'
SHORTEST = 4
# As in word-forms.py: old, bookish and rare words are no reason to doubt a slip.
MARKED = {'daw.', 'przest.', 'arch.', 'rzad.', 'char.', 'książk.', 'pot.', 'gwar.', 'śr.', 'wulg.'}

morf = morfeusz2.Morfeusz(praet='composite')

TEXTS = """
import { splitAll } from './scripts/answer-words.mjs';
console.log(JSON.stringify(await splitAll()));
"""


def readings(word):
    """(lemma, is it a verb) for every usual reading of a word."""
    out = set()
    for _, _, (_, base, tag, _, labels) in morf.analyse(word):
        if tag == 'ign' or {x for l in labels for x in l.split(',')} & MARKED:
            continue
        verb = tag.split(':')[0] in {'fin', 'praet', 'impt', 'inf', 'cond', 'bedzie'}
        out.add((base.split(':')[0], verb))
    return out


def one_slip_away(word):
    cuts = [(word[:i], word[i:]) for i in range(len(word) + 1)]
    return {
        *(a + b[1:] for a, b in cuts if b),
        *(a + b[1] + b[0] + b[2:] for a, b in cuts if len(b) > 1),
        *(a + c + b[1:] for a, b in cuts if b for c in LETTERS),
        *(a + c + b for a, b in cuts for c in LETTERS),
    } - {word}


def plain(word):
    """As in src/concert/grade.ts: without the marks."""
    letters = unicodedata.normalize('NFD', word.replace('ł', 'l'))
    return ''.join(c for c in letters if not unicodedata.combining(c))


def index(words):
    """The words of the course by their plain letters."""
    out = {}
    for word in words:
        out.setdefault(plain(word), set()).add(word)
    return out


def other_verb(mine, theirs):
    """Two verbs with one root: the beginning differs, the last four letters are the same."""
    return any(a != b and va and vb and a[-4:] == b[-4:] for a, va in mine for b, vb in theirs)


def only_the_tail(word, near):
    """
    Dobrze and dobre: the grader takes a changed ending for a wrong form, and says so. Two letters
    are half of a short word, so moje is no form of mogę.
    """
    return len(word) > SHORTEST and word[:-2] == near[: len(word) - 2]


def looks_like_a_slip(typed, word):
    """The end of the word does not say that it is another form. The rule of src/concert/grade.ts."""
    a, b = plain(typed), plain(word)
    if a not in one_slip_away(b):
        return False
    shared = len(os.path.commonprefix([a, b]))
    return shared < len(b) - 2 or (shared == len(b) - 2 and a[-1] == b[-1])


def forms(word):
    """Every usual form of the words this one can belong to."""
    return {
        form
        for lemma, _ in readings(word)
        for form, _, _, _, labels in morf.generate(lemma)
        if ' ' not in form and not {x for l in labels for x in l.split(',')} & MARKED
    } - {word}


def record(name, comment, words):
    lines = ['  %s: %s,' % tuple(json.dumps(x, ensure_ascii=False) for x in pair) for pair in words.items()]
    return '/** %s */\nexport const %s: Record<string, string> = {\n%s\n};\n' % (comment, name, '\n'.join(lines))


def main():
    node = ['node', '--experimental-strip-types', '--no-warnings', '--input-type=module', '-e', TEXTS]
    data = json.loads(subprocess.run(node, check=True, capture_output=True, text=True).stdout)
    known = index(data['known'])
    out = {}
    kin = {}
    for word in sorted(data['answers']):
        if len(word) < SHORTEST:
            continue
        mine = readings(word)
        # Names of people are not in the dictionary.
        if not mine:
            continue
        found = []
        close = one_slip_away(plain(word)) | {plain(word)}
        used = set().union(*(known.get(near, set()) for near in close)) - {word}
        for near in one_slip_away(word) | used:
            if len(near) < SHORTEST - 1:
                continue
            theirs = readings(near)
            if not theirs or {a for a, _ in mine} & {b for b, _ in theirs}:
                continue
            verbs = any(v for _, v in mine) and any(v for _, v in theirs)
            if only_the_tail(word, near) and not verbs:
                continue
            if near in used or other_verb(mine, theirs):
                found.append(near)
        if found:
            out[word] = ' '.join(sorted(found))
        same = sorted(form for form in forms(word) if looks_like_a_slip(form, word))
        if same:
            kin[word] = ' '.join(same)
    with open('src/concert/twins.ts', 'w') as file:
        file.write('// Written by scripts/word-twins.py, do not edit.\n\n')
        file.write(record('twins', 'Other words one letter away.', out) + '\n')
        file.write(record('kin', 'Other forms of the same word that look like a slip: może for mogę.', kin))
    print(len(data['answers']), 'words in answers,', len(out), 'have twins and', len(kin), 'have such forms')


main()
