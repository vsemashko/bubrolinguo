import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'ujawnić',
    'обнародовать, раскрыть',
    'to reveal, to disclose',
    'Szarlotka nie chce *ujawnić*, co dodaje do sernika.',
    { like: ['ogłosić', 'zdradzić'], pair: 'ujawniać' }
  ),
  noun(
    'medium',
    'средство информации; СМИ',
    'a medium; the media',
    'O nowym moście piszą wszystkie *media*, chociaż mostu jeszcze nie ma.',
    { like: ['media', 'średni'] }
  ),
  verb(
    'doświadczyć',
    'испытать, пережить на себе',
    'to experience',
    'Kto raz *doświadczył* remontu, ten już nie żartuje z kurzu.',
    { like: ['poczuć', 'przeżyć', 'odczuwać', 'doświadczenie', 'przeżycie'], pair: 'doświadczać' }
  ),
  noun(
    'sekret',
    'секрет',
    'a secret',
    'Babcia zdradziła mi *sekret* dobrego rosołu: czas i cisza.',
    { also: ['tajemnica'], like: ['tajemnica', 'tajny'] }
  ),
  noun(
    'tablica',
    'доска; табло, щит',
    'a board, a sign',
    'Profesor zapisał wzorami całą *tablicę* i kawałek ściany.',
    { like: ['podpisać', 'znak', 'napis', 'pokład', 'zarząd'] }
  ),
  noun(
    'organ',
    'орган (тела или власти)',
    'an organ, a body',
    'Skóra to nasz największy *organ*, a zimą też najbardziej narzekający.',
    { like: ['ciało'] }
  ),
  verb(
    'wybuchnąć',
    'вспыхнуть, взорваться',
    'to break out, to explode',
    'Kiedy tort się przechylił, cała kuchnia *wybuchła* śmiechem.',
    { pair: 'wybuchać' }
  ),
  other(
    'kiepski',
    'плохонький, неважный',
    'poor, lousy',
    'Mamy *kiepski* internet, za to wieczorami gramy w karty i rozmawiamy.',
    { like: ['okropny', 'słaby', 'zły', 'marny', 'nieważny', 'biedny'] }
  ),
  noun(
    'gabinet',
    'кабинет',
    'an office, a consulting room',
    'Po obiedzie *gabinet* dyrektora zamienia się w bardzo cichą sypialnię.',
    { like: ['biuro'] }
  ),
  noun(
    'wykonanie',
    'исполнение, выполнение',
    'execution, performance',
    'Plan sprzątania jest gotowy, gorzej z jego *wykonaniem*.',
    { like: ['przedstawienie', 'występ'] }
  ),
  other(
    'żałosny',
    'жалкий',
    'pathetic, pitiful',
    'Mój bałwan wyszedł *żałosny*: mały, krzywy i od razu zmęczony.',
    { like: ['okropny', 'marny', 'kiepski'] }
  ),
  noun(
    'aparat',
    'фотоаппарат; прибор, аппарат',
    'a camera, a device',
    'Dziadek robi zdjęcia starym *aparatem* i zwykle ucina nam głowy.',
    { like: ['kamera', 'urządzenie'] }
  ),
  other(
    'wręcz',
    'прямо-таки, даже',
    'downright, even',
    'Nie lubię wstawać o szóstej, powiem więcej: *wręcz* tego nie znoszę.',
    { like: ['nawet', 'wprost', 'równy'] }
  ),
  noun(
    'uderzenie',
    'удар',
    'a blow, a strike',
    'Po jednym *uderzeniu* młotkiem obraz wisiał, a Teodor szukał plastra.',
    { like: ['cios', 'wiać', 'uderzyć', 'bić'] }
  ),
  verb(
    'żądać',
    'требовать',
    'to demand',
    'Kot o piątej rano *żąda* śniadania i nie przyjmuje wyjaśnień.',
    { like: ['wymagać', 'żądanie'], pair: 'zażądać' }
  ),
  noun('modlitwa', 'молитва', 'a prayer', 'W starym kościele było słychać tylko cichą *modlitwę*.'),
  verb(
    'poszukiwać',
    'разыскивать, искать',
    'to search for, to seek',
    'Cukiernia *poszukuje* pomocnika, który umie nie zjadać towaru.',
    { like: ['szukać'] }
  ),
  noun(
    'brawo',
    'браво; аплодисменты',
    'well done; applause',
    'Zjadłeś cały szpinak? *Brawo*, teraz medal i deser.',
    { also: ['oklaski'], like: ['oklaski'] }
  ),
  noun(
    'stolica',
    'столица',
    'a capital city',
    'Teodor zna *stolice* wszystkich państw i niestety lubi o nie pytać.'
  ),
  other('żółty', 'жёлтый', 'yellow', '*Żółty* ser znika z lodówki szybciej niż biały.'),
  noun(
    'obietnica',
    'обещание',
    'a promise',
    '*Obietnica* „zaraz pozmywam” jest ważna do następnej soboty.',
    { like: ['obiecać'] }
  ),
  noun(
    'wóz',
    'телега, повозка; тачка',
    'a cart, a wagon; a car',
    'Sąsiad mówi o swoim starym aucie „mój *wóz*” i głaszcze go po dachu.',
    { like: ['samochód', 'auto', 'samochodowy'] }
  ),
  other(
    'ostateczny',
    'окончательный',
    'final',
    'To moja *ostateczna* odpowiedź, chyba że zapytasz jeszcze raz.',
    { like: ['ostatni', 'końcowy', 'finał'] }
  ),
  noun(
    'zdarzenie',
    'происшествие, событие',
    'an event, an incident',
    '*Zdarzenie* było poważne: w biurze skończyła się kawa.',
    { like: ['wydarzenie', 'wypadek'] }
  ),
  noun(
    'pistolet',
    'пистолет',
    'a pistol, a gun',
    'W starym filmie detektyw chowa *pistolet* do kieszeni płaszcza.',
    { like: ['działo'] }
  ),
  noun(
    'senator',
    'сенатор',
    'a senator',
    'Film opowiada o *senatorze*, który zgubił w pociągu ważne przemówienie.'
  ),
  other(
    'interesujący',
    'интересный, занимательный',
    'interesting',
    'Instrukcja pralki okazała się tak *interesująca*, że pranie zaczekało.',
    { also: ['ciekawy'], like: ['ciekawy'] }
  ),
  noun(
    'zmarły',
    'покойный, умерший',
    'the deceased',
    'Rodzina wspominała *zmarłego* przy herbacie i starych zdjęciach.'
  ),
  noun(
    'schody',
    'лестница, ступеньки',
    'stairs, steps',
    '*Schody* na czwarte piętro to jedyny sport, jaki uprawiam.'
  ),
  noun(
    'pogląd',
    'взгляд, мнение',
    'a view, an opinion',
    'Mamy z bratem inne *poglądy* na to, czy skarpetki mogą leżeć na stole.',
    { like: ['opinia', 'zdanie', 'spojrzenie', 'widok'] }
  ),
  noun(
    'wielkość',
    'величина, размер; величие',
    'size; greatness',
    '*Wielkość* porcji w tej restauracji poznaje się po tym, że widać talerz.',
    { like: ['rozmiar', 'wymiar'] }
  ),
  noun(
    'zeznanie',
    'показания; налоговая декларация',
    'testimony; a tax return',
    '*Zeznanie* kota byłoby ważne, ale świadek tylko mruczy.'
  ),
  other('brudny', 'грязный', 'dirty', 'Pies jest *brudny* i szczęśliwy, dywan tylko brudny.'),
  noun(
    'procedura',
    'процедура, порядок действий',
    'a procedure',
    '*Procedura* zwrotu biletu trwa dłużej niż sama podróż.'
  ),
  verb(
    'świętować',
    'праздновать, отмечать',
    'to celebrate',
    'Pan Rudek *świętuje* urodziny drzemką i prosi o brak niespodzianek.',
    { like: ['obchodzić'] }
  ),
  other(
    'prędko',
    'быстро, скоро',
    'quickly, soon',
    'Zjedz *prędko* te lody, zanim zainteresuje się nimi pies.',
    { also: ['szybko'], like: ['szybko', 'wkrótce', 'niedługo'] }
  ),
  noun(
    'dar',
    'дар, подарок судьбы',
    'a gift, a talent',
    'Karolina ma *dar*: mówi przez godzinę i ani razu nie kaszle.',
    { like: ['prezent', 'talent'] }
  ),
  other(
    'cenny',
    'ценный',
    'valuable',
    'Zeszyt z przepisami babci jest dla nas *cenniejszy* niż serwis z porcelany.',
    { like: ['drogi'] }
  ),
  noun(
    'krzesło',
    'стул',
    'a chair',
    '*Krzesło* w przedpokoju służy do wszystkiego poza siedzeniem.'
  ),
  noun(
    'legenda',
    'легенда',
    'a legend',
    'Według *legendy* ten kamień spełnia życzenia, więc jest wytarty od dotykania.',
    { like: ['bajka', 'opowieść'] }
  ),
  verb(
    'dowodzić',
    'доказывать; командовать',
    'to prove; to command',
    'Okruszki na koszuli *dowodzą*, że ktoś tu jednak próbował ciasta.',
    { like: ['udowodnić', 'rządzić', 'rozkaz'] }
  ),
  noun(
    'osiągnięcie',
    'достижение',
    'an achievement',
    'Wstać przed budzikiem to dla mnie *osiągnięcie* roku.',
    { like: ['sukces'] }
  ),
  other(
    'kosmiczny',
    'космический; заоблачный',
    'space, cosmic; sky-high',
    'Bilety miały *kosmiczne* ceny, więc koncertu słuchaliśmy spod płotu.',
    { like: ['przestrzeń', 'pomieszczenie'] }
  ),
  other(
    'nawzajem',
    'взаимно, и тебе того же; друг друга',
    'likewise, each other',
    '– Smacznego! – *Nawzajem*, choć moja kanapka już się skończyła.',
    { also: ['wzajemnie'], like: ['wzajemnie', 'się', 'podobnie'] }
  ),
  noun(
    'kartka',
    'листок; открытка',
    'a sheet of paper; a card',
    'Lista zakupów na małej *kartce* została oczywiście w domu.',
    { like: ['karta', 'papier'] }
  ),
  other(
    'historyczny',
    'исторический',
    'historical, historic',
    'To *historyczny* dzień: nasz blok ma wreszcie działającą windę.'
  ),
  noun('wiosna', 'весна', 'spring', '*Wiosna* to pora, kiedy widać, jak brudne są okna.', {
    like: ['źródło'],
  }),
  noun(
    'oświadczenie',
    'заявление, официальное сообщение',
    'a statement, a declaration',
    'Dzieci wydały *oświadczenie*: wazon stłukł się sam.',
    { like: ['wniosek', 'podanie', 'wypowiedź'] }
  ),
  noun(
    'koleżanka',
    'знакомая, приятельница, коллега',
    'a female friend or colleague',
    '*Koleżanka* z pracy zawsze ma ładowarkę, nigdy swoją.',
    { like: ['przyjaciółka', 'kolega'] }
  ),
  noun(
    'chleb',
    'хлеб',
    'bread',
    '*Chleb* z tej piekarni jest tak dobry, że do domu donoszę najwyżej połowę.'
  ),
  noun(
    'dzieje',
    'история, судьбы',
    'history, the story of',
    '*Dzieje* naszego remontu zajęłyby trzy grube tomy.',
    { also: ['historia'], like: ['historia', 'opowieść'] }
  ),
  noun(
    'perspektywa',
    'перспектива; точка зрения',
    'a prospect; a perspective',
    '*Perspektywa* mycia okien skutecznie psuje mi piątek.'
  ),
  noun('łza', 'слеза', 'a tear', 'Przy krojeniu cebuli nawet pan Rudek ma *łzy* w oczach.'),
  noun(
    'rezultat',
    'результат, итог',
    'a result, an outcome',
    'Sam strzygłem sobie grzywkę, a *rezultat* noszę pod czapką.',
    { like: ['wynik', 'skutek', 'efekt', 'wynikać'] }
  ),
  noun(
    'okręt',
    'военный корабль',
    'a warship, a ship',
    'Z wanny dowodzi admirał: ma trzy lata i jeden gumowy *okręt*.',
    { like: ['statek'] }
  ),
  verb(
    'odciąć',
    'отрезать; отключить',
    'to cut off',
    'Teodor *odciął* metkę ze swetra i teraz nie wie, jak go prać.'
  ),
  other(
    'wspólnie',
    'вместе, сообща',
    'jointly, together',
    '*Wspólnie* ustaliliśmy, że naczynia zmywa ten, kto pierwszy się zdenerwuje.',
    { also: ['razem'], like: ['jednocześnie', 'razem'] }
  ),
  other(
    'niezbyt',
    'не очень, не слишком',
    'not very, not too',
    'Zupa była *niezbyt* słona, więc wszyscy solili po kryjomu.'
  ),
  noun(
    'szok',
    'шок, потрясение',
    'a shock',
    'Rachunek za ogrzewanie przyszedł w maju, żeby *szok* był mniejszy.'
  ),
  verb(
    'startować',
    'стартовать, взлетать; участвовать',
    'to take off, to start',
    'Samolot *startuje* punktualnie, tylko pasażer z miejsca obok jeszcze je kebab.',
    {
      like: [
        'ruszyć',
        'zacząć',
        'uczestniczyć',
        'zaczynać',
        'początek',
        'start',
        'rozpoczęcie',
        'zdjąć',
      ],
      pair: 'wystartować',
    }
  ),
  other(
    'zmęczony',
    'усталый, уставший',
    'tired',
    'Jestem tak *zmęczony*, że odpoczynek też odłożę na jutro.'
  ),
  other(
    'stamtąd',
    'оттуда',
    'from there',
    'Byłem w piwnicy i wróciłem *stamtąd* z trzema słoikami i pajęczyną.'
  ),
  other('wodny', 'водный; водяной', 'water', 'Sporty *wodne* uprawiam głównie przy zmywaniu.', {
    like: ['podlać', 'woda'],
  }),
  noun(
    'opór',
    'сопротивление',
    'resistance',
    'Kot przy kąpieli stawia taki *opór*, że to ja wychodzę umyty.'
  ),
  noun(
    'użytkownik',
    'пользователь',
    'a user',
    'Aplikacja wita mnie słowami „drogi *użytkowniku*” i od razu chce pieniędzy.'
  ),
  noun('tło', 'фон', 'a background', 'Na zdjęciu z urodzin ja jestem w *tle*, a tort w centrum.', {
    like: ['pochodzenie'],
  }),
  noun(
    'duma',
    'гордость',
    'pride',
    'Tata z *dumą* pokazuje półkę, którą powiesił, i prosi, żeby nic na niej nie stawiać.'
  ),
  noun(
    'picie',
    'питьё; что-нибудь попить',
    'drinking; something to drink',
    'Dziecko chciało *picia* dokładnie wtedy, gdy autobus ruszył.',
    { also: ['napój'], like: ['napój'] }
  ),
  verb(
    'ukazać się',
    'появиться, выйти (о книге)',
    'to appear, to come out',
    'Wreszcie *ukazała się* książka profesora, grubsza od poduszki.',
    { like: ['pojawić się', 'powstać', 'wyjść', 'wystąpić'], pair: 'ukazywać się' }
  ),
  verb(
    'wisieć',
    'висеть',
    'to hang',
    'Obraz *wisi* krzywo od roku i wszyscy udają, że tak miało być.',
    { like: ['powiesić'] }
  ),
  verb(
    'napić się',
    'попить, выпить',
    'to have a drink',
    'Po tej wspinaczce muszę *napić się* wody i poważnie przemyśleć życie.',
    { like: ['pić'] }
  ),
  verb(
    'odnieść',
    'отнести обратно; добиться (успеха)',
    'to take back; to achieve',
    'Muszę *odnieść* garnek, bo inaczej nie dostanę w nim następnej zupy.',
    { like: ['oddać', 'zwrócić', 'osiągnąć', 'uzyskać'], pair: 'odnosić' }
  ),
  noun(
    'tragedia',
    'трагедия',
    'a tragedy',
    'Skończyła się kawa, ale spokojnie, to jeszcze nie *tragedia*, to dopiero wtorek.',
    { like: ['katastrofa'] }
  ),
  verb(
    'wnieść',
    'внести, занести внутрь',
    'to carry in, to bring in',
    'Trzech panów przyszło *wnieść* szafę, czwarty, żeby mówić, jak to zrobić.',
    { like: ['wpisać', 'wprowadzić', 'sprowadzić'], pair: 'wnosić' }
  ),
  verb(
    'wzrosnąć',
    'вырасти, повыситься',
    'to rise, to increase',
    'Po urlopie *wzrosła* mi waga i spadła chęć do pracy.',
    { like: ['rosnąć', 'zwiększyć', 'przybyć'], pair: 'wzrastać' }
  ),
  noun(
    'czwartek',
    'четверг',
    'Thursday',
    '*Czwartek* to piątek dla tych, którzy w piątek mają urlop.'
  ),
];

export const gaps: Record<string, Gap> = {
  ujawnić: [
    'Gazeta nie chce ___ nazwiska swojego informatora, więc czytelnicy mogą tylko zgadywać.',
    'ujawnić | ukryć | przekręcić',
  ],
  medium: [
    'O naszym festynie mówiły lokalne ___: gazeta, radio i dwa portale.',
    'media | muzea | biura',
  ],
  doświadczyć: [
    'Póki sam nie ___ życia z małym dzieckiem, myślałem, że osiem godzin snu to nic trudnego.',
    'doświadczyłem | unikałem | zapomniałem',
  ],
  sekret: ['Powiem ci coś w ___, tylko nie mów o tym nikomu.', 'sekrecie | porządku | wypadku'],
  tablica: [
    'Na dworcu spojrzałam na ___ odjazdów: mój pociąg miał godzinę opóźnienia.',
    'tablicę | poczekalnię | kasę',
  ],
  organ: [
    'Na lekcji biologii dowiedzieliśmy się, że wątroba to ___, który pracuje także w nocy.',
    'organ | mięsień | płyn',
  ],
  wybuchnąć: [
    'W starym magazynie w nocy ___ pożar, ale strażacy ugasili go przed świtem.',
    'wybuchł | zgasł | stopniał',
  ],
  kiepski: [
    'Mam ___ słuch: kiedy śpiewam, rodzina pyta, czy coś mi się stało.',
    'kiepski | świetny | doskonały',
  ],
  gabinet: ['Pani doktor prosi następnego pacjenta do ___.', 'gabinetu | garażu | bufetu'],
  wykonanie: [
    'Projekt był świetny, tylko ___ słabe: półka spadła po godzinie.',
    'wykonanie | wynagrodzenie | ogłoszenie',
  ],
  żałosny: [
    'Z całego tortu został jeden ___ okruszek, więc gości poczęstowałam herbatą.',
    'żałosny | ogromny | sycący',
  ],
  aparat: [
    'Zabrałem ___ fotograficzny, ale zapomniałem baterii, więc nosiłem go jako ozdobę.',
    'aparat | album | kalendarz',
  ],
  wręcz: [
    'Nie jestem zmęczona, ___ przeciwnie: mam siłę na jeszcze dwa spacery.',
    'wręcz | prawie | dopiero',
  ],
  uderzenie: ['Po ___ pioruna cała wieś została bez prądu.', 'uderzeniu | naprawieniu | opłaceniu'],
  żądać: [
    'Klientka ma paragon i ___ zwrotu pieniędzy, najlepiej jeszcze dzisiaj.',
    'żąda | udziela | unika',
  ],
  modlitwa: ['Ksiądz prosi o ciszę w kościele, bo zaczyna się ___.', 'modlitwa | przerwa | zabawa'],
  poszukiwać: [
    'Firma ___ kierowcy z doświadczeniem, więc wysłałem im swój życiorys.',
    'poszukuje | unika | słucha',
  ],
  brawo: [
    'Po koncercie publiczność biła ___ tak długo, że Bociana zaśpiewała jeszcze raz.',
    'brawa | dywany | kotlety',
  ],
  stolica: [
    'Warszawa jest ___ Polski, choć Kraków bywa od niej bardziej zatłoczony.',
    'stolicą | rzeką | wyspą',
  ],
  żółty: [
    'Banan był jeszcze zielony, ale po trzech dniach zrobił się ___.',
    'żółty | niebieski | biały',
  ],
  obietnica: [
    'Złożyłem ___, że posprzątam w sobotę, i teraz cała rodzina pilnuje kalendarza.',
    'obietnicę | skargę | wizytę',
  ],
  wóz: ['Dwa konie ciągnęły po polnej drodze stary ___ pełen siana.', 'wóz | rower | fotel'],
  ostateczny: [
    'Długo się wahałam, ale to jest ___ decyzja i już jej nie zmienię.',
    'ostateczna | wstępna | tymczasowa',
  ],
  zdarzenie: [
    'Po stłuczce kierowca został na miejscu ___ i czekał na policję.',
    'zdarzenia | urodzenia | zamieszkania',
  ],
  pistolet: ['Dziecko na plaży strzelało wodą z plastikowego ___.', 'pistoletu | wiadra | leżaka'],
  senator: ['W wyborach do Senatu wybraliśmy nowego ___.', 'senatora | burmistrza | posła'],
  interesujący: [
    'Wykład był tak ___, że nawet pan Rudek ani razu nie zasnął.',
    'interesujący | nudny | usypiający',
  ],
  zmarły: [
    'W nekrologu podaje się imię i nazwisko ___ oraz datę pogrzebu.',
    'zmarłego | lekarza | sprzedawcy',
  ],
  schody: [
    'Winda nie działa, więc na piąte piętro idziemy po ___.',
    'schodach | dywanach | parapetach',
  ],
  pogląd: [
    'Nie rozmawiamy przy stole o polityce, bo każdy z nas ma inne ___.',
    'poglądy | adresy | zawody',
  ],
  wielkość: [
    'Te dwa pudełka różnią się tylko ___: jedno jest na buty, a drugie na lodówkę.',
    'wielkością | kolorem | zapachem',
  ],
  zeznanie: [
    'Świadek stłuczki złożył na policji ___ i opowiedział, co widział.',
    'zeznanie | życzenie | zaproszenie',
  ],
  brudny: [
    'Nie mam czystych kubków, wszystkie są ___ i czekają w zlewie.',
    'brudne | suche | nowe',
  ],
  procedura: [
    'Żeby dostać zezwolenie, trzeba przejść całą ___: wniosek, zdjęcia, opłatę i czekanie.',
    'procedurę | granicę | przesiadkę',
  ],
  świętować: ['Zdałam egzamin, więc wieczorem idziemy to ___!', 'świętować | przełożyć | odwołać'],
  prędko: ['Ubieraj się ___, autobus odjeżdża za dwie minuty!', 'prędko | powoli | leniwie'],
  dar: [
    'Ta dziewczynka ma ___ do języków: po miesiącu mówi więcej niż ja po roku.',
    'dar | żal | bilet',
  ],
  cenny: [
    'Nie noszę na basen ___ rzeczy, bo szafki nie zawsze dobrze się zamykają.',
    'cennych | czystych | mokrych',
  ],
  krzesło: [
    'Przy stole stoi pięć ___, a gości jest sześcioro, więc ktoś usiądzie na stołku z łazienki.',
    'krzeseł | wieszaków | ręczników',
  ],
  legenda: [
    'Dzieci w szkole wiedzą, że to tylko ___: pod Wawelem nie mieszkał żaden smok.',
    'legenda | lekcja | wycieczka',
  ],
  dowodzić: ['Te zdjęcia ___, że wczoraj w całej kuchni była mąka.', 'dowodzą | wątpią | obiecują'],
  osiągnięcie: [
    'Przebiec maraton to byłoby dla mnie wielkie ___, bo na razie biegam tylko na tramwaj.',
    'osiągnięcie | uczulenie | zwolnienie',
  ],
  kosmiczny: [
    'Rachunek za prąd jest ___, jakbyśmy ogrzewali całe osiedle.',
    'kosmiczny | skromny | zerowy',
  ],
  nawzajem: ['– Miłego weekendu! – Dziękuję, ___!', 'nawzajem | niestety | niezbyt'],
  kartka: [
    'W drukarce skończył się papier, włóż do niej chociaż jedną ___.',
    'kartkę | baterię | monetę',
  ],
  historyczny: [
    'Ta kamienica to budynek ___: ma trzysta lat i opisują go wszystkie przewodniki.',
    'historyczny | nowoczesny | tymczasowy',
  ],
  wiosna: [
    'Bociany wracają do Polski na ___, kiedy dni robią się coraz cieplejsze.',
    'wiosnę | zimę | jesień',
  ],
  oświadczenie: [
    'Po awarii rzecznik firmy wydał ___, że klientom nic nie grozi.',
    'oświadczenie | pozwolenie | skierowanie',
  ],
  koleżanka: [
    'Nie jesteśmy rodziną ani parą, to po prostu ___ z pracy.',
    'koleżanka | siostra | żona',
  ],
  chleb: ['Idę do piekarni po świeży ___ na kanapki.', 'chleb | sernik | makaron'],
  dzieje: [
    'To były najdziwniejsze wakacje w ___ naszej rodziny.',
    'dziejach | walizkach | biletach',
  ],
  perspektywa: [
    'Z ___ czasu tamta kłótnia o pilota wydaje się po prostu śmieszna.',
    'perspektywy | prędkości | długości',
  ],
  łza: ['Film był tak smutny, że pod koniec ___ płynęły mi po policzkach.', 'łzy | napisy | brwi'],
  rezultat: ['Uczył się całą noc, a ___? Zasnął na egzaminie.', 'rezultat | przepis | rozkład'],
  okręt: ['Po przepustce marynarze wrócili na ___ i wypłynęli w morze.', 'okręt | peron | strych'],
  odciąć: [
    'Nie zapłaciliśmy rachunków i firma może nam ___ prąd.',
    'odciąć | podarować | pożyczyć',
  ],
  wspólnie: [
    'Nikt nie dałby rady sam nieść tej szafy, więc wnieśliśmy ją ___.',
    'wspólnie | osobno | samotnie',
  ],
  niezbyt: [
    'Film był ___ ciekawy: po pięciu minutach spałem jak dziecko.',
    'niezbyt | bardzo | wyjątkowo',
  ],
  szok: [
    'Kiedy otworzyłam rachunek za telefon, przeżyłam ___ i usiadłam na podłodze.',
    'szok | urlop | ślub',
  ],
  startować: [
    'W tym biegu ___ trzysta osób, a do mety dobiegło tylko dwieście.',
    'startowało | wygrało | dojechało',
  ],
  zmęczony: [
    'Po całym dniu przeprowadzki byłem tak ___, że zasnąłem w butach.',
    'zmęczony | wyspany | wypoczęty',
  ],
  stamtąd: ['Poszedłem na strych i przyniosłem ___ stare narty.', 'stamtąd | dokąd | nigdzie'],
  wodny: [
    'Po jeziorze pływaliśmy rowerem ___, aż rozbolały nas nogi.',
    'wodnym | górskim | miejskim',
  ],
  opór: ['Osioł stawiał ___ i za nic nie chciał ruszyć z miejsca.', 'opór | namiot | parasol'],
  użytkownik: [
    'Żeby założyć konto na stronie, trzeba wymyślić nazwę ___ i hasło.',
    'użytkownika | kierownika | urzędnika',
  ],
  tło: [
    'Sfotografowałam czarnego kota na czarnym ___ i na zdjęciu widać tylko oczy.',
    'tle | świetle | śniegu',
  ],
  duma: ['Rodzice pękają z ___, bo córka wygrała konkurs recytatorski.', 'dumy | zimna | głodu'],
  picie: ['Weź ze sobą coś do ___, bo na szlaku nie ma sklepów.', 'picia | czytania | ubrania'],
  'ukazać się': [
    'Nowa powieść tej pisarki ___ się w księgarniach w maju.',
    'ukaże | schowa | zgubi',
  ],
  wisieć: ['Nad kanapą ___ duży obraz z żaglówką.', 'wisi | biegnie | siedzi'],
  'napić się': ['Strasznie chce mi się pić, muszę się ___ wody.', 'napić | nauczyć | bać'],
  odnieść: [
    'Pożyczyłem od sąsiadki drabinę i muszę ją dziś ___, bo jutro sama jej potrzebuje.',
    'odnieść | sprzedać | wyrzucić',
  ],
  tragedia: ['Nie róbmy ___ z tego, że zupa jest trochę za słona.', 'tragedii | kolacji | przerwy'],
  wnieść: [
    'Winda nie działa, więc musimy ___ kanapę na trzecie piętro po schodach.',
    'wnieść | rozłożyć | sprzedać',
  ],
  wzrosnąć: [
    'W styczniu rachunki za prąd ___, bo całymi dniami działało ogrzewanie i paliło się światło.',
    'wzrosły | spadły | zniknęły',
  ],
  czwartek: ['Po środzie, a przed piątkiem jest ___.', 'czwartek | wtorek | poniedziałek'],
};

export const signs: Record<string, Sign> = {
  tablica: 'mdi:billboard',
  aparat: 'mdi:camera',
  poszukiwać: 'mdi:flashlight',
  schody: 'mdi:escalator',
  krzesło: 'mdi:stool',
  kosmiczny: 'mdi:satellite',
  kartka: 'mdi:note',
  chleb: 'mdi:baguette',
  okręt: 'mdi:submarine',
  wodny: 'mdi:water-polo',
  użytkownik: 'mdi:laptop-account',
};
