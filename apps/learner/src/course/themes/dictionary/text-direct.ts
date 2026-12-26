import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'napisz na priv': page(
    [
      'Prosisz kogoś, żeby przeniósł rozmowę z grupy do prywatnych wiadomości.',
      'Просишь собеседника перейти из общей переписки в личные сообщения.',
      'You ask someone to move the conversation from a group to a private chat.',
    ],
    [
      [
        '*napisz na priv* po szczegóły',
        'за подробностями пиши в личку',
        'message me privately for details',
      ],
      ['*napisz mi na priv*', 'напиши мне в личку', 'send me a direct message'],
      ['*napisz na priva* z ceną', 'напиши цену в личку', 'DM me the price'],
      ['*napisz do mnie na priv*', 'напиши мне лично', 'drop me a private message'],
    ],
    [
      [
        '– Która to klatka? – *Napisz na priv*, podam ci numer klatki i mieszkania.',
        '– Какой подъезд? – Напиши в личку, скажу номер подъезда и квартиры.',
        '– Which entrance is it? – DM me and I’ll give you the entrance and flat numbers.',
      ],
      [
        'Mam jeszcze dwa bilety do kina. Jeśli chcesz, *napisz na priv*.',
        'У меня ещё два билета в кино. Если хочешь, напиши в личку.',
        'I’ve still got two cinema tickets. If you’re interested, DM me.',
      ],
      [
        '– Mogę zapytać o coś osobistego? – Jasne, *napisz na priva*.',
        '– Можно спросить кое-что личное? – Конечно, пиши в личку.',
        '– Can I ask you something personal? – Sure, send me a private message.',
      ],
    ],
    [
      [
        '*napisz na priv*, dogadamy się',
        'напиши в личку, договоримся',
        'message me privately and we’ll sort it out',
      ],
      [
        'w razie pytań *napisz na priv*',
        'если есть вопросы, пиши в личку',
        'if you’ve got any questions, DM me',
      ],
    ],
    [
      'В группах пишут na priv и na priva. Вежливая просьба к незнакомому человеку — Proszę o wiadomość prywatną.',
      'Both na priv and na priva appear in group chats. To address a stranger politely, use Proszę o wiadomość prywatną.',
    ]
  ),
  'podeślij link': page(
    [
      'Chcesz dostać adres strony, żeby od razu móc ją otworzyć.',
      'Так просят прислать ссылку, чтобы сразу открыть нужную страницу.',
      'You’re asking someone to send a web address so you can open the page straight away.',
    ],
    [
      [
        '*podeślij link* do ogłoszenia',
        'скинь ссылку на объявление',
        'send me the link to the advert',
      ],
      [
        '*podeślij mi link* do spotkania',
        'пришли мне ссылку на встречу',
        'send me the meeting link',
      ],
      ['*podeślij link* do zapisów', 'скинь ссылку на регистрацию', 'send me the sign-up link'],
      ['*podeślij linka* do filmu', 'скинь ссылку на видео', 'send me a link to the video'],
    ],
    [
      [
        '– Tu kupowałam bilety na mecz. – *Podeślij link*, też chcę iść!',
        '– Здесь я покупала билеты на матч. – Скинь ссылку, я тоже хочу пойти!',
        '– This is where I bought my match tickets. – Send me the link, I’d like to go too!',
      ],
      [
        'Nie widzę w kalendarzu jutrzejszego szkolenia. *Podeślij mi link*, proszę.',
        'Не вижу завтрашнего тренинга в календаре. Пришли мне ссылку, пожалуйста.',
        'I can’t see tomorrow’s training session in my calendar. Please send me the link.',
      ],
      [
        '– Jak znaleźć ten przepis na sernik? – Już szukam. – Super, *podeślij link*.',
        '– Как найти тот рецепт чизкейка? – Уже ищу. – Отлично, скинь ссылку.',
        '– How do I find that cheesecake recipe? – I’m looking now. – Great, send me the link.',
      ],
    ],
    [
      ['*podeślij link* na czacie', 'скинь ссылку в чат', 'send the link in the chat'],
      [
        '*podeślij link*, jak znajdziesz',
        'скинь ссылку, когда найдёшь',
        'send me the link when you find it',
      ],
    ],
    [
      'В чате можно встретить и podeślij linka. Если пишете в организацию, подойдёт Proszę o przesłanie linku.',
      'You may also see podeślij linka in chats. When writing to an organisation, try Proszę o przesłanie linku.',
    ]
  ),
  'zaraz odpiszę': page(
    [
      'Wiadomość już do ciebie dotarła. Potrzebujesz tylko chwili, żeby na nią odpowiedzieć.',
      'Так обещают ответить на сообщение через минуту, когда освободятся.',
      'You’ve seen a message and let the sender know you’ll reply very soon.',
    ],
    [
      ['*zaraz odpiszę*, chwila', 'сейчас отвечу, секунду', 'I’ll reply in a sec, hang on'],
      ['*zaraz ci odpiszę*', 'я тебе сейчас отвечу', 'I’ll get back to you in a moment'],
      [
        '*zaraz odpiszę* na maila',
        'сейчас отвечу на письмо',
        'I’ll reply to the email in a moment',
      ],
      ['*zaraz odpiszę* wszystkim', 'сейчас всем отвечу', 'I’ll reply to everyone in a moment'],
    ],
    [
      [
        '– Wiesz już, ile kosztuje kurs? – *Zaraz odpiszę*, sprawdzam cennik.',
        '– Уже знаешь, сколько стоит курс? – Сейчас отвечу, смотрю цены.',
        '– Do you know how much the course costs? – I’ll text back in a moment, I’m checking the prices.',
      ],
      [
        'Wysiadam z autobusu. *Zaraz ci odpiszę*, tylko znajdę ławkę.',
        'Выхожу из автобуса. Сейчас тебе отвечу, только найду скамейку.',
        'I’m getting off the bus. I’ll reply as soon as I find a bench.',
      ],
      [
        '– Masz adres tej pizzerii? – Tak, *zaraz odpiszę*. Muszę tylko przewinąć czat.',
        '– У тебя есть адрес той пиццерии? – Да, сейчас отвечу. Надо только пролистать чат.',
        '– Have you got the address of that pizza place? – Yes, I’ll reply in a sec. I just need to scroll back.',
      ],
    ],
    [
      [
        'już kończę, *zaraz odpiszę*',
        'уже заканчиваю, сейчас отвечу',
        'I’m nearly done, I’ll reply in a sec',
      ],
      [
        'daj mi minutę, *zaraz odpiszę*',
        'дай мне минутку, сейчас отвечу',
        'give me a minute, I’ll get back to you',
      ],
    ],
    [
      'Odpiszę обещает письменный ответ. Если хочется перезвонить, скажите Zaraz oddzwonię. Когда точный срок неизвестен, лучше Odezwę się później.',
      'Odpiszę promises a written reply. Zaraz oddzwonię promises a call. If you’re unsure when you’ll be free, use Odezwę się później.',
    ]
  ),
  'wyślij mi głosówkę': page(
    [
      'Prosisz o krótkie nagranie głosu w wiadomości, którego możesz posłuchać później.',
      'Так просят прислать голосовое сообщение, которое можно прослушать позже.',
      'You’re asking for a recorded voice message you can listen to later.',
    ],
    [
      [
        '*wyślij mi głosówkę* z adresem',
        'пришли мне адрес голосовым',
        'send me a voice note with the address',
      ],
      ['*wyślij krótką głosówkę*', 'пришли короткое голосовое', 'send a quick voice note'],
      [
        '*wyślij mi jeszcze jedną głosówkę*',
        'пришли мне ещё одно голосовое',
        'send me another voice note',
      ],
      [
        'nagraj i *wyślij mi głosówkę*',
        'запиши и пришли мне голосовое',
        'record a voice note and send it to me',
      ],
    ],
    [
      [
        '– Długo by pisać. – To *wyślij mi głosówkę*, mam słuchawki.',
        '– Долго писать. – Тогда пришли мне голосовое, у меня есть наушники.',
        '– It would take ages to type. – Then send me a voice note, I’ve got my headphones.',
      ],
      [
        '*Wyślij mi głosówkę* z tym wierszem, chcę poćwiczyć wymowę.',
        'Пришли мне голосовое с этим стихотворением, хочу потренировать произношение.',
        'Send me a voice note of you reading that poem. I want to practise my pronunciation.',
      ],
      [
        '– Mogę zadzwonić? – Jestem w kinie. *Wyślij mi głosówkę*, odsłucham po filmie.',
        '– Можно позвонить? – Я в кино. Пришли мне голосовое, послушаю после фильма.',
        '– Can I ring you? – I’m at the cinema. Send me a voice note and I’ll listen afterwards.',
      ],
    ],
    [
      [
        '*wyślij mi głosówkę* zamiast SMS-a',
        'пришли мне голосовое вместо эсэмэски',
        'send me a voice note instead of a text',
      ],
      [
        '*wyślij mi głosówkę* z instrukcją',
        'объясни мне голосовым, как это сделать',
        'send me a voice note explaining how to do it',
      ],
    ],
    [
      'Głosówka — разговорное название голосового сообщения. Нейтрально можно попросить «Czy możesz wysłać mi wiadomość głosową?»',
      'Głosówka is casual. A more neutral way to ask is Czy możesz wysłać mi wiadomość głosową?',
    ]
  ),
  'dzięki za info': page(
    [
      'Ktoś daje ci znać o ważnej zmianie albo podpowiada coś przydatnego. Tak mu dziękujesz.',
      'Короткое «спасибо» тому, кто поделился полезной информацией или предупредил о переменах.',
      'An informal thank-you for useful information or an update.',
    ],
    [
      [
        '*dzięki za info* o zmianie',
        'спасибо, что предупредили об изменении',
        'thanks for letting me know about the change',
      ],
      [
        '*dzięki za info* o biletach',
        'спасибо за информацию о билетах',
        'thanks for the info about the tickets',
      ],
      [
        'wielkie *dzięki za info*',
        'огромное спасибо за информацию',
        'thanks so much for the heads-up',
      ],
      ['*dzięki za info*, już wiem', 'спасибо, теперь понятно', 'thanks for the info, got it'],
    ],
    [
      [
        '– Tramwaje dziś nie jeżdżą przez rynek. – *Dzięki za info*, pójdę pieszo.',
        '– Трамваи сегодня не ходят через рыночную площадь. – Спасибо, что предупредили, пойду пешком.',
        '– Trams aren’t running through the market square today. – Thanks for the heads-up, I’ll walk.',
      ],
      [
        '*Dzięki za info* o darmowym wejściu. Zabieram dzieci do muzeum!',
        'Спасибо за информацию о бесплатном входе. Веду детей в музей!',
        'Thanks for the tip about free entry. I’m taking the kids to the museum!',
      ],
      [
        '– Stolik mamy na nazwisko Nowak. – *Dzięki za info*, jestem już przy wejściu.',
        '– Столик у нас на фамилию Новак. – Спасибо за инфу, я уже у входа.',
        '– The table’s booked under Nowak. – Thanks for letting me know, I’m already at the entrance.',
      ],
    ],
    [
      [
        '*dzięki za info*, przyda się',
        'спасибо за инфу, пригодится',
        'thanks for the info, that’ll come in handy',
      ],
      [
        '*dzięki za info*, przekażę dalej',
        'спасибо за информацию, передам остальным',
        'thanks for the update, I’ll pass it on',
      ],
    ],
    [
      'Info — короткая форма informacja. С коллегами, с которыми общаетесь на «ты», она обычна. В письме клиенту лучше Dziękuję za informację.',
      'Info is short for informacja. It’s common with colleagues you’re on first-name terms with. In an email to a client, use Dziękuję za informację.',
    ]
  ),
  'nie ten czat': page(
    [
      'Wiadomość trafiła do innej rozmowy, niż miała. Tak od razu wyjaśniasz pomyłkę.',
      'Коротко объясняешь, что сообщение по ошибке попало в другой чат.',
      'A quick way to say you’ve sent a message to the wrong conversation.',
    ],
    [
      ['ups, *nie ten czat*', 'упс, не тот чат', 'oops, wrong chat'],
      ['sorki, *nie ten czat*', 'сорри, не тот чат', 'sorry, wrong chat'],
      ['chyba *nie ten czat*', 'кажется, не тот чат', 'I think that’s the wrong chat'],
      ['znowu *nie ten czat*', 'опять не тот чат', 'wrong chat again'],
    ],
    [
      [
        '– Tato, o której po mnie będziesz? – Tu ciocia. – Ups, *nie ten czat*!',
        '– Папа, во сколько за мной приедешь? – Это тётя. – Упс, не тот чат!',
        '– Dad, what time are you picking me up? – It’s your aunt. – Oops, wrong chat!',
      ],
      [
        'Sorki, *nie ten czat*. To zdjęcie miało trafić do fryzjerki.',
        'Сорри, не тот чат. Эту фотографию я хотела отправить парикмахеру.',
        'Sorry, wrong chat. That photo was meant for my hairdresser.',
      ],
      [
        '– Czy ktoś tu zamawiał tonę piasku? – Panie Marku, chyba *nie ten czat*.',
        '– Здесь кто-нибудь заказывал тонну песка? – Марек, кажется, вы ошиблись чатом.',
        '– Did anyone here order a tonne of sand? – I think you’ve got the wrong chat, Marek.',
      ],
    ],
    [
      ['przepraszam, *nie ten czat*', 'извините, не тот чат', 'sorry, wrong chat'],
      ['*nie ten czat*, już usuwam', 'не тот чат, уже удаляю', 'wrong chat, I’m deleting it now'],
    ],
    [
      'Короткое Ups, nie ten czat подходит друзьям. В рабочей группе уместно Przepraszam, ta wiadomość trafiła tu przez pomyłkę.',
      'Ups, nie ten czat works with friends. In a work group, try Przepraszam, ta wiadomość trafiła tu przez pomyłkę.',
    ]
  ),
  'podeślij screena': page(
    [
      'Prosisz kogoś o obraz tego, co widać na ekranie jego telefonu lub komputera.',
      'Так просят прислать снимок экрана телефона или компьютера.',
      'You’re asking someone for a picture of what’s on their phone or computer screen.',
    ],
    [
      [
        '*podeślij screena* z aplikacji',
        'скинь скриншот из приложения',
        'send me a screenshot from the app',
      ],
      [
        '*podeślij screena* z wynikiem',
        'скинь скрин с результатом',
        'send me a screenshot of the result',
      ],
      [
        '*podeślij mi screena* z mapy',
        'пришли мне скриншот карты',
        'send me a screenshot of the map',
      ],
      [
        '*podeślij screena* całej strony',
        'скинь скриншот всей страницы',
        'send me a screenshot of the whole page',
      ],
    ],
    [
      [
        '– Nie widzę tego przycisku. – *Podeślij screena*, zaznaczę ci go strzałką.',
        '– Не вижу эту кнопку. – Скинь скриншот, я покажу её стрелкой.',
        '– I can’t see that button. – Send me a screenshot and I’ll mark it with an arrow.',
      ],
      [
        '*Podeślij screena* z rozkładem jazdy, u mnie strona się nie otwiera.',
        'Скинь скрин с расписанием, у меня сайт не открывается.',
        'Send me a screenshot of the timetable, the website won’t load for me.',
      ],
      [
        '– Nie wiem, którą opcję wybrać. – *Podeślij mi screena*. Co tam masz do wyboru?',
        '– Не знаю, какой вариант выбрать. – Скинь мне скрин. Что там есть на выбор?',
        '– I don’t know which option to pick. – Send me a screenshot. What are the choices?',
      ],
    ],
    [
      [
        '*podeślij screena*, jeśli możesz',
        'если можешь, скинь скриншот',
        'send me a screenshot if you can',
      ],
      [
        '*podeślij screena* z błędem',
        'скинь скриншот с ошибкой',
        'send me a screenshot of the error',
      ],
    ],
    [
      'В неформальной переписке screen часто значит «скриншот». В обращении в техподдержку привычнее zrzut ekranu. Сам экран — ekran.',
      'In casual chat screen often means a screenshot. Zrzut ekranu is a good choice for a support request. The screen itself is ekran.',
    ]
  ),
  'pisz śmiało': page(
    [
      'Zachęcasz kogoś do pisania, żeby nie bał się, że ci przeszkodzi.',
      'Так приглашают писать без стеснения и дают понять, что сообщения не помешают.',
      'You encourage someone to message you without worrying that they might be a bother.',
    ],
    [
      [
        '*pisz śmiało* w razie pytań',
        'если будут вопросы, смело пиши',
        'feel free to message me with any questions',
      ],
      ['*pisz śmiało*, kiedy chcesz', 'пиши, когда захочешь', 'feel free to message me any time'],
      ['*pisz śmiało* po polsku', 'смело пиши по-польски', 'feel free to write in Polish'],
      ['*piszcie śmiało* do mnie', 'смело пишите мне', 'all of you, feel free to message me'],
    ],
    [
      [
        '– Mogę ci czasem wysłać coś do sprawdzenia? – Pewnie, *pisz śmiało*.',
        '– Можно иногда присылать тебе что-нибудь на проверку? – Конечно, пиши, не стесняйся.',
        '– Can I send you things to check sometimes? – Of course, feel free to message me.',
      ],
      [
        'Jeśli nie wiesz, co zabrać na pierwszy trening, *pisz śmiało*.',
        'Если не знаешь, что взять на первую тренировку, смело пиши.',
        'If you’re unsure what to bring to your first training session, feel free to ask me by message.',
      ],
      [
        '– Jeszcze robię błędy. – *Pisz śmiało*, wszystko rozumiem!',
        '– Я пока допускаю ошибки. – Пиши, не стесняйся, я всё понимаю!',
        '– I still make mistakes. – Go ahead and write, I understand everything!',
      ],
    ],
    [
      [
        'jak coś, *pisz śmiało*',
        'если что, смело пиши',
        'feel free to message me if anything comes up',
      ],
      [
        '*pisz śmiało*, pomogę',
        'пиши, не стесняйся, я помогу',
        'feel free to message me, I’ll help',
      ],
    ],
    [
      'Pisz śmiało можно сказать тому, с кем вы на «ты». Вежливый вариант для клиента — Proszę śmiało pisać.',
      'Pisz śmiało suits someone you address as ty. For a customer, try Proszę śmiało pisać.',
    ]
  ),
  'daj znać, czy doszło': page(
    [
      'Prosisz o wiadomość, czy to, co wysyłasz, dotarło do drugiej osoby.',
      'Просишь подтвердить, что отправленное дошло до адресата.',
      'You ask someone to confirm whether what you sent has reached them.',
    ],
    [
      [
        '*daj znać, czy doszło* zdjęcie',
        'дай знать, дошло ли фото',
        'let me know if the photo came through',
      ],
      [
        '*daj znać, czy doszło* zaproszenie',
        'сообщи, дошло ли приглашение',
        'let me know if you got the invitation',
      ],
      [
        '*daj znać, czy doszło* wszystko',
        'дай знать, всё ли дошло',
        'let me know if you got everything',
      ],
      [
        '*daj znać, czy dotarło* nagranie',
        'дай знать, дошла ли запись',
        'let me know if the recording came through',
      ],
    ],
    [
      [
        '– Wysyłam ci potwierdzenie. *Daj znać, czy doszło*. – Tak, już je mam.',
        '– Высылаю тебе подтверждение. Дай знать, дошло ли. – Да, уже получила.',
        '– I’m sending you the confirmation. Let me know if it came through. – Yes, I’ve got it.',
      ],
      [
        'Załącznik był ogromny. *Daj znać, czy doszedł* mail.',
        'Вложение было огромным. Дай знать, дошло ли письмо.',
        'The attachment was huge. Let me know if the email came through.',
      ],
      [
        '*Daj znać, czy doszła* paczka od babci. Podobno są w niej pierniki.',
        'Дай знать, дошла ли посылка от бабушки. Говорят, там пряники.',
        'Let me know if the parcel from Grandma arrived. Apparently there are gingerbread biscuits inside.',
      ],
    ],
    [
      [
        'proszę, *daj znać, czy doszło*',
        'пожалуйста, дай знать, дошло ли',
        'please let me know if it came through',
      ],
      [
        '*daj znać, czy doszły* pliki',
        'сообщи, дошли ли файлы',
        'let me know whether you got the files',
      ],
    ],
    [
      'Форма зависит от того, что отправили. Zdjęcie doszło, mail doszedł, wiadomość doszła, pliki doszły. Вопрос о доставке, ответить можно Mam, dzięki!',
      'The ending depends on what you sent. Zdjęcie doszło, mail doszedł, wiadomość doszła, pliki doszły. A quick reply is Mam, dzięki!',
    ]
  ),
  'wyślę ci fotkę': page(
    [
      'Obiecujesz, że prześlesz komuś zdjęcie.',
      'Так в разговоре со знакомым обещают прислать фотографию.',
      'A casual way to tell someone you’ll send them a photo.',
    ],
    [
      ['*wyślę ci fotkę* pokoju', 'пришлю тебе фото комнаты', 'I’ll send you a photo of the room'],
      [
        '*wyślę ci fotkę* z wakacji',
        'пришлю тебе фотку из отпуска',
        'I’ll send you a holiday snap',
      ],
      ['zaraz *wyślę ci fotkę*', 'сейчас пришлю тебе фотку', 'I’ll send you a photo in a second'],
      [
        '*wyślę ci fotki* z imprezy',
        'пришлю тебе фотки с вечеринки',
        'I’ll send you some photos from the party',
      ],
    ],
    [
      [
        '– Jaką farbę mam kupić? – *Wyślę ci fotkę* puszki, będzie łatwiej.',
        '– Какую краску мне купить? – Пришлю тебе фото банки, так будет проще.',
        '– Which paint should I buy? – I’ll send you a photo of the tin, that’ll be easier.',
      ],
      [
        'Znalazłam w albumie nasze zdjęcie z podstawówki. Wieczorem *wyślę ci fotkę*.',
        'Я нашла в альбоме наше фото из начальной школы. Вечером пришлю тебе снимок.',
        'I found a picture of us at primary school in an album. I’ll send you a photo tonight.',
      ],
      [
        '– To już drugi tort? – Tak! *Wyślę ci fotkę*, zanim go zjedzą.',
        '– Это уже второй торт? – Да! Пришлю тебе фотку, пока его не съели.',
        '– Is that the second cake already? – Yes! I’ll send you a photo before they eat it.',
      ],
    ],
    [
      [
        '*wyślę ci fotkę* na priv',
        'пришлю тебе фотку в личку',
        'I’ll send you a photo in a private message',
      ],
      [
        '*wyślę ci fotkę*, jak wrócę',
        'пришлю тебе фото, когда вернусь',
        'I’ll send you a photo when I get back',
      ],
    ],
    [
      'Fotka звучит по-дружески. Нейтральный вариант — Wyślę ci zdjęcie. Если обращаетесь на «вы», можно написать Prześlę pani zdjęcie или Prześlę panu zdjęcie.',
      'Fotka is informal. Wyślę ci zdjęcie is more neutral. Addressing someone formally, use Prześlę pani zdjęcie or Prześlę panu zdjęcie.',
    ]
  ),
  'nie mogę teraz pisać': page(
    [
      'Dajesz znać, że przez jakiś czas nie będziesz odpowiadać na czacie.',
      'Даёшь понять, что сейчас не можешь участвовать в переписке.',
      'You let someone know you can’t chat by text at the moment.',
    ],
    [
      [
        '*nie mogę teraz pisać*, pracuję',
        'не могу сейчас писать, я на работе',
        'I can’t text right now, I’m working',
      ],
      [
        'wybacz, *nie mogę teraz pisać*',
        'извини, не могу сейчас переписываться',
        'sorry, I can’t text at the moment',
      ],
      [
        '*nie mogę teraz pisać* na czacie',
        'сейчас не могу писать в чат',
        'I can’t type in the chat right now',
      ],
      ['*teraz nie mogę pisać*', 'сейчас я не могу писать', 'I can’t text just now'],
    ],
    [
      [
        '– Wysłać ci kolejne pytanie? – *Nie mogę teraz pisać*, zaczynam egzamin.',
        '– Прислать тебе следующий вопрос? – Не могу сейчас писать, у меня начинается экзамен.',
        '– Shall I send the next question? – I can’t text right now, my exam’s starting.',
      ],
      [
        '*Nie mogę teraz pisać*. Mam ręce w farbie, ale mogę rozmawiać.',
        'Сейчас не могу писать. Руки в краске, а вот поговорить могу.',
        'I can’t type right now. I’ve got paint on my hands, but I can talk.',
      ],
      [
        '– Jesteś? – Tak, ale *nie mogę teraz pisać*. Odezwę się na przerwie.',
        '– Ты тут? – Да, но сейчас не могу переписываться. Напишу в перерыве.',
        '– You there? – Yes, but I can’t text at the moment. I’ll get back to you on my break.',
      ],
    ],
    [
      [
        '*nie mogę teraz pisać*, zadzwonię',
        'не могу сейчас писать, позвоню',
        'I can’t text right now, I’ll call',
      ],
      [
        '*nie mogę teraz pisać*, odpiszę później',
        'не могу сейчас писать, отвечу позже',
        'I can’t text now, I’ll reply later',
      ],
    ],
    [
      'Фраза касается переписки. Если можно писать, но нельзя говорить вслух, подойдёт Nie mogę teraz rozmawiać. Napisz, proszę.',
      'This is about texting. If you can type but can’t talk aloud, try Nie mogę teraz rozmawiać. Napisz, proszę.',
    ]
  ),
  'dopiero teraz widzę wiadomość': page(
    [
      'Ktoś napisał wcześniej, a ty dopiero w tej chwili zauważasz wiadomość.',
      'Так объясняют задержку с ответом, когда сообщение заметили только сейчас.',
      'You’re explaining a late reply because you’ve only just noticed the message.',
    ],
    [
      [
        '*dopiero teraz widzę twoją wiadomość*',
        'только сейчас вижу твоё сообщение',
        'I’ve only just seen your message',
      ],
      [
        '*dopiero teraz widzę wiadomość* od ciebie',
        'только сейчас вижу сообщение от тебя',
        'I’ve only just seen the message from you',
      ],
      [
        '*dopiero teraz widzę wiadomość* o spotkaniu',
        'только сейчас вижу сообщение о встрече',
        'I’ve only just seen the message about the meeting',
      ],
      [
        '*dopiero teraz widzę wiadomości*',
        'только сейчас вижу сообщения',
        'I’ve only just seen the messages',
      ],
    ],
    [
      [
        '– Mam jeszcze czekać? – Ojej, *dopiero teraz widzę wiadomość*! Już schodzę.',
        '– Мне ещё подождать? – Ой, только сейчас вижу сообщение! Уже спускаюсь.',
        '– Should I keep waiting? – Oh, I’ve only just seen your message! I’m coming down now.',
      ],
      [
        'Miałam wyciszony telefon, *dopiero teraz widzę wiadomość*. Nadal potrzebujesz pomocy?',
        'У меня на телефоне был выключен звук, только сейчас вижу сообщение. Помощь ещё нужна?',
        'My phone was on silent. I’ve only just seen your message. Do you still need help?',
      ],
      [
        'Właśnie wrócił internet i *dopiero teraz widzę wiadomość* o odwołanym pociągu.',
        'Только что появился интернет, и я лишь сейчас вижу сообщение об отмене поезда.',
        'The internet’s just come back and I’ve only just seen the message about the cancelled train.',
      ],
    ],
    [
      [
        'przepraszam, *dopiero teraz widzę wiadomość*',
        'извини, только сейчас вижу сообщение',
        'sorry, I’ve only just seen your message',
      ],
      [
        '*dopiero teraz widzę wiadomość* sprzed godziny',
        'только сейчас вижу сообщение часовой давности',
        'I’ve only just seen the message from an hour ago',
      ],
    ],
    [
      'Dopiero teraz подчёркивает задержку. Если сообщение уже прочитано и ответить раньше не получалось, точнее сказать Dopiero teraz mogę odpisać.',
      'Dopiero teraz stresses the delay. If you saw the message earlier but couldn’t answer, use Dopiero teraz mogę odpisać.',
    ]
  ),
  'sorki za spam': page(
    [
      'Przepraszasz na luzie za wiele wiadomości, zdjęć lub linków wysłanych jedno po drugim.',
      'Короткое извинение за целую серию сообщений, фотографий или ссылок в чате.',
      'A casual apology for sending lots of messages, photos or links one after another.',
    ],
    [
      ['*sorki za spam* zdjęciami', 'сорри за кучу фоток', 'sorry for all the photos'],
      ['*sorki za ten spam*', 'сорри, что засыпал сообщениями', 'sorry for the flood of messages'],
      [
        '*sorki za spam* od rana',
        'сорри, что с утра заваливаю сообщениями',
        'sorry for bombarding you with messages so early',
      ],
      [
        '*sorki za spam* na grupie',
        'сорри за кучу сообщений в группе',
        'sorry for flooding the group chat',
      ],
    ],
    [
      [
        '– *Sorki za spam*! Telefon wysłał to samo pięć razy. – U mnie tylko trzy.',
        '– Сорри за спам! Телефон отправил одно и то же пять раз. – У меня только три.',
        '– Sorry for the spam! My phone sent that five times. – I only got three.',
      ],
      [
        '*Sorki za spam*, ale wreszcie mam wszystkie zdjęcia z wesela.',
        'Сорри, что заваливаю фотками, но у меня наконец все снимки со свадьбы.',
        'Sorry for all the messages, but I’ve finally got all the wedding photos.',
      ],
      [
        '– *Sorki za spam* z tymi ogłoszeniami. – Podsyłaj dalej, w końcu znajdziemy mieszkanie.',
        '– Сорри за кучу объявлений. – Присылай ещё, в конце концов мы найдём квартиру.',
        '– Sorry for all the listings. – Keep them coming, we’ll find a flat eventually.',
      ],
    ],
    [
      [
        '*sorki za spam*, już kończę',
        'сорри за спам, я уже заканчиваю',
        'sorry for all the messages, I’m nearly done',
      ],
      ['*sorki za spam*, ostatni link', 'сорри за спам, последняя ссылка', 'sorry, one last link'],
    ],
    [
      'С друзьями spam может шутливо означать много своих сообщений подряд. В рабочем чате лучше Przepraszam za tyle wiadomości.',
      'Friends may jokingly call a string of their own messages spam. At work, a safer choice is Przepraszam za tyle wiadomości.',
    ]
  ),
  'możesz to wysłać jeszcze raz': page(
    [
      'Prosisz o ponowne wysłanie czegoś, bo wiadomość zniknęła, nie dotarła albo nie da się jej otworzyć.',
      'Так просят повторно отправить то, что пропало, не дошло или не открывается.',
      'You’re asking someone to resend something that disappeared, didn’t arrive or won’t open.',
    ],
    [
      [
        '*możesz to wysłać jeszcze raz*?',
        'можешь отправить это ещё раз?',
        'could you send it again?',
      ],
      [
        '*możesz mi to wysłać jeszcze raz*?',
        'можешь прислать мне это ещё раз?',
        'could you send it to me again?',
      ],
      [
        '*możesz to wysłać jeszcze raz* mailem?',
        'можешь ещё раз отправить это по почте?',
        'could you email it again?',
      ],
      ['*możesz wysłać to ponownie*?', 'можешь отправить это повторно?', 'could you resend it?'],
    ],
    [
      [
        '– Plik już jest na czacie. – Nie widzę go. *Możesz to wysłać jeszcze raz*?',
        '– Файл уже в чате. – Я его не вижу. Можешь отправить ещё раз?',
        '– The file’s already in the chat. – I can’t see it. Could you send it again?',
      ],
      [
        'Zmieniłem telefon i zniknęła mi cała rozmowa. *Możesz to wysłać jeszcze raz*?',
        'Я сменил телефон, и у меня пропала вся переписка. Можешь отправить это ещё раз?',
        'I’ve changed phones and lost the whole conversation. Could you send it again?',
      ],
      [
        '– *Możesz to wysłać jeszcze raz*, tym razem w kolorze? – Jasne, już skanuję.',
        '– Можешь отправить ещё раз, на этот раз в цвете? – Конечно, уже сканирую.',
        '– Could you resend it, this time in colour? – Sure, I’m scanning it now.',
      ],
    ],
    [
      [
        '*możesz to wysłać jeszcze raz* jako zdjęcie?',
        'можешь ещё раз отправить это как фото?',
        'could you resend it as a photo?',
      ],
      [
        '*możesz to wysłać jeszcze raz* na mój adres?',
        'можешь ещё раз отправить это на мой адрес?',
        'could you resend it to my address?',
      ],
    ],
    [
      'Перестановка слов естественна. Можно и Możesz jeszcze raz to wysłać? Вежливая просьба для официальной переписки — Proszę o ponowne przesłanie pliku.',
      'You can also say Możesz jeszcze raz to wysłać? To request a file again in formal correspondence, use Proszę o ponowne przesłanie pliku.',
    ]
  ),
  'to autokorekta': page(
    [
      'Wyjaśniasz, że telefon sam zmienił wyraz na inny, czasem zupełnie bez sensu.',
      'Так объясняют странное слово в сообщении, если телефон автоматически заменил его другим.',
      'You’re explaining that your phone automatically replaced a word with a different one, sometimes with a funny result.',
    ],
    [
      ['oj, *to autokorekta*', 'ой, это автозамена', 'oops, that was autocorrect'],
      ['*autokorekta mi to zmieniła*', 'это телефон сам исправил', 'autocorrect changed it'],
      ['*to przez autokorektę*', 'это из-за автозамены', 'that’s down to autocorrect'],
      ['*to była autokorekta*', 'это была автозамена', 'that was autocorrect'],
    ],
    [
      [
        '– Serio mam przywieźć krowę? – Kawę! *To autokorekta*.',
        '– Мне правда привезти корову? – Кофе! Это всё автозамена.',
        '– Am I really meant to bring a cow? – Coffee! That was autocorrect.',
      ],
      [
        '– Kto to jest „Ola”? – Miało być „OK”. *To autokorekta*, przepraszam.',
        '– Кто такая «Оля»? – Я хотела написать «ОК». Это автозамена, извини.',
        '– Who’s “Ola”? – I meant to type “OK”. Autocorrect, sorry.',
      ],
      [
        'Miało być „kot”, a wyszło „kod”. *To autokorekta*, już poprawiam.',
        'Вместо «кот» получилось «код». Это автозамена, сейчас исправлю.',
        'I meant “cat”, but it came out as “code”. That was autocorrect, I’ll fix it now.',
      ],
    ],
    [
      [
        '*to autokorekta*, miało być…',
        'это автозамена, имелось в виду…',
        'that was autocorrect, I meant…',
      ],
      [
        'spokojnie, *to tylko autokorekta*',
        'спокойно, это всего лишь автозамена',
        'don’t worry, that’s just autocorrect',
      ],
    ],
    [
      'Когда ошиблись сами, проще сказать Literówka! — «Опечатка!» Полезно тут же прислать исправленное слово, иногда со звёздочкой перед ним.',
      'If it was your own typo, try Literówka! People sometimes send the corrected word in a separate message with an asterisk in front.',
    ]
  ),
  'odpisz, jak będziesz mieć chwilę': page(
    [
      'Prosisz o odpowiedź i od razu zaznaczasz, że możesz na nią poczekać.',
      'Просишь ответить на сообщение и даёшь понять, что спешить некуда.',
      'You ask for a reply and make it clear that you’re happy to wait.',
    ],
    [
      [
        '*odpisz, jak będziesz mieć chwilę*',
        'ответь, когда будет минутка',
        'reply when you have a minute',
      ],
      [
        '*odpisz, jak będziesz miał chwilę*',
        'ответь, когда у тебя будет минутка',
        'text back when you’ve got a minute',
      ],
      [
        '*odpisz, jak będziesz miała chwilę*',
        'ответь, когда найдётся минутка',
        'get back to me when you have a moment',
      ],
      ['*odpisz w wolnej chwili*', 'ответь в свободную минуту', 'reply when you’re free'],
    ],
    [
      [
        '– Muszę kończyć, zaczynam zajęcia. – Jasne, *odpisz, jak będziesz mieć chwilę*.',
        '– Мне пора, начинаются занятия. – Конечно, ответь, когда будет минутка.',
        '– I’ve got to go, my class is starting. – Of course, text back when you’re free.',
      ],
      [
        'Co sądzisz o tym mieszkaniu? *Odpisz, jak będziesz mieć chwilę*.',
        'Что думаешь об этой квартире? Ответь, когда будет минутка.',
        'What do you think of this flat? Reply when you’ve got a moment.',
      ],
      [
        '*Odpisz, jak znajdziesz chwilę*. Chcę wiedzieć, czy wszystko u ciebie dobrze.',
        'Ответь, когда найдёшь минутку. Хочу знать, всё ли у тебя хорошо.',
        'Reply when you get a chance. I want to know if you’re doing OK.',
      ],
    ],
    [
      [
        'nic pilnego, *odpisz, jak będziesz mieć chwilę*',
        'ничего срочного, ответь, когда будет минутка',
        'nothing urgent, reply when you have a minute',
      ],
      [
        '*odpisz, jak będziesz mieć chwilę* po pracy',
        'ответь, когда после работы будет минутка',
        'reply when you’ve got a moment after work',
      ],
    ],
    [
      'Będziesz mieć подходит для любого собеседника на «ты». С тем же смыслом мужчине пишут będziesz miał, женщине — będziesz miała.',
      'Będziesz mieć works for anyone you address as ty. Alternatively, use będziesz miał when writing to a man and będziesz miała when writing to a woman.',
    ]
  ),
  'nie dochodzą mi wiadomości': page(
    [
      'Ktoś wysyła ci wiadomości, ale ty ich nie dostajesz.',
      'Тебе отправляют сообщения, но они до тебя не доходят.',
      'People are sending you messages, but you aren’t receiving them.',
    ],
    [
      [
        '*nie dochodzą mi wiadomości* od ciebie',
        'мне не приходят сообщения от тебя',
        'I’m not getting your messages',
      ],
      [
        '*nie dochodzą mi wiadomości* z grupy',
        'мне не приходят сообщения из группы',
        'I’m not getting messages from the group',
      ],
      [
        'znowu *nie dochodzą mi wiadomości*',
        'мне опять не приходят сообщения',
        'I’m not getting any messages again',
      ],
      [
        '*nie dochodzą mi twoje wiadomości*',
        'твои сообщения до меня не доходят',
        'your messages aren’t reaching me',
      ],
    ],
    [
      [
        '– Czemu nie odpisujesz na grupie? – *Nie dochodzą mi wiadomości* z tej grupy.',
        '– Почему ты не отвечаешь в группе? – Мне не приходят сообщения из этой группы.',
        '– Why aren’t you replying in the group chat? – I’m not getting any messages from that group.',
      ],
      [
        'Po zmianie telefonu *nie dochodzą mi wiadomości* z pracy.',
        'После смены телефона мне не приходят сообщения с работы.',
        'I haven’t been getting messages from work since I changed phones.',
      ],
      [
        '– Zdjęcia też zniknęły? – Stare widzę, ale *nie dochodzą mi nowe wiadomości*.',
        '– Фотографии тоже исчезли? – Старые я вижу, но новые сообщения мне не приходят.',
        '– Have the photos disappeared too? – I can see the old ones, but I’m not getting new messages.',
      ],
    ],
    [
      [
        'od wczoraj *nie dochodzą mi wiadomości*',
        'со вчерашнего дня мне не приходят сообщения',
        'I haven’t been getting any messages since yesterday',
      ],
      [
        '*nie dochodzą mi wiadomości* na czacie',
        'мне не приходят сообщения в чате',
        'I’m not receiving messages in the chat',
      ],
    ],
    [
      'Если сообщения видны при открытии чата, а уведомлений нет, скажите Nie dostaję powiadomień. Одна недоставленная реплика — Wiadomość nie doszła.',
      'If the messages are there when you open the chat but there are no alerts, say Nie dostaję powiadomień. For one missing message, use Wiadomość nie doszła.',
    ]
  ),
  'odezwę się później': page(
    [
      'Obiecujesz, że za jakiś czas napiszesz lub zadzwonisz.',
      'Обещаешь позже написать или позвонить, без точного указания времени.',
      'You say you’ll message or call later without committing to an exact time.',
    ],
    [
      ['*odezwę się później*, dobrze?', 'свяжусь позже, ладно?', 'I’ll get back to you later, OK?'],
      [
        '*odezwę się później* w tej sprawie',
        'свяжусь позже по этому вопросу',
        'I’ll get back to you about this later',
      ],
      [
        '*odezwę się później* wieczorem',
        'свяжусь попозже вечером',
        'I’ll get in touch later this evening',
      ],
      ['*później się odezwę*', 'потом свяжусь', 'I’ll be in touch later'],
    ],
    [
      [
        '– I jak po rozmowie? – Jestem jeszcze w biurze, *odezwę się później*.',
        '– Ну как прошло собеседование? – Я пока в офисе, свяжусь позже.',
        '– How did the interview go? – I’m still at the office. I’ll get back to you later.',
      ],
      [
        'Nie mam teraz kalendarza pod ręką. *Odezwę się później* i ustalimy termin.',
        'У меня сейчас нет под рукой календаря. Свяжусь позже и договоримся о дате.',
        'I haven’t got my diary handy. I’ll get back to you later and we can set a date.',
      ],
      [
        '– Już znasz wynik? – Jeszcze czekam. *Odezwę się później*.',
        '– Уже знаешь результат? – Пока жду. Свяжусь позже.',
        '– Have you got the result yet? – I’m still waiting. I’ll get back to you later.',
      ],
    ],
    [
      [
        '*odezwę się później*, jak wrócę',
        'свяжусь позже, когда вернусь',
        'I’ll be in touch later when I get back',
      ],
      ['*odezwę się do ciebie później*', 'свяжусь с тобой позже', 'I’ll get back to you later'],
    ],
    [
      'Odezwę się оставляет выбор между звонком и сообщением. Если важно договориться именно о переписке, точнее будет Napiszę później.',
      'Odezwę się leaves room for either a call or a message. If you mean you’ll write, use Napiszę później.',
    ]
  ),
  'wyświetlił i nie odpisał': page(
    [
      'Widać, że otworzył wiadomość, ale nie ma od niego odpowiedzi.',
      'В чате видно, что он открыл сообщение, но ответа пока нет.',
      'You can see that he opened the message, but he hasn’t replied.',
    ],
    [
      [
        '*wyświetlił i nie odpisał* od razu',
        'он прочитал, но ответил не сразу',
        'he saw it but didn’t reply straight away',
      ],
      ['*wyświetliła i nie odpisała*', 'она прочитала и не ответила', 'she left me on read'],
      [
        '*wyświetlili i nie odpisali*',
        'они прочитали и не ответили',
        'they read it and didn’t reply',
      ],
      [
        '*wyświetlił, ale nie odpisał*',
        'он прочитал, но не ответил',
        'he read it but didn’t reply',
      ],
    ],
    [
      [
        '– Co powiedział o tej ofercie? – Nic. *Wyświetlił i nie odpisał*.',
        '– Что он сказал об этом предложении? – Ничего. Прочитал и не ответил.',
        '– What did he say about the offer? – Nothing. He left me on read.',
      ],
      [
        '*Wyświetlił i nie odpisał*. Może wróci do tego po treningu.',
        'Прочитал и не ответил. Может, вернётся к этому после тренировки.',
        'He read it and didn’t reply. Maybe he’ll get back to it after training.',
      ],
      [
        '– Ania wie o zmianie planów? – *Wyświetliła i nie odpisała*. Zadzwonię do niej.',
        '– Аня знает об изменении планов? – Она прочитала и не ответила. Я ей позвоню.',
        '– Does Ania know the plans have changed? – She’s seen the message but hasn’t replied. I’ll call her.',
      ],
    ],
    [
      [
        'znowu *wyświetlił i nie odpisał*',
        'он опять прочитал и не ответил',
        'he’s left me on read again',
      ],
      [
        '*wyświetlił i nie odpisał* na pytanie',
        'он прочитал и не ответил на вопрос',
        'he saw the message and didn’t answer the question',
      ],
    ],
    [
      'Разговорное Zostawił mnie na wyświetlonym часто звучит обиженно. Спокойнее будет Przeczytał, ale jeszcze nie odpisał. Отметка о просмотре не говорит о причине молчания.',
      'Zostawił mnie na wyświetlonym can sound hurt. Przeczytał, ale jeszcze nie odpisał is more neutral. A read receipt doesn’t tell you why he’s quiet.',
    ]
  ),
  'piszę z telefonu': page(
    [
      'Wyjaśniasz, że do pisania używasz teraz telefonu, co może utrudniać dłuższą odpowiedź.',
      'Объясняешь, что пишешь с телефона, и поэтому, например, длинный ответ придётся отложить.',
      'You’re explaining that you’re on your phone, so a longer reply may have to wait.',
    ],
    [
      [
        '*piszę z telefonu*, więc krótko',
        'пишу с телефона, так что коротко',
        'I’m on my phone, so I’ll keep it short',
      ],
      [
        '*piszę z telefonu* w pociągu',
        'пишу с телефона в поезде',
        'I’m writing on my phone on the train',
      ],
      [
        'teraz *piszę z telefonu*',
        'сейчас пишу с телефона',
        'I’m typing on my phone at the moment',
      ],
      ['*piszę z komórki*', 'пишу с мобильного', 'I’m writing on my mobile'],
    ],
    [
      [
        '– Czemu te wiadomości są takie krótkie? – *Piszę z telefonu* i mam torby z zakupami w ręku.',
        '– Почему такие короткие сообщения? – Пишу с телефона, в руке пакеты с покупками.',
        '– Why are your messages so short? – I’m typing on my phone with shopping bags in my hand.',
      ],
      [
        'Przepraszam za literówki, *piszę z telefonu* w autobusie.',
        'Прошу прощения за опечатки, пишу с телефона в автобусе.',
        'Sorry about the typos, I’m typing on my phone on the bus.',
      ],
      [
        '– Gdzie jest załącznik? – *Piszę z telefonu*. Dodam go po powrocie do biura.',
        '– Где вложение? – Пишу с телефона. Добавлю его, когда вернусь в офис.',
        '– Where’s the attachment? – I’m on my phone. I’ll add it when I’m back in the office.',
      ],
    ],
    [
      [
        '*piszę z telefonu* jedną ręką',
        'пишу с телефона одной рукой',
        'I’m typing one-handed on my phone',
      ],
      [
        '*piszę z telefonu*, stąd te błędy',
        'пишу с телефона, отсюда и ошибки',
        'I’m typing on my phone, hence the mistakes',
      ],
    ],
    [
      'Оба варианта естественны в чате. Piszę z telefonu указывает, с какого устройства отправляют сообщение, а piszę na telefonie — на чём набирают текст.',
      'Both versions work in chat. Piszę z telefonu refers to the device you’re sending from, and piszę na telefonie to the one you’re typing on.',
    ]
  ),
};
