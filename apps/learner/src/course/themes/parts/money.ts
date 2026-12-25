import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';

export const vocabulary: Word[] = [
  verb(
    'oszczędzać',
    'экономить, копить',
    'to save money',
    '*Oszczędzam* na wakacje. Po trzech miesiącach mam już na magnes na lodówkę.',
    { pair: 'zaoszczędzić' }
  ),
  verb(
    'pożyczyć',
    'дать или взять в долг',
    'to lend, to borrow',
    '*Pożyczyłem* Dzejsonowi sto złotych i nożyczki. Nożyczki już oddał.',
    { pair: 'pożyczać', like: ['wypożyczyć'] }
  ),
  noun(
    'dług',
    'долг',
    'a debt',
    'Mam u Szarlotki *dług*: trzy pączki i jedną szczerą opinię o serniku.',
    { like: ['kredyt'] }
  ),
  noun(
    'rachunek',
    'счёт на оплату',
    'a bill',
    'Kiedy kelner przyniósł *rachunek*, wszyscy nagle musieli gdzieś zadzwonić.',
    { like: ['konto', 'opłata', 'paragon'] }
  ),
  noun(
    'przelew',
    'банковский перевод',
    'a bank transfer',
    '*Przelew* dojdzie dopiero jutro, a czynsz był na wczoraj.'
  ),
  verb(
    'wypłacić',
    'снять деньги со счёта',
    'to withdraw money',
    '*Wypłaciłam* sto złotych na wszelki wypadek. Wypadek zdarzył się w cukierni.',
    { pair: 'wypłacać', also: ['podjąć', 'wybrać'] }
  ),
  noun(
    'gotówka',
    'наличные',
    'cash',
    'Terminal padł i nagle najbogatsza w kolejce była babcia z *gotówką*.'
  ),
  noun(
    'konto',
    'счёт в банке, аккаунт',
    'an account',
    'Bank proponuje mi drugie *konto*, chociaż na pierwszym nic nie ma.',
    { like: ['rachunek'] }
  ),
  noun(
    'kredyt',
    'кредит',
    'a loan',
    'Wzięli razem *kredyt* na trzydzieści lat. Ślub to już przy tym drobiazg.',
    { like: ['dług'] }
  ),
  noun(
    'reszta',
    'сдача, остаток',
    'change, the rest',
    '„*Reszty* nie trzeba” – powiedział dumnie pan Rudek. Chodziło o dwa grosze.'
  ),
  noun(
    'podatek',
    'налог',
    'a tax',
    'Gdyby był *podatek* od narzekania, pan Rudek utrzymywałby całe miasto.',
    { like: ['opłata'] }
  ),
  verb(
    'wydać',
    'потратить',
    'to spend money',
    'Weszłam tylko popatrzeć i *wydałam* pół pensji. Patrzenie jest drogie.',
    { pair: 'wydawać' }
  ),
  noun(
    'portfel',
    'кошелёк, бумажник',
    'a wallet',
    'Profesor oddał znaleziony *portfel* na policję. W środku był jego dowód.'
  ),
  noun(
    'bankomat',
    'банкомат',
    'a cash machine',
    'Ten *bankomat* wydaje tylko setki, a ja mam na koncie osiemdziesiąt złotych.'
  ),
  noun(
    'ubezpieczenie',
    'страховка',
    'insurance',
    '*Ubezpieczenie* obejmuje pożar, powódź i kradzież, ale nie obejmuje Dzejsona z wiertarką.'
  ),
  other(
    'stać mnie na',
    'я могу себе позволить',
    'I can afford',
    '*Stać mnie na* mieszkanie w centrum. Na jakieś dwa metry.',
    { also: ['mogę sobie pozwolić na'] }
  ),
];

export const gaps: Record<string, Gap> = {
  oszczędzać: [
    'Pan Rudek tak ___ prąd, że wieczorem czyta gazetę przy otwartej lodówce.',
    'oszczędza | zwiedza | przymierza',
  ],
  pożyczyć: [
    'Możesz mi ___ dwadzieścia złotych? Oddam w piątek. Nie mówię tylko, w który.',
    'pożyczyć | naprawić | podlać',
  ],
  dług: [
    'Brat oddał mi cały ___ co do grosza. Teraz się boję, o co poprosi.',
    'dług | sufit | peron',
  ],
  rachunek: [
    'Znowu przyszedł ___ za gaz. Czytam go jak kryminał: najgorsze jest na ostatniej stronie.',
    'rachunek | urlop | nocleg',
  ],
  przelew: [
    'Wysłałem ___ na złe konto. Pani z Radomia dziękuje i życzy mi zdrowia.',
    'przelew | bagaż | kran',
  ],
  wypłacić: [
    'Pani od truskawek nie przyjmuje kart ani komplementów. Muszę ___ z konta pięćdziesiąt złotych.',
    'wypłacić | przymierzyć | zatrudnić',
  ],
  gotówka: [
    'Karta nie działa, telefon też. Masz może trochę ___? Obiad już zjedliśmy.',
    'gotówki | mgły | różnicy',
  ],
  konto: [
    'Otworzyłam ___ w banku i dostałam w prezencie długopis. Długopis to teraz cały mój majątek.',
    'konto | lotnisko | jezioro',
  ],
  kredyt: [
    'Bank dał nam ___ na mieszkanie. Spłacimy go, kiedy wnuki pójdą na emeryturę.',
    'kredyt | wykład | hałas',
  ],
  reszta: [
    'Zapłaciłem za bułkę stówą i dostałem ___ w samych monetach. Teraz brzęczę przy każdym kroku.',
    'resztę | gorączkę | przesiadkę',
  ],
  podatek: [
    'Urząd skarbowy zwrócił mi część ___. Wydrukowałem ten przelew i powiesiłem w ramce.',
    'podatku | peronu | wykładu',
  ],
  wydać: [
    'Dzejson ___ całą wypłatę na hantle i teraz do piątku je samą owsiankę.',
    'wydał | zwiedził | zasłonił',
  ],
  portfel: [
    'W moim ___ jest miejsce na dziesięć kart i tysiąc złotych. Miejsce wciąż jest wolne.',
    'portfelu | kranie | kaszlu',
  ],
  bankomat: [
    'Moja karta została w ___. Stukam w ekran i grzecznie proszę, żeby ją oddał.',
    'bankomacie | hałasie | wykładzie',
  ],
  ubezpieczenie: [
    'Złamałem nartę, a nie nogę, więc z ___ nie dostanę ani złotówki.',
    'ubezpieczenia | jeziora | zebrania',
  ],
  'stać mnie na': [
    'Zarabiam niewiele, ale raz w miesiącu ___ na obiad w restauracji. Deser jem już w domu.',
    'stać mnie | boli mnie | dziwi mnie',
  ],
};

export const signs: Record<string, Glyph> = {
  oszczędzać: 'server',
  pożyczyć: 'hand-right',
  dług: 'trending-down',
  rachunek: 'calculator',
  przelew: 'send',
  wypłacić: 'arrow-down-circle',
  gotówka: 'layers',
  konto: 'stats-chart',
  kredyt: 'home',
  reszta: 'disc',
  podatek: 'pie-chart',
  wydać: 'bag-check',
  portfel: 'wallet',
  bankomat: 'card',
  ubezpieczenie: 'help-buoy',
  'stać mnie na': 'diamond',
};
