import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  lot: page(
    [
      'Droga w powietrzu: samolotem, balonem, a u ptaków na własnych skrzydłach.',
      'Путь по воздуху: на самолёте, на воздушном шаре, а у птиц – на своих крыльях.',
      'A journey through the air: by plane, by balloon or, for birds, on their own wings.',
    ],
    [
      ['odwołać *lot*', 'отменить рейс', 'to cancel a flight'],
      ['w czasie *lotu*', 'во время полёта', 'during the flight'],
      ['bilety na *loty* do Rzymu', 'билеты на рейсы в Рим', 'tickets for flights to Rome'],
      ['ptak w *locie*', 'птица в полёте', 'a bird in flight'],
      ['przed *lotem*', 'перед полётом', 'before the flight'],
    ],
    [
      [
        'Nasz *lot* jest opóźniony, więc zdążymy jeszcze coś zjeść.',
        'Наш рейс задерживается, так что мы ещё успеем поесть.',
        'Our flight is delayed, so we still have time to eat something.',
      ],
      [
        'Teodor przed każdym *lotem* sprawdza dokumenty cztery razy, ostatni raz już w fotelu.',
        'Теодор перед каждым полётом проверяет документы четыре раза, последний раз уже в кресле.',
        'Before every flight Teodor checks his documents four times, the last time already in his seat.',
      ],
      [
        'Widok z okna był piękny przez cały *lot*. Niestety siedziałem przy przejściu.',
        'Вид из окна был прекрасный весь полёт. К сожалению, я сидел у прохода.',
        'The view from the window was beautiful for the whole flight. Sadly, I had an aisle seat.',
      ],
    ],
    [
      ['z *lotu* ptaka', 'с высоты птичьего полёта', 'from a bird’s-eye view'],
      ['łapać coś w *lot*', 'схватывать на лету', 'to catch on in a flash'],
    ],
    [
      'Авиарейс – lot: numer lotu, lot do Rzymu. Слово rejs чаще про корабль: rejs statkiem.',
      'A flight is lot: numer lotu is the flight number. Rejs is more often a trip by ship: rejs statkiem.',
    ]
  ),
  właściwy: page(
    [
      'Taki, jaki powinien być w tym miejscu i w tym czasie, a nie jakiś inny.',
      'Тот, что нужен именно здесь и сейчас, а не какой-то другой.',
      'The one that is meant to be here and now, and not some other one.',
    ],
    [
      [
        '*właściwy* człowiek na właściwym miejscu',
        'нужный человек на нужном месте',
        'the right person in the right place',
      ],
      ['we *właściwym* czasie', 'в своё время, когда надо', 'at the proper time'],
      ['trafić pod *właściwy* adres', 'попасть по нужному адресу', 'to get to the right address'],
      ['iść we *właściwą* stronę', 'идти в нужную сторону', 'to go in the right direction'],
      ['szukać *właściwych* słów', 'подбирать нужные слова', 'to look for the right words'],
    ],
    [
      [
        'Proszę sprawdzić, czy to *właściwy* peron, bo pociągi lubią niespodzianki.',
        'Проверьте, пожалуйста, та ли это платформа: поезда любят сюрпризы.',
        'Please check that this is the right platform, because trains like surprises.',
      ],
      [
        'Profesor znalazł *właściwą* salę dopiero pod koniec wykładu.',
        'Профессор нашёл нужную аудиторию только к концу лекции.',
        'The professor found the right room only towards the end of the lecture.',
      ],
      [
        'Segreguj śmieci i wrzucaj papier do *właściwego* pojemnika.',
        'Сортируй мусор и бросай бумагу в нужный контейнер.',
        'Sort your rubbish and put paper in the proper bin.',
      ],
    ],
    [
      ['*właściwy* moment', 'подходящий момент', 'the right moment'],
      ['we *właściwy* sposób', 'как следует', 'in the proper way'],
    ],
    [
      '«Правильный ответ» по-польски обычно dobra или poprawna odpowiedź. Właściwy – «нужный, тот, что надо»: właściwe drzwi.',
      'A correct answer is usually dobra or poprawna odpowiedź. Właściwy means “the right one for this”.',
    ]
  ),
  żywy: page(
    [
      'Taki, który żyje. Albo ma dużo energii i mocne kolory.',
      'Тот, кто жив. А ещё бодрый и подвижный, а о цвете – яркий.',
      'Something that is alive. Also full of energy, and of colours: bright.',
    ],
    [
      ['*żywy* język', 'живой язык', 'a living language'],
      ['*żywe* kolory', 'яркие цвета', 'bright colours'],
      ['*żywa* dyskusja', 'оживлённое обсуждение', 'a lively discussion'],
      ['kwiaty sztuczne i *żywe*', 'цветы искусственные и живые', 'artificial and fresh flowers'],
      [
        'słuchać z *żywym* zainteresowaniem',
        'слушать с живым интересом',
        'to listen with keen interest',
      ],
    ],
    [
      [
        'Wolę *żywe* kwiaty, ale tylko sztuczne wybaczają mi, że zapominam je podlać.',
        'Я больше люблю живые цветы, но только искусственные прощают мне, что я забываю их полить.',
        'I prefer fresh flowers, but only artificial ones forgive me for forgetting to water them.',
      ],
      [
        'Po zebraniu nikt nie wyglądał na *żywego*, dopóki ktoś nie przyniósł ciasta.',
        'После собрания никто не выглядел живым, пока кто-то не принёс пирог.',
        'Nobody looked alive after the meeting until somebody brought in a cake.',
      ],
      [
        'Dzieci są dziś bardzo *żywe*, chyba czują, że jutro ferie.',
        'Дети сегодня очень бойкие, наверное, чуют, что завтра каникулы.',
        'The children are very lively today, I think they can tell the holidays start tomorrow.',
      ],
    ],
    [
      ['kłamać w *żywe* oczy', 'врать прямо в глаза', 'to lie to somebody’s face'],
      ['*żywy* dowód', 'живое доказательство', 'living proof'],
      ['ani *żywej* duszy', 'ни живой души', 'not a living soul'],
    ]
  ),
  następnie: page(
    [
      'Mówisz tak w instrukcji albo w opowieści: to teraz, a to zaraz po tym.',
      'Слово для инструкций и рассказов: сначала одно, а сразу после него другое.',
      'A word for instructions and stories: first this, and right after it that.',
    ],
    [
      ['umyj, *następnie* wytrzyj', 'вымой, затем вытри', 'wash, then dry'],
      ['a *następnie* proszę podpisać', 'а затем, пожалуйста, подпишите', 'and then please sign'],
      [
        '*następnie* głos zabrał dyrektor',
        'затем слово взял директор',
        'the director then took the floor',
      ],
      [
        'najpierw teoria, *następnie* praktyka',
        'сначала теория, потом практика',
        'theory first, then practice',
      ],
    ],
    [
      [
        'Proszę pobrać numerek, a *następnie* usiąść i uzbroić się w cierpliwość.',
        'Возьмите талончик, затем присядьте и наберитесь терпения.',
        'Please take a ticket, then sit down and arm yourself with patience.',
      ],
      [
        'Karolina włączyła mikrofon, przywitała słuchaczy, a *następnie* kichnęła na cały region.',
        'Каролина включила микрофон, поздоровалась со слушателями, а затем чихнула на весь регион.',
        'Karolina switched on the microphone, greeted the listeners and then sneezed to the whole region.',
      ],
      [
        'Ciasto należy wyrobić, *następnie* odstawić na godzinę w ciepłe miejsce.',
        'Тесто нужно замесить, затем поставить на час в тёплое место.',
        'Knead the dough, then leave it somewhere warm for an hour.',
      ],
    ],
    [
      ['a *następnie*', 'а затем', 'and after that'],
      ['najpierw …, *następnie* …', 'сначала …, затем …', 'first …, then …'],
    ],
    [
      'Это книжное слово, для инструкций. В разговоре обычно говорят potem: a potem poszliśmy do domu.',
      'It is a formal word, typical of instructions. In chat people say potem.',
    ]
  ),
  ubranie: page(
    [
      'To, co masz na sobie: spodnie, sweter, koszula i tak dalej.',
      'Всё, что на тебе надето: брюки, свитер, рубашка и прочее.',
      'Whatever you are wearing: trousers, jumper, shirt and so on.',
    ],
    [
      ['ciepłe *ubranie*', 'тёплая одежда', 'warm clothes'],
      ['w *ubraniu*', 'в одежде', 'with your clothes on'],
      ['kupić nowe *ubrania*', 'купить новую одежду', 'to buy new clothes'],
      ['szafa pełna *ubrań*', 'шкаф, полный одежды', 'a wardrobe full of clothes'],
      ['sklep z *ubraniami*', 'магазин одежды', 'a clothes shop'],
    ],
    [
      [
        'Weź *ubranie* na zmianę, bo na spływie ktoś zawsze wpada do wody.',
        'Возьми сменную одежду: на сплаве кто-нибудь всегда падает в воду.',
        'Take a change of clothes, because somebody always falls in on a river trip.',
      ],
      [
        'Mam pełną szafę *ubrań* i absolutnie nic do włożenia.',
        'У меня полный шкаф одежды и совершенно нечего надеть.',
        'I have a wardrobe full of clothes and absolutely nothing to wear.',
      ],
      [
        'Dzejson włożył nowe *ubranie* i od rana przegląda się w każdej witrynie.',
        'Джейсон надел новый наряд и с утра смотрится в каждую витрину.',
        'Dzejson put on a new outfit and has been admiring himself in every shop window since morning.',
      ],
    ],
    [
      ['*ubranie* na zmianę', 'сменная одежда', 'a change of clothes'],
      ['*ubranie* robocze', 'рабочая одежда', 'work clothes'],
    ],
    [
      'Ubranie – одежда, а «уборка» – sprzątanie. Ubierać choinkę – наряжать ёлку.',
      'Ubranie means clothes. Tidying up is sprzątanie.',
    ]
  ),
  rzeka: page(
    [
      'Duża woda, która cały czas płynie w jedną stronę, aż do morza.',
      'Большая вода, которая всё время течёт в одну сторону, до самого моря.',
      'A large stretch of water that keeps flowing one way, all the way to the sea.',
    ],
    [
      ['nad *rzeką*', 'у реки', 'by the river'],
      ['kąpać się w *rzece*', 'купаться в реке', 'to swim in the river'],
      ['przepłynąć *rzekę*', 'переплыть реку', 'to swim across a river'],
      ['brzeg *rzeki*', 'берег реки', 'a river bank'],
      ['polskie *rzeki*', 'польские реки', 'Polish rivers'],
    ],
    [
      [
        'W niedzielę jedziemy na rowerach wzdłuż *rzeki*, aż do promu.',
        'В воскресенье поедем на велосипедах вдоль реки до самого парома.',
        'On Sunday we’re cycling along the river as far as the ferry.',
      ],
      [
        'Pan Rudek łowi ryby w *rzece*, a najchętniej łowi ciszę.',
        'Рудек ловит в реке рыбу, а охотнее всего ловит тишину.',
        'Rudek fishes in the river, though what he likes catching best is silence.',
      ],
      [
        'Wisła to najdłuższa *rzeka* w Polsce.',
        'Висла – самая длинная река в Польше.',
        'The Vistula is the longest river in Poland.',
      ],
    ],
    [
      ['pójść nad *rzekę*', 'пойти на реку', 'to go down to the river'],
      ['w górę *rzeki*', 'вверх по реке', 'upriver'],
    ],
    [
      '«Пойти на реку» – iść nad rzekę (nad + винительный), а «сидеть у реки» – siedzieć nad rzeką.',
      'Going to the river is nad rzekę, being by it is nad rzeką.',
    ]
  ),
  papier: page(
    [
      'To, na czym się pisze i drukuje. Papiery to też dokumenty.',
      'То, на чём пишут и печатают. А papiery в разговоре – это ещё и документы.',
      'What you write and print on. In the plural it can also mean documents.',
    ],
    [
      ['kartka *papieru*', 'лист бумаги', 'a sheet of paper'],
      ['zapisać na *papierze*', 'записать на бумаге', 'to write down on paper'],
      ['stos *papierów*', 'кипа бумаг', 'a pile of papers'],
      ['owinąć *papierem*', 'завернуть в бумагу', 'to wrap in paper'],
      ['*papier* toaletowy', 'туалетная бумага', 'toilet paper'],
    ],
    [
      [
        'Muszę w końcu uporządkować *papiery*, zanim same zajmą drugi pokój.',
        'Надо наконец разобрать бумаги, пока они сами не заняли вторую комнату.',
        'I must sort out my papers before they take over the second room.',
      ],
      [
        'Proszę wrzucić *papier* do niebieskiego pojemnika.',
        'Бросьте, пожалуйста, бумагу в синий контейнер.',
        'Please put paper in the blue bin.',
      ],
      [
        'Na *papierze* plan remontu był piękny, w łazience już mniej.',
        'На бумаге план ремонта был прекрасен, в ванной уже не очень.',
        'On paper the renovation plan was lovely, in the bathroom rather less so.',
      ],
    ],
    [
      ['*papier* do pieczenia', 'бумага для выпечки', 'baking paper'],
      ['tylko na *papierze*', 'только на бумаге', 'only on paper'],
    ],
    [
      'Papiery в разговоре – и документы: mam na to papiery – «у меня есть на это документы».',
      'Colloquially papiery also means documents: mam na to papiery, I’ve got the papers to prove it.',
    ]
  ),
  medyczny: page(
    [
      'Związany z leczeniem i pracą lekarzy.',
      'Всё, что связано с лечением и работой врачей.',
      'To do with treating people and with the work of doctors.',
    ],
    [
      ['sprzęt *medyczny*', 'медицинское оборудование', 'medical equipment'],
      ['pomoc *medyczna*', 'медицинская помощь', 'medical help'],
      ['badania *medyczne*', 'медицинские обследования', 'medical tests'],
      ['dokumentacja *medyczna*', 'медицинская карта', 'medical records'],
      ['w sklepie *medycznym*', 'в магазине медтоваров', 'in a medical supplies shop'],
    ],
    [
      [
        'Studia *medyczne* są trudne, a prawdziwa nauka zaczyna się dopiero po nich.',
        'Учиться на врача трудно, а настоящая учёба начинается только потом.',
        'Medical school is hard, and the real learning only begins after it.',
      ],
      [
        'Czy ma pani przy sobie dokumentację *medyczną* z poprzedniej przychodni?',
        'У вас с собой медицинские документы из прошлой поликлиники?',
        'Do you have your medical records from the previous clinic with you?',
      ],
      [
        'Profesor przeczytał artykuł *medyczny* i od rana ma wszystkie objawy.',
        'Профессор прочитал медицинскую статью, и с утра у него все симптомы.',
        'The professor read a medical article and has had all the symptoms since morning.',
      ],
    ],
    [
      ['opieka *medyczna*', 'медицинское обслуживание', 'medical care'],
      ['pakiet *medyczny*', 'медстраховка от работодателя', 'a private health package'],
    ],
    [
      'Справка от врача – обычно zaświadczenie lekarskie, осмотр – badanie lekarskie, не medyczne.',
      'A doctor’s certificate is usually zaświadczenie lekarskie, not medyczne.',
    ]
  ),
  określić: page(
    [
      'Powiedzieć dokładnie, jakie coś jest, ile, gdzie albo kiedy.',
      'Сказать точно, что это такое, сколько, где или когда.',
      'To say exactly what something is, how much, where or when.',
    ],
    [
      ['trudno *określić*', 'трудно сказать точно', 'hard to say'],
      ['*określ* swój cel', 'сформулируй свою цель', 'define your goal'],
      [
        'umowa *określa* wysokość czynszu',
        'в договоре указан размер арендной платы',
        'the contract states the rent',
      ],
      ['termin *określimy* później', 'срок назначим позже', 'we’ll set the date later'],
      [
        '*określiła* go jednym słowem',
        'она описала его одним словом',
        'she summed him up in one word',
      ],
    ],
    [
      [
        'W formularzu trzeba *określić* cel pobytu w Polsce.',
        'В анкете нужно указать цель пребывания в Польше.',
        'The form asks you to state the purpose of your stay in Poland.',
      ],
      [
        'Profesor *określił* swój bałagan jako system, którego nikt jeszcze nie zrozumiał.',
        'Профессор назвал свой беспорядок системой, которую пока никто не понял.',
        'The professor described his mess as a system that nobody has understood yet.',
      ],
      [
        'Mechanik nie umiał *określić*, co stuka, więc stuknął sam i pokiwał głową.',
        'Механик не смог понять, что стучит, поэтому постучал сам и покивал.',
        'The mechanic couldn’t tell what was knocking, so he knocked himself and nodded.',
      ],
    ],
    [
      ['*określić* termin', 'назначить срок', 'to set a date'],
      ['bliżej *określić*', 'уточнить', 'to specify more closely'],
    ],
    [
      '«Определить» – określić, а «определиться, решиться» – zdecydować się.',
      'Określić is to define or state. “To make up your mind” is zdecydować się.',
    ]
  ),
  prosto: page(
    [
      'Bez skręcania. Także: łatwo, zrozumiale, albo od razu z jednego miejsca.',
      'Никуда не сворачивая. А ещё понятно, без сложностей, или сразу откуда-то куда-то.',
      'Without turning. Also in an easy, clear way, or directly from one place to another.',
    ],
    [
      ['stój *prosto*', 'стой ровно', 'stand up straight'],
      ['wracam *prosto* z pracy', 'я прямо с работы', 'I’m coming straight from work'],
      ['mów *prosto* z mostu', 'говори прямо, без обиняков', 'say it straight out'],
      ['wytłumacz to *prosto*', 'объясни это попроще', 'explain it in simple terms'],
      ['łatwo i *prosto*', 'легко и просто', 'quick and easy'],
    ],
    [
      [
        'Po pracy pojechałam *prosto* do domu, a w domu poszłam prosto na kanapę.',
        'После работы я поехала прямо домой, а дома пошла прямо на диван.',
        'I went straight home after work, and once home, straight to the sofa.',
      ],
      [
        'Profesor umie wytłumaczyć wszystko *prosto*, tylko potrzebuje na to dwóch godzin.',
        'Профессор умеет всё объяснить просто, только на это ему нужно два часа.',
        'The professor can explain anything simply, he just needs two hours to do it.',
      ],
      [
        'Obraz wisi *prosto*, to ściana jest krzywa.',
        'Картина висит ровно, это стена кривая.',
        'The picture is hanging straight, it’s the wall that’s crooked.',
      ],
    ],
    [
      ['*prosto* w oczy', 'прямо в глаза', 'straight in the eye'],
      ['po *prostu*', 'просто-напросто', 'simply, just'],
    ],
    [
      '«Я просто спросил» – po prostu или tylko, не prosto. Prosto – это про направление или понятную речь.',
      '“I just asked” takes po prostu or tylko. Prosto is about direction or clear speech.',
    ]
  ),
  przyczyna: page(
    [
      'To, przez co coś się stało.',
      'То, из-за чего что-то случилось.',
      'The thing that made something happen.',
    ],
    [
      ['z *przyczyn* technicznych', 'по техническим причинам', 'for technical reasons'],
      ['szukać *przyczyny*', 'искать причину', 'to look for the cause'],
      ['ustalić *przyczynę* awarii', 'выяснить причину поломки', 'to find out why it broke down'],
      ['być *przyczyną* kłopotów', 'быть причиной неприятностей', 'to be the cause of trouble'],
      ['*przyczyny* i skutki', 'причины и следствия', 'causes and effects'],
    ],
    [
      [
        'Kino jest dziś nieczynne z *przyczyn* technicznych, czyli zepsuła się maszyna do popcornu.',
        'Кинотеатр сегодня закрыт по техническим причинам: сломался аппарат для попкорна.',
        'The cinema is closed today for technical reasons, namely the popcorn machine has broken down.',
      ],
      [
        'Lekarz pytał, czy znam *przyczynę* mojego zmęczenia. Znam, ma dwa lata i nie śpi.',
        'Врач спросил, знаю ли я причину своей усталости. Знаю: ей два года, и она не спит.',
        'The doctor asked if I knew why I was so tired. I do: the reason is two years old and doesn’t sleep.',
      ],
      [
        'Hydraulik szybko znalazł *przyczynę* przecieku.',
        'Сантехник быстро нашёл причину протечки.',
        'The plumber quickly found the cause of the leak.',
      ],
    ],
    [
      ['*przyczyna* wypadku', 'причина аварии', 'the cause of the accident'],
      ['z tej *przyczyny*', 'по этой причине', 'for this reason'],
    ],
    [
      'В разговоре чаще powód: z jakiego powodu? Przyczyna – это то, что вызвало событие: przyczyna awarii, przyczyna wypadku.',
      'In conversation Poles more often say powód. Przyczyna is what made an event happen: przyczyna awarii.',
    ]
  ),
  pociąg: page(
    [
      'Wagony, które jadą po torach jeden za drugim.',
      'Вагоны, которые едут по рельсам друг за другом.',
      'Carriages running on rails one behind another.',
    ],
    [
      ['jechać *pociągiem*', 'ехать на поезде', 'to go by train'],
      ['czekać na *pociąg*', 'ждать поезд', 'to wait for a train'],
      ['w *pociągu*', 'в поезде', 'on the train'],
      ['rozkład jazdy *pociągów*', 'расписание поездов', 'the train timetable'],
      ['nocne *pociągi* nad morze', 'ночные поезда к морю', 'night trains to the seaside'],
    ],
    [
      [
        'O której mamy *pociąg* do Krakowa?',
        'Во сколько у нас поезд в Краков?',
        'What time is our train to Kraków?',
      ],
      [
        'W *pociągu* ktoś zawsze je jajko na twardo i jest z tego bardzo zadowolony.',
        'В поезде всегда кто-нибудь ест крутое яйцо и очень этим доволен.',
        'On a train there is always somebody eating a hard-boiled egg and very pleased about it.',
      ],
      [
        'Spóźniłam się na *pociąg* o minutę, a on spóźnia się zwykle o dwadzieścia.',
        'Я опоздала на поезд на минуту, а он обычно опаздывает на двадцать.',
        'I missed the train by a minute, and it is usually twenty late.',
      ],
    ],
    [
      ['złapać *pociąg*', 'успеть на поезд', 'to catch a train'],
      ['*pociąg* pospieszny', 'скорый поезд', 'a fast train'],
    ],
    [
      '«Опоздать на поезд» – spóźnić się na pociąg. «Ехать поездом» – pociągiem, без na.',
      'To miss a train is spóźnić się na pociąg; to go by train is jechać pociągiem.',
    ]
  ),
  nieźle: page(
    [
      'Całkiem dobrze, czasem nawet lepiej, niż ktoś myślał.',
      'Вполне хорошо, иногда даже лучше, чем ожидали.',
      'Quite well, sometimes better than expected.',
    ],
    [
      ['*nieźle* mówisz po polsku', 'ты неплохо говоришь по-польски', 'your Polish is pretty good'],
      ['*nieźle* zarabiać', 'неплохо зарабатывать', 'to earn good money'],
      ['to *nieźle* brzmi', 'звучит неплохо', 'that sounds good'],
      ['*nieźle* się ubawiliśmy', 'мы здорово повеселились', 'we had a great time'],
      ['*nieźle* zmarzłem', 'я порядком замёрз', 'I got pretty cold'],
    ],
    [
      [
        'Jak się masz? *Nieźle*, tylko chce mi się spać.',
        'Как дела? Неплохо, только спать хочется.',
        'How are you? Not bad, just sleepy.',
      ],
      [
        'Dzejson *nieźle* tańczy, tylko parkiet musi być pusty.',
        'Джейсон неплохо танцует, только танцпол должен быть пустым.',
        'Dzejson is a pretty good dancer, he just needs an empty floor.',
      ],
      [
        'Po tej wycieczce w góry *nieźle* bolą mnie nogi.',
        'После этого похода в горы у меня здорово болят ноги.',
        'My legs ache quite a lot after that trip to the mountains.',
      ],
    ],
    [
      ['całkiem *nieźle*', 'вполне неплохо', 'really not bad'],
      ['*nieźle* jak na początek', 'неплохо для начала', 'not bad for a start'],
    ],
    [
      'В разговоре nieźle – ещё и «здорово, сильно»: nieźle zmokłem – я здорово промок.',
      'Colloquially it also means “a lot, thoroughly”: nieźle zmokłem, I got really soaked.',
    ]
  ),
  obiad: page(
    [
      'Największy posiłek dnia, w Polsce po południu.',
      'Главная еда дня; в Польше его едят после полудня.',
      'The main meal of the day, eaten in Poland in the afternoon.',
    ],
    [
      ['gotować *obiad*', 'готовить обед', 'to cook dinner'],
      ['przy *obiedzie*', 'за обедом', 'over dinner'],
      ['przed *obiadem*', 'перед обедом', 'before dinner'],
      ['bez *obiadu*', 'без обеда', 'without dinner'],
      ['niedzielne *obiady* u babci', 'воскресные обеды у бабушки', 'Sunday dinners at granny’s'],
    ],
    [
      [
        'Co dziś jemy na *obiad*?',
        'Что у нас сегодня на обед?',
        'What are we having for dinner today?',
      ],
      [
        'Po niedzielnym *obiedzie* nikt nie jest w stanie wstać od stołu przez godzinę.',
        'После воскресного обеда никто не в силах встать из-за стола целый час.',
        'After Sunday dinner nobody can get up from the table for an hour.',
      ],
      [
        'Szarlotka zaprosiła nas na *obiad*, ale zaczęła od deseru.',
        'Шарлотка пригласила нас на обед, но начала с десерта.',
        'Szarlotka invited us to dinner but started with dessert.',
      ],
    ],
    [
      ['przerwa na *obiad*', 'обеденный перерыв', 'a lunch break'],
      ['*obiad* na wynos', 'обед навынос', 'a takeaway dinner'],
    ],
    [
      '«За обедом» – przy obiedzie. Горячий obiad многие едят только после работы, а перекус в полдень в офисе называют lunch.',
      'Obiad is the hot afternoon meal; a light midday bite is often called lunch.',
    ]
  ),
  mądry: page(
    [
      'Dużo rozumie i umie z tego dobrze korzystać.',
      'Многое понимает и умеет этим пользоваться с толком.',
      'Understands a lot and knows how to make good use of it.',
    ],
    [
      ['*mądra* decyzja', 'умное решение', 'a wise decision'],
      ['*mądry* pies', 'умный пёс', 'a clever dog'],
      ['słuchać *mądrych* ludzi', 'слушать умных людей', 'to listen to wise people'],
      ['*mądrzejszy* od brata', 'умнее брата', 'cleverer than his brother'],
      ['nie bądź taki *mądry*', 'не умничай', 'don’t be so clever'],
    ],
    [
      [
        'To bardzo *mądra* dziewczynka, ma pięć lat i już negocjuje porę spania.',
        'Это очень умная девочка: ей пять лет, а она уже торгуется о времени отбоя.',
        'She’s a very clever girl, five years old and already negotiating her bedtime.',
      ],
      [
        'To *mądry* pomysł, żeby kupić bilet przed długim weekendem.',
        'Это умная мысль – купить билет перед длинными выходными.',
        'It’s a smart idea to buy your ticket before the long weekend.',
      ],
      [
        'Rano jestem o wiele *mądrzejszy* niż wieczorem w sklepie z butami.',
        'Утром я гораздо умнее, чем вечером в обувном.',
        'I’m much wiser in the morning than in a shoe shop in the evening.',
      ],
    ],
    [
      ['*mądry* po szkodzie', 'задним умом крепок', 'wise after the event'],
      ['co *mądrego* powiesz?', 'что умного скажешь?', 'any words of wisdom?'],
    ],
    [
      'По-польски «умный» – mądry или inteligentny. Умничать – mądrzyć się.',
      'Mądry covers both clever and wise. A know-all who shows off mądrzy się.',
    ]
  ),
  pański: page(
    [
      'Należący do pana, z którym mówisz bardzo oficjalnie.',
      'Принадлежащий мужчине, к которому ты обращаешься на «вы», очень официально.',
      'Belonging to a man you are addressing very formally.',
    ],
    [
      ['*pański* wniosek', 'ваше заявление', 'your application'],
      ['czekamy na *pańską* odpowiedź', 'ждём вашего ответа', 'we await your reply'],
      ['w *pańskim* wieku', 'в вашем возрасте', 'at your age'],
      ['dzięki *pańskiej* pomocy', 'благодаря вашей помощи', 'thanks to your help'],
      ['*pańscy* goście już są', 'ваши гости уже здесь', 'your guests have arrived'],
    ],
    [
      [
        '*Pański* samochód blokuje dojazd do śmietnika.',
        'Ваша машина загораживает подъезд к мусорным бакам.',
        'Your car is blocking the way to the bins.',
      ],
      [
        'Z całym szacunkiem, *pańska* drzemka trwa już trzecią godzinę, panie Rudku.',
        'При всём уважении, Рудек, ваш тихий час идёт уже третий час.',
        'With all due respect, Rudek, your nap is now in its third hour.',
      ],
      [
        'Czy *pańskie* nazwisko pisze się przez jedno „n”?',
        'Ваша фамилия пишется с одной «н»?',
        'Is your surname spelt with one “n”?',
      ],
    ],
    [
      ['*pańskim* zdaniem', 'по-вашему', 'in your opinion'],
      ['na *pańską* prośbę', 'по вашей просьбе', 'at your request'],
    ],
    [
      'В обычной вежливой речи чаще говорят pana: pana portfel. Pański звучит книжно. Женщине – pani.',
      'In everyday speech pana is more common than pański. To a woman it is pani.',
    ]
  ),
  maszyna: page(
    [
      'Urządzenie, które wykonuje jakąś pracę za człowieka.',
      'Устройство, которое делает какую-то работу вместо человека.',
      'A device that does a job for a person.',
    ],
    [
      ['*maszyna* do szycia', 'швейная машинка', 'a sewing machine'],
      ['obsługiwać *maszynę*', 'работать на станке', 'to operate a machine'],
      ['pracować przy *maszynie*', 'работать за станком', 'to work at a machine'],
      ['hałas *maszyn*', 'шум станков', 'the noise of machinery'],
      ['pisany na *maszynie*', 'напечатанный на машинке', 'typewritten'],
    ],
    [
      [
        'Babcia ma starą *maszynę* do szycia, która działa lepiej niż nasz router.',
        'У бабушки старая швейная машинка, которая работает лучше нашего роутера.',
        'Granny has an old sewing machine that works better than our router.',
      ],
      [
        'Ta *maszyna* myje butelki i nakleja etykiety.',
        'Эта машина моет бутылки и наклеивает этикетки.',
        'This machine washes bottles and sticks labels on them.',
      ],
      [
        'Teodor wstaje, je i wychodzi jak dobrze naoliwiona *maszyna*.',
        'Теодор встаёт, ест и выходит, как хорошо смазанный механизм.',
        'Teodor gets up, eats and leaves like a well-oiled machine.',
      ],
    ],
    [
      ['*maszyna* budowlana', 'строительная техника', 'a construction machine'],
      ['nie jestem *maszyną*', 'я не робот', 'I’m not a machine'],
    ],
    [
      'Maszyna – не автомобиль: машина, на которой ездят, – samochód.',
      'Maszyna is a machine, not a car. A car is samochód.',
    ]
  ),
  oferować: page(
    [
      'Mówić, że możesz coś dać albo zrobić, często za pieniądze.',
      'Сообщать, что можешь что-то дать или сделать, часто за деньги.',
      'To say you can give or do something, often for money.',
    ],
    [
      ['*oferować* pomoc', 'предлагать помощь', 'to offer help'],
      ['hotel *oferuje* śniadania', 'в гостинице есть завтраки', 'the hotel offers breakfast'],
      ['co pan *oferuje*?', 'что вы предлагаете?', 'what are you offering?'],
      ['*zaoferowali* mi etat', 'мне предложили ставку', 'they offered me a full-time job'],
      ['firma *zaoferowała* podwyżkę', 'фирма предложила прибавку', 'the company offered a rise'],
    ],
    [
      [
        'Nasza biblioteka *oferuje* też filmy i gry planszowe.',
        'В нашей библиотеке есть ещё фильмы и настольные игры.',
        'Our library also offers films and board games.',
      ],
      [
        'Teodor *zaoferował*, że pomoże przy przeprowadzce, i przyniósł plan w trzech kolorach.',
        'Теодор предложил помочь с переездом и принёс план в трёх цветах.',
        'Teodor offered to help with the move and turned up with a plan in three colours.',
      ],
      [
        'Ile może pan *zaoferować* za ten rower bez dzwonka?',
        'Сколько вы можете предложить за этот велосипед без звонка?',
        'How much can you offer for this bike without a bell?',
      ],
    ],
    [
      ['*oferować* usługi', 'предлагать услуги', 'to offer services'],
      ['*oferować* zniżkę', 'предлагать скидку', 'to offer a discount'],
    ],
    [
      'Предложить идею или «пойдём в кино» – zaproponować. Oferować – о товаре, услуге, работе.',
      'Suggesting an idea is proponować; oferować is for goods, services and jobs.',
    ]
  ),
  zamordować: page(
    [
      'Celowo i przestępczo odebrać komuś życie. Słowo z wiadomości i kryminałów.',
      'Преднамеренно и преступно лишить кого-то жизни. Слово из новостей и детективов.',
      'To take somebody’s life on purpose and criminally. A word from the news and crime stories.',
    ],
    [
      ['*zamordować* człowieka', 'убить человека', 'to murder a person'],
      [
        'spiskowcy *zamordowali* cesarza',
        'заговорщики убили императора',
        'the plotters murdered the emperor',
      ],
      ['kto go *zamordował*?', 'кто его убил?', 'who murdered him?'],
      [
        'w czasie wojny *mordowali* cywilów',
        'на войне убивали мирных жителей',
        'civilians were murdered in the war',
      ],
      [
        'w filmie *mordują* bankiera',
        'в фильме убивают банкира',
        'in the film a banker is murdered',
      ],
    ],
    [
      [
        'W tym serialu już w pierwszym odcinku *mordują* głównego bohatera.',
        'В этом сериале главного героя убивают уже в первой серии.',
        'In this series the main character is murdered in the very first episode.',
      ],
      [
        'Na lekcji historii mówiliśmy o tym, jak w czasie wojny okupanci *mordowali* ludzi.',
        'На уроке истории мы говорили о том, как во время войны оккупанты убивали людей.',
        'In the history lesson we talked about how the occupiers murdered people during the war.',
      ],
      [
        'Sąd uznał, że oskarżony nie mógł nikogo *zamordować*, bo był wtedy w innym mieście.',
        'Суд решил, что обвиняемый не мог никого убить, потому что был тогда в другом городе.',
        'The court ruled that the accused could not have murdered anyone, as he was in another city then.',
      ],
    ],
    [
      ['brutalnie *zamordować*', 'жестоко убить', 'to murder brutally'],
      ['*zamordować* z zimną krwią', 'хладнокровно убить', 'to murder in cold blood'],
    ],
    [
      'Zabić – убить вообще, в том числе случайно; zamordować – только преступное, умышленное убийство.',
      'Zabić is to kill in any way; zamordować is only to murder.',
    ]
  ),
  rządzić: page(
    [
      'Mieć władzę nad krajem albo nad ludźmi i decydować, co mają robić.',
      'Иметь власть и решать, что делать другим или стране.',
      'To have the power and decide what others, or a country, will do.',
    ],
    [
      ['*rządzić* krajem', 'править страной', 'to govern a country'],
      ['partia, która *rządzi*', 'правящая партия', 'the ruling party'],
      ['nie *rządź* się!', 'не командуй!', 'stop bossing people around'],
      ['długo *rządził* miastem', 'он долго управлял городом', 'he ran the city for a long time'],
      ['*rządzimy* się sami', 'мы сами себе хозяева', 'we run our own affairs'],
    ],
    [
      [
        'Na lekcji mówiliśmy o królach, którzy *rządzili* Polską.',
        'На уроке мы говорили о королях, правивших Польшей.',
        'In class we talked about the kings who ruled Poland.',
      ],
      [
        'Teodor tylko pomaga, ale *rządzi* się, jakby to było jego wesele.',
        'Теодор всего лишь помогает, а командует так, будто это его свадьба.',
        'Teodor is only helping, yet he orders people about as if it were his wedding.',
      ],
      [
        'W biurze *rządzą* drukarka i ekspres do kawy. Reszta się dostosowuje.',
        'В офисе правят принтер и кофеварка. Остальные подстраиваются.',
        'The office is ruled by the printer and the coffee machine. Everybody else adapts.',
      ],
    ],
    [
      ['*rządzić* się', 'командовать, распоряжаться', 'to be bossy'],
      ['pieniądz *rządzi* światem', 'деньги правят миром', 'money rules the world'],
    ],
    [
      'Чем управлять – творительный: rządzić krajem. А rządzić się значит «командовать» с упрёком.',
      'What you rule goes in the instrumental: rządzić krajem. Rządzić się is to be bossy.',
    ]
  ),
  bilet: page(
    [
      'Kupujesz go, żeby jechać autobusem albo wejść do kina czy muzeum.',
      'Его покупают, чтобы ехать на автобусе или войти в кино или музей.',
      'You buy it to ride a bus or to get into a cinema or a museum.',
    ],
    [
      ['skasować *bilet*', 'закомпостировать билет', 'to validate a ticket'],
      ['nie ma już *biletów*', 'билетов больше нет', 'the tickets are sold out'],
      ['zapłacić za *bilety*', 'заплатить за билеты', 'to pay for the tickets'],
      ['kolejka po *bilety*', 'очередь за билетами', 'a queue for tickets'],
      ['na *bilecie* jest godzina', 'на билете указано время', 'the time is on the ticket'],
    ],
    [
      [
        'Poproszę dwa *bilety* normalne i jeden ulgowy.',
        'Два взрослых билета и один льготный, пожалуйста.',
        'Two full-price tickets and one concession, please.',
      ],
      [
        'Kupiłam *bilet* przez telefon, a potem telefon się rozładował, akurat przy kontrolerze.',
        'Я купила билет через телефон, а потом телефон разрядился, как раз при контролёре.',
        'I bought a ticket on my phone, and then the phone died, right in front of the inspector.',
      ],
      [
        'Z tym *biletem* możesz jeździć wszystkimi tramwajami przez cały dzień.',
        'С этим билетом можно весь день ездить на любых трамваях.',
        'With this ticket you can ride any tram all day.',
      ],
    ],
    [
      ['*bilet* miesięczny', 'проездной на месяц', 'a monthly pass'],
      ['*bilet* w obie strony', 'билет туда и обратно', 'a return ticket'],
    ],
    [
      'Skasować bilet – прокомпостировать, а не «отменить». Льготный билет – bilet ulgowy, полный – normalny.',
      'Skasować bilet means to validate it, not to cancel it. A concession is bilet ulgowy.',
    ]
  ),
  obszar: page(
    [
      'Duży kawałek ziemi albo dziedzina, czyli to, czym się ktoś zajmuje.',
      'Большой участок земли, а в переносном смысле – сфера, которой кто-то занимается.',
      'A large piece of land, or a field that somebody deals with.',
    ],
    [
      ['na dużym *obszarze*', 'на большой территории', 'over a wide area'],
      ['*obszar* chroniony', 'охраняемая территория', 'a protected area'],
      ['poza *obszarem* miasta', 'за чертой города', 'outside the city area'],
      ['granice tego *obszaru*', 'границы этой территории', 'the borders of this area'],
      ['w różnych *obszarach* życia', 'в разных сферах жизни', 'in various areas of life'],
    ],
    [
      [
        'Na dużym *obszarze* kraju będzie jutro padać.',
        'Завтра дождь пройдёт на большей части страны.',
        'It will rain tomorrow over a large part of the country.',
      ],
      [
        'Jesteśmy na *obszarze* bez zasięgu, więc wreszcie możemy porozmawiać.',
        'Мы в зоне без связи, так что наконец-то можно поговорить.',
        'We’re in an area with no signal, so at last we can talk.',
      ],
      [
        'Gotowanie to *obszar*, w którym mam jeszcze bardzo dużo do odkrycia.',
        'Готовка – это область, в которой мне ещё многое предстоит открыть.',
        'Cooking is an area where I still have a great deal to discover.',
      ],
    ],
    [
      ['*obszar* zabudowany', 'населённый пункт', 'a built-up area'],
      ['*obszary* wiejskie', 'сельская местность', 'rural areas'],
    ],
    [
      '«Область» как регион Польши – województwo. «В области медицины» – w dziedzinie medycyny.',
      'A Polish administrative region is a województwo; a field of study is a dziedzina.',
    ]
  ),
  zdrowy: page(
    [
      'Ktoś, komu nic nie dolega, albo coś, co dobrze działa na ciało.',
      'Тот, у кого ничего не болит, или то, что полезно для организма.',
      'Somebody with nothing wrong with them, or something that does your body good.',
    ],
    [
      ['*zdrowa* żywność', 'здоровая пища', 'healthy food'],
      ['cały i *zdrowy*', 'цел и невредим', 'safe and sound'],
      ['*zdrowy* rozsądek', 'здравый смысл', 'common sense'],
      [
        '*zdrowych* i spokojnych świąt!',
        'здоровья и спокойных праздников!',
        'have a healthy and peaceful holiday!',
      ],
      [
        'karp jest *zdrowszy* niż parówka',
        'карп полезнее сосиски',
        'carp is healthier than a sausage',
      ],
    ],
    [
      [
        'Dziecko urodziło się *zdrowe* i od razu głośno to ogłosiło.',
        'Ребёнок родился здоровым и сразу громко об этом объявил.',
        'The baby was born healthy and immediately announced it loudly.',
      ],
      [
        'Spacer przed snem to *zdrowy* zwyczaj.',
        'Прогулка перед сном – полезная привычка.',
        'A walk before bed is a healthy habit.',
      ],
      [
        'Pan Rudek uważa, że sen jest *zdrowszy* od biegania, i nikt nie śmie z nim dyskutować.',
        'Рудек считает, что спать полезнее, чем бегать, и спорить с ним никто не решается.',
        'Rudek believes sleeping is healthier than jogging, and nobody dares to argue.',
      ],
    ],
    [
      ['*zdrowy* jak ryba', 'здоров как бык', 'as fit as a fiddle'],
      ['*zdrowy* tryb życia', 'здоровый образ жизни', 'a healthy lifestyle'],
    ],
    [
      'Здоров как бык – zdrów (или zdrowy) jak ryba. Будь здоров после чиха – na zdrowie.',
      'The Polish simile is zdrowy jak ryba, “healthy as a fish”.',
    ]
  ),
  komórka: page(
    [
      'Telefon w kieszeni, mały schowek albo najmniejsza część żywego organizmu.',
      'Мобильный телефон, маленький чулан или мельчайшая часть живого организма.',
      'A mobile phone, a small storeroom or the smallest part of a living thing.',
    ],
    [
      ['numer *komórki*', 'номер мобильного', 'a mobile number'],
      ['zadzwoń na *komórkę*', 'позвони на мобильный', 'ring my mobile'],
      ['bawić się *komórką*', 'сидеть в телефоне', 'to fiddle with your mobile'],
      ['*komórki* nerwowe', 'нервные клетки', 'nerve cells'],
      ['w *komórce* nie ma miejsca', 'в кладовке нет места', 'there’s no room in the shed'],
    ],
    [
      [
        'Proszę wyciszyć *komórki*, zaraz zaczynamy przedstawienie.',
        'Пожалуйста, выключите звук на телефонах, спектакль начинается.',
        'Please silence your phones, the performance is about to start.',
      ],
      [
        'Teodor ma w *komórce* osobny budzik na każdy rodzaj śmieci.',
        'У Теодора в телефоне отдельный будильник на каждый вид мусора.',
        'Teodor has a separate alarm on his phone for each kind of rubbish.',
      ],
      [
        'Na biologii oglądaliśmy *komórkę* cebuli pod mikroskopem.',
        'На биологии мы разглядывали клетку лука под микроскопом.',
        'In biology we looked at an onion cell under a microscope.',
      ],
    ],
    [
      ['*komórka* w tabeli', 'ячейка таблицы', 'a table cell'],
      ['*komórka* lokatorska', 'кладовка в доме', 'a tenant’s storage room'],
    ],
    [
      'Клетка для птицы или зверя – klatka, а клетка тела – komórka.',
      'A cage is klatka; a biological cell is komórka.',
    ]
  ),
  cud: page(
    [
      'Coś niezwykłego, w co trudno uwierzyć, bo nie powinno się udać.',
      'Что-то невероятное, чего по всем расчётам не должно было случиться.',
      'Something amazing that by rights should never have happened.',
    ],
    [
      ['*cudem* zdążyłem', 'я чудом успел', 'I made it by a miracle'],
      ['liczyć na *cud*', 'надеяться на чудо', 'to hope for a miracle'],
      ['siedem *cudów* świata', 'семь чудес света', 'the seven wonders of the world'],
      ['*cuda* się zdarzają', 'чудеса случаются', 'miracles happen'],
      ['opowiadać *cuda* o kimś', 'рассказывать чудеса о ком-то', 'to tell marvels about somebody'],
    ],
    [
      [
        'Zdążyliśmy na prom tylko *cudem*.',
        'Мы успели на паром только чудом.',
        'It was a miracle that we caught the ferry.',
      ],
      [
        'Ta maść działa *cuda*, przynajmniej tak twierdzi ulotka.',
        'Эта мазь творит чудеса, по крайней мере так утверждает листовка.',
        'This ointment works wonders, or so the leaflet claims.',
      ],
      [
        'Szarlotka upiekła tort, *cud* cukierniczy, i teraz nikt nie chce go pierwszy pokroić.',
        'Шарлотка испекла торт, чудо кондитерского искусства, и теперь никто не хочет резать его первым.',
        'Szarlotka has baked a cake, a marvel of confectionery, and nobody wants to be the first to cut it.',
      ],
    ],
    [
      ['*cud*, że …', 'чудо, что …', 'it’s a wonder that …'],
      ['jakimś *cudem*', 'каким-то чудом', 'by some miracle'],
    ],
    [
      'Мн. число cuda, а не «cudy»: działać cuda – творить чудеса.',
      'The plural is cuda: działać cuda, to work wonders.',
    ]
  ),
  przyjemność: page(
    [
      'Miłe uczucie, kiedy coś ci się podoba i dobrze ci z tym.',
      'Приятное чувство, когда что-то тебе нравится и тебе с этим хорошо.',
      'The nice feeling when you enjoy something.',
    ],
    [
      ['z *przyjemnością*', 'с удовольствием', 'with pleasure'],
      [
        'sprawić komuś *przyjemność*',
        'доставить кому-то удовольствие',
        'to give somebody pleasure',
      ],
      ['to żadna *przyjemność*', 'это никакое не удовольствие', 'that’s no fun at all'],
      ['czytać dla *przyjemności*', 'читать ради удовольствия', 'to read for pleasure'],
      ['małe *przyjemności*', 'маленькие радости', 'small pleasures'],
    ],
    [
      [
        'Z *przyjemnością* pomogę ci przy przeprowadzce, o ile nie masz pianina.',
        'С удовольствием помогу тебе с переездом, если у тебя нет пианино.',
        'I’ll gladly help you move, as long as you haven’t got a piano.',
      ],
      [
        'Mam *przyjemność* przedstawić naszą nową koleżankę.',
        'Имею удовольствие представить нашу новую коллегу.',
        'I have the pleasure of introducing our new colleague.',
      ],
      [
        'Gorąca herbata po spacerze to jedna z tych *przyjemności*, które nic nie kosztują.',
        'Горячий чай после прогулки – из тех радостей, что ничего не стоят.',
        'Hot tea after a walk is one of those pleasures that cost nothing.',
      ],
    ],
    [
      [
        'cała *przyjemność* po mojej stronie',
        'не стоит благодарности, мне только приятно',
        'the pleasure is all mine',
      ],
      ['szukać *przyjemności*', 'искать удовольствия', 'to seek pleasure'],
    ]
  ),
  rodzinny: page(
    [
      'Związany z rodziną albo z miejscem, z którego pochodzisz.',
      'Связанный с семьёй или с местом, откуда ты родом.',
      'To do with your family or the place you come from.',
    ],
    [
      ['*rodzinne* miasto', 'родной город', 'your home town'],
      ['lekarz *rodzinny*', 'семейный врач', 'a family doctor'],
      ['firma *rodzinna*', 'семейная фирма', 'a family business'],
      ['w *rodzinnym* gronie', 'в кругу семьи', 'among your family'],
      [
        'zdjęcia z *rodzinnych* spotkań',
        'фото с семейных встреч',
        'photos from family get-togethers',
      ],
    ],
    [
      [
        'Lekarz *rodzinny* przyjmuje dziś do osiemnastej.',
        'Семейный врач сегодня принимает до шести вечера.',
        'The family doctor sees patients until six today.',
      ],
      [
        'W każdym *rodzinnym* albumie jest ktoś, kogo nikt nie umie nazwać.',
        'В каждом семейном альбоме есть кто-то, кого никто не может опознать.',
        'Every family album has someone in it whom nobody can name.',
      ],
      [
        'Karolina pojechała do *rodzinnego* miasteczka i od razu zapytano ją, kiedy ślub.',
        'Каролина съездила в родной городок, и там её сразу спросили, когда свадьба.',
        'Karolina visited her home town and was immediately asked when the wedding would be.',
      ],
    ],
    [
      ['*rodzinna* atmosfera', 'семейная атмосфера', 'a family atmosphere'],
      ['zasiłek *rodzinny*', 'семейное пособие', 'family allowance'],
    ],
    [
      '«Родной город» – rodzinne miasto. Ojczysty – о языке и стране: język ojczysty.',
      'A native language is język ojczysty; a home town is rodzinne miasto.',
    ]
  ),
  cicho: page(
    [
      'Tak, że prawie nic nie słychać.',
      'Так, что почти ничего не слышно.',
      'So that hardly anything can be heard.',
    ],
    [
      ['mów *cicho*', 'говори тихо', 'speak quietly'],
      ['siedź *cicho*', 'сиди тихо', 'keep quiet'],
      ['*cicho*, proszę!', 'тише, пожалуйста!', 'quiet, please!'],
      ['w domu jest *cicho*', 'дома тихо', 'the house is quiet'],
      ['*cicho* jak makiem zasiał', 'тихо, муха не пролетит', 'so quiet you could hear a pin drop'],
    ],
    [
      [
        'Zamknij drzwi *cicho*, pan Rudek drzemie.',
        'Закрой дверь тихо, Рудек дремлет.',
        'Close the door quietly, Rudek is having a nap.',
      ],
      [
        'W bibliotece jest tak *cicho*, że słychać, jak burczy mi w brzuchu.',
        'В библиотеке так тихо, что слышно, как у меня урчит в животе.',
        'The library is so quiet that you can hear my stomach rumbling.',
      ],
      [
        'Siedziałam *cicho* na zebraniu i dostałam najmniej zadań.',
        'Я тихонько сидела на собрании и получила меньше всех заданий.',
        'I kept quiet at the meeting and ended up with the fewest tasks.',
      ],
    ],
    [
      ['*cicho* bądź!', 'тихо ты!', 'be quiet!'],
      ['po *cichu*', 'тихонько, втихаря', 'quietly, on the quiet'],
    ],
    [
      '«Тише!» по-польски обычно Ciszej! или Cicho! А po cichu значит ещё и «тайком».',
      'Po cichu means both quietly and secretly.',
    ]
  ),
  uniwersytet: page(
    [
      'Uczelnia, na której po maturze studiuje się różne kierunki.',
      'Вуз, где после школы учатся по разным специальностям.',
      'A place where you study for a degree after leaving secondary school.',
    ],
    [
      ['studiować na *uniwersytecie*', 'учиться в университете', 'to study at university'],
      ['dostać się na *uniwersytet*', 'поступить в университет', 'to get into university'],
      ['biblioteka *uniwersytetu*', 'библиотека университета', 'the university library'],
      ['przed *uniwersytetem*', 'перед университетом', 'in front of the university'],
      ['polskie *uniwersytety*', 'польские университеты', 'Polish universities'],
    ],
    [
      [
        'Profesor pracuje na *uniwersytecie* tak długo, że pamięta jeszcze tablice z kredą.',
        'Профессор работает в университете так долго, что помнит ещё доски с мелом.',
        'The professor has worked at the university so long that he remembers blackboards and chalk.',
      ],
      [
        '*Uniwersytet* Jagielloński w Krakowie to najstarsza uczelnia w Polsce.',
        'Ягеллонский университет в Кракове – самый старый вуз в Польше.',
        'The Jagiellonian University in Kraków is the oldest university in Poland.',
      ],
      [
        'Babcia zapisała się na *uniwersytet* trzeciego wieku i teraz sama nie ma dla nas czasu.',
        'Бабушка записалась в университет для пожилых, и теперь у неё самой нет на нас времени.',
        'Granny has joined a university of the third age and now she is the one with no time for us.',
      ],
    ],
    [
      ['wykładać na *uniwersytecie*', 'преподавать в университете', 'to lecture at a university'],
      ['*uniwersytet* medyczny', 'медицинский университет', 'a medical university'],
    ],
    [
      '«В университете» – na uniwersytecie, с na, а не w.',
      'It takes na: na uniwersytecie, na uniwersytet.',
    ]
  ),
  kierować: page(
    [
      'Być szefem czegoś, prowadzić samochód albo wysłać kogoś dalej.',
      'Быть во главе чего-то, вести машину или отправить кого-то дальше, к другому.',
      'To be in charge of something, to drive, or to send somebody on to someone else.',
    ],
    [
      ['*kierować* firmą', 'руководить фирмой', 'to run a company'],
      [
        'proszę się *kierować* do wyjścia',
        'пройдите, пожалуйста, к выходу',
        'please make your way to the exit',
      ],
      [
        '*skierowali* mnie do okienka obok',
        'меня отправили в соседнее окошко',
        'they sent me to the next window',
      ],
      ['kto *kieruje* samochodem?', 'кто за рулём?', 'who is driving the car?'],
      ['*kierowała* się sercem', 'она слушала своё сердце', 'she followed her heart'],
    ],
    [
      [
        'Kto teraz *kieruje* waszym działem?',
        'Кто сейчас руководит вашим отделом?',
        'Who is in charge of your department now?',
      ],
      [
        'Urzędnik *skierował* nas na drugie piętro, a z drugiego z powrotem na parter.',
        'Чиновник направил нас на третий этаж, а оттуда нас вернули на первый.',
        'The clerk sent us up to the second floor, and from there we were sent back down.',
      ],
      [
        'Przy wyborze mieszkania *kieruję* się głównie odległością od cukierni.',
        'Выбирая квартиру, я смотрю в основном на расстояние до кондитерской.',
        'When choosing a flat I mainly go by the distance to the cake shop.',
      ],
    ],
    [
      ['*kierować* ruchem', 'регулировать движение', 'to direct the traffic'],
      [
        '*kierować* pytanie do kogoś',
        'адресовать вопрос кому-то',
        'to address a question to somebody',
      ],
    ],
    [
      'Чем руководить – творительный: kierować zespołem. Kierować się do – идти куда-то.',
      'What you manage is in the instrumental: kierować zespołem. Kierować się do means to head towards.',
    ]
  ),
  efekt: page(
    [
      'To, co wychodzi z jakiejś pracy albo działania.',
      'То, что получается в итоге работы или действия.',
      'What comes out of some work or action.',
    ],
    [
      ['przynieść *efekty*', 'принести результаты', 'to bring results'],
      ['bez *efektu*', 'без толку', 'to no effect'],
      ['*efekt* cieplarniany', 'парниковый эффект', 'the greenhouse effect'],
      ['z dobrym *efektem*', 'с хорошим результатом', 'with good results'],
      ['*efekty* specjalne', 'спецэффекты', 'special effects'],
    ],
    [
      [
        'Dzwoniłam do spółdzielni pięć razy, ale bez *efektu*.',
        'Я пять раз звонила в кооператив, но без толку.',
        'I rang the housing co-op five times, but to no effect.',
      ],
      [
        '*Efekt* remontu przerósł nasze oczekiwania, a koszt jeszcze bardziej.',
        'Результат ремонта превзошёл наши ожидания, а расходы – тем более.',
        'The result of the renovation exceeded our expectations, and the cost exceeded them even more.',
      ],
      [
        'Film ma świetne *efekty* specjalne, tylko o fabule zapomniano.',
        'В фильме отличные спецэффекты, вот только про сюжет забыли.',
        'The film has great special effects, they just forgot about the plot.',
      ],
    ],
    [
      ['w *efekcie*', 'в итоге', 'as a result'],
      ['dać dobry *efekt*', 'дать хороший результат', 'to work well'],
    ],
    [
      '«В итоге» – w efekcie или w końcu. «Эффектный» – efektowny, а «эффективный» – обычно skuteczny.',
      'Efektowny means striking; effective is skuteczny.',
    ]
  ),
  diabeł: page(
    [
      'Postać z rogami z bajek i wierzeń. Często pada w powiedzonkach.',
      'Персонаж с рогами из сказок и поверий. Часто встречается в поговорках.',
      'A horned figure from tales and beliefs. It turns up in many sayings.',
    ],
    [
      ['*diabeł* z rogami', 'чёрт с рогами', 'a horned devil'],
      ['pakt z *diabłem*', 'сделка с дьяволом', 'a pact with the devil'],
      ['bajka o *diable*', 'сказка о чёрте', 'a tale about the devil'],
      ['idź do *diabła*!', 'иди к чёрту!', 'go to hell!'],
      ['tam, gdzie *diabeł* mówi dobranoc', 'у чёрта на куличках', 'in the back of beyond'],
    ],
    [
      [
        'W starych bajkach sprytny chłop zawsze potrafi oszukać *diabła*.',
        'В старых сказках хитрый крестьянин всегда умеет обмануть чёрта.',
        'In old tales a clever peasant can always trick the devil.',
      ],
      [
        'Nasza działka jest tam, gdzie *diabeł* mówi dobranoc, a autobus w ogóle się nie odzywa.',
        'Наша дача у чёрта на куличках, где даже автобус не ходит.',
        'Our allotment is in the back of beyond, where even the bus never calls.',
      ],
      [
        '*Diabeł* tkwi w szczegółach, dlatego czytam umowę do końca.',
        'Дьявол кроется в деталях, поэтому я читаю договор до конца.',
        'The devil is in the detail, which is why I read a contract to the end.',
      ],
    ],
    [
      ['*diabli* wiedzą', 'чёрт его знает', 'goodness knows'],
      ['co u *diabła*?', 'какого чёрта?', 'what the devil?'],
    ],
    [
      'Поляки говорят diabli wzięli – «накрылось»: diabli wzięli nasz urlop. Это разговорное.',
      'Diabli wzięli is colloquial for “that’s the end of it”.',
    ]
  ),
  cudowny: page(
    [
      'Tak dobry albo piękny, że aż trudno w to uwierzyć.',
      'Такой хороший или красивый, что даже не верится.',
      'So good or beautiful that it’s hard to believe.',
    ],
    [
      ['*cudowny* dzień', 'чудесный день', 'a wonderful day'],
      ['*cudowne* wakacje', 'замечательный отпуск', 'a marvellous holiday'],
      ['z *cudownym* widokiem', 'с чудесным видом', 'with a gorgeous view'],
      ['to nie jest *cudowny* lek', 'это не чудо-лекарство', 'it’s no miracle cure'],
      ['miała *cudowną* babcię', 'у неё была чудесная бабушка', 'she had a wonderful granny'],
    ],
    [
      [
        'Dziękujemy za *cudowny* wieczór, już dawno tak dobrze nie spaliśmy w teatrze.',
        'Спасибо за чудесный вечер, мы давно так хорошо не спали в театре.',
        'Thank you for a wonderful evening, we haven’t slept so well at the theatre for ages.',
      ],
      [
        'Z okna pensjonatu jest *cudowny* widok na góry.',
        'Из окна пансионата чудесный вид на горы.',
        'There’s a wonderful view of the mountains from the guesthouse window.',
      ],
      [
        'Bociana ma *cudowny* głos, szczególnie dobrze słychać to na parterze.',
        'У Бочаны чудесный голос, особенно хорошо это слышно на первом этаже.',
        'Bociana has a wonderful voice, you can hear it especially well on the ground floor.',
      ],
    ],
    [
      ['*cudowne* dziecko', 'вундеркинд', 'a child prodigy'],
      ['*cudowne* uczucie', 'прекрасное чувство', 'a wonderful feeling'],
    ]
  ),
  przyszły: page(
    [
      'Ten, który dopiero będzie.',
      'Тот, который ещё только будет.',
      'The one that is still to come.',
    ],
    [
      ['w *przyszłym* tygodniu', 'на следующей неделе', 'next week'],
      ['*przyszła* teściowa', 'будущая свекровь', 'a future mother-in-law'],
      ['od *przyszłego* miesiąca', 'со следующего месяца', 'from next month'],
      ['dla *przyszłych* pokoleń', 'для будущих поколений', 'for future generations'],
      ['w *przyszłe* wakacje', 'в следующие каникулы', 'next summer holidays'],
    ],
    [
      [
        'W *przyszłym* tygodniu mam egzamin, więc dziś posprzątam całą kuchnię.',
        'На следующей неделе у меня экзамен, поэтому сегодня я уберу всю кухню.',
        'I’ve got an exam next week, so today I’ll clean the whole kitchen.',
      ],
      [
        'Poznałem swoją *przyszłą* żonę w kolejce do okienka numer trzy.',
        'Я познакомился с будущей женой в очереди к окошку номер три.',
        'I met my future wife in the queue for window number three.',
      ],
      [
        'Umowa obowiązuje do końca maja *przyszłego* roku.',
        'Договор действует до конца мая следующего года.',
        'The contract is valid until the end of May next year.',
      ],
    ],
    [
      ['*przyszły* rok', 'следующий год', 'next year'],
      ['*przyszli* rodzice', 'будущие родители', 'parents-to-be'],
    ],
    [
      '«На следующей неделе» – w przyszłym tygodniu. Przyszli – это ещё и «они пришли».',
      'Przyszli is also the past of przyjść: “they came”.',
    ]
  ),
  głównie: page(
    [
      'Przede wszystkim to, choć nie tylko.',
      'Больше всего это, хотя и не только.',
      'Mostly this, though not only.',
    ],
    [
      ['czytam *głównie* kryminały', 'я читаю в основном детективы', 'I mostly read crime novels'],
      ['*głównie* dla dzieci', 'в основном для детей', 'mainly for children'],
      ['*głównie* w nocy', 'главным образом ночью', 'mainly at night'],
      ['chodzi *głównie* o pieniądze', 'дело в основном в деньгах', 'it’s mainly about money'],
    ],
    [
      [
        'Do tej kawiarni chodzą *głównie* studenci i ich laptopy.',
        'В это кафе ходят в основном студенты и их ноутбуки.',
        'This café is visited mainly by students and their laptops.',
      ],
      [
        'Uczę się polskiego *głównie* w tramwaju, z reklam i cudzych rozmów.',
        'Я учу польский в основном в трамвае, по рекламе и чужим разговорам.',
        'I learn Polish mainly on the tram, from adverts and other people’s conversations.',
      ],
      [
        'Sklep sprzedaje *głównie* meble, ale wszyscy przychodzą na klopsiki.',
        'Магазин продаёт в основном мебель, но все приходят ради тефтелей.',
        'The shop mainly sells furniture, but everyone comes for the meatballs.',
      ],
    ],
    [
      ['*głównie* dlatego, że …', 'в основном потому, что …', 'mainly because …'],
      ['*głównie* chodzi o to, żeby …', 'главное, чтобы …', 'the main thing is to …'],
    ]
  ),
  kosztować: page(
    [
      'Mówisz, ile trzeba za coś zapłacić albo ile ktoś przez to traci.',
      'Говорит, сколько за что-то нужно заплатить или во что это обходится.',
      'Says how much you have to pay for something, or what it takes out of you.',
    ],
    [
      ['ile to *kosztuje*?', 'сколько это стоит?', 'how much is it?'],
      [
        'bilety *kosztują* pięć złotych',
        'билеты стоят пять злотых',
        'the tickets cost five zlotys',
      ],
      [
        'remont *kosztował* majątek',
        'ремонт обошёлся в целое состояние',
        'the renovation cost a fortune',
      ],
      [
        'ta decyzja *kosztowała* mnie dużo nerwów',
        'это решение стоило мне многих нервов',
        'that decision cost me a lot of nerves',
      ],
      ['błędy *kosztowały* nas punkty', 'ошибки стоили нам очков', 'the mistakes cost us points'],
    ],
    [
      [
        'Ile *kosztuje* kawa na wynos?',
        'Сколько стоит кофе навынос?',
        'How much is a takeaway coffee?',
      ],
      [
        'Te buty *kosztowały* tyle, że chodzę w nich tylko po dywanie.',
        'Эти туфли стоили столько, что я хожу в них только по ковру.',
        'These shoes cost so much that I only walk on the carpet in them.',
      ],
      [
        'Uśmiech nic nie *kosztuje*, mówi sprzedawca i dolicza za torbę.',
        'Улыбка ничего не стоит, говорит продавец и берёт плату за пакет.',
        'A smile costs nothing, says the shop assistant and charges you for the bag.',
      ],
    ],
    [
      ['dużo *kosztować*', 'дорого стоить', 'to cost a lot'],
      ['*kosztować* majątek', 'стоить целое состояние', 'to cost a fortune'],
    ],
    [
      '«Стоить» о цене – kosztować, не stać. А «того стоит» – warto.',
      'Price takes kosztować. “It’s worth it” is warto.',
    ]
  ),
  rozkaz: page(
    [
      'Polecenie, którego trzeba posłuchać, zwłaszcza w wojsku.',
      'Распоряжение, которое обязательно выполнить, особенно в армии.',
      'A command that has to be obeyed, especially in the army.',
    ],
    [
      ['wydać *rozkaz*', 'отдать приказ', 'to give an order'],
      ['na *rozkaz* dowódcy', 'по приказу командира', 'on the commander’s orders'],
      ['słuchać *rozkazów*', 'слушаться приказов', 'to obey orders'],
      ['zgodnie z *rozkazem*', 'согласно приказу', 'as ordered'],
      ['bez *rozkazu* dowódcy', 'без приказа командира', 'without the commander’s order'],
    ],
    [
      [
        'W filmie kapitan wydaje *rozkaz* i wszyscy biegną, tylko nie wiadomo dokąd.',
        'В фильме капитан отдаёт приказ, и все бегут, непонятно только куда.',
        'In the film the captain gives an order and everyone runs, though nobody knows where to.',
      ],
      [
        'Żołnierze dostali *rozkaz*, żeby wrócić do bazy.',
        'Солдаты получили приказ вернуться на базу.',
        'The soldiers received an order to return to base.',
      ],
      [
        'Mój robot sprzątający nie słucha *rozkazów* i woli siedzieć pod kanapą.',
        'Мой робот-пылесос не слушается приказов и предпочитает сидеть под диваном.',
        'My robot vacuum doesn’t obey orders and prefers to sit under the sofa.',
      ],
    ],
    [
      ['na *rozkaz*!', 'есть! слушаюсь!', 'yes, sir!'],
      ['wykonać *rozkaz*', 'выполнить приказ', 'to carry out an order'],
    ],
    [
      'Заказ в кафе – zamówienie, не rozkaz. Приказ по организации – zarządzenie.',
      'An order in a café is zamówienie; rozkaz is only a command.',
    ]
  ),
  codziennie: page(
    ['Każdego dnia, bez wyjątku.', 'Каждый день, без исключений.', 'Every single day.'],
    [
      ['ćwiczę *codziennie*', 'я занимаюсь каждый день', 'I exercise every day'],
      ['prawie *codziennie*', 'почти каждый день', 'almost every day'],
      ['*codziennie* o ósmej', 'ежедневно в восемь', 'daily at eight'],
      ['nie *codziennie*', 'не каждый день', 'not every day'],
      ['otwarte *codziennie*', 'открыто ежедневно', 'open daily'],
    ],
    [
      [
        '*Codziennie* przed pracą wychodzę z psem, a on udaje zdziwienie.',
        'Каждый день перед работой я вывожу пса, а он делает удивлённый вид.',
        'Every day before work I take the dog out, and he acts surprised.',
      ],
      [
        'Czytaj po polsku *codziennie*, nawet jeśli to tylko napisy na soku.',
        'Читай по-польски каждый день, даже если это всего лишь надписи на пакете сока.',
        'Read in Polish every day, even if it’s only the label on the juice.',
      ],
      [
        'Nie *codziennie* ktoś przynosi do biura ciasto, więc wszyscy przyszli przed ósmą.',
        'Не каждый день кто-то приносит в офис пирог, поэтому все пришли раньше восьми.',
        'It isn’t every day that somebody brings a cake to the office, so everyone came before eight.',
      ],
    ],
    [
      ['*codziennie* rano', 'каждое утро', 'every morning'],
      ['*codziennie* od nowa', 'каждый день заново', 'afresh every day'],
    ],
    [
      'Прилагательное «ежедневный» – codzienny; codziennie – только наречие.',
      'The adjective is codzienny; codziennie is the adverb.',
    ]
  ),
  niewiele: page(
    [
      'Mało, mniej, niż by się chciało albo można było myśleć.',
      'Немного, меньше, чем хотелось бы или можно было подумать.',
      'Little or few, less than you might wish or expect.',
    ],
    [
      ['*niewiele* czasu', 'мало времени', 'not much time'],
      ['*niewielu* ludzi o tym wie', 'об этом мало кто знает', 'few people know about it'],
      ['pomóc *niewielu* osobom', 'помочь немногим людям', 'to help only a few people'],
      ['z *niewieloma* wyjątkami', 'за редкими исключениями', 'with few exceptions'],
      ['o *niewiele* droższy', 'ненамного дороже', 'only slightly more expensive'],
    ],
    [
      [
        'Z wykładu rozumiem *niewiele*, ale kiwam głową bardzo przekonująco.',
        'Из лекции я понимаю немного, но киваю очень убедительно.',
        'I don’t understand much of the lecture, but I nod very convincingly.',
      ],
      [
        'Mamy *niewiele* miejsca, więc stół składamy i chowamy za szafę.',
        'Места у нас мало, поэтому стол мы складываем и убираем за шкаф.',
        'We haven’t got much room, so we fold the table and put it behind the wardrobe.',
      ],
      [
        '*Niewiele* brakowało i spóźnilibyśmy się na własny ślub.',
        'Ещё чуть-чуть, и мы опоздали бы на собственную свадьбу.',
        'We very nearly missed our own wedding.',
      ],
    ],
    [
      ['*niewiele* brakowało', 'чуть не случилось', 'it was a close call'],
      ['*niewiele* myśląc', 'недолго думая', 'without a second thought'],
    ],
    [
      'После niewiele – родительный, а глагол в ед. числе: niewiele osób przyszło.',
      'It takes the genitive and a singular verb: niewiele osób przyszło.',
    ]
  ),
  kuchnia: page(
    [
      'Pokój, w którym się gotuje. Albo to, jak gotuje się w jakimś kraju.',
      'Комната, где готовят. А ещё то, как готовят в какой-то стране.',
      'The room you cook in. Also the way people cook in a particular country.',
    ],
    [
      ['siedzieć w *kuchni*', 'сидеть на кухне', 'to sit in the kitchen'],
      ['polska *kuchnia*', 'польская кухня', 'Polish cuisine'],
      ['zrobić remont *kuchni*', 'сделать ремонт на кухне', 'to redo the kitchen'],
      [
        'z *kuchnią* otwartą na salon',
        'с кухней, объединённой с гостиной',
        'with an open-plan kitchen',
      ],
      ['*kuchnie* świata', 'кухни мира', 'world cuisines'],
    ],
    [
      [
        'Kawalerka ma osobną *kuchnię*, tak małą, że lodówka stoi w przedpokoju.',
        'В однушке отдельная кухня, такая маленькая, что холодильник стоит в прихожей.',
        'The studio has a separate kitchen, so small that the fridge stands in the hall.',
      ],
      [
        'Czy lubisz włoską *kuchnię*?',
        'Тебе нравится итальянская кухня?',
        'Do you like Italian food?',
      ],
      [
        'Szarlotka zamknęła się w *kuchni* i prosi, żeby nie przeszkadzać przed sernikiem.',
        'Шарлотка закрылась на кухне и просит не мешать, пока не будет готов чизкейк.',
        'Szarlotka has shut herself in the kitchen and asks not to be disturbed until the cheesecake is done.',
      ],
    ],
    [
      ['*kuchnia* wegetariańska', 'вегетарианская кухня', 'vegetarian cooking'],
      ['*kuchnia* domowa', 'домашняя кухня', 'home cooking'],
    ],
    [
      '«На кухне» – w kuchni, не na. Плита – kuchenka, хотя в магазинах пишут и kuchnia: kuchnia gazowa.',
      'It is w kuchni, never “na”. The cooker is kuchenka, though shops also write kuchnia gazowa.',
    ]
  ),
  kwiat: page(
    [
      'Kolorowa część rośliny, która pachnie albo po prostu cieszy oko.',
      'Яркая часть растения, которая пахнет или просто радует глаз.',
      'The colourful part of a plant that smells nice or just looks good.',
    ],
    [
      ['podlać *kwiaty*', 'полить цветы', 'to water the flowers'],
      ['bukiet *kwiatów*', 'букет цветов', 'a bunch of flowers'],
      ['pszczoła na *kwiecie*', 'пчела на цветке', 'a bee on a flower'],
      ['wazon z *kwiatami*', 'ваза с цветами', 'a vase of flowers'],
      ['czerwony *kwiat*', 'красный цветок', 'a red flower'],
    ],
    [
      [
        'Czy możesz podlać *kwiaty*, kiedy będę na urlopie?',
        'Польёшь цветы, пока я буду в отпуске?',
        'Could you water the plants while I’m on holiday?',
      ],
      [
        'Teodor kupuje *kwiaty* zawsze w piątek, żeby nie musieć pamiętać o okazjach.',
        'Теодор всегда покупает цветы по пятницам, чтобы не помнить о поводах.',
        'Teodor always buys flowers on Fridays so that he doesn’t have to remember occasions.',
      ],
      [
        'Ten *kwiat* kwitnie raz do roku, akurat kiedy nas nie ma.',
        'Этот цветок цветёт раз в год, как раз когда нас нет дома.',
        'This flower blooms once a year, exactly when we’re away.',
      ],
    ],
    [
      ['*kwiaty* doniczkowe', 'комнатные растения', 'pot plants'],
      ['w *kwiecie* wieku', 'в расцвете сил', 'in the prime of life'],
    ],
    [
      'Цветы – kwiaty, а цвета – kolory. Комнатные растения поляки тоже называют kwiaty: podlać kwiaty.',
      'House plants are kwiaty too, even when nothing is in bloom: podlać kwiaty.',
    ]
  ),
  kłamstwo: page(
    [
      'Coś, co ktoś mówi, choć wie, że to nieprawda.',
      'То, что говорят, хотя знают, что это неправда.',
      'Something somebody says while knowing it isn’t true.',
    ],
    [
      ['to czyste *kłamstwo*', 'это чистая ложь', 'that’s a pure lie'],
      ['uwierzyć w *kłamstwo*', 'поверить лжи', 'to believe a lie'],
      ['przyłapać na *kłamstwie*', 'поймать на лжи', 'to catch somebody lying'],
      ['brzydzę się *kłamstwem*', 'мне противна ложь', 'I can’t stand lying'],
      ['same *kłamstwa*', 'сплошная ложь', 'nothing but lies'],
    ],
    [
      [
        '*Kłamstwo* ma krótkie nogi, a u nas w biurze także słabą pamięć.',
        'У лжи короткие ноги, а у нас в офисе ещё и плохая память.',
        'A lie has short legs, and in our office it has a poor memory too.',
      ],
      [
        'Nie wierzę, to na pewno jakieś *kłamstwo* z internetu.',
        'Не верю, это наверняка какая-то выдумка из интернета.',
        'I don’t believe it, it must be some made-up story from the internet.',
      ],
      [
        'Profesor przyłapał mnie na *kłamstwie*: chwaliłem jego książkę, której on jeszcze nie skończył pisać.',
        'Профессор поймал меня на лжи: я хвалил его книгу, которую он ещё не дописал.',
        'The professor caught me lying: I was praising a book he hadn’t finished writing yet.',
      ],
    ],
    [
      ['niewinne *kłamstwo*', 'невинная ложь', 'a white lie'],
      ['*kłamstwo* wyszło na jaw', 'обман раскрылся', 'the lie came out'],
    ],
    [
      '«Поймать на лжи» – przyłapać na kłamstwie (местный падеж). Врать – kłamać.',
      'To catch somebody lying is przyłapać na kłamstwie. The verb is kłamać.',
    ]
  ),
  mina: page(
    [
      'To, co widać na twarzy: radość, złość, zdziwienie.',
      'То, что видно на лице: радость, злость, удивление.',
      'What shows on a face: joy, anger, surprise.',
    ],
    [
      ['zrobić *minę*', 'скорчить рожицу', 'to pull a face'],
      ['kwaśna *mina*', 'кислая мина', 'a sour face'],
      ['z poważną *miną*', 'с серьёзным видом', 'with a straight face'],
      ['po jego *minie*', 'по его лицу', 'from the look on his face'],
      ['stroić *miny*', 'корчить рожи', 'to make funny faces'],
    ],
    [
      [
        'Nie rób takiej *miny*, to tylko jeden dzień bez telefonu.',
        'Не делай такое лицо, это всего один день без телефона.',
        'Don’t pull that face, it’s only one day without your phone.',
      ],
      [
        'Pan Rudek słuchał arii z *miną* człowieka, który czeka na przystanku w deszczu.',
        'Рудек слушал арию с лицом человека, ждущего на остановке под дождём.',
        'Rudek listened to the aria with the face of a man waiting at a bus stop in the rain.',
      ],
      [
        'Po *minie* szefowej widać, że raport wrócił z poprawkami.',
        'По лицу начальницы видно, что отчёт вернулся с правками.',
        'You can tell from the boss’s face that the report has come back with corrections.',
      ],
    ],
    [
      ['nadrabiać *miną*', 'бодриться, делать вид', 'to put a brave face on it'],
      ['*mina* mu zrzedła', 'у него вытянулось лицо', 'his face fell'],
    ],
    [
      'Mina – чаще «выражение лица», не только взрывное устройство.',
      'Mina usually means a facial expression, not only an explosive.',
    ]
  ),
  autobus: page(
    [
      'Duży pojazd, który wozi wielu ludzi po ulicach, według rozkładu.',
      'Большая машина, которая возит много людей по улицам по расписанию.',
      'A large vehicle that carries many people along the roads on a timetable.',
    ],
    [
      ['jechać *autobusem*', 'ехать на автобусе', 'to go by bus'],
      ['czekać na *autobus*', 'ждать автобус', 'to wait for the bus'],
      ['w *autobusie*', 'в автобусе', 'on the bus'],
      ['rozkład *autobusów*', 'расписание автобусов', 'the bus timetable'],
      ['nocne *autobusy*', 'ночные автобусы', 'night buses'],
    ],
    [
      [
        'Którym *autobusem* dojadę na lotnisko?',
        'Каким автобусом доехать до аэропорта?',
        'Which bus do I take to the airport?',
      ],
      [
        'W *autobusie* pełno, jedyne wolne miejsce zajmuje czyjaś torba.',
        'В автобусе битком, а на единственном свободном месте сидит чья-то сумка.',
        'The bus is packed, and the only free seat is taken by somebody’s bag.',
      ],
      [
        'Uciekł mi *autobus*, więc poszedłem pieszo i przyszedłem przed nim.',
        'Автобус ушёл без меня, я пошёл пешком и пришёл раньше него.',
        'I missed the bus, so I walked and got there before it did.',
      ],
    ],
    [
      ['*autobus* miejski', 'городской автобус', 'a city bus'],
      ['uciekł mi *autobus*', 'я упустил автобус', 'I missed the bus'],
    ],
    [
      '«На автобусе» – autobusem, без na. «В автобусе» – w autobusie.',
      'By bus is autobusem, without a preposition.',
    ]
  ),
  wyjątkowy: page(
    [
      'Inny niż zwykle, rzadki, czasem po prostu świetny.',
      'Не такой, как обычно, редкий, а иногда просто замечательный.',
      'Unlike the usual, rare, sometimes simply great.',
    ],
    [
      ['*wyjątkowy* prezent', 'особенный подарок', 'a special present'],
      ['w *wyjątkowych* sytuacjach', 'в исключительных случаях', 'in exceptional cases'],
      ['nic *wyjątkowego*', 'ничего особенного', 'nothing special'],
      ['jesteś *wyjątkową* osobą', 'ты особенный человек', 'you’re a special person'],
      ['*wyjątkowa* okazja', 'особый случай', 'a special occasion'],
    ],
    [
      [
        'Tylko dziś, *wyjątkowa* promocja, taka sama jak wczoraj i w piątek.',
        'Только сегодня – уникальная акция, точно такая же, как вчера и в пятницу.',
        'Today only: a unique offer, exactly the same as yesterday’s and Friday’s.',
      ],
      [
        'Masz *wyjątkowy* talent do wybierania najwolniejszej kolejki.',
        'У тебя исключительный талант выбирать самую медленную очередь.',
        'You have an exceptional talent for choosing the slowest queue.',
      ],
      [
        'Te talerze wyjmujemy tylko na *wyjątkowe* okazje. Na razie wciąż są jak nowe.',
        'Эти тарелки мы достаём только по особым случаям. Пока они как новые.',
        'We only take these plates out on special occasions. So far they’re still as good as new.',
      ],
    ],
    [
      ['*wyjątkowy* w swoim rodzaju', 'единственный в своём роде', 'one of a kind'],
      ['stan *wyjątkowy*', 'чрезвычайное положение', 'a state of emergency'],
    ],
    [
      'Wyjątek – исключение, wyjątkowo – «в виде исключения» или «на редкость»: wyjątkowo zimno.',
      'Wyjątkowo means both “for once” and “unusually”.',
    ]
  ),
  naturalny: page(
    [
      'Taki, jaki daje przyroda, albo taki, który nikogo nie dziwi.',
      'Такой, каким его даёт природа, или такой, что никого не удивляет.',
      'The way nature made it, or something that surprises nobody.',
    ],
    [
      ['*naturalne* składniki', 'натуральные ингредиенты', 'natural ingredients'],
      [
        'to *naturalne*, że się boisz',
        'то, что ты боишься, естественно',
        'it’s natural that you’re scared',
      ],
      ['jogurt *naturalny*', 'натуральный йогурт без добавок', 'plain yoghurt'],
      ['w *naturalnym* świetle', 'при естественном свете', 'in natural light'],
      ['*naturalna* blondynka', 'натуральная блондинка', 'a natural blonde'],
    ],
    [
      [
        'Weź mi jogurt *naturalny* i jakieś owoce.',
        'Возьми мне натуральный йогурт и каких-нибудь фруктов.',
        'Get me some plain yoghurt and a bit of fruit.',
      ],
      [
        'Proszę się uśmiechnąć w *naturalny* sposób, mówi fotograf i wszyscy sztywnieją.',
        'Улыбнитесь, пожалуйста, естественно, говорит фотограф, и все каменеют.',
        'Smile naturally, please, says the photographer, and everyone freezes.',
      ],
      [
        'Dzejson twierdzi, że to jego *naturalny* kolor, a na półce stoją trzy farby.',
        'Джейсон уверяет, что это его натуральный цвет, а на полке стоят три краски.',
        'Dzejson claims it’s his natural colour, while three bottles of dye stand on the shelf.',
      ],
    ],
    [
      ['*naturalny* odruch', 'естественная реакция', 'a natural reflex'],
      ['bogactwa *naturalne*', 'природные богатства', 'natural resources'],
    ],
    [
      '«Натуральный йогурт» – jogurt naturalny: прилагательное стоит после существительного.',
      'Jogurt naturalny: the adjective comes after the noun.',
    ]
  ),
  ucho: page(
    [
      'Tym się słyszy. Uchem nazywamy też uchwyt kubka czy torby.',
      'То, чем слышат. Ещё так называют ручку чашки или сумки.',
      'The thing you hear with. Also the handle of a mug or a bag.',
    ],
    [
      ['boli mnie *ucho*', 'у меня болит ухо', 'my ear hurts'],
      ['szepnąć do *ucha*', 'шепнуть на ухо', 'to whisper in somebody’s ear'],
      ['czerwone *uszy*', 'красные уши', 'red ears'],
      ['mieć słuchawki w *uszach*', 'быть в наушниках', 'to have earphones in'],
      ['od *ucha* do ucha', 'от уха до уха', 'from ear to ear'],
    ],
    [
      [
        'Dziecko uśmiecha się od *ucha* do ucha, więc coś już zniszczyło.',
        'Ребёнок улыбается от уха до уха, значит, что-то уже разбил.',
        'The child is grinning from ear to ear, so something has already been broken.',
      ],
      [
        'Załóż czapkę, bo *uszy* ci zmarzną.',
        'Надень шапку, а то уши замёрзнут.',
        'Put a hat on or your ears will freeze.',
      ],
      [
        'Pan Rudek puszcza mimo *uszu* wszystkie prośby o pożyczenie wiertarki.',
        'Рудек пропускает мимо ушей все просьбы одолжить дрель.',
        'Rudek turns a deaf ear to all requests to borrow his drill.',
      ],
    ],
    [
      ['puszczać mimo *uszu*', 'пропускать мимо ушей', 'to turn a deaf ear'],
      ['być po *uszy* w pracy', 'быть по уши в работе', 'to be up to your ears in work'],
    ],
    [
      'Мн. число особое: uszy, uszu, uszami. «Уши вянут» – uszy więdną.',
      'The plural is irregular: uszy, uszu, uszami.',
    ]
  ),
  urodziny: page(
    [
      'Dzień w roku, w którym kiedyś się urodziłeś. Zawsze w liczbie mnogiej.',
      'День, когда человек родился, раз в году. По-польски всегда во множественном числе.',
      'The day of the year on which you were born. It is always plural in Polish.',
    ],
    [
      ['mam dziś *urodziny*', 'у меня сегодня день рождения', 'it’s my birthday today'],
      ['prezent na *urodziny*', 'подарок на день рождения', 'a birthday present'],
      [
        'nie pamiętam jej *urodzin*',
        'я не помню, когда у неё день рождения',
        'I don’t remember her birthday',
      ],
      ['z okazji *urodzin*', 'по случаю дня рождения', 'on the occasion of a birthday'],
      ['przed *urodzinami*', 'перед днём рождения', 'before the birthday'],
      ['pamiętać o *urodzinach*', 'помнить о дне рождения', 'to remember a birthday'],
    ],
    [
      [
        'Wszystkiego najlepszego z okazji *urodzin*!',
        'С днём рождения, всего самого лучшего!',
        'Happy birthday and all the best!',
      ],
      [
        'Zapraszam cię na *urodziny* w sobotę, przynieś tylko siebie i krzesło.',
        'Приглашаю тебя на день рождения в субботу: захвати только себя и стул.',
        'Come to my birthday party on Saturday, just bring yourself and a chair.',
      ],
      [
        'Na *urodzinach* Teodora wszystko zaczęło się punktualnie, nawet niespodzianka.',
        'На дне рождения Теодора всё началось вовремя, даже сюрприз.',
        'At Teodor’s birthday party everything started on time, even the surprise.',
      ],
    ],
    [
      ['obchodzić *urodziny*', 'праздновать день рождения', 'to celebrate a birthday'],
      ['okrągłe *urodziny*', 'юбилей', 'a big birthday'],
    ],
    [
      'Только мн. число: moje urodziny są w maju. Именины – imieniny, в Польше их тоже празднуют.',
      'Always plural: urodziny są w maju. Imieniny is your name day.',
    ]
  ),
  rozwój: page(
    [
      'To, jak coś rośnie i staje się lepsze albo bardziej skomplikowane.',
      'То, как что-то растёт, становится лучше и сложнее.',
      'The way something grows and becomes better or more complex.',
    ],
    [
      ['*rozwój* techniki', 'развитие техники', 'the development of technology'],
      ['szansa na *rozwój*', 'возможность расти', 'a chance to develop'],
      [
        'dbać o *rozwój* dziecka',
        'заботиться о развитии ребёнка',
        'to look after a child’s development',
      ],
      ['kierunek *rozwoju*', 'направление развития', 'the direction of development'],
      ['sprzyjać *rozwojowi*', 'способствовать развитию', 'to encourage growth'],
      [
        'praca nad *rozwojem* firmy',
        'работа над развитием фирмы',
        'working on the company’s growth',
      ],
    ],
    [
      [
        'Firma obiecuje możliwości *rozwoju* i owoce we wtorki.',
        'Фирма обещает возможности роста и фрукты по вторникам.',
        'The company promises opportunities for development and fruit on Tuesdays.',
      ],
      [
        'Czytanie pomaga w *rozwoju* języka, także u dorosłych.',
        'Чтение помогает развитию речи, у взрослых тоже.',
        'Reading helps language development, in adults as well.',
      ],
      [
        'Teodor śledzi *rozwój* wydarzeń na grupie sąsiadów, choć sam nic nie pisze.',
        'Теодор следит за развитием событий в соседском чате, хотя сам ничего не пишет.',
        'Teodor follows developments in the neighbours’ group chat, though he never writes anything.',
      ],
    ],
    [
      ['*rozwój* osobisty', 'личностный рост', 'personal growth'],
      ['*rozwój* wydarzeń', 'развитие событий', 'how things develop'],
    ],
    [
      'Развитие – rozwój, развиваться – rozwijać się. Слово rozwód (развод) похоже, но другое.',
      'Do not confuse rozwój, development, with rozwód, divorce.',
    ]
  ),
  gorący: page(
    [
      'Bardzo ciepły, aż parzy. Albo pełen uczucia.',
      'Очень тёплый, так что можно обжечься. А ещё полный чувств.',
      'Very warm, hot enough to burn. Also full of feeling.',
    ],
    [
      ['*gorąca* herbata', 'горячий чай', 'hot tea'],
      ['*gorące* lato', 'жаркое лето', 'a hot summer'],
      ['przyjąć z *gorącym* sercem', 'принять с открытой душой', 'to welcome warmly'],
      ['*gorętszy* od kaloryfera', 'горячее батареи', 'hotter than a radiator'],
      ['*gorące* pozdrowienia', 'горячий привет', 'warm regards'],
    ],
    [
      [
        'Proszę uważać, *gorący* talerz!',
        'Осторожно, тарелка горячая!',
        'Careful, the plate is hot!',
      ],
      [
        'Po spacerze w mrozie marzę tylko o *gorącej* kąpieli.',
        'После прогулки по морозу я мечтаю только о горячей ванне.',
        'After a walk in the frost all I want is a hot bath.',
      ],
      [
        'Na *gorącym* uczynku przyłapałam psa nad pierogami.',
        'Пса я поймала с поличным над варениками.',
        'I caught the dog red-handed over the dumplings.',
      ],
    ],
    [
      ['na *gorącym* uczynku', 'с поличным', 'red-handed'],
      ['*gorący* temat', 'горячая тема', 'a hot topic'],
    ],
    [
      '«Мне жарко» – jest mi gorąco. Jestem gorący поймут иначе: про высокую температуру или темперамент.',
      '“I’m hot” is jest mi gorąco, not “jestem gorący”.',
    ]
  ),
  spoko: page(
    [
      'Luźne słowo wśród znajomych: wszystko w porządku, nie przejmuj się.',
      'Разговорное слово среди своих: всё нормально, не переживай.',
      'A casual word among friends: it’s all right, don’t worry.',
    ],
    [
      ['*spoko*, dam radę', 'спокойно, я справлюсь', 'no worries, I can manage'],
      ['*spoko* gość', 'нормальный парень', 'a cool guy'],
      ['u mnie *spoko*', 'у меня всё норм', 'I’m fine'],
      ['było całkiem *spoko*', 'было вполне норм', 'it was pretty cool'],
      ['nie, *spoko*, poradzę sobie', 'не, всё ок, я справлюсь', 'no, it’s fine, I’ll manage'],
    ],
    [
      [
        'Zapomniałeś kluczy? *Spoko*, mam zapasowe od sąsiadki.',
        'Забыл ключи? Ничего, у меня есть запасные от соседки.',
        'Forgot your keys? No worries, I’ve got a spare set from the neighbour.',
      ],
      [
        'Nowy szef jest *spoko*, nawet się z nami śmieje.',
        'Новый начальник нормальный, даже смеётся вместе с нами.',
        'The new boss is all right, he even laughs with us.',
      ],
      [
        '*Spoko*, egzamin jest dopiero jutro, mówi student o północy.',
        'Спокойно, экзамен только завтра, говорит студент в полночь.',
        'Relax, the exam isn’t till tomorrow, says the student at midnight.',
      ],
    ],
    [
      ['no *spoko*', 'ну ладно, окей', 'all right then'],
      ['wszystko *spoko*', 'всё ок', 'all good'],
    ],
    [
      'Это слово для друзей и знакомых. В учреждении и в письме начальнику лучше w porządku.',
      'It is informal. In an office or a letter to your boss write w porządku.',
    ]
  ),
  seria: page(
    [
      'Kilka podobnych rzeczy, jedna po drugiej.',
      'Несколько похожих вещей одна за другой.',
      'Several similar things one after another.',
    ],
    [
      ['*seria* pytań', 'череда вопросов', 'a series of questions'],
      ['cała *seria* książek', 'целая серия книг', 'a whole series of books'],
      [
        'trzy *serie* po dziesięć przysiadów',
        'три подхода по десять приседаний',
        'three sets of ten squats',
      ],
      ['obejrzeć całą *serię*', 'посмотреть всю серию', 'to watch the whole series'],
      ['po *serii* włamań', 'после серии квартирных краж', 'after a spate of burglaries'],
    ],
    [
      [
        'Ta książka to pierwsza część *serii*, więc uważaj, to wciąga.',
        'Эта книга – первая в серии, так что осторожно, затягивает.',
        'This book is the first in a series, so be careful, it’s addictive.',
      ],
      [
        'Trener każe zrobić jeszcze jedną *serię* i nie patrzy mi w oczy.',
        'Тренер велит сделать ещё один подход и не смотрит мне в глаза.',
        'The coach tells me to do one more set and avoids my eye.',
      ],
      [
        'Dostałam *serię* wiadomości od mamy, ostatnia brzmi: to nic ważnego.',
        'Мне пришла целая серия сообщений от мамы, последнее: ничего важного.',
        'I got a string of messages from my mum, the last one saying: nothing important.',
      ],
    ],
    [
      ['*seria* niefortunnych zdarzeń', 'череда неудач', 'a run of bad luck'],
      ['*seria* rzutów karnych', 'серия пенальти', 'a penalty shoot-out'],
    ],
    [
      '«Серия» сериала – odcinek, а seria – скорее сезон или цикл.',
      'An episode of a show is an odcinek, not a seria.',
    ]
  ),
  dołączyć: page(
    [
      'Wejść do grupy albo dodać coś do listu czy wiadomości.',
      'Войти в группу или добавить что-то к письму или сообщению.',
      'To become part of a group, or to add something to a letter or message.',
    ],
    [
      ['*dołącz* do nas', 'присоединяйся к нам', 'join us'],
      ['*dołączę* później', 'я присоединюсь позже', 'I’ll join later'],
      [
        '*dołączyłam* zdjęcie do wiadomości',
        'я приложила фото к сообщению',
        'I attached a photo to the message',
      ],
      ['proszę *dołączyć* życiorys', 'приложите, пожалуйста, резюме', 'please attach your CV'],
      ['nikt więcej nie *dołączył*', 'больше никто не присоединился', 'nobody else joined'],
    ],
    [
      [
        'Czy mogę *dołączyć* do waszej gry?',
        'Можно мне присоединиться к вашей игре?',
        'May I join your game?',
      ],
      [
        'Do wniosku proszę *dołączyć* kopię dowodu i potwierdzenie opłaty.',
        'К заявлению приложите копию удостоверения и квитанцию об оплате.',
        'Please attach a copy of your ID and proof of payment to the application.',
      ],
      [
        'Karolina *dołączyła* do chóru, bo myślała, że po próbie jest ciasto.',
        'Каролина записалась в хор, потому что думала, что после репетиции дают пирог.',
        'Karolina joined the choir because she thought there was cake after rehearsal.',
      ],
    ],
    [
      ['*dołączyć* do grupy', 'вступить в группу', 'to join a group'],
      ['*dołączyć* załącznik', 'прикрепить вложение', 'to add an attachment'],
    ],
    [
      'Присоединиться к кому-то – dołączyć do + родительный, без się: dołączę do was.',
      'It takes do with the genitive and no się: dołączę do was.',
    ]
  ),
  wywołać: page(
    [
      'Sprawić, że coś się zaczyna, zwłaszcza reakcja ludzi.',
      'Сделать так, что что-то начинается, особенно реакция людей.',
      'To make something start, especially a reaction in people.',
    ],
    [
      ['*wywołać* skandal', 'вызвать скандал', 'to cause a scandal'],
      ['to *wywołało* śmiech', 'это вызвало смех', 'that raised a laugh'],
      [
        'czym *wywołał* taką reakcję?',
        'чем он вызвал такую реакцию?',
        'what did he do to provoke such a reaction?',
      ],
      ['stres *wywołuje* ból głowy', 'стресс вызывает головную боль', 'stress brings on headaches'],
      [
        'nauczycielka *wywołała* mnie do tablicy',
        'учительница вызвала меня к доске',
        'the teacher called me up to the board',
      ],
    ],
    [
      [
        'Ten film *wywołał* dużą dyskusję w całym kraju.',
        'Этот фильм вызвал большую дискуссию по всей стране.',
        'The film sparked a big debate across the country.',
      ],
      [
        'Orzechy *wywołują* u mnie uczulenie, więc wolę zapytać.',
        'От орехов у меня аллергия, поэтому я лучше спрошу.',
        'Nuts give me an allergic reaction, so I’d rather ask.',
      ],
      [
        'Kot *wywołał* panikę w biurze, bo przeszedł po klawiaturze i wysłał maila do szefa.',
        'Кот вызвал в офисе панику: прошёлся по клавиатуре и отправил письмо начальнику.',
        'The cat caused panic in the office by walking across the keyboard and emailing the boss.',
      ],
    ],
    [
      ['*wywołać* wilka z lasu', 'накликать беду', 'to tempt fate'],
      ['*wywołać* zdjęcia', 'проявить и напечатать фото', 'to have photos developed'],
    ],
    [
      'Вызвать врача или такси – wezwać, а не wywołać. Wywołać – вызвать реакцию.',
      'To call a doctor or a taxi is wezwać. Wywołać is to cause a reaction.',
    ]
  ),
  umysł: page(
    [
      'To, czym człowiek myśli, rozumie i pamięta.',
      'То, чем человек думает, понимает и помнит.',
      'The part of you that thinks, understands and remembers.',
    ],
    [
      ['ścisły *umysł*', 'математический склад ума', 'a mind for science'],
      ['z otwartym *umysłem*', 'без предубеждений', 'with an open mind'],
      ['praca *umysłu*', 'работа ума', 'the work of the mind'],
      ['wielkie *umysły*', 'великие умы', 'great minds'],
      ['w *umyśle* dziecka', 'в сознании ребёнка', 'in a child’s mind'],
    ],
    [
      [
        'Profesor ma wielki *umysł*, w którym brakuje tylko miejsca na klucze.',
        'У профессора великий ум, в котором не хватает места только для ключей.',
        'The professor has a great mind with room for everything except keys.',
      ],
      [
        'Sen jest potrzebny, żeby *umysł* dobrze pracował.',
        'Сон нужен, чтобы голова хорошо работала.',
        'Sleep is needed for the mind to work well.',
      ],
      [
        'Teodor to ścisły *umysł*: nawet ciasto kroi przy linijce.',
        'У Теодора математический склад ума: даже пирог он режет по линейке.',
        'Teodor has a scientific mind: he even cuts cake with a ruler.',
      ],
    ],
    [
      ['trzeźwy *umysł*', 'ясная голова', 'a clear head'],
      ['zdrowy na *umyśle*', 'в здравом уме', 'of sound mind'],
    ],
    [
      '«Ум» как сообразительность – rozum или inteligencja. «Прийти в голову» – przyjść do głowy, а не do umysłu.',
      '“It crossed my mind” is przyszło mi do głowy, not do umysłu.',
    ]
  ),
  nos: page(
    [
      'Część twarzy, którą się oddycha i czuje zapachy.',
      'Часть лица, которой дышат и чувствуют запахи.',
      'The part of the face you breathe and smell with.',
    ],
    [
      ['wytrzeć *nos*', 'вытереть нос', 'to wipe your nose'],
      ['czubek *nosa*', 'кончик носа', 'the tip of your nose'],
      ['okulary na *nosie*', 'очки на носу', 'glasses on your nose'],
      ['mówić przez *nos*', 'говорить в нос', 'to talk through your nose'],
      ['kręcić *nosem*', 'воротить нос', 'to turn your nose up'],
    ],
    [
      [
        'Masz mąkę na *nosie*, czyli ciasto już się zaczęło.',
        'У тебя мука на носу, значит, пирог уже в работе.',
        'You’ve got flour on your nose, so the baking has begun.',
      ],
      [
        'Zimą *nos* marznie mi pierwszy, jeszcze przed rękami.',
        'Зимой у меня первым мёрзнет нос, ещё раньше рук.',
        'In winter my nose gets cold first, even before my hands.',
      ],
      [
        'Pan Rudek kręci *nosem* na każdą piosenkę, której sam nie nuci.',
        'Рудек воротит нос от любой песни, которую не напевает сам.',
        'Rudek turns his nose up at any song he doesn’t hum himself.',
      ],
    ],
    [
      ['mieć *nosa*', 'иметь чутьё', 'to have a good nose for things'],
      ['sprzed *nosa*', 'из-под носа', 'from under your nose'],
    ],
    [
      '«Под носом» – pod nosem, а «из-под носа» – sprzed nosa: autobus uciekł mi sprzed nosa.',
      'The bus left right under my nose: autobus uciekł mi sprzed nosa, literally “from in front of my nose”.',
    ]
  ),
  światowy: page(
    [
      'Obejmujący cały świat albo znany na całym świecie.',
      'Охватывающий весь мир или известный во всём мире.',
      'Covering the whole world or known all over it.',
    ],
    [
      ['*światowy* rekord', 'мировой рекорд', 'a world record'],
      ['*światowa* sława', 'мировая известность', 'world fame'],
      ['druga wojna *światowa*', 'Вторая мировая война', 'the Second World War'],
      ['na rynkach *światowych*', 'на мировых рынках', 'on world markets'],
      ['gwiazda *światowego* formatu', 'звезда мирового уровня', 'a world-class star'],
    ],
    [
      [
        'Ten festiwal ma już *światową* sławę, przyjeżdżają nawet goście z Japonii.',
        'Этот фестиваль уже всемирно известен, гости приезжают даже из Японии.',
        'This festival is world famous now, visitors come even from Japan.',
      ],
      [
        'Na lekcji historii rozmawialiśmy o pierwszej wojnie *światowej*.',
        'На уроке истории мы говорили о Первой мировой войне.',
        'In the history lesson we talked about the First World War.',
      ],
      [
        'Szarlotka twierdzi, że jej sernik to klasa *światowa*, i ma na to świadków z trzech pięter.',
        'Шарлотка утверждает, что её чизкейк – мировой уровень, и свидетелей у неё три этажа.',
        'Szarlotka says her cheesecake is world class and has witnesses on three floors.',
      ],
    ],
    [
      ['na skalę *światową*', 'в мировом масштабе', 'on a world scale'],
      ['artysta klasy *światowej*', 'артист мирового класса', 'a world-class artist'],
    ],
    [
      '«Мировой» – światowy; mirowy по-польски не значит «всемирный». «Мирный» – pokojowy.',
      'World is światowy. “Peaceful” is pokojowy.',
    ]
  ),
  przeciw: page(
    [
      'Nie zgadzasz się z czymś albo chcesz się przed czymś bronić.',
      'Когда ты не согласен с чем-то или хочешь от чего-то защититься.',
      'When you disagree with something or want to protect yourself from it.',
    ],
    [
      ['jestem *przeciw*', 'я против', 'I’m against it'],
      ['*przeciw* wszystkim', 'против всех', 'against everyone'],
      ['szczepionka *przeciw* grypie', 'прививка от гриппа', 'a flu vaccine'],
      [
        'protest *przeciw* podwyżkom',
        'протест против повышения цен',
        'a protest against price rises',
      ],
    ],
    [
      [
        'Nie mam nic *przeciw*, możesz zjeść ostatni kawałek, tylko najpierw zapytaj.',
        'Я не против: можешь доесть последний кусок, только сначала спроси.',
        'I don’t mind, you can have the last piece, just ask first.',
      ],
      [
        'Pan Rudek jest *przeciw* remontom, koncertom i porankom.',
        'Рудек против ремонтов, концертов и утра.',
        'Rudek is against building work, concerts and mornings.',
      ],
      [
        'Zanim podejmiemy decyzję, wypiszmy wszystkie argumenty za i *przeciw*.',
        'Прежде чем принимать решение, выпишем все доводы за и против.',
        'Before we decide, let’s write down all the arguments for and against.',
      ],
    ],
    [
      ['za i *przeciw*', 'за и против', 'for and against'],
      ['nie mieć nic *przeciw*', 'не возражать', 'to have no objection'],
    ],
    [
      '«Против» с дательным: przeciw grypie. «Напротив» дома – naprzeciwko, не przeciw.',
      'Przeciw takes the dative. “Across the street” is naprzeciwko.',
    ]
  ),
  wydział: page(
    [
      'Część uczelni albo urzędu, która zajmuje się jedną dziedziną.',
      'Часть вуза или учреждения, которая занимается одной областью.',
      'A part of a university or an office that deals with one field.',
    ],
    [
      ['*wydział* matematyki', 'математический факультет', 'the faculty of mathematics'],
      ['dziekan *wydziału*', 'декан факультета', 'the dean of the faculty'],
      ['pójść na *wydział*', 'пойти на факультет', 'to go to the faculty building'],
      [
        'pracować w *wydziale* komunikacji',
        'работать в транспортном отделе',
        'to work in the transport department',
      ],
      ['dwa nowe *wydziały*', 'два новых факультета', 'two new faculties'],
    ],
    [
      [
        'Prawo jazdy odbiera się w *wydziale* komunikacji.',
        'Водительские права получают в транспортном отделе.',
        'You collect your driving licence from the transport department.',
      ],
      [
        'Profesor szukał swojego *wydziału* tak długo, że zwiedził przy okazji dwa inne.',
        'Профессор так долго искал свой факультет, что заодно осмотрел два чужих.',
        'The professor searched for his faculty so long that he toured two others on the way.',
      ],
      [
        'Na który *wydział* zdajesz po maturze?',
        'На какой факультет ты поступаешь после школы?',
        'Which faculty are you applying to after your school-leaving exams?',
      ],
    ],
    [
      ['*wydział* prawa', 'юридический факультет', 'the law faculty'],
      ['*wydział* spraw obywatelskich', 'отдел по делам граждан', 'the civic affairs department'],
    ],
    [
      'На факультете – na wydziale, а в отделе учреждения – w wydziale: w wydziale komunikacji. Fakultet – чаще факультатив.',
      'At a university it is na wydziale, in an office w wydziale. Fakultet usually means an optional class.',
    ]
  ),
  wystarczająco: page(
    [
      'Tyle, ile potrzeba, i więcej już nie trzeba.',
      'Столько, сколько нужно, и больше не требуется.',
      'As much as you need, and no more is required.',
    ],
    [
      ['*wystarczająco* dużo', 'достаточно много', 'quite enough'],
      ['*wystarczająco* dobry', 'достаточно хороший', 'good enough'],
      ['czy jest *wystarczająco* ciepło?', 'достаточно ли тепло?', 'is it warm enough?'],
      ['czekałem *wystarczająco* długo', 'я ждал достаточно долго', 'I’ve waited long enough'],
      [
        'wytłumaczyłem to *wystarczająco* jasno',
        'я объяснил это достаточно ясно',
        'I explained it clearly enough',
      ],
    ],
    [
      [
        'Czy masz *wystarczająco* czasu, żeby wypić kawę przed odjazdem?',
        'Тебе хватает времени выпить кофе перед отъездом?',
        'Have you got enough time for a coffee before you leave?',
      ],
      [
        'Ten sweter jest *wystarczająco* ciepły na wrzesień.',
        'Этот свитер достаточно тёплый для сентября.',
        'This jumper is warm enough for September.',
      ],
      [
        'Pan Rudek uważa, że *wystarczająco* cicho jest dopiero wtedy, gdy słychać własne myśli.',
        'Рудек считает, что достаточно тихо только тогда, когда слышны собственные мысли.',
        'Rudek holds that it is only quiet enough when you can hear your own thoughts.',
      ],
    ],
    [
      ['*wystarczająco* blisko', 'достаточно близко', 'close enough'],
      ['mówić *wystarczająco* głośno', 'говорить достаточно громко', 'to speak loudly enough'],
    ],
    [
      '«Достаточно!» как «хватит» – dość! или wystarczy! А wystarczająco – это наречие меры.',
      '“That’s enough!” is wystarczy! or dość!',
    ]
  ),
  lokalny: page(
    [
      'Związany z jednym miejscem, z naszą okolicą.',
      'Связанный с одним местом, с нашей округой.',
      'Connected with one place, with your own area.',
    ],
    [
      ['*lokalna* gazeta', 'местная газета', 'a local newspaper'],
      ['*lokalny* czas', 'местное время', 'local time'],
      ['władze *lokalne*', 'местные власти', 'the local authorities'],
      [
        'wspierać *lokalnych* producentów',
        'поддерживать местных производителей',
        'to support local producers',
      ],
      ['na *lokalnym* targu', 'на местном рынке', 'at the local market'],
    ],
    [
      [
        'Karolina robi w radiu program o *lokalnych* wydarzeniach, głównie o dziurach w jezdni.',
        'Каролина ведёт на радио программу о местных новостях, в основном о ямах на дорогах.',
        'Karolina hosts a radio programme on local events, mostly potholes.',
      ],
      [
        'Samolot wyląduje o dziesiątej czasu *lokalnego*.',
        'Самолёт приземлится в десять по местному времени.',
        'The plane will land at ten local time.',
      ],
      [
        'Na *lokalnym* targu sprzedawczyni wie, co jesz, lepiej niż ty.',
        'На местном рынке продавщица лучше тебя знает, что ты ешь.',
        'At the local market the stallholder knows better than you what you eat.',
      ],
    ],
    [
      ['*lokalna* społeczność', 'местное сообщество', 'the local community'],
      ['*lokalny* patriota', 'местный патриот', 'a local patriot'],
    ],
    [
      '«Местный житель» – mieszkaniec или miejscowy. Lokal – это помещение или заведение.',
      'Lokal means premises or a venue, not a local person.',
    ]
  ),
  naród: page(
    [
      'Duża grupa ludzi, którą łączy język, historia i kultura.',
      'Большая группа людей, которых объединяют язык, история и культура.',
      'A large group of people joined by language, history and culture.',
    ],
    [
      ['historia *narodu*', 'история народа', 'the history of a nation'],
      ['języki różnych *narodów*', 'языки разных народов', 'the languages of different nations'],
      ['przemówić do *narodu*', 'обратиться к народу', 'to address the nation'],
      ['między *narodami*', 'между народами', 'between nations'],
      ['opowieść o dzielnym *narodzie*', 'рассказ об отважном народе', 'a tale of a brave people'],
      [
        'Organizacja *Narodów* Zjednoczonych',
        'Организация Объединённых Наций',
        'the United Nations',
      ],
    ],
    [
      [
        'Prezydent w wieczór sylwestrowy składa życzenia całemu *narodowi*.',
        'В новогодний вечер президент поздравляет весь народ.',
        'On New Year’s Eve the president sends good wishes to the whole nation.',
      ],
      [
        'Każdy *naród* ma swoje zwyczaje, których inni nie muszą rozumieć.',
        'У каждого народа свои обычаи, которые другим не обязательно понимать.',
        'Every nation has its customs that others needn’t understand.',
      ],
      [
        'O historii tego *narodu* można przeczytać w muzeum.',
        'Об истории этого народа можно прочитать в музее.',
        'You can read about the history of this nation in the museum.',
      ],
    ],
    [
      ['*naród* i państwo', 'народ и государство', 'nation and state'],
      ['cały *naród*', 'весь народ', 'the whole nation'],
    ],
    [
      '«Народ» в значении «люди, толпа» – ludzie или tłum: w sklepie było pełno ludzi.',
      'For “loads of people” say dużo ludzi, not naród.',
    ]
  ),
  zło: page(
    [
      'To, co krzywdzi ludzi i jest przeciwieństwem dobra.',
      'То, что вредит людям, противоположность добра.',
      'What harms people, the opposite of good.',
    ],
    [
      ['walka dobra ze *złem*', 'борьба добра со злом', 'the fight between good and evil'],
      ['wybrać mniejsze *zło*', 'выбрать меньшее из зол', 'to choose the lesser evil'],
      ['źródło *zła*', 'корень зла', 'the root of evil'],
      ['mówić o *złu*', 'говорить о зле', 'to speak of evil'],
      ['nazwać *zło* po imieniu', 'назвать зло своим именем', 'to call evil by its name'],
    ],
    [
      [
        'W filmach *zło* ma zawsze lepszą muzykę i ciemniejszy płaszcz.',
        'В фильмах у зла всегда музыка получше и плащ потемнее.',
        'In films evil always gets the better music and the darker coat.',
      ],
      [
        'Dziecko zapytało, skąd się bierze *zło*, akurat kiedy parkowałam tyłem.',
        'Ребёнок спросил, откуда берётся зло, как раз когда я парковалась задом.',
        'The child asked where evil comes from just as I was reversing into a space.',
      ],
      [
        'Autobus co pół godziny to mniejsze *zło* niż korek przez cały wieczór.',
        'Автобус раз в полчаса – меньшее зло, чем пробка на весь вечер.',
        'A bus every half hour is a lesser evil than a traffic jam all evening.',
      ],
    ],
    [
      ['mniejsze *zło*', 'меньшее зло', 'the lesser evil'],
      ['dobro i *zło*', 'добро и зло', 'good and evil'],
    ],
    [
      '«Нет худа без добра» – nie ma tego złego, co by na dobre nie wyszło. Zły – ещё и «сердитый».',
      'Zły means both “bad” and “angry”.',
    ]
  ),
  znacznie: page(
    [
      'Stawiasz je przed „większy”, „lepiej” i podobnymi, gdy różnica jest duża.',
      'Ставится перед «больше», «лучше» и тому подобными, когда разница велика.',
      'You put it before comparatives when the difference is big.',
    ],
    [
      ['*znacznie* lepiej', 'гораздо лучше', 'much better'],
      ['*znacznie* więcej', 'значительно больше', 'considerably more'],
      ['ceny *znacznie* wzrosły', 'цены заметно выросли', 'prices have risen considerably'],
      ['*znacznie* wcześniej', 'гораздо раньше', 'much earlier'],
      ['to *znacznie* ułatwia życie', 'это сильно упрощает жизнь', 'that makes life much easier'],
    ],
    [
      [
        'Po zmianie rozkładu jazdy dojeżdżam do pracy *znacznie* szybciej.',
        'С новым расписанием я добираюсь до работы гораздо быстрее.',
        'Since the new timetable I get to work much faster.',
      ],
      [
        'Ta zapiekanka jest *znacznie* lepsza, niż wygląda, co nie jest trudne.',
        'Эта запеканка гораздо вкуснее, чем выглядит, а это несложно.',
        'This casserole is much better than it looks, which isn’t hard.',
      ],
      [
        'Dzejson wrócił z siłowni *znacznie* później, niż obiecał.',
        'Джейсон вернулся из спортзала гораздо позже, чем обещал.',
        'Dzejson came back from the gym much later than promised.',
      ],
    ],
    [
      ['*znacznie* bardziej', 'куда больше, сильнее', 'much more'],
      ['*znacznie* częściej', 'гораздо чаще', 'much more often'],
    ],
    [
      '«Значит» – to znaczy, więc. А znacznie – только «гораздо»: znacznie lepiej.',
      'To znaczy means “that is”; znacznie means “considerably”.',
    ]
  ),
  okej: page(
    [
      'Mówisz tak, gdy się zgadzasz albo gdy wszystko jest w porządku.',
      'Так говорят, когда соглашаются или когда всё в порядке.',
      'You say it to agree or to say everything is fine.',
    ],
    [
      ['*okej*, idziemy', 'ладно, идём', 'okay, let’s go'],
      ['to dla mnie *okej*', 'меня это устраивает', 'that’s fine by me'],
      ['on jest *okej*', 'он нормальный человек', 'he’s all right'],
      ['no *okej*, niech będzie', 'ну ладно, пусть будет так', 'well, all right then'],
    ],
    [
      [
        '*Okej*, możesz wziąć mój rower, tylko oddaj go z powietrzem w kołach.',
        'Ладно, бери мой велосипед, только верни его с накачанными шинами.',
        'Okay, you can borrow my bike, just bring it back with air in the tyres.',
      ],
      [
        'Czy to *okej*, że zadzwonię po dziewiątej?',
        'Ничего, если я позвоню после девяти?',
        'Is it okay if I ring after nine?',
      ],
      [
        'Teodor powiedział „*okej*” i dopisał naszą kolację do kalendarza na kwiecień.',
        'Теодор сказал «окей» и внёс наш ужин в календарь на апрель.',
        'Teodor said “okay” and put our dinner in his diary for April.',
      ],
    ],
    [
      ['no *okej*', 'ну окей', 'oh, all right'],
      ['wszystko *okej*', 'всё нормально', 'all good'],
    ],
    [
      'Это разговорное. В письме начальнику лучше dobrze или w porządku.',
      'It is colloquial. In a formal message write dobrze or w porządku.',
    ]
  ),
  niczym: page(
    [
      'Książkowe „jak” w porównaniach: coś wygląda albo działa tak samo.',
      'Книжное «как» в сравнениях: что-то выглядит или действует так же.',
      'A literary “like” in comparisons.',
    ],
    [
      ['biały *niczym* śnieg', 'белый, словно снег', 'as white as snow'],
      ['cichy *niczym* mysz', 'тихий, как мышь', 'as quiet as a mouse'],
      ['śpiewa *niczym* słowik', 'поёт, словно соловей', 'sings like a nightingale'],
      ['rozsiadł się *niczym* szef', 'расселся, будто начальник', 'he sprawled like a boss'],
      ['*niczym* w bajce', 'как в сказке', 'just like in a fairy tale'],
    ],
    [
      [
        'Mąka leżała na podłodze *niczym* pierwszy śnieg.',
        'Мука лежала на полу, словно первый снег.',
        'The flour lay on the floor like the first snow.',
      ],
      [
        'Babcia rządzi w kuchni *niczym* kapitan na statku.',
        'Бабушка командует на кухне, словно капитан на корабле.',
        'Granny runs the kitchen like a captain his ship.',
      ],
      [
        'Bociana weszła do warzywniaka *niczym* na scenę i poprosiła o pietruszkę.',
        'Бочана вошла в овощную лавку, словно на сцену, и попросила петрушку.',
        'Bociana entered the greengrocer’s as though walking on stage and asked for parsley.',
      ],
    ],
    [
      ['*niczym* król', 'словно король', 'like a king'],
      ['*niczym* grom z jasnego nieba', 'как гром среди ясного неба', 'like a bolt from the blue'],
    ],
    [
      'Niczym бывает и формой слова nic: niczym się nie martw – ни о чём не переживай.',
      'Niczym is also the instrumental of nic: niczym się nie martw.',
    ]
  ),
  mniej: page(
    [
      'W mniejszej ilości albo w słabszym stopniu niż coś innego.',
      'В меньшем количестве или в меньшей степени, чем что-то другое.',
      'In a smaller amount or to a smaller degree than something else.',
    ],
    [
      ['*mniej* cukru', 'меньше сахара', 'less sugar'],
      ['zjadłem *mniej* niż ty', 'я съел меньше тебя', 'I ate less than you'],
      ['coraz *mniej*', 'всё меньше', 'less and less'],
      ['*mniej* drogi hotel', 'менее дорогая гостиница', 'a less expensive hotel'],
      ['nie *mniej* niż dziesięć', 'не меньше десяти', 'no fewer than ten'],
    ],
    [
      [
        'Chcę pić *mniej* kawy, zacznę od jutra, po kawie.',
        'Я хочу пить меньше кофе, начну завтра, после кофе.',
        'I want to drink less coffee, I’ll start tomorrow, after a coffee.',
      ],
      [
        'Będę za *mniej* więcej kwadrans.',
        'Я буду примерно через четверть часа.',
        'I’ll be there in about a quarter of an hour.',
      ],
      [
        'Mam *mniej* butów niż Dzejson, ale za to każdy do pary.',
        'У меня меньше обуви, чем у Джейсона, зато вся по парам.',
        'I have fewer shoes than Dzejson, but every one of them has a partner.',
      ],
    ],
    [
      ['*mniej* więcej', 'примерно, более или менее', 'roughly'],
      ['tym *mniej*', 'тем менее', 'all the less'],
    ],
    [
      '«Тем не менее» – niemniej или mimo to. «Примерно» – mniej więcej, порядок обратный русскому «более-менее».',
      'Mniej więcej is literally “less more”: the order is the reverse of English.',
    ]
  ),
  kariera: page(
    [
      'Droga w pracy: od początków do coraz lepszych stanowisk.',
      'Путь в работе: от начала к всё более высоким должностям.',
      'Your path through working life, from the start to better and better positions.',
    ],
    [
      ['zrobić *karierę*', 'сделать карьеру', 'to make a career'],
      ['początek *kariery*', 'начало карьеры', 'the start of a career'],
      ['u szczytu *kariery*', 'на пике карьеры', 'at the height of your career'],
      [
        'przed nią wielka *kariera*',
        'перед ней большое будущее',
        'she has a great career ahead of her',
      ],
      ['zajęty *karierą*', 'занятый карьерой', 'busy with his career'],
      ['marzyć o *karierze*', 'мечтать о карьере', 'to dream of a career'],
    ],
    [
      [
        'Ciocia rzuciła *karierę* w banku i otworzyła kwiaciarnię.',
        'Тётя бросила карьеру в банке и открыла цветочный магазин.',
        'My aunt gave up her banking career and opened a flower shop.',
      ],
      [
        'Bociana mówi o swojej *karierze* chętnie, długo i z pokazem na żywo.',
        'Бочана рассказывает о своей карьере охотно, долго и с живой демонстрацией.',
        'Bociana talks about her career gladly, at length and with a live demonstration.',
      ],
      [
        'Czy to jest dobry krok w twojej *karierze*?',
        'Это удачный шаг в твоей карьере?',
        'Is this a good step in your career?',
      ],
    ],
    [
      ['robić błyskawiczną *karierę*', 'стремительно делать карьеру', 'to rise rapidly'],
      ['*kariera* zawodowa', 'профессиональная карьера', 'a professional career'],
    ],
    [
      '«Карьер», где копают песок, по-польски kamieniołom или żwirownia, не kariera.',
      'A quarry is kamieniołom, not kariera.',
    ]
  ),
  narkotyk: page(
    [
      'Zakazana substancja, która działa na mózg i uzależnia.',
      'Запрещённое вещество, которое действует на мозг и вызывает зависимость.',
      'A banned substance that affects the brain and causes addiction.',
    ],
    [
      ['handel *narkotykami*', 'торговля наркотиками', 'drug dealing'],
      ['brać *narkotyki*', 'принимать наркотики', 'to take drugs'],
      ['test na *narkotyki*', 'тест на наркотики', 'a drug test'],
      [
        'nigdy nie spróbował *narkotyków*',
        'он никогда не пробовал наркотики',
        'he has never tried drugs',
      ],
      ['ten *narkotyk* uzależnia', 'этот наркотик вызывает зависимость', 'this drug is addictive'],
    ],
    [
      [
        'W szkole odbyło się spotkanie o tym, jak działają *narkotyki*.',
        'В школе прошла встреча о том, как действуют наркотики.',
        'The school held a talk on how drugs work.',
      ],
      [
        'W wiadomościach mówili, że celnicy znaleźli *narkotyki* na granicy.',
        'В новостях сказали, что таможенники нашли на границе наркотики.',
        'The news said that customs officers had found drugs at the border.',
      ],
      [
        'Film opowiada o człowieku, który długo walczył z uzależnieniem od *narkotyków*.',
        'Фильм рассказывает о человеке, который долго боролся с наркотической зависимостью.',
        'The film is about a man who struggled for a long time with drug addiction.',
      ],
    ],
    [
      ['*narkotyki* twarde', 'тяжёлые наркотики', 'hard drugs'],
      ['walka z *narkotykami*', 'борьба с наркотиками', 'the fight against drugs'],
    ],
    [
      'Лекарство – lek, а не narkotyk. «Наркоз» на операции – narkoza или znieczulenie.',
      'A medicine is lek; anaesthetic is narkoza or znieczulenie.',
    ]
  ),
  sprawiedliwość: page(
    [
      'Kiedy każdy dostaje to, co mu się należy. Także praca sądów.',
      'Когда каждый получает то, что ему положено. А ещё работа судов.',
      'When everybody gets what is due to them. Also the work of the courts.',
    ],
    [
      ['poczucie *sprawiedliwości*', 'чувство справедливости', 'a sense of fairness'],
      ['walczyć o *sprawiedliwość*', 'бороться за справедливость', 'to fight for justice'],
      ['wymiar *sprawiedliwości*', 'судебная система', 'the justice system'],
      ['ręka *sprawiedliwości*', 'рука правосудия', 'the arm of the law'],
      [
        'i to nazywasz *sprawiedliwością*?',
        'и это, по-твоему, справедливость?',
        'and you call that justice?',
      ],
    ],
    [
      [
        'Dzieci mają ogromne poczucie *sprawiedliwości*, zwłaszcza przy dzieleniu lodów.',
        'У детей огромное чувство справедливости, особенно когда делят мороженое.',
        'Children have a huge sense of fairness, especially when ice cream is being shared out.',
      ],
      [
        'Wszyscy chcą *sprawiedliwości*, ale nikt nie chce zmywać po kolei.',
        'Все хотят справедливости, но никто не хочет мыть посуду по очереди.',
        'Everybody wants fairness, but nobody wants to take turns washing up.',
      ],
      [
        'Ministerstwo *Sprawiedliwości* ogłosiło nowe przepisy.',
        'Министерство юстиции объявило о новых правилах.',
        'The Ministry of Justice has announced new rules.',
      ],
    ],
    [
      ['oddać komuś *sprawiedliwość*', 'отдать должное', 'to give somebody their due'],
      ['*sprawiedliwość* społeczna', 'социальная справедливость', 'social justice'],
    ],
    [
      '«Министерство юстиции» по-польски – Ministerstwo Sprawiedliwości.',
      'The Ministry of Justice is Ministerstwo Sprawiedliwości.',
    ]
  ),
};
