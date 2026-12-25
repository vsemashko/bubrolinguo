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
};
