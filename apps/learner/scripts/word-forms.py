"""The forms of the course's words, from the grammatical dictionary of Polish (SGJP).

Nobody types an ending by hand: Morfeusz 2 (https://morfeusz.sgjp.pl, BSD licence) has them all.
Run it after a change of a topic's vocabulary, from apps/learner:

    uv venv /tmp/morfeusz && uv pip install --python /tmp/morfeusz/bin/python morfeusz2 && \\
    /tmp/morfeusz/bin/python scripts/word-forms.py topic-01

The words that no unit teaches are in the folder „themes”.
"""

import json
import subprocess
import sys

import morfeusz2

CASES = ['nom', 'gen', 'dat', 'acc', 'inst', 'loc']
# Marked by SGJP as old, bookish or rare. The usual form wins when there is one.
MARKED = {
    *('daw.', 'przest.', 'arch.', 'rzad.', 'char.', 'książk.', 'pot.', 'niezal.', 'środ.'),
    *('monet.', 'po_liczebniku'),
}
# The gender people use when the dictionary allows two.
GENDER = {
    **{word: 'm3' for word in ('pączek', 'kwadrans', 'kaloryfer', 'grafik', 'kapeć', 'lek', 'katar')},
    **{word: 'm3' for word in ('plaster', 'parasol', 'kosz', 'młotek', 'gwóźdź', 'kabel', 'paznokieć')},
    **{word: 'm3' for word in ('powód', 'strach', 'lód')},
    **{'przodek': 'm1', 'bałwan': 'm2', 'pilot': 'm2'},
}
# A person and a thing at once. The table shows the person, and a tap finds the thing too.
BOTH = {'przewodnik'}
# Two words in one: przestanę, to stop, and not przestoję, to stand through; rządu, of the
# government, and not rzędu, of the row.
TWINS = {
    **{'przestać': '~anę', 'stać': 'Vp', 'spaść': '~dnę', 'wpaść': '~dnę', 'wysłać': '~ślę'},
    **{'rząd': '~ądu', 'pas': '~a', 'kantor': 'Sm3', 'sędzia': 'Sm1', 'zamek': '~u'},
    **{'powód': 'Sm3', 'strach': 'Sm3', 'lód': 'Sm3', 'bałwan': 'Sm2', 'pilot': 'Sm2'},
    **{'młotek': 'Sm3', 'kabel': 'Sm3'},
}
# Correct, but hardly anybody says them.
RARE = {
    *('piętr', 'lokatorowie', 'zaleli', 'grzeli', 'podleli'),
    *('szepcę', 'szepcesz', 'szepce', 'szepcemy', 'szepcecie', 'szepcą'),
    *('przeziąb', 'przeziąbmy', 'przeziąbcie'),
    *('przystanka', 'portfelów', 'cieniów', 'podobien'),
    *('uródź', 'uródźmy', 'uródźcie', 'ródź', 'ródźmy', 'ródźcie', 'pogodź', 'pogodźmy', 'pogodźcie'),
    *('maście', 'czele', 'proga', 'proszka', 'kurzów', 'koszów', 'gwoźdźmi', 'gałęźmi', 'koszta'),
    *('współlokatorowie', 'reżyserowie', 'bohaterzy', 'awizów', 'ratuszów', 'tłoka', 'niepokoi'),
    *('zająców', 'motylów', 'jeżów', 'złodziejów', 'południowi', 'sędzię', 'sędzim'),
    *('tłumaczów', 'słuchaczów', 'wolontariuszów', 'podgrzeli', 'naleli'),
    *('zamróź', 'zamróźmy', 'zamróźcie', 'spojrzyj', 'spojrzyjmy', 'spojrzyjcie'),
    *('zadomowij', 'zadomowijmy', 'zadomowijcie'),
}
# The same, by the beginning: zmarźniesz, zmarźliśmy, obleliście.
RARE_STEMS = (
    *('marźn', 'marźl', 'zmarźn', 'zmarźl', 'obleli', 'wieli', 'zawieli', 'odtch'),
    *('policzeka', 'policzeki', 'policzeko', 'policzeku', 'policzekó'),
)
# The same, where the form belongs to another word as well: przyjaźń, friendship.
RARE_OF = {
    'przyjaźnić': {'przyjaźń', 'przyjaźńmy', 'przyjaźńcie'},
    'zaprzyjaźnić': {'zaprzyjaźń', 'zaprzyjaźńmy', 'zaprzyjaźńcie'},
    'śmiać': {'śmieli'},
    'akt': {'akta'},
    'przekonywać': {'przekonyw' + end for end in ('am', 'asz', 'a', 'amy', 'acie', 'ają', 'aj', 'ajmy', 'ajcie')},
    'pogłaskać': {'pogłask' + end for end in ('am', 'asz', 'a', 'amy', 'acie', 'ają', 'aj', 'ajmy', 'ajcie')},
    # As if it were an adjective.
    'odprawa': {'odprawej', 'odprawe', 'odprawych', 'odprawym', 'odprawymi'},
}
# The usual one of two forms, when the other one is right in another case.
USUAL = {
    **{('krzak', 'sg', 'gen'): 'krzaka', ('bandaż', 'sg', 'gen'): 'bandaża'},
    **{('odprawa', 'sg', 'acc'): 'odprawę', ('sędzia', 'sg', 'gen'): 'sędziego'},
    **{('sędzia', 'sg', 'dat'): 'sędziemu', ('sędzia', 'sg', 'acc'): 'sędziego'},
    **{('śmieć', 'pl', 'nom'): 'śmieci', ('śmieć', 'pl', 'acc'): 'śmieci'},
}
# Forms that the dictionary keeps apart, though everybody uses them.
MORE = {'wnuk': ['wnuki']}
# Words that are inflected through one of their parts.
HEADS = {
    'plany': 'plan',
    'inny termin': 'termin',
    'nie dam rady': 'dać',
    'ominie mnie': 'ominąć',
    'kapcie': 'kapeć',
    'słuchawki': 'słuchawka',
    'nadgodziny': 'nadgodzina',
    **{'śmieci': 'śmieć', 'narty': 'narta', 'łyżwy': 'łyżwa', 'zakwasy': 'zakwas', 'wąsy': 'wąs'},
    **{'fajerwerki': 'fajerwerk', 'życzenia': 'życzenie'},
}
ONLY_PLURAL = {
    *('plany', 'kapcie', 'słuchawki', 'nadgodziny', 'śmieci', 'narty', 'łyżwy', 'zakwasy', 'wąsy'),
    *('fajerwerki', 'życzenia'),
}
# A noun with its adjective: both change. The adjective, the noun, and which of them comes first.
PAIRS = {
    'złota rączka': ('złoty', 'rączka', True),
    'cisza nocna': ('nocny', 'cisza', False),
    'klatka schodowa': ('schodowy', 'klatka', False),
    'rozmowa kwalifikacyjna': ('kwalifikacyjny', 'rozmowa', False),
    'dowód osobisty': ('osobisty', 'dowód', False),
    'list polecony': ('polecony', 'list', False),
    'gra planszowa': ('planszowy', 'gra', False),
    'sztuczna inteligencja': ('sztuczny', 'inteligencja', True),
    'wesołe miasteczko': ('wesoły', 'miasteczko', True),
}
# Only the first noun changes: karta pobytu, bez karty pobytu.
TAILS = {
    *('karta pobytu', 'prawo jazdy', 'rozkład jazdy', 'akt urodzenia', 'pora roku'),
    'pewność siebie',
}
# An adjective that the dictionary keeps as a form of its verb.
MADE_OF = {
    **{'umeblowany': 'umeblować', 'zatłoczony': 'zatłoczyć', 'używany': 'używać'},
    'polecony': 'polecić',
}
# Adjectives the dictionary keeps under their positive degree.
SUPERLATIVES = {'najbliższy': 'bliski'}
# The dictionary compares what nobody compares: a shop is not more closed than another.
NO_MORE = {
    *('nieczynny', 'nieaktualny', 'zamknięty', 'jedyny', 'dorosły', 'niezbędny', 'nieważny'),
    *('doświadczony', 'główny', 'zbędny', 'odpowiedni', 'nagły', 'doskonały', 'niezwykły'),
    *('zwykły', 'fałszywy', 'głuchy', 'ogromny', 'wściekły', 'przezroczysty', 'sztuczny', 'okropny'),
}

# Whole past forms, założyłam, and not the stem and the ending apart.
morf = morfeusz2.Morfeusz(generate=True, praet='composite')


def tagged(lemma):
    """(form, tag parts, labels) for everything the dictionary knows about a lemma."""
    if ' ' in lemma or ',' in lemma:
        return []
    return [
        (form, [set(p.split('.')) for p in tag.split(':')], {x for l in labels for x in l.split(',')})
        for form, base, tag, _, labels in morf.generate(lemma)
        if base.split(':')[0] == lemma
        and TWINS.get(lemma, '') in base
        and form not in RARE
        and form not in RARE_OF.get(lemma, ())
        and not form.startswith(RARE_STEMS)
    ]


def usual(found):
    """Forms in the order of the dictionary, without the marked ones if another one exists."""
    plain = [form for form, labels in found if not labels & MARKED]
    out = []
    for form in plain or [form for form, _ in found]:
        if form not in out:
            out.append(form)
    return '/'.join(out)


def rest_of(found, shown):
    """The forms that the tables do not show."""
    seen = {f for form in shown for f in form.split('/')}
    out = []
    for form, _, labels in found:
        if form not in seen and form not in out and not labels & MARKED:
            out.append(form)
    return {'also': out} if out else {}


def participle(word):
    """ppas:sg:nom:m3:perf:aff has the aspect where an adjective has its degree."""
    return [
        (f, tag[:4] + [{'pos'}], labels)
        for f, tag, labels in tagged(MADE_OF[word])
        if 'ppas' in tag[0] and 'aff' in tag[5]
    ]


def pair(word):
    adjective_, noun_, first = PAIRS[word]
    own = noun(noun_)
    all_ = (
        participle(adjective_)
        if adjective_ in MADE_OF
        else [x for x in tagged(adjective_) if 'adj' in x[1][0] and 'pos' in x[1][4]]
    )

    def beside(number, forms):
        # All men among these pairs are things.
        gender = 'm3' if own['gender'] == 'm' else own['gender']
        out = []
        for case, form in zip(CASES, forms):
            mine = usual(
                [
                    (f, labels)
                    for f, tag, labels in all_
                    if number in tag[1] and case in tag[2] and any(g.startswith(gender) for g in tag[3])
                ]
            )
            out.append(' '.join([mine, form] if first else [form, mine]))
        return out

    return {**own, 'sg': beside('sg', own['sg']), 'pl': beside('pl', own['pl'])}


def noun(word):
    if word in PAIRS:
        return pair(word)
    if word in TAILS:
        head, tail = word.split(' ', 1)
        own = noun(head)
        return {**own, **{n: [f'{form} {tail}' for form in own[n]] for n in ('sg', 'pl')}}
    lemma = HEADS.get(word, word)
    all_ = [x for x in tagged(lemma) if 'subst' in x[1][0]]
    genders = [next(iter(tag[3])) for _, tag, _ in all_]
    gender = GENDER.get(lemma) or max(sorted(set(genders)), key=genders.count)
    mine = [x for x in all_ if gender in x[1][3]]

    def row(number):
        return [
            USUAL.get((lemma, number, case))
            or usual([(f, labels) for f, tag, labels in mine if number in tag[1] and case in tag[2]])
            for case in CASES
        ]

    one, many = row('sg'), row('pl')
    if not any(one) or word in ONLY_PLURAL:
        # The table shows only „them”, but a tap on one slipper finds the page as well.
        single = rest_of([x for x in mine if 'sg' in x[1][1]], many)
        return {'kind': 'noun', 'gender': 'pl', 'pl': many, **single}
    thing = rest_of(all_, one + many) if word in BOTH else {'also': MORE[word]} if word in MORE else {}
    return {'kind': 'noun', 'gender': gender[0], 'sg': one, 'pl': many, **thing}


def verb(word):
    parts = word.split()
    lemma = HEADS.get(word, parts[0])
    rest = '' if word in HEADS else ''.join(' ' + p for p in parts[1:])
    all_ = [x for x in tagged(lemma) if x[1][0] & {'fin', 'praet', 'cond', 'impt', 'inf', 'bedzie'}]
    # Pasować also has a rare perfective twin, to dub a knight. The everyday verb wins.
    aspect = 'imperf' if any('imperf' in part for _, tag, _ in all_ for part in tag) else 'perf'

    def form(*wanted):
        return usual(
            [(f, labels) for f, tag, labels in all_ if all(any(w in p for p in tag) for w in wanted)]
        )

    def full(f):
        return '/'.join(x + rest for x in f.split('/')) if f else ''

    people = [(n, p) for n in ('sg', 'pl') for p in ('pri', 'sec', 'ter')]
    out = {
        'kind': 'verb',
        'aspect': aspect,
        'now': [full(form('fin', n, p)) for n, p in people],
        'past': [
            full(form('praet', 'ter', *w))
            for w in (('sg', 'm1'), ('sg', 'f'), ('sg', 'n'), ('pl', 'm1'), ('pl', 'f'))
        ],
        'order': [full(form('impt', *w)) for w in (('sg', 'sec'), ('pl', 'pri'), ('pl', 'sec'))],
    }
    shown = [f for key in ('now', 'past', 'order') for f in out[key]]
    # I and you in the past, and would. A neuter „I” exists on paper only.
    whole = [
        (f + rest, tag, labels)
        for f, tag, labels in all_
        if (tag[0] & {'praet', 'cond'}) and not (tag[2] == {'n'} and tag[3] & {'pri', 'sec'})
    ]
    return {**out, **rest_of(whole, shown)}


def should(word):
    """Powinien: only the present, and he and she end it in different ways."""
    all_ = [x for x in tagged(word) if 'winien' in x[1][0] and len(x[1]) > 4]
    # The dictionary has powinnyśmy among the forms of „you”, so the ending tells who it is.
    ends = {'sg': ['m', 'ś', ''], 'pl': ['śmy', 'ście', '']}

    def one(number, end, who):
        return next(
            f
            for f, tag, _ in all_
            if number in tag[1] and who in tag[2] and (f.endswith(end) if end else 'ter' in tag[3])
        )

    now = [one(n, end, 'm1') + '/' + one(n, end, 'f') for n in ends for end in ends[n]]
    it = [x for x in all_ if 'n' in x[1][2] and 'ter' in x[1][3]]
    return {'kind': 'verb', 'aspect': 'imperf', 'now': now, 'past': [], 'order': [], **rest_of(it, now)}


def adjective(word):
    top = SUPERLATIVES.get(word)
    if word in MADE_OF:
        all_ = participle(word)
    else:
        all_ = [x for x in tagged(top or word) if 'adj' in x[1][0]]
    if not all_:
        return None

    def form(number, gender, degree):
        return usual(
            [
                (f, labels)
                for f, tag, labels in all_
                if len(tag) > 4 and number in tag[1] and 'nom' in tag[2] and gender in tag[3] and degree in tag[4]
            ]
        )

    places = [('sg', 'm3'), ('sg', 'f'), ('sg', 'n'), ('pl', 'm1'), ('pl', 'f')]
    out = {'kind': 'adjective', 'forms': [form(n, g, 'sup' if top else 'pos') for n, g in places]}
    more = '' if top or word in NO_MORE else form('sg', 'm3', 'com')
    own = [x for x in all_ if len(x[1]) > 4 and ('sup' if top else 'pos') in x[1][4]]
    return {**out, **({'more': more} if more else {}), **rest_of(own, out['forms'])}


def main(topic):
    script = (
        "import('./src/course/%s/vocabulary.ts').then(({ vocabulary }) => "
        'console.log(JSON.stringify(vocabulary.flat())))' % topic
    )
    node = ['node', '--experimental-strip-types', '--no-warnings', '-e', script]
    words = json.loads(subprocess.run(node, check=True, capture_output=True, text=True).stdout)
    out = {}
    for w in words:
        word, kind = w['pl'], w['kind']
        found = (
            noun(word)
            if kind == 'noun'
            else verb(word)
            if kind == 'verb' or word in HEADS
            else should(word)
            if word == 'powinien'
            else adjective(word)
        )
        if not found:
            continue
        out[word] = found
        if w.get('pair'):
            out[w['pair']] = verb(w['pair'])
    lines = ['  %s: %s,' % (json.dumps(k, ensure_ascii=False), json.dumps(v, ensure_ascii=False)) for k, v in out.items()]
    head = (
        "import type { Forms } from '../dictionary.ts';\n\n"
        '/** Written by scripts/word-forms.py from the grammatical dictionary SGJP. Do not edit. */\n'
        'export const forms: Record<string, Forms> = {\n'
    )
    with open('src/course/%s/forms.ts' % topic, 'w') as file:
        file.write(head + '\n'.join(lines) + '\n};\n')
    print(len(out), 'words')


main(sys.argv[1])
