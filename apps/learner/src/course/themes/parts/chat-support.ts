import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'nic się nie stało',
    'ничего страшного, всё в порядке',
    'it’s all right, no harm done',
    '– Przepraszam, to chyba pana miejsce. – *Nic się nie stało*, usiądę obok.',
    {
      also: ['nic nie szkodzi', 'nic takiego się nie stało', 'nie szkodzi'],
      like: ['nie ma sprawy', 'nie przejmuj się', 'zdarza się'],
    }
  ),
  other(
    'nie przejmuj się',
    'не переживай',
    'don’t worry about it',
    '*Nie przejmuj się* tą oceną. Jeszcze będą dwa sprawdziany.',
    {
      also: ['nie martw się', 'nie przejmuj się tym', 'nie martw się tym'],
      like: ['przejmować się', 'martwić się', 'nic się nie stało', 'głowa do góry'],
    }
  ),
  other(
    'mów śmiało',
    'говори, не стесняйся',
    'go on, speak freely',
    '– Mogę cię o coś zapytać? – Jasne, *mów śmiało*.',
    {
      also: ['śmiało', 'śmiało mów', 'mów bez obaw', 'nie krępuj się', 'mów, nie krępuj się'],
      like: ['powiedzieć', 'mówić'],
    }
  ),
  other(
    'nie rób sobie kłopotu',
    'не утруждай себя',
    'don’t go to any trouble',
    '– Podwiozę cię, tylko znajdę klucze. – *Nie rób sobie kłopotu*, mam dwa kroki do domu.',
    {
      also: [
        'nie kłopocz się',
        'nie fatyguj się',
        'nie rób sobie problemu',
        'nie rób sobie kłopotu z mojego powodu',
      ],
      like: ['mów śmiało', 'nie przejmuj się'],
    }
  ),
  other(
    'możesz na mnie liczyć',
    'можешь на меня рассчитывать',
    'you can count on me',
    'Potrzebujesz kogoś do pomocy przy przeprowadzce? *Możesz na mnie liczyć*.',
    {
      also: [
        'możesz liczyć na mnie',
        'zawsze możesz na mnie liczyć',
        'możesz na mnie polegać',
        'możesz polegać na mnie',
      ],
      like: ['jestem z tobą', 'chętnie pomogę', 'masz to jak w banku'],
    }
  ),
  other(
    'nie ma pośpiechu',
    'можно не спешить',
    'there’s no rush',
    '*Nie ma pośpiechu*, pociąg odjeżdża dopiero za godzinę.',
    {
      also: [
        'nie spieszy się',
        'nie ma się co spieszyć',
        'bez pośpiechu',
        'nie musisz się spieszyć',
        'nie trzeba się spieszyć',
      ],
      like: ['na spokojnie', 'spokojnie'],
    }
  ),
  other(
    'nic na siłę',
    'если не хочется, не надо',
    'no pressure, only if you want to',
    'Nie masz ochoty tańczyć? *Nic na siłę*, posiedzę tu z tobą.',
    {
      also: [
        'nie ma co się zmuszać',
        'nie zmuszaj się',
        'nie musisz, jeśli nie chcesz',
        'nie rób nic na siłę',
      ],
      like: ['nie ma pośpiechu', 'nie przejmuj się'],
    }
  ),
  other(
    'przykro mi',
    'мне очень жаль, сочувствую',
    'I’m sorry to hear that',
    '– Nie dostałam tej pracy. – *Przykro mi*. Wiem, ile to dla ciebie znaczyło.',
    {
      also: [
        'bardzo mi przykro',
        'jest mi przykro',
        'strasznie mi przykro',
        'tak mi przykro',
        'współczuję',
        'przykro mi to słyszeć',
      ],
      like: ['przepraszam', 'szkoda', 'co za pech', 'żałuję'],
    }
  ),
  other(
    'co za pech',
    'вот не повезло!',
    'what bad luck!',
    'Pociąg odjechał minutę temu, a następny jest za trzy godziny. *Co za pech*!',
    {
      also: ['ale pech', 'co za niefart', 'ale niefart', 'ależ pech'],
      like: ['szkoda', 'przykro mi', 'pech'],
    }
  ),
  other(
    'wracaj do zdrowia',
    'поправляйся',
    'get well soon',
    'Zajmę się twoją zmianą. A ty *wracaj do zdrowia*!',
    {
      also: [
        'szybkiego powrotu do zdrowia',
        'zdrowiej',
        'wracaj szybko do zdrowia',
        'szybko wracaj do zdrowia',
        'kuruj się',
      ],
      like: ['zdrowie', 'trzymaj się'],
    }
  ),
  other(
    'od czego są przyjaciele',
    'а на что тогда друзья?',
    'what are friends for?',
    '– Dzięki, że przyjechałaś po mnie w środku nocy. – *Od czego są przyjaciele*?',
    {
      also: [
        'a od czego są przyjaciele',
        'od czego są przyjaciółki',
        'a od czego są przyjaciółki',
        'od tego są przyjaciele',
        'po to są przyjaciele',
        'od czego ma się przyjaciół',
      ],
      like: ['nie ma za co', 'nie ma sprawy', 'możesz na mnie liczyć'],
    }
  ),
  other(
    'dobrze, że jesteś',
    'как хорошо, что ты здесь',
    'I’m so glad you’re here',
    '*Dobrze, że jesteś*. Muszę z kimś pogadać.',
    {
      also: [
        'jak dobrze, że jesteś',
        'dobrze, że tu jesteś',
        'dobrze, że jesteś tutaj',
        'cieszę się, że jesteś',
        'całe szczęście, że jesteś',
      ],
      like: ['jesteś', 'cieszyć się'],
    }
  ),
  other(
    'wierzę w ciebie',
    'я верю в тебя',
    'I believe in you',
    'Idź na tę rozmowę. Znasz się na tym i *wierzę w ciebie*.',
    {
      also: [
        'w ciebie wierzę',
        'ja w ciebie wierzę',
        'mocno w ciebie wierzę',
        'ja wierzę w ciebie',
      ],
      like: ['ufać', 'możesz na mnie liczyć', 'głowa do góry'],
    }
  ),
  other(
    'dobra robota',
    'отличная работа, молодец!',
    'great job, well done!',
    '*Dobra robota*! Wreszcie mogę otworzyć to okno jedną ręką.',
    {
      also: [
        'świetna robota',
        'kawał dobrej roboty',
        'świetnie się spisałeś',
        'świetnie się spisałaś',
        'brawo',
      ],
      like: ['tak trzymaj', 'brawo', 'świetnie'],
    }
  ),
  other(
    'tak trzymaj',
    'так держать!',
    'keep it up!',
    'Od miesiąca codziennie czytasz po polsku? *Tak trzymaj*!',
    {
      also: ['oby tak dalej', 'tak trzymać', 'trzymaj tak dalej'],
      like: ['dobra robota', 'brawo', 'świetnie'],
    }
  ),
  other(
    'jeszcze nic straconego',
    'ещё не всё потеряно',
    'it’s not too late yet',
    '– Przegapiłem zapisy na kurs. – *Jeszcze nic straconego*, zostały dwa wolne miejsca.',
    {
      also: [
        'nic straconego',
        'jeszcze nie wszystko stracone',
        'nie wszystko stracone',
        'jeszcze nie jest za późno',
        'jeszcze nie wszystko jest stracone',
      ],
      like: ['jakoś to będzie', 'coś wymyślimy', 'głowa do góry'],
    }
  ),
  other(
    'coś wymyślimy',
    'мы что-нибудь придумаем',
    'we’ll think of something',
    'Nie ma już sali na sobotę? Spokojnie, *coś wymyślimy*.',
    {
      also: [
        'wymyślimy coś',
        'na pewno coś wymyślimy',
        'coś razem wymyślimy',
        'coś się wymyśli',
        'coś wykombinujemy',
      ],
      like: ['jakoś to będzie', 'jeszcze nic straconego', 'poradzić sobie'],
    }
  ),
  other(
    'jakoś to będzie',
    'как-нибудь обойдётся',
    'it’ll work out somehow',
    'Nie wiem, jak zmieścimy dwanaście osób przy tym stole, ale *jakoś to będzie*.',
    {
      also: ['jakoś to się ułoży', 'jakoś się ułoży', 'jakoś się uda'],
      like: ['coś wymyślimy', 'jeszcze nic straconego', 'poradzić sobie'],
    }
  ),
  other(
    'trudno się mówi',
    'ну что ж, ничего не поделаешь',
    'oh well, it can’t be helped',
    'Nie ma już biletów na koncert? *Trudno się mówi*, pójdziemy do kina.',
    {
      also: [
        'mówi się trudno',
        'no trudno',
        'trudno',
        'trudno się mówi i żyje się dalej',
        'nic na to nie poradzimy',
      ],
      like: ['trudno', 'szkoda', 'jakoś to będzie'],
    }
  ),
  other(
    'masz to jak w banku',
    'можешь не сомневаться, гарантирую',
    'you can bank on it',
    '– Pomożesz mi w sobotę malować kuchnię? – *Masz to jak w banku*, kupiłem już wałek.',
    {
      also: [
        'to masz jak w banku',
        'masz jak w banku',
        'masz to zagwarantowane',
        'masz to zapewnione',
        'możesz być tego pewien',
        'możesz być tego pewna',
      ],
      like: ['możesz na mnie liczyć', 'na bank', 'na pewno'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'nic się nie stało': [
    '– Przepraszam, nie zauważyłam kolejki. – ___, ja też dopiero przyszłam.',
    'Nic się nie stało | Dobra robota | Wracaj do zdrowia',
  ],
  'nie przejmuj się': [
    '– Zrobiłam błąd w prezentacji i ciągle o tym myślę. – ___ tym. Każdemu się zdarza.',
    'Nie przejmuj się | Nie zasłaniaj się | Nie chwal się',
  ],
  'mów śmiało': [
    '– Trochę mi głupio o to pytać. – ___, słucham cię.',
    'Mów śmiało | Wracaj szybko | Zaczekaj na zewnątrz',
  ],
  'nie rób sobie kłopotu': [
    '– Pójdę specjalnie dla ciebie po mleko. – Nie rób sobie ___, piję czarną kawę.',
    'kłopotu | wyrzutów | nadziei',
  ],
  'możesz na mnie liczyć': [
    'Obiecuję, że cię nie zawiodę. Zawsze możesz na mnie ___.',
    'liczyć | narzekać | krzyczeć',
  ],
  'nie ma pośpiechu': [
    '– Muszę wysłać to dzisiaj? – Nie, ___. W przyszłym tygodniu też będzie dobrze.',
    'nie ma pośpiechu | to pilne | termin minął',
  ],
  'nic na siłę': [
    '– Chyba jednak nie chcę skakać do wody. – Nic na ___. Możesz zostać na brzegu.',
    'siłę | pokaz | zapas',
  ],
  'przykro mi': [
    '– Wczoraj straciłem pracę. – Bardzo mi ___. Mogę ci jakoś pomóc?',
    'przykro | miło | wesoło',
  ],
  'co za pech': [
    '– Znów odwołali ci lot? – No właśnie, drugi raz z rzędu. Co za ___!',
    'pech | pomysł | różnica',
  ],
  'wracaj do zdrowia': [
    '– Mam gorączkę, nie przyjdę na trening. – Odpocznij i wracaj do ___!',
    'zdrowia | pracy | domu',
  ],
  'od czego są przyjaciele': [
    '– Dzięki za pomoc z przeprowadzką! – Przecież znamy się od podstawówki. Od czego są ___?',
    'przyjaciele | walizki | schody',
  ],
  'dobrze, że jesteś': [
    '– Przyjechałam, żeby ci pomóc. – Jak dobrze, że ___! Sam tego nie uniosę.',
    'jesteś | wychodzisz | odmawiasz',
  ],
  'wierzę w ciebie': [
    '– A jeśli znowu nie zdam? – Ćwiczysz od miesiąca. ___! Wiem, że ci się uda.',
    'Wierzę w ciebie | Nie licz na mnie | Zapomniałam o tym',
  ],
  'dobra robota': [
    '– Szefie, naprawiliśmy już wszystkie błędy. – ___! Możecie być z siebie dumni.',
    'Dobra robota | Co za pech | Wielka szkoda',
  ],
  'tak trzymaj': [
    '– Od trzech tygodni chodzę na basen. – Świetnie! Tak ___!',
    'trzymaj | zostaw | przestań',
  ],
  'jeszcze nic straconego': [
    '– Nie zdążymy na pociąg! – Jeszcze nic ___. Ma dwadzieścia minut opóźnienia.',
    'straconego | ciekawego | poważnego',
  ],
  'coś wymyślimy': [
    '– Wszędzie już szukaliśmy, co teraz? – Usiądźmy i pomyślmy. Na pewno coś ___.',
    'wymyślimy | zgubimy | zepsujemy',
  ],
  'jakoś to będzie': [
    '– Nie mamy jeszcze planu. – Spokojnie, jakoś to ___! Zawsze sobie radzimy.',
    'będzie | przepadnie | pęknie',
  ],
  'trudno się mówi': [
    '– Nie udało się wygrać. – Trudno się ___. Spróbujemy za rok.',
    'mówi | oddycha | zasypia',
  ],
  'masz to jak w banku': [
    '– Na pewno przywieziesz mi tę książkę? – Obiecuję, masz to jak w ___!',
    'banku | domu | sklepie',
  ],
};

export const signs: Record<string, Sign> = {};
