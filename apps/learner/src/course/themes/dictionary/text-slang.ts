import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  siema: page(
    [
      'Swobodne powitanie wśród znajomych. Tak możesz zacząć rozmowę z kumplem albo przywitać się na grupie.',
      'Неформальное приветствие. Так начинают разговор с приятелем или здороваются в общем чате друзей.',
      'A casual greeting you can use with a mate or in a group chat with friends.',
    ],
    [
      ['*siema*, co tam?', 'здорово, как дела?', 'hey, what’s up?'],
      ['*siema* wszystkim!', 'всем привет!', 'hey everyone!'],
      ['no *siema*, stary!', 'ну здорово, дружище!', 'hey, mate!'],
      ['*siema*, masz chwilę?', 'привет, есть минутка?', 'hey, got a minute?'],
    ],
    [
      [
        '– *Siema*, gramy dziś wieczorem? – Jasne, po ósmej.',
        '– Привет, играем сегодня вечером? – Конечно, после восьми.',
        '– Hey, are we playing tonight? – Sure, after eight.',
      ],
      [
        '*Siema*, w końcu udało mi się dołączyć do waszego czatu!',
        'Всем привет, я наконец-то смог присоединиться к вашему чату!',
        'Hey, I finally managed to join your chat!',
      ],
      [
        '– No *siema*! Dalej mieszkasz w Gdyni? – Nie, teraz w Gdańsku.',
        '– Ну привет! Всё ещё живёшь в Гдыне? – Нет, теперь в Гданьске.',
        '– Hey there! Still living in Gdynia? – No, I’m in Gdańsk now.',
      ],
    ],
    [
      ['*siema*, ekipo!', 'народ, привет!', 'hey, gang!'],
      ['*siema*, tu Kuba', 'привет, это Куба', 'hi, it’s Kuba'],
    ],
    [
      'Siema! хорошо звучит в чате друзей. Чуть мягче — Cześć! Первое сообщение незнакомому человеку лучше начать с Dzień dobry.',
      'Siema! fits a chat with friends. Cześć! is a little less familiar. Dzień dobry is a safer way to open a first message to a stranger.',
    ]
  ),
  sorki: page(
    [
      'Tak przepraszasz znajomą osobę za drobną pomyłkę lub spóźnienie.',
      'Так извиняются перед знакомыми за мелкую ошибку или опоздание.',
      'An informal way to apologise to someone you know for a small mistake or for being late.',
    ],
    [
      ['*sorki* za spóźnienie', 'сорри за опоздание', 'sorry I’m late'],
      ['*sorki*, mój błąd', 'сорри, моя ошибка', 'sorry, my mistake'],
      ['*sorki* za spam', 'извини за спам', 'sorry for all the messages'],
      ['*sorki*, nie zauważyłam', 'ой, извини, я не заметила', 'oops, sorry, I didn’t notice'],
    ],
    [
      [
        '– To chyba nie do mnie. – *Sorki*, pomyliły mi się czaty.',
        '– Это, кажется, не мне. – Сорри, я перепутал чаты.',
        '– I don’t think that was meant for me. – Sorry, I got the chats mixed up.',
      ],
      [
        '*Sorki*, że dopiero teraz odpisuję. Telefon został w aucie.',
        'Извини, что только сейчас отвечаю. Телефон остался в машине.',
        'Sorry it’s taken me so long to reply. I left my phone in the car.',
      ],
      [
        '– Umówiliśmy się na środę, pamiętasz? – Ojej, *sorki*, już poprawiam datę.',
        '– Мы же договорились на среду, помнишь? – Ой, извини, уже исправляю дату.',
        '– We agreed on Wednesday, remember? – Oh, sorry, I’ll change the date now.',
      ],
    ],
    [
      ['wielkie *sorki*', 'очень извиняюсь', 'so sorry'],
      ['*sorki*, że tak późno', 'извини, что так поздно', 'sorry it’s so late'],
    ],
    [
      'Пишут и sory, и sorry. За серьёзный проступок лучше извиниться прямо, например Bardzo cię przepraszam — «Мне очень жаль, прости».',
      'You’ll also see sory and sorry. For something serious, a direct Bardzo cię przepraszam, “I’m really sorry”, is more sincere.',
    ]
  ),
  git: page(
    [
      'Wszystko jest w porządku, a plan lub rozwiązanie ci odpowiada.',
      'Всё в порядке, вариант подходит. Короткий ответ в разговоре с друзьями.',
      'Things are fine, or a plan works for you. A short reply between friends.',
    ],
    [
      ['wszystko *git*', 'всё норм', 'all good'],
      ['jest *git*', 'всё ок', 'it’s fine'],
      ['no i *git*', 'ну и отлично', 'great, that’s sorted'],
      ['u mnie *git*', 'у меня всё норм', 'all good here'],
    ],
    [
      [
        '– O siódmej pod kinem? – *Git*, pasuje mi.',
        '– В семь у кинотеатра? – Отлично, мне подходит.',
        '– Seven outside the cinema? – Sounds good, that works for me.',
      ],
      [
        '– Dalej cię wyrzuca z gry? – Nie, teraz jest *git*.',
        '– Тебя всё ещё выкидывает из игры? – Нет, теперь всё норм.',
        '– Still getting kicked out of the game? – No, it’s all good now.',
      ],
      [
        'Mam już bilety, więc z mojej strony wszystko *git*.',
        'Билеты у меня уже есть, так что с моей стороны всё ок.',
        'I’ve got the tickets, so it’s all good on my end.',
      ],
    ],
    [
      ['*git*, dzięki', 'всё отлично, спасибо', 'all good, thanks'],
      ['*git*, tak zostawmy', 'норм, так и оставим', 'looks good, let’s leave it like that'],
    ],
    [
      'Неизменяемое git часто служит коротким одобрением. Если пишете в рабочий чат и сомневаетесь в тоне, подойдёт W porządku.',
      'Git stays the same and often signals quick approval. W porządku is a safer option if you’re unsure of the tone in a work chat.',
    ]
  ),
  zajawka: page(
    [
      'Coś tak cię wciąga, że chcesz poświęcać temu każdą wolną chwilę.',
      'Увлечение, за которым хочется проводить всё свободное время.',
      'An interest you’re so keen on that you want to spend all your spare time on it.',
    ],
    [
      ['nowa *zajawka*', 'новое увлечение', 'a new passion'],
      [
        'mieć *zajawkę* na rolki',
        'увлечься катанием на роликах',
        'to be really into rollerblading',
      ],
      [
        'robić coś z *zajawki*',
        'заниматься чем-то из любви к делу',
        'to do something for the love of it',
      ],
      ['podzielić się swoją *zajawką*', 'поделиться своим увлечением', 'to share your passion'],
    ],
    [
      [
        '– Od kiedy pieczesz chleb? – Złapałem *zajawkę* na wakacjach.',
        '– Давно печёшь хлеб? – Увлёкся в отпуске.',
        '– How long have you been baking bread? – I got hooked on holiday.',
      ],
      [
        'Z tej naszej *zajawki* na rowery zrobił się cały klub.',
        'Из нашего увлечения велосипедами вырос целый клуб.',
        'Our love of cycling turned into a whole club.',
      ],
      [
        '– Widzisz te zdjęcia ptaków? – Tak, wiem już, jaka jest twoja nowa *zajawka*.',
        '– Видишь эти снимки птиц? – Да, уже понятно, чем ты теперь увлекаешься.',
        '– See those photos of birds? – Yes, I can tell what your new passion is.',
      ],
    ],
    [
      ['złapać *zajawkę* na coś', 'загореться чем-то', 'to get hooked on something'],
      ['moja największa *zajawka*', 'моё главное увлечение', 'my biggest passion'],
    ],
    [
      'Русское «заявка» здесь сбивает с толку. Mam zajawkę na jazz значит «Я очень увлекаюсь джазом». Нейтральное слово для увлечения — pasja.',
      'Mam zajawkę na jazz means “I’m really into jazz”. Pasja is more neutral. In the media, zajawka can also mean a teaser.',
    ]
  ),
  przypał: page(
    [
      'Niezręczna sytuacja albo kłopoty, często po jakiejś wpadce.',
      'Неловкий случай или неприятности, часто из-за собственного промаха.',
      'An embarrassing situation or trouble, often after a blunder.',
    ],
    [
      ['ale *przypał*!', 'вот это прокол!', 'how embarrassing!'],
      ['uniknąć *przypału*', 'не спалиться', 'to avoid getting caught'],
      ['skończyć się *przypałem*', 'закончиться неловким проколом', 'to end in embarrassment'],
      [
        'po wczorajszym *przypale*',
        'после вчерашнего прокола',
        'after yesterday’s embarrassing incident',
      ],
    ],
    [
      [
        '– Wysłałeś szefowi mema o szefie? – Tak, ale *przypał*!',
        '– Начальнику ушёл мем про начальника? – Да, вот это прокол!',
        '– You sent your boss a meme about him? – Yes, how embarrassing!',
      ],
      [
        'Miał być wolny wieczór, a tu *przypał*. Tata odkrył, że nie odrobiłem lekcji.',
        'Планировал свободный вечер, а тут спалился. Папа обнаружил, что я не сделал уроки.',
        'I thought I had the evening off, then I got caught out. Dad found out I hadn’t done my homework.',
      ],
      [
        'Wyłącz mikrofon, zanim zaczniesz narzekać na prowadzącego, bo będzie *przypał*.',
        'Выключи микрофон, прежде чем жаловаться на преподавателя, а то спалишься.',
        'Mute your mic before you start moaning about the lecturer or you’ll get caught.',
      ],
    ],
    [
      ['mieć *przypał* u rodziców', 'влететь от родителей', 'to be in trouble with your parents'],
      ['narobić komuś *przypału*', 'подставить кого-то', 'to get someone into trouble'],
    ],
    [
      'В чате друзей можно написать Ale przypał! о собственной оплошности. Нейтральнее сказать Wpadka. Когда просто жаль, что планы сорвались, подойдёт Ale lipa!',
      'Friends might write Ale przypał! about their own slip-up. Wpadka is less slangy. Ale lipa! is a better fit for disappointment when plans fall through.',
    ]
  ),
  'obczaj to': page(
    [
      'Podsuwasz znajomym coś ciekawego i zachęcasz ich, żeby na to spojrzeli.',
      'Так просят друзей глянуть на интересную находку и оценить её.',
      'A way to show friends something interesting and invite them to take a look for themselves.',
    ],
    [
      ['ej, *obczaj to*!', 'эй, зацени!', 'hey, check this out!'],
      ['*obczaj to* zdjęcie', 'зацени это фото', 'check out this photo'],
      ['*obczaj to* miejsce', 'глянь, что за место', 'take a look at this place'],
      ['*obczajcie to*, ludzie!', 'народ, вы только гляньте!', 'everyone, check this out!'],
    ],
    [
      [
        '– *Obczaj to*! Bilety do Berlina po czterdzieści złotych. – Podeślij link!',
        '– Глянь! Билеты в Берлин по сорок злотых. – Пришли ссылку!',
        '– Check this out! Tickets to Berlin for forty złoty. – Send me the link!',
      ],
      [
        '*Obczaj to* nagranie od piątej sekundy. Widać nas na trybunach!',
        'Посмотри эту запись с пятой секунды. Нас видно на трибунах!',
        'Watch this clip from five seconds in. You can see us in the stands!',
      ],
      [
        '– Masz pomysł na weekend? – *Obczaj to*, w sobotę można zwiedzić zajezdnię.',
        '– Есть идеи на выходные? – Глянь, в субботу можно сходить на экскурсию в депо.',
        '– Any ideas for the weekend? – Check this out, there’s a tour of the depot on Saturday.',
      ],
    ],
    [
      ['koniecznie *obczaj to*', 'обязательно глянь', 'you have to check this out'],
      [
        '*obczaj to*, jak będziesz mieć czas',
        'глянь, когда будет время',
        'check this out when you have time',
      ],
    ],
    [
      'Obczaj — разговорная просьба от obczaić. Одному другу пишут Obczaj to!, нескольким — Obczajcie to! Нейтральный вариант — Zobacz.',
      'Obczaj comes from the slang verb obczaić. Write Obczaj to! to one friend and Obczajcie to! to several. Zobacz is more neutral.',
    ]
  ),
  'idziemy na szamę': page(
    [
      'Tak proponujesz znajomym wspólne wyjście na coś do jedzenia.',
      'Так по-дружески предлагают сходить куда-нибудь поесть.',
      'A casual way to ask friends if they fancy going out for something to eat.',
    ],
    [
      [
        '*idziemy na szamę* po zajęciach?',
        'пойдём перекусим после пар?',
        'shall we grab a bite after class?',
      ],
      ['kiedy *idziemy na szamę*?', 'когда пойдём есть?', 'when are we going for food?'],
      ['gdzie *idziemy na szamę*?', 'куда пойдём перекусить?', 'where shall we go for a bite?'],
      [
        '*idziemy na szamę* z ekipą',
        'идём есть всей компанией',
        'we’re off to get food with the gang',
      ],
    ],
    [
      [
        '– *Idziemy na szamę*? – Tak, od rana żyję na kawie.',
        '– Пойдём перекусим? – Да, я с утра на одном кофе.',
        '– Shall we grab a bite? – Yes, I’ve been living on coffee all morning.',
      ],
      [
        'Za dziesięć minut *idziemy na szamę*, idziesz z nami?',
        'Через десять минут идём поесть, ты с нами?',
        'We’re going for food in ten minutes. Coming along?',
      ],
      [
        '– Co po meczu? – *Idziemy na szamę* do baru obok hali.',
        '– Что после матча? – Идём перекусить в кафе рядом со спортзалом.',
        '– What’s the plan after the match? – We’re getting food at the café next to the sports hall.',
      ],
    ],
    [
      ['to co, *idziemy na szamę*?', 'ну что, пойдём перекусим?', 'so, shall we grab a bite?'],
      [
        '*idziemy na szamę* czy zamawiamy?',
        'пойдём поесть или закажем еду?',
        'shall we go out for food or order in?',
      ],
    ],
    [
      'Szama — еда на сленге. В компании друзей это звучит непринуждённо. Универсальное приглашение — Może pójdziemy coś zjeść?',
      'Szama is slang for food. It’s very casual, fine among friends. Może pójdziemy coś zjeść? is a more neutral invitation.',
    ]
  ),
  ziomek: page(
    [
      'Chłopak lub mężczyzna, z którym się przyjaźnisz albo którego dobrze znasz.',
      'Так называют приятеля, часто из своей компании или из своего района.',
      'An informal word for a male friend, often someone from your group or neighbourhood.',
    ],
    [
      ['mój *ziomek* z pracy', 'мой приятель с работы', 'a mate of mine from work'],
      ['znam tego *ziomka*', 'я знаю этого парня', 'I know that guy'],
      ['gram z *ziomkiem*', 'играю с приятелем', 'I’m playing with a mate'],
      ['kilku *ziomków* z klasy', 'несколько приятелей из класса', 'a few mates from my class'],
    ],
    [
      [
        '– Kto ci pożyczył gitarę? – *Ziomek* z akademika.',
        '– Кто тебе одолжил гитару? – Приятель из общаги.',
        '– Who lent you the guitar? – A mate from my hall of residence.',
      ],
      [
        'Mogę zabrać *ziomka*? Też szuka kogoś do gry.',
        'Можно я приведу приятеля? Он тоже ищет, с кем сыграть.',
        'Can I bring a mate? He’s looking for someone to play with too.',
      ],
      [
        '– Jak tam Kraków? – Właśnie wpadłem na *ziomka* z podstawówki!',
        '– Как там Краков? – Только что наткнулся на приятеля из начальной школы!',
        '– How’s Kraków? – I’ve just bumped into a mate from primary school!',
      ],
    ],
    [
      [
        'znać kogoś przez *ziomka*',
        'знать кого-то через приятеля',
        'to know someone through a mate',
      ],
      ['dzięki, *ziomku*!', 'спасибо, дружище!', 'cheers, mate!'],
    ],
    [
      'Между друзьями можно обратиться Ziomku! С незнакомцем это звучит фамильярно. В другом контексте ziomek бывает и «земляком».',
      'Ziomku! is a friendly form of address among mates. It can sound too familiar with a stranger. Ziomek can also mean someone from your home area.',
    ]
  ),
  zmykać: page(
    [
      'Szybko wychodzić. W rozmowie ze znajomymi często tak zapowiadasz, że już kończysz i musisz lecieć.',
      'Быстро уходить. В переписке так дают понять, что пора заканчивать разговор и бежать по делам.',
      'To leave quickly. In a chat, a way to say you’re signing off because you have to dash.',
    ],
    [
      ['ja już *zmykam*', 'я уже побежал', 'I’m off now'],
      ['już *zmykasz*?', 'уже уходишь?', 'off already?'],
      ['*zmykamy* na autobus', 'бежим на автобус', 'we’re dashing off to catch the bus'],
      ['muszę *zmykać*', 'мне пора бежать', 'I’ve got to dash'],
    ],
    [
      [
        '– Zostajesz na kawę? – Niestety, *zmykam* na pociąg.',
        '– Останешься на кофе? – Увы, я бегу на поезд.',
        '– Staying for coffee? – I can’t, I’m off to catch my train.',
      ],
      [
        'Dzięki za pogaduchy, *zmykam* spać. Jutro pobudka o piątej.',
        'Спасибо, что поболтали, я побежала спать. Завтра подъём в пять.',
        'Thanks for the chat, I’m off to bed. I’m up at five tomorrow.',
      ],
      [
        '– Gdzie tak *zmykacie*? – Do piekarni, za chwilę zamykają.',
        '– Вы куда так спешите? – В пекарню, она вот-вот закроется.',
        '– Where are you two rushing off to? – The bakery, it’s about to close.',
      ],
    ],
    [
      ['*zmykam*, pa!', 'я побежал, пока!', 'I’m off, bye!'],
      ['powoli będę *zmykać*', 'пожалуй, мне пора собираться', 'I’d better be making a move'],
    ],
    [
      'Zmykam! подходит и мужчине, и женщине. Со словом Zmykaj! осторожнее. Оно может прозвучать как «Уходи отсюда!»',
      'Anyone can sign off with Zmykam! Be careful with Zmykaj! It can sound like “Get out of here!”',
    ]
  ),
  sztos: page(
    [
      'Coś, co wyjątkowo ci się podoba, na przykład piosenka, zdjęcie albo jedzenie.',
      'Так с восторгом называют что-то очень крутое, например песню, фотографию или блюдо.',
      'Something you think is brilliant, from a song or a photo to a dish you’ve tried.',
    ],
    [
      ['absolutny *sztos*', 'просто огонь', 'absolutely brilliant'],
      ['same *sztosy*', 'сплошные хиты', 'nothing but bangers'],
      ['playlista pełna *sztosów*', 'плейлист из одних хитов', 'a playlist full of bangers'],
      ['okazał się *sztosem*', 'оказался просто огнём', 'turned out to be brilliant'],
    ],
    [
      [
        '– Jak tam sernik? – *Sztos*! Zostawiłam ci ostatni kawałek.',
        '– Ну как чизкейк? – Огонь! Я оставила тебе последний кусочек.',
        '– How’s the cheesecake? – Amazing! I’ve saved you the last slice.',
      ],
      [
        'To zdjęcie z dachu to jakiś *sztos*. Mogę je wrzucić na grupę?',
        'Фото с крыши просто супер. Можно я скину его в группу?',
        'That rooftop photo is incredible. Can I share it in the group chat?',
      ],
      [
        '– Co puścimy na imprezie? – Weź playlistę Oli, tam są same *sztosy*.',
        '– Что включим на вечеринке? – Бери плейлист Оли, там сплошные хиты.',
        '– What shall we play at the party? – Put on Ola’s playlist, it’s all bangers.',
      ],
    ],
    [
      ['ale *sztos*!', 'вот это огонь!', 'that’s amazing!'],
      ['to jest *sztos*!', 'это просто супер!', 'this is brilliant!'],
    ],
    [
      'Эмоциональная похвала в чате друзей. В ответ на фото достаточно одного Sztos! В рабочей переписке спокойнее звучит Świetne zdjęcie!',
      'Enthusiastic praise in a chat with friends. Sztos! is enough as a reply to a photo. Świetne zdjęcie! is a safer choice at work.',
    ]
  ),
  hejka: page(
    [
      'Pogodne, bardzo swobodne powitanie, którym często zaczynasz wiadomość do znajomych.',
      'Лёгкое, дружелюбное приветствие, с которого часто начинают сообщение знакомым.',
      'A warm, very informal greeting often used to start a message to friends.',
    ],
    [
      ['*hejka*, co słychać?', 'приветик, как дела?', 'hiya, how’s it going?'],
      ['*hejka* wszystkim!', 'всем приветик!', 'hiya everyone!'],
      ['*hejka*, tu Ola', 'привет, это Оля', 'hiya, it’s Ola'],
      [
        '*hejka*, jak tam po weekendzie?',
        'приветик, как дела после выходных?',
        'hiya, how are you after the weekend?',
      ],
    ],
    [
      [
        '– *Hejka*, dalej szukasz kogoś na koncert? – Tak, idziesz ze mną?',
        '– Приветик, всё ещё ищешь, с кем пойти на концерт? – Да, пойдёшь со мной?',
        '– Hiya, still looking for someone to go to the gig with? – Yes, fancy coming?',
      ],
      [
        '*Hejka*, macie już zdjęcia z wczoraj? Chętnie zobaczę!',
        'Приветик, у вас уже есть вчерашние фото? С удовольствием посмотрю!',
        'Hi everyone, have you got yesterday’s photos yet? I’d love to see them!',
      ],
      [
        '– *Hejka*, tu sąsiadka z góry. Mogę wpaść po paczkę? – Jasne!',
        '– Привет, это соседка сверху. Могу зайти за посылкой? – Конечно!',
        '– Hiya, it’s your upstairs neighbour. Can I pop in for my parcel? – Of course!',
      ],
    ],
    [
      ['*hejka*, mam pytanie', 'приветик, у меня вопрос', 'hiya, I’ve got a question'],
      [
        '*hejka*, dawno się nie widzieliśmy',
        'приветик, давно не виделись',
        'hiya, long time no see',
      ],
    ],
    [
      'Звучит игривее, чем Hej! В чате знакомых это дружелюбно, а в первом письме преподавателю лучше написать Dzień dobry.',
      'A little more playful than Hej! It’s friendly among people who know each other. Start a first email to a teacher with Dzień dobry.',
    ]
  ),
  nara: page(
    [
      'Krótkie, bardzo swobodne pożegnanie ze znajomymi.',
      'Короткое неформальное прощание со своими.',
      'A very casual way to say goodbye to friends.',
    ],
    [
      ['dobra, *nara*!', 'ладно, пока!', 'right, see ya!'],
      ['*nara*, do jutra!', 'пока, до завтра!', 'bye, see you tomorrow!'],
      ['no to *nara*!', 'ну давай, бывай!', 'well then, see ya!'],
      ['*nara*, chłopaki!', 'пока, парни!', 'see ya, lads!'],
    ],
    [
      [
        '– Muszę kończyć, *nara*! – Pa, odezwij się jutro.',
        '– Мне пора заканчивать, пока! – Пока, напиши завтра.',
        '– Got to go, see ya! – Bye, drop me a line tomorrow.',
      ],
      [
        'Telefon mi pada. *Nara*, zgadamy się po pracy.',
        'Телефон разряжается. Пока, спишемся после работы.',
        'My phone’s dying. See ya, we’ll catch up after work.',
      ],
      [
        '– Dzięki za grę, *nara*! – Do następnego razu!',
        '– Спасибо за игру, пока! – До следующего раза!',
        '– Thanks for the game, see ya! – Till next time!',
      ],
    ],
    [
      ['to ja lecę, *nara*!', 'я побежал, пока!', 'I’d better dash, bye!'],
      ['trzymaj się, *nara*!', 'всего хорошего, пока!', 'take care, see ya!'],
    ],
    [
      'Nara — сокращённое Na razie. Отдельное Nara. после спора может звучать как резкое «Ну и пока». В дружеской переписке добавляют Do jutra!',
      'Nara is short for Na razie. A bare Nara. after an argument can sound like a brush-off. Add Do jutra! to end on a friendlier note.',
    ]
  ),
  luz: page(
    [
      'Tak odpowiadasz, żeby ktoś wiedział, że nie ma problemu i nie musi się martwić.',
      'Так дают понять, что всё нормально и можно не переживать.',
      'A quick way to reassure someone that there’s no problem and they don’t need to worry.',
    ],
    [
      ['*luz*, nie ma sprawy', 'да без проблем, всё нормально', 'no worries, it’s fine'],
      ['*luz*, mam czas', 'не парься, у меня есть время', 'no rush, I’ve got time'],
      ['*luz*, poczekam', 'ничего, я подожду', 'no worries, I’ll wait'],
      ['spoko, *luz*', 'да всё нормально', 'it’s fine, no worries'],
    ],
    [
      [
        '– Przepraszam za bałagan. – *Luz*, u mnie jest gorzej.',
        '– Прости за беспорядок. – Не парься, у меня ещё хуже.',
        '– Sorry about the mess. – No worries, mine’s worse.',
      ],
      [
        '– Mogę przyjść z psem? – *Luz*, tylko uprzedzę kota.',
        '– Можно прийти с собакой? – Без проблем, только кота предупрежу.',
        '– Can I bring the dog? – No problem, I’ll just warn the cat.',
      ],
      [
        '– Zapomniałem kupić mleko. – *Luz*, mam jeszcze pół kartonu.',
        '– Забыл купить молоко. – Ничего, у меня ещё полпакета.',
        '– I forgot to buy milk. – No worries, I’ve got half a carton left.',
      ],
    ],
    [
      ['*luz*, nic się nie stało', 'да ладно, ничего страшного', 'no worries, no harm done'],
      ['pełen *luz*', 'полное спокойствие', 'totally relaxed'],
    ],
    [
      'В ответ на извинение друга Luz! звучит по-свойски. После серьёзной жалобы это может показаться отмахиванием. Для незнакомца подойдёт Nie ma problemu.',
      'Luz! is friendly after a mate’s apology, but can sound dismissive in response to a serious complaint. Nie ma problemu works with strangers.',
    ]
  ),
  mega: page(
    [
      'Podkreślasz, że coś czujesz bardzo mocno albo że coś jest dla ciebie szczególnie ważne.',
      'Разговорное усиление со значением «очень», «здорово», «ужасно» в зависимости от контекста.',
      'An informal way of saying “really” or “very”, whether you feel good or bad about something.',
    ],
    [
      ['*mega* się cieszę', 'я так радуюсь', 'I’m really happy'],
      ['*mega* mi zależy', 'мне это очень важно', 'it really matters to me'],
      ['*mega* się stresuję', 'я ужасно нервничаю', 'I’m really stressed'],
      ['*mega* mi się podoba', 'мне очень нравится', 'I absolutely love it'],
    ],
    [
      [
        '– Jak się czujesz przed startem? – *Mega* się denerwuję, ale już chcę biec.',
        '– Как настроение перед стартом? – Жутко нервничаю, но уже хочу бежать.',
        '– How do you feel before the race? – I’m really nervous, but I want to get running.',
      ],
      [
        '*Mega* mi się podoba ta twoja nowa fryzura!',
        'Мне так нравится твоя новая причёска!',
        'I absolutely love your new haircut!',
      ],
      [
        '– Przydały się te pudła? – *Mega*! Wszystko się zmieściło.',
        '– Коробки пригодились? – Очень! Всё поместилось.',
        '– Did the boxes come in handy? – Massively! Everything fitted in.',
      ],
    ],
    [
      ['*mega* mnie to bawi', 'меня это очень веселит', 'it really makes me laugh'],
      ['*mega* za tobą tęsknię', 'я ужасно по тебе скучаю', 'I miss you so much'],
    ],
    [
      'В чате Mega mi to pomogło значит «Мне это очень помогло». Для более сдержанного тона замените mega на bardzo.',
      'Mega mi to pomogło means “That helped me a lot”. Swap mega for bardzo for a more neutral tone.',
    ]
  ),
  'ale lipa': page(
    [
      'Coś się nie udało lub okazało się gorsze, niż miało być. Dajesz znać, że cię to rozczarowało.',
      'Реплика досады, когда планы сорвались или результат разочаровал.',
      'You’re disappointed because plans fell through or something wasn’t as good as you’d hoped.',
    ],
    [
      ['no *ale lipa*!', 'ну вот облом!', 'oh, what a let-down!'],
      [
        '*ale lipa* z tym koncertem',
        'обидно, что так вышло с концертом',
        'what a shame about the gig',
      ],
      ['*ale lipa*, znowu zamknięte', 'вот облом, опять закрыто', 'what a let-down, closed again'],
      ['*ale lipa*, akurat dziś', 'вот незадача, именно сегодня', 'what a pain, today of all days'],
    ],
    [
      [
        '– Basen jest w remoncie do maja. – *Ale lipa*, właśnie kupiłam nowy strój!',
        '– Бассейн на ремонте до мая. – Вот облом, я как раз купила новый купальник!',
        '– The pool’s closed for repairs until May. – What a let-down, I’ve just bought a new swimsuit!',
      ],
      [
        '*Ale lipa*, tyle jechaliśmy, a tu nawet nie ma śniegu.',
        'Вот облом, столько ехали, а тут даже снега нет.',
        'What a let-down, we’ve come all this way and there’s not even any snow.',
      ],
      [
        '– Już nie ma tych butów w moim rozmiarze. – *Ale lipa*!',
        '– Этих кроссовок моего размера уже нет. – Вот облом!',
        '– They’ve sold out of those trainers in my size. – What a shame!',
      ],
    ],
    [
      ['*ale lipa*, szkoda', 'вот облом, как жаль', 'what a let-down, that’s a shame'],
      [
        '*ale lipa*, liczyłam na to',
        'вот облом, я на это рассчитывала',
        'what a let-down, I was counting on that',
      ],
    ],
    [
      'Lipa также означает «липа», дерево. На новость о сорванной поездке Ale lipa! выражает досаду. Нейтральнее сказать Jaka szkoda!',
      'Lipa also means a lime tree. In response to news about a cancelled trip, Ale lipa! expresses disappointment. Jaka szkoda! is more neutral.',
    ]
  ),
  'dla beki': page(
    [
      'Robisz coś dla żartu, bo chcesz się pośmiać albo rozbawić znajomych.',
      'Так говорят, когда делают что-то в шутку, чтобы повеселиться или рассмешить друзей.',
      'You do something as a joke to amuse yourself or make your friends laugh.',
    ],
    [
      ['tylko *dla beki*', 'чисто по приколу', 'just for a laugh'],
      ['nagrać coś *dla beki*', 'снять что-нибудь по приколу', 'to film something for a laugh'],
      [
        'założyć konto *dla beki*',
        'завести аккаунт по приколу',
        'to set up an account for a laugh',
      ],
      ['powiedzieć to *dla beki*', 'сказать это в шутку', 'to say it as a joke'],
    ],
    [
      [
        '– Naprawdę śpiewasz w zespole? – Nie, ten teledysk nagraliśmy *dla beki*.',
        '– Правда поёшь в группе? – Нет, мы сняли этот клип по приколу.',
        '– Are you really in a band? – No, we made that music video for a laugh.',
      ],
      [
        'Zgłosiłem się *dla beki*, a oni naprawdę zaprosili mnie na casting.',
        'Я подал заявку в шутку, а они и правда пригласили меня на кастинг.',
        'I applied for a laugh and they actually invited me to an audition.',
      ],
      [
        '– Po co wam te wąsy? – *Dla beki*, robimy zdjęcie do kalendarza.',
        '– Зачем вам эти усы? – Ради смеха, мы делаем фото для календаря.',
        '– What are the moustaches for? – Just for a laugh, we’re taking a photo for a calendar.',
      ],
    ],
    [
      ['zrobić coś *dla beki*', 'сделать что-то по приколу', 'to do something for a laugh'],
      ['wysłać zdjęcie *dla beki*', 'отправить фото в шутку', 'to send a photo as a joke'],
    ],
    [
      'Dla beki — в шутку, нейтральнее dla żartu. А mieć bekę z kogoś значит «ржать над кем-то» и может обидеть.',
      'Dla beki means “for a laugh”. Dla żartu is more neutral. Mieć bekę z kogoś means “to have a laugh at someone’s expense” and can hurt.',
    ]
  ),
  spina: page(
    [
      'Kłótnia lub napięcie między ludźmi, czasem z błahego powodu.',
      'Размолвка или напряжёнка между людьми, иногда из-за пустяка.',
      'A row or tension between people, sometimes over a small thing.',
    ],
    [
      ['niepotrzebna *spina*', 'ненужная ссора', 'a pointless row'],
      ['mieć *spinę* z kolegą', 'быть в ссоре с приятелем', 'to have fallen out with a mate'],
      ['powód *spiny*', 'причина ссоры', 'the reason for the row'],
      ['po wczorajszej *spinie*', 'после вчерашней ссоры', 'after yesterday’s row'],
    ],
    [
      [
        '– Czemu Kuba wyszedł z grupy? – Miał *spinę* z Tomkiem o mecz.',
        '– Почему Куба вышел из группы? – Они с Томеком поссорились из-за матча.',
        '– Why did Kuba leave the group? – He had a row with Tomek about the match.',
      ],
      [
        'Zaczęło się od żartu, a skończyło *spiną* na pół wieczoru.',
        'Началось с шутки, а закончилось ссорой на полвечера.',
        'It started as a joke and ended in a row that lasted half the evening.',
      ],
      [
        '– Jest jeszcze między wami jakaś *spina*? – Nie, już wszystko wyjaśnione.',
        '– Между вами ещё есть какая-то напряжёнка? – Нет, мы уже всё выяснили.',
        '– Is there still any tension between you? – No, we’ve sorted it all out.',
      ],
    ],
    [
      ['*spina* o kasę', 'ссора из-за денег', 'a row over money'],
      [
        'zrobić *spinę* o nic',
        'устроить скандал на пустом месте',
        'to kick up a fuss over nothing',
      ],
    ],
    [
      'Это слово для неформального чата. В разговоре о серьёзном конфликте точнее сказать Pokłócili się — «Они поссорились».',
      'This belongs in casual chat. For a more straightforward account of a serious disagreement, say Pokłócili się, “They had an argument”.',
    ]
  ),
  kminić: page(
    [
      'Rozumieć, o co chodzi. Tak też mówisz, gdy próbujesz coś wymyślić lub rozwiązać.',
      'Понимать, в чём дело. Ещё так говорят, когда думают, как что-то сделать.',
      'To understand what’s going on. It can also mean trying to figure something out.',
    ],
    [
      ['nie *kminię* tego', 'я в это не врубаюсь', 'I don’t get it'],
      ['*kminisz*, o co chodzi?', 'понимаешь, в чём дело?', 'do you get what’s going on?'],
      ['nikt nie *kmini* zasad', 'никто не понимает правил', 'nobody gets the rules'],
      ['*kminimy*, jak wrócić', 'соображаем, как вернуться', 'we’re figuring out how to get back'],
    ],
    [
      [
        '– Czemu wszyscy wysyłają zdjęcia ogórków? – Też nie *kminię*.',
        '– Почему все шлют фотографии огурцов? – Тоже не врубаюсь.',
        '– Why’s everyone sending pictures of cucumbers? – I don’t get it either.',
      ],
      [
        'Dzięki za przykład, teraz już *kminię*, jak to działa.',
        'Спасибо за пример, теперь я понимаю, как это работает.',
        'Thanks for the example, now I get how it works.',
      ],
      [
        '– Nad czym tak *kminisz*? – Jak zmieścić dwa rowery w tym aucie.',
        '– Над чем так усиленно думаешь? – Как уместить два велосипеда в этой машине.',
        '– What are you puzzling over? – How to fit two bikes in this car.',
      ],
    ],
    [
      ['*kminić* coś razem', 'вместе над чем-то думать', 'to work something out together'],
      [
        '*kminić* nad prezentem',
        'ломать голову над подарком',
        'to rack your brains over a present',
      ],
    ],
    [
      'Nie kminię по-дружески значит «не врубаюсь». Если спросить Kminisz? с раздражением, это прозвучит снисходительно. Мягче спросить W miarę jasno to tłumaczę? — «Я понятно объясняю?»',
      'Nie kminię is a casual “I don’t get it”. An impatient Kminisz? can sound patronising. Try W miarę jasno to tłumaczę? to ask if you’re being clear.',
    ]
  ),
  'wracać na chatę': page(
    [
      'Wracać do siebie, do domu albo mieszkania. Tak mówi się wśród znajomych.',
      'Возвращаться к себе домой. Разговорное выражение для своей компании.',
      'To head back home. A casual expression used among friends.',
    ],
    [
      ['*wracam na chatę*', 'возвращаюсь домой', 'I’m heading home'],
      ['kiedy *wracasz na chatę*?', 'когда возвращаешься домой?', 'when are you heading home?'],
      ['*wracamy na chatę* pieszo', 'идём обратно домой пешком', 'we’re walking back home'],
      ['muszę *wracać na chatę*', 'мне пора домой', 'I need to head home'],
    ],
    [
      [
        '– Gdzie jesteś? – *Wracam na chatę*, w tramwaju chyba zasnę.',
        '– Ты где? – Еду домой, кажется, сейчас засну в трамвае.',
        '– Where are you? – Heading home. I reckon I’ll fall asleep on the tram.',
      ],
      [
        '*Wróciłam na chatę* i dopiero wtedy zobaczyłam twoją wiadomość.',
        'Я вернулась домой и только тогда увидела твоё сообщение.',
        'I only saw your message once I got back home.',
      ],
      [
        '– *Wracacie na chatę* czy jeszcze na pizzę? – Najpierw pizza!',
        '– Вы домой или ещё за пиццей? – Сначала пицца!',
        '– Heading home or stopping for pizza? – Pizza first!',
      ],
    ],
    [
      ['*wracać na chatę* po pracy', 'возвращаться домой после работы', 'to head home after work'],
      ['czas *wracać na chatę*', 'пора домой', 'time to head home'],
    ],
    [
      'В сленге chata может быть обычной квартирой. Направление — na chatę, место — na chacie. Универсальный вариант — wracać do domu.',
      'Chata can be an ordinary flat in slang. Na chatę indicates movement, na chacie means “at home”. Wracać do domu is more neutral.',
    ]
  ),
  'dać czadu': page(
    [
      'Zrobić coś z taką energią, że inni są pod wrażeniem. Tak chwali się choćby zespół po koncercie.',
      'Зажечь, проявить себя так ярко, что все впечатлены. Так хвалят, например, группу после концерта.',
      'To do something with such energy that people are impressed. You might say this about a band after a gig.',
    ],
    [
      ['*dać czadu* na scenie', 'зажечь на сцене', 'to rock the stage'],
      ['*dała czadu* w finale', 'она зажгла в финале', 'she smashed it in the final'],
      ['*daj czadu*!', 'покажи класс!', 'go and smash it!'],
      ['*dadzą czadu* na koncercie', 'они зажгут на концерте', 'they’ll rock the gig'],
    ],
    [
      [
        '– Jak wypadła nasza perkusistka? – *Dała czadu*! Publiczność wstała z miejsc.',
        '– Как выступила наша барабанщица? – Она зажгла! Публика встала со своих мест.',
        '– How did our drummer do? – She rocked it! The audience were on their feet.',
      ],
      [
        'Jutro wasz pierwszy występ. *Dajcie czadu*, będę w pierwszym rzędzie!',
        'Завтра ваше первое выступление. Зажгите там, я буду в первом ряду!',
        'It’s your first performance tomorrow. Go and smash it, I’ll be in the front row!',
      ],
      [
        '– Kto tak tańczył na weselu? – Nasza babcia, ale *dała czadu*!',
        '– Кто так танцевал на свадьбе? – Наша бабушка, вот она зажгла!',
        '– Who was dancing like that at the wedding? – Our gran. She really went for it!',
      ],
    ],
    [
      ['naprawdę *dać czadu*', 'зажечь по полной', 'to really go for it'],
      ['*dać czadu* na parkiecie', 'зажечь на танцполе', 'to tear up the dance floor'],
    ],
    [
      'Перед выступлением одному человеку пишут Daj czadu!, группе — Dajcie czadu! После выступления — Daliście czadu! Для группы девушек — Dałyście czadu!',
      'Before a show, write Daj czadu! to one person or Dajcie czadu! to a group. Afterwards, praise a group with Daliście czadu! For an all-female group, say Dałyście czadu!',
    ]
  ),
};
