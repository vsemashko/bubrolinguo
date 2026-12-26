import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'boleć',
    'болеть (о части тела)',
    'to hurt, to ache',
    'Po przeprowadzce *bolą* mnie mięśnie, o których nie wiedziałam.',
    { like: ['zranić'] }
  ),
  noun(
    'los',
    'судьба, участь; лотерейный билет',
    'fate, a lottery ticket',
    '*Los* chciał, że jedyne wolne miejsce było obok szefa.',
    { also: ['przeznaczenie', 'dola'] }
  ),
  noun(
    'pole',
    'поле',
    'a field',
    'Za domem jest *pole*, na którym rośnie rzepak i jedna zgubiona piłka.',
    { like: ['łąka', 'boisko', 'dziedzina'] }
  ),
  verb(
    'służyć',
    'служить; идти на пользу',
    'to serve, to be good for',
    'Stary stół *służy* nam za biurko, deskę do prasowania i schron dla psa.',
    { like: ['podać', 'obsługiwać'] }
  ),
  noun(
    'wyjście',
    'выход',
    'an exit, a way out',
    '*Wyjście* jest po lewej, ale najpierw trzeba znaleźć kurtkę.',
    { like: ['rozwiązanie', 'wyjazd'] }
  ),
  other(
    'niezły',
    'неплохой, довольно хороший',
    'not bad, pretty good',
    'To *niezły* pomysł, tylko kto to potem posprząta?',
    { also: ['całkiem dobry'], like: ['dobry', 'nieźle'] }
  ),
  noun(
    'mistrz',
    'мастер своего дела; чемпион',
    'a master, a champion',
    'Mój wujek to *mistrz* grilla: nikt nie przypala kiełbasy tak równo.',
    { also: ['czempion'], like: ['fachowiec', 'złota rączka', 'opanować'] }
  ),
  noun(
    'postać',
    'фигура; персонаж',
    'a figure, a character',
    'Główna *postać* tego serialu je przez cały czas i wcale nie tyje.',
    { like: ['bohater', 'charakter'] }
  ),
  noun(
    'wiara',
    'вера',
    'faith, belief',
    'Trzeba mieć dużo *wiary*, żeby kupić białą kanapę przy trójce dzieci.',
    { like: ['zaufanie'] }
  ),
  noun(
    'drzewo',
    'дерево (растение)',
    'a tree',
    'Kot siedzi na *drzewie* i czeka, aż ktoś przyniesie drabinę.',
    { like: ['roślina', 'drewno'] }
  ),
  other(
    'szybki',
    'быстрый, скорый',
    'fast, quick',
    'To był *szybki* obiad: otworzyłam lodówkę i zjadłam, co widziałam.',
    { also: ['prędki'], like: ['szybko', 'post'] }
  ),
  noun(
    'internet',
    'интернет',
    'the internet',
    'W domku nad jeziorem nie ma *internetu*, więc wszyscy nagle rozmawiają.',
    { like: ['sieć', 'internetowy'] }
  ),
  noun('park', 'парк', 'a park', 'Biegam w *parku* we wtorki, a w pozostałe dni o tym opowiadam.', {
    like: ['zaparkować'],
  }),
  noun(
    'jednostka',
    'единица; личность, особь',
    'a unit, an individual',
    'Metr to *jednostka* długości, a „chwila” to jednostka czasu pana hydraulika.',
    { like: ['tożsamość', 'osobowość', 'pojedynczy', 'indywidualny'] }
  ),
  other(
    'obecny',
    'присутствующий; нынешний',
    'present, current',
    '*Obecny* grafik jest bardzo sprawiedliwy: wszyscy narzekają po równo.',
    {
      also: ['teraźniejszy', 'aktualny'],
      like: ['aktualny', 'przedstawić', 'prezent', 'prezentować'],
    }
  ),
  verb(
    'powstać',
    'возникнуть, появиться; восстать',
    'to arise, to be created',
    'W miejscu kina *powstał* parking, a w miejscu parkingu powstanie kino.',
    { like: ['pojawić się', 'ukazać się'], pair: 'powstawać' }
  ),
  other(
    'straszny',
    'страшный, ужасный',
    'terrible, scary',
    'Mam *straszny* bałagan w szafie, ale drzwi się jeszcze domykają.',
    { like: ['okropny'] }
  ),
  noun(
    'palec',
    'палец',
    'a finger, a toe',
    'Skaleczyłem *palec* kartką i teraz opowiadam o tym każdemu.',
    { like: ['paznokieć'] }
  ),
  other(
    'wobec',
    'по отношению к; перед лицом',
    'towards, in the face of',
    'Teodor jest uczciwy *wobec* wszystkich, nawet wobec automatu z biletami.'
  ),
  noun(
    'dostęp',
    'доступ',
    'access',
    'Kot ma *dostęp* do każdego pokoju, a ja nawet do własnego fotela nie.'
  ),
  noun(
    'partia',
    'партия (политическая; в игре)',
    'a political party, a game',
    'Przegrałem trzy *partie* szachów z dziadkiem, który cały czas drzemał.',
    { like: ['gra'] }
  ),
  verb(
    'odbyć się',
    'состояться, пройти',
    'to take place, to be held',
    'Zebranie *odbyło się* bez kłótni, bo nikt nie przyszedł.',
    { like: ['minąć', 'przejść'], pair: 'odbywać się' }
  ),
  noun('okno', 'окно', 'a window', 'Umyłam *okno* i teraz sąsiad może mi machać bez przeszkód.', {
    like: ['okienko'],
  }),
  noun(
    'stacja',
    'станция; заправка',
    'a station, a petrol station',
    'Wysiadam na następnej *stacji*, o ile się nie zagadam.',
    { like: ['przystanek'] }
  ),
  verb(
    'wyciągnąć',
    'вытащить, достать; вытянуть',
    'to pull out, to stretch out',
    '*Wyciągnęłam* z torby klucze, paragony i łyżkę. Łyżki nie szukałam.',
    { also: ['wydostać'], like: ['wyjąć', 'wycofać się'], pair: 'wyciągać' }
  ),
  noun(
    'obrona',
    'защита, оборона',
    'defence',
    'W *obronie* kota powiem tylko, że wazon stał bardzo blisko brzegu.',
    { like: ['bezpieczeństwo', 'ochrona', 'zabezpieczenie'] }
  ),
  verb(
    'uderzyć',
    'ударить',
    'to hit, to strike',
    '*Uderzyłem* się w kolano o stół, który stoi tam od pięciu lat.',
    { also: ['walnąć'], like: ['trafić', 'uderzenie'], pair: 'uderzać' }
  ),
  noun(
    'dziewczynka',
    'девочка',
    'a little girl',
    '*Dziewczynka* z parteru sprzedaje sąsiadom rysunki, a płacić trzeba od razu.'
  ),
  noun(
    'znajomy',
    'знакомый (человек)',
    'an acquaintance, a friend',
    'Mam *znajomego*, który zna się na wszystkim oprócz tego, o co pytam.',
    { like: ['sąsiad', 'współpracownik', 'znajomość'] }
  ),
  noun(
    'tekst',
    'текст',
    'a text, a piece of writing',
    'Napisałam *tekst* życzeń: dwa zdania i cztery godziny poprawek.',
    { like: ['artykuł'] }
  ),
  noun(
    'żart',
    'шутка',
    'a joke',
    'Szef opowiada ten *żart* co tydzień, a zespół co tydzień ćwiczy śmiech.',
    { also: ['dowcip', 'kawał'], like: ['żartować'] }
  ),
  verb(
    'śpiewać',
    'петь',
    'to sing',
    'Pod prysznicem *śpiewam* jak gwiazda, dlatego nie zapraszam krytyków.',
    { pair: 'zaśpiewać' }
  ),
  other(
    'krótki',
    'короткий; недолгий',
    'short, brief',
    'To będzie *krótkie* zebranie, mam tylko czterdzieści slajdów.',
    { like: ['niski', 'krótko'] }
  ),
  verb(
    'uczynić',
    'сделать (кем-то, каким-то), совершить',
    'to render, to make (formal)',
    'Jeden kaloryfer potrafi *uczynić* z chłodnej piwnicy bardzo miłe biuro.',
    { like: ['robić', 'dokonać'], pair: 'czynić' }
  ),
  other(
    'niby',
    'якобы, вроде бы; как будто',
    'supposedly, as if',
    '*Niby* jestem na diecie, a czekolady w szufladzie ciągle ubywa.',
    { also: ['jakoby', 'rzekomo'], like: ['podobno', 'jakby', 'niczym'] }
  ),
  verb(
    'dokonać',
    'совершить, осуществить',
    'to accomplish, to carry out',
    '*Dokonałem* wielkiego czynu: znalazłem pokrywkę do pudełka.',
    { like: ['robić', 'osiągnąć', 'uczynić', 'popełnić', 'przeprowadzić'], pair: 'dokonywać' }
  ),
  noun(
    'organizacja',
    'организация',
    'an organisation',
    '*Organizacja* wyjazdu to głównie pytanie, kto ma bilety.',
    { like: ['zespół'] }
  ),
  noun(
    'niebo',
    'небо',
    'the sky',
    'Na *niebie* nie ma ani chmurki, więc oczywiście wziąłem parasol.'
  ),
  noun(
    'kawałek',
    'кусок, кусочек',
    'a piece, a bit',
    'Poproszę mały *kawałek* tortu. Ten większy to dla mnie mały.',
    { also: ['kęs'], like: ['część', 'sztuka', 'trochę'] }
  ),
  noun('pamięć', 'память', 'memory', 'Mam świetną *pamięć* do cen pączków, a gorszą do haseł.', {
    like: ['wspomnienie'],
  }),
  verb(
    'popełnić',
    'совершить (ошибку, проступок)',
    'to commit, to make (a mistake)',
    '*Popełniłam* błąd: zapytałam profesora „jak tam badania?” za pięć piąta.',
    { like: ['dokonać', 'uczynić', 'robić', 'zaangażować się'], pair: 'popełniać' }
  ),
  verb(
    'nadejść',
    'наступить, прийти (о моменте)',
    'to come, to arrive (of a time)',
    '*Nadeszła* wielka chwila: ciasto trzeba wyjąć z formy.',
    {
      also: ['nastać'],
      like: ['zbliżyć się', 'przyjść', 'przyjechać', 'przybyć', 'wpłynąć'],
      pair: 'nadchodzić',
    }
  ),
  noun(
    'hotel',
    'гостиница, отель',
    'a hotel',
    'W *hotelu* śniadanie jest do dziesiątej, więc o dziewiątej pięćdziesiąt wszyscy biegną.',
    { like: ['schronisko', 'nocleg'] }
  ),
  other(
    'zatem',
    'следовательно, итак',
    'therefore, so then',
    'Lodówka jest pusta, *zatem* dzisiejsza kolacja odbędzie się na mieście.',
    { also: ['więc', 'wobec tego'], like: ['czyli'] }
  ),
  noun(
    'przyjęcie',
    'приём гостей, банкет; принятие',
    'a party, a reception; acceptance',
    '*Przyjęcie* było udane: ostatni goście wyszli w porze śniadania.',
    { like: ['impreza', 'uroczystość', 'zabawa', 'odbiór'] }
  ),
  verb(
    'zadać',
    'задать (вопрос, урок)',
    'to ask (a question), to set (homework)',
    '*Zadałem* jedno krótkie pytanie i zebranie trwało godzinę dłużej.',
    { like: ['pytać', 'zajść', 'zestaw', 'wyznaczyć'], pair: 'zadawać' }
  ),
  verb(
    'odwiedzić',
    'навестить, посетить',
    'to visit, to call on',
    'W niedzielę *odwiedzę* babcię i wrócę z pięcioma słoikami.',
    { like: ['zwiedzać'], pair: 'odwiedzać' }
  ),
  noun(
    'ilość',
    'количество (неисчисляемое)',
    'an amount, a quantity',
    '*Ilość* prania w tym domu przeczy wszelkim prawom fizyki.',
    { like: ['liczba'] }
  ),
  noun(
    'łódź',
    'лодка',
    'a boat',
    'Wypożyczyliśmy *łódź* na godzinę i po dwóch wciąż szukaliśmy brzegu.',
    { also: ['łódka'], like: ['prom'] }
  ),
  noun(
    'komputer',
    'компьютер',
    'a computer',
    'Mój *komputer* myśli tak długo, że zdążę zaparzyć herbatę i ją wypić.',
    { like: ['urządzenie', 'sprzęt', 'komputerowy'] }
  ),
  other(
    'obecnie',
    'в настоящее время',
    'at present, currently',
    '*Obecnie* uczę się gotować, więc zapraszam dopiero w przyszłym roku.',
    { also: ['aktualnie'], like: ['na razie', 'tymczasem', 'aktualnie'] }
  ),
  noun(
    'baza',
    'база; основа',
    'a base, a database',
    'Mam w telefonie całą *bazę* przepisów, a na kolację znowu są kanapki.',
    { like: ['ośrodek'] }
  ),
  verb(
    'zdecydować',
    'решить, принять решение',
    'to decide',
    'Nie mogę się *zdecydować* na film, a popcorn się kończy.',
    { also: ['postanowić'], like: ['postanowić', 'rozwiązać'], pair: 'decydować' }
  ),
  verb(
    'oczekiwać',
    'ожидать, требовать от кого-то',
    'to expect',
    'Szef *oczekuje* entuzjazmu w poniedziałek o ósmej rano.',
    { like: ['spodziewać się', 'wymagać'] }
  ),
  verb(
    'zmusić',
    'заставить, принудить',
    'to force, to make somebody do',
    'Deszcz *zmusił* nas do czytania instrukcji od gry.',
    { also: ['przymusić'], like: ['siła'], pair: 'zmuszać' }
  ),
  noun('wróg', 'враг', 'an enemy', 'Budzik to mój osobisty *wróg*, chociaż sam go nastawiam.', {
    also: ['nieprzyjaciel'],
    like: ['przeciwnik'],
  }),
  noun(
    'gazeta',
    'газета',
    'a newspaper',
    'Pan Rudek czyta *gazetę* od deski do deski, z przerwą na drzemkę w środku.',
    { like: ['czasopismo'] }
  ),
  noun(
    'energia',
    'энергия; бодрость, силы',
    'energy',
    'Dzieci mają tyle *energii*, że można by nimi ogrzać blok.',
    { like: ['siła', 'prąd'] }
  ),
  other(
    'do widzenia',
    'до свидания',
    'goodbye',
    '„*Do widzenia*”, mówię sąsiadce i jeszcze pół godziny stoimy w drzwiach.',
    { also: ['do zobaczenia'], like: ['żegnać się'] }
  ),
  other(
    'społeczny',
    'общественный, социальный',
    'social',
    'Sprzątanie klatki to u nas czyn *społeczny*: wszyscy popierają, nikt nie przychodzi.'
  ),
  noun(
    'sekunda',
    'секунда',
    'a second',
    'Poczekaj *sekundę*, tylko znajdę klucze, telefon, portfel i drugi but.',
    { like: ['chwila', 'drugi'] }
  ),
  noun(
    'raport',
    'отчёт, рапорт',
    'a report',
    'Napisałam *raport* w godzinę, a tytuł wymyślałam przez dwie.',
    { also: ['sprawozdanie'], like: ['zgłosić', 'relacja'] }
  ),
  other(
    'wszelki',
    'всякий, любой',
    'every kind of, all possible',
    'Życzę wam *wszelkiej* pomyślności i działającej windy.',
    { like: ['każdy'] }
  ),
  other(
    'sporo',
    'немало, довольно много',
    'quite a lot',
    'Zostało *sporo* zupy, więc mamy obiad do czwartku.',
    { also: ['niemało'], like: ['dość', 'mnóstwo'] }
  ),
];

export const gaps: Record<string, Gap> = {
  boleć: [
    'Dentysta zapytał, czy ___, i od razu dał mi drugie znieczulenie.',
    'boli | swędzi | smakuje',
  ],
  los: [
    'Kupiłem ___ na loterię i już w myślach urządzam willę nad morzem.',
    'los | znaczek | paragon',
  ],
  pole: [
    'W formularzu zostało jedno puste ___: numer telefonu. Proszę je uzupełnić.',
    'pole | hasło | zdanie',
  ],
  służyć: [
    'Ten czerwony przycisk ___ do wyłączania alarmu, proszę go zapamiętać.',
    'służy | należy | pasuje',
  ],
  wyjście: [
    'Przepraszam, którędy do ___? Nic nie kupuję, chcę tylko wydostać się na ulicę.',
    'wyjścia | kasy | przymierzalni',
  ],
  niezły: [
    'Zupa wyszła ___, nawet goście poprosili o dokładkę.',
    'niezła | przesolona | przypalona',
  ],
  mistrz: [
    'Teodor wygrał wszystkie partie i został ___ miasta w szachach.',
    'mistrzem | kibicem | sędzią',
  ],
  postać: [
    'Moja ulubiona ___ w tej bajce to smok, który boi się ciemności.',
    'postać | piosenka | okładka',
  ],
  wiara: [
    'Trener nie traci ___ w nas i mówi, że tym razem na pewno wygramy.',
    'wiary | cierpliwości | pamięci',
  ],
  drzewo: [
    'Usiądźmy pod ___, bo słońce pali, a tam jest dużo cienia.',
    'drzewem | lampą | prysznicem',
  ],
  szybki: [
    'Ten pociąg jest naprawdę ___: z Warszawy do Gdańska jedzie niecałe trzy godziny.',
    'szybki | wolny | zatłoczony',
  ],
  internet: [
    'Rozkład pociągów sprawdzam w ___, wystarczy telefon i zasięg.',
    'internecie | słowniku | bibliotece',
  ],
  park: ['Chodźmy na spacer do ___, tam są alejki, ławki i kaczki.', 'parku | banku | kina'],
  jednostka: ['Kilogram to ___ masy, a metr – długości.', 'jednostka | siła | cena'],
  obecny: [
    'Na zebraniu byli ___ prawie wszyscy lokatorzy, zabrakło tylko pana Rudka.',
    'obecni | nieobecni | samotni',
  ],
  powstać: [
    'Ten most ___ sto lat temu i do dziś jeżdżą po nim tramwaje.',
    'powstał | spłonął | zniknął',
  ],
  straszny: [
    'Ten film był tak ___, że oglądałam go spod koca, przy zapalonym świetle.',
    'straszny | nudny | krótki',
  ],
  palec: [
    'Zacięłam się nożem w ___ i nie mogę teraz pisać na klawiaturze.',
    'palec | ucho | kolano',
  ],
  wobec: ['Bądź szczery ___ mnie: ten kapelusz naprawdę mi pasuje?', 'wobec | obok | według'],
  dostęp: [
    'Nie mam ___ do konta, bo po raz trzeci wpisałem złe hasło.',
    'dostępu | rachunku | paragonu',
  ],
  partia: ['W wyborach startuje kilka ___, każda z innym programem.', 'partii | drużyn | klas'],
  'odbyć się': [
    'Z powodu ulewy festyn nie ___ w sobotę, organizatorzy przenieśli go na niedzielę.',
    'odbędzie się | zmieni się | spóźni się',
  ],
  okno: [
    'Otwórz ___, bo w kuchni jest pełno dymu po mojej jajecznicy.',
    'okno | szufladę | lodówkę',
  ],
  stacja: ['Kończy nam się benzyna, zjedź na najbliższą ___.', 'stację | pocztę | siłownię'],
  wyciągnąć: [
    'Nie mogę ___ korka z butelki, pożyczysz mi korkociąg?',
    'wyciągnąć | zakręcić | umyć',
  ],
  obrona: [
    'Nasza drużyna ma słabą ___, dlatego przeciwnicy strzelili aż pięć bramek.',
    'obronę | piłkę | koszulkę',
  ],
  uderzyć: [
    'Nie zauważyłam niskiej belki i ___ się w głowę, aż zobaczyłam gwiazdy.',
    'uderzyłam | podrapałam | pogłaskałam',
  ],
  dziewczynka: [
    'Ta ___ ma dopiero sześć lat, a już sama czyta bajki młodszemu bratu.',
    'dziewczynka | teściowa | pielęgniarka',
  ],
  znajomy: [
    'To nie jest mój przyjaciel, tylko dalszy ___: mówimy sobie cześć na przystanku.',
    'znajomy | zięć | wróg',
  ],
  tekst: [
    'Proszę uważnie przeczytać ___, a potem odpowiedzieć na pytania pod spodem.',
    'tekst | obraz | dźwięk',
  ],
  żart: [
    'Powiedział to poważnym tonem, ale to był tylko ___ i zaraz sam się roześmiał.',
    'żart | rozkaz | protest',
  ],
  śpiewać: [
    'Bociana potrafi tak głośno ___ wysokie nuty, że w kuchni drżą szklanki.',
    'śpiewać | czytać | rysować',
  ],
  krótki: [
    'Te spodnie są dla mnie za ___, widać mi całe skarpetki.',
    'krótkie | szerokie | ciepłe',
  ],
  uczynić: [
    'Nowa winda ma ___ życie starszych mieszkańców łatwiejszym.',
    'uczynić | nazwać | ogłosić',
  ],
  niby: ['Kot ___ śpi, ale jednym okiem cały czas pilnuje mojej kanapki.', 'niby | mocno | wcale'],
  dokonać: ['Zanim bank ___ przelewu, poprosi o kod z telefonu.', 'dokona | dotknie | zapomni'],
  organizacja: [
    'Na ___ całego wesela mamy tylko dwa miesiące: sala, orkiestra, goście.',
    'organizację | budowę | naprawę',
  ],
  niebo: ['Po burzy ___ się przejaśniło i znów wyszło słońce.', 'niebo | jezioro | błoto'],
  kawałek: ['Poproszę jeszcze ___ sernika, ale naprawdę cieniutki.', 'kawałek | talerz | kubek'],
  pamięć: [
    'Ten telefon ma za mało ___, nie zmieszczę już ani jednego zdjęcia.',
    'pamięci | uwagi | cierpliwości',
  ],
  popełnić: [
    'Nawet dobry kucharz może czasem ___ błąd i posolić kompot.',
    'popełnić | zauważyć | wybaczyć',
  ],
  nadejść: [
    'Wreszcie ___ wiosna: topnieje śnieg i kwitną pierwsze krokusy.',
    'nadeszła | minęła | zniknęła',
  ],
  hotel: [
    'Na jedną noc zarezerwowaliśmy pokój w ___ obok dworca, z recepcją i śniadaniem.',
    'hotelu | muzeum | banku',
  ],
  zatem: ['Wszyscy już są i mają kawę, ___ możemy zaczynać zebranie.', 'zatem | chociaż | dopóki'],
  przyjęcie: [
    'Po ślubie będzie małe ___ w restauracji, z tortem i tańcami.',
    'przyjęcie | badanie | zebranie',
  ],
  zadać: [
    'Czy mogę panu ___ pytanie? Nie wiem, gdzie jest peron trzeci.',
    'zadać | opowiedzieć | podpisać',
  ],
  odwiedzić: [
    'Obiecałam, że ___ ciocię w szpitalu i zaniosę jej gazety.',
    'odwiedzę | wyprzedzę | pominę',
  ],
  ilość: [
    'Do tego sosu dodaj tylko niewielką ___ soli, bo ser jest już słony.',
    'ilość | wartość | wysokość',
  ],
  łódź: [
    'Przez jezioro popłynęliśmy starą ___, a wiosłował oczywiście Teodor.',
    'łodzią | ławką | hulajnogą',
  ],
  komputer: [
    'W pracy przez osiem godzin piszę na ___ i wieczorem bolą mnie oczy.',
    'komputerze | drukarce | ładowarce',
  ],
  obecnie: [
    'Dawniej w tym budynku było kino, a ___ mieści się tu przychodnia.',
    'obecnie | wkrótce | niedawno',
  ],
  baza: [
    'Pani w przychodni mówi, że nie ma mnie w ___ pacjentów, choć leczę się tu od lat.',
    'bazie | szatni | windzie',
  ],
  zdecydować: [
    'Tak długo nie mogłam się ___, który tort wziąć, że cukiernię zamknęli.',
    'zdecydować | nadziwić | wygadać',
  ],
  oczekiwać: [
    'Goście od godziny ___ obiadu, a ja dopiero obieram ziemniaki.',
    'oczekują | żałują | odmawiają',
  ],
  zmusić: [
    'Nikt cię nie ___ do jedzenia tej zupy, możesz ją spokojnie zostawić.',
    'zmusza | zniechęca | porównuje',
  ],
  wróg: [
    'Kiedyś byli przyjaciółmi, a dziś są największymi ___: nawet nie mówią sobie dzień dobry.',
    'wrogami | kolegami | kibicami',
  ],
  gazeta: [
    'Dziadek rozwiązuje krzyżówkę w porannej ___, a wiadomości nawet nie czyta.',
    'gazecie | audycji | kawie',
  ],
  energia: [
    'Po urlopie mam tyle ___, że od rana mogłabym przenosić szafy.',
    'energii | strachu | żalu',
  ],
  'do widzenia': [
    'Wychodząc z urzędu, powiedziałem uprzejmie: „___” i zamknąłem za sobą drzwi.',
    'do widzenia | dzień dobry | smacznego',
  ],
  społeczny: [
    'Starsza sąsiadka nie radzi sobie sama, więc zadzwoniliśmy do ośrodka pomocy ___.',
    'społecznej | drogowej | technicznej',
  ],
  sekunda: [
    'Minuta ma sześćdziesiąt ___, a mnie i tak zawsze brakuje jednej.',
    'sekund | godzin | dni',
  ],
  raport: [
    'Do piątku muszę napisać ___ z wyników sprzedaży dla dyrekcji.',
    'raport | przepis | wiersz',
  ],
  wszelki: [
    'Jedziemy w góry, więc na ___ wypadek pakuję latarkę i plaster.',
    'wszelki | żaden | pierwszy',
  ],
  sporo: [
    'Do egzaminu zostało jeszcze ___ czasu, zdążymy spokojnie wszystko powtórzyć.',
    'sporo | mało | niewiele',
  ],
};

export const signs: Record<string, Sign> = {
  wiara: 'mdi:cross',
  szybki: 'mdi:truck-fast',
  internet: 'mdi:web',
  straszny: 'mdi:halloween',
  dostęp: 'mdi:key-arrow-right',
  stacja: 'mdi:gas-station-in-use',
  tekst: 'mdi:image-text',
  śpiewać: 'mdi:music-note-quarter',
  niebo: 'mdi:weather-partly-cloudy',
  kawałek: 'mdi:circle-slice-2',
  pamięć: 'mdi:memory',
  przyjęcie: 'mdi:buffet',
  odwiedzić: 'mdi:doorbell',
  ilość: 'mdi:counter',
  łódź: 'mdi:oar',
  komputer: 'mdi:desktop-tower-monitor',
  baza: 'mdi:server',
  energia: 'mdi:transmission-tower',
};
