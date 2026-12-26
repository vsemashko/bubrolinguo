import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'mieć urwanie głowy': page(
    [
      'Mieć naraz tyle pilnych spraw, że trudno znaleźć chwilę na przerwę.',
      'Быть в такой запарке, что едва успеваешь переделать все срочные дела.',
      'To have so many urgent things to do at once that it’s hard to keep up.',
    ],
    [
      ['*mam urwanie głowy* w pracy', 'у меня на работе запарка', 'I’m snowed under at work'],
      [
        'od rana *mają urwanie głowy*',
        'у них с утра дел по горло',
        'they’ve been rushed off their feet all morning',
      ],
      [
        'wczoraj *mieliśmy urwanie głowy*',
        'вчера у нас был полный аврал',
        'we were run off our feet yesterday',
      ],
      [
        '*ma teraz urwanie głowy* z przeprowadzką',
        'у неё сейчас куча хлопот с переездом',
        'she’s got her hands full with the move',
      ],
    ],
    [
      [
        '– Wpadniesz na kawę? – Dziś nie, *mam urwanie głowy*.',
        '– Зайдёшь на кофе? – Сегодня нет, у меня дел по горло.',
        '– Fancy coming over for coffee? – Not today, I’m snowed under.',
      ],
      [
        'W kwiaciarni przed Dniem Matki zawsze *mamy urwanie głowy*.',
        'В цветочном магазине у нас перед Днём матери всегда аврал.',
        'We’re always rushed off our feet at the flower shop before Mother’s Day.',
      ],
      [
        'Odkąd otworzyły drugą kawiarnię, obie siostry *mają urwanie głowy*.',
        'С тех пор как сёстры открыли вторую кофейню, у обеих дел невпроворот.',
        'Both sisters have been flat out since they opened their second café.',
      ],
    ],
    [
      ['istne *urwanie głowy*', 'сплошная запарка', 'a really hectic time'],
      [
        '*mieć urwanie głowy* z zamówieniami',
        'быть заваленным заказами',
        'to be snowed under with orders',
      ],
    ],
    [
      'В разговоре можно и без mieć. «Ale dziś urwanie głowy!» значит «Ну и запарка сегодня!». В письме клиенту подойдёт «Mamy teraz dużo pracy».',
      'With colleagues, “Ale dziś urwanie głowy!” is enough to say how hectic things are. A more neutral way to tell a client is “Mamy teraz dużo pracy”.',
    ]
  ),
  'na już': page(
    [
      'Tak mówimy, gdy coś jest potrzebne natychmiast.',
      'Так говорят, когда ждать нельзя и что-то нужно прямо сейчас.',
      'You say this when you need something immediately.',
    ],
    [
      ['potrzebuję tego *na już*', 'мне это нужно срочно', 'I need it right away'],
      ['tłumaczenie *na już*', 'срочный перевод', 'an urgent translation'],
      ['to nie jest *na już*', 'это не срочно', 'there’s no rush'],
      ['wszystko ma być *na już*', 'всё нужно сию минуту', 'everything has to be done right now'],
    ],
    [
      [
        '– Może być jutro? – Niestety, potrzebuję tego *na już*.',
        '– Завтра подойдёт? – Увы, мне это нужно прямо сейчас.',
        '– Would tomorrow work? – I’m afraid I need it right away.',
      ],
      [
        'Szukamy hydraulika *na już*, bo z sufitu kapie woda.',
        'Нам срочно нужен сантехник, с потолка капает вода.',
        'We need a plumber straight away because water is dripping from the ceiling.',
      ],
      [
        'Dostałam trzy wiadomości z dopiskiem „*na już*”. Wszystkie od tej samej osoby.',
        'Я получила три сообщения с пометкой «срочно». Все от одного человека.',
        'I got three messages marked ‘urgent’. All from the same person.',
      ],
    ],
    [
      ['zamówienie *na już*', 'срочный заказ', 'a rush order'],
      ['czy to jest *na już*?', 'это нужно прямо сейчас?', 'do you need it straight away?'],
    ],
    [
      'Само «Na już!» может прозвучать как приказ. Вежливее уточнить срок вопросом «Czy da się to zrobić jeszcze dziś?».',
      '“Na już!” on its own can sound like an order. To ask politely if today is possible, try “Czy da się to zrobić jeszcze dziś?”.',
    ]
  ),
  'na szybko': page(
    [
      'Zrobić coś w krótkim czasie, zwykle bez długich przygotowań.',
      'Сделать что-то по-быстрому, обычно без долгой подготовки.',
      'To do something quickly, usually with very little preparation.',
    ],
    [
      ['obiad *na szybko*', 'обед на скорую руку', 'a quick lunch'],
      [
        'zrobić coś *na szybko*',
        'сделать что-нибудь по-быстрому',
        'to put something together quickly',
      ],
      ['sprawdzić *na szybko*', 'быстренько проверить', 'to have a quick look'],
      [
        '*na szybko* nic nie wymyślę',
        'так с ходу ничего не придумаю',
        'I can’t think of anything off the top of my head',
      ],
    ],
    [
      [
        '– Co dziś jemy? – Zrobię *na szybko* makaron z pesto.',
        '– Что сегодня едим? – Сварю по-быстрому макароны с песто.',
        '– What are we having today? – I’ll throw together some pasta with pesto.',
      ],
      [
        'Możesz *na szybko* zerknąć na mój mail, zanim go wyślę?',
        'Можешь быстренько глянуть моё письмо, пока я его не отправил?',
        'Could you quickly look over my email before I send it?',
      ],
      [
        'Spisałam *na szybko* adres na odwrocie paragonu.',
        'Я наспех записала адрес на обороте чека.',
        'I quickly jotted down the address on the back of a receipt.',
      ],
    ],
    [
      ['coś słodkiego *na szybko*', 'что-нибудь сладкое на скорую руку', 'a quick sweet treat'],
      ['policzyć *na szybko*', 'прикинуть на скорую руку', 'to do a quick calculation'],
    ],
    [
      '«Na szybko» отвечает на вопрос «как сделать?», а «na już» — «к какому сроку?». Устная просьба «Zerkniesz na szybko?» звучит непринуждённо.',
      '“Na szybko” is about how you do the job. “Na już” tells you when it’s due. “Zerkniesz na szybko?” is a casual way to ask for a quick look.',
    ]
  ),
  'na spokojnie': page(
    [
      'Bez pośpiechu i nerwów, kiedy można się skupić.',
      'Не торопясь и без лишних нервов, когда можно сосредоточиться.',
      'Calmly, with time to give something your full attention.',
    ],
    [
      ['omówić to *na spokojnie*', 'спокойно это обсудить', 'to talk it over without rushing'],
      ['zastanowić się *na spokojnie*', 'всё спокойно обдумать', 'to take time to think it over'],
      [
        'usiąść *na spokojnie*',
        'спокойно сесть, не отвлекаясь',
        'to sit down without distractions',
      ],
      ['wszystko *na spokojnie*', 'всё потихоньку, без суеты', 'take it all at your own pace'],
    ],
    [
      [
        '– Dzwonić teraz? – Wieczorem, wtedy pogadamy *na spokojnie*.',
        '– Позвонить сейчас? – Вечером, тогда спокойно поговорим.',
        '– Shall I call now? – This evening, when we’ll have time for a proper chat.',
      ],
      [
        'W sobotę wreszcie zjemy razem śniadanie *na spokojnie*.',
        'В субботу мы наконец сможем без спешки позавтракать вместе.',
        'On Saturday we can finally have a leisurely breakfast together.',
      ],
      [
        'Zanim wpłacisz zaliczkę, obejrzyj mieszkanie jeszcze raz *na spokojnie*.',
        'Прежде чем вносить аванс, ещё раз без спешки осмотри квартиру.',
        'Before you pay a deposit, take your time to look round the flat again.',
      ],
    ],
    [
      [
        'wrócić do tematu *na spokojnie*',
        'спокойно вернуться к разговору',
        'to come back to it when things are calmer',
      ],
      ['*na spokojnie*, mamy czas', 'без суеты, время есть', 'take your time, there’s no rush'],
    ],
    [
      'Разговорная форма. В переписке с учреждением лучше выбрать «bez pośpiechu» или «spokojnie». «Spokojnie!» само по себе бывает призывом успокоиться.',
      'This is conversational. “Bez pośpiechu” or “spokojnie” suits a formal email. On its own, “Spokojnie!” can mean ‘Calm down!’.',
    ]
  ),
  'na ostatnią chwilę': page(
    [
      'Tak późno, że przed terminem prawie nie zostaje już czasu.',
      'Так поздно, что до крайнего срока времени почти не остаётся.',
      'So late that there’s hardly any time left before the deadline.',
    ],
    [
      [
        'zostawić to *na ostatnią chwilę*',
        'отложить это до последнего момента',
        'to leave it until the last minute',
      ],
      [
        'odkładać naukę *na ostatnią chwilę*',
        'откладывать учёбу до последнего',
        'to put off studying until the last minute',
      ],
      ['zakupy *na ostatnią chwilę*', 'покупки в последний момент', 'last-minute shopping'],
      [
        'pakować się *na ostatnią chwilę*',
        'собирать вещи в последний момент',
        'to pack at the last minute',
      ],
    ],
    [
      [
        '– Walizka gotowa? – Jeszcze nie. Zawsze zostawiam pakowanie *na ostatnią chwilę*.',
        '– Чемодан собран? – Ещё нет. Я всегда откладываю сборы до последнего.',
        '– All packed? – Not yet. I always leave packing until the last minute.',
      ],
      [
        'Nie odkładaj wymiany paszportu *na ostatnią chwilę*, wakacje już za miesiąc.',
        'Не откладывай замену паспорта до последнего, отпуск уже через месяц.',
        'Don’t leave renewing your passport until the last minute. Your holiday is only a month away.',
      ],
      [
        'Postanowiliśmy nie zostawiać wyboru sali *na ostatnią chwilę*.',
        'Мы решили не тянуть с выбором зала до последнего.',
        'We decided not to leave choosing a venue until the last minute.',
      ],
    ],
    [
      [
        'prezent *na ostatnią chwilę*',
        'подарок, купленный в последний момент',
        'a last-minute present',
      ],
      [
        'znowu wszystko *na ostatnią chwilę*!',
        'опять всё в последний момент!',
        'everything left until the last minute again!',
      ],
    ],
    [
      'С «zostawić» говорят «na ostatnią chwilę» — отложить до последнего. А «zdążyć w ostatniej chwili» значит «успеть в последний момент».',
      'Use “zostawić na ostatnią chwilę” for leaving things late. “Zdążyć w ostatniej chwili” means you actually made it just in time.',
    ]
  ),
  'na styk': page(
    [
      'Czegoś ledwo wystarcza, bez żadnego zapasu.',
      'Хватает ровно столько, сколько надо, без малейшего запаса.',
      'There’s just enough of something, with nothing left over.',
    ],
    [
      ['zdążyć *na styk*', 'успеть впритык', 'to only just make it'],
      ['czasu mamy *na styk*', 'времени у нас впритык', 'we’ve got just enough time'],
      ['pieniędzy starczyło *na styk*', 'денег хватило впритык', 'we had just enough money'],
      ['zmieścić się *na styk*', 'еле-еле поместиться', 'to only just fit'],
    ],
    [
      [
        '– Długi ten kabel? – Do gniazdka sięga *na styk*.',
        '– Провод длинный? – До розетки еле дотягивается.',
        '– Is the cable long? – It only just reaches the socket.',
      ],
      [
        'Na przesiadkę mamy sześć minut. Będzie *na styk*.',
        'На пересадку у нас шесть минут. Будет впритык.',
        'We’ve got six minutes to change trains. It’ll be tight.',
      ],
      [
        'Stół wszedł do windy *na styk*, a my poszliśmy po schodach.',
        'Стол едва поместился в лифт, а мы пошли по лестнице.',
        'The table only just fitted in the lift, so we took the stairs.',
      ],
    ],
    [
      ['wszystko obliczone *na styk*', 'всё рассчитано впритык', 'no leeway in the calculations'],
      ['*na styk*, ale się udało', 'впритык, но получилось', 'it was close, but we made it'],
    ],
    [
      '«Zdążyć na styk» можно и при отличном планировании. Важен крошечный запас времени. «Zostawić na ostatnią chwilę» часто звучит как упрёк за промедление.',
      'Even a good plan can leave you with very little time. “Na styk” describes that narrow margin. “Zostawić na ostatnią chwilę” often implies someone put things off.',
    ]
  ),
  'wyrobić się w czasie': page(
    [
      'Skończyć zadanie, zanim upłynie wyznaczony czas.',
      'Успеть закончить дело за то время, которое на него отвели.',
      'To get something finished in the time you’ve been given.',
    ],
    [
      [
        'muszę *wyrobić się w czasie*',
        'мне нужно уложиться в отведённое время',
        'I have to finish within the time limit',
      ],
      ['*wyrobisz się w czasie*?', 'успеешь вовремя?', 'will you finish in time?'],
      ['nie *wyrobiliśmy się w czasie*', 'мы не уложились по времени', 'we ran out of time'],
      ['zwykle *wyrabiam się w czasie*', 'я обычно успеваю в срок', 'I usually finish on time'],
    ],
    [
      [
        '– Zostało pięć minut. – Jeszcze dwa pytania i *wyrobię się w czasie*.',
        '– Осталось пять минут. – Ещё два вопроса, и я уложусь в срок.',
        '– Five minutes left. – Two more questions and I’ll finish in time.',
      ],
      [
        'Skróćmy wstęp, inaczej nie *wyrobimy się w czasie*.',
        'Давай сократим вступление, иначе по времени не уложимся.',
        'Let’s cut the introduction or we’ll run out of time.',
      ],
      [
        'Na próbie chór *wyrobił się w czasie* co do sekundy.',
        'На репетиции хор уложился в отведённое время секунда в секунду.',
        'At rehearsal the choir kept to its time slot to the second.',
      ],
    ],
    [
      ['ledwo *wyrobić się w czasie*', 'едва успеть в срок', 'to finish just in time'],
      ['żeby *się wyrobić* do piątku', 'чтобы успеть к пятнице', 'to get it done by Friday'],
    ],
    [
      'В разговоре часто хватает «Wyrobisz się?». Для точного срока добавляют «do piątku» или «do końca dnia». Без się у «wyrobić» другие значения.',
      '“Wyrobisz się?” often works on its own. Add “do piątku” or “do końca dnia” for a deadline. Keep “się” in this sense of the verb.',
    ]
  ),
  'w biegu': page(
    [
      'W pośpiechu, często między jednym zajęciem a drugim.',
      'В спешке, урывками между делами, иногда прямо на ходу.',
      'In a rush, often squeezed in between other things.',
    ],
    [
      ['zjeść coś *w biegu*', 'перекусить на бегу', 'to grab a bite on the go'],
      ['ciągle być *w biegu*', 'вечно куда-то спешить', 'to be constantly on the go'],
      ['rozmawiać *w biegu*', 'разговаривать на ходу', 'to chat on the move'],
      ['kawa *w biegu*', 'кофе на бегу', 'coffee on the go'],
    ],
    [
      [
        '– Przysiądziesz na chwilę? – Dziś nie, jestem *w biegu*.',
        '– Присядешь на минутку? – Сегодня никак, я на бегу.',
        '– Can you sit down for a minute? – Not today, I’m in a rush.',
      ],
      [
        'Między jednym spotkaniem a drugim zjadłam *w biegu* drożdżówkę.',
        'Между двумя встречами я на бегу съела сладкую булочку.',
        'I grabbed a sweet bun on the go between meetings.',
      ],
      [
        'Nie chcę omawiać tego *w biegu*. Usiądźmy gdzieś na kawę.',
        'Не хочу обсуждать это на ходу. Давай где-нибудь посидим за кофе.',
        'I don’t want to discuss this in a rush. Let’s sit down somewhere for coffee.',
      ],
    ],
    [
      ['żyć *w ciągłym biegu*', 'жить в вечной спешке', 'to be on the go all the time'],
      [
        'odpowiedzieć komuś *w biegu*',
        'ответить кому-то на ходу',
        'to give someone a hurried reply',
      ],
    ],
    [
      '«W biegu» описывает спешку самого человека. А «na szybko» часто указывает, что дело заняло мало времени. «Śniadanie w biegu» можно съесть по пути на работу.',
      '“W biegu” tells you the person is rushing about. “Na szybko” often means something took little time to prepare. You might eat “śniadanie w biegu” on your way to work.',
    ]
  ),
  'nie mam kiedy': page(
    [
      'Chcę coś zrobić, ale wciąż brakuje mi na to czasu.',
      'Хочется или нужно что-то сделать, но никак не удаётся выкроить время.',
      'I need or want to do something but I can’t find a moment for it.',
    ],
    [
      ['*nie mam kiedy* zadzwonić', 'мне некогда позвонить', 'I can’t find time to call'],
      [
        'nawet *nie mam kiedy* usiąść',
        'мне даже присесть некогда',
        'I haven’t even got time to sit down',
      ],
      ['teraz *nie mamy kiedy*', 'нам сейчас некогда', 'we haven’t got time at the moment'],
      [
        '*nie miałam kiedy* odpisać',
        'у меня не было времени ответить',
        'I didn’t get a chance to reply',
      ],
    ],
    [
      [
        '– Grasz jeszcze na gitarze? – Ostatnio *nie mam kiedy*.',
        '– Ты ещё играешь на гитаре? – В последнее время некогда.',
        '– Do you still play the guitar? – I haven’t had the time lately.',
      ],
      [
        'Kupiłem karnet na basen, ale *nie mam kiedy* pływać.',
        'Я купил абонемент в бассейн, а плавать некогда.',
        'I bought a swimming pass but I can’t find the time to go.',
      ],
      [
        'Przepraszam, wcześniej *nie miałem kiedy* do ciebie oddzwonić.',
        'Извини, раньше не было времени тебе перезвонить.',
        'Sorry, I didn’t get a chance to call you back earlier.',
      ],
    ],
    [
      [
        '*nie mam kiedy* tego załatwić',
        'мне некогда этим заняться',
        'I haven’t got time to sort it out',
      ],
      ['po prostu *nie mam kiedy*', 'мне просто некогда', 'I just haven’t got the time'],
    ],
    [
      'После «nie mam kiedy» удобно ставить глагол в начальной форме, например «odpocząć». Если из вопроса уже ясно, о чём речь, достаточно самой фразы.',
      'Follow “nie mam kiedy” with an infinitive such as “odpocząć”. If the other person has just asked about the activity, you can leave the verb out.',
    ]
  ),
  'nie wiem, w co ręce włożyć': page(
    [
      'Tyle rzeczy czeka na zrobienie, że trudno wybrać pierwszą.',
      'Дел столько, что непонятно, за какое хвататься в первую очередь.',
      'There are so many things to do that I can’t decide which to tackle first.',
    ],
    [
      [
        'od rana *nie wiem, w co ręce włożyć*',
        'с утра не знаю, за что хвататься',
        'I’ve been so busy all morning I haven’t known what to tackle first',
      ],
      [
        'już sam *nie wiem, w co ręce włożyć*',
        'я и сам уже не знаю, за что хвататься',
        'I really don’t know what to tackle first',
      ],
      [
        '*nie wiedziałam, w co ręce włożyć*',
        'я не знала, за что хвататься',
        'I had no idea where to start',
      ],
      [
        '*nie wiemy, w co ręce włożyć*',
        'мы не знаем, за что хвататься',
        'we don’t know what to tackle first',
      ],
    ],
    [
      [
        '– Pomóc ci z obiadem? – Tak, proszę, *nie wiem, w co ręce włożyć*.',
        '– Помочь тебе с обедом? – Да, пожалуйста, не знаю, за что хвататься.',
        '– Can I help with lunch? – Yes, please. I don’t know where to start.',
      ],
      [
        'Kurier przywiózł trzy palety, a pod drzwiami kolejka. *Nie wiem, w co ręce włożyć*.',
        'Курьер привёз три палеты, а у дверей очередь. Не знаю, за что хвататься.',
        'The courier’s delivered three pallets and there’s a queue outside. I don’t know where to start.',
      ],
      [
        'Przed otwarciem kawiarni obie *nie wiedziałyśmy, w co ręce włożyć*.',
        'Перед открытием кофейни мы обе не знали, за что хвататься.',
        'Before the café opened, neither of us knew where to start.',
      ],
    ],
    [
      [
        '*nie wiem, w co najpierw ręce włożyć*',
        'не знаю, за что взяться сначала',
        'I don’t know what to do first',
      ],
      [
        '*nie wiadomo, w co ręce włożyć*',
        'непонятно, за что хвататься',
        'it’s hard to know where to start',
      ],
    ],
    [
      'Запятая ставится после «wiem». Если теряешься перед одной сложной задачей, лучше сказать просто «Nie wiem, od czego zacząć».',
      'Put a comma after “wiem”. For one difficult task, “Nie wiem, od czego zacząć” is a good way to say you’re unsure where to start.',
    ]
  ),
  'po drodze': page(
    [
      'Podczas drogi dokądś, bez konieczności jechania specjalnie w inne miejsce.',
      'По пути куда-то, когда специально ехать в другое место не приходится.',
      'On the way somewhere, with no need for a separate trip.',
    ],
    [
      ['*po drodze* do domu', 'по дороге домой', 'on the way home'],
      ['mam *po drodze*', 'мне по пути', 'it’s on my way'],
      [
        'wstąpić gdzieś *po drodze*',
        'заглянуть куда-нибудь по дороге',
        'to pop in somewhere on the way',
      ],
      ['zabrać kogoś *po drodze*', 'забрать кого-то по пути', 'to pick someone up on the way'],
    ],
    [
      [
        '– Podwieziesz mnie? – Jasne, mam *po drodze*.',
        '– Подвезёшь меня? – Конечно, мне по пути.',
        '– Can you give me a lift? – Of course, it’s on my way.',
      ],
      [
        'Wracamy od babci i *po drodze* odbierzemy paczkę.',
        'Мы возвращаемся от бабушки и по пути заберём посылку.',
        'We’re on our way back from Gran’s and we’ll pick up the parcel on the way.',
      ],
      [
        'Aż do mostu mamy *po drodze*, więc możemy iść razem.',
        'Нам по пути до самого моста, так что можем идти вместе.',
        'We’re going the same way as far as the bridge, so we can walk together.',
      ],
    ],
    [
      ['jeśli ci *po drodze*', 'если тебе по пути', 'if it’s on your way'],
      ['zupełnie mi *nie po drodze*', 'мне совсем не по пути', 'it’s completely out of my way'],
    ],
    [
      '«Jestem w drodze» значит «я уже в пути». А если хочется попросить купить что-то по пути, пригодится «Kupisz po drodze mleko?».',
      '“Jestem w drodze” means you’re already on your way. To ask for a favour en route, try “Kupisz po drodze mleko?”.',
    ]
  ),
  'rzut beretem': page(
    [
      'Bardzo blisko miejsca, o którym mowa.',
      'Так близко, что можно сказать «в двух шагах».',
      'Just a very short distance from the place being discussed.',
    ],
    [
      ['stąd *rzut beretem*', 'отсюда рукой подать', 'a stone’s throw from here'],
      ['*rzut beretem* od plaży', 'в двух шагах от пляжа', 'a stone’s throw from the beach'],
      [
        'do szkoły mamy *rzut beretem*',
        'до школы нам рукой подать',
        'we’re just round the corner from school',
      ],
      ['przecież to *rzut beretem*!', 'да это же совсем рядом!', 'it’s only a stone’s throw away!'],
    ],
    [
      [
        '– Daleko do rynku? – *Rzut beretem*, zaraz za kościołem.',
        '– Далеко до рыночной площади? – Рукой подать, сразу за костёлом.',
        '– Is it far to the market square? – Just a stone’s throw, right behind the church.',
      ],
      [
        'Mieszkamy *rzut beretem* od siebie, a widujemy się tylko na weselach.',
        'Живём в двух шагах друг от друга, а видимся только на свадьбах.',
        'We live a stone’s throw from each other but only meet at weddings.',
      ],
      [
        'Według ogłoszenia do metra był *rzut beretem*. Szliśmy pół godziny.',
        'Судя по объявлению, до метро было рукой подать. Мы шли полчаса.',
        'The advert said the metro was a stone’s throw away. We walked for half an hour.',
      ],
    ],
    [
      ['*rzut beretem* od centrum', 'в двух шагах от центра', 'a stone’s throw from the centre'],
      [
        'mieć *rzut beretem* do pracy',
        'жить совсем рядом с работой',
        'to live a stone’s throw from work',
      ],
    ],
    [
      'В польском шутливо «бросают берет». После «od» нужен родительный падеж, например «od parku». Нейтральный вариант — «bardzo blisko».',
      'The Polish image is of throwing a beret. Use the genitive after “od”, as in “od parku”. “Bardzo blisko” is a neutral alternative.',
    ]
  ),
  'utknąć w korku': page(
    [
      'Zatrzymać się wśród wielu samochodów i nie móc ruszyć dalej.',
      'Попасть в дорожную пробку и застрять в потоке машин.',
      'To get caught in a traffic jam and be unable to move on.',
    ],
    [
      [
        '*utknęłam w korku* na moście',
        'я застряла в пробке на мосту',
        'I got stuck in traffic on the bridge',
      ],
      [
        '*utknęliśmy w korku* pod Łodzią',
        'мы застряли в пробке под Лодзью',
        'we got stuck in traffic near Łódź',
      ],
      [
        'żeby nie *utknąć w korku*',
        'чтобы не застрять в пробке',
        'to avoid getting stuck in traffic',
      ],
      [
        'nawet tramwaj *utknął w korku*',
        'даже трамвай застрял в пробке',
        'even the tram got stuck in traffic',
      ],
    ],
    [
      [
        '– Gdzie jest kurier? – *Utknął w korku* dwie ulice stąd.',
        '– Где курьер? – Застрял в пробке в двух кварталах отсюда.',
        '– Where’s the courier? – He’s stuck in traffic two streets away.',
      ],
      [
        'Gdy *utknęliśmy w korku*, kierowca włączył radio.',
        'Когда мы застряли в пробке, водитель включил радио.',
        'When we got stuck in traffic, the driver turned on the radio.',
      ],
      [
        'Wyjdę wcześniej, bo jak *utknę w korku*, przepadnie mi wizyta.',
        'Выйду пораньше, а то если застряну в пробке, пропущу приём.',
        'I’ll leave early because if I get stuck in traffic I’ll miss my appointment.',
      ],
    ],
    [
      [
        '*utknąć w korku* w godzinach szczytu',
        'застрять в пробке в час пик',
        'to get stuck in rush-hour traffic',
      ],
      [
        '*utknąć w korkach* w centrum',
        'застрять в пробках в центре',
        'to get caught in traffic in the city centre',
      ],
    ],
    [
      '«Utknąłem» или «utknęłam» сообщает, что движение застопорилось. Если уже давно стоишь, удобно сказать «Stoję w korku od pół godziny».',
      '“Utknąłem” or “utknęłam” tells someone you got stuck. To say how long you’ve been waiting, try “Stoję w korku od pół godziny”.',
    ]
  ),
  'w żółwim tempie': page(
    [
      'Tak wolno, że czekając, można stracić cierpliwość.',
      'Так медленно, что у тех, кто ждёт, может кончиться терпение.',
      'So slowly that anyone waiting might start to lose patience.',
    ],
    [
      [
        'posuwać się *w żółwim tempie*',
        'продвигаться черепашьим шагом',
        'to move at a snail’s pace',
      ],
      [
        'prace idą *w żółwim tempie*',
        'работа идёт еле-еле',
        'work is progressing at a snail’s pace',
      ],
      ['jechać *w żółwim tempie*', 'еле плестись на машине', 'to drive at a crawl'],
      [
        'plik pobiera się *w żółwim tempie*',
        'файл скачивается ужасно медленно',
        'the file is downloading at a snail’s pace',
      ],
    ],
    [
      [
        '– Wysłać plik jeszcze raz? – Nie, pobiera się, tylko *w żółwim tempie*.',
        '– Ещё раз отправить файл? – Нет, он скачивается, только ужасно медленно.',
        '– Shall I send the file again? – No, it’s downloading, just at a snail’s pace.',
      ],
      [
        'Po nocnych opadach śniegu autobusy jechały *w żółwim tempie*.',
        'После ночного снегопада автобусы еле ползли.',
        'After the overnight snow, buses were moving at a crawl.',
      ],
      [
        'Remont idzie *w żółwim tempie*. Od maja pomalowali jedną ścianę.',
        'Ремонт идёт черепашьим шагом. С мая покрасили одну стену.',
        'The renovation is progressing at a snail’s pace. They’ve painted one wall since May.',
      ],
    ],
    [
      [
        'załatwiać sprawy *w żółwim tempie*',
        'решать вопросы еле-еле',
        'to get things done at a snail’s pace',
      ],
      ['ruch *w żółwim tempie*', 'машины еле ползут', 'traffic moving at a crawl'],
    ],
    [
      'В польском образ связан с черепахой, żółw. Фраза часто передаёт досаду. Если нужно просто указать скорость, подойдёт «bardzo wolno».',
      'Polish uses a tortoise, “żółw”, where English uses a snail. This phrase can express impatience. “Bardzo wolno” is more neutral.',
    ]
  ),
  'mieć pod ręką': page(
    [
      'Mieć coś tak blisko, że w razie potrzeby łatwo po to sięgnąć.',
      'Держать что-то поблизости, чтобы в нужный момент сразу взять или открыть.',
      'To have something close by and easy to reach when you need it.',
    ],
    [
      ['*mam pod ręką* kalendarz', 'у меня под рукой календарь', 'I’ve got my diary to hand'],
      [
        '*masz pod ręką* nożyczki?',
        'у тебя есть под рукой ножницы?',
        'have you got any scissors handy?',
      ],
      [
        'dobrze *mieć pod ręką* gotówkę',
        'хорошо иметь под рукой наличные',
        'it’s useful to have cash handy',
      ],
      [
        'nie *miałam pod ręką* telefonu',
        'у меня не было под рукой телефона',
        'I didn’t have my phone to hand',
      ],
    ],
    [
      [
        '– *Masz pod ręką* kartkę? – Tak, dyktuj adres.',
        '– У тебя есть под рукой листок бумаги? – Да, диктуй адрес.',
        '– Have you got some paper handy? – Yes, go ahead and give me the address.',
      ],
      [
        'Podczas rozmowy z konsultantem warto *mieć pod ręką* ostatnią fakturę.',
        'Во время разговора с консультантом полезно иметь под рукой последний счёт.',
        'It’s worth having your latest bill handy when you speak to customer services.',
      ],
      [
        'Zapisz ten numer w telefonie, żeby zawsze *mieć go pod ręką*.',
        'Сохрани этот номер в телефоне, чтобы он всегда был под рукой.',
        'Save the number on your phone so you always have it handy.',
      ],
    ],
    [
      ['*mieć wszystko pod ręką*', 'иметь всё под рукой', 'to have everything within reach'],
      [
        '*mieć pod ręką* zapasowe klucze',
        'иметь под рукой запасные ключи',
        'to have spare keys handy',
      ],
    ],
    [
      'Здесь «pod ręką» может относиться и к файлу или номеру телефона. «W ręku» значит, что предмет прямо сейчас в руке.',
      '“Pod ręką” also works for a file or a phone number you can access easily. “W ręku” means you are holding something in your hand.',
    ]
  ),
  'stanąć na głowie': page(
    [
      'Zrobić wszystko, co się da, żeby coś załatwić, nawet gdy jest to bardzo trudne.',
      'Сделать всё возможное и невозможное ради результата.',
      'To go to extraordinary lengths to make something happen.',
    ],
    [
      [
        '*stanę na głowie*, żeby zdążyć',
        'из кожи вон вылезу, чтобы успеть',
        'I’ll do whatever it takes to make it in time',
      ],
      [
        'musieliśmy *stanąć na głowie*',
        'нам пришлось из кожи вон лезть',
        'we had to pull out all the stops',
      ],
      ['choćbym *stanęła na głowie*', 'даже если я из кожи вон вылезу', 'however hard I try'],
      [
        '*stają na głowie*, żeby pomóc',
        'они из кожи вон лезут, чтобы помочь',
        'they’re bending over backwards to help',
      ],
    ],
    [
      [
        '– Dasz radę zdobyć dwa bilety? – *Stanę na głowie*, ale je zdobędę!',
        '– Сможешь достать два билета? – Из кожи вон вылезу, но достану!',
        '– Can you get hold of two tickets? – I’ll move heaven and earth to get them!',
      ],
      [
        'Mama *stanęła na głowie*, żebyśmy wszyscy usiedli przy jednym stole.',
        'Мама сделала всё возможное, чтобы мы все поместились за одним столом.',
        'Mum went to great lengths to get us all round one table.',
      ],
      [
        'Choćbym *stanął na głowie*, sam tego do jutra nie skończę.',
        'Даже если я из кожи вон вылезу, один я к завтрашнему дню не закончу.',
        'However hard I try, I won’t finish this by tomorrow on my own.',
      ],
    ],
    [
      [
        '*stanąć na głowie* dla dzieci',
        'сделать всё возможное ради детей',
        'to bend over backwards for the children',
      ],
      [
        '*stawać na głowie* od rana',
        'с утра стараться изо всех сил',
        'to have been pulling out all the stops since morning',
      ],
    ],
    [
      '«Stanę na głowie» — сильное обещание приложить все силы. В конструкции «Choćbym stanął na głowie…» часто признают, что даже это не поможет.',
      '“Stanę na głowie” is a strong promise to do your utmost. “Choćbym stanął na głowie…” often introduces something that even your best efforts can’t fix.',
    ]
  ),
  'iść na łatwiznę': page(
    [
      'Wybierać rozwiązanie, które kosztuje najmniej wysiłku, choć warto by się bardziej postarać.',
      'Выбирать самый лёгкий путь, когда стоило бы приложить больше усилий.',
      'To choose the least demanding option when you could have made more of an effort.',
    ],
    [
      ['nie *idź na łatwiznę*', 'не ищи лёгких путей', 'don’t take the easy way out'],
      [
        'znowu *idziesz na łatwiznę*',
        'ты опять выбираешь путь полегче',
        'you’re taking the easy way out again',
      ],
      [
        'tym razem *poszliśmy na łatwiznę*',
        'в этот раз мы пошли по пути наименьшего сопротивления',
        'we took the easy way out this time',
      ],
      [
        'nie chcę *iść na łatwiznę*',
        'не хочу идти по самому лёгкому пути',
        'I don’t want to take the easy way out',
      ],
    ],
    [
      [
        '– Sam piekłeś? – Nie, *poszedłem na łatwiznę* i kupiłem ciasto w cukierni.',
        '– Сам пёк? – Нет, пошёл по лёгкому пути и купил пирог в кондитерской.',
        '– Did you bake it yourself? – No, I took the easy way out and bought it at the bakery.',
      ],
      [
        'Nie *idź na łatwiznę*, spróbuj najpierw powiedzieć to bez tłumacza.',
        'Не ищи лёгких путей, попробуй сначала сказать это без переводчика.',
        'Don’t take the easy way out. Try saying it without a translator first.',
      ],
      [
        'Zamiast naprawić dzwonek, właściciel *poszedł na łatwiznę* i powiesił kartkę „Proszę pukać”.',
        'Вместо того чтобы починить звонок, хозяин пошёл по лёгкому пути и повесил записку «Стучите».',
        'The landlord took the easy way out and put up a ‘Please knock’ sign instead of fixing the doorbell.',
      ],
    ],
    [
      [
        'aż kusi, żeby *pójść na łatwiznę*',
        'есть соблазн пойти по лёгкому пути',
        'it’s tempting to take the easy way out',
      ],
      [
        'czasem *idę na łatwiznę*',
        'иногда я выбираю путь полегче',
        'sometimes I take the easy way out',
      ],
    ],
    [
      'О себе так часто говорят с улыбкой. «Idziesz na łatwiznę» в адрес другого человека звучит как упрёк. Нейтральнее «Wybierasz prostsze rozwiązanie».',
      'It’s often a joke at your own expense. “Idziesz na łatwiznę” can sound critical when addressed to someone else. “Wybierasz prostsze rozwiązanie” is more neutral.',
    ]
  ),
  'teraz już z górki': page(
    [
      'Najtrudniejszą część mamy za sobą, a dalej powinno być łatwiej.',
      'Самая трудная часть позади, и дальше должно быть легче.',
      'The hardest part is over and the rest should be easier.',
    ],
    [
      [
        'no, *teraz już z górki*!',
        'ну, теперь будет легче!',
        'well, it’s plain sailing from here!',
      ],
      ['*teraz już będzie z górki*', 'дальше уже будет проще', 'it’ll get easier from here'],
      ['*dalej już z górki*', 'дальше уже легко', 'it’s easy from here on'],
      [
        '*teraz to już z górki*',
        'ну теперь-то дело пойдёт легче',
        'now it really should be plain sailing',
      ],
    ],
    [
      [
        '– I jak pierwsza rozmowa po polsku? – Udało się! *Teraz już z górki*.',
        '– Ну как первый разговор по-польски? – Получилось! Дальше будет проще.',
        '– How did your first conversation in Polish go? – I did it! It’ll be easier from here.',
      ],
      [
        'Szafa stoi, *teraz już z górki*. Zostały tylko uchwyty.',
        'Шкаф собран, дальше уже легко. Осталось только прикрутить ручки.',
        'The wardrobe’s up, so it’s plain sailing now. Just the handles left.',
      ],
      [
        'Kiedy dostaliśmy klucze, pomyślałem, że *teraz już z górki*. Wtedy zepsuła się winda.',
        'Когда нам дали ключи, я подумал, что дальше будет проще. Тут и сломался лифт.',
        'Once we got the keys I thought it would be plain sailing. Then the lift broke down.',
      ],
    ],
    [
      ['*odtąd już z górki*', 'с этого момента уже проще', 'plain sailing from now on'],
      [
        'mam nadzieję, że *teraz już z górki*',
        'надеюсь, дальше будет легче',
        'I hope the hard part’s over',
      ],
    ],
    [
      'В разговоре о делах «z górki» — хорошая новость. Обратный образ «mieć pod górkę» означает постоянно сталкиваться с трудностями.',
      'Figurative “z górki” is good news. Be careful with the English ‘going downhill’, which often suggests a decline. “Mieć pod górkę” means to face difficulties at every turn.',
    ]
  ),
  'z dnia na dzień': page(
    [
      'Coś zmienia się nagle, bez czasu na przygotowanie. Z czasownikiem takim jak „rosnąć” zmiana może też następować codziennie.',
      'Перемена происходит в одночасье. Если говорится о постепенном росте или улучшении, смысл другой — «день ото дня».',
      'A change happens overnight. With a gradual improvement or increase, the same words can mean ‘day by day’.',
    ],
    [
      [
        'stracić pracę *z dnia na dzień*',
        'в одночасье лишиться работы',
        'to lose your job overnight',
      ],
      [
        'przeprowadzić się *z dnia na dzień*',
        'переехать в одночасье',
        'to move house at a day’s notice',
      ],
      ['zmienić plany *z dnia na dzień*', 'внезапно поменять планы', 'to change plans overnight'],
      ['*z dnia na dzień* coraz lepiej', 'с каждым днём всё лучше', 'better day by day'],
    ],
    [
      [
        '– Od jutra pracujesz w Gdańsku? – Tak, wszystko zmieniło się *z dnia na dzień*.',
        '– С завтрашнего дня ты работаешь в Гданьске? – Да, всё изменилось в одночасье.',
        '– You’re working in Gdańsk from tomorrow? – Yes, everything changed overnight.',
      ],
      [
        'Nie da się znaleźć nowego mieszkania *z dnia na dzień*.',
        'Невозможно найти новую квартиру за один день.',
        'You can’t find a new flat overnight.',
      ],
      [
        'Po kilku lekcjach *z dnia na dzień* rozumiałam coraz więcej.',
        'После нескольких уроков я с каждым днём понимала всё больше.',
        'After a few lessons I found I understood more and more each day.',
      ],
    ],
    [
      [
        'stać się znanym *z dnia na dzień*',
        'в одночасье стать известным',
        'to become famous overnight',
      ],
      ['rosnąć *z dnia na dzień*', 'расти день ото дня', 'to grow by the day'],
    ],
    [
      'Слово «coraz» помогает выбрать перевод. «Z dnia na dzień coraz drożej» — «с каждым днём всё дороже». С «nagle» обычно речь о внезапной перемене.',
      'Look for “coraz”. “Z dnia na dzień coraz drożej” means it’s getting more expensive by the day. For a sudden change of plans, use ‘overnight’.',
    ]
  ),
  'od wielkiego dzwonu': page(
    [
      'Coś zdarza się wyjątkowo rzadko, często tylko przy ważnej okazji.',
      'Что-то бывает очень редко, обычно по особому случаю.',
      'Something happens very rarely, often only on a special occasion.',
    ],
    [
      [
        'bywać gdzieś *od wielkiego dzwonu*',
        'бывать где-то раз в сто лет',
        'to go somewhere once in a blue moon',
      ],
      ['tylko *od wielkiego dzwonu*', 'только по особым случаям', 'only on special occasions'],
      [
        'zakładać garnitur *od wielkiego dzwonu*',
        'надевать костюм по большим праздникам',
        'to wear a suit only on special occasions',
      ],
      [
        'widujemy się *od wielkiego dzwonu*',
        'мы видимся раз в сто лет',
        'we hardly ever see each other',
      ],
    ],
    [
      [
        '– Często tu jadacie? – *Od wielkiego dzwonu*. Dziś świętujemy awans.',
        '– Вы часто здесь едите? – Только по особым случаям. Сегодня отмечаем повышение.',
        '– Do you often eat here? – Only on special occasions. We’re celebrating a promotion today.',
      ],
      [
        'Wujek dzwoni *od wielkiego dzwonu*, więc od razu pytam, co się stało.',
        'Дядя звонит раз в сто лет, так что я сразу спрашиваю, что случилось.',
        'My uncle calls once in a blue moon, so I immediately ask what’s happened.',
      ],
      [
        'Babcia zakłada te kolczyki tylko *od wielkiego dzwonu*.',
        'Бабушка надевает эти серьги только по большим праздникам.',
        'Gran only wears these earrings on special occasions.',
      ],
    ],
    [
      [
        'spotykać się *od wielkiego dzwonu*',
        'встречаться крайне редко',
        'to meet once in a blue moon',
      ],
      ['gotować *od wielkiego dzwonu*', 'готовить раз в сто лет', 'to hardly ever cook'],
    ],
    [
      '«Od czasu do czasu» значит «иногда». «Od wielkiego dzwonu» заметно сильнее. Про того, кто редко звонит, так можно сказать с лёгким упрёком.',
      '“Od czasu do czasu” means ‘now and then’. “Od wielkiego dzwonu” suggests something much rarer. About someone who hardly ever calls, it can sound mildly reproachful.',
    ]
  ),
};
