import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  wiek: page(
    [
      'Mówi, ile ktoś ma lat. A w historii to całe sto lat.',
      'Сколько человеку лет. А в истории это целых сто лет.',
      'How old somebody is. In history it’s a whole hundred years.',
    ],
    [
      ['w *wieku* trzech lat', 'в возрасте трёх лет', 'at the age of three'],
      ['dwudziesty pierwszy *wiek*', 'двадцать первый век', 'the twenty-first century'],
      ['mądrzejszy z *wiekiem*', 'с возрастом мудрее', 'wiser with age'],
      ['znane od *wieków*', 'известное испокон веков', 'known for centuries'],
      ['dzieci w różnym *wieku*', 'дети разного возраста', 'children of different ages'],
    ],
    [
      [
        'Zniżka zależy od *wieku*, proszę pokazać legitymację szkolną.',
        'Скидка зависит от возраста, покажите, пожалуйста, ученический билет.',
        'The discount depends on age, so please show a school ID.',
      ],
      [
        'Ten ratusz zbudowano w szesnastym *wieku*, a zegar spóźnia się od osiemnastego.',
        'Эту ратушу построили в шестнадцатом веке, а часы на ней отстают с восемнадцатого.',
        'This town hall was built in the sixteenth century, and its clock has been slow since the eighteenth.',
      ],
      [
        'Nikt nie pytał Bociany o *wiek*, ale na torcie zabrakło miejsca na świeczki.',
        'Никто не спрашивал Бочану о возрасте, но на торте не хватило места для свечек.',
        'Nobody asked Bociana her age, but there wasn’t enough room on the cake for the candles.',
      ],
    ],
    [
      ['*wiek* emerytalny', 'пенсионный возраст', 'retirement age'],
      ['osoba w podeszłym *wieku*', 'пожилой человек', 'an elderly person'],
      ['w średnim *wieku*', 'средних лет', 'middle-aged'],
    ],
    [
      'Wzrost – это рост, а не возраст. И важен порядок слов: w wieku dziesięciu lat – в десять лет, w dziesiątym wieku – в десятом веке.',
      'The order decides: w wieku dziesięciu lat is “at the age of ten”, w dziesiątym wieku is “in the tenth century”.',
    ]
  ),
  chwila: page(
    [
      'Bardzo krótki czas. Nikt nie wie, ile to dokładnie minut.',
      'Совсем короткое время. Сколько это в минутах, никто точно не скажет.',
      'A very short time. Nobody can tell you exactly how many minutes it is.',
    ],
    [
      ['za *chwilę* wracam', 'сейчас вернусь', 'I’ll be back in a moment'],
      ['był tu przed *chwilą*', 'он только что был здесь', 'he was here a moment ago'],
      ['ani *chwili* dłużej', 'ни минуты дольше', 'not a moment longer'],
      ['co *chwilę* dzwoni', 'звонит каждую минуту', 'keeps ringing every minute'],
      ['miłe *chwile*', 'приятные минуты', 'nice moments'],
    ],
    [
      [
        'W tej *chwili* nie mogę rozmawiać, oddzwonię po pracy.',
        'Сейчас не могу говорить, перезвоню после работы.',
        'I can’t talk right now, I’ll call you back after work.',
      ],
      [
        'Przed *chwilą* miałam okulary w ręku, a teraz szukają ich cztery osoby.',
        'Только что очки были у меня в руке, а теперь их ищут четыре человека.',
        'A moment ago my glasses were in my hand, and now four people are looking for them.',
      ],
      [
        'Po długim przemówieniu zapadła *chwila* ciszy, a potem ktoś zapytał o obiad.',
        'После длинной речи на минуту стало тихо, а потом кто-то спросил про обед.',
        'After the long speech there was a moment of silence, and then somebody asked about lunch.',
      ],
    ],
    [
      ['wolna *chwila*', 'свободная минутка', 'a free moment'],
      ['w ostatniej *chwili*', 'в последний момент', 'at the last moment'],
      ['od pierwszej *chwili*', 'с первой минуты', 'from the first moment'],
    ],
    [
      'Предлог меняет время: za chwilę – ещё только будет, przed chwilą – только что было.',
      'The preposition changes the time: za chwilę is still to come, przed chwilą has just been.',
    ]
  ),
  przedwczoraj: page(
    [
      'Dwa dni temu: jeśli dziś jest niedziela, to chodzi o piątek.',
      'Два дня назад: если сегодня воскресенье, то речь о пятнице.',
      'Two days ago: if today is Sunday, it means Friday.',
    ],
    [
      ['*przedwczoraj* wieczorem', 'позавчера вечером', 'the evening before last'],
      [
        'wróciła dopiero *przedwczoraj*',
        'она вернулась только позавчера',
        'she only got back the day before yesterday',
      ],
      [
        'od *przedwczoraj* nie ma prądu',
        'с позавчерашнего дня нет света',
        'the power has been off since the day before yesterday',
      ],
      [
        'widziałam go *przedwczoraj*',
        'я видела его позавчера',
        'I saw him the day before yesterday',
      ],
    ],
    [
      [
        '*Przedwczoraj* wysłałam panu dokumenty, czy już doszły?',
        'Позавчера я отправила вам документы, они уже дошли?',
        'I sent you the documents the day before yesterday. Have they arrived yet?',
      ],
      [
        'Zupa jest z *przedwczoraj*, ale Dzejson mówi, że dopiero teraz ma charakter.',
        'Суп позавчерашний, но Джейсон говорит, что только теперь у него появился характер.',
        'The soup is from the day before yesterday, but Dzejson says it’s only now got some character.',
      ],
      [
        'Jeszcze *przedwczoraj* kasztany były na drzewie, a dziś są w kieszeniach całej klasy.',
        'Ещё позавчера каштаны висели на дереве, а сегодня они в карманах у всего класса.',
        'Two days ago the chestnuts were still on the tree, and today they’re in the whole class’s pockets.',
      ],
    ],
    [
      ['jeszcze *przedwczoraj*', 'ещё позавчера', 'only the day before yesterday'],
      ['dopiero *przedwczoraj*', 'только позавчера', 'not until the day before yesterday'],
    ]
  ),
  wkrótce: page(
    [
      'W najbliższym czasie, ale bez dokładnej daty. W rozmowie częściej słychać „niedługo”.',
      'В ближайшее время, но без точной даты. В разговоре чаще скажут niedługo.',
      'In a short time, but with no exact date. In conversation people say niedługo more often.',
    ],
    [
      ['*wkrótce* wracamy', 'скоро вернёмся', 'we’ll be back soon'],
      ['*wkrótce* po ślubie', 'вскоре после свадьбы', 'soon after the wedding'],
      ['już *wkrótce* w kinach', 'скоро в кинотеатрах', 'coming soon to cinemas'],
      ['do zobaczenia *wkrótce*', 'до скорой встречи', 'see you soon'],
    ],
    [
      [
        '*Wkrótce* wyślemy państwu szczegóły na podany adres e-mail.',
        'Скоро мы пришлём вам подробности на указанную почту.',
        'We will soon send the details to the email address you gave us.',
      ],
      [
        'Pan Rudek ogłosił, że *wkrótce* się zdrzemnie, i poprosił miasto o współpracę.',
        'Рудек объявил, что вскоре вздремнёт, и попросил город о содействии.',
        'Rudek announced that he would soon take a nap and asked the city for its cooperation.',
      ],
      [
        'Zaczęłam biegać w poniedziałek, a *wkrótce* potem, czyli we wtorek, przestałam.',
        'Я начала бегать в понедельник, а вскоре, то есть во вторник, бросила.',
        'I took up running on Monday and gave it up soon afterwards, on Tuesday.',
      ],
    ],
    [
      ['*wkrótce* potem', 'вскоре после этого', 'soon afterwards'],
      ['jak się *wkrótce* okazało', 'как вскоре выяснилось', 'as it soon turned out'],
    ],
    [
      'Звучит как «вкратце», но значит «скоро». А «вкратце» – w skrócie или krótko mówiąc.',
      'Don’t mix up wkrótce, “soon”, with w skrócie, “in short”.',
    ]
  ),
  niedawno: page(
    [
      'Kilka dni albo tygodni temu: dobrze się to jeszcze pamięta.',
      'Несколько дней или недель назад: это ещё свежо в памяти.',
      'A few days or weeks ago: it’s still fresh in your memory.',
    ],
    [
      ['całkiem *niedawno*', 'совсем недавно', 'quite recently'],
      ['*niedawno* otwarta piekarnia', 'недавно открывшаяся пекарня', 'a recently opened bakery'],
      ['poznaliśmy się *niedawno*', 'мы познакомились недавно', 'we met not long ago'],
      ['*niedawno* skończyła studia', 'она недавно окончила университет', 'she graduated recently'],
    ],
    [
      [
        '*Niedawno* zmieniłam numer, zapisz sobie nowy.',
        'Я недавно сменила номер, запиши новый.',
        'I’ve recently changed my number, so write down the new one.',
      ],
      [
        'Jeszcze *niedawno* syn nie sięgał do klamki, a teraz sięga po moje kluczyki.',
        'Ещё недавно сын не доставал до дверной ручки, а теперь тянется за моими ключами от машины.',
        'Not long ago my son couldn’t reach the door handle, and now he reaches for my car keys.',
      ],
      [
        '*Niedawno* odkryłem, że telefon ma latarkę. Wcześniej schodziłem do piwnicy ze świeczką.',
        'Недавно я обнаружил, что в телефоне есть фонарик. Раньше я спускался в подвал со свечкой.',
        'I recently discovered that my phone has a torch. Before that I went down to the cellar with a candle.',
      ],
    ],
    [
      ['jeszcze *niedawno*', 'ещё недавно', 'until recently'],
      ['dopiero *niedawno*', 'лишь недавно', 'only recently'],
    ],
    [
      '«Я живу здесь недавно» – mieszkam tu od niedawna. А niedawno – о том, что произошло: niedawno się przeprowadziłam.',
      'Niedawno is for something that happened: niedawno kupiłam. For what still goes on, say od niedawna: mieszkam tu od niedawna.',
    ]
  ),
  wreszcie: page(
    [
      'Stało się to, na co ktoś długo czekał. Często słychać w tym radość albo ulgę.',
      'Случилось то, чего долго ждали. Часто в этом слове слышна радость или облегчение.',
      'What somebody has long been waiting for has happened. There’s often joy or relief in it.',
    ],
    [
      ['*wreszcie* w domu', 'наконец-то дома', 'home at last'],
      ['no, *wreszcie*!', 'ну наконец-то!', 'at last!'],
      ['*wreszcie* się wyspałam', 'я наконец-то выспалась', 'I’ve had enough sleep at last'],
      [
        'kiedy *wreszcie* przestanie padać?',
        'когда же наконец кончится дождь?',
        'when will it finally stop raining?',
      ],
      [
        'daj mi *wreszcie* spokój',
        'оставь же меня наконец в покое',
        'just leave me alone, will you',
      ],
    ],
    [
      [
        '*Wreszcie* naprawili windę i nie muszę nosić zakupów na szóste piętro.',
        'Наконец-то починили лифт, и мне не нужно таскать покупки на седьмой этаж.',
        'They’ve fixed the lift at last, so I don’t have to carry my shopping up to the sixth floor.',
      ],
      [
        'Profesor *wreszcie* zapamiętał hasło, więc system kazał mu je zmienić.',
        'Профессор наконец-то запомнил пароль, и система тут же велела его сменить.',
        'The professor has finally memorised his password, so the system told him to change it.',
      ],
      [
        '„Kiedy *wreszcie* dojedziemy?” – zapytało dziecko, zanim wyjechaliśmy z garażu.',
        '«Ну когда мы наконец приедем?» – спросил ребёнок, когда мы ещё не выехали из гаража.',
        '“When will we finally get there?” the child asked before we were out of the garage.',
      ],
    ],
    [
      ['*wreszcie* się udało', 'наконец-то получилось', 'it worked at last'],
      ['i *wreszcie* ostatnia sprawa', 'и, наконец, последнее', 'and finally, one last thing'],
    ]
  ),
  nagle: page(
    [
      'Szybko i bez ostrzeżenia, kiedy nikt się tego nie spodziewa.',
      'Быстро и без предупреждения, когда никто этого не ждёт.',
      'Quickly and without warning, when nobody expects it.',
    ],
    [
      ['*nagle* zgasło światło', 'вдруг погас свет', 'suddenly the lights went out'],
      ['*nagle* zrobiło się cicho', 'вдруг стало тихо', 'suddenly it went quiet'],
      ['tak *nagle* wyjechał', 'он так внезапно уехал', 'he left so suddenly'],
      ['pogoda *nagle* się zmieniła', 'погода внезапно изменилась', 'the weather changed suddenly'],
    ],
    [
      [
        'Proszę trzymać się poręczy, autobus może *nagle* zahamować.',
        'Держитесь за поручень, автобус может резко затормозить.',
        'Please hold on to the rail, the bus may brake suddenly.',
      ],
      [
        '*Nagle* wszyscy zaczęli stukać w klawiatury. To znaczy, że szefowa wyszła z windy.',
        'Вдруг все застучали по клавиатурам. Значит, начальница вышла из лифта.',
        'Suddenly everybody started typing. That means the boss has stepped out of the lift.',
      ],
      [
        'Dzieci od kwadransa siedziały cicho. *Nagle* zrozumiałam, że to zły znak.',
        'Дети уже четверть часа сидели тихо. Вдруг до меня дошло, что это плохой знак.',
        'The children had been quiet for a quarter of an hour. Suddenly I realised that it was a bad sign.',
      ],
    ],
    [
      ['aż tu *nagle*', 'и тут вдруг', 'when all of a sudden'],
      ['*nagle* i niespodziewanie', 'внезапно и неожиданно', 'suddenly and unexpectedly'],
    ],
    [
      'Nagle – не «нагло»: нагло по-польски bezczelnie. А «вдруг опоздаем?» – a co, jeśli się spóźnimy?',
      'Mind the letter: nagle is “suddenly”, nagłe is the adjective, “sudden”: nagłe zmiany, sudden changes.',
    ]
  ),
  ciągle: page(
    [
      'Bez przerwy albo bardzo często. Czasem znaczy też „nadal”: ciągle czekam.',
      'Без перерыва или очень часто. А ещё «до сих пор»: ciągle czekam.',
      'Without a break, or very often. It can also mean “still”: ciągle czekam.',
    ],
    [
      ['*ciągle* o tym myślę', 'я всё время об этом думаю', 'I keep thinking about it'],
      ['*ciągle* pada', 'всё время идёт дождь', 'it keeps raining'],
      ['*ciągle* go nie ma', 'его всё ещё нет', 'he still isn’t here'],
      ['*ciągle* to samo', 'вечно одно и то же', 'always the same thing'],
    ],
    [
      [
        '*Ciągle* czekam na odpowiedź z urzędu, wniosek złożyłam w marcu.',
        'Я всё ещё жду ответа из ведомства, заявление я подала в марте.',
        'I’m still waiting for an answer from the office. I applied in March.',
      ],
      [
        'Karolina *ciągle* mówi, że jest małomówna. Ostatnio mówiła o tym dwie godziny.',
        'Каролина вечно повторяет, что она молчунья. В последний раз говорила об этом два часа.',
        'Karolina keeps saying that she’s a quiet person. Last time she talked about it for two hours.',
      ],
      [
        'Walizka jest już zamknięta, a ja *ciągle* mam w ręku trzy swetry.',
        'Чемодан уже закрыт, а у меня в руках всё ещё три свитера.',
        'The suitcase is closed, and I’m still holding three jumpers.',
      ],
    ],
    [
      ['*ciągle* jeszcze', 'всё ещё', 'still'],
      ['*ciągle* brakuje czasu', 'вечно не хватает времени', 'there’s never enough time'],
    ]
  ),
  zwykle: page(
    [
      'Tak jest najczęściej, ale nie zawsze.',
      'Так бывает чаще всего, но не всегда.',
      'This is how it is most of the time, but not always.',
    ],
    [
      ['jak *zwykle*', 'как обычно', 'as usual'],
      ['*zwykle* o tej porze', 'обычно в это время', 'usually at this time'],
      ['więcej niż *zwykle*', 'больше, чем обычно', 'more than usual'],
      ['*zwykle* jeżdżę tramwajem', 'обычно я езжу на трамвае', 'I usually go by tram'],
    ],
    [
      [
        '*Zwykle* odpowiadamy na maile w ciągu dwóch dni roboczych.',
        'Обычно мы отвечаем на письма в течение двух рабочих дней.',
        'We usually answer emails within two working days.',
      ],
      [
        'Jak *zwykle* każdy chciał pomóc w przeprowadzce, dopóki nie zobaczył pianina.',
        'Как обычно, все хотели помочь с переездом, пока не увидели пианино.',
        'As usual, everybody wanted to help with the move until they saw the piano.',
      ],
      [
        '*Zwykle* płacę telefonem, ale wczoraj się rozładował i zapłaciłam monetami ze skarbonki.',
        'Обычно я плачу телефоном, но вчера он сел, и я расплатилась мелочью из копилки.',
        'I usually pay with my phone, but yesterday it died and I paid with coins from my piggy bank.',
      ],
    ],
    [
      ['szybciej niż *zwykle*', 'быстрее обычного', 'faster than usual'],
      ['*zwykle* bywa tak, że', 'обычно бывает так, что', 'it’s usually the case that'],
    ],
    [
      'Одна чёрточка меняет слово: zwykle – обычно, zwykłe – обычное или обычные: zwykłe buty.',
      'One stroke changes the word: zwykle is “usually”, zwykłe is “ordinary”: zwykłe buty, ordinary shoes.',
    ]
  ),
  'od razu': page(
    [
      'Bez czekania, w tej samej chwili.',
      'Без ожидания, в ту же минуту.',
      'Without waiting, that very minute.',
    ],
    [
      ['*od razu* widać', 'сразу видно', 'you can see it right away'],
      ['nie *od razu*', 'не сразу', 'not straight away'],
      ['odpisała *od razu*', 'она сразу ответила', 'she wrote back at once'],
      ['*od razu* mi się spodobał', 'он мне сразу понравился', 'I liked him straight away'],
    ],
    [
      [
        '*Od razu* po pracy jadę na dworzec, więc walizkę biorę do biura.',
        'Сразу после работы я еду на вокзал, так что чемодан беру с собой в офис.',
        'I’m going to the station straight after work, so I’m taking my suitcase to the office.',
      ],
      [
        'Pan w windzie powiedział „dzień dobry”, więc *od razu* zaczęłam opowiadać. Mówił do telefonu.',
        'Мужчина в лифте сказал «добрый день», и я сразу начала рассказывать. А он говорил по телефону.',
        'A man in the lift said “good morning”, so I started chatting right away. He was on the phone.',
      ],
      [
        'Nie *od razu* Kraków zbudowano, a ty chcesz mieć półkę na sobotę.',
        'Москва не сразу строилась, а тебе подавай полку к субботе.',
        'Rome wasn’t built in a day, and you want a shelf by Saturday.',
      ],
    ],
    [
      ['*od razu* lepiej', 'вот так сразу лучше', 'that’s better already'],
      ['przejść *od razu* do rzeczy', 'перейти сразу к делу', 'to get straight to the point'],
    ],
    [
      '«Сразу» бывает разное: «приду сразу» – od razu, а «две вещи сразу» – dwie rzeczy naraz.',
      '“At once” has two sides: “now” is od razu, but “at the same time” is naraz: dwie rzeczy naraz.',
    ]
  ),
  natychmiast: page(
    [
      'Teraz, w tej sekundzie. Brzmi mocniej niż „od razu”, często jak rozkaz.',
      'Сию секунду. Звучит сильнее, чем od razu, часто как приказ.',
      'Now, this very second. It’s stronger than od razu and often sounds like an order.',
    ],
    [
      ['*natychmiast* przestań!', 'немедленно прекрати!', 'stop it this minute!'],
      ['*natychmiast* zadzwoń na 112', 'немедленно звони 112', 'call 112 immediately'],
      ['*natychmiast* po wypadku', 'сразу же после аварии', 'immediately after the accident'],
      ['niemal *natychmiast*', 'почти мгновенно', 'almost instantly'],
    ],
    [
      [
        'Jeśli zgubisz kartę, *natychmiast* zablokuj ją w aplikacji banku.',
        'Если потеряешь карту, немедленно заблокируй её в приложении банка.',
        'If you lose your card, block it immediately in the bank’s app.',
      ],
      [
        'Dziecko nie spało całą drogę i zasnęło *natychmiast*, gdy zaparkowaliśmy pod domem.',
        'Ребёнок не спал всю дорогу и мгновенно уснул, когда мы припарковались у дома.',
        'The child was awake the whole way and fell asleep the moment we parked outside our house.',
      ],
      [
        'Szef napisał, że mam *natychmiast* przyjść, więc kawę dopijam na schodach.',
        'Начальник велел немедленно явиться, так что кофе я допиваю на лестнице.',
        'The boss says I’m to come immediately, so I’m finishing my coffee on the stairs.',
      ],
    ],
    [
      ['*natychmiast* po przyjeździe', 'сразу по приезде', 'immediately on arrival'],
      ['reagować *natychmiast*', 'реагировать мгновенно', 'to react immediately'],
    ]
  ),
  'na razie': page(
    [
      'Teraz tak, a potem się zobaczy. Znajomym mówi się też „na razie!” na pożegnanie.',
      'Сейчас так, а дальше видно будет. А ещё так прощаются со знакомыми: «пока!»',
      'That’s how it is now, but it may change. It’s also a casual “see you!”',
    ],
    [
      ['*na razie* nie', 'пока нет', 'not for now'],
      ['*na razie* to wszystko', 'пока это всё', 'that’s all for now'],
      ['no to *na razie*!', 'ну, пока!', 'see you, then!'],
      ['jak *na razie* dobrze', 'пока всё хорошо', 'so far so good'],
      ['*na razie* nic nie kupuj', 'пока ничего не покупай', 'don’t buy anything for now'],
    ],
    [
      [
        'Dziękuję, *na razie* tylko oglądam.',
        'Спасибо, я пока просто смотрю.',
        'Thanks, I’m just looking for now.',
      ],
      [
        'Syn uczy się gotować. *Na razie* opanował zamawianie pizzy.',
        'Сын учится готовить. Пока освоил заказ пиццы.',
        'My son is learning to cook. So far he’s mastered ordering pizza.',
      ],
      [
        '*Na razie* nie przegrywamy, ale mecz zaczyna się dopiero za pięć minut.',
        'Пока мы не проигрываем, но матч начнётся только через пять минут.',
        'We aren’t losing for now, but the match doesn’t start for another five minutes.',
      ],
    ],
    [
      ['*na razie* bez zmian', 'пока без изменений', 'no change so far'],
      ['*na razie* wystarczy', 'пока хватит', 'that’s enough for now'],
    ],
    [
      'Na razie – только «пока что» и «пока!». А «пока я сплю» – kiedy śpię, «пока не вернусь» – dopóki nie wrócę.',
      'As a goodbye it’s only for people you’re on first-name terms with. In an office say do widzenia.',
    ]
  ),
  'w końcu': page(
    [
      'Po długim czasie albo po wielu próbach. Bywa też argumentem: w końcu mam urlop.',
      'После долгих попыток или раздумий. Бывает и доводом: w końcu mam urlop – я же в отпуске.',
      'After a long time or many tries. It can also give a reason, like “after all”: w końcu mam urlop.',
    ],
    [
      ['*w końcu* się zgodził', 'в конце концов он согласился', 'in the end he agreed'],
      ['aż *w końcu* zasnęła', 'и в конце концов она уснула', 'until she finally fell asleep'],
      ['*w końcu* jesteś!', 'наконец-то ты здесь!', 'here you are at last!'],
      ['*w końcu* to twój dom', 'в конце концов, это твой дом', 'it’s your home, after all'],
    ],
    [
      [
        'Nikt nie odbierał telefonu, więc *w końcu* poszłam do urzędu osobiście.',
        'Трубку никто не брал, так что в конце концов я пошла туда сама.',
        'Nobody answered the phone, so in the end I went to the office in person.',
      ],
      [
        'Weź ostatni kawałek, *w końcu* to ty zmywasz.',
        'Бери последний кусок, в конце концов, посуду мыть тебе.',
        'Take the last piece. After all, you’re the one doing the washing-up.',
      ],
      [
        'Teodor cały dzień szukał usterki i *w końcu* włożył wtyczkę do gniazdka.',
        'Теодор целый день искал поломку и в конце концов вставил вилку в розетку.',
        'Teodor spent all day looking for the fault and in the end he put the plug into the socket.',
      ],
    ],
    [
      ['*w końcu* raz się żyje', 'в конце концов, живём один раз', 'you only live once, after all'],
      ['kto *w końcu* wygrał?', 'кто в итоге выиграл?', 'who won in the end?'],
    ],
    [
      '«В конце улицы», «в конце очереди» – na końcu: na końcu ulicy, na końcu kolejki. W końcu – «в конце концов».',
      '“At the end of the street” is na końcu ulicy. W końcu is “in the end” or “after all”.',
    ]
  ),
  najpierw: page(
    [
      'Przed wszystkim innym. Dopiero potem przychodzi kolej na resztę.',
      'Раньше всего остального. До прочего очередь дойдёт потом.',
      'Before everything else. The rest comes after that.',
    ],
    [
      ['*najpierw* ty, potem ja', 'сначала ты, потом я', 'you first, then me'],
      ['*najpierw* pomyśl', 'сначала подумай', 'think first'],
      ['co robimy *najpierw*?', 'что делаем сначала?', 'what do we do first?'],
      ['*najpierw* trzeba zapłacić', 'сначала нужно заплатить', 'you have to pay first'],
    ],
    [
      [
        '*Najpierw* proszę wziąć numerek, a potem poczekać, aż pojawi się na ekranie.',
        'Сначала возьмите талончик, а потом ждите, когда номер появится на экране.',
        'First take a number, please, and then wait until it comes up on the screen.',
      ],
      [
        '*Najpierw* zginęła jedna skarpetka, a tydzień później druga. Problem sam się rozwiązał.',
        'Сначала пропал один носок, а через неделю второй. Проблема решилась сама собой.',
        'First one sock went missing, and a week later the other one. The problem solved itself.',
      ],
      [
        'Dzejson *najpierw* słucha, czego chce klient, a potem robi po swojemu.',
        'Джейсон сначала выслушивает, чего хочет клиент, а потом делает по-своему.',
        'Dzejson first listens to what the customer wants, and then does it his own way.',
      ],
    ],
    [
      [
        '*najpierw* praca, potem przyjemność',
        'сначала дело, потом удовольствие',
        'business before pleasure',
      ],
      [
        '*najpierw* jedno, potem drugie',
        'сначала одно, потом другое',
        'one thing first, then the other',
      ],
    ],
    [
      'Najpierw – «сначала». А «во-первых, во-вторых» – po pierwsze, po drugie.',
      'Najpierw is about order in time. When you list your reasons, say po pierwsze, po drugie.',
    ]
  ),
  jednocześnie: page(
    [
      'Dwie rzeczy dzieją się w tym samym czasie. Brzmi trochę poważniej niż „naraz”.',
      'Два дела идут в одно и то же время. Звучит чуть серьёзнее, чем naraz.',
      'Two things happen in the same moment. It sounds a little more formal than naraz.',
    ],
    [
      [
        'śmiać się i płakać *jednocześnie*',
        'смеяться и плакать одновременно',
        'to laugh and cry at the same time',
      ],
      [
        'robić dwie rzeczy *jednocześnie*',
        'делать два дела одновременно',
        'to do two things at once',
      ],
      [
        'tani, a *jednocześnie* dobry',
        'дешёвый и при этом хороший',
        'cheap and good at the same time',
      ],
      [
        'wszyscy mówili *jednocześnie*',
        'все говорили одновременно',
        'everybody was talking at once',
      ],
    ],
    [
      [
        'Nie naciskaj *jednocześnie* obu przycisków, bo drukarka się zawiesi.',
        'Не нажимай обе кнопки одновременно, а то принтер зависнет.',
        'Don’t press both buttons at the same time, or the printer will freeze.',
      ],
      [
        'Bociana potrafi *jednocześnie* śpiewać i parkować. Słychać jedno i drugie.',
        'Бочана умеет одновременно петь и парковаться. Слышно и то, и другое.',
        'Bociana can sing and park at the same time. You can hear both.',
      ],
      [
        'Oboje *jednocześnie* powiedzieliśmy „ty zacznij” i zapadła cisza.',
        'Мы оба одновременно сказали «начинай ты», и повисла тишина.',
        'We both said “you start” at the same time, and then there was silence.',
      ],
    ],
    [
      ['a *jednocześnie*', 'и в то же время', 'and at the same time'],
      [
        '*jednocześnie* informujemy, że',
        'одновременно сообщаем, что',
        'we would also like to inform you that',
      ],
    ]
  ),
  'z góry': page(
    [
      'Wcześniej, zanim coś się stanie. Tak się płaci i tak dziękuje się w mailach.',
      'До того, как что-то произойдёт. Так платят вперёд и так благодарят в письмах.',
      'Before something happens. That’s how you pay ahead, and how you say thank you in emails.',
    ],
    [
      ['zapłacić *z góry*', 'заплатить вперёд', 'to pay in advance'],
      ['czynsz za miesiąc *z góry*', 'аренда за месяц вперёд', 'a month’s rent in advance'],
      ['*z góry* było wiadomo', 'было известно заранее', 'it was known from the start'],
      ['*z góry* przepraszam', 'заранее прошу прощения', 'I apologise in advance'],
    ],
    [
      [
        '*Z góry* dziękuję za odpowiedź i życzę miłego dnia.',
        'Заранее спасибо за ответ и хорошего дня.',
        'Thank you in advance for your reply, and have a nice day.',
      ],
      [
        '*Z góry* przepraszam za hałas, córka dostała na urodziny bębenek.',
        'Заранее прошу прощения за шум: дочке подарили на день рождения барабан.',
        'I apologise in advance for the noise. My daughter got a drum for her birthday.',
      ],
      [
        'Karolina *z góry* wiedziała, kto wygra konkurs, bo zgłosiła się tylko jedna osoba.',
        'Каролина заранее знала, кто победит в конкурсе, потому что заявку подал только один человек.',
        'Karolina knew in advance who would win the competition, because only one person had entered.',
      ],
    ],
    [
      ['*z góry* dziękuję', 'заранее спасибо', 'thank you in advance'],
      ['*z góry* zakładać, że', 'заранее считать, что', 'to assume from the start that'],
      ['płatne *z góry*', 'с предоплатой', 'payable in advance'],
    ],
    [
      'Это ещё и «сверху», и «с горы»: widok z góry – вид сверху. А «смотреть свысока» – patrzeć na kogoś z góry.',
      'Literally it’s “from above”: widok z góry is a view from above, and patrzeć na kogoś z góry is to look down on somebody.',
    ]
  ),
  'spóźnić się': page(
    [
      'Przyjść po czasie, kiedy inni już czekają albo autobus już odjechał.',
      'Прийти позже, чем надо: все уже ждут или автобус уже ушёл.',
      'To come after the agreed time: people are waiting, or the bus has left.',
    ],
    [
      ['*spóźnić się* na samolot', 'опоздать на самолёт', 'to miss a plane'],
      [
        '*spóźnię się* kwadrans',
        'я опоздаю на пятнадцать минут',
        'I’ll be a quarter of an hour late',
      ],
      ['pociąg *się spóźnia*', 'поезд опаздывает', 'the train is running late'],
      ['tylko się nie *spóźnij*', 'только не опоздай', 'just don’t be late'],
      [
        '*spóźnił się* na własny ślub',
        'он опоздал на собственную свадьбу',
        'he was late for his own wedding',
      ],
    ],
    [
      [
        'Przepraszam, *spóźnię się* dziesięć minut, stoję w korku.',
        'Извини, я опоздаю на десять минут, стою в пробке.',
        'Sorry, I’ll be ten minutes late, I’m stuck in traffic.',
      ],
      [
        'Autobus *spóźnił się* tak bardzo, że przyjechał punktualnie jako następny.',
        'Автобус опоздал настолько, что пришёл вовремя, но уже как следующий.',
        'The bus was so late that it arrived on time as the next one.',
      ],
      [
        'Profesor wcale się nie *spóźnił*. Przyszedł na wykład, tylko o dzień za wcześnie.',
        'Профессор вовсе не опоздал. Он пришёл на лекцию, только на день раньше.',
        'The professor wasn’t late at all. He came to the lecture, just a day early.',
      ],
    ],
    [
      ['*spóźnić się* do pracy', 'опоздать на работу', 'to be late for work'],
      ['*spóźnić się* o godzinę', 'опоздать на час', 'to be an hour late'],
      ['*spóźniać się* z zapłatą', 'задерживать оплату', 'to be late with a payment'],
    ],
    [
      'На работу и в школу – do pracy, do szkoły. На поезд, на фильм, на встречу – na pociąg, na film, na spotkanie.',
      'Late for work or school takes do: do pracy, do szkoły. For a train, a film or a meeting it’s na: na pociąg, na spotkanie.',
    ]
  ),
  trwać: page(
    [
      'Mówi, ile czasu mija od początku do końca.',
      'Показывает, сколько времени проходит от начала до конца.',
      'It tells you how much time goes by from beginning to end.',
    ],
    [
      ['film *trwa* dwie godziny', 'фильм идёт два часа', 'the film lasts two hours'],
      ['jak długo to *potrwa*?', 'сколько это займёт?', 'how long will it take?'],
      ['lekcje *trwają* do trzeciej', 'уроки идут до трёх', 'lessons go on until three'],
      [
        'wizyta *trwała* kwadrans',
        'приём длился пятнадцать минут',
        'the appointment lasted a quarter of an hour',
      ],
      ['*trwało* to cały dzień', 'это длилось целый день', 'it took all day'],
    ],
    [
      [
        'Naprawa *potrwa* około tygodnia, zadzwonimy, kiedy auto będzie gotowe.',
        'Ремонт займёт около недели, мы позвоним, когда машина будет готова.',
        'The repair will take about a week. We’ll ring you when the car’s ready.',
      ],
      [
        'Moja dieta *trwała* od śniadania do drugiego śniadania.',
        'Моя диета продержалась от завтрака до второго завтрака.',
        'My diet lasted from breakfast to second breakfast.',
      ],
      [
        'Odcinek serialu *trwa* godzinę, czyli dokładnie tyle, ile drzemka pana Rudka na kanapie.',
        'Серия идёт час – ровно столько, сколько Рудек дремлет на диване.',
        'An episode lasts an hour, which is exactly the length of Rudek’s nap on the sofa.',
      ],
    ],
    [
      ['*trwać* w nieskończoność', 'длиться бесконечно', 'to go on for ever'],
      ['zabawa *trwa* w najlepsze', 'веселье в самом разгаре', 'the party is in full swing'],
      ['*trwają* prace', 'ведутся работы', 'work is in progress'],
    ],
    [
      '«Фильм идёт два часа» – film trwa dwie godziny. А film idzie – это «его показывают».',
      'Trwać doesn’t say whose time it is: “it takes me an hour” is zajmuje mi to godzinę.',
    ]
  ),
  minąć: page(
    [
      'O czasie albo bólu: był i już go nie ma. O człowieku: przejść obok czegoś.',
      'О времени и о боли: были и прошли. О человеке: пройти мимо чего-то.',
      'Time or pain does it when it’s over. A person does it by walking past something.',
    ],
    [
      ['*minął* rok', 'прошёл год', 'a year has passed'],
      ['jak ten czas *mija*!', 'как летит время!', 'how time flies!'],
      ['właśnie *minęła* piąta', 'только что пробило пять', 'it’s just gone five'],
      ['zanim *minie* termin', 'пока не истёк срок', 'before the deadline passes'],
      ['zaraz *miniemy* szkołę', 'сейчас проедем школу', 'we’ll pass the school in a moment'],
    ],
    [
      [
        'Od badania *minęły* dwa tygodnie, a wyników nadal nie ma.',
        'После обследования прошло две недели, а результатов всё нет.',
        'It’s been two weeks since the test, and there are still no results.',
      ],
      [
        'Znowu *mijamy* tę fontannę. Albo się zgubiliśmy, albo miasto bardzo lubi fontanny.',
        'Мы опять проезжаем этот фонтан. Или мы заблудились, или город очень любит фонтаны.',
        'We’re passing this fountain again. Either we’re lost or the city is very fond of fountains.',
      ],
      [
        'Bocianie trema *mija* po pierwszych brawach. Sali trochę później.',
        'У Бочаны волнение проходит после первых аплодисментов. У зала чуть позже.',
        'Bociana’s stage fright passes after the first applause. The audience’s takes a little longer.',
      ],
    ],
    [
      ['termin *minął*', 'срок истёк', 'the deadline has passed'],
      ['złość mu *minęła*', 'злость у него прошла', 'he’s not angry any more'],
      [
        '*mijać* kogoś bez słowa',
        'молча проходить мимо кого-то',
        'to walk past somebody without a word',
      ],
    ],
    [
      '«Пройти мимо магазина» – minąć sklep, без предлога. А minąć się – разминуться.',
      'No preposition: minąć sklep is to go past the shop. Minąć się is to pass or to miss each other.',
    ]
  ),
  przyszłość: page(
    [
      'Czas, który dopiero przyjdzie: jutro, za rok, za sto lat.',
      'Время, которое ещё наступит: завтра, через год, через сто лет.',
      'The time still to come: tomorrow, next year, in a hundred years.',
    ],
    [
      ['plany na *przyszłość*', 'планы на будущее', 'plans for the future'],
      ['w niedalekiej *przyszłości*', 'в недалёком будущем', 'in the near future'],
      ['zawód z *przyszłością*', 'перспективная профессия', 'a job with a future'],
      ['nikt nie zna *przyszłości*', 'никто не знает будущего', 'nobody knows the future'],
    ],
    [
      [
        'Proszę w *przyszłości* zgłaszać takie usterki od razu.',
        'В будущем, пожалуйста, сообщайте о таких неисправностях сразу.',
        'In future please report faults like this right away.',
      ],
      [
        'Teodor ma plan na *przyszłość* w tabeli. Emerytura jest w wierszu osiemdziesiątym.',
        'У Теодора план на будущее в таблице. Пенсия в восьмидесятой строке.',
        'Teodor has his plan for the future in a spreadsheet. Retirement is in row eighty.',
      ],
      [
        'Odkładam pieniądze na *przyszłość*, a ona przychodzi zawsze przed wypłatą.',
        'Я откладываю деньги на будущее, а оно всегда наступает перед зарплатой.',
        'I save money for the future, and the future always comes just before payday.',
      ],
    ],
    [
      ['na *przyszłość*', 'на будущее', 'for future reference'],
      ['myśleć o *przyszłości*', 'думать о будущем', 'to think about the future'],
    ],
    [
      'По-польски это слово женского рода: moja przyszłość, piękna przyszłość, bez przyszłości.',
      'In future, as a warning, is na przyszłość or w przyszłości. The adjective is przyszły: w przyszłym roku.',
    ]
  ),
  przeszłość: page(
    [
      'To, co już było i czego nie da się zmienić.',
      'То, что уже было и чего не изменить.',
      'What has already been and can’t be changed.',
    ],
    [
      ['w *przeszłości*', 'в прошлом', 'in the past'],
      ['zostawić *przeszłość* za sobą', 'оставить прошлое позади', 'to leave the past behind'],
      ['żyć *przeszłością*', 'жить прошлым', 'to live in the past'],
      ['mieć trudną *przeszłość*', 'иметь непростое прошлое', 'to have a difficult past'],
    ],
    [
      [
        'Czy w *przeszłości* pracował pan już z klientami?',
        'Вы раньше уже работали с клиентами?',
        'Have you worked with customers in the past?',
      ],
      [
        'Nie wracajmy do *przeszłości*, zwłaszcza do tego obiadu u twojej mamy.',
        'Давай не будем ворошить прошлое, особенно тот обед у твоей мамы.',
        'Let’s not go back to the past, especially not to that lunch at your mum’s.',
      ],
      [
        'Babcia ma bogatą *przeszłość*. Na jednym zdjęciu siedzi na motocyklu, i to z przodu.',
        'У бабушки богатое прошлое. На одной фотографии она сидит на мотоцикле, причём за рулём.',
        'Grandma has quite a past. In one photo she’s on a motorbike, and in the front seat too.',
      ],
    ],
    [
      ['to już *przeszłość*', 'это уже в прошлом', 'that’s all in the past'],
      ['człowiek z *przeszłością*', 'человек с прошлым', 'a man with a past'],
    ]
  ),
  zeszły: page(
    [
      'Ostatni przed tym, który trwa teraz. O tygodniu, miesiącu, roku albo lecie.',
      'Последний перед нынешним. Так говорят о неделе, месяце, годе или лете.',
      'The one just before this one. You say it about a week, a month, a year or a summer.',
    ],
    [
      ['w *zeszłym* roku', 'в прошлом году', 'last year'],
      ['w *zeszłą* środę', 'в прошлую среду', 'last Wednesday'],
      ['od *zeszłego* lata', 'с прошлого лета', 'since last summer'],
      ['*zeszłej* nocy', 'прошлой ночью', 'last night'],
      ['*zeszłe* wakacje', 'прошлые каникулы', 'last summer’s holidays'],
    ],
    [
      [
        'W *zeszłym* miesiącu zmieniłam adres, proszę wysyłać listy na nowy.',
        'В прошлом месяце я сменила адрес, отправляйте, пожалуйста, письма на новый.',
        'I changed my address last month. Please send letters to the new one.',
      ],
      [
        '*Zeszłej* zimy sanki kupiliśmy w lutym, a śnieg zobaczyliśmy w kwietniu.',
        'Прошлой зимой санки мы купили в феврале, а снег увидели в апреле.',
        'Last winter we bought a sledge in February and saw snow in April.',
      ],
      [
        'Spotykamy się tam, gdzie w *zeszłą* środę, tylko tym razem ktoś weźmie klucz.',
        'Встречаемся там же, где в прошлую среду, только на этот раз кто-нибудь возьмёт ключ.',
        'We’re meeting in the same place as last Wednesday, only this time somebody will bring the key.',
      ],
    ],
    [
      ['w *zeszłym* tygodniu', 'на прошлой неделе', 'last week'],
      ['jeszcze w *zeszłym* roku', 'ещё в прошлом году', 'as recently as last year'],
    ],
    [
      'На прошлой неделе – w zeszłym tygodniu: предлог w, а не na. На следующей – w przyszłym tygodniu.',
      'It’s “last” only in time: zeszły rok. The last one in a row is ostatni: ostatni autobus.',
    ]
  ),
  doba: page(
    [
      'Dzień i noc razem, czyli dwadzieścia cztery godziny.',
      'День и ночь вместе, то есть двадцать четыре часа.',
      'A day and a night together. English has no everyday word for it.',
    ],
    [
      ['trzy *doby*', 'трое суток', 'three days and nights'],
      ['dwa razy na *dobę*', 'два раза в сутки', 'twice in twenty-four hours'],
      ['pięć *dób* w hotelu', 'пять суток в отеле', 'five nights in a hotel'],
      ['po *dobie* w pociągu', 'после суток в поезде', 'after a day and a night on a train'],
      ['w ciągu *doby*', 'в течение суток', 'within twenty-four hours'],
    ],
    [
      [
        '*Doba* hotelowa zaczyna się o czternastej, ale bagaż można zostawić wcześniej.',
        'Заселение в отель с двух часов дня, но багаж можно оставить раньше.',
        'Check-in at the hotel is from 2 pm, but you can leave your luggage earlier.',
      ],
      [
        'Po *dobie* bez telefonu znam już wszystkie kwiatki na tapecie.',
        'После суток без телефона я знаю уже все цветочки на обоях.',
        'After twenty-four hours without my phone I know every flower on the wallpaper.',
      ],
      [
        'Przed weselem Szarlotka piekła całą *dobę*, a goście zjedli wszystko w kwadrans.',
        'Перед свадьбой Шарлотка пекла целые сутки, а гости съели всё за пятнадцать минут.',
        'Before the wedding Szarlotka baked for a day and a night, and the guests ate it all in a quarter of an hour.',
      ],
    ],
    [
      ['całą *dobę*', 'круглые сутки', 'round the clock'],
      ['*doba* hotelowa', 'гостиничные сутки', 'the hotel day, from check-in to check-out'],
      ['opłata za *dobę*', 'плата за сутки', 'a daily charge'],
    ],
    [
      '«Сутки» – только множественное, а doba – обычное слово женского рода: jedna doba, dwie doby, pięć dób.',
      'When “a day” has to mean 24 hours, as with car hire or medicine, Polish says doba: cena za dobę.',
    ]
  ),
  południe: page(
    [
      'Godzina dwunasta w dzień. Także kierunek: na mapie jest na dole.',
      'Двенадцать часов дня. А ещё сторона света, на карте она внизу.',
      'Twelve o’clock in the day. Also a direction: it’s at the bottom of the map.',
    ],
    [
      ['w *południe*', 'в полдень', 'at noon'],
      ['przed *południem*', 'до обеда', 'in the morning, before noon'],
      ['na *południu* Polski', 'на юге Польши', 'in the south of Poland'],
      ['pada od *południa*', 'с полудня идёт дождь', 'it’s been raining since noon'],
      ['jechać na *południe*', 'ехать на юг', 'to go south'],
    ],
    [
      [
        'Jutro mam czas po *południu*, najlepiej około czwartej.',
        'Завтра у меня есть время днём, лучше всего около четырёх.',
        'I’m free tomorrow afternoon, ideally around four.',
      ],
      [
        'Okna wychodzą na *południe*, więc latem czekoladę jemy łyżką.',
        'Окна выходят на юг, поэтому летом шоколад мы едим ложкой.',
        'Our windows face south, so in summer we eat chocolate with a spoon.',
      ],
      [
        'Przed *południem* nikt w naszym akademiku nie istnieje. Proszę pukać po trzynastej.',
        'До полудня в нашем общежитии никто не существует. Стучите после часа дня.',
        'Before noon nobody in our hall of residence exists. Please knock after one.',
      ],
    ],
    [
      ['w samo *południe*', 'ровно в полдень', 'at high noon'],
      ['jutro po *południu*', 'завтра во второй половине дня', 'tomorrow afternoon'],
      ['wiatr z *południa*', 'южный ветер', 'a southerly wind'],
    ],
    [
      'W południe – в полдень, na południe – на юг, na południu – на юге. А «пять часов вечера» – piąta po południu.',
      'Noon and south are one word, so watch the preposition: w południe is at noon, na południe is to the south, na południu in the south.',
    ]
  ),
  północ: page(
    [
      'Godzina, o której kończy się jeden dzień i zaczyna drugi. Także góra mapy.',
      'Час, когда один день заканчивается и начинается другой. А ещё это верх карты.',
      'The hour when one day ends and the next begins. Also the top of the map.',
    ],
    [
      ['zbliża się *północ*', 'скоро полночь', 'it’s nearly midnight'],
      ['o *północy*', 'в полночь', 'at midnight'],
      ['przed *północą*', 'до полуночи', 'before midnight'],
      ['na *północy* kraju', 'на севере страны', 'in the north of the country'],
      ['jechać na *północ*', 'ехать на север', 'to go north'],
    ],
    [
      [
        'Ostatni tramwaj odjeżdża dziesięć minut po *północy*, potem są tylko nocne autobusy.',
        'Последний трамвай уходит в десять минут первого, потом только ночные автобусы.',
        'The last tram leaves at ten past midnight. After that there are only night buses.',
      ],
      [
        'Kompas pokazuje *północ*, a ja szukam tylko budki z lodami.',
        'Компас показывает на север, а мне нужен всего лишь киоск с мороженым.',
        'The compass is pointing north, and all I’m looking for is an ice cream stand.',
      ],
      [
        'Bociana obiecała nie śpiewać po *północy*. Ostatnią arię kończy minutę wcześniej.',
        'Бочана обещала не петь после полуночи. Последнюю арию она заканчивает за минуту до неё.',
        'Bociana promised not to sing after midnight. She finishes her last aria a minute before.',
      ],
    ],
    [
      ['na *północ* od Warszawy', 'к северу от Варшавы', 'north of Warsaw'],
      ['grubo po *północy*', 'далеко за полночь', 'well after midnight'],
      ['wiatr z *północy*', 'северный ветер', 'a north wind'],
    ],
    [
      'Предлоги разные: в полдень – w południe, а в полночь – o północy.',
      'The prepositions differ: at noon is w południe, but at midnight is o północy.',
    ]
  ),
  budzik: page(
    [
      'Zegar, który dzwoni, kiedy trzeba wstać. Dziś najczęściej jest w telefonie.',
      'Часы, которые звонят, когда пора вставать. Теперь они чаще всего в телефоне.',
      'A clock that rings when it’s time to get up. These days it’s mostly in your phone.',
    ],
    [
      ['nastawić *budzik* na siódmą', 'поставить будильник на семь', 'to set the alarm for seven'],
      ['nie słyszałam *budzika*', 'я не слышала будильника', 'I didn’t hear the alarm'],
      ['wstać przed *budzikiem*', 'встать до будильника', 'to get up before the alarm'],
      [
        'spać mimo trzech *budzików*',
        'спать, несмотря на три будильника',
        'to sleep through three alarms',
      ],
    ],
    [
      [
        'Możesz wyłączyć ten *budzik*? Dziś jest sobota.',
        'Можешь выключить этот будильник? Сегодня суббота.',
        'Can you turn that alarm off? It’s Saturday.',
      ],
      [
        'Obudziłam się przed *budzikiem* i czekam, aż zadzwoni. Nie chcę mu psuć dnia.',
        'Я проснулась раньше будильника и жду, когда он зазвонит. Не хочу портить ему день.',
        'I woke up before the alarm and I’m waiting for it to ring. I don’t want to spoil its day.',
      ],
      [
        'Dzejson nie ma *budzika*, codziennie o szóstej budzi go głód.',
        'У Джейсона нет будильника, каждый день в шесть его будит голод.',
        'Dzejson has no alarm clock. Hunger wakes him at six every day.',
      ],
    ],
    [
      ['*budzik* dzwoni', 'будильник звонит', 'the alarm is going off'],
      ['wyłączyć *budzik*', 'выключить будильник', 'to turn off the alarm'],
    ],
    [
      'Поставить будильник на шесть – nastawić или ustawić budzik na szóstą. А postawić budzik можно только куда-то: na półce.',
      'The verb is nastawić or ustawić: nastawić budzik na szóstą. The Polish word alarm makes people think of burglars or a fire.',
    ]
  ),
  'co drugi dzień': page(
    [
      'Jeden dzień tak, następny nie i znowu od początku.',
      'День да, день нет, и так по кругу.',
      'One day yes, the next day no, and so on.',
    ],
    [
      ['biegać *co drugi dzień*', 'бегать через день', 'to run every other day'],
      ['pracuję *co drugi dzień*', 'я работаю через день', 'I work every other day'],
      ['prawie *co drugi dzień*', 'почти через день', 'nearly every other day'],
      ['myć włosy *co drugi dzień*', 'мыть голову через день', 'to wash your hair every other day'],
    ],
    [
      [
        'Proszę brać tę tabletkę *co drugi dzień*, najlepiej po śniadaniu.',
        'Принимайте эту таблетку через день, лучше всего после завтрака.',
        'Take this tablet every other day, ideally after breakfast.',
      ],
      [
        'Gotujemy na zmianę, każde *co drugi dzień*. W dni parzyste jemy kanapki.',
        'Готовим по очереди, каждый через день. По чётным дням едим бутерброды.',
        'We take turns cooking, each of us every other day. On even days we have sandwiches.',
      ],
      [
        '*Co drugi dzień* szef sprząta biurko, a w pozostałe szuka tego, co posprzątał.',
        'Через день начальник убирает на столе, а в остальные дни ищет то, что убрал.',
        'Every other day the boss tidies his desk, and on the days between he looks for what he’s tidied away.',
      ],
    ],
    [
      ['*co drugi dzień* rano', 'через день по утрам', 'every other morning'],
      ['dyżur *co drugi dzień*', 'дежурство через день', 'a shift every other day'],
    ],
    [
      '«Через день» – не przez dzień: это «в течение дня». А «спустя сутки» – za dzień.',
      'The pattern works with other words too: co drugi tydzień, co druga osoba, co trzeci autobus.',
    ]
  ),
  'w samą porę': page(
    [
      'Ani za wcześnie, ani za późno, dokładnie wtedy, kiedy trzeba.',
      'Не рано и не поздно, а ровно тогда, когда нужно.',
      'Not too early and not too late, exactly when it’s needed.',
    ],
    [
      ['przyjść *w samą porę*', 'прийти как раз вовремя', 'to come just in time'],
      ['jesteś *w samą porę*', 'ты как раз вовремя', 'you’re just in time'],
      ['pomoc *w samą porę*', 'помощь как раз вовремя', 'help just when it’s needed'],
      [
        'deszcz spadł *w samą porę*',
        'дождь пошёл как раз вовремя',
        'the rain came at just the right time',
      ],
    ],
    [
      [
        'Autobus przyjechał *w samą porę*, bo właśnie zaczynało padać.',
        'Автобус приехал как раз вовремя: уже начинался дождь.',
        'The bus came just in time, because it was starting to rain.',
      ],
      [
        'Kelner zjawił się *w samą porę*: profesor zamawiał już u pani z sąsiedniego stolika.',
        'Официант появился как раз вовремя: профессор уже делал заказ даме за соседним столиком.',
        'The waiter turned up just in time: the professor was already ordering from the lady at the next table.',
      ],
      [
        'Premia przyszła *w samą porę*, dzień przed rachunkiem za ogrzewanie.',
        'Премия пришла как раз вовремя, за день до счёта за отопление.',
        'The bonus came just in time, the day before the heating bill.',
      ],
    ],
    [
      ['zjawić się *w samą porę*', 'появиться как раз вовремя', 'to turn up just in time'],
      ['zadzwonić *w samą porę*', 'позвонить как раз вовремя', 'to ring at just the right moment'],
    ],
    [
      'Об одежде и обуви «в самый раз» – w sam raz: te buty są w sam raz.',
      'It’s about time only. For the right size say w sam raz: te buty są w sam raz, these shoes are just right.',
    ]
  ),
  pośpiech: page(
    [
      'Kiedy robi się coś za szybko, bo brakuje czasu. Wtedy łatwo o błąd.',
      'Когда делают слишком быстро, потому что времени мало. Тут легко ошибиться.',
      'Doing things too fast because time is short. That’s when mistakes happen.',
    ],
    [
      ['robić coś w *pośpiechu*', 'делать что-то в спешке', 'to do something in a hurry'],
      ['niepotrzebny *pośpiech*', 'ненужная спешка', 'needless haste'],
      ['jeść z *pośpiechem*', 'есть торопливо', 'to eat hurriedly'],
      ['nie poddawaj się *pośpiechowi*', 'не поддавайся спешке', 'don’t let yourself be rushed'],
    ],
    [
      [
        'Przepraszam za błędy, pisałam w *pośpiechu*.',
        'Простите за ошибки, я писала в спешке.',
        'Sorry about the mistakes, I was writing in a hurry.',
      ],
      [
        'Skąd ten *pośpiech*? Muzeum stoi tu od dwustu lat i nigdzie się nie wybiera.',
        'К чему такая спешка? Музей стоит тут двести лет и никуда не собирается.',
        'What’s the rush? The museum has been here for two hundred years and isn’t going anywhere.',
      ],
      [
        'Teodor nie zna *pośpiechu*: na lotnisko wyjechał wczoraj.',
        'Теодор не знает спешки: в аэропорт он выехал вчера.',
        'Teodor is never in a rush: he left for the airport yesterday.',
      ],
    ],
    [
      ['nie ma *pośpiechu*', 'спешить некуда', 'there’s no rush'],
      ['bez *pośpiechu*', 'не спеша', 'without hurrying'],
    ]
  ),
  'spieszyć się': page(
    [
      'Robić coś szybko, bo czas ucieka. O zegarku: iść za szybko.',
      'Делать всё быстро, потому что времени мало. О часах: идти вперёд.',
      'To do things fast because time is running out. A clock does it when it’s fast.',
    ],
    [
      ['*spieszę się* do pracy', 'я спешу на работу', 'I’m rushing to work'],
      ['*pospiesz się*!', 'поторопись!', 'hurry up!'],
      ['nie *spiesz się*', 'не торопись', 'take your time'],
      ['zegarek *się spieszy*', 'часы спешат', 'the watch is fast'],
      ['dokąd tak *się spieszyli*?', 'куда они так спешили?', 'where were they hurrying to?'],
    ],
    [
      [
        'Przepraszam, bardzo *się spieszę*, możemy porozmawiać jutro?',
        'Извини, я очень спешу, можем поговорить завтра?',
        'Sorry, I’m in a real hurry. Can we talk tomorrow?',
      ],
      [
        'Tak *się spieszyłam*, że pojechałam do banku w fartuchu i z łyżką.',
        'Я так спешила, что поехала в банк в фартуке и с ложкой.',
        'I was in such a hurry that I went to the bank in an apron, holding a spoon.',
      ],
      [
        'Zegar na dworcu *spieszy się* o trzy minuty, a pociągi nadal nie.',
        'Часы на вокзале спешат на три минуты, а поезда по-прежнему не спешат.',
        'The station clock is three minutes fast. The trains still aren’t.',
      ],
    ],
    [
      ['nie ma się co *spieszyć*', 'торопиться незачем', 'there’s no need to hurry'],
      ['*spieszyć się* na pociąg', 'спешить на поезд', 'to hurry to catch a train'],
      ['*pospieszyć się* z decyzją', 'поторопиться с решением', 'to decide too quickly'],
    ],
    [
      'Спешить на работу – do pracy, а на поезд и на встречу – na pociąg, na spotkanie. Писать можно и śpieszyć się.',
      '“I’m in a hurry” is one verb: spieszę się. You will also see it spelled śpieszyć się, and both are correct.',
    ]
  ),
  zwlekać: page(
    [
      'Długo nie robić tego, co i tak trzeba zrobić.',
      'Долго не браться за то, что всё равно придётся сделать.',
      'To keep not doing something that has to be done anyway.',
    ],
    [
      ['*zwlekać* z decyzją', 'тянуть с решением', 'to put off a decision'],
      ['nie *zwlekaj*', 'не тяни', 'don’t delay'],
      ['*zwlekam* z odpowiedzią', 'я тяну с ответом', 'I’m putting off my reply'],
      [
        '*zwlekał* do ostatniej chwili',
        'он тянул до последнего',
        'he left it till the last moment',
      ],
      ['*zwlekają* z remontem', 'они тянут с ремонтом', 'they keep putting off the renovation'],
    ],
    [
      [
        'Jeśli boli cię ząb, nie *zwlekaj* i zadzwoń do dentysty.',
        'Если болит зуб, не тяни и позвони стоматологу.',
        'If your tooth hurts, don’t put it off, ring the dentist.',
      ],
      [
        'Tak długo *zwlekaliśmy* ze zmywaniem, że herbatę pijemy z wazonu.',
        'Мы так долго тянули с мытьём посуды, что пьём чай из вазы.',
        'We put off the washing-up for so long that we’re drinking tea out of a vase.',
      ],
      [
        'Urząd *zwleka* z odpowiedzią, a mój wniosek ma jutro pierwsze urodziny.',
        'Ведомство тянет с ответом, а у моего заявления завтра первый день рождения.',
        'The office is taking its time to reply, and tomorrow my application has its first birthday.',
      ],
    ],
    [
      ['*zwlekać* z zapłatą', 'тянуть с оплатой', 'to delay payment'],
      ['nie ma co *zwlekać*', 'нечего тянуть', 'there’s no point in waiting'],
    ],
    [
      'Как и «тянуть», требует «с» и творительного: zwlekać z decyzją, z odpowiedzią, z remontem.',
      'English “delays something”, Polish delays with it: zwlekać z decyzją, z odpowiedzią, always z and the instrumental.',
    ]
  ),
  tymczasem: page(
    [
      'W tym samym czasie dzieje się coś innego, często nie to, co miało być.',
      'В это же время происходит другое, и часто совсем не то, чего ждали.',
      'Something else is going on at the same time, often not what was expected.',
    ],
    [
      ['*tymczasem* usiądź', 'а пока присядь', 'sit down in the meantime'],
      [
        'a *tymczasem* na dworze pada',
        'а на улице тем временем дождь',
        'and meanwhile it’s raining outside',
      ],
      [
        'miało być ciepło, *tymczasem* jest mróz',
        'обещали тепло, а на деле мороз',
        'it was meant to be warm, but it’s freezing',
      ],
      ['no to *tymczasem*!', 'ну, пока!', 'bye for now!'],
    ],
    [
      [
        'Ja zrobię herbatę, a ty *tymczasem* znajdź jakiś film.',
        'Я сделаю чай, а ты тем временем найди какой-нибудь фильм.',
        'I’ll make tea, and you find a film in the meantime.',
      ],
      [
        'Wszyscy szukali pana Rudka na balu, a on *tymczasem* spał w szatni pod płaszczami.',
        'Все искали Рудека на балу, а он тем временем спал в гардеробе под пальто.',
        'Everybody was looking for Rudek at the ball, and meanwhile he was asleep in the cloakroom under the coats.',
      ],
      [
        'Myślałam, że to łatwy kurs, *tymczasem* na pierwszej lekcji był egzamin.',
        'Я думала, что это лёгкий курс, а на первом же занятии устроили экзамен.',
        'I thought it was an easy course, but there was an exam in the very first lesson.',
      ],
    ],
    [
      ['a *tymczasem*', 'а между тем', 'and meanwhile, and yet'],
      ['*tymczasem* wystarczy', 'пока достаточно', 'that will do for now'],
    ],
    [
      'Tymczasem – «тем временем», а «временно» – tymczasowo.',
      'Look at the ending: tymczasem is “meanwhile”, tymczasowo is “temporarily”.',
    ]
  ),
  tymczasowy: page(
    [
      'Na jakiś czas, nie na stałe. Potem ma go zastąpić coś lepszego.',
      'На какое-то время, не навсегда. Потом его должно сменить что-то получше.',
      'For some time only, not for good. Something better is meant to replace it.',
    ],
    [
      ['*tymczasowy* adres', 'временный адрес', 'a temporary address'],
      ['*tymczasowa* praca', 'временная работа', 'a temporary job'],
      ['*tymczasowe* hasło', 'временный пароль', 'a temporary password'],
      ['dość *tymczasowych* rozwiązań', 'хватит временных решений', 'no more temporary solutions'],
    ],
    [
      [
        'Wysłaliśmy pani *tymczasowe* hasło, proszę je zmienić po zalogowaniu.',
        'Мы отправили вам временный пароль, смените его после входа.',
        'We’ve sent you a temporary password. Please change it after you log in.',
      ],
      [
        'Na rondzie stoi *tymczasowy* znak. Kierowcy traktują go jak propozycję.',
        'На кольце стоит временный знак. Водители воспринимают его как предложение.',
        'There’s a temporary sign at the roundabout. Drivers treat it as a suggestion.',
      ],
      [
        'W salonie stanął *tymczasowy* stolik na ciasta Szarlotki. Dziś ma już trzy piętra.',
        'В гостиной появился временный столик для пирогов Шарлотки. Сегодня в нём уже три этажа.',
        'A temporary table for Szarlotka’s cakes appeared in the living room. By now it has three storeys.',
      ],
    ],
    [
      ['*tymczasowe* rozwiązanie', 'временное решение', 'a temporary solution'],
      ['agencja pracy *tymczasowej*', 'агентство временной занятости', 'a temp agency'],
    ],
    [
      'В документах «временное пребывание» – pobyt czasowy, а не tymczasowy.',
      'In residence papers the word is czasowy: zezwolenie na pobyt czasowy is a temporary residence permit.',
    ]
  ),
};
