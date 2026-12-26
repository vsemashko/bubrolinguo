import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  rel: page(
    [
      'Krótka odpowiedź pod memem albo czyjąś wiadomością. Znasz to uczucie z własnego życia.',
      'Так отвечают на мем или сообщение, когда узнают в нём свою ситуацию или свои чувства.',
      'A quick reply to a meme or message when you know exactly what it feels like.',
    ],
    [
      ['*rel*, też tak mam', 'жиза, у меня так же', 'same, I get that too'],
      ['totalny *rel*', 'прямо в точку про меня', 'painfully relatable'],
      ['*rel* z tym budzikiem', 'про будильник жизненно', 'I can relate to the alarm bit'],
      ['tak bardzo *rel*', 'как же знакомо', 'so very relatable'],
    ],
    [
      [
        '– Na zakupy idę z listą. Listę zostawiam w domu. – *Rel*.',
        '– За покупками хожу со списком. Список оставляю дома. – Жиза.',
        '– I go shopping with a list. I leave the list at home. – So relatable.',
      ],
      [
        '– Przed telefonem do lekarza ćwiczę rozmowę. – *Rel*, nawet sobie zapisuję pytania.',
        '– Перед звонком врачу репетирую разговор. – Тоже так делаю, даже вопросы записываю.',
        '– I rehearse before I ring the doctor. – Same, I even write my questions down.',
      ],
      [
        'Ten mem o poniedziałkach to dla mnie *rel*.',
        'Этот мем про понедельники прямо про меня.',
        'I can really relate to that meme about Mondays.',
      ],
    ],
    [
      [
        '*rel*, zwłaszcza końcówka',
        'жиза, особенно концовка',
        'so relatable, especially the ending',
      ],
      [
        '*rel*, u mnie identycznie',
        'жиза, у меня один в один',
        'same, it’s exactly like that for me',
      ],
    ],
    [
      'Молодёжная реакция от английского relatable. В переписке с коллегой спокойнее звучит Też tak mam — «У меня так же».',
      'Youth slang from the English word relatable. Też tak mam is a more neutral reply to a colleague.',
    ]
  ),
  'ale cringe': page(
    [
      'Coś jest tak niezręczne, że aż wstyd to oglądać albo tego słuchać.',
      'Так реагируют на что-то настолько неловкое, что даже смотреть или слушать стыдно.',
      'Something feels so embarrassing that it’s hard to watch or listen to.',
    ],
    [
      ['*ale cringe* z tym tańcem', 'что за кринж с этим танцем', 'that dance is so cringe'],
      ['*ale krindż*, wyłącz to', 'ну и кринж, выключи', 'that’s so cringe, turn it off'],
      ['co za *cringe*', 'что за кринж', 'how embarrassing'],
      ['totalny *krindż*', 'полный кринж', 'an absolute cringefest'],
    ],
    [
      [
        '– Tata rapuje w reklamie sklepu. – *Ale cringe*! Wie, że to widzimy?',
        '– Папа читает рэп в рекламе магазина. – Вот это кринж! Он знает, что мы это видим?',
        '– Dad’s rapping in the shop advert. – That’s so cringe! Does he know we can see it?',
      ],
      [
        '*Ale krindż*, znalazłam swój pierwszy blog o miłości.',
        'Как неловко, нашла свой первый блог о любви.',
        'So embarrassing, I’ve found my first blog about love.',
      ],
      [
        '– Przeczytać ci mój stary opis na profilu? – Nie, pamiętam. *Ale cringe*!',
        '– Прочитать тебе моё старое описание профиля? – Не надо, помню. Тот ещё кринж!',
        '– Shall I read you my old profile bio? – No, I remember it. So cringe!',
      ],
    ],
    [
      [
        '*ale cringe*, aż mnie skręca',
        'так неловко, что меня аж передёргивает',
        'it’s making me cringe so much',
      ],
      [
        '*ale krindż*, nie pokazuj nikomu',
        'вот это кринж, никому не показывай',
        'that’s so embarrassing, don’t show anyone',
      ],
    ],
    [
      'В молодёжных чатах пишут и cringe, и krindż. Про своё видео так можно пошутить. Автору чужого ролика такой комментарий может быть обиден.',
      'Young people use both cringe and krindż. It can be a joke about your own clip, but it may hurt if you post it under someone else’s.',
    ]
  ),
  'to jest złoto': page(
    [
      'Tak chwalisz coś wyjątkowo zabawnego albo pomysłowego, na przykład czyjś komentarz.',
      'Так с восторгом хвалят особенно смешную или остроумную находку, например чей-то комментарий.',
      'You’re praising something particularly funny or clever, such as a comment under a post.',
    ],
    [
      ['ten podpis *to jest złoto*', 'эта подпись — просто шедевр', 'that caption is pure gold'],
      ['*to jest złoto*, zapisuję', 'это шедевр, сохраняю', 'this is gold, I’m saving it'],
      [
        'ten komentarz to *czyste złoto*',
        'комментарий просто бесценный',
        'that comment is pure gold',
      ],
      [
        '*to jest złoto*, zwłaszcza finał',
        'это шедевр, особенно финал',
        'this is gold, especially the ending',
      ],
    ],
    [
      [
        '– Pies zasnął w połowie własnej sztuczki. – *To jest złoto*! Masz nagranie?',
        '– Пёс уснул посреди собственного трюка. – Вот это шедевр! Есть запись?',
        '– The dog fell asleep halfway through his own trick. – That’s gold! Did you film it?',
      ],
      [
        'Ta mina babci na ostatnim zdjęciu *to jest złoto*.',
        'Лицо бабушки на последнем фото просто бесценно.',
        'Gran’s expression in the last photo is absolute gold.',
      ],
      [
        '– Czytaj odpowiedzi pod postem. – Już widzę, *to jest złoto*!',
        '– Почитай ответы под постом. – Уже вижу, это просто шедевр!',
        '– Read the replies to the post. – I see them now, this is gold!',
      ],
    ],
    [
      [
        '*to jest złoto*, dzięki za link',
        'это шедевр, спасибо за ссылку',
        'this is gold, thanks for the link',
      ],
      [
        '*to jest złoto*, muszę to komuś wysłać',
        'вот это шедевр, надо кому-нибудь переслать',
        'this is gold, I’ve got to send it to someone',
      ],
    ],
    [
      'В комментариях złoto часто служит восторженной оценкой. В сообщении о кольце To jest złoto может буквально значить «Это золото».',
      'Złoto can be high praise in comments. In a message about a ring, To jest złoto may literally mean “It’s gold”.',
    ]
  ),
  'w punkt': page(
    [
      'Czyjeś słowa bardzo celnie opisują sytuację. Tak możesz pochwalić też trafny rysunek albo żart.',
      'Так отмечают, что чьи-то слова, рисунок или шутка очень точно передают суть.',
      'A response to words, a drawing or a joke that capture a situation perfectly.',
    ],
    [
      ['komentarz *w punkt*', 'комментарий в точку', 'a spot-on comment'],
      ['krótko i *w punkt*', 'коротко и по существу', 'short and spot on'],
      ['idealnie *w punkt*', 'точно в яблочко', 'absolutely spot on'],
      ['uwaga *w punkt*', 'меткое замечание', 'a very apt observation'],
    ],
    [
      [
        '– To nie brak czasu, tylko brak planu. – *W punkt*. Od czego zaczynamy?',
        '– Дело не в нехватке времени, а в отсутствии плана. – В точку. С чего начнём?',
        '– We’ve got time, we just need a plan. – Spot on. Where shall we start?',
      ],
      [
        'Ten mem o szukaniu mieszkania w Warszawie jest *w punkt*.',
        'Этот мем про поиск квартиры в Варшаве — прямо в точку.',
        'That meme about flat hunting in Warsaw is spot on.',
      ],
      [
        '– Co sądzisz o tytule? – Dwa słowa i oba *w punkt*.',
        '– Как тебе заголовок? – Два слова, и оба в точку.',
        '– What do you think of the title? – Two words and they’re both spot on.',
      ],
    ],
    [
      ['trafić *w punkt*', 'попасть в точку', 'to hit the nail on the head'],
      ['diagnoza *w punkt*', 'точно подмечено', 'a spot-on assessment'],
    ],
    [
      'Можно отправить просто W punkt. Так хвалят точность формулировки. Если хочется сказать, что у вас то же самое, подойдёт Mam tak samo.',
      'W punkt works as a reply on its own. It praises accuracy. If you mean you’ve had the same experience, try Mam tak samo.',
    ]
  ),
  'bez spiny': page(
    [
      'Chcesz, żeby wszyscy podeszli do czegoś na luzie, bez stresu albo kłótni.',
      'Так предлагают отнестись к делу спокойно, без лишних нервов и ссор.',
      'You want everyone to keep things relaxed and avoid stress or arguments.',
    ],
    [
      ['gramy *bez spiny*', 'играем без напряга', 'we’re playing for fun'],
      ['*bez spiny*, mamy czas', 'спокойно, у нас есть время', 'no stress, we’ve got time'],
      ['spotkanie *bez spiny*', 'встреча в непринуждённой обстановке', 'a relaxed get-together'],
      ['ej, *bez spiny*', 'эй, давайте спокойнее', 'hey, take it easy'],
    ],
    [
      [
        '– Będę dziesięć minut później. – *Bez spiny*, dopiero zamawiamy.',
        '– Я на десять минут задержусь. – Без проблем, мы только делаем заказ.',
        '– I’ll be ten minutes late. – No worries, we’re just ordering.',
      ],
      [
        'Szukamy ludzi do gry w siatkę w soboty. Poziom dowolny, *bez spiny*.',
        'Ищем компанию для волейбола по субботам. Уровень любой, играем без напряга.',
        'Looking for people to play volleyball on Saturdays. Any level, nice and relaxed.',
      ],
      [
        '– Zaraz się pokłócimy o jedną emotkę. – Dobra, *bez spiny*.',
        '– Мы сейчас из-за одного смайлика поссоримся. – Ладно, давай без нервов.',
        '– We’re about to have a row over an emoji. – OK, let’s take it easy.',
      ],
    ],
    [
      ['trening *bez spiny*', 'тренировка без лишнего напряжения', 'a laid-back training session'],
      ['*bez spiny* o wynik', 'не переживая за результат', 'with no pressure over the score'],
    ],
    [
      'Между друзьями звучит непринуждённо. В споре фраза может показаться снисходительной. В ответ на извинение за опоздание мягче написать Nic się nie stało.',
      'Casual among friends. In an argument it can sound patronising. If someone apologises for being late, Nic się nie stało is gentler.',
    ]
  ),
  'co ja czytam': page(
    [
      'To, co ktoś napisał, wydaje ci się tak dziwne, że trudno uwierzyć własnym oczom.',
      'Так реагируют на текст, который кажется настолько странным, что глазам не веришь.',
      'You’re reading something so odd you can hardly believe your eyes.',
    ],
    [
      [
        '*co ja czytam* w tych komentarzach?',
        'что я читаю в этих комментариях?!',
        'what am I reading in these comments?',
      ],
      [
        'ludzie, *co ja czytam*?',
        'люди, что я вообще читаю?!',
        'what on earth am I reading, everyone?',
      ],
      ['*co ja właśnie przeczytałem*?', 'что я сейчас прочитал?!', 'what did I just read?'],
      ['*co ja właśnie przeczytałam*?', 'что я сейчас прочитала?!', 'what did I just read?'],
    ],
    [
      [
        '– Widzisz cenę za jedną noc? – *Co ja czytam*?! To prawie moja pensja.',
        '– Видишь цену за одну ночь? – Что я сейчас читаю?! Это почти моя зарплата.',
        '– See the price for one night? – What am I reading?! That’s nearly a month’s pay.',
      ],
      [
        '*Co ja czytam*? W ogłoszeniu jest pokój bez drzwi i bez okna.',
        'Что я сейчас читаю? В объявлении комната без двери и без окна.',
        'What am I even reading? The advert says the room has no door or window.',
      ],
      [
        '– Żeby odwołać wizytę, trzeba przyjść osobiście. – *Co ja czytam*?!',
        '– Чтобы отменить запись, нужно прийти лично. – Что я сейчас читаю?!',
        '– To cancel your appointment you have to come in person. – What am I even reading?!',
      ],
    ],
    [
      ['zaraz, *co ja czytam*?', 'так, стоп, что я читаю?!', 'hang on, what am I reading?'],
      [
        '*co ja czytam* o naszym osiedlu?',
        'что я читаю про наш район?!',
        'what’s this I’m reading about our neighbourhood?',
      ],
    ],
    [
      'Обычно это риторический вопрос. Под чужим постом он звучит как критика. Если правда нужно уточнение, лучше спросить Co masz na myśli?',
      'Usually rhetorical. Under a post it can come across as criticism. If you genuinely need clarification, ask Co masz na myśli?',
    ]
  ),
  'robi robotę': page(
    [
      'Jeden szczegół wyraźnie poprawia efekt albo sprawia, że całość działa tak dobrze.',
      'Одна деталь заметно улучшает результат или делает всю работу особенно удачной.',
      'One detail really improves the result or makes the whole thing work so well.',
    ],
    [
      ['tu kolor *robi robotę*', 'тут всё решает цвет', 'the colour makes all the difference here'],
      ['ten sos *robi robotę*', 'весь секрет в этом соусе', 'this sauce makes the dish'],
      [
        'dobry mikrofon *robi robotę*',
        'с хорошим микрофоном совсем другое дело',
        'a good mic makes all the difference',
      ],
      [
        'te lampy *robią robotę*',
        'эти лампы дают классный эффект',
        'those lights really do the trick',
      ],
    ],
    [
      [
        '– Co dodajesz do zupy? – Odrobinę imbiru. To on *robi robotę*.',
        '– Что добавляешь в суп? – Немного имбиря. В нём весь секрет.',
        '– What do you put in the soup? – A bit of ginger. It makes all the difference.',
      ],
      [
        'W tym filmiku muzyka *robi robotę*. Obejrzyj go jeszcze raz z dźwiękiem.',
        'В этом ролике всё решает музыка. Посмотри ещё раз со звуком.',
        'The music makes this clip. Watch it again with the sound on.',
      ],
      [
        '– Warto było kupić te zasłony? – Tak, latem naprawdę *robią robotę*.',
        '– Стоило покупать эти шторы? – Да, летом они здорово выручают.',
        '– Were those curtains worth buying? – Yes, they really do the trick in summer.',
      ],
    ],
    [
      [
        'detal, który *robi robotę*',
        'деталь, которая всё меняет',
        'a detail that makes all the difference',
      ],
      ['właśnie to *robi robotę*', 'в этом-то и весь секрет', 'that’s exactly what makes it work'],
    ],
    [
      'В таком отзыве хвалят результат. Фраза On robi swoją robotę о человеке обычно значит «Он делает свою работу».',
      'Here you’re praising the effect. On robi swoją robotę about a person usually means “He’s doing his job”.',
    ]
  ),
  'samo życie': page(
    [
      'Znasz taką sytuację z codzienności. Często jest trochę śmieszna i trochę przykra.',
      'Так комментируют знакомую житейскую ситуацию, над которой хочется и посмеяться, и вздохнуть.',
      'A familiar everyday situation makes you laugh and sigh at the same time.',
    ],
    [
      ['no cóż, *samo życie*', 'что ж, такова жизнь', 'well, that’s life'],
      [
        'ten obrazek to *samo życie*',
        'до чего жизненная картинка',
        'that picture is so true to life',
      ],
      ['niestety, *samo życie*', 'увы, так бывает', 'that’s life, unfortunately'],
      ['ot, *samo życie*', 'вот такая жизнь', 'that’s life for you'],
    ],
    [
      [
        '– Umyłam okna i od razu zaczęło padać. – *Samo życie*.',
        '– Помыла окна, и тут же пошёл дождь. – Жизненно.',
        '– I cleaned the windows and it started raining straight away. – That’s life for you.',
      ],
      [
        'Kupujesz kotu miękkie legowisko, a on śpi w pudełku. *Samo życie*.',
        'Покупаешь коту мягкую лежанку, а он спит в коробке. Жизненно.',
        'You buy the cat a soft bed and he sleeps in the box. Typical.',
      ],
      [
        '– Zawsze wybieram najwolniejszą kolejkę. – *Samo życie*, a obok otwierają nową kasę.',
        '– Всегда выбираю самую медленную очередь. – Знакомо, а рядом ещё и новую кассу открывают.',
        '– I always pick the slowest queue. – That’s life, and then they open another till next door.',
      ],
    ],
    [
      ['śmieszne, ale *samo życie*', 'смешно, но как жизненно', 'funny but so true to life'],
      ['*samo życie* w jednym memie', 'вся жизнь в одном меме', 'real life in one meme'],
    ],
    [
      'Под мемом это «как жизненно!». Если человек рассказывает о серьёзной проблеме, Samo życie может прозвучать равнодушно.',
      'Under a meme it means “So true!” If someone is sharing a serious problem, Samo życie can sound dismissive.',
    ]
  ),
  'nie ogarniam': page(
    [
      'Nie możesz czegoś zrozumieć albo połapać się w nadmiarze informacji.',
      'Так говорят, когда никак не разобраться в чём-то или в сообщениях уже легко запутаться.',
      'You can’t work something out, perhaps because there’s too much information to take in.',
    ],
    [
      [
        '*nie ogarniam* tej mapy',
        'не могу разобраться в этой карте',
        'I can’t make sense of this map',
      ],
      ['już *nie ogarniam*', 'я уже совсем запутался', 'I’ve lost track'],
      [
        '*nie ogarniam*, kto z kim gra',
        'не пойму, кто с кем играет',
        'I can’t work out who’s playing whom',
      ],
      [
        'nic *nie ogarniam* z tych notatek',
        'ничего не понимаю в этих записях',
        'I can’t make head or tail of these notes',
      ],
    ],
    [
      [
        '– Przeczytaj instrukcję. – Czytam trzeci raz i dalej *nie ogarniam*.',
        '– Прочитай инструкцию. – Читаю в третий раз и всё равно не врубаюсь.',
        '– Read the instructions. – It’s my third time through and I still don’t get it.',
      ],
      [
        '*Nie ogarniam*, czemu ta sama trasa kosztuje dziś dwa razy więcej.',
        'Не могу понять, почему тот же маршрут сегодня стоит вдвое дороже.',
        'I can’t get my head round why the same journey costs twice as much today.',
      ],
      [
        '– Wiesz, kto jeszcze nie zapłacił? – Przy tylu przelewach już *nie ogarniam*.',
        '– Знаешь, кто ещё не заплатил? – Столько переводов, что я уже сбился со счёта.',
        '– Do you know who still hasn’t paid? – I’ve lost track with all these transfers.',
      ],
    ],
    [
      ['kompletnie *nie ogarniam*', 'вообще не врубаюсь', 'I’m completely lost'],
      [
        '*nie ogarniam* tego wątku',
        'я запутался в этой ветке обсуждения',
        'I’ve lost track of this thread',
      ],
    ],
    [
      'В чате друзей это обычное «не врубаюсь». Если речь о нагрузке, Nie ogarniam już pracy i studiów значит «Уже не справляюсь с работой и учёбой».',
      'Casual with friends. It can also be about workload. Nie ogarniam już pracy i studiów means “I can’t juggle work and study any more”.',
    ]
  ),
  'czapki z głów': page(
    [
      'Podziwiasz czyjeś umiejętności, wysiłek albo wyjątkowy wynik.',
      'Так выражают восхищение чьим-то мастерством, трудом или выдающимся результатом.',
      'You admire someone’s skill, effort or remarkable achievement.',
    ],
    [
      ['*czapki z głów* przed tobą', 'снимаю перед тобой шляпу', 'hats off to you'],
      ['*czapki z głów* za pomysł', 'снимаю шляпу за идею', 'hats off for that idea'],
      ['*czapki z głów* przed ekipą', 'снимаю шляпу перед всей командой', 'hats off to the team'],
      ['no, *czapki z głów*!', 'ну, снимаю шляпу!', 'well, hats off!'],
    ],
    [
      [
        '– Własnoręcznie uszyłam tę sukienkę. – *Czapki z głów*! Wygląda jak z salonu.',
        '– Я сама сшила это платье. – Снимаю шляпу! Выглядит как из салона.',
        '– I made this dress myself. – Hats off to you! It looks like it’s from a boutique.',
      ],
      [
        '*Czapki z głów* przed wolontariuszami, w godzinę znaleźli dom dla wszystkich szczeniąt.',
        'Снимаю шляпу перед волонтёрами, за час они нашли дом для всех щенков.',
        'Hats off to the volunteers, they found homes for all the puppies in an hour.',
      ],
      [
        '– To już twój dziesiąty maraton? – Tak. – *Czapki z głów*, ja dopiero zaczynam biegać.',
        '– Это уже твой десятый марафон? – Да. – Снимаю шляпу, я только начинаю бегать.',
        '– Is that your tenth marathon? – Yes. – Hats off to you, I’ve only just started running.',
      ],
    ],
    [
      [
        'za taki wynik *czapki z głów*',
        'за такой результат снимаю шляпу',
        'hats off for a result like that',
      ],
      ['*czapki z głów* przed wami', 'снимаю перед вами шляпу', 'hats off to you all'],
    ],
    [
      'Подходит и для публичной похвалы. После przed нужен творительный падеж, например przed trenerką. В польском и шапки, и головы во множественном числе.',
      'This works as public praise too. Use the instrumental after przed, as in przed trenerką. Both hats and heads are plural in Polish.',
    ]
  ),
  'cała ja': page(
    [
      'Widzisz na zdjęciu albo w opisie własne zachowanie. Śmiejesz się, że ktoś pokazał dokładnie twoje zwyczaje.',
      'В картинке или описании узнаёшь собственные привычки и с улыбкой говоришь, что это прямо про тебя.',
      'You recognise your own habits in a picture or description and joke that it could be you.',
    ],
    [
      ['*cała ja* w poniedziałek', 'вылитая я в понедельник', 'that’s me on a Monday'],
      ['to *cały ja*', 'это же вылитый я', 'that’s me all over'],
      ['*cała ja* przed kawą', 'вот такая я до первой чашки кофе', 'that’s me before coffee'],
      ['*cały ja* po pracy', 'это я после работы', 'that’s me after work'],
    ],
    [
      [
        '– Znasz kogoś, kto kupuje notesy i nic w nich nie pisze? – *Cała ja*!',
        '– Знаешь кого-нибудь, кто покупает блокноты и ничего в них не пишет? – Это же я!',
        '– Know anyone who buys notebooks and never writes in them? – That’s me all over!',
      ],
      [
        'W memie chłopak pakuje walizkę w drodze na lotnisko. *Cały ja*.',
        'На меме парень собирает чемодан по дороге в аэропорт. Вылитый я.',
        'The lad in the meme is packing on his way to the airport. That’s me all over.',
      ],
      [
        '– Jeszcze jeden odcinek i idę spać. – *Cała ja*. A potem robi się jasno.',
        '– Ещё одна серия, и я спать. – Вылитая я. А потом уже светает.',
        '– One more episode and I’m off to bed. – That’s me all over. Then it’s light outside.',
      ],
    ],
    [
      ['no przecież to *cała ja*', 'ну это же я один в один', 'that’s literally me'],
      ['wypisz wymaluj *cały ja*', 'вылитый я, один в один', 'that’s me to a T'],
    ],
    [
      'Форма зависит от автора сообщения. О себе женщина пишет Cała ja, мужчина — Cały ja. Нейтральная по роду реакция на мем — To o mnie!',
      'The form depends on who’s writing. A woman says Cała ja, a man Cały ja. To o mnie! works for anyone reacting to a meme.',
    ]
  ),
  'bez kitu': page(
    [
      'Podkreślasz, że mówisz prawdę, choć komuś trudno w to uwierzyć.',
      'Так подчёркивают, что говорят правду, хотя в неё трудно поверить.',
      'You insist you’re telling the truth even if it sounds hard to believe.',
    ],
    [
      ['mówię ci, *bez kitu*', 'говорю тебе, без шуток', 'I’m telling you, no kidding'],
      ['*bez kitu*, tak było', 'честное слово, так и было', 'honestly, that’s what happened'],
      ['teraz już *bez kitu*', 'а теперь серьёзно', 'joking aside now'],
      ['*bez kitu*?', 'серьёзно, без шуток?', 'no kidding?'],
    ],
    [
      [
        '– Ten rower kosztował pięćdziesiąt złotych? – *Bez kitu*. Trzeba było tylko wymienić siodełko.',
        '– Этот велосипед стоил пятьдесят злотых? – Честное слово. Надо было только заменить седло.',
        '– That bike cost fifty złoty? – No kidding. All it needed was a new saddle.',
      ],
      [
        'Zamówiłam małą pizzę. *Bez kitu*, ledwo mieści się na stole.',
        'Заказала маленькую пиццу. Без шуток, она еле помещается на столе.',
        'I ordered a small pizza. Honestly, it barely fits on the table.',
      ],
      [
        '– Widziałam dziś łosia pod blokiem. – *Bez kitu*? Pokaż zdjęcie!',
        '– Я сегодня видела лося у дома. – Да ладно, серьёзно? Покажи фото!',
        '– I saw a moose outside our block today. – Seriously? Show me the photo!',
      ],
    ],
    [
      ['*bez kitu*, uwierz mi', 'честное слово, поверь мне', 'honestly, believe me'],
      ['naprawdę, *bez kitu*', 'правда, без шуток', 'really, no kidding'],
    ],
    [
      'Разговорное заверение. С вопросительным знаком Bez kitu? значит «Правда?». В переписке с незнакомым человеком спокойнее прозвучит Naprawdę?',
      'Informal reassurance. With a question mark, Bez kitu? asks “Really?” Naprawdę? is a more neutral choice with someone you don’t know.',
    ]
  ),
  'to mi zrobiło dzień': page(
    [
      'Jedna miła lub zabawna rzecz sprawiła, że cały dzień wydaje ci się lepszy.',
      'Приятная мелочь или смешная находка подняла настроение на весь день.',
      'One small, lovely or funny thing brightened up your whole day.',
    ],
    [
      [
        '*to mi zrobiło dzień*, dzięki',
        'это подняло мне настроение на весь день, спасибо',
        'that made my day, thanks',
      ],
      ['*to zrobiło mi dzień*', 'это сделало мой день', 'that made my day'],
      [
        'ten filmik *zrobił mi dzień*',
        'этот ролик поднял мне настроение на весь день',
        'that clip made my day',
      ],
      [
        'tym zdjęciem *zrobiłaś mi dzień*',
        'от этого твоего фото у меня весь день отличное настроение',
        'you made my day with that photo',
      ],
    ],
    [
      [
        '– Twój dawny uczeń pytał o ciebie. – Serio? *To mi zrobiło dzień*!',
        '– Твой бывший ученик спрашивал о тебе. – Правда? Теперь у меня на весь день хорошее настроение!',
        '– Your former pupil asked about you. – Really? That’s made my day!',
      ],
      [
        'Ktoś zostawił mi na biurku ciepłą drożdżówkę. *To mi zrobiło dzień*.',
        'Кто-то оставил мне на столе тёплую булочку. Я теперь весь день улыбаюсь.',
        'Someone left a warm sweet bun on my desk. That made my day.',
      ],
      [
        '– Wysłać ci jeszcze jedno zdjęcie szczeniaka? – Tak! Pierwsze już *zrobiło mi dzień*.',
        '– Прислать тебе ещё одно фото щенка? – Да! Первое уже подняло мне настроение на весь день.',
        '– Shall I send you another picture of the puppy? – Yes! The first one already made my day.',
      ],
    ],
    [
      [
        'twój komentarz *zrobił mi dzień*',
        'твой комментарий меня так порадовал',
        'your comment made my day',
      ],
      [
        'tą wiadomością *zrobiłeś mi dzień*',
        'твоё сообщение подняло мне настроение на весь день',
        'you made my day with that message',
      ],
    ],
    [
      'В чатах встречается эта калька с английского make my day. Более привычный польский вариант — To mi poprawiło humor.',
      'An informal borrowing from English, common in online chat. To mi poprawiło humor is a more traditional Polish way to say it.',
    ]
  ),
  'co za akcja': page(
    [
      'Wydarzyło się coś zaskakującego, było zamieszanie i jest co opowiadać.',
      'Так реагируют на неожиданное происшествие или суматоху, о которой потом есть что рассказать.',
      'Something unexpected caused a stir and now there’s a story to tell.',
    ],
    [
      ['*ale akcja* na dworcu', 'ну и заварушка на вокзале', 'quite a scene at the station'],
      ['*co za akcja* z tym biletem', 'вот это история с билетом', 'what a saga with that ticket'],
      ['*co za akcja* na weselu', 'ну и дела на свадьбе', 'what a scene at the wedding'],
      ['wow, *co za akcja*!', 'ух ты, вот это да!', 'wow, what a scene!'],
    ],
    [
      [
        '– Kurier wszedł do windy z naszym kotem. – *Co za akcja*! I co dalej?',
        '– Курьер зашёл в лифт с нашим котом. – Ничего себе история! И что дальше?',
        '– The courier got in the lift with our cat. – What a scene! What happened next?',
      ],
      [
        '*Co za akcja*, wszyscy goście trafili na inne wesele w tym samym hotelu.',
        'Вот это переполох, все гости попали на другую свадьбу в той же гостинице.',
        'What a mix-up, all the guests ended up at the wrong wedding in the same hotel.',
      ],
      [
        '– Widzisz ten filmik z koncertu? – *Co za akcja*! To naprawdę Paweł wskoczył na scenę?',
        '– Видишь этот ролик с концерта? – Ну и дела! Это правда Павел выскочил на сцену?',
        '– Have you seen that clip from the gig? – What a scene! Was it really Paweł who jumped on stage?',
      ],
    ],
    [
      ['*co za akcja*, opowiadaj', 'ну и дела, рассказывай', 'what a story, go on'],
      [
        '*co za akcja* z samego rana',
        'вот это приключение с утра пораньше',
        'what a start to the morning',
      ],
    ],
    [
      'У друзей akcja может быть историей с неожиданным поворотом. В сообщении о матче Co za akcja! нередко хвалит красивую комбинацию игроков.',
      'Friends can use akcja for an unexpected incident. In a message about a match, Co za akcja! can praise a brilliant move by the players.',
    ]
  ),
  'ale klimat': page(
    [
      'Podoba ci się nastrój miejsca, zdjęcia albo nagrania i chcesz to od razu skomentować.',
      'Так с восторгом отзываются об атмосфере места, фотографии или видео.',
      'You love the atmosphere of a place, photo or video and want to say so straight away.',
    ],
    [
      ['*ale klimat* w tej kawiarni', 'какая атмосфера в этом кафе', 'what a vibe in that café'],
      ['*ale tu klimat*!', 'как же здесь атмосферно!', 'what a vibe in here!'],
      [
        '*ale klimat* na tym zdjęciu',
        'какая атмосфера на этом фото',
        'what an atmosphere in this photo',
      ],
      ['o, *ale klimat*!', 'ого, как атмосферно!', 'wow, what a vibe!'],
    ],
    [
      [
        '– To wasz balkon po remoncie? *Ale klimat*! – Wpadnij wieczorem na herbatę.',
        '– Это ваш балкон после ремонта? Как уютно! – Заходи вечером на чай.',
        '– Is that your balcony after the makeover? What a vibe! – Come round for tea tonight.',
      ],
      [
        'Mgła nad Wisłą i puste bulwary. *Ale klimat*, aż chce się tam iść.',
        'Туман над Вислой, пустая набережная. Какая атмосфера, прямо хочется туда пойти.',
        'Mist over the Vistula and deserted riverside paths. So atmospheric, it makes me want to go there.',
      ],
      [
        '– Puść to nagranie w słuchawkach. – *Ale klimat*! Słychać nawet deszcz.',
        '– Включи эту запись в наушниках. – Вот это атмосфера! Слышно даже дождь.',
        '– Play that recording through headphones. – What a vibe! You can even hear the rain.',
      ],
    ],
    [
      ['*ale klimat* po zmroku', 'как атмосферно после заката', 'what a vibe after dark'],
      [
        '*ale klimat*! Jak z filmu.',
        'вот это атмосфера! Прямо как в кино.',
        'what a vibe! It’s like a film.',
      ],
    ],
    [
      'Под фото кафе или концерта обычно хвалят атмосферу. Если речь идёт о погоде целой страны, klimat значит «климат».',
      'Under a café or concert photo this is usually praise for the atmosphere. When discussing a country’s weather, klimat can mean “climate”.',
    ]
  ),
  'no ja nie mogę': page(
    [
      'Coś znów cię zaskakuje albo denerwuje. Tak wyrażasz zdziwienie lub zniecierpliwienie.',
      'Так восклицают от удивления или досады, особенно если что-то снова пошло не так.',
      'An exclamation of surprise or frustration, especially when the same thing goes wrong again.',
    ],
    [
      ['*no ja nie mogę*, znowu?', 'да что ж такое, опять?', 'oh, for goodness’ sake, again?'],
      [
        '*no ja nie mogę* z tym internetem',
        'ну и намучишься с этим интернетом',
        'this internet is driving me mad',
      ],
      ['*no ja nie mogę*, serio?', 'да ладно, серьёзно?', 'oh, come on, seriously?'],
      [
        '*ja nie mogę*, ile tego jest!',
        'ну и ну, сколько всего!',
        'good grief, look how much there is!',
      ],
    ],
    [
      [
        '– Pociąg ma kolejną godzinę opóźnienia. – *No ja nie mogę*, przecież już czekamy dwie!',
        '– Поезд задерживается ещё на час. – Да что ж такое, мы же уже два часа ждём!',
        '– The train’s delayed by another hour. – Oh, for goodness’ sake, we’ve already waited two!',
      ],
      [
        '*No ja nie mogę*, ten maluch już sam robi naleśniki!',
        'Ну надо же, этот малыш уже сам печёт блинчики!',
        'Well, I never, that little one’s already making pancakes on his own!',
      ],
      [
        '– Zniknął nam cały koszyk. – *No ja nie mogę*! Dopiero co wszystko dodałam.',
        '– У нас вся корзина пропала. – Да что ж такое! Я только что всё добавила.',
        '– Our whole basket’s disappeared. – Oh, for goodness’ sake! I’ve only just added everything.',
      ],
    ],
    [
      ['*no ja nie mogę*, co znowu?', 'ну что ж такое, что опять?', 'oh, what now?'],
      [
        '*no ja nie mogę* z tą aplikacją',
        'сил моих нет с этим приложением',
        'I’ve had it with this app',
      ],
    ],
    [
      'Отдельное Ja nie mogę! может быть восклицанием. Перед глаголом обычно смысл прямой. Nie mogę pisać — «Не могу писать».',
      'On its own, Ja nie mogę! can be an exclamation. Before another verb it usually has a literal meaning, as in Nie mogę pisać, “I can’t type”.',
    ]
  ),
  'padłam ze śmiechu': page(
    [
      'Coś tak cię rozbawiło, że przez chwilę nie dało się przestać śmiać.',
      'Так с преувеличением говорят о том, что очень сильно рассмешило.',
      'An exaggerated way of saying that something made you laugh really hard.',
    ],
    [
      [
        '*padłam ze śmiechu* przy końcówce',
        'я чуть не умерла со смеху в конце',
        'I nearly died laughing at the ending',
      ],
      [
        '*padłem ze śmiechu* na widok psa',
        'я чуть не умер со смеху при виде собаки',
        'I nearly died laughing when I saw the dog',
      ],
      [
        'wszyscy *padliśmy ze śmiechu*',
        'мы все чуть не умерли со смеху',
        'we all fell about laughing',
      ],
      [
        'dosłownie *padłam ze śmiechu*',
        'я просто упала со смеху',
        'I absolutely fell about laughing',
      ],
    ],
    [
      [
        '– Doszła moja głosówka? – Tak, *padłam ze śmiechu*, gdy w tle odezwała się papuga.',
        '– Дошло моё голосовое? – Да, я чуть не умерла со смеху, когда на фоне заговорил попугай.',
        '– Did you get my voice note? – Yes, I nearly died laughing when the parrot spoke in the background.',
      ],
      [
        'Na zdjęciu tata ma takie same okulary jak pies. *Padłem ze śmiechu*.',
        'На фото у папы такие же очки, как у пса. Я чуть не умер со смеху.',
        'In the photo Dad’s wearing the same glasses as the dog. I nearly died laughing.',
      ],
      [
        '– Jak wam się podobał występ? – Przy pierwszym żarcie obie *padłyśmy ze śmiechu*.',
        '– Как вам выступление? – Мы обе чуть не умерли со смеху уже на первой шутке.',
        '– How did you like the show? – We both fell about laughing at the first joke.',
      ],
    ],
    [
      [
        '*padłam ze śmiechu*, kiedy to przeczytałam',
        'я чуть не умерла со смеху, когда это прочитала',
        'I nearly died laughing when I read it',
      ],
      [
        '*padłem ze śmiechu*, aż mnie brzuch boli',
        'я так хохотал, что живот до сих пор болит',
        'I laughed so hard my stomach still hurts',
      ],
    ],
    [
      'Автор сообщения выбирает padłam или padłem по своему роду. Если смешно прямо сейчас, можно написать Pękam ze śmiechu! — «Лопаюсь со смеху!»',
      'A woman writes padłam and a man padłem. While you’re still laughing you can write Pękam ze śmiechu! — “I’m in stitches!”',
    ]
  ),
  'to szanuję': page(
    [
      'Podoba ci się czyjś wybór albo sposób postępowania i chcesz to z uznaniem podkreślić.',
      'Так одобряют чей-то поступок, принцип или выбор и подчёркивают, что уважают его.',
      'You single out a decision or a way of behaving that you genuinely admire.',
    ],
    [
      ['i *to szanuję*!', 'вот за это и уважаю!', 'now that I respect!'],
      ['*to akurat szanuję*', 'вот это я уважаю', 'I do respect that part'],
      ['no i *to szanuję*', 'ну вот за это уважаю', 'now that gets my respect'],
      ['*szanuję to*, serio', 'я это уважаю, правда', 'I respect that, honestly'],
    ],
    [
      [
        '– Wyłączyłam służbowy telefon na cały urlop. – *To szanuję*!',
        '– Я на весь отпуск выключила рабочий телефон. – Вот за это уважаю!',
        '– I switched my work phone off for the whole holiday. – Now that I respect!',
      ],
      [
        'Nie podoba mi się jego pomysł, ale zapytał wszystkich o zdanie. I *to szanuję*.',
        'Мне не нравится его идея, но он спросил мнение каждого. Вот за это уважаю.',
        'I don’t like his idea, but he asked everyone what they thought. That I respect.',
      ],
      [
        '– Zamówiłam deser przed obiadem. – No i *to szanuję*, ja też tak zrobię.',
        '– Я заказала десерт перед обедом. – Вот это я уважаю, тоже так сделаю.',
        '– I ordered pudding before lunch. – Now that’s a choice I respect. I’ll do the same.',
      ],
    ],
    [
      ['właśnie *to szanuję*', 'именно это я и уважаю', 'that’s exactly what I respect'],
      ['*to szanuję* najbardziej', 'это я уважаю больше всего', 'that’s what I respect most'],
    ],
    [
      'Между друзьями так одобряют и серьёзный поступок, и шутливый выбор. Чтобы подчеркнуть уважение к самому человеку, скажите Szanuję cię.',
      'Friends use this for serious choices and playful ones alike. To say you respect the person, write Szanuję cię.',
    ]
  ),
  'jak żyć': page(
    [
      'Drobny kłopot przedstawiasz żartem jak wielki życiowy dramat.',
      'Так в шутку превращают мелкую неприятность в настоящую жизненную драму.',
      'You jokingly treat a minor inconvenience as a life-changing disaster.',
    ],
    [
      ['*jak żyć* bez kawy?', 'как жить без кофе?', 'how can anyone survive without coffee?'],
      ['no i *jak żyć*?', 'ну и как теперь жить?', 'how am I meant to cope now?'],
      [
        '*jak tu żyć* w taki upał?',
        'как жить в такую жару?',
        'how’s anyone supposed to cope in this heat?',
      ],
      ['ludzie, *jak żyć*?', 'люди, как жить-то?', 'how are we meant to cope, folks?'],
    ],
    [
      [
        '– Kolejny odcinek dopiero za rok. – *Jak żyć*? Oglądam od początku.',
        '– Следующая серия только через год. – И как теперь жить? Пересматриваю с начала.',
        '– The next episode’s a year away. – How am I supposed to cope? I’m starting again from the beginning.',
      ],
      [
        'W pracy nie działa ekspres do kawy. *Jak żyć*, pytam ja?',
        'На работе не работает кофемашина. И как теперь жить, спрашивается?',
        'The coffee machine at work is broken. How am I supposed to survive, I ask you?',
      ],
      [
        '– Od jutra wstajemy o piątej. – *Jak tu żyć* bez drzemki po obiedzie?',
        '– С завтрашнего дня встаём в пять. – И как тут жить без послеобеденного сна?',
        '– We’re up at five from tomorrow. – How will we survive without an afternoon nap?',
      ],
    ],
    [
      [
        '*jak żyć* bez internetu?',
        'как жить без интернета?',
        'how do we survive without the internet?',
      ],
      [
        '*jak żyć*, pytam się?',
        'как жить, спрашивается?',
        'how are we supposed to cope, I ask you?',
      ],
    ],
    [
      'В мемах это часто шуточная жалоба. Если близкий пишет о серьёзной беде, лучше воспринимать вопрос всерьёз и спросить, чем помочь.',
      'Often a mock complaint in memes. If a friend is writing about real distress, take the question seriously and ask how you can help.',
    ]
  ),
  'i po co mi to było': page(
    [
      'Żałujesz własnej decyzji, bo przysporzyła ci kłopotów lub niepotrzebnej pracy.',
      'Так вздыхают, когда жалеют, что сами ввязались в хлопотное дело.',
      'You regret your own decision because it’s caused you extra work or trouble.',
    ],
    [
      ['no *i po co mi to było*?', 'ну и зачем мне это было нужно?', 'now why did I do that?'],
      [
        '*po co mi to było* w środku sesji?',
        'зачем мне это понадобилось в разгар сессии?',
        'why take that on in the middle of exams?',
      ],
      [
        '*i po co nam to było*?',
        'и зачем мы только в это ввязались?',
        'why did we get ourselves into this?',
      ],
      ['*na co mi to było*?', 'и зачем мне это понадобилось?', 'what did I need that for?'],
    ],
    [
      [
        'Pobiegłam rano z sąsiadem. Teraz nie mogę zejść po schodach. *I po co mi to było*?',
        'Утром вышла на пробежку с соседом. Теперь не могу спуститься по лестнице. И зачем мне это было нужно?',
        'I went running with my neighbour this morning. Now I can’t get down the stairs. Why did I do that?',
      ],
      [
        '– Jak idzie remont? – Dopiero zdjąłem tapetę. *I po co mi to było*?',
        '– Как ремонт? – Только снял обои. И зачем я в это ввязался?',
        '– How’s the decorating going? – I’ve only just stripped the wallpaper. Why did I get myself into this?',
      ],
      [
        'Kupiłam puzzle z widokiem na morze. Tysiąc niebieskich kawałków. *Po co mi to było*?',
        'Купила пазл с видом на море. Тысяча синих деталей. И зачем мне это понадобилось?',
        'I bought a jigsaw of the sea. A thousand blue pieces. Why did I do that?',
      ],
    ],
    [
      [
        '*i po co mi to było*, no powiedz?',
        'и вот скажи, зачем мне это было нужно?',
        'tell me, why did I get myself into this?',
      ],
      [
        '*i po co mi to było* akurat teraz?',
        'и зачем я за это взялся именно сейчас?',
        'why did I take this on now of all times?',
      ],
    ],
    [
      'Форма było остаётся той же, кто бы ни писал о себе. В вопросе Po co ci to było? местоимение ci меняет тон на укор собеседнику.',
      'Było stays the same whoever is writing. Switch mi to ci in Po co ci to było? and the question can sound like criticism of the other person.',
    ]
  ),
};
