import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'drużyna',
    'команда',
    'a team',
    'Nasza *drużyna* nie ma jeszcze nazwy, ale ma już trzy projekty koszulek.',
    { like: ['zespół'] }
  ),
  noun(
    'zawodnik',
    'участник соревнований',
    'a competitor',
    '*Zawodnik* przed startem poprawiał fryzurę dłużej, niż potem biegł.'
  ),
  noun(
    'trening',
    'тренировка',
    'a training session',
    'Po pierwszym *treningu* schodziłam ze schodów bokiem i udawałam, że tak lubię.'
  ),
  noun(
    'siłownia',
    'тренажёрный зал',
    'a gym',
    'W styczniu na *siłowni* jest tłok, a w lutym znów słychać własne myśli.'
  ),
  noun(
    'boisko',
    'спортивная площадка, поле',
    'a pitch',
    'Po deszczu *boisko* wyglądało jak wielka zupa z dwiema bramkami.'
  ),
  noun(
    'bramka',
    'футбольные ворота',
    'a goal (the frame)',
    'Nasza *bramka* jest tak szeroka, że bramkarz potrzebuje hulajnogi.'
  ),
  verb(
    'strzelić',
    'ударить по воротам, забить гол',
    'to shoot, to score',
    '*Strzelił* tak mocno, że piłki do dziś szukamy za garażami.',
    { pair: 'strzelać' }
  ),
  noun(
    'piłka',
    'мяч',
    'a ball',
    '*Piłka* wpadła na balkon i teraz trwają negocjacje w sprawie jej zwrotu.'
  ),
  noun(
    'sędzia',
    'судья',
    'a referee, a judge',
    '*Sędzia* ma gwizdek, dwie kartki i ani jednego przyjaciela na trybunach.'
  ),
  noun(
    'kibic',
    'болельщик',
    'a fan, a supporter',
    'Dzejson to taki *kibic*, że po meczu nie ma głosu i strzyże klientów w milczeniu.'
  ),
  verb('wygrać', 'выиграть', 'to win', '*Wygrałam* na loterii i teraz mam trzeci czajnik.', {
    pair: 'wygrywać',
  }),
  verb(
    'przegrać',
    'проиграть',
    'to lose (a game)',
    '*Przegrałem* w warcaby z komputerem, który ma więcej lat niż ja.',
    { pair: 'przegrywać' }
  ),
  noun(
    'remis',
    'ничья',
    'a draw, a tie',
    'Zagraliśmy z dziećmi w piłkę i ogłosiliśmy *remis*, zanim ktoś się rozpłakał.'
  ),
  noun(
    'zawody',
    'соревнования',
    'a competition, a meet',
    'W sobotę są *zawody* w rzucie beretem i cała wieś trenuje.'
  ),
  noun(
    'narty',
    'лыжи',
    'skis',
    'Kupiłem *narty* w maju, bo były tańsze, i teraz patrzymy na siebie do grudnia.'
  ),
  noun(
    'łyżwy',
    'коньки',
    'ice skates',
    'Włożyłam *łyżwy* i od razu poczułam wielki szacunek do barierki.'
  ),
  verb(
    'wspinać się',
    'лезть, взбираться',
    'to climb',
    '*Wspinam się* na czwarte piętro z zakupami i czuję się jak na Rysach.',
    { pair: 'wspiąć się' }
  ),
  verb(
    'skakać',
    'прыгать',
    'to jump',
    'Dzieci *skaczą* po kałużach, a dorośli udają, że im nie zazdroszczą.',
    { pair: 'skoczyć' }
  ),
  verb(
    'rzucić',
    'бросить, кинуть',
    'to throw',
    '*Rzuciłem* skarpetę do kosza z pięciu metrów i nikt tego nie widział.',
    { pair: 'rzucać' }
  ),
  verb(
    'złapać',
    'поймать, схватить',
    'to catch',
    '*Złapałam* bukiet na weselu i od razu oddałam go cioci.',
    { pair: 'łapać' }
  ),
  noun(
    'rozgrzewka',
    'разминка',
    'a warm-up',
    '*Rozgrzewka* trwała tak długo, że mecz to były już nadgodziny.'
  ),
  noun(
    'kondycja',
    'физическая форма',
    'physical fitness',
    'Mam świetną *kondycję*: mogę siedzieć na kanapie cały dzień bez zadyszki.'
  ),
  noun(
    'kontuzja',
    'спортивная травма',
    'a sports injury',
    'Przez *kontuzję* siedzę na ławce i radzę wszystkim, jak mają biegać.'
  ),
  noun(
    'zakwasy',
    'боль в мышцах после нагрузки',
    'sore muscles',
    'Mam takie *zakwasy*, że łyżkę do ust podnoszę w dwóch etapach.'
  ),
  noun(
    'przeciwnik',
    'соперник, противник',
    'an opponent',
    'Mój *przeciwnik* w szachach ma sześć lat i po każdej partii mnie pociesza.'
  ),
];

export const gaps: Record<string, Gap> = {
  drużyna: [
    'Nasza ___ liczy sześć osób: pięć gra, a jedna pamięta, o której zaczynamy.',
    'drużyna | bramka | rozgrzewka',
  ],
  zawodnik: [
    '___ z numerem siedem biegł tak szybko, że zgubił but i nawet tego nie zauważył.',
    'Zawodnik | Sędzia | Kierowca',
  ],
  trening: [
    'Mamy ___ w każdy wtorek i czwartek, żeby w sobotę na meczu wiedzieć, co robić.',
    'trening | remis | mandat',
  ],
  siłownia: [
    'W tej ___ są ciężary, dwie bieżnie i jedno duże lustro, do którego stoi kolejka.',
    'siłowni | drużynie | bramce',
  ],
  boisko: [
    'Dzieci nie mają gdzie grać w piłkę, więc gmina buduje za szkołą nowe ___.',
    'boisko | lotnisko | skrzyżowanie',
  ],
  bramka: [
    'Gola nie ma, bo piłka nie wpadła do ___, tylko przeleciała metr nad nią.',
    'bramki | szatni | torby',
  ],
  strzelić: [
    'Nasz napastnik ___ trzy gole i przez tydzień nie musiał sam płacić za kawę.',
    'strzelił | stracił | policzył',
  ],
  piłka: [
    'Podaj ___ do Teodora! Stoi sam przed bramką i na pewno strzeli.',
    'piłkę | siatkę | ławkę',
  ],
  sędzia: [
    'Kapitan kłócił się tak długo, aż ___ wyjął z kieszeni żółtą kartkę.',
    'sędzia | kibic | bramkarz',
  ],
  kibic: [
    'Nie gra i nie sędziuje, tylko krzyczy z trybun w szaliku klubu: prawdziwy ___!',
    'kibic | sędzia | zawodnik',
  ],
  wygrać: [
    'Trenowaliśmy cały rok i wreszcie ___! Puchar stoi teraz w kuchni i trzymamy w nim łyżki.',
    'wygraliśmy | przegraliśmy | zaspaliśmy',
  ],
  przegrać: [
    'Nasi ___ zero do pięciu i wracali do domu w zupełnej ciszy.',
    'przegrali | wygrali | zremisowali',
  ],
  remis: [
    'Po dziewięćdziesięciu minutach jest dwa do dwóch, więc mamy ___ i obie strony udają, że są zadowolone.',
    'remis | trening | mandat',
  ],
  zawody: [
    'W niedzielę na basenie są ___ w pływaniu: kto pierwszy dopłynie, dostanie medal.',
    'zawody | zakwasy | wakacje',
  ],
  narty: [
    'W górach leży dużo śniegu, więc biorę ___ i kijki i od rana jestem na stoku.',
    'narty | łyżwy | sanki',
  ],
  łyżwy: [
    'Na lodowisku można wypożyczyć ___, ale zostały już tylko w rozmiarze czterdzieści sześć.',
    'łyżwy | narty | płetwy',
  ],
  'wspinać się': [
    'Kot ___ po firance aż pod sam sufit i patrzy stamtąd, kto go teraz zdejmie.',
    'wspina się | rozgląda się | kładzie się',
  ],
  skakać: [
    'Żeby dosięgnąć piłki nad siatką, trzeba wysoko ___, a ja mam metr sześćdziesiąt.',
    'skoczyć | kucnąć | zanurkować',
  ],
  rzucić: [
    'Domofon nie działa, a nie chce ci się schodzić? To ___ mi klucze z okna!',
    'rzuć | dorób | wyczyść',
  ],
  złapać: [
    'Kubek zsunął się ze stołu, ale Teodor zdążył go ___ tuż nad podłogą.',
    'złapać | umyć | napełnić',
  ],
  rozgrzewka: [
    'Przed biegiem na mrozie zrób porządną ___, bo zimne mięśnie łatwo naciągnąć.',
    'rozgrzewkę | drzemkę | przekąskę',
  ],
  kondycja: [
    'Po dwóch piętrach nie mogę złapać oddechu. Trzeba wreszcie popracować nad ___.',
    'kondycją | wymową | cierpliwością',
  ],
  kontuzja: [
    'Nasz najlepszy zawodnik nie zagra w finale, bo ma ___ kolana i chodzi o kulach.',
    'kontuzję | kondycję | rozgrzewkę',
  ],
  zakwasy: [
    'Wczoraj pierwszy raz od roku robiłem przysiady i dziś mam takie ___, że boli mnie nawet siadanie.',
    'zakwasy | zawody | narty',
  ],
  przeciwnik: [
    'Z kim dzisiaj gram w tenisa? Jeszcze nie wiem, kto będzie moim ___.',
    'przeciwnikiem | listonoszem | kibicem',
  ],
};

export const signs: Record<string, Sign> = {
  drużyna: 'mdi:group',
  zawodnik: 'mdi:bike',
  trening: 'mdi:jump-rope',
  siłownia: 'mdi:kettlebell',
  boisko: 'mdi:soccer-field',
  bramka: 'mdi:gate',
  strzelić: 'mdi:soccer',
  piłka: 'mdi:football',
  sędzia: 'mdi:whistle',
  kibic: 'mdi:flag',
  wygrać: 'mdi:trophy-award',
  przegrać: 'mdi:trophy-broken',
  remis: 'mdi:equal',
  zawody: 'mdi:flag-checkered',
  narty: 'mdi:ski',
  łyżwy: 'mdi:roller-skate',
  'wspinać się': 'mdi:carabiner',
  skakać: 'mdi:kangaroo',
  rzucić: 'mdi:baseball',
  złapać: 'mdi:lasso',
  rozgrzewka: 'mdi:thermometer-high',
  kondycja: 'mdi:run',
  kontuzja: 'mdi:wheelchair',
  zakwasy: 'mdi:bandage',
  przeciwnik: 'mdi:chess-king',
};
