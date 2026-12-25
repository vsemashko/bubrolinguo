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
  kierownik: page(
    [
      'Osoba, która odpowiada za dział, sklep albo budowę i mówi innym, co robić.',
      'Отвечает за отдел, магазин или стройку и раздаёт задачи остальным.',
      'Runs a department, a shop or a building site and tells the others what to do.',
    ],
    [
      ['*kierownik* działu', 'начальник отдела', 'the head of a department'],
      [
        'chcę rozmawiać z *kierownikiem*',
        'я хочу поговорить с заведующим',
        'I’d like to speak to the manager',
      ],
      ['gabinet *kierownika*', 'кабинет начальника', 'the manager’s office'],
      ['zebranie *kierowników*', 'совещание руководителей', 'a managers’ meeting'],
      ['panie *kierowniku*', 'господин начальник', 'boss (to a man in charge)'],
    ],
    [
      [
        '*Kierownika* sklepu nie ma, ale w czym mogę pomóc?',
        'Заведующего магазином нет на месте, но чем я могу помочь?',
        'The shop manager isn’t here, but how can I help?',
      ],
      [
        'Nasz *kierownik* jest tak miły, że złe wiadomości przynosi razem z ciastem.',
        'Наш начальник такой милый, что плохие новости приносит вместе с пирогом.',
        'Our manager is so nice that bad news always arrives with a cake.',
      ],
      [
        'Teodor został *kierownikiem* i od razu zrobił tabelę dyżurów przy ekspresie do kawy.',
        'Теодор стал начальником и сразу составил график дежурств у кофемашины.',
        'Teodor became manager and at once drew up a coffee machine rota.',
      ],
    ],
    [
      ['*kierownik* budowy', 'прораб', 'a site manager'],
      ['*kierownik* zmiany', 'старший смены', 'a shift supervisor'],
    ],
    [
      'Не путай: kierowca – водитель, kierownik – начальник, а kierownica – руль.',
      'Don’t mix them up: kierowca is a driver, kierownik a manager, kierownica a steering wheel.',
    ]
  ),
  pracodawca: page(
    [
      'Firma albo osoba, która daje komuś pracę i za nią płaci.',
      'Фирма или человек, который даёт работу и платит за неё.',
      'A company or a person who gives somebody a job and pays for it.',
    ],
    [
      ['dobry *pracodawca*', 'хороший работодатель', 'a good employer'],
      ['list od *pracodawcy*', 'письмо от работодателя', 'a letter from an employer'],
      ['umowa z *pracodawcą*', 'договор с работодателем', 'a contract with an employer'],
      ['spotkanie z *pracodawcami*', 'встреча с работодателями', 'a meeting with employers'],
    ],
    [
      [
        'Zaświadczenie o zarobkach dostaniesz od *pracodawcy*.',
        'Справку о доходах тебе выдаст работодатель.',
        'Your employer will give you a certificate of earnings.',
      ],
      [
        'Na rozmowie o pracę nie tylko *pracodawca* ocenia ciebie, ale i ty jego.',
        'На собеседовании не только работодатель оценивает тебя, но и ты его.',
        'At an interview it isn’t only the employer judging you: you judge them too.',
      ],
      [
        'Mój poprzedni *pracodawca* płacił zawsze na czas, choć czasem trudno było ustalić na jaki.',
        'Мой прежний работодатель всегда платил вовремя, только не всегда было ясно, в какое именно время.',
        'My last employer always paid on time, though it was not always clear which time.',
      ],
    ],
    [
      ['obecny *pracodawca*', 'нынешний работодатель', 'a current employer'],
      ['zmienić *pracodawcę*', 'сменить работодателя', 'to change employers'],
    ],
    [
      'Слово мужского рода, а в единственном числе склоняется как женское: mój pracodawca, mojego pracodawcy, z moim pracodawcą.',
      'It’s masculine but declines like a feminine noun in the singular: mojego pracodawcy, z moim pracodawcą.',
    ]
  ),
  stanowisko: page(
    [
      'Miejsce w firmie: kim jesteś i co robisz. Także czyjeś zdanie w ważnej sprawie.',
      'Место в фирме: кем ты работаешь. А ещё позиция по важному вопросу.',
      'Your place in a company: what you are there. Also an official view on a matter.',
    ],
    [
      ['wysokie *stanowisko*', 'высокая должность', 'a senior position'],
      ['na *stanowisku* kierownika', 'в должности начальника', 'in the post of manager'],
      [
        'ubiegać się o *stanowisko* w urzędzie',
        'претендовать на должность в администрации',
        'to apply for a post in a public office',
      ],
      ['nie ma wolnych *stanowisk*', 'свободных должностей нет', 'there are no vacancies'],
      [
        'kolejka przed *stanowiskiem* numer pięć',
        'очередь к окну номер пять',
        'the queue at counter number five',
      ],
    ],
    [
      [
        'Na tym *stanowisku* trzeba dobrze znać polski i Excela.',
        'На этой должности нужно хорошо знать польский и Excel.',
        'This position calls for good Polish and Excel.',
      ],
      [
        'Karolina ma w radiu poważne *stanowisko*: tylko ona wie, gdzie jest przedłużacz.',
        'У Каролины на радио ответственная должность: только она знает, где лежит удлинитель.',
        'Karolina holds a key position at the radio: only she knows where the extension lead is.',
      ],
      [
        'Firma do dziś nie zajęła *stanowiska* w sprawie zimnych kaloryferów.',
        'Фирма до сих пор не высказала свою позицию насчёт холодных батарей.',
        'The company has still not taken a position on the cold radiators.',
      ],
    ],
    [
      ['objąć *stanowisko*', 'вступить в должность', 'to take up a post'],
      ['zajmować *stanowisko*', 'занимать должность', 'to hold a position'],
      ['*stanowisko* kierownicze', 'руководящая должность', 'a managerial position'],
    ]
  ),
  zawód: page(
    [
      'To, czego się nauczyłeś, żeby z tego żyć. Drugie znaczenie to rozczarowanie.',
      'То, чему учатся, чтобы этим зарабатывать. Второе значение – разочарование.',
      'What you have trained to do for a living. It can also mean a letdown.',
    ],
    [
      ['*zawód* lekarza', 'профессия врача', 'the medical profession'],
      ['z *zawodu* jestem kucharzem', 'по профессии я повар', 'I’m a cook by profession'],
      ['ciekawe *zawody*', 'интересные профессии', 'interesting professions'],
      [
        'nie pracuje w swoim *zawodzie*',
        'работает не по специальности',
        'doesn’t work in their own field',
      ],
    ],
    [
      [
        'Jaki *zawód* mam wpisać w tym formularzu?',
        'Какую профессию мне указать в этой анкете?',
        'What occupation should I put on this form?',
      ],
      [
        'W tym *zawodzie* trzeba uczyć się przez całe życie.',
        'В этой профессии приходится учиться всю жизнь.',
        'In this profession you have to keep learning all your life.',
      ],
      [
        'Ciasto nie wyrosło i goście przeżyli wielki *zawód*, więc Szarlotka otworzyła słoik dżemu.',
        'Пирог не поднялся, гости испытали большое разочарование, и Шарлотка открыла банку варенья.',
        'The cake failed to rise, the guests were bitterly disappointed, and Szarlotka opened a jar of jam.',
      ],
    ],
    [
      ['wolny *zawód*', 'свободная профессия', 'a liberal profession'],
      ['wykonywać *zawód*', 'работать по профессии', 'to practise a profession'],
      ['sprawić komuś *zawód*', 'разочаровать кого-то', 'to let somebody down'],
    ],
    [
      'Zawód – не «завод». Завод по-польски fabryka или zakład. А zawody во множественном числе – это ещё и соревнования.',
      'Zawód isn’t a factory, which is fabryka or zakład. In the plural, zawody can also mean a sports competition.',
    ]
  ),
  etat: page(
    [
      'Stała praca na umowę o pracę. Cały etat to zwykle czterdzieści godzin w tygodniu.',
      'Постоянная работа по трудовому договору. Полная ставка – это обычно сорок часов в неделю.',
      'A regular job on an employment contract. A full one is usually forty hours a week.',
    ],
    [
      ['pracować na pełny *etat*', 'работать на полную ставку', 'to work full-time'],
      ['pół *etatu*', 'полставки', 'a half-time job'],
      ['szukam pracy na *etacie*', 'ищу работу в штате', 'I’m looking for a salaried job'],
      ['w szkole brakuje *etatów*', 'в школе не хватает ставок', 'the school is short of posts'],
    ],
    [
      [
        'Na *etacie* masz płatny urlop, a na zleceniu zwykle nie.',
        'В штате у тебя есть оплачиваемый отпуск, а по гражданско-правовому договору обычно нет.',
        'A regular job gives you paid leave; a freelance contract usually doesn’t.',
      ],
      [
        'Mam jeden *etat* w biurze i drugi, niepłatny, przy praniu.',
        'У меня одна ставка в офисе и вторая, бесплатная, при стирке.',
        'I have one job at the office and a second, unpaid one doing the laundry.',
      ],
      [
        'Czy to jest praca na cały *etat*, czy tylko w weekendy?',
        'Это работа на полную ставку или только по выходным?',
        'Is this a full-time job or just weekends?',
      ],
    ],
    [
      ['cały *etat*', 'полная ставка', 'a full-time job'],
      ['dostać *etat*', 'получить постоянную должность', 'to get a permanent post'],
    ],
    [
      'Etat – не «штат». Сотрудники фирмы – это personel или załoga, а штат США – stan.',
      'Etat is one post, not the staff, which is personel or załoga.',
    ]
  ),
  życiorys: page(
    [
      'Kartka o tobie: gdzie się uczyłeś i gdzie pracowałeś. Dziś częściej mówi się CV.',
      'Страница о тебе: где учёба и где работа. Сейчас чаще говорят CV.',
      'A page about you: where you studied and where you worked. People mostly say CV now.',
    ],
    [
      ['napisać *życiorys*', 'написать резюме', 'to write a CV'],
      ['luka w *życiorysie*', 'пробел в биографии', 'a gap in your CV'],
      ['wysłać dwadzieścia *życiorysów*', 'разослать двадцать резюме', 'to send out twenty CVs'],
      [
        'pochwalić się ciekawym *życiorysem*',
        'похвастаться интересной биографией',
        'to boast an interesting life story',
      ],
    ],
    [
      [
        'Do *życiorysu* dołącz krótki list o tym, dlaczego chcesz u nas pracować.',
        'К резюме приложи короткое письмо о том, почему ты хочешь у нас работать.',
        'Attach to your CV a short letter saying why you want to work for us.',
      ],
      [
        'Dzejson wpisał do *życiorysu* podnoszenie ciężarów, choć stara się o pracę w bibliotece.',
        'Джейсон вписал в резюме поднятие тяжестей, хотя устраивается в библиотеку.',
        'Dzejson put weightlifting on his CV, though the job is at a library.',
      ],
      [
        'Rekruter czytał mój *życiorys* całe osiem sekund.',
        'Рекрутер читал моё резюме целых восемь секунд.',
        'The recruiter spent a whole eight seconds reading my CV.',
      ],
    ],
    [
      ['*życiorys* zawodowy', 'трудовая биография', 'a work history'],
      ['dopisać coś do *życiorysu*', 'дописать что-то в резюме', 'to add something to your CV'],
    ],
    [
      'Работодателю посылают CV или życiorys. А résumé в польском – это краткое изложение текста.',
      'For a job you send a CV or życiorys. In Polish, résumé means a summary of a text.',
    ]
  ),
  rekrutacja: page(
    [
      'Szukanie i wybieranie ludzi do pracy, na studia albo do przedszkola.',
      'Поиск и отбор людей на работу, в вуз или даже в детский сад.',
      'Finding and choosing people for a job, a university or even a nursery.',
    ],
    [
      ['trwa *rekrutacja*', 'идёт набор', 'applications are open'],
      ['wziąć udział w *rekrutacji*', 'участвовать в отборе', 'to take part in recruitment'],
      ['ogłosić *rekrutację*', 'объявить набор', 'to open recruitment'],
      [
        'przed *rekrutacją* na studia',
        'перед приёмной кампанией в вуз',
        'before university admissions',
      ],
    ],
    [
      [
        '*Rekrutacja* na studia zwykle zaczyna się w czerwcu i odbywa się przez internet.',
        'Приём документов в вуз обычно начинается в июне и идёт через интернет.',
        'University admissions usually start in June and are handled online.',
      ],
      [
        'Po dwóch miesiącach *rekrutacji* napisali, że odezwą się wkrótce.',
        'После двух месяцев отбора они написали, что скоро свяжутся.',
        'After two months of recruitment they wrote to say they’d be in touch soon.',
      ],
      [
        'W tym roku nie prowadzimy *rekrutacji*, ale proszę zajrzeć na wiosnę.',
        'В этом году мы не набираем людей, но загляните весной.',
        'We aren’t recruiting this year, but do check again in spring.',
      ],
    ],
    [
      ['proces *rekrutacji*', 'процесс отбора', 'the recruitment process'],
      ['odpaść w *rekrutacji*', 'не пройти отбор', 'to be rejected at the selection stage'],
    ]
  ),
  zastępstwo: page(
    [
      'Robisz czyjąś pracę, dopóki ta osoba nie wróci.',
      'Делаешь чужую работу, пока человек не вернётся.',
      'You do somebody’s job until they come back.',
    ],
    [
      ['mieć *zastępstwo*', 'подменять кого-то', 'to be covering for somebody'],
      ['pracować na *zastępstwie*', 'работать на замене', 'to work as temporary cover'],
      [
        'umowa na *zastępstwo*',
        'договор на время замещения',
        'a contract to cover for an absent employee',
      ],
      [
        'mam dość tych *zastępstw*',
        'мне надоели эти замены',
        'I’m fed up with all these cover lessons',
      ],
      [
        'szukam *zastępstwa* na piątek',
        'ищу, кто подменит меня в пятницу',
        'I’m looking for someone to cover for me on Friday',
      ],
    ],
    [
      [
        'Znajdź sobie *zastępstwo* i wtedy możesz wziąć wolne.',
        'Найди себе замену, и тогда можешь взять выходной.',
        'Find somebody to cover for you and then you can take the day off.',
      ],
      [
        'Na *zastępstwie* byłem tak dobry, że nikt nie zauważył powrotu koleżanki.',
        'На замене я справлялся так хорошо, что возвращения коллеги никто не заметил.',
        'I did so well as cover that nobody noticed my colleague had come back.',
      ],
      [
        'W środę mam *zastępstwo* w drugiej klasie, nie zdążę na obiad.',
        'В среду у меня замена во втором классе, на обед не успею.',
        'On Wednesday I’m covering the second year, so I won’t make it to lunch.',
      ],
    ],
    [
      ['w *zastępstwie* kierownika', 'замещая начальника', 'standing in for the manager'],
      ['załatwić *zastępstwo*', 'договориться о замене', 'to arrange cover'],
    ]
  ),
  zastąpić: page(
    [
      'Zrobić coś zamiast kogoś albo dać jedną rzecz na miejsce drugiej.',
      'Сделать что-то вместо другого человека или поставить одну вещь на место другой.',
      'To do something instead of somebody, or to put one thing in place of another.',
    ],
    [
      ['kto mnie *zastąpi*?', 'кто меня подменит?', 'who will cover for me?'],
      ['*zastąpiłam* cukier miodem', 'я заменила сахар мёдом', 'I used honey instead of sugar'],
      ['*zastąp* mnie na chwilę', 'подмени меня на минутку', 'take over from me for a minute'],
      ['*zastępuję* kolegę', 'я замещаю коллегу', 'I’m standing in for a colleague'],
      ['tego nie da się *zastąpić*', 'этому нет замены', 'there’s no replacing that'],
    ],
    [
      [
        'W piątek *zastąpi* mnie Teodor, on wie, gdzie leżą klucze.',
        'В пятницу меня заменит Теодор, он знает, где лежат ключи.',
        'Teodor will fill in for me on Friday, he knows where the keys are.',
      ],
      [
        'Śmietanę w tej zupie możesz *zastąpić* jogurtem.',
        'Сметану в этом супе можно заменить йогуртом.',
        'You can use yoghurt instead of cream in this soup.',
      ],
      [
        'Profesor *zastępował* kolegę i przez godzinę opowiadał biologom o gwiazdach.',
        'Профессор замещал коллегу и целый час рассказывал биологам о звёздах.',
        'The professor was covering for a colleague and spent an hour telling biologists about the stars.',
      ],
    ],
    [
      ['*zastąpić* kogoś w pracy', 'подменить кого-то на работе', 'to cover for somebody at work'],
      ['*zastąpić* stare nowym', 'заменить старое новым', 'to replace the old with the new'],
    ],
    [
      'То, что убираем, – в винительном, а замена – в творительном, без «на»: zastąpić masło olejem.',
      'What goes out is accusative, what comes in is instrumental with no preposition: zastąpić masło olejem.',
    ]
  ),
  delegacja: page(
    [
      'Wyjazd służbowy do innego miasta. Tak samo nazywa się grupa przedstawicieli.',
      'Поездка по работе в другой город. Тем же словом называют и группу представителей.',
      'A work trip to another town. The same word also means a group of representatives.',
    ],
    [
      ['jestem w *delegacji*', 'я в командировке', 'I’m away on business'],
      ['*delegacja* do Berlina', 'командировка в Берлин', 'a business trip to Berlin'],
      ['rozliczyć *delegację*', 'отчитаться за командировку', 'to claim your travel expenses'],
      [
        'zmęczony ciągłymi *delegacjami*',
        'уставший от постоянных командировок',
        'worn out by constant business trips',
      ],
    ],
    [
      [
        'Szefowa jest w *delegacji* do czwartku, odpisze po powrocie.',
        'Начальница в командировке до четверга, ответит, когда вернётся.',
        'The boss is away until Thursday and will reply once she’s back.',
      ],
      [
        'Z każdej *delegacji* przywozimy do biura toruńskie pierniki, nawet z Wrocławia.',
        'Из каждой командировки мы привозим в офис торуньские пряники, даже из Вроцлава.',
        'From every business trip we bring Toruń gingerbread to the office, even from Wrocław.',
      ],
      [
        'Do urzędu przyszła *delegacja* mieszkańców z listą dziur w chodniku.',
        'В администрацию пришла делегация жителей со списком дыр в тротуаре.',
        'A delegation of residents arrived at the town hall with a list of holes in the pavement.',
      ],
    ],
    [
      ['wyjechać w *delegację*', 'уехать в командировку', 'to go off on business'],
      ['koszty *delegacji*', 'командировочные расходы', 'travel expenses'],
    ]
  ),
  współpraca: page(
    [
      'Robienie czegoś razem, tak żeby obie strony coś z tego miały.',
      'Общее дело, от которого есть толк обеим сторонам.',
      'Doing something together so that both sides gain from it.',
    ],
    [
      ['dobra *współpraca*', 'хорошее сотрудничество', 'good cooperation'],
      [
        'zapraszamy do *współpracy*',
        'приглашаем к сотрудничеству',
        'we invite you to work with us',
      ],
      ['rozpocząć *współpracę*', 'начать сотрудничать', 'to start working together'],
      [
        'firmy zainteresowane *współpracą*',
        'компании, заинтересованные в сотрудничестве',
        'companies interested in working together',
      ],
    ],
    [
      [
        'Nasza szkoła nawiązała *współpracę* z biblioteką i domem kultury.',
        'Наша школа наладила сотрудничество с библиотекой и домом культуры.',
        'Our school has teamed up with the library and the community centre.',
      ],
      [
        'Bez *współpracy* obu działów ten projekt nie ruszy.',
        'Без сотрудничества обоих отделов этот проект не сдвинется с места.',
        'Without cooperation between the two departments this project won’t get off the ground.',
      ],
      [
        'Bociana chwali *współpracę* z pianistą, bo pianista czeka na nią przy każdej wysokiej nucie.',
        'Бочана нахваливает работу с пианистом: он ждёт её на каждой высокой ноте.',
        'Bociana praises her work with the pianist, who waits for her on every high note.',
      ],
    ],
    [
      ['nawiązać *współpracę*', 'наладить сотрудничество', 'to establish cooperation'],
      ['we *współpracy* z kimś', 'в сотрудничестве с кем-то', 'in cooperation with somebody'],
    ],
    [
      'Перед этим словом «в» получает лишнее e: we współpracy. И нужен предлог z: współpraca z firmą.',
      'The preposition gets an extra e here: we współpracy.',
    ]
  ),
  zadanie: page(
    [
      'Coś konkretnego do zrobienia, w pracy albo w szkole, także na matematyce.',
      'Что-то конкретное, что надо сделать: на работе, дома или на математике.',
      'Something specific to be done, at work, at home or in a maths class.',
    ],
    [
      ['łatwe *zadanie*', 'лёгкая задача', 'an easy task'],
      [
        'nie mam dziś *zadania* domowego',
        'у меня сегодня нет домашнего задания',
        'I’ve got no homework today',
      ],
      ['lista *zadań*', 'список дел', 'a task list'],
      ['poradzić sobie z *zadaniem*', 'справиться с задачей', 'to manage a task'],
      ['trzy trudne *zadania*', 'три трудные задачи', 'three hard problems'],
    ],
    [
      [
        'To *zadanie* miało zająć godzinę, a zajęło całą środę.',
        'Эта задача должна была занять час, а заняла всю среду.',
        'The task was meant to take an hour and took all of Wednesday.',
      ],
      [
        'Czy mógłby mi pan wytłumaczyć trzecie *zadanie*?',
        'Не могли бы вы объяснить мне третью задачу?',
        'Could you explain the third exercise to me?',
      ],
      [
        'Pan Rudek miał jedno *zadanie*: kupić chleb. Wrócił z wędką.',
        'У Рудека было одно задание: купить хлеб. Вернулся он с удочкой.',
        'Rudek had one task: to buy bread. He came home with a fishing rod.',
      ],
    ],
    [
      ['odrobić *zadanie*', 'сделать домашнее задание', 'to do your homework'],
      ['wykonać *zadanie*', 'выполнить задание', 'to complete a task'],
    ]
  ),
  premia: page(
    [
      'Pieniądze ponad zwykłą pensję, na przykład za dobrą pracę albo na święta.',
      'Деньги сверх обычной зарплаты, например за хорошую работу или к праздникам.',
      'Money on top of your usual salary, say for good work or for the holidays.',
    ],
    [
      ['wysoka *premia*', 'большая премия', 'a big bonus'],
      ['nie dostałem *premii*', 'мне не дали премию', 'I didn’t get a bonus'],
      ['liczyć na *premię*', 'рассчитывать на премию', 'to hope for a bonus'],
      ['co z *premiami*?', 'что там с премиями?', 'what about the bonuses?'],
    ],
    [
      [
        '*Premię* wydałam na pralkę i od razu poczułam się dorosła.',
        'Всю премию я потратила на стиральную машину и сразу почувствовала себя взрослой.',
        'I spent the bonus on a washing machine and instantly felt grown up.',
      ],
      [
        '*Premia* zależy od tego, ile zamówień zrealizujemy do końca kwartału.',
        'Премия зависит от того, сколько заказов мы выполним до конца квартала.',
        'The bonus depends on how many orders we fill by the end of the quarter.',
      ],
      [
        'Kierownik mówi o *premiach* tak cicho, że nikt nie wie, czy w ogóle będą.',
        'Начальник говорит о премиях так тихо, что никто не знает, будут ли они вообще.',
        'The manager mentions bonuses so quietly that nobody knows if there will be any.',
      ],
    ],
    [
      ['*premia* świąteczna', 'премия к праздникам', 'a Christmas bonus'],
      ['przyznać *premię*', 'назначить премию', 'to award a bonus'],
    ],
    [
      'Premia – это деньги от работодателя или банка. Награда на конкурсе – nagroda, Нобелевская премия – Nagroda Nobla.',
      'A premia is money from an employer or a bank. A prize, such as the Nobel, is nagroda.',
    ]
  ),
  bezrobocie: page(
    [
      'Sytuacja, w której ludzie chcą pracować, ale nie mają gdzie.',
      'Когда люди хотят работать, а негде.',
      'When people want to work and there is nowhere for them to do it.',
    ],
    [
      ['*bezrobocie* rośnie', 'безработица растёт', 'unemployment is rising'],
      ['walka z *bezrobociem*', 'борьба с безработицей', 'the fight against unemployment'],
      ['wzrost *bezrobocia*', 'рост безработицы', 'a rise in unemployment'],
      [
        'dużo się mówi o *bezrobociu*',
        'много говорят о безработице',
        'there is a lot of talk about unemployment',
      ],
    ],
    [
      [
        'W dużych miastach *bezrobocie* jest zwykle niższe niż na wsi.',
        'В больших городах безработица обычно ниже, чем в деревне.',
        'Unemployment is usually lower in big cities than in the countryside.',
      ],
      [
        'Po zamknięciu kopalni miasto przez lata walczyło z *bezrobociem*.',
        'После закрытия шахты город годами боролся с безработицей.',
        'After the mine closed, the town fought unemployment for years.',
      ],
      [
        'Rząd ogłosił, że *bezrobocie* spadło, a mój brat ogłosił, że i tak śpi do południa.',
        'Правительство объявило, что безработица упала, а мой брат объявил, что всё равно будет спать до обеда.',
        'The government announced that unemployment had fallen, and my brother announced he’d still sleep till noon.',
      ],
    ],
    [
      ['stopa *bezrobocia*', 'уровень безработицы', 'the unemployment rate'],
      ['rekordowo niskie *bezrobocie*', 'рекордно низкая безработица', 'record low unemployment'],
    ]
  ),
  doświadczony: page(
    [
      'Robi coś od dawna i dużo już widział, więc mało co go zaskoczy.',
      'Давно этим занимается и многое повидал, так что удивить его трудно.',
      'Has been doing it for years and has seen a lot, so little takes them by surprise.',
    ],
    [
      ['*doświadczony* kierowca', 'опытный водитель', 'an experienced driver'],
      ['*doświadczona* nauczycielka', 'опытная учительница', 'an experienced teacher'],
      [
        'szukamy *doświadczonych* kucharzy',
        'ищем опытных поваров',
        'we’re looking for experienced cooks',
      ],
      [
        'zapytaj kogoś *doświadczonego*',
        'спроси кого-нибудь бывалого',
        'ask somebody who knows the ropes',
      ],
    ],
    [
      [
        'Nawet *doświadczony* hydraulik długo szukał tego zaworu.',
        'Даже опытный сантехник долго искал этот вентиль.',
        'Even an experienced plumber took ages to find that valve.',
      ],
      [
        'Pracujemy w parach: nowa osoba zawsze z kimś *doświadczonym*.',
        'Мы работаем в парах: новичок всегда с кем-то опытным.',
        'We work in pairs: a newcomer is always with somebody experienced.',
      ],
      [
        'Szarlotka jest tak *doświadczona*, że po zapachu wie, kiedy wyjąć sernik.',
        'Шарлотка такая опытная, что по запаху знает, когда доставать чизкейк.',
        'Szarlotka is so experienced that she can tell by the smell when the cheesecake is done.',
      ],
    ],
    [
      ['*doświadczony* zespół', 'опытная команда', 'an experienced team'],
      ['mniej *doświadczony* kolega', 'менее опытный коллега', 'a less experienced colleague'],
    ]
  ),
  pracowity: page(
    [
      'Lubi pracować i nie czeka, aż ktoś mu każe. O dniu: pełen roboty.',
      'Любит работать и не ждёт приказа. А про день – загруженный.',
      'Likes working and doesn’t wait to be told. Said of a day, it means a busy one.',
    ],
    [
      ['*pracowity* uczeń', 'прилежный ученик', 'a hard-working pupil'],
      ['*pracowita* jak pszczoła', 'трудолюбивая, как пчёлка', 'as busy as a bee'],
      ['mieliśmy *pracowity* tydzień', 'у нас выдалась горячая неделя', 'we’ve had a busy week'],
      ['po *pracowitym* dniu', 'после напряжённого дня', 'after a busy day'],
      ['*pracowici* ludzie', 'трудолюбивые люди', 'hard-working people'],
    ],
    [
      [
        'Po tak *pracowitym* poniedziałku należy mi się długa kąpiel.',
        'После такого загруженного понедельника мне положена долгая ванна.',
        'After a Monday as busy as that I’ve earned a long bath.',
      ],
      [
        'Nowa stażystka jest *pracowita* i nie boi się pytać.',
        'Новая стажёрка трудолюбивая и не боится спрашивать.',
        'The new trainee works hard and isn’t afraid to ask.',
      ],
      [
        'Karolina miała *pracowitą* noc: trzy razy przestawiała budzik.',
        'У Каролины была напряжённая ночь: она трижды переставляла будильник.',
        'Karolina had a busy night: she reset her alarm clock three times.',
      ],
    ],
    [
      ['*pracowity* dzień', 'загруженный день', 'a busy day'],
      [
        'wyjątkowo *pracowity* człowiek',
        'на редкость трудолюбивый человек',
        'an exceptionally hard worker',
      ],
    ]
  ),
  zarządzać: page(
    [
      'Kierować firmą, budynkiem, pieniędzmi albo czasem i decydować, co dalej.',
      'Вести дела фирмы, дома, денег или времени и решать, что дальше.',
      'To be in charge of a company, a building, money or time and decide what happens next.',
    ],
    [
      ['*zarządzać* czasem', 'управлять своим временем', 'to manage your time'],
      ['kto *zarządza* tym budynkiem?', 'кто управляет этим домом?', 'who manages this building?'],
      [
        '*zarządzamy* budżetem razem',
        'мы распоряжаемся бюджетом вместе',
        'we manage the budget together',
      ],
      ['*zarządzała* hotelem', 'она управляла отелем', 'she ran a hotel'],
      [
        'wspólnie *zarządzają* firmą',
        'они вместе руководят фирмой',
        'they run the company together',
      ],
    ],
    [
      [
        'Teodor *zarządza* lodówką w biurze i podpisuje każdy jogurt.',
        'Теодор заведует офисным холодильником и подписывает каждый йогурт.',
        'Teodor is in charge of the office fridge and labels every yoghurt.',
      ],
      [
        'Firma, która *zarządza* naszym blokiem, obiecała nową windę na wiosnę.',
        'Компания, которая управляет нашим домом, обещала к весне новый лифт.',
        'The company that manages our block has promised a new lift by spring.',
      ],
      [
        'Na tym kursie nauczysz się *zarządzać* projektami.',
        'На этом курсе ты научишься вести проекты.',
        'This course will teach you how to manage projects.',
      ],
    ],
    [
      ['*zarządzać* zespołem', 'руководить командой', 'to manage a team'],
      ['dobrze *zarządzać* pieniędzmi', 'грамотно распоряжаться деньгами', 'to handle money well'],
    ],
    [
      'После zarządzać – творительный: zarządzać firmą. А «управлять машиной» – это prowadzić samochód.',
      'It takes the instrumental: zarządzać firmą. Driving a car is prowadzić samochód.',
    ]
  ),
  zrezygnować: page(
    [
      'Powiedzieć sobie, że już czegoś nie chcesz albo nie będziesz robić.',
      'Решить, что чего-то больше не будет: работы, плана, десерта.',
      'To decide that you’re giving something up: a job, a plan, a dessert.',
    ],
    [
      ['*zrezygnuję* z deseru', 'я откажусь от десерта', 'I’ll skip dessert'],
      ['*zrezygnował* ze stanowiska', 'он ушёл с должности', 'he resigned from his post'],
      ['nie *rezygnuj* tak łatwo', 'не сдавайся так легко', 'don’t give up so easily'],
      ['*rezygnujemy* z wyjazdu', 'мы отказываемся от поездки', 'we’re calling off the trip'],
    ],
    [
      [
        'Bociana *zrezygnowała* z windy, bo na schodach jest lepsza akustyka.',
        'Бочана отказалась от лифта, потому что на лестнице лучше акустика.',
        'Bociana has given up the lift because the stairs have better acoustics.',
      ],
      [
        'Jeśli chcesz *zrezygnować* z abonamentu, wyślij maila do końca miesiąca.',
        'Если хочешь отказаться от подписки, отправь письмо до конца месяца.',
        'If you want to cancel the subscription, send an email by the end of the month.',
      ],
      [
        'Długo się wahałam, ale w końcu *zrezygnowałam* z nadgodzin.',
        'Я долго колебалась, но в итоге отказалась от сверхурочных.',
        'I hesitated for a long time, but in the end I gave up overtime.',
      ],
    ],
    [
      ['*zrezygnować* z pracy', 'уволиться по собственному желанию', 'to quit a job'],
      [
        '*zrezygnować* w ostatniej chwili',
        'передумать в последнюю минуту',
        'to pull out at the last minute',
      ],
    ],
    [
      'Всегда z и родительный: zrezygnować z urlopu. «Отказаться что-то делать» – это odmówić.',
      'It takes z and the genitive: zrezygnować z urlopu. Refusing to do something is odmówić.',
    ]
  ),
  organizować: page(
    [
      'Załatwiać wszystko, żeby coś mogło się odbyć: miejsce, ludzi, termin.',
      'Заниматься всем, чтобы что-то состоялось: местом, людьми, датой.',
      'To sort out everything so that something can take place: the venue, people, date.',
    ],
    [
      ['*organizuję* urodziny', 'я устраиваю день рождения', 'I’m organising a birthday party'],
      [
        'kto *organizuje* transport?',
        'кто занимается транспортом?',
        'who’s arranging the transport?',
      ],
      ['*organizowali* koncerty', 'они устраивали концерты', 'they used to put on concerts'],
      ['pomóż mi to *zorganizować*', 'помоги мне это организовать', 'help me set it up'],
      ['*zorganizujemy* zbiórkę', 'мы устроим сбор средств', 'we’ll set up a collection'],
    ],
    [
      [
        'Biblioteka *organizuje* bezpłatne kursy komputerowe dla seniorów.',
        'Библиотека устраивает бесплатные компьютерные курсы для пожилых.',
        'The library runs free computer courses for older people.',
      ],
      [
        'Teodor tak dobrze *zorganizował* przeprowadzkę, że skończyliśmy przed śniadaniem.',
        'Теодор так хорошо организовал переезд, что мы закончили ещё до завтрака.',
        'Teodor organised the move so well that we were done before breakfast.',
      ],
      [
        'Muszę lepiej *organizować* sobie czas, zacznę od jutra albo od przyszłego miesiąca.',
        'Надо лучше планировать своё время, начну с завтрашнего дня или с будущего месяца.',
        'I must organise my time better; I’ll start tomorrow, or next month.',
      ],
    ],
    [
      ['*organizować* wyjazd', 'устраивать поездку', 'to organise a trip'],
      ['*zorganizować* spotkanie', 'организовать встречу', 'to set up a meeting'],
    ]
  ),
  polecenie: page(
    [
      'Gdy szef albo ktoś inny każe coś zrobić. Także rekomendacja: z polecenia.',
      'Когда начальник велит что-то сделать. А z polecenia значит «по рекомендации».',
      'When a boss tells you to do something. Z polecenia also means on a recommendation.',
    ],
    [
      ['wydać *polecenie*', 'отдать распоряжение', 'to give an instruction'],
      ['na *polecenie* dyrektora', 'по распоряжению директора', 'on the director’s orders'],
      [
        'przeczytaj *polecenia* w zadaniach',
        'прочитай формулировки заданий',
        'read the instructions for the exercises',
      ],
      ['kilka *poleceń* naraz', 'несколько распоряжений сразу', 'several instructions at once'],
      ['działać zgodnie z *poleceniem*', 'действовать по инструкции', 'to do as instructed'],
    ],
    [
      [
        'Pies Dzejsona wykonuje tylko jedno *polecenie*: „jedz”.',
        'Собака Джейсона выполняет только одну команду: «ешь».',
        'Dzejson’s dog obeys just one command: “eat”.',
      ],
      [
        'Na egzaminie najpierw dwa razy przeczytaj *polecenie*, a potem pisz.',
        'На экзамене сначала дважды прочитай задание, а потом пиши.',
        'In an exam, read the instructions twice before you start writing.',
      ],
      [
        'Tego dentystę mam z *polecenia* koleżanki i jestem zadowolony.',
        'К этому стоматологу я хожу по совету коллеги и доволен.',
        'A colleague recommended this dentist and I’m pleased.',
      ],
    ],
    [
      ['*polecenie* służbowe', 'служебное распоряжение', 'an order from your employer'],
      ['*polecenie* zapłaty', 'автосписание со счёта', 'a direct debit'],
      ['z czyjegoś *polecenia*', 'по чьей-то рекомендации', 'on somebody’s recommendation'],
    ]
  ),
  zdalny: page(
    [
      'Taki, który działa albo odbywa się na odległość, na przykład przez internet.',
      'Делается на расстоянии, через интернет или кнопкой, без присутствия на месте.',
      'Done from a distance, over the internet or at the press of a button.',
    ],
    [
      ['praca *zdalna*', 'удалёнка', 'remote work'],
      ['*zdalny* dostęp', 'удалённый доступ', 'remote access'],
      ['tryb *zdalnej* nauki', 'режим дистанционного обучения', 'remote learning mode'],
      ['spotkania *zdalne*', 'онлайн-встречи', 'online meetings'],
    ],
    [
      [
        'Od kiedy mam pracę *zdalną*, noszę elegancką koszulę i spodnie od piżamy.',
        'С тех пор как я на удалёнке, я ношу нарядную рубашку и пижамные штаны.',
        'Since I started working remotely I’ve worn a smart shirt and pyjama bottoms.',
      ],
      [
        'Czy w tym ogłoszeniu jest mowa o pracy *zdalnej*?',
        'В этой вакансии что-нибудь сказано про удалённую работу?',
        'Does the job advert mention remote work?',
      ],
      [
        'Pan Rudek chwali pracę *zdalną*: można wyłączyć kamerę i spokojnie się zdrzemnąć.',
        'Рудек хвалит удалёнку: можно выключить камеру и спокойно вздремнуть.',
        'Rudek is all for remote work: you can switch off the camera and have a quiet nap.',
      ],
    ],
    [
      ['*zdalne* sterowanie', 'дистанционное управление', 'remote control'],
      ['lekcje w trybie *zdalnym*', 'уроки в дистанционном режиме', 'online lessons'],
    ]
  ),
  pensja: page(
    [
      'Pieniądze, które co miesiąc dostajesz za pracę.',
      'Деньги, которые каждый месяц приходят за работу.',
      'The money you get every month for your work.',
    ],
    [
      ['niska *pensja*', 'маленькая зарплата', 'a low salary'],
      ['połowa *pensji*', 'половина зарплаты', 'half your salary'],
      ['podnieść *pensję*', 'повысить зарплату', 'to raise a salary'],
      [
        'różnica między *pensją* a premią',
        'разница между зарплатой и премией',
        'the difference between a salary and a bonus',
      ],
    ],
    [
      [
        '*Pensja* w okresie próbnym jest trochę niższa.',
        'На испытательном сроке зарплата чуть ниже.',
        'The salary is a bit lower during the probation period.',
      ],
      [
        'W ogłoszeniu nie podali *pensji*, za to trzy razy napisali o miłej atmosferze.',
        'Зарплату в вакансии не указали, зато трижды упомянули приятную атмосферу.',
        'The advert gave no salary but mentioned the friendly atmosphere three times.',
      ],
      [
        'Podnieśli mi *pensję*, a przy okazji dorzucili obowiązki jeszcze dwóch osób.',
        'Мне повысили зарплату, а заодно подкинули обязанности ещё двух человек.',
        'They raised my salary and threw in two other people’s duties while they were at it.',
      ],
    ],
    [
      ['minimalna *pensja*', 'минимальная зарплата', 'the minimum wage'],
      ['*pensja* na rękę', 'зарплата на руки', 'take-home pay'],
    ],
    [
      'Pensja – это зарплата, а не пенсия. Пенсия по возрасту – emerytura.',
      'Pensja is a salary, not a pension. A retirement pension is emerytura.',
    ]
  ),
};
