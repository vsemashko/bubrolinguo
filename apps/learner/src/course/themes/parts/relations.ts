import type { Gap, Word } from '../../vocabulary.ts';
import { verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'zadać pytanie',
    'задать вопрос',
    'to ask a question',
    'Profesor *zadał pytanie*, po czym sam na nie odpowiedział i postawił sobie piątkę.',
    { also: ['postawić pytanie'], like: ['pytać', 'pytanie'], pair: 'zadawać pytanie' }
  ),
  verb(
    'zabrać głos',
    'взять слово, выступить',
    'to take the floor, to speak at a meeting',
    'Na zebraniu *zabrał głos* pan Rudek. Powiedział: „Ciszej”.',
    { like: ['odezwać się', 'wystąpić'], pair: 'zabierać głos' }
  ),
  verb(
    'nawiązać kontakt',
    'установить контакт, завязать знакомство',
    'to make contact, to establish contact',
    'Próbuję *nawiązać kontakt* z nową sąsiadką. Na razie odpowiada tylko jej pies.',
    { like: ['utrzymywać kontakt', 'skontaktować się', 'odezwać się'], pair: 'nawiązywać kontakt' }
  ),
  verb(
    'utrzymywać kontakt',
    'поддерживать связь, общаться',
    'to keep in touch, to stay in touch',
    '*Utrzymujemy kontakt* z byłymi lokatorami: wciąż przychodzi do nas ich poczta.',
    {
      also: ['być w kontakcie', 'pozostawać w kontakcie'],
      like: ['nawiązać kontakt', 'skontaktować się', 'odezwać się', 'przyjaźnić się'],
    }
  ),
  verb(
    'dotrzymać słowa',
    'сдержать слово',
    'to keep your word',
    'Obiecał zadzwonić przed północą i *dotrzymał słowa*: była za minutę dwunasta.',
    { like: ['dotrzymać', 'obiecać', 'spełnić'], pair: 'dotrzymywać słowa' }
  ),
  verb(
    'dotrzymać towarzystwa',
    'составить компанию',
    'to keep somebody company',
    'Nie jestem głodny, ale przy tym torcie chętnie *dotrzymam* wam towarzystwa.',
    { like: ['towarzyszyć'], pair: 'dotrzymywać towarzystwa' }
  ),
  verb(
    'stracić cierpliwość',
    'потерять терпение',
    'to lose patience',
    'Nawigacja *straciła cierpliwość* i powiedziała tylko: „Zawróć”.',
    {
      like: [
        'wpaść w złość',
        'mieć dość',
        'denerwować się',
        'wkurzyć',
        'cierpliwość',
        'wyjść z siebie',
      ],
      pair: 'tracić cierpliwość',
    }
  ),
  verb(
    'mieć pretensje',
    'быть в обиде, предъявлять претензии',
    'to hold something against somebody',
    'Kwiatki uschły i wszyscy *mają pretensje* do mnie, a nie do konewki.',
    {
      also: ['mieć żal'],
      like: ['mieć coś przeciwko', 'obrażać się', 'skarżyć się', 'narzekać', 'winić'],
    }
  ),
  verb(
    'złożyć życzenia',
    'поздравить с праздником',
    'to give somebody your best wishes',
    'Babcia dzwoni o szóstej rano, żeby pierwsza *złożyć życzenia*. Co roku wygrywa z budzikiem.',
    { like: ['życzyć', 'życzenia', 'pogratulować'], pair: 'składać życzenia' }
  ),
  verb(
    'zawracać głowę',
    'морочить голову, приставать с ерундой',
    'to bother or pester somebody',
    'Nie *zawracaj* mi głowy, właśnie nic nie robię i muszę to skończyć do piątej.',
    { like: ['przeszkadzać', 'działać na nerwy', 'wtrącać się'] }
  ),
  verb(
    'mieć rację',
    'быть правым',
    'to be right',
    'Mama *miała rację* z tą czapką. Powiem jej o tym, kiedy skończę czterdzieści lat.',
    { like: ['racja'] }
  ),
  verb(
    'dojść do porozumienia',
    'прийти к соглашению',
    'to reach an agreement',
    'Rodzina *doszła do porozumienia* w sprawie imienia dla psa: każdy woła go inaczej.',
    {
      like: [
        'dogadać się',
        'porozumienie',
        'ustalić',
        'pogodzić się',
        'zgadzać się',
        'pójść na kompromis',
        'zawrzeć umowę',
      ],
      pair: 'dochodzić do porozumienia',
    }
  ),
  verb(
    'zrobić wrażenie',
    'произвести впечатление',
    'to make an impression',
    'Chciałem *zrobić wrażenie* na szefowej nowym garniturem. Metka zrobiła większe.',
    {
      also: ['wywrzeć wrażenie'],
      like: ['wrażenie', 'zaskoczyć', 'podobać się'],
      pair: 'robić wrażenie',
    }
  ),
  verb(
    'okazać szacunek',
    'проявить уважение',
    'to show respect',
    'Kot *okazał szacunek* gościom: wstał na całe dwie sekundy.',
    { like: ['szacunek', 'szanować'], pair: 'okazywać szacunek' }
  ),
  verb(
    'mieć zaufanie do',
    'испытывать доверие к кому-то',
    'to have confidence in, to have trust in',
    '*Mam zaufanie do* prognozy pogody, ale kalosze na wszelki wypadek noszę w torbie.',
    { like: ['ufać', 'zaufanie', 'zyskać zaufanie', 'uwierzyć'] }
  ),
  verb(
    'wejść w słowo',
    'перебить говорящего',
    'to cut in while somebody is speaking',
    'Przepraszam, że *wchodzę* panu w słowo, ale stoi pan na moim szaliku.',
    { like: ['przerwać', 'wtrącać się', 'przeszkadzać'], pair: 'wchodzić w słowo' }
  ),
  verb(
    'zmienić temat',
    'сменить тему',
    'to change the subject',
    'Kiedy pytam o rachunek za prąd, tata *zmienia temat*. Zwykle na rachunek za gaz.',
    { pair: 'zmieniać temat' }
  ),
  verb(
    'utrzymać w tajemnicy',
    'сохранить в тайне',
    'to keep secret',
    'Udało nam się *utrzymać w tajemnicy* przyjęcie dla szefa. Nawet szef nie przyszedł.',
    {
      also: ['zachować w tajemnicy', 'trzymać w tajemnicy'],
      like: ['ukryć', 'tajemnica', 'sekret', 'trzymać język za zębami'],
      pair: 'utrzymywać w tajemnicy',
    }
  ),
  verb(
    'dać do zrozumienia',
    'дать понять',
    'to give somebody to understand, to hint',
    'Szef *dał* mi do zrozumienia, że mam talent. Nie powiedział tylko, do czego.',
    { like: ['sugerować', 'dać znać', 'uświadomić', 'wskazówka'], pair: 'dawać do zrozumienia' }
  ),
  verb(
    'mieć coś przeciwko',
    'быть против, возражать',
    'to mind, to object to something',
    'Cały blok *ma coś przeciwko* mojej trąbce, a przecież fałszuję tylko trochę.',
    { like: ['przeciwko', 'mieć pretensje', 'umysł'] }
  ),
  verb(
    'postawić na swoim',
    'настоять на своём',
    'to get your own way',
    'Dwulatek *postawił na swoim* i poszedł do teatru w stroju dinozaura.'
  ),
  verb(
    'stanąć w obronie',
    'встать на защиту, вступиться',
    'to stand up for somebody',
    'Siostra *stanęła w obronie* ostatniego kawałka sernika. Wygrała, ale sernika już nie ma.',
    { like: ['bronić', 'obrona', 'wspierać', 'popierać'], pair: 'stawać w obronie' }
  ),
  verb(
    'pójść na rękę',
    'пойти навстречу кому-то',
    'to oblige, to be accommodating',
    'Urzędniczka *poszła* mi na rękę i przyjęła wniosek minutę po zamknięciu.',
    {
      also: ['wyjść naprzeciw'],
      like: ['pomóc', 'ułatwić', 'pójść na kompromis'],
      pair: 'iść na rękę',
    }
  ),
  verb(
    'mieć dość',
    'быть сытым по горло чем-то',
    'to be fed up, to have had enough',
    '*Mam dość* tej diety. W nocy śnił mi się ser i rano za nim tęskniłam.',
    {
      also: ['mieć powyżej uszu', 'mieć po dziurki w nosie'],
      like: ['dość', 'stracić cierpliwość', 'działać na nerwy'],
    }
  ),
  verb(
    'wpaść w złość',
    'разозлиться, прийти в ярость',
    'to lose your temper, to fly into a rage',
    'Biegł najszybciej ze wszystkich, tylko w złą stronę. Na widok mapy *wpadł w złość*.',
    {
      like: [
        'stracić cierpliwość',
        'złość',
        'wkurzyć',
        'denerwować się',
        'wściekły',
        'wyjść z siebie',
      ],
      pair: 'wpadać w złość',
    }
  ),
  verb(
    'wziąć do siebie',
    'принять на свой счёт',
    'to take personally',
    'Powiedziałem, że ktoś tu chrapie, i tylko pies *wziął* to do siebie.',
    { like: ['obrażać się', 'przejmować się'], pair: 'brać do siebie' }
  ),
  verb(
    'poprawić humor',
    'поднять настроение',
    'to cheer somebody up, to lift the mood',
    'Nic tak nie *poprawia* humoru jak odwołane zebranie.',
    { also: ['poprawić nastrój'], like: ['pocieszyć', 'humor', 'nastrój'], pair: 'poprawiać humor' }
  ),
  verb(
    'działać na nerwy',
    'действовать на нервы, раздражать',
    'to get on somebody’s nerves',
    'Ten zegar *działa* mi na nerwy. Tyka tak, jakby wiedział, że jestem spóźniony.',
    {
      like: [
        'denerwować się',
        'wkurzyć',
        'zawracać głowę',
        'mieć dość',
        'przeszkadzać',
        'zrobić na złość',
      ],
    }
  ),
  verb(
    'mieć poczucie humoru',
    'обладать чувством юмора',
    'to have a sense of humour',
    'Autor tego rozkładu jazdy naprawdę *ma poczucie humoru*.',
    { like: ['humor', 'żartować'] }
  ),
  verb(
    'zrobić przykrość',
    'огорчить, обидеть кого-то',
    'to hurt somebody’s feelings',
    'Zjadłem całą zupę teściowej, żeby nie *zrobić* jej przykrości. Dostałem drugi talerz.',
    {
      also: ['sprawić przykrość'],
      like: ['zrobić na złość', 'skrzywdzić', 'obrażać się'],
      pair: 'robić przykrość',
    }
  ),
  verb(
    'udzielić rady',
    'дать совет',
    'to give advice',
    'Taksówkarz *udzielił* mi rady w sprawie pracy, miłości i bigosu. Jechaliśmy sześć minut.',
    { also: ['poradzić'], like: ['doradzić', 'rada', 'udzielić'], pair: 'udzielać rady' }
  ),
  verb(
    'zostawić w spokoju',
    'оставить в покое',
    'to leave alone, to leave in peace',
    '*Zostaw* kaloryfer w spokoju. Sweter wisi w szafie.',
    {
      also: ['dać spokój', 'dać święty spokój'],
      like: ['spokój', 'odpuścić', 'daj spokój', 'dać sobie spokój'],
    }
  ),
  verb(
    'wyjść z założenia',
    'исходить из того, что',
    'to assume, to work on the assumption',
    '*Wychodzę z założenia*, że pranie samo się kiedyś złoży. Daję mu czas.',
    {
      also: ['zakładać'],
      like: ['założenie', 'uważać', 'przypuszczać', 'sądzić'],
      pair: 'wychodzić z założenia',
    }
  ),
  verb(
    'zrobić na złość',
    'сделать назло',
    'to do out of spite, to spite somebody',
    'Winda *zrobiła* mi na złość i zepsuła się akurat w dniu, kiedy kupiłem lodówkę.',
    {
      like: ['zrobić przykrość', 'działać na nerwy', 'złośliwy', 'specjalnie'],
      pair: 'robić na złość',
    }
  ),
  verb(
    'zyskać zaufanie',
    'завоевать доверие',
    'to gain somebody’s trust',
    'Kucharz *zyskał zaufanie* gości, kiedy sam zjadł swoją zupę i poprosił o dokładkę.',
    {
      also: ['zdobyć zaufanie'],
      like: ['mieć zaufanie do', 'zaufanie', 'zyskać'],
      pair: 'zyskiwać zaufanie',
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'zadać pytanie': [
    'Przepraszam, czy mogę pani ___? Jak stąd dojść na dworzec?',
    'zadać pytanie | złożyć życzenia | udzielić rady',
  ],
  'zabrać głos': [
    'Cisza trwała już minutę, więc ktoś musiał w końcu zabrać ___ i rozpocząć dyskusję.',
    'głos | słowo | mowę',
  ],
  'nawiązać kontakt': [
    'Nikogo tu jeszcze nie znam, ale szybko ___ kontakt z ludźmi, więc w piątek już robię grilla.',
    'nawiązuję | tracę | zrywam',
  ],
  'utrzymywać kontakt': [
    'Kuzynka mieszka w Kanadzie, ale ___: dzwonimy do siebie w każdą niedzielę.',
    'utrzymujemy kontakt | tracimy kontakt | zmieniamy temat',
  ],
  'dotrzymać słowa': [
    'Kto coś obiecuje, powinien ___. Inaczej następnym razem nikt mu nie uwierzy.',
    'dotrzymać słowa | zmienić zdanie | stracić cierpliwość',
  ],
  'dotrzymać towarzystwa': [
    'Babcia nie lubi jeść sama, więc w niedziele ___ jej towarzystwa przy obiedzie.',
    'dotrzymuję | odmawiam | zazdroszczę',
  ],
  'stracić cierpliwość': [
    'Tłumaczyłam to spokojnie pięć razy, ale za szóstym ___ i trzasnęłam drzwiami.',
    'straciłam cierpliwość | okazałam szacunek | nawiązałam kontakt',
  ],
  'mieć pretensje': [
    'Nikt nie pamiętał o jej urodzinach, więc teraz siostra ___ do całej rodziny.',
    'ma pretensje | ma zaufanie | ma szczęście',
  ],
  'złożyć życzenia': [
    'Ciocia ma dziś imieniny, więc dzwonimy, żeby złożyć jej ___.',
    'życzenia | zeznania | wnioski',
  ],
  'zawracać głowę': [
    'Przepraszam, że pani ___, ale zgubiłem klucze. Mogę tu chwilę poczekać?',
    'zawracam głowę | udzielam rady | daję słowo',
  ],
  'mieć rację': [
    'Sprawdziłem w słowniku i to ty masz ___: pisze się „na pewno”, osobno.',
    'rację | ochotę | szansę',
  ],
  'dojść do porozumienia': [
    'On chce w góry, ona nad morze. Jeśli do jutra nie ___, spędzą urlop w domu.',
    'dojdą do porozumienia | dojdą do skutku | wpadną w złość',
  ],
  'zrobić wrażenie': [
    'Koncert był świetny i ___ na mnie ogromne wrażenie. Do dziś nucę jedną melodię.',
    'zrobił | miał | odniósł',
  ],
  'okazać szacunek': [
    'Kiedy ustępujemy miejsca starszym, okazujemy im ___.',
    'szacunek | gniew | smutek',
  ],
  'mieć zaufanie do': [
    'Auto oddaję zawsze do tego samego warsztatu, bo ___ mechanika, który nigdy mnie nie oszukał.',
    'mam zaufanie do | mam pretensje do | mam pecha do',
  ],
  'wejść w słowo': [
    'Ile razy opowiadam ten dowcip, brat wchodzi mi w ___ i zdradza zakończenie.',
    'słowo | krew | nawyk',
  ],
  'zmienić temat': [
    'Dość już o pracy, zmieńmy ___. Jak ci się udały wakacje?',
    'temat | adres | hasło',
  ],
  'utrzymać w tajemnicy': [
    'Nikomu nie mów o podwyżce. Szef prosił, żeby utrzymać ją w ___.',
    'tajemnicy | czystości | porządku',
  ],
  'dać do zrozumienia': [
    'Ziewnęła trzy razy i spojrzała na zegarek. Tak dała nam do ___, że pora wychodzić.',
    'zrozumienia | zobaczenia | podpisu',
  ],
  'mieć coś przeciwko': [
    'Jeśli masz coś ___ mojej muzyce, powiedz wprost, a założę słuchawki.',
    'przeciwko | wbrew | dzięki',
  ],
  'postawić na swoim': [
    'Dyrektor był przeciwny, ale ona się uparła i postawiła na ___. Od marca pracuje z domu.',
    'swoim | cudzym | moim',
  ],
  'stanąć w obronie': [
    'W szkole starszy brat zawsze stawał w mojej ___, kiedy ktoś się ze mnie śmiał.',
    'obronie | kolejce | kuchni',
  ],
  'pójść na rękę': [
    'Właściciel poszedł nam na ___: pozwolił zapłacić czynsz dopiero po wypłacie.',
    'rękę | głowę | nogę',
  ],
  'mieć dość': [
    'Od miesiąca co rano odśnieżam auto. ___ tej zimy, kupuję bilet do Hiszpanii.',
    'Mam dość | Mam mało | Brakuje mi',
  ],
  'wpaść w złość': [
    'Kiedy zobaczył rysę na nowym aucie, wpadł w ___ i kopnął w oponę.',
    'złość | zachwyt | rytm',
  ],
  'wziąć do siebie': [
    'Żart był o kimś zupełnie innym, a ty jak zwykle wszystko ___ i nie odbierasz telefonu.',
    'bierzesz do siebie | bierzesz pod uwagę | mówisz na głos',
  ],
  'poprawić humor': [
    'Miałam fatalny dzień, ale twój filmik od razu mi ___. Śmieję się do teraz.',
    'poprawił humor | zepsuł humor | działał na nerwy',
  ],
  'działać na nerwy': [
    'Ten budzik strasznie mi ___. Jeszcze jeden sygnał i wyleci przez okno.',
    'działa na nerwy | leży na sercu | przypada do gustu',
  ],
  'mieć poczucie humoru': [
    'Umie się śmiać nawet z siebie, więc na pewno ___. Z takim szefem dobrze się pracuje.',
    'ma poczucie humoru | ma muchy w nosie | ma wyrzuty sumienia',
  ],
  'zrobić przykrość': [
    'Śmialiśmy się z jej nowej fryzury i niechcący jej ___: płakała cały wieczór.',
    'zrobiliśmy przykrość | poprawiliśmy humor | poszliśmy na rękę',
  ],
  'udzielić rady': [
    'Prawnik ___ mi cennej rady: najpierw czytać, potem podpisywać.',
    'udzielił | odmówił | zazdrościł',
  ],
  'zostawić w spokoju': [
    'Siostra ma jutro egzamin i musi się uczyć, więc zostaw ją w ___.',
    'spokoju | kłopocie | strachu',
  ],
  'wyjść z założenia': [
    'Nigdy nie kupuję drogich okularów, bo ___, że i tak je zgubię.',
    'wychodzę z założenia | mam pretensje | daję znać',
  ],
  'zrobić na złość': [
    'Wie, że nie znoszę tej piosenki, i puszcza ją w kółko. Po prostu chce mi ___.',
    'zrobić na złość | pójść na rękę | poprawić humor',
  ],
  'zyskać zaufanie': [
    'Nowa lekarka jest cierpliwa i zawsze mówi prawdę, dlatego szybko ___ pacjentów.',
    'zyskała zaufanie | straciła zaufanie | nadużyła zaufania',
  ],
};

export const signs: Record<string, Sign> = {};
