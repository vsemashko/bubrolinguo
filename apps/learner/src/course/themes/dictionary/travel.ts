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
};
