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
    'sztos': 'm3',  # In the sense of something great, biernik is usually sztos.
    'przypał': 'm3',  # An embarrassing situation, not the person who caused one.
    'oryginał': 'm3',  # An original document. The eccentric person takes oryginała.
    **{word: 'm3' for word in ('pączek', 'kwadrans', 'kaloryfer', 'grafik', 'kapeć', 'lek', 'katar')},
    **{word: 'm3' for word in ('plaster', 'parasol', 'kosz', 'młotek', 'gwóźdź', 'kabel', 'paznokieć')},
    **{word: 'm3' for word in ('powód', 'strach', 'lód')},
    **{'przodek': 'm1', 'bałwan': 'm2', 'pilot': 'm2', 'burak': 'm2'},
    **{word: 'm2' for word in ('anioł', 'wampir', 'pies', 'kot', 'orzeł', 'sms', 'dzieciak', 'wąż')},
    **{word: 'm3' for word in ('model', 'aparat', 'but', 'palec', 'ząb', 'plus', 'dół', 'stop', 'metal')},
    **{word: 'm3' for word in ('marsz', 'typ', 'link', 'post', 'tysiąc', 'czerwiec', 'łeb', 'funt')},
    **{word: 'm3' for word in ('sport', 'autobus', 'talent', 'rock', 'mail', 'biegun')},
}
# Show the preferred gender in the table and let a search find the other forms too.
BOTH = {'przewodnik', 'sztos'}
# Two words in one: przestanę, to stop, and not przestoję, to stand through; rządu, of the
# government, and not rzędu, of the row.
TWINS = {
    **{'przestać': '~anę', 'stać się': 'Vp', 'stać': 'Vi', 'spaść': '~dnę', 'wpaść': '~dnę', 'wysłać': '~ślę'},
    **{'rząd': '~ądu', 'pas': '~a', 'kantor': 'Sm3', 'sędzia': 'Sm1', 'zamek': '~u'},
    **{'powód': 'Sm3', 'strach': 'Sm3', 'lód': 'Sm3', 'bałwan': 'Sm2', 'pilot': 'Sm2'},
    **{'młotek': 'Sm3', 'kabel': 'Sm3', 'marsz': 'Sm3', 'kupić': 'Vp', 'paść': 'Vp'},
    **{'wypaść': '~dnę', 'upaść': '~dnę', 'przejrzeć': '~zę', 'boleć': '~lę'},
    **{'przesłać': '~ślę', 'przysłać': '~ślę', 'stawić': 'Vp'},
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
    *('zająców', 'motylów', 'jeżów', 'złodziejów', 'sędzię', 'sędzim'),
    *('zrozumiej', 'zrozumiejmy', 'zrozumiejcie', 'jeździj', 'jeździjmy', 'jeździjcie'),
    *('dowodź', 'dowodźmy', 'dowodźcie', 'któren', 'każden', 'niektóren', 'niewinien', 'rówien'),
    *('mędrszy', 'milejszy', 'czyściejszy', 'puściejszy', 'zieleni'),
    *('tłumaczów', 'słuchaczów', 'wolontariuszów', 'podgrzeli', 'naleli'),
    *('zamróź', 'zamróźmy', 'zamróźcie', 'spojrzyj', 'spojrzyjmy', 'spojrzyjcie'),
    *('zadomowij', 'zadomowijmy', 'zadomowijcie'),
}
# The same, by the beginning: zmarźniesz, zmarźliśmy, obleliście.
RARE_STEMS = (
    *('marźn', 'marźl', 'zmarźn', 'zmarźl', 'obleli', 'wieli', 'zawieli', 'odtch'),
    *('leli', 'doleli', 'przeleli', 'rozleli', 'zawrzał', 'zawrzel'),
    *('policzeka', 'policzeki', 'policzeko', 'policzeku', 'policzekó'),
)
# The same, where the form belongs to another word as well: przyjaźń, friendship.
RARE_OF = {
    'przyjaźnić': {'przyjaźń', 'przyjaźńmy', 'przyjaźńcie'},
    'zaprzyjaźnić': {'zaprzyjaźń', 'zaprzyjaźńmy', 'zaprzyjaźńcie'},
    'śmiać': {'śmieli'},
    'dziać': {'dzieli', 'dzieliby'},
    'akt': {'akta'},
    'przekonywać': {'przekonyw' + end for end in ('am', 'asz', 'a', 'amy', 'acie', 'ają', 'aj', 'ajmy', 'ajcie')},
    'pogłaskać': {'pogłask' + end for end in ('am', 'asz', 'a', 'amy', 'acie', 'ają', 'aj', 'ajmy', 'ajcie')},
    # Two forms in the dictionary, and people say the other one.
    'południe': {'południowi'},
    'mój': {'ma', 'me', 'mą', 'mego', 'mej', 'memu', 'mych', 'mym', 'mymi'},
    'twój': {'twa', 'twe', 'twą', 'twego', 'twej', 'twemu', 'twych', 'twym', 'twymi'},
    'swój': {'swa', 'swe', 'swą', 'swego', 'swej', 'swemu', 'swych', 'swym', 'swymi'},
    'dostawać': {'dostawa' + end for end in ('m', 'sz', '', 'my', 'cie', 'ją')},
    'wykonywać': {'wykonyw' + end for end in ('am', 'asz', 'a', 'amy', 'acie', 'ają', 'aj', 'ajmy', 'ajcie')},
    'dzień': {'dnie'},
    'bóg': {'bogowi'},
    'pokój': {'pokojów'},
    'uczeń': {'uczni'},
    'cud': {'cudy'},
    'przód': {'przedzie'},
    'bitwa': {'bitw'},
    'torba': {'torb'},
    'kontrakt': {'kontrakta'},
    'interes': {'interesa'},
    'organ': {'organa'},
    'romans': {'romansy'},
    'grunt': {'grunta'},
    'gust': {'gusta'},
    'dystans': {'dystansy'},
    'orzeł': {'orłu'},
    'olej': {'olei'},
    'piękno': {'piękn'},
    'oblicze': {'obliczy'},
    'wszechświat': {'wszechświatu'},
    'organizm': {'organiźmie'},
    'mechanizm': {'mechaniźmie'},
    'konsumpcjonizm': {'konsumpcjoniźmie'},
    # A contract is concluded, and water only comes to the boil.
    'zawrzeć': {'zawrzę', 'zawresz', 'zawre', 'zawremy', 'zawrecie', 'zawrzą'},
    'lew': {'lew' + end for end in ('a', 'owi', 'em', 'ie', 'y', 'ów', 'om', 'ami', 'ach')},
    'protokół': {'protokół' + end for end in ('u', 'owi', 'em', 'y', 'ów', 'om', 'ami', 'ach')} | {'protokóle'},
    'sms': {'sms' + end for end in ('a', 'owi', 'em', 'ie', 'y', 'ów', 'om', 'ami', 'ach')},
    'dwa': {'dwu', 'dwom'},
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
# The same for whole groups. One says „hoteli” and „graczy”, „hotelów” is the second choice.
SHORT_GENITIVE = {
    *('hotel', 'koleś', 'serial', 'model', 'nóż', 'alkohol', 'kumpel', 'profil', 'symbol', 'gracz'),
    *('fundusz', 'scenariusz', 'portal', 'festiwal', 'krzyż', 'mail', 'geniusz', 'towarzysz', 'tunel'),
    *('funkcjonariusz', 'wąż', 'cykl', 'tatuaż', 'sojusz', 'lokal', 'wrzesień', 'kwiecień', 'grudzień'),
    *('sierpień', 'styczeń', 'handel', 'nudziarz', 'listonosz', 'jeleń'),
}
OFFICIALS = {
    **{word: 'owie' for word in ('profesor', 'oficer', 'burmistrz', 'senator', 'inżynier', 'ambasador')},
    **{word: 'owie' for word in ('opiekun',)},
    **{word: 'rzy' for word in ('dyrektor', 'autor', 'prokurator', 'gubernator', 'inspektor')},
    **{'prezes': 'esi', 'kuzyn': 'yni', 'kanar': 'rzy'},
}
for word in ('przypadek', 'program', 'wieczór', 'samolot', 'lot', 'bar', 'bal', 'kawał'):
    stem = {'przypadek': 'przypadk', 'wieczór': 'wieczor'}.get(word, word)
    USUAL[word, 'sg', 'gen'] = stem + 'u'
USUAL['metr', 'sg', 'gen'] = 'metra'
USUAL['krawat', 'sg', 'gen'] = 'krawata'
USUAL['odlot', 'sg', 'gen'] = 'odlotu'
USUAL['kumpela', 'pl', 'gen'] = 'kumpeli'
USUAL['gęba', 'pl', 'gen'] = 'gąb'
USUAL['poranek', 'sg', 'gen'] = 'poranka'
USUAL['bal', 'pl', 'gen'] = 'balów'
for word in ('fala', 'koszula', 'sala', 'skala', 'kula', 'mila', 'cela'):
    USUAL[word, 'pl', 'gen'] = word[:-1]
for word, stem in (('oko', 'ocz'), ('ucho', 'usz')):
    for case, end in zip(CASES, ('y', 'u', 'om', 'y', 'ami', 'ach')):
        USUAL[word, 'pl', case] = stem + end
for word, many in (('postać', 'postacie'), ('przepaść', 'przepaści')):
    USUAL[word, 'pl', 'nom'] = USUAL[word, 'pl', 'acc'] = many
# Forms that the dictionary keeps apart, though everybody uses them.
MORE = {'wnuk': ['wnuki']}
# People say „patrzeć” and „patrzył”: the dictionary has them as two verbs.
PAST_OF = {'patrzeć': 'patrzyć', 'popatrzeć': 'popatrzyć'}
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
    **{'fajerwerki': 'fajerwerk', 'życzenia': 'życzenie', 'pieniądze': 'pieniądz', 'włosy': 'włos'},
    'pozory': 'pozór',
}
ONLY_PLURAL = {
    *('plany', 'kapcie', 'słuchawki', 'nadgodziny', 'śmieci', 'narty', 'łyżwy', 'zakwasy', 'wąsy'),
    *('fajerwerki', 'życzenia', 'pieniądze', 'włosy', 'pozory'),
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
    'urząd skarbowy': ('skarbowy', 'urząd', False),
    'opłata skarbowa': ('skarbowy', 'opłata', False),
    'lekarz rodzinny': ('rodzinny', 'lekarz', False),
    'rejestracja telefoniczna': ('telefoniczny', 'rejestracja', False),
    'apteka dyżurna': ('dyżurny', 'apteka', False),
    'kod pocztowy': ('pocztowy', 'kod', False),
    'bilet miesięczny': ('miesięczny', 'bilet', False),
    'bilet jednorazowy': ('jednorazowy', 'bilet', False),
    'komunikacja zastępcza': ('zastępczy', 'komunikacja', False),
    'pociąg bezpośredni': ('bezpośredni', 'pociąg', False),
    'kasa samoobsługowa': ('samoobsługowy', 'kasa', False),
    'płatność zbliżeniowa': ('zbliżeniowy', 'płatność', False),
    'czynsz administracyjny': ('administracyjny', 'czynsz', False),
    'konto osobiste': ('osobisty', 'konto', False),
    'zlecenie stałe': ('stały', 'zlecenie', False),
    'wesołe miasteczko': ('wesoły', 'miasteczko', True),
}
# Only the first noun changes: karta pobytu, bez karty pobytu.
TAILS = {
    *('karta pobytu', 'prawo jazdy', 'rozkład jazdy', 'akt urodzenia', 'pora roku'),
    'pewność siebie',
    *('urząd stanu cywilnego', 'numer sprawy', 'kod e-recepty'),
    *('kod odbioru', 'potwierdzenie nadania', 'potwierdzenie odbioru'),
    *('numer przesyłki', 'punkt odbioru', 'zwrot do nadawcy'),
    *('przystanek na żądanie', 'miejsce przy oknie', 'karta stałego klienta'),
    *('dowód zakupu', 'zwrot na kartę', 'umowa najmu'),
    *('zwrot kaucji', 'numer konta', 'tytuł przelewu'),
    *('potwierdzenie przelewu', 'wyciąg z konta', 'przelew na telefon'),
}
# An adjective that the dictionary keeps as a form of its verb.
MADE_OF = {
    **{'umeblowany': 'umeblować', 'zatłoczony': 'zatłoczyć', 'używany': 'używać'},
    **{'polecony': 'polecić', 'narażony': 'narazić', 'zepsuty': 'zepsuć'},
}
# A noun that the dictionary keeps as a form of its verb.
DONE_OF = {'wykluczenie': 'wykluczyć', 'zameldowanie': 'zameldować'}
# Adjectives the dictionary keeps under their positive degree.
SUPERLATIVES = {'najbliższy': 'bliski'}
# The dictionary compares what nobody compares: a shop is not more closed than another.
NO_MORE = {
    *('cały', 'ostatni', 'różny', 'możliwy', 'czerwony', 'święty', 'idealny', 'prywatny', 'niezły'),
    *('osobisty', 'ulubiony', 'prawy', 'niemożliwy', 'właściwy', 'wewnętrzny', 'stały', 'ranny'),
    *('niewinny', 'tajny', 'konieczny', 'niewielki', 'winny', 'przeciwny', 'religijny', 'nielegalny'),
    *('szczególny', 'równy', 'ostateczny', 'żółty', 'bezpośredni', 'godny', 'klasyczny', 'ogólny'),
    *('kompletny', 'współczesny', 'ukochany', 'starożytny', 'różowy', 'zielony', 'powszechny'),
    *('górny', 'ekonomiczny', 'karny', 'niewłaściwy', 'śmiertelny', 'legalny', 'moralny', 'zgodny'),
    *('dowolny', 'szalony', 'znaczny', 'genialny', 'świetny', 'wspaniały', 'niesamowity', 'śliczny'),
    *('fantastyczny', 'słuszny', 'mroczny', 'marny', 'realny', 'porządny', 'widoczny', 'potężny'),
    *('nieczynny', 'nieaktualny', 'zamknięty', 'jedyny', 'dorosły', 'niezbędny', 'nieważny'),
    *('doświadczony', 'główny', 'zbędny', 'odpowiedni', 'nagły', 'doskonały', 'niezwykły'),
    *('zwykły', 'fałszywy', 'głuchy', 'ogromny', 'wściekły', 'przezroczysty', 'sztuczny', 'okropny'),
    *('słony', 'zepsuty', 'narażony'),
}

# Pronouns by hand: the dictionary does not say which form follows a preposition. The columns are the
# people, the rows are the cases, and „short” are the forms that stand without a preposition.
PRONOUNS = {
    'ja': ([['ja', 'mnie', 'mnie', 'mnie', 'mną', 'mnie']], ['mi']),
    'ty': ([['ty', 'ciebie', 'tobie', 'ciebie', 'tobą', 'tobie']], ['cię', 'ci']),
    'my': ([['my', 'nas', 'nam', 'nas', 'nami', 'nas']], []),
    'wy': ([['wy', 'was', 'wam', 'was', 'wami', 'was']], []),
    'siebie': ([['', 'siebie', 'sobie', 'siebie', 'sobą', 'sobie']], []),
    'on': (
        [
            ['on', 'niego', 'niemu', 'niego', 'nim', 'nim'],
            ['ona', 'niej', 'niej', 'nią', 'nią', 'niej'],
            ['oni/one', 'nich', 'nim', 'nich/nie', 'nimi', 'nich'],
        ],
        ['go', 'jego', 'mu', 'jemu', 'jej', 'ją', 'ich', 'im', 'je', 'ono'],
    ),
}
# Little words that change by case and have no plural of their own.
BY_CASE = {
    *('to', 'kto', 'co', 'nikt', 'nic', 'ktoś', 'coś', 'ktokolwiek', 'cokolwiek', 'wszystko', 'wszyscy'),
    *('dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć'),
    *('dwanaście', 'dwadzieścia', 'sto', 'oba', 'kilka', 'kilkanaście', 'kilkadziesiąt', 'parę'),
    *('wiele', 'niewiele', 'ile', 'tyle'),
}
# They show what one means, and stand before the noun: ten dom, ci ludzie. There is no „ten ten”.
POINTING = {
    *('ten', 'tamten', 'mój', 'twój', 'swój', 'nasz', 'wasz', 'sam', 'jaki', 'jakiś', 'taki'),
    *('który', 'któryś', 'każdy', 'żaden', 'pewien', 'jeden', 'inny', 'niektóry', 'wszelki', 'ów'),
    *('czyj', 'czyjś', 'jakikolwiek', 'cały'),
}
# What happens to things only: nobody says „I happened”.
THINGS_ONLY = {
    *('boleć', 'dziać się', 'wydarzyć się', 'zdarzyć się', 'zdarzać się', 'odbyć się', 'odbywać się'),
    *('wynikać', 'obowiązywać', 'kosztować', 'nadejść', 'nadchodzić', 'zajść', 'zachodzić'),
    *('wejść w życie', 'wchodzić w życie', 'dojść do skutku', 'dochodzić do skutku', 'iść jak po maśle'),
    *('wyjść na jaw', 'wychodzić na jaw'),
}

# Whole past forms, założyłam, and not the stem and the ending apart.
morf = morfeusz2.Morfeusz(generate=True, praet='composite')


def tagged(lemma, word=''):
    """(form, tag parts, labels) for everything the dictionary knows about a lemma. „Stać” stands, „stać się” becomes."""
    if ' ' in lemma or ',' in lemma:
        return []
    return [
        (form, [set(p.split('.')) for p in tag.split(':')], {x for l in labels for x in l.split(',')})
        for form, base, tag, _, labels in morf.generate(lemma)
        if base.split(':')[0] == lemma
        and TWINS.get(word, TWINS.get(lemma, '')) in base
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
    # Przegapić is colloquial as a whole, and then the label says nothing about a single form.
    all_marked = all(labels & MARKED for _, _, labels in found)
    for form, _, labels in found:
        if form not in seen and form not in out and (all_marked or not labels & MARKED):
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
        # A family doctor takes the masculine personal forms in both the singular and plural.
        masculine = 'm1' if noun_ == 'lekarz' else 'm3'
        gender = masculine if own['gender'] == 'm' else own['gender']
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
    if word in DONE_OF:
        all_ = [x for x in tagged(DONE_OF[word]) if 'ger' in x[1][0] and 'aff' in x[1][5]]
    genders = [next(iter(tag[3])) for _, tag, _ in all_]
    gender = GENDER.get(lemma) or max(sorted(set(genders)), key=genders.count)
    mine = [x for x in all_ if gender in x[1][3]]

    def row(number):
        def one_of(case):
            forms = usual([(f, labels) for f, tag, labels in mine if number in tag[1] and case in tag[2]])
            if (lemma, number, case) in USUAL:
                return USUAL[lemma, number, case]
            if number == 'pl' and '/' in forms:
                end = 'i y'.split() if lemma in SHORT_GENITIVE and case in ('gen', 'acc') else []
                end = [OFFICIALS[lemma]] if lemma in OFFICIALS and case == 'nom' else end
                return next((f for f in forms.split('/') if end and f.endswith(tuple(end))), forms)
            return forms

        return [one_of(case) for case in CASES]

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
    all_ = [x for x in tagged(lemma, word) if x[1][0] & {'fin', 'praet', 'cond', 'impt', 'inf', 'bedzie'}]
    if lemma in PAST_OF:
        past = [x for x in tagged(PAST_OF[lemma]) if x[1][0] & {'praet', 'cond'}]
        all_ = [x for x in all_ if not x[1][0] & {'praet', 'cond'}] + past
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
    if word in THINGS_ONLY:
        out['now'] = ['', '', out['now'][2], '', '', out['now'][5]]
        out['order'] = ['', '', '']
        all_ = [x for x in all_ if not any(part & {'pri', 'sec'} for part in x[1][1:])]
    if lemma == 'być':
        # Być keeps its own future in expressions too, e.g. „będę w siódmym niebie”.
        out['future'] = [full(form('bedzie', n, p)) for n, p in people]
    shown = [f for key in ('now', 'future', 'past', 'order') for f in out.get(key, [])]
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
        all_ = [x for x in tagged(top or word) if x[1][0] & {'adj', 'adjp', 'adjc'}]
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
    # „Po polsku”, „jestem winien”, and every form of „lepszy”.
    own = [
        x
        for x in all_
        if (len(x[1]) > 4 and ('sup' if top else 'pos') in x[1][4])
        or (len(x[1]) > 4 and more and 'com' in x[1][4])
        or x[1][0] & {'adjc'}
        or (x[1][0] & {'adjp'} and 'dat' in x[1][1])
    ]
    # „Super” and „online” stand beside a noun and never change.
    if len(set(out['forms'])) == 1:
        return None
    return {
        **out,
        **({'pointing': True} if word in POINTING else {}),
        **({'more': more} if more else {}),
        **rest_of(own, out['forms']),
    }


def by_case(word):
    """One column, or two when „dwa domy” and „dwie kawy” are different."""
    if word in PRONOUNS:
        columns, short = PRONOUNS[word]
        return {'kind': 'cases', 'cases': columns, **({'short': short} if short else {})}
    all_ = [x for x in tagged(word) if x[1][0] & {'num', 'subst'} and len(x[1]) > 3]
    if any('num' in tag[0] for _, tag, _ in all_):
        all_ = [x for x in all_ if 'num' in x[1][0]]
    every = [g for g in ('m3', 'f') if any(g in tag[3] for _, tag, _ in all_)] or [None]

    def said(forms):
        # „Z pięcioma”: the longer one of two is what people say after „with”.
        return next((f for f in forms.split('/') if '/' in forms and f.endswith('ma')), forms)

    def column(gender):
        return [
            said(usual([(f, labels) for f, tag, labels in all_ if case in tag[2] and (not gender or gender in tag[3])]))
            for case in CASES
        ]

    columns = []
    for gender in every:
        one = column(gender)
        if one not in columns:
            columns.append(one)
    shown = [f for one in columns for f in one]
    return {'kind': 'cases', 'cases': columns, **rest_of([x for x in all_ if 'voc' not in x[1][2]], shown)}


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
            by_case(word)
            if word in PRONOUNS or word in BY_CASE
            else noun(word)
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


if __name__ == '__main__':
    main(sys.argv[1])
