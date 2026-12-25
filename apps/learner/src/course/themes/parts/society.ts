import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'społeczeństwo',
    'общество (все люди страны)',
    'a society',
    '*Społeczeństwo* się starzeje, a pan Rudek twierdzi, że był na to gotowy od dziecka.'
  ),
  noun(
    'państwo',
    'государство',
    'a state',
    '*Państwo* wydało mi dowód osobisty ze zdjęciem, na którym sama siebie nie poznaję.'
  ),
  noun(
    'rząd',
    'правительство',
    'a government',
    'Rano Karolina rozmawia w radiu o *rządzie*, a po południu o pierogach.'
  ),
  noun(
    'ustawa',
    'закон (принятый парламентом)',
    'an act of parliament',
    'Nowa *ustawa* ma sto stron i jedno zdanie, które wszyscy cytują.'
  ),
  noun(
    'prawo',
    'право; закон вообще',
    'a right, the law',
    'Mam *prawo* do urlopu i zamierzam z niego skorzystać w poziomie.'
  ),
  noun(
    'obywatel',
    'гражданин',
    'a citizen',
    'Przykładny *obywatel* płaci podatki i nawet pamięta, gdzie ma potwierdzenie.'
  ),
  noun(
    'mieszkaniec',
    'житель',
    'a resident',
    'Najstarszy *mieszkaniec* bloku pamięta jeszcze czasy, kiedy winda działała.'
  ),
  noun(
    'wybory',
    'выборы',
    'an election',
    'Przed *wyborami* na każdym słupie ktoś szeroko się uśmiecha.'
  ),
  verb(
    'głosować',
    'голосовать',
    'to vote',
    'Całą rodziną *głosowaliśmy* za pizzą, a babcia i tak ugotowała rosół.',
    { pair: 'zagłosować' }
  ),
  noun(
    'władza',
    'власть',
    'power, authority',
    'W kuchni pełną *władzę* ma Szarlotka, a reszta może najwyżej obierać.'
  ),
  noun(
    'wolność',
    'свобода',
    'freedom',
    'Dzieci pojechały na obóz i w domu zapanowała *wolność*, a po godzinie tęsknota.'
  ),
  other(
    'sprawiedliwy',
    'справедливый',
    'fair, just',
    'Teodor kroi ciasto z linijką w ręku, bo chce być *sprawiedliwy*.'
  ),
  noun(
    'sąd',
    'суд',
    'a court',
    'Profesor przyszedł do *sądu* jako świadek i zaczął od średniowiecza.'
  ),
  noun(
    'wyrok',
    'приговор, решение суда',
    'a verdict, a ruling',
    '*Wyrok* w sprawie drzewa brzmiał: gałęzie przyciąć, a sąsiadów pogodzić się nie da.'
  ),
  noun(
    'przestępstwo',
    'преступление',
    'a crime',
    'Zjeść komuś ostatni pieróg to jeszcze nie *przestępstwo*, choć zdania w domu są podzielone.'
  ),
  noun(
    'więzienie',
    'тюрьма',
    'a prison',
    'W serialu bohater kopie łyżeczką tunel z *więzienia*. Nic dziwnego, że to już ósmy sezon.'
  ),
  noun(
    'kara',
    'наказание',
    'a punishment, a penalty',
    'Za spóźnienie na próbę *karą* jest parzenie herbaty dla całego chóru.',
    { like: ['mandat'] }
  ),
  noun(
    'zakaz',
    'запрет',
    'a ban',
    'Na drzwiach wisi *zakaz* wstępu, więc wszyscy zaglądają przez okno.'
  ),
  verb(
    'pozwolić',
    'разрешить, позволить',
    'to allow, to let',
    'Szarlotka *pozwoliła* mi wylizać miskę, a to u niej najwyższe odznaczenie.',
    { pair: 'pozwalać' }
  ),
  verb(
    'przestrzegać',
    'соблюдать правила',
    'to obey a rule',
    'Pan Rudek tak *przestrzega* ciszy nocnej, że zaczyna ją po obiedzie.'
  ),
  noun(
    'wolontariusz',
    'волонтёр',
    'a volunteer',
    '*Wolontariusz* przyszedł na godzinę, a wyszedł z psem na stałe.'
  ),
  noun('bieda', 'бедность', 'poverty', 'Studencka *bieda* to makaron z keczupem i cudzy internet.'),
  noun(
    'zbiórka',
    'сбор (денег, вещей; группы)',
    'a collection, a meet-up',
    '*Zbiórka* na nowy dach trwa, a na razie starczyło na rynnę.'
  ),
];

export const gaps: Record<string, Gap> = {
  społeczeństwo: [
    'Socjolog bada, jak żyje polskie ___: kto z kim mieszka i na co wydaje pieniądze.',
    'społeczeństwo | lotnisko | prawo',
  ],
  państwo: [
    'Polska, Czechy i Słowacja to trzy różne ___, więc każde ma własny rząd.',
    'państwa | miasta | morza',
  ],
  rząd: ['Premier stoi na czele ___, a razem z nim pracują ministrowie.', 'rządu | sądu | banku'],
  ustawa: [
    'Sejm uchwalił nową ___ o ruchu drogowym, a prezydent ją podpisał.',
    'ustawę | audycję | receptę',
  ],
  prawo: [
    'Zgodnie z przepisami każdy pracownik ma ___ do urlopu, nawet ten, który nie umie odpoczywać.',
    'prawo | hasło | podpis',
  ],
  obywatel: [
    'Dostał polski paszport, więc jest już pełnoprawnym ___ i może głosować w wyborach do Sejmu.',
    'obywatelem | turystą | lokatorem',
  ],
  mieszkaniec: [
    'Każdy ___ naszego bloku dostał list o planowanej przerwie w dostawie wody.',
    'mieszkaniec | kierowca | przewodnik',
  ],
  wybory: [
    'W niedzielę są ___, więc Teodor sprawdził już adres swojego lokalu wyborczego.',
    'wybory | urodziny | wakacje',
  ],
  głosować: [
    'Na zebraniu będziemy ___, czy malować klatkę na zielono. Każde mieszkanie ma jeden głos.',
    'głosować | kłamać | milczeć',
  ],
  władza: ['Kto trzyma w ręku pilota, ten ma ___ nad całym wieczorem.', 'władzę | wadę | pamiątkę'],
  wolność: [
    'Żadnych budzików, maili ani szefów: nareszcie urlop i pełna ___!',
    'wolność | kolejka | podwyżka',
  ],
  sprawiedliwy: [
    'Jedno dziecko dostało duży kawałek tortu, a drugie okruszki. To nie jest ___ podział!',
    'sprawiedliwy | świeży | nowoczesny',
  ],
  sąd: [
    'Nie dogadali się, kto ma zapłacić za zalany sufit, więc sprawa trafiła do ___.',
    'sądu | więzienia | apteki',
  ],
  wyrok: [
    'Po roku rozpraw sędzia wreszcie ogłosił ___: garaż trzeba przesunąć o pół metra.',
    'wyrok | strajk | konkurs',
  ],
  przestępstwo: [
    'Włamanie do cudzego mieszkania to ___, więc od razu zadzwoń na policję.',
    'przestępstwo | nieporozumienie | doświadczenie',
  ],
  więzienie: [
    'Za napad na bank można trafić na długie lata do ___.',
    'więzienia | muzeum | przedszkola',
  ],
  kara: [
    'Oddałam książki do biblioteki miesiąc po terminie i musiałam zapłacić ___.',
    'karę | zaliczkę | kaucję',
  ],
  zakaz: [
    'Na tym podjeździe jest ___ parkowania, więc postaw samochód gdzie indziej.',
    'zakaz | obowiązek | talent',
  ],
  pozwolić: [
    'Mama w końcu mi ___ pojechać pod namiot. Musiałam tylko obiecać, że będę dzwonić.',
    'pozwoliła | zabroniła | zapomniała',
  ],
  przestrzegać: [
    'Na basenie trzeba ___ regulaminu, inaczej ratownik zacznie gwizdać.',
    'przestrzegać | unikać | żądać',
  ],
  wolontariusz: [
    'Nasz syn jest ___ w schronisku: po lekcjach wyprowadza psy i nie bierze za to pieniędzy.',
    'wolontariuszem | dyrektorem | weterynarzem',
  ],
  bieda: [
    'Dziadkowie pamiętają wielką ___: jedna para butów na dwoje dzieci i cukier tylko od święta.',
    'biedę | wygraną | ulewę',
  ],
  zbiórka: [
    'W szkole trwa ___ karmy dla schroniska. Pudło przy wejściu jest już prawie pełne.',
    'zbiórka | reklamacja | przerwa',
  ],
};

export const signs: Record<string, Sign> = {
  społeczeństwo: 'mdi:account-group',
  państwo: 'mdi:flag-variant',
  rząd: 'mdi:bank',
  ustawa: 'mdi:script-text',
  prawo: 'mdi:book-lock-open',
  obywatel: 'mdi:account-check',
  mieszkaniec: 'mdi:home-city',
  wybory: 'mdi:ballot',
  głosować: 'mdi:vote',
  władza: 'mdi:crown',
  wolność: 'mdi:bird',
  sprawiedliwy: 'mdi:scale',
  sąd: 'mdi:scale-balance',
  wyrok: 'mdi:signature-freehand',
  przestępstwo: 'mdi:handcuffs',
  więzienie: 'mdi:lock',
  kara: 'mdi:exclamation',
  zakaz: 'mdi:block-helper',
  pozwolić: 'mdi:gate-open',
  przestrzegać: 'mdi:clipboard-text',
  wolontariusz: 'mdi:heart-box',
  bieda: 'mdi:sack',
  zbiórka: 'mdi:basket',
};
