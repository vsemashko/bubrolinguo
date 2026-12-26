import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'wąż',
    'змея; шланг',
    'a snake, a hose',
    'Ogrodowy *wąż* znowu zwinął się w węzeł, którego nie zna żaden żeglarz.'
  ),
  noun(
    'euro',
    'евро',
    'a euro',
    'Na lotnisku ta kanapka kosztuje dziewięć *euro*, więc jem ją bardzo powoli.'
  ),
  noun(
    'niewolnik',
    'раб, невольник',
    'a slave',
    'Film opowiada o *niewolniku*, który po latach odzyskał wolność.'
  ),
  noun(
    'tabletka',
    'таблетка',
    'a tablet, a pill',
    'Lekarz kazał brać jedną *tabletkę* rano, po śniadaniu.',
    { like: ['lek', 'lekarstwo'] }
  ),
  noun(
    'zastępca',
    'заместитель',
    'a deputy',
    'Dyrektor jest na urlopie, więc dzisiaj podpisuje *zastępca*.'
  ),
  noun(
    'marynarka',
    'пиджак',
    'a jacket, a blazer',
    'Na rozmowę założyłem *marynarkę*, a w domu zostały spodnie od garnituru.'
  ),
  noun(
    'tempo',
    'темп, скорость',
    'a pace, a tempo',
    'W takim *tempie* skończymy to malowanie przed sylwestrem, tylko którym?',
    { like: ['prędkość'] }
  ),
  verb(
    'przyłączyć się',
    'присоединиться',
    'to join, to join in',
    'Gramy w planszówkę, *przyłącz się*, brakuje nam czwartego.',
    { also: ['dołączyć'], like: ['połączyć'] }
  ),
  other(
    'fantastyczny',
    'фантастический, потрясающий',
    'fantastic, terrific',
    'Masz *fantastyczny* pomysł, tylko kto to będzie potem sprzątał?',
    { also: ['świetny', 'wspaniały'], like: ['doskonały', 'niezwykły', 'cudowny', 'super'] }
  ),
  other(
    'pełno',
    'полно, очень много',
    'plenty, full of',
    'W mojej torbie jest *pełno* paragonów i ani jednego długopisu.',
    { like: ['mnóstwo', 'wiele', 'dużo'] }
  ),
  noun(
    'napięcie',
    'напряжение, напряжённость',
    'tension, voltage',
    'Na egzaminie było takie *napięcie*, że nawet długopis przestał pisać.',
    { like: ['stres', 'niepokój'] }
  ),
  noun(
    'bateria',
    'батарейка, аккумулятор',
    'a battery',
    'W pilocie padła *bateria*, więc ktoś musi wstać. Wszyscy udają, że śpią.'
  ),
  other(
    'psychiczny',
    'психический, душевный',
    'mental, psychological',
    'Po tym remoncie potrzebuję urlopu dla zdrowia *psychicznego*.'
  ),
  verb(
    'nabrać',
    'набрать; обмануть, разыграть',
    'to take up, to fool',
    'Nie dam się *nabrać* na tę zniżkę, która jest tylko na plakacie.',
    { also: ['nabierać'], like: ['oszukać'], pair: 'nabierać' }
  ),
  noun(
    'krowa',
    'корова',
    'a cow',
    '*Krowa* stanęła na środku drogi i najwyraźniej nigdzie się nie wybiera.'
  ),
  noun(
    'rozum',
    'разум, ум',
    'reason, sense',
    'Serce mówi: kup te buty, a *rozum* mówi: masz już cztery pary.',
    {
      like: [
        'mózg',
        'umysł',
        'powód',
        'przyczyna',
        'argument',
        'poczuć',
        'sens',
        'poczucie',
        'wyczuwać',
      ],
    }
  ),
  verb(
    'oprzeć',
    'прислонить, опереть',
    'to lean, to rest',
    '*Oprzyj* drabinę o ścianę, a nie o mnie.',
    { also: ['opierać'], like: ['odpocząć', 'reszta'], pair: 'opierać' }
  ),
  verb(
    'płonąć',
    'гореть, пылать',
    'to burn, to blaze',
    'W kominku *płonie* ogień, a kot leży i niczego więcej nie potrzebuje.',
    { also: ['spłonąć'], like: ['przypalić', 'palić', 'spalić', 'pożar'], pair: 'spłonąć' }
  ),
  other(
    'samochodowy',
    'автомобильный',
    'car, automotive',
    'Na parkingu słychać alarm *samochodowy* i nikt nie przyznaje się do auta.',
    { like: ['samochód', 'auto', 'wóz'] }
  ),
  noun(
    'stres',
    'стресс',
    'stress',
    'Przed egzaminem mam taki *stres*, że prasuję nawet skarpetki.',
    { like: ['napięcie', 'niepokój', 'podkreślić'] }
  ),
  verb(
    'ogarnąć',
    'разобраться, управиться',
    'to sort out, to get a grip on',
    'Daj mi godzinę, *ogarnę* kuchnię i będziemy mogli udawać, że zawsze tak wygląda.',
    { like: ['opanować', 'poradzić sobie'] }
  ),
  noun(
    'konstytucja',
    'конституция',
    'a constitution',
    'Profesor cytuje *konstytucję* z pamięci, a swojego numeru telefonu nie zna.'
  ),
  noun(
    'romans',
    'роман (любовный); интрижка',
    'a love affair, a romance',
    'O ich *romansie* wiedziało całe biuro, zanim oni sami się dowiedzieli.',
    { like: ['związek', 'miłość', 'powieść'] }
  ),
  noun('masło', 'сливочное масло', 'butter', '*Masło* jest twarde jak cegła, chleb już się boi.'),
  verb(
    'wyznaczyć',
    'назначить, наметить',
    'to set, to appoint',
    'Szefowa *wyznaczyła* termin na piątek, czyli na wczoraj.',
    { like: ['ustalić', 'zadać', 'zajść', 'zestaw'] }
  ),
  noun(
    'protest',
    'протест, возражение',
    'a protest',
    'Mój *protest* przeciwko porannym zebraniom przyjęto z uśmiechem i odrzucono.',
    { like: ['skarga', 'sprzeciw'] }
  ),
  noun(
    'znajomość',
    'знакомство; знание (языка)',
    'an acquaintance, knowledge',
    '*Znajomość* z sąsiadką zaczęła się od pożyczonej soli, a skończyła na wspólnej działce.',
    { like: ['poznanie', 'wiedza', 'znajomy'] }
  ),
  other(
    'widoczny',
    'видный, заметный',
    'visible, noticeable',
    'Plama na koszuli jest *widoczna* z drugiego końca sali, zwłaszcza dla szefa.'
  ),
  noun(
    'płaca',
    'заработная плата, оплата труда',
    'pay, wages',
    '*Płaca* za tę pracę jest uczciwa, tylko przychodzi z opóźnieniem.',
    { like: ['pensja', 'wypłata', 'płacić'] }
  ),
  noun(
    'runda',
    'раунд, круг',
    'a round, a lap',
    '„Jeszcze jedna *runda* i idziemy spać” – słyszę to od dwudziestej.',
    { like: ['koło', 'krąg'] }
  ),
  noun(
    'mistrzostwa',
    'чемпионат, первенство',
    'a championship',
    '*Mistrzostwa* świata oglądam z kanapy, bo tam jest mój najlepszy wynik.',
    { like: ['turniej', 'zawody'] }
  ),
  verb(
    'odgrywać',
    'играть (роль)',
    'to play (a role)',
    'W tym domu pies *odgrywa* rolę budzika i nie ma wolnych sobót.',
    { also: ['odegrać'], like: ['grać', 'bawić się', 'zabawa'], pair: 'odegrać' }
  ),
  noun(
    'wojownik',
    'воин, боец',
    'a warrior, a fighter',
    'Mały *wojownik* w papierowym hełmie dzielnie atakuje odkurzacz.',
    { like: ['żołnierz'] }
  ),
  other(
    'przystojny',
    'красивый (о мужчине)',
    'handsome, good-looking',
    'Nowy sąsiad jest tak *przystojny*, że nagle cała klatka wynosi śmieci częściej.',
    { like: ['ładny', 'piękny', 'atrakcyjny'] }
  ),
  noun(
    'rakieta',
    'ракета; теннисная ракетка',
    'a rocket, a racket',
    'Mam nową *rakietę* tenisową i ten sam stary bekhend.'
  ),
  noun(
    'obrazek',
    'картинка, рисунок в книжке',
    'a little picture',
    'W instrukcji nie ma ani słowa, jest tylko *obrazek* z uśmiechniętą śrubką.',
    { like: ['obraz', 'rysunek'] }
  ),
  other(
    'brzydki',
    'некрасивый, уродливый',
    'ugly, nasty',
    'Ten sweter jest tak *brzydki*, że aż go polubiłam.',
    { like: ['okropny', 'obrzydliwy'] }
  ),
  noun(
    'płuco',
    'лёгкое (орган)',
    'a lung',
    'Po schodach na czwarte piętro moje *płuca* składają wypowiedzenie.'
  ),
  noun(
    'lodówka',
    'холодильник',
    'a fridge',
    'Otwieram *lodówkę* co godzinę w nadziei, że coś się w niej urodziło.'
  ),
  noun('lew', 'лев', 'a lion', 'W zoo *lew* spał cały dzień i wyglądał jak pan Rudek po obiedzie.'),
  noun(
    'sekretarz',
    'секретарь',
    'a secretary',
    '*Sekretarz* komisji zapisał wszystko, nawet to, że pan przewodniczący ziewnął.'
  ),
  verb(
    'umożliwić',
    'дать возможность, позволить',
    'to enable, to make possible',
    'Nowa winda *umożliwi* mi większe zakupy. Portfel wolał schody.',
    { also: ['umożliwiać'], like: ['pozwolić'], pair: 'umożliwiać' }
  ),
  noun(
    'skrót',
    'сокращение; короткий путь',
    'an abbreviation, a shortcut',
    'Znam świetny *skrót* przez park, który jest dłuższy tylko o pół godziny.'
  ),
  noun(
    'osobowość',
    'личность, характер',
    'a personality',
    'Nasz kot ma silną *osobowość* i własne zdanie o kanapie.',
    { like: ['charakter', 'tożsamość', 'jednostka'] }
  ),
  noun(
    'rysunek',
    'рисунок, чертёж',
    'a drawing',
    'Mój *rysunek* psa wygląda jak stół, więc podpisałem „stół”.',
    { like: ['obrazek', 'obraz'] }
  ),
  noun(
    'kopalnia',
    'шахта, рудник; кладезь',
    'a mine',
    'Babcia to *kopalnia* przepisów i plotek z całej kamienicy.',
    { like: ['mój', 'mina'] }
  ),
  noun(
    'skała',
    'скала, горная порода',
    'a rock',
    'Pan Rudek jest twardy jak *skała*, dopóki ktoś nie przyniesie sernika.',
    { like: ['kamień', 'góra'] }
  ),
  noun(
    'lunch',
    'ланч, обед на работе',
    'a lunch',
    '*Lunch* jem przy biurku, a wczorajsze okruchy dotrzymują mi towarzystwa.',
    { like: ['obiad', 'posiłek'] }
  ),
  noun(
    'uszkodzenie',
    'повреждение, поломка',
    'damage',
    'Kurier twierdzi, że to nie *uszkodzenie*, tylko nowy kształt paczki.',
    { like: ['usterka', 'strata', 'awaria', 'uraz', 'szkoda', 'uszkodzić'] }
  ),
  other(
    'chemiczny',
    'химический',
    'chemical',
    'Ten płyn ma tak *chemiczny* zapach, że brud sam ucieka.'
  ),
  noun(
    'rozpoczęcie',
    'начало, открытие (действие)',
    'the start, the opening',
    'Na *rozpoczęcie* roku szkolnego przyszli wszyscy, oprócz dyrektora.',
    { like: ['początek', 'otwarcie', 'odkrycie', 'zaczynać', 'zacząć', 'startować'] }
  ),
  verb(
    'zorientować się',
    'сообразить, понять; сориентироваться',
    'to realise, to get one’s bearings',
    '*Zorientowałem się*, że mam koszulę na lewą stronę, dopiero po prezentacji.',
    { also: ['orientować się'], like: ['zauważyć', 'domyślić się'], pair: 'orientować się' }
  ),
  other(
    'negatywny',
    'отрицательный, негативный',
    'negative',
    'Bank dał mi *negatywną* odpowiedź, ale za to bardzo uprzejmą.',
    { like: ['zły'] }
  ),
  other(
    'romantyczny',
    'романтический, романтичный',
    'romantic',
    'Zrobiłem *romantyczną* kolację przy świecach, bo wysiadł prąd.'
  ),
  noun(
    'zabezpieczenie',
    'защита; предохранитель, залог',
    'protection, security',
    'Jedyne *zabezpieczenie* mojego ciasta to kartka „nie ruszać”. Nie działa.',
    { like: ['bezpieczeństwo', 'ubezpieczenie', 'ochrona', 'kaucja', 'bezpiecznik', 'obrona'] }
  ),
  other(
    'szósty',
    'шестой',
    'sixth',
    'Mieszkam na *szóstym* piętrze bez windy, czyli mam darmową siłownię.'
  ),
  noun(
    'majątek',
    'состояние, имущество',
    'a fortune, property',
    'Ten kran kosztował *majątek* i kapie z klasą.',
    { like: ['spadek', 'dochód', 'własność', 'stan', 'nieruchomość'] }
  ),
  other(
    'ciągły',
    'постоянный, непрерывный',
    'constant, continuous',
    'Mam dość *ciągłych* telefonów w sprawie paneli słonecznych. Mieszkam w piwnicy.',
    { like: ['ciągle', 'trwały', 'stały', 'wieczny'] }
  ),
  noun(
    'biurko',
    'письменный стол',
    'a desk',
    'Na moim *biurku* jest porządek, tylko trzeba go znaleźć.'
  ),
  other(
    'obrzydliwy',
    'отвратительный, мерзкий',
    'disgusting',
    'Ten syrop jest tak *obrzydliwy*, że chyba już zdrowieję ze strachu.',
    { like: ['okropny', 'brzydki'] }
  ),
  noun(
    'pierścień',
    'кольцо (крупное), перстень',
    'a ring',
    'Profesor ma *pierścień* z dużym kamieniem i nikt nie wie, po kim.',
    { like: ['dzwonić', 'krąg'] }
  ),
  other(
    'ślepy',
    'слепой; тупиковый',
    'blind',
    'Wjechaliśmy w *ślepą* uliczkę i nawigacja udaje, że nic nie mówiła.',
    { like: ['głuchy'] }
  ),
  other(
    'nagi',
    'голый, обнажённый',
    'naked, bare',
    '*Naga* żarówka w przedpokoju miała być na tydzień. Na święta dostała kokardę.',
    { like: ['pusty'] }
  ),
  other(
    'życiowy',
    'жизненный, житейский',
    'life, practical in life',
    '„To moja *życiowa* szansa” – mówi Dzejson o konkursie na najlepszą grzywkę.',
    { like: ['życie'] }
  ),
  other(
    'operacyjny',
    'операционный; оперативный',
    'operating, operational',
    'Mój laptop ma nowy system *operacyjny* i od rana udaje, że mnie nie zna.'
  ),
  noun(
    'odkrycie',
    'открытие, находка',
    'a discovery',
    'Moje największe *odkrycie* roku: czajnik grzeje szybciej, gdy się go włączy.',
    { like: ['wynalazek', 'otwarcie', 'rozpoczęcie'] }
  ),
  other(
    'komputerowy',
    'компьютерный',
    'computer',
    'Syn gra w gry *komputerowe*, a ja w grę, w której wynoszę śmieci.',
    { like: ['komputer'] }
  ),
  noun(
    'blog',
    'блог',
    'a blog',
    'Piszę *blog* o gotowaniu i mam czterech czytelników, w tym mamę dwa razy.'
  ),
  noun(
    'fotografia',
    'фотография, фотоснимок',
    'a photograph, photography',
    'Na starej *fotografii* babcia ma siedemnaście lat i już patrzy surowo.',
    { like: ['obraz', 'pamiątka', 'zdjęcie', 'obrazek'] }
  ),
  noun(
    'ojczyzna',
    'родина, отечество',
    'a homeland',
    'Dla profesora *ojczyzna* to język, rzeka i zupa ogórkowa.',
    { like: ['kraj'] }
  ),
  noun(
    'funt',
    'фунт (деньги, вес)',
    'a pound',
    'Kawa w Londynie kosztuje cztery *funty*, więc piję ją z szacunkiem.'
  ),
  noun(
    'smutek',
    'грусть, печаль',
    'sadness',
    '*Smutek* na widok pustego słoika po dżemie leczy się tylko zakupami.',
    { like: ['rozczarowanie', 'niepokój', 'żal'] }
  ),
  verb(
    'podążać',
    'следовать, идти за',
    'to follow, to head',
    'Pies *podąża* za mną do kuchni z nadzieją w oczach i szynką w planach.',
    { like: ['iść', 'zmierzać', 'wynikać', 'głowa', 'dyrektor', 'łeb', 'śledzić'] }
  ),
  verb(
    'dokończyć',
    'закончить начатое, доделать',
    'to finish off',
    'Najpierw *dokończę* kawę, a potem całą resztę życiowych planów.',
    { like: ['skończyć', 'zakończyć'] }
  ),
  noun(
    'zamówienie',
    'заказ',
    'an order',
    'Moje *zamówienie* przyszło w pudełku wielkości lodówki, a to tylko skarpetki.',
    { like: ['zamówić', 'porządek', 'kazać', 'rozkaz', 'nakaz'] }
  ),
  noun(
    'chwała',
    'слава, хвала',
    'glory, praise',
    '*Chwała* temu, kto wymyślił drzemkę w budziku.',
    { like: ['sława', 'pochwalić', 'uznanie'] }
  ),
  noun(
    'areszt',
    'арест, изолятор',
    'arrest, custody',
    'W połowie filmu bohater trafia do *aresztu*, ale na końcu okazuje się niewinny.',
    { like: ['więzienie', 'aresztować'] }
  ),
];

export const gaps: Record<string, Gap> = {
  wąż: ['Trawnik wysycha, a kran jest daleko. Muszę kupić dłuższy ___.', 'wąż | kabel | płaszcz'],
  euro: ['Lecimy do Włoch, więc muszę wymienić złotówki na ___.', 'euro | funty | franki'],
  niewolnik: [
    'W starożytnym Rzymie ___ nie miał żadnych praw i należał do swojego pana.',
    'niewolnik | senator | obywatel',
  ],
  tabletka: [
    'Boli mnie głowa. Popiję ___ wodą i na chwilę się położę.',
    'tabletkę | receptę | ulotkę',
  ],
  zastępca: [
    'Kierownik choruje, dlatego na zebranie pójdzie jego ___.',
    'zastępca | klient | sąsiad',
  ],
  marynarka: [
    'Do dżinsów załóż ciemną ___ i zapnij tylko górny guzik, będzie elegancko, ale na luzie.',
    'marynarkę | czapkę | piżamę',
  ],
  tempo: ['Idziesz w takim ___, że nie mogę za tobą nadążyć.', 'tempie | ubraniu | humorze'],
  'przyłączyć się': [
    'Idziemy po pracy na kręgle. Chcesz się do nas ___?',
    'przyłączyć | upodobnić | zniechęcić',
  ],
  fantastyczny: [
    'Koncert był ___! Publiczność biła brawo przez kwadrans i nie chciała wyjść.',
    'fantastyczny | okropny | nudny',
  ],
  pełno: ['Po spacerze z dziećmi mam w butach ___ piasku, aż ledwo chodzę.', 'pełno | brak | mało'],
  napięcie: [
    'Ten film tak trzyma w ___, że zapomniałem o herbacie.',
    'napięciu | porządku | cieple',
  ],
  bateria: ['Telefon pokazuje dwa procent, zaraz mi padnie ___.', 'bateria | karta | drukarka'],
  psychiczny: [
    'Sport poprawia nie tylko kondycję, ale też zdrowie ___: człowiek mniej się martwi.',
    'psychiczne | fizyczne | finansowe',
  ],
  nabrać: [
    'Zanim zanurkujesz, ___ dużo powietrza, żeby starczyło na dłużej.',
    'nabierz | wypuść | wylej',
  ],
  krowa: [
    'Na tej farmie mleko daje nam tylko jedna ___, ale bardzo zadowolona.',
    'krowa | kura | gęś',
  ],
  rozum: [
    'Kredyt na trzydzieści lat bez czytania umowy? Zdrowy ___ podpowiada, że to zły pomysł.',
    'rozum | sen | ząb',
  ],
  oprzeć: [
    'Zanim wejdziesz na drabinę, musisz ją dobrze ___ o ścianę, żeby się nie przewróciła.',
    'oprzeć | rozbić | potrzeć',
  ],
  płonąć: [
    'Stara stodoła ___ jak pochodnia, sąsiedzi już dzwonią po strażaków.',
    'płonie | stoi | rdzewieje',
  ],
  samochodowy: [
    'Kiedy wieziesz autem małe dziecko, potrzebny jest fotelik ___, inaczej grozi ci mandat.',
    'samochodowy | rowerowy | biurowy',
  ],
  stres: [
    'Praca pod presją to dla mnie duży ___, po niej długo nie mogę zasnąć.',
    'stres | zysk | wybór',
  ],
  ogarnąć: [
    'Zanim przyjdą goście, muszę ___ ten bałagan w salonie.',
    'ogarnąć | powiększyć | pochwalić',
  ],
  konstytucja: [
    'Najważniejsze prawa i obowiązki obywateli zapisano w ___ państwa.',
    'konstytucji | ulotce | recepcie',
  ],
  romans: [
    'Zakochali się na planie filmu i gazety przez miesiąc pisały o ich ___.',
    'romansie | sporze | mandacie',
  ],
  masło: ['Posmaruj mi, proszę, kromkę ___ i połóż na niej ser.', 'masłem | octem | mąką'],
  wyznaczyć: [
    'Urząd ___ nam spotkanie na dziesiątą i przysłał pismo z datą.',
    'wyznaczył | przegapił | zgubił',
  ],
  protest: [
    'Mieszkańcy zorganizowali ___ przeciwko wycięciu starych drzew w parku.',
    'protest | bankiet | konkurs',
  ],
  znajomość: [
    'Do tej pracy wymagana jest ___ języka angielskiego.',
    'znajomość | kolejność | grzeczność',
  ],
  widoczny: [
    'Po zmroku rowerzysta w czarnym ubraniu jest słabo ___ dla kierowców.',
    'widoczny | znany | chętny',
  ],
  płaca: [
    'Od stycznia rośnie ___ minimalna, więc pracownicy dostaną trochę więcej.',
    'płaca | cena | kara',
  ],
  runda: ['Bokser upadł w pierwszej ___ i sędzia przerwał walkę.', 'rundzie | stronie | drodze'],
  mistrzostwa: [
    'Nasza drużyna pojedzie na ___ Europy, jeśli wygra ten ostatni mecz.',
    'mistrzostwa | wakacje | zakupy',
  ],
  odgrywać: [
    'Dobry sen ___ ważną rolę w nauce: wyspany mózg lepiej pamięta.',
    'odgrywa | traci | kupuje',
  ],
  wojownik: ['W muzeum stoi figura dawnego ___ z tarczą i mieczem.', 'wojownika | rolnika | kupca'],
  przystojny: [
    'Mój wujek był w młodości tak ___, że kochały się w nim wszystkie koleżanki z klasy.',
    'przystojny | nieznośny | nudny',
  ],
  rakieta: ['Przed lekcją tenisa muszę kupić ___ i piłki.', 'rakietę | wędkę | miotłę'],
  obrazek: [
    'W książce dla dzieci przy każdym słowie jest kolorowy ___, więc nawet trzylatek wie, o co chodzi.',
    'obrazek | przecinek | paragraf',
  ],
  brzydki: [
    'Dzisiaj pogoda jest ___: leje, wieje i nikomu nie chce się wychodzić.',
    'brzydka | słoneczna | piękna',
  ],
  płuco: [
    'Lekarz osłuchał mi ___ i powiedział, żebym głęboko oddychała.',
    'płuca | uszy | paznokcie',
  ],
  lodówka: ['Mleko wstaw z powrotem do ___, bo się zepsuje.', 'lodówki | szuflady | szafy'],
  lew: ['Król zwierząt to oczywiście ___ z wielką grzywą.', 'lew | koń | jeleń'],
  sekretarz: [
    'Na zebraniu ___ spisuje protokół, a przewodniczący prowadzi dyskusję.',
    'sekretarz | kelner | ochroniarz',
  ],
  umożliwić: [
    'Stypendium ___ jej studia za granicą, bo sama nie miała na nie pieniędzy.',
    'umożliwiło | utrudniło | odebrało',
  ],
  skrót: ['Napisali „itd.”, a ja nie wiedziałam, co ten ___ znaczy.', 'skrót | adres | numer'],
  osobowość: [
    'Każdy z bliźniaków ma inną ___: jeden jest cichy, drugi gadatliwy.',
    'osobowość | narodowość | wagę',
  ],
  rysunek: [
    'Na lodówce wisi ___ mojej córki: dom i słońce narysowane kredką.',
    'rysunek | rachunek | paragon',
  ],
  kopalnia: [
    'Dziadek był górnikiem i przez trzydzieści lat zjeżdżał pod ziemię w ___.',
    'kopalni | piekarni | bibliotece',
  ],
  skała: ['Alpiniści wspinali się po stromej ___, związani jedną liną.', 'skale | ulicy | rzece'],
  lunch: ['O trzynastej mamy przerwę na ___, więc pójdziemy coś zjeść.', 'lunch | sen | prysznic'],
  uszkodzenie: [
    'Po zderzeniu kierowcy sfotografowali każde ___ zderzaka i maski.',
    'uszkodzenie | ubezpieczenie | czyszczenie',
  ],
  chemiczny: [
    'Na lekcji o reakcjach uczniowie zapisali wzór ___ wody.',
    'chemiczny | matematyczny | muzyczny',
  ],
  rozpoczęcie: [
    'Uroczyste ___ festiwalu jest w piątek, a zakończenie w niedzielę.',
    'rozpoczęcie | rozliczenie | rozwiązanie',
  ],
  'zorientować się': [
    'Dopiero w połowie drogi ___, że nie mam portfela, i musiałam wrócić.',
    'zorientowałam się | przyzwyczaiłam się | zgodziłam się',
  ],
  negatywny: [
    'Jej opinia o hotelu jest ___: brud, hałas i zimna woda.',
    'negatywna | pozytywna | entuzjastyczna',
  ],
  romantyczny: [
    'Kolacja przy świecach i spacer nad rzeką w świetle księżyca – jakie to ___!',
    'romantyczne | praktyczne | biurowe',
  ],
  zabezpieczenie: [
    'Ten rower ma dobre ___ przed kradzieżą: dwa grube zamki i alarm.',
    'zabezpieczenie | oświetlenie | siodełko',
  ],
  szósty: ['Po piątym piętrze jest ___, a potem siódme.', 'szóste | czwarte | ósme'],
  majątek: [
    'Dziadek zapisał cały swój ___ wnukom: dom, pole i oszczędności.',
    'majątek | dług | życiorys',
  ],
  ciągły: [
    'Od ___ siedzenia przy komputerze bolą mnie plecy, bo nie wstaję cały dzień.',
    'ciągłego | krótkiego | rzadkiego',
  ],
  biurko: [
    'Laptop i lampka stoją na ___, a długopisy leżą w jego górnej szufladzie.',
    'biurku | krześle | dywanie',
  ],
  obrzydliwy: ['Zupa stała trzy dni na słońcu i ma ___ zapach.', 'obrzydliwy | piękny | świeży'],
  pierścień: [
    'Saturn ma ___ z lodu i kamieni, widać je przez teleskop.',
    'pierścienie | kolczyki | łańcuszki',
  ],
  ślepy: ['Kret ma maleńkie oczy i jest prawie ___.', 'ślepy | głuchy | niemy'],
  nagi: [
    'Zimą drzewa w parku są zupełnie ___, ale wiosną znów pokryją się liśćmi.',
    'nagie | zielone | kwitnące',
  ],
  życiowy: [
    'Babcia przeżyła już prawie wszystko, więc ma ogromne doświadczenie ___ i umie radzić innym.',
    'życiowe | sportowe | kulinarne',
  ],
  operacyjny: [
    'Komputer nie chce się włączyć, trzeba od nowa zainstalować system ___.',
    'operacyjny | alarmowy | edukacyjny',
  ],
  odkrycie: [
    '___ nowej planety ogłoszono w telewizji, a naukowcy byli zachwyceni.',
    'Odkrycie | Otwarcie | Zamknięcie',
  ],
  komputerowy: [
    'Do tej pracy potrzebna jest myszka ___, bo na ekranie klikam setki razy dziennie.',
    'komputerowa | polna | pluszowa',
  ],
  blog: [
    'Od roku prowadzę ___ o podróżach i co tydzień dodaję nowy wpis.',
    'bloga | sklep | warsztat',
  ],
  fotografia: [
    'Do wniosku o dowód trzeba dołączyć aktualną ___, najlepiej zrobioną u fotografa.',
    'fotografię | receptę | ulotkę',
  ],
  ojczyzna: [
    'Po wielu latach za granicą zatęsknił za ___ i wrócił do Polski na stałe.',
    'ojczyzną | podróżą | emigracją',
  ],
  funt: [
    'W Anglii płaci się ___, więc przed wyjazdem wymieniłem trochę pieniędzy.',
    'funtami | rublami | frankami',
  ],
  smutek: [
    'Kiedy przyjaciółka wyjechała na zawsze, poczułem ___ i długo nie mogłem się uśmiechnąć.',
    'smutek | zachwyt | spokój',
  ],
  podążać: [
    'Turyści grzecznie ___ za przewodnikiem i niczego nie przegapili.',
    'podążali | tęsknili | przepadali',
  ],
  dokończyć: [
    'Zaczęłam malować ścianę wczoraj i muszę ją dziś ___, bo druga połowa wciąż jest szara.',
    'dokończyć | rozpocząć | powiesić',
  ],
  zamówienie: [
    'Kelner zapisał nasze ___ i po kwadransie przyniósł zupę.',
    'zamówienie | zwolnienie | zatrucie',
  ],
  chwała: [
    'Zwycięzcy wrócili do miasta w ___, a tłum wiwatował i machał flagami.',
    'chwale | rozpaczy | tajemnicy',
  ],
  areszt: [
    'Sąd zdecydował, że podejrzany spędzi miesiąc w ___, zanim zacznie się proces.',
    'areszcie | hotelu | sanatorium',
  ],
};

export const signs: Record<string, Sign> = {
  zastępca: 'mdi:account-badge',
  tempo: 'mdi:metronome',
  'przyłączyć się': 'mdi:account-child-circle',
  napięcie: 'mdi:flash-triangle',
  bateria: 'mdi:home-battery',
  romans: 'mdi:heart-half',
  wyznaczyć: 'mdi:pin',
  wojownik: 'mdi:ninja',
  rakieta: 'mdi:racquetball',
  obrazek: 'mdi:image-size-select-actual',
  lodówka: 'mdi:fridge-bottom',
  sekretarz: 'mdi:face-agent',
  rysunek: 'mdi:drawing',
  kopalnia: 'mdi:pickaxe',
  chemiczny: 'mdi:chemical-weapon',
  rozpoczęcie: 'mdi:play-circle',
  negatywny: 'mdi:minus-thick',
  romantyczny: 'mdi:candelabra',
  zabezpieczenie: 'mdi:security-network',
  biurko: 'mdi:desk-lamp-on',
  ślepy: 'mdi:braille',
  komputerowy: 'mdi:desktop-tower',
  fotografia: 'mdi:camera-iris',
  funt: 'mdi:pound',
  zamówienie: 'mdi:clipboard-text-clock',
};
