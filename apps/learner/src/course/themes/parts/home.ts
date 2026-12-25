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
};
