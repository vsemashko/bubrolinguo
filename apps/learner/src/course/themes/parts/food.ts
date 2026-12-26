import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'przepis',
    'рецепт блюда',
    'a recipe',
    'W *przepisie* Szarlotki jest tylko jedno zdanie: „Dodawaj, aż będzie dobrze”.'
  ),
  noun(
    'składnik',
    'ингредиент',
    'an ingredient',
    'Do tej zupy potrzebny jest jeszcze jeden *składnik*: ktoś, kto ją ugotuje.',
    { like: ['przyprawa'] }
  ),
  noun(
    'przyprawa',
    'приправа, специя',
    'a spice, a seasoning',
    'Dzejson dodaje do kurczaka tylko jedną *przyprawę*: więcej kurczaka.'
  ),
  verb(
    'kroić',
    'резать (хлеб, овощи)',
    'to cut, to slice',
    'Zawsze *kroję* cebulę przy smutnym filmie, żeby nie marnować łez.',
    { also: ['krajać', 'ciąć'], pair: 'pokroić' }
  ),
  verb(
    'smażyć',
    'жарить на сковороде',
    'to fry',
    'Kiedy pan Rudek *smaży* rybę, wie o tym cała kamienica.',
    { pair: 'usmażyć' }
  ),
  verb(
    'spróbować',
    'попробовать',
    'to try, to taste',
    '*Spróbuj* tej zupy i powiedz prawdę, ale delikatnie.',
    { like: ['smakować'], pair: 'próbować' }
  ),
  verb(
    'smakować',
    'быть вкусным',
    'to taste good',
    'Naleśniki bardzo mi *smakowały*, zwłaszcza te z twojego talerza.',
    { pair: 'posmakować' }
  ),
  verb(
    'najeść się',
    'наесться',
    'to eat one’s fill',
    'U babci *najadłam się* na cały tydzień, a potem usłyszałam: „To teraz obiad”.',
    { pair: 'najadać się' }
  ),
  other('świeży', 'свежий', 'fresh', 'Te bułki były *świeże*, kiedy stanąłem w kolejce.'),
  other(
    'ostry',
    'острый',
    'spicy, sharp',
    'Karolina zamówiła *ostrą* zupę i od kwadransa nic nie mówi.',
    { also: ['pikantny'] }
  ),
  other(
    'kwaśny',
    'кислый',
    'sour',
    'Cytryna była taka *kwaśna*, że pan Rudek prawie się uśmiechnął.'
  ),
  noun(
    'przekąska',
    'закуска, перекус',
    'a snack',
    'Na *przekąskę* Dzejson zjada to, co inni jedzą na obiad.',
    { like: ['posiłek'] }
  ),
  noun(
    'posiłek',
    'приём пищи',
    'a meal',
    'Śniadanie to najważniejszy *posiłek* dnia, więc Teodor ma w kalendarzu dwa.'
  ),
  noun(
    'napiwek',
    'чаевые',
    'a tip for a waiter',
    'Dzejson dostał *napiwek* od klienta, który jeszcze nie spojrzał w lustro.'
  ),
  noun(
    'patelnia',
    'сковорода',
    'a frying pan',
    'Na tej *patelni* nic się nie przypala, bo nikt na niej nie smaży.'
  ),
  noun(
    'garnek',
    'кастрюля',
    'a pot, a saucepan',
    'Zupy było tak dużo, że zabrakło nam *garnków*, a potem sąsiadów.'
  ),
  noun(
    'mąka',
    'мука',
    'flour',
    'Szarlotka kichnęła nad stolnicą i cała *mąka* przeprowadziła się na jej okulary.'
  ),
  noun(
    'ciasto',
    'тесто; пирог',
    'dough; a cake',
    'Szarlotka mówi, że to *ciasto* jest na jutro, więc kroimy je cienko i po cichu.'
  ),
  noun(
    'śmietana',
    'сметана',
    'sour cream',
    'Do zupy dodaję łyżkę *śmietany*, a potem drugą, żeby pierwszej nie było smutno.'
  ),
  noun(
    'twaróg',
    'творог',
    'curd cheese',
    'Teodor kroi *twaróg* w idealne kostki i nikomu nie pozwala ich przesuwać.',
    { also: ['biały ser'] }
  ),
  noun(
    'czosnek',
    'чеснок',
    'garlic',
    'Przepis kazał dać jeden ząbek *czosnku*, ale uznałam, że to literówka.'
  ),
  noun(
    'kapusta',
    'капуста',
    'cabbage',
    'W piwnicy kisi się *kapusta* i bulgocze tak, jakby miała coś do powiedzenia.'
  ),
  noun(
    'wędlina',
    'колбасные изделия, нарезка',
    'cold meats',
    'Pan Rudek twierdzi, że plasterek *wędliny* cienki jak kartka to zniewaga.'
  ),
  noun(
    'wołowina',
    'говядина',
    'beef',
    '*Wołowina* dusi się trzecią godzinę i nadal nie zamierza zmięknąć.'
  ),
  noun(
    'miód',
    'мёд',
    'honey',
    'Kupiłem *miód* na przeziębienie, ale wyzdrowiałem, zanim udało mi się odkręcić słoik.'
  ),
  noun(
    'śliwka',
    'слива (плод)',
    'a plum',
    'Ostatnia *śliwka* w misce od godziny czeka na odważnego.'
  ),
  verb(
    'obrać',
    'почистить от кожуры',
    'to peel',
    'Zanim zdążyłem *obrać* ziemniaki, wszyscy zamówili pizzę.',
    { pair: 'obierać' }
  ),
  verb(
    'mieszać',
    'размешивать, перемешивать',
    'to stir, to mix',
    'Karolina potrafi jedną ręką *mieszać* zupę, a drugą pisać wiadomość do szefa.',
    { pair: 'wymieszać' }
  ),
  verb(
    'podgrzać',
    'разогреть, подогреть',
    'to heat up',
    'Trzeci raz chcę *podgrzać* tę samą kawę i trzeci raz o niej zapominam.',
    { pair: 'podgrzewać' }
  ),
  verb(
    'zamrozić',
    'заморозить продукты',
    'to freeze (food)',
    'Mama kazała mi *zamrozić* koperek, więc mam go teraz do przyszłej wiosny.',
    { pair: 'zamrażać' }
  ),
  verb(
    'posolić',
    'посолить',
    'to salt',
    'Czy można *posolić* zupę dwa razy? Można, sprawdziliśmy to we dwoje.',
    { pair: 'solić' }
  ),
  verb(
    'przypalić',
    'дать пригореть',
    'to burn (food)',
    'Żeby *przypalić* wodę, trzeba talentu, ale profesor ma go pod dostatkiem.',
    { pair: 'przypalać' }
  ),
  noun(
    'miska',
    'миска',
    'a bowl',
    'Nasza największa *miska* służy do sałatki, a raz do roku za kapelusz na balu przebierańców.'
  ),
  noun(
    'czajnik',
    'чайник для кипячения',
    'a kettle',
    '*Czajnik* zaczął gwizdać akurat wtedy, gdy Bociana brała wysokie c.'
  ),
  noun(
    'sztućce',
    'столовые приборы',
    'cutlery',
    'Na przyjęciu było tyle *sztućców*, że profesor jadł deser łyżką do zupy.'
  ),
  other(
    'surowy',
    'сырой, не приготовленный',
    'raw',
    'Dzejson połyka *surowe* jajko i czeka na oklaski.',
    { also: ['niedogotowany'] }
  ),
  other(
    'gorzki',
    'горький',
    'bitter',
    '*Gorzka* kawa budzi najlepiej: człowiek od razu wstaje i szuka cukru.'
  ),
  noun(
    'marchew',
    'морковь',
    'carrots, a carrot',
    'Podobno *marchew* poprawia wzrok. Na razie lepiej widzę, ile jej zostało w lodówce.',
    { also: ['marchewka'] }
  ),
  noun(
    'burak',
    'свёкла',
    'a beetroot',
    'Zupę z *buraków* jadłam bardzo ostrożnie, a biała bluzka i tak wszystko pamięta.',
    { also: ['buraczek'] }
  ),
  noun(
    'sałata',
    'салат (листья)',
    'lettuce',
    'Kanapka miała być zdrowa, więc na serze, szynce i majonezie leży jeden liść *sałaty*.'
  ),
  noun(
    'kasza',
    'крупа; каша',
    'groats, cooked grains',
    'Teodor odmierza *kaszę* na wadze i na koniec dosypuje jedno ziarenko.'
  ),
  noun(
    'truskawka',
    'клубника',
    'a strawberry',
    'Pierwsze polskie *truskawki* są takie drogie, że jem je powoli i przy świadkach.'
  ),
  noun(
    'malina',
    'малина',
    'a raspberry',
    'W naszych *malinach* coś się rusza. Albo jeż, albo profesor, który znalazł skrót.'
  ),
  noun(
    'wiśnia',
    'вишня',
    'a sour cherry',
    'Zjadłam *wiśnię* prosto z drzewa i przez minutę mrugałam jednym okiem.',
    { like: ['czereśnia'] }
  ),
  noun(
    'czereśnia',
    'черешня',
    'a sweet cherry',
    'Pan Rudek dzieli *czereśnie* sprawiedliwie: jedna dla gościa, dwie dla pana Rudka.',
    { like: ['wiśnia'] }
  ),
  noun(
    'winogrono',
    'виноград; виноградина',
    'a grape',
    '„Zjem tylko jedno *winogrono*” – powiedziałam. Na talerzu leży już sama gałązka.'
  ),
  noun(
    'arbuz',
    'арбуз',
    'a watermelon',
    'Dzejson niesie *arbuza* w jednej ręce i mówi, że to też trening.'
  ),
  noun(
    'szynka',
    'ветчина',
    'ham',
    'Kroję *szynkę* dla gości: dwa plasterki na talerz, jeden dla kucharza.',
    { like: ['wędlina'] }
  ),
  noun(
    'boczek',
    'бекон, грудинка',
    'bacon',
    'Postanowiłem jeść zdrowiej, ale *boczek* na patelni ma mocniejsze argumenty.',
    { like: ['wędlina', 'mięso'] }
  ),
  noun(
    'wieprzowina',
    'свинина',
    'pork',
    'Schabowy to *wieprzowina*, bułka tarta i niedzielny hałas tłuczka na całej klatce.',
    { like: ['mięso'] }
  ),
  noun(
    'łosoś',
    'лосось, сёмга',
    'salmon',
    '*Łosoś* był w promocji, więc przez tydzień jemy jak milionerzy.',
    { like: ['ryba'] }
  ),
  noun(
    'śledź',
    'селёдка, сельдь',
    'a herring',
    'Na Wigilię ciocia robi *śledzie* na sześć sposobów. Siódmy trzyma w tajemnicy.',
    { like: ['ryba'] }
  ),
  noun(
    'rosół',
    'бульон (куриный, мясной)',
    'clear chicken soup, broth',
    'U babci w niedzielę jest *rosół*. Spóźnić się można na pociąg, ale nie na zupę.',
    { also: ['bulion'], like: ['zupa'] }
  ),
  noun(
    'naleśnik',
    'блин, блинчик',
    'a pancake, a crêpe',
    'Pierwszy *naleśnik* nigdy nie wychodzi, dlatego smażę od razu drugi.'
  ),
  noun(
    'bułka',
    'булочка',
    'a roll, a bun',
    'Wyszedłem tylko po *bułki*. Wróciłem po trzech godzinach, z rowerem i bez pieczywa.',
    { like: ['toczyć się'] }
  ),
  other(
    'słony',
    'солёный',
    'salty',
    'Zupa wyszła tak *słona*, że Morze Martwe poczuło konkurencję.'
  ),
  other(
    'dojrzały',
    'спелый; зрелый',
    'ripe; mature',
    'Awokado jest *dojrzałe* przez dziesięć minut, zwykle o trzeciej w nocy.',
    { like: ['dorosły', 'rozsądny', 'gotowy', 'doświadczony'] }
  ),
  other(
    'zepsuty',
    'испорченный; сломанный',
    'gone off; broken',
    'Zegar w przedpokoju jest *zepsuty*, ale dwa razy na dobę ma rację.',
    { also: ['popsuty'], like: ['nieczynny'] }
  ),
];

export const gaps: Record<string, Gap> = {
  przepis: ['Znalazłam ___ na sernik bez sera, bez cukru i bez sensu.', 'przepis | peron | czynsz'],
  składnik: [
    'Do tego ciasta potrzebne są tylko trzy ___: mąka, jajka i cierpliwość.',
    'składniki | perony | sufity',
  ],
  przyprawa: [
    'Ta zupa smakuje jak deszcz. Dodaj soli i jakiejś ostrej ___.',
    'przyprawy | kołysanki | walizki',
  ],
  kroić: [
    'Kto tak grubo ___ chleb? Ta kanapka nie mieści mi się w ustach.',
    'kroi | podlewa | zatrudnia',
  ],
  smażyć: [
    'Naleśniki ___ się na patelni, panie profesorze, a nie na kaloryferze.',
    'smaży | strzyże | zatrudnia',
  ],
  spróbować: [
    'Zanim powiesz, że nie lubisz śledzi, ___ przynajmniej jednego.',
    'spróbuj | ścisz | podłącz',
  ],
  smakować: ['Mówisz, że zupa ci ___, a podlewasz nią kwiaty.', 'smakuje | dzwoni | puka'],
  'najeść się': [
    'Weź jeszcze trochę, bo jednym pierogiem się nie ___. Dziesięcioma zresztą też nie.',
    'najesz | wyprowadzisz | rozłączysz',
  ],
  świeży: [
    'Ten chleb jest ___, jeszcze ciepły. Dlatego do domu przyniosłem tylko połowę.',
    'świeży | nieczynny | umeblowany',
  ],
  ostry: [
    'Ten sos jest tak ___, że po jednej łyżce wypiłem cały dzbanek wody.',
    'ostry | aktualny | samotny',
  ],
  kwaśny: [
    'Te jabłka są okropnie ___. Zjem je dopiero w cieście i z cukrem.',
    'kwaśne | uprzejme | zajęte',
  ],
  przekąska: [
    'Orzechy to idealna ___ do filmu, jeśli nikt obok nie słucha dialogów.',
    'przekąska | gorączka | usterka',
  ],
  posiłek: [
    'Dzejson jada pięć ___ dziennie, a pomiędzy nimi tylko trochę podjada.',
    'posiłków | sufitów | wniosków',
  ],
  napiwek: [
    'Kelner sześć razy zbierał nasze widelce z podłogi, więc zostawiliśmy mu duży ___.',
    'napiwek | nocleg | peron',
  ],
  patelnia: [
    'Rozgrzej olej na ___, wrzuć cebulę i otwórz okno, zanim włączy się alarm.',
    'patelni | walizce | recepcie',
  ],
  garnek: [
    'Nalej wody do ___, wrzuć makaron i tym razem nie idź pod prysznic.',
    'garnka | plakatu | wniosku',
  ],
  mąka: [
    'Chcę upiec chleb, a w domu jest tylko woda i sól. Trzeba dokupić ___.',
    'mąkę | wędlinę | kapustę',
  ],
  ciasto: [
    '___ na pierogi jest już gotowe. Teraz tylko rozwałkować je i wycinać kółka szklanką.',
    'Ciasto | Mleko | Sito',
  ],
  śmietana: [
    'Zupa pomidorowa jest za kwaśna. Dodaj łyżkę ___, to zrobi się łagodniejsza i jaśniejsza.',
    'śmietany | musztardy | soli',
  ],
  twaróg: [
    'Na ruskie pierogi potrzebne są ziemniaki, cebula i ___. Bez białego sera to nie to samo.',
    'twaróg | miód | czosnek',
  ],
  czosnek: [
    'Po tym sosie nikt nie chce ze mną rozmawiać z bliska. Chyba dałem za dużo ___.',
    'czosnku | cukru | mąki',
  ],
  kapusta: [
    'Na bigos szatkuję świeżą i kiszoną ___, a potem przez dwa dni pachnie nim cała klatka.',
    'kapustę | śmietanę | wędlinę',
  ],
  wędlina: [
    'Na kanapki kup jakąś ___: szynkę, polędwicę albo chociaż kawałek kiełbasy.',
    'wędlinę | przyprawę | śmietanę',
  ],
  wołowina: [
    'Na tatara potrzebna jest świeża ___, najlepiej kawałek polędwicy od dobrego rzeźnika.',
    'wołowina | śmietana | kapusta',
  ],
  miód: [
    'Pszczelarz z naszego targu sprzedaje ___ prosto z pasieki, w słoikach po pół kilo.',
    'miód | twaróg | czosnek',
  ],
  śliwka: [
    'W sierpniu na drzewie było tyle ___, że gałąź pękła, a ja do nocy smażyłam powidła.',
    'śliwek | truskawek | buraków',
  ],
  obrać: [
    'Zanim wrzucisz ziemniaki do garnka, trzeba je ___, chyba że mają być w mundurkach.',
    'obrać | rozgnieść | zamrozić',
  ],
  mieszać: [
    'Risotto trzeba ciągle ___ drewnianą łyżką, inaczej ryż przywrze do dna.',
    'mieszać | obierać | kroić',
  ],
  podgrzać: [
    'Twój obiad dawno wystygł. Zaraz ci go ___ w mikrofalówce.',
    'podgrzeję | zamrożę | posolę',
  ],
  zamrozić: [
    'Ugotowałam za dużo bigosu. Połowę trzeba ___, to poczeka spokojnie do marca.',
    'zamrozić | podgrzać | przypalić',
  ],
  posolić: [
    'Woda na makaron już wrze. Trzeba ją jeszcze ___, bo inaczej spaghetti wyjdzie bez smaku.',
    'posolić | ostudzić | wylać',
  ],
  przypalić: [
    'W kuchni śmierdzi spalenizną. Chyba znów udało mi się ___ mleko.',
    'przypalić | schłodzić | posolić',
  ],
  miska: [
    'Sałatka na dwanaście osób? Potrzebna będzie duża ___, bo na talerzu się nie zmieści.',
    'miska | łyżka | solniczka',
  ],
  czajnik: ['Nalej wody do ___ i włącz go, zrobimy sobie herbatę.', 'czajnika | zlewu | wiadra'],
  sztućce: [
    'Na piknik wzięliśmy talerze i kubki, ale ___ zostały w szufladzie, więc sałatkę jedliśmy palcami.',
    'sztućce | serwetki | garnki',
  ],
  surowy: [
    'Ten kurczak w środku jest jeszcze ___. Wstaw go z powrotem do piekarnika na pół godziny.',
    'surowy | słony | spalony',
  ],
  gorzki: [
    'Zapomniałam posłodzić i kawa jest tak ___, że aż mnie wykrzywia.',
    'gorzka | słodka | słona',
  ],
  marchew: [
    'Bałwan ma już oczy z guzików. Na nos potrzebna jest długa, pomarańczowa ___.',
    'marchew | sałata | kapusta',
  ],
  burak: [
    'Gotuję czerwony barszcz i od obierania ___ mam różowe palce.',
    'buraków | ziemniaków | ogórków',
  ],
  sałata: [
    'Kanapka bez niczego zielonego? Połóż na serze chociaż jeden liść ___.',
    'sałaty | szynki | kiełbasy',
  ],
  kasza: [
    'Wsyp do garnka szklankę suchej ___ i wlej dwie szklanki wody. Ugotowane ziarenka nie mogą się kleić.',
    'kaszy | mąki | śmietany',
  ],
  truskawka: [
    'Cały dzień zbierałem ___ i bolą mnie plecy, bo te czerwone owoce rosną tuż przy ziemi.',
    'truskawki | wiśnie | śliwki',
  ],
  malina: [
    'Zbieraj ___ ostrożnie: krzaki mają kolce, a miękkie owoce rozpadają się w palcach.',
    'maliny | jabłka | orzechy',
  ],
  wiśnia: [
    'Zanim upieczesz ciasto, wyjmij z ___ twarde pestki, bo ktoś z gości straci ząb.',
    'wiśni | malin | truskawek',
  ],
  czereśnia: [
    'Słodkie ___ rosną parami na długich ogonkach, więc dzieci wieszają je sobie na uszach.',
    'czereśnie | truskawki | śliwki',
  ],
  winogrono: [
    'Rodzynki w tym cieście to nic innego jak suszone ___.',
    'winogrona | jabłka | gruszki',
  ],
  arbuz: [
    'Ten zielony ___ waży osiem kilo, a w środku jest czerwony i pełen pestek.',
    'arbuz | ogórek | ananas',
  ],
  szynka: [
    'Nie jem mięsa, więc proszę mi zrobić kanapkę z serem zamiast ___.',
    'szynki | papryki | cebuli',
  ],
  boczek: [
    'Najpierw podsmaż ___. Jest tłusty, więc oleju już nie dodawaj.',
    'boczek | czosnek | szpinak',
  ],
  wieprzowina: [
    'Kotlet schabowy robi się tylko z ___, bo schab to mięso ze świni.',
    'wieprzowiny | wołowiny | ryby',
  ],
  łosoś: [
    'Na stoisku z rybami leży świeży, różowy ___. Kosztuje dziewięćdziesiąt złotych za kilo.',
    'łosoś | kurczak | boczek',
  ],
  śledź: [
    'Do tej sałatki potrzebna jest słona ryba, więc kup słoik ___ w oleju.',
    'śledzi | pomidorów | grzybów',
  ],
  rosół: [
    'Na niedzielny obiad będzie gorący ___ z kury, z makaronem i zieloną pietruszką.',
    'rosół | kompot | sernik',
  ],
  naleśnik: [
    'Wlej na patelnię cienką warstwę ciasta. Kiedy ___ będzie złoty od spodu, przewróć go na drugą stronę.',
    'naleśnik | sernik | makaron',
  ],
  bułka: [
    'W piekarni kupiłam na śniadanie jeszcze ciepłą ___ z makiem.',
    'bułkę | szynkę | kiełbasę',
  ],
  słony: [
    'Zamiast cukru wsypałam do kremu sól i teraz jest okropnie ___.',
    'słony | słodki | kwaśny',
  ],
  dojrzały: [
    'Te banany są jeszcze twarde i zielone. Zjemy je za kilka dni, kiedy będą ___.',
    'dojrzałe | surowe | kwaśne',
  ],
  zepsuty: [
    'Nie pij tego mleka, jest ___. Stało dwa dni na słońcu i dziwnie pachnie.',
    'zepsute | świeże | smaczne',
  ],
};

export const signs: Record<string, Sign> = {
  przepis: 'bookmarks',
  składnik: 'nutrition',
  przyprawa: 'color-palette',
  kroić: 'mdi:knife',
  smażyć: 'flame',
  spróbować: 'mdi:spoon-sugar',
  smakować: 'pizza',
  'najeść się': 'battery-full',
  świeży: 'fish',
  ostry: 'triangle',
  kwaśny: 'flask',
  przekąska: 'fast-food',
  posiłek: 'restaurant',
  napiwek: 'mdi:circle-multiple',
  patelnia: 'egg',
  garnek: 'mdi:pot',
  mąka: 'mdi:barley',
  ciasto: 'mdi:cake',
  śmietana: 'mdi:cup-water',
  twaróg: 'mdi:cheese',
  czosnek: 'mdi:leek',
  kapusta: 'mdi:leaf',
  wędlina: 'mdi:sausage',
  wołowina: 'mdi:cow',
  miód: 'mdi:bee',
  śliwka: 'mdi:fruit-cherries',
  obrać: 'mdi:fruit-citrus',
  mieszać: 'mdi:bowl-mix',
  podgrzać: 'mdi:microwave',
  zamrozić: 'mdi:fridge',
  posolić: 'mdi:shaker',
  przypalić: 'mdi:pot-steam',
  miska: 'mdi:bowl',
  czajnik: 'mdi:kettle',
  sztućce: 'mdi:silverware-fork-knife',
  surowy: 'mdi:food-steak',
  gorzki: 'mdi:coffee',
  marchew: 'fa:carrot',
  sałata: 'fa:leaf',
  kasza: 'fa:bowl-rice',
  winogrono: 'mdi:fruit-grapes',
  arbuz: 'mdi:fruit-watermelon',
  boczek: 'fa:bacon',
  wieprzowina: 'mdi:pig-variant',
  łosoś: 'fa:fish',
  śledź: 'fa:fish-fins',
  rosół: 'mdi:noodles',
  bułka: 'fa:bread-slice',
  słony: 'mdi:pretzel',
  dojrzały: 'mdi:fruit-pineapple',
};
