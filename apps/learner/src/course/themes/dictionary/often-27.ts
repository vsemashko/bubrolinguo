import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  ostro: page(
    [
      'O jedzeniu, które pali w język, i o czymś zrobionym mocno i bez łagodności.',
      'Когда еда жжётся. А ещё когда делают что-то резко и без церемоний.',
      'Food that burns your tongue, or something done hard and with no softness at all.',
    ],
    [
      ['*ostro* przyprawione danie', 'остро приправленное блюдо', 'a hotly spiced dish'],
      [
        'kierowca *ostro* skręcił w prawo',
        'водитель резко повернул направо',
        'the driver turned sharply to the right',
      ],
      [
        'szef *ostro* skrytykował pomysł',
        'начальник резко раскритиковал идею',
        'the boss strongly criticised the idea',
      ],
      [
        '*ostro* wzięli się do roboty',
        'они рьяно взялись за работу',
        'they got down to work in earnest',
      ],
    ],
    [
      [
        'Nie zamawiaj tu niczego na *ostro*, bo kucharz traktuje to jak wyzwanie.',
        'Не заказывай здесь ничего острого: повар воспринимает это как вызов.',
        'Don’t order anything spicy here, the cook takes it as a challenge.',
      ],
      [
        'Droga przy szkole *ostro* zakręca, więc zwolnij.',
        'Дорога у школы круто поворачивает, так что сбавь скорость.',
        'The road bends sharply by the school, so slow down.',
      ],
      [
        'Karolina tak *ostro* zaczęła trenować, że następnego dnia schodziła po schodach tyłem.',
        'Каролина так рьяно начала тренироваться, что на следующий день спускалась по лестнице спиной вперёд.',
        'Karolina started training so hard that the next day she had to go down the stairs backwards.',
      ],
    ],
    [
      ['*ostro* zareagować', 'резко отреагировать', 'to react sharply'],
      ['*ostro* zahamować', 'резко затормозить', 'to brake hard'],
    ]
  ),
  nieruchomość: page(
    [
      'Dom, mieszkanie albo ziemia, czyli coś, czego nie da się przenieść.',
      'Дом, квартира или участок земли: то, что нельзя взять и унести.',
      'A house, a flat or a piece of land: something you can’t pick up and carry off.',
    ],
    [
      ['biuro *nieruchomości*', 'агентство недвижимости', 'an estate agency'],
      ['handlować *nieruchomościami*', 'торговать недвижимостью', 'to deal in property'],
      ['podatek od *nieruchomości*', 'налог на недвижимость', 'property tax'],
      [
        'ogłoszenie o sprzedaży *nieruchomości*',
        'объявление о продаже объекта недвижимости',
        'a property sale advert',
      ],
      [
        'nie zna się na *nieruchomościach*',
        'он не разбирается в недвижимости',
        'he knows nothing about property',
      ],
    ],
    [
      [
        'Przed kupnem *nieruchomości* warto sprawdzić księgę wieczystą.',
        'Перед покупкой недвижимости стоит проверить запись в реестре недвижимости.',
        'Before buying a property it’s worth checking the land register.',
      ],
      [
        'Pośrednik nazwał tę szopę *nieruchomością* z dużym potencjałem.',
        'Риелтор назвал этот сарай объектом недвижимости с большим потенциалом.',
        'The estate agent called this shed a property with great potential.',
      ],
      [
        'Ceny *nieruchomości* rosną szybciej niż moje oszczędności.',
        'Цены на недвижимость растут быстрее, чем мои сбережения.',
        'Property prices are rising faster than my savings.',
      ],
    ],
    [
      ['rynek *nieruchomości*', 'рынок недвижимости', 'the property market'],
      ['agent *nieruchomości*', 'агент по недвижимости', 'an estate agent'],
    ],
    [
      'По-русски «цены на недвижимость», а по-польски без na: ceny nieruchomości.',
      'Biuro nieruchomości is an estate agency: the word after biuro stays in the genitive plural.',
    ]
  ),
  ranek: page(
    [
      'Początek dnia, zaraz po nocy. Częściej mówi się po prostu rano.',
      'Начало дня, сразу после ночи. Чаще говорят просто rano.',
      'The start of the day, right after the night. More often people simply say rano.',
    ],
    [
      ['pewnego *ranka*', 'однажды утром', 'one morning'],
      ['wczesnym *rankiem*', 'ранним утром', 'early in the morning'],
      ['słoneczny *ranek*', 'солнечное утро', 'a sunny morning'],
      ['chłodne *ranki*', 'прохладные утренние часы', 'chilly mornings'],
      ['czekać do *ranka*', 'ждать до утра', 'to wait till morning'],
    ],
    [
      [
        'Wczesnym *rankiem* na targu można kupić najlepsze truskawki.',
        'Ранним утром на рынке можно купить самую лучшую клубнику.',
        'Early in the morning you can buy the best strawberries at the market.',
      ],
      [
        'Pewnego *ranka* pan Rudek wstał przed dziesiątą i sam nie wiedział po co.',
        'Однажды утром Рудек встал раньше десяти и сам не понял зачем.',
        'One morning Rudek got up before ten and had no idea why.',
      ],
      [
        'We wrześniu *ranki* są już zimne, więc weź kurtkę.',
        'В сентябре по утрам уже холодно, так что возьми куртку.',
        'The mornings are cold by September, so take a jacket.',
      ],
    ],
    [
      ['od wczesnego *ranka*', 'с раннего утра', 'since early morning'],
      ['pewnego pięknego *ranka*', 'в одно прекрасное утро', 'one fine morning'],
    ]
  ),
  podanie: page(
    [
      'Pismo, w którym prosisz urząd, szkołę albo szefa o coś ważnego.',
      'Письмо, в котором ты просишь о чём-то важном вуз, учреждение или начальника.',
      'A letter asking an office, a school or your boss for something that matters.',
    ],
    [
      ['napisać *podanie*', 'написать заявление', 'to write an application'],
      ['odpowiedź na *podanie*', 'ответ на заявление', 'a reply to an application'],
      [
        'w *podaniu* brakuje daty',
        'в заявлении не хватает даты',
        'the application has no date on it',
      ],
      [
        'leży pod stosem *podań*',
        'лежит под стопкой заявлений',
        'it’s under a pile of applications',
      ],
      [
        '*podania* przyjmujemy do piątku',
        'заявления принимаем до пятницы',
        'we accept applications until Friday',
      ],
    ],
    [
      [
        'Do *podania* o pracę dołącz życiorys.',
        'К заявлению о приёме на работу приложи резюме.',
        'Attach your CV to your job application.',
      ],
      [
        'Profesor zgubił moje *podanie*, a potem znalazł je w lodówce.',
        'Профессор потерял моё заявление, а потом нашёл его в холодильнике.',
        'The professor lost my application and then found it in the fridge.',
      ],
      [
        'Twoje *podanie* zostało przyjęte, gratuluję!',
        'Твоё заявление принято, поздравляю!',
        'Your application has been accepted, congratulations!',
      ],
    ],
    [
      ['*podanie* o pracę', 'заявление о приёме на работу', 'a job application'],
      ['złożyć *podanie*', 'подать заявление', 'to hand in an application'],
    ],
    [
      'Podanie o pracę, o urlop – это «заявление», а не «подача». А в футболе podanie – это пас.',
      'Podanie is a written request (podanie o pracę). In football the same word means a pass.',
    ]
  ),
  małpa: page(
    [
      'Zwierzę podobne do człowieka, które świetnie się wspina. Tak też mówimy na znak @.',
      'Животное, похожее на человека, отлично лазает. А ещё так называют значок @.',
      'A very human-like animal that climbs brilliantly. It is also the Polish name for the @ sign.',
    ],
    [
      ['klatka *małp*', 'вольер с обезьянами', 'the monkey enclosure'],
      ['dać *małpie* banana', 'дать обезьяне банан', 'to give a monkey a banana'],
      ['zobaczyć *małpę*', 'увидеть обезьяну', 'to see a monkey'],
      ['bawić się z *małpami*', 'играть с обезьянами', 'to play with monkeys'],
      ['film o *małpach*', 'фильм про обезьян', 'a film about monkeys'],
    ],
    [
      [
        'W adresie mejlowym po imieniu jest *małpa*, a potem nazwa poczty.',
        'В электронном адресе после имени идёт «собака», а потом название почты.',
        'In an email address the name is followed by the at sign and then the provider.',
      ],
      [
        'Dzieci chciały zostać przy *małpach* aż do zamknięcia zoo.',
        'Дети хотели остаться возле обезьян до самого закрытия зоопарка.',
        'The children wanted to stay with the monkeys until the zoo closed.',
      ],
      [
        '*Małpy* uczą się bardzo szybko, zwłaszcza tego, jak otworzyć cudzy plecak.',
        'Обезьяны учатся очень быстро, особенно открывать чужие рюкзаки.',
        'Monkeys learn very fast, especially how to open other people’s rucksacks.',
      ],
    ],
    [
      ['*małpa* w adresie', '«собака» в адресе', 'the at sign in an address'],
      ['robić z siebie *małpę*', 'строить из себя клоуна', 'to make a fool of yourself'],
    ],
    [
      'Значок @ по-польски не «собака», а małpa.',
      'The @ sign is called małpa, “monkey”, in Polish.',
    ]
  ),
  uwięzić: page(
    [
      'Zamknąć kogoś tak, że nie może wyjść.',
      'Сделать так, что кто-то не может выйти, как в ловушке.',
      'To shut somebody in so that they can’t get out.',
    ],
    [
      [
        'powódź *uwięziła* mieszkańców',
        'наводнение отрезало жителей',
        'the flood trapped the residents',
      ],
      [
        'mróz *uwięził* statki w porcie',
        'из-за мороза суда застряли в порту',
        'the frost trapped the ships in the port',
      ],
      [
        'rycerza *uwięzili* w wieży',
        'рыцаря заточили в башне',
        'they imprisoned the knight in a tower',
      ],
      [
        'chcieli *uwięzić* księcia',
        'они хотели заточить князя',
        'they wanted to imprison the prince',
      ],
    ],
    [
      [
        'W starej bajce zły król *uwięził* córkę w wysokiej wieży.',
        'В старой сказке злой король заточил дочь в высокой башне.',
        'In the old tale a wicked king imprisoned his daughter in a high tower.',
      ],
      [
        'Mgła na lotnisku *uwięziła* nas tam na całą noc.',
        'Из-за тумана мы застряли в аэропорту на всю ночь.',
        'Fog kept us stuck at the airport all night.',
      ],
      [
        'Zacięty zamek *uwięził* pana Rudka w łazience, gdzie wreszcie miał spokój.',
        'Заевший замок запер Рудека в ванной, где он наконец обрёл покой.',
        'A jammed lock shut Rudek in the bathroom, where he finally got some peace.',
      ],
    ],
    [
      ['*uwięzić* w windzie', 'запереть в лифте', 'to trap in a lift'],
      ['*uwięzić* kogoś w środku', 'запереть кого-то внутри', 'to shut somebody inside'],
    ]
  ),
  zapobiec: page(
    [
      'Zrobić coś wcześniej, żeby coś złego się nie stało.',
      'Заранее сделать что-то, чтобы беда не случилась.',
      'To do something in advance so that a bad thing doesn’t happen.',
    ],
    [
      ['*zapobiec* wypadkowi', 'предотвратить аварию', 'to prevent an accident'],
      [
        'to *zapobiega* bólom pleców',
        'это предупреждает боли в спине',
        'this helps prevent back pain',
      ],
      ['wszystkiemu nie *zapobiegniesz*', 'всего не предотвратишь', 'you can’t prevent everything'],
      ['*zapobiegli* katastrofie', 'они предотвратили катастрофу', 'they prevented a disaster'],
      [
        'jak *zapobiegać* przeziębieniom?',
        'как уберечься от простуды?',
        'how do you prevent colds?',
      ],
    ],
    [
      [
        'Żeby *zapobiec* nieporozumieniom, wyślę wszystko jeszcze raz mejlem.',
        'Чтобы не было недоразумений, я пришлю всё ещё раз по электронной почте.',
        'To avoid any misunderstanding, I’ll send it all again by email.',
      ],
      [
        'Filtr *zapobiega* osadzaniu się kamienia w czajniku.',
        'Фильтр не даёт накипи оседать в чайнике.',
        'The filter stops limescale building up in the kettle.',
      ],
      [
        'Teodor nosi dwa parasole, żeby *zapobiec* deszczowi, i przeważnie mu się udaje.',
        'Теодор носит с собой два зонта, чтобы не допустить дождя, и обычно ему это удаётся.',
        'Teodor carries two umbrellas to prevent rain, and it usually works.',
      ],
    ],
    [
      ['*zapobiec* najgorszemu', 'предотвратить худшее', 'to head off the worst'],
      [
        'lepiej *zapobiegać* niż leczyć',
        'лучше предупредить, чем лечить',
        'prevention is better than cure',
      ],
    ],
    [
      'Предотвратить что? – по-польски чему? Zapobiec wypadkowi, дательный, а не винительный.',
      'It takes the dative, not a direct object: zapobiec wypadkowi.',
    ]
  ),
  taksówka: page(
    [
      'Samochód z kierowcą, któremu płacisz za kurs.',
      'Машина с водителем, за поездку в которой платят.',
      'A car with a driver whom you pay for the ride.',
    ],
    [
      ['wezwać *taksówkę*', 'вызвать такси', 'to call a taxi'],
      ['czekać na *taksówkę*', 'ждать такси', 'to wait for a taxi'],
      ['jechać *taksówką*', 'ехать на такси', 'to go by taxi'],
      ['postój *taksówek*', 'стоянка такси', 'a taxi rank'],
      ['zostawiłem telefon w *taksówce*', 'я забыл телефон в такси', 'I left my phone in a taxi'],
    ],
    [
      [
        'Czy może mi pan zamówić *taksówkę* na lotnisko?',
        'Не могли бы вы вызвать мне такси в аэропорт?',
        'Could you order me a taxi to the airport, please?',
      ],
      [
        'W *taksówce* możesz zwykle zapłacić kartą albo BLIK-iem.',
        'В такси обычно можно заплатить картой или через BLIK.',
        'In a taxi you can usually pay by card or BLIK.',
      ],
      [
        'Bociana przez całą drogę śpiewała, więc *taksówka* jechała z otwartymi oknami.',
        'Бочана пела всю дорогу, поэтому такси ехало с открытыми окнами.',
        'Bociana sang all the way, so the taxi drove with its windows open.',
      ],
    ],
    [
      ['*taksówka* na telefon', 'такси по телефону', 'a taxi booked by phone'],
      ['kurs *taksówką*', 'поездка на такси', 'a taxi ride'],
    ],
    [
      '«Ехать на такси» – jechać taksówką, без na. И слово склоняется: nie ma taksówek.',
      'By taxi is the bare instrumental: jechać taksówką, with no preposition.',
    ]
  ),
  łaska: page(
    [
      'Dobro, które ktoś okazuje, choć nie musi. Często mówi się to z ironią.',
      'Милость или одолжение: человек делает добро, хотя не обязан. Часто звучит с иронией.',
      'A kindness somebody grants without having to. Often said with irony.',
    ],
    [
      ['zdany na *łaskę* losu', 'брошенный на произвол судьбы', 'left to the mercy of fate'],
      ['bez *łaski*', 'обойдусь без одолжений', 'no need to do me any favours'],
      ['to żadna *łaska*', 'это никакое не одолжение', 'it’s no favour at all'],
      ['prosić o *łaskę*', 'просить о милости', 'to ask for mercy'],
      ['żyć na *łasce* rodziny', 'жить из милости у родных', 'to live on your family’s charity'],
      ['cieszyć się *łaską* króla', 'быть в милости у короля', 'to enjoy the king’s favour'],
    ],
    [
      [
        'Zrób mi *łaskę* i wynieś wreszcie te śmieci.',
        'Сделай одолжение, вынеси наконец этот мусор.',
        'Do me a favour and take that rubbish out at last.',
      ],
      [
        'Pod namiotem byliśmy zdani na *łaskę* pogody, a pogoda miała zły humor.',
        'В палатке мы были отданы на милость погоды, а погода была не в духе.',
        'In the tent we were at the mercy of the weather, and the weather was in a bad mood.',
      ],
      [
        'Z *łaski* swojej zamknij te drzwi, bo wieje.',
        'Сделай милость, закрой дверь: дует.',
        'Kindly shut that door, there’s a draught.',
      ],
    ],
    [
      ['zrobić komuś *łaskę*', 'сделать одолжение', 'to do somebody a favour'],
      ['z *łaski* swojej', 'если тебе не трудно (с иронией)', 'if you would be so kind'],
    ],
    [
      '«Ласка» (нежность) по-польски pieszczota или czułość. А łaska – это милость.',
      'Łaska is grace or a favour, not a caress: that is pieszczota.',
    ]
  ),
  tatuaż: page(
    [
      'Rysunek na skórze, który zostaje na całe życie.',
      'Рисунок на коже, который остаётся на всю жизнь.',
      'A picture drawn into the skin that stays for life.',
    ],
    [
      ['zrobić sobie *tatuaż*', 'сделать себе татуировку', 'to get a tattoo'],
      ['studio *tatuażu*', 'тату-салон', 'a tattoo studio'],
      ['chłopak z *tatuażem*', 'парень с татуировкой', 'a young man with a tattoo'],
      ['cały w *tatuażach*', 'весь в татуировках', 'covered in tattoos'],
      ['nie ma żadnych *tatuaży*', 'у него нет ни одной татуировки', 'he has no tattoos at all'],
    ],
    [
      [
        'Zanim zrobisz sobie *tatuaż*, sprawdź opinie o salonie.',
        'Прежде чем делать татуировку, почитай отзывы о салоне.',
        'Read the reviews of the studio before you get a tattoo.',
      ],
      [
        'Chciał *tatuaż* z tygrysem, ale starczyło mu tylko na wąsy.',
        'Он хотел татуировку с тигром, но денег хватило только на усы.',
        'He wanted a tiger tattoo, but he could only afford the whiskers.',
      ],
      [
        'Karolina pokazała w studiu nowy *tatuaż*, co w radiu było dość trudne.',
        'Каролина показала в студии новую татуировку, что на радио довольно непросто.',
        'Karolina showed off her new tattoo in the studio, which is quite tricky on the radio.',
      ],
    ],
    [
      ['*tatuaż* z henny', 'рисунок хной', 'a henna tattoo'],
      ['usunąć *tatuaż*', 'свести татуировку', 'to have a tattoo removed'],
    ]
  ),
  świadczyć: page(
    [
      'Pokazywać, że coś jest prawdą. Też: wykonywać usługi.',
      'Показывать, что что-то правда. А в деловом языке ещё «оказывать услуги».',
      'To show that something is true. In official language also to provide services.',
    ],
    [
      ['to *świadczy* o kulturze', 'это говорит о культуре', 'it shows good manners'],
      [
        'wszystko *świadczyło* przeciwko niemu',
        'всё говорило против него',
        'everything counted against him',
      ],
      ['ślady *świadczą* o włamaniu', 'следы говорят о взломе', 'the marks point to a break-in'],
      [
        'firma przestała *świadczyć* te usługi',
        'фирма перестала оказывать эти услуги',
        'the company has stopped providing these services',
      ],
      ['to dobrze o tobie *świadczy*', 'это говорит в твою пользу', 'that speaks well of you'],
    ],
    [
      [
        'Pełny kosz na papiery *świadczy* o tym, że pisanie podania szło ciężko.',
        'Полная корзина для бумаг говорит о том, что заявление писалось с трудом.',
        'A full wastepaper basket shows that the application was hard going.',
      ],
      [
        'Przychodnia *świadczy* te usługi bezpłatnie w ramach NFZ.',
        'Поликлиника оказывает эти услуги бесплатно по страховке NFZ.',
        'The clinic provides these services free of charge under the NFZ.',
      ],
      [
        'Jej spokój *świadczy* o dużym doświadczeniu.',
        'Её спокойствие говорит о большом опыте.',
        'Her calm shows how experienced she is.',
      ],
    ],
    [
      ['*świadczyć* o czymś', 'свидетельствовать о чём-то', 'to be evidence of something'],
      ['*świadczyć* usługi', 'оказывать услуги', 'to provide services'],
    ],
    [
      '«Говорит о чём-то» – świadczy o, местный падеж: świadczy o talencie. «Оказывать услуги» – świadczyć usługi.',
      'It takes o with the locative: świadczy o talencie.',
    ]
  ),
  napaść: page(
    [
      'Kiedy ktoś nagle atakuje drugą osobę albo kraj.',
      'Когда кто-то внезапно нападает на человека или на страну.',
      'When somebody suddenly attacks a person or a country.',
    ],
    [
      ['*napaść* na przechodnia', 'нападение на прохожего', 'an attack on a passer-by'],
      ['ofiara *napaści*', 'жертва нападения', 'a victim of an assault'],
      ['oskarżony o *napaść*', 'обвиняемый в нападении', 'accused of assault'],
      [
        'bronić się przed *napaścią*',
        'защищаться от нападения',
        'to defend yourself against an attack',
      ],
      [
        'w tym roku było mniej *napaści*',
        'в этом году нападений было меньше',
        'there were fewer attacks this year',
      ],
    ],
    [
      [
        'Świadek *napaści* od razu zadzwonił na numer alarmowy.',
        'Свидетель нападения сразу позвонил по номеру экстренной помощи.',
        'A witness of the attack rang the emergency number at once.',
      ],
      [
        'Na lekcji historii mówiliśmy o *napaści* na Polskę w 1939 roku.',
        'На уроке истории мы говорили о нападении на Польшу в 1939 году.',
        'In history class we talked about the attack on Poland in 1939.',
      ],
      [
        'Monitoring nagrał całą *napaść*, więc sprawcę szybko znaleziono.',
        'Камеры записали всё нападение, поэтому виновного быстро нашли.',
        'The cameras recorded the whole attack, so the offender was found quickly.',
      ],
    ],
    [
      ['zbrojna *napaść*', 'вооружённое нападение', 'an armed attack'],
      ['czynna *napaść*', 'нападение с применением силы', 'physical assault'],
    ],
    [
      'Ограбление – это napad: napad na bank. Napaść – нападение на человека или страну. А глагол napaść – «напасть».',
      'A robbery is napad: napad na bank. Napaść is an attack on a person or a country, and the identical verb means “to attack”.',
    ]
  ),
  nauczycielka: page(
    [
      'Kobieta, która uczy w szkole albo daje lekcje.',
      'Женщина, которая учит в школе или даёт уроки.',
      'A woman who teaches at a school or gives lessons.',
    ],
    [
      ['*nauczycielka* muzyki', 'учительница музыки', 'a music teacher'],
      ['zapytać *nauczycielkę*', 'спросить учительницу', 'to ask the teacher'],
      ['rozmowa z *nauczycielką*', 'разговор с учительницей', 'a talk with the teacher'],
      ['kwiaty dla *nauczycielki*', 'цветы для учительницы', 'flowers for the teacher'],
      [
        'kilka *nauczycielek* z naszej szkoły',
        'несколько учительниц из нашей школы',
        'several teachers from our school',
      ],
    ],
    [
      [
        'Szukam *nauczycielki* angielskiego na dwie godziny w tygodniu.',
        'Ищу учительницу английского на два часа в неделю.',
        'I’m looking for an English teacher for two hours a week.',
      ],
      [
        '*Nauczycielka* poprosiła o ciszę i dostała ją po dzwonku.',
        'Учительница попросила тишины и получила её после звонка.',
        'The teacher asked for silence and got it after the bell.',
      ],
      [
        'Dzieci narysowały dla *nauczycielki* laurkę z bardzo długim kotem.',
        'Дети нарисовали учительнице открытку с очень длинным котом.',
        'The children drew their teacher a card with a very long cat on it.',
      ],
    ],
    [
      ['*nauczycielka* polskiego', 'учительница польского', 'a Polish teacher'],
      ['prywatna *nauczycielka*', 'частная учительница, репетитор', 'a private tutor'],
    ],
    [
      'К учительнице в школе обращаются proszę pani, а не pani nauczycielko.',
      'At school pupils address a teacher as proszę pani, not by the job title.',
    ]
  ),
  ekonomiczny: page(
    [
      'Związany z gospodarką i pieniędzmi. Też: tani w użyciu.',
      'Связанный с экономикой и деньгами. А ещё экономный: мало расходует.',
      'Connected with the economy and money. Also cheap to run.',
    ],
    [
      ['kryzys *ekonomiczny*', 'экономический кризис', 'an economic crisis'],
      ['klasa *ekonomiczna*', 'эконом-класс', 'economy class'],
      ['studia *ekonomiczne*', 'экономическое образование', 'a degree in economics'],
      ['z powodów *ekonomicznych*', 'по экономическим причинам', 'for economic reasons'],
      ['wydział nauk *ekonomicznych*', 'факультет экономических наук', 'a faculty of economics'],
    ],
    [
      [
        'Bilet w klasie *ekonomicznej* kosztuje prawie tyle co mój czynsz.',
        'Билет в эконом-классе стоит почти столько же, сколько моя квартплата.',
        'An economy ticket costs almost as much as my rent.',
      ],
      [
        'Mały samochód jest *ekonomiczny*, dopóki nie trzeba przewieźć szafy.',
        'Маленькая машина экономична, пока не нужно перевезти шкаф.',
        'A small car is economical until you have to move a wardrobe.',
      ],
      [
        'Sytuacja *ekonomiczna* firmy w tym roku się poprawiła.',
        'Экономическое положение фирмы в этом году улучшилось.',
        'The company’s economic position has improved this year.',
      ],
    ],
    [
      ['*ekonomiczny* samochód', 'экономичная машина', 'an economical car'],
      ['rozwój *ekonomiczny*', 'экономическое развитие', 'economic growth'],
    ],
    [
      'По-русски «экономный» человек – oszczędny. Ekonomiczny – про вещь или экономику.',
      'A thrifty person is oszczędny; ekonomiczny describes things and the economy.',
    ]
  ),
  pływać: page(
    [
      'Poruszać się w wodzie albo po wodzie, na przykład łódką.',
      'Двигаться в воде или по воде, например на лодке.',
      'To move in the water or on it, by boat for instance.',
    ],
    [
      ['umiesz *pływać*?', 'ты умеешь плавать?', 'can you swim?'],
      ['*pływam* żabką', 'я плаваю брассом', 'I swim breaststroke'],
      [
        '*pływali* kajakiem po rzece',
        'они катались на байдарке по реке',
        'they paddled a canoe on the river',
      ],
      ['w zupie *pływa* mucha', 'в супе плавает муха', 'there’s a fly in the soup'],
      [
        'nie *pływaj* tu, jest głęboko',
        'не плавай здесь, тут глубоко',
        'don’t swim here, it’s deep',
      ],
    ],
    [
      [
        'Chodzę na basen dwa razy w tygodniu, bo lubię *pływać*.',
        'Я хожу в бассейн два раза в неделю, потому что люблю плавать.',
        'I go to the pool twice a week because I like swimming.',
      ],
      [
        'Profesor *pływa* w okularach do czytania i nie widzi drugiego brzegu.',
        'Профессор плавает в очках для чтения и не видит другого берега.',
        'The professor swims in his reading glasses and can’t see the other side.',
      ],
      [
        'Latem po Wiśle *pływają* statki z turystami.',
        'Летом по Висле ходят прогулочные теплоходы.',
        'In summer tourist boats sail on the Vistula.',
      ],
    ],
    [
      ['*pływać* na plecach', 'плавать на спине', 'to swim on your back'],
      ['*pływać* łódką', 'кататься на лодке', 'to go boating'],
    ],
    [
      'Pływać – вообще и не раз, płynąć – сейчас и в одну сторону: płynę do brzegu.',
      'Pływać is for swimming in general, płynąć for one trip in one direction.',
    ]
  ),
  przegapić: page(
    [
      'Nie zauważyć czegoś na czas i stracić okazję.',
      'Не заметить вовремя и упустить.',
      'To fail to notice something in time and lose your chance.',
    ],
    [
      ['nie chcę *przegapić* meczu', 'не хочу пропустить матч', 'I don’t want to miss the match'],
      [
        '*przegapiliśmy* zjazd z autostrady',
        'мы проскочили съезд с автострады',
        'we missed the motorway exit',
      ],
      ['*przegapisz* promocję', 'прозеваешь акцию', 'you’ll miss the offer'],
      ['nie *przegap* tej wystawy', 'не пропусти эту выставку', 'don’t miss this exhibition'],
      ['*przegapiła* dwie wiadomości', 'она не заметила два сообщения', 'she missed two messages'],
    ],
    [
      [
        'Pan Rudek *przegapił* koniec filmu i teraz twierdzi, że zakończenie było słabe.',
        'Рудек проспал конец фильма и теперь уверяет, что финал был слабый.',
        'Rudek missed the end of the film and now says the ending was weak.',
      ],
      [
        'Kurier dzwonił trzy razy, a ja to *przegapiłem*, bo brałem prysznic.',
        'Курьер звонил три раза, а я пропустил, потому что был в душе.',
        'The courier rang three times and I missed it all in the shower.',
      ],
      [
        'Nie *przegapcie* jutro zebrania, będzie mowa o premiach.',
        'Не пропустите завтра собрание, речь пойдёт о премиях.',
        'Don’t miss tomorrow’s meeting, bonuses are on the agenda.',
      ],
    ],
    [
      ['*przegapić* okazję', 'упустить возможность', 'to miss an opportunity'],
      ['*przegapić* termin', 'проворонить срок', 'to miss a deadline'],
    ]
  ),
  lokalizacja: page(
    [
      'Miejsce, w którym coś się znajduje, na przykład dom albo telefon.',
      'Место, где что-то находится: дом, магазин или твой телефон.',
      'The place where something is: a house, a shop or your phone.',
    ],
    [
      ['włączyć *lokalizację*', 'включить геолокацию', 'to turn location on'],
      ['zmiana *lokalizacji*', 'смена места', 'a change of location'],
      [
        'cena zależy od *lokalizacji*',
        'цена зависит от расположения',
        'the price depends on the location',
      ],
      ['dom z dobrą *lokalizacją*', 'дом с удачным расположением', 'a house in a good location'],
      [
        'sieć otwiera sklepy w nowych *lokalizacjach*',
        'сеть открывает магазины в новых местах',
        'the chain is opening shops in new locations',
      ],
    ],
    [
      [
        'Ta aplikacja chce znać moją *lokalizację*, choć to tylko kalkulator.',
        'Это приложение хочет знать, где я, хотя это всего лишь калькулятор.',
        'This app wants to know my location, though it’s only a calculator.',
      ],
      [
        'Szukamy biura w dobrej *lokalizacji*, blisko metra.',
        'Мы ищем офис в удобном месте, рядом с метро.',
        'We’re looking for an office in a good location, near the metro.',
      ],
      [
        'Teodor sprawdził *lokalizację* toalety, zanim kupił bilet do kina.',
        'Теодор выяснил, где туалет, прежде чем купить билет в кино.',
        'Teodor checked where the toilet was before buying a cinema ticket.',
      ],
    ],
    [
      ['udostępnić *lokalizację*', 'поделиться геопозицией', 'to share your location'],
      ['świetna *lokalizacja*', 'отличное расположение', 'a great location'],
    ]
  ),
  grosz: page(
    [
      'Sto groszy to złoty. Mówi się tak też o bardzo małych pieniądzach.',
      'Сто грошей – один злотый. Так говорят и о совсем мелких деньгах.',
      'A hundred grosze make a zloty. The word also means any tiny sum.',
    ],
    [
      ['ani *grosza*', 'ни копейки', 'not a penny'],
      ['dwa *grosze* reszty', 'два гроша сдачи', 'two grosze of change'],
      ['dziesięć *groszy*', 'десять грошей', 'ten grosze'],
      ['kupić za *grosze*', 'купить за копейки', 'to buy for next to nothing'],
      ['być bez *grosza*', 'сидеть без гроша', 'to be broke'],
      [
        'wspomóc kogoś *groszem*',
        'помочь кому-то копейкой',
        'to help somebody out with a bit of money',
      ],
    ],
    [
      [
        'Po wakacjach nie mam przy duszy ani *grosza*, za to mam muszelkę.',
        'После отпуска у меня за душой ни гроша, зато есть ракушка.',
        'After the holiday I haven’t a penny to my name, but I do have a shell.',
      ],
      [
        'Ten używany rower kupiłam za *grosze* i jeździ jak nowy.',
        'Этот подержанный велосипед я купила за копейки, а ездит он как новый.',
        'I bought this second-hand bike for next to nothing and it rides like new.',
      ],
      [
        'Teodor chce dorzucić swoje trzy *grosze*, więc usiądźcie wygodnie.',
        'Теодор хочет вставить свои пять копеек, так что садитесь поудобнее.',
        'Teodor wants to put in his two cents, so make yourselves comfortable.',
      ],
    ],
    [
      ['liczyć się z każdym *groszem*', 'считать каждую копейку', 'to watch every penny'],
      ['wtrącić swoje trzy *grosze*', 'вставить свои пять копеек', 'to put in your two cents'],
    ],
    [
      'Один grosz, dwa grosze, пять groszy. А «свои пять копеек» у поляков – trzy grosze.',
      'One grosz, two grosze, five groszy.',
    ]
  ),
  zakazać: page(
    [
      'Powiedzieć, że czegoś nie wolno robić.',
      'Сказать, что чего-то делать нельзя.',
      'To say that something is not allowed.',
    ],
    [
      ['*zakazać* palenia', 'запретить курение', 'to ban smoking'],
      ['*zakazali* nam parkować', 'нам запретили парковаться', 'they’ve forbidden us to park'],
      ['prawo tego *zakazuje*', 'закон это запрещает', 'the law forbids it'],
      [
        'szkoła *zakaże* używania telefonów',
        'школа запретит пользоваться телефонами',
        'the school is going to ban phones',
      ],
      [
        'nie *zakazuj* dziecku wszystkiego',
        'не запрещай ребёнку всё подряд',
        'don’t forbid the child everything',
      ],
    ],
    [
      [
        'Szefowa *zakazała* jedzenia śledzi przy biurku i wszyscy odetchnęli.',
        'Начальница запретила есть селёдку за рабочим столом, и все вздохнули с облегчением.',
        'The boss has banned herring at desks, and everyone has breathed a sigh of relief.',
      ],
      [
        'Regulamin basenu *zakazuje* skakania do wody z brzegu.',
        'Правила бассейна запрещают прыгать в воду с бортика.',
        'The pool rules forbid jumping in from the side.',
      ],
      [
        'Pan Rudek chętnie *zakazałby* dzwonków, a zwłaszcza swojego budzika.',
        'Рудек с радостью запретил бы все звонки, а особенно свой будильник.',
        'Rudek would gladly ban all bells, especially his own alarm clock.',
      ],
    ],
    [
      ['surowo *zakazać*', 'строго запретить', 'to strictly forbid'],
      ['*zakazać* wstępu', 'запретить вход', 'to bar entry'],
    ],
    [
      'Запрещают кому-то – дательный, а чего-то – родительный: zakazać dzieciom słodyczy.',
      'The person goes in the dative and the thing in the genitive: zakazać dzieciom słodyczy.',
    ]
  ),
  spór: page(
    [
      'Kiedy dwie strony nie mogą się zgodzić i długo o to walczą.',
      'Когда две стороны не могут договориться и долго это выясняют.',
      'When two sides can’t agree and argue it out for a long time.',
    ],
    [
      ['*spór* o pieniądze', 'спор из-за денег', 'a dispute over money'],
      ['rozstrzygnąć *spór*', 'разрешить спор', 'to settle a dispute'],
      ['być stroną *sporu*', 'быть стороной конфликта', 'to be a party to a dispute'],
      ['być w *sporze* z sąsiadem', 'быть в споре с соседом', 'to be in dispute with a neighbour'],
      ['nie lubię takich *sporów*', 'не люблю таких споров', 'I don’t like disputes like that'],
    ],
    [
      [
        '*Spór* między firmą a klientem rozwiązano bez sądu.',
        'Конфликт между фирмой и клиентом уладили без суда.',
        'The dispute between the company and the customer was settled out of court.',
      ],
      [
        'W naszym biurze *spory* o okno wybuchają codziennie około południa.',
        'В нашем офисе споры из-за окна вспыхивают каждый день около полудня.',
        'In our office the disputes over the window break out around noon every day.',
      ],
      [
        'Profesor wdał się w *spór* z automatem do kawy i na razie przegrywa.',
        'Профессор ввязался в спор с кофейным автоматом и пока проигрывает.',
        'The professor has got into a dispute with the coffee machine and is losing so far.',
      ],
    ],
    [
      ['*spór* o granice', 'спор о границах', 'a boundary dispute'],
      ['załagodzić *spór*', 'сгладить конфликт', 'to smooth over a dispute'],
    ],
    [
      'Спор на деньги – это zakład: założyć się o sto złotych. Spór – разногласие двух сторон, иногда и в суде.',
      'A bet is zakład, not spór: założyć się o sto złotych.',
    ]
  ),
  omówić: page(
    [
      'Porozmawiać o czymś dokładnie, punkt po punkcie.',
      'Подробно, по пунктам поговорить о чём-то.',
      'To talk something through in detail, point by point.',
    ],
    [
      ['*omówić* szczegóły', 'обсудить детали', 'to discuss the details'],
      ['*omówiliśmy* już wszystko', 'мы уже всё обсудили', 'we’ve covered everything'],
      [
        'nauczyciel *omawia* sprawdzian',
        'учитель разбирает контрольную',
        'the teacher is going over the test',
      ],
      ['*omówię* to z szefem', 'я обсужу это с начальником', 'I’ll discuss it with the boss'],
      [
        '*omawiali* każdy punkt umowy',
        'они разбирали каждый пункт договора',
        'they went through every clause',
      ],
    ],
    [
      [
        'Zanim podpiszesz umowę, *omów* ją z kimś, kto czyta drobny druk.',
        'Прежде чем подписать договор, обсуди его с тем, кто читает мелкий шрифт.',
        'Before you sign the contract, go over it with somebody who reads the small print.',
      ],
      [
        'Trzy godziny *omawialiśmy*, kto kupi ciasto na następne zebranie.',
        'Три часа мы обсуждали, кто купит пирог к следующему собранию.',
        'We spent three hours discussing who would buy the cake for the next meeting.',
      ],
      [
        'Lekarka spokojnie *omówiła* ze mną wyniki badań.',
        'Врач спокойно обсудила со мной результаты анализов.',
        'The doctor calmly went through my test results with me.',
      ],
    ],
    [
      ['*omówić* sprawę', 'обсудить вопрос', 'to discuss the matter'],
      ['*omówić* coś na spokojnie', 'спокойно обсудить что-то', 'to talk something over calmly'],
    ],
    [
      'Обсудить что – без предлога: omówić plan. Не omówić o planie.',
      'It takes a direct object: omówić plan, never omówić o planie.',
    ]
  ),
  zaginiony: page(
    [
      'Ktoś lub coś, czego nie można znaleźć i nie wiadomo, gdzie jest.',
      'Тот, кого не могут найти и о ком неизвестно, где он.',
      'Somebody or something that can’t be found and nobody knows where it is.',
    ],
    [
      ['*zaginiony* turysta', 'пропавший турист', 'a missing hiker'],
      ['*zaginiona* walizka', 'пропавший чемодан', 'a missing suitcase'],
      ['rodzina *zaginionego*', 'семья пропавшего', 'the missing man’s family'],
      ['szukać *zaginionych* dzieci', 'искать пропавших детей', 'to search for missing children'],
      ['film o *zaginionym* mieście', 'фильм о затерянном городе', 'a film about a lost city'],
    ],
    [
      [
        '*Zaginiony* pies znalazł się pod cukiernią i wcale nie chciał wracać.',
        'Пропавшая собака нашлась у кондитерской и совсем не хотела возвращаться.',
        'The missing dog turned up outside the cake shop and had no wish to go home.',
      ],
      [
        'Policja publikuje zdjęcie *zaginionej* kobiety i prosi o pomoc.',
        'Полиция публикует фотографию пропавшей женщины и просит помочь.',
        'The police have published a photo of the missing woman and are asking for help.',
      ],
      [
        'Profesor od lat opisuje *zaginione* miasto, a nie może znaleźć własnej teczki.',
        'Профессор годами описывает затерянный город, а собственный портфель найти не может.',
        'The professor has been describing a lost city for years and can’t find his own briefcase.',
      ],
    ],
    [
      ['*zaginiony* bez wieści', 'пропавший без вести', 'missing without trace'],
      ['uznać za *zaginionego*', 'признать пропавшим', 'to declare missing'],
    ]
  ),
  sól: page(
    [
      'Białe kryształki, które dają słony smak.',
      'Белые кристаллики, которые делают еду солёной.',
      'White grains that make food taste salty.',
    ],
    [
      ['szczypta *soli*', 'щепотка соли', 'a pinch of salt'],
      ['*sól* kuchenna', 'поваренная соль', 'table salt'],
      ['woda z *solą*', 'вода с солью', 'salted water'],
      ['chodnik posypany *solą*', 'тротуар, посыпанный солью', 'a salted pavement'],
      ['*sole* do kąpieli', 'соли для ванны', 'bath salts'],
    ],
    [
      [
        'Kup *sól* i olej, bo w kuchni zostały same przyprawy do pierników.',
        'Купи соль и масло: на кухне остались одни пряности для пряников.',
        'Buy salt and oil, all that’s left in the kitchen is gingerbread spice.',
      ],
      [
        'Zimą *sól* na chodnikach niszczy buty.',
        'Зимой соль на тротуарах портит обувь.',
        'In winter the salt on the pavements ruins shoes.',
      ],
      [
        'Szarlotka pomyliła *sól* z cukrem i wyszła jej bardzo poważna szarlotka.',
        'Шарлотка перепутала соль с сахаром, и получился очень серьёзный яблочный пирог.',
        'Szarlotka mixed up salt and sugar and produced a very serious apple pie.',
      ],
    ],
    [
      ['*sól* i pieprz', 'соль и перец', 'salt and pepper'],
      ['*sól* morska', 'морская соль', 'sea salt'],
    ],
    [
      'Ó только в форме sól, дальше везде o: szczypta soli, woda z solą.',
      'The ó is only in sól, all the other forms have o: szczypta soli, woda z solą.',
    ]
  ),
  cela: page(
    [
      'Mały pokój w więzieniu albo w klasztorze.',
      'Маленькая комната в тюрьме или монастыре: камера или келья.',
      'A small room in a prison or a monastery.',
    ],
    [
      ['ciasna *cela*', 'тесная камера', 'a cramped cell'],
      ['drzwi *celi*', 'дверь камеры', 'the cell door'],
      ['opuścić *celę*', 'покинуть камеру', 'to leave the cell'],
      ['zamknąć kogoś w *celi*', 'запереть кого-то в камере', 'to lock somebody in a cell'],
      ['korytarz z *celami*', 'коридор с камерами', 'a corridor lined with cells'],
    ],
    [
      [
        'W dawnym klasztorze każdy mnich miał własną *celę* z łóżkiem i stołem.',
        'В старом монастыре у каждого монаха была своя келья с кроватью и столом.',
        'In the old monastery every monk had his own cell with a bed and a table.',
      ],
      [
        'Mój pokój w akademiku był jak *cela*, tylko z lodówką.',
        'Моя комната в общежитии была как камера, только с холодильником.',
        'My room in the hall of residence was like a cell, only with a fridge.',
      ],
      [
        'W filmie bohater przez rok kopał tunel z *celi* łyżką.',
        'В фильме герой целый год рыл ложкой подкоп из камеры.',
        'In the film the hero spent a year digging a tunnel out of his cell with a spoon.',
      ],
    ],
    [
      ['*cela* więzienna', 'тюремная камера', 'a prison cell'],
      ['*cela* klasztorna', 'монастырская келья', 'a monk’s cell'],
    ],
    [
      'Камера, которой снимают, – kamera или aparat. Тюремная камера – cela.',
      'A film camera is kamera; a prison cell is cela.',
    ]
  ),
  opracować: page(
    [
      'Starannie przygotować coś od początku, na przykład plan albo metodę.',
      'Тщательно и с нуля подготовить что-то: план, метод, программу.',
      'To prepare something carefully from scratch: a plan, a method, a programme.',
    ],
    [
      ['*opracować* nowy system', 'разработать новую систему', 'to develop a new system'],
      ['*opracowali* strategię', 'они разработали стратегию', 'they’ve drawn up a strategy'],
      [
        '*opracuję* to do piątku',
        'я подготовлю это к пятнице',
        'I’ll have it worked out by Friday',
      ],
      [
        'zespół *opracowuje* raport',
        'команда готовит отчёт',
        'the team is putting a report together',
      ],
      [
        '*opracowała* własny przepis',
        'она придумала собственный рецепт',
        'she worked out her own recipe',
      ],
    ],
    [
      [
        'Musimy *opracować* plan dnia, bo inaczej wszyscy wstaną w południe.',
        'Нам нужно составить распорядок дня, иначе все встанут в полдень.',
        'We need to draw up a timetable, or everyone will get up at noon.',
      ],
      [
        'Naukowcy *opracowali* nową metodę badania wody.',
        'Учёные разработали новый метод анализа воды.',
        'Scientists have developed a new method of testing water.',
      ],
      [
        'Profesor od roku *opracowuje* sposób na niegubienie okularów.',
        'Профессор уже год разрабатывает способ не терять очки.',
        'The professor has spent a year working on a method of not losing his glasses.',
      ],
    ],
    [
      ['*opracować* plan działania', 'разработать план действий', 'to draw up a plan of action'],
      ['*opracować* szczegółowo', 'подробно проработать', 'to work out in detail'],
    ]
  ),
  twórca: page(
    [
      'Ktoś, kto coś wymyślił i zrobił, na przykład film albo program.',
      'Тот, кто что-то придумал и создал: фильм, игру, программу.',
      'Somebody who thought something up and made it: a film, a game, a programme.',
    ],
    [
      ['*twórca* filmu', 'создатель фильма', 'the maker of the film'],
      ['wywiad z *twórcą*', 'интервью с создателем', 'an interview with the creator'],
      ['nagroda dla *twórców*', 'награда для создателей', 'an award for the makers'],
      ['młodzi *twórcy*', 'молодые авторы', 'young creators'],
      ['poznać *twórcę*', 'познакомиться с автором', 'to meet the creator'],
    ],
    [
      [
        '*Twórcy* serialu obiecują, że w trzecim sezonie coś się w końcu wydarzy.',
        'Создатели сериала обещают, что в третьем сезоне наконец что-то произойдёт.',
        'The makers of the series promise that something will finally happen in season three.',
      ],
      [
        'Na wystawie można porozmawiać z *twórcami* rzeźb.',
        'На выставке можно поговорить с авторами скульптур.',
        'At the exhibition you can talk to the people who made the sculptures.',
      ],
      [
        'Jestem jedynym *twórcą* tego sosu i nie przyznam się, co w nim jest.',
        'Я единственный создатель этого соуса и не признаюсь, что в нём.',
        'I am the sole creator of this sauce and I’m not saying what’s in it.',
      ],
    ],
    [
      ['*twórca* internetowy', 'интернет-автор, блогер', 'an online creator'],
      ['*twórcy* programu', 'создатели программы', 'the makers of the programme'],
    ],
    [
      'Twórca склоняется как женское слово, но оно мужского рода: ten twórca, znam tego twórcę, ci twórcy.',
      'It declines like a feminine noun but is masculine: ten twórca, ci twórcy.',
    ]
  ),
  odczuwać: page(
    [
      'Czuć coś w ciele albo w sobie, na przykład ból, głód czy radość.',
      'Чувствовать что-то телом или душой: боль, голод, радость.',
      'To feel something in your body or inside you: pain, hunger, joy.',
    ],
    [
      ['*odczuwam* zmęczenie', 'я чувствую усталость', 'I feel tired'],
      ['*odczuwa* brak snu', 'на нём сказывается недосып', 'the lack of sleep is telling on him'],
      ['*odczuwali* to wszyscy', 'это чувствовали все', 'everyone felt it'],
      [
        'przy wietrze *odczuwamy* większy chłód',
        'на ветру нам кажется холоднее',
        'we feel the cold more in the wind',
      ],
      ['nie *odczuwasz* głodu?', 'ты не чувствуешь голода?', 'don’t you feel hungry?'],
    ],
    [
      [
        'Jeśli nadal *odczuwasz* ból, idź do lekarza.',
        'Если всё ещё чувствуешь боль, сходи к врачу.',
        'If you still feel pain, go and see a doctor.',
      ],
      [
        'Pan Rudek *odczuwa* silną potrzebę drzemki zawsze wtedy, gdy trzeba zmywać.',
        'Рудек ощущает острую потребность вздремнуть всякий раз, когда надо мыть посуду.',
        'Rudek feels a powerful need for a nap whenever there is washing-up to be done.',
      ],
      [
        'Mieszkańcy *odczuwają* już skutki remontu drogi.',
        'Жители уже ощущают на себе последствия ремонта дороги.',
        'Residents are already feeling the effects of the roadworks.',
      ],
    ],
    [
      ['*odczuwać* ulgę', 'испытывать облегчение', 'to feel relief'],
      ['*odczuwać* skutki', 'ощущать последствия', 'to feel the effects'],
    ]
  ),
  uraz: page(
    [
      'Uszkodzenie ciała po uderzeniu albo upadku. Też: niechęć po złym przeżyciu.',
      'Повреждение тела после удара или падения. А ещё стойкая неприязнь после плохого опыта.',
      'Damage to the body from a blow or a fall. Also a lasting aversion after a bad experience.',
    ],
    [
      ['*uraz* kręgosłupa', 'травма позвоночника', 'a spinal injury'],
      ['doznać *urazu*', 'получить травму', 'to suffer an injury'],
      ['po *urazie* kolana', 'после травмы колена', 'after a knee injury'],
      ['leczyć *urazy*', 'лечить травмы', 'to treat injuries'],
      ['przyczyna wielu *urazów*', 'причина многих травм', 'the cause of many injuries'],
    ],
    [
      [
        'Po upadku z drabiny nie miał poważnych *urazów*.',
        'После падения со стремянки серьёзных травм у него не было.',
        'He had no serious injuries after falling off the ladder.',
      ],
      [
        'Kask chroni głowę przed *urazem*, nawet jeśli psuje fryzurę.',
        'Шлем защищает голову от травмы, даже если портит причёску.',
        'A helmet protects your head from injury, even if it spoils your hairstyle.',
      ],
      [
        'Od tamtych kolonii mam *uraz* do zupy mlecznej.',
        'С того самого лагеря у меня отвращение к молочному супу.',
        'Ever since that summer camp I’ve had a thing against milk soup.',
      ],
    ],
    [
      ['mieć *uraz* do czegoś', 'питать неприязнь к чему-то', 'to have an aversion to something'],
      ['*uraz* głowy', 'травма головы', 'a head injury'],
    ],
    [
      '«Травма ноги» – uraz nogi. Uraz do kogoś – это уже обида или неприязнь.',
      'Uraz nogi is a leg injury, but uraz do kogoś is a grudge against somebody.',
    ]
  ),
  dochodzenie: page(
    [
      'Sprawdzanie przez policję albo inny urząd, co się naprawdę stało.',
      'Когда полиция или другой орган выясняет, что произошло на самом деле.',
      'The police or an authority finding out what really happened.',
    ],
    [
      ['prowadzić *dochodzenie*', 'вести расследование', 'to conduct an inquiry'],
      ['w toku *dochodzenia*', 'в ходе расследования', 'in the course of the inquiry'],
      [
        'policja zajmuje się *dochodzeniem*',
        'полиция занята расследованием',
        'the police are busy with the inquiry',
      ],
      ['wynik *dochodzenia*', 'результат расследования', 'the outcome of the investigation'],
      [
        'po wstępnym *dochodzeniu*',
        'после предварительного расследования',
        'after a preliminary inquiry',
      ],
      ['dwa osobne *dochodzenia*', 'два отдельных расследования', 'two separate investigations'],
    ],
    [
      [
        '*Dochodzenie* wykazało, że przyczyną pożaru było stare gniazdko.',
        'Расследование показало, что причиной пожара была старая розетка.',
        'The investigation showed that an old socket caused the fire.',
      ],
      [
        'W sprawie zniknięcia sernika wszczęto domowe *dochodzenie*.',
        'По делу об исчезновении сырника начато домашнее расследование.',
        'A domestic inquiry has been opened into the disappearance of the cheesecake.',
      ],
      [
        'Policja nie podaje szczegółów, bo *dochodzenie* jeszcze trwa.',
        'Полиция не сообщает подробностей, потому что расследование ещё идёт.',
        'The police are giving no details because the inquiry is still under way.',
      ],
    ],
    [
      ['*dochodzenie* w sprawie', 'расследование по делу', 'an inquiry into'],
      ['wszcząć *dochodzenie*', 'начать расследование', 'to open an investigation'],
    ]
  ),
  karny: page(
    [
      'Związany z karą albo przestępstwami. „Karny” to też strzał z jedenastu metrów.',
      'Связанный с наказанием и преступлениями. Ещё так называют пенальти.',
      'To do with punishment or crime. Also a penalty kick in football.',
    ],
    [
      ['prawo *karne*', 'уголовное право', 'criminal law'],
      ['sprawa *karna*', 'уголовное дело', 'a criminal case'],
      [
        'ponieść odpowiedzialność *karną*',
        'понести уголовную ответственность',
        'to be held criminally liable',
      ],
      ['strzelić z rzutu *karnego*', 'забить с пенальти', 'to score from a penalty'],
      ['odsetki *karne*', 'штрафные проценты, пени', 'penalty interest'],
    ],
    [
      [
        'Za spóźnienie z opłatą bank naliczył nam *karne* odsetki.',
        'За просрочку платежа банк начислил нам пени.',
        'The bank charged us penalty interest for paying late.',
      ],
      [
        'Kodeks *karny* mówi, co jest przestępstwem i jaka grozi za nie kara.',
        'Уголовный кодекс говорит, что является преступлением и какое за него грозит наказание.',
        'The penal code says what is a crime and what punishment it carries.',
      ],
      [
        'Nasz bramkarz obronił *karnego* i od tygodnia nie płaci za kawę.',
        'Наш вратарь отбил пенальти и уже неделю не платит за кофе.',
        'Our goalkeeper saved a penalty and hasn’t paid for a coffee all week.',
      ],
    ],
    [
      ['kodeks *karny*', 'уголовный кодекс', 'the penal code'],
      ['rzut *karny*', 'пенальти', 'a penalty kick'],
    ],
    [
      '«Штраф» за парковку – не «карный», а mandat. «Уголовный» – именно karny.',
      'A parking fine is a mandat; karny is “criminal” or “penalty”.',
    ]
  ),
  wysłuchać: page(
    [
      'Słuchać kogoś albo czegoś do samego końca, z uwagą.',
      'Внимательно послушать кого-то или что-то до конца.',
      'To listen to somebody or something attentively, right to the end.',
    ],
    [
      ['*wysłuchać* do końca', 'выслушать до конца', 'to hear out to the end'],
      ['nikt mnie nie *wysłucha*', 'никто меня не выслушает', 'nobody will hear me out'],
      ['*wysłuchaliśmy* koncertu', 'мы прослушали концерт', 'we listened to the concert'],
      ['sąd *wysłuchał* świadków', 'суд заслушал свидетелей', 'the court heard the witnesses'],
      [
        '*wysłucham* cię po kolacji',
        'я выслушаю тебя после ужина',
        'I’ll hear you out after supper',
      ],
    ],
    [
      [
        'Dziękuję, że mnie *wysłuchałaś*, od razu mi lżej.',
        'Спасибо, что ты меня выслушала, мне сразу полегчало.',
        'Thank you for hearing me out, I feel better already.',
      ],
      [
        'Lekarz cierpliwie *wysłuchał* wszystkich objawów, także tych z internetu.',
        'Врач терпеливо выслушал все симптомы, в том числе вычитанные в интернете.',
        'The doctor patiently heard all the symptoms, including the ones from the internet.',
      ],
      [
        'Proszę *wysłuchać* nagrania i odpowiedzieć na pytania.',
        'Прослушайте запись и ответьте на вопросы.',
        'Please listen to the recording and answer the questions.',
      ],
    ],
    [
      ['*wysłuchać* prośby', 'выслушать просьбу', 'to listen to a request'],
      ['*wysłuchać* uważnie', 'внимательно выслушать', 'to listen carefully'],
    ],
    [
      'По-русски «выслушать историю», а по-польски с родительным: wysłuchać historii, wysłuchać koncertu.',
      'What you hear out goes in the genitive: wysłuchać historii, wysłuchać koncertu.',
    ]
  ),
  odbić: page(
    [
      'Sprawić, że coś wraca, na przykład piłka, światło albo głos.',
      'Сделать так, чтобы что-то вернулось назад: мяч, свет, звук.',
      'To send something back: a ball, light or sound.',
    ],
    [
      ['*odbić* piłkę', 'отбить мяч', 'to hit the ball back'],
      ['lustro *odbija* światło', 'зеркало отражает свет', 'a mirror reflects light'],
      [
        'koleżanka *odbiła* jej chłopaka',
        'подруга увела у неё парня',
        'a friend stole her boyfriend',
      ],
      [
        'stres *odbija* się na zdrowiu',
        'стресс сказывается на здоровье',
        'stress takes its toll on your health',
      ],
      ['*odbij* mi to na ksero', 'отксерь мне это', 'run me off a photocopy of this'],
    ],
    [
      [
        'Białe ściany *odbijają* światło i pokój wydaje się większy.',
        'Белые стены отражают свет, и комната кажется больше.',
        'White walls reflect the light and the room looks bigger.',
      ],
      [
        'Statek *odbił* od brzegu, a pan Rudek dopiero szukał biletu.',
        'Корабль отчалил от берега, а Рудек всё ещё искал билет.',
        'The boat pulled away from the shore while Rudek was still looking for his ticket.',
      ],
      [
        'Brak snu szybko *odbije* się na twojej pracy.',
        'Недосып быстро скажется на твоей работе.',
        'Lack of sleep will soon tell on your work.',
      ],
    ],
    [
      ['*odbić* się echem', 'отозваться эхом', 'to echo'],
      ['*odbić* kartę przy wejściu', 'отметиться картой на входе', 'to clock in with your card'],
    ],
    [
      '«Это сказывается на здоровье» – to się odbija na zdrowiu: na и местный падеж.',
      'To affect something is odbijać się na with the locative.',
    ]
  ),
  sława: page(
    [
      'Kiedy wiele osób o kimś wie i mówi. Tak nazywa się też bardzo znana osoba.',
      'Когда о человеке многие знают и говорят. Так называют и саму знаменитость.',
      'When lots of people know and talk about you. Also a famous person.',
    ],
    [
      ['marzyć o *sławie*', 'мечтать о славе', 'to dream of fame'],
      ['zdobyć *sławę*', 'прославиться', 'to win fame'],
      ['cieszyć się złą *sławą*', 'пользоваться дурной славой', 'to have a bad name'],
      ['szczyt *sławy*', 'вершина славы', 'the height of fame'],
      [
        'na konferencję przyjechały *sławy* medycyny',
        'на конференцию приехали светила медицины',
        'leading lights of medicine came to the conference',
      ],
    ],
    [
      [
        'Dzejson zdobył *sławę* w dzielnicy jako fryzjer, który podnosi klientów razem z fotelem.',
        'Джейсон прославился в районе как парикмахер, поднимающий клиентов вместе с креслом.',
        'Dzejson won local fame as the hairdresser who lifts clients chair and all.',
      ],
      [
        'Ta ulica cieszy się złą *sławą*, choć mieszkają tu głównie emeryci.',
        'У этой улицы дурная слава, хотя живут тут в основном пенсионеры.',
        'This street has a bad name, though mostly pensioners live here.',
      ],
      [
        'Aktor mówi, że *sława* męczy, i pokazuje to w każdym wywiadzie.',
        'Актёр говорит, что слава утомляет, и демонстрирует это в каждом интервью.',
        'The actor says fame is exhausting and shows it in every interview.',
      ],
    ],
    [
      ['światowa *sława*', 'мировая известность', 'world fame'],
      ['żądny *sławy*', 'жаждущий славы', 'hungry for fame'],
    ]
  ),
  wizerunek: page(
    [
      'To, jak ktoś lub coś wygląda w oczach innych. Też: podobizna.',
      'То, каким человек или фирма выглядит в глазах других. Ещё это изображение лица.',
      'How a person or a company looks to others. Also a likeness.',
    ],
    [
      ['dbać o *wizerunek*', 'заботиться об имидже', 'to look after your image'],
      ['zmiana *wizerunku*', 'смена имиджа', 'an image change'],
      [
        'moneta z *wizerunkiem* króla',
        'монета с изображением короля',
        'a coin with the king’s likeness',
      ],
      ['to szkodzi naszemu *wizerunkowi*', 'это вредит нашему имиджу', 'it damages our image'],
      ['ochrona *wizerunku*', 'защита права на изображение', 'the protection of image rights'],
    ],
    [
      [
        'Bez zgody zwykle nie wolno publikować czyjegoś *wizerunku*.',
        'Без согласия человека его изображение обычно публиковать нельзя.',
        'You usually mustn’t publish somebody’s likeness without their consent.',
      ],
      [
        'Karolina zmieniła *wizerunek*: ma nowe okulary i mówi wolniej.',
        'Каролина сменила имидж: у неё новые очки, и говорит она медленнее.',
        'Karolina has changed her image: new glasses, and she talks more slowly.',
      ],
      [
        'Jedna zła opinia w internecie może zepsuć *wizerunek* restauracji.',
        'Один плохой отзыв в интернете может испортить репутацию ресторана.',
        'A single bad review online can spoil a restaurant’s image.',
      ],
    ],
    [
      ['*wizerunek* firmy', 'имидж компании', 'a company’s image'],
      ['poprawić *wizerunek*', 'улучшить имидж', 'to improve one’s image'],
    ]
  ),
  ważyć: page(
    [
      'Mieć jakiś ciężar albo sprawdzać go na wadze.',
      'Иметь какой-то вес или определять его на весах.',
      'To have a certain weight, or to find it out on scales.',
    ],
    [
      ['ile *ważysz*?', 'сколько ты весишь?', 'how much do you weigh?'],
      ['paczka *waży* dwa kilo', 'посылка весит два кило', 'the parcel weighs two kilos'],
      [
        '*ważę* mąkę na ciasto',
        'я взвешиваю муку для теста',
        'I’m weighing the flour for the dough',
      ],
      [
        'walizki *ważyły* za dużo',
        'чемоданы весили слишком много',
        'the suitcases weighed too much',
      ],
      ['*ważmy* słowa', 'будем взвешивать слова', 'let’s weigh our words'],
    ],
    [
      [
        'Na lotnisku okazało się, że walizka *waży* o pięć kilo za dużo.',
        'В аэропорту выяснилось, что чемодан весит на пять кило больше нормы.',
        'At the airport the suitcase turned out to be five kilos over.',
      ],
      [
        'Dzejson *waży* sto kilo i twierdzi, że to głównie fryzura.',
        'Джейсон весит сто кило и уверяет, что это в основном причёска.',
        'Dzejson weighs a hundred kilos and says it’s mostly hairstyle.',
      ],
      [
        'Lekarka *ważyła* niemowlę, a ono wcale nie miało na to ochoty.',
        'Врач взвешивала младенца, а тому этого совсем не хотелось.',
        'The doctor was weighing the baby, who was not at all keen.',
      ],
    ],
    [
      ['*ważyć* się codziennie', 'взвешиваться каждый день', 'to weigh yourself every day'],
      ['*ważyć* słowa', 'взвешивать слова', 'to choose your words carefully'],
    ],
    [
      'И «весить», и «взвешивать» – ważyć. «Взвеситься» – zważyć się.',
      'Ważyć covers both having a weight and weighing something.',
    ]
  ),
  imperium: page(
    [
      'Ogromne państwo, które rządzi wieloma krajami. Też: wielka firma.',
      'Огромное государство, которое правит многими землями. А ещё гигантская фирма.',
      'A huge state ruling many lands. Also a giant business.',
    ],
    [
      ['upadek *imperium*', 'падение империи', 'the fall of the empire'],
      ['granice *imperiów*', 'границы империй', 'the borders of empires'],
      ['dwa *imperia*', 'две империи', 'two empires'],
      ['rządzić *imperium* medialnym', 'управлять медиаимперией', 'to run a media empire'],
      ['film o dawnych *imperiach*', 'фильм о древних империях', 'a film about ancient empires'],
    ],
    [
      [
        'Rzymskie *imperium* zostawiło po sobie drogi, mosty i dużo dat do zapamiętania.',
        'Римская империя оставила после себя дороги, мосты и много дат для зубрёжки.',
        'The Roman Empire left behind roads, bridges and a lot of dates to learn.',
      ],
      [
        'Ta rodzina zbudowała hotelowe *imperium* od małego pensjonatu.',
        'Эта семья построила гостиничную империю, начав с маленького пансиона.',
        'The family built a hotel empire starting from a small guest house.',
      ],
      [
        'Balkon to moje zielone *imperium*: trzy doniczki i konewka.',
        'Балкон – моя зелёная империя: три горшка и лейка.',
        'My balcony is my green empire: three pots and a watering can.',
      ],
    ],
    [
      ['*imperium* rzymskie', 'Римская империя', 'the Roman Empire'],
      ['*imperium* finansowe', 'финансовая империя', 'a financial empire'],
    ],
    [
      'Imperium – среднего рода и в единственном числе не склоняется: w tym imperium.',
      'It is neuter and doesn’t change in the singular: w tym imperium.',
    ]
  ),
  izba: page(
    [
      'Dawny pokój w wiejskim domu. Też: część parlamentu albo organizacja.',
      'Комната в старом деревенском доме. Ещё палата парламента или объединение.',
      'A room in an old country house. Also a house of parliament or a chamber of members.',
    ],
    [
      ['*izba* niższa', 'нижняя палата', 'the lower house'],
      ['w wiejskiej *izbie*', 'в деревенской горнице', 'in a cottage room'],
      ['członek *izby* lekarskiej', 'член врачебной палаты', 'a member of the medical chamber'],
      [
        'urządzić *izbę* po dawnemu',
        'обставить горницу по-старинному',
        'to furnish a room the old way',
      ],
      ['obie *izby* parlamentu', 'обе палаты парламента', 'both houses of parliament'],
      [
        'zapisać się do *izby* handlowej',
        'вступить в торговую палату',
        'to join the chamber of commerce',
      ],
    ],
    [
      [
        'Po wypadku na rowerze pojechaliśmy na *izbę* przyjęć.',
        'После падения с велосипеда мы поехали в приёмный покой.',
        'After the bike accident we went to the hospital admissions room.',
      ],
      [
        'Ustawa przeszła przez obie *izby* i czeka na podpis prezydenta.',
        'Закон прошёл обе палаты и ждёт подписи президента.',
        'The bill has passed both houses and is waiting for the president’s signature.',
      ],
      [
        'W tej małej *izbie* mieszkało kiedyś osiem osób i koza.',
        'В этой маленькой горнице когда-то жили восемь человек и коза.',
        'Eight people and a goat once lived in this little room.',
      ],
    ],
    [
      ['*izba* przyjęć', 'приёмный покой', 'hospital admissions'],
      ['*izba* handlowa', 'торговая палата', 'chamber of commerce'],
    ],
    [
      'Приёмный покой в больнице – izba przyjęć. А «изба» как дом по-польски chata.',
      'A peasant hut as a house is chata; izba is a room in it.',
    ]
  ),
  zupa: page(
    [
      'Płynne, gorące danie z warzywami, które je się łyżką.',
      'Жидкое горячее блюдо, которое едят ложкой.',
      'A hot liquid dish eaten with a spoon.',
    ],
    [
      ['talerz *zupy*', 'тарелка супа', 'a bowl of soup'],
      ['ugotować *zupę*', 'сварить суп', 'to make soup'],
      ['pierogi po *zupie*', 'вареники после супа', 'dumplings after the soup'],
      ['duży wybór *zup*', 'большой выбор супов', 'a wide choice of soups'],
      ['garnek z *zupą*', 'кастрюля с супом', 'a pot of soup'],
    ],
    [
      [
        'W niedzielę u nas zawsze jest rosół, a w poniedziałek *zupa* pomidorowa z tego rosołu.',
        'По воскресеньям у нас всегда бульон, а в понедельник томатный суп из этого бульона.',
        'On Sundays we always have broth, and on Monday tomato soup made from it.',
      ],
      [
        'Uważaj, *zupa* jest bardzo gorąca.',
        'Осторожно, суп очень горячий.',
        'Careful, the soup is very hot.',
      ],
      [
        'Teodor posolił *zupę* dwa razy, bo rozmawiał przez telefon.',
        'Теодор посолил суп дважды, потому что говорил по телефону.',
        'Teodor salted the soup twice because he was on the phone.',
      ],
    ],
    [
      ['*zupa* jarzynowa', 'овощной суп', 'vegetable soup'],
      ['*zupa* dnia', 'суп дня', 'soup of the day'],
    ],
    [
      'Суп по-польски женского рода: ta zupa, dobra zupa.',
      'It’s a feminine word: ta zupa, dobra zupa.',
    ]
  ),
  zdobycie: page(
    [
      'Uzyskanie czegoś z trudem: nagrody, szczytu, pracy.',
      'Когда чего-то добиваются с трудом: приза, вершины, места.',
      'Getting hold of something that takes effort: a prize, a summit, a job.',
    ],
    [
      ['*zdobycie* medalu', 'завоевание медали', 'winning a medal'],
      ['trudny do *zdobycia*', 'который трудно достать', 'hard to get'],
      ['po *zdobyciu* dyplomu', 'после получения диплома', 'after getting your degree'],
      ['walka o *zdobycie* klienta', 'борьба за клиента', 'the fight to win a customer'],
      ['przed *zdobyciem* prawa jazdy', 'до получения прав', 'before getting a driving licence'],
    ],
    [
      [
        '*Zdobycie* wizy trwało trzy miesiące i cztery wizyty w urzędzie.',
        'Получение визы заняло три месяца и четыре визита в учреждение.',
        'Getting the visa took three months and four visits to the office.',
      ],
      [
        'Celem wyprawy jest *zdobycie* najwyższej góry w okolicy, czyli pagórka za naszą wsią.',
        'Цель экспедиции – покорить высочайшую гору в округе, то есть холм за деревней.',
        'The aim of the expedition is to conquer the highest mountain around, a hillock beyond the village.',
      ],
      [
        'Ten składnik jest u nas nie do *zdobycia*, więc dam zwykły ser.',
        'Этот ингредиент у нас не достать, поэтому положу обычный сыр.',
        'You can’t get that ingredient here, so I’ll use ordinary cheese.',
      ],
    ],
    [
      ['nie do *zdobycia*', 'невозможно достать', 'impossible to get'],
      ['*zdobycie* władzy', 'захват власти', 'the seizing of power'],
    ],
    [
      '«Добыча» угля – wydobycie. А zdobycie – получение или завоевание.',
      'Mining coal is wydobycie; zdobycie is obtaining or conquering.',
    ]
  ),
  władca: page(
    [
      'Ktoś, kto rządzi krajem, na przykład król albo cesarz.',
      'Тот, кто правит страной, например король или император.',
      'Somebody who rules a country, such as a king or an emperor.',
    ],
    [
      ['potężny *władca*', 'могущественный правитель', 'a powerful ruler'],
      ['zamek *władcy*', 'замок правителя', 'the ruler’s castle'],
      ['służyć *władcy*', 'служить правителю', 'to serve a ruler'],
      ['portrety dawnych *władców*', 'портреты прежних правителей', 'portraits of former rulers'],
      ['być *władcą* pilota', 'быть повелителем пульта', 'to be lord of the remote control'],
    ],
    [
      [
        'Przewodnik opowiadał o *władcy*, który zbudował ten zamek i nigdy w nim nie spał.',
        'Экскурсовод рассказывал о правителе, который построил этот замок и ни разу в нём не ночевал.',
        'The guide told us about the ruler who built this castle and never slept in it.',
      ],
      [
        'Na banknotach możesz zobaczyć polskich *władców*.',
        'На банкнотах можно увидеть польских правителей.',
        'You can see Polish rulers on the banknotes.',
      ],
      [
        'Pan Rudek jest niekwestionowanym *władcą* kanapy.',
        'Рудек – бесспорный повелитель дивана.',
        'Rudek is the undisputed lord of the sofa.',
      ],
    ],
    [
      ['*władca* absolutny', 'абсолютный монарх', 'an absolute ruler'],
      ['*władca* świata', 'властелин мира', 'master of the world'],
    ],
    [
      'Склоняется как женское, но род мужской: ten władca, ci władcy, widzę władcę.',
      'It declines like a feminine noun but is masculine: ten władca.',
    ]
  ),
  prasowy: page(
    [
      'Związany z gazetami i dziennikarzami.',
      'Связанный с газетами и журналистами.',
      'Connected with newspapers and journalists.',
    ],
    [
      ['konferencja *prasowa*', 'пресс-конференция', 'a press conference'],
      ['rzecznik *prasowy*', 'пресс-секретарь', 'a press officer'],
      ['komunikat *prasowy*', 'пресс-релиз', 'a press release'],
      ['według źródeł *prasowych*', 'по данным прессы', 'according to press sources'],
      ['biuro *prasowe*', 'пресс-служба', 'a press office'],
    ],
    [
      [
        'Według doniesień *prasowych* nowy most otworzą wiosną.',
        'По сообщениям прессы, новый мост откроют весной.',
        'According to press reports, the new bridge will open in spring.',
      ],
      [
        'Karolina dostała komunikat *prasowy* o wystawie dyń i czytała go bardzo poważnym głosem.',
        'Каролине пришёл пресс-релиз о выставке тыкв, и она прочитала его очень серьёзным голосом.',
        'Karolina got a press release about a pumpkin show and read it in a very solemn voice.',
      ],
      [
        'Ich rzecznik *prasowy* nie odbiera telefonu od poniedziałku.',
        'Их пресс-секретарь не берёт трубку с понедельника.',
        'Their press officer hasn’t answered the phone since Monday.',
      ],
    ],
    [
      ['zwołać konferencję *prasową*', 'созвать пресс-конференцию', 'to call a press conference'],
      ['artykuł *prasowy*', 'газетная статья', 'a newspaper article'],
    ],
    [
      'Prasowy – о газетах и журналистах, а похожее prasować значит «гладить утюгом».',
      'Prasowy is about the press; prasować means “to iron”.',
    ]
  ),
  świąteczny: page(
    [
      'Związany ze świętami, na przykład z Bożym Narodzeniem.',
      'Связанный с праздниками, особенно с Рождеством и Пасхой.',
      'Connected with holidays such as Christmas or Easter.',
    ],
    [
      ['*świąteczny* nastrój', 'праздничное настроение', 'a festive mood'],
      ['*świąteczne* zakupy', 'предпраздничные покупки', 'Christmas shopping'],
      ['dzień *świąteczny*', 'праздничный день', 'a public holiday'],
      ['w okresie *świątecznym*', 'в праздничный период', 'over the holiday season'],
      ['życzenia *świąteczne*', 'поздравления с праздником', 'season’s greetings'],
    ],
    [
      [
        'W dni *świąteczne* autobusy jeżdżą rzadziej.',
        'По праздничным дням автобусы ходят реже.',
        'Buses run less often on public holidays.',
      ],
      [
        'Teodor kupuje *świąteczne* prezenty w sierpniu i chowa je przed samym sobą.',
        'Теодор покупает рождественские подарки в августе и прячет их от самого себя.',
        'Teodor buys his Christmas presents in August and hides them from himself.',
      ],
      [
        'Upiekłam *świąteczny* piernik, który da się kroić dopiero po Nowym Roku.',
        'Я испекла праздничный пряник, который можно будет разрезать только после Нового года.',
        'I’ve baked a Christmas gingerbread that will be soft enough to cut only after New Year.',
      ],
    ],
    [
      ['*świąteczne* porządki', 'предпраздничная уборка', 'the pre-holiday clean'],
      ['*świąteczny* stół', 'праздничный стол', 'a festive table'],
    ]
  ),
  ładunek: page(
    [
      'To, co wiezie statek, pociąg albo ciężarówka. Też: porcja energii.',
      'То, что везёт корабль, поезд или грузовик. Ещё заряд, например электрический.',
      'What a ship, train or lorry carries. Also a charge, for instance an electric one.',
    ],
    [
      ['ciężki *ładunek*', 'тяжёлый груз', 'a heavy load'],
      ['transport *ładunków*', 'перевозка грузов', 'freight transport'],
      ['statek z *ładunkiem* węgla', 'судно с грузом угля', 'a ship carrying coal'],
      ['*ładunek* elektryczny', 'электрический заряд', 'an electric charge'],
      [
        'zabezpieczyć *ładunki* na pace',
        'закрепить грузы в кузове',
        'to secure the loads in the back',
      ],
    ],
    [
      [
        'Przed wyjazdem kierowca sprawdza, czy *ładunek* jest dobrze przymocowany.',
        'Перед выездом водитель проверяет, хорошо ли закреплён груз.',
        'Before setting off the driver checks that the load is properly fastened.',
      ],
      [
        'Ta piosenka ma taki *ładunek* energii, że nawet profesor tupnął.',
        'В этой песне такой заряд энергии, что даже профессор притопнул.',
        'The song carries such a charge of energy that even the professor tapped his foot.',
      ],
      [
        'Wracaliśmy od babci z *ładunkiem* słoików.',
        'Мы возвращались от бабушки с грузом банок.',
        'We came back from Grandma’s with a cargo of jars.',
      ],
    ],
    [
      ['niebezpieczny *ładunek*', 'опасный груз', 'a dangerous load'],
      ['*ładunek* emocji', 'заряд эмоций', 'an emotional charge'],
    ]
  ),
  zdrajca: page(
    [
      'Ktoś, kto zawiódł zaufanie i przeszedł na stronę przeciwnika.',
      'Тот, кто обманул доверие и переметнулся к противнику.',
      'Somebody who betrays trust and goes over to the other side.',
    ],
    [
      ['nazwać kogoś *zdrajcą*', 'назвать кого-то предателем', 'to call somebody a traitor'],
      ['odkryć *zdrajcę*', 'раскрыть предателя', 'to unmask the traitor'],
      ['los *zdrajcy*', 'участь предателя', 'the fate of a traitor'],
      ['nie ufać *zdrajcom*', 'не доверять предателям', 'not to trust traitors'],
      ['lista *zdrajców*', 'список предателей', 'a list of traitors'],
    ],
    [
      [
        'W tej grze jeden z graczy jest *zdrajcą* i nikt nie wie który.',
        'В этой игре один из игроков – предатель, и никто не знает кто.',
        'In this game one of the players is a traitor and nobody knows which.',
      ],
      [
        'Na lekcji historii czytaliśmy o rycerzu, którego uznano za *zdrajcę*.',
        'На уроке истории мы читали о рыцаре, которого сочли изменником.',
        'In history class we read about a knight who was judged a traitor.',
      ],
      [
        'Przeszedłem na dietę bez słodyczy, ale mój nos to *zdrajca* i prowadzi do cukierni.',
        'Я сел на диету без сладкого, но мой нос – предатель и ведёт в кондитерскую.',
        'I’ve given up sweets, but my nose is a traitor and leads me to the cake shop.',
      ],
    ],
    [
      ['okazać się *zdrajcą*', 'оказаться предателем', 'to turn out to be a traitor'],
      ['*zdrajca* ojczyzny', 'изменник родины', 'a traitor to one’s country'],
    ],
    [
      'Склоняется как женское, но мужского рода: ten zdrajca, ci zdrajcy.',
      'It declines like a feminine noun but is masculine: ten zdrajca.',
    ]
  ),
  artystyczny: page(
    [
      'Związany ze sztuką i artystami.',
      'Связанный с искусством и творчеством.',
      'Connected with art and artists.',
    ],
    [
      ['talent *artystyczny*', 'художественный талант', 'artistic talent'],
      ['dusza *artystyczna*', 'творческая натура', 'an artistic soul'],
      ['szkoła *artystyczna*', 'школа искусств', 'an art school'],
      [
        'zdjęcie o wartości *artystycznej*',
        'фото, имеющее художественную ценность',
        'a photo with artistic value',
      ],
      ['w środowisku *artystycznym*', 'в творческой среде', 'in artistic circles'],
    ],
    [
      [
        'Dom kultury zaprasza dzieci na zajęcia *artystyczne*.',
        'Дом культуры приглашает детей на творческие занятия.',
        'The community centre invites children to art classes.',
      ],
      [
        'Bociana ma temperament *artystyczny* i ćwiczy gamy o każdej porze.',
        'У Бочаны артистический темперамент, и гаммы она поёт в любое время суток.',
        'Bociana has an artistic temperament and practises her scales at any hour.',
      ],
      [
        'Mój bałagan na biurku to instalacja *artystyczna*, proszę nie dotykać.',
        'Беспорядок у меня на столе – это художественная инсталляция, прошу не трогать.',
        'The mess on my desk is an art installation, please don’t touch.',
      ],
    ],
    [
      ['występ *artystyczny*', 'концертный номер', 'an artistic performance'],
      ['kierownik *artystyczny*', 'художественный руководитель', 'an artistic director'],
    ]
  ),
  popołudnie: page(
    [
      'Czas od obiadu do wieczora.',
      'Время после полудня и до вечера.',
      'The time between midday and evening.',
    ],
    [
      ['miłe *popołudnie*', 'приятный день (после обеда)', 'a pleasant afternoon'],
      ['wczesnym *popołudniem*', 'вскоре после полудня', 'early in the afternoon'],
      ['wolne *popołudnia*', 'свободные вечера после работы', 'free afternoons'],
      ['do *popołudnia*', 'до второй половины дня', 'till the afternoon'],
      [
        'kilka *popołudni* w tygodniu',
        'несколько раз в неделю после обеда',
        'a few afternoons a week',
      ],
    ],
    [
      [
        'Kurier ma przyjść po południu, więc całe *popołudnie* siedzę jak na szpilkach.',
        'Курьер должен прийти после обеда, так что я всё это время сижу как на иголках.',
        'The courier is due after midday, so I’m on tenterhooks all afternoon.',
      ],
      [
        'Czy masz wolne czwartkowe *popołudnie*?',
        'У тебя свободен четверг после обеда?',
        'Are you free on Thursday afternoon?',
      ],
      [
        'Całe *popołudnie* składaliśmy szafę i została nam jedna tajemnicza śrubka.',
        'Мы весь день после обеда собирали шкаф, и остался один загадочный винтик.',
        'We spent the whole afternoon putting a wardrobe together and have one mysterious screw left.',
      ],
    ],
    [
      ['całe *popołudnie*', 'всё время после обеда', 'the whole afternoon'],
      ['deszczowe *popołudnie*', 'дождливый день', 'a rainy afternoon'],
    ],
    [
      '«Во второй половине дня» – просто po południu, в два слова. А popołudnie – существительное.',
      '“In the afternoon” is po południu, two words; popołudnie is the noun.',
    ]
  ),
  cięcie: page(
    [
      'Przecięcie czegoś, na przykład włosów. Też: zmniejszenie wydatków.',
      'Когда что-то режут. А ещё урезание расходов.',
      'The act of cutting something. Also reducing spending.',
    ],
    [
      ['*cięcie* drewna', 'распиловка дерева', 'cutting wood'],
      ['ślad po *cięciu*', 'след от разреза', 'the mark of a cut'],
      ['*cięcia* budżetowe', 'бюджетные сокращения', 'budget cuts'],
      ['obejdzie się bez *cięć*', 'обойдётся без сокращений', 'we’ll manage without cuts'],
      ['jednym *cięciem*', 'одним взмахом', 'with a single cut'],
    ],
    [
      [
        'Reżyser krzyknął „*cięcie*!” i aktorzy poszli na obiad.',
        'Режиссёр крикнул «стоп, снято!», и актёры пошли обедать.',
        'The director shouted “cut!” and the actors went to lunch.',
      ],
      [
        'Dzejson jednym *cięciem* skrócił grzywkę, a klient dopiero wtedy otworzył oczy.',
        'Джейсон одним махом укоротил чёлку, и только тогда клиент открыл глаза.',
        'Dzejson shortened the fringe with one snip, and only then did the client open his eyes.',
      ],
      [
        'Zimowe *cięcie* drzewek robimy, kiedy nie ma dużego mrozu.',
        'Зимнюю обрезку деревьев делают, когда нет сильного мороза.',
        'We do the winter pruning when there is no hard frost.',
      ],
    ],
    [
      ['*cięcia* kosztów', 'сокращение расходов', 'cost cutting'],
      ['cesarskie *cięcie*', 'кесарево сечение', 'a caesarean section'],
    ]
  ),
  'cofnąć się': page(
    [
      'Ruszyć do tyłu albo wrócić do czegoś, co było wcześniej.',
      'Двинуться назад или вернуться к тому, что было раньше.',
      'To move backwards, or to go back to something earlier.',
    ],
    [
      ['*cofnij się* o krok', 'отступи на шаг', 'take a step back'],
      ['*cofnęła się* przed psem', 'она попятилась от собаки', 'she backed away from the dog'],
      ['*cofnę się* po klucze', 'я вернусь за ключами', 'I’ll go back for my keys'],
      [
        'woda w zlewie *się cofa*',
        'вода в раковине идёт обратно',
        'the water is backing up in the sink',
      ],
      [
        '*cofnijmy się* do poprzedniego slajdu',
        'вернёмся к предыдущему слайду',
        'let’s go back to the previous slide',
      ],
    ],
    [
      [
        'W połowie drogi *cofnęliśmy się*, bo nikt nie pamiętał, czy żelazko jest wyłączone.',
        'На полпути мы вернулись, потому что никто не помнил, выключен ли утюг.',
        'Halfway there we turned back because nobody could remember switching off the iron.',
      ],
      [
        'Teodor nigdy nie *cofa się* w pół drogi, chyba że zapomni listy zakupów.',
        'Теодор никогда не возвращается с полпути, разве что забудет список покупок.',
        'Teodor never turns back halfway, unless he has forgotten his shopping list.',
      ],
      [
        'Żeby to zrozumieć, musimy *się cofnąć* o sto lat.',
        'Чтобы это понять, нам придётся вернуться на сто лет назад.',
        'To understand this we have to go back a hundred years.',
      ],
    ],
    [
      ['*cofnąć się* w czasie', 'вернуться в прошлое', 'to go back in time'],
      ['nie *cofać się* przed niczym', 'не останавливаться ни перед чем', 'to stop at nothing'],
    ],
    [
      'Часы переводят назад без się: cofnąć zegarek o godzinę. С się назад движется сам человек.',
      'With się you move yourself; without it you move something else: cofnąć zegarek.',
    ]
  ),
  rekord: page(
    [
      'Najlepszy wynik, jaki ktoś osiągnął.',
      'Лучший результат, которого кто-либо добился.',
      'The best result anybody has ever reached.',
    ],
    [
      ['pobić *rekord*', 'побить рекорд', 'to break a record'],
      [
        'do *rekordu* zabrakło sekundy',
        'до рекорда не хватило секунды',
        'it was one second short of the record',
      ],
      ['*rekordy* frekwencji', 'рекорды посещаемости', 'attendance records'],
      ['księga *rekordów*', 'книга рекордов', 'the book of records'],
      ['chwalić się *rekordem*', 'хвастаться рекордом', 'to boast about a record'],
    ],
    [
      [
        'W tym roku lipiec pobił wszystkie *rekordy* ciepła.',
        'В этом году июль побил все рекорды жары.',
        'This year July broke every heat record.',
      ],
      [
        'Mój *rekord* w czytaniu to jedna strona i od razu sen.',
        'Мой рекорд в чтении – одна страница и сразу сон.',
        'My reading record is one page and then straight to sleep.',
      ],
      [
        'Dzejson ustanowił *rekord* salonu: siedem bród przed obiadem.',
        'Джейсон установил рекорд салона: семь бород до обеда.',
        'Dzejson has set a salon record: seven beards before lunch.',
      ],
    ],
    [
      ['*rekord* świata', 'мировой рекорд', 'a world record'],
      ['ustanowić *rekord*', 'установить рекорд', 'to set a record'],
    ]
  ),
  gitara: page(
    [
      'Instrument ze strunami, na którym gra się palcami.',
      'Струнный инструмент, на котором играют пальцами.',
      'A stringed instrument played with the fingers.',
    ],
    [
      ['grać na *gitarze*', 'играть на гитаре', 'to play the guitar'],
      ['lekcje *gitary*', 'уроки гитары', 'guitar lessons'],
      ['iść na ognisko z *gitarą*', 'идти к костру с гитарой', 'to take a guitar to a campfire'],
      ['sklep z *gitarami*', 'магазин гитар', 'a guitar shop'],
      ['dostać *gitarę*', 'получить гитару в подарок', 'to be given a guitar'],
    ],
    [
      [
        'Od października chodzę na lekcje gry na *gitarze*.',
        'С октября я хожу на уроки игры на гитаре.',
        'I’ve been taking guitar lessons since October.',
      ],
      [
        '*Gitara* stoi w kącie i świetnie sprawdza się jako wieszak.',
        'Гитара стоит в углу и отлично служит вешалкой.',
        'The guitar stands in the corner and makes an excellent coat rack.',
      ],
      [
        'Teodor nastroił *gitarę* tak dokładnie, że zabrakło czasu na granie.',
        'Теодор настраивал гитару так тщательно, что на игру не осталось времени.',
        'Teodor tuned the guitar so carefully that there was no time left to play it.',
      ],
    ],
    [
      ['*gitara* elektryczna', 'электрогитара', 'an electric guitar'],
      ['*gitara* akustyczna', 'акустическая гитара', 'an acoustic guitar'],
    ],
    [
      'Играть на гитаре – grać na gitarze, а в спорт играют с w: grać w piłkę.',
      'Instruments take na: grać na gitarze; games take w: grać w piłkę.',
    ]
  ),
  matematyka: page(
    [
      'Nauka o liczbach i kształtach.',
      'Наука о числах и фигурах.',
      'The study of numbers and shapes.',
    ],
    [
      ['lubię *matematykę*', 'я люблю математику', 'I like maths'],
      ['korepetycje z *matematyki*', 'репетиторство по математике', 'private maths lessons'],
      [
        'w *matematyce* liczy się dokładność',
        'в математике важна точность',
        'precision matters in maths',
      ],
      ['*matematyka* to jego konik', 'математика – его конёк', 'maths is his thing'],
      ['kłopoty z *matematyką*', 'трудности с математикой', 'trouble with maths'],
    ],
    [
      [
        'Jutro mamy sprawdzian z *matematyki*, a mój zeszyt jest u kolegi.',
        'Завтра у нас контрольная по математике, а моя тетрадь у приятеля.',
        'We have a maths test tomorrow and my exercise book is at a friend’s.',
      ],
      [
        'Profesor świetnie zna *matematykę*, tylko reszty w sklepie nigdy nie liczy.',
        'Профессор прекрасно знает математику, только сдачу в магазине никогда не считает.',
        'The professor knows maths superbly, he just never counts his change.',
      ],
      [
        'Na maturze *matematyka* jest obowiązkowa.',
        'На выпускном экзамене математика обязательна.',
        'Maths is compulsory in the school-leaving exam.',
      ],
    ],
    [
      ['dobry z *matematyki*', 'сильный в математике', 'good at maths'],
      ['zadanie z *matematyki*', 'задача по математике', 'a maths problem'],
    ],
    [
      'Ударение необычное: ma-te-MA-ty-ka. А «по математике» – z matematyki.',
      'The stress is on the third syllable from the end: ma-te-MA-ty-ka. A maths test is sprawdzian z matematyki.',
    ]
  ),
  oblicze: page(
    [
      'Uroczyście: twarz albo to, jak coś wygląda. „W obliczu”: kiedy coś stoi przed nami.',
      'Торжественно: лик или облик. «W obliczu» – перед лицом чего-то.',
      'A lofty word for a face or an aspect. W obliczu means “in the face of”.',
    ],
    [
      ['w *obliczu* kryzysu', 'перед лицом кризиса', 'in the face of a crisis'],
      ['nowe *oblicze* miasta', 'новый облик города', 'the new face of the city'],
      ['pokazać prawdziwe *oblicze*', 'показать своё истинное лицо', 'to show your true colours'],
      ['dwa *oblicza* internetu', 'два лица интернета', 'two faces of the internet'],
      ['człowiek o wielu *obliczach*', 'человек со многими лицами', 'a man of many faces'],
    ],
    [
      [
        'Po remoncie rynek zyskał zupełnie nowe *oblicze*.',
        'После ремонта площадь приобрела совершенно новый облик.',
        'The square has a completely new look after the works.',
      ],
      [
        'Pan Rudek pokazuje swoje prawdziwe *oblicze*, kiedy ktoś obudzi go o trzeciej.',
        'Рудек показывает своё истинное лицо, когда его будят в три часа.',
        'Rudek shows his true face when somebody wakes him at three.',
      ],
      [
        'W *obliczu* egzaminu nawet prasowanie wydaje się ciekawe.',
        'Перед лицом экзамена даже глажка кажется интересной.',
        'Faced with an exam, even ironing seems interesting.',
      ],
    ],
    [
      ['w *obliczu* zagrożenia', 'перед лицом опасности', 'in the face of danger'],
      ['prawdziwe *oblicze*', 'истинное лицо', 'true colours'],
    ],
    [
      '«В обличье волка» по-польски pod postacią. А w obliczu – это «перед лицом».',
      'W obliczu means “in the face of”, not “in the shape of”.',
    ]
  ),
  strzelec: page(
    [
      'Ktoś, kto strzela: z broni na strzelnicy albo gole na boisku.',
      'Тот, кто стреляет: из оружия в тире или по воротам на поле.',
      'Somebody who shoots, with a gun at a range or at goal on a pitch.',
    ],
    [
      ['*strzelec* gola', 'автор гола', 'the goal scorer'],
      [
        'trener liczy na *strzelca*',
        'тренер рассчитывает на бомбардира',
        'the coach is counting on his scorer',
      ],
      ['*strzelcy* na strzelnicy', 'стрелки в тире', 'shooters at the range'],
      ['gratulować *strzelcowi*', 'поздравить автора гола', 'to congratulate the scorer'],
    ],
    [
      [
        'Kibice noszą *strzelca* na rękach, a bramkarz patrzy w ziemię.',
        'Болельщики носят бомбардира на руках, а вратарь смотрит в землю.',
        'The fans carry the scorer shoulder high while the goalkeeper stares at the ground.',
      ],
      [
        'Ona jest świetnym *strzelcem*, zdobyła medal na mistrzostwach Polski.',
        'Она прекрасный стрелок, завоевала медаль на чемпионате Польши.',
        'She’s an excellent shot, she won a medal at the Polish championships.',
      ],
      [
        'Mój znak zodiaku to *Strzelec*, więc spóźniam się z optymizmem.',
        'Мой знак зодиака – Стрелец, поэтому опаздываю я с оптимизмом.',
        'My star sign is Sagittarius, so I’m late with great optimism.',
      ],
    ],
    [
      ['król *strzelców*', 'лучший бомбардир', 'top scorer'],
      ['wyborowy *strzelec*', 'меткий стрелок, снайпер', 'a marksman'],
    ]
  ),
  dziecięcy: page(
    [
      'Przeznaczony dla dzieci albo taki jak u dziecka.',
      'Предназначенный для детей или такой, как у ребёнка.',
      'Meant for children, or like a child’s.',
    ],
    [
      ['pokój *dziecięcy*', 'детская комната', 'a children’s room'],
      ['szpital *dziecięcy*', 'детская больница', 'a children’s hospital'],
      ['*dziecięce* marzenia', 'детские мечты', 'childhood dreams'],
      ['w wózku *dziecięcym*', 'в детской коляске', 'in a pram'],
      ['rozmiary ubrań *dziecięcych*', 'размеры детской одежды', 'children’s clothing sizes'],
    ],
    [
      [
        'Rowery *dziecięce* stoją na końcu sklepu, obok piłek.',
        'Детские велосипеды стоят в конце магазина, рядом с мячами.',
        'The children’s bikes are at the back of the shop, next to the balls.',
      ],
      [
        'Spełniłam *dziecięce* marzenie i jem lody przed obiadem.',
        'Я осуществила детскую мечту и ем мороженое перед обедом.',
        'I’ve made a childhood dream come true: I’m eating ice cream before lunch.',
      ],
      [
        'Dzejson siedzi na krzesełku *dziecięcym* i udaje, że jest mu wygodnie.',
        'Джейсон сидит на детском стульчике и делает вид, что ему удобно.',
        'Dzejson is sitting on a child’s chair and pretending to be comfortable.',
      ],
    ],
    [
      [
        'lekarz na oddziale *dziecięcym*',
        'врач в детском отделении',
        'a doctor on the children’s ward',
      ],
      ['*dziecięca* ciekawość', 'детское любопытство', 'childlike curiosity'],
    ],
    [
      '«Ребяческий» (несерьёзный) – dziecinny, а не dziecięcy: nie bądź dziecinny.',
      'Childish in the bad sense is dziecinny, not dziecięcy.',
    ]
  ),
  polowanie: page(
    [
      'Szukanie i łapanie zwierząt. Też: uparte szukanie czegoś rzadkiego.',
      'Охота на зверей. А ещё упорная погоня за чем-то редким.',
      'Hunting animals. Also a stubborn search for something hard to get.',
    ],
    [
      ['iść na *polowanie*', 'идти на охоту', 'to go hunting'],
      ['sezon *polowań*', 'охотничий сезон', 'the hunting season'],
      ['*polowanie* na okazje', 'охота за скидками', 'bargain hunting'],
      ['wrócić z *polowania*', 'вернуться с охоты', 'to come back from a hunt'],
      ['opowiadać o *polowaniach*', 'рассказывать об охоте', 'to tell hunting stories'],
    ],
    [
      [
        'Na obrazie w muzeum widać *polowanie* na dzika.',
        'На картине в музее изображена охота на кабана.',
        'The painting in the museum shows a boar hunt.',
      ],
      [
        'Kot wyszedł na *polowanie* i przyniósł z dumą starą skarpetkę.',
        'Кот отправился на охоту и гордо принёс старый носок.',
        'The cat went hunting and proudly brought home an old sock.',
      ],
      [
        'Przed świętami zaczyna się *polowanie* na karpia i na miejsce w kolejce.',
        'Перед праздниками начинается охота за карпом и за местом в очереди.',
        'Before Christmas the hunt for carp and for a place in the queue begins.',
      ],
    ],
    [
      ['*polowanie* na promocje', 'охота за акциями', 'hunting for offers'],
      ['pies na *polowaniu*', 'собака на охоте', 'a dog out hunting'],
    ],
    [
      'Охота на кого-то – polowanie na и винительный. А «мне охота» – chce mi się.',
      'Polowanie is a hunt; “I feel like it” is chce mi się.',
    ]
  ),
  zasób: page(
    [
      'To, co mamy i możemy wykorzystać, na przykład woda, pieniądze, słowa.',
      'То, что у нас есть и чем можно пользоваться: вода, деньги, слова.',
      'What we have and can use: water, money, words.',
    ],
    [
      ['*zasób* słów', 'словарный запас', 'vocabulary'],
      ['*zasoby* naturalne', 'природные ресурсы', 'natural resources'],
      ['oszczędzanie *zasobów*', 'экономия ресурсов', 'saving resources'],
      ['gospodarować *zasobami*', 'распоряжаться ресурсами', 'to manage resources'],
      ['dział *zasobów* ludzkich', 'отдел кадров', 'the human resources department'],
    ],
    [
      [
        '*Zasoby* wody pitnej nie są nieskończone, więc zakręć kran.',
        'Запасы питьевой воды не бесконечны, так что закрой кран.',
        'Drinking water isn’t endless, so turn off the tap.',
      ],
      [
        'Czytanie przed snem powiększa *zasób* słownictwa albo przynajmniej przyspiesza sen.',
        'Чтение перед сном расширяет словарный запас или хотя бы ускоряет засыпание.',
        'Reading in bed widens your vocabulary, or at least gets you to sleep faster.',
      ],
      [
        'Ten kraj ma duże *zasoby* węgla.',
        'У этой страны большие запасы угля.',
        'This country has large coal reserves.',
      ],
    ],
    [
      ['*zasoby* ludzkie', 'кадры, персонал', 'human resources'],
      ['bogaty *zasób* słów', 'богатый словарный запас', 'a rich vocabulary'],
    ]
  ),
  skrzynka: page(
    [
      'Pudło z drewna lub plastiku albo miejsce na listy i mejle.',
      'Деревянный или пластиковый ящик, а ещё ящик для писем и электронная почта.',
      'A wooden or plastic box, or the place where letters and emails arrive.',
    ],
    [
      ['*skrzynka* jabłek', 'ящик яблок', 'a crate of apples'],
      ['zajrzeć do *skrzynki*', 'заглянуть в почтовый ящик', 'to check the mailbox'],
      ['mam pełną *skrzynkę*', 'у меня переполнен ящик', 'my inbox is full'],
      ['list leży w *skrzynce*', 'письмо лежит в ящике', 'the letter is in the box'],
      ['poukładać *skrzynki*', 'расставить ящики', 'to stack the crates'],
    ],
    [
      [
        'Sprawdź w *skrzynce* mejlowej, czy bilety już przyszły.',
        'Проверь в электронной почте, пришли ли уже билеты.',
        'Check your inbox to see whether the tickets have arrived.',
      ],
      [
        'Dzejson wniósł cztery *skrzynki* ziemniaków naraz i jeszcze się czesał po drodze.',
        'Джейсон занёс четыре ящика картошки разом да ещё и причёсывался по дороге.',
        'Dzejson carried in four crates of potatoes at once and did his hair on the way.',
      ],
      [
        'Na balkonie mam *skrzynkę* z ziołami, która przeżyła już jedną zimę.',
        'На балконе у меня ящик с травами, переживший уже одну зиму.',
        'I have a box of herbs on the balcony that has already survived one winter.',
      ],
    ],
    [
      ['*skrzynka* pocztowa', 'почтовый ящик', 'a letterbox'],
      ['czarna *skrzynka*', 'чёрный ящик', 'a black box'],
    ],
    ['Ящик стола – szuflada, а не skrzynka.', 'A desk drawer is szuflada, not skrzynka.']
  ),
  zaprojektować: page(
    [
      'Narysować i zaplanować, jak coś ma wyglądać i działać.',
      'Придумать и начертить, как вещь будет выглядеть и работать.',
      'To draw and plan how something will look and work.',
    ],
    [
      ['*zaprojektować* dom', 'спроектировать дом', 'to design a house'],
      ['*zaprojektował* logo', 'он разработал логотип', 'he designed the logo'],
      [
        '*zaprojektuję* ci zaproszenie',
        'я сделаю тебе дизайн приглашения',
        'I’ll design your invitation',
      ],
      [
        '*zaprojektowała* własną suknię',
        'она сама придумала своё платье',
        'she designed her own gown',
      ],
      ['*zaprojektujmy* to od nowa', 'давайте спроектируем заново', 'let’s design it afresh'],
    ],
    [
      [
        'Kto *zaprojektował* to osiedle bez ani jednej ławki?',
        'Кто спроектировал этот район без единой лавочки?',
        'Who designed this estate without a single bench?',
      ],
      [
        'Chciałbym *zaprojektować* grę, w której wygrywa ten, kto się wyśpi.',
        'Я хотел бы придумать игру, в которой побеждает тот, кто выспится.',
        'I’d like to design a game that is won by whoever gets a good night’s sleep.',
      ],
      [
        'Studenci *zaprojektowali* most z makaronu, który utrzymał słownik.',
        'Студенты спроектировали мост из макарон, выдержавший словарь.',
        'The students designed a pasta bridge that held up a dictionary.',
      ],
    ],
    [
      ['*zaprojektować* wnętrze', 'спроектировать интерьер', 'to design an interior'],
      ['*zaprojektować* stronę internetową', 'сделать дизайн сайта', 'to design a website'],
    ]
  ),
  dysk: page(
    [
      'Część komputera, która pamięta pliki. Też: krążek rzucany przez sportowców.',
      'Часть компьютера, где хранятся файлы. А ещё спортивный снаряд для метания.',
      'The part of a computer that stores files. Also the disc an athlete throws.',
    ],
    [
      ['*dysk* zewnętrzny', 'внешний диск', 'an external drive'],
      ['zapisać na *dysku*', 'сохранить на диске', 'to save on the drive'],
      [
        'wymienić *dyski* na większe',
        'поменять диски на более ёмкие',
        'to swap the drives for bigger ones',
      ],
      ['kopia na drugim *dysku*', 'копия на другом диске', 'a copy on another drive'],
      ['rzut *dyskiem*', 'метание диска', 'the discus throw'],
    ],
    [
      [
        'Zapisz ten plik na *dysku*, zanim zamkniesz program.',
        'Сохрани этот файл на диске, прежде чем закрывать программу.',
        'Save the file to the drive before you close the program.',
      ],
      [
        'Nasz nauczyciel wuefu kiedyś świetnie rzucał *dyskiem*, teraz rzuca uwagami.',
        'Наш физрук когда-то отлично метал диск, теперь мечет замечания.',
        'Our PE teacher used to be great with the discus; now he throws remarks.',
      ],
      [
        'Zdjęcia z wakacji zajęły mi pół *dysku*, a na trzystu jest ten sam kamień.',
        'Отпускные фото заняли полдиска, и на трёхстах из них один и тот же камень.',
        'My holiday photos take up half the drive, and three hundred show the same stone.',
      ],
    ],
    [
      ['*dysk* twardy', 'жёсткий диск', 'a hard drive'],
      ['rzucać *dyskiem*', 'метать диск', 'to throw the discus'],
    ],
    [
      'Диск с музыкой – это płyta. Dysk – в компьютере, в спорте или в позвоночнике.',
      'A music disc is płyta; dysk is in a computer, in sport or in the spine.',
    ]
  ),
  masowy: page(
    [
      'Dotyczący bardzo wielu ludzi albo rzeczy naraz.',
      'Касающийся огромного числа людей или вещей сразу.',
      'Involving a great many people or things at once.',
    ],
    [
      ['impreza *masowa*', 'массовое мероприятие', 'a mass event'],
      ['produkcja *masowa*', 'массовое производство', 'mass production'],
      ['środki *masowego* przekazu', 'средства массовой информации', 'the mass media'],
      ['*masowe* zwolnienia', 'массовые увольнения', 'mass layoffs'],
      ['na skalę *masową*', 'в массовом масштабе', 'on a mass scale'],
    ],
    [
      [
        'Latem nad morzem trwa *masowy* wypoczynek za parawanami.',
        'Летом на море идёт массовый отдых за ветрозащитными ширмами.',
        'In summer the seaside sees mass relaxation behind windbreaks.',
      ],
      [
        'Ten model butów był kiedyś produkowany na skalę *masową*.',
        'Эту модель обуви когда-то выпускали массово.',
        'This shoe was once produced on a mass scale.',
      ],
      [
        'Gazety piszą o *masowych* zwolnieniach w dużej firmie.',
        'Газеты пишут о массовых увольнениях в крупной компании.',
        'The papers report mass layoffs at a big company.',
      ],
    ],
    [
      ['*masowa* turystyka', 'массовый туризм', 'mass tourism'],
      ['kultura *masowa*', 'массовая культура', 'mass culture'],
    ]
  ),
  klinika: page(
    [
      'Szpital albo prywatna przychodnia ze specjalistami.',
      'Больница при университете или частный медицинский центр.',
      'A university hospital or a private medical centre.',
    ],
    [
      ['prywatna *klinika*', 'частная клиника', 'a private clinic'],
      ['leżeć w *klinice*', 'лежать в клинике', 'to be in hospital'],
      ['zadzwonić do *kliniki*', 'позвонить в клинику', 'to ring the clinic'],
      [
        'lekarze z *klinik* uniwersyteckich',
        'врачи из университетских клиник',
        'doctors from university hospitals',
      ],
      [
        'za *kliniką* jest parking',
        'за клиникой есть парковка',
        'there’s a car park behind the clinic',
      ],
    ],
    [
      [
        'W prywatnej *klinice* wolny termin jest już jutro, ale cena też robi wrażenie.',
        'В частной клинике приём уже завтра, но и цена впечатляет.',
        'The private clinic can see you tomorrow, but the price is impressive too.',
      ],
      [
        'Nasza sąsiadka pracuje w *klinice* okulistycznej jako pielęgniarka.',
        'Наша соседка работает медсестрой в глазной клинике.',
        'Our neighbour is a nurse at an eye clinic.',
      ],
      [
        'W *klinice* dla zwierząt chomik czekał w kolejce za dogiem.',
        'В ветеринарной клинике хомяк стоял в очереди за догом.',
        'At the animal clinic a hamster was queueing behind a Great Dane.',
      ],
    ],
    [
      ['*klinika* stomatologiczna', 'стоматологическая клиника', 'a dental clinic'],
      ['*klinika* weterynaryjna', 'ветеринарная клиника', 'a veterinary clinic'],
    ]
  ),
  echo: page(
    [
      'Głos, który odbija się i wraca. Też: reakcja ludzi na coś.',
      'Звук, который отражается и возвращается. Ещё отклик на событие.',
      'A sound that bounces back to you. Also people’s reaction to something.',
    ],
    [
      ['słychać *echo*', 'слышно эхо', 'you can hear an echo'],
      ['odbić się szerokim *echem*', 'получить широкий отклик', 'to cause quite a stir'],
      ['przejść bez *echa*', 'остаться незамеченным', 'to pass unnoticed'],
      [
        'w lesie niosły się *echa* rozmów',
        'по лесу разносились отголоски разговоров',
        'echoes of talk carried through the forest',
      ],
      [
        'dzięki *echu* nietoperz omija przeszkody',
        'благодаря эху летучая мышь облетает препятствия',
        'a bat avoids obstacles thanks to the echo',
      ],
      ['*echa* dawnych sporów', 'отголоски старых споров', 'echoes of old quarrels'],
    ],
    [
      [
        'Na klatce schodowej jest takie *echo*, że Bociana ćwiczy tam za darmo jak w operze.',
        'На лестнице такое эхо, что Бочана репетирует там бесплатно, как в опере.',
        'The stairwell has such an echo that Bociana practises there free, as if at the opera.',
      ],
      [
        'Jego artykuł odbił się *echem* w całym mieście.',
        'Его статья получила отклик по всему городу.',
        'His article caused a stir all over town.',
      ],
      [
        'Dzieci stały w jaskini i sprawdzały, czy *echo* umie liczyć do dziesięciu.',
        'Дети стояли в пещере и проверяли, умеет ли эхо считать до десяти.',
        'The children stood in the cave testing whether the echo could count to ten.',
      ],
    ],
    [
      ['odbić się *echem*', 'отозваться', 'to reverberate'],
      ['powtarzać jak *echo*', 'повторять как эхо', 'to repeat like an echo'],
    ]
  ),
  wypowiedź: page(
    [
      'To, co ktoś powiedział, zwłaszcza publicznie albo na egzaminie.',
      'То, что кто-то сказал, особенно публично или на экзамене.',
      'What somebody has said, especially in public or in an exam.',
    ],
    [
      ['krótka *wypowiedź*', 'краткое высказывание', 'a short statement'],
      ['sens *wypowiedzi*', 'смысл высказывания', 'the point of the remark'],
      [
        'nie zgadzam się z tą *wypowiedzią*',
        'я не согласен с этим высказыванием',
        'I don’t agree with that remark',
      ],
      [
        'nagrać *wypowiedzi* mieszkańców',
        'записать мнения жителей',
        'to record what residents say',
      ],
      [
        'komentować czyjeś *wypowiedzi*',
        'комментировать чьи-то высказывания',
        'to comment on somebody’s statements',
      ],
    ],
    [
      [
        'Na egzaminie *wypowiedź* ustna trwa około piętnastu minut.',
        'На экзамене устный ответ длится около пятнадцати минут.',
        'In the exam the spoken part lasts about fifteen minutes.',
      ],
      [
        'Karolina wycięła z *wypowiedzi* gościa wszystkie „yyy” i zostało pół minuty.',
        'Каролина вырезала из речи гостя все «э-э-э», и осталось полминуты.',
        'Karolina cut every “um” out of her guest’s answer and half a minute was left.',
      ],
      [
        'Ta *wypowiedź* ministra wywołała dużo komentarzy.',
        'Это высказывание министра вызвало много комментариев.',
        'The minister’s remark drew a lot of comment.',
      ],
    ],
    [
      ['*wypowiedź* pisemna', 'письменная работа, письменное высказывание', 'a written piece'],
      ['swoboda *wypowiedzi*', 'свобода высказывания', 'freedom of expression'],
    ],
    [
      'Wypowiedź – женского рода: ta wypowiedź. А уведомление о расторжении договора – wypowiedzenie.',
      'Wypowiedź is feminine; wypowiedzenie is notice of termination.',
    ]
  ),
  szczur: page(
    [
      'Zwierzę podobne do myszy, tylko większe i sprytne.',
      'Зверёк вроде мыши, только крупнее и очень смышлёный.',
      'An animal like a mouse, but bigger and very clever.',
    ],
    [
      ['biały *szczur*', 'белая крыса', 'a white rat'],
      ['zobaczyć *szczura*', 'увидеть крысу', 'to see a rat'],
      ['klatka dla *szczurów*', 'клетка для крыс', 'a rat cage'],
      [
        'dać *szczurowi* kawałek sera',
        'дать крысе кусочек сыра',
        'to give the rat a bit of cheese',
      ],
      ['zabawy ze *szczurem*', 'игры с крысой', 'games with a rat'],
    ],
    [
      [
        'Mój brat ma oswojonego *szczura*, który śpi mu w kapturze.',
        'У моего брата ручная крыса, которая спит у него в капюшоне.',
        'My brother has a tame rat that sleeps in his hood.',
      ],
      [
        'Przy śmietniku biegają *szczury*, więc trzeba zamykać klapę.',
        'У мусорных баков бегают крысы, так что крышку надо закрывать.',
        'There are rats by the bins, so shut the lid.',
      ],
      [
        'W tej bajce *szczur* gotuje lepiej niż niejeden kucharz.',
        'В этом мультфильме крыса готовит лучше иного повара.',
        'In this cartoon a rat cooks better than many a chef.',
      ],
    ],
    [
      ['*szczur* lądowy', 'сухопутная крыса', 'a landlubber'],
      ['wyścig *szczurów*', 'крысиные бега, гонка за карьерой', 'the rat race'],
    ],
    [
      'Крыса по-русски женского рода, а szczur – мужского: ten szczur, widzę szczura.',
      'Szczur is masculine: ten szczur, widzę szczura.',
    ]
  ),
  zbiór: page(
    [
      'Dużo rzeczy zebranych razem. „Zbiory” to też to, co zbiera się z pola.',
      'Много вещей, собранных вместе. Zbiory – это ещё и урожай с поля.',
      'Many things gathered together. Zbiory also means the crop brought in from the fields.',
    ],
    [
      ['*zbiór* wierszy', 'сборник стихов', 'a collection of poems'],
      ['czas *zbiorów*', 'пора сбора урожая', 'harvest time'],
      ['*zbiory* muzeum', 'фонды музея', 'the museum’s holdings'],
      ['pomagać przy *zbiorach*', 'помогать на уборке урожая', 'to help with the harvest'],
      ['opowiadanie z tego *zbioru*', 'рассказ из этого сборника', 'a story from this collection'],
    ],
    [
      [
        'W tym roku *zbiory* jabłek były tak duże, że sąsiedzi uciekają przed darami.',
        'В этом году урожай яблок такой, что соседи бегают от подарков.',
        'The apple harvest is so big this year that the neighbours are fleeing our gifts.',
      ],
      [
        'Profesor wydał *zbiór* wykładów i jeden egzemplarz sam zgubił.',
        'Профессор издал сборник лекций и один экземпляр сам же потерял.',
        'The professor published a collection of lectures and has already lost one copy himself.',
      ],
      [
        'Latem studenci jeżdżą na *zbiory* truskawek.',
        'Летом студенты ездят на сбор клубники.',
        'In summer students go strawberry picking.',
      ],
    ],
    [
      ['*zbiór* danych', 'набор данных', 'a data set'],
      ['bogate *zbiory*', 'богатые коллекции', 'rich holdings'],
    ]
  ),
  malutki: page(
    [
      'Bardzo mały, często z czułością.',
      'Очень маленький, часто с нежностью.',
      'Very small, often said with affection.',
    ],
    [
      ['*malutki* kotek', 'крошечный котёнок', 'a tiny kitten'],
      ['*malutka* prośba', 'малюсенькая просьба', 'a tiny request'],
      ['*malutkie* mieszkanie', 'крохотная квартира', 'a tiny flat'],
      ['napisane *malutkim* pismem', 'написано крошечными буквами', 'written in tiny letters'],
      ['para *malutkich* bucików', 'пара крошечных ботиночек', 'a pair of tiny shoes'],
    ],
    [
      [
        'Poproszę *malutki* kawałek sernika, a potem jeszcze cztery takie.',
        'Мне, пожалуйста, малюсенький кусочек сырника, а потом ещё четыре таких же.',
        'A tiny piece of cheesecake for me, please, and then four more like it.',
      ],
      [
        'W *malutkiej* kuchni wszystko masz pod ręką, także łokieć kucharza.',
        'На крошечной кухне всё под рукой, включая локоть повара.',
        'In a tiny kitchen everything is within reach, including the cook’s elbow.',
      ],
      [
        'Ten aparat ma *malutkie* przyciski, a ja mam duże palce.',
        'У этого аппарата крошечные кнопки, а у меня большие пальцы.',
        'This camera has tiny buttons and I have big fingers.',
      ],
    ],
    [
      ['taki *malutki*', 'такой крошечный', 'so tiny'],
      ['*malutka* różnica', 'крошечная разница', 'a tiny difference'],
    ]
  ),
  kodeks: page(
    [
      'Zbiór przepisów z jednej dziedziny albo zasady, których ktoś się trzyma.',
      'Свод законов по одной теме или правила, которых кто-то придерживается.',
      'A body of law on one subject, or the principles somebody lives by.',
    ],
    [
      ['*kodeks* pracy', 'трудовой кодекс', 'the labour code'],
      ['przepisy *kodeksu*', 'статьи кодекса', 'the provisions of the code'],
      ['zapisane w *kodeksie*', 'записано в кодексе', 'written into the code'],
      ['zmiany w *kodeksach*', 'изменения в кодексах', 'changes to the codes'],
      [
        'nowym *kodeksem* zajmie się Sejm',
        'новым кодексом займётся сейм',
        'the Sejm will deal with the new code',
      ],
    ],
    [
      [
        'Przed egzaminem na prawo jazdy poznaj dobrze *kodeks* drogowy.',
        'Прежде чем сдавать на права, выучи правила дорожного движения.',
        'Learn the highway code before you take your driving test.',
      ],
      [
        'Szefowa trzyma *kodeks* pracy na biurku, a my też mamy swój egzemplarz.',
        'Начальница держит трудовой кодекс на столе, но и у нас есть свой экземпляр.',
        'The boss keeps the labour code on her desk, and we have our own copy too.',
      ],
      [
        'Teodor ma własny *kodeks* kuchenny: kubek myje się od razu.',
        'У Теодора свой кухонный кодекс: кружку моют сразу.',
        'Teodor has his own kitchen code: a mug gets washed at once.',
      ],
    ],
    [
      ['*kodeks* cywilny', 'гражданский кодекс', 'the civil code'],
      ['*kodeks* honorowy', 'кодекс чести', 'a code of honour'],
    ]
  ),
  krzyk: page(
    [
      'Bardzo głośny głos, ze strachu, złości albo radości.',
      'Очень громкий возглас от страха, злости или радости.',
      'A very loud cry of fear, anger or joy.',
    ],
    [
      ['usłyszeć *krzyk*', 'услышать крик', 'to hear a scream'],
      ['narobić *krzyku*', 'поднять крик', 'to kick up a fuss'],
      ['obudził się z *krzykiem*', 'он проснулся с криком', 'he woke up screaming'],
      ['*krzyki* za ścianą', 'крики за стеной', 'shouting behind the wall'],
      ['mam dość tych *krzyków*', 'мне надоели эти крики', 'I’ve had enough of this shouting'],
    ],
    [
      [
        'Po golu w całym bloku słychać było *krzyk* radości.',
        'После гола по всему дому раздался крик радости.',
        'After the goal a shout of joy rang through the whole block.',
      ],
      [
        'Pan Rudek nie znosi *krzyków* dzieci, chyba że przynoszą mu herbatę.',
        'Рудек не выносит детских криков, разве что дети несут ему чай.',
        'Rudek can’t stand children shouting, unless they are bringing him tea.',
      ],
      [
        'Nie rób tyle *krzyku* o jedną rysę na stole.',
        'Не поднимай столько шума из-за одной царапины на столе.',
        'Don’t make such a fuss over one scratch on the table.',
      ],
    ],
    [
      ['ostatni *krzyk* mody', 'последний писк моды', 'the latest fashion'],
      ['dużo *krzyku* o nic', 'много шума из ничего', 'much ado about nothing'],
    ],
    [
      '«Последний писк моды» по-польски – ostatni krzyk mody, не «писк».',
      'Poles call the latest fashion ostatni krzyk mody, the last scream.',
    ]
  ),
  ułatwić: page(
    [
      'Zrobić tak, żeby coś było łatwiejsze.',
      'Сделать так, чтобы что-то стало проще.',
      'To make something easier to do.',
    ],
    [
      ['*ułatwić* komuś życie', 'облегчить кому-то жизнь', 'to make somebody’s life easier'],
      ['to mi *ułatwi* zadanie', 'это упростит мне задачу', 'this will make my task easier'],
      [
        'zdjęcia *ułatwiają* naukę słówek',
        'картинки облегчают заучивание слов',
        'pictures make learning words easier',
      ],
      [
        '*ułatwili* nam dojazd',
        'нам упростили дорогу',
        'they’ve made it easier for us to get there',
      ],
      ['*ułatw* sobie pracę', 'облегчи себе работу', 'make the job easier for yourself'],
    ],
    [
      [
        'Zrób listę zakupów, to *ułatwi* sprawę i uratuje portfel.',
        'Составь список покупок: это всё упростит и спасёт кошелёк.',
        'Make a shopping list, it will make things easier and save your wallet.',
      ],
      [
        'Nowy przystanek *ułatwił* nam dojazd do pracy.',
        'Новая остановка облегчила нам дорогу на работу.',
        'The new stop has made our commute easier.',
      ],
      [
        'Dzejson *ułatwia* klientom wybór fryzury: umie tylko dwie.',
        'Джейсон облегчает клиентам выбор причёски: он умеет всего две.',
        'Dzejson makes choosing a haircut easy for his clients: he can only do two.',
      ],
    ],
    [
      ['*ułatwić* dostęp', 'облегчить доступ', 'to make access easier'],
      ['*ułatwić* sprawę', 'упростить дело', 'to make matters easier'],
    ],
    [
      'Кому – дательный, что – винительный: ułatwić dziecku naukę.',
      'The person goes in the dative and the thing in the accusative: ułatwić dziecku naukę.',
    ]
  ),
  wzmocnić: page(
    [
      'Sprawić, że coś będzie silniejsze albo trwalsze.',
      'Сделать что-то сильнее или прочнее.',
      'To make something stronger or sturdier.',
    ],
    [
      ['*wzmocnić* odporność', 'укрепить иммунитет', 'to boost immunity'],
      ['to *wzmocni* drużynę', 'это усилит команду', 'this will strengthen the team'],
      ['ruch *wzmacnia* serce', 'движение укрепляет сердце', 'exercise strengthens the heart'],
      ['*wzmocnili* stary most', 'укрепили старый мост', 'they reinforced the old bridge'],
      ['*wzmocnij* sygnał', 'усиль сигнал', 'boost the signal'],
    ],
    [
      [
        'Nowy zawodnik ma *wzmocnić* naszą obronę.',
        'Новый игрок должен усилить нашу защиту.',
        'The new player is meant to strengthen our defence.',
      ],
      [
        'Babcia *wzmacnia* rodzinę rosołem, i to dwa razy w tygodniu.',
        'Бабушка укрепляет семью бульоном, причём два раза в неделю.',
        'Grandma fortifies the family with broth, twice a week.',
      ],
      [
        'Dno kartonu *wzmocniliśmy* taśmą, a i tak książki wypadły na schodach.',
        'Дно коробки мы укрепили скотчем, а книги всё равно вывалились на лестнице.',
        'We reinforced the bottom of the box with tape, and the books still fell out on the stairs.',
      ],
    ],
    [
      ['*wzmocnić* pozycję', 'укрепить позицию', 'to strengthen your position'],
      ['*wzmocnić* dźwięk', 'усилить звук', 'to amplify the sound'],
    ]
  ),
  srebrny: page(
    [
      'Zrobiony ze srebra albo w takim kolorze.',
      'Сделанный из серебра или такого цвета.',
      'Made of silver or silver-coloured.',
    ],
    [
      ['*srebrny* medal', 'серебряная медаль', 'a silver medal'],
      ['*srebrna* biżuteria', 'серебряные украшения', 'silver jewellery'],
      ['auto w kolorze *srebrnym*', 'машина серебристого цвета', 'a silver car'],
      ['para *srebrnych* kolczyków', 'пара серебряных серёжек', 'a pair of silver earrings'],
      ['*srebrne* gody', 'серебряная свадьба', 'a silver wedding'],
    ],
    [
      [
        'Szukasz mojego samochodu? To ten *srebrny*, jak wszystkie na parkingu.',
        'Ищешь мою машину? Вон та серебристая, как и все на парковке.',
        'Looking for my car? It’s the silver one, like every other in the car park.',
      ],
      [
        'Szukam *srebrnego* łańcuszka na prezent dla siostry.',
        'Ищу серебряную цепочку в подарок сестре.',
        'I’m looking for a silver chain as a present for my sister.',
      ],
      [
        'Profesor owinął kanapkę *srebrną* folią i nosił ją w teczce do piątku.',
        'Профессор завернул бутерброд в серебристую фольгу и носил в портфеле до пятницы.',
        'The professor wrapped his sandwich in silver foil and carried it in his briefcase till Friday.',
      ],
    ],
    [
      ['*srebrny* ekran', 'большой экран, кино', 'the silver screen'],
      ['*srebrna* moneta', 'серебряная монета', 'a silver coin'],
    ]
  ),
  sojusz: page(
    [
      'Umowa, w której państwa albo ludzie obiecują sobie pomagać.',
      'Договор, по которому страны или люди обещают помогать друг другу.',
      'An agreement by which states or people promise to help each other.',
    ],
    [
      ['zawrzeć *sojusz*', 'заключить союз', 'to form an alliance'],
      ['członek *sojuszu*', 'член альянса', 'a member of the alliance'],
      ['wystąpić z *sojuszu*', 'выйти из союза', 'to leave the alliance'],
      ['być w *sojuszu* z kimś', 'состоять с кем-то в союзе', 'to be allied with somebody'],
      ['kraje połączone *sojuszem*', 'страны, связанные союзом', 'countries joined in an alliance'],
      ['dawne *sojusze*', 'былые союзы', 'old alliances'],
    ],
    [
      [
        'Na lekcji historii omawialiśmy *sojusz* dwóch królestw.',
        'На уроке истории мы разбирали союз двух королевств.',
        'In history class we went over the alliance of two kingdoms.',
      ],
      [
        'Dzieci zawarły *sojusz* przeciwko brokułom i negocjują deser.',
        'Дети заключили союз против брокколи и ведут переговоры о десерте.',
        'The children have formed an alliance against broccoli and are negotiating dessert.',
      ],
      [
        'W telewizji mówili o spotkaniu państw *sojuszu*.',
        'По телевизору говорили о встрече стран альянса.',
        'The television reported on a meeting of the alliance states.',
      ],
    ],
    [
      ['*sojusz* wojskowy', 'военный союз', 'a military alliance'],
      ['*sojusz* obronny', 'оборонительный союз', 'a defensive alliance'],
    ],
    [
      'Sojusz – союз между странами или силами. Союз «и», «а» в грамматике – spójnik.',
      'A grammatical conjunction is spójnik, not sojusz.',
    ]
  ),
};
