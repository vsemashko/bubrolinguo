import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'budżet',
    'бюджет',
    'a budget',
    'Nasz *budżet* na wakacje kończy się gdzieś w okolicy Radomia.'
  ),
  noun(
    'rejon',
    'район, местность',
    'an area, a district',
    'W tym *rejonie* łatwiej spotkać dzika niż wolne miejsce do parkowania.',
    {
      also: ['obszar'],
      like: ['dzielnica', 'okolica', 'powiat', 'teren', 'powierzchnia', 'strefa', 'dziedzina'],
    }
  ),
  verb(
    'prezentować',
    'представлять, демонстрировать',
    'to present, to show off',
    'Szarlotka *prezentuje* nowy tort i pilnuje, żeby nikt nie podszedł z łyżeczką.',
    { like: ['przedstawić', 'pokazać', 'prezent', 'obecny'], pair: 'zaprezentować' }
  ),
  verb(
    'utworzyć',
    'образовать, создать',
    'to form, to set up',
    'Ludzie na przystanku szybko *utworzyli* kolejkę, a potem drugą, konkurencyjną.',
    { like: ['stworzyć', 'założyć', 'formularz', 'forma', 'ustawić'] }
  ),
  noun(
    'geniusz',
    'гений',
    'a genius',
    'Mój brat to *geniusz*: znalazł pilota w lodówce, bo sam go tam włożył.',
    { like: ['talent'] }
  ),
  other(
    'lotniczy',
    'авиационный, воздушный',
    'air, aviation',
    'Kupiłem bilet *lotniczy* tak tani, że boję się zapytać, czy w cenie jest fotel.',
    { like: ['wietrzyć', 'powietrze'] }
  ),
  noun(
    'zapis',
    'запись, записанный текст',
    'a record, a written entry',
    'Z *zapisu* w kalendarzu wynika, że wczoraj miałem dentystę. Ciekawe.',
    { like: ['nagranie', 'notatka', 'nagrać', 'płyta', 'rekord'] }
  ),
  noun(
    'standard',
    'стандарт, уровень качества',
    'a standard',
    'Hotel miał wysoki *standard*: basen, sauna i widok na morze. Ale tylko na zdjęciach.'
  ),
  verb(
    'pominąć',
    'пропустить, обойти молчанием',
    'to skip, to leave out',
    'Opowiadając o urlopie, Karolina *pominęła* drobiazg: wsiadła nie do tego samolotu.',
    { also: ['pomijać'], like: ['ominąć', 'opuścić', 'przegapić', 'odpuścić'], pair: 'pomijać' }
  ),
  other(
    'liczny',
    'многочисленный',
    'numerous',
    'Rodzina jest tak *liczna*, że na święta wypożyczamy krzesła z remizy.'
  ),
  noun(
    'pomieszczenie',
    'помещение',
    'a room, a space',
    'To *pomieszczenie* w ogłoszeniu nazywa się gabinetem, a mieści jedną miotłę.',
    { like: ['kawalerka', 'pokój', 'sala', 'miejsce', 'przestrzeń', 'kosmiczny'] }
  ),
  other(
    'choćby',
    'хоть, даже если бы; хотя бы',
    'even if, if only',
    'Zadzwoń *choćby* na minutę, bo ciocia uzna, że wyjechałeś na Marsa.',
    { also: ['chociażby'], like: ['przynajmniej', 'chociaż', 'choć'] }
  ),
  noun(
    'towarzysz',
    'спутник, компаньон; товарищ',
    'a companion, a comrade',
    'Mój stały *towarzysz* w podróży to termos, który nigdy nie narzeka.',
    { like: ['współpracownik', 'przyjaciel', 'kolega'] }
  ),
  verb(
    'doczekać się',
    'дождаться',
    'to wait until it happens',
    'W końcu *doczekałem się* wolnej łazienki. Ciepła woda nie czekała.'
  ),
  verb(
    'pełnić',
    'исполнять (функцию, обязанности)',
    'to perform (a role, duty)',
    'W naszym domu kot *pełni* funkcję budzika, niestety bez przycisku „drzemka”.',
    { like: ['wykonać', 'wystąpić'] }
  ),
  verb(
    'zaliczyć',
    'сдать зачёт; засчитать, причислить',
    'to pass (a course); to count as',
    'Żeby *zaliczyć* semestr, muszę oddać pracę, której jeszcze nie zacząłem. Spokojnie.',
    { also: ['zaliczać'], like: ['zdać', 'podać', 'minąć'], pair: 'zaliczać' }
  ),
  noun(
    'stawka',
    'ставка, тариф; то, что на кону',
    'a rate, a stake',
    '*Stawka* za godzinę korepetycji wzrosła, a błędy ucznia są dalej te same.',
    { like: ['opłata', 'cena', 'to'] }
  ),
  noun(
    'utrzymanie',
    'содержание, средства на жизнь',
    'upkeep, a living',
    '*Utrzymanie* kota jest tanie, dopóki kot nie spróbuje droższej karmy.',
    { like: ['treść'] }
  ),
  noun(
    'tunel',
    'тоннель',
    'a tunnel',
    'W środku *tunelu* skończył się zasięg i cała rodzina zaczęła ze sobą rozmawiać.'
  ),
  other(
    'tylny',
    'задний',
    'back, rear',
    'Na *tylnym* siedzeniu jechał tort i tylko on był przypięty pasem.',
    { like: ['tył', 'plecy', 'popierać'] }
  ),
  noun(
    'wszechświat',
    'вселенная',
    'the universe',
    '*Wszechświat* jest ogromny, a mój klucz zawsze leży w kurtce, której akurat nie mam na sobie.',
    { like: ['kosmos'] }
  ),
  verb(
    'przypuszczać',
    'предполагать, полагать',
    'to suppose, to guess',
    '*Przypuszczam*, że kot wie, gdzie jest druga skarpetka, i nie zamierza mówić.',
    { like: ['spodziewać się', 'domyślić się', 'uważać', 'sądzić', 'podejrzewać', 'zgadnąć'] }
  ),
  noun(
    'litera',
    'буква',
    'a letter (of the alphabet)',
    'W moim nazwisku jedna *litera* zginęła w urzędzie i od roku jej szukamy.',
    { like: ['list'] }
  ),
  noun(
    'faza',
    'фаза, этап',
    'a phase, a stage',
    'Mój remont wszedł w nową *fazę*: teraz kurz jest także w lodówce.',
    { like: ['stopień', 'etap', 'scena'] }
  ),
  other(
    'tradycyjny',
    'традиционный',
    'traditional',
    'Na *tradycyjnym* weselu ciocia pyta, kiedy twój ślub. Zgodnie z tradycją dwa razy.',
    { also: ['zwyczajowy'], like: ['zwykły'] }
  ),
  noun(
    'powiat',
    'повят (район в Польше)',
    'a county (in Poland)',
    'Cały *powiat* zna najlepszą piekarnię, a w niej zna się cały powiat.',
    { like: ['rejon'] }
  ),
  noun(
    'szereg',
    'ряд, шеренга; целый ряд',
    'a row, a series',
    'Kaczki ustawiły się w *szeregu* i tylko jedna poszła sprawdzić, co jest za rogiem.',
    { like: ['kolejka', 'ciąg', 'seria', 'awantura', 'cykl'] }
  ),
  verb(
    'przyciągnąć',
    'привлечь, притянуть',
    'to attract, to pull towards',
    'Zapach świeżych bułek *przyciągnął* do kuchni nawet pana Rudka, który podobno spał.',
    { also: ['przyciągać'], like: ['ściągnąć'], pair: 'przyciągać' }
  ),
  noun(
    'zapas',
    'запас',
    'a supply, a stock',
    'Mamy taki *zapas* makaronu, że spokojnie doczekamy następnej promocji makaronu.',
    { like: ['zasób'] }
  ),
  verb(
    'pozdrawiać',
    'передавать привет, приветствовать',
    'to send regards, to greet',
    'Babcia *pozdrawia* wszystkich, a sąsiadkę tylko z grzeczności.',
    { also: ['pozdrowić'], like: ['witać'], pair: 'pozdrowić' }
  ),
  other(
    'dookoła',
    'вокруг, кругом',
    'around, all around',
    'Pies biega *dookoła* stołu, a stół, jak zwykle, nie daje się złapać.',
    { also: ['wokół', 'naokoło'], like: ['wokół', 'około'] }
  ),
  noun(
    'tworzenie',
    'создание, процесс творения',
    'creating, the making of',
    '*Tworzenie* listy zakupów trwało dłużej niż same zakupy.',
    { like: ['stworzenie'] }
  ),
  noun(
    'kanapka',
    'бутерброд',
    'a sandwich',
    'Moja *kanapka* z serem spadła serem do dołu, czyli zgodnie z planem wszechświata.'
  ),
  other(
    'czyżby',
    'неужели, разве',
    'could it be that…?',
    '*Czyżby* lodówka była pusta? Przecież wczoraj coś w niej ładnie pachniało.'
  ),
  noun(
    'treść',
    'содержание, смысл текста',
    'contents, substance',
    '*Treść* listu była krótka: zapłać. Forma za to bardzo uprzejma.',
    { like: ['tekst', 'utrzymanie', 'substancja'] }
  ),
  noun(
    'dwór',
    'усадьба; улица («на дворе»)',
    'a manor house; the outdoors',
    'Na *dworze* jest minus dziesięć, a pies uważa, że to idealna pora na długi spacer.',
    { like: ['pałac', 'ulica'] }
  ),
  noun(
    'specjalista',
    'специалист',
    'a specialist',
    '*Specjalista* od pralek obejrzał pralkę i powiedział, że to pralka.',
    { also: ['ekspert'], like: ['fachowiec'] }
  ),
  noun(
    'instytucja',
    'учреждение, институт',
    'an institution',
    'Biblioteka to jedyna *instytucja*, która grzecznie czeka rok na zwrot, a potem liczy.',
    { like: ['urząd', 'organizacja', 'instytut'] }
  ),
  noun(
    'wnętrze',
    'внутренняя часть, интерьер',
    'an interior, inside',
    '*Wnętrze* mojej torebki to osobne państwo i nie ma tam map.',
    { also: ['środek'], like: ['w środku', 'wewnątrz'] }
  ),
  other(
    'ni',
    'ни (в выражениях «ни… ни»)',
    'neither… nor (in set phrases)',
    'Kupiłam coś, *ni* to kurtkę, ni to szlafrok, i noszę z dumą.',
    { like: ['ani'] }
  ),
  other(
    'sprzed',
    'из-под, от; давности (о времени)',
    'from in front of; from before',
    'Na zdjęciu *sprzed* dziesięciu lat mam bujne włosy i bardzo pewną siebie minę.',
    { like: ['od', 'spod'] }
  ),
  noun(
    'oczekiwanie',
    'ожидание',
    'waiting, expectation',
    '*Oczekiwanie* na kuriera to sport: nie wolno wyjść nawet do łazienki.'
  ),
  noun(
    'cukier',
    'сахар',
    'sugar',
    'Teodor słodzi herbatę i mówi, że *cukier* się nie liczy, bo się rozpuszcza.'
  ),
  noun(
    'metal',
    'металл',
    'a metal',
    'Łyżka z *metalu* w kuchence mikrofalowej robi pokaz, którego nikt nie zamawiał.'
  ),
  noun(
    'kij',
    'палка',
    'a stick',
    'Pies przyniósł *kij* dwa razy większy od siebie i nie zmieści się z nim w drzwiach.',
    { like: ['gałąź'] }
  ),
  other(
    'odważny',
    'смелый, храбрый',
    'brave, bold',
    '*Odważny* człowiek to ten, kto pierwszy próbuje zupy według nowego przepisu.'
  ),
  other(
    'kompletny',
    'полный, совершенный; комплектный',
    'complete, utter',
    'Dzieci gotowały i w kuchni panuje *kompletny* chaos, a czysty został jeden widelec.',
    { also: ['całkowity', 'zupełny'], like: ['pełny', 'ukończyć'] }
  ),
  verb(
    'zidentyfikować',
    'опознать, установить',
    'to identify',
    'Laboratorium próbowało *zidentyfikować* zupę z dna lodówki i poprosiło o więcej czasu.',
    { like: ['rozpoznać', 'ustalić'] }
  ),
  noun(
    'finał',
    'финал, развязка',
    'a final, a finale',
    'W *finale* serialu wszyscy się pogodzili, więc nikt mu nie uwierzył.',
    { like: ['koniec', 'zakończenie', 'ostateczny', 'końcowy'] }
  ),
  noun(
    'demokracja',
    'демократия',
    'democracy',
    'Na lekcji o *demokracji* klasa przegłosowała koniec lekcji.'
  ),
  noun(
    'pocisk',
    'снаряд, пуля',
    'a missile, a projectile',
    'Muzeum pokazuje stary *pocisk* armatni, ciężki jak walizka mojej cioci.',
    { like: ['kula', 'rakieta'] }
  ),
  other(
    'przyjemny',
    'приятный',
    'pleasant, nice',
    'Drzemka po obiedzie jest tak *przyjemna*, że pan Rudek robi ją też przed obiadem.',
    { also: ['miły'], like: ['fajny', 'miło', 'ładny'] }
  ),
  other(
    'współczesny',
    'современный, нынешний',
    'contemporary',
    'Na wystawie sztuki *współczesnej* podziwiałam krzesło, a potem ktoś na nim usiadł.',
    { like: ['nowoczesny', 'obecny', 'dzisiejszy'] }
  ),
  verb(
    'uszkodzić',
    'повредить',
    'to damage',
    'Kurier tak ostrożnie niósł paczkę, że *uszkodził* tylko trzy rogi z czterech.',
    { like: ['zniszczyć', 'szkoda', 'zniszczenie', 'uszkodzenie'] }
  ),
  noun(
    'sprawca',
    'виновник, исполнитель (проступка)',
    'a culprit, a perpetrator',
    '*Sprawca* zniknięcia kiełbasy leży pod stołem i udaje, że śpi.',
    { like: ['przestępca'] }
  ),
  noun(
    'sos',
    'соус',
    'a sauce',
    '*Sos* do makaronu wyszedł pyszny, szkoda, że głównie na ścianie.'
  ),
  noun(
    'bal',
    'бал, костюмированный праздник',
    'a ball, a dance party',
    'Na *bal* w przedszkolu syn przebrał się za smoka i trzeci dzień nim jest.',
    { like: ['impreza', 'piłka', 'kula'] }
  ),
  noun(
    'funkcjonariusz',
    'сотрудник службы, должностное лицо',
    'an officer, an official',
    '*Funkcjonariusz* spokojnie wysłuchał historii o kocie i zapisał: kot.',
    { also: ['policjant'], like: ['oficer', 'urzędnik', 'oficjalny'] }
  ),
  noun(
    'obserwacja',
    'наблюдение',
    'an observation',
    'Z moich *obserwacji* wynika, że kolejka obok zawsze idzie szybciej.'
  ),
  noun(
    'próbka',
    'образец, пробник',
    'a sample',
    'Wzięłam *próbkę* kremu i teraz jedna połowa twarzy wygląda młodziej od drugiej.',
    { like: ['próba', 'wzór', 'model'] }
  ),
  other(
    'ogólnie',
    'в общем, в целом',
    'generally, on the whole',
    '*Ogólnie* remont idzie świetnie, tylko chwilowo nie mamy łazienki.',
    { also: ['w sumie', 'generalnie'], like: ['w ogóle', 'ogólny'] }
  ),
  noun(
    'front',
    'фронт; передняя сторона, фасад',
    'a front',
    '*Front* budynku pięknie odmalowali, ale od podwórka dalej straszy.'
  ),
  verb(
    'zaangażować się',
    'вовлечься, активно взяться',
    'to get involved, to commit',
    'Pan Rudek tak *zaangażował się* w walkę o ciszę nocną, że pilnuje jej z gwizdkiem.',
    { also: ['angażować się'], like: ['uczestniczyć', 'popełnić'], pair: 'angażować się' }
  ),
  other(
    'ukochany',
    'любимый, ненаглядный',
    'beloved',
    'Mój *ukochany* sweter ma dziurę na łokciu i żadnych planów na emeryturę.',
    { also: ['ulubiony'], like: ['ulubiony'] }
  ),
  noun(
    'instytut',
    'институт (научное учреждение)',
    'a research institute',
    'W *instytucie* profesora nikt nie wie, kto ma klucz do sali z kluczami.'
  ),
  noun(
    'banda',
    'банда, шайка; борт (площадки)',
    'a gang, a bunch',
    '*Banda* wróbli napadła na mój rogalik i nie zostawiła nawet okruszka jako dowodu.',
    { like: ['grupa', 'ekipa', 'pokład'] }
  ),
  noun(
    'działo',
    'пушка, орудие',
    'a cannon, a gun',
    'Na *działo* przed muzeum wchodzą dzieci, a tabliczka zabrania w czterech językach.',
    { also: ['armata'], like: ['pistolet'] }
  ),
  noun(
    'lekarstwo',
    'лекарство, средство от чего-то',
    'a medicine, a remedy',
    'Najlepsze *lekarstwo* na poniedziałek to świadomość, że kiedyś się skończy.',
    { like: ['lek', 'tabletka', 'medycyna', 'środek'] }
  ),
  verb(
    'wyruszyć',
    'отправиться в путь',
    'to set off',
    'Mieliśmy *wyruszyć* o świcie, więc o świcie zaczęliśmy szukać kluczy.',
    { also: ['wyruszać'], like: ['ruszyć', 'wyjechać'], pair: 'wyruszać' }
  ),
  noun(
    'szafa',
    'шкаф',
    'a wardrobe',
    'Moja *szafa* jest pełna rzeczy, a ja nie mam co na siebie włożyć.',
    { like: ['półka'] }
  ),
  noun(
    'ciocia',
    'тётя',
    'an auntie',
    '*Ciocia* pyta, czy jadłem, potem daje obiad i pyta, czemu nie jem.'
  ),
  noun(
    'kosmos',
    'космос',
    'outer space',
    'Rakieta poleciała w *kosmos*, a mój autobus nie dojechał nawet do pętli.',
    { also: ['wszechświat'], like: ['wszechświat'] }
  ),
  verb(
    'nawiązać',
    'завязать (контакт); сослаться на',
    'to establish; to refer to',
    'Próbowałem *nawiązać* kontakt z synem przez drzwi. Odpowiedział sms-em.',
    { also: ['nawiązywać'], like: ['ustalić'], pair: 'nawiązywać' }
  ),
  other(
    'generalny',
    'генеральный, главный, общий',
    'general, major',
    '*Generalne* sprzątanie przed świętami zaczęło się od szukania odkurzacza.',
    { like: ['główny', 'ogólny', 'wspólny', 'generał'] }
  ),
  noun(
    'porozumienie',
    'договорённость, соглашение',
    'an agreement, an understanding',
    'Doszliśmy z kotem do *porozumienia*: fotel jest jego, a ja mogę patrzeć.',
    { like: ['umowa', 'zgoda', 'zrozumienie'] }
  ),
  verb(
    'kopać',
    'копать; пинать',
    'to dig; to kick',
    'Pies *kopie* w ogródku dół z taką miną, jakby miał na to pozwolenie.'
  ),
  noun(
    'terytorium',
    'территория (государства, животного)',
    'a territory',
    'Kot uważa moje łóżko za swoje *terytorium*, a mnie za niegroźnego gościa.',
    { like: ['rejon', 'obszar', 'teren'] }
  ),
  verb(
    'zachorować',
    'заболеть',
    'to fall ill',
    '*Zachorować* pierwszego dnia urlopu to sztuka, a mnie udaje się co roku.',
    { also: ['chorować'], like: ['przeziębić się'], pair: 'chorować' }
  ),
  noun(
    'świątynia',
    'храм',
    'a temple',
    '*Świątynia* z czasów rzymskich stoi od wieków. Turysta stał przed nią minutę i już szuka ławki.',
    { like: ['kościół'] }
  ),
  verb(
    'podziwiać',
    'восхищаться, любоваться',
    'to admire',
    '*Podziwiam* ludzi, którzy wstają na pierwszy dzwonek budzika. Z daleka.',
    { like: ['zachwyt'] }
  ),
  noun(
    'torebka',
    'сумочка; пакетик',
    'a handbag; a small bag',
    'W *torebce* cioci jest plaster, cukierek, śrubokręt i bilet z zeszłej dekady.',
    { like: ['torba'] }
  ),
];

export const gaps: Record<string, Gap> = {
  budżet: [
    'Remont kosztował więcej, niż zakładał nasz ___, i na nową kanapę już nie starczy.',
    'budżet | paragon | podatek',
  ],
  rejon: [
    'Listonosz roznosi listy tylko w swoim ___, od dworca do parku, i ani ulicy dalej.',
    'rejonie | biurze | bloku',
  ],
  prezentować: [
    'Na targach nasza firma ___ nowy model odkurzacza i każdy może go wypróbować.',
    'prezentuje | ukrywa | wycofuje',
  ],
  utworzyć: [
    'Dach przecieka, więc sąsiedzi chcą ___ wspólny fundusz i zbierać pieniądze na remont.',
    'utworzyć | zlikwidować | stracić',
  ],
  geniusz: [
    'Teodor naprawił pralkę spinaczem, w pięć minut. To po prostu ___!',
    'geniusz | leń | pechowiec',
  ],
  lotniczy: [
    'Zamiast dwóch dni w pociągu będą dwie godziny w chmurach, bo kupiliśmy bilety ___.',
    'lotnicze | kolejowe | promowe',
  ],
  zapis: [
    'Na ___ z monitoringu widać, że paczkę zabrał pies sąsiadów.',
    'zapisie | paragonie | podpisie',
  ],
  standard: [
    'To mieszkanie ma niski ___: okna się nie domykają, a ciepła woda bywa tylko rano.',
    'standard | sufit | balkon',
  ],
  pominąć: [
    'Chcę zdążyć przed filmem, więc muszę ___ wstęp i czytać od drugiego rozdziału.',
    'pominąć | powtórzyć | wydrukować',
  ],
  liczny: [
    'Nasza grupa jest tak ___, że nie mieścimy się w jednym autobusie.',
    'liczna | cicha | zmęczona',
  ],
  pomieszczenie: [
    'W tym ___ nie ma okna, więc trzeba włączać światło nawet w południe.',
    'pomieszczeniu | ogrodzie | parku',
  ],
  choćby: [
    'Nie oddam tego koca, ___ mnie prosili na kolanach: to jedyny ciepły w całym domu.',
    'choćby | ponieważ | dopóki',
  ],
  towarzysz: [
    'Na długich spacerach mój wierny ___ to pies, który nigdy nie ma mnie dość.',
    'towarzysz | wróg | kierowca',
  ],
  'doczekać się': [
    'Pół roku pisaliśmy do spółdzielni, aż wreszcie ___ nowej windy.',
    'doczekaliśmy się | pozbyliśmy się | przestraszyliśmy się',
  ],
  pełnić: [
    'W tym roku to ja ___ funkcję skarbnika i zbieram od wszystkich po dziesięć złotych.',
    'pełnię | tracę | oddaję',
  ],
  zaliczyć: [
    'Na wuefie trzeba przebiec dwa kilometry, żeby ___ semestr.',
    'zaliczyć | powtórzyć | przerwać',
  ],
  stawka: [
    'Hydraulik podał mi swoją ___ za godzinę i postanowiłem naprawić kran sam.',
    'stawkę | emeryturę | kaucję',
  ],
  utrzymanie: [
    'Ten stary dom jest piękny, ale jego ___ kosztuje nas co miesiąc fortunę.',
    'utrzymanie | zwiedzanie | zdjęcie',
  ],
  tunel: [
    'Pociąg wjechał do ___ pod górą i przez minutę za oknem było zupełnie ciemno.',
    'tunelu | portu | garażu',
  ],
  tylny: [
    'Z przodu autobus był pełny, więc weszliśmy przez ___ drzwi.',
    'tylne | przednie | zamknięte',
  ],
  wszechświat: [
    'Gwiazdy, planety i my to tylko maleńka część ___.',
    'wszechświata | kontynentu | kraju',
  ],
  przypuszczać: [
    'Nie wiem na pewno, ale ___, że sklep jest dziś zamknięty, bo to święto.',
    'przypuszczam | żałuję | zapominam',
  ],
  litera: [
    'Imię zaczyna się od dużej ___, więc napisz „Teodor”, a nie „teodor”.',
    'litery | cyfry | kropki',
  ],
  faza: [
    'Projekt jest dopiero w pierwszej ___, więc nic jeszcze nie zbudowano.',
    'fazie | fabryce | umowie',
  ],
  tradycyjny: [
    'Na wigilię robimy ___ pierogi z kapustą, według przepisu prababci.',
    'tradycyjne | nowoczesne | przypadkowe',
  ],
  powiat: [
    'Prawo jazdy odbierasz w starostwie, czyli w urzędzie swojego ___.',
    'powiatu | osiedla | bloku',
  ],
  szereg: [
    'Domy stoją w równym ___ wzdłuż drogi, jeden obok drugiego, jak żołnierze.',
    'szeregu | stosie | kółku',
  ],
  przyciągnąć: [
    'Magnes potrafi ___ gwóźdź, ale z drewnianą łyżką nic nie zrobi.',
    'przyciągnąć | wyprostować | pomalować',
  ],
  zapas: [
    'Przed zimą babcia zrobiła duży ___ dżemu, żeby starczył do lata.',
    'zapas | brak | kawałek',
  ],
  pozdrawiać: [
    '___ od nas rodziców i powiedz im, że w maju na pewno przyjedziemy.',
    'Pozdrów | Obudź | Przestrasz',
  ],
  dookoła: [
    'Obeszliśmy jezioro ___ i po trzech godzinach wróciliśmy w to samo miejsce.',
    'dookoła | pionowo | wewnątrz',
  ],
  tworzenie: [
    '___ nowej strony zajęło informatykowi miesiąc, ale sklep wreszcie działa.',
    'Tworzenie | Czytanie | Zwiedzanie',
  ],
  kanapka: ['Kroję bułkę, smaruję masłem, kładę szynkę i ___ gotowa.', 'kanapka | herbata | zupa'],
  czyżby: [
    'Pan Rudek sam proponuje karaoke? ___ wreszcie się wyspał?',
    'Czyżby | Dopóki | Ponieważ',
  ],
  treść: ['Przeczytaj uważnie ___ umowy, zanim ją podpiszesz.', 'treść | okładkę | kopertę'],
  dwór: [
    'Dzieci cały dzień siedzą w domu, a tu słońce: wygońmy je na ___!',
    'dwór | strych | korytarz',
  ],
  specjalista: [
    'Lekarz rodzinny dał mi skierowanie, bo z tym kolanem powinien zobaczyć mnie ___.',
    'specjalista | weterynarz | listonosz',
  ],
  instytucja: [
    'Szkoły, urzędy i muzea to ___ publiczne, a sklep spożywczy to firma.',
    'instytucje | drogi | imprezy',
  ],
  wnętrze: [
    'Z zewnątrz kościół wygląda skromnie, ale jego ___ zachwyca złotem i freskami.',
    'wnętrze | cień | parking',
  ],
  ni: [
    'Wujek przyszedł do nas ___ stąd, ni zowąd, w sobotę o siódmej rano, z ciastem.',
    'ni | bo | lecz',
  ],
  sprzed: ['To bułka ___ tygodnia, więc można nią już wbijać gwoździe.', 'sprzed | dla | bez'],
  oczekiwanie: [
    'Czas ___ na wizytę u specjalisty to teraz cztery miesiące.',
    'oczekiwania | leczenia | spóźnienia',
  ],
  cukier: ['Żeby kawa była słodka, wsyp do niej dwie łyżeczki ___.', 'cukru | soli | pieprzu'],
  metal: [
    'Ta półka nie jest z drewna, tylko z ___, więc trzyma się na niej magnes.',
    'metalu | szkła | plastiku',
  ],
  kij: [
    'Turysta szedł pod górę i podpierał się grubym ___, który znalazł w lesie.',
    'kijem | liściem | sznurkiem',
  ],
  odważny: [
    'Ten chłopiec jest tak ___, że pająka wynosi z domu w gołej dłoni.',
    'odważny | ostrożny | nieśmiały',
  ],
  kompletny: [
    'Zestaw nie jest ___: brakuje dwóch śrubek i instrukcji.',
    'kompletny | drewniany | okrągły',
  ],
  zidentyfikować: [
    'Nagranie było tak ciemne, że nie udało się ___ złodzieja.',
    'zidentyfikować | usłyszeć | zatrudnić',
  ],
  finał: ['Nasza drużyna wygrała półfinał i w niedzielę zagra w ___.', 'finale | szatni | bramce'],
  demokracja: [
    'W ___ ludzie sami wybierają władzę w wolnych wyborach.',
    'demokracji | dyktaturze | firmie',
  ],
  pocisk: [
    'Na budowie znaleźli niewybuch, stary ___ z czasów wojny, i wezwali saperów.',
    'pocisk | mundur | hełm',
  ],
  przyjemny: [
    'Zapach świeżego chleba jest tak ___, że aż chce się wejść do piekarni.',
    'przyjemny | przykry | słaby',
  ],
  współczesny: [
    'Po historii starożytnej profesor przeszedł do czasów ___, czyli do naszych.',
    'współczesnych | średniowiecznych | dawnych',
  ],
  uszkodzić: [
    'Jeśli upuścisz laptopa, możesz ___ ekran i trzeba będzie oddać go do serwisu.',
    'uszkodzić | naprawić | wyczyścić',
  ],
  sprawca: [
    'Kamery pokazały, kto się włamał, więc policja szybko złapała ___.',
    'sprawcę | świadka | ofiarę',
  ],
  sos: ['Do frytek poproszę ___ czosnkowy albo keczup.', 'sos | sok | dżem'],
  bal: ['Kupiłam długą suknię, bo w sobotę idę na ___ karnawałowy.', 'bal | mecz | trening'],
  funkcjonariusz: [
    'Na granicy ___ straży granicznej poprosił nas o otwarcie bagażnika.',
    'funkcjonariusz | przewodnik | fryzjer',
  ],
  obserwacja: [
    'Spadł z drabiny, więc lekarka zostawiła go na noc w szpitalu na ___.',
    'obserwacji | wycieczce | kolacji',
  ],
  próbka: [
    'Przed malowaniem całej ściany kupiłem małą ___ farby, żeby sprawdzić kolor.',
    'próbkę | plamę | szczotkę',
  ],
  ogólnie: [
    'Było kilka drobnych wpadek, ale ___ wesele bardzo się udało.',
    'ogólnie | osobno | nigdzie',
  ],
  front: [
    'W filmie młody żołnierz wyjeżdża na ___, gdzie trwają ciężkie walki.',
    'front | urlop | koncert',
  ],
  'zaangażować się': [
    'Karolina chce ___ w pomoc dla schroniska i w soboty wyprowadzać psy.',
    'zaangażować się | zamienić się | zakochać się',
  ],
  ukochany: [
    'Córka nie zaśnie bez swojego ___ misia, z którym śpi od urodzenia.',
    'ukochanego | obcego | pożyczonego',
  ],
  instytut: ['Ciocia bada bakterie w ___ naukowym.', 'instytucie | przedszkolu | schronisku'],
  banda: [
    'Na podwórko wpadła cała ___ dzieciaków z piłką i zaraz zrobiło się głośno.',
    'banda | lista | torba',
  ],
  działo: [
    'Na murach zamku stoi stare ___ na kołach, z którego kiedyś strzelano kulami.',
    'działo | okno | drzewo',
  ],
  lekarstwo: [
    'Po kolacji weź ___ na kaszel, jedną łyżkę, tak jak kazała lekarka.',
    'lekarstwo | skierowanie | badanie',
  ],
  wyruszyć: [
    'Żeby zdążyć na szczyt przed południem, musimy ___ ze schroniska o piątej.',
    'wyruszyć | wrócić | wysiąść',
  ],
  szafa: [
    'Płaszcze wiszą w przedpokoju, w dużej ___ z lustrem na drzwiach.',
    'szafie | szufladzie | lodówce',
  ],
  ciocia: ['Siostra mojej mamy to dla mnie ___, a jej mąż to wujek.', 'ciocia | teściowa | synowa'],
  kosmos: [
    'Astronauta poleciał w ___ i przez pół roku oglądał Ziemię z okna stacji.',
    'kosmos | morze | las',
  ],
  nawiązać: [
    'Po przeprowadzce trudno ___ nowe znajomości, więc Karolina zapisała się do chóru.',
    'nawiązać | zerwać | zgubić',
  ],
  generalny: [
    'Przed Wielkanocą robimy ___ porządki: myjemy nawet okna i wnętrze piekarnika.',
    'generalne | drobne | przelotne',
  ],
  porozumienie: [
    'Po długich rozmowach sąsiedzi wreszcie doszli do ___ w sprawie parkingu.',
    'porozumienia | spóźnienia | wypłaty',
  ],
  kopać: ['Od rana trzeba ___ łopatą dół pod nową jabłonkę.', 'kopać | zamiatać | prasować'],
  terytorium: [
    'Ten pies szczeka na każdego, kto wejdzie na jego ___, czyli na podwórko.',
    'terytorium | drzewo | krzesło',
  ],
  zachorować: [
    'Ubierz się ciepło, bo na takim mrozie łatwo ___ na anginę.',
    'zachorować | wyzdrowieć | schudnąć',
  ],
  świątynia: [
    'W Grecji oglądaliśmy starożytną ___, z której zostało tylko kilka kolumn.',
    'świątynię | monetę | mapę',
  ],
  podziwiać: ['Ze szczytu można ___ piękny widok na całą dolinę.', 'podziwiać | słyszeć | głaskać'],
  torebka: [
    'Do kubka włóż jedną ___ herbaty, ale tak, żeby sznurek został na zewnątrz.',
    'torebkę | łyżkę | puszkę',
  ],
};

export const signs: Record<string, Sign> = {
  lotniczy: 'mdi:helicopter',
  pominąć: 'mdi:skip-next',
  stawka: 'mdi:poker-chip',
  tunel: 'mdi:tunnel',
  zapas: 'mdi:barrel',
  oczekiwanie: 'mdi:timer-sand-complete',
  kij: 'mdi:human-white-cane',
  zidentyfikować: 'mdi:identifier',
  finał: 'mdi:tournament',
  pocisk: 'mdi:bullet',
  uszkodzić: 'mdi:image-broken',
  sos: 'mdi:soy-sauce',
  próbka: 'mdi:test-tube-empty',
  ukochany: 'mdi:heart-half-full',
  szafa: 'mdi:cupboard',
  nawiązać: 'mdi:link-circle',
  kopać: 'mdi:excavator',
  świątynia: 'mdi:temple-buddhist',
  torebka: 'mdi:purse',
};
