import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  trzeba: page(
    [
      'Tak mówisz, kiedy coś jest konieczne, ale nie mówisz, kto ma to zrobić.',
      'Безличное «надо»: что-то необходимо, а кто это сделает – не сказано.',
      'Something has to be done, and the sentence doesn’t say by whom.',
    ],
    [
      ['*trzeba* poczekać', 'надо подождать', 'we have to wait'],
      ['nie *trzeba*', 'не надо, не нужно', 'there’s no need'],
      ['*trzeba* było zapytać', 'надо было спросить', 'you should have asked'],
      ['*trzeba* będzie zapłacić', 'надо будет заплатить', 'we’ll have to pay'],
      ['co *trzeba* zrobić?', 'что нужно сделать?', 'what needs doing?'],
    ],
    [
      [
        'Do urzędu *trzeba* zabrać dowód i dużo cierpliwości.',
        'В ведомство нужно взять с собой удостоверение и побольше терпения.',
        'You need to take your ID card to the office, and a lot of patience.',
      ],
      [
        '*Trzeba* było wyjść wcześniej, teraz zostaje nam taksówka.',
        'Надо было выйти раньше, теперь остаётся только такси.',
        'We should have left earlier; now it’ll have to be a taxi.',
      ],
      [
        'Nie *trzeba* zdejmować butów, i tak jutro sprzątam.',
        'Разуваться не нужно, я всё равно завтра убираю.',
        'No need to take your shoes off, I’m cleaning tomorrow anyway.',
      ],
    ],
    [
      ['*trzeba* przyznać, że…', 'надо признать, что…', 'it has to be said that…'],
      ['jeśli *trzeba*', 'если нужно', 'if need be'],
    ],
    [
      '«Мне надо идти» – muszę iść: trzeba обычно говорят без «мне». Прошедшее – trzeba było, будущее – trzeba będzie.',
      'Trzeba names no person: “I have to go” is muszę iść. The past is trzeba było, the future trzeba będzie.',
    ]
  ),
  późno: page(
    [
      'Kiedy dzień się kończy albo coś dzieje się po czasie.',
      'Ближе к ночи или уже после нужного времени.',
      'Near the end of the day, or after the right moment.',
    ],
    [
      ['wracam *późno*', 'я возвращаюсь поздно', 'I get home late'],
      ['jest już *późno*', 'уже поздно', 'it’s late'],
      ['za *późno* na zmiany', 'менять уже поздно', 'too late for changes'],
      ['*późno* w nocy', 'поздно ночью', 'late at night'],
    ],
    [
      [
        'Przepraszam, że dzwonię tak *późno*, ale chodzi o jutrzejsze spotkanie.',
        'Простите, что звоню так поздно, но это насчёт завтрашней встречи.',
        'Sorry for calling so late, but it’s about tomorrow’s meeting.',
      ],
      [
        'Żart profesora zrozumiałem za *późno*, dopiero w tramwaju.',
        'Шутку профессора я понял слишком поздно – уже в трамвае.',
        'I got the professor’s joke too late, on the tram home.',
      ],
      [
        'Zrobiło się *późno*, czas się zbierać.',
        'Уже поздно, пора собираться.',
        'It’s getting late, we should be going.',
      ],
    ],
    [
      ['lepiej *późno* niż wcale', 'лучше поздно, чем никогда', 'better late than never'],
      ['nigdy nie jest za *późno*', 'никогда не поздно', 'it’s never too late'],
    ]
  ),
  dziewczyna: page(
    [
      'Młoda kobieta. „Moja dziewczyna” to ta, z którą jestem w związku.',
      'Молодая женщина. А moja dziewczyna – это девушка, с которой встречаются.',
      'A young woman. Moja dziewczyna means “my girlfriend”.',
    ],
    [
      ['on ma *dziewczynę*', 'у него есть девушка', 'he has a girlfriend'],
      ['pokój *dziewczyn*', 'комната девушек', 'the girls’ room'],
      [
        'idę do kina z *dziewczyną*',
        'я иду в кино с девушкой',
        'I’m going to the cinema with my girlfriend',
      ],
      ['kupić *dziewczynie* kwiaty', 'купить девушке цветы', 'to buy one’s girlfriend flowers'],
      ['*dziewczyny*, idziemy!', 'девочки, пошли!', 'come on, girls!'],
    ],
    [
      [
        'Te dwie *dziewczyny* uczą się ze mną polskiego.',
        'Эти две девушки учат польский вместе со мной.',
        'Those two girls are learning Polish with me.',
      ],
      [
        '*Dziewczyna* Teodora dostała od niego na urodziny tabelę z planem wakacji.',
        'Девушка Теодора получила от него на день рождения таблицу с планом отпуска.',
        'For her birthday Teodor gave his girlfriend a spreadsheet with a holiday plan.',
      ],
      [
        'Nie znam tej *dziewczyny*, ale od września mówimy sobie „cześć”.',
        'Я не знаю эту девушку, но мы с сентября говорим друг другу «привет».',
        'I don’t know that girl, but we’ve been saying hi to each other since September.',
      ],
    ],
    [
      ['*dziewczyna* z sąsiedztwa', 'девушка по соседству', 'the girl next door'],
      ['była *dziewczyna*', 'бывшая девушка', 'an ex-girlfriend'],
    ],
    [
      'К официантке или продавщице так не обращаются: говорят proszę pani.',
      'Don’t call a waitress or a shop assistant that: say proszę pani.',
    ]
  ),
  potem: page(
    [
      'Nie teraz, tylko po czymś innym.',
      'Не сейчас, а после чего-то другого.',
      'Not now but after something else.',
    ],
    [
      ['zrobię to *potem*', 'я сделаю это потом', 'I’ll do it later'],
      [
        'najpierw praca, *potem* zabawa',
        'сначала работа, потом развлечения',
        'work first, fun later',
      ],
      ['a co *potem*?', 'а что потом?', 'and what then?'],
      ['długo, długo *potem*', 'много-много времени спустя', 'a long, long time afterwards'],
    ],
    [
      [
        'Skręć w lewo, a *potem* idź prosto aż do apteki.',
        'Поверни налево, а потом иди прямо до аптеки.',
        'Turn left and then go straight on until you reach the chemist’s.',
      ],
      [
        'Profesor najpierw wsiadł do pociągu, a *potem* zapytał, dokąd jedzie.',
        'Профессор сначала сел в поезд, а потом спросил, куда тот едет.',
        'The professor got on the train first and only then asked where it was going.',
      ],
      [
        'Zadzwonię *potem*, teraz jestem w kolejce na poczcie.',
        'Перезвоню потом, я сейчас в очереди на почте.',
        'I’ll call you later, I’m in the queue at the post office.',
      ],
    ],
    [
      ['zaraz *potem*', 'сразу после этого', 'right after that'],
      ['zostawić coś na *potem*', 'отложить что-то на потом', 'to leave something for later'],
    ]
  ),
  mama: page(
    [
      'Tak dziecko mówi o swojej matce, w każdym wieku.',
      'Так мы зовём свою мать, сколько бы лет нам ни было.',
      'What we call our mother, however old we are.',
    ],
    [
      ['zadzwoń do *mamy*', 'позвони маме', 'call your mum'],
      ['powiedz *mamie*', 'скажи маме', 'tell your mum'],
      ['mieszkam z *mamą*', 'я живу с мамой', 'I live with my mum'],
      ['zapytaj *mamę*', 'спроси маму', 'ask your mum'],
      [
        'kilka *mam* z przedszkola',
        'несколько мам из детского сада',
        'a few mums from the nursery',
      ],
    ],
    [
      [
        'Moja *mama* pracuje w przychodni i zna połowę miasta.',
        'Моя мама работает в поликлинике и знает полгорода.',
        'My mum works at a health centre and knows half the town.',
      ],
      [
        'Wzięłam przepis od *mamy*. Jest w nim „trochę mąki” i „aż będzie dobre”.',
        'Я взяла рецепт у мамы. Там написано «немного муки» и «пока не станет хорошо».',
        'I got the recipe from Mum. It says “some flour” and “until it’s right”.',
      ],
      [
        'W sobotę pomagam *mamie* w ogrodzie.',
        'В субботу я помогаю маме в саду.',
        'I’m helping my mum in the garden on Saturday.',
      ],
    ],
    [
      ['*mama* i tata', 'мама и папа', 'mum and dad'],
      ['przyszła *mama*', 'будущая мама', 'a mum-to-be'],
    ],
    [
      'Звать маму нужно с другим окончанием: Mamo, chodź tu!',
      'When you call her, the ending changes: Mamo, chodź tu!',
    ]
  ),
  bóg: page(
    [
      'Istota, w którą ludzie wierzą i do której się modlą.',
      'Тот, в кого верят и кому молятся. О едином Боге пишут с большой буквы.',
      'A being that people believe in and pray to. The one God is written with a capital letter.',
    ],
    [
      ['wierzyć w *Boga*', 'верить в Бога', 'to believe in God'],
      ['dziękować *Bogu*', 'благодарить Бога', 'to thank God'],
      ['rozmowa z *Bogiem*', 'разговор с Богом', 'a conversation with God'],
      ['greccy *bogowie*', 'греческие боги', 'the Greek gods'],
      ['mity o dawnych *bogach*', 'мифы о древних богах', 'myths about the old gods'],
    ],
    [
      [
        'W muzeum stoi posąg *boga* słońca sprzed trzech tysięcy lat.',
        'В музее стоит статуя бога солнца, ей три тысячи лет.',
        'The museum has a three-thousand-year-old statue of the sun god.',
      ],
      [
        'Babcia co wieczór modli się do *Boga* za całą rodzinę.',
        'Бабушка каждый вечер молится Богу за всю семью.',
        'Every evening Grandma prays to God for the whole family.',
      ],
      [
        'Dawni Słowianie mieli wielu *bogów*, a najbardziej znany z nich to Perun.',
        'У древних славян было много богов, самый известный из них – Перун.',
        'The ancient Slavs had many gods, the best known being Perun.',
      ],
    ],
    [
      ['dzięki *Bogu*', 'слава богу', 'thank God'],
      ['*Bóg* wie', 'бог знает', 'God knows'],
    ],
    [
      '«О боже!» – o Boże!, «боже мой!» – mój Boże!, и с большой буквы.',
      'In exclamations the form is Boże, with a capital letter: o Boże!, mój Boże!',
    ]
  ),
  pewnie: page(
    [
      'Tak ci się wydaje, ale pewności nie masz. W odpowiedzi znaczy „jasne, oczywiście”.',
      'Скорее всего так, но уверенности нет. А как ответ – «конечно!».',
      'Most likely, though you haven’t checked. As an answer it means “sure!”.',
    ],
    [
      ['*pewnie* śpi', 'наверное, спит', 'he’s probably asleep'],
      ['*pewnie* wróci jutro', 'наверное, вернётся завтра', 'she’ll probably be back tomorrow'],
      ['no *pewnie*!', 'ну конечно!', 'of course!'],
      ['*pewnie*, że pamiętam', 'конечно, помню', 'of course I remember'],
      ['czuć się *pewnie*', 'чувствовать себя уверенно', 'to feel confident'],
    ],
    [
      [
        '*Pewnie* chcesz coś zjeść po podróży.',
        'Тебе, наверное, хочется поесть с дороги.',
        'You probably want something to eat after the journey.',
      ],
      [
        '– Pożyczysz mi rower? – *Pewnie*, tylko nie ma hamulców.',
        '– Одолжишь велосипед? – Конечно, только у него нет тормозов.',
        '“Can I borrow your bike?” “Sure, only it has no brakes.”',
      ],
      [
        'Takie korki? *Pewnie* znowu remontują most.',
        'Такие пробки? Наверное, опять ремонтируют мост.',
        'All this traffic? They’re probably repairing the bridge again.',
      ],
    ],
    [
      ['*pewnie* tak', 'наверное, да', 'probably yes'],
      ['*pewnie*, że nie', 'конечно нет', 'of course not'],
    ],
    [
      'Pewnie przyjdzie – лишь «наверное, придёт», а может, и нет. «Точно придёт» – na pewno przyjdzie.',
      'Pewnie is weaker than na pewno: pewnie przyjdzie leaves room for doubt.',
    ]
  ),
  tyle: page(
    [
      'Taka ilość. Łączy się z „ile” i „że”.',
      'Такое количество. Часто в паре: tyle, ile… – «столько, сколько», tyle, że… – «столько, что».',
      'That amount. It often comes in pairs: tyle, ile… is “as much as”, tyle, że… is “so much that”.',
    ],
    [
      ['*tyle* pracy', 'столько работы', 'so much work'],
      ['*tylu* gości', 'столько гостей', 'so many guests'],
      ['po *tylu* latach', 'после стольких лет', 'after so many years'],
      ['z *tyloma* walizkami', 'со столькими чемоданами', 'with so many suitcases'],
      ['*tyle* samo', 'столько же', 'the same amount'],
    ],
    [
      [
        'Weź *tyle*, ile potrzebujesz.',
        'Возьми столько, сколько тебе нужно.',
        'Take as much as you need.',
      ],
      [
        'Po *tylu* próbach drukarka w końcu ruszyła i wydrukowała jedno słowo: „błąd”.',
        'После стольких попыток принтер наконец заработал и напечатал одно слово: «ошибка».',
        'After so many attempts the printer finally started and printed one word: “error”.',
      ],
      [
        'Nie wiedziałem, że przyjdzie *tylu* ludzi, i upiekłem jedno ciasto.',
        'Я не знал, что придёт столько людей, и испёк один пирог.',
        'I didn’t know so many people would come, so I baked just one cake.',
      ],
    ],
    [
      ['to *tyle*', 'это всё, вот и всё', 'that’s all'],
      ['*tyle* razy', 'столько раз', 'so many times'],
    ],
    [
      'О мужчинах – tylu: tylu kolegów, но tyle koleżanek. Глагол в единственном числе: tylu ludzi przyszło.',
      'For men or mixed groups it’s tylu: tylu kolegów, but tyle koleżanek. The verb stays singular: tylu ludzi przyszło.',
    ]
  ),
  słowo: page(
    [
      'Składa się z liter, a ze słów powstają zdania. „Dać słowo” to obiecać.',
      'Из слов состоят предложения. А dać słowo – это пообещать.',
      'Sentences are made of them. Dać słowo means to give your word.',
    ],
    [
      ['nie znam tego *słowa*', 'я не знаю этого слова', 'I don’t know this word'],
      ['innymi *słowami*', 'другими словами', 'in other words'],
      ['brak mi *słów*', 'у меня нет слов', 'I’m speechless'],
      ['wierzę ci na *słowo*', 'верю тебе на слово', 'I’ll take your word for it'],
      ['jednym *słowem*', 'одним словом', 'in a word'],
    ],
    [
      [
        'Co znaczy to *słowo*? Nie ma go w słowniku.',
        'Что значит это слово? Его нет в словаре.',
        'What does this word mean? It isn’t in the dictionary.',
      ],
      [
        'Pan Rudek odpowiada jednym *słowem*, a w niedzielę wcale.',
        'Рудек отвечает одним словом, а по воскресеньям и вовсе никак.',
        'Rudek answers in one word, and on Sundays not at all.',
      ],
      [
        'Daję *słowo*, że jutro oddam ci książkę.',
        'Даю слово, что завтра верну тебе книгу.',
        'I give you my word I’ll return your book tomorrow.',
      ],
    ],
    [
      ['dotrzymać *słowa*', 'сдержать слово', 'to keep one’s word'],
      ['nie mówić ani *słowa*', 'не говорить ни слова', 'not to say a word'],
    ]
  ),
  oraz: page(
    [
      'To samo co „i”, ale bardziej oficjalnie: w pismach, ogłoszeniach, na końcu listy.',
      'То же «и», но официальнее: в документах, объявлениях, в конце перечисления.',
      'The same as i, only more formal: in letters, notices and at the end of a list.',
    ],
    [
      ['chleb, masło *oraz* ser', 'хлеб, масло, а также сыр', 'bread, butter and cheese'],
      ['imię *oraz* nazwisko', 'имя и фамилия', 'first name and surname'],
      ['w sobotę *oraz* w niedzielę', 'в субботу и в воскресенье', 'on Saturday and on Sunday'],
      ['pracownicy *oraz* goście', 'сотрудники, а также гости', 'staff as well as guests'],
    ],
    [
      [
        'Proszę podać numer zamówienia *oraz* datę zakupu.',
        'Укажите, пожалуйста, номер заказа и дату покупки.',
        'Please give the order number and the date of purchase.',
      ],
      [
        'Muzeum jest zamknięte w poniedziałki *oraz* w święta.',
        'Музей закрыт по понедельникам, а также в праздничные дни.',
        'The museum is closed on Mondays and on public holidays.',
      ],
      [
        'Dziękuję rodzicom, szefowej *oraz* budzikowi, który raz w życiu zadzwonił.',
        'Благодарю родителей, начальницу, а также будильник, который раз в жизни прозвенел.',
        'I’d like to thank my parents, my boss and my alarm clock, which for once in its life went off.',
      ],
    ],
    [
      ['*oraz* wiele innych', 'и многие другие', 'and many others'],
      ['*oraz*, co najważniejsze, …', 'и, что самое главное, …', 'and, most importantly, …'],
    ],
    [
      'Перед oraz запятая не нужна. В разговоре с друзьями лучше просто i.',
      'No comma before oraz. In a chat with friends a plain i sounds better.',
    ]
  ),
  szukać: page(
    [
      'Próbować znaleźć coś albo kogoś.',
      'Стараться найти что-то или кого-то.',
      'To try to find something or somebody.',
    ],
    [
      ['*szukam* pracy', 'я ищу работу', 'I’m looking for a job'],
      ['czego *szukasz*?', 'что ты ищешь?', 'what are you looking for?'],
      ['*poszukaj* w szufladzie', 'поищи в ящике', 'have a look in the drawer'],
      ['*szukała* cię cały dzień', 'она искала тебя весь день', 'she was looking for you all day'],
      ['*poszukamy* innego hotelu', 'мы поищем другую гостиницу', 'we’ll look for another hotel'],
    ],
    [
      [
        'Dzień dobry, *szukam* prezentu dla dziesięciolatka.',
        'Здравствуйте, я ищу подарок для десятилетнего мальчика.',
        'Hello, I’m looking for a present for a ten-year-old boy.',
      ],
      [
        '*Szukamy* mieszkania: dużego, taniego i w centrum. Agentka się śmiała.',
        'Мы ищем квартиру: большую, дешёвую и в центре. Риелтор смеялась.',
        'We’re looking for a flat that’s big, cheap and central. The estate agent laughed.',
      ],
      [
        '*Poszukałem* w internecie i okazało się, że sklep jest za rogiem.',
        'Я поискал в интернете, и оказалось, что магазин за углом.',
        'I searched online and it turned out the shop was round the corner.',
      ],
    ],
    [
      ['*szukać* pomocy', 'искать помощи', 'to seek help'],
      [
        '*szukać* dziury w całym',
        'придираться, искать проблему на пустом месте',
        'to look for problems where there are none',
      ],
    ],
    [
      'Szukać требует родительного: szukam pracy, szukam książki, а не «szukam książkę».',
      'It takes the genitive and no preposition: szukam pracy, szukam kluczy.',
    ]
  ),
  również: page(
    [
      'Znaczy tyle co „też”, ale brzmi trochę poważniej.',
      'То же, что też, но звучит чуть серьёзнее, чаще на письме.',
      'The same as też, but a little more formal; common in writing.',
    ],
    [
      ['ja *również*', 'я тоже', 'me too'],
      ['*również* w niedzielę', 'и в воскресенье тоже', 'on Sundays too'],
      ['on *również* tu pracuje', 'он тоже здесь работает', 'he works here too'],
      [
        'nie tylko dzieci, ale *również* dorośli',
        'не только дети, но и взрослые',
        'not only children but adults too',
      ],
      [
        'dziękuję, *również* pozdrawiam',
        'спасибо, и вам всего доброго',
        'thank you, and best wishes to you too',
      ],
    ],
    [
      [
        'Bilety można kupić w kasie, *również* w dniu koncertu.',
        'Билеты можно купить в кассе, в том числе в день концерта.',
        'Tickets are available at the box office, including on the day of the concert.',
      ],
      [
        'Zapraszamy *również* dzieci, pod warunkiem że przyprowadzą rodziców.',
        'Приглашаем и детей – при условии, что они приведут родителей.',
        'Children are welcome too, provided they bring their parents.',
      ],
      [
        'Wczoraj mieliśmy zebranie. Dziś *również*. Pracować będziemy w czwartek.',
        'Вчера у нас было собрание. Сегодня тоже. Работать будем в четверг.',
        'We had a meeting yesterday. Today as well. We’ll do some work on Thursday.',
      ],
    ],
    [
      ['jak *również*', 'а также', 'as well as'],
      ['ale *również*', 'но и', 'but also'],
    ],
    [
      'Не путай с równie, «такой же»: równie dobry – «такой же хороший».',
      'Równie is a different word: równie dobry means “just as good”.',
    ]
  ),
  ręka: page(
    [
      'Masz dwie: trzymasz nimi rzeczy, piszesz i machasz.',
      'То, чем держат, пишут и машут. По-польски, как и по-русски, это и кисть, и вся рука.',
      'You hold, write and wave with it. In Polish it’s both the hand and the whole arm.',
    ],
    [
      ['umyć *ręce*', 'помыть руки', 'to wash one’s hands'],
      ['podać komuś *rękę*', 'пожать кому-то руку', 'to shake somebody’s hand'],
      ['pisać lewą *ręką*', 'писать левой рукой', 'to write with one’s left hand'],
      ['krem do *rąk*', 'крем для рук', 'hand cream'],
      ['torba w *ręce*', 'сумка в руке', 'a bag in one’s hand'],
    ],
    [
      [
        'Kto ma pytanie, niech podniesie *rękę*.',
        'У кого есть вопрос, поднимите руку.',
        'If you have a question, please raise your hand.',
      ],
      [
        'Dzejson jedną *ręką* podnosi sztangę, a drugą czesze klientkę.',
        'Джейсон одной рукой поднимает штангу, а другой причёсывает клиентку.',
        'Dzejson lifts weights with one hand and combs a client’s hair with the other.',
      ],
      [
        'Boli mnie *ręka*, bo cały weekend malowaliśmy ściany.',
        'У меня болит рука: все выходные мы красили стены.',
        'My arm hurts because we spent the whole weekend painting the walls.',
      ],
    ],
    [
      ['mieć coś pod *ręką*', 'иметь что-то под рукой', 'to have something at hand'],
      ['trzymać się za *ręce*', 'держаться за руки', 'to hold hands'],
    ],
    [
      'Рядом с w ręce говорят и w ręku: это старая форма, но она тоже верная.',
      '“In one’s hand” is w ręce or w ręku; both are correct.',
    ]
  ),
  tydzień: page(
    [
      'Siedem dni, od poniedziałku do niedzieli.',
      'Семь дней, с понедельника по воскресенье.',
      'Seven days, from Monday to Sunday.',
    ],
    [
      ['w tym *tygodniu*', 'на этой неделе', 'this week'],
      ['dwa *tygodnie* temu', 'две недели назад', 'two weeks ago'],
      ['pięć *tygodni*', 'пять недель', 'five weeks'],
      ['za *tydzień*', 'через неделю', 'in a week'],
      ['przed końcem *tygodnia*', 'до конца недели', 'before the end of the week'],
    ],
    [
      [
        'Paczka przyjdzie w przyszłym *tygodniu*.',
        'Посылка придёт на следующей неделе.',
        'The parcel will arrive next week.',
      ],
      [
        'Teodor planuje obiady na cały *tydzień*, a w środę i tak zamawia pizzę.',
        'Теодор планирует обеды на всю неделю, а в среду всё равно заказывает пиццу.',
        'Teodor plans lunches for the whole week and orders pizza on Wednesday anyway.',
      ],
      [
        'Lekarz przyjmuje dwa razy w *tygodniu*, we wtorki i w czwartki.',
        'Врач принимает два раза в неделю, по вторникам и четвергам.',
        'The doctor sees patients twice a week, on Tuesdays and Thursdays.',
      ],
    ],
    [
      ['co *tydzień*', 'каждую неделю', 'every week'],
      ['w ciągu *tygodnia*', 'в течение недели', 'during the week'],
      ['dzień *tygodnia*', 'день недели', 'a day of the week'],
    ],
    [
      'Неделя – tydzień, а niedziela – это воскресенье.',
      'Don’t mix it up with niedziela, which is Sunday.',
    ]
  ),
  głowa: page(
    [
      'Górna część ciała: tu są oczy, usta i wszystkie pomysły.',
      'Верхняя часть тела: там глаза, рот и все идеи.',
      'The top part of the body, with eyes, a mouth and all your ideas.',
    ],
    [
      ['boli mnie *głowa*', 'у меня болит голова', 'I have a headache'],
      ['umyć *głowę*', 'помыть голову', 'to wash one’s hair'],
      ['kręcić *głową*', 'качать головой', 'to shake one’s head'],
      ['mam to w *głowie*', 'это у меня в голове', 'I’ve got it all in my head'],
      ['od stóp do *głów*', 'с ног до головы', 'from head to toe'],
    ],
    [
      [
        'Czy ma pani coś na ból *głowy*?',
        'У вас есть что-нибудь от головной боли?',
        'Do you have anything for a headache?',
      ],
      [
        'Uważaj na *głowę*, drzwi do piwnicy są bardzo niskie.',
        'Береги голову, дверь в подвал очень низкая.',
        'Mind your head, the door to the cellar is very low.',
      ],
      [
        'Świetna odpowiedź przychodzi mi do *głowy* zawsze dzień po kłótni.',
        'Блестящий ответ приходит мне в голову всегда на следующий день после ссоры.',
        'The perfect comeback always comes to me the day after the argument.',
      ],
    ],
    [
      ['przyjść do *głowy*', 'прийти в голову', 'to occur to somebody'],
      ['stracić *głowę*', 'потерять голову', 'to lose one’s head'],
    ],
    [
      '«У меня болит» – boli mnie, с винительным и без u: boli mnie głowa.',
      'The person is in the accusative: boli mnie głowa, literally “the head hurts me”.',
    ]
  ),
  pewien: page(
    [
      'Ktoś konkretny, ale nie mówisz, kto. „Jestem pewien” znaczy, że wiesz na sto procent.',
      'Кто-то конкретный, но не сказано кто. А jestem pewien – «я уверен».',
      'Somebody definite whom you don’t name. Jestem pewien means “I’m sure”.',
    ],
    [
      ['*pewien* człowiek', 'один человек', 'a certain man'],
      ['*pewnego* dnia', 'однажды', 'one day'],
      ['w *pewnym* sensie', 'в каком-то смысле', 'in a sense'],
      ['*pewna* kobieta', 'одна женщина', 'a certain woman'],
      ['nie jestem tego *pewien*', 'я в этом не уверен', 'I’m not sure about that'],
    ],
    [
      [
        '*Pewnego* dnia spakuję plecak i pojadę nad morze.',
        'Однажды я соберу рюкзак и поеду на море.',
        'One day I’ll pack my rucksack and go to the seaside.',
      ],
      [
        'Jestem *pewna*, że to ten przystanek.',
        'Я уверена, что это та самая остановка.',
        'I’m sure this is the right stop.',
      ],
      [
        '*Pewni* znajomi wpadli do nas na chwilę. W niedzielę wyjeżdżają.',
        'Одни знакомые заскочили к нам на минутку. В воскресенье уезжают.',
        'Some friends dropped in for a moment. They’re leaving on Sunday.',
      ],
    ],
    [
      ['do *pewnego* stopnia', 'до некоторой степени', 'to some extent'],
      ['po *pewnym* czasie', 'через некоторое время', 'after some time'],
    ],
    [
      '«Уверен в этом» – jestem tego pewien, с родительным и без предлога w.',
      '“Sure of it” is the genitive with no preposition: jestem tego pewien.',
    ]
  ),
  kolejny: page(
    [
      'Jeszcze jeden, który idzie po poprzednim.',
      'Ещё один, который идёт вслед за предыдущим.',
      'One more, coming after the one before.',
    ],
    [
      ['*kolejny* dzień', 'ещё один день', 'another day'],
      ['*kolejna* próba', 'ещё одна попытка', 'another attempt'],
      ['*kolejne* pytanie', 'следующий вопрос', 'the next question'],
      ['*kolejni* goście', 'очередные гости', 'more guests'],
      ['przed *kolejnym* sezonem', 'перед следующим сезоном', 'before the next season'],
    ],
    [
      [
        '*Kolejny* pociąg do Gdańska odjeżdża o dziewiętnastej.',
        'Следующий поезд до Гданьска отправляется в девятнадцать часов.',
        'The next train to Gdańsk leaves at seven in the evening.',
      ],
      [
        'Teodor wysłał *kolejną* wiadomość z pytaniem, czy przeczytaliśmy poprzednią.',
        'Теодор прислал очередное сообщение: спрашивает, прочитали ли мы предыдущее.',
        'Teodor has sent another message asking whether we’ve read the last one.',
      ],
      [
        'W *kolejnych* dniach ma być cieplej.',
        'В ближайшие дни обещают потепление.',
        'It’s supposed to get warmer over the next few days.',
      ],
    ],
    [
      ['po raz *kolejny*', 'в очередной раз', 'once again'],
      ['*kolejny* etap', 'следующий этап', 'the next stage'],
    ]
  ),
  noc: page(
    [
      'Czas od wieczora do rana, kiedy jest ciemno i większość ludzi śpi.',
      'Тёмное время от вечера до утра, когда почти все спят.',
      'The dark hours between evening and morning, when most people sleep.',
    ],
    [
      ['późno w *nocy*', 'поздно ночью', 'late at night'],
      ['zarwać *noc*', 'не спать всю ночь', 'to stay up all night'],
      ['trzy *noce* w hotelu', 'три ночи в гостинице', 'three nights in a hotel'],
      [
        '*nocą* miasto wygląda inaczej',
        'ночью город выглядит иначе',
        'the city looks different by night',
      ],
    ],
    [
      [
        'Ile kosztuje *noc* ze śniadaniem?',
        'Сколько стоит ночь с завтраком?',
        'How much is a night with breakfast?',
      ],
      [
        'Ktoś nad nami przesuwa szafę tylko w *nocy*. W dzień szafa odpoczywa.',
        'Кто-то над нами двигает шкаф только ночью. Днём шкаф отдыхает.',
        'Somebody upstairs moves their wardrobe only at night. By day the wardrobe rests.',
      ],
      [
        'Pociąg jedzie całą *noc* i rano jest w Świnoujściu.',
        'Поезд идёт всю ночь и утром прибывает в Свиноуйсьце.',
        'The train travels all night and gets to Świnoujście in the morning.',
      ],
    ],
    [
      ['dzień i *noc*', 'день и ночь', 'day and night'],
      ['w środku *nocy*', 'посреди ночи', 'in the middle of the night'],
    ],
    [
      'Ночью – w nocy. А «спокойной ночи» – dobranoc, одним словом.',
      '“At night” is w nocy; “good night” is one word: dobranoc.',
    ]
  ),
  śmierć: page(
    [
      'Koniec życia.',
      'Конец жизни. О человеке мягче сказать odszedł – «ушёл», а не umarł.',
      'The end of life. The gentler way to say that somebody died is odszedł, “passed away”.',
    ],
    [
      ['data *śmierci*', 'дата смерти', 'the date of death'],
      ['walczyć ze *śmiercią*', 'бороться со смертью', 'to fight death'],
      ['nagła *śmierć*', 'внезапная смерть', 'a sudden death'],
      ['rocznica *śmierci*', 'годовщина смерти', 'the anniversary of somebody’s death'],
    ],
    [
      [
        'Po *śmierci* dziadka rodzina dostała wiele listów.',
        'После смерти дедушки семья получила много писем.',
        'The family received many letters after Grandpa died.',
      ],
      [
        'Film opowiada o żołnierzu, który cudem uniknął *śmierci*.',
        'Фильм рассказывает о солдате, который чудом избежал смерти.',
        'The film is about a soldier who narrowly escaped death.',
      ],
      [
        'Na lekcji historii mówiliśmy o *śmierci* ostatniego króla Polski.',
        'На уроке истории мы говорили о смерти последнего короля Польши.',
        'In our history class we talked about the death of the last king of Poland.',
      ],
    ],
    [
      ['przyczyna *śmierci*', 'причина смерти', 'the cause of death'],
      ['sprawa życia i *śmierci*', 'вопрос жизни и смерти', 'a matter of life and death'],
    ]
  ),
  film: page(
    [
      'Ruchomy obraz z historią, do obejrzenia w kinie albo w domu.',
      'История в движущихся картинках: в кино или дома.',
      'A story in moving pictures, at the cinema or at home.',
    ],
    [
      ['obejrzeć *film*', 'посмотреть фильм', 'to watch a film'],
      ['koniec *filmu*', 'конец фильма', 'the end of the film'],
      ['zasnąć na *filmie*', 'заснуть на фильме', 'to fall asleep during a film'],
      ['stare *filmy*', 'старые фильмы', 'old films'],
      ['kanał z *filmami*', 'канал с фильмами', 'a film channel'],
    ],
    [
      [
        'O której zaczyna się *film*?',
        'Во сколько начинается фильм?',
        'What time does the film start?',
      ],
      [
        'W tym *filmie* nikt nic nie mówi, a dziadek i tak pyta, co on powiedział.',
        'В этом фильме никто ничего не говорит, а дедушка всё равно спрашивает: «Что он сказал?»',
        'Nobody says a word in this film, and Grandpa still keeps asking what he said.',
      ],
      [
        'Wolę oglądać *filmy* z napisami niż z lektorem.',
        'Я предпочитаю фильмы с субтитрами, а не с закадровым переводом.',
        'I prefer films with subtitles to a voice-over.',
      ],
    ],
    [
      ['*film* dokumentalny', 'документальный фильм', 'a documentary'],
      ['nakręcić *film*', 'снять фильм', 'to make a film'],
    ]
  ),
  także: page(
    [
      'Dodaje coś do tego, co już było w zdaniu.',
      'Добавляет к сказанному ещё одно. То же, что też.',
      'Adds one more thing to what was said. The same as też.',
    ],
    [
      ['*także* dzieci', 'и дети тоже', 'children too'],
      ['znam *także* jego brata', 'я знаю и его брата', 'I know his brother too'],
      ['dziś, a *także* jutro', 'сегодня, а также завтра', 'today and tomorrow as well'],
      ['nie tylko ty, ale *także* ja', 'не только ты, но и я', 'not only you but me too'],
      ['*także* w weekend', 'в том числе в выходные', 'at the weekend too'],
    ],
    [
      [
        'W cenie jest śniadanie, a *także* parking.',
        'В стоимость входят завтрак и парковка.',
        'The price includes breakfast and parking.',
      ],
      [
        'Na liście gości są *także* ci, którym jesteśmy winni pieniądze. Dostaną tort.',
        'В списке гостей есть и те, кому мы должны деньги. Им достанется торт.',
        'The guest list also includes the people we owe money to. They’ll get cake.',
      ],
      [
        'Ten lek można kupić *także* bez recepty.',
        'Это лекарство можно купить и без рецепта.',
        'You can also buy this medicine without a prescription.',
      ],
    ],
    [
      ['a *także*', 'а также', 'and also'],
      ['ale *także*', 'но и', 'but also'],
    ],
    [
      'Także – «тоже», а «так что» по-польски więc: pada, więc zostaję.',
      'It means “also”. For “so” say więc: pada, więc zostaję.',
    ]
  ),
  przyjaciel: page(
    [
      'Ktoś bardzo bliski, komu ufasz. Kolega jest mniej bliski.',
      'Близкий человек, которому доверяешь. Просто приятель – kolega.',
      'Somebody close whom you trust. A mate or a friend from work is kolega.',
    ],
    [
      ['mój najlepszy *przyjaciel*', 'мой лучший друг', 'my best friend'],
      ['list od *przyjaciela*', 'письмо от друга', 'a letter from a friend'],
      ['*przyjaciele* rodziny', 'друзья семьи', 'friends of the family'],
      ['spotkać się z *przyjaciółmi*', 'встретиться с друзьями', 'to meet up with friends'],
      ['wielu *przyjaciół*', 'много друзей', 'many friends'],
    ],
    [
      [
        'W piątek lepimy z *przyjaciółmi* pierogi.',
        'В пятницу мы с друзьями лепим вареники.',
        'On Friday we’re making pierogi with friends.',
      ],
      [
        'Mój *przyjaciel* z Krakowa znalazł nam tani nocleg.',
        'Мой друг из Кракова нашёл нам недорогой ночлег.',
        'A friend of mine from Kraków found us a cheap place to stay.',
      ],
      [
        'Pan Rudek twierdzi, że nie ma *przyjaciół*, tylko ludzi, którzy przynoszą zupę.',
        'Рудек утверждает, что друзей у него нет, есть только люди, которые приносят суп.',
        'Rudek claims he has no friends, just people who bring him soup.',
      ],
    ],
    [
      ['*przyjaciel* z dzieciństwa', 'друг детства', 'a childhood friend'],
      ['wśród *przyjaciół*', 'в кругу друзей', 'among friends'],
    ],
    [
      'Русское «друг» шире. О приятеле с работы или из школы поляки скажут kolega.',
      'Poles are sparing with this word: a friend from work or school is usually kolega.',
    ]
  ),
  pytanie: page(
    [
      'Zdanie ze znakiem „?”. Zadajesz je, kiedy chcesz się czegoś dowiedzieć.',
      'То, что спрашивают, когда хотят что-то узнать.',
      'What you ask when you want to find something out.',
    ],
    [
      ['mam *pytanie*', 'у меня есть вопрос', 'I have a question'],
      ['bez zbędnych *pytań*', 'без лишних вопросов', 'no unnecessary questions'],
      ['odpowiedzi na *pytania*', 'ответы на вопросы', 'answers to the questions'],
      [
        'zaskoczyć kogoś *pytaniem*',
        'застать кого-то врасплох вопросом',
        'to catch somebody out with a question',
      ],
      ['w tym *pytaniu* jest błąd', 'в этом вопросе ошибка', 'there’s a mistake in this question'],
    ],
    [
      ['Czy są jakieś *pytania*?', 'Есть вопросы?', 'Are there any questions?'],
      [
        'Dziecko zadało mi trzy *pytania* i muszę wrócić na studia.',
        'Ребёнок задал мне три вопроса, и теперь мне пора обратно в университет.',
        'The child asked me three questions and now I have to go back to university.',
      ],
      [
        'Na *pytanie*, kto zjadł ostatni kawałek, odpowiedziała cisza.',
        'На вопрос, кто съел последний кусок, ответила тишина.',
        'When I asked who had eaten the last piece, the only answer was silence.',
      ],
    ],
    [
      ['zadać *pytanie*', 'задать вопрос', 'to ask a question'],
      ['*pytanie* za sto punktów', 'вопрос на засыпку', 'the million-dollar question'],
    ],
    [
      'Вопрос задают – zadać pytanie. А «вопрос времени» – kwestia czasu.',
      'A question is asked: zadać pytanie. But “a question of time” is kwestia czasu.',
    ]
  ),
  znaczyć: page(
    [
      'Mieć jakiś sens. O to pytasz, kiedy nie rozumiesz słowa.',
      'Иметь какой-то смысл. Об этом спрашивают, когда слово непонятно.',
      'To have a meaning. It’s what you ask about a word you don’t know.',
    ],
    [
      ['co to *znaczy*?', 'что это значит?', 'what does it mean?'],
      ['co *znaczą* te znaki?', 'что значат эти знаки?', 'what do these signs mean?'],
      ['to nic nie *znaczyło*', 'это ничего не значило', 'it didn’t mean anything'],
      ['wiele dla mnie *znaczysz*', 'ты много для меня значишь', 'you mean a lot to me'],
      ['co to może *znaczyć*?', 'что бы это значило?', 'what could it mean?'],
    ],
    [
      [
        'Przepraszam, co *znaczy* „wyrób czekoladopodobny”?',
        'Простите, а что значит «изделие, похожее на шоколад»?',
        'Excuse me, what does “chocolate-like product” mean?',
      ],
      [
        'Spotkanie jest jutro, to *znaczy* w środę.',
        'Встреча завтра, то есть в среду.',
        'The meeting is tomorrow, that is, on Wednesday.',
      ],
      [
        'Kciuk w górę *znaczy* u nas „dobrze”, a u szefa „nie mam czasu czytać”.',
        'Большой палец вверх у нас значит «хорошо», а у начальника – «некогда читать».',
        'For us a thumbs-up means “good”; for the boss it means “no time to read this”.',
      ],
    ],
    [
      ['to *znaczy*', 'то есть', 'that is, I mean'],
      ['nic nie *znaczyć*', 'ничего не значить', 'to mean nothing'],
    ],
    [
      '«Значит, идём?» – czyli idziemy? А to znaczy – это «то есть».',
      '“I mean…” when you correct yourself is to znaczy. But “what do you mean?” is co masz na myśli?',
    ]
  ),
  historia: page(
    [
      'To, co było dawniej, albo opowieść o tym, co się komuś zdarzyło.',
      'То, что было в прошлом, или рассказ о том, что с кем-то случилось.',
      'What happened in the past, or a tale of what happened to somebody.',
    ],
    [
      ['*historia* Polski', 'история Польши', 'the history of Poland'],
      ['opowiedzieć *historię*', 'рассказать историю', 'to tell a story'],
      ['nauczyciel *historii*', 'учитель истории', 'a history teacher'],
      ['śmieszne *historie*', 'смешные истории', 'funny stories'],
      ['interesować się *historią*', 'интересоваться историей', 'to be interested in history'],
    ],
    [
      [
        'To długa *historia*, opowiem ci przy kawie.',
        'Это долгая история, расскажу за кофе.',
        'It’s a long story, I’ll tell you over coffee.',
      ],
      [
        'Ten zamek ma osiemset lat *historii* i jedną toaletę.',
        'У этого замка восемьсот лет истории и один туалет.',
        'This castle has eight hundred years of history and one toilet.',
      ],
      [
        'W muzeum można poznać *historię* naszego miasta.',
        'В музее можно познакомиться с историей нашего города.',
        'At the museum you can learn about the history of our town.',
      ],
    ],
    [
      ['przejść do *historii*', 'войти в историю', 'to go down in history'],
      ['*historia* choroby', 'история болезни', 'medical records'],
    ]
  ),
  matka: page(
    [
      'Kobieta, która ma dziecko.',
      'Женщина, у которой есть ребёнок. Слово серьёзнее, чем mama.',
      'A woman who has a child. A more serious word than mama.',
    ],
    [
      ['imię *matki*', 'имя матери', 'mother’s first name'],
      ['jego *matka*', 'его мать', 'his mother'],
      ['pomagać *matce*', 'помогать матери', 'to help one’s mother'],
      ['opiekować się *matką*', 'ухаживать за матерью', 'to look after one’s mother'],
      ['młode *matki*', 'молодые матери', 'young mothers'],
    ],
    [
      [
        'Dzień *Matki* jest w Polsce 26 maja.',
        'День матери в Польше отмечают 26 мая.',
        'In Poland Mother’s Day is on 26 May.',
      ],
      [
        'Jej *matka* uczyła fizyki w tej szkole.',
        'Её мать преподавала физику в этой школе.',
        'Her mother taught physics at this school.',
      ],
      [
        '*Matka* Teodora wysłała mu słoiki, a on odpisał tabelą z terminami ważności.',
        'Мать Теодора прислала ему банки с домашней едой, а он в ответ – таблицу со сроками годности.',
        'Teodor’s mother sent him jars of home cooking, and he wrote back with a table of best-before dates.',
      ],
    ],
    [
      ['*matka* chrzestna', 'крёстная мать', 'a godmother'],
      ['*matka* natura', 'мать-природа', 'Mother Nature'],
    ],
    [
      'О своей матери чаще говорят moja mama. Moja matka звучит холодно.',
      'About their own mother people usually say moja mama. Moja matka can sound cold.',
    ]
  ),
  kraj: page(
    [
      'Na przykład Polska, Czechy albo Włochy.',
      'Например, Польша, Чехия или Италия. А w kraju часто значит «у нас, не за границей».',
      'For example Poland, Czechia or Italy. W kraju often means “here, not abroad”.',
    ],
    [
      ['w naszym *kraju*', 'в нашей стране', 'in our country'],
      ['cały *kraj*', 'вся страна', 'the whole country'],
      [
        '*kraje* Unii Europejskiej',
        'страны Европейского союза',
        'the countries of the European Union',
      ],
      ['poza *krajem*', 'за пределами страны', 'outside the country'],
      ['w wielu *krajach*', 'во многих странах', 'in many countries'],
    ],
    [
      ['Z jakiego *kraju* pani pochodzi?', 'Из какой вы страны?', 'What country are you from?'],
      [
        'Paczki wysyłamy tylko na terenie *kraju*.',
        'Посылки отправляем только по стране.',
        'We only ship parcels within the country.',
      ],
      [
        'Zbieram magnesy z *krajów*, w których miałam tylko przesiadkę.',
        'Я собираю магниты из стран, где у меня была только пересадка.',
        'I collect magnets from countries where I only changed planes.',
      ],
    ],
    [
      ['*kraj* rodzinny', 'родная страна', 'one’s home country'],
      ['wrócić do *kraju*', 'вернуться на родину', 'to return to one’s home country'],
    ],
    [
      'Kraj – не «край»: край стола – brzeg или krawędź.',
      'Kraj is a state on the map. The country as opposed to the town is wieś.',
    ]
  ),
  pokazać: page(
    [
      'Zrobić tak, żeby ktoś coś zobaczył.',
      'Сделать так, чтобы кто-то увидел.',
      'To let somebody see something.',
    ],
    [
      ['*pokażę* ci drogę', 'я покажу тебе дорогу', 'I’ll show you the way'],
      ['proszę *pokazać* bilet', 'покажите, пожалуйста, билет', 'your ticket, please'],
      ['zegar *pokazuje* północ', 'часы показывают полночь', 'the clock says midnight'],
      ['*pokazywała* nam miasto', 'она показывала нам город', 'she was showing us round the town'],
      [
        '*pokazali* mecz w telewizji',
        'матч показали по телевизору',
        'they showed the match on television',
      ],
    ],
    [
      [
        'Może mi pani *pokazać* tę niebieską koszulę?',
        'Можете показать мне эту синюю рубашку?',
        'Could you show me that blue shirt?',
      ],
      [
        'Termometr *pokazuje* trzydzieści stopni, a w biurze ktoś włączył kaloryfer.',
        'Термометр показывает тридцать градусов, а в офисе кто-то включил батарею.',
        'The thermometer says thirty degrees, and somebody at the office has turned on the radiator.',
      ],
      [
        'Teodor *pokazał* mi swoje śrubki. Wszystkie. Trwało to do kolacji.',
        'Теодор показал мне свои винтики. Все. Это длилось до ужина.',
        'Teodor showed me his screws. All of them. It took until dinner.',
      ],
    ],
    [
      ['*pokazać* komuś język', 'показать кому-то язык', 'to stick one’s tongue out at somebody'],
      ['*pokazać*, co się umie', 'показать, на что способен', 'to show what one can do'],
    ]
  ),
  kupić: page(
    [
      'Dać pieniądze i dostać za nie rzecz.',
      'Отдать деньги и получить за них вещь.',
      'To give money and get something for it.',
    ],
    [
      ['*kupić* chleb', 'купить хлеб', 'to buy bread'],
      ['*kupię* ci lody', 'куплю тебе мороженое', 'I’ll buy you an ice cream'],
      ['*kup* dwa bilety', 'купи два билета', 'buy two tickets'],
      ['*kupujemy* mieszkanie', 'мы покупаем квартиру', 'we’re buying a flat'],
      ['*kupili* stary dom', 'они купили старый дом', 'they bought an old house'],
    ],
    [
      [
        'Gdzie mogę *kupić* bilet na tramwaj?',
        'Где можно купить билет на трамвай?',
        'Where can I buy a tram ticket?',
      ],
      [
        'Zawsze *kupuję* chleb w tej piekarni, bo jest jeszcze ciepły.',
        'Я всегда покупаю хлеб в этой пекарне: он там ещё тёплый.',
        'I always buy my bread at this bakery because it’s still warm.',
      ],
      [
        'Poszliśmy *kupić* żarówkę. Wróciliśmy z dywanem, dwiema świecami i bez żarówki.',
        'Мы пошли купить лампочку. Вернулись с ковром, двумя свечами и без лампочки.',
        'We went out to buy a light bulb. We came back with a rug, two candles and no light bulb.',
      ],
    ],
    [
      ['*kupić* na raty', 'купить в рассрочку', 'to buy in instalments'],
      ['*kupić* kota w worku', 'купить кота в мешке', 'to buy a pig in a poke'],
    ],
    [
      'Купить у знакомого – kupić od znajomego, с предлогом od.',
      'You buy from a person with od: kupiłem rower od kolegi.',
    ]
  ),
  aż: page(
    [
      'Mówisz tak, kiedy czegoś jest zaskakująco dużo albo kiedy coś jest zaskakująco daleko. Także: do chwili, gdy.',
      'Подчёркивает, что это много или далеко. А ещё: до тех пор, пока.',
      'Stresses that something is a lot or a long way. Also: until.',
    ],
    [
      ['*aż* trzy razy', 'целых три раза', 'as many as three times'],
      ['*aż* do rana', 'до самого утра', 'right until morning'],
      ['*aż* z Krakowa', 'аж из Кракова', 'all the way from Kraków'],
      ['czekaj, *aż* wrócę', 'подожди, пока я не вернусь', 'wait until I’m back'],
      ['*aż* miło popatrzeć', 'любо-дорого посмотреть', 'it’s a joy to see'],
    ],
    [
      [
        'Sklep jest otwarty *aż* do północy.',
        'Магазин открыт до самой полуночи.',
        'The shop is open right up to midnight.',
      ],
      [
        'Poczekajmy, *aż* przestanie padać.',
        'Подождём, пока дождь кончится.',
        'Let’s wait until it stops raining.',
      ],
      [
        'Bociana zaśpiewała tak wysoko, że *aż* pękła szklanka.',
        'Бочана взяла такую высокую ноту, что аж стакан лопнул.',
        'Bociana sang so high that a glass actually cracked.',
      ],
    ],
    [
      ['*aż* tyle', 'так много', 'that much'],
      ['nie jest *aż* tak źle', 'всё не настолько плохо', 'it’s not that bad'],
    ],
    [
      '«Подожди, пока он не придёт» – poczekaj, aż przyjdzie, без nie.',
      '“Wait until” is czekać, aż: poczekaj, aż przyjdzie.',
    ]
  ),
  podczas: page(
    [
      'W tym czasie, kiedy coś trwa.',
      'Пока что-то идёт: концерт, урок, ужин.',
      'While something is going on: a concert, a lesson, a dinner.',
    ],
    [
      ['*podczas* obiadu', 'во время обеда', 'during lunch'],
      ['*podczas* lotu', 'во время полёта', 'during the flight'],
      ['*podczas* burzy', 'во время грозы', 'during a storm'],
      ['*podczas* przerwy', 'во время перерыва', 'during the break'],
      ['*podczas* mojej nieobecności', 'в моё отсутствие', 'in my absence'],
    ],
    [
      [
        '*Podczas* remontu biblioteka będzie nieczynna.',
        'Во время ремонта библиотека не будет работать.',
        'The library will be closed during the renovation.',
      ],
      [
        'Sąsiadka podlewa nam kwiaty *podczas* urlopu.',
        'Соседка поливает нам цветы, пока мы в отпуске.',
        'Our neighbour waters our plants while we’re on holiday.',
      ],
      [
        'Karolina kichnęła *podczas* wiadomości i dostała sto życzeń zdrowia.',
        'Каролина чихнула во время выпуска новостей и получила сто пожеланий здоровья.',
        'Karolina sneezed during the news and got a hundred messages saying “bless you”.',
      ],
    ],
    [
      ['*podczas* gdy', 'в то время как, тогда как', 'while, whereas'],
      ['*podczas* pobytu', 'во время пребывания', 'during one’s stay'],
    ],
    [
      'Перед глаголом одного podczas мало, нужно podczas gdy или просто kiedy: kiedy spałem.',
      'Before a verb you need podczas gdy, or simply kiedy: kiedy spałem.',
    ]
  ),
  ani: page(
    [
      'Łączy rzeczy, których nie ma. „Nie” przy czasowniku zostaje.',
      'Соединяет то, чего нет. Отрицание nie при глаголе остаётся.',
      'Joins things that are not there. The verb still needs nie.',
    ],
    [
      ['*ani* ja, ani ty', 'ни я, ни ты', 'neither you nor I'],
      ['*ani* razu', 'ни разу', 'not once'],
      ['nie ma *ani* grosza', 'у него ни гроша', 'he hasn’t got a penny'],
      ['*ani* jednego błędu', 'ни одной ошибки', 'not a single mistake'],
    ],
    [
      [
        'Nie byłam *ani* w Gdańsku, ani w Sopocie.',
        'Я не была ни в Гданьске, ни в Сопоте.',
        'I’ve been to neither Gdańsk nor Sopot.',
      ],
      [
        'Przez całą drogę pan Rudek nie powiedział *ani* słowa. Podobało mu się.',
        'За всю дорогу Рудек не сказал ни слова. Ему понравилось.',
        'Rudek didn’t say a word the whole way. He enjoyed it.',
      ],
      [
        'Nie ma *ani* chleba, ani masła, muszę iść do sklepu.',
        'Нет ни хлеба, ни масла, надо идти в магазин.',
        'There’s no bread and no butter, I have to go to the shop.',
      ],
    ],
    [
      ['*ani* trochę', 'ни капельки', 'not in the least'],
      ['*ani* mi się śni', 'и не подумаю, ещё чего', 'no way, not on your life'],
    ],
    [
      '«Ни один» – ani jeden или żaden: nie mam ani jednego biletu.',
      'The verb is negated as well: nie mam ani psa, ani kota.',
    ]
  ),
  miesiąc: page(
    [
      'Dwunasta część roku, na przykład maj.',
      'Двенадцатая часть года, например май. В нём чуть больше четырёх недель.',
      'One of the twelve parts of a year, for example May; a little over four weeks.',
    ],
    [
      ['w zeszłym *miesiącu*', 'в прошлом месяце', 'last month'],
      ['trzy *miesiące*', 'три месяца', 'three months'],
      ['pięć *miesięcy*', 'пять месяцев', 'five months'],
      ['pod koniec *miesiąca*', 'в конце месяца', 'at the end of the month'],
      ['raz na *miesiąc*', 'раз в месяц', 'once a month'],
    ],
    [
      [
        'Czynsz płacę do dziesiątego dnia każdego *miesiąca*.',
        'Я плачу за квартиру до десятого числа каждого месяца.',
        'I pay the rent by the tenth of each month.',
      ],
      [
        'Uczę się polskiego od sześciu *miesięcy*.',
        'Я учу польский уже шесть месяцев.',
        'I’ve been learning Polish for six months.',
      ],
      [
        'Remont miał trwać *miesiąc*, tylko nikt nie zapytał który.',
        'Ремонт должен был занять месяц, только никто не спросил какой.',
        'The renovation was supposed to take a month; nobody asked which one.',
      ],
    ],
    [
      ['co *miesiąc*', 'каждый месяц', 'every month'],
      ['*miesiąc* miodowy', 'медовый месяц', 'a honeymoon'],
    ],
    [
      'Месяц на небе – księżyc. Miesiąc – только в календаре.',
      'The moon is księżyc; miesiąc is only the one in the calendar.',
    ]
  ),
  nadal: page(
    [
      'Tak było wcześniej i tak jest teraz.',
      'Так было раньше, и ничего не изменилось.',
      'It was so before, and nothing has changed.',
    ],
    [
      ['*nadal* pada', 'дождь всё ещё идёт', 'it’s still raining'],
      ['*nadal* tu mieszkam', 'я по-прежнему здесь живу', 'I still live here'],
      ['*nadal* nic nie wiadomo', 'по-прежнему ничего не известно', 'there’s still no news'],
      ['czy to *nadal* aktualne?', 'это ещё актуально?', 'is this still available?'],
      ['*nadal* mam twoją książkę', 'твоя книга всё ещё у меня', 'I’ve still got your book'],
    ],
    [
      [
        'Dzień dobry, czy ten pokój jest *nadal* wolny?',
        'Здравствуйте, эта комната ещё свободна?',
        'Hello, is this room still available?',
      ],
      [
        'Wysłałam formularz w marcu i *nadal* czekam na odpowiedź.',
        'Я отправила бланк в марте и до сих пор жду ответа.',
        'I sent in the form in March and I’m still waiting for an answer.',
      ],
      [
        'Dziadek ma osiemdziesiąt lat i *nadal* twierdzi, że jeszcze urośnie.',
        'Дедушке восемьдесят, а он по-прежнему утверждает, что ещё вырастет.',
        'Grandpa is eighty and still claims he’s going to grow.',
      ],
    ],
    [
      ['*nadal* nie wiem', 'я всё ещё не знаю', 'I still don’t know'],
      ['*nadal* obowiązuje', 'по-прежнему действует', 'is still in force'],
    ]
  ),
  samochód: page(
    [
      'Ma cztery koła, silnik i kierowcę. W rozmowie także „auto”.',
      'Четыре колеса, мотор и водитель. В разговоре ещё и auto.',
      'It has four wheels, an engine and a driver. People also say auto.',
    ],
    [
      ['jeździć *samochodem*', 'ездить на машине', 'to go by car'],
      ['kluczyki do *samochodu*', 'ключи от машины', 'car keys'],
      ['zostawić coś w *samochodzie*', 'оставить что-то в машине', 'to leave something in the car'],
      ['używane *samochody*', 'подержанные машины', 'used cars'],
      ['nowy *samochód*', 'новая машина', 'a new car'],
    ],
    [
      [
        'Przepraszam, czy to pana *samochód* stoi przed bramą?',
        'Извините, это ваша машина стоит перед воротами?',
        'Excuse me, is that your car in front of the gate?',
      ],
      [
        'Pojedziemy *samochodem* czy pociągiem?',
        'Поедем на машине или на поезде?',
        'Shall we go by car or by train?',
      ],
      [
        'Dzejson tak dokładnie umył *samochód*, że potem nie mógł go znaleźć na parkingu.',
        'Джейсон так хорошо отмыл машину, что потом не мог найти её на парковке.',
        'Dzejson washed his car so thoroughly that he couldn’t find it in the car park afterwards.',
      ],
    ],
    [
      ['prowadzić *samochód*', 'водить машину', 'to drive a car'],
      ['*samochód* osobowy', 'легковой автомобиль', 'a passenger car'],
    ],
    [
      'Ехать на машине – jechać samochodem, творительный без предлога.',
      '“By car” is samochodem, the instrumental with no preposition.',
    ]
  ),
  temu: page(
    [
      'Stoi po czasie i pokazuje, ile minęło od tamtej chwili.',
      'Стоит после срока и показывает, сколько времени прошло.',
      'It comes after the time and says how long it has been.',
    ],
    [
      ['dwa dni *temu*', 'два дня назад', 'two days ago'],
      ['rok *temu*', 'год назад', 'a year ago'],
      ['chwilę *temu*', 'минуту назад, только что', 'a moment ago'],
      ['dawno *temu*', 'давным-давно', 'long ago'],
      ['godzinę *temu*', 'час назад', 'an hour ago'],
    ],
    [
      [
        'Autobus odjechał minutę *temu*, następny jest za pół godziny.',
        'Автобус ушёл минуту назад, следующий через полчаса.',
        'The bus left a minute ago; the next one is in half an hour.',
      ],
      [
        'Trzy miesiące *temu* nie umiałem nawet powiedzieć „dzień dobry”.',
        'Три месяца назад я не умел сказать даже «добрый день».',
        'Three months ago I couldn’t even say “good morning”.',
      ],
      [
        'Sto lat *temu* ta kamienica miała już windę. Tę samą.',
        'Сто лет назад в этом доме уже был лифт. Тот же самый.',
        'A hundred years ago this building already had a lift. The same one.',
      ],
    ],
    [
      ['jakiś czas *temu*', 'некоторое время назад', 'some time ago'],
      ['nie tak dawno *temu*', 'не так давно', 'not so long ago'],
    ],
    [
      'Срок перед temu стоит в винительном: godzinę temu, minutę temu, а не «godzina temu».',
      'The time before temu is in the accusative: godzinę temu, minutę temu.',
    ]
  ),
  'dziać się': page(
    [
      'Tak mówimy o wydarzeniach, które teraz trwają.',
      'Так говорят о событиях: что-то идёт прямо сейчас.',
      'Used about events: something is going on.',
    ],
    [
      ['co tu *się dzieje*?', 'что здесь происходит?', 'what’s going on here?'],
      ['*dzieją się* dziwne rzeczy', 'происходят странные вещи', 'strange things are happening'],
      ['wiele *się działo*', 'много чего происходило', 'a lot was going on'],
      ['zaraz zacznie *się dziać*', 'сейчас начнётся', 'things are about to get lively'],
      ['akcja *dzieje się* w Łodzi', 'действие происходит в Лодзи', 'the story is set in Łódź'],
    ],
    [
      [
        'Co *się dzieje*, że nie ma światła w całym budynku?',
        'Что происходит, почему во всём здании нет света?',
        'What’s going on? Why are the lights out in the whole building?',
      ],
      [
        'Przez pierwsze sto stron powieści nic się nie *dzieje*, a potem zaczyna padać.',
        'Первые сто страниц романа ничего не происходит, а потом начинается дождь.',
        'For the first hundred pages of the novel nothing happens, and then it starts to rain.',
      ],
      [
        'Latem w naszym mieście dużo *się dzieje*: koncerty, targi, kino na rynku.',
        'Летом у нас в городе много всего: концерты, ярмарки, кино на площади.',
        'A lot goes on in our town in summer: concerts, markets, films in the square.',
      ],
    ],
    [
      ['niech *się dzieje*, co chce', 'будь что будет', 'come what may'],
      ['co się z tobą *dzieje*?', 'что с тобой такое?', 'what’s the matter with you?'],
    ],
    [
      'Если всё уже случилось, говорят stało się: co się stało?',
      'For one thing that has already happened, say stało się: co się stało?',
    ]
  ),
  pytać: page(
    [
      'Zwracać się do kogoś, kiedy chcesz się czegoś dowiedzieć.',
      'Задавать вопрос и ждать ответа.',
      'To put a question and wait for an answer.',
    ],
    [
      ['*pytać* o cenę', 'спрашивать о цене', 'to ask about the price'],
      ['*zapytaj* Karolinę', 'спроси Каролину', 'ask Karolina'],
      ['*zapytam* w recepcji', 'я спрошу на ресепшен', 'I’ll ask at reception'],
      ['wszyscy *pytają* o ciebie', 'все о тебе спрашивают', 'everybody’s asking about you'],
      ['nikt mnie nie *pytał*', 'меня никто не спрашивал', 'nobody asked me'],
    ],
    [
      ['Czy mogę o coś *zapytać*?', 'Можно кое о чём спросить?', 'Can I ask you something?'],
      [
        '*Zapytałam* lekarza, czy mogę wrócić do biegania.',
        'Я спросила врача, можно ли мне снова бегать.',
        'I asked the doctor whether I could start running again.',
      ],
      [
        'Dzieci *pytają* „dlaczego?” osiem razy z rzędu. Za dziewiątym dzwonimy do profesora.',
        'Дети спрашивают «почему?» восемь раз подряд. На девятый мы звоним профессору.',
        'The children ask “why?” eight times in a row. On the ninth we ring the professor.',
      ],
    ],
    [
      ['*pytać* o drogę', 'спрашивать дорогу', 'to ask the way'],
      ['*pytać* o zgodę', 'спрашивать разрешения', 'to ask for permission'],
    ],
    [
      'Спросить у мамы – zapytać mamę, без u. Спросить о ключах – zapytać o klucze.',
      'Pytać is for questions. When you ask somebody to do something, it’s prosić.',
    ]
  ),
  dzisiaj: page(
    [
      'Tego dnia, który właśnie trwa. Krócej: „dziś”.',
      'В тот день, который идёт сейчас. Короче – dziś.',
      'On the day that is going on now. The short form is dziś.',
    ],
    [
      ['*dzisiaj* rano', 'сегодня утром', 'this morning'],
      ['*dzisiaj* wieczorem', 'сегодня вечером', 'tonight'],
      ['jaki *dzisiaj* dzień?', 'какой сегодня день?', 'what day is it today?'],
      ['tylko *dzisiaj*', 'только сегодня', 'today only'],
      ['do *dzisiaj*', 'до сегодняшнего дня', 'to this day'],
    ],
    [
      [
        'Nie mogę *dzisiaj* przyjść, mam wizytę u dentysty.',
        'Я не могу сегодня прийти, у меня приём у стоматолога.',
        'I can’t come today, I’ve got a dentist’s appointment.',
      ],
      [
        '*Dzisiaj* wszystko poszło zgodnie z planem. Teodor jest zaniepokojony.',
        'Сегодня всё прошло по плану. Теодор обеспокоен.',
        'Today everything went according to plan. Teodor is worried.',
      ],
      [
        '*Dzisiaj* nie gotuję: została zupa z wczoraj.',
        'Сегодня я не готовлю: остался вчерашний суп.',
        'I’m not cooking today, there’s soup left over from yesterday.',
      ],
    ],
    [
      ['od *dzisiaj*', 'с сегодняшнего дня', 'from today'],
      ['jeszcze *dzisiaj*', 'ещё сегодня, не откладывая', 'before the day is over'],
    ]
  ),
  czytać: page(
    [
      'Patrzeć na litery i rozumieć, co jest napisane.',
      'Смотреть на буквы и понимать, что написано.',
      'To look at letters and understand what they say.',
    ],
    [
      ['*czytam* gazetę', 'я читаю газету', 'I’m reading the newspaper'],
      ['*przeczytaj* to jeszcze raz', 'прочитай это ещё раз', 'read it again'],
      ['*czytali* dzieciom bajki', 'они читали детям сказки', 'they read stories to the children'],
      ['*przeczytam* to jutro', 'прочитаю это завтра', 'I’ll read it tomorrow'],
      ['*czytać* po polsku', 'читать по-польски', 'to read in Polish'],
    ],
    [
      [
        'Proszę uważnie *przeczytać* umowę przed podpisaniem.',
        'Внимательно прочитайте договор, прежде чем подписывать.',
        'Please read the contract carefully before you sign it.',
      ],
      [
        'Nikt nie *czyta* regulaminu, a wszyscy klikają „przeczytałem”.',
        'Никто не читает правила, но все нажимают «прочитал».',
        'Nobody reads the terms, yet everybody clicks “I have read them”.',
      ],
      [
        'Wieczorem zwykle *czytam* w łóżku przez pół godziny.',
        'Вечером я обычно полчаса читаю в кровати.',
        'In the evening I usually read in bed for half an hour.',
      ],
    ],
    [
      ['*czytać* na głos', 'читать вслух', 'to read aloud'],
      ['*czytać* między wierszami', 'читать между строк', 'to read between the lines'],
    ]
  ),
  młody: page(
    [
      'Ma mało lat.',
      'Тот, кому немного лет. Так говорят и о картошке.',
      'Somebody who hasn’t lived many years yet. New potatoes are młode too.',
    ],
    [
      ['*młody* lekarz', 'молодой врач', 'a young doctor'],
      ['*młodzi* ludzie', 'молодые люди', 'young people'],
      ['*młode* ziemniaki', 'молодая картошка', 'new potatoes'],
      ['*młodszy* brat', 'младший брат', 'a younger brother'],
      ['rady dla *młodych*', 'советы молодым', 'advice for the young'],
    ],
    [
      [
        'Mój *młodszy* syn chodzi do trzeciej klasy.',
        'Мой младший сын ходит в третий класс.',
        'My younger son is in the third year.',
      ],
      [
        'Babcia mówi, że jest za *młoda* na kurs komputerowy dla seniorów.',
        'Бабушка говорит, что слишком молода для компьютерных курсов для пенсионеров.',
        'Grandma says she’s too young for the seniors’ computer course.',
      ],
      [
        'Szukamy kogoś *młodego* z dwudziestoletnim doświadczeniem.',
        'Ищем кого-нибудь молодого с двадцатилетним опытом.',
        'We’re looking for somebody young with twenty years’ experience.',
      ],
    ],
    [
      ['pan *młody*', 'жених', 'a bridegroom'],
      ['panna *młoda*', 'невеста', 'a bride'],
    ],
    [
      'Pan młody – это жених на свадьбе. К незнакомому обращаются proszę pana.',
      'Pan młody isn’t just any young man: he’s the bridegroom.',
    ]
  ),
  wcześnie: page(
    [
      'Przed zwykłą porą albo na początku dnia.',
      'До обычного времени или в начале дня.',
      'Before the usual time, or at the start of the day.',
    ],
    [
      ['wstawać *wcześnie*', 'вставать рано', 'to get up early'],
      ['za *wcześnie* na obiad', 'обедать ещё рано', 'too early for lunch'],
      ['przyjść zbyt *wcześnie*', 'прийти слишком рано', 'to come too early'],
      ['*wcześnie* chodzić spać', 'рано ложиться спать', 'to go to bed early'],
    ],
    [
      [
        'W grudniu *wcześnie* robi się ciemno.',
        'В декабре рано темнеет.',
        'It gets dark early in December.',
      ],
      [
        'Goście przyszli godzinę za *wcześnie* i sami nakryli do stołu.',
        'Гости пришли на час раньше и сами накрыли на стол.',
        'The guests came an hour early and laid the table themselves.',
      ],
      [
        'Idę dziś *wcześnie* spać, jutro mam egzamin.',
        'Я сегодня ложусь рано, завтра экзамен.',
        'I’m going to bed early tonight, I have an exam tomorrow.',
      ],
    ],
    [
      ['*wcześnie* rano', 'рано утром', 'early in the morning'],
      ['jeszcze za *wcześnie*', 'ещё рано', 'it’s too early yet'],
    ],
    [
      'Рано – wcześnie, а польское rano – это «утром»: spotkajmy się rano.',
      'Wcześnie is “early”; rano is “in the morning”.',
    ]
  ),
  patrzeć: page(
    [
      'Kierować oczy na coś albo na kogoś.',
      'Направлять взгляд на что-то или на кого-то.',
      'To turn your eyes towards something or somebody.',
    ],
    [
      ['*patrzę* przez okno', 'я смотрю в окно', 'I’m looking out of the window'],
      ['*popatrz* na to', 'посмотри на это', 'look at this'],
      ['*patrz* pod nogi', 'смотри под ноги', 'watch your step'],
      ['wszyscy na nas *patrzą*', 'все на нас смотрят', 'everybody’s looking at us'],
      [
        '*patrzyła* na mnie bez słowa',
        'она молча смотрела на меня',
        'she looked at me without a word',
      ],
      ['miło *popatrzeć*', 'приятно посмотреть', 'it’s nice to look at'],
    ],
    [
      [
        '*Patrz* na drogę, a nie w telefon.',
        'Смотри на дорогу, а не в телефон.',
        'Look at the road, not at your phone.',
      ],
      [
        'Możemy długo *patrzeć* na brudne naczynia, ale same się nie umyją.',
        'Можно долго смотреть на грязную посуду, но сама она не помоется.',
        'We can look at the dirty dishes for as long as we like, but they won’t wash themselves.',
      ],
      [
        '*Popatrz*, jaki ładny zachód słońca!',
        'Посмотри, какой красивый закат!',
        'Look, what a beautiful sunset!',
      ],
    ],
    [
      ['*patrzeć* komuś w oczy', 'смотреть кому-то в глаза', 'to look somebody in the eye'],
      ['*patrzeć* w niebo', 'смотреть в небо', 'to look up at the sky'],
    ],
    [
      'Фильм, матч и телевизор – oglądać, а не patrzeć: oglądam film.',
      'For a film, a match or television it’s oglądać: oglądam film.',
    ]
  ),
  'podobać się': page(
    [
      'Kiedy na coś patrzysz albo czegoś słuchasz i jest ci przyjemnie.',
      'Когда смотришь на что-то или слушаешь, и тебе приятно.',
      'When something looks or sounds good to you.',
    ],
    [
      ['ten pomysł mi *się podoba*', 'мне нравится эта идея', 'I like this idea'],
      ['czy te buty ci *się podobają*?', 'тебе нравятся эти ботинки?', 'do you like these shoes?'],
      ['prezent jej *się spodobał*', 'подарок ей понравился', 'she liked the present'],
      ['na pewno ci *się spodoba*', 'тебе точно понравится', 'you’re bound to like it'],
      ['ona wszystkim *się podoba*', 'она всем нравится', 'everybody finds her attractive'],
    ],
    [
      [
        '*Podoba* mi się w Krakowie, ale wolę mieszkać nad morzem.',
        'Мне нравится в Кракове, но жить я предпочитаю у моря.',
        'I like it in Kraków, but I’d rather live by the sea.',
      ],
      [
        'Koncert bardzo nam *się podobał*.',
        'Концерт нам очень понравился.',
        'We enjoyed the concert very much.',
      ],
      [
        'Dzieciom najbardziej *spodobało się* pudełko od prezentu.',
        'Детям больше всего понравилась коробка от подарка.',
        'What the children liked best was the box the present came in.',
      ],
    ],
    [
      ['jak ci *się podoba*?', 'как тебе?', 'how do you like it?'],
      ['*podobać się* komuś', 'нравиться кому-то', 'to be to somebody’s liking'],
    ],
    [
      'Еда не podoba się, а smakuje: ta zupa mi smakuje.',
      'About food say smakuje mi, and about things you like doing lubię: lubię pływać.',
    ]
  ),
  wysoki: page(
    [
      'Ma dużo centymetrów od ziemi do góry. Także o cenie i temperaturze.',
      'Большой снизу вверх. Ещё так говорят о цене и температуре.',
      'It goes a long way up. Also said of prices and temperatures.',
    ],
    [
      ['*wysoki* budynek', 'высокое здание', 'a tall building'],
      ['*wysoka* cena', 'высокая цена', 'a high price'],
      ['*wysokie* góry', 'высокие горы', 'high mountains'],
      ['*wysocy* koszykarze', 'высокие баскетболисты', 'tall basketball players'],
      ['*wyższy* ode mnie', 'выше меня', 'taller than me'],
    ],
    [
      [
        'Czy ktoś *wysoki* może mi zdjąć walizkę z półki?',
        'Кто-нибудь высокий может снять мне чемодан с полки?',
        'Could somebody tall get my suitcase down from the rack?',
      ],
      [
        'Mój syn jest już *wyższy* od lodówki i zagląda do niej coraz częściej.',
        'Мой сын уже выше холодильника и заглядывает в него всё чаще.',
        'My son is taller than the fridge now and looks inside it more and more often.',
      ],
      [
        'W tym miesiącu mamy *wysoki* rachunek za prąd.',
        'В этом месяце у нас большой счёт за электричество.',
        'Our electricity bill is high this month.',
      ],
    ],
    [
      ['*wysoka* temperatura', 'высокая температура', 'a high temperature'],
      ['*wysoki* poziom', 'высокий уровень', 'a high level'],
    ],
    [
      'Выше меня – wyższy ode mnie, с предлогом od.',
      '“Taller than me” is wyższy ode mnie, with od.',
    ]
  ),
  woda: page(
    [
      'Płyn bez koloru i smaku. Pijesz go, myjesz się nim i czasem w nim pływasz.',
      'Жидкость без цвета и вкуса: её пьют, в ней моются и плавают.',
      'A liquid with no colour or taste: we drink it, wash in it and swim in it.',
    ],
    [
      ['szklanka *wody*', 'стакан воды', 'a glass of water'],
      ['*woda* gazowana', 'газированная вода', 'sparkling water'],
      ['pić *wodę*', 'пить воду', 'to drink water'],
      ['umyć ciepłą *wodą*', 'вымыть тёплой водой', 'to wash with warm water'],
      ['stać po kolana w *wodzie*', 'стоять по колено в воде', 'to stand knee-deep in water'],
    ],
    [
      [
        'Poproszę *wodę* niegazowaną, bez lodu.',
        'Воду без газа, пожалуйста, и без льда.',
        'Still water, please, no ice.',
      ],
      [
        'Jutro od ósmej nie będzie ciepłej *wody*.',
        'Завтра с восьми не будет горячей воды.',
        'There’ll be no hot water tomorrow from eight.',
      ],
      [
        'Teodor wszedł do jeziora po kostki i ogłosił, że *woda* jest ciepła. Nikt nie uwierzył.',
        'Теодор зашёл в озеро по щиколотку и объявил, что вода тёплая. Никто не поверил.',
        'Teodor walked into the lake up to his ankles and announced that the water was warm. Nobody believed him.',
      ],
    ],
    [
      ['*woda* z kranu', 'вода из-под крана', 'tap water'],
      ['*woda* mineralna', 'минеральная вода', 'mineral water'],
    ],
    [
      'Горячая вода в кране по-польски просто ciepła: nie ma ciepłej wody.',
      'What comes out of the hot tap is ciepła woda, literally “warm water”.',
    ]
  ),
  jeść: page(
    [
      'Wkładać jedzenie do ust, gryźć i połykać.',
      'Отправлять еду в рот, жевать и глотать.',
      'To put food in your mouth, chew and swallow.',
    ],
    [
      ['*jem* śniadanie o ósmej', 'я завтракаю в восемь', 'I have breakfast at eight'],
      ['co *jesz*?', 'что ты ешь?', 'what are you eating?'],
      ['nie *jedzą* mięsa', 'они не едят мяса', 'they don’t eat meat'],
      ['*zjedz* zupę', 'съешь суп', 'eat your soup'],
      ['*zjemy* coś na mieście', 'поедим где-нибудь в городе', 'we’ll eat out'],
    ],
    [
      [
        'Od wczoraj nic nie *jadłem*.',
        'Я со вчерашнего дня ничего не ел.',
        'I haven’t eaten anything since yesterday.',
      ],
      [
        'Szarlotka piecze cały dzień, a na kolację *je* kanapkę z serem.',
        'Шарлотка весь день печёт, а на ужин ест бутерброд с сыром.',
        'Szarlotka bakes all day and has a cheese sandwich for supper.',
      ],
      [
        'Dziecko *zjadło* trzy łyżki zupy, reszta jest na ścianie.',
        'Ребёнок съел три ложки супа, остальное на стене.',
        'The child ate three spoonfuls of soup; the rest is on the wall.',
      ],
    ],
    [
      ['*jeść* obiad', 'обедать', 'to have lunch'],
      ['dać komuś *jeść*', 'накормить кого-то', 'to give somebody something to eat'],
    ],
    [
      'Завтракать, обедать, ужинать – jeść śniadanie, obiad, kolację.',
      'Meals go with jeść: jeść śniadanie, obiad, kolację.',
    ]
  ),
  zabrać: page(
    [
      'Wziąć coś albo kogoś ze sobą. Także: wziąć komuś to, co miał.',
      'Взять кого-то или что-то с собой. А ещё – отнять или унести.',
      'To take something or somebody with you. Also to take something away from somebody.',
    ],
    [
      ['*zabierz* kurtkę', 'возьми с собой куртку', 'take your jacket'],
      ['*zabiorę* cię do kina', 'я свожу тебя в кино', 'I’ll take you to the cinema'],
      ['*zabrali* nam stolik', 'у нас забрали столик', 'they took our table away'],
      [
        'praca *zabiera* dużo czasu',
        'работа отнимает много времени',
        'work takes up a lot of time',
      ],
      ['co *zabrać* na wyjazd?', 'что взять с собой в поездку?', 'what should I take on the trip?'],
    ],
    [
      [
        'Nie zapomnij *zabrać* dowodu osobistego.',
        'Не забудь взять удостоверение личности.',
        'Don’t forget to take your ID card.',
      ],
      [
        '*Zabraliśmy* dziadka na koncert rockowy. To on nie chciał wracać.',
        'Мы взяли дедушку на рок-концерт. Домой не хотел как раз он.',
        'We took Grandpa to a rock concert. He was the one who didn’t want to go home.',
      ],
      [
        'Dojazd *zabiera* mi godzinę w jedną stronę.',
        'Дорога отнимает у меня час в один конец.',
        'My commute takes me an hour each way.',
      ],
    ],
    [
      ['*zabrać* ze sobą', 'взять с собой', 'to take with you'],
      ['*zabrać* się do pracy', 'взяться за работу', 'to get down to work'],
    ],
    [
      'Забрать посылку с почты или ребёнка из сада – odebrać.',
      'To collect a parcel or a child from nursery is odebrać.',
    ]
  ),
  'na pewno': page(
    [
      'Bez żadnych wątpliwości, na sto procent.',
      'Без всяких сомнений, на сто процентов.',
      'Without any doubt, a hundred per cent.',
    ],
    [
      ['*na pewno* przyjdę', 'я точно приду', 'I’ll definitely come'],
      ['*na pewno*?', 'точно?', 'are you sure?'],
      ['*na pewno* nie', 'точно нет', 'definitely not'],
      ['to *na pewno* on', 'это наверняка он', 'it must be him'],
      ['jutro *na pewno* zadzwonię', 'завтра обязательно позвоню', 'I’ll call tomorrow for sure'],
    ],
    [
      [
        'Paczka *na pewno* dojdzie przed świętami.',
        'Посылка точно придёт до праздников.',
        'The parcel will definitely arrive before Christmas.',
      ],
      [
        'Teodor *na pewno* wziął drugą latarkę, trzecią mapę i czwarty termos.',
        'Теодор наверняка взял второй фонарик, третью карту и четвёртый термос.',
        'Teodor has certainly packed a second torch, a third map and a fourth flask.',
      ],
      [
        'Czy *na pewno* chce pan usunąć ten plik?',
        'Вы уверены, что хотите удалить этот файл?',
        'Are you sure you want to delete this file?',
      ],
    ],
    [
      ['już *na pewno*', 'теперь уж точно', 'for certain now'],
      ['wiedzieć *na pewno*', 'знать наверняка', 'to know for certain'],
    ],
    [
      'Na pewno – «точно», а pewnie – только «наверное». Пишется в два слова.',
      'It’s two words, and stronger than pewnie, which is only “probably”.',
    ]
  ),
  imię: page(
    [
      'Tak mówią do ciebie bliscy. W formularzu stoi przed nazwiskiem.',
      'То, как тебя зовут близкие. В анкете стоит перед фамилией.',
      'What people close to you call you. On a form it comes before the surname.',
    ],
    [
      ['*imię* i nazwisko', 'имя и фамилия', 'full name'],
      ['nie pamiętam jego *imienia*', 'не помню его имени', 'I can’t remember his name'],
      ['podpisać się *imieniem*', 'подписаться именем', 'to sign with one’s first name'],
      ['modne *imiona*', 'модные имена', 'fashionable names'],
      ['lista *imion*', 'список имён', 'a list of names'],
    ],
    [
      ['Jak masz na *imię*?', 'Как тебя зовут?', 'What’s your name?'],
      [
        'Proszę wpisać *imię* i nazwisko drukowanymi literami.',
        'Впишите имя и фамилию печатными буквами.',
        'Please write your full name in block capitals.',
      ],
      [
        'Nasz kot ma cztery *imiona* i nie reaguje na żadne.',
        'У нашего кота четыре имени, и он не отзывается ни на одно.',
        'Our cat has four names and answers to none of them.',
      ],
    ],
    [
      [
        'mówić komuś po *imieniu*',
        'быть с кем-то на «ты»',
        'to be on first-name terms with somebody',
      ],
      ['w *imieniu* firmy', 'от имени компании', 'on behalf of the company'],
    ],
    [
      'У человека imię и nazwisko, у вещи, улицы или фирмы – nazwa.',
      'Imię is a first name, nazwisko a surname, and nazwa the name of a thing, a street or a company.',
    ]
  ),
  długo: page(
    [
      'Przez wiele minut, godzin albo lat.',
      'Много минут, часов или лет.',
      'For many minutes, hours or years.',
    ],
    [
      ['czekać *długo*', 'долго ждать', 'to wait a long time'],
      ['jak *długo* to potrwa?', 'сколько это займёт?', 'how long will it take?'],
      ['nie rozmawiali *długo*', 'они недолго разговаривали', 'they didn’t talk long'],
      ['tak *długo*, jak trzeba', 'столько, сколько нужно', 'as long as it takes'],
      ['wyjechać na *długo*', 'уехать надолго', 'to go away for a long time'],
    ],
    [
      [
        'Jak *długo* trzeba gotować ten ryż?',
        'Сколько нужно варить этот рис?',
        'How long do you have to boil this rice?',
      ],
      [
        '*Długo* szukałem idealnego krzesła, teraz leży na nim pranie.',
        'Я долго искал идеальный стул, теперь на нём лежит бельё.',
        'I spent a long time looking for the perfect chair, and now it’s covered in laundry.',
      ],
      [
        'Nie mogę *długo* rozmawiać, zaraz wysiadam.',
        'Я не могу долго говорить, сейчас выхожу.',
        'I can’t talk long, I’m getting off in a minute.',
      ],
    ],
    [
      ['*długo* i szczęśliwie', 'долго и счастливо', 'happily ever after'],
      ['zbyt *długo*', 'слишком долго', 'too long'],
    ],
    [
      'Niedługo одним словом – это обычно «скоро»: niedługo przyjdę.',
      'Written as one word, niedługo usually means “soon”: niedługo przyjdę.',
    ]
  ),
  syn: page(
    [
      'Chłopiec albo mężczyzna: tak mówią o nim rodzice.',
      'Мальчик или мужчина – для своих родителей.',
      'A boy or a man, as his parents see him.',
    ],
    [
      ['mam dwóch *synów*', 'у меня два сына', 'I have two sons'],
      ['list do *syna*', 'письмо сыну', 'a letter to one’s son'],
      ['kupić *synowi* rower', 'купить сыну велосипед', 'to buy one’s son a bike'],
      ['jadę z *synem* nad morze', 'я еду с сыном на море', 'I’m going to the seaside with my son'],
      ['ich *synowie* są już dorośli', 'их сыновья уже взрослые', 'their sons are grown up now'],
    ],
    [
      [
        'Odbieram *syna* z przedszkola o czwartej.',
        'Я забираю сына из детского сада в четыре.',
        'I pick my son up from nursery at four.',
      ],
      [
        '*Syn* zapytał, czy pomogę mu w matematyce. Udałam, że śpię.',
        'Сын спросил, помогу ли я ему с математикой. Я притворилась, что сплю.',
        'My son asked if I would help him with his maths. I pretended to be asleep.',
      ],
      [
        'Po obiedzie *synowie* zmywają, a córka pilnuje, żeby nie uciekli.',
        'После обеда сыновья моют посуду, а дочь следит, чтобы они не сбежали.',
        'After lunch our sons wash up, and our daughter makes sure they don’t run away.',
      ],
    ],
    [
      ['jedyny *syn*', 'единственный сын', 'an only son'],
      ['ojciec i *syn*', 'отец и сын', 'father and son'],
    ]
  ),
  brać: page(
    [
      'Chwytać coś ręką, kupować albo zabierać ze sobą. Jeden raz: wziąć.',
      'Хватать рукой, покупать или уносить с собой. Один раз – wziąć.',
      'To pick something up, buy it or carry it with you. For a single time it’s wziąć.',
    ],
    [
      ['*biorę* prysznic', 'я принимаю душ', 'I’m taking a shower'],
      ['*bierzemy* ten stół', 'мы берём этот стол', 'we’ll take this table'],
      [
        'zawsze *bierze* urlop w maju',
        'он всегда берёт отпуск в мае',
        'he always takes his holiday in May',
      ],
      ['*brała* lekcje tańca', 'она брала уроки танцев', 'she took dancing lessons'],
      ['nie *bierz* tego do siebie', 'не принимай это на свой счёт', 'don’t take it personally'],
    ],
    [
      [
        '*Bierz* płaszcz i chodź, bo spóźnimy się do kina.',
        'Бери пальто и пошли, а то опоздаем в кино.',
        'Get your coat and come on, or we’ll be late for the cinema.',
      ],
      [
        'Czy *bierze* pani jakieś leki na stałe?',
        'Вы принимаете какие-нибудь лекарства постоянно?',
        'Are you on any regular medication?',
      ],
      [
        'Na urlop zawsze *biorę* pięć książek i czytam ulotkę z hotelu.',
        'В отпуск я всегда беру пять книг, а читаю буклет из гостиницы.',
        'I always take five books on holiday and read the hotel leaflet.',
      ],
    ],
    [
      ['*brać* w czymś udział', 'участвовать в чём-то', 'to take part in something'],
      ['*brać* coś pod uwagę', 'принимать что-то во внимание', 'to take something into account'],
      ['*brać* ślub', 'жениться, выходить замуж', 'to get married'],
    ],
    [
      'Таблетки поляки «берут», а не «пьют»: biorę tabletki. И душ тоже: biorę prysznic.',
      'Tablets go with brać: biorę tabletki. For one single time use wziąć: wezmę tabletkę.',
    ]
  ),
  kiedyś: page(
    [
      'W nieznanym czasie: dawno temu albo w przyszłości.',
      'В неизвестное время: давно или когда-нибудь потом.',
      'At some unknown time, in the past or in the future.',
    ],
    [
      ['*kiedyś* tu mieszkałam', 'когда-то я здесь жила', 'I used to live here'],
      ['*kiedyś* ci opowiem', 'когда-нибудь расскажу', 'I’ll tell you one day'],
      ['tak jak *kiedyś*', 'как раньше', 'just like it used to be'],
      ['może *kiedyś*', 'может, когда-нибудь', 'maybe one day'],
      [
        'byliście *kiedyś* w Łodzi?',
        'вы когда-нибудь были в Лодзи?',
        'have you ever been to Łódź?',
      ],
    ],
    [
      [
        '*Kiedyś* w tym budynku było kino.',
        'Раньше в этом здании был кинотеатр.',
        'There used to be a cinema in this building.',
      ],
      [
        '*Kiedyś* nauczę się gotować, a na razie wiem, gdzie stoi mikrofalówka.',
        'Когда-нибудь я научусь готовить, а пока знаю, где стоит микроволновка.',
        'One day I’ll learn to cook; for now I know where the microwave is.',
      ],
      [
        'Pan Rudek był *kiedyś* młody. Sam w to nie bardzo wierzy.',
        'Рудек когда-то был молодым. Он и сам в это не очень верит.',
        'Rudek was young once. He hardly believes it himself.',
      ],
    ],
    [
      ['to już nie to co *kiedyś*', 'уже не то, что раньше', 'it’s not what it used to be'],
      ['*kiedyś* na pewno', 'когда-нибудь обязательно', 'one day for sure'],
    ],
    [
      'Для «когда-то» и «когда-нибудь» слово одно. Смысл видно по времени глагола.',
      'It covers both “once” and “one day”: the tense of the verb tells you which.',
    ]
  ),
  mężczyzna: page(
    [
      'Dorosły człowiek, nie kobieta.',
      'Взрослый человек, но не женщина. Окончание как у женских слов, а род мужской.',
      'A grown-up male person. The word looks feminine but it’s masculine.',
    ],
    [
      ['młody *mężczyzna*', 'молодой мужчина', 'a young man'],
      ['dwóch *mężczyzn*', 'двое мужчин', 'two men'],
      ['koszula dla *mężczyzny*', 'рубашка для мужчины', 'a shirt for a man'],
      ['rozmawiać z *mężczyzną*', 'разговаривать с мужчиной', 'to talk to a man'],
      ['*mężczyźni* po czterdziestce', 'мужчины за сорок', 'men over forty'],
    ],
    [
      [
        'Ten *mężczyzna* w okularach to mój szef.',
        'Этот мужчина в очках – мой начальник.',
        'That man in glasses is my boss.',
      ],
      [
        'Czeka pięciu *mężczyzn*, a Dzejson opowiada każdemu o przysiadach.',
        'Ждут пятеро мужчин, и каждому Джейсон рассказывает о приседаниях.',
        'Five men are waiting for a haircut, and Dzejson tells every one of them about squats.',
      ],
      [
        'Dwaj *mężczyźni* wnieśli pralkę po schodach bez słowa skargi.',
        'Двое мужчин занесли стиральную машину по лестнице без единой жалобы.',
        'Two men carried the washing machine up the stairs without a word of complaint.',
      ],
    ],
    [
      ['*mężczyzna* w średnim wieku', 'мужчина средних лет', 'a middle-aged man'],
      ['kobieta i *mężczyzna*', 'женщина и мужчина', 'a woman and a man'],
    ],
    [
      'К незнакомому не обращаются словом mężczyzna: вместо «мужчина, вы последний?» говорят proszę pana.',
      'It takes feminine endings but masculine partners: ten wysoki mężczyzna, widzę wysokiego mężczyznę.',
    ]
  ),
  wasz: page(
    [
      'Należy do kilku osób, z którymi jesteś na „ty”.',
      'Принадлежит вам, то есть нескольким людям, с которыми ты на «ты».',
      'Belonging to you, when you talk to several people you know well.',
    ],
    [
      ['*wasz* dom', 'ваш дом', 'your house'],
      ['*wasza* córka', 'ваша дочь', 'your daughter'],
      ['*wasze* bilety', 'ваши билеты', 'your tickets'],
      ['w *waszym* mieście', 'в вашем городе', 'in your town'],
      ['*wasi* rodzice', 'ваши родители', 'your parents'],
    ],
    [
      [
        'Bardzo nam się podoba *wasze* mieszkanie.',
        'Нам очень нравится ваша квартира.',
        'We like your flat very much.',
      ],
      [
        'Dostaliśmy *waszą* kartkę z wakacji. Napisaliście tylko „pada”.',
        'Мы получили вашу открытку из отпуска. Там всего одно слово: «дождь».',
        'We got your holiday postcard. All it said was “rain”.',
      ],
      [
        'Przepraszam, czy to *wasze* miejsca? Mamy te same numery na biletach.',
        'Простите, это ваши места? У нас в билетах те же номера.',
        'Excuse me, are these your seats? We’ve got the same numbers on our tickets.',
      ],
    ],
    [
      ['*waszym* zdaniem', 'по-вашему, по вашему мнению', 'in your opinion'],
      ['to *wasza* sprawa', 'это ваше дело', 'that’s your business'],
    ],
    [
      'Одному человеку вежливо говорят pana или pani: czy to pani torba? Wasz – только о нескольких.',
      'To one person you address politely, say pana or pani: czy to pani torba?',
    ]
  ),
  uwaga: page(
    [
      'Kiedy myślisz tylko o jednej rzeczy i nic ci nie umyka. Także: krótka opinia.',
      'Когда думаешь об одном деле и ничего не пропускаешь. А ещё – замечание.',
      'Thinking of one thing and missing nothing. Also a short remark.',
    ],
    [
      ['*uwaga*, pies!', 'осторожно, собака!', 'beware of the dog!'],
      ['słuchać z *uwagą*', 'слушать внимательно', 'to listen carefully'],
      ['dziękuję za *uwagę*', 'спасибо за внимание', 'thank you for your attention'],
      ['mam dwie *uwagi*', 'у меня два замечания', 'I have two comments'],
      ['raport bez *uwag*', 'отчёт без замечаний', 'a report with no comments'],
    ],
    [
      [
        '*Uwaga*, pociąg z Wrocławia wjedzie na tor trzeci przy peronie drugim.',
        'Внимание, поезд из Вроцлава прибывает на третий путь ко второй платформе.',
        'Attention please, the train from Wrocław is arriving on track three at platform two.',
      ],
      [
        'Szefowa miała do raportu tylko jedną *uwagę*: że jest z zeszłego roku.',
        'У начальницы было к отчёту только одно замечание: он прошлогодний.',
        'The boss had just one comment on the report: it was last year’s.',
      ],
      [
        'Proszę zwrócić *uwagę* na datę ważności.',
        'Обратите внимание на срок годности.',
        'Please note the expiry date.',
      ],
    ],
    [
      ['zwracać na coś *uwagę*', 'обращать на что-то внимание', 'to pay attention to something'],
      ['skupić *uwagę*', 'сосредоточить внимание', 'to focus one’s attention'],
    ],
    [
      'Uwaga – это не «уважение»: уважение по-польски szacunek.',
      'Shouted, uwaga! means “look out!”. And zwrócić komuś uwagę is to tick somebody off politely.',
    ]
  ),
  czemu: page(
    [
      'To samo co „dlaczego”, tylko swobodniej, w rozmowie.',
      'То же, что dlaczego, но проще, по-разговорному.',
      'The same as dlaczego, only more relaxed, in conversation.',
    ],
    [
      ['*czemu* nie?', 'почему бы и нет?', 'why not?'],
      ['*czemu* pytasz?', 'почему ты спрашиваешь?', 'why do you ask?'],
      ['*czemu* tak drogo?', 'почему так дорого?', 'why so expensive?'],
      ['nie wiem *czemu*', 'не знаю почему', 'I don’t know why'],
    ],
    [
      [
        '*Czemu* nie odbierasz telefonu?',
        'Почему ты не берёшь трубку?',
        'Why don’t you answer the phone?',
      ],
      [
        '*Czemu* kolejka obok zawsze idzie szybciej? Dwa razy ją zmieniłam i już wiem: to ja.',
        'Почему соседняя очередь всегда движется быстрее? Я дважды перешла и теперь знаю: дело во мне.',
        'Why does the other queue always move faster? I’ve switched twice and now I know: it’s me.',
      ],
      [
        'Nie rozumiem, *czemu* się złościsz.',
        'Не понимаю, почему ты злишься.',
        'I don’t understand why you’re angry.',
      ],
    ],
    [
      ['*czemu* akurat dziś?', 'почему именно сегодня?', 'why today of all days?'],
      ['*czemu* by nie', 'почему бы и нет', 'why not indeed'],
    ],
    [
      'Czemu – ещё и дательный от co: czemu się dziwisz? – «чему удивляешься?»',
      'It’s also the dative of co: czemu się dziwisz? means “what are you surprised at?”',
    ]
  ),
  ziemia: page(
    [
      'To, po czym chodzimy i w czym rosną rośliny. Także nasza planeta: Ziemia.',
      'То, по чему ходят и в чём растут растения. А с большой буквы – планета.',
      'What we walk on and what plants grow in. With a capital letter, our planet.',
    ],
    [
      ['siedzieć na *ziemi*', 'сидеть на земле', 'to sit on the ground'],
      ['kupić *ziemię* pod miastem', 'купить землю под городом', 'to buy land outside the city'],
      ['sucha *ziemia*', 'сухая земля', 'dry soil'],
      ['pod *ziemią*', 'под землёй', 'underground'],
      ['podróż wokół *Ziemi*', 'путешествие вокруг Земли', 'a trip around the Earth'],
    ],
    [
      [
        'Nie siadaj na *ziemi*, jest jeszcze mokra po deszczu.',
        'Не садись на землю, она ещё мокрая после дождя.',
        'Don’t sit on the ground, it’s still wet from the rain.',
      ],
      [
        'Pod *ziemią* są trzy poziomy parkingu i jedna osoba, która szuka wyjścia: ja.',
        'Под землёй три уровня парковки и один человек, который ищет выход: я.',
        'There are three levels of parking underground and one person looking for the exit: me.',
      ],
      [
        '*Ziemia* potrzebuje roku, żeby okrążyć Słońce.',
        'Земле нужен год, чтобы обойти вокруг Солнца.',
        'It takes the Earth a year to go round the Sun.',
      ],
    ],
    [
      ['trzęsienie *ziemi*', 'землетрясение', 'an earthquake'],
      ['wrócić na *ziemię*', 'спуститься с небес на землю', 'to come back down to earth'],
    ],
    [
      'В разговоре na ziemi – это и «на полу»: skarpetka leży na ziemi.',
      'In everyday talk na ziemi can also mean “on the floor”.',
    ]
  ),
  brat: page(
    [
      'Chłopak albo mężczyzna, który ma tych samych rodziców co ty.',
      'Сын твоих родителей, но не ты.',
      'A son of the same parents as you.',
    ],
    [
      ['mam dwóch *braci*', 'у меня два брата', 'I have two brothers'],
      ['mieszkam z *bratem*', 'я живу с братом', 'I live with my brother'],
      ['pokój *brata*', 'комната брата', 'my brother’s room'],
      ['pomóc *bratu*', 'помочь брату', 'to help one’s brother'],
      ['*bracia* się kłócą', 'братья ссорятся', 'the brothers are arguing'],
    ],
    [
      [
        'Mój *brat* mieszka w Poznaniu i pracuje jako elektryk.',
        'Мой брат живёт в Познани и работает электриком.',
        'My brother lives in Poznań and works as an electrician.',
      ],
      [
        'Zapytaj *brata*, czy ma wiertarkę.',
        'Спроси брата, есть ли у него дрель.',
        'Ask your brother if he has a drill.',
      ],
      [
        'Narysowaliśmy z *bratem* kredą granicę w pokoju. Drzwi były po jego stronie.',
        'Мы с братом провели мелом границу через комнату. Дверь оказалась на его половине.',
        'My brother and I drew a chalk line across our room. The door was on his side.',
      ],
    ],
    [
      ['starszy *brat*', 'старший брат', 'an older brother'],
      ['*brat* bliźniak', 'брат-близнец', 'a twin brother'],
    ],
    [
      'Братья – bracia, а два брата – dwaj bracia или dwóch braci.',
      'The plural is irregular: bracia, dwóch braci.',
    ]
  ),
  ponieważ: page(
    [
      'Po tym słowie stoi powód. W rozmowie krócej: „bo”.',
      'После него идёт причина. В разговоре короче: bo.',
      'A reason comes after it. In conversation people say bo.',
    ],
    [
      [
        'zostaję, *ponieważ* pada',
        'я остаюсь, потому что идёт дождь',
        'I’m staying in because it’s raining',
      ],
      [
        'nie idę, *ponieważ* pracuję',
        'я не пойду, потому что работаю',
        'I’m not going because I’m working',
      ],
      ['*ponieważ* nie mam czasu', 'поскольку у меня нет времени', 'as I have no time'],
      [
        'robię to, *ponieważ* lubię',
        'я делаю это, потому что мне нравится',
        'I do it because I like it',
      ],
    ],
    [
      [
        '*Ponieważ* winda nie działa, proszę korzystać ze schodów.',
        'Поскольку лифт не работает, пользуйтесь, пожалуйста, лестницей.',
        'As the lift is out of order, please use the stairs.',
      ],
      [
        'Zrezygnowałam z kursu, *ponieważ* zmieniłam pracę.',
        'Я бросила курсы, потому что сменила работу.',
        'I gave up the course because I changed jobs.',
      ],
      [
        'Rower treningowy stoi w sypialni, *ponieważ* świetnie trzyma koszule.',
        'Велотренажёр стоит в спальне, потому что на нём прекрасно висят рубашки.',
        'The exercise bike is in the bedroom because it’s so good at holding shirts.',
      ],
    ],
    [
      ['*ponieważ* inaczej', 'потому что иначе', 'because otherwise'],
      ['a *ponieważ*', 'а поскольку', 'and since'],
    ],
    [
      'С ponieważ можно начать фразу: Ponieważ pada, zostaję w domu. С bo начинают только ответ: – Czemu? – Bo pada.',
      'A sentence can start with ponieważ: Ponieważ pada, zostaję w domu. Only an answer can start with bo: Bo pada.',
    ]
  ),
  piękny: page(
    [
      'Bardzo, bardzo ładny.',
      'Очень красивый, сильнее, чем ładny.',
      'Very good-looking, stronger than ładny.',
    ],
    [
      ['*piękny* ogród', 'прекрасный сад', 'a beautiful garden'],
      ['*piękna* pogoda', 'прекрасная погода', 'lovely weather'],
      ['w *pięknym* miejscu', 'в красивом месте', 'in a beautiful place'],
      ['*piękni* ludzie', 'красивые люди', 'beautiful people'],
      [
        '*piękniejszy* niż na zdjęciu',
        'красивее, чем на фотографии',
        'more beautiful than in the photo',
      ],
    ],
    [
      [
        'Dziękuję za *piękne* kwiaty!',
        'Спасибо за прекрасные цветы!',
        'Thank you for the beautiful flowers!',
      ],
      [
        'Mamy *piękną* jesień, szkoda siedzieć w domu.',
        'Осень у нас прекрасная, жалко сидеть дома.',
        'We’re having a beautiful autumn; it’s a shame to stay in.',
      ],
      [
        'Bociana ma *piękny* głos, szczególnie z drugiego końca ulicy.',
        'У Бочаны прекрасный голос, особенно с другого конца улицы.',
        'Bociana has a beautiful voice, especially from the other end of the street.',
      ],
    ],
    [
      ['literatura *piękna*', 'художественная литература', 'literature, fiction'],
      ['*piękny* gest', 'красивый жест', 'a fine gesture'],
    ],
    [
      'О мужчине обычно говорят przystojny: przystojny aktor.',
      'About a man people usually say przystojny: przystojny aktor.',
    ]
  ),
  poza: page(
    [
      'Nie w środku, tylko dalej. Albo: wszystko inne, tylko nie to.',
      'Не внутри, а за пределами. Или: всё, кроме этого.',
      'Not inside but beyond. Or: everything but this.',
    ],
    [
      ['*poza* domem', 'вне дома', 'away from home'],
      ['mieszkać *poza* miastem', 'жить за городом', 'to live outside the city'],
      ['wejść *poza* kolejnością', 'пройти вне очереди', 'to go in out of turn'],
      ['nikt *poza* mną', 'никто, кроме меня', 'nobody but me'],
      ['wyjść *poza* plan', 'выйти за рамки плана', 'to go beyond the plan'],
    ],
    [
      [
        'Dziś jem *poza* domem, nie gotuj dla mnie.',
        'Сегодня я ем не дома, на меня не готовь.',
        'I’m eating out today, don’t cook for me.',
      ],
      [
        '*Poza* jednym mailem nic dziś nie napisałam.',
        'Кроме одного письма, я сегодня ничего не написала.',
        'Apart from one email I haven’t written anything today.',
      ],
      [
        '*Poza* panem Rudkiem wszyscy ucieszyli się z karaoke na podwórku.',
        'Все, кроме Рудека, обрадовались караоке во дворе.',
        'Everybody except Rudek was happy about the karaoke in the yard.',
      ],
    ],
    [
      ['*poza* tym', 'кроме того', 'besides'],
      ['*poza* zasięgiem', 'вне зоны доступа', 'out of range'],
    ],
    [
      'Где? – творительный: poza domem. Куда? – винительный: wyjść poza dom.',
      'Where? takes the instrumental: poza domem. Where to? takes the accusative: wyjść poza dom.',
    ]
  ),
  policja: page(
    [
      'Pilnuje porządku i szuka przestępców. Numer alarmowy to 112.',
      'Следит за порядком и ищет преступников. Телефон экстренных служб – 112.',
      'They keep order and look for criminals. The emergency number is 112.',
    ],
    [
      ['wezwać *policję*', 'вызвать полицию', 'to call the police'],
      ['pracować w *policji*', 'работать в полиции', 'to work for the police'],
      ['rozmawiać z *policją*', 'говорить с полицией', 'to talk to the police'],
      ['*policja* już jedzie', 'полиция уже едет', 'the police are on their way'],
    ],
    [
      [
        'Proszę zadzwonić na *policję*, na skrzyżowaniu był wypadek.',
        'Позвоните в полицию, на перекрёстке авария.',
        'Please call the police, there’s been an accident at the crossroads.',
      ],
      [
        '*Policja* szuka świadków wczorajszego włamania do sklepu.',
        'Полиция ищет свидетелей вчерашнего взлома магазина.',
        'The police are looking for witnesses to yesterday’s shop break-in.',
      ],
      [
        'Patrol *policji* odprowadził zagubionego turystę do hotelu.',
        'Патруль полиции проводил заблудившегося туриста до гостиницы.',
        'A police patrol walked a lost tourist back to the hotel.',
      ],
    ],
    [
      ['komisariat *policji*', 'отделение полиции', 'a police station'],
      ['zgłosić na *policję*', 'заявить в полицию', 'to report to the police'],
    ],
    [
      'В полицию – na policję: zadzwonić na policję. Но работать – w policji.',
      'You call or go na policję, but you work w policji.',
    ]
  ),
  minuta: page(
    [
      'Sześćdziesiąt sekund. W godzinie jest ich sześćdziesiąt.',
      'Шестьдесят секунд; в часе их шестьдесят.',
      'Sixty seconds; there are sixty of them in an hour.',
    ],
    [
      ['za *minutę*', 'через минуту', 'in a minute'],
      ['pięć *minut*', 'пять минут', 'five minutes'],
      ['dwie *minuty*', 'две минуты', 'two minutes'],
      ['ostatnia *minuta* meczu', 'последняя минута матча', 'the last minute of the match'],
      ['przed *minutą*', 'минуту назад', 'a minute ago'],
    ],
    [
      [
        'Stąd na dworzec jest dziesięć *minut* piechotą.',
        'Отсюда до вокзала десять минут пешком.',
        'The station is ten minutes’ walk from here.',
      ],
      [
        'Proszę zaczekać *minutę*, zaraz sprawdzę.',
        'Подождите минуту, сейчас проверю.',
        'Please wait a minute, I’ll just check.',
      ],
      [
        'Bociana trzyma jedną nutę przez całą *minutę*. Psy z okolicy odpowiadają.',
        'Бочана целую минуту тянет одну ноту. Собаки со всей округи отвечают.',
        'Bociana holds one note for a full minute. All the dogs in the area answer.',
      ],
    ],
    [
      ['co do *minuty*', 'минута в минуту', 'to the minute'],
      ['w ostatniej *minucie*', 'в последнюю минуту', 'at the last minute'],
    ],
    [
      'Без пяти восемь – za pięć ósma, слово minut не нужно.',
      'Five to eight is za pięć ósma, without the word minut.',
    ]
  ),
  hej: page(
    [
      'Krótkie powitanie, a czasem pożegnanie, między znajomymi.',
      'Короткое «привет», а иногда и «пока» между своими.',
      'A short hello, and sometimes goodbye, between friends.',
    ],
    [
      ['*hej*, jak leci?', 'привет, как дела?', 'hi, how’s it going?'],
      ['*hej*, poczekaj!', 'эй, подожди!', 'hey, wait!'],
      ['*hej* wszystkim', 'всем привет', 'hi everybody'],
      ['no to *hej*!', 'ну пока!', 'bye then!'],
    ],
    [
      [
        '*Hej*, idziesz dziś na trening?',
        'Привет, идёшь сегодня на тренировку?',
        'Hi, are you going to training today?',
      ],
      [
        '*Hej*, ktoś zostawił na ławce plecak!',
        'Эй, кто-то забыл на скамейке рюкзак!',
        'Hey, somebody’s left a rucksack on the bench!',
      ],
      [
        'Profesor napisał do rektora „*hej*”, bo pomylił okienka.',
        'Профессор написал ректору «привет»: перепутал окна чата.',
        'The professor wrote “hey” to the head of the university: he’d mixed up his chat windows.',
      ],
    ],
    [
      ['*hej*, słuchaj', 'слушай', 'hey, listen'],
      ['*hej*, co tam?', 'привет, как оно?', 'hey, what’s up?'],
    ],
    [
      'Hej – для тех, с кем на «ты». В магазине и в учреждении – dzień dobry.',
      'Only for people you’re on first-name terms with. In a shop or an office it’s dzień dobry.',
    ]
  ),
  skończyć: page(
    [
      'Zrobić coś w całości albo przestać to robić.',
      'Доделать до самого конца или перестать.',
      'To do something to the very end, or to stop.',
    ],
    [
      ['*skończyć* pracę', 'закончить работу', 'to finish work'],
      ['*kończę* o piątej', 'я заканчиваю в пять', 'I finish at five'],
      ['*skończ* już!', 'перестань, хватит!', 'stop it now!'],
      ['*skończyła* studia', 'она окончила университет', 'she graduated'],
      ['kiedy *skończycie*?', 'когда вы закончите?', 'when will you finish?'],
    ],
    [
      [
        'Muszę *kończyć*, zadzwonię jutro.',
        'Мне пора, позвоню завтра.',
        'I have to go, I’ll call you tomorrow.',
      ],
      [
        'Zaraz *skończę* jeść i możemy iść.',
        'Сейчас доем, и можем идти.',
        'I’ll finish eating in a moment and we can go.',
      ],
      [
        'Teodor *skończył* układać książki według kolorów i zaczął według wzrostu.',
        'Теодор закончил расставлять книги по цвету и принялся расставлять по росту.',
        'Teodor finished arranging the books by colour and started arranging them by height.',
      ],
    ],
    [
      ['*skończyć* na czas', 'закончить вовремя', 'to finish on time'],
      ['*skończyć* z paleniem', 'завязать с курением', 'to give up smoking'],
    ],
    [
      'Так говорят и о возрасте: skończyłam trzydzieści lat – «мне исполнилось тридцать».',
      'It’s used for age too: skończyłem trzydzieści lat means “I’ve turned thirty”.',
    ]
  ),
  jasny: page(
    [
      'Ma dużo światła albo mało koloru. Także: łatwy do zrozumienia.',
      'Где много света или мало цвета. А ещё – понятный.',
      'Full of light, or pale in colour. Also easy to understand.',
    ],
    [
      ['*jasny* pokój', 'светлая комната', 'a bright room'],
      ['*jasne* włosy', 'светлые волосы', 'fair hair'],
      ['*jasna* odpowiedź', 'ясный ответ', 'a clear answer'],
      ['w *jasnych* kolorach', 'в светлых тонах', 'in light colours'],
      ['*jaśniejszy* odcień', 'более светлый оттенок', 'a lighter shade'],
    ],
    [
      [
        'Szukam *jasnego* mieszkania z oknami na południe.',
        'Ищу светлую квартиру с окнами на юг.',
        'I’m looking for a bright flat with south-facing windows.',
      ],
      [
        'Do tej koszuli pasują *jasne* spodnie.',
        'К этой рубашке подойдут светлые брюки.',
        'Light trousers would go with this shirt.',
      ],
      [
        'Instrukcja była krótka i *jasna*: „Nie dotykać”. Dotknęliśmy.',
        'Инструкция была короткая и ясная: «Не трогать». Мы потрогали.',
        'The instructions were short and clear: “Do not touch”. We touched it.',
      ],
    ],
    [
      ['to *jasne*', 'это понятно', 'that’s clear'],
      ['*jasna* sprawa', 'ясное дело', 'of course, naturally'],
    ],
    [
      'В разговоре jasne! – это «конечно!»: – Pomożesz? – Jasne!',
      'On its own jasne! means “sure!”: – Pomożesz? – Jasne!',
    ]
  ),
  góra: page(
    [
      'Bardzo wysokie miejsce, na które się wchodzi. Także: górna część czegoś.',
      'Очень высокое место, куда поднимаются. А ещё – верхняя часть чего-то.',
      'A very high place to climb. Also the upper part of something.',
    ],
    [
      ['wejść na *górę*', 'подняться на гору; пойти наверх', 'to climb a mountain; to go upstairs'],
      ['mieszkać w *górach*', 'жить в горах', 'to live in the mountains'],
      ['szczyty *gór*', 'вершины гор', 'mountain tops'],
      ['*góra* prania', 'гора белья', 'a mountain of washing'],
      ['jechać w *góry*', 'ехать в горы', 'to go to the mountains'],
    ],
    [
      [
        'Zimą jeździmy w *góry* na narty.',
        'Зимой мы ездим в горы кататься на лыжах.',
        'In winter we go skiing in the mountains.',
      ],
      [
        'W *górach* pogoda szybko się zmienia, weź kurtkę.',
        'В горах погода быстро меняется, возьми куртку.',
        'The weather changes quickly in the mountains, take a jacket.',
      ],
      [
        'Na biurku profesora rośnie *góra* papierów. Na szczycie leży wniosek o większe biurko.',
        'На столе профессора растёт гора бумаг. На вершине лежит заявка на стол побольше.',
        'A mountain of papers is growing on the professor’s desk. On top lies a request for a bigger desk.',
      ],
    ],
    [
      ['do *góry* nogami', 'вверх ногами', 'upside down'],
      ['pod *górę*', 'в гору', 'uphill'],
    ],
    [
      'Наверху – na górze, а наверх – na górę: idę na górę.',
      'Upstairs: na górze when you are there, na górę when you go there.',
    ]
  ),
  serce: page(
    [
      'Bije w piersi dzień i noc. Mówią, że mieszka w nim miłość.',
      'Бьётся в груди днём и ночью. Говорят, там живёт любовь.',
      'It beats in your chest day and night. They say love lives there.',
    ],
    [
      ['mieć dobre *serce*', 'иметь доброе сердце', 'to have a kind heart'],
      ['czekolada w kształcie *serca*', 'шоколад в форме сердца', 'a heart-shaped chocolate'],
      ['z ręką na *sercu*', 'положа руку на сердце', 'hand on heart'],
      ['z ciężkim *sercem*', 'с тяжёлым сердцем', 'with a heavy heart'],
    ],
    [
      [
        'Spacery są dobre dla *serca*.',
        'Прогулки полезны для сердца.',
        'Walking is good for the heart.',
      ],
      [
        'Dziękuję z całego *serca* za pomoc.',
        'От всего сердца благодарю за помощь.',
        'Thank you for your help from the bottom of my heart.',
      ],
      [
        'Dzejson ma wielkie *serce*: strzyże za darmo wszystkich dziadków z osiedla.',
        'У Джейсона большое сердце: он бесплатно стрижёт всех дедушек в районе.',
        'Dzejson has a big heart: he cuts the hair of every grandad on the estate for free.',
      ],
    ],
    [
      ['złamane *serce*', 'разбитое сердце', 'a broken heart'],
      ['brać coś do *serca*', 'принимать что-то близко к сердцу', 'to take something to heart'],
    ]
  ),
  grupa: page(
    [
      'Kilka osób albo rzeczy razem.',
      'Несколько людей или вещей вместе.',
      'Several people or things together.',
    ],
    [
      ['*grupa* studentów', 'группа студентов', 'a group of students'],
      ['uczyć się w *grupie*', 'учиться в группе', 'to learn in a group'],
      ['podzielić na *grupy*', 'разделить на группы', 'to divide into groups'],
      ['z całą *grupą*', 'со всей группой', 'with the whole group'],
      ['zebrać *grupę*', 'собрать группу', 'to get a group together'],
    ],
    [
      [
        'Nasza *grupa* ma polski we wtorki i w czwartki.',
        'У нашей группы польский по вторникам и четвергам.',
        'Our group has Polish on Tuesdays and Thursdays.',
      ],
      [
        'Dla *grup* powyżej dziesięciu osób bilety są tańsze.',
        'Для групп больше десяти человек билеты дешевле.',
        'Tickets are cheaper for groups of more than ten.',
      ],
      [
        'Na *grupie* osiedlowej ktoś szuka papugi, a ktoś inny już słyszał, jak przeklina.',
        'В чате нашего района кто-то ищет попугая, а кто-то уже слышал, как он ругается.',
        'In the neighbourhood group somebody is looking for a parrot, and somebody else has already heard it swearing.',
      ],
    ],
    [
      ['*grupa* krwi', 'группа крови', 'a blood type'],
      ['praca w *grupach*', 'работа в группах', 'group work'],
    ],
    [
      'Музыкальная группа – чаще zespół: zespół rockowy.',
      'A band is more often zespół: zespół rockowy.',
    ]
  ),
  myśl: page(
    [
      'To, co masz w głowie i czego nikt nie słyszy.',
      'То, что у тебя в голове и чего никто не слышит.',
      'What is in your head and nobody can hear.',
    ],
    [
      ['pierwsza *myśl*', 'первая мысль', 'the first thought'],
      ['czytać w *myślach*', 'читать мысли', 'to read minds'],
      ['pogodzić się z *myślą*', 'смириться с мыслью', 'to get used to the idea'],
      ['zebrać *myśli*', 'собраться с мыслями', 'to collect one’s thoughts'],
    ],
    [
      [
        'Ktoś zadzwonił i zgubiłam *myśl*.',
        'Кто-то позвонил, и я потеряла мысль.',
        'Somebody rang and I lost my train of thought.',
      ],
      [
        'Sama *myśl* o wakacjach poprawia mi humor.',
        'Одна мысль об отпуске поднимает мне настроение.',
        'The very thought of the holidays cheers me up.',
      ],
      [
        'Pan Rudek nic nie mówi, ale jego *myśli* słychać na klatce.',
        'Рудек ничего не говорит, но его мысли слышно на лестнице.',
        'Rudek says nothing, but you can hear his thoughts on the stairs.',
      ],
    ],
    [
      ['mieć na *myśli*', 'иметь в виду', 'to mean, to have in mind'],
      ['przyszło mi na *myśl*', 'мне пришло в голову', 'it occurred to me'],
    ],
    ['«Что ты имеешь в виду?» – co masz na myśli?', '“What do you mean?” is co masz na myśli?']
  ),
  temat: page(
    [
      'To, o czym jest rozmowa, książka albo lekcja.',
      'То, о чём разговор, книга или урок.',
      'What a conversation, a book or a lesson is about.',
    ],
    [
      ['zmienić *temat*', 'сменить тему', 'to change the subject'],
      ['nie na *temat*', 'не по теме', 'off topic'],
      ['wrócić do *tematu*', 'вернуться к теме', 'to get back to the subject'],
      ['rozmawiać na różne *tematy*', 'говорить на разные темы', 'to talk about various things'],
      ['interesować się *tematem*', 'интересоваться темой', 'to be interested in the subject'],
    ],
    [
      [
        'W *temacie* maila proszę wpisać numer zamówienia.',
        'В теме письма укажите номер заказа.',
        'Please put the order number in the subject line.',
      ],
      [
        'Co sądzisz na ten *temat*?',
        'Что ты думаешь на эту тему?',
        'What do you think about this?',
      ],
      [
        'Głównym *tematem* zebrania był budżet, ale najdłużej mówiliśmy o ekspresie do kawy.',
        'Главной темой собрания был бюджет, но дольше всего мы говорили о кофемашине.',
        'The main topic of the meeting was the budget, but we spent longest on the coffee machine.',
      ],
    ],
    [
      ['na *temat* pogody', 'на тему погоды, о погоде', 'about the weather'],
      ['*temat* rozmowy', 'тема разговора', 'a topic of conversation'],
    ],
    [
      'Тема – мужского рода: ten temat, trudny temat.',
      '“About something” is often na temat with the genitive: na temat pogody.',
    ]
  ),
};
