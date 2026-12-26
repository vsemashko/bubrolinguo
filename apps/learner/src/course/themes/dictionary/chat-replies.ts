import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'no raczej': page(
    [
      'Odpowiadasz znajomemu, że tak, bo dla ciebie to oczywiste.',
      'Так отвечают друзьям, когда ответ кажется очевидным. Конечно же, да!',
      'A friendly, emphatic yes when the answer seems obvious to you.',
    ],
    [
      ['*no raczej*, że tak', 'ну конечно же', 'of course I do'],
      ['jedziesz? – *No raczej*!', 'едешь? – А то!', 'coming along? – You bet!'],
      ['*no raczej*, już się ubieram', 'конечно, уже одеваюсь', 'of course, I’m getting dressed'],
      ['*no raczej*, znam tę grę', 'ещё бы, я знаю эту игру', 'of course I know that game'],
    ],
    [
      [
        '– Wiesz, gdzie są najlepsze zapiekanki? – *No raczej*! Mieszkam tu od dziecka.',
        '– Знаешь, где самые вкусные горячие багеты с начинкой? – Ещё бы! Я тут с детства живу.',
        '– Know where to get the best toasted baguettes? – You bet! I grew up here.',
      ],
      [
        '– Zabrać cię po pracy? – *No raczej*, w taki deszcz!',
        '– Забрать тебя после работы? – Ещё бы, в такой дождь!',
        '– Want a lift after work? – You bet, in this rain!',
      ],
      [
        '– Pamiętasz nasze hasło do Wi-Fi? – *No raczej*, to moje imię.',
        '– Помнишь наш пароль от вайфая? – А то, это же моё имя.',
        '– Remember our Wi-Fi password? – Of course I do, it’s my name.',
      ],
    ],
    [
      ['*no raczej*, że pamiętam', 'ещё бы мне не помнить', 'of course I remember'],
      ['*no raczej*, nie inaczej', 'а то, как же иначе', 'you bet, no doubt about it'],
    ],
    [
      'Raczej tak означает «скорее да». Короткое No raczej! с улыбкой звучит как уверенное «а то!».',
      'Raczej tak means ‘probably’. A brisk No raczej! with a smile makes the yes sound obvious.',
    ]
  ),
  'no proszę': page(
    [
      'Coś cię zaskakuje i chcesz, żeby ktoś jeszcze to zauważył.',
      'Так выражают удивление и обращают внимание собеседника на что-то неожиданное.',
      'You’ve just noticed something unexpected and want to draw attention to it.',
    ],
    [
      ['*no proszę*, jaka zmiana!', 'надо же, какая перемена!', 'well, what a change!'],
      [
        '*no proszę*, jednak działa',
        'надо же, всё-таки работает',
        'well, look at that, it does work',
      ],
      ['*no proszę*, są i klucze!', 'надо же, а вот и ключи!', 'well, there are the keys!'],
      ['*no proszę*, już czyta', 'вот это да, уже читает', 'well, look who’s reading already'],
    ],
    [
      [
        '– To mój pierwszy chleb. – *No proszę*, zupełnie jak z piekarni!',
        '– Это мой первый хлеб. – Вот это да, прямо как из пекарни!',
        '– This is my first loaf. – Well, look at that! Just like one from the bakery.',
      ],
      [
        '*No proszę*, jednak znaleźli miejsce na rowery w naszym bloku.',
        'Надо же, в нашем доме всё-таки нашли место для велосипедов.',
        'Well, they’ve found space for bikes in our block after all.',
      ],
      [
        '– Tata zaczął chodzić na jogę. – *No proszę*! Zawsze mówił, że to nudy.',
        '– Папа начал ходить на йогу. – Надо же! Всегда говорил, что это скучно.',
        '– Dad’s taken up yoga. – Well, well! He always said it was boring.',
      ],
    ],
    [
      ['*no proszę*, kto przyszedł!', 'надо же, кто пришёл!', 'well, look who’s here!'],
      ['*no proszę*, proszę!', 'ну надо же!', 'well, well, well!'],
    ],
    [
      'Здесь proszę выражает удивление. Протяжное No proszę может прозвучать иронично.',
      'Here proszę expresses surprise. Drawing out the vowels in No proszę can give it an ironic edge.',
    ]
  ),
  'jak najbardziej': page(
    [
      'Zdecydowanie potwierdzasz, że coś jest możliwe, dozwolone lub ci odpowiada.',
      'Так уверенно подтверждают, что что-то возможно, разрешено или вполне подходит.',
      'A definite yes when something is possible, allowed or perfectly fine with you.',
    ],
    [
      ['czy mogę? – *Jak najbardziej*!', 'можно? – Безусловно!', 'may I? – Absolutely!'],
      ['*jak najbardziej* można', 'конечно можно', 'that’s perfectly fine'],
      ['*jak najbardziej* się zgadzam', 'полностью поддерживаю', 'I absolutely agree'],
      ['to *jak najbardziej* możliwe', 'это вполне возможно', 'that’s perfectly possible'],
    ],
    [
      [
        '– Czy mogę prosić o fakturę? – *Jak najbardziej*. Poproszę NIP.',
        '– Можно попросить счёт-фактуру? – Конечно. Назовите, пожалуйста, налоговый номер.',
        '– Could I have an invoice? – Certainly. May I have your tax number?',
      ],
      [
        '– Pasuje pani czwartek po południu? – *Jak najbardziej*.',
        '– Вам подходит четверг после обеда? – Да, вполне.',
        '– Does Thursday afternoon suit you? – Absolutely.',
      ],
      [
        'Ta oferta jest *jak najbardziej* aktualna. Kiedy chce pan obejrzeć mieszkanie?',
        'Объявление по-прежнему актуально. Когда вы хотите посмотреть квартиру?',
        'The flat is definitely still available. When would you like to view it?',
      ],
    ],
    [
      ['tak, *jak najbardziej*', 'да, безусловно', 'yes, absolutely'],
      ['*jak najbardziej* na tak', 'целиком и полностью за', 'definitely in favour'],
    ],
    [
      'Отвечая на просьбу, можно сказать просто Jak najbardziej. Это уверенное «да», уместное и в разговоре с клиентом.',
      'Jak najbardziej works on its own as a definite yes to a request. It’s suitable when speaking to a customer too.',
    ]
  ),
  'chyba żartujesz': page(
    [
      'Trudno ci uwierzyć w to, co słyszysz, albo uważasz propozycję za absurdalną.',
      'Так реагируют на невероятную новость или на предложение, которое кажется нелепым.',
      'You find the news hard to believe or think a suggestion is ridiculous.',
    ],
    [
      [
        '*chyba żartujesz* z tą ceną',
        'ты, наверное, шутишь насчёт цены',
        'you must be joking about the price',
      ],
      ['ty *chyba żartujesz*!', 'да ты шутишь!', 'you’ve got to be joking!'],
      ['*chyba żartujesz*, teraz?', 'ты шутишь, прямо сейчас?', 'you’re joking, now?'],
      [
        '*chyba żartujecie*, aż tyle?',
        'вы шутите, так много?',
        'you lot must be joking, that much?',
      ],
    ],
    [
      [
        '– Do najbliższego sklepu jest pięć kilometrów. – *Chyba żartujesz*! A my bez auta.',
        '– До ближайшего магазина пять километров. – Ты шутишь! А мы без машины.',
        '– The nearest shop is five kilometres away. – You’re joking! And we haven’t got a car.',
      ],
      [
        '– Pomożesz mi malować w Wigilię? – *Chyba żartujesz*!',
        '– Поможешь мне с покраской в сочельник? – Ты, наверное, шутишь!',
        '– Will you help me paint on Christmas Eve? – You must be joking!',
      ],
      [
        '*Chyba żartujesz*, ten maluch już chodzi do szkoły?',
        'Ты шутишь, этот малыш уже ходит в школу?',
        'You’re kidding, is that little boy at school already?',
      ],
    ],
    [
      ['*chyba sobie żartujesz*', 'ты, видно, шутишь', 'you must be having me on'],
      ['*chyba żartujesz*, prawda?', 'ты же шутишь, да?', 'you’re joking, right?'],
    ],
    [
      'Chyba слегка смягчает возражение. Если сказать резко, получится отказ. С незнакомым человеком безопаснее спросить Naprawdę?',
      'Chyba softens the objection a little. Said sharply, this can be a refusal. Naprawdę? is safer with a stranger.',
    ]
  ),
  'wielkie dzięki': page(
    [
      'Dziękujesz komuś serdecznie, zwykle gdy jesteście na ty.',
      'Так от души благодарят человека, с которым общаются на «ты».',
      'A warm way to thank someone you’re on familiar terms with.',
    ],
    [
      ['*wielkie dzięki* za pomoc', 'огромное спасибо за помощь', 'thanks so much for the help'],
      [
        '*wielkie dzięki* za wczoraj',
        'огромное спасибо за вчерашний день',
        'thanks so much for yesterday',
      ],
      [
        '*wielkie dzięki*, że jesteś',
        'огромное спасибо, что ты рядом',
        'thanks so much for being here',
      ],
      [
        '*wielkie dzięki* dla całej ekipy',
        'огромное спасибо всей команде',
        'a big thank you to the whole team',
      ],
    ],
    [
      [
        '– Wrzuciłam ci zdjęcia do folderu. – *Wielkie dzięki*, zaraz zajrzę.',
        '– Я скинула тебе фотографии в папку. – Огромное спасибо, сейчас гляну.',
        '– I’ve put the photos in your folder. – Thanks so much, I’ll have a look now.',
      ],
      [
        '*Wielkie dzięki* za przepis, pierwszy raz wyszły mi takie puszyste racuchy z jabłkami.',
        'Огромное спасибо за рецепт, у меня впервые получились такие пышные оладьи с яблоками.',
        'Thanks so much for the recipe. My apple fritters have never been this fluffy.',
      ],
      [
        '*Wielkie dzięki*, że przyszliście mimo deszczu.',
        'Огромное спасибо, что пришли, несмотря на дождь.',
        'Thanks so much for coming despite the rain.',
      ],
    ],
    [
      [
        '*dzięki wielkie* za namiary',
        'большое спасибо за контактные данные',
        'thanks so much for the contact details',
      ],
      ['jeszcze raz *wielkie dzięki*', 'ещё раз огромное спасибо', 'thanks so much again'],
    ],
    [
      'В разговоре можно поменять слова местами и сказать Dzięki wielkie! В официальном письме подойдёт Bardzo dziękuję.',
      'Both Wielkie dzięki! and Dzięki wielkie! sound natural. Bardzo dziękuję works well in a formal email.',
    ]
  ),
  'nie ma za co': page(
    [
      'Odpowiadasz na podziękowanie. Chcesz dać znać, że pomoc nie była dla ciebie kłopotem.',
      'Так отвечают на благодарность, когда хотят сказать, что помочь было нетрудно.',
      'A reply to thanks that tells the other person it was no trouble to help.',
    ],
    [
      ['dziękuję! – *Nie ma za co*!', 'спасибо! – Не за что!', 'thank you! – You’re welcome!'],
      ['*nie ma za co*, drobiazg', 'не за что, пустяки', 'don’t mention it, it was nothing'],
      [
        '*nie ma za co*, zawsze chętnie pomogę',
        'не за что, всегда с радостью помогу',
        'you’re welcome, always happy to help',
      ],
      ['*nie ma za co*, miłego dnia', 'не за что, хорошего дня', 'you’re welcome, have a good day'],
    ],
    [
      [
        '– Dziękuję, że pani zaczekała. – *Nie ma za co*, mam jeszcze chwilę.',
        '– Спасибо, что подождали. – Не за что, у меня ещё есть немного времени.',
        '– Thank you for waiting. – You’re welcome, I’ve still got a minute.',
      ],
      [
        '– Dzięki za parasol! – *Nie ma za co*. Oddasz jutro.',
        '– Спасибо за зонт! – Не за что. Завтра вернёшь.',
        '– Thanks for the umbrella! – No problem. You can give it back tomorrow.',
      ],
      [
        '– Piękne kwiaty, dziękuję! – *Nie ma za co*. Wiem, że lubisz tulipany.',
        '– Какие красивые цветы, спасибо! – Не за что. Я знаю, что ты любишь тюльпаны.',
        '– Lovely flowers, thank you! – My pleasure. I know you like tulips.',
      ],
    ],
    [
      ['ależ *nie ma za co*!', 'да что вы, не за что!', 'oh, don’t mention it!'],
      ['naprawdę *nie ma za co*', 'правда, не за что', 'really, it was no trouble'],
    ],
    [
      'Так отвечают на «спасибо» и друзьям, и незнакомым людям. Близкое Nie ma sprawy подходит ещё и для ответа на просьбу.',
      'This works with friends and strangers alike. Keep it for a reply to thanks. Nie ma sprawy also works when someone asks for a favour.',
    ]
  ),
  'a jak myślisz': page(
    [
      'Pytasz o zdanie rozmówcy albo z uśmiechem prosisz, żeby sam odgadł odpowiedź.',
      'Так узнают мнение собеседника или с улыбкой предлагают ему угадать ответ.',
      'You ask for someone’s view or playfully invite them to guess the answer.',
    ],
    [
      ['*a jak myślisz*, zdążymy?', 'а ты как думаешь, мы успеем?', 'do you reckon we’ll make it?'],
      [
        '*a jak myślisz*, kto wygra?',
        'а ты как думаешь, кто победит?',
        'who do you think will win?',
      ],
      ['*a jak myślisz*, warto?', 'а как думаешь, стоит?', 'do you reckon it’s worth it?'],
      [
        '*a jak myślicie*, co wybrać?',
        'а вы как думаете, что выбрать?',
        'which one do you all think I should pick?',
      ],
    ],
    [
      [
        '– Co jest w pudełku? – *A jak myślisz*? Potrząśnij nim.',
        '– Что в коробке? – А ты как думаешь? Потряси её.',
        '– What’s in the box? – What do you reckon? Give it a shake.',
      ],
      [
        'Ja bym skręciła w lewo. *A jak myślisz*?',
        'Я бы повернула налево. А ты как думаешь?',
        'I’d turn left. What do you think?',
      ],
      [
        '– Udało ci się dostać bilety? – *A jak myślisz*? Wybieraj miejsce!',
        '– Получилось достать билеты? – А ты как думаешь? Выбирай место!',
        '– Did you manage to get tickets? – What do you reckon? Pick a seat!',
      ],
    ],
    [
      ['*a ty jak myślisz*?', 'а ты как считаешь?', 'and what do you think?'],
      ['*a jak pan myśli*?', 'а вы как думаете? (мужчине)', 'what do you think, sir?'],
    ],
    [
      'Если ответ очевиден, резкое A jak myślisz? прозвучит как «а то непонятно!». Вежливые варианты — A jak pani myśli? и A jak pan myśli?',
      'A sharp A jak myślisz? can sound like ‘Isn’t it obvious?’ To ask politely, say A jak pani myśli? or A jak pan myśli?',
    ]
  ),
  'o kurczę': page(
    [
      'Mówisz tak, gdy coś cię zaskoczy, przestraszy albo gdy nagle coś ci się przypomni.',
      'Так восклицают от неожиданности или испуга, а ещё когда вдруг вспоминают что-то важное.',
      'A mild exclamation when something startles you or you suddenly remember something important.',
    ],
    [
      ['*o kurczę*, już tak późno?', 'ой, уже так поздно?', 'oh heck, is it that late?'],
      ['*o kurczę*, ale wysoko!', 'ух ты, как высоко!', 'blimey, that’s high!'],
      ['*o kurczę*, mój autobus!', 'ой, мой автобус!', 'oh no, my bus!'],
      ['*o kurczę*, zapomniałam!', 'ой, блин, я забыла!', 'oh heck, I forgot!'],
    ],
    [
      [
        '– Coś ci dymi w kuchni. – *O kurczę*, tosty!',
        '– У тебя на кухне что-то дымится. – Ой, блин, тосты!',
        '– Something’s smoking in your kitchen. – Oh heck, the toast!',
      ],
      [
        '*O kurczę*, nie wiedziałem, że z tego okna widać morze!',
        'Вот это да, я не знал, что из этого окна видно море!',
        'Blimey, I didn’t know you could see the sea from this window!',
      ],
      [
        '*O kurczę*, a ja mam na nogach dwa różne buty!',
        'Ой, а у меня на ногах два разных ботинка!',
        'Oh heck, I’ve got two different shoes on!',
      ],
    ],
    [
      ['*kurczę* blade!', 'вот блин!', 'oh, for goodness’ sake!'],
      ['*o kurczę*, co teraz?', 'ой, что теперь делать?', 'oh heck, what now?'],
    ],
    [
      'Мягкое ругательство для неформального разговора. На конце пишут ę, хотя в быстрой речи часто слышится обычное e.',
      'This is a mild, informal swear word. Write ę at the end even when it sounds like e in quick speech.',
    ]
  ),
  'nie bardzo': page(
    [
      'Delikatnie mówisz, że czegoś nie chcesz, nie możesz albo nie do końca rozumiesz.',
      'Так мягко отказываются или признаются, что что-то не получается или не совсем понятно.',
      'A gentle way to say you’d rather not, you can’t or you don’t quite understand.',
    ],
    [
      ['*nie bardzo* mam czas', 'у меня сейчас со временем не очень', 'I haven’t really got time'],
      ['*nie bardzo* rozumiem', 'не совсем понимаю', 'I don’t quite understand'],
      ['*nie bardzo* mi pasuje', 'мне не очень удобно', 'it doesn’t really suit me'],
      [
        '*nie bardzo* wiem, jak zacząć',
        'не очень понимаю, с чего начать',
        'I’m not quite sure how to start',
      ],
    ],
    [
      [
        '– Masz ochotę na spacer? – *Nie bardzo*, przemokłam już w drodze do domu.',
        '– Хочешь прогуляться? – Не особо, я и так промокла по дороге домой.',
        '– Fancy a walk? – Not really. I got soaked on the way home.',
      ],
      [
        '*Nie bardzo* wiem, do kogo się z tym zgłosić.',
        'Я не совсем понимаю, к кому с этим обратиться.',
        'I’m not quite sure who to go to about this.',
      ],
      [
        '– Wygodnie ci z tyłu? – *Nie bardzo*. Mogę się przesiąść?',
        '– Тебе удобно сзади? – Не очень. Можно я пересяду?',
        '– Are you comfortable in the back? – Not really. Can I move?',
      ],
    ],
    [
      ['tak *nie bardzo*', 'как-то не очень', 'not really, to be honest'],
      ['*nie za bardzo* mi się chce', 'что-то мне не особо хочется', 'I don’t really feel like it'],
    ],
    [
      'Самостоятельное Nie bardzo часто служит мягким отказом. Порядок важен. Bardzo nie chcę значит «я очень не хочу».',
      'On its own, Nie bardzo often softens a refusal. Word order matters. Bardzo nie chcę means ‘I really don’t want to’.',
    ]
  ),
  'bez jaj': page(
    [
      'Nie dowierzasz temu, co słyszysz, albo protestujesz, bo ktoś wymaga od ciebie za dużo.',
      'Так выражают недоверие или возмущаются, когда от тебя требуют слишком многого.',
      'You can’t believe what you’re hearing or you think someone’s asking too much of you.',
    ],
    [
      ['no *bez jaj*!', 'да ладно тебе!', 'oh, come off it!'],
      ['*bez jaj*, serio?', 'да ладно, серьёзно?', 'come off it, seriously?'],
      [
        '*bez jaj*, mów prawdę',
        'хватит прикалываться, говори правду',
        'stop messing about, tell me the truth',
      ],
      ['ej, *bez jaj*, dobra?', 'эй, давай без приколов, ладно?', 'hey, stop messing about, OK?'],
    ],
    [
      [
        '– Mam sam wnieść tę kanapę? *Bez jaj*, pomóż mi! – Już idę.',
        '– Мне самому тащить этот диван? Да ладно тебе, помоги! – Уже иду.',
        '– Am I supposed to carry this sofa up on my own? Come off it, give me a hand! – Coming!',
      ],
      [
        '– Podobno szef zapisał nas na maraton. – *Bez jaj*! Kto ci to powiedział?',
        '– Говорят, начальник записал нас на марафон. – Да ладно! Кто тебе это сказал?',
        '– Apparently the boss has signed us up for a marathon. – You’re kidding! Who told you?',
      ],
      [
        '*Bez jaj*, przecież dopiero wczoraj kupiłeś ten rower! Już go sprzedajesz?',
        'Да ладно, ты же только вчера купил этот велосипед! Уже продаёшь?',
        'Come off it, you only bought that bike yesterday! You’re selling it already?',
      ],
    ],
    [
      ['teraz *bez jaj*', 'а теперь без шуток', 'all joking aside now'],
      ['tak całkiem *bez jaj*', 'если совсем без приколов', 'in all seriousness'],
    ],
    [
      'Фразу лучше оставить для друзей. С незнакомым человеком она может прозвучать грубовато. Мягче спросить Naprawdę? или сказать Bez żartów!',
      'Best kept for close friends, as it can sound brusque with strangers. Naprawdę? or Bez żartów! is a milder option.',
    ]
  ),
  'co ty mówisz': page(
    [
      'Słyszysz coś zaskakującego i chcesz się upewnić, że to prawda.',
      'Так переспрашивают, когда новость застала врасплох и в неё трудно поверить.',
      'You’ve heard something surprising and want to check whether it’s true.',
    ],
    [
      ['*co ty mówisz*, naprawdę?', 'да ты что, правда?', 'really, is that true?'],
      ['*co ty mówisz*, już?', 'да ты что, уже?', 'what, already?'],
      ['*co ty mówisz*, aż tyle?', 'да ты что, так много?', 'really, that much?'],
      ['*co wy mówicie*, dzisiaj?', 'да вы что, сегодня?', 'you’re kidding, today?'],
    ],
    [
      [
        '– Asia wraca z Australii na stałe. – *Co ty mówisz*? Od kiedy to wiesz?',
        '– Ася возвращается из Австралии насовсем. – Да ты что? Давно знаешь?',
        '– Asia’s coming back from Australia for good. – Really? How long have you known?',
      ],
      [
        '– Przenieśli nam egzamin na czerwiec. – *Co ty mówisz*? Pokaż wiadomość.',
        '– Нам перенесли экзамен на июнь. – Да ты что? Покажи сообщение.',
        '– They’ve moved our exam to June. – You’re kidding! Show me the message.',
      ],
      [
        '– Tę kawiarnię prowadzą moi rodzice. – *Co ty mówisz*! Chodzę tam od lat.',
        '– Это кафе держат мои родители. – Да ты что! Я туда хожу уже много лет.',
        '– My parents run that café. – Really? I’ve been going there for years.',
      ],
    ],
    [
      ['no *co ty mówisz*!', 'да что ты говоришь!', 'you don’t say!'],
      ['*co ty gadasz*?', 'да ты гонишь? (очень разговорное)', 'you’re having me on, right?'],
    ],
    [
      'Если удивили слова друга, можно переспросить Co ty mówisz? С незнакомым человеком лучше сказать Naprawdę?',
      'Use Co ty mówisz? with a friend when you’re surprised. With someone you don’t know, a simple Naprawdę? works well.',
    ]
  ),
  'może być': page(
    [
      'Zgadzasz się na to, co ktoś proponuje. Wystarczy ci to, choć czasem wolisz coś innego.',
      'Так принимают предложенный вариант. Он вполне подходит, хотя порой хотелось бы чего-то другого.',
      'You accept what’s on offer. It’ll do, even if it wasn’t your first choice.',
    ],
    [
      ['*może być* jutro', 'завтра подойдёт', 'tomorrow’s fine'],
      ['*może być* bez cukru', 'можно и без сахара', 'without sugar is fine'],
      ['*może być* ten mniejszy', 'подойдёт и тот, что поменьше', 'the smaller one will do'],
      ['tak *może być*?', 'так подойдёт?', 'will that do?'],
    ],
    [
      [
        '– Nie mamy już zupy. Może pierogi? – *Może być*, poproszę z kapustą.',
        '– Суп уже закончился. Может, вареники? – Давайте, с капустой, пожалуйста.',
        '– We’re out of soup. How about pierogi? – That’ll do. The cabbage ones, please.',
      ],
      [
        '– Jak ci się podoba film? – *Może być*, ale książka była lepsza.',
        '– Как тебе фильм? – Ничего, но книга была лучше.',
        '– How do you like the film? – It’s OK, but the book was better.',
      ],
      [
        '– Mam tylko drobne. – *Może być*, akurat potrzebuję do parkomatu.',
        '– У меня только мелочь. – Подойдёт, мне как раз нужно для паркомата.',
        '– I’ve only got change. – That’s fine, I need some for the parking meter.',
      ],
    ],
    [
      ['od biedy *może być*', 'на крайний случай сойдёт', 'it’ll do at a pinch'],
      ['*może być* i tak', 'можно и так', 'that works too'],
    ],
    [
      'Самостоятельное Może być означает согласие или сдержанную оценку. «Может быть» в смысле «возможно» по-польски звучит Być może.',
      'As a reply, Może być signals acceptance or faint praise. Switch the order to Być może to say ‘perhaps’.',
    ]
  ),
  'ale jaja': page(
    [
      'Rozbawiło cię coś dziwnego, niespodziewanego lub zupełnie absurdalnego.',
      'Так в компании реагируют на смешную нелепость или забавное совпадение.',
      'Something odd, unexpected or absurd has made you laugh.',
    ],
    [
      ['*ale jaja*, znowu my!', 'вот прикол, опять мы!', 'this is hilarious, us again!'],
      [
        '*ale jaja*, ta sama data!',
        'вот это да, одна и та же дата!',
        'how funny, the very same date!',
      ],
      ['*ale jaja*, znam go!', 'вот прикол, я его знаю!', 'how funny, I know him!'],
      [
        '*ale jaja* z tym zdjęciem!',
        'ну и умора с этой фотографией!',
        'what a laugh that photo was!',
      ],
    ],
    [
      [
        '– Mój pies też ma na imię Zenek. – *Ale jaja*! Zawołajmy je razem.',
        '– Моего пса тоже зовут Зенек. – Вот прикол! Давай позовём обоих.',
        '– My dog’s called Zenek too. – That’s hilarious! Let’s call them both.',
      ],
      [
        '*Ale jaja*! Włączyliśmy telewizor i od razu zobaczyliśmy babcię na trybunach.',
        'Ну и дела! Включили телевизор и тут же увидели бабушку на трибунах.',
        'How funny! We switched on the telly and spotted Gran in the stands straight away.',
      ],
      [
        '*Ale jaja*, przyjechaliśmy osobno, a siedzimy obok siebie!',
        'Вот прикол, приехали по отдельности, а сидим рядом!',
        'What a laugh! We came separately and we’re sitting next to each other!',
      ],
    ],
    [
      ['no *ale jaja*!', 'ну и прикол!', 'well, that’s hilarious!'],
      ['*ale będą jaja*!', 'вот умора будет!', 'that’ll be a laugh!'],
    ],
    [
      'Очень разговорное выражение для своей компании. Мягче звучит Ale numer! Если у кого-то беда, такая реакция может обидеть.',
      'Very informal, best among friends. Ale numer! is milder. Laughing this way at someone’s misfortune can hurt.',
    ]
  ),
  'nie ma opcji': page(
    [
      'Mówisz stanowczo, że coś jest niemożliwe albo że się na to nie zgodzisz.',
      'Так категорично отказываются или говорят, что шансов совсем нет.',
      'You firmly rule something out because it’s impossible or you won’t agree to it.',
    ],
    [
      [
        '*nie ma opcji*, żebym zdążył',
        'никаких шансов, что я успею',
        'there’s no way I’ll make it',
      ],
      [
        '*nie ma opcji*, żebyśmy wrócili pieszo',
        'пешком мы точно не вернёмся',
        'there’s no way we’re walking back',
      ],
      ['*nie ma opcji*, za drogo', 'исключено, слишком дорого', 'no chance, too expensive'],
      ['dzisiaj *nie ma opcji*', 'сегодня точно никак', 'today’s out of the question'],
    ],
    [
      [
        '– Pożyczysz mi motor? – *Nie ma opcji*, nawet nie masz prawa jazdy.',
        '– Одолжишь мне мотоцикл? – Исключено, у тебя даже прав нет.',
        '– Can I borrow your motorbike? – No chance, you haven’t even got a licence.',
      ],
      [
        'Przy takich korkach *nie ma opcji*, żebyśmy dojechali na ósmą.',
        'С такими пробками нет никаких шансов доехать к восьми.',
        'With this traffic there’s no way we’ll get there by eight.',
      ],
      [
        '– Może podzielimy rachunek? – *Nie ma opcji*, dziś ja stawiam!',
        '– Может, разделим счёт? – Ни за что, сегодня я угощаю!',
        '– Shall we split the bill? – No way, it’s my treat today!',
      ],
    ],
    [
      ['*nie ma takiej opcji*', 'такой вариант исключён', 'that’s out of the question'],
      ['nawet *nie ma opcji*', 'даже речи об этом быть не может', 'there’s absolutely no chance'],
    ],
    [
      'Звучит категорично. Чтобы вежливо отказаться, скажи Niestety, nie dam rady. Если дело в расписании, подойдёт Dziś mi nie pasuje.',
      'This is very firm. Niestety, nie dam rady is a polite way to decline. If it’s a timing issue, try Dziś mi nie pasuje.',
    ]
  ),
  'kto by pomyślał': page(
    [
      'Dziwisz się, że sprawy potoczyły się zupełnie inaczej, niż można się było spodziewać.',
      'Так удивляются тому, что всё сложилось совсем не так, как ожидалось.',
      'You’re surprised by an outcome that would have been hard to predict.',
    ],
    [
      [
        '*kto by pomyślał*, że to on!',
        'кто бы мог подумать, что это он!',
        'who’d have thought it was him!',
      ],
      [
        '*kto by pomyślał*, że się uda!',
        'кто бы мог подумать, что получится!',
        'who’d have thought it would work!',
      ],
      [
        '*kto by pomyślał*, że tak szybko!',
        'кто бы мог подумать, что так быстро!',
        'who’d have thought it would be so soon!',
      ],
      ['no, *kto by pomyślał*?', 'ну кто бы мог подумать?', 'well, who’d have thought it?'],
    ],
    [
      [
        '– Pamiętasz, jak bał się psów? Teraz jest weterynarzem. – *Kto by pomyślał*!',
        '– Помнишь, как он боялся собак? Теперь он ветеринар. – Кто бы мог подумать!',
        '– Remember how scared he was of dogs? He’s a vet now. – Who’d have thought it!',
      ],
      [
        '*Kto by pomyślał*, że z jednego krzaczka zbierzemy tyle pomidorów?',
        'Кто бы мог подумать, что с одного куста мы соберём столько помидоров?',
        'Who’d have thought we’d get so many tomatoes from one plant?',
      ],
      [
        'Zaczęło się od kawy na dworcu. *Kto by pomyślał*, że za rok weźmiemy ślub?',
        'Всё началось с кофе на вокзале. Кто бы мог подумать, что через год мы поженимся?',
        'It started with coffee at the station. Who’d have thought we’d get married a year later?',
      ],
    ],
    [
      ['*kto by to pomyślał*!', 'кто бы мог такое подумать!', 'who would ever have guessed!'],
      [
        '*kto by pomyślał* rok temu?',
        'кто бы год назад мог подумать?',
        'who would have guessed a year ago?',
      ],
    ],
    [
      'В сочетании kto by частицу by пишут отдельно. Если произнести это сухо, без удивления, получится ироничное «кто бы сомневался».',
      'Write kto by as two words. With a deadpan delivery, the same words can mean ‘Well, what a surprise’.',
    ]
  ),
  'no i co dalej': page(
    [
      'Chcesz usłyszeć dalszy ciąg opowieści albo poznać następny krok.',
      'Так спрашивают, что произошло потом или что теперь предстоит сделать.',
      'You want to hear the rest of a story or find out what happens next.',
    ],
    [
      [
        '*no i co dalej* z tą pracą?',
        'ну и что дальше с этой работой?',
        'so what’s happening about that job?',
      ],
      [
        '*no i co dalej* z naszym planem?',
        'ну и что теперь с нашим планом?',
        'so where does that leave our plan?',
      ],
      ['*i co było dalej*?', 'и что было дальше?', 'and what happened next?'],
      ['*co dalej* po studiach?', 'что дальше после университета?', 'what comes after university?'],
    ],
    [
      [
        '– Otwieram paczkę, a w środku druga paczka. – *No i co dalej*? – Trzecia!',
        '– Открываю посылку, а в ней ещё одна. – Ну и что дальше? – Третья!',
        '– I open the parcel and there’s another one inside. – So what happened next? – A third one!',
      ],
      [
        '– Złożyłam wniosek. *No i co dalej*? – Teraz czekasz na wiadomość.',
        '– Я подала заявление. Ну и что дальше? – Теперь ждёшь сообщения.',
        '– I’ve submitted the application. What happens next? – Now you wait for a message.',
      ],
      [
        'Dziadek urwał w połowie zdania. – *I co dalej*? – zapytała wnuczka.',
        'Дедушка остановился на полуслове. – А дальше? – спросила внучка.',
        'Grandpa stopped mid-sentence. “And then?” his granddaughter asked.',
      ],
    ],
    [
      [
        '*no i co dalej*? Opowiadaj!',
        'ну и что дальше? Рассказывай!',
        'so what happened next? Go on!',
      ],
      ['*no i co dalej* robimy?', 'ну и что делаем дальше?', 'so what do we do next?'],
    ],
    [
      'С интересом в голосе No i co dalej? приглашает продолжить рассказ. А резкое I co z tego? означает «И что с того?» и может обидеть.',
      'A curious No i co dalej? invites the speaker to carry on. A sharp I co z tego? means “So what?” and can sound dismissive.',
    ]
  ),
  'nie do wiary': page(
    [
      'To, co widzisz lub słyszysz, wydaje ci się niemal niemożliwe.',
      'В то, что происходит, трудно поверить, настолько это необычно.',
      'What you’re seeing or hearing seems almost impossible.',
    ],
    [
      ['to *nie do wiary*!', 'это невероятно!', 'that’s unbelievable!'],
      ['aż *nie do wiary*', 'просто не верится', 'it’s almost beyond belief'],
      [
        '*nie do wiary*, że to prawda',
        'не верится, что это правда',
        'it’s hard to believe it’s true',
      ],
      ['historia *nie do wiary*', 'невероятная история', 'an incredible story'],
    ],
    [
      [
        '– Udało się załatwić wszystko w jednym okienku. – *Nie do wiary*!',
        '– Удалось всё оформить в одном окошке. – Невероятно!',
        '– We got everything sorted at one counter. – Unbelievable!',
      ],
      [
        'Aż *nie do wiary*, że jeszcze wczoraj leżał tu śnieg.',
        'Просто не верится, что ещё вчера здесь лежал снег.',
        'It’s hard to believe there was snow here just yesterday.',
      ],
      [
        'To *nie do wiary*, po raz trzeci w tym tygodniu odwołali nam pociąg!',
        'Это невероятно, нам уже третий раз за неделю отменили поезд!',
        'It’s unbelievable, they’ve cancelled our train for the third time this week!',
      ],
    ],
    [
      ['wprost *nie do wiary*', 'просто уму непостижимо', 'quite unbelievable'],
      ['coś *nie do wiary*', 'что-то невероятное', 'something beyond belief'],
    ],
    [
      'Можно и восхититься, и возмутиться. Это оценка самой ситуации. Если сказать Nie wierzę ci, под сомнение попадут уже слова собеседника.',
      'This can express delight or outrage at the situation. Saying Nie wierzę ci casts doubt on the person telling you about it.',
    ]
  ),
  'no dobra': page(
    [
      'Po chwili wahania zgadzasz się albo kończysz rozmowę i przechodzisz do działania.',
      'Так соглашаются после уговоров или переходят от разговора к делу.',
      'You agree after some hesitation or decide it’s time to get moving.',
    ],
    [
      ['*no dobra*, niech będzie', 'ну ладно, так и быть', 'oh, all right then'],
      ['*no dobra*, przekonaliście mnie', 'ну ладно, уговорили', 'all right, you’ve convinced me'],
      ['*no dobra*, chodźmy', 'ну ладно, пойдём', 'right then, let’s go'],
      ['*no dobra*, tylko raz', 'ну ладно, только один раз', 'all right, just this once'],
    ],
    [
      [
        '– Zatańczysz ze mną? – *No dobra*, ale ty prowadzisz.',
        '– Потанцуешь со мной? – Ну ладно, только ведёшь ты.',
        '– Fancy a dance? – Oh, all right, but you lead.',
      ],
      [
        '*No dobra*, pogadaliśmy, a kto teraz pozmywa?',
        'Ну ладно, поболтали, а теперь кто посуду помоет?',
        'Right, we’ve had a chat. Who’s going to wash up now?',
      ],
      [
        '– Jeszcze jedną partię? – *No dobra*, ostatnią.',
        '– Ещё одну партию? – Ну ладно, последнюю.',
        '– One more game? – All right, one last game.',
      ],
    ],
    [
      [
        '*no dobra*, ale pod jednym warunkiem',
        'ну ладно, но при одном условии',
        'all right, on one condition',
      ],
      ['*no dobra*, to do jutra', 'ну ладно, тогда до завтра', 'right then, see you tomorrow'],
    ],
    [
      'No dobra звучит по-дружески. С незнакомым человеком вежливее сказать Dobrze или Zgoda.',
      'No dobra is casual. Dobrze or Zgoda sounds more polite with someone you’ve just met.',
    ]
  ),
  'też mi coś': page(
    [
      'Ktoś uważa coś za ważne lub wyjątkowe, a ty pokazujesz, że nie robi to na tobie wrażenia.',
      'Так отмахиваются от того, что собеседник считает важным или особенным.',
      'You dismiss something that someone else thinks is important or impressive.',
    ],
    [
      ['*też mi coś*, łatwizna!', 'подумаешь, проще простого!', 'big deal, it’s easy!'],
      ['*też mi coś*, każdy to umie', 'подумаешь, это все умеют', 'big deal, anyone can do that'],
      ['*też mi coś*, pięć minut!', 'подумаешь, пять минут!', 'big deal, five minutes!'],
      [
        '*też mi coś*, widziałam lepsze',
        'подумаешь, я и получше видела',
        'big deal, I’ve seen better',
      ],
    ],
    [
      [
        '– Mój telefon liczy kroki. – *Też mi coś*! Mój zegarek też to potrafi.',
        '– Мой телефон считает шаги. – Подумаешь! Мои часы тоже так умеют.',
        '– My phone counts steps. – Big deal! So does my watch.',
      ],
      [
        '– Będę musiał przejść kilometr. – *Też mi coś*! Ja tyle chodzę po chleb.',
        '– Мне придётся пройти километр. – Подумаешь! Я столько за хлебом хожу.',
        '– I’ll have to walk a kilometre. – Big deal! I walk that far just to get bread.',
      ],
      [
        'Pięć złotych rabatu przy zakupach za tysiąc? *Też mi coś*!',
        'Скидка в пять злотых при покупке на тысячу? Подумаешь!',
        'Five złoty off when you spend a thousand? Big deal!',
      ],
    ],
    [
      ['*też mi* wyczyn!', 'тоже мне достижение!', 'some achievement!'],
      ['*też mi* niespodzianka!', 'тоже мне сюрприз!', 'some surprise!'],
    ],
    [
      'Может прозвучать обидно, особенно в ответ на хорошую новость. Вместо coś часто называют то, что высмеивают, например Też mi prezent!',
      'This can hurt, especially in response to good news. You can replace coś with the thing you’re mocking, as in Też mi prezent!',
    ]
  ),
  'jeszcze jak': page(
    [
      'Mówisz tak, gdy samo „tak” nie oddaje tego, jak bardzo coś czujesz.',
      'Так отвечают с чувством, когда простого «да» мало.',
      'You say yes and stress just how much you mean it.',
    ],
    [
      ['boli? – *Jeszcze jak*!', 'болит? – Ещё как!', 'does it hurt? – You bet!'],
      ['*jeszcze jak* tęsknię!', 'ещё как скучаю!', 'I miss you so much!'],
      ['cieszysz się? – *Jeszcze jak*!', 'радуешься? – Ещё как!', 'are you pleased? – Absolutely!'],
      ['pamiętasz? – *Jeszcze jak*!', 'помнишь? – Ещё как!', 'do you remember? – I certainly do!'],
    ],
    [
      [
        '– Przyda ci się ten termos? – *Jeszcze jak*! Codziennie jeżdżę w teren.',
        '– Тебе пригодится этот термос? – Ещё как! Я каждый день на выезде.',
        '– Will that flask come in handy? – You bet! I’m out in the field every day.',
      ],
      [
        '– Warto było czekać w kolejce? – *Jeszcze jak*! Spróbuj tego pączka.',
        '– Стоило стоять в очереди? – Ещё как! Попробуй этот пончик.',
        '– Was it worth queuing? – Absolutely! Try this doughnut.',
      ],
      [
        '– Stresujesz się przed rozmową? – *Jeszcze jak*! Nigdy wcześniej nie szukałem pracy.',
        '– Волнуешься перед собеседованием? – Ещё как! Я раньше никогда не искал работу.',
        '– Nervous about the interview? – You bet! I’ve never looked for a job before.',
      ],
    ],
    [
      ['i *jeszcze jak*!', 'да ещё как!', 'and how!'],
      ['*jeszcze jak* mi zależy!', 'ещё как мне это важно!', 'it matters a great deal to me!'],
    ],
    [
      'Похожий ответ — I to jak! После вопроса о боли, усталости или страхе это такое же уверенное «да», как после вопроса о радости.',
      'I to jak! is another emphatic yes. You can use either for unpleasant feelings such as pain or fear as well as happy ones.',
    ]
  ),
};
