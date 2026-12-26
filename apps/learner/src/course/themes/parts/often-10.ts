import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun('kolor', 'цвет', 'a colour', 'Jaki *kolor* mają ściany w twoim pokoju?', {
    also: ['barwa'],
  }),
  other('kiedykolwiek', 'когда-либо', 'ever', 'To najlepszy sernik, jaki *kiedykolwiek* jadłem.', {
    like: ['kiedyś'],
  }),
  verb(
    'stanowić',
    'составлять, являться',
    'to make up, to be',
    'Czynsz *stanowi* połowę moich wydatków.',
    { like: ['zawierać', 'być', 'zmyślić', 'bądź'] }
  ),
  noun('pacjent', 'пациент', 'a patient', 'Następny *pacjent* proszony jest do gabinetu.', {
    like: ['chory', 'cierpliwy'],
  }),
  other('zielony', 'зелёный', 'green', 'Czekam na *zielone* światło, a pies już poszedł.'),
  noun('zamiar', 'намерение', 'an intention', 'Mam *zamiar* wstać wcześniej. Od jutra.', {
    like: ['cel', 'plany', 'pomysł'],
  }),
  noun(
    'szacunek',
    'уважение',
    'respect',
    'Mam wielki *szacunek* dla ludzi, którzy wstają o piątej.',
    { like: ['szanować'] }
  ),
  other('martwy', 'мёртвый', 'dead', 'Zimą ogród wygląda jak *martwy*, ale to tylko sen.', {
    like: ['zmarły'],
  }),
  other(
    'narodowy',
    'национальный',
    'national',
    'Stadion *Narodowy* widać z daleka, parking trochę gorzej.',
    { like: ['krajowy', 'państwowy'] }
  ),
  verb(
    'doprowadzić',
    'довести, привести (к чему-то)',
    'to lead to, to bring to',
    'Jeden mail *doprowadził* do trzech zebrań.',
    { like: ['powodować', 'prowadzić', 'dotrzeć'], pair: 'doprowadzać' }
  ),
  noun('koń', 'лошадь, конь', 'a horse', '*Koń* patrzy na moją kanapkę, a ja patrzę na jego zęby.'),
  other('bogaty', 'богатый', 'rich', 'Ma *bogatą* rodzinę i jedną parę butów.', {
    also: ['zamożny'],
  }),
  verb(
    'interesować się',
    'интересоваться',
    'to be interested in',
    '*Interesuję się* gotowaniem, zwłaszcza cudzym.',
    { also: ['pasjonować się'], pair: 'zainteresować się' }
  ),
  verb('usiąść', 'сесть (на стул)', 'to sit down', 'Chciałem na chwilę *usiąść*, a wstałem rano.', {
    also: ['siąść'],
    like: ['wsiąść'],
    pair: 'siadać',
  }),
  other(
    'polityczny',
    'политический',
    'political',
    'Przy obiedzie nie poruszamy tematów *politycznych*.'
  ),
  noun('dusza', 'душа', 'a soul', 'Ten sweter ma dziury, ale też *duszę*.', { like: ['nastrój'] }),
  noun('agent', 'агент', 'an agent', '*Agent* nieruchomości nazwał piwnicę „przytulnym studiem”.', {
    also: ['pośrednik'],
    like: ['pośrednik'],
  }),
  verb(
    'aresztować',
    'арестовать',
    'to arrest',
    'W filmie detektyw każe *aresztować* właściciela hotelu.',
    { also: ['zatrzymać'], like: ['areszt', 'aresztowanie'] }
  ),
  other('słaby', 'слабый', 'weak', 'Mam *słabą* pamięć do nazwisk, za to świetną do cen masła.', {
    like: ['kiepski'],
  }),
  other(
    'warto',
    'стоит (имеет смысл)',
    'it’s worth it',
    '*Warto* czytać umowę, zanim się ją podpisze.',
    { like: ['opłacać się'] }
  ),
  other('osobisty', 'личный', 'personal', 'To moje *osobiste* zdanie, w pracy mówię coś innego.', {
    like: ['własny', 'prywatny'],
  }),
  noun(
    'koleś',
    'чувак, парень (разг.)',
    'a bloke, a guy',
    'Jakiś *koleś* zajął naszą ławkę i udaje, że śpi.',
    { also: ['gość', 'facet'], like: ['gość', 'facet', 'chłopak', 'kolega', 'kumpel', 'chłop'] }
  ),
  other(
    'pozostały',
    'остальной, оставшийся',
    'remaining',
    'Dwa jabłka możesz zjeść, *pozostałe* są na kompot.',
    { also: ['reszta', 'inny'], like: ['reszta', 'inny'] }
  ),
  noun(
    'napis',
    'надпись',
    'a sign, an inscription',
    'Na kubku szefa jest *napis* „Najlepszy tata”, więc o podwyżkę pytam przy kawie.',
    { like: ['nagłówek', 'tytuł', 'plakat', 'podpisać', 'znak', 'tablica'] }
  ),
  verb('bić', 'бить', 'to beat, to strike', 'Zegar *bije* północ, a ja dopiero siadam do nauki.', {
    like: ['uderzyć', 'walić', 'pokonać', 'uderzenie'],
    pair: 'pobić',
  }),
  noun(
    'dyrektor',
    'директор',
    'a director, a head',
    '*Dyrektor* prosi o krótkie zebranie, więc bierzemy kanapki.',
    {
      also: ['kierownik', 'szef'],
      like: [
        'kierownik',
        'pracodawca',
        'szef',
        'prezes',
        'reżyser',
        'głowa',
        'zmierzać',
        'łeb',
        'podążać',
      ],
    }
  ),
  other('biedny', 'бедный', 'poor', '*Biedny* kaktus: przez rok nikt go nie zauważył.', {
    also: ['ubogi'],
    like: ['kiepski', 'marny'],
  }),
  other(
    'ulubiony',
    'любимый, излюбленный',
    'favourite',
    'Moje *ulubione* ćwiczenie to leżenie na macie.'
  ),
  other('niski', 'низкий, невысокий', 'low, short', 'Ceny są *niskie* tylko na plakacie.', {
    like: ['krótki', 'krótko', 'nisko'],
  }),
  noun('tył', 'зад, задняя часть', 'the back', 'Usiadłam z *tyłu* i od razu zasnęłam.', {
    like: ['z tyłu', 'plecy', 'popierać', 'tylny'],
  }),
  noun(
    'układ',
    'уговор; система, схема',
    'a deal, a layout',
    'Zawarliśmy *układ*: ja gotuję, on chwali.',
    { also: ['umowa', 'system'], like: ['umowa', 'rozwiązanie', 'interes', 'system'] }
  ),
  other(
    'iż',
    'что (книжное)',
    'that (formal)',
    'Informujemy, *iż* winda jest nieczynna do odwołania.',
    { also: ['że'], like: ['że', 'to', 'ten', 'który', 'ów'] }
  ),
  noun(
    'usta',
    'рот, губы',
    'a mouth, lips',
    'Otworzyłam *usta* ze zdziwienia: tata zgolił wąsy po trzydziestu latach.',
    { also: ['buzia', 'wargi'] }
  ),
  noun(
    'panna',
    'незамужняя; панна',
    'a single woman, a miss',
    '*Panna* młoda szuka drugiego buta, a goście jedzą już zupę.',
    { like: ['przegapić'] }
  ),
  noun(
    'sala',
    'зал, аудитория, палата',
    'a hall, a room',
    '*Sala* jest pełna, a mówca szuka slajdów.',
    { like: ['pokój', 'pomieszczenie', 'izba', 'miejsce'] }
  ),
  verb(
    'umieścić',
    'поместить, разместить',
    'to place, to put',
    '*Umieściłem* kaktus na szafie, żeby nikt nie czuł się zagrożony.',
    {
      also: ['położyć', 'postawić'],
      like: ['położyć', 'postawić', 'włożyć', 'powiesić', 'miejsce'],
      pair: 'umieszczać',
    }
  ),
  other(
    'złoty',
    'золотой',
    'golden, gold',
    'Mam *złoty* zegarek po dziadku i plastikowy budzik po sobie.',
    { like: ['złoto'] }
  ),
  other(
    'szczególnie',
    'особенно',
    'especially',
    'Lubię poranki, *szczególnie* te, które zaczynają się w południe.',
    { also: ['zwłaszcza'], like: ['przede wszystkim', 'specjalnie', 'wyjątkowo', 'zwłaszcza'] }
  ),
  noun(
    'wartość',
    'ценность, стоимость',
    'value, worth',
    '*Wartość* tej lampy to głównie wspomnienia i kurz.',
    { like: ['koszt', 'kwota', 'znaczenie', 'cena', 'wart'] }
  ),
  other(
    'słodki',
    'сладкий; милый',
    'sweet, cute',
    'Ten szczeniak jest tak *słodki*, że wybaczam mu kapcie.',
    { like: ['miły', 'uroczy', 'kochanie'] }
  ),
  noun(
    'oddział',
    'отделение, филиал',
    'a branch, a ward',
    'Mój bank zamknął *oddział* obok domu i otworzył aplikację.',
    { like: ['zespół', 'placówka', 'gałąź'] }
  ),
  other(
    'obcy',
    'чужой, незнакомый',
    'strange, foreign',
    '*Obcy* pies przywitał mnie serdeczniej niż własny.',
    { also: ['nieznajomy'], like: ['cudzy', 'cudzoziemiec', 'dziwny', 'zagraniczny'] }
  ),
  verb(
    'wymyślić',
    'придумать',
    'to think up, to invent',
    '*Wymyśliłem* świetną wymówkę, ale zapomniałem, przed czym miała mnie uratować.',
    { like: ['zmyślić', 'stworzyć'], pair: 'wymyślać' }
  ),
  other(
    'zgodnie',
    'согласно; дружно',
    'according to',
    '*Zgodnie* z instrukcją wystarczy dziesięć minut. Minęła sobota.',
    { also: ['według'], like: ['według'] }
  ),
  other(
    'wyraźnie',
    'ясно, отчётливо; явно',
    'clearly',
    'Było *wyraźnie* napisane „ciągnąć”, a ja pchałem.',
    { like: ['jasno'] }
  ),
  noun(
    'morderstwo',
    'убийство (умышленное)',
    'a murder',
    'W tym kryminale *morderstwo* jest dopiero w trzecim rozdziale.',
    { also: ['zabójstwo'], like: ['zbrodnia', 'przestępstwo', 'zamordować'] }
  ),
  verb(
    'wezwać',
    'вызвать, призвать',
    'to call, to summon',
    'Musiałem *wezwać* ślusarza: klucze były w domu, a ja na klatce.',
    {
      like: [
        'zadzwonić po',
        'wołać',
        'wywołać',
        'sprowadzić',
        'połączenie',
        'dzwonić',
        'nazwać',
        'wezwanie',
      ],
      pair: 'wzywać',
    }
  ),
  noun('wsparcie', 'поддержка', 'support', 'Potrzebuję *wsparcia* i kogoś, kto wniesie szafę.', {
    also: ['pomoc'],
    like: ['rada', 'opieka', 'pomoc', 'poparcie', 'wspierać', 'utrzymać', 'popierać'],
  }),
  other(
    'jakikolwiek',
    'какой-либо, любой',
    'any, whatever',
    'Wezmę *jakikolwiek* stolik, byle nie przy toalecie.',
    { also: ['obojętnie jaki'], like: ['dowolny', 'wszelki', 'każdy', 'jakiś', 'cokolwiek'] }
  ),
  other(
    'niebezpieczny',
    'опасный',
    'dangerous',
    'Nie ma nic bardziej *niebezpiecznego* niż otwarta paczka orzeszków.',
    { also: ['groźny'], like: ['szkodliwy'] }
  ),
  noun(
    'powodzenie',
    'успех, удача',
    'success, good luck',
    'Jutro egzamin? *Powodzenia*, trzymam kciuki i kanapkę.',
    { also: ['sukces', 'szczęście'], like: ['sukces', 'szczęście', 'szansa'] }
  ),
  other(
    'szczerze',
    'искренне, честно',
    'honestly, sincerely',
    '*Szczerze*? Tej czapki nie da się uratować.',
    { also: ['uczciwie'] }
  ),
  noun(
    'przyjaciółka',
    '(близкая) подруга',
    'a close female friend',
    'Moja *przyjaciółka* wie, gdzie trzymam czekoladę, i to jest problem.',
    { also: ['koleżanka'], like: ['koleżanka'] }
  ),
  other(
    'śmieszny',
    'смешной',
    'funny',
    'Mam w paszporcie tak *śmieszne* zdjęcie, że na lotnisku pokazują je kolegom.',
    { also: ['zabawny'], like: ['zabawny'] }
  ),
  other(
    'fajnie',
    'здорово, классно (разг.)',
    'nicely, great',
    '*Fajnie*, że jesteś, weź z dołu ziemniaki.',
    {
      also: ['super', 'świetnie'],
      like: ['super', 'świetnie', 'dobrze', 'miło', 'wielki', 'świetny', 'wspaniale', 'ładnie'],
    }
  ),
  noun(
    'kłopot',
    'проблема, хлопоты',
    'trouble, a problem',
    'Mam *kłopot*: kupiłem szafę, która nie przechodzi przez drzwi.',
    { also: ['problem'], like: ['przeszkoda', 'usterka', 'problem'] }
  ),
  verb(
    'dbać',
    'заботиться, беречь',
    'to take care of',
    '*Dbam* o zdrowie: czekoladę jem na spacerze.',
    { also: ['troszczyć się'], like: ['opiekować się', 'chronić'], pair: 'zadbać' }
  ),
  noun('maj', 'май', 'May', 'W *maju* wszystko kwitnie, a ja kicham.', { like: ['oby'] }),
  noun(
    'obóz',
    'лагерь',
    'a camp',
    'Na *obozie* nauczyłem się rozpalać ognisko i tęsknić za łóżkiem.',
    { like: ['wycieczka'] }
  ),
  other('prawy', 'правый (не левый)', 'right', 'W *prawej* kieszeni mam klucze, w lewej dziurę.', {
    like: ['prawo', 'odpowiedni', 'właściwy', 'tuż', 'słuszny'],
  }),
  noun(
    'jazda',
    'езда, поездка',
    'riding, driving',
    '*Jazda* próbna trwała godzinę, parkowanie drugą.',
    { like: ['trasa', 'podróż', 'wyjazd', 'wycieczka'] }
  ),
  noun('klucz', 'ключ', 'a key', 'Szukałem *kluczy* pół godziny. Były w drzwiach.', {
    like: ['kluczowy'],
  }),
  noun(
    'opieka',
    'уход, присмотр, опека',
    'care',
    'Roślina pod moją *opieką* uczy się samodzielności.',
    { like: ['wsparcie', 'nadzór', 'troska', 'odejście'] }
  ),
  noun(
    'babcia',
    'бабушка',
    'a grandma',
    '*Babcia* mówi, że nic nie jadłem, choć jadłem trzy razy.'
  ),
  other(
    'znany',
    'известный',
    'well-known',
    'Jest *znany* w całym bloku z tego, że gra na flecie.',
    { also: ['sławny'], like: ['sławny', 'słynny', 'popularny'] }
  ),
  verb('bronić', 'защищать', 'to defend', 'Kot *broni* kartonu, jakby to był zamek.', {
    also: ['chronić'],
    like: ['chronić'],
    pair: 'obronić',
  }),
  noun(
    'telewizja',
    'телевидение, телевизор',
    'television',
    'W *telewizji* znowu powtórki, nawet prognoza z wczoraj.',
    { also: ['telewizor'], like: ['telewizor', 'telewizyjny'] }
  ),
  verb(
    'przybyć',
    'прибыть; прибавляться',
    'to arrive; to increase',
    'Goście *przybyli* godzinę wcześniej, a ja byłem jeszcze w ręczniku.',
    {
      also: ['przyjechać', 'przyjść'],
      like: [
        'dotrzeć',
        'dojechać',
        'pojawić się',
        'zwiększyć',
        'wzrosnąć',
        'przyjechać',
        'nadejść',
        'wpłynąć',
      ],
      pair: 'przybywać',
    }
  ),
  noun(
    'uczeń',
    'ученик, школьник',
    'a pupil',
    'Najpilniejszy *uczeń* w klasie zapytał o zadanie w piątek o piętnastej.'
  ),
  noun(
    'zbrodnia',
    '(тяжкое) преступление',
    'a serious crime',
    'Detektyw wraca na miejsce *zbrodni*, bo zapomniał notesu.',
    { also: ['przestępstwo'], like: ['przestępstwo', 'morderstwo'] }
  ),
  verb('płakać', 'плакать', 'to cry', 'Zawsze *płaczę* na filmach, nawet na tych o samochodach.'),
];

export const gaps: Record<string, Gap> = {
  kolor: [
    'Czerwony to mój ulubiony ___, dlatego mam czerwone buty, kurtkę i nawet czajnik.',
    'kolor | smak | zapach',
  ],
  kiedykolwiek: [
    'Czy ___ jadłeś lepszą zupę? Ja nie, więc proszę o przepis i o dokładkę.',
    'kiedykolwiek | nigdy | wkrótce',
  ],
  stanowić: [
    'Kobiety ___ ponad połowę mieszkańców Polski, mężczyzn jest trochę mniej.',
    'stanowią | zajmują | zarabiają',
  ],
  pacjent: [
    'Dentysta ma dziś tylu ___, że na obiad starczy mu czasu tylko na jabłko.',
    'pacjentów | pasażerów | czytelników',
  ],
  zielony: [
    'Poczekaj, aż zapali się ___ światło, dopiero wtedy przejdziemy.',
    'zielone | czerwone | żółte',
  ],
  zamiar: [
    'Mam ___ w sobotę pomalować kuchnię: farbę już kupiłem i pożyczyłem drabinę.',
    'zamiar | zakaz | wstyd',
  ],
  szacunek: [
    'Mam do niej ogromny ___: sama wychowała troje dzieci i jeszcze skończyła studia.',
    'szacunek | żal | wstręt',
  ],
  martwy: [
    'Telefon leżał na stole całkiem ___: bateria rozładowała się do zera.',
    'martwy | głośny | jasny',
  ],
  narodowy: [
    'Jedenasty listopada to w Polsce święto ___, więc urzędy są zamknięte.',
    'narodowe | rodzinne | szkolne',
  ],
  doprowadzić: [
    'Ten film ___ mnie do łez, zużyłam całą paczkę chusteczek.',
    'doprowadził | zachęcił | przekonał',
  ],
  koń: [
    'Daj ___ marchewkę, tylko trzymaj dłoń płasko, bo ma duże zęby.',
    'koniowi | kotu | gołębiowi',
  ],
  bogaty: [
    'Wujek jest tak ___, że kupił drugi dom nad morzem i zapłacił od razu całość.',
    'bogaty | biedny | chudy',
  ],
  'interesować się': [
    'Od dziecka ___ się gwiazdami, więc na urodziny dostała teleskop.',
    'interesowała | martwiła | brzydziła',
  ],
  usiąść: ['Nogi mnie bolą po całym dniu, muszę na chwilę ___.', 'usiąść | pobiec | skoczyć'],
  polityczny: [
    'Na zajęciach mówimy o partiach, wyborach i innych sprawach ___.',
    'politycznych | kulinarnych | sportowych',
  ],
  dusza: [
    'Wujek to ___ towarzystwa: na każdym weselu pierwszy zaczyna tańczyć.',
    'dusza | szyja | noga',
  ],
  agent: [
    'Zadzwonił ___ ubezpieczeniowy i zaproponował tańszą polisę na mieszkanie.',
    'agent | klient | kierowca',
  ],
  aresztować: [
    'Sąd postanowił ___ podejrzanego na trzy miesiące, bo mógł uciec za granicę.',
    'aresztować | zwolnić | przeprosić',
  ],
  słaby: [
    'Zasięg zrobił się tak ___, że co chwilę słyszałam tylko pół zdania.',
    'słaby | mocny | darmowy',
  ],
  warto: ['Ten film naprawdę ___ obejrzeć, choćby dla samej muzyki.', 'warto | wolno | trudno'],
  osobisty: [
    'Na lotnisku proszę przygotować paszport albo dowód ___.',
    'osobisty | rejestracyjny | rodzinny',
  ],
  koleś: [
    'Do dyrektora nie mówi się „siema”, jakby to był twój ___ z boiska.',
    'koleś | teść | zięć',
  ],
  pozostały: [
    'Jeden pokój już pomalowaliśmy, a ___ trzy czekają na lepszy nastrój.',
    'pozostałe | poprzednie | gotowe',
  ],
  napis: [
    'Nie zauważyłam ___ „Świeżo malowane” i teraz mam zieloną spódnicę.',
    'napisu | adresu | biletu',
  ],
  bić: ['Psa nie wolno ___, nawet jeśli pogryzł ci nowe buty.', 'bić | głaskać | karmić'],
  dyrektor: [
    'Nauczycielka wysłała go do ___, bo trzeci raz rozbił piłką tę samą lampę.',
    'dyrektora | fryzjera | dentysty',
  ],
  biedny: [
    '___ piesek, cały dzień siedział sam i nikt się z nim nie bawił.',
    'Biedny | Bogaty | Dumny',
  ],
  ulubiony: [
    'To mój ___ kubek: piję z niego od dziesięciu lat i nikomu go nie daję.',
    'ulubiony | obcy | papierowy',
  ],
  niski: [
    'Sufit w piwnicy jest tak ___, że wysocy goście muszą się schylać.',
    'niski | wysoki | czysty',
  ],
  tył: ['Dzieci jadą w samochodzie z ___, a przód należy do dorosłych.', 'tyłu | przodu | dołu'],
  układ: ['Zróbmy taki ___: ja wyprowadzam psa rano, a ty wieczorem.', 'układ | wykład | zakręt'],
  iż: ['Informujemy, ___ od poniedziałku biblioteka będzie czynna krócej.', 'iż | aż | niż'],
  usta: [
    'Nie mówi się z pełnymi ___, choćby wiadomość była bardzo pilna.',
    'ustami | talerzami | kieszeniami',
  ],
  panna: [
    'Na weselu wszyscy czekali na ___ młodą, która zapodziała gdzieś welon.',
    'pannę | damę | ciocię',
  ],
  sala: [
    'Wykład przeniesiono do większej ___, bo studenci siedzieli już na parapetach.',
    'sali | kuchni | łazienki',
  ],
  umieścić: [
    'Organizatorzy ___ plan budynku tuż przy wejściu, żeby nikt nie błądził.',
    'umieścili | ukryli | zniszczyli',
  ],
  złoty: ['Pięćdziesiąt lat po ślubie obchodzi się ___ wesele.', 'złote | srebrne | drewniane'],
  szczególnie: [
    'Uwielbiam owoce, ___ truskawki: w czerwcu mogłabym nie jeść nic innego.',
    'szczególnie | ostrożnie | rzadko',
  ],
  wartość: [
    'Ten stary zegar nie ma dużej ___, ale dziadek nie sprzedałby go za nic.',
    'wartości | prędkości | ciekawości',
  ],
  słodki: [
    'Nie słodzę tej herbaty, bo sok malinowy w niej jest dość ___.',
    'słodki | gorzki | kwaśny',
  ],
  oddział: [
    'Nową kartę można odebrać w najbliższym ___ banku.',
    'oddziale | rozdziale | przedziale',
  ],
  obcy: [
    'Mama powtarzała mi: nigdy nie wsiadaj do samochodu z ___ ludźmi.',
    'obcymi | bliskimi | znanymi',
  ],
  wymyślić: [
    'Nie mam prezentu dla taty, pomóż mi coś ___, bo krawat już był.',
    'wymyślić | wyrzucić | zgubić',
  ],
  zgodnie: [
    '___ z umową czynsz płacimy do dziesiątego każdego miesiąca.',
    'Zgodnie | Razem | Wraz',
  ],
  wyraźnie: [
    'Proszę mówić powoli i ___, bo na linii słychać trzaski.',
    'wyraźnie | szybko | cicho',
  ],
  morderstwo: [
    'Lubię kryminały: na początku jest ___, a na końcu wiadomo, kto je popełnił.',
    'morderstwo | śledztwo | wesele',
  ],
  wezwać: [
    'Woda zalewa łazienkę, trzeba natychmiast ___ hydraulika.',
    'wezwać | odwołać | pożegnać',
  ],
  wsparcie: [
    'Była po oblanym egzaminie i potrzebowała ___, więc przyszłam z zupą i zostałam.',
    'wsparcia | spokoju | samotności',
  ],
  jakikolwiek: [
    'Jeśli pojawią się ___ pytania, proszę dzwonić, odbieram do szóstej.',
    'jakiekolwiek | żadne | niczyje',
  ],
  niebezpieczny: [
    'Nie wchodź na ten lód, jest cienki i bardzo ___.',
    'niebezpieczny | bezpieczny | wygodny',
  ],
  powodzenie: [
    'Jutro masz rozmowę o pracę? Życzę ci ___ i trzymam kciuki!',
    'powodzenia | spóźnienia | bezrobocia',
  ],
  szczerze: [
    'Powiedz ___, co o tym myślisz: wolę przykrą prawdę niż miłe słówka.',
    'szczerze | grzecznie | pochlebnie',
  ],
  przyjaciółka: [
    'Od pierwszej klasy siedzimy w jednej ławce i mówimy sobie wszystko: to moja ___.',
    'przyjaciółka | nauczycielka | teściowa',
  ],
  śmieszny: [
    'Film był tak ___, że ze śmiechu rozlałem herbatę na kanapę.',
    'śmieszny | smutny | nudny',
  ],
  fajnie: ['Było naprawdę ___, musimy to kiedyś powtórzyć!', 'fajnie | nudno | przykro'],
  kłopot: [
    'Mam ___ z drukarką: zamiast tekstu wychodzą z niej puste kartki.',
    'kłopot | porządek | spokój',
  ],
  dbać: ['Dziadek bardzo ___ o swój rower: co tydzień go myje i smaruje.', 'dba | prosi | pyta'],
  maj: [
    'Matury w Polsce zaczynają się w ___, kiedy kwitną kasztany.',
    'maju | marcu | listopadzie',
  ],
  obóz: [
    'Latem syn jedzie na ___ harcerski i przez dwa tygodnie będzie spał w namiocie.',
    'obóz | urlop | koncert',
  ],
  prawy: ['W Polsce samochody jeżdżą ___ stroną drogi.', 'prawą | lewą | górną'],
  jazda: ['Do pracy mam godzinę ___ autobusem, więc po drodze czytam.', 'jazdy | spaceru | lotu'],
  klucz: [
    'Nie mogę wejść do domu, bo zapodziałem gdzieś ___ do mieszkania.',
    'klucz | zamek | wieszak',
  ],
  opieka: [
    'Niemowlę wymaga ciągłej ___, nie można go zostawić samego nawet na chwilę.',
    'opieki | nauki | przerwy',
  ],
  babcia: ['Mama mojej mamy to moja ___.', 'babcia | ciocia | teściowa'],
  znany: [
    'To bardzo ___ aktor: ludzie zaczepiają go na ulicy i proszą o zdjęcie.',
    'znany | obcy | nieśmiały',
  ],
  bronić: [
    'W czerwcu siostra chce ___ pracę magisterską, więc od rana siedzi nad książkami.',
    'obronić | zgubić | ukryć',
  ],
  telewizja: [
    'Dziadek ogląda ___ tak głośno, że sąsiedzi znają wszystkie wiadomości.',
    'telewizję | gazetę | wystawę',
  ],
  przybyć: [
    'Strażacy ___ na miejsce po pięciu minutach i szybko ugasili ogień.',
    'przybyli | odjechali | uciekli',
  ],
  uczeń: [
    'Nauczycielka postawiła ___ z trzeciej klasy piątkę za zadanie domowe.',
    'uczniowi | dyrektorowi | lekarzowi',
  ],
  zbrodnia: [
    'Detektyw w powieści przez trzysta stron szuka sprawcy ___.',
    'zbrodni | nagrody | śledztwa',
  ],
  płakać: [
    'Kroję cebulę i ___, choć to zwykła zupa, a nie smutny film.',
    'płaczę | ziewam | śpiewam',
  ],
};

export const signs: Record<string, Sign> = {
  pacjent: 'mdi:iv-bag',
  martwy: 'mdi:skull-scan',
  koń: 'mdi:horse-variant-fast',
  bogaty: 'mdi:sack-percent',
  usiąść: 'mdi:seat',
  polityczny: 'mdi:ballot-recount',
  napis: 'mdi:sign-text',
  bić: 'mdi:mixed-martial-arts',
  słodki: 'mdi:candycane',
  wezwać: 'mdi:air-horn',
  wsparcie: 'mdi:help-network',
  niebezpieczny: 'mdi:radioactive',
  dbać: 'mdi:human-baby-changing-table',
  obóz: 'mdi:caravan',
  jazda: 'mdi:car-cruise-control',
  klucz: 'mdi:car-key',
  opieka: 'mdi:cradle',
  bronić: 'mdi:shield-car',
  telewizja: 'mdi:television-classic',
};
