import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'moim zdaniem': page(
    [
      'Mówisz tak, kiedy podajesz swoją opinię, a nie pewny fakt.',
      'Так говорят, когда высказывают своё мнение, а не выдают его за факт.',
      'You say it to give your own view rather than a hard fact.',
    ],
    [
      [
        '*moim zdaniem* to za drogo',
        'по-моему, это слишком дорого',
        'I think that’s too expensive',
      ],
      ['*moim zdaniem* nie warto', 'по-моему, не стоит', 'in my opinion it isn’t worth it'],
      ['a *twoim zdaniem*?', 'а по-твоему?', 'and what do you think?'],
      [
        '*zdaniem* lekarza to tylko katar',
        'по мнению врача, это просто насморк',
        'according to the doctor, it’s only a runny nose',
      ],
      ['kto *waszym zdaniem* ma rację?', 'кто, по-вашему, прав?', 'who do you think is right?'],
    ],
    [
      [
        '*Moim zdaniem* lepiej zadzwonić do nich jutro, bo dziś jest już za późno.',
        'По-моему, лучше позвонить им завтра: сегодня уже поздно.',
        'I think we’d better ring them tomorrow, because it’s too late today.',
      ],
      [
        '*Moim zdaniem* to zdanie jest poprawne. Nauczycielka jest innego zdania.',
        'По-моему, это предложение правильное. Учительница другого мнения.',
        'In my opinion this sentence is correct. The teacher is of a different opinion.',
      ],
      [
        '*Moim zdaniem* Dzejson śpiewa świetnie, tylko zawsze inną piosenkę niż reszta.',
        'По-моему, Джейсон поёт отлично, только всегда не ту песню, что остальные.',
        'I think Dzejson sings beautifully, just never the same song as everyone else.',
      ],
    ],
    [
      ['*moim skromnym zdaniem*', 'по моему скромному мнению', 'in my humble opinion'],
      ['*moim zdaniem* nie', 'по-моему, нет', 'I don’t think so'],
    ],
    [
      'Предлог не нужен: moim zdaniem, а не po moim zdaniu. Запятую, как после «по-моему», не ставят. С человеком – родительный: zdaniem lekarza.',
      'There’s no preposition, just the instrumental: moim zdaniem. The person whose view it is goes in the genitive: zdaniem lekarza.',
    ]
  ),
  'z jednej strony': page(
    [
      'Pierwsza połowa myśli, która ma dwie strony. Potem prawie zawsze słychać „z drugiej strony”.',
      'Первая половина мысли, у которой есть и «за», и «против». Дальше почти всегда идёт z drugiej strony.',
      'The first half of a thought with two sides to it. Z drugiej strony nearly always follows.',
    ],
    [
      [
        '*z jednej strony* tak, z drugiej nie',
        'с одной стороны, да, с другой – нет',
        'on the one hand yes, on the other no',
      ],
      [
        '*z jednej strony* blisko, z drugiej drogo',
        'с одной стороны, близко, с другой – дорого',
        'on the one hand it’s close, on the other it’s expensive',
      ],
      [
        '*z jednej strony* cię rozumiem',
        'с одной стороны, я тебя понимаю',
        'on the one hand, I understand you',
      ],
      [
        '*z jednej strony* ulicy jest park',
        'с одной стороны улицы парк',
        'there’s a park on one side of the street',
      ],
    ],
    [
      [
        '*Z jednej strony* internet ułatwia naukę, z drugiej zabiera nam mnóstwo czasu.',
        'С одной стороны, интернет облегчает учёбу, с другой – отнимает у нас массу времени.',
        'On the one hand the internet makes learning easier, on the other it takes up a lot of our time.',
      ],
      [
        '*Z jednej strony* chcę się wyspać, z drugiej serial sam się nie obejrzy.',
        'С одной стороны, хочется выспаться, с другой – сериал сам себя не посмотрит.',
        'On the one hand I want a good night’s sleep, on the other this series won’t watch itself.',
      ],
      [
        'Karolina *z jednej strony* chciałaby pojechać na urlop, z drugiej boi się, że radio sobie bez niej poradzi.',
        'Каролина, с одной стороны, хочет в отпуск, а с другой – боится, что радио прекрасно справится и без неё.',
        'On the one hand Karolina would like to go on holiday, on the other she’s afraid the radio will manage without her.',
      ],
    ],
    [
      [
        'patrzeć na sprawę tylko *z jednej strony*',
        'смотреть на дело лишь с одной стороны',
        'to see only one side of the matter',
      ],
      [
        '*z jednej strony* praca, z drugiej dzieci',
        'с одной стороны работа, с другой – дети',
        'work on the one side, children on the other',
      ],
    ],
    [
      'Во второй части слово strony можно опустить: z jednej strony tak, z drugiej nie.',
      'Poles have no hands here: it’s “from one side”. In the second half strony may be dropped: z jednej strony tak, z drugiej nie.',
    ]
  ),
  'po pierwsze': page(
    [
      'Zaczynasz tak pierwszy z kilku argumentów. Zaraz potem czekamy na drugi.',
      'Так начинают первый из нескольких доводов. Следом все ждут второго.',
      'It opens the first of several reasons, so people will wait for the second.',
    ],
    [
      [
        '*po pierwsze*, nie mam czasu',
        'во-первых, у меня нет времени',
        'first of all, I haven’t got time',
      ],
      [
        '*po pierwsze* cena, po drugie jakość',
        'во-первых, цена, во-вторых, качество',
        'first the price, second the quality',
      ],
      [
        'bo *po pierwsze*, to daleko',
        'потому что, во-первых, это далеко',
        'because, for one thing, it’s far away',
      ],
      ['*po pierwsze* i najważniejsze', 'первое и самое главное', 'first and foremost'],
    ],
    [
      [
        'Lubię tę pracę. *Po pierwsze*, jest ciekawa, a po drugie, mam do niej blisko.',
        'Мне нравится эта работа. Во-первых, она интересная, а во-вторых, до неё близко.',
        'I like this job. First of all, it’s interesting, and second, it’s close to home.',
      ],
      [
        '*Po pierwsze*, to nie ja zbiłam ten wazon, a po drugie, stał za blisko piłki.',
        'Во-первых, эту вазу разбила не я, а во-вторых, она стояла слишком близко к мячу.',
        'First of all, it wasn’t me who broke that vase, and second, it was standing too close to the ball.',
      ],
      [
        '*Po pierwsze*, kawa. Wszystkie inne punkty planu omówimy później.',
        'Во-первых, кофе. Все остальные пункты плана обсудим потом.',
        'First of all, coffee. We’ll discuss all the other points of the plan later.',
      ],
    ],
    [
      [
        '*po pierwsze*, po drugie i po trzecie',
        'во-первых, во-вторых и в-третьих',
        'first, second and third',
      ],
      ['no bo *po pierwsze*', 'ну потому что, во-первых', 'well, because first of all'],
    ],
    [
      'О порядке действий говорят najpierw: najpierw myję ręce, potem jem. Po pierwsze – для доводов.',
      'For the order of actions it’s najpierw: najpierw myję ręce, potem jem. Po pierwsze is for arguments.',
    ]
  ),
  'po drugie': page(
    [
      'Drugi argument na liście, zaraz za „po pierwsze”.',
      'Второй довод в списке, сразу за po pierwsze.',
      'The second reason on the list, right after po pierwsze.',
    ],
    [
      ['*po drugie*, jest zimno', 'во-вторых, холодно', 'second, it’s cold'],
      [
        'a *po drugie*, nie mamy klucza',
        'а во-вторых, у нас нет ключа',
        'and secondly, we haven’t got the key',
      ],
      [
        'po pierwsze drogo, *po drugie* daleko',
        'во-первых, дорого, во-вторых, далеко',
        'one, it’s expensive, and two, it’s far away',
      ],
      ['*po drugie* i ostatnie', 'второе и последнее', 'second and last'],
    ],
    [
      [
        'Po pierwsze, rower jest tani, a *po drugie*, łatwo go zaparkować.',
        'Во-первых, велосипед стоит недорого, а во-вторых, его легко припарковать.',
        'First, a bike is cheap, and second, it’s easy to park.',
      ],
      [
        'Nie zadzwonię. Po pierwsze, jest późno, a *po drugie*, trzymam w ręku pilota.',
        'Не позвоню. Во-первых, поздно, а во-вторых, у меня в руке пульт от телевизора.',
        'I’m not going to ring. First, it’s late, and second, what I’m holding is the remote control.',
      ],
      [
        'Profesor zaczął od „*po drugie*”. „Po pierwsze” zostało w domu razem z notatkami.',
        'Профессор начал с «во-вторых». «Во-первых» осталось дома вместе с конспектом.',
        'The professor started with “secondly”. “Firstly” had stayed at home with his notes.',
      ],
    ],
    [
      ['a *po drugie*', 'а во-вторых', 'and secondly'],
      ['no i *po drugie*', 'ну и во-вторых', 'and then, secondly'],
    ],
    [
      'Похоже на «по-другому», но значит только «во-вторых». «По-другому» – inaczej.',
      'It only ever means “secondly”. “In another way” is inaczej.',
    ]
  ),
  'na przykład': page(
    [
      'Podajesz jedną rzecz z wielu, żeby było jaśniej.',
      'Из многого называешь что-то одно, чтобы стало понятнее.',
      'You name one thing out of many to make it clearer.',
    ],
    [
      ['*na przykład* jutro', 'например, завтра', 'tomorrow, for example'],
      [
        'coś lekkiego, *na przykład* sałatka',
        'что-нибудь лёгкое, например салат',
        'something light, a salad for example',
      ],
      ['weźmy *na przykład* mnie', 'возьмём, к примеру, меня', 'take me, for example'],
      ['kto *na przykład*?', 'кто, например?', 'who, for example?'],
      [
        'można *na przykład* pójść pieszo',
        'можно, например, пойти пешком',
        'we could walk, for example',
      ],
    ],
    [
      [
        'Możemy spotkać się w innym terminie, *na przykład* w czwartek po południu.',
        'Можем встретиться в другой день, например в четверг после обеда.',
        'We can meet some other time, for example on Thursday afternoon.',
      ],
      [
        'Tej zupie brakuje tylko kilku rzeczy, *na przykład* smaku.',
        'Этому супу не хватает всего нескольких вещей, например вкуса.',
        'This soup is only missing a few things, flavour for example.',
      ],
      [
        'Teodor planuje wszystko, *na przykład* spontaniczne wycieczki.',
        'Теодор планирует всё, например спонтанные поездки.',
        'Teodor plans everything, spontaneous trips for example.',
      ],
    ],
    [
      ['tak jak *na przykład*', 'так, как, например', 'as, for example'],
      ['*na przykład* taki', 'например, вот такой', 'one like this, for example'],
    ],
    [
      'Русское «например» выделяют запятыми, а после na przykład запятой нет: coś lekkiego, na przykład sałatka. На письме часто np. с точкой.',
      'The comma goes before it, not after: coś lekkiego, na przykład sałatka. In writing it’s often np. with a full stop, but it’s read out in full.',
    ]
  ),
  'w związku z tym': page(
    [
      'Jedno jest powodem drugiego. Dobre w piśmie, w domu wystarczy „więc”.',
      'Одно служит причиной другого. Хорошо для письма, а дома хватит и więc.',
      'One thing is the reason for the other. Good on paper; at home więc will do.',
    ],
    [
      [
        '*w związku z tym* nie przyjadę',
        'в связи с этим я не приеду',
        'for this reason I won’t be coming',
      ],
      [
        '*w związku z tym* proszę o pomoc',
        'в связи с этим прошу помочь',
        'I am therefore asking for help',
      ],
      [
        '*w związku z* awarią nie ma wody',
        'в связи с аварией нет воды',
        'there’s no water because of a breakdown',
      ],
      ['*w związku z* remontem', 'в связи с ремонтом', 'owing to renovation work'],
      [
        '*w związku z* Pani pytaniem',
        'в связи с вашим вопросом',
        'with reference to your question',
      ],
    ],
    [
      [
        'Zgubiłem dowód osobisty, *w związku z tym* składam wniosek o nowy.',
        'Я потерял удостоверение личности, в связи с этим подаю заявление на новое.',
        'I have lost my identity card and am therefore applying for a new one.',
      ],
      [
        'Szef zapomniał o zebraniu. *W związku z tym* było to najkrótsze zebranie roku.',
        'Начальник забыл о собрании. В связи с этим оно стало самым коротким в году.',
        'The boss forgot about the meeting. Consequently, it was the shortest one of the year.',
      ],
      [
        'Dzejson kupił deskorolkę i *w związku z tym* salon fryzjerski jest dziś nieczynny.',
        'Джейсон купил скейтборд, и в связи с этим парикмахерская сегодня закрыта.',
        'Dzejson has bought a skateboard, and in view of this the hair salon is closed today.',
      ],
    ],
    [
      ['*w związku z* powyższym', 'в связи с вышеизложенным', 'in view of the above'],
      ['*w związku z* chorobą', 'в связи с болезнью', 'due to illness'],
    ],
    [
      'Звучит официально. В разговоре проще: dlatego или więc.',
      'It sounds official; in conversation say dlatego or więc. After z comes the instrumental: w związku z remontem.',
    ]
  ),
  'w przeciwieństwie do': page(
    [
      'Pokazujesz, że jedna osoba lub rzecz jest inna niż druga.',
      'Показывает, что один человек или предмет не такой, как другой.',
      'It shows that one person or thing isn’t like the other.',
    ],
    [
      ['*w przeciwieństwie do* mnie', 'в отличие от меня', 'unlike me'],
      ['*w przeciwieństwie do* kawy', 'в отличие от кофе', 'unlike coffee'],
      ['*w przeciwieństwie do* innych miast', 'в отличие от других городов', 'unlike other cities'],
      [
        'ona, *w przeciwieństwie do* syna, wstaje wcześnie',
        'она, в отличие от сына, встаёт рано',
        'unlike her son, she gets up early',
      ],
    ],
    [
      [
        '*W przeciwieństwie do* dużych miast wieś oferuje ciszę i czyste powietrze.',
        'В отличие от больших городов, деревня предлагает тишину и чистый воздух.',
        'Unlike big cities, the countryside offers quiet and clean air.',
      ],
      [
        'Bociana, *w przeciwieństwie do* budzika, budzi cały blok naraz.',
        'Бочана, в отличие от будильника, будит сразу весь дом.',
        'Bociana, unlike an alarm clock, wakes the whole block at once.',
      ],
      [
        '*W przeciwieństwie do* krzesła ten fotel nie pozwala mi wrócić do pracy.',
        'В отличие от стула, это кресло не даёт мне вернуться к работе.',
        'Unlike the chair, this armchair won’t let me go back to work.',
      ],
    ],
    [
      ['*w przeciwieństwie do* większości', 'в отличие от большинства', 'unlike most people'],
      [
        '*w przeciwieństwie do* poprzedniego',
        'в отличие от предыдущего',
        'unlike the previous one',
      ],
    ],
    [
      '«В отличие от» – здесь do, а не od: w przeciwieństwie do brata. С od говорят w odróżnieniu od.',
      'It takes do with the genitive: w przeciwieństwie do brata. The other way to say it, w odróżnieniu, takes od.',
    ]
  ),
  'w porównaniu z': page(
    [
      'Kładziesz dwie rzeczy obok siebie i patrzysz, czym się różnią.',
      'Ставишь две вещи рядом и смотришь, чем они отличаются.',
      'You put two things side by side and see how they differ.',
    ],
    [
      [
        'tanio *w porównaniu z* Warszawą',
        'дёшево по сравнению с Варшавой',
        'cheap compared with Warsaw',
      ],
      ['*w porównaniu z* innymi', 'по сравнению с другими', 'compared with the others'],
      [
        'to nic *w porównaniu z* tym',
        'это ничто по сравнению с этим',
        'that’s nothing compared with this',
      ],
      [
        '*w porównaniu z* zeszłym miesiącem',
        'по сравнению с прошлым месяцем',
        'compared with last month',
      ],
    ],
    [
      [
        '*W porównaniu z* ubiegłym rokiem na kurs zapisało się więcej osób.',
        'По сравнению с прошлым годом на курс записалось больше людей.',
        'Compared with last year, more people have signed up for the course.',
      ],
      [
        'Egzamin był łatwy *w porównaniu ze* znalezieniem sali.',
        'Экзамен был лёгким по сравнению с поисками аудитории.',
        'The exam was easy compared with finding the room.',
      ],
      [
        'Dzejson podnosi sto kilo, ale to nic *w porównaniu z* torebką Karoliny.',
        'Джейсон поднимает сто килограммов, но это ничто по сравнению с сумочкой Каролины.',
        'Dzejson can lift a hundred kilos, but that’s nothing compared with Karolina’s handbag.',
      ],
    ],
    [
      [
        '*w porównaniu z* poprzednim rokiem',
        'по сравнению с предыдущим годом',
        'compared with the previous year',
      ],
      [
        'niewiele *w porównaniu z* resztą',
        'немного по сравнению с остальным',
        'not much compared with the rest',
      ],
    ],
    [
      '«По сравнению» – через w, а не через po. В речи слышно и w porównaniu do, но на экзамене надёжнее z.',
      'In speech you’ll also hear w porównaniu do, but in an exam z with the instrumental is the safe choice.',
    ]
  ),
  'w zależności od': page(
    [
      'Raz jest tak, a raz inaczej: decyduje o tym coś jeszcze.',
      'Бывает по-разному, и решает что-то ещё.',
      'It can go one way or another, and something else decides.',
    ],
    [
      ['*w zależności od* pogody', 'в зависимости от погоды', 'depending on the weather'],
      [
        '*w zależności od* wieku dziecka',
        'в зависимости от возраста ребёнка',
        'depending on the child’s age',
      ],
      ['*w zależności od* tego, kto pyta', 'смотря кто спрашивает', 'depending on who’s asking'],
      [
        'ceny zmieniają się *w zależności od* sezonu',
        'цены меняются в зависимости от сезона',
        'prices change depending on the season',
      ],
    ],
    [
      [
        '*W zależności od* wyniku badania lekarz zmieni dawkę leku.',
        'В зависимости от результата анализа врач изменит дозу лекарства.',
        'Depending on the test result, the doctor will change the dose of the medicine.',
      ],
      [
        'Pan Rudek śpi po obiedzie godzinę albo dwie, *w zależności od* długości filmu.',
        'Рудек спит после обеда час или два, в зависимости от длины фильма.',
        'Rudek sleeps for an hour or two after lunch, depending on how long the film is.',
      ],
      [
        'Mówię po polsku lepiej albo gorzej, *w zależności od* tego, kto słucha.',
        'Я говорю по-польски то лучше, то хуже, смотря кто слушает.',
        'My Polish is better or worse depending on who’s listening.',
      ],
    ],
    [
      ['*w zależności od* potrzeb', 'в зависимости от потребностей', 'as needed'],
      [
        'różnie, *w zależności od* dnia',
        'по-разному, смотря в какой день',
        'it varies from day to day',
      ],
    ],
    [
      '«Смотря кто», «смотря как» – w zależności od tego, kto… Коротко, как ответ: to zależy.',
      'Before a whole clause add tego: w zależności od tego, kto przyjdzie. “It depends” on its own is to zależy.',
    ]
  ),
  'mimo że': page(
    [
      'Coś się dzieje, choć powinno być odwrotnie. Dalej idzie całe zdanie.',
      'Что-то происходит, хотя должно быть наоборот. Дальше идёт целое предложение.',
      'Something happens although you’d expect the opposite. A whole clause follows.',
    ],
    [
      ['*mimo że* pada', 'хотя идёт дождь', 'even though it’s raining'],
      ['*mimo że* jest niedziela', 'хотя сегодня воскресенье', 'even though it’s Sunday'],
      [
        'kupił to, *mimo że* nie ma pieniędzy',
        'он это купил, хотя денег у него нет',
        'he bought it even though he has no money',
      ],
      [
        'lubię ją, *mimo że* się kłócimy',
        'она мне нравится, хотя мы и ссоримся',
        'I like her even though we argue',
      ],
    ],
    [
      [
        'Zdała egzamin, *mimo że* uczyła się tylko tydzień.',
        'Она сдала экзамен, несмотря на то что готовилась всего неделю.',
        'She passed the exam even though she’d only studied for a week.',
      ],
      [
        '*Mimo że* lodówka jest pełna, wszyscy twierdzą, że nie ma co jeść.',
        'Хотя холодильник полон, все утверждают, что есть нечего.',
        'Even though the fridge is full, everyone claims there’s nothing to eat.',
      ],
      [
        'Goście siedzieli do północy, *mimo że* pan Rudek pożegnał ich już o ósmej.',
        'Гости сидели до полуночи, хотя Рудек попрощался с ними ещё в восемь.',
        'The guests stayed until midnight even though Rudek had said goodbye to them at eight.',
      ],
    ],
    [
      [
        'pomógł, *mimo że* nie musiał',
        'он помог, хотя и не был обязан',
        'he helped even though he didn’t have to',
      ],
      ['*mimo że* wiem', 'хотя я и знаю', 'even though I know'],
    ],
    [
      'Mimo że – с глаголом, mimo – с существительным в родительном: mimo że pada, mimo deszczu. Запятая стоит перед mimo, а перед że её нет.',
      'Mimo że goes with a verb, mimo with a noun in the genitive: mimo że pada, mimo deszczu. The comma goes before mimo, never before że.',
    ]
  ),
  'wręcz przeciwnie': page(
    [
      'Zaprzeczasz i od razu mówisz, że jest dokładnie odwrotnie.',
      'Отрицаешь и сразу добавляешь, что всё ровно наоборот.',
      'You deny something and add that the reverse is true.',
    ],
    [
      [
        'nie nudzę się, *wręcz przeciwnie*',
        'мне не скучно, как раз наоборот',
        'I’m not bored, quite the opposite',
      ],
      [
        'to nie wada, *wręcz przeciwnie*',
        'это не недостаток, а как раз наоборот',
        'it’s not a flaw, quite the reverse',
      ],
      [
        '*wręcz przeciwnie*, bardzo mi miło',
        'напротив, мне очень приятно',
        'on the contrary, I’m delighted',
      ],
      ['drogo? *wręcz przeciwnie*!', 'дорого? как раз наоборот!', 'expensive? quite the opposite!'],
    ],
    [
      [
        'Praca w domu nie jest łatwiejsza. *Wręcz przeciwnie*, wymaga większej dyscypliny.',
        'Работать дома не легче. Наоборот, это требует больше дисциплины.',
        'Working from home isn’t easier. On the contrary, it takes more discipline.',
      ],
      [
        'Dieta wcale mnie nie męczy, *wręcz przeciwnie*. Męczy wszystkich, którym o niej opowiadam.',
        'Диета меня совсем не мучает, наоборот. Она мучает всех, кому я о ней рассказываю.',
        'The diet isn’t hard on me at all, quite the opposite. It’s hard on everyone I tell about it.',
      ],
      [
        'Karolina nie boi się mikrofonu, *wręcz przeciwnie*: to on czasem prosi o przerwę.',
        'Каролина не боится микрофона, наоборот: это он иногда просит о передышке.',
        'Karolina isn’t afraid of the microphone, quite the opposite: now and then it asks for a break.',
      ],
    ],
    [
      [
        'wcale nie, *wręcz przeciwnie*',
        'вовсе нет, как раз наоборот',
        'not at all, quite the opposite',
      ],
      [
        'nie szkodzi, *wręcz przeciwnie*, pomaga',
        'не вредит, а, наоборот, помогает',
        'it does no harm, on the contrary, it helps',
      ],
    ],
    [
      'Перед ним обычно стоит отрицание: nie boję się, wręcz przeciwnie. Одно wręcz – «прямо-таки»: wręcz idealny.',
      'It normally follows a negative: nie boję się, wręcz przeciwnie. On its own wręcz means “downright”: wręcz idealny.',
    ]
  ),
  'co więcej': page(
    [
      'Dodajesz jeszcze jeden fakt, mocniejszy niż poprzedni.',
      'К сказанному добавляешь ещё один факт, посильнее.',
      'You add one more fact, stronger than the last one.',
    ],
    [
      [
        '*co więcej*, nikt o tym nie wiedział',
        'более того, никто об этом не знал',
        'what’s more, nobody knew about it',
      ],
      ['a *co więcej*, działa', 'и более того, работает', 'and what’s more, it works'],
      [
        'jest tani i, *co więcej*, dobry',
        'он дешёвый и, более того, хороший',
        'it’s cheap and, what’s more, it’s good',
      ],
      [
        '*co więcej*, to nic nie kosztuje',
        'более того, это ничего не стоит',
        'what’s more, it costs nothing',
      ],
    ],
    [
      [
        'Ruch poprawia zdrowie. *Co więcej*, pomaga skupić się na nauce.',
        'Движение улучшает здоровье. Более того, оно помогает сосредоточиться на учёбе.',
        'Exercise is good for your health. What’s more, it helps you concentrate on your studies.',
      ],
      [
        'Dzejson ugotował obiad. *Co więcej*, dało się go zjeść.',
        'Джейсон приготовил обед. Более того, его можно было есть.',
        'Dzejson cooked lunch. What’s more, it was possible to eat it.',
      ],
      [
        'Pociąg przyjechał na czas. *Co więcej*, był to właśnie nasz pociąg.',
        'Поезд пришёл вовремя. Более того, это был именно наш поезд.',
        'The train came on time. What’s more, it was actually our train.',
      ],
    ],
    [
      ['i *co więcej*', 'и более того', 'and what’s more'],
      [
        '*co więcej*, okazało się, że',
        'более того, оказалось, что',
        'what’s more, it turned out that',
      ],
    ],
    [
      'Это не вопрос «что ещё?»: тогда спрашивают co jeszcze? А о плохом говорят co gorsza, «что ещё хуже».',
      'It isn’t the question “what else?”, which is co jeszcze? When the extra fact is a bad one, say co gorsza, “what’s worse”.',
    ]
  ),
  'w rezultacie': page(
    [
      'Najpierw coś się stało, a to jest tego skutek.',
      'Сначала что-то случилось, а вот что из этого вышло.',
      'First something happened, and this is what came of it.',
    ],
    [
      [
        '*w rezultacie* nic się nie zmieniło',
        'в итоге ничего не изменилось',
        'as a result, nothing changed',
      ],
      [
        '*w rezultacie* zostaliśmy w domu',
        'в итоге мы остались дома',
        'we ended up staying at home',
      ],
      [
        'a *w rezultacie* płacimy więcej',
        'а в результате мы платим больше',
        'and as a result we pay more',
      ],
      ['*w rezultacie* tych zmian', 'в результате этих перемен', 'as a result of these changes'],
    ],
    [
      [
        'Nie sprawdziłam prognozy i *w rezultacie* zmarzłam na przystanku.',
        'Я не посмотрела прогноз и в результате замёрзла на остановке.',
        'I didn’t check the forecast, and as a result I froze at the bus stop.',
      ],
      [
        'Coraz więcej osób pracuje zdalnie, *w rezultacie* wiele biur stoi pustych.',
        'Всё больше людей работает удалённо, и в результате многие офисы пустуют.',
        'More and more people work remotely, and as a result many offices stand empty.',
      ],
      [
        'Wszyscy uprzejmie przepuszczali się w drzwiach. *W rezultacie* nikt nie wszedł.',
        'Все вежливо пропускали друг друга в дверях. В итоге никто не вошёл.',
        'Everyone politely held the door for everyone else. As a result, nobody went in.',
      ],
    ],
    [
      ['i *w rezultacie*', 'и в итоге', 'and as a result'],
      ['*w rezultacie* okazało się, że', 'в итоге оказалось, что', 'in the end it turned out that'],
    ],
    [
      '«В результате чего-то» – чаще w wyniku: w wyniku wypadku. W rezultacie обычно стоит само по себе.',
      'For “as a result of something” Poles more often say w wyniku: w wyniku wypadku. W rezultacie usually stands alone.',
    ]
  ),
  'dzięki temu': page(
    [
      'To dobry skutek: jedno pomogło drugiemu.',
      'Хороший результат: одно помогло другому.',
      'A good outcome: one thing made the other possible.',
    ],
    [
      [
        '*dzięki temu* mam więcej czasu',
        'благодаря этому у меня больше времени',
        'that way I have more time',
      ],
      ['*dzięki temu* oszczędzamy', 'благодаря этому мы экономим', 'that way we save money'],
      [
        'właśnie *dzięki temu* zdał',
        'именно благодаря этому он и сдал',
        'that’s exactly how he passed',
      ],
      [
        '*dzięki temu*, że mi pomogli',
        'благодаря тому, что мне помогли',
        'thanks to the fact that they helped me',
      ],
    ],
    [
      [
        'Codziennie czytam po polsku i *dzięki temu* znam coraz więcej słów.',
        'Я каждый день читаю по-польски и благодаря этому знаю всё больше слов.',
        'I read in Polish every day, and thanks to this I know more and more words.',
      ],
      [
        'Pan Rudek kupił zatyczki do uszu i *dzięki temu* polubił nasz chór.',
        'Рудек купил беруши и благодаря этому полюбил наш хор.',
        'Rudek bought some earplugs, and thanks to them he has come to like our choir.',
      ],
      [
        'Pomyliłam przystanki i *dzięki temu* znalazłam najlepszą piekarnię w mieście.',
        'Я перепутала остановки и благодаря этому нашла лучшую пекарню в городе.',
        'I got off at the wrong stop, and that way I found the best bakery in town.',
      ],
    ],
    [
      ['tylko *dzięki temu*', 'только благодаря этому', 'only because of that'],
      ['*dzięki temu*, że', 'благодаря тому, что', 'thanks to the fact that'],
    ],
    [
      'Только о хорошем. О плохом говорят przez to: zaspałam i przez to uciekł mi pociąg.',
      'Only for good results. For bad ones it’s przez to: zaspałam i przez to uciekł mi pociąg.',
    ]
  ),
  'pod względem': page(
    [
      'Patrzysz tylko na jedną stronę rzeczy: na cenę, jakość albo wygląd.',
      'Оцениваешь что-то лишь с одной стороны: цена, качество, вид.',
      'You judge something on one point only: the price, the quality, the looks.',
    ],
    [
      ['*pod względem* jakości', 'по качеству', 'in terms of quality'],
      ['najlepszy *pod względem* ceny', 'лучший по цене', 'the best in terms of price'],
      [
        '*pod tym względem* nic się nie zmieniło',
        'в этом отношении ничего не изменилось',
        'nothing has changed in that respect',
      ],
      ['*pod każdym względem*', 'во всех отношениях', 'in every respect'],
      ['*pod wieloma względami*', 'во многих отношениях', 'in many respects'],
    ],
    [
      [
        '*Pod względem* bezpieczeństwa to jedna z najlepszych dzielnic w mieście.',
        'В плане безопасности это один из лучших районов города.',
        'In terms of safety, it’s one of the best districts in the city.',
      ],
      [
        'Bliźniaczki są podobne *pod każdym względem*, tylko jedna z nich oddaje długi.',
        'Близняшки похожи во всём, только долги отдаёт лишь одна из них.',
        'The twins are alike in every respect, except that only one of them pays her debts.',
      ],
      [
        '*Pod względem* porządku szuflady Teodora wyglądają jak muzeum.',
        'По части порядка ящики Теодора похожи на музей.',
        'As far as tidiness goes, Teodor’s drawers are like a museum.',
      ],
    ],
    [
      ['podobny *pod względem* wielkości', 'похожий по размеру', 'similar in size'],
      ['*pod pewnym względem*', 'в каком-то смысле', 'in a way'],
    ],
    [
      'Не путать с ze względu na «из-за, ввиду»: pod względem ceny – «по цене», ze względu na cenę – «из-за цены».',
      'Don’t mix it up with ze względu na, “because of”: pod względem ceny is “in terms of price”, ze względu na cenę “because of the price”.',
    ]
  ),
  podsumowując: page(
    [
      'Zbierasz w jednym zdaniu wszystko, co było wcześniej.',
      'Собираешь в одной фразе всё, что было сказано раньше.',
      'You gather everything said so far into one sentence.',
    ],
    [
      [
        '*podsumowując*, warto spróbować',
        'подводя итог: попробовать стоит',
        'to sum up, it’s worth a try',
      ],
      ['*podsumowując* dyskusję', 'подводя итог дискуссии', 'summing up the discussion'],
      ['*podsumowując* cały rok', 'подводя итоги всего года', 'looking back over the whole year'],
      ['a więc, *podsumowując*', 'итак, подведём итог', 'so, to sum up'],
    ],
    [
      [
        '*Podsumowując*, nauka języka wymaga czasu, ale daje ogromną satysfakcję.',
        'Подводя итог: изучение языка требует времени, но приносит огромное удовлетворение.',
        'To sum up, learning a language takes time but is hugely satisfying.',
      ],
      [
        '*Podsumowując* urlop: pięć dni deszczu i jedno słoneczne zdjęcie.',
        'Подводя итог отпуску: пять дней дождя и одна солнечная фотография.',
        'To sum up the holiday: five days of rain and one sunny photo.',
      ],
      [
        'Karolina ma tylko minutę na wiadomości, więc zaczyna od „*podsumowując*”.',
        'У Каролины на новости всего минута, поэтому она начинает с «подводя итог».',
        'Karolina has only a minute for the news, so she starts with “to sum up”.',
      ],
    ],
    [
      [
        '*podsumowując* powyższe argumenty',
        'обобщая приведённые доводы',
        'summing up the above arguments',
      ],
      ['krótko *podsumowując*', 'если подвести краткий итог', 'to sum up briefly'],
    ],
    [
      'Дальше может стоять винительный (не дательный, как «итог чему»): podsumowując dyskusję. А само по себе – с запятой или двоеточием.',
      'It can stand alone, with a comma, or take an accusative: podsumowując dyskusję.',
    ]
  ),
  'tym bardziej, że': page(
    [
      'Jeden powód już jest, a ty dodajesz drugi, jeszcze mocniejszy.',
      'Одна причина уже есть, а ты добавляешь вторую, ещё весомее.',
      'There’s already one reason, and you add another, even stronger one.',
    ],
    [
      [
        'chodźmy, *tym bardziej, że* nie pada',
        'пойдём, тем более что дождя нет',
        'let’s go, especially as it isn’t raining',
      ],
      [
        'zostań, *tym bardziej, że* jest późno',
        'оставайся, тем более что уже поздно',
        'stay, especially as it’s late',
      ],
      [
        'szkoda, *tym bardziej, że* było blisko',
        'жаль, тем более что оставалось чуть-чуть',
        'it’s a pity, all the more so since it was so close',
      ],
      [
        '*tym bardziej, że* mamy czas',
        'тем более что время у нас есть',
        'especially as we’ve got time',
      ],
    ],
    [
      [
        'Złóż wniosek wcześniej, *tym bardziej, że* urząd ma miesiąc na odpowiedź.',
        'Подай заявление заранее, тем более что у ведомства на ответ есть месяц.',
        'Hand in your application early, especially as the office has a month to reply.',
      ],
      [
        'Nie kłóć się z Bocianą, *tym bardziej, że* i tak jej nie przekrzyczysz.',
        'Не спорь с Бочаной, тем более что её всё равно не перекричать.',
        'Don’t argue with Bociana, especially as you’ll never out-shout her anyway.',
      ],
      [
        'Kupmy mniejszą choinkę, *tym bardziej, że* przez poprzednią mieszkaliśmy w kuchni.',
        'Давай купим ёлку поменьше, тем более что из-за прошлогодней мы жили на кухне.',
        'Let’s buy a smaller Christmas tree, especially as last year’s left us living in the kitchen.',
      ],
    ],
    [
      ['*tym bardziej* teraz', 'тем более сейчас', 'especially now'],
      ['a ja *tym bardziej*', 'а я и подавно', 'and me even more so'],
    ],
    [
      'Запятую ставят перед tym. Вторая, перед że, не обязательна: чаще пишут tym bardziej że.',
      'The comma that matters goes before tym. The one before że is optional: many people write tym bardziej że.',
    ]
  ),
  'nie da się ukryć, że': page(
    [
      'Widać to tak dobrze, że trzeba się przyznać.',
      'Это настолько заметно, что приходится признать.',
      'It’s so plain to see that you have to admit it.',
    ],
    [
      [
        '*nie da się ukryć, że* to nasz błąd',
        'приходится признать, что это наша ошибка',
        'there’s no denying it’s our mistake',
      ],
      [
        '*nie da się ukryć, że* ceny rosną',
        'нельзя отрицать, что цены растут',
        'there’s no denying that prices are going up',
      ],
      [
        'trochę się boję, *nie da się ukryć*',
        'мне немного страшно, чего уж скрывать',
        'I’m a bit scared, there’s no hiding it',
      ],
      [
        '*nie dało się ukryć, że* jest zły',
        'было видно, что он злится',
        'there was no hiding that he was angry',
      ],
    ],
    [
      [
        '*Nie da się ukryć, że* młodzież czyta dziś inaczej niż dawniej.',
        'Нельзя не признать, что молодёжь сегодня читает иначе, чем раньше.',
        'There’s no denying that young people read differently today than they used to.',
      ],
      [
        '*Nie da się ukryć, że* prezent pakował mąż: widać więcej taśmy niż papieru.',
        'Сразу видно, что подарок заворачивал муж: скотча там больше, чем бумаги.',
        'There’s no hiding that my husband wrapped this present: you can see more tape than paper.',
      ],
      [
        '*Nie da się ukryć, że* pan Rudek się ucieszył. Powiedział „no dobrze”.',
        'Нельзя не признать, что Рудек обрадовался. Он сказал «ну ладно».',
        'There’s no denying that Rudek was delighted. He said “oh, all right”.',
      ],
    ],
    [
      ['tego *nie da się ukryć*', 'этого не скроешь', 'there’s no hiding it'],
      [
        '*nie da się ukryć* faktu, że',
        'нельзя скрыть тот факт, что',
        'there’s no hiding the fact that',
      ],
    ],
    [
      'Nie da się – безличное «никак нельзя, не получится»: nie da się otworzyć okna. В прошлом – nie dało się.',
      'Nie da się is impersonal, “it can’t be done”: nie da się otworzyć okna. In the past it’s nie dało się.',
    ]
  ),
  'warto zauważyć, że': page(
    [
      'W wypracowaniu tak wskazujesz fakt, który łatwo przeoczyć.',
      'В сочинении так обращают внимание на факт, который легко пропустить.',
      'In an essay it points to a fact that is easy to miss.',
    ],
    [
      [
        '*warto zauważyć, że* to nowość',
        'стоит отметить, что это новинка',
        'it’s worth noting that this is new',
      ],
      [
        '*warto zauważyć, że* autor o tym nie pisze',
        'стоит отметить, что автор об этом не пишет',
        'it’s worth noting that the author doesn’t write about it',
      ],
      ['*warto zauważyć* jedną rzecz', 'стоит отметить одну вещь', 'one thing is worth noting'],
      ['*warto też zauważyć, że*', 'стоит также отметить, что', 'it’s also worth noting that'],
    ],
    [
      [
        '*Warto zauważyć, że* w małych miastach życie jest zwykle tańsze.',
        'Стоит отметить, что в маленьких городах жизнь обычно дешевле.',
        'It’s worth noting that life in small towns is usually cheaper.',
      ],
      [
        '*Warto zauważyć, że* Dzejson sam prosił o krytykę. Więcej już nie poprosi.',
        'Стоит отметить, что Джейсон сам просил его покритиковать. Больше не попросит.',
        'It’s worth noting that Dzejson asked for criticism himself. He won’t ask again.',
      ],
      [
        '*Warto zauważyć, że* w przepisie na sałatkę w pięć minut samo krojenie trwa pół godziny.',
        'Стоит отметить, что в рецепте «салат за пять минут» одна только нарезка занимает полчаса.',
        'It’s worth noting that in a recipe for a five-minute salad the chopping alone takes half an hour.',
      ],
    ],
    [
      [
        'na koniec *warto zauważyć, że*',
        'в заключение стоит отметить, что',
        'finally, it’s worth noting that',
      ],
      [
        '*warto zauważyć* zmianę',
        'стоит обратить внимание на перемену',
        'the change is worth noting',
      ],
    ],
    [
      '«Стоит» в этом смысле – warto, оно не меняется. В прошлом: warto było zauważyć.',
      'Warto never changes and needs no subject. In the past it’s warto było zauważyć.',
    ]
  ),
  'nie ulega wątpliwości, że': page(
    [
      'Bardzo uczone „na pewno”. Dobre w wypracowaniu i w przemówieniu.',
      'Очень учёное «точно». Хорошо для сочинения и для речи.',
      'A learned way to say “certainly”, good for essays and speeches.',
    ],
    [
      [
        '*nie ulega wątpliwości, że* miał rację',
        'нет сомнений, что он был прав',
        'there is no doubt that he was right',
      ],
      [
        '*nie ulega wątpliwości, że* trzeba działać',
        'нет сомнений, что надо действовать',
        'there is no doubt that something has to be done',
      ],
      ['to *nie ulega wątpliwości*', 'это не подлежит сомнению', 'that is beyond doubt'],
      [
        '*nie ulegało wątpliwości, że* wygra',
        'не было сомнений, что она победит',
        'there was no doubt that she would win',
      ],
    ],
    [
      [
        '*Nie ulega wątpliwości, że* znajomość języków ułatwia znalezienie pracy.',
        'Нет сомнений, что знание языков помогает найти работу.',
        'There is no doubt that knowing languages makes it easier to find a job.',
      ],
      [
        '*Nie ulega wątpliwości, że* profesor był w bibliotece. Zostawił tam kapelusz, okulary i studentów.',
        'Нет сомнений, что профессор был в библиотеке. Он оставил там шляпу, очки и студентов.',
        'There is no doubt that the professor was in the library. He left his hat, his glasses and his students there.',
      ],
      [
        '*Nie ulega wątpliwości, że* ten remont kiedyś się skończy. Pytanie, w którym wieku.',
        'Нет сомнений, что этот ремонт когда-нибудь закончится. Вопрос, в каком веке.',
        'There is no doubt that this renovation will end one day. The question is in which century.',
      ],
    ],
    [
      [
        'fakt, który *nie ulega wątpliwości*',
        'факт, не вызывающий сомнений',
        'an indisputable fact',
      ],
      [
        'dla nikogo *nie ulega wątpliwości, że*',
        'ни у кого нет сомнений, что',
        'nobody doubts that',
      ],
    ],
    [
      'Звучит книжно. В разговоре говорят na pewno или jasne, że. После ulegać – дательный: ulegać modzie.',
      'It’s bookish. In conversation say na pewno or jasne, że. Ulegać takes the dative: ulegać modzie.',
    ]
  ),
  'jak wiadomo': page(
    [
      'Mówisz o czymś, co wszyscy już wiedzą.',
      'Так говорят о том, что всем и без того известно.',
      'You use it for something everybody knows already.',
    ],
    [
      [
        '*jak wiadomo*, to trudny egzamin',
        'как известно, это трудный экзамен',
        'as everyone knows, it’s a difficult exam',
      ],
      [
        'lato, *jak wiadomo*, szybko mija',
        'лето, как известно, быстро проходит',
        'summer, as we all know, goes by quickly',
      ],
      ['*jak wiadomo* z historii', 'как известно из истории', 'as we know from history'],
      [
        '*jak wiadomo*, czas to pieniądz',
        'как известно, время – деньги',
        'as we all know, time is money',
      ],
    ],
    [
      [
        '*Jak wiadomo*, wniosek bez podpisu jest nieważny.',
        'Как известно, заявление без подписи недействительно.',
        'As everyone knows, an application without a signature isn’t valid.',
      ],
      [
        '*Jak wiadomo*, dietę zaczyna się w poniedziałek. Nikt nie mówi, w który.',
        'Как известно, диету начинают с понедельника. Никто не говорит, с какого именно.',
        'As everyone knows, you start a diet on Monday. Nobody says which one.',
      ],
      [
        'Teczka profesora, *jak wiadomo*, zawsze jest tam, gdzie go nie ma.',
        'Портфель профессора, как известно, всегда там, где нет самого профессора.',
        'The professor’s briefcase, as everyone knows, is always where he isn’t.',
      ],
    ],
    [
      ['*jak powszechnie wiadomo*', 'как всем известно', 'as is commonly known'],
      ['a *jak wiadomo*', 'а как известно', 'and as we all know'],
    ],
    [
      'Wiadomo – только о фактах. «Известный» актёр или город – znany: znany aktor.',
      'Wiadomo is for facts only. A well-known actor or town is znany: znany aktor.',
    ]
  ),
  'z mojego punktu widzenia': page(
    [
      'Mówisz, jak coś wygląda z twojego miejsca. Inni mogą to widzieć inaczej.',
      'Говоришь, как дело выглядит с твоего места. Другие могут видеть его иначе.',
      'You say how things look from where you stand. Others may see them differently.',
    ],
    [
      [
        '*z mojego punktu widzenia* to błąd',
        'с моей точки зрения, это ошибка',
        'from my point of view it’s a mistake',
      ],
      [
        '*z punktu widzenia* klienta',
        'с точки зрения клиента',
        'from the customer’s point of view',
      ],
      ['*z tego punktu widzenia*', 'с этой точки зрения', 'from this point of view'],
      [
        '*z naukowego punktu widzenia*',
        'с научной точки зрения',
        'from a scientific point of view',
      ],
      [
        'spójrz na to *z jej punktu widzenia*',
        'посмотри на это с её точки зрения',
        'look at it from her point of view',
      ],
    ],
    [
      [
        '*Z mojego punktu widzenia* praca zdalna ma więcej zalet niż wad.',
        'С моей точки зрения, у удалённой работы больше плюсов, чем минусов.',
        'From my point of view, remote work has more advantages than drawbacks.',
      ],
      [
        '*Z punktu widzenia* gołębia nasz balkon to hotel z restauracją.',
        'С точки зрения голубя, наш балкон – это гостиница с рестораном.',
        'From a pigeon’s point of view our balcony is a hotel with a restaurant.',
      ],
      [
        'Proszę opisać to wydarzenie *z punktu widzenia* głównego bohatera.',
        'Опишите это событие с точки зрения главного героя.',
        'Please describe this event from the main character’s point of view.',
      ],
    ],
    [
      [
        '*z praktycznego punktu widzenia*',
        'с практической точки зрения',
        'from a practical point of view',
      ],
      [
        '*punkt widzenia* zależy od punktu siedzenia',
        'всё зависит от того, где сидишь',
        'where you stand depends on where you sit',
      ],
    ],
    [
      '«Точка» здесь punkt, а не kropka: kropka ставится в конце предложения.',
      'Whose view it is goes in the genitive at the end: z punktu widzenia klienta. But my own comes first: z mojego punktu widzenia.',
    ]
  ),
  'jeśli chodzi o': page(
    [
      'Zaczynasz nowy temat albo wybierasz jeden z kilku.',
      'Так переходят к новой теме или выбирают одну из нескольких.',
      'It opens a new topic or picks one out of several.',
    ],
    [
      ['*jeśli chodzi o* mnie', 'что касается меня', 'as for me'],
      ['*jeśli chodzi o* cenę', 'что касается цены', 'as for the price'],
      ['*jeśli chodzi o* naukę', 'что касается учёбы', 'when it comes to studying'],
      [
        '*jeśli chodzi o* to, co mówił szef',
        'насчёт того, что говорил начальник',
        'as for what the boss said',
      ],
    ],
    [
      [
        '*Jeśli chodzi o* termin, możemy go jeszcze przesunąć.',
        'Что касается срока, его ещё можно перенести.',
        'As for the date, we can still move it.',
      ],
      [
        '*Jeśli chodzi o* gotowanie, Szarlotka ma talent, a Dzejson ma apetyt.',
        'Что касается готовки, у Шарлотки талант, а у Джейсона аппетит.',
        'When it comes to cooking, Szarlotka has the talent and Dzejson has the appetite.',
      ],
      [
        '*Jeśli chodzi o* zmywanie, wszyscy są u nas skromni i nikt nie chce być pierwszy.',
        'Что касается мытья посуды, все у нас скромные, и никто не хочет быть первым.',
        'When it comes to washing up, we’re all modest people and nobody wants to go first.',
      ],
    ],
    [
      ['*jeśli chodzi o* ścisłość', 'если уж быть точным', 'to be precise'],
      ['a *jeśli chodzi o* resztę', 'а что касается остального', 'and as for the rest'],
    ],
    [
      '«Что касается» – не co dotyczy, а jeśli chodzi o. Дальше винительный: jeśli chodzi o pracę.',
      'Here o takes the accusative: jeśli chodzi o pracę, not o pracy.',
    ]
  ),
  'na dłuższą metę': page(
    [
      'Przez dłuższy czas, a nie tylko dziś. Często o czymś, co długo nie potrwa.',
      'На долгом отрезке, а не только сегодня. Часто о том, что долго не протянет.',
      'Over a longer time, not just today. Often about things that won’t last.',
    ],
    [
      [
        '*na dłuższą metę* to się nie opłaca',
        'в долгосрочной перспективе это невыгодно',
        'it doesn’t pay in the long run',
      ],
      ['*na dłuższą metę* nie dam rady', 'долго я так не выдержу', 'I can’t keep this up for long'],
      [
        'co to da *na dłuższą metę*?',
        'что это даст в перспективе?',
        'what good will it do in the long run?',
      ],
      [
        '*na dłuższą metę* tak się nie da',
        'долго так продолжаться не может',
        'it can’t go on like this',
      ],
    ],
    [
      [
        'Tanie buty są *na dłuższą metę* najdroższe, bo ciągle trzeba kupować nowe.',
        'Дешёвые ботинки в итоге самые дорогие: всё время приходится покупать новые.',
        'Cheap shoes are the most expensive in the long run, because you keep having to buy new ones.',
      ],
      [
        'Praca po dwanaście godzin dziennie *na dłuższą metę* szkodzi zdrowiu.',
        'Работа по двенадцать часов в день в долгосрочной перспективе вредит здоровью.',
        'Working twelve hours a day is bad for your health in the long run.',
      ],
      [
        'Karolina postanowiła mówić mniej, ale *na dłuższą metę*, czyli do obiadu, nie wytrzymała.',
        'Каролина решила говорить меньше, но надолго, то есть до обеда, её не хватило.',
        'Karolina decided to talk less, but in the long run, meaning until lunch, she couldn’t keep it up.',
      ],
    ],
    [
      ['rozwiązanie *na dłuższą metę*', 'решение надолго', 'a long-term solution'],
      ['*na krótką metę*', 'на короткий срок', 'in the short run'],
    ],
    [
      'Meta – «финиш»: представь забег, где до финиша ещё далеко. Наоборот – na krótką metę.',
      'Meta is the finish line: picture a race with a long way still to go. The opposite is na krótką metę.',
    ]
  ),
  'w gruncie rzeczy': page(
    [
      'Jeśli pominąć szczegóły, to tak jest naprawdę.',
      'Если отбросить мелочи, то на самом деле всё именно так.',
      'Leave the details aside, and this is how it really is.',
    ],
    [
      ['*w gruncie rzeczy* to proste', 'в сущности, это просто', 'basically, it’s simple'],
      [
        '*w gruncie rzeczy* nic się nie stało',
        'по сути, ничего не случилось',
        'nothing has really happened',
      ],
      ['on jest *w gruncie rzeczy* miły', 'он, в сущности, славный', 'he’s nice at heart'],
      [
        '*w gruncie rzeczy* masz rację',
        'по сути, правда на твоей стороне',
        'basically, you’re right',
      ],
    ],
    [
      [
        'Obie propozycje są *w gruncie rzeczy* takie same, różni je tylko cena.',
        'Оба предложения, по сути, одинаковые, разница только в цене.',
        'The two proposals are basically the same, only the price is different.',
      ],
      [
        'Pan Rudek jest *w gruncie rzeczy* towarzyski. Najbardziej wtedy, gdy nikogo nie ma.',
        'Рудек, в сущности, общительный. Особенно когда никого нет.',
        'Rudek is a sociable man at heart. Most of all when there’s nobody around.',
      ],
      [
        'Ta francuska nazwa brzmi groźnie, ale *w gruncie rzeczy* to jajecznica.',
        'Это французское название звучит грозно, но по сути это яичница-болтунья.',
        'The French name sounds scary, but basically it’s scrambled eggs.',
      ],
    ],
    [
      [
        '*w gruncie rzeczy* chodzi o to, że',
        'в сущности, дело в том, что',
        'what it comes down to is that',
      ],
      ['bo *w gruncie rzeczy*', 'потому что, по сути', 'because basically'],
    ],
    [
      'Grunt – «почва, земля», дословно «в почве вещей». Выражение застывшее, rzeczy пропустить нельзя.',
      'Grunt is “ground, soil”, so literally “in the ground of things”. The phrase is fixed: rzeczy can’t be left out.',
    ]
  ),
  'co prawda': page(
    [
      'Najpierw coś przyznajesz, a zaraz potem mówisz „ale”.',
      'Сначала что-то признаёшь, а сразу потом говоришь «но».',
      'You admit one thing, and right after it comes ale, “but”.',
    ],
    [
      [
        '*co prawda* drogo, ale blisko',
        'дорого, правда, но зато близко',
        'it’s expensive, admittedly, but close by',
      ],
      [
        '*co prawda* pada, ale jest ciepło',
        'хоть и идёт дождь, но тепло',
        'it’s raining, it’s true, but it’s warm',
      ],
      [
        'jest *co prawda* mały, ale własny',
        'он хоть и маленький, но свой',
        'it’s small, admittedly, but it’s my own',
      ],
      [
        'nie znam go *co prawda*, ale',
        'я его, правда, не знаю, но',
        'I don’t know him, it’s true, but',
      ],
    ],
    [
      [
        '*Co prawda* nie mam jeszcze certyfikatu, ale już zapisałam się na egzamin.',
        'Сертификата у меня, правда, ещё нет, но на экзамен я уже записалась.',
        'Admittedly, I don’t have the certificate yet, but I’ve already signed up for the exam.',
      ],
      [
        '*Co prawda* instrukcja jest po fińsku, ale obrazków też nikt nie rozumie.',
        'Инструкция, правда, на финском, но и картинок тоже никто не понимает.',
        'The instructions are in Finnish, it’s true, but nobody understands the pictures either.',
      ],
      [
        'Szarlotka ma *co prawda* wagę, ale mąkę i cukier sypie na oko.',
        'У Шарлотки, правда, есть весы, но муку и сахар она сыплет на глаз.',
        'Szarlotka does own kitchen scales, admittedly, but she measures flour and sugar by eye.',
      ],
    ],
    [
      ['*co prawda* nie, ale', 'правда, нет, но', 'admittedly not, but'],
      ['*co prawda* trochę późno, ale', 'хоть и поздновато, но', 'a bit late, admittedly, but'],
    ],
    [
      'Запятая после него не нужна, а дальше почти всегда идёт ale: co prawda mało, ale smacznie.',
      'There’s no comma after it, and an ale is nearly always on its way: co prawda mało, ale smacznie.',
    ]
  ),
  'bez względu na': page(
    [
      'To się nie zmieni, cokolwiek by się działo.',
      'Ничего не изменится, что бы ни происходило.',
      'It stays the same whatever happens.',
    ],
    [
      ['*bez względu na* pogodę', 'в любую погоду', 'regardless of the weather'],
      ['*bez względu na* wiek', 'независимо от возраста', 'regardless of age'],
      ['*bez względu na* wszystko', 'несмотря ни на что', 'no matter what'],
      [
        '*bez względu na* to, co powiedzą inni',
        'что бы ни сказали другие',
        'whatever others may say',
      ],
    ],
    [
      [
        'Każdy ma prawo do nauki *bez względu na* wiek i pochodzenie.',
        'Каждый имеет право на образование независимо от возраста и происхождения.',
        'Everyone has the right to an education regardless of age and background.',
      ],
      [
        'Mama pakuje nam ciepły sweter *bez względu na* kraj i porę roku.',
        'Мама кладёт нам в чемодан тёплый свитер независимо от страны и времени года.',
        'Mum packs us a warm jumper regardless of the country and the season.',
      ],
      [
        'Teodor wstaje o szóstej *bez względu na* dzień tygodnia i miny rodziny.',
        'Теодор встаёт в шесть независимо от дня недели и выражения лиц родных.',
        'Teodor gets up at six regardless of the day of the week and the look on his family’s faces.',
      ],
    ],
    [
      ['*bez względu na* okoliczności', 'при любых обстоятельствах', 'under any circumstances'],
      ['*bez względu na* koszty', 'не считаясь с расходами', 'whatever the cost'],
    ],
    [
      'После na – винительный: bez względu na pogodę. И не путать с ze względu na «из-за, ввиду».',
      'Na takes the accusative: bez względu na pogodę. Don’t confuse it with ze względu na, “because of”.',
    ]
  ),
  'na podstawie': page(
    [
      'Masz dokument, dane albo książkę i z tego coś wynika.',
      'Есть документ, данные или книга, и из них что-то вытекает.',
      'There’s a document, some data or a book, and something follows from it.',
    ],
    [
      ['*na podstawie* umowy', 'на основании договора', 'on the basis of the contract'],
      ['film *na podstawie* książki', 'фильм по книге', 'a film based on a book'],
      ['*na podstawie* badań', 'на основе исследований', 'based on research'],
      ['*na podstawie* tego, co widzę', 'судя по тому, что я вижу', 'judging by what I see'],
      ['*na jakiej podstawie*?', 'на каком основании?', 'on what grounds?'],
    ],
    [
      [
        'Decyzję wydano *na podstawie* dokumentów, które złożył pan w maju.',
        'Решение принято на основании документов, которые вы подали в мае.',
        'The decision was made on the basis of the documents you submitted in May.',
      ],
      [
        'Dzejson przewiduje pogodę *na podstawie* fryzur na przystanku.',
        'Джейсон предсказывает погоду по причёскам на остановке.',
        'Dzejson predicts the weather from the hairstyles at the bus stop.',
      ],
      [
        'Babcia ocenia gości *na podstawie* liczby dokładek.',
        'Бабушка судит о гостях по тому, сколько раз они просят добавки.',
        'Grandma judges her guests by the number of second helpings.',
      ],
    ],
    [
      [
        '*na podstawie* obowiązujących przepisów',
        'на основании действующих правил',
        'under the regulations in force',
      ],
      ['*na tej podstawie*', 'на этом основании', 'on this basis'],
    ],
    [
      '«Фильм по книге» – film na podstawie książki, а не po książce. Дальше всегда родительный.',
      'It always takes the genitive: na podstawie książki, na podstawie umowy.',
    ]
  ),
  'krótko mówiąc': page(
    [
      'Zamiast długiej historii dajesz jedno zdanie.',
      'Вместо длинной истории – одна фраза.',
      'One sentence instead of a long story.',
    ],
    [
      ['*krótko mówiąc*, nie', 'короче говоря, нет', 'in short, no'],
      ['*krótko mówiąc*, udało się', 'короче говоря, получилось', 'in short, it worked'],
      [
        '*krótko mówiąc*, brakuje pieniędzy',
        'короче говоря, не хватает денег',
        'in short, there isn’t enough money',
      ],
      ['no więc *krótko mówiąc*', 'ну, если коротко', 'well, to cut a long story short'],
    ],
    [
      [
        '*Krótko mówiąc*, autor uważa, że szkoła powinna się zmienić.',
        'Короче говоря, автор считает, что школа должна измениться.',
        'In short, the author believes that schools should change.',
      ],
      [
        'Wujek powiedział „*krótko mówiąc*” i mówił jeszcze czterdzieści minut.',
        'Дядя сказал «короче говоря» и говорил ещё сорок минут.',
        'My uncle said “in short” and went on for another forty minutes.',
      ],
      [
        'Piekarnik się zepsuł, a goście już jadą. *Krótko mówiąc*, Szarlotka dzwoni po pizzę.',
        'Духовка сломалась, а гости уже едут. Короче говоря, Шарлотка заказывает пиццу.',
        'The oven has broken down and the guests are on their way. In short, Szarlotka is ordering pizza.',
      ],
    ],
    [
      [
        '*krótko mówiąc*, chodzi o to, że',
        'короче говоря, дело в том, что',
        'in short, the point is that',
      ],
      ['*najkrócej mówiąc*', 'если совсем коротко', 'to put it as briefly as possible'],
    ],
    [
      'По-русски «короче», а здесь просто «коротко»: krótko mówiąc. Так же строится szczerze mówiąc, «честно говоря».',
      'Other adverbs fit the same pattern: szczerze mówiąc is “to be honest”, ogólnie mówiąc “generally speaking”.',
    ]
  ),
  'na zakończenie': page(
    [
      'Ostatnia rzecz w planie: ostatnie słowo, piosenka albo deser.',
      'Последний пункт программы: последнее слово, песня или десерт.',
      'The last item on the programme: a final word, a song or a dessert.',
    ],
    [
      [
        '*na zakończenie* jeszcze jedno pytanie',
        'в заключение ещё один вопрос',
        'one more question to finish with',
      ],
      ['*na zakończenie* dodam, że', 'в заключение добавлю, что', 'in conclusion, let me add that'],
      ['tort *na zakończenie*', 'торт под конец', 'a cake to finish with'],
      [
        'koncert *na zakończenie* lata',
        'концерт в честь окончания лета',
        'a concert to mark the end of summer',
      ],
    ],
    [
      [
        '*Na zakończenie* chciałabym podziękować wszystkim, którzy pomogli w organizacji.',
        'В заключение я хотела бы поблагодарить всех, кто помог с организацией.',
        'In conclusion, I would like to thank everyone who helped to organise this.',
      ],
      [
        '*Na zakończenie* koncertu Bociana zaśpiewała bis. Potem drugi i trzeci.',
        'В завершение концерта Бочана спела на бис. Потом ещё раз и ещё.',
        'To finish the concert Bociana sang an encore. Then a second one and a third.',
      ],
      [
        '*Na zakończenie* kursu nauczyciel dał nam zadanie domowe na całe życie.',
        'Под конец курса учитель дал нам домашнее задание на всю жизнь.',
        'To finish the course the teacher gave us homework for the rest of our lives.',
      ],
    ],
    [
      ['kilka słów *na zakończenie*', 'несколько слов в заключение', 'a few closing words'],
      ['*na zakończenie* spotkania', 'в завершение встречи', 'to close the meeting'],
    ],
    [
      'Это «в заключение», последний пункт. «Наконец, в конце концов» – w końcu: w końcu przyszedł.',
      'It’s the last item on the programme. “At last, in the end” is w końcu: w końcu przyszedł.',
    ]
  ),
  'o ile wiem': page(
    [
      'Mówisz, co wiesz, ale głowy za to nie dasz.',
      'Делишься тем, что знаешь, но головой не ручаешься.',
      'You say what you know but won’t swear to it.',
    ],
    [
      ['*o ile wiem*, nie', 'насколько я знаю, нет', 'not as far as I know'],
      [
        '*o ile wiem*, to już nieaktualne',
        'насколько я знаю, это уже не в силе',
        'as far as I know, that’s off now',
      ],
      [
        'on, *o ile wiem*, mieszka sam',
        'он, насколько я знаю, живёт один',
        'as far as I know, he lives alone',
      ],
      [
        '*o ile wiemy*, nikt nie dzwonił',
        'насколько мы знаем, никто не звонил',
        'as far as we know, nobody has rung',
      ],
    ],
    [
      [
        '*O ile wiem*, do wniosku trzeba dołączyć dwa zdjęcia.',
        'Насколько я знаю, к заявлению нужно приложить две фотографии.',
        'As far as I know, you have to attach two photos to the application.',
      ],
      [
        '*O ile wiem*, to jest skrót. Idziemy nim dopiero drugą godzinę.',
        'Насколько я знаю, это короткий путь. Мы идём по нему всего лишь второй час.',
        'As far as I know, this is a short cut. We’ve only been on it for an hour or two.',
      ],
      [
        '*O ile wiem*, Teodor spóźnił się tylko raz. Kalendarz do dziś mu to wypomina.',
        'Насколько я знаю, Теодор опоздал всего один раз. Календарь до сих пор ему это припоминает.',
        'As far as I know, Teodor has only ever been late once. His calendar still hasn’t let him forget it.',
      ],
    ],
    [
      ['*o ile mi wiadomo*', 'насколько мне известно', 'to the best of my knowledge'],
      ['*o ile się nie mylę*', 'если я не ошибаюсь', 'if I’m not mistaken'],
    ],
    [
      'Само по себе o ile бывает и «если, при условии что»: przyjdę, o ile zdążę.',
      'On its own o ile can also mean “provided that”: przyjdę, o ile zdążę.',
    ]
  ),
  ewentualnie: page(
    [
      'Podajesz drugi wybór na wypadek, gdyby pierwszy się nie udał.',
      'Называешь запасной вариант на случай, если первый не подойдёт.',
      'You name a second choice in case the first doesn’t work out.',
    ],
    [
      [
        'sobota, *ewentualnie* niedziela',
        'суббота или, как вариант, воскресенье',
        'Saturday or possibly Sunday',
      ],
      [
        '*ewentualnie* możemy pojechać pociągiem',
        'как вариант, можем поехать на поезде',
        'alternatively, we could take the train',
      ],
      [
        'długopis, *ewentualnie* ołówek',
        'ручка, на худой конец карандаш',
        'a pen or, failing that, a pencil',
      ],
      [
        'kto mógłby *ewentualnie* pomóc?',
        'кто мог бы, если что, помочь?',
        'who might be able to help, if need be?',
      ],
    ],
    [
      [
        'Proszę zadzwonić, *ewentualnie* napisać maila, jeśli nikt nie odbiera.',
        'Позвоните или же напишите на почту, если никто не берёт трубку.',
        'Please ring or, alternatively, send an email if nobody answers.',
      ],
      [
        'Pan Rudek prosi o ciszę, *ewentualnie* o ciszę z kawą.',
        'Рудек просит тишины или, как вариант, тишины с кофе.',
        'Rudek would like some quiet, or alternatively some quiet with coffee.',
      ],
      [
        'Na kolację będzie risotto, *ewentualnie* sklejony ryż.',
        'На ужин будет ризотто или, как вариант, слипшийся рис.',
        'There’ll be risotto for dinner, or possibly rice in one big lump.',
      ],
    ],
    [
      ['*ewentualnie* jutro', 'или же завтра', 'or possibly tomorrow'],
      ['*ewentualnie* później', 'или попозже', 'or possibly later'],
    ],
    [
      'Не путать с английским eventually: оно значит «в конце концов», по-польски w końcu.',
      'A false friend: it never means “eventually”, which is w końcu. It only offers a second choice.',
    ]
  ),
  'w odpowiedzi na': page(
    [
      'Tak zaczyna się oficjalny list, kiedy ktoś napisał pierwszy.',
      'Так начинают официальное письмо, если первым написал кто-то другой.',
      'It opens a formal letter when the other side wrote first.',
    ],
    [
      ['*w odpowiedzi na* Pana list', 'в ответ на ваше письмо', 'in reply to your letter'],
      ['*w odpowiedzi na* ogłoszenie', 'в ответ на объявление', 'in response to the advertisement'],
      ['*w odpowiedzi na* moje pytanie', 'в ответ на мой вопрос', 'in answer to my question'],
      [
        '*w odpowiedzi na* krytykę tylko się uśmiechnęła',
        'в ответ на критику она только улыбнулась',
        'in response to the criticism she just smiled',
      ],
    ],
    [
      [
        '*W odpowiedzi na* Państwa ogłoszenie przesyłam swoje CV.',
        'В ответ на ваше объявление отправляю своё резюме.',
        'In response to your advertisement, I am sending you my CV.',
      ],
      [
        '*W odpowiedzi na* mój śpiew pod prysznicem ktoś trzy razy zastukał w rurę.',
        'В ответ на моё пение в душе кто-то трижды постучал по трубе.',
        'In response to my singing in the shower, somebody knocked on the pipe three times.',
      ],
      [
        '*W odpowiedzi na* skargę właściciel obiecał naprawić ogrzewanie do piątku.',
        'В ответ на жалобу хозяин пообещал починить отопление до пятницы.',
        'In response to the complaint, the landlord promised to repair the heating by Friday.',
      ],
    ],
    [
      ['*w odpowiedzi na* Pani prośbę', 'в ответ на вашу просьбу', 'in reply to your request'],
      ['*w odpowiedzi na* reklamację', 'в ответ на рекламацию', 'in response to the complaint'],
    ],
    [
      'Фраза для официальных писем. Другу так не пишут, хватит dzięki za maila.',
      'It’s for formal letters. To a friend just write dzięki za maila, “thanks for your email”.',
    ]
  ),
  'z poważaniem': page(
    [
      'Tak kończy się oficjalny list, tuż nad podpisem.',
      'Так заканчивают официальное письмо, прямо над подписью.',
      'It closes a formal letter, just above the signature.',
    ],
    [
      ['„*Z poważaniem*” i podpis', '«С уважением» и подпись', '“Yours sincerely” and a signature'],
      [
        'zakończyć słowami „*Z poważaniem*”',
        'закончить словами «С уважением»',
        'to close with “Yours sincerely”',
      ],
      ['brakuje „*Z poważaniem*”', 'не хватает «С уважением»', '“Yours sincerely” is missing'],
      [
        '*Z poważaniem* dyrekcja szkoły',
        'С уважением, дирекция школы',
        'Yours faithfully, the school management',
      ],
    ],
    [
      [
        'W mailu do wykładowcy lepiej napisać „*Z poważaniem*” niż „Pa!”.',
        'В письме преподавателю лучше написать «С уважением», чем «Пока!».',
        'In an email to a lecturer “Yours sincerely” is a better choice than “Bye!”.',
      ],
      [
        'Proszę o odpowiedź do piątku. *Z poważaniem* lokatorka spod szóstki',
        'Прошу ответить до пятницы. С уважением, жилица из шестой квартиры',
        'Please reply by Friday. Yours faithfully, the tenant of number six',
      ],
      [
        'Teodor pisze „*Z poważaniem*” nawet pod listą zakupów.',
        'Теодор пишет «С уважением» даже под списком покупок.',
        'Teodor writes “Yours sincerely” even at the bottom of a shopping list.',
      ],
    ],
    [
      [
        '„*Z poważaniem*” na końcu maila',
        '«С уважением» в конце письма',
        '“Yours sincerely” at the end of an email',
      ],
      ['zwykłe „*Z poważaniem*”', 'обычное «С уважением»', 'a plain “Yours sincerely”'],
    ],
    [
      'Запятую после него не ставят, имя пишут строкой ниже. Друзьям так не пишут: им – pozdrawiam.',
      'There’s no comma after it, and the name goes on the next line. It’s too stiff for friends: write pozdrawiam.',
    ]
  ),
  'zwracać się z prośbą o': page(
    [
      'Uprzejmie prosić o coś w piśmie do urzędu, szkoły albo szefa.',
      'Вежливо просить о чём-то в письме: в учреждение, школу или начальнику.',
      'To ask politely in writing: an office, a school or your boss.',
    ],
    [
      [
        '*zwracam się z prośbą o* urlop',
        'обращаюсь с просьбой об отпуске',
        'I would like to request leave',
      ],
      [
        '*zwracamy się z prośbą o* pomoc',
        'обращаемся с просьбой о помощи',
        'we are writing to ask for help',
      ],
      [
        'rodzice *zwracają się z prośbą o* dodatkowe zajęcia',
        'родители обращаются с просьбой о дополнительных занятиях',
        'the parents are requesting extra classes',
      ],
      [
        'nie lubię *zwracać się z prośbą o* pieniądze',
        'не люблю обращаться с просьбами о деньгах',
        'I don’t like having to ask for money',
      ],
      [
        'już kiedyś *zwracał się z prośbą o* zniżkę',
        'он уже обращался с просьбой о скидке',
        'he has asked for a discount before',
      ],
    ],
    [
      [
        '*Zwracam się z prośbą o* wydanie zaświadczenia o zarobkach.',
        'Прошу выдать мне справку о доходах.',
        'I would like to request a certificate of earnings.',
      ],
      [
        'Dzieci na piśmie *zwracają się z prośbą o* psa. W załączniku rysunek.',
        'Дети письменно обращаются с просьбой о собаке. В приложении рисунок.',
        'The children are requesting a dog in writing. Please find a drawing attached.',
      ],
      [
        'Dawniej wszyscy *zwracali się z prośbą o* radę do babci, dziś do telefonu.',
        'Раньше все обращались за советом к бабушке, а теперь к телефону.',
        'People used to turn to Grandma for advice, now they turn to their phones.',
      ],
    ],
    [
      [
        'uprzejmie *zwracam się z prośbą o*',
        'обращаюсь к вам с просьбой о',
        'I would like to kindly request',
      ],
      [
        '*zwracać się z prośbą* do dyrektora',
        'обращаться с просьбой к директору',
        'to approach the director with a request',
      ],
    ],
    [
      'К кому – do с родительным, о чём – o с винительным: zwracam się do dyrektora z prośbą o urlop (не o urlopie).',
      'The person takes do and the genitive, the thing takes o and the accusative: zwracam się do dyrektora z prośbą o urlop.',
    ]
  ),
  'z góry dziękuję': page(
    [
      'Dziękujesz, zanim ktoś pomógł. Zwykle stoi na końcu prośby.',
      'Благодаришь ещё до того, как помогли. Обычно стоит в конце просьбы.',
      'You say thanks before the help has come, usually at the end of a request.',
    ],
    [
      [
        '*z góry dziękuję* za odpowiedź',
        'заранее благодарю за ответ',
        'thank you in advance for your reply',
      ],
      [
        '*z góry dziękuję* i pozdrawiam',
        'заранее спасибо, всего доброго',
        'many thanks in advance and best wishes',
      ],
      [
        '*z góry dziękujemy* za wyrozumiałość',
        'заранее благодарим за понимание',
        'we thank you in advance for your patience',
      ],
      ['*z góry dzięki*!', 'заранее спасибо!', 'thanks in advance!'],
    ],
    [
      [
        'Proszę o informację, czy pokój jest jeszcze wolny. *Z góry dziękuję*.',
        'Сообщите, пожалуйста, свободна ли ещё комната. Заранее спасибо.',
        'Please let me know whether the room is still available. Thank you in advance.',
      ],
      [
        '„*Z góry dziękuję* za ciszę” – napisał pan z dołu do pani z góry.',
        '«Заранее спасибо за тишину», – написал жилец снизу соседке сверху.',
        '“Thank you in advance for the quiet,” wrote the man downstairs to the woman upstairs.',
      ],
      [
        'Szarlotka *z góry dziękuje* za wszystkie opinie, ale prosi tylko o dobre.',
        'Шарлотка заранее благодарит за все отзывы, но просит только хорошие.',
        'Szarlotka thanks you in advance for all your comments, but asks for good ones only.',
      ],
    ],
    [
      [
        '*z góry dziękuję* za zrozumienie',
        'заранее благодарю за понимание',
        'thank you for your understanding',
      ],
      ['*z góry przepraszam*', 'заранее прошу прощения', 'I apologise in advance'],
    ],
    [
      'Z góry – и «сверху», и «заранее». Так же платят вперёд: czynsz płacimy z góry.',
      'Z góry means both “from above” and “in advance”. Rent is paid that way too: czynsz płacimy z góry.',
    ]
  ),
  'uprzejmie informuję, że': page(
    [
      'Grzeczny początek oficjalnego pisma: zaraz podasz ważną wiadomość.',
      'Вежливое начало официального письма: сейчас будет важное сообщение.',
      'A polite opening in an official letter: some news is about to follow.',
    ],
    [
      [
        '*uprzejmie informuję, że* dokumenty są gotowe',
        'сообщаю вам, что документы готовы',
        'I would like to inform you that the documents are ready',
      ],
      [
        '*uprzejmie informujemy, że* jutro sklep będzie zamknięty',
        'сообщаем вам, что завтра магазин будет закрыт',
        'please be informed that the shop will be closed tomorrow',
      ],
      [
        '*uprzejmie informuję* o zmianie adresu',
        'уведомляю вас о смене адреса',
        'I am writing to inform you of a change of address',
      ],
      [
        '*uprzejmie informuję, że* termin minął',
        'сообщаю вам, что срок истёк',
        'I would like to inform you that the deadline has passed',
      ],
    ],
    [
      [
        '*Uprzejmie informuję, że* z dniem 1 marca rezygnuję z najmu mieszkania.',
        'Довожу до вашего сведения, что с 1 марта я отказываюсь от аренды квартиры.',
        'I would like to inform you that I am giving up the tenancy as of 1 March.',
      ],
      [
        '*Uprzejmie informuję, że* nie mogę przyjść w czwartek, i proszę o inny termin.',
        'Сообщаю вам, что не могу прийти в четверг, и прошу назначить другое время.',
        'I would like to inform you that I cannot come on Thursday, and I would like to ask for another date.',
      ],
      [
        'Mama pisze jak urząd: „*Uprzejmie informuję, że* obiad stygnie”.',
        'Мама пишет, как из министерства: «Довожу до вашего сведения, что обед остывает».',
        'Mum writes like a government office: “I would like to inform you that lunch is getting cold.”',
      ],
    ],
    [
      [
        '*uprzejmie informuję* Pana',
        'сообщаю вам (мужчине)',
        'I would like to inform you (to a man)',
      ],
      [
        '*uprzejmie informujemy* klientów',
        'сообщаем клиентам',
        'we would like to inform our customers',
      ],
    ],
    [
      'Кого, а не кому: informuję Pana, informujemy Państwa. Русское «сообщаю вам» сюда не переносится.',
      'The person is in the accusative: informuję Pana, informujemy Państwa. The topic takes o with the locative: informuję o zmianie.',
    ]
  ),
  'w załączniku': page(
    [
      'Nie w samym mailu, tylko w pliku, który jest do niego dodany.',
      'Не в самом письме, а в приложенном к нему файле.',
      'Not in the email itself but in the file that comes with it.',
    ],
    [
      ['*w załączniku* przesyłam CV', 'во вложении отправляю резюме', 'please find my CV attached'],
      ['faktura jest *w załączniku*', 'счёт во вложении', 'the invoice is attached'],
      ['*w załączniku* nic nie ma', 'во вложении ничего нет', 'there’s nothing attached'],
      [
        'lista *w załączniku* numer dwa',
        'список в приложении номер два',
        'the list is in appendix two',
      ],
      [
        'zdjęcia są *w załącznikach*',
        'фотографии во вложениях',
        'the photos are in the attachments',
      ],
    ],
    [
      [
        '*W załączniku* przesyłam wniosek i potwierdzenie opłaty.',
        'Во вложении отправляю заявление и подтверждение оплаты.',
        'Please find attached my application and proof of payment.',
      ],
      [
        '„Plik jest *w załączniku*” – pisze profesor. Plik przychodzi dopiero w trzecim mailu.',
        '«Файл во вложении», – пишет профессор. Файл приходит только в третьем письме.',
        '“The file is attached,” writes the professor. The file only arrives with the third email.',
      ],
      [
        'Umowa jest *w załączniku*, a najciekawsze rzeczy są na dole, małymi literami.',
        'Договор во вложении, а самое интересное внизу, мелким шрифтом.',
        'The contract is attached, and the most interesting things are at the bottom, in small print.',
      ],
    ],
    [
      ['przesłać *w załączniku*', 'отправить во вложении', 'to send as an attachment'],
      ['szczegóły *w załączniku*', 'подробности во вложении', 'details attached'],
    ],
    [
      'Приложение к письму – załącznik, а приложение в телефоне – aplikacja.',
      'In formal letters you’ll also see w załączeniu, which means the same.',
    ]
  ),
  'w razie potrzeby': page(
    [
      'Nie zawsze, tylko wtedy, gdy naprawdę trzeba.',
      'Не всегда, а лишь тогда, когда это действительно нужно.',
      'Not always, only when it’s really needed.',
    ],
    [
      ['*w razie potrzeby* zadzwoń', 'если понадобится, звони', 'ring me if you need to'],
      ['*w razie potrzeby* pomożemy', 'если надо, поможем', 'we’ll help if need be'],
      [
        'otwierać tylko *w razie potrzeby*',
        'открывать только при необходимости',
        'open only if necessary',
      ],
      [
        '*w razie* deszczu mecz będzie w hali',
        'в случае дождя матч пройдёт в зале',
        'if it rains, the match will be held indoors',
      ],
      ['*w razie czego* jestem w domu', 'если что, я дома', 'if anything comes up, I’m at home'],
    ],
    [
      [
        '*W razie potrzeby* proszę dzwonić pod numer podany na drzwiach.',
        'При необходимости звоните по номеру, указанному на двери.',
        'If necessary, please ring the number given on the door.',
      ],
      [
        'Nasz stół jest *w razie potrzeby* biurkiem, warsztatem i boiskiem.',
        'Наш стол при необходимости превращается в парту, мастерскую и футбольное поле.',
        'If need be, our table is a desk, a workshop and a football pitch.',
      ],
      [
        'Karolina umie *w razie potrzeby* mówić przez godzinę o niczym.',
        'Каролина при необходимости может целый час говорить ни о чём.',
        'If need be, Karolina can talk about nothing for an hour.',
      ],
    ],
    [
      ['tylko *w razie potrzeby*', 'только при необходимости', 'only if necessary'],
      ['*w razie* pożaru', 'в случае пожара', 'in case of fire'],
    ],
    [
      '«При необходимости» – не przy, а w razie с родительным: w razie potrzeby, w razie awarii.',
      'W razie means “in the event of” and takes the genitive: w razie potrzeby, w razie awarii.',
    ]
  ),
  'zgodnie z': page(
    [
      'Robisz dokładnie tak, jak mówi plan, umowa albo prawo.',
      'Делаешь всё в точности так, как велит план, договор или закон.',
      'You do exactly what the plan, the contract or the law says.',
    ],
    [
      ['*zgodnie z* planem', 'по плану', 'according to plan'],
      ['*zgodnie z* umową', 'согласно договору', 'in accordance with the contract'],
      ['*zgodnie z* przepisami', 'в соответствии с правилами', 'in line with the regulations'],
      ['*zgodnie z* tym, co ustaliliśmy', 'как мы и договорились', 'as we agreed'],
    ],
    [
      [
        '*Zgodnie z* regulaminem cisza nocna trwa od dwudziestej drugiej do szóstej.',
        'По правилам дома тишину соблюдают с десяти вечера до шести утра.',
        'According to the house rules, quiet hours are from ten at night to six in the morning.',
      ],
      [
        'Teodor odpoczywa *zgodnie z* planem: od szesnastej do szesnastej dwadzieścia.',
        'Теодор отдыхает по плану: с шестнадцати до шестнадцати двадцати.',
        'Teodor relaxes according to plan: from four o’clock until twenty past.',
      ],
      [
        'Zrobiłam ciasto *zgodnie z* przepisem, tylko zamiast mąki i jajek dałam jogurt.',
        'Я испекла пирог строго по рецепту, только вместо муки и яиц взяла йогурт.',
        'I made the cake exactly according to the recipe, except that instead of flour and eggs I used yoghurt.',
      ],
    ],
    [
      ['*zgodnie z* prawem', 'в соответствии с законом', 'in accordance with the law'],
      ['*zgodnie z* obietnicą', 'как и было обещано', 'as promised'],
    ],
    [
      '«Согласно плану» требует дательного, а здесь z и творительный: zgodnie z planem. С według – родительный: według planu.',
      'Zgodnie z takes the instrumental: zgodnie z planem. Według takes the genitive: według planu.',
    ]
  ),
};
