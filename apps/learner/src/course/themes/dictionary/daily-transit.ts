import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'bilet miesięczny': page(
    [
      'Bilet, z którym można jeździć przez miesiąc.',
      'Проездной, с которым можно ездить целый месяц.',
      'A pass that lets you travel for a month.',
    ],
    [
      ['kupić *bilet miesięczny*', 'купить месячный проездной', 'to buy a monthly pass'],
      ['cena *biletu miesięcznego*', 'цена проездного на месяц', 'the price of a monthly pass'],
      [
        'jeżdżę z *biletem miesięcznym*',
        'езжу по месячному проездному',
        'I travel on a monthly pass',
      ],
      [
        'zniżka na *bilety miesięczne*',
        'скидка на месячные проездные',
        'a discount on monthly passes',
      ],
    ],
    [
      [
        'Gdzie mogę kupić *bilet miesięczny* na tramwaj?',
        'Где можно купить проездной на трамвай на месяц?',
        'Where can I buy a monthly tram pass?',
      ],
      [
        'Mój *bilet miesięczny* jest ważny jeszcze tylko do piątku.',
        'Мой месячный проездной действует только до пятницы.',
        'My monthly pass is only valid until Friday.',
      ],
      [
        'Od przeprowadzki mam do biura trzy minuty pieszo. Koniec z *biletem miesięcznym*!',
        'После переезда до офиса три минуты пешком. Прощай, месячный проездной!',
        'Since I moved, the office is a three-minute walk away. Goodbye, monthly pass!',
      ],
    ],
    [
      [
        'przedłużyć ważność *biletu miesięcznego*',
        'продлить месячный проездной',
        'to renew a monthly pass',
      ],
      ['ulgowy *bilet miesięczny*', 'льготный проездной на месяц', 'a reduced-fare monthly pass'],
    ],
    [
      'В кассе слово bilet часто опускают. Poproszę miesięczny значит «мне проездной на месяц, пожалуйста».',
      'At the ticket office you can leave out bilet. Poproszę miesięczny means “a monthly pass, please”.',
    ]
  ),
  'bilet jednorazowy': page(
    [
      'Bilet kupowany na jeden przejazd.',
      'Билет, который покупают на одну поездку.',
      'A ticket you buy for a single journey.',
    ],
    [
      [
        'poproszę *bilet jednorazowy*',
        'мне разовый билет, пожалуйста',
        'a single-ride ticket, please',
      ],
      [
        'nie mam *biletu jednorazowego*',
        'у меня нет разового билета',
        'I don’t have a single-ride ticket',
      ],
      ['z *biletem jednorazowym*', 'с билетом на одну поездку', 'with a single-ride ticket'],
      ['dwa *bilety jednorazowe*', 'два разовых билета', 'two single-ride tickets'],
    ],
    [
      [
        'Czy kierowca sprzedaje *bilety jednorazowe*?',
        'У водителя можно купить разовые билеты?',
        'Does the driver sell single-ride tickets?',
      ],
      [
        'Na jeden przejazd wystarczy mi *bilet jednorazowy*.',
        'На одну поездку мне хватит разового билета.',
        'A single-ride ticket will do for my one trip.',
      ],
      [
        'Chciałam kupić jeden *bilet jednorazowy*, a automat wydrukował mi jedenaście.',
        'Хотела купить один разовый билет, а автомат выдал мне одиннадцать.',
        'I wanted one single-ride ticket, but the machine printed eleven.',
      ],
    ],
    [
      [
        'normalny *bilet jednorazowy*',
        'разовый билет по полному тарифу',
        'a full-fare single-ride ticket',
      ],
      [
        'skasować *bilet jednorazowy*',
        'прокомпостировать разовый билет',
        'to validate a single-ride ticket',
      ],
    ],
    [
      'Jednorazowy значит «на один раз». Про билет в одну сторону говорят bilet w jedną stronę.',
      'Jednorazowy means “for one use”. To specify a one-way ticket, say bilet w jedną stronę.',
    ]
  ),
  tramwaj: page(
    [
      'Pojazd, który wozi ludzi po mieście i jeździ po szynach.',
      'Городской транспорт, который ходит по рельсам.',
      'A vehicle that runs on rails and carries people around a city.',
    ],
    [
      ['czekam na *tramwaj*', 'жду трамвай', 'I’m waiting for a tram'],
      ['wsiąść do *tramwaju*', 'сесть в трамвай', 'to get on a tram'],
      ['wrócić *tramwajem*', 'вернуться на трамвае', 'to take the tram back'],
      ['siedzieć w *tramwaju*', 'сидеть в трамвае', 'to be sitting on a tram'],
      ['nocne *tramwaje*', 'ночные трамваи', 'night trams'],
    ],
    [
      [
        'Którym *tramwajem* dojadę na dworzec?',
        'На каком трамвае я доеду до вокзала?',
        'Which tram will take me to the station?',
      ],
      [
        'Do *tramwaju* wsiadła cała drużyna w takich samych kurtkach.',
        'В трамвай села целая команда в одинаковых куртках.',
        'A whole team in matching jackets got on the tram.',
      ],
      [
        'Dzisiaj *tramwaje* jadą przez most, a autobusy stoją w korku.',
        'Сегодня трамваи едут по мосту, а автобусы стоят в пробке.',
        'Today the trams are crossing the bridge while the buses are stuck in traffic.',
      ],
    ],
    [
      ['*tramwaj* numer osiem', 'трамвай номер восемь', 'the number eight tram'],
      ['przesiąść się do *tramwaju*', 'пересесть на трамвай', 'to change to a tram'],
    ],
    [
      'Еду на трамвае — jadę tramwajem. Для названия транспорта здесь нужен творительный падеж без предлога.',
      'To say how you travel, use the instrumental without a preposition. Jadę tramwajem means “I’m going by tram”.',
    ]
  ),
  'przystanek na żądanie': page(
    [
      'Przystanek, na którym kierowca zatrzymuje się, gdy ktoś chce wsiąść lub wysiąść.',
      'Остановка, где водитель останавливается по сигналу пассажира.',
      'A stop where the driver stops when someone signals to get on or off.',
    ],
    [
      ['to *przystanek na żądanie*', 'это остановка по требованию', 'it’s a request stop'],
      ['do *przystanku na żądanie*', 'до остановки по требованию', 'as far as the request stop'],
      ['na *przystanku na żądanie*', 'на остановке по требованию', 'at a request stop'],
      ['dwa *przystanki na żądanie*', 'две остановки по требованию', 'two request stops'],
    ],
    [
      [
        'Czy następny przystanek to *przystanek na żądanie*?',
        'Следующая остановка по требованию?',
        'Is the next stop a request stop?',
      ],
      [
        'Przy naszym *przystanku na żądanie* otworzyli piekarnię.',
        'Рядом с нашей остановкой по требованию открыли пекарню.',
        'A bakery has opened by our request stop.',
      ],
      [
        'W autobusie usłyszeliśmy zapowiedź „*Przystanek na żądanie*” i tata nacisnął przycisk.',
        'В автобусе объявили «Остановка по требованию», и папа нажал кнопку.',
        'We heard the announcement “Request stop” on the bus and Dad pressed the button.',
      ],
    ],
    [
      [
        'wysiąść na *przystanku na żądanie*',
        'выйти на остановке по требованию',
        'to get off at a request stop',
      ],
      [
        'oznaczenie *przystanku na żądanie*',
        'обозначение остановки по требованию',
        'a request stop symbol',
      ],
    ],
    [
      'В расписании можно встретить сокращение NŻ. Слова na żądanie остаются без изменений.',
      'You may see NŻ in a timetable. The words na żądanie stay the same when przystanek changes form.',
    ]
  ),
  'czy ten autobus jedzie do centrum': page(
    [
      'Pytasz, czy tym autobusem można dojechać do środka miasta.',
      'Так спрашивают, идёт ли этот автобус в центр города.',
      'You’re asking whether this bus will take you to the city centre.',
    ],
    [
      [
        'przepraszam, *czy ten autobus jedzie do centrum*?',
        'извините, этот автобус идёт в центр?',
        'excuse me, does this bus go to the city centre?',
      ],
      [
        '*ten autobus jedzie do centrum*?',
        'этот автобус идёт в центр?',
        'does this bus go to the centre?',
      ],
      [
        '*czy ten tramwaj jedzie do centrum*?',
        'этот трамвай идёт в центр?',
        'does this tram go to the centre?',
      ],
      [
        '*czy ten autobus jedzie na dworzec*?',
        'этот автобус идёт на вокзал?',
        'does this bus go to the station?',
      ],
    ],
    [
      [
        '– *Czy ten autobus jedzie do centrum*? – Tak, proszę wsiadać.',
        '— Этот автобус идёт в центр? — Да, садитесь.',
        '“Does this bus go to the city centre?” “Yes, hop on.”',
      ],
      [
        'Nie widzę numeru. *Czy ten autobus jedzie do centrum*?',
        'Не вижу номера. Этот автобус идёт в центр?',
        'I can’t see the number. Does this bus go to the city centre?',
      ],
      [
        'Czy wie pan, *czy ten autobus jedzie do centrum* przez most?',
        'Вы не знаете, этот автобус идёт в центр через мост?',
        'Do you know if this bus goes to the city centre via the bridge?',
      ],
    ],
    [
      [
        '*czy ten autobus jedzie do centrum* bezpośrednio?',
        'этот автобус идёт прямо в центр?',
        'does this bus go straight to the centre?',
      ],
      [
        '*czy ten autobus jedzie do centrum* także w niedzielę?',
        'этот автобус идёт в центр и по воскресеньям?',
        'does this bus go to the centre on Sundays too?',
      ],
    ],
    [
      'В центр — do centrum, на вокзал — na dworzec. Сам глагол jedzie менять не нужно.',
      'Use do centrum for the city centre and na dworzec for the station. Jedzie stays the same.',
    ]
  ),
  'gdzie mam się przesiąść': page(
    [
      'Pytasz, w którym miejscu trzeba zmienić autobus, tramwaj lub pociąg.',
      'Вопрос о том, где нужно пересесть на другой транспорт.',
      'A question about where to change buses, trams or trains.',
    ],
    [
      [
        '*gdzie mam się przesiąść* na metro?',
        'где мне пересесть на метро?',
        'where should I change to the metro?',
      ],
      ['*gdzie mamy się przesiąść*?', 'где нам пересесть?', 'where should we change?'],
      [
        '*gdzie się przesiąść* na tramwaj?',
        'где пересесть на трамвай?',
        'where do I change to a tram?',
      ],
      ['*gdzie muszę się przesiąść*?', 'где мне нужно пересесть?', 'where do I have to change?'],
    ],
    [
      [
        'Jadę na lotnisko. *Gdzie mam się przesiąść*?',
        'Еду в аэропорт. Где мне пересесть?',
        'I’m going to the airport. Where should I change?',
      ],
      [
        'Proszę mi pokazać na mapie, *gdzie mam się przesiąść*.',
        'Покажите мне, пожалуйста, на карте, где пересесть.',
        'Please show me on the map where I should change.',
      ],
      [
        '– *Gdzie mam się przesiąść* na autobus nocny? – Przy teatrze.',
        '— Где мне пересесть на ночной автобус? — У театра.',
        '“Where should I change to the night bus?” “By the theatre.”',
      ],
    ],
    [
      [
        '*gdzie mam się przesiąść* na siódemkę?',
        'где пересесть на семёрку?',
        'where do I change to the number seven?',
      ],
      [
        'nie wiem, *gdzie mam się przesiąść*',
        'не знаю, где мне пересесть',
        'I don’t know where to change',
      ],
    ],
    [
      'Mam с инфинитивом здесь значит «мне нужно». В глаголе przesiąść się не теряй się.',
      'Mam with an infinitive here means “I should”. Keep the się in przesiąść się.',
    ]
  ),
  'jechać z przesiadką': page(
    [
      'Część drogi pokonać jednym pojazdem, a resztę innym.',
      'Часть пути проехать на одном транспорте, а дальше пересесть на другой.',
      'To travel part of the way on one vehicle and then change to another.',
    ],
    [
      [
        'muszę *jechać z przesiadką*',
        'мне придётся ехать с пересадкой',
        'I have to change on the way',
      ],
      ['*jedziemy z przesiadką* w Łodzi', 'едем с пересадкой в Лодзи', 'we’re changing in Łódź'],
      ['*jechałam z przesiadką*', 'я ехала с пересадкой', 'I had to change on the way'],
      ['*pojedziemy z przesiadką* w Opolu', 'поедем с пересадкой в Ополе', 'we’ll change in Opole'],
    ],
    [
      [
        'Dziś do domu *jadę z przesiadką*, bo zamknęli most.',
        'Сегодня еду домой с пересадкой, потому что мост закрыли.',
        'Today I have to change on my way home because the bridge is closed.',
      ],
      [
        'W sobotę można tam dojechać bezpośrednio, a w niedzielę trzeba *jechać z przesiadką*.',
        'В субботу туда можно доехать напрямую, а в воскресенье придётся ехать с пересадкой.',
        'On Saturday you can get there directly, but on Sunday you have to change.',
      ],
      [
        '*Jechaliśmy z przesiadką* w Poznaniu i zdążyliśmy jeszcze zjeść tam obiad.',
        'Мы ехали с пересадкой в Познани и даже успели там пообедать.',
        'We changed in Poznań and even had time for lunch there.',
      ],
    ],
    [
      ['*jechać z jedną przesiadką*', 'ехать с одной пересадкой', 'to travel with one change'],
      ['*jechać z dwiema przesiadkami*', 'ехать с двумя пересадками', 'to travel with two changes'],
    ],
    [
      'С пересадкой — z przesiadką, без пересадок — bez przesiadek. В первом случае нужен творительный падеж, во втором — родительный.',
      'Z przesiadką takes the instrumental. For a direct journey say bez przesiadek, with the genitive plural.',
    ]
  ),
  'wysiadam na następnym': page(
    [
      'Dajesz znać, że wysiądziesz na najbliższym przystanku.',
      'Так говорят, когда собираются выйти на следующей остановке.',
      'You’re letting someone know that you’re getting off at the next stop.',
    ],
    [
      [
        '*wysiadam na następnym* przystanku',
        'я выхожу на следующей остановке',
        'I’m getting off at the next stop',
      ],
      [
        'ja też *wysiadam na następnym*',
        'я тоже выхожу на следующей',
        'I’m getting off at the next one too',
      ],
      ['*wysiadamy na następnym*', 'мы выходим на следующей', 'we’re getting off at the next stop'],
      [
        '*wysiada pan na następnym*?',
        'вы выходите на следующей?',
        'are you getting off at the next stop?',
      ],
    ],
    [
      [
        'Proszę mnie przepuścić, *wysiadam na następnym*.',
        'Пропустите меня, пожалуйста, я выхожу на следующей.',
        'Please let me through, I’m getting off at the next stop.',
      ],
      [
        '– Wysiada pani za chwilę? – Tak, *wysiadam na następnym*.',
        '— Вы скоро выходите? — Да, на следующей.',
        '“Are you getting off soon?” “Yes, at the next stop.”',
      ],
      [
        'Nie musisz wstawać, też *wysiadam na następnym*.',
        'Можешь не вставать, я тоже выхожу на следующей.',
        'You don’t have to get up, I’m getting off at the next stop too.',
      ],
    ],
    [
      [
        '*wysiadam na następnym*, przy parku',
        'выхожу на следующей, у парка',
        'I’m getting off at the next stop, by the park',
      ],
      [
        '*wysiadam na następnej* stacji',
        'выхожу на следующей станции',
        'I’m getting off at the next station',
      ],
    ],
    [
      'В автобусе подразумевается przystanek, поэтому na następnym. В метро часто говорят na następnej, имея в виду stacja.',
      'Na następnym refers to przystanek, a stop. Na następnej refers to stacja, a station.',
    ]
  ),
  pętla: page(
    [
      'Miejsce na końcu trasy, gdzie tramwaj lub autobus może zawrócić.',
      'Место в конце маршрута, где трамвай или автобус может развернуться.',
      'A place at the end of a route where a tram or bus can turn round.',
    ],
    [
      ['autobus jedzie do *pętli*', 'автобус идёт до конечной', 'the bus goes to the terminus'],
      ['wysiąść na *pętli*', 'выйти на конечной', 'to get off at the terminus'],
      ['wrócić na *pętlę*', 'вернуться на разворотное кольцо', 'to return to the turning loop'],
      ['kiosk za *pętlą*', 'киоск за разворотным кольцом', 'a kiosk past the turning loop'],
      ['dwie *pętle* tramwajowe', 'два трамвайных кольца', 'two tram turning loops'],
    ],
    [
      [
        'Poczekam na ciebie na *pętli*, przy kiosku.',
        'Я подожду тебя на конечной, у киоска.',
        'I’ll wait for you at the terminus by the kiosk.',
      ],
      [
        'Autobus dojechał na *pętlę* i wszyscy wysiedli.',
        'Автобус доехал до конечной, и все вышли.',
        'The bus reached the terminus and everyone got off.',
      ],
      [
        'Za *pętlą* zaczyna się las. Tam chodzimy z psem na spacer.',
        'За разворотным кольцом начинается лес. Мы там гуляем с собакой.',
        'The woods start past the turning loop. We walk the dog there.',
      ],
    ],
    [
      ['*pętla* autobusowa', 'автобусное кольцо', 'a bus turning loop'],
      [
        'ostatni przystanek przed *pętlą*',
        'последняя остановка перед конечной',
        'the last stop before the terminus',
      ],
    ],
    [
      'Pętla буквально значит «петля». Вопрос Czy to już pętla? означает «Это уже конечная?»',
      'Pętla literally means “loop”. Ask Czy to już pętla? to check if you’ve reached the terminus.',
    ]
  ),
  'komunikacja zastępcza': page(
    [
      'Autobusy lub inne pojazdy, które przez pewien czas jeżdżą zamiast zwykłych połączeń.',
      'Автобусы или другой транспорт, временно заменяющие привычные рейсы.',
      'Buses or other vehicles that temporarily take the place of the usual service.',
    ],
    [
      [
        'działa *komunikacja zastępcza*',
        'ходит временный транспорт',
        'a replacement service is running',
      ],
      [
        'przystanek *komunikacji zastępczej*',
        'остановка временного транспорта',
        'a replacement service stop',
      ],
      [
        'uruchomić *komunikację zastępczą*',
        'запустить временный транспорт',
        'to put on a replacement service',
      ],
      [
        'pojechać *komunikacją zastępczą*',
        'поехать на временном транспорте',
        'to take the replacement service',
      ],
    ],
    [
      [
        'Gdzie jest przystanek *komunikacji zastępczej*?',
        'Где останавливается временный транспорт?',
        'Where is the replacement service stop?',
      ],
      [
        'W weekend zamiast tramwajów będzie kursować *komunikacja zastępcza*.',
        'В выходные вместо трамваев будет ходить временный транспорт.',
        'A replacement service will run instead of trams at the weekend.',
      ],
      [
        'Pojechaliśmy *komunikacją zastępczą* i pierwszy raz zobaczyliśmy dworzec od tyłu.',
        'Мы поехали на временном автобусе и впервые увидели вокзал сзади.',
        'We took the replacement service and saw the back of the station for the first time.',
      ],
    ],
    [
      ['autobusowa *komunikacja zastępcza*', 'автобусы на замену', 'a replacement bus service'],
      [
        'mapa *komunikacji zastępczej*',
        'схема временных маршрутов',
        'a map of replacement services',
      ],
    ],
    [
      'В объявлении вместо общего названия можно услышать autobus zastępczy — «автобус на замену».',
      'A notice may refer to a particular vehicle as autobus zastępczy, a replacement bus.',
    ]
  ),
  'poproszę bilet w obie strony': page(
    [
      'W kasie prosisz o bilet na podróż tam i z powrotem.',
      'Так в кассе просят билет на поездку туда и обратно.',
      'You’re asking the ticket clerk for a ticket to your destination and back.',
    ],
    [
      [
        '*poproszę bilet w obie strony* do Łodzi',
        'мне билет до Лодзи и обратно, пожалуйста',
        'a return to Łódź, please',
      ],
      [
        '*poproszę dwa bilety w obie strony*',
        'два билета туда и обратно, пожалуйста',
        'two return tickets, please',
      ],
      [
        '*poproszę bilet w jedną stronę*',
        'мне билет в одну сторону, пожалуйста',
        'a one-way ticket, please',
      ],
      [
        '*poproszę bilet tam i z powrotem*',
        'билет туда и обратно, пожалуйста',
        'a round-trip ticket, please',
      ],
    ],
    [
      [
        '*Poproszę bilet w obie strony* do Sopotu, z powrotem w niedzielę.',
        'Мне билет до Сопота и обратно, пожалуйста. Обратно в воскресенье.',
        'A return to Sopot, please, coming back on Sunday.',
      ],
      [
        '– W jedną stronę? – Nie, *poproszę bilet w obie strony*.',
        '— В одну сторону? — Нет, мне туда и обратно, пожалуйста.',
        '“One way?” “No, a return ticket, please.”',
      ],
      [
        '*Poproszę bilet w obie strony*. Czy mogę jeszcze wybrać godzinę powrotu?',
        'Мне билет туда и обратно, пожалуйста. А время обратной поездки ещё можно выбрать?',
        'A return ticket, please. Can I still choose the time of the return journey?',
      ],
    ],
    [
      [
        '*poproszę bilet w obie strony* dla dziecka',
        'ребёнку билет туда и обратно, пожалуйста',
        'a child return, please',
      ],
      [
        '*poproszę o bilet w obie strony*',
        'дайте, пожалуйста, билет туда и обратно',
        'could I have a return ticket, please?',
      ],
    ],
    [
      'W obie strony и tam i z powrotem означают «туда и обратно». Билет только на обратный путь — bilet powrotny.',
      'W obie strony and tam i z powrotem both mean “there and back”. Bilet powrotny can mean just the ticket for the journey back.',
    ]
  ),
  'pociąg bezpośredni': page(
    [
      'Pociąg, którym dojeżdżasz do celu bez przesiadania się.',
      'Поезд, на котором можно доехать до места без пересадок.',
      'A train that takes you to your destination without a change.',
    ],
    [
      ['*pociąg bezpośredni* do Lublina', 'прямой поезд до Люблина', 'a direct train to Lublin'],
      ['szukać *pociągu bezpośredniego*', 'искать прямой поезд', 'to look for a direct train'],
      [
        'wrócić *pociągiem bezpośrednim*',
        'вернуться прямым поездом',
        'to take a direct train back',
      ],
      ['dwa *pociągi bezpośrednie*', 'два прямых поезда', 'two direct trains'],
    ],
    [
      [
        'Czy jest *pociąg bezpośredni* do Wrocławia?',
        'Есть прямой поезд до Вроцлава?',
        'Is there a direct train to Wrocław?',
      ],
      [
        'Na *pociąg bezpośredni* trzeba poczekać do wieczora.',
        'Прямого поезда придётся ждать до вечера.',
        'We’ll have to wait until the evening for a direct train.',
      ],
      [
        'Wybraliśmy *pociąg bezpośredni*. Dzieci liczą stacje, a ja liczę kanapki.',
        'Мы выбрали прямой поезд. Дети считают станции, а я считаю бутерброды.',
        'We chose a direct train. The children are counting stations and I’m counting sandwiches.',
      ],
    ],
    [
      ['poranny *pociąg bezpośredni*', 'утренний прямой поезд', 'a direct morning train'],
      ['bilet na *pociąg bezpośredni*', 'билет на прямой поезд', 'a ticket for a direct train'],
    ],
    [
      'Bezpośredni значит «без пересадок». По пути у такого поезда могут быть остановки.',
      'Bezpośredni means you stay on the same train. It may still stop along the way.',
    ]
  ),
  'z którego peronu odjeżdża pociąg': page(
    [
      'Chcesz wiedzieć, na który peron iść przed odjazdem pociągu.',
      'Так спрашивают, с какой платформы уйдёт поезд.',
      'You want to know which platform to go to for your train.',
    ],
    [
      [
        '*z którego peronu odjeżdża pociąg* do Gdańska?',
        'с какой платформы отправляется поезд в Гданьск?',
        'which platform does the train to Gdańsk leave from?',
      ],
      [
        '*z którego peronu odjeżdża ten pociąg*?',
        'с какой платформы уходит этот поезд?',
        'which platform does this train leave from?',
      ],
      [
        '*z którego peronu odjedzie pociąg*?',
        'с какой платформы отправится поезд?',
        'which platform will the train leave from?',
      ],
      [
        '*z którego peronu odjeżdżamy*?',
        'с какой платформы мы отправляемся?',
        'which platform are we leaving from?',
      ],
    ],
    [
      [
        'Przepraszam, *z którego peronu odjeżdża pociąg* do Poznania?',
        'Извините, с какой платформы отправляется поезд до Познани?',
        'Excuse me, which platform does the train to Poznań leave from?',
      ],
      [
        'Na bilecie nie napisano, *z którego peronu odjeżdża pociąg*.',
        'На билете не написано, с какой платформы уходит поезд.',
        'The ticket doesn’t say which platform the train leaves from.',
      ],
      [
        '– *Z którego peronu odjeżdża pociąg* do Opola? – Z drugiego, zaraz za schodami.',
        '— С какой платформы уходит поезд в Ополе? — Со второй, сразу за лестницей.',
        '“Which platform does the train to Opole leave from?” “Platform two, just past the stairs.”',
      ],
    ],
    [
      [
        'sprawdzić, *z którego peronu odjeżdża pociąg*',
        'проверить, с какой платформы отправляется поезд',
        'to check which platform the train leaves from',
      ],
      [
        '*z którego toru odjeżdża pociąg*?',
        'с какого пути отправляется поезд?',
        'which track does the train leave from?',
      ],
    ],
    [
      'Peron — платформа, tor — путь. В объявлении z toru trzeciego przy peronie drugim поезд отправляется с третьего пути у второй платформы.',
      'Peron is the platform and tor is the track. Z toru trzeciego przy peronie drugim means “from track three at platform two”.',
    ]
  ),
  wagon: page(
    [
      'Część pociągu, w której jadą ludzie albo przewozi się towary.',
      'Часть поезда, в которой едут пассажиры или перевозят грузы.',
      'A part of a train that carries people or goods.',
    ],
    [
      ['pierwszy *wagon*', 'первый вагон', 'the first carriage'],
      ['numer *wagonu*', 'номер вагона', 'the carriage number'],
      ['między *wagonami*', 'между вагонами', 'between carriages'],
      ['w ostatnim *wagonie*', 'в последнем вагоне', 'in the last carriage'],
      ['cztery *wagony*', 'четыре вагона', 'four carriages'],
    ],
    [
      [
        'Przepraszam, czy to *wagon* numer dwanaście?',
        'Извините, это двенадцатый вагон?',
        'Excuse me, is this carriage twelve?',
      ],
      [
        'W którym *wagonie* można kupić kawę?',
        'В каком вагоне можно купить кофе?',
        'Which carriage can I get coffee in?',
      ],
      [
        'Dopiero po godzinie odkryliśmy, że jedziemy w różnych *wagonach* tego samego pociągu.',
        'Только через час мы обнаружили, что едем в разных вагонах одного поезда.',
        'It took us an hour to realise we were in different carriages of the same train.',
      ],
    ],
    [
      ['*wagon* restauracyjny', 'вагон-ресторан', 'a dining car'],
      ['*wagon* sypialny', 'спальный вагон', 'a sleeping car'],
    ],
    [
      'Сначала ищут wagon — вагон, потом przedział — купе и miejsce — место.',
      'Wagon is the carriage, przedział the compartment and miejsce your seat.',
    ]
  ),
  konduktor: page(
    [
      'Pracownik kolei, który w pociągu sprawdza bilety i pomaga pasażerom.',
      'Сотрудник железной дороги, который проверяет билеты в поезде и помогает пассажирам.',
      'A railway employee who checks tickets on a train and helps passengers.',
    ],
    [
      ['idzie *konduktor*', 'идёт проводник', 'the conductor is coming'],
      ['zapytać *konduktora*', 'спросить у проводника', 'to ask the conductor'],
      [
        'pokazać *konduktorowi* bilet',
        'показать проводнику билет',
        'to show the conductor a ticket',
      ],
      ['porozmawiać z *konduktorem*', 'поговорить с проводником', 'to speak to the conductor'],
    ],
    [
      [
        '*Konduktor* pomógł mi znaleźć wolne miejsce.',
        'Проводник помог мне найти свободное место.',
        'The conductor helped me find a free seat.',
      ],
      [
        'Zapytajmy *konduktora*, ile mamy czasu na przesiadkę.',
        'Давай спросим у проводника, сколько у нас времени на пересадку.',
        'Let’s ask the conductor how much time we have to change trains.',
      ],
      [
        'Chciałam pokazać *konduktorowi* bilet, a pokazałam mu zdjęcie kota.',
        'Я хотела показать проводнику билет, а показала фотографию кота.',
        'I meant to show the conductor my ticket but showed him a photo of my cat.',
      ],
    ],
    [
      [
        'kupić bilet u *konduktora*',
        'купить билет у проводника',
        'to buy a ticket from the conductor',
      ],
      ['panie *konduktorze*', 'господин проводник', 'excuse me, conductor'],
    ],
    [
      'Поезд ведёт maszynista — машинист. Пассажиров в вагоне обслуживает konduktor или konduktorka.',
      'The train driver is the maszynista. Konduktor or konduktorka is the conductor who works with passengers.',
    ]
  ),
  miejscówka: page(
    [
      'W podróży pociągiem to rezerwacja miejsca o konkretnym numerze.',
      'В разговоре о поезде так называют бронь места с определённым номером.',
      'When talking about train travel, it means a reservation for a specific seat.',
    ],
    [
      ['moja *miejscówka*', 'моя бронь места', 'my seat reservation'],
      ['brak *miejscówek*', 'нет мест для бронирования', 'no seat reservations available'],
      ['kupić *miejscówkę*', 'забронировать и оплатить место', 'to buy a seat reservation'],
      ['bilet z *miejscówką*', 'билет с указанием места', 'a ticket with a reserved seat'],
    ],
    [
      [
        'Czy ten bilet jest z *miejscówką*?',
        'В этом билете предусмотрено конкретное место?',
        'Does this ticket include a seat reservation?',
      ],
      [
        'Mamy dwie *miejscówki* w różnych przedziałach.',
        'У нас забронированы два места в разных купе.',
        'We’ve got seats reserved in two different compartments.',
      ],
      [
        'Na mojej *miejscówce* widnieje numer dwanaście, a tam już ktoś siedzi.',
        'У меня забронировано двенадцатое место, а там уже кто-то сидит.',
        'My reservation says seat twelve, but someone’s already sitting there.',
      ],
    ],
    [
      [
        'bilet bez *miejscówki*',
        'билет без закреплённого места',
        'a ticket without a seat reservation',
      ],
      ['*miejscówka* przy przejściu', 'бронь места у прохода', 'an aisle seat reservation'],
    ],
    [
      'В разговоре о встречах и отдыхе miejscówka значит «местечко». Fajna miejscówka — «классное местечко».',
      'Away from the railway, miejscówka can also mean a spot to meet or hang out. Fajna miejscówka means “a nice spot”.',
    ]
  ),
  'miejsce przy oknie': page(
    [
      'Siedzenie tuż obok okna w pociągu, autobusie albo samolocie.',
      'Сиденье у самого окна в поезде, автобусе или самолёте.',
      'A seat next to the window on a train, bus or plane.',
    ],
    [
      ['poproszę *miejsce przy oknie*', 'мне место у окна, пожалуйста', 'a window seat, please'],
      ['nie ma już *miejsc przy oknie*', 'мест у окна уже нет', 'there are no window seats left'],
      [
        'zamienić miejsce przy przejściu na *miejsce przy oknie*',
        'поменять место у прохода на место у окна',
        'to swap an aisle seat for a window seat',
      ],
      ['dwa *miejsca przy oknie*', 'два места у окна', 'two window seats'],
    ],
    [
      [
        'Czy mogę wybrać *miejsce przy oknie*?',
        'Можно мне выбрать место у окна?',
        'Can I choose a window seat?',
      ],
      [
        'Dla syna zarezerwowałam *miejsce przy oknie*, bo lubi liczyć mosty.',
        'Я забронировала сыну место у окна, потому что он любит считать мосты.',
        'I booked a window seat for my son because he likes counting bridges.',
      ],
      [
        'Ustąpiłem babci *miejsca przy oknie* i usiadłem obok niej.',
        'Я уступил бабушке место у окна и сел рядом с ней.',
        'I gave Grandma my window seat and sat down next to her.',
      ],
    ],
    [
      ['zająć *miejsce przy oknie*', 'занять место у окна', 'to take a window seat'],
      ['*miejsce przy przejściu*', 'место у прохода', 'an aisle seat'],
    ],
    [
      'При обозначении места после przy нужен местный падеж. У окна будет przy oknie, у прохода — przy przejściu.',
      'Use the locative after przy for location. Przy oknie means “by the window” and przy przejściu means “by the aisle”.',
    ]
  ),
  'czy to miejsce jest wolne': page(
    [
      'Zanim usiądziesz, pytasz, czy ktoś już zajmuje to miejsce.',
      'Так перед тем, как сесть, уточняют, свободно ли место.',
      'You ask if a seat is available before sitting down.',
    ],
    [
      [
        'przepraszam, *czy to miejsce jest wolne*?',
        'извините, это место свободно?',
        'excuse me, is this seat free?',
      ],
      ['*czy te miejsca są wolne*?', 'эти места свободны?', 'are these seats free?'],
      ['*czy tu jest wolne*?', 'здесь свободно?', 'is this seat free?'],
      [
        '*czy to miejsce jest jeszcze wolne*?',
        'это место ещё свободно?',
        'is this seat still available?',
      ],
    ],
    [
      [
        '– *Czy to miejsce jest wolne*? – Tak, proszę siadać.',
        '— Это место свободно? — Да, садитесь, пожалуйста.',
        '“Is this seat free?” “Yes, please sit down.”',
      ],
      [
        '– *Czy to miejsce jest wolne*? – Niestety, tu siedzi mój kolega.',
        '— Это место свободно? — К сожалению, здесь сидит мой друг.',
        '“Is this seat free?” “Sorry, my friend’s sitting here.”',
      ],
      [
        'W kawiarni zapytałam, *czy to miejsce jest wolne*, i tak poznałam męża.',
        'В кафе я спросила, свободно ли это место, и так познакомилась с мужем.',
        'I asked if the seat was free in a café and that’s how I met my husband.',
      ],
    ],
    [
      [
        '*czy to miejsce jest wolne* do Krakowa?',
        'это место свободно до Кракова?',
        'is this seat free as far as Kraków?',
      ],
      [
        '*czy to miejsce obok jest wolne*?',
        'соседнее место свободно?',
        'is the seat next to you free?',
      ],
    ],
    [
      'Обрати внимание на ответ. На вопрос Czy to miejsce jest wolne? слово tak значит «да, свободно». На Czy tu ktoś siedzi? — «да, здесь сидят».',
      'The answer tak depends on the question. Here it means the seat is free. After Czy tu ktoś siedzi? it means someone is sitting here.',
    ]
  ),
  'zdążyć na przesiadkę': page(
    [
      'Dotrzeć do następnego autobusu, tramwaju lub pociągu przed jego odjazdem.',
      'Успеть пересесть на следующий автобус, трамвай или поезд до его отправления.',
      'To reach the next bus, tram or train in time to catch it.',
    ],
    [
      ['czy *zdążę na przesiadkę*?', 'я успею на пересадку?', 'will I make my connection?'],
      [
        'musimy *zdążyć na przesiadkę*',
        'нам нужно успеть на пересадку',
        'we need to make our connection',
      ],
      [
        'ledwo *zdążyliśmy na przesiadkę*',
        'мы едва успели на пересадку',
        'we only just made our connection',
      ],
      [
        'zwykle *zdążam na przesiadkę*',
        'я обычно успеваю на пересадку',
        'I usually make my connection',
      ],
    ],
    [
      [
        'Mamy tylko pięć minut. Czy *zdążymy na przesiadkę*?',
        'У нас всего пять минут. Мы успеем на пересадку?',
        'We only have five minutes. Will we make our connection?',
      ],
      [
        'Nie *zdążyłam na przesiadkę*, więc czekam na kolejny autobus.',
        'Я не успела на пересадку и теперь жду следующий автобус.',
        'I missed my connection, so I’m waiting for the next bus.',
      ],
      [
        '*Zdążyliśmy na przesiadkę* tylko dlatego, że drugi pociąg też miał opóźnienie.',
        'Мы успели на пересадку только потому, что второй поезд тоже опоздал.',
        'We only made our connection because the second train was late too.',
      ],
    ],
    [
      [
        '*zdążyć na przesiadkę* w Warszawie',
        'успеть на пересадку в Варшаве',
        'to make a connection in Warsaw',
      ],
      [
        'jak *zdążyć na przesiadkę* w trzy minuty?',
        'как успеть на пересадку за три минуты?',
        'how can I make a connection in three minutes?',
      ],
    ],
    [
      'На что успеть — na и винительный падеж. Можно сказать zdążyć na przesiadkę, na pociąg или na autobus.',
      'Use na with the accusative for what you need to catch. You can say zdążyć na przesiadkę, na pociąg or na autobus.',
    ]
  ),
  'jechać na gapę': page(
    [
      'Potocznie o jeździe bez ważnego biletu.',
      'Разговорное выражение для поездки без действительного билета.',
      'An informal expression for travelling without a valid ticket.',
    ],
    [
      ['*jechać na gapę* autobusem', 'ехать зайцем в автобусе', 'to ride a bus without a ticket'],
      ['ktoś *jedzie na gapę*', 'кто-то едет зайцем', 'someone is travelling without a ticket'],
      ['*jechaliśmy na gapę*', 'мы ехали без билетов', 'we were travelling without tickets'],
      ['często *jeździ na gapę*', 'часто ездит зайцем', 'often travels without a ticket'],
    ],
    [
      [
        'Zapomniałem kupić bilet i pół drogi *jechałem na gapę*.',
        'Я забыл купить билет и полпути проехал зайцем.',
        'I forgot to buy a ticket and spent half the journey travelling without one.',
      ],
      [
        'Nie chcę *jechać na gapę*. Poczekaj, kupię bilet w aplikacji.',
        'Я не хочу ехать зайцем. Подожди, куплю билет в приложении.',
        'I don’t want to ride without a ticket. Hang on, I’ll buy one in the app.',
      ],
      [
        'Gdyby mój kot mógł *jechać na gapę*, już siedziałby w twojej torbie.',
        'Если бы мой кот мог ехать зайцем, он бы уже сидел у тебя в сумке.',
        'If my cat could sneak on without a ticket, he’d already be in your bag.',
      ],
    ],
    [
      ['*jechać na gapę* tramwajem', 'ехать зайцем в трамвае', 'to ride a tram without a ticket'],
      [
        '*jechać na gapę* przez całe miasto',
        'проехать зайцем через весь город',
        'to ride across town without paying',
      ],
    ],
    [
      'Устойчивое выражение na gapę остаётся без изменений. Сам пассажир без билета — gapowicz или gapowiczka.',
      'The expression na gapę stays the same. A passenger riding without a ticket is a gapowicz or gapowiczka.',
    ]
  ),
};
