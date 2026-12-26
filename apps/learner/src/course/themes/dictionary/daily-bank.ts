import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'otworzyć konto': page(
    [
      'Zostać właścicielem nowego rachunku w banku.',
      'Оформить в банке новый счёт на своё имя.',
      'To set up a new account in your name at a bank.',
    ],
    [
      ['chcę *otworzyć konto*', 'хочу открыть счёт', 'I’d like to open an account'],
      ['*otworzyłam konto* w maju', 'я открыла счёт в мае', 'I opened an account in May'],
      ['gdzie *otworzymy konto*?', 'где мы откроем счёт?', 'where shall we open an account?'],
      ['właśnie *otwieram konto*', 'я как раз открываю счёт', 'I’m opening an account right now'],
      [
        'nie planuję *otwierać konta*',
        'я не планирую открывать счёт',
        'I’m not planning to open an account',
      ],
    ],
    [
      [
        'Czy mogę tu *otworzyć konto* w euro?',
        'У вас можно открыть счёт в евро?',
        'Can I open a euro account here?',
      ],
      [
        'Chcemy z żoną *otworzyć wspólne konto* na domowe wydatki.',
        'Мы с женой хотим открыть общий счёт для домашних расходов.',
        'My wife and I want to open a joint account for household expenses.',
      ],
      [
        '*Otworzyłem konto* w oddziale przy rynku, tuż nad moją ulubioną cukiernią.',
        'Я открыл счёт в отделении у рыночной площади, прямо над моей любимой кондитерской.',
        'I opened an account at the branch by the market square, right above my favourite cake shop.',
      ],
    ],
    [
      [
        '*otworzyć konto* dla dziecka',
        'открыть счёт для ребёнка',
        'to open an account for a child',
      ],
      [
        '*otworzyć konto* w innym banku',
        'открыть счёт в другом банке',
        'to open an account with another bank',
      ],
    ],
    [
      'В разговоре также говорят założyć konto. Слово rachunek часто встречается в банковских документах.',
      'You’ll also hear założyć konto. Bank documents often use the word rachunek for an account.',
    ]
  ),
  'numer konta': page(
    [
      'Ciąg cyfr, po którym można rozpoznać konkretny rachunek w banku.',
      'Набор цифр, по которому можно определить конкретный банковский счёт.',
      'A series of digits identifying a particular bank account.',
    ],
    [
      ['mój *numer konta*', 'мой номер счёта', 'my account number'],
      ['brakuje *numeru konta*', 'не хватает номера счёта', 'the account number is missing'],
      [
        'dokument z *numerem konta*',
        'документ с номером счёта',
        'a document with the account number',
      ],
      ['błąd w *numerze konta*', 'ошибка в номере счёта', 'a mistake in the account number'],
      ['dwa *numery kont*', 'номера двух счетов', 'two account numbers'],
    ],
    [
      [
        'Czy na tej fakturze jest *numer konta*?',
        'На этом счёте на оплату есть номер банковского счёта?',
        'Does this invoice include the account number?',
      ],
      [
        'Proszę jeszcze raz powtórzyć ostatnie cyfry *numeru konta*.',
        'Повторите, пожалуйста, последние цифры номера счёта.',
        'Could you repeat the last few digits of the account number?',
      ],
      [
        'Na wydruku *numer konta* jest tak mały, że babcia przyniosła lupę.',
        'На распечатке номер счёта такой мелкий, что бабушка принесла лупу.',
        'The account number on the printout is so small that Grandma fetched a magnifying glass.',
      ],
    ],
    [
      ['*numer konta* odbiorcy', 'номер счёта получателя', 'the recipient’s account number'],
      ['zmiana *numeru konta*', 'изменение номера счёта', 'a change of account number'],
    ],
    [
      'Numer rachunku тоже означает «номер счёта». У карты свой номер — numer karty.',
      'Numer rachunku also means account number. The number on a card is the numer karty.',
    ]
  ),
  'zrobić przelew': page(
    [
      'Wysłać pieniądze z jednego konta bankowego na drugie.',
      'Отправить деньги с одного банковского счёта на другой.',
      'To send money from one bank account to another.',
    ],
    [
      ['muszę *zrobić przelew*', 'мне нужно сделать перевод', 'I need to make a transfer'],
      [
        '*zrobię przelew* wieczorem',
        'сделаю перевод вечером',
        'I’ll make the transfer this evening',
      ],
      [
        '*zrobiłem przelew* za kurs',
        'я перевёл деньги за курс',
        'I made a transfer to pay for the course',
      ],
      [
        '*robimy przelewy* w piątki',
        'мы делаем переводы по пятницам',
        'we make transfers on Fridays',
      ],
      [
        'jeszcze nie *zrobiłam przelewu*',
        'я ещё не сделала перевод',
        'I haven’t made the transfer yet',
      ],
    ],
    [
      [
        'Czy mogę *zrobić przelew* w tym oddziale?',
        'В этом отделении можно сделать перевод?',
        'Can I make a bank transfer at this branch?',
      ],
      [
        '*Zrobiliśmy przelew* na konto szkoły za wycieczkę do Torunia.',
        'Мы перевели на счёт школы деньги за экскурсию в Торунь.',
        'We transferred the money for the trip to Toruń to the school’s account.',
      ],
      [
        'Tata *zrobił mi przelew* na urodziny, a życzenia zaśpiewał przez telefon.',
        'Папа перевёл мне деньги на день рождения, а поздравление спел по телефону.',
        'Dad sent me a bank transfer for my birthday and sang his birthday wishes over the phone.',
      ],
    ],
    [
      [
        '*zrobić przelew* na czyjeś konto',
        'сделать перевод на чей-то счёт',
        'to transfer money to someone’s account',
      ],
      [
        '*zrobić przelew* za mieszkanie',
        'перевести деньги за квартиру',
        'to pay the rent by bank transfer',
      ],
    ],
    [
      'В разговоре часто говорят zrobić przelew. В приложении банка можно встретить более официальное wykonać przelew.',
      'Zrobić przelew is common in conversation. A banking app may use the more formal wykonać przelew.',
    ]
  ),
  'tytuł przelewu': page(
    [
      'Krótki opis tego, za co ktoś wysyła pieniądze.',
      'Короткое пояснение, за что человек переводит деньги.',
      'A short description of what a transfer is for.',
    ],
    [
      [
        'co wpisać w *tytule przelewu*?',
        'что написать в назначении платежа?',
        'what should I put as the payment reference?',
      ],
      ['długi *tytuł przelewu*', 'длинное назначение платежа', 'a long payment reference'],
      [
        'treść *tytułu przelewu*',
        'текст назначения платежа',
        'the wording of the payment reference',
      ],
      [
        'wiadomość z *tytułem przelewu*',
        'сообщение с текстом назначения платежа',
        'a message with the payment reference',
      ],
    ],
    [
      [
        'Czy w *tytule przelewu* wystarczy sam numer faktury?',
        'Достаточно указать в назначении платежа только номер счёта на оплату?',
        'Is the invoice number alone enough as a payment reference?',
      ],
      [
        'W *tytule przelewu* jest maj, a płatność dotyczy czerwca.',
        'В назначении платежа указан май, а оплата за июнь.',
        'The reference says May, but the payment is for June.',
      ],
      [
        'Wiadomość od brata miała dwa słowa. *Tytuł przelewu* miał trzy zdania.',
        'Сообщение от брата состояло из двух слов. Назначение платежа — из трёх предложений.',
        'My brother’s message was two words long. His payment reference ran to three sentences.',
      ],
    ],
    [
      [
        'zmienić *tytuł przelewu*',
        'изменить назначение платежа',
        'to change the payment reference',
      ],
      [
        'pomyłka w *tytule przelewu*',
        'ошибка в назначении платежа',
        'an error in the payment reference',
      ],
    ],
    [
      'Слово tytuł здесь указывает на назначение платежа. Это то, что пишут в графе «За что».',
      'Here tytuł means the reference or description of the payment. It tells the recipient what the money is for.',
    ]
  ),
  'przelew nie doszedł': page(
    [
      'Pieniądze zostały wysłane, ale odbiorca ich jeszcze nie dostał.',
      'Деньги отправлены, но получатель их пока не получил.',
      'The money was sent, but the recipient hasn’t received it yet.',
    ],
    [
      [
        '*przelew nie doszedł* do mnie',
        'перевод до меня не дошёл',
        'the transfer hasn’t reached me',
      ],
      [
        '*przelew jeszcze nie doszedł*',
        'перевод пока не пришёл',
        'the transfer hasn’t come through yet',
      ],
      [
        '*przelew nie doszedł* na czas',
        'перевод не поступил вовремя',
        'the transfer didn’t arrive on time',
      ],
      ['oba *przelewy nie doszły*', 'оба перевода не дошли', 'neither transfer has come through'],
    ],
    [
      [
        'Dzwonię, bo wczorajszy *przelew nie doszedł* do odbiorcy.',
        'Я звоню, потому что вчерашний перевод не дошёл до получателя.',
        'I’m calling because yesterday’s transfer hasn’t reached the recipient.',
      ],
      [
        '*Przelew nie doszedł*, chociaż bank wysłał mi potwierdzenie.',
        'Перевод не пришёл, хотя банк прислал мне подтверждение.',
        'The transfer hasn’t come through even though the bank sent me a confirmation.',
      ],
      [
        'Rano napisałam, że *przelew nie doszedł*. Minutę później pieniądze były na koncie.',
        'Утром я написала, что перевод не пришёл. Через минуту деньги уже были на счёте.',
        'In the morning I wrote that the transfer hadn’t arrived. A minute later the money was in my account.',
      ],
    ],
    [
      [
        '*przelew nie doszedł* do piątku',
        'к пятнице перевод так и не пришёл',
        'the transfer hadn’t arrived by Friday',
      ],
      [
        '*przelew nadal nie doszedł*',
        'перевод всё ещё не пришёл',
        'the transfer still hasn’t come through',
      ],
    ],
    [
      'Przelew — единственное число, pieniądze — множественное. Сравни przelew nie doszedł и pieniądze nie doszły.',
      'With the singular przelew say nie doszedł. With the plural pieniądze say nie doszły.',
    ]
  ),
  'sprawdzić status przelewu': page(
    [
      'Dowiedzieć się, na jakim etapie jest przelew.',
      'Узнать, на каком этапе находится перевод.',
      'To find out what stage a transfer has reached.',
    ],
    [
      [
        'gdzie mogę *sprawdzić status przelewu*?',
        'где проверить статус перевода?',
        'where can I check the status of the transfer?',
      ],
      [
        '*sprawdzę status przelewu*',
        'я проверю статус перевода',
        'I’ll check the status of the transfer',
      ],
      [
        '*sprawdziłam status przelewu* w aplikacji',
        'я проверила статус перевода в приложении',
        'I checked the transfer status in the app',
      ],
      [
        'znowu *sprawdzam status przelewu*',
        'я снова проверяю статус перевода',
        'I’m checking the transfer status again',
      ],
    ],
    [
      [
        'Chciałbym *sprawdzić status przelewu* za bilet na koncert.',
        'Я хотел бы проверить статус перевода за билет на концерт.',
        'I’d like to check the status of my transfer for a concert ticket.',
      ],
      [
        'Czy ktoś w oddziale może *sprawdzić status przelewu*?',
        'Кто-нибудь в отделении может проверить статус перевода?',
        'Can someone at the branch check the status of my transfer?',
      ],
      [
        '*Sprawdzam status przelewu* co pięć minut. Mąż twierdzi, że wystarczy raz.',
        'Проверяю статус перевода каждые пять минут. Муж говорит, что одного раза достаточно.',
        'I check the transfer status every five minutes. My husband says once is enough.',
      ],
    ],
    [
      [
        '*sprawdzić status przelewu* zagranicznego',
        'проверить статус международного перевода',
        'to check the status of an international transfer',
      ],
      [
        '*sprawdzić status przelewu* przez internet',
        'проверить статус перевода онлайн',
        'to check a transfer’s status online',
      ],
    ],
    [
      'Если нужно спросить о результате, можно сказать Czy przelew już doszedł? — «Перевод уже дошёл?»',
      'To ask about the outcome, try Czy przelew już doszedł? Has the transfer come through yet?',
    ]
  ),
  saldo: page(
    [
      'Stan konta w danej chwili, podany jako kwota.',
      'Сумма, которая числится на счёте в данный момент.',
      'The amount recorded in an account at a given moment.',
    ],
    [
      ['aktualne *saldo*', 'текущий баланс', 'the current balance'],
      ['zmiana *salda*', 'изменение остатка', 'a change in the balance'],
      ['konto z zerowym *saldem*', 'счёт с нулевым балансом', 'an account with a zero balance'],
      ['informacja o *saldzie*', 'информация об остатке на счёте', 'balance information'],
      ['*salda* obu kont', 'остатки на обоих счетах', 'the balances of both accounts'],
    ],
    [
      [
        'Chcę sprawdzić *saldo* przed wyjazdem na urlop.',
        'Хочу проверить остаток на счёте перед отпуском.',
        'I want to check my balance before I go on holiday.',
      ],
      [
        'Na wyciągu widzę *saldo* na koniec miesiąca.',
        'В выписке я вижу остаток на конец месяца.',
        'The statement shows my balance at the end of the month.',
      ],
      [
        'Po zakupach moje *saldo* zmalało, a liczba toreb w domu wzrosła.',
        'После покупок мой баланс уменьшился, а количество сумок дома выросло.',
        'After my shopping trip, my balance went down and the number of bags at home went up.',
      ],
    ],
    [
      ['sprawdzić *saldo*', 'проверить остаток на счёте', 'to check the balance'],
      [
        '*saldo* początkowe i końcowe',
        'начальный и конечный остаток',
        'opening and closing balances',
      ],
    ],
    [
      'У слова saldo средний род. Например, moje saldo, а после предлога o — o moim saldzie.',
      'Saldo is neuter. Compare moje saldo with o moim saldzie, meaning about my balance.',
    ]
  ),
  'nie mogę się zalogować': page(
    [
      'Chcę wejść na swoje konto, ale logowanie mi się nie udaje.',
      'Я пытаюсь войти в свою учётную запись, но у меня не получается.',
      'I’m trying to access my account, but I can’t sign in.',
    ],
    [
      [
        '*nie mogę się zalogować* do banku',
        'не могу войти в интернет-банк',
        'I can’t log in to online banking',
      ],
      [
        '*nie mogę się zalogować* na konto',
        'не могу войти в аккаунт',
        'I can’t sign in to my account',
      ],
      [
        '*nie mogę się zalogować* na telefonie',
        'не могу войти с телефона',
        'I can’t log in on my phone',
      ],
      [
        '*nie mogę się zalogować* do aplikacji',
        'не могу войти в приложение',
        'I can’t log in to the app',
      ],
    ],
    [
      [
        'Dzień dobry, od wczoraj *nie mogę się zalogować* do aplikacji.',
        'Здравствуйте, со вчерашнего дня не могу войти в приложение.',
        'Hello, I haven’t been able to log in to the app since yesterday.',
      ],
      [
        '*Nie mogę się zalogować* na komputerze, a na telefonie wszystko działa.',
        'Не могу войти с компьютера, а на телефоне всё работает.',
        'I can’t log in on my computer, but everything works on my phone.',
      ],
      [
        'Już wiem, dlaczego *nie mogę się zalogować*. To strona innego banku.',
        'Теперь понятно, почему я не могу войти. Это сайт другого банка.',
        'Now I know why I can’t log in. It’s another bank’s website.',
      ],
    ],
    [
      [
        '*nie mogę się zalogować* po aktualizacji',
        'не могу войти после обновления',
        'I can’t log in after the update',
      ],
      [
        '*nie mogę się zalogować* do systemu',
        'не могу войти в систему',
        'I can’t log in to the system',
      ],
    ],
    [
      'С приложением обычно говорят zalogować się do aplikacji, с аккаунтом — zalogować się na konto.',
      'You’ll hear zalogować się do aplikacji for logging in to an app and zalogować się na konto for signing in to an account.',
    ]
  ),
  'wylogować się': page(
    [
      'Zakończyć korzystanie z konta w aplikacji lub na stronie, tak że trzeba będzie zalogować się ponownie.',
      'Завершить сеанс в приложении или на сайте. В следующий раз понадобится снова войти.',
      'To end your session in an app or on a website so you’ll need to sign in again next time.',
    ],
    [
      [
        'chcę *wylogować się* z aplikacji',
        'хочу выйти из приложения',
        'I want to log out of the app',
      ],
      ['*wylogowałam się* z konta', 'я вышла из аккаунта', 'I signed out of my account'],
      ['zaraz *się wyloguję*', 'сейчас выйду из аккаунта', 'I’ll log out in a moment'],
      ['już *się wylogowuję*', 'уже выхожу из аккаунта', 'I’m logging out now'],
      ['gdzie mogę *się wylogować*?', 'как тут выйти из аккаунта?', 'where can I log out?'],
    ],
    [
      [
        'Nie widzę przycisku, którym mogę *się wylogować*.',
        'Не вижу кнопки, с помощью которой можно выйти из аккаунта.',
        'I can’t see a button to log out.',
      ],
      [
        '*Wylogowałem się* z jednego konta i zalogowałem się na drugie.',
        'Я вышел из одного аккаунта и вошёл в другой.',
        'I logged out of one account and signed in to the other.',
      ],
      [
        'Zamiast *wylogować się* ze sklepu, dodałam do koszyka kolejną książkę.',
        'Вместо того чтобы выйти из интернет-магазина, я добавила в корзину ещё одну книгу.',
        'Instead of logging out of the shop, I added another book to my basket.',
      ],
    ],
    [
      ['*wylogować się* z banku', 'выйти из интернет-банка', 'to log out of online banking'],
      [
        '*wylogować się* ze wszystkich urządzeń',
        'выйти из аккаунта на всех устройствах',
        'to log out on all devices',
      ],
    ],
    [
      'Сравни zalogować się do aplikacji — «войти в приложение» и wylogować się z aplikacji — «выйти из приложения».',
      'Zalogować się do aplikacji means to log in to the app. Wylogować się z aplikacji means to log out of it.',
    ]
  ),
  infolinia: page(
    [
      'Numer telefonu, pod którym można uzyskać informacje lub pomoc, na przykład od pracownika banku.',
      'Телефонная служба, где можно задать вопросы или получить помощь, например от сотрудника банка.',
      'A phone service where you can get information or help, for example from a bank employee.',
    ],
    [
      ['całodobowa *infolinia*', 'круглосуточная линия поддержки', 'a 24-hour helpline'],
      ['numer *infolinii*', 'номер горячей линии', 'the helpline number'],
      ['zadzwonić na *infolinię*', 'позвонить на горячую линию', 'to call the helpline'],
      [
        'połączyć się z *infolinią*',
        'соединиться со службой поддержки',
        'to get through to the helpline',
      ],
      ['dwie różne *infolinie*', 'две разные горячие линии', 'two different helplines'],
    ],
    [
      [
        'Pod jakim numerem działa państwa *infolinia*?',
        'Какой у вас номер телефона поддержки?',
        'What’s your helpline number?',
      ],
      [
        'Na *infolinii* powiedziano mi, że oddział jest dziś zamknięty.',
        'По телефону поддержки мне сказали, что отделение сегодня закрыто.',
        'The helpline told me that the branch is closed today.',
      ],
      [
        'Czekając na połączenie z *infolinią*, zdążyłam zrobić obiad i umyć naczynia.',
        'Пока ждала ответа службы поддержки, успела приготовить обед и помыть посуду.',
        'While waiting to get through to the helpline, I had time to make lunch and wash up.',
      ],
    ],
    [
      ['konsultant *infolinii*', 'оператор горячей линии', 'a helpline adviser'],
      ['godziny pracy *infolinii*', 'часы работы службы поддержки', 'helpline opening hours'],
    ],
    [
      'Позвонить на горячую линию — zadzwonić na infolinię. Работать на горячей линии — pracować na infolinii.',
      'Use na infolinię when you call the helpline and na infolinii when you work on the helpline.',
    ]
  ),
  'konto osobiste': page(
    [
      'Rachunek w banku, z którego ktoś korzysta na własne potrzeby, na przykład na codzienne zakupy.',
      'Банковский счёт для личных нужд, например для повседневных покупок.',
      'A bank account for personal use, such as everyday shopping.',
    ],
    [
      ['moje *konto osobiste*', 'мой личный счёт', 'my personal account'],
      ['otwarcie *konta osobistego*', 'открытие личного счёта', 'opening a personal account'],
      ['karta do *konta osobistego*', 'карта к личному счёту', 'a card for a personal account'],
      ['pieniądze na *koncie osobistym*', 'деньги на личном счёте', 'money in a personal account'],
      ['dwa *konta osobiste*', 'два личных счёта', 'two personal accounts'],
    ],
    [
      [
        'Ile kosztuje prowadzenie *konta osobistego* w państwa banku?',
        'Сколько стоит обслуживание личного счёта в вашем банке?',
        'How much do you charge for a personal account at your bank?',
      ],
      [
        'Pensja wpływa na moje *konto osobiste* pod koniec miesiąca.',
        'Зарплата поступает на мой личный счёт в конце месяца.',
        'My salary goes into my personal account at the end of the month.',
      ],
      [
        'W aplikacji widzę *konto osobiste* i firmowe na jednym ekranie.',
        'В приложении я вижу личный счёт и счёт фирмы на одном экране.',
        'I can see my personal and business accounts on the same screen in the app.',
      ],
    ],
    [
      ['otworzyć *konto osobiste*', 'открыть личный счёт', 'to open a personal account'],
      ['właściciel *konta osobistego*', 'владелец личного счёта', 'a personal account holder'],
    ],
    [
      'Konto osobiste — счёт для личных нужд. Konto firmowe — счёт для бизнеса.',
      'Konto osobiste is a personal account. Konto firmowe is a business account.',
    ]
  ),
  wpłatomat: page(
    [
      'Urządzenie, do którego wkłada się gotówkę, żeby wpłacić ją na konto.',
      'Устройство, через которое можно внести наличные на счёт.',
      'A machine that accepts cash deposits into a bank account.',
    ],
    [
      [
        'najbliższy *wpłatomat*',
        'ближайший банкомат с приёмом наличных',
        'the nearest cash deposit machine',
      ],
      [
        'szukać *wpłatomatu*',
        'искать банкомат с приёмом наличных',
        'to look for a cash deposit machine',
      ],
      [
        'kolejka przed *wpłatomatem*',
        'очередь к банкомату для внесения наличных',
        'a queue at the cash deposit machine',
      ],
      [
        'wpłata we *wpłatomacie*',
        'внесение наличных через банкомат',
        'a deposit at a cash deposit machine',
      ],
      ['dwa *wpłatomaty*', 'два банкомата с приёмом наличных', 'two cash deposit machines'],
    ],
    [
      [
        'Czy w tym oddziale jest *wpłatomat*?',
        'В этом отделении есть банкомат с приёмом наличных?',
        'Does this branch have a cash deposit machine?',
      ],
      [
        '*Wpłatomat* nie przyjął jednego banknotu i oddał mi go.',
        'Банкомат не принял одну купюру и вернул её мне.',
        'The deposit machine rejected one note and gave it back to me.',
      ],
      [
        'Po drodze do *wpłatomatu* Teodor spotkał kolegę i wrócił z zakupami.',
        'По дороге к банкомату для внесения наличных Теодор встретил приятеля и вернулся с покупками.',
        'On his way to the cash deposit machine, Teodor met a friend and came back with shopping bags.',
      ],
    ],
    [
      [
        'skorzystać z *wpłatomatu*',
        'воспользоваться банкоматом для внесения наличных',
        'to use a cash deposit machine',
      ],
      [
        '*wpłatomat* przy wejściu',
        'банкомат с приёмом наличных у входа',
        'a cash deposit machine by the entrance',
      ],
    ],
    [
      'В слове wpłatomat слышно wpłacić — «внести деньги». Словом bankomat обычно называют устройство для снятия наличных.',
      'Wpłatomat comes from wpłacić, to deposit money. Bankomat usually refers to a machine for withdrawing cash.',
    ]
  ),
  prowizja: page(
    [
      'Kwota, którą na przykład bank pobiera za wykonanie usługi.',
      'Сумма, которую, например, банк берёт за выполнение операции.',
      'A fee charged for a service, for example by a bank.',
    ],
    [
      ['jaka jest *prowizja*?', 'какая комиссия?', 'what’s the fee?'],
      ['wysokość *prowizji*', 'размер комиссии', 'the amount of the fee'],
      ['pobrać *prowizję*', 'взять комиссию', 'to charge a fee'],
      ['razem z *prowizją*', 'вместе с комиссией', 'including the fee'],
      ['opłaty i *prowizje*', 'сборы и комиссии', 'fees and commissions'],
    ],
    [
      [
        'Czy za wypłatę z tego bankomatu jest *prowizja*?',
        'За снятие денег в этом банкомате есть комиссия?',
        'Is there a fee for withdrawing cash from this machine?',
      ],
      [
        'Nie widzę na wyciągu żadnej *prowizji* za ten przelew.',
        'Я не вижу в выписке комиссии за этот перевод.',
        'I can’t see any fee for this transfer on my statement.',
      ],
      [
        '– Ile zeszło z konta? – Razem z *prowizją*? Muszę sprawdzić.',
        '— Сколько списали со счёта? — Вместе с комиссией? Нужно проверить.',
        '“How much came out of your account?” “Including the fee? I’ll have to check.”',
      ],
    ],
    [
      ['ile wynosi *prowizja*?', 'сколько составляет комиссия?', 'how much is the fee?'],
      ['przelew bez *prowizji*', 'перевод без комиссии', 'a fee-free transfer'],
    ],
    [
      'Здесь prowizja — плата за услугу. Для комиссии как группы людей есть другое слово, komisja.',
      'Here prowizja is a service fee. Use komisja when referring to a committee or panel.',
    ]
  ),
  'czy to jest płatne': page(
    [
      'Pytasz, czy za coś trzeba zapłacić.',
      'Так спрашивают, нужно ли платить за услугу.',
      'You’re asking whether something costs money.',
    ],
    [
      ['*czy to jest płatne*?', 'за это нужно платить?', 'is there a charge for this?'],
      ['*czy to jest płatne* dodatkowo?', 'за это нужно доплачивать?', 'does this cost extra?'],
      [
        '*czy to jest płatne* co miesiąc?',
        'за это нужно платить каждый месяц?',
        'is there a monthly fee for this?',
      ],
      [
        '*czy to jest płatne* od razu?',
        'за это нужно платить сразу?',
        'do I have to pay for this straight away?',
      ],
    ],
    [
      [
        'Chciałabym drugi egzemplarz umowy. *Czy to jest płatne*?',
        'Я хотела бы второй экземпляр договора. За это нужно платить?',
        'I’d like a second copy of the agreement. Is there a charge for that?',
      ],
      [
        'Zanim zarezerwuję miejsce na parkingu, zapytam, *czy to jest płatne*.',
        'Прежде чем бронировать место на парковке, я спрошу, нужно ли за него платить.',
        'Before I book a parking space, I’ll ask if there’s a charge.',
      ],
      [
        '– Możemy zapakować prezent. – *Czy to jest płatne*? – Tylko jeśli chce pan kokardę.',
        '— Можем упаковать подарок. — Это платно? — Только если хотите бантик.',
        '“We can wrap the gift.” “Is there a charge?” “Only if you want a bow.”',
      ],
    ],
    [
      [
        '*czy ta usługa jest płatna*?',
        'эта услуга платная?',
        'is there a charge for this service?',
      ],
      [
        '*czy te przelewy są płatne*?',
        'эти переводы платные?',
        'is there a fee for these transfers?',
      ],
    ],
    [
      'Płatne означает «платное», а оплаченный счёт — opłacony rachunek.',
      'Płatne means there is a charge. A bill that has already been paid is an opłacony rachunek.',
    ]
  ),
  'potwierdzenie przelewu': page(
    [
      'Dokument lub wiadomość z banku, że przelew został wykonany.',
      'Документ или сообщение от банка о выполненном переводе.',
      'A document or message from the bank confirming that a transfer was made.',
    ],
    [
      [
        'proszę o *potwierdzenie przelewu*',
        'дайте, пожалуйста, подтверждение перевода',
        'could I have proof of the transfer, please?',
      ],
      [
        'kopia *potwierdzenia przelewu*',
        'копия подтверждения перевода',
        'a copy of the transfer confirmation',
      ],
      [
        'mail z *potwierdzeniem przelewu*',
        'письмо с подтверждением перевода',
        'an email with proof of the transfer',
      ],
      [
        'data na *potwierdzeniu przelewu*',
        'дата на подтверждении перевода',
        'the date on the transfer confirmation',
      ],
    ],
    [
      [
        'Czy mogę dostać *potwierdzenie przelewu* po angielsku?',
        'Можно мне получить подтверждение перевода на английском?',
        'Could I get the transfer confirmation in English?',
      ],
      [
        'W załączniku przesyłam *potwierdzenie przelewu* za nocleg.',
        'Во вложении отправляю подтверждение перевода за проживание.',
        'I’ve attached proof of the bank transfer for my stay.',
      ],
      [
        'Wydrukowałem *potwierdzenie przelewu*, a na spotkanie zabrałem pustą kartkę z drukarki.',
        'Я распечатал подтверждение перевода, а на встречу взял чистый лист из принтера.',
        'I printed out the transfer confirmation but took a blank sheet from the printer to the meeting.',
      ],
    ],
    [
      [
        'wysłać *potwierdzenie przelewu*',
        'отправить подтверждение перевода',
        'to send proof of a bank transfer',
      ],
      [
        'pobrać *potwierdzenie przelewu*',
        'скачать подтверждение перевода',
        'to download the transfer confirmation',
      ],
    ],
    [
      'Potwierdzenie przelewu относится к одному переводу. В выписке за месяц, wyciąg z konta, видны разные операции.',
      'Potwierdzenie przelewu refers to one transfer. A monthly account statement, wyciąg z konta, lists multiple transactions.',
    ]
  ),
  'wyciąg z konta': page(
    [
      'Dokument, w którym widać, jakie kwoty wpłynęły na konto i jakie z niego wyszły w danym okresie.',
      'Документ, где видны поступления на счёт и списания со счёта за определённый период.',
      'A document listing money paid into and out of an account over a period of time.',
    ],
    [
      [
        'poproszę o *wyciąg z konta*',
        'мне, пожалуйста, выписку по счёту',
        'I’d like a bank statement, please',
      ],
      ['kopia *wyciągu z konta*', 'копия выписки по счёту', 'a copy of the bank statement'],
      [
        'list z *wyciągiem z konta*',
        'письмо с выпиской по счёту',
        'a letter with a bank statement',
      ],
      ['na *wyciągu z konta*', 'в выписке по счёту', 'on the bank statement'],
      ['miesięczne *wyciągi z konta*', 'ежемесячные выписки по счёту', 'monthly bank statements'],
    ],
    [
      [
        'Czy można tu dostać *wyciąg z konta* za ostatnie trzy miesiące?',
        'Здесь можно получить выписку по счёту за последние три месяца?',
        'Can I get a statement covering the last three months here?',
      ],
      [
        'Wysłałam do księgowej kopię *wyciągu z konta*.',
        'Я отправила бухгалтеру копию выписки по счёту.',
        'I sent the accountant a copy of my bank statement.',
      ],
      [
        'Na *wyciągu z konta* jest ślad po każdej kawie, nawet tej na wynos.',
        'В выписке по счёту остался след от каждой чашки кофе, даже взятой с собой.',
        'Every coffee left a trace on the bank statement, even the takeaway one.',
      ],
    ],
    [
      [
        'elektroniczny *wyciąg z konta*',
        'электронная выписка по счёту',
        'an electronic bank statement',
      ],
      ['zamówić *wyciąg z konta*', 'заказать выписку по счёту', 'to request a bank statement'],
    ],
    [
      'В сочетании wyciąg z konta меняется первое слово. Например, potrzebuję wyciągu z konta — «мне нужна выписка по счёту».',
      'The first word changes. Potrzebuję wyciągu z konta means I need a bank statement.',
    ]
  ),
  'przelew na telefon': page(
    [
      'Przelew, w którym odbiorcę wskazuje się za pomocą numeru telefonu.',
      'Перевод, в котором получателя указывают по номеру телефона.',
      'A transfer that uses the recipient’s phone number to identify them.',
    ],
    [
      [
        'wyślę ci *przelew na telefon*',
        'переведу тебе деньги по номеру телефона',
        'I’ll send you money using your phone number',
      ],
      [
        'odbiorca *przelewu na telefon*',
        'получатель перевода по номеру телефона',
        'the recipient of a transfer to a mobile number',
      ],
      [
        'problem z *przelewem na telefon*',
        'проблема с переводом по номеру телефона',
        'a problem with a transfer to a mobile number',
      ],
      [
        'dwa *przelewy na telefon*',
        'два перевода по номеру телефона',
        'two transfers to a mobile number',
      ],
    ],
    [
      [
        'Czy mogę ci oddać pieniądze *przelewem na telefon*?',
        'Можно я верну тебе деньги переводом по номеру телефона?',
        'Can I pay you back by sending the money to your mobile number?',
      ],
      [
        'W historii konta szukam *przelewu na telefon* z niedzieli.',
        'В истории счёта я ищу воскресный перевод по номеру телефона.',
        'I’m looking through my account history for Sunday’s transfer to a mobile number.',
      ],
      [
        'Dostałam od taty *przelew na telefon* z tytułem „Na lody dla całej ekipy”.',
        'Папа перевёл мне деньги по номеру телефона с пометкой «На мороженое для всей компании».',
        'Dad sent money to my mobile number with the reference “Ice cream for everyone”.',
      ],
    ],
    [
      [
        '*przelew na telefon* BLIK',
        'перевод по номеру телефона через BLIK',
        'a BLIK transfer to a mobile number',
      ],
      [
        'zrobić *przelew na telefon*',
        'сделать перевод по номеру телефона',
        'to transfer money using a mobile number',
      ],
    ],
    [
      'Здесь na telefon относится к номеру получателя. Если речь об устройстве отправителя, подойдёт przelew z telefonu.',
      'Na telefon refers to the recipient’s number. Przelew z telefonu means a transfer made from a phone.',
    ]
  ),
  'zlecenie stałe': page(
    [
      'Polecenie dla banku, żeby regularnie wysyłał tę samą kwotę na wskazane konto.',
      'Поручение банку регулярно переводить одну и ту же сумму на указанный счёт.',
      'An instruction for a bank to transfer the same amount to a specified account at regular intervals.',
    ],
    [
      ['mam *zlecenie stałe*', 'у меня настроен регулярный перевод', 'I have a standing order'],
      [
        'zmiana *zlecenia stałego*',
        'изменение постоянного поручения',
        'a change to a standing order',
      ],
      [
        'problem ze *zleceniem stałym*',
        'проблема с регулярным переводом',
        'a problem with a standing order',
      ],
      [
        'pytanie o *zlecenia stałe*',
        'вопрос о регулярных переводах',
        'a question about standing orders',
      ],
    ],
    [
      [
        'Czy w tym oddziale mogę zmienić kwotę *zlecenia stałego*?',
        'Можно изменить сумму регулярного перевода в этом отделении?',
        'Can I change the amount of my standing order at this branch?',
      ],
      [
        'Na liście *zleceń stałych* widzę jeszcze opłatę za garaż.',
        'В списке регулярных переводов я ещё вижу плату за гараж.',
        'I can still see the garage fee on my list of standing orders.',
      ],
      [
        'Ustawiłam *zlecenie stałe* na lekcje gry na gitarze. Teraz pozostaje mi tylko ćwiczyć.',
        'Я настроила регулярный перевод за уроки гитары. Теперь осталось только заниматься.',
        'I set up a standing order for guitar lessons. Now all I have to do is practise.',
      ],
    ],
    [
      ['ustawić *zlecenie stałe*', 'настроить регулярный перевод', 'to set up a standing order'],
      ['odwołać *zlecenie stałe*', 'отменить регулярный перевод', 'to cancel a standing order'],
    ],
    [
      'Слова могут меняться местами. И zlecenie stałe, и stałe zlecenie обозначают постоянное поручение банку.',
      'You may hear either zlecenie stałe or stałe zlecenie for a standing order.',
    ]
  ),
  limit: page(
    [
      'Ustalona granica, na przykład największa kwota, jaką można wypłacić w ciągu dnia.',
      'Установленная граница, например наибольшая сумма, которую можно снять за день.',
      'A set maximum, for example the most money that can be withdrawn in a day.',
    ],
    [
      ['dzienny *limit*', 'дневной лимит', 'a daily limit'],
      ['zmiana *limitu*', 'изменение лимита', 'a change to the limit'],
      ['karta z niskim *limitem*', 'карта с низким лимитом', 'a card with a low limit'],
      ['informacja o *limicie*', 'информация о лимите', 'information about the limit'],
      ['różne *limity*', 'разные лимиты', 'different limits'],
    ],
    [
      [
        'Jaki mam *limit* wypłat z bankomatu?',
        'Какой у меня лимит на снятие наличных в банкомате?',
        'What’s my cash withdrawal limit at an ATM?',
      ],
      [
        'Czy ten *limit* dotyczy jednej płatności, czy całego dnia?',
        'Этот лимит действует на один платёж или на весь день?',
        'Is this limit for one payment or for the whole day?',
      ],
      [
        'Ustaliliśmy *limit* wydatków na wakacje. Kot przekroczył go jeszcze przed wyjazdem.',
        'Мы установили лимит расходов на отпуск. Кот превысил его ещё до отъезда.',
        'We set a spending limit for the holiday. The cat went over it before we even left.',
      ],
    ],
    [
      ['*limit* przelewów', 'лимит переводов', 'a transfer limit'],
      ['przekroczyć *limit*', 'превысить лимит', 'to exceed a limit'],
    ],
    [
      'Сумма, которой ограничена операция, — limit kwotowy. Если ограничено количество операций, говорят limit liczby transakcji.',
      'A limit kwotowy caps the amount. A limit liczby transakcji caps the number of transactions.',
    ]
  ),
  'zastrzec kartę': page(
    [
      'Zgłosić bankowi, że karta ma przestać działać na stałe, na przykład po jej zgubieniu.',
      'Попросить банк навсегда отключить карту, например в связи с её потерей.',
      'To ask a bank to cancel a card permanently, for example after losing it.',
    ],
    [
      [
        'chciałabym *zastrzec kartę*',
        'я хотела бы заблокировать карту навсегда',
        'I’d like to have my card cancelled',
      ],
      [
        '*zastrzegłem kartę* wczoraj',
        'я вчера окончательно заблокировал карту',
        'I had my card cancelled yesterday',
      ],
      [
        '*zastrzegła kartę* po kradzieży',
        'она заблокировала карту после кражи',
        'she had her card cancelled after the theft',
      ],
      [
        'gdzie mogę *zastrzec kartę*?',
        'где я могу окончательно заблокировать карту?',
        'where can I have my card cancelled?',
      ],
    ],
    [
      [
        'Dzwonię, żeby *zastrzec kartę*. Nie mogę znaleźć portfela.',
        'Я звоню, чтобы заблокировать карту. Не могу найти кошелёк.',
        'I’m calling to have my card cancelled. I can’t find my wallet.',
      ],
      [
        'Chcę *zastrzec starą kartę* i zapytać o nową.',
        'Я хочу окончательно заблокировать старую карту и узнать про новую.',
        'I’d like to have my old card cancelled and ask about a new one.',
      ],
      [
        'Kiedy znalazłam portfel pod kanapą, przypomniałam sobie, że rano *zastrzegłam kartę*.',
        'Когда я нашла кошелёк под диваном, то вспомнила, что утром уже заблокировала карту.',
        'When I found my wallet under the sofa, I remembered I’d had my card cancelled that morning.',
      ],
    ],
    [
      [
        '*zastrzec kartę* płatniczą',
        'окончательно заблокировать платёжную карту',
        'to have a payment card cancelled',
      ],
      [
        '*zastrzec zgubioną kartę*',
        'окончательно заблокировать потерянную карту',
        'to have a lost card cancelled',
      ],
    ],
    [
      'Zastrzec kartę означает окончательную блокировку карты. О временной блокировке можно спросить Czy mogę czasowo zablokować kartę?',
      'Zastrzec kartę means to have a card cancelled. To ask about a temporary freeze, say Czy mogę czasowo zablokować kartę?',
    ]
  ),
};
