import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'urząd',
    'учреждение, ведомство',
    'a public office',
    'W *urzędzie* są cztery okienka i jedna pani.'
  ),
  noun(
    'wniosek',
    'заявление',
    'an application',
    'Do *wniosku* trzeba dołączyć dwa zdjęcia i dużo cierpliwości.'
  ),
  verb(
    'wypełnić',
    'заполнить',
    'to fill in',
    'Proszę *wypełnić* ten formularz jeszcze raz, tym razem po polsku.',
    { pair: 'wypełniać' }
  ),
  verb(
    'złożyć',
    'подать документы',
    'to submit',
    'Dokumenty *złożyłem* w maju, a w czerwcu cały urząd się przeprowadził.',
    { pair: 'składać' }
  ),
  noun(
    'zaświadczenie',
    'справка',
    'a certificate',
    'Potrzebuję *zaświadczenia*, że nie potrzebuję zaświadczenia.'
  ),
  noun('opłata', 'плата, сбор', 'a fee', 'Czy za to czekanie jest jakaś dodatkowa *opłata*?', {
    like: ['czynsz', 'kaucja'],
  }),
  verb(
    'odebrać',
    'забрать, получить',
    'to collect, to pick up',
    'Dowód można *odebrać* od poniedziałku. Ten smutny pan na zdjęciu to ja.',
    { pair: 'odbierać' }
  ),
  verb(
    'załatwić',
    'уладить, оформить',
    'to get something sorted out',
    'Chciałam *załatwić* wszystko w jeden dzień. Dziś mija trzeci tydzień.',
    { pair: 'załatwiać' }
  ),
  noun(
    'karta pobytu',
    'вид на жительство',
    'a residence card',
    'Czekałam na *kartę pobytu* tak długo, że na zdjęciu mam jeszcze grzywkę.'
  ),
  noun(
    'dowód osobisty',
    'удостоверение личности',
    'an ID card',
    'Na zdjęciu do *dowodu osobistego* nie wolno się uśmiechać. Pan Rudek nie miał z tym problemu.',
    { also: ['dowód'] }
  ),
  noun(
    'podpis',
    'подпись',
    'a signature',
    'To nie pająk, tylko *podpis* dyrektora. Proszę go nie zdmuchiwać.'
  ),
  noun(
    'załącznik',
    'вложение, приложение к документу',
    'an attachment',
    'Napisałam „w *załączniku* przesyłam umowę” i oczywiście niczego nie dołączyłam.'
  ),
  noun(
    'pieczątka',
    'печать, штамп',
    'a rubber stamp',
    'Bez *pieczątki* to nie jest dokument, tylko kartka z marzeniami.',
    { also: ['pieczęć', 'stempel'] }
  ),
  verb('przedłużyć', 'продлить', 'to extend', 'Czy można *przedłużyć* urlop aż do emerytury?', {
    pair: 'przedłużać',
  }),
  noun(
    'formularz',
    'бланк, форма',
    'a form',
    'Ten *formularz* pyta o wszystko oprócz tego, po co przyszedłem.',
    { like: ['wniosek'] }
  ),
  noun(
    'obywatelstwo',
    'гражданство',
    'citizenship',
    'Do wniosku o *obywatelstwo* dołączyłam certyfikat z polskiego i na wszelki wypadek zdjęcie pierogów.'
  ),
  noun(
    'urzędnik',
    'чиновник, служащий учреждения',
    'an official',
    '*Urzędnik* przyjął mój wniosek z uśmiechem. Trochę mnie to zaniepokoiło.'
  ),
  noun(
    'decyzja',
    'решение (принятое, официальное)',
    'a decision',
    '*Decyzja* przyszła pocztą. Profesor od tygodnia boi się otworzyć kopertę.',
    { like: ['rozwiązanie'] }
  ),
  noun('zgoda', 'согласие', 'consent', 'Mam *zgodę* właściciela na psa. O trzech nie wspominałam.'),
  noun(
    'zezwolenie',
    'официальное разрешение',
    'a permit',
    'Mamy *zezwolenie* na remont dachu. Brakuje tylko słonecznego dnia.'
  ),
  noun(
    'meldunek',
    'регистрация по месту жительства',
    'a residence registration',
    'Żeby załatwić *meldunek*, wziąłem umowę, dowód i kanapki na drogę.'
  ),
  noun(
    'akt urodzenia',
    'свидетельство о рождении',
    'a birth certificate',
    'W *akcie urodzenia* mam imię, którego nikt w rodzinie nie używa.'
  ),
  noun(
    'tożsamość',
    'личность (кто ты по документам)',
    'an identity',
    'Żeby potwierdzić *tożsamość*, musiałem pokazać twarz, dowód i cierpliwość.'
  ),
  noun(
    'cudzoziemiec',
    'иностранец',
    'a foreigner',
    '*Cudzoziemiec* z naszego piętra mówi „dzień dobry” lepiej niż pan Rudek.',
    { also: ['obcokrajowiec'] }
  ),
  noun(
    'pełnomocnictwo',
    'доверенность',
    'a power of attorney',
    'Dałam bratu *pełnomocnictwo*, a on od razu poczuł się prezesem.'
  ),
  verb(
    'potwierdzić',
    'подтвердить',
    'to confirm',
    'System poprosił, żebym *potwierdził*, że nie jestem robotem. Przed kawą to trudne.',
    { pair: 'potwierdzać' }
  ),
  noun(
    'koperta',
    'конверт',
    'an envelope',
    'W *kopercie* był rachunek. Miałam nadzieję na list miłosny.'
  ),
  noun(
    'list polecony',
    'заказное письмо',
    'a registered letter',
    'Na *list polecony* czekałam cały dzień. Listonosz przyszedł, gdy wynosiłam śmieci.'
  ),
  noun(
    'awizo',
    'почтовое извещение',
    'a delivery notice slip',
    '*Awizo* w skrzynce, a ja cały dzień w domu. Magia.'
  ),
  noun(
    'numerek',
    'талончик с номером (в очереди)',
    'a queue ticket',
    'Mój *numerek* to sto dwanaście. Na tablicy świeci się szóstka.'
  ),
  verb(
    'odrzucić',
    'отклонить, отвергнуть',
    'to reject',
    'Komisja *odrzuciła* mój projekt ławki, bo był za wygodny.',
    { pair: 'odrzucać' }
  ),
  verb(
    'wymagać',
    'требовать (нуждаться в чём-то)',
    'to require',
    'Ta roślina *wymaga* tylko światła, wody i codziennych komplementów.'
  ),
  other(
    'niezbędny',
    'необходимый, без него никак',
    'essential',
    'Do urzędu zabrałam rzeczy *niezbędne*: dokumenty, długopis i termos.'
  ),
  noun(
    'pobyt',
    'пребывание',
    'a stay',
    'Mój *pobyt* w urzędzie trwał krócej niż szukanie miejsca do parkowania.'
  ),
  noun(
    'odwołanie',
    'апелляция, обжалование решения',
    'an appeal',
    'Moje *odwołanie* ma trzy strony, z czego dwie to czyste emocje.'
  ),
  other(
    'nieważny',
    'недействительный; неважный',
    'invalid; unimportant',
    'Mój bilet jest *nieważny*, a pan konduktor ma bardzo dobry wzrok.'
  ),
  noun(
    'rejestracja',
    'регистратура; номер машины',
    'a registration desk; a number plate',
    'Dzwonię do *rejestracji* od ósmej. Jestem dwudziesty trzeci i znam już całą melodię.',
    { also: ['tablica rejestracyjna'], like: ['recepcja', 'odprawa', 'meldunek', 'zameldowanie'] }
  ),
  noun(
    'zameldowanie',
    'прописка; заселение в отель',
    'address registration; a hotel check-in',
    '*Zameldowanie* trwało pięć minut, a szukanie właściwego pokoju w urzędzie godzinę.',
    { also: ['meldunek'], like: ['meldunek', 'rejestracja', 'pobyt'] }
  ),
  noun(
    'przesyłka',
    'почтовое отправление, посылка',
    'a parcel, an item of mail',
    'Twoja *przesyłka* jest już w drodze, pisze sklep. Od wtorku stoi w tym samym mieście.',
    { like: ['paczka', 'list'] }
  ),
  noun(
    'kurier',
    'курьер',
    'a courier',
    '*Kurier* pyta, czy odbiorę paczkę za sąsiadkę. Mam ich już siedem, niedługo otwieram pocztę.',
    { like: ['dostawca', 'listonosz'] }
  ),
  noun(
    'paczkomat',
    'постамат, автомат для посылок',
    'a parcel locker',
    '*Paczkomat* stoi pod samym domem, a ja i tak ubieram się do niego jak na randkę.',
    { also: ['automat paczkowy'] }
  ),
  noun(
    'kalendarz',
    'календарь, ежедневник',
    'a calendar, a diary for appointments',
    'W *kalendarzu* mam dziś jedno słowo: „pamiętać”. Nie zapisałam tylko, o czym.'
  ),
];

export const gaps: Record<string, Gap> = {
  urząd: [
    'Nowy dowód wyrabia się w ___ miasta, w pokoju, którego nikt nie może znaleźć.',
    'urzędzie | bagażu | noclegu',
  ],
  wniosek: [
    'Złożyłam ___ o paszport. Na zdjęciu wyglądam, jakbym już uciekała.',
    'wniosek | bagaż | paragon',
  ],
  wypełnić: [
    'Proszę ___ wszystkie rubryki, także tę z imieniem dziadka sąsiada.',
    'wypełnić | wyzdrowieć | zwiedzić',
  ],
  złożyć: [
    'Podanie trzeba ___ do piątku, a jest czwartek, dwudziesta trzecia.',
    'złożyć | przymierzyć | zatrudnić',
  ],
  zaświadczenie: [
    'Bank chce ode mnie ___ o zarobkach. Wysłałem im smutne zdjęcie portfela.',
    'zaświadczenie | skierowanie | lotnisko',
  ],
  opłata: [
    '___ za paszport wynosi sto czterdzieści złotych. Uśmiech pani w okienku jest gratis.',
    'Opłata | Wycieczka | Recepta',
  ],
  odebrać: ['Paczkę może pan ___ w kiosku do dwudziestej.', 'odebrać | wyzdrowieć | zatrudnić'],
  załatwić: [
    'Nie martw się biletami, ja wszystko ___. Znam bileterkę.',
    'załatwię | przymierzę | wyzdrowieję',
  ],
  'karta pobytu': [
    'Dostałam w urzędzie ___, więc mogę tu legalnie mieszkać i legalnie narzekać na pogodę.',
    'kartę pobytu | klatkę schodową | ciszę nocną',
  ],
  'dowód osobisty': [
    'Kasjerka nie wierzy, że jestem dorosły, i prosi o ___ osobisty. Mam czterdzieści lat. Kocham ten sklep.',
    'dowód | parasol | garnek',
  ],
  podpis: [
    'Umowa bez ___ jest nieważna, więc proszę mi oddać ten długopis.',
    'podpisu | kataru | upału',
  ],
  załącznik: [
    'Faktura jest w ___ do tego maila. Proszę usiąść, zanim pani ją otworzy.',
    'załączniku | plecaku | garnku',
  ],
  pieczątka: [
    'Pani w okienku przybiła ___ tak mocno, że obudziła ochroniarza.',
    'pieczątkę | przesiadkę | gorączkę',
  ],
  przedłużyć: [
    'Umowa kończyła się w czerwcu, ale właścicielka ___ ją o rok. Bardzo lubi nasz sernik.',
    'przedłużyła | usmażyła | podlała',
  ],
  formularz: [
    'Proszę wypełnić ___ drukowanymi literami. Kwiatków na marginesie nie trzeba rysować.',
    'formularz | parasol | kaloryfer',
  ],
  obywatelstwo: [
    'Mam podwójne ___, czyli dwa paszporty i dwa razy więcej urzędów.',
    'obywatelstwo | lotnisko | jezioro',
  ],
  urzędnik: [
    '___ w okienku numer trzy sprawdził mój wniosek i powiedział, że brakuje jednej kartki.',
    'Urzędnik | Kierowca | Fryzjer',
  ],
  decyzja: [
    'Urząd ma już mój wniosek, a ja codziennie zaglądam do skrzynki i czekam na ___.',
    'decyzję | przesiadkę | drukarkę',
  ],
  zgoda: [
    'Niepełnoletni uczeń nie pojedzie na tę wycieczkę bez pisemnej ___ rodziców.',
    'zgody | wymowy | skargi',
  ],
  zezwolenie: [
    'Chcemy wyciąć stare drzewo przed domem, więc sprawdzamy, czy potrzebne jest ___.',
    'zezwolenie | skierowanie | zwolnienie',
  ],
  meldunek: ['Mam nowy adres, więc idę do urzędu załatwić ___.', 'meldunek | paragon | kredyt'],
  'akt urodzenia': [
    'Gdzie i kiedy przyszło na świat to dziecko i jak mają na imię rodzice? Wszystko jest w ___.',
    'akcie urodzenia | paragonie | grafiku',
  ],
  tożsamość: [
    'Na poczcie pani poprosiła o dowód, żeby sprawdzić moją ___.',
    'tożsamość | wymowę | gwarancję',
  ],
  cudzoziemiec: [
    'Nie mam polskiego obywatelstwa, więc w urzędzie jestem ___.',
    'cudzoziemcem | urzędnikiem | lokatorem',
  ],
  pełnomocnictwo: [
    'Nie mogę sama iść do urzędu, więc brat załatwi to za mnie. Musi mieć ode mnie ___.',
    'pełnomocnictwo | zaproszenie | zwolnienie',
  ],
  potwierdzić: [
    'Na pewno przyjdę, więc dzwonię, żeby ___ jutrzejszą wizytę.',
    'potwierdzić | odwołać | przegapić',
  ],
  koperta: [
    'Włóż list do ___, zaklej ją i przyklej w rogu znaczek.',
    'koperty | szuflady | kieszeni',
  ],
  'list polecony': [
    'Ważne pismo wyślij ___, bo wtedy dostaniesz potwierdzenie nadania i numer przesyłki.',
    'listem poleconym | zwykłym listem | krótkim SMS-em',
  ],
  awizo: [
    'Listonosz nikogo nie zastał, więc zostawił w skrzynce ___. Paczkę odbiorę na poczcie.',
    'awizo | ciasto | wypowiedzenie',
  ],
  numerek: [
    'W urzędzie najpierw weź z automatu ___, a potem czekaj, aż pojawi się na tablicy.',
    'numerek | napój | koszyk',
  ],
  odrzucić: [
    'Mój pomysł był za drogi, więc szefowa od razu go ___.',
    'odrzuciła | przyjęła | pochwaliła',
  ],
  wymagać: ['Ten formularz ___ dwóch podpisów, więc mój nie wystarczy.', 'wymaga | unika | żałuje'],
  niezbędny: [
    'Paszport jest w tej podróży ___. Bez niego nie wpuszczą cię do samolotu.',
    'niezbędny | niepotrzebny | nieobowiązkowy',
  ],
  pobyt: ['Podczas ___ w Gdańsku codziennie chodziłam nad morze.', 'pobytu | koncertu | przepisu'],
  odwołanie: [
    'Nie zgadzam się z tą decyzją, więc napiszę od niej ___.',
    'odwołanie | zaproszenie | streszczenie',
  ],
  nieważny: [
    'Data w paszporcie minęła w zeszłym roku, więc dokument jest już ___.',
    'nieważny | niezbędny | świeży',
  ],
  rejestracja: [
    'Zanim usiądziesz pod gabinetem lekarza, podejdź do ___ i podaj swój PESEL.',
    'rejestracji | karetki | windy',
  ],
  zameldowanie: [
    'Urząd wpisał już mój nowy adres, więc mam ___ na pobyt stały.',
    'zameldowanie | zaproszenie | ubezpieczenie',
  ],
  przesyłka: [
    'Kod przyszedł SMS-em, więc po pracy odbiorę ___ z paczkomatu. Mam na to dwa dni.',
    'przesyłkę | wypłatę | receptę',
  ],
  kurier: [
    'Nie jedziemy do sklepu po telewizor, w środę przywiezie go ___.',
    'kurier | hydraulik | kasjer',
  ],
  paczkomat: [
    'Paczka jest już w ___ przy sklepie. Wpisz kod z SMS-a i skrytka sama się otworzy.',
    'paczkomacie | biletomacie | bankomacie',
  ],
  kalendarz: [
    'Zaraz sprawdzę w ___, jaki dzień tygodnia wypada trzeciego maja.',
    'kalendarzu | słowniku | portfelu',
  ],
};

export const signs: Record<string, Sign> = {
  urząd: 'library',
  wniosek: 'document-text',
  wypełnić: 'create',
  złożyć: 'folder-open',
  zaświadczenie: 'clipboard',
  opłata: 'cash',
  odebrać: 'cube',
  załatwić: 'checkmark-done',
  'karta pobytu': 'earth',
  'dowód osobisty': 'id-card',
  podpis: 'pencil',
  załącznik: 'attach',
  pieczątka: 'mdi:stamper',
  przedłużyć: 'refresh',
  formularz: 'list',
  obywatelstwo: 'flag',
  urzędnik: 'mdi:account-tie',
  decyzja: 'mdi:directions-fork',
  zgoda: 'mdi:handshake',
  zezwolenie: 'mdi:license',
  meldunek: 'mdi:home-group',
  'akt urodzenia': 'mdi:baby-face',
  tożsamość: 'mdi:id-card',
  cudzoziemiec: 'mdi:passport',
  pełnomocnictwo: 'mdi:account-arrow-right',
  potwierdzić: 'mdi:check-underline-circle',
  koperta: 'mdi:email',
  'list polecony': 'mdi:email-fast',
  awizo: 'mdi:tray-full',
  numerek: 'mdi:ticket-account',
  odrzucić: 'mdi:file-cancel',
  wymagać: 'mdi:asterisk',
  niezbędny: 'mdi:diving-scuba-tank',
  pobyt: 'mdi:bed-king',
  odwołanie: 'mdi:file-undo',
  nieważny: 'mdi:file-remove',
  rejestracja: 'mdi:clipboard-text-search',
  zameldowanie: 'mdi:home-map-marker',
  przesyłka: 'fa:box',
  kurier: 'fa:truck-fast',
  paczkomat: 'mdi:locker-multiple',
  kalendarz: 'fa:calendar-days',
};
