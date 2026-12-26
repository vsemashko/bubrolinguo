import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'zadać pytanie': page(
    [
      'Zapytać o coś: na lekcji, w wywiadzie, na egzaminie. W zwykłej rozmowie częściej mówi się „zapytać”.',
      'Спросить о чём-то на уроке, в интервью, на экзамене. В обычном разговоре чаще скажут zapytać.',
      'To ask something in class, in an interview or an exam. In everyday talk zapytać is more common.',
    ],
    [
      ['chcę *zadać pytanie*', 'хочу задать вопрос', 'I’d like to ask a question'],
      ['*zadaj pytanie* nauczycielowi', 'задай вопрос учителю', 'ask the teacher a question'],
      ['kto *zadał pytanie*?', 'кто задал вопрос?', 'who asked the question?'],
      [
        '*zadała mi pytanie* o pracę',
        'она задала мне вопрос о работе',
        'she asked me a question about my job',
      ],
      ['*zadajesz trudne pytania*', 'ты задаёшь трудные вопросы', 'you ask difficult questions'],
    ],
    [
      [
        'Czy mogę *zadać pytanie* dotyczące umowy najmu?',
        'Можно задать вопрос по договору аренды?',
        'May I ask a question about the tenancy agreement?',
      ],
      [
        'Komisja *zadała mi pytanie* o hobby i dostała odpowiedź na czterdzieści minut.',
        'Комиссия задала мне вопрос о хобби и получила ответ на сорок минут.',
        'The examiners asked me a question about my hobby and got a forty-minute answer.',
      ],
      [
        'Kiedy prowadzący *zadał pytanie*, cała sala zaczęła nagle robić notatki.',
        'Когда ведущий задал вопрос, весь зал вдруг начал что-то записывать.',
        'When the speaker asked a question, the whole room suddenly started taking notes.',
      ],
    ],
    [
      ['*zadać pytanie* na temat pracy', 'задать вопрос о работе', 'to ask a question about work'],
      ['*zadać sobie pytanie*', 'задать себе вопрос', 'to ask yourself'],
      ['*zadawać głupie pytania*', 'задавать глупые вопросы', 'to ask silly questions'],
    ],
    [
      'Вопрос задают кому – в дательном: zadać mamie pytanie. А zapytać – с винительным: zapytać mamę.',
      'With zadać pytanie the person is in the dative: zadać mamie pytanie. With zapytać it’s the accusative: zapytać mamę.',
    ]
  ),
  'zabrać głos': page(
    [
      'Powiedzieć coś publicznie: na zebraniu, w dyskusji, na konferencji.',
      'Высказаться на людях: на собрании, в дискуссии, на конференции.',
      'To say something in public: at a meeting, in a discussion, at a conference.',
    ],
    [
      ['chcę *zabrać głos*', 'я хочу взять слово', 'I’d like to say a few words'],
      ['*zabrała głos* jako pierwsza', 'она взяла слово первой', 'she was the first to speak'],
      ['rzadko *zabieram głos*', 'я редко выступаю', 'I rarely speak up at meetings'],
      ['*zabierz głos* w tej sprawie', 'выскажись по этому вопросу', 'have your say on this'],
      ['nikt nie *zabrał głosu*', 'никто не взял слова', 'nobody spoke'],
    ],
    [
      [
        'Proszę *zabierać głos* po kolei i nie przerywać innym.',
        'Пожалуйста, высказывайтесь по очереди и не перебивайте других.',
        'Please speak one at a time and don’t interrupt others.',
      ],
      [
        'Na spotkaniu online *zabrał głos* odkurzacz i wygrał dyskusję.',
        'На онлайн-встрече слово взял пылесос и победил в споре.',
        'At the online meeting a vacuum cleaner took the floor and won the argument.',
      ],
      [
        'W dyskusji o placu zabaw *zabrały głos* także dzieci: chcą zjeżdżalni do samej lodziarni.',
        'В обсуждении детской площадки слово взяли и дети: они хотят горку до самого кафе-мороженого.',
        'The children also spoke in the discussion about the playground: they want a slide all the way to the ice cream parlour.',
      ],
    ],
    [
      ['*zabrać głos* w dyskusji', 'выступить в дискуссии', 'to speak in a discussion'],
      [
        '*zabrać głos* w sprawie remontu',
        'высказаться по поводу ремонта',
        'to have your say on the renovation',
      ],
    ],
    [
      'Слово берут, а по-польски «забирают голос»: zabrać głos, не słowo. А oddać głos – это проголосовать.',
      'Literally “to take the voice”, and it isn’t rude at all. Oddać głos, “to give the voice”, means to cast a vote.',
    ]
  ),
  'nawiązać kontakt': page(
    [
      'Zacząć z kimś rozmawiać, pisać albo współpracować.',
      'Начать с кем-то общаться, переписываться или сотрудничать.',
      'To start talking to somebody, writing to them or working with them.',
    ],
    [
      [
        '*nawiązać kontakt* z klientem',
        'установить контакт с клиентом',
        'to make contact with a client',
      ],
      [
        'łatwo *nawiązuję kontakt* z dziećmi',
        'я легко нахожу общий язык с детьми',
        'I find it easy to connect with children',
      ],
      [
        '*nawiązaliśmy kontakt* przez internet',
        'мы начали общаться через интернет',
        'we got in touch online',
      ],
      [
        '*nawiąż kontakt* z organizatorem',
        'свяжись с организатором',
        'make contact with the organiser',
      ],
    ],
    [
      [
        'Dzięki tej konferencji *nawiązałam kontakt* z firmą, w której teraz pracuję.',
        'Благодаря этой конференции я установила контакт с фирмой, в которой теперь работаю.',
        'Through that conference I made contact with the company I work for now.',
      ],
      [
        'Niemowlę przy sąsiednim stoliku *nawiązało ze mną kontakt*: rzuciło we mnie bananem.',
        'Малыш за соседним столиком установил со мной контакт: бросил в меня бананом.',
        'The baby at the next table made contact with me: it threw a banana at me.',
      ],
      [
        'Na kursie językowym łatwo *nawiązać kontakt* z ludźmi z całego świata.',
        'На языковых курсах легко завязать знакомство с людьми со всего мира.',
        'On a language course it’s easy to get to know people from all over the world.',
      ],
    ],
    [
      ['*nawiązać kontakt* wzrokowy', 'установить зрительный контакт', 'to make eye contact'],
      ['łatwo *nawiązywać kontakty*', 'легко сходиться с людьми', 'to make friends easily'],
    ],
    [
      '«Установить контакт» – nawiązać, а не ustanowić: ustanowić можно закон или рекорд.',
      'In Polish you “tie” contact: nawiązać, never zrobić kontakt. And kontakt on its own can also be a wall socket.',
    ]
  ),
  'utrzymywać kontakt': page(
    [
      'Dalej do siebie dzwonić, pisać i czasem się spotykać.',
      'Созваниваться, переписываться, иногда видеться и не терять друг друга из виду.',
      'To go on calling, writing and sometimes meeting, so that you don’t lose each other.',
    ],
    [
      [
        '*utrzymuję kontakt* z rodziną',
        'я поддерживаю связь с семьёй',
        'I keep in touch with my family',
      ],
      ['czy nadal *utrzymujecie kontakt*?', 'вы ещё общаетесь?', 'are you still in touch?'],
      [
        'długo *utrzymywali kontakt*',
        'они долго поддерживали связь',
        'they stayed in touch for a long time',
      ],
      ['nie *utrzymujemy kontaktu*', 'мы не общаемся', 'we’re not in touch'],
      [
        'chcę *utrzymywać kontakt* z kolegami ze studiów',
        'хочу поддерживать связь с однокурсниками',
        'I want to keep in touch with my friends from university',
      ],
    ],
    [
      [
        'Po studiach *utrzymuję kontakt* tylko z dwiema osobami z grupy.',
        'После университета я поддерживаю связь только с двумя людьми из группы.',
        'Since university I’ve only kept in touch with two people from my group.',
      ],
      [
        'Dziadek *utrzymuje kontakt* z całą rodziną, odkąd nauczył się wysyłać naklejki.',
        'Дедушка на связи со всей роднёй с тех пор, как научился отправлять стикеры.',
        'Grandpa has kept in touch with the whole family ever since he learnt to send stickers.',
      ],
      [
        'Teodor *utrzymuje kontakt* z hydraulikiem, chociaż nic nie cieknie. To się nazywa planowanie.',
        'Теодор поддерживает связь с сантехником, хотя ничего не течёт. Это называется «планирование».',
        'Teodor keeps in touch with the plumber although nothing is leaking. That’s called planning.',
      ],
    ],
    [
      ['*utrzymywać stały kontakt*', 'быть на постоянной связи', 'to stay in constant contact'],
      ['*utrzymywać kontakt* telefoniczny', 'общаться по телефону', 'to keep in touch by phone'],
      ['*utrzymywać kontakt* wzrokowy', 'поддерживать зрительный контакт', 'to keep eye contact'],
    ],
    [
      'Utrzymywać rodzinę – это содержать семью, а поддерживать с ней связь – utrzymywać kontakt z rodziną.',
      'Mind the object: utrzymywać rodzinę is to support a family with money, utrzymywać kontakt z rodziną is to keep in touch with them.',
    ]
  ),
  'dotrzymać słowa': page(
    ['Zrobić to, co się obiecało.', 'Сделать то, что было обещано.', 'To do what you promised.'],
    [
      ['zawsze *dotrzymuję słowa*', 'я всегда держу слово', 'I always keep my word'],
      ['*dotrzymaj słowa*', 'сдержи слово', 'keep your word'],
      ['nie *dotrzymała słowa*', 'она не сдержала слова', 'she didn’t keep her word'],
      ['czy oni *dotrzymają słowa*?', 'они сдержат слово?', 'will they keep their word?'],
      ['*dotrzymał danego słowa*', 'он сдержал данное слово', 'he was true to his word'],
    ],
    [
      [
        'Firma *dotrzymała słowa* i oddała mi pieniądze w ciągu tygodnia.',
        'Фирма сдержала слово и вернула мне деньги в течение недели.',
        'The company kept its word and refunded me within a week.',
      ],
      [
        'Wierzę jej, bo jeszcze nigdy się nie zdarzyło, żeby nie *dotrzymała słowa*.',
        'Я ей верю: ещё не было случая, чтобы она не сдержала слова.',
        'I believe her, because she has never once failed to keep her word.',
      ],
      [
        'Dzejson obiecał klientce krótszą grzywkę i *dotrzymał słowa*. Grzywki prawie nie widać.',
        'Джейсон обещал клиентке чёлку покороче и сдержал слово. Чёлки почти не видно.',
        'Dzejson promised a client a shorter fringe and kept his word. You can hardly see it.',
      ],
    ],
    [
      [
        'człowiek, który *dotrzymuje słowa*',
        'человек, который держит слово',
        'someone who keeps their word',
      ],
      [
        '*dotrzymać słowa* danego przyjacielowi',
        'сдержать слово, данное другу',
        'to keep your word to a friend',
      ],
    ],
    [
      '«Держать слово» – dotrzymywać и родительный падеж: słowa. Trzymać słowo по-польски не говорят.',
      'The noun is in the genitive: dotrzymać słowa. Plain trzymać, “to hold”, doesn’t work here.',
    ]
  ),
  'dotrzymać towarzystwa': page(
    [
      'Być z kimś, żeby nie był sam: przy stole, w drodze, w poczekalni.',
      'Побыть с кем-то, чтобы он не скучал один: за столом, в дороге, в очереди.',
      'To stay with somebody so that they aren’t alone: at the table, on the way, in a waiting room.',
    ],
    [
      ['*dotrzymam ci towarzystwa*', 'я составлю тебе компанию', 'I’ll keep you company'],
      ['kto mi *dotrzyma towarzystwa*?', 'кто составит мне компанию?', 'who’ll keep me company?'],
      ['*dotrzymaj towarzystwa* gościom', 'составь компанию гостям', 'keep the guests company'],
      [
        'obiecała *dotrzymać towarzystwa* babci',
        'она обещала составить компанию бабушке',
        'she promised to keep Grandma company',
      ],
      [
        'w pociągu *dotrzymywała nam towarzystwa* gitara',
        'в поезде компанию нам составляла гитара',
        'on the train a guitar kept us company',
      ],
    ],
    [
      [
        'Idę na pocztę, chcesz mi *dotrzymać towarzystwa*?',
        'Я иду на почту, составишь мне компанию?',
        'I’m going to the post office, do you want to keep me company?',
      ],
      [
        'W poczekalni *dotrzymywał nam towarzystwa* automat. Kawy nie dawał, ale ładnie szumiał.',
        'В зале ожидания компанию нам составлял автомат. Кофе он не давал, но приятно гудел.',
        'In the waiting room a vending machine kept us company. It gave no coffee, but it hummed nicely.',
      ],
      [
        'Kiedy pracuję w nocy, *dotrzymuje mi towarzystwa* Karolina, a właściwie jej głos z radia.',
        'Когда я работаю ночью, компанию мне составляет Каролина, точнее, её голос из радио.',
        'When I work at night, Karolina keeps me company, or rather her voice on the radio does.',
      ],
    ],
    [
      [
        '*dotrzymać komuś towarzystwa* przy kolacji',
        'составить кому-то компанию за ужином',
        'to keep somebody company over dinner',
      ],
      [
        '*dotrzymać komuś towarzystwa* w podróży',
        'составить кому-то компанию в дороге',
        'to keep somebody company on a journey',
      ],
    ],
    [
      'Кому – дательный, а towarzystwo – в родительном: dotrzymać babci towarzystwa. Kompania здесь не подойдёт: это прежде всего рота солдат.',
      'The person is in the dative and the company in the genitive: dotrzymać babci towarzystwa.',
    ]
  ),
  'stracić cierpliwość': page(
    [
      'Zdenerwować się, bo coś trwa za długo albo ciągle się powtarza.',
      'Разозлиться из-за того, что всё тянется слишком долго или без конца повторяется.',
      'To get annoyed because something takes too long or keeps happening.',
    ],
    [
      ['powoli *tracę cierpliwość*', 'я понемногу теряю терпение', 'I’m slowly losing patience'],
      [
        'w końcu *stracił cierpliwość*',
        'в конце концов он потерял терпение',
        'in the end he lost patience',
      ],
      ['łatwo *tracisz cierpliwość*', 'ты легко теряешь терпение', 'you lose patience easily'],
      ['zaraz *stracę cierpliwość*', 'моё терпение сейчас лопнет', 'I’m about to lose patience'],
      ['nie *trać cierpliwości*', 'не теряй терпения', 'don’t lose patience'],
    ],
    [
      [
        'Po godzinie na infolinii *straciłem cierpliwość* i się rozłączyłem.',
        'Через час на горячей линии я потерял терпение и положил трубку.',
        'After an hour on the helpline I lost patience and hung up.',
      ],
      [
        'Nauczycielka nigdy nie *traci do nas cierpliwości*, nawet kiedy mylimy przypadki.',
        'Учительница никогда не теряет с нами терпения, даже когда мы путаем падежи.',
        'Our teacher never loses patience with us, even when we mix up the cases.',
      ],
      [
        'Szarlotka *straciła cierpliwość* do piekarnika i pierwszy raz w życiu kupiła ciasto w sklepie.',
        'У Шарлотки лопнуло терпение из-за духовки, и она впервые в жизни купила пирог в магазине.',
        'Szarlotka lost patience with the oven and bought a shop cake for the first time in her life.',
      ],
    ],
    [
      [
        '*stracić cierpliwość* do komputera',
        'потерять терпение из-за компьютера',
        'to lose patience with the computer',
      ],
      ['szybko *tracić cierpliwość*', 'быстро терять терпение', 'to be quick to lose patience'],
    ],
    [
      'Терпение с кем-то – по-польски do и родительный: stracić cierpliwość do dzieci. После nie – cierpliwości: nie tracę cierpliwości.',
      'Patience with somebody is do plus the genitive: stracić cierpliwość do dzieci. After nie it’s cierpliwości: nie tracę cierpliwości.',
    ]
  ),
  'mieć pretensje': page(
    [
      'Uważać, że ktoś zrobił coś źle, i mówić mu o tym albo się na niego gniewać.',
      'Считать, что с тобой поступили нехорошо, и упрекать человека или обижаться на него.',
      'To think somebody has treated you badly, and to be cross with them or say so.',
    ],
    [
      ['*mam pretensje* do siebie', 'я виню себя', 'I blame myself'],
      ['o co *masz pretensje*?', 'что тебя не устраивает?', 'what are you complaining about?'],
      [
        '*miała pretensje* do szefa',
        'она была в обиде на начальника',
        'she was upset with her boss',
      ],
      [
        '*mają pretensje* o hałas',
        'они недовольны из-за шума',
        'they’re complaining about the noise',
      ],
      ['nie *miej do mnie pretensji*', 'не обижайся на меня', 'don’t hold it against me'],
    ],
    [
      [
        'Nie *mam do ciebie pretensji* o spóźnienie, autobus stał w korku.',
        'Я на тебя не в обиде за опоздание: автобус стоял в пробке.',
        'I don’t hold it against you that you were late, the bus was stuck in traffic.',
      ],
      [
        'Klient *miał pretensje*, że zupa jest za gorąca, a po kwadransie, że za zimna.',
        'Клиент был недоволен, что суп слишком горячий, а через четверть часа – что слишком холодный.',
        'The customer complained that the soup was too hot and, a quarter of an hour later, that it was too cold.',
      ],
      [
        'Rodzice *mają do mnie pretensje*, że za rzadko dzwonię.',
        'Родители упрекают меня, что я слишком редко звоню.',
        'My parents complain that I don’t call often enough.',
      ],
    ],
    [
      ['*mieć pretensje* do kogoś', 'быть в обиде на кого-то', 'to hold it against somebody'],
      [
        '*mieć pretensje* o pieniądze',
        'предъявлять претензии из-за денег',
        'to have a grievance about money',
      ],
    ],
    [
      'К кому – do и родительный, за что – o и винительный: mam do brata pretensje o bałagan. А претензия в магазине – reklamacja.',
      'Do plus genitive for the person, o plus accusative for the reason: mam do brata pretensje o bałagan. It’s a grievance, not a pretence.',
    ]
  ),
  'złożyć życzenia': page(
    [
      'Powiedzieć komuś „wszystkiego najlepszego” z okazji święta, urodzin albo ślubu.',
      'Сказать кому-то «всего наилучшего» в праздник, в день рождения или на свадьбе.',
      'To say “all the best” to somebody on a holiday, a birthday or at a wedding.',
    ],
    [
      [
        '*złożyliśmy życzenia* młodej parze',
        'мы поздравили молодожёнов',
        'we gave the newlyweds our best wishes',
      ],
      ['*złóż życzenia* dziadkowi', 'поздравь дедушку', 'give Grandpa your best wishes'],
      [
        '*składam życzenia* przez telefon',
        'я поздравляю по телефону',
        'I give my best wishes over the phone',
      ],
      [
        '*składam ci najlepsze życzenia*',
        'поздравляю тебя и желаю всего самого лучшего',
        'I wish you all the very best',
      ],
      [
        'w Wigilię wszyscy *składają sobie życzenia*',
        'в сочельник все желают друг другу добра',
        'on Christmas Eve everybody exchanges good wishes',
      ],
    ],
    [
      [
        'Z okazji świąt pragniemy *złożyć Państwu serdeczne życzenia* zdrowia i spokoju.',
        'Сердечно поздравляем Вас с праздниками и желаем здоровья и спокойствия.',
        'We send you our warmest holiday wishes of good health and peace.',
      ],
      [
        'Pierwszy *złożył mi życzenia* urodzinowe bank, a zaraz po nim dentysta.',
        'Первым с днём рождения меня поздравил банк, а сразу за ним – стоматолог.',
        'The first to wish me a happy birthday was my bank, closely followed by my dentist.',
      ],
      [
        'Muszę jeszcze *złożyć życzenia* teściowej, dziś Dzień Matki.',
        'Мне ещё надо поздравить тёщу: сегодня День матери.',
        'I still have to wish my mother-in-law a happy Mother’s Day.',
      ],
    ],
    [
      [
        '*złożyć życzenia* z okazji urodzin',
        'поздравить с днём рождения',
        'to wish somebody a happy birthday',
      ],
      [
        '*składać życzenia* świąteczne',
        'поздравлять с Рождеством или Пасхой',
        'to give Christmas or Easter greetings',
      ],
    ],
    [
      'Кого поздравляют – в дательном: złożyć mamie życzenia. А gratulować – это поздравлять с успехом: gratuluję awansu.',
      'The person is in the dative: złożyć mamie życzenia. Gratulować is for an achievement, not for a birthday or Christmas.',
    ]
  ),
  'zawracać głowę': page(
    [
      'Przeszkadzać komuś czymś mało ważnym.',
      'Отвлекать кого-то мелочами, когда ему не до того.',
      'To bother somebody with something that isn’t important.',
    ],
    [
      ['przepraszam, że *zawracam głowę*', 'извините, что беспокою', 'sorry to bother you'],
      [
        '*zawracali głowę* sekretarce',
        'они приставали к секретарше',
        'they kept bothering the secretary',
      ],
      ['po co *zawracać głowę* lekarzowi?', 'зачем беспокоить врача?', 'why bother the doctor?'],
      [
        'brat ciągle *zawraca mi głowę*',
        'брат вечно ко мне пристаёт',
        'my brother keeps pestering me',
      ],
      ['nie *zawracaj mi głowy*', 'не морочь мне голову', 'stop bothering me'],
    ],
    [
      [
        'Nie chcę *zawracać panu głowy*, ale czy ten pociąg na pewno jedzie do Gdyni?',
        'Не хочу вас беспокоить, но этот поезд точно идёт в Гдыню?',
        'I don’t want to bother you, but is this train definitely going to Gdynia?',
      ],
      [
        'Wnuk tak długo *zawracał babci głowę* lodami, że zjadła je sama.',
        'Внук так долго приставал к бабушке с мороженым, что она съела его сама.',
        'The boy pestered his grandmother about the ice cream for so long that she ate it herself.',
      ],
      [
        'Komputer co godzinę *zawraca mi głowę* aktualizacją, której już trzy razy odmówiłem.',
        'Компьютер каждый час пристаёт ко мне с обновлением, от которого я уже три раза отказался.',
        'Every hour my computer pesters me about an update I’ve already refused three times.',
      ],
    ],
    [
      ['*zawracać głowę* drobiazgami', 'приставать с мелочами', 'to bother somebody with trifles'],
      [
        'przepraszać za *zawracanie głowy*',
        'извиняться за беспокойство',
        'to apologise for the trouble',
      ],
    ],
    [
      'Дословно «поворачивать голову назад». Кому – в дательном, а после nie – głowy: nie zawracaj mi głowy. Это звучит резко, незнакомым так не говорят.',
      'The person is in the dative, and after nie it’s głowy: nie zawracaj mi głowy. That sounds rather rude, so keep it for people you know well.',
    ]
  ),
  'mieć rację': page(
    [
      'Mówić albo myśleć tak, jak jest naprawdę.',
      'Говорить или думать так, как есть на самом деле.',
      'To say or think what is actually true.',
    ],
    [
      ['tak, *masz rację*', 'да, это правда', 'yes, you’re right'],
      ['kto *ma rację*?', 'кто прав?', 'who is right?'],
      ['*mieli rację* co do ceny', 'насчёт цены они были правы', 'they were right about the price'],
      ['*ma pan całkowitą rację*', 'вы совершенно правы', 'you’re absolutely right'],
      ['nie *masz racji*', 'это не так, ты ошибаешься', 'you’re wrong'],
      ['klient zawsze *ma rację*', 'клиент всегда прав', 'the customer is always right'],
    ],
    [
      [
        'Trenerka *miała rację*: po dwóch tygodniach ćwiczeń plecy przestały boleć.',
        'Тренер была права: через две недели упражнений спина перестала болеть.',
        'My trainer was right: after two weeks of exercises my back stopped hurting.',
      ],
      [
        'Obie strony *mają trochę racji*, więc spotkajmy się w połowie drogi.',
        'Обе стороны в чём-то правы, так что давайте встретимся на полпути.',
        'Both sides have a point, so let’s meet halfway.',
      ],
      [
        'Teodor lubi *mieć rację*, dlatego najpierw sprawdza, a dopiero potem się kłóci.',
        'Теодор любит быть правым, поэтому сначала проверяет, а уже потом спорит.',
        'Teodor likes being right, so he checks first and argues later.',
      ],
    ],
    [
      ['*mieć rację* w tej sprawie', 'быть правым в этом вопросе', 'to be right about this'],
      [
        'przyznać, że ktoś *ma rację*',
        'признать, что кто-то прав',
        'to admit that somebody is right',
      ],
    ],
    [
      'Правоту по-польски «имеют»: mam rację, а не jestem prawy (это «правый» о руке или «честный»). После nie – racji: nie masz racji.',
      'Poles “have” right: mam rację, never jestem prawy (that means right-hand or upright). After nie it’s racji: nie masz racji.',
    ]
  ),
  'dojść do porozumienia': page(
    [
      'Po rozmowie ustalić coś, na co wszyscy się zgadzają.',
      'Поговорить и найти решение, с которым согласны все.',
      'To talk until you find something everybody agrees to.',
    ],
    [
      [
        '*dojść do porozumienia* z szefem',
        'прийти к соглашению с начальником',
        'to reach an agreement with the boss',
      ],
      [
        'wreszcie *doszliśmy do porozumienia*',
        'мы наконец договорились',
        'we have finally reached an agreement',
      ],
      ['czy *dojdziecie do porozumienia*?', 'вы договоритесь?', 'will you come to an agreement?'],
      [
        'powoli *dochodzimy do porozumienia*',
        'мы понемногу приходим к согласию',
        'we’re slowly coming to an agreement',
      ],
      ['*dojdźmy do porozumienia*', 'давайте договоримся', 'let’s come to an agreement'],
    ],
    [
      [
        'Właściciel i lokator *doszli do porozumienia*: czynsz zostaje, a okna będą nowe.',
        'Хозяин и жилец пришли к соглашению: плата остаётся прежней, а окна будут новые.',
        'The landlord and the tenant reached an agreement: the rent stays the same and the windows will be new.',
      ],
      [
        'Bociana i pan Rudek *doszli do porozumienia*: ona śpiewa, kiedy jego nie ma w domu.',
        'Бочана и Рудек пришли к соглашению: она поёт, когда его нет дома.',
        'Bociana and Rudek have reached an agreement: she sings when he’s out.',
      ],
      [
        'Tak długo *dochodziliśmy do porozumienia* w sprawie filmu, że zamknęli kino.',
        'Мы так долго договаривались, какой фильм посмотреть, что кинотеатр закрылся.',
        'It took us so long to agree on a film that the cinema closed.',
      ],
    ],
    [
      ['*dojść do porozumienia* w sprawie ceny', 'договориться о цене', 'to agree on a price'],
      [
        'z trudem *dojść do porozumienia*',
        'с трудом прийти к соглашению',
        'to struggle to reach an agreement',
      ],
    ],
    [
      '«Прийти к чему-то» – dojść do и родительный: dojść do porozumienia, dojść do wniosku. Przyjść здесь не говорят.',
      'It’s dojść do plus the genitive, just as in dojść do wniosku, “to come to a conclusion”. Przyjść doesn’t work here.',
    ]
  ),
  'zrobić wrażenie': page(
    [
      'Tak się komuś spodobać albo tak kogoś zaskoczyć, że długo to pamięta.',
      'Так понравиться или удивить, что это запомнят надолго.',
      'To please or surprise somebody so much that they remember it.',
    ],
    [
      [
        'chcę *zrobić wrażenie* na komisji',
        'хочу произвести впечатление на комиссию',
        'I want to impress the examiners',
      ],
      ['to *robi wrażenie*!', 'впечатляет!', 'that’s impressive!'],
      [
        '*zrobiła wrażenie* na wszystkich',
        'она произвела впечатление на всех',
        'she impressed everybody',
      ],
      [
        '*zrobiliście dobre wrażenie*',
        'вы произвели хорошее впечатление',
        'you made a good impression',
      ],
      [
        'to nie *zrobi wrażenia* na szefie',
        'начальника этим не удивишь',
        'that won’t impress the boss',
      ],
    ],
    [
      [
        'Na rozmowie kwalifikacyjnej *zrobiła wrażenie* znajomością trzech języków.',
        'На собеседовании она произвела впечатление знанием трёх языков.',
        'At the job interview she impressed them with her knowledge of three languages.',
      ],
      [
        'Widok z wieży *zrobił na nas duże wrażenie*, a liczba schodów jeszcze większe.',
        'Вид с башни произвёл на нас большое впечатление, а количество ступенек – ещё большее.',
        'The view from the tower made a big impression on us, and the number of stairs an even bigger one.',
      ],
      [
        'Dzejson podniósł fotel razem z klientem. *Zrobiło to wrażenie*, zwłaszcza na kliencie.',
        'Джейсон поднял кресло вместе с клиентом. Все были под впечатлением, особенно клиент.',
        'Dzejson lifted the chair with the client in it. It made an impression, especially on the client.',
      ],
    ],
    [
      ['*zrobić wrażenie* na kimś', 'произвести на кого-то впечатление', 'to impress somebody'],
      ['*zrobić ogromne wrażenie*', 'произвести огромное впечатление', 'to make a huge impression'],
      [
        '*robić wrażenie* spokojnego człowieka',
        'производить впечатление спокойного человека',
        'to come across as a calm person',
      ],
    ],
    [
      'На кого – по-польски предложный: zrobić wrażenie na kliencie, а не na klienta. И глагол здесь простой: zrobić.',
      'Na takes the locative here: zrobić wrażenie na kliencie, not na klienta. And “to have an impression” is mieć wrażenie.',
    ]
  ),
  'okazać szacunek': page(
    [
      'Zachować się tak, żeby było widać, że kogoś szanujesz.',
      'Вести себя так, чтобы уважение было видно: в словах, жестах, поступках.',
      'To let your respect be seen in what you say and do.',
    ],
    [
      [
        '*okazać szacunek* rodzicom',
        'проявить уважение к родителям',
        'to show respect to your parents',
      ],
      ['*okaż szacunek* ludziom', 'прояви уважение к людям', 'show people some respect'],
      [
        'zawsze *okazywała szacunek* pracownikom',
        'она всегда относилась к сотрудникам с уважением',
        'she always treated her staff with respect',
      ],
      [
        '*okazali nam duży szacunek*',
        'к нам отнеслись с большим уважением',
        'they showed us great respect',
      ],
      [
        'nie *okazują jej szacunku*',
        'они не проявляют к ней уважения',
        'they don’t show her any respect',
      ],
    ],
    [
      [
        'Nie trzeba się ze mną zgadzać, wystarczy *okazać mi szacunek*.',
        'Со мной не обязательно соглашаться, достаточно проявить уважение.',
        'You don’t have to agree with me, just show me some respect.',
      ],
      [
        'W tym domu *okazuje się szacunek* babcinym pierogom: przy jedzeniu nikt nie mówi.',
        'В этом доме к бабушкиным вареникам относятся с уважением: за едой все молчат.',
        'In this house Grandma’s pierogi are treated with respect: nobody talks while eating.',
      ],
      [
        'Punktualność to najprostszy sposób, żeby *okazać szacunek* rozmówcy.',
        'Пунктуальность – самый простой способ проявить уважение к собеседнику.',
        'Being on time is the simplest way to show respect to the person you’re meeting.',
      ],
    ],
    [
      ['*okazać komuś szacunek*', 'проявить к кому-то уважение', 'to show somebody respect'],
      [
        '*okazywać szacunek* starszym',
        'уважительно относиться к старшим',
        'to show respect to older people',
      ],
    ],
    [
      'К кому – в дательном, без предлога: okazać szacunek rodzicom. Но без глагола – dla: szacunek dla rodziców.',
      'With okazać the person is in the dative: okazać szacunek rodzicom. Without the verb it’s dla: szacunek dla rodziców.',
    ]
  ),
  'mieć zaufanie do': page(
    [
      'Wierzyć, że ktoś jest uczciwy i nie zawiedzie.',
      'Верить, что человек честный и не подведёт.',
      'To believe that somebody is honest and won’t let you down.',
    ],
    [
      ['*mam zaufanie do* lekarzy', 'я доверяю врачам', 'I trust doctors'],
      [
        'czy *masz zaufanie do* tej firmy?',
        'ты доверяешь этой фирме?',
        'do you trust this company?',
      ],
      [
        'zawsze *miała zaufanie do* brata',
        'она всегда доверяла брату',
        'she always trusted her brother',
      ],
      [
        'trzeba *mieć zaufanie do* siebie',
        'надо верить в себя',
        'you need to have confidence in yourself',
      ],
      ['nie *mam do niego zaufania*', 'у меня нет к нему доверия', 'I don’t trust him'],
    ],
    [
      [
        'Klienci *mają zaufanie do* sklepów, które bez problemu przyjmują zwroty.',
        'Покупатели доверяют магазинам, которые без проблем принимают возврат.',
        'Customers trust shops that accept returns without any fuss.',
      ],
      [
        'Profesor *ma zaufanie do* swojej pamięci, dlatego trzeci raz kupił tę samą książkę.',
        'Профессор доверяет своей памяти, поэтому купил одну и ту же книгу в третий раз.',
        'The professor trusts his memory, which is why he has bought the same book for the third time.',
      ],
      [
        'Nie *mam zaufania do* krzeseł, które sam zbudowałem, więc goście siedzą na kanapie.',
        'Я не доверяю стульям, которые сам же и собрал, поэтому гости сидят на диване.',
        'I don’t trust the chairs I built myself, so the guests sit on the sofa.',
      ],
    ],
    [
      [
        '*mieć pełne zaufanie do* kogoś',
        'полностью доверять кому-то',
        'to trust somebody completely',
      ],
      ['*mieć zaufanie do* ludzi', 'доверять людям', 'to trust people'],
    ],
    [
      'Здесь do и родительный: mam zaufanie do siostry. А глагол ufać – с дательным, как в русском: ufam siostrze.',
      'The noun takes do with the genitive: mam zaufanie do siostry. The verb ufać takes the dative: ufam siostrze.',
    ]
  ),
  'wejść w słowo': page(
    [
      'Zacząć mówić, zanim ktoś inny skończy.',
      'Заговорить, пока другой ещё не закончил.',
      'To start talking before somebody else has finished.',
    ],
    [
      ['*weszła w słowo* szefowi', 'она перебила начальника', 'she cut in on her boss'],
      ['przepraszam, że *wchodzę w słowo*', 'извините, что перебиваю', 'sorry to interrupt'],
      [
        'nieładnie jest *wchodzić w słowo* starszym',
        'некрасиво перебивать старших',
        'it’s rude to cut in on older people',
      ],
      ['*wszedł mi w słowo*', 'он меня перебил', 'he cut me off'],
      ['nie *wchodź mi w słowo*', 'не перебивай меня', 'don’t interrupt me'],
    ],
    [
      [
        'Goście w tej audycji tak często *wchodzą sobie w słowo*, że nic nie rozumiem.',
        'Гости в этой передаче так часто перебивают друг друга, что я ничего не понимаю.',
        'The guests on this programme cut in on each other so often that I can’t follow anything.',
      ],
      [
        'Zapytałem, czy mnie słucha, a on *wszedł mi w słowo* i powiedział, że tak.',
        'Я спросил, слушает ли он меня, а он перебил меня и сказал, что да.',
        'I asked if he was listening, and he cut me off to say yes.',
      ],
      [
        'Mogę najpierw skończyć? Zawsze *wchodzisz mi w słowo* w najważniejszym momencie.',
        'Можно я сначала договорю? Ты всегда перебиваешь меня на самом важном месте.',
        'Can I finish first? You always interrupt me at the most important moment.',
      ],
    ],
    [
      ['*wejść komuś w słowo*', 'перебить кого-то', 'to cut somebody off'],
      ['bez przerwy *wchodzić w słowo*', 'постоянно перебивать', 'to keep interrupting'],
    ],
    [
      '«Перебить кого-то» – винительный, а здесь дательный: wejść szefowi w słowo, wszedł mi w słowo. Дословно «войти в слово».',
      'The person is in the dative: wejść szefowi w słowo, wszedł mi w słowo. Literally “to walk into somebody’s word”.',
    ]
  ),
  'zmienić temat': page(
    [
      'Zacząć mówić o czymś innym, często po to, żeby uniknąć trudnej rozmowy.',
      'Заговорить о другом, часто чтобы уйти от неприятного разговора.',
      'To start talking about something else, often to get out of an awkward conversation.',
    ],
    [
      ['*zmieńmy temat*', 'давай сменим тему', 'let’s change the subject'],
      ['szybko *zmieniła temat*', 'она быстро сменила тему', 'she quickly changed the subject'],
      ['znowu *zmieniasz temat*', 'ты опять уходишь от темы', 'you’re changing the subject again'],
      ['spróbuję *zmienić temat*', 'попробую сменить тему', 'I’ll try to change the subject'],
      ['nie *zmieniaj tematu*', 'не меняй тему', 'don’t change the subject'],
    ],
    [
      [
        'Kiedy zrobiło się nieprzyjemnie, gospodyni *zmieniła temat* i podała herbatę.',
        'Когда стало неловко, хозяйка сменила тему и подала чай.',
        'When things got awkward, the hostess changed the subject and served tea.',
      ],
      [
        '*Zmieniając temat*: czy ktoś widział moje kluczyki do samochodu?',
        'Кстати, о другом: никто не видел мои ключи от машины?',
        'To change the subject: has anyone seen my car keys?',
      ],
      [
        'Zapytałem o dług, a kolega tak pięknie *zmienił temat*, że pożyczyłem mu jeszcze sto złotych.',
        'Я спросил про долг, а приятель так красиво сменил тему, что я одолжил ему ещё сто злотых.',
        'I asked about the money he owed me, and he changed the subject so beautifully that I lent him another hundred zlotys.',
      ],
    ],
    [
      [
        '*zmienić temat* rozmowy',
        'сменить тему разговора',
        'to change the subject of the conversation',
      ],
      [
        '*zmienić temat* pracy dyplomowej',
        'сменить тему диплома',
        'to change the topic of your thesis',
      ],
    ],
    [
      'Temat – мужского рода: trudny temat, ten temat. После nie – tematu: nie zmieniaj tematu.',
      'After nie it’s the genitive: nie zmieniaj tematu. The subject you study at school is przedmiot, not temat.',
    ]
  ),
  'utrzymać w tajemnicy': page(
    [
      'Nikomu o czymś nie mówić, chociaż się o tym wie.',
      'Знать о чём-то и никому не рассказывать.',
      'To know something and tell nobody.',
    ],
    [
      ['*utrzymać w tajemnicy* adres', 'сохранить адрес в тайне', 'to keep an address secret'],
      [
        '*utrzymali w tajemnicy* swój ślub',
        'они сохранили свою свадьбу в тайне',
        'they kept their wedding secret',
      ],
      [
        '*utrzymywała w tajemnicy* nową pracę',
        'она скрывала, что у неё новая работа',
        'she was keeping her new job secret',
      ],
      ['*utrzymaj to w tajemnicy*', 'сохрани это в тайне', 'keep it secret'],
      [
        'nie *utrzymamy tego w tajemnicy*',
        'мы не сможем это скрыть',
        'we won’t be able to keep it secret',
      ],
    ],
    [
      [
        'Firma *utrzymuje w tajemnicy* datę premiery nowego telefonu.',
        'Фирма держит в секрете дату выхода нового телефона.',
        'The company is keeping the launch date of its new phone secret.',
      ],
      [
        'Szarlotka *utrzymuje przepis w tajemnicy*. Wszyscy zgadują, a ona zapisuje ich pomysły.',
        'Шарлотка держит рецепт в секрете. Все гадают, а она записывает их идеи.',
        'Szarlotka keeps the recipe secret. Everybody guesses, and she writes their ideas down.',
      ],
      [
        'W naszym bloku niczego nie da się *utrzymać w tajemnicy*, bo ściany są z kartonu.',
        'В нашем доме ничего не сохранишь в тайне: стены картонные.',
        'You can’t keep anything secret in our block, because the walls are paper-thin.',
      ],
    ],
    [
      ['*utrzymywać w ścisłej tajemnicy*', 'держать в строжайшей тайне', 'to keep strictly secret'],
      [
        '*utrzymać w tajemnicy* przed rodziną',
        'скрыть от семьи',
        'to keep secret from your family',
      ],
    ],
    [
      'От кого скрывают – przed и творительный: utrzymać w tajemnicy przed szefem. Предлог od здесь не подходит.',
      'You keep it secret przed kimś, with the instrumental: w tajemnicy przed szefem. Od, “from”, doesn’t work here.',
    ]
  ),
  'dać do zrozumienia': page(
    [
      'Pokazać coś, ale nie wprost: miną, gestem, aluzją.',
      'Показать, не говоря прямо: взглядом, жестом, намёком.',
      'To let somebody know without quite saying it: by a look, a gesture, a hint.',
    ],
    [
      [
        '*dała do zrozumienia*, że się spieszy',
        'она дала понять, что спешит',
        'she let it be known that she was in a hurry',
      ],
      [
        'wyraźnie *dał do zrozumienia*, że jest zły',
        'он ясно дал понять, что злится',
        'he made it clear that he was angry',
      ],
      [
        '*dają do zrozumienia*, że to koniec',
        'они дают понять, что это конец',
        'they’re letting us know it’s over',
      ],
      [
        '*daj mu do zrozumienia*, że nie masz czasu',
        'дай ему понять, что тебе некогда',
        'let him know you haven’t got time',
      ],
      [
        'co chcesz mi *dać do zrozumienia*?',
        'на что ты намекаешь?',
        'what are you trying to tell me?',
      ],
    ],
    [
      [
        'Kierowniczka *dała do zrozumienia*, że w tym roku podwyżek nie będzie.',
        'Начальница дала понять, что в этом году зарплату не повысят.',
        'The manager made it clear that there would be no pay rises this year.',
      ],
      [
        'Kelner *dał nam do zrozumienia*, że zamykają: zgasił światło nad naszym stolikiem.',
        'Официант дал нам понять, что они закрываются: погасил свет над нашим столиком.',
        'The waiter let us know they were closing: he switched off the light above our table.',
      ],
      [
        'Pan Rudek *daje do zrozumienia*, że impreza się skończyła: przychodzi w piżamie po swoje krzesło.',
        'Рудек даёт понять, что вечеринка окончена: приходит в пижаме за своим стулом.',
        'Rudek lets people know the party is over: he turns up in his pyjamas to collect his chair.',
      ],
    ],
    [
      ['delikatnie *dać do zrozumienia*', 'деликатно намекнуть', 'to drop a gentle hint'],
      ['jasno *dać do zrozumienia*', 'ясно дать понять', 'to make it perfectly clear'],
    ],
    [
      '«Дать понять» дословно не переводится: нужно не dać zrozumieć, а dać do zrozumienia. Кому – в дательном: dać szefowi do zrozumienia.',
      'The person is in the dative: dać szefowi do zrozumienia. It can be a soft hint or, with wyraźnie, a very clear message.',
    ]
  ),
  'mieć coś przeciwko': page(
    [
      'Nie zgadzać się na coś albo kogoś nie lubić. Najczęściej w pytaniu albo z „nic”.',
      'Быть несогласным или недовольным. Чаще всего в вопросе или с отрицанием: nie mam nic przeciwko.',
      'To object to something. Mostly in questions or in the negative: nie mam nic przeciwko.',
    ],
    [
      ['czy *masz coś przeciwko*?', 'ты не против?', 'do you mind?'],
      [
        '*mam coś przeciwko* takim żartom',
        'мне не нравятся такие шутки',
        'I do object to jokes like that',
      ],
      [
        '*mieli coś przeciwko* psom',
        'они имели что-то против собак',
        'they had something against dogs',
      ],
      ['nie *mam nic przeciwko*', 'я не против', 'I don’t mind'],
      [
        'nikt nie *miał nic przeciwko* zmianie',
        'против изменения никто не возражал',
        'nobody objected to the change',
      ],
    ],
    [
      [
        'Czy *ma pani coś przeciwko* temu, żebym zaparkował obok?',
        'Вы не возражаете, если я припаркуюсь рядом?',
        'Would you mind if I parked next to you?',
      ],
      [
        'Nie *mam nic przeciwko* gościom, dopóki nie oglądają mojej szafy od środka.',
        'Я ничего не имею против гостей, пока они не заглядывают ко мне в шкаф.',
        'I’ve nothing against guests as long as they don’t look inside my wardrobe.',
      ],
      [
        'Jeśli nikt nie *ma nic przeciwko*, zaczniemy zebranie pięć minut wcześniej.',
        'Если никто не против, начнём собрание на пять минут раньше.',
        'If nobody minds, we’ll start the meeting five minutes early.',
      ],
    ],
    [
      ['nie *mieć nic przeciwko* temu', 'не возражать против этого', 'to have no objection to it'],
      [
        '*mieć coś przeciwko* komuś',
        'иметь что-то против кого-то',
        'to have something against somebody',
      ],
    ],
    [
      'Przeciwko – с дательным, а не с родительным: przeciwko temu, przeciwko psom. С отрицанием coś меняется на nic: nie mam nic przeciwko.',
      'Przeciwko takes the dative: przeciwko temu, przeciwko psom. In the negative coś becomes nic: nie mam nic przeciwko.',
    ]
  ),
  'postawić na swoim': page(
    [
      'Zrobić tak, jak się chce, chociaż inni są przeciw.',
      'Добиться, чтобы всё было по-твоему, хотя другие против.',
      'To get things done your way although the others are against it.',
    ],
    [
      [
        'syn chce *postawić na swoim*',
        'сын хочет настоять на своём',
        'our son wants to get his own way',
      ],
      ['*postawiła na swoim*', 'она настояла на своём', 'she got her own way'],
      ['i tak *postawię na swoim*', 'я всё равно настою на своём', 'I’ll get my way anyway'],
      ['zawsze *postawią na swoim*', 'они всегда добьются своего', 'they always get their way'],
      ['tym razem *postaw na swoim*', 'в этот раз настой на своём', 'stand your ground this time'],
    ],
    [
      [
        'Rozmawialiśmy długo, ale klient *postawił na swoim* i dostał rabat.',
        'Мы говорили долго, но клиент настоял на своём и получил скидку.',
        'We talked for a long time, but the customer got his way and was given a discount.',
      ],
      [
        'Zaplanowaliśmy wesele na pięćdziesiąt osób. Mama *postawiła na swoim* i będzie dwieście.',
        'Мы планировали свадьбу на пятьдесят человек. Мама настояла на своём, и будет двести.',
        'We had planned a wedding for fifty. Mum got her way, so there will be two hundred.',
      ],
      [
        'Nikt nie wierzył w moją restaurację, ale *postawiłam na swoim* i lokal działa już dziesięć lat.',
        'В мой ресторан никто не верил, но я настояла на своём, и он работает уже десять лет.',
        'Nobody believed in my restaurant, but I stuck to my plan and it has been open for ten years now.',
      ],
    ],
    [
      [
        'za wszelką cenę *postawić na swoim*',
        'любой ценой настоять на своём',
        'to get your way at any cost',
      ],
      ['umieć *postawić na swoim*', 'уметь настоять на своём', 'to know how to get your own way'],
    ],
    [
      'Дословно «поставить на своём». Swoim одинаково для всех, даже для «я» и «мы»: postawiłem na swoim, postawiliśmy na swoim.',
      'Literally “to put it on one’s own”. Swoim stays the same for everybody, even for “I” and “we”: postawiłem na swoim, postawiliśmy na swoim.',
    ]
  ),
  'stanąć w obronie': page(
    [
      'Pomóc komuś, kogo inni atakują albo krytykują.',
      'Заступиться за того, на кого нападают или кого ругают.',
      'To support somebody whom others are attacking or criticising.',
    ],
    [
      ['*stanąć w obronie* kolegi', 'вступиться за приятеля', 'to stand up for a friend'],
      ['*stanęła w obronie* brata', 'она заступилась за брата', 'she stood up for her brother'],
      [
        'kto *stanie w obronie* słabszych?',
        'кто встанет на защиту слабых?',
        'who will stand up for the weaker ones?',
      ],
      ['*stań w jej obronie*', 'вступись за неё', 'stand up for her'],
      ['nikt nie *stanął w mojej obronie*', 'никто за меня не вступился', 'nobody stood up for me'],
    ],
    [
      [
        'Mieszkańcy *stanęli w obronie* starego dębu i drogę zbudowano obok.',
        'Жители встали на защиту старого дуба, и дорогу проложили рядом.',
        'The residents stood up for the old oak, and the road was built around it.',
      ],
      [
        'Dziękuję, że *stanęła pani w mojej obronie* na zebraniu.',
        'Спасибо, что вы вступились за меня на собрании.',
        'Thank you for standing up for me at the meeting.',
      ],
      [
        'Karolina *stanęła w obronie* starych płyt i puszczała je w radiu do rana.',
        'Каролина встала на защиту старых пластинок и до утра крутила их по радио.',
        'Karolina stood up for old records and played them on the radio until morning.',
      ],
    ],
    [
      [
        '*stanąć w obronie* praw lokatorów',
        'встать на защиту прав жильцов',
        'to stand up for tenants’ rights',
      ],
      [
        'odważnie *stanąć w obronie* słabszego',
        'смело вступиться за слабого',
        'to stand up bravely for someone weaker',
      ],
    ],
    [
      'За кого – по-польски родительный, без za: stanąć w obronie siostry. С местоимением: w mojej, w twojej, w jej obronie.',
      'The person is in the genitive: stanąć w obronie siostry. With a pronoun it’s w mojej, w twojej, w jej obronie.',
    ]
  ),
  'pójść na rękę': page(
    [
      'Ułatwić komuś coś, chociaż wcale nie trzeba było tego robić.',
      'Облегчить кому-то дело, хотя никто к этому не обязывал.',
      'To make things easier for somebody although you didn’t have to.',
    ],
    [
      [
        'bank *poszedł na rękę* klientom',
        'банк пошёл навстречу клиентам',
        'the bank was accommodating to its customers',
      ],
      [
        'szefowa często *idzie na rękę* rodzicom',
        'начальница часто идёт навстречу родителям',
        'the boss is often flexible with parents',
      ],
      [
        '*pójdziemy na rękę* stałym gościom',
        'мы пойдём навстречу постоянным гостям',
        'we’ll make an exception for our regular guests',
      ],
      ['*pójdź jej na rękę*', 'пойди ей навстречу', 'be flexible with her'],
      [
        'nikt nie chciał *pójść mi na rękę*',
        'никто не хотел пойти мне навстречу',
        'nobody wanted to make things easier for me',
      ],
    ],
    [
      [
        'Czy mógłby pan *pójść mi na rękę* i przełożyć wizytę na środę?',
        'Не могли бы вы пойти мне навстречу и перенести приём на среду?',
        'Could you possibly help me out and move the appointment to Wednesday?',
      ],
      [
        'Uczelnia *idzie na rękę* osobom, które pracują, i organizuje zajęcia wieczorami.',
        'Университет идёт навстречу тем, кто работает, и проводит занятия по вечерам.',
        'The university is flexible with people who work and holds classes in the evenings.',
      ],
      [
        'Autobus *poszedł nam na rękę*: też się spóźnił.',
        'Автобус пошёл нам навстречу: тоже опоздал.',
        'The bus did us a favour: it was late too.',
      ],
    ],
    [
      ['*pójść komuś na rękę*', 'пойти кому-то навстречу', 'to be accommodating to somebody'],
      [
        '*pójść na rękę* w sprawie terminu',
        'пойти навстречу со сроком',
        'to be flexible about a deadline',
      ],
    ],
    [
      'Кому – в дательном, а рука не меняется: szef poszedł Karolinie na rękę. Дословно «пойти на руку». А to mi na rękę значит «мне это удобно».',
      'The person is in the dative, the hand never changes: szef poszedł Karolinie na rękę. Literally “to go onto somebody’s hand”. To mi na rękę means “that suits me”.',
    ]
  ),
  'mieć dość': page(
    [
      'Nie chcieć już czegoś ani minuty dłużej.',
      'Больше не хотеть чего-то ни минуты.',
      'Not to want something for one minute longer.',
    ],
    [
      ['*mam dość* tego bałaganu', 'мне надоел этот беспорядок', 'I’m fed up with this mess'],
      [
        'chyba *masz dość* pracy',
        'кажется, работа тебе надоела',
        'I think you’ve had enough of work',
      ],
      ['*mieliśmy dość* czekania', 'нам надоело ждать', 'we were fed up with waiting'],
      ['wszyscy *mają dość*', 'всем надоело', 'everybody has had enough'],
      ['*mam go dość*', 'он мне надоел', 'I’ve had enough of him'],
    ],
    [
      [
        '*Mam dość* stania w korkach, od jutra jeżdżę tramwajem.',
        'Мне надоело стоять в пробках, с завтрашнего дня езжу на трамвае.',
        'I’m fed up with sitting in traffic, from tomorrow I’m taking the tram.',
      ],
      [
        'Po piątej bajce to tata *miał dość*, a nie dziecko.',
        'После пятой сказки надоело папе, а не ребёнку.',
        'After the fifth story it was Dad who’d had enough, not the child.',
      ],
      [
        'Jeśli *macie dość* siedzenia w domu, chodźcie z nami nad jezioro.',
        'Если вам надоело сидеть дома, пойдёмте с нами на озеро.',
        'If you’re fed up with sitting at home, come to the lake with us.',
      ],
    ],
    [
      ['*mieć serdecznie dość*', 'быть сытым по горло', 'to be sick and tired of it'],
      ['*mieć wszystkiego dość*', 'устать от всего', 'to be fed up with everything'],
    ],
    [
      'Что надоело – в родительном: mam dość tej pracy, mam go dość. А перед прилагательным dość значит «довольно»: dość łatwy.',
      'What you’re tired of is in the genitive: mam dość tej pracy, mam go dość. The same dość before an adjective means “quite”: dość łatwy.',
    ]
  ),
  'wpaść w złość': page(
    [
      'Nagle bardzo się zdenerwować, czasem aż do krzyku.',
      'Внезапно сильно разозлиться, иногда до крика.',
      'To get very angry all of a sudden, sometimes to the point of shouting.',
    ],
    [
      ['łatwo *wpadam w złość*', 'я легко выхожу из себя', 'I lose my temper easily'],
      [
        '*wpadł w złość* bez powodu',
        'он разозлился без причины',
        'he flew into a rage for no reason',
      ],
      ['szefowa *wpadnie w złość*', 'начальница разозлится', 'the boss will be furious'],
      ['nie *wpadaj w złość*', 'не злись', 'don’t lose your temper'],
    ],
    [
      [
        'Kiedy sędzia nie uznał gola, kibice *wpadli w złość* i zaczęli gwizdać.',
        'Когда судья не засчитал гол, болельщики разозлились и начали свистеть.',
        'When the referee disallowed the goal, the fans flew into a rage and started whistling.',
      ],
      [
        'Mała *wpada w złość*, kiedy ktoś kroi jej kanapkę w trójkąty zamiast w kwadraty.',
        'Малышка приходит в ярость, когда ей режут бутерброд треугольниками, а не квадратами.',
        'The little one flies into a rage when somebody cuts her sandwich into triangles instead of squares.',
      ],
      [
        'Zanim *wpadniesz w złość*, policz do dziesięciu i jeszcze raz przeczytaj maila.',
        'Прежде чем разозлиться, посчитай до десяти и перечитай письмо.',
        'Before you lose your temper, count to ten and read the email again.',
      ],
    ],
    [
      ['*wpaść w straszną złość*', 'страшно разозлиться', 'to fly into a terrible rage'],
      [
        '*wpadać w złość* z byle powodu',
        'злиться по любому поводу',
        'to lose your temper over the slightest thing',
      ],
    ],
    [
      'После wpaść – винительный: wpaść w złość. А w złości значит «сгоряча, со злости»: powiedziała to w złości.',
      'After wpaść it’s the accusative: wpaść w złość. W złości, the locative, means “in anger”: powiedziała to w złości.',
    ]
  ),
  'wziąć do siebie': page(
    [
      'Myśleć, że czyjeś słowa są o tobie, i czuć się źle.',
      'Решить, что сказанное относится к тебе, и расстроиться.',
      'To think that a remark is about you and feel hurt.',
    ],
    [
      ['wszystko *biorę do siebie*', 'я всё принимаю на свой счёт', 'I take everything personally'],
      [
        '*wzięła do siebie* jego słowa',
        'она приняла его слова на свой счёт',
        'she took his words personally',
      ],
      [
        'kolega każdą uwagę *bierze do siebie*',
        'коллега любое замечание принимает на свой счёт',
        'my colleague takes every remark personally',
      ],
      ['nie *bierz tego do siebie*', 'не принимай это на свой счёт', 'don’t take it personally'],
      ['*wzięli to do siebie*', 'они приняли это на свой счёт', 'they took it personally'],
    ],
    [
      [
        'Proszę nie *brać tego do siebie*, takie pytania zadajemy wszystkim kandydatom.',
        'Пожалуйста, не принимайте это на свой счёт: такие вопросы мы задаём всем кандидатам.',
        'Please don’t take it personally, we ask all candidates these questions.',
      ],
      [
        'Recenzja była ostra, ale aktor nie *wziął jej do siebie*.',
        'Рецензия была резкой, но актёр не принял её на свой счёт.',
        'The review was harsh, but the actor didn’t take it personally.',
      ],
      [
        'W tramwaju ktoś powiedział „ładny kapelusz”. *Wzięłam to do siebie*, chociaż nie miałam kapelusza.',
        'В трамвае кто-то сказал: «Красивая шляпа». Я приняла это на свой счёт, хотя была без шляпы.',
        'On the tram somebody said “nice hat”. I took it personally, although I wasn’t wearing one.',
      ],
    ],
    [
      [
        '*brać do siebie* każdą krytykę',
        'принимать любую критику на свой счёт',
        'to take all criticism personally',
      ],
      [
        'niepotrzebnie *brać do siebie*',
        'зря принимать на свой счёт',
        'to take things personally for no reason',
      ],
    ],
    [
      'В других фразах do siebie – «к себе»: zaprosić do siebie. А «принять близко к сердцу» – wziąć sobie do serca.',
      'Elsewhere do siebie means “to your own place”: zaprosić do siebie. And “to take to heart” is wziąć sobie do serca.',
    ]
  ),
  'poprawić humor': page(
    [
      'Sprawić, że ktoś znów się uśmiecha.',
      'Сделать так, чтобы человек снова улыбнулся.',
      'To get somebody smiling again.',
    ],
    [
      ['muzyka *poprawia humor*', 'музыка поднимает настроение', 'music lifts your mood'],
      [
        'ta wiadomość *poprawiła humor* wszystkim',
        'эта новость подняла настроение всем',
        'the news cheered everybody up',
      ],
      [
        'jak *poprawić humor* koleżance?',
        'как поднять настроение подруге?',
        'how can I cheer a friend up?',
      ],
      [
        'spacer *poprawi ci humor*',
        'прогулка поднимет тебе настроение',
        'a walk will cheer you up',
      ],
      ['*popraw sobie humor*', 'подними себе настроение', 'cheer yourself up'],
    ],
    [
      [
        'Słońce w lutym potrafi *poprawić humor* całemu miastu.',
        'Солнце в феврале может поднять настроение всему городу.',
        'Sunshine in February can cheer up a whole city.',
      ],
      [
        'Kupiłam buty, żeby *poprawić sobie humor*. Humor jest świetny, tylko chodzić się nie da.',
        'Я купила туфли, чтобы поднять себе настроение. Настроение отличное, только ходить невозможно.',
        'I bought some shoes to cheer myself up. My mood is great, I just can’t walk.',
      ],
      [
        'Szarlotka wie, jak *poprawić humor* panu Rudkowi: ciepłe ciasto i żadnych pytań.',
        'Шарлотка знает, как поднять настроение Рудеку: тёплый пирог и никаких вопросов.',
        'Szarlotka knows how to cheer Rudek up: warm cake and no questions.',
      ],
    ],
    [
      [
        '*poprawić komuś humor* żartem',
        'поднять кому-то настроение шуткой',
        'to cheer somebody up with a joke',
      ],
      ['od razu *poprawić humor*', 'сразу поднять настроение', 'to lift your mood at once'],
    ],
    [
      'Humor здесь – «настроение», и его «исправляют»: poprawić. Кому – в дательном: poprawić mamie humor.',
      'Humor here means mood, not jokes. The person is in the dative: poprawić mamie humor.',
    ]
  ),
  'działać na nerwy': page(
    [
      'Bardzo kogoś denerwować, często drobną rzeczą, która się powtarza.',
      'Сильно раздражать, часто какой-нибудь мелочью, которая повторяется.',
      'To annoy somebody a lot, often with some little thing that keeps happening.',
    ],
    [
      [
        'ten dźwięk *działa na nerwy*',
        'этот звук действует на нервы',
        'this noise gets on your nerves',
      ],
      [
        'reklamy *działają na nerwy* widzom',
        'реклама действует зрителям на нервы',
        'the adverts get on viewers’ nerves',
      ],
      [
        'szef *działał na nerwy* wszystkim',
        'начальник действовал на нервы всем',
        'the boss got on everybody’s nerves',
      ],
      ['*działasz mi na nerwy*', 'ты действуешь мне на нервы', 'you’re getting on my nerves'],
      [
        'przestań *działać mi na nerwy*',
        'перестань действовать мне на нервы',
        'stop getting on my nerves',
      ],
    ],
    [
      [
        'Ciągłe powiadomienia *działają mi na nerwy*, więc na noc wyłączam telefon.',
        'Постоянные уведомления действуют мне на нервы, поэтому на ночь я выключаю телефон.',
        'Constant notifications get on my nerves, so I switch my phone off at night.',
      ],
      [
        'Mój współlokator *działa mi na nerwy*: śpiewa w łazience i zna tylko refren.',
        'Мой сосед по квартире действует мне на нервы: поёт в ванной и знает только припев.',
        'My flatmate gets on my nerves: he sings in the bathroom and only knows the chorus.',
      ],
      [
        'Dzejson ćwiczy w domu z ciężarami, co *działa na nerwy* całemu parterowi.',
        'Джейсон занимается дома с гантелями, и это действует на нервы всему первому этажу.',
        'Dzejson works out with weights at home, which gets on the nerves of the whole ground floor.',
      ],
    ],
    [
      ['*działać komuś na nerwy*', 'действовать кому-то на нервы', 'to get on somebody’s nerves'],
      ['strasznie *działać na nerwy*', 'страшно действовать на нервы', 'to be terribly annoying'],
    ],
    [
      'Кому – в дательном, как и по-русски: działasz mamie na nerwy. А denerwować – с винительным: denerwujesz mamę.',
      'The person is in the dative: działasz mamie na nerwy. With denerwować it’s the accusative: denerwujesz mamę.',
    ]
  ),
  'mieć poczucie humoru': page(
    [
      'Rozumieć żarty, lubić je i umieć śmiać się z siebie.',
      'Понимать шутки, любить их и уметь посмеяться над собой.',
      'To understand jokes, enjoy them and be able to laugh at yourself.',
    ],
    [
      [
        'czy on *ma poczucie humoru*?',
        'у него есть чувство юмора?',
        'has he got a sense of humour?',
      ],
      [
        'nauczycielka *miała poczucie humoru*',
        'у учительницы было чувство юмора',
        'the teacher had a sense of humour',
      ],
      [
        'warto *mieć poczucie humoru*',
        'с чувством юмора жить легче',
        'it helps to have a sense of humour',
      ],
      [
        '*masz świetne poczucie humoru*',
        'у тебя отличное чувство юмора',
        'you’ve got a great sense of humour',
      ],
      [
        'oni nie *mają poczucia humoru*',
        'у них нет чувства юмора',
        'they’ve got no sense of humour',
      ],
    ],
    [
      [
        'Szukam współlokatora, który *ma poczucie humoru* i własny czajnik.',
        'Ищу соседа по квартире с чувством юмора и собственным чайником.',
        'I’m looking for a flatmate with a sense of humour and their own kettle.',
      ],
      [
        'W tej pracy trzeba *mieć poczucie humoru*, zwłaszcza w poniedziałki.',
        'На этой работе нужно чувство юмора, особенно по понедельникам.',
        'You need a sense of humour in this job, especially on Mondays.',
      ],
      [
        'Pan Rudek *ma poczucie humoru*, tylko używa go dwa razy w roku.',
        'У Рудека есть чувство юмора, просто он пользуется им два раза в год.',
        'Rudek does have a sense of humour, he just uses it twice a year.',
      ],
    ],
    [
      [
        '*mieć specyficzne poczucie humoru*',
        'иметь своеобразное чувство юмора',
        'to have a peculiar sense of humour',
      ],
      [
        'nie *mieć za grosz poczucia humoru*',
        'не иметь ни капли чувства юмора',
        'to have no sense of humour whatsoever',
      ],
    ],
    [
      '«Чувство» здесь poczucie, а не uczucie: uczucie – это эмоция, например любовь. После nie – poczucia: nie ma poczucia humoru.',
      '“Sense” here is poczucie. Uczucie is an emotion such as love. After nie it’s poczucia: nie ma poczucia humoru.',
    ]
  ),
  'zrobić przykrość': page(
    [
      'Powiedzieć albo zrobić coś, przez co komuś jest smutno.',
      'Сказать или сделать что-то такое, отчего человеку станет грустно.',
      'To say or do something that makes somebody sad.',
    ],
    [
      ['*zrobisz przykrość* babci', 'ты огорчишь бабушку', 'you’ll hurt Grandma’s feelings'],
      [
        'te słowa *zrobiły przykrość* koleżance',
        'эти слова обидели подругу',
        'those words hurt my friend’s feelings',
      ],
      [
        'nie lubię *robić przykrości* ludziom',
        'не люблю огорчать людей',
        'I don’t like hurting people’s feelings',
      ],
      ['*zrobiła mi przykrość*', 'она меня обидела', 'she hurt my feelings'],
      ['czym *zrobiłem ci przykrość*?', 'чем я тебя обидел?', 'what did I do to hurt you?'],
    ],
    [
      [
        'Przepraszam, nie wiedziałem, że tym pytaniem *zrobię pani przykrość*.',
        'Извините, я не знал, что этот вопрос вас огорчит.',
        'I’m sorry, I didn’t know my question would upset you.',
      ],
      [
        'Powiedz jej prawdę, ale tak, żeby nie *zrobić przykrości*.',
        'Скажи ей правду, но так, чтобы не обидеть.',
        'Tell her the truth, but in a way that doesn’t hurt her feelings.',
      ],
      [
        'Dzejson mówi klientom „odważna fryzura”, kiedy nie chce nikomu *zrobić przykrości*.',
        'Джейсон говорит клиентам «смелая причёска», когда не хочет никого обидеть.',
        'Dzejson tells clients “that’s a brave haircut” when he doesn’t want to hurt anyone’s feelings.',
      ],
    ],
    [
      ['*zrobić komuś wielką przykrość*', 'сильно кого-то огорчить', 'to upset somebody badly'],
      [
        'niechcący *zrobić przykrość*',
        'обидеть нечаянно',
        'to hurt somebody’s feelings by accident',
      ],
    ],
    [
      '«Обидеть кого-то» – винительный, а здесь дательный: zrobić mamie przykrość. После nie – przykrości: nie rób mamie przykrości.',
      'The person is in the dative: zrobić mamie przykrość. After nie it’s przykrości. A related phrase is przykro mi, “I’m sorry to hear that”.',
    ]
  ),
  'udzielić rady': page(
    [
      'Powiedzieć komuś, co twoim zdaniem powinien zrobić. Trochę oficjalnie.',
      'Сказать человеку, как ему, по-твоему, лучше поступить. Звучит немного официально.',
      'To tell somebody what you think they should do. It sounds a little formal.',
    ],
    [
      ['*udzielić rady* klientowi', 'дать совет клиенту', 'to give a client some advice'],
      ['kto mi *udzieli rady*?', 'кто даст мне совет?', 'who can give me some advice?'],
      [
        'lekarz *udzielił rady* pacjentowi',
        'врач дал совет пациенту',
        'the doctor gave the patient some advice',
      ],
      [
        'prawniczka *udziela rad* za darmo',
        'юрист даёт советы бесплатно',
        'the lawyer gives free advice',
      ],
      [
        '*udzieliła nam cennej rady*',
        'она дала нам ценный совет',
        'she gave us some valuable advice',
      ],
    ],
    [
      [
        'Doradca w banku *udzielił mi rady*, jak bezpiecznie oszczędzać.',
        'Консультант в банке дал мне совет, как безопасно копить.',
        'An adviser at the bank gave me some advice on how to save safely.',
      ],
      [
        'Chętnie *udzielam rad*, szczególnie w sprawach, na których się nie znam.',
        'Я охотно даю советы, особенно в том, в чём не разбираюсь.',
        'I’m happy to give advice, especially on things I know nothing about.',
      ],
      [
        'W liście do kolegi proszę *udzielić mu rady* i opisać własne doświadczenia.',
        'В письме другу дайте ему совет и опишите собственный опыт.',
        'In the letter to your friend, give him some advice and describe your own experience.',
      ],
    ],
    [
      ['*udzielić dobrej rady*', 'дать хороший совет', 'to give good advice'],
      [
        '*udzielić rady* w sprawie umowy',
        'дать совет по поводу договора',
        'to give advice on a contract',
      ],
    ],
    [
      'Udzielić – с родительным: rady, а не radę; кому – в дательном: udzielić synowi rady. А dać radę чаще значит «справиться»: dam radę!',
      'Udzielić takes the genitive for the advice and the dative for the person: udzielić synowi rady. Dam radę is something else: “I’ll manage”.',
    ]
  ),
  'zostawić w spokoju': page(
    [
      'Przestać komuś przeszkadzać albo przestać czegoś dotykać.',
      'Перестать приставать к человеку или трогать какую-то вещь.',
      'To stop bothering somebody or touching something.',
    ],
    [
      ['*zostaw w spokoju* moje rzeczy', 'не трогай мои вещи', 'leave my things alone'],
      ['*zostawcie w spokoju* te ptaki', 'оставьте этих птиц в покое', 'leave those birds alone'],
      [
        '*zostawili w spokoju* stary park',
        'старый парк решили не трогать',
        'they left the old park alone',
      ],
      ['*zostaw mnie w spokoju*', 'оставь меня в покое', 'leave me alone'],
      [
        'w końcu *zostawił ją w spokoju*',
        'в конце концов он оставил её в покое',
        'in the end he left her alone',
      ],
      ['*zostawię was w spokoju*', 'я оставлю вас в покое', 'I’ll leave you in peace'],
    ],
    [
      [
        'Proszę *zostawić mnie w spokoju* albo zawołam ochronę.',
        'Оставьте меня в покое, или я позову охрану.',
        'Leave me alone or I’ll call security.',
      ],
      [
        'Po obiedzie *zostawmy pana Rudka w spokoju*, obudzi go zapach kawy.',
        'После обеда оставим Рудека в покое, его разбудит запах кофе.',
        'After lunch let’s leave Rudek in peace, the smell of coffee will wake him.',
      ],
      [
        '*Zostawmy ten temat w spokoju* i porozmawiajmy o czymś przyjemnym.',
        'Давай оставим эту тему и поговорим о чём-нибудь приятном.',
        'Let’s leave that subject alone and talk about something pleasant.',
      ],
    ],
    [
      ['*zostawić kogoś w spokoju*', 'оставить кого-то в покое', 'to leave somebody alone'],
      [
        '*zostawić w świętym spokoju*',
        'оставить наконец в покое',
        'to leave in peace once and for all',
      ],
    ],
    [
      'Spokój – это покой, а pokój – комната или мир. Поэтому zostaw mnie w spokoju: w pokoju значило бы «в комнате».',
      'Spokój is peace and quiet, pokój is a room. So it’s zostaw mnie w spokoju: with w pokoju you’d be asking to be left in the room.',
    ]
  ),
  'wyjść z założenia': page(
    [
      'Z góry uważać coś za pewne i według tego działać.',
      'Заранее считать что-то верным и поступать исходя из этого.',
      'To take something as given from the start and act on it.',
    ],
    [
      [
        '*wychodzę z założenia*, że trzeba próbować',
        'я исхожу из того, что пробовать надо',
        'I work on the assumption that you have to try',
      ],
      [
        '*wyszli z założenia*, że zdążą',
        'они исходили из того, что успеют',
        'they assumed they’d make it',
      ],
      [
        '*wyjdźmy z założenia*, że mówi prawdę',
        'будем исходить из того, что он говорит правду',
        'let’s assume he’s telling the truth',
      ],
      [
        'szefowa *wychodzi z założenia*, że wszyscy wiedzą',
        'начальница исходит из того, что все в курсе',
        'the boss assumes that everybody knows',
      ],
      [
        'nie *wychodź z założenia*, że się nie uda',
        'не думай заранее, что не получится',
        'don’t assume it won’t work',
      ],
    ],
    [
      [
        'W tym eseju *wychodzę z założenia*, że samotność dotyczy wszystkich pokoleń.',
        'В этом эссе я исхожу из того, что одиночество касается всех поколений.',
        'In this essay I start from the assumption that loneliness affects every generation.',
      ],
      [
        'Teodor *wychodzi z założenia*, że każdy plan jest dobry, jeśli ma tabelkę.',
        'Теодор исходит из того, что любой план хорош, если в нём есть таблица.',
        'Teodor works on the assumption that any plan is good as long as it has a table in it.',
      ],
      [
        '*Wyszliśmy z założenia*, że to blisko. Po trzech godzinach marszu zmieniliśmy założenie.',
        'Мы исходили из того, что это близко. После трёх часов пути мы стали исходить из другого.',
        'We assumed it was close. After three hours of walking we changed the assumption.',
      ],
    ],
    [
      [
        '*wychodzić ze słusznego założenia*',
        'исходить из верной посылки',
        'to start from the right assumption',
      ],
      [
        '*wychodzić z założenia*, że warto',
        'исходить из того, что оно того стоит',
        'to assume that it’s worth it',
      ],
    ],
    [
      '«Исходить из того, что» – z założenia, że: дословное z tego, że здесь не годится. Чаще всего это настоящее время: wychodzę z założenia.',
      'You mostly hear the imperfective: wychodzę z założenia, że. It’s good in essays and at work, but a bit stiff among friends.',
    ]
  ),
  'zrobić na złość': page(
    [
      'Zrobić coś specjalnie, żeby ktoś się zdenerwował.',
      'Сделать что-то нарочно, чтобы позлить человека.',
      'To do something on purpose so that somebody gets annoyed.',
    ],
    [
      [
        '*zrobił na złość* rodzicom',
        'он сделал это назло родителям',
        'he did it to spite his parents',
      ],
      [
        'nie *rób na złość* siostrze',
        'не делай ничего назло сестре',
        'don’t do things to spite your sister',
      ],
      [
        'ten komputer *robi na złość* wszystkim',
        'этот компьютер делает всё назло',
        'this computer is out to annoy everybody',
      ],
      ['*robisz mi na złość*', 'ты делаешь мне назло', 'you’re doing it to spite me'],
      ['*zrobię im na złość* i wygram', 'возьму и назло им выиграю', 'I’ll win just to spite them'],
    ],
    [
      [
        'Nie *zrobiłem tego na złość*, po prostu nie zauważyłem, że śpisz.',
        'Я сделал это не назло, просто не заметил, что ты спишь.',
        'I didn’t do it out of spite, I just didn’t notice you were asleep.',
      ],
      [
        'Pogoda *robi nam na złość*: pada tylko w weekendy.',
        'Погода делает нам назло: дождь идёт только по выходным.',
        'The weather is doing it to spite us: it only rains at weekends.',
      ],
      [
        'Bociana ćwiczy gamy i wcale nie *robi tego na złość*, ale pan Rudek ma inne zdanie.',
        'Бочана поёт гаммы, и вовсе не назло, но Рудек другого мнения.',
        'Bociana is practising scales, and not out of spite at all, but Rudek sees it differently.',
      ],
    ],
    [
      ['*zrobić komuś na złość*', 'сделать кому-то назло', 'to do something to spite somebody'],
      ['specjalnie *robić na złość*', 'нарочно делать назло', 'to annoy somebody on purpose'],
    ],
    [
      'Кому – в дательном: zrobić siostrze na złość. Назло и по-польски отмораживают уши: na złość mamie odmrożę sobie uszy.',
      'The person is in the dative: zrobić siostrze na złość. Cutting off your nose to spite your face is odmrozić sobie uszy na złość mamie: freezing your ears off to spite Mum.',
    ]
  ),
  'zyskać zaufanie': page(
    [
      'Zachowywać się tak, że ludzie zaczynają ci wierzyć.',
      'Вести себя так, что люди начинают тебе доверять.',
      'To behave in such a way that people begin to trust you.',
    ],
    [
      ['*zyskać zaufanie* klientów', 'завоевать доверие клиентов', 'to gain customers’ trust'],
      [
        'szybko *zyskała zaufanie* zespołu',
        'она быстро завоевала доверие команды',
        'she soon gained the team’s trust',
      ],
      [
        '*zyskali zaufanie* mieszkańców',
        'они завоевали доверие жителей',
        'they gained the residents’ trust',
      ],
      [
        'powoli *zyskujesz moje zaufanie*',
        'ты понемногу завоёвываешь моё доверие',
        'you’re slowly gaining my trust',
      ],
      [
        'tak nie *zyskasz zaufania*',
        'так доверия не завоюешь',
        'you won’t gain anyone’s trust that way',
      ],
    ],
    [
      [
        'Sklep *zyskał zaufanie* klientów, bo nigdy nie ukrywa wad używanych rowerów.',
        'Магазин завоевал доверие покупателей: он никогда не скрывает недостатков подержанных велосипедов.',
        'The shop has gained its customers’ trust because it never hides the faults of its second-hand bikes.',
      ],
      [
        'Wiewiórka z parku *zyskała moje zaufanie*, a potem uciekła z całą torebką orzechów.',
        'Белка из парка завоевала моё доверие, а потом сбежала с целым пакетом орехов.',
        'The squirrel in the park gained my trust and then ran off with a whole bag of nuts.',
      ],
      [
        'Żeby *zyskać zaufanie* dziecka, trzeba przede wszystkim umieć słuchać.',
        'Чтобы завоевать доверие ребёнка, надо прежде всего уметь слушать.',
        'To gain a child’s trust, you first of all have to know how to listen.',
      ],
    ],
    [
      ['*zyskać czyjeś zaufanie*', 'завоевать чьё-то доверие', 'to win somebody’s trust'],
      [
        'stopniowo *zyskiwać zaufanie*',
        'постепенно завоёвывать доверие',
        'to gain trust step by step',
      ],
    ],
    [
      'Чьё доверие – в родительном, без предлога: zyskać zaufanie szefa. А с mieć – do: mieć zaufanie do szefa.',
      'Whose trust it is stands in the genitive: zyskać zaufanie szefa. With mieć it’s do: mieć zaufanie do szefa.',
    ]
  ),
};
