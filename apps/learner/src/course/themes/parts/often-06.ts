import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'szpital',
    'больница',
    'a hospital',
    'Autobus numer pięć jedzie prosto pod *szpital*, więc z wizytą nie ma kłopotu.',
    { like: ['przychodnia', 'klinika'] }
  ),
  verb(
    'przyjechać',
    'приехать, приезжать',
    'to come, to arrive (by vehicle)',
    'Ciocia *przyjechała* na weekend z trzema walizkami. Weekend trwa już drugi tydzień.',
    {
      also: ['przybyć'],
      like: ['dojechać', 'dotrzeć', 'nadejść', 'przybyć', 'wpłynąć'],
      pair: 'przyjeżdżać',
    }
  ),
  verb(
    'okazać się',
    'оказаться (на поверку)',
    'to turn out',
    'Tajemniczy hałas w kuchni *okazał się* lodówką, która śpiewa po nocach.',
    { pair: 'okazywać się' }
  ),
  noun(
    'biuro',
    'офис, контора, бюро',
    'an office',
    'W *biurze* mamy dwa ekspresy do kawy i jedno działające gniazdko.'
  ),
  noun(
    'udział',
    'участие; доля',
    'participation, a share',
    '*Udział* w biegu jest darmowy. Płaci się dopiero następnego dnia, zakwasami.',
    { like: ['udostępnić'] }
  ),
  noun(
    'typ',
    'тип, вид',
    'a type, a kind',
    'To nie jest mój *typ* wakacji: leżę, a po godzinie pytam, co dalej.',
    { like: ['rodzaj', 'gatunek', 'widok', 'życzliwy', 'dobry', 'miły'] }
  ),
  other(
    'blisko',
    'близко; почти (о числе)',
    'near, close; nearly',
    'Do piekarni mam *blisko*, więc o siódmej stoję tam w piżamie pod płaszczem.',
    { also: ['niedaleko'], like: ['obok', 'niedaleko', 'prawie', 'około', 'niemal', 'zamknąć'] }
  ),
  other(
    'super',
    'супер, отлично; классный',
    'great, super',
    'Masz wolne w piątek? *Super*, to ty niesiesz namiot, a ja humor.',
    {
      also: ['świetnie', 'świetny', 'ekstra'],
      like: ['doskonały', 'fantastyczny', 'doskonale', 'fajny', 'wielki', 'wspaniale'],
    }
  ),
  verb(
    'pozostać',
    'остаться (в каком-то состоянии)',
    'to remain',
    'Zamek padł, mury runęły, tylko toaleta w wieży *pozostała* na swoim miejscu.',
    { also: ['zostać'], like: ['zostać'], pair: 'pozostawać' }
  ),
  noun(
    'projekt',
    'проект',
    'a project, a design, a draft',
    'Mój *projekt* na weekend to skręcić szafę i nie płakać nad instrukcją.',
    { like: ['plan', 'zaprojektować'] }
  ),
  noun(
    'noga',
    'нога; ножка (мебели)',
    'a leg',
    'Stół ma trzy zdrowe *nogi*, a pod czwartą leży słownik.',
    { like: ['stopa'] }
  ),
  verb(
    'trafić',
    'попасть',
    'to hit, to get somewhere',
    'Nie *trafiłem* kluczem do zamka, bo to był zamek sąsiada.',
    { like: ['uderzyć'], pair: 'trafiać' }
  ),
  noun(
    'muzyka',
    'музыка',
    'music',
    'Kiedy sąsiad włącza *muzykę*, moje szklanki tańczą na półce.',
    { like: ['muzyczny'] }
  ),
  verb(
    'pić',
    'пить, выпить',
    'to drink',
    'Profesor *pije* wczorajszą herbatę i chwali, że wreszcie nie parzy.',
    { like: ['napić się', 'napój'], pair: 'wypić' }
  ),
  verb(
    'spędzić',
    'провести (время)',
    'to spend (time)',
    '*Spędziliśmy* urlop pod namiotem: cztery dni padało, a piątego zwijaliśmy namiot.',
    { like: ['przeprowadzić'], pair: 'spędzać' }
  ),
  noun(
    'kościół',
    'церковь, костёл',
    'a church',
    'Spotkajmy się przed *kościołem*: ma wysoką wieżę i nawet ty ją znajdziesz.',
    { like: ['świątynia'] }
  ),
  verb(
    'wykorzystać',
    'использовать (с толком)',
    'to make use of',
    '*Wykorzystałam* stary sweter na legowisko dla psa, a pies i tak wolał kanapę.',
    { also: ['użyć', 'spożytkować'], like: ['użyć', 'korzystać'], pair: 'wykorzystywać' }
  ),
  noun(
    'nazwisko',
    'фамилия',
    'a surname',
    'Moje *nazwisko* każdy urzędnik czyta inaczej, a ja reaguję już na każdą wersję.'
  ),
  other(
    'mimo',
    'несмотря на',
    'despite',
    '*Mimo* deszczu pan Rudek podlał ogródek, bo był wtorek.',
    { also: ['pomimo'], like: ['wbrew', 'chociaż'] }
  ),
  noun(
    'ochrona',
    'охрана, защита',
    'protection, security',
    '*Ochrona* w sklepie patrzy na mój plecak, a w nim tylko bułka z domu.',
    { like: ['zabezpieczenie', 'bezpieczeństwo', 'obrona'] }
  ),
  noun(
    'budynek',
    'здание',
    'a building',
    'Nowy *budynek* ma dziesięć pięter, jedną windę i stu cierpliwych lokatorów.',
    { like: ['dom'] }
  ),
  other(
    'szczęśliwy',
    'счастливый',
    'happy, lucky',
    'Pies jest *szczęśliwy*: dostał patyk większy od siebie i próbuje wejść z nim do domu.',
    { like: ['zadowolony'] }
  ),
  noun(
    'moc',
    'мощность; сила (власти, слов)',
    'power',
    'Ładowarka ma małą *moc*, więc telefon ładuje się od śniadania do kolacji.',
    { like: ['siła', 'władza'] }
  ),
  noun(
    'członek',
    'член (клуба, семьи)',
    'a member',
    'Jestem *członkiem* klubu biegacza i na zebraniach pilnuję ciastek.'
  ),
  noun(
    'potrzeba',
    'потребность, нужда',
    'a need',
    'Kaktus ma proste *potrzeby*: dużo słońca, łyk wody i święty spokój.',
    { like: ['potrzebować'] }
  ),
  other(
    'parę',
    'пара, несколько',
    'a couple, a few',
    '„Za *parę* minut wychodzę” – powiedziałam i usiadłam do serialu.',
    { also: ['kilka'], like: ['kilka', 'nieco', 'para', 'dwójka', 'mało'] }
  ),
  noun(
    'sklep',
    'магазин',
    'a shop',
    'Idę do *sklepu* po mleko i wracam ze wszystkim oprócz mleka.'
  ),
  verb(
    'zdobyć',
    'добыть, завоевать, получить с трудом',
    'to win, to obtain',
    'Nasza drużyna *zdobyła* medal za udział i świętuje, jakby był złoty.',
    { like: ['uzyskać', 'zyskać', 'osiągnąć', 'wygrać'], pair: 'zdobywać' }
  ),
  other(
    'oto',
    'вот (торжественно)',
    'here is, behold',
    'A *oto* nasz nowy odkurzacz: wjechał pod kanapę i tam zamieszkał.',
    { also: ['proszę'], like: ['ujrzeć'] }
  ),
  noun('król', 'король', 'a king', 'W bajce *król* oddaje pół królestwa za skarpetkę do pary.'),
  noun(
    'kolega',
    'приятель, коллега, товарищ',
    'a friend, a colleague',
    '*Kolega* z pracy pożycza ode mnie długopisy i kolekcjonuje je w szufladzie.',
    { like: ['przyjaciel', 'znajomy', 'współpracownik', 'koleżanka'] }
  ),
  verb(
    'zaprosić',
    'пригласить',
    'to invite',
    '*Zaprosiłam* pięć osób na herbatę, a przyszło dwanaście i pies.',
    { pair: 'zapraszać' }
  ),
  other(
    'trudny',
    'трудный, сложный',
    'difficult, hard',
    '*Trudny* jest tylko pierwszy kilometr. No i następne cztery.',
    { also: ['ciężki'], like: ['skomplikowany', 'ciężki', 'twardy', 'ciężko', 'trudno'] }
  ),
  verb(
    'otrzymać',
    'получить (официально)',
    'to receive',
    '*Otrzymaliśmy* pismo z administracji: woda będzie, tylko nie wiadomo kiedy.',
    {
      also: ['dostać'],
      like: ['odebrać', 'uzyskać', 'dostać', 'zyskać', 'przyjąć'],
      pair: 'otrzymywać',
    }
  ),
  other(
    'trzeci',
    'третий',
    'third',
    'Mieszkam na *trzecim* piętrze bez windy i gości zapraszam tylko wytrzymałych.'
  ),
  noun(
    'akcja',
    'акция (кампания); действие фильма',
    'a campaign; the action, the plot',
    '*Akcja* „posprzątaj biurko” trwała u nas pięć minut i skończyła się kawą.',
    { like: ['działanie', 'promocja', 'działka'] }
  ),
  other(
    'przykro',
    'жаль, неприятно (сочувствие)',
    'sorry, sad',
    'Bardzo mi *przykro*, ale ostatni pączek zniknął. Cukier puder na mojej brodzie to przypadek.',
    { like: ['szkoda', 'smutny'] }
  ),
  noun(
    'sens',
    'смысл',
    'sense, meaning, point',
    'Nie ma *sensu* myć okien, kiedy pan z góry trzepie dywan.',
    { like: ['znaczenie', 'poczuć', 'poczucie', 'rozum', 'wyczuwać', 'punkt'] }
  ),
  other(
    'lecz',
    'но, однако (книжное)',
    'but, yet',
    'Chciałem wstać o szóstej, *lecz* kołdra miała inne plany.',
    { also: ['ale', 'jednak'], like: ['ale', 'jednak', 'natomiast', 'jeszcze', 'a'] }
  ),
  noun('jedzenie', 'еда', 'food', 'W lodówce nie ma nic do *jedzenia*, jest za to pięć sosów.', {
    like: ['danie', 'posiłek', 'żywność'],
  }),
  noun(
    'robota',
    'работа, дело (разг.)',
    'work, a job (informal)',
    'Sprzątanie piwnicy to *robota* na trzy weekendy i jednego szwagra.',
    {
      also: ['praca'],
      like: [
        'praca',
        'zadanie',
        'interes',
        'biznes',
        'akta',
        'zajęcie',
        'działać',
        'dzieło',
        'pracować',
        'zlecenie',
      ],
    }
  ),
  other(
    'choć',
    'хоть, хотя бы; пусть и',
    'though, at least',
    '*Choć* budzik dzwonił trzy razy, wstałem dopiero na zapach jajecznicy.',
    { also: ['chociaż'], like: ['chociaż', 'mimo to', 'przynajmniej'] }
  ),
  other(
    'cokolwiek',
    'что угодно, хоть что-нибудь',
    'anything, whatever',
    'Zjem *cokolwiek*, byle nie zupę, którą sam ugotowałem.',
    { also: ['obojętnie co'], like: ['wszystko mi jedno', 'jakikolwiek'] }
  ),
  noun(
    'lista',
    'список',
    'a list',
    'Zrobiłam *listę* zakupów i zostawiłam ją w domu na widocznym miejscu.'
  ),
  other(
    'ze względu na',
    'из-за, ввиду, по причине',
    'because of, on account of',
    'Spacer odwołany *ze względu na* pogodę i kanapę, która jest bardzo wygodna.',
    { also: ['z powodu'], like: ['z powodu'] }
  ),
  other(
    'jedynie',
    'лишь, всего-навсего',
    'only, merely',
    'Mam *jedynie* dwie ręce, a prosisz, żebym niósł sześć toreb.',
    { also: ['tylko'], like: ['tylko', 'wyłącznie', 'jedyny', 'zaledwie'] }
  ),
  noun(
    'pora',
    'пора, время (для чего-то)',
    'time, season',
    'Najwyższa *pora* umyć okna, bo nie widać, czy pada.',
    { like: ['czas', 'pora roku', 'sezon'] }
  ),
  other(
    'silny',
    'сильный',
    'strong',
    'Mój szwagier jest *silny*: wniósł pralkę na czwarte piętro i nikt mu nie podziękował.',
    { also: ['mocny'], like: ['mocny'] }
  ),
  other(
    'spokojnie',
    'спокойно; не волнуйся',
    'calmly; take it easy',
    '*Spokojnie*, to nie dym, to para z mojego nowego czajnika.'
  ),
  other(
    'łatwo',
    'легко (нетрудно)',
    'easily',
    '*Łatwo* powiedzieć „posprzątam”, trudniej znaleźć pod ubraniami odkurzacz.'
  ),
  noun(
    'teren',
    'территория, местность',
    'grounds, area, terrain',
    'Wiewiórka uważa cały *teren* parku za swój, a nas za dostawców orzechów.',
    { like: ['okolica', 'obszar', 'powierzchnia', 'dziedzina'] }
  ),
  noun(
    'mieszkanie',
    'квартира',
    'a flat, an apartment',
    'Nasze *mieszkanie* ma trzydzieści metrów i na każdym z nich stoi karton.',
    { like: ['kawalerka'] }
  ),
  verb(
    'opuścić',
    'покинуть; пропустить',
    'to leave; to skip',
    'Muzyk *opuścił* salę w przerwie i wrócił dopiero z kebabem.',
    {
      like: ['zostawić', 'pominąć', 'ominąć', 'przegapić', 'odejść', 'pozostawić', 'odpuścić'],
      pair: 'opuszczać',
    }
  ),
  noun(
    'atak',
    'атака, нападение; приступ',
    'an attack, a fit',
    'Pies ruszył do *ataku* na odkurzacz i po minucie schował się za kanapą.',
    { like: ['napad', 'napaść', 'zaatakować', 'dopasować'] }
  ),
  noun(
    'działanie',
    'действие, деятельность',
    'action, activity, effect',
    'Instrukcja opisuje *działanie* budzika, ale nie mówi, jak go polubić.',
    { like: ['akcja', 'działalność', 'skutek', 'wpływ', 'efekt'] }
  ),
  other(
    'poważnie',
    'серьёзно',
    'seriously',
    '*Poważnie* rozważam kupno kota, bo pies nie łapie much.',
    { also: ['na serio'], like: ['naprawdę', 'serio'] }
  ),
  other(
    'całkiem',
    'вполне, совсем',
    'quite, completely',
    'Obiad wyszedł *całkiem* dobry, jeśli zapomnieć, że to miała być zupa.',
    { also: ['zupełnie'], like: ['zupełnie', 'dość', 'całkowicie', 'dosyć', 'w ogóle', 'wcale'] }
  ),
  other('czerwony', 'красный', 'red', 'Włożyłam *czerwony* sweter, żeby tramwaj mnie zauważył.'),
  other(
    'tamten',
    'тот',
    'that one (over there)',
    'Nie ten plecak, tylko *tamten*: ten ma dziurę i cudze nazwisko.'
  ),
  verb(
    'uczyć',
    'учить, преподавать',
    'to teach',
    'Babcia *uczy* mnie lepić pierogi, a ja uczę babcię robić selfie.',
    { like: ['uczyć się'], pair: 'nauczyć' }
  ),
  noun(
    'list',
    'письмо (почтовое)',
    'a letter',
    'Napisałem długi *list* do babci, a babcia odpisała esemesem „ok”.',
    { like: ['pisanie', 'litera'] }
  ),
  other(
    'tak samo',
    'так же, одинаково',
    'the same, just as',
    'Nowy ekspres hałasuje *tak samo* jak stary, tylko kosztował trzy razy więcej.',
    { also: ['identycznie', 'jednakowo'], like: ['podobnie'] }
  ),
  noun(
    'dane',
    'данные (сведения)',
    'data, details',
    'Formularz prosi o *dane* osobowe, a na końcu o ulubiony kolor, na wszelki wypadek.',
    { like: ['informacja'] }
  ),
  verb(
    'woleć',
    'предпочитать',
    'to prefer',
    '*Wolę* schody niż windę, dopóki nie stoję na parterze z zakupami.',
    { like: ['wybierać'] }
  ),
  other(
    'znów',
    'опять, снова',
    'again',
    '*Znów* zgubiłem parasol, czyli wszystko wraca do normy.',
    { also: ['znowu', 'ponownie'], like: ['znowu'] }
  ),
];

export const gaps: Record<string, Gap> = {
  szpital: [
    'Po operacji babcia leżała w ___ tylko trzy dni, a potem lekarz wypisał ją do domu.',
    'szpitalu | urzędzie | hotelu',
  ],
  przyjechać: [
    'Pociąg z ciocią ma ___ o dziewiątej, więc już wychodzę, żeby odebrać ją z peronu.',
    'przyjechać | odjechać | zaspać',
  ],
  'okazać się': [
    'Tanie buty ___ się drogie: po tygodniu odpadła podeszwa i trzeba było kupić drugie.',
    'okazały | nazywały | wydawały',
  ],
  biuro: [
    'Pracuję zdalnie, więc do ___ zaglądam raz w miesiącu, głównie po to, żeby podlać kwiatek na moim biurku.',
    'biura | kina | klubu',
  ],
  udział: [
    'W naszym konkursie na najlepszy sernik wzięło ___ dwanaście osób i jedna bardzo ambitna babcia.',
    'udział | urlop | ślub',
  ],
  typ: [
    'Jaki ___ włosów pan ma: suche, tłuste czy takie, których już prawie nie ma?',
    'typ | kolor | numer',
  ],
  blisko: [
    'Do pracy mam bardzo ___, więc chodzę pieszo i jestem na miejscu w trzy minuty.',
    'blisko | daleko | szeroko',
  ],
  super: [
    'Zdałaś egzamin za pierwszym razem? ___, idziemy to uczcić lodami!',
    'Super | Trudno | Szkoda',
  ],
  pozostać: [
    'Mimo remontu całej ulicy nasza kamienica ___ taka sama: szara i z dziurą w bramie.',
    'pozostała | wyjechała | zniknęła',
  ],
  projekt: [
    'Architekt pokazał nam ___ domu: piękny, tylko nikt nie narysował schodów na piętro.',
    'projekt | adres | numer',
  ],
  noga: [
    'Siedziałem godzinę po turecku i teraz nie czuję lewej ___, więc po herbatę idziesz ty.',
    'nogi | ręki | brwi',
  ],
  trafić: [
    'Dobrze, że mam mapę w telefonie, inaczej nigdy bym do was nie ___: dom stoi za trzema bramami.',
    'trafił | tęsknił | zadzwonił',
  ],
  muzyka: [
    'Do biegania zakładam słuchawki i włączam szybką ___, inaczej po minucie siadam na ławce.',
    'muzykę | ładowarkę | pralkę',
  ],
  pić: ['W upał trzeba dużo ___, więc noszę w plecaku dwie butelki wody.', 'pić | jeść | spać'],
  spędzić: [
    'Całą sobotę ___ na sprzątaniu piwnicy i znalazłam narty, których nikt nie pamięta.',
    'spędziłam | wydałam | zamknęłam',
  ],
  kościół: [
    'Przewodnik mówi, że ten gotycki ___ z wysoką wieżą budowano prawie dwieście lat.',
    'kościół | basen | dworzec',
  ],
  wykorzystać: [
    'Zostały dwa dni urlopu, które trzeba ___ do końca września, inaczej przepadną.',
    'wykorzystać | wyrzucić | zgubić',
  ],
  nazwisko: [
    'Nowak to w Polsce bardzo popularne ___, więc w przychodni pytają jeszcze o datę urodzenia.',
    'nazwisko | imię | miasto',
  ],
  mimo: [
    '___ choroby przyszłam na egzamin, bo uczyłam się do niego od maja.',
    'Mimo | Wskutek | Zamiast',
  ],
  ochrona: [
    'Latem krem z filtrem to najlepsza ___ przed słońcem, lepsza niż gazeta na głowie.',
    'ochrona | opalenizna | pogoda',
  ],
  budynek: [
    'W naszym ___ są cztery piętra, dwie klatki i ani jednej windy.',
    'budynku | ogrodzie | namiocie',
  ],
  szczęśliwy: [
    'Po roku szukania wreszcie znaleźli mieszkanie i są tacy ___, że cieszy ich nawet malowanie.',
    'szczęśliwi | wściekli | przestraszeni',
  ],
  moc: [
    'Czajnik o ___ dwóch tysięcy watów zagotuje wodę, zanim znajdziesz kubek.',
    'mocy | cenie | wadze',
  ],
  członek: [
    'Na zebraniu wspólnoty każdy ___ ma jeden głos, nawet ten, który krzyczy za trzech.',
    'członek | klient | pasażer',
  ],
  potrzeba: [
    'Jeśli zajdzie ___, zadzwonię po hydraulika, ale najpierw podstawię miskę.',
    'potrzeba | promocja | pogoda',
  ],
  parę: [
    'Wyskoczę do sklepu tylko na ___ minut, zupa może zostać na małym ogniu.',
    'parę | tysiąc | milion',
  ],
  sklep: [
    'W niedzielę ten ___ jest zamknięty, więc po chleb trzeba iść na stację.',
    'sklep | basen | park',
  ],
  zdobyć: [
    'Po trzech godzinach w kolejce wreszcie ___ ostatnie bilety i wieczorem idziemy na koncert.',
    'zdobyliśmy | zgubiliśmy | zwróciliśmy',
  ],
  oto: [
    'Konferansjer rozsunął kurtynę i zawołał: „Proszę państwa, ___ nasza gwiazda!”.',
    'oto | oby | albo',
  ],
  król: [
    'Na obrazie, w koronie i z berłem, siedzi ___, który zbudował ten zamek.',
    'król | kelner | strażnik',
  ],
  kolega: [
    'Mój ___ z biurka obok ma jutro urodziny, więc zbieramy na prezent po dziesięć złotych.',
    'kolega | klient | dentysta',
  ],
  zaprosić: [
    'Chcę cię ___ w sobotę na urodziny: będzie tort i karaoke dla odważnych.',
    'zaprosić | przeprosić | wyprosić',
  ],
  trudny: [
    'Egzamin był tak ___, że nawet najlepsza studentka odpowiedziała tylko na połowę pytań.',
    'trudny | łatwy | ciekawy',
  ],
  otrzymać: [
    'Pismo wysłaliśmy panu w maju, więc na pewno już je pan ___.',
    'otrzymał | wysłał | napisał',
  ],
  trzeci: ['Marzec to ___ miesiąc roku, zaraz po styczniu i lutym.', 'trzeci | drugi | czwarty'],
  akcja: [
    'W naszej szkole trwa ___ zbierania karmy dla schroniska, worki stoją przy wejściu.',
    'akcja | wizyta | przerwa',
  ],
  przykro: [
    'Było mi ___, kiedy nikt nie pamiętał o moich urodzinach, nawet telefon.',
    'przykro | wesoło | miło',
  ],
  sens: [
    'Nie ma ___ czekać na autobus, który odjechał dziesięć minut temu.',
    'sensu | miejsca | pogody',
  ],
  lecz: [
    'Przesyłka miała dotrzeć w poniedziałek, ___ kurier przywiózł ją dopiero w piątek.',
    'lecz | więc | czy',
  ],
  jedzenie: [
    'W tym barze ___ jest tanie i domowe, więc w południe zawsze stoi kolejka.',
    'jedzenie | mieszkanie | sprzątanie',
  ],
  robota: [
    'Mam dziś w domu mnóstwo ___: okna, pranie i kran, który znowu kapie.',
    'roboty | pogody | ochoty',
  ],
  choć: [
    'Kupiłam te buty, ___ są o numer za małe: były na wyprzedaży i bardzo czerwone.',
    'choć | bo | żeby',
  ],
  cokolwiek: [
    'Weź ___ do picia, byle zimne, bo w samochodzie jest jak w piekarniku.',
    'cokolwiek | nic | kogokolwiek',
  ],
  lista: [
    'Przed wyjazdem sprawdzam całą ___ rzeczy, punkt po punkcie: paszport, ładowarkę i kapcie.',
    'listę | kolejkę | mapę',
  ],
  'ze względu na': [
    'Basen jest dziś nieczynny ___ awarię ogrzewania, przepraszamy za kłopot.',
    'ze względu na | bez względu na | w zamian za',
  ],
  jedynie: [
    'Ta szuflada nie otwiera się kluczem, pomóc może ___ śrubokręt i mocne słowo.',
    'jedynie | nigdy | prawie',
  ],
  pora: ['Jest już północ, dzieci ziewają, więc najwyższa ___ iść spać.', 'pora | noc | sprawa'],
  silny: ['Wieje tak ___ wiatr, że parasol wygina się na drugą stronę.', 'silny | słaby | ciepły'],
  spokojnie: [
    'Nie spiesz się, do pociągu mamy godzinę, możemy ___ dopić herbatę.',
    'spokojnie | nerwowo | ledwo',
  ],
  łatwo: [
    'To ciasto robi się bardzo ___: wrzucasz wszystko do jednej miski i mieszasz.',
    'łatwo | trudno | rzadko',
  ],
  teren: ['Na ___ szkoły nie wolno palić ani wprowadzać psów.', 'terenie | stronie | zdjęciu'],
  mieszkanie: [
    'Wynajmujemy dwupokojowe ___ na trzecim piętrze, z balkonem i starą kuchenką.',
    'mieszkanie | osiedle | biurko',
  ],
  opuścić: [
    'Nie chcę ___ ani jednej lekcji tańca, więc przyszłam nawet z katarem.',
    'opuścić | zaliczyć | zapamiętać',
  ],
  atak: [
    'Na lekcji historii czytaliśmy o ___ na zamek, który bronił się przez trzy miesiące.',
    'ataku | koncercie | ślubie',
  ],
  działanie: [
    'Ulotka obiecuje szybkie ___ tabletki: ból ma zniknąć po kwadransie.',
    'działanie | pakowanie | kupowanie',
  ],
  poważnie: [
    'Lekarz spojrzał ___ i powiedział, że dłużej nie można odkładać tego badania.',
    'poważnie | wesoło | cicho',
  ],
  całkiem: [
    'Zupełnie zapomniałem o rocznicy, ___ mi to wyleciało z głowy.',
    'całkiem | prawie | ledwo',
  ],
  czerwony: [
    'Stój, na przejściu pali się jeszcze ___ światło, poczekaj na zielone.',
    'czerwone | zielone | niebieskie',
  ],
  tamten: [
    'Ten fotel jest dla gości, a ___ pod oknem należy do dziadka i nikt inny w nim nie siada.',
    'tamten | żaden | mój',
  ],
  uczyć: [
    'Dziadek ___ mnie pływać, kiedy miałam pięć lat, i od tej pory nie boję się wody.',
    'nauczył | oduczył | zniechęcił',
  ],
  list: [
    'Babcia nie ma internetu, więc co miesiąc piszę do niej długi ___ i kleję znaczek.',
    'list | bilet | wpis',
  ],
  'tak samo': [
    'Bliźniacy ubierają się ___, więc nauczycielka poznaje ich tylko po sznurówkach.',
    'tak samo | tym razem | za to',
  ],
  dane: [
    'W przychodni podałam przez telefon swoje ___: imię, nazwisko i datę urodzenia.',
    'dane | plany | objawy',
  ],
  woleć: ['Morze czy góry? Ja ___ góry, bo tam jest cisza i nie ma tłumu.', 'wolę | mylę | liczę'],
  znów: [
    'Wczoraj padał śnieg, a dzisiaj ___ pada, więc łopata stoi pod drzwiami.',
    'znów | wcale | nigdy',
  ],
};

export const signs: Record<string, Sign> = {
  szpital: 'mdi:hospital',
  przyjechać: 'mdi:bus-stop-covered',
  biuro: 'mdi:desk-lamp',
  projekt: 'mdi:pencil-ruler',
  trafić: 'mdi:bow-arrow',
  muzyka: 'mdi:music-circle',
  pić: 'mdi:glass-stange',
  kościół: 'mdi:church',
  nazwisko: 'mdi:account-tag',
  ochrona: 'mdi:safety-goggles',
  budynek: 'mdi:office-building',
  szczęśliwy: 'mdi:emoticon',
  członek: 'mdi:wallet-membership',
  sklep: 'mdi:store-24-hour',
  król: 'mdi:crown-circle',
  zaprosić: 'mdi:email-open',
  jedzenie: 'mdi:food',
  robota: 'mdi:wrench-clock',
  lista: 'mdi:list-box',
  mieszkanie: 'mdi:balcony',
  atak: 'mdi:axe-battle',
  uczyć: 'mdi:cast-education',
  list: 'mdi:mail',
  dane: 'mdi:database',
};
