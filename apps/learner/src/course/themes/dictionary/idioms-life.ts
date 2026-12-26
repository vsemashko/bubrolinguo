import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'bułka z masłem': page(
    [
      'Coś bardzo łatwego, z czym każdy sobie poradzi.',
      'Дело настолько лёгкое, что справится кто угодно.',
      'Something so easy that anybody could manage it.',
    ],
    [
      ['to *bułka z masłem*', 'это проще простого', 'it’s a piece of cake'],
      ['dla niej to *bułka z masłem*', 'для неё это пара пустяков', 'for her it’s a piece of cake'],
      [
        'ten egzamin to nie *bułka z masłem*',
        'этот экзамен не так-то прост',
        'this exam is no picnic',
      ],
      [
        'reszta to już *bułka z masłem*',
        'остальное уже пара пустяков',
        'the rest is plain sailing',
      ],
      ['spokojnie, *bułka z masłem*', 'спокойно, проще простого', 'relax, it’s easy as pie'],
    ],
    [
      [
        'Po tym kursie rozmowa z urzędnikiem to dla mnie *bułka z masłem*.',
        'После этого курса поговорить с чиновником для меня проще простого.',
        'After this course, talking to an official is a piece of cake for me.',
      ],
      [
        'Złożenie szafy to *bułka z masłem*, o ile nikt nie pyta, dlaczego zostały cztery śrubki.',
        'Собрать шкаф – пара пустяков, если никто не спрашивает, почему осталось четыре винтика.',
        'Putting a wardrobe together is a piece of cake, as long as nobody asks why there are four screws left.',
      ],
      [
        'Dla Bociany zaśpiewać przed tysiącem ludzi to *bułka z masłem*, ale zamówić pizzę przez telefon już nie.',
        'Для Бочаны спеть перед тысячей человек – пара пустяков, а вот заказать пиццу по телефону – уже нет.',
        'For Bociana, singing to a thousand people is a piece of cake, but ordering a pizza by phone isn’t.',
      ],
    ],
    [
      ['to była *bułka z masłem*', 'это было проще простого', 'it was a piece of cake'],
      ['po prostu *bułka z masłem*', 'просто пара пустяков', 'simply a piece of cake'],
    ],
    [
      'Дословно «булка с маслом». Говорят только о лёгком деле и среди своих, а не в официальном письме.',
      'Literally “a roll with butter”. It’s colloquial and only about easy tasks, so it doesn’t belong in a formal letter.',
    ]
  ),
  'trzymać kciuki': page(
    [
      'Życzyć komuś z całego serca, żeby mu się udało.',
      'От души желать кому-то удачи и переживать за него.',
      'To hope very much that things go well for somebody.',
    ],
    [
      ['*trzymam kciuki*!', 'держу кулачки!', 'I’ll keep my fingers crossed!'],
      ['*trzymaj za mnie kciuki*', 'подержи за меня кулачки', 'keep your fingers crossed for me'],
      ['wszyscy *trzymali kciuki*', 'все держали кулачки', 'everybody had their fingers crossed'],
      [
        'będę *trzymać kciuki* za ciebie',
        'буду держать за тебя кулачки',
        'I’ll be keeping my fingers crossed for you',
      ],
      [
        '*trzymajcie kciuki* za naszą drużynę',
        'держите кулачки за нашу команду',
        'keep your fingers crossed for our team',
      ],
    ],
    [
      [
        'Jutro mam rozmowę o pracę, więc *trzymaj kciuki* od dziesiątej.',
        'Завтра у меня собеседование, так что держи кулачки с десяти.',
        'I’ve got a job interview tomorrow, so keep your fingers crossed from ten o’clock.',
      ],
      [
        'Dziękuję, że *trzymaliście kciuki*: dostałam to stypendium!',
        'Спасибо, что держали кулачки: мне дали эту стипендию!',
        'Thanks for keeping your fingers crossed: I got the scholarship!',
      ],
      [
        'Szarlotka tak mocno *trzymała kciuki* za ciasto w piekarniku, że przypaliła zupę.',
        'Шарлотка так усердно держала кулачки за пирог в духовке, что у неё подгорел суп.',
        'Szarlotka kept her fingers crossed so hard for the cake in the oven that she burnt the soup.',
      ],
    ],
    [
      [
        '*trzymać kciuki* za przyjaciela',
        'держать кулачки за друга',
        'to keep your fingers crossed for a friend',
      ],
      [
        'mocno *trzymać kciuki*',
        'изо всех сил держать кулачки',
        'to keep your fingers tightly crossed',
      ],
    ],
    [
      'Дословно «держать большие пальцы»: их прячут в кулак. За кого? – za и винительный: trzymam kciuki za ciebie.',
      'Literally “to hold your thumbs”: Poles tuck them into their fists. Then za with the accusative: trzymam kciuki za ciebie.',
    ]
  ),
  'robić z igły widły': page(
    [
      'Robić wielki problem z drobnej sprawy.',
      'Раздувать из пустяка большую проблему.',
      'To turn a tiny thing into a huge problem.',
    ],
    [
      [
        'znowu *robisz z igły widły*',
        'ты опять делаешь из мухи слона',
        'you’re making a mountain out of a molehill again',
      ],
      [
        'nie *rób z igły wideł*',
        'не делай из мухи слона',
        'don’t make a mountain out of a molehill',
      ],
      ['po co *robić z igły widły*?', 'зачем делать из мухи слона?', 'why make such a fuss?'],
      [
        'gazety *robiły z igły widły*',
        'газеты делали из мухи слона',
        'the papers were blowing it out of all proportion',
      ],
      [
        'oni zawsze *robią z igły widły*',
        'они вечно делают из мухи слона',
        'they always blow things out of proportion',
      ],
    ],
    [
      [
        'To tylko mała rysa na drzwiach, nie *róbmy z igły wideł*.',
        'Это всего лишь царапинка на двери, не будем делать из мухи слона.',
        'It’s only a little scratch on the door, let’s not make a mountain out of a molehill.',
      ],
      [
        'Syn dostał jedną trójkę, a rodzice od razu *robią z igły widły*.',
        'Сын получил одну тройку, а родители сразу делают из мухи слона.',
        'Their son got one C, and his parents are already making a mountain out of a molehill.',
      ],
      [
        'Bociana kichnęła dwa razy i odwołała koncert. Kto tu *robi z igły widły*?',
        'Бочана два раза чихнула и отменила концерт. Кто тут делает из мухи слона?',
        'Bociana sneezed twice and cancelled the concert. Who’s making a mountain out of a molehill here?',
      ],
    ],
    [
      [
        'zawsze *robić z igły widły*',
        'вечно делать из мухи слона',
        'to always make a fuss about nothing',
      ],
      [
        'niepotrzebnie *robić z igły widły*',
        'зря делать из мухи слона',
        'to make a fuss for no reason',
      ],
    ],
    [
      'Дословно «делать из иголки вилы»: widły – это вилы, а вилка – widelec. После nie – родительный: nie rób z igły wideł.',
      'Literally “to make a pitchfork out of a needle”. After nie it turns into the genitive: nie rób z igły wideł.',
    ]
  ),
  'owijać w bawełnę': page(
    [
      'Mówić długo i niejasno, byle tylko nie powiedzieć czegoś wprost.',
      'Говорить туманно и намёками, лишь бы не сказать прямо.',
      'To talk at length and in hints so as not to say something outright.',
    ],
    [
      ['nie *owijaj w bawełnę*', 'не ходи вокруг да около', 'stop beating about the bush'],
      ['nie będę *owijać w bawełnę*', 'скажу прямо', 'I won’t beat about the bush'],
      [
        'ona nigdy nie *owija w bawełnę*',
        'она всегда говорит без обиняков',
        'she never minces her words',
      ],
      [
        'długo *owijał w bawełnę*',
        'он долго ходил вокруг да около',
        'he beat about the bush for a long time',
      ],
      [
        'lekarka nie *owijała w bawełnę*',
        'врач сказала всё как есть',
        'the doctor didn’t mince her words',
      ],
    ],
    [
      [
        'Nie będę *owijać w bawełnę*: ten raport trzeba napisać od nowa.',
        'Скажу прямо: этот отчёт надо переписать с нуля.',
        'I won’t beat about the bush: this report has to be written again from scratch.',
      ],
      [
        'Trener nie *owijał w bawełnę* i powiedział, że najlepiej wychodzi mi siedzenie na ławce.',
        'Тренер не стал ходить вокруг да около и сказал, что лучше всего мне удаётся сидеть на скамейке.',
        'The coach didn’t mince his words and told me that what I do best is sitting on the bench.',
      ],
      [
        'Karolina *owijała w bawełnę* przez całą kolację, aż wreszcie poprosiła o pożyczkę.',
        'Каролина весь ужин ходила вокруг да около и наконец попросила одолжить ей денег.',
        'Karolina beat about the bush all through dinner and finally asked for a loan.',
      ],
    ],
    [
      [
        'przestać *owijać w bawełnę*',
        'перестать ходить вокруг да около',
        'to stop beating about the bush',
      ],
      [
        'powiedzieć coś, nie *owijając w bawełnę*',
        'сказать что-то без обиняков',
        'to say something without mincing your words',
      ],
    ],
    [
      'Дословно «заворачивать в хлопок». Почти всегда с nie: nie owijaj w bawełnę.',
      'Literally “to wrap in cotton”, but it isn’t the English cotton wool: nobody is being protected here. You mostly hear it with nie.',
    ]
  ),
  'wpaść jak śliwka w kompot': page(
    [
      'Nagle mieć kłopot, z którego trudno wyjść, często z własnej winy.',
      'Неожиданно угодить в неприятную историю, часто по своей же вине.',
      'To land suddenly in an awkward spot, often through your own fault.',
    ],
    [
      [
        'no to *wpadłem jak śliwka w kompot*',
        'ну всё, я влип',
        'well, I’ve got myself into a fine mess',
      ],
      ['*wpadła jak śliwka w kompot*', 'она здорово влипла', 'she’s really landed herself in it'],
      [
        'jeśli to podpiszesz, *wpadniesz jak śliwka w kompot*',
        'если это подпишешь, крупно влипнешь',
        'sign this and you’ll be in a right mess',
      ],
      ['łatwo *wpaść jak śliwka w kompot*', 'легко влипнуть', 'it’s easy to land yourself in it'],
    ],
    [
      [
        'Nie przeczytaliśmy umowy i *wpadliśmy jak śliwka w kompot*.',
        'Мы не прочитали договор и крупно влипли.',
        'We didn’t read the contract and got ourselves into a fine mess.',
      ],
      [
        'Pochwaliłem teściową za zupę, a gotował teść. *Wpadłem jak śliwka w kompot*.',
        'Я похвалил тёщу за суп, а варил его тесть. Ну я и влип.',
        'I praised my mother-in-law for the soup, but it was my father-in-law who had made it. I really put my foot in it.',
      ],
      [
        'Dzejson obiecał ostrzyc za darmo całą orkiestrę i *wpadł jak śliwka w kompot*.',
        'Джейсон пообещал бесплатно подстричь весь оркестр и крупно влип.',
        'Dzejson promised to cut the whole orchestra’s hair for free and got himself into a fine mess.',
      ],
    ],
    [
      [
        '*wpaść jak śliwka w kompot* przez własną głupotę',
        'влипнуть по собственной глупости',
        'to get into a mess through your own stupidity',
      ],
      [
        'znowu *wpaść jak śliwka w kompot*',
        'снова попасть впросак',
        'to land yourself in it again',
      ],
    ],
    [
      'Дословно «упасть, как слива в компот». Выражение шутливое: так говорят о неловкой истории, а не о настоящей беде.',
      'Literally “to fall in like a plum into compote”. It’s jocular: for an awkward situation, not for a real disaster.',
    ]
  ),
  'spaść z nieba': page(
    [
      'Pojawić się dokładnie wtedy, kiedy ktoś tego najbardziej potrzebuje.',
      'Появиться ровно тогда, когда нужнее всего.',
      'To turn up just when somebody needs it most.',
    ],
    [
      ['*spadłeś mi z nieba*!', 'тебя мне само небо послало!', 'you’re a godsend!'],
      [
        'ta praca *spadła mi z nieba*',
        'эта работа подвернулась как нельзя кстати',
        'this job came as a godsend',
      ],
      ['pieniądze nie *spadają z nieba*', 'деньги с неба не падают', 'money doesn’t grow on trees'],
      [
        'nic samo nie *spadnie z nieba*',
        'ничего само с неба не упадёт',
        'nothing will just fall into your lap',
      ],
      [
        'ta pomoc *spadła z nieba*',
        'эта помощь пришла как нельзя кстати',
        'that help was a godsend',
      ],
    ],
    [
      [
        'Właśnie szukałam kogoś, kto zna niemiecki. *Spadłeś mi z nieba*!',
        'Я как раз искала кого-нибудь, кто знает немецкий. Тебя мне само небо послало!',
        'I was just looking for somebody who knows German. You’re a godsend!',
      ],
      [
        'Mieszkanie samo nie *spadnie z nieba*, trzeba dzwonić i oglądać.',
        'Квартира сама с неба не упадёт, надо звонить и смотреть.',
        'A flat won’t just fall into your lap, you have to ring round and view places.',
      ],
      [
        'Wolny stolik *spadł nam z nieba*, bo Teodor już wyjmował własne krzesło.',
        'Свободный столик подвернулся как нельзя кстати: Теодор уже доставал собственный стул.',
        'The free table was a godsend, because Teodor was already getting out his own chair.',
      ],
    ],
    [
      ['jakby *spadł nam z nieba*', 'будто само небо его нам послало', 'as if heaven had sent him'],
      [
        'sukces nie *spada z nieba*',
        'успех с неба не падает',
        'success doesn’t just fall into your lap',
      ],
    ],
    [
      'Кому повезло – в дательном: spadłeś mi z nieba. А «с луны свалиться» – это spaść z księżyca, о том, кто не знает простых вещей.',
      'The lucky person is in the dative: spadłeś mi z nieba. Spaść z księżyca, “to fall from the moon”, is about somebody who doesn’t know what everyone else knows.',
    ]
  ),
  'rzucać słowa na wiatr': page(
    [
      'Obiecywać coś i tego nie robić. Najczęściej mówimy o kimś, kto tak nie robi.',
      'Обещать и не выполнять. Чаще хвалят того, кто так не делает.',
      'To promise things and not do them. Mostly it’s praise for somebody who doesn’t.',
    ],
    [
      ['nie *rzucam słów na wiatr*', 'я слов на ветер не бросаю', 'I mean what I say'],
      [
        'ona nigdy nie *rzuca słów na wiatr*',
        'она никогда не бросает слов на ветер',
        'she never says things she doesn’t mean',
      ],
      [
        'przestań *rzucać słowa na wiatr*',
        'хватит бросать слова на ветер',
        'stop making empty promises',
      ],
      [
        'znowu *rzucał słowa na wiatr*',
        'он опять бросал слова на ветер',
        'he was making empty promises again',
      ],
      [
        'nie *rzucajcie słów na wiatr*',
        'не бросайте слов на ветер',
        'don’t say things you don’t mean',
      ],
    ],
    [
      [
        'Szefowa nie *rzuca słów na wiatr*: podwyżka naprawdę była w tej wypłacie.',
        'Начальница слов на ветер не бросает: прибавка и правда пришла с этой зарплатой.',
        'The boss means what she says: the rise really was in this month’s pay.',
      ],
      [
        'Nie obiecuj dziecku psa, jeśli tylko *rzucasz słowa na wiatr*.',
        'Не обещай ребёнку собаку, если просто бросаешь слова на ветер.',
        'Don’t promise the child a dog if you don’t really mean it.',
      ],
      [
        'Pan Rudek nie *rzucał słów na wiatr*: obiecał, że zaśnie w operze, i zasnął.',
        'Рудек слов на ветер не бросал: обещал уснуть в опере и уснул.',
        'Rudek meant what he said: he promised to fall asleep at the opera, and he did.',
      ],
    ],
    [
      [
        'nigdy nie *rzucać słów na wiatr*',
        'никогда не бросать слов на ветер',
        'to always mean what you say',
      ],
      ['ktoś, kto nie *rzuca słów na wiatr*', 'человек слова', 'somebody who keeps their word'],
    ],
    [
      'После nie słowa переходят в родительный: rzucam słowa, но nie rzucam słów na wiatr.',
      'Literally “to throw words to the wind”. After nie the object is in the genitive: rzucam słowa, but nie rzucam słów.',
    ]
  ),
  'nabić w butelkę': page(
    [
      'Sprytnie kogoś oszukać, najczęściej przy zakupach albo w interesach.',
      'Ловко обмануть, чаще всего при покупке или в делах.',
      'To cheat somebody cleverly, mostly over money or in business.',
    ],
    [
      ['*nabili mnie w butelkę*', 'меня надули', 'I’ve been had'],
      ['dał się *nabić w butelkę*', 'он дал себя обмануть', 'he got taken for a ride'],
      ['nie daj się *nabić w butelkę*', 'не дай себя надуть', 'don’t let them take you for a ride'],
      [
        'sprzedawca *nabił w butelkę* pół miasta',
        'продавец надул полгорода',
        'the salesman took half the town for a ride',
      ],
      ['oni *nabijają w butelkę* turystów', 'они надувают туристов', 'they rip off tourists'],
    ],
    [
      [
        'Zanim przelejesz zaliczkę, sprawdź firmę, bo łatwo dać się *nabić w butelkę*.',
        'Прежде чем переводить аванс, проверь фирму: надуть могут запросто.',
        'Check the company before you transfer a deposit: it’s easy to get taken for a ride.',
      ],
      [
        'Zamówiłem stół przez internet, a przyszedł stolik dla lalek. *Nabili mnie w butelkę*.',
        'Я заказал через интернет стол, а пришёл столик для кукол. Надули меня.',
        'I ordered a table online and a doll’s table arrived. I’ve been had.',
      ],
      [
        'Nikt jeszcze nie *nabił Teodora w butelkę*, bo on czyta nawet regulamin basenu.',
        'Ещё никто не обвёл Теодора вокруг пальца: он читает даже правила бассейна.',
        'Nobody has ever taken Teodor for a ride: he even reads the swimming pool rules.',
      ],
    ],
    [
      [
        'dać się *nabić w butelkę*',
        'дать себя обвести вокруг пальца',
        'to let yourself be taken for a ride',
      ],
      ['*nabić w butelkę* klientów', 'надуть клиентов', 'to take customers for a ride'],
    ],
    [
      'Дословно «набить в бутылку». Кого обманули – в винительном: nabili mnie w butelkę. Выражение разговорное, нейтрально – oszukać.',
      'Literally “to stuff into a bottle”. The victim is in the accusative: nabili mnie w butelkę. It’s colloquial; the neutral word is oszukać.',
    ]
  ),
  'lać wodę': page(
    [
      'Dużo mówić albo pisać, a mało powiedzieć.',
      'Говорить или писать много, а по сути ничего.',
      'To say or write a lot with very little in it.',
    ],
    [
      ['nie *lej wody*', 'хватит лить воду', 'stop waffling'],
      ['na egzaminie *lałem wodę*', 'на экзамене я лил воду', 'I waffled in the exam'],
      ['on tylko *leje wodę*', 'он только воду льёт', 'he’s just waffling'],
      ['umie pięknie *lać wodę*', 'он умеет красиво лить воду', 'he’s a master of waffle'],
      ['w esejach wszyscy *leją wodę*', 'в эссе все льют воду', 'everybody waffles in essays'],
    ],
    [
      [
        'Proszę nie *lać wody*, tylko odpowiedzieć na pytanie.',
        'Не лейте воду, а ответьте на вопрос.',
        'Please stop waffling and answer the question.',
      ],
      [
        'Kiedy nie wiem, co napisać, *leję wodę* i dodaję cytat.',
        'Когда я не знаю, что писать, я лью воду и добавляю цитату.',
        'When I don’t know what to write, I waffle and throw in a quotation.',
      ],
      [
        'Reporter *lał wodę* przez kwadrans, bo zaproszony trener zaspał.',
        'Репортёр четверть часа лил воду, потому что приглашённый тренер проспал.',
        'The reporter waffled for a quarter of an hour because the coach he’d invited had overslept.',
      ],
    ],
    [
      ['*lać wodę* na egzaminie', 'лить воду на экзамене', 'to waffle in an exam'],
      ['*lać wodę* w wypracowaniu', 'лить воду в сочинении', 'to pad out an essay'],
    ],
    [
      'Выражение разговорное: экзаменатору так не говорят. После nie – родительный: nie lej wody.',
      'Literally “to pour water”. It’s colloquial, so don’t say it to your examiner. After nie it’s the genitive: nie lej wody.',
    ]
  ),
  'co ma piernik do wiatraka': page(
    [
      'Tak pytasz, gdy ktoś łączy dwie rzeczy, które nie mają ze sobą nic wspólnego.',
      'Так говорят, когда связывают две вещи, у которых нет ничего общего.',
      'You ask this when somebody links two things that have nothing to do with each other.',
    ],
    [
      [
        'a *co ma piernik do wiatraka*?',
        'а это тут при чём?',
        'and what’s that got to do with anything?',
      ],
      [
        'przepraszam, *co ma piernik do wiatraka*?',
        'простите, а какая тут связь?',
        'sorry, what’s the connection?',
      ],
      [
        'no dobrze, ale *co ma piernik do wiatraka*?',
        'ну хорошо, но при чём тут это?',
        'fine, but what’s that got to do with it?',
      ],
      [
        'nie rozumiem, *co ma piernik do wiatraka*',
        'не понимаю, при чём тут одно к другому',
        'I don’t see what one has to do with the other',
      ],
    ],
    [
      [
        'Pytam o czynsz, a pan mówi o pogodzie. *Co ma piernik do wiatraka*?',
        'Я спрашиваю про квартплату, а вы мне про погоду. При чём тут это?',
        'I’m asking about the rent and you’re talking about the weather. What’s that got to do with it?',
      ],
      [
        'Twój samochód jest szybszy, bo jest czerwony? *Co ma piernik do wiatraka*?',
        'Твоя машина быстрее, потому что красная? Какая тут связь?',
        'Your car is faster because it’s red? What’s that got to do with it?',
      ],
      [
        'Pan Rudek twierdzi, że mleko skwaśniało od śpiewu Bociany. *Co ma piernik do wiatraka*?',
        'Рудек уверяет, что молоко скисло от пения Бочаны. При чём тут одно к другому?',
        'Rudek claims the milk went sour because of Bociana’s singing. What has one got to do with the other?',
      ],
    ],
    [
      ['no i *co ma piernik do wiatraka*?', 'ну и какая тут связь?', 'so what’s the connection?'],
      [
        '*co ma piernik do wiatraka*? No, mąkę!',
        'при чём тут это? – Как при чём? И там и там мука!',
        'what’s the connection? Flour, of course!',
      ],
    ],
    [
      'Дословно «что общего у пряника с ветряной мельницей?». Похоже на «в огороде бузина, а в Киеве дядька».',
      'Literally “what has gingerbread got to do with a windmill?”. It sounds cheeky, so it’s for friends, not for the boss.',
    ]
  ),
  'pójść po rozum do głowy': page(
    [
      'W końcu pomyśleć i przestać robić głupstwa.',
      'Наконец подумать как следует и перестать делать глупости.',
      'To think at last and stop doing silly things.',
    ],
    [
      ['*poszedłem po rozum do głowy*', 'я взялся за ум', 'I came to my senses'],
      [
        'wreszcie *poszła po rozum do głowy*',
        'наконец-то она одумалась',
        'she finally came to her senses',
      ],
      ['*pójdź po rozum do głowy*!', 'одумайся!', 'come to your senses!'],
      ['może *pójdą po rozum do głowy*', 'может, они ещё одумаются', 'maybe they’ll see sense'],
      ['pora *pójść po rozum do głowy*', 'пора взяться за ум', 'it’s time to see sense'],
    ],
    [
      [
        'Oszczędzałam na śnie, ale *poszłam po rozum do głowy* i kładę się o jedenastej.',
        'Я экономила на сне, но взялась за ум и ложусь в одиннадцать.',
        'I used to skimp on sleep, but I’ve come to my senses and go to bed at eleven.',
      ],
      [
        'Firma chciała zlikwidować stołówkę, ale na szczęście *poszła po rozum do głowy*.',
        'Фирма хотела закрыть столовую, но, к счастью, одумалась.',
        'The company wanted to close the canteen, but luckily it saw sense.',
      ],
      [
        'Profesor *poszedł po rozum do głowy* i zapisał hasło na kartce. Teraz szuka kartki.',
        'Профессор взялся за ум и записал пароль на бумажке. Теперь ищет бумажку.',
        'The professor finally used his head and wrote his password on a piece of paper. Now he’s looking for the paper.',
      ],
    ],
    [
      [
        'wreszcie *pójść po rozum do głowy*',
        'наконец взяться за ум',
        'to come to your senses at last',
      ],
      ['w porę *pójść po rozum do głowy*', 'вовремя одуматься', 'to see sense in time'],
    ],
    [
      'Дословно «сходить за умом в голову». Значит, раньше человек делал глупости, поэтому начальнику такое не говорят.',
      'Literally “to go to your head to fetch some sense”. It implies you were being silly before, so don’t say it to your boss.',
    ]
  ),
  'dolać oliwy do ognia': page(
    [
      'Powiedzieć albo zrobić coś, przez co kłótnia robi się jeszcze gorsza.',
      'Сказать или сделать что-то, от чего ссора только разгорается.',
      'To say or do something that makes a quarrel even worse.',
    ],
    [
      ['nie *dolewaj oliwy do ognia*', 'не подливай масла в огонь', 'don’t add fuel to the fire'],
      [
        'ten artykuł *dolał oliwy do ognia*',
        'эта статья подлила масла в огонь',
        'that article added fuel to the fire',
      ],
      [
        'jej uśmiech tylko *dolewał oliwy do ognia*',
        'её улыбка только подливала масла в огонь',
        'her smile only added fuel to the fire',
      ],
      [
        'ta decyzja *doleje oliwy do ognia*',
        'это решение подольёт масла в огонь',
        'this decision will add fuel to the fire',
      ],
      [
        'lepiej nie *dolewać oliwy do ognia*',
        'лучше не подливать масла в огонь',
        'better not to make things worse',
      ],
    ],
    [
      [
        'Nie odpisuj teraz na ten mail, bo tylko *dolejesz oliwy do ognia*.',
        'Не отвечай сейчас на это письмо, только подольёшь масла в огонь.',
        'Don’t reply to that email now, you’ll only add fuel to the fire.',
      ],
      [
        'Pracownicy i tak byli źli, a nowy regulamin *dolał oliwy do ognia*.',
        'Работники и так были недовольны, а новые правила подлили масла в огонь.',
        'The staff were angry anyway, and the new rules added fuel to the fire.',
      ],
      [
        'Pan Rudek krzyczał, że chce ciszy, a Bociana *dolała oliwy do ognia*: pochwaliła jego głos.',
        'Рудек кричал, что хочет тишины, а Бочана подлила масла в огонь: похвалила его голос.',
        'Rudek was shouting that he wanted silence, and Bociana added fuel to the fire: she praised his voice.',
      ],
    ],
    [
      [
        'tylko *dolewać oliwy do ognia*',
        'только подливать масла в огонь',
        'to only make things worse',
      ],
      [
        '*dolać oliwy do ognia* jednym słowem',
        'одним словом подлить масла в огонь',
        'to add fuel to the fire with a single word',
      ],
    ],
    [
      'Здесь не masło (сливочное), а oliwa – оливковое масло, и стоит она в родительном: dolać oliwy.',
      'Literally you add olive oil, and it stands in the genitive because you add some of it: dolać oliwy.',
    ]
  ),
  'wyjść na jaw': page(
    [
      'Coś było ukryte, a teraz wszyscy o tym wiedzą.',
      'Было скрыто, а теперь об этом знают все.',
      'Something was hidden, and now everybody knows about it.',
    ],
    [
      ['prawda *wyszła na jaw*', 'правда всплыла', 'the truth came out'],
      ['wszystko i tak *wyjdzie na jaw*', 'всё равно всё откроется', 'it’ll all come out anyway'],
      ['nowe fakty *wychodzą na jaw*', 'всплывают новые факты', 'new facts are coming to light'],
      [
        'romans szybko *wyszedł na jaw*',
        'роман быстро перестал быть тайной',
        'the affair soon came to light',
      ],
      [
        '*wyszły na jaw* błędy w rachunkach',
        'вскрылись ошибки в счетах',
        'mistakes in the accounts came to light',
      ],
    ],
    [
      [
        'W czasie kontroli *wyszło na jaw*, że brakuje trzech faktur.',
        'При проверке вскрылось, что не хватает трёх счетов.',
        'During the audit it came to light that three invoices were missing.',
      ],
      [
        'Przygotowania do przyjęcia *wyszły na jaw*, bo cukiernik zadzwonił do jubilatki.',
        'Тайная подготовка к празднику раскрылась: кондитер позвонил самой имениннице.',
        'The secret party plans came out because the baker rang the birthday girl.',
      ],
      [
        'Tajemnice mają to do siebie, że kiedyś *wychodzą na jaw*.',
        'У тайн есть такое свойство: рано или поздно они открываются.',
        'The thing about secrets is that sooner or later they come out.',
      ],
    ],
    [
      ['*wyjść na jaw* po latach', 'открыться спустя годы', 'to come to light years later'],
      ['*wyjść na jaw* przypadkiem', 'случайно раскрыться', 'to come out by accident'],
    ],
    [
      'Na jaw выходят тайны, ошибки и факты, но не люди. Похожее na jawie значит «наяву».',
      'Only secrets, mistakes and facts can do this, never people. And jaw has nothing to do with the English word.',
    ]
  ),
  'nie mój cyrk, nie moje małpy': page(
    [
      'Tak mówisz, gdy cudzy kłopot cię nie dotyczy i nie chcesz się wtrącać.',
      'Так говорят о чужой проблеме, в которую не хотят вмешиваться.',
      'You say it about somebody else’s mess that you don’t want to get involved in.',
    ],
    [
      ['to *nie mój cyrk, nie moje małpy*', 'это не моё дело', 'it’s none of my business'],
      [
        'przykro mi, ale *nie mój cyrk, nie moje małpy*',
        'сочувствую, но меня это не касается',
        'sorry, but it’s not my problem',
      ],
      [
        'niech sami to załatwią, *nie mój cyrk, nie moje małpy*',
        'пусть сами разбираются, моё дело сторона',
        'let them sort it out, it’s nothing to do with me',
      ],
      [
        '*nie mój cyrk*, idę na kawę',
        'меня это не касается, иду пить кофе',
        'not my circus, I’m off for a coffee',
      ],
    ],
    [
      [
        'Szefowie dwóch działów się kłócą? *Nie mój cyrk, nie moje małpy*.',
        'Начальники двух отделов ссорятся? Меня это не касается.',
        'The heads of two departments are at war? Not my circus.',
      ],
      [
        'Siostra znowu pisze do byłego, ale *nie mój cyrk, nie moje małpy*.',
        'Сестра опять пишет бывшему, но это не моё дело.',
        'My sister is texting her ex again, but it’s none of my business.',
      ],
      [
        'Dzejson wysłuchał klientki, szepnął „*nie mój cyrk, nie moje małpy*” i włączył suszarkę.',
        'Джейсон выслушал клиентку, шепнул: «Не моё дело», – и включил фен.',
        'Dzejson heard his customer out, whispered “not my circus” and switched on the hairdryer.',
      ],
    ],
    [
      [
        'spokojnie, *nie mój cyrk, nie moje małpy*',
        'спокойно, моё дело сторона',
        'relax, it’s nothing to do with me',
      ],
      [
        'powtarzam sobie: *nie mój cyrk, nie moje małpy*',
        'я повторяю себе: меня это не касается',
        'I keep telling myself it’s not my problem',
      ],
    ],
    [
      'Дословно «не мой цирк, не мои обезьяны». Звучит насмешливо, вежливее – to nie moja sprawa.',
      'Literally “not my circus, not my monkeys”. It’s flippant, so don’t say it to the people involved; to nie moja sprawa is more neutral.',
    ]
  ),
  'upiec dwie pieczenie na jednym ogniu': page(
    [
      'Załatwić dwie sprawy za jednym razem.',
      'Сделать два дела сразу, потратив силы один раз.',
      'To get two things done with a single effort.',
    ],
    [
      [
        'chcę *upiec dwie pieczenie na jednym ogniu*',
        'хочу одним выстрелом убить двух зайцев',
        'I want to kill two birds with one stone',
      ],
      [
        '*upiekłam dwie pieczenie na jednym ogniu*',
        'я одним выстрелом убила двух зайцев',
        'I killed two birds with one stone',
      ],
      [
        '*upieczemy dwie pieczenie na jednym ogniu*',
        'убьём сразу двух зайцев',
        'we’ll kill two birds with one stone',
      ],
      [
        'w ten sposób *upieczesz dwie pieczenie na jednym ogniu*',
        'так ты убьёшь сразу двух зайцев',
        'that way you’ll kill two birds with one stone',
      ],
    ],
    [
      [
        'Idę na pocztę, więc odbiorę też twoją paczkę i *upiekę dwie pieczenie na jednym ogniu*.',
        'Я иду на почту, заодно заберу твою посылку: убью сразу двух зайцев.',
        'I’m going to the post office, so I’ll pick up your parcel too and kill two birds with one stone.',
      ],
      [
        'Zapisali syna na basen i *upiekli dwie pieczenie na jednym ogniu*: on pływa, oni śpią.',
        'Они записали сына на плавание и убили двух зайцев: он плавает, они спят.',
        'They signed their son up for swimming and killed two birds with one stone: he swims, they sleep.',
      ],
      [
        'Szarlotka zaprosiła hydraulika na ciasto i *upiekła dwie pieczenie na jednym ogniu*: kran działa, blacha pusta.',
        'Шарлотка позвала сантехника на пирог и убила двух зайцев: кран работает, противень пуст.',
        'Szarlotka invited the plumber round for cake and killed two birds with one stone: the tap works and the tin is empty.',
      ],
    ],
    [
      [
        'okazja, żeby *upiec dwie pieczenie na jednym ogniu*',
        'случай убить сразу двух зайцев',
        'a chance to kill two birds with one stone',
      ],
      [
        'jak *upiec dwie pieczenie na jednym ogniu*?',
        'как убить двух зайцев одним выстрелом?',
        'how do you kill two birds with one stone?',
      ],
    ],
    [
      'Дословно «зажарить два куска мяса на одном огне». Pieczeń – это жаркое, а не печенье (ciastka) и не печень (wątroba).',
      'Literally “to roast two joints on one fire”. Pieczeń is a roast, and it’s feminine, so it’s dwie pieczenie.',
    ]
  ),
  'kupić kota w worku': page(
    [
      'Kupić albo wybrać coś, czego się wcześniej nie widziało.',
      'Купить или выбрать что-то не глядя.',
      'To buy or choose something without seeing it first.',
    ],
    [
      [
        'nie chcę *kupować kota w worku*',
        'не хочу покупать кота в мешке',
        'I don’t want to buy a pig in a poke',
      ],
      ['nie *kupuj kota w worku*', 'не покупай кота в мешке', 'don’t buy a pig in a poke'],
      ['*kupiłem kota w worku*', 'я купил кота в мешке', 'I bought a pig in a poke'],
      [
        'ludzie *kupują kota w worku*',
        'люди покупают кота в мешке',
        'people are buying things sight unseen',
      ],
    ],
    [
      [
        'Umów się na jazdę próbną, żeby nie *kupić kota w worku*.',
        'Запишись на тест-драйв, чтобы не купить кота в мешке.',
        'Book a test drive so that you don’t end up buying a pig in a poke.',
      ],
      [
        'Teodor nigdy nie *kupuje kota w worku*: zanim wybrał łóżko, przespał się w sklepie.',
        'Теодор никогда не покупает кота в мешке: прежде чем выбрать кровать, он поспал прямо в магазине.',
        'Teodor never buys a pig in a poke: before he chose a bed, he had a nap in the shop.',
      ],
      [
        'Pokój wynajmę dopiero po rozmowie wideo, nie chcę *kupować kota w worku*.',
        'Комнату я сниму только после видеозвонка: не хочу покупать кота в мешке.',
        'I’ll only rent the room after a video call: I don’t want to buy a pig in a poke.',
      ],
    ],
    [
      [
        '*kupić kota w worku* przez internet',
        'купить кота в мешке в интернете',
        'to buy something online sight unseen',
      ],
      [
        'to jak *kupowanie kota w worku*',
        'это всё равно что покупать кота в мешке',
        'it’s like buying a pig in a poke',
      ],
    ],
    [
      'Кот тот же, что и по-русски, а мешок – worek, и e в нём беглое: w worku. Пакетик – woreczek.',
      'In Polish it’s a cat in a sack, not a pig. Kota stays the same after nie: nie kupuj kota w worku.',
    ]
  ),
  'mieć pełne ręce roboty': page(
    [
      'Mieć tyle pracy, że nie ma kiedy odpocząć.',
      'Столько дел, что присесть некогда.',
      'To have so much to do that there’s no time to sit down.',
    ],
    [
      ['*mam pełne ręce roboty*', 'у меня дел по горло', 'I’ve got my hands full'],
      [
        'przed świętami wszyscy *mają pełne ręce roboty*',
        'перед праздниками у всех дел невпроворот',
        'everybody has their hands full before the holidays',
      ],
      [
        'latem *mieliśmy pełne ręce roboty*',
        'летом у нас было дел по горло',
        'we were rushed off our feet in the summer',
      ],
      [
        'jutro *będziesz mieć pełne ręce roboty*',
        'завтра у тебя будет дел по горло',
        'you’ll have your hands full tomorrow',
      ],
      [
        'szkoda, że zawsze *masz pełne ręce roboty*',
        'жаль, что у тебя вечно дел по горло',
        'it’s a pity you always have your hands full',
      ],
    ],
    [
      [
        'Przepraszam, oddzwonię wieczorem, teraz *mam pełne ręce roboty*.',
        'Извини, перезвоню вечером, сейчас дел по горло.',
        'Sorry, I’ll call you back this evening, I’ve got my hands full right now.',
      ],
      [
        'Przed maturą bibliotekarki *mają pełne ręce roboty*, a automat z kawą jeszcze więcej.',
        'Перед выпускными экзаменами у библиотекарей дел по горло, а у кофейного автомата ещё больше.',
        'Before the final exams the librarians have their hands full, and the coffee machine even more so.',
      ],
      [
        'W dniu studniówki Dzejson *ma pełne ręce roboty*, a lakier kończy się w południe.',
        'В день школьного бала у Джейсона дел по горло, а лак для волос кончается к полудню.',
        'On the day of the school ball Dzejson has his hands full, and the hairspray runs out by noon.',
      ],
    ],
    [
      [
        '*mieć pełne ręce roboty* w pracy',
        'быть по уши в делах на работе',
        'to have your hands full at work',
      ],
      [
        '*mieć pełne ręce roboty* przy dzieciach',
        'не знать отдыха с детьми',
        'to have your hands full with the children',
      ],
    ],
    [
      'Не путать с mieć związane ręce: там человек не может помочь, потому что ему нельзя, а здесь – некогда.',
      'Don’t mix it up with mieć związane ręce, to have your hands tied: there you aren’t allowed to help, here you have no time.',
    ]
  ),
  'wziąć nogi za pas': page(
    [
      'Szybko uciec, zwykle ze strachu.',
      'Быстро убежать, обычно от страха.',
      'To run away fast, usually because you’re scared.',
    ],
    [
      ['*wzięli nogi za pas*', 'они пустились наутёк', 'they took to their heels'],
      [
        'na widok kontrolera *wziął nogi za pas*',
        'при виде контролёра он дал дёру',
        'he took to his heels when he saw the ticket inspector',
      ],
      ['*bierzmy nogi za pas*!', 'бежим отсюда!', 'let’s run for it!'],
      [
        '*biorę nogi za pas*, zanim wróci szef',
        'даю дёру, пока не вернулся начальник',
        'I’m off before the boss comes back',
      ],
      ['trzeba było *wziąć nogi za pas*', 'пришлось спасаться бегством', 'we had to run for it'],
    ],
    [
      [
        'Dzieci zbiły szybę piłką i *wzięły nogi za pas*.',
        'Дети разбили мячом окно и пустились наутёк.',
        'The children broke a window with a ball and took to their heels.',
      ],
      [
        'Na polanie pojawił się dzik, więc turyści *wzięli nogi za pas*.',
        'На поляне появился кабан, и туристы пустились наутёк.',
        'A wild boar appeared in the clearing, so the hikers took to their heels.',
      ],
      [
        'Kiedy Bociana zaproponowała wspólne śpiewanie, goście *wzięli nogi za pas*.',
        'Когда Бочана предложила спеть всем вместе, гости пустились наутёк.',
        'When Bociana suggested a sing-along, the guests took to their heels.',
      ],
    ],
    [
      ['*wziąć nogi za pas* ze strachu', 'пуститься наутёк от страха', 'to run for it out of fear'],
      ['szybko *wziąć nogi za pas*', 'быстро дать дёру', 'to make a quick getaway'],
    ],
    [
      'Дословно «взять ноги за пояс», по-русски похоже «ноги в руки». Звучит шутливо, нейтральное слово – uciec.',
      'Literally “to take your legs behind your belt”: pas is a belt. It’s jocular; the plain word is uciec.',
    ]
  ),
  'szukać igły w stogu siana': page(
    [
      'Szukać czegoś, czego prawie nie da się znaleźć.',
      'Искать то, что найти почти невозможно.',
      'To look for something that’s almost impossible to find.',
    ],
    [
      [
        '*szukamy igły w stogu siana*',
        'мы ищем иголку в стоге сена',
        'we’re looking for a needle in a haystack',
      ],
      [
        'to jak *szukanie igły w stogu siana*',
        'это как искать иголку в стоге сена',
        'it’s like looking for a needle in a haystack',
      ],
      [
        '*szukali igły w stogu siana*',
        'они искали иголку в стоге сена',
        'they were looking for a needle in a haystack',
      ],
      [
        'nie będę *szukać igły w stogu siana*',
        'я не буду искать иголку в стоге сена',
        'I’m not going to look for a needle in a haystack',
      ],
    ],
    [
      [
        'Szukanie jednego zdjęcia wśród dziesięciu tysięcy to *szukanie igły w stogu siana*.',
        'Искать одну фотографию среди десяти тысяч – всё равно что искать иголку в стоге сена.',
        'Looking for one photo among ten thousand is like looking for a needle in a haystack.',
      ],
      [
        'Znał tylko imię i miasto, więc *szukał igły w stogu siana*. A jednak znalazł brata.',
        'Он знал только имя и город и искал иголку в стоге сена. И всё-таки нашёл брата.',
        'He knew only a name and a city, so it was like looking for a needle in a haystack. And yet he found his brother.',
      ],
      [
        'Profesor szuka notatek na własnym biurku, czyli *szuka igły w stogu siana*.',
        'Профессор ищет записи на собственном столе, то есть иголку в стоге сена.',
        'The professor is looking for his notes on his own desk, in other words for a needle in a haystack.',
      ],
    ],
    [
      [
        'to jak *szukać igły w stogu siana*',
        'это всё равно что искать иголку в стоге сена',
        'it’s like looking for a needle in a haystack',
      ],
      [
        'po co *szukać igły w stogu siana*?',
        'зачем искать иголку в стоге сена?',
        'why look for a needle in a haystack?',
      ],
    ],
    [
      'Szukać требует родительного: szukam igły, szukam pracy, а не szukam pracę.',
      'Szukać takes the genitive and no preposition, where English has “for”: szukam igły, szukam pracy.',
    ]
  ),
  'szukać dziury w całym': page(
    [
      'Szukać wad tam, gdzie wszystko jest w porządku.',
      'Искать недостатки там, где всё в порядке.',
      'To look for faults where everything is fine.',
    ],
    [
      ['nie *szukaj dziury w całym*', 'не придирайся к мелочам', 'stop nitpicking'],
      [
        'znowu *szukasz dziury w całym*',
        'ты опять придираешься на пустом месте',
        'you’re nitpicking again',
      ],
      [
        'on zawsze *szuka dziury w całym*',
        'он вечно ищет, к чему придраться',
        'he always finds fault with everything',
      ],
      [
        'kontroler *szukał dziury w całym*',
        'проверяющий придирался на пустом месте',
        'the inspector was looking for something to criticise',
      ],
      [
        'po co *szukać dziury w całym*?',
        'зачем придираться?',
        'why look for problems that aren’t there?',
      ],
    ],
    [
      [
        'Nie chcę *szukać dziury w całym*, ale w tym zdaniu brakuje czasownika.',
        'Не хочу придираться, но в этом предложении не хватает глагола.',
        'I don’t want to nitpick, but there’s a verb missing in this sentence.',
      ],
      [
        'Prawnik sprawdził umowę i jest dobra, więc nie *szukajmy dziury w całym*.',
        'Юрист проверил договор, всё хорошо, так что не будем придираться.',
        'The lawyer has checked the contract and it’s fine, so let’s not nitpick.',
      ],
      [
        'Pan Rudek *szuka dziury w całym*: sąsiedzi wyjechali, a on narzeka, że jest za cicho.',
        'Рудек придирается на пустом месте: соседи уехали, а он жалуется, что слишком тихо.',
        'Rudek is finding fault for no reason: the neighbours are away and he’s complaining that it’s too quiet.',
      ],
    ],
    [
      [
        'zawsze *szukać dziury w całym*',
        'вечно искать, к чему придраться',
        'to always find something to criticise',
      ],
      ['przestać *szukać dziury w całym*', 'перестать придираться', 'to stop nitpicking'],
    ],
    [
      'Дословно «искать дыру в целом». Это упрёк, поэтому клиенту или начальнику так не говорят.',
      'Literally “to look for a hole in something whole”. It’s a reproach, so you don’t say it to a customer or your boss.',
    ]
  ),
  'od deski do deski': page(
    [
      'Tak czytasz, gdy zaczynasz od pierwszego słowa, kończysz na ostatnim i nic nie opuszczasz.',
      'От первого до последнего слова, ничего не пропуская.',
      'Reading every word from the first to the last, leaving nothing out.',
    ],
    [
      [
        'przeczytać książkę *od deski do deski*',
        'прочитать книгу от корки до корки',
        'to read a book from cover to cover',
      ],
      [
        'znam ten regulamin *od deski do deski*',
        'я знаю эти правила от и до',
        'I know these rules from beginning to end',
      ],
      [
        'przeczytaj umowę *od deski do deski*',
        'прочитай договор от первой до последней буквы',
        'read the contract from start to finish',
      ],
      [
        '*od deski do deski* w jeden wieczór',
        'от корки до корки за один вечер',
        'from cover to cover in a single evening',
      ],
    ],
    [
      [
        'Przed egzaminem przeczytałem podręcznik *od deski do deski*.',
        'Перед экзаменом я прочитал учебник от корки до корки.',
        'Before the exam I read the textbook from cover to cover.',
      ],
      [
        'Dziadek czyta gazetę *od deski do deski*, łącznie z reklamami okien.',
        'Дедушка читает газету от корки до корки, вместе с рекламой окон.',
        'Grandad reads the paper from cover to cover, including the adverts for windows.',
      ],
      [
        'Teodor zna rozkład jazdy *od deski do deski*, razem z pociągami, których już nie ma.',
        'Теодор знает расписание от корки до корки, вместе с поездами, которых уже нет.',
        'Teodor knows the timetable from cover to cover, including the trains that no longer run.',
      ],
    ],
    [
      [
        'przeczytać *od deski do deski*',
        'прочитать от корки до корки',
        'to read from cover to cover',
      ],
      ['znać *od deski do deski*', 'знать от и до', 'to know inside out'],
    ],
    [
      'Дословно «от доски до доски»: у старых книг обложки были деревянные. Речь о чтении, а не о расстоянии.',
      'Literally “from board to board”: old books had wooden covers. It’s about reading, not about distance.',
    ]
  ),
  'na pierwszy rzut oka': page(
    [
      'Tak coś wygląda, zanim przyjrzysz się temu dokładnie.',
      'Так кажется, пока не присмотришься.',
      'That’s how it looks before you take a closer look.',
    ],
    [
      [
        '*na pierwszy rzut oka* wszystko gra',
        'на первый взгляд всё в порядке',
        'at first glance everything’s fine',
      ],
      [
        '*na pierwszy rzut oka* to łatwe',
        'на первый взгляд это легко',
        'at first glance it looks easy',
      ],
      [
        '*na pierwszy rzut oka* nie widać różnicy',
        'на первый взгляд разницы не видно',
        'at first glance you can’t see the difference',
      ],
      [
        'widać to *na pierwszy rzut oka*',
        'это видно с первого взгляда',
        'you can see it at a glance',
      ],
    ],
    [
      [
        '*Na pierwszy rzut oka* oferta jest świetna, ale trzeba sprawdzić opłaty.',
        'На первый взгляд предложение отличное, но надо проверить комиссии.',
        'At first glance it’s a great offer, but we need to check the fees.',
      ],
      [
        '*Na pierwszy rzut oka* Dzejson wygląda groźnie, a potem pyta, czy woda nie za gorąca.',
        'На первый взгляд Джейсон выглядит грозно, а потом спрашивает, не слишком ли горячая вода.',
        'At first glance Dzejson looks fearsome, and then he asks if the water isn’t too hot for you.',
      ],
      [
        'Już *na pierwszy rzut oka* widać, że te dwa podpisy się różnią.',
        'Уже с первого взгляда видно, что эти две подписи разные.',
        'You can tell at a glance that these two signatures are different.',
      ],
    ],
    [
      ['*na pierwszy rzut oka* podobny', 'на первый взгляд похожий', 'similar at first glance'],
      [
        'poznać podróbkę *na pierwszy rzut oka*',
        'узнать подделку с первого взгляда',
        'to spot a fake at a glance',
      ],
    ],
    [
      '«Любовь с первого взгляда» – miłość od pierwszego wejrzenia, здесь rzut oka не подходит.',
      'Love at first sight is miłość od pierwszego wejrzenia; rzut oka doesn’t work there.',
    ]
  ),
  'na czarną godzinę': page(
    [
      'Na trudny czas w przyszłości, na przykład gdy zabraknie pieniędzy.',
      'На случай трудных времён, например если кончатся деньги.',
      'For hard times in the future, for example when money runs out.',
    ],
    [
      ['oszczędności *na czarną godzinę*', 'сбережения на чёрный день', 'savings for a rainy day'],
      ['odkładam *na czarną godzinę*', 'откладываю на чёрный день', 'I’m saving for a rainy day'],
      [
        'mieć coś *na czarną godzinę*',
        'иметь кое-что на чёрный день',
        'to have something put by for a rainy day',
      ],
      ['schowaj to *na czarną godzinę*', 'прибереги это на чёрный день', 'save it for a rainy day'],
    ],
    [
      [
        'Dobrze mieć *na czarną godzinę* przynajmniej trzy pensje.',
        'Хорошо иметь на чёрный день хотя бы три зарплаты.',
        'It’s good to have at least three months’ pay put by for a rainy day.',
      ],
      [
        'Nie wydawaj całej premii, zostaw coś *na czarną godzinę*.',
        'Не трать всю премию, оставь что-нибудь на чёрный день.',
        'Don’t spend the whole bonus, leave something for a rainy day.',
      ],
      [
        'Babcia trzyma w szafie banknot *na czarną godzinę*. Od dawna nikt takich nie przyjmuje.',
        'Бабушка держит в шкафу купюру на чёрный день. Таких уже давно нигде не берут.',
        'Grandma keeps a banknote in the wardrobe for a rainy day. Nobody has accepted that kind for years.',
      ],
    ],
    [
      ['odłożyć *na czarną godzinę*', 'отложить на чёрный день', 'to put aside for a rainy day'],
      ['pieniądze *na czarną godzinę*', 'деньги на чёрный день', 'money for a rainy day'],
    ],
    [
      'По-польски чёрным бывает не день, а час: na czarną godzinę.',
      'Literally “for a black hour”. It has nothing to do with rush hour, which is godzina szczytu.',
    ]
  ),
  'jak grom z jasnego nieba': page(
    [
      'Zupełnie niespodziewanie. Zwykle chodzi o złą wiadomość.',
      'Совершенно неожиданно, обычно о плохой новости.',
      'Completely out of nowhere, usually about bad news.',
    ],
    [
      [
        'spadło to na nas *jak grom z jasnego nieba*',
        'это свалилось на нас как гром среди ясного неба',
        'it hit us like a bolt from the blue',
      ],
      [
        'wiadomość przyszła *jak grom z jasnego nieba*',
        'новость грянула как гром среди ясного неба',
        'the news came like a bolt from the blue',
      ],
      [
        '*jak grom z jasnego nieba* zadzwonił były mąż',
        'как гром среди ясного неба позвонил бывший муж',
        'out of the blue, my ex-husband rang',
      ],
      [
        'ta decyzja była *jak grom z jasnego nieba*',
        'это решение было как гром среди ясного неба',
        'the decision came like a bolt from the blue',
      ],
    ],
    [
      [
        'Decyzja o zamknięciu szkoły spadła na rodziców *jak grom z jasnego nieba*.',
        'Решение закрыть школу обрушилось на родителей как гром среди ясного неба.',
        'The decision to close the school hit the parents like a bolt from the blue.',
      ],
      [
        '*Jak grom z jasnego nieba* przyszedł rachunek za gaz za całą zimę.',
        'Как гром среди ясного неба пришёл счёт за газ за всю зиму.',
        'Like a bolt from the blue came the gas bill for the whole winter.',
      ],
      [
        'Kartkówka była *jak grom z jasnego nieba*, chociaż nauczycielka zapowiadała ją przez tydzień.',
        'Контрольная грянула как гром среди ясного неба, хотя учительница предупреждала о ней всю неделю.',
        'The test came like a bolt from the blue, although the teacher had been announcing it all week.',
      ],
    ],
    [
      [
        'spaść *jak grom z jasnego nieba*',
        'обрушиться как гром среди ясного неба',
        'to hit you like a bolt from the blue',
      ],
      [
        'wiadomość *jak grom z jasnego nieba*',
        'известие как гром среди ясного неба',
        'news that comes like a bolt from the blue',
      ],
    ],
    [
      'Предлог здесь z: z jasnego nieba. Grom – слово книжное, гром во время грозы – это grzmot.',
      'Grom is a bookish word for a thunderbolt. The thunder you hear in a storm is grzmot.',
    ]
  ),
  'strzał w dziesiątkę': page(
    [
      'Pomysł albo wybór, który okazał się idealny.',
      'Идея или выбор, лучше которого и не придумать.',
      'An idea or a choice that turned out to be exactly right.',
    ],
    [
      ['to był *strzał w dziesiątkę*', 'это было попадание в самую точку', 'it was spot on'],
      ['ten pomysł to *strzał w dziesiątkę*', 'эта идея – то, что надо', 'this idea is just right'],
      [
        'prezent okazał się *strzałem w dziesiątkę*',
        'подарок попал в самую точку',
        'the present turned out to be perfect',
      ],
      [
        'twoja rada była *strzałem w dziesiątkę*',
        'твой совет попал в самую точку',
        'your advice was spot on',
      ],
      ['brawo, *strzał w dziesiątkę*!', 'браво, в яблочко!', 'well done, bull’s-eye!'],
    ],
    [
      [
        'Zmiana pracy okazała się *strzałem w dziesiątkę*: mam bliżej i zarabiam więcej.',
        'Сменить работу было отличным решением: ездить ближе, а зарплата выше.',
        'Changing jobs turned out to be exactly the right move: it’s closer and I earn more.',
      ],
      [
        'Kurs polskiego w kawiarni to *strzał w dziesiątkę*: po miesiącu bezbłędnie zamawiam latte.',
        'Курс польского в кафе – то, что надо: через месяц я без ошибок заказываю латте.',
        'The Polish course in a café was a brilliant choice: after a month I can order a latte without a single mistake.',
      ],
      [
        'Karolina zapowiedziała burzę i to był *strzał w dziesiątkę*. Szkoda, że nadawała z plaży.',
        'Каролина пообещала грозу и попала в точку. Жаль, что передачу она вела с пляжа.',
        'Karolina forecast a storm and she was spot on. A pity she was broadcasting from the beach.',
      ],
    ],
    [
      ['prawdziwy *strzał w dziesiątkę*', 'настоящее попадание в точку', 'an absolute winner'],
      [
        'okazać się *strzałem w dziesiątkę*',
        'оказаться идеальным решением',
        'to turn out to be just right',
      ],
    ],
    [
      'Дословно «выстрел в десятку», в центр мишени. А strzał w kolano – наоборот: навредить самому себе.',
      'Literally “a shot in the ten”, the middle of the target. The opposite is strzał w kolano, “a shot in the knee”: doing yourself harm.',
    ]
  ),
  'prosto z mostu': page(
    [
      'Mówić coś od razu i szczerze, bez delikatnych słów.',
      'Говорить сразу и честно, ничего не смягчая.',
      'Saying something at once and honestly, without softening it.',
    ],
    [
      ['powiedz mi *prosto z mostu*', 'скажи мне прямо', 'tell me straight'],
      ['zapytała *prosto z mostu*', 'она спросила прямо в лоб', 'she asked straight out'],
      ['mówię *prosto z mostu*', 'говорю без обиняков', 'I’ll be blunt'],
      ['odpowiedział *prosto z mostu*', 'он ответил без обиняков', 'he gave a blunt answer'],
    ],
    [
      [
        'Lekarz powiedział mi *prosto z mostu*, że za mało się ruszam.',
        'Врач прямо сказал мне, что я мало двигаюсь.',
        'The doctor told me straight that I don’t get enough exercise.',
      ],
      [
        'Zapytałam *prosto z mostu* o podwyżkę i szefowa nagle przypomniała sobie o zebraniu.',
        'Я спросила о прибавке прямо в лоб, и начальница вдруг вспомнила о совещании.',
        'I asked straight out for a rise, and my boss suddenly remembered a meeting.',
      ],
      [
        'Dziecko zapytało gościa *prosto z mostu*, kiedy wreszcie pójdzie do domu.',
        'Ребёнок прямо в лоб спросил гостя, когда тот наконец пойдёт домой.',
        'The child asked the guest straight out when he was finally going home.',
      ],
    ],
    [
      ['powiedzieć *prosto z mostu*', 'сказать без обиняков', 'to say something bluntly'],
      ['zapytać *prosto z mostu*', 'спросить в лоб', 'to ask point-blank'],
    ],
    [
      'Дословно «прямо с моста». Честно, но не слишком деликатно: в письме или в учреждении лучше wprost.',
      'Literally “straight off the bridge”. It’s honest but not very tactful; in a letter or an office wprost is better.',
    ]
  ),
  'kropla w morzu': page(
    [
      'Bardzo mało w porównaniu z tym, ile potrzeba.',
      'Очень мало по сравнению с тем, сколько нужно.',
      'Very little compared with what’s needed.',
    ],
    [
      ['to tylko *kropla w morzu*', 'это лишь капля в море', 'it’s only a drop in the ocean'],
      [
        '*kropla w morzu* potrzeb',
        'капля в море по сравнению с тем, что нужно',
        'a drop in the ocean compared with what’s needed',
      ],
      [
        'sto nowych mieszkań to *kropla w morzu*',
        'сто новых квартир – это капля в море',
        'a hundred new flats is a drop in the ocean',
      ],
      [
        'nasza pomoc była *kroplą w morzu*',
        'наша помощь была каплей в море',
        'our help was a drop in the ocean',
      ],
    ],
    [
      [
        'Jedno przedszkole na całą dzielnicę to *kropla w morzu* potrzeb.',
        'Один детский сад на весь район – это капля в море.',
        'One nursery school for the whole district is a drop in the ocean.',
      ],
      [
        'Posadziliśmy dziesięć drzew. Może to *kropla w morzu*, ale za to w naszym parku.',
        'Мы посадили десять деревьев. Может, это и капля в море, зато в нашем парке.',
        'We planted ten trees. Maybe it’s a drop in the ocean, but at least it’s in our park.',
      ],
      [
        'Karolina odpisała na dwadzieścia maili. *Kropla w morzu*, w skrzynce czeka jeszcze tysiąc.',
        'Каролина ответила на двадцать писем. Капля в море: в ящике ждёт ещё тысяча.',
        'Karolina answered twenty emails. A drop in the ocean: there are another thousand waiting in her inbox.',
      ],
    ],
    [
      ['zaledwie *kropla w morzu*', 'всего лишь капля в море', 'a mere drop in the ocean'],
      ['*kropla w morzu* wydatków', 'капля в море расходов', 'a drop in the ocean of expenses'],
    ],
    [
      'Часто добавляют potrzeb: kropla w morzu potrzeb. А «последняя капля» – kropla, która przepełniła czarę.',
      'Poles often add potrzeb, “of needs”. The last straw is another drop: kropla, która przepełniła czarę.',
    ]
  ),
  'mieć związane ręce': page(
    [
      'Chcieć coś zrobić, ale nie móc, bo nie pozwalają na to przepisy albo inni ludzie.',
      'Хотеть что-то сделать, но не иметь права: мешают правила или другие люди.',
      'To want to do something but not be able to, because of the rules or other people.',
    ],
    [
      [
        'przykro mi, *mam związane ręce*',
        'к сожалению, у меня связаны руки',
        'I’m sorry, my hands are tied',
      ],
      ['sędzia *ma związane ręce*', 'у судьи связаны руки', 'the judge’s hands are tied'],
      [
        'bez podpisu dyrektora *mamy związane ręce*',
        'без подписи директора у нас связаны руки',
        'without the director’s signature our hands are tied',
      ],
      [
        'przez tę umowę *mieli związane ręce*',
        'из-за этого договора у них были связаны руки',
        'the contract tied their hands',
      ],
    ],
    [
      [
        'Bez pana zgody *mamy związane ręce*, dlatego prosimy o szybką odpowiedź.',
        'Без вашего согласия у нас связаны руки, поэтому просим ответить поскорее.',
        'Without your consent our hands are tied, so please reply soon.',
      ],
      [
        'Winda nie działa, a administracja *ma związane ręce* i poleca schody.',
        'Лифт не работает, а у управляющей компании связаны руки, и она рекомендует лестницу.',
        'The lift is out of order, the management’s hands are tied, and they recommend the stairs.',
      ],
      [
        'Obiecałam nikomu nie mówić, więc *mam związane ręce*, ale mogę pokazać zdjęcie.',
        'Я обещала никому не говорить, так что руки у меня связаны, но могу показать фотографию.',
        'I promised not to tell anyone, so my hands are tied, but I can show you a photo.',
      ],
    ],
    [
      [
        '*mieć związane ręce* przez przepisy',
        'быть связанным правилами',
        'to have your hands tied by the rules',
      ],
      [
        'niestety *mam związane ręce*',
        'увы, у меня связаны руки',
        'unfortunately my hands are tied',
      ],
    ],
    [
      'По-русски «у меня связаны руки», а по-польски с глаголом mieć: mam związane ręce.',
      'English says “my hands are tied”, but in Polish you have them tied: mam związane ręce.',
    ]
  ),
  'burza w szklance wody': page(
    [
      'Dużo hałasu i emocji z powodu czegoś mało ważnego.',
      'Много шума и эмоций из-за ерунды.',
      'A lot of noise and emotion about something unimportant.',
    ],
    [
      [
        'to tylko *burza w szklance wody*',
        'это просто буря в стакане воды',
        'it’s just a storm in a teacup',
      ],
      [
        'skończyło się *burzą w szklance wody*',
        'всё обернулось бурей в стакане воды',
        'it turned out to be a storm in a teacup',
      ],
      [
        'ten skandal to *burza w szklance wody*',
        'этот скандал – буря в стакане воды',
        'this scandal is a storm in a teacup',
      ],
      [
        'kolejna *burza w szklance wody* w internecie',
        'очередная буря в стакане воды в интернете',
        'yet another online storm in a teacup',
      ],
    ],
    [
      [
        'Media pisały o konflikcie w zespole, ale to była *burza w szklance wody*.',
        'СМИ писали о конфликте в группе, но это была буря в стакане воды.',
        'The media wrote about a conflict in the band, but it was a storm in a teacup.',
      ],
      [
        '*Burza w szklance wody*: mama i teściowa spierają się, czy do rosołu dodaje się cebulę.',
        'Буря в стакане воды: мама и свекровь спорят, кладут ли в бульон лук.',
        'A storm in a teacup: Mum and my mother-in-law are arguing about whether onion goes into chicken broth.',
      ],
      [
        'Z powodu jednego źle wysłanego maila zrobiła się *burza w szklance wody*, ale już jest spokojnie.',
        'Из-за одного письма не по адресу поднялась буря в стакане воды, но всё уже улеглось.',
        'One email sent to the wrong person caused a storm in a teacup, but things are calm now.',
      ],
    ],
    [
      [
        'zwykła *burza w szklance wody*',
        'обычная буря в стакане воды',
        'nothing but a storm in a teacup',
      ],
      [
        'okazać się *burzą w szklance wody*',
        'оказаться бурей в стакане воды',
        'to turn out to be a storm in a teacup',
      ],
    ],
    [
      'Без стакана burza – это прежде всего гроза: в прогнозе погоды речь о ней.',
      'In Polish it’s a glass of water, not a teacup. On its own, burza is above all a thunderstorm: that’s what it means in the forecast.',
    ]
  ),
  'mieć z głowy': page(
    [
      'Coś trudnego albo nudnego jest już zrobione i nie trzeba o tym myśleć.',
      'Неприятное дело сделано, можно больше о нём не думать.',
      'A tiresome job is finished and you needn’t think about it any more.',
    ],
    [
      ['*mam to z głowy*', 'с этим покончено', 'that’s out of the way'],
      [
        'zrób to dziś i *miej z głowy*',
        'сделай это сегодня, и дело с концом',
        'do it today and get it over with',
      ],
      [
        'egzaminy *mamy z głowy*',
        'с экзаменами мы разделались',
        'our exams are over and done with',
      ],
      ['chcę to *mieć z głowy*', 'хочу поскорее с этим разделаться', 'I want to get it over with'],
      [
        'jutro *będziesz to mieć z głowy*',
        'завтра ты с этим разделаешься',
        'it’ll be behind you tomorrow',
      ],
    ],
    [
      [
        'Idę do dentysty jeszcze dziś, chcę *mieć to z głowy* przed urlopem.',
        'Пойду к стоматологу сегодня же: хочу разделаться с этим до отпуска.',
        'I’m going to the dentist today, I want to get it over with before my holiday.',
      ],
      [
        'Teodor kupuje prezenty na Gwiazdkę w lipcu i od sierpnia *ma to z głowy*.',
        'Теодор покупает рождественские подарки в июле, и с августа у него об этом голова не болит.',
        'Teodor buys his Christmas presents in July, so from August on that’s out of the way.',
      ],
      [
        'Bałam się tego maila tydzień, a napisałam go w trzy minuty. *Mam to z głowy*.',
        'Я боялась этого письма неделю, а написала его за три минуты. С этим покончено.',
        'I dreaded that email for a week and then wrote it in three minutes. That’s over and done with.',
      ],
    ],
    [
      [
        'wreszcie *mieć coś z głowy*',
        'наконец разделаться с чем-то',
        'to finally have something out of the way',
      ],
      ['szybko *mieć to z głowy*', 'быстро с этим разделаться', 'to get it over with quickly'],
    ],
    [
      'Mieć na głowie – наоборот: забота ещё висит на человеке. Z głowy – дело уже сделано.',
      'Mieć na głowie is the opposite: the job is still on your plate. Z głowy means it’s off it.',
    ]
  ),
  'utknąć w martwym punkcie': page(
    [
      'Sprawa stoi w miejscu i nikt nie wie, co dalej.',
      'Дело встало, и никто не знает, как быть дальше.',
      'Things have stopped moving and nobody knows what to do next.',
    ],
    [
      [
        'negocjacje *utknęły w martwym punkcie*',
        'переговоры зашли в тупик',
        'the talks have reached a deadlock',
      ],
      ['projekt *utknął w martwym punkcie*', 'проект застрял', 'the project has ground to a halt'],
      [
        'jeśli nikt nie ustąpi, *utkniemy w martwym punkcie*',
        'если никто не уступит, мы зайдём в тупик',
        'if nobody gives way, we’ll reach a deadlock',
      ],
      ['łatwo *utknąć w martwym punkcie*', 'легко зайти в тупик', 'it’s easy to get stuck'],
      [
        'sprawa *utknęła w martwym punkcie*',
        'дело зашло в тупик',
        'the matter has reached a dead end',
      ],
    ],
    [
      [
        'Budowa drogi *utknęła w martwym punkcie*, bo zabrakło pieniędzy.',
        'Строительство дороги встало: кончились деньги.',
        'The building of the road has ground to a halt because the money ran out.',
      ],
      [
        'Mój polski *utknął w martwym punkcie*: wszystko rozumiem, ale odpowiadam tylko „mhm”.',
        'Мой польский застрял: всё понимаю, а отвечаю только «угу».',
        'My Polish has got stuck: I understand everything, but all I ever say is “mhm”.',
      ],
      [
        'Rozmowa o kolorze ścian *utknęła w martwym punkcie* przy trzydziestym odcieniu bieli.',
        'Разговор о цвете стен зашёл в тупик на тридцатом оттенке белого.',
        'The talks about the colour of the walls reached a deadlock at the thirtieth shade of white.',
      ],
    ],
    [
      [
        'rozmowy *utknęły w martwym punkcie*',
        'переговоры зашли в тупик',
        'the talks are deadlocked',
      ],
      [
        'śledztwo *utknęło w martwym punkcie*',
        'расследование зашло в тупик',
        'the investigation has reached a dead end',
      ],
    ],
    [
      'Martwy punkt – «мёртвая точка». Сдвинуть дело с неё – ruszyć z martwego punktu.',
      'Literally “to get stuck at a dead point”. To get things moving again is ruszyć z martwego punktu.',
    ]
  ),
  'od ręki': page(
    [
      'Od razu, na miejscu, bez czekania i umawiania się.',
      'Сразу, на месте, без ожидания и записи.',
      'Straight away, there and then, with no waiting and no appointment.',
    ],
    [
      ['naprawa *od ręki*', 'ремонт сразу, при клиенте', 'repairs while you wait'],
      ['załatwić coś *od ręki*', 'решить вопрос на месте', 'to sort something out on the spot'],
      ['dostałem kartę *od ręki*', 'мне сразу же выдали карту', 'I got the card on the spot'],
      ['nie da się tego zrobić *od ręki*', 'сразу это не сделать', 'it can’t be done on the spot'],
      [
        'zdjęcia do dowodu *od ręki*',
        'фото на удостоверение за пять минут',
        'ID photos while you wait',
      ],
    ],
    [
      [
        'W tym urzędzie numer PESEL dostałam *od ręki*.',
        'В этом учреждении номер PESEL мне дали сразу же.',
        'At this office I got my PESEL number on the spot.',
      ],
      [
        'Decyzję o kredycie bank wydał *od ręki*, za to na długopis czekaliśmy kwadrans.',
        'Решение по кредиту банк вынес сразу, зато ручку мы ждали четверть часа.',
        'The bank decided on the loan on the spot, but we waited a quarter of an hour for a pen.',
      ],
      [
        'Szewc wymieni fleki *od ręki*, proszę chwilę usiąść.',
        'Сапожник заменит набойки сразу, присядьте на минутку.',
        'The cobbler will replace your heel tips while you wait, please take a seat.',
      ],
    ],
    [
      ['zrobić *od ręki*', 'сделать сразу', 'to do on the spot'],
      [
        'wydać zaświadczenie *od ręki*',
        'сразу же выдать справку',
        'to issue a certificate on the spot',
      ],
    ],
    [
      '«Написать от руки» – это napisać ręcznie или odręcznie. А od ręki – сразу, пока человек ждёт.',
      'It has nothing to do with things made by hand, which is ręcznie. Od ręki is about how fast you get something.',
    ]
  ),
  'na oko': page(
    [
      'Bez mierzenia i ważenia, mniej więcej.',
      'Не измеряя и не взвешивая, примерно.',
      'Without measuring or weighing, more or less.',
    ],
    [
      ['*na oko* dwa kilo', 'на глаз килограмма два', 'about two kilos at a guess'],
      ['ma *na oko* czterdzieści lat', 'ему на вид лет сорок', 'he looks about forty'],
      ['gotuję *na oko*', 'я готовлю на глаз', 'I never measure when I cook'],
      [
        '*na oko* ta szafa się tu zmieści',
        'на глаз этот шкаф сюда войдёт',
        'by the look of it, this wardrobe will fit in here',
      ],
      [
        'tak *na oko*, ile to waży?',
        'так, на глазок, сколько это весит?',
        'roughly, how much does it weigh?',
      ],
    ],
    [
      [
        'Do dworca jest stąd *na oko* kilometr, zdążymy pieszo.',
        'Отсюда до вокзала примерно километр, успеем пешком.',
        'It’s roughly a kilometre from here to the station, we can make it on foot.',
      ],
      [
        'Teodor niczego nie robi *na oko*, nawet kanapki mierzy linijką.',
        'Теодор ничего не делает на глаз, даже бутерброды меряет линейкой.',
        'Teodor does nothing by eye, he even measures his sandwiches with a ruler.',
      ],
      [
        'Zasłony kupiłam *na oko*, więc okno mam eleganckie tylko do połowy.',
        'Шторы я купила на глаз, так что окно у меня элегантное только до половины.',
        'I bought the curtains by eye, so my window is elegant only halfway down.',
      ],
    ],
    [
      ['ocenić *na oko*', 'оценить на глаз', 'to judge by eye'],
      ['*na oko* dwadzieścia osób', 'на глаз человек двадцать', 'about twenty people at a guess'],
    ],
    [
      'Не путать с mieć kogoś na oku – не спускать с кого-то глаз, следить за ним.',
      'Mieć kogoś na oku is something else: to keep an eye on somebody. Na oko is only an estimate.',
    ]
  ),
  'na własną rękę': page(
    [
      'Bez niczyjej pomocy i często bez pytania o zgodę.',
      'Своими силами, без помощи и часто без разрешения.',
      'By yourself, without help and often without asking permission.',
    ],
    [
      [
        'zwiedzać *na własną rękę*',
        'осматривать город без экскурсовода',
        'to go sightseeing on your own',
      ],
      ['działać *na własną rękę*', 'действовать самостоятельно', 'to act on your own'],
      [
        'szukam mieszkania *na własną rękę*',
        'ищу квартиру своими силами, без агентства',
        'I’m looking for a flat on my own, without an agency',
      ],
      [
        'nie rób nic *na własną rękę*',
        'ничего не делай без спроса',
        'don’t do anything without asking first',
      ],
      [
        'zdecydował *na własną rękę*',
        'он решил сам, ни с кем не советуясь',
        'he decided without asking anybody',
      ],
    ],
    [
      [
        'Nie odstawiaj leków *na własną rękę*, zapytaj lekarza.',
        'Не бросай лекарства самовольно, спроси врача.',
        'Don’t stop taking your medicine on your own, ask a doctor.',
      ],
      [
        'Zwiedzaliśmy miasto *na własną rękę* i bardzo dokładnie poznaliśmy zajezdnię tramwajową.',
        'Мы осматривали город без экскурсовода и очень подробно изучили трамвайное депо.',
        'We explored the city on our own and got to know the tram depot very thoroughly.',
      ],
      [
        'Dziennikarka zaczęła *na własną rękę* sprawdzać, skąd wzięły się te pieniądze.',
        'Журналистка начала сама выяснять, откуда взялись эти деньги.',
        'The journalist began to find out on her own where the money had come from.',
      ],
    ],
    [
      ['leczyć się *na własną rękę*', 'лечиться без врача', 'to treat yourself without a doctor'],
      ['podróżować *na własną rękę*', 'путешествовать самостоятельно', 'to travel independently'],
    ],
    [
      'Это не «своими руками»: сделать что-то своими руками – zrobić własnoręcznie.',
      'It isn’t “with your own hands”, which is własnoręcznie. It’s about acting alone, often without permission.',
    ]
  ),
  'krok po kroku': page(
    [
      'Powoli i po kolei, jedna rzecz po drugiej.',
      'Не спеша и по порядку, одно за другим.',
      'Slowly and in order, one thing after another.',
    ],
    [
      ['instrukcja *krok po kroku*', 'пошаговая инструкция', 'step-by-step instructions'],
      [
        'wyjaśnij mi to *krok po kroku*',
        'объясни мне это шаг за шагом',
        'explain it to me step by step',
      ],
      ['przepis *krok po kroku*', 'пошаговый рецепт', 'a step-by-step recipe'],
      [
        '*krok po kroku* wracam do zdrowia',
        'шаг за шагом я выздоравливаю',
        'I’m getting better step by step',
      ],
      ['*krok po kroku* do celu', 'шаг за шагом к цели', 'step by step towards the goal'],
    ],
    [
      [
        'Na stronie urzędu jest opisane *krok po kroku*, jak złożyć wniosek.',
        'На сайте ведомства пошагово описано, как подать заявление.',
        'The office’s website explains step by step how to submit an application.',
      ],
      [
        'Dzejson *krok po kroku* przekonał klienta do loków, a klient chciał tylko zapytać o drogę.',
        'Джейсон шаг за шагом уговорил клиента на кудри, а тот хотел только спросить дорогу.',
        'Step by step Dzejson talked a customer into curls, and the man had only come in to ask the way.',
      ],
      [
        'Uczyliśmy się tańczyć *krok po kroku*, głównie po nogach partnera.',
        'Мы учились танцевать шаг за шагом, в основном по ногам партнёра.',
        'We learned to dance step by step, mostly on each other’s feet.',
      ],
    ],
    [
      ['wyjaśniać *krok po kroku*', 'объяснять шаг за шагом', 'to explain step by step'],
      ['robić coś *krok po kroku*', 'делать что-то постепенно', 'to do something step by step'],
    ],
    [
      'По тому же образцу: dzień po dniu – день за днём, rok po roku – год за годом.',
      'The same pattern works elsewhere: dzień po dniu is day after day, rok po roku is year after year.',
    ]
  ),
  'klamka zapadła': page(
    [
      'Decyzja jest ostateczna i nie da się jej zmienić.',
      'Решение окончательное, и изменить его уже нельзя.',
      'The decision is final and can’t be changed.',
    ],
    [
      ['*klamka zapadła*, wyjeżdżamy', 'всё решено, мы уезжаем', 'it’s decided, we’re leaving'],
      ['za późno, *klamka zapadła*', 'поздно, пути назад нет', 'too late, there’s no going back'],
      ['czy *klamka zapadła*?', 'это уже окончательно?', 'is it final?'],
      ['*klamka jeszcze nie zapadła*', 'ещё ничего не решено', 'nothing is final yet'],
    ],
    [
      [
        'Bilety kupione, urlop podpisany, *klamka zapadła*.',
        'Билеты куплены, отпуск подписан, пути назад нет.',
        'The tickets are bought, the leave is approved, there’s no going back.',
      ],
      [
        'Rada miasta głosowała wczoraj i *klamka zapadła*: kino zostaje.',
        'Городской совет вчера проголосовал, решение окончательное: кинотеатр остаётся.',
        'The city council voted yesterday and the decision is final: the cinema stays.',
      ],
      [
        '*Klamka zapadła*, profesor kupił telefon. Trzyma go w sejfie, żeby się nie zgubił.',
        'Свершилось: профессор купил телефон. Держит его в сейфе, чтобы не потерялся.',
        'There’s no going back: the professor has bought a phone. He keeps it in a safe so that it doesn’t get lost.',
      ],
    ],
    [
      [
        '*klamka zapadła* i nie ma odwrotu',
        'всё решено, назад пути нет',
        'the die is cast and there’s no turning back',
      ],
      ['skoro *klamka zapadła*', 'раз уж всё решено', 'since it’s settled'],
    ],
    [
      'Klamka – это дверная ручка: дверь закрылась, и назад не выйти. Почти всегда в прошедшем времени: klamka zapadła.',
      'Klamka is a door handle: the door has shut behind you. It’s nearly always in the past tense: klamka zapadła.',
    ]
  ),
  'iść jak po maśle': page(
    [
      'Coś udaje się łatwo, szybko i bez problemów.',
      'Дело движется легко, быстро и без помех.',
      'Something goes easily, quickly and without a hitch.',
    ],
    [
      [
        'wszystko *idzie jak po maśle*',
        'всё идёт как по маслу',
        'everything’s going like clockwork',
      ],
      [
        'rozmowa *poszła jak po maśle*',
        'разговор прошёл как по маслу',
        'the interview went smoothly',
      ],
      [
        'pierwsze zadania *szły jak po maśle*',
        'первые задания шли как по маслу',
        'the first exercises went smoothly',
      ],
      ['teraz *pójdzie jak po maśle*', 'теперь пойдёт как по маслу', 'now it’ll go like clockwork'],
    ],
    [
      [
        'Odprawa *poszła jak po maśle*, po dziesięciu minutach byliśmy przy bramce.',
        'Регистрация прошла как по маслу: через десять минут мы были у выхода на посадку.',
        'Check-in went like clockwork, and ten minutes later we were at the gate.',
      ],
      [
        'Próba *szła jak po maśle*, dopóki Bociana nie otworzyła okna i nie dołączyły psy.',
        'Репетиция шла как по маслу, пока Бочана не открыла окно и не подключились собаки.',
        'The rehearsal was going like clockwork until Bociana opened the window and the dogs joined in.',
      ],
      [
        'Jeśli wyślesz wszystkie dokumenty naraz, sprawa *pójdzie jak po maśle*.',
        'Если отправить все документы сразу, дело пойдёт как по маслу.',
        'If you send all the documents at once, everything will go like clockwork.',
      ],
    ],
    [
      [
        'wszystko *poszło jak po maśle*',
        'всё прошло как по маслу',
        'everything went like clockwork',
      ],
      [
        'dalej *poszło jak po maśle*',
        'дальше пошло как по маслу',
        'from there on it went like clockwork',
      ],
    ],
    [
      'Наоборот – iść jak po grudzie: с большим трудом, будто по мёрзлой земле.',
      'Literally “to go as if over butter”. The opposite is iść jak po grudzie, “as if over frozen ground”: to be hard going.',
    ]
  ),
  'gra niewarta świeczki': page(
    [
      'Zysk jest za mały w porównaniu z wysiłkiem.',
      'Выгода слишком мала для таких усилий.',
      'The gain is too small for the effort it takes.',
    ],
    [
      ['to *gra niewarta świeczki*', 'игра не стоит свеч', 'it’s not worth it'],
      [
        'dajmy spokój, *gra niewarta świeczki*',
        'давай бросим, игра не стоит свеч',
        'let’s drop it, it’s not worth the trouble',
      ],
      [
        'dla mnie to *gra niewarta świeczki*',
        'для меня игра не стоит свеч',
        'for me it’s not worth the effort',
      ],
      [
        'czy to nie *gra niewarta świeczki*?',
        'а стоит ли игра свеч?',
        'is it really worth the effort?',
      ],
    ],
    [
      [
        'Naprawa kosztuje więcej niż nowa pralka, więc *gra niewarta świeczki*.',
        'Ремонт стоит дороже новой стиральной машины, так что игра не стоит свеч.',
        'The repair costs more than a new washing machine, so it isn’t worth the trouble.',
      ],
      [
        'Kłótnia z automatem o dwa złote to *gra niewarta świeczki*. Przegrałam.',
        'Спорить с автоматом из-за двух злотых – игра не стоит свеч. Я проиграла.',
        'Arguing with a vending machine over two zlotys isn’t worth the trouble. I lost.',
      ],
      [
        'Pan Rudek policzył schody do skrzynki na listy i uznał, że *gra niewarta świeczki*.',
        'Рудек посчитал ступеньки до почтового ящика и решил, что игра не стоит свеч.',
        'Rudek counted the steps down to the letterbox and decided it wasn’t worth the trouble.',
      ],
    ],
    [
      [
        'uznać, że *gra niewarta świeczki*',
        'решить, что игра не стоит свеч',
        'to decide it isn’t worth the trouble',
      ],
      [
        'to chyba *gra niewarta świeczki*',
        'похоже, игра не стоит свеч',
        'it’s probably not worth it',
      ],
    ],
    [
      'Глагола «стоит» здесь нет, и свечка одна: to gra niewarta świeczki.',
      'It’s the same picture as the old English “not worth the candle”, but in Polish it’s still what people say every day.',
    ]
  ),
  'flaki z olejem': page(
    [
      'Coś bardzo nudnego: film, książka, zebranie.',
      'Что-то ужасно скучное: фильм, книга, собрание.',
      'Something terribly boring: a film, a book, a meeting.',
    ],
    [
      ['nudny jak *flaki z olejem*', 'скучный до зевоты', 'as dull as ditchwater'],
      ['ta książka to *flaki z olejem*', 'эта книга – скука смертная', 'this book is deadly dull'],
      [
        'zebranie było nudne jak *flaki z olejem*',
        'собрание было скучнее некуда',
        'the meeting was as dull as ditchwater',
      ],
      [
        '*flaki z olejem*, wyłącz to',
        'скука смертная, выключи',
        'it’s like watching paint dry, turn it off',
      ],
    ],
    [
      [
        'Pierwszy sezon jest świetny, a drugi to *flaki z olejem*.',
        'Первый сезон отличный, а второй – скука смертная.',
        'The first season is great, the second is deadly dull.',
      ],
      [
        'Szkolenie było nudne jak *flaki z olejem*, ale dla tych kanapek warto było zostać.',
        'Тренинг был скучнее некуда, но ради тех бутербродов стоило остаться.',
        'The training was as dull as ditchwater, but the sandwiches were worth staying for.',
      ],
      [
        'Dla Teodora instrukcja zmywarki to powieść, dla reszty *flaki z olejem*.',
        'Для Теодора инструкция к посудомойке – роман, для остальных – тоска зелёная.',
        'To Teodor a dishwasher manual is a novel, to everyone else it’s as dull as ditchwater.',
      ],
    ],
    [
      ['straszne *flaki z olejem*', 'жуткая тоска', 'terribly dull stuff'],
      ['ciągnąć się jak *flaki z olejem*', 'тянуться бесконечно и скучно', 'to drag on and on'],
    ],
    [
      'Flaki – это рубец и густой суп из него. Суп многие любят, а flaki z olejem – всегда о скуке.',
      'Flaki is tripe, and also a popular soup made with it. The soup may be delicious, but flaki z olejem is always about boredom.',
    ]
  ),
  'musztarda po obiedzie': page(
    [
      'Coś przychodzi za późno i już się nie przyda.',
      'Что-то приходит слишком поздно, когда уже не пригодится.',
      'Something comes too late, when nobody needs it any more.',
    ],
    [
      ['to już *musztarda po obiedzie*', 'поздно, поезд ушёл', 'it’s too late now'],
      [
        'twoja rada to *musztarda po obiedzie*',
        'твой совет уже ни к чему',
        'your advice comes too late',
      ],
      [
        'przeprosiny po roku to *musztarda po obiedzie*',
        'извиняться через год уже поздно',
        'an apology a year later is no use to anybody',
      ],
      ['niestety, *musztarda po obiedzie*', 'увы, поезд ушёл', 'sadly, it’s too late to help'],
    ],
    [
      [
        'Te notatki to *musztarda po obiedzie*, egzamin był wczoraj.',
        'Эти конспекты уже ни к чему, экзамен был вчера.',
        'These notes are no use now, the exam was yesterday.',
      ],
      [
        'Od dziś działają światła na skrzyżowaniu. Dla mojego zderzaka to *musztarda po obiedzie*.',
        'С сегодняшнего дня на перекрёстке работает светофор. Моему бамперу он уже не поможет.',
        'As of today there are traffic lights at the crossroads. Too late for my bumper.',
      ],
      [
        'Karolina znalazła idealną odpowiedź dopiero w tramwaju. *Musztarda po obiedzie*, ale jaka dobra!',
        'Каролина придумала идеальный ответ уже в трамвае. Поздно, зато какой ответ!',
        'Karolina thought of the perfect reply only on the tram. Too late, but what a reply!',
      ],
    ],
    [
      [
        'typowa *musztarda po obiedzie*',
        'типичный случай: поздно спохватились',
        'a typical case of too little, too late',
      ],
      ['okazać się *musztardą po obiedzie*', 'прийти слишком поздно', 'to come too late to help'],
    ],
    [
      'Дословно «горчица после обеда». По-русски о том же говорят «дорога ложка к обеду».',
      'Literally “mustard after lunch”: obiad is the main meal of the day, and mustard is no use once it’s over.',
    ]
  ),
  'w mgnieniu oka': page(
    [
      'Bardzo szybko, zanim zdążysz mrugnąć.',
      'Так быстро, что и моргнуть не успеешь.',
      'So fast that you don’t even have time to blink.',
    ],
    [
      ['zniknąć *w mgnieniu oka*', 'исчезнуть в мгновение ока', 'to vanish in the blink of an eye'],
      ['zrobię to *w mgnieniu oka*', 'сделаю это мигом', 'I’ll do it in no time'],
      [
        'wszystko zmieniło się *w mgnieniu oka*',
        'всё изменилось в мгновение ока',
        'everything changed in the blink of an eye',
      ],
      ['zasnęła *w mgnieniu oka*', 'она мигом уснула', 'she was asleep in no time'],
    ],
    [
      [
        'Pogoda w górach potrafi się zmienić *w mgnieniu oka*.',
        'Погода в горах может измениться в мгновение ока.',
        'The weather in the mountains can change in the blink of an eye.',
      ],
      [
        'Bilety na ten koncert sprzedały się *w mgnieniu oka*.',
        'Билеты на этот концерт разлетелись в мгновение ока.',
        'Tickets for that concert sold out in the blink of an eye.',
      ],
      [
        'Na słowo „sprzątamy” dzieci znikają *w mgnieniu oka*, razem z mężem.',
        'При слове «уборка» дети исчезают в мгновение ока, вместе с мужем.',
        'At the word “cleaning”, the children vanish in the blink of an eye, and so does my husband.',
      ],
    ],
    [
      [
        'zdarzyć się *w mgnieniu oka*',
        'случиться в мгновение ока',
        'to happen in the blink of an eye',
      ],
      ['rozwiązać coś *w mgnieniu oka*', 'мигом решить что-то', 'to solve something in no time'],
    ],
    [
      'Mgnienie – слово книжное и живёт почти только в этом выражении. «Моргать» – mrugać.',
      'Mgnienie hardly ever appears outside this expression. The everyday verb “to blink” is mrugać.',
    ]
  ),
};
