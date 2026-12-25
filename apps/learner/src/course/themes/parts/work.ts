import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'rozmowa kwalifikacyjna',
    'собеседование',
    'a job interview',
    'Na *rozmowie kwalifikacyjnej* Dzejson naprawił im drzwi i od razu dostał pracę.'
  ),
  noun('doświadczenie', 'опыт', 'experience', 'Mam dziesięć lat *doświadczenia* w szukaniu pracy.'),
  verb(
    'zatrudnić',
    'взять на работу',
    'to hire',
    'Opera *zatrudniła* pana Rudka jako stróża. Śpi bardzo czujnie.',
    { pair: 'zatrudniać' }
  ),
  noun(
    'szkolenie',
    'обучение, тренинг',
    'a training course',
    'Po *szkoleniu* „Jak odmawiać” nikt nie chciał posprzątać sali.'
  ),
  noun(
    'obowiązek',
    'обязанность',
    'a duty',
    'Do moich *obowiązków* należy podlewanie kwiatów i chwalenie szefa.'
  ),
  noun('nadgodziny', 'сверхурочные', 'overtime', 'Za *nadgodziny* płacą nam tu pizzą.'),
  noun(
    'podwyżka',
    'прибавка к зарплате',
    'a pay rise',
    'Poprosiłem o *podwyżkę*, a dostałem nowe krzesło.'
  ),
  noun(
    'współpracownik',
    'коллега по работе',
    'a co-worker',
    'Moi *współpracownicy* zjadają mi jogurt, ale zawsze ładnie przepraszają.',
    { also: ['kolega z pracy'] }
  ),
  noun(
    'wypłata',
    'зарплата, выплата',
    'pay, wages',
    'Do *wypłaty* zostały trzy dni i jedna puszka groszku.',
    { also: ['pensja', 'wynagrodzenie'] }
  ),
  noun(
    'awans',
    'повышение в должности',
    'a promotion at work',
    'Po *awansie* siedzę przy tym samym biurku, tylko maili jest dwa razy więcej.',
    { like: ['podwyżka'] }
  ),
  noun(
    'przerwa',
    'перерыв',
    'a break',
    'Mamy piętnaście minut *przerwy*, z czego dziesięć stoimy w kolejce po kawę.'
  ),
  noun(
    'umiejętność',
    'умение, навык',
    'a skill',
    'Spanie z otwartymi oczami to *umiejętność*, którą zdobywa się na zebraniach.',
    { like: ['doświadczenie'] }
  ),
  noun(
    'zespół',
    'команда, коллектив',
    'a team',
    'Jesteśmy zgranym *zespołem*: nikt nic nie robi i nikt o tym nie mówi.',
    { like: ['współpracownik'] }
  ),
  other(
    'odpowiedzialny',
    'ответственный',
    'responsible',
    'Kto jest *odpowiedzialny* za tort? Nikt się nie przyznaje, a wszyscy mają krem na nosie.'
  ),
  verb(
    'zwolnić',
    'уволить',
    'to dismiss, to sack',
    'Opera chciała *zwolnić* pana Rudka, ale nikt nie miał odwagi go obudzić.',
    { pair: 'zwalniać' }
  ),
  noun(
    'kierownik',
    'заведующий, начальник отдела',
    'a manager',
    '*Kierownik* powiedział, że zebranie potrwa pięć minut, i poprosił o dodatkowe krzesła.'
  ),
  noun(
    'pracodawca',
    'работодатель',
    'an employer',
    'Nowy *pracodawca* obiecał owoce w biurze. Na razie widzieliśmy cytrynę do herbaty.'
  ),
  noun(
    'stanowisko',
    'должность',
    'a position, a post',
    'Dostałem nowe *stanowisko*. Na razie różni się od starego tylko dłuższą nazwą.',
    { also: ['posada'] }
  ),
  noun(
    'zawód',
    'профессия',
    'a profession',
    'Dzejson mówi, że fryzjer to nie *zawód*, tylko powołanie z nożyczkami.',
    { also: ['profesja'] }
  ),
  noun(
    'etat',
    'штатная ставка',
    'a staff job',
    'Po dwóch latach na zleceniu Karolina dostała *etat* i od razu przyniosła do pracy własną paprotkę.'
  ),
  noun(
    'życiorys',
    'биография, резюме',
    'a CV',
    'Mój *życiorys* mieści się na jednej stronie, jeśli użyję bardzo małych liter.',
    { also: ['CV'] }
  ),
  noun(
    'rekrutacja',
    'набор, отбор кандидатов',
    'recruitment',
    '*Rekrutacja* miała trzy etapy, a na końcu zapytali, czy umiem obsługiwać czajnik.',
    { like: ['rozmowa kwalifikacyjna'] }
  ),
  noun(
    'zastępstwo',
    'временная замена кого-то',
    'a stand-in, cover',
    'Pani od śpiewu nie przyszła i na *zastępstwo* przysłali pana od fizyki.'
  ),
  verb(
    'zastąpić',
    'заменить',
    'to replace',
    'Nowy ekspres miał *zastąpić* kawiarnię na rogu, ale na razie sam potrzebuje obsługi.',
    { like: ['zamienić się', 'wymienić'], pair: 'zastępować' }
  ),
  noun(
    'delegacja',
    'командировка',
    'a business trip',
    'Po trzydniowej *delegacji* mam tonę paragonów i ani jednej czystej koszuli.',
    { like: ['wycieczka'] }
  ),
  noun(
    'współpraca',
    'сотрудничество',
    'cooperation',
    '*Współpraca* układa się świetnie: ja piszę raporty, a kolega mówi, że są dobre.'
  ),
  noun(
    'zadanie',
    'задание, задача',
    'a task',
    'Moje *zadanie* na dziś to odpowiedzieć na maile z zeszłego tygodnia o pilnych zadaniach.',
    { like: ['obowiązek'] }
  ),
  noun(
    'premia',
    'премия к зарплате',
    'a bonus',
    'W tym roku *premia* przyszła w formie kubka z logo firmy.',
    { also: ['bonus'] }
  ),
  noun(
    'bezrobocie',
    'безработица',
    'unemployment',
    'Na szczęście w naszym biurze *bezrobocie* nie grozi nikomu, kto umie naprawić drukarkę.'
  ),
  other(
    'doświadczony',
    'опытный',
    'experienced',
    '*Doświadczony* pracownik wie, że na zebraniu najlepiej siedzieć blisko drzwi.'
  ),
  other(
    'pracowity',
    'трудолюбивый',
    'hard-working',
    'Teodor jest tak *pracowity*, że na urlopie uporządkował pensjonat, w którym mieszkał.'
  ),
  verb(
    'zarządzać',
    'управлять, руководить',
    'to manage, to run',
    'Łatwiej *zarządzać* firmą niż trójką dzieci w sklepie z zabawkami.'
  ),
  verb(
    'zrezygnować',
    'отказаться (от чего-то)',
    'to give up, to quit',
    'Chciałem *zrezygnować* ze słodyczy, ale w biurze codziennie ktoś ma imieniny.',
    { like: ['poddać się'], pair: 'rezygnować' }
  ),
  verb(
    'organizować',
    'организовывать, устраивать',
    'to organise',
    'Łatwo *zorganizować* wyjazd integracyjny, trudniej znaleźć chętnych na bieg o szóstej rano.',
    { pair: 'zorganizować' }
  ),
  noun(
    'polecenie',
    'поручение, распоряжение',
    'an instruction',
    'Drukarka od rana nie wykonuje żadnego *polecenia*, tylko mruga.',
    { like: ['zadanie'] }
  ),
  other(
    'zdalny',
    'удалённый, дистанционный',
    'remote',
    'Na *zdalnym* zebraniu pięć minut omawiamy sprawy, a dwadzieścia pytamy, czy nas słychać.'
  ),
  noun(
    'pensja',
    'зарплата за месяц',
    'a salary',
    'Moja *pensja* przychodzi dziesiątego, a jedenastego zostaje po niej miłe wspomnienie.',
    { also: ['wynagrodzenie'], like: ['wypłata'] }
  ),
];

export const gaps: Record<string, Gap> = {
  'rozmowa kwalifikacyjna': [
    'Na ___ zapytali, gdzie się widzę za pięć lat. Powiedziałem, że na emeryturze.',
    'rozmowie kwalifikacyjnej | złotej rączce | ciszy nocnej',
  ],
  doświadczenie: [
    'Szukają kogoś, kto ma dwadzieścia lat i trzydzieści lat ___.',
    'doświadczenia | zaświadczenia | zwolnienia',
  ],
  zatrudnić: [
    'Kawiarnia chce ___ kelnera, który nie zjada ciastek. Szarlotka się nie zgłosiła.',
    'zatrudnić | odebrać | przymierzyć',
  ],
  szkolenie: [
    'Firma wysłała nas na dwudniowe ___ z obsługi nowej drukarki. Wygrała drukarka.',
    'szkolenie | zaświadczenie | lotnisko',
  ],
  obowiązek: [
    'Mój jedyny ___ w tym domu to karmienie kota. Kot twierdzi, że go zaniedbuję.',
    'obowiązek | paragon | peron',
  ],
  nadgodziny: [
    'Szef płaci podwójnie za ___, więc wracam do domu, kiedy dzieci już śpią.',
    'nadgodziny | słuchawki | kapcie',
  ],
  podwyżka: [
    'Pracuję tu od siedmiu lat za te same pieniądze. Czas poprosić szefa o ___!',
    'podwyżkę | przesiadkę | pamiątkę',
  ],
  współpracownik: [
    'Siedzę w biurze z pięcioma ___ i jedną drukarką. Najmilsza jest drukarka.',
    'współpracownikami | kwadransami | peronami',
  ],
  wypłata: [
    'Rano na moim koncie pojawiła się ___. Wieczorem zabrał ją czynsz.',
    'wypłata | mgła | kolejka',
  ],
  awans: [
    'Karolina dostała ___ na kierowniczkę działu. Pierwsza decyzja: żadnych zebrań przed dziesiątą.',
    'awans | kaszel | peron',
  ],
  przerwa: [
    'Zróbmy krótką ___, bo od pół godziny nikt mnie nie słucha, nawet ja.',
    'przerwę | przychodnię | piwnicę',
  ],
  umiejętność: [
    'Do CV wpisałam tylko jedną ___: umiem zakończyć rozmowę z ciocią w pięć minut.',
    'umiejętność | kolejkę | walizkę',
  ],
  zespół: [
    'W naszym ___ każdy ma swoją rolę: Teodor planuje, a reszta kiwa głową.',
    'zespole | bagażu | kaszlu',
  ],
  odpowiedzialny: [
    'Szukamy ___ osoby do opieki nad kotem. Kot osobiście sprawdzi referencje.',
    'odpowiedzialnej | nieczynnej | umeblowanej',
  ],
  zwolnić: [
    'Firma ___ pół działu, a potem dziwiła się, że nikt nie odbiera telefonu.',
    'zwolniła | zakręciła | przymierzyła',
  ],
  kierownik: [
    'O urlop musisz poprosić ___, bo tylko on może podpisać wniosek.',
    'kierownika | stażystę | listonosza',
  ],
  pracodawca: [
    'Masz umowę o pracę, więc składki do ZUS-u co miesiąc odprowadza za ciebie ___.',
    'pracodawca | lekarz | przewodnik',
  ],
  stanowisko: [
    'Szukamy kogoś na ___ recepcjonisty. Praca jest od marca, a na zgłoszenia czekamy do końca lutego.',
    'stanowisko | skrzyżowanie | zaświadczenie',
  ],
  zawód: [
    'Z ___ jestem fryzjerem, ale w weekendy gram na akordeonie na weselach.',
    'zawodu | podatku | paragonu',
  ],
  etat: [
    'W tej firmie mam tylko pół ___, więc pracuję cztery godziny dziennie.',
    'etatu | urlopu | podpisu',
  ],
  życiorys: [
    'Do ___ wpisz szkołę, kursy i poprzednie miejsca pracy, od najnowszego do najstarszego.',
    'życiorysu | paragonu | przepisu',
  ],
  rekrutacja: [
    'Firma prowadzi teraz ___ nowych kierowców, więc możesz wysłać swoje CV.',
    'rekrutację | reklamację | kolekcję',
  ],
  zastępstwo: [
    'Pani od polskiego jest na szkoleniu, więc dzisiaj mamy ___ z matematykiem.',
    'zastępstwo | zaproszenie | ubezpieczenie',
  ],
  zastąpić: [
    'Jutro nie mogę przyjść do pracy. Czy możesz mnie ___? Odwdzięczę się w przyszłym tygodniu.',
    'zastąpić | zatrudnić | przetłumaczyć',
  ],
  delegacja: [
    'Teodor wrócił z ___ w Gdańsku i oddał w księgowości bilety i rachunek za hotel.',
    'delegacji | emerytury | drzemki',
  ],
  współpraca: [
    'Dziękujemy państwu za trzy lata ___ i mamy nadzieję na kolejne wspólne projekty.',
    'współpracy | przerwy | kolejki',
  ],
  zadanie: [
    'Każdy w zespole dostał na ten tydzień jedno ___: ja mam przygotować raport.',
    'zadanie | śniadanie | ubezpieczenie',
  ],
  premia: [
    'Za dobre wyniki w grudniu każdy dostanie ___, czyli dodatkowe pieniądze do wypłaty.',
    'premię | karę | przerwę',
  ],
  bezrobocie: [
    'W regionie ___ wyraźnie spada, bo nowa fabryka daje pracę setkom ludzi.',
    'bezrobocie | zatrudnienie | ciśnienie',
  ],
  doświadczony: [
    'Nasz mechanik jest bardzo ___: naprawia samochody od trzydziestu lat.',
    'doświadczony | zazdrosny | nieśmiały',
  ],
  pracowity: [
    'Ona jest bardzo ___: przychodzi pierwsza, wychodzi ostatnia i nawet w przerwie coś robi.',
    'pracowita | leniwa | nieśmiała',
  ],
  zarządzać: [
    'Pani dyrektor ___ całym szpitalem, więc to ona decyduje o budżecie.',
    'zarządza | gardzi | macha',
  ],
  zrezygnować: [
    'Postanowiłam ___ z tej pracy, bo sam dojazd zajmuje mi trzy godziny dziennie.',
    'zrezygnować | skorzystać | wyschnąć',
  ],
  organizować: [
    'Co roku to Karolina ___ firmowy piknik: rezerwuje miejsce i zbiera pieniądze.',
    'organizuje | odwołuje | przesypia',
  ],
  polecenie: [
    'Nie robię tego dla przyjemności. Dostałem od szefa ___ i muszę je wykonać do piątku.',
    'polecenie | zaproszenie | zwolnienie',
  ],
  zdalny: [
    'W piątki mamy pracę ___, więc w ogóle nie muszę wychodzić z domu.',
    'zdalną | sezonową | nocną',
  ],
  pensja: [
    'Pod koniec miesiąca dostaję na konto ___ i od razu płacę czynsz.',
    'pensję | umowę | notatkę',
  ],
};

export const signs: Record<string, Sign> = {
  'rozmowa kwalifikacyjna': 'chatbubbles',
  doświadczenie: 'ribbon',
  zatrudnić: 'person-add',
  szkolenie: 'school',
  obowiązek: 'checkbox',
  nadgodziny: 'hourglass',
  podwyżka: 'trending-up',
  współpracownik: 'people',
  wypłata: 'mail-open',
  awans: 'podium',
  przerwa: 'pause',
  umiejętność: 'build',
  zespół: 'extension-puzzle',
  odpowiedzialny: 'briefcase',
  zwolnić: 'person-remove',
  kierownik: 'mdi:account-supervisor',
  pracodawca: 'mdi:briefcase-account',
  stanowisko: 'mdi:chair-rolling',
  zawód: 'mdi:account-wrench',
  etat: 'mdi:badge-account',
  życiorys: 'mdi:account-file-text',
  rekrutacja: 'mdi:human-queue',
  zastępstwo: 'mdi:swap-horizontal',
  zastąpić: 'mdi:find-replace',
  delegacja: 'mdi:bag-carry-on',
  współpraca: 'fa:people-carry-box',
  zadanie: 'mdi:clipboard-list',
  premia: 'mdi:hand-coin',
  bezrobocie: 'mdi:briefcase-clock',
  doświadczony: 'mdi:certificate',
  pracowity: 'mdi:account-hard-hat',
  zarządzać: 'mdi:strategy',
  zrezygnować: 'mdi:logout',
  organizować: 'mdi:clipboard-flow',
  polecenie: 'mdi:console',
  zdalny: 'mdi:remote',
  pensja: 'mdi:wallet',
};
