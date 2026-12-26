import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'egzamin',
    'экзамен',
    'an exam',
    'Do *egzaminu* zostały dwa dni, więc Karolina umyła wszystkie okna.'
  ),
  verb(
    'zdać',
    'сдать экзамен',
    'to pass an exam',
    'Dzejson *zdał* egzamin i z radości podniósł całą komisję.',
    { pair: 'zdawać' }
  ),
  verb(
    'oblać',
    'провалить экзамен',
    'to fail an exam',
    'Profesor *oblał* własny egzamin. Zadania były naprawdę trudne.',
    { pair: 'oblewać' }
  ),
  noun(
    'ocena',
    'оценка',
    'a mark, a grade',
    'Najlepszą *ocenę* dostał student, który zapytał profesora o kota.'
  ),
  noun(
    'notatka',
    'заметка, запись',
    'a note',
    'Mam *notatki* z całego roku, ale nikt nie umie ich przeczytać, nawet ja.'
  ),
  noun(
    'wymowa',
    'произношение',
    'pronunciation',
    'Uczę się *wymowy* słowa „szczęście”, a sąsiedzi myślą, że zamiatam.'
  ),
  noun(
    'słownik',
    'словарь',
    'a dictionary',
    'Ten *słownik* waży trzy kilo, więc Dzejson podnosi go raz prawą, raz lewą ręką.'
  ),
  verb(
    'przetłumaczyć',
    'перевести на другой язык',
    'to translate',
    'Karolina *przetłumaczyła* mi długi list z urzędu jednym słowem: „nie”.',
    { pair: 'tłumaczyć' }
  ),
  verb(
    'zapamiętać',
    'запомнить',
    'to memorise',
    'Żeby *zapamiętać* nowe słowo, profesor pisze je na ręce. Dziś ma tam już całe zdanie.',
    { pair: 'zapamiętywać' }
  ),
  verb(
    'zapomnieć',
    'забыть',
    'to forget',
    'Profesor *zapomniał* parasola, więc wrócił po niego i zostawił kapelusz.',
    { pair: 'zapominać' }
  ),
  verb(
    'poprawić',
    'исправить',
    'to correct',
    'Nauczycielka *poprawiła* mi osiem błędów w słowie „cześć”.',
    { like: ['naprawić'], pair: 'poprawiać' }
  ),
  noun(
    'pomyłka',
    'ошибка по невнимательности',
    'a mistake, a mix-up',
    'Ktoś zadzwonił do mnie przez *pomyłkę* i rozmawialiśmy dwie godziny.',
    { also: ['błąd'], like: ['nieporozumienie'] }
  ),
  noun(
    'przykład',
    'пример',
    'an example',
    'Daję dzieciom dobry *przykład*: jem zupę, kiedy patrzą.'
  ),
  noun(
    'zajęcia',
    'занятия',
    'classes',
    '*Zajęcia* z jogi zaczynają się o szóstej rano. Nikt jeszcze nie sprawdził, czy to prawda.',
    { also: ['lekcje'], like: ['szkolenie', 'wykład'] }
  ),
  verb(
    'skupić się',
    'сосредоточиться',
    'to concentrate',
    'Trudno *skupić się* na pracy, kiedy u sąsiadów jest tak podejrzanie cicho.',
    { pair: 'skupiać się' }
  ),
  verb(
    'ćwiczyć',
    'упражняться, тренироваться',
    'to practise, to exercise',
    'Bociana *ćwiczy* gamy o siódmej rano, a pan Rudek ćwiczy cierpliwość.',
    { pair: 'poćwiczyć' }
  ),
  noun(
    'podręcznik',
    'учебник',
    'a textbook',
    'Profesor napisał *podręcznik* o tym, jak nie gubić notatek. Rękopis gdzieś się zapodział.'
  ),
  noun(
    'wypracowanie',
    'сочинение (школьное)',
    'a school essay',
    'Moje *wypracowanie* miało być o wakacjach, a wyszło głównie o korku w drodze nad morze.'
  ),
  noun(
    'rozdział',
    'глава (книги)',
    'a chapter',
    'W pierwszym *rozdziale* nic się nie dzieje, ale za to bardzo dokładnie.'
  ),
  noun(
    'zdanie',
    'предложение (фраза); мнение',
    'a sentence, an opinion',
    'To *zdanie* jest tak długie, że pod koniec nie pamiętam początku.'
  ),
  noun(
    'znaczenie',
    'значение, смысл',
    'meaning, importance',
    'Słowo „zamek” ma kilka *znaczeń*: można w nim mieszkać albo się z nim szarpać przy kurtce.'
  ),
  noun(
    'tłumaczenie',
    'перевод (на другой язык)',
    'a translation',
    'Automatyczne *tłumaczenie* menu obiecywało nam „pieróg z zaskoczenia”.'
  ),
  noun(
    'błąd',
    'ошибка (в тексте, расчётах)',
    'a mistake',
    'Szukałam *błędu* w rachunkach przez godzinę, a on siedział w pierwszej linijce.',
    { like: ['pomyłka'] }
  ),
  other(
    'biegle',
    'свободно (говорить на языке)',
    'fluently',
    'W CV mówię po francusku *biegle*, a na żywo głównie się uśmiecham.'
  ),
  noun('poziom', 'уровень', 'a level', 'Mój *poziom* polskiego rośnie, kiedy nikt nie słucha.'),
  noun(
    'postęp',
    'прогресс, продвижение вперёд',
    'progress',
    'Robię *postępy*: rozumiem już, że kasjerka pyta o torbę, a nie o moje plany.'
  ),
  noun(
    'uczelnia',
    'вуз',
    'a university or college',
    '*Uczelnia* profesora ma cztery budynki i on zwykle czeka w niewłaściwym.'
  ),
  noun(
    'stypendium',
    'стипендия',
    'a scholarship',
    'Całe pierwsze *stypendium* poszło na lampkę do biurka i bardzo wygodne krzesło.'
  ),
  noun(
    'przedmiot',
    'учебный предмет; вещь',
    'a school subject, an object',
    'Mój ulubiony *przedmiot* to przerwa, ale nie ma jej na świadectwie.'
  ),
  noun(
    'wiedza',
    'знания',
    'knowledge',
    'Cała moja *wiedza* o ogrodnictwie mieści się w zdaniu: kaktusa nie topić.'
  ),
  noun(
    'korepetycje',
    'занятия с репетитором',
    'private tuition',
    'Po *korepetycjach* z fizyki syn rozumie już, dlaczego spadł mu telefon.',
    { also: ['lekcje prywatne'] }
  ),
  noun(
    'ściąga',
    'шпаргалка',
    'a cheat sheet',
    'Robiłem *ściągę* tak starannie, że przy okazji wszystkiego się nauczyłem.'
  ),
  noun(
    'sprawdzian',
    'контрольная работа',
    'a class test',
    '*Sprawdzian* trwał czterdzieści minut, z czego trzydzieści szukałem długopisu.'
  ),
  verb(
    'policzyć',
    'посчитать',
    'to count',
    '*Policzyłam* świeczki na torcie i postanowiłam zostawić tylko jedną.',
    { pair: 'liczyć' }
  ),
  verb(
    'opanować',
    'освоить; овладеть собой',
    'to master, to control',
    'W tydzień *opanowałam* jedno zdanie: „Poproszę wolniej”.',
    { pair: 'opanowywać' }
  ),
  verb(
    'sprawdzić',
    'проверить',
    'to check',
    '*Sprawdziłem* trzy razy, czy zamknąłem okno, i ani razu, czy mam klucze.',
    { pair: 'sprawdzać' }
  ),
  verb(
    'podkreślić',
    'подчеркнуть',
    'to underline, to stress',
    '*Podkreśliłam* w książce wszystko, co ważne, i teraz ważniejsze są miejsca bez kresek.',
    { pair: 'podkreślać' }
  ),
  noun(
    'zeszyt',
    'тетрадь',
    'an exercise book, a notebook',
    'Na okładce *zeszytu* napisałem „Nowe życie”. W środku jest lista zakupów.'
  ),
  noun(
    'długopis',
    'ручка (шариковая)',
    'a pen, a ballpoint',
    'Bank rozdaje klientom *długopisy*, ale ten przy okienku wisi na łańcuszku.',
    { like: ['pokrętło', 'ucho'] }
  ),
  noun(
    'ołówek',
    'карандаш (простой)',
    'a pencil',
    'Postanowienia noworoczne piszę *ołówkiem*. W lutym łatwiej je poprawić.'
  ),
  noun(
    'gumka',
    'ластик; резинка (для волос)',
    'an eraser; a hair band',
    'Moja *gumka* wymazuje tak dokładnie, że razem z błędem znika kawałek kartki.',
    { also: ['gumka do mazania', 'gumka do włosów', 'gumka recepturka'] }
  ),
  noun(
    'linijka',
    'линейка; строчка (текста)',
    'a ruler; a line (of text)',
    'Teodor zmierzył *linijką* plasterki sera. Różnica wynosi milimetr, trzeba będzie to omówić.',
    { like: ['linia', 'bajer', 'władca'] }
  ),
  noun(
    'nożyczki',
    'ножницы',
    'scissors',
    'Na opakowaniu *nożyczek* jest napis: „Otwierać nożyczkami”.'
  ),
  noun(
    'świadectwo',
    'школьный табель; свидетельство',
    'a school report; a certificate',
    'Brat schował *świadectwo* tak dobrze, że do dziś nie wiemy, co miał z fizyki.',
    { like: ['zaświadczenie', 'dyplom', 'dowód', 'akt'] }
  ),
  noun(
    'dyplom',
    'диплом',
    'a diploma, a degree certificate',
    'Nad biurkiem wisi mój *dyplom*, a obok instrukcja drukarki. Zaglądam tylko do niej.',
    { like: ['świadectwo', 'zaświadczenie'] }
  ),
  noun(
    'matura',
    'матура, выпускной экзамен',
    'final exams at secondary school',
    'Po *maturze* z matematyki wszyscy liczyli punkty. Każdemu wyszło inaczej.',
    { also: ['egzamin maturalny', 'egzamin dojrzałości'], like: ['egzamin'] }
  ),
];

export const gaps: Record<string, Gap> = {
  egzamin: [
    'Na ___ z polskiego miałam opowiedzieć o pogodzie. Po kwadransie poprosili, żebym przestała.',
    'egzaminie | peronie | paragonie',
  ],
  zdać: [
    'Bociana ___ egzamin ustny, chociaż wszystkie odpowiedzi zaśpiewała.',
    'zdała | zatrudniła | przymierzyła',
  ],
  oblać: [
    'Kto nie odpowie na żadne pytanie, ten ___ egzamin, nawet jeśli ma ładny krawat.',
    'obleje | podleje | zakręci',
  ],
  ocena: [
    'W polskiej szkole najlepsza ___ to szóstka. Mój brat do dziś mówi mamie, że jedynka.',
    'ocena | recepta | kołysanka',
  ],
  notatka: ['Z całego wykładu mam jedną ___: „Kupić mleko”.', 'notatkę | przesiadkę | podwyżkę'],
  wymowa: ['Muszę poprawić ___: poprosiłam o bułkę, a dostałam półkę.', 'wymowę | kaucję | powódź'],
  słownik: [
    'Nie zgaduj, sprawdź to słowo w ___, zanim wyślesz życzenia szefowej.',
    'słowniku | bagażu | odkurzaczu',
  ],
  przetłumaczyć: [
    'Ktoś ___ to menu na polski za pomocą telefonu i teraz mogę zamówić „smażony dywan”.',
    'przetłumaczył | zatrudnił | podlał',
  ],
  zapamiętać: [
    'Nie zapisuj kodu na kartce, tylko go ___. To przecież cztery zera.',
    'zapamiętaj | podlej | ostrzyż',
  ],
  zapomnieć: [
    'Weszłam do kuchni i ___, po co. Na wszelki wypadek zjadłam ciastko.',
    'zapomniałam | zażartowałam | odpoczęłam',
  ],
  poprawić: [
    'Profesor ___ wszystkie błędy czerwonym długopisem, a potem kupił nowy długopis.',
    'poprawił | wypożyczył | ostrzygł',
  ],
  pomyłka: [
    'Przepraszam, to chyba ___. Zamawiałam jedną pizzę, nie jedenaście.',
    'pomyłka | przesiadka | kołysanka',
  ],
  przykład: [
    'Nie rozumiem tej zasady. Może pani podać jakiś ___, najlepiej z kotem?',
    'przykład | sufit | katar',
  ],
  zajęcia: [
    'Zapisałam się na ___ z rysunku. Po miesiącu moje koło jest już prawie okrągłe.',
    'zajęcia | lotniska | zaświadczenia',
  ],
  'skupić się': [
    'Nie mogę się ___ na nauce, bo z kuchni pachnie sernikiem.',
    'skupić | przeziębić | wprowadzić',
  ],
  ćwiczyć: [
    'Cały tydzień ___ jedno zdanie, a pani w urzędzie odpowiedziała mi po angielsku.',
    'ćwiczyłam | strzygłam | podlewałam',
  ],
  podręcznik: [
    'Nowego ___ do polskiego nie ma w bibliotece, więc muszę go kupić w księgarni.',
    'podręcznika | sprawdzianu | egzaminu',
  ],
  wypracowanie: [
    'Mam napisać ___ na dwie strony o moim ulubionym miejscu. Na razie mam tylko tytuł.',
    'wypracowanie | zaświadczenie | skierowanie',
  ],
  rozdział: [
    'Ta książka ma dziesięć ___. Mam za sobą dwa, więc zostało jeszcze osiem.',
    'rozdziałów | okładek | uczniów',
  ],
  zdanie: [
    'Ułóż ___ z tym słowem. Pamiętaj o wielkiej literze na początku i kropce na końcu.',
    'zdanie | śniadanie | ubezpieczenie',
  ],
  znaczenie: [
    'Nie rozumiem tego słowa, więc sprawdzam w słowniku jego ___.',
    'znaczenie | ćwiczenie | opóźnienie',
  ],
  tłumaczenie: [
    'Urząd nie przyjmie dokumentu po rosyjsku. Potrzebne jest jego ___ na polski.',
    'tłumaczenie | zaproszenie | ogłoszenie',
  ],
  błąd: [
    'W słowie „który” jest „u” zamiast „ó”. To ___, popraw go przed wysłaniem.',
    'błąd | zeszyt | słownik',
  ],
  biegle: [
    'Teodor mówi po angielsku ___: bez namysłu wyjaśni nawet, jak działa silnik.',
    'biegle | ledwo | słabo',
  ],
  poziom: [
    'Ten kurs jest dla mnie za łatwy, więc chcę przejść na wyższy ___.',
    'poziom | zeszyt | rachunek',
  ],
  postęp: [
    'Widać u ciebie duży ___: miesiąc temu ani słowa, a dziś obiad zamówiony po polsku.',
    'postęp | błąd | dług',
  ],
  uczelnia: [
    'Córka chce studiować medycynę, ale ___ w naszym mieście nie ma takiego kierunku.',
    'uczelnia | przychodnia | cukiernia',
  ],
  stypendium: [
    'Miała świetne oceny, więc uczelnia przyznała jej ___ na cały rok.',
    'stypendium | upomnienie | skierowanie',
  ],
  przedmiot: [
    'Chemia to mój ulubiony ___, bo na lekcjach coś czasem wybucha.',
    'przedmiot | korytarz | dzwonek',
  ],
  wiedza: [
    'Profesor ma ogromną ___ o starożytnym Rzymie, ale nie wie, gdzie położył okulary.',
    'wiedzę | ocenę | walizkę',
  ],
  korepetycje: [
    'Z matematyką jest słabo, więc rodzice płacą za ___ dwa razy w tygodniu.',
    'korepetycje | wakacje | nadgodziny',
  ],
  ściąga: [
    'Na sprawdzianie nauczycielka zabrała mu ___ ze wzorami z fizyki, schowaną w rękawie.',
    'ściągę | legitymację | parasolkę',
  ],
  sprawdzian: [
    'Jutro mamy ___ z historii, więc dziś wieczorem wszyscy nagle otwierają zeszyty.',
    'sprawdzian | semestr | remont',
  ],
  policzyć: [
    '___, ile nas jest, bo muszę wiedzieć, ile krzeseł przynieść z kuchni.',
    'Policz | Przesuń | Przymierz',
  ],
  opanować: [
    'Ćwiczy grę na pianinie od roku, ale wciąż nie udało mu się ___ tej trudnej melodii.',
    'opanować | przetłumaczyć | zaparkować',
  ],
  sprawdzić: [
    'Nie wiem, czy drzwi są zamknięte. Wrócę i ___, bo inaczej nie zasnę.',
    'sprawdzę | pomaluję | przesunę',
  ],
  podkreślić: [
    'Weź ołówek i ___ w tekście wszystkie czasowniki. Linijka leży na biurku.',
    'podkreśl | podlej | podłącz',
  ],
  zeszyt: [
    'Nauczyciel dyktuje temat lekcji, a uczniowie zapisują go w ___.',
    'zeszytach | plecakach | piórnikach',
  ],
  długopis: ['Umowę proszę podpisać ___, bo ołówek łatwo wytrzeć.', 'długopisem | linijką | gumką'],
  ołówek: [
    'Zaznacz na ścianie miejsce na półkę, ale ___, żeby potem łatwo wytrzeć ślad gumką.',
    'ołówkiem | farbą | tuszem',
  ],
  gumka: [
    'Narysowałam krzesło z pięcioma nogami. Masz ___? Jedną zaraz wymażę.',
    'gumkę | linijkę | kredkę',
  ],
  linijka: [
    'Weź ___ i zmierz, czy ta kreska ma dokładnie dwanaście centymetrów.',
    'linijkę | gumkę | kredkę',
  ],
  nożyczki: [
    'Nie rwij papieru rękami, gwiazdki na choinkę wycina się ___.',
    'nożyczkami | pędzlami | farbami',
  ],
  świadectwo: [
    'Na koniec roku szkolnego każdy uczeń dostaje ___ z ocenami, a potem ma dwa miesiące wakacji.',
    'świadectwo | stypendium | zwolnienie',
  ],
  dyplom: [
    'Po pięciu latach studiów odebrałam ___ magistra i mama od razu powiesiła go na ścianie.',
    'dyplom | rachunek | plakat',
  ],
  matura: [
    'Skończył liceum, ale na studia w tym roku nie pójdzie, bo nie zdał ___.',
    'matury | sesji | jazdy',
  ],
};

export const signs: Record<string, Sign> = {
  egzamin: 'stopwatch',
  zdać: 'mdi:clipboard-check',
  oblać: 'thumbs-down',
  ocena: 'star',
  notatka: 'journal',
  wymowa: 'ear',
  słownik: 'book',
  przetłumaczyć: 'language',
  zapamiętać: 'bookmark',
  zapomnieć: 'mdi:head-remove',
  poprawić: 'color-wand',
  pomyłka: 'close-circle',
  przykład: 'bulb',
  zajęcia: 'easel',
  'skupić się': 'locate',
  ćwiczyć: 'barbell',
  podręcznik: 'mdi:book-education',
  wypracowanie: 'mdi:pencil',
  rozdział: 'mdi:book-marker',
  zdanie: 'mdi:text',
  znaczenie: 'mdi:head-lightbulb',
  tłumaczenie: 'mdi:translate',
  błąd: 'mdi:close-box',
  biegle: 'mdi:run-fast',
  poziom: 'mdi:podium',
  postęp: 'mdi:progress-clock',
  uczelnia: 'mdi:school',
  stypendium: 'mdi:cash-check',
  przedmiot: 'mdi:cube',
  wiedza: 'mdi:brain',
  korepetycje: 'mdi:human-male-board',
  ściąga: 'mdi:script-text-key',
  sprawdzian: 'mdi:file-check',
  policzyć: 'mdi:abacus',
  opanować: 'mdi:yoga',
  sprawdzić: 'mdi:check',
  podkreślić: 'mdi:check-underline',
  zeszyt: 'mdi:notebook-multiple',
  długopis: 'fa:pen',
  ołówek: 'fa:pencil',
  gumka: 'fa:eraser',
  linijka: 'fa:ruler',
  nożyczki: 'fa:scissors',
  świadectwo: 'fa:certificate',
  dyplom: 'fa:award',
  matura: 'fa:graduation-cap',
};
