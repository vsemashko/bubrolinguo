import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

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
    { like: ['wypożyczyć'], pair: 'pożyczać' }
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
    { also: ['podjąć', 'wybrać'], pair: 'wypłacać' }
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
  noun(
    'koszt',
    'затрата, стоимость',
    'a cost',
    '*Koszt* wesela rósł tak szybko, że pan młody zaproponował ślub tylko we dwoje, z kanapkami.'
  ),
  noun(
    'wydatek',
    'расход, трата',
    'an expense',
    'Zapisuję każdy *wydatek*, a pierwszy na liście jest zeszyt do zapisywania.'
  ),
  noun('dochód', 'доход', 'income', 'Moje *dochody* rosną powoli, a ceny nie chcą na nie czekać.'),
  noun(
    'oszczędności',
    'сбережения',
    'savings',
    'Całe moje *oszczędności* leżą na koncie i w kieszeni zimowego płaszcza.'
  ),
  noun(
    'rata',
    'взнос по рассрочке',
    'an instalment',
    'Ostatnią *ratę* za kanapę zapłaciliśmy w dniu, w którym pękła sprężyna.'
  ),
  noun(
    'odsetki',
    'проценты по кредиту или вкладу',
    'interest',
    'Bank dał mi za cały rok takie *odsetki*, że starczyło na jedną bułkę, bez sera.'
  ),
  noun(
    'procent',
    'процент, сотая доля',
    'per cent',
    'Profesor twierdzi, że jest pewny na sto *procent*, po czym sprawdza, jaki mamy rok.'
  ),
  noun(
    'waluta',
    'валюта, денежная единица',
    'a currency',
    'Po urlopie została mi obca *waluta*: siedem monet, których nikt nie chce wymienić.'
  ),
  noun(
    'kurs',
    'курс: обменный или учебный',
    'an exchange rate; a course',
    'Zapisałem się na *kurs* gotowania i na pierwszych zajęciach przypaliłem wodę.'
  ),
  noun(
    'kantor',
    'обменный пункт',
    'a currency exchange',
    '*Kantor* na dworcu miał taki kurs, że wolałam płacić uśmiechem.'
  ),
  verb(
    'wpłacić',
    'внести деньги на счёт',
    'to pay in',
    'Obiecałem *wpłacić* swoją część na wspólne konto przed weekendem, tylko nie powiedziałem którym.',
    { pair: 'wpłacać' }
  ),
  verb(
    'spłacić',
    'выплатить долг',
    'to pay off',
    'Kiedy w końcu *spłacimy* mieszkanie, będziemy już za starzy na czwarte piętro.',
    { pair: 'spłacać' }
  ),
  verb(
    'zarobić',
    'заработать',
    'to earn',
    'Chciałam *zarobić* na korepetycjach, ale uczeń płaci naklejkami.',
    { pair: 'zarabiać' }
  ),
  noun(
    'emerytura',
    'пенсия по возрасту',
    'a retirement pension',
    'Na *emeryturze* dziadek ma tyle zajęć, że musieliśmy się zapisać na niedzielny obiad.'
  ),
  noun(
    'zasiłek',
    'пособие',
    'a benefit, an allowance',
    'Karolina zrobiła audycję o *zasiłkach* i dopiero wtedy sama zrozumiała, jak wypełnić wniosek.'
  ),
  noun(
    'spadek',
    'наследство; спад',
    'an inheritance; a drop',
    'Po cioci dostałem w *spadku* dwanaście wazonów, ale żadnej półki, na której by się zmieściły.'
  ),
  other(
    'skąpy',
    'скупой, жадный на деньги',
    'stingy',
    'Jest tak *skąpy*, że na urodziny dał mi kartkę, którą sam dostał rok temu.'
  ),
  other(
    'rozrzutny',
    'расточительный',
    'wasteful with money',
    'Byłam *rozrzutna* tylko raz, ale ten fortepian zajmuje pół kuchni.'
  ),
  noun(
    'kwota',
    'сумма денег',
    'an amount of money',
    '*Kwota* na rachunku była tak wysoka, że przeczytaliśmy ją od końca, dla pewności.',
    { also: ['suma'] }
  ),
  noun(
    'skarbonka',
    'копилка',
    'a money box',
    'W mojej *skarbonce* brzęczy bardzo bogato, ale to głównie guziki.'
  ),
  noun(
    'zrzutka',
    'складчина, сбор денег',
    'a whip-round',
    'Zrobiliśmy *zrzutkę* na ekspres do kawy i od tej pory każdy jest ekspertem od kawy.',
    { also: ['składka'] }
  ),
  noun(
    'płatność',
    'платёж, оплата',
    'a payment',
    '*Płatność* odrzucona. Ja patrzę na terminal, a cała kolejka na mnie.',
    { like: ['opłata', 'przelew', 'wypłata'] }
  ),
  noun(
    'abonament',
    'подписка, абонемент',
    'a subscription, a phone plan',
    'Mam *abonament* na siłownię. Bank pamięta o nim co miesiąc, ja trochę rzadziej.',
    { also: ['subskrypcja', 'karnet'], like: ['opłata'] }
  ),
  noun(
    'nadpłata',
    'переплата',
    'an overpayment',
    '*Nadpłata* za prąd wyniosła cztery złote. Świętowaliśmy przy zapalonym świetle.'
  ),
  noun(
    'niedopłata',
    'недоплата, долг по счёту',
    'an underpayment, an amount still due',
    '*Niedopłata* wynosi osiem groszy. W tej sprawie przyszedł list polecony.',
    { also: ['zaległość'], like: ['dług'] }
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
  koszt: [
    'Przeprowadzimy się sami, bo ___ wynajęcia firmy jest dla nas za wysoki.',
    'koszt | termin | zapach',
  ],
  wydatek: [
    'Nowy dach to ogromny ___, dlatego w tym roku nie jedziemy nigdzie na urlop.',
    'wydatek | dochód | zasięg',
  ],
  dochód: [
    'Wynajmujemy garaż, dzięki czemu co miesiąc wpada nam na konto dodatkowy ___.',
    'dochód | kurs | podpis',
  ],
  oszczędności: [
    'Przez trzy lata odkładałam po trochu, a teraz wszystkie ___ wydam na podróż marzeń.',
    'oszczędności | rachunki | długi',
  ],
  rata: [
    'Telewizor kupiliśmy na kredyt i pierwszą ___ płacimy dopiero w marcu.',
    'ratę | nagrodę | przerwę',
  ],
  odsetki: [
    'Pożyczyliśmy z banku dziesięć tysięcy, ale oddamy jedenaście, bo bank dolicza ___.',
    'odsetki | zniżki | oszczędności',
  ],
  procent: [
    'Na tym koncie bank daje pięć ___ rocznie, więc od tysiąca to pięćdziesiąt złotych.',
    'procent | tysięcy | minut',
  ],
  waluta: [
    'W Czechach nie płaci się na co dzień złotówkami, bo mają tam inną ___.',
    'walutę | wymowę | pogodę',
  ],
  kurs: [
    'Przed wymianą pieniędzy sprawdź ___ euro, bo w każdym miejscu bywa trochę inny.',
    'kurs | kolor | ciężar',
  ],
  kantor: [
    'Mam w portfelu same euro, więc idę do ___ wymienić je na złotówki.',
    'kantoru | urzędu | fryzjera',
  ],
  wpłacić: [
    'Trzymam w domu tysiąc złotych w gotówce i chcę je wreszcie ___ na konto.',
    'wpłacić | zarobić | powiesić',
  ],
  spłacić: [
    'Chcemy jak najszybciej ___ kredyt, żeby wreszcie nie mieć żadnych długów.',
    'spłacić | zaciągnąć | zwiększyć',
  ],
  zarobić: [
    'W wakacje chcę ___ na nowy namiot, dlatego szukam pracy na dwa miesiące.',
    'zarobić | popatrzeć | zaspać',
  ],
  emerytura: [
    'Ma sześćdziesiąt siedem lat, nie chodzi już do biura i dostaje co miesiąc pieniądze z ZUS-u, bo jest na ___.',
    'emeryturze | praktyce | wycieczce',
  ],
  zasiłek: [
    'Straciłem pracę, więc zarejestrowałem się w urzędzie pracy i teraz co miesiąc dostaję ___.',
    'zasiłek | mandat | napiwek',
  ],
  spadek: [
    'Ten stary dom z ogrodem dostaliśmy po dziadku w ___ – tak zapisał w testamencie.',
    'spadku | napiwku | rachunku',
  ],
  skąpy: [
    'Pieniędzy mu nie brakuje, a jedną torebkę herbaty parzy trzy razy. Taki jest ___!',
    'skąpy | gościnny | rozrzutny',
  ],
  rozrzutny: [
    'Nie bądź taki ___: czwarte okulary przeciwsłoneczne w jednym miesiącu to przesada.',
    'rozrzutny | skąpy | oszczędny',
  ],
  kwota: [
    'Wpisz w przelewie dokładną ___: dwieście trzydzieści siedem złotych i pięć groszy.',
    'kwotę | datę | nazwę',
  ],
  skarbonka: [
    'Córka nie wydaje kieszonkowego, tylko wrzuca każdą monetę do ___ i liczy, ile już uzbierała.',
    'skarbonki | fontanny | pralki',
  ],
  zrzutka: [
    'Kupujemy koleżance prezent od całego zespołu, więc robimy ___ po dwadzieścia złotych.',
    'zrzutkę | zniżkę | kłótnię',
  ],
  płatność: [
    'Nie bierzemy gotówki, możliwa jest tylko ___ kartą lub telefonem.',
    'płatność | dostawa | gwarancja',
  ],
  abonament: [
    'Co miesiąc płacę ten sam ___ i mogę dzwonić, ile chcę.',
    'abonament | mandat | podatek',
  ],
  nadpłata: [
    'Za ogrzewanie zapłaciliśmy więcej, niż trzeba, więc spółdzielnia odda nam ___.',
    'nadpłatę | niedopłatę | pożyczkę',
  ],
  niedopłata: [
    'Zima była mroźna, więc za ogrzewanie mamy ___ i musimy wpłacić jeszcze trzysta złotych.',
    'niedopłatę | nadpłatę | zniżkę',
  ],
};

export const signs: Record<string, Sign> = {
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
  koszt: 'mdi:tag',
  wydatek: 'mdi:cash-minus',
  dochód: 'mdi:trending-up',
  oszczędności: 'mdi:safe',
  rata: 'mdi:cash-clock',
  odsetki: 'mdi:percent-circle',
  procent: 'mdi:percent-box',
  waluta: 'mdi:currency-sign',
  kurs: 'mdi:currency-usd',
  kantor: 'mdi:bank-transfer',
  wpłacić: 'mdi:import',
  spłacić: 'mdi:bank-transfer-out',
  zarobić: 'mdi:cash-100',
  emerytura: 'mdi:bench',
  zasiłek: 'mdi:hand-extended',
  spadek: 'mdi:key-variant',
  skąpy: 'mdi:cash-lock-open',
  rozrzutny: 'mdi:cash-fast',
  kwota: 'mdi:cash-multiple',
  skarbonka: 'mdi:piggy-bank',
  zrzutka: 'mdi:charity',
  płatność: 'fa:credit-card',
  abonament: 'fa:repeat',
  nadpłata: 'mdi:plus-circle-multiple',
  niedopłata: 'mdi:minus-circle-multiple',
};
