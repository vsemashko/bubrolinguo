import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'trzeba',
    'нужно, надо',
    'it’s necessary, one has to',
    'Kran cieknie. *Trzeba* wezwać hydraulika, zanim Dzejson obejrzy filmik i weźmie się do tego sam.',
    { also: ['należy'], like: ['musieć', 'powinien', 'potrzebować', 'potrzebny', 'konieczny'] }
  ),
  other(
    'późno',
    'поздно',
    'late',
    '*Późno* zasypiam i wcześnie wstaję, więc śpię głównie na zebraniach.',
    { like: ['późny'] }
  ),
  noun(
    'dziewczyna',
    'девушка',
    'a girl, a girlfriend',
    '*Dziewczyna* przy kasie zapytała, czy mam aplikację. Mam osiem i do żadnej nie pamiętam hasła.',
    { like: ['dziewczynka', 'kobieta', 'panna'] }
  ),
  other(
    'potem',
    'потом, затем',
    'then, later',
    'Najpierw kawa, *potem* druga kawa, a rozmowa po dziesiątej.',
    { also: ['później', 'następnie'], like: ['następnie', 'wkrótce', 'zaraz', 'wówczas'] }
  ),
  noun(
    'mama',
    'мама',
    'mum',
    '*Mama* dzwoni zawsze wtedy, kiedy mam pełne usta. I pyta, czy coś jadłam.',
    { also: ['mamusia'], like: ['matka'] }
  ),
  noun(
    'bóg',
    'бог',
    'a god, God',
    'W greckich mitach *bóg* morza nosi trójząb i mieszka pod wodą.'
  ),
  other(
    'pewnie',
    'наверное; конечно (разг.)',
    'probably; sure (informal)',
    'Nie odbiera. *Pewnie* znowu wyprał telefon razem z kurtką.',
    {
      also: ['chyba', 'prawdopodobnie', 'zapewne'],
      like: [
        'chyba',
        'prawdopodobnie',
        'raczej',
        'zapewne',
        'na pewno',
        'oczywiście',
        'może',
        'naturalnie',
        'owszem',
        'pewny',
      ],
    }
  ),
  other(
    'tyle',
    'столько',
    'so much, so many',
    'Mam *tyle* haseł, że pamiętam już tylko to, że je mam.',
    { also: ['tak dużo', 'tak wiele'], like: ['mnóstwo', 'ile', 'dużo', 'wiele'] }
  ),
  noun(
    'słowo',
    'слово',
    'a word',
    'Bociana zna tylko jedno *słowo* po norwesku i jest to „laks”, czyli łosoś.',
    { also: ['wyraz'], like: ['wyraz'] }
  ),
  other(
    'oraz',
    'а также, и (книжн.)',
    'and, as well as (formal)',
    'W pokoju są łóżko, stół, krzesło *oraz* kartka z listą tego, czego robić nie wolno.',
    { also: ['i', 'a także'], like: ['także', 'również', 'i', 'też', 'a'] }
  ),
  verb(
    'szukać',
    'искать',
    'to look for',
    'Od rana *szukam* kartki, na której zapisałam, gdzie są klucze.',
    { also: ['poszukiwać'], like: ['wyszukać', 'poszukiwać', 'znaleźć'], pair: 'poszukać' }
  ),
  other(
    'również',
    'также, тоже (официальнее)',
    'also, as well (more formal)',
    'Teodor ma plan na sobotę, plan na niedzielę, jak *również* plan na deszcz.',
    { also: ['też', 'także'], like: ['także', 'oraz', 'też', 'równie'] }
  ),
  noun(
    'ręka',
    'рука',
    'a hand, an arm',
    'Kto wiesza obraz, potrzebuje trzech *rąk* i jednej osoby, która mówi „w lewo”.',
    { like: ['dłoń', 'ramię'] }
  ),
  noun(
    'tydzień',
    'неделя',
    'a week',
    'Dieta zaczyna się za *tydzień*. Tak samo było w marcu i w maju.'
  ),
  noun(
    'głowa',
    'голова',
    'a head',
    'Od rana mam w *głowie* jedną piosenkę i znam z niej tylko „la la la”.',
    { like: ['łeb', 'dyrektor', 'zmierzać', 'podążać'] }
  ),
  other(
    'pewien',
    'некий, один; уверенный',
    'a certain; sure',
    'Jest w naszym bloku *pewien* pan, który nie lubi hałasu, muzyki i czwartków.',
    {
      also: ['pewny', 'jakiś'],
      like: ['jakiś', 'pewny', 'któryś', 'jeden', 'na pewno', 'pewnie', 'sam'],
    }
  ),
  other(
    'kolejny',
    'очередной, ещё один',
    'another, the next',
    'Kupiłam *kolejny* zeszyt do planowania. Poprzednie trzy są puste.',
    { also: ['następny'], like: ['następny', 'drugi', 'inny', 'nowy', 'najbliższy', 'następnie'] }
  ),
  noun(
    'noc',
    'ночь',
    'a night',
    'Pies spod trójki całą *noc* rozmawiał z księżycem, a księżyc ani słowa.',
    { like: ['nocny'] }
  ),
  noun('śmierć', 'смерть', 'death', 'Po *śmierci* pisarza jego dom zamieniono w muzeum.'),
  noun(
    'film',
    'фильм',
    'a film',
    'Na najnudniejszym *filmie* w życiu spałem tak dobrze, że kupiłem bilet na jutro.',
    { like: ['filmik', 'serial', 'wideo', 'nagranie', 'kręcić', 'filmowy'] }
  ),
  other(
    'także',
    'тоже, также',
    'also, too',
    'Kawiarnia jest otwarta *także* w nocy. Nie pytajcie, kto przychodzi o trzeciej. Ja.',
    { also: ['też', 'również'], like: ['również', 'oraz', 'też', 'zbyt'] }
  ),
  noun(
    'przyjaciel',
    'друг',
    'a (close) friend',
    'Prawdziwy *przyjaciel* przychodzi na przeprowadzkę, a nie dopiero na pizzę po niej.',
    { like: ['kolega', 'znajomy', 'kumpel', 'przyjaciółka'] }
  ),
  noun(
    'pytanie',
    'вопрос',
    'a question',
    'Na egzaminie było jedno *pytanie*, ale za to bez odpowiedzi w podręczniku.',
    { like: ['kwestia', 'sprawa', 'zagadka'] }
  ),
  verb(
    'znaczyć',
    'значить, означать',
    'to mean',
    'Kiedy mama mówi „rób, jak chcesz”, to *znaczy*, że nie wolno.',
    { also: ['oznaczać'], like: ['oznaczać', 'mieć na myśli', 'złośliwy'] }
  ),
  noun(
    'historia',
    'история',
    'history, a story',
    'Kelner opowiedział nam całą *historię* zupy, zanim ją w końcu przyniósł.',
    {
      also: ['opowieść'],
      like: ['opowiadanie', 'opowieść', 'powieść', 'bajka', 'przeszłość', 'dzieje'],
    }
  ),
  noun(
    'matka',
    'мать',
    'a mother',
    '*Matka* trojga dzieci wzięła dzień wolny, żeby w spokoju wypić jedną herbatę.',
    { also: ['mama'], like: ['mama'] }
  ),
  noun(
    'kraj',
    'страна',
    'a country',
    'Profesor był w dwudziestu *krajach*, a zgubił się we własnej piwnicy.',
    { also: ['państwo'], like: ['państwo', 'kraina', 'ojczyzna'] }
  ),
  verb(
    'pokazać',
    'показать',
    'to show',
    '*Pokaż* mi ten plan jeszcze raz, tylko tym razem nie do góry nogami.',
    {
      like: ['wskazać', 'prezentować', 'przedstawić', 'przedstawienie', 'pokaz'],
      pair: 'pokazywać',
    }
  ),
  verb(
    'kupić',
    'купить',
    'to buy',
    '*Kupiłam* matę do jogi. Leży pod łóżkiem i doskonale się relaksuje.',
    { like: ['zamówić', 'dostać'], pair: 'kupować' }
  ),
  other(
    'aż',
    'аж, целых; до самого; пока не',
    'as much as; all the way to; until',
    'Pani w urzędzie uśmiechnęła się *aż* dwa razy. Zapisałem datę.',
    { like: ['nawet', 'dopóki', 'do', 'tyle', 'zanim', 'nim'] }
  ),
  other(
    'podczas',
    'во время',
    'during',
    '*Podczas* zebrania zrobiłem trzy notatki i dwa samoloty z papieru.',
    { also: ['w czasie', 'w trakcie'], like: ['w trakcie', 'jednocześnie', 'kiedy', 'gdy'] }
  ),
  other(
    'ani',
    'ни',
    'neither, nor, not even',
    'W sobotę nie robię nic: *ani* prania, ani planów, ani śniadania.',
    { like: ['ni', 'nawet', 'lub', 'albo', 'żaden'] }
  ),
  noun('miesiąc', 'месяц', 'a month', 'Za *miesiąc* maraton, a ja zmęczyłam się wiązaniem butów.'),
  other(
    'nadal',
    'всё ещё, по-прежнему',
    'still',
    'Mieszkam tu dziewiąty rok i *nadal* chowam się, kiedy ktoś dzwoni do drzwi.',
    {
      also: ['wciąż', 'ciągle', 'jeszcze', 'dalej'],
      like: ['ciągle', 'wciąż', 'jeszcze', 'mimo to'],
    }
  ),
  noun(
    'samochód',
    'машина, автомобиль',
    'a car',
    'Mój *samochód* spala sześć litrów na setkę i godzinę na szukanie miejsca do parkowania.',
    { also: ['auto', 'wóz'], like: ['auto', 'wóz', 'pojazd', 'maszyna', 'samochodowy'] }
  ),
  other(
    'temu',
    '(тому) назад',
    'ago',
    'Dwie godziny *temu* chciałem tylko sprawdzić w telefonie pogodę.',
    { like: ['przed', 'dawno', 'niedawno'] }
  ),
  verb(
    'dziać się',
    'происходить',
    'to happen, to be going on',
    'Na klatce jest podejrzanie cicho. Coś się *dzieje* i chyba chodzi o moje urodziny.',
    {
      like: [
        'wydarzyć się',
        'zdarzyć się',
        'stać się',
        'odbyć się',
        'zajść',
        'toczyć się',
        'pochodzić',
      ],
    }
  ),
  verb(
    'pytać',
    'спрашивать',
    'to ask',
    'Pan Rudek *zapytał*, kto śpiewa. Bociana uznała to za zaproszenie.',
    { like: ['prosić', 'dowiedzieć się', 'zadać'], pair: 'zapytać' }
  ),
  other('dzisiaj', 'сегодня', 'today', '*Dzisiaj* zjadłam sałatkę. Proszę to gdzieś zapisać.', {
    also: ['dziś'],
    like: ['dziś', 'teraz'],
  }),
  verb(
    'czytać',
    'читать',
    'to read',
    'Profesor *czyta* w wannie, dlatego jego książki są grubsze niż w sklepie.',
    { pair: 'przeczytać' }
  ),
  other(
    'młody',
    'молодой',
    'young',
    '*Młodzi* sąsiedzi wprowadzili się w piątek, a w sobotę poznali pana Rudka i jego miotłę.'
  ),
  other('wcześnie', 'рано', 'early', 'Wstałam tak *wcześnie*, że nawet budzik jeszcze spał.', {
    like: ['najwcześniej', 'rano', 'ranny', 'wczesny'],
  }),
  verb(
    'patrzeć',
    'смотреть (на что-то)',
    'to look (at)',
    'Nie *patrz* tak na mnie, to ciasto samo zniknęło.',
    {
      like: [
        'spojrzeć',
        'gapić się',
        'obserwować',
        'przyjrzeć się',
        'obejrzeć',
        'zobaczyć',
        'widzieć',
        'wyglądać',
        'spojrzenie',
      ],
      pair: 'popatrzeć',
    }
  ),
  verb(
    'podobać się',
    'нравиться',
    'to appeal to, to be liked',
    'Nowa fryzura *podoba się* wszystkim oprócz osoby, która ją nosi.',
    { like: ['smakować', 'lubić', 'pasować', 'uwielbiać'], pair: 'spodobać się' }
  ),
  other(
    'wysoki',
    'высокий',
    'tall, high',
    'Regał jest tak *wysoki*, że na górnej półce leży kurz z zeszłego wieku.',
    { like: ['wysoko'] }
  ),
  noun('woda', 'вода', 'water', 'Zamówiłem *wodę*, bo była najtańsza. Kosztowała tyle co zupa.', {
    like: ['podlać', 'wodny'],
  }),
  verb(
    'jeść',
    'есть, кушать',
    'to eat',
    'O drugiej w nocy nie *jem*, tylko sprawdzam, czy lodówka działa.',
    { like: ['najeść się'], pair: 'zjeść' }
  ),
  verb(
    'zabrać',
    'взять с собой; забрать',
    'to take along; to take away',
    'Kelner *zabrał* mi talerz, chociaż odłożyłem widelec tylko na chwilę.',
    { also: ['wziąć'], like: ['wziąć', 'brać', 'odebrać', 'na wynos'], pair: 'zabierać' }
  ),
  other(
    'na pewno',
    'точно, наверняка',
    'certainly, for sure',
    'Klucze *na pewno* są w domu. Szkoda, że my jesteśmy na klatce.',
    {
      also: ['z pewnością'],
      like: [
        'pewnie',
        'oczywiście',
        'pewny',
        'naprawdę',
        'pewność',
        'zdecydowanie',
        'prawdopodobnie',
        'dokładnie',
      ],
    }
  ),
  noun(
    'imię',
    'имя',
    'a (first) name',
    'Do sąsiadki mówię tylko „dzień dobry”, bo jej *imienia* zapomniałem już przy powitaniu.',
    { like: ['nazwisko', 'nazwa'] }
  ),
  other(
    'długo',
    'долго',
    '(for) a long time',
    'Tak *długo* wybierałam film, że zrobiło się późno i poszłam spać.',
    { like: ['dawno'] }
  ),
  noun('syn', 'сын', 'a son', 'Mój *syn* pierwszy raz sam zrobił pranie. Od dziś lubimy różowy.'),
  verb('brać', 'брать', 'to take', 'Nie *biorę* pracy do domu. Niestety praca zna mój adres.', {
    like: ['wziąć', 'zabrać', 'trwać', 'zająć', 'podjąć'],
  }),
  other(
    'kiedyś',
    'когда-то; когда-нибудь',
    'once; one day',
    '*Kiedyś* znałam numery wszystkich znajomych na pamięć, a dziś nie znam swojego.',
    { also: ['dawniej'], like: ['dawno', 'wtedy', 'kiedykolwiek'] }
  ),
  noun(
    'mężczyzna',
    'мужчина',
    'a man',
    '*Mężczyzna* z bukietem czekał godzinę, tylko nie pod tą fontanną.',
    { also: ['facet'], like: ['facet', 'człowiek', 'pan', 'chłop'] }
  ),
  other(
    'wasz',
    'ваш (о нескольких людях)',
    'your (to several people)',
    '*Wasz* pies przyszedł do nas na śniadanie. Znowu ze smyczą i bez was.',
    { like: ['twój', 'pański'] }
  ),
  noun(
    'uwaga',
    'внимание; замечание',
    'attention; a remark',
    '„*Uwaga*, mokra podłoga”. Przeczytałem to, kiedy już siedziałem.',
    { like: ['ostrzeżenie', 'komentarz', 'wypowiedź'] }
  ),
  other(
    'czemu',
    'почему, зачем (разг.)',
    'why (informal)',
    '*Czemu* w każdej torbie mam dziewięć długopisów i żaden nie pisze?',
    { also: ['dlaczego', 'po co'], like: ['dlaczego', 'ależ'] }
  ),
  noun(
    'ziemia',
    'земля',
    'earth, the ground',
    'Przesadziłam kwiatek. *Ziemia* jest w zlewie, na dywanie i trochę w doniczce.',
    { like: ['grunt', 'świat', 'podłoga', 'planeta', 'teren'] }
  ),
  noun(
    'brat',
    'брат',
    'a brother',
    'Mój *brat* oddał mi bluzę po siedmiu latach i powiedział, że jest za mała.',
    { like: ['rodzeństwo', 'kuzyn'] }
  ),
  other(
    'ponieważ',
    'потому что, поскольку',
    'because',
    'Nie przyszedłem na jogę, *ponieważ* leżałem już w domu i szło mi świetnie.',
    { also: ['bo', 'gdyż', 'dlatego że'], like: ['bo', 'gdyż', 'skoro', 'dlatego', 'z powodu'] }
  ),
  other(
    'piękny',
    'прекрасный, красивый',
    'beautiful',
    'Kupiliśmy mieszkanie z *pięknym* widokiem na las. Dziś jest to widok na nowe osiedle.',
    {
      also: ['śliczny', 'przepiękny'],
      like: ['ładny', 'śliczny', 'cudowny', 'wspaniały', 'uroczy', 'doskonały', 'przystojny'],
    }
  ),
  other(
    'poza',
    'вне, за пределами; кроме',
    'outside, beyond; apart from',
    '*Poza* sezonem jest tu tylko wiatr, jedna mewa i bardzo miła pani od gofrów.',
    { also: ['oprócz'], like: ['oprócz', 'poza tym', 'na zewnątrz', 'bez'] }
  ),
  noun(
    'policja',
    'полиция',
    'the police',
    '*Policja* zamknęła most na godzinę z powodu maratonu.',
    { like: ['policjant', 'policyjny'] }
  ),
  noun('minuta', 'минута', 'a minute', '„Za *minutę* jestem na dole”, napisałam spod prysznica.', {
    like: ['chwila', 'moment'],
  }),
  other(
    'hej',
    'привет, эй',
    'hi, hey',
    '*Hej*, to ja! Otwórz, mam trzy torby w rękach i dzwonię nosem.',
    { also: ['cześć'], like: ['cześć', 'witać', 'halo'] }
  ),
  verb(
    'skończyć',
    'закончить',
    'to finish',
    'Karolina *skończyła* audycję, ale nie wyłączyła mikrofonu. Miasto słuchało dalej.',
    {
      also: ['zakończyć'],
      like: ['zakończyć', 'dokończyć', 'przestać', 'ukończyć'],
      pair: 'kończyć',
    }
  ),
  other(
    'jasny',
    'светлый; ясный',
    'bright, light; clear',
    'Kupiliśmy *jasny* dywan. Cieszyliśmy się nim do pierwszej kawy.',
    { like: ['oczywisty', 'zapalić', 'światło', 'lekki', 'oczyścić'] }
  ),
  noun(
    'góra',
    'гора; верх',
    'a mountain; the top',
    'Weszliśmy na *górę* tylko po to, żeby zjeść tę samą kanapkę, ale z widokiem.',
    { like: ['szczyt', 'wzgórze', 'na górze', 'górny'] }
  ),
  noun('serce', 'сердце', 'a heart', 'Szarlotka wkłada w ciasto całe *serce* i pół kostki masła.'),
  noun(
    'grupa',
    'группа',
    'a group',
    'Przewodnik policzył *grupę* trzy razy i za każdym razem wyszło mu więcej osób.',
    { like: ['zespół', 'drużyna', 'ekipa', 'towarzystwo'] }
  ),
  noun(
    'myśl',
    'мысль',
    'a thought',
    'Najlepsze *myśli* przychodzą mi na rowerze, kiedy nie mam ich jak zapisać.',
    { like: ['pomysł', 'pojęcie', 'idea', 'myślenie'] }
  ),
  noun(
    'temat',
    'тема',
    'a topic, a subject',
    'Przy stole mamy dwa *tematy*: pogoda i kto dziś zmywa.',
    { like: ['sprawa', 'kwestia', 'tytuł', 'przedmiot'] }
  ),
];

export const gaps: Record<string, Gap> = {
  trzeba: [
    'Nie ma rady, ___ iść do dentysty, bo ząb boli coraz mocniej.',
    'trzeba | wolno | szkoda',
  ],
  późno: [
    'Dochodzi północ, więc jest już za ___ na telefon do babci. Na pewno śpi od dziesiątej.',
    'późno | wcześnie | daleko',
  ],
  dziewczyna: [
    'Brat zakochał się i przyprowadził na obiad swoją ___. Poznali się miesiąc temu.',
    'dziewczynę | babcię | siostrę',
  ],
  potem: [
    'Najpierw umyj jabłko, a ___ je zjedz. Odwrotnie się nie da.',
    'potem | wcześniej | dawniej',
  ],
  mama: [
    'Moja ___ nauczyła mnie chodzić, mówić i nosić czapkę. Dwie pierwsze rzeczy lubię.',
    'mama | córka | synowa',
  ],
  bóg: [
    'W mitologii greckiej Zeus to najważniejszy ___: rządzi na Olimpie i rzuca piorunami.',
    'bóg | rycerz | człowiek',
  ],
  pewnie: [
    'Nie wiem, kto dzwonił do drzwi. ___ kurier, bo czekam na paczkę.',
    'Pewnie | Nawet | Ledwie',
  ],
  tyle: ['Zjadłam ___ pierogów, że nie mogę wstać z krzesła.', 'tyle | kilka | parę'],
  słowo: [
    'Jak będzie po polsku „butterfly”? Miałem to ___ na końcu języka.',
    'słowo | zdanie | nazwisko',
  ],
  oraz: [
    'Do podania należy dołączyć dwa zdjęcia ___ kopię dowodu osobistego.',
    'oraz | więc | czyli',
  ],
  szukać: [
    'Od godziny ___ kluczy. Nie ma ich ani w torbie, ani w kurtce.',
    'szukam | używam | pilnuję',
  ],
  również: [
    'Dzejson nie tylko strzyże, ale ___ daje rady, jak ćwiczyć.',
    'również | wcale | nigdy',
  ],
  ręka: ['Przed chwilą głaskałeś psa, więc przed obiadem umyj ___ mydłem.', 'ręce | nogi | uszy'],
  tydzień: ['___ ma siedem dni, a ja mam siłę tylko na pięć.', 'Tydzień | Miesiąc | Rok'],
  głowa: ['Załóż czapkę, bo jest mróz i zmarznie ci ___.', 'głowa | stopa | dłoń'],
  pewien: [
    '___ razu żył sobie król, który miał trzy córki i ani chwili spokoju.',
    'Pewnego | Każdego | Żadnego',
  ],
  kolejny: [
    'Zdałam pierwszy egzamin, a za tydzień czeka mnie ___.',
    'kolejny | poprzedni | zeszłoroczny',
  ],
  noc: ['Sowa poluje, kiedy jest ciemno, czyli w ___. W dzień śpi.', 'nocy | zimie | przerwie'],
  śmierć: [
    'Za życia malarz sprzedał tylko kilka obrazów. Sławny stał się dopiero po ___.',
    'śmierci | podróży | przerwie',
  ],
  film: ['Reżyser kręcił ten ___ trzy lata, a w kinie trwa on godzinę.', 'film | wiersz | bilet'],
  także: ['Szarlotka piecze chleb, bułki, a ___ torty na zamówienie.', 'także | żeby | wcale'],
  przyjaciel: [
    'Nie mam przed nim tajemnic i ufam mu od dwudziestu lat. To mój najlepszy ___.',
    'przyjaciel | przeciwnik | nieznajomy',
  ],
  pytanie: [
    'Odpowiedziałam na wszystkie ___ w ankiecie oprócz tego o wiek.',
    'pytania | prośby | zaproszenia',
  ],
  znaczyć: [
    'Czerwone światło ___, że trzeba się zatrzymać, nawet o trzeciej w nocy.',
    'znaczy | zaprzecza | wątpi',
  ],
  historia: ['O bitwach i królach uczymy się na lekcjach ___.', 'historii | chemii | biologii'],
  matka: ['W tym formularzu trzeba wpisać nazwisko panieńskie ___.', 'matki | ojca | brata'],
  kraj: [
    'Słowacja to górzysty ___, który leży na południe od Polski.',
    'kraj | kontynent | półwysep',
  ],
  pokazać: [
    'Idzie kontroler. ___ mu bilet, bo inaczej zapłacisz karę.',
    'Pokaż | Sprzedaj | Podaruj',
  ],
  kupić: ['Nie ma mleka. ___ po drodze dwa litry, karta jest w kurtce.', 'Kup | Wylej | Sprzedaj'],
  aż: ['Rozmawialiśmy tak długo, ___ wystygła nam herbata.', 'aż | niż | czyli'],
  podczas: ['Prosimy nie rozmawiać przez telefon ___ spektaklu.', 'podczas | wzdłuż | według'],
  ani: [
    'Nie mam ani psa, ___ kota. Mam za to paprotkę i dobrze nam się rozmawia.',
    'ani | lub | oraz',
  ],
  miesiąc: [
    'Luty to najkrótszy ___ w roku, a wypłata i tak kończy się za wcześnie.',
    'miesiąc | tydzień | dzień',
  ],
  nadal: [
    'Obiecał zadzwonić w poniedziałek. Jest piątek, a telefon ___ milczy.',
    'nadal | dopiero | wkrótce',
  ],
  samochód: [
    '___ nie chciał rano zapalić, więc do pracy pojechałam autobusem.',
    'Samochód | Rower | Budzik',
  ],
  temu: [
    'Przeprowadziłam się tu dwa lata ___. Połowa kartonów jest jeszcze zamknięta.',
    'temu | przed | odkąd',
  ],
  'dziać się': ['Skąd ten tłum pod ratuszem? Co tam się ___?', 'dzieje | nazywa | śmieje'],
  pytać: [
    'Nie wiesz, gdzie jest dworzec? ___ kogoś na przystanku, ludzie są tu mili.',
    'Zapytaj | Przestrasz | Przegoń',
  ],
  dzisiaj: [
    'Wczoraj był czwartek, więc ___ jest piątek i nikt już nie myśli o pracy.',
    'dzisiaj | jutro | pojutrze',
  ],
  czytać: [
    'Do drugiej w nocy ___ powieść, bo chciałam wiedzieć, jak się skończy.',
    'czytałam | kupowałam | pakowałam',
  ],
  młody: [
    'Jesteś jeszcze za ___, żeby prowadzić samochód. Masz dopiero piętnaście lat.',
    'młody | stary | wysoki',
  ],
  wcześnie: [
    'Samolot mam o piątej rano, więc muszę bardzo ___ wstać.',
    'wcześnie | późno | rzadko',
  ],
  patrzeć: [
    'Dlaczego co minutę ___ na zegarek? Spieszysz się gdzieś?',
    'patrzysz | czekasz | wsiadasz',
  ],
  'podobać się': [
    'Ta sukienka bardzo mi się ___. Kupuję ją od razu i nawet nie pytam o cenę.',
    'podoba | nudzi | spieszy',
  ],
  wysoki: [
    'Sufit w kamienicy jest tak ___, że żarówkę wymieniamy z drabiny.',
    'wysoki | niski | gruby',
  ],
  woda: ['Kwiaty w wazonie więdną, trzeba im dolać ___.', 'wody | mleka | oleju'],
  jeść: [
    'Po całym dniu w górach byłam tak głodna, że ___ dwa talerze makaronu.',
    'zjadłam | wyrzuciłam | oddałam',
  ],
  zabrać: ['W góry ___ ciepły sweter, bo wieczorem robi się zimno.', 'zabierz | zostaw | wyrzuć'],
  'na pewno': [
    'Nie martw się, drzwi są ___ zamknięte. Sprawdziłem trzy razy.',
    'na pewno | na próżno | na ukos',
  ],
  imię: [
    'Karolina to ładne ___. Można też mówić Karola albo Karolcia.',
    'imię | nazwisko | miasto',
  ],
  długo: [
    'Nie czekaj na mnie z kolacją, to zebranie potrwa bardzo ___.',
    'długo | krótko | szybko',
  ],
  syn: ['Mamy dwoje dzieci: córka ma sześć lat, a ___ dopiero dwa.', 'syn | ojciec | wujek'],
  brać: ['Na uczulenie ___ jedną tabletkę rano, a drugą wieczorem.', 'biorę | kupuję | gubię'],
  kiedyś: [
    '___ nie było tu metra, a ludzie jeździli do pracy tramwajem.',
    'Kiedyś | Wkrótce | Pojutrze',
  ],
  mężczyzna: [
    'Trójkąt na drzwiach oznacza w Polsce toaletę męską, a więc tylko dla ___.',
    'mężczyzn | kobiet | dzieci',
  ],
  wasz: [
    'Kupiliście to mieszkanie, macie klucze i umowę, więc teraz jest już ___.',
    'wasze | nasze | moje',
  ],
  uwaga: ['Nie zwracaj ___ na ten hałas, to tylko Bociana ćwiczy.', 'uwagi | reszty | pamięci'],
  czemu: ['– ___ nie śpisz? – Bo ktoś nad nami znowu wierci.', 'Czemu | Dokąd | Skąd'],
  ziemia: ['Ogrodnik wsypał do doniczki ___ i posadził w niej różę.', 'ziemię | mąkę | sól'],
  brat: ['Mamy tych samych rodziców: to mój młodszy ___.', 'brat | kuzyn | wujek'],
  ponieważ: [
    'Sklep jest dziś zamknięty, ___ wczoraj wieczorem woda zalała magazyn.',
    'ponieważ | chociaż | dopóki',
  ],
  piękny: [
    'Zachód słońca był tak ___, że wszyscy wstali od stołu i zaczęli robić zdjęcia.',
    'piękny | nudny | zwykły',
  ],
  poza: ['Sklep jest czynny codziennie ___ niedzielą.', 'poza | nad | pod'],
  policja: ['Ktoś ukradł mi rower, muszę to zgłosić na ___.', 'policję | pocztę | siłownię'],
  minuta: [
    'Mecz piłki nożnej trwa dziewięćdziesiąt ___, nie licząc przerwy na hot doga.',
    'minut | godzin | sekund',
  ],
  hej: ['___, co słychać? Dawno się nie widzieliśmy!', 'Hej | Brawo | Dobranoc'],
  skończyć: [
    'Wczoraj ___ studia, więc dziś szukam ramki na dyplom.',
    'skończyłem | rzuciłem | zacząłem',
  ],
  jasny: ['Nie musimy zapalać lampy, bo pokój jest bardzo ___.', 'jasny | ciemny | ciasny'],
  góra: ['Rysy to najwyższa ___ w Polsce, więc weź dobre buty i termos.', 'góra | rzeka | wyspa'],
  serce: ['Po biegu ___ biło mi tak szybko, że słyszałam je w uszach.', 'serce | kolano | gardło'],
  grupa: ['Po mieście wolę chodzić we dwoje niż z dużą ___ turystów.', 'grupą | torbą | mapą'],
  myśl: ['Na samą ___ o jutrzejszym egzaminie robi mi się gorąco.', 'myśl | rozmowę | pamięć'],
  temat: ['Zmieńmy ___, bo babcia nie lubi rozmawiać o polityce.', 'temat | numer | obrus'],
};

export const signs: Record<string, Sign> = {
  mama: 'mdi:human-female-boy',
  szukać: 'mdi:magnify-expand',
  noc: 'mdi:lightbulb-night',
  śmierć: 'mdi:coffin',
  film: 'mdi:movie-roll',
  pytanie: 'mdi:tooltip-question',
  historia: 'mdi:book-clock',
  kraj: 'mdi:map',
  pokazać: 'mdi:laser-pointer',
  kupić: 'mdi:cart-arrow-down',
  samochód: 'mdi:car-hatchback',
  pytać: 'mdi:message-question',
  czytać: 'mdi:book-play',
  woda: 'mdi:faucet',
  jeść: 'mdi:silverware-fork',
  imię: 'mdi:tooltip-account',
  uwaga: 'mdi:alert-octagram',
  ziemia: 'mdi:earth-box',
  policja: 'mdi:police-station',
  minuta: 'mdi:timelapse',
  jasny: 'mdi:lightbulb-on-70',
};
