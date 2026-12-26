import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  strzał: page(
    [
      'Wystrzał z broni albo mocne kopnięcie piłki w stronę bramki.',
      'Выстрел, а ещё удар по мячу в сторону ворот.',
      'A shot from a gun, or a hard kick of the ball towards the goal.',
    ],
    [
      ['celny *strzał*', 'точный выстрел или удар', 'an accurate shot'],
      ['oddać dwa *strzały*', 'сделать два выстрела, дважды ударить', 'to take two shots'],
      ['bez jednego *strzału*', 'без единого выстрела', 'without a single shot'],
      ['po *strzale* w słupek', 'после удара в штангу', 'after a shot that hit the post'],
      [
        'bramkarz nie bał się *strzałów*',
        'вратарь не боялся ударов',
        'the goalkeeper wasn’t afraid of shots',
      ],
    ],
    [
      [
        'Sędzia uznał, że przed *strzałem* był faul.',
        'Судья решил, что перед ударом был фол.',
        'The referee decided there had been a foul before the shot.',
      ],
      [
        'W filmie historycznym słychać *strzały*, a potem zapada długa cisza.',
        'В историческом фильме слышны выстрелы, а потом наступает долгая тишина.',
        'In the historical film you hear shots, and then there’s a long silence.',
      ],
      [
        'Bramkarz obronił trzy *strzały*, po czym wpuścił piłkę, która ledwo się toczyła.',
        'Вратарь отбил три удара, а потом пропустил мяч, который еле катился.',
        'The goalkeeper saved three shots and then let in a ball that was barely rolling.',
      ],
    ],
    [
      ['*strzał* w dziesiątkę', 'попадание в яблочко', 'a bull’s-eye, a spot-on choice'],
      ['*strzał* na bramkę', 'удар по воротам', 'a shot at goal'],
    ]
  ),
  męski: page(
    [
      'Dla mężczyzn, należący do mężczyzn albo typowy dla nich.',
      'Для мужчин или свойственный мужчинам.',
      'For men, belonging to men, or typical of them.',
    ],
    [
      ['*męski* głos', 'мужской голос', 'a man’s voice'],
      ['*męska* kurtka', 'мужская куртка', 'a man’s jacket'],
      ['*męskie* buty', 'мужская обувь', 'men’s shoes'],
      ['trener *męskiej* drużyny', 'тренер мужской команды', 'the coach of the men’s team'],
      ['w rozmiarze *męskim*', 'в мужском размере', 'in a men’s size'],
    ],
    [
      [
        'W słuchawce odezwał się niski *męski* głos i zapytał, czy to pizzeria.',
        'В трубке раздался низкий мужской голос и спросил, пиццерия ли это.',
        'A deep male voice came on the line and asked if this was the pizza place.',
      ],
      [
        'Czy macie tę kurtkę w wersji *męskiej*?',
        'У вас есть эта куртка в мужском варианте?',
        'Do you have this jacket in the men’s version?',
      ],
      [
        'Teodor odbył z lodówką *męską* rozmowę, a ta przestała buczeć na całą godzinę.',
        'Теодор поговорил с холодильником по-мужски, и тот перестал гудеть на целый час.',
        'Teodor had a man-to-man talk with the fridge, and it stopped humming for a whole hour.',
      ],
    ],
    [
      ['*męska* decyzja', 'решительный, мужской поступок', 'a bold, firm decision'],
      ['dział *męski*', 'мужской отдел', 'the menswear department'],
    ]
  ),
  przemoc: page(
    [
      'Kiedy ktoś siłą albo strachem zmusza innych i robi im krzywdę.',
      'Когда силой или страхом заставляют других и причиняют им вред.',
      'Using force or fear to make people do things, and hurting them.',
    ],
    [
      ['*przemoc* w szkole', 'насилие в школе', 'violence at school'],
      ['ofiara *przemocy*', 'жертва насилия', 'a victim of violence'],
      ['użyć *przemocy*', 'применить насилие', 'to use violence'],
      ['walczyć z *przemocą*', 'бороться с насилием', 'to fight violence'],
      ['kampania przeciw *przemocy*', 'кампания против насилия', 'a campaign against violence'],
    ],
    [
      [
        'Jeśli widzisz *przemoc*, zadzwoń pod numer sto dwanaście.',
        'Если ты видишь насилие, звони по номеру сто двенадцать.',
        'If you see violence, call 112.',
      ],
      [
        'Demonstracja przeszła przez miasto bez *przemocy*.',
        'Демонстрация прошла по городу без насилия.',
        'The demonstration went through the city without violence.',
      ],
      [
        'Nauczyciele przeszli szkolenie o *przemocy* w internecie.',
        'Учителя прошли обучение по теме насилия в интернете.',
        'The teachers had training on online abuse.',
      ],
    ],
    [
      ['*przemoc* w rodzinie', 'домашнее насилие', 'domestic violence'],
      ['*przemoc* fizyczna', 'физическое насилие', 'physical violence'],
    ],
    [
      'Gwałt по-польски – прежде всего «изнасилование», а насилие вообще – przemoc.',
      'Gwałt mainly means “rape”; violence in general is przemoc.',
    ]
  ),
  setka: page(
    [
      'Sto sztuk czegoś, a „setki” to po prostu bardzo dużo.',
      'Сто штук чего-то, а «сотни» – это просто очень много.',
      'A hundred of something; “hundreds” just means a great many.',
    ],
    [
      ['dobra *setka* gości', 'добрая сотня гостей', 'a good hundred guests'],
      ['około *setki* osób', 'около сотни человек', 'about a hundred people'],
      ['zrzucamy się po *setce*', 'скидываемся по сотне', 'we’re chipping in a hundred each'],
      ['*setki* razy', 'сотни раз', 'hundreds of times'],
      [
        'wybierać spośród *setek* ofert',
        'выбирать из сотен предложений',
        'to choose from hundreds of offers',
      ],
    ],
    [
      [
        'Mówiłam ci to już *setki* razy.',
        'Я тебе это уже сотни раз говорила.',
        'I’ve told you that hundreds of times.',
      ],
      [
        'Karolina dostała w prezencie *setkę* balonów i teraz nie widzi własnego biurka.',
        'Каролине подарили сотню воздушных шаров, и теперь она не видит собственный стол.',
        'Karolina was given a hundred balloons and now she can’t see her own desk.',
      ],
      [
        'Przed kasą stoi już dobra *setka* ludzi.',
        'Перед кассой уже стоит добрая сотня людей.',
        'There are already a good hundred people at the ticket office.',
      ],
    ],
    [
      ['*setki* tysięcy', 'сотни тысяч', 'hundreds of thousands'],
      ['*setki* kilometrów', 'сотни километров', 'hundreds of kilometres'],
    ]
  ),
  użycie: page(
    [
      'To, że się czegoś używa. Na opakowaniach: jak i kiedy.',
      'Когда что-то пускают в дело. На упаковках – как и когда.',
      'The act of using something; on packaging, how and when.',
    ],
    [
      ['sposób *użycia*', 'способ применения', 'directions for use'],
      ['gotowy do *użycia*', 'готовый к использованию', 'ready for use'],
      ['przed *użyciem*', 'перед применением', 'before use'],
      ['po jednym *użyciu*', 'после одного использования', 'after a single use'],
      [
        'dozwolone jest *użycie* słownika',
        'словарём пользоваться разрешено',
        'you’re allowed to use a dictionary',
      ],
    ],
    [
      [
        'Dzejson otworzył drzwi bez *użycia* klucza: po prostu nie były zamknięte.',
        'Джейсон открыл дверь без ключа: она просто не была заперта.',
        'Dzejson opened the door without using a key: it simply wasn’t locked.',
      ],
      [
        'Urządzenie jest gotowe do *użycia* po godzinie ładowania.',
        'Прибор готов к работе после часа зарядки.',
        'The device is ready for use after an hour of charging.',
      ],
      [
        'Sposób *użycia* znajdziesz z tyłu opakowania.',
        'Способ применения указан на обратной стороне упаковки.',
        'You’ll find the directions for use on the back of the packet.',
      ],
    ],
    [
      ['wyjść z *użycia*', 'выйти из употребления', 'to fall out of use'],
      ['łatwy w *użyciu*', 'простой в использовании', 'easy to use'],
    ]
  ),
  istota: page(
    [
      'Ktoś żywy albo to, co w jakiejś sprawie najważniejsze.',
      'Живое существо, а ещё самое главное в каком-то деле.',
      'A living creature, or the most important point of something.',
    ],
    [
      ['żywa *istota*', 'живое существо', 'a living being'],
      ['*istota* sprawy', 'суть дела', 'the heart of the matter'],
      [
        'szanować każdą żywą *istotę*',
        'уважать всякое живое существо',
        'to respect every living creature',
      ],
      [
        'dotrzeć do *istoty* problemu',
        'добраться до сути проблемы',
        'to get to the root of the problem',
      ],
      ['być rozumną *istotą*', 'быть разумным существом', 'to be a rational being'],
    ],
    [
      [
        'Dzieci narysowały *istotę* z innej planety: ma siedem nóg i plecak.',
        'Дети нарисовали существо с другой планеты: у него семь ног и рюкзак.',
        'The children drew a creature from another planet: it has seven legs and a rucksack.',
      ],
      [
        'Profesor mówił długo, ale nie dotarł do *istoty* problemu.',
        'Профессор говорил долго, но до сути проблемы так и не добрался.',
        'The professor talked for a long time but never got to the root of the problem.',
      ],
      [
        'Pies jest *istotą*, która potrzebuje ruchu, nawet kiedy leje.',
        'Собака – существо, которому нужно двигаться, даже когда льёт как из ведра.',
        'A dog is a creature that needs exercise even when it’s pouring.',
      ],
    ],
    [
      ['*istota* ludzka', 'человеческое существо', 'a human being'],
      ['w *istocie*', 'на самом деле, в сущности', 'in fact, indeed'],
    ],
    [
      '«Истина» – это prawda, а istota – «существо» или «суть».',
      'Istota is a “being” or the “essence”; “truth” is prawda.',
    ]
  ),
  błagać: page(
    [
      'Bardzo mocno prosić, kiedy naprawdę ci na czymś zależy.',
      'Просить изо всех сил, когда что-то очень важно.',
      'To ask very hard because it really matters to you.',
    ],
    [
      ['*błagam* o chwilę ciszy', 'умоляю, минутку тишины', 'I beg you for a moment of quiet'],
      ['*błagała* o pomoc', 'она умоляла о помощи', 'she begged for help'],
      [
        'nie *błagaj*, i tak nie pożyczę',
        'не умоляй, всё равно не одолжу',
        'don’t beg, I won’t lend it anyway',
      ],
      ['*błagali* go, żeby został', 'они умоляли его остаться', 'they begged him to stay'],
    ],
    [
      [
        'Dzieci *błagają* o psa i obiecują, że same będą z nim wychodzić.',
        'Дети умоляют завести собаку и обещают, что сами будут с ней гулять.',
        'The children are begging for a dog and promising to walk it themselves.',
      ],
      [
        '*Błagam*, niech ten autobus przyjedzie na czas.',
        'Умоляю, пусть этот автобус придёт вовремя.',
        'Please, please let this bus come on time.',
      ],
      [
        'Chór *błagał* Bocianę, żeby chociaż raz zaśpiewała cicho.',
        'Хор умолял Бочану хоть раз спеть тихо.',
        'The choir begged Bociana to sing quietly just once.',
      ],
    ],
    [
      ['*błagać* o litość', 'молить о пощаде', 'to beg for mercy'],
      ['*błagać* na kolanach', 'умолять на коленях', 'to beg on one’s knees'],
    ],
    [
      'Умолять о чём-то – błagać o и винительный: o pomoc. Умолять что-то сделать – błagać, żeby.',
      'Begging for something takes o with the accusative; begging somebody to do it takes żeby.',
    ]
  ),
  równie: page(
    [
      'Mówisz tak, kiedy jedno ma jakąś cechę w tym samym stopniu co drugie.',
      'Когда по какому-то признаку одно ничуть не уступает другому.',
      'For saying that one thing is just as much so as another.',
    ],
    [
      ['*równie* ważny', 'не менее важный', 'just as important'],
      [
        '*równie* dobrze możemy zostać',
        'с тем же успехом можно и остаться',
        'we might just as well stay',
      ],
      [
        'brat jest *równie* uparty jak ona',
        'брат такой же упрямый, как она',
        'her brother is as stubborn as she is',
      ],
      [
        'z *równie* wielką przyjemnością',
        'с не меньшим удовольствием',
        'with just as much pleasure',
      ],
    ],
    [
      [
        'Nowe mieszkanie jest *równie* małe jak stare, ale bliżej metra.',
        'Новая квартира такая же маленькая, как старая, зато ближе к метро.',
        'The new flat is just as small as the old one, but closer to the metro.',
      ],
      [
        '*Równie* dobrze możesz zapytać kanapę, odpowie ci tak samo.',
        'С тем же успехом можно спросить диван: ответит так же.',
        'You might as well ask the sofa, you’ll get the same answer.',
      ],
      [
        'Obie propozycje są *równie* ciekawe, muszę je przemyśleć.',
        'Оба предложения одинаково интересны, мне нужно подумать.',
        'Both offers are equally interesting, I need to think them over.',
      ],
    ],
    [
      ['*równie* dobrze', 'с тем же успехом', 'just as well'],
      ['*równie* mocno', 'так же сильно', 'just as strongly'],
    ]
  ),
  ciemny: page(
    [
      'Taki, w którym jest mało światła, albo o kolorze bliskim czarnemu.',
      'Такой, где мало света, или по цвету близкий к чёрному.',
      'With little light, or of a colour close to black.',
    ],
    [
      ['*ciemny* chleb', 'чёрный хлеб', 'brown bread'],
      ['*ciemna* kurtka', 'тёмная куртка', 'a dark jacket'],
      ['stół z *ciemnego* drewna', 'стол из тёмного дерева', 'a dark wood table'],
      ['pan w *ciemnych* okularach', 'мужчина в тёмных очках', 'a man in dark glasses'],
      ['o ton *ciemniejszy*', 'на тон темнее', 'a shade darker'],
    ],
    [
      [
        'Zimą już o czwartej niebo robi się *ciemne*.',
        'Зимой уже в четыре часа небо темнеет.',
        'In winter the sky is already dark at four.',
      ],
      [
        'Proszę prać osobno jasne i *ciemne* rzeczy.',
        'Стирайте светлые и тёмные вещи отдельно.',
        'Please wash light and dark things separately.',
      ],
      [
        'Karolina nosi w radiu *ciemne* okulary, żeby nikt nie widział, że drzemie.',
        'Каролина носит на радио тёмные очки, чтобы никто не видел, как она дремлет.',
        'Karolina wears dark glasses at the radio station so nobody can see her dozing.',
      ],
    ],
    [
      ['*ciemna* strona', 'тёмная сторона', 'the dark side'],
      ['*ciemne* pieczywo', 'тёмный хлеб, хлеб из муки грубого помола', 'brown bread'],
    ]
  ),
  występ: page(
    [
      'Kiedy ktoś śpiewa, gra albo tańczy przed publicznością.',
      'Когда поют, играют или танцуют перед публикой.',
      'Singing, playing or dancing in front of an audience.',
    ],
    [
      ['dać *występ*', 'выступить', 'to give a performance'],
      ['bilety na *występ*', 'билеты на выступление', 'tickets for the show'],
      ['przed *występem*', 'перед выступлением', 'before the performance'],
      ['dwa *występy* dziennie', 'два выступления в день', 'two performances a day'],
      ['po udanym *występie*', 'после удачного выступления', 'after a successful performance'],
    ],
    [
      [
        '*Występ* dzieci zacznie się o siedemnastej w sali gimnastycznej.',
        'Выступление детей начнётся в семнадцать часов в спортзале.',
        'The children’s performance starts at five in the gym.',
      ],
      [
        'Dzejson tak przeżywał swój *występ*, że wyszedł na scenę w kapciach.',
        'Джейсон так переживал из-за своего выступления, что вышел на сцену в тапочках.',
        'Dzejson was so worried about his performance that he went on stage in his slippers.',
      ],
      [
        'W lipcu chór ma trzy *występy* nad morzem.',
        'В июле у хора три выступления на море.',
        'In July the choir has three performances at the seaside.',
      ],
    ],
    [
      ['*występ* na żywo', 'живое выступление', 'a live performance'],
      ['gościnny *występ*', 'гастрольное выступление', 'a guest appearance'],
    ],
    [
      'Выступление с докладом или речью – wystąpienie, а występ – на сцене: песня, танец, номер.',
      'A talk or a speech is wystąpienie; występ is a show on a stage.',
    ]
  ),
  udzielić: page(
    [
      'Oficjalne „dać”: informacji, pomocy, kredytu albo wywiadu.',
      'Официальное «дать»: справку, помощь, кредит или интервью.',
      'A formal “give”: information, help, a loan or an interview.',
    ],
    [
      ['*udzielić* pomocy', 'оказать помощь', 'to give help'],
      ['bank *udzielił* nam kredytu', 'банк выдал нам кредит', 'the bank gave us a loan'],
      ['prawnik *udziela* porad', 'юрист даёт консультации', 'the lawyer gives advice'],
      [
        'czy *udzieli* mi pani informacji?',
        'не дадите ли мне справку?',
        'could you give me some information?',
      ],
      ['*udzielam* korepetycji', 'я занимаюсь репетиторством', 'I give private lessons'],
    ],
    [
      [
        'Przechodzień *udzielił* pierwszej pomocy i poczekał na karetkę.',
        'Прохожий оказал первую помощь и дождался скорой.',
        'A passer-by gave first aid and waited for the ambulance.',
      ],
      [
        'Teodor po godzinach *udziela* korepetycji z matematyki.',
        'Теодор после работы занимается репетиторством по математике.',
        'Teodor gives private maths lessons after hours.',
      ],
      [
        'Konsultantka może *udzielić* informacji tylko właścicielowi konta.',
        'Оператор может дать информацию только владельцу счёта.',
        'The adviser can only give information to the account holder.',
      ],
    ],
    [
      ['*udzielić* rabatu', 'предоставить скидку', 'to give a discount'],
      ['*udzielić* urlopu', 'предоставить отпуск', 'to grant leave'],
    ],
    [
      'То, что «дают» через udzielić, стоит в родительном: pomocy, informacji, kredytu.',
      'What you give with udzielić goes in the genitive: pomocy, informacji, kredytu.',
    ]
  ),
  zakup: page(
    [
      'To, że coś się kupuje, albo rzecz, którą ktoś właśnie kupił.',
      'Когда что-то покупают, а ещё то, что уже купили.',
      'The act of buying something, or the thing bought.',
    ],
    [
      ['robić *zakupy*', 'ходить за покупками', 'to do the shopping'],
      ['lista *zakupów*', 'список покупок', 'a shopping list'],
      ['dowód *zakupu*', 'подтверждение покупки', 'proof of purchase'],
      ['przy *zakupie* dwóch sztuk', 'при покупке двух штук', 'when you buy two'],
      ['wrócić z *zakupami*', 'вернуться с покупками', 'to come back with the shopping'],
    ],
    [
      [
        'W tym sklepie można oddać towar w ciągu dwóch tygodni od *zakupu*.',
        'В этом магазине товар можно вернуть в течение двух недель после покупки.',
        'In this shop you can return goods within two weeks of purchase.',
      ],
      [
        'Szarlotka nazywa nową foremkę inwestycją, a nie zwykłym *zakupem*.',
        'Шарлотка называет новую формочку инвестицией, а не просто покупкой.',
        'Szarlotka calls her new baking tin an investment, not a mere purchase.',
      ],
      [
        'Coraz częściej robię *zakupy* przez internet.',
        'Я всё чаще покупаю через интернет.',
        'I shop online more and more often.',
      ],
    ],
    [
      ['udany *zakup*', 'удачная покупка', 'a good buy'],
      ['iść na *zakupy*', 'пойти за покупками', 'to go shopping'],
    ],
    ['«Пойти за покупками» – iść na zakupy, с предлогом na.', '“To go shopping” is iść na zakupy.']
  ),
  dodatek: page(
    [
      'Coś, co dochodzi do głównej rzeczy: w daniu, w pensji, w stroju.',
      'То, что идёт в придачу: гарнир, надбавка к зарплате, аксессуар.',
      'Something added to the main thing: a side dish, a pay supplement, an accessory.',
    ],
    [
      ['*dodatek* do dania', 'гарнир или добавка к блюду', 'something to go with a dish'],
      ['sok bez *dodatku* cukru', 'сок без добавления сахара', 'juice with no added sugar'],
      ['w *dodatku* pada', 'вдобавок идёт дождь', 'on top of that, it’s raining'],
      ['modne *dodatki*', 'модные аксессуары', 'fashionable accessories'],
      ['sklep z *dodatkami*', 'магазин аксессуаров', 'an accessories shop'],
    ],
    [
      [
        'Ta sukienka jest prosta, więc wszystko zależy od *dodatków*.',
        'Это платье простое, так что всё решают аксессуары.',
        'The dress is plain, so it all depends on the accessories.',
      ],
      [
        'Za pracę w nocy należy się *dodatek* do pensji.',
        'За работу ночью положена надбавка к зарплате.',
        'Night work earns a supplement on top of your pay.',
      ],
      [
        'Autobus uciekł, a w *dodatku* zaczęło lać.',
        'Автобус ушёл, а вдобавок полило.',
        'The bus left without us, and on top of that it started pouring.',
      ],
    ],
    [
      ['w *dodatku*', 'вдобавок, к тому же', 'on top of that'],
      ['*dodatek* mieszkaniowy', 'жилищная субсидия', 'a housing allowance'],
    ],
    [
      '«Приложение» в телефоне – aplikacja, а к письму – załącznik; dodatek – это добавка или надбавка.',
      'A phone app is aplikacja and an email attachment załącznik; dodatek is an extra.',
    ]
  ),
  'umówić się': page(
    [
      'Ustalić z kimś, kiedy i gdzie się spotkacie, albo zapisać się na wizytę.',
      'Договориться, когда и где встретиться, или записаться на приём.',
      'To fix when and where to meet, or to book an appointment.',
    ],
    [
      ['*umówić się* z kimś na kawę', 'договориться выпить кофе', 'to arrange to meet for coffee'],
      [
        '*umówiła się* do fryzjera',
        'она записалась к парикмахеру',
        'she booked a hairdresser’s appointment',
      ],
      ['*umawiamy się* co piątek', 'мы встречаемся по пятницам', 'we meet every Friday'],
      [
        '*umówmy się* przed kinem',
        'давай встретимся перед кинотеатром',
        'let’s meet outside the cinema',
      ],
      ['*umówię się* przez telefon', 'я запишусь по телефону', 'I’ll book by phone'],
    ],
    [
      [
        'Teodor *umawia się* z trzytygodniowym wyprzedzeniem, nawet na herbatę.',
        'Теодор договаривается за три недели вперёд, даже о чае.',
        'Teodor arranges things three weeks ahead, even a cup of tea.',
      ],
      [
        '*Umówmy się* przy wyjściu z metra, tam trudno się zgubić.',
        'Давай встретимся у выхода из метро, там трудно разминуться.',
        'Let’s meet at the metro exit, it’s hard to miss each other there.',
      ],
      [
        'Do lekarza w przychodni można *umówić się* telefonicznie albo w okienku.',
        'К врачу в поликлинике можно записаться по телефону или в окошке.',
        'You can book a doctor at the clinic by phone or at the desk.',
      ],
    ],
    [
      ['*umówić się* na randkę', 'назначить свидание', 'to arrange a date'],
      [
        '*umówić się* na konkretną godzinę',
        'договориться на точное время',
        'to agree on a set time',
      ],
    ],
    [
      'Час встречи – na и винительный: umówić się na piątą.',
      'The meeting time takes na with the accusative: na piątą.',
    ]
  ),
  uprawiać: page(
    [
      'Regularnie trenować jakiś sport albo hodować rośliny w ziemi.',
      'Регулярно заниматься спортом или выращивать что-то в земле.',
      'To do a sport regularly, or to grow plants.',
    ],
    [
      ['*uprawiać* żeglarstwo', 'заниматься парусным спортом', 'to go sailing'],
      ['*uprawiam* jogę', 'я занимаюсь йогой', 'I do yoga'],
      ['rolnik *uprawia* pole', 'фермер возделывает поле', 'the farmer works the field'],
      ['*uprawialiśmy* tu warzywa', 'мы выращивали тут овощи', 'we used to grow vegetables here'],
      ['jaki sport *uprawiasz*?', 'каким спортом ты занимаешься?', 'what sport do you do?'],
    ],
    [
      [
        'Karolina *uprawia* zioła na parapecie i rozmawia z bazylią.',
        'Каролина выращивает травы на подоконнике и разговаривает с базиликом.',
        'Karolina grows herbs on her windowsill and talks to the basil.',
      ],
      [
        'Żeby być zdrowym, nie trzeba od razu *uprawiać* sportu wyczynowo.',
        'Чтобы быть здоровым, не обязательно сразу идти в большой спорт.',
        'You don’t have to do competitive sport to stay healthy.',
      ],
      [
        'W okolicach Grójca od dawna *uprawia* się jabłonie.',
        'В окрестностях Груйца издавна выращивают яблони.',
        'Apple trees have long been grown around Grójec.',
      ],
    ],
    [
      ['*uprawiać* sport', 'заниматься спортом', 'to do sport'],
      ['*uprawiać* ogródek', 'возиться в огороде', 'to tend a garden'],
    ],
    [
      '«Заниматься спортом» по-польски – uprawiać sport, с винительным: не переводи дословно через zajmować się.',
      '“To do sport” is uprawiać sport, not zajmować się.',
    ]
  ),
  czerwiec: page(
    [
      'Szósty miesiąc roku: zaczyna się lato i kończy się szkoła.',
      'Шестой месяц года: начинается лето и кончается школа.',
      'The sixth month: summer begins and school ends.',
    ],
    [
      ['w *czerwcu*', 'в июне', 'in June'],
      ['do końca *czerwca*', 'до конца июня', 'until the end of June'],
      ['przed *czerwcem*', 'до июня', 'before June'],
      ['cały *czerwiec*', 'весь июнь', 'the whole of June'],
      ['pierwszego *czerwca*', 'первого июня', 'on the first of June'],
    ],
    [
      [
        'Pierwszego *czerwca* w Polsce obchodzimy Dzień Dziecka.',
        'Первого июня в Польше отмечают День защиты детей.',
        'Poland celebrates Children’s Day on the first of June.',
      ],
      [
        'Urlop biorę w *czerwcu*, zanim wszyscy ruszą nad morze.',
        'Отпуск беру в июне, пока все не рванули на море.',
        'I’m taking my leave in June, before everybody heads for the sea.',
      ],
      [
        'Teodor kupił wentylator jeszcze przed *czerwcem* i jest z siebie bardzo dumny.',
        'Теодор купил вентилятор ещё до июня и очень собой гордится.',
        'Teodor bought a fan before June even started and is very proud of himself.',
      ],
    ],
    [
      ['na początku *czerwca*', 'в начале июня', 'at the beginning of June'],
      ['w połowie *czerwca*', 'в середине июня', 'in mid-June'],
    ]
  ),
  wstyd: page(
    [
      'Przykre uczucie, kiedy robisz coś głupiego i inni to widzą.',
      'Неприятное чувство, когда делаешь глупость и это видят другие.',
      'The unpleasant feeling when you do something silly and others see it.',
    ],
    [
      ['co za *wstyd*!', 'какой позор!', 'how embarrassing!'],
      ['najeść się *wstydu*', 'натерпеться стыда', 'to be thoroughly embarrassed'],
      ['ze *wstydem* przyznaję', 'со стыдом признаю', 'I’m ashamed to admit'],
      ['zapomnieć o *wstydzie*', 'забыть про стыд', 'to forget all shame'],
    ],
    [
      [
        '*Wstyd* mi, ale nie pamiętam, jak ma na imię twój brat.',
        'Мне стыдно, но я не помню, как зовут твоего брата.',
        'I’m ashamed to say I can’t remember your brother’s name.',
      ],
      [
        'Dzejson zaczerwienił się ze *wstydu*, kiedy przy klientce jego telefon zagrał kołysankę.',
        'Джейсон покраснел от стыда, когда при клиентке его телефон заиграл колыбельную.',
        'Dzejson turned red with embarrassment when his phone played a lullaby in front of a client.',
      ],
      [
        'Zapytać drugi raz to żaden *wstyd*.',
        'Переспросить – совсем не стыдно.',
        'There’s no shame in asking again.',
      ],
    ],
    [
      ['*wstyd* mi', 'мне стыдно', 'I’m ashamed'],
      ['narobić komuś *wstydu*', 'опозорить кого-то', 'to embarrass somebody'],
    ]
  ),
  otwarty: page(
    [
      'Taki, do którego można wejść, albo szczery i ciekawy innych.',
      'Такой, куда можно войти, а о человеке – прямой и открытый новому.',
      'Possible to go into; of a person, frank and open to others.',
    ],
    [
      ['*otwarte* okno', 'открытое окно', 'an open window'],
      ['*otwarta* rozmowa', 'откровенный разговор', 'a frank talk'],
      ['dzień *otwartych* drzwi', 'день открытых дверей', 'an open day'],
      ['na *otwartym* powietrzu', 'на открытом воздухе', 'in the open air'],
      ['*otwarty* człowiek', 'открытый человек', 'an open person'],
    ],
    [
      [
        'Spałem przy *otwartym* oknie i obudził mnie chór ptaków.',
        'Я спал с открытым окном, и меня разбудил птичий хор.',
        'I slept with the window open and a choir of birds woke me.',
      ],
      [
        'Nasza nowa kierowniczka jest *otwarta* na pomysły, pod warunkiem że są krótkie.',
        'Наша новая начальница открыта для идей, при условии что они короткие.',
        'Our new manager is open to ideas, as long as they’re short.',
      ],
      [
        'Czy muzeum jest *otwarte* w poniedziałki?',
        'Музей открыт по понедельникам?',
        'Is the museum open on Mondays?',
      ],
    ],
    [
      ['*otwarty* na propozycje', 'открытый для предложений', 'open to offers'],
      ['z *otwartymi* ramionami', 'с распростёртыми объятиями', 'with open arms'],
    ],
    [
      '«Открыт для предложений» – otwarty na propozycje: здесь na и винительный, а не dla.',
      '“Open to” is otwarty na with the accusative.',
    ]
  ),
  faktycznie: page(
    [
      'Mówisz tak, kiedy coś okazuje się prawdą.',
      'Так говорят, когда что-то оказывается правдой.',
      'What you say when something turns out to be true.',
    ],
    [
      ['*faktycznie*, masz rację', 'и правда, так и есть', 'you’re right, actually'],
      ['to *faktycznie* działa', 'это и вправду работает', 'it really does work'],
      [
        'ile to *faktycznie* kosztuje?',
        'сколько это стоит на самом деле?',
        'what does it actually cost?',
      ],
      ['no *faktycznie*!', 'а ведь правда!', 'oh, so it is!'],
    ],
    [
      [
        '*Faktycznie*, zostawiłem klucze w drzwiach od zewnątrz.',
        'И правда, я оставил ключи в двери снаружи.',
        'So I did: I left the keys in the outside of the door.',
      ],
      [
        'Pociąg *faktycznie* przyjechał na czas i wszyscy wyglądali na zdziwionych.',
        'Поезд действительно пришёл вовремя, и все выглядели удивлёнными.',
        'The train really did arrive on time, and everybody looked surprised.',
      ],
      [
        'Jeśli *faktycznie* chcesz pomóc, wynieś śmieci.',
        'Если правда хочешь помочь, вынеси мусор.',
        'If you really want to help, take the rubbish out.',
      ],
    ],
    [
      ['*faktycznie*, tak było', 'действительно, так и было', 'that is indeed how it was'],
      [
        'kto tu *faktycznie* rządzi',
        'кто тут на самом деле главный',
        'who’s really in charge here',
      ],
    ]
  ),
  walić: page(
    [
      'Mocno i głośno w coś uderzać. To słowo potoczne.',
      'Сильно и шумно бить по чему-то. Слово разговорное.',
      'To hit something hard and loudly. A colloquial word.',
    ],
    [
      ['*walić* w drzwi', 'колотить в дверь', 'to bang on the door'],
      ['deszcz *wali* w szyby', 'дождь хлещет по стёклам', 'the rain is lashing the windows'],
      ['serce mi *waliło*', 'у меня колотилось сердце', 'my heart was pounding'],
      ['*walnąłem* się w głowę', 'я треснулся головой', 'I banged my head'],
      ['nie *wal* tak w klawiaturę', 'не лупи так по клавиатуре', 'stop hammering the keyboard'],
    ],
    [
      [
        'Przed egzaminem serce *waliło* mi jak młot.',
        'Перед экзаменом сердце у меня стучало как молот.',
        'Before the exam my heart was going like a hammer.',
      ],
      [
        'Profesor *walnął* pięścią w stół i natychmiast przeprosił stół.',
        'Профессор стукнул кулаком по столу и тут же перед столом извинился.',
        'The professor thumped the table and at once apologised to it.',
      ],
      [
        'Proszę nie *walić* w kaloryfer, to niczego nie naprawi.',
        'Не стучите по батарее, это ничего не починит.',
        'Please don’t bang on the radiator, it won’t fix anything.',
      ],
    ],
    [
      ['*walnąć* pięścią w stół', 'стукнуть кулаком по столу', 'to thump the table'],
      ['*walić* drzwiami i oknami', 'валить толпами', 'to pour in, to flock'],
    ],
    [
      'Слово разговорное: при начальстве и в письме лучше uderzać или pukać.',
      'It’s colloquial: with your boss or in writing use uderzać or pukać.',
    ]
  ),
  katastrofa: page(
    [
      'Wielkie nieszczęście, a w żartach też mała domowa wpadka.',
      'Большая беда, а в шутку и мелкая домашняя неприятность.',
      'A great misfortune, or jokingly a little mishap at home.',
    ],
    [
      ['*katastrofa* budowlana', 'обрушение здания', 'a building collapse'],
      ['uniknąć *katastrofy*', 'избежать катастрофы', 'to avoid disaster'],
      ['skończyć się *katastrofą*', 'закончиться катастрофой', 'to end in disaster'],
      ['film o *katastrofie*', 'фильм-катастрофа', 'a disaster film'],
      [
        'historia wielkich *katastrof*',
        'история крупных катастроф',
        'a history of great disasters',
      ],
    ],
    [
      [
        'Naukowcy ostrzegają przed *katastrofą* klimatyczną.',
        'Учёные предупреждают о климатической катастрофе.',
        'Scientists are warning of a climate disaster.',
      ],
      [
        'W poniedziałek rano zabrakło w biurze kawy i wszyscy mówili o *katastrofie*.',
        'В понедельник утром в офисе кончился кофе, и все заговорили о катастрофе.',
        'On Monday morning the office ran out of coffee and everybody spoke of a disaster.',
      ],
      [
        'Mój pierwszy obiad dla teściów był *katastrofą*, ale pizza uratowała sytuację.',
        'Мой первый обед для родителей супруга был катастрофой, но пицца спасла положение.',
        'My first dinner for the in-laws was a disaster, but pizza saved the day.',
      ],
    ],
    [
      ['*katastrofa* ekologiczna', 'экологическая катастрофа', 'an ecological disaster'],
      ['prawdziwa *katastrofa*', 'настоящая катастрофа', 'a real disaster'],
    ]
  ),
  bieg: page(
    [
      'Szybkie poruszanie się na nogach, zawody biegaczy albo to, jak toczą się sprawy.',
      'Бег, забег, а ещё то, как идут дела.',
      'Running, a race, or the way things go.',
    ],
    [
      ['*bieg* na sto metrów', 'забег на сто метров', 'the hundred metres'],
      ['jeść w *biegu*', 'есть на бегу', 'to eat on the run'],
      ['z *biegiem* czasu', 'со временем', 'in the course of time'],
      ['brać udział w *biegach*', 'участвовать в забегах', 'to take part in races'],
      ['włączyć trzeci *bieg*', 'включить третью передачу', 'to change into third gear'],
    ],
    [
      [
        'Często jem śniadanie w *biegu*, już na przystanku.',
        'Я часто завтракаю на бегу, уже на остановке.',
        'I often eat breakfast on the run, already at the bus stop.',
      ],
      [
        'Z *biegiem* czasu polskie końcówki przestają straszyć.',
        'Со временем польские окончания перестают пугать.',
        'In time Polish endings stop being scary.',
      ],
      [
        'Teodor zapisał się na *bieg* i od razu zrobił tabelkę z czasami.',
        'Теодор записался на забег и сразу завёл таблицу со своим временем.',
        'Teodor signed up for a race and immediately made a spreadsheet of his times.',
      ],
    ],
    [
      ['*bieg* wydarzeń', 'ход событий', 'the course of events'],
      ['*bieg* wsteczny', 'задняя передача', 'reverse gear'],
    ],
    ['Передача в машине – тоже bieg: włączyć bieg, zmienić bieg.', 'A gear in a car is also bieg.']
  ),
  poszukiwanie: page(
    [
      'To, że ktoś czegoś szuka, zwykle długo i uważnie.',
      'Когда что-то долго и старательно ищут.',
      'Looking for something, usually long and carefully.',
    ],
    [
      ['*poszukiwanie* pracy', 'поиск работы', 'job hunting'],
      ['w *poszukiwaniu* kawy', 'в поисках кофе', 'in search of coffee'],
      ['po długich *poszukiwaniach*', 'после долгих поисков', 'after a long search'],
      ['przerwać *poszukiwania*', 'прекратить поиски', 'to call off the search'],
      ['zajęty *poszukiwaniem* kluczy', 'занят поиском ключей', 'busy looking for the keys'],
    ],
    [
      [
        'Profesor chodził po parkingu w *poszukiwaniu* auta, którym nie przyjechał.',
        'Профессор ходил по парковке в поисках машины, на которой не приезжал.',
        'The professor walked round the car park looking for the car he hadn’t come in.',
      ],
      [
        '*Poszukiwanie* pracy zajęło mi trzy miesiące.',
        'Поиски работы заняли у меня три месяца.',
        'It took me three months to find a job.',
      ],
      [
        'Po godzinie *poszukiwań* pilot znalazł się w lodówce.',
        'После часа поисков пульт нашёлся в холодильнике.',
        'After an hour’s search the remote turned up in the fridge.',
      ],
    ],
    [
      ['w *poszukiwaniu* szczęścia', 'в поисках счастья', 'in search of happiness'],
      ['rozpocząć *poszukiwania*', 'начать поиски', 'to start a search'],
    ],
    [
      '«В поисках» – w poszukiwaniu, в единственном числе.',
      '“In search of” is w poszukiwaniu, in the singular.',
    ]
  ),
  'dziwić się': page(
    [
      'Uważać, że coś jest niezwykłe albo niespodziewane.',
      'Когда что-то кажется странным или неожиданным.',
      'To find something unusual or unexpected.',
    ],
    [
      ['*dziwię się* temu', 'меня это удивляет', 'I’m surprised at that'],
      [
        '*dziwiła się*, że tak tanio',
        'она удивлялась, что так дёшево',
        'she was surprised it was so cheap',
      ],
      [
        '*zdziwisz się*, jakie to proste',
        'ты удивишься, как это просто',
        'you’ll be surprised how simple it is',
      ],
      ['*zdziwił się* na mój widok', 'он удивился, увидев меня', 'he was surprised to see me'],
      ['wszyscy *się dziwią*', 'все удивляются', 'everybody is surprised'],
    ],
    [
      [
        '*Zdziwicie się*, ale pan Rudek sam zaproponował karaoke.',
        'Вы удивитесь, но Рудек сам предложил караоке.',
        'You’ll be surprised, but it was Rudek who suggested karaoke.',
      ],
      [
        'Trochę *się dziwię*, że paczka przyszła przed terminem.',
        'Мне даже странно, что посылка пришла раньше срока.',
        'I’m a bit surprised that the parcel came early.',
      ],
      [
        'Turyści *dziwili się*, że w środku lata potrzebują kurtek.',
        'Туристы удивлялись, что в разгар лета им нужны куртки.',
        'The tourists were surprised to need jackets in the middle of summer.',
      ],
    ],
    [
      ['*dziwić się* komuś', 'удивляться кому-то', 'to be surprised at somebody'],
      ['nie ma co *się dziwić*', 'нечему удивляться', 'no wonder'],
    ]
  ),
  sport: page(
    [
      'Ruch i gra dla zdrowia albo na zawodach.',
      'Движение и игры – для здоровья или ради соревнований.',
      'Exercise and games, for health or in competition.',
    ],
    [
      ['nie lubię *sportu*', 'я не люблю спорт', 'I don’t like sport'],
      ['zająć się *sportem*', 'заняться спортом', 'to take up sport'],
      ['*sporty* zimowe', 'зимние виды спорта', 'winter sports'],
      ['program o *sporcie*', 'передача о спорте', 'a programme about sport'],
    ],
    [
      [
        'W Polsce *sporty* zimowe najlepiej uprawiać w górach.',
        'В Польше зимними видами спорта лучше всего заниматься в горах.',
        'In Poland winter sports are best done in the mountains.',
      ],
      [
        'Teodor ogląda *sport* w telewizji i bardzo się przy tym poci.',
        'Теодор смотрит спорт по телевизору и при этом сильно потеет.',
        'Teodor watches sport on television and works up quite a sweat.',
      ],
      [
        'Syn chce trenować jakiś *sport* walki.',
        'Сын хочет заниматься каким-нибудь единоборством.',
        'Our son wants to take up a martial art.',
      ],
    ],
    [
      ['*sporty* wodne', 'водные виды спорта', 'water sports'],
      ['uprawiać *sport*', 'заниматься спортом', 'to do sport'],
    ],
    [
      '«Виды спорта» по-польски просто sporty: sporty zimowe.',
      '“Kinds of sport” are simply sporty: sporty zimowe.',
    ]
  ),
  mleko: page(
    [
      'Biały napój od krowy albo z roślin, do kawy i płatków.',
      'Белый напиток, коровий или растительный, для кофе и хлопьев.',
      'A white drink from a cow or from plants, for coffee and cereal.',
    ],
    [
      ['szklanka *mleka*', 'стакан молока', 'a glass of milk'],
      ['kawa z *mlekiem*', 'кофе с молоком', 'coffee with milk'],
      ['kasza na *mleku*', 'молочная каша', 'milk porridge'],
      ['*mleko* owsiane', 'овсяное молоко', 'oat milk'],
    ],
    [
      [
        'Poproszę kawę z *mlekiem* bez laktozy.',
        'Мне, пожалуйста, кофе с безлактозным молоком.',
        'A coffee with lactose-free milk, please.',
      ],
      [
        '*Mleko* wykipiało akurat wtedy, gdy zadzwonił domofon.',
        'Молоко убежало как раз тогда, когда зазвонил домофон.',
        'The milk boiled over just as the entry phone rang.',
      ],
      [
        'Ktoś wypił *mleko* i grzecznie odstawił pusty karton do lodówki.',
        'Кто-то выпил молоко и аккуратно поставил пустой пакет обратно в холодильник.',
        'Somebody drank the milk and politely put the empty carton back in the fridge.',
      ],
    ],
    [
      ['*mleko* w proszku', 'сухое молоко', 'powdered milk'],
      ['płakać nad rozlanym *mlekiem*', 'плакать над пролитым молоком', 'to cry over spilt milk'],
    ]
  ),
  oskarżyć: page(
    [
      'Powiedzieć, że ktoś zrobił coś złego, także przed sądem.',
      'Заявить, что кто-то виноват, в жизни или в суде.',
      'To say that somebody did something wrong, in life or in court.',
    ],
    [
      ['*oskarżyć* kogoś o kradzież', 'обвинить кого-то в краже', 'to accuse somebody of theft'],
      ['*oskarżają* go o kłamstwo', 'его обвиняют во лжи', 'they accuse him of lying'],
      [
        '*oskarżyła* firmę o oszustwo',
        'она обвинила фирму в обмане',
        'she accused the company of fraud',
      ],
      ['nie *oskarżaj* mnie', 'не обвиняй меня', 'don’t accuse me'],
      ['*oskarżam* tylko siebie', 'виню только себя', 'I only blame myself'],
    ],
    [
      [
        'Zanim kogoś *oskarżysz*, sprawdź, czy portfel nie leży w drugiej kurtce.',
        'Прежде чем кого-то обвинять, проверь, не лежит ли кошелёк в другой куртке.',
        'Before you accuse anybody, check that the wallet isn’t in your other jacket.',
      ],
      [
        'Klienci *oskarżają* sklep o to, że ceny rosną przed promocją.',
        'Покупатели обвиняют магазин в том, что перед акцией цены растут.',
        'Customers accuse the shop of raising prices before a sale.',
      ],
      [
        'Siostra *oskarżyła* mnie o zjedzenie sernika, a miałem tylko okruszki na swetrze.',
        'Сестра обвинила меня в том, что я съел чизкейк, а у меня были только крошки на свитере.',
        'My sister accused me of eating the cheesecake, when all I had was crumbs on my jumper.',
      ],
    ],
    [
      ['niesłusznie *oskarżyć*', 'несправедливо обвинить', 'to accuse unjustly'],
      ['*oskarżyć* o kłamstwo', 'обвинить во лжи', 'to accuse of lying'],
    ],
    [
      'Обвинить в чём-то – o и винительный: o kradzież, а не w.',
      '“Accuse of” is oskarżyć o with the accusative: o kradzież.',
    ]
  ),
  kino: page(
    [
      'Miejsce z dużym ekranem, gdzie ogląda się filmy.',
      'Место с большим экраном, где смотрят фильмы.',
      'A place with a big screen where you watch films.',
    ],
    [
      ['iść do *kina*', 'идти в кино', 'to go to the cinema'],
      ['siedzieć w *kinie*', 'сидеть в кино', 'to sit in the cinema'],
      ['spotkać się przed *kinem*', 'встретиться перед кинотеатром', 'to meet outside the cinema'],
      ['polskie *kino*', 'польское кино', 'Polish cinema'],
      ['trzy *kina* w mieście', 'три кинотеатра в городе', 'three cinemas in town'],
    ],
    [
      [
        'Kolega czekał przed *kinem* z dwoma biletami na inny film.',
        'Приятель ждал перед кинотеатром с двумя билетами на другой фильм.',
        'My friend was waiting outside the cinema with two tickets for a different film.',
      ],
      [
        'W środy to *kino* ma tańsze bilety.',
        'По средам в этом кинотеатре билеты дешевле.',
        'On Wednesdays this cinema has cheaper tickets.',
      ],
      [
        'Profesor lubi stare *kino*, w którym aktorzy mówią powoli i wyraźnie.',
        'Профессор любит старое кино, где актёры говорят медленно и чётко.',
        'The professor likes old cinema, where the actors speak slowly and clearly.',
      ],
    ],
    [
      ['*kino* domowe', 'домашний кинотеатр', 'home cinema'],
      ['wejść do *kin*', 'выйти в прокат', 'to be released in cinemas'],
    ],
    [
      '«Пойти в кино» – iść do kina, а «на фильм» – na film.',
      '“To the cinema” is do kina, but “to see a film” is na film.',
    ]
  ),
  spokojny: page(
    [
      'Ktoś, kto się nie denerwuje, albo miejsce bez hałasu.',
      'Тот, кто не нервничает, или место, где нет шума.',
      'Somebody who doesn’t get worked up, or a place without noise.',
    ],
    [
      ['*spokojny* sen', 'спокойный сон', 'a restful sleep'],
      ['*spokojna* okolica', 'тихий район', 'a quiet area'],
      ['proszę być *spokojnym*', 'будьте спокойны', 'you can rest easy'],
      ['*spokojne* dziecko', 'спокойный ребёнок', 'a calm child'],
      ['*spokojniejszy* tydzień', 'неделя поспокойнее', 'a quieter week'],
    ],
    [
      [
        'Bądź *spokojna*, drzwi są zamknięte, a żelazko wyłączone.',
        'Не волнуйся, дверь закрыта, а утюг выключен.',
        'Don’t worry, the door is locked and the iron is off.',
      ],
      [
        'Teodor jest *spokojny*, dopóki nikt nie przestawia mu kubków.',
        'Теодор спокоен, пока никто не переставляет его кружки.',
        'Teodor stays calm as long as nobody moves his mugs.',
      ],
      [
        'Po *spokojnym* weekendzie aż miło wrócić do pracy.',
        'После спокойных выходных даже приятно вернуться на работу.',
        'After a quiet weekend it’s almost nice to go back to work.',
      ],
    ],
    [
      ['*spokojnej* nocy', 'спокойной ночи', 'have a good night'],
      ['*spokojna* głowa!', 'не беспокойся!', 'don’t you worry!'],
    ]
  ),
  wypaść: page(
    [
      'Wysunąć się skądś i spaść. A „nie wypada” to: tak się nie robi.',
      'Вывалиться откуда-то. А nie wypada значит «так не принято».',
      'To drop out of something. “Nie wypada” means it isn’t done.',
    ],
    [
      ['*wypadł* z torby', 'он выпал из сумки', 'it fell out of the bag'],
      ['włosy mi *wypadają*', 'у меня выпадают волосы', 'my hair is falling out'],
      ['nie *wypada* się spóźniać', 'опаздывать неприлично', 'it’s not done to be late'],
      ['coś mi *wypadło*', 'у меня неожиданно появились дела', 'something has come up'],
      [
        'dobrze *wypadniesz* na rozmowie',
        'ты хорошо покажешь себя на собеседовании',
        'you’ll do well at the interview',
      ],
    ],
    [
      [
        'Z szafy *wypadło* wszystko, co tak starannie upchnęliśmy przed przyjściem gości.',
        'Из шкафа вывалилось всё, что мы так старательно туда запихнули перед приходом гостей.',
        'Everything we had so carefully stuffed in before the guests came fell out of the wardrobe.',
      ],
      [
        'Nie *wypada* przyjść na wesele w białej sukience.',
        'Приходить на свадьбу в белом платье неприлично.',
        'It’s not done to wear a white dress to a wedding.',
      ],
      [
        'Sprawdź, w jaki dzień *wypada* w tym roku Wigilia.',
        'Посмотри, на какой день в этом году выпадает сочельник.',
        'Check what day Christmas Eve falls on this year.',
      ],
    ],
    [
      ['dobrze *wypaść*', 'хорошо себя показать', 'to come across well'],
      ['*wypaść* z głowy', 'вылететь из головы', 'to slip one’s mind'],
    ],
    [
      'Nie wypada – это «неприлично, неудобно», а не «не выпадает»: nie wypada pytać o pensję.',
      'Nie wypada means “it’s not the done thing”: nie wypada pytać o pensję.',
    ]
  ),
  wspaniale: page(
    [
      'Bardzo, bardzo dobrze. Mówisz tak, kiedy coś cię zachwyca.',
      'Очень-очень хорошо: так говорят, когда что-то восхищает.',
      'Very, very well: what you say when something delights you.',
    ],
    [
      ['*wspaniale* wyglądasz', 'ты великолепно выглядишь', 'you look wonderful'],
      ['pachnie *wspaniale*', 'пахнет изумительно', 'it smells wonderful'],
      ['*wspaniale*, że jesteś', 'как здорово, что ты здесь', 'how great that you’re here'],
      ['wszystko idzie *wspaniale*', 'всё идёт замечательно', 'everything is going splendidly'],
    ],
    [
      [
        'W nowej kuchni gotuje się *wspaniale*, odkąd działają wszystkie palniki.',
        'На новой кухне готовить одно удовольствие, с тех пор как работают все конфорки.',
        'Cooking in the new kitchen is wonderful now that all the burners work.',
      ],
      [
        '*Wspaniale*, czyli mamy to ustalone.',
        'Отлично, значит, договорились.',
        'Great, so that’s settled.',
      ],
      [
        'Szarlotka *wspaniale* piecze, za to o kalorie lepiej jej nie pytać.',
        'Шарлотка великолепно печёт, только о калориях лучше не спрашивать.',
        'Szarlotka bakes wonderfully, just don’t ask her about calories.',
      ],
    ],
    [
      ['*wspaniale* się bawić', 'отлично проводить время', 'to have a great time'],
      ['po prostu *wspaniale*', 'просто замечательно', 'simply wonderful'],
    ]
  ),
  leczenie: page(
    [
      'To, co robią lekarze, żeby pacjent wrócił do zdrowia.',
      'То, что делают врачи и пациент, чтобы выздороветь.',
      'What doctors and patient do to get the patient well again.',
    ],
    [
      ['*leczenie* szpitalne', 'лечение в больнице', 'hospital treatment'],
      ['koszty *leczenia*', 'расходы на лечение', 'medical costs'],
      ['być w trakcie *leczenia*', 'проходить лечение', 'to be undergoing treatment'],
      ['zająć się *leczeniem* zębów', 'заняться лечением зубов', 'to get one’s teeth treated'],
      ['poddać się *leczeniu*', 'пройти лечение', 'to undergo treatment'],
    ],
    [
      [
        '*Leczenie* w ramach NFZ jest bezpłatne dla osób ubezpieczonych.',
        'Лечение по государственной страховке бесплатно для застрахованных.',
        'Treatment under the state health fund is free for insured people.',
      ],
      [
        'Przed rozpoczęciem *leczenia* lekarz zapytał, czy mam na coś uczulenie.',
        'Перед началом лечения врач спросил, есть ли у меня на что-нибудь аллергия.',
        'Before starting treatment the doctor asked if I was allergic to anything.',
      ],
      [
        'Przed wyjazdem warto ubezpieczyć się od kosztów *leczenia* za granicą.',
        'Перед поездкой стоит застраховать расходы на лечение за границей.',
        'Before you go it’s worth insuring against medical costs abroad.',
      ],
    ],
    [
      ['skierować na *leczenie*', 'направить на лечение', 'to refer for treatment'],
      ['*leczenie* w domu', 'лечение на дому', 'treatment at home'],
    ]
  ),
  własność: page(
    [
      'Coś, co zgodnie z prawem do kogoś należy.',
      'То, что по закону кому-то принадлежит.',
      'Something that legally belongs to somebody.',
    ],
    [
      ['*własność* prywatna', 'частная собственность', 'private property'],
      ['akt *własności*', 'документ о праве собственности', 'a title deed'],
      ['kupić na *własność*', 'купить в собственность', 'to buy outright'],
      [
        'coś jest czyjąś *własnością*',
        'что-то кому-то принадлежит',
        'something is somebody’s property',
      ],
    ],
    [
      [
        'Po podpisaniu aktu u notariusza mieszkanie będzie naszą *własnością*.',
        'Когда мы подпишем акт у нотариуса, квартира станет нашей собственностью.',
        'Once we sign the deed at the notary’s, the flat will be ours.',
      ],
      [
        'Rower jest *własnością* brata, ja go tylko pompuję.',
        'Велосипед – собственность брата, я его только накачиваю.',
        'The bike is my brother’s property, I just pump up the tyres.',
      ],
      [
        'Teodor podpisuje każdy długopis, żeby nie było sporów o *własność*.',
        'Теодор подписывает каждую ручку, чтобы не было споров, чья она.',
        'Teodor puts his name on every pen so there are no arguments about ownership.',
      ],
    ],
    [
      ['*własność* intelektualna', 'интеллектуальная собственность', 'intellectual property'],
      [
        'przejść na *własność* miasta',
        'перейти в собственность города',
        'to pass into the city’s ownership',
      ],
    ],
    [
      'Русское «свойство» – это właściwość, а własność – «собственность».',
      'A “quality” of a thing is właściwość; własność is property.',
    ]
  ),
  profil: page(
    [
      'Twoja strona w serwisie albo twarz widziana z boku.',
      'Личная страница в сети или лицо сбоку.',
      'Your page on a website, or a face seen from the side.',
    ],
    [
      ['założyć *profil*', 'создать профиль', 'to set up a profile'],
      ['zdjęcie z *profilu*', 'фото в профиль', 'a photo in profile'],
      ['dwa podobne *profile*', 'два похожих профиля', 'two similar profiles'],
      ['pracować nad *profilem*', 'дорабатывать профиль', 'to work on your profile'],
      [
        'klasa o *profilu* matematycznym',
        'класс с математическим уклоном',
        'a class specialising in maths',
      ],
    ],
    [
      [
        'Do wielu spraw w urzędzie przyda się *profil* zaufany.',
        'Для многих дел в учреждениях пригодится доверенный профиль.',
        'A trusted profile comes in handy for many official matters.',
      ],
      [
        'Radio ma nowy *profil*, na którym Karolina pokazuje, co się dzieje między piosenkami.',
        'У радио новая страница, где Каролина показывает, что происходит между песнями.',
        'The radio station has a new profile where Karolina shows what goes on between songs.',
      ],
      [
        'Proszę uzupełnić *profil* i dodać aktualne zdjęcie.',
        'Заполните профиль и добавьте свежее фото.',
        'Please complete your profile and add a recent photo.',
      ],
    ],
    [
      ['*profil* zaufany', 'доверенный профиль для госуслуг', 'a trusted profile for e-government'],
      ['prywatny *profil*', 'закрытый профиль', 'a private profile'],
    ]
  ),
  pomimo: page(
    [
      'Coś się dzieje, choć jest przeszkoda, która mogłaby to zatrzymać.',
      'Что-то происходит, хотя этому что-то мешает.',
      'Something happens although there is an obstacle that could stop it.',
    ],
    [
      ['*pomimo* mrozu', 'несмотря на мороз', 'despite the frost'],
      ['*pomimo* wszystko', 'несмотря ни на что', 'in spite of everything'],
      ['*pomimo* to idę', 'всё равно пойду', 'I’m going all the same'],
      ['*pomimo* że padało', 'хотя и шёл дождь', 'even though it was raining'],
      ['parkować *pomimo* zakazu', 'парковаться вопреки запрету', 'to park despite the ban'],
    ],
    [
      [
        'Sklep był czynny *pomimo* remontu.',
        'Магазин работал, несмотря на ремонт.',
        'The shop was open despite the building work.',
      ],
      [
        '*Pomimo* próśb chóru Bociana zaśpiewała swoją solówkę jeszcze raz.',
        'Несмотря на мольбы хора, Бочана спела своё соло ещё раз.',
        'Despite the choir’s pleas, Bociana sang her solo once more.',
      ],
      [
        'Przyszedł do pracy *pomimo* gorączki i od razu odesłano go do domu.',
        'Он пришёл на работу с температурой, и его сразу отправили домой.',
        'He came to work despite a fever and was sent straight home.',
      ],
    ],
    [
      ['*pomimo* to', 'несмотря на это', 'nevertheless'],
      ['*pomimo* starań', 'несмотря на старания', 'despite all efforts'],
    ],
    [
      'После pomimo – сразу родительный, без na: pomimo deszczu.',
      'Pomimo takes the genitive with no preposition: pomimo deszczu.',
    ]
  ),
  konferencja: page(
    [
      'Duże spotkanie, na którym specjaliści mówią o swojej pracy.',
      'Большая встреча, где специалисты рассказывают о своей работе.',
      'A large meeting where specialists talk about their work.',
    ],
    [
      ['*konferencja* naukowa', 'научная конференция', 'an academic conference'],
      ['w przerwie *konferencji*', 'в перерыве конференции', 'during a break in the conference'],
      ['wystąpić na *konferencji*', 'выступить на конференции', 'to speak at a conference'],
      ['zorganizować *konferencję*', 'организовать конференцию', 'to organise a conference'],
      ['dwie *konferencje* rocznie', 'две конференции в год', 'two conferences a year'],
    ],
    [
      [
        'Teodor przygotował na *konferencję* czterdzieści slajdów i jeden żart.',
        'Теодор подготовил к конференции сорок слайдов и одну шутку.',
        'Teodor prepared forty slides and one joke for the conference.',
      ],
      [
        'Rzecznik zwołał *konferencję* prasową na południe.',
        'Пресс-секретарь назначил пресс-конференцию на полдень.',
        'The spokesperson called a press conference for noon.',
      ],
      [
        'Najciekawsze rozmowy na *konferencji* odbywają się przy kawie.',
        'Самые интересные разговоры на конференции происходят за кофе.',
        'The most interesting talk at a conference happens over coffee.',
      ],
    ],
    [
      ['*konferencja* prasowa', 'пресс-конференция', 'a press conference'],
      ['*konferencja* online', 'онлайн-конференция', 'an online conference'],
    ]
  ),
  anioł: page(
    [
      'Istota ze skrzydłami, a o człowieku: ktoś bardzo dobry.',
      'Существо с крыльями, а о человеке – кто-то очень добрый.',
      'A being with wings; of a person, somebody very kind.',
    ],
    [
      ['czekać na *anioła*', 'ждать ангела', 'to wait for an angel'],
      ['dziękuję, jest pani *aniołem*', 'спасибо, вы просто ангел', 'thank you, you’re an angel'],
      ['*anioły* na choince', 'ангелочки на ёлке', 'angels on the Christmas tree'],
      ['skrzydła *aniołów*', 'крылья ангелов', 'angels’ wings'],
    ],
    [
      [
        'Na choince wisi *anioł* z jednym skrzydłem, nasz ulubiony od lat.',
        'На ёлке висит ангел с одним крылом, наш давний любимец.',
        'There’s a one-winged angel on the tree, a favourite for years.',
      ],
      [
        'W przedstawieniu dzieci grały pasterzy i *anioły*.',
        'В спектакле дети играли пастухов и ангелов.',
        'In the play the children were shepherds and angels.',
      ],
      [
        'Ta pani z dziekanatu to *anioł*: znalazła mój wniosek w pięć minut.',
        'Эта женщина из деканата – ангел: нашла моё заявление за пять минут.',
        'That woman at the dean’s office is an angel: she found my application in five minutes.',
      ],
    ],
    [
      ['*anioł* stróż', 'ангел-хранитель', 'a guardian angel'],
      ['*anioł*, nie człowiek', 'сущий ангел', 'a real angel'],
    ]
  ),
  piekło: page(
    [
      'Miejsce kary dla grzeszników, a potocznie okropny upał, hałas albo zamęt.',
      'Ад, а в разговоре – жуткая жара, шум или суматоха.',
      'Hell; in everyday talk, awful heat, noise or chaos.',
    ],
    [
      ['istne *piekło*', 'сущий ад', 'sheer hell'],
      ['trafić do *piekła*', 'попасть в ад', 'to go to hell'],
      ['gorąco jak w *piekle*', 'жарко, как в аду', 'as hot as hell'],
      ['przejść przez *piekło*', 'пройти через ад', 'to go through hell'],
      ['podróż była *piekłem*', 'поездка была сущим адом', 'the journey was hell'],
    ],
    [
      [
        'Przed przeprowadzką mieliśmy w domu małe *piekło* z kartonów.',
        'Перед переездом у нас дома был маленький картонный ад.',
        'Before the move our home was a little hell of cardboard boxes.',
      ],
      [
        'Na strychu latem jest gorąco jak w *piekle*.',
        'Летом на чердаке жарко, как в аду.',
        'In summer the attic is as hot as hell.',
      ],
      [
        'Profesor przez godzinę mówił o tym, jak dawni malarze przedstawiali *piekło*.',
        'Профессор целый час рассказывал, как старые мастера изображали ад.',
        'The professor spent an hour on how the old painters showed hell.',
      ],
    ],
    [
      ['urządzić komuś *piekło*', 'устроить кому-то скандал', 'to give somebody hell'],
      ['*piekło* na ziemi', 'ад на земле', 'hell on earth'],
    ]
  ),
  tani: page(
    [
      'Taki, który mało kosztuje.',
      'То, за что платят немного.',
      'Something that doesn’t cost much.',
    ],
    [
      ['*tani* bilet', 'дешёвый билет', 'a cheap ticket'],
      ['*tania* jadłodajnia', 'дешёвая столовая', 'a cheap eatery'],
      ['*tanie* linie', 'лоукостеры', 'budget airlines'],
      ['*tańszy* pokój', 'комната подешевле', 'a cheaper room'],
      ['kupować w *tanim* sklepie', 'покупать в дешёвом магазине', 'to shop at a cheap store'],
    ],
    [
      [
        'W *tanim* barze przy dworcu dają najlepsze pierogi.',
        'В дешёвой забегаловке у вокзала подают лучшие вареники.',
        'The cheap café by the station serves the best dumplings.',
      ],
      [
        'Czy jest jakiś *tańszy* lek z tym samym składem?',
        'Есть лекарство подешевле с тем же составом?',
        'Is there a cheaper medicine with the same ingredients?',
      ],
      [
        '*Tanie* buty kupowałam dwa razy w miesiącu, więc wyszło drogo.',
        'Дешёвые туфли я покупала дважды в месяц, так что вышло дорого.',
        'I bought cheap shoes twice a month, so it worked out expensive.',
      ],
    ],
    [
      ['*tanie* linie lotnicze', 'бюджетные авиалинии', 'low-cost airlines'],
      ['*tani* jak barszcz', 'дешевле пареной репы', 'dirt cheap'],
    ],
    ['«Дёшево» – tanio, а «дешевле» – taniej.', '“Cheaply” is tanio and “more cheaply” is taniej.']
  ),
  tradycja: page(
    [
      'Coś, co robi się od dawna, z pokolenia na pokolenie.',
      'То, что делают давно и передают из поколения в поколение.',
      'Something done for a long time and passed down the generations.',
    ],
    [
      ['stara *tradycja*', 'старая традиция', 'an old tradition'],
      ['zgodnie z *tradycją*', 'по традиции', 'according to tradition'],
      ['szacunek dla *tradycji*', 'уважение к традициям', 'respect for tradition'],
      ['podtrzymywać *tradycję*', 'поддерживать традицию', 'to keep a tradition going'],
      ['święta pełne *tradycji*', 'праздники, полные традиций', 'holidays full of traditions'],
    ],
    [
      [
        'Zgodnie z *tradycją* na wigilijnym stole jest dwanaście potraw.',
        'По традиции в сочельник на столе двенадцать блюд.',
        'By tradition there are twelve dishes on the Christmas Eve table.',
      ],
      [
        'W naszym biurze jest *tradycja*: kto ma imieniny, przynosi ciasto.',
        'У нас в офисе традиция: у кого именины, тот приносит пирог.',
        'Our office has a tradition: whoever has a name day brings cake.',
      ],
      [
        'Szarlotka łamie *tradycję* i dodaje do makowca pomarańczę.',
        'Шарлотка нарушает традицию и кладёт в маковый рулет апельсин.',
        'Szarlotka breaks with tradition and puts orange in her poppy seed cake.',
      ],
    ],
    [
      ['cukiernia z *tradycjami*', 'кондитерская с традициями', 'a long-established cake shop'],
      ['stać się *tradycją*', 'стать традицией', 'to become a tradition'],
    ]
  ),
  zawodowy: page(
    [
      'Związany z pracą i zawodem, robiony dla pieniędzy.',
      'Связанный с работой и профессией, тот, за что платят.',
      'To do with work and your profession, done for pay.',
    ],
    [
      ['życie *zawodowe*', 'профессиональная жизнь', 'working life'],
      ['*zawodowy* sportowiec', 'профессиональный спортсмен', 'a professional athlete'],
      ['szkoła *zawodowa*', 'профессиональное училище', 'a vocational school'],
      ['z przyczyn *zawodowych*', 'по рабочим причинам', 'for work reasons'],
      [
        'spełniać się w pracy *zawodowej*',
        'реализовать себя в работе',
        'to find fulfilment at work',
      ],
    ],
    [
      [
        'W życiorysie proszę opisać swoje doświadczenie *zawodowe*.',
        'Опишите в резюме свой опыт работы.',
        'Please describe your work experience in your CV.',
      ],
      [
        'Teodor twierdzi, że ma *zawodowy* nawyk mierzenia wszystkiego, nawet naleśników.',
        'Теодор утверждает, что у него профессиональная привычка всё измерять, даже блины.',
        'Teodor says he has a professional habit of measuring everything, even pancakes.',
      ],
      [
        'Żeby zostać *zawodowym* tancerzem, trzeba ćwiczyć od dziecka.',
        'Чтобы стать профессиональным танцором, нужно заниматься с детства.',
        'To become a professional dancer you have to practise from childhood.',
      ],
    ],
    [
      ['doświadczenie *zawodowe*', 'опыт работы', 'work experience'],
      ['kariera *zawodowa*', 'карьера', 'a career'],
    ],
    [
      '«Профессиональный» в смысле «очень умелый» – чаще profesjonalny, а zawodowy – про профессию.',
      'For “skilful, well done” Poles usually say profesjonalny; zawodowy is about the job.',
    ]
  ),
  transport: page(
    [
      'Przewożenie ludzi albo rzeczy i wszystko, czym się to robi.',
      'Перевозка людей и грузов и всё, чем их возят.',
      'Moving people or things, and everything used to do it.',
    ],
    [
      ['koszt *transportu*', 'стоимость перевозки', 'the cost of transport'],
      ['czekać na *transport*', 'ждать, пока привезут или увезут', 'to wait for transport'],
      ['zająć się *transportem*', 'взять на себя перевозку', 'to take care of transport'],
      ['uszkodzony w *transporcie*', 'повреждён при перевозке', 'damaged in transit'],
    ],
    [
      [
        '*Transport* mebli jest płatny osobno, chyba że zamówienie przekracza tysiąc złotych.',
        'Доставка мебели оплачивается отдельно, если заказ не больше тысячи злотых.',
        'Furniture delivery costs extra unless the order is over a thousand zlotys.',
      ],
      [
        'Fotel przyjechał uszkodzony w *transporcie*, więc składam reklamację.',
        'Кресло повредили при перевозке, так что я подаю претензию.',
        'The armchair was damaged in transit, so I’m making a complaint.',
      ],
      [
        'Jeśli zajmiesz się *transportem*, ja załatwię kartony.',
        'Если ты возьмёшь на себя перевозку, коробки за мной.',
        'If you sort out the transport, I’ll get the boxes.',
      ],
    ],
    [
      ['*transport* miejski', 'городской транспорт', 'city transport'],
      ['*transport* publiczny', 'общественный транспорт', 'public transport'],
    ],
    [
      'Городской транспорт поляки обычно называют komunikacja miejska.',
      'For city buses and trams Poles usually say komunikacja miejska.',
    ]
  ),
  lipiec: page(
    [
      'Siódmy miesiąc roku, środek lata. Nazwa pochodzi od kwitnących lip.',
      'Седьмой месяц года, середина лета. Назван по цветущим липам.',
      'The seventh month, midsummer. It’s named after the flowering lime trees.',
    ],
    [
      ['w *lipcu*', 'в июле', 'in July'],
      ['piętnastego *lipca*', 'пятнадцатого июля', 'on the fifteenth of July'],
      ['przed *lipcem*', 'до июля', 'before July'],
      ['cały *lipiec*', 'весь июль', 'the whole of July'],
    ],
    [
      [
        'W *lipcu* pociągi nad morze są pełne już od rana.',
        'В июле поезда к морю забиты уже с утра.',
        'In July the trains to the seaside are full from the morning.',
      ],
      [
        'Od *lipca* czynsz będzie wyższy o sto złotych.',
        'С июля квартплата вырастет на сто злотых.',
        'From July the rent will go up by a hundred zlotys.',
      ],
      [
        'Cały *lipiec* padało, więc znam teraz wszystkie gry planszowe.',
        'Весь июль шёл дождь, так что теперь я знаю все настольные игры.',
        'It rained all July, so now I know every board game.',
      ],
    ],
    [
      ['w środku *lipca*', 'в разгар июля', 'in the middle of July'],
      ['do końca *lipca*', 'до конца июля', 'until the end of July'],
    ]
  ),
  całość: page(
    [
      'Wszystko razem, bez wyjątku, jako jedna rzecz.',
      'Всё вместе, целиком, как одно.',
      'Everything together, as one thing.',
    ],
    [
      ['w *całości*', 'целиком', 'in full'],
      ['zapłacić *całość*', 'заплатить всю сумму', 'to pay the full amount'],
      ['tworzyć piękną *całość*', 'складываться в красивое целое', 'to make a beautiful whole'],
      ['czuwać nad *całością*', 'следить за всем в целом', 'to oversee the whole thing'],
    ],
    [
      [
        'Formularz trzeba wypełnić w *całości*, inaczej do ciebie wróci.',
        'Бланк нужно заполнить полностью, иначе он к тебе вернётся.',
        'The form has to be filled in completely, or it will come back to you.',
      ],
      [
        'Każda piosenka była ładna, ale *całość* trwała do północy.',
        'Каждая песня была хороша, но всё вместе тянулось до полуночи.',
        'Each song was lovely, but the whole thing went on till midnight.',
      ],
      [
        'Teodor ocenia *całość* na cztery, bo krzesła były niewygodne.',
        'Теодор ставит всему в целом четвёрку, потому что стулья были неудобные.',
        'Teodor gives the whole thing a four because the chairs were uncomfortable.',
      ],
    ],
    [
      ['pokryć *całość* kosztów', 'покрыть все расходы', 'to cover the full cost'],
      ['jako *całość*', 'в целом', 'as a whole'],
    ]
  ),
  reagować: page(
    [
      'Robić coś w odpowiedzi na to, co się dzieje.',
      'Что-то делать в ответ на происходящее.',
      'To do something in response to what happens.',
    ],
    [
      ['*reagować* na hałas', 'реагировать на шум', 'to react to noise'],
      ['jak *zareagowała*?', 'как она отреагировала?', 'how did she react?'],
      ['*reagują* śmiechem', 'они отвечают смехом', 'they react by laughing'],
      ['nie *reaguj* na zaczepki', 'не реагируй на подначки', 'don’t rise to the bait'],
      [
        '*zareaguję*, jeśli będzie trzeba',
        'я вмешаюсь, если понадобится',
        'I’ll step in if I have to',
      ],
    ],
    [
      [
        'Jak *zareagował* szef, kiedy usłyszał o podwyżce dla wszystkich?',
        'Как отреагировал начальник, услышав о повышении для всех?',
        'How did the boss react to hearing about a raise for everybody?',
      ],
      [
        'Jeśli widzisz, że komuś dzieje się krzywda, *zareaguj*.',
        'Если видишь, что кого-то обижают, не проходи мимо.',
        'If you see somebody being hurt, do something.',
      ],
      [
        'Mój stary telefon *reaguje* na dotyk dopiero za trzecim razem.',
        'Мой старый телефон отзывается на касание только с третьего раза.',
        'My old phone only responds to touch at the third go.',
      ],
    ],
    [
      ['*reagować* nerwowo', 'реагировать нервно', 'to react nervously'],
      ['*zareagować* na skargę', 'отреагировать на жалобу', 'to respond to a complaint'],
    ]
  ),
  polityk: page(
    [
      'Ktoś, kto zawodowo zajmuje się polityką, na przykład poseł.',
      'Тот, кто профессионально занимается политикой, например депутат.',
      'Somebody who does politics for a living, an MP for example.',
    ],
    [
      ['wywiad z *politykiem*', 'интервью с политиком', 'an interview with a politician'],
      ['obietnice *polityków*', 'обещания политиков', 'politicians’ promises'],
      ['zapytać *polityka*', 'спросить политика', 'to ask a politician'],
      ['*politycy* dyskutują', 'политики спорят', 'the politicians are debating'],
    ],
    [
      [
        'Karolina przygotowuje pytania dla *polityka*, którego zaprosiło radio.',
        'Каролина готовит вопросы для политика, которого пригласило радио.',
        'Karolina is preparing questions for the politician the station has invited.',
      ],
      [
        '*Politycy* z kilku krajów spotkali się w Warszawie.',
        'Политики из нескольких стран встретились в Варшаве.',
        'Politicians from several countries met in Warsaw.',
      ],
      [
        'Wyborcy czekają, aż *polityk* odpowie na pytanie o szpital.',
        'Избиратели ждут, когда политик ответит на вопрос о больнице.',
        'Voters are waiting for the politician to answer the question about the hospital.',
      ],
    ],
    [
      ['*polityk* opozycji', 'оппозиционный политик', 'an opposition politician'],
      ['doświadczony *polityk*', 'опытный политик', 'an experienced politician'],
    ],
    [
      'Человек – polityk, а само дело, «политика», – polityka.',
      'The person is polityk; politics and policy are polityka.',
    ]
  ),
  wioska: page(
    [
      'Mała wieś: kilka domów, pola i cisza.',
      'Маленькая деревня: несколько домов, поля и тишина.',
      'A little village: a few houses, fields and quiet.',
    ],
    [
      ['rybacka *wioska*', 'рыбацкий посёлок', 'a fishing village'],
      ['do sąsiedniej *wioski*', 'в соседнюю деревню', 'to the next village'],
      ['za *wioską*', 'за деревней', 'beyond the village'],
      ['kilka *wiosek*', 'несколько деревушек', 'a few villages'],
      ['przez *wioskę*', 'через деревню', 'through the village'],
    ],
    [
      [
        'Latem wynajmujemy domek w *wiosce* nad jeziorem.',
        'Летом мы снимаем домик в деревушке у озера.',
        'In summer we rent a cottage in a little village by a lake.',
      ],
      [
        'Droga przez *wioskę* jest zamknięta, objazd prowadzi przez las.',
        'Дорога через деревню закрыта, объезд идёт через лес.',
        'The road through the village is closed, and the detour goes through the forest.',
      ],
      [
        'W *wiosce* jest jeden sklep, który sprzedaje też znaczki i plotki.',
        'В деревушке один магазин, где торгуют ещё и марками и сплетнями.',
        'The village has one shop, which also deals in stamps and gossip.',
      ],
    ],
    [
      ['*wioska* olimpijska', 'олимпийская деревня', 'the Olympic village'],
      ['*wioska* na końcu świata', 'деревня на краю света', 'a village at the back of beyond'],
    ]
  ),
  październik: page(
    [
      'Dziesiąty miesiąc roku: żółte liście i pierwsze chłody.',
      'Десятый месяц года: жёлтые листья и первые холода.',
      'The tenth month: yellow leaves and the first chilly days.',
    ],
    [
      ['w *październiku*', 'в октябре', 'in October'],
      ['do połowy *października*', 'до середины октября', 'until mid-October'],
      ['przed *październikiem*', 'до октября', 'before October'],
      ['cały *październik*', 'весь октябрь', 'the whole of October'],
    ],
    [
      [
        'W ostatnią niedzielę *października* przestawiamy zegarki o godzinę.',
        'В последнее воскресенье октября мы переводим часы на час.',
        'On the last Sunday of October we change the clocks by an hour.',
      ],
      [
        'Kurs polskiego rusza w *październiku*, zapisy trwają do końca września.',
        'Курс польского стартует в октябре, запись идёт до конца сентября.',
        'The Polish course starts in October, and enrolment is open until the end of September.',
      ],
      [
        'Teodor zmienia opony na zimowe już pierwszego *października*.',
        'Теодор меняет резину на зимнюю уже первого октября.',
        'Teodor switches to winter tyres as early as the first of October.',
      ],
    ],
    [
      ['pierwszego *października*', 'первого октября', 'on the first of October'],
      ['pod koniec *października*', 'в конце октября', 'at the end of October'],
    ],
    [
      'Не перепутай: październik – октябрь, а listopad – ноябрь.',
      'Don’t mix them up: październik is October, listopad is November.',
    ]
  ),
  bywać: page(
    [
      'Być gdzieś albo jakimś nie zawsze, tylko od czasu do czasu.',
      'Быть где-то или каким-то не всегда, а время от времени.',
      'To be somewhere, or be a certain way, from time to time.',
    ],
    [
      ['*bywam* u rodziców', 'я бываю у родителей', 'I visit my parents now and then'],
      ['różnie *bywa*', 'всякое бывает', 'it varies'],
      ['*bywało* gorzej', 'бывало и хуже', 'it has been worse'],
      ['często tu *bywacie*?', 'вы часто здесь бываете?', 'do you come here often?'],
      ['zimą *bywają* mgły', 'зимой бывают туманы', 'there are sometimes fogs in winter'],
    ],
    [
      [
        'W górach nawet w maju *bywa* śnieg.',
        'В горах даже в мае бывает снег.',
        'In the mountains there’s sometimes snow even in May.',
      ],
      [
        'Pan Rudek *bywa* miły, ale nigdy przed południem.',
        'Рудек бывает милым, но никогда до полудня.',
        'Rudek can be nice, but never before noon.',
      ],
      [
        'Tak to czasem *bywa*: parasol jest w domu, a deszcz na dworze.',
        'Так оно иногда и бывает: зонт дома, а дождь на улице.',
        'That’s how it goes: the umbrella is at home and the rain is outside.',
      ],
    ],
    [
      ['*bywa* i tak', 'бывает и так', 'that happens too'],
      ['jak to *bywa*', 'как это бывает', 'as tends to happen'],
    ],
    [
      'Раз съездить куда-то – byłem tam, а bywałem значит, что не один раз.',
      'Byłem means I was there; bywałem means I was there more than once.',
    ]
  ),
  życzenie: page(
    [
      'To, czego chcesz dla siebie, albo dobre słowa dla kogoś na święto.',
      'То, чего хочется, или добрые слова кому-то к празднику.',
      'Something you want, or kind words for somebody’s special day.',
    ],
    [
      ['spełnić *życzenie*', 'исполнить желание', 'to grant a wish'],
      ['na *życzenie* klienta', 'по просьбе клиента', 'at the customer’s request'],
      ['kartka z *życzeniami*', 'открытка с поздравлениями', 'a greetings card'],
      ['lista *życzeń*', 'список желаний', 'a wish list'],
      ['pamiętać o czyimś *życzeniu*', 'помнить о чьей-то просьбе', 'to remember somebody’s wish'],
    ],
    [
      [
        'Złożyliśmy szefowej *życzenia* i od razu wróciliśmy do tortu.',
        'Мы поздравили начальницу и сразу вернулись к торту.',
        'We gave the boss our good wishes and went straight back to the cake.',
      ],
      [
        'Na *życzenie* gości obsługa może podać danie bez cebuli.',
        'По желанию гостей блюдо могут подать без лука.',
        'At guests’ request the staff can serve the dish without onion.',
      ],
      [
        'Moje jedyne *życzenie* na ten weekend to spać bez budzika.',
        'Моё единственное желание на эти выходные – спать без будильника.',
        'My only wish for this weekend is to sleep without an alarm.',
      ],
    ],
    [
      ['*życzenia* urodzinowe', 'поздравления с днём рождения', 'birthday wishes'],
      ['koncert *życzeń*', 'концерт по заявкам', 'a request show'],
    ]
  ),
  'modlić się': page(
    [
      'Mówić do Boga: prosić o coś albo dziękować.',
      'Обращаться к Богу с просьбой или благодарностью.',
      'To speak to God, asking or thanking.',
    ],
    [
      ['*modlić się* w kościele', 'молиться в церкви', 'to pray in church'],
      ['*modli się* o zdrowie', 'он молится о здоровье', 'he prays for health'],
      ['*modliliśmy się* o deszcz', 'мы молились о дожде', 'we prayed for rain'],
      ['*modlę się*, żeby zdążyć', 'молюсь, лишь бы успеть', 'I’m praying I’ll make it'],
      ['*módl się* za nas', 'молись за нас', 'pray for us'],
    ],
    [
      [
        'W starej świątyni ludzie *modlą się* w ciszy, a turyści czekają przy wejściu.',
        'В старом храме люди молятся в тишине, а туристы ждут у входа.',
        'In the old temple people pray in silence while tourists wait at the entrance.',
      ],
      [
        'Rolnicy *modlili się* o deszcz po długiej suszy.',
        'После долгой засухи крестьяне молились о дожде.',
        'After the long drought the farmers prayed for rain.',
      ],
      [
        'Proszę nie robić zdjęć, kiedy inni *się modlą*.',
        'Пожалуйста, не фотографируйте, когда другие молятся.',
        'Please don’t take photos while others are praying.',
      ],
    ],
    [
      ['*modlić się* o pokój', 'молиться о мире', 'to pray for peace'],
      ['*modlić się* za kogoś', 'молиться за кого-то', 'to pray for somebody'],
    ],
    [
      'Молиться о чём-то – o и винительный, за человека – za: za dziecko.',
      'You pray for a thing with o and for a person with za.',
    ]
  ),
  tajny: page(
    [
      'Taki, o którym wie mało osób, a inni nie powinni wiedzieć.',
      'То, о чём знают немногие, а остальным знать не положено.',
      'Known to only a few, and not meant for others.',
    ],
    [
      ['*tajny* agent', 'тайный агент', 'a secret agent'],
      ['*tajne* głosowanie', 'тайное голосование', 'a secret ballot'],
      ['w *tajnym* miejscu', 'в тайном месте', 'in a secret place'],
      [
        'dostęp do *tajnych* dokumentów',
        'доступ к секретным документам',
        'access to secret documents',
      ],
    ],
    [
      [
        'Głosowanie w wyborach jest *tajne*: nikt nie widzi, jak głosujesz.',
        'Голосование на выборах тайное: никто не видит, как ты голосуешь.',
        'Voting in elections is secret: nobody sees how you vote.',
      ],
      [
        'Teodor trzyma zapasowy klucz w *tajnym* miejscu, czyli pod wycieraczką.',
        'Теодор держит запасной ключ в тайном месте, то есть под ковриком.',
        'Teodor keeps his spare key in a secret place, namely under the doormat.',
      ],
      [
        'Profesor pisze *tajnym* szyfrem, którego sam rano nie rozumie.',
        'Профессор пишет секретным шифром, который сам утром не понимает.',
        'The professor writes in a secret code that he can’t read himself the next morning.',
      ],
    ],
    [
      ['ściśle *tajne*', 'совершенно секретно', 'top secret'],
      ['*tajny* kod', 'секретный код', 'a secret code'],
    ]
  ),
  normalnie: page(
    [
      'Tak jak zawsze, bez niczego dziwnego.',
      'Как всегда, без странностей.',
      'The way it always is, with nothing strange.',
    ],
    [
      ['zachowuj się *normalnie*', 'веди себя нормально', 'act normal'],
      ['sklepy pracują *normalnie*', 'магазины работают как обычно', 'shops are open as usual'],
      ['*normalnie* bym poszedł', 'в обычное время я бы пошёл', 'normally I’d go'],
      ['oddychaj *normalnie*', 'дыши спокойно, как обычно', 'breathe normally'],
      [
        '*normalnie* dziesięć złotych, dziś pięć',
        'обычно десять злотых, сегодня пять',
        'normally ten zlotys, five today',
      ],
    ],
    [
      [
        'Jutro biuro pracuje *normalnie*, mimo że połowa zespołu jest na urlopie.',
        'Завтра офис работает как обычно, хотя половина команды в отпуске.',
        'The office is open as usual tomorrow, although half the team is on leave.',
      ],
      [
        '*Normalnie* piję jedną kawę, ale dziś mam prezentację i to już trzecia.',
        'Обычно я пью одну чашку кофе, но сегодня у меня презентация, и это уже третья.',
        'I normally have one coffee, but today I have a presentation and this is my third.',
      ],
      [
        'Dzejson próbuje rozmawiać *normalnie*, chociaż klientka siedzi pod suszarką.',
        'Джейсон пытается разговаривать как обычно, хотя клиентка сидит под сушуаром.',
        'Dzejson tries to chat normally although the client is under the dryer.',
      ],
    ],
    [
      ['całkiem *normalnie*', 'совершенно нормально', 'quite normally'],
      ['życie toczy się *normalnie*', 'жизнь идёт своим чередом', 'life goes on as usual'],
    ],
    [
      'На «как дела?» отвечают w porządku или dobrze, а не normalnie.',
      'To “how are you?” Poles answer w porządku or dobrze rather than normalnie.',
    ]
  ),
  gratulacje: page(
    [
      'Słowa radości, kiedy komuś coś się udało.',
      'Слова радости за чужой успех.',
      'Words of joy at somebody’s success.',
    ],
    [
      ['przyjmij moje *gratulacje*', 'прими мои поздравления', 'accept my congratulations'],
      [
        'nie było końca *gratulacjom*',
        'поздравлениям не было конца',
        'there was no end to the congratulations',
      ],
      [
        'zasypać kogoś *gratulacjami*',
        'завалить кого-то поздравлениями',
        'to shower somebody with congratulations',
      ],
      ['mnóstwo *gratulacji*', 'куча поздравлений', 'lots of congratulations'],
      ['dziękuję za *gratulacje*', 'спасибо за поздравления', 'thank you for the congratulations'],
    ],
    [
      [
        '*Gratulacje*, od dziś jesteś kierownikiem tego bałaganu.',
        'Поздравляю, с сегодняшнего дня ты начальник этого бардака.',
        'Congratulations, from today you’re the manager of this mess.',
      ],
      [
        'Po koncercie Bociana przyjmowała *gratulacje* w garderobie.',
        'После концерта Бочана принимала поздравления в гримёрке.',
        'After the concert Bociana received congratulations in her dressing room.',
      ],
      [
        'Dostałem tyle *gratulacji*, że głupio mi było wyjaśniać, że to pomyłka.',
        'Меня так завалили поздравлениями, что было неловко объяснять, что это ошибка.',
        'I got so many congratulations that I was embarrassed to explain it was a mistake.',
      ],
    ],
    [
      ['składać *gratulacje*', 'приносить поздравления', 'to offer congratulations'],
      ['moje *gratulacje*', 'мои поздравления', 'my congratulations'],
    ],
    [
      'С успехом поздравляют словом gratulacje, а с праздником говорят wszystkiego najlepszego.',
      'Use gratulacje for a success; for a birthday or holiday say wszystkiego najlepszego.',
    ]
  ),
  bitwa: page(
    [
      'Duża walka dwóch armii, a w żartach: zacięta walka o coś.',
      'Большое сражение двух войск, а в шутку – любая жаркая схватка.',
      'A big fight between armies; jokingly, any fierce struggle.',
    ],
    [
      ['po *bitwie*', 'после битвы', 'after the battle'],
      ['pole *bitwy*', 'поле битвы', 'a battlefield'],
      ['wygrać *bitwę*', 'выиграть сражение', 'to win a battle'],
      ['*bitwa* na śnieżki', 'снежный бой', 'a snowball fight'],
      ['daty najważniejszych *bitew*', 'даты главных сражений', 'the dates of the main battles'],
    ],
    [
      [
        'Dzieci urządziły *bitwę* na poduszki i przegrała lampa.',
        'Дети устроили подушечный бой, и проиграла лампа.',
        'The children had a pillow fight and the lamp lost.',
      ],
      [
        'W muzeum można zobaczyć makietę tej słynnej *bitwy*.',
        'В музее можно увидеть макет этой знаменитой битвы.',
        'The museum has a model of that famous battle.',
      ],
      [
        'Po lepieniu pierogów kuchnia wygląda jak pole *bitwy*.',
        'После лепки вареников кухня выглядит как поле боя.',
        'After a dumpling session the kitchen looks like a battlefield.',
      ],
    ],
    [
      ['*bitwa* morska', 'морское сражение', 'a naval battle'],
      ['stoczyć *bitwę*', 'дать сражение', 'to fight a battle'],
    ],
    [
      'Битва где-то – pod и творительный: bitwa pod Grunwaldem.',
      'A battle is named with pod and the instrumental: bitwa pod Grunwaldem.',
    ]
  ),
  konkretny: page(
    [
      'Dokładnie ten jeden, bez ogólników.',
      'Именно этот, определённый, без общих слов.',
      'This exact one, with no vague talk.',
    ],
    [
      ['*konkretny* plan', 'конкретный план', 'a concrete plan'],
      ['*konkretna* odpowiedź', 'конкретный ответ', 'a definite answer'],
      ['bez *konkretnego* powodu', 'без особой причины', 'for no particular reason'],
      [
        'kilka *konkretnych* przykładów',
        'несколько конкретных примеров',
        'a few specific examples',
      ],
      ['w *konkretnym* celu', 'с определённой целью', 'for a specific purpose'],
    ],
    [
      [
        'Czy szuka pani czegoś *konkretnego*?',
        'Вы ищете что-то конкретное?',
        'Are you looking for anything in particular?',
      ],
      [
        'Teodor lubi *konkretne* pytania, na przykład ile śrubek i jakich.',
        'Теодор любит конкретные вопросы, например сколько винтиков и каких.',
        'Teodor likes specific questions, such as how many screws and which.',
      ],
      [
        'Na zebraniu było dużo słów i ani jednej *konkretnej* decyzji.',
        'На собрании было много слов и ни одного конкретного решения.',
        'The meeting had lots of words and not one concrete decision.',
      ],
    ],
    [
      ['*konkretny* człowiek', 'деловой человек', 'a no-nonsense person'],
      [
        'przejść do *konkretnych* działań',
        'перейти к конкретным действиям',
        'to get down to concrete action',
      ],
    ]
  ),
  producent: page(
    [
      'Firma, która coś robi na sprzedaż, albo ktoś, kto daje pieniądze na film.',
      'Тот, кто выпускает товар на продажу, или продюсер фильма.',
      'A company that makes goods for sale, or a film producer.',
    ],
    [
      ['*producent* mebli', 'производитель мебели', 'a furniture maker'],
      ['zalecenia *producenta*', 'рекомендации производителя', 'the manufacturer’s advice'],
      ['napisać do *producenta*', 'написать производителю', 'to write to the manufacturer'],
      ['*producenci* samochodów', 'производители автомобилей', 'car makers'],
      ['umowa z *producentem*', 'договор с производителем', 'a contract with the maker'],
    ],
    [
      [
        'Zgodnie z instrukcją *producenta* filtr trzeba wymieniać co miesiąc.',
        'По инструкции производителя фильтр нужно менять каждый месяц.',
        'According to the maker’s instructions the filter should be changed monthly.',
      ],
      [
        '*Producent* filmu szuka statystów, którzy umieją stać w deszczu.',
        'Продюсер фильма ищет статистов, которые умеют стоять под дождём.',
        'The film’s producer is looking for extras who can stand in the rain.',
      ],
      [
        'Polscy *producenci* jabłek sprzedają owoce do wielu krajów.',
        'Польские производители яблок продают фрукты во многие страны.',
        'Polish apple growers sell fruit to many countries.',
      ],
    ],
    [
      ['*producent* żywności', 'производитель продуктов питания', 'a food producer'],
      ['prosto od *producenta*', 'напрямую от производителя', 'straight from the maker'],
    ]
  ),
  deszcz: page(
    [
      'Woda, która spada kroplami z chmur.',
      'Вода, которая падает каплями из туч.',
      'Water falling in drops from the clouds.',
    ],
    [
      ['pada *deszcz*', 'идёт дождь', 'it’s raining'],
      ['krople *deszczu*', 'капли дождя', 'raindrops'],
      ['schować się przed *deszczem*', 'спрятаться от дождя', 'to take shelter from the rain'],
      ['po ulewnych *deszczach*', 'после ливней', 'after heavy rains'],
    ],
    [
      [
        'Przez *deszcz* odwołali koncert w parku.',
        'Из-за дождя отменили концерт в парке.',
        'The concert in the park was called off because of the rain.',
      ],
      [
        'Po *deszczu* pachnie ziemią i mokrym psem.',
        'После дождя пахнет землёй и мокрой собакой.',
        'After the rain it smells of earth and wet dog.',
      ],
      [
        'W ostatniej chwili zdjęliśmy pranie przed *deszczem*.',
        'Мы в последний момент сняли бельё до дождя.',
        'We got the washing in just before the rain.',
      ],
    ],
    [
      ['ulewny *deszcz*', 'проливной дождь', 'pouring rain'],
      ['z *deszczu* pod rynnę', 'из огня да в полымя', 'out of the frying pan into the fire'],
    ],
    [
      '«Идёт дождь» – pada deszcz: дождь по-польски не «ходит».',
      'Polish rain “falls”: pada deszcz.',
    ]
  ),
  współpracować: page(
    [
      'Robić coś razem z kimś, żeby osiągnąć wspólny cel.',
      'Делать общее дело вместе с кем-то.',
      'To do something with somebody towards a shared aim.',
    ],
    [
      ['*współpracować* z firmą', 'сотрудничать с фирмой', 'to work with a company'],
      [
        'dobrze nam się *współpracowało*',
        'нам хорошо работалось вместе',
        'we worked well together',
      ],
      [
        '*współpracujemy* od roku',
        'мы сотрудничаем уже год',
        'we’ve been working together for a year',
      ],
      ['pacjent nie *współpracuje*', 'пациент не идёт навстречу', 'the patient isn’t cooperating'],
      ['*współpracuj* ze mną', 'помоги мне, не упирайся', 'work with me here'],
    ],
    [
      [
        'Karolina *współpracuje* z lokalną gazetą i pisze o koncertach.',
        'Каролина сотрудничает с местной газетой и пишет о концертах.',
        'Karolina works with a local paper and writes about concerts.',
      ],
      [
        'Oba urzędy *współpracują*, więc nie trzeba nosić dokumentu do obu.',
        'Оба учреждения взаимодействуют, так что носить документ в оба не нужно.',
        'The two offices work together, so you don’t have to take the document to both.',
      ],
      [
        'Przy ubieraniu dziecko *współpracowało* jak ugotowany makaron.',
        'Во время одевания ребёнок помогал не больше, чем варёная макаронина.',
        'While being dressed the child was as cooperative as cooked spaghetti.',
      ],
    ],
    [
      ['ściśle *współpracować*', 'тесно сотрудничать', 'to work closely together'],
      ['chętnie *współpracować*', 'охотно сотрудничать', 'to cooperate willingly'],
    ]
  ),
  niemal: page(
    [
      'Prawie: brakuje bardzo niewiele.',
      'До полного или целого не хватает самой малости.',
      'Very close to it, with only a little missing.',
    ],
    [
      ['*niemal* wszyscy', 'почти все', 'almost everybody'],
      ['*niemal* codziennie', 'чуть ли не каждый день', 'nearly every day'],
      ['*niemal* zapomniałem', 'я чуть не забыл', 'I almost forgot'],
      ['*niemal* za darmo', 'почти даром', 'almost for nothing'],
      ['czekać *niemal* godzinę', 'ждать почти час', 'to wait nearly an hour'],
    ],
    [
      [
        'Mieszkam w tym bloku od *niemal* dziesięciu lat.',
        'Я живу в этом доме почти десять лет.',
        'I’ve lived in this block for nearly ten years.',
      ],
      [
        'Szarlotka *niemal* codziennie przynosi do pracy coś słodkiego.',
        'Шарлотка чуть ли не каждый день приносит на работу что-нибудь сладкое.',
        'Szarlotka brings something sweet to work almost every day.',
      ],
      [
        'Paczka była *niemal* tak duża jak kurier.',
        'Посылка была почти с курьера ростом.',
        'The parcel was almost as big as the courier.',
      ],
    ],
    [
      ['*niemal* zawsze', 'почти всегда', 'almost always'],
      ['*niemal* nikt', 'почти никто', 'hardly anybody'],
    ],
    [
      'Niemal – это «почти», а «немало» пишется niemało, с ł.',
      'Niemal means “almost”; “quite a lot” is niemało, with ł.',
    ]
  ),
  plaża: page(
    [
      'Piasek albo kamienie nad wodą, gdzie się leży i kąpie.',
      'Песок или камни у воды, где загорают и купаются.',
      'Sand or stones by the water, for lying and bathing.',
    ],
    [
      ['iść na *plażę*', 'идти на пляж', 'to go to the beach'],
      ['piasek z *plaży*', 'песок с пляжа', 'sand from the beach'],
      ['spacer *plażą*', 'прогулка по пляжу', 'a walk along the beach'],
      ['*plaże* Bałtyku', 'пляжи Балтики', 'the Baltic beaches'],
    ],
    [
      [
        'Rano *plaża* jest pusta, a o jedenastej nie ma gdzie położyć klapka.',
        'Утром пляж пуст, а в одиннадцать шлёпанец положить некуда.',
        'In the morning the beach is empty, and by eleven there’s nowhere to put down a flip-flop.',
      ],
      [
        'Po sezonie lubimy długie spacery *plażą*.',
        'После сезона мы любим долго гулять по пляжу.',
        'Out of season we like long walks along the beach.',
      ],
      [
        'Czy na tej *plaży* jest ratownik?',
        'На этом пляже есть спасатель?',
        'Is there a lifeguard on this beach?',
      ],
    ],
    [
      ['*plaża* strzeżona', 'охраняемый пляж', 'a beach with lifeguards'],
      ['piaszczysta *plaża*', 'песчаный пляж', 'a sandy beach'],
    ],
    [
      '«Пляж» по-польски женского рода: ta plaża, na plaży.',
      'In Polish the word is feminine: ta plaża.',
    ]
  ),
  dziura: page(
    [
      'Puste miejsce, przez które można zajrzeć albo do którego można wpaść.',
      'Пустое место, куда можно заглянуть или провалиться.',
      'An empty spot you can peep through or fall into.',
    ],
    [
      ['wpaść do *dziury*', 'провалиться в яму', 'to fall into a hole'],
      ['auto utknęło w *dziurze*', 'машина застряла в яме', 'the car got stuck in a pothole'],
      ['pełno *dziur* w jezdni', 'вся дорога в выбоинах', 'a road full of potholes'],
      ['przez *dziurę* w płocie', 'через дыру в заборе', 'through a hole in the fence'],
    ],
    [
      [
        'Droga na działkę ma tyle *dziur*, że jajka dojeżdżają jako jajecznica.',
        'На дороге к даче столько ям, что яйца приезжают в виде болтуньи.',
        'The road to the allotment has so many potholes that the eggs arrive scrambled.',
      ],
      [
        'Przez *dziurę* w płocie przychodzą do nas jeże z całej ulicy.',
        'Через дыру в заборе к нам ходят ежи со всей улицы.',
        'Hedgehogs from the whole street visit us through a hole in the fence.',
      ],
      [
        'Dentysta znalazł małą *dziurę* i od razu ją zaplombował.',
        'Стоматолог нашёл маленькую дырочку и сразу поставил пломбу.',
        'The dentist found a small cavity and filled it straight away.',
      ],
    ],
    [
      ['*dziura* w budżecie', 'дыра в бюджете', 'a hole in the budget'],
      ['szukać *dziury* w całym', 'придираться на пустом месте', 'to nitpick'],
    ],
    ['Кариес в разговоре – тоже dziura: mam dziurę w zębie.', 'A cavity in a tooth is also dziura.']
  ),
  torba: page(
    [
      'Coś z materiału albo papieru, w czym nosi się rzeczy.',
      'То, в чём носят вещи, в руке или на плече.',
      'What you carry things in, by hand or on your shoulder.',
    ],
    [
      ['*torba* na zakupy', 'хозяйственная сумка', 'a shopping bag'],
      ['nie mam *toreb*', 'у меня нет пакетов', 'I haven’t got any bags'],
      ['schować do *torby*', 'убрать в сумку', 'to put away in a bag'],
      ['z ciężką *torbą*', 'с тяжёлой сумкой', 'with a heavy bag'],
      ['klucze są w *torbie*', 'ключи в сумке', 'the keys are in the bag'],
    ],
    [
      [
        'Czy chce pani *torbę*? Jest płatna.',
        'Вам нужен пакет? Он платный.',
        'Would you like a bag? There’s a charge.',
      ],
      [
        'Lekarz przyjechał z czarną *torbą*, jak w starym filmie.',
        'Врач приехал с чёрным саквояжем, как в старом кино.',
        'The doctor arrived with a black bag, like in an old film.',
      ],
      [
        'Pod zlewem mieszka *torba*, a w niej dwadzieścia innych toreb.',
        'Под раковиной живёт пакет, а в нём двадцать других пакетов.',
        'Under the sink lives a bag with twenty other bags inside it.',
      ],
    ],
    [
      ['*torba* podróżna', 'дорожная сумка', 'a travel bag'],
      ['papierowa *torba*', 'бумажный пакет', 'a paper bag'],
    ],
    [
      'Пакет из магазина – torba или reklamówka, а pakiet – это «набор услуг».',
      'A carrier bag is torba or reklamówka; pakiet is a package of services.',
    ]
  ),
  waga: page(
    [
      'To, ile coś waży, albo przyrząd do ważenia.',
      'Сколько что-то весит, а ещё прибор для взвешивания.',
      'How heavy something is, or the device that measures it.',
    ],
    [
      ['kontrola *wagi* bagażu', 'проверка веса багажа', 'a baggage weight check'],
      ['kupować na *wagę*', 'покупать на развес', 'to buy by weight'],
      ['położyć na *wadze*', 'положить на весы', 'to put on the scales'],
      ['*waga* paczki', 'вес посылки', 'the weight of a parcel'],
      ['sprawa wielkiej *wagi*', 'дело большой важности', 'a matter of great importance'],
    ],
    [
      [
        'Cukierki na *wagę* znikają szybciej niż te w paczkach.',
        'Конфеты на развес исчезают быстрее, чем в пачках.',
        'Loose sweets vanish faster than packaged ones.',
      ],
      [
        'Teodor nie przywiązuje *wagi* do ubrań, za to do śrubek – ogromną.',
        'Теодор не придаёт значения одежде, зато винтикам – огромное.',
        'Teodor attaches no importance to clothes, but enormous importance to screws.',
      ],
      [
        'Proszę postawić paczkę na *wadze*.',
        'Поставьте посылку на весы.',
        'Please put the parcel on the scales.',
      ],
    ],
    [
      ['na *wagę* złota', 'на вес золота', 'worth its weight in gold'],
      ['przywiązywać *wagę* do czegoś', 'придавать значение', 'to attach importance to something'],
    ],
    [
      'Waga – это и «вес», и «весы», и даже «важность»: przywiązywać wagę.',
      'Waga is weight, scales and even importance.',
    ]
  ),
  drobny: page(
    [
      'Mały albo mało ważny. A „drobne” to też monety.',
      'Маленький или неважный. А drobne – это ещё и мелочь, монеты.',
      'Small or unimportant. Drobne also means small change.',
    ],
    [
      ['*drobny* piasek', 'мелкий песок', 'fine sand'],
      ['*drobna* sprawa', 'пустяковое дело', 'a minor matter'],
      ['*drobne* naprawy', 'мелкий ремонт', 'minor repairs'],
      ['nie widzę *drobnego* druku', 'я не вижу мелкий шрифт', 'I can’t see the small print'],
      ['nie mam *drobnych*', 'у меня нет мелочи', 'I have no small change'],
    ],
    [
      [
        'Czy może mi pan rozmienić? Nie mam *drobnych* na wózek.',
        'Не разменяете? У меня нет мелочи для тележки.',
        'Could you change this for me? I haven’t got a coin for the trolley.',
      ],
      [
        'Umowę warto przeczytać, zwłaszcza to, co napisano *drobnym* drukiem.',
        'Договор стоит прочитать, особенно то, что написано мелким шрифтом.',
        'It’s worth reading a contract, especially the small print.',
      ],
      [
        'Mamy do omówienia jedną *drobną* sprawę, więc zarezerwowałam trzy godziny.',
        'Нам нужно обсудить один пустяк, так что я забронировала три часа.',
        'We have one minor matter to discuss, so I’ve booked three hours.',
      ],
    ],
    [
      ['*drobne* zakupy', 'мелкие покупки', 'a few bits of shopping'],
      ['*drobna* przysługa', 'маленькая услуга', 'a small favour'],
    ],
    [
      '«Мелкая тарелка» – płytki talerz, а drobny – о мелких крупинках, деталях и делах.',
      'A shallow plate is płytki talerz; drobny is for small grains, details and matters.',
    ]
  ),
  opowieść: page(
    [
      'To, co ktoś opowiada: długa i ciekawa historia.',
      'Рассказанная история, обычно длинная и увлекательная.',
      'A story somebody tells, usually long and gripping.',
    ],
    [
      ['długa *opowieść*', 'длинная история', 'a long tale'],
      ['słuchać *opowieści*', 'слушать истории', 'to listen to stories'],
      [
        'zabawiać gości *opowieściami*',
        'развлекать гостей историями',
        'to entertain guests with stories',
      ],
      ['zbiór *opowieści* z podróży', 'сборник дорожных историй', 'a collection of travel tales'],
    ],
    [
      [
        'Przy ognisku wszyscy czekali na straszne *opowieści*, a usłyszeli o podatkach.',
        'У костра все ждали страшных историй, а услышали про налоги.',
        'Round the campfire everybody expected scary stories and heard about taxes.',
      ],
      [
        'Ta książka to *opowieść* o przyjaźni z czasów studiów.',
        'Эта книга – история о студенческой дружбе.',
        'The book is a story about a friendship from student days.',
      ],
      [
        'Profesor zaczął *opowieść* w poniedziałek i obiecuje koniec przed świętami.',
        'Профессор начал рассказ в понедельник и обещает закончить до праздников.',
        'The professor began his tale on Monday and promises to finish before the holidays.',
      ],
    ],
    [
      ['*opowieść* wigilijna', 'рождественская история', 'a Christmas tale'],
      ['snuć *opowieść*', 'вести рассказ', 'to spin a tale'],
    ]
  ),
  wewnątrz: page(
    [
      'W środku, a nie na zewnątrz. Brzmi trochę bardziej oficjalnie.',
      'Внутри, а не снаружи; звучит чуть официальнее, чем w środku.',
      'Inside, not outside; a little more formal than w środku.',
    ],
    [
      ['*wewnątrz* budynku', 'внутри здания', 'inside the building'],
      ['otwierać się do *wewnątrz*', 'открываться внутрь', 'to open inwards'],
      ['zamknięte od *wewnątrz*', 'заперто изнутри', 'locked from the inside'],
      ['spory *wewnątrz* firmy', 'споры внутри фирмы', 'disputes within the company'],
    ],
    [
      [
        'Drzwi balkonowe otwierają się do *wewnątrz*.',
        'Балконная дверь открывается внутрь.',
        'The balcony door opens inwards.',
      ],
      [
        '*Wewnątrz* muzeum nie wolno robić zdjęć z lampą.',
        'Внутри музея нельзя фотографировать со вспышкой.',
        'Flash photography isn’t allowed inside the museum.',
      ],
      [
        'Kotlet był złoty z wierzchu i zimny *wewnątrz*.',
        'Котлета была золотистая снаружи и холодная внутри.',
        'The cutlet was golden on the outside and cold inside.',
      ],
    ],
    [
      ['od *wewnątrz*', 'изнутри', 'from the inside'],
      ['do *wewnątrz*', 'внутрь', 'inwards'],
    ],
    [
      'С существительным – родительный без предлога: wewnątrz domu.',
      'Before a noun it takes the genitive with no preposition: wewnątrz domu.',
    ]
  ),
  prokurator: page(
    [
      'Prawnik, który w imieniu państwa oskarża przed sądem.',
      'Юрист, который от имени государства обвиняет в суде.',
      'A lawyer who brings charges in court for the state.',
    ],
    [
      ['decyzja *prokuratora*', 'решение прокурора', 'the prosecutor’s decision'],
      ['powiedzieć *prokuratorowi*', 'сказать прокурору', 'to tell the prosecutor'],
      ['rozmowa z *prokuratorem*', 'разговор с прокурором', 'a talk with the prosecutor'],
      [
        '*prokuratorzy* badają sprawę',
        'прокуроры изучают дело',
        'the prosecutors are looking into the case',
      ],
    ],
    [
      [
        '*Prokurator* zażądał dla oskarżonego kary grzywny.',
        'Прокурор потребовал для обвиняемого штраф.',
        'The prosecutor asked for the accused to be fined.',
      ],
      [
        'Dziennikarze czekali przed sądem na *prokuratora*.',
        'Журналисты ждали прокурора у здания суда.',
        'Journalists were waiting for the prosecutor outside the court.',
      ],
      [
        'Siostra skończyła prawo i chce zostać *prokuratorem*.',
        'Сестра окончила юрфак и хочет стать прокурором.',
        'My sister has a law degree and wants to be a prosecutor.',
      ],
    ],
    [
      ['*prokurator* generalny', 'генеральный прокурор', 'the prosecutor general'],
      ['zastępca *prokuratora*', 'заместитель прокурора', 'the deputy prosecutor'],
    ]
  ),
  tona: page(
    [
      'Tysiąc kilogramów, a w rozmowie po prostu bardzo dużo.',
      'Тысяча килограммов, а в разговоре – просто уйма.',
      'A thousand kilograms; in everyday talk, simply loads.',
    ],
    [
      ['jedna *tona*', 'одна тонна', 'one tonne'],
      ['dwie *tony* węgla', 'две тонны угля', 'two tonnes of coal'],
      ['pięć *ton* piasku', 'пять тонн песка', 'five tonnes of sand'],
      ['*tona* prania', 'гора стирки', 'a mountain of washing'],
      ['liczyć w *tonach*', 'считать в тоннах', 'to count in tonnes'],
    ],
    [
      [
        'Ta ciężarówka może przewieźć dwadzieścia *ton* towaru.',
        'Этот грузовик может перевезти двадцать тонн груза.',
        'This lorry can carry twenty tonnes of goods.',
      ],
      [
        'Po świętach zostało nam pół *tony* sałatki.',
        'После праздников у нас осталось полтонны салата.',
        'We had half a tonne of salad left after the holidays.',
      ],
      [
        'Profesor przyniósł *tonę* książek i ani jednego długopisu.',
        'Профессор принёс тонну книг и ни одной ручки.',
        'The professor brought a ton of books and not a single pen.',
      ],
    ],
    [
      ['*tona* węgla', 'тонна угля', 'a tonne of coal'],
      ['całe *tony*', 'целые тонны', 'tons and tons'],
    ],
    [
      '«Тон» голоса – ton, мужского рода, а tona – это «тонна».',
      'A tone of voice is ton; tona is a tonne.',
    ]
  ),
  konieczny: page(
    [
      'Taki, bez którego się nie da.',
      'Такой, без которого никак.',
      'Something you can’t do without.',
    ],
    [
      ['jeśli to *konieczne*', 'если это необходимо', 'if it’s necessary'],
      ['*konieczna* naprawa', 'необходимый ремонт', 'a necessary repair'],
      ['*konieczny* warunek', 'необходимое условие', 'a necessary condition'],
      ['podjąć *konieczne* kroki', 'принять необходимые меры', 'to take the necessary steps'],
      ['lista *koniecznych* zakupów', 'список необходимых покупок', 'a list of essential shopping'],
    ],
    [
      [
        'Przed remontem *konieczna* jest zgoda spółdzielni.',
        'Перед ремонтом необходимо согласие кооператива.',
        'You need the housing co-op’s consent before renovating.',
      ],
      [
        'Nie dzwoń do mnie w nocy, chyba że to *konieczne*.',
        'Не звони мне ночью без крайней необходимости.',
        'Don’t ring me at night unless you have to.',
      ],
      [
        'Rezerwacja nie jest *konieczna*, ale w piątki warto ją zrobić.',
        'Бронировать не обязательно, но по пятницам стоит.',
        'Booking isn’t essential, but on Fridays it’s a good idea.',
      ],
    ],
    [
      ['absolutnie *konieczny*', 'совершенно необходимый', 'absolutely necessary'],
      ['uznać za *konieczne*', 'счесть необходимым', 'to consider necessary'],
    ],
    [
      '«Конечный» – końcowy или ostateczny, а konieczny значит «необходимый».',
      'Konieczny means “necessary”, not “final”.',
    ]
  ),
  palić: page(
    [
      'Niszczyć ogniem, a o człowieku: wdychać dym z papierosa.',
      'Жечь огнём, а о человеке – курить.',
      'To burn with fire; of a person, to smoke.',
    ],
    [
      ['*palić* w piecu', 'топить печь', 'to fire the stove'],
      ['czy pan *pali*?', 'вы курите?', 'do you smoke?'],
      ['*paliła* przez wiele lat', 'она курила много лет', 'she smoked for years'],
      ['słońce *pali*', 'солнце палит', 'the sun is scorching'],
      ['nie *pal* śmieci', 'не жги мусор', 'don’t burn rubbish'],
    ],
    [
      [
        'Przepraszam, tu się nie *pali*.',
        'Извините, здесь не курят.',
        'Excuse me, there’s no smoking here.',
      ],
      [
        'W zimowe wieczory dziadek *pali* w kominku i udaje, że to ciężka praca.',
        'Зимними вечерами дедушка топит камин и делает вид, что это тяжёлый труд.',
        'On winter evenings Grandpa lights the fire and pretends it’s hard work.',
      ],
      [
        'Ktoś zostawił w piwnicy światło i *paliło* się przez cały tydzień.',
        'Кто-то оставил в подвале свет, и он горел целую неделю.',
        'Somebody left the light on in the cellar and it burned all week.',
      ],
    ],
    [
      ['*palić* papierosy', 'курить сигареты', 'to smoke cigarettes'],
      ['*palić* się ze wstydu', 'сгорать от стыда', 'to burn with shame'],
    ],
    [
      '«Курить» – это palić, а kurzyć значит «пылить».',
      '“To smoke” is palić; kurzyć means to raise dust.',
    ]
  ),
  mila: page(
    [
      'Angielska i morska miara długości, ponad półtora kilometra.',
      'Английская и морская мера длины, больше полутора километров.',
      'An English and nautical measure of distance, over one and a half kilometres.',
    ],
    [
      ['jedna *mila*', 'одна миля', 'one mile'],
      ['dwie *mile* od brzegu', 'в двух милях от берега', 'two miles off the shore'],
      ['ciągnąć się *milami*', 'тянуться на многие мили', 'to stretch for miles'],
      ['o *milę* dalej', 'на милю дальше', 'a mile further on'],
      ['liczyć w *milach*', 'считать в милях', 'to count in miles'],
    ],
    [
      [
        'Statek stał trzy *mile* od portu i czekał na lepszą pogodę.',
        'Корабль стоял в трёх милях от порта и ждал погоды получше.',
        'The ship lay three miles from port, waiting for better weather.',
      ],
      [
        'Przed wyjazdem Teodor przeliczył wszystkie *mile* na kilometry.',
        'Перед поездкой Теодор перевёл все мили в километры.',
        'Before the trip Teodor converted all the miles into kilometres.',
      ],
      [
        'Moje dzieci wyczują czekoladę na *milę*.',
        'Мои дети чуют шоколад за версту.',
        'My children can smell chocolate a mile off.',
      ],
    ],
    [
      ['*mila* morska', 'морская миля', 'a nautical mile'],
      ['na *milę*', 'за версту', 'a mile off'],
    ],
    [
      'Не путай: mila – «миля», а miła, с ł, – «милая».',
      'Mila is a mile; miła, with ł, means “nice” about a woman.',
    ]
  ),
  potężny: page(
    [
      'Bardzo silny albo bardzo duży.',
      'Очень сильный или очень большой.',
      'Very strong or very big.',
    ],
    [
      ['*potężny* głos', 'мощный голос', 'a powerful voice'],
      ['*potężna* firma', 'могущественная фирма', 'a mighty company'],
      ['za *potężnym* biurkiem', 'за громадным столом', 'behind a huge desk'],
      ['z *potężną* siłą', 'с огромной силой', 'with enormous force'],
    ],
    [
      [
        'Bociana ma tak *potężny* głos, że w operze wyłączają jej mikrofon.',
        'У Бочаны такой мощный голос, что в опере ей выключают микрофон.',
        'Bociana’s voice is so powerful that at the opera they switch her microphone off.',
      ],
      [
        'Przed ratuszem rośnie *potężny*, bardzo stary dąb.',
        'Перед ратушей растёт могучий, очень старый дуб.',
        'A mighty, very old oak grows in front of the town hall.',
      ],
      [
        'Po dwóch zmianach czuję *potężne* zmęczenie i mam ochotę tylko na zupę.',
        'После двух смен наваливается страшная усталость, и хочется только супа.',
        'After two shifts I’m hit by huge tiredness and only want soup.',
      ],
    ],
    [
      ['*potężna* dawka', 'огромная доза', 'a massive dose'],
      ['*potężny* cios', 'мощный удар', 'a mighty blow'],
    ]
  ),
  spodnie: page(
    [
      'Ubranie z dwiema nogawkami. Słowo ma tylko liczbę mnogą.',
      'Одежда с двумя штанинами; слово только во множественном числе.',
      'Clothing with two legs; the word is always plural.',
    ],
    [
      ['nowe *spodnie*', 'новые брюки', 'new trousers'],
      ['para *spodni*', 'пара брюк', 'a pair of trousers'],
      ['plama na *spodniach*', 'пятно на брюках', 'a stain on the trousers'],
      ['z czarnymi *spodniami*', 'с чёрными брюками', 'with black trousers'],
      ['nie ufam tym *spodniom*', 'не доверяю я этим штанам', 'I don’t trust these trousers'],
    ],
    [
      [
        'Czy mogę przymierzyć te *spodnie* w większym rozmiarze?',
        'Можно примерить эти брюки на размер больше?',
        'May I try these trousers on in a bigger size?',
      ],
      [
        'Usiadłem na świeżo pomalowanej ławce i teraz mam *spodnie* w paski.',
        'Я сел на свежевыкрашенную скамейку, и теперь у меня брюки в полоску.',
        'I sat on a freshly painted bench and now my trousers are striped.',
      ],
      [
        'Dzejson nosi *spodnie* z tyloma kieszeniami, że nożyczek szuka pół godziny.',
        'Джейсон носит штаны с таким количеством карманов, что ножницы ищет по полчаса.',
        'Dzejson wears trousers with so many pockets that it takes him half an hour to find his scissors.',
      ],
    ],
    [
      ['*spodnie* od dresu', 'спортивные штаны', 'tracksuit bottoms'],
      ['krótkie *spodnie*', 'шорты', 'shorts'],
    ],
    [
      '«Одни брюки» – jedne spodnie, а не jeden.',
      '“One pair of trousers” is jedne spodnie, not jeden.',
    ]
  ),
};
