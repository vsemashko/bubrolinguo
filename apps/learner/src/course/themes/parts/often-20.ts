import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'skok',
    'прыжок; скачок',
    'a jump, a leap',
    'Kot wykonał piękny *skok* na lodówkę i udaje, że tak miało być.',
    { like: ['skakać'] }
  ),
  verb(
    'wpisać',
    'вписать, внести (в список, в поле)',
    'to enter, to type in',
    'Proszę *wpisać* hasło, a potem jeszcze raz to samo, tylko dobrze.',
    { like: ['zapisać', 'pisać', 'wypełnić', 'wnieść'], pair: 'wpisywać' }
  ),
  verb(
    'panować',
    'царить; властвовать',
    'to reign, to prevail',
    'W biurze *panuje* cisza, bo wszyscy udają, że są bardzo zajęci.',
    { like: ['rządzić'] }
  ),
  other(
    'brytyjski',
    'британский',
    'British',
    'Dzejson ogląda *brytyjskie* seriale i od tygodnia pije herbatę z mlekiem.',
    { like: ['angielski'] }
  ),
  noun(
    'tor',
    'колея, путь (рельсы); трасса, дорожка',
    'a track, a lane',
    'Pociąg odjeżdża z *toru* drugiego, a ja stoję przy czwartym z walizką.',
    { like: ['droga', 'ścieżka', 'pas', 'ślad', 'śledzić'] }
  ),
  other(
    'jasno',
    'светло; ясно, понятно',
    'brightly, clearly',
    'Latem o czwartej rano jest już *jasno* i ptaki uważają, że to mój problem.',
    { like: ['wyraźnie', 'aha'] }
  ),
  verb(
    'postępować',
    'поступать; продвигаться',
    'to act, to proceed',
    'Zastanawiam się, jak *postąpić*: oddać sąsiadowi wiertarkę czy najpierw się wyspać.',
    { like: ['zachowywać się', 'działać', 'akt', 'czyn'], pair: 'postąpić' }
  ),
  noun(
    'pułkownik',
    'полковник',
    'a colonel',
    'Dziadek opowiada, że był prawie *pułkownikiem*. W szkolnym teatrze.',
    { like: ['oficer', 'generał'] }
  ),
  verb(
    'przesłać',
    'переслать, прислать',
    'to send over, to forward',
    '*Prześlij* mi to zdjęcie, obiecuję śmiać się tylko przez chwilę.',
    { like: ['wysłać', 'udostępnić', 'przekazać', 'przysłać', 'naprzód'], pair: 'przesyłać' }
  ),
  other(
    'elektryczny',
    'электрический',
    'electric',
    'Kupiłem *elektryczną* szczoteczkę do zębów i teraz nawet mycie ma instrukcję.'
  ),
  verb(
    'zakończyć',
    'закончить, завершить',
    'to conclude, to bring to an end',
    'Pora *zakończyć* dyskusję o tym, kto zjadł ostatnią kanapkę. To byłem ja.',
    { like: ['przestać', 'skończyć', 'ukończyć'] }
  ),
  noun(
    'zwycięzca',
    'победитель',
    'a winner',
    '*Zwycięzca* konkursu na najlepsze ciasto dostał w nagrodę blachę do ciasta.',
    { like: ['mistrz'] }
  ),
  noun(
    'upadek',
    'падение; крах',
    'a fall, a collapse',
    'Po *upadku* z roweru udaję, że właśnie chciałem obejrzeć trawę z bliska.',
    { like: ['paść', 'padać'] }
  ),
  other(
    'japoński',
    'японский',
    'Japanese',
    'Karolina uczy się *japońskiego* i na razie umie zamówić tylko herbatę.'
  ),
  noun(
    'chłop',
    'крестьянин; (разг.) мужик',
    'a peasant; (colloq.) a bloke',
    'Kawał *chłopa*, a boi się zwykłej ćmy.',
    { like: ['facet', 'mężczyzna', 'gość', 'koleś'] }
  ),
  noun(
    'skład',
    'состав; склад',
    'line-up, make-up; a warehouse',
    '*Skład* tej zupy jest prosty: woda, marchewka i dużo dobrej woli.',
    { like: ['magazyn', 'struktura'] }
  ),
  verb(
    'przejechać',
    'проехать, переехать (на транспорте)',
    'to drive through, to travel across',
    '*Przejechaliśmy* całą Polskę, żeby zobaczyć morze we mgle.',
    { like: ['dojechać', 'dotrzeć', 'minąć', 'jechać', 'przeprowadzić się'], pair: 'przejeżdżać' }
  ),
  noun(
    'motyw',
    'мотив (повод; тема в узоре)',
    'a motive, a motif',
    'Na kubku jest *motyw* kwiatowy, a w środku wczorajsza kawa.',
    { like: ['powód', 'przyczyna', 'temat'] }
  ),
  other(
    'spory',
    'немаленький, изрядный',
    'fairly big, considerable',
    'Zostało nam *spore* pudełko pierogów, więc jutro znowu zapraszamy na pierogi.',
    { like: ['ogromny', 'duży', 'wielki', 'znaczny'] }
  ),
  noun(
    'krzywda',
    'обида, вред (причинённый кому-то)',
    'harm, a wrong',
    'Nie bój się, ten pies nikomu nie zrobi *krzywdy*, on tylko dużo mówi.',
    { like: ['szkoda', 'ból', 'zło', 'żal', 'szkodzić', 'skrzywdzić', 'niewłaściwy'] }
  ),
  other(
    'ostatecznie',
    'окончательно; в конце концов',
    'finally, in the end',
    'Długo wybieraliśmy film i *ostatecznie* poszliśmy spać.',
    { like: ['w końcu', 'wreszcie'] }
  ),
  noun(
    'poparcie',
    'поддержка (мнения, партии)',
    'support, backing',
    'Pomysł z pizzą na zebraniu ma pełne *poparcie* całego działu.',
    { like: ['wsparcie', 'pomoc', 'zgoda', 'wspierać', 'utrzymać', 'popierać'] }
  ),
  verb(
    'kręcić',
    'крутить; снимать (кино)',
    'to turn, to twist; to film',
    'Nie *kręć* tak tym krzesłem, bo od samego patrzenia boli mnie głowa.',
    { like: ['wynajmować', 'kolej', 'obrót', 'film', 'filmowy'] }
  ),
  other(
    'gorąco',
    'жарко; горячо',
    'hot; warmly, fervently',
    'Tak *gorąco*, że nawet pan Rudek zdjął czapkę.',
    { like: ['ciepło', 'upał', 'pikantny', 'gorący'] }
  ),
  noun(
    'basen',
    'бассейн',
    'a swimming pool',
    'Chodzę na *basen* we wtorki, głównie po to, żeby potem zjeść obiad.'
  ),
  verb(
    'pilnować',
    'следить, присматривать, стеречь',
    'to watch over, to keep an eye on',
    '*Pilnuję* ciasta w piekarniku i co minutę otwieram drzwiczki.',
    { like: ['opiekować się', 'chronić', 'obserwować', 'dbać', 'uważać', 'zajmować się'] }
  ),
  noun(
    'ocean',
    'океан',
    'an ocean',
    'Profesor marzy o rejsie przez *ocean*, chociaż choruje nawet na huśtawce.',
    { like: ['morze'] }
  ),
  other(
    'włoski',
    'итальянский',
    'Italian',
    'Odkąd Bociana ćwiczy *włoską* arię, cała kamienica zna ją na pamięć.'
  ),
  other(
    'równy',
    'равный; ровный',
    'equal; even, level',
    'Podzieliliśmy pizzę na *równe* części, a i tak ktoś liczył pieczarki.',
    { like: ['poziom', 'nawet', 'wręcz'] }
  ),
  other('dziewięć', 'девять', 'nine', 'Mam *dziewięć* budzików i żaden nie wygrywa z kołdrą.'),
  noun(
    'konflikt',
    'конфликт',
    'a conflict',
    'W biurze wybuchł *konflikt* o klimatyzację i trwa do pierwszych mrozów.',
    { like: ['kłótnia', 'spór', 'walka'] }
  ),
  other(
    'ledwo',
    'едва, еле',
    'barely, hardly',
    '*Ledwo* usiadłem z herbatą, a już ktoś zadzwonił do drzwi.',
    { also: ['ledwie'], like: ['zaledwie', 'prawie'] }
  ),
  noun('honor', 'честь', 'honour', 'Zjadłem całą zupę, żeby ratować *honor* rodziny.', {
    like: ['godność', 'duma'],
  }),
  verb(
    'szaleć',
    'сходить с ума, буйствовать',
    'to go wild, to go mad',
    'Kibice *szaleją*, bo ich drużyna wreszcie strzeliła gola. Do własnej bramki.',
    { pair: 'oszaleć' }
  ),
  noun(
    'lider',
    'лидер',
    'a leader',
    '*Lider* zespołu śpiewa najgłośniej i najrzadziej pamięta tekst.',
    { like: ['szef', 'przywódca', 'kierownik'] }
  ),
  noun(
    'przedstawiciel',
    'представитель',
    'a representative',
    '*Przedstawiciel* wspólnoty przyszedł porozmawiać o śmieciach i został na kawę.',
    { like: ['agent'] }
  ),
  noun(
    'przeznaczenie',
    'судьба, предназначение; назначение',
    'destiny; purpose',
    'Czy to *przeznaczenie*, że zawsze wybieram kolejkę, która stoi?',
    { like: ['los', 'cel'] }
  ),
  noun(
    'atmosfera',
    'атмосфера',
    'atmosphere',
    'W pracy jest miła *atmosfera*, dopóki nikt nie zje cudzego jogurtu.',
    { like: ['nastrój', 'klimat'] }
  ),
  noun(
    'kategoria',
    'категория, разряд',
    'a category, a class',
    'W konkursie ciast jest osobna *kategoria* dla tych, które się nie udały.',
    { like: ['rodzaj', 'klasa', 'typ', 'grupa'] }
  ),
  noun(
    'kurczak',
    'курица, цыплёнок (мясо)',
    'chicken, a chick',
    'Na obiad jest *kurczak* z ryżem, trzeci dzień z rzędu, ale dzisiaj ryż leży po lewej stronie.',
    { like: ['mięso'] }
  ),
  other(
    'lekko',
    'легко, слегка',
    'lightly, slightly',
    'Zupa jest *lekko* przesolona, więc powiedziałem, że to styl śródziemnomorski.',
    { like: ['trochę', 'nieco', 'delikatnie', 'łatwo'] }
  ),
  noun(
    'żal',
    'жаль; сожаление, обида',
    'pity, regret',
    '*Żal* wyrzucać to pudełko, takie ładne, choć zupełnie puste.',
    { like: ['szkoda', 'smutek', 'przykro', 'krzywda', 'żałować'] }
  ),
  noun(
    'prowadzenie',
    'ведение; лидерство',
    'running, leading; the lead',
    'Nasza drużyna wyszła na *prowadzenie* i tak się zdziwiła, że stanęła.',
    { like: ['zarządzanie', 'jazda', 'smycz', 'prowadzić', 'przewaga'] }
  ),
  verb(
    'zajrzeć',
    'заглянуть',
    'to look in, to drop by',
    '*Zajrzyj* do lodówki, może coś tam się zmieniło od ostatniej godziny.',
    { like: ['spojrzeć', 'odwiedzić', 'patrzeć', 'wpaść'], pair: 'zaglądać' }
  ),
  noun(
    'plemię',
    'племя',
    'a tribe',
    'Po urodzinach nasze mieszkanie wygląda, jakby przeszło przez nie całe *plemię*.',
    { like: ['lud', 'naród'] }
  ),
  noun(
    'brzuch',
    'живот',
    'a belly, a stomach',
    'Po wigilii mój *brzuch* żąda, żeby do końca roku zostawić go w spokoju.',
    { like: ['żołądek'] }
  ),
  noun(
    'terapia',
    'терапия, лечение (курс)',
    'therapy, treatment',
    'Pieczenie chleba to moja *terapia*, tylko potem trzeba zjeść cały bochenek.',
    { like: ['leczenie'] }
  ),
  noun(
    'pogrzeb',
    'похороны',
    'a funeral',
    'Na *pogrzeb* dziadka przyjechała cała rodzina, także ta z Kanady.'
  ),
  other(
    'federalny',
    'федеральный',
    'federal',
    'W serialu agenci *federalni* zawsze mają czas na kawę.',
    { like: ['państwowy'] }
  ),
  other(
    'techniczny',
    'технический',
    'technical',
    'Mam problem *techniczny*: telefon mnie nie słucha.'
  ),
  verb(
    'uczestniczyć',
    'участвовать',
    'to take part',
    '*Uczestniczę* w zebraniu przez telefon, leżąc pod kocem.'
  ),
  noun('wieża', 'башня', 'a tower', 'Z *wieży* ratusza widać całe miasto i mój balkon z praniem.'),
  noun(
    'łeb',
    'башка, морда (животного)',
    'a head (of an animal); (rude) nut',
    'Pies położył *łeb* na moich butach i udaje, że to nie on je pogryzł.',
    { like: ['głowa', 'morda', 'dyrektor', 'zmierzać', 'podążać'] }
  ),
  noun(
    'lud',
    'народ (простой люд)',
    'the people, the common folk',
    'Profesor studiuje pieśni *ludu* i śpiewa je w windzie.',
    { like: ['naród', 'społeczeństwo', 'plemię'] }
  ),
  noun(
    'przygotowanie',
    'подготовка, приготовление',
    'preparation',
    '*Przygotowanie* do urlopu to głównie szukanie ładowarki.'
  ),
  verb(
    'uruchomić',
    'запустить, включить (машину, программу)',
    'to start up, to launch',
    '*Uruchom* komputer jeszcze raz i zrób przy tym mądrą minę.',
    { like: ['włączyć', 'zacząć', 'zapalić'], pair: 'uruchamiać' }
  ),
  noun(
    'cecha',
    'черта, свойство, признак',
    'a trait, a feature',
    'Moja najlepsza *cecha* to cierpliwość, chyba że internet wolno działa.',
    { like: ['zaleta', 'charakter', 'funkcja'] }
  ),
  other(
    'morski',
    'морской',
    'sea, maritime',
    'Wracamy z urlopu i przez tydzień pachniemy *morską* solą i kremem.',
    { like: ['morze'] }
  ),
  noun(
    'pałac',
    'дворец',
    'a palace',
    'Mieszkam w kawalerce, ale w myślach to *pałac* z jednym krzesłem.',
    { like: ['zamek', 'dwór'] }
  ),
  noun('poczta', 'почта', 'post, a post office', 'Idę na *pocztę* z awizo i książką na drogę.', {
    like: ['list', 'mail', 'stanowisko', 'wpis', 'funkcja', 'post', 'posterunek'],
  }),
  noun(
    'smak',
    'вкус',
    'a taste, a flavour',
    'Lody o *smaku* słonego karmelu smakują jak dobra decyzja.',
    { like: ['gust', 'spróbować'] }
  ),
  noun(
    'baba',
    'баба (грубо); пасхальный кекс',
    '(rude) a woman; a tall Easter cake',
    '*Baba* z targu sprzedaje mi jajka, a najnowsze plotki dorzuca za darmo.',
    { like: ['kobieta'] }
  ),
  other(
    'cichy',
    'тихий',
    'quiet',
    'Mam *cichego* sąsiada: podejrzewam, że po prostu śpi od jesieni.',
    { like: ['spokojny', 'cicho'] }
  ),
  verb(
    'ulec',
    'поддаться, уступить; подвергнуться',
    'to give in; to undergo',
    'Chciałem tylko popatrzeć na wystawę cukierni, ale *uległem* po dwóch minutach.',
    { like: ['poddać się'], pair: 'ulegać' }
  ),
  other(
    'filmowy',
    'кино-, связанный с фильмом',
    'film, cinema',
    'Dzejson ma *filmowy* uśmiech i włącza go tylko przed lustrem.',
    { like: ['film', 'kręcić', 'kino'] }
  ),
  noun(
    'festiwal',
    'фестиваль',
    'a festival',
    'Na *festiwalu* pierogów byłem jurorem od dziesiątej do ostatniego pieroga.'
  ),
  other(
    'późny',
    'поздний',
    'late',
    '*Późnym* wieczorem przypominam sobie o wszystkim, o czym zapomniałem rano.',
    { like: ['późno'] }
  ),
  noun(
    'wyraz',
    'слово; выражение (лица)',
    'a word; an expression',
    'Teodor ma taki *wyraz* twarzy, jakby właśnie policzył nasze rachunki.',
    { like: ['słowo', 'mina', 'termin'] }
  ),
  noun(
    'port',
    'порт, гавань',
    'a port, a harbour',
    'W *porcie* mewy patrzą na moją kanapkę jak na swoją.'
  ),
  other('dziki', 'дикий', 'wild', 'Na działce rośnie *dzika* mięta i udaje, że to ona tu rządzi.', {
    like: ['szalony'],
  }),
  verb(
    'przemyśleć',
    'обдумать, продумать',
    'to think through',
    '*Przemyślę* to i dam odpowiedź po obiedzie, bo na głodnego zgodzę się na wszystko.',
    { like: ['zastanowić się', 'rozważyć', 'myśleć'] }
  ),
  noun(
    'zegarek',
    'часы (наручные, карманные)',
    'a watch',
    'Kupiłem *zegarek*, który liczy kroki, i od tej pory chodzę wokół stołu.'
  ),
  other(
    'muzyczny',
    'музыкальный',
    'musical, music',
    'Pan Rudek twierdzi, że ma słuch *muzyczny*, zwłaszcza na odkurzacz sąsiada.',
    { like: ['muzyka'] }
  ),
  other(
    'niedaleko',
    'недалеко',
    'not far, nearby',
    'Mieszkam *niedaleko* piekarni, co ma swoje plusy i dwa dodatkowe kilogramy.',
    { like: ['blisko', 'obok'] }
  ),
];

export const gaps: Record<string, Gap> = {
  skok: [
    'Po dwóch krokach rozbiegu zawodnik oddał daleki ___ i wylądował w piasku.',
    'skok | krzyk | strzał',
  ],
  wpisać: [
    'Proszę ___ w to pole swoje nazwisko, drukowanymi literami.',
    'wpisać | przeczytać | wyciąć',
  ],
  panować: [
    'W mieszkaniu ___ taki bałagan, że od rana nie mogę znaleźć czajnika.',
    'panuje | znika | pachnie',
  ],
  brytyjski: [
    'Funt to ___ waluta, więc przed wyjazdem do Londynu idę do kantoru.',
    'brytyjska | japońska | włoska',
  ],
  tor: ['Pociąg zjechał na boczny ___ i czeka, aż przejedzie ekspres.', 'tor | pas | most'],
  jasno: [
    'W umowie trzeba wszystko napisać ___, żeby potem nikt nie miał wątpliwości.',
    'jasno | drobno | krzywo',
  ],
  postępować: [
    'W razie pożaru należy ___ zgodnie z instrukcją i nie korzystać z windy.',
    'postępować | sprzątać | gotować',
  ],
  pułkownik: [
    'Sama nazwa stopnia podpowiada, że pułkiem dowodzi ___.',
    'pułkownik | kapral | kucharz',
  ],
  przesłać: [
    'Czy możesz ___ mi ten plik mailem jeszcze przed zebraniem?',
    'przesłać | wydrukować | skopiować',
  ],
  elektryczny: [
    'Mam kuchenkę ___, więc kiedy nie ma prądu, na obiad są kanapki.',
    'elektryczną | gazową | ceglaną',
  ],
  zakończyć: [
    'Czas ___ zebranie, bo jest już ciemno i wszyscy chcą iść do domu.',
    'zakończyć | otworzyć | zorganizować',
  ],
  zwycięzca: [
    'Po finale ___ dostał puchar, a przegrani tylko uścisk dłoni.',
    'zwycięzca | sędzia | kibic',
  ],
  upadek: [
    'Kelner się potknął i po ___ tacy z talerzami zostały same skorupy.',
    'upadku | zakupie | praniu',
  ],
  japoński: [
    'Na kolację idziemy do ___ restauracji, bo mam ochotę na sushi.',
    'japońskiej | włoskiej | brytyjskiej',
  ],
  chłop: [
    'W dawnej Polsce ___ przez cały tydzień pracował na polu, także na polu pana.',
    'chłop | król | rycerz',
  ],
  skład: [
    'Przed kupnem jogurtu czytam na opakowaniu ___, bo nie mogę jeść orzechów.',
    'skład | adres | tytuł',
  ],
  przejechać: [
    'Przez tydzień chcemy ___ rowerem całe polskie wybrzeże, od granicy do granicy.',
    'przejechać | przepłynąć | przebiec',
  ],
  motyw: [
    'Na tej tapecie ciągle powtarza się ten sam ___: ptak na gałęzi.',
    'motyw | kolor | dźwięk',
  ],
  spory: [
    'Za naprawę zapłaciliśmy ___ kwotę, więc wakacje w tym roku są na balkonie.',
    'sporą | drobną | żadną',
  ],
  krzywda: ['Ostrożnie z tym nożem, żeby sobie nie zrobić ___.', 'krzywdy | przerwy | kolejki'],
  ostatecznie: [
    'Długo się wahałam między morzem a górami, ale ___ kupiłam bilet nad Bałtyk.',
    'ostatecznie | zwykle | ciągle',
  ],
  poparcie: [
    'Projekt przeszedł, bo miał ___ większości mieszkańców.',
    'poparcie | ostrzeżenie | zakaz',
  ],
  kręcić: [
    'Na naszej ulicy od rana ___ serial i nie można przejść do sklepu.',
    'kręcą | piszą | czytają',
  ],
  gorąco: [
    'W autobusie bez klimatyzacji było tak ___, że czekolada w plecaku zmieniła się w zupę.',
    'gorąco | chłodno | ciemno',
  ],
  basen: [
    'Zapisałem się na ___, bo chcę w końcu nauczyć się pływać kraulem.',
    'basen | balet | tenis',
  ],
  pilnować: [
    'Zostań tu i ___ walizek, żeby nikt ich nie zabrał, a ja kupię bilety.',
    'pilnuj | szukaj | żałuj',
  ],
  ocean: [
    'Statek płynął z Europy do Ameryki przez ___ całe dwa tygodnie.',
    'ocean | jezioro | tunel',
  ],
  włoski: [
    'Uczę się ___, bo chcę w Rzymie sama zamówić lody.',
    'włoskiego | japońskiego | niemieckiego',
  ],
  równy: ['Obie drużyny były tak ___, że mecz skończył się remisem.', 'równe | różne | głośne'],
  dziewięć: [
    'Ciąża trwa zwykle ___ miesięcy, więc na szukanie wózka jest jeszcze czas.',
    'dziewięć | pięć | sto',
  ],
  konflikt: [
    'Żeby zakończyć ___ z sąsiadem, ustaliliśmy, kto kiedy parkuje pod oknem.',
    'konflikt | spacer | remont',
  ],
  ledwo: [
    'Po całym dniu na nogach byłam tak zmęczona, że ___ doszłam do domu.',
    'ledwo | łatwo | szybko',
  ],
  honor: [
    'Obiecałem, że przyjdę, więc to sprawa ___: idę, choćby padał śnieg.',
    'honoru | gustu | pogody',
  ],
  szaleć: [
    'Kiedy dzieci dostają watę cukrową i trampolinę, zaczynają ___ z radości.',
    'szaleć | ziewać | milczeć',
  ],
  lider: [
    'Nasza drużyna wygrała pięć meczów z rzędu i teraz jest ___ tabeli.',
    'liderem | kibicem | sędzią',
  ],
  przedstawiciel: [
    'Nie mogę przyjść, więc wyślę ___, który zagłosuje i podpisze dokumenty w moim imieniu.',
    'przedstawiciela | przeciwnika | widza',
  ],
  przeznaczenie: [
    'Spotkaliśmy się trzy razy przypadkiem i ona mówi, że to ___.',
    'przeznaczenie | zaproszenie | zebranie',
  ],
  atmosfera: [
    'Świeczki, muzyka i koc tworzą tak miłą ___, że nie chce się wychodzić.',
    'atmosferę | kanapę | pogodę',
  ],
  kategoria: [
    'Z prawem jazdy ___ B można prowadzić zwykły samochód osobowy.',
    'kategorii | strefy | witaminy',
  ],
  kurczak: [
    'Z całego ___ zostały po obiedzie tylko dwa skrzydełka.',
    'kurczaka | karpia | sernika',
  ],
  lekko: [
    'Drzwi były tylko ___ uchylone, a kot już zdążył się przez nie przecisnąć.',
    'lekko | mocno | szeroko',
  ],
  żal: [
    'Naprawdę mi ___, że muszę oddać tego psa, tak się do niego przyzwyczaiłem.',
    'żal | miło | wesoło',
  ],
  prowadzenie: [
    'Po golu w pierwszej minucie goście objęli ___ i nie oddali go do końca meczu.',
    'prowadzenie | zwycięstwo | stanowisko',
  ],
  zajrzeć: [
    'Nie musisz otwierać szafy, wystarczy ___ do niej przez szparę.',
    'zajrzeć | zadzwonić | napisać',
  ],
  plemię: [
    'Antropolog przez rok mieszkał w puszczy, gdzie żyje małe ___ liczące sto osób.',
    'plemię | zwierzę | drzewo',
  ],
  brzuch: ['Zjadłem trzy porcje pierogów i teraz boli mnie ___.', 'brzuch | łokieć | kolano'],
  terapia: [
    'Po złamaniu nogi czeka mnie miesiąc ___ u fizjoterapeuty.',
    'terapii | egzaminów | zakupów',
  ],
  pogrzeb: [
    'Przyszliśmy na ___ z wieńcem, żeby ostatni raz pożegnać sąsiadkę.',
    'pogrzeb | ślub | egzamin',
  ],
  federalny: [
    'Stany Zjednoczone mają rząd ___, a każdy stan ma też własny.',
    'federalny | rodzinny | szkolny',
  ],
  techniczny: [
    'Zanim kupisz stary samochód, sprawdź w serwisie jego stan ___.',
    'techniczny | rodzinny | roczny',
  ],
  uczestniczyć: [
    'Na szkolenie zapisało się trzydzieści osób, ale ___ w nim tylko dwie.',
    'uczestniczyły | czekały | mieszkały',
  ],
  wieża: [
    'Weszliśmy po trzystu schodach na ___, żeby zobaczyć miasto z góry.',
    'wieżę | scenę | wagę',
  ],
  łeb: ['Krowa wystawiła ___ przez okno obory i domaga się siana.', 'łeb | ogon | grzbiet'],
  lud: [
    'Dawniej prosty ___ nie umiał czytać, bo na książki i szkołę stać było tylko bogatych.',
    'lud | król | dwór',
  ],
  przygotowanie: [
    'Do tego egzaminu potrzebne są dwa miesiące ___: kursy, testy i powtórki.',
    'przygotowań | spacerów | wakacji',
  ],
  uruchomić: [
    'Rano było minus dwadzieścia i nie mogłem ___ silnika.',
    'uruchomić | zatankować | zaparkować',
  ],
  cecha: [
    'Upór to u niego rodzinna ___: dziadek też nigdy nie pytał o drogę.',
    'cecha | uroczystość | kolacja',
  ],
  morski: [
    'Cierpię na chorobę ___, więc na promie cały czas patrzyłem na horyzont.',
    'morską | górską | leśną',
  ],
  pałac: [
    'Król kazał zbudować sobie ___ z setką okien i ogrodem na tysiąc róż.',
    'pałac | szałas | przystanek',
  ],
  poczta: ['Muszę iść na ___, żeby nadać paczkę do babci.', 'pocztę | basen | siłownię'],
  smak: ['Zupie brakuje ___, dodaj trochę soli i pieprzu.', 'smaku | koloru | czasu'],
  baba: [
    'Na wielkanocnym stole stoi wielka ___ z lukrem i rodzynkami.',
    'baba | kiełbasa | kapusta',
  ],
  cichy: ['Wentylator jest bardzo ___, przy nim spokojnie zasnę.', 'cichy | głośny | drogi'],
  ulec: [
    'Mówiłam, że nic nie kupię, ale ___ namowom sprzedawcy i mam trzy noże.',
    'uległam | odmówiłam | zaprzeczyłam',
  ],
  filmowy: [
    'W sobotę w kinie jest maraton ___: trzy komedie do rana.',
    'filmowy | pływacki | kulinarny',
  ],
  festiwal: [
    'W lipcu nad morzem odbywa się wielki ___: przez trzy dni zagra dwadzieścia zespołów.',
    'festiwal | egzamin | wykład',
  ],
  późny: [
    'Wróciliśmy ostatnim tramwajem o ___ porze, kiedy miasto już spało.',
    'późnej | porannej | wczesnej',
  ],
  wyraz: [
    'Do krzyżówki brakuje mi już tylko jednego ___ na pięć liter.',
    'wyrazu | numeru | paragonu',
  ],
  port: [
    'Statek z kontenerami wpłynął do ___ w Gdańsku po dwóch tygodniach rejsu.',
    'portu | lasu | tunelu',
  ],
  dziki: [
    'Ten kot jest zupełnie ___: urodził się w lesie i nigdy nie był w żadnym domu.',
    'dziki | domowy | oswojony',
  ],
  przemyśleć: [
    'Zanim podpiszesz umowę na dwa lata, musisz wszystko spokojnie ___.',
    'przemyśleć | zniszczyć | wyrzucić',
  ],
  zegarek: [
    'Spojrzałem na ___ na ręce i zrozumiałem, że pociąg już odjechał.',
    'zegarek | pierścionek | rękaw',
  ],
  muzyczny: [
    'Chodzi do szkoły ___, bo od małego gra na skrzypcach.',
    'muzycznej | medycznej | budowlanej',
  ],
  niedaleko: [
    'Do sklepu jest ___, trzy minuty spacerem, więc nie biorę roweru.',
    'niedaleko | daleko | wysoko',
  ],
};

export const signs: Record<string, Sign> = {
  wpisać: 'mdi:form-textbox',
  brytyjski: 'mdi:bus-double-decker',
  tor: 'mdi:railroad-light',
  elektryczny: 'mdi:electric-switch',
  chłop: 'mdi:pitchfork',
  przejechać: 'mdi:rv-truck',
  basen: 'mdi:pool',
  włoski: 'mdi:pasta',
  konflikt: 'mdi:fencing',
  kurczak: 'mdi:food-turkey',
  uruchomić: 'mdi:rocket',
  poczta: 'mdi:mailbox-open',
  cichy: 'mdi:volume-low',
  filmowy: 'mdi:movie',
  port: 'mdi:pier-crane',
  zegarek: 'mdi:watch',
  muzyczny: 'mdi:music-clef-alto',
};
