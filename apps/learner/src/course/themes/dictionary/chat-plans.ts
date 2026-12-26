import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'co tam': page(
    [
      'Tak witasz znajomą osobę i pytasz, co nowego.',
      'Так здороваются со знакомыми и спрашивают, что новенького.',
      'A casual way to greet someone you know and ask what’s new.',
    ],
    [
      ['hej, *co tam*?', 'привет, как оно?', 'hey, what’s up?'],
      ['*co tam* w pracy?', 'как там на работе?', 'how’s work?'],
      ['*co tam* u was?', 'как у вас дела?', 'how are you all doing?'],
      ['*co tam* po urlopie?', 'ну как после отпуска?', 'how’s it going after your holiday?'],
    ],
    [
      [
        '– *Co tam* u brata? – Właśnie otworzył własny lokal.',
        '– Как там брат? – Только что открыл своё заведение.',
        '– How’s your brother? – He’s just opened his own place.',
      ],
      [
        'Co niedzielę tata dzwoni, żeby zapytać, *co tam* w wielkim mieście.',
        'По воскресеньям папа всегда звонит узнать, как там дела в большом городе.',
        'Dad always rings on Sundays to ask how things are in the big city.',
      ],
      [
        'Na nasze „*Co tam*?” sąsiad od lat odpowiada „Jakoś leci”.',
        'На наше «Как оно?» сосед уже много лет отвечает «Потихоньку».',
        'For years, whenever we’ve asked our neighbour how it’s going, he’s said, “Getting by.”',
      ],
    ],
    [
      ['*co tam* słychać?', 'что слышно?', 'what’s the news?'],
      ['no i *co tam* dobrego?', 'ну и что хорошего?', 'so, any good news?'],
    ],
    [
      'С друзьями достаточно «Co tam?». С теми, к кому обращаются на «вы», уместнее «Co u pana słychać?» или «Co u pani słychać?».',
      'Use it with friends. With someone you address as pan or pani, try “Co u pana słychać?” or “Co u pani słychać?”',
    ]
  ),
  'dawno się nie widzieliśmy': page(
    [
      'Mówisz tak na powitanie, gdy od ostatniego spotkania minęło dużo czasu.',
      'Так здороваются, когда с прошлой встречи прошло много времени.',
      'Something you say when it’s been a long time since you last met.',
    ],
    [
      [
        'ale *dawno się nie widzieliśmy*!',
        'как же давно мы не виделись!',
        'it’s been ages since we saw each other!',
      ],
      [
        'strasznie *dawno się nie widzieliśmy*',
        'мы ужасно давно не виделись',
        'we haven’t seen each other for absolutely ages',
      ],
      [
        'tak *dawno się nie widziałyśmy*',
        'мы с тобой так давно не виделись',
        'it’s been so long since we last met',
      ],
      [
        '*dawno się nie widzieliśmy*, prawda?',
        'давно не виделись, правда?',
        'we haven’t seen each other for ages, have we?',
      ],
    ],
    [
      [
        '– *Dawno się nie widzieliśmy*! – Ostatni raz chyba na ślubie Oli.',
        '– Давно не виделись! – В последний раз, кажется, на свадьбе Оли.',
        '– Long time no see! – I think the last time was at Ola’s wedding.',
      ],
      [
        'Marto, jak dobrze cię widzieć! Tak *dawno się nie widziałyśmy*!',
        'Марта, как же приятно тебя видеть! Мы так давно не виделись!',
        'Marta, it’s so good to see you! It’s been ages!',
      ],
      [
        'Niby mieszkamy obok siebie, a tak *dawno się nie widzieliśmy*.',
        'Вроде живём по соседству, а так давно не виделись.',
        'We live next door to each other, yet we haven’t met in ages.',
      ],
    ],
    [
      [
        '*nie widzieliśmy się* od wakacji',
        'мы не виделись с лета',
        'we haven’t seen each other since the summer',
      ],
      [
        '*nie widziałyśmy się* całe wieki',
        'мы сто лет не виделись',
        'we haven’t seen each other for ages',
      ],
    ],
    [
      'Две подруги скажут «Dawno się nie widziałyśmy». Если среди тех, кто встретился, есть мужчина, говорят «widzieliśmy».',
      'Two female friends say “Dawno się nie widziałyśmy”. Use widzieliśmy when the people meeting include a man.',
    ]
  ),
  'a co u ciebie': page(
    [
      'Po kilku słowach o sobie pytasz, co nowego u drugiej osoby.',
      'После рассказа о себе так задают встречный вопрос о делах собеседника.',
      'After sharing your news, you ask how the other person is getting on.',
    ],
    [
      ['*a co u ciebie* nowego?', 'а у тебя что нового?', 'and what’s new with you?'],
      ['*a co u ciebie* słychać?', 'а у тебя как дела?', 'and how are things with you?'],
      ['*a co u ciebie* w pracy?', 'а у тебя как на работе?', 'and how’s work going for you?'],
      ['*a co u ciebie* w domu?', 'а как у тебя дома?', 'and how are things at home for you?'],
    ],
    [
      [
        '– Ja już po egzaminach. *A co u ciebie*? – Jeszcze dwa przede mną.',
        '– У меня экзамены уже позади. А у тебя как? – Впереди ещё два.',
        '– I’m done with exams. How about you? – I’ve still got two to go.',
      ],
      [
        'U nas od rana pada. *A co u ciebie*? Dalej tyle śniegu?',
        'У нас с утра дождь. А у тебя как? Всё ещё столько снега?',
        'It’s been raining here all morning. What’s it like where you are? Still all that snow?',
      ],
      [
        'Tyle o mnie. *A co u ciebie*? Jak tam nowe mieszkanie?',
        'Ну хватит обо мне. А у тебя как дела? Как новая квартира?',
        'Enough about me. And how are you doing? How’s the new flat?',
      ],
    ],
    [
      ['*a co u was* dobrego?', 'а у вас что хорошего?', 'and have you got any good news?'],
      [
        '*a co u pani* słychać?',
        'а у вас как дела? (к женщине)',
        'and how have you been? (to a woman, politely)',
      ],
    ],
    [
      'Начальное a возвращает вопрос собеседнику. После u нужно ciebie. В ответе местоимение меняется на mnie, например «U mnie wszystko dobrze».',
      'The initial a turns the question back. After u, use ciebie. In the reply, switch to mnie, as in “U mnie wszystko dobrze”.',
    ]
  ),
  'masz chwilę': page(
    [
      'Pytasz, czy ktoś może teraz poświęcić ci minutę.',
      'Так спрашивают, можно ли ненадолго отвлечь человека.',
      'You want someone’s attention for a moment and check whether now is a good time.',
    ],
    [
      ['*masz chwilę* na rozmowę?', 'есть минутка поговорить?', 'have you got a moment to talk?'],
      [
        '*masz chwilę* przed wyjściem?',
        'есть минутка перед выходом?',
        'have you got a minute before you go?',
      ],
      ['*masz chwilę* dla mnie?', 'найдёшь для меня минутку?', 'can you spare me a moment?'],
      [
        '*masz chwilkę* po zebraniu?',
        'будет минутка после собрания?',
        'have you got a moment after the meeting?',
      ],
    ],
    [
      [
        '– *Masz chwilę*? – Jeśli nie chodzi o wnoszenie szafy, to tak.',
        '– Есть минутка? – Если шкаф таскать не надо, то есть.',
        '– Have you got a minute? – If it doesn’t involve carrying a wardrobe upstairs, yes.',
      ],
      [
        'Pawle, *masz chwilę*? Coś mi stuka w rowerze.',
        'Павел, есть минутка? У меня в велосипеде что-то стучит.',
        'Paweł, have you got a minute? Something on my bike is rattling.',
      ],
      [
        'Jak *masz chwilę*, zerknij, proszę, na mój list.',
        'Если найдётся минутка, взгляни, пожалуйста, на моё письмо.',
        'If you’ve got a moment, please have a look at my letter.',
      ],
    ],
    [
      ['*masz może chwilę*?', 'у тебя случайно нет минутки?', 'could you spare a moment?'],
      [
        '*ma pan chwilę*?',
        'у вас есть минутка? (к мужчине)',
        'have you got a moment? (to a man, politely)',
      ],
    ],
    [
      'Вопрос «Masz chwilę?» обращён к одному человеку на «ты». К женщине на «вы» можно обратиться «Czy ma pani chwilę?».',
      '“Masz chwilę?” is for one person you’re on informal terms with. To address a woman politely, ask “Czy ma pani chwilę?”.',
    ]
  ),
  'możemy pogadać': page(
    [
      'Proponujesz komuś rozmowę. Czasem chcesz po prostu pogadać o tym, co słychać, a czasem masz ważną sprawę.',
      'Так предлагают поговорить. Иногда хочется просто поболтать, иногда есть важный разговор.',
      'You’re asking to talk. You might just want to chat or have something important to discuss.',
    ],
    [
      [
        '*możemy pogadać* przez telefon?',
        'можем поговорить по телефону?',
        'can we chat on the phone?',
      ],
      [
        '*możemy pogadać* o wczorajszym meczu?',
        'можем обсудить вчерашний матч?',
        'can we talk about yesterday’s match?',
      ],
      [
        '*możemy pogadać* na osobności?',
        'можем поговорить наедине?',
        'can we have a word in private?',
      ],
      ['*możemy pogadać* po drodze?', 'можем поболтать по дороге?', 'can we chat on the way?'],
    ],
    [
      [
        '– *Możemy pogadać*? – Pewnie. Coś się stało?',
        '– Можем поговорить? – Конечно. Что-то случилось?',
        '– Can we have a chat? – Of course. Has something happened?',
      ],
      [
        'Tęsknię za tobą. *Możemy pogadać* wieczorem, jak dzieci zasną?',
        'Скучаю по тебе. Можем поболтать вечером, когда дети уснут?',
        'I miss you. Can we chat tonight once the children are asleep?',
      ],
      [
        '*Możemy pogadać* o tym rachunku? Chyba zapłaciliśmy dwa razy.',
        'Можем поговорить об этом счёте? Кажется, мы заплатили дважды.',
        'Can we talk about this bill? I think we paid twice.',
      ],
    ],
    [
      ['*możemy chwilę pogadać*?', 'можем немного поболтать?', 'can we chat for a bit?'],
      [
        '*możemy sobie pogadać* przy herbacie',
        'можем поболтать за чаем',
        'we can have a chat over tea',
      ],
    ],
    [
      'Pogadać звучит по-дружески. Отдельное сообщение «Możemy pogadać?» может насторожить. Если речь о пустяке, сразу укажи тему.',
      'Pogadać is informal. A message saying just “Możemy pogadać?” can sound worrying. If it’s something small, mention the topic straight away.',
    ]
  ),
  'masz dziś czas': page(
    [
      'Chcesz się dziś z kimś spotkać i pytasz, czy ta osoba ma wolny czas.',
      'Так уточняют, есть ли у человека сегодня свободное время, обычно перед приглашением куда-нибудь.',
      'You’re asking if someone is free today, often before suggesting a plan.',
    ],
    [
      [
        '*masz dziś czas* na spacer?',
        'у тебя сегодня есть время прогуляться?',
        'have you got time for a walk today?',
      ],
      [
        '*masz dziś czas* po zajęciach?',
        'у тебя сегодня есть время после занятий?',
        'are you free after class today?',
      ],
      [
        '*masz dziś czas* koło piątej?',
        'есть сегодня время около пяти?',
        'are you free around five today?',
      ],
      [
        '*masz dzisiaj czas* tylko dla siebie?',
        'сегодня есть время побыть наедине с собой?',
        'have you got any time to yourself today?',
      ],
    ],
    [
      [
        '– *Masz dziś czas*? – Tak, ale dopiero po ósmej.',
        '– У тебя сегодня есть время? – Да, но только после восьми.',
        '– Are you free today? – Yes, but only after eight.',
      ],
      [
        '*Masz dziś czas* na obiad czy znowu jesz przy komputerze?',
        'Есть сегодня время на обед или опять будешь есть за компьютером?',
        'Have you got time for lunch today or are you eating at your desk again?',
      ],
      [
        'Jeśli *masz dziś czas*, wpadnij z psem do ogrodu.',
        'Если сегодня есть время, заходи с собакой к нам в сад.',
        'If you’re free today, bring the dog round to our garden.',
      ],
    ],
    [
      [
        '*masz dziś trochę czasu*?',
        'есть сегодня немного времени?',
        'have you got a bit of time today?',
      ],
      [
        '*masz dziś czas*, żeby mi pomóc?',
        'у тебя сегодня есть время мне помочь?',
        'have you got time to help me today?',
      ],
    ],
    [
      'Dziś и dzisiaj равноправны. «Masz dziś czas?» оставляет время встречи открытым. Для короткого вопроса прямо сейчас пригодится «Masz chwilę?».',
      'Both dziś and dzisiaj mean “today”. “Masz dziś czas?” leaves the time open. For a quick question right now, say “Masz chwilę?”.',
    ]
  ),
  'wyskoczymy na kawę': page(
    [
      'Proponujesz krótkie, niezobowiązujące wyjście na kawę.',
      'Неформальное приглашение ненадолго выбраться вместе на кофе.',
      'A casual invitation to go out for a quick coffee together.',
    ],
    [
      [
        '*wyskoczymy na kawę* po pracy?',
        'сходим на кофе после работы?',
        'shall we go for a coffee after work?',
      ],
      [
        '*wyskoczymy na kawę* w przerwie?',
        'сходим на кофе в перерыве?',
        'shall we pop out for a coffee during the break?',
      ],
      [
        '*wyskoczymy na kawę* do miasta?',
        'выберемся в город на кофе?',
        'shall we head into town for a coffee?',
      ],
      [
        '*wyskoczymy na kawę* we dwoje?',
        'сходим на кофе вдвоём?',
        'shall we go for a coffee, just the two of us?',
      ],
    ],
    [
      [
        '– *Wyskoczymy na kawę*? – Jasne. Znam fajne miejsce za rogiem.',
        '– Сходим на кофе? – Конечно. Знаю классное место за углом.',
        '– Shall we pop out for a coffee? – Sure. I know a lovely place round the corner.',
      ],
      [
        'Mamy okienko między zajęciami. Może *wyskoczymy na kawę* nad Wisłę?',
        'У нас окно между парами. Может, сходим на кофе к Висле?',
        'We’ve got a gap between lectures. Shall we go for a coffee by the Vistula?',
      ],
      [
        'Jak już będziesz w Krakowie, *wyskoczymy na kawę* i wszystko mi opowiesz.',
        'Когда будешь в Кракове, сходим на кофе и всё мне расскажешь.',
        'Once you’re in Kraków, we’ll go for a coffee and you can tell me all about it.',
      ],
    ],
    [
      ['może *wyskoczymy na kawę*?', 'может, сходим на кофе?', 'how about a quick coffee?'],
      ['*wyskoczmy na kawę*', 'давай сходим на кофе', 'let’s pop out for a coffee'],
    ],
    [
      'Wyskoczyć здесь значит ненадолго выйти. Приглашая одного человека, можно спросить и «Wyskoczysz ze mną na kawę?».',
      'Here wyskoczyć means to pop out. To invite one person, you can also ask “Wyskoczysz ze mną na kawę?”.',
    ]
  ),
  'jak ci pasuje': page(
    [
      'Dajesz komuś wybór i pytasz, który sposób lub termin będzie dla tej osoby wygodny.',
      'Так предлагают выбрать удобное время или способ что-то сделать.',
      'You offer a choice and ask which time or arrangement would suit the other person.',
    ],
    [
      [
        '*jak ci pasuje* w tym tygodniu?',
        'как тебе удобно на этой неделе?',
        'what works for you this week?',
      ],
      ['a *jak tobie pasuje*?', 'а тебе как удобно?', 'and what suits you?'],
      [
        'spotkajmy się tak, *jak ci pasuje*',
        'давай встретимся как тебе удобно',
        'let’s meet whenever suits you',
      ],
      [
        '*jak wam pasuje* w sobotę?',
        'как вам удобно в субботу?',
        'what works for you all on Saturday?',
      ],
    ],
    [
      [
        '– *Jak ci pasuje*, pieszo czy tramwajem? – Przejdźmy się.',
        '– Как тебе удобнее, пешком или на трамвае? – Давай пройдёмся.',
        '– What suits you, walking or taking the tram? – Let’s walk.',
      ],
      [
        'Mogę zadzwonić albo napisać. Powiedz, *jak ci pasuje*.',
        'Могу позвонить или написать. Скажи, как тебе удобнее.',
        'I can call or text. Tell me what works for you.',
      ],
      [
        'Ja mam cały dzień wolny. A *jak ci pasuje*, przed obiadem czy po?',
        'У меня весь день свободен. А тебе как удобнее, до обеда или после?',
        'I’m free all day. What suits you, before lunch or after?',
      ],
    ],
    [
      ['*jak ci bardziej pasuje*?', 'как тебе больше подходит?', 'which would suit you better?'],
      ['daj znać, *jak ci pasuje*', 'дай знать, как тебе удобно', 'let me know what works for you'],
    ],
    [
      'В вопросе с jak можно выбирать и время, и способ. Когда важно именно время, проще спросить «Kiedy ci pasuje?» или «O której ci pasuje?».',
      'Jak leaves room to choose a time or a way of doing things. For timing alone, ask “Kiedy ci pasuje?” or “O której ci pasuje?”.',
    ]
  ),
  'pasuje mi': page(
    [
      'Mówisz, że proponowana pora, miejsce albo inny szczegół jest dla ciebie w porządku.',
      'Так подтверждают, что предложенное время, место или другое условие подходит.',
      'You’re happy with the suggested time, place or another detail of the plan.',
    ],
    [
      ['piątek *mi pasuje*', 'пятница мне подходит', 'Friday works for me'],
      ['*pasuje mi* każdy termin', 'мне подходит любое время', 'any time suits me'],
      ['*pasuje mi* po południu', 'мне удобно после обеда', 'the afternoon works for me'],
      ['*pasuje mi* to miejsce', 'это место мне подходит', 'this place suits me'],
    ],
    [
      [
        '– O dziewiątej przed dworcem? – *Pasuje mi*. Później mam zajęcia.',
        '– В девять перед вокзалом? – Мне подходит. Позже у меня занятия.',
        '– Outside the station at nine? – That works for me. I’ve got a class later.',
      ],
      [
        'Bardziej *pasuje mi* wtorek, bo wtedy pracuję z domu.',
        'Мне больше подходит вторник, в этот день я работаю из дома.',
        'Tuesday suits me better because I work from home that day.',
      ],
      [
        'Tutaj *pasuje mi* najbardziej. Do przystanku mam dwie minuty.',
        'Здесь мне удобнее всего. До остановки две минуты.',
        'This spot works best for me. I’m two minutes from the stop.',
      ],
    ],
    [
      ['tak, *pasuje mi* idealnie', 'да, мне идеально подходит', 'yes, that’s perfect for me'],
      [
        'tym razem *nie pasuje mi* rano',
        'на этот раз мне неудобно утром',
        'mornings don’t work for me this time',
      ],
    ],
    [
      'Короткий ответ удобно начать с глагола «Pasuje mi». Чтобы выделить именно себя, скажи «Mnie pasuje, a tobie?».',
      'For a short reply, start with the verb in “Pasuje mi”. To stress that it suits you in particular, say “Mnie pasuje, a tobie?”.',
    ]
  ),
  'to jesteśmy umówieni': page(
    [
      'Obie strony zgodziły się na spotkanie. Tymi słowami potwierdzasz ustalenia.',
      'Обе стороны согласились на встречу. Так окончательно подтверждают договорённость.',
      'Both sides have agreed to meet. You use this line to confirm the arrangement.',
    ],
    [
      [
        '*to jesteśmy umówieni* na jutro',
        'тогда договорились на завтра',
        'so we’re all set for tomorrow',
      ],
      [
        '*to jesteśmy umówieni* na szóstą',
        'тогда встречаемся в шесть',
        'so that’s six o’clock agreed',
      ],
      [
        'no *to jesteśmy umówione*!',
        'ну тогда договорились! (между женщинами)',
        'so it’s a deal! (between women)',
      ],
      [
        '*to jesteśmy umówieni* pod kinem',
        'тогда встречаемся у кинотеатра',
        'so it’s outside the cinema, then',
      ],
    ],
    [
      [
        '– Przyjdę o ósmej. – Świetnie, *to jesteśmy umówieni*.',
        '– Приду в восемь. – Отлично, тогда договорились.',
        '– I’ll come at eight. – Great, that’s settled then.',
      ],
      [
        '*To jesteśmy umówione* na niedzielę! Ja biorę koc, ty koszyk.',
        'Тогда договорились на воскресенье! Я беру плед, ты корзину.',
        'So Sunday it is! I’ll bring the blanket, you bring the basket.',
      ],
      [
        'No *to jesteśmy umówieni*. Zaraz wyślę ci dokładny adres.',
        'Ну тогда договорились. Сейчас пришлю тебе точный адрес.',
        'Right, we’re all set. I’ll send you the exact address now.',
      ],
    ],
    [
      ['czyli *jesteśmy umówieni*?', 'значит, договорились?', 'so are we all set?'],
      [
        '*to jesteśmy umówieni* na obiad',
        'тогда встречаемся за обедом',
        'so we’re meeting for lunch, then',
      ],
    ],
    [
      'Если встречаются только женщины, скажут «umówione». В начале реплики to значит «тогда». Договорённость может быть самой обычной, например с мастером.',
      'Use umówione if everyone meeting is female. At the start, to means “so”. You can use this for ordinary arrangements, even with a tradesperson.',
    ]
  ),
  'gdzie jesteś': page(
    [
      'Chcesz wiedzieć, w którym miejscu ktoś jest w tej chwili.',
      'Так спрашивают, где собеседник находится прямо сейчас.',
      'You’re asking where someone is at this very moment.',
    ],
    [
      ['*gdzie jesteś* teraz?', 'ты сейчас где?', 'where are you now?'],
      ['*gdzie dokładnie jesteś*?', 'где ты именно?', 'where exactly are you?'],
      ['*gdzie jesteście*?', 'вы где? (о нескольких людях)', 'where are you all?'],
      ['napisz, *gdzie jesteś*', 'напиши, где ты', 'text me where you are'],
    ],
    [
      [
        '– *Gdzie jesteś*? – W tym samym tramwaju, dwa siedzenia za tobą.',
        '– Ты где? – В том же трамвае, на два сиденья позади тебя.',
        '– Where are you? – On the same tram, two seats behind you.',
      ],
      [
        'Powiedz, *gdzie jesteś*, to podjadę po ciebie.',
        'Скажи, где ты, и я за тобой заеду.',
        'Tell me where you are and I’ll come and pick you up.',
      ],
      [
        '*Gdzie jesteś*? Widzę twój rower, a ciebie nigdzie nie ma.',
        'Ты где? Велосипед твой вижу, а тебя нигде нет.',
        'Where are you? I can see your bike, but you’re nowhere to be seen.',
      ],
    ],
    [
      ['daj znać, *gdzie jesteś*', 'дай знать, где ты', 'let me know where you are'],
      ['a ty *gdzie jesteś*?', 'а ты где?', 'and where are you?'],
    ],
    [
      'От одного человека ждут ответа на «Gdzie jesteś?». Когда ищут сразу нескольких друзей, спрашивают «Gdzie jesteście?».',
      'Ask one person “Gdzie jesteś?” and a group of friends “Gdzie jesteście?”',
    ]
  ),
  'już idę': page(
    [
      'Ktoś cię woła albo na ciebie czeka. Odpowiadasz, że właśnie ruszasz w jego stronę.',
      'Так отвечают, когда тебя зовут или ждут и ты уже направляешься к человеку.',
      'Someone calls you or is waiting for you. You tell them you’re coming over now.',
    ],
    [
      ['tak, tak, *już idę*', 'да-да, уже иду', 'yes, yes, I’m coming'],
      ['*już idę* do ciebie', 'уже иду к тебе', 'I’m on my way over to you'],
      ['*już idę* na dół', 'уже спускаюсь', 'I’m coming downstairs now'],
      ['*już idę* otworzyć', 'сейчас открою дверь', 'I’m coming to open the door'],
    ],
    [
      [
        '– Możesz mi pomóc z tą torbą? – *Już idę*!',
        '– Поможешь мне с этой сумкой? – Уже иду!',
        '– Can you help me with this bag? – I’m coming!',
      ],
      [
        '*Już idę*, muszę tylko znaleźć drugi but.',
        'Уже иду, осталось только найти второй ботинок.',
        'I’m coming, I just need to find my other shoe.',
      ],
      [
        'Ktoś dzwoni do drzwi. Krzyczę „*Już idę*!” i zdejmuję rękawiczki.',
        'Кто-то звонит в дверь. Кричу «Уже иду!» и снимаю перчатки.',
        'Someone rings the doorbell. I call out “Coming!” and take off my gloves.',
      ],
    ],
    [
      ['chwileczkę, *już idę*', 'секундочку, уже иду', 'one second, I’m coming'],
      ['już, *już idę*!', 'сейчас-сейчас, уже иду!', 'just a second, I’m coming!'],
    ],
    [
      'Когда тебя зовут из соседней комнаты, достаточно «Już idę!». Из машины или автобуса можно сообщить «Już jadę».',
      'If someone calls from the next room, “Już idę!” is enough. If you’re on your way by car or bus, you can say “Już jadę”.',
    ]
  ),
  'jestem w drodze': page(
    [
      'Mówisz tak, gdy już jedziesz albo idziesz na miejsce, ale jeszcze cię tam nie ma.',
      'Так сообщают, что уже вышли или выехали и пока не добрались до места.',
      'You’ve set off and you haven’t reached your destination yet.',
    ],
    [
      ['*jestem w drodze* do domu', 'я по дороге домой', 'I’m on my way home'],
      ['*jestem w drodze* do pracy', 'я по дороге на работу', 'I’m on my way to work'],
      ['*jestem w drodze* na lotnisko', 'я еду в аэропорт', 'I’m on my way to the airport'],
      ['*jestem w drodze* powrotnej', 'я уже на обратном пути', 'I’m on my way back'],
    ],
    [
      [
        '– Mam po ciebie przyjechać? – Dzięki, już *jestem w drodze*.',
        '– За тобой заехать? – Спасибо, я уже в пути.',
        '– Shall I pick you up? – Thanks, I’m already on my way.',
      ],
      [
        '*Jestem w drodze* na uczelnię. Chcesz coś z piekarni?',
        'Я еду в университет. Тебе что-нибудь взять в пекарне?',
        'I’m on my way to uni. Would you like anything from the bakery?',
      ],
      [
        'Od godziny *jestem w drodze*, a wciąż widzę ten sam billboard.',
        'Я уже час в пути, а за окном всё тот же рекламный щит.',
        'I’ve been on the road for an hour and I can still see the same billboard.',
      ],
    ],
    [
      ['*jestem już w drodze*', 'я уже в пути', 'I’m already on my way'],
      ['*jesteśmy w drodze* do was', 'мы уже едем к вам', 'we’re on our way to yours'],
    ],
    [
      'Так можно сказать и пешком, и в транспорте. Цель часто указывают с do или na, например do domu и na dworzec.',
      'This works whether you’re walking or travelling by vehicle. Destinations often take do or na, as in do domu and na dworzec.',
    ]
  ),
  'będę za chwilę': page(
    [
      'Dajesz znać osobie, która czeka, że dotrzesz na miejsce lada moment.',
      'До места, где тебя ждут, осталось совсем немного.',
      'You’re very close to the place where someone’s waiting for you.',
    ],
    [
      ['*będę za chwilę* na dole', 'сейчас буду внизу', 'I’ll be downstairs in a moment'],
      ['*będę za chwilę* w domu', 'вот-вот буду дома', 'I’ll be home in a moment'],
      [
        '*będę za chwilę* przy wejściu',
        'сейчас буду у входа',
        'I’ll be by the entrance in a moment',
      ],
      ['*będę za chwilę* z powrotem', 'скоро вернусь', 'I’ll be back in a moment'],
    ],
    [
      [
        '– Zaczynamy bez ciebie? – Poczekajcie, *będę za chwilę*!',
        '– Начинать без тебя? – Подождите, я сейчас буду!',
        '– Shall we start without you? – Hang on, I’ll be there in a moment!',
      ],
      [
        'Już wysiadam z tramwaju, *będę za chwilę*.',
        'Уже выхожу из трамвая, сейчас буду.',
        'I’m getting off the tram now, so I’ll be there in a moment.',
      ],
      [
        'Brat pisze „*Będę za chwilę*”, a potem czekam na niego pół godziny.',
        'Брат пишет «Сейчас буду», а я потом жду его полчаса.',
        'My brother texts “I’ll be there in a moment” and then I wait half an hour for him.',
      ],
    ],
    [
      ['*za chwilę będę* u ciebie', 'скоро буду у тебя', 'I’ll be at yours in a moment'],
      ['*będziemy za chwilę*', 'мы вот-вот будем', 'we’ll be there in a moment'],
    ],
    [
      'Za chwilę значит «через минутку», без точного срока. Для конкретного времени скажи «Będę za pięć minut» или «Będę o piątej».',
      'Za chwilę means “in a moment” and gives no exact time. Be more specific with “Będę za pięć minut” (in five minutes) or “Będę o piątej” (at five).',
    ]
  ),
  'trochę się spóźnię': page(
    [
      'Uprzedzasz, że przyjdziesz nieco później, niż było w planie.',
      'Так предупреждают, что придут чуть позже назначенного времени.',
      'You’re letting someone know you’ll arrive a little later than planned.',
    ],
    [
      [
        'przepraszam, *trochę się spóźnię*',
        'извини, я немного опоздаю',
        'sorry, I’ll be a little late',
      ],
      [
        '*trochę się spóźnię* na obiad',
        'я немного опоздаю к обеду',
        'I’ll be a little late for lunch',
      ],
      ['chyba *trochę się spóźnię*', 'кажется, я немного опоздаю', 'I think I’ll be a bit late'],
      [
        'niestety *trochę się spóźnię*',
        'к сожалению, я немного опоздаю',
        'I’m afraid I’ll be a little late',
      ],
    ],
    [
      [
        '– *Trochę się spóźnię*. – Spokojnie, zajmę ci miejsce.',
        '– Я немного опоздаю. – Не переживай, я займу тебе место.',
        '– I’ll be a little late. – No worries, I’ll save you a seat.',
      ],
      [
        'Przed szkołą jest remont, więc *trochę się spóźnię* na zebranie.',
        'Перед школой идёт ремонт, поэтому я немного опоздаю на собрание.',
        'There are roadworks outside the school, so I’ll be a little late for the meeting.',
      ],
      [
        '*Trochę się spóźnię*, ale zdążę na drugi film.',
        'Я немного опоздаю, но на второй фильм успею.',
        'I’ll be a bit late, but I’ll make it in time for the second film.',
      ],
    ],
    [
      ['*spóźnię się* o pięć minut', 'опоздаю на пять минут', 'I’ll be five minutes late'],
      ['*trochę się spóźnimy*', 'мы немного опоздаем', 'we’ll be a little late'],
    ],
    [
      'Если уже известно, сколько ждать, лучше уточнить «Spóźnię się o dziesięć minut». Для опоздания на встречу используют na spotkanie.',
      'If you know how late you’ll be, say “Spóźnię się o dziesięć minut” (ten minutes late). To say you’ll be late for a meeting, add na spotkanie.',
    ]
  ),
  'zaraz oddzwonię': page(
    [
      'Teraz nie możesz rozmawiać przez telefon i obiecujesz, że za moment zadzwonisz z powrotem.',
      'Так обещают быстро перезвонить, когда прямо сейчас говорить неудобно.',
      'You can’t talk on the phone now and promise to ring back in a moment.',
    ],
    [
      [
        'przepraszam, *zaraz oddzwonię*',
        'извините, я сейчас перезвоню',
        'sorry, I’ll ring straight back',
      ],
      ['*zaraz oddzwonię* do ciebie', 'сейчас тебе перезвоню', 'I’ll call you straight back'],
      [
        '*zaraz oddzwonię* z innego numeru',
        'сейчас перезвоню с другого номера',
        'I’ll call straight back from another number',
      ],
      [
        'dobrze, *zaraz oddzwonię*',
        'хорошо, сейчас перезвоню',
        'all right, I’ll ring straight back',
      ],
    ],
    [
      [
        '– Słyszysz mnie? – Słabo. *Zaraz oddzwonię* z ulicy.',
        '– Меня слышно? – Плохо. Сейчас выйду на улицу и перезвоню.',
        '– Can you hear me? – Barely. I’ll nip outside and ring straight back.',
      ],
      [
        'Przepraszam, wchodzę do windy. *Zaraz oddzwonię*.',
        'Извините, захожу в лифт. Сейчас перезвоню.',
        'Sorry, I’m getting in the lift. I’ll ring straight back.',
      ],
      [
        'Wysłałem mamie „*Zaraz oddzwonię*”, a ona już dzwoni drugi raz.',
        'Я написал маме «Сейчас перезвоню», а она уже звонит во второй раз.',
        'I texted Mum “I’ll ring you straight back” and she’s already calling again.',
      ],
    ],
    [
      [
        '*zaraz do pani oddzwonię*',
        'сейчас вам перезвоню (к женщине)',
        'I’ll call you straight back (to a woman, politely)',
      ],
      ['*oddzwonię za chwilę*', 'через минутку перезвоню', 'I’ll ring back in a moment'],
    ],
    [
      'Чтобы назвать собеседника, используй do, например «Oddzwonię do ciebie». Если освободишься нескоро, лучше сказать «Oddzwonię później».',
      'To say who you’ll call back, use do, as in “Oddzwonię do ciebie”. If it’ll be a while, say “Oddzwonię później” (I’ll call back later).',
    ]
  ),
  'odezwij się': page(
    [
      'Prosisz kogoś o wiadomość lub telefon, często po dłuższej ciszy.',
      'Так просят написать или позвонить, часто после долгого молчания.',
      'You ask someone to get in touch by text or phone, often after a long silence.',
    ],
    [
      ['*odezwij się* do mnie', 'дай мне о себе знать', 'get in touch with me'],
      [
        '*odezwij się* po egzaminie',
        'дай о себе знать после экзамена',
        'get in touch after the exam',
      ],
      [
        '*odezwij się* w wolnej chwili',
        'напиши или позвони на досуге',
        'get in touch when you have a moment',
      ],
      [
        '*odezwij się*, jak będziesz w mieście',
        'дай знать, когда будешь в городе',
        'let me know when you’re in town',
      ],
    ],
    [
      [
        '– Zmieniam numer telefonu. – To *odezwij się* z nowego, żebym mógł go zapisać.',
        '– Меняю номер телефона. – Тогда напиши или позвони с нового, чтобы я мог его сохранить.',
        '– I’m changing my number. – Get in touch from the new one so I can save it.',
      ],
      [
        'Od miesiąca nic o tobie nie wiem. *Odezwij się*, proszę.',
        'Уже месяц от тебя ничего не слышно. Дай о себе знать, пожалуйста.',
        'I haven’t heard from you for a month. Please get in touch.',
      ],
      [
        'Jak będziesz mieć ochotę na spacer, *odezwij się*.',
        'Если захочешь прогуляться, дай знать.',
        'If you fancy a walk, give me a shout.',
      ],
    ],
    [
      [
        '*odezwijcie się* po powrocie',
        'дайте знать, когда вернётесь',
        'get in touch when you’re back',
      ],
      ['koniecznie *się odezwij*', 'обязательно дай о себе знать', 'do get in touch'],
    ],
    [
      '«Odezwij się» оставляет выбор между сообщением и звонком. Когда нужен именно звонок, скажи «Zadzwoń do mnie».',
      '“Odezwij się” leaves the choice of a text or a call open. If you’d like a phone call, say “Zadzwoń do mnie”.',
    ]
  ),
  'jesteśmy w kontakcie': page(
    [
      'Na koniec rozmowy dajesz znać, że będziecie jeszcze do siebie pisać albo dzwonić.',
      'Так заканчивают разговор, когда планируют ещё созвониться или списаться.',
      'You wrap up a conversation by saying you’ll keep in touch by phone or message.',
    ],
    [
      ['no to *jesteśmy w kontakcie*', 'ну тогда на связи', 'right then, we’ll keep in touch'],
      [
        '*jesteśmy w kontakcie* w sprawie mieszkania',
        'мы на связи по поводу квартиры',
        'we’re in touch about the flat',
      ],
      [
        '*jesteśmy w kontakcie* od lat',
        'мы уже много лет на связи',
        'we’ve been in touch for years',
      ],
      ['wciąż *jesteśmy w kontakcie*', 'мы до сих пор общаемся', 'we’re still in touch'],
    ],
    [
      [
        '– Mam twój numer. – To *jesteśmy w kontakcie*. Do jutra!',
        '– У меня есть твой номер. – Тогда на связи. До завтра!',
        '– I’ve got your number. – We’ll keep in touch, then. See you tomorrow!',
      ],
      [
        'Z dawną sąsiadką nadal *jesteśmy w kontakcie*. Wysyła mi zdjęcia mojego starego ogrodu.',
        'Мы до сих пор на связи с бывшей соседкой. Она присылает мне фотографии моего старого сада.',
        'My old neighbour and I are still in touch. She sends me photos of my old garden.',
      ],
      [
        'Jeszcze nie wiem, o której skończę. *Jesteśmy w kontakcie*, dobrze?',
        'Пока не знаю, во сколько закончу. Будем на связи, хорошо?',
        'I don’t know what time I’ll finish yet. Let’s keep in touch, all right?',
      ],
    ],
    [
      [
        '*jesteśmy ze sobą w kontakcie*',
        'мы поддерживаем связь друг с другом',
        'we keep in touch with each other',
      ],
      ['*będziemy w kontakcie*', 'будем на связи', 'we’ll be in touch'],
    ],
    [
      'При прощании фраза оставляет точное время следующего звонка открытым. В рассказе о старом друге она означает, что вы по-прежнему общаетесь.',
      'As a goodbye, it leaves the time of your next call open. When you’re talking about an old friend, it means you’re still in touch.',
    ]
  ),
  'do usłyszenia': page(
    [
      'Tak żegnasz się przez telefon, gdy spodziewasz się kolejnej rozmowy.',
      'Так прощаются по телефону, когда рассчитывают ещё поговорить.',
      'A way to say goodbye on the phone when you expect to speak again.',
    ],
    [
      ['dziękuję i *do usłyszenia*', 'спасибо и до связи', 'thank you, speak to you soon'],
      ['w takim razie *do usłyszenia*', 'в таком случае до связи', 'speak to you soon, then'],
      ['*do usłyszenia* jutro', 'до завтра, созвонимся', 'speak to you tomorrow'],
      ['*do usłyszenia* za tydzień', 'до связи через неделю', 'speak to you in a week'],
    ],
    [
      [
        '– Oddzwonię po zebraniu. – Dobrze, *do usłyszenia*.',
        '– Я перезвоню после собрания. – Хорошо, до связи.',
        '– I’ll call back after the meeting. – All right, speak to you then.',
      ],
      [
        'Przed końcem audycji prowadząca mówi „*Do usłyszenia* za tydzień!”.',
        'В конце передачи ведущая говорит «Услышимся через неделю!».',
        'At the end of the show the presenter says, “Join us again next week!”',
      ],
      [
        'Dziękuję za telefon, pani Anno. *Do usłyszenia* w piątek!',
        'Спасибо за звонок, пани Анна. В пятницу созвонимся!',
        'Thank you for calling, Anna. Speak to you on Friday!',
      ],
    ],
    [
      ['no to *do usłyszenia*', 'ну, до связи', 'speak to you soon, then'],
      ['*do usłyszenia* wkrótce', 'до скорой связи', 'speak to you again soon'],
    ],
    [
      'По телефону эта формула уместна и с друзьями, и с клиентами. Если впереди именно встреча, можно попрощаться словами «Do zobaczenia!».',
      'Use this on the phone with friends or customers. If you’ve arranged to meet in person, “Do zobaczenia!” (see you) works too.',
    ]
  ),
  'dobra, lecę': page(
    [
      'Kończysz rozmowę ze znajomymi i dajesz znać, że już musisz iść.',
      'Так по-дружески сворачивают разговор, когда пора идти.',
      'A casual way to wrap up a chat and let friends know you have to go.',
    ],
    [
      [
        '*dobra, lecę*, bo późno',
        'ладно, я побегу, уже поздно',
        'right, I’m off, it’s getting late',
      ],
      ['*dobra, lecę* do pracy', 'ладно, я побегу на работу', 'right, I’m off to work'],
      [
        '*dobra, lecę*, do jutra!',
        'ладно, я побегу, до завтра!',
        'right, I’m off, see you tomorrow!',
      ],
      [
        '*dobra, lecę* po dzieci',
        'ладно, я побегу за детьми',
        'right, I’m off to pick up the kids',
      ],
    ],
    [
      [
        '– *Dobra, lecę*! – Czekaj, a klucze?',
        '– Ладно, я побегу! – Подожди, а ключи?',
        '– Right, I’m off! – Wait, what about your keys?',
      ],
      [
        '*Dobra, lecę*, zanim znowu zacznie padać.',
        'Ладно, я побегу, пока снова не пошёл дождь.',
        'Right, I’m off before it starts raining again.',
      ],
      [
        'Po słowach „*Dobra, lecę*” wujek jeszcze pół godziny stoi w drzwiach.',
        'После слов «Ладно, я побегу» дядя ещё полчаса стоит в дверях.',
        'After saying “Right, I’m off”, my uncle spends another half an hour in the doorway.',
      ],
    ],
    [
      ['*no dobra, to ja lecę*', 'ну ладно, я тогда побегу', 'all right then, I’m off'],
      ['*dobra, muszę lecieć*', 'ладно, мне пора бежать', 'right, I’ve got to dash'],
    ],
    [
      'Здесь lecę означает «мне пора». Так можно закончить и звонок другу. В более официальной обстановке подойдёт «Przepraszam, muszę już iść».',
      'Here lecę means it’s time to go. You can use it to end a call with a friend too. A more formal option is “Przepraszam, muszę już iść”.',
    ]
  ),
};
