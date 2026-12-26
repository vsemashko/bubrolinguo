import type { Gap, Word } from '../../vocabulary.ts';
import { verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'podjąć decyzję',
    'принять решение',
    'to make a decision',
    'Po godzinie w lodziarni *podjęłam decyzję*: raz wanilia. Jak zawsze.',
    {
      like: ['postanowić', 'zdecydować', 'decyzja', 'rozwiązać problem'],
      pair: 'podejmować decyzję',
    }
  ),
  verb(
    'popełnić błąd',
    'допустить, совершить ошибку',
    'to make a mistake',
    '*Popełniłem błąd* i powiedziałem w pracy, że znam się na drukarkach.',
    {
      also: ['zrobić błąd'],
      like: ['pomylić się', 'błąd', 'pomyłka', 'dopuścić'],
      pair: 'popełniać błąd',
    }
  ),
  verb(
    'ponieść porażkę',
    'потерпеть поражение, неудачу',
    'to suffer a defeat, to fail',
    'W walce z budzikiem znowu *poniosłam porażkę*: trzy drzemki do zera.',
    {
      also: ['ponieść klęskę', 'doznać porażki'],
      like: ['przegrać', 'porażka', 'stracić'],
      pair: 'ponosić porażkę',
    }
  ),
  verb(
    'ponieść konsekwencje',
    'ответить за последствия',
    'to face the consequences',
    'Kto zgubił pilota, ten *ponosi konsekwencje*: wstaje i przełącza ręcznie.',
    { like: ['wziąć na siebie', 'konsekwencja', 'kara'], pair: 'ponosić konsekwencje' }
  ),
  verb(
    'odnieść sukces',
    'добиться успеха',
    'to succeed, to be successful',
    'Syn zjadł brokuły. *Odnieśliśmy sukces*, szkoda, że nikt tego nie nagrał.',
    {
      also: ['osiągnąć sukces'],
      like: ['osiągnąć cel', 'sukces', 'udać się', 'wygrać', 'zrobić postępy'],
      pair: 'odnosić sukces',
    }
  ),
  verb(
    'osiągnąć cel',
    'достичь цели',
    'to reach, to achieve a goal',
    'Dziesięć tysięcy kroków! *Osiągnąłem cel*, nie wychodząc z kuchni.',
    {
      also: ['zrealizować cel', 'dopiąć swego'],
      like: ['odnieść sukces', 'osiągnąć', 'cel', 'dotrzeć', 'dojść', 'sięgnąć', 'dobiec'],
      pair: 'osiągać cel',
    }
  ),
  verb(
    'rozwiązać problem',
    'решить проблему',
    'to solve a problem',
    'Kran już nie kapie. *Rozwiązałem problem*: zakręciłem wodę w całym bloku.',
    {
      also: ['uporać się z problemem'],
      like: [
        'poradzić sobie',
        'rozwiązać',
        'rozwiązanie',
        'naprawić',
        'podjąć decyzję',
        'załatwić',
      ],
      pair: 'rozwiązywać problem',
    }
  ),
  verb(
    'wyciągnąć wnioski',
    'сделать выводы',
    'to draw conclusions, to learn from it',
    'Sweter po praniu pasuje na lalkę. *Wyciągnęłam wnioski* i czytam już metki.',
    { like: ['dojść do wniosku', 'uczyć się'], pair: 'wyciągać wnioski' }
  ),
  verb(
    'dojść do wniosku',
    'прийти к выводу',
    'to come to the conclusion',
    '*Doszłam do wniosku*, że ta książka kucharska ma piękne zdjęcia. Zamawiamy pizzę.',
    {
      like: ['wyciągnąć wnioski', 'stwierdzić', 'uznać', 'zdać sobie sprawę'],
      pair: 'dochodzić do wniosku',
    }
  ),
  verb(
    'wziąć pod uwagę',
    'учесть, принять во внимание',
    'to take into account',
    'Remont miał trwać tydzień, ale nie *wzięliśmy pod uwagę*, że fachowiec też ma plany.',
    {
      also: ['mieć na uwadze'],
      like: ['uwzględnić', 'rozważyć', 'zwrócić uwagę', 'pamiętać', 'uwaga'],
      pair: 'brać pod uwagę',
    }
  ),
  verb(
    'wziąć udział',
    'принять участие',
    'to take part',
    '*Wzięłam udział* w ankiecie o cierpliwości. Miała sto dwadzieścia pytań.',
    { like: ['uczestniczyć', 'udział', 'uczestnik', 'dołączyć'], pair: 'brać udział' }
  ),
  verb(
    'złożyć wniosek',
    'подать заявление',
    'to submit an application',
    '*Złożyłam wniosek* przez internet. Potwierdzenie przyszło pocztą, po miesiącu.',
    { like: ['wniosek', 'złożyć', 'zgłosić', 'formularz', 'podanie'], pair: 'składać wniosek' }
  ),
  verb(
    'zawrzeć umowę',
    'заключить договор',
    'to enter into a contract',
    'Rodzeństwo *zawarło umowę* na piśmie: ona odkurza, on nie śpiewa.',
    {
      also: ['podpisać umowę'],
      like: [
        'umowa',
        'podpisać',
        'umówić się',
        'dogadać się',
        'porozumienie',
        'dojść do porozumienia',
      ],
      pair: 'zawierać umowę',
    }
  ),
  verb(
    'wyrazić zgodę',
    'дать согласие',
    'to give one’s consent',
    'Dziadek *wyraził zgodę* na internet, ale tylko w kuchni i do dwudziestej.',
    {
      also: ['zgodzić się', 'dać zgodę'],
      like: ['zgadzać się', 'zgoda', 'pozwolić', 'pozwolenie'],
      pair: 'wyrażać zgodę',
    }
  ),
  verb(
    'stawić czoła',
    'противостоять, смело встретить',
    'to face up to, to stand up to',
    'Po urlopie trzeba było *stawić czoła* lodówce. Coś w środku miało już własne zdanie.',
    {
      also: ['stawić czoło'],
      like: ['poradzić sobie', 'walczyć', 'pokonać', 'wyzwanie', 'odważyć się'],
      pair: 'stawiać czoła',
    }
  ),
  verb(
    'zdać sobie sprawę',
    'осознать, отдать себе отчёт',
    'to realise',
    'Na lotnisku *zdałam sobie sprawę*, że pilnuję cudzej walizki.',
    {
      also: ['uświadomić sobie'],
      like: [
        'uświadomić',
        'zorientować się',
        'rozumieć',
        'dojść do wniosku',
        'zauważyć',
        'wiedzieć',
      ],
      pair: 'zdawać sobie sprawę',
    }
  ),
  verb(
    'mieć wpływ na',
    'влиять на, иметь влияние на',
    'to influence, to affect',
    'Podobno kolor ścian *ma wpływ na* sen. Po malowaniu śpię w salonie, bo czuć farbę.',
    { also: ['wpływać na'], like: ['wpłynąć', 'wpływ', 'odegrać rolę', 'zależeć', 'zmienić'] }
  ),
  verb(
    'odegrać rolę',
    'сыграть роль, иметь значение',
    'to play a role, to matter',
    'Przez pierwszy tydzień po przeprowadzce walizka *odgrywała rolę* stołu, krzesła i szafy.',
    {
      also: ['zagrać rolę', 'mieć znaczenie'],
      like: ['mieć wpływ na', 'znaczyć', 'rola', 'znaczenie', 'zależeć', 'sprawa', 'kwestia'],
      pair: 'odgrywać rolę',
    }
  ),
  verb(
    'spełnić oczekiwania',
    'оправдать ожидания',
    'to meet, to live up to expectations',
    'Hotel *spełnił oczekiwania*: oczekiwaliśmy najgorszego.',
    {
      also: ['sprostać oczekiwaniom'],
      like: ['spełnić', 'oczekiwanie', 'zawody', 'poznać', 'spotkać'],
      pair: 'spełniać oczekiwania',
    }
  ),
  verb(
    'zrobić postępy',
    'продвинуться, сделать успехи',
    'to make progress',
    '*Robię postępy* w kuchni: wczoraj czujnik dymu włączył się tylko raz.',
    {
      also: ['poczynić postępy'],
      like: ['postęp', 'nabrać wprawy', 'rozwijać', 'poprawić', 'odnieść sukces', 'uczyć się'],
      pair: 'robić postępy',
    }
  ),
  verb(
    'podjąć ryzyko',
    'рискнуть, пойти на риск',
    'to take a risk',
    '*Podjęłam ryzyko* i w kwietniu schowałam zimową kurtkę. Śnieg spadł następnego dnia.',
    {
      also: ['zaryzykować'],
      like: ['ryzykować', 'ryzyko', 'odważyć się'],
      pair: 'podejmować ryzyko',
    }
  ),
  verb(
    'dać z siebie wszystko',
    'выложиться полностью',
    'to give it your all',
    'Na karaoke *daliśmy z siebie wszystko*. Sala prosiła, żeby następnym razem dać mniej.',
    {
      also: ['dać z siebie sto procent'],
      like: ['starać się', 'wysiłek'],
      pair: 'dawać z siebie wszystko',
    }
  ),
  verb(
    'wprowadzić zmiany',
    'внести изменения',
    'to make changes',
    '*Wprowadziłam zmiany* w przepisie na zupę. Wyszedł chleb.',
    {
      also: ['dokonać zmian'],
      like: ['zmienić', 'zmiana', 'wprowadzić', 'poprawić'],
      pair: 'wprowadzać zmiany',
    }
  ),
  verb(
    'wejść w życie',
    'вступить в силу',
    'to come into force, to take effect',
    'Nowy rozkład *wszedł w życie* o północy. O szóstej na przystanku byli wszyscy oprócz autobusu.',
    {
      also: ['zacząć obowiązywać'],
      like: ['obowiązywać', 'wejść', 'ogłosić'],
      pair: 'wchodzić w życie',
    }
  ),
  verb(
    'dojść do skutku',
    'состояться',
    'to take place, to go ahead',
    'Po trzech zmianach daty nasza kawa wreszcie *doszła do skutku*. Trwała kwadrans.',
    {
      like: ['odbyć się', 'wydarzyć się', 'nastąpić', 'udać się', 'skutek'],
      pair: 'dochodzić do skutku',
    }
  ),
  verb(
    'mieć do czynienia z',
    'иметь дело с',
    'to deal with, to be faced with',
    'Godzinę rozmawiałem z infolinią, zanim zrozumiałem, że *mam do czynienia z* robotem.',
    { like: ['zajmować się', 'spotkać', 'kontakt'] }
  ),
  verb(
    'wziąć się w garść',
    'взять себя в руки',
    'to pull oneself together',
    '*Weź się w garść*, mówię rano do lustra. Lustro mówi mi dokładnie to samo.',
    {
      also: ['pozbierać się'],
      like: [
        'uspokoić się',
        'opanować',
        'wziąć się do pracy',
        'poradzić sobie',
        'zachować zimną krew',
      ],
    }
  ),
  verb(
    'wziąć się do pracy',
    'взяться за работу',
    'to get down to work',
    'Zanim *wezmę się do pracy*, ostrzę wszystkie ołówki. Pracuję na komputerze.',
    {
      also: ['zabrać się do pracy', 'wziąć się do roboty'],
      like: ['zacząć', 'zaczynać', 'rozpocząć', 'wziąć się w garść', 'pracować'],
      pair: 'brać się do pracy',
    }
  ),
  verb(
    'mieć na celu',
    'иметь целью, быть направленным на',
    'to be aimed at, to be intended to',
    'Ta kampania *ma na celu* oszczędzanie papieru. Dostaliśmy o tym już trzy ulotki.',
    { like: ['cel', 'zamierzać', 'chcieć', 'służyć'] }
  ),
  verb(
    'pójść na kompromis',
    'пойти на компромисс',
    'to compromise',
    'On lubi ciszę, ona perkusję. *Poszli na kompromis*: ona gra, on wychodzi z psem.',
    {
      also: ['zgodzić się na kompromis', 'zawrzeć kompromis'],
      like: [
        'dogadać się',
        'zgadzać się',
        'po połowie',
        'pogodzić się',
        'porozumienie',
        'dojść do porozumienia',
        'pójść na rękę',
      ],
      pair: 'iść na kompromis',
    }
  ),
  verb(
    'wziąć na siebie',
    'взять на себя',
    'to take on, to take upon oneself',
    'Przed świętami każdy coś robi. Ja *biorę na siebie* próbowanie ciast.',
    {
      also: ['podjąć się'],
      like: ['ponieść konsekwencje', 'obowiązek', 'odpowiedzialność', 'zajmować się', 'przejąć'],
      pair: 'brać na siebie',
    }
  ),
  verb(
    'być w stanie',
    'быть в состоянии, мочь',
    'to be able to, to be capable of',
    'Po trzeciej dokładce *jestem w stanie* zjeść już tylko deser.',
    {
      like: [
        'móc',
        'potrafić',
        'umieć',
        'dać radę',
        'nie dam rady',
        'poradzić sobie',
        'mieć okazję',
        'można',
        'możliwy',
      ],
    }
  ),
  verb(
    'mieć okazję',
    'иметь возможность, удобный случай',
    'to have the chance, the opportunity',
    'Wreszcie *miałam okazję* założyć te szpilki. Zdjęłam je po dziesięciu minutach.',
    {
      also: ['mieć szansę', 'mieć możliwość'],
      like: ['okazja', 'możliwość', 'szansa', 'być w stanie', 'można', 'móc'],
    }
  ),
  verb(
    'nabrać wprawy',
    'набить руку, наловчиться',
    'to get the hang of it, to become skilled',
    'Po dziesiątym naleśniku *nabrałem wprawy*. Szkoda, że ciasta było na dziesięć.',
    {
      also: ['dojść do wprawy'],
      like: [
        'zrobić postępy',
        'uczyć się',
        'ćwiczyć',
        'opanować',
        'przyzwyczaić się',
        'doświadczenie',
      ],
      pair: 'nabierać wprawy',
    }
  ),
  verb(
    'dotrzymać terminu',
    'уложиться в срок',
    'to meet a deadline',
    'Wysłałam raport minutę przed północą. *Dotrzymałam terminu*, załącznik nie zdążył.',
    {
      also: ['zdążyć na czas', 'zmieścić się w terminie'],
      like: ['zdążyć', 'dotrzymać', 'termin', 'punktualnie'],
      pair: 'dotrzymywać terminu',
    }
  ),
  verb(
    'mieć na głowie',
    'быть загруженным делами, заботами',
    'to have on one’s plate',
    '*Mam na głowie* remont, egzamin i urodziny córki, a na fryzjera nie mam czasu.',
    { like: ['zajęty', 'obowiązek', 'zajmować się', 'mieć pełne ręce roboty', 'kłopot'] }
  ),
  verb(
    'przejąć inicjatywę',
    'взять инициативу в свои руки',
    'to take the initiative',
    'Na weselu nikt nie tańczył, aż babcia *przejęła inicjatywę* i mikrofon.',
    {
      also: ['wziąć inicjatywę w swoje ręce'],
      like: ['inicjatywa', 'przejąć', 'prowadzić', 'zacząć'],
      pair: 'przejmować inicjatywę',
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'podjąć decyzję': [
    'Masz czas do piątku, żeby ___: przyjmujesz tę pracę czy nie?',
    'podjąć decyzję | popełnić błąd | zrobić postępy',
  ],
  'popełnić błąd': [
    'Nie bój się mówić po polsku. Nawet Polacy ___ błędy i jakoś się dogadują.',
    'popełniają | składają | osiągają',
  ],
  'ponieść porażkę': [
    'Trener nie szukał wymówek: drużyna ___, przegrała wszystkie mecze w sezonie.',
    'poniosła porażkę | odniosła sukces | zrobiła postępy',
  ],
  'ponieść konsekwencje': [
    'Firma spóźniła się z dostawą i musi ___ konsekwencje: zapłaci karę.',
    'ponieść | odnieść | spełnić',
  ],
  'odnieść sukces': [
    'Zaczynała od jednego stolika i kawy z termosu, a dziś ma pięć kawiarni. Naprawdę ___.',
    'odniosła sukces | poniosła porażkę | wyraziła zgodę',
  ],
  'osiągnąć cel': [
    'Chciała przebiec maraton przed czterdziestką i w końcu ___: medal wisi nad biurkiem.',
    'osiągnęła cel | straciła nadzieję | zmieniła zdanie',
  ],
  'rozwiązać problem': [
    'Klucz utknął w zamku, ale fachowiec ___ w dwie minuty i znów wchodzimy normalnie.',
    'rozwiązał problem | podjął ryzyko | złożył wniosek',
  ],
  'wyciągnąć wnioski': [
    'Po wielkiej awarii firma ___ wnioski i teraz sprawdza sprzęt co miesiąc.',
    'wyciągnęła | odniosła | zyskała',
  ],
  'dojść do wniosku': [
    'Po trzech godzinach zebrania ___ do wniosku, że najlepszy był pierwszy pomysł.',
    'doszliśmy | przyszliśmy | weszliśmy',
  ],
  'wziąć pod uwagę': [
    'Wyjedźmy godzinę wcześniej. Trzeba ___ korki, bo w piątek stoi całe miasto.',
    'wziąć pod uwagę | mieć na celu | wziąć na siebie',
  ],
  'wziąć udział': [
    'Aby ___ udział w konkursie, wyślij do końca maja zdjęcie swojego balkonu.',
    'wziąć | przyjąć | podjąć',
  ],
  'złożyć wniosek': [
    'Żeby dostać kartę pobytu, trzeba ___ i dołączyć do niego zdjęcia.',
    'złożyć wniosek | wyciągnąć wnioski | zawrzeć umowę',
  ],
  'zawrzeć umowę': [
    'Obie strony ___ umowę na rok i każda dostała swój egzemplarz z podpisami.',
    'zawarły | wyraziły | popełniły',
  ],
  'wyrazić zgodę': [
    'Zdjęcia dzieci trafią na stronę szkoły tylko wtedy, gdy rodzice ___ na piśmie.',
    'wyrażą zgodę | złożą życzenia | odegrają rolę',
  ],
  'stawić czoła': [
    'Nie uciekaj przed trudnym szefem, tylko odważnie staw mu ___ i powiedz, co myślisz.',
    'czoła | kolana | gardła',
  ],
  'zdać sobie sprawę': [
    'Dopiero przy kasie ___, że portfel leży w domu na stole.',
    'zdałam sobie sprawę | podjęłam decyzję | wyraziłam zgodę',
  ],
  'mieć wpływ na': [
    'Ilość snu ma wpływ ___ pamięć, więc przed egzaminem lepiej się wyspać.',
    'na | w | o',
  ],
  'odegrać rolę': [
    'Przy wyborze mieszkania cena zawsze ___, ale spokojna okolica też się liczy.',
    'odgrywa rolę | wyciąga wnioski | wchodzi w życie',
  ],
  'spełnić oczekiwania': [
    'Nowy pracownik szybko się uczy i ___ oczekiwania całego zespołu.',
    'spełnia | ponosi | składa',
  ],
  'zrobić postępy': [
    'Rok temu umiała tylko „cześć”, a dziś opowiada dowcipy po polsku. Naprawdę ___!',
    'zrobiła postępy | poniosła konsekwencje | straciła cierpliwość',
  ],
  'podjąć ryzyko': [
    'Kto nie ___ ryzyka, ten nigdy nie otworzy własnej firmy.',
    'podejmuje | popełnia | dotrzymuje',
  ],
  'dać z siebie wszystko': [
    'W finale ___ i po meczu nie mogli ustać na nogach ze zmęczenia.',
    'dali z siebie wszystko | poszli na kompromis | doszli do wniosku',
  ],
  'wprowadzić zmiany': [
    'Po uwagach klienta ___ zmiany w projekcie i wysłaliśmy go jeszcze raz.',
    'wprowadziliśmy | ponieśliśmy | wyraziliśmy',
  ],
  'wejść w życie': [
    'Ustawa ___ w życie pierwszego stycznia. Do tego dnia obowiązują stare przepisy.',
    'wejdzie | wstąpi | przyjdzie',
  ],
  'dojść do skutku': [
    'Wycieczka nie ___, bo zapisały się tylko dwie osoby, w tym przewodnik.',
    'doszła do skutku | weszła w życie | doszła do wniosku',
  ],
  'mieć do czynienia z': [
    'To nie jest zwykła spalona żarówka, mamy do ___ z poważną awarią prądu.',
    'czynienia | robienia | działania',
  ],
  'wziąć się w garść': [
    'Dość płaczu! ___, umyj twarz i zadzwoń do nich jeszcze raz.',
    'Weź się w garść | Weź pod uwagę | Weź na siebie',
  ],
  'wziąć się do pracy': [
    'Koniec przerwy, bierzmy się ___ pracy, bo zostały nam tylko dwa dni.',
    'do | od | z',
  ],
  'mieć na celu': [
    'Ten kurs ma na ___ poprawę wymowy, więc przez połowę zajęć czytamy na głos.',
    'celu | zamiarze | planie',
  ],
  'pójść na kompromis': [
    'Każde z nas trochę ustąpiło i ___: pół urlopu w górach, pół nad morzem.',
    'poszliśmy na kompromis | postawiliśmy na swoim | nabraliśmy wprawy',
  ],
  'wziąć na siebie': [
    'Nie martw się kolacją, biorę ją ___ siebie. Ty pilnuj tylko listy gości.',
    'na | przez | o',
  ],
  'być w stanie': [
    'Mam nogę w gipsie i nie jestem w ___ wejść na czwarte piętro bez windy.',
    'stanie | sile | możliwości',
  ],
  'mieć okazję': [
    'Pracuję w polskiej firmie, więc codziennie mam ___ mówić po polsku.',
    'okazję | prośbę | decyzję',
  ],
  'nabrać wprawy': [
    'Pierwsze pierogi miały dziury, ale z czasem nabrałam ___ i teraz lepię sto na godzinę.',
    'wprawy | wątpliwości | strachu',
  ],
  'dotrzymać terminu': [
    'Ta firma zawsze ___ terminu, więc klucze do mieszkania dostaniemy pierwszego czerwca.',
    'dotrzymuje | zatrzymuje | wytrzymuje',
  ],
  'mieć na głowie': [
    'Nie proś jej teraz o pomoc. ___ dwoje przeziębionych dzieci i zepsutą pralkę.',
    'Ma na głowie | Ma na celu | Bierze pod uwagę',
  ],
  'przejąć inicjatywę': [
    'W pierwszej połowie graliśmy słabo, ale po przerwie ___ i strzeliliśmy trzy bramki.',
    'przejęliśmy inicjatywę | ponieśliśmy porażkę | złożyliśmy wniosek',
  ],
};

export const signs: Record<string, Sign> = {};
