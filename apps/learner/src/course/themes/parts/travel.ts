import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'nocleg',
    'ночлег',
    'a place to stay the night',
    'Znaleźliśmy *nocleg* nad samym jeziorem. Dokładniej mówiąc, w łódce.'
  ),
  verb(
    'zarezerwować',
    'забронировать',
    'to book',
    '*Zarezerwowałam* pokój z widokiem na morze. Widać je z dachu.',
    { pair: 'rezerwować' }
  ),
  noun(
    'bagaż',
    'багаж',
    'luggage',
    'Mój *bagaż* poleciał do Lizbony, a ja wylądowałem w Gdańsku.',
    { like: ['walizka'] }
  ),
  noun(
    'lotnisko',
    'аэропорт',
    'an airport',
    'Na *lotnisko* przyjechaliśmy pięć godzin przed odlotem, bo profesor lubi mieć zapas.'
  ),
  noun(
    'peron',
    'платформа',
    'a platform',
    'Pociąg odjeżdża z *peronu* drugiego, a my stoimy na piątym.'
  ),
  noun(
    'przesiadka',
    'пересадка',
    'a change of trains or buses',
    'Na *przesiadkę* mamy sześć minut i trzy walizki.'
  ),
  noun(
    'wycieczka',
    'экскурсия, поездка',
    'a trip',
    'Szkolna *wycieczka* zgubiła się w muzeum i znalazła w bufecie.'
  ),
  noun(
    'przewodnik',
    'путеводитель, экскурсовод',
    'a guide, a guidebook',
    'Według *przewodnika* zamek jest za rogiem. Tylko że przewodnik ma czterdzieści lat.'
  ),
  verb(
    'zwiedzać',
    'осматривать город, музей',
    'to go sightseeing',
    'Dzejson *zwiedza* zamek i mówi tylko: „Kto tak krzywo położył te cegły?”.',
    { pair: 'zwiedzić' }
  ),
  noun(
    'pamiątka',
    'сувенир',
    'a souvenir',
    'Z każdej podróży Szarlotka przywozi *pamiątkę*, najczęściej kamień.'
  ),
  verb(
    'spakować się',
    'собрать вещи',
    'to pack',
    'Teodor *spakował się* w lutym. Wyjeżdża w sierpniu.',
    { pair: 'pakować się' }
  ),
  verb(
    'zgubić się',
    'заблудиться, потеряться',
    'to get lost',
    'Nie *zgubiliśmy się*, tylko zwiedzamy las, którego nie ma na mapie.',
    { also: ['zabłądzić'], pair: 'gubić się' }
  ),
  noun(
    'plecak',
    'рюкзак',
    'a backpack',
    'Dzejson niesie cztery *plecaki* i pana Rudka, któremu bardzo się to podoba.'
  ),
  noun(
    'namiot',
    'палатка',
    'a tent',
    'Rozbiliśmy *namiot* po ciemku, a rano okazało się, że na rondzie.'
  ),
  verb(
    'wypożyczyć',
    'взять напрокат',
    'to rent for a while',
    'Nad morzem *wypożyczyliśmy* rower na cztery osoby. Pedałuje tylko Dzejson.',
    { like: ['wynajmować', 'pożyczyć'], pair: 'wypożyczać' }
  ),
  noun(
    'granica',
    'граница',
    'a border',
    'Przekroczyliśmy *granicę* trzy razy, bo profesor szukał toalety.'
  ),
  noun(
    'wyspa',
    'остров',
    'an island',
    'Na tej *wyspie* nie ma internetu, więc turyści pierwszy raz zobaczyli morze.'
  ),
  noun(
    'szlak',
    'туристическая тропа, маршрут',
    'a hiking trail',
    '*Szlak* zaczyna się za hotelem, a dla pana Rudka od razu się kończy.'
  ),
  noun('wiza', 'виза', 'a visa', 'Na *wizę* czekałam tak długo, że zdążyłam nauczyć się języka.'),
  noun(
    'odprawa',
    'регистрация на рейс',
    'a check-in (for a flight)',
    '*Odprawa* trwała pięć minut, a szukanie paszportu w plecaku kwadrans.'
  ),
  noun(
    'pokład',
    'борт (самолёта, корабля)',
    'a deck, board (of a plane or ship)',
    'Stewardesa powitała nas na *pokładzie* i od razu zabrała mi plecak spod nóg.'
  ),
  verb(
    'lądować',
    'приземляться',
    'to land',
    'Zawsze *lądujemy* w Warszawie akurat wtedy, kiedy zaczyna padać.',
    { pair: 'wylądować' }
  ),
  noun(
    'prom',
    'паром',
    'a ferry',
    '*Prom* się spóźniał, więc zjedliśmy wszystkie kanapki jeszcze na brzegu.'
  ),
  noun(
    'wybrzeże',
    'побережье',
    'a coast',
    'Na *wybrzeżu* wiało tak, że ręcznik opalał się sam, pięćdziesiąt metrów dalej.'
  ),
  noun(
    'schronisko',
    'турбаза в горах, приют',
    'a mountain hostel, a shelter',
    'Do *schroniska* doszliśmy po ciemku, ale naleśniki jeszcze były.'
  ),
  noun(
    'śpiwór',
    'спальный мешок',
    'a sleeping bag',
    'Mój *śpiwór* ma wytrzymać do minus dziesięciu, a ja tylko do plus piętnastu.'
  ),
  noun(
    'zabytek',
    'памятник старины',
    'a historic monument, a sight',
    'Ten dworzec to *zabytek*, a rozkład jazdy w gablocie chyba też.'
  ),
  noun(
    'zamek',
    'замок (крепость)',
    'a castle',
    'Zwiedzaliśmy *zamek* w filcowych kapciach i każdy ślizgał się jak na lodzie.'
  ),
  noun(
    'dolina',
    'долина',
    'a valley',
    'W *dolinie* już pachniało wiosną, a na górze lepiliśmy bałwana.'
  ),
  noun(
    'szczyt',
    'вершина, пик',
    'a summit, a peak',
    'Na *szczycie* była kolejka do zdjęcia, dłuższa niż w urzędzie.'
  ),
  noun(
    'wodospad',
    'водопад',
    'a waterfall',
    'Szliśmy do *wodospadu* trzy godziny, a on akurat prawie wysechł.'
  ),
  noun(
    'atrakcja',
    'развлечение, изюминка поездки',
    'an attraction, a highlight',
    'Główną *atrakcją* wsi jest koza, która umie otwierać furtkę.',
    { like: ['rozrywka'] }
  ),
  verb(
    'opalać się',
    'загорать',
    'to sunbathe, to get a tan',
    '*Opaliłam się* w okularach i teraz wyglądam jak panda na odwrót.',
    { pair: 'opalić się' }
  ),
  noun(
    'przygoda',
    'приключение',
    'an adventure',
    'Miał być zwykły spacer po lesie, a wyszła *przygoda* z mapą do góry nogami.'
  ),
  noun(
    'trasa',
    'маршрут',
    'a route',
    'Dzejson wybrał *trasę* „dla początkujących”, która szła pionowo w górę.',
    { like: ['szlak'] }
  ),
  noun(
    'przedział',
    'купе',
    'a train compartment',
    'W *przedziale* pachniało mandarynkami i cudzymi kanapkami z jajkiem.'
  ),
  noun(
    'autostop',
    'автостоп',
    'hitchhiking',
    '*Autostop* jest tani: płaci się tylko słuchaniem, jak kierowca śpiewa.'
  ),
  noun(
    'odlot',
    'вылет (самолёта)',
    'a departure (of a plane)',
    'Do *odlotu* zostały cztery godziny, więc tata mówi, że już prawie nie mamy czasu.',
    { also: ['wylot'], like: ['start', 'lot', 'wyjazd', 'odejście'] }
  ),
  noun(
    'przylot',
    'прилёт (самолёта)',
    'an arrival (of a plane)',
    'Czekam z kwiatami w hali *przylotów*, a mama wyszła innym wyjściem i stoi za mną.',
    { like: ['przybycie'] }
  ),
  noun(
    'pensjonat',
    'пансионат, гостевой дом',
    'a guest house',
    'W *pensjonacie* miał być widok na morze. Jest, na obrazie nad łóżkiem.',
    { like: ['hotel', 'schronisko'] }
  ),
  noun(
    'recepcja',
    'ресепшен, стойка администратора',
    'a reception desk, a front desk',
    'W *recepcji* stoi miska z cukierkami, więc dzieci już czwarty raz zgubiły klucz.',
    { like: ['rejestracja'] }
  ),
  verb(
    'zameldować się',
    'заселиться (в отель); прописаться',
    'to check in (at a hotel); to register',
    '*Zameldowałam się* w hotelu, otworzyłam walizkę i znalazłam w niej cudze garnitury.',
    { like: ['wprowadzić się', 'księga', 'rejestr'], pair: 'meldować się' }
  ),
  verb(
    'wymeldować się',
    'выехать из отеля; выписаться',
    'to check out (of a hotel)',
    '*Wymeldowaliśmy się* o dziesiątej, a o jedenastej wróciliśmy po kurtkę, ładowarkę i wujka.',
    { like: ['wyprowadzać się', 'wyjechać'] }
  ),
];

export const gaps: Record<string, Gap> = {
  nocleg: ['Ostatni pociąg uciekł, więc szukamy ___ na jedną noc.', 'noclegu | kataru | paragonu'],
  zarezerwować: [
    'Szefie, ___ stolik na ósmą, ale oni dalej nie wiedzą, że przyjdzie trzydzieści osób.',
    'zarezerwowałam | przymierzyłam | wypełniłam',
  ],
  bagaż: [
    'Moja walizka się nie zmieściła, więc musiałem dopłacić za dodatkowy ___.',
    'bagaż | objaw | kaszel',
  ],
  lotnisko: [
    'Taksówka na ___ kosztowała więcej niż sam lot.',
    'lotnisko | zaświadczenie | zwolnienie',
  ],
  peron: ['Nasz pociąg stoi już na ___ trzecim. Biegiem!', 'peronie | bagażu | paragonie'],
  przesiadka: [
    'Jedziemy z ___ w Kutnie. Mamy tam trzy godziny, czyli dwa obiady.',
    'przesiadką | receptą | podwyżką',
  ],
  wycieczka: [
    'W sobotę jedziemy na ___ w góry. Pan Rudek zabiera poduszkę.',
    'wycieczkę | receptę | reklamację',
  ],
  przewodnik: [
    'Nasz ___ mówił tak ciekawie, że cała grupa zapomniała obejrzeć zamek.',
    'przewodnik | bagaż | katar',
  ],
  zwiedzać: [
    'Nie lubię ___ muzeów w kapciach, zwłaszcza w cudzych.',
    'zwiedzać | przeziębiać | zatrudniać',
  ],
  pamiątka: [
    'Kupiłam ci ___ z Zakopanego: ciupagę z napisem „Gdańsk”.',
    'pamiątkę | gwarancję | podwyżkę',
  ],
  'spakować się': [
    'Na dwa tygodnie ___ się do jednego małego plecaka. Po drodze kupiłam walizkę.',
    'spakowałam | przeziębiłam | obraziłam',
  ],
  'zgubić się': [
    'W tym centrum handlowym łatwo się ___. Szukałam wyjścia, a znalazłam trzecią parę butów.',
    'zgubić | podpisać | wypełnić',
  ],
  plecak: [
    'W góry weź ___, a nie walizkę na kółkach. Kozice będą się śmiać.',
    'plecak | peron | czynsz',
  ],
  namiot: [
    'W hotelu nie było miejsc, więc spaliśmy w ___ nad rzeką. Obudziły nas kaczki.',
    'namiocie | paragonie | odkurzaczu',
  ],
  wypożyczyć: [
    'Nie kupuj nart na jeden weekend, tylko je ___. W piwnicy stoją już cztery pary.',
    'wypożycz | wypełnij | podlej',
  ],
  granica: [
    'Na ___ sprawdzali nam paszporty, a babcia częstowała wszystkich pierogami.',
    'granicy | kołysance | recepcie',
  ],
  wyspa: [
    'Na ___ można dopłynąć tylko promem, więc listonosz bywa tu raz w miesiącu.',
    'wyspę | receptę | umowę',
  ],
  szlak: [
    'Żółtym ___ wejdziemy na szczyt w dwie godziny. Z profesorem w pięć, bo zbiera liście.',
    'szlakiem | katarem | paragonem',
  ],
  wiza: [
    'Bez ___ nie wpuszczą cię do tego kraju, więc najpierw idź do konsulatu, a dopiero potem kup bilet.',
    'wizy | walizki | recepty',
  ],
  odprawa: [
    'Na lotnisku ___ bagażowa kończy się czterdzieści minut przed odlotem, więc walizkę oddaj wcześniej.',
    'odprawa | przesiadka | wycieczka',
  ],
  pokład: [
    'Kiedy wszyscy weszli na ___ samolotu, kapitan przywitał się i poprosił o zapięcie pasów.',
    'pokład | peron | chodnik',
  ],
  lądować: [
    'Nasz samolot schodzi coraz niżej nad Gdańskiem: za dziesięć minut będziemy ___.',
    'lądować | nocować | pływać',
  ],
  prom: [
    'Z Gdyni do Szwecji popłyniemy ___: samochód wjedzie na dolny pokład, a my pójdziemy spać do kajuty.',
    'promem | pociągiem | tramwajem',
  ],
  wybrzeże: [
    'Zwykle chodzimy po górach, ale w tym roku jedziemy na ___, bo dzieci chcą morza i piasku.',
    'wybrzeże | lotnisko | przedmieście',
  ],
  schronisko: [
    'Po całym dniu w górach zanocowaliśmy w ___, gdzie dali nam gorącą zupę i łóżko piętrowe.',
    'schronisku | kiosku | ratuszu',
  ],
  śpiwór: [
    'W namiocie było tak zimno, że wlazłam do ___ w kurtce i zasunęłam zamek pod samą brodę.',
    'śpiwora | plecaka | jeziora',
  ],
  zabytek: [
    'Ten kościół ma siedemset lat i jest ___, więc bez zgody urzędu nie wolno tu wymienić nawet okna.',
    'zabytkiem | przystankiem | blokiem',
  ],
  zamek: [
    'Na wzgórzu stoi stary ___ z wieżą i fosą. Kiedyś mieszkał w nim książę, dziś mieszkają gołębie.',
    'zamek | most | namiot',
  ],
  dolina: [
    'Schodziliśmy ze szczytu coraz niżej, aż w ___ między górami zobaczyliśmy wieś i rzekę.',
    'dolinie | jaskini | piwnicy',
  ],
  szczyt: [
    'Jeszcze sto metrów pod górę i jesteśmy na ___! Wyżej już się nie da, chyba że po drabinie.',
    'szczycie | parterze | dworcu',
  ],
  wodospad: [
    'Już z daleka słyszeliśmy ___: woda spadała z wysokiej skały prosto do rzeki.',
    'wodospad | pociąg | dzwon',
  ],
  atrakcja: [
    'Największą ___ wycieczki był nocny rejs po Odrze. Dzieci mówią o nim do dziś.',
    'atrakcją | przesiadką | reklamacją',
  ],
  'opalać się': [
    'Leżała cały dzień na plaży i ___ się bez kremu, więc teraz jest czerwona jak pomidor.',
    'opalała | chowała | ubierała',
  ],
  przygoda: [
    'Plan był spokojny, ale uciekł nam ostatni autobus, zapadła noc i zaczęła się prawdziwa ___.',
    'przygoda | promocja | pamiątka',
  ],
  trasa: [
    'Wybraliśmy dłuższą ___ nad jeziorem, bo krótsza prowadzi przez błoto po kolana.',
    'trasę | przerwę | drzemkę',
  ],
  przedział: [
    'W naszym ___ było sześć miejsc i siedem osób, więc jedna stała w korytarzu wagonu.',
    'przedziale | peronie | namiocie',
  ],
  autostop: [
    'Nie mieliśmy pieniędzy na bilet, więc wracaliśmy ___: staliśmy przy drodze z kartką „Kraków”.',
    'autostopem | promem | samolotem',
  ],
  odlot: [
    'Bądź na lotnisku dwie godziny przed ___, bo czeka nas jeszcze odprawa i kontrola bagażu.',
    'odlotem | przylotem | lądowaniem',
  ],
  przylot: [
    'Samolot z ciocią jest jeszcze w powietrzu, a my już od godziny czekamy na jego ___.',
    'przylot | odlot | remont',
  ],
  pensjonat: [
    'Ciotka ma w górach osiem pokoi dla turystów i sama gotuje im obiady. Prowadzi mały ___.',
    'pensjonat | sklep | parking',
  ],
  recepcja: [
    'W tym hotelu klucz do pokoju odbiera się w ___. Tam też płaci się za nocleg.',
    'recepcji | sypialni | windzie',
  ],
  'zameldować się': [
    'Właśnie ___ się w hotelu, więc mam już klucz do pokoju i idę na plażę.',
    'zameldowałam | wymeldowałam | zgubiłam',
  ],
  'wymeldować się': [
    'Do jedenastej trzeba się ___ i oddać klucz, bo w południe w naszym pokoju będą już nowi goście.',
    'wymeldować | zameldować | zadomowić',
  ],
};

export const signs: Record<string, Sign> = {
  nocleg: 'moon',
  zarezerwować: 'calendar',
  bagaż: 'bag-handle',
  lotnisko: 'airplane',
  peron: 'train',
  przesiadka: 'swap-horizontal',
  wycieczka: 'walk',
  przewodnik: 'map',
  zwiedzać: 'camera',
  pamiątka: 'gift',
  'spakować się': 'file-tray-full',
  'zgubić się': 'compass',
  plecak: 'bag',
  namiot: 'mdi:tent',
  wypożyczyć: 'bicycle',
  granica: 'globe',
  wyspa: 'mdi:island',
  szlak: 'location',
  wiza: 'mdi:passport-biometric',
  odprawa: 'mdi:airport',
  pokład: 'mdi:ship-wheel',
  lądować: 'mdi:airplane-landing',
  prom: 'mdi:ferry',
  wybrzeże: 'mdi:beach',
  schronisko: 'mdi:cabin-a-frame',
  śpiwór: 'mdi:bed-empty',
  zabytek: 'mdi:pillar',
  zamek: 'mdi:chess-rook',
  dolina: 'mdi:terrain',
  szczyt: 'mdi:summit',
  wodospad: 'mdi:waterfall',
  atrakcja: 'mdi:ferris-wheel',
  'opalać się': 'mdi:weather-sunny',
  przygoda: 'mdi:sail-boat',
  trasa: 'mdi:routes',
  przedział: 'mdi:train-car-passenger',
  autostop: 'mdi:car',
  odlot: 'fa:plane-departure',
  przylot: 'fa:plane-arrival',
  pensjonat: 'mdi:home-heart',
  recepcja: 'fa:bell-concierge',
  'zameldować się': 'mdi:login-variant',
  'wymeldować się': 'mdi:logout-variant',
};
