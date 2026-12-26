import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'podobnie',
    'похожим образом, так же',
    'similarly, likewise',
    'Bociana śpiewa w wannie *podobnie* jak na scenie, tylko sąsiedzi nie biją braw.',
    { like: ['tak samo', 'nawzajem'] }
  ),
  other(
    'wewnętrzny',
    'внутренний',
    'internal, inner',
    'Teodor ma *wewnętrzny* budzik, który dzwoni w soboty o szóstej. Wyłączyć się go nie da.',
    { like: ['krajowy'] }
  ),
  noun(
    'komisja',
    'комиссия',
    'a committee, a commission',
    '*Komisja* obradowała trzy godziny i ustaliła, że musi się spotkać jeszcze raz.',
    { like: ['komitet', 'zlecenie'] }
  ),
  verb(
    'polegać',
    'заключаться в; полагаться на',
    'to consist in; to rely on',
    'Moja dieta *polega* na tym, że słodycze jem na stojąco.',
    { like: ['ufać'] }
  ),
  noun(
    'fan',
    'фанат, поклонник',
    'a fan',
    'Jestem wielkim *fanem* porannego biegania. Oglądam je z okna.',
    { like: ['kibic'] }
  ),
  other(
    'północny',
    'северный',
    'northern, north',
    'Karolina mówi, że wieje *północny* wiatr, i mówi to z ciepłego studia.',
    { like: ['północ'] }
  ),
  noun(
    'jajo',
    'яйцо (крупное или в науке)',
    'an egg (large, or in science)',
    'Przed wejściem do muzeum stoi wielkie *jajo* z betonu i wszyscy robią sobie przy nim zdjęcia.',
    { like: ['jajko'] }
  ),
  other(
    'międzynarodowy',
    'международный',
    'international',
    'Teodor pracuje w *międzynarodowej* firmie i kłóci się o kaloryfer w trzech językach.'
  ),
  other(
    'w trakcie',
    'во время, в ходе',
    'during, in the course of',
    '*W trakcie* zebrania pan Rudek zamknął oczy, żeby lepiej słuchać.',
    { like: ['podczas'] }
  ),
  noun(
    'zakład',
    'предприятие, мастерская; пари',
    'a plant, a workshop; a bet',
    'Ojciec przez trzydzieści lat pracował w jednym *zakładzie* i do dziś wstaje o piątej.',
    { like: ['fabryka', 'firma', 'przedsiębiorstwo', 'roślina', 'sadzić'] }
  ),
  other(
    'wysoko',
    'высоко',
    'high up, high',
    'Kot siedzi *wysoko* na szafie i patrzy na odkurzacz jak na wroga.',
    { like: ['wysoki'] }
  ),
  verb(
    'zachować',
    'сохранить; (с się) повести себя',
    'to keep, to preserve; (się: to behave)',
    '*Zachowałam* paragon, tylko nie pamiętam, w której kurtce.',
    { like: ['zostawić', 'dotrzymać', 'trzymać'], pair: 'zachowywać' }
  ),
  noun(
    'poczucie',
    'ощущение, чувство (чего-то)',
    'a sense, a feeling of',
    'Po trzech godzinach prasowania mam *poczucie*, że koszule się rozmnażają.',
    { like: ['uczucie', 'wrażenie', 'poczuć', 'sens', 'rozum', 'wyczuwać'] }
  ),
  noun(
    'koncert',
    'концерт',
    'a concert',
    'Na *koncercie* Bociany drżały szyby, a pan Rudek spał w czwartym rzędzie.',
    { like: ['występ'] }
  ),
  other(
    'zazwyczaj',
    'как правило',
    'usually, as a rule',
    '*Zazwyczaj* wstaję o siódmej, a o siódmej trzydzieści naprawdę.',
    { like: ['zwykle', 'normalnie'] }
  ),
  noun(
    'mapa',
    'карта (географическая)',
    'a map',
    'Dzejson obrócił *mapę* trzy razy i ogłosił, że to rzeka płynie w złą stronę.',
    { also: ['plan'], like: ['karta'] }
  ),
  other(
    'dziesięć',
    'десять',
    'ten',
    '– Za *dziesięć* minut wychodzę – mówi Dzejson i włącza suszarkę.'
  ),
  verb(
    'nastąpić',
    'наступить (о событии), произойти',
    'to occur, to come about',
    'Po długiej ciszy *nastąpiło* to, czego wszyscy się bali: profesor wyjął drugi wykład.',
    { like: ['zdarzyć się', 'wydarzyć się', 'nadejść', 'odbyć się'], pair: 'następować' }
  ),
  verb(
    'uzyskać',
    'получить, добиться',
    'to obtain, to gain',
    'Po godzinie na infolinii *uzyskałam* informację, że mam zadzwonić na inną infolinię.',
    { like: ['zdobyć', 'otrzymać', 'dostać', 'osiągnąć', 'zyskać', 'odebrać', 'odnieść'] }
  ),
  noun(
    'przestrzeń',
    'пространство',
    'space',
    'Po wyprzedaży starych gratów w garażu jest tyle *przestrzeni*, że słychać echo.',
    { like: ['miejsce', 'kosmiczny', 'pomieszczenie'] }
  ),
  noun(
    'strefa',
    'зона',
    'a zone, an area',
    'To *strefa* ciszy, więc pan Rudek chce tam zamieszkać.',
    { like: ['obszar', 'teren', 'powierzchnia', 'dziedzina', 'rejon'] }
  ),
  noun(
    'płyta',
    'плита; пластинка, диск',
    'a slab, a plate; a record',
    'Dzejson puszcza w salonie starą *płytę* i strzyże do rytmu, więc grzywki wychodzą w trzy czwarte.',
    { like: ['album', 'dysk', 'talerz', 'nagrać', 'zapis', 'rekord'] }
  ),
  noun(
    'data',
    'дата',
    'a date (day of the month)',
    'Profesor zna *datę* każdej bitwy, ale rocznicę ślubu ma zapisaną na dłoni.',
    { like: ['termin', 'randka'] }
  ),
  other(
    'chętnie',
    'охотно, с удовольствием',
    'gladly, willingly',
    '*Chętnie* pomogę ci w przeprowadzce. Mogę na przykład pilnować kanapy.',
    { like: ['chętnie bym'] }
  ),
  noun(
    'metoda',
    'метод, способ',
    'a method',
    'Teodor ma własną *metodę* na składanie prześcieradła z gumką. Nikt jeszcze nie dotrwał do końca pokazu.',
    { like: ['sposób'] }
  ),
  other(
    'mocny',
    'крепкий; сильный (удар, свет)',
    'strong',
    'Po tej *mocnej* kawie pan Rudek zasnął dopiero po dziesięciu minutach.',
    { like: ['silny', 'potężny'] }
  ),
  other(
    'osobiście',
    'лично',
    'personally, in person',
    'Szarlotka *osobiście* sprawdziła, czy sernik się udał. Trzy razy.'
  ),
  verb(
    'przetrwać',
    'выдержать, пережить; уцелеть',
    'to survive, to last through',
    'Nasz namiot *przetrwał* burzę, tylko o dziesięć metrów dalej.',
    { like: ['przeżyć', 'wytrzymać'] }
  ),
  verb(
    'udowodnić',
    'доказать',
    'to prove',
    'Teodor wyjął paragon i *udowodnił*, że to on ostatnio kupował kawę.',
    { like: ['wykazać'] }
  ),
  noun(
    'sprzedaż',
    'продажа',
    'a sale, selling',
    'Mieszkanie na *sprzedaż* ma widok na park, jeśli stanąć na wannie.',
    { like: ['handel'] }
  ),
  noun(
    'stół',
    'стол',
    'a table',
    'Przy świątecznym *stole* zostawiamy jedno wolne miejsce. Zwykle to z chwiejącym się krzesłem.'
  ),
  other(
    'zachodni',
    'западный',
    'western, west',
    'Okna od *zachodniej* strony latem zamieniają sypialnię w piekarnik z łóżkiem.',
    { like: ['zachód'] }
  ),
  verb(
    'pozbyć się',
    'избавиться',
    'to get rid of',
    'Chcę *pozbyć się* starego fotela, ale on wraca ze śmietnika razem z mężem.',
    { like: ['usunąć', 'wyrzucić'] }
  ),
  noun(
    'plecy',
    'спина',
    'a back',
    'Od siedzenia przy biurku bolą mnie *plecy*, więc położyłam się na podłodze i pracuję dalej.',
    { like: ['tył', 'popierać', 'tylny'] }
  ),
  noun(
    'bomba',
    'бомба; здорово! (разг.)',
    'a bomb; (great!)',
    'Film o rozbrajaniu *bomby* trwał trzy godziny, z czego dwie przecinali kabelek.'
  ),
  noun(
    'kanał',
    'канал',
    'a canal, a channel',
    'Teodor przełącza *kanał* za każdym razem, gdy ktoś w programie kładzie łyżkę nie tam, gdzie trzeba.',
    { like: ['stacja'] }
  ),
  noun(
    'akt',
    'акт (пьесы, документ)',
    'an act; a certificate, a deed',
    'Po pierwszym *akcie* połowa sali wyszła na kawę, a druga połowa się obudziła.',
    { like: ['dokument', 'zaświadczenie', 'postępować', 'czyn'] }
  ),
  noun(
    'ząb',
    'зуб',
    'a tooth',
    'Profesor tak długo szukał bolącego *zęba* na planszy u dentystki, że przestało go boleć.'
  ),
  noun(
    'ksiądz',
    'священник (католический)',
    'a priest',
    '*Ksiądz* ogłosił, że w sobotę przy parafii będzie zbiórka książek.'
  ),
  noun(
    'wrzesień',
    'сентябрь',
    'September',
    'We *wrześniu* dzieci wracają do szkoły, a rodzice odzyskują ciszę do czternastej.'
  ),
  noun(
    'sygnał',
    'сигнал; гудок в телефоне',
    'a signal; a tone',
    'Trzy razy słyszałam *sygnał*, potem pocztę głosową, a on siedział obok z telefonem.',
    { like: ['znak', 'dźwięk'] }
  ),
  other(
    'mieć ochotę',
    'хотеть (под настроение), быть не прочь',
    'to feel like, to fancy',
    'Można *mieć ochotę* na pierogi i ani trochę nie mieć ochoty ich lepić.',
    { like: ['chcieć', 'chętnie bym', 'pragnąć'] }
  ),
  noun(
    'technologia',
    'технология; техника (вообще)',
    'technology',
    'Nowoczesna *technologia* pozwala panu Rudkowi zgasić światło bez wstawania, więc nie wstaje.',
    { like: ['technika', 'sprzęt'] }
  ),
  noun(
    'biznes',
    'бизнес, дело',
    'business',
    'Siostrzenica otworzyła *biznes*: sprzedaje lemoniadę, a kupuje ją głównie mama.',
    {
      like: [
        'firma',
        'interes',
        'działalność',
        'przedsiębiorstwo',
        'sprawa',
        'robota',
        'akta',
        'zajęcie',
      ],
    }
  ),
  noun(
    'restauracja',
    'ресторан',
    'a restaurant',
    'W tej *restauracji* kelner jest tak uprzejmy, że aż głupio poprosić o sól.',
    { like: ['bar', 'lokal'] }
  ),
  other(
    'niebieski',
    'синий, голубой',
    'blue',
    'Dzejson ufarbował brodę na kolor *niebieski* i teraz klienci proszą o to samo.'
  ),
  noun(
    'kolacja',
    'ужин',
    'supper, dinner',
    'Na *kolację* miały być warzywa na parze, ale pizza przyjechała szybciej niż silna wola.'
  ),
  noun(
    'magazyn',
    'склад; журнал (глянцевый)',
    'a warehouse; a magazine',
    'Paczka od tygodnia leży w *magazynie* i podobno bardzo za mną tęskni.',
    { like: ['czasopismo', 'gazeta', 'skład'] }
  ),
  other(
    'w pobliżu',
    'поблизости, неподалёку',
    'nearby, in the vicinity',
    'Czy jest tu *w pobliżu* toaleta? To jest pytanie na wczoraj.',
    { like: ['blisko', 'niedaleko', 'obok'] }
  ),
  verb(
    'przenieść',
    'перенести, переместить',
    'to carry over, to move, to transfer',
    'Trzeba *przenieść* pianino do drugiego pokoju i koledzy nagle przypomnieli sobie o kręgosłupach.',
    { like: ['przełożyć', 'przesunąć'], pair: 'przenosić' }
  ),
  other(
    'wschodni',
    'восточный',
    'eastern, east',
    'Sypialnia od *wschodniej* strony budzi o czwartej, i to za darmo.',
    { like: ['wschód'] }
  ),
  other(
    'powoli',
    'медленно; постепенно',
    'slowly; gradually',
    'Pan Rudek schodzi po schodach *powoli*, żeby po drodze zdążyć się poskarżyć.',
    { like: ['wolno'] }
  ),
  other(
    'podstawowy',
    'основной, базовый',
    'basic, fundamental',
    'Umiem gotować na poziomie *podstawowym*, to znaczy woda mi wychodzi.',
    { like: ['główny'] }
  ),
  verb(
    'śledzić',
    'следить (за кем-то, за новостями)',
    'to follow, to track',
    'Pies *śledzi* wzrokiem każdy kęs, jakby to był mecz o wszystko.',
    { like: ['obserwować', 'pilnować', 'ślad', 'tor', 'podążać'] }
  ),
  noun(
    'konkurs',
    'конкурс',
    'a competition, a contest',
    'Na *konkurs* ciast zgłoszono sześć serników i jeden podejrzanie równy, ze sklepu.',
    { like: ['zawody', 'turniej', 'konkurencja'] }
  ),
  noun('natura', 'природа; натура', 'nature', 'Kocham *naturę*, o ile ma dobry zasięg i toaletę.', {
    like: ['charakter'],
  }),
  verb(
    'kontrolować',
    'контролировать; проверять',
    'to control, to check',
    'Próbuję *kontrolować* wydatki, ale promocja na sery kontroluje mnie.',
    { like: ['sprawdzić', 'pilnować', 'opanować', 'kontrola'] }
  ),
  other(
    'dosyć',
    'довольно, достаточно',
    'enough, rather',
    'Mam *dosyć* tej pogody, poproszę inną z tej samej półki.',
    { like: ['dość', 'wystarczająco', 'raczej'] }
  ),
  other(
    'osiem',
    'восемь',
    'eight',
    'Sklep otwierają za *osiem* minut, a ja już stoję pod drzwiami z pustym brzuchem.'
  ),
  noun(
    'relacja',
    'отношения (связь); репортаж',
    'a relationship; a report',
    '*Relacja* na żywo z gotowania bigosu trwała dwa dni i do końca miała widzów.',
    { like: ['związek', 'stosunek', 'zgłosić', 'raport', 'protokół'] }
  ),
  noun(
    'gaz',
    'газ',
    'gas',
    'Profesor wrócił z połowy drogi, żeby sprawdzić, czy zakręcił *gaz* pod czajnikiem, którego nie postawił.'
  ),
  verb(
    'odzyskać',
    'вернуть себе (утраченное)',
    'to get back, to recover',
    '*Odzyskałem* pilota po trzech dniach. Leżał w lodówce obok masła.',
    { also: ['odebrać'], like: ['znaleźć', 'wyzdrowieć'] }
  ),
  noun(
    'silnik',
    'двигатель, мотор',
    'an engine, a motor',
    '*Silnik* nie odpala, więc Teodor otworzył maskę i patrzy na niego z wyrzutem.'
  ),
  noun(
    'reakcja',
    'реакция',
    'a reaction, a response',
    'Na wiadomość o zebraniu w piątek *reakcja* sali była jedna: cisza i szukanie wymówek.',
    { like: ['odpowiedź'] }
  ),
  other(
    'pusty',
    'пустой',
    'empty',
    'Otwieram lodówkę, *pusta*. Otwieram jeszcze raz, licząc na cud.'
  ),
  noun(
    'student',
    'студент',
    'a student (at university)',
    '*Student* mówi, że uczył się całą noc. Konkretnie jedną: dzisiejszą.',
    { like: ['uczeń'] }
  ),
  noun(
    'serial',
    'сериал',
    'a TV series',
    'Obejrzałem tylko jeden odcinek *serialu*, a zrobiła się czwarta rano.',
    { like: ['film'] }
  ),
  other(
    'tuż',
    'совсем рядом, вплотную; сразу',
    'just, right (next to / before)',
    'Sklep jest *tuż* za rogiem, więc idę w kapciach i spotykam szefa.',
    {
      like: [
        'blisko',
        'obok',
        'od razu',
        'prawo',
        'odpowiedni',
        'prawy',
        'właściwy',
        'słuszny',
        'sprawiedliwy',
        'tylko',
      ],
    }
  ),
  noun(
    'bar',
    'бар, забегаловка',
    'a bar, a snack bar',
    'W *barze* mlecznym pierogi kosztują tyle co w innych miejscach serwetka.',
    { like: ['restauracja', 'lokal'] }
  ),
  noun(
    'premier',
    'премьер-министр',
    'a prime minister',
    '*Premier* spotkał się dziś z ministrami, a potem odpowiadał na pytania dziennikarzy.'
  ),
];

export const gaps: Record<string, Gap> = {
  podobnie: [
    'Brat chodzi ___ jak tata, z rękami za plecami. Z daleka łatwo ich pomylić.',
    'podobnie | inaczej | osobno',
  ],
  wewnętrzny: [
    'Syrop jest do użytku ___: pije się go rano i wieczorem.',
    'wewnętrznego | zewnętrznego | służbowego',
  ],
  komisja: [
    'Na egzaminie ustnym pytania zadawała mi trzyosobowa ___, a ja miałem pustkę w głowie.',
    'komisja | kolejka | rodzina',
  ],
  polegać: [
    '– Na czym ___ twoja nowa praca? – Odbieram telefony i przepraszam za opóźnienia.',
    'polega | zarabia | oszczędza',
  ],
  fan: [
    'Jestem wielkim ___ tego serialu: widziałem każdy odcinek trzy razy i mam koszulkę z bohaterem.',
    'fanem | przeciwnikiem | sąsiadem',
  ],
  północny: [
    'Gdańsk leży w ___ części Polski, nad samym morzem.',
    'północnej | południowej | środkowej',
  ],
  jajo: [
    'Na wystawie o dinozaurach leżało skamieniałe ___ wielkości piłki. Nikt nie próbował go smażyć.',
    'jajo | pióro | gniazdo',
  ],
  międzynarodowy: [
    'To festiwal ___: w zeszłym roku przyjechały zespoły z dwudziestu krajów.',
    'międzynarodowy | osiedlowy | domowy',
  ],
  'w trakcie': [
    'Proszę nie wysiadać ___ jazdy, pociąg zatrzyma się dopiero na stacji.',
    'w trakcie | po zakończeniu | przed rozpoczęciem',
  ],
  zakład: [
    'Przegrałem ___ z siostrą, bo nie wytrzymałem tygodnia bez czekolady, i teraz ja zmywam.',
    'zakład | mecz | proces',
  ],
  wysoko: ['Słoiki stoją tak ___, że bez drabiny ich nie dosięgnę.', 'wysoko | nisko | blisko'],
  zachować: [
    'Proszę ___ ten paragon, przyda się przy reklamacji albo zwrocie.',
    'zachować | wyrzucić | podrzeć',
  ],
  poczucie: [
    'Teodor ma duże ___ humoru, tylko opowiada dowcipy z poważną miną.',
    'poczucie | zdanie | pojęcie',
  ],
  koncert: [
    'Mam dwa bilety na ___ w filharmonii, grają Chopina. Pójdziesz ze mną?',
    'koncert | wykład | trening',
  ],
  zazwyczaj: [
    '___ jeżdżę do pracy rowerem, ale dziś leje, więc wyjątkowo wziąłem autobus.',
    'Zazwyczaj | Rzadko | Niechętnie',
  ],
  mapa: [
    'Zanim ruszymy w góry, sprawdźmy na ___, gdzie biegnie szlak.',
    'mapie | paragonie | termometrze',
  ],
  dziesięć: ['Na obu dłoniach człowiek ma razem ___ palców.', 'dziesięć | osiem | dwanaście'],
  nastąpić: [
    'Po wymianie baterii powinna ___ poprawa, a tu telefon rozładowuje się jeszcze szybciej.',
    'nastąpić | ustąpić | zniknąć',
  ],
  uzyskać: [
    'Żeby ___ zgodę na remont balkonu, trzeba najpierw napisać do spółdzielni.',
    'uzyskać | stracić | ukryć',
  ],
  przestrzeń: [
    'Po wyniesieniu dwóch szaf w pokoju zrobiła się wielka wolna ___, można tańczyć.',
    'przestrzeń | kanapa | kolejka',
  ],
  strefa: [
    'Wjechaliśmy w ___ płatnego parkowania, więc trzeba poszukać automatu z biletami.',
    'strefę | kolejkę | przerwę',
  ],
  płyta: [
    'Na urodziny dostałem winylową ___ z piosenkami z młodości mamy.',
    'płytę | szafkę | patelnię',
  ],
  data: ['W formularzu proszę wpisać ___ urodzenia: dzień, miesiąc i rok.', 'datę | nazwę | kwotę'],
  chętnie: [
    '___ bym przyszedł na twoje urodziny, ale w sobotę mam dyżur i nie da się go zamienić.',
    'Chętnie | Niechętnie | Rzadko',
  ],
  metoda: [
    'Uczę się słówek nową ___: piszę je na karteczkach i kleję na lodówce.',
    'metodą | nagrodą | przerwą',
  ],
  mocny: [
    'Nalej mi ___ herbaty, bo po słabej zasypiam nad klawiaturą.',
    'mocnej | letniej | zielonej',
  ],
  osobiście: [
    'Listu poleconego nie oddadzą sąsiadce, musisz odebrać go ___, z dowodem w ręku.',
    'osobiście | telefonicznie | hurtowo',
  ],
  przetrwać: [
    'Ten stary kubek zdołał ___ trzy przeprowadzki i nadal nie ma ani jednej rysy.',
    'przetrwać | przewidzieć | zaplanować',
  ],
  udowodnić: [
    'Masz zdjęcia i świadków, więc łatwo ci będzie ___, że ta rysa była tu już przed tobą.',
    'udowodnić | zapomnieć | żałować',
  ],
  sprzedaż: [
    'Właściciel chce się pozbyć auta, więc wystawił je na ___ w internecie.',
    'sprzedaż | wynajem | próbę',
  ],
  stół: [
    'Usiedliśmy przy ___, a Szarlotka postawiła na nim garnek zupy.',
    'stole | lustrze | płocie',
  ],
  zachodni: [
    'Słońce wieczorem świeci mi prosto w twarz, bo mam balkon od strony ___.',
    'zachodniej | wschodniej | północnej',
  ],
  'pozbyć się': [
    'Chcę ___ się tej kanapy, więc oddam ją za darmo pierwszemu chętnemu.',
    'pozbyć | dorobić | domyślić',
  ],
  plecy: [
    'Ten plecak jest za ciężki, po godzinie marszu strasznie bolą mnie ___.',
    'plecy | uszy | zęby',
  ],
  bomba: [
    'Saperzy przez dwie godziny rozbrajali ___ z czasów wojny, znalezioną na budowie.',
    'bombę | cegłę | monetę',
  ],
  kanał: [
    'Na tym ___ lecą same programy o gotowaniu, więc po godzinie jestem głodny.',
    'kanale | pilocie | piętrze',
  ],
  akt: [
    'Przy ślubie cywilnym urząd wystawia ___ małżeństwa, a jego odpis warto mieć w domu.',
    'akt | rachunek | plakat',
  ],
  ząb: [
    'Dentystka obejrzała bolący ___ i powiedziała, że wystarczy mała plomba.',
    'ząb | palec | paznokieć',
  ],
  ksiądz: ['Ślubu udzieli im ten sam ___, który chrzcił pannę młodą.', 'ksiądz | kucharz | sędzia'],
  wrzesień: [
    'Wakacje się skończyły i od pierwszego ___ dzieci znów chodzą do szkoły.',
    'września | lipca | maja',
  ],
  sygnał: [
    'Telefon nie łapie tu ___, więc żeby zadzwonić, trzeba wejść na pagórek.',
    'sygnału | oddechu | autobusu',
  ],
  'mieć ochotę': [
    'Mam ___ na coś słodkiego. Zostało trochę tego sernika?',
    'ochotę | alergię | skargę',
  ],
  technologia: [
    'Dzięki nowej ___ dom ogrzewa się taniej i szybciej niż dawniej.',
    'technologii | półce | pogodzie',
  ],
  biznes: [
    'Siostra rzuciła etat i rozkręca własny ___: szyje torby i sprzedaje je w internecie.',
    'biznes | rower | kran',
  ],
  restauracja: [
    'Na rocznicę ślubu zarezerwowaliśmy stolik w dobrej ___ przy rynku.',
    'restauracji | bibliotece | przychodni',
  ],
  niebieski: [
    'Niebo dziś bez jednej chmurki, całe ___, aż żal siedzieć w biurze.',
    'niebieskie | czarne | szare',
  ],
  kolacja: [
    'Siadamy do ___, ostatniego posiłku przed snem: kanapki i herbata.',
    'kolacji | śniadania | obiadu',
  ],
  magazyn: [
    'Palety z towarem stoją w ogromnym ___ za miastem, stamtąd ciężarówki wożą je do sklepów.',
    'magazynie | bagażniku | koszyku',
  ],
  'w pobliżu': [
    'Nie ma tu ___ żadnej apteki, więc po leki trzeba jechać na drugi koniec miasta.',
    'w pobliżu | w południe | w zapasie',
  ],
  przenieść: [
    'Żeby odkurzyć dywan, musimy ___ fotel do drugiego pokoju.',
    'przenieść | zamówić | dopasować',
  ],
  wschodni: [
    'Białoruś leży za ___ granicą Polski, kilkadziesiąt kilometrów od Białegostoku.',
    'wschodnią | zachodnią | południową',
  ],
  powoli: [
    'Proszę mówić ___, bo dopiero uczę się polskiego i nie nadążam.',
    'powoli | szybko | głośno',
  ],
  podstawowy: [
    'Zanim zaczniesz gotować trudne dania, naucz się ___ rzeczy, na przykład jak ugotować ryż.',
    'podstawowych | dodatkowych | zbędnych',
  ],
  śledzić: [
    'Codziennie wieczorem ___ wiadomości w telefonie, bo chcę wiedzieć, co się dzieje na świecie.',
    'śledzę | gubię | kasuję',
  ],
  konkurs: [
    'Wygrałam ___ na najlepsze zdjęcie jesieni i dostałam w nagrodę aparat.',
    'konkurs | mecz | remont',
  ],
  natura: [
    'Weekend spędzimy na łonie ___: las, jezioro i ani jednego samochodu.',
    'natury | kuchni | techniki',
  ],
  kontrolować: [
    'W pociągu konduktor przez całą drogę będzie ___ bilety, więc miej swój pod ręką.',
    'kontrolować | drukować | rozdawać',
  ],
  dosyć: [
    'Nie kupuj więcej mleka, mamy go już ___, stoi aż pięć kartonów.',
    'dosyć | mało | niewiele',
  ],
  osiem: ['Pająk ma ___ nóg, a mrówka sześć.', 'osiem | pięć | trzy'],
  relacja: [
    'Telewizja nadaje ___ na żywo z meczu, więc kto nie ma biletu, ogląda w domu.',
    'relację | reklamę | przerwę',
  ],
  gaz: ['Zakręć ___ pod garnkiem, bo zupa zaraz wykipi.', 'gaz | prąd | kran'],
  odzyskać: [
    'Zgubiłem telefon w autobusie, ale udało mi się go ___, bo ktoś oddał go kierowcy.',
    'odzyskać | sprzedać | naładować',
  ],
  silnik: [
    'Skończyło się paliwo i zgasł nam ___ na środku skrzyżowania.',
    'silnik | telewizor | piec',
  ],
  reakcja: [
    'Strażacy przyjechali po czterech minutach. Ta szybka ___ uratowała dom.',
    'reakcja | przerwa | wymówka',
  ],
  pusty: ['Butelka jest już ___, wrzuć ją do kosza na szkło.', 'pusta | pełna | nowa'],
  student: [
    'Jako ___ pierwszego roku mieszkam w akademiku i mam zniżkę na tramwaj.',
    'student | emeryt | przedszkolak',
  ],
  serial: [
    'Ten ___ ma już piąty sezon, a bohaterowie nadal nie powiedzieli sobie prawdy.',
    'serial | obraz | wiersz',
  ],
  tuż: ['Stacja jest ___ obok, dojdziemy w minutę.', 'tuż | daleko | dawno'],
  bar: ['Na szybki obiad idziemy do ___ mlecznego, gdzie zupa jest tania.', 'baru | parku | klubu'],
  premier: ['Na czele rządu w Polsce stoi ___, nie prezydent.', 'premier | burmistrz | dyrektor'],
};

export const signs: Record<string, Sign> = {
  północny: 'mdi:compass-rose',
  jajo: 'mdi:egg',
  zachować: 'mdi:content-save',
  koncert: 'mdi:guitar-electric',
  przestrzeń: 'mdi:space-station',
  płyta: 'mdi:disc',
  'pozbyć się': 'mdi:delete-forever',
  bomba: 'mdi:nuke',
  kanał: 'mdi:pipe-valve',
  ząb: 'mdi:toothbrush-paste',
  sygnał: 'mdi:signal',
  technologia: 'mdi:integrated-circuit-chip',
  kolacja: 'mdi:candelabra-fire',
  magazyn: 'mdi:shipping-pallet',
  podstawowy: 'mdi:toy-brick',
  śledzić: 'mdi:radar',
  kontrolować: 'mdi:clipboard-pulse',
  gaz: 'mdi:meter-gas',
  odzyskać: 'mdi:delete-restore',
  silnik: 'mdi:car-turbocharger',
  pusty: 'mdi:flask-empty',
  serial: 'mdi:television-guide',
};
