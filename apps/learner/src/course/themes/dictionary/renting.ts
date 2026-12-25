import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  kawalerka: page(
    [
      'Małe mieszkanie z jednym pokojem, często z kuchnią w tym samym miejscu.',
      'Маленькая квартира из одной комнаты, кухня часто тут же.',
      'A small flat with just one room, often with the kitchen in it.',
    ],
    [
      ['przytulna *kawalerka*', 'уютная однушка', 'a cosy studio flat'],
      ['wynająć *kawalerkę*', 'снять квартиру-студию', 'to rent a studio flat'],
      ['mieszkać w *kawalerce*', 'жить в однушке', 'to live in a studio flat'],
      ['czynsz za *kawalerkę*', 'плата за однушку', 'the rent for a studio flat'],
      ['ogłoszenia o *kawalerkach*', 'объявления об однушках', 'adverts for studio flats'],
    ],
    [
      [
        'Szukam *kawalerki* blisko uczelni, najlepiej z balkonem.',
        'Ищу однушку рядом с университетом, лучше с балконом.',
        'I’m looking for a studio flat near the university, ideally with a balcony.',
      ],
      [
        'W tej *kawalerce* gość może usiąść na łóżku albo na drugim końcu łóżka.',
        'В этой однушке гость может сесть на кровать или на другой конец кровати.',
        'In this studio a guest can sit on the bed or at the other end of the bed.',
      ],
      [
        'Teodor tak sprytnie urządził *kawalerkę*, że stół chowa się w ścianie.',
        'Теодор так хитро обставил однушку, что стол прячется в стену.',
        'Teodor has fitted out his studio so cleverly that the table folds into the wall.',
      ],
    ],
    [
      ['*kawalerka* do wynajęcia', 'однушка в аренду', 'a studio flat to let'],
      ['umeblowana *kawalerka*', 'меблированная однушка', 'a furnished studio flat'],
    ],
    [
      'Kawalerka – это квартира, а не холостяк и не кавалерия. Холостяк – kawaler, конница – kawaleria.',
      'Kawalerka is a flat. A bachelor is kawaler and cavalry is kawaleria.',
    ]
  ),
  parter: page(
    [
      'Część budynku na poziomie ulicy. Pierwsze piętro jest dopiero nad nią.',
      'Этаж на уровне земли. То, что по-польски pierwsze piętro, по-русски уже второй этаж.',
      'The floor at street level. The first floor is the one above it.',
    ],
    [
      ['wysoki *parter*', 'высокий первый этаж', 'a raised ground floor'],
      ['mieszkać na *parterze*', 'жить на первом этаже', 'to live on the ground floor'],
      ['zjechać na *parter*', 'спуститься на первый этаж', 'to go down to the ground floor'],
      [
        'kraty w oknach *parteru*',
        'решётки на окнах первого этажа',
        'bars on the ground-floor windows',
      ],
      [
        'nad *parterem* są biura',
        'над первым этажом офисы',
        'there are offices above the ground floor',
      ],
    ],
    [
      [
        'Przychodnia jest na *parterze*, po lewej stronie od wejścia.',
        'Поликлиника на первом этаже, слева от входа.',
        'The clinic is on the ground floor, to the left of the entrance.',
      ],
      [
        'Pan Rudek chciał *parter*, a teraz narzeka, że wszyscy chodzą mu pod oknem.',
        'Рудек хотел первый этаж, а теперь жалуется, что все ходят у него под окном.',
        'Rudek wanted the ground floor, and now he complains that everyone walks past his window.',
      ],
      [
        '*Parter* tego domu zajmowała kiedyś cukiernia i do dziś pachnie tu wanilią.',
        'Первый этаж этого дома когда-то занимала кондитерская, и тут до сих пор пахнет ванилью.',
        'A cake shop once occupied the ground floor of this building, and it still smells of vanilla.',
      ],
    ],
    [
      ['mieszkanie na *parterze*', 'квартира на первом этаже', 'a ground-floor flat'],
      [
        'lokal użytkowy na *parterze*',
        'коммерческое помещение на первом этаже',
        'commercial premises on the ground floor',
      ],
    ],
    [
      'Польское pierwsze piętro – это русский второй этаж. Русский первый этаж – parter.',
      'Pierwsze piętro matches the British first floor. The floor at street level is parter.',
    ]
  ),
  winda: page(
    [
      'Kabina, która wozi ludzi z piętra na piętro, żeby nie musieli iść po schodach.',
      'Кабина, которая возит людей с этажа на этаж вместо лестницы.',
      'A small cabin that carries people between floors, so they can skip the stairs.',
    ],
    [
      ['*winda* jest zepsuta', 'лифт сломан', 'the lift is broken'],
      ['czekać na *windę*', 'ждать лифт', 'to wait for the lift'],
      ['wjechać *windą*', 'подняться на лифте', 'to go up in the lift'],
      ['utknąć w *windzie*', 'застрять в лифте', 'to get stuck in the lift'],
      ['blok bez *windy*', 'дом без лифта', 'a block without a lift'],
    ],
    [
      [
        'Przytrzymaj *windę*, bo niosę karton i nie widzę przycisków!',
        'Придержи лифт, я несу коробку и не вижу кнопок!',
        'Hold the lift, I’m carrying a box and can’t see the buttons!',
      ],
      [
        'W naszym bloku są dwie *windy*, z czego jedna jest głównie ozdobą.',
        'В нашем доме два лифта, один из которых служит в основном украшением.',
        'Our block has two lifts, one of which is mainly decorative.',
      ],
      [
        'Profesor jeździł *windą* w górę i w dół, bo zapomniał, po co do niej wsiadł.',
        'Профессор катался на лифте вверх и вниз, потому что забыл, зачем в него вошёл.',
        'The professor rode the lift up and down, having forgotten why he had got in.',
      ],
    ],
    [
      ['*winda* towarowa', 'грузовой лифт', 'a goods lift'],
      ['wezwać *windę*', 'вызвать лифт', 'to call the lift'],
    ],
    [
      'Подняться на лифте – wjechać windą, просто творительный, без предлога na.',
      'By lift is windą, the bare instrumental, with no preposition.',
    ]
  ),
  osiedle: page(
    [
      'Grupa bloków albo domów razem ze sklepami i placami zabaw wokół nich.',
      'Несколько домов с магазинами и площадками вокруг, по-нашему микрорайон или жилой комплекс.',
      'A group of blocks or houses with their own shops and playgrounds.',
    ],
    [
      ['nowe *osiedle*', 'новый жилой комплекс', 'a new estate'],
      ['mieszkać na *osiedlu*', 'жить в микрорайоне', 'to live on an estate'],
      [
        'sklep w środku *osiedla*',
        'магазин посреди микрорайона',
        'a shop in the middle of the estate',
      ],
      ['za *osiedlem* jest las', 'за микрорайоном лес', 'there’s a wood behind the estate'],
      ['remont dróg na *osiedlach*', 'ремонт дорог в микрорайонах', 'road repairs on the estates'],
    ],
    [
      [
        'Na naszym *osiedlu* wszyscy znają panią z kiosku, a ona zna wszystkich jeszcze lepiej.',
        'В нашем микрорайоне все знают продавщицу из киоска, а она всех знает ещё лучше.',
        'Everyone on our estate knows the woman at the kiosk, and she knows everyone even better.',
      ],
      [
        'Autobus numer pięć jedzie przez całe *osiedle* i kończy trasę przy szkole.',
        'Пятый автобус идёт через весь микрорайон и заканчивает маршрут у школы.',
        'The number five bus goes right through the estate and ends at the school.',
      ],
      [
        'Nowe *osiedle* nazywa się Zielona Polana i ma jedno drzewo.',
        'Новый жилой комплекс называется «Зелёная поляна», и в нём одно дерево.',
        'The new estate is called Green Meadow and has one tree.',
      ],
    ],
    [
      ['zamknięte *osiedle*', 'закрытый жилой комплекс', 'a gated estate'],
      ['*osiedle* mieszkaniowe', 'жилой массив', 'a residential estate'],
    ],
    ['Предлог – na: na osiedlu, na osiedle.', 'The preposition is na: na osiedlu, na osiedle.']
  ),
  przeprowadzka: page(
    [
      'Przewożenie wszystkich swoich rzeczy do nowego mieszkania.',
      'Когда все вещи перевозят в новое жильё и потом неделю их ищут.',
      'Taking everything you own to a new home.',
    ],
    [
      ['*przeprowadzka* w sobotę', 'переезд в субботу', 'a move on Saturday'],
      ['planować *przeprowadzkę*', 'планировать переезд', 'to plan a move'],
      ['pomóc przy *przeprowadzce*', 'помочь с переездом', 'to help with the move'],
      [
        'karton po *przeprowadzce*',
        'коробка, оставшаяся после переезда',
        'a box left over from the move',
      ],
      ['po dwóch *przeprowadzkach*', 'после двух переездов', 'after two moves'],
    ],
    [
      [
        'Czy mógłbyś mi pomóc przy *przeprowadzce* w przyszłą sobotę?',
        'Ты не поможешь мне с переездом в следующую субботу?',
        'Could you help me move next Saturday?',
      ],
      [
        'Przy *przeprowadzce* Dzejson sam wniósł pralkę i zapytał, gdzie jest druga.',
        'При переезде Джейсон один занёс стиральную машину и спросил, где вторая.',
        'During the move Dzejson carried the washing machine up alone and asked where the other one was.',
      ],
      [
        'Na czas *przeprowadzki* biorę dwa dni urlopu.',
        'На переезд я беру два дня отпуска.',
        'I’m taking two days off for the move.',
      ],
    ],
    [
      ['firma od *przeprowadzek*', 'фирма по переездам', 'a removals firm'],
      [
        'pakować się przed *przeprowadzką*',
        'собирать вещи перед переездом',
        'to pack before a move',
      ],
    ]
  ),
  'przeprowadzić się': page(
    [
      'Zacząć mieszkać w innym miejscu i zabrać tam swoje rzeczy.',
      'Сменить место жительства и увезти туда свои вещи.',
      'To start living somewhere else and take your things with you.',
    ],
    [
      ['*przeprowadzić się* do Krakowa', 'переехать в Краков', 'to move to Kraków'],
      [
        '*przeprowadziła się* bliżej pracy',
        'она переехала поближе к работе',
        'she moved closer to work',
      ],
      ['*przeprowadzamy się* w piątek', 'мы переезжаем в пятницу', 'we’re moving on Friday'],
      ['często *się przeprowadzali*', 'они часто переезжали', 'they often moved house'],
      ['*przeprowadź się* do nas', 'переезжай к нам', 'come and live with us'],
    ],
    [
      [
        'Chcemy *się przeprowadzić*, zanim dzieci pójdą do szkoły.',
        'Мы хотим переехать до того, как дети пойдут в школу.',
        'We want to move before the children start school.',
      ],
      [
        'Pan Rudek *przeprowadził się* na wieś po ciszę i trafił na koguta.',
        'Рудек переехал в деревню за тишиной и нарвался на петуха.',
        'Rudek moved to the country for some quiet and found a rooster.',
      ],
      [
        'Od kiedy *się przeprowadziłam*, do pracy mam dziesięć minut pieszo.',
        'С тех пор как я переехала, до работы десять минут пешком.',
        'Since I moved, it’s been a ten-minute walk to work.',
      ],
    ],
    [
      [
        '*przeprowadzić się* na swoje',
        'переехать в собственное жильё',
        'to move into a place of your own',
      ],
      ['*przeprowadzić się* do centrum', 'переехать в центр', 'to move to the centre'],
    ],
    [
      'Переехать жить – przeprowadzić się. Przejechać – это про дорогу: например, przejechać swój przystanek.',
      'Moving house is przeprowadzić się. Przejechać is about travelling: to drive through or miss your stop.',
    ]
  ),
  pośrednik: page(
    [
      'Osoba, która za opłatą łączy właściciela z kimś, kto chce wynająć albo kupić.',
      'Тот, кто за вознаграждение сводит хозяина с теми, кто хочет снять или купить.',
      'Somebody who, for a fee, brings an owner together with a tenant or a buyer.',
    ],
    [
      ['sprawdzony *pośrednik*', 'проверенный риелтор', 'a reliable agent'],
      ['prowizja *pośrednika*', 'комиссия риелтора', 'the agent’s commission'],
      [
        'umówić się z *pośrednikiem*',
        'договориться о встрече с риелтором',
        'to arrange to meet the agent',
      ],
      ['wynająć przez *pośrednika*', 'снять через посредника', 'to rent through an agent'],
      ['bez *pośredników*', 'без посредников', 'with no middlemen'],
    ],
    [
      [
        'Szukamy mieszkania bez *pośrednika*, żeby nie płacić prowizji.',
        'Мы ищем квартиру без посредника, чтобы не платить комиссию.',
        'We’re looking for a flat without an agent, to avoid the fee.',
      ],
      [
        '*Pośrednik* obiecał cichą okolicę i nie wspomniał o straży pożarnej za płotem.',
        'Риелтор обещал тихий район и не упомянул пожарную часть за забором.',
        'The agent promised a quiet area and didn’t mention the fire station over the fence.',
      ],
      [
        'Zanim zapłacisz *pośrednikowi* prowizję, przeczytaj umowę do końca.',
        'Прежде чем платить риелтору комиссию, прочитай договор до конца.',
        'Before you pay the agent a commission, read the contract to the end.',
      ],
    ],
    [
      ['*pośrednik* w obrocie nieruchomościami', 'агент по недвижимости', 'an estate agent'],
      ['rozmawiać przez *pośrednika*', 'общаться через посредника', 'to talk through a go-between'],
    ]
  ),
  ogrzewanie: page(
    [
      'To, dzięki czemu zimą w domu jest ciepło: kaloryfery, piec i rury.',
      'То, благодаря чему зимой дома тепло: батареи, котёл и трубы.',
      'Whatever keeps a home warm in winter: radiators, a boiler and pipes.',
    ],
    [
      ['centralne *ogrzewanie*', 'центральное отопление', 'central heating'],
      ['koszt *ogrzewania*', 'стоимость отопления', 'the cost of heating'],
      ['płacić za *ogrzewanie*', 'платить за отопление', 'to pay for the heating'],
      ['kłopoty z *ogrzewaniem*', 'проблемы с отоплением', 'trouble with the heating'],
      ['oszczędzać na *ogrzewaniu*', 'экономить на отоплении', 'to save on heating'],
    ],
    [
      [
        'Czy *ogrzewanie* jest wliczone w czynsz?',
        'Отопление входит в квартплату?',
        'Is heating included in the rent?',
      ],
      [
        'Karolina tak oszczędza na *ogrzewaniu*, że gości przyjmuje w czapkach.',
        'Каролина так экономит на отоплении, что гости сидят у неё в шапках.',
        'Karolina is so sparing with the heating that her guests keep their hats on.',
      ],
      [
        'Zanim wynajmiesz mieszkanie, zapytaj, jakie ma *ogrzewanie*.',
        'Прежде чем снимать квартиру, спроси, какое там отопление.',
        'Before renting a flat, ask what sort of heating it has.',
      ],
    ],
    [
      ['*ogrzewanie* gazowe', 'газовое отопление', 'gas heating'],
      ['*ogrzewanie* podłogowe', 'тёплый пол', 'underfloor heating'],
    ]
  ),
  licznik: page(
    [
      'Urządzenie, które liczy, ile prądu, wody albo gazu zużyliśmy.',
      'Прибор, который считает, сколько света, воды или газа мы израсходовали.',
      'A device that records how much power, water or gas you have used.',
    ],
    [
      ['*licznik* prądu', 'электросчётчик', 'an electricity meter'],
      ['odczyt *licznika*', 'снятие показаний счётчика', 'a meter reading'],
      ['szafka z *licznikiem*', 'шкафчик со счётчиком', 'the meter cupboard'],
      ['cyfry na *liczniku*', 'цифры на счётчике', 'the figures on the meter'],
      ['wymiana *liczników*', 'замена счётчиков', 'replacing the meters'],
    ],
    [
      [
        'W dniu przeprowadzki zrób zdjęcie wszystkich *liczników*.',
        'В день переезда сфотографируй все счётчики.',
        'On moving day, take a photo of all the meters.',
      ],
      [
        'Pan z gazowni przyszedł spisać *licznik* akurat wtedy, gdy myłam włosy.',
        'Газовщик пришёл снять показания как раз тогда, когда я мыла голову.',
        'The gas man came to read the meter just as I was washing my hair.',
      ],
      [
        'Teodor co wieczór spisuje *licznik* i robi z tego wykres.',
        'Теодор каждый вечер записывает показания счётчика и строит по ним график.',
        'Every evening Teodor reads the meter and plots it on a graph.',
      ],
    ],
    [
      ['spisać *licznik*', 'снять показания счётчика', 'to read the meter'],
      ['stan *licznika*', 'показания счётчика', 'the meter reading'],
    ]
  ),
  współlokator: page(
    [
      'Ktoś, z kim dzielisz wynajęte mieszkanie, choć nie jest z twojej rodziny.',
      'Тот, с кем вы вместе снимаете квартиру, хотя он вам не родня.',
      'Somebody who shares your flat without being family.',
    ],
    [
      ['nowy *współlokator*', 'новый сосед по квартире', 'a new flatmate'],
      ['szukać *współlokatora*', 'искать соседа в квартиру', 'to look for a flatmate'],
      [
        'dzielić rachunki ze *współlokatorem*',
        'делить счета с соседом по квартире',
        'to split the bills with a flatmate',
      ],
      ['mili *współlokatorzy*', 'приятные соседи по квартире', 'nice flatmates'],
      [
        'kłócić się ze *współlokatorami*',
        'ссориться с соседями по квартире',
        'to quarrel with your flatmates',
      ],
    ],
    [
      [
        'Szukamy *współlokatora*, który zmywa po sobie.',
        'Ищем соседа по квартире, который моет за собой посуду.',
        'We’re looking for a flatmate who does their own washing-up.',
      ],
      [
        'Umówiłam się ze *współlokatorem*, że on sprząta łazienkę, a ja kuchnię.',
        'Мы с соседом по квартире договорились: он убирает ванную, а я кухню.',
        'My flatmate and I agreed that he cleans the bathroom and I clean the kitchen.',
      ],
      [
        '*Współlokator* Dzejsona pożyczył jego suszarkę i od tamtej pory się ukrywa.',
        'Сосед Джейсона одолжил у него фен и с тех пор прячется.',
        'Dzejson’s flatmate borrowed his hairdryer and has been in hiding ever since.',
      ],
    ],
    [
      ['pokój ze *współlokatorem*', 'комната на двоих с соседом', 'a shared room'],
      [
        '*współlokator* z akademika',
        'сосед по комнате в общежитии',
        'a roommate from the student hall',
      ],
    ],
    [
      'Współlokator делит с тобой квартиру. А sąsiad – сосед за стеной.',
      'A współlokator lives in your flat. A sąsiad lives next door.',
    ]
  ),
  wypowiedzenie: page(
    [
      'Pismo albo słowa, którymi mówisz, że kończysz umowę: o pracę lub o najem.',
      'Заявление о том, что ты расторгаешь договор: трудовой или договор аренды.',
      'A statement that you are ending a contract, for a job or a tenancy.',
    ],
    [
      ['miesięczne *wypowiedzenie*', 'уведомление за месяц', 'a month’s notice'],
      ['złożyć *wypowiedzenie*', 'подать заявление о расторжении', 'to hand in your notice'],
      ['okres *wypowiedzenia*', 'срок уведомления', 'the notice period'],
      ['być na *wypowiedzeniu*', 'дорабатывать перед увольнением', 'to be working out your notice'],
      ['list z *wypowiedzeniem*', 'письмо с уведомлением о расторжении', 'a letter giving notice'],
    ],
    [
      [
        'Okres *wypowiedzenia* w naszej umowie to dwa miesiące.',
        'Срок уведомления в нашем договоре – два месяца.',
        'The notice period in our contract is two months.',
      ],
      [
        '*Wypowiedzenie* najlepiej dać na piśmie i poprosić o podpis.',
        'Уведомление о расторжении лучше подать письменно и попросить расписаться.',
        'It’s best to give notice in writing and ask for a signature.',
      ],
      [
        'Karolina już miała złożyć *wypowiedzenie*, kiedy szef sam zaproponował jej podwyżkę.',
        'Каролина уже собиралась подать заявление об уходе, когда начальник сам предложил ей прибавку.',
        'Karolina was about to hand in her notice when her boss offered her a rise.',
      ],
    ],
    [
      [
        'rozwiązać umowę bez *wypowiedzenia*',
        'расторгнуть договор без предварительного уведомления',
        'to end a contract without notice',
      ],
      ['*wypowiedzenie* umowy', 'расторжение договора', 'termination of a contract'],
    ],
    [
      'Высказывание – wypowiedź. А wypowiedzenie в быту – это уведомление о том, что договор расторгают.',
      'Don’t mix it up with wypowiedź, a statement, something that somebody said.',
    ]
  ),
  'zmieścić się': page(
    [
      'Mieć dość miejsca, żeby być w środku albo przejść przez coś.',
      'Когда места хватает, чтобы оказаться внутри или пройти.',
      'To have enough room to get in or through.',
    ],
    [
      ['nie *zmieścimy się* w windzie', 'мы не поместимся в лифте', 'we won’t all fit in the lift'],
      ['wszystko *się zmieściło*', 'всё поместилось', 'everything fitted in'],
      ['stół *mieści się* w kuchni', 'стол помещается на кухне', 'the table fits in the kitchen'],
      ['chcę *się zmieścić* w budżecie', 'хочу уложиться в бюджет', 'I want to stay within budget'],
      ['ledwo *się mieścimy*', 'мы еле помещаемся', 'we only just fit'],
    ],
    [
      [
        'Czy lodówka *zmieści się* w tym rogu?',
        'Холодильник поместится в этот угол?',
        'Will the fridge fit in that corner?',
      ],
      [
        'Po obiedzie u babci nie *mieszczę się* już nawet w drzwiach.',
        'После обеда у бабушки я уже и в дверь не пролезаю.',
        'After lunch at grandma’s I can’t even fit through the door.',
      ],
      [
        'Rzeczy Teodora *zmieściły się* w trzech kartonach, a każdy miał spis.',
        'Вещи Теодора уместились в три коробки, и на каждую есть опись.',
        'Teodor’s things fitted into three boxes, each with its own list.',
      ],
    ],
    [
      ['*zmieścić się* w czasie', 'уложиться во время', 'to stay within the time limit'],
      ['nie *mieścić się* w głowie', 'не укладываться в голове', 'to be beyond belief'],
    ],
    [
      '«В шкаф», «в багажник» – по-польски здесь предложный падеж: zmieścić się w szafie, w bagażniku.',
      'The place goes in the locative: zmieścić się w szafie, w bagażniku.',
    ]
  ),
  przestronny: page(
    [
      'Taki, w którym jest dużo miejsca i można się swobodnie poruszać.',
      'Где много места и можно двигаться, ни на что не натыкаясь.',
      'With lots of room to move about.',
    ],
    [
      ['*przestronny* pokój', 'просторная комната', 'a spacious room'],
      ['*przestronna* kuchnia', 'просторная кухня', 'a roomy kitchen'],
      ['w *przestronnym* mieszkaniu', 'в просторной квартире', 'in a spacious flat'],
      ['*przestronniejszy* niż stary', 'просторнее старого', 'roomier than the old one'],
    ],
    [
      [
        'Marzy mi się *przestronny* przedpokój, w którym zmieści się rower.',
        'Мечтаю о просторной прихожей, куда влезет велосипед.',
        'I dream of a spacious hall with room for a bike.',
      ],
      [
        'Na zdjęciach salon był *przestronny*. Na miejscu zrozumieliśmy, że fotograf ma talent.',
        'На фотографиях гостиная была просторной. На месте мы поняли, что у фотографа талант.',
        'In the photos the living room was spacious. Once we got there, we saw that the photographer had talent.',
      ],
      [
        'Bez starej kanapy pokój zrobił się jasny i *przestronny*.',
        'Без старого дивана комната стала светлой и просторной.',
        'Without the old sofa the room became light and roomy.',
      ],
    ],
    [
      ['jasny i *przestronny*', 'светлый и просторный', 'light and spacious'],
      ['*przestronne* wnętrze', 'просторный интерьер', 'a spacious interior'],
    ]
  ),
  okolica: page(
    [
      'Wszystko, co jest blisko jakiegoś miejsca: ulice, sklepy, parki.',
      'Всё, что находится рядом: улицы, магазины, парки.',
      'Everything near a place: its streets, shops and parks.',
    ],
    [
      ['spokojna *okolica*', 'тихий район', 'a quiet area'],
      ['znać *okolicę*', 'знать окрестности', 'to know the area'],
      ['w tej *okolicy*', 'в этих краях', 'around here'],
      ['spacer po *okolicy*', 'прогулка по окрестностям', 'a walk round the neighbourhood'],
      [
        'piękne *okolice* Krakowa',
        'красивые окрестности Кракова',
        'the lovely country around Kraków',
      ],
    ],
    [
      [
        'Czy w *okolicy* jest jakaś apteka?',
        'Здесь поблизости есть аптека?',
        'Is there a chemist’s nearby?',
      ],
      [
        'Pan Rudek chwalił spokojną *okolicę*, dopóki nie otworzyli obok szkoły muzycznej.',
        'Рудек хвалил тихий район, пока рядом не открыли музыкальную школу.',
        'Rudek praised the quiet area until a music school opened next door.',
      ],
      [
        'Przed podpisaniem umowy przejdź się wieczorem po *okolicy*.',
        'Перед тем как подписать договор, пройдись вечером по району.',
        'Before signing, take an evening walk round the area.',
      ],
    ],
    [
      ['w *okolicy* dworca', 'в районе вокзала', 'near the station'],
      ['najbliższa *okolica*', 'ближайшие окрестности', 'the immediate surroundings'],
    ],
    [
      'Okolica – не «околица» на краю деревни, а всё, что вокруг. W okolicy – «поблизости».',
      'W okolicy on its own means nearby. With a genitive it is “near”: w okolicy dworca.',
    ]
  ),
  widok: page(
    [
      'To, co widać z jakiegoś miejsca albo co nagle stanęło przed oczami.',
      'То, что открывается взгляду из окна или вдруг оказывается перед глазами.',
      'What you can see from a place, or what suddenly meets your eyes.',
    ],
    [
      ['*widok* z okna', 'вид из окна', 'the view from the window'],
      ['pokój z *widokiem*', 'комната с видом', 'a room with a view'],
      ['na *widok* rachunku', 'при виде счёта', 'at the sight of the bill'],
      ['nie znoszę tego *widoku*', 'не выношу этого зрелища', 'I can’t bear the sight of it'],
      ['piękne *widoki*', 'красивые виды', 'beautiful views'],
    ],
    [
      [
        'Z balkonu mamy *widok* na całe miasto.',
        'С балкона у нас вид на весь город.',
        'From the balcony we can see the whole city.',
      ],
      [
        'Na *widok* kartonów mój pies uznał, że też się pakuje, i wszedł do jednego.',
        'При виде коробок мой пёс решил, что тоже собирается, и залез в одну из них.',
        'At the sight of the boxes my dog decided he was packing too and climbed into one.',
      ],
      [
        'W górach była taka mgła, że *widoki* obejrzeliśmy na pocztówkach.',
        'В горах был такой туман, что видами мы любовались на открытках.',
        'It was so foggy in the mountains that we enjoyed the views on postcards.',
      ],
    ],
    [
      ['*widok* na morze', 'вид на море', 'a sea view'],
      ['*widok* z góry', 'вид сверху', 'a view from above'],
    ],
    [
      'Widok – только то, что видно. Внешний вид – wygląd, вид животных – gatunek, вид на жительство – karta pobytu.',
      'A widok is only what you see. How somebody looks is wygląd, and a species is gatunek.',
    ]
  ),
  obejrzeć: page(
    [
      'Popatrzeć na coś uważnie i do końca: na mieszkanie, film albo mecz.',
      'Внимательно и до конца посмотреть: квартиру, фильм или матч.',
      'To look at something properly or watch it through: a flat, a film or a match.',
    ],
    [
      ['*obejrzeć* pokój', 'осмотреть комнату', 'to view a room'],
      ['*obejrzyj* to z bliska', 'посмотри на это вблизи', 'take a closer look at this'],
      ['*obejrzeliśmy* film', 'мы посмотрели фильм', 'we watched a film'],
      ['*oglądam* ogłoszenia', 'я просматриваю объявления', 'I’m looking through the adverts'],
      ['czy można *obejrzeć*?', 'можно посмотреть?', 'may I have a look?'],
    ],
    [
      [
        'Kiedy możemy *obejrzeć* to mieszkanie?',
        'Когда можно посмотреть эту квартиру?',
        'When can we view the flat?',
      ],
      [
        'Pan Rudek *obejrzał* kuchnię, łazienkę i najdłużej fotel.',
        'Рудек осмотрел кухню, ванную и дольше всего – кресло.',
        'Rudek inspected the kitchen, the bathroom and, longest of all, the armchair.',
      ],
      [
        'Wieczorem *oglądamy* mecz u Teodora, który ma większy ekran.',
        'Вечером смотрим матч у Теодора: у него экран побольше.',
        'We’re watching the match at Teodor’s tonight, as he has the bigger screen.',
      ],
    ],
    [
      ['*obejrzeć* mieszkanie', 'посмотреть квартиру', 'to view a flat'],
      ['*oglądać* telewizję', 'смотреть телевизор', 'to watch television'],
    ],
    [
      'С się это уже другой глагол, «оглянуться»: obejrzała się za siebie.',
      'With się it is another verb: obejrzeć się means to look back over your shoulder.',
    ]
  ),
  odnowić: page(
    [
      'Sprawić, żeby coś starego znowu wyglądało dobrze albo było ważne.',
      'Сделать так, чтобы старое снова выглядело как новое или продолжало действовать.',
      'To make something old look good again, or make it valid again.',
    ],
    [
      ['*odnowić* mieszkanie', 'отремонтировать квартиру', 'to redecorate a flat'],
      ['*odnowiła* stary fotel', 'она обновила старое кресло', 'she restored an old armchair'],
      ['*odnówmy* znajomość', 'давай возобновим знакомство', 'let’s get back in touch'],
      [
        'właściciel *odnawia* klatkę',
        'хозяин ремонтирует подъезд',
        'the owner is redoing the stairwell',
      ],
      [
        '*odnowili* całą kamienicę',
        'они отремонтировали весь дом',
        'they renovated the whole building',
      ],
    ],
    [
      [
        'Przed wynajęciem właścicielka *odnowiła* łazienkę i położyła nowe płytki.',
        'Перед сдачей хозяйка отремонтировала ванную и положила новую плитку.',
        'Before letting it, the landlady redid the bathroom and laid new tiles.',
      ],
      [
        'Szarlotka *odnawia* stół po babci i nikomu nie wolno przy nim oddychać.',
        'Шарлотка реставрирует бабушкин стол, и дышать возле него никому нельзя.',
        'Szarlotka is restoring her grandmother’s table and nobody is allowed to breathe near it.',
      ],
      [
        'Muszę *odnowić* abonament, zanim wyłączą mi internet.',
        'Мне надо продлить абонемент, пока не отключили интернет.',
        'I have to renew my subscription before they cut off my internet.',
      ],
    ],
    [
      ['*odnowić* ściany', 'освежить стены', 'to repaint the walls'],
      ['*odnowić* kontakt', 'восстановить связь', 'to get back in touch'],
    ]
  ),
  wyposażenie: page(
    [
      'Wszystkie sprzęty i meble, które są w mieszkaniu, samochodzie albo biurze.',
      'Всё, чем что-то оборудовано: техника и мебель в квартире, машине или офисе.',
      'All the appliances and furniture that come with a flat, a car or an office.',
    ],
    [
      ['pełne *wyposażenie*', 'полная обстановка и техника', 'all the furniture and appliances'],
      ['część *wyposażenia*', 'часть оснащения', 'part of the equipment'],
      ['mieszkanie z *wyposażeniem*', 'квартира с обстановкой и техникой', 'a flat with fittings'],
      [
        'informacje o *wyposażeniu* mieszkania',
        'сведения о том, чем оснащена квартира',
        'details of what the flat comes with',
      ],
      ['sklep z *wyposażeniem* wnętrz', 'магазин товаров для дома', 'a home furnishing shop'],
    ],
    [
      [
        'Do umowy dołączamy listę *wyposażenia* ze zdjęciami.',
        'К договору прилагаем опись имущества с фотографиями.',
        'We attach a list of the fittings, with photos, to the contract.',
      ],
      [
        'Teodor sprawdził całe *wyposażenie* i odkrył, że piekarnik służy jako szafka.',
        'Теодор проверил всю технику и обнаружил, что духовка служит шкафчиком.',
        'Teodor checked all the fittings and found that the oven was being used as a cupboard.',
      ],
      [
        'Trójkąt ostrzegawczy to obowiązkowe *wyposażenie* samochodu.',
        'Знак аварийной остановки – обязательное оснащение автомобиля.',
        'A warning triangle is compulsory equipment for a car.',
      ],
    ],
    [
      ['*wyposażenie* mieszkania', 'обстановка квартиры', 'the fittings of a flat'],
      ['*wyposażenie* dodatkowe', 'дополнительное оборудование', 'optional extras'],
    ]
  ),
  'zadomowić się': page(
    [
      'Poczuć się w nowym miejscu jak u siebie w domu.',
      'Начать чувствовать себя на новом месте как дома.',
      'To begin to feel at home somewhere new.',
    ],
    [
      ['szybko *się zadomowić*', 'быстро обжиться', 'to settle in quickly'],
      ['już *się zadomowiliśmy*', 'мы уже обжились', 'we’ve already settled in'],
      ['*zadomowisz się* tu', 'ты тут освоишься', 'you’ll feel at home here'],
      [
        '*zadomowiła się* w nowej firmie',
        'она освоилась в новой фирме',
        'she has settled in at the new company',
      ],
      ['zanim *się zadomowią*', 'пока они не обживутся', 'before they settle in'],
    ],
    [
      [
        'Jak się mieszka? Już *się zadomowiliście*?',
        'Как вам на новом месте? Уже обжились?',
        'How’s the new place? Have you settled in?',
      ],
      [
        'Dzejson tak *się zadomowił* u brata, że przestawił mu meble.',
        'Джейсон так освоился у брата, что переставил ему мебель.',
        'Dzejson felt so much at home at his brother’s that he moved the furniture round.',
      ],
      [
        'Trudno *się zadomowić*, dopóki książki leżą w kartonach.',
        'Трудно обжиться, пока книги лежат в коробках.',
        'It’s hard to feel at home while your books are still in boxes.',
      ],
    ],
    [
      ['*zadomowić się* na dobre', 'окончательно обжиться', 'to settle in for good'],
      ['*zadomowić się* w nowym miejscu', 'освоиться на новом месте', 'to settle into a new place'],
    ]
  ),
};
