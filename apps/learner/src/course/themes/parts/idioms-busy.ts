import type { Gap, Word } from '../../vocabulary.ts';
import { other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'mieć urwanie głowy',
    'быть в запарке, когда дел по горло',
    'to be snowed under with work',
    'Przed świętami *mamy urwanie głowy*. Wczoraj nawet szef pakował paczki.',
    {
      also: ['mieć pełne ręce roboty', 'mieć mnóstwo roboty', 'mieć roboty po uszy'],
      like: [
        'mieć pełne ręce roboty',
        'mieć na głowie',
        'zajęty',
        'nie wiem, w co ręce włożyć',
        'nie mam kiedy',
      ],
    }
  ),
  other(
    'na już',
    'срочно, нужно прямо сейчас',
    'needed right away',
    '– Na kiedy potrzebujesz zdjęć? – Najlepiej *na już*, za godzinę zamykają urząd.',
    {
      also: ['na teraz', 'od zaraz', 'natychmiast', 'pilnie'],
      like: ['pilny', 'od ręki', 'od razu', 'na szybko'],
    }
  ),
  other(
    'na szybko',
    'на скорую руку',
    'in a hurry, without much preparation',
    'Co można zrobić *na szybko* z dwóch jajek i kawałka sera?',
    { also: ['naprędce', 'w pośpiechu'], like: ['w biegu', 'w mgnieniu oka', 'szybko', 'prędko'] }
  ),
  other(
    'na spokojnie',
    'без спешки, в спокойной обстановке',
    'at your leisure, without rushing',
    'Zabierz umowę do domu i przeczytaj ją *na spokojnie*.',
    { also: ['bez pośpiechu', 'spokojnie'], like: ['na luzie', 'powoli', 'spokojny'] }
  ),
  other(
    'na ostatnią chwilę',
    'до последнего момента (откладывать)',
    'until the last minute',
    'Znowu zostawiłem zakupy *na ostatnią chwilę*. Zostały tylko te skarpetki z reniferem.',
    { also: ['na ostatni moment'], like: ['na styk', 'w samą porę'] }
  ),
  other(
    'na styk',
    'впритык, без запаса',
    'with nothing to spare',
    'Zdążyliśmy *na styk*. Drzwi tramwaju zamknęły się tuż za nami.',
    { also: ['bez zapasu', 'bez żadnego zapasu'], like: ['w samą porę', 'wyrobić się w czasie'] }
  ),
  verb(
    'wyrobić się w czasie',
    'уложиться в отведённое время',
    'to finish within the time allowed',
    'Miałam dziesięć minut na prezentację. *Wyrobiłam się w czasie* i zostało mi pół minuty na pytania.',
    {
      pair: 'wyrabiać się w czasie',
      also: ['zmieścić się w czasie', 'zdążyć na czas', 'wyrobić się na czas', 'wyrobić się'],
      like: ['wyrobić', 'zdążyć', 'dotrzymać terminu', 'zmieścić się'],
    }
  ),
  other(
    'w biegu',
    'на бегу, в спешке',
    'on the go, in a rush',
    'Przez cały tydzień jem śniadanie *w biegu*. W niedzielę wyciągam obrus.',
    {
      also: ['w pośpiechu', 'w ciągłym pośpiechu'],
      like: ['pośpiech', 'spieszyć się', 'na szybko'],
    }
  ),
  other(
    'nie mam kiedy',
    'мне некогда, я не могу найти время',
    'I can’t find the time',
    'Książkę noszę w torbie od miesiąca, ale *nie mam kiedy* jej przeczytać.',
    {
      also: ['nie mam czasu', 'brakuje mi czasu', 'nie mogę znaleźć czasu'],
      like: ['nie wiem, w co ręce włożyć', 'zajęty'],
    }
  ),
  other(
    'nie wiem, w co ręce włożyć',
    'столько дел, не знаю, за что хвататься',
    'I’ve got so much to do I don’t know where to start',
    'Dzwoni telefon, ktoś puka, zupa kipi. *Nie wiem, w co ręce włożyć*!',
    {
      also: [
        'nie wiem, w co najpierw ręce włożyć',
        'mam tyle do zrobienia, że nie wiem, od czego zacząć',
        'nie wiadomo, w co ręce włożyć',
      ],
      like: ['mieć pełne ręce roboty', 'mieć na głowie'],
    }
  ),
  other(
    'po drodze',
    'по пути, по дороге',
    'on the way',
    'Wstąpisz *po drodze* do piekarni? Została nam tylko piętka chleba.',
    { like: ['droga', 'przy okazji'] }
  ),
  other(
    'rzut beretem',
    'рукой подать, совсем рядом',
    'a stone’s throw away',
    'Z naszego okna widać zegar na dworcu. To naprawdę *rzut beretem*.',
    { also: ['dwa kroki', 'tuż obok', 'bardzo blisko'], like: ['blisko', 'niedaleko', 'w pobliżu'] }
  ),
  verb(
    'utknąć w korku',
    'застрять в дорожной пробке',
    'to get stuck in traffic',
    'Autobus *utknął w korku* na moście. Piesi już dawno są po drugiej stronie.',
    { also: ['utknąć w korkach', 'utknąć w zatorze'], like: ['korek', 'utknąć w martwym punkcie'] }
  ),
  other(
    'w żółwim tempie',
    'черепашьим шагом, очень медленно',
    'at a snail’s pace',
    'Kolejka do kasy przesuwała się *w żółwim tempie*. Zdążyłam przeczytać cały wywiad.',
    {
      also: ['w ślimaczym tempie', 'bardzo powoli', 'jak żółw'],
      like: ['powoli', 'wolno', 'tempo'],
    }
  ),
  verb(
    'mieć pod ręką',
    'иметь под рукой',
    'to have something to hand',
    'Kiedy dzwonię do banku, zawsze *mam pod ręką* numer konta.',
    { also: ['mieć coś pod ręką', 'mieć w zasięgu ręki'] }
  ),
  verb(
    'stanąć na głowie',
    'из кожи вон вылезти ради чего-то',
    'to bend over backwards to make something happen',
    '*Stanę na głowie*, żeby znaleźć wam nocleg w Krakowie na sylwestra.',
    {
      pair: 'stawać na głowie',
      also: ['zrobić wszystko, co w mojej mocy', 'zrobić wszystko, żeby się udało'],
      like: ['dać z siebie wszystko', 'starać się'],
    }
  ),
  verb(
    'iść na łatwiznę',
    'идти по пути наименьшего сопротивления',
    'to take the easy way out',
    'Miałem sam ulepić pierogi, ale *poszedłem na łatwiznę* i kupiłem gotowe.',
    {
      pair: 'pójść na łatwiznę',
      also: ['iść po linii najmniejszego oporu', 'wybierać najłatwiejsze rozwiązanie'],
      like: ['łatwo', 'łatwy', 'bułka z masłem'],
    }
  ),
  other(
    'teraz już z górki',
    'дальше будет проще',
    'it’s plain sailing from here',
    'Najtrudniejszy egzamin za nami, *teraz już z górki*!',
    {
      also: [
        'teraz będzie z górki',
        'teraz już będzie z górki',
        'dalej już z górki',
        'teraz to już z górki',
        'teraz już będzie łatwiej',
        'już z górki',
      ],
      like: ['bułka z masłem', 'iść jak po maśle'],
    }
  ),
  other(
    'z dnia na dzień',
    'в одночасье, буквально за день',
    'overnight, from one day to the next',
    'Właściciel sprzedał lokal i *z dnia na dzień* zostaliśmy bez miejsca na próby.',
    {
      also: ['nagle'],
      like: ['nagle', 'w mgnieniu oka', 'jak grom z jasnego nieba'],
    }
  ),
  other(
    'od wielkiego dzwonu',
    'раз в сто лет, по особым случаям',
    'once in a blue moon, on special occasions',
    'Te filiżanki wyciągamy tylko *od wielkiego dzwonu*. Dziś babcia kończy dziewięćdziesiąt lat.',
    {
      also: ['od święta', 'od wielkiego święta', 'bardzo rzadko', 'raz na ruski rok'],
      like: ['rzadko', 'od czasu do czasu'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'mieć urwanie głowy': [
    'Trzy osoby są na urlopie, a zamówień jest dwa razy więcej. Od rana ___.',
    'mamy urwanie głowy | mamy wolne | mamy mnóstwo czasu',
  ],
  'na już': [
    '– Na kiedy to ma być gotowe? – ___. Kurier już czeka przy drzwiach.',
    'Na już | Na jutro | Na później',
  ],
  'na szybko': [
    'Goście będą za pięć minut. Zróbmy im coś ___, bo nie ma czasu na gotowanie.',
    'na szybko | na zapas | na wynos',
  ],
  'na spokojnie': [
    '– Muszę się zdecydować natychmiast? – Nie, masz cały tydzień. Przemyśl to sobie ___.',
    'na spokojnie | w biegu | w ostatniej chwili',
  ],
  'na ostatnią chwilę': [
    'Termin mija dziś o północy, a ty dopiero zaczynasz? Zawsze zostawiasz wszystko na ___ chwilę!',
    'ostatnią | wolną | pierwszą',
  ],
  'na styk': [
    'Mamy dokładnie sto złotych, a rachunek wynosi sto. Wystarczy ___.',
    'na styk | z dużym zapasem | z nawiązką',
  ],
  'wyrobić się w czasie': [
    'Na odpowiedź masz minutę. Mów krótko, żeby ___.',
    'wyrobić się w czasie | stracić poczucie czasu | grać na czas',
  ],
  'w biegu': [
    'Nie miałam czasu usiąść przy stole. Zjadłam bułkę ___ między domem a przystankiem.',
    'w biegu | w łóżku | w fotelu',
  ],
  'nie mam kiedy': [
    '– Czemu nie odbierzesz paczki? – Pracuję od rana do nocy, po prostu ___.',
    'nie mam kiedy | nie mam pojęcia | nie mam nic przeciwko',
  ],
  'nie wiem, w co ręce włożyć': [
    'Obiad dla gości, zakupy i jeszcze dwa prania. Nie wiem, w co ___ włożyć!',
    'ręce | buty | klucze',
  ],
  'po drodze': [
    '– Nadłożysz drogi, jeśli po mnie podjedziesz? – Nie, codziennie mijam twój dom. Mam ___!',
    'po drodze | za daleko | pod górę',
  ],
  'rzut beretem': [
    '– Brać taksówkę? – Szkoda pieniędzy, stąd do hotelu jest rzut ___. Widzisz ten szyld?',
    'beretem | kapeluszem | szalikiem',
  ],
  'utknąć w korku': [
    '– Gdzie jesteś? – Na obwodnicy. Auta stoją w obu kierunkach. Znowu utknęłam ___.',
    'w korku | w windzie | w kolejce do kasy',
  ],
  'w żółwim tempie': [
    'Po godzinie byliśmy dopiero kilometr od domu. Szliśmy w ___ tempie.',
    'żółwim | szybkim | zawrotnym',
  ],
  'mieć pod ręką': [
    '– Masz coś do pisania? – Tak, zawsze mam długopis pod ___.',
    'ręką | lupą | ziemią',
  ],
  'stanąć na głowie': [
    'Nie było już biletów, ale tata obdzwonił pół miasta i zdobył dwa. Musiał stanąć na ___.',
    'głowie | scenie | wadze',
  ],
  'iść na łatwiznę': [
    'Zamiast samemu policzyć, po prostu przepisujesz wynik z końca książki. Znowu idziesz na ___!',
    'łatwiznę | całość | zmianę',
  ],
  'teraz już z górki': [
    'Najtrudniejsze za nami. Zostały tylko dwa podpisy, więc ___.',
    'teraz już z górki | najgorsze przed nami | wszystko na nic',
  ],
  'z dnia na dzień': [
    'Decyzję podjęli wczoraj, dziś sklepu już nie ma. Zamknęli go ___.',
    'z dnia na dzień | po kilku tygodniach | na trzy raty',
  ],
  'od wielkiego dzwonu': [
    '– Często chodzisz do opery? – Tylko ___. Ostatnio byłam dziesięć lat temu, w rocznicę ślubu.',
    'od wielkiego dzwonu | co drugi dzień | w każdą sobotę',
  ],
};

export const signs: Record<string, Sign> = {};
