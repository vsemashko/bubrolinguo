import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  prawnik: page(
    [
      'Człowiek, który zna przepisy i pomaga innym w sprawach prawnych.',
      'Тот, кто разбирается в законах и помогает в юридических делах.',
      'Someone who knows the law and helps people with legal matters.',
    ],
    [
      ['znajomy *prawnik*', 'знакомый юрист', 'a lawyer you know'],
      ['zapytaj *prawnika*', 'спроси у юриста', 'ask a lawyer'],
      ['rozmowa z *prawnikiem*', 'разговор с юристом', 'a talk with a lawyer'],
      ['*prawnicy* obu stron', 'юристы обеих сторон', 'the lawyers on both sides'],
    ],
    [
      [
        'W sprawie spadku lepiej poradzić się *prawnika*.',
        'По поводу наследства лучше посоветоваться с юристом.',
        'In inheritance matters it’s best to consult a lawyer.',
      ],
      [
        'Teodor czyta regulamin tak dokładnie, jakby był *prawnikiem*.',
        'Теодор читает правила так внимательно, будто он юрист.',
        'Teodor reads the terms as closely as if he were a lawyer.',
      ],
      [
        '*Prawnik* odpowiedział krótko: „To zależy”, i wystawił długi rachunek.',
        'Юрист ответил коротко: «Зависит от обстоятельств», и выставил длинный счёт.',
        'The lawyer gave a short answer, “It depends”, and sent a long bill.',
      ],
    ],
    [
      ['porada *prawnika*', 'консультация юриста', 'legal advice from a lawyer'],
      ['pójść do *prawnika*', 'пойти к юристу', 'to see a lawyer'],
    ]
  ),
  kamera: page(
    [
      'Urządzenie, które nagrywa obraz albo pokazuje go na żywo.',
      'Устройство, которое снимает видео или передаёт картинку вживую.',
      'A device that records pictures or shows them live.',
    ],
    [
      ['włącz *kamerę*', 'включи камеру', 'turn your camera on'],
      ['stoję przed *kamerą*', 'я стою перед камерой', 'I’m in front of the camera'],
      ['nagranie z *kamery*', 'запись с камеры', 'camera footage'],
      ['*kamery* na parkingu', 'камеры на парковке', 'cameras in the car park'],
      ['jest tu pełno *kamer*', 'тут полно камер', 'there are cameras everywhere here'],
    ],
    [
      [
        'Przepraszam, nie działa mi *kamera*, będę tylko słuchać.',
        'Извините, у меня не работает камера, я буду только слушать.',
        'Sorry, my camera isn’t working, so I’ll just listen.',
      ],
      [
        'Ta *kamera* dobrze nagrywa nawet po ciemku.',
        'Эта камера хорошо снимает даже в темноте.',
        'This camera records well even in the dark.',
      ],
      [
        'Dzejson zobaczył *kamerę* i od razu poprawił włosy.',
        'Джейсон увидел камеру и сразу поправил волосы.',
        'Dzejson saw the camera and fixed his hair at once.',
      ],
    ],
    [
      ['ukryta *kamera*', 'скрытая камера', 'a hidden camera'],
      ['przed *kamerami*', 'перед камерами', 'in front of the cameras'],
    ],
    [
      'Kamera снимает видео, а фотоаппарат – aparat. Тюремная камера – cela.',
      'Kamera is for video; the camera you take photos with is aparat.',
    ]
  ),
  misja: page(
    [
      'Ważne zadanie, często daleko i z konkretnym celem.',
      'Важное задание с определённой целью, иногда очень далеко.',
      'An important task with a clear aim, sometimes far away.',
    ],
    [
      ['*misja* kosmiczna', 'космическая миссия', 'a space mission'],
      ['cel *misji*', 'цель миссии', 'the aim of the mission'],
      ['wyruszyć z *misją*', 'отправиться с миссией', 'to set off on a mission'],
      ['wykonać *misję*', 'выполнить задание', 'to complete a mission'],
      ['udane *misje*', 'успешные миссии', 'successful missions'],
    ],
    [
      [
        'W wiadomościach mówili o nowej *misji* na Księżyc.',
        'В новостях говорили о новой миссии на Луну.',
        'The news mentioned a new mission to the Moon.',
      ],
      [
        'Nasza firma ma piękną *misję*, tylko nikt nie umie jej powtórzyć.',
        'У нашей фирмы прекрасная миссия, только никто не может её повторить.',
        'Our company has a beautiful mission, only nobody can repeat it.',
      ],
      [
        '*Misja* wykonana: dzieci śpią, a ja mam całą kanapę dla siebie.',
        'Миссия выполнена: дети спят, и весь диван мой.',
        'Mission accomplished: the children are asleep and the sofa is all mine.',
      ],
    ],
    [
      ['z tajną *misją*', 'с секретным заданием', 'on a secret mission'],
      ['*misja* ratunkowa', 'спасательная операция', 'a rescue mission'],
    ]
  ),
  studia: page(
    [
      'Nauka na uniwersytecie albo politechnice. Słowo ma tylko liczbę mnogą.',
      'Учёба в университете или институте. В польском только множественное число.',
      'Studying at a university. In Polish the word exists only in the plural.',
    ],
    [
      ['iść na *studia*', 'поступить в вуз', 'to go to university'],
      ['po *studiach*', 'после вуза', 'after university'],
      ['kierunek *studiów*', 'специальность в вузе', 'a degree course'],
      ['przed *studiami*', 'до вуза', 'before university'],
    ],
    [
      [
        'Po maturze chcę iść na *studia* do Krakowa.',
        'После выпускных экзаменов я хочу поехать учиться в Краков.',
        'After my school-leaving exams I want to go to university in Kraków.',
      ],
      [
        'Na *studiach* spałam mało, a teraz odsypiam na zebraniach.',
        'В студенческие годы я спала мало, а теперь отсыпаюсь на совещаниях.',
        'At university I slept very little; now I catch up on sleep in meetings.',
      ],
      [
        'Praca nie ma nic wspólnego z moimi *studiami*, ale bardzo ją lubię.',
        'Работа никак не связана с моим образованием, но мне очень нравится.',
        'My job has nothing to do with my degree, but I love it.',
      ],
    ],
    [
      ['*studia* zaoczne', 'заочная учёба', 'part-time weekend studies'],
      ['rzucić *studia*', 'бросить учёбу в вузе', 'to drop out of university'],
    ],
    [
      'Studia – всегда во множественном: ciekawe studia. А studio – это телестудия или квартира-студия.',
      'Studia is always plural. Studio is a recording studio or a studio flat.',
    ]
  ),
  kot: page(
    [
      'Małe zwierzę domowe, które miauczy, mruczy i łapie myszy.',
      'Домашний зверь, который мяукает, мурлычет и ловит мышей.',
      'A small pet that miaows, purrs and catches mice.',
    ],
    [
      ['czarny *kot*', 'чёрный кот', 'a black cat'],
      ['miska *kota*', 'миска кота', 'the cat’s bowl'],
      ['daj jeść *kotu*', 'покорми кота', 'feed the cat'],
      ['mieszkam z dwoma *kotami*', 'я живу с двумя кошками', 'I live with two cats'],
      ['karma dla *kotów*', 'корм для кошек', 'cat food'],
    ],
    [
      [
        'Czy możesz nakarmić *kota*, kiedy wyjedziemy?',
        'Сможешь покормить кота, когда мы уедем?',
        'Could you feed the cat while we’re away?',
      ],
      [
        '*Koty* śpią na klawiaturze, bo tam jest ciepło, a człowiek wreszcie przestaje pracować.',
        'Кошки спят на клавиатуре: там тепло, и человек наконец перестаёт работать.',
        'Cats sleep on keyboards: it’s warm there, and the human finally stops working.',
      ],
      [
        'Sąsiadka rozmawia ze swoim *kotem* po francusku.',
        'Соседка разговаривает со своим котом по-французски.',
        'My neighbour talks to her cat in French.',
      ],
    ],
    [
      ['*kot* w worku', 'кот в мешке', 'a pig in a poke'],
      ['żyć jak pies z *kotem*', 'жить как кошка с собакой', 'to fight like cat and dog'],
    ],
    [
      'Поляки говорят «как пёс с котом»: żyją jak pies z kotem. А kot в общем смысле – и кот, и кошка.',
      'Poles fight “like dog and cat”: żyć jak pies z kotem.',
    ]
  ),
  policjant: page(
    [
      'Człowiek w mundurze, który pilnuje porządku i przepisów.',
      'Человек в форме, который следит за порядком и соблюдением закона.',
      'A person in uniform who keeps order and enforces the law.',
    ],
    [
      ['miły *policjant*', 'вежливый полицейский', 'a polite police officer'],
      ['zapytać *policjanta*', 'спросить у полицейского', 'to ask a police officer'],
      ['rozmawiać z *policjantem*', 'говорить с полицейским', 'to speak to a police officer'],
      ['dwóch *policjantów*', 'двое полицейских', 'two police officers'],
      ['*policjanci* z drogówki', 'сотрудники дорожной полиции', 'traffic police'],
    ],
    [
      [
        '*Policjant* sprawdził dokumenty i życzył nam szerokiej drogi.',
        'Полицейский проверил документы и пожелал нам счастливого пути.',
        'The officer checked our papers and wished us a safe journey.',
      ],
      [
        'W tym serialu *policjant* rozwiązuje każdą sprawę w godzinę.',
        'В этом сериале полицейский раскрывает любое дело за час.',
        'In this series the police officer solves every case within an hour.',
      ],
      [
        'Jeśli się zgubisz, podejdź do *policjanta*.',
        'Если потеряешься, подойди к полицейскому.',
        'If you get lost, go up to a police officer.',
      ],
    ],
    [
      ['*policjant* na służbie', 'полицейский при исполнении', 'an officer on duty'],
      ['zostać *policjantem*', 'стать полицейским', 'to become a police officer'],
    ]
  ),
  nieco: page(
    [
      'To samo co „trochę”, tylko bardziej elegancko.',
      'То же, что «немного», только звучит чуть более книжно.',
      'The same as “a little”, only slightly more formal.',
    ],
    [
      ['*nieco* lepiej', 'несколько лучше', 'somewhat better'],
      ['*nieco* za drogo', 'дороговато', 'a bit too expensive'],
      ['*nieco* później', 'чуть позже', 'a little later'],
      ['*nieco* inny', 'несколько иной', 'slightly different'],
      ['*nieco* ponad godzinę', 'чуть больше часа', 'a little over an hour'],
    ],
    [
      [
        'Pociąg przyjedzie *nieco* później, niż podaje rozkład.',
        'Поезд придёт немного позже, чем указано в расписании.',
        'The train will arrive a little later than the timetable says.',
      ],
      [
        'Przepis jest prosty, choć *nieco* czasochłonny.',
        'Рецепт простой, хотя и несколько трудоёмкий.',
        'The recipe is simple, though somewhat time-consuming.',
      ],
      [
        'Pan Rudek był *nieco* zdziwiony, że chór ćwiczy także w sobotę.',
        'Рудек был слегка удивлён, что хор репетирует и по субботам.',
        'Rudek was mildly surprised that the choir practises on Saturdays too.',
      ],
    ],
    [
      ['co *nieco*', 'кое-что, немножко', 'a little something'],
      ['*nieco* więcej', 'чуть больше', 'slightly more'],
    ]
  ),
  ktokolwiek: page(
    [
      'Obojętnie kto, każda osoba. Odmienia się jak „kto”.',
      'Всё равно кто, любой человек. Склоняется так же, как «кто».',
      'No matter who, any person at all. It changes like kto.',
    ],
    [
      ['*ktokolwiek* to jest', 'кто бы это ни был', 'whoever it is'],
      ['zapytaj *kogokolwiek*', 'спроси кого угодно', 'ask anyone'],
      [
        'zanim *komukolwiek* powiesz',
        'прежде чем кому-нибудь рассказать',
        'before you tell anyone',
      ],
      ['z *kimkolwiek* rozmawiam', 'с кем бы я ни говорил', 'whoever I talk to'],
    ],
    [
      [
        'Czy *ktokolwiek* widział moje klucze?',
        'Кто-нибудь вообще видел мои ключи?',
        'Has anybody at all seen my keys?',
      ],
      [
        '*Ktokolwiek* zajrzy do Szarlotki, wyjdzie z kawałkiem ciasta.',
        'Кто бы ни заглянул к Шарлотке, уйдёт с куском пирога.',
        'Whoever drops in on Szarlotka leaves with a piece of cake.',
      ],
      [
        'Możesz przyjść z *kimkolwiek*, byle nie z perkusją.',
        'Можешь прийти с кем угодно, только не с барабанами.',
        'Bring anyone you like, just not a drum kit.',
      ],
    ],
    [
      ['jak *ktokolwiek* inny', 'как любой другой', 'like anyone else'],
      ['bardziej niż *ktokolwiek*', 'больше, чем кто-либо', 'more than anyone'],
    ]
  ),
  poprzez: page(
    [
      'Mówi, jakim sposobem coś się dzieje. Brzmi bardziej oficjalnie niż „przez”.',
      'Показывает, каким способом что-то происходит. Звучит официальнее, чем przez.',
      'It says by what means something happens. It sounds more formal than przez.',
    ],
    [
      ['kontakt *poprzez* stronę', 'связь через сайт', 'contact via the website'],
      ['uczyć się *poprzez* praktykę', 'учиться на практике', 'to learn by doing'],
      ['płatność *poprzez* aplikację', 'оплата через приложение', 'payment through an app'],
      [
        'wyrażać siebie *poprzez* taniec',
        'выражать себя в танце',
        'to express yourself through dance',
      ],
    ],
    [
      [
        'Zgłoszenia można wysyłać *poprzez* internet do końca miesiąca.',
        'Заявки можно отправлять через интернет до конца месяца.',
        'Applications can be sent online until the end of the month.',
      ],
      [
        'Teodor okazuje uczucia *poprzez* naprawianie cudzych rowerów.',
        'Теодор выражает чувства тем, что чинит другим велосипеды.',
        'Teodor shows affection by fixing other people’s bikes.',
      ],
      [
        'Firma dziękuje pracownikom *poprzez* e-mail z uśmiechniętą buźką.',
        'Фирма благодарит сотрудников письмом с улыбающимся смайликом.',
        'The company thanks its staff by means of an email with a smiley.',
      ],
    ],
    [
      ['*poprzez* media', 'через СМИ', 'through the media'],
      ['*poprzez* rozmowę', 'с помощью разговора', 'by talking it over'],
    ]
  ),
  lewy: page(
    [
      'Po tej stronie, gdzie u człowieka jest serce. Przeciwieństwo słowa „prawy”.',
      'С той стороны, где у человека сердце. Противоположность слова prawy.',
      'On the side where your heart is. The opposite of prawy, right.',
    ],
    [
      ['*lewa* ręka', 'левая рука', 'your left hand'],
      ['po *lewej* stronie', 'с левой стороны', 'on the left-hand side'],
      ['skręć w *lewą* stronę', 'поверни налево', 'turn to the left'],
      ['na *lewym* pasie', 'на левой полосе', 'in the left lane'],
      ['*lewe* oko', 'левый глаз', 'the left eye'],
    ],
    [
      [
        'Apteka jest po *lewej* stronie, zaraz za piekarnią.',
        'Аптека слева, сразу за пекарней.',
        'The chemist’s is on the left, just past the bakery.',
      ],
      [
        'Założyłaś sweter na *lewą* stronę, metka wystaje ci pod brodą.',
        'У тебя свитер наизнанку, ярлычок торчит под подбородком.',
        'You’ve got your jumper on inside out, the label is sticking out under your chin.',
      ],
      [
        'Dzejson tańczy tak, jakby miał dwie *lewe* nogi.',
        'Джейсон танцует так, будто у него две левые ноги.',
        'Dzejson dances as if he had two left feet.',
      ],
    ],
    [
      ['mieć dwie *lewe* ręce', 'быть безруким, всё валится из рук', 'to be all thumbs'],
      ['wstać *lewą* nogą', 'встать не с той ноги', 'to get out of bed on the wrong side'],
      ['po *lewej* ręce', 'по левую руку', 'on your left'],
    ],
    [
      'Na lewą stronę про одежду значит «наизнанку»: włożyć bluzkę na lewą stronę.',
      'Na lewą stronę about clothes means “inside out”.',
    ]
  ),
  wola: page(
    [
      'To, czego ktoś chce, i siła, żeby przy tym wytrwać.',
      'То, чего человек хочет, и сила этого добиваться.',
      'What somebody wants, and the strength to stick to it.',
    ],
    [
      ['silna *wola*', 'сила воли', 'willpower'],
      ['brak silnej *woli*', 'отсутствие силы воли', 'a lack of willpower'],
      ['mimo dobrej *woli*', 'несмотря на добрую волю', 'despite good will'],
      ['mieć silną *wolę*', 'иметь сильную волю', 'to be strong-willed'],
      ['zgodnie z *wolą* rodziców', 'по воле родителей', 'in line with the parents’ wishes'],
    ],
    [
      [
        'Poszłam tam z własnej, nieprzymuszonej *woli*, więc do nikogo nie mam pretensji.',
        'Я пошла туда по доброй воле, так что ни к кому претензий нет.',
        'I went there of my own free will, so I blame nobody.',
      ],
      [
        'Do biegania rano potrzeba silnej *woli* albo bardzo głośnego psa.',
        'Чтобы бегать по утрам, нужна сила воли или очень громкая собака.',
        'Running in the morning takes willpower or a very loud dog.',
      ],
      [
        'Przy dobrej *woli* obu stron dogadamy się do piątku.',
        'При доброй воле обеих сторон мы договоримся до пятницы.',
        'With good will on both sides we’ll reach an agreement by Friday.',
      ],
    ],
    [
      ['dobra *wola*', 'добрая воля', 'good will'],
      ['z własnej *woli*', 'по собственной воле', 'of your own accord'],
      ['ostatnia *wola*', 'последняя воля', 'a last will'],
    ],
    [
      '«Сила воли» – чаще всего silna wola, буквально «сильная воля»: nie mam silnej woli. Но и siła woli тоже говорят.',
      'Willpower is usually silna wola, literally “a strong will”: nie mam silnej woli.',
    ]
  ),
  stopa: page(
    [
      'Dolna część nogi, ta, na której się stoi.',
      'Нижняя часть ноги, та, на которой стоят.',
      'The bottom part of your leg, the bit you stand on.',
    ],
    [
      ['prawa *stopa*', 'правая ступня', 'the right foot'],
      ['ból *stopy*', 'боль в стопе', 'pain in the foot'],
      ['od *stóp* do głów', 'с ног до головы', 'from head to toe'],
      [
        'czuć piasek pod *stopami*',
        'чувствовать песок под ногами',
        'to feel the sand under your feet',
      ],
      ['krem do *stóp*', 'крем для ног', 'foot cream'],
    ],
    [
      [
        'Zimą mam zawsze lodowate *stopy*, nawet w dwóch parach skarpet.',
        'Зимой у меня вечно ледяные ноги, даже в двух парах носков.',
        'In winter my feet are always freezing, even in two pairs of socks.',
      ],
      [
        'Szewc zmierzył mi obie *stopy* i powiedział, że każda jest inna.',
        'Сапожник измерил мне обе ступни и сказал, что они разные.',
        'The shoemaker measured both my feet and said each one was different.',
      ],
      [
        '*Stopa* procentowa znowu spadła, więc rata kredytu trochę zmalała.',
        'Процентная ставка опять снизилась, и платёж по кредиту чуть уменьшился.',
        'The interest rate has fallen again, so the loan payment has gone down a little.',
      ],
    ],
    [
      ['u *stóp* góry', 'у подножия горы', 'at the foot of the mountain'],
      ['*stopa* procentowa', 'процентная ставка', 'interest rate'],
      ['na przyjacielskiej *stopie*', 'в дружеских отношениях', 'on friendly terms'],
    ]
  ),
  piwo: page(
    [
      'Napój z chmielu i słodu, zwykle z pianą.',
      'Напиток из хмеля и солода, обычно с пеной.',
      'A drink made from hops and malt, usually with a froth on top.',
    ],
    [
      ['jasne *piwo*', 'светлое пиво', 'lager'],
      ['butelka *piwa*', 'бутылка пива', 'a bottle of beer'],
      ['pójść na *piwo*', 'пойти выпить пива', 'to go for a beer'],
      ['kurczak w *piwie*', 'курица в пиве', 'chicken cooked in beer'],
      ['duży wybór *piw*', 'большой выбор пива', 'a wide choice of beers'],
    ],
    [
      [
        'Czy macie *piwo* bezalkoholowe? Dzisiaj prowadzę.',
        'У вас есть безалкогольное пиво? Я сегодня за рулём.',
        'Do you have alcohol-free beer? I’m driving today.',
      ],
      [
        'Umówili się na jedno *piwo* i cały wieczór rozmawiali o kredytach.',
        'Они договорились выпить по пиву и весь вечер проговорили о кредитах.',
        'They met for one beer and spent the whole evening talking about loans.',
      ],
      [
        'Do tego ciasta dodaje się pół szklanki *piwa*.',
        'В это тесто добавляют полстакана пива.',
        'You add half a glass of beer to this dough.',
      ],
    ],
    [
      ['*piwo* z sokiem', 'пиво с сиропом', 'beer with fruit syrup'],
      ['małe *piwo*', 'маленькое пиво; пустяки', 'a small beer; a trifle'],
      [
        'nawarzyć sobie *piwa*',
        'заварить кашу, создать себе проблемы',
        'to get yourself into a mess',
      ],
    ]
  ),
  partner: page(
    [
      'Ktoś, z kim coś robisz razem albo z kim żyjesz w parze.',
      'Тот, с кем вместе что-то делают или живут парой.',
      'Somebody you do something with, or share your life with.',
    ],
    [
      ['stały *partner*', 'постоянный партнёр', 'a regular partner'],
      ['przyjść z *partnerem*', 'прийти со спутником', 'to bring your partner'],
      [
        'szukam *partnera* do tenisa',
        'ищу партнёра по теннису',
        'I’m looking for a tennis partner',
      ],
      ['nasi *partnerzy* biznesowi', 'наши деловые партнёры', 'our business partners'],
      ['rozmowy z *partnerami*', 'переговоры с партнёрами', 'talks with partners'],
    ],
    [
      [
        'Na zaproszeniu napisali, że można przyjść z *partnerem*.',
        'В приглашении написано, что можно прийти с парой.',
        'The invitation says you can bring a partner.',
      ],
      [
        'Mój *partner* gotuje, a ja odważnie próbuję.',
        'Мой партнёр готовит, а я отважно пробую.',
        'My partner does the cooking and I bravely do the tasting.',
      ],
      [
        'Firma szuka *partnera* w Niemczech, najlepiej z własnym magazynem.',
        'Фирма ищет партнёра в Германии, желательно со своим складом.',
        'The company is looking for a partner in Germany, ideally with its own warehouse.',
      ],
    ],
    [
      ['*partner* handlowy', 'торговый партнёр', 'a trading partner'],
      ['*partner* życiowy', 'спутник жизни', 'a life partner'],
    ]
  ),
  wiadomo: page(
    [
      'Mówimy tak o tym, o czym wszyscy dobrze wiedzą.',
      'Так говорят о том, что и так все знают.',
      'You say it about something everybody already knows.',
    ],
    [
      [
        '*wiadomo*, że zimą jest ślisko',
        'известно, что зимой скользко',
        'everyone knows it’s slippery in winter',
      ],
      [
        'nie *wiadomo*, kiedy wróci',
        'неизвестно, когда он вернётся',
        'there’s no knowing when he’ll be back',
      ],
      ['*wiadomo* już coś?', 'уже что-нибудь известно?', 'is there any news yet?'],
      ['nigdy nie *wiadomo*', 'никогда не знаешь', 'you never know'],
      ['*wiadomo*, o co chodzi', 'понятно, о чём речь', 'we all know what this is about'],
    ],
    [
      [
        'Nie *wiadomo*, czy sklep będzie otwarty w Wigilię po południu.',
        'Неизвестно, будет ли магазин открыт в Сочельник после обеда.',
        'It’s not clear whether the shop will be open on Christmas Eve afternoon.',
      ],
      [
        'Weź sweter, bo nigdy nie *wiadomo*, jak grzeją w pociągu.',
        'Возьми свитер: никогда не знаешь, как топят в поезде.',
        'Take a jumper, you never know how they heat the train.',
      ],
      [
        'Kto zje ostatniego pieroga? No *wiadomo*, ten, kto pyta.',
        'Кто съест последний вареник? Ясное дело, тот, кто спрашивает.',
        'Who’ll eat the last dumpling? Whoever’s asking, of course.',
      ],
    ],
    [
      ['jak *wiadomo*', 'как известно', 'as is well known'],
      ['nie *wiadomo* skąd', 'неизвестно откуда', 'out of nowhere'],
    ]
  ),
  domowy: page(
    [
      'Zrobiony w domu albo związany z domem.',
      'Сделанный дома или связанный с домом.',
      'Made at home, or to do with the home.',
    ],
    [
      ['*domowy* obiad', 'домашний обед', 'a home-cooked dinner'],
      ['prace *domowe*', 'работа по дому', 'housework'],
      ['zadanie *domowe*', 'домашнее задание', 'homework'],
      ['numer telefonu *domowego*', 'номер домашнего телефона', 'a home phone number'],
      ['w *domowych* kapciach', 'в домашних тапочках', 'in your house slippers'],
    ],
    [
      [
        'W tym barze podają *domowe* pierogi i nikt się nie spieszy.',
        'В этом кафе подают домашние вареники, и никто никуда не спешит.',
        'This place serves home-made dumplings and nobody is in a hurry.',
      ],
      [
        'Obowiązki *domowe* dzielimy po połowie, tylko połowy są różne.',
        'Домашние дела мы делим пополам, просто половинки разные.',
        'We split the chores in half, only the halves aren’t equal.',
      ],
      [
        'Czy w tym hotelu można mieszkać ze zwierzętami *domowymi*?',
        'Можно ли в этой гостинице жить с домашними животными?',
        'Can you stay at this hotel with pets?',
      ],
    ],
    [
      ['zwierzę *domowe*', 'домашнее животное', 'a pet'],
      ['*domowej* roboty', 'домашнего приготовления', 'home-made'],
    ]
  ),
  francuski: page(
    [
      'Związany z Francją albo z językiem, którym tam się mówi.',
      'Связанный с Францией или с языком, на котором там говорят.',
      'To do with France or the language spoken there.',
    ],
    [
      ['język *francuski*', 'французский язык', 'the French language'],
      ['kuchnia *francuska*', 'французская кухня', 'French cuisine'],
      [
        'film z *francuskim* dubbingiem',
        'фильм с французским дубляжом',
        'a film dubbed into French',
      ],
      ['uczyć się *francuskiego*', 'учить французский', 'to learn French'],
      ['z *francuskiej* piekarni', 'из французской пекарни', 'from a French bakery'],
    ],
    [
      [
        'Na lekcji *francuskiego* przez godzinę ćwiczyliśmy jedno „r”.',
        'На уроке французского мы целый час тренировали одно «р».',
        'In the French lesson we spent an hour practising a single “r”.',
      ],
      [
        'Bociana śpiewa *francuskie* piosenki i wszyscy wzdychają.',
        'Бочана поёт французские песни, и все вздыхают.',
        'Bociana sings French songs and everyone sighs.',
      ],
      [
        'Czy macie *francuską* wersję menu?',
        'У вас есть меню на французском?',
        'Do you have the menu in French?',
      ],
    ],
    [
      ['ciasto *francuskie*', 'слоёное тесто', 'puff pastry'],
      ['*francuski* piesek', 'неженка, привереда', 'a fussy, pampered person'],
    ],
    [
      'Ciasto francuskie – это не «французский торт», а слоёное тесто.',
      'Ciasto francuskie is puff pastry, not a “French cake”.',
    ]
  ),
  jeździć: page(
    [
      'Poruszać się czymś na kołach, często albo w różne strony. „Jechać” to teraz, w jedną stronę.',
      'Ездить регулярно или в разные стороны. А jechać – сейчас и в одну сторону.',
      'To travel on wheels regularly or to and fro. Jechać is one trip, going on now.',
    ],
    [
      ['*jeżdżę* autobusem', 'я езжу на автобусе', 'I go by bus'],
      ['czy *jeździsz* na nartach?', 'ты катаешься на лыжах?', 'do you ski?'],
      [
        'co roku *jeździli* nad morze',
        'они каждый год ездили на море',
        'they went to the seaside every year',
      ],
      ['nie *jeźdź* tak szybko', 'не гоняй так', 'don’t drive so fast'],
      ['*jeździć* na rowerze', 'кататься на велосипеде', 'to ride a bike'],
    ],
    [
      [
        'Latem *jeździmy* na działkę w każdy weekend.',
        'Летом мы каждые выходные ездим на дачу.',
        'In summer we go to our allotment every weekend.',
      ],
      [
        'Od miesiąca uczę się *jeździć* na łyżwach, na razie przy barierce.',
        'Уже месяц я учусь кататься на коньках, пока что вдоль бортика.',
        'I’ve been learning to skate for a month, so far along the barrier.',
      ],
      [
        'Dzieci *jeżdżą* windą w górę i w dół, bo to darmowa karuzela.',
        'Дети катаются на лифте вверх-вниз: это же бесплатный аттракцион.',
        'The children ride up and down in the lift because it’s a free fairground ride.',
      ],
    ],
    [
      ['*jeździć* na gapę', 'ездить зайцем', 'to travel without a ticket'],
      ['*jeździć* konno', 'ездить верхом', 'to ride a horse'],
    ],
    [
      'На чём ездить – творительный: jeździć rowerem, pociągiem. «Na rowerze» тоже можно, а «na autobusie» – нельзя.',
      'Say jeździć autobusem, not “na autobusie”; na rowerze is fine.',
    ]
  ),
  lekcja: page(
    [
      'Czas, w którym ktoś się czegoś uczy, zwykle z nauczycielem.',
      'Время, когда чему-то учатся, обычно с преподавателем.',
      'A period of learning something, usually with a teacher.',
    ],
    [
      ['*lekcja* polskiego', 'урок польского', 'a Polish lesson'],
      ['po *lekcjach*', 'после уроков', 'after school'],
      ['odrabiać *lekcje*', 'делать уроки', 'to do homework'],
      ['na *lekcji*', 'на уроке', 'in class'],
      ['to była dobra *lekcja*', 'это был хороший урок', 'it was a good lesson'],
    ],
    [
      [
        'Mam *lekcje* polskiego przez internet we wtorki i czwartki.',
        'У меня онлайн-уроки польского по вторникам и четвергам.',
        'I have online Polish lessons on Tuesdays and Thursdays.',
      ],
      [
        'Czy mogę przełożyć *lekcję* na przyszły tydzień?',
        'Можно перенести занятие на следующую неделю?',
        'Could I move the lesson to next week?',
      ],
      [
        'Pierwsza *lekcja* gotowania nauczyła mnie, gdzie wisi gaśnica.',
        'Первый урок кулинарии научил меня, где висит огнетушитель.',
        'My first cookery lesson taught me where the fire extinguisher hangs.',
      ],
    ],
    [
      ['udzielać *lekcji*', 'давать уроки', 'to give lessons'],
      ['*lekcja* pokory', 'урок смирения', 'a lesson in humility'],
    ],
    [
      '«Делать уроки» – обычно odrabiać lekcje: najpierw odrób lekcje.',
      'Doing homework is odrabiać lekcje: najpierw odrób lekcje.',
    ]
  ),
  zdecydowanie: page(
    [
      'Na pewno, bez wahania. Często wzmacnia porównanie.',
      'Без всяких сомнений. Часто усиливает сравнение.',
      'Without any doubt. It often strengthens a comparison.',
    ],
    [
      ['*zdecydowanie* lepszy', 'однозначно лучше', 'definitely better'],
      ['*zdecydowanie* za drogo', 'явно слишком дорого', 'far too expensive'],
      ['*zdecydowanie* nie', 'решительно нет', 'definitely not'],
      ['*zdecydowanie* odmówić', 'решительно отказаться', 'to refuse firmly'],
      ['*zdecydowanie* polecam', 'очень советую', 'I strongly recommend it'],
    ],
    [
      [
        'Nowe mieszkanie jest *zdecydowanie* cichsze od starego.',
        'Новая квартира определённо тише старой.',
        'The new flat is definitely quieter than the old one.',
      ],
      [
        'Czy zjesz coś jeszcze? *Zdecydowanie* tak, zwłaszcza deser.',
        'Съешь ещё что-нибудь? Определённо да, особенно десерт.',
        'Would you like something else? Definitely, especially dessert.',
      ],
      [
        'Sześć godzin snu to *zdecydowanie* za mało dla pana Rudka.',
        'Шесть часов сна для Рудека явно маловато.',
        'Six hours of sleep is far too little for Rudek.',
      ],
    ],
    [
      ['*zdecydowanie* najlepszy', 'безусловно лучший', 'by far the best'],
      ['*zdecydowanie* się sprzeciwiać', 'решительно возражать', 'to object strongly'],
    ]
  ),
  wolno: page(
    [
      '„Wolno” z bezokolicznikiem znaczy „można, pozwalają”. Drugie znaczenie: nie szybko.',
      'С инфинитивом значит «разрешается». Второе значение – «медленно».',
      'With an infinitive it means “allowed”. Its other meaning is “slowly”.',
    ],
    [
      ['tu nie *wolno* palić', 'здесь нельзя курить', 'no smoking here'],
      ['czy *wolno* wejść z psem?', 'можно войти с собакой?', 'are dogs allowed in?'],
      ['mów trochę *wolniej*', 'говори чуть помедленнее', 'speak a bit more slowly'],
      ['internet działa *wolno*', 'интернет работает медленно', 'the internet is slow'],
      ['wszystko mi *wolno*', 'мне всё можно', 'I can do whatever I like'],
    ],
    [
      [
        'Czy *wolno* tu robić zdjęcia bez lampy?',
        'Здесь можно фотографировать без вспышки?',
        'Is it all right to take photos here without a flash?',
      ],
      [
        'Pan Rudek je śniadanie tak *wolno*, że płynnie przechodzi w obiad.',
        'Рудек завтракает так медленно, что это плавно переходит в обед.',
        'Rudek eats breakfast so slowly that it turns smoothly into lunch.',
      ],
      [
        'Dzieciom nie *wolno* jeździć windą bez dorosłych.',
        'Детям нельзя ездить в лифте без взрослых.',
        'Children aren’t allowed in the lift without an adult.',
      ],
    ],
    [
      ['nie *wolno*', 'нельзя', 'it is forbidden'],
      ['*wolno*, ale pewnie', 'медленно, но верно', 'slowly but surely'],
    ],
    [
      'Запрет – nie wolno. «Свободно ли место?» – czy to miejsce jest wolne?, а не „czy tu wolno?”.',
      'A ban is nie wolno. A free seat is wolne miejsce.',
    ]
  ),
  poprzedni: page(
    [
      'Ten, który był przed obecnym.',
      'Тот, что был перед нынешним.',
      'The one that came before the present one.',
    ],
    [
      ['w *poprzednim* tygodniu', 'на предыдущей неделе', 'the week before'],
      ['*poprzednia* praca', 'прежняя работа', 'my previous job'],
      ['na *poprzedniej* stronie', 'на предыдущей странице', 'on the previous page'],
      ['z *poprzednimi* właścicielami', 'с прежними хозяевами', 'with the former owners'],
      ['*poprzednie* wersje', 'предыдущие версии', 'earlier versions'],
    ],
    [
      [
        'W *poprzednim* mieszkaniu słyszałam, jak sąsiad miesza herbatę.',
        'В прежней квартире мне было слышно, как сосед мешает чай.',
        'In my old flat I could hear the neighbour stirring his tea.',
      ],
      [
        'Proszę podać adres *poprzedniego* pracodawcy.',
        'Укажите, пожалуйста, адрес предыдущего работодателя.',
        'Please give your previous employer’s address.',
      ],
      [
        'Ten sernik jest jeszcze lepszy niż *poprzedni*.',
        'Этот чизкейк ещё лучше предыдущего.',
        'This cheesecake is even better than the last one.',
      ],
    ],
    [
      ['*poprzednim* razem', 'в прошлый раз', 'last time'],
      ['dzień *poprzedni*', 'предыдущий день', 'the day before'],
    ]
  ),
  utrzymać: page(
    [
      'Nie puścić, nie stracić albo dać komuś pieniądze na życie.',
      'Не выпустить, не потерять или обеспечивать кого-то деньгами.',
      'To keep hold of, not to lose, or to pay for somebody’s living.',
    ],
    [
      ['*utrzymać* równowagę', 'удержать равновесие', 'to keep your balance'],
      ['*utrzymuje* całą rodzinę', 'он содержит всю семью', 'he supports the whole family'],
      ['*utrzymuj* porządek', 'поддерживай порядок', 'keep things tidy'],
      ['*utrzymali* pracę', 'они сохранили работу', 'they kept their jobs'],
      ['*utrzymujemy* kontakt', 'мы поддерживаем связь', 'we keep in touch'],
    ],
    [
      [
        'Na lodzie trudno *utrzymać* równowagę, a godność jeszcze trudniej.',
        'На льду трудно удержать равновесие, а достоинство – ещё труднее.',
        'On ice it’s hard to keep your balance, and harder still to keep your dignity.',
      ],
      [
        'Po studiach nadal *utrzymujemy* kontakt i gadamy co miesiąc.',
        'После учёбы мы по-прежнему на связи и болтаем каждый месяц.',
        'We’re still in touch after university and chat every month.',
      ],
      [
        'Teodor *utrzymuje* biurko w takim porządku, że boję się tam kichnąć.',
        'Теодор держит стол в таком порядке, что страшно рядом чихнуть.',
        'Teodor keeps his desk so tidy that I’m afraid to sneeze near it.',
      ],
    ],
    [
      ['*utrzymać* się z pensji', 'прожить на зарплату', 'to live on your salary'],
      ['*utrzymać* tajemnicę', 'сохранить тайну', 'to keep a secret'],
      ['*utrzymywać* kontakt', 'поддерживать связь', 'to stay in touch'],
    ],
    [
      'Содержать семью – utrzymywać rodzinę. А zawierać – «содержать в себе»: sok zawiera cukier.',
      'To support a family is utrzymywać; “to contain” is zawierać.',
    ]
  ),
  morze: page(
    [
      'Wielka, słona woda, mniejsza od oceanu.',
      'Большая солёная вода, меньше океана.',
      'A large body of salt water, smaller than an ocean.',
    ],
    [
      ['jedziemy nad *morze*', 'мы едем на море', 'we’re going to the seaside'],
      ['pokój z widokiem na *morze*', 'номер с видом на море', 'a room with a sea view'],
      ['brzeg *morza*', 'берег моря', 'the seashore'],
      ['statek na *morzu*', 'корабль в море', 'a ship at sea'],
      ['za siedmioma *morzami*', 'за семью морями', 'beyond the seven seas'],
    ],
    [
      [
        'Latem wszyscy jadą nad *morze* jedną autostradą w tę samą sobotę.',
        'Летом все едут на море по одной трассе в одну и ту же субботу.',
        'In summer everyone drives to the seaside on one motorway on the same Saturday.',
      ],
      [
        '*Morze* jest dziś zimne, ale dzieciom to nie przeszkadza.',
        'Море сегодня холодное, но детям это не мешает.',
        'The sea is cold today, but the children don’t mind.',
      ],
      [
        'Mieszkamy sto metrów od *morza* i nadal nie mamy czasu na plażę.',
        'Мы живём в ста метрах от моря, а на пляж всё равно нет времени.',
        'We live a hundred metres from the sea and still have no time for the beach.',
      ],
    ],
    [
      ['nad *morzem*', 'на море, у моря', 'at the seaside'],
      ['kropla w *morzu*', 'капля в море', 'a drop in the ocean'],
    ],
    [
      '«На море» отдыхать – nad morzem, ехать – nad morze. Na morzu значит «в открытом море».',
      'At the seaside is nad morzem; na morzu means out at sea.',
    ]
  ),
  rzeczywistość: page(
    [
      'To, jak jest naprawdę, a nie w snach czy w reklamie.',
      'То, как всё обстоит на самом деле, а не в мечтах или рекламе.',
      'How things really are, not as in dreams or adverts.',
    ],
    [
      ['szara *rzeczywistość*', 'серые будни', 'the dull daily grind'],
      ['oderwany od *rzeczywistości*', 'оторванный от реальности', 'out of touch with reality'],
      [
        'pogodzić się z *rzeczywistością*',
        'смириться с реальностью',
        'to come to terms with reality',
      ],
      ['wbrew *rzeczywistości*', 'вопреки действительности', 'against all the facts'],
    ],
    [
      [
        'W *rzeczywistości* ten przepis zajmuje dwie godziny, a nie obiecane dwadzieścia minut.',
        'На деле этот рецепт занимает два часа, а не обещанные двадцать минут.',
        'In reality this recipe takes two hours, not the promised twenty minutes.',
      ],
      [
        'Po tygodniu w górach trudno wrócić do *rzeczywistości*.',
        'После недели в горах трудно вернуться к реальности.',
        'After a week in the mountains it’s hard to get back to reality.',
      ],
      [
        'Plan był piękny, ale *rzeczywistość* miała na sobotę inne pomysły.',
        'План был прекрасный, но у реальности на субботу были другие идеи.',
        'The plan was lovely, but reality had other ideas for Saturday.',
      ],
    ],
    [
      ['wirtualna *rzeczywistość*', 'виртуальная реальность', 'virtual reality'],
      ['w *rzeczywistości*', 'на самом деле', 'actually'],
    ]
  ),
  idiota: page(
    [
      'Bardzo obraźliwie o kimś głupim. Często mówimy tak o sobie ze złości.',
      'Грубое слово о глупом человеке. Часто так в сердцах говорят о себе.',
      'A rude word for a stupid person, often used about oneself in annoyance.',
    ],
    [
      ['co za *idiota*!', 'ну и идиот!', 'what an idiot!'],
      ['nie rób z siebie *idioty*', 'не выставляй себя идиотом', 'don’t make a fool of yourself'],
      ['wyszedłem na *idiotę*', 'я выглядел идиотом', 'I looked like an idiot'],
      ['nie jestem *idiotą*', 'я не идиот', 'I’m not an idiot'],
      ['banda *idiotów*', 'толпа идиотов', 'a bunch of idiots'],
    ],
    [
      [
        'Nie nazywaj nikogo *idiotą*, nawet kiedy parkuje na dwóch miejscach.',
        'Никого не называй идиотом, даже если он паркуется сразу на двух местах.',
        'Don’t call anyone an idiot, even when they take up two parking spaces.',
      ],
      [
        'Wysłałem maila do szefa bez załącznika i poczułem się jak *idiota*.',
        'Я отправил начальнику письмо без вложения и почувствовал себя идиотом.',
        'I sent the boss an email without the attachment and felt an idiot.',
      ],
      [
        'Ten formularz chyba napisano z założeniem, że każdy jest *idiotą*.',
        'Этот бланк, похоже, составляли с расчётом, что все идиоты.',
        'This form seems to have been written on the assumption that everyone is an idiot.',
      ],
    ],
    [
      ['kompletny *idiota*', 'полный идиот', 'a complete idiot'],
      ['robić z kogoś *idiotę*', 'делать из кого-то дурака', 'to make a fool of somebody'],
    ],
    [
      'Слово грубое, о другом человеке лучше не говорить. Женщина – idiotka.',
      'It is rude, so don’t use it about others. A woman is idiotka.',
    ]
  ),
  kultura: page(
    [
      'Sztuka i zwyczaje narodu, a także dobre maniery.',
      'Искусство и обычаи народа, а ещё хорошие манеры.',
      'A people’s art and customs, and also good manners.',
    ],
    [
      ['*kultura* osobista', 'воспитанность', 'good manners'],
      ['dom *kultury*', 'дом культуры', 'a community arts centre'],
      ['z *kulturą*', 'культурно, вежливо', 'politely'],
      ['w polskiej *kulturze*', 'в польской культуре', 'in Polish culture'],
      ['interesować się *kulturą*', 'интересоваться культурой', 'to be interested in culture'],
    ],
    [
      [
        'W domu *kultury* są zajęcia z ceramiki w każdą środę.',
        'В доме культуры по средам занятия керамикой.',
        'The arts centre runs pottery classes every Wednesday.',
      ],
      [
        'Kierowca z *kulturą* przepuścił mnie na pasach, więc pomachałem mu dwa razy.',
        'Водитель вежливо пропустил меня на переходе, и я дважды помахал ему.',
        'The driver politely let me cross, so I waved to him twice.',
      ],
      [
        'Bociana mówi, że śpiewanie pod prysznicem to też *kultura*.',
        'Бочана говорит, что пение в душе – тоже культура.',
        'Bociana says that singing in the shower is culture too.',
      ],
    ],
    [
      ['*kultura* języka', 'культура речи', 'careful use of language'],
      ['brak *kultury*', 'невоспитанность', 'bad manners'],
    ],
    [
      'Невоспитанный человек – ktoś bez kultury. Наречие «культурно» – kulturalnie.',
      'A rude person is bez kultury; politely is kulturalnie.',
    ]
  ),
  strasznie: page(
    [
      'W rozmowie to po prostu „bardzo”, i o złym, i o dobrym.',
      'В разговоре это просто «очень», причём и о плохом, и о хорошем.',
      'In speech it simply means “very”, of bad and good things alike.',
    ],
    [
      ['*strasznie* zimno', 'ужасно холодно', 'terribly cold'],
      ['*strasznie* przepraszam', 'ужасно извиняюсь', 'I’m awfully sorry'],
      ['*strasznie* się cieszę', 'я ужасно рад', 'I’m so glad'],
      ['*strasznie* dużo pracy', 'ужасно много работы', 'an awful lot of work'],
      ['to wyglądało *strasznie*', 'это выглядело жутко', 'it looked dreadful'],
    ],
    [
      [
        '*Strasznie* mi się chce spać po tym obiedzie.',
        'После этого обеда ужасно хочется спать.',
        'I’m awfully sleepy after that lunch.',
      ],
      [
        'Te schody *strasznie* skrzypią, więc nikt nie wraca po cichu.',
        'Эта лестница ужасно скрипит, так что тихо домой не вернуться.',
        'These stairs creak terribly, so nobody gets home quietly.',
      ],
      [
        'Dzieci *strasznie* chcą psa i obiecują, że będą wstawać o szóstej.',
        'Дети ужасно хотят собаку и обещают вставать в шесть.',
        'The children desperately want a dog and promise to get up at six.',
      ],
    ],
    [
      ['*strasznie* mi przykro', 'мне очень жаль', 'I’m so sorry'],
      ['*strasznie* się bać', 'ужасно бояться', 'to be terribly scared'],
    ]
  ),
  siedem: page(
    [
      'Liczba po sześciu, przed ośmioma.',
      'Число после шести и перед восемью.',
      'The number after six and before eight.',
    ],
    [
      ['*siedem* złotych', 'семь злотых', 'seven zlotys'],
      ['około *siedmiu* godzin', 'около семи часов', 'about seven hours'],
      ['z *siedmioma* walizkami', 'с семью чемоданами', 'with seven suitcases'],
      ['o *siedmiu* krasnoludkach', 'о семи гномах', 'about the seven dwarfs'],
      ['*siedem* razy', 'семь раз', 'seven times'],
    ],
    [
      [
        'Sklep na rogu otwierają *siedem* minut po czasie i nikt nie przeprasza.',
        'Магазин на углу открывают с опозданием на семь минут, и никто не извиняется.',
        'The corner shop opens seven minutes late and nobody says sorry.',
      ],
      [
        'Potrzebuję *siedmiu* krzeseł, bo przyjdzie cała rodzina.',
        'Мне нужно семь стульев, потому что придёт вся семья.',
        'I need seven chairs because the whole family is coming.',
      ],
      [
        'Spałam *siedem* godzin i czuję się jak nowa.',
        'Я проспала семь часов и чувствую себя как новенькая.',
        'I slept seven hours and feel like new.',
      ],
    ],
    [
      ['*siedem* dni w tygodniu', 'семь дней в неделю', 'seven days a week'],
      ['za *siedmioma* górami', 'за семью горами, в тридевятом царстве', 'far, far away'],
    ]
  ),
  cierpieć: page(
    [
      'Czuć ból albo być nieszczęśliwym. „Nie cierpię czegoś” to bardzo tego nie lubię.',
      'Испытывать боль или мучиться. А nie cierpię – «терпеть не могу».',
      'To be in pain or unhappy. Nie cierpię means “I can’t stand”.',
    ],
    [
      ['nie *cierpię* sprzątać', 'терпеть не могу убираться', 'I can’t stand cleaning'],
      [
        '*cierpi* na brak czasu',
        'он страдает от нехватки времени',
        'he suffers from a lack of time',
      ],
      ['oni *cierpieli* w milczeniu', 'они молча страдали', 'they suffered in silence'],
      ['*cierpieliśmy* z powodu upału', 'мы мучились от жары', 'we suffered from the heat'],
      ['nie *cierp* sam', 'не мучайся в одиночку', 'don’t suffer on your own'],
    ],
    [
      [
        'Nie *cierpię* czekać na infolinii przy tej samej melodii.',
        'Терпеть не могу ждать на горячей линии под одну и ту же мелодию.',
        'I can’t stand waiting on a helpline with the same tune playing.',
      ],
      [
        'Na tym *cierpi* jakość, a klient to widzi.',
        'От этого страдает качество, и клиент это видит.',
        'Quality suffers as a result, and the customer can see it.',
      ],
      [
        'Pan Rudek *cierpi*, bo ktoś na górze uczy się grać na flecie.',
        'Рудек страдает: кто-то наверху учится играть на флейте.',
        'Rudek is suffering because someone upstairs is learning the flute.',
      ],
    ],
    [
      ['*cierpieć* na bezsenność', 'страдать бессонницей', 'to suffer from insomnia'],
      ['*cierpieć* z powodu hałasu', 'страдать от шума', 'to suffer from noise'],
    ],
    [
      'Nie cierpię – это не «не страдаю», а «терпеть не могу», с родительным: nie cierpię zimy.',
      'Nie cierpię means “I hate”, not “I don’t suffer”, and takes the genitive: nie cierpię zimy.',
    ]
  ),
  kod: page(
    [
      'Ciąg cyfr albo znaków, który coś otwiera lub oznacza.',
      'Набор цифр или знаков, который что-то открывает или обозначает.',
      'A string of digits or symbols that opens or identifies something.',
    ],
    [
      ['*kod* pocztowy', 'почтовый индекс', 'a postcode'],
      ['nie pamiętam *kodu*', 'не помню код', 'I don’t remember the code'],
      ['drzwi z *kodem*', 'дверь с кодовым замком', 'a door with a keypad'],
      ['dwa *kody* rabatowe', 'два промокода', 'two discount codes'],
    ],
    [
      [
        'Proszę wpisać *kod*, który wysłaliśmy sms-em.',
        'Введите код, который мы отправили по СМС.',
        'Please enter the code we sent you by text.',
      ],
      [
        'Bez *kodu* pocztowego paczka będzie zwiedzać Polskę.',
        'Без индекса посылка отправится путешествовать по Польше.',
        'Without a postcode the parcel will go sightseeing around Poland.',
      ],
      [
        'W kasie samoobsługowej najpierw zeskanuj *kod* kreskowy, a potem zapłać.',
        'На кассе самообслуживания сначала отсканируй штрихкод, а потом плати.',
        'At the self-checkout, scan the barcode first and then pay.',
      ],
    ],
    [
      ['*kod* kreskowy', 'штрихкод', 'a barcode'],
      ['zeskanować *kod*', 'отсканировать код', 'to scan a code'],
    ],
    [
      '«Индекс» на конверте – kod pocztowy, а не „indeks”: indeks в вузе – это зачётка.',
      'A postcode is kod pocztowy; indeks is a student record book.',
    ]
  ),
  sezon: page(
    [
      'Część roku, w której coś się dzieje, albo kolejna seria serialu.',
      'Время года, когда что-то происходит, или очередной сезон сериала.',
      'The part of the year when something happens, or a new series of a show.',
    ],
    [
      ['*sezon* grzewczy', 'отопительный сезон', 'the heating season'],
      ['przed *sezonem*', 'до начала сезона', 'before the season'],
      ['po *sezonie*', 'после сезона', 'out of season'],
      ['trzy *sezony* serialu', 'три сезона сериала', 'three series of the show'],
    ],
    [
      [
        'Po *sezonie* w Sopocie łatwiej o wolny stolik i tańszy pokój.',
        'После сезона в Сопоте проще найти свободный столик и номер подешевле.',
        'Off season in Sopot it’s easier to get a free table and a cheaper room.',
      ],
      [
        'Obejrzałem cały *sezon* w jedną noc i teraz w pracy tego żałuję.',
        'Я посмотрел весь сезон за одну ночь и теперь жалею об этом на работе.',
        'I watched the whole series in one night and now I’m regretting it at work.',
      ],
      [
        '*Sezon* na dynie się zaczął, więc Szarlotka wkłada je do wszystkiego.',
        'Начался сезон тыкв, и Шарлотка кладёт их во всё подряд.',
        'Pumpkin season has begun, so Szarlotka is putting them in everything.',
      ],
    ],
    [
      ['*sezon* ogórkowy', 'мёртвый сезон в новостях', 'the silly season'],
      ['w pełni *sezonu*', 'в разгар сезона', 'at the height of the season'],
    ],
    [
      '«Время года» – pora roku, не sezon: cztery pory roku.',
      'The four seasons of the year are pory roku, not sezony.',
    ]
  ),
  'obawiać się': page(
    [
      'Bać się, że stanie się coś złego. Brzmi spokojniej i grzeczniej niż „bać się”.',
      'Опасаться, что случится что-то нехорошее. Звучит мягче и вежливее, чем bać się.',
      'To be worried that something bad may happen. Milder and politer than bać się.',
    ],
    [
      ['*obawiam się*, że nie', 'боюсь, что нет', 'I’m afraid not'],
      ['*obawiamy się* korków', 'мы опасаемся пробок', 'we’re worried about traffic'],
      ['nie ma się czego *obawiać*', 'опасаться нечего', 'there’s nothing to worry about'],
      [
        '*obawiała się* reakcji szefa',
        'она опасалась реакции начальника',
        'she feared the boss’s reaction',
      ],
      ['nie *obawiaj się* pytać', 'не бойся спрашивать', 'don’t be afraid to ask'],
    ],
    [
      [
        '*Obawiam się*, że dzisiaj nie mamy już wolnych terminów.',
        'Боюсь, на сегодня свободного времени уже нет.',
        'I’m afraid we have no free slots left today.',
      ],
      [
        'Rolnicy *obawiają się*, że susza zniszczy zbiory.',
        'Фермеры опасаются, что засуха погубит урожай.',
        'Farmers fear that the drought will ruin the harvest.',
      ],
      [
        'Profesor *obawiał się* nudnego zebrania, a potem sam mówił przez dwie godziny.',
        'Профессор опасался скучного собрания, а потом сам говорил два часа.',
        'The professor feared a boring meeting and then talked for two hours himself.',
      ],
    ],
    [
      ['*obawiać się* najgorszego', 'опасаться худшего', 'to fear the worst'],
      ['poważnie się *obawiać*', 'всерьёз опасаться', 'to be seriously worried'],
    ],
    [
      'С родительным без предлога: obawiam się egzaminu. И всегда с się.',
      'It takes the genitive: obawiam się egzaminu. It is never used without się.',
    ]
  ),
  wart: page(
    [
      'Mający jakąś cenę albo taki, że opłaca się to zrobić.',
      'Имеющий какую-то цену или такой, что это стоит сделать.',
      'Having a certain value, or worthwhile to do.',
    ],
    [
      [
        'zegarek *wart* tysiąc złotych',
        'часы стоимостью в тысячу злотых',
        'a watch worth a thousand zlotys',
      ],
      ['gra *warta* świeczki', 'игра стоит свеч', 'worth the effort'],
      ['rzeczy *warte* zapamiętania', 'вещи, которые стоит запомнить', 'things worth remembering'],
      [
        'nie widzę nic *wartego* uwagi',
        'не вижу ничего достойного внимания',
        'I can’t see anything worth noticing',
      ],
      ['oni są siebie *warci*', 'они друг друга стоят', 'they deserve each other'],
    ],
    [
      [
        'To muzeum jest *warte* odwiedzenia, szczególnie w deszcz.',
        'В этот музей стоит сходить, особенно в дождь.',
        'The museum is worth a visit, especially when it rains.',
      ],
      [
        'Stary obraz z piwnicy okazał się *wart* dwadzieścia złotych.',
        'Оказалось, что старая картина из подвала стоит двадцать злотых.',
        'The old painting from the cellar turned out to be worth twenty zlotys.',
      ],
      [
        'Twoja rada była *warta* więcej niż cały poradnik.',
        'Твой совет был ценнее целого пособия.',
        'Your advice was worth more than the whole handbook.',
      ],
    ],
    [
      ['*wart* zachodu', 'стоящий усилий', 'worth the trouble'],
      ['*wart* swojej ceny', 'стоящий своих денег', 'worth the price'],
    ],
    [
      'Wart чего-то – родительный: wart obejrzenia. С инфинитивом говорят иначе: warto obejrzeć.',
      'Wart takes the genitive: wart obejrzenia. With a verb say warto obejrzeć.',
    ]
  ),
  minister: page(
    [
      'Członek rządu, który kieruje jakimś działem spraw państwa.',
      'Член правительства, который руководит одной из областей.',
      'A member of the government in charge of one area of state affairs.',
    ],
    [
      ['*minister* edukacji', 'министр образования', 'the education minister'],
      ['decyzja *ministra*', 'решение министра', 'the minister’s decision'],
      ['list do *ministra*', 'письмо министру', 'a letter to the minister'],
      ['spotkanie z *ministrem*', 'встреча с министром', 'a meeting with the minister'],
      ['posiedzenie Rady *Ministrów*', 'заседание совета министров', 'a cabinet meeting'],
    ],
    [
      [
        '*Minister* spraw zagranicznych przyleciał dziś do Brukseli.',
        'Министр иностранных дел сегодня прилетел в Брюссель.',
        'The foreign minister flew into Brussels today.',
      ],
      [
        'Dziennikarka zapytała *ministra* o ceny biletów kolejowych.',
        'Журналистка спросила министра о ценах на железнодорожные билеты.',
        'The journalist asked the minister about train fares.',
      ],
      [
        'W domu to ja jestem *ministrem* finansów i mówię głównie „nie”.',
        'Дома я министр финансов и говорю в основном «нет».',
        'At home I’m the finance minister and mostly say no.',
      ],
    ],
    [
      ['*minister* finansów', 'министр финансов', 'the finance minister'],
      ['zostać *ministrem*', 'стать министром', 'to become a minister'],
    ]
  ),
  poświęcić: page(
    [
      'Dać czemuś swój czas albo zrezygnować z czegoś dla kogoś.',
      'Отдать чему-то своё время или отказаться от чего-то ради кого-то.',
      'To give your time to something, or give something up for someone.',
    ],
    [
      ['*poświęć* mi chwilę', 'удели мне минутку', 'give me a moment'],
      [
        '*poświęca* dużo czasu dzieciom',
        'она много времени уделяет детям',
        'she devotes a lot of time to her children',
      ],
      ['*poświęcę* temu weekend', 'я посвящу этому выходные', 'I’ll give the weekend to it'],
      [
        '*poświęcili* wakacje na remont',
        'они пожертвовали отпуском ради ремонта',
        'they gave up their holiday to decorate',
      ],
      ['*poświęcam* się pracy', 'отдаюсь работе', 'I throw myself into work'],
    ],
    [
      [
        'Wieczory *poświęcam* na naukę polskiego, a raczej na jej planowanie.',
        'Вечера я посвящаю изучению польского, точнее, его планированию.',
        'I devote my evenings to learning Polish, or rather to planning it.',
      ],
      [
        'Spotkanie chcemy *poświęcić* oszczędzaniu prądu.',
        'Встречу мы хотим посвятить экономии электричества.',
        'We want to devote the meeting to saving electricity.',
      ],
      [
        'Tata *poświęcił* ostatni kawałek pizzy dla dobra rodziny.',
        'Папа пожертвовал последним куском пиццы ради семьи.',
        'Dad sacrificed the last slice of pizza for the good of the family.',
      ],
    ],
    [
      ['*poświęcić* czas', 'уделить время', 'to devote time'],
      ['*poświęcać* uwagę', 'уделять внимание', 'to pay attention'],
    ],
    [
      'На что-то – на и винительный: poświęcić czas na naukę. А освятить в костёле – тоже poświęcić.',
      'Devote time to is na with the accusative. Poświęcić also means to bless in church.',
    ]
  ),
  poinformować: page(
    [
      'Przekazać komuś wiadomość, raczej oficjalnie.',
      'Передать кому-то сведения, обычно официально.',
      'To give somebody information, usually formally.',
    ],
    [
      ['*poinformuj* mnie', 'дай мне знать', 'let me know'],
      [
        '*poinformujemy* państwa mailem',
        'мы сообщим вам по электронной почте',
        'we’ll let you know by email',
      ],
      ['nikt mnie nie *poinformował*', 'меня никто не предупредил', 'nobody told me'],
      ['tablica *informuje* o opóźnieniu', 'табло сообщает о задержке', 'the board shows a delay'],
      ['uprzejmie *informujemy*', 'уведомляем вас', 'we would like to inform you'],
    ],
    [
      [
        'O wynikach rekrutacji *poinformujemy* do końca miesiąca.',
        'О результатах отбора мы сообщим до конца месяца.',
        'We’ll announce the results of the recruitment by the end of the month.',
      ],
      [
        'Kierownik pociągu *poinformował*, że stoimy, bo stoimy.',
        'Начальник поезда сообщил, что мы стоим, потому что стоим.',
        'The guard announced that we had stopped because we had stopped.',
      ],
      [
        'Karolina *informuje* słuchaczy o korkach co pół godziny.',
        'Каролина каждые полчаса сообщает слушателям о пробках.',
        'Karolina tells listeners about the traffic every half hour.',
      ],
    ],
    [
      ['*poinformować* o zmianach', 'сообщить об изменениях', 'to announce changes'],
      ['*informować* na bieżąco', 'держать в курсе', 'to keep somebody posted'],
    ],
    [
      'Кого-то о чём-то: poinformować szefa o urlopie – винительный, а не дательный.',
      'It takes the accusative of the person: poinformować szefa, not “szefowi”.',
    ]
  ),
  dno: page(
    [
      'Najniższa część naczynia, torby, rzeki czy morza.',
      'Самая нижняя часть сосуда, сумки, реки или моря.',
      'The lowest part of a container, a bag, a river or the sea.',
    ],
    [
      ['*dno* kubka', 'дно кружки', 'the bottom of a mug'],
      [
        'odbić się od *dna*',
        'оттолкнуться от дна, начать выбираться',
        'to bounce back from rock bottom',
      ],
      ['na *dnie* morza', 'на дне моря', 'on the seabed'],
      ['pudełko z podwójnym *dnem*', 'коробка с двойным дном', 'a box with a false bottom'],
    ],
    [
      [
        'Woda jest tak czysta, że widać *dno*.',
        'Вода такая чистая, что видно дно.',
        'The water is so clear you can see the bottom.',
      ],
      [
        'Na *dnie* szuflady leżał paragon sprzed pięciu lat.',
        'На дне ящика лежал чек пятилетней давности.',
        'At the bottom of the drawer lay a five-year-old receipt.',
      ],
      [
        'Ten film to *dno*, a obejrzeliśmy go do końca.',
        'Этот фильм – полный отстой, а мы досмотрели его до конца.',
        'That film is rubbish, yet we watched it to the end.',
      ],
    ],
    [
      ['do *dna*!', 'до дна!', 'bottoms up!'],
      ['studnia bez *dna*', 'бездонная бочка', 'a bottomless pit'],
    ]
  ),
  zwrócić: page(
    [
      'Oddać coś tam, skąd się to ma. „Zwrócić uwagę” to zauważyć albo upomnieć.',
      'Отдать обратно. А zwrócić uwagę – обратить внимание или сделать замечание.',
      'To give something back. Zwrócić uwagę means to notice or to tell somebody off.',
    ],
    [
      ['*zwróć* klucz', 'верни ключ', 'give the key back'],
      [
        '*zwrócę* ci pieniądze w piątek',
        'я верну тебе деньги в пятницу',
        'I’ll pay you back on Friday',
      ],
      ['*zwracać* uwagę na ceny', 'обращать внимание на цены', 'to pay attention to prices'],
      [
        '*zwróciła* się do mnie po imieniu',
        'она обратилась ко мне по имени',
        'she addressed me by my first name',
      ],
      ['firma *zwraca* koszty dojazdu', 'фирма возмещает проезд', 'the firm refunds travel costs'],
    ],
    [
      [
        'W tym sklepie towar można *zwrócić* w ciągu trzydziestu dni.',
        'В этом магазине товар можно вернуть в течение тридцати дней.',
        'In this shop you can return goods within thirty days.',
      ],
      [
        'Proszę *zwrócić* uwagę na schodek przy wejściu.',
        'Обратите внимание на ступеньку у входа.',
        'Please mind the step at the entrance.',
      ],
      [
        'Pan Rudek *zwraca* uwagę nawet gołębiom, że za głośno tupią.',
        'Рудек делает замечания даже голубям, что слишком громко топают.',
        'Rudek even tells off the pigeons for stamping too loudly.',
      ],
    ],
    [
      ['*zwrócić* uwagę', 'обратить внимание', 'to pay attention'],
      ['*zwrócić* się z prośbą', 'обратиться с просьбой', 'to make a request'],
    ]
  ),
  metr: page(
    [
      'Miara długości, sto centymetrów. Także taśma do mierzenia.',
      'Единица длины, сто сантиметров. Так называют и мерную ленту.',
      'A unit of length, a hundred centimetres. Also a measuring tape.',
    ],
    [
      ['jeden *metr*', 'один метр', 'one metre'],
      ['za sto *metrów*', 'через сто метров', 'in a hundred metres'],
      ['pół *metra*', 'полметра', 'half a metre'],
      [
        'mieszkamy na trzydziestu *metrach*',
        'мы живём на тридцати метрах',
        'we live in thirty square metres',
      ],
      ['cena za *metr* kwadratowy', 'цена за квадратный метр', 'price per square metre'],
    ],
    [
      [
        'Przystanek jest sto *metrów* stąd, za kioskiem.',
        'Остановка в ста метрах отсюда, за киоском.',
        'The stop is a hundred metres from here, past the kiosk.',
      ],
      [
        'Cena za *metr* mieszkania w centrum potrafi odebrać apetyt.',
        'Цена за метр квартиры в центре способна отбить аппетит.',
        'The price per square metre in the centre can put you off your food.',
      ],
      [
        'Pożyczysz mi *metr*? Muszę zmierzyć okno przed kupnem zasłon.',
        'Одолжишь рулетку? Мне надо измерить окно перед покупкой штор.',
        'Can you lend me a tape measure? I need to measure the window before buying curtains.',
      ],
    ],
    [
      ['*metr* bieżący', 'погонный метр', 'a running metre'],
      ['dwa *metry* wzrostu', 'два метра ростом', 'two metres tall'],
    ]
  ),
  teoria: page(
    [
      'Wyjaśnienie, dlaczego coś jest tak, a nie inaczej. Albo to, co tylko na papierze.',
      'Объяснение, почему что-то устроено так. Или то, что только на бумаге.',
      'An explanation of why things are so, or what only works on paper.',
    ],
    [
      ['mam swoją *teorię*', 'у меня есть своя теория', 'I have my own theory'],
      ['zgodnie z *teorią*', 'согласно теории', 'according to the theory'],
      ['egzamin z *teorii*', 'экзамен по теории', 'a theory exam'],
      ['dwie różne *teorie*', 'две разные теории', 'two different theories'],
      ['to tylko *teoria*', 'это только теория', 'that’s only a theory'],
    ],
    [
      [
        'Najpierw zdaje się *teorię*, a potem praktyczny egzamin na prawo jazdy.',
        'Сначала сдают теорию, а потом практический экзамен на права.',
        'First you take the theory test, then the practical driving test.',
      ],
      [
        'Profesor ma *teorię*, że porządek na biurku szkodzi myśleniu.',
        'У профессора есть теория, что порядок на столе вредит мышлению.',
        'The professor has a theory that a tidy desk is bad for thinking.',
      ],
      [
        'To ciekawa *teoria*, ale brakuje jej dowodów.',
        'Интересная теория, только доказательств не хватает.',
        'It’s an interesting theory, but it lacks evidence.',
      ],
    ],
    [
      ['*teoria* spiskowa', 'теория заговора', 'a conspiracy theory'],
      ['w *teorii* i w praktyce', 'в теории и на практике', 'in theory and in practice'],
    ]
  ),
  adres: page(
    [
      'Ulica, numer i miasto albo to, na co przychodzi poczta elektroniczna.',
      'Улица, дом и город, а также то, на что приходит электронная почта.',
      'The street, number and town, or where your email arrives.',
    ],
    [
      ['*adres* zamieszkania', 'адрес проживания', 'home address'],
      ['nie znam *adresu*', 'не знаю адреса', 'I don’t know the address'],
      ['pod tym *adresem*', 'по этому адресу', 'at this address'],
      ['dwa różne *adresy*', 'два разных адреса', 'two different addresses'],
    ],
    [
      [
        'Proszę podać *adres* e-mail i numer telefonu.',
        'Укажите электронную почту и номер телефона.',
        'Please give your email address and phone number.',
      ],
      [
        'Zmieniliśmy *adres*, a listy z urzędu nadal przychodzą na stary.',
        'Мы сменили адрес, а письма из учреждений всё идут на старый.',
        'We’ve moved, and official letters still go to the old address.',
      ],
      [
        'Wyślesz mi *adres* tej knajpy?',
        'Скинешь мне адрес этого заведения?',
        'Can you send me the address of that place?',
      ],
    ],
    [
      ['*adres* zameldowania', 'адрес регистрации', 'registered address'],
      ['zmiana *adresu*', 'смена адреса', 'a change of address'],
    ]
  ),
  dziadek: page(
    [
      'Ojciec mamy albo taty. „Dziadkowie” to dziadek i babcia razem.',
      'Отец мамы или папы. А dziadkowie – это дедушка и бабушка вместе.',
      'Your mum’s or dad’s father. Dziadkowie means both grandparents.',
    ],
    [
      ['dom *dziadka*', 'дедушкин дом', 'grandad’s house'],
      ['zadzwoń do *dziadka*', 'позвони дедушке', 'ring your grandad'],
      ['idę z *dziadkiem* na ryby', 'иду с дедушкой на рыбалку', 'I’m going fishing with grandad'],
      ['wakacje u *dziadków*', 'каникулы у бабушки с дедушкой', 'holidays at the grandparents’'],
      ['*dziadkowie* czekają', 'бабушка с дедушкой ждут', 'the grandparents are waiting'],
    ],
    [
      [
        'Mój *dziadek* nauczył mnie grać w szachy, a ja jego robić selfie.',
        'Дедушка научил меня играть в шахматы, а я его – делать селфи.',
        'My grandad taught me to play chess, and I taught him to take selfies.',
      ],
      [
        'W każdą niedzielę jemy obiad u *dziadków*.',
        'По воскресеньям мы обедаем у бабушки с дедушкой.',
        'We have Sunday lunch at my grandparents’.',
      ],
      [
        '*Dziadek* wysłał mi emotkę z bananem i nikt nie wie dlaczego.',
        'Дедушка прислал мне смайлик с бананом, и никто не знает почему.',
        'Grandad sent me a banana emoji and nobody knows why.',
      ],
    ],
    [
      ['Dzień *Dziadka*', 'День дедушки', 'Grandad’s Day'],
      ['*dziadek* do orzechów', 'щипцы для орехов; Щелкунчик', 'a nutcracker'],
    ],
    [
      'Dziadkowie – это обычно и дедушка, и бабушка. А Dzień Dziadka в Польше 22 января.',
      'Dziadkowie usually means both grandparents.',
    ]
  ),
  niedługo: page(
    [
      'Za krótki czas albo przez krótki czas.',
      'Через небольшое время или в течение небольшого времени.',
      'In a short while, or for a short while.',
    ],
    [
      ['*niedługo* święta', 'скоро праздники', 'the holidays are coming soon'],
      ['do zobaczenia *niedługo*', 'до скорого', 'see you soon'],
      ['*niedługo* po ślubie', 'вскоре после свадьбы', 'soon after the wedding'],
      ['spałem *niedługo*', 'я спал недолго', 'I didn’t sleep long'],
      ['*niedługo* potem', 'вскоре после этого', 'shortly afterwards'],
    ],
    [
      [
        '*Niedługo* otworzą u nas nową bibliotekę z kawiarnią.',
        'Скоро у нас откроют новую библиотеку с кафе.',
        'They’ll soon open a new library with a café here.',
      ],
      [
        'Urlop trwał *niedługo*, a zdjęcia będziemy pokazywać latami.',
        'Отпуск длился недолго, а фотографии мы будем показывать годами.',
        'The holiday didn’t last long, but we’ll be showing the photos for years.',
      ],
      [
        'Czy *niedługo* kończysz? Zupa czeka.',
        'Ты скоро закончишь? Суп ждёт.',
        'Will you be finished soon? The soup is waiting.',
      ],
    ],
    [
      ['już *niedługo*', 'уже совсем скоро', 'very soon now'],
      ['*niedługo* przed', 'незадолго до', 'shortly before'],
    ],
    [
      'Niedługo wracam – «скоро вернусь». А «ненадолго» – na krótko или na chwilę: wyjeżdżam na krótko.',
      'Niedługo wracam means “I’ll be back soon”. “For a short time” is na krótko or na chwilę.',
    ]
  ),
  południowy: page(
    [
      'Od strony południa na mapie albo związany ze środkiem dnia.',
      'Со стороны юга или относящийся к середине дня.',
      'On the south side, or to do with the middle of the day.',
    ],
    [
      ['*południowa* Polska', 'юг Польши', 'southern Poland'],
      ['w *południowej* Europie', 'в южной Европе', 'in southern Europe'],
      ['z *południowym* akcentem', 'с южным акцентом', 'with a southern accent'],
      ['*południowe* wiadomości', 'полуденные новости', 'the midday news'],
      ['po *południowej* stronie', 'с южной стороны', 'on the south side'],
    ],
    [
      [
        'W *południowej* części miasta jest więcej zieleni.',
        'В южной части города больше зелени.',
        'There is more greenery in the southern part of the town.',
      ],
      [
        'Latem w *południowym* słońcu nawet gołębie trzymają się cienia.',
        'Летом под полуденным солнцем даже голуби держатся в тени.',
        'In the midday sun in summer even the pigeons keep to the shade.',
      ],
      [
        'Okna wychodzą nam na *południową* stronę, więc kwiaty są zachwycone.',
        'Окна у нас выходят на юг, так что цветы в восторге.',
        'Our windows face south, so the plants are delighted.',
      ],
    ],
    [
      ['Ameryka *Południowa*', 'Южная Америка', 'South America'],
      ['półkula *południowa*', 'южное полушарие', 'the southern hemisphere'],
    ]
  ),
  ego: page(
    [
      'To, jak ktoś widzi siebie, zwykle o kimś, kto ma się za bardzo ważnego.',
      'То, как человек видит себя; обычно о том, кто много о себе думает.',
      'How someone sees themselves, usually said of somebody self-important.',
    ],
    [
      ['wielkie *ego*', 'большое эго', 'a big ego'],
      ['zranione *ego*', 'уязвлённое самолюбие', 'a wounded ego'],
      ['podbudować komuś *ego*', 'поднять кому-то самооценку', 'to boost somebody’s ego'],
      ['mieć problem z *ego*', 'иметь проблемы с самолюбием', 'to have an ego problem'],
    ],
    [
      [
        'Przegrana w warcaby z dzieckiem źle robi na *ego*.',
        'Проигрыш ребёнку в шашки плохо действует на самолюбие.',
        'Losing at draughts to a child is bad for the ego.',
      ],
      [
        'Dzejson ma duże *ego*, ale jeszcze większe serce.',
        'У Джейсона большое эго, но сердце ещё больше.',
        'Dzejson has a big ego but an even bigger heart.',
      ],
      [
        'Czasem trzeba schować *ego* i po prostu przeprosić.',
        'Иногда надо спрятать самолюбие и просто извиниться.',
        'Sometimes you have to put your ego away and just apologise.',
      ],
    ],
    [
      ['połechtać czyjeś *ego*', 'потешить чьё-то самолюбие', 'to flatter somebody’s ego'],
      ['przerośnięte *ego*', 'раздутое самомнение', 'an inflated ego'],
    ],
    ['Не склоняется: bez ego, z dużym ego.', 'It doesn’t change its form: z dużym ego.']
  ),
  smutny: page(
    [
      'Taki, któremu nie jest wesoło, albo taki, który wywołuje żal.',
      'Такой, которому невесело, или такой, от которого становится грустно.',
      'Unhappy, or making you feel unhappy.',
    ],
    [
      ['*smutna* mina', 'грустное лицо', 'a sad face'],
      ['*smutne* zakończenie', 'печальный конец', 'a sad ending'],
      ['w *smutnym* nastroju', 'в грустном настроении', 'in a sad mood'],
      ['słuchać *smutnych* piosenek', 'слушать грустные песни', 'to listen to sad songs'],
      ['nie bądź *smutny*', 'не грусти', 'don’t be sad'],
    ],
    [
      [
        'To był bardzo *smutny* film, więc zjedliśmy dwie czekolady.',
        'Фильм был очень грустный, так что мы съели две шоколадки.',
        'It was a very sad film, so we ate two bars of chocolate.',
      ],
      [
        'Pies ma *smutne* oczy, dopóki nie usłyszy słowa „spacer”.',
        'У собаки грустные глаза, пока она не услышит слово «гулять».',
        'The dog looks sad until it hears the word “walk”.',
      ],
      [
        'Bez ciebie nasz dział jest jakiś *smutniejszy*.',
        'Без тебя наш отдел какой-то более грустный.',
        'Our department is somehow sadder without you.',
      ],
    ],
    [
      ['*smutna* prawda', 'печальная правда', 'the sad truth'],
      ['*smutny* obowiązek', 'печальная обязанность', 'a sad duty'],
    ]
  ),
  rosyjski: page(
    [
      'Związany z Rosją albo z językiem, którym tam się mówi.',
      'Относящийся к России или к русскому языку.',
      'To do with Russia or the Russian language.',
    ],
    [
      ['język *rosyjski*', 'русский язык', 'the Russian language'],
      ['*rosyjska* literatura', 'русская литература', 'Russian literature'],
      ['tłumaczenie z *rosyjskiego*', 'перевод с русского', 'a translation from Russian'],
      ['z *rosyjskimi* napisami', 'с русскими субтитрами', 'with Russian subtitles'],
      ['*rosyjskie* nazwiska', 'русские фамилии', 'Russian surnames'],
    ],
    [
      [
        'W polskim sklepie pierogi ruskie to nie są pierogi *rosyjskie*.',
        'В польском магазине pierogi ruskie – это не «русские вареники».',
        'In a Polish shop, pierogi ruskie are not Russian dumplings.',
      ],
      [
        'Mój *rosyjski* przydaje się w pracy, kiedy dzwonią klienci z Kazachstanu.',
        'Мой русский пригождается на работе, когда звонят клиенты из Казахстана.',
        'My Russian comes in handy at work when clients ring from Kazakhstan.',
      ],
      [
        'Czy potrzebne jest tłumaczenie przysięgłe z *rosyjskiego*?',
        'Нужен ли присяжный перевод с русского?',
        'Do I need a sworn translation from Russian?',
      ],
    ],
    [
      ['akcent *rosyjski*', 'русский акцент', 'a Russian accent'],
      ['filologia *rosyjska*', 'русская филология', 'Russian studies'],
    ],
    [
      'Русский язык – język rosyjski: слово ruski о языке и людях звучит пренебрежительно. А pierogi ruskie – вареники с творогом и картошкой.',
      'Say język rosyjski: ruski sounds contemptuous of people and the language. Pierogi ruskie are dumplings with curd cheese and potato.',
    ]
  ),
  wojsko: page(
    [
      'Ludzie ze sprzętem, którzy mają bronić państwa.',
      'Люди и техника, призванные защищать государство.',
      'The people and equipment whose job is to defend a country.',
    ],
    [
      ['służyć w *wojsku*', 'служить в армии', 'to serve in the army'],
      ['iść do *wojska*', 'идти в армию', 'to join the army'],
      ['polskie *wojsko*', 'польская армия', 'the Polish army'],
      ['interesować się *wojskiem*', 'интересоваться армией', 'to be interested in the army'],
    ],
    [
      [
        'Dziadek rzadko opowiada o tym, jak było w *wojsku*.',
        'Дедушка редко рассказывает о том, как было в армии.',
        'Grandad rarely talks about what it was like in the army.',
      ],
      [
        'Na lekcji historii oglądaliśmy mundury polskiego *wojska* sprzed stu lat.',
        'На уроке истории мы рассматривали форму польской армии столетней давности.',
        'In history we looked at Polish army uniforms from a hundred years ago.',
      ],
      [
        'W mieście widać dziś *wojsko*, bo trwają ćwiczenia.',
        'Сегодня в городе военные: идут учения.',
        'There are soldiers in town today because of an exercise.',
      ],
    ],
    [
      ['*Wojsko* Polskie', 'Войско Польское', 'the Polish Armed Forces'],
      ['służba w *wojsku*', 'служба в армии', 'military service'],
    ],
    [
      '«Армия» в быту – обычно wojsko: w wojsku значит «в армии», do wojska – «в армию».',
      'The everyday word for the army is wojsko: w wojsku, do wojska.',
    ]
  ),
  udawać: page(
    [
      'Zachowywać się tak, żeby inni myśleli coś, co nie jest prawdą.',
      'Вести себя так, чтобы другие поверили в неправду.',
      'To behave so that others believe something that isn’t so.',
    ],
    [
      ['*udawać* chorego', 'притворяться больным', 'to pretend to be ill'],
      ['nie *udawaj*', 'не притворяйся', 'stop pretending'],
      ['*udawał*, że nie słyszy', 'он делал вид, что не слышит', 'he pretended not to hear'],
      ['*udajemy*, że nas nie ma', 'делаем вид, что нас нет дома', 'we pretend we’re not in'],
      ['*udawała* zdziwienie', 'она изображала удивление', 'she feigned surprise'],
    ],
    [
      [
        'Pan Rudek *udaje*, że śpi, żeby nie wynosić śmieci.',
        'Рудек притворяется спящим, чтобы не выносить мусор.',
        'Rudek pretends to be asleep so as not to take the rubbish out.',
      ],
      [
        'Nie musisz *udawać*, że ci smakuje.',
        'Не обязательно делать вид, что тебе вкусно.',
        'You don’t have to pretend you like it.',
      ],
      [
        'Na zebraniu wszyscy *udawali*, że rozumieją wykres.',
        'На собрании все делали вид, что понимают график.',
        'At the meeting everyone pretended to understand the chart.',
      ],
    ],
    [
      ['*udawać* Greka', 'прикидываться дурачком', 'to play dumb'],
      [
        '*udawać*, że nic się nie stało',
        'делать вид, что ничего не случилось',
        'to act as if nothing happened',
      ],
    ],
    [
      'Udawać – «притворяться», а udawać się – «получаться» или «отправляться»: udało mi się!',
      'Udawać is “to pretend”; udawać się is “to work out”: udało mi się!',
    ]
  ),
  niemożliwy: page(
    [
      'Taki, którego nie da się zrobić. O człowieku: nieznośny.',
      'То, что нельзя сделать. О человеке – невыносимый.',
      'Something that can’t be done. Of a person: impossible to put up with.',
    ],
    [
      ['to *niemożliwe*!', 'не может быть!', 'that can’t be true!'],
      ['rzecz *niemożliwa*', 'невозможная вещь', 'an impossible thing'],
      ['chcieć *niemożliwego*', 'хотеть невозможного', 'to ask for the impossible'],
      ['jesteś *niemożliwy*!', 'ты невозможный!', 'you’re impossible!'],
      ['w *niemożliwych* warunkach', 'в невыносимых условиях', 'in impossible conditions'],
    ],
    [
      [
        'Przy takim hałasie rozmowa jest po prostu *niemożliwa*.',
        'При таком шуме разговаривать просто невозможно.',
        'With noise like this, conversation is simply impossible.',
      ],
      [
        'Trzecia wygrana z rzędu? To *niemożliwe*, sprawdźmy te karty!',
        'Третий выигрыш подряд? Не может быть, давайте проверим карты!',
        'A third win in a row? That’s impossible, let’s check those cards!',
      ],
      [
        'Szef prosi o rzeczy *niemożliwe* i dodaje, że na wczoraj.',
        'Начальник просит невозможного и добавляет, что это нужно было вчера.',
        'The boss asks for the impossible and adds that it was due yesterday.',
      ],
    ],
    [
      ['prawie *niemożliwe*', 'почти невозможно', 'almost impossible'],
      ['wydawać się *niemożliwym*', 'казаться невозможным', 'to seem impossible'],
    ]
  ),
  póki: page(
    [
      'Przez cały czas, kiedy coś trwa. „Póki co” to „na razie”.',
      'Всё то время, пока что-то длится. А póki co – «пока что».',
      'For as long as something lasts. Póki co means “for the time being”.',
    ],
    [
      ['*póki* jest jasno', 'пока светло', 'while it’s still light'],
      ['*póki* nie wrócę', 'пока я не вернусь', 'until I get back'],
      [
        '*póki* co mieszkam u brata',
        'пока что я живу у брата',
        'for now I’m living at my brother’s',
      ],
      ['korzystaj, *póki* możesz', 'пользуйся, пока можешь', 'make use of it while you can'],
      ['*póki* pamiętam', 'пока не забыл', 'while I remember'],
    ],
    [
      [
        'Chodźmy na spacer, *póki* nie pada.',
        'Пойдём гулять, пока нет дождя.',
        'Let’s go for a walk while it isn’t raining.',
      ],
      [
        '*Póki* pamiętam: w piątek nie będzie ciepłej wody.',
        'Пока не забыла: в пятницу не будет горячей воды.',
        'While I remember: there’ll be no hot water on Friday.',
      ],
      [
        '*Póki* dzieci śpią, można zjeść czekoladę bez świadków.',
        'Пока дети спят, можно съесть шоколадку без свидетелей.',
        'While the children are asleep, you can eat chocolate without witnesses.',
      ],
    ],
    [
      ['*póki* się da', 'пока можно', 'for as long as one can'],
      ['*póki* czas', 'пока есть время', 'while there’s still time'],
    ],
    [
      'Póki nie… – «пока не»: póki nie zjesz. Прощальное «пока!» – это pa! или cześć!',
      'With nie it means “until”: póki nie wrócę, until I get back.',
    ]
  ),
  planeta: page(
    [
      'Wielkie ciało w kosmosie, które krąży wokół gwiazdy, tak jak Ziemia.',
      'Большое небесное тело, которое вращается вокруг звезды, как Земля.',
      'A large body in space that circles a star, like the Earth.',
    ],
    [
      ['nasza *planeta*', 'наша планета', 'our planet'],
      ['życie na innej *planecie*', 'жизнь на другой планете', 'life on another planet'],
      ['dbać o *planetę*', 'заботиться о планете', 'to look after the planet'],
      ['osiem *planet*', 'восемь планет', 'eight planets'],
      ['odległe *planety*', 'далёкие планеты', 'distant planets'],
    ],
    [
      [
        'Ziemia to trzecia *planeta* od Słońca.',
        'Земля – третья планета от Солнца.',
        'The Earth is the third planet from the Sun.',
      ],
      [
        'Segregując śmieci, trochę pomagamy *planecie*.',
        'Сортируя мусор, мы немного помогаем планете.',
        'By sorting rubbish we help the planet a little.',
      ],
      [
        'Profesor tak się zamyślił, jakby był na innej *planecie*.',
        'Профессор так задумался, будто он на другой планете.',
        'The professor was so lost in thought he might have been on another planet.',
      ],
    ],
    [
      ['z innej *planety*', 'с другой планеты, не от мира сего', 'from another planet'],
      ['układ *planet*', 'расположение планет', 'the alignment of the planets'],
    ]
  ),
  wieść: page(
    [
      'Nowa wiadomość, którą ludzie sobie przekazują. Brzmi trochę książkowo.',
      'Новость, которую передают друг другу. Слово немного книжное.',
      'A piece of news passed from person to person. Slightly literary.',
    ],
    [
      ['radosna *wieść*', 'радостная весть', 'joyful news'],
      ['na *wieść* o tym', 'при известии об этом', 'on hearing the news'],
      ['podzielić się dobrą *wieścią*', 'поделиться хорошей новостью', 'to share some good news'],
      ['*wieści* z domu', 'новости из дома', 'news from home'],
      ['czekać na *wieści*', 'ждать вестей', 'to wait for news'],
    ],
    [
      [
        'Jakie *wieści* od brata, znalazł już mieszkanie?',
        'Какие новости от брата, он уже нашёл квартиру?',
        'Any news from your brother, has he found a flat yet?',
      ],
      [
        'Na *wieść* o wolnym piątku nawet drukarka zaczęła działać.',
        'При известии о свободной пятнице даже принтер заработал.',
        'At the news of a free Friday even the printer started working.',
      ],
      [
        'Mam dwie *wieści*: dobrą i tę o rachunku za prąd.',
        'У меня две новости: хорошая и про счёт за электричество.',
        'I have two bits of news: a good one and the one about the electricity bill.',
      ],
    ],
    [
      ['*wieść* niesie', 'ходят слухи', 'rumour has it'],
      ['przepaść bez *wieści*', 'пропасть без вести', 'to vanish without trace'],
    ],
    [
      'Wieść – это ещё и глагол «вести»: wieść spokojne życie – вести спокойную жизнь.',
      'Wieść is also a verb, “to lead”: wieść spokojne życie.',
    ]
  ),
  łatwy: page(
    [
      'Taki, który nie wymaga dużo wysiłku.',
      'Такой, который не требует больших усилий.',
      'Not needing much effort.',
    ],
    [
      ['*łatwe* zadanie', 'лёгкое задание', 'an easy task'],
      ['to nie była *łatwa* decyzja', 'это было непростое решение', 'it wasn’t an easy decision'],
      ['w *łatwy* sposób', 'простым способом', 'in an easy way'],
      ['*łatwiejszy* test', 'тест полегче', 'an easier test'],
      ['z *łatwymi* pytaniami', 'с лёгкими вопросами', 'with easy questions'],
    ],
    [
      [
        'Polska ortografia nie jest *łatwa*, ale da się ją oswoić.',
        'Польская орфография непроста, но к ней можно привыкнуть.',
        'Polish spelling isn’t easy, but you can get used to it.',
      ],
      [
        'Nie ma *łatwej* odpowiedzi na pytanie, co dziś na obiad.',
        'На вопрос, что сегодня на обед, нет простого ответа.',
        'There is no easy answer to what’s for dinner tonight.',
      ],
      [
        'Dla Teodora skręcenie szafy to *łatwa* sprawa.',
        'Для Теодора собрать шкаф – пара пустяков.',
        'For Teodor putting a wardrobe together is an easy job.',
      ],
    ],
    [
      ['*łatwy* w obsłudze', 'простой в использовании', 'easy to use'],
      ['*łatwy* do zapamiętania', 'легко запоминающийся', 'easy to remember'],
    ],
    [
      'Лёгкий по весу – lekki, нетрудный – łatwy: lekka torba, łatwy test.',
      'Light in weight is lekki; easy is łatwy.',
    ]
  ),
  niemiecki: page(
    [
      'Związany z Niemcami albo z językiem, którym tam się mówi.',
      'Связанный с Германией или с немецким языком.',
      'To do with Germany or the German language.',
    ],
    [
      ['język *niemiecki*', 'немецкий язык', 'the German language'],
      ['*niemiecka* firma', 'немецкая фирма', 'a German company'],
      [
        'po *niemieckiej* stronie granicy',
        'на немецкой стороне границы',
        'on the German side of the border',
      ],
      ['uczyć się *niemieckiego*', 'учить немецкий', 'to learn German'],
      ['*niemieckie* miasta', 'немецкие города', 'German towns'],
    ],
    [
      [
        'Czy ktoś tu mówi po niemiecku? Mam *niemieckiego* turystę przy okienku.',
        'Здесь кто-нибудь говорит по-немецки? У меня у окошка турист из Германии.',
        'Does anyone here speak German? I’ve got a German tourist at the counter.',
      ],
      [
        'Na lekcji *niemieckiego* uczymy się kupować bilet na pociąg.',
        'На уроке немецкого мы учимся покупать билет на поезд.',
        'In German class we’re learning to buy a train ticket.',
      ],
      [
        'Kupiliśmy używane *niemieckie* auto, które bardzo lubi mechaników.',
        'Мы купили подержанную немецкую машину, которая очень любит механиков.',
        'We bought a used German car that is very fond of mechanics.',
      ],
    ],
    [
      ['filologia *niemiecka*', 'немецкая филология', 'German studies'],
      ['owczarek *niemiecki*', 'немецкая овчарка', 'a German shepherd'],
    ]
  ),
  powstrzymać: page(
    [
      'Nie pozwolić czemuś się stać. „Powstrzymać się” to nie zrobić, choć się chce.',
      'Не дать чему-то случиться. А powstrzymać się – удержаться самому.',
      'To stop something from happening. Powstrzymać się means to stop yourself.',
    ],
    [
      ['*powstrzymać* łzy', 'сдержать слёзы', 'to hold back tears'],
      ['nic go nie *powstrzyma*', 'его ничто не остановит', 'nothing will stop him'],
      [
        '*powstrzymaj* się od komentarzy',
        'воздержись от комментариев',
        'keep your comments to yourself',
      ],
      [
        'ledwo *powstrzymywała* śmiech',
        'она едва сдерживала смех',
        'she could barely keep from laughing',
      ],
      ['nie *powstrzymaliśmy* się', 'мы не удержались', 'we couldn’t resist'],
    ],
    [
      [
        'Nie mogłam się *powstrzymać* i kupiłam trzecią doniczkę.',
        'Я не удержалась и купила третий горшок.',
        'I couldn’t help myself and bought a third flowerpot.',
      ],
      [
        'Strażacy *powstrzymali* wodę workami z piaskiem.',
        'Пожарные остановили воду мешками с песком.',
        'The firefighters held back the water with sandbags.',
      ],
      [
        'Deszcz nie *powstrzyma* Karoliny przed porannym bieganiem.',
        'Дождь не удержит Каролину от утренней пробежки.',
        'Rain won’t stop Karolina going for her morning run.',
      ],
    ],
    [
      ['*powstrzymać* się od', 'воздержаться от', 'to refrain from'],
      [
        '*powstrzymać* kogoś przed błędem',
        'удержать кого-то от ошибки',
        'to stop somebody making a mistake',
      ],
    ],
    [
      'Удержаться от чего-то – powstrzymać się od или przed: od śmiechu, przed zakupem. Без się – остановить другого.',
      'With się it takes od or przed: od śmiechu, przed zakupem.',
    ]
  ),
  tajemnica: page(
    [
      'Coś, o czym inni nie wiedzą i nie powinni się dowiedzieć, albo zagadka.',
      'То, чего другие не знают и не должны узнать, либо загадка.',
      'Something others don’t know and shouldn’t find out, or a mystery.',
    ],
    [
      ['zdradzić *tajemnicę*', 'выдать секрет', 'to give away a secret'],
      ['w *tajemnicy* przed szefem', 'в тайне от начальника', 'without the boss knowing'],
      ['to żadna *tajemnica*', 'это не секрет', 'it’s no secret'],
      [
        'nie ma między nami *tajemnic*',
        'у нас нет секретов друг от друга',
        'we have no secrets from each other',
      ],
      ['otoczony *tajemnicą*', 'окутанный тайной', 'shrouded in mystery'],
    ],
    [
      [
        'Lekarza obowiązuje *tajemnica* zawodowa.',
        'Врач обязан соблюдать врачебную тайну.',
        'A doctor is bound by professional secrecy.',
      ],
      [
        'Powiem ci coś w *tajemnicy*, ale nie rób takiej miny.',
        'Скажу тебе кое-что по секрету, только не делай такое лицо.',
        'I’ll tell you something in confidence, just don’t pull that face.',
      ],
      [
        'Dla mnie *tajemnicą* jest, gdzie znikają wszystkie długopisy.',
        'Для меня загадка, куда пропадают все ручки.',
        'Where all the pens disappear to is a mystery to me.',
      ],
    ],
    [
      ['dochować *tajemnicy*', 'сохранить тайну', 'to keep a secret'],
      ['słodka *tajemnica*', 'маленький секрет', 'a sweet little secret'],
    ],
    [
      'По секрету – w tajemnicy или w sekrecie, а не «по тайне»: powiem ci w tajemnicy.',
      '“In confidence” is w tajemnicy or w sekrecie.',
    ]
  ),
  stwierdzić: page(
    [
      'Powiedzieć coś z przekonaniem, często po sprawdzeniu.',
      'Сказать что-то уверенно, обычно после того, как проверил.',
      'To say something with certainty, often after checking.',
    ],
    [
      ['lekarz *stwierdził* anginę', 'врач определил ангину', 'the doctor diagnosed tonsillitis'],
      ['muszę *stwierdzić*, że…', 'должен признать, что…', 'I have to say that…'],
      [
        '*stwierdziła*, że ma dość',
        'она заявила, что с неё хватит',
        'she declared she’d had enough',
      ],
      ['*stwierdzam* z radością', 'с радостью констатирую', 'I’m happy to report'],
      [
        'ekspert *stwierdzi*, czy to oryginał',
        'эксперт определит, подлинник ли это',
        'an expert will establish whether it’s genuine',
      ],
    ],
    [
      [
        'Kontroler *stwierdził*, że mój bilet nie został skasowany.',
        'Контролёр установил, что мой билет не прокомпостирован.',
        'The inspector found that my ticket hadn’t been validated.',
      ],
      [
        'Szarlotka spróbowała sosu i *stwierdziła*, że brakuje soli.',
        'Шарлотка попробовала соус и заключила, что не хватает соли.',
        'Szarlotka tasted the sauce and concluded that it needed salt.',
      ],
      [
        'Trudno *stwierdzić*, kto ma rację, skoro obaj krzyczą.',
        'Трудно сказать, кто прав, когда оба кричат.',
        'It’s hard to say who’s right when both are shouting.',
      ],
    ],
    [
      ['można *stwierdzić*', 'можно констатировать', 'one may say'],
      ['*stwierdzić* fakt', 'констатировать факт', 'to state a fact'],
    ],
    [
      '«Утвердить» документ – zatwierdzić, «утверждать, что…» – twierdzić. А stwierdzić – установить или прийти к выводу.',
      'To approve a document is zatwierdzić, to claim is twierdzić; stwierdzić is to find or conclude.',
    ]
  ),
  radio: page(
    [
      'Urządzenie albo stacja, której się słucha.',
      'Приёмник или радиостанция, которую слушают.',
      'The set or the station you listen to.',
    ],
    [
      ['włącz *radio*', 'включи радио', 'switch the radio on'],
      ['budzik z *radiem*', 'будильник с радио', 'a clock radio'],
      ['pracuję w *radiu*', 'я работаю на радио', 'I work in radio'],
      ['audycja w *radiu*', 'передача на радио', 'a radio programme'],
      ['słucham *radia* w pracy', 'я слушаю радио на работе', 'I listen to the radio at work'],
    ],
    [
      [
        'Karolina pracuje w *radiu* i nawet w domu mówi jak na antenie.',
        'Каролина работает на радио и даже дома говорит как в эфире.',
        'Karolina works in radio and talks as if on air even at home.',
      ],
      [
        'W *radiu* mówili, że jutro będzie ślisko.',
        'По радио передавали, что завтра будет скользко.',
        'They said on the radio it will be icy tomorrow.',
      ],
      [
        'Czy możesz przyciszyć *radio*? Próbuję myśleć.',
        'Сделай, пожалуйста, радио потише. Я пытаюсь думать.',
        'Could you turn the radio down? I’m trying to think.',
      ],
    ],
    [
      ['słuchać *radia*', 'слушать радио', 'to listen to the radio'],
      ['w *radiu*', 'по радио', 'on the radio'],
    ],
    [
      'Склоняется, в отличие от русского: słucham radia, w radiu. «По радио» – w radiu.',
      'It changes its form: słucham radia, w radiu.',
    ]
  ),
  weekend: page(
    [
      'Sobota z niedzielą, czas bez pracy dla wielu ludzi.',
      'Суббота с воскресеньем, для многих – дни без работы.',
      'Saturday and Sunday, time off for many people.',
    ],
    [
      ['w *weekend*', 'на выходных', 'at the weekend'],
      ['długi *weekend*', 'длинные выходные', 'a long weekend'],
      ['miłego *weekendu*!', 'хороших выходных!', 'have a nice weekend!'],
      ['przed *weekendem*', 'перед выходными', 'before the weekend'],
      ['rozmowa o *weekendzie*', 'разговор о выходных', 'talk about the weekend'],
    ],
    [
      [
        'Co robisz w *weekend*? Może pójdziemy na targ staroci?',
        'Что делаешь на выходных? Может, сходим на блошиный рынок?',
        'What are you doing at the weekend? Shall we go to the flea market?',
      ],
      [
        'Na długi *weekend* majowy cała Polska wyjeżdża w tym samym kierunku.',
        'На майские праздники вся Польша уезжает в одном направлении.',
        'For the long May weekend the whole of Poland drives off in the same direction.',
      ],
      [
        'Po *weekendzie* oddzwonię, teraz leżę i nie istnieję.',
        'После выходных перезвоню, а сейчас я лежу и не существую.',
        'I’ll call you back after the weekend; right now I’m lying down and don’t exist.',
      ],
    ],
    [
      ['na *weekend*', 'на выходные', 'for the weekend'],
      ['udany *weekend*', 'удачные выходные', 'a good weekend'],
    ],
    [
      'На выходных – w weekend с винительным, не „na weekendzie”. Na weekend – «на выходные» (куда-то).',
      'At the weekend is w weekend.',
    ]
  ),
  pragnąć: page(
    [
      'Bardzo czegoś chcieć. Brzmi uroczyście, bardziej niż „chcieć”.',
      'Очень сильно чего-то хотеть. Звучит торжественнее, чем chcieć.',
      'To want something very much. More solemn than chcieć.',
    ],
    [
      ['*pragnę* spokoju', 'я жажду покоя', 'I long for some peace'],
      ['czego jeszcze można *pragnąć*?', 'чего ещё желать?', 'what more could you want?'],
      ['*pragnęła* dziecka', 'она очень хотела ребёнка', 'she longed for a child'],
      ['*pragniemy* podziękować', 'мы хотим поблагодарить', 'we wish to thank'],
      ['oni *pragną* zmian', 'они жаждут перемен', 'they long for change'],
    ],
    [
      [
        '*Pragniemy* serdecznie zaprosić państwa na nasz koncert.',
        'Мы хотим сердечно пригласить вас на наш концерт.',
        'We would like to cordially invite you to our concert.',
      ],
      [
        'Po dziesięciu godzinach w pociągu *pragnąłem* już tylko łóżka.',
        'После десяти часов в поезде я мечтал только о кровати.',
        'After ten hours on the train all I wanted was a bed.',
      ],
      [
        'Pies patrzy na kiełbasę i widać, że niczego bardziej nie *pragnie*.',
        'Пёс смотрит на колбасу, и видно, что ничего сильнее он не желает.',
        'The dog is gazing at the sausage and clearly desires nothing more.',
      ],
    ],
    [
      ['gorąco *pragnąć*', 'страстно желать', 'to long for dearly'],
      ['*pragnąć* szczęścia', 'желать счастья', 'to long for happiness'],
    ],
    [
      'Чего хотеть – родительный: pragnę spokoju, а не „pragnę spokój”.',
      'It takes the genitive: pragnę spokoju.',
    ]
  ),
  wojskowy: page(
    [
      'Związany z wojskiem. „Wojskowy” to też żołnierz.',
      'Связанный с армией. А wojskowy как существительное – военный.',
      'To do with the army. As a noun, a serviceman.',
    ],
    [
      ['*wojskowy* samolot', 'военный самолёт', 'a military plane'],
      ['służba *wojskowa*', 'военная служба', 'military service'],
      ['ćwiczenia *wojskowe*', 'военные учения', 'a military exercise'],
      ['w *wojskowym* szpitalu', 'в военном госпитале', 'in a military hospital'],
      ['parada *wojskowych* pojazdów', 'парад военной техники', 'a parade of military vehicles'],
    ],
    [
      [
        'W muzeum *wojskowym* dzieciom najbardziej podobał się stary czołg.',
        'В военном музее детям больше всего понравился старый танк.',
        'At the military museum the children liked the old tank best.',
      ],
      [
        'Nad miastem przeleciały dziś *wojskowe* helikoptery.',
        'Сегодня над городом пролетели военные вертолёты.',
        'Military helicopters flew over the town today.',
      ],
      [
        'Teodor ma *wojskowy* porządek w szufladzie ze sztućcami.',
        'У Теодора в ящике с приборами армейский порядок.',
        'Teodor keeps military order in his cutlery drawer.',
      ],
    ],
    [
      ['baza *wojskowa*', 'военная база', 'a military base'],
      ['orkiestra *wojskowa*', 'военный оркестр', 'a military band'],
    ]
  ),
  wejście: page(
    [
      'Miejsce, którędy się wchodzi, albo sama czynność wchodzenia.',
      'Место, через которое входят, или само действие.',
      'The place you go in by, or the act of going in.',
    ],
    [
      ['główne *wejście*', 'главный вход', 'the main entrance'],
      ['czekam przy *wejściu*', 'жду у входа', 'I’m waiting at the entrance'],
      ['bilet uprawnia do *wejścia*', 'билет даёт право на вход', 'the ticket admits you'],
      ['przed *wejściem*', 'перед входом', 'in front of the entrance'],
      ['dwa *wejścia*', 'два входа', 'two entrances'],
    ],
    [
      [
        'Spotkajmy się przy *wejściu* na dworzec o piątej.',
        'Встретимся у входа на вокзал в пять.',
        'Let’s meet at the station entrance at five.',
      ],
      [
        '*Wejście* na wieżę kosztuje dziesięć złotych i resztkę tchu.',
        'Подъём на башню стоит десять злотых и последних сил.',
        'Going up the tower costs ten zlotys and the last of your breath.',
      ],
      [
        'Przed *wejściem* proszę wytrzeć buty.',
        'Перед входом вытирайте, пожалуйста, ноги.',
        'Please wipe your shoes before coming in.',
      ],
    ],
    [
      ['*wejście* wolne', 'вход свободный', 'free admission'],
      ['*wejście* smoka', 'эффектное появление', 'a grand entrance'],
    ]
  ),
  profesor: page(
    [
      'Najwyższy tytuł naukowy. Uczniowie liceum mówią tak też do nauczycieli.',
      'Высшее учёное звание. В лицее так обращаются и к учителям.',
      'The highest academic title. Secondary pupils also call teachers this.',
    ],
    [
      ['pan *profesor*', 'господин профессор', 'Professor'],
      ['gabinet *profesora*', 'кабинет профессора', 'the professor’s office'],
      ['zapytaj *profesora*', 'спроси профессора', 'ask the professor'],
      ['rozmowa z *profesorem*', 'разговор с профессором', 'a talk with the professor'],
      ['*profesorowie* uczelni', 'профессора вуза', 'the university’s professors'],
    ],
    [
      [
        '*Profesor* przyjmuje studentów w czwartki od dziesiątej.',
        'Профессор принимает студентов по четвергам с десяти.',
        'The professor sees students on Thursdays from ten.',
      ],
      [
        'Przepraszam, panie *profesorze*, ale to nie jest pana sala.',
        'Простите, профессор, но это не ваша аудитория.',
        'Excuse me, Professor, but this isn’t your room.',
      ],
      [
        '*Profesorowi* zniknął parasol, choć na dworze nawet nie pada.',
        'У профессора пропал зонт, хотя на улице даже дождя нет.',
        'The professor’s umbrella has vanished, although it isn’t even raining.',
      ],
    ],
    [
      ['*profesor* uniwersytetu', 'профессор университета', 'a university professor'],
      ['tytuł *profesora*', 'звание профессора', 'the title of professor'],
    ],
    [
      'В лицее к учителю обращаются panie profesorze, хотя никакой он не профессор.',
      'In a liceum pupils address teachers as panie profesorze.',
    ]
  ),
  odnaleźć: page(
    [
      'Znaleźć coś lub kogoś po dłuższym szukaniu. „Odnaleźć się” to też poczuć się u siebie.',
      'Найти после долгих поисков. А odnaleźć się – ещё и освоиться.',
      'To find after a long search. Odnaleźć się also means to find your feet.',
    ],
    [
      ['trudno *odnaleźć* drogę', 'трудно отыскать дорогу', 'it’s hard to find the way'],
      ['pies się *odnalazł*', 'собака нашлась', 'the dog has turned up'],
      ['*odnajdę* to zdjęcie', 'я отыщу эту фотографию', 'I’ll track that photo down'],
      [
        '*odnaleźli* się po latach',
        'они нашли друг друга спустя годы',
        'they found each other years later',
      ],
      [
        'szybko się *odnalazła* w pracy',
        'она быстро освоилась на работе',
        'she soon found her feet at work',
      ],
    ],
    [
      [
        'Zgubiona walizka *odnalazła* się po tygodniu w innym kraju.',
        'Потерянный чемодан нашёлся через неделю в другой стране.',
        'The lost suitcase turned up a week later in another country.',
      ],
      [
        'Ratownicy *odnaleźli* turystów przed zmrokiem.',
        'Спасатели нашли туристов до темноты.',
        'The rescuers found the hikers before dark.',
      ],
      [
        'Trudno mi się *odnaleźć* w nowym systemie kasowym.',
        'Мне трудно освоиться в новой кассовой системе.',
        'I’m finding it hard to get to grips with the new till system.',
      ],
    ],
    [
      ['*odnaleźć* spokój', 'обрести покой', 'to find peace'],
      ['*odnaleźć* się w nowym miejscu', 'освоиться на новом месте', 'to settle into a new place'],
    ]
  ),
  ryba: page(
    [
      'Zwierzę żyjące w wodzie, a także potrawa z niego.',
      'Животное, живущее в воде, и блюдо из него.',
      'An animal that lives in water, and the food made from it.',
    ],
    [
      ['świeża *ryba*', 'свежая рыба', 'fresh fish'],
      ['smażalnia *ryb*', 'кафе с жареной рыбой', 'a fried fish bar'],
      ['idę na *ryby*', 'иду на рыбалку', 'I’m going fishing'],
      ['danie z *rybą*', 'блюдо с рыбой', 'a fish dish'],
      ['nie jadam *ryb*', 'я не ем рыбу', 'I don’t eat fish'],
    ],
    [
      [
        'W piątek na obiad jest u nas *ryba* z ziemniakami.',
        'По пятницам у нас на обед рыба с картошкой.',
        'On Fridays we have fish and potatoes for lunch.',
      ],
      [
        'Czuję się w nowej pracy jak *ryba* w wodzie.',
        'На новой работе я чувствую себя как рыба в воде.',
        'I feel like a fish in water in my new job.',
      ],
      [
        'Dziadek wraca z *ryb* bez ryb, za to wyspany.',
        'Дедушка возвращается с рыбалки без рыбы, зато выспавшись.',
        'Grandad comes back from fishing with no fish but well rested.',
      ],
    ],
    [
      ['*ryba* po grecku', 'рыба по-гречески (с овощами)', 'fish in vegetable sauce'],
      ['gruba *ryba*', 'важная шишка', 'a big shot'],
    ]
  ),
  ów: page(
    [
      'Książkowo: tamten, o którym była mowa. Często w wyrażeniu „w owym czasie”.',
      'Книжное «тот, о котором шла речь». Часто в выражении w owym czasie.',
      'A bookish “that one already mentioned”. Common in w owym czasie.',
    ],
    [
      ['*ów* człowiek', 'тот самый человек', 'that very man'],
      ['w *owym* czasie', 'в ту пору', 'at that time'],
      ['*owa* kobieta', 'та самая женщина', 'the woman in question'],
      ['od *owego* czasu', 'с той поры', 'ever since'],
      ['to i *owo*', 'то да сё', 'this and that'],
    ],
    [
      [
        '*Owa* tajemnicza paczka okazała się zamówionym przeze mnie dywanikiem.',
        'Та самая таинственная посылка оказалась заказанным мной ковриком.',
        'The mysterious parcel in question turned out to be a rug I had ordered.',
      ],
      [
        'Profesor mówi „*ów* problem”, kiedy nie pamięta, o co chodziło.',
        'Профессор говорит «означенная проблема», когда не помнит, о чём речь.',
        'The professor says “the said problem” when he can’t remember what it was.',
      ],
      [
        'Pamiętam *ową* zimę, gdy śnieg sięgał okien.',
        'Помню ту зиму, когда снег доходил до окон.',
        'I remember that winter when the snow reached the windows.',
      ],
    ],
    [
      ['w *owych* czasach', 'в те времена', 'in those days'],
      ['ten i *ów*', 'кое-кто', 'one or two people'],
    ]
  ),
  dobranoc: page(
    [
      'Tak się żegnamy wieczorem, przed snem.',
      'Так прощаются вечером, перед сном.',
      'What you say when parting at night, before sleep.',
    ],
    [
      ['*dobranoc*, kochanie', 'спокойной ночи, милый', 'good night, darling'],
      ['*dobranoc*, do jutra', 'спокойной ночи, до завтра', 'good night, see you tomorrow'],
      ['bajka na *dobranoc*', 'сказка на ночь', 'a bedtime story'],
      ['*dobranoc* wszystkim', 'всем спокойной ночи', 'good night, everyone'],
    ],
    [
      [
        '*Dobranoc*, śpij dobrze i nie myśl o jutrzejszym zebraniu.',
        'Спокойной ночи, спи крепко и не думай о завтрашнем собрании.',
        'Good night, sleep well and don’t think about tomorrow’s meeting.',
      ],
      [
        'Dzieci proszą o czwartą bajkę na *dobranoc*.',
        'Дети просят четвёртую сказку на ночь.',
        'The children are asking for a fourth bedtime story.',
      ],
      [
        'Sąsiad mówi *dobranoc* i zaczyna wiercić.',
        'Сосед желает спокойной ночи и начинает сверлить.',
        'The neighbour says good night and starts drilling.',
      ],
    ],
    [
      ['na *dobranoc*', 'на ночь', 'before bed'],
      ['powiedzieć *dobranoc*', 'пожелать спокойной ночи', 'to say good night'],
    ]
  ),
};
