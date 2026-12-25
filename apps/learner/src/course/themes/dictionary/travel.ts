import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  nocleg: page(
    [
      'Miejsce, w którym śpi się w podróży: hotel, pokój, namiot, czasem kanapa kolegi.',
      'Место, где спят в поездке: отель, комната, палатка, а иногда диван приятеля.',
      'Where you sleep when you travel: a hotel, a room, a tent, sometimes a friend’s sofa.',
    ],
    [
      ['tani *nocleg*', 'дешёвый ночлег', 'a cheap place to stay'],
      ['szukać *noclegu*', 'искать, где переночевать', 'to look for somewhere to stay'],
      ['pięć *noclegów* ze śniadaniem', 'пять ночей с завтраком', 'five nights with breakfast'],
      ['zapłacić za *noclegi*', 'заплатить за ночёвки', 'to pay for the nights'],
      ['wycieczka z *noclegiem*', 'поездка с ночёвкой', 'an overnight trip'],
    ],
    [
      [
        'W cenie jest *nocleg* i śniadanie, a kogut budzi gości za darmo.',
        'В цену входят ночлег и завтрак, а петух будит гостей бесплатно.',
        'The price covers the night and breakfast, and the rooster wakes guests for free.',
      ],
      [
        'Nie znaleźliśmy *noclegu*, więc całą noc zwiedzaliśmy dworzec.',
        'Ночлега мы не нашли, поэтому всю ночь осматривали вокзал.',
        'We found nowhere to stay, so we spent the night sightseeing at the station.',
      ],
      [
        'O *nocleg* w górach na sierpień trzeba zadbać już w marcu.',
        'О ночлеге в горах на август надо позаботиться ещё в марте.',
        'If you want a room in the mountains in August, see to it in March.',
      ],
    ],
    [
      ['zarezerwować *nocleg*', 'забронировать жильё', 'to book a place to stay'],
      ['*nocleg* pod namiotem', 'ночёвка в палатке', 'a night in a tent'],
    ],
    [
      'Русское «ночлег» звучит немного по-книжному, а польское nocleg – обычное слово с любого сайта для туристов.',
      'It’s the usual word on every booking site: nocleg for one night, noclegi for several.',
    ]
  ),
  zarezerwować: page(
    [
      'Zadzwonić albo kliknąć wcześniej, żeby nikt inny nie zajął stolika czy pokoju.',
      'Позвонить или кликнуть заранее, чтобы столик или комнату не занял кто-то другой.',
      'To ring or click in advance, so that nobody else takes your table or room.',
    ],
    [
      ['*zarezerwuj* stolik na dwie osoby', 'забронируй столик на двоих', 'book a table for two'],
      [
        'chciałbym *zarezerwować* pokój',
        'я бы хотел забронировать номер',
        'I’d like to book a room',
      ],
      [
        '*zarezerwowaliśmy* miejsca przy oknie',
        'мы забронировали места у окна',
        'we’ve booked window seats',
      ],
      [
        'zawsze *rezerwuję* przez internet',
        'всегда бронирую через интернет',
        'I always book online',
      ],
    ],
    [
      [
        '*Zarezerwowałem* hotel na zły miesiąc i teraz mam pusty lipiec.',
        'Отель забронирован не на тот месяц, и теперь июль у меня пустой.',
        'I booked the hotel for the wrong month, and now my July is empty.',
      ],
      [
        'Restaurację na walentynki trzeba *zarezerwować*, zanim się kogoś pozna.',
        'Ресторан на День влюблённых надо бронировать ещё до знакомства.',
        'You have to book a restaurant for Valentine’s Day before you even meet someone.',
      ],
      [
        'Proszę *zarezerwować* dwie godziny, bo profesor lubi zaczynać od początku świata.',
        'Просьба выделить два часа: профессор любит начинать с сотворения мира.',
        'Please set aside two hours, since the professor likes to begin with the beginning of the world.',
      ],
    ],
    [
      ['*zarezerwować* bilet', 'забронировать билет', 'to book a ticket'],
      ['*zarezerwować* z wyprzedzeniem', 'забронировать заранее', 'to book in advance'],
    ],
    [
      'Не путай с zabronić – «запретить». Есть и zabronować, но так говорят только о поле и бороне.',
      'Don’t mix it up with zabronić, which means to forbid.',
    ]
  ),
  bagaż: page(
    [
      'Wszystko, co zabierasz w podróż: walizki, torby, plecaki.',
      'Всё, что едет с тобой: чемоданы, сумки, рюкзаки. Одно слово на всю кучу.',
      'Everything that travels with you: suitcases, bags, backpacks. One word for the whole pile.',
    ],
    [
      ['ciężki *bagaż*', 'тяжёлый багаж', 'heavy luggage'],
      ['podróżować bez *bagażu*', 'путешествовать без багажа', 'to travel without luggage'],
      ['stać nad *bagażem*', 'стоять над багажом', 'to stand over one’s luggage'],
      ['co jest w *bagażu*?', 'что в багаже?', 'what’s in the luggage?'],
      ['czekać na *bagaże*', 'ждать багаж', 'to wait for the luggage'],
    ],
    [
      [
        'Czyj to *bagaż*? Od godziny tyka, a budzika nikt nie wyłącza.',
        'Чей это багаж? Уже час тикает, а будильник никто не выключает.',
        'Whose luggage is this? It’s been ticking for an hour, and nobody turns the alarm clock off.',
      ],
      [
        'Szarlotka nie ma *bagażu*, bo włożyła na siebie wszystkie ubrania.',
        'У Шарлотки багажа нет: вся одежда на ней.',
        'Szarlotka has no luggage, because she’s wearing all her clothes.',
      ],
      [
        'Za *bagaż* powyżej dziesięciu kilogramów trzeba dopłacić.',
        'За багаж тяжелее десяти килограммов нужно доплатить.',
        'There’s an extra charge for luggage over ten kilos.',
      ],
    ],
    [
      ['*bagaż* podręczny', 'ручная кладь', 'hand luggage'],
      ['nadać *bagaż*', 'сдать багаж', 'to check in one’s luggage'],
      ['odebrać *bagaż*', 'получить багаж', 'to collect one’s luggage'],
    ],
    [
      'Багажник машины – это bagażnik, а bagaż в нём лежит.',
      'The boot of a car is bagażnik, and the bagaż goes into it.',
    ]
  ),
  lotnisko: page(
    [
      'Stąd odlatują samoloty. Kawa kosztuje tu tyle co obiad w mieście.',
      'Отсюда улетают самолёты. Кофе тут стоит как обед в городе.',
      'Planes leave from here. A coffee costs as much as lunch in town.',
    ],
    [
      ['jechać na *lotnisko*', 'ехать в аэропорт', 'to go to the airport'],
      ['spotkać się na *lotnisku*', 'встретиться в аэропорту', 'to meet at the airport'],
      ['autobus z *lotniska*', 'автобус из аэропорта', 'the bus from the airport'],
      ['hotel przed *lotniskiem*', 'отель перед аэропортом', 'a hotel outside the airport'],
      ['duże *lotniska* są męczące', 'большие аэропорты утомляют', 'big airports are tiring'],
    ],
    [
      [
        'Na *lotnisku* kazali profesorowi zdjąć buty, a on zdjął też krawat.',
        'В аэропорту профессора попросили снять ботинки, а он снял и галстук.',
        'At the airport they told the professor to take off his shoes, and he took off his tie too.',
      ],
      [
        'Z *lotniska* do centrum jeździ pociąg, z centrum na lotnisko głównie taksówki.',
        'Из аэропорта в центр ходит поезд, а из центра в аэропорт – в основном такси.',
        'There’s a train from the airport to the centre, but mostly taxis the other way.',
      ],
      [
        'Odbierzesz mnie z *lotniska*? Poznasz mnie po minie i po braku walizki.',
        'Встретишь меня в аэропорту? Узнаешь по лицу и по отсутствию чемодана.',
        'Will you pick me up from the airport? You’ll know me by my face and my missing suitcase.',
      ],
    ],
    [
      [
        'odebrać kogoś z *lotniska*',
        'встретить кого-то в аэропорту',
        'to pick somebody up from the airport',
      ],
      ['pokój w pobliżu *lotniska*', 'номер рядом с аэропортом', 'a room near the airport'],
    ],
    [
      'Едут на lotnisko, приезжают из него: z lotniska. Не «jechać do» и не «być w».',
      'You go na lotnisko, you are na lotnisku and you come back z lotniska. Not „jechać do” and not „być w”.',
    ]
  ),
  peron: page(
    [
      'Tu czeka się na pociąg i słucha, że będzie opóźniony.',
      'Здесь ждут поезд и слушают объявления о том, что он опаздывает.',
      'Where you wait for a train and listen to how late it will be.',
    ],
    [
      ['*peron* trzeci', 'третья платформа', 'platform three'],
      ['pociąg z *peronu* drugiego', 'поезд со второй платформы', 'the train from platform two'],
      ['czekać na *peronie*', 'ждать на платформе', 'to wait on the platform'],
      ['wyjść na *perony*', 'выйти к поездам', 'to go out to the platforms'],
      [
        'przejście między *peronami*',
        'переход между платформами',
        'a passage between the platforms',
      ],
    ],
    [
      [
        'Zmienili *peron* w ostatniej chwili i dwieście osób zaczęło biec w jedną stronę.',
        'Платформу поменяли в последний момент, и двести человек побежали в одну сторону.',
        'They changed the platform at the last minute, and two hundred people ran the same way.',
      ],
      [
        'Na *peronie* stał tylko pan Rudek i machał do pustego pociągu.',
        'На платформе стоял только Рудек и махал пустому поезду.',
        'Only Rudek stood on the platform, waving at an empty train.',
      ],
      [
        'Proszę odsunąć się od krawędzi *peronu*.',
        'Просьба отойти от края платформы.',
        'Please stand back from the edge of the platform.',
      ],
    ],
    [
      ['tor przy *peronie*', 'путь у платформы', 'the track at the platform'],
      ['krawędź *peronu*', 'край платформы', 'the edge of the platform'],
    ],
    [
      'На вокзале скажут: tor czwarty przy peronie drugim. Tor – это рельсы, peron – место, где стоят люди.',
      'At the station you’ll hear: tor czwarty przy peronie drugim. Tor is the track, peron is where people stand.',
    ]
  ),
  przesiadka: page(
    [
      'Wysiadasz z jednego pociągu i wsiadasz do drugiego.',
      'Выходишь из одного поезда и садишься в другой. Или бежишь к нему с чемоданом.',
      'You get off one train and onto another. Or you run for it with your suitcase.',
    ],
    [
      ['bez *przesiadki*', 'без пересадки', 'direct, without a change'],
      ['z jedną *przesiadką*', 'с одной пересадкой', 'with one change'],
      ['czas na *przesiadkę*', 'время на пересадку', 'time to change'],
      ['dwie *przesiadki* po drodze', 'две пересадки в пути', 'two changes on the way'],
      [
        'po *przesiadce* zostały dwie godziny',
        'после пересадки осталось два часа',
        'two hours left after the change',
      ],
    ],
    [
      [
        'Jest połączenie z trzema *przesiadkami*, ale taniej wyjdzie rower.',
        'Есть вариант с тремя пересадками, но на велосипеде дешевле.',
        'There’s a connection with three changes, but it’s cheaper by bike.',
      ],
      [
        'Przez opóźnienie nie zdążyliśmy na *przesiadkę* i zostaliśmy w Koluszkach na kolacji.',
        'Из-за опоздания мы не успели на пересадку и остались ужинать в Колюшках.',
        'Because of the delay we missed our connection and stayed for dinner in Koluszki.',
      ],
      [
        'Do opery dojedziesz tramwajem bez *przesiadki*, wystarczy nie zasnąć.',
        'До оперы трамвай идёт без пересадки, главное – не заснуть.',
        'The tram takes you to the opera without a change; just don’t fall asleep.',
      ],
    ],
    [
      ['mieć *przesiadkę* w Łodzi', 'пересаживаться в Лодзи', 'to change in Łódź'],
      ['zdążyć na *przesiadkę*', 'успеть на пересадку', 'to make one’s connection'],
    ],
    [
      'Глагол – przesiadać się: Gdzie się przesiadamy? Na przesiadkę можно zdążyć или spóźnić się.',
      'The verb is przesiadać się: Gdzie się przesiadamy? – Where do we change?',
    ]
  ),
  wycieczka: page(
    [
      'Krótki wyjazd dla przyjemności, z kanapkami i z powrotem do domu.',
      'Короткая поездка для удовольствия: с бутербродами и с возвращением домой.',
      'A short outing for fun, with sandwiches and a way back home.',
    ],
    [
      ['*wycieczka* do Krakowa', 'поездка в Краков', 'a trip to Kraków'],
      ['jechać na *wycieczkę*', 'ехать на экскурсию', 'to go on a trip'],
      ['wrócić z *wycieczki*', 'вернуться из поездки', 'to come back from a trip'],
      ['spotkać się na *wycieczce*', 'встретиться в поездке', 'to meet on a trip'],
      ['program *wycieczek*', 'программа экскурсий', 'the programme of trips'],
    ],
    [
      [
        'Na *wycieczce* rowerowej okazało się, że tylko Dzejson ma rower.',
        'На велосипедной прогулке выяснилось, что велосипед есть только у Джейсона.',
        'On the cycling trip it turned out that only Dzejson had a bike.',
      ],
      [
        'Po trzech godzinach *wycieczki* przewodnik zapytał nas, gdzie jesteśmy.',
        'Через три часа экскурсии гид спросил у нас, где мы.',
        'Three hours into the trip the guide asked us where we were.',
      ],
      [
        'Szkoła planuje *wycieczkę* do muzeum mydła, więc wszyscy wrócą czyści.',
        'Школа планирует поездку в музей мыла, так что все вернутся чистыми.',
        'The school is planning a trip to a soap museum, so everybody will come back clean.',
      ],
    ],
    [
      ['*wycieczka* szkolna', 'школьная экскурсия', 'a school trip'],
      ['*wycieczka* w góry', 'поход в горы', 'a trip to the mountains'],
    ],
    [
      'Экскурсия с гидом по музею – это скорее zwiedzanie z przewodnikiem, а wycieczka – вся поездка.',
      'A guided tour of a museum is zwiedzanie z przewodnikiem. Wycieczka is the whole day out.',
    ]
  ),
  przewodnik: page(
    [
      'Książka o mieście albo człowiek, który po nim prowadzi. Człowiek opowiada też dowcipy.',
      'И книга о городе, и человек, который по нему водит. Человек ещё и шутит.',
      'Both a book about a city and the person who shows you round. The person also tells jokes.',
    ],
    [
      [
        'nasz *przewodnik* mówi po rosyjsku',
        'наш гид говорит по-русски',
        'our guide speaks Russian',
      ],
      [
        'kupić *przewodnik* po Gdańsku',
        'купить путеводитель по Гданьску',
        'to buy a guidebook to Gdańsk',
      ],
      ['iść za *przewodnikiem*', 'идти за гидом', 'to follow the guide'],
      ['zapytać *przewodnika*', 'спросить гида', 'to ask the guide'],
      ['według *przewodników*', 'если верить путеводителям', 'according to the guidebooks'],
    ],
    [
      [
        'Zgubiliśmy się, bo każdy z nas szedł za innym *przewodnikiem*.',
        'Мы потерялись, потому что все шли за разными гидами.',
        'We got lost, because each of us was following a different guide.',
      ],
      [
        'W *przewodniku* piszą, że plaża jest pusta, i dlatego są tu wszyscy.',
        'В путеводителе пишут, что пляж пустой, поэтому все здесь.',
        'The guidebook says the beach is empty, which is why everybody is here.',
      ],
      [
        '*Przewodnik* powiedział, że w tej wieży straszy, i sam nie wszedł.',
        'Гид сказал, что в этой башне водятся привидения, и сам не вошёл.',
        'The guide said the tower was haunted, and he didn’t go in himself.',
      ],
    ],
    [
      ['*przewodnik* turystyczny', 'экскурсовод', 'a tour guide'],
      ['*przewodnik* po muzeum', 'путеводитель по музею', 'a guide to the museum'],
    ],
    [
      'Проводник в поезде – konduktor, а путеводитель «по чему» – przewodnik po czym: po Polsce, po mieście.',
      'A guide to a place takes po: przewodnik po Polsce, przewodnik po mieście.',
    ]
  ),
  zwiedzać: page(
    [
      'Chodzić po mieście albo muzeum i wszystko oglądać.',
      'Ходить по городу или музею и всё рассматривать, пока не откажут ноги.',
      'To walk round a city or a museum and look at everything until your feet give up.',
    ],
    [
      ['*zwiedzamy* stare miasto', 'мы осматриваем старый город', 'we’re seeing the old town'],
      [
        'lubię *zwiedzać* sam',
        'я люблю осматривать всё в одиночку',
        'I like sightseeing on my own',
      ],
      [
        'co *zwiedziliście* w Gdańsku?',
        'что вы посмотрели в Гданьске?',
        'what did you see in Gdańsk?',
      ],
      [
        '*zwiedzę* wszystko w jeden dzień',
        'осмотрю всё за один день',
        'I’ll see it all in one day',
      ],
      [
        'turyści *zwiedzają* zamek',
        'туристы осматривают замок',
        'tourists are visiting the castle',
      ],
    ],
    [
      [
        'Najpierw *zwiedzimy* muzeum, a potem usiądziemy i już nie wstaniemy.',
        'Сначала осмотрим музей, а потом сядем и больше не встанем.',
        'First we’ll go round the museum, then we’ll sit down and never get up again.',
      ],
      [
        'Rodzice *zwiedzali* zamek, a dzieci przez dwie godziny oglądały jednego kota.',
        'Родители осматривали замок, а дети два часа рассматривали одного кота.',
        'The parents went round the castle while the children looked at one cat for two hours.',
      ],
      [
        'Żeby *zwiedzić* całe miasto, wystarczy raz pomylić tramwaj.',
        'Чтобы посмотреть весь город, достаточно один раз перепутать трамвай.',
        'To see the whole city, all you have to do is take the wrong tram once.',
      ],
    ],
    [
      ['*zwiedzać* z przewodnikiem', 'осматривать с гидом', 'to go on a guided tour'],
      ['*zwiedzać* świat', 'ездить по миру', 'to see the world'],
    ],
    [
      'Zwiedzać можно место, но не человека: друзей odwiedzamy. Zwiedzam babcię звучит так, будто бабушка – музей.',
      'You zwiedzać places, but you odwiedzać people. Zwiedzam babcię would turn grandma into a museum.',
    ]
  ),
  pamiątka: page(
    [
      'Mała rzecz z podróży, która potem latami zbiera kurz.',
      'Мелочь из поездки, которая потом годами собирает пыль. И вообще вещь, которая хранит память.',
      'A little thing from a trip that then gathers dust for years. Also anything that keeps a memory.',
    ],
    [
      ['*pamiątka* z Krakowa', 'сувенир из Кракова', 'a souvenir from Kraków'],
      ['sklep z *pamiątkami*', 'сувенирный магазин', 'a souvenir shop'],
      ['kupić coś na *pamiątkę*', 'купить что-нибудь на память', 'to buy something as a keepsake'],
      ['pudełko *pamiątek*', 'коробка с сувенирами', 'a box of souvenirs'],
      [
        'po tej *pamiątce* poznaję wujka',
        'по этому сувениру узнаю дядю',
        'one look at this souvenir and I know it’s from my uncle',
      ],
    ],
    [
      [
        'Zrobiliśmy sobie zdjęcie na *pamiątkę*, choć wszyscy mają na nim zamknięte oczy.',
        'Мы сфотографировались на память, хотя на снимке у всех закрыты глаза.',
        'We took a photo to remember it by, though everybody’s eyes are closed in it.',
      ],
      [
        'Ten zegarek to rodzinna *pamiątka*, dlatego od wojny nikt go nie naprawił.',
        'Эти часы – семейная реликвия, поэтому со времён войны их никто не чинил.',
        'This watch is a family heirloom, so nobody has repaired it since the war.',
      ],
      [
        'W sklepie z *pamiątkami* było wszystko oprócz rzeczy z tego miasta.',
        'В сувенирном магазине было всё, кроме вещей из этого города.',
        'The souvenir shop had everything except things from this town.',
      ],
    ],
    [
      ['*pamiątka* rodzinna', 'семейная реликвия', 'a family heirloom'],
      ['na *pamiątkę*', 'на память', 'as a keepsake'],
    ],
    [
      'Памятка с правилами – это instrukcja или ulotka, а память в голове – pamięć.',
      'The memory in your head is pamięć. A pamiątka is a thing you can hold.',
    ]
  ),
  'spakować się': page(
    [
      'Włożyć do walizki wszystko, co potrzebne, i usiąść na niej, żeby się zamknęła.',
      'Сложить в чемодан всё нужное и сесть сверху, чтобы он закрылся.',
      'To put everything you need into a suitcase and sit on it so that it shuts.',
    ],
    [
      ['*spakuj się* wieczorem', 'собери вещи вечером', 'pack in the evening'],
      ['muszę *się spakować*', 'мне надо собрать вещи', 'I have to pack'],
      ['*spakowaliśmy się* w godzinę', 'мы собрались за час', 'we packed in an hour'],
      ['*pakuję się* od rana', 'собираю вещи с самого утра', 'I’ve been packing since morning'],
    ],
    [
      [
        'Bociana *spakowała się* na weekend i teraz szuka kogoś do trzeciej walizki.',
        'Бочана собралась на выходные и теперь ищет, кто понесёт третий чемодан.',
        'Bociana has packed for the weekend and now needs somebody to carry the third suitcase.',
      ],
      [
        'Zawsze *pakuję się* w ostatniej chwili i latem biorę pięć swetrów.',
        'Я всегда собираюсь в последний момент и беру летом пять свитеров.',
        'I always pack at the last minute and take five jumpers in summer.',
      ],
      [
        'Kot położył się w walizce, czyli też *się spakował*.',
        'Кот улёгся в чемодан, то есть тоже собрался.',
        'The cat has lain down in the suitcase, so he’s packed too.',
      ],
    ],
    [
      ['*spakować się* na wyjazd', 'собраться в поездку', 'to pack for a trip'],
      ['*spakować się* do plecaka', 'уложить вещи в рюкзак', 'to pack everything into a backpack'],
    ],
    [
      'Если вещь названа, się не нужно: spakować walizkę. А собраться с друзьями – spotkać się, чемоданы тут ни при чём.',
      'When you name the thing, there is no się: spakować walizkę. On its own it’s spakować się.',
    ]
  ),
  'zgubić się': page(
    [
      'Nie wiedzieć już, gdzie się jest i którędy wrócić.',
      'Больше не понимать, где находишься и как вернуться. Говорят и о вещах: ключи тоже теряются.',
      'To have no idea where you are or how to get back. Things do it too: keys get lost all the time.',
    ],
    [
      ['chyba *zgubiliśmy się*', 'кажется, мы заблудились', 'I think we’re lost'],
      ['tu łatwo *się zgubić*', 'тут легко заблудиться', 'it’s easy to get lost here'],
      ['nie *zgub się* na dworcu!', 'не потеряйся на вокзале!', 'don’t get lost at the station!'],
      ['*zgubił się* mój bagaż', 'мой багаж потерялся', 'my luggage got lost'],
      [
        'zawsze *gubię się* w centrum',
        'я всегда плутаю в центре',
        'I always get lost in the centre',
      ],
    ],
    [
      [
        'Profesor *zgubił się* na własnej uczelni i trafił na bardzo ciekawy wykład.',
        'Профессор заблудился в собственном университете и попал на очень интересную лекцию.',
        'The professor got lost at his own university and ended up at a very interesting lecture.',
      ],
      [
        'Jedna skarpetka zawsze *się gubi*, a druga czeka na nią latami.',
        'Один носок всегда теряется, а второй ждёт его годами.',
        'One sock always gets lost, and the other waits for it for years.',
      ],
      [
        'Jeśli *się zgubimy*, czekamy na siebie przy fontannie.',
        'Если потеряемся, ждём друг друга у фонтана.',
        'If we lose each other, we wait by the fountain.',
      ],
    ],
    [
      ['*zgubić się* w lesie', 'заблудиться в лесу', 'to get lost in the woods'],
      ['*zgubić się* w tłumie', 'потеряться в толпе', 'to get lost in the crowd'],
    ],
    [
      'Без się теряют вещь: zgubić klucze. А zgubić się – заблудиться. «Сгубить» ни при чём, никто не пострадал.',
      'Without się you lose a thing: zgubić klucze. With się you are the one who is lost.',
    ]
  ),
  plecak: page(
    [
      'Torba, którą nosi się na plecach, żeby mieć wolne ręce.',
      'Сумка, которую носят на спине, чтобы руки были свободны. Спина – plecy, отсюда и слово.',
      'A bag you carry on your back to keep your hands free. Plecy is the back, hence the word.',
    ],
    [
      ['ciężki *plecak*', 'тяжёлый рюкзак', 'a heavy backpack'],
      ['włożyć do *plecaka*', 'положить в рюкзак', 'to put in a backpack'],
      ['chodzić z *plecakiem*', 'ходить с рюкзаком', 'to walk around with a backpack'],
      ['co masz w *plecaku*?', 'что у тебя в рюкзаке?', 'what’s in your backpack?'],
      [
        'zostawić *plecaki* w szatni',
        'оставить рюкзаки в гардеробе',
        'to leave the backpacks in the cloakroom',
      ],
    ],
    [
      [
        'Na dnie *plecaka* leży kanapka z poprzedniej wycieczki.',
        'На дне рюкзака лежит бутерброд с прошлой поездки.',
        'At the bottom of the backpack is a sandwich from the previous trip.',
      ],
      [
        'Proszę zdjąć *plecak* w tramwaju, bo ten pan już trzeci raz czyta jego metkę.',
        'Снимите, пожалуйста, рюкзак в трамвае: мужчина за вами уже третий раз читает его этикетку.',
        'Please take off your backpack on the tram: that man is reading its label for the third time.',
      ],
      [
        'Karolina zmieściła wszystko w jednym małym *plecaku* i cała grupa jej zazdrości.',
        'Каролина уместила всё в один маленький рюкзак, и вся группа ей завидует.',
        'Karolina fitted everything into one small backpack, and the whole group envies her.',
      ],
    ],
    [
      ['*plecak* szkolny', 'школьный рюкзак', 'a school bag'],
      ['założyć *plecak*', 'надеть рюкзак', 'to put on a backpack'],
      ['podróżować z *plecakiem*', 'путешествовать с рюкзаком', 'to go backpacking'],
    ]
  ),
  namiot: page(
    [
      'Dom z materiału, który mieści się w plecaku, dopóki się go nie rozłoży.',
      'Дом из ткани, который помещается в рюкзак, пока его не разложишь. Обратно – уже нет.',
      'A house made of cloth that fits in a backpack until you unfold it. After that it never does again.',
    ],
    [
      ['czteroosobowy *namiot*', 'четырёхместная палатка', 'a four-person tent'],
      ['wyjść z *namiotu*', 'выйти из палатки', 'to come out of the tent'],
      ['spać pod *namiotem*', 'спать в палатке', 'to sleep in a tent'],
      ['w *namiocie* jest zimno', 'в палатке холодно', 'it’s cold in the tent'],
      ['dwa *namioty* nad jeziorem', 'две палатки у озера', 'two tents by the lake'],
    ],
    [
      [
        'Według instrukcji rozkładanie *namiotu* trwa minutę. Siedzimy tu od obiadu.',
        'По инструкции палатка ставится за минуту. Мы сидим тут с обеда.',
        'According to the instructions, the tent goes up in a minute. We’ve been here since lunch.',
      ],
      [
        'Pan Rudek śpi w *namiocie* w piwnicy, bo tam nie słychać śpiewu Bociany.',
        'Рудек спит в палатке в подвале: там не слышно, как поёт Бочана.',
        'Rudek sleeps in a tent in the cellar, because you can’t hear Bociana singing there.',
      ],
      [
        'W nocy padało, więc rano nasz *namiot* miał własne jezioro.',
        'Ночью шёл дождь, и утром у нашей палатки было своё озеро.',
        'It rained in the night, so in the morning our tent had a lake of its own.',
      ],
    ],
    [
      ['rozbić *namiot*', 'поставить палатку', 'to put up a tent'],
      ['złożyć *namiot*', 'сложить палатку', 'to take down a tent'],
      ['wakacje pod *namiotem*', 'отдых с палаткой', 'a camping holiday'],
    ],
    [
      'Спят и w namiocie, и pod namiotem, дословно «под палаткой». Поставить палатку – rozbić namiot, и ломать ничего не надо.',
      'You can sleep w namiocie or pod namiotem, literally under a tent. You put it up with rozbić, which otherwise means to smash.',
    ]
  ),
  wypożyczyć: page(
    [
      'Wziąć rower, narty albo książkę na jakiś czas i potem oddać.',
      'Взять на время велосипед, лыжи или книгу, а потом вернуть. За прокат платят, а за книги в библиотеке – нет.',
      'To take a bike, skis or a book for a while and then return it. You pay for the bike, not for the library book.',
    ],
    [
      ['*wypożyczyć* samochód', 'взять машину напрокат', 'to rent a car'],
      ['gdzie *wypożyczymy* narty?', 'где нам взять лыжи напрокат?', 'where can we rent skis?'],
      [
        '*wypożyczyła* trzy książki',
        'она взяла в библиотеке три книги',
        'she borrowed three books from the library',
      ],
      ['*wypożycz* kajak na godzinę', 'возьми байдарку на час', 'rent a kayak for an hour'],
      ['tu *wypożyczają* rowery', 'здесь дают велосипеды напрокат', 'they rent out bikes here'],
    ],
    [
      [
        'Teodor *wypożyczył* kajak i zapytał, gdzie jest instrukcja obsługi.',
        'Теодор взял напрокат байдарку и спросил, где инструкция по эксплуатации.',
        'Teodor rented a kayak and asked where the user manual was.',
      ],
      [
        'Żeby *wypożyczyć* rower miejski, zwykle trzeba najpierw zainstalować aplikację.',
        'Чтобы взять городской велосипед, обычно надо сначала установить приложение.',
        'To rent a city bike, you usually have to install an app first.',
      ],
      [
        'Książkę o punktualności *wypożyczyłam* w marcu, a oddałam w sierpniu.',
        'Книга о пунктуальности взята в библиотеке в марте, а возвращена в августе.',
        'I borrowed a book on punctuality in March and returned it in August.',
      ],
    ],
    [
      [
        '*wypożyczyć* sprzęt narciarski',
        'взять напрокат лыжное снаряжение',
        'to rent ski equipment',
      ],
      [
        '*wypożyczyć* książkę z biblioteki',
        'взять книгу в библиотеке',
        'to borrow a book from the library',
      ],
    ],
    [
      'Квартиру так не снимают: wynająć mieszkanie. А у приятеля берут без wy-: pożyczyć rower od kolegi.',
      'A flat is different: wynająć mieszkanie. From a friend you borrow without wy-: pożyczyć rower od kolegi.',
    ]
  ),
  granica: page(
    [
      'Linia między dwoma krajami. Na mapie gruba, w lesie często niewidoczna.',
      'Линия между двумя странами. На карте жирная, а в лесу её часто и не видно.',
      'The line between two countries. Thick on the map, and often invisible in the woods.',
    ],
    [
      ['*granica* państwa', 'государственная граница', 'a national border'],
      ['przejechać przez *granicę*', 'переехать через границу', 'to cross the border'],
      ['mieszkać za *granicą*', 'жить за границей', 'to live abroad'],
      ['korek na *granicy*', 'пробка на границе', 'a traffic jam at the border'],
      ['bez *granic*', 'без границ', 'without limits'],
    ],
    [
      [
        'Psa przepuścili przez *granicę* bez pytań, a nas zatrzymali na godzinę.',
        'Пса пропустили через границу без вопросов, а нас задержали на час.',
        'They let the dog across the border with no questions asked, and kept us for an hour.',
      ],
      [
        'Siostra od lat mieszka za *granicą*, a i tak zna wszystkie plotki przed nami.',
        'Сестра много лет живёт за границей, но все сплетни узнаёт раньше нас.',
        'My sister has lived abroad for years, and she still hears all the gossip before us.',
      ],
      [
        'Cierpliwość pana Rudka ma *granice* i wszyscy sąsiedzi wiedzą, gdzie przebiegają.',
        'У терпения Рудека есть границы, и все соседи знают, где они проходят.',
        'Rudek’s patience has its limits, and all the neighbours know exactly where they are.',
      ],
    ],
    [
      ['wyjechać za *granicę*', 'уехать за границу', 'to go abroad'],
      ['przekroczyć *granicę*', 'пересечь границу', 'to cross the border'],
      ['w *granicach* rozsądku', 'в разумных пределах', 'within reason'],
    ],
    [
      'Ехать за границу – za granicę, жить там – za granicą. Приехать оттуда – z zagranicy, в одно слово.',
      'Abroad has two forms: going there is za granicę, being there is za granicą. From abroad is one word: z zagranicy.',
    ]
  ),
  wyspa: page(
    [
      'Kawałek ziemi, wokół którego jest tylko woda.',
      'Кусок суши, вокруг которого одна вода. Спешить там обычно некуда.',
      'A piece of land with water all round it and usually no reason to hurry.',
    ],
    [
      ['mała *wyspa*', 'маленький остров', 'a small island'],
      ['płynąć na *wyspę*', 'плыть на остров', 'to sail to an island'],
      ['mieszkać na *wyspie*', 'жить на острове', 'to live on an island'],
      ['mapa *wyspy*', 'карта острова', 'a map of the island'],
      ['prom między *wyspami*', 'паром между островами', 'the ferry between the islands'],
    ],
    [
      [
        'Pan Rudek marzy o bezludnej *wyspie*, ale z apteką i piekarnią.',
        'Рудек мечтает о необитаемом острове, но с аптекой и булочной.',
        'Rudek dreams of a desert island, but with a chemist’s and a bakery.',
      ],
      [
        'Obeszliśmy całą *wyspę* w kwadrans, więc obeszliśmy ją jeszcze trzy razy.',
        'Мы обошли весь остров за пятнадцать минут, поэтому обошли его ещё три раза.',
        'We walked round the whole island in a quarter of an hour, so we did it three more times.',
      ],
      [
        'Prom na *wyspy* odpływa dwa razy dziennie, chyba że wieje.',
        'Паром на острова отходит два раза в день, если нет ветра.',
        'The ferry to the islands leaves twice a day, unless it’s windy.',
      ],
    ],
    [
      ['bezludna *wyspa*', 'необитаемый остров', 'a desert island'],
      ['*wyspa* na jeziorze', 'остров на озере', 'an island in a lake'],
      ['wakacje na *wyspie*', 'отдых на острове', 'a holiday on an island'],
    ],
    [
      'Слово женского рода: ta wyspa. Похожее ostrów тоже есть, но живёт в основном в названиях: Ostrów Wielkopolski.',
      'It takes na: na wyspę on the way there, na wyspie while you’re there, and z wyspy on the way back.',
    ]
  ),
  szlak: page(
    [
      'Droga w górach albo w lesie, oznaczona kolorowymi znakami na drzewach.',
      'Дорога в горах или в лесу, отмеченная цветными метками на деревьях и камнях.',
      'A path in the mountains or the woods, marked with coloured signs on trees and rocks.',
    ],
    [
      ['niebieski *szlak*', 'синий маршрут', 'the blue trail'],
      ['zejść ze *szlaku*', 'сойти с тропы', 'to leave the trail'],
      ['iść *szlakiem*', 'идти по маршруту', 'to follow the trail'],
      ['tłok na *szlaku*', 'толпа на тропе', 'crowds on the trail'],
      ['mapa *szlaków*', 'карта маршрутов', 'a map of the trails'],
    ],
    [
      [
        'Na *szlaku* wszyscy mówią sobie „cześć”, a na dole znowu się nie znają.',
        'На тропе все говорят друг другу «привет», а внизу снова не знакомы.',
        'On the trail everybody says “hi”, and at the bottom they’re strangers again.',
      ],
      [
        'Zeszliśmy ze *szlaku* na pięć minut i wróciliśmy po trzech godzinach.',
        'Мы сошли с тропы на пять минут и вернулись через три часа.',
        'We left the trail for five minutes and came back three hours later.',
      ],
      [
        'Zimą część *szlaków* w Tatrach jest zamknięta, więc sprawdź to przed wyjściem.',
        'Зимой часть маршрутов в Татрах закрыта, так что проверь это перед выходом.',
        'Some trails in the Tatras are closed in winter, so check before you set out.',
      ],
    ],
    [
      ['*szlak* turystyczny', 'туристический маршрут', 'a hiking trail'],
      ['*szlak* rowerowy', 'веломаршрут', 'a cycle route'],
      ['trzymać się *szlaku*', 'не сходить с тропы', 'to keep to the trail'],
    ],
    [
      'Цвет не говорит о сложности: czarny szlak бывает самым лёгким. А шлак из печи – żużel, не szlak.',
      'Unlike on ski runs, the colour doesn’t show how hard the trail is: a czarny szlak can be the easiest of all.',
    ]
  ),
};
