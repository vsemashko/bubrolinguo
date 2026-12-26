import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'nadać paczkę': page(
    [
      'Przekazać paczkę poczcie albo kurierowi, żeby dotarła do adresata.',
      'Передать посылку почте или курьеру для доставки адресату.',
      'To give a parcel to the postal service or a courier for delivery.',
    ],
    [
      ['gdzie *nadać paczkę*?', 'где отправить посылку?', 'where can I send a parcel?'],
      ['jutro *nadam paczkę*', 'завтра отправлю посылку', 'I’ll send the parcel tomorrow'],
      [
        '*nadała paczkę* na poczcie',
        'она отправила посылку на почте',
        'she posted the parcel at the post office',
      ],
      [
        '*nadajemy paczki* codziennie',
        'мы отправляем посылки каждый день',
        'we send parcels every day',
      ],
      ['*nadali dwie paczki*', 'они отправили две посылки', 'they sent two parcels'],
    ],
    [
      [
        'Czy mogę tu *nadać paczkę* bez drukowania etykiety?',
        'Можно здесь отправить посылку без распечатки этикетки?',
        'Can I send a parcel here without printing a label?',
      ],
      [
        'Mama *nadała paczkę* w środę, a w czwartek już ją odebraliśmy.',
        'Мама отправила посылку в среду, а в четверг мы её уже получили.',
        'Mum posted the parcel on Wednesday, and we received it on Thursday.',
      ],
      [
        'Gdy *nadam paczkę*, wyślę ci jej numer.',
        'Когда отправлю посылку, пришлю тебе её номер.',
        'I’ll send you the tracking number once I’ve posted the parcel.',
      ],
    ],
    [
      ['*nadać paczkę* do siostry', 'отправить посылку сестре', 'to send a parcel to one’s sister'],
      ['*nadać paczkę* za granicę', 'отправить посылку за границу', 'to send a parcel abroad'],
    ],
    [
      'На почте часто говорят nadać, в обычном разговоре подойдёт и wysłać. Тот, кто отправляет посылку, называется nadawca.',
      'Nadać is common at the post office. Wysłać works in everyday conversation too. The person sending the parcel is the nadawca.',
    ]
  ),
  'kod odbioru': page(
    [
      'Kod, dzięki któremu można odebrać zamówienie lub otworzyć skrytkę.',
      'Код, с которым можно получить заказ или открыть ячейку.',
      'A code for collecting an order or opening a locker compartment.',
    ],
    [
      ['czekam na *kod odbioru*', 'жду код получения', 'I’m waiting for the collection code'],
      ['nie mam *kodu odbioru*', 'у меня нет кода получения', 'I don’t have a collection code'],
      [
        'wiadomość z *kodem odbioru*',
        'сообщение с кодом получения',
        'a message with the collection code',
      ],
      ['dwa różne *kody odbioru*', 'два разных кода получения', 'two different collection codes'],
    ],
    [
      [
        'Gdzie w aplikacji znajdę *kod odbioru*?',
        'Где в приложении найти код получения?',
        'Where can I find the collection code in the app?',
      ],
      [
        'Sprzedawca poprosił mnie o *kod odbioru* zamówienia.',
        'Продавец попросил у меня код для получения заказа.',
        'The shop assistant asked me for the code to collect my order.',
      ],
      [
        'Dostałam dwie wiadomości z tym samym *kodem odbioru*.',
        'Мне пришли два сообщения с одним и тем же кодом получения.',
        'I got two messages with the same collection code.',
      ],
    ],
    [
      ['wpisać *kod odbioru*', 'ввести код получения', 'to enter a collection code'],
      [
        'wysłać ponownie *kod odbioru*',
        'повторно выслать код получения',
        'to resend a collection code',
      ],
    ],
    [
      'По номеру отправления (numer przesyłki) следят за доставкой. Kod odbioru нужен в момент получения.',
      'Numer przesyłki is the tracking number. Kod odbioru is the code you use at collection.',
    ]
  ),
  'czy mogę to wysłać poleconym': page(
    [
      'Pytanie przy okienku, gdy chcesz wysłać coś listem poleconym.',
      'Так у окошка спрашивают, можно ли отправить что-то заказным письмом.',
      'A question to ask at the counter when you want to send something by registered post.',
    ],
    [
      [
        '*czy mogę to wysłać poleconym*?',
        'можно это отправить заказным письмом?',
        'can I send this by registered post?',
      ],
      [
        '*czy mogę to wysłać listem poleconym*?',
        'можно отправить это заказным письмом?',
        'can I send this as a registered letter?',
      ],
      [
        '*mogę to wysłać poleconym* do Czech?',
        'можно отправить это заказным в Чехию?',
        'can I send this to Czechia by registered post?',
      ],
      [
        '*czy można to wysłać poleconym*?',
        'это можно выслать заказным?',
        'can this go by registered post?',
      ],
    ],
    [
      [
        'Dzień dobry, *czy mogę to wysłać poleconym* do Warszawy?',
        'Здравствуйте, можно отправить это заказным письмом в Варшаву?',
        'Hello, can I send this to Warsaw by registered post?',
      ],
      [
        'Mam już kopertę. *Czy mogę to wysłać poleconym*?',
        'Конверт у меня уже есть. Можно отправить это заказным?',
        'I already have an envelope. Can I send this by registered post?',
      ],
      [
        'A *czy mogę to wysłać poleconym* z potwierdzeniem odbioru?',
        'А можно отправить это заказным с уведомлением о вручении?',
        'Can I send this by registered post with confirmation of receipt?',
      ],
    ],
    [
      ['wysłać *listem poleconym*', 'отправить заказным письмом', 'to send by registered post'],
      ['poproszę *polecony*', 'мне, пожалуйста, заказное', 'registered post, please'],
    ],
    [
      'В разговоре слово listem часто опускают. Форма poleconym остаётся такой же, как в полном варианте listem poleconym.',
      'People often leave out listem at the counter. Poleconym keeps the instrumental ending from listem poleconym.',
    ]
  ),
  'potwierdzenie nadania': page(
    [
      'Dokument, który pokazuje, kiedy poczta lub firma kurierska przyjęła przesyłkę.',
      'Документ, где указано, когда почта или курьерская служба приняли отправление.',
      'A document showing when the postal service or courier accepted an item for delivery.',
    ],
    [
      [
        'poproszę o *potwierdzenie nadania*',
        'дайте, пожалуйста, квитанцию об отправке',
        'could I have proof of posting, please?',
      ],
      [
        'kopia *potwierdzenia nadania*',
        'копия квитанции об отправке',
        'a copy of the proof of posting',
      ],
      ['na *potwierdzeniu nadania*', 'на квитанции об отправке', 'on the proof of posting'],
      [
        'mail z *potwierdzeniem nadania*',
        'письмо с подтверждением отправки',
        'an email with proof of posting',
      ],
    ],
    [
      [
        'Numer listu jest na *potwierdzeniu nadania*.',
        'Номер письма есть на квитанции об отправке.',
        'The tracking number for the letter is on the proof of posting.',
      ],
      [
        'Sklep poprosił o zdjęcie *potwierdzenia nadania* paczki ze zwrotem.',
        'Магазин попросил фото квитанции об отправке посылки с возвратом.',
        'The shop asked for a photo of the proof of posting for the return parcel.',
      ],
      [
        'Czy dostanę *potwierdzenie nadania* na adres mailowy?',
        'Я получу подтверждение отправки по электронной почте?',
        'Will you email me proof of posting?',
      ],
    ],
    [
      [
        'zachować *potwierdzenie nadania*',
        'сохранить квитанцию об отправке',
        'to keep the proof of posting',
      ],
      [
        '*potwierdzenie nadania* listu poleconego',
        'квитанция об отправке заказного письма',
        'proof of posting for a registered letter',
      ],
    ],
    [
      'Nadanie — отправка, odbiór — получение. Слово после potwierdzenie указывает, какое действие подтверждают.',
      'Nadanie means sending and odbiór means receiving. The word after potwierdzenie tells you which event the document confirms.',
    ]
  ),
  'potwierdzenie odbioru': page(
    [
      'Wiadomość lub dokument potwierdzający, że przesyłka dotarła do adresata.',
      'Сообщение или документ о том, что адресат получил отправление.',
      'A message or document confirming that the item reached the recipient.',
    ],
    [
      [
        'list z *potwierdzeniem odbioru*',
        'письмо с уведомлением о вручении',
        'a letter with confirmation of receipt',
      ],
      [
        'czekać na *potwierdzenie odbioru*',
        'ждать уведомления о вручении',
        'to wait for confirmation of receipt',
      ],
      ['brak *potwierdzenia odbioru*', 'нет подтверждения получения', 'no confirmation of receipt'],
      [
        'podpis na *potwierdzeniu odbioru*',
        'подпись на уведомлении о вручении',
        'a signature on the delivery receipt',
      ],
    ],
    [
      [
        'Chciałabym wysłać ten list za *potwierdzeniem odbioru*.',
        'Я хотела бы отправить это письмо с уведомлением о вручении.',
        'I’d like to send this letter with confirmation of receipt.',
      ],
      [
        'Na *potwierdzeniu odbioru* jest data i nazwisko sąsiada.',
        'На уведомлении о вручении стоит дата и фамилия соседа.',
        'The delivery receipt shows the date and my neighbour’s surname.',
      ],
      [
        'Wysłałem dokumenty mailem i poprosiłem o *potwierdzenie odbioru*.',
        'Я отправил документы по электронной почте и попросил подтвердить получение.',
        'I emailed the documents and asked for confirmation of receipt.',
      ],
    ],
    [
      [
        'zwrotne *potwierdzenie odbioru*',
        'уведомление о вручении, которое возвращают отправителю',
        'a return receipt',
      ],
      [
        'podpisać *potwierdzenie odbioru*',
        'подписать уведомление о вручении',
        'to sign a delivery receipt',
      ],
    ],
    [
      'На почте можно услышать и короткое zwrotka. В переписке proszę o potwierdzenie odbioru означает «прошу подтвердить получение».',
      'At the post office you may hear the shorter word zwrotka. In an email, proszę o potwierdzenie odbioru means “please confirm receipt”.',
    ]
  ),
  'za pobraniem': page(
    [
      'Tak mówimy o przesyłce, gdy za zamówienie płacimy dopiero przy odbiorze.',
      'Так говорят о посылке, когда заказ оплачивают при получении.',
      'This describes an order you pay for when you receive it.',
    ],
    [
      ['paczka *za pobraniem*', 'посылка наложенным платежом', 'a cash-on-delivery parcel'],
      [
        'zamówić *za pobraniem*',
        'заказать с оплатой при получении',
        'to order with payment on delivery',
      ],
      [
        'wysyłamy też *za pobraniem*',
        'отправляем и наложенным платежом',
        'we also offer cash on delivery',
      ],
      [
        'ile kosztuje wysyłka *za pobraniem*?',
        'сколько стоит отправка наложенным платежом?',
        'how much is shipping with payment on delivery?',
      ],
    ],
    [
      [
        'Czy mogę zamówić ten fotel *za pobraniem*?',
        'Можно заказать это кресло с оплатой при получении?',
        'Can I pay for this armchair on delivery?',
      ],
      [
        'Mam dla pana przesyłkę *za pobraniem*. Razem osiemdziesiąt złotych.',
        'Вам посылка наложенным платежом. С вас восемьдесят злотых.',
        'I have a cash-on-delivery parcel for you. That’ll be eighty zlotys.',
      ],
      [
        'Wybrałam dostawę *za pobraniem*, bo nie miałam przy sobie karty.',
        'Я выбрала оплату при получении, потому что под рукой не было карты.',
        'I chose to pay on delivery because I didn’t have my card with me.',
      ],
    ],
    [
      [
        'kurier *za pobraniem*',
        'курьерская доставка с оплатой при получении',
        'courier delivery with payment on arrival',
      ],
      ['płatność *za pobraniem*', 'оплата при получении', 'payment on delivery'],
    ],
    [
      'Выражение указывает, когда нужно платить. Чтобы уточнить способ оплаты, спроси Czy mogę zapłacić kartą? — «Можно картой?»',
      'The phrase tells you when payment is due. To ask about the payment method, say Czy mogę zapłacić kartą? (“Can I pay by card?”).',
    ]
  ),
  'kod pocztowy': page(
    [
      'Cyfry w adresie, które pomagają skierować list do właściwego miejsca.',
      'Цифры в адресе, по которым письмо направляют в нужное место.',
      'The part of an address that helps route mail to the right place.',
    ],
    [
      ['jaki jest *kod pocztowy*?', 'какой почтовый индекс?', 'what’s the postcode?'],
      ['szukam *kodu pocztowego*', 'ищу почтовый индекс', 'I’m looking for the postcode'],
      ['błąd w *kodzie pocztowym*', 'ошибка в почтовом индексе', 'an error in the postcode'],
      ['adres z *kodem pocztowym*', 'адрес с почтовым индексом', 'an address with a postcode'],
    ],
    [
      [
        'W formularzu brakuje tylko *kodu pocztowego*.',
        'В бланке не хватает только почтового индекса.',
        'Only the postcode is missing from the form.',
      ],
      [
        'Ta sama ulica ma dwa różne *kody pocztowe*.',
        'У одной и той же улицы два разных почтовых индекса.',
        'The same street has two different postcodes.',
      ],
      [
        'Proszę mi jeszcze raz podyktować *kod pocztowy*.',
        'Продиктуйте мне, пожалуйста, индекс ещё раз.',
        'Could you read out the postcode to me again?',
      ],
    ],
    [
      ['wpisać *kod pocztowy*', 'вписать почтовый индекс', 'to enter a postcode'],
      [
        'sprawdzić *kod pocztowy* ulicy',
        'проверить индекс улицы',
        'to check the postcode for a street',
      ],
    ],
    [
      'В сочетании меняются оба слова. После bez получится bez kodu pocztowego, после z в значении «с» — z kodem pocztowym.',
      'Both words change. Compare bez kodu pocztowego (without a postcode) and z kodem pocztowym (with a postcode).',
    ]
  ),
  etykieta: page(
    [
      'Kartka z danymi przesyłki, którą mocuje się do paczki.',
      'Наклейка или листок с данными отправления на посылке.',
      'A label attached to a parcel with the details needed for delivery.',
    ],
    [
      ['wydrukować *etykietę*', 'распечатать этикетку', 'to print a label'],
      ['wysyłka bez *etykiety*', 'отправка без этикетки', 'shipping without a label'],
      ['kod na *etykiecie*', 'код на этикетке', 'the code on the label'],
      ['paczka z *etykietą*', 'посылка с этикеткой', 'a labelled parcel'],
      ['arkusz *etykiet*', 'лист с наклейками', 'a sheet of labels'],
    ],
    [
      [
        'Przez pomyłkę nakleiłam *etykietę* na drugie pudełko.',
        'Я по ошибке наклеила этикетку на другую коробку.',
        'I stuck the label on the wrong box by mistake.',
      ],
      [
        'Na starej *etykiecie* wciąż widać mój adres.',
        'На старой этикетке всё ещё виден мой адрес.',
        'You can still see my address on the old label.',
      ],
      [
        'Sklep przysłał mi *etykietę* do zwrotu butów.',
        'Магазин прислал мне этикетку для возврата обуви.',
        'The shop sent me a return label for the shoes.',
      ],
    ],
    [
      ['*etykieta* nadawcza', 'этикетка для отправки', 'a shipping label'],
      ['*etykieta* zwrotna', 'этикетка для возврата', 'a return label'],
    ],
    [
      'Вне почты etykieta может означать этикет, например etykieta przy stole — правила поведения за столом.',
      'Outside shipping, etykieta can also mean etiquette, as in etykieta przy stole (table manners).',
    ]
  ),
  'numer przesyłki': page(
    [
      'Numer, po którym można sprawdzić, gdzie jest list lub paczka.',
      'Номер, по которому можно узнать, где сейчас письмо или посылка.',
      'A number you can use to check where a letter or parcel is.',
    ],
    [
      [
        'proszę podać *numer przesyłki*',
        'назовите номер отправления',
        'please give me the tracking number',
      ],
      [
        'nie znam *numeru przesyłki*',
        'я не знаю номера отправления',
        'I don’t know the tracking number',
      ],
      [
        'wiadomość z *numerem przesyłki*',
        'сообщение с номером отправления',
        'a message with the tracking number',
      ],
      [
        'błąd w *numerze przesyłki*',
        'ошибка в номере отправления',
        'a mistake in the tracking number',
      ],
    ],
    [
      [
        'Sprzedawca obiecał przesłać mi *numer przesyłki* wieczorem.',
        'Продавец обещал прислать мне трек-номер вечером.',
        'The seller promised to send me the tracking number this evening.',
      ],
      [
        'Czy *numer przesyłki* jest na tym wydruku?',
        'Номер отправления есть на этой распечатке?',
        'Is the tracking number on this printout?',
      ],
      [
        'Wkleiłem *numer przesyłki* do wyszukiwarki i znalazłem swoją paczkę.',
        'Я вставил трек-номер в строку поиска и нашёл свою посылку.',
        'I pasted the tracking number into the search box and found my parcel.',
      ],
    ],
    [
      ['skopiować *numer przesyłki*', 'скопировать трек-номер', 'to copy a tracking number'],
      [
        'śledzić paczkę po *numerze przesyłki*',
        'отслеживать посылку по номеру отправления',
        'to track a parcel by its tracking number',
      ],
    ],
    [
      'В выражениях numer przesyłki (номер отправления) и numer zamówienia (номер заказа) второе слово стоит в родительном падеже.',
      'Compare numer przesyłki (tracking number) and numer zamówienia (order number). The second noun is in the genitive.',
    ]
  ),
  skrytka: page(
    [
      'Zamykane miejsce w automacie, w którym czeka paczka.',
      'Закрывающееся отделение в постамате, где лежит посылка.',
      'A lockable compartment in a parcel locker where a parcel waits for collection.',
    ],
    [
      ['otworzyć *skrytkę*', 'открыть ячейку', 'to open a compartment'],
      ['numer *skrytki*', 'номер ячейки', 'the compartment number'],
      ['paczka w *skrytce*', 'посылка в ячейке', 'a parcel in the compartment'],
      [
        'automat z dużą *skrytką*',
        'постамат с большой ячейкой',
        'a locker with a large compartment',
      ],
      ['brak wolnych *skrytek*', 'нет свободных ячеек', 'no compartments available'],
    ],
    [
      [
        'W jednej *skrytce* są aż trzy paczki.',
        'В одной ячейке целых три посылки.',
        'There are three parcels in a single compartment.',
      ],
      [
        'Otworzyłem *skrytkę*, a w środku leżał tylko paragon.',
        'Я открыл ячейку, а внутри лежал только чек.',
        'I opened the compartment and found just a receipt inside.',
      ],
      [
        'Czy można wybrać niżej położoną *skrytkę*?',
        'Можно выбрать ячейку пониже?',
        'Can I choose a compartment lower down?',
      ],
    ],
    [
      ['drzwiczki *skrytki*', 'дверца ячейки', 'the locker door'],
      ['pusta *skrytka*', 'пустая ячейка', 'an empty compartment'],
    ],
    [
      'Paczkomat — весь автомат, skrytka — одна ячейка. Из ячейки — ze skrytki, в ячейке — w skrytce.',
      'Paczkomat is the whole unit. Skrytka is one compartment. Compare ze skrytki (from it) and w skrytce (in it).',
    ]
  ),
  'odebrać paczkę z paczkomatu': page(
    [
      'Pójść do automatu i zabrać przesyłkę, która już tam czeka.',
      'Подойти к постамату и забрать оставленную там посылку.',
      'To go to a parcel locker and collect a delivery that’s waiting there.',
    ],
    [
      [
        'idę *odebrać paczkę z paczkomatu*',
        'иду за посылкой в постамат',
        'I’m off to collect a parcel from the locker',
      ],
      [
        '*odbiorę paczkę z paczkomatu* po pracy',
        'после работы заберу посылку из постамата',
        'I’ll pick up the parcel from the locker after work',
      ],
      [
        '*odebrała paczkę z paczkomatu*',
        'она забрала посылку из постамата',
        'she collected the parcel from the locker',
      ],
      [
        'często *odbieram paczki z paczkomatu*',
        'я часто забираю посылки из постамата',
        'I often collect parcels from a locker',
      ],
    ],
    [
      [
        'Czy możesz po drodze *odebrać paczkę z paczkomatu* przy aptece?',
        'Можешь по пути забрать посылку из постамата у аптеки?',
        'Could you collect a parcel from the locker by the pharmacy on your way?',
      ],
      [
        'W piątek *odebraliśmy paczkę z paczkomatu* tuż przed wyjazdem.',
        'В пятницу мы забрали посылку из постамата прямо перед отъездом.',
        'On Friday we collected the parcel from the locker just before we left.',
      ],
      [
        'Zawsze *odbieram paczkę z paczkomatu* przy okazji spaceru z psem.',
        'Я всегда забираю посылку из постамата, когда гуляю с собакой.',
        'I always pick up my parcel from the locker when I walk the dog.',
      ],
    ],
    [
      [
        '*odebrać paczkę z paczkomatu* pod domem',
        'забрать посылку из постамата у дома',
        'to collect a parcel from the locker by the house',
      ],
      [
        'zdążyć *odebrać paczkę z paczkomatu*',
        'успеть забрать посылку из постамата',
        'to collect a parcel from the locker in time',
      ],
    ],
    [
      'Куда доставили? Do paczkomatu. Откуда забираешь? Z paczkomatu. Место одно, а направление разное.',
      'Do paczkomatu means to the locker. Z paczkomatu means from the locker. Only the preposition changes.',
    ]
  ),
  'punkt odbioru': page(
    [
      'Miejsce, w którym można odebrać zamówienie, na przykład sklep lub kiosk.',
      'Место, где можно забрать заказ, например магазин или киоск.',
      'A place such as a shop or kiosk where you can collect an order.',
    ],
    [
      ['wybrać *punkt odbioru*', 'выбрать пункт выдачи', 'to choose a collection point'],
      ['adres *punktu odbioru*', 'адрес пункта выдачи', 'the collection point address'],
      ['czeka w *punkcie odbioru*', 'ждёт в пункте выдачи', 'it’s waiting at the collection point'],
      ['najbliższe *punkty odbioru*', 'ближайшие пункты выдачи', 'nearby collection points'],
    ],
    [
      [
        'Przy dworcu otwarto nowy *punkt odbioru* paczek.',
        'У вокзала открыли новый пункт выдачи посылок.',
        'A new parcel collection point has opened by the station.',
      ],
      [
        'W soboty ten *punkt odbioru* działa tylko do południa.',
        'По субботам этот пункт выдачи работает только до полудня.',
        'On Saturdays this collection point is only open until noon.',
      ],
      [
        'Czy mogę zmienić *punkt odbioru* po złożeniu zamówienia?',
        'Можно изменить пункт выдачи после оформления заказа?',
        'Can I change the collection point after placing my order?',
      ],
    ],
    [
      ['dostawa do *punktu odbioru*', 'доставка в пункт выдачи', 'delivery to a collection point'],
      ['lista *punktów odbioru*', 'список пунктов выдачи', 'a list of collection points'],
    ],
    [
      'Odbiór — получение, nadanie — отправка. В названии punkt nadania i odbioru указаны обе услуги.',
      'Odbiór means collection and nadanie means sending. A punkt nadania i odbioru offers both services.',
    ]
  ),
  gabaryt: page(
    [
      'Wielkość paczki, od której zależy, w jakiej skrytce się zmieści.',
      'Размер посылки, от которого зависит, в какую ячейку она поместится.',
      'The size of a parcel, which determines which compartment it will fit into.',
    ],
    [
      ['wybrać *gabaryt* paczki', 'выбрать размер посылки', 'to choose a parcel size'],
      ['zmiana *gabarytu*', 'изменение размера', 'a change of size'],
      ['paczka o dużym *gabarycie*', 'крупногабаритная посылка', 'a large parcel'],
      [
        'sprawdzić *gabaryty* kartonu',
        'проверить габариты коробки',
        'to check the dimensions of the box',
      ],
      ['tabela *gabarytów*', 'таблица размеров', 'a size chart'],
    ],
    [
      [
        'Jaki *gabaryt* wybrać dla pudełka po butach?',
        'Какой размер выбрать для коробки из-под обуви?',
        'Which size should I select for a shoebox?',
      ],
      [
        'Dopiero po zapakowaniu prezentu sprawdziłam jego *gabaryty*.',
        'Я проверила размеры подарка только после того, как его упаковала.',
        'I only checked the dimensions of the gift after wrapping it.',
      ],
      [
        'W formularzu można zmienić *gabaryt* paczki jednym kliknięciem.',
        'В форме можно изменить размер посылки одним нажатием.',
        'You can change the parcel size on the form with one click.',
      ],
    ],
    [
      ['najmniejszy *gabaryt*', 'самый маленький размер', 'the smallest size'],
      ['paczki o różnych *gabarytach*', 'посылки разных размеров', 'parcels of different sizes'],
    ],
    [
      'В меню доставки gabaryt — категория размера. Вопрос о конкретных измерениях звучит Jakie są wymiary paczki?',
      'On a delivery form, gabaryt is a size category. Ask Jakie są wymiary paczki? for the actual measurements.',
    ]
  ),
  znaczek: page(
    [
      'Mały kawałek papieru na kopercie lub kartce, który pokazuje, że za wysyłkę zapłacono.',
      'Маленькая бумажная марка на конверте или открытке, которая показывает, что пересылка оплачена.',
      'A small piece of paper on an envelope or postcard showing that postage has been paid.',
    ],
    [
      ['kupić *znaczek*', 'купить марку', 'to buy a stamp'],
      ['kartka bez *znaczka*', 'открытка без марки', 'a postcard without a stamp'],
      ['koperta ze *znaczkiem*', 'конверт с маркой', 'a stamped envelope'],
      ['obrazek na *znaczku*', 'картинка на марке', 'the picture on a stamp'],
      ['zbierać *znaczki*', 'коллекционировать марки', 'to collect stamps'],
    ],
    [
      [
        'Poproszę *znaczek* na pocztówkę do Niemiec.',
        'Дайте, пожалуйста, марку для открытки в Германию.',
        'A stamp for a postcard to Germany, please.',
      ],
      [
        'Na tym *znaczku* jest latarnia morska z naszego miasta.',
        'На этой марке изображён маяк из нашего города.',
        'This stamp shows the lighthouse in our town.',
      ],
      [
        'Dziadek trzyma album ze *znaczkami* na górnej półce.',
        'Дедушка хранит альбом с марками на верхней полке.',
        'Grandpa keeps his stamp album on the top shelf.',
      ],
    ],
    [
      [
        'nakleić *znaczek* na kopertę',
        'наклеить марку на конверт',
        'to put a stamp on an envelope',
      ],
      ['*znaczek* pocztowy', 'почтовая марка', 'a postage stamp'],
    ],
    [
      'Почтовая марка — znaczek pocztowy. Польское marka пригодится, когда речь о бренде или марке машины.',
      'A postage stamp is a znaczek pocztowy. Marka means a brand or a make of car.',
    ]
  ),
  'skrytka się nie otwiera': page(
    [
      'Tak można zgłosić, że drzwiczki automatu pozostają zamknięte.',
      'Так можно сообщить, что дверца постамата остаётся закрытой.',
      'Use this to report that a locker door stays shut.',
    ],
    [
      ['*skrytka się nie otwiera*', 'ячейка не открывается', 'the locker door won’t open'],
      ['ta *skrytka się nie otwiera*', 'эта ячейка не открывается', 'this compartment won’t open'],
      [
        '*skrytka nie chce się otworzyć*',
        'ячейка никак не открывается',
        'the locker door just won’t open',
      ],
      ['*skrytka się nie otworzyła*', 'ячейка не открылась', 'the locker door didn’t open'],
    ],
    [
      [
        'Wpisuję kod, ale *skrytka się nie otwiera*.',
        'Ввожу код, но ячейка не открывается.',
        'I’m entering the code, but the locker door won’t open.',
      ],
      [
        'Dzwonię, bo *skrytka się nie otwiera*, a na ekranie jest napis „Dziękujemy”.',
        'Звоню, потому что ячейка не открывается, а на экране написано «Спасибо».',
        'I’m calling because the locker won’t open and the screen says “Thank you”.',
      ],
      [
        'Kliknęłam „Otwórz ponownie”, ale *skrytka się nie otworzyła*.',
        'Я нажала «Открыть ещё раз», но ячейка не открылась.',
        'I tapped “Open again”, but the compartment didn’t open.',
      ],
    ],
    [
      [
        '*skrytka nadal się nie otwiera*',
        'ячейка по-прежнему не открывается',
        'the locker still won’t open',
      ],
      ['*nie mogę otworzyć skrytki*', 'не могу открыть ячейку', 'I can’t open the compartment'],
    ],
    [
      'Skrytka się nie otwiera описывает саму неполадку. Если говоришь о своих действиях, подойдёт Nie mogę otworzyć skrytki.',
      'Skrytka się nie otwiera describes the fault. To say what you’re trying to do, use Nie mogę otworzyć skrytki.',
    ]
  ),
  'do kiedy mogę odebrać paczkę': page(
    [
      'Pytanie o ostatni dzień lub godzinę, kiedy paczka jeszcze będzie na miejscu.',
      'Вопрос о том, до какого дня или часа посылка будет ждать получателя.',
      'A question about the last day or time you can collect a parcel.',
    ],
    [
      [
        '*do kiedy mogę odebrać paczkę*?',
        'до какого числа можно забрать посылку?',
        'how long do I have to collect the parcel?',
      ],
      [
        '*do kiedy mogę ją odebrać*?',
        'до какого числа я могу её забрать?',
        'how long do I have to pick it up?',
      ],
      [
        '*do kiedy można odebrać przesyłkę*?',
        'до какого числа можно получить отправление?',
        'what’s the deadline for collecting the parcel?',
      ],
      [
        '*do której godziny mogę odebrać paczkę*?',
        'до которого часа можно забрать посылку?',
        'how late can I collect the parcel?',
      ],
    ],
    [
      [
        'Przepraszam, *do kiedy mogę odebrać paczkę* z tego punktu?',
        'Извините, до какого числа можно забрать посылку из этого пункта?',
        'Excuse me, how long do I have to collect my parcel from this point?',
      ],
      [
        'Nie widzę daty na awizie. *Do kiedy mogę odebrać paczkę*?',
        'Не вижу даты на извещении. До какого числа можно забрать посылку?',
        'I can’t see a date on the notice. What’s the last day I can collect my parcel?',
      ],
      [
        'Czy wie pani, *do kiedy mogę odebrać paczkę* po przedłużeniu terminu?',
        'Подскажите, до какого числа я могу забрать посылку после продления?',
        'Do you know how long I have to collect my parcel after the extension?',
      ],
    ],
    [
      [
        '*do kiedy* paczka będzie czekać?',
        'до какого числа посылка будет ждать?',
        'how long will the parcel be held?',
      ],
      [
        '*ile mam czasu na odbiór paczki*?',
        'сколько у меня времени на получение посылки?',
        'how much time do I have to collect the parcel?',
      ],
    ],
    [
      'Kiedy? — «Когда?» Do kiedy? — «До какого числа?» Чтобы уточнить время сегодня, спроси Do której godziny?',
      'Kiedy? asks when. Do kiedy? asks for a deadline. To ask about the latest time today, use Do której godziny?',
    ]
  ),
  'proszę zostawić paczkę u sąsiada': page(
    [
      'Prośba do kuriera, żeby oddał przesyłkę osobie mieszkającej obok.',
      'Просьба к курьеру оставить посылку у человека, который живёт рядом.',
      'A request for the courier to leave the parcel with someone who lives next door.',
    ],
    [
      [
        '*proszę zostawić paczkę u sąsiada*',
        'оставьте, пожалуйста, посылку у соседа',
        'please leave the parcel with my neighbour',
      ],
      [
        '*proszę zostawić ją u sąsiadki*',
        'оставьте её, пожалуйста, у соседки',
        'please leave it with my neighbour',
      ],
      [
        '*proszę zostawić przesyłkę u sąsiadów*',
        'оставьте, пожалуйста, отправление у соседей',
        'please leave the parcel with the neighbours',
      ],
      [
        '*czy może pan zostawić paczkę u sąsiada*?',
        'не могли бы вы оставить посылку у соседа?',
        'could you leave the parcel with my neighbour?',
      ],
    ],
    [
      [
        'Nie ma mnie w domu. *Proszę zostawić paczkę u sąsiada* z parteru.',
        'Меня нет дома. Оставьте, пожалуйста, посылку у соседа с первого этажа.',
        'I’m out. Please leave the parcel with my neighbour on the ground floor.',
      ],
      [
        'Jeśli mnie nie będzie, *proszę zostawić paczkę u sąsiadki* z naprzeciwka.',
        'Если меня не будет, оставьте, пожалуйста, посылку у соседки напротив.',
        'If I’m out, please leave the parcel with my neighbour across the hall.',
      ],
      [
        'W uwagach do zamówienia wpisałam „*Proszę zostawić paczkę u sąsiada*”.',
        'В комментарии к заказу я написала «Оставьте, пожалуйста, посылку у соседа».',
        'In the order notes I wrote “Please leave the parcel with my neighbour.”',
      ],
    ],
    [
      [
        '*zostawić paczkę u sąsiada* spod piątki',
        'оставить посылку у соседа из пятой квартиры',
        'to leave a parcel with the neighbour in flat five',
      ],
      [
        '*zostawić paczkę u sąsiada* za jego zgodą',
        'оставить посылку у соседа с его согласия',
        'to leave a parcel with the neighbour’s permission',
      ],
    ],
    [
      'U sąsiada — у соседа, u sąsiadki — у соседки, u sąsiadów — у соседей. После u здесь нужен родительный падеж.',
      'U takes the genitive. Use u sąsiada for a male neighbour, u sąsiadki for a female neighbour and u sąsiadów for neighbours.',
    ]
  ),
  'przekierować przesyłkę': page(
    [
      'Zmienić miejsce, do którego ma trafić wysłany już list lub paczka.',
      'Изменить место доставки уже отправленного письма или посылки.',
      'To change the destination of a letter or parcel that’s already been sent.',
    ],
    [
      [
        'czy mogę *przekierować przesyłkę*?',
        'я могу перенаправить отправление?',
        'can I redirect the parcel?',
      ],
      [
        '*przekieruję przesyłkę* do punktu',
        'перенаправлю посылку в пункт выдачи',
        'I’ll redirect the parcel to a collection point',
      ],
      [
        '*przekierowali przesyłkę* pod inny adres',
        'они перенаправили отправление на другой адрес',
        'they redirected the parcel to another address',
      ],
      [
        'często *przekierowuję przesyłki*',
        'я часто перенаправляю посылки',
        'I often redirect parcels',
      ],
    ],
    [
      [
        'Dostałam wiadomość, że mogę jeszcze *przekierować przesyłkę*.',
        'Мне пришло сообщение, что я ещё могу перенаправить посылку.',
        'I got a message saying I could still redirect the parcel.',
      ],
      [
        'Na czas remontu *przekierowujemy przesyłki* do biura.',
        'На время ремонта мы перенаправляем посылки в офис.',
        'We’re redirecting parcels to the office during the renovation.',
      ],
      [
        'Po przeprowadzce *przekierowałem przesyłkę* na nowy adres.',
        'После переезда я перенаправил отправление на новый адрес.',
        'After moving house, I redirected the parcel to my new address.',
      ],
    ],
    [
      [
        '*przekierować przesyłkę* do paczkomatu',
        'перенаправить посылку в постамат',
        'to redirect a parcel to a locker',
      ],
      [
        '*przekierować przesyłkę* do innej placówki',
        'перенаправить отправление в другое отделение',
        'to redirect a parcel to another branch',
      ],
    ],
    [
      'Обрати внимание на форму первого лица. Przekieruję — перенаправлю один раз, przekierowuję — перенаправляю сейчас или регулярно.',
      'Compare przekieruję (I’ll redirect it) and przekierowuję (I’m redirecting it now, or I do it regularly).',
    ]
  ),
  'zwrot do nadawcy': page(
    [
      'Przesyłka wraca do osoby lub firmy, która ją wysłała.',
      'Отправление возвращается человеку или компании, которые его выслали.',
      'The item is going back to the person or company that sent it.',
    ],
    [
      [
        'status „*zwrot do nadawcy*”',
        'статус «возврат отправителю»',
        'the status “return to sender”',
      ],
      [
        'powód *zwrotu do nadawcy*',
        'причина возврата отправителю',
        'the reason for the return to sender',
      ],
      [
        'informacja o *zwrocie do nadawcy*',
        'сообщение о возврате отправителю',
        'a return-to-sender notification',
      ],
      [
        'przed *zwrotem do nadawcy*',
        'до возврата отправителю',
        'before the item goes back to the sender',
      ],
    ],
    [
      [
        'Na kopercie ktoś napisał „*Zwrot do nadawcy*”.',
        'На конверте кто-то написал «Возврат отправителю».',
        'Someone wrote “Return to sender” on the envelope.',
      ],
      [
        'Nie było numeru mieszkania i skończyło się *zwrotem do nadawcy*.',
        'Номера квартиры не было, и в итоге отправление вернулось к отправителю.',
        'The flat number was missing, so the item ended up going back to the sender.',
      ],
      [
        'Czy da się jeszcze zatrzymać *zwrot do nadawcy*?',
        'Можно ещё остановить возврат отправителю?',
        'Is there still time to stop the parcel going back to the sender?',
      ],
    ],
    [
      [
        'zlecić *zwrot do nadawcy*',
        'оформить возврат отправителю',
        'to request a return to sender',
      ],
      [
        'data *zwrotu do nadawcy*',
        'дата возврата отправителю',
        'the date the item was returned to the sender',
      ],
    ],
    [
      'Zwrot do nadawcy говорит о том, куда едет отправление. Если речь о возврате денег, пригодится zwrot pieniędzy.',
      'Zwrot do nadawcy describes where the parcel is going. For a refund, use zwrot pieniędzy.',
    ]
  ),
  doręczyć: page(
    [
      'Dostarczyć list, paczkę lub ważne pismo osobie, dla której są przeznaczone.',
      'Доставить письмо, посылку или важный документ тому, кому они адресованы.',
      'To deliver a letter, parcel or important document to the intended recipient.',
    ],
    [
      ['*doręczyć* komuś list', 'вручить кому-то письмо', 'to deliver a letter to someone'],
      ['kurier *doręczy* paczkę', 'курьер доставит посылку', 'the courier will deliver the parcel'],
      [
        'listonoszka *doręczyła* pismo',
        'почтальон вручила документ',
        'the postwoman delivered the document',
      ],
      [
        '*doręczyli* przesyłkę na czas',
        'они доставили отправление вовремя',
        'they delivered the parcel on time',
      ],
      ['kto *doręcza* tu listy?', 'кто здесь разносит письма?', 'who delivers letters here?'],
    ],
    [
      [
        'O której godzinie kurier *doręczy* przesyłkę?',
        'В котором часу курьер доставит посылку?',
        'What time will the courier deliver the parcel?',
      ],
      [
        'Nie udało się *doręczyć* listu, bo adresat się wyprowadził.',
        'Письмо не удалось вручить, потому что адресат переехал.',
        'The letter couldn’t be delivered because the addressee had moved away.',
      ],
      [
        'Pani Ewa od lat *doręcza* pocztę na naszej ulicy.',
        'Пани Эва уже много лет разносит почту на нашей улице.',
        'Ewa has been delivering the post on our street for years.',
      ],
    ],
    [
      [
        '*doręczyć* do rąk własnych',
        'вручить лично в руки',
        'to deliver in person to the addressee',
      ],
      [
        '*doręczyć* przesyłkę adresatowi',
        'вручить отправление адресату',
        'to deliver an item to the addressee',
      ],
    ],
    [
      'Кому? Ставь получателя в дательный падеж. Doręczyć komuś paczkę — доставить кому-то посылку.',
      'The recipient goes in the dative. Doręczyć komuś paczkę means to deliver a parcel to someone.',
    ]
  ),
};
