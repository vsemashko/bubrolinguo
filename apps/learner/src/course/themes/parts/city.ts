import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'przystanek',
    'остановка',
    'a bus or tram stop',
    'Pan Rudek siedzi na *przystanku*, choć nigdzie nie jedzie. Tam najlepiej się narzeka.'
  ),
  noun(
    'korek',
    'пробка',
    'a traffic jam',
    'Stoimy w *korku* tak długo, że znamy już imiona wszystkich psów dookoła.'
  ),
  noun(
    'skrzyżowanie',
    'перекрёсток',
    'a crossroads',
    'Na *skrzyżowaniu* Dzejson rusza ostatni, bo przepuszcza nawet gołębie.'
  ),
  noun(
    'chodnik',
    'тротуар',
    'a pavement',
    'Pan Rudek odśnieżył *chodnik* przed domem i teraz nikomu nie pozwala po nim chodzić.'
  ),
  noun(
    'przejście',
    'пешеходный переход',
    'a pedestrian crossing',
    'Na *przejściu* pies zatrzymał się na czerwonym, a profesor poszedł dalej.',
    { also: ['przejście dla pieszych', 'pasy'] }
  ),
  noun(
    'objazd',
    'объезд',
    'a diversion, a detour',
    'Przez *objazd* trafiliśmy do wsi, której nie ma na mapie, ale jest w niej świetny bar.'
  ),
  noun(
    'mandat',
    'штраф',
    'a fine',
    'Dostałem *mandat* za zbyt wolną jazdę. Policjant też nie mógł w to uwierzyć.',
    { also: ['grzywna'] }
  ),
  verb(
    'zaparkować',
    'припарковаться',
    'to park',
    'Dzejson *zaparkował* tak ciasno, że musiał wysiadać przez bagażnik.',
    { pair: 'parkować' }
  ),
  verb(
    'skręcić',
    'повернуть, свернуть',
    'to turn left or right',
    'Nawigacja kazała *skręcić* w lewo. Krowa na tej drodze była innego zdania.',
    { pair: 'skręcać' }
  ),
  verb(
    'wysiąść',
    'выйти из транспорта',
    'to get off',
    '*Wysiedliśmy* o jeden przystanek za wcześnie i odkryliśmy najlepszą cukiernię w mieście.',
    { pair: 'wysiadać' }
  ),
  noun(
    'rozkład jazdy',
    'расписание транспорта',
    'a timetable',
    'Według *rozkładu jazdy* autobus już tu jest. Tylko my go nie widzimy.',
    { like: ['grafik'] }
  ),
  noun(
    'wypadek',
    'авария, несчастный случай',
    'an accident',
    'Zderzyły się dwa wózki sklepowe. W *wypadku* ucierpiały tylko jajka.',
    { like: ['awaria'] }
  ),
  noun(
    'kierowca',
    'водитель',
    'a driver',
    '*Kierowca* poczekał na Bocianę, bo tak pięknie wołała za autobusem.'
  ),
  noun(
    'prawo jazdy',
    'водительские права',
    'a driving licence',
    'Profesor zdał na *prawo jazdy* za siódmym razem, kiedy egzaminator przeszedł na emeryturę.'
  ),
  other(
    'zatłoczony',
    'переполненный, многолюдный',
    'crowded',
    'W *zatłoczonym* tramwaju pan Rudek przez całą drogę trzymał czyjś tort.',
    { also: ['przepełniony'] }
  ),
  noun('most', 'мост', 'a bridge', 'Ten *most* budują tak długo, że rzeka zdążyła zmienić zdanie.'),
  noun(
    'dzielnica',
    'район города',
    'a district, a neighbourhood',
    'Nasza *dzielnica* jest tak cicha, że słychać, jak ktoś otwiera chipsy.'
  ),
  noun(
    'światła',
    'светофор',
    'traffic lights',
    'Na *światłach* przy naszym domu stoi się tak długo, że ludzie zdążą się zaprzyjaźnić.'
  ),
  noun(
    'pas',
    'полоса (дороги), ремень',
    'a lane, a seat belt',
    'Zapiąłem *pas*, zanim taksówkarz zaczął opowiadać, jak świetnie jeździ.',
    { like: ['pasek'] }
  ),
  noun(
    'zakręt',
    'изгиб дороги, поворот',
    'a bend',
    'Za trzecim *zakrętem* skończyła się nam mapa i zaczęła się improwizacja.'
  ),
  noun(
    'tłok',
    'давка, теснота',
    'a crush, crowding',
    'W tramwaju był taki *tłok*, że ktoś skasował mój bilet za mnie, i to dwa razy.',
    { also: ['ścisk'] }
  ),
  verb(
    'skasować',
    'прокомпостировать (билет)',
    'to punch or validate a ticket',
    '*Skasowałam* bilet tak porządnie, że nie widać ani daty, ani ceny.',
    { pair: 'kasować' }
  ),
  verb(
    'wsiąść',
    'сесть (в транспорт)',
    'to get on (a bus, train)',
    '*Wsiadłam* do autobusu z drzewkiem w doniczce i zajęliśmy dwa miejsca.',
    { pair: 'wsiadać' }
  ),
  verb(
    'dojechać',
    'доехать, добраться на транспорте',
    'to get to (by vehicle)',
    'Do pracy *dojeżdżam* godzinę, więc mam już za sobą całą bibliotekę w słuchawkach.',
    { pair: 'dojeżdżać' }
  ),
  verb(
    'wyprzedzić',
    'обогнать',
    'to overtake',
    '*Wyprzedziła* nas babcia na rowerze z siatką ziemniaków na kierownicy.',
    { pair: 'wyprzedzać' }
  ),
  verb(
    'zatrzymać się',
    'остановиться',
    'to stop',
    'Taksówka *zatrzymała się* dokładnie w kałuży, po mojej stronie.',
    { like: ['stanąć'], pair: 'zatrzymywać się' }
  ),
  verb(
    'hamować',
    'тормозить',
    'to brake',
    'Kierowca *zahamował* i wszyscy pasażerowie nagle się poznali.',
    { pair: 'zahamować' }
  ),
  verb(
    'zatankować',
    'заправиться (топливом)',
    'to fill up with fuel',
    '*Zatankowaliśmy* do pełna i od razu zrobiło nam się żal pieniędzy.',
    { pair: 'tankować' }
  ),
  noun(
    'opona',
    'шина, покрышка',
    'a tyre',
    'Zimowe *opony* leżą u nas na balkonie i udają stolik.'
  ),
  noun(
    'hulajnoga',
    'самокат',
    'a scooter',
    'Wypożyczyłam *hulajnogę* na minutę, a oddałam po godzinie, bo nie umiałam zakończyć jazdy.'
  ),
  noun(
    'stłuczka',
    'мелкая авария',
    'a minor crash, a bump',
    'Po *stłuczce* obaj kierowcy tak się przepraszali, że spóźnili się jeszcze bardziej.'
  ),
  noun(
    'prędkość',
    'скорость',
    'a speed',
    'Pan Rudek jeździ z taką *prędkością*, że wyprzedzają go biegacze, i to ci zmęczeni.'
  ),
  noun(
    'ratusz',
    'ратуша',
    'a town hall',
    'Umówiliśmy się pod *ratuszem* w samo południe, a punktualnie przyszły tylko gołębie.'
  ),
  noun(
    'ławka',
    'скамейка, лавочка',
    'a bench',
    'Na tej *ławce* miałam czytać tylko kwadrans, a słońce zdążyło zajść.'
  ),
  noun(
    'bagażnik',
    'багажник',
    'a car boot (trunk)',
    'W *bagażniku* wożę koc, łopatę i jeden but, którego pary nikt nie widział.'
  ),
  noun(
    'kasownik',
    'компостер в транспорте',
    'a ticket validator',
    'W tramwaju są cztery *kasowniki*. Trzy nie działają, a przy czwartym stoi cała wycieczka.'
  ),
  noun(
    'kanar',
    'контролёр в транспорте (разг.)',
    'a ticket inspector (informal)',
    '*Kanar* sprawdził wszystkim bilety, a potem zapytał, gdzie się wysiada na dworzec.',
    { also: ['kontroler', 'kontroler biletów'] }
  ),
  noun(
    'rondo',
    'круговое движение, кольцо (на дороге)',
    'a roundabout',
    'Nie zdążyłam zjechać z *ronda*, więc robimy już trzecie kółko. Dzieci są zachwycone.',
    { like: ['skrzyżowanie', 'pierścień', 'pierścionek'] }
  ),
  noun(
    'hamulec',
    'тормоз',
    'a brake',
    '*Hamulce* w moim rowerze słychać już na sąsiedniej ulicy, więc dzwonek nie jest mi potrzebny.',
    { like: ['hamować'] }
  ),
  noun(
    'kierownica',
    'руль',
    'a steering wheel, handlebars',
    'Za *kierownicą* siedzi mój brat, ale skręcamy tam, gdzie każe babcia z tyłu.'
  ),
  noun(
    'kask',
    'шлем (для езды), каска',
    'a helmet (for cycling, for work)',
    'Kupiłam *kask* pod kolor roweru, a potem rower pod kolor butów.'
  ),
  noun(
    'biletomat',
    'автомат по продаже билетов',
    'a ticket machine',
    '*Biletomat* nie przyjął ani monet, ani karty. Chciał chyba tylko porozmawiać.',
    { also: ['automat biletowy', 'automat z biletami'] }
  ),
  other(
    'ulgowy',
    'льготный (билет, тариф)',
    'reduced-price, concessionary',
    'Kasjerka od razu dała mi bilet *ulgowy*. Albo wyglądam bardzo młodo, albo bardzo staro.',
    { also: ['zniżkowy'] }
  ),
];

export const gaps: Record<string, Gap> = {
  przystanek: [
    'To jest ___ na żądanie. Jeśli nie pomachasz, autobus pojedzie dalej.',
    'przystanek | plecak | sufit',
  ],
  korek: [
    'Stoimy w ___ już godzinę, a nawigacja mówi: „Jesteś na najszybszej trasie”.',
    'korku | kwadransie | paragonie',
  ],
  skrzyżowanie: [
    'Na tym ___ zepsuły się światła i kierowcy machają do siebie: „Pan pierwszy!”.',
    'skrzyżowaniu | zaświadczeniu | zaproszeniu',
  ],
  chodnik: [
    'Nie jedź rowerem po ___, tu chodzą ludzie. Ścieżka rowerowa jest obok.',
    'chodniku | wniosku | grafiku',
  ],
  przejście: [
    'Nie przebiegaj przez ulicę, ___ dla pieszych jest dwadzieścia metrów dalej.',
    'przejście | lotnisko | wiadro',
  ],
  objazd: [
    'Główna droga jest zamknięta, więc jedziemy ___ przez trzy wsie i jedno podwórko.',
    'objazdem | czynszem | paragonem',
  ],
  mandat: [
    'Policjant wypisał mi ___ za rozmowę przez telefon. Dzwoniła mama z pytaniem, czy jadę ostrożnie.',
    'mandat | peron | katar',
  ],
  zaparkować: [
    'Gdzie mogę tu ___ samochód na godzinę? Wszędzie stoją rowery.',
    'zaparkować | podpisać | wypełnić',
  ],
  skręcić: [
    'Za apteką trzeba ___ w prawo, a potem iść prosto aż do dworca.',
    'skręcić | ściszyć | ostrzyc',
  ],
  wysiąść: [
    'Przepraszam, czy pan teraz ___? To mój przystanek, a pan stoi w drzwiach.',
    'wysiada | stygnie | zdrowieje',
  ],
  'rozkład jazdy': [
    'Sprawdź w ___, kiedy mamy ostatni autobus. Profesor zaczął opowiadać o ślimakach.',
    'rozkładzie jazdy | prawie jazdy | dowodzie osobistym',
  ],
  wypadek: [
    'Po ___ na autostradzie policja zamknęła jeden pas i wszyscy jadą bardzo wolno.',
    'wypadku | czynszu | paragonie',
  ],
  kierowca: [
    'Proszę nie rozmawiać z ___ w czasie jazdy. Zwłaszcza o tym, jak powinien jechać.',
    'kierowcą | receptą | przesiadką',
  ],
  'prawo jazdy': [
    'Żeby wypożyczyć samochód, trzeba mieć ___, a nie tylko okulary przeciwsłoneczne.',
    'prawo jazdy | rozkład jazdy | klatkę schodową',
  ],
  zatłoczony: [
    'Metro jest rano tak ___, że czytam gazetę sąsiada, nawet kiedy nie chcę.',
    'zatłoczone | umeblowane | kwaśne',
  ],
  most: [
    'Drugi brzeg Wisły widać stąd świetnie, ale najbliższy ___ jest dziesięć kilometrów dalej.',
    'most | czynsz | kaszel',
  ],
  dzielnica: [
    'Nasza ___ ma trzy szkoły, dwa parki i tramwaj, którym w pół godziny dojedziesz do centrum.',
    'dzielnica | kamienica | piwnica',
  ],
  światła: [
    'Na dużym skrzyżowaniu zepsuły się ___ i teraz policjant sam pokazuje, kto ma jechać.',
    'światła | okna | schody',
  ],
  pas: [
    'Z prawego można jechać tylko prosto, więc przed skrętem w lewo zmień ___.',
    'pas | olej | ton',
  ],
  zakręt: [
    'Tu jest ostry ___, więc zwolnij, bo nie widać, co jedzie z przeciwka.',
    'zakręt | parking | kiosk',
  ],
  tłok: [
    'Rano w autobusie jest taki ___, że nie mogę nawet wyjąć telefonu z kieszeni.',
    'tłok | spokój | porządek',
  ],
  skasować: [
    'Masz papierowy bilet? To ___ go zaraz po wejściu, bo kontroler nie uznaje tłumaczeń.',
    'skasuj | sprzedaj | wyrzuć',
  ],
  wsiąść: [
    'Profesor ___ do pociągu, który jechał w przeciwną stronę, i zauważył to dopiero nad morzem.',
    'wsiadł | zajrzał | zadzwonił',
  ],
  dojechać: [
    'Pieszo to prawie godzina, ale tramwajem można ___ na dworzec w dziesięć minut.',
    'dojechać | dojść | dopłynąć',
  ],
  wyprzedzić: [
    'Traktor przed nami wlecze się dwadzieścia na godzinę, ale droga jest wąska i kręta i nie da się go ___.',
    'wyprzedzić | zaparkować | zatankować',
  ],
  'zatrzymać się': [
    'Naciśnij guzik, jeśli chcesz wysiąść, bo ten autobus ___ się tu tylko na żądanie.',
    'zatrzymuje | śpieszy | gubi',
  ],
  hamować: [
    'Na mokrej jezdni auto staje wolniej, więc przed przejściem zacznij ___ wcześniej.',
    'hamować | przyspieszać | tankować',
  ],
  zatankować: [
    'Bak jest prawie pusty, więc musimy ___ auto na najbliższej stacji.',
    'zatankować | umyć | sprzedać',
  ],
  opona: [
    'Jadę do wulkanizatora, bo z lewej tylnej ___ ucieka powietrze.',
    'opony | szyby | lampy',
  ],
  hulajnoga: [
    'Na ___ elektrycznej stoi się na wąskiej desce i trzyma kierownicę, a siodełka nie ma.',
    'hulajnodze | deskorolce | drabinie',
  ],
  stłuczka: [
    'Na parkingu miałem małą ___: nikomu nic się nie stało, tylko oba auta mają rysy.',
    'stłuczkę | przerwę | przesiadkę',
  ],
  prędkość: [
    'Za przekroczenie ___ dostał mandat, choć twierdzi, że tylko trochę się spieszył.',
    'prędkości | cierpliwości | odległości',
  ],
  ratusz: [
    'Burmistrz ma gabinet w ___ na rynku, pod wieżą z wielkim zegarem.',
    'ratuszu | kinie | garażu',
  ],
  ławka: [
    'Bolały mnie nogi, więc usiadłam w parku na ___, oparłam się wygodnie i patrzyłam na kaczki.',
    'ławce | ścieżce | latarni',
  ],
  bagażnik: [
    'Walizki nie zmieściły się w ___, więc jedna jedzie z nami na tylnym siedzeniu.',
    'bagażniku | plecaku | piekarniku',
  ],
  kasownik: [
    'Masz już papierowy bilet? To włóż go od razu do ___, bo bez stempla jest nieważny.',
    'kasownika | plecaka | portfela',
  ],
  kanar: [
    'Szukaj biletu, i to szybko! Do tramwaju wszedł ___ i od drzwi wypisuje mandaty.',
    'kanar | turysta | listonosz',
  ],
  rondo: [
    'Na ___ samochody jeżdżą dookoła wysepki, więc jeśli przegapisz zjazd, zrób jeszcze jedno kółko.',
    'rondzie | moście | autostradzie',
  ],
  hamulec: [
    'Rower jedzie świetnie, tylko nie chce się zatrzymać. Trzeba naprawić ___.',
    'hamulec | bagażnik | dzwonek',
  ],
  kierownica: [
    'Kierowca powinien trzymać ___ obiema rękami, a nie jedną, jak na filmach.',
    'kierownicę | komórkę | mapę',
  ],
  kask: [
    'Na rower zakładam ___. Nową głowę trudno kupić, nawet w internecie.',
    'kask | plecak | szalik',
  ],
  biletomat: [
    'Kasa na dworcu jest już zamknięta, więc bilet kupimy w ___ na peronie.',
    'biletomacie | paczkomacie | bankomacie',
  ],
  ulgowy: [
    'Jadę sam i mam ważną legitymację studencką, więc poproszę bilet ___.',
    'ulgowy | normalny | grupowy',
  ],
};

export const signs: Record<string, Sign> = {
  przystanek: 'bus',
  korek: 'stop-circle',
  skrzyżowanie: 'move',
  chodnik: 'footsteps',
  przejście: 'reorder-four',
  objazd: 'arrow-redo',
  mandat: 'fa:file-invoice-dollar',
  zaparkować: 'car',
  skręcić: 'return-up-forward',
  wysiąść: 'exit',
  'rozkład jazdy': 'time',
  wypadek: 'warning',
  kierowca: 'speedometer',
  'prawo jazdy': 'car-sport',
  zatłoczony: 'contract',
  most: 'link',
  dzielnica: 'mdi:land-plots',
  światła: 'mdi:traffic-light',
  pas: 'mdi:highway',
  zakręt: 'mdi:subdirectory-arrow-right',
  tłok: 'mdi:human-capacity-increase',
  skasować: 'mdi:ticket-confirmation',
  wsiąść: 'mdi:bus-stop',
  dojechać: 'mdi:map-marker-path',
  wyprzedzić: 'mdi:car-sports',
  'zatrzymać się': 'mdi:octagon',
  hamować: 'mdi:car-brake-abs',
  zatankować: 'mdi:gas-station',
  opona: 'mdi:tire',
  hulajnoga: 'mdi:scooter',
  stłuczka: 'mdi:car-emergency',
  prędkość: 'mdi:speedometer',
  ratusz: 'mdi:town-hall',
  ławka: 'mdi:bench-back',
  bagażnik: 'mdi:car-back',
  kasownik: 'fa:ticket',
  kanar: 'fa:id-badge',
  rondo: 'fa:rotate',
  hamulec: 'mdi:car-brake-parking',
  kask: 'fa:helmet-safety',
  biletomat: 'mdi:atm',
};
