import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  bez: page(
    [
      'Kogoś albo czegoś nie ma lub nie bierzesz tego ze sobą.',
      'Когда кого-то или чего-то нет. Дальше всегда родительный падеж: bez cukru.',
      'When somebody or something is not there. The genitive always follows: bez cukru.',
    ],
    [
      ['herbata *bez* cukru', 'чай без сахара', 'tea without sugar'],
      ['*bez* ciebie nie idę', 'без тебя не пойду', 'I’m not going without you'],
      ['wyjść *bez* słowa', 'уйти, не сказав ни слова', 'to leave without a word'],
      ['nie *bez* powodu', 'не без причины', 'not without reason'],
      ['*bez* pośpiechu', 'не торопясь', 'in no hurry'],
    ],
    [
      [
        '*Bez* dowodu osobistego nie odbierze pani listu poleconego.',
        'Без удостоверения личности вы не получите заказное письмо.',
        'You can’t collect a registered letter without your ID card.',
      ],
      [
        'Nie umiem gotować *bez* przepisu, a z przepisem też różnie bywa.',
        'Я не умею готовить без рецепта, да и с рецептом бывает по-разному.',
        'I can’t cook without a recipe, and with one it’s hit and miss too.',
      ],
      [
        'Lato *bez* komarów istnieje, ale tylko w folderach biur podróży.',
        'Лето без комаров существует, но только в рекламных буклетах турфирм.',
        'Summers without mosquitoes do exist, but only in travel brochures.',
      ],
    ],
    [
      ['*bez* problemu', 'без проблем', 'no problem'],
      ['*bez* sensu', 'бессмысленно', 'pointless'],
      ['*bez* przerwy', 'без перерыва, постоянно', 'non-stop'],
    ],
    [
      'Перед mnie появляется e: beze mnie. А существительное bez – это сирень.',
      'Before mnie it grows an e: beze mnie. And the noun bez is lilac.',
    ]
  ),
  praca: page(
    [
      'To, co robisz, żeby zarabiać, i miejsce, do którego po to chodzisz.',
      'То, чем зарабатывают, и место, куда для этого ходят.',
      'What you do to earn money, and the place you go to do it.',
    ],
    [
      ['szukać *pracy*', 'искать работу', 'to look for a job'],
      ['idę do *pracy*', 'иду на работу', 'I’m going to work'],
      ['dostałam *pracę* w banku', 'я получила работу в банке', 'I’ve got a job in a bank'],
      ['jestem zmęczony *pracą*', 'я устал от работы', 'I’m worn out from work'],
      ['*praca* od zaraz', 'работа, выход сразу', 'a job, immediate start'],
      ['*prace* domowe z matematyki', 'домашние задания по математике', 'maths homework'],
    ],
    [
      [
        'Po *pracy* odbieram córkę z przedszkola i robimy zakupy.',
        'После работы я забираю дочку из садика, и мы идём за покупками.',
        'After work I pick my daughter up from nursery and we do the shopping.',
      ],
      [
        'Pierwszego dnia w nowej *pracy* opowiedziałem kawał o szefie. Szefowi.',
        'В первый же день на новой работе я рассказал анекдот про начальника. Начальнику.',
        'On my first day in the new job I told a joke about the boss. To the boss.',
      ],
      [
        'Karolina lubi swoją *pracę*, bo w radiu nikt nie widzi, że siedzi w piżamie.',
        'Каролина любит свою работу: на радио никто не видит, что она в пижаме.',
        'Karolina likes her job: on the radio nobody can see she’s in her pyjamas.',
      ],
    ],
    [
      ['*praca* zdalna', 'удалённая работа', 'remote work'],
      ['*praca* na pełny etat', 'работа на полную ставку', 'a full-time job'],
      ['stracić *pracę*', 'потерять работу', 'to lose one’s job'],
    ],
    [
      'На работу – do pracy, на работе – w pracy: idę do pracy, jestem w pracy.',
      'Going there is do pracy, being there is w pracy: idę do pracy, jestem w pracy.',
    ]
  ),
  oko: page(
    [
      'Tym patrzysz na świat. Ludzie mają dwoje oczu.',
      'То, чем мы смотрим. Один глаз – oko, а глаза – oczy.',
      'What you see with. One is oko, two are oczy.',
    ],
    [
      ['zamknij *oczy*', 'закрой глаза', 'close your eyes'],
      ['mrugnąć *okiem*', 'подмигнуть', 'to wink'],
      ['krople do *oczu*', 'глазные капли', 'eye drops'],
      [
        'siedzieć z zamkniętymi *oczami*',
        'сидеть с закрытыми глазами',
        'to sit with one’s eyes closed',
      ],
      ['patrzeć komuś w *oczy*', 'смотреть кому-то в глаза', 'to look somebody in the eye'],
    ],
    [
      [
        'Od patrzenia w ekran bolą mnie *oczy*.',
        'У меня болят глаза от экрана.',
        'My eyes hurt from staring at the screen.',
      ],
      [
        'Zupa była taka ostra, że łzy stanęły mi w *oczach*, a kucharz myślał, że ze wzruszenia.',
        'Суп был такой острый, что у меня выступили слёзы на глазах, а повар решил, что от умиления.',
        'The soup was so spicy that it brought tears to my eyes, and the chef thought I was moved.',
      ],
      [
        'Dzejson ma dobre *oko*: krzywą grzywkę widzi z drugiej strony ulicy.',
        'У Джейсона намётанный глаз: кривую чёлку он видит с другой стороны улицы.',
        'Dzejson has a good eye: he can spot a crooked fringe from across the street.',
      ],
    ],
    [
      ['mieć kogoś na *oku*', 'присматривать за кем-то', 'to keep an eye on somebody'],
      ['w cztery *oczy*', 'с глазу на глаз', 'in private'],
      ['na pierwszy rzut *oka*', 'на первый взгляд', 'at first glance'],
    ],
    [
      'Во множественном числе – oczy, oczu, oczami, а не oka: mam zielone oczy.',
      'The plural is irregular: oko, but oczy, oczu, oczami.',
    ]
  ),
  przed: page(
    [
      'Mówi, co jest wcześniej albo co stoi z przodu.',
      'О времени – раньше чего-то, о месте – спереди от чего-то.',
      'In time: earlier than something. In space: at the front of it.',
    ],
    [
      ['*przed* obiadem', 'до обеда, перед обедом', 'before lunch'],
      [
        '*przed* domem rośnie lipa',
        'перед домом растёт липа',
        'there’s a lime tree in front of the house',
      ],
      ['*przed* chwilą', 'только что', 'a moment ago'],
      ['*przed* nami długa droga', 'впереди у нас долгий путь', 'we have a long way ahead of us'],
      ['wyjdź *przed* dom', 'выйди из дома на улицу', 'step outside the front door'],
    ],
    [
      [
        'Proszę zażyć tabletkę rano, *przed* jedzeniem.',
        'Примите таблетку утром, до еды.',
        'Take the tablet in the morning, before food.',
      ],
      [
        'Taksówka czeka *przed* hotelem, a my ciągle szukamy drugiego buta.',
        'Такси ждёт у отеля, а мы всё ищем второй ботинок.',
        'The taxi is waiting outside the hotel, and we’re still looking for the other shoe.',
      ],
      [
        'W niedzielę nikt tu nie wstaje *przed* dziewiątą, nawet kogut.',
        'По воскресеньям здесь никто не встаёт раньше девяти, даже петух.',
        'Nobody here gets up before nine on Sundays, not even the cockerel.',
      ],
    ],
    [
      ['*przed* południem', 'в первой половине дня', 'in the morning, before noon'],
      ['rok *przed* ślubem', 'за год до свадьбы', 'a year before the wedding'],
      ['*przed* czasem', 'раньше срока', 'ahead of time'],
    ],
    [
      '«За час до фильма» – godzinę przed filmem. А «год назад» – rok temu или przed rokiem.',
      '“An hour before the film” is godzinę przed filmem, but “a year ago” is rok temu or przed rokiem.',
    ]
  ),
  nigdy: page(
    [
      'Ani razu, w żadnym momencie.',
      'Ни разу, ни в какой момент. Глагол, как и в русском, остаётся с отрицанием: nigdy nie wiem.',
      'Not once, at no time. The verb keeps its nie: nigdy nie wiem.',
    ],
    [
      ['*nigdy* nie wiadomo', 'никогда не знаешь наперёд', 'you never know'],
      ['*nigdy* tam nie byłem', 'я никогда там не был', 'I’ve never been there'],
      ['jak *nigdy*', 'как никогда', 'like never before'],
      ['*nigdy* więcej!', 'больше никогда!', 'never again!'],
      ['*nigdy* nie jest za późno', 'никогда не поздно', 'it’s never too late'],
    ],
    [
      [
        '*Nigdy* nie jadłam lepszych pierogów, tylko nie mów o tym mojej babci.',
        'Я никогда не ела вареников вкуснее, только не говори об этом моей бабушке.',
        'I’ve never eaten better pierogi, but don’t tell my grandmother.',
      ],
      [
        '*Nigdy* nie podawaj kodu BLIK obcej osobie przez telefon.',
        'Никогда не диктуй код BLIK незнакомым людям по телефону.',
        'Never give a BLIK code to a stranger over the phone.',
      ],
      [
        'Pan Rudek *nigdy* się nie spóźnia, bo nigdzie się nie wybiera.',
        'Рудек никогда не опаздывает, потому что никуда не собирается.',
        'Rudek is never late, because he never goes anywhere.',
      ],
    ],
    [
      ['*nigdy* w życiu', 'никогда в жизни, ни за что', 'never in my life, no way'],
      ['prawie *nigdy*', 'почти никогда', 'hardly ever'],
      ['*nigdy* przedtem', 'никогда раньше', 'never before'],
    ],
    [
      'Не путай соседей: nigdy – «никогда», а nigdzie – «нигде» или «никуда».',
      'Don’t mix up the neighbours: nigdy is “never”, nigdzie is “nowhere”.',
    ]
  ),
  tutaj: page(
    [
      'W tym miejscu, przy mnie.',
      'Там, где сейчас говорящий. То же, что tu, только чуть длиннее и заметнее.',
      'Where the speaker is. The same as tu, just a bit longer and more emphatic.',
    ],
    [
      ['chodź *tutaj*', 'иди сюда', 'come here'],
      ['mieszkam *tutaj* od maja', 'я живу здесь с мая', 'I’ve lived here since May'],
      ['*tutaj* nie wolno parkować', 'здесь нельзя парковаться', 'you can’t park here'],
      ['kto *tutaj* rządzi?', 'кто здесь главный?', 'who’s in charge here?'],
    ],
    [
      [
        'Przepraszam, czy *tutaj* zatrzymuje się autobus na lotnisko?',
        'Извините, автобус в аэропорт останавливается здесь?',
        'Excuse me, does the airport bus stop here?',
      ],
      [
        'Mapa mówi, że *tutaj* jest restauracja. Krowa mówi co innego.',
        'Карта говорит, что здесь ресторан. Корова утверждает другое.',
        'The map says there’s a restaurant here. The cow says otherwise.',
      ],
      [
        'Postaw te kartony *tutaj*, przy drzwiach, później je rozpakuję.',
        'Поставь коробки сюда, к двери, я их потом разберу.',
        'Put these boxes here, by the door, and I’ll unpack them later.',
      ],
    ],
    [
      ['gdzieś *tutaj*', 'где-то здесь', 'somewhere around here'],
      ['właśnie *tutaj*', 'именно здесь', 'right here'],
    ],
    [
      '«Здесь» и «сюда» – одно и то же слово: siedzę tutaj, chodź tutaj.',
      'It works both for being here and for coming here: siedzę tutaj, chodź tutaj.',
    ]
  ),
  właśnie: page(
    [
      'W tej chwili, przed chwilą albo: dokładnie to.',
      '«Как раз сейчас», «только что» или «именно»: смысл подскажет фраза.',
      '“Right now”, “a moment ago” or “exactly that”: the sentence tells you which.',
    ],
    [
      ['*właśnie* wychodzę', 'я как раз выхожу', 'I’m just leaving'],
      ['on *właśnie* wyszedł', 'он только что вышел', 'he’s just left'],
      ['*właśnie* ciebie szukam', 'тебя-то я и ищу', 'you’re just the person I’m looking for'],
      ['no *właśnie*!', 'вот именно!', 'exactly!'],
    ],
    [
      [
        'Pociąg do Gdańska *właśnie* odjechał, następny jest za dwie godziny.',
        'Поезд в Гданьск только что ушёл, следующий через два часа.',
        'The Gdańsk train has just left, the next one is in two hours.',
      ],
      [
        '„O czym *właśnie* mówiłem?” – pyta profesor na początku wykładu.',
        '«О чём я только что говорил?» – спрашивает профессор в начале лекции.',
        '“What was I just saying?” asks the professor at the start of his lecture.',
      ],
      [
        '*Właśnie* takiej lampy szukałam, tylko trzy razy tańszej.',
        'Именно такую лампу я и искала, только в три раза дешевле.',
        'This is exactly the lamp I was looking for, only at a third of the price.',
      ],
    ],
    [
      ['*właśnie* teraz', 'именно сейчас', 'right now, of all times'],
      ['*właśnie* tak', 'именно так', 'just like that, exactly'],
    ],
    [
      'Не путай с właściwie: właśnie – «именно, как раз», właściwie – «вообще-то, в сущности».',
      'Don’t mix it up with właściwie: właśnie is “exactly” or “just now”, właściwie is “actually”.',
    ]
  ),
  zawsze: page(
    [
      'Za każdym razem albo przez cały czas.',
      'Каждый раз или всё время, без исключений.',
      'Every time or all the time, no exceptions.',
    ],
    [
      ['jak *zawsze*', 'как всегда', 'as always'],
      ['na *zawsze*', 'навсегда', 'for ever'],
      ['*zawsze* możesz zadzwonić', 'ты всегда можешь позвонить', 'you can always call'],
      ['prawie *zawsze* ma rację', 'он почти всегда прав', 'he’s nearly always right'],
      ['raz na *zawsze*', 'раз и навсегда', 'once and for all'],
    ],
    [
      [
        'W poniedziałki to muzeum jest *zawsze* zamknięte.',
        'По понедельникам этот музей всегда закрыт.',
        'This museum is always closed on Mondays.',
      ],
      [
        'Nie *zawsze* rozumiem zapowiedzi na dworcu. Polacy, jak się okazuje, też nie.',
        'Я не всегда понимаю объявления на вокзале. Поляки, как выясняется, тоже.',
        'I don’t always understand the announcements at the station. As it turns out, neither do the Poles.',
      ],
      [
        'Chleb *zawsze* spada masłem w dół, i to na świeżo umytą podłogę.',
        'Бутерброд всегда падает маслом вниз, причём на только что вымытый пол.',
        'Bread always lands butter side down, and on a freshly washed floor too.',
      ],
    ],
    [
      ['*zawsze* i wszędzie', 'всегда и везде', 'always and everywhere'],
      ['od *zawsze*', 'с незапамятных времён, всю жизнь', 'for as long as anyone can remember'],
    ]
  ),
  pani: page(
    [
      'Grzecznie o kobiecie i do kobiety, której nie znasz dobrze.',
      'Вежливо о женщине и к женщине. Глагол при этом в третьем лице: czy pani wie?',
      'The polite word for a woman and to a woman. The verb is in the third person: czy pani wie?',
    ],
    [
      ['proszę *pani*!', 'так окликают женщину: «простите!»', 'excuse me! (to a woman)'],
      ['co *pani* poleca?', 'что вы посоветуете?', 'what would you recommend?'],
      ['czekam na *panią*', 'я вас жду', 'I’m waiting for you'],
      ['drogie *panie*!', 'дорогие дамы!', 'dear ladies!'],
      ['buty dla *pań*', 'женская обувь', 'ladies’ shoes'],
    ],
    [
      [
        'Czy pomóc *pani* z tą walizką?',
        'Помочь вам с чемоданом?',
        'Can I help you with that suitcase?',
      ],
      [
        'Rozmawiałem z *panią* z sekretariatu: dyplom będzie w piątek, tylko nie wiadomo, w który.',
        'Я говорил с женщиной из секретариата: диплом будет в пятницу, неизвестно только, в какую.',
        'I spoke to the lady in the office: the diploma will be ready on a Friday, she just couldn’t say which one.',
      ],
      [
        '*Pani* z biblioteki oddała profesorowi okulary. Służyły mu za zakładkę.',
        'Библиотекарша вернула профессору очки. Они служили ему закладкой.',
        'The lady from the library gave the professor his glasses back. He had been using them as a bookmark.',
      ],
    ],
    [
      ['*pani* domu', 'хозяйка дома', 'the lady of the house'],
      ['*pani* doktor', 'доктор (о женщине)', 'doctor (a woman)'],
      ['*panie* i panowie', 'дамы и господа', 'ladies and gentlemen'],
    ],
    [
      'Винительный – panią: widzę panią. И «вы спите?» одной женщине – czy pani śpi?, а не czy śpicie?',
      'The accusative is panią: widzę panią. And the verb is in the third person: czy pani śpi?, not czy pani śpisz?',
    ]
  ),
  jako: page(
    [
      'Mówi, w jakiej roli ktoś coś robi albo do czego coś służy.',
      'Показывает роль или назначение: кем человек работает, чем служит вещь.',
      'It shows a role or a purpose: what somebody works as, what a thing is used for.',
    ],
    [
      ['pracuję *jako* kierowca', 'я работаю водителем', 'I work as a driver'],
      [
        '*jako* dziecko nie lubiłem zupy',
        'в детстве я не любил суп',
        'as a child I didn’t like soup',
      ],
      [
        'skończył test *jako* pierwszy',
        'он закончил тест первым',
        'he was the first to finish the test',
      ],
      ['używam słoika *jako* wazonu', 'я использую банку вместо вазы', 'I use a jar as a vase'],
      [
        '*jako* twój lekarz radzę ci odpocząć',
        'как твой врач советую отдохнуть',
        'as your doctor, I advise you to rest',
      ],
    ],
    [
      [
        '*Jako* studenci płacimy za pociąg mniej więcej połowę ceny.',
        'Мы студенты, поэтому платим за поезд примерно половину цены.',
        'As students we pay about half the price on trains.',
      ],
      [
        'Teodor wpisał drzemkę do kalendarza *jako* spotkanie z samym sobą.',
        'Теодор записал дневной сон в календарь как встречу с самим собой.',
        'Teodor put his nap in the calendar as a meeting with himself.',
      ],
      [
        'Ten stary kufer służy nam *jako* stolik do kawy.',
        'Этот старый сундук служит нам журнальным столиком.',
        'This old trunk serves as our coffee table.',
      ],
    ],
    [
      [
        'traktować coś *jako* żart',
        'воспринимать что-то как шутку',
        'to treat something as a joke',
      ],
      ['*jako* jedyny', 'единственный из всех', 'the only one who'],
      ['*jako* przykład', 'в качестве примера', 'as an example'],
    ],
    [
      'Jako – настоящая роль: pracuję jako kelner, я официант. А jak только сравнивает: pracuję jak kelner, словно официант.',
      'Jako is a real role: pracuję jako kelner, I am a waiter. Jak only compares: pracuję jak kelner, like a waiter.',
    ]
  ),
  pod: page(
    [
      'Niżej niż coś albo blisko miasta.',
      'Ниже чего-то или рядом с городом. Где? – творительный, куда? – винительный.',
      'Lower than something, or close to a town. Where it is: instrumental; where it goes: accusative.',
    ],
    [
      ['*pod* stołem', 'под столом', 'under the table'],
      ['włóż to *pod* łóżko', 'засунь это под кровать', 'put it under the bed'],
      ['mieszkam *pod* Krakowem', 'я живу под Краковом', 'I live just outside Kraków'],
      ['spotkajmy się *pod* kinem', 'встретимся у кинотеатра', 'let’s meet outside the cinema'],
      ['*pod* numerem siódmym', 'в квартире (в доме) номер семь', 'at number seven'],
    ],
    [
      [
        'Proszę się podpisać tutaj, *pod* datą.',
        'Распишитесь здесь, под датой.',
        'Please sign here, under the date.',
      ],
      [
        'Śpię *pod* dwiema kołdrami, bo mąż oszczędza na ogrzewaniu.',
        'Я сплю под двумя одеялами, потому что муж экономит на отоплении.',
        'I sleep under two duvets, because my husband is saving on the heating.',
      ],
      [
        'Kupili domek *pod* Warszawą, z którego do Warszawy jedzie się dwie godziny.',
        'Они купили домик под Варшавой, от которого до Варшавы два часа езды.',
        'They bought a cottage just outside Warsaw. From there it takes two hours to get to Warsaw.',
      ],
    ],
    [
      ['*pod* koniec miesiąca', 'в конце месяца', 'towards the end of the month'],
      ['*pod* prysznicem', 'в душе (под душем)', 'in the shower'],
      ['*pod* wrażeniem', 'под впечатлением', 'impressed'],
    ],
    [
      'Встретиться pod kinem – это у входа в кино, а не под ним.',
      'Meeting pod kinem means outside the cinema, not underneath it. And “in the shower” is pod prysznicem.',
    ]
  ),
  rozumieć: page(
    [
      'Wiedzieć, co ktoś ma na myśli albo jak coś działa.',
      'Знать, что человек имеет в виду или как что-то устроено.',
      'To know what somebody means or how something works.',
    ],
    [
      ['nie *rozumiem* pytania', 'я не понимаю вопроса', 'I don’t understand the question'],
      ['*rozumiesz* po polsku?', 'ты понимаешь по-польски?', 'do you understand Polish?'],
      ['źle się *zrozumieliśmy*', 'мы друг друга не так поняли', 'we misunderstood each other'],
      ['*zrozum*, nie mam czasu', 'пойми, у меня нет времени', 'please understand, I have no time'],
      ['zaczynam *rozumieć*', 'я начинаю понимать', 'I’m beginning to understand'],
    ],
    [
      [
        'Przepraszam, nie *zrozumiałem*, czy mógłby pan powtórzyć?',
        'Извините, я не понял, не могли бы вы повторить?',
        'Sorry, I didn’t understand, could you say that again?',
      ],
      [
        'Instrukcję po japońsku *zrozumiałam* lepiej niż tę po polsku, bo miała obrazki.',
        'Инструкцию на японском я поняла лучше, чем на польском: в ней были картинки.',
        'I understood the Japanese instructions better than the Polish ones, because they had pictures.',
      ],
      [
        'Dziadek nie *rozumie*, po co kupować wodę, skoro jest w kranie.',
        'Дедушка не понимает, зачем покупать воду, если она есть в кране.',
        'Grandad doesn’t understand why people buy water when there’s water in the tap.',
      ],
    ],
    [
      [
        '*rozumieć* się bez słów',
        'понимать друг друга без слов',
        'to understand each other without words',
      ],
      ['*zrozumieć* żart', 'понять шутку', 'to get a joke'],
    ],
    [
      '«Они понимают» – rozumieją, а не «rozumią»: oni rozumieją, oni umieją.',
      'The “they” form is rozumieją, not rozumią: oni rozumieją, oni umieją.',
    ]
  ),
  wiele: page(
    [
      'Duża liczba ludzi albo rzeczy. Brzmi trochę poważniej niż dużo.',
      'То же, что dużo, но чуть книжнее. А ещё это «многое»: wiele się zmieniło.',
      'The same as dużo, but a little more formal. Also “much”: wiele się zmieniło, much has changed.',
    ],
    [
      ['*wiele* razy', 'много раз', 'many times'],
      ['*wielu* ludzi', 'многие люди', 'many people'],
      ['po *wielu* latach', 'через много лет', 'after many years'],
      ['pracować z *wieloma* osobami', 'работать со многими людьми', 'to work with many people'],
      ['*wiele* się zmieniło', 'многое изменилось', 'a lot has changed'],
    ],
    [
      [
        '*Wielu* pacjentów nie odwołuje wizyt, dlatego kolejka do specjalisty jest taka długa.',
        'Многие пациенты не отменяют запись, поэтому очередь к специалисту такая длинная.',
        'Many patients don’t cancel their appointments, which is why the waiting list for a specialist is so long.',
      ],
      [
        'Karolina rozmawiała w radiu z *wieloma* gwiazdami, ale najlepiej odpowiadała papuga.',
        'Каролина беседовала на радио со многими звёздами, но лучше всех отвечал попугай.',
        'Karolina has interviewed many stars on the radio, but the best answers came from a parrot.',
      ],
      [
        'Po *wielu* próbach otworzyłam ten słoik i przypomniałam sobie, że nie lubię oliwek.',
        'После многих попыток я открыла эту банку и вспомнила, что не люблю оливки.',
        'After many attempts I got the jar open and remembered that I don’t like olives.',
      ],
    ],
    [
      ['od *wielu* lat', 'уже много лет', 'for many years'],
      ['tak *wiele*', 'так много', 'so much, so many'],
      ['zbyt *wiele*', 'слишком много', 'too much, too many'],
    ],
    [
      'О группе, где есть мужчины, – wielu: wielu studentów, но wiele książek. Глагол в единственном: wielu ludzi wie.',
      'With people it’s wielu if there is a man among them: wielu studentów, but wiele książek. The verb is singular: wielu ludzi wie.',
    ]
  ),
  osoba: page(
    [
      'Jeden człowiek, wszystko jedno: kobieta, mężczyzna czy dziecko.',
      'Один человек, неважно, мужчина или женщина. Часто при счёте: pięć osób.',
      'One human being, man or woman. Often used for counting: pięć osób.',
    ],
    [
      ['pokój dla jednej *osoby*', 'номер на одного', 'a room for one'],
      ['trzydzieści złotych za *osobę*', 'тридцать злотых с человека', 'thirty zlotys per person'],
      ['kilka *osób* czeka', 'ждут несколько человек', 'several people are waiting'],
      ['to bardzo miła *osoba*', 'это очень приятный человек', 'a very nice person'],
      ['pomagać starszym *osobom*', 'помогать пожилым людям', 'to help older people'],
    ],
    [
      [
        'Dla ilu *osób* ma być stolik?',
        'Столик на сколько человек?',
        'How many people is the table for?',
      ],
      [
        'Na szkoleniu było sześćdziesiąt *osób* i jedno gniazdko.',
        'На тренинге было шестьдесят человек и одна розетка.',
        'There were sixty people at the training course and one socket.',
      ],
      [
        'Wujek to najbardziej punktualna *osoba* w rodzinie: na pociąg wychodzi dzień wcześniej.',
        'Дядя – самый пунктуальный человек в семье: на поезд он выходит за день.',
        'My uncle is the most punctual person in the family: he leaves for the train a day early.',
      ],
    ],
    [
      ['*osoba* prywatna', 'частное лицо', 'a private individual'],
      ['*osoba* z niepełnosprawnością', 'человек с инвалидностью', 'a person with a disability'],
      ['*osoby* trzecie', 'третьи лица', 'third parties'],
    ],
    [
      'Это обычное слово, без усмешки русского «особа»: miła osoba – приятный человек.',
      'It is always feminine, about a man too: Teodor to bardzo spokojna osoba.',
    ]
  ),
  rzecz: page(
    [
      'Przedmiot, który można mieć, albo sprawa, o której się mówi.',
      'Предмет, который можно взять, или то, о чём идёт речь.',
      'An object you can have, or a matter you talk about.',
    ],
    [
      ['to zupełnie inna *rzecz*', 'это совсем другое дело', 'that’s a completely different thing'],
      ['zabierz swoje *rzeczy*', 'забери свои вещи', 'take your things'],
      ['szafa z zimowymi *rzeczami*', 'шкаф с зимними вещами', 'a wardrobe with winter things'],
      ['nie myśl o takich *rzeczach*', 'не думай о таких вещах', 'don’t think about such things'],
      ['to *rzecz* gustu', 'это дело вкуса', 'it’s a matter of taste'],
    ],
    [
      [
        'Proszę nie zostawiać *rzeczy* bez opieki.',
        'Не оставляйте вещи без присмотра.',
        'Please don’t leave your belongings unattended.',
      ],
      [
        'Są dwie *rzeczy*, których nigdy nie pożyczam: grzebień i ładowarka.',
        'Есть две вещи, которые я никогда не одалживаю: расчёска и зарядка.',
        'There are two things I never lend: my comb and my charger.',
      ],
      [
        'Po przeprowadzce połowa *rzeczy* zginęła, a druga połowa okazała się niepotrzebna.',
        'После переезда половина вещей пропала, а другая половина оказалась ненужной.',
        'After the move half of our things went missing, and the other half turned out to be useless.',
      ],
    ],
    [
      ['*rzeczy* osobiste', 'личные вещи', 'personal belongings'],
      ['*rzecz* w tym, że…', 'дело в том, что…', 'the thing is that…'],
      ['to nie ma nic do *rzeczy*', 'это тут ни при чём', 'that’s beside the point'],
    ],
    [
      '«У меня к тебе дело» – mam do ciebie sprawę, а не rzecz. А rzecz jasna – «разумеется».',
      'Business to discuss is a sprawa: mam do ciebie sprawę. And rzecz jasna means “of course”.',
    ]
  ),
  stać: page(
    [
      'Być na nogach w jednym miejscu, nie iść i nie siedzieć.',
      'Быть на ногах и никуда не идти. О машинах и поездах – не двигаться.',
      'To be on your feet in one place. Cars and trains do it too, when they don’t move.',
    ],
    [
      ['*stoję* w kolejce', 'я стою в очереди', 'I’m standing in a queue'],
      ['gdzie *stoi* samochód?', 'где стоит машина?', 'where is the car parked?'],
      ['*stój* spokojnie', 'стой спокойно', 'stand still'],
      ['*stali* przed kinem', 'они стояли у кинотеатра', 'they were standing outside the cinema'],
      ['zegar *stoi*', 'часы стоят', 'the clock has stopped'],
    ],
    [
      [
        'Mleko *stoi* w drzwiach lodówki, a ser leży na górnej półce.',
        'Молоко стоит в дверце холодильника, а сыр лежит на верхней полке.',
        'The milk is in the fridge door, and the cheese is on the top shelf.',
      ],
      [
        'Od rana *stoję* przy garnkach, a oni pytają, kiedy zamówimy pizzę.',
        'С утра стою у плиты, а они спрашивают, когда мы закажем пиццу.',
        'I’ve been standing at the stove since morning, and they’re asking when we’ll order a pizza.',
      ],
      [
        'Pan Rudek *stał* w kolejce pół godziny, zanim odkrył, że to wycieczka.',
        'Рудек простоял в очереди полчаса, прежде чем обнаружил, что это экскурсия.',
        'Rudek stood in the queue for half an hour before he discovered it was a guided tour.',
      ],
    ],
    [
      ['*stać* w korku', 'стоять в пробке', 'to be stuck in traffic'],
      ['*stać* na czele firmy', 'стоять во главе фирмы', 'to be the head of a company'],
    ],
    [
      'О цене – kosztuje, а не stoi: ile to kosztuje? Формы: stoję, stoisz, stoją, приказ – stój!',
      'The same infinitive hides another verb: stać mnie na to means “I can afford it”. Standing is stoję, stoisz.',
    ]
  ),
  naprawdę: page(
    [
      'Tak jest w rzeczywistości, to nie żart.',
      'Так и есть, без шуток. Ещё усиливает другое слово: naprawdę dobre.',
      'It is true, no joke. It also makes another word stronger: naprawdę dobre, really good.',
    ],
    [
      ['*naprawdę*?', 'правда?', 'really?'],
      ['*naprawdę* nie wiem', 'я правда не знаю', 'I really don’t know'],
      ['to *naprawdę* dobre', 'это действительно вкусно', 'this is really good'],
      ['co *naprawdę* się stało?', 'что на самом деле произошло?', 'what really happened?'],
      ['*naprawdę* mi przykro', 'мне правда жаль', 'I’m really sorry'],
    ],
    [
      [
        'Czy *naprawdę* muszę wypełniać ten formularz jeszcze raz?',
        'Мне правда нужно заполнять этот бланк ещё раз?',
        'Do I really have to fill in this form again?',
      ],
      [
        'Ta restauracja jest *naprawdę* tania, jeśli nic się nie zamówi.',
        'Этот ресторан действительно недорогой, если ничего не заказывать.',
        'This restaurant is really cheap, as long as you don’t order anything.',
      ],
      [
        '*Naprawdę* nie trzeba było, przecież mówiłam: żadnych prezentów.',
        'Правда, не стоило, я же говорила: никаких подарков.',
        'You really shouldn’t have, I did say no presents.',
      ],
    ],
    [
      ['*naprawdę* warto', 'правда стоит', 'it’s really worth it'],
      ['tak *naprawdę*', 'на самом деле, по правде говоря', 'actually, in fact'],
    ],
    [
      '«Правда?» с удивлением – naprawdę? А prawda? в конце фразы – «не так ли?»: ładnie tu, prawda?',
      'Surprise is naprawdę? At the end of a sentence prawda? is “isn’t it?”: ładnie tu, prawda?',
    ]
  ),
  przy: page(
    [
      'Bardzo blisko czegoś albo w czasie, gdy ktoś coś robi.',
      'Совсем рядом с чем-то или во время какого-то дела: przy pracy – за работой.',
      'Right next to something, or while doing something: przy pracy, while working.',
    ],
    [
      ['stolik *przy* oknie', 'столик у окна', 'a table by the window'],
      ['*przy* ulicy Długiej', 'на улице Длугой', 'in Długa Street'],
      [
        'nie mów tego *przy* dzieciach',
        'не говори этого при детях',
        'don’t say that in front of the children',
      ],
      ['pomóż mi *przy* obiedzie', 'помоги мне с обедом', 'help me with the dinner'],
      ['trzymaj dokumenty *przy* sobie', 'держи документы при себе', 'keep your documents on you'],
    ],
    [
      [
        'Apteka jest *przy* rynku, obok poczty.',
        'Аптека у рыночной площади, рядом с почтой.',
        'The chemist’s is by the market square, next to the post office.',
      ],
      [
        '*Przy* kasie zawsze leży to, czego nie ma na liście zakupów.',
        'У кассы всегда лежит то, чего нет в списке покупок.',
        'By the till there’s always exactly what isn’t on your shopping list.',
      ],
      [
        'Bociana tak pięknie śpiewa *przy* zmywaniu, że nikt nie proponuje jej pomocy.',
        'Бочана так красиво поёт, когда моет посуду, что никто не предлагает ей помощь.',
        'Bociana sings so beautifully while washing up that nobody offers to help.',
      ],
    ],
    [
      ['*przy* kawie', 'за чашкой кофе', 'over coffee'],
      ['praca *przy* komputerze', 'работа за компьютером', 'computer work'],
    ],
    [
      '«За столом», «за компьютером» – przy stole, przy komputerze: предлог przy и предложный падеж.',
      'An address takes przy: mieszkam przy ulicy Długiej. And you sit przy stole, at the table, not na stole.',
    ]
  ),
  prawda: page(
    [
      'To, co się wydarzyło albo co jest naprawdę.',
      'То, что есть на самом деле, а не выдумка.',
      'What really is or really happened, not something made up.',
    ],
    [
      ['to *prawda*', 'это правда', 'it’s true'],
      ['powiedzieć *prawdę*', 'сказать правду', 'to tell the truth'],
      [
        'w tym nie ma ani słowa *prawdy*',
        'в этом нет ни слова правды',
        'there isn’t a word of truth in it',
      ],
      ['odpowiedzieć zgodnie z *prawdą*', 'ответить честно', 'to answer truthfully'],
      ['ładnie tu, *prawda*?', 'здесь красиво, правда?', 'it’s nice here, isn’t it?'],
    ],
    [
      [
        'Czy to *prawda*, że w sierpniu ten urząd jest nieczynny?',
        'Это правда, что в августе это учреждение закрыто?',
        'Is it true that this office is closed in August?',
      ],
      [
        'Dzieci zawsze mówią *prawdę*, najchętniej głośno i w tramwaju.',
        'Дети всегда говорят правду, охотнее всего громко и в трамвае.',
        'Children always tell the truth, preferably loudly and on the tram.',
      ],
      [
        'W jego opowieści o rybie *prawdą* jest tylko to, że było jezioro.',
        'В его рассказе про рыбу правда только то, что озеро действительно было.',
        'The only true part of his fishing story is that there was a lake.',
      ],
    ],
    [
      ['szczera *prawda*', 'чистая правда', 'the honest truth'],
      ['*prawdę* mówiąc', 'по правде говоря', 'to tell the truth'],
      ['spojrzeć *prawdzie* w oczy', 'посмотреть правде в глаза', 'to face the truth'],
    ],
    [
      '«Он прав» – on ma rację, а не on ma prawdę.',
      '“You’re right” is masz rację, not masz prawdę.',
    ]
  ),
  nikt: page(
    [
      'Ani jedna osoba.',
      'Ни один человек. Глагол, как и в русском, с отрицанием: nikt nie wie.',
      'Not a single person. The verb keeps its nie: nikt nie wie.',
    ],
    [
      ['*nikt* nie wie', 'никто не знает', 'nobody knows'],
      ['nie ma tu *nikogo*', 'здесь никого нет', 'there’s nobody here'],
      ['nie mów *nikomu*', 'никому не говори', 'don’t tell anybody'],
      ['z *nikim* nie rozmawiałem', 'я ни с кем не разговаривал', 'I didn’t talk to anybody'],
      ['*nikt* inny', 'никто другой', 'nobody else'],
    ],
    [
      [
        '*Nikt* nie odbiera, spróbuję zadzwonić po przerwie.',
        'Никто не берёт трубку, попробую позвонить после перерыва.',
        'Nobody is answering, I’ll try calling after the break.',
      ],
      [
        'O niespodziance nie mówiliśmy *nikomu*, tylko mamie, czyli wszystkim.',
        'О сюрпризе мы не говорили никому, только маме, то есть всем.',
        'We told nobody about the surprise, only Mum, so everybody.',
      ],
      [
        'Nie chcę *nikogo* martwić, ale ten most jest tylko na mapie.',
        'Не хочу никого пугать, но этот мост есть только на карте.',
        'I don’t want to worry anybody, but that bridge is only on the map.',
      ],
    ],
    [
      ['*nikt* z nas', 'никто из нас', 'none of us'],
      ['prawie *nikt*', 'почти никто', 'hardly anybody'],
    ],
    [
      'Предлог не разрывает слово: z nikim, do nikogo, o nikim. По-русски иначе: «ни с кем».',
      'Polish needs two negatives: nikt nie wie, word for word “nobody doesn’t know”.',
    ]
  ),
  koniec: page(
    [
      'Miejsce albo chwila, po której nie ma już nic więcej.',
      'Место или момент, после которого больше ничего нет.',
      'The place or the moment after which there is nothing more.',
    ],
    [
      ['*koniec* filmu', 'конец фильма', 'the end of the film'],
      ['do *końca* roku', 'до конца года', 'until the end of the year'],
      ['na *końcu* korytarza', 'в конце коридора', 'at the end of the corridor'],
      ['przed *końcem* miesiąca', 'до конца месяца', 'before the end of the month'],
      ['to jeszcze nie *koniec*', 'это ещё не конец', 'it’s not over yet'],
    ],
    [
      [
        'Proszę jechać do *końca* ulicy i skręcić w lewo.',
        'Поезжайте до конца улицы и поверните налево.',
        'Drive to the end of the street and turn left.',
      ],
      [
        'Pod *koniec* zebrania wszyscy się zgadzali, bo pachniało już obiadem.',
        'К концу собрания все со всем соглашались, потому что уже пахло обедом.',
        'Towards the end of the meeting everybody agreed, because you could already smell lunch.',
      ],
      [
        'To nie *koniec* remontu, fachowiec poszedł tylko po drugą kawę.',
        'Это не конец ремонта, мастер просто пошёл за вторым кофе.',
        'The renovation isn’t over, the workman has just gone for his second coffee.',
      ],
    ],
    [
      ['bez *końca*', 'без конца', 'endlessly'],
      ['*koniec* świata', 'конец света; глушь', 'the end of the world; the middle of nowhere'],
      ['na sam *koniec*', 'под самый конец, напоследок', 'at the very end'],
    ],
    [
      'Беглое ie: koniec, но końca, końcem. И w końcu – «наконец», а na końcu – «в конце чего-то»: na końcu ulicy.',
      'Three small words: na końcu ulicy is a place, pod koniec roku is a time, and w końcu means “at last”.',
    ]
  ),
  świat: page(
    [
      'Ziemia i wszyscy ludzie, którzy na niej żyją.',
      'Земля и все, кто на ней живёт. А ещё целая сфера: świat muzyki.',
      'The Earth and everybody on it. Also a field of life: świat muzyki, the world of music.',
    ],
    [
      ['cały *świat*', 'весь мир', 'the whole world'],
      ['mapa *świata*', 'карта мира', 'a map of the world'],
      ['podróżować po *świecie*', 'путешествовать по миру', 'to travel round the world'],
      ['interesować się *światem*', 'интересоваться миром', 'to be interested in the world'],
    ],
    [
      [
        'To najgłębszy basen na *świecie*, przynajmniej tak było napisane na bilecie.',
        'Это самый глубокий бассейн в мире, по крайней мере, так было написано на билете.',
        'It’s the deepest swimming pool in the world, at least that’s what it said on the ticket.',
      ],
      [
        'Profesor żyje we własnym *świecie* i czasem gubi klucz do naszego.',
        'Профессор живёт в собственном мире и порой теряет ключ от нашего.',
        'The professor lives in a world of his own and sometimes loses the key to ours.',
      ],
      [
        'Kucharze z całego *świata* przyjechali, żeby spróbować naszych pierogów.',
        'Повара со всего мира приехали попробовать наши вареники.',
        'Chefs from all over the world came to try our pierogi.',
      ],
    ],
    [
      ['rekord *świata*', 'мировой рекорд', 'a world record'],
      ['*świat* zwierząt', 'мир животных', 'the animal world'],
      ['przyjść na *świat*', 'появиться на свет', 'to come into the world'],
    ],
    [
      '«В мире» – na świecie: najlepszy na świecie. А «свет» от лампы – światło.',
      '“In the world” is na świecie: najlepszy na świecie. And light from a lamp is światło.',
    ]
  ),
  dziękować: page(
    [
      'Mówić komuś miłe słowo za pomoc albo prezent.',
      'Говорить спасибо. Кому? – дательный: dziękuję panu. За что? – za и винительный.',
      'To say thank you. The person goes in the dative, the reason after za: dziękuję ci za pomoc.',
    ],
    [
      ['*dziękuję* za wszystko', 'спасибо за всё', 'thank you for everything'],
      ['*dziękujemy* za uwagę', 'благодарим за внимание', 'thank you for your attention'],
      ['*podziękuj* babci', 'скажи бабушке спасибо', 'say thank you to your grandmother'],
      ['zapomniałem *podziękować*', 'я забыл поблагодарить', 'I forgot to say thank you'],
      [
        '*podziękowała* mi uśmiechem',
        'она поблагодарила меня улыбкой',
        'she thanked me with a smile',
      ],
    ],
    [
      [
        '*Dziękuję*, nie potrzebuję torby, mam swoją.',
        'Спасибо, пакет не нужен, у меня свой.',
        'No bag for me, thank you, I’ve got my own.',
      ],
      [
        'Dzejson *podziękował* za komplement. Klientka mówiła o nowym lustrze.',
        'Джейсон поблагодарил за комплимент. Клиентка говорила о новом зеркале.',
        'Dzejson said thank you for the compliment. The customer had been talking about the new mirror.',
      ],
      [
        'Chciałbym *podziękować* panu doktorowi i wszystkim pielęgniarkom.',
        'Я хотел бы поблагодарить доктора и всех медсестёр.',
        'I’d like to thank the doctor and all the nurses.',
      ],
    ],
    [
      [
        '*dziękować* komuś za prezent',
        'благодарить кого-то за подарок',
        'to thank somebody for a present',
      ],
      ['*dziękuję* bardzo', 'большое спасибо', 'thank you very much'],
      ['z góry *dziękuję*', 'заранее спасибо', 'thanks in advance'],
    ],
    [
      'Кому? – дательный: dziękuję ci, dziękuję panu, а не «dziękuję cię» или «dziękuję pana».',
      'The person is in the dative: dziękuję ci, not dziękuję cię. And a bare dziękuję in reply to an offer usually means “no, thanks”.',
    ]
  ),
  dzięki: page(
    [
      'Tak mówi się do kolegi zamiast dziękuję. Albo: ktoś lub coś pomogło.',
      'По-приятельски «спасибо». А с дательным – «благодаря»: dzięki tobie.',
      'A friendly “thank you”. With the dative it means “thanks to”: dzięki tobie.',
    ],
    [
      ['*dzięki* za kawę', 'спасибо за кофе', 'thanks for the coffee'],
      ['*dzięki* tobie zdążyłem', 'благодаря тебе я успел', 'thanks to you I made it'],
      ['wielkie *dzięki*!', 'огромное спасибо!', 'thanks a lot!'],
      ['nie, *dzięki*', 'нет, спасибо', 'no, thanks'],
      ['*dzięki* szczepieniu', 'благодаря прививке', 'thanks to the vaccine'],
    ],
    [
      [
        '*Dzięki* karcie mieszkańca płacę za basen połowę ceny.',
        'Благодаря карте жителя я плачу за бассейн полцены.',
        'With my resident’s card I pay half price at the swimming pool.',
      ],
      [
        '*Dzięki* mapie Teodora zgubiliśmy się tylko raz, kiedy porwał ją wiatr.',
        'Благодаря карте Теодора мы заблудились только один раз: когда её унёс ветер.',
        'Thanks to Teodor’s map we got lost only once, when the wind took it.',
      ],
      [
        '*Dzięki* za podwózkę! Następnym razem ja prowadzę, a ty śpiewasz.',
        'Спасибо, что подбросили! В следующий раз я за рулём, а ты поёшь.',
        'Thanks for the lift! Next time I’ll drive and you can sing.',
      ],
    ],
    [
      ['*dzięki* temu', 'благодаря этому', 'thanks to this'],
      ['*dzięki* pomocy przyjaciół', 'благодаря помощи друзей', 'with the help of friends'],
    ],
    [
      'Dzięki – только для своих, врачу говорят dziękuję. А «благодаря» требует дательного: dzięki niemu.',
      'Dzięki is informal: to a doctor or a clerk say dziękuję. After “thanks to” comes the dative: dzięki niemu.',
    ]
  ),
  wrócić: page(
    [
      'Przyjść albo przyjechać znowu tam, gdzie się już było.',
      'Снова оказаться там, откуда ушли или уехали.',
      'To come or go back to where you were before.',
    ],
    [
      ['zaraz *wracam*', 'сейчас вернусь', 'I’ll be right back'],
      ['*wróciła* z urlopu', 'она вернулась из отпуска', 'she’s back from holiday'],
      ['*wróćmy* do tematu', 'вернёмся к теме', 'let’s get back to the subject'],
      ['kiedy *wrócisz*?', 'когда ты вернёшься?', 'when will you be back?'],
      ['nie *wracaj* późno', 'не возвращайся поздно', 'don’t come back late'],
    ],
    [
      [
        'Dzieci *wracają* ze szkoły o piętnastej i od razu są głodne.',
        'Дети возвращаются из школы в три и сразу хотят есть.',
        'The children get home from school at three and are hungry straight away.',
      ],
      [
        'Teodor *wrócił* sprawdzić, czy zamknął drzwi, i zatrzasnął w środku klucze.',
        'Теодор вернулся проверить, закрыл ли он дверь, и захлопнул ключи внутри.',
        'Teodor went back to check that he’d shut the door, and locked his keys inside.',
      ],
      [
        'Po urlopie *wróciłem* do pracy tak wypoczęty, że pomyliłem piętra.',
        'После отпуска я вернулся на работу таким отдохнувшим, что перепутал этажи.',
        'I came back from holiday so well rested that I got off at the wrong floor.',
      ],
    ],
    [
      ['*wrócić* do zdrowia', 'поправиться, выздороветь', 'to recover'],
      ['*wrócić* do domu', 'вернуться домой', 'to go back home'],
      ['*wracać* do pracy', 'возвращаться к работе', 'to get back to work'],
    ],
    [
      'Без się: wracam, wróciłem. А «вернуть книгу» – oddać или zwrócić.',
      'You yourself wracasz; a book or money you give back is oddać or zwrócić.',
    ]
  ),
  dużo: page(
    [
      'W dużej ilości, więcej niż zwykle.',
      'В большом количестве. Дальше – родительный: dużo czasu.',
      'In a large amount or number. The genitive follows: dużo czasu.',
    ],
    [
      ['*dużo* pracy', 'много работы', 'a lot of work'],
      ['*dużo* ludzi', 'много людей', 'a lot of people'],
      ['za *dużo* soli', 'слишком много соли', 'too much salt'],
      ['*dużo* lepiej', 'намного лучше', 'much better'],
      ['*dużo* podróżuję', 'я много путешествую', 'I travel a lot'],
    ],
    [
      [
        'W soboty jest tu *dużo* klientów, lepiej przyjść w środku tygodnia.',
        'По субботам здесь много покупателей, лучше прийти в середине недели.',
        'There are a lot of customers here on Saturdays, it’s better to come midweek.',
      ],
      [
        'W zupie było tak *dużo* czosnku, że w autobusie siedziałam sama na czterech miejscach.',
        'В супе было столько чеснока, что в автобусе я сидела одна на четырёх местах.',
        'There was so much garlic in the soup that I had four seats on the bus to myself.',
      ],
      [
        'Pan Rudek mówi mało, ale za to *dużo* wzdycha.',
        'Рудек говорит мало, зато много вздыхает.',
        'Rudek doesn’t say much, but he sighs a lot.',
      ],
    ],
    [
      ['*dużo* zdrowia!', 'крепкого здоровья!', 'the best of health! (a wish)'],
      ['*dużo* więcej', 'гораздо больше', 'much more'],
      ['dość *dużo*', 'довольно много', 'quite a lot'],
    ],
    [
      'Глагол при dużo – в единственном числе: dużo ludzi przyszło, dużo osób wie.',
      'After dużo the verb is singular: dużo ludzi przyszło, dużo osób wie.',
    ]
  ),
  pomóc: page(
    [
      'Zrobić coś dla kogoś albo razem z nim, żeby było mu łatwiej.',
      'Сделать что-то для другого, чтобы ему стало легче. Кому? – дательный: pomóż mi.',
      'To do something that makes it easier for somebody. The person is in the dative: pomóż mi.',
    ],
    [
      ['*pomóż* mi, proszę', 'помоги мне, пожалуйста', 'help me, please'],
      ['w czym mogę *pomóc*?', 'чем могу помочь?', 'how can I help you?'],
      ['*pomagam* mamie w ogrodzie', 'я помогаю маме в саду', 'I help my mum in the garden'],
      ['ten syrop nie *pomaga*', 'этот сироп не помогает', 'this syrup isn’t helping'],
      ['*pomogli* nam przechodnie', 'нам помогли прохожие', 'some passers-by helped us'],
    ],
    [
      [
        'Czy mogłaby mi pani *pomóc* wypełnić ten wniosek?',
        'Не могли бы вы помочь мне заполнить это заявление?',
        'Could you help me fill in this application?',
      ],
      [
        'Dzejson *pomaga* starszej pani z zakupami, a ona jemu z angielskim.',
        'Джейсон помогает пожилой даме с покупками, а она ему – с английским.',
        'Dzejson helps an elderly lady with her shopping, and she helps him with his English.',
      ],
      [
        'Na moją czkawkę *pomógł* dopiero list z urzędu skarbowego.',
        'От икоты мне помогло только письмо из налоговой.',
        'In the end it took a letter from the tax office to cure my hiccups.',
      ],
    ],
    [
      ['*pomóc* w lekcjach', 'помочь с уроками', 'to help with homework'],
      ['*pomóc* przy przeprowadzce', 'помочь с переездом', 'to help with a move'],
      ['*pomagać* ludziom', 'помогать людям', 'to help people'],
    ],
    [
      '«Помочь с чем-то» – w или przy: w nauce, przy remoncie. А лекарство помогает na kaszel, то есть «от кашля».',
      'You help w nauce or przy remoncie; a medicine helps na kaszel, “for a cough”.',
    ]
  ),
  wyglądać: page(
    [
      'Mówi, co widzą inni, kiedy na kogoś albo na coś patrzą.',
      'Какое впечатление производит внешность: устало, молодо, как врач.',
      'What impression somebody gives to the eye: tired, young, like a doctor.',
    ],
    [
      ['dobrze *wyglądasz*', 'хорошо выглядишь', 'you look good'],
      ['jak *wygląda* twój brat?', 'как выглядит твой брат?', 'what does your brother look like?'],
      ['*wyglądał* na zmęczonego', 'он выглядел уставшим', 'he looked tired'],
      ['*wyglądają* jak siostry', 'они выглядят как сёстры', 'they look like sisters'],
      ['to źle *wygląda*', 'это выглядит плохо', 'that looks bad'],
    ],
    [
      [
        '*Wygląda* na to, że autobus nie przyjedzie. Zamawiamy taksówkę?',
        'Похоже, автобус не придёт. Вызываем такси?',
        'It looks as if the bus isn’t coming. Shall we get a taxi?',
      ],
      [
        'Mój pierwszy chleb *wyglądał* jak cegła i tak samo się kroił.',
        'Мой первый хлеб выглядел как кирпич и резался точно так же.',
        'My first loaf looked like a brick and sliced like one too.',
      ],
      [
        'Profesor *wyglądał* bardzo elegancko, tylko marynarkę miał na lewą stronę.',
        'Профессор выглядел очень элегантно, только пиджак был надет наизнанку.',
        'The professor looked very smart, except that his jacket was inside out.',
      ],
    ],
    [
      ['*wyglądać* na trzydzieści lat', 'выглядеть на тридцать лет', 'to look thirty'],
      ['*wyglądać* młodo', 'выглядеть молодо', 'to look young'],
      ['*wyglądać* przez okno', 'выглядывать в окно', 'to look out of the window'],
    ],
    [
      '«Выглядеть уставшим» – wyglądać na zmęczonego, с na и винительным, а не творительный падеж.',
      '“To look tired” is wyglądać na zmęczonego, with na and the accusative. With an adverb it’s simpler: wyglądasz dobrze.',
    ]
  ),
  albo: page(
    [
      'Łączy dwie możliwości. Wybierasz jedną.',
      'Соединяет две возможности, из которых выбирают одну.',
      'It joins two possibilities, and you take one of them.',
    ],
    [
      ['jutro *albo* pojutrze', 'завтра или послезавтра', 'tomorrow or the day after'],
      ['albo ty, *albo* ja', 'либо ты, либо я', 'either you or me'],
      ['zadzwoń *albo* napisz', 'позвони или напиши', 'call or text'],
      [
        'pospiesz się *albo* idę bez ciebie',
        'поторопись, или я иду без тебя',
        'hurry up or I’m going without you',
      ],
    ],
    [
      [
        'Może pani zapłacić kartą *albo* gotówką.',
        'Вы можете заплатить картой или наличными.',
        'You can pay by card or in cash.',
      ],
      [
        'Albo ten zegar stoi, *albo* zebranie trwa dopiero pięć minut.',
        'Или эти часы стоят, или собрание идёт всего пять минут.',
        'Either that clock has stopped, or this meeting has only been going for five minutes.',
      ],
      [
        'Na urlop jedziemy nad morze *albo* w góry, zależy, kto wcześniej wstanie.',
        'В отпуск мы едем на море или в горы: зависит от того, кто раньше встанет.',
        'We’re going to the seaside or the mountains for our holiday, depending on who gets up first.',
      ],
    ],
    [
      ['tak *albo* nie', 'да или нет', 'yes or no'],
      ['*albo* i nie', 'а может, и нет', 'or maybe not'],
    ],
    [
      'В вопросе с выбором – czy: kawa czy herbata? Albo тут не подходит.',
      'When you ask somebody to choose, use czy: kawa czy herbata?',
    ]
  ),
  niż: page(
    [
      'Stoi po słowach takich jak lepszy, więcej, szybciej i pokazuje, z czym porównujesz.',
      'Ставится после сравнительной степени и показывает, с чем сравнивают.',
      'It follows words like better or faster and shows what you are comparing with.',
    ],
    [
      ['lepiej późno *niż* wcale', 'лучше поздно, чем никогда', 'better late than never'],
      ['więcej *niż* rok', 'больше года', 'more than a year'],
      ['brat jest starszy *niż* ja', 'брат старше меня', 'my brother is older than me'],
      ['jest taniej, *niż* myślałam', 'это дешевле, чем я думала', 'it’s cheaper than I thought'],
      ['wolę kawę *niż* herbatę', 'я люблю кофе больше, чем чай', 'I prefer coffee to tea'],
    ],
    [
      [
        'Bilet przez internet jest tańszy *niż* w kasie.',
        'Билет через интернет дешевле, чем в кассе.',
        'The ticket is cheaper online than at the ticket office.',
      ],
      [
        'Teodor ma w pęku więcej kluczy *niż* drzwi w domu.',
        'У Теодора на связке больше ключей, чем дверей в доме.',
        'Teodor has more keys on his ring than doors in his home.',
      ],
      [
        'Egzamin był łatwiejszy, *niż* się spodziewałam, i trudniejszy, niż mówił kolega.',
        'Экзамен оказался легче, чем я ожидала, и труднее, чем говорил приятель.',
        'The exam was easier than I had expected and harder than my friend had said.',
      ],
    ],
    [
      ['więcej *niż* zwykle', 'больше, чем обычно', 'more than usual'],
      ['inny *niż* wszyscy', 'не такой, как все', 'different from everybody else'],
      ['nie wcześniej *niż* w piątek', 'не раньше пятницы', 'not before Friday'],
    ],
    [
      '«Старше меня» – starszy niż ja или starszy ode mnie. Одного родительного, как в русском, мало.',
      'Both work: starszy niż ja or starszy ode mnie. After od comes the genitive, after niż it doesn’t.',
    ]
  ),
  znać: page(
    [
      'Wiedzieć, kto to jest albo jakie coś jest: osoba, miasto, piosenka, język.',
      'Быть знакомым с человеком, городом, песней, языком.',
      'To be familiar with a person, a place, a song or a language.',
    ],
    [
      ['*znam* ją od szkoły', 'я знаю её со школы', 'I’ve known her since school'],
      ['czy państwo się *znają*?', 'вы знакомы?', 'do you know each other?'],
      ['nie *znamy* tego miasta', 'мы не знаем этого города', 'we don’t know this city'],
      [
        '*znasz* dobrego dentystę?',
        'ты знаешь хорошего стоматолога?',
        'do you know a good dentist?',
      ],
      ['dobrze *znać* angielski', 'хорошо знать английский', 'to know English well'],
    ],
    [
      [
        'Kto *zna* numer do administracji budynku?',
        'Кто знает телефон администрации дома?',
        'Does anybody know the number of the building management?',
      ],
      [
        'W tej piekarni *znają* mnie tak dobrze, że martwią się, kiedy kupuję tylko jedną bułkę.',
        'В этой пекарне меня знают так хорошо, что беспокоятся, если я покупаю всего одну булочку.',
        'They know me so well in this bakery that they worry when I buy only one roll.',
      ],
      [
        'Bociana *zna* na pamięć osiem oper i ani jednego hasła do komputera.',
        'Бочана знает наизусть восемь опер и ни одного пароля от компьютера.',
        'Bociana knows eight operas by heart and not a single computer password.',
      ],
    ],
    [
      ['*znać* na pamięć', 'знать наизусть', 'to know by heart'],
      ['*znać* kogoś z widzenia', 'знать кого-то в лицо', 'to know somebody by sight'],
      ['*znać* się na samochodach', 'разбираться в машинах', 'to know about cars'],
    ],
    [
      'Znam – кого или что: znam tę ulicę. А если дальше «где», «почему», «что» – wiem: wiem, gdzie mieszkasz.',
      'Znam takes a noun: znam tę ulicę. Before że, gdzie or dlaczego it’s wiem: wiem, gdzie mieszkasz.',
    ]
  ),
  wielki: page(
    [
      'Bardzo duży albo bardzo ważny i znany.',
      'Очень большой или выдающийся: wielki dom, wielki poeta.',
      'Very big, or important and famous: wielki dom, wielki poeta.',
    ],
    [
      ['*wielki* sukces', 'большой успех', 'a great success'],
      ['*wielka* szkoda', 'очень жаль', 'what a great pity'],
      ['w *wielkim* pośpiechu', 'в большой спешке', 'in a great hurry'],
      ['z *wielką* przyjemnością', 'с большим удовольствием', 'with great pleasure'],
      ['nic *wielkiego*', 'ничего особенного', 'nothing much'],
    ],
    [
      [
        'Mam do pana *wielką* prośbę: proszę przypilnować mojego roweru.',
        'У меня к вам большая просьба: присмотрите за моим велосипедом.',
        'I have a big favour to ask: please keep an eye on my bike.',
      ],
      [
        'Dzieci zbudowały w salonie *wielki* zamek z kartonów i pobierają opłatę za wejście.',
        'Дети построили в гостиной огромный замок из коробок и берут плату за вход.',
        'The children have built a huge castle out of boxes in the living room and charge an entrance fee.',
      ],
      [
        'To był *wielki* dzień dla Bociany, bo pierwszy raz klaskał nawet dyrygent.',
        'Это был великий день для Бочаны: впервые аплодировал даже дирижёр.',
        'It was a great day for Bociana: for the first time even the conductor applauded.',
      ],
    ],
    [
      ['*wielki* pisarz', 'великий писатель', 'a great writer'],
      ['*wielkie* litery', 'заглавные буквы', 'capital letters'],
      ['od *wielkiego* dzwonu', 'раз в год по обещанию', 'once in a blue moon'],
    ],
    [
      'О размере чаще говорят duży: duży dom. Wielki сильнее: «огромный» или «великий».',
      'For plain size say duży: duży dom. Wielki is stronger, “huge” or “great”.',
    ]
  ),
  u: page(
    [
      'W czyimś domu, gabinecie, sklepie albo firmie.',
      'Дома у человека или там, где он работает. Всегда с родительным.',
      'At somebody’s home, surgery or shop. Always with the genitive.',
    ],
    [
      ['jestem *u* lekarza', 'я у врача', 'I’m at the doctor’s'],
      ['śpię dziś *u* siostry', 'я сегодня ночую у сестры', 'I’m staying the night at my sister’s'],
      ['*u* nas w pracy', 'у нас на работе', 'where I work'],
      ['co *u* ciebie?', 'как у тебя дела?', 'how are things?'],
      ['*u* góry strony', 'вверху страницы', 'at the top of the page'],
    ],
    [
      [
        'W tym roku Wigilia jest *u* moich rodziców.',
        'В этом году сочельник празднуем у моих родителей.',
        'This year Christmas Eve is at my parents’.',
      ],
      [
        'Wczoraj byłam *u* dentysty i do wieczora mówiłam połową ust.',
        'Вчера я была у стоматолога и до вечера говорила половиной рта.',
        'I was at the dentist’s yesterday and talked with half my mouth until the evening.',
      ],
      [
        '*U* pana Rudka zegar tyka tylko w dozwolonych godzinach.',
        'У Рудека часы тикают только в разрешённое время.',
        'At Rudek’s place the clock only ticks during permitted hours.',
      ],
    ],
    [
      ['*u* siebie', 'у себя, дома', 'at one’s own place'],
      ['wizyta *u* lekarza', 'приём у врача', 'a doctor’s appointment'],
      ['*u* znajomych', 'у знакомых', 'at some friends’ place'],
    ],
    [
      '«У меня есть брат» – mam brata, без u. А u mnie – «у меня дома».',
      '“I have” is just mam. And you go do lekarza, but once you are there, you are u lekarza.',
    ]
  ),
  znaleźć: page(
    [
      'Zobaczyć wreszcie to, czego się szukało.',
      'Обнаружить то, что искали, или случайно на что-то наткнуться.',
      'To see at last what you were looking for, or to come across something by chance.',
    ],
    [
      ['*znaleźć* pracę', 'найти работу', 'to find a job'],
      ['*znalazłam* twój szalik', 'я нашла твой шарф', 'I’ve found your scarf'],
      ['gdzie *znajdę* toaletę?', 'где здесь туалет?', 'where will I find the toilet?'],
      ['*znajdź* chwilę dla siebie', 'найди минутку для себя', 'find a moment for yourself'],
      ['on zawsze *znajduje* wymówkę', 'он всегда находит отговорку', 'he always finds an excuse'],
    ],
    [
      [
        'Nie mogę *znaleźć* miejsca do parkowania, wejdźcie beze mnie.',
        'Не могу найти место для парковки, заходите без меня.',
        'I can’t find a parking space, go in without me.',
      ],
      [
        'Profesor *znalazł* zgubiony wykład. Suszył się razem z koszulą.',
        'Профессор нашёл потерянную лекцию. Она сушилась вместе с рубашкой.',
        'The professor found his lost lecture. It was drying along with his shirt.',
      ],
      [
        'W starym płaszczu *znalazłam* dwadzieścia złotych i od razu poczułam się bogata.',
        'В старом пальто я нашла двадцать злотых и сразу почувствовала себя богатой.',
        'I found twenty zlotys in an old coat and felt rich straight away.',
      ],
    ],
    [
      ['*znaleźć* rozwiązanie', 'найти решение', 'to find a solution'],
      ['*znaleźć* czas', 'найти время', 'to find time'],
      ['*znaleźć* wspólny język', 'найти общий язык', 'to find common ground'],
    ],
    [
      'В прошедшем основа меняется: znalazł, znalazła, но oni znaleźli. А «находиться» – znajdować się.',
      'The past tense changes its vowel: znalazł, znalazła, but oni znaleźli. And znajdować się is “to be located”.',
    ]
  ),
  problem: page(
    [
      'Trudna sprawa, z którą trzeba coś zrobić.',
      'Трудность, с которой надо что-то делать.',
      'A difficulty that something must be done about.',
    ],
    [
      ['mam *problem* z zamkiem', 'у меня проблема с замком', 'I’ve got a problem with the lock'],
      ['nie ma *problemu*', 'не проблема', 'no problem'],
      ['pomóż mi z tym *problemem*', 'помоги мне с этой проблемой', 'help me with this problem'],
      ['robić *problemy*', 'создавать проблемы', 'to make trouble'],
      ['rozmawiać o *problemach*', 'говорить о проблемах', 'to talk about problems'],
    ],
    [
      [
        'Mam *problem* z logowaniem, strona nie przyjmuje hasła.',
        'У меня проблема со входом, сайт не принимает пароль.',
        'I’m having a problem logging in, the site won’t accept my password.',
      ],
      [
        'Teodor lubi *problemy*, byle przychodziły po kolei.',
        'Теодор любит проблемы, лишь бы они приходили по очереди.',
        'Teodor likes problems, as long as they come one at a time.',
      ],
      [
        'Nie działa internet, a większy *problem* jest taki, że musimy ze sobą rozmawiać.',
        'Интернет не работает, но проблема посерьёзнее – нам придётся разговаривать друг с другом.',
        'The internet is down, and the bigger problem is that we have to talk to each other.',
      ],
    ],
    [
      ['rozwiązać *problem*', 'решить проблему', 'to solve a problem'],
      ['*problem* w tym, że…', 'проблема в том, что…', 'the problem is that…'],
      ['*problemy* ze snem', 'проблемы со сном', 'trouble sleeping'],
    ],
    [
      'По-польски это мужской род: ten problem, duży problem, nie ma problemu.',
      'It’s masculine: ten problem, duży problem. “No problem!” is nie ma problemu, in the genitive.',
    ]
  ),
  zobaczyć: page(
    [
      'Zauważyć coś oczami, nagle albo po raz pierwszy.',
      'Заметить глазами в какой-то момент. Длится – widzieć, случилось – zobaczyć.',
      'To notice with your eyes at one moment. Widzieć lasts, zobaczyć happens.',
    ],
    [
      ['chcę to *zobaczyć*', 'я хочу это увидеть', 'I want to see it'],
      ['*zobacz*, śnieg!', 'смотри, снег!', 'look, snow!'],
      ['*zobaczymy*', 'посмотрим, видно будет', 'we’ll see'],
      ['*zobaczyłem* ją w tłumie', 'я увидел её в толпе', 'I saw her in the crowd'],
      ['kiedy się *zobaczycie*?', 'когда вы увидитесь?', 'when will you see each other?'],
    ],
    [
      [
        'Muszę *zobaczyć* to mieszkanie na żywo, zdjęcia nie wystarczą.',
        'Мне нужно увидеть эту квартиру вживую, одних фотографий мало.',
        'I need to see the flat in person, photos aren’t enough.',
      ],
      [
        'Pan Rudek *zobaczył* na niebie balon i pomachał mu, żeby leciał ciszej.',
        'Рудек увидел в небе воздушный шар и помахал ему, чтобы тот летел потише.',
        'Rudek saw a hot-air balloon in the sky and waved at it to fly more quietly.',
      ],
      [
        'Wspinaliśmy się cztery godziny, żeby *zobaczyć* z bliska mgłę.',
        'Мы четыре часа поднимались в гору, чтобы увидеть вблизи туман.',
        'We climbed for four hours to see some fog from close up.',
      ],
    ],
    [
      ['*zobaczyć* na własne oczy', 'увидеть своими глазами', 'to see with one’s own eyes'],
      ['*zobaczyć* się z kimś', 'увидеться с кем-то', 'to meet up with somebody'],
      ['*zobacz*, kto przyszedł', 'смотри, кто пришёл', 'look who’s here'],
    ],
    [
      'Настоящего времени тут нет: zobaczę – «увижу», а «вижу» – widzę. Увидимся! – do zobaczenia!',
      'It has no present tense: zobaczę is “I will see”, “I can see” is widzę. See you! is do zobaczenia!',
    ]
  ),
  kilka: page(
    [
      'Więcej niż dwa, mniej niż dziesięć.',
      'Больше двух, но меньше десяти.',
      'More than two but fewer than ten.',
    ],
    [
      ['*kilka* osób', 'несколько человек', 'a few people'],
      ['*kilku* kolegów', 'несколько приятелей', 'several friends'],
      ['za *kilka* dni', 'через несколько дней', 'in a few days'],
      ['przed *kilkoma* dniami', 'несколько дней назад', 'a few days ago'],
    ],
    [
      [
        'Mieszkam tu od *kilku* miesięcy i nadal uczę się polskiego.',
        'Я живу здесь несколько месяцев и ещё учу польский.',
        'I’ve lived here for a few months and I’m still learning Polish.',
      ],
      [
        'Do wypłaty zostało *kilka* dni i kilka złotych.',
        'До зарплаты осталось несколько дней и несколько злотых.',
        'There are a few days and a few zlotys left until payday.',
      ],
      [
        'Teodor ma *kilku* przyjaciół i tabelę, żeby pamiętać o ich urodzinach.',
        'У Теодора несколько друзей и таблица, чтобы помнить про их дни рождения.',
        'Teodor has several friends and a spreadsheet to keep track of their birthdays.',
      ],
    ],
    [
      ['*kilka* razy', 'несколько раз', 'a few times'],
      ['od *kilku* lat', 'уже несколько лет', 'for several years'],
      ['*kilka* słów', 'пара слов', 'a few words'],
    ],
    [
      'О мужчинах – kilku: kilku kolegów przyszło, но kilka koleżanek przyszło. Глагол в единственном числе.',
      'With men it’s kilku: kilku kolegów, but kilka koleżanek. The verb is singular both times: przyszło.',
    ]
  ),
  mały: page(
    [
      'Zajmuje niewiele miejsca albo ma niewiele lat.',
      'Небольшой. О ребёнке – ещё совсем юный.',
      'Not big. Of a child: still young.',
    ],
    [
      ['*mały* domek nad jeziorem', 'маленький домик у озера', 'a little house by a lake'],
      ['poproszę *małą* kawę', 'маленький кофе, пожалуйста', 'a small coffee, please'],
      ['kiedy byłem *mały*', 'когда я был маленьким', 'when I was little'],
      ['pokój z *małym* oknem', 'комната с маленьким окном', 'a room with a small window'],
      ['*mniejszy* rozmiar', 'размер поменьше', 'a smaller size'],
    ],
    [
      [
        'Te buty są na mnie za *małe*, czy jest większy rozmiar?',
        'Эти ботинки мне малы, есть размер побольше?',
        'These shoes are too small for me, do you have a bigger size?',
      ],
      [
        'Wzięłam *mały* koszyk, żeby kupić mniej. Wróciłam po drugi.',
        'Я взяла маленькую корзинку, чтобы купить меньше. Вернулась за второй.',
        'I took a small basket so that I’d buy less. Then I went back for a second one.',
      ],
      [
        'Nasz *mały* piesek urósł i teraz to my śpimy na brzegu łóżka.',
        'Наша маленькая собачка выросла, и теперь на краю кровати спим мы.',
        'Our little puppy has grown, and now we’re the ones sleeping on the edge of the bed.',
      ],
    ],
    [
      ['*mały* palec', 'мизинец', 'the little finger'],
      ['od *małego*', 'с детства', 'from childhood'],
      ['*małe* litery', 'строчные буквы', 'lower-case letters'],
    ],
    [
      '«Ботинки мне малы» – te buty są na mnie za małe: коротких форм «мал, мала» в польском нет.',
      'The comparative is irregular: mały, mniejszy. Of men and boys you say mali: mali chłopcy.',
    ]
  ),
  duży: page(
    [
      'Zajmuje wiele miejsca albo jest go więcej niż zwykle.',
      'Занимает много места или просто больше обычного. О ребёнке – уже подросший.',
      'It takes up a lot of space, or there’s more of it than usual. Of a child: grown bigger.',
    ],
    [
      ['*duży* pokój', 'большая комната', 'a big room'],
      ['*dużą* kawę na wynos', 'большой кофе с собой', 'a large coffee to take away'],
      ['mieszkać w *dużym* mieście', 'жить в большом городе', 'to live in a big city'],
      ['mamy już *duże* dzieci', 'у нас уже большие дети', 'our children are already big'],
      ['poproszę *większy* rozmiar', 'размер побольше, пожалуйста', 'a bigger size, please'],
    ],
    [
      [
        'To *duża* firma, pracuje w niej ponad tysiąc osób.',
        'Это большая фирма, в ней работает больше тысячи человек.',
        'It’s a big company with over a thousand employees.',
      ],
      [
        'Potrzebuję *dużego* pudła na książki. Albo dziesięciu małych i jednego silnego kolegi.',
        'Мне нужна большая коробка для книг. Или десять маленьких и один сильный приятель.',
        'I need a big box for my books. Or ten small ones and one strong friend.',
      ],
      [
        'Pan Rudek kupił *duży* telewizor, żeby jeszcze lepiej przy nim spać.',
        'Рудек купил большой телевизор, чтобы ещё лучше под него спать.',
        'Rudek bought a big television so that he could sleep even better in front of it.',
      ],
    ],
    [
      ['*duży* ruch', 'оживлённое движение', 'heavy traffic'],
      ['w *dużej* mierze', 'в значительной мере', 'to a large extent'],
      ['*duży* wybór', 'большой выбор', 'a wide choice'],
    ],
    [
      'Сравнительная – większy: większy pokój. А «великий писатель» – wielki, не duży.',
      'The comparative is irregular: duży, większy. And a great writer is wielki, not duży.',
    ]
  ),
  kobieta: page(
    [
      'Dziewczynka, kiedy już dorośnie. Grzecznie mówi się o niej pani.',
      'Девочка, когда вырастет. Вежливо о ней говорят pani.',
      'A girl who has grown up. The polite word for her is pani.',
    ],
    [
      ['młoda *kobieta*', 'молодая женщина', 'a young woman'],
      ['ubrania dla *kobiet*', 'женская одежда', 'women’s clothes'],
      ['znam tę *kobietę*', 'я знаю эту женщину', 'I know that woman'],
      [
        'rozmawiał z jakąś *kobietą*',
        'он разговаривал с какой-то женщиной',
        'he was talking to some woman',
      ],
      ['trzy *kobiety* w recepcji', 'три женщины на ресепшене', 'three women at reception'],
    ],
    [
      [
        'Ta *kobieta* w czerwonym płaszczu pytała o pana.',
        'Та женщина в красном пальто спрашивала о вас.',
        'That woman in the red coat was asking about you.',
      ],
      [
        'Szefem tej budowy jest *kobieta*, która zna każdą śrubkę po imieniu.',
        'Этой стройкой руководит женщина, которая знает каждый винтик по имени.',
        'The person in charge of this building site is a woman who knows every screw by name.',
      ],
      [
        '*Kobieta* z tubą zajęła w autobusie trzy miejsca i na przeprosiny zagrała walca.',
        'Женщина с тубой заняла в автобусе три места и в качестве извинения сыграла вальс.',
        'A woman with a tuba took up three seats on the bus and played a waltz by way of apology.',
      ],
    ],
    [
      ['Dzień *Kobiet*', 'Восьмое марта', 'Women’s Day'],
      ['*kobieta* w ciąży', 'беременная женщина', 'a pregnant woman'],
      ['*kobieta* sukcesu', 'успешная женщина', 'a successful woman'],
    ],
    [
      'Обращаться «kobieto!» грубо. Говорят proszę pani.',
      'Calling out kobieto! is rude. Say proszę pani.',
    ]
  ),
  trochę: page(
    [
      'Mała ilość, niedużo.',
      'Небольшое количество. Дальше – родительный: trochę wody.',
      'A small amount. The genitive follows: trochę wody.',
    ],
    [
      ['*trochę* cukru', 'немного сахара', 'a little sugar'],
      ['jestem *trochę* zmęczona', 'я немного устала', 'I’m a bit tired'],
      ['poczekaj *trochę*', 'подожди немного', 'wait a bit'],
      ['*trochę* za drogo', 'дороговато', 'a bit too expensive'],
      ['ani *trochę*', 'нисколько', 'not one bit'],
    ],
    [
      [
        'Proszę mówić *trochę* wolniej, uczę się polskiego.',
        'Говорите, пожалуйста, чуть медленнее, я учу польский.',
        'Please speak a little more slowly, I’m learning Polish.',
      ],
      [
        'Nasz dom jest *trochę* stary, trochę krzywy i całkiem nasz.',
        'Наш дом немного старый, немного кривой и совершенно наш.',
        'Our house is a bit old, a bit crooked and entirely ours.',
      ],
      [
        'Szarlotka dodała do czekolady *trochę* chili i przy stole wreszcie ktoś się odezwał.',
        'Шарлотка добавила в шоколад немного чили, и за столом наконец кто-то заговорил.',
        'Szarlotka added a bit of chilli to the chocolate, and at last somebody at the table spoke.',
      ],
    ],
    [
      ['*trochę* później', 'чуть позже', 'a little later'],
      ['*trochę* czasu', 'немного времени', 'some time'],
    ]
  ),
  żaden: page(
    [
      'Ani jeden z nich.',
      'Ни один из всех. Глагол остаётся с отрицанием: żaden nie działa.',
      'Not one of them. The verb keeps its nie: żaden nie działa.',
    ],
    [
      ['to *żaden* problem', 'это вообще не проблема', 'it’s no problem at all'],
      ['w *żadnym* wypadku', 'ни в коем случае', 'under no circumstances'],
      ['*żadna* z nich nie odpisała', 'ни одна из них не ответила', 'none of them wrote back'],
      ['nie mam *żadnych* planów', 'у меня нет никаких планов', 'I haven’t got any plans'],
      ['nie widzę *żadnej* różnicy', 'я не вижу никакой разницы', 'I can’t see any difference'],
    ],
    [
      [
        'Nie mam przy sobie *żadnych* pieniędzy, czy można zapłacić telefonem?',
        'У меня с собой совсем нет денег, можно заплатить телефоном?',
        'I haven’t got any money on me, can I pay by phone?',
      ],
      [
        '*Żaden* z braci nie umie gotować, dlatego znają numery czterech pizzerii.',
        'Ни один из братьев не умеет готовить, поэтому они знают телефоны четырёх пиццерий.',
        'None of the brothers can cook, so they know the numbers of four pizzerias.',
      ],
      [
        'Nawigacja mówi, że jesteśmy na miejscu, a ja nie widzę *żadnego* hotelu.',
        'Навигатор говорит, что мы на месте, а я не вижу никакого отеля.',
        'The satnav says we’ve arrived, but I can’t see any hotel.',
      ],
    ],
    [
      ['*żaden* z nas', 'ни один из нас', 'none of us'],
      ['za *żadne* skarby', 'ни за что на свете', 'not for all the money in the world'],
    ]
  ),
  daleko: page(
    [
      'W dużej odległości: trzeba długo iść albo jechać.',
      'На большом расстоянии: идти или ехать долго.',
      'At a great distance, so it takes a long time to get there.',
    ],
    [
      ['czy to *daleko*?', 'это далеко?', 'is it far?'],
      ['*daleko* od centrum', 'далеко от центра', 'a long way from the centre'],
      ['mieszkam *daleko* stąd', 'я живу далеко отсюда', 'I live a long way from here'],
      [
        'do wakacji jeszcze *daleko*',
        'до каникул ещё далеко',
        'the holidays are still a long way off',
      ],
      ['nie odchodź za *daleko*', 'не отходи слишком далеко', 'don’t go too far'],
    ],
    [
      [
        'Przepraszam, czy *daleko* stąd do dworca?',
        'Извините, отсюда далеко до вокзала?',
        'Excuse me, is it far to the station from here?',
      ],
      [
        'Teodor zaparkował tak *daleko*, że na parking musieliśmy wziąć taksówkę.',
        'Теодор припарковался так далеко, что до парковки нам пришлось взять такси.',
        'Teodor parked so far away that we had to take a taxi to the car park.',
      ],
      [
        'Córka wyprowadziła się *daleko*, ale niedzielny obiad odbiera osobiście.',
        'Дочь переехала далеко, но за воскресным обедом приезжает лично.',
        'Our daughter has moved far away, but she collects her Sunday lunch in person.',
      ],
    ],
    [
      ['*daleko* od domu', 'далеко от дома', 'far from home'],
      ['*daleko* idące zmiany', 'далеко идущие изменения', 'far-reaching changes'],
    ],
    [
      'Сравнительная – dalej. Оно же значит «всё ещё»: dalej pada – дождь всё идёт.',
      'The comparative is dalej, which also means “still”: dalej pada, it’s still raining.',
    ]
  ),
  wyjść: page(
    [
      'Pójść z domu, z pokoju albo z pracy na zewnątrz.',
      'Пешком покинуть место: комнату, дом, работу.',
      'To leave a room, a building or work, on foot.',
    ],
    [
      ['*wyjdź* z wody', 'выйди из воды', 'get out of the water'],
      ['*wychodzę* z domu o siódmej', 'я выхожу из дома в семь', 'I leave home at seven'],
      ['mąż już *wyszedł*', 'муж уже ушёл', 'my husband has already left'],
      ['muszę *wyjść* z psem', 'мне надо вывести собаку', 'I have to take the dog out'],
      ['ciasto mi nie *wyszło*', 'пирог у меня не получился', 'my cake didn’t turn out'],
    ],
    [
      [
        'O której jutro *wychodzisz* z pracy? Możemy wracać razem.',
        'Во сколько ты завтра уходишь с работы? Можем возвращаться вместе.',
        'What time do you leave work tomorrow? We can go home together.',
      ],
      [
        'Proszę *wyjść* drugimi drzwiami, te się zacięły.',
        'Выйдите, пожалуйста, через другую дверь, эту заклинило.',
        'Please go out through the other door, this one is stuck.',
      ],
      [
        'Dzejson *wyszedł* na balkon w szortach sprawdzić, czy jest już zima. Była.',
        'Джейсон вышел на балкон в шортах проверить, не пришла ли зима. Пришла.',
        'Dzejson went out on the balcony in his shorts to check whether it was winter yet. It was.',
      ],
    ],
    [
      ['*wyjść* z domu', 'выйти из дома', 'to leave the house'],
      ['*wyjść* za mąż', 'выйти замуж', 'to get married (of a woman)'],
      ['*wychodzić* na spacer', 'выходить на прогулку', 'to go out for a walk'],
    ],
    [
      'Пешком – wyjść. Из города или страны – wyjechać, из автобуса или машины – wysiąść.',
      'On foot it’s wyjść. Out of a town or a country is wyjechać, out of a bus or a car is wysiąść.',
    ]
  ),
  czekać: page(
    [
      'Być gdzieś tak długo, aż ktoś przyjdzie albo coś się stanie.',
      'Оставаться на месте, пока кто-то не придёт или что-то не случится.',
      'To stay until somebody comes or something happens.',
    ],
    [
      ['*czekam* na autobus', 'я жду автобус', 'I’m waiting for the bus'],
      ['*poczekaj* chwilę', 'подожди минутку', 'wait a moment'],
      ['*czekaliśmy* godzinę', 'мы ждали час', 'we waited for an hour'],
      ['*poczekam* na ciebie', 'я тебя подожду', 'I’ll wait for you'],
      ['to może *poczekać*', 'это может подождать', 'that can wait'],
    ],
    [
      [
        'Proszę *poczekać*, aż na ekranie pojawi się pani numer.',
        'Подождите, пока на экране появится ваш номер.',
        'Please wait until your number appears on the screen.',
      ],
      [
        'Karolina godzinę *czekała* na gościa programu. Siedział w studiu obok i też czekał.',
        'Каролина час ждала гостя программы. Он сидел в соседней студии и тоже ждал.',
        'Karolina waited an hour for the guest on her show. He was sitting in the studio next door, waiting too.',
      ],
      [
        'Na wizytę u okulisty *czekam* do maja. Do tego czasu czytam same nagłówki.',
        'Приёма у окулиста я жду до мая. А пока читаю одни заголовки.',
        'I’m waiting until May to see the eye doctor. Till then I’m only reading the headlines.',
      ],
    ],
    [
      ['*czekać* na okazję', 'ждать удобного случая', 'to wait for a chance'],
      ['*czekać* w kolejce', 'ждать в очереди', 'to wait in a queue'],
      ['*czekać* z niecierpliwością', 'ждать с нетерпением', 'to look forward to'],
    ],
    [
      'Ждать кого-то – czekać na и винительный: czekam na brata, а не czekam brata.',
      '“To wait for” is czekać na with the accusative: czekam na brata, not dla brata.',
    ]
  ),
  drugi: page(
    [
      'Zaraz po pierwszym. Albo ten inny z dwóch.',
      'Следующий после первого. Или другой из двух: drugi but.',
      'The one after the first. Or the other one of two: drugi but, the other shoe.',
    ],
    [
      ['*drugi* raz', 'второй раз', 'the second time'],
      ['jest *druga* w nocy', 'сейчас два часа ночи', 'it’s two in the morning'],
      ['po *drugiej* stronie ulicy', 'на другой стороне улицы', 'on the other side of the street'],
      ['masz *drugą* rękawiczkę?', 'у тебя есть вторая перчатка?', 'have you got the other glove?'],
      ['na *drugim* piętrze', 'на третьем этаже (первый в Польше – parter)', 'on the second floor'],
    ],
    [
      [
        'Proszę wziąć *drugą* tabletkę po ośmiu godzinach.',
        'Вторую таблетку примите через восемь часов.',
        'Take the second tablet after eight hours.',
      ],
      [
        'To już *drugi* budzik, który przegrał z panem Rudkiem.',
        'Это уже второй будильник, который проиграл Рудеку.',
        'This is the second alarm clock to lose to Rudek.',
      ],
      [
        'Po *drugiej* stronie rynku jest taki sam sklep, też zamknięty.',
        'На другой стороне площади есть такой же магазин, тоже закрытый.',
        'There’s a shop just like this one on the other side of the square, also closed.',
      ],
    ],
    [
      ['*druga* połowa meczu', 'второй тайм', 'the second half'],
      ['z *drugiej* ręki', 'с рук, подержанный', 'second-hand'],
      ['za *drugim* razem', 'со второго раза', 'at the second attempt'],
    ],
    [
      '«Другой» в смысле «не такой» – inny: inny kolor. А «друг» – przyjaciel.',
      '“Another, a different one” is inny: inny kolor. Drugi is the second one or the other of two.',
    ]
  ),
  można: page(
    [
      'Nikt nie zabrania albo jest taka możliwość.',
      'Никто не запрещает, или есть такая возможность.',
      'Nobody forbids it, or it is possible.',
    ],
    [
      ['czy *można*?', 'можно?', 'may I?'],
      ['nie *można* tu palić', 'здесь нельзя курить', 'you can’t smoke here'],
      ['gdzie *można* kupić bilet?', 'где можно купить билет?', 'where can I buy a ticket?'],
      ['*można* było zadzwonić', 'можно было и позвонить', 'you could have phoned'],
      ['jak *można*!', 'как так можно!', 'how could anyone!'],
    ],
    [
      [
        'W tym automacie *można* płacić tylko kartą.',
        'В этом автомате можно платить только картой.',
        'This machine takes cards only.',
      ],
      [
        'Na Szarlotce *można* polegać: obiecała jedno ciasto, przyniosła trzy.',
        'На Шарлотку можно положиться: обещала один пирог, принесла три.',
        'You can rely on Szarlotka: she promised one cake and brought three.',
      ],
      [
        'Tej bluzki nie *można* prać, prasować ani, jak się okazało, nosić.',
        'Эту блузку нельзя стирать, гладить и, как оказалось, носить.',
        'You can’t wash this blouse, iron it or, as it turned out, wear it.',
      ],
    ],
    [
      ['jeśli *można*', 'если можно', 'if I may'],
      ['ile *można*!', 'сколько можно!', 'enough is enough!'],
      ['*można* powiedzieć, że…', 'можно сказать, что…', 'you could say that…'],
    ],
    [
      '«Мне можно войти?» – czy mogę wejść? или czy można wejść? Дательного mi здесь нет.',
      'It has no person: for “can I” say czy mogę or simply czy można. The past is można było.',
    ]
  ),
  stan: page(
    [
      'To, jaki ktoś albo jakie coś jest w tej chwili.',
      'То, в каком виде сейчас вещь, человек или дело.',
      'The way a thing, a person or a matter is at the moment.',
    ],
    [
      ['*stan* zdrowia', 'состояние здоровья', 'the state of one’s health'],
      ['nie jestem w *stanie* pomóc', 'я не в состоянии помочь', 'I’m not able to help'],
      ['poprawa *stanu* dróg', 'улучшение состояния дорог', 'better road conditions'],
      ['lecieć do *Stanów*', 'лететь в Штаты', 'to fly to the States'],
      ['sprawdzić *stan* konta', 'проверить баланс счёта', 'to check one’s account balance'],
    ],
    [
      [
        '*Stan* pacjenta jest stabilny, można go odwiedzić po południu.',
        'Состояние пациента стабильное, его можно навестить во второй половине дня.',
        'The patient’s condition is stable, you can visit him in the afternoon.',
      ],
      [
        'Proszę podać *stan* licznika na koniec miesiąca.',
        'Сообщите показания счётчика на конец месяца.',
        'Please give the meter reading for the end of the month.',
      ],
      [
        'Po urodzinach córki salon był w takim *stanie*, że wyprowadziliśmy się do kuchni.',
        'После дня рождения дочки гостиная была в таком состоянии, что мы переехали на кухню.',
        'After our daughter’s birthday party the living room was in such a state that we moved into the kitchen.',
      ],
    ],
    [
      [
        'być w *stanie* coś zrobić',
        'быть в состоянии что-то сделать',
        'to be able to do something',
      ],
      ['*stan* cywilny', 'семейное положение', 'marital status'],
      ['w dobrym *stanie*', 'в хорошем состоянии', 'in good condition'],
    ],
    [
      'Ни фигура, ни лагерь: stan – состояние. А stan cywilny в бланке – семейное положение.',
      'In forms stan cywilny is your marital status. And być w stanie means “to be able to”.',
    ]
  ),
  pisać: page(
    [
      'Stawiać litery na papierze albo na ekranie.',
      'Ставить буквы на бумаге или на экране. И сочинять: pisać książkę.',
      'To put letters on paper or on a screen. Also to be an author: pisać książkę.',
    ],
    [
      ['*piszę* do ciebie z pracy', 'пишу тебе с работы', 'I’m writing to you from work'],
      ['*napisz*, kiedy dojedziesz', 'напиши, когда доедешь', 'text me when you get there'],
      ['ona *pisze* książkę', 'она пишет книгу', 'she’s writing a book'],
      ['*napisał* to ołówkiem', 'он написал это карандашом', 'he wrote it in pencil'],
      ['jak to się *pisze*?', 'как это пишется?', 'how do you spell it?'],
    ],
    [
      [
        'Proszę *napisać* imię i nazwisko drukowanymi literami.',
        'Напишите имя и фамилию печатными буквами.',
        'Please write your name in block capitals.',
      ],
      [
        'Kolega *napisał*, że będzie za pięć minut. To było we wtorek.',
        'Приятель написал, что будет через пять минут. Это было во вторник.',
        'A friend texted that he’d be here in five minutes. That was on Tuesday.',
      ],
      [
        'Profesor *pisze* na dłoni, co ma zrobić, a potem myje ręce.',
        'Профессор пишет на ладони, что ему надо сделать, а потом моет руки.',
        'The professor writes what he has to do on his palm, and then washes his hands.',
      ],
    ],
    [
      ['*pisać* na klawiaturze', 'печатать на клавиатуре', 'to type'],
      ['*pisać* z błędami', 'писать с ошибками', 'to make spelling mistakes'],
      ['*napisać* wypracowanie', 'написать сочинение', 'to write an essay'],
    ],
    [
      'Написать кому-то – pisać do kogoś: napisz do mnie. А «здесь написано» – tu jest napisane.',
      'You write to somebody with do: napisz do mnie. “It says here” is tu jest napisane.',
    ]
  ),
  aby: page(
    [
      'Mówi, po co coś robisz. Częste w pismach i na tabliczkach.',
      'Показывает цель. В разговоре чаще żeby, а aby любят письма, инструкции и объявления.',
      'It shows the purpose. In speech people say żeby; aby lives in letters, instructions and signs.',
    ],
    [
      ['zrobił to, *aby* pomóc', 'он сделал это, чтобы помочь', 'he did it to help'],
      ['chcemy, *aby* wszyscy przyszli', 'мы хотим, чтобы все пришли', 'we want everybody to come'],
      ['*aby* otworzyć, pociągnij', 'чтобы открыть, потяните', 'pull to open'],
      ['jest za późno, *aby* dzwonić', 'звонить уже слишком поздно', 'it’s too late to phone'],
    ],
    [
      [
        '*Aby* odwołać wizytę, proszę wybrać dwa.',
        'Чтобы отменить запись, нажмите два.',
        'To cancel your appointment, press two.',
      ],
      [
        'Teodor kupił drugi zegar, *aby* sprawdzać pierwszy.',
        'Теодор купил вторые часы, чтобы проверять первые.',
        'Teodor bought a second clock to check the first one.',
      ],
      [
        'Prosimy nie karmić gołębi, *aby* nie czuły się jak w restauracji.',
        'Просим не кормить голубей, чтобы они не чувствовали себя как в ресторане.',
        'Please don’t feed the pigeons, so that they don’t think this is a restaurant.',
      ],
    ],
    [
      ['po to, *aby*', 'для того, чтобы', 'in order to'],
      ['*aby* nie zapomnieć', 'чтобы не забыть', 'so as not to forget'],
    ],
    [
      'Окончания «я» и «ты» липнут к aby, а не к глаголу: chcę, abyś przyszedł.',
      'The personal ending sticks to aby, not to the verb: chcę, abyś przyszedł, I want you to come.',
    ]
  ),
  zły: page(
    [
      'Niedobry. O człowieku: zdenerwowany na kogoś.',
      'Не хороший. О человеке чаще «сердитый»: zły na brata.',
      'Not good. Of a person it usually means angry: zły na brata.',
    ],
    [
      ['*zła* wiadomość', 'плохая новость', 'bad news'],
      ['*zły* na siebie', 'злой на себя', 'angry with oneself'],
      ['mam *złe* przeczucie', 'у меня плохое предчувствие', 'I have a bad feeling about it'],
      ['w *złym* humorze', 'в плохом настроении', 'in a bad mood'],
      ['jeszcze *gorszy* pomysł', 'идея ещё хуже', 'an even worse idea'],
    ],
    [
      [
        'Przepraszam, to *zły* numer, tu nie ma żadnej pizzerii.',
        'Извините, вы не туда попали, здесь нет никакой пиццерии.',
        'Sorry, you’ve got the wrong number, there’s no pizzeria here.',
      ],
      [
        'Wsiadłam w *zły* autobus i zwiedziłam pół miasta.',
        'Я села не на тот автобус и посмотрела полгорода.',
        'I got on the wrong bus and saw half the city.',
      ],
      [
        'Szefowa jest dziś *zła*, lepiej zapytaj o urlop jutro.',
        'Начальница сегодня сердитая, спроси об отпуске лучше завтра.',
        'The boss is in a bad mood today, better ask about your holiday tomorrow.',
      ],
    ],
    [
      ['*zły* pomysł', 'плохая идея', 'a bad idea'],
      ['*zły* sen', 'плохой сон', 'a bad dream'],
      [
        'mieć komuś coś za *złe*',
        'обижаться на кого-то за что-то',
        'to hold something against somebody',
      ],
    ],
    [
      '«Не тот» – тоже zły: zły numer, zły autobus. Сердиться на кого-то – być złym na: zły na brata.',
      'Zły is also “the wrong one”: zły numer, the wrong number. And angry with somebody is zły na: zły na brata.',
    ]
  ),
  ostatni: page(
    [
      'Po nim nie ma już żadnego.',
      'Тот, после которого больше ничего нет. А ещё – недавний: ostatni weekend.',
      'The one with nothing after it. Also the most recent: ostatni weekend.',
    ],
    [
      ['*ostatni* pociąg', 'последний поезд', 'the last train'],
      ['w *ostatniej* chwili', 'в последний момент', 'at the last moment'],
      ['*ostatnia* szansa', 'последний шанс', 'the last chance'],
      ['w *ostatnich* latach', 'в последние годы', 'in recent years'],
      ['na *ostatnim* piętrze', 'на последнем этаже', 'on the top floor'],
    ],
    [
      [
        'Kto wyjdzie *ostatni*, niech zgasi światło.',
        'Кто выйдет последним, пусть погасит свет.',
        'Whoever leaves last, please turn off the light.',
      ],
      [
        'Teodor pakuje się w *ostatniej* chwili, czyli tydzień przed wyjazdem.',
        'Теодор собирает вещи в последний момент, то есть за неделю до отъезда.',
        'Teodor packs at the last minute, that is, a week before departure.',
      ],
      [
        'W *ostatnią* sobotę miesiąca targ jest czynny do południa.',
        'В последнюю субботу месяца рынок работает до полудня.',
        'On the last Saturday of the month the market is open until noon.',
      ],
    ],
    [
      ['po raz *ostatni*', 'в последний раз', 'for the last time'],
      ['*ostatni* krzyk mody', 'последний писк моды', 'the latest fashion'],
    ],
    [
      '«В последнее время» – ostatnio: ostatnio źle śpię.',
      'The adverb ostatnio means “lately”: ostatnio źle śpię. And ostatni weekend is the one that has just gone.',
    ]
  ),
  więcej: page(
    [
      'Większa ilość niż teraz albo niż u kogoś innego.',
      'Сравнительная степень от dużo: в большем количестве.',
      'The comparative of dużo: a larger amount or number.',
    ],
    [
      ['*więcej* czasu', 'больше времени', 'more time'],
      ['coraz *więcej* ludzi', 'всё больше людей', 'more and more people'],
      [
        'nie mam nic *więcej* do dodania',
        'мне больше нечего добавить',
        'I have nothing more to add',
      ],
      ['*więcej* niż sto złotych', 'больше ста злотых', 'more than a hundred zlotys'],
      ['nigdy *więcej*', 'никогда больше', 'never again'],
    ],
    [
      [
        'Czy mogę prosić o *więcej* czasu na odpowiedź?',
        'Можно попросить побольше времени на ответ?',
        'Could I have more time to answer, please?',
      ],
      [
        'Dzejson wypił dwie kawy, poprosił o *więcej* i zamiótł całą ulicę.',
        'Джейсон выпил два кофе, попросил ещё и подмёл всю улицу.',
        'Dzejson drank two coffees, asked for more and swept the whole street.',
      ],
      [
        'W tym roku mamy *więcej* dyń niż pomysłów na dynię.',
        'В этом году у нас больше тыкв, чем идей, что с ними делать.',
        'This year we have more pumpkins than ideas for pumpkin.',
      ],
    ],
    [
      ['mniej *więcej*', 'приблизительно', 'more or less'],
      ['co *więcej*', 'более того', 'what is more'],
      ['trochę *więcej*', 'немного больше', 'a little more'],
    ],
    [
      '«Больше не живу» – już nie mieszkam. А перед прилагательным – bardziej: bardziej zmęczony, не więcej zmęczony.',
      '“Not any more” is już nie: już tu nie mieszkam. And before an adjective “more” is bardziej: bardziej zmęczony.',
    ]
  ),
  stary: page(
    [
      'Ma wiele lat albo jest z dawnych czasów.',
      'Которому много лет или который давно есть.',
      'Having many years behind it, or known for a long time.',
    ],
    [
      ['*stary* dom', 'старый дом', 'an old house'],
      ['*stara* przyjaciółka', 'давняя подруга', 'an old friend'],
      ['w *starym* mieszkaniu', 'в старой квартире', 'in the old flat'],
      ['*starszy* brat', 'старший брат', 'an older brother'],
      ['*stare* zdjęcia', 'старые фотографии', 'old photos'],
    ],
    [
      [
        'Przy odbiorze nowego dowodu trzeba oddać *stary*.',
        'Получая новое удостоверение личности, нужно сдать старое.',
        'When you collect your new ID card, you have to hand in the old one.',
      ],
      [
        '*Stary* przepis babci mówi: piecz, aż przyjdą sąsiedzi.',
        'Старый бабушкин рецепт гласит: пеки, пока не придут соседи.',
        'Grandma’s old recipe says: bake until the neighbours turn up.',
      ],
      [
        'Mój *starszy* brat jest silniejszy, ale ja szybciej biegam do lodówki.',
        'Мой старший брат сильнее, зато я быстрее бегаю к холодильнику.',
        'My older brother is stronger, but I’m quicker to the fridge.',
      ],
    ],
    [
      ['*stare* miasto', 'старый город', 'the old town'],
      ['*starszy* pan', 'пожилой мужчина', 'an elderly gentleman'],
      ['po *staremu*', 'по-старому, как раньше', 'the same as before'],
    ],
    [
      'О пожилом человеке вежливо – starszy: starszy pan. Stary о людях звучит грубо.',
      'Of people starszy is politer: starsza pani is an elderly lady, while stara pani sounds blunt.',
    ]
  ),
  sposób: page(
    [
      'To, jak coś robisz, żeby się udało.',
      'То, как что-то делают, чтобы получилось.',
      'The way you do something so that it works.',
    ],
    [
      ['znam lepszy *sposób*', 'я знаю способ получше', 'I know a better way'],
      ['w ten *sposób*', 'таким образом', 'this way, like this'],
      ['innego *sposobu* nie ma', 'другого способа нет', 'there’s no other way'],
      ['różne *sposoby* płatności', 'разные способы оплаты', 'various methods of payment'],
      ['domowymi *sposobami*', 'домашними средствами', 'with home remedies'],
    ],
    [
      [
        'Jest tylko jeden *sposób*, żeby to sprawdzić: zadzwonić i zapytać.',
        'Есть только один способ это проверить: позвонить и спросить.',
        'There’s only one way to find out: call and ask.',
      ],
      [
        'Szarlotka ma *sposób* na zły dzień: sernik i nikogo w kuchni.',
        'У Шарлотки есть средство от плохого дня: чизкейк и никого на кухне.',
        'Szarlotka has a cure for a bad day: cheesecake and nobody in the kitchen.',
      ],
      [
        'Próbowaliśmy wszystkich *sposobów*, a drukarka zaczęła działać, kiedy wyszliśmy na obiad.',
        'Мы перепробовали все способы, а принтер заработал, когда мы ушли на обед.',
        'We tried everything, and the printer started working when we went out for lunch.',
      ],
    ],
    [
      ['w jaki *sposób*?', 'каким образом?', 'in what way?'],
      ['w podobny *sposób*', 'похожим образом', 'in a similar way'],
      ['*sposób* bycia', 'манера держаться', 'one’s manner'],
    ],
    [
      '«Таким образом» – w ten sposób, с винительным, а не w tym sposobie.',
      '“In this way” is w ten sposób, with the accusative, not w tym sposobie.',
    ]
  ),
  wszyscy: page(
    [
      'Każda osoba w grupie, bez wyjątku.',
      'Каждый человек в группе, без исключения. О вещах – wszystkie или wszystko.',
      'Every person in the group. For things it’s wszystkie or wszystko.',
    ],
    [
      ['*wszyscy* wiedzą', 'все знают', 'everybody knows'],
      ['dla *wszystkich*', 'для всех', 'for everybody'],
      ['powiedz *wszystkim*', 'скажи всем', 'tell everybody'],
      ['porozmawiaj ze *wszystkimi*', 'поговори со всеми', 'talk to everybody'],
      ['*wszyscy* moi znajomi', 'все мои знакомые', 'all my friends'],
    ],
    [
      [
        'Proszę *wszystkich* o zajęcie miejsc, zaczynamy.',
        'Прошу всех занять места, мы начинаем.',
        'Please take your seats, everybody, we’re starting.',
      ],
      [
        'Przy torcie byli *wszyscy*, przy zmywaniu zostałam ja.',
        'За тортом сидели все, мыть посуду осталась я.',
        'Everybody was there for the cake. For the washing-up there was me.',
      ],
      [
        'Bociana zadedykowała arię *wszystkim*, którzy wyłączyli telefony, czyli pierwszemu rzędowi.',
        'Бочана посвятила арию всем, кто выключил телефоны, то есть первому ряду.',
        'Bociana dedicated the aria to everybody who had switched off their phones, that is, the front row.',
      ],
    ],
    [
      ['*wszyscy* razem', 'все вместе', 'all together'],
      ['*wszyscy* bez wyjątku', 'все без исключения', 'everybody without exception'],
    ],
    [
      'Wszyscy – если есть хоть один мужчина: wszyscy goście. О женщинах, детях и вещах – wszystkie: wszystkie dzieci.',
      'Wszyscy needs at least one man in the group: wszyscy goście. Women, children and things are wszystkie: wszystkie dzieci.',
    ]
  ),
  potrzebować: page(
    [
      'Nie móc obejść się bez czegoś.',
      'Когда без чего-то не обойтись. Чего? – родительный: potrzebuję pomocy.',
      'To be unable to do without something. It takes the genitive: potrzebuję pomocy.',
    ],
    [
      ['*potrzebuję* pomocy', 'мне нужна помощь', 'I need help'],
      ['czego *potrzebujesz*?', 'что тебе нужно?', 'what do you need?'],
      ['nie *potrzebujemy* samochodu', 'машина нам не нужна', 'we don’t need a car'],
      ['*potrzebowała* ciszy', 'ей нужна была тишина', 'she needed quiet'],
      ['będę cię *potrzebować*', 'ты мне понадобишься', 'I’ll need you'],
    ],
    [
      [
        'Dzień dobry, *potrzebuję* zaświadczenia o zatrudnieniu.',
        'Здравствуйте, мне нужна справка с работы.',
        'Hello, I need a certificate of employment.',
      ],
      [
        'Kwiaty *potrzebują* wody i światła, a ten w kącie jeszcze komplementów.',
        'Цветам нужны вода и свет, а тому, что в углу, ещё и комплименты.',
        'Plants need water and light, and the one in the corner needs compliments too.',
      ],
      [
        'Dzejson *potrzebował* godziny, żeby się uczesać, i sekundy, żeby założyć kask.',
        'Джейсону понадобился час, чтобы причесаться, и секунда, чтобы надеть шлем.',
        'Dzejson needed an hour to do his hair and a second to put on his helmet.',
      ],
    ],
    [
      ['*potrzebować* czasu', 'нуждаться во времени', 'to need time'],
      ['*potrzebować* odpoczynku', 'нуждаться в отдыхе', 'to need a rest'],
    ],
    [
      '«Мне нужна вода» – potrzebuję wody, с родительным. А перед глаголом – muszę: muszę iść.',
      'It takes the genitive: potrzebuję wody. Before a verb use muszę: “I need to go” is muszę iść.',
    ]
  ),
  lubić: page(
    [
      'Coś albo ktoś sprawia ci przyjemność.',
      'Когда вещь или человек приятны. Что? – винительный, с отрицанием – родительный.',
      'To find something or somebody pleasant. With nie it takes the genitive: nie lubię zimy.',
    ],
    [
      ['*lubię* gotować', 'я люблю готовить', 'I like cooking'],
      ['*lubisz* swoją pracę?', 'тебе нравится твоя работа?', 'do you like your job?'],
      ['nie *lubimy* pośpiechu', 'мы не любим спешки', 'we don’t like rushing'],
      ['*polubił* nową szkołę', 'ему понравилась новая школа', 'he has taken to his new school'],
      ['oni się *lubią*', 'они друг другу нравятся', 'they like each other'],
    ],
    [
      [
        '*Lubię* tę kawiarnię, bo można tu spokojnie porozmawiać.',
        'Мне нравится это кафе: здесь можно спокойно поговорить.',
        'I like this café because you can talk here in peace.',
      ],
      [
        'Nie *lubiłam* szpinaku, dopóki nie poznałam brukselki.',
        'Я не любила шпинат, пока не познакомилась с брюссельской капустой.',
        'I didn’t like spinach until I met Brussels sprouts.',
      ],
      [
        'Pan Rudek *lubi* gości, zwłaszcza w chwili, gdy zakładają buty.',
        'Рудек любит гостей, особенно в ту минуту, когда они обуваются.',
        'Rudek likes guests, especially at the moment when they’re putting their shoes on.',
      ],
    ],
    [
      ['*lubić* słodycze', 'любить сладкое', 'to have a sweet tooth'],
      ['*lubić* się z kimś', 'быть с кем-то в хороших отношениях', 'to get on well with somebody'],
      [
        '*polubić* kogoś od razu',
        'сразу проникнуться симпатией',
        'to take to somebody straight away',
      ],
    ],
    [
      'О еде и занятиях – lubię. А lubię cię – это дружеская симпатия, до kocham cię ещё далеко.',
      'Lubię is “like”, kocham is “love”. Lubię cię is friendship, not a declaration of love.',
    ]
  ),
  żyć: page(
    [
      'Być na świecie: oddychać, jeść, starzeć się.',
      'Быть живым. Или вести какую-то жизнь: żyć spokojnie.',
      'To be alive, or to lead a certain kind of life: żyć spokojnie.',
    ],
    [
      ['*żyć* spokojnie', 'жить спокойно', 'to live quietly'],
      ['prababcia jeszcze *żyje*', 'прабабушка ещё жива', 'my great-grandmother is still alive'],
      ['*żyją* z turystyki', 'они живут за счёт туризма', 'they make a living from tourism'],
      ['*żyliśmy* bez telewizora', 'мы жили без телевизора', 'we lived without a TV'],
      [
        'jak ci się *żyje* w Polsce?',
        'как тебе живётся в Польше?',
        'how do you like life in Poland?',
      ],
    ],
    [
      [
        'Nie umiem *żyć* bez kawy, ale bez poniedziałków bardzo chętnie.',
        'Я не могу жить без кофе, а вот без понедельников – с большим удовольствием.',
        'I can’t live without coffee, but without Mondays, gladly.',
      ],
      [
        'W tym lesie *żyją* dziki i sarny, proszę trzymać psa na smyczy.',
        'В этом лесу живут кабаны и косули, держите собаку на поводке.',
        'Wild boar and deer live in this forest, please keep your dog on a lead.',
      ],
      [
        'Karolina *żyje* w biegu i nawet kanapki je w windzie.',
        'Каролина живёт на бегу и даже бутерброды ест в лифте.',
        'Karolina lives life on the run and even eats her sandwiches in the lift.',
      ],
    ],
    [
      ['*żyć* własnym życiem', 'жить своей жизнью', 'to live one’s own life'],
      ['*żyć* z kimś w zgodzie', 'жить с кем-то в мире', 'to get along with somebody'],
    ],
    [
      'Жить в городе, на улице – mieszkać: mieszkam w Krakowie. Żyję – «я жив» или «веду какую-то жизнь».',
      'For an address use mieszkać: mieszkam w Krakowie. Żyję means “I’m alive” or “I lead a life”.',
    ]
  ),
  miasto: page(
    [
      'Miejsce większe niż wieś: ulice, sklepy, urzędy, dużo ludzi.',
      'Не деревня: улицы, магазины, учреждения и много людей.',
      'Bigger than a village: streets, shops, offices and lots of people.',
    ],
    [
      ['centrum *miasta*', 'центр города', 'the city centre'],
      ['mieszkam w dużym *mieście*', 'я живу в большом городе', 'I live in a big city'],
      ['wyjść na *miasto*', 'выйти в город (погулять)', 'to go out in town'],
      ['dom za *miastem*', 'дом за городом', 'a house outside the town'],
      ['plany polskich *miast*', 'планы польских городов', 'maps of Polish cities'],
    ],
    [
      [
        'Do centrum *miasta* najszybciej dojedzie pani tramwajem.',
        'До центра города быстрее всего доехать на трамвае.',
        'The quickest way to the city centre is by tram.',
      ],
      [
        'W lipcu pół *miasta* wyjeżdża nad morze, żeby odpocząć od drugiej połowy.',
        'В июле полгорода уезжает на море, чтобы отдохнуть от другой половины.',
        'In July half the city leaves for the seaside to get a rest from the other half.',
      ],
      [
        'Kraków to *miasto*, w którym nawet gołębie pozują do zdjęć.',
        'Краков – это город, где даже голуби позируют для фотографий.',
        'Kraków is a city where even the pigeons pose for photos.',
      ],
    ],
    [
      ['rodzinne *miasto*', 'родной город', 'one’s home town'],
      ['*miasto* wojewódzkie', 'центр воеводства', 'the capital of a province'],
    ],
    [
      '«В городе» – w mieście. А na mieście – «где-то вне дома»: jemy na mieście, едим в кафе.',
      'W mieście is in the city. Na mieście is “out”: jemy na mieście, we’re eating out.',
    ]
  ),
  rodzina: page(
    [
      'Rodzice, dzieci, dziadkowie i inni krewni.',
      'Родители, дети, бабушки, дедушки и остальные родственники.',
      'Parents, children, grandparents and other relatives.',
    ],
    [
      ['moja *rodzina*', 'моя семья', 'my family'],
      ['obiad z *rodziną*', 'обед с семьёй', 'lunch with the family'],
      ['zdjęcie *rodziny*', 'фотография семьи', 'a photo of the family'],
      ['opowiedz o swojej *rodzinie*', 'расскажи о своей семье', 'tell me about your family'],
      ['założyć *rodzinę*', 'создать семью', 'to start a family'],
    ],
    [
      [
        'Mam *rodzinę* w Poznaniu, więc tam spędzam święta.',
        'У меня в Познани родственники, поэтому праздники я провожу там.',
        'I have family in Poznań, so I spend the holidays there.',
      ],
      [
        'Przy remoncie pomagała cała *rodzina*, dlatego trwał dwa razy dłużej.',
        'С ремонтом помогала вся семья, поэтому он длился вдвое дольше.',
        'The whole family helped with the renovation, so it took twice as long.',
      ],
      [
        'Na liście gości jest bliska *rodzina*, dalsza i ta, która przychodzi tylko na tort.',
        'В списке гостей близкая родня, дальняя и та, что приходит только на торт.',
        'The guest list includes close family, distant family and the ones who only come for the cake.',
      ],
    ],
    [
      ['najbliższa *rodzina*', 'ближайшие родственники', 'immediate family'],
      ['głowa *rodziny*', 'глава семьи', 'the head of the family'],
      ['przyjaciel *rodziny*', 'друг семьи', 'a friend of the family'],
    ],
    [
      'Rodzina – это семья и родня, а не «родина». Родина – ojczyzna.',
      'It covers relatives too: mam rodzinę w Gdańsku means that relatives of mine live there.',
    ]
  ),
  pracować: page(
    [
      'Robić coś, za co dostaje się pieniądze, albo po prostu coś trudnego.',
      'Делать дело, обычно за деньги. О двигателе – быть включённым: silnik pracuje.',
      'To do a job, usually for money. An engine does it too: silnik pracuje, the engine is running.',
    ],
    [
      ['gdzie *pracujesz*?', 'где ты работаешь?', 'where do you work?'],
      ['*pracuję* jako kucharz', 'я работаю поваром', 'I work as a cook'],
      ['*pracowała* w szkole', 'она работала в школе', 'she worked in a school'],
      ['*pracujemy* nad tym', 'мы над этим работаем', 'we’re working on it'],
      ['muszę jeszcze *popracować*', 'мне надо ещё поработать', 'I have some more work to do'],
    ],
    [
      [
        'W tym tygodniu *pracuję* na drugą zmianę, od czternastej.',
        'На этой неделе я работаю во вторую смену, с двух.',
        'I’m on the second shift this week, from two in the afternoon.',
      ],
      [
        'Teodor *pracuje* nawet nad tym, żeby mniej pracować.',
        'Теодор работает даже над тем, чтобы меньше работать.',
        'Teodor is even working on working less.',
      ],
      [
        'Nowa pralka *pracuje* tak cicho, że trzy razy sprawdzałam, czy ją włączyłam.',
        'Новая стиральная машина работает так тихо, что я три раза проверяла, включила ли я её.',
        'The new washing machine runs so quietly that I checked three times whether I’d switched it on.',
      ],
    ],
    [
      ['*pracować* zdalnie', 'работать удалённо', 'to work remotely'],
      ['*pracować* na pół etatu', 'работать на полставки', 'to work part-time'],
    ],
    [
      'Телефон не работает – nie działa, магазин не работает – jest nieczynny. Pracować – прежде всего о людях.',
      'Pracować is mostly for people. If a phone doesn’t work, it nie działa.',
    ]
  ),
  kochać: page(
    [
      'Czuć do kogoś bardzo mocne, ciepłe uczucie.',
      'Испытывать к кому-то сильное тёплое чувство. О местах и занятиях – обожать: kocham góry.',
      'To feel deep affection for somebody. Of places and hobbies, to be mad about: kocham góry.',
    ],
    [
      ['*kocham* cię', 'я люблю тебя', 'I love you'],
      ['*kochamy* nasze miasto', 'мы любим наш город', 'we love our city'],
      ['*pokochał* to miejsce', 'он полюбил это место', 'he fell in love with the place'],
      ['oni się *kochają*', 'они любят друг друга', 'they love each other'],
      ['trudno go nie *kochać*', 'его трудно не любить', 'it’s hard not to love him'],
    ],
    [
      [
        'Nasza pani od geografii *kochała* góry i nauczyła nas po nich chodzić.',
        'Наша учительница географии любила горы и научила нас по ним ходить.',
        'Our geography teacher loved the mountains and taught us how to walk in them.',
      ],
      [
        'Rodzice *kochają* nas tak samo, tylko pies ma wyraźnego faworyta.',
        'Родители любят нас одинаково, только у собаки есть явный любимчик.',
        'Our parents love us all the same, only the dog has a clear favourite.',
      ],
      [
        'Bociana *kocha* kwiaty, szczególnie te rzucane na scenę.',
        'Бочана обожает цветы, особенно те, что летят на сцену.',
        'Bociana loves flowers, especially the ones thrown onto the stage.',
      ],
    ],
    [
      ['*kochać* całym sercem', 'любить всем сердцем', 'to love with all one’s heart'],
      ['*kochać* kogoś nad życie', 'любить больше жизни', 'to love somebody more than life itself'],
    ],
    [
      '«Люблю пиццу» обычно lubię pizzę: kocham – о людях и о больших чувствах.',
      'For food and habits Poles mostly say lubię or uwielbiam. Kocham is for people and big feelings.',
    ]
  ),
  dlatego: page(
    [
      'Łączy przyczynę ze skutkiem: najpierw powód, potem dlatego i skutek.',
      'Соединяет причину и следствие: сначала причина, потом dlatego и то, что вышло.',
      'It links a cause and its result: first the reason, then dlatego and what follows from it.',
    ],
    [
      ['*dlatego* dzwonię', 'поэтому я и звоню', 'that’s why I’m calling'],
      ['i *dlatego* tu jestem', 'и поэтому я здесь', 'and that’s why I’m here'],
      [
        'nie idę, *dlatego* że pada',
        'не иду, потому что идёт дождь',
        'I’m not going, because it’s raining',
      ],
      ['może *dlatego*', 'может быть, поэтому', 'maybe that’s why'],
    ],
    [
      [
        'Jutro jest święto, *dlatego* sklepy będą zamknięte.',
        'Завтра праздник, поэтому магазины будут закрыты.',
        'Tomorrow is a public holiday, so the shops will be closed.',
      ],
      [
        'Mapa była do góry nogami, *dlatego* zamiast nad morze trafiliśmy w góry.',
        'Карта была вверх ногами, поэтому вместо моря мы попали в горы.',
        'The map was upside down, so instead of the seaside we ended up in the mountains.',
      ],
      [
        'Dzwonek przeszkadzał panu Rudkowi, *dlatego* leży teraz w szufladzie.',
        'Звонок мешал Рудеку, поэтому теперь лежит в ящике стола.',
        'The doorbell bothered Rudek, so now it lives in a drawer.',
      ],
    ],
    [
      ['*dlatego* też', 'вот почему, поэтому', 'which is why'],
      ['między innymi *dlatego*', 'в том числе и поэтому', 'that’s one of the reasons why'],
    ],
    [
      'Dlatego – «поэтому», а dlatego że – «потому что»: маленькое że переворачивает смысл.',
      'Dlatego gives the result, dlatego że the reason: “that’s why” and “because”.',
    ]
  ),
  lub: page(
    [
      'To samo co albo. Lubią je instrukcje, przepisy i formularze.',
      'То же, что albo, но больше для письма: инструкции, рецепты, бланки.',
      'The same as albo, but more at home in writing: instructions, recipes, forms.',
    ],
    [
      ['kawa *lub* herbata w cenie', 'кофе или чай включены в стоимость', 'coffee or tea included'],
      [
        'telefonicznie *lub* mailem',
        'по телефону или по электронной почте',
        'by phone or by email',
      ],
      ['brat *lub* siostra', 'брат или сестра', 'a brother or sister'],
      ['dwa *lub* trzy razy dziennie', 'два или три раза в день', 'two or three times a day'],
    ],
    [
      [
        'Proszę mieć przy sobie paszport *lub* dowód osobisty.',
        'Имейте при себе паспорт или удостоверение личности.',
        'Please carry your passport or ID card.',
      ],
      [
        'Do ciasta dodaj jedno jajko *lub* dwa, jeśli kura miała dobry tydzień.',
        'Добавь в тесто одно яйцо или два, если у курицы была удачная неделя.',
        'Add one egg to the mixture, or two if the hen has had a good week.',
      ],
      [
        'Karnet na siłownię można oddać *lub* powiesić na lodówce jako wyrzut sumienia.',
        'Абонемент в спортзал можно вернуть или повесить на холодильник как укор совести.',
        'You can return your gym pass, or hang it on the fridge as a guilty reminder.',
      ],
    ],
    [
      ['mniej *lub* bardziej', 'более или менее', 'more or less'],
      ['jeden *lub* kilka', 'один или несколько', 'one or more'],
    ],
    [
      '«Или… или…» – albo… albo…: lub так не повторяют.',
      '“Either… or” is albo… albo. Lub is not repeated like that.',
    ]
  ),
  dostać: page(
    [
      'Ktoś ci coś dał albo przysłał i teraz to masz.',
      'Когда что-то дали или прислали и теперь это твоё.',
      'Somebody has given or sent it to you, and now you have it.',
    ],
    [
      ['*dostałam* podwyżkę', 'мне повысили зарплату', 'I got a pay rise'],
      ['kiedy *dostanę* odpowiedź?', 'когда я получу ответ?', 'when will I get an answer?'],
      [
        '*dostaję* sto maili dziennie',
        'я получаю сто писем в день',
        'I get a hundred emails a day',
      ],
      ['tu nic nie *dostaniesz*', 'здесь ничего не купишь', 'you won’t get anything here'],
      ['*dostał* kataru', 'у него начался насморк', 'he’s come down with a runny nose'],
    ],
    [
      [
        'Gdzie w niedzielę *dostanę* świeży chleb?',
        'Где в воскресенье можно купить свежий хлеб?',
        'Where can I get fresh bread on a Sunday?',
      ],
      [
        '*Dostałem* pismo z urzędu i nie wiem, o co chodzi.',
        'Мне пришло письмо из госучреждения, и я не понимаю, в чём дело.',
        'I’ve had an official letter and I don’t know what it’s about.',
      ],
      [
        'Profesor *dostał* nagrodę za pamięć do dat. Nie przyszedł, pomylił dzień.',
        'Профессор получил премию за память на даты. Он не пришёл: перепутал день.',
        'The professor won a prize for his memory for dates. He didn’t turn up, he’d got the day wrong.',
      ],
    ],
    [
      ['*dostać* pracę', 'получить работу', 'to get a job'],
      ['*dostać* mandat', 'получить штраф', 'to get a fine'],
      ['*dostać* się na studia', 'поступить в университет', 'to get into university'],
    ],
    [
      '«Достать с полки» – zdjąć, «достать из сумки» – wyjąć. Dostać – только «получить» или «раздобыть».',
      'Dostać się with się means “to get in” or “to get to”: dostać się na studia. And you “get” a cold in the genitive: dostać kataru.',
    ]
  ),
  przyjść: page(
    [
      'Dojść pieszo tam, gdzie ktoś jest albo czeka.',
      'Добраться пешком туда, где кто-то есть или ждёт.',
      'To reach, on foot, the place where somebody is or is waiting.',
    ],
    [
      ['*przyjdę* po pracy', 'я приду после работы', 'I’ll come after work'],
      ['*przyjdź* do nas', 'приходи к нам', 'come and see us'],
      ['paczka jeszcze nie *przyszła*', 'посылка ещё не пришла', 'the parcel hasn’t come yet'],
      ['*przychodzi* punktualnie', 'он приходит вовремя', 'he comes on time'],
      ['kto *przyszedł*?', 'кто пришёл?', 'who’s here?'],
    ],
    [
      [
        'Proszę *przyjść* na badanie dwadzieścia minut wcześniej.',
        'Придите на обследование на двадцать минут раньше.',
        'Please come for the test twenty minutes early.',
      ],
      [
        'Na próbę *przyszło* czterech tenorów i każdy myślał, że jest jedyny.',
        'На репетицию пришли четыре тенора, и каждый думал, что он единственный.',
        'Four tenors came to the rehearsal, and each thought he was the only one.',
      ],
      [
        'Do Dzejsona klienci *przychodzą* po fryzurę, a wychodzą z planem treningowym.',
        'К Джейсону клиенты приходят за стрижкой, а уходят с планом тренировок.',
        'Customers come to Dzejson for a haircut and leave with a training plan.',
      ],
    ],
    [
      ['*przyjść* na pomoc', 'прийти на помощь', 'to come to the rescue'],
      ['*przyjść* z wizytą', 'прийти в гости', 'to come to visit'],
      ['*przyjść* na czas', 'прийти вовремя', 'to arrive on time'],
    ],
    [
      'Поездом или машиной – przyjechać. А формы прошедшего неровные: przyszedł, przyszła, przyszli.',
      'By car, bus or train it’s przyjechać; przyjść is on foot. The past is irregular: przyszedł, przyszła, przyszli.',
    ]
  ),
  droga: page(
    [
      'Tym się jedzie albo idzie, żeby gdzieś dotrzeć.',
      'То, по чему едут или идут, и сам путь куда-то.',
      'What you travel along to get somewhere, and the journey itself.',
    ],
    [
      ['szeroka *droga*', 'широкая дорога', 'a wide road'],
      ['w *drodze* do pracy', 'по дороге на работу', 'on the way to work'],
      ['zapytać o *drogę*', 'спросить дорогу', 'to ask for directions'],
      ['remont *drogi*', 'ремонт дороги', 'roadworks'],
      ['iść tą samą *drogą*', 'идти той же дорогой', 'to take the same route'],
    ],
    [
      [
        'Jesteśmy już w *drodze*, będziemy u was za pół godziny.',
        'Мы уже в пути, будем у вас через полчаса.',
        'We’re on our way, we’ll be with you in half an hour.',
      ],
      [
        'Chciałem zapytać o *drogę*, ale owce też nie były stąd.',
        'Я хотел спросить дорогу, но овцы тоже были не местные.',
        'I wanted to ask for directions, but the sheep weren’t from round here either.',
      ],
      [
        '*Droga* do Zakopanego jest w sobotę zakorkowana, lepiej jechać pociągiem.',
        'Дорога в Закопане в субботу стоит в пробках, лучше ехать поездом.',
        'The road to Zakopane is jammed on Saturdays, it’s better to take the train.',
      ],
    ],
    [
      ['po *drodze*', 'по пути', 'on the way'],
      ['w połowie *drogi*', 'на полпути', 'halfway'],
      ['szczęśliwej *drogi*!', 'счастливого пути!', 'have a good trip!'],
    ],
    [
      'Droga – это и «дорогая»: droga sukienka, droga mamo.',
      'The same letters are also the adjective “dear, expensive”: droga sukienka, droga mamo.',
    ]
  ),
  nad: page(
    [
      'Wyżej niż coś albo tuż przy wodzie.',
      'Выше чего-то или на берегу. Где? – творительный, куда? – винительный.',
      'Higher than something, or on the shore. Where it is: instrumental; where you go: accusative.',
    ],
    [
      ['*nad* łóżkiem wisi obraz', 'над кроватью висит картина', 'there’s a picture over the bed'],
      ['jedziemy *nad* morze', 'мы едем на море', 'we’re going to the seaside'],
      ['spacer *nad* rzeką', 'прогулка у реки', 'a walk by the river'],
      ['pracuję *nad* projektem', 'я работаю над проектом', 'I’m working on a project'],
      ['*nad* ranem', 'под утро', 'in the small hours'],
    ],
    [
      [
        'Od godziny krążymy *nad* lotniskiem, bo na dole jest burza.',
        'Мы уже час кружим над аэропортом: внизу гроза.',
        'We’ve been circling above the airport for an hour, there’s a storm down there.',
      ],
      [
        '*Nad* biurkiem Teodora wisi kalendarz, a nad kalendarzem instrukcja, jak go powiesić.',
        'Над столом Теодора висит календарь, а над календарём – инструкция, как его повесить.',
        'Above Teodor’s desk hangs a calendar, and above the calendar the instructions for hanging it.',
      ],
      [
        'W weekend byliśmy *nad* jeziorem i widzieliśmy głównie plecy innych turystów.',
        'В выходные мы были на озере и видели в основном спины других туристов.',
        'At the weekend we were at the lake and mostly saw the backs of other tourists.',
      ],
    ],
    [
      ['miasto *nad* Wisłą', 'город на Висле', 'a city on the Vistula'],
      ['zastanawiać się *nad* czymś', 'раздумывать над чем-то', 'to think something over'],
    ],
    [
      'Отдых на море – nad morzem, на озере – nad jeziorem. А na morzu – уже в воде, на корабле.',
      'At the seaside is nad morzem; na morzu means out at sea. Going there takes the accusative: jadę nad morze.',
    ]
  ),
  zabić: page(
    [
      'Odebrać życie człowiekowi, zwierzęciu albo roślinie.',
      'Лишить жизни. Но бывает и мирно: zabijać czas – коротать время.',
      'To take a life. There’s a peaceful use too: zabijać czas, to kill time.',
    ],
    [
      ['mróz *zabił* kwiaty', 'мороз погубил цветы', 'the frost killed the flowers'],
      [
        'wysoka temperatura *zabija* bakterie',
        'высокая температура убивает бактерии',
        'high heat kills bacteria',
      ],
      ['*zabić* muchę', 'убить муху', 'to kill a fly'],
      [
        '*zabijaliśmy* czas grą w karty',
        'мы коротали время за картами',
        'we killed time playing cards',
      ],
    ],
    [
      [
        'Gotowanie przez kilka minut *zabija* większość bakterii.',
        'Кипячение в течение нескольких минут убивает большинство бактерий.',
        'Boiling for a few minutes kills most bacteria.',
      ],
      [
        'W czasie wojny bomby *zabiły* tu wielu mieszkańców, przypomina o tym tablica.',
        'Во время войны бомбы убили здесь многих жителей, об этом напоминает мемориальная доска.',
        'During the war bombs killed many of the people who lived here, as the plaque reminds us.',
      ],
      [
        'W poczekalni *zabijam* czas, czytając stare gazety o ogrodach.',
        'В приёмной я коротаю время за старыми журналами о садах.',
        'In the waiting room I kill time reading old gardening magazines.',
      ],
    ],
    [
      ['*zabijać* czas', 'убивать время', 'to kill time'],
      ['*zabić* zwierzę', 'убить животное', 'to kill an animal'],
    ],
    [
      '«Погиб в аварии» – zginął w wypadku. Zabić – когда убил кто-то или что-то.',
      '“He was killed in a crash” is zginął w wypadku. Zabić names who or what did it.',
    ]
  ),
  grać: page(
    [
      'Brać udział w grze albo robić muzykę na instrumencie.',
      'Участвовать в игре или исполнять музыку: grać w szachy, grać na gitarze.',
      'To take part in a game or to make music: grać w szachy, grać na gitarze.',
    ],
    [
      ['*grać* w szachy', 'играть в шахматы', 'to play chess'],
      ['*gram* na gitarze', 'я играю на гитаре', 'I play the guitar'],
      ['kto dziś *gra*?', 'кто сегодня играет?', 'who’s playing today?'],
      ['*zagraj* coś jeszcze', 'сыграй ещё что-нибудь', 'play something else'],
      ['*zagrała* w filmie', 'она сыграла в фильме', 'she was in a film'],
    ],
    [
      [
        'W niedzielę *gramy* w siatkówkę, brakuje nam jednej osoby.',
        'В воскресенье мы играем в волейбол, нам не хватает одного человека.',
        'We’re playing volleyball on Sunday and we’re one person short.',
      ],
      [
        'Nasz zespół *zagrał* na weselu cztery piosenki, z tego trzy te same.',
        'Наша группа сыграла на свадьбе четыре песни, из них три одинаковые.',
        'Our band played four songs at the wedding, three of them the same.',
      ],
      [
        'W teatrze szkolnym *grałam* drzewo i podobno szumiałam najlepiej.',
        'В школьном театре я играла дерево и, говорят, шумела лучше всех.',
        'I played a tree in the school play, and they say nobody rustled better.',
      ],
    ],
    [
      ['*grać* w karty', 'играть в карты', 'to play cards'],
      ['*grać* na czas', 'тянуть время', 'to play for time'],
      ['*grać* główną rolę', 'играть главную роль', 'to play the leading role'],
    ],
    [
      'Дети играют с куклами – bawią się. Grać – в игру по правилам, на инструменте или роль.',
      'Children with toys bawią się. Grać needs a game with rules, an instrument or a part.',
    ]
  ),
  trzy: page(
    [
      'Liczba między dwa a cztery.',
      'Число между двумя и четырьмя.',
      'The number between two and four.',
    ],
    [
      ['*trzy* książki', 'три книги', 'three books'],
      ['*trzech* kolegów', 'три приятеля', 'three friends'],
      ['za *trzy* dni', 'через три дня', 'in three days'],
      ['mieszkam z *trzema* kotami', 'я живу с тремя котами', 'I live with three cats'],
      ['powiedzieć *trzem* osobom', 'сказать троим', 'to tell three people'],
    ],
    [
      [
        'Proszę brać tabletkę *trzy* razy dziennie, po jedzeniu.',
        'Принимайте по таблетке три раза в день после еды.',
        'Take one tablet three times a day after meals.',
      ],
      [
        'Tort miał wystarczyć na *trzy* dni. Wystarczył na trzy minuty.',
        'Торта должно было хватить на три дня. Хватило на три минуты.',
        'The cake was meant to last three days. It lasted three minutes.',
      ],
      [
        'Po *trzech* dniach na kempingu wszyscy byliśmy już na ty.',
        'После трёх дней в кемпинге мы все уже были на «ты».',
        'After three days at the campsite we were all on first-name terms.',
      ],
    ],
    [
      ['*trzy* czwarte', 'три четверти', 'three quarters'],
      ['raz, dwa, *trzy*', 'раз, два, три', 'one, two, three'],
      ['co *trzy* miesiące', 'раз в три месяца', 'every three months'],
    ],
    [
      'О мужчинах – trzech, а глагол в единственном: trzy panie przyszły, но trzech panów przyszło.',
      'With men the number changes and the verb turns singular: trzy panie przyszły, but trzech panów przyszło.',
    ]
  ),
  wziąć: page(
    [
      'Złapać coś ręką albo mieć to ze sobą, kiedy się wychodzi.',
      'Рукой или с собой: лежало там, теперь у тебя.',
      'To get something into your hand, or to have it with you when you go.',
    ],
    [
      ['*weź* głęboki oddech', 'сделай глубокий вдох', 'take a deep breath'],
      ['*wziąłem* twój długopis', 'я взял твою ручку', 'I took your pen'],
      ['*wezmę* taksówkę', 'я возьму такси', 'I’ll take a taxi'],
      ['chcę *wziąć* dzień wolny', 'я хочу взять выходной', 'I want to take a day off'],
      ['*wzięli* ślub w maju', 'они поженились в мае', 'they got married in May'],
    ],
    [
      [
        '*Wezmę* te czerwone, czy można zapłacić kartą?',
        'Возьму эти, красные. Можно заплатить картой?',
        'I’ll take the red ones. Can I pay by card?',
      ],
      [
        'Teodor *wziął* na piknik koc, termos, mapę i plan ewakuacji.',
        'Теодор взял на пикник плед, термос, карту и план эвакуации.',
        'Teodor took a blanket, a thermos, a map and an evacuation plan to the picnic.',
      ],
      [
        'Kto *wziął* moją łyżeczkę? Herbata sama się nie zamiesza.',
        'Кто взял мою ложечку? Чай сам себя не размешает.',
        'Who’s taken my teaspoon? This tea won’t stir itself.',
      ],
    ],
    [
      ['*wziąć* prysznic', 'принять душ', 'to have a shower'],
      ['*wziąć* udział', 'принять участие', 'to take part'],
      ['*wziąć* się w garść', 'взять себя в руки', 'to pull oneself together'],
    ],
    [
      'Формы: wezmę, weźmiesz, wezmą, а в прошлом wziąłem, wzięła. «Wziąść» – ошибка, её делают и поляки.',
      'It is wziąć, not wziąść, a slip many Poles make too. The forms: wezmę, weźmiesz, in the past wziąłem, wzięła.',
    ]
  ),
  godzina: page(
    [
      'Sześćdziesiąt minut. Albo pora na zegarze.',
      'Шестьдесят минут. А ещё время на часах: która godzina?',
      'Sixty minutes. Also the time on the clock: która godzina?',
    ],
    [
      ['która *godzina*?', 'который час?', 'what time is it?'],
      ['za *godzinę*', 'через час', 'in an hour'],
      ['dwie *godziny* temu', 'два часа назад', 'two hours ago'],
      ['przed *godziną* ósmą', 'раньше восьми часов', 'before eight o’clock'],
      ['pięć *godzin* snu', 'пять часов сна', 'five hours’ sleep'],
    ],
    [
      [
        'O której *godzinie* odjeżdża ostatni pociąg?',
        'Во сколько отходит последний поезд?',
        'What time does the last train leave?',
      ],
      [
        'Od *godziny* szukamy wyjścia ze sklepu z meblami i mamy już trzy świeczki.',
        'Мы уже час ищем выход из мебельного магазина, и у нас уже три свечки.',
        'We’ve been looking for the way out of the furniture store for an hour, and we’ve already got three candles.',
      ],
      [
        'Między *godziną* trzynastą a piętnastą pan Rudek nie istnieje dla nikogo.',
        'С часу до трёх Рудека ни для кого не существует.',
        'Between one and three in the afternoon Rudek doesn’t exist for anybody.',
      ],
    ],
    [
      ['*godziny* otwarcia', 'часы работы', 'opening hours'],
      ['pół *godziny*', 'полчаса', 'half an hour'],
      ['*godziny* szczytu', 'часы пик', 'rush hour'],
    ],
    [
      '«В три часа» – o trzeciej, порядковое числительное. А trzy godziny – это сколько длится.',
      '“At three o’clock” is o trzeciej, an ordinal. Trzy godziny is how long something lasts.',
    ]
  ),
  ważny: page(
    [
      'Taki, o którym trzeba pamiętać. O bilecie: można go jeszcze używać.',
      'Значимый, о котором нельзя забыть. О билете и паспорте – ещё действует.',
      'It matters and mustn’t be forgotten. Of a ticket or passport: still valid.',
    ],
    [
      ['*ważna* rozmowa', 'важный разговор', 'an important conversation'],
      ['bilet *ważny* godzinę', 'билет действителен час', 'a ticket valid for an hour'],
      ['to nic *ważnego*', 'ничего важного', 'it’s nothing important'],
      ['w *ważnej* sprawie', 'по важному делу', 'on an important matter'],
      ['sen jest *ważniejszy*', 'сон важнее', 'sleep is more important'],
    ],
    [
      [
        'Proszę sprawdzić, czy paszport jest jeszcze *ważny*.',
        'Проверьте, действителен ли ещё паспорт.',
        'Please check whether your passport is still valid.',
      ],
      [
        'Zebranie było tak *ważne*, że nikt nie zapamiętał, o czym było.',
        'Собрание было таким важным, что никто не запомнил, о чём оно было.',
        'The meeting was so important that nobody remembers what it was about.',
      ],
      [
        '*Ważne* dokumenty trzymamy w pudełku po ciastkach, a ciastka w sejfie.',
        'Важные документы мы храним в коробке из-под печенья, а печенье – в сейфе.',
        'We keep the important documents in a biscuit tin, and the biscuits in the safe.',
      ],
    ],
    [
      ['*ważna* data', 'важная дата', 'an important date'],
      ['*ważny* do końca roku', 'действителен до конца года', 'valid until the end of the year'],
      ['co *ważne*', 'что важно', 'importantly'],
    ],
    [
      'Bilet ważny – «действительный», а nieważny – «недействительный», а не «неважный».',
      'On tickets and documents ważny means valid and nieważny invalid: bilet ważny do niedzieli.',
    ]
  ),
  szkoła: page(
    [
      'Miejsce, gdzie dzieci mają lekcje, a nauczyciele cierpliwość.',
      'Место, где у детей уроки, а у учителей терпение.',
      'The place where children have lessons and teachers have patience.',
    ],
    [
      ['chodzić do *szkoły*', 'ходить в школу', 'to go to school'],
      ['dzieci są w *szkole*', 'дети в школе', 'the children are at school'],
      ['*szkoła* językowa', 'языковая школа', 'a language school'],
      ['spotkajmy się przed *szkołą*', 'встретимся у школы', 'let’s meet outside the school'],
      ['skończyć *szkołę*', 'окончить школу', 'to finish school'],
    ],
    [
      [
        'Zebranie rodziców w *szkole* jest w czwartek o siedemnastej.',
        'Родительское собрание в школе в четверг в пять вечера.',
        'The parents’ meeting at the school is on Thursday at five.',
      ],
      [
        'Swoją pierwszą fryzurę Dzejson zrobił w *szkole*, na matematyce, koledze z ławki.',
        'Свою первую стрижку Джейсон сделал в школе, на математике, соседу по парте.',
        'Dzejson gave his first haircut at school, in a maths lesson, to the boy next to him.',
      ],
      [
        '*Szkoła* muzyczna jest naprzeciwko, więc znam wszystkie gamy i wszystkie pomyłki.',
        'Музыкальная школа напротив, поэтому я знаю все гаммы и все ошибки.',
        'The music school is across the street, so I know all the scales and all the mistakes.',
      ],
    ],
    [
      ['*szkoła* podstawowa', 'основная школа (1–8 классы)', 'primary school'],
      ['*szkoła* średnia', 'старшая школа', 'secondary school'],
      ['*szkoła* jazdy', 'автошкола', 'a driving school'],
    ],
    [
      '«В школу» – do szkoły, с родительным, а «в школе» – w szkole.',
      'Going there is do szkoły, being there is w szkole. And “many schools” is wiele szkół, with ó.',
    ]
  ),
  słuchać: page(
    [
      'Zwracać uwagę na to, co ktoś mówi albo gra.',
      'Специально воспринимать звук: голос, музыку. С родительным: słucham radia.',
      'To pay attention to a sound, a voice or advice. It takes the genitive: słucham radia.',
    ],
    [
      ['*słucham* muzyki', 'я слушаю музыку', 'I’m listening to music'],
      ['*posłuchaj* mnie', 'послушай меня', 'listen to me'],
      ['nikt go nie *słucha*', 'его никто не слушает', 'nobody listens to him'],
      ['*słuchała* wiadomości', 'она слушала новости', 'she was listening to the news'],
      ['*słucham*?', 'алло? или: что-что?', 'hello? (on the phone); pardon?'],
    ],
    [
      [
        '*Słuchaj* lekarza, a nie komentarzy w internecie.',
        'Слушай врача, а не комментарии в интернете.',
        'Listen to your doctor, not to comments on the internet.',
      ],
      [
        'Pan Rudek *słucha* koncertu Bociany z zatyczkami w uszach i bardzo mu się podoba.',
        'Рудек слушает концерт Бочаны с берушами в ушах, и ему очень нравится.',
        'Rudek is listening to Bociana’s concert with earplugs in, and he’s enjoying it very much.',
      ],
      [
        '*Posłuchałam* rady kolegi i teraz mam tani, piękny i niedziałający telewizor.',
        'Я послушалась совета приятеля, и теперь у меня дешёвый, красивый и неработающий телевизор.',
        'I took a friend’s advice and now I have a cheap, beautiful television that doesn’t work.',
      ],
    ],
    [
      ['*słuchać* uważnie', 'слушать внимательно', 'to listen carefully'],
      ['*słuchać* rodziców', 'слушаться родителей', 'to do as one’s parents say'],
      ['*słuchać* podcastów', 'слушать подкасты', 'to listen to podcasts'],
    ],
    [
      'С родительным: słucham muzyki, а не muzykę. А «слышать» – słyszeć.',
      'It takes the genitive: słucham muzyki, not muzykę. And “to hear” is słyszeć.',
    ]
  ),
  ojciec: page(
    [
      'Mężczyzna, który ma dziecko. W domu mówi się tata.',
      'Мужчина, у которого есть ребёнок. Дома говорят tata.',
      'A man who has a child. At home people say tata.',
    ],
    [
      ['mój *ojciec*', 'мой отец', 'my father'],
      ['syn jest podobny do *ojca*', 'сын похож на отца', 'the son takes after his father'],
      ['powiedz *ojcu*', 'скажи отцу', 'tell your father'],
      ['rozmawiać z *ojcem*', 'говорить с отцом', 'to talk to one’s father'],
      [
        'spotkanie *ojców* z dziećmi',
        'встреча отцов с детьми',
        'a meeting for fathers and children',
      ],
    ],
    [
      [
        'W rubryce niżej proszę wpisać imię *ojca*.',
        'В графе ниже впишите имя отца.',
        'Please enter your father’s name in the box below.',
      ],
      [
        'Po *ojcu* mam poczucie humoru, a po mamie rozsądek, żeby go nie używać.',
        'От отца у меня чувство юмора, а от мамы – здравый смысл, чтобы им не пользоваться.',
        'I get my sense of humour from my father, and from my mother the good sense not to use it.',
      ],
      [
        'Kolega z pracy został *ojcem* i umie teraz spać na stojąco.',
        'Коллега стал отцом и теперь умеет спать стоя.',
        'A colleague has become a father and can now sleep standing up.',
      ],
    ],
    [
      ['Dzień *Ojca*', 'День отца', 'Father’s Day'],
      ['*ojciec* chrzestny', 'крёстный отец', 'a godfather'],
      ['zostać *ojcem*', 'стать отцом', 'to become a father'],
    ],
    [
      'Дательный – ojcu, а не ojcowi: powiedz ojcu. И беглое ie: ojciec, но ojca.',
      'The dative is ojcu, not ojcowi: powiedz ojcu. And the ie drops out: ojciec, but ojca.',
    ]
  ),
  jechać: page(
    [
      'Być w drodze samochodem, pociągiem albo rowerem.',
      'Перемещаться на транспорте. На чём? – творительный без предлога: pociągiem.',
      'To travel by car, train or bike. The vehicle is in the instrumental: jadę pociągiem.',
    ],
    [
      ['*jadę* autobusem', 'я еду на автобусе', 'I’m going by bus'],
      ['dokąd *jedziecie*?', 'куда вы едете?', 'where are you going?'],
      ['*pojedźmy* nad morze', 'поехали на море', 'let’s go to the seaside'],
      ['*pojechał* na lotnisko', 'он поехал в аэропорт', 'he’s gone to the airport'],
      ['*jedź* prosto', 'поезжай прямо', 'drive straight on'],
    ],
    [
      [
        'Czy ten tramwaj *jedzie* do centrum?',
        'Этот трамвай идёт в центр?',
        'Does this tram go to the centre?',
      ],
      [
        'Profesor *pojechał* na konferencję do Torunia. Czekają na niego w Łodzi.',
        'Профессор поехал на конференцию в Торунь. Ждут его в Лодзи.',
        'The professor has gone to a conference in Toruń. They’re expecting him in Łódź.',
      ],
      [
        'W tym roku *jedziemy* pod namiot, bo dzieci jeszcze nie wiedzą, co to hotel.',
        'В этом году мы едем с палаткой: дети ещё не знают, что такое отель.',
        'We’re going camping this year, as the children don’t know yet what a hotel is.',
      ],
    ],
    [
      ['*jechać* na wakacje', 'ехать в отпуск, на каникулы', 'to go on holiday'],
      ['*jechać* rowerem', 'ехать на велосипеде', 'to cycle'],
      ['*jechać* na gapę', 'ехать зайцем', 'to travel without a ticket'],
    ],
    [
      '«На автобусе» – autobusem, без na. А «езжу каждый день» – jeżdżę: codziennie jeżdżę autobusem.',
      'No preposition: jadę autobusem. And for regular trips it’s jeżdżę: codziennie jeżdżę autobusem.',
    ]
  ),
  dziś: page(
    [
      'Tego dnia, który teraz trwa.',
      'В этот день. То же, что dzisiaj, только короче.',
      'On this day. The same as dzisiaj, only shorter.',
    ],
    [
      ['*dziś* wieczorem', 'сегодня вечером', 'tonight'],
      ['na *dziś* wystarczy', 'на сегодня хватит', 'that’s enough for today'],
      [
        'od *dziś* nie jem słodyczy',
        'с сегодняшнего дня я не ем сладкого',
        'no more sweets from today',
      ],
      ['*dziś* rano padało', 'сегодня утром шёл дождь', 'it rained this morning'],
      ['co *dziś* robisz?', 'что ты сегодня делаешь?', 'what are you doing today?'],
    ],
    [
      [
        '*Dziś* przychodnia jest czynna do osiemnastej.',
        'Сегодня поликлиника открыта до шести вечера.',
        'The clinic is open until six today.',
      ],
      [
        'Obiecałam sobie, że posprzątam *dziś*. Na szczęście dziś trwa do północy.',
        'Я обещала себе убраться сегодня. К счастью, «сегодня» длится до полуночи.',
        'I promised myself I’d tidy up today. Luckily, today lasts until midnight.',
      ],
      [
        'Karolina zapowiedziała na *dziś* słońce i wróciła do domu w cudzej pelerynie.',
        'Каролина пообещала на сегодня солнце и вернулась домой в чужом дождевике.',
        'Karolina promised sunshine for today and came home in somebody else’s raincoat.',
      ],
    ],
    [
      ['do *dziś*', 'до сих пор, по сей день', 'to this day'],
      ['*dziś* albo jutro', 'сегодня или завтра', 'today or tomorrow'],
    ]
  ),
  zdjęcie: page(
    [
      'Obraz, który robi się telefonem albo aparatem.',
      'Картинка, которую делают телефоном или фотоаппаратом.',
      'A picture taken with a phone or a camera.',
    ],
    [
      ['zrobić *zdjęcie*', 'сфотографировать', 'to take a photo'],
      ['album ze *zdjęciami*', 'альбом с фотографиями', 'a photo album'],
      ['dwa *zdjęcia* do paszportu', 'две фотографии на паспорт', 'two passport photos'],
      ['kto jest na tym *zdjęciu*?', 'кто на этой фотографии?', 'who’s in this photo?'],
      ['sto *zdjęć* z wycieczki', 'сто фотографий из поездки', 'a hundred photos from the trip'],
    ],
    [
      [
        'Czy może mi pani zrobić *zdjęcie* na tle zamku?',
        'Вы не могли бы сфотографировать меня на фоне замка?',
        'Could you take a photo of me with the castle behind me?',
      ],
      [
        'Do nowego dowodu potrzebne jest aktualne *zdjęcie*, zrobione w ostatnim półroczu.',
        'Для нового удостоверения нужна свежая фотография, сделанная за последние полгода.',
        'For a new ID card you need a recent photo, taken within the last six months.',
      ],
      [
        'Na *zdjęciu* pokój był duży i jasny. Na miejscu był tylko drogi.',
        'На фотографии комната была большая и светлая. На деле – только дорогая.',
        'In the photo the room was big and bright. In real life it was just expensive.',
      ],
    ],
    [
      ['*zdjęcie* rentgenowskie', 'рентгеновский снимок', 'an X-ray'],
      ['*zdjęcie* grupowe', 'групповая фотография', 'a group photo'],
      ['*zdjęcia* do filmu', 'съёмки фильма', 'the shooting of a film'],
    ],
    [
      '«Снять, сфотографировать» – zrobić zdjęcie. А zdjąć – снять шапку или что-то с полки.',
      'You don’t take a photo, you make it: robić zdjęcie.',
    ]
  ),
  oczywiście: page(
    [
      'Mówisz tak, kiedy coś jest jasne dla wszystkich albo kiedy chętnie się zgadzasz.',
      'Так говорят, когда всё и так ясно или когда охотно соглашаются.',
      'You say it when something is clear to everybody, or when you gladly agree.',
    ],
    [
      ['*oczywiście*!', 'конечно!', 'of course!'],
      ['*oczywiście* nie', 'конечно нет', 'of course not'],
      ['*oczywiście*, że wiem', 'конечно, я знаю', 'of course I know'],
      ['on *oczywiście* się spóźnił', 'он, разумеется, опоздал', 'he was late, of course'],
    ],
    [
      [
        '*Oczywiście*, mogę pani pokazać inny rozmiar.',
        'Конечно, я могу показать вам другой размер.',
        'Of course, I can show you another size.',
      ],
      [
        'Kurier zadzwonił *oczywiście* w chwili, kiedy weszłam pod prysznic.',
        'Курьер позвонил, разумеется, в ту минуту, когда я зашла в душ.',
        'The courier rang, of course, just as I’d stepped into the shower.',
      ],
      [
        'Teodor *oczywiście* miał latarkę i drugą latarkę, żeby znaleźć pierwszą.',
        'У Теодора, разумеется, был фонарик и второй фонарик, чтобы искать первый.',
        'Teodor, of course, had a torch and a second torch for finding the first.',
      ],
    ],
    [
      ['tak, *oczywiście*', 'да, конечно', 'yes, of course'],
      ['ależ *oczywiście*!', 'ну конечно же!', 'but of course!'],
    ],
    [
      'Созвучное koniecznie – не «конечно», а «обязательно»: przyjdź koniecznie!',
      'Don’t mix it up with koniecznie, “without fail”: przyjdź koniecznie, be sure to come.',
    ]
  ),
  pamiętać: page(
    [
      'Mieć coś w głowie i nie zapomnieć.',
      'Держать в голове, не забывать. О чём-то – o: pamiętaj o kluczach.',
      'To keep something in your head and not forget. With o: pamiętaj o kluczach.',
    ],
    [
      ['nie *pamiętam*', 'я не помню', 'I don’t remember'],
      ['*pamiętaj* o mleku', 'не забудь про молоко', 'don’t forget the milk'],
      ['*pamiętasz* mnie?', 'ты меня помнишь?', 'do you remember me?'],
      ['*pamiętał* o urodzinach', 'он не забыл про день рождения', 'he remembered the birthday'],
      ['trzeba o tym *pamiętać*', 'об этом надо помнить', 'you have to keep that in mind'],
    ],
    [
      [
        'Nie *pamiętam* hasła, czy można je zmienić?',
        'Я не помню пароль, его можно сменить?',
        'I don’t remember my password, can I change it?',
      ],
      [
        'Dziadek *pamięta* wszystkie ceny masła od siedemdziesiątego drugiego roku.',
        'Дедушка помнит все цены на масло с семьдесят второго года.',
        'Grandad remembers every price of butter since 1972.',
      ],
      [
        'Profesor zawsze *pamięta*, że o czymś zapomniał, tylko nie wie o czym.',
        'Профессор всегда помнит, что о чём-то забыл, только не знает, о чём.',
        'The professor always remembers that he has forgotten something, he just doesn’t know what.',
      ],
    ],
    [
      ['*pamiętać* o terminie', 'помнить о сроке', 'to remember a deadline'],
      ['o ile dobrze *pamiętam*', 'если я правильно помню', 'if I remember correctly'],
      ['słabo *pamiętać*', 'плохо помнить', 'to remember only vaguely'],
    ],
    [
      '«Не забудь ключи» – pamiętaj o kluczach: o и предложный. А «запомнить» – zapamiętać.',
      'Pamiętaj o kluczach means “don’t forget the keys”. To commit to memory is zapamiętać.',
    ]
  ),
  pomoc: page(
    [
      'To, co robisz dla kogoś, komu jest trudno.',
      'То, что делают для человека, которому трудно.',
      'What you do for somebody who is in difficulty.',
    ],
    [
      ['prosić o *pomoc*', 'просить о помощи', 'to ask for help'],
      ['bez twojej *pomocy*', 'без твоей помощи', 'without your help'],
      ['z *pomocą* przyjaciół', 'с помощью друзей', 'with the help of friends'],
      ['pierwsza *pomoc*', 'первая помощь', 'first aid'],
      ['*pomoce* naukowe', 'учебные пособия', 'teaching aids'],
    ],
    [
      [
        'Jeśli ktoś zemdleje, wezwij *pomoc*, numer to sto dwanaście.',
        'Если кто-то упал в обморок, вызови помощь, номер – 112.',
        'If somebody faints, call for help, the number is 112.',
      ],
      [
        'Z *pomocą* nawigacji i dwóch kłótni dojechaliśmy na miejsce.',
        'С помощью навигатора и двух ссор мы добрались до места.',
        'With the help of the satnav and two arguments, we got there.',
      ],
      [
        'Dziękujemy za *pomoc* przy zbiórce, mamy dwa razy więcej niż rok temu.',
        'Спасибо за помощь со сбором: у нас вдвое больше, чем год назад.',
        'Thank you for helping with the collection, we have twice as much as last year.',
      ],
    ],
    [
      ['*pomoc* drogowa', 'техпомощь на дороге', 'roadside assistance'],
      ['*pomoc* lekarska', 'медицинская помощь', 'medical help'],
      ['za *pomocą* klucza', 'при помощи ключа', 'by means of a key'],
    ],
    [
      'На помощь! – кричат Pomocy! или Ratunku! А инструментом что-то делают za pomocą: za pomocą klucza.',
      'Shouted aloud, “help!” is Pomocy! or Ratunku! With a tool it’s za pomocą: za pomocą klucza.',
    ]
  ),
  niech: page(
    [
      'Tak prosisz albo życzysz, kiedy mówisz o nim, o niej albo o nich.',
      'Просьба, разрешение или пожелание о ком-то третьем. С pan и pani – вежливая просьба.',
      'A request, permission or wish about a third person. With pan or pani it’s a polite request.',
    ],
    [
      ['*niech* pan usiądzie', 'садитесь, пожалуйста', 'do sit down (to a man)'],
      ['*niech* wejdzie', 'пусть войдёт', 'let him come in'],
      ['*niech* dzieci śpią', 'пусть дети спят', 'let the children sleep'],
      ['*niech* będzie', 'ладно, пусть будет так', 'all right then'],
      ['*niech* pomyślę', 'дай подумать', 'let me think'],
    ],
    [
      [
        '*Niech* pani nie czeka, lekarz będzie dopiero po czternastej.',
        'Не ждите, врач будет только после двух.',
        'Don’t wait, the doctor won’t be in until after two.',
      ],
      [
        'Jeśli Dzejson jest taki silny, *niech* otworzy te chipsy.',
        'Если Джейсон такой сильный, пусть откроет эти чипсы.',
        'If Dzejson is so strong, let him open this bag of crisps.',
      ],
      [
        'Nie budźcie pana Rudka, *niech* dowie się o wyniku jutro.',
        'Не будите Рудека, пусть узнает счёт завтра.',
        'Don’t wake Rudek, let him hear the score tomorrow.',
      ],
    ],
    [
      ['*niech* żyje!', 'да здравствует!', 'long live!'],
      ['*niech* zgadnę', 'дай угадаю', 'let me guess'],
      ['*niech* ci będzie', 'ладно, будь по-твоему', 'have it your way'],
    ],
    [
      '«Давай пойдём» – chodźmy, без niech. А «дай подумать» – niech pomyślę.',
      '“Let’s go” is chodźmy, without niech. “Let me think” is niech pomyślę.',
    ]
  ),
  ile: page(
    [
      'Pytasz tak o liczbę, cenę albo ilość.',
      'Вопрос о числе, цене или количестве. Дальше – родительный: ile czasu?',
      'A question about a number, a price or an amount. The genitive follows: ile czasu?',
    ],
    [
      ['*ile* to kosztuje?', 'сколько это стоит?', 'how much is it?'],
      ['*ile* czasu mamy?', 'сколько у нас времени?', 'how much time have we got?'],
      ['*ilu* was jest?', 'сколько вас?', 'how many of you are there?'],
      [
        'z *iloma* osobami pracujesz?',
        'со сколькими людьми ты работаешь?',
        'how many people do you work with?',
      ],
      ['o *ile* wiem', 'насколько я знаю', 'as far as I know'],
    ],
    [
      [
        '*Ile* czasu zajmuje dojazd na lotnisko?',
        'Сколько времени занимает дорога до аэропорта?',
        'How long does it take to get to the airport?',
      ],
      [
        '*Ilu* inżynierów trzeba, żeby złożyć łóżko? U nas trzech i jedna ciocia.',
        'Сколько нужно инженеров, чтобы собрать кровать? У нас – трое и одна тётя.',
        'How many engineers does it take to put a bed together? In our case, three and one aunt.',
      ],
      [
        'Szarlotka wie, *ile* cukru dodać, ale nie powie, ile zjadła po drodze.',
        'Шарлотка знает, сколько сахара добавить, но не скажет, сколько съела по пути.',
        'Szarlotka knows how much sugar to add, but she won’t say how much she ate along the way.',
      ],
    ],
    [
      ['*ile* osób?', 'сколько человек?', 'how many people?'],
      ['*ile* się da', 'сколько получится, по максимуму', 'as much as possible'],
      ['*ile* trzeba', 'сколько нужно', 'as much as needed'],
    ],
    [
      'О мужчинах – ilu, об остальных – ile: ilu masz braci?, но ile masz sióstr?',
      'With men it’s ilu, otherwise ile: ilu masz braci?, but ile masz sióstr?',
    ]
  ),
  wtedy: page(
    [
      'W tamtym czasie albo: w takim przypadku.',
      'В то время или в таком случае: kiedy wrócisz, wtedy porozmawiamy.',
      'At that time, or in that case: kiedy wrócisz, wtedy porozmawiamy.',
    ],
    [
      ['mieszkałem *wtedy* w Łodzi', 'я тогда жил в Лодзи', 'I was living in Łódź at the time'],
      ['i co *wtedy*?', 'и что тогда?', 'and what then?'],
      ['*wtedy* zrozumiałam', 'тогда я и поняла', 'that was when I understood'],
      ['właśnie *wtedy*', 'именно тогда', 'just then'],
    ],
    [
      [
        'Zadzwoń, kiedy skończysz pracę, *wtedy* pojedziemy razem.',
        'Позвони, когда закончишь работу, тогда поедем вместе.',
        'Call me when you finish work, and then we’ll go together.',
      ],
      [
        'Kawa kosztowała *wtedy* grosze, ale trzeba było po nią długo stać.',
        'Кофе тогда стоил копейки, но за ним приходилось долго стоять.',
        'Coffee cost next to nothing then, but you had to queue for a long time to get it.',
      ],
      [
        'W połowie arii zgasło światło i *wtedy* publiczność zaczęła śpiewać z Bocianą.',
        'Посреди арии погас свет, и тут публика запела вместе с Бочаной.',
        'Halfway through the aria the lights went out, and that was when the audience began to sing along with Bociana.',
      ],
    ],
    [
      ['dopiero *wtedy*', 'только тогда', 'only then'],
      ['*wtedy*, kiedy…', 'тогда, когда…', 'at the time when…'],
    ],
    [
      '«Тогда» в смысле «раз так» – w takim razie: w takim razie chodźmy. А «затем» – potem.',
      '“Then” meaning “next” is potem: najpierw zupa, potem deser. And “then, in that case” is w takim razie.',
    ]
  ),
  pieniądze: page(
    [
      'Monety, banknoty i cyfry na koncie, którymi się płaci.',
      'Монеты, банкноты и цифры на счёте, которыми платят.',
      'Coins, notes and the figures in your account that you pay with.',
    ],
    [
      ['nie mam *pieniędzy*', 'у меня нет денег', 'I have no money'],
      ['zarabiać *pieniądze*', 'зарабатывать деньги', 'to earn money'],
      ['rozmawiać o *pieniądzach*', 'говорить о деньгах', 'to talk about money'],
      ['torba z *pieniędzmi*', 'сумка с деньгами', 'a bag of money'],
      ['szkoda *pieniędzy*', 'жалко денег', 'it’s a waste of money'],
    ],
    [
      [
        'Czy mogę prosić o zwrot *pieniędzy*? Mam paragon.',
        'Можно вернуть деньги? У меня есть чек.',
        'Could I have a refund, please? I have the receipt.',
      ],
      [
        '*Pieniądze* na wakacje trzymam w słowniku, bo tam nikt nie zagląda.',
        'Деньги на отпуск я храню в словаре: туда никто не заглядывает.',
        'I keep my holiday money in the dictionary, because nobody ever looks in there.',
      ],
      [
        '*Pieniędzmi* w naszej rodzinie zajmuje się córka. Ma osiem lat i kalkulator.',
        'Деньгами в нашей семье занимается дочка. Ей восемь лет, и у неё есть калькулятор.',
        'Our daughter handles the money in our family. She’s eight and has a calculator.',
      ],
    ],
    [
      ['wydawać *pieniądze*', 'тратить деньги', 'to spend money'],
      ['oszczędzać *pieniądze*', 'копить деньги', 'to save money'],
      ['za własne *pieniądze*', 'на свои деньги', 'with one’s own money'],
    ],
    [
      'Формы скачут: pieniędzy, pieniędzmi, но pieniądzom, o pieniądzach.',
      'It’s plural in Polish: pieniądze są, not jest. And the forms jump: pieniędzy, pieniędzmi, but o pieniądzach.',
    ]
  ),
  szybko: page(
    [
      'W krótkim czasie, z dużą prędkością.',
      'За короткое время, с большой скоростью. Сравнительная степень – szybciej.',
      'In a short time, at high speed. The comparative is szybciej.',
    ],
    [
      ['*szybko* chodzić', 'быстро ходить', 'to walk fast'],
      ['za *szybko* jedziesz', 'ты едешь слишком быстро', 'you’re driving too fast'],
      ['*szybko* się uczysz', 'ты быстро учишься', 'you’re a quick learner'],
      ['wracaj *szybko*', 'возвращайся скорее', 'hurry back'],
      ['jak *szybko* to minęło!', 'как быстро это прошло!', 'how quickly it went by!'],
    ],
    [
      [
        'Muszę *szybko* znaleźć lekarza, syn ma wysoką gorączkę.',
        'Мне нужно срочно найти врача, у сына высокая температура.',
        'I need to find a doctor quickly, my son has a high fever.',
      ],
      [
        'Pan Rudek zjadł zupę tak *szybko*, jakby miał potem coś do roboty.',
        'Рудек съел суп так быстро, как будто потом у него были дела.',
        'Rudek ate his soup so fast, as if he had something to do afterwards.',
      ],
      [
        'W lipcu jem lody bardzo *szybko*, bo inaczej zjada je moja koszula.',
        'В июле я ем мороженое очень быстро, иначе его съедает моя рубашка.',
        'In July I eat ice cream very fast, otherwise my shirt gets it.',
      ],
    ],
    [
      ['*szybko* i tanio', 'быстро и дёшево', 'quick and cheap'],
      ['dość *szybko*', 'довольно быстро', 'fairly quickly'],
    ],
    [
      '«Как можно скорее» – jak najszybciej: proszę odpisać jak najszybciej. А «скоро» – wkrótce или niedługo.',
      '“As soon as possible” is jak najszybciej: proszę odpisać jak najszybciej.',
    ]
  ),
};
