import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'inżynier',
    'инженер',
    'an engineer',
    'Teodor to *inżynier*, więc nawet kanapki kroi od linijki.'
  ),
  other(
    'naturalnie',
    'естественно; разумеется',
    'naturally, of course',
    'Bociana śpiewa *naturalnie*, bez mikrofonu, a słychać ją trzy ulice dalej.',
    { also: ['oczywiście'], like: ['oczywiście', 'pewnie', 'owszem', 'normalnie'] }
  ),
  other(
    'powyżej',
    'выше, свыше',
    'above, over',
    'Dla dzieci *powyżej* siedmiu lat bilet jest płatny, choćby wyglądały na pięć.',
    { like: ['ponad', 'nad'] }
  ),
  noun(
    'uznanie',
    'признание, одобрение',
    'recognition, praise',
    'Sernik Szarlotki zdobył *uznanie* nawet tych, którzy przyszli tylko na herbatę.',
    { like: ['pochwalić', 'szacunek', 'chwała'] }
  ),
  other(
    'szeroko',
    'широко',
    'wide, widely',
    'Dzejson uśmiechnął się *szeroko* i sięgnął po nożyczki.',
    { like: ['szeroki'] }
  ),
  other(
    'skuteczny',
    'действенный, эффективный',
    'effective',
    'Znam *skuteczny* sposób na poranne wstawanie: kot, który chce jeść.'
  ),
  noun(
    'słabość',
    'слабость',
    'weakness, soft spot',
    'Profesor ma *słabość* do kremówek i długich przypisów.',
    { like: ['wada'] }
  ),
  noun(
    'pragnienie',
    'жажда; сильное желание',
    'thirst, desire',
    'Po słonych śledziach *pragnienie* budzi mnie w nocy dwa razy.',
    { also: ['chęć'], like: ['marzenie', 'chęć', 'życzenie', 'pragnąć'] }
  ),
  noun(
    'olej',
    'растительное или машинное масло',
    'oil',
    'Na patelnię wlej trochę *oleju*, a nie pół butelki.'
  ),
  other(
    'realny',
    'реальный, осуществимый',
    'real, realistic',
    'Skończyć remont do piątku? *Realny* termin to raczej przyszła wiosna.',
    { like: ['prawdziwy', 'możliwość', 'możliwy'] }
  ),
  other(
    'ostrożnie',
    'осторожно',
    'carefully',
    'Nieś tort *ostrożnie*, bo pod nogami kręci się pies.',
    { like: ['ostrożny', 'delikatnie', 'dokładnie'] }
  ),
  verb(
    'oczyścić',
    'очистить',
    'to clean, to clear',
    'Deszcz *oczyścił* powietrze i pół miasta wyszło na spacer.',
    { like: ['posprzątać', 'umyć', 'jasny', 'czysty'] }
  ),
  noun(
    'populacja',
    'популяция; население (в статистике)',
    'a population',
    '*Populacja* bocianów w tej gminie rośnie, a miejsc na gniazda jest coraz mniej.',
    { like: ['ludność'] }
  ),
  noun(
    'nota',
    'дипломатическая нота; оценка судей',
    'a diplomatic note; a judge’s score',
    'Łyżwiarka dostała wysokie *noty*, choć raz usiadła na lodzie.',
    { like: ['ocena', 'notatka'] }
  ),
  noun(
    'otoczenie',
    'окружение, окрестности',
    'surroundings',
    'Cisza, las, jezioro: piękne *otoczenie*, tylko zasięgu nie ma.',
    { like: ['okolica', 'środowisko'] }
  ),
  other(
    'prawdopodobny',
    'вероятный',
    'likely, probable',
    'Najbardziej *prawdopodobne* jest to, że klucze leżą w lodówce.',
    { like: ['prawdopodobnie', 'możliwość', 'możliwy'] }
  ),
  noun(
    'łańcuch',
    'цепь, цепочка',
    'a chain',
    'Rower stoi przypięty *łańcuchem* do latarni, a koło i tak zniknęło.'
  ),
  noun('trawa', 'трава', 'grass', '*Trawa* tak urosła, że dzieci bawią się tam w dżunglę.'),
  other(
    'publicznie',
    'публично, на людях',
    'in public, publicly',
    'Teodor nigdy *publicznie* nie tańczy, dba o bezpieczeństwo innych.'
  ),
  noun(
    'pocałunek',
    'поцелуй',
    'a kiss',
    'Film kończy się *pocałunkiem* w deszczu, a potem pewnie jest katar.',
    { like: ['pocałować'] }
  ),
  verb(
    'tkwić',
    'торчать, застрять; крыться',
    'to be stuck, to lie in',
    'Od godziny *tkwimy* w korku i znamy już wszystkie reklamy przy drodze.',
    { like: ['stać', 'siedzieć'] }
  ),
  other(
    'wyjątkowo',
    'в виде исключения; на редкость',
    'exceptionally; just this once',
    'Dziś *wyjątkowo* nie jem ciasta: skończyło się o ósmej rano.',
    { like: ['szczególnie', 'niezwykle', 'niesamowicie'] }
  ),
  noun(
    'odmiana',
    'разновидность, сорт; перемена',
    'a variety, a change',
    'Po tygodniu zupy kanapka to miła *odmiana*.',
    { like: ['gatunek', 'rodzaj', 'typ', 'zmiana', 'reszta', 'zmienić'] }
  ),
  noun(
    'ludność',
    'население',
    'population, inhabitants',
    '*Ludność* tej wsi to trzysta osób i mniej więcej tyle samo kur.',
    { like: ['populacja', 'mieszkaniec', 'społeczeństwo'] }
  ),
  noun(
    'inicjatywa',
    'инициатива, почин',
    'an initiative',
    'Wspólny ogródek przed blokiem to *inicjatywa* pani z parteru i jej konewki.',
    { like: ['pomysł', 'propozycja'] }
  ),
  noun(
    'zamknięcie',
    'закрытие',
    'closing, closure',
    'Przed samym *zamknięciem* piekarni zostają tylko dwie bułki i nadzieja.',
    { like: ['zakończenie'] }
  ),
  noun(
    'kapelusz',
    'шляпа',
    'a hat',
    'Bociana ma *kapelusz* tak szeroki, że w tramwaju zajmuje dwa miejsca.',
    { like: ['czapka'] }
  ),
  noun(
    'przeprosiny',
    'извинения',
    'an apology',
    'Teodor przyjął *przeprosiny* dopiero razem z odkupionym kubkiem.'
  ),
  verb(
    'dopasować',
    'подогнать, подобрать под что-то',
    'to fit, to match',
    'Próbuję *dopasować* pokrywki do garnków i wychodzi o dwie za dużo.',
    { like: ['pasować', 'mecz', 'atak', 'napad'] }
  ),
  noun(
    'literatura',
    'литература',
    'literature',
    'Profesor tak kocha *literaturę*, że zakłada książki skarpetką.'
  ),
  noun(
    'pasja',
    'страсть, увлечение',
    'a passion',
    'Mapy to *pasja* Teodora, ma ich więcej niż talerzy.',
    { like: ['zainteresowanie'] }
  ),
  noun(
    'fizyka',
    'физика',
    'physics',
    '*Fizyka* tłumaczy, dlaczego kanapka spada masłem w dół, ale to nie pociesza.'
  ),
  noun(
    'cierpliwość',
    'терпение',
    'patience',
    'Do mebli ze sklepu potrzebne są: śrubokręt, instrukcja i dużo *cierpliwości*.',
    { like: ['cierpliwy'] }
  ),
  verb(
    'wyczuwać',
    'чуять, улавливать, ощущать',
    'to sense, to detect',
    'Pies *wyczuwa* kiełbasę przez dwie torby i zamkniętą lodówkę.',
    {
      like: ['poczuć', 'powąchać', 'rozpoznać', 'odczuwać', 'sens', 'poczucie', 'rozum'],
      pair: 'wyczuć',
    }
  ),
  verb(
    'ujrzeć',
    'увидеть, узреть',
    'to catch sight of, to behold',
    'Po trzech godzinach marszu *ujrzeliśmy* schronisko i nagle wróciły nam siły.',
    { also: ['zobaczyć'], like: ['zauważyć', 'spojrzeć', 'zobaczyć', 'dostrzec', 'widzieć', 'oto'] }
  ),
  noun(
    'substancja',
    'вещество',
    'a substance',
    'W probówce została zielona *substancja*, a kanapka profesora zniknęła.',
    { like: ['materiał', 'treść'] }
  ),
  noun(
    'muzyk',
    'музыкант',
    'a musician',
    'Na naszej klatce mieszka *muzyk*, więc budzik mamy z trąbki.'
  ),
  noun(
    'sierżant',
    'сержант',
    'a sergeant',
    '*Sierżant* z drogówki spojrzał na prawo jazdy i powiedział, żeby jechać wolniej.'
  ),
  noun(
    'przybycie',
    'прибытие, приход',
    'arrival',
    'Na *przybycie* hydraulika czekaliśmy jak na pierwszą gwiazdkę.',
    { like: ['wizyta'] }
  ),
  noun(
    'grunt',
    'грунт, земля под ногами; участок',
    'ground, land',
    'Ceny *gruntów* pod miastem rosną szybciej niż marchewka w ogródku.',
    { also: ['ziemia'], like: ['działka', 'ziemia', 'teren', 'lądować', 'kraina'] }
  ),
  noun(
    'chemia',
    'химия',
    'chemistry',
    'Dwie godziny *chemii* w poniedziałek rano to za dużo dla każdego, nawet dla probówek.'
  ),
  other(
    'atrakcyjny',
    'привлекательный, заманчивый',
    'attractive, appealing',
    'Cena jest bardzo *atrakcyjna*, dopóki nie doliczy się dostawy.',
    { like: ['ładny', 'piękny', 'uroczy', 'seksowny'] }
  ),
  verb(
    'zainwestować',
    'вложить деньги, инвестировать',
    'to invest',
    'Postanowiłem *zainwestować* w siebie i kupiłem poduszkę z prawdziwym pierzem.',
    { like: ['wpłacić'], pair: 'inwestować' }
  ),
  noun(
    'presja',
    'давление, нажим',
    'pressure',
    'Pod *presją* gości zjadłem trzeci kawałek. Nie miałem wyjścia.',
    { like: ['stres', 'napięcie', 'ciśnienie'] }
  ),
  noun(
    'przekaz',
    'посыл; денежный перевод',
    'a message; a money order',
    'Film ma prosty *przekaz*: nie zostawiaj psa sam na sam z tortem.',
    { like: ['przelew', 'wiadomość', 'treść'] }
  ),
  other(
    'niewłaściwy',
    'неподходящий, не тот, неуместный',
    'wrong, improper',
    'Zadzwoniłam w *niewłaściwym* momencie: pan Rudek właśnie zasypiał.',
    { like: ['zły', 'skrzywdzić', 'krzywda'] }
  ),
  noun(
    'uchodźca',
    'беженец',
    'a refugee',
    '*Uchodźca* z naszej grupy po roku nauki mówi po polsku prawie bez błędów.',
    { like: ['imigrant', 'cudzoziemiec'] }
  ),
  verb(
    'zerwać',
    'сорвать; разорвать (отношения)',
    'to pick, to tear off; to break off',
    'Wiatr chce *zerwać* pranie i przesłać je sąsiadom z dołu.',
    { like: ['wyrwać', 'rozstać się'], pair: 'zrywać' }
  ),
  other(
    'zwyczajny',
    'обыкновенный, простой',
    'ordinary, plain',
    'To był *zwyczajny* wtorek, dopóki w pralce nie znalazł się telefon.',
    { like: ['zwykły', 'normalny', 'prosty', 'typowy'] }
  ),
  noun('statystyka', 'статистика', 'statistics', 'Według *statystyki* mamy z psem po trzy nogi.', {
    like: ['dane'],
  }),
  other(
    'mokry',
    'мокрый',
    'wet',
    'Pies wrócił z jeziora *mokry* i natychmiast przytulił się do gościa.'
  ),
  noun(
    'urodzenie',
    'рождение',
    'birth',
    'Dzejson ma fryzurę, jakby od *urodzenia* nie widział wiatru.',
    { like: ['narodzenie', 'urodziny'] }
  ),
  noun(
    'parlament',
    'парламент',
    'a parliament',
    'Wycieczka zwiedziła *parlament*, a najbardziej podobała jej się stołówka.'
  ),
  other(
    'okrutny',
    'жестокий',
    'cruel',
    'W tej bajce *okrutny* król zabrał poddanym wszystkie poduszki.',
    { like: ['złośliwy', 'brutalny', 'zły'] }
  ),
  other(
    'śmiertelny',
    'смертельный; смертный',
    'deadly, mortal',
    'Dla pana Rudka ruszenie jego pilota to *śmiertelna* obraza.'
  ),
  other(
    'niesamowicie',
    'невероятно, потрясающе',
    'incredibly, amazingly',
    'W kuchni pachnie *niesamowicie*, a Szarlotka tylko podgrzała wodę.',
    { like: ['wyjątkowo', 'niezwykle', 'strasznie'] }
  ),
  noun(
    'zbiornik',
    'резервуар, бак, водохранилище',
    'a tank, a reservoir',
    '*Zbiornik* na deszczówkę jest pełny, więc ogórki mają się jak w uzdrowisku.'
  ),
  noun(
    'posterunek',
    'полицейский участок; пост',
    'a police station, a post',
    'Najbliższy *posterunek* policji jest obok poczty, w budynku z niebieskim szyldem.',
    { like: ['policja', 'wpis', 'post', 'stanowisko', 'funkcja', 'poczta'] }
  ),
  noun(
    'czekolada',
    'шоколад',
    'chocolate',
    '*Czekolada* schowana na czarną godzinę znika zwykle w pierwszą szarą.'
  ),
  noun(
    'nadzór',
    'надзор, присмотр, контроль',
    'supervision',
    'Dzieci pieką ciastka pod *nadzorem* babci, a babcia pod nadzorem psa.',
    { like: ['kontrola', 'opieka'] }
  ),
  noun(
    'narodzenie',
    'рождение; с «Boże» – Рождество',
    'birth; with Boże: Christmas',
    'W Boże *Narodzenie* cała rodzina śpiewa kolędy, a pies wychodzi wtedy na balkon.',
    { like: ['urodzenie'] }
  ),
  other(
    'łącznie',
    'в общей сложности, всего',
    'in total, altogether',
    'Za kawę, dwa pączki i jeszcze jeden pączek wyszło *łącznie* dwadzieścia złotych.',
    { like: ['razem'] }
  ),
  other(
    'telefoniczny',
    'телефонный',
    'phone, telephone',
    'Rozmowa *telefoniczna* z babcią trwa godzinę, z czego pożegnanie pół.',
    { like: ['telefon'] }
  ),
  noun(
    'przeżycie',
    'переживание, впечатление; выживание',
    'an experience; survival',
    'Pierwsza jazda po rondzie to było *przeżycie* dla mnie i dla instruktora.',
    {
      like: [
        'doświadczenie',
        'przygoda',
        'wrażenie',
        'emocja',
        'przeżyć',
        'doświadczyć',
        'odczuwać',
      ],
    }
  ),
  noun(
    'kawał',
    'анекдот, розыгрыш; большой кусок',
    'a joke, a prank; a big chunk',
    'Wujek opowiada ten sam *kawał* od wesela i tylko on się śmieje.',
    { like: ['część', 'żart', 'kawałek', 'żartować'] }
  ),
  noun(
    'prowincja',
    'провинция, глубинка',
    'the provinces',
    'Na *prowincji* wszyscy wiedzą, co gotujesz, zanim woda się zagotuje.',
    { like: ['wieś', 'region'] }
  ),
  other(
    'przeciwnie',
    'наоборот, напротив',
    'on the contrary, the opposite',
    'Myślałam, że kurs będzie nudny, a było *przeciwnie*: nikt nie chciał wyjść.',
    {
      also: ['na odwrót'],
      like: ['inaczej', 'natomiast', 'naprzeciwko', 'przeciwny', 'przeciwieństwo'],
    }
  ),
  noun(
    'przedsiębiorstwo',
    'предприятие',
    'an enterprise, a company',
    '*Przedsiębiorstwo* wujka to on, telefon i bardzo stary bus.',
    { like: ['działalność', 'firma', 'zakład', 'fabryka', 'spółka', 'korporacja', 'towarzystwo'] }
  ),
  noun(
    'tryb',
    'режим; грамматическое наклонение',
    'a mode, a routine',
    'Telefon w *trybie* cichym dzwoni tylko wtedy, gdy akurat na niego patrzysz.',
    { like: ['sposób', 'styl'] }
  ),
  other(
    'delikatnie',
    'нежно, аккуратно, мягко',
    'gently, delicately',
    'Teodor *delikatnie* powiedział, że zupa jest słona jak morze, a nawet bardziej.',
    { also: ['łagodnie'], like: ['ostrożnie', 'lekko'] }
  ),
  noun(
    'turysta',
    'турист',
    'a tourist',
    '*Turysta* w klapkach pyta, czy daleko jeszcze na szczyt.'
  ),
  noun(
    'kraina',
    'край, страна (сказочная, живописная)',
    'a land, a region',
    'Mazury to *kraina* tysiąca jezior i miliona komarów.',
    { like: ['okolica', 'kraj', 'region', 'brzeg', 'lądować', 'grunt', 'obszar'] }
  ),
  noun(
    'lokal',
    'помещение; заведение',
    'premises, a venue',
    'Wynajęliśmy *lokal* po fryzjerze i klienci dalej przychodzą się strzyc.',
    { like: ['pomieszczenie', 'restauracja', 'bar'] }
  ),
  verb(
    'wstawić',
    'поставить внутрь, вставить',
    'to put in',
    'Muszę *wstawić* pranie, zanim kosz zacznie chodzić sam.',
    { like: ['włożyć', 'postawić', 'wsadzić', 'umieścić'], pair: 'wstawiać' }
  ),
  noun(
    'farma',
    'ферма',
    'a farm',
    'Na *farmie* alpak zrobiłem sto zdjęć. Na dziewięćdziesięciu jest głównie język.'
  ),
  noun(
    'deska',
    'доска',
    'a board, a plank',
    'Ta *deska* skrzypi tylko wtedy, gdy wracam późno i na palcach.',
    { like: ['tablica', 'pokład', 'zarząd'] }
  ),
  noun(
    'filmik',
    'ролик, видео',
    'a video clip',
    'Obejrzałem jeden *filmik* o naprawie kranu i teraz mamy basen.',
    { like: ['nagranie', 'film', 'wideo'] }
  ),
  noun('pustynia', 'пустыня', 'a desert', 'W lodówce *pustynia*: światło, pół cytryny i cisza.'),
  noun(
    'ambasador',
    'посол',
    'an ambassador',
    '*Ambasador* mówi w pięciu językach, ale w windzie i tak rozmawia o pogodzie.'
  ),
  noun(
    'tlen',
    'кислород',
    'oxygen',
    'Otwórz okno, bo po trzech godzinach zebrania skończył się *tlen*.',
    { like: ['powietrze'] }
  ),
];

export const gaps: Record<string, Gap> = {
  inżynier: [
    'Most zaprojektował młody ___, który długo liczył, ile ciężarówek się na nim zmieści.',
    'inżynier | fryzjer | kucharz',
  ],
  naturalnie: [
    'Na zdjęciach nie pozuj, tylko zachowuj się ___, jakby nikt nie patrzył.',
    'naturalnie | nerwowo | sztucznie',
  ],
  powyżej: [
    'Śnieg szybko topnieje, bo od rana temperatura jest ___ zera.',
    'powyżej | poniżej | obok',
  ],
  uznanie: [
    'Publiczność wstała z miejsc i długo klaskała, żeby okazać śpiewaczce ___.',
    'uznanie | znudzenie | rozczarowanie',
  ],
  szeroko: [
    'Dentysta poprosił, żebym ___ otworzył usta, bo inaczej nic nie zobaczy.',
    'szeroko | cicho | wąsko',
  ],
  skuteczny: [
    'Ten lek jest naprawdę ___: po godzinie głowa przestała mnie boleć.',
    'skuteczny | gorzki | tani',
  ],
  słabość: [
    'Mam ___ do czekolady, więc przed chwilą zjadłam całą tabliczkę.',
    'słabość | wstręt | niechęć',
  ],
  pragnienie: [
    'Jest upał, a po biegu mam takie ___, że wypiłbym całą butelkę wody.',
    'pragnienie | uczulenie | ciśnienie',
  ],
  olej: [
    'Do smażenia placków potrzebny jest ___, bo bez tłuszczu przywrą do patelni.',
    'olej | ocet | sok',
  ],
  realny: [
    'Trzy tysiące słów w tydzień to za dużo, ale dwadzieścia to całkiem ___ cel.',
    'realny | nieosiągalny | bajkowy',
  ],
  ostrożnie: [
    'Podłoga jest mokra i śliska, więc idź ___, żeby się nie przewrócić.',
    'ostrożnie | szybko | głośno',
  ],
  oczyścić: [
    'Skaleczyłeś się w ogrodzie, więc najpierw trzeba ___ ranę z ziemi, a potem nakleić plaster.',
    'oczyścić | zabrudzić | posypać',
  ],
  populacja: [
    'Naukowcy policzyli, że ___ żubrów w puszczy wzrosła o sto zwierząt.',
    'populacja | waga | temperatura',
  ],
  nota: [
    'Skoczek narciarski źle wylądował, więc sędziowie dali mu za styl bardzo niską ___.',
    'notę | cenę | temperaturę',
  ],
  otoczenie: [
    'Hotel jest brzydki, za to ma piękne ___: wokół same lasy i jeziora.',
    'otoczenie | wyposażenie | śniadanie',
  ],
  prawdopodobny: [
    'Niebo jest czarne i już grzmi, więc burza jest bardzo ___.',
    'prawdopodobna | wątpliwa | spóźniona',
  ],
  łańcuch: [
    'Spadł mi ___ i nie dało się pedałować, więc prowadziłem rower aż do domu.',
    'łańcuch | dzwonek | bagażnik',
  ],
  trawa: ['Trzeba skosić ___ przed domem, bo sięga już do kolan.', 'trawę | drzewo | śnieg'],
  publicznie: [
    'Firma ___ przeprosiła klientów: list wydrukowano w gazecie, żeby każdy mógł go przeczytać.',
    'publicznie | dyskretnie | potajemnie',
  ],
  pocałunek: [
    'Mama dała dziecku na dobranoc ___ w czoło i zgasiła lampkę.',
    'pocałunek | autograf | zastrzyk',
  ],
  tkwić: [
    'Zamiast iść do domu, od rana ___ w kolejce w urzędzie i nie mogę się ruszyć.',
    'tkwię | biegam | spaceruję',
  ],
  wyjątkowo: [
    'Zwykle w niedzielę sklep jest zamknięty, ale dziś ___, przed świętami, możemy zrobić zakupy.',
    'wyjątkowo | rzadko | codziennie',
  ],
  odmiana: [
    'Antonówka to stara ___ jabłek: kwaśna, ale do ciasta najlepsza.',
    'odmiana | porcja | skórka',
  ],
  ludność: [
    'Według spisu ___ miasta to pięćdziesiąt tysięcy osób, czyli mniej niż dziesięć lat temu.',
    'ludność | powierzchnia | odległość',
  ],
  inicjatywa: [
    'Nikt nam nie kazał, to była nasza ___: sami zebraliśmy się i posprzątaliśmy las.',
    'inicjatywa | kara | wymówka',
  ],
  zamknięcie: [
    'Sklep jest czynny do ósmej, więc po ___ nic już nie kupisz.',
    'zamknięciu | otwarciu | obiedzie',
  ],
  kapelusz: ['Na głowę włóż ___, bo słońce mocno piecze.', 'kapelusz | krawat | pasek'],
  przeprosiny: [
    'Nadepnąłem jej na nogę, więc jestem jej winny ___.',
    'przeprosiny | podziękowania | gratulacje',
  ],
  dopasować: [
    'Garnitur był za szeroki w ramionach, więc krawiec musiał go ___ do mojej figury.',
    'dopasować | wyprasować | wyprać',
  ],
  literatura: [
    'Na polonistyce czyta się powieści i wiersze, czyli studiuje się ___.',
    'literaturę | chemię | geografię',
  ],
  pasja: [
    'Po pracy lepi garnki i może o tym mówić godzinami, to jej wielka ___.',
    'pasja | przerwa | wymówka',
  ],
  fizyka: [
    'Dlaczego jabłko spada na ziemię? Na to pytanie odpowiada ___, nauka o siłach i ruchu.',
    'fizyka | historia | muzyka',
  ],
  cierpliwość: [
    'Czekałem w kolejce dwie godziny, aż w końcu straciłem ___ i nakrzyczałem na automat z biletami.',
    'cierpliwość | słuch | wagę',
  ],
  wyczuwać: [
    'Po samym głosie przez telefon mama potrafi ___, że jestem smutny.',
    'wyczuć | ukryć | wyleczyć',
  ],
  ujrzeć: [
    'Kiedy wyszliśmy z lasu, ___ przed sobą ogromne jezioro i góry za nim.',
    'ujrzeliśmy | usłyszeliśmy | powąchaliśmy',
  ],
  substancja: [
    'Woda, tlen i sól to różne ___ chemiczne: każda ma inne właściwości.',
    'substancje | reakcje | pracownie',
  ],
  muzyk: [
    'Mój wujek to zawodowy ___: gra na skrzypcach w filharmonii.',
    'muzyk | malarz | sportowiec',
  ],
  sierżant: [
    'Na posterunku przyjął nas młody ___ w mundurze i spisał zgłoszenie o zgubionym portfelu.',
    'sierżant | kelner | listonosz',
  ],
  przybycie: [
    'Z niecierpliwością czekamy na ___ gości, którzy jadą do nas z Krakowa.',
    'przybycie | pożegnanie | wyjazd',
  ],
  grunt: [
    'Kupili kawałek ___ za miastem i chcą na nim postawić dom.',
    'gruntu | ciasta | materiału',
  ],
  chemia: [
    'Na lekcji ___ mieszaliśmy kwas z zasadą i płyn nagle zmienił kolor.',
    'chemii | historii | muzyki',
  ],
  atrakcyjny: [
    'Sklep kusi: ceny są tak ___, że przed drzwiami stoi kolejka od rana.',
    'atrakcyjne | wysokie | nudne',
  ],
  zainwestować: [
    'Chcę ___ tysiąc złotych, a po roku mieć tysiąc sto.',
    'zainwestować | wydać | zgubić',
  ],
  presja: [
    'Nie mogę się skupić, bo wszyscy mnie poganiają i ciągle czuję ___ czasu.',
    'presję | radość | ulgę',
  ],
  przekaz: [
    'Babcia nie ma konta, więc pieniądze wysłała nam ___ pocztowym.',
    'przekazem | okienkiem | znaczkiem',
  ],
  niewłaściwy: [
    'Klucz nie chce się obrócić, bo to ___ klucz: ten jest od piwnicy.',
    'niewłaściwy | właściwy | jedyny',
  ],
  uchodźca: [
    'Uciekł przed wojną ze swojego kraju i teraz mieszka w Polsce jako ___.',
    'uchodźca | turysta | ambasador',
  ],
  zerwać: [
    'Widzę na drzewie dojrzałe jabłko, ale żeby je ___, muszę wejść na drabinę.',
    'zerwać | obrać | umyć',
  ],
  zwyczajny: [
    'Nie potrzebuję żadnych cudów, wystarczy mi ___ herbata z cytryną.',
    'zwyczajna | zagraniczna | luksusowa',
  ],
  statystyka: [
    'Z danych wynika, że w tym roku urodziło się mniej dzieci niż w zeszłym – tak mówi ___.',
    'statystyka | reklama | bajka',
  ],
  mokry: ['Wyszłam bez parasola w ulewę i mam teraz zupełnie ___ włosy.', 'mokre | suche | siwe'],
  urodzenie: [
    'W formularzu trzeba wpisać datę ___, czyli dzień, w którym ktoś przyszedł na świat.',
    'urodzenia | zameldowania | ślubu',
  ],
  parlament: [
    'W Polsce nowe ustawy uchwala ___, w którym zasiadają posłowie i senatorowie.',
    'parlament | urząd | sąd',
  ],
  okrutny: [
    'Macocha w tej bajce jest ___: każe dziewczynce spać w zimnej piwnicy i nie daje jej jeść.',
    'okrutna | hojna | wrażliwa',
  ],
  śmiertelny: [
    'Muchomor sromotnikowy to jeden z najbardziej niebezpiecznych grzybów: jego trucizna bywa ___.',
    'śmiertelna | smaczna | lecznicza',
  ],
  niesamowicie: [
    'Widok ze szczytu był ___ piękny, aż zabrakło nam słów.',
    'niesamowicie | średnio | niezbyt',
  ],
  zbiornik: [
    'Na stacji zatankowałem samochód do pełna, bo ___ na paliwo był prawie pusty.',
    'zbiornik | bagażnik | licznik',
  ],
  posterunek: [
    'Ktoś włamał się do naszej piwnicy, trzeba to zgłosić na najbliższym ___ policji.',
    'posterunku | przystanku | parkingu',
  ],
  czekolada: [
    'Ulubiona tabliczka mlecznej ___ rozpuściła się w kieszeni i teraz mam słodkie, brązowe palce.',
    'czekolady | plasteliny | farby',
  ],
  nadzór: [
    'Małe dzieci mogą się kąpać tylko pod ___ dorosłych, ktoś musi ich cały czas pilnować.',
    'nadzorem | pretekstem | adresem',
  ],
  narodzenie: [
    'Grudniowe święta, gdy stoi choinka i śpiewa się kolędy, to Boże ___.',
    'Narodzenie | Ciało | Miłosierdzie',
  ],
  łącznie: [
    'Rano jechałem godzinę, po południu drugą, więc ___ spędziłem w autobusie dwie godziny.',
    'łącznie | średnio | najwyżej',
  ],
  telefoniczny: [
    'Nie musisz przychodzić do przychodni, lekarz udzieli porady ___, wystarczy odebrać.',
    'telefonicznej | pisemnej | osobistej',
  ],
  przeżycie: [
    'Lot balonem to było niezapomniane ___, do dziś to wspominam.',
    'przeżycie | zamówienie | skierowanie',
  ],
  kawał: [
    'Znasz ten ___? Przychodzi baba do lekarza, a lekarz też baba.',
    'kawał | przepis | adres',
  ],
  prowincja: [
    'Wolę małe miasteczko z dala od stolicy: życie na ___ płynie spokojniej.',
    'prowincji | lotnisku | budowie',
  ],
  przeciwnie: [
    'Nie jestem zmęczony, wręcz ___: po spacerze mam więcej siły niż rano.',
    'przeciwnie | podobnie | częściowo',
  ],
  przedsiębiorstwo: [
    'Wujek pracuje w dużym ___, które produkuje meble i zatrudnia trzysta osób.',
    'przedsiębiorstwie | przedszkolu | muzeum',
  ],
  tryb: [
    'W kinie proszę przełączyć telefon w ___ cichy, żeby nikomu nie dzwonił.',
    'tryb | kolor | język',
  ],
  delikatnie: [
    'Niemowlę trzeba brać na ręce bardzo ___, bo jest malutkie i kruche.',
    'delikatnie | gwałtownie | niedbale',
  ],
  turysta: [
    'Na rynku ___ z mapą i aparatem zapytał mnie, gdzie jest stary zamek.',
    'turysta | listonosz | sprzedawca',
  ],
  kraina: [
    'Bajka opowiada o dalekiej ___, w której rosną drzewa z piernika.',
    'krainie | kuchni | piwnicy',
  ],
  lokal: [
    'Chcemy otworzyć małą piekarnię, więc szukamy ___ do wynajęcia przy rynku.',
    'lokalu | tarasu | basenu',
  ],
  wstawić: [
    'Kupiliśmy kwiaty, więc trzeba je szybko ___ do wazonu z wodą.',
    'wstawić | wsypać | wlać',
  ],
  farma: [
    'W Australii zwiedziliśmy ogromną ___, na której hoduje się dziesięć tysięcy owiec.',
    'farmę | plażę | autostradę',
  ],
  deska: [
    'Żeby zrobić półkę, trzeba przyciąć piłą długą ___ i przykręcić ją do ściany.',
    'deskę | linę | cegłę',
  ],
  filmik: [
    'Córka nagrała telefonem krótki ___ ze śpiewającym psem i wysłała go babci.',
    'filmik | liścik | pamiętnik',
  ],
  pustynia: [
    'Na ___ przez cały rok prawie nie pada i wszędzie widać tylko piasek.',
    'pustyni | bagnie | lodowisku',
  ],
  ambasador: [
    'Nasz kraj w tamtym państwie reprezentuje ___, który kieruje ambasadą.',
    'ambasador | burmistrz | dyrektor',
  ],
  tlen: ['Rośliny w dzień oddają do powietrza ___, którym oddychamy.', 'tlen | dym | kurz'],
};

export const signs: Record<string, Sign> = {
  olej: 'mdi:oil',
  oczyścić: 'mdi:vacuum',
  trawa: 'mdi:mower-on',
  zamknięcie: 'mdi:window-closed',
  kapelusz: 'mdi:fedora',
  wyczuwać: 'mdi:motion-sensor',
  substancja: 'mdi:flask-round-bottom-empty',
  muzyk: 'mdi:saxophone',
  chemia: 'mdi:periodic-table',
  niewłaściwy: 'mdi:close',
  statystyka: 'mdi:scatter-plot',
  mokry: 'mdi:wiper-wash',
  zbiornik: 'mdi:propane-tank',
  telefoniczny: 'mdi:phone',
  wstawić: 'mdi:download-box',
  farma: 'mdi:silo',
  deska: 'mdi:hand-saw',
  filmik: 'mdi:video-box',
  tlen: 'mdi:gas-cylinder',
};
