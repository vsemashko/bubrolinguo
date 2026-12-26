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
  wiza: page(
    [
      'Zgoda obcego państwa na to, żeby do niego przyjechać. Często to naklejka w paszporcie.',
      'Разрешение другой страны на въезд. Часто это наклейка в паспорте.',
      'A country’s permission to come in, often a sticker in your passport.',
    ],
    [
      ['złożyć wniosek o *wizę*', 'подать на визу', 'to apply for a visa'],
      ['*wiza* turystyczna', 'туристическая виза', 'a tourist visa'],
      ['nie dostać *wizy*', 'не получить визу', 'to be refused a visa'],
      ['podróżować bez *wiz*', 'путешествовать без виз', 'to travel without visas'],
      ['kłopoty z *wizą*', 'проблемы с визой', 'trouble with a visa'],
    ],
    [
      [
        'Sprawdź, do kiedy jest ważna twoja *wiza*.',
        'Проверь, до какого числа действует твоя виза.',
        'Check when your visa expires.',
      ],
      [
        'Bociana dostała *wizę* w jeden dzień, bo zaśpiewała konsulowi przez okienko.',
        'Бочана получила визу за один день, потому что спела консулу в окошко.',
        'Bociana got her visa in a day, because she sang to the consul through the window.',
      ],
      [
        'Teodor ma arkusz z terminami wszystkich swoich *wiz*, a paszportu szukał godzinę.',
        'У Теодора есть таблица со сроками всех его виз, а паспорт он искал целый час.',
        'Teodor has a spreadsheet with the dates of all his visas, and he spent an hour looking for his passport.',
      ],
    ],
    [
      ['*wiza* do Chin', 'виза в Китай', 'a visa for China'],
      ['przedłużyć *wizę*', 'продлить визу', 'to extend a visa'],
    ],
    [
      'Виза в страну – wiza do и родительный: wiza do Indii, do Stanów.',
      'A visa for a country takes do and the genitive: wiza do Indii, do Stanów.',
    ]
  ),
  odprawa: page(
    [
      'To, co załatwiasz przed lotem: pokazujesz bilet i dokument, oddajesz bagaż.',
      'Всё, что оформляют перед вылетом: показывают билет и документ, сдают багаж.',
      'What you do before a flight: show your ticket and ID and drop off your bags.',
    ],
    [
      ['*odprawa* przez internet', 'онлайн-регистрация', 'online check-in'],
      ['stanowisko *odprawy*', 'стойка регистрации', 'a check-in desk'],
      ['zrobić *odprawę* w aplikacji', 'зарегистрироваться в приложении', 'to check in on the app'],
      ['kłopoty przy *odprawie*', 'проблемы на регистрации', 'trouble at check-in'],
      ['po *odprawie*', 'после регистрации', 'after check-in'],
    ],
    [
      [
        'Zrób *odprawę* w domu, to nie będziesz stać w kolejce.',
        'Зарегистрируйся дома, и не придётся стоять в очереди.',
        'Check in at home and you won’t have to queue.',
      ],
      [
        'Przy *odprawie* okazało się, że walizka profesora waży więcej niż profesor.',
        'На регистрации выяснилось, что чемодан профессора весит больше самого профессора.',
        'At check-in it turned out the professor’s suitcase weighed more than the professor.',
      ],
      [
        'Po *odprawie* paszportowej mieliśmy trzy godziny, więc obejrzeliśmy każdy sklep dwa razy.',
        'После паспортного контроля у нас было три часа, так что мы обошли все магазины по два раза.',
        'After passport control we had three hours, so we looked round every shop twice.',
      ],
    ],
    [
      ['*odprawa* bagażowa', 'регистрация багажа', 'baggage check-in'],
      ['*odprawa* paszportowa', 'паспортный контроль', 'passport control'],
      ['przejść *odprawę*', 'пройти регистрацию', 'to get through check-in'],
    ],
    [
      'Odprawa – не отправление: у поезда это odjazd, у самолёта – odlot. А ещё odprawa – выходное пособие.',
      'Odprawa is not the departure (odjazd, odlot). It can also mean severance pay.',
    ]
  ),
  pokład: page(
    [
      'Wnętrze samolotu albo podłoga statku, po której się chodzi.',
      'Салон самолёта или палуба корабля, по которой ходят.',
      'The inside of a plane, or the floor of a ship that you walk on.',
    ],
    [
      ['wejść na *pokład*', 'подняться на борт', 'to go on board'],
      ['na *pokładzie* samolotu', 'на борту самолёта', 'on board the plane'],
      ['kajuta pod *pokładem*', 'каюта под палубой', 'a cabin below deck'],
      ['dolny *pokład* promu', 'нижняя палуба парома', 'the lower deck of the ferry'],
      ['spacer po *pokładzie*', 'прогулка по палубе', 'a walk on deck'],
      ['zejść z *pokładu*', 'сойти на берег', 'to leave the ship'],
    ],
    [
      [
        'Na *pokładzie* mocno wiało, więc wróciliśmy na herbatę.',
        'На палубе сильно дуло, и мы вернулись пить чай.',
        'It was very windy on deck, so we went back in for tea.',
      ],
      [
        'Dzejson wniósł na *pokład* tyle odżywek do włosów, że zapachniało salonem.',
        'Джейсон пронёс на борт столько бальзамов для волос, что запахло салоном.',
        'Dzejson carried so much hair conditioner on board that the cabin smelled like a salon.',
      ],
      [
        'Prosimy pozostać na *pokładzie*, dopóki nie podjadą schody. Kiedy podjadą, nie wiadomo.',
        'Просим оставаться на борту, пока не подадут трап. Когда его подадут, неизвестно.',
        'Please stay on board until the steps arrive. When they will arrive, nobody knows.',
      ],
    ],
    [
      ['wejście na *pokład*', 'посадка на борт', 'boarding'],
      ['załoga na *pokładzie*', 'экипаж на борту', 'the crew on board'],
    ],
    [
      '«На борту» – na pokładzie. Burta по-польски – это бок корабля или кузова.',
      '“On board” is na pokładzie. Burta is only the side of a ship or a truck.',
    ]
  ),
  lądować: page(
    [
      'Kończyć lot i dotykać ziemi. Potocznie też: trafić gdzieś, gdzie się nie planowało.',
      'Заканчивать полёт и касаться земли. В разговоре ещё и «оказаться» где-то, куда не собирался.',
      'To finish a flight and touch the ground. In speech also: to end up somewhere unplanned.',
    ],
    [
      ['samolot właśnie *ląduje*', 'самолёт как раз садится', 'the plane is just landing'],
      ['o której *wylądujemy*?', 'во сколько мы приземлимся?', 'what time will we land?'],
      ['*wylądowali* bez opóźnienia', 'приземлились без опоздания', 'they landed on time'],
      ['nie mogliśmy *wylądować*', 'мы не могли сесть', 'we couldn’t land'],
      [
        'wszystko *ląduje* na krześle',
        'всё оказывается на стуле',
        'everything ends up on the chair',
      ],
    ],
    [
      [
        'Zadzwoń do mnie, kiedy *wylądujesz*.',
        'Позвони мне, когда приземлишься.',
        'Call me when you land.',
      ],
      [
        'Z powodu mgły *wylądowaliśmy* w innym mieście i poznaliśmy je nocą z okien autobusu.',
        'Из-за тумана мы сели в другом городе и осмотрели его ночью из окон автобуса.',
        'Because of fog we landed in another city and saw it by night from a bus window.',
      ],
      [
        'Karolina chciała tylko zajrzeć na wyprzedaż, a *wylądowała* przy kasie z trzema walizkami.',
        'Каролина хотела только заглянуть на распродажу, а в итоге оказалась на кассе с тремя чемоданами.',
        'Karolina only meant to pop into the sale and ended up at the till with three suitcases.',
      ],
    ],
    [
      ['*lądować* awaryjnie', 'совершать вынужденную посадку', 'to make an emergency landing'],
      ['*wylądować* na lotnisku', 'приземлиться в аэропорту', 'to land at an airport'],
      ['*wylądować* w koszu', 'отправиться в мусорку', 'to end up in the bin'],
    ]
  ),
  prom: page(
    [
      'Statek, który przewozi ludzi i samochody z brzegu na brzeg.',
      'Судно, которое перевозит людей и машины с берега на берег.',
      'A boat that carries people and cars from one shore to the other.',
    ],
    [
      ['*prom* do Szwecji', 'паром в Швецию', 'the ferry to Sweden'],
      ['płynąć *promem*', 'плыть на пароме', 'to take the ferry'],
      ['rozkład rejsów *promu*', 'расписание рейсов парома', 'the ferry timetable'],
      ['spotkajmy się na *promie*', 'встретимся на пароме', 'let’s meet on the ferry'],
      ['dwa *promy* dziennie', 'два парома в день', 'two ferries a day'],
    ],
    [
      [
        'O której odpływa ostatni *prom*?',
        'Во сколько отходит последний паром?',
        'What time does the last ferry leave?',
      ],
      [
        'Na *promie* pan Rudek znalazł cichy kąt, tuż obok sali zabaw. Otworzyli ją w południe.',
        'На пароме Рудек нашёл тихий уголок прямо возле игровой комнаты. Её открыли в полдень.',
        'On the ferry Rudek found a quiet corner right next to the playroom. It opened at noon.',
      ],
      [
        'Przez rzekę nie ma tu mostu, ale *prom* kursuje od świtu do zmroku.',
        'Моста через реку здесь нет, зато паром ходит с рассвета до темноты.',
        'There’s no bridge over the river here, but the ferry runs from dawn to dusk.',
      ],
    ],
    [
      ['przeprawa *promem*', 'переправа на пароме', 'a ferry crossing'],
      ['*prom* kosmiczny', 'космический шаттл', 'a space shuttle'],
    ]
  ),
  wybrzeże: page(
    [
      'Ląd wzdłuż morza: plaże, porty i miasta, z których blisko do wody.',
      'Суша вдоль моря: пляжи, порты и города, откуда рукой подать до воды.',
      'The land along the sea: beaches, ports and towns close to the water.',
    ],
    [
      ['polskie *wybrzeże*', 'польское побережье', 'the Polish coast'],
      ['wakacje na *wybrzeżu*', 'отпуск на побережье', 'a holiday on the coast'],
      ['pociąg wzdłuż *wybrzeża*', 'поезд вдоль побережья', 'a train along the coast'],
      ['skaliste *wybrzeża*', 'скалистые берега', 'rocky coasts'],
      ['chmury nad *wybrzeżem*', 'тучи над побережьем', 'clouds over the coast'],
    ],
    [
      [
        'Na *wybrzeżu* nawet w lipcu przyda się ciepła bluza.',
        'На побережье даже в июле пригодится тёплая кофта.',
        'On the coast a warm top comes in handy even in July.',
      ],
      [
        'Teodor przejechał całe *wybrzeże* rowerem i twierdzi, że wiatr wiał tylko z przodu.',
        'Теодор проехал всё побережье на велосипеде и уверяет, что ветер дул только в лицо.',
        'Teodor cycled the whole coast and says the wind only ever blew from the front.',
      ],
      [
        'Mieszkamy na *wybrzeżu*, więc latem przypomina sobie o nas cała rodzina.',
        'Мы живём на побережье, так что летом о нас вспоминает вся родня.',
        'We live on the coast, so every summer the whole family remembers we exist.',
      ],
    ],
    [
      ['*wybrzeże* Bałtyku', 'побережье Балтики', 'the Baltic coast'],
      ['klifowe *wybrzeże*', 'обрывистый берег', 'a coast with cliffs'],
    ]
  ),
  schronisko: page(
    [
      'Prosty dom w górach, w którym turyści jedzą i śpią. Jest też schronisko dla zwierząt.',
      'Простой дом в горах, где туристы едят и ночуют. А бывает ещё приют для животных.',
      'A simple house in the mountains where hikers eat and sleep. There are also animal shelters.',
    ],
    [
      ['*schronisko* górskie', 'горная турбаза', 'a mountain hostel'],
      ['dojść do *schroniska*', 'дойти до турбазы', 'to reach the hostel'],
      ['spać w *schronisku*', 'ночевать на турбазе', 'to sleep at a hostel'],
      ['czekać przed *schroniskiem*', 'ждать перед турбазой', 'to wait outside the hostel'],
      ['pies ze *schroniska*', 'собака из приюта', 'a dog from a shelter'],
    ],
    [
      [
        'Miejsce w *schronisku* trzeba rezerwować z wyprzedzeniem.',
        'На турбазе место нужно бронировать заранее.',
        'You need to book a bed at the hostel in advance.',
      ],
      [
        'Szarlotka zaniosła do *schroniska* ciasto i od tej pory ma tam stały nocleg.',
        'Шарлотка принесла на турбазу пирог, и с тех пор для неё там всегда есть койка.',
        'Szarlotka took a cake to the hostel and has had a bed there ever since.',
      ],
      [
        'Wzięliśmy psa ze *schroniska* i teraz to on wybiera trasę spacerów.',
        'Мы взяли собаку из приюта, и теперь маршрут прогулок выбирает она.',
        'We got a dog from a shelter, and now it chooses where we walk.',
      ],
    ],
    [
      ['nocować w *schronisku*', 'ночевать на турбазе', 'to stay overnight at a hostel'],
      ['*schronisko* dla zwierząt', 'приют для животных', 'an animal shelter'],
    ],
    ['Бомбоубежище – это schron, а не schronisko.', 'A bomb shelter is schron, not schronisko.']
  ),
  śpiwór: page(
    [
      'Ciepły worek na zamek, w którym śpi się pod namiotem albo w schronisku.',
      'Тёплый мешок на молнии, в котором спят в палатке или на турбазе.',
      'A warm zipped bag for sleeping in a tent or a hostel.',
    ],
    [
      ['ciepły *śpiwór*', 'тёплый спальник', 'a warm sleeping bag'],
      ['nie mam *śpiwora*', 'у меня нет спальника', 'I haven’t got a sleeping bag'],
      ['spać w *śpiworze*', 'спать в спальнике', 'to sleep in a sleeping bag'],
      ['zwinąć *śpiwór*', 'свернуть спальник', 'to roll up a sleeping bag'],
      ['dwa *śpiwory* na strychu', 'два спальника на чердаке', 'two sleeping bags in the loft'],
    ],
    [
      [
        'Weź *śpiwór*, bo w domku nie ma pościeli.',
        'Возьми спальник: в домике нет постельного белья.',
        'Take a sleeping bag, there’s no bedding in the cabin.',
      ],
      [
        'Dzejson nie mieści się w *śpiworze*, więc śpi w dwóch: po jednym z każdej strony.',
        'Джейсон не помещается в спальнике, поэтому спит в двух: по одному с каждой стороны.',
        'Dzejson doesn’t fit in a sleeping bag, so he uses two, one from each end.',
      ],
      [
        'Ze *śpiworem* pod pachą wyglądasz jak prawdziwa turystka.',
        'Со спальником под мышкой у тебя вид настоящей туристки.',
        'With a sleeping bag under your arm you look like a real hiker.',
      ],
    ],
    [
      ['wskoczyć do *śpiwora*', 'нырнуть в спальник', 'to hop into a sleeping bag'],
      ['puchowy *śpiwór*', 'пуховый спальник', 'a down sleeping bag'],
    ]
  ),
  zabytek: page(
    [
      'Stary budynek albo przedmiot, który trzeba chronić, bo mówi coś o przeszłości.',
      'Старое здание или вещь, которые берегут, потому что они рассказывают о прошлом.',
      'An old building or object that is protected because it tells us about the past.',
    ],
    [
      ['cenny *zabytek*', 'ценный памятник', 'a precious monument'],
      ['ochrona *zabytków*', 'охрана памятников', 'protection of monuments'],
      ['chodzić po *zabytkach*', 'ходить по достопримечательностям', 'to go round the sights'],
      ['mieszkać w *zabytku*', 'жить в доме-памятнике', 'to live in a listed building'],
      ['przed tym *zabytkiem*', 'перед этим памятником', 'in front of this monument'],
    ],
    [
      [
        'W tym mieście wszystkie *zabytki* są blisko rynku.',
        'В этом городе все достопримечательности рядом с рыночной площадью.',
        'All the sights in this town are near the market square.',
      ],
      [
        'Profesor tak długo oglądał *zabytek*, że zamknęli go w środku na noc.',
        'Профессор так долго осматривал старинное здание, что его заперли там на ночь.',
        'The professor looked round the old building for so long that they locked him in for the night.',
      ],
      [
        'Mój rower to już prawie *zabytek*, ale hamulce ma nowe.',
        'Мой велосипед уже почти антиквариат, зато тормоза новые.',
        'My bike is practically a museum piece, but the brakes are new.',
      ],
    ],
    [
      ['zwiedzać *zabytki*', 'осматривать достопримечательности', 'to go sightseeing'],
      ['*zabytek* z XV wieku', 'памятник пятнадцатого века', 'a fifteenth-century monument'],
    ],
    [
      'Zabytek не связан со словом «забыть». А памятник кому-то, статуя или обелиск, – это pomnik.',
      'Zabytek is a historic building or object. A statue or memorial to someone is pomnik.',
    ]
  ),
  zamek: page(
    [
      'Duża, mocna budowla z wieżami, dawniej dom króla albo rycerza.',
      'Большая крепкая постройка с башнями, когда-то дом короля или рыцаря.',
      'A big strong building with towers, once the home of a king or a knight.',
    ],
    [
      ['stary *zamek*', 'старый замок', 'an old castle'],
      ['ruiny *zamku*', 'руины замка', 'castle ruins'],
      ['noc w *zamku*', 'ночь в замке', 'a night in a castle'],
      ['stanąć przed *zamkiem*', 'остановиться перед замком', 'to stop in front of the castle'],
      ['szlak starych *zamków*', 'маршрут по старинным замкам', 'a trail of old castles'],
    ],
    [
      [
        '*Zamek* otwierają o dziesiątej, a w poniedziałki wcale.',
        'Замок открывают в десять, а по понедельникам не открывают вовсе.',
        'The castle opens at ten, and on Mondays not at all.',
      ],
      [
        'W *zamku* podobno straszy, ale tylko w godzinach pracy kasy.',
        'Говорят, в замке водятся привидения, но только пока работает касса.',
        'They say the castle is haunted, but only during ticket office hours.',
      ],
      [
        'Dzieci budowały na plaży *zamek* z piasku, aż przyszła fala.',
        'Дети строили на пляже замок из песка, пока не пришла волна.',
        'The children were building a sandcastle on the beach until a wave arrived.',
      ],
    ],
    [
      ['*zamek* królewski', 'королевский замок', 'a royal castle'],
      ['*zamek* na wzgórzu', 'замок на холме', 'a castle on a hill'],
    ],
    [
      'Zamek – это и замок, и дверной замок, и молния на куртке. В родительном крепость – zamku, а замок и молния – zamka.',
      'Zamek is a castle, a lock and a zip. The genitive differs: zamku for the castle, zamka for the lock or zip.',
    ]
  ),
  dolina: page(
    [
      'Niski, długi teren między górami, często z rzeką na dnie.',
      'Низкое длинное место между горами, часто с рекой на дне.',
      'A long low stretch of land between mountains, often with a river in it.',
    ],
    [
      ['wąska *dolina*', 'узкая долина', 'a narrow valley'],
      ['zejść do *doliny*', 'спуститься в долину', 'to go down into the valley'],
      ['mgła w *dolinie*', 'туман в долине', 'fog in the valley'],
      ['widok na *dolinę*', 'вид на долину', 'a view over the valley'],
      ['spacer po *dolinach*', 'прогулка по долинам', 'a walk through the valleys'],
    ],
    [
      [
        'Nasza kwatera jest w *dolinie*, więc wszędzie mamy pod górę.',
        'Мы поселились в долине, так что в любую сторону приходится идти в гору.',
        'We’re staying in the valley, so it’s uphill in every direction.',
      ],
      [
        'Szlak przez *dolinę* jest łatwy i nadaje się dla dzieci.',
        'Маршрут по долине лёгкий и подходит для детей.',
        'The trail through the valley is easy and fine for children.',
      ],
      [
        'Bociana zaśpiewała nad *doliną* jedną nutę i dostała cztery z powrotem.',
        'Бочана пропела над долиной одну ноту и получила в ответ четыре.',
        'Bociana sang one note over the valley and got four back.',
      ],
    ],
    [
      ['*dolina* rzeki', 'долина реки', 'a river valley'],
      ['iść dnem *doliny*', 'идти по дну долины', 'to walk along the valley floor'],
    ]
  ),
  szczyt: page(
    [
      'Najwyższe miejsce góry. Mówi się też o godzinach szczytu i o spotkaniach na szczycie.',
      'Самая высокая точка горы. Ещё так говорят о часе пик и о саммите.',
      'The highest point of a mountain. Also used for rush hour and for summit meetings.',
    ],
    [
      ['zdobyć *szczyt*', 'покорить вершину', 'to reach the summit'],
      ['droga na *szczyt*', 'дорога на вершину', 'the way to the top'],
      ['chmury nad *szczytem*', 'облака над вершиной', 'clouds above the summit'],
      ['godziny *szczytu*', 'часы пик', 'rush hour'],
      ['śnieg na *szczytach*', 'снег на вершинах', 'snow on the peaks'],
    ],
    [
      [
        'W godzinach *szczytu* lepiej jechać tramwajem niż samochodem.',
        'В час пик лучше ехать на трамвае, чем на машине.',
        'In rush hour it’s better to take the tram than the car.',
      ],
      [
        'Pan Rudek wjechał na *szczyt* kolejką i narzekał, że zmęczył go widok.',
        'Рудек поднялся на вершину на подъёмнике и жаловался, что его утомил вид.',
        'Rudek rode to the summit on the cable car and complained that the view had worn him out.',
      ],
      [
        'Do *szczytu* zostało pół godziny, mówi każdy, kto schodzi z góry. Od rana.',
        'До вершины полчаса, говорит каждый, кто спускается с горы. С самого утра.',
        'Half an hour to the top, says everyone coming down. They’ve been saying it since morning.',
      ],
    ],
    [
      ['*szczyt* góry', 'вершина горы', 'the top of a mountain'],
      ['*szczyt* sezonu', 'разгар сезона', 'the height of the season'],
    ],
    [
      'Szczyt похоже на «щит», но это вершина. Щит по-польски tarcza.',
      'Szczyt is a peak. A shield is tarcza.',
    ]
  ),
  wodospad: page(
    [
      'Miejsce, w którym rzeka albo strumień spada z wysoka.',
      'Место, где река или ручей падает с высоты.',
      'A place where a river or stream falls from a height.',
    ],
    [
      ['wysoki *wodospad*', 'высокий водопад', 'a high waterfall'],
      ['huk *wodospadu*', 'грохот водопада', 'the roar of a waterfall'],
      ['zdjęcie przy *wodospadzie*', 'фото у водопада', 'a photo by the waterfall'],
      ['stanąć pod *wodospadem*', 'встать под водопад', 'to stand under a waterfall'],
      ['szlak do trzech *wodospadów*', 'тропа к трём водопадам', 'a trail to three waterfalls'],
    ],
    [
      [
        'Najpiękniejszy *wodospad* w okolicy jest pięć minut od parkingu.',
        'Самый красивый водопад в округе – в пяти минутах от парковки.',
        'The loveliest waterfall around is five minutes from the car park.',
      ],
      [
        'Karolina nagrała dla radia szum *wodospadu*, a słuchacze dzwonili, że coś im szumi.',
        'Каролина записала для радио шум водопада, а слушатели звонили и жаловались на помехи.',
        'Karolina recorded a waterfall for the radio, and listeners rang in about the interference.',
      ],
      [
        'Z *wodospadem* w tle każdy wygląda jak człowiek, który lubi wstawać rano.',
        'На фоне водопада любой выглядит как человек, который любит рано вставать.',
        'With a waterfall behind you, anyone looks like a person who enjoys getting up early.',
      ],
    ],
    [
      ['szum *wodospadu*', 'шум водопада', 'the sound of a waterfall'],
      ['zamarznięty *wodospad*', 'замёрзший водопад', 'a frozen waterfall'],
    ]
  ),
  atrakcja: page(
    [
      'Coś ciekawego, co warto zobaczyć albo przeżyć, zwłaszcza w podróży.',
      'Что-то интересное, что стоит увидеть или попробовать, особенно в поездке.',
      'Something interesting worth seeing or trying, especially on a trip.',
    ],
    [
      ['*atrakcja* turystyczna', 'туристическая достопримечательность', 'a tourist attraction'],
      [
        'nie brakuje tu *atrakcji*',
        'развлечений здесь хватает',
        'there’s no shortage of things to do',
      ],
      [
        'szukać *atrakcji* dla dzieci',
        'искать развлечения для детей',
        'to look for things for the children to do',
      ],
      [
        'zaplanować jedną *atrakcję* dziennie',
        'запланировать одно развлечение в день',
        'to plan one treat a day',
      ],
      ['kusić *atrakcjami*', 'заманивать развлечениями', 'to tempt people with attractions'],
    ],
    [
      [
        'Jakie *atrakcje* warto zobaczyć w okolicy?',
        'Что интересного стоит посмотреть в округе?',
        'What’s worth seeing around here?',
      ],
      [
        'Teodor rozpisał *atrakcje* co do minuty, a my utknęliśmy przy lodach.',
        'Теодор расписал развлечения по минутам, а мы застряли у мороженого.',
        'Teodor had the sights planned to the minute, and we got stuck at the ice cream.',
      ],
      [
        'Największa *atrakcja* urlopu to drzemka, ale w folderze jej nie ma.',
        'Главная радость отпуска – дневной сон, но в буклете о нём ни слова.',
        'The highlight of a holiday is a nap, but the brochure never mentions it.',
      ],
    ],
    [
      ['lokalna *atrakcja*', 'местная достопримечательность', 'a local attraction'],
      [
        'weekend pełen *atrakcji*',
        'выходные, полные развлечений',
        'a weekend packed with things to do',
      ],
    ],
    [
      'Atrakcja шире русского «аттракциона»: это и замок, и водопад, и фестиваль.',
      'Atrakcja is not just a fairground ride: a castle or a festival is one too.',
    ]
  ),
  'opalać się': page(
    [
      'Być na słońcu, żeby skóra zrobiła się ciemniejsza.',
      'Лежать на солнце, чтобы кожа стала темнее.',
      'To stay in the sun so that your skin turns darker.',
    ],
    [
      ['lubię *się opalać*', 'я люблю загорать', 'I like sunbathing'],
      ['*opalam się* na balkonie', 'я загораю на балконе', 'I sunbathe on the balcony'],
      ['szybko *się opalasz*', 'ты быстро загораешь', 'you tan quickly'],
      ['nie *opalaj się* w południe', 'не загорай в полдень', 'don’t sunbathe at midday'],
      ['*opala się* tylko na czerwono', 'загорает только докрасна', 'only ever turns red'],
    ],
    [
      [
        'Przed wyjściem na słońce posmaruj się kremem, nawet jeśli chcesz *się opalić*.',
        'Перед выходом на солнце намажься кремом, даже если хочешь загореть.',
        'Put cream on before going into the sun, even if you want a tan.',
      ],
      [
        'Pan Rudek *opalał się* z gazetą na twarzy i wrócił z prognozą pogody na nosie.',
        'Рудек загорал с газетой на лице и вернулся с прогнозом погоды на носу.',
        'Rudek sunbathed with a newspaper over his face and came back with the forecast on his nose.',
      ],
      [
        'Tydzień padało, ale *opaliliśmy się* w ostatnie popołudnie, przez szybę autokaru.',
        'Неделю лило, зато в последний день мы загорели – через окно автобуса.',
        'It rained all week, but we got a tan on the last afternoon, through the coach window.',
      ],
    ],
    [
      ['*opalać się* na plaży', 'загорать на пляже', 'to sunbathe on the beach'],
      ['*opalić się* na brąz', 'загореть дочерна', 'to get a deep tan'],
    ],
    [
      'Opalić się – это загореть, а не «опалиться». Загорелый – opalony.',
      'Opalić się is to get a tan. Tanned is opalony.',
    ]
  ),
  przygoda: page(
    [
      'Coś niezwykłego i trochę ryzykownego, o czym potem długo się opowiada.',
      'Что-то необычное и немного рискованное, о чём потом долго рассказывают.',
      'Something unusual and a bit risky that you talk about for a long time afterwards.',
    ],
    [
      ['wielka *przygoda*', 'большое приключение', 'a great adventure'],
      ['szukać *przygód*', 'искать приключений', 'to look for adventure'],
      ['spotkała nas *przygoda*', 'с нами случилась история', 'we had an adventure'],
      [
        'opowiedz o swoich *przygodach*',
        'расскажи о своих приключениях',
        'tell me about your adventures',
      ],
      ['zakończyć *przygodę* ze sportem', 'расстаться со спортом', 'to give up sport'],
    ],
    [
      [
        'Życzę wam miłej podróży i samych dobrych *przygód*.',
        'Желаю вам приятной поездки и только хороших приключений.',
        'Have a nice trip, and may all your adventures be good ones.',
      ],
      [
        'Dla profesora zakupy to *przygoda*: wychodzi po chleb, a wraca z atlasem.',
        'Для профессора поход в магазин – целое приключение: уходит за хлебом, а возвращается с атласом.',
        'For the professor shopping is an adventure: he goes out for bread and comes back with an atlas.',
      ],
      [
        'Z *przygodami*, ale dojechaliśmy przed północą.',
        'С приключениями, но до полуночи мы добрались.',
        'It was eventful, but we got there before midnight.',
      ],
    ],
    [
      ['żądny *przygód*', 'жаждущий приключений', 'hungry for adventure'],
      ['przeżyć *przygodę*', 'пережить приключение', 'to have an adventure'],
    ],
    [
      'Przygoda – приключение, а pogoda – погода.',
      'Przygoda is an adventure, pogoda is the weather.',
    ]
  ),
  trasa: page(
    [
      'Droga, którą się idzie albo jedzie z jednego miejsca do drugiego.',
      'Путь, по которому идут или едут из одного места в другое.',
      'The way you walk or drive from one place to another.',
    ],
    [
      ['łatwa *trasa*', 'лёгкий маршрут', 'an easy route'],
      ['długość *trasy*', 'длина маршрута', 'the length of the route'],
      ['jesteśmy w *trasie*', 'мы в дороге', 'we’re on the road'],
      ['zboczyć z *trasy*', 'сбиться с маршрута', 'to stray from the route'],
      ['nowe *trasy* rowerowe', 'новые веломаршруты', 'new cycle routes'],
      [
        'orkiestra jedzie w *trasę*',
        'оркестр уезжает на гастроли',
        'the orchestra is going on tour',
      ],
    ],
    [
      [
        'Ile czasu zajmuje przejście całej *trasy*?',
        'Сколько времени занимает весь маршрут?',
        'How long does the whole route take?',
      ],
      [
        'Bociana rusza w *trasę* koncertową z trzema kuframi i jednym szalikiem na gardło.',
        'Бочана едет на гастроли с тремя сундуками и одним шарфом для горла.',
        'Bociana is off on a concert tour with three trunks and one scarf for her throat.',
      ],
      [
        'Nawigacja wyznaczyła nową *trasę*, przez czyjeś podwórko i kurnik.',
        'Навигатор проложил новый маршрут: через чей-то двор и курятник.',
        'The satnav worked out a new route, through somebody’s yard and a hen house.',
      ],
    ],
    [
      ['*trasa* rowerowa', 'веломаршрут', 'a cycle route'],
      ['zaplanować *trasę*', 'спланировать маршрут', 'to plan a route'],
    ],
    [
      'Trasa – прежде всего маршрут, а ещё гастроли. Шоссе-трасса – обычно droga szybkiego ruchu или autostrada.',
      'Trasa is a route or a tour. A motorway is autostrada.',
    ]
  ),
  przedział: page(
    [
      'Mały pokoik w wagonie z miejscami do siedzenia. Także zakres liczb, na przykład cen.',
      'Комнатка в вагоне с сиденьями. А ещё диапазон чисел, например цен.',
      'A small room with seats in a railway carriage. Also a range of numbers, such as prices.',
    ],
    [
      ['pusty *przedział*', 'пустое купе', 'an empty compartment'],
      ['okno w *przedziale*', 'окно в купе', 'the window in the compartment'],
      ['wyjść z *przedziału*', 'выйти из купе', 'to step out of the compartment'],
      ['wagon bez *przedziałów*', 'вагон без купе', 'an open carriage'],
      [
        'w *przedziale* od stu do dwustu złotych',
        'в пределах от ста до двухсот злотых',
        'between one and two hundred złoty',
      ],
    ],
    [
      [
        'Czy w tym *przedziale* jest jeszcze wolne miejsce?',
        'В этом купе ещё есть свободное место?',
        'Is there a free seat in this compartment?',
      ],
      [
        'Karolina weszła do *przedziału* na chwilę, a przed Poznaniem znała już życiorysy wszystkich.',
        'Каролина зашла в купе на минутку, а к Познани знала биографии всех попутчиков.',
        'Karolina stepped into the compartment for a moment, and by Poznań she knew everyone’s life story.',
      ],
      [
        'Wybrałem pusty *przedział*, a na następnej stacji wsiadł cały chór.',
        'Я выбрал пустое купе, а на следующей станции вошёл целый хор.',
        'I picked an empty compartment, and at the next station a whole choir got on.',
      ],
    ],
    [
      ['*przedział* pierwszej klasy', 'купе первого класса', 'a first-class compartment'],
      ['*przedział* wiekowy', 'возрастная группа', 'an age bracket'],
    ],
    [
      'Przedział не значит «предел»: это купе или диапазон. Предел – granica или limit.',
      'Przedział is a compartment or a range, not a limit (granica, limit).',
    ]
  ),
  autostop: page(
    [
      'Podróż cudzym autem: stajesz przy drodze i ktoś cię zabiera za darmo.',
      'Поездка на чужой машине: стоишь у дороги, и кто-то подвозит тебя бесплатно.',
      'Travelling in a stranger’s car: you stand by the road and someone gives you a free lift.',
    ],
    [
      ['*autostop* po Europie', 'автостоп по Европе', 'hitchhiking round Europe'],
      ['jechać *autostopem*', 'ехать автостопом', 'to hitchhike'],
      ['nie boję się *autostopu*', 'я не боюсь ездить автостопом', 'I’m not afraid of hitchhiking'],
      ['opowieści o *autostopie*', 'рассказы об автостопе', 'hitchhiking stories'],
    ],
    [
      [
        'Na studiach objechałam *autostopem* pół Europy.',
        'В студенческие годы я объездила автостопом пол-Европы.',
        'As a student I hitchhiked round half of Europe.',
      ],
      [
        'Teodor jeździ *autostopem* z drukowanym planem i pyta kierowców o godzinę przyjazdu.',
        'Теодор ездит автостопом с распечатанным планом и спрашивает у водителей время прибытия.',
        'Teodor hitchhikes with a printed schedule and asks drivers for their arrival time.',
      ],
      [
        'Po całym dniu *autostopu* zabrał nas traktor. Nie wybrzydzaliśmy.',
        'После целого дня автостопа нас подобрал трактор. Привередничать мы не стали.',
        'After a whole day of hitchhiking we were picked up by a tractor. We weren’t fussy.',
      ],
    ],
    [
      [
        'ruszyć w świat *autostopem*',
        'отправиться по свету автостопом',
        'to set off hitchhiking round the world',
      ],
      ['podróżować *autostopem*', 'путешествовать автостопом', 'to travel by hitchhiking'],
    ],
    [
      'В разговоре чаще говорят коротко: jechać stopem, łapać stopa.',
      'In everyday speech it’s usually shorter: jechać stopem, łapać stopa.',
    ]
  ),
  odlot: page(
    [
      'Chwila, kiedy samolot wyrusza w drogę. Na tablicy na lotnisku odloty są osobno, przyloty osobno.',
      'Момент, когда самолёт отправляется. На табло в аэропорту вылеты отдельно, прилёты отдельно.',
      'The moment a plane leaves. On the airport board departures and arrivals are listed separately.',
    ],
    [
      ['godzina *odlotu*', 'время вылета', 'the departure time'],
      ['*odlot* o szóstej rano', 'вылет в шесть утра', 'departure at six in the morning'],
      ['tuż przed *odlotem*', 'перед самым вылетом', 'just before departure'],
      [
        '*odloty* na górze, przyloty na dole',
        'вылеты наверху, прилёты внизу',
        'departures upstairs, arrivals downstairs',
      ],
      ['tablica *odlotów*', 'табло вылетов', 'the departures board'],
    ],
    [
      [
        '*Odlot* naszego samolotu opóźni się o czterdzieści minut.',
        'Вылет нашего самолёта задержится на сорок минут.',
        'The departure of our plane will be delayed by forty minutes.',
      ],
      [
        'Godzinę przed *odlotem* zamykają odprawę bagażu, więc lepiej się pospieszmy.',
        'За час до вылета закрывают приём багажа, так что давайте поторопимся.',
        'They close the baggage drop an hour before departure, so we’d better hurry.',
      ],
      [
        'Karolina tak długo żegnała się z babcią, że przegapiła *odlot*.',
        'Каролина так долго прощалась с бабушкой, что пропустила вылет.',
        'Karolina spent so long saying goodbye to her grandmother that she missed her flight.',
      ],
    ],
    [
      ['hala *odlotów*', 'зал вылета', 'the departures hall'],
      ['opóźniony *odlot*', 'задержанный вылет', 'a delayed departure'],
    ],
    [
      'Разговорное Ale odlot! – это «Улёт!», восторг, а не самолёт. На дорожных знаках у аэропорта – odloty и przyloty.',
      'Said with a sigh of delight, Ale odlot! means “Awesome!” and has nothing to do with planes.',
    ]
  ),
  przylot: page(
    [
      'Chwila, kiedy samolot dociera na miejsce. Kto odbiera gości z lotniska, szuka na tablicy tego słowa.',
      'Момент, когда самолёт прибывает. Это слово ищет на табло тот, кто приехал в аэропорт встречать гостей.',
      'The moment a plane gets there. It’s the word to look for on the board when you’re picking somebody up.',
    ],
    [
      ['data *przylotu*', 'дата прилёта', 'the arrival date'],
      ['zaraz po *przylocie*', 'сразу после прилёта', 'right after landing'],
      ['czekać na *przylot*', 'ждать прилёта', 'to wait for the plane to arrive'],
      ['przed *przylotem* gości', 'перед прилётом гостей', 'before the guests fly in'],
      ['hala *przylotów*', 'зал прилёта', 'the arrivals hall'],
    ],
    [
      [
        'Zadzwoń do mnie zaraz po *przylocie*, odbiorę cię z lotniska.',
        'Позвони мне сразу после прилёта, я заберу тебя из аэропорта.',
        'Call me as soon as you land and I’ll pick you up from the airport.',
      ],
      [
        'Na tablicy *przylotów* nasz samolot raz jest, a raz go nie ma.',
        'На табло прилётов наш самолёт то есть, то его нет.',
        'On the arrivals board our plane keeps appearing and disappearing.',
      ],
      [
        'Kierowca czekał przy *przylotach* z kartką, a profesor przeczytał ją z ciekawością i poszedł dalej.',
        'Водитель ждал у выхода с табличкой, а профессор с интересом её прочитал и пошёл дальше.',
        'The driver was waiting at arrivals with a sign. The professor read it with interest and walked on.',
      ],
    ],
    [
      ['planowana godzina *przylotu*', 'плановое время прилёта', 'the scheduled arrival time'],
      ['*przylot* z opóźnieniem', 'прилёт с опозданием', 'a delayed arrival'],
    ],
    [
      'Przylot бывает только по воздуху. На табло поездов и автобусов стоит слово przyjazdy.',
      'Przylot is only for flying. On the board for trains and buses the word is przyjazdy.',
    ]
  ),
  pensjonat: page(
    [
      'Nieduży dom z pokojami dla turystów, często prowadzony przez jedną rodzinę.',
      'Небольшой дом с комнатами для туристов, часто семейный и почти всегда с завтраком.',
      'A small house with rooms for tourists, often run by a family and nearly always with breakfast.',
    ],
    [
      ['*pensjonat* nad morzem', 'гостевой дом у моря', 'a guest house by the sea'],
      ['pokój w *pensjonacie*', 'комната в гостевом доме', 'a room in a guest house'],
      ['właścicielka *pensjonatu*', 'хозяйка гостевого дома', 'the owner of the guest house'],
      ['ogród za *pensjonatem*', 'сад за гостевым домом', 'the garden behind the guest house'],
      [
        'w górach jest dużo *pensjonatów*',
        'в горах много гостевых домов',
        'there are lots of guest houses in the mountains',
      ],
    ],
    [
      [
        'Ten *pensjonat* jest czysty, cichy i pięć minut od plaży.',
        'Этот гостевой дом чистый, тихий и в пяти минутах от пляжа.',
        'This guest house is clean, quiet and five minutes from the beach.',
      ],
      [
        'W małym *pensjonacie* gospodyni pyta rano, czy się wyspaliśmy, i czeka na szczegóły.',
        'В маленьком гостевом доме хозяйка утром спрашивает, выспались ли мы, и ждёт подробностей.',
        'In a small guest house the landlady asks in the morning whether we slept well, and waits for details.',
      ],
      [
        'Pan Rudek wybrał *pensjonat* bez dzieci, bez basenu i bez innych gości.',
        'Рудек выбрал гостевой дом без детей, без бассейна и без других гостей.',
        'Rudek chose a guest house with no children, no pool and no other guests.',
      ],
    ],
    [
      ['prowadzić *pensjonat*', 'держать гостевой дом', 'to run a guest house'],
      ['rodzinny *pensjonat*', 'семейный гостевой дом', 'a family guest house'],
    ],
    [
      'Польский pensjonat – это скорее маленькая гостиница, а не большой дом отдыха. Пансионат для пожилых – dom seniora.',
      'It has nothing to do with a pension: that is emerytura.',
    ]
  ),
  recepcja: page(
    [
      'Miejsce przy wejściu do hotelu albo biura, gdzie witają gości, dają klucz i odpowiadają na pytania.',
      'Место у входа в гостиницу или офис, где встречают гостей, дают ключ и отвечают на вопросы.',
      'The place by the entrance of a hotel or an office where they greet you, give you a key and answer questions.',
    ],
    [
      [
        'proszę zejść do *recepcji*',
        'спуститесь, пожалуйста, на ресепшен',
        'please come down to reception',
      ],
      [
        '*recepcja* czynna całą dobę',
        'ресепшен работает круглосуточно',
        'reception is open 24 hours',
      ],
      ['zadzwonić na *recepcję*', 'позвонить на ресепшен', 'to call reception'],
      [
        'tuż za *recepcją* jest winda',
        'сразу за стойкой администратора – лифт',
        'the lift is just past reception',
      ],
    ],
    [
      [
        'Bagaż może pani zostawić w *recepcji* do piętnastej.',
        'Вы можете оставить багаж на ресепшене до трёх часов.',
        'You can leave your luggage at reception until three o’clock.',
      ],
      [
        'Poskarżyłem się w *recepcji*, że w pokoju jest za cicho i nie mogę zasnąć.',
        'Я пожаловался на ресепшене, что в номере слишком тихо и я не могу уснуть.',
        'I complained at reception that my room was too quiet and I couldn’t get to sleep.',
      ],
      [
        'W tym biurowcu goście wpisują się w *recepcji* i dostają przepustkę.',
        'В этом бизнес-центре посетители записываются на ресепшене и получают пропуск.',
        'In this office building visitors sign in at reception and get a pass.',
      ],
    ],
    [
      ['pracować w *recepcji*', 'работать на ресепшене', 'to work at reception'],
      ['*recepcja* hotelu', 'ресепшен гостиницы', 'the hotel reception'],
    ],
    [
      'Не путать с recepta – рецептом от врача. А в поликлинике вместо recepcja обычно rejestracja.',
      'Don’t mix it up with recepta, a prescription. And a wedding reception is wesele or przyjęcie.',
    ]
  ),
  'zameldować się': page(
    [
      'W hotelu: podać nazwisko i dostać klucz. W urzędzie: podać adres, pod którym się mieszka.',
      'В гостинице: назвать фамилию и получить ключ. В ведомстве: сообщить адрес, по которому живёшь.',
      'At a hotel: to give your name and get your key. At an office: to give the address where you live.',
    ],
    [
      ['chcę *się zameldować*', 'я хочу заселиться', 'I’d like to check in'],
      [
        '*zameldowaliśmy się* po południu',
        'мы заселились после обеда',
        'we checked in in the afternoon',
      ],
      [
        '*zamelduj się* na pobyt czasowy',
        'оформи временную регистрацию',
        'register as a temporary resident',
      ],
      [
        'goście *meldują się* od czternastej',
        'гости заселяются с двух часов',
        'guests check in from two o’clock',
      ],
      ['gdzie pani *się zameldowała*?', 'где вы прописались?', 'where did you register?'],
    ],
    [
      [
        'W hotelu *zameldujemy się* dopiero wieczorem, bo pociąg mamy o szóstej.',
        'В отель мы заселимся только вечером: поезд у нас в шесть.',
        'We won’t check into the hotel until the evening, because our train is at six.',
      ],
      [
        'Żeby *zameldować się* na pobyt stały, trzeba iść do urzędu gminy albo złożyć wniosek przez internet.',
        'Чтобы оформить постоянную регистрацию, нужно пойти в администрацию гмины или подать заявление через интернет.',
        'To register as a permanent resident, you go to the local council office or apply online.',
      ],
      [
        'Bociana *zameldowała się* z sześcioma walizkami, na jedną noc.',
        'Бочана заселилась с шестью чемоданами, на одну ночь.',
        'Bociana checked in with six suitcases, for one night.',
      ],
    ],
    [
      ['*zameldować się* w hotelu', 'заселиться в отель', 'to check into a hotel'],
      [
        '*zameldować się* pod nowym adresem',
        'прописаться по новому адресу',
        'to register at your new address',
      ],
    ],
    [
      '«Зарегистрироваться на рейс» – odprawić się. Zameldować się можно в гостинице или по адресу.',
      'For a flight the verb is odprawić się. Zameldować się is for a hotel or a home address.',
    ]
  ),
  'wymeldować się': page(
    [
      'Oddać klucz, zapłacić i wyjechać z hotelu. W urzędzie: zgłosić, że już się tu nie mieszka.',
      'Сдать ключ, расплатиться и уехать из гостиницы. В ведомстве: сообщить, что больше здесь не живёшь.',
      'To hand in your key, pay and leave the hotel. At an office: to report that you no longer live there.',
    ],
    [
      [
        'muszę *się wymeldować* do jedenastej',
        'мне нужно выехать до одиннадцати',
        'I have to check out by eleven',
      ],
      ['*wymeldowaliśmy się* rano', 'мы выехали утром', 'we checked out in the morning'],
      ['goście już *się wymeldowali*', 'гости уже выехали', 'the guests have already checked out'],
      ['*wymelduję się* jutro', 'я выеду завтра', 'I’ll check out tomorrow'],
      [
        '*wymelduj się* ze starego adresu',
        'выпишись со старого адреса',
        'deregister from your old address',
      ],
    ],
    [
      [
        'Chciałabym *się wymeldować* i zapłacić za parking.',
        'Я хотела бы выехать и оплатить парковку.',
        'I’d like to check out and pay for the parking.',
      ],
      [
        'Goście spod dwunastki *wymeldowali się* tak cicho, że śniadanie czekało na nich do południa.',
        'Гости из двенадцатого номера выехали так тихо, что завтрак ждал их до полудня.',
        'The guests in room twelve checked out so quietly that their breakfast waited for them until noon.',
      ],
      [
        'Sprzedaliśmy mieszkanie, więc musimy *się wymeldować* w urzędzie gminy.',
        'Мы продали квартиру, поэтому нужно выписаться в администрации гмины.',
        'We’ve sold our flat, so we have to deregister at the local council office.',
      ],
    ],
    [
      ['*wymeldować się* z hotelu', 'выехать из отеля', 'to check out of a hotel'],
      [
        '*wymeldować się* z pobytu stałego',
        'сняться с постоянной регистрации',
        'to deregister as a permanent resident',
      ],
    ],
    [
      '«Выписаться из больницы» – wyjść ze szpitala или wypisać się. Wymeldować się можно из гостиницы и с адреса.',
      'You check out z hotelu, but check in w hotelu. Leaving hospital is wyjść ze szpitala.',
    ]
  ),
};
