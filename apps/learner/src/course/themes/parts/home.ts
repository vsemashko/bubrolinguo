import type { Gap, Word } from '../../vocabulary.ts';
import { noun } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'mebel',
    'предмет мебели',
    'a piece of furniture',
    'Skręciłam nowy *mebel* bez instrukcji i teraz szukam dla niego nazwy.'
  ),
  noun(
    'szuflada',
    'выдвижной ящик',
    'a drawer',
    'W każdym domu jest jedna *szuflada* na stare baterie i klucze nie wiadomo do czego.'
  ),
  noun(
    'kanapa',
    'диван',
    'a sofa',
    'Na tej *kanapie* każdy siada tylko na chwilę i budzi się po dwóch godzinach.'
  ),
  noun(
    'poduszka',
    'подушка',
    'a pillow',
    'Dałam gościowi swoją najlepszą *poduszkę*, a teraz nie mogę zasnąć na tej gorszej.'
  ),
  noun(
    'kołdra',
    'одеяло (тёплое, стёганое)',
    'a duvet',
    'Rano *kołdra* waży trzydzieści kilo i żadna siła nie jest w stanie jej podnieść.'
  ),
  noun(
    'koc',
    'плед, шерстяное одеяло',
    'a blanket',
    'Zawinięta w *koc* i z herbatą w ręku mogę spokojnie czekać na wiosnę.'
  ),
  noun(
    'pościel',
    'постельное бельё',
    'bedding, bed linen',
    'Świeża *pościel* pachnie tak dobrze, że aż szkoda ją pognieść.'
  ),
  noun(
    'dywan',
    'ковёр',
    'a carpet, a rug',
    'Nowy *dywan* jest tak jasny, że pijemy kawę tylko w kuchni i na stojąco.'
  ),
  noun(
    'lustro',
    'зеркало',
    'a mirror',
    'W windzie wisi *lustro*, więc nikt nie wysiada bez poprawienia grzywki.'
  ),
  noun(
    'parapet',
    'подоконник',
    'a windowsill',
    'Na moim *parapecie* rośnie bazylia, szczypiorek i sterta listów, których nie otworzyłam.'
  ),
  noun(
    'podłoga',
    'пол (в помещении)',
    'a floor',
    '*Podłoga* skrzypi tylko wtedy, gdy wracam do domu po cichu.'
  ),
  noun(
    'ściana',
    'стена (в доме)',
    'a wall',
    'Chciałam powiesić jedno zdjęcie, a teraz mam w *ścianie* siedem dziur.'
  ),
  noun(
    'dach',
    'крыша',
    'a roof',
    'Na *dachu* garażu leży piłka, która czeka tam na silniejszy wiatr.'
  ),
  noun(
    'sypialnia',
    'спальня',
    'a bedroom',
    'Do *sypialni* nie wnoszę telefonu, więc budzi mnie sumienie.'
  ),
  noun(
    'pralka',
    'стиральная машина',
    'a washing machine',
    '*Pralka* oddaje o jedną skarpetkę mniej, niż dostała, i nic sobie z tego nie robi.'
  ),
  noun(
    'zmywarka',
    'посудомоечная машина',
    'a dishwasher',
    '*Zmywarka* myje wszystko oprócz tego garnka, przez który ją kupiliśmy.'
  ),
  noun(
    'piekarnik',
    'духовка',
    'an oven',
    'Szarlotka zagląda do *piekarnika* co dwie minuty, jakby ciasto miało uciec.'
  ),
  noun(
    'gniazdko',
    'розетка',
    'a socket',
    'Jedyne wolne *gniazdko* w kawiarni jest za plecami pana, który właśnie zasnął.'
  ),
  noun(
    'klamka',
    'дверная ручка',
    'a door handle',
    'Dzejson chwycił za *klamkę* z takim zapałem, że drzwi otworzyły się razem z futryną.'
  ),
  noun(
    'wieszak',
    'вешалка',
    'a hanger, a coat rack',
    '*Wieszak* w przedpokoju trzyma siedem kurtek, a w domu mieszkają dwie osoby.'
  ),
  noun(
    'próg',
    'порог',
    'a threshold, a doorstep',
    'Gość stanął na *progu*, zobaczył nasze kartony i przypomniał sobie o pilnej sprawie.'
  ),
  noun(
    'ręcznik',
    'полотенце',
    'a towel',
    'Świeży *ręcznik* dla gości leży na półce tak ładnie, że wszyscy wycierają ręce w spodnie.'
  ),
  noun(
    'łyżka',
    'ложка',
    'a spoon',
    '*Łyżka* miodu do herbaty, druga od razu do buzi, żeby było sprawiedliwie.'
  ),
  noun(
    'widelec',
    'вилка (столовая)',
    'a fork',
    'Po przeprowadzce mamy jeden *widelec*, więc makaron jemy na zmianę.',
    { like: ['sztućce'] }
  ),
  noun(
    'szklanka',
    'стакан',
    'a glass',
    '*Szklanka* wody stoi przy łóżku po to, żeby rano było co przewrócić.',
    { like: ['kubek', 'kieliszek', 'filiżanka', 'szkło'] }
  ),
  noun(
    'kubek',
    'кружка',
    'a mug',
    'W biurze każdy ma swój *kubek*. Kto weźmie cudzy, ten jest bohaterem maila do wszystkich.',
    { like: ['szklanka', 'filiżanka', 'morda', 'gęba', 'frajer'] }
  ),
  noun(
    'korkociąg',
    'штопор',
    'a corkscrew',
    'Na pikniku mieliśmy wino, kieliszki i widok na jezioro. *Korkociąg* miał widok na kuchnię.',
    { like: ['otwieracz'] }
  ),
  noun(
    'otwieracz',
    'открывашка',
    'a bottle opener, a tin opener',
    'Dzejson to osiedlowy *otwieracz* do słoików. Kolejka ustawia się od rana.',
    { like: ['korkociąg'] }
  ),
  noun(
    'materac',
    'матрас',
    'a mattress',
    'Sprzedawca kazał mi wypróbować *materac*. Obudził mnie przed zamknięciem sklepu.'
  ),
  noun(
    'prześcieradło',
    'простыня',
    'a sheet',
    '*Prześcieradło* z gumką umie złożyć tylko Teodor. Reszta świata zwija je w kulkę.',
    { like: ['pościel'] }
  ),
  noun(
    'zasłona',
    'штора, портьера',
    'a curtain',
    '*Zasłony* w hotelu były tak grube, że przespaliśmy śniadanie, obiad i godzinę wyjazdu.',
    { like: ['firanka', 'kurtyna'] }
  ),
  noun(
    'firanka',
    'тюль, прозрачная занавеска',
    'a net curtain',
    'Za *firanką* stoi pani z parteru i wcale nie patrzy, kto wraca o drugiej w nocy.',
    { like: ['zasłona'] }
  ),
  noun(
    'umywalka',
    'раковина (в ванной)',
    'a washbasin',
    'W *umywalce* leżą grzebień, kolczyk i budzik. To był szybki poranek.',
    { like: ['zlew'] }
  ),
  noun(
    'wanna',
    'ванна',
    'a bath, a bathtub',
    'Bociana ćwiczy arie w *wannie*, bo ma tam najlepszą akustykę i ciepłe nogi.'
  ),
  noun(
    'strych',
    'чердак',
    'a loft, an attic',
    'Na *strychu* stoją narty, kołyska i rzeczy, które miały tam poczekać tylko do maja.'
  ),
  noun(
    'taras',
    'терраса',
    'a terrace',
    'Śniadanie na *tarasie* to świetny pomysł. Osy są tego samego zdania.'
  ),
];

export const gaps: Record<string, Gap> = {
  mebel: [
    'Szafa, stół i łóżko to ___, a lodówka i pralka to już sprzęt AGD.',
    'meble | ozdoby | zabawki',
  ],
  szuflada: [
    'Nożyczki leżą w górnej ___ biurka. Trzeba ją tylko mocno pociągnąć do siebie.',
    'szufladzie | nodze | lampie',
  ],
  kanapa: [
    'Goście zostają na noc, więc rozłożymy im w salonie ___. Zmieszczą się na niej oboje.',
    'kanapę | szafę | drabinę',
  ],
  poduszka: [
    'Lubię mieć pod głową coś miękkiego, dlatego kupiłam sobie nową ___.',
    'poduszkę | lampkę | szafkę',
  ],
  kołdra: [
    'W nocy przykrywam się grubą ___ w czystej poszwie, bo śpię przy otwartym oknie.',
    'kołdrą | ścierką | firanką',
  ],
  koc: [
    'Na piknik weź stary ___, żebyśmy nie musieli siedzieć na mokrej trawie.',
    'koc | parasol | termos',
  ],
  pościel: [
    'Co dwa tygodnie zmieniam ___: prześcieradło i poszwy lądują w pralce.',
    'pościel | firankę | wykładzinę',
  ],
  dywan: [
    'W salonie na podłodze leży teraz wełniany ___, bo od gołych desek ciągnęło chłodem.',
    'dywan | obraz | żyrandol',
  ],
  lustro: [
    'Przed wyjściem sprawdzam w ___, czy nie mam szpinaku między zębami.',
    'lustrze | słoiku | kalendarzu',
  ],
  parapet: [
    'Doniczki z ziołami stoją na ___, bo przy samej szybie mają najwięcej słońca.',
    'parapecie | suficie | wieszaku',
  ],
  podłoga: [
    'Rozlałam kompot i teraz cała ___ w kuchni się lepi, a klapki przyklejają się przy każdym kroku.',
    'podłoga | ściana | lodówka',
  ],
  ściana: [
    'Obraz wisi na ___ nad kanapą, trochę krzywo, ale nikomu nie chce się go poprawić.',
    'ścianie | podłodze | pralce',
  ],
  dach: [
    'Po burzy na ___ brakuje trzech dachówek i woda kapie na strych.',
    'dachu | balkonie | chodniku',
  ],
  sypialnia: [
    'Śpimy teraz w osobnej ___, więc gości możemy przyjmować w salonie do północy.',
    'sypialni | łazience | windzie',
  ],
  pralka: [
    'Włożyłem brudne rzeczy do ___, wsypałem proszek i nastawiłem program na czterdzieści stopni.',
    'pralki | lodówki | szuflady',
  ],
  zmywarka: [
    'Nie myję już talerzy ręcznie, bo od soboty mamy w kuchni ___.',
    'zmywarkę | pralkę | lodówkę',
  ],
  piekarnik: [
    'Ciasto siedzi w ___ już godzinę, w stu osiemdziesięciu stopniach, i pachnie na całą klatkę.',
    'piekarniku | zlewie | koszyku',
  ],
  gniazdko: [
    'Telefon mi pada, a tu nie ma ani jednego wolnego ___, do którego dałoby się włożyć ładowarkę.',
    'gniazdka | krzesła | lustra',
  ],
  klamka: [
    'Nie mogę wyjść z łazienki, bo ___ została mi w ręce.',
    'klamka | wycieraczka | firanka',
  ],
  wieszak: [
    'Powieś marynarkę na ___, bo na oparciu krzesła się pogniecie.',
    'wieszaku | dywanie | parapecie',
  ],
  próg: [
    'Uważaj, przy drzwiach do kuchni jest wysoki ___, o który wszyscy się potykają.',
    'próg | sufit | dzwonek',
  ],
  ręcznik: [
    'Po prysznicu owinęłam mokre włosy ___ i odebrałam domofon.',
    'ręcznikiem | dywanem | materacem',
  ],
  łyżka: [
    'Barszczu nie zjesz widelcem, weź sobie z szuflady dużą ___.',
    'łyżkę | serwetkę | tarkę',
  ],
  widelec: ['Spaghetti nie nabieraj łyżką, tylko nawiń je na ___.', 'widelec | talerz | kubek'],
  szklanka: [
    'Upuściłam pustą ___ i teraz zbieram z podłogi kawałki szkła.',
    'szklankę | puszkę | torebkę',
  ],
  kubek: [
    'Gorącą herbatę nalej mi do grubego ___ z uchem, bo cienkie szkło parzy mnie w palce.',
    'kubka | talerza | koszyka',
  ],
  korkociąg: [
    'Butelka stoi, kieliszki są, tylko jak wyciągniemy korek? Zapomniałem ___.',
    'korkociągu | kubka | koca',
  ],
  otwieracz: [
    'Nasz ___ się złamał, więc puszkę z fasolą otwieram nożem i bardzo ostrożnie.',
    'otwieracz | czajnik | piekarnik',
  ],
  materac: [
    'Łóżko jest jeszcze dobre, ale ___ się zapadł i co rano bolą mnie plecy.',
    'materac | dywan | koc',
  ],
  prześcieradło: [
    'Zmieniam pościel: na materac idzie czyste ___, a na kołdrę świeża poszwa.',
    'prześcieradło | ubranie | mydło',
  ],
  zasłona: [
    'Latarnia świeci mi w nocy prosto w oczy. Muszę powiesić grube, ciemne ___.',
    'zasłony | obrazy | półki',
  ],
  firanka: [
    'Przez białą, cienką ___ w oknie i tak widać, co kto je na śniadanie.',
    'firankę | klamkę | ścianę',
  ],
  umywalka: [
    'W łazience zatkała się ___ i woda po myciu rąk nie chce spłynąć.',
    'umywalka | zmywarka | żarówka',
  ],
  wanna: [
    'Nalej ciepłej wody do ___, a ja przyniosę dziecku ręcznik i gumową kaczkę.',
    'wanny | pralki | lodówki',
  ],
  strych: [
    'Mieszkamy na ostatnim piętrze, a nad nami jest już tylko ___ i dach.',
    'strych | parter | garaż',
  ],
  taras: [
    'Z salonu wychodzimy prosto na drewniany ___, gdzie stoją leżaki i grill.',
    'taras | parapet | sufit',
  ],
};

export const signs: Record<string, Sign> = {
  mebel: 'mdi:desk',
  szuflada: 'mdi:file-cabinet',
  kanapa: 'mdi:sofa',
  poduszka: 'mdi:sofa-single',
  kołdra: 'fa:mattress-pillow',
  koc: 'mdi:bunk-bed',
  pościel: 'mdi:bed',
  dywan: 'mdi:rug',
  lustro: 'mdi:mirror-rectangle',
  parapet: 'mdi:window-open',
  podłoga: 'mdi:floor-plan',
  ściana: 'mdi:wall',
  dach: 'mdi:home-roof',
  sypialnia: 'mdi:bed-queen',
  pralka: 'mdi:washing-machine',
  zmywarka: 'mdi:dishwasher',
  piekarnik: 'mdi:toaster-oven',
  gniazdko: 'mdi:power-socket-eu',
  klamka: 'mdi:door-closed',
  wieszak: 'mdi:coat-rack',
  próg: 'mdi:stairs-up',
  ręcznik: 'mdi:hand-wash',
  łyżka: 'fa:spoon',
  widelec: 'fa:utensils',
  szklanka: 'fa:glass-water',
  kubek: 'fa:mug-hot',
  korkociąg: 'fa:wine-bottle',
  zasłona: 'mdi:roller-shade',
  firanka: 'mdi:blinds-open',
  umywalka: 'fa:sink',
  wanna: 'fa:bath',
  strych: 'mdi:home-floor-a',
  taras: 'fa:umbrella-beach',
};
