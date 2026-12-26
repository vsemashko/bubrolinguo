import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'siema',
    'здорово, привет!',
    'hey, hi there!',
    '*Siema*, kto dziś jedzie ze mną na rower?',
    {
      also: ['siemka', 'siemanko', 'cześć', 'hej', 'hejka', 'elo'],
      like: ['cześć', 'hejka', 'hej', 'nara', 'co tam', 'jak leci'],
    }
  ),
  other(
    'sorki',
    'сорри, извини',
    'sorry, my bad',
    '*Sorki*, to miało iść do Kuby. Zaraz wyślę ci właściwy link.',
    {
      also: ['sory', 'sorry', 'sorka', 'przepraszam', 'wybacz'],
      like: ['przeprosić', 'przykro mi'],
    }
  ),
  other(
    'git',
    'всё норм, годится',
    'all good, fine',
    '– Udało się naprawić rower? – Tak, już wszystko *git*.',
    {
      also: [
        'gitara',
        'jest git',
        'wszystko git',
        'spoko',
        'okej',
        'ok',
        'w porządku',
        'wszystko gra',
      ],
      like: ['luz', 'sztos', 'mega', 'okej', 'spoko', 'gitara', 'w porządku', 'może być', 'fajnie'],
    }
  ),
  noun(
    'zajawka',
    'увлечение, которое затянуло',
    'something you’re really into',
    '– Skąd u ciebie tyle roślin? – To moja nowa *zajawka*.',
    {
      also: ['pasja', 'hobby', 'zainteresowanie'],
      like: ['pasja', 'hobby', 'zainteresowanie', 'mieć bzika na punkcie'],
    }
  ),
  noun(
    'przypał',
    'неловкий прокол, неприятности',
    'an embarrassing slip-up, trouble',
    'Ale *przypał*! Napisałam, że śpię, a mama widzi, że jestem online.',
    { also: ['wpadka', 'wtopa', 'ale przypał'], like: ['wpadka', 'obciach', 'żenada', 'ale lipa'] }
  ),
  other(
    'obczaj to',
    'зацени это!',
    'check this out!',
    '*Obczaj to*! Ktoś zrobił mapę wszystkich murali w Łodzi.',
    {
      also: [
        'obczaj',
        'zobacz to',
        'sprawdź to',
        'zerknij na to',
        'patrz na to',
        'zobacz',
        'obczajcie to',
      ],
      like: ['zobaczyć', 'sprawdzić'],
    }
  ),
  other(
    'idziemy na szamę',
    'пойдём перекусим?',
    'shall we grab a bite?',
    'Mam pół godziny przerwy. *Idziemy na szamę*?',
    {
      also: [
        'idziemy coś zjeść',
        'idziemy na jedzenie',
        'idziemy coś przekąsić',
        'skoczymy coś zjeść',
        'skoczymy na szamę',
        'lecimy na szamę',
        'idziemy coś wszamać',
      ],
      like: ['jeść', 'zjeść', 'wyskoczymy na kawę'],
    }
  ),
  noun(
    'ziomek',
    'приятель, кореш',
    'a mate, a pal',
    'To mój *ziomek* z osiedla. Razem graliśmy w kosza.',
    {
      also: ['ziom', 'ziomal', 'kumpel', 'kolega'],
      like: ['kumpel', 'kolega', 'przyjaciel', 'facet', 'koleś'],
    }
  ),
  verb(
    'zmykać',
    'смываться, быстро уходить',
    'to dash off',
    'Dobra, *zmykam*, bo za chwilę mam ostatni tramwaj.',
    {
      also: ['lecieć', 'uciekać', 'zwiewać', 'szybko wychodzić'],
      like: ['wychodzić', 'uciekać', 'wracać na chatę', 'dobra, lecę'],
    }
  ),
  noun(
    'sztos',
    'просто огонь, что-то крутое',
    'something brilliant, a real hit',
    'Ten nowy kawałek to *sztos*. Słucham go w kółko.',
    {
      also: ['petarda', 'czad', 'bomba', 'coś świetnego', 'ale sztos'],
      like: ['git', 'mega', 'bomba', 'super', 'dać czadu'],
    }
  ),
  other(
    'hejka',
    'приветик!',
    'hiya!',
    '*Hejka*, dołączyłam wczoraj do grupy. Dzięki za przyjęcie!',
    {
      also: ['hej', 'hej hej', 'hejeczka', 'hejcia', 'cześć', 'siemka'],
      like: ['siema', 'hej', 'cześć', 'nara', 'co tam'],
    }
  ),
  other('nara', 'пока, бывай!', 'see ya!', 'Kończy mi się bateria. *Nara*, do jutra!', {
    also: ['narka', 'na razie', 'pa', 'papa', 'do zobaczenia', 'trzymaj się'],
    like: ['siema', 'hejka', 'na razie', 'cześć', 'trzymaj się', 'do zobaczenia'],
  }),
  other(
    'luz',
    'да без проблем, не парься',
    'no worries, no problem',
    '– Mogę ci oddać kasę w piątek? – *Luz*, nie spieszy mi się.',
    {
      also: [
        'spoko',
        'na luzie',
        'luzik',
        'nie ma sprawy',
        'nie ma problemu',
        'bez problemu',
        'spokojnie',
      ],
      like: ['git', 'spoko', 'na luzie', 'nie ma sprawy', 'nie przejmuj się', 'nie ma pośpiechu'],
    }
  ),
  other('mega', 'мега, очень', 'super, really', 'Dzięki za notatki, *mega* mi pomogły!', {
    also: ['bardzo', 'strasznie', 'ogromnie', 'naprawdę', 'super'],
    like: ['git', 'sztos', 'bardzo', 'super', 'na maksa'],
  }),
  other(
    'ale lipa',
    'вот облом!',
    'what a let-down!',
    '– Odwołali koncert. – *Ale lipa*! Od miesiąca mam bilet.',
    {
      also: ['lipa', 'co za lipa', 'ale słabo', 'ale kicha', 'ale szkoda', 'co za pech'],
      like: ['przypał', 'co za pech', 'szkoda', 'masakra'],
    }
  ),
  other(
    'dla beki',
    'по приколу, ради смеха',
    'just for a laugh',
    'Założyliśmy ten profil *dla beki*, a teraz śledzi nas cała szkoła.',
    {
      also: ['dla jaj', 'dla żartu', 'dla zabawy', 'dla śmiechu', 'dla hecy', 'dla zgrywy'],
      like: ['żartować', 'robić sobie jaja', 'ale jaja'],
    }
  ),
  noun(
    'spina',
    'напряжёнка, ссора',
    'tension, a row',
    '– Czemu jest taka cisza na grupie? – Wczoraj była *spina* o rachunek za pizzę.',
    {
      also: ['kłótnia', 'sprzeczka', 'awantura', 'konflikt', 'napięcie'],
      like: ['kłótnia', 'sprzeczka', 'konflikt', 'awantura', 'przypał'],
    }
  ),
  verb(
    'kminić',
    'врубаться, понимать',
    'to understand, to get it',
    'Nie *kminię* tego żartu. Co w tym śmiesznego?',
    {
      also: ['czaić', 'kumać', 'ogarniać', 'rozumieć', 'łapać'],
      like: ['czaić', 'rozumieć', 'ogarnąć', 'załapać'],
    }
  ),
  verb(
    'wracać na chatę',
    'возвращаться домой, к себе',
    'to head back home',
    '– Jeszcze jesteś na uczelni? – Nie, już *wracam na chatę*.',
    {
      pair: 'wrócić na chatę',
      also: ['wracać do domu', 'wracać do siebie', 'wracać do chaty'],
      like: ['wracać', 'wrócić', 'zmykać'],
    }
  ),
  verb(
    'dać czadu',
    'зажечь, показать класс',
    'to really rock it',
    'Wczoraj naprawdę *daliście czadu* na scenie! Macie nagranie?',
    {
      pair: 'dawać czadu',
      also: ['dać ognia', 'dać popis', 'dać z siebie wszystko', 'pokazać klasę'],
      like: ['dać z siebie wszystko', 'sztos', 'zrobić wrażenie'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  siema: ['– ___, chłopaki! Co u was? – Cześć, właśnie zaczynamy mecz.', 'Siema | Dobranoc | Nara'],
  sorki: [
    '– To już trzecia wiadomość w środku nocy. – ___, nie wiedziałam, że masz włączony dźwięk.',
    'Sorki | Gratulacje | Smacznego',
  ],
  git: [
    '– Nadal coś trzeszczy w słuchawkach? – Nie, teraz już wszystko ___. Obie działają jak nowe!',
    'git | zepsute | odłączone',
  ],
  zajawka: [
    'Robię zdjęcia codziennie, nawet w deszczu. Fotografia to moja największa ___.',
    'zajawka | wymówka | pomyłka',
  ],
  przypał: [
    '– Ściągałem na teście i nauczyciel mnie złapał. – Ale ___! Co teraz?',
    'przypał | fart | zaszczyt',
  ],
  'obczaj to': [
    '– ___! Wysyłam ci filmik, na którym nasz pies sam otwiera lodówkę. – Już oglądam!',
    'Obczaj to | Skasuj to | Zapomnij o tym',
  ],
  'idziemy na szamę': [
    '– Od rana nic nie jadłam. Idziemy na ___? – Jasne, za rogiem jest bar mleczny.',
    'szamę | siłownię | próbę',
  ],
  ziomek: [
    '– To twój brat? – Nie, mój najlepszy ___ z osiedla. Kumplujemy się od przedszkola.',
    'ziomek | sprzedawca | klient',
  ],
  zmykać: [
    '– Zostań jeszcze chwilę! – Muszę ___, bo zaraz ucieknie mi ostatni autobus!',
    'zmykać | zostać | poczekać',
  ],
  sztos: [
    '– Jak nowy album? – Totalny ___! Od rana słucham go już piąty raz.',
    'sztos | zawód | niewypał',
  ],
  hejka: [
    '– ___, dziewczyny! Jestem tu nowa. – Cześć, miło cię poznać!',
    'Hejka | Narka | Dobranoc',
  ],
  nara: ['– Wyłączam komputer i idę spać. ___! – Dobranoc, do jutra!', 'Nara | Witam | Smacznego'],
  luz: [
    '– Znowu się spóźnię. – ___, poczekam. Mam czas, nie musisz biec.',
    'Luz | Szybciej | Natychmiast',
  ],
  mega: [
    '– Jak bardzo ci zależy na tym wyjeździe? – ___! Od roku na niego odkładam.',
    'Mega | Trochę | Niespecjalnie',
  ],
  'ale lipa': [
    '– Wszystkie miejsca zajęte, nie pojedziemy. – ___! Tak mi zależało na tym wyjeździe.',
    'Ale lipa | W samą porę | Nic na siłę',
  ],
  'dla beki': [
    '– Naprawdę chcesz zostać prezydentem? – Nie, ten plakat zrobiłem tylko ___, żeby was rozśmieszyć.',
    'dla beki | na poważnie | z obowiązku',
  ],
  spina: [
    '– Skąd ta ___? – Dwóch chłopaków kłóci się na czacie o wynik meczu.',
    'spina | cisza | promocja',
  ],
  kminić: [
    '– Już rozumiesz zasady? – Nie, dalej nie ___, kiedy można wymienić karty. Wyjaśnisz?',
    'kminię | tłumaczę | piszę',
  ],
  'wracać na chatę': [
    '– Dokąd idziesz? – Wracam na ___. Chcę wreszcie spać we własnym łóżku.',
    'chatę | uczelnię | imprezę',
  ],
  'dać czadu': [
    'Wczoraj na scenie daliście ___! Ludzie skakali pod sam sufit i chcieli trzech bisów.',
    'czadu | rabatu | sygnału',
  ],
};

export const signs: Record<string, Sign> = {};
