import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'nadać paczkę',
    'отправить посылку',
    'to send a parcel',
    'Chcę *nadać paczkę* do Gdańska, ale kot właśnie zamieszkał w kartonie.',
    {
      pair: 'nadawać paczkę',
      also: ['wysłać paczkę', 'nadać przesyłkę', 'wysłać przesyłkę'],
      like: ['nadać', 'wysłać'],
    }
  ),
  noun(
    'kod odbioru',
    'код для получения посылки',
    'a collection code',
    'Mam *kod odbioru*, ale stoję przy złym paczkomacie.',
    { also: ['kod do odbioru', 'kod odbioru paczki'], like: ['kod'] }
  ),
  other(
    'czy mogę to wysłać poleconym',
    'можно это отправить заказным письмом?',
    'can I send this by registered post?',
    '*Czy mogę to wysłać poleconym*? W środku są ważne dokumenty.',
    {
      also: [
        'czy mogę to wysłać listem poleconym',
        'mogę to wysłać poleconym',
        'czy można to wysłać poleconym',
        'czy mogę to nadać poleconym',
      ],
    }
  ),
  noun(
    'potwierdzenie nadania',
    'квитанция об отправке',
    'proof of posting',
    'Znalazłam *potwierdzenie nadania* w pralce. Datę jeszcze widać.',
    { also: ['dowód nadania', 'potwierdzenie wysyłki'] }
  ),
  noun(
    'potwierdzenie odbioru',
    'уведомление о вручении',
    'confirmation of receipt',
    'Na *potwierdzeniu odbioru* poznałem podpis taty. Trzy kreski i kropka.',
    { also: ['zwrotne potwierdzenie odbioru', 'potwierdzenie doręczenia'] }
  ),
  other(
    'za pobraniem',
    'наложенным платежом, с оплатой при получении',
    'cash on delivery',
    'Zamówiłem buty *za pobraniem*. Kurier ma już pieniądze, a ja dwa lewe buty.',
    { also: ['z płatnością przy odbiorze', 'płatność przy odbiorze'] }
  ),
  noun(
    'kod pocztowy',
    'почтовый индекс',
    'a postcode',
    'Pamiętam *kod pocztowy* starego mieszkania lepiej niż nowego.',
    { like: ['kod'] }
  ),
  noun(
    'etykieta',
    'этикетка для отправки посылки',
    'a shipping label',
    'Na *etykiecie* wszystko się zgadza, tylko prezent dla mamy wysłałam do siebie.',
    { also: ['etykieta nadawcza', 'etykieta wysyłkowa', 'etykieta przewozowa'] }
  ),
  noun(
    'numer przesyłki',
    'номер отправления для отслеживания',
    'a tracking number',
    'Wpisuję *numer przesyłki* co pięć minut. Od tego paczka nie jedzie szybciej.',
    {
      also: ['numer nadania', 'numer do śledzenia', 'numer śledzenia', 'numer paczki'],
      like: ['numer'],
    }
  ),
  noun(
    'skrytka',
    'ячейка в постамате',
    'a compartment in a parcel locker',
    'Otworzyła się najwyższa *skrytka*. Dobrze, że mam wysokiego brata.',
    { also: ['skrytka w paczkomacie'] }
  ),
  verb(
    'odebrać paczkę z paczkomatu',
    'забрать посылку из постамата',
    'to collect a parcel from a locker',
    'Poszedłem *odebrać paczkę z paczkomatu* w kapciach. Spotkałem całą klasę.',
    {
      pair: 'odbierać paczkę z paczkomatu',
      also: [
        'odebrać przesyłkę z paczkomatu',
        'wyjąć paczkę z paczkomatu',
        'odebrać paczkę z automatu paczkowego',
      ],
      like: ['odebrać'],
    }
  ),
  noun(
    'punkt odbioru',
    'пункт выдачи заказов',
    'a collection point',
    'Mój *punkt odbioru* jest w piekarni. Do każdej paczki kupuję drożdżówkę.',
    {
      also: ['punkt odbioru paczek', 'punkt odbioru przesyłek', 'punkt odbioru zamówień'],
      like: ['punkt'],
    }
  ),
  noun(
    'gabaryt',
    'габарит, размер посылки',
    'a parcel size category',
    'Dla kota liczy się *gabaryt* kartonu. Zawartość mogę sobie zabrać.',
    { also: ['gabaryt paczki', 'rozmiar paczki', 'wymiary paczki'], like: ['rozmiar', 'wielkość'] }
  ),
  noun(
    'znaczek',
    'почтовая марка',
    'a postage stamp',
    'Babcia wybrała *znaczek* z żubrem. Teraz szkoda jej wysłać kartkę.',
    { also: ['znaczek pocztowy'] }
  ),
  other(
    'skrytka się nie otwiera',
    'ячейка не открывается',
    'the locker door won’t open',
    '*Skrytka się nie otwiera*. Może też czeka na słowo „proszę”?',
    { also: ['skrytka nie otwiera się', 'nie otwiera się skrytka', 'nie mogę otworzyć skrytki'] }
  ),
  other(
    'do kiedy mogę odebrać paczkę',
    'до какого числа можно забрать посылку?',
    'how long do I have to collect the parcel?',
    '*Do kiedy mogę odebrać paczkę*? Z urlopu wracam dopiero w piątek.',
    {
      also: [
        'do kiedy można odebrać paczkę',
        'do kiedy mogę odebrać przesyłkę',
        'ile mam czasu na odbiór paczki',
      ],
    }
  ),
  other(
    'proszę zostawić paczkę u sąsiada',
    'оставьте, пожалуйста, посылку у соседа',
    'please leave the parcel with my neighbour',
    '*Proszę zostawić paczkę u sąsiada*. Tylko proszę mu nie mówić, że to kolejny ekspres do kawy.',
    {
      also: [
        'proszę zostawić przesyłkę u sąsiada',
        'proszę zostawić paczkę u mojego sąsiada',
        'proszę zostawić paczkę u sąsiadki',
      ],
    }
  ),
  verb(
    'przekierować przesyłkę',
    'перенаправить отправление',
    'to redirect a parcel',
    'Czy mogę *przekierować przesyłkę* do punktu bliżej pracy?',
    { pair: 'przekierowywać przesyłkę', also: ['przekierować paczkę', 'zmienić adres dostawy'] }
  ),
  noun(
    'zwrot do nadawcy',
    'возврат отправителю',
    'return to sender',
    'Wysłałem cioci sweter. Dziś widzę w aplikacji „*zwrot do nadawcy*”. Oby był w moim rozmiarze.',
    { like: ['zwrot'] }
  ),
  verb(
    'doręczyć',
    'вручить, доставить адресату',
    'to deliver to the addressee',
    'Kurier próbował *doręczyć* mi paczkę, kiedy byłem w drodze po inną.',
    { pair: 'doręczać', also: ['dostarczyć', 'wręczyć'], like: ['dostarczyć', 'wręczyć'] }
  ),
];

export const gaps: Record<string, Gap> = {
  'nadać paczkę': [
    'Mama mieszka daleko. Chcę ___, żeby prezent dotarł do niej przed urodzinami.',
    'nadać paczkę | odebrać paczkę | otworzyć paczkę',
  ],
  'kod odbioru': [
    'Paczka jest już w skrytce. Żeby otworzyć drzwiczki, wpisuję ___ z wiadomości od kuriera.',
    'kod odbioru | kod pocztowy | numer domu',
  ],
  'czy mogę to wysłać poleconym': [
    'Potrzebuję potwierdzenia nadania. Czy mogę to wysłać listem ___?',
    'poleconym | zwykłym | otwartym',
  ],
  'potwierdzenie nadania': [
    'Ten kwit pokazuje, że list został wysłany. Nie mówi, czy ktoś go odebrał. To ___.',
    'potwierdzenie nadania | potwierdzenie odbioru | wezwanie do zapłaty',
  ],
  'potwierdzenie odbioru': [
    'Skąd wiem, że adresat dostał pismo? Mam ___ z jego podpisem.',
    'potwierdzenie odbioru | potwierdzenie nadania | potwierdzenie zapłaty',
  ],
  'za pobraniem': [
    'Za towar płacę dopiero kurierowi przy drzwiach. Zamówiłam go ___.',
    'za pobraniem | z przedpłatą | na kredyt',
  ],
  'kod pocztowy': [
    'W polskim adresie przed nazwą miasta widzę dwie cyfry, kreskę i trzy cyfry. To ___.',
    'kod pocztowy | kod odbioru | numer mieszkania',
  ],
  etykieta: [
    'Co to za naklejka z adresem i kodem kreskowym na kartonie? To ___ wysyłkowa.',
    'etykieta | koperta | skrytka',
  ],
  'numer przesyłki': [
    'Chcę sprawdzić, gdzie jest paczka. W polu „Śledzenie” na stronie kuriera wpisuję ___.',
    'numer przesyłki | rozmiar paczki | numer mieszkania',
  ],
  skrytka: [
    'Paczkomat ma wiele małych drzwiczek. Za każdymi z nich jest osobna ___ na paczkę.',
    'skrytka | winda | klatka',
  ],
  'odebrać paczkę z paczkomatu': [
    'Mam już kod do skrytki w automacie pod domem. Mogę wreszcie ___.',
    'odebrać paczkę z paczkomatu | odebrać list z poczty | odebrać zakupy z kasy',
  ],
  'punkt odbioru': [
    'Kwiaciarnia wydaje też zamówienia z internetu. Na mapie firmy kurierskiej to ___.',
    'punkt odbioru | punkt ksero | punkt napraw',
  ],
  gabaryt: [
    'Karton jest lekki, ale nie mieści się w skrytce. Ma za duży ___.',
    'gabaryt | numer | nadruk',
  ],
  znaczek: [
    'W prawym górnym rogu widokówki naklejam ___, żeby opłacić wysyłkę.',
    'znaczek | bilet | paragon',
  ],
  'skrytka się nie otwiera': [
    'Kod przyjęty, a drzwiczki ani drgną. Dzwonię na infolinię i mówię „___”.',
    'Skrytka się nie otwiera | Skrytka się nie zamyka | Skrytka jest za duża',
  ],
  'do kiedy mogę odebrać paczkę': [
    'Znam adres punktu, ale nie wiem, ile mam czasu. Pytam „___?”',
    'Do kiedy mogę odebrać paczkę | Gdzie mogę odebrać paczkę | Ile waży ta paczka',
  ],
  'proszę zostawić paczkę u sąsiada': [
    'Pan z mieszkania obok zgodził się przyjąć moją paczkę. Co mówię kurierowi? „___”.',
    'Proszę zostawić paczkę u sąsiada | Proszę zostawić paczkę przy bramie | Proszę zostawić paczkę w windzie',
  ],
  'przekierować przesyłkę': [
    'Paczka już jedzie, ale na stary adres. Żeby trafiła pod nowy, chcę ___.',
    'przekierować przesyłkę | anulować przesyłkę | zważyć przesyłkę',
  ],
  'zwrot do nadawcy': [
    'Wysłałam list, ale nikt go nie odebrał. Wraca teraz do mnie. To ___.',
    'zwrot do nadawcy | odbiór w punkcie | próba doręczenia',
  ],
  doręczyć: [
    'Nazwisko na kopercie jest nieczytelne. Listonosz nie wie, komu ma ___ list.',
    'doręczyć | przeczytać | streścić',
  ],
};

export const signs: Record<string, Sign> = {
  etykieta: 'pricetag',
  skrytka: 'lock-closed',
  gabaryt: 'expand',
  znaczek: 'mail',
  doręczyć: 'send-outline',
};
