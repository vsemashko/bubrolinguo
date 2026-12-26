import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'otworzyć konto',
    'открыть счёт в банке',
    'to open a bank account',
    'Dzień dobry, chciałabym *otworzyć konto* w państwa banku.',
    {
      pair: 'otwierać konto',
      also: [
        'założyć konto',
        'otworzyć rachunek',
        'założyć konto w banku',
        'otworzyć konto w banku',
        'otworzyć konto bankowe',
      ],
      like: ['konto', 'konto osobiste'],
    }
  ),
  noun(
    'numer konta',
    'номер банковского счёта',
    'an account number',
    'Pomyliłem *numer konta* z numerem telefonu. Dziwiło mnie, że ma tyle cyfr.',
    {
      also: ['numer rachunku', 'numer rachunku bankowego', 'numer konta bankowego'],
      like: ['konto'],
    }
  ),
  verb(
    'zrobić przelew',
    'сделать банковский перевод',
    'to make a bank transfer',
    'Miałam *zrobić przelew* za wycieczkę. Pamiętałam o wszystkim oprócz kwoty.',
    {
      pair: 'robić przelew',
      also: [
        'wykonać przelew',
        'wysłać przelew',
        'zlecić przelew',
        'dokonać przelewu',
        'przelać pieniądze',
      ],
      like: ['przelać', 'przelew', 'przelew na telefon'],
    }
  ),
  noun(
    'tytuł przelewu',
    'назначение платежа',
    'a payment reference',
    'W *tytule przelewu* brat napisał „Za ostatni kawałek pizzy”.',
    { also: ['tytuł płatności', 'opis przelewu'] }
  ),
  other(
    'przelew nie doszedł',
    'перевод не пришёл',
    'the transfer hasn’t come through',
    '– *Przelew nie doszedł*. – A ja właśnie dostałem potwierdzenie z banku.',
    {
      also: [
        'przelew nie dotarł',
        'przelew jeszcze nie doszedł',
        'przelew jeszcze nie dotarł',
        'przelew nie przyszedł',
        'przelew nie wpłynął',
        'nie doszedł przelew',
      ],
    }
  ),
  verb(
    'sprawdzić status przelewu',
    'проверить статус перевода',
    'to check the status of a transfer',
    'Czy może pani *sprawdzić status przelewu* z wczoraj? W aplikacji go nie widzę.',
    {
      pair: 'sprawdzać status przelewu',
      also: ['sprawdzić stan przelewu', 'sprawdzić przelew', 'sprawdzić status płatności'],
    }
  ),
  noun(
    'saldo',
    'остаток на счёте, баланс',
    'an account balance',
    'Po weekendzie w górach boję się sprawdzić *saldo*. Za to mam piękne zdjęcia.',
    { also: ['saldo konta', 'stan konta', 'saldo rachunku'], like: ['konto', 'kwota'] }
  ),
  other(
    'nie mogę się zalogować',
    'не могу войти в аккаунт',
    'I can’t log in',
    'Od rana *nie mogę się zalogować* do banku. Zmieniłam przecież tylko telefon.',
    {
      also: [
        'nie mogę zalogować się',
        'nie udaje mi się zalogować',
        'nie mogę się zalogować na konto',
        'nie mogę się zalogować do konta',
      ],
    }
  ),
  verb(
    'wylogować się',
    'выйти из аккаунта',
    'to log out',
    'Zanim oddam siostrze tablet, chcę *wylogować się* z banku.',
    { pair: 'wylogowywać się', also: ['wylogować się z konta', 'wyjść z konta', 'zakończyć sesję'] }
  ),
  noun(
    'infolinia',
    'телефонная линия поддержки',
    'a customer helpline',
    'Dzwonię na *infolinię* banku tak często, że już umiem zagrać ich melodię na gitarze.',
    { also: ['infolinia bankowa', 'telefoniczna obsługa klienta'] }
  ),
  noun(
    'konto osobiste',
    'личный банковский счёт',
    'a personal bank account',
    'Mam tu *konto osobiste*, a teraz pytam o rachunek dla firmy.',
    { also: ['rachunek osobisty', 'konto prywatne'], like: ['konto', 'otworzyć konto'] }
  ),
  noun(
    'wpłatomat',
    'банкомат для внесения наличных',
    'a cash deposit machine',
    'Cały plac obszedłem w poszukiwaniu *wpłatomatu*. Był za moimi plecami.',
    { also: ['bankomat z funkcją wpłaty'], like: ['bankomat', 'wpłacić'] }
  ),
  noun(
    'prowizja',
    'комиссия за операцию',
    'a transaction fee',
    '– Ile wynosi *prowizja* za ten przelew? – Już sprawdzam w tabeli opłat.',
    {
      also: ['opłata za transakcję', 'prowizja bankowa'],
      like: ['opłata', 'koszt', 'czy to jest płatne'],
    }
  ),
  other(
    'czy to jest płatne',
    'за это нужно платить?',
    'is there a charge for this?',
    '– Mogę wysłać wyciąg pocztą. – A *czy to jest płatne*?',
    {
      also: [
        'czy to płatne',
        'czy za to się płaci',
        'czy trzeba za to płacić',
        'czy muszę za to zapłacić',
        'czy trzeba za to zapłacić',
        'czy jest za to opłata',
      ],
      like: ['prowizja'],
    }
  ),
  noun(
    'potwierdzenie przelewu',
    'подтверждение банковского перевода',
    'proof of a bank transfer',
    'Wysłałam *potwierdzenie przelewu* w drugim mailu. W pierwszym zapomniałam o załączniku.',
    {
      also: [
        'potwierdzenie wykonania przelewu',
        'potwierdzenie dokonania przelewu',
        'potwierdzenie płatności',
      ],
      like: ['potwierdzenie'],
    }
  ),
  noun(
    'wyciąg z konta',
    'выписка по счёту',
    'a bank statement',
    'Na *wyciągu z konta* widać, że przez cały lipiec jadłem lody w tej samej kawiarni.',
    {
      also: [
        'wyciąg bankowy',
        'wyciąg z rachunku',
        'wyciąg z rachunku bankowego',
        'wyciąg z konta bankowego',
      ],
    }
  ),
  noun(
    'przelew na telefon',
    'перевод по номеру телефона',
    'a transfer to a mobile number',
    'Za wspólny obiad dostałem pięć *przelewów na telefon* i jedną obietnicę.',
    {
      also: ['przelew na numer telefonu', 'przelew na telefon blikiem', 'przelew na telefon blik'],
      like: ['przelew', 'zrobić przelew'],
    }
  ),
  noun(
    'zlecenie stałe',
    'поручение на регулярный перевод',
    'a standing order',
    'Mam *zlecenie stałe* na czynsz. Szkoda, że nie ma takiego na sprzątanie.',
    { also: ['stałe zlecenie', 'przelew cykliczny'], like: ['zlecenie', 'przelew'] }
  ),
  noun(
    'limit',
    'лимит, предельная сумма',
    'a limit, a maximum amount',
    'W aplikacji widzę dwa *limity*. Który z nich dotyczy wypłat z bankomatu?',
    { also: ['limit kwotowy', 'maksymalna kwota'], like: ['kwota'] }
  ),
  verb(
    'zastrzec kartę',
    'окончательно заблокировать карту',
    'to have a bank card cancelled',
    'Dzień dobry, zginął mi portfel. Chciałbym *zastrzec kartę*.',
    {
      pair: 'zastrzegać kartę',
      also: [
        'zastrzec kartę bankową',
        'zablokować kartę na stałe',
        'trwale zablokować kartę',
        'unieważnić kartę',
      ],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'otworzyć konto': [
    'Nie mam jeszcze rachunku w żadnym polskim banku. Chcę tu ___, żeby dostawać pensję.',
    'otworzyć konto | zamknąć konto | zmienić numer konta',
  ],
  'numer konta': [
    'Na fakturze widzę długi ciąg cyfr obok nazwy banku. To ___, na który mam wysłać pieniądze.',
    'numer konta | numer mieszkania | numer dokumentu',
  ],
  'zrobić przelew': [
    'Zamiast płacić gotówką, wyślę pieniądze z konta na konto. Chcę ___.',
    'zrobić przelew | zamówić kartę | wypłacić gotówkę',
  ],
  'tytuł przelewu': [
    'W polu „___” wpisałam, za co płacę. „Czynsz za maj” brzmi lepiej niż „Znowu za mieszkanie”.',
    'tytuł przelewu | adres odbiorcy | numer konta',
  ],
  'przelew nie doszedł': [
    'Pieniądze wysłałem wczoraj, ale siostra wciąż ich nie ma. Pisze mi, że ___.',
    'przelew nie doszedł | przelew już jest | wpłata dotarła',
  ],
  'sprawdzić status przelewu': [
    'Nie wiem, czy bank już wysłał pieniądze, czy jeszcze czekają na wysłanie. Gdzie mogę ___?',
    'sprawdzić status przelewu | sprawdzić godziny otwarcia | sprawdzić termin ważności karty',
  ],
  saldo: [
    'Jak nazywa się stan konta w danej chwili? W aplikacji widzę tę kwotę w polu „___”.',
    'saldo | oprocentowanie | hasło',
  ],
  'nie mogę się zalogować': [
    'Wpisuję login i hasło, ale za każdym razem widzę „Błędne dane”. Krótko mówiąc, ___.',
    'nie mogę się zalogować | nie mogę się wylogować | nie mogę się dodzwonić',
  ],
  'wylogować się': [
    'Już skończyłam sprawdzać historię konta. Chcę zakończyć sesję, czyli ___.',
    'wylogować się | zalogować się | zarejestrować się',
  ],
  infolinia: [
    'Pod tym numerem klienci banku mogą zadawać pytania przez telefon. To bankowa ___.',
    'infolinia | aplikacja | placówka',
  ],
  'konto osobiste': [
    'Nie prowadzę firmy. Szukam rachunku dla siebie, na pensję i codzienne zakupy. Interesuje mnie ___.',
    'konto osobiste | konto firmowe | konto dla spółki',
  ],
  wpłatomat: [
    'Chcę włożyć banknoty do maszyny, żeby pieniądze trafiły na moje konto. Gdzie jest ___?',
    'wpłatomat | parkomat | biletomat',
  ],
  prowizja: [
    'Bank pobrał za wysłanie pieniędzy dwa złote. Ta opłata za usługę to ___.',
    'prowizja | zaliczka | kaucja',
  ],
  'czy to jest płatne': [
    'W oddziale pytam o koszt dodatkowej karty. „___?”',
    'Czy to jest płatne | Czy to jest bezpieczne | Czy to jest obowiązkowe',
  ],
  'potwierdzenie przelewu': [
    'Organizator kursu prosi o dowód, że pieniądze za zajęcia już wyszły z konta. Potrzebne jest ___.',
    'potwierdzenie przelewu | potwierdzenie rezerwacji | potwierdzenie nadania',
  ],
  'wyciąg z konta': [
    'Chcę dostać jeden dokument z listą wszystkich operacji na rachunku. Poproszę o ___ za marzec.',
    'wyciąg z konta | paragon za zakupy | potwierdzenie przelewu',
  ],
  'przelew na telefon': [
    'Wysłałam koledze pieniądze na numer komórki zamiast na numer konta. To był ___.',
    'przelew na telefon | przekaz pocztowy | przelew na konto firmy',
  ],
  'zlecenie stałe': [
    'Co miesiąc bank sam wysyła właścicielowi mieszkania tę samą kwotę. Tak działa moje ___.',
    'zlecenie stałe | zlecenie jednorazowe | potwierdzenie przelewu',
  ],
  limit: [
    'Nie mogę dziś wypłacić więcej pieniędzy. Okazuje się, że przekroczyłam dzienny ___ wypłat.',
    'limit | grafik | termin',
  ],
  'zastrzec kartę': [
    'Zgubiłam kartę i chcę ją unieważnić na stałe. Czy mogę ją tutaj ___?',
    'zastrzec | odnowić | aktywować',
  ],
};

export const signs: Record<string, Sign> = {
  saldo: 'bar-chart',
  infolinia: 'headset',
  wpłatomat: 'card-outline',
  prowizja: 'calculator-outline',
  limit: 'stop-circle-outline',
};
