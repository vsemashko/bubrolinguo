import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'rozmowa kwalifikacyjna': page(
    [
      'Szef pyta, dlaczego chcesz tu pracować. Nie wypada mówić, że dla pieniędzy.',
      'Начальник спрашивает, почему ты хочешь здесь работать. Говорить, что ради денег, не принято.',
      'The boss asks why you want to work here. It’s not polite to say “for the money”.',
    ],
    [
      [
        'mam jutro *rozmowę kwalifikacyjną*',
        'у меня завтра собеседование',
        'I have an interview tomorrow',
      ],
      ['iść na *rozmowę kwalifikacyjną*', 'идти на собеседование', 'to go to an interview'],
      [
        'spóźnić się na *rozmowę kwalifikacyjną*',
        'опоздать на собеседование',
        'to be late for an interview',
      ],
      [
        'po *rozmowie kwalifikacyjnej* cisza',
        'после собеседования тишина',
        'silence after the interview',
      ],
      ['pytania z *rozmów kwalifikacyjnych*', 'вопросы с собеседований', 'interview questions'],
    ],
    [
      [
        'Na *rozmowie kwalifikacyjnej* zapytali o wady, więc opowiadałem do wieczora.',
        'На собеседовании спросили о недостатках, и рассказ затянулся до вечера.',
        'At the interview they asked about my faults, so I talked until evening.',
      ],
      [
        'Przed *rozmową kwalifikacyjną* sprawdź, czym właściwie zajmuje się ta firma.',
        'Перед собеседованием проверь, чем вообще занимается эта фирма.',
        'Before the interview, check what the company actually does.',
      ],
      [
        'To była moja najkrótsza *rozmowa kwalifikacyjna*: pomyliłam piętra.',
        'Это было моё самое короткое собеседование: я перепутала этаж.',
        'It was my shortest interview ever: I was on the wrong floor.',
      ],
    ],
    [
      [
        'zaprosić na *rozmowę kwalifikacyjną*',
        'пригласить на собеседование',
        'to invite to an interview',
      ],
      ['*rozmowa kwalifikacyjna* online', 'собеседование онлайн', 'an online interview'],
    ],
    [
      'В жизни чаще говорят коротко: rozmowa o pracę. Wywiad – это интервью в газете или на радио.',
      'In everyday speech it’s rozmowa o pracę. Wywiad is an interview for a paper or the radio.',
    ]
  ),
  doświadczenie: page(
    [
      'To, czego uczą lata pracy, a nie podręcznik.',
      'То, чему учат годы работы, а не учебник.',
      'What years of work teach you and a textbook doesn’t.',
    ],
    [
      ['duże *doświadczenie*', 'большой опыт', 'a lot of experience'],
      ['nie mam *doświadczenia*', 'у меня нет опыта', 'I have no experience'],
      ['fachowiec z *doświadczeniem*', 'мастер с опытом', 'an experienced tradesman'],
      ['złe *doświadczenia* z bankiem', 'плохой опыт с банком', 'bad experiences with a bank'],
      [
        'mówić o swoim *doświadczeniu*',
        'рассказывать о своём опыте',
        'to talk about one’s experience',
      ],
    ],
    [
      [
        'Z *doświadczenia* wiem, że „pięć minut” hydraulika trwa do czwartku.',
        'По опыту знаю, что «пять минут» сантехника длятся до четверга.',
        'I know from experience that a plumber’s “five minutes” last until Thursday.',
      ],
      [
        'Dzejson ma ogromne *doświadczenie*: zepsuł już wszystko, co można zepsuć.',
        'У Джейсона огромный опыт: он уже сломал всё, что можно сломать.',
        'Dzejson has vast experience: he has broken everything that can be broken.',
      ],
      [
        'Bez *doświadczenia* nie dostaniesz pracy, a bez pracy nie zdobędziesz doświadczenia.',
        'Без опыта не возьмут на работу, а без работы не получить опыта.',
        'Without experience you won’t get a job, and without a job you won’t get experience.',
      ],
    ],
    [
      ['*doświadczenie* zawodowe', 'опыт работы', 'work experience'],
      ['zdobyć *doświadczenie*', 'набраться опыта', 'to gain experience'],
    ],
    [
      'Опыт в чём-то – doświadczenie w czymś: doświadczenie w pracy z dziećmi. Опыт в лаборатории – тоже doświadczenie.',
      'Experience in something is doświadczenie w czymś. An experiment in a lab is doświadczenie too.',
    ]
  ),
  zatrudnić: page(
    [
      'Dać komuś pracę i umowę.',
      'Дать человеку работу и договор.',
      'To give somebody a job and a contract.',
    ],
    [
      ['*zatrudnimy* kucharza', 'возьмём на работу повара', 'cook wanted'],
      [
        'firma *zatrudnia* sto osób',
        'в фирме работает сто человек',
        'the company employs a hundred people',
      ],
      ['*zatrudnili* ją od razu', 'её сразу взяли на работу', 'they hired her at once'],
      ['kogo *zatrudnić*?', 'кого взять на работу?', 'who should we hire?'],
    ],
    [
      [
        'Szukaliśmy grafika, a *zatrudniliśmy* psa, bo miał lepsze pomysły.',
        'Искали дизайнера, а взяли на работу собаку: идеи у неё лучше.',
        'We were looking for a designer but hired a dog, because he had better ideas.',
      ],
      [
        'Jeśli mnie państwo *zatrudnią*, obiecuję nie śpiewać w biurze.',
        'Если вы меня возьмёте, обещаю не петь в офисе.',
        'If you hire me, I promise not to sing in the office.',
      ],
      [
        'Bociana chce *zatrudnić* kogoś, kto będzie klaskał na próbach.',
        'Бочана хочет нанять человека, который будет хлопать на репетициях.',
        'Bociana wants to hire somebody to clap at rehearsals.',
      ],
    ],
    [
      ['*zatrudnić* na pół etatu', 'взять на полставки', 'to hire part-time'],
      [
        '*zatrudnić* na umowę o pracę',
        'взять по трудовому договору',
        'to hire on an employment contract',
      ],
    ],
    [
      '«Затруднить» здесь ни при чём: это utrudnić. Zatrudnić никому не мешает, а наоборот.',
      'It sounds like trudny, difficult, but there’s nothing difficult in it. To make things difficult is utrudnić.',
    ]
  ),
  szkolenie: page(
    [
      'Dzień w pracy bez pracy: ktoś tłumaczy, a wszyscy patrzą na slajdy.',
      'Рабочий день без работы: кто-то объясняет, а все смотрят на слайды.',
      'A working day without work: somebody explains, and everybody looks at slides.',
    ],
    [
      [
        '*szkolenie* z obsługi klienta',
        'тренинг по работе с клиентами',
        'customer service training',
      ],
      ['być na *szkoleniu*', 'быть на обучении', 'to be on a training course'],
      ['po *szkoleniu* jest test', 'после обучения тест', 'there’s a test after the training'],
      ['dwa dni *szkolenia*', 'два дня обучения', 'two days of training'],
      ['firma od *szkoleń*', 'фирма, которая проводит тренинги', 'a training company'],
    ],
    [
      [
        'Na *szkoleniu* z zarządzania czasem prowadzący spóźnił się godzinę.',
        'На тренинг по управлению временем ведущий опоздал на час.',
        'At the time management course the trainer was an hour late.',
      ],
      [
        'Każdy nowy pracownik przechodzi *szkolenie*, podczas którego poznaje ekspres do kawy.',
        'Каждый новый сотрудник проходит обучение, на котором знакомится с кофемашиной.',
        'Every new employee goes through training, during which they meet the coffee machine.',
      ],
      [
        '*Szkolenie* odwołano, ponieważ nikt nie umiał włączyć projektora.',
        'Обучение отменили, потому что никто не сумел включить проектор.',
        'The training was cancelled because nobody could switch on the projector.',
      ],
    ],
    [
      ['*szkolenie* BHP', 'инструктаж по технике безопасности', 'health and safety training'],
      ['przejść *szkolenie*', 'пройти обучение', 'to complete a training course'],
    ],
    [
      'Обучение на работе и на курсах – szkolenie, а в школе и университете – nauka, studia.',
      'Szkolenie is short training for work. What you do at school is nauka, at university studia.',
    ]
  ),
  obowiązek: page(
    [
      'Coś, co musisz robić, nawet kiedy nikt nie patrzy.',
      'То, что надо делать, даже когда никто не видит.',
      'Something you have to do even when nobody is looking.',
    ],
    [
      ['to twój *obowiązek*', 'это твоя обязанность', 'it’s your duty'],
      ['mieć dużo *obowiązków*', 'иметь много обязанностей', 'to have a lot of duties'],
      [
        'z *obowiązku*, nie z miłości',
        'по обязанности, а не из любви',
        'out of duty, not out of love',
      ],
      ['podzielić się *obowiązkami*', 'поделить обязанности', 'to share the duties'],
      ['zapomnieć o *obowiązku*', 'забыть об обязанности', 'to forget one’s duty'],
    ],
    [
      [
        'Podzieliliśmy *obowiązki* sprawiedliwie: ja gotuję, a on chwali.',
        'Мы честно поделили обязанности: я готовлю, а он хвалит.',
        'We’ve split the duties fairly: I cook and he gives compliments.',
      ],
      [
        'Zakres *obowiązków* zajmuje dwie strony, a kawa jest dopiero na drugiej.',
        'Список обязанностей занимает две страницы, а кофе появляется только на второй.',
        'The job description is two pages long, and coffee only appears on the second.',
      ],
      [
        'Pan Rudek uważa drzemkę za swój *obowiązek* wobec kanapy.',
        'Рудек считает дневной сон своим долгом перед диваном.',
        'Rudek regards his nap as a duty towards the sofa.',
      ],
    ],
    [
      ['*obowiązki* domowe', 'домашние обязанности', 'household duties'],
      ['zakres *obowiązków*', 'круг обязанностей', 'a job description'],
      [
        'mieć *obowiązek* coś zrobić',
        'быть обязанным что-то сделать',
        'to be obliged to do something',
      ],
    ],
    [
      'Obowiązek – мужского рода: ten obowiązek. А «обязательно» – koniecznie или obowiązkowo.',
      'For “you really must” people rather say koniecznie: Koniecznie zadzwoń!',
    ]
  ),
  nadgodziny: page(
    [
      'Praca po pracy. Wszyscy poszli do domu, a ty jeszcze nie.',
      'Работа после работы. Все ушли домой, а ты ещё нет.',
      'Work after work. Everybody has gone home except you.',
    ],
    [
      ['płatne *nadgodziny*', 'оплачиваемые сверхурочные', 'paid overtime'],
      ['dziesięć *nadgodzin*', 'десять сверхурочных часов', 'ten hours of overtime'],
      ['zmęczony *nadgodzinami*', 'уставший от сверхурочных', 'tired from overtime'],
      [
        'spać do południa po *nadgodzinach*',
        'спать до полудня после сверхурочных',
        'to sleep till noon after overtime',
      ],
    ],
    [
      [
        'Za *nadgodziny* można dostać pieniądze albo wolny dzień, a najczęściej uścisk dłoni.',
        'За сверхурочные можно получить деньги или выходной, а чаще всего – рукопожатие.',
        'For overtime you can get money or a day off, and mostly you get a handshake.',
      ],
      [
        'Odkąd nie ma *nadgodzin*, Teodor nie wie, co robić po szesnastej.',
        'С тех пор как нет сверхурочных, Теодор не знает, чем заняться после четырёх.',
        'Since overtime ended, Teodor hasn’t known what to do after four.',
      ],
      [
        'W grudniu wszyscy robią *nadgodziny*, nawet Święty Mikołaj.',
        'В декабре все работают сверхурочно, даже Дед Мороз.',
        'In December everybody does overtime, even Santa Claus.',
      ],
    ],
    [
      ['brać *nadgodziny*', 'брать сверхурочные', 'to take on overtime'],
      ['pracować w *nadgodzinach*', 'работать сверхурочно', 'to work overtime'],
    ],
    [
      'Почти всегда во множественном числе: robić nadgodziny, dużo nadgodzin.',
      'It’s nearly always plural: robić nadgodziny, dużo nadgodzin.',
    ]
  ),
  podwyżka: page(
    [
      'Pracujesz tyle samo, a zarabiasz więcej. Zdarza się w filmach.',
      'Работаешь столько же, а получаешь больше. Бывает, в основном в кино.',
      'The same work for more money. It happens, mostly in films.',
    ],
    [
      ['dostać *podwyżkę*', 'получить прибавку', 'to get a pay rise'],
      ['prosić o *podwyżkę*', 'просить прибавку', 'to ask for a pay rise'],
      ['nie będzie *podwyżek*', 'прибавок не будет', 'there won’t be any pay rises'],
      ['*podwyżka* cen', 'повышение цен', 'a rise in prices'],
      [
        'rozmowa z szefem o *podwyżce*',
        'разговор с начальником о прибавке',
        'a talk with the boss about a rise',
      ],
    ],
    [
      [
        'Szef powiedział, że o *podwyżce* porozmawiamy po świętach. Nie powiedział, których.',
        'Начальник сказал, что о прибавке поговорим после праздников. Каких, не уточнил.',
        'The boss said we’d discuss a rise after the holidays. He didn’t say which ones.',
      ],
      [
        'Po *podwyżce* czynszu przestaliśmy marzyć o większym mieszkaniu.',
        'После повышения квартплаты мы перестали мечтать о квартире побольше.',
        'After the rent went up, we stopped dreaming of a bigger flat.',
      ],
      [
        'Dostałam *podwyżkę* i od razu wydałam ją na obiad, żeby ją uczcić.',
        'Мне дали прибавку, и она сразу ушла на обед в её честь.',
        'I got a rise and at once spent it on lunch to celebrate.',
      ],
    ],
    [
      ['*podwyżka* pensji', 'повышение зарплаты', 'a salary increase'],
      ['zasłużyć na *podwyżkę*', 'заслужить прибавку', 'to deserve a pay rise'],
    ],
    [
      'Podwyżka – о деньгах. Повышение в должности – это awans.',
      'Podwyżka is about money. If you get a better position, that’s awans.',
    ]
  ),
  współpracownik: page(
    [
      'Ktoś, z kim pracujesz: dzielicie biurko, projekt i ekspres do kawy.',
      'Тот, с кем вместе работаешь: общий стол, общий проект и общая кофемашина.',
      'Somebody you work with: you share a desk, a project and a coffee machine.',
    ],
    [
      ['mój nowy *współpracownik*', 'мой новый коллега', 'my new co-worker'],
      ['pomoc *współpracowników*', 'помощь коллег', 'the help of one’s co-workers'],
      [
        '*współpracownicy* z drugiego piętra',
        'коллеги с третьего этажа',
        'co-workers from the second floor',
      ],
      [
        'dogadać się ze *współpracownikiem*',
        'найти общий язык с коллегой',
        'to come to an understanding with a co-worker',
      ],
      [
        'pożyczyć coś *współpracownikowi*',
        'одолжить что-нибудь коллеге',
        'to lend something to a co-worker',
      ],
    ],
    [
      [
        'Ze *współpracownikami* widuję się częściej niż z własną rodziną.',
        'С коллегами видишься чаще, чем с собственной семьёй.',
        'I see my co-workers more often than my own family.',
      ],
      [
        'Bliski *współpracownik* dyrektora zdradził nam, że dyrektor boi się gołębi.',
        'Один из ближайших помощников директора проговорился, что директор боится голубей.',
        'A close associate of the director told us that the director is afraid of pigeons.',
      ],
      [
        'Zanim wyślesz maila o *współpracowniku*, sprawdź, czy nie wysyłasz go do niego.',
        'Прежде чем отправить письмо о коллеге, проверь, не ему ли оно уходит.',
        'Before you send an email about a co-worker, check you aren’t sending it to him.',
      ],
    ],
    [
      ['bliski *współpracownik*', 'близкий соратник', 'a close associate'],
      ['zespół *współpracowników*', 'команда коллег', 'a team of co-workers'],
    ],
    [
      'Сотрудник фирмы вообще – pracownik. Współpracownik – тот, кто работает вместе с кем-то.',
      'Anybody employed by a firm is pracownik. A współpracownik works together with you.',
    ]
  ),
  wypłata: page(
    [
      'Pieniądze za miesiąc pracy. Przychodzą raz, a wychodzą codziennie.',
      'Деньги за месяц работы. Приходят раз в месяц, а уходят каждый день.',
      'Money for a month’s work. It comes in once and goes out every day.',
    ],
    [
      ['dzień *wypłaty*', 'день зарплаты', 'payday'],
      ['czekać na *wypłatę*', 'ждать зарплату', 'to wait for one’s pay'],
      ['pożyczka przed *wypłatą*', 'заём перед зарплатой', 'a loan before payday'],
      ['zakupy po *wypłacie*', 'покупки после зарплаты', 'shopping after payday'],
      ['*wypłata* z bankomatu', 'снятие денег в банкомате', 'a cash withdrawal'],
    ],
    [
      [
        'Zaraz po *wypłacie* kupuję ser francuski, a trzy tygodnie później topiony.',
        'Сразу после зарплаты я покупаю французский сыр, а через три недели – плавленый.',
        'Right after payday I buy French cheese, and three weeks later the processed kind.',
      ],
      [
        'Szef spóźnia się z *wypłatą*, za to nigdy nie spóźnia się z pretensjami.',
        'Начальник задерживает зарплату, зато с претензиями не опаздывает никогда.',
        'The boss is late with our pay, but he’s never late with his complaints.',
      ],
      [
        'Od *wypłaty* do wypłaty mija miesiąc, chociaż pieniądze myślą, że tydzień.',
        'От зарплаты до зарплаты проходит месяц, но деньги думают, что неделя.',
        'From one payday to the next it’s a month, though the money thinks it’s a week.',
      ],
    ],
    [
      ['dostać *wypłatę*', 'получить зарплату', 'to get paid'],
      ['zaległa *wypłata*', 'задержанная зарплата', 'overdue pay'],
    ],
    [
      'О том, сколько зарабатывают, чаще говорят pensja: wysoka pensja. Wypłata – сами деньги, когда они приходят.',
      'For how much somebody earns, people rather say pensja: wysoka pensja. Wypłata is the money when it arrives.',
    ]
  ),
  awans: page(
    [
      'Ta sama firma, lepsze stanowisko i dłuższy podpis w mailu.',
      'Та же фирма, должность повыше и подпись в письмах подлиннее.',
      'The same company, a better position and a longer email signature.',
    ],
    [
      ['dostać *awans*', 'получить повышение', 'to get a promotion'],
      [
        'gratulacje z okazji *awansu*',
        'поздравления с повышением',
        'congratulations on a promotion',
      ],
      ['marzyć o *awansie*', 'мечтать о повышении', 'to dream of a promotion'],
      [
        'podwyżka razem z *awansem*',
        'прибавка вместе с повышением',
        'a pay rise along with a promotion',
      ],
      ['dwa *awanse* w ciągu roku', 'два повышения за год', 'two promotions in a year'],
    ],
    [
      [
        'Teodor zaplanował swój *awans* na wtorek, na dziesiątą trzydzieści.',
        'Теодор запланировал своё повышение на вторник, на половину одиннадцатого.',
        'Teodor has scheduled his promotion for Tuesday at half past ten.',
      ],
      [
        'Z *awansem* mogę poczekać, bo teraz mam miejsce przy oknie.',
        'С повышением можно подождать: сейчас у меня место у окна.',
        'The promotion can wait: right now I have a seat by the window.',
      ],
      [
        'Kibice tak głośno świętowali *awans* do finału, że pan Rudek poszedł spać do piwnicy.',
        'Болельщики так громко праздновали выход в финал, что Рудек ушёл спать в подвал.',
        'The fans celebrated reaching the final so loudly that Rudek went to sleep in the cellar.',
      ],
    ],
    [
      ['szansa na *awans*', 'шанс на повышение', 'a chance of promotion'],
      ['*awans* na kierownika', 'повышение до начальника', 'promotion to manager'],
      ['*awans* do finału', 'выход в финал', 'reaching the final'],
    ],
    [
      'Это не аванс: деньги вперёд – zaliczka. А если выросла только зарплата, это podwyżka.',
      'Promocja is a special offer in a shop. And money paid in advance is zaliczka, not awans.',
    ]
  ),
  przerwa: page(
    [
      'Chwila bez pracy: na kawę, na obiad, na patrzenie w okno.',
      'Время посреди работы, когда не работают: пьют кофе, обедают, смотрят в окно.',
      'Time off in the middle of work: for coffee, for lunch, for looking out of the window.',
    ],
    [
      ['*przerwa* na kawę', 'перерыв на кофе', 'a coffee break'],
      ['zrobić *przerwę*', 'сделать перерыв', 'to take a break'],
      ['pięć minut *przerwy*', 'пять минут перерыва', 'a five-minute break'],
      ['zadzwoń w *przerwie*', 'позвони в перерыве', 'call me in the break'],
      ['tuż przed *przerwą*', 'прямо перед перерывом', 'just before the break'],
    ],
    [
      [
        'W *przerwie* Bociana zjadła tort, który miał grać w drugim akcie.',
        'В антракте Бочана съела торт, который должен был играть во втором акте.',
        'In the interval Bociana ate the cake that was supposed to appear in Act Two.',
      ],
      [
        'Na drzwiach wisi kartka „*Przerwa*, zaraz wracam”, ale nie ma na niej daty.',
        'На двери записка «Перерыв, скоро вернусь», но даты на ней нет.',
        'The note on the door says “On a break, back soon”, but there’s no date on it.',
      ],
      [
        'Po *przerwie* obiadowej wszyscy mówią wolniej, a profesor nie mówi wcale.',
        'После обеденного перерыва все говорят медленнее, а профессор не говорит вовсе.',
        'After the lunch break everybody talks more slowly, and the professor doesn’t talk at all.',
      ],
    ],
    [
      ['*przerwa* obiadowa', 'обеденный перерыв', 'a lunch break'],
      ['bez *przerwy*', 'постоянно, без остановки', 'non-stop'],
      ['*przerwa* w dostawie prądu', 'отключение электричества', 'a power cut'],
    ],
    [
      'Перерыв делают: zrobić przerwę. Перемена в школе и антракт в театре – тоже przerwa.',
      'You make a break, you don’t take it: zrobić przerwę. And bez przerwy means “all the time”.',
    ]
  ),
  umiejętność: page(
    [
      'Coś, co umiesz robić, bo ktoś cię tego nauczył albo zmusiło cię życie.',
      'То, что умеешь, потому что научили или заставила жизнь.',
      'Something you can do because somebody taught you, or because life made you.',
    ],
    [
      ['przydatna *umiejętność*', 'полезный навык', 'a useful skill'],
      ['praca wymaga *umiejętności*', 'работа требует навыков', 'the job requires skills'],
      ['cieszyć się nową *umiejętnością*', 'радоваться новому навыку', 'to enjoy a new skill'],
      ['pochwalić się *umiejętnościami*', 'похвастаться умениями', 'to show off one’s skills'],
      ['opowiedzieć o *umiejętnościach*', 'рассказать о навыках', 'to talk about one’s skills'],
    ],
    [
      [
        'Najważniejsza *umiejętność* hydraulika to kręcenie głową i ciężkie wzdychanie.',
        'Главный навык сантехника – качать головой и тяжело вздыхать.',
        'A plumber’s most important skill is shaking his head and sighing heavily.',
      ],
      [
        'Na kursie Karolina zdobyła nowe *umiejętności*, na przykład parzenie kawy dla trzydziestu osób.',
        'На курсах Каролина приобрела новые навыки: например, варить кофе на тридцать человек.',
        'On the course Karolina gained new skills, such as making coffee for thirty people.',
      ],
      [
        'Dzięki *umiejętności* szybkiego pisania skończyłam raport tylko pięć minut po terminie.',
        'Благодаря умению быстро печатать я закончила отчёт всего на пять минут позже срока.',
        'Thanks to my fast typing I finished the report only five minutes late.',
      ],
    ],
    [
      ['zdobyć *umiejętności*', 'приобрести навыки', 'to gain skills'],
      ['*umiejętności* językowe', 'знание языков', 'language skills'],
      ['*umiejętność* pracy w zespole', 'умение работать в команде', 'teamwork skills'],
    ],
    [
      'Nawyk – это привычка, а не навык. И после umiejętność стоит существительное, а не инфинитив: umiejętność pisania.',
      'After it comes a noun, not an infinitive: umiejętność pisania. And nawyk is a habit, not a skill.',
    ]
  ),
  zespół: page(
    [
      'Ludzie, którzy robią coś razem: w biurze albo na scenie.',
      'Люди, которые что-то делают вместе: в офисе это команда, а на сцене – группа.',
      'People who do something together: a team at the office, a band on the stage.',
    ],
    [
      ['nasz *zespół*', 'наша команда', 'our team'],
      ['szef *zespołu*', 'руководитель команды', 'a team leader'],
      ['praca w *zespole*', 'работа в команде', 'teamwork'],
      ['obiad z całym *zespołem*', 'обед со всей командой', 'lunch with the whole team'],
      ['festiwal dwudziestu *zespołów*', 'фестиваль двадцати групп', 'a festival of twenty bands'],
    ],
    [
      [
        '*Zespół* z piwnicy ćwiczy tak głośno, że sąsiedzi znają już wszystkie piosenki.',
        'Группа из подвала репетирует так громко, что соседи уже знают все песни.',
        'The band in the cellar practises so loudly that the neighbours already know all the songs.',
      ],
      [
        'Nowy szef chciał poznać *zespół*, ale wszyscy byli akurat na obiedzie.',
        'Новый начальник хотел познакомиться с командой, но все как раз были на обеде.',
        'The new boss wanted to meet the team, but everybody happened to be at lunch.',
      ],
      [
        'W tym *zespole* Dzejson odpowiada za dobry nastrój i przenoszenie szaf.',
        'В этой команде Джейсон отвечает за хорошее настроение и переноску шкафов.',
        'In this team Dzejson is in charge of good spirits and moving wardrobes.',
      ],
    ],
    [
      ['zgrany *zespół*', 'сплочённая команда', 'a close-knit team'],
      ['*zespół* muzyczny', 'музыкальная группа', 'a band'],
      ['członek *zespołu*', 'член команды', 'a team member'],
    ],
    [
      'Спортивная команда – чаще drużyna, а команда «Стой!» – komenda. В медицине zespół – это синдром.',
      'A sports team is mostly drużyna. And in medicine zespół is a syndrome.',
    ]
  ),
  odpowiedzialny: page(
    [
      'Można mu zostawić klucze i kota. Albo to on za coś odpowiada.',
      'Тот, кому можно спокойно оставить ключи и кота. Или тот, кто за что-то отвечает.',
      'Somebody you can leave your keys and your cat with. Or the one who is in charge of something.',
    ],
    [
      ['*odpowiedzialny* pracownik', 'ответственный сотрудник', 'a responsible employee'],
      ['*odpowiedzialna* praca', 'ответственная работа', 'a responsible job'],
      [
        'jesteśmy *odpowiedzialni* za projekt',
        'мы отвечаем за проект',
        'we’re responsible for the project',
      ],
      [
        'szukamy *odpowiedzialnych* ludzi',
        'ищем ответственных людей',
        'we’re looking for responsible people',
      ],
    ],
    [
      [
        'Teodor jest tak *odpowiedzialny*, że przeprasza nawet za pogodę.',
        'Теодор такой ответственный, что извиняется даже за погоду.',
        'Teodor is so responsible that he apologises even for the weather.',
      ],
      [
        'Karolina jest *odpowiedzialna* za kwiaty w biurze i z każdym rozmawia osobno.',
        'Каролина отвечает в офисе за цветы и с каждым разговаривает отдельно.',
        'Karolina is responsible for the office plants and talks to each one separately.',
      ],
      [
        'Mam *odpowiedzialne* zadanie: pilnuję, żeby zebranie skończyło się przed obiadem.',
        'У меня ответственное задание: следить, чтобы собрание закончилось до обеда.',
        'I have a responsible task: making sure the meeting ends before lunch.',
      ],
    ],
    [
      ['*odpowiedzialny* za coś', 'ответственный за что-то', 'responsible for something'],
      ['osoba *odpowiedzialna*', 'ответственное лицо', 'the person in charge'],
      ['*odpowiedzialne* stanowisko', 'ответственная должность', 'a responsible position'],
    ],
    [
      'Не путай с odpowiedni: odpowiednia osoba – подходящий человек, а odpowiedzialna – надёжный.',
      'Don’t mix it up with odpowiedni: odpowiednia osoba is the right person, odpowiedzialna is one you can rely on.',
    ]
  ),
  zwolnić: page(
    [
      'Powiedzieć pracownikowi, że nie jest już potrzebny. Albo po prostu zacząć jechać wolniej.',
      'Сказать сотруднику, что он здесь больше не работает. Или просто поехать медленнее.',
      'To tell an employee that he doesn’t work here any more. Or simply to go more slowly.',
    ],
    [
      ['*zwolnić* pracownika', 'уволить сотрудника', 'to dismiss an employee'],
      ['*zwolnili* go w piątek', 'его уволили в пятницу', 'they sacked him on Friday'],
      ['*zwolnij*, tu jest szkoła', 'помедленнее, тут школа', 'slow down, there’s a school here'],
      ['firma *zwalnia* ludzi', 'фирма увольняет людей', 'the company is laying people off'],
      ['nie *zwolnią* cię za to', 'за это тебя не уволят', 'they won’t sack you for that'],
    ],
    [
      [
        '*Zwolnij*, bo tort na tylnym siedzeniu nie ma zapiętych pasów.',
        'Помедленнее: торт на заднем сиденье не пристёгнут.',
        'Slow down: the cake on the back seat isn’t wearing a seat belt.',
      ],
      [
        'Dyrektor *zwolnił* kierownika, prezes zwolnił dyrektora, a kawę dalej parzy pani Jadzia.',
        'Директор уволил заведующего, президент фирмы – директора, а кофе по-прежнему варит пани Ядзя.',
        'The director sacked the manager, the chairman sacked the director, and Jadzia still makes the coffee.',
      ],
      [
        'Boję się, że mnie *zwolnią*, więc przychodzę pierwszy i głośno piszę na klawiaturze.',
        'Боюсь, что меня уволят, поэтому прихожу первым и громко стучу по клавишам.',
        'I’m afraid they’ll sack me, so I come in first and type loudly.',
      ],
    ],
    [
      ['*zwolnić* z pracy', 'уволить с работы', 'to sack'],
      ['*zwolnić* miejsce', 'освободить место', 'to free up a seat'],
      ['*zwolnić* tempo', 'сбавить темп', 'to slow the pace'],
    ],
    [
      'Уволиться по собственному желанию – zwolnić się или odejść z pracy. А być na zwolnieniu – всего лишь быть на больничном.',
      'To quit is zwolnić się or odejść z pracy. And być na zwolnieniu only means being on sick leave.',
    ]
  ),
};
