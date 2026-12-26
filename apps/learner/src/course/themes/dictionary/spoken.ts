import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'daj spokój': page(
    [
      'Prosisz, żeby ktoś przestał się martwić, kłócić albo robić z czegoś problem.',
      'Так просят не переживать, не спорить и не делать из пустяка проблему.',
      'You say it to make somebody stop worrying, arguing or fussing over a small thing.',
    ],
    [
      ['*daj spokój*, nic się nie stało', 'да брось, ничего страшного', 'come on, no harm done'],
      ['*daj spokój* z tą dietą', 'хватит уже с этой диетой', 'enough about that diet'],
      ['*dajcie spokój*, ja zapłacę', 'да бросьте, я заплачу', 'don’t be silly, it’s on me'],
      ['*daj sobie spokój* z tym kursem', 'забей ты на этот курс', 'forget about that course'],
      [
        'jak było? – *Daj spokój*…',
        'как всё прошло? – Ой, лучше не спрашивай…',
        'how was it? – Oh, don’t ask…',
      ],
    ],
    [
      [
        '*Daj spokój*, przecież pada. Umyjesz okna w sobotę.',
        'Да брось, дождь же идёт. Помоешь окна в субботу.',
        'Leave it, it’s raining. You can clean the windows on Saturday.',
      ],
      [
        '*Daj spokój* z tymi przeprosinami, każdemu mogło się to zdarzyć.',
        'Да хватит извиняться, с каждым могло случиться.',
        'Stop apologising, it could have happened to anyone.',
      ],
      [
        'Osiemset złotych za naprawę odkurzacza? *Daj spokój*, za tyle sama przyjdę i zamiotę.',
        'Восемьсот злотых за ремонт пылесоса? Да брось, за такие деньги я сама приду и подмету.',
        'Eight hundred zlotys to repair a vacuum cleaner? Come off it, for that I’ll come and sweep myself.',
      ],
    ],
    [
      ['oj, *daj spokój*', 'ой, да брось', 'oh, come on'],
      ['*daj mu spokój*', 'оставь его в покое', 'leave him alone'],
    ],
    [
      'Так говорят тем, с кем на «ты». А daj mi spokój звучит резко: «отстань от меня».',
      'Only for people you call ty. And daj mi spokój is much sharper: “leave me alone”.',
    ]
  ),
  'no weź': page(
    [
      'Prosisz albo protestujesz: „no zgódź się”, „no nie żartuj”. Wszystko zależy od tonu.',
      'Уговаривают или возмущаются: «ну соглашайся», «ну хватит шутить». Всё решает интонация.',
      'You’re coaxing somebody or protesting: “go on, say yes” or “stop it”. The tone decides.',
    ],
    [
      ['*no weź*, zrób to dla mnie', 'ну пожалуйста, сделай это для меня', 'come on, do it for me'],
      ['*no weź*, nie żartuj', 'да ну, не шути так', 'oh come on, don’t joke'],
      ['*no weź* przestań', 'ну всё, перестань', 'oh, stop it'],
      ['*no weź* mu powiedz', 'ну скажи ты ему', 'go on, tell him'],
      [
        '*no weźcie*, czekamy tylko na was',
        'ну вы чего, мы ждём только вас',
        'come on, you two, we’re only waiting for you',
      ],
    ],
    [
      [
        '*No weź*, dzisiaj twoja kolej na zmywanie.',
        'Ну ты чего, сегодня твоя очередь мыть посуду.',
        'Oh come on, it’s your turn to wash up today.',
      ],
      [
        '*No weź*, Teodor, uśmiechnij się. To zdjęcie z urlopu, a nie do dowodu.',
        'Ну давай, Теодор, улыбнись. Это фото из отпуска, а не на паспорт.',
        'Aw, come on, Teodor, smile. It’s a holiday photo, not one for your ID card.',
      ],
      [
        '*No weź*, kup ten bilet, druga taka okazja szybko się nie trafi.',
        'Ну давай, купи этот билет, второй такой случай не скоро подвернётся.',
        'Go on, buy that ticket, you won’t get a chance like this again soon.',
      ],
    ],
    [
      ['oj, *no weź*', 'ой, ну ты чего', 'aw, come on'],
      ['*no weź*, proszę', 'ну давай, ну пожалуйста', 'oh go on, please'],
    ],
    [
      'Дословно «ну возьми», но брать ничего не надо. Это для близких: чужим и на работе слишком фамильярно.',
      'Literally “well, take”, though there’s nothing to take. It’s for friends: too familiar for strangers or the office.',
    ]
  ),
  'nie ma sprawy': page(
    [
      'Tak odpowiadasz na prośbę albo na „dziękuję”: to dla ciebie żaden kłopot.',
      'Так отвечают на просьбу или на «спасибо»: мне это нетрудно.',
      'You say it when somebody asks you a favour or thanks you: it’s no trouble at all.',
    ],
    [
      ['dzięki! – *Nie ma sprawy*', 'спасибо! – Не за что', 'thanks! – No worries'],
      [
        '*nie ma sprawy*, zaraz to zrobię',
        'без проблем, сейчас сделаю',
        'no problem, I’ll do it right away',
      ],
      [
        'jeśli nie możesz, *nie ma sprawy*',
        'если не можешь, ничего страшного',
        'if you can’t, that’s fine',
      ],
      ['*nie ma sprawy*, poczekam', 'не вопрос, я подожду', 'no worries, I’ll wait'],
    ],
    [
      [
        '*Nie ma sprawy*, możemy się spotkać godzinę później.',
        'Без проблем, можем встретиться на час позже.',
        'No problem, we can meet an hour later.',
      ],
      [
        'Dzejson powiedział „*nie ma sprawy*” i sam wniósł pralkę na czwarte piętro. Mieszkam na drugim.',
        'Джейсон сказал «не вопрос» и один затащил стиральную машину на пятый этаж. Живу я на третьем.',
        'Dzejson said “no worries” and carried the washing machine up to the fourth floor on his own. I live on the second.',
      ],
      [
        'Jeśli nie masz drobnych, *nie ma sprawy*, oddasz mi jutro.',
        'Если нет мелочи, не страшно, отдашь завтра.',
        'If you haven’t got any change, no worries, pay me back tomorrow.',
      ],
    ],
    [
      ['jasne, *nie ma sprawy*', 'конечно, не вопрос', 'sure, no problem'],
      ['dla mnie *nie ma sprawy*', 'по мне, так без проблем', 'it’s fine by me'],
    ],
    [
      'Дословно «нет дела», но смысл – «мне нетрудно». Коллеге так можно, а в письме или чиновнику лучше oczywiście.',
      'Literally “there’s no matter”. Fine with a colleague, but in a formal letter or at an office say oczywiście.',
    ]
  ),
  masakra: page(
    [
      'Tak mówisz, kiedy coś jest okropne, bardzo trudne albo fatalnie zrobione.',
      'Так говорят обо всём ужасном, трудном или нелепом: о пробках, об экзамене, о ремонте.',
      'Said about anything awful, very hard or badly done: traffic, an exam, a renovation.',
    ],
    [
      ['ale *masakra*!', 'вот это жесть!', 'what a nightmare!'],
      [
        'mam dość tej *masakry*',
        'хватит с меня этого кошмара',
        'I’ve had enough of this nightmare',
      ],
      [
        'fryzjer zrobił mi na głowie *masakrę*',
        'парикмахер устроил мне на голове кошмар',
        'the hairdresser made a complete mess of my hair',
      ],
      [
        'ten egzamin to była *masakra*',
        'этот экзамен был просто жесть',
        'that exam was a nightmare',
      ],
      [
        'po tej *masakrze* z remontem',
        'после этого кошмара с ремонтом',
        'after that nightmare with the renovation',
      ],
    ],
    [
      [
        'W piątek po czwartej korki to *masakra*, lepiej jedź pociągiem.',
        'В пятницу после четырёх пробки – просто жесть, лучше поезжай на поезде.',
        'On Fridays after four the traffic is a nightmare, better take the train.',
      ],
      [
        'Spałem trzy godziny, *masakra*. Mówcie dziś do mnie powoli.',
        'Я спал три часа, просто кошмар. Говорите со мной сегодня помедленнее.',
        'I slept three hours, it’s brutal. Talk to me slowly today.',
      ],
      [
        'Zrobiłam pranie z czerwoną koszulką. *Masakra*: wszyscy domownicy są teraz różowi.',
        'Я постирала бельё вместе с красной футболкой. Кошмар: теперь вся семья в розовом.',
        'I did the washing with a red T-shirt in it. Total disaster: the whole family is pink now.',
      ],
    ],
    [
      ['totalna *masakra*', 'полная жесть', 'a total nightmare'],
      ['jakaś *masakra*', 'жесть какая-то', 'this is insane'],
    ],
    [
      'В новостях и в учебнике истории masakra – настоящая резня. «Жесть» – это для друзей, не для сочинения.',
      'In the news or a history book it’s a real massacre. As “nightmare” it’s for friends, not for the exam essay.',
    ]
  ),
  ściema: page(
    [
      'Coś nieprawdziwego, co ktoś mówi albo pokazuje, żeby cię nabrać.',
      'Враньё или показуха, чтобы кого-то провести: липовая скидка, выдуманная болезнь.',
      'Something made up to fool you: a fake discount, an invented excuse.',
    ],
    [
      ['to jakaś *ściema*', 'это какой-то развод', 'this is some kind of scam'],
      ['nie wierzę w te *ściemy*', 'не верю я в эти сказки', 'I don’t buy this rubbish'],
      ['dość tej *ściemy*', 'хватит вешать лапшу на уши', 'enough of this rubbish'],
      ['wcisnął nam *ściemę*', 'он наплёл нам ерунды', 'he spun us a story'],
      [
        'promocja okazała się *ściemą*',
        'акция оказалась разводом',
        'the special offer turned out to be a scam',
      ],
    ],
    [
      [
        'Nie klikaj w tego SMS-a o dopłacie do paczki, to *ściema*.',
        'Не нажимай на ссылку в этой СМС про доплату за посылку, это развод.',
        'Don’t click on that text about an extra charge for your parcel, it’s a scam.',
      ],
      [
        'Ten krem na zmarszczki to *ściema*. Używam go od roku i wyglądam na rok więcej.',
        'Этот крем от морщин – сплошной развод. Мажусь им год и выгляжу на год старше.',
        'This wrinkle cream is a scam. I’ve used it for a year and I look a year older.',
      ],
      [
        'Od razu wiedziałam, że to *ściema*: mój brat nigdy sam nie proponuje, że pozmywa.',
        'Я сразу поняла, что это обман: мой брат никогда сам не предлагает помыть посуду.',
        'I knew at once something was fishy: my brother never offers to wash up.',
      ],
    ],
    [
      ['jedna wielka *ściema*', 'сплошное враньё', 'one big scam'],
      ['bez *ściemy*', 'без вранья, честно', 'no kidding, honestly'],
    ],
    [
      'Это сленг для друзей. В жалобе или заявлении в банк пишут oszustwo.',
      'It’s slang, for friends. In a complaint or a report to the bank write oszustwo.',
    ]
  ),
  'na luzie': page(
    [
      'Bez nerwów, bez pośpiechu i bez oficjalnych min. Można tak żyć, pracować i się ubierać.',
      'Без нервов, спешки и официоза. Так можно жить, работать и одеваться.',
      'Without nerves, hurry or formality. You can live, work and dress like that.',
    ],
    [
      ['człowiek *na luzie*', 'лёгкий в общении человек', 'a laid-back person'],
      ['podejdź do tego *na luzie*', 'отнесись к этому спокойно', 'take it easy'],
      ['ubierz się *na luzie*', 'оденься по-простому', 'dress casually'],
      ['pogadajmy *na luzie*', 'давай поболтаем без официоза', 'let’s have a relaxed chat'],
    ],
    [
      [
        'Spotkajmy się w sobotę *na luzie*, bez planu i bez prezentów.',
        'Давайте в субботу соберёмся просто так, без программы и без подарков.',
        'Let’s just get together on Saturday, no plans and no presents.',
      ],
      [
        'Teodor spędza niedziele *na luzie*: planuje tylko do południa.',
        'По воскресеньям Теодор расслабляется: планирует только до полудня.',
        'Teodor has relaxed Sundays: he only plans them until noon.',
      ],
      [
        'Rozmowa o pracę przebiegła *na luzie*, na koniec dostałam nawet krówkę.',
        'Собеседование прошло без напряга, под конец меня даже угостили конфетой.',
        'The job interview was really relaxed, they even gave me a piece of fudge at the end.',
      ],
    ],
    [
      ['całkiem *na luzie*', 'совершенно спокойно', 'completely relaxed'],
      ['wrzuć *na luz*', 'расслабься, не парься', 'chill out'],
    ],
    [
      'У машины luz – «нейтралка»: stać na luzie. Поэтому wrzuć na luz – это «расслабься», а не совет водителю.',
      'In a car luz is neutral: stać na luzie. That’s why wrzuć na luz tells you to chill out, even without a car.',
    ]
  ),
  obciach: page(
    [
      'Coś, za co jest ci głupio przed innymi, bo jest niemodne albo śmieszne.',
      'То, за что неловко перед людьми: немодная вещь, смешной поступок.',
      'Something that makes you look silly in front of others because it’s uncool or ridiculous.',
    ],
    [
      ['ale *obciach*!', 'вот стыдоба!', 'how embarrassing!'],
      ['narobił mi *obciachu*', 'он меня опозорил', 'he really showed me up'],
      [
        'to przestało być *obciachem*',
        'это больше не считается стыдным',
        'it’s not uncool any more',
      ],
      [
        'ranking największych *obciachów*',
        'рейтинг главных провалов',
        'a ranking of the most embarrassing moments',
      ],
    ],
    [
      [
        'Kupowanie używanych ubrań to żaden *obciach*, sama tak robię.',
        'Покупать одежду с рук совсем не стыдно, я сама так делаю.',
        'There’s nothing uncool about buying second-hand clothes, I do it myself.',
      ],
      [
        'Zaśpiewałem na karaoke przy szefowej i zapomniałem słów, ale *obciach*!',
        'Я пел в караоке при начальнице и забыл слова, вот стыдоба!',
        'I sang karaoke in front of my boss and forgot the words, how embarrassing!',
      ],
      [
        'Córka mówiła, że mój sweter to *obciach*, a teraz sama w nim chodzi.',
        'Дочка говорила, что мой свитер – отстой, а теперь сама в нём ходит.',
        'My daughter used to say my sweater was so uncool, and now she wears it herself.',
      ],
    ],
    [
      ['narobić komuś *obciachu*', 'опозорить кого-то', 'to embarrass somebody'],
      ['straszny *obciach*', 'ужасная стыдоба', 'so embarrassing'],
    ],
    [
      'Не грубое, но очень разговорное. В сочинении пишут wstyd. Прилагательное тоже есть: obciachowe buty.',
      'Not rude, but very colloquial. In an essay write wstyd. There’s an adjective too: obciachowe buty.',
    ]
  ),
  żenada: page(
    [
      'Coś tak słabego albo głupiego, że wstyd na to patrzeć.',
      'Когда что-то настолько убого или глупо, что стыдно смотреть.',
      'Something so poor or so silly that it’s embarrassing to watch.',
    ],
    [
      ['co za *żenada*!', 'какой кринж!', 'how pathetic!'],
      ['szczyt *żenady*', 'верх позора', 'the height of cringe'],
      [
        'znowu odstawili *żenadę*',
        'они опять устроили позорище',
        'they put on another pathetic show',
      ],
      [
        'skończcie już z tą *żenadą*',
        'прекратите уже это позорище',
        'enough of this embarrassment',
      ],
      ['zapomnijmy o tej *żenadzie*', 'забудем об этом позоре', 'let’s forget that fiasco'],
    ],
    [
      [
        'Taka odpowiedź od dużej firmy to *żenada*, napiszę do nich jeszcze raz.',
        'Такой ответ от крупной фирмы – просто позор, напишу им ещё раз.',
        'An answer like that from a big company is pathetic, I’ll write to them again.',
      ],
      [
        'Oglądałem ten teleturniej do końca, chociaż to *żenada*. W piątek finał.',
        'Я досмотрел эту викторину до конца, хотя это сплошной кринж. В пятницу финал.',
        'I watched that quiz show to the end, though it’s pure cringe. The final is on Friday.',
      ],
      [
        'Obsługa była miła, ale jedzenie to *żenada*: zupa z torebki za trzydzieści złotych.',
        'Обслуживание было приятное, но еда – позорище: суп из пакетика за тридцать злотых.',
        'The service was nice, but the food was a disgrace: packet soup for thirty zlotys.',
      ],
    ],
    [
      ['totalna *żenada*', 'полный кринж', 'total cringe'],
      ['poziom *żenady*', 'уровень кринжа', 'the level of cringe'],
    ],
    [
      'Obciach смущает, а żenada осуждает. Автору в глаза так о его работе не говорят: обидно.',
      'Obciach embarrasses, żenada condemns. Don’t say it about somebody’s work to their face: it hurts.',
    ]
  ),
  knajpa: page(
    [
      'Miejsce, gdzie można coś zjeść albo wypić ze znajomymi: bar, pub, a nawet dobra restauracja.',
      'Место, где едят и выпивают с друзьями: от скромного бара до хорошего ресторана.',
      'Any place where you eat or drink with friends, from a modest bar to a good restaurant.',
    ],
    [
      [
        'fajna *knajpa* z pierogami',
        'классное местечко с варениками',
        'a nice place that does pierogi',
      ],
      [
        'umówmy się w jakiejś *knajpie*',
        'давай встретимся в какой-нибудь кафешке',
        'let’s meet in some café or bar',
      ],
      ['znam tu jedną *knajpę*', 'я знаю тут одно местечко', 'I know a place here'],
      ['siedzieliśmy przed *knajpą*', 'мы сидели перед баром', 'we were sitting outside the pub'],
      ['chodzić po *knajpach*', 'ходить по барам', 'to go round the pubs'],
    ],
    [
      [
        'Znasz jakąś dobrą *knajpę* blisko dworca? Pociąg mam dopiero o ósmej.',
        'Знаешь какое-нибудь хорошее кафе недалеко от вокзала? Поезд у меня только в восемь.',
        'Do you know a good place to eat near the station? My train isn’t until eight.',
      ],
      [
        'Teodor wybiera *knajpę* przez tydzień, a na miejscu i tak zamawia schabowego.',
        'Теодор неделю выбирает ресторан, а на месте всё равно заказывает отбивную.',
        'Teodor spends a week choosing a restaurant, and then orders a pork cutlet anyway.',
      ],
      [
        'W naszej ulubionej *knajpie* nie ma karty. Jesz to, na co kucharz ma ochotę.',
        'В нашей любимой кафешке нет меню. Ешь то, что повару захотелось приготовить.',
        'Our favourite place has no menu. You eat whatever the cook feels like making.',
      ],
    ],
    [
      ['iść do *knajpy*', 'пойти в кафе или бар', 'to go out for a bite or a drink'],
      ['*knajpa* na rogu', 'кафешка на углу', 'the place on the corner'],
    ],
    [
      'Раньше так звали дешёвый кабак, сегодня – и приличный ресторан. В письме или на экзамене – lokal, restauracja.',
      'It used to mean a cheap dive, today it can be a decent restaurant too. In a letter or at the exam: lokal or restauracja.',
    ]
  ),
  stówa: page(
    [
      'Sto złotych: jeden banknot albo po prostu taka kwota.',
      'Сто злотых: одна бумажка или просто такая сумма.',
      'A hundred zlotys, as one note or just as a sum.',
    ],
    [
      ['masz *stówę*?', 'есть сотня?', 'have you got a hundred?'],
      ['dwie *stówy* za nocleg', 'две сотни за ночлег', 'two hundred for a night’s stay'],
      ['pięć *stów* miesięcznie', 'пять сотен в месяц', 'five hundred a month'],
      [
        'z jedną *stówą* w kieszeni',
        'с одной сотней в кармане',
        'with a single hundred in my pocket',
      ],
      ['*stówa* reszty', 'сотня сдачи', 'a hundred in change'],
    ],
    [
      [
        'Składamy się po *stówie* na prezent dla szefowej, dołączysz się?',
        'Мы скидываемся по сотне на подарок начальнице, ты с нами?',
        'We’re putting in a hundred each for the boss’s present, are you in?',
      ],
      [
        'Za tę kurtkę dałam *stówę* na wyprzedaży, normalnie kosztuje trzy razy tyle.',
        'За эту куртку я отдала сотню на распродаже, обычно она стоит в три раза дороже.',
        'I paid a hundred for this jacket in the sale, it normally costs three times as much.',
      ],
      [
        'Dzejson znalazł w starych dżinsach *stówę* i teraz przeszukuje całą szafę.',
        'Джейсон нашёл в старых джинсах сотню и теперь обыскивает весь шкаф.',
        'Dzejson found a hundred zlotys in his old jeans and is now searching the whole wardrobe.',
      ],
    ],
    [
      ['pożyczyć *stówę*', 'занять сотню', 'to borrow a hundred'],
      ['*stówa* na głowę', 'по сотне с человека', 'a hundred per head'],
    ],
    [
      'С друзьями и на рынке в самый раз, а в банке и в договоре – только sto złotych.',
      'Fine with friends and at a market. At the bank and in a contract it’s only sto złotych.',
    ]
  ),
  dycha: page(
    [
      'Dziesięć złotych. A dla biegaczy także dziesięć kilometrów.',
      'Десять злотых. А у бегунов ещё и десять километров.',
      'Ten zlotys. Among runners it’s also ten kilometres.',
    ],
    [
      ['*dycha* za godzinę', 'десятка в час', 'ten zlotys an hour'],
      ['dorzuć jeszcze *dychę*', 'добавь ещё десятку', 'chip in another tenner'],
      ['nie mam nawet *dychy*', 'у меня нет даже десятки', 'I haven’t even got a tenner'],
      ['pięć *dych*', 'полсотни, пятьдесят злотых', 'fifty zlotys'],
      ['jutro biegnę *dychę*', 'завтра бегу десятку', 'I’m running a 10K tomorrow'],
    ],
    [
      [
        'Masz *dychę*? Ten automat nie przyjmuje kart.',
        'Есть десятка? Этот автомат не принимает карты.',
        'Have you got a tenner? This machine doesn’t take cards.',
      ],
      [
        'Założyłem się o *dychę*, że nie zaśpię. W południe oddałem pieniądze.',
        'Я поспорил на десятку, что не просплю. В полдень отдал деньги.',
        'I bet a tenner that I wouldn’t oversleep. At noon I paid up.',
      ],
      [
        'Zapłaciłam dwie *dychy* za leżak i dokładnie wtedy zaczęło padać.',
        'Я заплатила двадцатку за шезлонг, и ровно в этот момент пошёл дождь.',
        'I paid twenty zlotys for a deckchair, and at that very moment it started to rain.',
      ],
    ],
    [
      ['mniej niż *dycha*', 'меньше десятки', 'less than a tenner'],
      ['pożyczyć *dychę*', 'занять десятку', 'to borrow a tenner'],
    ],
    [
      'Разговорное, но не грубое. В дательном и предложном ch меняется на sz: dysze.',
      'Colloquial but not rude. In the dative and the locative ch turns into sz: dysze.',
    ]
  ),
  piątka: page(
    [
      'Ocena bardzo dobra, moneta pięciozłotowa albo przywitanie dłonią o dłoń.',
      'Оценка «очень хорошо», монета в пять злотых или хлопок ладонью о ладонь.',
      'A very good mark at school, a five-zloty coin, or a slap of hands in greeting.',
    ],
    [
      ['*piątka* z plusem', 'пять с плюсом', 'five plus, nearly the best mark'],
      ['przybij *piątkę*!', 'дай пять!', 'high five!'],
      ['uczyć się na same *piątki*', 'учиться на одни пятёрки', 'to be a straight-A student'],
      [
        'pojadę *piątką* do centrum',
        'я поеду в центр на пятёрке',
        'I’ll take the number five to the centre',
      ],
      ['rozmienić na *piątki*', 'разменять по пять злотых', 'to change into five-zloty coins'],
    ],
    [
      [
        'Nie masz *piątki*? Toaleta na dworcu jest płatna, a mam tylko banknoty.',
        'Не найдётся пяти злотых? Туалет на вокзале платный, а у меня только купюры.',
        'Have you got a five? The station toilet isn’t free, and I’ve only got notes.',
      ],
      [
        'Dostałam *piątkę* za wypracowanie, które miało pięć zdań. Chyba po punkcie za każde.',
        'Я получила пятёрку за сочинение из пяти предложений. Видимо, по баллу за каждое.',
        'I got a five for an essay of five sentences. A point for each, I suppose.',
      ],
      [
        'Szef przybił mi *piątkę* na korytarzu. Tak wyglądał cały mój awans.',
        'Шеф дал мне пять в коридоре. Вот и всё моё повышение.',
        'My boss gave me a high five in the corridor. That was my whole promotion.',
      ],
    ],
    [
      ['*piątka* z historii', 'пятёрка по истории', 'a five in history'],
      ['przybić *piątkę*', 'дать пять', 'to high-five'],
    ],
    [
      'Высшая оценка в польской школе – szóstka, а не пятёрка. И оценка не «по чему», а z czego: piątka z historii.',
      'The top school mark in Poland is a six, not a five. And the subject comes after z: piątka z historii.',
    ]
  ),
  kumpela: page(
    [
      'Dobra koleżanka, z którą można iść do kina i pogadać o wszystkim.',
      'Подруга, с которой легко: и в кино сходить, и поболтать обо всём.',
      'A female friend you go to the cinema with and chat to about anything.',
    ],
    [
      ['moja *kumpela* z pracy', 'моя приятельница с работы', 'my mate from work'],
      ['byłam u *kumpeli*', 'я была у подруги', 'I was at a friend’s'],
      [
        'idę z *kumpelą* na koncert',
        'я иду с подругой на концерт',
        'I’m going to a concert with a friend',
      ],
      ['poznaj moją *kumpelę*', 'познакомься с моей подругой', 'meet my friend'],
      ['stare dobre *kumpele*', 'старые добрые подруги', 'good old friends'],
    ],
    [
      [
        'Zostanę na noc u *kumpeli*, bo ostatni tramwaj już pojechał.',
        'Я останусь ночевать у подруги, последний трамвай уже ушёл.',
        'I’ll stay the night at a friend’s, the last tram has gone.',
      ],
      [
        '*Kumpela* pożyczyła mi buty na wesele. Są o numer za małe, ale za to czerwone.',
        'Подруга одолжила мне туфли на свадьбу. Они на размер меньше, зато красные.',
        'A friend lent me shoes for the wedding. They’re a size too small, but at least they’re red.',
      ],
      [
        'Bociana i Szarlotka to takie *kumpele*, że kłócą się tylko o ostatni kawałek ciasta.',
        'Бочана и Шарлотка такие подруги, что ссорятся только из-за последнего куска пирога.',
        'Bociana and Szarlotka are such good friends that they only argue about the last piece of cake.',
      ],
    ],
    [
      ['dobra *kumpela*', 'хорошая подруга', 'a good mate'],
      ['*kumpela* ze studiów', 'подруга по университету', 'a friend from uni'],
    ],
    [
      'О мужчине – kumpel. И это только дружба: та, с кем встречаются, – moja dziewczyna.',
      'A man is kumpel. And it’s only friendship: the woman you’re going out with is moja dziewczyna.',
    ]
  ),
  fucha: page(
    [
      'Dodatkowa praca po godzinach, często krótka i bez umowy.',
      'Работа на стороне: после смены или в выходной, часто разовая и без договора.',
      'A bit of extra work on the side, after hours or at the weekend, often without a contract.',
    ],
    [
      ['złapać *fuchę*', 'найти подработку', 'to land a gig'],
      [
        'szukam jakiejś *fuchy*',
        'ищу какую-нибудь подработку',
        'I’m looking for some work on the side',
      ],
      ['niezła *fucha*!', 'неплохая работёнка!', 'nice work if you can get it!'],
      [
        'dorabia na *fuchach*',
        'он подрабатывает халтурками',
        'he makes extra money from side jobs',
      ],
    ],
    [
      [
        'W sobotę nie mogę, mam *fuchę* u znajomych: składam im meble.',
        'В субботу не могу, у меня подработка у знакомых: собираю им мебель.',
        'I can’t on Saturday, I’ve got a side job at some friends’: I’m putting their furniture together.',
      ],
      [
        'Testowanie materacy to *fucha* marzeń: śpisz, a przelew i tak przychodzi.',
        'Тестировать матрасы – подработка мечты: спишь, а деньги всё равно приходят.',
        'Testing mattresses is a dream gig: you sleep and the money still comes in.',
      ],
      [
        'Dzejson dostał *fuchę* na weselu: czesał pannę młodą, jej mamę i psa.',
        'Джейсону досталась подработка на свадьбе: он причёсывал невесту, её маму и собаку.',
        'Dzejson got a gig at a wedding: he did the hair of the bride, her mother and the dog.',
      ],
    ],
    [
      ['dodatkowa *fucha*', 'дополнительная подработка', 'an extra job on the side'],
      ['*fucha* na weekend', 'подработка на выходные', 'a weekend gig'],
    ],
    [
      'Звучит как «деньги в конверте», поэтому на собеседовании говорят dodatkowe zlecenie.',
      'It suggests cash in hand, so at a job interview say dodatkowe zlecenie.',
    ]
  ),
  gęba: page(
    [
      'Niegrzecznie o twarzy albo o ustach.',
      'Грубоватое слово для лица или рта.',
      'A rough word for a face or a mouth.',
    ],
    [
      ['*gęba* mu się nie zamyka', 'у него рот не закрывается', 'he never stops talking'],
      ['zamknij *gębę*!', 'закрой рот!', 'shut your gob!'],
      ['śmiać się całą *gębą*', 'смеяться во весь рот', 'to laugh your head off'],
      ['podejrzane *gęby*', 'подозрительные рожи', 'shady-looking characters'],
      ['nie mieć co do *gęby* włożyć', 'сидеть без куска хлеба', 'not to have a bite to eat'],
    ],
    [
      [
        'Od śniadania nie miałem nic w *gębie*, chodźmy wreszcie na obiad.',
        'У меня с завтрака во рту ни крошки не было, пошли уже обедать.',
        'I haven’t had a bite since breakfast, let’s finally go for lunch.',
      ],
      [
        'Zapytałam tylko o pogodę, a taksówkarzowi *gęba* się nie zamykała aż do lotniska.',
        'Я только спросила про погоду, а таксист не закрывал рта до самого аэропорта.',
        'I only asked about the weather, and the taxi driver didn’t stop talking until the airport.',
      ],
      [
        'Na zdjęciu w paszporcie mam taką *gębę*, że sama bym siebie nie wpuściła.',
        'В паспорте у меня такая рожа, что я бы сама себя не впустила.',
        'In my passport photo I’ve got such a mug that I wouldn’t let myself in.',
      ],
    ],
    [
      ['drzeć *gębę*', 'орать, драть глотку', 'to yell your head off'],
      ['niewyparzona *gęba*', 'язык без костей', 'a big mouth, a sharp tongue'],
    ],
    [
      'О себе это шутка, о другом – грубость. И это не «губа»: губа по-польски warga.',
      'About yourself it’s a joke, about somebody else it’s an insult. The polite words are twarz and usta.',
    ]
  ),
  bajer: page(
    [
      'Fajny dodatek, który robi wrażenie. Albo ładne słowa, które mają kogoś oczarować.',
      'Эффектная штучка в технике или одежде. А ещё красивые слова, чтобы кого-то охмурить.',
      'A flashy extra in a gadget or a car. Also smooth talk meant to charm somebody.',
    ],
    [
      ['niezły *bajer*!', 'классная штука!', 'that’s a cool thing!'],
      [
        'aparat z *bajerami*',
        'фотоаппарат с наворотами',
        'a camera with all the bells and whistles',
      ],
      [
        'nie potrzebuję tylu *bajerów*',
        'мне не нужно столько наворотов',
        'I don’t need so many frills',
      ],
      ['wciskać komuś *bajer*', 'вешать кому-то лапшу на уши', 'to feed somebody a line'],
      ['bez *bajeru*, to działa', 'без шуток, это работает', 'no kidding, it works'],
    ],
    [
      [
        'Kup zwykły telefon bez *bajerów*, babci wystarczy duży ekran i głośny dzwonek.',
        'Купи обычный телефон без наворотов, бабушке хватит большого экрана и громкого звонка.',
        'Buy a plain phone without frills, Gran only needs a big screen and a loud ring.',
      ],
      [
        'Nie daj się nabrać na ten *bajer*, on każdej mówi, że pierwszy raz się zakochał.',
        'Не ведись на этот трёп, он каждой говорит, что влюбился впервые.',
        'Don’t fall for that line, he tells every girl it’s his first time in love.',
      ],
      [
        'Teodor kupił budzik z *bajerami*: pokazuje wilgotność, kurs euro i czasem godzinę.',
        'Теодор купил навороченный будильник: показывает влажность, курс евро и иногда время.',
        'Teodor bought an alarm clock with all the extras: it shows the humidity, the euro rate and sometimes the time.',
      ],
    ],
    [
      ['pełen *bajerów*', 'с кучей наворотов', 'full of fancy extras'],
      ['tani *bajer*', 'дешёвый трюк', 'a cheap gimmick'],
    ],
    [
      'Глагол bajerować – уже только «охмурять, вешать лапшу». В резюме или письме лучше dodatkowe funkcje.',
      'The verb bajerować only means to chat somebody up or feed them a line. In a formal text write dodatkowe funkcje.',
    ]
  ),
  nudziarz: page(
    [
      'Ktoś, kto opowiada tak, że słuchacze patrzą na zegarek.',
      'Человек, от чьих рассказов слушатели поглядывают на часы.',
      'Somebody whose stories make people check the time.',
    ],
    [
      ['straszny *nudziarz*', 'ужасный зануда', 'a terrible bore'],
      ['nie bądź *nudziarzem*', 'не будь занудой', 'don’t be a bore'],
      ['utknąć obok *nudziarza*', 'застрять рядом с занудой', 'to get stuck next to a bore'],
      [
        'na zebraniu byli sami *nudziarze*',
        'на собрании были одни зануды',
        'there was nobody but bores at the meeting',
      ],
      ['klub *nudziarzy*', 'клуб зануд', 'a club of bores'],
    ],
    [
      [
        'Nie bądź *nudziarzem*, chodź z nami na rolki.',
        'Не будь занудой, пошли с нами на роликах кататься.',
        'Don’t be a bore, come rollerblading with us.',
      ],
      [
        'Myślałem, że nowy kolega to *nudziarz*, a on po prostu czekał, aż ktoś go o coś zapyta.',
        'Я думал, что новый коллега – зануда, а он просто ждал, пока его о чём-нибудь спросят.',
        'I thought the new colleague was a bore, but he was just waiting for somebody to ask him something.',
      ],
      [
        'Pan Rudek lubi *nudziarzy*: przy nikim nie śpi się tak dobrze.',
        'Рудек любит зануд: ни с кем так хорошо не спится.',
        'Rudek likes bores: nobody else sends you to sleep so well.',
      ],
    ],
    [
      ['okropny *nudziarz*', 'жуткий зануда', 'an awful bore'],
      ['wyjść na *nudziarza*', 'показаться занудой', 'to come across as a bore'],
    ],
    [
      'Русское «зануда» одно на всех, а по-польски о женщине говорят nudziara. В глаза это обидно.',
      'A man is nudziarz, a woman is nudziara. To somebody’s face it’s rude.',
    ]
  ),
  wpadka: page(
    [
      'Mały błąd, który niestety wszyscy zauważyli.',
      'Небольшая оплошность, которую, как назло, все заметили.',
      'A small mistake that, of course, everybody noticed.',
    ],
    [
      ['zaliczyć *wpadkę*', 'оплошать', 'to slip up'],
      ['żadnej *wpadki* nie było', 'ни одного прокола не было', 'there wasn’t a single slip-up'],
      ['po tej *wpadce*', 'после этого прокола', 'after that slip-up'],
      ['śmieszne *wpadki* aktorów', 'смешные ляпы актёров', 'actors’ funny bloopers'],
      ['obyło się bez *wpadek*', 'обошлось без накладок', 'it went off without a hitch'],
    ],
    [
      [
        'Przepraszamy za tę *wpadkę*, nowy bilet wyślemy jeszcze dzisiaj.',
        'Извините за эту накладку, новый билет мы вышлем ещё сегодня.',
        'Sorry about the slip-up, we’ll send you a new ticket today.',
      ],
      [
        'Koncert odbył się bez *wpadek*, działał nawet mikrofon.',
        'Концерт прошёл без накладок, работал даже микрофон.',
        'The concert went off without a hitch, even the microphone worked.',
      ],
      [
        'Największa *wpadka* Bociany? Ukłoniła się i zamiast za kulisy weszła do szafy.',
        'Самый большой прокол Бочаны? Она поклонилась и вместо кулис зашла в шкаф.',
        'Bociana’s biggest blunder? She took a bow and walked into the wardrobe instead of the wings.',
      ],
    ],
    [
      ['drobna *wpadka*', 'небольшой прокол', 'a minor slip-up'],
      ['*wpadka* na wizji', 'ляп в прямом эфире', 'an on-air blunder'],
    ],
    [
      'Ещё wpadka – незапланированная беременность, поэтому лучше уточнить, о каком проколе речь.',
      'It can also mean an unplanned pregnancy, so say what kind of slip-up you mean.',
    ]
  ),
  wyluzować: page(
    [
      'Przestać się denerwować i spojrzeć na sprawę spokojniej.',
      'Перестать нервничать и делать из всего трагедию.',
      'To stop stressing and take things less seriously.',
    ],
    [
      ['*wyluzuj*, będzie dobrze', 'расслабься, всё будет хорошо', 'chill, it’ll be fine'],
      [
        'musisz trochę *wyluzować*',
        'тебе надо немного расслабиться',
        'you need to lighten up a bit',
      ],
      ['*wyluzujcie*, zdążymy', 'не парьтесь, успеем', 'relax, you lot, we’ll make it'],
      [
        'po urlopie wreszcie *wyluzowała*',
        'после отпуска она наконец расслабилась',
        'after her holiday she finally loosened up',
      ],
      ['może w końcu *wyluzuje*', 'может, он наконец успокоится', 'maybe he’ll finally chill out'],
    ],
    [
      [
        '*Wyluzuj* trochę, nikt cię nie zwolni za jedną literówkę.',
        'Расслабься немного, никто тебя за одну опечатку не уволит.',
        'Lighten up a bit, nobody’s going to fire you over one typo.',
      ],
      [
        'Teodor próbował *wyluzować*: zdjął krawat i wpisał to do kalendarza.',
        'Теодор попробовал расслабиться: снял галстук и записал это в календарь.',
        'Teodor tried to chill out: he took off his tie and put it in his calendar.',
      ],
      [
        'Obiecałam sobie, że na urlopie *wyluzuję* i nie otworzę ani jednego maila.',
        'Я пообещала себе, что в отпуске расслаблюсь и не открою ни одного письма.',
        'I’ve promised myself to chill out on holiday and not open a single email.',
      ],
    ],
    [
      ['trochę *wyluzować*', 'немного расслабиться', 'to loosen up a bit'],
      ['*wyluzować* po pracy', 'расслабиться после работы', 'to unwind after work'],
    ],
    [
      'Начальнику или клиенту wyluzuj не говорят: звучит дерзко. Да и в споре это слово никого ещё не успокоило.',
      'Don’t say wyluzuj to a boss or a client, it sounds cheeky. And in an argument it has never calmed anybody down.',
    ]
  ),
  zwariować: page(
    [
      'Stracić rozum. Najczęściej to przesada: z miłości, z nudów, od hałasu.',
      'Потерять рассудок. Обычно это преувеличение: от любви, от скуки, от шума.',
      'To lose your mind. It’s mostly an exaggeration: from love, boredom or noise.',
    ],
    [
      ['on chyba *zwariował*', 'он, кажется, спятил', 'he must be out of his mind'],
      ['zaraz *zwariuję*', 'я сейчас с ума сойду', 'I’m about to go crazy'],
      ['*zwariowała* na punkcie jogi', 'она помешалась на йоге', 'she’s gone crazy about yoga'],
      ['nie dajmy się *zwariować*', 'давайте не терять голову', 'let’s not lose our heads'],
    ],
    [
      [
        'Jeśli jeszcze raz usłyszę tę reklamę, to *zwariuję*.',
        'Если я ещё раз услышу эту рекламу, я с ума сойду.',
        'If I hear that advert one more time, I’ll go mad.',
      ],
      [
        'Zaplanowali zebranie na poniedziałek, na siódmą rano. Chyba *zwariowali*!',
        'Они назначили собрание на семь утра в понедельник. С ума сошли, что ли!',
        'They’ve set the meeting for seven on Monday morning. They must be crazy!',
      ],
      [
        'Cały internet *zwariował* na punkcie jednego pieska na deskorolce.',
        'Весь интернет сходит с ума по одному пёсику на скейтборде.',
        'The whole internet has gone crazy about one little dog on a skateboard.',
      ],
    ],
    [
      ['*zwariować* z radości', 'обезуметь от радости', 'to go wild with joy'],
      ['*zwariować* na punkcie serialu', 'помешаться на сериале', 'to go crazy about a series'],
    ],
    [
      '«Помешаться на чём-то» – na punkcie и родительный: zwariować na punkcie gór. А незнакомому chyba pan zwariował – уже оскорбление.',
      'To go crazy about something takes na punkcie and the genitive: na punkcie gór. Said to a stranger, chyba pan zwariował is an insult.',
    ]
  ),
  kombinować: page(
    [
      'Szukać sprytnego sposobu, czasem nie całkiem uczciwego.',
      'Искать хитрый ход: иногда это смекалка, иногда попытка обойти правила.',
      'To look for a clever way: sometimes it’s being resourceful, sometimes bending the rules.',
    ],
    [
      ['nie *kombinuj*!', 'не мудри!', 'don’t try anything clever!'],
      [
        '*kombinuję*, jak to naprawić',
        'соображаю, как это починить',
        'I’m trying to work out how to fix it',
      ],
      ['znowu coś *kombinujesz*', 'опять ты что-то затеваешь', 'you’re up to something again'],
      ['trzeba *kombinować*', 'приходится выкручиваться', 'you have to be resourceful'],
      ['*kombinował* z podatkami', 'он химичил с налогами', 'he was fiddling his taxes'],
    ],
    [
      [
        'Długo *kombinowałam*, jak przesunąć urlop, i w końcu zamieniłam się z koleżanką.',
        'Я долго соображала, как передвинуть отпуск, и в итоге поменялась с коллегой.',
        'I spent ages working out how to move my holiday, and in the end I swapped with a colleague.',
      ],
      [
        'Dzieci są za cicho. Na pewno coś *kombinują*.',
        'Дети слишком притихли. Наверняка что-то затевают.',
        'The children are too quiet. They’re definitely up to something.',
      ],
      [
        'Nie *kombinuj*, kup normalny bilet. Kontroler zna wszystkie sztuczki.',
        'Не хитри, купи нормальный билет. Контролёр знает все уловки.',
        'Don’t try anything clever, buy a proper ticket. The inspector knows all the tricks.',
      ],
    ],
    [
      [
        '*kombinować* jak koń pod górę',
        'хитрить и изворачиваться',
        'to try every trick in the book',
      ],
      ['*kombinować* na boku', 'мутить за спиной у других', 'to be up to something on the quiet'],
    ],
    [
      'Русское «комбинировать» (сочетать) – это łączyć: łączyć kolory. Kombinować – смекалка или жульничество.',
      'Not “to combine”: that’s łączyć, as in łączyć kolory. Kombinować is resourcefulness or a bit of cheating.',
    ]
  ),
  załapać: page(
    [
      'Nagle zrozumieć, o co chodzi: żart, zasady gry, zadanie.',
      'Сообразить, в чём дело: понять шутку, правила игры, задание.',
      'To suddenly see what it’s about: a joke, the rules of a game, a task.',
    ],
    [
      ['nie *załapałam* żartu', 'я не поняла шутку', 'I didn’t get the joke'],
      ['szybko *załapiesz*', 'быстро разберёшься', 'you’ll soon get the hang of it'],
      ['wreszcie *załapał*', 'наконец до него дошло', 'he finally caught on'],
      ['*załapaliście* zasady?', 'поняли правила?', 'have you got the rules?'],
      ['*załapać* się na zniżkę', 'успеть получить скидку', 'to get in on a discount'],
    ],
    [
      [
        'Jeśli nie *załapiesz* od razu, zadzwoń, wytłumaczę ci jeszcze raz.',
        'Если сразу не поймёшь, позвони, объясню ещё раз.',
        'If you don’t get it straight away, call me and I’ll explain it again.',
      ],
      [
        'Tłumaczyłam tacie trzy razy, a *załapał*, kiedy wnuczka pokazała mu to na klockach.',
        'Я три раза объясняла папе, а дошло до него, когда внучка показала это на кубиках.',
        'I explained it to Dad three times, but he only got it when his granddaughter showed him with toy bricks.',
      ],
      [
        '*Załapaliśmy* się na ostatni stolik. Prosto pod głośnikiem.',
        'Мы успели занять последний столик. Прямо под колонкой.',
        'We managed to get the last table. Right under the speaker.',
      ],
    ],
    [
      ['*załapać* żart', 'понять шутку', 'to get a joke'],
      ['*załapać*, o co chodzi', 'сообразить, в чём дело', 'to see what it’s about'],
    ],
    [
      'Załapać się na coś – уже другое: успеть, урвать. В сочинении вместо załapać пишут zrozumieć.',
      'With się it means to be in time for something good: załapać się na zniżkę. In an essay write zrozumieć.',
    ]
  ),
  czaić: page(
    [
      'Młodzieżowe „rozumieć”: wiem, o co chodzi.',
      'Молодёжное «понимать», как «въезжать» или «рубить фишку».',
      'Slang for “to understand”: I see what you mean.',
    ],
    [
      ['*czaisz*?', 'врубаешься?', 'you get it?'],
      ['nie *czaję*', 'не врубаюсь', 'I don’t get it'],
      [
        'on w ogóle nie *czai* żartów',
        'он вообще не врубается в шутки',
        'he doesn’t get jokes at all',
      ],
      ['nikt nie *czaił* zasad', 'никто не врубался в правила', 'nobody got the rules'],
      ['zaczynam *czaić*', 'начинаю врубаться', 'I’m starting to get it'],
    ],
    [
      [
        'Nie *czaję* tej aplikacji. Pokaż mi, gdzie się kupuje bilet.',
        'Не врубаюсь я в это приложение. Покажи, где тут покупают билет.',
        'I don’t get this app. Show me where you buy a ticket.',
      ],
      [
        'Tata mówi, że *czaił* matematykę lepiej niż ja, ale świadectwa nie chce pokazać.',
        'Папа говорит, что сёк в математике лучше меня, но табель показывать не хочет.',
        'Dad says he was better at maths than me, but he won’t show me his school report.',
      ],
      [
        'Pan od fizyki zapytał, czy *czaimy*, i od razu został ulubionym nauczycielem.',
        'Учитель физики спросил, врубаемся ли мы, и сразу стал любимым учителем.',
        'The physics teacher asked if we dug it, and at once became everybody’s favourite.',
      ],
    ],
    [
      ['nic nie *czaić*', 'ни во что не врубаться', 'not to get a thing'],
      ['nie *czaić*, o co chodzi', 'не врубаться, в чём дело', 'not to get what’s going on'],
    ],
    [
      'Это сленг: учителю или начальнику так не отвечают. А czaić się – совсем другое: «подкарауливать, таиться».',
      'It’s slang: not for a teacher or a boss. With się it’s another verb: to lurk, to lie in wait.',
    ]
  ),
  nawalić: page(
    [
      'O maszynie: przestać działać. O człowieku: nie zrobić tego, co obiecał.',
      'О технике – сломаться, о человеке – подвести, не сделать обещанного.',
      'Of a machine: to stop working. Of a person: to fail to do what they promised.',
    ],
    [
      ['*nawalił* mi komputer', 'у меня накрылся компьютер', 'my computer has packed up'],
      ['wiem, *nawaliłam*', 'знаю, это мой косяк', 'I know, I messed up'],
      ['tylko nie *nawal*!', 'только не подведи!', 'just don’t let me down!'],
      ['znowu *nawala* ogrzewanie', 'опять барахлит отопление', 'the heating is playing up again'],
      ['*nawaliły* hamulce', 'отказали тормоза', 'the brakes failed'],
    ],
    [
      [
        'Przepraszam, *nawaliłem*. Raport wyślę dziś przed północą.',
        'Прости, я накосячил. Отчёт пришлю сегодня до полуночи.',
        'Sorry, I messed up. I’ll send the report before midnight tonight.',
      ],
      [
        'Drukarka *nawala* zawsze wtedy, kiedy trzeba wydrukować bilet.',
        'Принтер вечно барахлит именно тогда, когда надо распечатать билет.',
        'The printer always plays up just when you need to print a ticket.',
      ],
      [
        'Kierowca *nawalił*, więc Bociana jechała na premierę tramwajem. W koronie.',
        'Водитель подвёл, и Бочана ехала на премьеру на трамвае. В короне.',
        'The driver let her down, so Bociana went to the premiere by tram. In her crown.',
      ],
    ],
    [
      ['sprzęt *nawalił*', 'техника подвела', 'the equipment failed'],
      ['*nawalić* na całej linii', 'провалиться по всем статьям', 'to mess up completely'],
    ],
    [
      'С się смысл другой: nawalić się – «напиться». Начальнику говорят мягче: zawiodłem или zawiodłam.',
      'Careful with się: nawalić się means to get drunk. To a boss zawiodłem or zawiodłam sounds better.',
    ]
  ),
  'padać z nóg': page(
    [
      'Być tak zmęczonym, że trudno ustać. Zwykle po pracy albo po długiej drodze.',
      'Устать так, что еле стоишь. Обычно после работы или долгой дороги.',
      'To be so tired that you can hardly stand, usually after work or a long journey.',
    ],
    [
      ['*padam z nóg*', 'я с ног валюсь', 'I’m dead on my feet'],
      [
        'po nocnej zmianie *pada z nóg*',
        'после ночной смены он валится с ног',
        'after a night shift he’s dead on his feet',
      ],
      [
        'wieczorem *padaliśmy z nóg*',
        'вечером мы валились с ног',
        'by evening we were ready to drop',
      ],
      ['wszyscy już *padają z nóg*', 'все уже валятся с ног', 'everybody’s ready to drop'],
    ],
    [
      [
        'Idę spać, *padam z nóg*, a jutro wstaję o piątej.',
        'Иду спать, с ног валюсь, а завтра вставать в пять.',
        'I’m going to bed, I’m dead on my feet and I’m up at five tomorrow.',
      ],
      [
        'Goście *padali z nóg*, ale ciocia dopiero wtedy wyjęła album z wesela.',
        'Гости валились с ног, но именно тогда тётя достала свадебный альбом.',
        'The guests were ready to drop, and that was when my aunt got out the wedding album.',
      ],
      [
        'Po dyżurze pielęgniarki *padały z nóg*, a mimo to żartowały z pacjentami.',
        'После дежурства медсёстры валились с ног и всё равно шутили с пациентами.',
        'After their shift the nurses were dead on their feet, and still they joked with the patients.',
      ],
    ],
    [
      [
        '*padać z nóg* ze zmęczenia',
        'валиться с ног от усталости',
        'to be ready to drop with tiredness',
      ],
      [
        '*padać z nóg* po pracy',
        'валиться с ног после работы',
        'to be dead on your feet after work',
      ],
    ],
    [
      'Часто говорят просто padam: «я без сил». Никто при этом не падает: упасть на самом деле – przewrócić się.',
      'Often it’s just padam: “I’m shattered”. Nobody really falls over: for that Poles say przewrócić się.',
    ]
  ),
  'gadać bzdury': page(
    [
      'Mówić rzeczy głupie albo nieprawdziwe, często z wielką pewnością siebie.',
      'Говорить глупости или неправду, зачастую очень уверенно.',
      'To say silly or untrue things, often with great confidence.',
    ],
    [
      ['ona *gada bzdury*', 'она несёт чушь', 'she’s talking nonsense'],
      ['przestań *gadać bzdury*', 'хватит нести чушь', 'stop talking rubbish'],
      ['chyba *gadam bzdury*', 'кажется, я несу чушь', 'I think I’m talking rubbish'],
      [
        '*gadaliśmy bzdury* do rana',
        'мы до утра болтали всякую ерунду',
        'we talked nonsense until morning',
      ],
      ['nie *gadaj bzdur*', 'не говори ерунды', 'don’t talk nonsense'],
    ],
    [
      [
        'Przestań *gadać bzdury*, świetnie wypadłaś na tej rozmowie.',
        'Перестань нести чушь, собеседование прошло отлично.',
        'Stop talking nonsense, you did great in that interview.',
      ],
      [
        'Obudzona o trzeciej w nocy *gadam bzdury*: podobno sprzedałam siostrze balkon.',
        'Если разбудить меня в три часа ночи, я несу чушь: говорят, я продала сестре балкон.',
        'Wake me at three in the morning and I talk nonsense: apparently I sold my sister the balcony.',
      ],
      [
        'Im głośniej wujek *gada bzdury*, tym uprzejmiej wszyscy proszą go o sałatkę.',
        'Чем громче дядя несёт чушь, тем вежливее все просят его передать салат.',
        'The louder my uncle talks rubbish, the more politely everybody asks him to pass the salad.',
      ],
    ],
    [
      ['*gadać straszne bzdury*', 'нести страшную чушь', 'to talk utter nonsense'],
      ['*gadać bzdury* w internecie', 'нести чушь в интернете', 'to talk rubbish online'],
    ],
    [
      'После nie – родительный: nie gadaj bzdur. Незнакомому так не скажешь, вежливее to chyba pomyłka.',
      'After nie it’s the genitive: nie gadaj bzdur. It’s rude to a stranger, so say to chyba pomyłka instead.',
    ]
  ),
  wkręcić: page(
    [
      'Umieścić śrubę albo żarówkę, obracając ją. A wśród znajomych: nabrać kogoś dla żartu.',
      'Вставить, вращая: лампочку, шуруп. А среди друзей – разыграть кого-то ради смеха.',
      'To put in a screw or a bulb by turning it. Among friends: to fool somebody for a laugh.',
    ],
    [
      ['*wkręcić* żarówkę', 'вкрутить лампочку', 'to put in a light bulb'],
      ['*wkręcasz* mnie?', 'ты меня разыгрываешь?', 'are you having me on?'],
      ['ale mnie *wkręcili*!', 'ну и разыграли же меня!', 'they really had me going!'],
      ['*wkręć* tę śrubę mocniej', 'закрути этот винт покрепче', 'screw it in tighter'],
      ['*wkręcił* się w planszówki', 'он подсел на настолки', 'he’s got hooked on board games'],
    ],
    [
      [
        'Nie *wkręcaj* mnie, przecież w niedzielę urząd jest zamknięty.',
        'Не разыгрывай меня, в воскресенье же это учреждение закрыто.',
        'Stop having me on, the office is closed on Sundays.',
      ],
      [
        'Teodor *wkręcał* żarówkę dziesięć minut, bo najpierw przeczytał instrukcję.',
        'Теодор вкручивал лампочку десять минут, потому что сначала прочитал инструкцию.',
        'It took Teodor ten minutes to put in a light bulb, because he read the instructions first.',
      ],
      [
        '*Wkręciłam* się w bieganie i zanudzam tym wszystkich przy śniadaniu.',
        'Я подсела на бег и всем за завтраком прожужжала об этом уши.',
        'I’ve got hooked on running, and I bore everybody with it at breakfast.',
      ],
    ],
    [
      ['*wkręcić* śrubę', 'завинтить винт', 'to drive in a screw'],
      ['*wkręcać* znajomych', 'разыгрывать друзей', 'to pull your friends’ legs'],
    ],
    [
      'С się это «увлечься, подсесть»: wkręcić się w serial. А wkręcić kogoś do firmy – устроить по знакомству.',
      'With się it means to get hooked: wkręcić się w serial. And wkręcić kogoś do firmy is to get somebody in through your contacts.',
    ]
  ),
  ściemniać: page(
    [
      'Mówić nieprawdę, żeby się wytłumaczyć albo lepiej wypaść.',
      'Сочинять, чтобы оправдаться или выглядеть лучше, чем на самом деле.',
      'To make things up so as to get out of something or to look better.',
    ],
    [
      ['nie *ściemniaj*!', 'не заливай!', 'don’t give me that!'],
      ['*ściemniasz*!', 'да ладно, врёшь!', 'you’re making it up!'],
      ['*ściemniał*, że jest chory', 'он врал, что болеет', 'he made out he was ill'],
      ['kto tu *ściemnia*?', 'и кто тут врёт?', 'so who’s bluffing here?'],
      ['nie umiem *ściemniać*', 'я не умею врать', 'I’m no good at bluffing'],
    ],
    [
      [
        'Nie *ściemniaj*, widziałam twoje zdjęcia z tej imprezy.',
        'Не заливай, я видела твои фотографии с этой вечеринки.',
        'Don’t give me that, I’ve seen your photos from that party.',
      ],
      [
        'Na egzaminie *ściemniałem* tak pięknie, że komisja poprosiła o tytuł tej książki.',
        'На экзамене я сочинял так красиво, что комиссия попросила название этой книги.',
        'I bluffed so beautifully at the exam that they asked me for the title of the book.',
      ],
      [
        'Pan Rudek *ściemnia*, że nie lubi gości: dla każdego ma osobny kubek.',
        'Рудек только делает вид, что не любит гостей: для каждого у него своя кружка.',
        'Rudek is bluffing when he says he hates visitors: he keeps a separate mug for each of them.',
      ],
    ],
    [
      ['*ściemniać* rodzicom', 'заливать родителям', 'to tell your parents stories'],
      ['*ściemniać* w CV', 'привирать в резюме', 'to fudge your CV'],
    ],
    [
      'А ściemnia się – это «темнеет». Без się – «привирать», и говорят так только со своими.',
      'With się it’s getting dark: ściemnia się. Without it, somebody is bluffing, and you say so only to people you know well.',
    ]
  ),
  'dać znać': page(
    [
      'Powiedzieć albo napisać komuś krótko, co i jak.',
      'Коротко сообщить: позвонить, написать, передать.',
      'To tell somebody something briefly, by phone or message.',
    ],
    [
      ['*daj znać*, co i jak', 'сообщи, что и как', 'let me know how it goes'],
      ['jutro *dam ci znać*', 'завтра я тебе сообщу', 'I’ll let you know tomorrow'],
      [
        'nie *dał znać*, że się spóźni',
        'он не предупредил, что опоздает',
        'he didn’t let us know he’d be late',
      ],
      ['*dajcie znać*, czy będziecie', 'сообщите, придёте ли вы', 'let us know if you’re coming'],
      [
        'zawsze *daje znać* wcześniej',
        'он всегда предупреждает заранее',
        'he always lets us know in advance',
      ],
    ],
    [
      [
        'Proszę *dać znać* do środy, czy ten termin pani pasuje.',
        'Пожалуйста, сообщите до среды, подходит ли вам это время.',
        'Please let us know by Wednesday if this time suits you.',
      ],
      [
        'Miałam *dać znać*, że dojechałam, ale zasnęłam w kurtce.',
        'Я должна была сообщить, что доехала, но уснула прямо в куртке.',
        'I was supposed to let them know I’d got home, but I fell asleep in my jacket.',
      ],
      [
        'Profesor *dał znać*, że dojechał już na konferencję. Konferencja jest w maju.',
        'Профессор сообщил, что уже приехал на конференцию. Конференция в мае.',
        'The professor let us know he had arrived at the conference. The conference is in May.',
      ],
    ],
    [
      ['*dać znać* SMS-em', 'сообщить по СМС', 'to let somebody know by text'],
      ['w razie czego *daj znać*', 'если что, дай знать', 'let me know if anything comes up'],
    ],
    [
      'Кому – дательный: daj mi znać, daj znać szefowi. Годится и для друзей, и для работы, а в заявлении пишут poinformować.',
      'The person is in the dative: daj mi znać, daj znać szefowi. Fine at work too, but in a formal letter write poinformować.',
    ]
  ),
  'strzelić focha': page(
    [
      'Obrazić się o drobiazg i pokazać to wszystkim.',
      'Обидеться из-за пустяка и показать это всем вокруг.',
      'To take offence over a trifle and make sure everybody sees it.',
    ],
    [
      ['*strzelił focha* i wyszedł', 'он надулся и ушёл', 'he went off in a huff'],
      ['nie *strzelaj focha*', 'не дуйся', 'don’t get in a huff'],
      ['zaraz *strzeli focha*', 'сейчас надуется', 'he’s about to get in a huff'],
      ['*strzelić focha* na pół dnia', 'надуться на полдня', 'to sulk for half a day'],
    ],
    [
      [
        'Powiedz mi, o co chodzi, zamiast *strzelać focha*.',
        'Скажи, в чём дело, вместо того чтобы дуться.',
        'Tell me what’s wrong instead of sulking.',
      ],
      [
        'Bociana *strzeliła focha* na echo, bo śpiewało głośniej od niej.',
        'Бочана надулась на эхо, потому что оно пело громче неё.',
        'Bociana got in a huff with the echo because it sang louder than she did.',
      ],
      [
        'Synek *strzelił focha* i usiadł na środku sklepu. Miejsce wybrał dobrze: obok lodów.',
        'Сынок надулся и уселся посреди магазина. Место выбрал с умом: рядом с мороженым.',
        'My little boy got in a huff and sat down in the middle of the shop. He chose the spot well: next to the ice cream.',
      ],
    ],
    [
      ['*strzelić focha* z byle powodu', 'обидеться по пустяку', 'to get in a huff over nothing'],
      ['*strzelić focha* na brata', 'надуться на брата', 'to get in a huff with your brother'],
    ],
    [
      'Дословно «выстрелить обиду». Дуются na кого-то, в винительном: na brata. Это поддразнивание, поэтому о начальнике лучше obraził się.',
      'Literally “to shoot a sulk”. The person comes after na: na brata. It’s teasing, so of your boss say obraził się.',
    ]
  ),
  'na maksa': page(
    [
      'Do końca, ile się da: pokrętło, głośnik, ale też zmęczenie albo radość.',
      'До упора, насколько возможно: и о ручке громкости, и об усталости, и о радости.',
      'As far as it goes: a volume knob, but also tiredness or joy.',
    ],
    [
      ['podkręć *na maksa*', 'выкрути на полную', 'turn it right up'],
      ['jestem zmęczony *na maksa*', 'я устал до предела', 'I’m totally worn out'],
      [
        'wykorzystać urlop *na maksa*',
        'использовать отпуск по полной',
        'to make the most of your holiday',
      ],
      ['to było *na maksa* dziwne', 'это было максимально странно', 'that was totally weird'],
      ['bawiliśmy się *na maksa*', 'мы оторвались по полной', 'we had an absolute blast'],
    ],
    [
      [
        'Weź sweter, klimatyzacja chodzi tu *na maksa*.',
        'Возьми свитер, кондиционер тут работает на полную.',
        'Take a sweater, the air conditioning is on full blast here.',
      ],
      [
        'Stresowałem się *na maksa*, a urzędniczka zapytała tylko o kod pocztowy.',
        'Я нервничал по полной, а сотрудница спросила только почтовый индекс.',
        'I was totally stressed out, and the clerk only asked for my postcode.',
      ],
      [
        'Szarlotka wykorzystuje piekarnik *na maksa*: na dole chleb, na górze ciasto, a obok schnie ścierka.',
        'Шарлотка использует духовку по максимуму: внизу хлеб, наверху пирог, а рядом сохнет полотенце.',
        'Szarlotka uses her oven to the max: bread below, a cake on top and a tea towel drying beside it.',
      ],
    ],
    [
      ['naładowany *na maksa*', 'заряженный на полную', 'fully charged'],
      [
        'rozkręcić muzykę *na maksa*',
        'врубить музыку на полную',
        'to turn the music up full blast',
      ],
    ],
    [
      'Пишется maksa, через ks. В сочинении пишут maksymalnie или w pełni.',
      'It’s spelt maksa, with ks. In an essay write maksymalnie or w pełni.',
    ]
  ),
  'bez przesady': page(
    [
      'Mówisz tak, kiedy ktoś idzie za daleko: w pochwałach, w strachu albo w planach.',
      'Так останавливают того, кто хватил через край: в похвалах, страхах или планах.',
      'You say it when somebody goes too far: in praise, worry or plans.',
    ],
    [
      [
        '*bez przesady*, to tylko katar',
        'да ладно, это просто насморк',
        'come on, it’s only a cold',
      ],
      [
        'oszczędzam, ale *bez przesady*',
        'я экономлю, но без фанатизма',
        'I’m saving money, but within reason',
      ],
      ['geniusz? *Bez przesady*', 'гений? Ну, это слишком', 'a genius? Steady on'],
      ['*bez przesady* z tą solą', 'с солью не переборщи', 'go easy on the salt'],
      ['no już *bez przesady*!', 'ну это уже чересчур!', 'that’s going a bit far!'],
    ],
    [
      [
        'Ubierz się elegancko, ale *bez przesady*, to zwykła kolacja u rodziców.',
        'Оденься нарядно, но без фанатизма, это обычный ужин у родителей.',
        'Dress smartly, but within reason, it’s just an ordinary dinner at my parents’.',
      ],
      [
        'Tydzień bez telefonu? *Bez przesady*, zacznijmy od obiadu.',
        'Неделя без телефона? Без фанатизма, начнём с обеда.',
        'A week without my phone? Steady on, let’s start with lunch.',
      ],
      [
        'Teodor lubi listy, ale *bez przesady*. Ma to zapisane w punkcie czwartym.',
        'Теодор любит списки, но без фанатизма. Это записано у него в пункте четыре.',
        'Teodor likes lists, but within reason. He has that written down under point four.',
      ],
    ],
    [
      ['ale *bez przesady*', 'но в меру', 'but within reason'],
      ['no, *bez przesady*', 'ну, это уж слишком', 'oh, come on'],
    ],
    [
      'В ответ на чужую жалобу звучит обидно: будто её не принимают всерьёз.',
      'In answer to somebody’s complaint it hurts: as if you didn’t take it seriously.',
    ]
  ),
  'no właśnie': page(
    [
      'Zgadzasz się: ktoś powiedział dokładnie to, co myślisz. Albo przypominasz sobie coś ważnego.',
      'Соглашаются: «в самую точку». Или вдруг вспоминают о важном: «да, кстати».',
      'You agree because somebody has hit the nail on the head, or you suddenly remember something.',
    ],
    [
      ['drogo tu. – *No właśnie*', 'дорого тут. – Вот именно', 'it’s pricey here. – Exactly'],
      [
        '*no właśnie*, o to mi chodzi',
        'вот именно, я об этом и говорю',
        'exactly, that’s my point',
      ],
      [
        '*no właśnie*, a co z biletami?',
        'да, кстати, а что с билетами?',
        'oh yes, and what about the tickets?',
      ],
      ['*no właśnie* nie wiem', 'в том-то и дело, что не знаю', 'that’s just it, I don’t know'],
    ],
    [
      [
        '*No właśnie*, kto dziś odbiera dzieci z przedszkola, ty czy ja?',
        'Да, кстати, кто сегодня забирает детей из садика, ты или я?',
        'Oh yes, who’s picking up the kids from nursery today, you or me?',
      ],
      [
        'Mówisz, że schody są dla zdrowia? *No właśnie*, a ja jestem zdrowa, więc pojadę windą.',
        'Говоришь, лестница – это для здоровья? Вот именно, а я здорова, так что поеду на лифте.',
        'You say stairs are good for your health? Exactly, and I’m healthy, so I’ll take the lift.',
      ],
      [
        'Czemu nie odbieram? *No właśnie* nie mam zasięgu, stoję na stole, żeby z tobą rozmawiać.',
        'Почему не беру трубку? В том-то и дело, что связи нет, я стою на столе, чтобы с тобой говорить.',
        'Why don’t I pick up? That’s just it, there’s no signal, I’m standing on a table to talk to you.',
      ],
    ],
    [
      ['*no właśnie* dlatego', 'вот именно поэтому', 'that’s exactly why'],
      ['*no właśnie* nie', 'как раз нет', 'actually, no'],
    ],
    [
      'Польское no – не «но» и не отказ, а «ну да»: no, no по телефону значит «да-да, слушаю».',
      'Polish no isn’t “no”, it’s more like “yeah”: no, no on the phone means “yes, yes, I’m listening”.',
    ]
  ),
  dawaj: page(
    [
      'Zachęcasz kogoś albo go poganiasz. Kibice krzyczą tak przez cały mecz.',
      'Подбадривают и поторапливают. Болельщики кричат так весь матч.',
      'To cheer somebody on or hurry them up. Fans shout it all through a match.',
    ],
    [
      ['*dawaj*, dasz radę!', 'давай, у тебя получится!', 'come on, you can do it!'],
      ['*dawaj*, idziemy', 'давай, пошли', 'come on, let’s go'],
      ['*dawaj* do nas!', 'давай к нам!', 'come over to ours!'],
      [
        '*dawaj* ten plecak, pomogę ci',
        'давай сюда рюкзак, помогу',
        'give me that backpack, I’ll help you',
      ],
      ['*dawajcie*, zaczynamy!', 'давайте, начинаем!', 'come on, everyone, let’s start!'],
    ],
    [
      [
        '*Dawaj* do środka, bo zmarzniesz. Herbata już jest.',
        'Давай заходи, а то замёрзнешь. Чай уже готов.',
        'Come on in or you’ll freeze. The tea’s ready.',
      ],
      [
        'Cała ulica krzyczała „*dawaj*”, a Dzejson zaparkował dopiero za czwartym razem.',
        'Вся улица кричала «давай», а Джейсон припарковался только с четвёртого раза.',
        'The whole street was shouting “come on”, and Dzejson only managed to park at the fourth attempt.',
      ],
      [
        '*Dawaj*, zadzwoń do nich teraz, bo jutro znowu nie będziesz mieć odwagi.',
        'Давай, звони им сейчас, а то завтра опять не хватит смелости.',
        'Go on, call them now, or tomorrow you’ll lose your nerve again.',
      ],
    ],
    [
      ['no *dawaj*!', 'ну давай же!', 'go on, then!'],
      ['*dawaj* szybciej!', 'давай быстрее!', 'hurry up!'],
    ],
    [
      'Попрощаться этим словом нельзя: «ну давай, пока» – это na razie или trzymaj się. А «давай пойдём» – просто chodźmy.',
      'It isn’t how you end a phone call: that’s na razie or trzymaj się. And “let’s go” is simply chodźmy.',
    ]
  ),
  'trzymaj się': page(
    [
      'Ciepłe pożegnanie. A gdy komuś jest trudno: „bądź silny, myślę o tobie”.',
      'Тёплое «пока». А тому, кому сейчас трудно, – «держись, я с тобой».',
      'A warm goodbye. And to somebody going through a hard time: stay strong, I’m thinking of you.',
    ],
    [
      ['no to *trzymaj się*!', 'ну, пока!', 'right then, take care!'],
      ['*trzymajcie się*, kochani', 'пока, мои дорогие', 'bye, my dears'],
      [
        '*trzymaj się*, jutro będzie lepiej',
        'держись, завтра будет лучше',
        'hang in there, tomorrow will be better',
      ],
      ['*trzymaj się* poręczy', 'держись за поручень', 'hold on to the handrail'],
    ],
    [
      [
        '*Trzymaj się* i daj mi znać, jak poszła ta rozmowa o pracę.',
        'Ну, пока, и напиши мне, как прошло это собеседование.',
        'Take care, and let me know how that job interview went.',
      ],
      [
        'Mama żegna się dwadzieścia minut: „*trzymaj się*”, potem kanapki, potem znowu „trzymaj się”.',
        'Мама прощается двадцать минут: «ну, пока», потом бутерброды, потом снова «ну, пока».',
        'Mum takes twenty minutes to say goodbye: “take care”, then sandwiches, then “take care” again.',
      ],
      [
        '*Trzymaj się* z dala od tej drabiny, Teodor jeszcze nie sprawdził śrub.',
        'Держись подальше от этой стремянки, Теодор ещё не проверил болты.',
        'Stay away from that ladder, Teodor hasn’t checked the screws yet.',
      ],
    ],
    [
      ['*trzymaj się* ciepło', 'всего тебе доброго, береги себя', 'take care, all the best'],
      ['*trzymaj się* dzielnie', 'держись молодцом', 'keep your chin up'],
    ],
    [
      '«Держаться за поручень» – без za, с родительным: trzymać się poręczy. А начальнику на прощание – do widzenia.',
      '“To hold on to” takes the genitive with no preposition: trzymać się poręczy. To your boss say do widzenia.',
    ]
  ),
  'jak leci': page(
    [
      'Luźne „co u ciebie?” między znajomymi. Wystarczy odpowiedzieć „jakoś leci”.',
      'Дружеское «как ты?». Подробного рассказа не ждут, хватит jakoś leci – «потихоньку».',
      'A casual “how are you?” among friends. A short jakoś leci (“getting by”) will do.',
    ],
    [
      ['siema, *jak leci*?', 'здорово, как жизнь?', 'hiya, how’s it going?'],
      ['*jak leci* w nowej pracy?', 'как дела на новой работе?', 'how’s it going in the new job?'],
      ['a u was *jak leci*?', 'а у вас как дела?', 'and how are things with you two?'],
      ['pytam tylko, *jak leci*', 'я просто спрашиваю, как дела', 'I’m just asking how things are'],
    ],
    [
      [
        'Zadzwoniłam tylko spytać, *jak leci*, a gadałyśmy do północy.',
        'Я позвонила просто спросить, как жизнь, а проболтали мы до полуночи.',
        'I only rang to ask how it was going, and we chatted until midnight.',
      ],
      [
        'Zapytałem pana Rudka, *jak leci*. Odpowiedział, że z kranu i że już trzeci dzień.',
        'Я спросил Рудека, как оно бежит. Он ответил, что из крана и уже третий день.',
        'I asked Rudek how things were running. From the tap, he said, and for the third day now.',
      ],
      [
        'Hej, *jak leci* po urlopie? Dużo masz zaległych maili?',
        'Привет, как жизнь после отпуска? Много писем накопилось?',
        'Hey, how’s it going after your holiday? Have you got a lot of emails to catch up on?',
      ],
    ],
    [
      ['cześć, *jak leci*?', 'привет, как жизнь?', 'hi, how’s it going?'],
      ['brać wszystko *jak leci*', 'брать всё подряд', 'to take everything as it comes'],
    ],
    [
      'Только для своих, не для начальника. А в середине фразы это «всё подряд»: czytam wszystko jak leci.',
      'Only for people you know well. In mid-sentence it means “without choosing”: czytam wszystko jak leci.',
    ]
  ),
  'spokojna głowa': page(
    [
      'Obiecujesz, że o wszystkim pamiętasz i nie ma się czego bać.',
      'Обещание: я обо всём помню, переживать незачем.',
      'A promise: I’ve thought of everything, there’s nothing to worry about.',
    ],
    [
      ['*spokojna głowa*, zdążymy', 'не волнуйся, успеем', 'don’t worry, we’ll make it'],
      [
        '*spokojna głowa*, wszystko załatwione',
        'не переживай, всё улажено',
        'relax, it’s all sorted',
      ],
      ['o bilety *spokojna głowa*', 'за билеты не беспокойся', 'don’t worry about the tickets'],
      [
        '*spokojna głowa*, to się da naprawić',
        'спокойно, это можно починить',
        'don’t panic, it can be fixed',
      ],
    ],
    [
      [
        '*Spokojna głowa*, przelew poszedł dziś rano, jutro pieniądze będą na koncie.',
        'Не переживай, перевод ушёл сегодня утром, завтра деньги будут на счету.',
        'Don’t worry, the transfer went out this morning, the money will be there tomorrow.',
      ],
      [
        '„*Spokojna głowa*” – powiedział hydraulik, a potem bardzo długo patrzył na rurę.',
        '«Не переживайте», – сказал сантехник, а потом очень долго смотрел на трубу.',
        '“Don’t worry”, said the plumber, and then he looked at the pipe for a very long time.',
      ],
      [
        '*Spokojna głowa*, mamo, jem warzywa. Na mojej pizzy są trzy rodzaje.',
        'Не волнуйся, мама, я ем овощи. На моей пицце их три вида.',
        'Don’t worry, Mum, I do eat vegetables. There are three kinds on my pizza.',
      ],
    ],
    [
      ['o to *spokojna głowa*', 'об этом не беспокойся', 'leave that to me'],
      ['*spokojna głowa*, szefie', 'не волнуйтесь, шеф', 'don’t worry, boss'],
    ],
    [
      'Дословно «спокойная голова», но это не о характере: спокойный, сдержанный человек – opanowany.',
      'Literally “a calm head”, but it doesn’t describe anybody’s character: a calm person is opanowany.',
    ]
  ),
  'na bank': page(
    [
      'Luźne „na pewno”. Kto tak mówi, jest gotów się założyć.',
      'Разговорное «точно»: говорящий готов поспорить.',
      'A casual “definitely”: the speaker would bet on it.',
    ],
    [
      ['on *na bank* zapomni', 'он точно забудет', 'he’ll forget for sure'],
      ['będziesz? – *Na bank*!', 'придёшь? – Стопудово!', 'will you be there? – For sure!'],
      ['tego nie wiem *na bank*', 'этого я точно не знаю', 'I don’t know that for certain'],
      ['*na bank* zdasz', 'точно сдашь', 'you’re bound to pass'],
    ],
    [
      [
        'Weź kurtkę, wieczorem *na bank* będzie zimno.',
        'Возьми куртку, вечером точно будет холодно.',
        'Take a jacket, it’s bound to be cold in the evening.',
      ],
      [
        '*Na bank* zamknęłam drzwi, ale na wszelki wypadek wracam sprawdzić.',
        'Дверь я стопудово закрыла, но на всякий случай возвращаюсь проверить.',
        'I definitely locked the door, but I’m going back to check, just in case.',
      ],
      [
        'Dzejson mówi, że *na bank* zna skrót. Drugą godzinę jedziemy przez las.',
        'Джейсон говорит, что точно знает короткую дорогу. Мы второй час едем через лес.',
        'Dzejson says he knows a short cut for sure. This is our second hour of driving through the forest.',
      ],
    ],
    [
      ['to *na bank* prawda', 'это сто процентов правда', 'it’s definitely true'],
      ['*na bank* się uda', 'точно получится', 'it’s bound to work'],
    ],
    [
      'Банк с деньгами ни при чём: «в банк» – do banku. В сочинении пишут na pewno или z pewnością.',
      'Nothing to do with money: “to the bank” is do banku. In an essay write na pewno or z pewnością.',
    ]
  ),
  'co słychać': page(
    [
      'Pytanie na początek rozmowy. Pasuje do przyjaciół, kolegów z pracy i sąsiadów.',
      'Вопрос для начала разговора. Подходит и друзьям, и коллегам, и соседям.',
      'An opener for a chat. It works with friends, colleagues and neighbours alike.',
    ],
    [
      ['cześć, *co słychać*?', 'привет, что нового?', 'hi, what’s new?'],
      ['*co słychać* u Karoliny?', 'как дела у Каролины?', 'how is Karolina doing?'],
      ['*co słychać* w pracy?', 'что нового на работе?', 'how are things at work?'],
      ['*co u was słychać*?', 'как вы там поживаете?', 'how are you all doing?'],
    ],
    [
      [
        'Dawno się nie widzieliśmy, *co słychać*? Masz czas na kawę?',
        'Давно не виделись, как дела? Есть время на кофе?',
        'Long time no see, how are things? Have you got time for a coffee?',
      ],
      [
        'Nie pisz tylko „*co słychać*”, jeśli chcesz pożyczyć przyczepę. Pisz od razu.',
        'Не пиши просто «как дела», если хочешь одолжить прицеп. Пиши сразу.',
        'Don’t just write “how are things” if you want to borrow the trailer. Say so at once.',
      ],
      [
        'Dzejson zapytał klientkę, *co słychać*, i następny klient wszedł dopiero po dwóch godzinach.',
        'Джейсон спросил клиентку, как дела, и следующий клиент зашёл только через два часа.',
        'Dzejson asked his client how things were, and the next one didn’t get in for two hours.',
      ],
    ],
    [
      ['*co słychać* u ciebie?', 'как у тебя дела?', 'how are you doing?'],
      ['*co słychać* dobrego?', 'что хорошего?', 'any good news?'],
    ],
    [
      '«У кого» – u и родительный: co słychać u mamy. Отвечают коротко: w porządku или po staremu.',
      'The person comes after u, in the genitive: co słychać u mamy. A short answer will do: w porządku or po staremu.',
    ]
  ),
  'nie ma mowy': page(
    [
      'Mocne „nie”: sprawa jest zamknięta i nie warto prosić.',
      'Твёрдое «нет»: вопрос закрыт, уговаривать бесполезно.',
      'A firm no: the matter is closed and there’s no point in asking.',
    ],
    [
      ['*nie ma mowy*!', 'ни за что!', 'no way!'],
      ['o psie *nie ma mowy*', 'о собаке и речи быть не может', 'a dog is out of the question'],
      [
        '*nie ma mowy*, żebym tam wrócił',
        'я туда ни за что не вернусь',
        'there’s no way I’m going back there',
      ],
      [
        'o pomyłce *nie było mowy*',
        'об ошибке не могло быть и речи',
        'a mistake was out of the question',
      ],
    ],
    [
      [
        '*Nie ma mowy*, nie będziesz wracać w nocy pieszo. Zamawiam taksówkę.',
        'И речи быть не может, пешком ночью ты не пойдёшь. Я вызываю такси.',
        'No way, you’re not walking home at night. I’m calling a taxi.',
      ],
      [
        '*Nie ma mowy* o urlopie w grudniu, wtedy zamykamy rok.',
        'Об отпуске в декабре не может быть и речи, мы тогда закрываем год.',
        'A holiday in December is out of the question, that’s when we close the year.',
      ],
      [
        'Powiedziałam synowi, że o drugim deserze *nie ma mowy*. Zjadł więc mój.',
        'Я сказала сыну, что о втором десерте не может быть и речи. И он съел мой.',
        'I told my son a second dessert was out of the question. So he ate mine.',
      ],
    ],
    [
      ['absolutnie *nie ma mowy*', 'ни в коем случае', 'absolutely not'],
      [
        '*nie ma mowy* o zwrocie',
        'о возврате и речи быть не может',
        'a refund is out of the question',
      ],
    ],
    [
      'Дальше o и предложный (nie ma mowy o zwrocie) или żeby. Клиенту мягче: niestety to niemożliwe.',
      'Then comes o with the locative (nie ma mowy o zwrocie) or żeby. To a client say niestety to niemożliwe.',
    ]
  ),
  'no co ty': page(
    [
      'Zaprzeczasz albo się dziwisz: „skądże!”, „naprawdę?”.',
      'Отрицают или удивляются: «да нет же!» или «да ладно, правда?».',
      'You deny something or can’t believe it: “of course not!” or “really?”.',
    ],
    [
      ['*no co ty*, nie trzeba!', 'да ты что, не надо!', 'oh no, there’s no need!'],
      ['*no co ty*, serio?', 'да ну, серьёзно?', 'you’re kidding, seriously?'],
      ['drogo? *No co ty*!', 'дорого? Да ну, что ты!', 'expensive? Not at all!'],
      ['*no coś ty*, nie gniewam się', 'да что ты, я не сержусь', 'of course not, I’m not angry'],
      [
        '*no co wy*, jest jeszcze wcześnie',
        'да вы что, ещё рано',
        'oh come on, you two, it’s still early',
      ],
    ],
    [
      [
        '*No co ty*, nie musisz mi za to płacić, to drobiazg.',
        'Да ты что, не надо мне за это платить, это мелочь.',
        'Of course not, you don’t have to pay me for that, it’s nothing.',
      ],
      [
        'Wygraliście samochód? *No co ty*! A kto z was ma prawo jazdy?',
        'Вы выиграли машину? Да ты что! А права у кого из вас есть?',
        'You two won a car? You’re kidding! And which of you has a driving licence?',
      ],
      [
        'Że niby chrapię? *No co ty*, ja tylko głośno śnię.',
        'Это я-то храплю? Да ну, просто сны у меня громкие.',
        'Me, snoring? Of course not, I just dream loudly.',
      ],
    ],
    [
      ['*no co ty* gadasz?', 'да что ты такое говоришь?', 'what are you talking about?'],
      ['*no co ty* nie powiesz!', 'да что ты говоришь!', 'you don’t say!'],
    ],
    [
      'Одному другу – no co ty, нескольким – no co wy. С незнакомыми no co pan уже звучит резко.',
      'To one friend it’s no co ty, to several no co wy. With strangers no co pan already sounds sharp.',
    ]
  ),
  'i tyle': page(
    [
      'Kończysz temat: więcej nie będzie, nie ma czego dodawać.',
      'Ставят точку: больше добавить нечего.',
      'You close the subject: there’s nothing more to add.',
    ],
    [
      ['nie chcę *i tyle*', 'не хочу, и всё тут', 'I don’t want to, and that’s that'],
      ['zapomniałam *i tyle*', 'забыла, и всё', 'I forgot, that’s all'],
      ['podpis *i tyle*', 'подпись, и всё', 'a signature and that’s it'],
      ['było miło *i tyle*', 'было приятно, но не более того', 'it was nice, but that’s all'],
    ],
    [
      [
        'Wypełnia pani ten formularz, płaci w kasie *i tyle*.',
        'Вы заполняете этот бланк, платите в кассе – и всё.',
        'You fill in this form, pay at the cash desk, and that’s it.',
      ],
      [
        'Nic się nie stało, jestem zmęczony *i tyle*.',
        'Ничего не случилось, я просто устал, вот и всё.',
        'Nothing’s wrong, I’m just tired, that’s all.',
      ],
      [
        'Teodor opowiada o wakacjach krótko: wyjazd, plan, powrót *i tyle*.',
        'Теодор рассказывает об отпуске коротко: отъезд, план, возвращение – и всё.',
        'Teodor keeps his holiday stories short: departure, plan, return, and that’s it.',
      ],
    ],
    [
      ['ot, *i tyle*', 'вот и всё', 'and that’s all there is to it'],
      ['*i tyle* w temacie', 'и хватит об этом', 'end of story'],
    ],
    [
      'Звучит резковато: nie i tyle захлопывает разговор, как дверь. Доклад или рассказ вежливо заканчивают: to wszystko.',
      'It’s a bit blunt: nie i tyle shuts a conversation like a door. To end a talk politely say to wszystko.',
    ]
  ),
};
