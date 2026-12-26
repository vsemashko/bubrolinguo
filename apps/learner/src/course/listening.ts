import { bi, type Transcription } from '../concert/schema.ts';

const phrase = (line: number, ru: string, en: string) => ({ line, meaning: bi(ru, en) });
const gap = (line: number, word: string, ru: string, en: string) => ({
  ...phrase(line, ru, en),
  word,
});

/** Line numbers start at zero. The key is always taken from the recording script.
 * The translations are for feedback after the learner submits an answer. */
export const targets: Record<string, Transcription> = {
  't01u1l1.s09': phrase(3, 'Какой зуб?', 'What tooth?'),
  't01u1l1.10': phrase(
    0,
    'Могу втиснуть тебя между двумя встречами.',
    'I can fit you in between two meetings.'
  ),
  't01u1l1.10a': phrase(
    0,
    'Парковка тесная, но я втиснусь!',
    'It’s a tight parking spot, but I’ll squeeze in!'
  ),
  't01u1l1.10b': gap(
    0,
    'wcisnąć',
    'Гид хочет уместить в один день замок, собор и три музея.',
    'The guide wants to fit a castle, a cathedral and three museums into one day.'
  ),
  't01u1l1.10c': gap(
    0,
    'streści',
    'Если будете кратки, я дам вам слово в эфире.',
    'If you keep it brief, I can fit you in on air.'
  ),
  't01u1l3.s02': gap(0, 'dziesięciu', 'Мне нужно всего десять секунд.', 'I only need ten seconds.'),
  't01u1l3.08': gap(
    0,
    'dwunastej',
    'На этой неделе я занята до четверга, но в пятницу в двенадцать могу тебя втиснуть.',
    'I’m busy until Thursday this week, but I can fit you in at twelve on Friday.'
  ),
  't01u1l3.08a': phrase(
    0,
    'Сегодня нет. Завтра тоже нет. Может, когда-нибудь.',
    'Not today. Not tomorrow either. Maybe someday.'
  ),
  't01u1l3.08b': gap(
    0,
    'czwartek',
    'Среда отпадает, но в четверг втисну тебя между тренировкой и походом по магазинам.',
    'Wednesday is out, but on Thursday I’ll fit you in between my workout and shopping.'
  ),
  't01u1l3.08c': gap(
    0,
    'najwcześniej',
    'Раньше понедельника я в себя не приду.',
    'I won’t feel human again until Monday at the earliest.'
  ),
  't01u1l6.s09': gap(
    1,
    'dwunastej',
    'Я говорю шёпотом, потому что диван занят до двенадцати.',
    'I’m whispering because the sofa is taken until twelve.'
  ),
  't01u1l6.08': gap(0, 'piątej', 'В среду я занят до пяти.', 'I’m busy until five on Wednesday.'),
  't01u1l6.08a': gap(
    0,
    'dziewiątej',
    'А я до девяти на боксе.',
    'I’m at boxing practice until nine.'
  ),
  't01u1l6.08b': gap(
    0,
    'szóstej',
    'Мой поезд уходит в шесть утра, а первый автобус у меня только в семь.',
    'My train leaves at six in the morning, but my first bus isn’t until seven.'
  ),
  't01u1l6.08c': gap(
    0,
    'kurzu',
    'Судя по пыли, записка висит там с лета.',
    'Judging by the dust, it’s been hanging there since the holidays.'
  ),
  't01u2l1.s02': gap(1, 'dopiero', 'Да ладно тебе, ещё только девять!', 'Come on, it’s only nine!'),
  't01u2l1.09': phrase(0, 'После девяти я уже не пою.', 'I don’t sing after nine.'),
  't01u2l1.09a': phrase(
    0,
    'Доктор, я уже не кашляю! Теперь я чихаю.',
    'Doctor, I’m not coughing any more! Now I’m sneezing.'
  ),
  't01u2l1.09b': gap(
    0,
    'już',
    'Мой брат больше не вегетарианец.',
    'My brother is no longer a vegetarian.'
  ),
  't01u2l1.09c': gap(
    0,
    'przysyłać',
    'Больше никого не присылайте, пожалуйста.',
    'Please don’t send anyone else.'
  ),
  't01u2l3.s06': phrase(1, 'Уже нет.', 'Not any more.'),
  't01u2l3.10': gap(
    0,
    'wykład',
    'В понедельник у меня до двенадцати лекция, а потом вся вторая половина дня свободна.',
    'I have a lecture until twelve on Monday, then the whole afternoon is free.'
  ),
  't01u2l3.10a': gap(
    0,
    'jutro',
    'Двери ещё закрыты, потому что спектакль только завтра!',
    'The doors are still closed because the show isn’t until tomorrow!'
  ),
  't01u2l3.10b': gap(
    0,
    'jeszcze',
    'Я принёс его вчера и до сих пор на нём отдыхаю.',
    'I brought it here yesterday and I’m still resting on it.'
  ),
  't01u2l3.10c': gap(
    0,
    'próbę',
    'Портниха закончит платье только в пятницу вечером, а у меня в это время репетиция.',
    'The dressmaker won’t finish it until Friday evening, and I have a rehearsal then.'
  ),
  't01u2l6.s02': gap(
    1,
    'drugi',
    'Я закрыл глаза на минуту, а когда открыл, было уже второе января.',
    'I closed my eyes for a minute, and when I opened them it was already the second of January.'
  ),
  't01u2l6.08': gap(0, 'południem', 'Не звоните мне до полудня.', 'Don’t call me before noon.'),
  't01u2l6.08a': gap(
    0,
    'środku',
    'Тренажёрный зал уже закрыли, а я всё ещё внутри!',
    'They’ve already closed the gym and I’m still inside!'
  ),
  't01u2l6.08b': gap(
    0,
    'trzeci',
    'К сожалению, дождь идёт уже третий день.',
    'Unfortunately, it’s been raining for three days now.'
  ),
  't01u2l6.08c': gap(
    0,
    'Siedzę',
    'Сижу рядом с телефоном и жду, пока он перестанет звонить.',
    'I’m sitting by the phone, waiting for it to stop ringing.'
  ),
  't01u3l1.s01': gap(
    1,
    'paczki',
    'Шарлотка, я имела в виду посылки (paczki), а не пончики (pączki)!',
    'Szarlotka, I meant parcels (paczki), not doughnuts (pączki)!'
  ),
  't01u3l1.10': phrase(
    0,
    'Увидимся в семь там же, где всегда!',
    'See you at seven in the usual place!'
  ),
  't01u3l1.10a': gap(
    0,
    'zrobić',
    'Начальник написал тебе «Сделайте это к завтрашнему дню!»',
    'Your boss wrote to you, “Please get this done by tomorrow!”'
  ),
  't01u3l1.10b': phrase(
    1,
    'Готово! Я оставил ровно два сантиметра.',
    'Done! I left exactly two centimetres.'
  ),
  't01u3l1.10c': gap(
    0,
    'osiemnastego',
    'Я просил зал на восемнадцатое число, а не на шесть вечера!',
    'I asked for the room for the eighteenth, not for six in the evening!'
  ),
  't01u3l3.s02': phrase(2, 'Да я же не про дверь!', 'But I don’t mean the door!'),
  't01u3l3.09': gap(0, 'której', 'То есть в половине какого часа?', 'So, half past what time?'),
  't01u3l3.09a': gap(0, 'miasto', 'Я имею в виду город!', 'I mean the city!'),
  't01u3l3.09b': gap(
    0,
    'sweter',
    'Я имела в виду свитер, дорогой.',
    'I meant the jumper, darling.'
  ),
  't01u3l3.09c': gap(
    0,
    'sukienkę',
    'Если вы всё же имеете в виду платье, я предпочту остаться дома.',
    'If you mean the dress, though, I’d rather stay at home.'
  ),
  't01u3l6.s04': phrase(2, 'А в чём дело?', 'What’s going on?'),
  't01u3l6.07': gap(
    0,
    'operze',
    'Дорогой, не у здания оперы, а внутри!',
    'Darling, inside the opera house, not outside it!'
  ),
  't01u3l6.07a': gap(
    0,
    'dyrektorze',
    'Ой, простите, господин директор, я ошиблась номером!',
    'Oh, I’m sorry, sir, I’ve got the wrong number!'
  ),
  't01u3l6.07b': gap(
    0,
    'Sąsiedzi',
    'Соседи фотографируются с ней, как с Пизанской башней.',
    'The neighbours take photos with it as if it were the Leaning Tower of Pisa.'
  ),
  't01u3l6.07c': gap(
    0,
    'zaprasza',
    'Ой, я оговорилась! Приглашает!',
    'Oops, a slip of the tongue! I meant “invites”!'
  ),
  't01u4l1.s02': gap(1, 'odwołałam', 'А я её уже отменила!', 'But I’ve already cancelled it!'),
  't01u4l1.10': phrase(1, 'Раньше или позже?', 'Earlier or later?'),
  't01u4l1.10a': gap(
    0,
    'Zostaje',
    'Во вторник не могу, в среду не хочу. Остаётся четверг.',
    'I can’t on Tuesday and I don’t want to on Wednesday. That leaves Thursday.'
  ),
  't01u4l1.10b': gap(
    0,
    'Wkrótce',
    'Теперь администрация пишет коротко «Скоро».',
    'Now the management simply writes “Soon”.'
  ),
  't01u4l1.10c': gap(
    0,
    'dwunastu',
    'Приглашение в силе уже двенадцать лет.',
    'The invitation has been open for twelve years now.'
  ),
  't01u4l3.s09': gap(
    1,
    'pisałem',
    'Книга, которую я выбрал, может, и не самая короткая, но я писал её одиннадцать лет.',
    'The book I chose may not be the shortest, but I spent eleven years writing it.'
  ),
  't01u4l3.09': gap(
    0,
    'wcześniej',
    'Могу принять вас на день раньше в то же время.',
    'I can see you a day earlier at the same time.'
  ),
  't01u4l3.09a': gap(
    0,
    'nieaktualny',
    'Только предложение насчёт чизкейка уже не в силе.',
    'Only the cheesecake is off the table now.'
  ),
  't01u4l3.09b': gap(
    0,
    'pięćdziesiąt',
    'Переношу нашу встречу с десяти на девять пятьдесят семь.',
    'I’m moving our meeting from ten to nine fifty-seven.'
  ),
  't01u4l3.09c': gap(
    0,
    'odwołuję',
    'А лекцию в понедельник я отменяю, потому что не умею говорить о двух вещах одновременно.',
    'I’m cancelling Monday’s lecture because I can’t talk about two things at once.'
  ),
  't01u4l6.s09': gap(
    1,
    'przeprosił',
    'Я честно ответил, что у нас его нет, и он извинился и ушёл.',
    'I told him truthfully that we didn’t have it, so he apologised and left.'
  ),
  't01u4l6.07': gap(
    0,
    'ząb',
    'Просто зуб уже не болит.',
    'It’s just that my tooth doesn’t hurt any more.'
  ),
  't01u4l6.07a': gap(
    0,
    'prądu',
    'Электричества нет, кино отменяется.',
    'The power’s out, so the film is cancelled.'
  ),
  't01u4l6.07b': gap(
    0,
    'okulary',
    'Внук спрятал мои очки и сам уже не помнит куда.',
    'My grandson hid my glasses and now even he can’t remember where.'
  ),
  't01u4l6.07c': gap(
    0,
    'szlafroku',
    'Хорошо, приду. В халате.',
    'All right, I’ll come. In my dressing gown.'
  ),
  't01u5l1.s06': gap(
    1,
    'nożyczkami',
    'Тогда я с удовольствием приду. С ножницами!',
    'Then I’d love to come. With scissors!'
  ),
  't01u5l1.07': phrase(
    0,
    'Я заболел. Пропущу весь турнир!',
    'I’m ill. I’ll miss the whole tournament!'
  ),
  't01u5l1.07a': phrase(
    0,
    'Спишь? Пропустишь восход солнца!',
    'Are you asleep? You’ll miss the sunrise!'
  ),
  't01u5l1.07b': gap(
    0,
    'Ominęły',
    'Я пропустила два собрания и одну сплетню.',
    'I missed two meetings and one bit of gossip.'
  ),
  't01u5l1.07c': gap(0, 'ominęło', 'Я ничего не пропустил.', 'I didn’t miss a thing.'),
  't01u5l3.s02': phrase(1, 'Может, в другой раз.', 'Maybe another time.'),
  't01u5l3.09': gap(
    0,
    'sobotę',
    'Зато в субботу я свободна как птица!',
    'But on Saturday I’m free as a bird!'
  ),
  't01u5l3.09a': gap(
    0,
    'chętnie',
    'Зато с удовольствием помашу вам из окна.',
    'I’ll gladly wave to you from the window, though.'
  ),
  't01u5l3.09b': gap(
    0,
    'Roweru',
    'Велосипеда у меня, к сожалению, нет, зато есть удобная обувь.',
    'I’m afraid I don’t have a bike, but I do have comfortable shoes.'
  ),
  't01u5l3.09c': gap(
    0,
    'apteczką',
    'Зато могу подождать внизу с чаем и аптечкой.',
    'I can wait downstairs with tea and a first aid kit, though.'
  ),
  't01u5l6.s01': gap(
    1,
    'dopiero',
    'В семь я только возвращаюсь домой.',
    'I don’t get home until seven.'
  ),
  't01u5l6.07': gap(
    0,
    'najwyżej',
    'Зайти смогу, но максимум на час.',
    'I can drop by, but only for an hour at most.'
  ),
  't01u5l6.07a': gap(0, 'pizzę', 'А вот съесть пиццу я смогу!', 'But I can manage a pizza!'),
  't01u5l6.07b': gap(
    0,
    'sernik',
    'Я бы с удовольствием не пришёл, но, говорят, будет чизкейк.',
    'I’d love to stay away, but I hear there’ll be cheesecake.'
  ),
  't01u5l6.07c': gap(
    0,
    'przesiąść',
    'Кто сидит в первом ряду, ещё может пересесть.',
    'Anyone in the front row can still change seats.'
  ),
  't02u1l1.s08': gap(
    1,
    'Zanim',
    'Когда я засыпал, шкафа у меня ещё не было.',
    'Before I fell asleep, I didn’t have a wardrobe.'
  ),
  't02u1l1.07': gap(
    0,
    'Cieknie',
    'С потолка течёт, а над нами никто не живёт.',
    'Water is dripping from the ceiling, but no one lives above us.'
  ),
  't02u1l1.07a': phrase(1, 'Знаю. Рыбки тоже.', 'I know. So do the fish.'),
  't02u1l1.07b': gap(0, 'dach', 'В офисе протекает крыша.', 'The roof at the office is leaking.'),
  't02u1l1.07c': gap(
    0,
    'ślinka',
    'У меня уже час слюнки текут.',
    'My mouth’s been watering for an hour.'
  ),
  't02u1l3.s09': gap(
    1,
    'zakręciłem',
    'Чем? Я уже перекрыл воду.',
    'With what? I’ve already turned off the water.'
  ),
  't02u1l3.10': gap(0, 'wychodzi', 'Во сколько вы выходите?', 'What time are you leaving?'),
  't02u1l3.10a': gap(0, 'mój', 'Кажется, это мой зонт.', 'I think that’s my umbrella.'),
  't02u1l3.10b': gap(
    0,
    'cebulę',
    'К сожалению, в буфете кто-то резал лук.',
    'Unfortunately, someone was chopping onions in the canteen.'
  ),
  't02u1l3.10c': gap(
    0,
    'przedpokoju',
    'Висит в прихожей рядом с зеркалом.',
    'It’s hanging in the hall, next to the mirror.'
  ),
  't02u1l6.s09': gap(
    1,
    'zapukałem',
    'Я знаю, что это моя квартира, но на всякий случай постучал.',
    'I know it’s my flat, but I knocked just in case.'
  ),
  't02u1l6.07': gap(
    0,
    'melisę',
    'А соседи в это время пьют чай с мелиссой.',
    'And that’s when the neighbours drink lemon balm tea.'
  ),
  't02u1l6.07a': gap(
    0,
    'drugiego',
    'Перед взлётом мне нужно найти второго пилота.',
    'Before we take off, I need to find the co-pilot.'
  ),
  't02u1l6.07b': gap(
    0,
    'wyłączony',
    'Дважды. Он должен быть выключен.',
    'Twice. It has to be switched off.'
  ),
  't02u1l6.07c': gap(
    0,
    'oddzwonię',
    'Вчера Гамлет спросил «Быть или не быть?», а из третьего ряда ответили «Алло, я перезвоню!»',
    'Yesterday Hamlet asked “To be or not to be?” and someone in the third row replied, “Hello, I’ll call you right back!”'
  ),
  't02u2l1.s07': gap(
    1,
    'dziesiątej',
    'В девять у меня закончилось печенье, а в десять я открыла новую пачку.',
    'I ran out of biscuits at nine and opened a new packet at ten.'
  ),
  't02u2l1.10': gap(
    0,
    'zgłosiliśmy',
    'Пожалуйста, не пинайте его. Мы уже сообщили о неисправности.',
    'Please don’t kick it. We’ve already reported the fault.'
  ),
  't02u2l1.10a': phrase(1, 'Знаю. Вы начали в пять.', 'I know. You started at five.'),
  't02u2l1.10b': gap(
    0,
    'zaręczyły',
    'Двое уже обручились.',
    'Two people have already got engaged.'
  ),
  't02u2l1.10c': gap(
    0,
    'stanęła',
    'Лифт остановился, и мы вызвали помощь и принялись играть в бридж.',
    'The lift stopped, so we called for help and started playing bridge.'
  ),
  't02u2l3.s04': gap(
    1,
    'basem',
    'Двадцать лет мы пели вместе. Я пела сопрано, а она басом!',
    'We sang together for twenty years. I sang soprano and she sang bass!'
  ),
  't02u2l3.10': gap(
    0,
    'ósmej',
    'Позвони Джейсону, пусть придёт, но только после восьми.',
    'Call Dzejson to come over, but only after eight.'
  ),
  't02u2l3.10a': gap(
    0,
    'zejść',
    'Мой кот сидит на дереве и боится слезть.',
    'My cat is up a tree and is afraid to come down.'
  ),
  't02u2l3.10b': phrase(
    2,
    'Сегодня работает. Через полгода может перестать.',
    'It works today. In six months it might stop.'
  ),
  't02u2l3.10c': gap(
    0,
    'czwartym',
    'Напоминаем, что мы всего лишь на четвёртом этаже по польскому счёту.',
    'We’d like to remind you that we’re only on the fourth floor.'
  ),
  't02u2l6.s09': phrase(
    1,
    'Я заметил. Третью ночь не сплю.',
    'I’ve noticed. This is my third night without sleep.'
  ),
  't02u2l6.07': gap(0, 'mieszkaniu', 'А куртка в квартире.', 'And the jacket is in the flat.'),
  't02u2l6.07a': gap(0, 'suszarki', 'У меня сломались все фены.', 'All my hairdryers have broken.'),
  't02u2l6.07b': gap(
    0,
    'godzinę',
    'Я проверял это целый час.',
    'I spent a whole hour checking it.'
  ),
  't02u2l6.07c': gap(0, 'dalej', 'А кран так и течёт.', 'And the tap is still leaking.'),
  't02u3l1.s02': gap(
    0,
    'ściszyć',
    'Пан Джейсон, вы не могли бы сделать этот прибор потише?',
    'Mr Dzejson, could you turn that device down?'
  ),
  't02u3l1.10': phrase(
    1,
    'Спасибо, дорогой! Завтра будет восемьдесят!',
    'Thank you, darling! Tomorrow it’ll be eighty!'
  ),
  't02u3l1.10a': gap(
    0,
    'północ',
    'Полночь, а сосед играет на аккордеоне.',
    'It’s midnight and the neighbour is playing the accordion.'
  ),
  't02u3l1.10b': phrase(
    0,
    'Добрый вечер. Очень прошу прощения за беспокойство!',
    'Good evening. I’m terribly sorry to bother you!'
  ),
  't02u3l1.10c': gap(0, 'północy', 'С полуночи до шести.', 'From midnight until six.'),
  't02u3l3.s09': gap(
    1,
    'marchewki',
    'Я выключила его в самом начале, чтобы не было слышно, как я грызу морковку!',
    'I switched it off right at the start so no one would hear me crunching my carrot!'
  ),
  't02u3l3.09': gap(0, 'zatyczki', 'У меня в ушах ещё беруши.', 'I’ve still got my earplugs in.'),
  't02u3l3.09a': gap(
    0,
    'klatce',
    'Медведь только что заснул, а я всё ещё в его клетке.',
    'The bear has just fallen asleep and I’m still in its cage.'
  ),
  't02u3l3.09b': gap(
    0,
    'chowanego',
    'Я не могу разговаривать, мы играем в прятки!',
    'I can’t talk, we’re playing hide-and-seek!'
  ),
  't02u3l3.09c': gap(0, 'zostanie', 'И так ли теперь и будет.', 'And whether it’ll stay that way.'),
  't02u3l6.s01': phrase(1, 'Никого? Дорогой, даже меня?', 'No one? Darling, not even me?'),
  't02u3l6.07': gap(
    0,
    'oddychać',
    'А вы не могли бы дышать немного тише?',
    'But could you breathe a little more quietly?'
  ),
  't02u3l6.07a': gap(0, 'sąsiadka', 'Это всего лишь моя соседка!', 'It’s only my neighbour!'),
  't02u3l6.07b': gap(
    0,
    'orkiestry',
    'Чуть подальше от оркестра.',
    'A little further away from the orchestra.'
  ),
  't02u3l6.07c': gap(
    0,
    'równiej',
    'А ты не мог бы резать чуть ровнее?',
    'Could you cut a little more evenly, though?'
  ),
  't02u4l1.s02': gap(
    1,
    'przerwę',
    'Теперь твоя очередь сделать перерыв.',
    'Now it’s your turn to take a break.'
  ),
  't02u4l1.07': phrase(
    1,
    'Не волнуйтесь. Я отдыхаю за вас.',
    'Don’t worry. I’m resting on your behalf.'
  ),
  't02u4l1.07a': phrase(
    1,
    'Первая красивая. Вторая тоже.',
    'The first one is lovely. So is the second.'
  ),
  't02u4l1.07b': gap(
    0,
    'szefowej',
    'Врач запретил начальнице нервничать.',
    'The doctor told the boss she mustn’t get stressed.'
  ),
  't02u4l1.07c': gap(
    0,
    'poszła',
    'Шарлотка хотела помочь и пошла к стоматологу вместо меня.',
    'Szarlotka wanted to help, so she went to the dentist in my place.'
  ),
  't02u4l3.s06': gap(1, 'balkon', 'Она хотела только балкон.', 'All she wanted was a balcony.'),
  't02u4l3.09': gap(
    0,
    'grafiku',
    'По расписанию сегодня моя очередь шутить.',
    'According to the schedule, it’s my turn to tell jokes today.'
  ),
  't02u4l3.09a': gap(
    0,
    'Zamieniłem',
    'Я поменялся местами с клиентом.',
    'I swapped places with the customer.'
  ),
  't02u4l3.09b': gap(
    0,
    'tuńczykiem',
    'Я ничего не заказывал. С тунцом?',
    'I didn’t order anything. With tuna?'
  ),
  't02u4l3.09c': gap(
    0,
    'Zmywamy',
    'Мы с Каролиной моем посуду по очереди. Она по чётным дням, я по нечётным.',
    'Karolina and I take turns doing the dishes. She does even days, I do odd days.'
  ),
  't02u4l6.s07': phrase(
    1,
    'Если бы я постучал, никто бы не выспался.',
    'If I’d knocked, no one would have had a good night’s sleep.'
  ),
  't02u4l6.07': gap(
    0,
    'Siedem',
    'За всех соседей! Семь раз!',
    'For all the neighbours! Seven times!'
  ),
  't02u4l6.07a': gap(
    0,
    'poprowadziła',
    'Что? Она уже провела передачу?',
    'What? Has she already hosted the show?'
  ),
  't02u4l6.07b': gap(
    0,
    'zapomniał',
    'Сегодня моя очередь, но пан Рудек, кажется, забыл.',
    'It’s my turn today, but I think Mr Rudek forgot.'
  ),
  't02u4l6.07c': gap(
    0,
    'ciszej',
    'Сяду в первом ряду и буду петь чуть тише.',
    'I’ll sit in the front row and sing a little more quietly.'
  ),
  't02u5l1.s02': phrase(
    1,
    'Не может быть! Я гребу изо всех сил!',
    'Impossible! I’m rowing as hard as I can!'
  ),
  't02u5l1.07': gap(
    0,
    'maju',
    'Мы съехали в мае, а хозяин до сих пор не вернул нам залог.',
    'We moved out in May and the landlord still hasn’t returned our deposit.'
  ),
  't02u5l1.07a': gap(
    0,
    'dziesięć',
    'На ярмарке висит объявление «Чай — пять злотых, залог за кружку — десять».',
    'A sign at the fair reads “Tea costs five złoty, the deposit for the mug is ten.”'
  ),
  't02u5l1.07b': gap(
    0,
    'całe',
    'В прокате лыж залог возвращают, если лыжи вернутся целыми.',
    'At the ski hire shop, you get the deposit back if the skis come back in one piece.'
  ),
  't02u5l1.07c': gap(
    0,
    'podwójną',
    'Хозяин хочет двойной залог!',
    'The landlord wants a double deposit!'
  ),
  't02u5l3.s01': phrase(1, 'Раз ты был за рулём, тебе и платить!', 'You were driving, so you pay!'),
  't02u5l3.09': gap(1, 'kolacji', 'Он не вернул вам ужин?', 'He didn’t give you your dinner back?'),
  't02u5l3.09a': phrase(
    0,
    'Профессор, платим за такси пополам?',
    'Professor, shall we split the taxi fare fifty-fifty?'
  ),
  't02u5l3.09b': phrase(
    1,
    'С удовольствием. Только со второй половиной чего?',
    'I’d love to. But with the other half of what?'
  ),
  't02u5l3.09c': gap(
    0,
    'połowę',
    'Дорогие мои, директор хочет заплатить мне только половину!',
    'My dears, the director only wants to pay me half!'
  ),
  't02u5l6.s09': gap(
    1,
    'milczeć',
    'Только вот вам тогда надо было молчать.',
    'Except you were supposed to keep quiet then.'
  ),
  't02u5l6.07': gap(
    0,
    'ładniejszego',
    'Раз так, вы не могли бы поставить что-нибудь покрасивее?',
    'In that case, could you play something nicer?'
  ),
  't02u5l6.07a': gap(
    0,
    'ściszyć',
    'Дорогой слушатель, радио можно сделать потише!',
    'Dear listener, you can turn the radio down!'
  ),
  't02u5l6.07b': gap(0, 'Zamknęli', 'Её закрыли час назад.', 'They closed it an hour ago.'),
  't02u5l6.07c': gap(
    0,
    'zakręcać',
    'Пока не перекрывайте воду, пожалуйста.',
    'Please don’t turn off the water just yet.'
  ),
};
