import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'korytarz',
    'коридор',
    'a corridor, a hallway',
    'Długi *korytarz* w przychodni, dwadzieścia drzwi i ani jednego wolnego krzesła.',
    { like: ['przejście'] }
  ),
  noun(
    'przestępca',
    'преступник',
    'a criminal',
    'W filmie *przestępca* zostawił na stole wizytówkę z adresem.',
    { like: ['złodziej', 'morderca', 'karny'] }
  ),
  noun(
    'eksperyment',
    'эксперимент, опыт',
    'an experiment',
    'Dzisiejsza zupa to *eksperyment*, więc na wszelki wypadek zamówiłem pizzę.',
    { like: ['próba', 'badanie', 'doświadczenie'] }
  ),
  other(
    'wówczas',
    'тогда, в то время',
    'then, at that time',
    'Miałam siedem lat i *wówczas* uważałam, że dorośli wszystko wiedzą.',
    { also: ['wtedy'], like: ['wtedy', 'kiedyś', 'potem', 'następnie'] }
  ),
  verb(
    'wsadzić',
    'засунуть, сунуть внутрь',
    'to stick in, to put inside',
    'Profesor *wsadził* klucze do lodówki i przez godzinę szukał w kieszeni masła.',
    { also: ['włożyć'], like: ['włożyć', 'wcisnąć', 'schować', 'umieścić'] }
  ),
  noun(
    'trójka',
    'тройка',
    'a three, a group of three',
    'Z kartkówki dostałem *trójkę* i przyjąłem to jak medal.',
    { like: ['trzy'] }
  ),
  noun(
    'studio',
    'студия',
    'a studio',
    'Karolina weszła do *studia* w kapciach: w radiu i tak nie widać.'
  ),
  noun(
    'płeć',
    'пол (мужской, женский)',
    'sex, gender',
    'W formularzu jest rubryka „*płeć*”, a rubryki „ulubione ciasto” nie ma.',
    { like: ['podłoga'] }
  ),
  noun('ser', 'сыр', 'cheese', 'Żółty *ser* ma dziury, a mimo to liczą za całość.'),
  noun(
    'śmiech',
    'смех',
    'laughter, a laugh',
    'Z kuchni słychać było *śmiech*, więc na pewno coś się przypaliło.',
    { like: ['radość', 'śmiać się'] }
  ),
  noun('zabawka', 'игрушка', 'a toy', 'Najlepsza *zabawka* w domu to pudełko po drogiej zabawce.'),
  other(
    'dwadzieścia',
    'двадцать',
    'twenty',
    'Mam *dwadzieścia* minut na śniadanie, z czego piętnaście szukam łyżki.'
  ),
  other(
    'śliczny',
    'прелестный, хорошенький',
    'lovely, very pretty',
    'Masz *śliczny* sweter, szkoda tylko, że to mój.',
    { also: ['prześliczny', 'piękny', 'ładny'], like: ['ładny', 'piękny', 'uroczy', 'cudowny'] }
  ),
  other(
    'oby',
    'пусть бы, хоть бы',
    'may, let’s hope',
    '*Oby* tylko nie padało w sobotę, bo grill czeka od maja.',
    { like: ['niech', 'maj'] }
  ),
  other(
    'zewnętrzny',
    'внешний, наружный',
    'external, outer',
    '*Zewnętrzne* schody są śliskie zimą, więc wszyscy chodzą po nich jak pingwiny.'
  ),
  other(
    'świadomy',
    'сознательный, осознающий',
    'conscious, aware',
    'Jestem w pełni *świadomy*, że to trzecia kawa, i nie zamierzam o tym rozmawiać.'
  ),
  other(
    'ogólny',
    'общий, в целом',
    'general, overall',
    '*Ogólny* plan jest świetny, tylko szczegóły go psują.',
    { also: ['powszechny'], like: ['wspólny', 'całkowity', 'ogólnie', 'generał'] }
  ),
  noun(
    'piękno',
    'красота (прекрасное)',
    'beauty',
    'Profesor zachwycał się *pięknem* gór, stojąc do nich tyłem.',
    { also: ['uroda'] }
  ),
  noun(
    'toaleta',
    'туалет',
    'a toilet, a restroom',
    'W kawiarni *toaleta* jest za drzwiami z napisem „Magazyn”. Dla utrudnienia.',
    { also: ['ubikacja', 'łazienka'], like: ['łazienka'] }
  ),
  noun(
    'marsz',
    'марш, поход пешком',
    'a march, a brisk walk',
    'Po weselnym *marszu* goście od razu ruszyli do stołu.',
    { like: ['spacer', 'marzec'] }
  ),
  noun(
    'uczestnik',
    'участник',
    'a participant',
    'Każdy *uczestnik* kursu dostaje certyfikat i jedną kanapkę.',
    { also: ['zawodnik'], like: ['zawodnik', 'gracz'] }
  ),
  noun('łapa', 'лапа', 'a paw', 'Pies położył mi na kolanie mokrą *łapę* i czeka na kanapkę.', {
    also: ['łapka'],
    like: ['ręka', 'noga'],
  }),
  other(
    'krótko',
    'коротко, недолго',
    'briefly, short',
    'Mów *krótko*, bo zupa stygnie, a ja razem z nią.',
    { like: ['niedługo', 'krótki', 'niski'] }
  ),
  other(
    'klasyczny',
    'классический',
    'classic, classical',
    '*Klasyczny* poniedziałek: kawa się skończyła, a drukarka nie działa.',
    { like: ['typowy', 'tradycyjny'] }
  ),
  other(
    'sądowy',
    'судебный',
    'judicial, court',
    'Pan Rudek grozi drogą *sądową* każdemu, kto ruszy jego leżak.',
    { like: ['prawny', 'sąd'] }
  ),
  verb(
    'wciągnąć',
    'втянуть, затянуть',
    'to pull in, to drag into',
    'Serial mnie tak *wciągnął*, że kolację zjadłam na śniadanie.',
    { pair: 'wciągać' }
  ),
  other(
    'kurde',
    'блин! (досада)',
    'blimey, darn it',
    '*Kurde*, znowu zamknąłem się na balkonie, a telefon leży w kuchni.'
  ),
  noun(
    'akta',
    'дело, документы (досье)',
    'files, records',
    '*Akta* sprawy mają trzysta stron i jeden ślad po kawie.',
    { also: ['dokumenty'], like: ['dokument', 'sprawa', 'robota', 'interes', 'biznes', 'zajęcie'] }
  ),
  noun(
    'komitet',
    'комитет',
    'a committee',
    '*Komitet* rodzicielski spotkał się na godzinę i przez trzy wybierał kolor balonów.',
    { like: ['komisja', 'rada', 'grupa'] }
  ),
  noun('kopia', 'копия', 'a copy', 'Proszę przynieść *kopię* dowodu, a my i tak ją skserujemy.', {
    like: ['skopiować'],
  }),
  noun(
    'koszmar',
    'кошмар',
    'a nightmare',
    'Parkowanie pod przychodnią to *koszmar*, szybciej dojść tam na piechotę.',
    { like: ['sen'] }
  ),
  other(
    'słoneczny',
    'солнечный',
    'sunny',
    'W *słoneczny* dzień widać, że okna czekają na mycie od wiosny.',
    { like: ['jasny'] }
  ),
  other('czyj', 'чей', 'whose', '*Czyja* to czapka leży w lodówce? Nikt się nie przyznaje.'),
  other(
    'rządowy',
    'правительственный',
    'government (as adjective)',
    'Adres strony *rządowej* kończy się na gov.pl. Uważaj na podobne.',
    { also: ['państwowy'], like: ['państwowy', 'rząd'] }
  ),
  other(
    'tajemniczy',
    'таинственный, загадочный',
    'mysterious',
    'W lodówce pojawił się *tajemniczy* słoik i nikt nie ma odwagi go otworzyć.',
    { like: ['dziwny'] }
  ),
  noun(
    'znalezienie',
    'нахождение, обнаружение',
    'finding',
    '*Znalezienie* drugiej skarpetki zajęło mi więcej czasu niż jej pranie.'
  ),
  other(
    'centralny',
    'центральный',
    'central',
    '*Centralne* ogrzewanie działa świetnie, zwłaszcza w maju.',
    { like: ['główny', 'środkowy'] }
  ),
  noun('demon', 'демон', 'a demon', 'W grze *demon* strzeże skrzyni, w której leży jedna moneta.', {
    like: ['diabeł', 'duch', 'potwór'],
  }),
  noun(
    'alarm',
    'тревога, сигнализация; будильник',
    'an alarm',
    'Sąsiedzi znają mój *alarm* o szóstej lepiej niż ja.',
    { like: ['budzik', 'sygnał', 'ostrzeżenie', 'niepokój'] }
  ),
  noun(
    'nakaz',
    'приказ, предписание',
    'an order, a warrant',
    'Na parkingu stoi znak *nakazu* skrętu w prawo, a po prawej jest tylko płot.',
    { like: ['rozkaz', 'polecenie', 'zamówić', 'porządek', 'kazać', 'zamówienie'] }
  ),
  noun(
    'długość',
    'длина',
    'length',
    '*Długość* kolejki do kasy mierzę już w metrach i książkach.',
    { like: ['odległość', 'rozmiar'] }
  ),
  noun(
    'zemsta',
    'месть',
    'revenge',
    'Słodka *zemsta*: schowałam mu pilota dokładnie tam, gdzie on schował moje nożyczki.',
    { like: ['kara'] }
  ),
  other(
    'telewizyjny',
    'телевизионный',
    'television (as adjective)',
    '*Telewizyjny* kucharz kroi cebulę w trzy sekundy, a mnie zajmuje to kwadrans i łzy.',
    { like: ['telewizja'] }
  ),
  noun(
    'dziedzina',
    'область (науки, дела), сфера',
    'a field, an area',
    'Jestem ekspertką w *dziedzinie* odkładania prania na później.',
    { like: ['zakres', 'obszar', 'kierunek', 'powierzchnia', 'teren', 'strefa', 'rejon', 'pole'] }
  ),
  other(
    'ponadto',
    'кроме того, сверх того',
    'moreover, in addition',
    'Pokój jest mały, a *ponadto* okno wychodzi na śmietnik.',
    { also: ['poza tym', 'oprócz tego'], like: ['poza tym', 'także', 'oprócz'] }
  ),
  other(
    'czyjś',
    'чей-то',
    'somebody’s',
    'Na krześle leży *czyjś* kapelusz, a pod nim prawdopodobnie ktoś śpi.',
    { also: ['cudzy'], like: ['cudzy'] }
  ),
  noun(
    'moda',
    'мода',
    'fashion',
    '*Moda* wraca co dwadzieścia lat, a ja wciąż mam te same spodnie, więc czekam.',
    { like: ['styl'] }
  ),
  noun(
    'zrozumienie',
    'понимание, сочувствие',
    'understanding',
    'Proszę o *zrozumienie*: budzik dzwonił, ale po cichu i bardzo nieśmiało.',
    { like: ['porozumienie'] }
  ),
  other(
    'niezwykle',
    'необычайно, чрезвычайно',
    'extremely, unusually',
    'Szarlotka upiekła *niezwykle* duży sernik, więc goście zostali na trzy dni.',
    { also: ['wyjątkowo'], like: ['bardzo', 'wyjątkowo', 'szczególnie'] }
  ),
  noun(
    'przekonanie',
    'убеждение, уверенность',
    'a belief, a conviction',
    'Wyszłam z *przekonaniem*, że zostawiłam włączone żelazko. Nie mam żelazka.',
    { like: ['wiara', 'pewność', 'pogląd', 'opinia'] }
  ),
  noun(
    'rock',
    'рок (музыка)',
    'rock music',
    'Profesor słucha *rocka* bardzo cicho, żeby nie przeszkadzać sobie w myśleniu.',
    { like: ['muzyka'] }
  ),
  noun(
    'zajęcie',
    'занятие, дело',
    'an occupation, something to do',
    'Pan Rudek ma nowe *zajęcie*: leży i pilnuje, żeby nikt mu nie przeszkadzał.',
    {
      also: ['hobby', 'praca'],
      like: ['praca', 'lekcja', 'sprawa', 'robota', 'interes', 'biznes', 'akta'],
    }
  ),
  noun(
    'przeciwieństwo',
    'противоположность',
    'the opposite',
    'Teodor to *przeciwieństwo* pana Rudka: wstaje o piątej i cieszy się z tego.',
    { like: ['naprzeciwko', 'przeciwny', 'przeciwnie'] }
  ),
  noun(
    'przemysł',
    'промышленность',
    'industry',
    'W naszej kuchni *przemysł* spożywczy to babcia i jej ogórki w słoikach.',
    { like: ['branża'] }
  ),
  noun(
    'wskazówka',
    'подсказка; стрелка часов',
    'a hint, a clock hand',
    'Dam ci jedną *wskazówkę*: klucze są tam, gdzie leżały wczoraj.',
    { also: ['podpowiedź', 'rada'], like: ['rada', 'informacja', 'sugerować'] }
  ),
  noun(
    'medycyna',
    'медицина',
    'medicine (the science)',
    'Babcia ceni *medycynę*, ale uważa, że rosół działa szybciej.',
    { like: ['lek', 'lekarstwo'] }
  ),
  other(
    'wideo',
    'видео-, видеозапись',
    'video',
    'Obejrzałem *wideo* o gotowaniu i po minucie zrobiłem kanapkę.',
    { like: ['film', 'nagranie'] }
  ),
  other(
    'troszkę',
    'немножко, чуть-чуть',
    'a tiny bit',
    'Jestem *troszkę* zmęczony, czyli zaraz zasnę na stojąco.',
    { also: ['trochę', 'odrobinę'], like: ['trochę', 'odrobina'] }
  ),
  noun(
    'sms',
    'эсэмэска, СМС',
    'a text message',
    'Dostałem *sms-a*: „Twoja paczka czeka”. Ja też czekam, i to bardzo.',
    { also: ['wiadomość'], like: ['wiadomość'] }
  ),
  noun(
    'spółka',
    'компания, товарищество (фирма)',
    'a company, a partnership',
    'Założyli *spółkę* i pierwsze pół roku kłócili się o nazwę.',
    { also: ['firma'], like: ['firma', 'przedsiębiorstwo', 'działalność', 'towarzystwo'] }
  ),
  other(
    'inteligentny',
    'умный, сообразительный',
    'intelligent, clever',
    'Mój odkurzacz jest *inteligentny*: codziennie utyka pod tą samą kanapą.',
    { also: ['bystry', 'mądry'], like: ['zdolny', 'mądry'] }
  ),
  other(
    'policyjny',
    'полицейский (прил.)',
    'police (as adjective)',
    'Pies *policyjny* pracuje od ósmej do szesnastej, a potem goni piłkę.',
    { like: ['policjant', 'policja'] }
  ),
  noun(
    'zakres',
    'диапазон, объём (охват)',
    'a range, a scope',
    'Sprzątanie nie wchodzi w *zakres* moich obowiązków, ale kubek po kawie jest mój.',
    { like: ['obszar', 'dziedzina'] }
  ),
  noun(
    'fundacja',
    'фонд (благотворительный)',
    'a foundation, a charity',
    'Nasza *fundacja* zbiera karmę dla psów, a biura pilnują dwa koty.',
    { like: ['organizacja'] }
  ),
  noun(
    'serwis',
    'сервисный центр; сайт',
    'a service centre; a website',
    'Oddałem laptopa do *serwisu* i dostałem go z czystym ekranem i cudzą naklejką.',
    { like: ['strona', 'portal'] }
  ),
  other(
    'niezależnie',
    'независимо',
    'independently, regardless',
    'Pójdę na spacer *niezależnie* od pogody, chyba że zacznie padać.'
  ),
  noun(
    'określenie',
    'определение, название, эпитет',
    'a term, a description',
    '„Lekki bałagan” to bardzo łagodne *określenie* tego, co widzę w twoim pokoju.',
    { like: ['słowo', 'nazwa', 'wyraz', 'tytuł', 'opis'] }
  ),
  noun(
    'pochodzenie',
    'происхождение',
    'origin, background',
    'Kot ma arystokratyczne *pochodzenie*, przynajmniej tak sam uważa.',
    { like: ['źródło', 'tło', 'powstanie'] }
  ),
  noun('czytanie', 'чтение', 'reading', '*Czytanie* w łóżku kończy się u mnie książką na twarzy.'),
  verb(
    'śmierdzieć',
    'вонять',
    'to stink',
    'Ryba w biurowej mikrofalówce *śmierdzi* tak, że wszyscy nagle wychodzą na przerwę.',
    { also: ['cuchnąć'] }
  ),
  noun(
    'inwestycja',
    'вложение, инвестиция',
    'an investment',
    'Dobre buty to *inwestycja*, mówię sobie, spłacając trzecią ratę.',
    { like: ['projekt', 'budowa', 'załącznik'] }
  ),
  noun(
    'ograniczenie',
    'ограничение',
    'a limit, a restriction',
    'W stołówce jest *ograniczenie*: jeden deser na osobę. Przyszedłem z kolegą, który nie lubi słodkiego.',
    { like: ['granica', 'zakaz', 'ograniczyć'] }
  ),
  other(
    'uczciwy',
    'честный, порядочный',
    'honest, fair',
    '*Uczciwy* sprzedawca mówi, że pomidory są z Hiszpanii, i jest mu trochę smutno.',
    { also: ['rzetelny'], like: ['szczery', 'sprawiedliwy', 'porządny'] }
  ),
  verb(
    'nieść',
    'нести',
    'to carry',
    '*Niosę* arbuza z targu i zaczynam rozumieć, czemu ktoś wymyślił wózek.',
    { like: ['nosić'] }
  ),
  noun(
    'krąg',
    'круг (людей, предметов)',
    'a circle, a ring',
    'Usiedli w *krąg* i przez godzinę ustalali, kto przyniesie sałatkę.',
    { also: ['koło'], like: ['koło', 'grupa', 'runda', 'dzwonić', 'pierścień'] }
  ),
  noun(
    'przewodniczący',
    'председатель',
    'a chairperson',
    '*Przewodniczący* zebrania zasnął i nikt nie chciał go budzić przed głosowaniem.',
    { also: ['prezes'], like: ['prezes', 'szef', 'dyrektor'] }
  ),
  noun(
    'akademia',
    'академия; школьный утренник',
    'an academy; a school ceremony',
    'Córka zdaje na *akademię* sztuk pięknych i przy obiedzie rysuje nas wszystkich.',
    { like: ['uczelnia', 'uniwersytet', 'szkoła'] }
  ),
  verb(
    'zaginąć',
    'пропасть (без вести, о вещи)',
    'to go missing',
    'Na osiedlu *zaginęła* papuga. Mówi „dzień dobry” i udaje dzwonek do drzwi.',
    { also: ['zniknąć', 'zgubić się'], like: ['zniknąć', 'zgubić się'] }
  ),
  noun(
    'sektor',
    'сектор',
    'a sector',
    'Kibice usiedli w *sektorze* B, a ja z kanapką na schodach.',
    { like: ['część', 'dział'] }
  ),
  other(
    'widocznie',
    'видимо, по-видимому',
    'apparently, evidently',
    'U pana Rudka jest cicho, *widocznie* zasnął nad gazetą.',
    { also: ['chyba', 'najwyraźniej'], like: ['chyba', 'prawdopodobnie', 'pewnie', 'podobno'] }
  ),
  noun(
    'sumienie',
    'совесть',
    'a conscience',
    'Mam czyste *sumienie*: ostatni kawałek ciasta zjadłem z zamkniętymi oczami.'
  ),
  noun(
    'pudełko',
    'коробочка, коробка',
    'a box',
    'Kot śpi w *pudełku*, a drogie legowisko stoi puste obok.',
    { like: ['opakowanie', 'skrzynka'] }
  ),
  noun(
    'status',
    'статус',
    'a status',
    'Sprawdzam *status* paczki co pięć minut, jakby to jej pomagało jechać.',
    { like: ['stan', 'pozycja'] }
  ),
  other(
    'aha',
    'ага, понятно',
    'oh, I see',
    '*Aha*, czyli to nie pan hydraulik, tylko kurier z pizzą. Szkoda rur, ale dobrze dla nas.',
    { like: ['jasno'] }
  ),
];

export const gaps: Record<string, Gap> = {
  korytarz: [
    'Rower stoi w ___ i każdy, kto wychodzi z mieszkania, musi go przeskakiwać.',
    'korytarzu | garażu | ogródku',
  ],
  przestępca: [
    'Kto okrada mieszkania, jest ___ i może trafić do więzienia.',
    'przestępcą | świadkiem | sędzią',
  ],
  eksperyment: [
    'Na lekcji chemii zrobiliśmy ___: wsypaliśmy sodę do octu i wszystko zaczęło się pienić.',
    'eksperyment | egzamin | remont',
  ],
  wówczas: [
    'Dziadek urodził się w 1950 roku; telefonów komórkowych ___ jeszcze nie było.',
    'wówczas | obecnie | jutro',
  ],
  wsadzić: ['Zimno ci w ręce? ___ je do kieszeni, tak jak ja.', 'Wsadź | Umyj | Wyjmij'],
  trójka: [
    'Bliźniaki i ich siostra to wesoła ___: wszędzie chodzą razem.',
    'trójka | czwórka | dwójka',
  ],
  studio: [
    'Gość programu siedzi przed mikrofonem w ___ i czeka na czerwoną lampkę.',
    'studiu | ogródku | windzie',
  ],
  płeć: [
    'Lekarz powiedział, że to będzie dziewczynka, więc rodzice znają już ___ dziecka.',
    'płeć | wagę | wzrost',
  ],
  ser: [
    'Poproszę dwadzieścia deko żółtego ___, pokrojonego w cienkie plasterki.',
    'sera | miodu | makaronu',
  ],
  śmiech: ['Żart był tak dobry, że cała sala wybuchnęła ___.', 'śmiechem | płaczem | gniewem'],
  zabawka: [
    'Synek dostał od babci nową ___, drewniany pociąg, i od razu układa tory na podłodze.',
    'zabawkę | książkę | kurtkę',
  ],
  dwadzieścia: ['Dziesięć i dziesięć to ___.', 'dwadzieścia | dwanaście | dwieście'],
  śliczny: [
    'Ale ___ piesek! Te uszy, te oczy, chyba go wezmę do domu.',
    'śliczny | brzydki | groźny',
  ],
  oby: ['Egzamin dopiero jutro. ___ udało mi się zdać za pierwszym razem!', 'Oby | Chyba | Skoro'],
  zewnętrzny: [
    'Kropli używaj tylko na skórę: to lek do użytku ___, nie wolno go pić.',
    'zewnętrznego | wewnętrznego | codziennego',
  ],
  świadomy: [
    'Kupując stary samochód, byłem ___ ryzyka: sprzedawca sam pokazał mi rdzę.',
    'świadomy | pozbawiony | niewart',
  ],
  ogólny: [
    'Nie znam szczegółów, mam tylko ___ pojęcie o tym projekcie.',
    'ogólne | dokładne | pełne',
  ],
  piękno: [
    'Stoisz na szczycie, patrzysz na dolinę i podziwiasz ___ przyrody.',
    'piękno | głębokość | cenę',
  ],
  toaleta: ['Przepraszam, gdzie jest ___? Muszę umyć ręce po rybie.', 'toaleta | szatnia | kasa'],
  marsz: [
    'Orkiestra zagrała ___ i żołnierze od razu zaczęli iść równym krokiem.',
    'marsz | kołysankę | kolędę',
  ],
  uczestnik: [
    'Do konkursu zgłosiło się stu ___, ale nagroda jest tylko jedna.',
    'uczestników | widzów | sędziów',
  ],
  łapa: [
    'Kot wpadł w farbę i teraz każda jego ___ zostawia ślad na dywanie.',
    'łapa | broda | szyja',
  ],
  krótko: ['Muszę biec na autobus, więc opowiem ___.', 'krótko | szczegółowo | powoli'],
  klasyczny: [
    'Na koncercie grali muzykę ___: skrzypce, fortepian i utwory sprzed dwustu lat.',
    'klasyczną | rozrywkową | elektroniczną',
  ],
  sądowy: [
    'Przegrali sprawę, więc teraz muszą zapłacić koszty ___.',
    'sądowe | szkolne | lotnicze',
  ],
  wciągnąć: [
    'Ta książka tak mnie ___, że czytałem do rana i nie mogłem przestać.',
    'wciągnęła | uśpiła | rozczarowała',
  ],
  kurde: [
    '___, klucze zostały w domu, a drzwi właśnie się zatrzasnęły!',
    'Kurde | Sto lat | Smacznego',
  ],
  akta: [
    'Sędzia poprosił o ___ sprawy i długo czytał je przed rozprawą.',
    'akta | klucze | okulary',
  ],
  komitet: [
    'Żeby zorganizować festyn na osiedlu, mieszkańcy powołali ___, który zajmie się wszystkim.',
    'komitet | namiot | plakat',
  ],
  kopia: [
    'Oryginał proszę zachować, do wniosku wystarczy zwykła ___ dowodu.',
    'kopia | pieczątka | koperta',
  ],
  koszmar: [
    'W nocy miałam ___: szłam na egzamin w piżamie i nie znałam ani jednego słowa.',
    'koszmar | urlop | zabieg',
  ],
  słoneczny: [
    'Weź okulary przeciwsłoneczne, bo dziś będzie ___ dzień.',
    'słoneczny | deszczowy | mroźny',
  ],
  czyj: ['– ___ to wina? – Na pewno nie moja, to kot zrzucił wazon.', 'Czyja | Która | Jaka'],
  rządowy: [
    'Informacje o nowych przepisach najlepiej sprawdzić na stronie ___, a nie na forum dla kierowców.',
    'rządowej | sportowej | kulinarnej',
  ],
  tajemniczy: [
    'List bez podpisu i bez adresu: bardzo ___ sprawa, nikt nic nie rozumie.',
    'tajemnicza | prosta | oczywista',
  ],
  znalezienie: [
    '___ wolnego miejsca do parkowania w centrum graniczy z cudem.',
    'Znalezienie | Umycie | Zgubienie',
  ],
  centralny: [
    'W samym środku miasta, przy ratuszu, jest ___ plac.',
    'centralny | podmiejski | leśny',
  ],
  demon: ['Na obrazie widać ___: ma rogi, ogon i czerwone oczy.', 'demona | anioła | rycerza'],
  alarm: ['Dym z tostera włączył ___ i cały blok wyszedł na schody.', 'alarm | zegar | telewizor'],
  nakaz: [
    'Policjanci nie mogli wejść do mieszkania, bo nie mieli ___ od prokuratora.',
    'nakazu | biletu | paragonu',
  ],
  długość: ['Sofa nie wejdzie do windy, bo jej ___ to dwa i pół metra.', 'długość | waga | cena'],
  zemsta: [
    'Ukradli mu kanapkę z lodówki, więc planuje ___: jutro zostawi tam kanapkę z samą musztardą.',
    'zemstę | wycieczkę | przeprowadzkę',
  ],
  telewizyjny: [
    'Wieczorem leci nowy program ___ o remontach, włączę telewizor o ósmej.',
    'telewizyjny | radiowy | drukowany',
  ],
  dziedzina: [
    'Fizyka to ___ nauki, w której profesor czuje się jak w domu.',
    'dziedzina | klasa | tablica',
  ],
  ponadto: [
    'Hotel jest tani i blisko dworca, a ___ śniadanie jest wliczone w cenę.',
    'ponadto | przeciwnie | inaczej',
  ],
  czyjś: [
    'W przedpokoju stoi ___ plecak, ale nie wiem czyj, bo nikogo nie ma.',
    'czyjś | żaden | każdy',
  ],
  moda: ['Teraz wszyscy noszą szerokie spodnie, bo taka jest ___.', 'moda | kieszeń | kolejka'],
  zrozumienie: [
    'Szefowa okazała ___ i pozwoliła mi wyjść wcześniej po dziecko do przedszkola.',
    'zrozumienie | niecierpliwość | zazdrość',
  ],
  niezwykle: [
    'Wykład był ___ ciekawy: nikt nie zasnął, a po godzinie wszyscy prosili o więcej.',
    'niezwykle | niestety | ledwie',
  ],
  przekonanie: [
    'Żyłem w błędnym ___, że sklep w niedzielę jest otwarty, i pocałowałem klamkę.',
    'przekonaniu | zdaniu | przypadku',
  ],
  rock: [
    'Zespół z trzema gitarami i perkusją grał głośnego ___, a babcia zatkała uszy watą.',
    'rocka | brydża | tenisa',
  ],
  zajęcie: [
    'Na emeryturze dziadek znalazł sobie nowe ___: hoduje pomidory i opowiada o nich wszystkim.',
    'zajęcie | zwolnienie | mieszkanie',
  ],
  przeciwieństwo: ['Zimno to ___ ciepła, tak jak noc dnia.', 'przeciwieństwo | rodzaj | przykład'],
  przemysł: [
    'W tym mieście większość ludzi pracowała w ___, przy maszynach w fabrykach.',
    'przemyśle | ogródku | przedszkolu',
  ],
  wskazówka: ['Nie mogę rozwiązać zagadki, daj mi chociaż jedną ___!', 'wskazówkę | karę | opłatę'],
  medycyna: [
    'Córka studiuje ___ i już teraz każdemu przy stole zagląda do gardła.',
    'medycynę | architekturę | matematykę',
  ],
  wideo: [
    'Spotkanie będzie online: włączcie kamery, to rozmowa ___.',
    'wideo | telefoniczna | listowna',
  ],
  troszkę: ['Dodaj tylko ___ soli, bo zupa jest już prawie dobra.', 'troszkę | mnóstwo | kilogram'],
  sms: [
    'Nie mogę rozmawiać, jestem na zebraniu. Napisz mi ___, odpiszę po cichu.',
    'sms-a | powieść | umowę',
  ],
  spółka: [
    'Trzej koledzy założyli ___, żeby razem robić i sprzedawać meble.',
    'spółkę | wycieczkę | drużynę',
  ],
  inteligentny: [
    'Ten uczeń jest bardzo ___: rozumie zadanie, zanim nauczycielka skończy je czytać.',
    'inteligentny | leniwy | nieśmiały',
  ],
  policyjny: [
    'Na miejscu wypadku stał radiowóz, a kierowców zatrzymywał patrol ___.',
    'policyjny | szkolny | harcerski',
  ],
  zakres: [
    'Cena obejmuje pełny ___ usług: od mycia okien po pranie zasłon.',
    'zakres | rozmiar | kolor',
  ],
  fundacja: [
    'Pomagamy schronisku przez ___, która działa od lat i publikuje, na co wydała pieniądze.',
    'fundację | pralnię | restaurację',
  ],
  serwis: ['Zepsuł mi się telefon, więc zaniosę go do ___.', 'serwisu | apteki | biblioteki'],
  niezależnie: [
    '___ od tego, czy będzie słońce, czy deszcz, grill się odbędzie.',
    'Niezależnie | Zależnie | Daleko',
  ],
  określenie: [
    'Słowo „leniwy” to nie najlepsze ___ dla kogoś, kto po prostu lubi odpoczywać.',
    'określenie | zdjęcie | pytanie',
  ],
  pochodzenie: [
    'Nazwisko ma francuskie, ale z ___ jest Polakiem: cała rodzina jest spod Radomia.',
    'pochodzenia | zawodu | wykształcenia',
  ],
  czytanie: [
    'Bolą mnie oczy od ___ umowy wydrukowanej drobnym drukiem.',
    'czytania | słuchania | noszenia',
  ],
  śmierdzieć: [
    'Otwórz okno: mleko się przypaliło i w całej kuchni ___.',
    'śmierdzi | błyszczy | skrzypi',
  ],
  inwestycja: [
    'Kupno mieszkania to duża ___, która ma się zwrócić za wiele lat.',
    'inwestycja | przerwa | rozrywka',
  ],
  ograniczenie: [
    'Na tej drodze jest ___ prędkości do czterdziestu, więc zwolnij.',
    'ograniczenie | zwiększenie | ubezpieczenie',
  ],
  uczciwy: [
    'Znalazł portfel z gotówką i oddał go właścicielowi, bo to ___ człowiek.',
    'uczciwy | skąpy | leniwy',
  ],
  nieść: [
    'Te zakupy są dla babci za ciężkie, więc sam je ___ na czwarte piętro.',
    'niosę | prowadzę | zamawiam',
  ],
  krąg: [
    'Dzieci chwyciły się za ręce, stanęły w ___ i zaczęły chodzić dookoła choinki.',
    'kręgu | kącie | kolejce',
  ],
  przewodniczący: [
    'Zebranie prowadzi ___ komisji i to jego prosimy o głos.',
    'przewodniczący | przewodnik | kierowca',
  ],
  akademia: [
    'Dzieci ćwiczą wiersze na szkolną ___ z okazji Dnia Nauczyciela.',
    'akademię | stołówkę | szatnię',
  ],
  zaginąć: [
    'Pies sąsiadów ___: szukamy go od rana i rozwieszamy ogłoszenia.',
    'zaginął | zasnął | urósł',
  ],
  sektor: ['Na stadionie siedzimy w ___ dla rodzin, tuż za bramką.', 'sektorze | wagonie | garażu'],
  widocznie: [
    'Sklep jest zamknięty, choć jest dopiero piąta: ___ mają dziś inwentaryzację.',
    'widocznie | rzadko | wcale',
  ],
  sumienie: [
    'Zjadłem tort, który był dla mamy, i teraz mam wyrzuty ___.',
    'sumienia | apetytu | humoru',
  ],
  pudełko: [
    'Nie wyrzucaj ___ po butach, zrobimy z niego garaż dla zabawek.',
    'pudełka | paragonu | sznurka',
  ],
  status: ['W aplikacji sklepu widać ___ zamówienia: „w drodze”.', 'status | kolor | rozmiar'],
  aha: [
    '– Sklep jest zamknięty, bo dziś niedziela. – ___, to tłumaczy, czemu tu tak cicho.',
    'Aha | Dobranoc | Na zdrowie',
  ],
};

export const signs: Record<string, Sign> = {
  eksperyment: 'mdi:beaker-question',
  studio: 'mdi:camcorder',
  płeć: 'mdi:gender-male-female',
  toaleta: 'mdi:toilet',
  akta: 'mdi:archive',
  słoneczny: 'mdi:sun-compass',
  demon: 'mdi:pentagram',
  alarm: 'mdi:alarm-panel',
  rock: 'mdi:guitar-pick',
  przeciwieństwo: 'mdi:invert-colors',
  medycyna: 'mdi:mortar-pestle',
  sms: 'mdi:phone-message',
  serwis: 'mdi:car-wrench',
  czytanie: 'mdi:read',
  ograniczenie: 'mdi:sign-yield',
};
