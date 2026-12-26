import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'kasa samoobsługowa': page(
    [
      'Kasa, przy której klient sam skanuje produkty i za nie płaci.',
      'Касса, на которой покупатель сам сканирует и оплачивает товары.',
      'A checkout where customers scan their own items and pay for them.',
    ],
    [
      ['wolna *kasa samoobsługowa*', 'свободная касса самообслуживания', 'a free self-checkout'],
      [
        'iść do *kasy samoobsługowej*',
        'идти к кассе самообслуживания',
        'to go to the self-checkout',
      ],
      [
        'wybrać *kasę samoobsługową*',
        'выбрать кассу самообслуживания',
        'to choose a self-checkout',
      ],
      [
        'płacić przy *kasie samoobsługowej*',
        'платить на кассе самообслуживания',
        'to pay at the self-checkout',
      ],
      [
        'kolejka do *kas samoobsługowych*',
        'очередь к кассам самообслуживания',
        'the queue for the self-checkouts',
      ],
    ],
    [
      [
        'Przepraszam, czy ta *kasa samoobsługowa* przyjmuje gotówkę?',
        'Извините, эта касса самообслуживания принимает наличные?',
        'Excuse me, does this self-checkout take cash?',
      ],
      [
        'Przy *kasie samoobsługowej* nie mogę znaleźć bułek w menu.',
        'На кассе самообслуживания не могу найти булочки в меню.',
        'I can’t find bread rolls on the self-checkout menu.',
      ],
      [
        'Szarlotka wybrała *kasę samoobsługową*, bo lubi ten dźwięk po każdym produkcie.',
        'Шарлотка выбрала кассу самообслуживания. Ей нравится, как та пикает после каждого товара.',
        'Szarlotka chose the self-checkout because she likes the beep after each item.',
      ],
    ],
    [
      [
        'obsługa *kas samoobsługowych*',
        'сотрудники у касс самообслуживания',
        'self-checkout staff',
      ],
      ['strefa *kas samoobsługowych*', 'зона касс самообслуживания', 'the self-checkout area'],
    ],
    [
      'К кассе идут с do и родительным падежом. Когда уже стоишь у кассы, говорят przy kasie.',
      'Use do kasy for going to the checkout and przy kasie for being at it.',
    ]
  ),
  'czy mogę zapłacić kartą': page(
    [
      'Tak pytasz, czy w tym miejscu przyjmują płatności kartą.',
      'Так спрашивают, принимают ли здесь карты.',
      'A way to ask whether a place takes cards.',
    ],
    [
      ['*czy mogę zapłacić kartą*?', 'можно заплатить картой?', 'can I pay by card?'],
      ['*czy można płacić kartą*?', 'у вас принимают карты?', 'do you take cards?'],
      [
        '*mogę zapłacić kartą* za bilet?',
        'можно оплатить билет картой?',
        'can I pay for the ticket by card?',
      ],
      ['*można kartą*?', 'можно картой?', 'card okay?'],
      [
        '*czy mogę zapłacić kartą* albo BLIK-iem?',
        'можно заплатить картой или через BLIK?',
        'can I pay by card or with BLIK?',
      ],
    ],
    [
      [
        '*Czy mogę zapłacić kartą* za te dwa bukiety?',
        'Можно оплатить картой эти два букета?',
        'Can I pay for these two bouquets by card?',
      ],
      [
        'Przepraszam, *czy mogę zapłacić kartą* u kierowcy?',
        'Извините, у водителя можно заплатить картой?',
        'Excuse me, can I pay the driver by card?',
      ],
      [
        '*Czy mogę zapłacić kartą*, a napiwek zostawić w gotówce?',
        'Можно я заплачу картой, а чаевые оставлю наличными?',
        'Can I pay by card and leave the tip in cash?',
      ],
    ],
    [
      ['*zapłacić kartą* za zakupy', 'оплатить покупки картой', 'to pay for the shopping by card'],
      [
        '*zapłacić kartą* czy gotówką?',
        'заплатить картой или наличными?',
        'pay by card or in cash?',
      ],
    ],
    [
      'Способ оплаты ставят в творительный падеж без предлога. На вопрос «Kartą czy gotówką?» достаточно ответить «Kartą, proszę».',
      'The means of payment takes the instrumental. A natural reply to “Kartą czy gotówką?” is “Kartą, proszę”.',
    ]
  ),
  'zapłacę gotówką': page(
    [
      'Dajesz sprzedawcy banknoty lub monety.',
      'Так говорят, когда собираются расплатиться купюрами или монетами.',
      'Say this when you intend to pay with notes or coins.',
    ],
    [
      ['*zapłacę gotówką*', 'я заплачу наличными', 'I’ll pay in cash'],
      ['*gotówką*, proszę', 'наличными, пожалуйста', 'cash, please'],
      [
        '*zapłacimy gotówką* przy odbiorze',
        'заплатим наличными при получении',
        'we’ll pay cash on collection',
      ],
      ['czy *mogę zapłacić gotówką*?', 'можно оплатить наличными?', 'can I pay in cash?'],
    ],
    [
      [
        'Za kawę *zapłacę gotówką*, mam dokładnie dwanaście złotych.',
        'За кофе заплачу наличными, у меня ровно двенадцать злотых.',
        'I’ll pay cash for the coffee. I have exactly twelve zlotys.',
      ],
      [
        '*Zapłacę gotówką*. Czy ma pan wydać ze stu?',
        'Заплачу наличными. У вас найдётся сдача со ста злотых?',
        'I’ll pay in cash. Have you got change for a hundred?',
      ],
      [
        'Za mój obiad *zapłacę gotówką*, a kolega zapłaci za swój kartą.',
        'За свой обед я заплачу наличными, а коллега за свой заплатит картой.',
        'I’ll pay cash for my lunch and my colleague will pay for his by card.',
      ],
    ],
    [
      ['*zapłacić gotówką* na miejscu', 'заплатить наличными на месте', 'to pay cash on the spot'],
      ['*zapłacić gotówką* za przejazd', 'оплатить поездку наличными', 'to pay the fare in cash'],
    ],
    [
      'По-польски gotówka стоит в единственном числе. В ответе на кассе её форма меняется на gotówką.',
      'Gotówka is a singular noun. When you say how you are paying, use gotówką.',
    ]
  ),
  'płatność zbliżeniowa': page(
    [
      'Płacisz, gdy zbliżysz kartę, telefon albo zegarek do czytnika.',
      'Оплата, при которой карту, телефон или часы подносят к считывателю.',
      'A payment made by holding a card, phone or watch close to a reader.',
    ],
    [
      [
        '*płatność zbliżeniowa* telefonem',
        'бесконтактная оплата телефоном',
        'contactless payment by phone',
      ],
      ['przy *płatności zbliżeniowej*', 'при бесконтактной оплате', 'when paying contactless'],
      [
        'wybrać *płatność zbliżeniową*',
        'выбрать бесконтактную оплату',
        'to choose contactless payment',
      ],
      [
        'terminal do *płatności zbliżeniowych*',
        'терминал для бесконтактных платежей',
        'a contactless payment terminal',
      ],
    ],
    [
      [
        'Czy ten automat obsługuje *płatności zbliżeniowe*?',
        'Этот автомат поддерживает бесконтактную оплату?',
        'Does this machine accept contactless payments?',
      ],
      [
        '*Płatność zbliżeniowa* nie przeszła, więc włożyłam kartę do terminala.',
        'Бесконтактный платёж не прошёл, и я вставила карту в терминал.',
        'The contactless payment didn’t go through, so I inserted my card.',
      ],
      [
        'Rudek odkrył *płatności zbliżeniowe* i teraz nawet za pietruszkę płaci zegarkiem.',
        'Рудек открыл для себя бесконтактную оплату и теперь даже за петрушку платит часами.',
        'Rudek discovered contactless payments and now pays for even a bunch of parsley with his watch.',
      ],
    ],
    [
      ['symbol *płatności zbliżeniowych*', 'значок бесконтактной оплаты', 'the contactless symbol'],
      ['*płatność zbliżeniowa* kartą', 'бесконтактная оплата картой', 'a contactless card payment'],
    ],
    [
      'У кассы проще спросить «Można zbliżeniowo?» — «Можно бесконтактно?»',
      'At the checkout a short “Można zbliżeniowo?” means “Can I pay contactless?”',
    ]
  ),
  'przyłożyć kartę': page(
    [
      'Na chwilę zbliżyć kartę do miejsca, w którym urządzenie ją odczyta.',
      'Ненадолго поднести карту к считывателю.',
      'To briefly hold a card up to a reader.',
    ],
    [
      ['gdzie *przyłożyć kartę*?', 'куда приложить карту?', 'where do I tap my card?'],
      ['proszę *przyłożyć kartę*', 'приложите карту, пожалуйста', 'please tap your card'],
      [
        '*przyłożyłam kartę* do czytnika',
        'я приложила карту к считывателю',
        'I tapped my card on the reader',
      ],
      [
        '*przykładam kartę* za każdym razem',
        'каждый раз прикладываю карту',
        'I tap my card every time',
      ],
      ['*przyłóż kartę* jeszcze raz', 'приложи карту ещё раз', 'tap your card again'],
    ],
    [
      [
        'Czy mogę już *przyłożyć kartę*, czy mam jeszcze poczekać?',
        'Уже можно приложить карту или ещё подождать?',
        'Can I tap my card now or should I wait?',
      ],
      [
        'Kiedy *przyłożyłem kartę* do bramki, zapaliła się zielona strzałka.',
        'Когда я приложил карту к турникету, загорелась зелёная стрелка.',
        'When I tapped my card at the gate, a green arrow lit up.',
      ],
      [
        'Karolina trzy razy *przykładała kartę* do zamka, ale pomyliła piętra.',
        'Каролина трижды прикладывала карту к замку, но она перепутала этажи.',
        'Karolina held her card up to the lock three times, but she was on the wrong floor.',
      ],
    ],
    [
      [
        '*przyłożyć kartę* do terminala',
        'приложить карту к терминалу',
        'to tap a card on the terminal',
      ],
      ['*przyłożyć kartę* do zamka', 'приложить карту к замку', 'to hold a key card to the lock'],
    ],
    [
      'Przyłożyć kartę значит «приложить карту». Если нужно вставить её в терминал, услышишь włożyć kartę.',
      'Przyłożyć kartę means to tap a card. Włożyć kartę means to insert it.',
    ]
  ),
  'mam swoją torbę': page(
    [
      'Tak możesz odpowiedzieć, kiedy przy kasie proponują ci torbę, a masz już własną.',
      'Так можно ответить на предложение взять пакет, если он уже есть с собой.',
      'A way to say you brought a bag when the cashier offers you one.',
    ],
    [
      [
        'nie, dziękuję, *mam swoją torbę*',
        'нет, спасибо, у меня свой пакет',
        'no, thanks, I have my own bag',
      ],
      [
        '*mam własną torbę* na zakupy',
        'у меня своя сумка для покупок',
        'I have my own shopping bag',
      ],
      ['*mam swoją siatkę*', 'у меня есть свой пакет', 'I’ve brought a bag'],
      ['*mamy swoje torby*', 'у нас свои пакеты', 'we have our own bags'],
    ],
    [
      [
        '*Mam swoją torbę* w plecaku, dziękuję.',
        'У меня в рюкзаке свой пакет, спасибо.',
        'I have my own bag in my backpack, thanks.',
      ],
      [
        '*Mam swoją torbę*, ale ten arbuz chyba się do niej nie zmieści.',
        'У меня есть своя сумка, но этот арбуз в неё вряд ли поместится.',
        'I have my own bag, but I doubt this watermelon will fit.',
      ],
      [
        'Proszę nie doliczać reklamówki, *mam swoją torbę* z materiału.',
        'Давайте без пакета, у меня есть своя тканевая сумка.',
        'Please leave the plastic bag off the bill. I have my own cloth bag.',
      ],
    ],
    [
      ['*mam swoją torbę* przy sobie', 'у меня с собой свой пакет', 'I have my own bag with me'],
      ['*mam swoją torbę* na kółkach', 'у меня своя сумка на колёсах', 'I have my own wheeled bag'],
    ],
    [
      'На вопрос «Torbę doliczyć?» можно коротко ответить «Dziękuję, mam swoją». Слово torba уже понятно из вопроса.',
      'A short reply to “Torbę doliczyć?” is “Dziękuję, mam swoją”. The question makes it clear what swoją refers to.',
    ]
  ),
  'poproszę paragon': page(
    [
      'Prośba o wydruk, na którym widać, co było kupione i ile kosztowało.',
      'Просьба дать чек со списком покупок и ценами.',
      'A request for a receipt listing your purchases and their prices.',
    ],
    [
      ['*poproszę paragon*', 'дайте чек, пожалуйста', 'a receipt, please'],
      ['*poproszę o paragon*', 'можно чек, пожалуйста?', 'could I have a receipt, please?'],
      ['*paragon poproszę*', 'чек, пожалуйста', 'the receipt, please'],
      [
        '*poproszę paragon* do torby',
        'положите чек в пакет, пожалуйста',
        'please put the receipt in the bag',
      ],
    ],
    [
      [
        '*Poproszę paragon*, chcemy się podzielić kosztami.',
        'Дайте чек, пожалуйста, мы хотим разделить расходы.',
        'Could I have the receipt? We want to split the cost.',
      ],
      [
        'Za te dwa zeszyty *poproszę osobny paragon*.',
        'На эти две тетради дайте отдельный чек, пожалуйста.',
        'Could I have a separate receipt for these two exercise books?',
      ],
      [
        '*Poproszę o paragon* za wczorajsze zakupy, jeśli jeszcze da się go wydrukować.',
        'Можно чек за вчерашние покупки, если его ещё можно распечатать?',
        'Could I get a receipt for yesterday’s shopping if you can still print one?',
      ],
    ],
    [
      [
        '*poproszę paragon* za paliwo',
        'дайте чек за топливо, пожалуйста',
        'a receipt for the fuel, please',
      ],
      [
        '*poproszę paragon* w wersji papierowej',
        'дайте бумажный чек, пожалуйста',
        'a paper receipt, please',
      ],
    ],
    [
      'Paragon — кассовый чек со списком товаров. На вопрос «Potwierdzenie?» кассир обычно предлагает ещё и подтверждение оплаты с терминала.',
      'A paragon is an itemised receipt. A cashier asking “Potwierdzenie?” is usually offering the card terminal slip as well.',
    ]
  ),
  kasjer: page(
    [
      'Osoba, która przyjmuje pieniądze w kasie sklepu, kina albo na dworcu.',
      'Человек, который принимает оплату в кассе магазина, кинотеатра или вокзала.',
      'Someone who takes payments at a checkout or ticket office.',
    ],
    [
      ['*kasjer* w sklepie', 'кассир в магазине', 'a shop cashier'],
      ['zapytać *kasjera* o cenę', 'спросить у кассира цену', 'to ask the cashier for the price'],
      ['podać *kasjerowi* kartę', 'передать кассиру карту', 'to hand the cashier a card'],
      ['rozmawiać z *kasjerem*', 'говорить с кассиром', 'to speak to the cashier'],
      ['dwaj *kasjerzy*', 'два кассира', 'two cashiers'],
    ],
    [
      [
        '*Kasjer* zauważył, że w koszyku został jeszcze słoik miodu.',
        'Кассир заметил, что в корзинке осталась ещё банка мёда.',
        'The cashier noticed there was still a jar of honey in the basket.',
      ],
      [
        'Na dworcu zapytałam *kasjera*, z którego peronu odjeżdża mój pociąg.',
        'На вокзале я спросила кассира, с какой платформы отправляется мой поезд.',
        'At the station I asked the ticket clerk which platform my train left from.',
      ],
      [
        'W kinie powiedziałem *kasjerowi*, że chcę siedzieć daleko od swojej klasy.',
        'В кинотеатре я сказал кассиру, что хочу сидеть подальше от своего класса.',
        'At the cinema I told the ticket clerk I wanted to sit far away from my classmates.',
      ],
    ],
    [
      ['praca *kasjera*', 'работа кассира', 'a cashier’s job'],
      ['poprosić *kasjera* o pomoc', 'попросить кассира о помощи', 'to ask the cashier for help'],
    ],
    [
      'О женщине обычно говорят kasjerka. К самому кассиру удобно обратиться «Przepraszam…».',
      'A female cashier is usually called a kasjerka. To get a cashier’s attention, say “Przepraszam…”.',
    ]
  ),
  skaner: page(
    [
      'Urządzenie, które odczytuje kod albo robi cyfrową kopię dokumentu.',
      'Устройство, которое считывает код или делает цифровую копию документа.',
      'A device that reads a code or makes a digital copy of a document.',
    ],
    [
      ['*skaner* przy kasie', 'сканер у кассы', 'the scanner at the checkout'],
      ['użyć *skanera*', 'воспользоваться сканером', 'to use the scanner'],
      [
        'przesunąć kod nad *skanerem*',
        'провести штрихкодом над сканером',
        'to pass the barcode over the scanner',
      ],
      [
        'położyć dokument na *skanerze*',
        'положить документ на сканер',
        'to put a document on the scanner',
      ],
      ['dwa *skanery*', 'два сканера', 'two scanners'],
    ],
    [
      [
        'Proszę obrócić pudełko kodem w stronę *skanera*.',
        'Поверните коробку штрихкодом к сканеру, пожалуйста.',
        'Please turn the box so the barcode faces the scanner.',
      ],
      [
        'W bibliotece pani odczytała numer mojej karty małym *skanerem*.',
        'В библиотеке сотрудница считала номер моей карты маленьким сканером.',
        'At the library the librarian used a small scanner to read my card number.',
      ],
      [
        'Kto zostawił zdjęcie kota w biurowym *skanerze*?',
        'Кто оставил фото кота в офисном сканере?',
        'Who left a photo of a cat in the office scanner?',
      ],
    ],
    [
      ['ręczny *skaner*', 'ручной сканер', 'a handheld scanner'],
      ['*skaner* kodów kreskowych', 'сканер штрихкодов', 'a barcode scanner'],
    ],
    [
      'Для считывателя кодов есть и другое название — czytnik kodów. Польское skaner пишется с одной n.',
      'Czytnik kodów is another name for a code reader. Polish skaner has one n.',
    ]
  ),
  banknot: page(
    [
      'Papierowy pieniądz z wydrukowaną kwotą, na przykład dziesięć albo dwadzieścia złotych.',
      'Бумажные деньги с указанным номиналом, например десять или двадцать злотых.',
      'A piece of paper money with its value printed on it, such as a ten- or twenty-zloty note.',
    ],
    [
      ['*banknot* dwudziestozłotowy', 'купюра в двадцать злотых', 'a twenty-zloty note'],
      ['numer *banknotu*', 'номер купюры', 'the serial number of a banknote'],
      ['zapłacić jednym *banknotem*', 'заплатить одной купюрой', 'to pay with a single note'],
      ['portret na *banknocie*', 'портрет на банкноте', 'the portrait on a banknote'],
      ['pięć *banknotów*', 'пять купюр', 'five notes'],
    ],
    [
      [
        'Czy może mi pani rozmienić ten *banknot*?',
        'Вы не могли бы разменять мне эту купюру?',
        'Could you break this note for me?',
      ],
      [
        'Na dnie torby znalazłam stary *banknot* z wakacji w Czechach.',
        'На дне сумки я нашла старую купюру из поездки в Чехию.',
        'At the bottom of my bag I found an old banknote from my holiday in Czechia.',
      ],
      [
        'Biletomat przyjmuje monety, ale nie przyjmuje *banknotów*.',
        'Автомат по продаже билетов принимает монеты, но не купюры.',
        'The ticket machine takes coins but not notes.',
      ],
    ],
    [
      ['rozmienić *banknot*', 'разменять купюру', 'to break a note'],
      [
        '*banknot* o nominale stu złotych',
        'банкнота номиналом сто злотых',
        'a banknote worth a hundred zlotys',
      ],
    ],
    [
      'О купюре в сто злотых в разговоре часто говорят stówka. А вопрос «Ma pan drobne?» означает «У вас есть мелочь?»',
      'Stówka is a common informal name for a hundred-zloty note. “Ma pan drobne?” means “Have you got any change?”',
    ]
  ),
  reklamówka: page(
    [
      'Cienka torba z folii, do której pakuje się zakupy.',
      'Тонкий полиэтиленовый пакет для покупок.',
      'A thin plastic bag for carrying shopping.',
    ],
    [
      ['duża *reklamówka*', 'большой пакет', 'a large plastic bag'],
      ['bez *reklamówki*', 'без пакета', 'without a plastic bag'],
      ['dokupić *reklamówkę*', 'докупить пакет', 'to buy a plastic bag as well'],
      [
        'nieść zakupy w *reklamówce*',
        'нести покупки в пакете',
        'to carry shopping in a plastic bag',
      ],
      ['pełno *reklamówek*', 'полно пакетов', 'lots of plastic bags'],
    ],
    [
      [
        'Czy doliczyć pani *reklamówkę* do zakupów?',
        'Вам добавить пакет к покупкам?',
        'Would you like me to add a plastic bag to your bill?',
      ],
      [
        'Na schodach pękła mi *reklamówka* i pomarańcze wróciły na parter.',
        'На лестнице у меня порвался пакет, и апельсины скатились обратно на первый этаж.',
        'My bag split on the stairs and the oranges rolled back down to the ground floor.',
      ],
      [
        'W tej *reklamówce* są mokre stroje po basenie.',
        'В этом пакете мокрые купальники после бассейна.',
        'That plastic bag has the wet swimsuits from the pool in it.',
      ],
    ],
    [
      ['*reklamówka* z uchwytami', 'пакет с ручками', 'a plastic bag with handles'],
      ['*reklamówka* pełna jabłek', 'пакет, полный яблок', 'a plastic bag full of apples'],
    ],
    [
      'В магазине reklamówka — пакет, а reklamacja — претензия к товару. В разговоре о телевидении reklamówka может означать рекламный ролик.',
      'In a shop, reklamówka means a plastic bag and reklamacja is a complaint. When people talk about TV, reklamówka can also mean a commercial.',
    ]
  ),
  'zeskanować kod kreskowy': page(
    [
      'Odczytać skanerem kod złożony z czarnych pasków.',
      'Считать сканером код из чёрных полосок.',
      'To use a scanner to read a code made up of black bars.',
    ],
    [
      [
        '*zeskanować kod kreskowy* z opakowania',
        'отсканировать штрихкод с упаковки',
        'to scan the barcode on the packaging',
      ],
      ['*zeskanuj kod kreskowy*', 'отсканируй штрихкод', 'scan the barcode'],
      [
        '*zeskanowałem kod kreskowy* dwa razy',
        'я дважды отсканировал штрихкод',
        'I scanned the barcode twice',
      ],
      [
        'aplikacja *skanuje kod kreskowy*',
        'приложение сканирует штрихкод',
        'the app is scanning the barcode',
      ],
      [
        '*zeskanujemy kod kreskowy* z biletu',
        'отсканируем штрихкод с билета',
        'we’ll scan the barcode on the ticket',
      ],
    ],
    [
      [
        'Nie mogę *zeskanować kodu kreskowego*, bo folia się marszczy.',
        'Не могу отсканировать штрихкод, плёнка мнётся.',
        'I can’t scan the barcode because the plastic film is wrinkled.',
      ],
      [
        'Wystarczyło *zeskanować kod kreskowy* i na ekranie pojawił się skład jogurtu.',
        'Стоило отсканировать штрихкод, и на экране появился состав йогурта.',
        'As soon as I scanned the barcode, the ingredients of the yoghurt appeared on the screen.',
      ],
      [
        'Przy wejściu pracownik *zeskanował kod kreskowy* z mojego biletu na koncert.',
        'На входе сотрудник отсканировал штрихкод с моего билета на концерт.',
        'At the entrance a member of staff scanned the barcode on my concert ticket.',
      ],
    ],
    [
      [
        '*zeskanować kod kreskowy* z ekranu',
        'отсканировать штрихкод с экрана',
        'to scan a barcode on a screen',
      ],
      [
        'ponownie *zeskanować kod kreskowy*',
        'повторно отсканировать штрихкод',
        'to scan a barcode again',
      ],
    ],
    [
      'Kreska — чёрточка. На упаковке ищут kod kreskowy. Квадратный код из маленьких точек называют kod QR.',
      'Kreska is a short line. The striped code is a kod kreskowy. The square code made of little dots is a kod QR.',
    ]
  ),
  anulować: page(
    [
      'Cofnąć coś, co już wpisano albo zamówiono.',
      'Отменить то, что уже внесли в список или заказали.',
      'To cancel an order or remove an item that has already been entered.',
    ],
    [
      [
        '*anulować* pozycję na kasie',
        'аннулировать позицию на кассе',
        'to void an item at the till',
      ],
      ['*anuluję* zamówienie', 'я отменяю заказ', 'I’m cancelling the order'],
      ['*anuluj* ostatni krok', 'отмени последнее действие', 'undo the last step'],
      ['kasjer *anulował* zakup', 'кассир отменил покупку', 'the cashier voided the purchase'],
      ['*anulowaliśmy* rezerwację', 'мы отменили бронь', 'we cancelled the reservation'],
    ],
    [
      [
        'Proszę *anulować* tę drugą kawę, zamawiałam tylko jedną.',
        'Уберите, пожалуйста, второй кофе, я заказывала только один.',
        'Please take off the second coffee. I only ordered one.',
      ],
      [
        'Sklep *anulował* zamówienie, bo zabrakło mojego rozmiaru.',
        'Магазин отменил заказ, потому что моего размера не осталось.',
        'The shop cancelled my order because my size was out of stock.',
      ],
      [
        'Kliknęłam „*Anuluj*” i wróciłam do koszyka.',
        'Я нажала «Отмена» и вернулась в корзину.',
        'I clicked “Cancel” and went back to my basket.',
      ],
    ],
    [
      ['*anulować* transakcję', 'отменить операцию', 'to cancel a transaction'],
      ['*anulować* bilet', 'аннулировать билет', 'to cancel a ticket'],
    ],
    [
      'Про заказ обычно говорят anulować zamówienie. Чтобы отменить встречу, пригодится odwołać spotkanie.',
      'Use anulować zamówienie to cancel an order. For calling off a meeting, a common phrase is odwołać spotkanie.',
    ]
  ),
  'karta stałego klienta': page(
    [
      'Karta sklepu dla osób, które często robią tam zakupy. Można na niej zbierać punkty.',
      'Карта магазина для постоянных покупателей. На ней можно копить баллы.',
      'A card for regular customers of a shop, often used to collect points.',
    ],
    [
      ['moja *karta stałego klienta*', 'моя карта постоянного покупателя', 'my loyalty card'],
      [
        'numer *karty stałego klienta*',
        'номер карты постоянного покупателя',
        'a loyalty card number',
      ],
      [
        'pokazać *kartę stałego klienta*',
        'показать карту постоянного покупателя',
        'to show your loyalty card',
      ],
      ['z *kartą stałego klienta*', 'с картой постоянного покупателя', 'with a loyalty card'],
      [
        'punkty na *karcie stałego klienta*',
        'баллы на карте постоянного покупателя',
        'points on a loyalty card',
      ],
    ],
    [
      [
        'Czy ma pani *kartę stałego klienta* albo aplikację?',
        'У вас есть карта постоянного покупателя или приложение?',
        'Do you have a loyalty card or the app?',
      ],
      [
        'Z *kartą stałego klienta* ta kawa jest dziś o pięć złotych tańsza.',
        'С картой постоянного покупателя этот кофе сегодня на пять злотых дешевле.',
        'With a loyalty card this coffee costs five zlotys less today.',
      ],
      [
        'Znalazłam w portfelu *kartę stałego klienta* księgarni, której już nie ma.',
        'Я нашла в кошельке карту постоянного покупателя книжного магазина, которого уже нет.',
        'I found a loyalty card in my wallet for a bookshop that no longer exists.',
      ],
    ],
    [
      [
        'założyć *kartę stałego klienta*',
        'оформить карту постоянного покупателя',
        'to sign up for a loyalty card',
      ],
      [
        'zeskanować *kartę stałego klienta*',
        'отсканировать карту постоянного покупателя',
        'to scan a loyalty card',
      ],
    ],
    [
      'В этом выражении меняется только karta. Слова stałego klienta отвечают на вопрос «чья?» и сохраняют форму.',
      'Only karta changes here. Stałego klienta tells you whose card it is and keeps the same form.',
    ]
  ),
  'na półce była inna cena': page(
    [
      'Mówisz tak, gdy przy towarze w sklepie widniała inna kwota niż przy kasie.',
      'Так можно сказать, если цена на полке отличается от суммы, которую пробили на кассе.',
      'Say this when the price on the shelf was different from the one at the checkout.',
    ],
    [
      [
        'przepraszam, *na półce była inna cena*',
        'извините, на полке была другая цена',
        'excuse me, the shelf price was different',
      ],
      ['*na półce jest inna cena*', 'на полке другая цена', 'the price on the shelf is different'],
      [
        '*na półce była niższa cena*',
        'на полке цена была ниже',
        'the price on the shelf was lower',
      ],
      [
        '*cena na półce była inna* niż na paragonie',
        'на полке цена была другой, чем в чеке',
        'the shelf price differed from the price on the receipt',
      ],
    ],
    [
      [
        'Przepraszam, *na półce była inna cena*. Czy możemy to sprawdzić?',
        'Извините, на полке была другая цена. Можем проверить?',
        'Excuse me, the price on the shelf was different. Could we check?',
      ],
      [
        'Za ten sok zapłaciłem osiem złotych, a *na półce była inna cena*.',
        'За этот сок я заплатил восемь злотых, а на полке была другая цена.',
        'I paid eight zlotys for this juice, but the shelf price was different.',
      ],
      [
        '*Na półce była inna cena*, bo spojrzałam na etykietę pod sąsiednim słoikiem.',
        'На полке была другая цена, потому что я посмотрела на ценник под соседней банкой.',
        'The price on the shelf was different because I looked at the label under the next jar.',
      ],
    ],
    [
      [
        'chyba *na półce była inna cena*',
        'кажется, на полке была другая цена',
        'I think the shelf price was different',
      ],
      [
        '*na półce była inna cena* niż tutaj',
        'на полке была другая цена, чем здесь',
        'the shelf price was different from the price here',
      ],
    ],
    [
      'Półka означает «полка». В сочетании na półce буква k меняется на c. Ценник на полке часто называют cenówka.',
      'Półka means “shelf”. The k changes to c in na półce. A price label on a shelf is often called a cenówka.',
    ]
  ),
  'dowód zakupu': page(
    [
      'Coś, co pokazuje, gdzie i kiedy kupiono daną rzecz. Może to być na przykład paragon.',
      'То, что подтверждает, где и когда купили вещь. Например, кассовый чек.',
      'Something showing where and when an item was bought, such as a receipt.',
    ],
    [
      [
        '*dowód zakupu* telefonu',
        'подтверждение покупки телефона',
        'proof of purchase for a phone',
      ],
      ['szukać *dowodu zakupu*', 'искать подтверждение покупки', 'to look for proof of purchase'],
      ['dołączyć *dowód zakupu*', 'приложить подтверждение покупки', 'to attach proof of purchase'],
      ['z *dowodem zakupu*', 'с подтверждением покупки', 'with proof of purchase'],
      [
        'data na *dowodzie zakupu*',
        'дата на документе о покупке',
        'the date on the proof of purchase',
      ],
    ],
    [
      [
        'Co mogę pokazać jako *dowód zakupu*, jeśli zgubiłam paragon?',
        'Чем я могу подтвердить покупку, если потеряла чек?',
        'What can I show as proof of purchase if I’ve lost the receipt?',
      ],
      [
        'Sprzedawca poprosił mnie o zdjęcie *dowodu zakupu*.',
        'Продавец попросил меня прислать фотографию документа о покупке.',
        'The seller asked me for a photo of my proof of purchase.',
      ],
      [
        'W jednym folderze trzymam instrukcje i *dowody zakupu* sprzętu.',
        'В одной папке у меня лежат инструкции и документы о покупке техники.',
        'I keep the manuals and proofs of purchase for my appliances in one folder.',
      ],
    ],
    [
      ['zachować *dowód zakupu*', 'сохранить подтверждение покупки', 'to keep proof of purchase'],
      [
        'poprosić o *dowód zakupu*',
        'попросить подтвердить покупку',
        'to ask for proof of purchase',
      ],
    ],
    [
      'Dowód меняет значение в зависимости от соседнего слова. Dowód osobisty — удостоверение личности, а dowód zakupu подтверждает покупку.',
      'The next word changes the meaning of dowód. A dowód osobisty is an ID card, and dowód zakupu means proof of purchase.',
    ]
  ),
  'złożyć reklamację': page(
    [
      'Oficjalnie zgłosić sprzedawcy lub firmie, że z produktem albo usługą jest coś nie tak.',
      'Официально сообщить продавцу или компании о проблеме с товаром или услугой.',
      'To make a formal complaint to a seller or company about a product or service.',
    ],
    [
      ['gdzie *złożyć reklamację*?', 'куда подать претензию?', 'where can I make a complaint?'],
      [
        'chciałabym *złożyć reklamację*',
        'я хотела бы подать претензию',
        'I’d like to make a complaint',
      ],
      [
        '*złożyliśmy reklamację* na buty',
        'мы подали претензию по поводу обуви',
        'we made a complaint about the shoes',
      ],
      [
        '*składam reklamację* po raz drugi',
        'подаю претензию второй раз',
        'I’m making a complaint for the second time',
      ],
      ['*złożę reklamację* jutro', 'подам претензию завтра', 'I’ll make a complaint tomorrow'],
    ],
    [
      [
        'Chciałbym *złożyć reklamację*, bo w nowych spodniach pękł szew.',
        'Хочу подать претензию, потому что на новых брюках разошёлся шов.',
        'I’d like to make a complaint because a seam has split on my new trousers.',
      ],
      [
        'Czy mogę *złożyć reklamację* przez formularz na stronie?',
        'Можно подать претензию через форму на сайте?',
        'Can I make a complaint using the form on the website?',
      ],
      [
        'Gdy trzeci raz przyszedł ten sam rachunek, Karolina *złożyła reklamację*.',
        'Когда в третий раз пришёл один и тот же счёт, Каролина подала претензию.',
        'When the same bill came for the third time, Karolina made a complaint.',
      ],
    ],
    [
      [
        '*złożyć reklamację* na piśmie',
        'подать письменную претензию',
        'to make a complaint in writing',
      ],
      [
        '*złożyć reklamację* w sklepie',
        'подать претензию в магазине',
        'to make a complaint in the shop',
      ],
    ],
    [
      'Reklamacja связана с проблемой в товаре или услуге. Если вещь просто разонравилась, о возврате можно спросить «Czy mogę to zwrócić?».',
      'A reklamacja concerns a problem with goods or a service. If you have changed your mind, you can ask “Czy mogę to zwrócić?”',
    ]
  ),
  'zwrócić towar': page(
    [
      'Oddać do sklepu rzecz kupioną wcześniej.',
      'Отдать в магазин купленную ранее вещь.',
      'To take or send an item back to the shop where you bought it.',
    ],
    [
      ['chcę *zwrócić towar*', 'я хочу вернуть товар', 'I want to return an item'],
      [
        '*zwróciłam towar* w sklepie',
        'я вернула товар в магазине',
        'I returned the item in the shop',
      ],
      ['*zwrócę towar* pocztą', 'верну товар по почте', 'I’ll return the item by post'],
      [
        '*zwracamy towar* do sklepu',
        'мы возвращаем товар в магазин',
        'we’re returning the goods to the shop',
      ],
      ['czy można *zwrócić ten towar*?', 'можно вернуть этот товар?', 'can this item be returned?'],
    ],
    [
      [
        'Czy tutaj można *zwrócić towar* kupiony przez internet?',
        'Сюда можно вернуть товар, купленный через интернет?',
        'Can I return an item bought online here?',
      ],
      [
        '*Zwróciłem towar*, bo w pudełku były dwa lewe buty.',
        'Я вернул товар, потому что в коробке лежало два левых ботинка.',
        'I returned the item because the box contained two left shoes.',
      ],
      [
        'Pani przy kasie pokazała mi, gdzie *zwrócić towar* bez kolejki.',
        'Кассир показала мне, где можно вернуть товар без очереди.',
        'The cashier showed me where to return the item without queuing.',
      ],
    ],
    [
      ['*zwrócić towar* osobiście', 'вернуть товар лично', 'to return an item in person'],
      ['*zwrócić wadliwy towar*', 'вернуть товар с дефектом', 'to return faulty goods'],
    ],
    [
      'Кто что возвращает? Покупатель может zwrócić towar, а магазин — zwrócić pieniądze.',
      'The customer can zwrócić towar, return an item. The shop can zwrócić pieniądze, refund the money.',
    ]
  ),
  'czy mogę to wymienić': page(
    [
      'Chcesz oddać jedną rzecz, a w zamian dostać inną. Pytasz, czy jest to możliwe.',
      'Так спрашивают, можно ли вместо одной вещи взять другую.',
      'A way to ask if you can give one item back and get another in its place.',
    ],
    [
      ['*czy mogę to wymienić*?', 'можно это обменять?', 'can I exchange this?'],
      [
        '*czy mogę to wymienić* na większe?',
        'можно обменять это на размер побольше?',
        'can I exchange this for a larger one?',
      ],
      [
        '*czy mogę to wymienić* na inny kolor?',
        'можно обменять это на другой цвет?',
        'can I exchange this for a different colour?',
      ],
      ['*czy można to wymienić* tutaj?', 'это можно обменять здесь?', 'can I exchange this here?'],
    ],
    [
      [
        'To prezent, ale mam już taki kubek. *Czy mogę to wymienić*?',
        'Это подарок, но у меня уже есть такая кружка. Можно её обменять?',
        'It was a present, but I already have a mug like this. Can I exchange it?',
      ],
      [
        '*Czy mogę to wymienić* na model z dłuższym kablem?',
        'Можно обменять это на модель с более длинным проводом?',
        'Can I exchange this for a model with a longer cable?',
      ],
      [
        'W domu zauważyłam rysę. *Czy mogę to wymienić* na drugi egzemplarz?',
        'Дома я заметила царапину. Можно обменять это на другой экземпляр?',
        'I noticed a scratch at home. Can I exchange this for another one?',
      ],
    ],
    [
      [
        '*czy mogę to wymienić* bez paragonu?',
        'можно это обменять без чека?',
        'can I exchange this without a receipt?',
      ],
      [
        '*czy mogę to wymienić* na miejscu?',
        'можно это обменять на месте?',
        'can I exchange this here and now?',
      ],
    ],
    [
      'Чтобы уточнить, на что хочешь обменять вещь, добавь na и винительный падеж. Например, na inną parę.',
      'Use na and the accusative to say what you want instead. For example, na inną parę means “for another pair”.',
    ]
  ),
  'zwrot na kartę': page(
    [
      'Sklep oddaje pieniądze na kartę, którą opłacono zakupy.',
      'Магазин возвращает деньги на карту, которой оплатили покупку.',
      'The shop refunds the money to the card used for the purchase.',
    ],
    [
      [
        'poproszę *zwrot na kartę*',
        'оформите возврат на карту, пожалуйста',
        'a refund to my card, please',
      ],
      [
        'czekam na *zwrot na kartę*',
        'жду возврата денег на карту',
        'I’m waiting for a refund to my card',
      ],
      [
        'potwierdzenie *zwrotu na kartę*',
        'подтверждение возврата на карту',
        'confirmation of a card refund',
      ],
      [
        'kiedy dostanę *zwrot na kartę*?',
        'когда я получу возврат на карту?',
        'when will the refund reach my card?',
      ],
    ],
    [
      [
        'Wolę *zwrot na kartę*, bo rzadko noszę przy sobie gotówkę.',
        'Предпочитаю возврат на карту, я редко ношу с собой наличные.',
        'I’d prefer a refund to my card because I rarely carry cash.',
      ],
      [
        'Sklep potwierdził *zwrot na kartę*, ale jeszcze nie widzę pieniędzy na koncie.',
        'Магазин подтвердил возврат на карту, но денег на счёте я пока не вижу.',
        'The shop confirmed the card refund, but the money isn’t in my account yet.',
      ],
      [
        'Czy mogę dostać *zwrot na kartę* zamiast bonu do sklepu?',
        'Можно получить деньги обратно на карту вместо подарочного сертификата магазина?',
        'Could I have a refund to my card instead of a store voucher?',
      ],
    ],
    [
      ['wybrać *zwrot na kartę*', 'выбрать возврат на карту', 'to choose a refund to your card'],
      ['zrobić *zwrot na kartę*', 'оформить возврат на карту', 'to issue a card refund'],
    ],
    [
      'Сравни две формы. При оплате говорят płacę kartą, а при возврате — zwrot na kartę.',
      'Use the instrumental in płacę kartą, “I’m paying by card”, and the accusative in zwrot na kartę, “a refund to my card”.',
    ]
  ),
};
