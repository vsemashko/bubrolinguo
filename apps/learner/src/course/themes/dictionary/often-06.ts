import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  szpital: page(
    [
      'Duży budynek, w którym lekarze leczą, a chorzy mogą zostać na noc.',
      'Место, где лечат и где больные остаются на ночь под присмотром врачей.',
      'The place where doctors treat people and patients can stay overnight.',
    ],
    [
      ['leżeć w *szpitalu*', 'лежать в больнице', 'to be in hospital'],
      ['iść do *szpitala*', 'лечь в больницу', 'to go into hospital'],
      ['wyjść ze *szpitala*', 'выписаться из больницы', 'to leave hospital'],
      [
        'pracować w kilku *szpitalach*',
        'работать в нескольких больницах',
        'to work at several hospitals',
      ],
      [
        'parking przed *szpitalem*',
        'парковка перед больницей',
        'the car park outside the hospital',
      ],
    ],
    [
      [
        'Do *szpitala* proszę zabrać dowód osobisty, kapcie i ładowarkę.',
        'В больницу возьмите, пожалуйста, удостоверение личности, тапочки и зарядку.',
        'Please bring your ID, slippers and a phone charger to the hospital.',
      ],
      [
        'Teodor pojechał do *szpitala* na badanie i przeczytał tam całą instrukcję obsługi fotela.',
        'Теодор поехал в больницу на обследование и прочитал там всю инструкцию к креслу.',
        'Teodor went to the hospital for a test and read the whole manual for the chair while he was there.',
      ],
      [
        'Nasz *szpital* ma w bufecie tak dobre pierogi, że wpadają tam nawet zdrowi.',
        'В буфете нашей больницы такие вкусные вареники, что туда заглядывают даже здоровые.',
        'Our hospital canteen does such good dumplings that even healthy people drop in.',
      ],
    ],
    [
      ['wypisać ze *szpitala*', 'выписать из больницы', 'to discharge from hospital'],
      ['*szpital* dziecięcy', 'детская больница', 'a children’s hospital'],
    ],
    [
      'Ударение не там, где кажется: SZPI-tal, на первом слоге. «Лежать в больнице» – leżeć w szpitalu.',
      'Stress the first syllable: SZPI-tal. To be in hospital is leżeć w szpitalu.',
    ]
  ),
  przyjechać: page(
    [
      'Dostać się gdzieś autem, pociągiem albo rowerem.',
      'Добраться куда-то на колёсах: на машине, поезде или велосипеде.',
      'To get somewhere on wheels: by car, train or bike.',
    ],
    [
      ['*przyjedź* do nas', 'приезжай к нам', 'come and see us'],
      ['*przyjadę* po ciebie', 'я за тобой заеду', 'I’ll come and pick you up'],
      ['pociąg *przyjeżdża* o ósmej', 'поезд прибывает в восемь', 'the train gets in at eight'],
      ['*przyjechaliśmy* na czas', 'мы приехали вовремя', 'we got there on time'],
      ['rzadko tu *przyjeżdżają*', 'они редко сюда приезжают', 'they rarely come here'],
    ],
    [
      [
        'Kurier *przyjedzie* między ósmą a szesnastą, czyli wtedy, kiedy wyskoczę po chleb.',
        'Курьер приедет с восьми до четырёх, то есть ровно тогда, когда я выскочу за хлебом.',
        'The courier will come between eight and four, that is, exactly when I pop out for bread.',
      ],
      [
        'Daj znać, o której *przyjeżdżasz*, to wyjdę na peron.',
        'Напиши, во сколько приезжаешь, я выйду на перрон.',
        'Let me know what time you’re arriving and I’ll meet you on the platform.',
      ],
      [
        'Dzejson *przyjechał* na hulajnodze w garniturze i z bukietem w zębach.',
        'Джейсон приехал на самокате, в костюме и с букетом в зубах.',
        'Dzejson arrived on a scooter, in a suit, with a bunch of flowers in his teeth.',
      ],
    ],
    [
      ['*przyjechać* z wizytą', 'приехать в гости', 'to come on a visit'],
      ['*przyjechać* pociągiem', 'приехать поездом', 'to come by train'],
    ],
    [
      'Это только на транспорте. Пешком – przyjść, самолётом – przylecieć. «За тобой» – po ciebie, не za.',
      'Only on wheels: on foot it is przyjść, by plane przylecieć. To pick somebody up is przyjechać po kogoś.',
    ]
  ),
  'okazać się': page(
    [
      'Wychodzi na jaw, jaka jest prawda, często inna, niż się myślało.',
      'Когда выясняется, как всё на самом деле, нередко не так, как думали.',
      'It comes out what the truth is, often not what you expected.',
    ],
    [
      ['*okazało się*, że miał rację', 'оказалось, что он был прав', 'it turned out he was right'],
      ['*okaże się* jutro', 'завтра будет видно', 'we’ll find out tomorrow'],
      ['film *okazał się* nudny', 'фильм оказался скучным', 'the film turned out to be boring'],
      [
        'plotki *okazały się* prawdą',
        'слухи оказались правдой',
        'the rumours turned out to be true',
      ],
      ['jak *się okazuje*', 'как выясняется', 'as it turns out'],
    ],
    [
      [
        '*Okazało się*, że sklep jest dziś zamknięty, więc kolacja będzie z tego, co zostało.',
        'Оказалось, что магазин сегодня закрыт, так что ужинаем тем, что осталось.',
        'It turned out that the shop is closed today, so supper is whatever is left.',
      ],
      [
        'Nowy sąsiad *okazał się* bardzo życzliwym człowiekiem i pożyczył nam drabinę.',
        'Новый сосед оказался очень приветливым человеком и одолжил нам стремянку.',
        'The new neighbour turned out to be very kind and lent us a ladder.',
      ],
      [
        'Ciężka paczka od cioci *okazała się* pełna słoików z ogórkami.',
        'Тяжёлая посылка от тёти оказалась набита банками с огурцами.',
        'The heavy parcel from auntie turned out to be full of jars of gherkins.',
      ],
    ],
    [
      ['jak później *się okazało*', 'как потом выяснилось', 'as it later turned out'],
      ['*okazać się* prawdą', 'оказаться правдой', 'to prove true'],
    ],
    [
      '«Оказался вором» – творительный: okazał się złodziejem. Прилагательное – в именительном: okazał się nudny. А «я оказался в лесу» – znalazłem się w lesie.',
      'A noun goes in the instrumental: okazał się złodziejem; an adjective stays nominative: okazał się nudny. To end up somewhere is znaleźć się.',
    ]
  ),
  biuro: page(
    [
      'Miejsce z biurkami, gdzie się pracuje przy komputerze i papierach.',
      'Место со столами, где работают за компьютером и с бумагами.',
      'A place with desks where people work with computers and papers.',
    ],
    [
      ['idę do *biura*', 'иду в офис', 'I’m going to the office'],
      ['siedzieć w *biurze*', 'сидеть в конторе', 'to sit in the office'],
      ['*biuro* podróży', 'турагентство', 'a travel agency'],
      ['tuż za *biurem*', 'сразу за офисом', 'just behind the office'],
      ['*biuro* obsługi klienta', 'отдел обслуживания клиентов', 'a customer service office'],
    ],
    [
      [
        'Zostawiłam parasol w *biurze* i oczywiście właśnie zaczęło lać.',
        'Я забыла зонт в офисе, и, конечно же, тут же хлынуло.',
        'I left my umbrella at the office, and of course it has just started pouring.',
      ],
      [
        '*Biuro* rzeczy znalezionych jest czynne od poniedziałku do piątku.',
        'Бюро находок работает с понедельника по пятницу.',
        'The lost property office is open from Monday to Friday.',
      ],
      [
        'Teodor ustawił w *biurze* kubki według wzrostu i od tej pory nikt ich nie rusza.',
        'Теодор расставил в офисе кружки по росту, и с тех пор их никто не трогает.',
        'Teodor lined up the office mugs by height, and nobody has touched them since.',
      ],
    ],
    [
      ['*biuro* rzeczy znalezionych', 'бюро находок', 'a lost property office'],
      ['otworzyć własne *biuro*', 'открыть свою контору', 'to open your own office'],
    ],
    [
      'Средний род: to biuro, w biurze. Письменный стол в нём – biurko.',
      'It is neuter: to biuro, w biurze. The desk in it is biurko.',
    ]
  ),
  udział: page(
    [
      'To, że się w czymś uczestniczy, albo część, która do kogoś należy.',
      'Когда в чём-то участвуешь, или часть общего дела, которая тебе принадлежит.',
      'Taking part in something, or the part of something that is yours.',
    ],
    [
      ['wziąć *udział*', 'принять участие', 'to take part'],
      ['bez mojego *udziału*', 'без моего участия', 'without me taking part'],
      ['dziękujemy za *udział*', 'спасибо за участие', 'thank you for taking part'],
      ['z *udziałem* gości', 'с участием гостей', 'with guests taking part'],
      ['ma *udziały* w firmie', 'у него доля в фирме', 'he has shares in the company'],
    ],
    [
      [
        'W czwartek wezmę *udział* w szkoleniu, więc proszę dzwonić po czternastej.',
        'В четверг я участвую в тренинге, так что звоните после двух.',
        'I’m on a training course on Thursday, so please call after two.',
      ],
      [
        'Koncert z *udziałem* Bociany przełożono, bo sala chce najpierw wzmocnić szyby.',
        'Концерт с участием Бочаны перенесли: в зале сначала хотят укрепить стёкла.',
        'The concert featuring Bociana has been put off because the hall wants to strengthen its windows first.',
      ],
      [
        'Warunkiem *udziału* w wycieczce są wygodne buty i dobry humor.',
        'Условие участия в экскурсии – удобная обувь и хорошее настроение.',
        'All you need to join the trip is comfortable shoes and a good mood.',
      ],
    ],
    [
      ['brać *udział* w czymś', 'участвовать в чём-то', 'to take part in something'],
      ['*udział* w zyskach', 'доля в прибыли', 'a share in the profits'],
    ],
    [
      '«Принять участие» – wziąć udział, дословно «взять»: nie „przyjąć udział”. Дальше w и местный: w konkursie.',
      'To take part is wziąć udział (literally “take”), followed by w with the locative.',
    ]
  ),
  typ: page(
    [
      'Grupa rzeczy albo ludzi, którzy mają coś wspólnego.',
      'Группа вещей или людей, у которых есть что-то общее.',
      'A group of things or people that have something in common.',
    ],
    [
      ['ten *typ* baterii', 'батарейки такого типа', 'this type of battery'],
      ['nie w moim *typie*', 'не в моём вкусе', 'not my type'],
      ['różne *typy* umów', 'разные виды договоров', 'different types of contract'],
      ['coś tego *typu*', 'что-то в этом роде', 'something like that'],
      ['kilka *typów* zadań', 'несколько типов заданий', 'several types of exercise'],
    ],
    [
      [
        'Przed wymianą żarówki sprawdź, jaki to *typ*.',
        'Прежде чем менять лампочку, посмотри, какого она типа.',
        'Check what type the bulb is before you change it.',
      ],
      [
        'Profesor to *typ* człowieka, który szuka okularów w okularach.',
        'Профессор из тех людей, которые ищут очки, не снимая очков.',
        'The professor is the type who looks for his glasses while wearing them.',
      ],
      [
        'Dzejson mówi, że przy tym *typie* twarzy grzywka to świetny pomysł. Mówi to każdemu.',
        'Джейсон говорит, что при таком типе лица чёлка – отличная идея. Говорит он это всем.',
        'Dzejson says a fringe is a great idea for this type of face. He says it to everyone.',
      ],
    ],
    [
      ['*typ* urody', 'тип внешности', 'a type of looks'],
      ['tego *typu* sprawy', 'дела такого рода', 'matters of this kind'],
    ],
    [
      'В разговоре typ – ещё и «тип» о подозрительном мужчине: jakiś dziwny typ.',
      'In speech typ also means a shady “guy”: jakiś dziwny typ.',
    ]
  ),
  blisko: page(
    [
      'Niedaleko, w małej odległości. O liczbach: prawie tyle.',
      'На небольшом расстоянии. А о числах – почти столько.',
      'At a short distance. With numbers: almost that many.',
    ],
    [
      ['mieszkam *blisko*', 'я живу близко', 'I live close by'],
      ['*blisko* centrum', 'рядом с центром', 'near the centre'],
      ['usiądź *bliżej*', 'сядь поближе', 'sit closer'],
      ['czekałem *blisko* godzinę', 'я ждал почти час', 'I waited nearly an hour'],
      ['święta już *blisko*', 'праздники уже скоро', 'the holidays are nearly here'],
    ],
    [
      [
        'Czy jest tu gdzieś *blisko* apteka czynna w niedzielę?',
        'Есть тут поблизости аптека, открытая в воскресенье?',
        'Is there a chemist near here that’s open on Sunday?',
      ],
      [
        'Kot siedzi *blisko* kaloryfera i udaje, że pilnuje ogrzewania.',
        'Кот сидит у самой батареи и делает вид, что следит за отоплением.',
        'The cat sits right by the radiator and pretends to be keeping an eye on the heating.',
      ],
      [
        'Na nowy tramwaj czekaliśmy *blisko* dziesięć lat. Przyjechał pełny.',
        'Новый трамвай мы ждали почти десять лет. Он пришёл битком набитый.',
        'We waited nearly ten years for the new tram. It arrived full.',
      ],
    ],
    [
      ['*blisko* siebie', 'рядом друг с другом', 'close to each other'],
      ['z *bliska*', 'вблизи', 'from close up'],
    ],
    [
      '«Близко от дома» – blisko domu, без «от»: просто родительный.',
      'Say blisko domu: just the genitive, with no od.',
    ]
  ),
  super: page(
    [
      'Bardzo dobry albo bardzo dobrze. Mówi się tak na co dzień.',
      'Очень хороший или очень хорошо. Разговорное слово на каждый день.',
      'Very good or very well. An everyday, informal word.',
    ],
    [
      ['*super* pomysł', 'классная идея', 'a great idea'],
      ['było *super*', 'было отлично', 'it was great'],
      ['*super*, że jesteś', 'здорово, что ты здесь', 'great that you’re here'],
      ['wyglądasz *super*', 'отлично выглядишь', 'you look great'],
      ['czuję się *super*', 'чувствую себя отлично', 'I feel great'],
    ],
    [
      [
        'Mamy *super* sąsiadkę: sama podlewa nam kwiaty, zanim o to poprosimy.',
        'У нас отличная соседка: поливает нам цветы раньше, чем мы успеваем попросить.',
        'We have a great neighbour: she waters our plants before we even ask.',
      ],
      [
        'Jeśli możesz przyjść godzinę wcześniej, to *super*.',
        'Если можешь прийти на час раньше, будет отлично.',
        'If you can come an hour earlier, that would be great.',
      ],
      [
        'Dzejson mówi „*super*” na widok każdej fryzury, której sam nie musi ratować.',
        'Джейсон говорит «супер» при виде любой причёски, которую не ему спасать.',
        'Dzejson says “super” at the sight of any haircut he doesn’t have to rescue himself.',
      ],
    ],
    [
      ['*super* sprawa', 'отличная штука', 'a great thing'],
      ['*super* się bawić', 'отлично проводить время', 'to have a great time'],
    ],
    [
      'Super не склоняется: super film, super kawa, o super ludziach.',
      'Super never changes its form: super film, super kawa, o super ludziach.',
    ]
  ),
  pozostać: page(
    [
      'Nadal być gdzieś albo jakimś, kiedy reszta się zmienia lub odchodzi. To słowo trochę bardziej oficjalne niż „zostać”.',
      'Не измениться или не исчезнуть. Чуть книжнее, чем zostać.',
      'To stay as you were or stay behind. A bit more formal than zostać.',
    ],
    [
      ['*pozostać* w domu', 'остаться дома', 'to remain at home'],
      ['*pozostaje* pytanie', 'остаётся вопрос', 'the question remains'],
      ['*pozostało* mało czasu', 'осталось мало времени', 'there is little time left'],
      ['*pozostańmy* w kontakcie', 'давайте будем на связи', 'let’s keep in touch'],
      ['ślady *pozostaną*', 'следы останутся', 'the marks will remain'],
    ],
    [
      [
        'Do końca wyprzedaży *pozostały* dwa dni, a ja mam już trzy czajniki.',
        'До конца распродажи осталось два дня, а у меня уже три чайника.',
        'There are two days of the sale left, and I already have three kettles.',
      ],
      [
        'Proszę *pozostać* na miejscach do zatrzymania pociągu.',
        'Пожалуйста, оставайтесь на местах до полной остановки поезда.',
        'Please remain seated until the train has stopped.',
      ],
      [
        'Pan Rudek przeczytał skargę sąsiadów, *pozostał* spokojny i wrócił do drzemki.',
        'Рудек прочитал жалобу соседей, сохранил спокойствие и снова задремал.',
        'Rudek read the neighbours’ complaint, remained calm and went back to his nap.',
      ],
    ],
    [
      ['*pozostać* przy swoim zdaniu', 'остаться при своём мнении', 'to stick to your opinion'],
      ['nie *pozostaje* nic innego', 'не остаётся ничего другого', 'there’s nothing else for it'],
    ],
    [
      '«Остаться дома» в разговоре – zostać w domu. Pozostać звучит официально.',
      'In everyday speech say zostać w domu; pozostać sounds formal.',
    ]
  ),
  projekt: page(
    [
      'Plan czegoś, co ma powstać, albo praca z początkiem i końcem.',
      'План будущей вещи или работа, у которой есть начало и конец.',
      'A plan for something not yet made, or a piece of work with a start and an end.',
    ],
    [
      ['*projekt* domu', 'проект дома', 'a house design'],
      ['termin oddania *projektu*', 'срок сдачи проекта', 'the project deadline'],
      ['pracuję nad *projektem*', 'работаю над проектом', 'I’m working on a project'],
      ['zmiany w *projekcie*', 'изменения в проекте', 'changes to the project'],
      ['dwa *projekty* naraz', 'два проекта сразу', 'two projects at once'],
    ],
    [
      [
        'Ten *projekt* musimy skończyć do końca miesiąca, a jest już dwudziesty ósmy.',
        'Этот проект надо закончить до конца месяца, а уже двадцать восьмое.',
        'We have to finish this project by the end of the month, and it’s already the twenty-eighth.',
      ],
      [
        '*Projekt* ustawy trafił właśnie do Sejmu.',
        'Законопроект только что поступил в Сейм.',
        'The draft bill has just gone to the Sejm.',
      ],
      [
        'Teodor ma w szufladzie *projekt* idealnej suszarki na skarpetki, w skali jeden do jednego.',
        'У Теодора в ящике лежит чертёж идеальной сушилки для носков в масштабе один к одному.',
        'Teodor has a full-size design for the perfect sock dryer in his drawer.',
      ],
    ],
    [
      ['*projekt* ustawy', 'законопроект', 'a draft bill'],
      ['kierownik *projektu*', 'руководитель проекта', 'a project manager'],
    ]
  ),
  noga: page(
    [
      'To, na czym chodzisz. Stoły i krzesła też je mają.',
      'То, на чём ходят: и вся нога, и стопа. У стульев это ножки.',
      'What you walk on: the leg and often the foot too. Chairs have them as well.',
    ],
    [
      ['boli mnie *noga*', 'у меня болит нога', 'my leg hurts'],
      ['złamać *nogę*', 'сломать ногу', 'to break a leg'],
      ['stać na jednej *nodze*', 'стоять на одной ноге', 'to stand on one leg'],
      ['ledwo stoję na *nogach*', 'еле стою на ногах', 'I can barely stand'],
      ['nie czuję już *nóg*', 'ног под собой не чую', 'my legs are killing me'],
    ],
    [
      [
        'Wytrzyj *nogi*, podłoga jest dopiero co umyta.',
        'Вытри ноги, пол только что помыт.',
        'Wipe your feet, the floor has just been washed.',
      ],
      [
        'Kot śpi mi na *nogach*, więc obiad musi poczekać.',
        'Кот спит у меня на ногах, так что обед подождёт.',
        'The cat is asleep on my legs, so dinner will have to wait.',
      ],
      [
        'Bociana przed premierą wstała lewą *nogą* i nawet czajnik woli milczeć.',
        'Бочана перед премьерой встала не с той ноги, и даже чайник предпочитает молчать.',
        'Bociana got out of bed on the wrong side before the premiere, and even the kettle is keeping quiet.',
      ],
    ],
    [
      ['wstać lewą *nogą*', 'встать не с той ноги', 'to get out of bed on the wrong side'],
      ['do góry *nogami*', 'вверх ногами', 'upside down'],
    ],
    [
      '«Встать не с той ноги» – wstać lewą nogą. А у стопы есть своё слово stopa, но в быту чаще говорят noga.',
      'To get out of bed on the wrong side is wstać lewą nogą, “with the left leg”.',
    ]
  ),
  trafić: page(
    [
      'Uderzyć w cel albo znaleźć drogę w jakieś miejsce.',
      'Угодить в цель или найти дорогу куда-то.',
      'To hit what you aim at, or to find your way somewhere.',
    ],
    [
      ['jak do was *trafić*?', 'как к вам добраться?', 'how do I find you?'],
      ['*trafiłaś* w sedno', 'прямо в точку', 'you’ve hit the nail on the head'],
      ['*trafił* do szpitala', 'он попал в больницу', 'he ended up in hospital'],
      [
        'paczka *trafiła* do sąsiada',
        'посылка попала к соседу',
        'the parcel ended up at the neighbour’s',
      ],
      ['rzadko *trafiam* do kosza', 'я редко попадаю в корзину', 'I rarely get it into the basket'],
    ],
    [
      [
        'Bez problemu *trafisz*: to ten żółty dom za apteką.',
        'Легко найдёшь: это жёлтый дом за аптекой.',
        'You’ll find it easily: it’s the yellow house behind the chemist’s.',
      ],
      [
        'Zdjęcia z wesela *trafiły* do rodzinnej grupy, zanim ktokolwiek zdążył zaprotestować.',
        'Свадебные фото попали в семейный чат раньше, чем кто-то успел возразить.',
        'The wedding photos landed in the family group chat before anybody could object.',
      ],
      [
        'Dzejson rzucał papierkiem do kosza i *trafił* klientkę prosto w kok.',
        'Джейсон бросал бумажку в корзину и попал клиентке прямо в пучок.',
        'Dzejson threw a scrap of paper at the bin and hit a client right in the bun.',
      ],
    ],
    [
      ['*trafić* w dziesiątkę', 'попасть в десятку', 'to hit the bullseye'],
      ['na chybił *trafił*', 'наугад', 'at random'],
    ],
    [
      '«Попасть в цель» – trafić w cel, «попасть куда-то» – trafić do. А «мне попалась хорошая книга» – trafiłem na dobrą książkę.',
      'Trafić w is to hit, trafić do to end up in, trafić na to come across.',
    ]
  ),
  muzyka: page(
    [
      'Dźwięki ułożone tak, że chce się słuchać albo tańczyć.',
      'Звуки, сложенные так, что хочется слушать или танцевать.',
      'Sounds arranged so that you want to listen or dance.',
    ],
    [
      ['słuchać *muzyki*', 'слушать музыку', 'to listen to music'],
      ['włączyć *muzykę*', 'включить музыку', 'to put on some music'],
      ['tańczyć przy *muzyce*', 'танцевать под музыку', 'to dance to music'],
      ['interesować się *muzyką*', 'увлекаться музыкой', 'to be into music'],
      ['*muzyka* na żywo', 'живая музыка', 'live music'],
    ],
    [
      [
        'W piątki w naszej kawiarni jest *muzyka* na żywo.',
        'По пятницам в нашем кафе играет живая музыка.',
        'There’s live music in our café on Fridays.',
      ],
      [
        'Czy możesz trochę ściszyć *muzykę*? Próbuję rozmawiać przez telefon.',
        'Можешь сделать музыку потише? Я пытаюсь говорить по телефону.',
        'Could you turn the music down a bit? I’m trying to talk on the phone.',
      ],
      [
        'Karolina puszcza w radiu spokojną *muzykę*, żeby słuchacze w korkach nie trąbili.',
        'Каролина ставит на радио спокойную музыку, чтобы слушатели в пробках не сигналили.',
        'Karolina plays calm music on the radio so that listeners stuck in traffic won’t honk.',
      ],
    ],
    [
      ['*muzyka* poważna', 'классическая музыка', 'classical music'],
      ['*muzyka* filmowa', 'музыка из фильмов', 'film music'],
    ],
    [
      'Ударение на первом слоге: MU-zy-ka. Под музыку – przy muzyce или do muzyki.',
      'Stress the first syllable: MU-zy-ka. To music is przy muzyce or do muzyki.',
    ]
  ),
  pić: page(
    [
      'Brać do ust coś płynnego i połykać: wodę, sok, herbatę.',
      'Глотать что-то жидкое: воду, сок, чай.',
      'To swallow something liquid: water, juice, tea.',
    ],
    [
      ['chce mi się *pić*', 'мне хочется пить', 'I’m thirsty'],
      ['*wypij* herbatę, póki ciepła', 'выпей чай, пока тёплый', 'drink your tea while it’s warm'],
      ['rano *piję* kawę', 'утром я пью кофе', 'I drink coffee in the morning'],
      ['co *pijecie*?', 'что вы пьёте?', 'what are you drinking?'],
      ['*wypił* sok do dna', 'он выпил сок до дна', 'he drank the juice to the last drop'],
    ],
    [
      [
        '*Wypiję* tylko kawę i możemy wychodzić.',
        'Только выпью кофе, и можем выходить.',
        'I’ll just drink my coffee and then we can go.',
      ],
      [
        'Dziecko *pije* przez słomkę i robi w szklance małą burzę.',
        'Ребёнок пьёт через соломинку и устраивает в стакане маленькую бурю.',
        'The child is drinking through a straw and making a little storm in the glass.',
      ],
      [
        'Teodor *pije* wodę co godzinę, bo tak ustawił sobie przypomnienie.',
        'Теодор пьёт воду каждый час, потому что так настроил напоминание.',
        'Teodor drinks water every hour because that’s how he set his reminder.',
      ],
    ],
    [
      ['*pić* za zdrowie', 'пить за здоровье', 'to drink to somebody’s health'],
      ['*wypić* duszkiem', 'выпить залпом', 'to down in one go'],
    ],
    [
      '«Хочу пить» – chce mi się pić. «Выпить кофе» – napić się kawy (родительный) или wypić kawę (всю).',
      'I’m thirsty is chce mi się pić. Napić się takes the genitive: napić się wody.',
    ]
  ),
  spędzić: page(
    [
      'Być gdzieś albo coś robić przez jakiś czas. O czasie, nie o pieniądzach.',
      'Пробыть где-то или чем-то заниматься какое-то время. Только про время, не про деньги.',
      'To pass a stretch of time somewhere or doing something. Of time, never of money.',
    ],
    [
      ['jak *spędzisz* weekend?', 'как проведёшь выходные?', 'how will you spend the weekend?'],
      [
        '*spędzam* święta u rodziców',
        'праздники я провожу у родителей',
        'I spend the holidays at my parents’',
      ],
      ['miło *spędziliśmy* wieczór', 'мы приятно провели вечер', 'we had a nice evening'],
      [
        '*spędzaj* więcej czasu na powietrzu',
        'проводи больше времени на воздухе',
        'spend more time outdoors',
      ],
      [
        'wolę *spędzić* dzień w domu',
        'лучше проведу день дома',
        'I’d rather spend the day at home',
      ],
    ],
    [
      [
        'Gdzie zamierzacie *spędzić* tegoroczne wakacje?',
        'Где собираетесь провести отпуск в этом году?',
        'Where are you going to spend your holidays this year?',
      ],
      [
        'W kolejce do lekarza *spędziła* pół dnia i przeczytała wszystkie plakaty o grypie.',
        'В очереди к врачу она провела полдня и прочитала все плакаты про грипп.',
        'She spent half the day queuing for the doctor and read every poster about flu.',
      ],
      [
        'Kot *spędza* noce na klawiaturze, a rano mam w pliku trzy strony jednej litery.',
        'Кот проводит ночи на клавиатуре, и утром у меня в файле три страницы одной и той же буквы.',
        'The cat spends the nights on my keyboard, and in the morning my file has three pages of a single letter.',
      ],
    ],
    [
      ['*spędzać* wolny czas', 'проводить свободное время', 'to spend your free time'],
      ['*spędzić* noc w pociągu', 'провести ночь в поезде', 'to spend the night on a train'],
    ],
    [
      '«Тратить деньги» – wydawać pieniądze. Spędzać только о времени: spędzać czas.',
      'Money is wydawać; spędzać is only for time.',
    ]
  ),
  kościół: page(
    [
      'Budynek, w którym chrześcijanie się modlą. Także cała wspólnota wierzących.',
      'Здание, где христиане молятся. Так называют и всю общину верующих.',
      'A building where Christians pray. Also the whole community of believers.',
    ],
    [
      ['stary *kościół*', 'старая церковь', 'an old church'],
      ['wieża *kościoła*', 'колокольня костёла', 'the church tower'],
      ['ślub w *kościele*', 'венчание в церкви', 'a church wedding'],
      ['sklep za *kościołem*', 'магазин за костёлом', 'the shop behind the church'],
      ['zabytkowe *kościoły*', 'старинные храмы', 'historic churches'],
    ],
    [
      [
        'Przystanek jest naprzeciwko *kościoła*, po drugiej stronie ulicy.',
        'Остановка напротив костёла, на другой стороне улицы.',
        'The stop is opposite the church, across the street.',
      ],
      [
        'W tym *kościele* latem odbywają się koncerty organowe.',
        'В этом костёле летом проходят концерты органной музыки.',
        'Organ concerts are held in this church in summer.',
      ],
      [
        'Turyści robili zdjęcia *kościołów* i rynku, dopóki nie zaczęło padać.',
        'Туристы фотографировали церкви и площадь, пока не пошёл дождь.',
        'The tourists took pictures of the churches and the square until it started to rain.',
      ],
    ],
    [
      ['iść do *kościoła*', 'идти в церковь', 'to go to church'],
      ['*kościół* parafialny', 'приходская церковь', 'a parish church'],
    ],
    [
      'Ó чередуется: kościół, но kościoła, w kościele. Католический и протестантский храм – kościół, православный – cerkiew.',
      'The vowel changes: kościół, but kościoła, w kościele. An Orthodox church is a cerkiew.',
    ]
  ),
  wykorzystać: page(
    [
      'Zrobić z czegoś pożytek: z czasu, z okazji, z resztek.',
      'Пустить что-то в дело с пользой: время, случай, остатки.',
      'To put something to good use: time, a chance, leftovers.',
    ],
    [
      ['*wykorzystać* okazję', 'воспользоваться случаем', 'to take the opportunity'],
      ['*wykorzystam* resztki', 'пущу остатки в дело', 'I’ll use up the leftovers'],
      ['*wykorzystaj* ten czas', 'используй это время с толком', 'make the most of this time'],
      ['*wykorzystuje* każdą chwilę', 'он использует каждую минуту', 'he uses every spare moment'],
      [
        '*wykorzystali* cały budżet',
        'они израсходовали весь бюджет',
        'they used up the whole budget',
      ],
    ],
    [
      [
        'Z czerstwego chleba można zrobić grzanki i w ten sposób go *wykorzystać*.',
        'Из чёрствого хлеба можно сделать гренки и так пустить его в дело.',
        'You can make croutons out of stale bread and so put it to use.',
      ],
      [
        '*Wykorzystaliśmy* przerwę w deszczu i pobiegliśmy po lody.',
        'Мы воспользовались перерывом в дожде и побежали за мороженым.',
        'We took advantage of a break in the rain and ran for ice cream.',
      ],
      [
        'Dzejson *wykorzystuje* każde lustro w mieście, żeby sprawdzić grzywkę.',
        'Джейсон использует каждое зеркало в городе, чтобы проверить чёлку.',
        'Dzejson makes use of every mirror in town to check his fringe.',
      ],
    ],
    [
      ['*wykorzystać* urlop', 'отгулять отпуск', 'to use up your leave'],
      ['*wykorzystać* szansę', 'использовать шанс', 'to seize a chance'],
    ],
    [
      '«Воспользоваться чем-то» – wykorzystać и винительный: wykorzystać okazję. А wykorzystać kogoś – использовать человека в своих целях.',
      'It takes a plain accusative: wykorzystać okazję. Wykorzystać kogoś means to take advantage of a person.',
    ]
  ),
  nazwisko: page(
    [
      'Nazwa rodziny, która stoi po imieniu.',
      'Родовое имя, которое идёт после обычного имени.',
      'The family name that comes after your first name.',
    ],
    [
      ['jak pana *nazwisko*?', 'как ваша фамилия?', 'what’s your surname?'],
      ['nie pamiętam *nazwiska*', 'не помню фамилию', 'I can’t remember the surname'],
      [
        'rezerwacja na *nazwisko* Nowak',
        'бронь на фамилию Новак',
        'a booking under the name Nowak',
      ],
      ['gubię się w *nazwiskach*', 'путаюсь в фамилиях', 'I get surnames mixed up'],
      ['lista *nazwisk*', 'список фамилий', 'a list of surnames'],
    ],
    [
      [
        'Na kopercie napisz imię, *nazwisko* i pełny adres.',
        'На конверте напиши имя, фамилию и полный адрес.',
        'Write the first name, surname and full address on the envelope.',
      ],
      [
        'Po ślubie zostałam przy swoim *nazwisku*, bo nie chce mi się wymieniać dokumentów.',
        'После свадьбы я оставила свою фамилию: не хочется менять документы.',
        'I kept my own surname after the wedding, because I can’t be bothered to change my documents.',
      ],
      [
        'Profesor zwraca się do wszystkich po *nazwisku*, tylko niekoniecznie po właściwym.',
        'Профессор обращается ко всем по фамилии, правда не обязательно по правильной.',
        'The professor addresses everybody by surname, though not necessarily by the right one.',
      ],
    ],
    [
      ['imię i *nazwisko*', 'имя и фамилия', 'full name'],
      ['*nazwisko* panieńskie', 'девичья фамилия', 'a maiden name'],
    ],
    [
      'Nazwisko – это фамилия, а не «название»: название по-польски nazwa.',
      'Nazwisko is a surname; the name of a thing is nazwa.',
    ]
  ),
  mimo: page(
    [
      'Coś przeszkadza, a i tak to się dzieje. Po nim stoi dopełniacz.',
      'Что-то мешает, а всё равно происходит. После него родительный падеж.',
      'Something is in the way and it happens anyway. It takes the genitive.',
    ],
    [
      ['*mimo* mrozu', 'несмотря на мороз', 'despite the frost'],
      ['*mimo* to przyszedł', 'тем не менее он пришёл', 'he came nevertheless'],
      ['*mimo* że było późno', 'несмотря на то что было поздно', 'even though it was late'],
      ['*mimo* woli się uśmiechnęła', 'она невольно улыбнулась', 'she smiled despite herself'],
    ],
    [
      [
        '*Mimo* wielu prób nie udało mi się otworzyć tego słoika.',
        'Несмотря на множество попыток, мне не удалось открыть эту банку.',
        'Despite many attempts I couldn’t get the jar open.',
      ],
      [
        'Sklep działa *mimo* remontu, proszę wejść bocznymi drzwiami.',
        'Магазин работает, несмотря на ремонт: войдите через боковую дверь.',
        'The shop is open despite the building work, please use the side door.',
      ],
      [
        'Szarlotka upiekła ciasto *mimo* diety i nazwała je sałatką.',
        'Шарлотка испекла пирог вопреки диете и назвала его салатом.',
        'Szarlotka baked a cake despite her diet and called it a salad.',
      ],
    ],
    [
      ['*mimo* wszystko', 'несмотря ни на что', 'in spite of everything'],
      ['*mimo* to', 'тем не менее', 'even so'],
    ],
    [
      'Без «на»: mimo deszczu, просто родительный. «Несмотря на то что» – mimo że.',
      'There is no “na”: mimo deszczu, plain genitive. “Even though” is mimo że.',
    ]
  ),
  ochrona: page(
    [
      'To, co pilnuje, żeby nic złego się nie stało. Także ludzie, którzy to robią.',
      'То, что не даёт случиться плохому. Так называют и охранников.',
      'Whatever keeps harm away. Also the people who guard a place.',
    ],
    [
      ['*ochrona* środowiska', 'охрана окружающей среды', 'environmental protection'],
      ['pracownik *ochrony*', 'сотрудник охраны', 'a security guard'],
      ['zadzwonić po *ochronę*', 'позвать охрану', 'to call security'],
      ['być pod *ochroną*', 'быть под охраной', 'to be protected'],
      ['ustawa o *ochronie* danych', 'закон о защите данных', 'a data protection act'],
    ],
    [
      [
        'Ten gatunek ptaków jest w Polsce pod *ochroną*.',
        'Этот вид птиц в Польше охраняется.',
        'This species of bird is protected in Poland.',
      ],
      [
        'Przy wejściu na koncert *ochrona* sprawdza bilety i torby.',
        'На входе на концерт охрана проверяет билеты и сумки.',
        'At the concert entrance security checks tickets and bags.',
      ],
      [
        'Nasz pies uważa się za *ochronę* całego bloku i głośno wita każdego listonosza.',
        'Наш пёс считает себя охраной всего дома и громко встречает каждого почтальона.',
        'Our dog considers himself security for the whole block and greets every postman loudly.',
      ],
    ],
    [
      ['*ochrona* zdrowia', 'здравоохранение', 'health care'],
      ['*ochrona* przed zimnem', 'защита от холода', 'protection against the cold'],
    ],
    [
      '«Защита от» – ochrona przed и творительный: ochrona przed wiatrem.',
      'Protection from is ochrona przed with the instrumental: ochrona przed wiatrem.',
    ]
  ),
  budynek: page(
    [
      'Dom albo inna duża rzecz ze ścianami i dachem, w której się mieszka lub pracuje.',
      'Любая постройка со стенами и крышей, где живут или работают.',
      'Any structure with walls and a roof where people live or work.',
    ],
    [
      ['wejście do *budynku*', 'вход в здание', 'the entrance to the building'],
      ['stary *budynek* szkoły', 'старое здание школы', 'the old school building'],
      ['za *budynkiem*', 'за зданием', 'behind the building'],
      ['między *budynkami*', 'между домами', 'between the buildings'],
      ['remont *budynków*', 'ремонт зданий', 'renovation of buildings'],
    ],
    [
      [
        'W całym *budynku* obowiązuje zakaz palenia.',
        'Во всём здании запрещено курить.',
        'Smoking is banned throughout the building.',
      ],
      [
        'Urząd przeniósł się do *budynku* obok dworca, pokój numer dwanaście.',
        'Управление переехало в здание у вокзала, кабинет двенадцать.',
        'The office has moved to the building next to the station, room twelve.',
      ],
      [
        'Teodor policzył okna w *budynku* naprzeciwko i jednego mu brakuje.',
        'Теодор посчитал окна в доме напротив, и одного не хватает.',
        'Teodor has counted the windows in the building opposite and one is missing.',
      ],
    ],
    [
      ['*budynek* mieszkalny', 'жилой дом', 'a block of flats'],
      ['*budynek* użyteczności publicznej', 'общественное здание', 'a public building'],
    ]
  ),
  szczęśliwy: page(
    [
      'Taki, któremu jest bardzo dobrze albo któremu się udaje.',
      'Тот, кому очень хорошо или кому везёт.',
      'Feeling very good, or having good luck.',
    ],
    [
      ['*szczęśliwy* człowiek', 'счастливый человек', 'a happy person'],
      ['*szczęśliwej* podróży!', 'счастливого пути!', 'have a good journey!'],
      ['*szczęśliwego* Nowego Roku', 'с Новым годом', 'happy New Year'],
      ['to mój *szczęśliwy* numer', 'это моё счастливое число', 'that’s my lucky number'],
      ['czuję się *szczęśliwszy*', 'я чувствую себя счастливее', 'I feel happier'],
    ],
    [
      [
        'Jestem *szczęśliwy*, że wszystko dobrze się skończyło.',
        'Я счастлив, что всё хорошо закончилось.',
        'I’m so happy that it all ended well.',
      ],
      [
        'Babcia jest *szczęśliwa*, kiedy ma krzyżówkę, herbatę i trochę ciszy.',
        'Бабушка счастлива, когда у неё есть кроссворд, чай и немного тишины.',
        'Grandma is happy when she has a crossword, a cup of tea and a bit of quiet.',
      ],
      [
        'Pan Rudek był naprawdę *szczęśliwy*: sąsiedzi wyjechali na cały tydzień.',
        'Рудек был по-настоящему счастлив: соседи уехали на целую неделю.',
        'Rudek was truly happy: the neighbours had gone away for a whole week.',
      ],
    ],
    [
      ['*szczęśliwy* traf', 'счастливый случай', 'a lucky chance'],
      ['*szczęśliwe* zakończenie', 'счастливый конец', 'a happy ending'],
    ]
  ),
  moc: page(
    [
      'Jak dużo coś może zrobić: silnik, żarówka, czyjeś słowo.',
      'Сколько что-то способно сделать: мотор, лампочка, чьё-то слово.',
      'How much something can do: an engine, a bulb, somebody’s word.',
    ],
    [
      ['*moc* silnika', 'мощность двигателя', 'engine power'],
      ['żarówka o małej *mocy*', 'маломощная лампочка', 'a low-power bulb'],
      ['z całą *mocą* zaprzeczam', 'я решительно это отрицаю', 'I firmly deny it'],
      ['to nie w mojej *mocy*', 'это не в моей власти', 'it’s not in my power'],
      [
        'umowa ma *moc* prawną',
        'договор имеет юридическую силу',
        'the contract is legally binding',
      ],
    ],
    [
      [
        'Ten odkurzacz ma dużą *moc* i wciągnął już jedną skarpetkę.',
        'У этого пылесоса большая мощность, и один носок он уже засосал.',
        'This vacuum cleaner is very powerful and has already swallowed one sock.',
      ],
      [
        'Od stycznia umowa traci *moc* i trzeba podpisać nową.',
        'С января договор теряет силу, и нужно подписать новый.',
        'The contract stops being valid in January and a new one has to be signed.',
      ],
      [
        'Bociana śpiewa z taką *mocą*, że w sąsiedniej sali przestali się kłócić.',
        'Бочана поёт с такой силой, что в соседнем зале перестали спорить.',
        'Bociana sings with such power that they stopped arguing in the next room.',
      ],
    ],
    [
      ['na *mocy* ustawy', 'на основании закона', 'under the act'],
      ['*moc* wrażeń', 'море впечатлений', 'loads of excitement'],
    ],
    [
      'Moc życzeń – это «масса пожеланий», а не «сила». Женский род: ta moc.',
      'Moc życzeń means lots of good wishes. It is feminine: ta moc.',
    ]
  ),
  członek: page(
    [
      'Ktoś, kto należy do grupy: klubu, rodziny, zarządu.',
      'Тот, кто входит в группу: клуб, семью, правление.',
      'Somebody who belongs to a group: a club, a family, a board.',
    ],
    [
      ['nowy *członek* zespołu', 'новый участник команды', 'a new team member'],
      ['zostać *członkiem* klubu', 'вступить в клуб', 'to join the club'],
      ['*członkowie* rodziny', 'члены семьи', 'family members'],
      ['spotkanie *członków*', 'встреча участников', 'a members’ meeting'],
      ['list do *członka* zarządu', 'письмо члену правления', 'a letter to a board member'],
    ],
    [
      [
        'Czy jako *członek* rodziny mogę odebrać tę paczkę?',
        'Могу ли я получить эту посылку как член семьи?',
        'Can I collect this parcel as a member of the family?',
      ],
      [
        'Kot został uznany za pełnoprawnego *członka* rodziny i dostał własne krzesło.',
        'Кота признали полноправным членом семьи и выделили ему собственный стул.',
        'The cat has been declared a full member of the family and given its own chair.',
      ],
      [
        '*Członkowie* chóru spotykają się w każdy czwartek o osiemnastej.',
        'Участники хора встречаются каждый четверг в шесть вечера.',
        'Choir members meet every Thursday at six.',
      ],
    ],
    [
      ['*członek* zarządu', 'член правления', 'a board member'],
      ['*członek* honorowy', 'почётный член', 'an honorary member'],
    ],
    [
      '«Стать членом» – zostać członkiem (творительный). Во множественном: członkowie.',
      'To become a member is zostać członkiem (instrumental). The plural is członkowie.',
    ]
  ),
  potrzeba: page(
    [
      'To, czego ktoś musi mieć albo co musi zrobić. „Nie ma potrzeby” znaczy: nie trzeba.',
      'То, без чего не обойтись. «Nie ma potrzeby» – значит, не нужно.',
      'Something you have to have or do. Nie ma potrzeby means there is no need.',
    ],
    [
      ['nie ma *potrzeby*', 'нет необходимости', 'there’s no need'],
      ['w razie *potrzeby*', 'в случае необходимости', 'if need be'],
      ['mówić o swoich *potrzebach*', 'говорить о своих потребностях', 'to talk about your needs'],
      ['pilna *potrzeba*', 'насущная необходимость', 'an urgent need'],
      ['lista *potrzeb*', 'список нужд', 'a list of needs'],
    ],
    [
      [
        'W razie *potrzeby* proszę dzwonić pod ten numer o każdej porze.',
        'В случае необходимости звоните по этому номеру в любое время.',
        'If you need to, call this number at any time.',
      ],
      [
        'Nie ma *potrzeby* przychodzić osobiście, wniosek można złożyć przez internet.',
        'Приходить лично не нужно, заявление можно подать через интернет.',
        'There’s no need to come in person, the application can be made online.',
      ],
      [
        'Teodor kupuje dopiero wtedy, gdy *potrzeba* wytrzyma trzy dni na liście.',
        'Теодор покупает, только если потребность продержится в списке три дня.',
        'Teodor buys only once a need has survived three days on his list.',
      ],
    ],
    [
      ['zaspokajać *potrzeby*', 'удовлетворять потребности', 'to meet needs'],
      ['artykuły pierwszej *potrzeby*', 'товары первой необходимости', 'basic necessities'],
    ],
    [
      'Potrzeba – ещё и «нужно»: potrzeba nam czasu (родительный). Но «мне нужно позвонить» – muszę zadzwonić.',
      'Potrzeba also works as “is needed” with the genitive: potrzeba nam czasu.',
    ]
  ),
  parę: page(
    [
      'Niedużo, mniej więcej dwa do pięciu. Po nim stoi dopełniacz liczby mnogiej.',
      'Немного, примерно от двух до пяти. Дальше родительный множественного.',
      'Not many, roughly two to five. Followed by the genitive plural.',
    ],
    [
      ['*parę* złotych', 'несколько злотых', 'a few zlotys'],
      ['za *parę* dni', 'через пару дней', 'in a few days'],
      ['*paru* znajomych przyszło', 'пришло несколько знакомых', 'a few friends came'],
      ['po *paru* minutach', 'через несколько минут', 'after a few minutes'],
      ['z *paroma* wyjątkami', 'за немногими исключениями', 'with a few exceptions'],
    ],
    [
      [
        'Mam do ciebie *parę* pytań w sprawie czynszu.',
        'У меня к тебе пара вопросов насчёт квартплаты.',
        'I have a couple of questions for you about the rent.',
      ],
      [
        'W *paru* sklepach pytałem o drożdże i wszędzie były wczoraj.',
        'Я спрашивал дрожжи в нескольких магазинах, и везде они были вчера.',
        'I asked for yeast in a few shops, and they’d all had it yesterday.',
      ],
      [
        'Karolina od *paru* tygodni zaczyna audycję tym samym żartem.',
        'Каролина уже несколько недель начинает передачу одной и той же шуткой.',
        'For a few weeks now Karolina has been opening her show with the same joke.',
      ],
    ],
    [
      ['*parę* razy', 'пару раз', 'a couple of times'],
      ['*parę* groszy', 'немного денег', 'a bit of money'],
    ],
    [
      'Глагол в единственном: parę osób przyszło. А «пара ботинок» – para butów.',
      'The verb is singular: parę osób przyszło. A pair of shoes is para butów.',
    ]
  ),
  sklep: page(
    [
      'Miejsce, gdzie się kupuje jedzenie, ubrania i inne rzeczy.',
      'Место, где покупают еду, одежду и прочие вещи.',
      'A place where you buy food, clothes and other things.',
    ],
    [
      ['iść do *sklepu*', 'идти в магазин', 'to go to the shop'],
      ['pracować w *sklepie*', 'работать в магазине', 'to work in a shop'],
      ['przed *sklepem*', 'перед магазином', 'in front of the shop'],
      ['otwierają nowe *sklepy*', 'открывают новые магазины', 'they’re opening new shops'],
      ['ceny w *sklepach*', 'цены в магазинах', 'prices in shops'],
    ],
    [
      [
        'Czy w tym *sklepie* można płacić BLIK-iem?',
        'В этом магазине можно платить через BLIK?',
        'Can you pay with BLIK in this shop?',
      ],
      [
        'Zamówiłam kurtkę w *sklepie* internetowym i przyszła o dwa rozmiary za duża.',
        'Я заказала куртку в интернет-магазине, и она пришла на два размера больше.',
        'I ordered a jacket from an online shop and it arrived two sizes too big.',
      ],
      [
        'Pan Rudek kupuje zawsze w tym samym *sklepie*, bo tam nikt go o nic nie pyta.',
        'Рудек всегда ходит в один и тот же магазин: там его ни о чём не спрашивают.',
        'Rudek always uses the same shop because nobody there asks him anything.',
      ],
    ],
    [
      ['*sklep* spożywczy', 'продуктовый магазин', 'a grocery shop'],
      ['*sklep* internetowy', 'интернет-магазин', 'an online shop'],
    ],
    [
      'Sklep – это магазин, а не «склеп»! А magazyn по-польски – склад или журнал.',
      'Sklep is a shop; magazyn is a warehouse or a magazine.',
    ]
  ),
  zdobyć: page(
    [
      'Dostać coś, o co trzeba się postarać: medal, bilety, pracę, szczyt.',
      'Получить то, ради чего пришлось постараться: медаль, билеты, вершину.',
      'To get something that takes effort: a medal, tickets, a summit.',
    ],
    [
      ['*zdobyć* szczyt', 'покорить вершину', 'to reach a summit'],
      ['*zdobył* pierwsze miejsce', 'он занял первое место', 'he took first place'],
      ['*zdobędę* te bilety', 'я добуду эти билеты', 'I’ll get hold of those tickets'],
      ['*zdobywamy* doświadczenie', 'мы набираемся опыта', 'we’re gaining experience'],
      ['film *zdobywa* nagrody', 'фильм получает награды', 'the film is winning awards'],
    ],
    [
      [
        'Gdzie można *zdobyć* taki formularz, jeśli nie ma go na stronie?',
        'Где достать такой бланк, если на сайте его нет?',
        'Where can you get a form like that if it isn’t on the website?',
      ],
      [
        'Na praktykach *zdobyłam* doświadczenie i umiem już obsługiwać drukarkę.',
        'На практике я набралась опыта и уже умею обращаться с принтером.',
        'I gained experience on my placement and can now operate the printer.',
      ],
      [
        'Profesor *zdobył* kiedyś szczyt, ale nie pamięta który.',
        'Профессор когда-то покорил вершину, только не помнит какую.',
        'The professor once conquered a summit, though he can’t remember which.',
      ],
    ],
    [
      ['*zdobyć* zaufanie', 'завоевать доверие', 'to win somebody’s trust'],
      ['*zdobyć* bramkę', 'забить гол', 'to score a goal'],
    ],
    [
      'Диплом – zdobyć или uzyskać, а «получить письмо» – dostać, не zdobyć.',
      'For a letter use dostać; zdobyć implies effort.',
    ]
  ),
  oto: page(
    [
      'Mówi się tak, gdy się coś pokazuje albo przedstawia, trochę uroczyście.',
      'Так говорят, когда что-то показывают или представляют, чуть торжественно.',
      'Used when showing or presenting something, with a touch of ceremony.',
    ],
    [
      ['*oto* mój dom', 'вот мой дом', 'this is my house'],
      ['*oto* klucze', 'вот ключи', 'here are the keys'],
      ['*oto* dlaczego', 'вот почему', 'that is why'],
      ['i *oto* jestem', 'и вот я здесь', 'and here I am'],
      ['*oto* wyniki konkursu', 'вот результаты конкурса', 'here are the results of the contest'],
    ],
    [
      [
        '*Oto* lista rzeczy, które trzeba załatwić przed wyjazdem.',
        'Вот список того, что нужно сделать перед отъездом.',
        'Here is the list of things to sort out before we leave.',
      ],
      [
        '*Oto* przed państwem tort, którego Szarlotka broniła przed nami od rana.',
        'Перед вами торт, который Шарлотка с утра обороняла от нас.',
        'Behold the cake that Szarlotka has been defending from us since morning.',
      ],
      [
        '*Oto* cały profesor: szuka czapki, a ma ją na głowie.',
        'Вот вам весь профессор: ищет шапку, а она у него на голове.',
        'That’s the professor all over: looking for a cap that is on his head.',
      ],
    ],
    [
      ['*oto* i on', 'а вот и он', 'and here he is'],
      ['*oto* przykład', 'вот пример', 'here is an example'],
    ],
    [
      'Не путай с o to: oto klucze – «вот ключи», а o to chodzi – «в том-то и дело».',
      'Don’t mix it up with the two words o to: oto klucze, “here are the keys”, but o to chodzi, “that’s the point”.',
    ]
  ),
  król: page(
    [
      'Mężczyzna, który rządzi krajem i zwykle nosi koronę.',
      'Мужчина, который правит страной и обычно носит корону.',
      'A man who rules a country and usually wears a crown.',
    ],
    [
      ['polski *król*', 'польский король', 'a Polish king'],
      ['pałac *króla*', 'дворец короля', 'the king’s palace'],
      ['list do *króla*', 'письмо королю', 'a letter to the king'],
      [
        'pomnik z *królem* na koniu',
        'памятник с королём на коне',
        'a statue of a king on horseback',
      ],
      ['poczet *królów*', 'галерея королей', 'a gallery of kings'],
    ],
    [
      [
        'Na lekcji historii mówiliśmy o *królach* z dynastii Jagiellonów.',
        'На уроке истории мы говорили о королях из династии Ягеллонов.',
        'In history class we talked about the kings of the Jagiellonian dynasty.',
      ],
      [
        'Ten zamek zbudował *król*, który bardzo lubił wysokie wieże.',
        'Этот замок построил король, очень любивший высокие башни.',
        'This castle was built by a king who was very fond of tall towers.',
      ],
      [
        'Przy grillu Teodor czuje się *królem* i nikomu nie oddaje szczypiec.',
        'У гриля Теодор чувствует себя королём и никому не отдаёт щипцы.',
        'At the barbecue Teodor feels like a king and won’t hand the tongs to anyone.',
      ],
    ],
    [
      ['*król* i królowa', 'король и королева', 'the king and queen'],
      ['*król* strzelców', 'лучший бомбардир', 'the top scorer'],
    ],
    [
      'Ó не меняется: król, króla, królowie. Trzech Króli – праздник 6 января, в Польше выходной.',
      'The ó stays: król, króla, królowie. Trzech Króli (Epiphany, 6 January) is a public holiday in Poland.',
    ]
  ),
  kolega: page(
    [
      'Ktoś, z kim się pracuje, uczy albo spędza czas. Mniej niż przyjaciel.',
      'Тот, с кем вместе работают, учатся или гуляют. Ближе знакомого, но ещё не друг.',
      'Somebody you work, study or hang out with. Less than a close friend.',
    ],
    [
      ['*kolega* z pracy', 'коллега по работе', 'a workmate'],
      ['urodziny *kolegi*', 'день рождения приятеля', 'a friend’s birthday'],
      ['idę z *kolegą* na mecz', 'иду с приятелем на матч', 'I’m going to the match with a friend'],
      ['moi *koledzy* ze szkoły', 'мои школьные товарищи', 'my friends from school'],
      ['pozdrów *kolegów*', 'передай привет ребятам', 'say hello to the lads'],
    ],
    [
      [
        '*Kolega* obiecał pomóc przy przeprowadzce, ale nagle rozbolały go plecy.',
        'Приятель обещал помочь с переездом, но у него вдруг разболелась спина.',
        'A friend promised to help with the move, but suddenly his back started to hurt.',
      ],
      [
        'Czy mogę przyjść na kolację z *kolegą*? Nie je mięsa.',
        'Можно я приду на ужин с приятелем? Он не ест мяса.',
        'May I bring a friend to dinner? He doesn’t eat meat.',
      ],
      [
        'Dzejson ma *kolegę*, który chodzi na siłownię tylko po to, żeby robić sobie zdjęcia.',
        'У Джейсона есть приятель, который ходит в зал только фотографироваться.',
        'Dzejson has a friend who goes to the gym just to take pictures.',
      ],
    ],
    [
      ['*kolega* po fachu', 'коллега по цеху', 'a fellow professional'],
      ['stary *kolega*', 'старый приятель', 'an old pal'],
    ],
    [
      'Мужское слово с женскими окончаниями: ten kolega, mój kolega, z kolegą. «Подруга с работы» – koleżanka.',
      'Masculine, but declines like a feminine noun: mój kolega, z kolegą. A female one is koleżanka.',
    ]
  ),
  zaprosić: page(
    [
      'Powiedzieć komuś, żeby przyszedł w gości albo poszedł z tobą.',
      'Позвать кого-то в гости или куда-то вместе.',
      'To ask somebody to visit you or to go somewhere with you.',
    ],
    [
      ['*zaproś* ją na kawę', 'пригласи её на кофе', 'invite her for a coffee'],
      ['*zapraszam* do stołu', 'прошу к столу', 'please come to the table'],
      [
        '*zaprosili* nas na ślub',
        'они пригласили нас на свадьбу',
        'they invited us to the wedding',
      ],
      ['kogo *zaprosisz*?', 'кого ты пригласишь?', 'who will you invite?'],
      ['rzadko *zapraszamy* gości', 'мы редко зовём гостей', 'we rarely have guests'],
    ],
    [
      [
        'Chcielibyśmy *zaprosić* państwa na spotkanie z autorką w naszej bibliotece.',
        'Хотим пригласить вас на встречу с писательницей в нашей библиотеке.',
        'We would like to invite you to meet the author at our library.',
      ],
      [
        '*Zapraszamy* do kas numer trzy i cztery.',
        'Просим пройти на кассы номер три и четыре.',
        'Please proceed to tills three and four.',
      ],
      [
        'Pan Rudek nie *zaprasza* nikogo, ale i tak ma zapas herbatników.',
        'Рудек никого не приглашает, но запас печенья всё равно держит.',
        'Rudek never invites anyone, but keeps a stock of biscuits all the same.',
      ],
    ],
    [
      ['*zaprosić* na obiad', 'пригласить на обед', 'to invite to lunch'],
      ['*zapraszać* do środka', 'приглашать войти', 'to ask somebody in'],
    ],
    [
      'Кого – винительный, куда – na или do: zaprosić kolegę na obiad, do domu.',
      'Invite somebody na an event or do a place: na obiad, do domu.',
    ]
  ),
  trudny: page(
    [
      'Taki, którego nie da się zrobić albo zrozumieć bez wysiłku.',
      'Такой, что без усилий не сделать и не понять.',
      'Something you can’t do or understand without effort.',
    ],
    [
      ['*trudne* pytanie', 'трудный вопрос', 'a hard question'],
      ['w *trudnej* sytuacji', 'в трудной ситуации', 'in a difficult situation'],
      ['unikać *trudnych* słów', 'избегать трудных слов', 'to avoid difficult words'],
      ['coraz *trudniejszy* szlak', 'всё более сложный маршрут', 'an ever harder trail'],
      [
        'czeka mnie *trudna* rozmowa',
        'мне предстоит трудный разговор',
        'I have a difficult conversation ahead of me',
      ],
    ],
    [
      [
        'Polska wymowa nie jest taka *trudna*, jeśli nie zaczniesz od chrząszcza ze Szczebrzeszyna.',
        'Польское произношение не такое уж трудное, если не начинать с жука из Щебжешина.',
        'Polish pronunciation isn’t so hard if you don’t start with the beetle of Szczebrzeszyn.',
      ],
      [
        'To był *trudny* tydzień, należy nam się pizza.',
        'Неделя выдалась тяжёлая, мы заслужили пиццу.',
        'It’s been a hard week, we deserve a pizza.',
      ],
      [
        'Dla Dzejsona naprawdę *trudne* jest tylko jedno ćwiczenie: pięć minut bez lustra.',
        'По-настоящему трудное упражнение для Джейсона только одно: пять минут без зеркала.',
        'Only one exercise is really hard for Dzejson: five minutes without a mirror.',
      ],
    ],
    [
      ['*trudny* do zrozumienia', 'трудный для понимания', 'hard to understand'],
      ['*trudne* dzieciństwo', 'трудное детство', 'a difficult childhood'],
    ],
    [
      '«Самый трудный» – одним словом: najtrudniejszy. А «мне трудно» – наречие: trudno mi.',
      '“The hardest” is one word, najtrudniejszy. For “it’s hard for me” use the adverb: trudno mi.',
    ]
  ),
  otrzymać: page(
    [
      'Dostać coś, co ktoś przysłał albo przyznał. Częściej w piśmie niż w rozmowie.',
      'То же, что dostać, но официально: чаще на письме, чем в разговоре.',
      'The formal version of dostać, more common in writing than in speech.',
    ],
    [
      ['*otrzymałem* pana list', 'я получил ваше письмо', 'I have received your letter'],
      ['*otrzyma* pan zwrot', 'вы получите возврат денег', 'you will get a refund'],
      ['*otrzymują* stypendium', 'они получают стипендию', 'they receive a grant'],
      ['*otrzymaliśmy* zgłoszenie', 'мы получили заявку', 'we have received your report'],
      ['aby *otrzymać* dowód', 'чтобы получить удостоверение', 'in order to get an ID card'],
    ],
    [
      [
        'Jeśli nie *otrzymasz* kodu w ciągu minuty, kliknij „wyślij ponownie”.',
        'Если не получишь код в течение минуты, нажми «отправить повторно».',
        'If you don’t get the code within a minute, click “send again”.',
      ],
      [
        'Teodor *otrzymał* nagrodę za porządek w szafie z dokumentami.',
        'Теодор получил награду за порядок в шкафу с документами.',
        'Teodor received an award for the order in his filing cabinet.',
      ],
      [
        'Każdy, kto przyjdzie w sobotę, *otrzyma* sadzonkę pomidora.',
        'Каждый, кто придёт в субботу, получит кустик рассады помидоров.',
        'Everyone who comes on Saturday will get a tomato seedling.',
      ],
    ],
    [
      ['*otrzymać* wiadomość', 'получить сообщение', 'to receive a message'],
      ['*otrzymać* zgodę', 'получить разрешение', 'to be granted permission'],
    ],
    [
      '«Получать зарплату» в быту – dostawać pensję; otrzymywać звучит как в документе.',
      'In everyday talk say dostać; otrzymać sounds like an official letter.',
    ]
  ),
  trzeci: page(
    [
      'Ten po drugim, a przed czwartym.',
      'Идёт после второго и перед четвёртым.',
      'The one after the second and before the fourth.',
    ],
    [
      ['*trzeci* raz', 'третий раз', 'the third time'],
      ['na *trzecim* miejscu', 'на третьем месте', 'in third place'],
      ['jest *trzecia*', 'сейчас три часа', 'it’s three o’clock'],
      ['*trzeciego* maja', 'третьего мая', 'on the third of May'],
      ['po *trzeciej* kawie', 'после третьей чашки кофе', 'after the third coffee'],
    ],
    [
      [
        'Spotkajmy się o *trzeciej* przy fontannie na rynku.',
        'Встретимся в три у фонтана на площади.',
        'Let’s meet at three by the fountain on the square.',
      ],
      [
        'Bociana zajęła *trzecie* miejsce i mówi, że jury siedziało za daleko.',
        'Бочана заняла третье место и говорит, что жюри сидело слишком далеко.',
        'Bociana came third and says the jury was sitting too far away.',
      ],
      [
        'Dopiero za *trzecim* razem udało mi się zaparkować równolegle.',
        'Припарковаться параллельно мне удалось только с третьего раза.',
        'I only managed to parallel park at the third attempt.',
      ],
    ],
    [
      ['po *trzecie*', 'в-третьих', 'thirdly'],
      ['*trzecia* część', 'третья часть, треть', 'a third part'],
    ],
    [
      '«С третьего раза» – za trzecim razem. «В три часа» – o trzeciej, порядковое числительное.',
      'At three is o trzeciej, with an ordinal; at the third go is za trzecim razem.',
    ]
  ),
  akcja: page(
    [
      'Zorganizowane działanie w jakimś celu. W filmie: to, co się dzieje.',
      'Организованное дело ради какой-то цели. А в кино – то, что происходит на экране.',
      'An organised effort with a purpose. In a film: what happens.',
    ],
    [
      ['*akcja* ratunkowa', 'спасательная операция', 'a rescue operation'],
      ['*akcja* filmu', 'действие фильма', 'the plot of a film'],
      ['zorganizować *akcję*', 'организовать акцию', 'to organise a campaign'],
      ['wkroczyć do *akcji*', 'вступить в дело, вмешаться', 'to step in'],
      ['firma sprzedaje *akcje*', 'фирма продаёт акции', 'the company sells shares'],
    ],
    [
      [
        '*Akcja* powieści dzieje się w małym miasteczku nad morzem.',
        'Действие романа происходит в маленьком городке у моря.',
        'The novel is set in a small town by the sea.',
      ],
      [
        'Strażacy szybko zakończyli *akcję* i wrócili do remizy.',
        'Пожарные быстро завершили операцию и вернулись в часть.',
        'The firefighters finished the operation quickly and returned to the station.',
      ],
      [
        'Karolina ogłosiła w radiu *akcję* „oddaj książkę” i sama przyniosła siedem przetrzymanych.',
        'Каролина объявила на радио акцию «верни книгу» и сама принесла семь просроченных.',
        'Karolina announced a “return your book” drive on the radio and brought back seven overdue ones herself.',
      ],
    ],
    [
      ['film *akcji*', 'боевик', 'an action film'],
      ['*akcja* charytatywna', 'благотворительная акция', 'a charity drive'],
    ],
    [
      'Скидка в магазине – promocja. Akcja в этом смысле не годится.',
      'A special offer in a shop is promocja, not akcja.',
    ]
  ),
  przykro: page(
    [
      'Tak mówimy, gdy coś nas boli w środku albo komuś współczujemy.',
      'Так говорят, когда на душе неприятно или когда сочувствуют.',
      'Said when something hurts your feelings or when you sympathise.',
    ],
    [
      ['*przykro* mi', 'мне жаль', 'I’m sorry'],
      ['zrobiło mu się *przykro*', 'ему стало обидно', 'he felt hurt'],
      ['*przykro* nam z tego powodu', 'нам жаль, что так вышло', 'we’re sorry about that'],
      ['*przykro* tego słuchać', 'неприятно это слушать', 'it’s unpleasant to listen to'],
      ['aż *przykro* patrzeć', 'аж смотреть жалко', 'it’s painful to watch'],
    ],
    [
      [
        '*Przykro* mi, ale na ten termin nie ma już wolnych miejsc.',
        'К сожалению, на эту дату свободных мест уже нет.',
        'I’m sorry, but there are no places left for that date.',
      ],
      [
        'Zrobiło mi się *przykro*, że nie przyszliście na parapetówkę.',
        'Мне стало обидно, что вы не пришли на новоселье.',
        'I was hurt that you didn’t come to the housewarming.',
      ],
      [
        'Szarlotce było *przykro*, bo nikt nie zauważył nowej dekoracji na serniku.',
        'Шарлотке было обидно: никто не заметил новое украшение на чизкейке.',
        'Szarlotka was hurt that nobody noticed the new decoration on the cheesecake.',
      ],
    ],
    [
      ['*przykro* mi to słyszeć', 'мне жаль это слышать', 'I’m sorry to hear that'],
      ['komuś jest *przykro*', 'кому-то обидно', 'somebody feels hurt'],
    ],
    [
      '«Мне жаль» – przykro mi, а «извини» – przepraszam. Обидеть кого-то – zrobić komuś przykrość.',
      'Przykro mi shows sympathy; for bumping into somebody say przepraszam. To hurt somebody’s feelings is zrobić komuś przykrość.',
    ]
  ),
  sens: page(
    [
      'Po co coś robić albo co coś znaczy.',
      'Зачем что-то делать или что это значит.',
      'The point of doing something, or what it means.',
    ],
    [
      ['to ma *sens*', 'в этом есть смысл', 'that makes sense'],
      ['nie ma *sensu*', 'нет смысла', 'there’s no point'],
      ['w pewnym *sensie*', 'в каком-то смысле', 'in a sense'],
      ['mówić z *sensem*', 'говорить по делу', 'to talk sense'],
      ['szukać *sensu* życia', 'искать смысл жизни', 'to look for the meaning of life'],
    ],
    [
      [
        'Twój pomysł ma *sens*, spróbujmy w przyszłym tygodniu.',
        'В твоей идее есть смысл, давай попробуем на следующей неделе.',
        'Your idea makes sense, let’s try it next week.',
      ],
      [
        'Przeczytałem umowę dwa razy i nadal nie rozumiem *sensu* trzeciego punktu.',
        'Я дважды прочитал договор и всё равно не понимаю смысла третьего пункта.',
        'I’ve read the contract twice and still don’t understand the point of clause three.',
      ],
      [
        'Profesor uważa, że porządkowanie biurka nie ma *sensu*, bo i tak wróci bałagan.',
        'Профессор считает, что убирать стол нет смысла: бардак всё равно вернётся.',
        'The professor thinks tidying a desk is pointless, as the mess will come back anyway.',
      ],
    ],
    [
      ['bez *sensu*', 'бессмысленно', 'pointless'],
      ['w dosłownym *sensie*', 'в прямом смысле', 'in the literal sense'],
    ],
    [
      '«Смысла нет» – nie ma sensu, родительный. «Это имеет смысл» – to ma sens.',
      'There’s no point is nie ma sensu, with the genitive.',
    ]
  ),
  lecz: page(
    [
      'To samo co „ale”, tylko bardziej uroczyście, w książkach i pismach.',
      'То же, что ale, но книжнее: в литературе и официальных письмах.',
      'The same as ale, only more formal: in books and official letters.',
    ],
    [
      ['mały, *lecz* wygodny', 'маленький, но удобный', 'small but comfortable'],
      ['chciałam, *lecz* nie mogłam', 'хотела, но не могла', 'I wanted to but couldn’t'],
      ['nie dziś, *lecz* jutro', 'не сегодня, а завтра', 'not today but tomorrow'],
      ['przykro nam, *lecz* miejsc brak', 'к сожалению, мест нет', 'we’re sorry, but we are full'],
      ['*lecz* to nie wszystko', 'однако это ещё не всё', 'but that is not all'],
    ],
    [
      [
        'Film był długi, *lecz* nikt nie wyszedł przed końcem.',
        'Фильм был длинный, но никто не ушёл до конца.',
        'The film was long, yet nobody left before the end.',
      ],
      [
        'Nie chodzi o pieniądze, *lecz* o zasadę i o trzy złote.',
        'Дело не в деньгах, а в принципе и в трёх злотых.',
        'It isn’t about the money but about the principle, and three zlotys.',
      ],
      [
        'Teodor zaplanował wszystko, *lecz* nie przewidział, że w niedzielę sklepy będą zamknięte.',
        'Теодор всё распланировал, но не учёл, что в воскресенье магазины закрыты.',
        'Teodor had planned everything but hadn’t foreseen that the shops would be closed on Sunday.',
      ],
    ],
    [
      ['nie tylko…, *lecz* także', 'не только…, но и', 'not only… but also'],
      ['*lecz* mimo to', 'но несмотря на это', 'but in spite of that'],
    ],
    [
      'Lecz – книжное слово, в разговоре лучше ale. Внутри предложения перед lecz ставят запятую.',
      'It is bookish; in speech use ale. A comma goes before it in mid-sentence.',
    ]
  ),
  jedzenie: page(
    [
      'Wszystko, co można zjeść. Także samo to, że ktoś je.',
      'Всё, что можно съесть. А ещё сам процесс еды.',
      'Anything you can eat. Also the act of eating.',
    ],
    [
      ['smaczne *jedzenie*', 'вкусная еда', 'tasty food'],
      ['resztki *jedzenia*', 'остатки еды', 'leftover food'],
      ['nie baw się *jedzeniem*', 'не играй с едой', 'don’t play with your food'],
      ['rozmawiać przy *jedzeniu*', 'разговаривать за едой', 'to talk while eating'],
    ],
    [
      [
        'Zamówmy *jedzenie* do domu, nikomu nie chce się gotować.',
        'Давайте закажем еду на дом, никому не хочется готовить.',
        'Let’s order food in, nobody feels like cooking.',
      ],
      [
        'Nie marnujmy *jedzenia*, z wczorajszej zupy zrobię sos.',
        'Давайте не выбрасывать еду: из вчерашнего супа я сделаю соус.',
        'Let’s not waste food, I’ll make a sauce out of yesterday’s soup.',
      ],
      [
        'Pies patrzy na moje *jedzenie* tak, jakby nie jadł od urodzenia.',
        'Пёс смотрит на мою еду так, будто не ел с рождения.',
        'The dog looks at my food as if it had not eaten since birth.',
      ],
    ],
    [
      ['coś do *jedzenia*', 'что-нибудь поесть', 'something to eat'],
      ['*jedzenie* na wynos', 'еда навынос', 'takeaway food'],
    ]
  ),
  robota: page(
    [
      'Potocznie o pracy: tym, co trzeba zrobić, albo miejscu, gdzie się zarabia.',
      'Разговорное слово для работы: дела, которые надо сделать, или место службы.',
      'An informal word for work: things to do, or the place where you earn.',
    ],
    [
      ['brać się do *roboty*', 'браться за дело', 'to get down to work'],
      ['świetna *robota*!', 'отличная работа!', 'great job!'],
      ['mam pilną *robotę*', 'у меня срочное дело', 'I’ve got an urgent job to do'],
      ['po *robocie*', 'после работы', 'after work'],
      ['uwaga, *roboty* drogowe', 'внимание, дорожные работы', 'caution, road works'],
    ],
    [
      [
        'Fachowiec obejrzał ścianę i powiedział, że to nie jego *robota*.',
        'Мастер осмотрел стену и сказал, что это не по его части.',
        'The handyman looked at the wall and said it wasn’t his job.',
      ],
      [
        'Po *robocie* idziemy na pizzę, kto się pisze?',
        'После работы идём на пиццу, кто с нами?',
        'We’re going for pizza after work, who’s in?',
      ],
      [
        'Dzejson mówi, że przy tej grzywce ma *roboty* na całe popołudnie.',
        'Джейсон говорит, что с этой чёлкой ему возни на полдня.',
        'Dzejson says that fringe will keep him busy all afternoon.',
      ],
    ],
    [
      ['mieć pełne ręce *roboty*', 'быть по горло в делах', 'to have your hands full'],
      ['*roboty* drogowe', 'дорожные работы', 'road works'],
    ],
    [
      'Robota – разговорное слово: в резюме и в договоре пишут praca.',
      'Robota is colloquial; in a CV or a contract write praca.',
    ]
  ),
  choć: page(
    [
      'Krótsza forma „chociaż”: łączy dwie rzeczy, które do siebie nie pasują, albo znaczy „przynajmniej”.',
      'Короткая форма chociaż: «хотя» или «хоть бы».',
      'A shorter form of chociaż: “though”, or “at least”.',
    ],
    [
      ['*choć* jest zimno', 'хотя и холодно', 'though it’s cold'],
      ['zadzwoń *choć* raz', 'позвони хоть раз', 'phone at least once'],
      ['*choć* na chwilę', 'хоть на минутку', 'if only for a moment'],
      ['tani, *choć* dobry', 'дешёвый, хотя и хороший', 'cheap, though good'],
      ['*choć* trochę', 'хоть немного', 'at least a little'],
    ],
    [
      [
        '*Choć* mieszkamy w bloku, mamy na balkonie ogród i pomidory.',
        'Хотя мы живём в многоэтажке, на балконе у нас огород и помидоры.',
        'Though we live in a block of flats, we have a garden and tomatoes on the balcony.',
      ],
      [
        'Wpadnij do nas *choć* na godzinę, zrobię herbatę.',
        'Забеги к нам хоть на часок, я заварю чай.',
        'Drop in for an hour at least, I’ll make tea.',
      ],
      [
        'Pan Rudek przyszedł na zebranie, *choć* od rana twierdził, że śpi.',
        'Рудек пришёл на собрание, хотя с утра утверждал, что спит.',
        'Rudek came to the meeting, though he had claimed since morning to be asleep.',
      ],
    ],
    [
      ['*choć* raz', 'хоть раз', 'just once'],
      ['*choć* odrobinę', 'хоть чуточку', 'just a tiny bit'],
    ],
    [
      'Choć – это «хоть, хотя». Не путай с chodź («иди сюда») – звучат одинаково.',
      'Don’t confuse it with chodź, “come here”: they sound the same.',
    ]
  ),
  cokolwiek: page(
    [
      'Obojętnie co. Po przeczeniu „nie” mówimy raczej „nic”.',
      'Всё равно что именно. После отрицания обычно говорят nic.',
      'It doesn’t matter what. After a negation you usually say nic.',
    ],
    [
      ['*cokolwiek* powiesz', 'что ни скажи', 'whatever you say'],
      ['boisz się *czegokolwiek*?', 'ты чего-нибудь боишься?', 'are you afraid of anything?'],
      [
        'nie zadowoli się *czymkolwiek*',
        'что попало его не устроит',
        'he won’t be satisfied with just anything',
      ],
      ['czy *cokolwiek* się zmieniło?', 'хоть что-то изменилось?', 'has anything at all changed?'],
      [
        'czy to *czemukolwiek* służy?',
        'разве это хоть для чего-то нужно?',
        'does this serve any purpose at all?',
      ],
    ],
    [
      [
        'Jeśli będziesz mieć *cokolwiek* do prania, wrzuć to do kosza.',
        'Если есть хоть что-то постирать, брось в корзину.',
        'If you’ve got anything to wash, put it in the basket.',
      ],
      [
        'Zadzwoń, jeśli będziesz *czegokolwiek* potrzebować.',
        'Позвони, если тебе что-нибудь понадобится.',
        'Call me if you need anything.',
      ],
      [
        '*Cokolwiek* powiesz profesorowi, kiedy czyta gazetę, odpowie: „tak, tak”.',
        'Что ни скажи профессору, когда он читает газету, он ответит: «да-да».',
        'Whatever you say to the professor while he’s reading the paper, he’ll answer “yes, yes”.',
      ],
    ],
    [
      ['*cokolwiek* innego', 'что угодно другое', 'anything else'],
      ['*cokolwiek* się stanie', 'что бы ни случилось', 'whatever happens'],
    ],
    [
      '«Ничего не купил» – nic nie kupiłem, а не cokolwiek.',
      'In a plain negative use nic, not cokolwiek.',
    ]
  ),
  lista: page(
    [
      'Rzeczy albo nazwiska wypisane jedno pod drugim.',
      'Предметы или имена, записанные друг под другом.',
      'Things or names written one under another.',
    ],
    [
      ['zrobić *listę*', 'составить список', 'to make a list'],
      ['na *liście* gości', 'в списке гостей', 'on the guest list'],
      ['stoję z *listą* w ręku', 'стою со списком в руке', 'I’m standing there list in hand'],
      ['według *listy*', 'по списку', 'according to the list'],
      ['dwie różne *listy*', 'два разных списка', 'two different lists'],
    ],
    [
      [
        'Czy moje nazwisko jest na *liście* uczestników kursu?',
        'Моя фамилия есть в списке участников курса?',
        'Is my name on the list of course participants?',
      ],
      [
        'Teodor ma *listę* list, które musi jeszcze uporządkować.',
        'У Теодора есть список списков, которые ещё надо привести в порядок.',
        'Teodor has a list of the lists he still has to tidy up.',
      ],
      [
        'Dopisz do *listy* mleko, bo znowu się skończyło.',
        'Допиши в список молоко, оно опять закончилось.',
        'Add milk to the list, it has run out again.',
      ],
    ],
    [
      ['*lista* obecności', 'список присутствующих', 'an attendance list'],
      ['*lista* przebojów', 'хит-парад', 'the charts'],
    ],
    [
      '«В списке» – na liście, не „w liście” (это «в письме»).',
      'On the list is na liście; w liście means in the letter.',
    ]
  ),
  'ze względu na': page(
    [
      'Podaje powód. Stoi przed biernikiem, często w ogłoszeniach.',
      'Называет причину. Дальше винительный, часто в объявлениях.',
      'Gives the reason. Takes the accusative and is common in notices.',
    ],
    [
      ['*ze względu na* remont', 'в связи с ремонтом', 'owing to building work'],
      ['*ze względu na* zdrowie', 'по состоянию здоровья', 'for health reasons'],
      ['*ze względu na* dzieci', 'ради детей', 'for the children’s sake'],
      [
        'ważne *ze względu na* bezpieczeństwo',
        'важно с точки зрения безопасности',
        'important for safety reasons',
      ],
      ['wybrał to *ze względu na* cenę', 'он выбрал это из-за цены', 'he chose it for the price'],
    ],
    [
      [
        '*Ze względu na* mgłę samolot wyląduje z godzinnym opóźnieniem.',
        'Из-за тумана самолёт приземлится с часовым опозданием.',
        'Because of fog the plane will land an hour late.',
      ],
      [
        'Mieszkam tu *ze względu na* park i piekarnię pod domem.',
        'Я живу здесь ради парка и пекарни в нашем доме.',
        'I live here for the park and the bakery downstairs.',
      ],
      [
        'Pan Rudek nie otwiera okien *ze względu na* ptaki, które jego zdaniem śpiewają za głośno.',
        'Рудек не открывает окна из-за птиц, которые, по его мнению, поют слишком громко.',
        'Rudek keeps his windows shut because of the birds, which he says sing too loudly.',
      ],
    ],
    [
      ['*ze względu na* to, że', 'поскольку, ввиду того что', 'because of the fact that'],
      ['bez *względu na* pogodę', 'независимо от погоды', 'whatever the weather'],
    ],
    [
      'Дальше винительный: ze względu na pogodę. Похожее bez względu na – «независимо от», а «несмотря на» – mimo: mimo deszczu.',
      'It takes the accusative: ze względu na pogodę. Bez względu na means “regardless of”.',
    ]
  ),
  jedynie: page(
    [
      'To samo co „tylko”, trochę bardziej oficjalnie.',
      'То же, что tylko, но чуть официальнее.',
      'The same as tylko, a bit more formal.',
    ],
    [
      ['*jedynie* w weekendy', 'только по выходным', 'only at weekends'],
      ['to *jedynie* plotka', 'это всего лишь слух', 'it’s only a rumour'],
      ['kosztuje *jedynie* pięć złotych', 'стоит всего пять злотых', 'costs just five zlotys'],
      [
        'zostały *jedynie* dwa bilety',
        'осталось всего два билета',
        'there are only two tickets left',
      ],
    ],
    [
      [
        'Ulga przysługuje *jedynie* osobom z ważną legitymacją.',
        'Скидка положена только людям с действующим удостоверением.',
        'The discount applies only to people with a valid card.',
      ],
      [
        'Proszę się nie martwić, to *jedynie* mała formalność.',
        'Не волнуйтесь, это всего лишь небольшая формальность.',
        'Please don’t worry, it’s only a small formality.',
      ],
      [
        'Szarlotka *jedynie* spróbowała masy, ale zniknęło pół miski.',
        'Шарлотка всего лишь попробовала крем, но пропало полмиски.',
        'Szarlotka only tasted the filling, yet half the bowl vanished.',
      ],
    ],
    [
      ['*jedynie* wtedy, gdy', 'только тогда, когда', 'only when'],
      [
        '*jedynie* słuszny',
        'единственно правильный (с иронией)',
        'the one and only right (ironic)',
      ],
    ]
  ),
  pora: page(
    [
      'Odpowiedni moment na coś albo część dnia czy roku.',
      'Подходящий момент для чего-то или время дня и года.',
      'The right moment for something, or a time of day or year.',
    ],
    [
      ['najwyższa *pora*', 'давно пора', 'high time'],
      ['o każdej *porze*', 'в любое время', 'at any time'],
      ['*pory* roku', 'времена года', 'the seasons'],
      ['w samą *porę*', 'как раз вовремя', 'just in time'],
      ['nie znoszę tej *pory* roku', 'не выношу это время года', 'I can’t stand this time of year'],
    ],
    [
      [
        'O tej *porze* wszystkie autobusy są zatłoczone.',
        'В это время все автобусы переполнены.',
        'At this time of day all the buses are packed.',
      ],
      [
        '*Pora* wracać, bo za godzinę zrobi się ciemno.',
        'Пора возвращаться: через час стемнеет.',
        'Time to head back, it’ll be dark in an hour.',
      ],
      [
        'Jesień to *pora*, kiedy Bociana nosi trzy szaliki naraz.',
        'Осень – это время, когда Бочана носит три шарфа сразу.',
        'Autumn is the season when Bociana wears three scarves at once.',
      ],
    ],
    [
      ['*pora* obiadowa', 'обеденное время', 'lunchtime'],
      ['o tej *porze* roku', 'в это время года', 'at this time of year'],
    ],
    [
      'Czas – время вообще, pora – подходящий момент или сезон: pora obiadu.',
      'Czas is time in general; pora is the right moment or season.',
    ]
  ),
  silny: page(
    [
      'Taki, który ma dużo siły, albo coś, co mocno działa.',
      'Такой, у кого много сил, или то, что действует с большой силой.',
      'Having a lot of strength, or acting with great force.',
    ],
    [
      ['*silny* wiatr', 'сильный ветер', 'a strong wind'],
      ['ma *silną* wolę', 'у него сильная воля', 'he has a strong will'],
      ['*silne* leki przeciwbólowe', 'сильные обезболивающие', 'strong painkillers'],
      ['wiatr jest coraz *silniejszy*', 'ветер всё сильнее', 'the wind is getting stronger'],
    ],
    [
      [
        'Prognoza zapowiada na wieczór *silne* opady deszczu.',
        'Прогноз обещает вечером сильные дожди.',
        'The forecast says there will be heavy rain this evening.',
      ],
      [
        'Potrzebujemy kogoś *silnego*, żeby przesunąć tę szafę.',
        'Нам нужен кто-нибудь сильный, чтобы передвинуть этот шкаф.',
        'We need somebody strong to move this wardrobe.',
      ],
      [
        'Dzejson jest tak *silny*, że otwiera słoiki całej klatce schodowej.',
        'Джейсон такой сильный, что открывает банки всему подъезду.',
        'Dzejson is so strong that he opens jars for everyone on the staircase.',
      ],
    ],
    [
      ['*silna* wola', 'сила воли', 'willpower'],
      ['*silny* mróz', 'крепкий мороз', 'a hard frost'],
    ],
    ['Крепкий кофе – mocna kawa, не „silna kawa”.', 'Strong coffee is mocna kawa, not silna.']
  ),
  spokojnie: page(
    [
      'Bez nerwów i bez pośpiechu. Mówi się tak też, żeby kogoś uspokoić.',
      'Без нервов и спешки. Ещё так успокаивают собеседника.',
      'Without nerves or hurry. Also said to calm somebody down.',
    ],
    [
      [
        '*spokojnie*, nic się nie stało',
        'спокойно, ничего не случилось',
        'relax, nothing happened',
      ],
      ['mów *spokojnie*', 'говори спокойно', 'speak calmly'],
      ['śpij *spokojnie*', 'спи спокойно', 'sleep soundly'],
      ['*spokojnie* zdążymy', 'спокойно успеем', 'we’ll easily make it'],
      ['chcę *spokojnie* posiedzieć', 'хочу спокойно посидеть', 'I want to sit in peace'],
    ],
    [
      [
        'W niedzielę rano mogę wreszcie *spokojnie* poczytać gazetę.',
        'В воскресенье утром можно наконец спокойно почитать газету.',
        'On Sunday mornings I can finally read the paper in peace.',
      ],
      [
        '*Spokojnie* wytłumacz, co się stało z pilotem.',
        'Спокойно объясни, что случилось с пультом.',
        'Calmly explain what happened to the remote.',
      ],
      [
        'Pan Rudek przyjął wiadomość o remoncie *spokojnie*, a potem kupił zatyczki do uszu.',
        'Рудек воспринял новость о ремонте спокойно, а потом купил беруши.',
        'Rudek took the news of the building work calmly and then bought earplugs.',
      ],
    ],
    [
      ['*spokojnie* i po kolei', 'спокойно и по порядку', 'calmly, one thing at a time'],
      ['*spokojnie* sobie radzić', 'спокойно справляться', 'to manage quite easily'],
    ],
    [
      'В разговоре spokojnie значит и «вполне»: spokojnie zmieści się pięć osób.',
      'Informally it also means “easily”: spokojnie zmieści się pięć osób.',
    ]
  ),
  łatwo: page(
    ['Bez wysiłku i bez kłopotu.', 'Без усилий и без хлопот.', 'With no effort or trouble.'],
    [
      ['*łatwo* powiedzieć', 'легко сказать', 'easier said than done'],
      ['tu *łatwo* się zgubić', 'здесь легко заблудиться', 'it’s easy to get lost here'],
      ['*łatwo* się obraża', 'он легко обижается', 'he takes offence easily'],
      ['nie jest mi *łatwo*', 'мне нелегко', 'it isn’t easy for me'],
      ['coraz *łatwiej*', 'всё легче', 'easier and easier'],
    ],
    [
      [
        'Na tej stronie *łatwo* znaleźć rozkład jazdy.',
        'На этом сайте легко найти расписание.',
        'It’s easy to find the timetable on this website.',
      ],
      [
        'Szkło *łatwo* się tłucze, więc zapakuj je w ręcznik.',
        'Стекло легко бьётся, так что заверни его в полотенце.',
        'Glass breaks easily, so wrap it in a towel.',
      ],
      [
        'Teodorowi *łatwo* mówić o porządku, bo nie ma kota.',
        'Теодору легко говорить о порядке: у него нет кота.',
        'It’s easy for Teodor to talk about tidiness: he has no cat.',
      ],
    ],
    [
      ['*łatwo* przyszło, łatwo poszło', 'как пришло, так и ушло', 'easy come, easy go'],
      ['*łatwo* dostępny', 'легкодоступный', 'easily available'],
    ],
    [
      '«Лёгкая сумка» – lekka torba; łatwy и łatwo только о том, что нетрудно.',
      'Light in weight is lekki; łatwo only means “not difficult”.',
    ]
  ),
  teren: page(
    [
      'Kawałek ziemi: jakaś okolica albo obszar, który do kogoś należy.',
      'Участок земли: местность или чья-то территория.',
      'A stretch of land: an area or somebody’s grounds.',
    ],
    [
      ['*teren* prywatny', 'частная территория', 'private property'],
      ['wstęp na *teren* budowy', 'вход на стройплощадку', 'entry to the building site'],
      ['ukształtowanie *terenu*', 'рельеф местности', 'the lie of the land'],
      ['poza *terenem* parku', 'за пределами парка', 'outside the park'],
      ['na *terenach* podmiejskich', 'в пригородных местах', 'in suburban areas'],
    ],
    [
      [
        'Na *terenie* kampusu jest bezpłatny internet.',
        'На территории кампуса есть бесплатный интернет.',
        'There is free internet on campus.',
      ],
      [
        'Trasa rowerowa biegnie przez płaski *teren*, więc nawet ja daję radę.',
        'Веломаршрут идёт по равнине, так что справляюсь даже я.',
        'The bike route runs over flat ground, so even I can manage it.',
      ],
      [
        '*Teren* zielony za blokiem zajęły sobie dzieci i jeden bardzo pewny siebie gołąb.',
        'Зелёную зону за домом заняли дети и один очень самоуверенный голубь.',
        'The green area behind the block has been taken over by children and one very self-assured pigeon.',
      ],
    ],
    [
      ['*teren* zabudowany', 'населённый пункт', 'a built-up area'],
      ['w *terenie*', 'на выезде, не в офисе', 'out in the field'],
    ],
    [
      '«На территории школы» – na terenie szkoły. «Территория страны» – terytorium.',
      'A country’s territory is terytorium; teren is an area or grounds.',
    ]
  ),
  mieszkanie: page(
    [
      'Kilka pokoi z kuchnią i łazienką, w których się mieszka. Także samo mieszkanie gdzieś.',
      'Комнаты с кухней и ванной, где живут. Ещё это само проживание.',
      'Rooms with a kitchen and a bathroom that you live in. Also the act of living somewhere.',
    ],
    [
      ['szukać *mieszkania*', 'искать квартиру', 'to look for a flat'],
      ['klucz do *mieszkania*', 'ключ от квартиры', 'a key to the flat'],
      ['w nowym *mieszkaniu*', 'в новой квартире', 'in the new flat'],
      ['ceny *mieszkań*', 'цены на квартиры', 'flat prices'],
      ['handluje *mieszkaniami*', 'он торгует квартирами', 'he deals in flats'],
    ],
    [
      [
        'Oglądaliśmy *mieszkanie* z widokiem na park i na śmietnik.',
        'Мы смотрели квартиру с видом на парк и на помойку.',
        'We viewed a flat with a view of the park and of the bins.',
      ],
      [
        'W tym *mieszkaniu* kaloryfery grzeją nawet w maju.',
        'В этой квартире батареи греют даже в мае.',
        'The radiators in this flat are on even in May.',
      ],
      [
        'Bociana szuka *mieszkania* z grubymi ścianami, żeby sąsiedzi wreszcie się uspokoili.',
        'Бочана ищет квартиру с толстыми стенами, чтобы соседи наконец успокоились.',
        'Bociana is looking for a flat with thick walls so that the neighbours will finally calm down.',
      ],
    ],
    [
      ['*mieszkanie* do wynajęcia', 'квартира в аренду', 'a flat to let'],
      ['*mieszkanie* własnościowe', 'квартира в собственности', 'an owner-occupied flat'],
    ],
    [
      'Квартира – mieszkanie. Польское kwatera – это временное жильё, ночлег.',
      'A flat is mieszkanie; kwatera means temporary lodging.',
    ]
  ),
  opuścić: page(
    [
      'Odejść skądś albo nie przyjść tam, gdzie trzeba. Także: przesunąć w dół.',
      'Уйти откуда-то или не явиться, куда надо. Ещё – опустить вниз.',
      'To go away from a place, or not to turn up. Also to lower something.',
    ],
    [
      ['*opuścić* pokój', 'освободить номер', 'to check out of a room'],
      ['*opuściłem* jeden wykład', 'я пропустил одну лекцию', 'I missed one lecture'],
      ['*opuść* rolety', 'опусти жалюзи', 'pull the blinds down'],
      ['proszę nie *opuszczać* sali', 'просим не покидать зал', 'please do not leave the hall'],
      ['*opuszczają* kraj', 'они уезжают из страны', 'they are leaving the country'],
    ],
    [
      [
        'Prosimy gości, żeby *opuścili* pokoje do jedenastej.',
        'Гостей просим освободить номера до одиннадцати.',
        'Guests are asked to vacate their rooms by eleven.',
      ],
      [
        'Szlaban powoli *opuszcza* się przed pociągiem.',
        'Шлагбаум медленно опускается перед поездом.',
        'The barrier slowly comes down before the train.',
      ],
      [
        'Profesor *opuścił* jedną stronę wykładu i nikt tego nie zauważył.',
        'Профессор пропустил одну страницу лекции, и никто этого не заметил.',
        'The professor skipped one page of his lecture and nobody noticed.',
      ],
    ],
    [
      ['*opuścić* lekcję', 'пропустить урок', 'to miss a lesson'],
      ['*opuścić* głowę', 'опустить голову', 'to hang your head'],
    ],
    [
      '«Опустить» и «покинуть» – одно и то же слово opuścić. А «пропустить кого-то вперёд» – przepuścić.',
      'Opuścić means both to leave and to lower; to let somebody go first is przepuścić.',
    ]
  ),
  atak: page(
    [
      'Gwałtowne natarcie na kogoś lub na coś. Także nagły napad, np. kaszlu albo śmiechu.',
      'Резкое нападение, а ещё внезапный приступ: кашля или смеха.',
      'A sudden strike, or a sudden fit of coughing or laughter.',
    ],
    [
      ['*atak* drużyny', 'атака команды', 'the team’s attack'],
      ['odeprzeć *atak*', 'отразить атаку', 'to repel an attack'],
      ['przejść do *ataku*', 'перейти в наступление', 'to go on the attack'],
      ['*ataki* śmiechu', 'приступы смеха', 'fits of laughter'],
      [
        'ochrona przed *atakami* hakerów',
        'защита от хакерских атак',
        'protection against hacker attacks',
      ],
    ],
    [
      [
        'Drużyna w drugiej połowie przeszła do *ataku* i strzeliła dwie bramki.',
        'Во втором тайме команда перешла в атаку и забила два гола.',
        'In the second half the team went on the attack and scored two goals.',
      ],
      [
        'Bank ostrzega przed *atakami* oszustów, którzy dzwonią i proszą o hasło.',
        'Банк предупреждает об атаках мошенников, которые звонят и просят пароль.',
        'The bank warns of attacks by fraudsters who phone and ask for your password.',
      ],
      [
        'Na widok nowej fryzury brata dostała *ataku* śmiechu.',
        'При виде новой причёски брата у неё случился приступ смеха.',
        'At the sight of her brother’s new haircut she had a fit of laughter.',
      ],
    ],
    [
      ['*atak* paniki', 'паническая атака', 'a panic attack'],
      ['*atak* hakerski', 'хакерская атака', 'a hacker attack'],
    ],
    [
      '«Нападение на» – atak na и винительный: atak na bank.',
      'An attack on something is atak na with the accusative.',
    ]
  ),
  działanie: page(
    [
      'To, że coś działa albo ktoś coś robi, żeby osiągnąć cel. W matematyce: dodawanie, mnożenie.',
      'То, как что-то действует или кто-то делает ради цели. В математике – арифметическое действие.',
      'The way something works or somebody acts. In maths: a sum or operation.',
    ],
    [
      ['*działanie* leku', 'действие лекарства', 'the effect of a drug'],
      ['plan *działania*', 'план действий', 'a plan of action'],
      ['przystąpić do *działania*', 'перейти к делу', 'to get down to action'],
      [
        'cztery podstawowe *działania*',
        'четыре арифметических действия',
        'the four basic operations',
      ],
      ['efekty ich *działań*', 'результаты их действий', 'the results of their efforts'],
      [
        'zobaczyć maszynę w *działaniu*',
        'увидеть машину в действии',
        'to see the machine in action',
      ],
    ],
    [
      [
        'Dość narzekania, pora przejść do *działania*.',
        'Хватит жаловаться, пора действовать.',
        'Enough complaining, it’s time to act.',
      ],
      [
        'Przed jazdą sprawdź *działanie* hamulców w rowerze.',
        'Перед поездкой проверь, как работают тормоза велосипеда.',
        'Before setting off, check that your bike brakes work.',
      ],
      [
        'Teodor tłumaczy *działanie* pralki tak długo, że pranie zdąży wyschnąć.',
        'Теодор объясняет работу стиральной машины так долго, что бельё успевает высохнуть.',
        'Teodor explains how a washing machine works for so long that the washing has time to dry.',
      ],
    ],
    [
      ['*działanie* uboczne', 'побочный эффект', 'a side effect'],
      ['pole do *działania*', 'поле деятельности', 'room for action'],
    ]
  ),
  poważnie: page(
    [
      'Bez żartów, naprawdę. Albo w dużym stopniu.',
      'Без шуток, по-настоящему. Или в значительной степени.',
      'Without joking, for real. Or to a serious degree.',
    ],
    [
      ['mówisz *poważnie*?', 'ты серьёзно?', 'are you serious?'],
      [
        '*poważnie* myśleć o zmianie',
        'серьёзно думать о переменах',
        'to think seriously about a change',
      ],
      ['*poważnie* uszkodzony', 'серьёзно повреждён', 'badly damaged'],
      ['nie bierz tego na *poważnie*', 'не принимай это всерьёз', 'don’t take it seriously'],
      ['traktować kogoś *poważnie*', 'относиться к кому-то всерьёз', 'to take somebody seriously'],
    ],
    [
      [
        '*Poważnie* się zastanawiam, czy nie zapisać się na kurs tańca.',
        'Всерьёз думаю, не записаться ли на танцы.',
        'I’m seriously wondering whether to sign up for a dance course.',
      ],
      [
        'W czasie burzy dach został *poważnie* uszkodzony i teraz przecieka.',
        'Во время грозы крышу серьёзно повредило, и теперь она течёт.',
        'The roof was badly damaged in the storm and is leaking.',
      ],
      [
        'Karolina powiedziała to tak *poważnie*, że słuchacze uwierzyli w śnieg w lipcu.',
        'Каролина сказала это так серьёзно, что слушатели поверили в снег в июле.',
        'Karolina said it so seriously that the listeners believed in snow in July.',
      ],
    ],
    [
      ['*poważnie* mówiąc', 'если серьёзно', 'seriously speaking'],
      ['zupełnie *poważnie*', 'совершенно серьёзно', 'in all seriousness'],
    ],
    [
      'Всерьёз – poważnie или na serio. «Тяжело болен» – poważnie chory.',
      '“Seriously ill” is poważnie chory.',
    ]
  ),
  całkiem: page(
    [
      'W całości, zupełnie. Albo: dość, nawet bardzo.',
      'Полностью. Или: довольно, вполне.',
      'Completely. Or: fairly, pretty.',
    ],
    [
      ['*całkiem* nowy', 'совсем новый', 'completely new'],
      ['*całkiem* dobry', 'вполне хороший', 'quite good'],
      ['to *całkiem* co innego', 'это совсем другое дело', 'that’s a different matter altogether'],
      ['*całkiem* niedaleko', 'совсем недалеко', 'quite close'],
      ['*całkiem* możliwe', 'вполне возможно', 'quite possible'],
    ],
    [
      [
        'Po remoncie kuchnia wygląda *całkiem* nieźle.',
        'После ремонта кухня выглядит вполне неплохо.',
        'The kitchen looks quite decent after the renovation.',
      ],
      [
        'Telefon *całkiem* się rozładował, więc nie mogłam oddzwonić.',
        'Телефон совсем разрядился, и я не могла перезвонить.',
        'My phone had gone completely flat, so I couldn’t call back.',
      ],
      [
        'Dzejson śpiewa pod prysznicem *całkiem* nieźle. Sąsiad zna już cały repertuar.',
        'Джейсон вполне неплохо поёт в душе. Сосед уже знает весь репертуар.',
        'Dzejson sings rather well in the shower. His neighbour knows the whole repertoire by now.',
      ],
    ],
    [
      ['*całkiem* sporo', 'довольно много', 'quite a lot'],
      ['nie *całkiem*', 'не совсем', 'not quite'],
    ],
    [
      'Целиком (предмет) – w całości. Całkiem – «вполне, совсем».',
      'Całkiem modifies words; “as a whole” is w całości.',
    ]
  ),
  czerwony: page(
    [
      'Kolor dojrzałych truskawek i pomidorów.',
      'Цвет спелой клубники и помидоров.',
      'The colour of ripe strawberries and tomatoes.',
    ],
    [
      ['*czerwone* jabłko', 'красное яблоко', 'a red apple'],
      ['w *czerwonej* sukience', 'в красном платье', 'in a red dress'],
      ['*czerwony* jak burak', 'красный как рак', 'red as a beetroot'],
      ['*czerwonym* długopisem', 'красной ручкой', 'with a red pen'],
      ['nie noszę *czerwonych* butów', 'не ношу красные туфли', 'I don’t wear red shoes'],
    ],
    [
      [
        'Zimą dzieci mają *czerwone* nosy i policzki.',
        'Зимой у детей красные носы и щёки.',
        'In winter children have red noses and cheeks.',
      ],
      [
        'Nauczycielka poprawiła błędy *czerwonym* długopisem i dorysowała uśmiech.',
        'Учительница исправила ошибки красной ручкой и пририсовала улыбку.',
        'The teacher corrected the mistakes in red pen and drew a smile.',
      ],
      [
        'Teodor zrobił się *czerwony*, kiedy ktoś przestawił mu kubek.',
        'Теодор покраснел, когда кто-то переставил его кружку.',
        'Teodor went red when somebody moved his mug.',
      ],
    ],
    [
      ['*czerwone* światło', 'красный свет', 'a red light'],
      ['*czerwony* dywan', 'красная дорожка', 'a red carpet'],
    ],
    [
      'Красный как рак – по-польски czerwony jak burak («свёкла»).',
      'Red as a lobster is czerwony jak burak, “as red as a beetroot”.',
    ]
  ),
  tamten: page(
    [
      'Wskazuje coś dalszego niż „ten”: w miejscu albo w czasie.',
      'Указывает на то, что дальше, чем «этот»: в пространстве или во времени.',
      'Points to something further away than ten, in space or time.',
    ],
    [
      ['*tamten* dom', 'тот дом', 'that house'],
      ['*tamtego* dnia', 'в тот день', 'on that day'],
      ['po *tamtej* stronie', 'по ту сторону', 'on the other side'],
      ['*tamte* czasy', 'те времена', 'those days'],
      ['z *tamtym* panem', 'с тем мужчиной', 'with that man over there'],
    ],
    [
      [
        'Proszę mi podać *tamtą* niebieską filiżankę z górnej półki.',
        'Подайте, пожалуйста, вон ту голубую чашку с верхней полки.',
        'Please hand me that blue cup on the top shelf.',
      ],
      [
        '*Tamtego* lata jeździliśmy nad jezioro w każdą sobotę.',
        'Тем летом мы ездили на озеро каждую субботу.',
        'That summer we drove to the lake every Saturday.',
      ],
      [
        'Profesor przywitał się z *tamtym* panem, który okazał się wieszakiem.',
        'Профессор поздоровался с тем господином, который оказался вешалкой.',
        'The professor greeted that gentleman over there, who turned out to be a coat stand.',
      ],
    ],
    [
      ['ten czy *tamten*?', 'этот или тот?', 'this one or that one?'],
      ['*tamtym* razem', 'в тот раз', 'that time'],
    ],
    [
      '«Тот самый» – ten sam. «То, что» – to, co. Tamten – только «вон тот».',
      '“The same” is ten sam; tamten only points at something further off.',
    ]
  ),
  uczyć: page(
    [
      'Pomagać komuś coś poznać i umieć. Z „się”: samemu to poznawać.',
      'Помогать кому-то что-то освоить. С się – самому учиться.',
      'To help somebody learn something. With się: to learn yourself.',
    ],
    [
      ['*uczy* matematyki', 'он преподаёт математику', 'he teaches maths'],
      ['*nauczysz* mnie pływać?', 'научишь меня плавать?', 'will you teach me to swim?'],
      ['*uczyła* w liceum', 'она преподавала в лицее', 'she taught at a secondary school'],
      ['*nauczył* psa siadać', 'он научил собаку садиться', 'he taught the dog to sit'],
      ['podróże *uczą* cierpliwości', 'путешествия учат терпению', 'travel teaches patience'],
    ],
    [
      [
        'Moja sąsiadka *uczy* angielskiego w szkole na naszym osiedlu.',
        'Моя соседка преподаёт английский в школе нашего микрорайона.',
        'My neighbour teaches English at the school on our estate.',
      ],
      [
        'Kto cię *nauczył* tak dobrze gotować?',
        'Кто научил тебя так хорошо готовить?',
        'Who taught you to cook so well?',
      ],
      [
        'Pan Rudek *uczy* kota spokoju, ale na razie to kot uczy pana Rudka spać.',
        'Рудек учит кота спокойствию, но пока это кот учит Рудека спать.',
        'Rudek is teaching the cat calm, but so far it is the cat teaching Rudek to sleep.',
      ],
    ],
    [
      ['*uczyć* dzieci', 'учить детей', 'to teach children'],
      ['*nauczyć* kogoś rozumu', 'научить уму-разуму', 'to teach somebody a lesson'],
    ],
    [
      'Кого – винительный, чему – родительный: uczę dzieci muzyki. «Я учу слова» – uczę się słów.',
      'Teach somebody (accusative) something (genitive): uczę dzieci muzyki.',
    ]
  ),
  list: page(
    [
      'Tekst na papierze, który wysyła się pocztą w kopercie.',
      'Текст на бумаге, который отправляют по почте в конверте.',
      'Writing on paper sent by post in an envelope.',
    ],
    [
      ['wysłać *list*', 'отправить письмо', 'to post a letter'],
      ['odpowiedź na *list*', 'ответ на письмо', 'an answer to a letter'],
      ['w *liście* było zdjęcie', 'в письме было фото', 'there was a photo in the letter'],
      ['podpis pod *listem*', 'подпись под письмом', 'a signature under the letter'],
      ['stare *listy* z szuflady', 'старые письма из ящика', 'old letters from a drawer'],
    ],
    [
      [
        'Przyszedł do ciebie *list* polecony, odbierz go dziś na poczcie.',
        'Тебе пришло заказное письмо, забери его сегодня на почте.',
        'A registered letter has come for you, collect it at the post office today.',
      ],
      [
        'Profesor włożył *list* do koperty, a kopertę do lodówki.',
        'Профессор положил письмо в конверт, а конверт – в холодильник.',
        'The professor put the letter in an envelope and the envelope in the fridge.',
      ],
      [
        'Do wniosku dołącz *list* motywacyjny i życiorys.',
        'К заявлению приложи сопроводительное письмо и резюме.',
        'Attach a covering letter and a CV to the application.',
      ],
    ],
    [
      ['*list* polecony', 'заказное письмо', 'a registered letter'],
      ['*list* motywacyjny', 'сопроводительное письмо', 'a covering letter'],
    ],
    [
      'List – не «лист»: лист бумаги – kartka, лист дерева – liść. В письме – w liście, а на листе дерева – na liściu.',
      'List is a letter; a sheet of paper is kartka, a leaf is liść.',
    ]
  ),
  'tak samo': page(
    [
      'W ten sam sposób albo w tym samym stopniu.',
      'Тем же способом или в той же степени.',
      'In the same way or to the same degree.',
    ],
    [
      ['*tak samo* jak ja', 'так же, как я', 'just like me'],
      ['myślę *tak samo*', 'я думаю так же', 'I think the same'],
      ['*tak samo* drogi', 'такой же дорогой', 'just as expensive'],
      ['zrób *tak samo*', 'сделай так же', 'do the same'],
      ['wszędzie *tak samo*', 'везде одинаково', 'the same everywhere'],
    ],
    [
      [
        'Zrób to *tak samo* jak w zeszłym tygodniu, było świetnie.',
        'Сделай так же, как на прошлой неделе, было отлично.',
        'Do it the same way as last week, it was great.',
      ],
      [
        'Ona lubi góry *tak samo* jak morze, czyli tylko na zdjęciach.',
        'Она любит горы так же, как и море, то есть только на фото.',
        'She likes the mountains as much as the sea, that is, only in photos.',
      ],
      [
        'Teodor i jego szwagier parkują *tak samo*: długo i z miarką w ręku.',
        'Теодор и его шурин паркуются одинаково: долго и с рулеткой в руке.',
        'Teodor and his brother-in-law park the same way: slowly and with a tape measure in hand.',
      ],
    ],
    [
      ['*tak samo* jak', 'так же, как', 'just as'],
      ['zupełnie *tak samo*', 'точно так же', 'in exactly the same way'],
    ],
    [
      'Сравнение – tak samo jak, не „tak samo co”. «Такой же» с прилагательным – taki sam.',
      'Compare with jak: tak samo jak. “The same kind” is taki sam.',
    ]
  ),
  dane: page(
    [
      'Informacje o kimś albo o czymś: imię, adres, liczby.',
      'Сведения о ком-то или о чём-то: имя, адрес, цифры.',
      'Information about somebody or something: a name, an address, figures.',
    ],
    [
      ['podać *dane*', 'указать данные', 'to give your details'],
      ['ochrona *danych*', 'защита данных', 'data protection'],
      ['plik z *danymi*', 'файл с данными', 'a data file'],
      ['błąd w *danych*', 'ошибка в данных', 'an error in the data'],
      ['nie ufam tym *danym*', 'не доверяю этим данным', 'I don’t trust these figures'],
    ],
    [
      [
        'Proszę sprawdzić, czy wszystkie *dane* w umowie są poprawne.',
        'Проверьте, пожалуйста, правильны ли все данные в договоре.',
        'Please check that all the details in the contract are correct.',
      ],
      [
        'Po wymianie telefonu przeniosłam zdjęcia i inne *dane* na nowy.',
        'Сменив телефон, я перенесла фото и другие данные на новый.',
        'After changing phones I moved my photos and other data to the new one.',
      ],
      [
        'Według *danych* urzędu miasta rowerzystów jest coraz więcej.',
        'По данным городской администрации, велосипедистов становится всё больше.',
        'According to the city’s figures there are more and more cyclists.',
      ],
    ],
    [
      ['*dane* osobowe', 'персональные данные', 'personal details'],
      ['baza *danych*', 'база данных', 'a database'],
    ],
    [
      'Только множественное: te dane są, о danych. «По данным» – według danych.',
      'Plural only: te dane są. “According to” is według danych.',
    ]
  ),
  woleć: page(
    [
      'Lubić coś bardziej niż coś innego.',
      'Любить что-то больше, чем другое.',
      'To like one thing better than another.',
    ],
    [
      ['*wolę* herbatę niż kawę', 'люблю чай больше, чем кофе', 'I prefer tea to coffee'],
      ['*wolisz* iść pieszo?', 'ты предпочитаешь идти пешком?', 'would you rather walk?'],
      ['ona *woli* góry', 'ей больше нравятся горы', 'she prefers the mountains'],
      ['*wolałbym* zostać', 'я бы лучше остался', 'I’d rather stay'],
      ['dzieci *wolały* lody', 'дети предпочли мороженое', 'the children preferred ice cream'],
    ],
    [
      [
        'Czy *woli* pani płacić kartą, czy gotówką?',
        'Вы предпочитаете платить картой или наличными?',
        'Would you prefer to pay by card or in cash?',
      ],
      [
        '*Wolę* nie wiedzieć, co rośnie w tym słoiku.',
        'Предпочитаю не знать, что растёт в этой банке.',
        'I’d rather not know what is growing in that jar.',
      ],
      [
        'Pan Rudek *woli* ciszę od każdej piosenki, nawet tej urodzinowej.',
        'Рудек предпочитает тишину любой песне, даже поздравительной.',
        'Rudek prefers silence to any song, birthday wishes included.',
      ],
    ],
    [
      ['*wolę* nie ryzykować', 'предпочитаю не рисковать', 'I’d rather not risk it'],
      ['co kto *woli*', 'кому что нравится', 'each to their own'],
    ],
    [
      '«Предпочитать что-то чему-то» – woleć coś od czegoś или niż: wolę kawę od herbaty.',
      'Prefer A to B is wolę A niż B, or A od B.',
    ]
  ),
  znów: page(
    ['Jeszcze raz, ponownie.', 'Ещё раз, повторно.', 'Once more, one more time.'],
    [
      ['*znów* pada', 'опять идёт дождь', 'it’s raining again'],
      ['*znów* się spóźnia', 'он снова опаздывает', 'he’s late again'],
      ['i *znów* to samo', 'и опять то же самое', 'the same thing again'],
      ['kiedy *znów* przyjdziesz?', 'когда снова придёшь?', 'when will you come again?'],
      ['a ty *znów* swoje', 'а ты опять за своё', 'there you go again'],
    ],
    [
      [
        'Kran *znów* kapie, chyba trzeba wezwać hydraulika.',
        'Кран опять капает, наверное, надо вызвать сантехника.',
        'The tap is dripping again, I suppose we need a plumber.',
      ],
      [
        'Miło cię *znów* widzieć po tylu latach.',
        'Приятно снова видеть тебя после стольких лет.',
        'It’s nice to see you again after all these years.',
      ],
      [
        'Szarlotka *znów* upiekła za dużo i cała kamienica udaje, że jest na diecie.',
        'Шарлотка опять напекла слишком много, и весь дом притворяется, что на диете.',
        'Szarlotka has baked too much again and the whole building is pretending to be on a diet.',
      ],
    ],
    [
      ['*znów* od nowa', 'снова с начала', 'all over again'],
      ['*znów* w domu', 'снова дома', 'home again'],
    ],
    [
      'Znów и znowu – одно и то же. «Не такой уж» – nie taki znów: to nie taki znów duży problem.',
      'Znów and znowu are the same. Nie taki znów means “not all that”.',
    ]
  ),
};
