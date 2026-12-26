import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'czy ogłoszenie jest aktualne': page(
    [
      'Tak pytasz, czy wciąż można wynająć mieszkanie z ogłoszenia.',
      'Так спрашивают, можно ли ещё снять квартиру из объявления.',
      'Ask this to find out if the flat in an advert is still available.',
    ],
    [
      [
        '*czy ogłoszenie jest aktualne*?',
        'объявление ещё актуально?',
        'is the listing still active?',
      ],
      [
        '*czy to ogłoszenie jest jeszcze aktualne*?',
        'это объявление ещё актуально?',
        'is this listing still active?',
      ],
      [
        'chcę zapytać, *czy ogłoszenie jest aktualne*',
        'хочу спросить, актуально ли объявление',
        'I’d like to ask if the listing is still active',
      ],
      ['*czy oferta jest nadal aktualna*?', 'предложение ещё в силе?', 'is the offer still open?'],
    ],
    [
      [
        'Dzień dobry, *czy ogłoszenie jest aktualne*? Chodzi mi o pokój przy parku.',
        'Здравствуйте, объявление ещё актуально? Я насчёт комнаты у парка.',
        'Hello, is the listing still active? I’m asking about the room by the park.',
      ],
      [
        'Napisałam do właścicielki, żeby sprawdzić, *czy ogłoszenie jest jeszcze aktualne*.',
        'Я написала хозяйке, чтобы узнать, актуально ли ещё объявление.',
        'I wrote to the landlady to check if the flat was still available.',
      ],
      [
        'Przepraszam, *czy ogłoszenie o wynajmie garażu jest aktualne*?',
        'Извините, объявление о сдаче гаража ещё актуально?',
        'Excuse me, is the garage you advertised still available to rent?',
      ],
    ],
    [
      [
        '*czy ogłoszenie z wczoraj jest aktualne*?',
        'вчерашнее объявление ещё актуально?',
        'is yesterday’s listing still active?',
      ],
      [
        '*czy ogłoszenie o pokoju jest aktualne*?',
        'комната из объявления ещё свободна?',
        'is the advertised room still available?',
      ],
    ],
    [
      'Согласуй окончание с названием объявления. Ogłoszenie jest aktualne, а oferta jest aktualna.',
      'The ending changes with the noun. Say ogłoszenie jest aktualne or oferta jest aktualna.',
    ]
  ),
  wynajem: page(
    [
      'Ktoś daje drugiej osobie mieszkanie, pokój albo sprzęt do używania za opłatą.',
      'Один человек за плату даёт другому пользоваться квартирой, комнатой или техникой.',
      'Someone lets another person use a flat, room or equipment for a fee.',
    ],
    [
      ['mieszkanie na *wynajem*', 'квартира в аренду', 'a flat to let'],
      ['koszt *wynajmu* pokoju', 'стоимость аренды комнаты', 'the cost of renting a room'],
      ['zająć się *wynajmem* mieszkań', 'заняться сдачей квартир', 'to start letting flats'],
      [
        'myśleć o *wynajmie* garażu',
        'подумывать об аренде гаража',
        'to think about renting a garage',
      ],
      ['warunki *wynajmu* mieszkania', 'условия аренды квартиры', 'terms for renting a flat'],
    ],
    [
      [
        'Ile kosztuje *wynajem* takiego mieszkania we Wrocławiu?',
        'Сколько стоит снять такую квартиру во Вроцлаве?',
        'How much does a flat like this cost to rent in Wrocław?',
      ],
      [
        'Szukamy małego domu na *wynajem* od września do czerwca.',
        'Хотим снять небольшой дом с сентября по июнь.',
        'We’re looking for a small house to rent from September to June.',
      ],
      [
        'Po weekendzie nad jeziorem myślimy już o *wynajmie* łódki na całe lato.',
        'После выходных на озере мы уже подумываем арендовать лодку на всё лето.',
        'After a weekend at the lake, we’re already thinking of renting a boat for the whole summer.',
      ],
    ],
    [
      ['*wynajem* długoterminowy', 'долгосрочная аренда', 'a long-term rental'],
      ['cena *wynajmu* za miesiąc', 'стоимость аренды за месяц', 'the monthly rent'],
    ],
    [
      'В объявлении mieszkanie na wynajem и mieszkanie do wynajęcia означают, что квартиру сдают.',
      'Mieszkanie na wynajem and mieszkanie do wynajęcia both mean that a flat is available to rent.',
    ]
  ),
  'kiedy można obejrzeć mieszkanie': page(
    [
      'Chcesz zobaczyć mieszkanie na żywo i pytasz, jaki termin pasuje właścicielowi.',
      'Хочется посмотреть квартиру вживую, и ты спрашиваешь, когда удобно хозяину.',
      'You want to see the flat in person and ask when the owner can show it to you.',
    ],
    [
      [
        '*kiedy można obejrzeć mieszkanie*?',
        'когда можно посмотреть квартиру?',
        'when can I view the flat?',
      ],
      [
        '*kiedy mogę obejrzeć mieszkanie*?',
        'когда я могу посмотреть квартиру?',
        'when can I come and see the flat?',
      ],
      [
        '*kiedy możemy obejrzeć mieszkanie*?',
        'когда мы можем посмотреть квартиру?',
        'when can we view the flat?',
      ],
      [
        '*czy można obejrzeć mieszkanie* dziś?',
        'можно посмотреть квартиру сегодня?',
        'can I see the flat today?',
      ],
    ],
    [
      [
        '*Kiedy można obejrzeć mieszkanie* przy ulicy Długiej?',
        'Когда можно посмотреть квартиру на улице Длугой?',
        'When can I view the flat on Długa Street?',
      ],
      [
        '*Kiedy mogę obejrzeć mieszkanie*? W tygodniu pracuję do osiemnastej.',
        'Когда я могу посмотреть квартиру? В будни я работаю до шести вечера.',
        'When can I see the flat? I work until six on weekdays.',
      ],
      [
        'Proszę dać znać, *kiedy można obejrzeć mieszkanie* razem z garażem.',
        'Сообщите, пожалуйста, когда можно посмотреть и квартиру, и гараж.',
        'Please let me know when we can see both the flat and the garage.',
      ],
    ],
    [
      [
        '*czy można obejrzeć mieszkanie* po pracy?',
        'можно посмотреть квартиру после работы?',
        'could I see the flat after work?',
      ],
      [
        '*czy możemy obejrzeć mieszkanie* w sobotę?',
        'можем посмотреть квартиру в субботу?',
        'could we view the flat on Saturday?',
      ],
    ],
    [
      'Można подходит для вопроса от одного или нескольких человек. Если хочется уточнить, скажи mogę про себя или możemy про вас обоих.',
      'Można works for one person or several. To be specific, use mogę for “I can” and możemy for “we can”.',
    ]
  ),
  metraż: page(
    [
      'Liczba metrów kwadratowych, które ma mieszkanie lub pokój.',
      'Площадь квартиры или комнаты в квадратных метрах.',
      'The size of a flat or room in square metres.',
    ],
    [
      ['jaki jest *metraż*?', 'какая площадь?', 'what’s the floor area?'],
      ['brakuje informacji o *metrażu*', 'не указана площадь', 'the floor area isn’t listed'],
      ['mieszkanie z większym *metrażem*', 'квартира побольше', 'a flat with more floor space'],
      [
        'porównać *metraże* mieszkań',
        'сравнить площади квартир',
        'to compare the floor areas of flats',
      ],
      ['lokale o różnych *metrażach*', 'помещения разной площади', 'units of various sizes'],
    ],
    [
      [
        'Jaki jest *metraż* samego pokoju, bez kuchni?',
        'Какая площадь у самой комнаты, без кухни?',
        'What’s the floor area of just the room, without the kitchen?',
      ],
      [
        'Przy takim *metrażu* stół na dwanaście osób zajmie cały salon.',
        'При такой площади стол на двенадцать человек займёт всю гостиную.',
        'With that little space, a table for twelve will fill the entire living room.',
      ],
      [
        'Oba mieszkania mają podobny *metraż*, ale drugie wydaje się większe.',
        'Площадь обеих квартир примерно одинаковая, но вторая кажется больше.',
        'Both flats have about the same floor area, but the second one feels bigger.',
      ],
    ],
    [
      ['niewielki *metraż*', 'небольшая площадь', 'a small floor area'],
      [
        'dokładny *metraż* mieszkania',
        'точная площадь квартиры',
        'the exact floor area of the flat',
      ],
    ],
    [
      'В разговоре можно спросить проще — ile metrów ma mieszkanie? Имеются в виду квадратные метры.',
      'In conversation, ile metrów ma mieszkanie? is a natural way to ask. Metrów here means square metres.',
    ]
  ),
  'bez pośredników': page(
    [
      'Rozmawiasz bezpośrednio z właścicielem mieszkania, bez pomocy agencji.',
      'Договариваешься о квартире напрямую с хозяином, без агентства.',
      'You deal directly with the owner of the flat without going through an agency.',
    ],
    [
      ['wynajem *bez pośredników*', 'аренда без посредников', 'renting directly from the owner'],
      [
        'szukam pokoju *bez pośredników*',
        'ищу комнату без посредников',
        'I’m looking to rent a room directly from the owner',
      ],
      ['sprzedaż *bez pośredników*', 'продажа без посредников', 'a private sale'],
      [
        'wynająć mieszkanie *bez pośrednika*',
        'снять квартиру без посредника',
        'to rent a flat without an agent',
      ],
    ],
    [
      [
        'Wynajmę pokój blisko uczelni, *bez pośredników*.',
        'Сдам комнату рядом с университетом, без посредников.',
        'Room to let near the university, no agents.',
      ],
      [
        'Znaleźliśmy kawalerkę *bez pośredników* przez znajomych z pracy.',
        'Мы нашли однушку без посредников через знакомых с работы.',
        'We found a studio flat through friends at work without using an agent.',
      ],
      [
        'Czy to oferta *bez pośredników*, czy dzwonię do agencji?',
        'Это предложение без посредников или я звоню в агентство?',
        'Is this a private listing, or am I calling an agency?',
      ],
    ],
    [
      ['ogłoszenie *bez pośredników*', 'объявление от собственника', 'a listing by the owner'],
      [
        'kupić dom *bez pośredników*',
        'купить дом без посредников',
        'to buy a house without an agent',
      ],
    ],
    [
      'После bez нужен родительный падеж. Без одного посредника — bez pośrednika, без нескольких — bez pośredników.',
      'Bez takes the genitive. Use bez pośrednika for one agent and bez pośredników for several.',
    ]
  ),
  'wolne od zaraz': page(
    [
      'Mieszkanie jest już wolne i można się do niego wprowadzić od razu.',
      'Квартира уже свободна, можно въехать хоть сегодня.',
      'The flat is available and you can move in straight away.',
    ],
    [
      [
        'mieszkanie *wolne od zaraz*',
        'квартира свободна, можно въехать сразу',
        'flat available immediately',
      ],
      ['pokój *wolny od zaraz*', 'комната свободна с сегодняшнего дня', 'room available now'],
      ['kawalerka *wolna od zaraz*', 'в студию можно въехать сразу', 'studio ready to move into'],
      [
        'dwa pokoje *wolne od zaraz*',
        'две комнаты свободны уже сейчас',
        'two rooms available immediately',
      ],
    ],
    [
      [
        'Czy mieszkanie jest *wolne od zaraz*, czy dopiero od maja?',
        'Квартира свободна уже сейчас или только с мая?',
        'Is the flat available now or only from May?',
      ],
      [
        'Szukam pokoju *wolnego od zaraz*, bo w poniedziałek zaczynam pracę.',
        'Ищу комнату, куда можно въехать сразу, потому что в понедельник выхожу на работу.',
        'I’m looking for a room available immediately because I start work on Monday.',
      ],
      [
        'Garaż jest *wolny od zaraz*, a samochód odbierzemy dopiero za miesiąc.',
        'Гараж свободен уже сейчас, а машину мы заберём только через месяц.',
        'The garage is available now, but we won’t get the car for another month.',
      ],
    ],
    [
      ['miejsce *wolne od zaraz*', 'место свободно уже сейчас', 'a space available immediately'],
      ['lokal *wolny od zaraz*', 'помещение свободно уже сейчас', 'premises available immediately'],
    ],
    [
      'В объявлении od zaraz значит «сразу, уже сейчас». Сравни с zaraz będę — «скоро буду».',
      'In an advert, od zaraz means “immediately”. Zaraz będę means “I’ll be there in a moment”.',
    ]
  ),
  'ile wynosi kaucja': page(
    [
      'Pytasz, jaką kwotę trzeba zostawić właścicielowi jako zabezpieczenie.',
      'Спрашиваешь, какую сумму хозяин просит оставить в залог.',
      'You ask how much the landlord wants as a security deposit.',
    ],
    [
      [
        '*ile wynosi kaucja* za mieszkanie?',
        'какой залог за квартиру?',
        'how much is the deposit for the flat?',
      ],
      [
        '*ile wynosi kaucja* za pokój?',
        'какой залог за комнату?',
        'how much is the deposit for the room?',
      ],
      [
        'chcę zapytać, *ile wynosi kaucja*',
        'хочу уточнить сумму залога',
        'I’d like to ask how much the deposit is',
      ],
      ['*jaka jest kaucja*?', 'какой залог?', 'what’s the deposit?'],
    ],
    [
      [
        '*Ile wynosi kaucja* i kiedy mam ją wpłacić?',
        'Сколько составляет залог и когда его нужно внести?',
        'How much is the deposit, and when should I pay it?',
      ],
      [
        'Właściciel podał cenę za miesiąc, ale nie powiedział, *ile wynosi kaucja*.',
        'Хозяин назвал цену за месяц, но не сказал, сколько нужно оставить в залог.',
        'The landlord gave me the monthly price but didn’t say how much the deposit was.',
      ],
      [
        '*Ile wynosi kaucja* za wypożyczenie roweru na cały dzień?',
        'Какой залог нужно оставить за прокат велосипеда на целый день?',
        'How much is the deposit to hire a bike for the whole day?',
      ],
    ],
    [
      [
        '*ile dokładnie wynosi kaucja*?',
        'какова точная сумма залога?',
        'exactly how much is the deposit?',
      ],
      [
        'czy wiadomo, *ile wynosi kaucja*?',
        'уже известно, какой будет залог?',
        'do we know how much the deposit is?',
      ],
    ],
    [
      'Когда речь о сумме, wynosić значит «составлять». Kaucja wynosi tysiąc złotych — залог составляет тысячу злотых.',
      'For amounts, wynosić means “to come to”. Kaucja wynosi tysiąc złotych means the deposit is a thousand złoty.',
    ]
  ),
  'umowa najmu': page(
    [
      'Umowa, w której właściciel i najemca ustalają warunki wynajmu mieszkania lub innej rzeczy.',
      'Договор, в котором владелец и арендатор оговаривают условия аренды жилья или другой вещи.',
      'An agreement setting out the terms on which someone rents a home or another item from its owner.',
    ],
    [
      ['podpisać *umowę najmu*', 'подписать договор аренды', 'to sign a tenancy agreement'],
      ['kopia *umowy najmu*', 'копия договора аренды', 'a copy of the tenancy agreement'],
      ['zapis w *umowie najmu*', 'пункт договора аренды', 'a clause in the tenancy agreement'],
      [
        'przyjść z *umową najmu*',
        'прийти с договором аренды',
        'to bring the tenancy agreement along',
      ],
      ['*umowa najmu* na rok', 'договор аренды на год', 'a one-year tenancy agreement'],
    ],
    [
      [
        'Czy mogę dostać projekt *umowy najmu* przed spotkaniem?',
        'Можно получить проект договора аренды до встречи?',
        'Could I have a draft of the tenancy agreement before we meet?',
      ],
      [
        'W *umowie najmu* wpisaliśmy też numer miejsca w garażu.',
        'В договор аренды мы также вписали номер места в гараже.',
        'We included the parking space number in the tenancy agreement too.',
      ],
      [
        'Podpisaliśmy *umowę najmu* w kawiarni, bo w nowym mieszkaniu nie było jeszcze stołu.',
        'Мы подписали договор аренды в кафе, потому что в новой квартире ещё не было стола.',
        'We signed the tenancy agreement in a café because there was no table in the new flat yet.',
      ],
    ],
    [
      ['*umowa najmu* mieszkania', 'договор аренды квартиры', 'a tenancy agreement for a flat'],
      [
        'rozwiązanie *umowy najmu*',
        'расторжение договора аренды',
        'termination of a tenancy agreement',
      ],
    ],
    [
      'Меняется первое слово — umowa, umowy, umowę. Второе остаётся в родительном падеже — najmu.',
      'Only the first word changes. In umowa najmu, umowy najmu and umowę najmu, najmu stays in the genitive.',
    ]
  ),
  'co jest wliczone w cenę': page(
    [
      'Pytasz, co obejmuje podana cena i za co trzeba będzie dopłacić.',
      'Спрашиваешь, что уже входит в указанную сумму и за что придётся доплачивать.',
      'You ask what the quoted price covers and what will cost extra.',
    ],
    [
      [
        '*co jest wliczone w cenę* najmu?',
        'что входит в стоимость аренды?',
        'what does the rent include?',
      ],
      [
        '*co jest wliczone w cenę* pokoju?',
        'что входит в стоимость номера?',
        'what does the room rate include?',
      ],
      [
        '*czy woda jest wliczona w cenę*?',
        'вода входит в стоимость?',
        'is water included in the price?',
      ],
      [
        '*czy rachunki są wliczone w cenę*?',
        'счета включены в стоимость?',
        'are bills included in the price?',
      ],
    ],
    [
      [
        '*Co jest wliczone w cenę*? Interesuje mnie zwłaszcza ogrzewanie.',
        'Что входит в стоимость? Меня особенно интересует отопление.',
        'What’s included in the price? I’m particularly interested in heating.',
      ],
      [
        'Zanim zarezerwuję pokój, chcę sprawdzić, *co jest wliczone w cenę*.',
        'Прежде чем бронировать номер, хочу уточнить, что входит в стоимость.',
        'Before I book the room, I want to check what the price includes.',
      ],
      [
        '*Czy śniadanie jest wliczone w cenę*, czy mam za nie zapłacić osobno?',
        'Завтрак входит в стоимость или за него нужно заплатить отдельно?',
        'Is breakfast included in the price, or do I pay for it separately?',
      ],
    ],
    [
      [
        '*co dokładnie jest wliczone w cenę*?',
        'что именно входит в стоимость?',
        'what exactly is included in the price?',
      ],
      [
        '*co jest wliczone w cenę* biletu?',
        'что входит в стоимость билета?',
        'what does the ticket price include?',
      ],
    ],
    [
      'Сочетание wliczyć w требует винительного падежа — w cenę. В короткой фразе co jest w cenie? уже нужен предложный.',
      'Wliczyć w takes the accusative, as in w cenę. The shorter question co jest w cenie? uses the locative.',
    ]
  ),
  'czynsz administracyjny': page(
    [
      'Opłata związana z utrzymaniem budynku i jego wspólnych części, na przykład klatki schodowej.',
      'Плата за содержание здания и общих помещений, например подъезда.',
      'A charge for running a building and looking after shared areas such as the stairwell.',
    ],
    [
      [
        'wysoki *czynsz administracyjny*',
        'высокая плата за содержание дома',
        'high building service charges',
      ],
      [
        'kwota *czynszu administracyjnego*',
        'размер платы за содержание дома',
        'the amount of the service charge',
      ],
      [
        'razem z *czynszem administracyjnym*',
        'вместе с платой за содержание дома',
        'including the service charge',
      ],
      [
        'w *czynszu administracyjnym*',
        'в составе платы за содержание дома',
        'as part of the service charge',
      ],
    ],
    [
      [
        'Czy podana kwota obejmuje *czynsz administracyjny*?',
        'В указанную сумму входит плата за содержание дома?',
        'Does the quoted amount include the service charge?',
      ],
      [
        'Od stycznia nasz *czynsz administracyjny* jest wyższy o pięćdziesiąt złotych.',
        'С января наша плата за содержание дома выросла на пятьдесят злотых.',
        'Since January our service charge has gone up by fifty złoty.',
      ],
      [
        'W naszym bloku zaliczka na wodę jest już w *czynszu administracyjnym*.',
        'В нашем доме аванс за воду уже включён в плату за содержание дома.',
        'In our block, the service charge already includes an advance payment for water.',
      ],
    ],
    [
      [
        'podwyżka *czynszu administracyjnego*',
        'повышение платы за содержание дома',
        'an increase in service charges',
      ],
      [
        '*czynsz administracyjny* do spółdzielni',
        'платёж за обслуживание дома в жилищный кооператив',
        'a service charge paid to the housing co-operative',
      ],
    ],
    [
      'В объявлениях словом czynsz могут называть разные платежи. Уточнить можно так — co obejmuje czynsz administracyjny?',
      'Czynsz can refer to different payments in a listing. Ask co obejmuje czynsz administracyjny? to find out what the charge covers.',
    ]
  ),
  'opłaty za media': page(
    [
      'Pieniądze za wodę, prąd, gaz i podobne usługi w mieszkaniu.',
      'Плата за воду, электричество, газ и другие коммунальные услуги в квартире.',
      'What you pay for water, electricity, gas and similar services in your home.',
    ],
    [
      [
        'miesięczne *opłaty za media*',
        'ежемесячные коммунальные платежи',
        'monthly utility charges',
      ],
      [
        'cena bez *opłat za media*',
        'цена без коммунальных платежей',
        'a price excluding utilities',
      ],
      [
        'razem z *opłatami za media*',
        'вместе с коммунальными платежами',
        'including utility charges',
      ],
      [
        'zapytać o *opłaty za media*',
        'спросить о плате за коммунальные услуги',
        'to ask about utility charges',
      ],
    ],
    [
      [
        'Ile średnio wynoszą *opłaty za media* zimą?',
        'Сколько в среднем выходит за коммунальные услуги зимой?',
        'How much are the utility bills on average in winter?',
      ],
      [
        'Dzielimy *opłaty za media* na trzy osoby, ale kota do rachunków nie mieszamy.',
        'Плату за коммунальные услуги делим на троих, а кота в расчёты не вмешиваем.',
        'We split the utility bills three ways and leave the cat out of it.',
      ],
      [
        'Czy te dwa tysiące to już z *opłatami za media*?',
        'Эти две тысячи уже с коммунальными платежами?',
        'Does that two thousand include utilities?',
      ],
    ],
    [
      [
        'dodatkowe *opłaty za media*',
        'отдельная плата за коммунальные услуги',
        'extra utility charges',
      ],
      [
        'wysokość *opłat za media*',
        'размер коммунальных платежей',
        'the amount charged for utilities',
      ],
    ],
    [
      'В объявлении о квартире media — это коммунальные услуги. В новостях то же слово обычно означает СМИ.',
      'In a property listing, media means utilities. In the news, the same word usually means the media.',
    ]
  ),
  zaliczka: page(
    [
      'Część ceny, którą płacisz wcześniej. Potem przy rozliczeniu zostaje mniej do zapłaty.',
      'Часть стоимости, которую платят заранее. При окончательном расчёте её вычитают из общей суммы.',
      'Part of the price paid in advance. It comes off the final bill.',
    ],
    [
      ['wpłacić *zaliczkę*', 'внести аванс', 'to make an advance payment'],
      ['wysokość *zaliczki*', 'сумма аванса', 'the amount paid in advance'],
      ['pytanie o *zaliczkę*', 'вопрос об авансе', 'a question about the advance payment'],
      ['pamiętać o *zaliczce*', 'помнить об авансе', 'to remember the advance payment'],
      ['co z *zaliczką*?', 'что с авансом?', 'what about the advance payment?'],
    ],
    [
      [
        'Właściciel prosi o miesięczną *zaliczkę* na wodę.',
        'Хозяин просит ежемесячно вносить аванс за воду.',
        'The landlord asks for a monthly advance payment for water.',
      ],
      [
        'Czy dostanę potwierdzenie wpłaty *zaliczki*?',
        'Я получу подтверждение внесения аванса?',
        'Will I get a receipt for the advance payment?',
      ],
      [
        'Po odliczeniu *zaliczki* zostało nam do zapłaty osiemdziesiąt złotych.',
        'После вычета аванса нам осталось заплатить восемьдесят злотых.',
        'Once the advance was deducted, we had eighty złoty left to pay.',
      ],
    ],
    [
      ['*zaliczka* na ogrzewanie', 'аванс за отопление', 'an advance payment for heating'],
      ['rozliczenie *zaliczek*', 'расчёт с учётом авансов', 'reconciliation of advance payments'],
    ],
    [
      'Здесь zaliczka — часть оплаты вперёд. Слово kaucja используют для залога, который оставляют в качестве гарантии.',
      'Zaliczka is part of the price paid up front. Kaucja is the word for a security deposit.',
    ]
  ),
  wodomierz: page(
    [
      'Przyrząd na rurze, który pokazuje, ile wody zużyto.',
      'Прибор на трубе, который показывает расход воды.',
      'A device on a pipe that measures how much water has been used.',
    ],
    [
      ['gdzie jest *wodomierz*?', 'где счётчик воды?', 'where’s the water meter?'],
      ['odczyt *wodomierza*', 'снятие показаний счётчика воды', 'a water meter reading'],
      [
        'zawór przed *wodomierzem*',
        'вентиль перед счётчиком воды',
        'the valve before the water meter',
      ],
      ['cyfry na *wodomierzu*', 'цифры на счётчике воды', 'the digits on the water meter'],
      ['dwa *wodomierze*', 'два счётчика воды', 'two water meters'],
    ],
    [
      [
        'Nasz *wodomierz* jest za małymi drzwiczkami pod umywalką.',
        'Наш счётчик воды за маленькой дверцей под раковиной.',
        'Our water meter is behind a small door under the washbasin.',
      ],
      [
        'Administracja poprosiła o zdjęcia obu *wodomierzy*.',
        'Управляющая компания попросила прислать фотографии обоих счётчиков воды.',
        'The building management asked for photos of both water meters.',
      ],
      [
        'Po wymianie *wodomierza* na wyświetlaczu pojawiły się same zera.',
        'После замены счётчика воды на экране появились одни нули.',
        'After the water meter was replaced, the display showed nothing but zeros.',
      ],
    ],
    [
      ['*wodomierz* do zimnej wody', 'счётчик холодной воды', 'a cold water meter'],
      ['numer *wodomierza*', 'номер счётчика воды', 'the water meter number'],
    ],
    [
      'Wodomierz и licznik wody — два названия одного прибора. Общее слово licznik подходит и для счётчика электричества.',
      'Wodomierz and licznik wody name the same device. The general word licznik also works for an electricity meter.',
    ]
  ),
  'spisać stan licznika': page(
    [
      'Odczytać cyfry z licznika i zapisać je, żeby później obliczyć zużycie.',
      'Посмотреть на цифры на счётчике и записать их для расчёта расхода.',
      'To read the numbers on a meter and write them down to work out usage later.',
    ],
    [
      [
        'muszę *spisać stan licznika*',
        'мне нужно записать показания счётчика',
        'I need to note down the meter reading',
      ],
      [
        'już *spisałam stan licznika*',
        'я уже записала показания счётчика',
        'I’ve already noted the meter reading',
      ],
      [
        'jutro *spiszemy stan licznika*',
        'завтра запишем показания счётчика',
        'we’ll record the meter reading tomorrow',
      ],
      [
        '*spisz stan licznika* prądu',
        'запиши показания электросчётчика',
        'note down the electricity meter reading',
      ],
      [
        'co miesiąc *spisuję stan licznika*',
        'каждый месяц записываю показания счётчика',
        'I take a meter reading every month',
      ],
    ],
    [
      [
        'Przy odbiorze kluczy razem z właścicielką *spisaliśmy stan licznika* gazu.',
        'Когда получали ключи, мы с хозяйкой записали показания газового счётчика.',
        'When I picked up the keys, the landlady and I recorded the gas meter reading.',
      ],
      [
        'Czy mam *spisać stan licznika*, czy wystarczy zdjęcie?',
        'Мне записать показания счётчика или хватит фотографии?',
        'Should I write down the meter reading or will a photo do?',
      ],
      [
        'Teodor *spisał stan licznika* na paragonie, a potem wyrzucił paragon.',
        'Теодор записал показания счётчика на чеке, а потом выбросил чек.',
        'Teodor wrote the meter reading on a receipt, then threw the receipt away.',
      ],
    ],
    [
      [
        '*spisać stany liczników*',
        'записать показания нескольких счётчиков',
        'to record several meter readings',
      ],
      [
        '*spisać stan licznika* na koniec miesiąca',
        'снять показания счётчика на конец месяца',
        'to take a meter reading at the end of the month',
      ],
    ],
    [
      'Stan licznika — текущие показания. Numer licznika — номер самого прибора. Передать показания кому-то можно словами podać stan licznika.',
      'Stan licznika is the reading. Numer licznika is the meter number. Podać stan licznika means to give someone the reading.',
    ]
  ),
  'zgłosić usterkę': page(
    [
      'Powiadomić właściciela, administrację lub serwis, że coś nie działa tak, jak powinno.',
      'Сообщить хозяину, управляющей компании или в сервис, что что-то работает неправильно.',
      'To tell the landlord, building management or a repair service that something isn’t working properly.',
    ],
    [
      ['chcę *zgłosić usterkę*', 'хочу сообщить о неисправности', 'I’d like to report a fault'],
      [
        '*zgłosiłam usterkę* wczoraj',
        'я вчера сообщила о поломке',
        'I reported the fault yesterday',
      ],
      [
        '*zgłoś usterkę* właścicielowi',
        'сообщи о поломке хозяину',
        'report the fault to the landlord',
      ],
      ['gdzie *zgłasza się usterki*?', 'куда сообщать о поломках?', 'where do I report faults?'],
      [
        'jutro *zgłosimy usterkę*',
        'завтра сообщим о неисправности',
        'we’ll report the fault tomorrow',
      ],
    ],
    [
      [
        'Gdzie mogę *zgłosić usterkę* windy w naszej klatce?',
        'Куда можно сообщить о поломке лифта в нашем подъезде?',
        'Where can I report a fault with the lift in our stairwell?',
      ],
      [
        '*Zgłosiliśmy usterkę* przez formularz i od razu dostaliśmy numer sprawy.',
        'Мы сообщили о неисправности через форму и сразу получили номер обращения.',
        'We reported the fault using the form and got a reference number straight away.',
      ],
      [
        'Sąsiad *zgłosił usterkę* bramy, bo otwierała się tylko do połowy.',
        'Сосед сообщил о неисправности ворот — они открывались только наполовину.',
        'Our neighbour reported a fault with the gate because it would only open halfway.',
      ],
    ],
    [
      [
        '*zgłosić usterkę* telefonicznie',
        'сообщить о поломке по телефону',
        'to report a fault by phone',
      ],
      [
        '*zgłosić usterkę* do administracji',
        'сообщить о поломке в управляющую компанию',
        'to report a fault to building management',
      ],
    ],
    [
      'Кому — zgłosić usterkę właścicielowi. Куда — zgłosić usterkę do administracji.',
      'Use the dative for a person, as in zgłosić usterkę właścicielowi. For an office, say zgłosić usterkę do administracji.',
    ]
  ),
  wyciek: page(
    [
      'Woda lub inny płyn wypływa przez nieszczelne miejsce w rurze albo w urządzeniu.',
      'Вода или другая жидкость вытекает из трубы или прибора там, где не должна.',
      'Water or another liquid escapes from a pipe or appliance where it shouldn’t.',
    ],
    [
      ['zauważyć *wyciek*', 'заметить протечку', 'to notice a leak'],
      ['przyczyna *wycieku*', 'причина протечки', 'the cause of a leak'],
      ['problem z *wyciekiem*', 'проблема с протечкой', 'a problem with a leak'],
      ['dwa *wycieki* w ciągu roku', 'две протечки за год', 'two leaks in a year'],
      ['nie ma już *wycieków*', 'протечек больше нет', 'there are no more leaks'],
    ],
    [
      [
        'Pod zlewem zauważyłam niewielki *wyciek* wody.',
        'Под мойкой я заметила небольшую протечку.',
        'I noticed a small water leak under the sink.',
      ],
      [
        'Hydraulik szukał źródła *wycieku* za szafką w łazience.',
        'Сантехник искал источник протечки за шкафчиком в ванной.',
        'The plumber looked for the source of the leak behind the bathroom cabinet.',
      ],
      [
        'Po naprawie sprawdziliśmy, czy nie ma nowych *wycieków*.',
        'После ремонта мы проверили, нет ли новых протечек.',
        'After the repair we checked for any new leaks.',
      ],
    ],
    [
      ['*wyciek* z pralki', 'протечка из стиральной машины', 'a leak from the washing machine'],
      ['usunąć *wyciek*', 'устранить протечку', 'to fix a leak'],
    ],
    [
      'Wyciek называет саму утечку. След от воды на потолке или стене называется zaciek.',
      'Wyciek is the leak itself. A stain left by water on a ceiling or wall is called a zaciek.',
    ]
  ),
  'cieknie kran': page(
    [
      'Kran jest zakręcony, ale woda nadal z niego kapie lub płynie.',
      'Кран закрыт, но из него всё ещё капает или течёт вода.',
      'The tap is turned off, but water is still dripping or running from it.',
    ],
    [
      ['w kuchni *cieknie kran*', 'на кухне течёт кран', 'the tap in the kitchen is leaking'],
      ['znów *kran cieknie*', 'кран опять течёт', 'the tap is leaking again'],
      [
        'od wczoraj *cieknie mi kran*',
        'у меня со вчерашнего дня течёт кран',
        'my tap has been leaking since yesterday',
      ],
      ['w łazience *ciekł kran*', 'в ванной тёк кран', 'the bathroom tap was leaking'],
    ],
    [
      [
        'Dzień dobry, w wynajmowanym mieszkaniu *cieknie kran*. Czy ktoś może dziś przyjść?',
        'Здравствуйте, в съёмной квартире течёт кран. Может кто-нибудь сегодня прийти?',
        'Hello, a tap is leaking in the flat I rent. Could someone come over today?',
      ],
      [
        'W nocy słyszę, jak w kuchni *cieknie kran*.',
        'Ночью слышно, как на кухне течёт кран.',
        'At night I can hear the kitchen tap dripping.',
      ],
      [
        'Wczoraj *ciekł kran*, a dziś kapie z sufitu u sąsiadów na dole.',
        'Вчера тёк кран, а сегодня у соседей снизу капает с потолка.',
        'Yesterday the tap was leaking, and today water is dripping from the neighbours’ ceiling downstairs.',
      ],
    ],
    [
      ['*cieknie kran* nad wanną', 'течёт кран над ванной', 'the tap over the bath is leaking'],
      [
        '*kran cieknie* przy rączce',
        'кран подтекает у ручки',
        'the tap is leaking around the handle',
      ],
    ],
    [
      'О неисправном кране говорят kran cieknie. Если важно, откуда капает вода, скажи z kranu kapie woda.',
      'Kran cieknie describes the faulty tap. To say where the water is dripping from, use z kranu kapie woda.',
    ]
  ),
  'nie ma ciepłej wody': page(
    [
      'Mówisz tak, gdy po odkręceniu kranu z ciepłą wodą leci tylko zimna albo nie leci nic.',
      'Так говорят, если из горячего крана идёт только холодная вода или ничего не течёт.',
      'You say this when only cold water comes out of the hot tap or nothing comes out at all.',
    ],
    [
      [
        'rano *nie ma ciepłej wody*',
        'по утрам нет горячей воды',
        'there’s no hot water in the morning',
      ],
      [
        'od godziny *nie ma ciepłej wody*',
        'горячей воды нет уже час',
        'there’s been no hot water for an hour',
      ],
      [
        'wczoraj *nie było ciepłej wody*',
        'вчера не было горячей воды',
        'there was no hot water yesterday',
      ],
      [
        'jutro *nie będzie ciepłej wody*',
        'завтра не будет горячей воды',
        'there will be no hot water tomorrow',
      ],
    ],
    [
      [
        'Czy u państwa też *nie ma ciepłej wody*?',
        'У вас тоже нет горячей воды?',
        'Have you got no hot water either?',
      ],
      [
        'W kuchni jest wszystko w porządku, tylko pod prysznicem *nie ma ciepłej wody*.',
        'На кухне всё в порядке, горячей воды нет только в душе.',
        'Everything is fine in the kitchen. It’s only the shower that has no hot water.',
      ],
      [
        'Na drzwiach wisi kartka, że w piątek *nie będzie ciepłej wody* do szesnastej.',
        'На двери объявление, что в пятницу до четырёх дня не будет горячей воды.',
        'There’s a notice on the door saying there will be no hot water until four on Friday.',
      ],
    ],
    [
      ['dlaczego *nie ma ciepłej wody*?', 'почему нет горячей воды?', 'why is there no hot water?'],
      [
        '*nie ma ciepłej wody* w całym bloku',
        'во всём доме нет горячей воды',
        'there’s no hot water in the whole block',
      ],
    ],
    [
      'В быту «горячая вода» обычно ciepła woda. После nie ma ставим оба слова в родительный падеж — ciepłej wody.',
      'For a home’s hot water supply, Polish usually uses ciepła woda. After nie ma both words take the genitive, ciepłej wody.',
    ]
  ),
  'przedłużyć umowę': page(
    [
      'Ustalić, że ta sama umowa będzie obowiązywać dłużej.',
      'Договориться о продлении срока действия договора.',
      'To agree that the same contract will stay in effect for longer.',
    ],
    [
      ['chcę *przedłużyć umowę*', 'хочу продлить договор', 'I’d like to extend the contract'],
      [
        'już *przedłużyliśmy umowę*',
        'мы уже продлили договор',
        'we’ve already extended the contract',
      ],
      ['czy *przedłużą umowę*?', 'продлят ли договор?', 'will they extend the contract?'],
      [
        'co roku *przedłużamy umowę*',
        'каждый год продлеваем договор',
        'we renew the contract every year',
      ],
      [
        '*przedłużę umowę* o miesiąc',
        'продлю договор на месяц',
        'I’ll extend the contract by a month',
      ],
    ],
    [
      [
        'Czy możemy *przedłużyć umowę* najmu do końca grudnia?',
        'Мы можем продлить договор аренды до конца декабря?',
        'Could we extend the tenancy until the end of December?',
      ],
      [
        'Właścicielka zgodziła się *przedłużyć umowę* o pół roku.',
        'Хозяйка согласилась продлить договор на полгода.',
        'The landlady agreed to extend the contract by six months.',
      ],
      [
        '*Przedłużyłem umowę* na internet, a tydzień później znalazłem tańszą ofertę.',
        'Я продлил договор на интернет, а через неделю нашёл предложение подешевле.',
        'I renewed my broadband contract and found a cheaper deal a week later.',
      ],
    ],
    [
      [
        '*przedłużyć umowę* na kolejny rok',
        'продлить договор ещё на год',
        'to renew the contract for another year',
      ],
      [
        '*przedłużyć umowę* do września',
        'продлить договор до сентября',
        'to extend the contract until September',
      ],
    ],
    [
      'О сроке продления говорят o miesiąc, о дате окончания — do końca maja.',
      'Use o miesiąc for the length of the extension and do końca maja for the new end date.',
    ]
  ),
  'zwrot kaucji': page(
    [
      'Właściciel oddaje pieniądze, które dostał jako zabezpieczenie przy wynajmie.',
      'Хозяин возвращает деньги, которые получил в залог при сдаче жилья.',
      'The owner gives back the money paid as a security deposit at the start of the tenancy.',
    ],
    [
      ['czekam na *zwrot kaucji*', 'жду возврата залога', 'I’m waiting for my deposit back'],
      ['termin *zwrotu kaucji*', 'срок возврата залога', 'the date the deposit is due back'],
      [
        'pytanie o *zwrot kaucji*',
        'вопрос о возврате залога',
        'a question about getting the deposit back',
      ],
      [
        'co ze *zwrotem kaucji*?',
        'что с возвратом залога?',
        'what’s happening with the deposit refund?',
      ],
      ['po *zwrocie kaucji*', 'после возврата залога', 'after the deposit has been returned'],
    ],
    [
      [
        'Czy możemy ustalić datę *zwrotu kaucji* przy oddawaniu kluczy?',
        'Можем договориться о дате возврата залога, когда я буду отдавать ключи?',
        'Can we agree on a date for the deposit refund when I hand back the keys?',
      ],
      [
        'Podałam numer konta i czekam na *zwrot kaucji* za pokój.',
        'Я сообщила номер счёта и жду возврата залога за комнату.',
        'I gave my account number and I’m waiting for the deposit on my room to be returned.',
      ],
      [
        'W tytule przelewu właściciel napisał „*zwrot kaucji* za mieszkanie”.',
        'В назначении платежа хозяин написал «возврат залога за квартиру».',
        'The landlord put “flat deposit refund” in the payment reference.',
      ],
    ],
    [
      ['pełny *zwrot kaucji*', 'полный возврат залога', 'a full deposit refund'],
      ['prosić o *zwrot kaucji*', 'просить вернуть залог', 'to ask for the deposit back'],
    ],
    [
      'Czekać na zwrot kaucji значит «ждать возврата залога». С точки зрения хозяина «вернуть залог» — zwrócić kaucję.',
      'A tenant can say czekam na zwrot kaucji. For the owner’s action, the verb phrase is zwrócić kaucję.',
    ]
  ),
};
