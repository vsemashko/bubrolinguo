import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'nic się nie stało': page(
    [
      'Tak przyjmujesz przeprosiny i dajesz znać, że wszystko jest w porządku.',
      'Так принимают извинения за мелкую оплошность и успокаивают собеседника.',
      'A way to accept an apology and put someone at ease over a small mistake.',
    ],
    [
      ['*nic się nie stało*, naprawdę', 'правда, ничего страшного', 'really, it’s all right'],
      ['spokojnie, *nic się nie stało*', 'спокойно, всё в порядке', 'it’s all right, don’t worry'],
      ['*nic się nie stało*, zdążymy', 'ничего страшного, успеем', 'no harm done, we’ll make it'],
      [
        'przecież *nic się nie stało*',
        'да ведь ничего страшного не случилось',
        'there’s no harm done',
      ],
    ],
    [
      [
        '– Wylałam trochę kawy. – *Nic się nie stało*, tu są ręczniki.',
        '– Я немного пролила кофе. – Ничего страшного, вот полотенца.',
        '– I’ve spilt a bit of coffee. – It’s OK, here are some towels.',
      ],
      [
        '*Nic się nie stało*, ta rysa już tu była.',
        'Всё в порядке, эта царапина уже была.',
        'It’s all right, that scratch was already there.',
      ],
      [
        '– Przepraszam za pomyłkę. – *Nic się nie stało*. Mamy podobne nazwiska.',
        '– Извините за ошибку. – Ничего страшного. У нас похожие фамилии.',
        '– Sorry about the mix-up. – No harm done. Our surnames are similar.',
      ],
    ],
    [
      ['oj tam, *nic się nie stało*', 'да ладно, ничего страшного', 'oh, don’t worry about it'],
      [
        '*nic się nie stało*, nie przepraszaj',
        'всё нормально, не извиняйся',
        'it’s all right, no need to apologise',
      ],
    ],
    [
      'Подходит и другу, и незнакомцу. Вопрос Nic ci się nie stało? после падения означает «Всё в порядке? Ничего не болит?»',
      'You can say this to a friend or a stranger. After a fall, Nic ci się nie stało? asks if the person is hurt.',
    ]
  ),
  'nie przejmuj się': page(
    [
      'Mówisz tak komuś, kto za bardzo martwi się tym, co się stało.',
      'Так успокаивают того, кто расстроился и всё ещё думает о случившемся.',
      'You say this to reassure someone who keeps worrying about what happened.',
    ],
    [
      ['*nie przejmuj się* tym', 'не переживай из-за этого', 'don’t worry about that'],
      [
        '*nie przejmuj się* krytyką',
        'не принимай критику близко к сердцу',
        'don’t take the criticism to heart',
      ],
      ['*nie przejmuj się* mną', 'обо мне не беспокойся', 'don’t worry about me'],
      [
        '*nie przejmujcie się* pogodą',
        'не переживайте из-за погоды',
        'don’t worry about the weather',
      ],
    ],
    [
      [
        '– Znowu pomyliłem końcówki. – *Nie przejmuj się*, wszyscy cię zrozumieli.',
        '– Опять перепутал окончания. – Не переживай, тебя все поняли.',
        '– I got the endings wrong again. – Don’t worry, everyone understood you.',
      ],
      [
        '*Nie przejmuj się* bałaganem, przyszłam do ciebie, a nie do twoich mebli.',
        'Не переживай из-за беспорядка, я пришла к тебе, а не к твоей мебели.',
        'Don’t worry about the mess. I came to see you, not your furniture.',
      ],
      [
        '*Proszę się nie przejmować*, ten błąd można poprawić od razu.',
        'Пожалуйста, не переживайте, эту ошибку можно исправить прямо сейчас.',
        'Please don’t worry, we can fix that mistake straight away.',
      ],
    ],
    [
      ['*nie przejmuj się* na zapas', 'не переживай заранее', 'don’t worry in advance'],
      [
        '*nie przejmuj się* tak bardzo',
        'не переживай так сильно',
        'don’t let it get to you so much',
      ],
    ],
    [
      'С друзьями говорят Nie przejmuj się. Вежливый вариант для одного незнакомого человека — Proszę się nie przejmować.',
      'Use Nie przejmuj się with someone you call ty. Proszę się nie przejmować is a polite way to reassure a stranger.',
    ]
  ),
  'mów śmiało': page(
    [
      'Zachęcasz kogoś do rozmowy, bo widzisz, że nie wie, czy może o coś zapytać.',
      'Так подбадривают того, кто сомневается, стоит ли что-то сказать.',
      'You’re inviting someone to say what they’ve been hesitant to bring up.',
    ],
    [
      ['no, *mów śmiało*', 'ну, говори смелее', 'go ahead, don’t be shy'],
      ['*mów śmiało*, słucham', 'говори, я слушаю', 'go ahead, I’m listening'],
      [
        '*mów śmiało*, nie obrażę się',
        'говори как есть, я не обижусь',
        'speak your mind, I won’t take offence',
      ],
      [
        '*mówcie śmiało*, co myślicie',
        'смело говорите, что думаете',
        'feel free to say what you think',
      ],
    ],
    [
      [
        '– Mam jedną uwagę do projektu. – *Mów śmiało*, jeszcze możemy coś zmienić.',
        '– У меня одно замечание к проекту. – Говори, мы ещё можем кое-что изменить.',
        '– I’ve got one comment on the project. – Go ahead, we can still make changes.',
      ],
      [
        'Jeśli coś ci nie pasuje, *mów śmiało*.',
        'Если тебя что-то не устраивает, скажи прямо.',
        'If something doesn’t suit you, feel free to say so.',
      ],
      [
        '– To dość osobiste pytanie. – *Mów śmiało*, znamy się od szkoły.',
        '– Это довольно личный вопрос. – Спрашивай, не стесняйся, мы со школы знакомы.',
        '– It’s quite a personal question. – Go ahead, we’ve known each other since school.',
      ],
    ],
    [
      ['*mów śmiało*, o co chodzi', 'смело рассказывай, в чём дело', 'go on, tell me what’s up'],
      [
        'jeśli masz pomysł, *mów śmiało*',
        'если есть идея, смело предлагай',
        'if you’ve got an idea, speak up',
      ],
    ],
    [
      'Śmiało здесь даёт собеседнику понять, что можно говорить свободно. Просьба говорить громче звучит Mów głośniej.',
      'Śmiało gives the other person permission to speak freely. To ask for more volume, say Mów głośniej.',
    ]
  ),
  'nie rób sobie kłopotu': page(
    [
      'Dziękujesz za propozycję i dajesz znać, że nie chcesz dokładać komuś pracy.',
      'Так вежливо отказываются от помощи, чтобы не обременять другого человека.',
      'You appreciate an offer but don’t want to put the other person to any trouble.',
    ],
    [
      [
        '*nie rób sobie kłopotu* z obiadem',
        'не хлопочи из-за обеда',
        'don’t go to any trouble over lunch',
      ],
      [
        '*nie rób sobie kłopotu* z noclegiem',
        'не утруждай себя поисками ночлега',
        'don’t go to any trouble finding me a place to stay',
      ],
      ['tylko *nie rób sobie kłopotu*', 'только не утруждай себя', 'just don’t go to any trouble'],
      [
        'naprawdę, *nie rób sobie kłopotu*',
        'правда, не стоит утруждаться',
        'really, please don’t put yourself out',
      ],
    ],
    [
      [
        '– Upiekę coś na jutro. – *Nie rób sobie kłopotu*, mamy jeszcze sernik.',
        '– Испеку что-нибудь на завтра. – Не утруждай себя, у нас ещё остался чизкейк.',
        '– I’ll bake something for tomorrow. – Don’t go to any trouble, we’ve still got cheesecake.',
      ],
      [
        '*Nie róbcie sobie kłopotu*, przywiozę własny śpiwór.',
        'Не хлопочите, я привезу свой спальник.',
        'Don’t put yourselves out, I’ll bring my own sleeping bag.',
      ],
      [
        'Dziękuję, ale proszę *nie robić sobie kłopotu*. Wiem, gdzie jest przystanek.',
        'Спасибо, но не утруждайте себя. Я знаю, где остановка.',
        'Thank you, but please don’t go to any trouble. I know where the stop is.',
      ],
    ],
    [
      [
        '*nie rób sobie kłopotu*, poradzę sobie',
        'не утруждай себя, я справлюсь',
        'don’t put yourself out, I’ll manage',
      ],
      [
        '*nie rób sobie kłopotu* z mojego powodu',
        'не хлопочи из-за меня',
        'don’t go to any trouble on my account',
      ],
    ],
    [
      'Sobie показывает, что вы бережёте время собеседника. Без него Nie rób kłopotów звучит как «Не создавай проблем».',
      'Sobie makes this considerate. Nie rób kłopotów on its own sounds like “Don’t cause trouble”.',
    ]
  ),
  'możesz na mnie liczyć': page(
    [
      'Zapewniasz kogoś, że w razie potrzeby naprawdę mu pomożesz.',
      'Так обещают человеку, что в трудную минуту помогут и не подведут.',
      'You’re assuring someone you’ll be there to help when needed.',
    ],
    [
      [
        'zawsze *możesz na mnie liczyć*',
        'на меня всегда можно рассчитывать',
        'you can always count on me',
      ],
      [
        'w tej sprawie *możesz na mnie liczyć*',
        'в этом вопросе можешь на меня рассчитывать',
        'you can count on me for that',
      ],
      [
        '*możesz na mnie liczyć* o każdej porze',
        'можешь рассчитывать на меня в любое время',
        'you can count on me any time',
      ],
      ['*możecie na mnie liczyć*', 'на меня можете рассчитывать', 'you can all count on me'],
    ],
    [
      [
        '– Odbierzesz jutro Olę z przedszkola? – Jasne, *możesz na mnie liczyć*.',
        '– Заберёшь завтра Олю из садика? – Конечно, можешь на меня рассчитывать.',
        '– Could you pick Ola up from nursery tomorrow? – Of course, you can count on me.',
      ],
      [
        'Nie znam się na komputerach, ale przy remoncie *możesz na mnie liczyć*.',
        'В компьютерах я не разбираюсь, зато с ремонтом можешь на меня рассчитывать.',
        'I’m no good with computers, but you can count on me to help with the renovation.',
      ],
      [
        'Gdyby znowu zepsuł ci się samochód, wiesz, że *możesz na mnie liczyć*.',
        'Если у тебя снова сломается машина, знай, что можешь на меня рассчитывать.',
        'If your car breaks down again, you know you can count on me.',
      ],
    ],
    [
      [
        'wiesz, że *możesz na mnie liczyć*',
        'ты же знаешь, что можешь на меня рассчитывать',
        'you know you can count on me',
      ],
      [
        '*możesz liczyć na mnie* i na Olę',
        'можешь рассчитывать на меня и на Олю',
        'you can count on Ola and me',
      ],
    ],
    [
      'После liczyć na нужен винительный падеж. Сравните na mnie, na ciebie, na nią. Порядок Możesz liczyć na mnie тоже естественен.',
      'Liczyć na takes the accusative, as in na mnie, na ciebie and na nią. Możesz liczyć na mnie is natural too.',
    ]
  ),
  'nie ma pośpiechu': page(
    [
      'Dajesz komuś znać, że ma czas i nie musi robić czegoś od razu.',
      'Так дают понять, что время есть и делать всё прямо сейчас необязательно.',
      'You’re letting someone know they have time and needn’t do it straight away.',
    ],
    [
      [
        '*nie ma pośpiechu* z odpowiedzią',
        'с ответом можно не спешить',
        'there’s no rush to reply',
      ],
      ['*nie ma pośpiechu* z decyzją', 'с решением можно не спешить', 'there’s no rush to decide'],
      [
        'spokojnie, *nie ma pośpiechu*',
        'спокойно, спешить некуда',
        'take your time, there’s no rush',
      ],
      ['na razie *nie ma pośpiechu*', 'пока можно не торопиться', 'there’s no rush for now'],
    ],
    [
      [
        '– Jeszcze szukam karty. – *Nie ma pośpiechu*, proszę spokojnie poszukać.',
        '– Я ещё ищу карту. – Не спешите, поищите спокойно.',
        '– I’m still looking for my card. – There’s no rush, take your time.',
      ],
      [
        'Książkę oddasz mi po wakacjach, *nie ma pośpiechu*.',
        'Книгу вернёшь мне после каникул, можно не спешить.',
        'You can give me the book back after the holidays, there’s no rush.',
      ],
      [
        'Zamkną dopiero o ósmej, więc *nie ma pośpiechu*.',
        'Закроют только в восемь, так что можно не спешить.',
        'They don’t close until eight, so there’s no rush.',
      ],
    ],
    [
      [
        '*nie ma pośpiechu*, mamy czas',
        'спешить некуда, время есть',
        'there’s no rush, we’ve got time',
      ],
      ['jeśli *nie ma pośpiechu*', 'если это не срочно', 'if there’s no rush'],
    ],
    [
      'Эта фраза подходит и другу, и клиенту. Чтобы уточнить срочность, можно спросить Czy to pilne? — «Это срочно?»',
      'This works with friends and customers alike. To check how soon something is needed, ask Czy to pilne?',
    ]
  ),
  'nic na siłę': page(
    [
      'Ktoś może odmówić albo z czegoś zrezygnować. Nie będziesz go namawiać.',
      'Так дают понять, что человек вправе отказаться и его не будут уговаривать.',
      'You’re saying it’s fine to say no or back out. You won’t push it.',
    ],
    [
      ['*nic na siłę*, jak wolisz', 'как хочешь, я не настаиваю', 'no pressure, it’s up to you'],
      ['ale *nic na siłę*', 'но я не настаиваю', 'but no pressure'],
      [
        'spokojnie, *nic na siłę*',
        'всё нормально, никто не заставляет',
        'it’s fine, no one’s making you',
      ],
      [
        '*nic na siłę*, możemy poczekać',
        'не будем торопить события, можем подождать',
        'let’s not force it, we can wait',
      ],
    ],
    [
      [
        '– Wszyscy śpiewają? – Nie, *nic na siłę*. Możesz po prostu słuchać.',
        '– Все поют? – Нет, никто не заставляет. Можно просто послушать.',
        '– Does everyone sing? – No, there’s no pressure. You can just listen.',
      ],
      [
        'Chętnie cię poznamy, ale *nic na siłę*.',
        'Будем рады познакомиться, но не настаиваем.',
        'We’d love to meet you, but no pressure.',
      ],
      [
        'Jeśli nie chcesz o tym mówić, to *nic na siłę*.',
        'Если не хочется об этом говорить, не надо.',
        'If you don’t feel like talking about it, no pressure.',
      ],
    ],
    [
      [
        'chętnie, ale *nic na siłę*',
        'с удовольствием, но только если хочешь',
        'I’d love to, but only if you fancy it',
      ],
      ['u nas *nic na siłę*', 'у нас никого не заставляют', 'it’s all optional here'],
    ],
    [
      'В приглашении это «как хочешь, я не настаиваю». С вещами смысл бывает буквальным. Nie ciągnij na siłę — «Не тяни силой».',
      'In an invitation this means “no pressure”. With objects na siłę may be literal. Nie ciągnij na siłę means “Don’t force it”.',
    ]
  ),
  'przykro mi': page(
    [
      'Ktoś mówi o czymś smutnym. Pokazujesz, że przejmujesz się tym, co go spotkało.',
      'Так выражают сочувствие человеку, у которого что-то случилось.',
      'A way to show sympathy when someone tells you about something upsetting.',
    ],
    [
      ['bardzo *mi przykro*', 'мне очень жаль', 'I’m so sorry'],
      ['*przykro mi* to słyszeć', 'мне жаль это слышать', 'I’m sorry to hear that'],
      [
        'tak *mi przykro* z tego powodu',
        'мне так жаль, что это случилось',
        'I’m so sorry about that',
      ],
      ['*przykro mi*, że tak wyszło', 'жаль, что так вышло', 'I’m sorry it turned out that way'],
    ],
    [
      [
        '– Nasz pies zaginął. – *Przykro mi*. Pomogę wam go szukać.',
        '– У нас пропала собака. – Очень сочувствую. Помогу вам её искать.',
        '– Our dog’s gone missing. – I’m so sorry. I’ll help you look for him.',
      ],
      [
        'Bardzo *mi przykro*, że nie udało wam się spotkać.',
        'Мне очень жаль, что вам не удалось встретиться.',
        'I’m so sorry you didn’t get to meet.',
      ],
      [
        '*Przykro mi*, ale nie mam już wolnych miejsc na piątek.',
        'Мне очень жаль, но на пятницу мест уже нет.',
        'I’m sorry, but I have no spaces left for Friday.',
      ],
    ],
    [
      ['*przykro mi* z powodu straty', 'примите мои соболезнования', 'I’m sorry for your loss'],
      ['*przykro mi*, ale…', 'мне жаль, но…', 'I’m sorry, but…'],
    ],
    [
      'Для сочувствия достаточно Przykro mi. Если нужно извиниться за собственный поступок, лучше прямо сказать Przepraszam.',
      'Przykro mi can simply express sympathy. To apologise for something you did, use Przepraszam.',
    ]
  ),
  'co za pech': page(
    [
      'Coś się nie udało, choć nikt nie zawinił. Tak reagujesz na własne lub cudze niepowodzenie.',
      'Так реагируют на досадное невезение, своё или чужое.',
      'You’re frustrated at a stroke of bad luck, or you feel for someone who’s had one.',
    ],
    [
      ['no *co za pech*', 'ну и невезение', 'oh, what rotten luck'],
      [
        '*co za pech*, akurat dziś',
        'вот не повезло, именно сегодня',
        'just my luck, today of all days',
      ],
      [
        '*co za pech*, znowu to samo',
        'ну что за невезение, опять то же самое',
        'what bad luck, the same thing again',
      ],
      ['*co za pech* z tym autem', 'ну и не везёт с этой машиной', 'what bad luck with that car'],
    ],
    [
      [
        '– Pani przede mną kupiła ostatni bilet. – *Co za pech*!',
        '– Последний билет купила женщина передо мной. – Вот не повезло!',
        '– The woman in front of me bought the last ticket. – What bad luck!',
      ],
      [
        '*Co za pech*, jedziemy nad morze i właśnie zaczyna padać.',
        'Вот невезение, едем на море, и как раз начинается дождь.',
        'Just our luck, we’re off to the seaside and it’s starting to rain.',
      ],
      [
        '– Znowu zamknięte? – Tak, *co za pech*, dziś mają szkolenie.',
        '– Опять закрыто? – Да, вот не повезло, у них сегодня обучение.',
        '– Closed again? – Yes, just our luck, they’ve got training today.',
      ],
    ],
    [
      [
        '*co za pech* na samym starcie',
        'вот не повезло с самого начала',
        'what bad luck right at the start',
      ],
      ['*co za pech* z pogodą', 'ну и не повезло с погодой', 'what rotten luck with the weather'],
    ],
    [
      'Годится для мелкой неприятности вроде опоздания на автобус. В ответ на серьёзную потерю уместнее Bardzo mi przykro.',
      'Good for a small mishap such as missing a bus. For a serious loss, Bardzo mi przykro is more considerate.',
    ]
  ),
  'wracaj do zdrowia': page(
    [
      'Życzysz chorej osobie, żeby wkrótce poczuła się dobrze.',
      'Так желают больному поскорее поправиться.',
      'You’re wishing someone who’s unwell a speedy recovery.',
    ],
    [
      ['*wracaj do zdrowia*, babciu', 'поправляйся, бабушка', 'get well soon, Gran'],
      ['*wracaj szybko do zdrowia*', 'поправляйся скорее', 'get better soon'],
      ['*wracajcie do zdrowia*', 'выздоравливайте все', 'get well soon, all of you'],
      ['*wracaj do zdrowia*, czekamy', 'поправляйся, мы тебя ждём', 'get well soon, we miss you'],
    ],
    [
      [
        '– Mam jeszcze tydzień zwolnienia. – *Wracaj do zdrowia*, z resztą sobie poradzimy.',
        '– У меня ещё неделя больничного. – Поправляйся, с остальным мы справимся.',
        '– I’ve got another week off sick. – Get well soon, we’ll manage the rest.',
      ],
      [
        'Nie musisz odpisywać. Śpij i *wracaj do zdrowia*.',
        'Можешь не отвечать. Спи и поправляйся.',
        'No need to reply. Get some sleep and feel better soon.',
      ],
      [
        'Cała klasa wołała przez telefon „*Wracaj do zdrowia*, Zuziu!”',
        'Весь класс кричал в трубку «Поправляйся, Зуся!»',
        'The whole class shouted “Get well soon, Zuzia!” down the phone.',
      ],
    ],
    [
      ['odpoczywaj i *wracaj do zdrowia*', 'отдыхай и поправляйся', 'rest up and get better'],
      [
        'trzymaj się i *wracaj do zdrowia*',
        'держись и выздоравливай',
        'take care and get well soon',
      ],
    ],
    [
      'Друзьям пишут Wracaj do zdrowia! В сообщении преподавателю или коллеге, с которым вы на «вы», подойдёт Życzę szybkiego powrotu do zdrowia.',
      'Use Wracaj do zdrowia with friends. Życzę szybkiego powrotu do zdrowia suits a teacher or colleague you address formally.',
    ]
  ),
  'od czego są przyjaciele': page(
    [
      'Ktoś ci dziękuje za pomoc. Dla ciebie to naturalne, bo się przyjaźnicie.',
      'Так отвечают на благодарность друга, которому помогли без всяких условий.',
      'A friendly reply to thanks that treats helping each other as a natural part of friendship.',
    ],
    [
      [
        'no bo *od czego są przyjaciele*?',
        'а на что же друзья?',
        'after all, what are friends for?',
      ],
      ['a *od czego są przyjaciele*?', 'а друзья тогда на что?', 'well, what are friends for?'],
      [
        'przecież *od tego są przyjaciele*',
        'друзья ведь для этого и нужны',
        'that’s what friends are for',
      ],
      ['*od czego są przyjaciółki*?', 'а подруги на что?', 'what are girlfriends for?'],
    ],
    [
      [
        '– Bez ciebie bym nie zdążył. – *Od czego są przyjaciele*?',
        '– Без тебя я бы не успел. – А на что тогда друзья?',
        '– I wouldn’t have made it in time without you. – What are friends for?',
      ],
      [
        '– Ile ci oddać za benzynę? – Daj spokój, *od czego są przyjaciele*?',
        '– Сколько тебе отдать за бензин? – Да брось, друзья на что?',
        '– What do I owe you for petrol? – Forget it, what are friends for?',
      ],
      [
        '– Anka, jak ja ci się odwdzięczę? – No co ty, *od czego są przyjaciółki*?',
        '– Анка, как я тебя отблагодарю? – Да ты что, на что же подруги?',
        '– Anka, how can I ever repay you? – Don’t be silly, what are friends for?',
      ],
    ],
    [
      [
        'nie dziękuj, *od czego są przyjaciele*?',
        'не благодари, друзья на что?',
        'no need to thank me, what are friends for?',
      ],
      [
        '*od czego są przyjaciele*, jak nie od tego?',
        'если не для этого, то зачем нужны друзья?',
        'what else are friends for?',
      ],
    ],
    [
      'Вопрос риторический, ответа не ждут. В такой ситуации можно и утвердительно сказать Od tego są przyjaciele — «Для этого и нужны друзья».',
      'It’s a rhetorical question. The statement Od tego są przyjaciele means “That’s what friends are for”.',
    ]
  ),
  'dobrze, że jesteś': page(
    [
      'Cieszysz się, że ktoś jest obok, zwłaszcza gdy potrzebujesz jego pomocy albo towarzystwa.',
      'Так говорят, когда рады чьему-то присутствию, особенно если нужна помощь или компания.',
      'You’re glad to have someone with you, especially when you need help or company.',
    ],
    [
      ['jak *dobrze, że jesteś*', 'как же хорошо, что ты здесь', 'I’m so glad you’re here'],
      ['*dobrze, że jesteś* obok', 'хорошо, что ты рядом', 'I’m glad you’re close by'],
      ['*dobrze, że już jesteś*', 'хорошо, что ты уже здесь', 'I’m glad you’re here now'],
      ['*dobrze, że jesteście*', 'как хорошо, что вы здесь', 'I’m glad you’re all here'],
    ],
    [
      [
        '– To ja. – *Dobrze, że jesteś*, właśnie szukam kogoś do pary.',
        '– Это я. – Как хорошо, что ты здесь, я как раз ищу себе пару.',
        '– It’s me. – I’m glad you’re here, I’m looking for a partner.',
      ],
      [
        '*Dobrze, że jesteś*. W poczekalni zawsze się denerwuję.',
        'Хорошо, что ты рядом. В приёмной я всегда нервничаю.',
        'I’m glad you’re here. Waiting rooms always make me nervous.',
      ],
      [
        'Nie musisz nic mówić. Po prostu *dobrze, że jesteś*.',
        'Можешь ничего не говорить. Просто хорошо, что ты рядом.',
        'You don’t have to say anything. I’m just glad you’re here.',
      ],
    ],
    [
      ['*dobrze, że jesteś* z nami', 'как хорошо, что ты с нами', 'I’m glad you’re with us'],
      ['*dobrze, że jesteś* w domu', 'хорошо, что ты дома', 'I’m glad you’re home'],
    ],
    [
      'Если нужно подчеркнуть именно приход, можно сказать Dobrze, że przyszedłeś мужчине и Dobrze, że przyszłaś женщине. Jesteś подходит в обоих случаях.',
      'To stress the arrival, say Dobrze, że przyszedłeś to a man or Dobrze, że przyszłaś to a woman. Jesteś works for either.',
    ]
  ),
  'wierzę w ciebie': page(
    [
      'Pokazujesz komuś, że wierzysz w jego możliwości i spodziewasz się, że sobie poradzi.',
      'Так подбадривают человека, показывая, что верят в его силы.',
      'You’re telling someone you trust their abilities and think they can do it.',
    ],
    [
      ['naprawdę *wierzę w ciebie*', 'я правда в тебя верю', 'I really believe in you'],
      ['ja *w ciebie wierzę*', 'а я в тебя верю', 'I believe in you, I do'],
      ['*wierzymy w ciebie*', 'мы в тебя верим', 'we believe in you'],
      ['*wierzę w was* oboje', 'я верю в вас обоих', 'I believe in both of you'],
    ],
    [
      [
        '– To mój pierwszy występ. – Wiem. *Wierzę w ciebie*, będę w pierwszym rzędzie.',
        '– Это моё первое выступление. – Знаю. Я в тебя верю и буду в первом ряду.',
        '– It’s my first performance. – I know. I believe in you. I’ll be in the front row.',
      ],
      [
        'Przed egzaminem dostałam od taty SMS-a z krótkim „*Wierzę w ciebie*”.',
        'Перед экзаменом я получила от папы короткое сообщение «Верю в тебя».',
        'Before the exam I got a short text from Dad saying “I believe in you”.',
      ],
      [
        'Nawet jeśli inni wątpią, ja *w ciebie wierzę*.',
        'Даже если другие сомневаются, я в тебя верю.',
        'Even if others have doubts, I believe in you.',
      ],
    ],
    [
      [
        '*wierzę w ciebie* całym sercem',
        'всем сердцем верю в тебя',
        'I believe in you with all my heart',
      ],
      [
        'pamiętaj, że *wierzę w ciebie*',
        'помни, что я в тебя верю',
        'remember that I believe in you',
      ],
    ],
    [
      'Wierzę w ciebie — «верю в твои силы». Уберите w и измените местоимение, и получится Wierzę ci — «я верю твоим словам».',
      'Wierzę w ciebie expresses confidence in someone. Wierzę ci means you believe what they’re telling you.',
    ]
  ),
  'dobra robota': page(
    [
      'Chwalisz kogoś za to, że dobrze coś zrobił.',
      'Так хвалят за хорошо выполненное дело.',
      'You’re praising someone for a job well done.',
    ],
    [
      ['naprawdę *dobra robota*', 'и правда отличная работа', 'a really good job'],
      ['*dobra robota*, ekipo', 'отличная работа, команда', 'great work, team'],
      ['brawo, *dobra robota*', 'браво, молодцы', 'bravo, good job'],
      ['kawał *dobrej roboty*', 'большая и хорошо проделанная работа', 'a great piece of work'],
    ],
    [
      [
        '– Sama złożyłaś tę szafę? *Dobra robota*! – I nie została mi ani jedna śrubka.',
        '– Сама собрала этот шкаф? Молодец! – И у меня не осталось ни одного лишнего винтика.',
        '– Did you put that wardrobe together yourself? Well done! – And I haven’t got a single screw left over.',
      ],
      [
        '*Dobra robota*, chłopaki! Teraz piłka trafiła prosto do bramki.',
        'Молодцы, ребята! Теперь мяч попал точно в ворота.',
        'Good work, lads! That time the ball went straight into the net.',
      ],
      [
        'Dzięki za poprawki. To naprawdę kawał *dobrej roboty*.',
        'Спасибо за правки. Тут и правда проделана отличная работа.',
        'Thanks for the edits. That’s a really fine piece of work.',
      ],
    ],
    [
      [
        '*dobra robota* przy remoncie',
        'отлично поработали над ремонтом',
        'great work on the renovation',
      ],
      ['to była *dobra robota*', 'это было отлично сделано', 'that was a job well done'],
    ],
    [
      'Отдельная реплика Dobra robota! звучит как похвала. В предложении Szukam dobrej roboty слово robota может означать работу или место работы.',
      'As a reply, Dobra robota! is praise. In Szukam dobrej roboty, robota means a job.',
    ]
  ),
  'tak trzymaj': page(
    [
      'Podoba ci się to, co ktoś robi. Zachęcasz go, żeby robił tak dalej.',
      'Так хвалят за успехи и предлагают продолжать в том же духе.',
      'You like how someone’s doing and want to encourage them to carry on.',
    ],
    [
      ['brawo, *tak trzymaj*', 'молодец, так держать', 'great, keep it up'],
      ['dalej *tak trzymaj*', 'продолжай в том же духе', 'keep up the good work'],
      ['*tak trzymajcie*, dziewczyny', 'так держать, девчонки', 'keep it up, girls'],
      [
        'świetnie ci idzie, *tak trzymaj*',
        'у тебя отлично получается, так держать',
        'you’re doing brilliantly, keep it up',
      ],
    ],
    [
      [
        '– Przebiegłam dziś dwa kilometry bez przerwy! – *Tak trzymaj*!',
        '– Сегодня я пробежала два километра без остановки! – Так держать!',
        '– I ran two kilometres without stopping today! – Keep it up!',
      ],
      [
        'Po pierwszym miesiącu w pracy usłyszałem od szefowej krótkie „*Tak trzymaj*!”.',
        'После первого месяца работы я услышал от начальницы короткое «Так держать!»',
        'At the end of my first month at work, my manager simply said, “Keep it up!”',
      ],
      [
        'Wygraliście trzeci mecz z rzędu. *Tak trzymajcie*!',
        'Вы выиграли третий матч подряд. Так держать!',
        'You’ve won three matches in a row. Keep it up!',
      ],
    ],
    [
      ['super, *tak trzymaj*', 'класс, так держать', 'brilliant, keep it up'],
      ['*tak trzymaj* do końca', 'держи этот темп до конца', 'keep it up to the end'],
    ],
    [
      'Trzymaj się! без tak и с się обычно значит «держись» или «бывай». Хвалят за успехи словами Tak trzymaj!',
      'Trzymaj się! with się and no tak usually means “take care” or “hang in there”. For encouragement after a success, use Tak trzymaj!',
    ]
  ),
  'jeszcze nic straconego': page(
    [
      'Ktoś myśli, że szansa już minęła. Pokazujesz, że wciąż można coś zrobić.',
      'Человеку кажется, что шанс упущен, а вы подсказываете, как ещё можно всё исправить.',
      'Someone thinks they’ve missed their chance. You point out that there’s still a way forward.',
    ],
    [
      [
        'spokojnie, *jeszcze nic straconego*',
        'спокойно, ещё не всё потеряно',
        'don’t worry, there’s still a chance',
      ],
      ['ale *jeszcze nic straconego*', 'но ещё не всё потеряно', 'but all is not lost'],
      ['może *jeszcze nic straconego*', 'может, ещё не всё потеряно', 'maybe it’s not too late'],
      [
        '*nic straconego*, spróbujmy jutro',
        'ничего, попробуем завтра',
        'no harm done, let’s try tomorrow',
      ],
    ],
    [
      [
        '– Wszystkie bilety wyprzedane. – *Jeszcze nic straconego*, czasem ktoś oddaje bilet do kasy.',
        '– Все билеты проданы. – Ещё не всё потеряно, иногда кто-нибудь сдаёт билет в кассу.',
        '– All the tickets are sold out. – There’s still a chance, people sometimes return tickets to the box office.',
      ],
      [
        'Przegrywamy jednym punktem, ale *jeszcze nic straconego*.',
        'Мы проигрываем одно очко, но ещё не всё потеряно.',
        'We’re one point behind, but it’s not over yet.',
      ],
      [
        '– Nie mam zdjęcia do wniosku. – *Nic straconego*, fotograf jest obok.',
        '– У меня нет фотографии для заявления. – Ничего, фотограф тут рядом.',
        '– I haven’t got a photo for the application. – No worries, there’s a photographer next door.',
      ],
    ],
    [
      [
        '*jeszcze nic straconego*, mamy czas',
        'ещё не всё потеряно, время есть',
        'it’s not too late, we’ve got time',
      ],
      [
        '*jeszcze nic straconego*, da się to naprawić',
        'ещё не всё потеряно, это можно починить',
        'all is not lost, we can fix it',
      ],
    ],
    [
      'Можно сказать короче, Nic straconego! После nic здесь нужна форма straconego, как в nic nowego — «ничего нового».',
      'The shorter Nic straconego! also works. The ending in straconego follows the same pattern as nic nowego, “nothing new”.',
    ]
  ),
  'coś wymyślimy': page(
    [
      'Nie masz jeszcze gotowego pomysłu, ale chcesz wspólnie poszukać rozwiązania.',
      'Решения пока нет, но вы предлагаете вместе найти выход.',
      'You haven’t got a solution yet, but you want to work one out together.',
    ],
    [
      [
        'spokojnie, *coś wymyślimy*',
        'спокойно, что-нибудь придумаем',
        'don’t worry, we’ll think of something',
      ],
      [
        'na pewno *coś wymyślimy*',
        'мы обязательно что-нибудь придумаем',
        'we’re bound to think of something',
      ],
      [
        'razem *coś wymyślimy*',
        'вместе что-нибудь придумаем',
        'we’ll come up with something together',
      ],
      [
        'do jutra *coś wymyślimy*',
        'к завтрашнему дню что-нибудь придумаем',
        'we’ll think of something by tomorrow',
      ],
    ],
    [
      [
        '– A jeśli będzie padać na pikniku? – *Coś wymyślimy*. Mam duży garaż.',
        '– А если на пикнике пойдёт дождь? – Что-нибудь придумаем. У меня большой гараж.',
        '– What if it rains at the picnic? – We’ll think of something. I’ve got a big garage.',
      ],
      [
        'Daj nam dziesięć minut, *coś wymyślimy*.',
        'Дай нам десять минут, мы что-нибудь придумаем.',
        'Give us ten minutes, we’ll come up with something.',
      ],
      [
        '– Nie mam z kim zostawić kota. – Zadzwoń wieczorem, *coś wymyślimy*.',
        '– Мне не с кем оставить кота. – Позвони вечером, что-нибудь придумаем.',
        '– I’ve got no one to look after the cat. – Call this evening, we’ll work something out.',
      ],
    ],
    [
      [
        'jeszcze *coś wymyślimy*',
        'мы ещё что-нибудь придумаем',
        'we can still come up with something',
      ],
      [
        'daj znać, *coś wymyślimy*',
        'дай знать, что-нибудь придумаем',
        'let me know, we’ll work something out',
      ],
    ],
    [
      'Окончание -my уже означает «мы». Если собираетесь искать решение самостоятельно, скажите Coś wymyślę — «Я что-нибудь придумаю».',
      'The ending -my already means “we”. To take the job on yourself, say Coś wymyślę, “I’ll think of something”.',
    ]
  ),
  'jakoś to będzie': page(
    [
      'Nie wiesz, jak potoczą się sprawy, ale liczysz, że wszystko skończy się dobrze.',
      'Так выражают надежду, что всё как-нибудь уладится, хотя чёткого плана пока нет.',
      'You’re hoping things will work out even though you’re not sure how.',
    ],
    [
      ['no cóż, *jakoś to będzie*', 'ну что ж, как-нибудь обойдётся', 'well, we’ll manage somehow'],
      [
        'spokojnie, *jakoś to będzie*',
        'спокойно, всё как-нибудь уладится',
        'don’t worry, things will work out',
      ],
      ['myślę, że *jakoś to będzie*', 'думаю, как-нибудь обойдётся', 'I think we’ll be all right'],
      [
        'zawsze mówi „*jakoś to będzie*”',
        'вечно говорит «как-нибудь обойдётся»',
        'always says “it’ll work out somehow”',
      ],
    ],
    [
      [
        '– A gdzie będziemy spać? – *Jakoś to będzie*. – To może jednak zarezerwujmy pokój?',
        '– А где мы будем спать? – Как-нибудь устроимся. – Может, всё-таки забронируем номер?',
        '– Where are we going to sleep? – We’ll manage somehow. – Shall we book a room anyway?',
      ],
      [
        'Pierwszy dzień w nowej pracy. Trochę się boję, ale *jakoś to będzie*.',
        'Первый день на новой работе. Мне немного страшно, но как-нибудь справлюсь.',
        'First day in a new job. I’m a bit nervous, but I’ll manage somehow.',
      ],
      [
        'Samo „*jakoś to będzie*” nie wystarczy, musimy mieć plan.',
        'Одного «как-нибудь обойдётся» мало, нам нужен план.',
        'Saying “it’ll be fine” won’t be enough, we need a plan.',
      ],
    ],
    [
      [
        'liczyć na to, że *jakoś to będzie*',
        'надеяться, что всё как-нибудь обойдётся',
        'to hope it’ll all work out somehow',
      ],
      [
        'podejście „*jakoś to będzie*”',
        'подход «авось обойдётся»',
        'a “we’ll muddle through” attitude',
      ],
    ],
    [
      'Среди друзей это может подбодрить. Если от вас ждут конкретного решения, та же фраза звучит как «авось обойдётся».',
      'With friends this can be reassuring. If someone wants a concrete plan, it can sound as if you’re leaving things to chance.',
    ]
  ),
  'trudno się mówi': page(
    [
      'Coś poszło nie po twojej myśli, ale akceptujesz sytuację i idziesz dalej.',
      'Так мирятся с неприятностью, когда уже ничего не изменить.',
      'You accept a disappointment and move on because there’s nothing you can do about it.',
    ],
    [
      ['no to *trudno się mówi*', 'ну что ж, ничего не поделаешь', 'oh well, that’s that'],
      ['*trudno się mówi*, bywa', 'что поделаешь, бывает', 'oh well, these things happen'],
      ['*trudno się mówi*, następnym razem', 'ну ладно, в следующий раз', 'oh well, next time'],
      [
        'jak nie, to *trudno się mówi*',
        'а если нет, ну что ж, ничего не поделаешь',
        'if not, so be it',
      ],
    ],
    [
      [
        '– Ostatni autobus już pojechał. – *Trudno się mówi*, wrócimy pieszo.',
        '– Последний автобус уже ушёл. – Что поделаешь, вернёмся пешком.',
        '– The last bus has gone. – Oh well, we’ll walk home.',
      ],
      [
        'Chciałem miejsce przy oknie, ale *trudno się mówi*, zostało tylko to przy drzwiach.',
        'Я хотел место у окна, но что поделаешь, осталось только у двери.',
        'I wanted a window seat but, oh well, the only one left was by the door.',
      ],
      [
        'Nie przyjęli mojego zdjęcia na wystawę. *Trudno się mówi*, mam już pomysł na następne.',
        'Мою фотографию не взяли на выставку. Ну что ж, у меня уже есть идея для следующей.',
        'They didn’t pick my photo for the exhibition. Oh well, I’ve already got an idea for the next one.',
      ],
    ],
    [
      [
        '*trudno się mówi* i żyje się dalej',
        'ничего не поделаешь, жизнь продолжается',
        'oh well, life goes on',
      ],
      [
        '*mówi się trudno* i idzie się dalej',
        'что поделаешь, идём дальше',
        'you shrug it off and move on',
      ],
    ],
    [
      'О своей неудаче так говорят с лёгкой досадой. В ответ на чужое горе это прозвучит равнодушно. Не путайте с Trudno mi mówić — «Мне трудно говорить».',
      'A rueful response to your own bad luck. It can sound cold in reply to someone else’s distress. Trudno mi mówić means “I find it hard to speak”.',
    ]
  ),
  'masz to jak w banku': page(
    [
      'Obiecujesz coś z całym przekonaniem albo mówisz, że ktoś na pewno coś dostanie.',
      'Так уверенно обещают что-то или говорят, что человек точно получит желаемое.',
      'You’re making a firm promise or saying someone is certain to get something.',
    ],
    [
      [
        'u mnie *masz to jak w banku*',
        'с моей стороны это гарантировано',
        'you can count on me for that',
      ],
      [
        '*masz to jak w banku*, obiecuję',
        'можешь не сомневаться, обещаю',
        'you can bank on it, I promise',
      ],
      ['*macie to jak w banku*', 'вам это точно обеспечено', 'you can all count on it'],
      ['podwyżkę *masz jak w banku*', 'прибавка у тебя в кармане', 'that pay rise is in the bag'],
    ],
    [
      [
        '– Pamiętasz o moich biletach? – *Masz to jak w banku*, już stoję w kolejce.',
        '– Помнишь про мои билеты? – Можешь не сомневаться, я уже стою в очереди.',
        '– You remember my tickets? – You can bank on it, I’m already in the queue.',
      ],
      [
        'Przy takim wyniku miejsce w finale *masz jak w banku*.',
        'С таким результатом место в финале у тебя в кармане.',
        'With a score like that, your place in the final is in the bag.',
      ],
      [
        '– Pożyczysz mi jutro rower? – *Masz to jak w banku*. Tylko przypomnij mi wieczorem.',
        '– Одолжишь мне завтра велосипед? – Считай, что он твой. Только напомни мне вечером.',
        '– Can I borrow your bike tomorrow? – You bet. Just remind me this evening.',
      ],
    ],
    [
      [
        'rewanż *masz jak w banku*',
        'ответная услуга тебе обеспечена',
        'I’ll definitely return the favour',
      ],
      [
        '*masz to jak w banku*, słowo daję',
        'обещаю, можешь не сомневаться',
        'you can bank on it, you have my word',
      ],
    ],
    [
      'Вместо to можно назвать, что именно гарантировано. В шутку так обещают и неприятность. Mandat masz jak w banku — «Штраф тебе обеспечен».',
      'Replace to with what’s guaranteed. It can also be a wry warning. Mandat masz jak w banku means “You’re bound to get a fine”.',
    ]
  ),
};
