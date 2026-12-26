import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  wąż: page(
    [
      'Długie zwierzę bez nóg albo długa gumowa rura do wody.',
      'Длинное животное без ног, а ещё длинный резиновый шланг для воды.',
      'A long animal with no legs, or a long rubber pipe for water.',
    ],
    [
      ['*wąż* ogrodowy', 'садовый шланг', 'a garden hose'],
      ['boję się *węży*', 'я боюсь змей', 'I’m afraid of snakes'],
      ['ukąszenie *węża*', 'укус змеи', 'a snake bite'],
      ['podlewać *wężem*', 'поливать из шланга', 'to water with a hose'],
    ],
    [
      [
        'W tym lesie żyją *węże*, więc patrz pod nogi.',
        'В этом лесу водятся змеи, так что смотри под ноги.',
        'There are snakes in this wood, so watch where you step.',
      ],
      [
        'Proszę nie przejeżdżać samochodem po *wężu*.',
        'Пожалуйста, не переезжайте шланг машиной.',
        'Please don’t drive over the hose.',
      ],
      [
        'Pan Rudek oglądał film o *wężu* i zasnął, zanim ten zdążył zasyczeć.',
        'Рудек смотрел фильм о змее и заснул раньше, чем она успела зашипеть.',
        'Rudek was watching a film about a snake and dozed off before it had time to hiss.',
      ],
    ],
    [
      ['jadowity *wąż*', 'ядовитая змея', 'a venomous snake'],
      ['*wąż* strażacki', 'пожарный шланг', 'a fire hose'],
    ],
    [
      'По-польски «змея» и «шланг» – одно слово: wąż. А żmija – это именно гадюка.',
      'Wąż is both a snake and a hose. A viper is a żmija.',
    ]
  ),
  euro: page(
    [
      'Pieniądz wielu krajów Europy. W Polsce płaci się złotymi.',
      'Деньги многих стран Европы. В Польше расплачиваются злотыми, а не евро.',
      'The money of many European countries. In Poland people pay in zlotys.',
    ],
    [
      ['jedno *euro*', 'один евро', 'one euro'],
      ['dwadzieścia *euro*', 'двадцать евро', 'twenty euros'],
      ['płacić w *euro*', 'платить в евро', 'to pay in euros'],
      ['kurs *euro*', 'курс евро', 'the euro exchange rate'],
    ],
    [
      [
        'Czy można tu zapłacić w *euro*, czy tylko kartą w złotych?',
        'Здесь можно заплатить в евро или только картой в злотых?',
        'Can I pay in euros here, or only by card in zlotys?',
      ],
      [
        'Za sto *euro* dostałem w kantorze mniej, niż liczyłem.',
        'За сто евро мне дали в обменнике меньше, чем я рассчитывал.',
        'I got less for a hundred euros at the exchange office than I had expected.',
      ],
      [
        'Teodor znalazł w starym płaszczu pięć *euro* i od razu wpisał je do budżetu.',
        'Теодор нашёл в старом пальто пять евро и сразу внёс их в бюджет.',
        'Teodor found five euros in an old coat and entered them into his budget at once.',
      ],
    ],
    [
      ['wymienić *euro*', 'поменять евро', 'to change euros'],
      ['konto w *euro*', 'счёт в евро', 'a euro account'],
    ],
    [
      'Евро по-польски среднего рода и не склоняется: jedno euro, dwa euro, pięć euro.',
      'Euro is neuter in Polish and never changes: jedno euro, dwa euro, pięć euro.',
    ]
  ),
  niewolnik: page(
    [
      'Człowiek, który należy do innego i nie jest wolny. Też ktoś, kto nie umie bez czegoś żyć.',
      'Человек, который принадлежит другому и не свободен. Ещё тот, кто не может жить без чего-то.',
      'A person owned by another and not free. Also somebody who can’t do without something.',
    ],
    [
      ['handel *niewolnikami*', 'торговля рабами', 'the slave trade'],
      ['los *niewolnika*', 'участь раба', 'the fate of a slave'],
      ['*niewolnicy* w dawnym Rzymie', 'рабы в Древнем Риме', 'slaves in ancient Rome'],
      [
        'nie bądź *niewolnikiem* telefonu',
        'не будь рабом телефона',
        'don’t be a slave to your phone',
      ],
    ],
    [
      [
        'Na wykładzie mówiono o tym, jak żyli *niewolnicy* na plantacjach.',
        'На лекции говорили о том, как жили рабы на плантациях.',
        'The lecture was about how slaves lived on the plantations.',
      ],
      [
        'Profesor jest *niewolnikiem* swoich przyzwyczajeń: herbata o piątej, nawet w pociągu.',
        'Профессор – раб своих привычек: чай в пять, даже в поезде.',
        'The professor is a slave to his habits: tea at five, even on a train.',
      ],
      [
        'Ta książka to historia *niewolnika*, który nauczył się potajemnie czytać.',
        'Эта книга – история раба, который тайком научился читать.',
        'This book is the story of a slave who secretly learnt to read.',
      ],
    ],
    [
      ['uwolnić *niewolników*', 'освободить рабов', 'to free the slaves'],
      ['*niewolnik* mody', 'раб моды', 'a slave to fashion'],
    ]
  ),
  tabletka: page(
    [
      'Mały, twardy lek, który się połyka i popija wodą.',
      'Маленькое твёрдое лекарство, которое глотают и запивают водой.',
      'A small hard piece of medicine that you swallow with water.',
    ],
    [
      ['*tabletka* na gardło', 'таблетка от горла', 'a throat lozenge'],
      ['opakowanie *tabletek*', 'упаковка таблеток', 'a pack of tablets'],
      ['popić *tabletkę* wodą', 'запить таблетку водой', 'to wash a tablet down with water'],
      ['*tabletki* do zmywarki', 'таблетки для посудомойки', 'dishwasher tablets'],
    ],
    [
      [
        'Proszę nie łączyć tych *tabletek* z sokiem grejpfrutowym.',
        'Пожалуйста, не запивайте эти таблетки грейпфрутовым соком.',
        'Please don’t take these tablets with grapefruit juice.',
      ],
      [
        'Zapominam, czy wziąłem *tabletkę*, więc kupiłem pudełko z przegródką na każdy dzień tygodnia.',
        'Я забываю, принял ли таблетку, поэтому купил коробочку с отделением на каждый день недели.',
        'I forget whether I’ve taken my tablet, so I bought a box with a compartment for each day of the week.',
      ],
      [
        'Ta *tabletka* jest gorzka, lepiej jej nie gryźć.',
        'Эта таблетка горькая, лучше её не разжёвывать.',
        'This tablet is bitter, so better not chew it.',
      ],
    ],
    [
      ['brać *tabletki*', 'принимать таблетки', 'to take pills'],
      ['*tabletka* przeciwbólowa', 'обезболивающая таблетка', 'a painkiller'],
    ],
    [
      '«Принимать таблетки» по-польски brać tabletki или zażywać. «Пить таблетки» не говорят.',
      'You take pills with brać: brać tabletki. Poles don’t say “drink” them.',
    ]
  ),
  zastępca: page(
    [
      'Ktoś, kto robi czyjąś pracę, kiedy tej osoby nie ma.',
      'Тот, кто выполняет чужие обязанности, когда этого человека нет.',
      'Somebody who does another person’s job when that person is away.',
    ],
    [
      ['*zastępca* dyrektora', 'заместитель директора', 'the deputy director'],
      ['rozmawiałam z *zastępcą*', 'я говорила с заместителем', 'I spoke to the deputy'],
      ['szukamy *zastępcy*', 'ищем заместителя', 'we’re looking for a deputy'],
      ['dwóch *zastępców* burmistrza', 'два заместителя бургомистра', 'two deputy mayors'],
    ],
    [
      [
        'Proszę zostawić wniosek u mojego *zastępcy*, pokój obok.',
        'Оставьте, пожалуйста, заявление у моего заместителя, в соседнем кабинете.',
        'Please leave the application with my deputy, next door.',
      ],
      [
        'Karolina ma w radiu *zastępcę*, który czyta pogodę tak smutno, że zawsze pada.',
        'У Каролины на радио есть заместитель, который читает погоду так грустно, что всегда идёт дождь.',
        'Karolina has a stand-in at the radio who reads the weather so sadly that it always rains.',
      ],
      [
        'Od maja będę *zastępcą* kierowniczki działu.',
        'С мая я буду заместителем начальницы отдела.',
        'From May I’ll be deputy head of the department.',
      ],
    ],
    [
      ['*zastępca* kierownika', 'заместитель руководителя', 'a deputy manager'],
      ['wyznaczyć *zastępcę*', 'назначить заместителя', 'to appoint a deputy'],
    ],
    [
      'Слово мужское, но склоняется как женское: bez zastępcy, widzę zastępcę.',
      'The word is masculine but declines like a feminine noun: widzę zastępcę.',
    ]
  ),
  marynarka: page(
    [
      'Elegancka górna część garnituru, z guzikami. Po polsku to też flota.',
      'Нарядный верх костюма, на пуговицах. А ещё так называют флот.',
      'The smart top part of a suit, with buttons. The word also means the navy.',
    ],
    [
      ['*marynarka* w kratkę', 'пиджак в клетку', 'a checked jacket'],
      ['kieszeń *marynarki*', 'карман пиджака', 'a jacket pocket'],
      ['klucze są w *marynarce*', 'ключи в пиджаке', 'the keys are in the jacket'],
      ['szafa pełna *marynarek*', 'шкаф, полный пиджаков', 'a wardrobe full of jackets'],
    ],
    [
      [
        'Zdejmij *marynarkę*, w tym biurze jest strasznie gorąco.',
        'Сними пиджак, в этом офисе ужасно жарко.',
        'Take your jacket off, it’s terribly hot in this office.',
      ],
      [
        'Dzejson ma *marynarkę*, która pęka, kiedy podnosi suszarkę.',
        'У Джейсона есть пиджак, который трещит, когда он поднимает фен.',
        'Dzejson has a jacket that splits when he lifts the hairdryer.',
      ],
      [
        'Oddałam obie *marynarki* do pralni przed weselem.',
        'Я сдала оба пиджака в химчистку перед свадьбой.',
        'I took both jackets to the cleaner’s before the wedding.',
      ],
    ],
    [
      ['sportowa *marynarka*', 'спортивный пиджак', 'a sports jacket'],
      ['zapiąć *marynarkę*', 'застегнуть пиджак', 'to button your jacket'],
    ],
    [
      'Marynarka – это пиджак, а ещё флот: marynarka wojenna. А żakiet – только женский.',
      'Marynarka is a suit jacket, but marynarka wojenna is the navy. A żakiet is a woman’s jacket.',
    ]
  ),
  tempo: page(
    [
      'Jak szybko coś się dzieje albo ktoś coś robi.',
      'Насколько быстро что-то происходит или кто-то что-то делает.',
      'How fast something happens or somebody does something.',
    ],
    [
      ['szybkie *tempo*', 'быстрый темп', 'a fast pace'],
      ['nie zwalniaj *tempa*', 'не сбавляй темп', 'don’t slow down'],
      ['w tym *tempie*', 'такими темпами', 'at this rate'],
      ['biec równym *tempem*', 'бежать в ровном темпе', 'to run at a steady pace'],
    ],
    [
      [
        'Proszę czytać w wolniejszym *tempie*, bo nie nadążam z notatkami.',
        'Читайте, пожалуйста, помедленнее, я не успеваю записывать.',
        'Please read more slowly, I can’t keep up with my notes.',
      ],
      [
        'Ceny rosną w takim *tempie*, że robię zakupy z kalkulatorem.',
        'Цены растут такими темпами, что я хожу за покупками с калькулятором.',
        'Prices are rising so fast that I shop with a calculator.',
      ],
      [
        'Bociana śpiewała w tak szybkim *tempie*, że chór dogonił ją dopiero w szatni.',
        'Бочана пела в таком быстром темпе, что хор догнал её только в раздевалке.',
        'Bociana sang so fast that the choir only caught up with her in the cloakroom.',
      ],
    ],
    [
      ['*tempo* pracy', 'темп работы', 'the pace of work'],
      ['w zawrotnym *tempie*', 'в бешеном темпе', 'at breakneck speed'],
    ]
  ),
  'przyłączyć się': page(
    [
      'Wejść do grupy, która już coś robi, i robić to razem z nią.',
      'Войти в компанию, которая уже чем-то занята, и делать это вместе со всеми.',
      'To become part of a group that is already doing something.',
    ],
    [
      ['*przyłącz się* do nas', 'присоединяйся к нам', 'join us'],
      ['chętnie *się przyłączę*', 'с удовольствием присоединюсь', 'I’d love to join in'],
      ['*przyłączył się* do protestu', 'он присоединился к протесту', 'he joined the protest'],
      ['*przyłączyli się* po drodze', 'они присоединились по пути', 'they joined on the way'],
    ],
    [
      [
        'Sąsiedzi sprzątali podwórko, więc *przyłączyłam się* z grabiami.',
        'Соседи убирали двор, и я присоединилась к ним с граблями.',
        'The neighbours were tidying the yard, so I joined in with a rake.',
      ],
      [
        'Czy mogę *się przyłączyć* do tej wycieczki, czy trzeba było się zapisać?',
        'Можно мне присоединиться к этой экскурсии или надо было записаться?',
        'Can I join this tour, or did I have to sign up?',
      ],
      [
        'Na spacerze *przyłączył się* do nas obcy pies i został na kolację.',
        'На прогулке к нам присоединилась чужая собака и осталась на ужин.',
        'A strange dog joined us on our walk and stayed for supper.',
      ],
    ],
    [
      ['*przyłączyć się* do rozmowy', 'присоединиться к разговору', 'to join a conversation'],
      ['*przyłączyć się* do życzeń', 'присоединиться к поздравлениям', 'to add your good wishes'],
    ],
    [
      'Присоединиться к кому-то – do и родительный: przyłączyć się do nas, а не ku.',
      'It takes do with the genitive: przyłączyć się do nas.',
    ]
  ),
  fantastyczny: page(
    [
      'Bardzo, bardzo dobry. Albo jak z bajki: taki, którego naprawdę nie ma.',
      'Очень-очень хороший. Или выдуманный, какого не бывает на самом деле.',
      'Very, very good. Or made up, the kind that doesn’t exist in real life.',
    ],
    [
      ['*fantastyczny* widok', 'потрясающий вид', 'a fantastic view'],
      ['*fantastyczna* wiadomość', 'отличная новость', 'terrific news'],
      [
        'lubię literaturę *fantastyczną*',
        'я люблю фантастику',
        'I like fantasy and science fiction',
      ],
      ['to są *fantastyczni* ludzie', 'это замечательные люди', 'they are wonderful people'],
    ],
    [
      [
        'Spędziliśmy w górach *fantastyczny* weekend, mimo że padało.',
        'Мы отлично провели выходные в горах, хотя шёл дождь.',
        'We had a fantastic weekend in the mountains even though it rained.',
      ],
      [
        'Szarlotka upiekła *fantastyczne* ciasto i udaje, że to nic takiego.',
        'Шарлотка испекла потрясающий пирог и делает вид, что это пустяки.',
        'Szarlotka has baked a fantastic cake and is pretending it was nothing.',
      ],
      [
        'W tym filmie żyją *fantastyczne* stworzenia o trzech głowach.',
        'В этом фильме живут фантастические существа с тремя головами.',
        'Fantastic creatures with three heads live in this film.',
      ],
    ],
    [
      ['*fantastyczna* okazja', 'прекрасная возможность', 'a great opportunity'],
      ['w *fantastycznej* formie', 'в отличной форме', 'in great shape'],
    ]
  ),
  pełno: page(
    [
      'Bardzo dużo czegoś, aż wszędzie to widać.',
      'Когда чего-то так много, что оно повсюду.',
      'So much of something that you see it everywhere.',
    ],
    [
      ['*pełno* ludzi', 'полно народу', 'crowds of people'],
      ['wszędzie *pełno* kurzu', 'везде полно пыли', 'dust everywhere'],
      ['*pełno* błędów', 'куча ошибок', 'lots of mistakes'],
      ['wszędzie go *pełno*', 'он везде успевает, его слышно повсюду', 'he’s all over the place'],
    ],
    [
      [
        'Przed świętami w sklepach jest *pełno* ludzi i karpi.',
        'Перед праздниками в магазинах полно людей и карпов.',
        'Before Christmas the shops are full of people and carp.',
      ],
      [
        'Nie kupuj jabłek, na działce mamy ich *pełno*.',
        'Не покупай яблоки, у нас на даче их полно.',
        'Don’t buy apples, we have loads of them on the allotment.',
      ],
      [
        'Na biurku profesora leży *pełno* kartek i jeden bardzo stary banan.',
        'На столе профессора лежит полно бумажек и один очень старый банан.',
        'The professor’s desk is covered in sheets of paper and one very old banana.',
      ],
    ],
    [
      ['*pełno* śmieci', 'полно мусора', 'full of litter'],
      ['mieć *pełno* roboty', 'иметь кучу работы', 'to have masses to do'],
    ],
    [
      'После pełno – родительный: pełno ludzi. А «полностью» – это całkowicie или w pełni, не pełno.',
      'Pełno takes the genitive: pełno ludzi. “Fully” is w pełni, not pełno.',
    ]
  ),
  napięcie: page(
    [
      'Kiedy wszyscy czekają i się denerwują. A w gniazdku: 230 woltów.',
      'Когда все ждут и нервничают. А в розетке – это вольты.',
      'When everybody is waiting and on edge. In a socket it means voltage.',
    ],
    [
      ['rosnące *napięcie*', 'растущее напряжение', 'rising tension'],
      ['czekać w *napięciu*', 'ждать с замиранием сердца', 'to wait anxiously'],
      [
        'z *napięciem* czekać na wyniki',
        'с волнением ждать результатов',
        'to wait nervously for the results',
      ],
      ['skok *napięcia* w sieci', 'скачок напряжения в сети', 'a power surge'],
    ],
    [
      [
        'Uwaga, wysokie *napięcie*, proszę nie wchodzić.',
        'Осторожно, высокое напряжение, не входить.',
        'Danger, high voltage, do not enter.',
      ],
      [
        'Po długim dniu spacer dobrze rozładowuje *napięcie*.',
        'После долгого дня прогулка хорошо снимает напряжение.',
        'A walk is a good way to release tension after a long day.',
      ],
      [
        'Czekaliśmy w *napięciu*, aż Teodor powie, czy ciasto się udało.',
        'Мы с замиранием сердца ждали, когда Теодор скажет, получился ли пирог.',
        'We waited tensely for Teodor to say whether the cake had turned out well.',
      ],
    ],
    [
      ['trzymać w *napięciu*', 'держать в напряжении', 'to keep in suspense'],
      ['*napięcie* w zespole', 'напряжённость в коллективе', 'tension in the team'],
    ]
  ),
  bateria: page(
    [
      'To, co daje prąd telefonowi albo pilotowi. To też kran z ciepłą i zimną wodą.',
      'То, что питает телефон или пульт. А ещё так называют смеситель в ванной.',
      'What powers a phone or a remote control. The word also means a mixer tap.',
    ],
    [
      ['słaba *bateria*', 'садящаяся батарейка', 'a low battery'],
      ['paczka *baterii*', 'упаковка батареек', 'a pack of batteries'],
      [
        'wymienić *baterię* w zegarku',
        'поменять батарейку в часах',
        'to change the battery in a watch',
      ],
      ['zabawka na *baterie*', 'игрушка на батарейках', 'a battery-operated toy'],
    ],
    [
      [
        'Zużytych *baterii* nie wyrzucamy do zwykłego kosza.',
        'Использованные батарейки не выбрасывают в обычное ведро.',
        'Used batteries don’t go into the ordinary bin.',
      ],
      [
        'Hydraulik mówi, że *bateria* w łazience kapie, bo ma już swoje lata.',
        'Сантехник говорит, что смеситель в ванной капает, потому что ему уже много лет.',
        'The plumber says the bathroom tap drips because it’s getting on in years.',
      ],
      [
        'Dzieci dostały bębenek na *baterie*, a my zatyczki do uszu.',
        'Детям подарили барабан на батарейках, а нам – беруши.',
        'The children got a battery drum and we got earplugs.',
      ],
    ],
    [
      ['*bateria* się rozładowała', 'аккумулятор разрядился', 'the battery has run down'],
      [
        'naładować *baterie*',
        'зарядить батарейки, восстановить силы',
        'to recharge your batteries',
      ],
    ],
    [
      'Батарея отопления – это kaloryfer, а не bateria. Bateria в ванной – это смеситель.',
      'A radiator is a kaloryfer. In a bathroom bateria means a mixer tap.',
    ]
  ),
  psychiczny: page(
    [
      'Dotyczy tego, co się dzieje w głowie i w emocjach, a nie w ciele.',
      'То, что касается головы и чувств, а не тела.',
      'To do with the mind and feelings rather than the body.',
    ],
    [
      ['zdrowie *psychiczne*', 'психическое здоровье', 'mental health'],
      ['*psychiczne* zmęczenie', 'душевная усталость', 'mental exhaustion'],
      ['odporność *psychiczna*', 'психологическая устойчивость', 'mental toughness'],
      ['w dobrej formie *psychicznej*', 'в хорошем душевном состоянии', 'in good shape mentally'],
    ],
    [
      [
        'Długa praca w hałasie to też obciążenie *psychiczne*, nie tylko kłopot dla uszu.',
        'Долгая работа в шуме – это ещё и нагрузка на психику, а не только на уши.',
        'Working in noise for long is a mental strain too, not just hard on the ears.',
      ],
      [
        'Firma dba o zdrowie *psychiczne* pracowników i płaci za konsultacje z psychologiem.',
        'Фирма заботится о психическом здоровье сотрудников и оплачивает консультации психолога.',
        'The company looks after its staff’s mental health and pays for sessions with a psychologist.',
      ],
      [
        'Przestawione kubki to dla Teodora poważny wstrząs *psychiczny*.',
        'Переставленные кружки – для Теодора серьёзное душевное потрясение.',
        'Mugs in the wrong order are a serious mental shock to Teodor.',
      ],
    ],
    [
      ['stan *psychiczny*', 'душевное состояние', 'a state of mind'],
      ['wsparcie *psychiczne*', 'моральная поддержка', 'emotional support'],
    ],
    [
      'Психологическая помощь – pomoc psychologiczna, а не psychiczna.',
      'Help from a psychologist is pomoc psychologiczna, not psychiczna.',
    ]
  ),
  nabrać: page(
    [
      'Wziąć czegoś do środka, np. wody do czajnika. Też oszukać kogoś, często dla żartu.',
      'Набрать чего-то куда-то. А ещё разыграть человека, чтобы он поверил.',
      'To take some of something into something. Also to make somebody believe a fib.',
    ],
    [
      ['*nabrać* wody', 'набрать воды', 'to draw some water'],
      ['*nabrała* powietrza', 'она набрала воздуха', 'she took a deep breath'],
      ['*nabieramy* wprawy', 'мы набиваем руку', 'we’re getting the knack'],
      ['*nabrali* mnie', 'меня разыграли', 'they fooled me'],
    ],
    [
      [
        '*Nabierz* na łyżkę trochę sosu i powiedz, czego brakuje.',
        'Возьми на ложку немного соуса и скажи, чего не хватает.',
        'Take a spoonful of the sauce and tell me what’s missing.',
      ],
      [
        'Dałem się *nabrać* i kupiłem w internecie cegłę zamiast telefonu.',
        'Я попался и купил в интернете кирпич вместо телефона.',
        'I was taken in and bought a brick online instead of a phone.',
      ],
      [
        'Po kilku lekcjach Karolina *nabrała* odwagi i sama zamówiła taksówkę po włosku.',
        'После нескольких уроков Каролина осмелела и сама заказала такси по-итальянски.',
        'After a few lessons Karolina plucked up courage and ordered a taxi in Italian by herself.',
      ],
    ],
    [
      ['*nabrać* ochoty', 'захотеть, разохотиться', 'to get in the mood'],
      ['*nabrać* się na żart', 'купиться на шутку', 'to fall for a joke'],
    ],
    [
      '«Набрать номер» – не nabrać, а wybrać numer.',
      'To dial a number is wybrać numer, not nabrać.',
    ]
  ),
  krowa: page(
    [
      'Duże zwierzę, które je trawę i daje mleko.',
      'Большое животное, которое ест траву и даёт молоко.',
      'A large animal that eats grass and gives milk.',
    ],
    [
      ['*krowa* się pasie', 'корова пасётся', 'the cow is grazing'],
      ['mleko od *krowy*', 'коровье молоко', 'milk from a cow'],
      ['wydoić *krowę*', 'подоить корову', 'to milk a cow'],
      ['stado *krów*', 'стадо коров', 'a herd of cows'],
    ],
    [
      [
        'Na łące za domem pasą się trzy *krowy* sąsiada.',
        'На лугу за домом пасутся три соседские коровы.',
        'Three of the neighbour’s cows are grazing in the meadow behind the house.',
      ],
      [
        'Dzieci z miasta zobaczyły *krowę* i zapytały, gdzie ma karton z mlekiem.',
        'Городские дети увидели корову и спросили, где у неё пакет с молоком.',
        'The city children saw a cow and asked where it kept the milk carton.',
      ],
      [
        'Rolnik zna każdą *krowę* po imieniu i po charakterze.',
        'Фермер знает каждую корову по имени и по характеру.',
        'The farmer knows every cow by name and by temper.',
      ],
    ],
    [
      ['dojna *krowa*', 'дойная корова', 'a cash cow'],
      ['święta *krowa*', 'священная корова', 'a sacred cow'],
    ],
    [
      'Говядина по-польски wołowina, а не от слова krowa.',
      'Beef is wołowina, not a word built on krowa.',
    ]
  ),
  rozum: page(
    [
      'To, dzięki czemu człowiek myśli i nie robi głupstw.',
      'То, благодаря чему человек думает и не делает глупостей.',
      'What lets a person think and not do silly things.',
    ],
    [
      ['zdrowy *rozum*', 'здравый смысл', 'common sense'],
      ['brak *rozumu*', 'отсутствие ума', 'a lack of sense'],
      ['wbrew *rozumowi*', 'вопреки разуму', 'against all reason'],
      ['*rozumem* tego nie ogarniesz', 'умом этого не понять', 'the mind can’t grasp it'],
    ],
    [
      [
        'Weź to na zdrowy *rozum*: nikt nie sprzedaje nowego auta za tysiąc złotych.',
        'Рассуди здраво: никто не продаёт новую машину за тысячу злотых.',
        'Use your common sense: nobody sells a new car for a thousand zlotys.',
      ],
      [
        'W końcu poszłam po *rozum* do głowy i ustawiłam budzik dalej od łóżka.',
        'Наконец я взялась за ум и поставила будильник подальше от кровати.',
        'At last I came to my senses and put the alarm clock further from the bed.',
      ],
      [
        'Pies ma swój *rozum* i na deszcz nie wychodzi.',
        'У собаки есть своя голова на плечах: в дождь она не выходит.',
        'The dog has a mind of its own and won’t go out in the rain.',
      ],
    ],
    [
      ['na chłopski *rozum*', 'по простой житейской логике', 'by plain common sense'],
      ['kierować się *rozumem*', 'руководствоваться разумом', 'to be guided by reason'],
    ]
  ),
  oprzeć: page(
    [
      'Postawić coś tak, żeby dotykało czegoś i nie spadło. Oprzeć się to też nie ulec.',
      'Пристроить вещь так, чтобы она на что-то опиралась. А ещё – устоять перед чем-то.',
      'To put something so that it rests against something else. With się, also to resist.',
    ],
    [
      ['*oprzeć* rower o płot', 'прислонить велосипед к забору', 'to lean a bike against a fence'],
      [
        '*oparła* głowę na poduszce',
        'она положила голову на подушку',
        'she rested her head on the pillow',
      ],
      [
        'nie *oprę* się temu sernikowi',
        'мне не устоять перед этим чизкейком',
        'I can’t resist that cheesecake',
      ],
      ['film *opiera* się na faktach', 'фильм основан на фактах', 'the film is based on facts'],
    ],
    [
      [
        'Proszę nie *opierać* się o drzwi wagonu.',
        'Не прислоняйтесь к дверям вагона.',
        'Please don’t lean against the carriage doors.',
      ],
      [
        'Staruszka *oparła* się na moim ramieniu i powoli zeszłyśmy po schodach.',
        'Старушка оперлась на мою руку, и мы медленно спустились по лестнице.',
        'The old lady leaned on my arm and we slowly went down the stairs.',
      ],
      [
        'Pan Rudek *oparł* łokcie na stole i po minucie już spał.',
        'Рудек поставил локти на стол и через минуту уже спал.',
        'Rudek rested his elbows on the table and was asleep within a minute.',
      ],
    ],
    [
      ['*oprzeć* się pokusie', 'устоять перед соблазном', 'to resist temptation'],
      ['*opierać* się na doświadczeniu', 'опираться на опыт', 'to rely on experience'],
    ],
    [
      'Опереть о что-то – o и винительный: o ścianę. А «на что-то» сверху – na и местный: na stole.',
      'Against something is o with the accusative: o ścianę. On top of it is na with the locative.',
    ]
  ),
  płonąć: page(
    [
      'Palić się jasnym ogniem. Spłonąć to spalić się całkiem.',
      'Гореть ярким пламенем. А spłonąć – сгореть дотла.',
      'To be on fire with bright flames. Spłonąć means to burn down completely.',
    ],
    [
      ['świece *płoną*', 'горят свечи', 'candles are burning'],
      ['dach *płonął* całą noc', 'крыша горела всю ночь', 'the roof burned all night'],
      ['*spłonęła* stodoła', 'сгорел сарай', 'the barn burned down'],
      ['*płonę* ze wstydu', 'сгораю от стыда', 'I’m burning with shame'],
    ],
    [
      [
        'Na szczycie góry *płonie* ognisko, widać je z całej doliny.',
        'На вершине горы горит костёр, его видно из всей долины.',
        'A bonfire is blazing on the hilltop and can be seen from the whole valley.',
      ],
      [
        'W pożarze *spłonęło* pół lasu, na szczęście nikomu nic się nie stało.',
        'При пожаре сгорело пол-леса, к счастью, никто не пострадал.',
        'Half the forest burned down in the fire, but luckily nobody was hurt.',
      ],
      [
        'Bociana weszła na scenę i od razu *spłonęła* rumieńcem, bo miała dwa różne buty.',
        'Бочана вышла на сцену и тут же залилась краской: на ней были разные туфли.',
        'Bociana walked on stage and blushed scarlet at once, as her shoes didn’t match.',
      ],
    ],
    [
      ['*płonąć* żywym ogniem', 'гореть ярким пламенем', 'to be ablaze'],
      ['*płonąć* z ciekawości', 'сгорать от любопытства', 'to be dying of curiosity'],
    ],
    [
      'Свет не płonie, а świeci się; еда на плите не płonie, а się pali или przypala.',
      'A lamp świeci się, it doesn’t płonie. Food on the stove gets przypalone.',
    ]
  ),
  samochodowy: page(
    [
      'Taki, który ma coś wspólnego z samochodem.',
      'Всё, что связано с машиной.',
      'Anything to do with a car.',
    ],
    [
      ['wypadek *samochodowy*', 'автомобильная авария', 'a car accident'],
      ['myjnia *samochodowa*', 'автомойка', 'a car wash'],
      ['części *samochodowe*', 'автозапчасти', 'car parts'],
      [
        'wybrać się na wycieczkę *samochodową*',
        'отправиться в автопоездку',
        'to go on a road trip',
      ],
    ],
    [
      [
        'W sklepie *samochodowym* kupisz płyn do spryskiwaczy.',
        'В автомагазине можно купить жидкость для омывателя.',
        'You can buy screen wash at a car accessories shop.',
      ],
      [
        'Podczas każdej podróży *samochodowej* Karolina śpiewa, a radio milczy.',
        'В каждой поездке на машине Каролина поёт, а радио молчит.',
        'On every car journey Karolina sings and the radio stays off.',
      ],
      [
        'Warsztat *samochodowy* za rogiem otwiera się o siódmej.',
        'Автосервис за углом открывается в семь.',
        'The garage round the corner opens at seven.',
      ],
    ],
    [
      ['przemysł *samochodowy*', 'автомобильная промышленность', 'the car industry'],
      ['warsztat *samochodowy*', 'автосервис', 'a car repair shop'],
    ],
    [
      '«Машинный» и maszynowy – не про автомобиль. Автомобильный – samochodowy.',
      'Maszynowy is about machines; for cars say samochodowy.',
    ]
  ),
  stres: page(
    [
      'Kiedy się denerwujesz i ciało jest cały czas w gotowości.',
      'Когда нервничаешь и весь организм всё время наготове.',
      'When you’re anxious and your body stays on alert.',
    ],
    [
      ['żyć w *stresie*', 'жить в стрессе', 'to live under stress'],
      ['to ze *stresu*', 'это от стресса', 'it’s down to stress'],
      ['radzić sobie ze *stresem*', 'справляться со стрессом', 'to cope with stress'],
      ['egzamin to duży *stres*', 'экзамен – это большой стресс', 'an exam is very stressful'],
    ],
    [
      [
        'Ze *stresu* zapomniałam, jak mam na imię.',
        'От стресса я забыла, как меня зовут.',
        'I was so stressed I forgot my own name.',
      ],
      [
        'Długi spacer pomaga obniżyć *stres*.',
        'Долгая прогулка помогает снизить стресс.',
        'A long walk helps to lower stress.',
      ],
      [
        'Dzejson mówi, że najlepiej na *stres* działa siłownia, a potem pizza.',
        'Джейсон говорит, что от стресса лучше всего помогает спортзал, а потом пицца.',
        'Dzejson says the best thing for stress is the gym followed by pizza.',
      ],
    ],
    [
      ['mieć *stres*', 'переживать, нервничать', 'to be stressed'],
      ['walczyć ze *stresem*', 'бороться со стрессом', 'to fight stress'],
    ]
  ),
  ogarnąć: page(
    [
      'Potocznie: zrobić z czymś porządek albo to zrozumieć. Też objąć, np. o strachu.',
      'Разговорное: навести порядок или сообразить, что к чему. Ещё – охватить, о чувстве.',
      'Informally: to tidy up or to get your head round something. A feeling can also overcome you.',
    ],
    [
      ['*ogarnij* się', 'соберись, приведи себя в порядок', 'pull yourself together'],
      ['*ogarnęłam* papiery', 'я разобралась с бумагами', 'I’ve sorted the paperwork out'],
      ['trudno to *ogarnąć*', 'в этом трудно разобраться', 'it’s hard to get your head round it'],
      ['*ogarnął* go strach', 'его охватил страх', 'fear came over him'],
    ],
    [
      [
        'Spokojnie, *ogarniemy* bilety jeszcze przed weekendem.',
        'Спокойно, с билетами разберёмся ещё до выходных.',
        'Don’t worry, we’ll sort the tickets out before the weekend.',
      ],
      [
        'Profesor próbuje *ogarnąć* nowy telefon i na razie dzwoni do siebie.',
        'Профессор пытается освоить новый телефон и пока звонит сам себе.',
        'The professor is trying to work out his new phone and so far keeps ringing himself.',
      ],
      [
        'Po maratonie filmowym *ogarnęło* nas takie zmęczenie, że spaliśmy w butach.',
        'После киномарафона нас охватила такая усталость, что мы спали в обуви.',
        'After the film marathon we were overcome by such tiredness that we slept with our shoes on.',
      ],
    ],
    [
      ['*ogarnąć* mieszkanie', 'прибраться в квартире', 'to tidy up the flat'],
      ['*ogarnąć* sytuację', 'разобраться в ситуации', 'to get on top of things'],
    ],
    [
      'Ogarnąć в смысле «разобраться» – разговорное; в официальном письме лучше uporządkować или załatwić.',
      'In the “sort out” sense it’s informal; in a formal letter use uporządkować or załatwić.',
    ]
  ),
  konstytucja: page(
    [
      'Najważniejsza ustawa w państwie, z której wynikają inne.',
      'Главный закон страны, на котором держатся все остальные.',
      'The most important law of a country, on which all the others rest.',
    ],
    [
      ['polska *konstytucja*', 'польская конституция', 'the Polish constitution'],
      ['zgodnie z *konstytucją*', 'согласно конституции', 'under the constitution'],
      ['zmienić *konstytucję*', 'изменить конституцию', 'to amend the constitution'],
      ['artykuł *konstytucji*', 'статья конституции', 'an article of the constitution'],
    ],
    [
      [
        'Święto *Konstytucji* obchodzimy w Polsce trzeciego maja.',
        'День Конституции в Польше отмечают третьего мая.',
        'Constitution Day in Poland is celebrated on the third of May.',
      ],
      [
        'Na lekcji czytaliśmy fragmenty *konstytucji* i dyskutowaliśmy o nich.',
        'На уроке мы читали отрывки из конституции и обсуждали их.',
        'In class we read parts of the constitution and discussed them.',
      ],
      [
        'Wolność słowa gwarantuje *konstytucja*.',
        'Свободу слова гарантирует конституция.',
        'Freedom of speech is guaranteed by the constitution.',
      ],
    ],
    [
      ['przyjąć *konstytucję*', 'принять конституцию', 'to adopt a constitution'],
      ['przestrzegać *konstytucji*', 'соблюдать конституцию', 'to observe the constitution'],
    ]
  ),
  romans: page(
    [
      'Miłosna przygoda, często w tajemnicy. Też lekka książka o miłości.',
      'Любовная история, часто тайная. А ещё лёгкая книжка про любовь.',
      'A love affair, often a secret one. Also a light book about love.',
    ],
    [
      ['biurowy *romans*', 'служебный роман', 'an office romance'],
      ['bohater *romansu*', 'герой любовного романа', 'the hero of a romance'],
      ['plotki o *romansie*', 'слухи об интрижке', 'gossip about an affair'],
      ['czytać *romanse*', 'читать любовные романы', 'to read romance novels'],
    ],
    [
      [
        'Na urlopie czytam tylko *romanse*, w których wszystko kończy się dobrze.',
        'В отпуске я читаю только любовные романы, где всё хорошо кончается.',
        'On holiday I read only romances where everything ends well.',
      ],
      [
        'Karolina opowiada o *romansie* szefa tak cicho, że słyszy całe piętro.',
        'Каролина рассказывает об интрижке начальника так тихо, что слышит весь этаж.',
        'Karolina talks about the boss’s affair so quietly that the whole floor hears.',
      ],
      [
        'To był krótki *romans* i skończył się razem z wakacjami.',
        'Это был короткий роман, и он кончился вместе с каникулами.',
        'It was a short fling and ended with the holidays.',
      ],
    ],
    [
      ['wakacyjny *romans*', 'курортный роман', 'a holiday romance'],
      ['nawiązać *romans*', 'завести роман', 'to start an affair'],
    ],
    [
      'Роман как книга – это powieść. Romans – любовная интрижка или дамский роман.',
      'A novel is a powieść. Romans is a love affair or a romance novel.',
    ]
  ),
  masło: page(
    [
      'Żółty tłuszcz ze śmietany, którym smaruje się chleb.',
      'Жёлтый жир из сливок, которым мажут хлеб.',
      'The yellow fat made from cream that you spread on bread.',
    ],
    [
      ['kostka *masła*', 'пачка масла', 'a block of butter'],
      ['chleb z *masłem*', 'хлеб с маслом', 'bread and butter'],
      ['smażyć na *maśle*', 'жарить на сливочном масле', 'to fry in butter'],
      ['*masło* orzechowe', 'ореховая паста', 'peanut butter'],
    ],
    [
      [
        'Wyjmij *masło* z lodówki godzinę przed pieczeniem.',
        'Вынь масло из холодильника за час до выпечки.',
        'Take the butter out of the fridge an hour before baking.',
      ],
      [
        'Szarlotka kroi *masło* na małe kawałki i mówi, że to połowa sukcesu.',
        'Шарлотка режет масло на мелкие кусочки и говорит, что это половина успеха.',
        'Szarlotka cuts the butter into small pieces and says that’s half the battle.',
      ],
      [
        'Ten sos jest na *maśle*, więc dla mnie może być tylko troszkę.',
        'Этот соус на сливочном масле, так что мне лишь чуть-чуть.',
        'This sauce is made with butter, so just a little for me.',
      ],
    ],
    [
      ['to *masło* maślane', 'это масло масляное', 'that’s a tautology'],
      ['iść jak po *maśle*', 'идти как по маслу', 'to go like clockwork'],
    ],
    [
      'Растительное масло – olej, оливковое – oliwa. Masło – только сливочное.',
      'Vegetable oil is olej, olive oil is oliwa. Masło is butter.',
    ]
  ),
  wyznaczyć: page(
    [
      'Zdecydować i powiedzieć, kiedy, gdzie albo kto. Też zaznaczyć granicę.',
      'Решить и объявить: когда, где или кто. А ещё обозначить границу.',
      'To decide and announce when, where or who. Also to mark out a line.',
    ],
    [
      ['*wyznaczyć* termin', 'назначить срок', 'to set a date'],
      [
        '*wyznaczyli* mnie do tego zadania',
        'это задание поручили мне',
        'they picked me for the task',
      ],
      ['*wyznaczymy* trasę', 'проложим маршрут', 'we’ll plot the route'],
      ['*wyznacz* sobie cel', 'поставь себе цель', 'set yourself a goal'],
    ],
    [
      [
        'Sąd *wyznaczył* rozprawę na koniec marca.',
        'Суд назначил заседание на конец марта.',
        'The court has set the hearing for the end of March.',
      ],
      [
        'Teodor *wyznaczył* każdemu dyżur przy zlewie i powiesił tabelę na lodówce.',
        'Теодор назначил каждому дежурство у раковины и повесил таблицу на холодильник.',
        'Teodor gave everyone a shift at the sink and stuck a chart on the fridge.',
      ],
      [
        'Na boisku ktoś *wyznaczył* linie białą taśmą.',
        'Кто-то разметил линии на площадке белой лентой.',
        'Somebody marked out the lines on the pitch with white tape.',
      ],
    ],
    [
      ['*wyznaczyć* nagrodę', 'назначить награду', 'to offer a reward'],
      ['*wyznaczyć* granicę', 'провести границу', 'to draw a line'],
    ]
  ),
  protest: page(
    [
      'Kiedy ktoś głośno mówi „nie”, często razem z innymi.',
      'Когда люди громко говорят «нет», часто все вместе.',
      'When somebody loudly says “no”, often together with others.',
    ],
    [
      ['złożyć *protest*', 'подать протест', 'to lodge a protest'],
      ['na znak *protestu*', 'в знак протеста', 'in protest'],
      ['wziąć udział w *proteście*', 'участвовать в акции протеста', 'to take part in a protest'],
      ['spotkać się z *protestem*', 'встретить возражение', 'to meet with protest'],
    ],
    [
      [
        'W wiadomościach mówili o *proteście* rolników pod ministerstwem.',
        'В новостях говорили о протесте фермеров у министерства.',
        'The news mentioned a farmers’ protest outside the ministry.',
      ],
      [
        'Dzieci przyjęły brokuły bez *protestu*, co jest podejrzane.',
        'Дети приняли брокколи без возражений, что подозрительно.',
        'The children accepted the broccoli without protest, which is suspicious.',
      ],
      [
        'Na znak *protestu* kot położył się na klawiaturze.',
        'В знак протеста кот лёг на клавиатуру.',
        'In protest the cat lay down on the keyboard.',
      ],
    ],
    [
      ['pokojowy *protest*', 'мирный протест', 'a peaceful protest'],
      ['*protest* przeciwko zmianom', 'протест против изменений', 'a protest against the changes'],
    ],
    [
      'Против чего – przeciwko и дательный: protest przeciwko zmianom.',
      'It takes przeciwko with the dative: protest przeciwko zmianom.',
    ]
  ),
  znajomość: page(
    [
      'To, że się kogoś zna, albo że się coś umie i rozumie.',
      'Когда с кем-то знаком или когда что-то знаешь и понимаешь.',
      'Knowing a person, or knowing and understanding a subject.',
    ],
    [
      ['biegła *znajomość* polskiego', 'свободное владение польским', 'a fluent command of Polish'],
      ['zawrzeć *znajomość*', 'завести знакомство', 'to make an acquaintance'],
      ['dzięki *znajomościom*', 'по блату', 'thanks to connections'],
      ['bez *znajomości* przepisów', 'не зная правил', 'without knowing the rules'],
    ],
    [
      [
        'Nasza *znajomość* trwa od czasów przedszkola.',
        'Мы знакомы ещё с детского сада.',
        'We’ve known each other since nursery school.',
      ],
      [
        'Bociana mówi, że do tej opery nie trzeba *znajomości* włoskiego, wystarczy chusteczka.',
        'Бочана говорит, что для этой оперы не нужен итальянский, хватит платочка.',
        'Bociana says you don’t need any Italian for this opera, a handkerchief will do.',
      ],
      [
        'Ma w urzędzie *znajomości*, ale i tak stoi w kolejce.',
        'У него есть знакомства в ведомстве, но он всё равно стоит в очереди.',
        'He has connections at the office but still has to queue.',
      ],
    ],
    [
      ['*znajomość* języków', 'знание языков', 'a knowledge of languages'],
      ['mieć *znajomości*', 'иметь связи', 'to have connections'],
    ],
    [
      '«Знакомый» как человек – znajomy. Znajomość – это само знакомство или знание чего-то.',
      'An acquaintance as a person is znajomy. Znajomość is the relationship or the knowledge.',
    ]
  ),
  widoczny: page(
    ['Taki, że da się go zobaczyć.', 'Такой, что его можно увидеть.', 'Something you can see.'],
    [
      ['*widoczny* z daleka', 'видно издалека', 'visible from afar'],
      ['*widoczna* różnica', 'заметная разница', 'a noticeable difference'],
      [
        'postawić w *widocznym* miejscu',
        'поставить на видном месте',
        'to put in a prominent place',
      ],
      ['*widoczne* ślady', 'заметные следы', 'visible traces'],
    ],
    [
      [
        'Cena musi być *widoczna* na półce.',
        'Цена должна быть видна на полке.',
        'The price must be shown on the shelf.',
      ],
      [
        'Po miesiącu ćwiczeń *widoczne* są pierwsze efekty.',
        'Через месяц тренировок заметны первые результаты.',
        'After a month of training the first results are visible.',
      ],
      [
        'Pan Rudek powiesił kartkę „nie dzwonić” w bardzo *widocznym* miejscu i dzwonią wszyscy.',
        'Рудек повесил записку «не звонить» на самом видном месте, и теперь звонят все.',
        'Rudek hung a “do not ring” note in a very visible spot and now everyone rings.',
      ],
    ],
    [
      ['*widoczny* postęp', 'заметный прогресс', 'visible progress'],
      ['*widoczny* gołym okiem', 'видный невооружённым глазом', 'visible to the naked eye'],
    ],
    [
      '«Видный» о человеке (статный) – по-польски okazały, postawny. Widoczny – просто заметный глазу.',
      'Widoczny means visible; a “fine-looking” person is postawny.',
    ]
  ),
  płaca: page(
    [
      'Pieniądze, które dostajesz za pracę.',
      'Деньги, которые получаешь за работу.',
      'The money you get for working.',
    ],
    [
      ['*płaca* minimalna', 'минимальная зарплата', 'the minimum wage'],
      ['podwyżka *płacy*', 'повышение оплаты', 'a pay rise'],
      ['pracować za niską *płacę*', 'работать за низкую плату', 'to work for low pay'],
      ['różnice *płac*', 'разница в зарплатах', 'pay differences'],
    ],
    [
      [
        'W ogłoszeniu napisali „atrakcyjna *płaca*”, a potem zapytali, ile chcę zarabiać.',
        'В объявлении написали «достойная зарплата», а потом спросили, сколько я хочу получать.',
        'The ad said “attractive pay”, then they asked me how much I wanted.',
      ],
      [
        'Związki zawodowe walczą o wyższe *płace* w sklepach.',
        'Профсоюзы добиваются повышения зарплат в магазинах.',
        'The unions are fighting for higher wages in shops.',
      ],
      [
        'Czy *płaca* obejmuje też nadgodziny?',
        'Входят ли в зарплату сверхурочные?',
        'Does the pay include overtime?',
      ],
    ],
    [
      ['*płaca* netto', 'зарплата на руки', 'take-home pay'],
      ['wzrost *płac*', 'рост зарплат', 'wage growth'],
    ],
    [
      'Плата за услугу – opłata (opłata za prąd). Płaca – только зарплата.',
      'A fee for a service is opłata. Płaca is wages only.',
    ]
  ),
  runda: page(
    [
      'Jedna część gry albo walki, po której zaczyna się następna.',
      'Одна часть игры или боя, после неё начинается следующая.',
      'One part of a game or fight, after which the next one starts.',
    ],
    [
      ['pierwsza *runda*', 'первый раунд', 'the first round'],
      ['trzy *rundy* rozmów', 'три раунда переговоров', 'three rounds of talks'],
      ['w drugiej *rundzie*', 'во втором туре', 'in the second round'],
      ['wygrać pierwszą *rundę*', 'выиграть первый раунд', 'to win the first round'],
    ],
    [
      [
        'W drugiej *rundzie* turnieju szachowego trafiłem na ośmiolatka i przegrałem.',
        'Во втором туре шахматного турнира мне достался восьмилетка, и я проиграл.',
        'In the second round of the chess tournament I drew an eight-year-old and lost.',
      ],
      [
        'Przed obiadem robię *rundę* po parku, żeby mieć czyste sumienie.',
        'Перед обедом я делаю круг по парку для очистки совести.',
        'Before lunch I do a lap of the park to ease my conscience.',
      ],
      [
        'Nowa *runda* negocjacji zacznie się po świętach.',
        'Новый раунд переговоров начнётся после праздников.',
        'A new round of talks will begin after the holidays.',
      ],
    ],
    [
      ['*runda* honorowa', 'круг почёта', 'a lap of honour'],
      ['ostatnia *runda*', 'последний раунд', 'the last round'],
    ]
  ),
  mistrzostwa: page(
    [
      'Wielkie zawody, które mówią, kto jest najlepszy. Tylko w liczbie mnogiej.',
      'Большие соревнования, где выясняют, кто лучший. Только во множественном числе.',
      'A big competition that decides who is best. The word is only plural.',
    ],
    [
      ['*mistrzostwa* świata', 'чемпионат мира', 'the world championships'],
      [
        'złoto na *mistrzostwach* Europy',
        'золото на чемпионате Европы',
        'gold at the European championships',
      ],
      ['eliminacje do *mistrzostw*', 'отборочные матчи чемпионата', 'the championship qualifiers'],
      ['tuż przed *mistrzostwami*', 'прямо перед чемпионатом', 'just before the championship'],
    ],
    [
      [
        '*Mistrzostwa* Polski w lepieniu pierogów zaczną się w sobotę.',
        'Чемпионат Польши по лепке вареников начнётся в субботу.',
        'The Polish championship in pierogi making starts on Saturday.',
      ],
      [
        'Na czas *mistrzostw* pół biura bierze urlop.',
        'На время чемпионата пол-офиса берёт отпуск.',
        'Half the office takes leave during the championship.',
      ],
      [
        'Dzejson chce wystartować w *mistrzostwach* w strzyżeniu na czas.',
        'Джейсон хочет участвовать в чемпионате по скоростной стрижке.',
        'Dzejson wants to enter a championship in speed haircutting.',
      ],
    ],
    [
      ['*mistrzostwa* w siatkówce', 'чемпионат по волейболу', 'a volleyball championship'],
      ['organizować *mistrzostwa*', 'проводить чемпионат', 'to host a championship'],
    ],
    [
      'О соревнованиях – только множественное: mistrzostwa były. А mistrzostwo – это титул чемпиона или мастерство.',
      'The event is always plural: mistrzostwa były. The singular mistrzostwo is a title, or mastery.',
    ]
  ),
  odgrywać: page(
    [
      'Mieć jakieś znaczenie albo grać postać. Odegrać się to zrewanżować się.',
      'Иметь значение или изображать персонажа. А odegrać się – отыграться.',
      'To matter in some way or to act a part. Odegrać się means to get your own back.',
    ],
    [
      ['*odgrywać* ważną rolę', 'играть важную роль', 'to play an important part'],
      ['aktor *odegrał* króla', 'актёр сыграл короля', 'the actor played the king'],
      ['cena nie *odgrywa* roli', 'цена не играет роли', 'price doesn’t matter'],
      [
        '*odegrałem* się w rewanżu',
        'я отыгрался в реванше',
        'I got my own back in the return match',
      ],
    ],
    [
      [
        'Muzyka *odgrywa* w tym filmie większą rolę niż dialogi.',
        'Музыка играет в этом фильме большую роль, чем диалоги.',
        'Music plays a bigger part in this film than the dialogue.',
      ],
      [
        'Dzieci *odegrały* scenkę w sklepie, a babcia była klientką, która płaci guzikami.',
        'Дети разыграли сценку в магазине, а бабушка была покупательницей, которая платит пуговицами.',
        'The children acted out a shop scene, with granny as a customer who paid in buttons.',
      ],
      [
        'Przypadek *odegrał* w tym spotkaniu dużą rolę.',
        'Случай сыграл в этой встрече большую роль.',
        'Chance played a big part in that meeting.',
      ],
    ],
    [
      ['*odgrywać* główną rolę', 'играть главную роль', 'to play the leading role'],
      ['*odegrać* się na kimś', 'отыграться на ком-то', 'to get back at somebody'],
    ],
    [
      'Играть в футбол или на скрипке – grać. Odgrywać – только про роль и сценку.',
      'To play football or the violin is grać. Odgrywać is for roles.',
    ]
  ),
  wojownik: page(
    [
      'Ktoś, kto walczy. Mówi się też o człowieku, który się nie poddaje.',
      'Тот, кто сражается. Так же говорят о человеке, который не сдаётся.',
      'Somebody who fights. Also said of a person who never gives up.',
    ],
    [
      ['dzielny *wojownik*', 'храбрый воин', 'a brave warrior'],
      ['zbroja *wojownika*', 'доспехи воина', 'a warrior’s armour'],
      ['plemię *wojowników*', 'племя воинов', 'a tribe of warriors'],
      ['*wojownicy* z dawnych legend', 'воины из старинных легенд', 'warriors of old legends'],
    ],
    [
      [
        'W tej grze możesz być *wojownikiem*, czarodziejem albo kupcem.',
        'В этой игре можно быть воином, волшебником или торговцем.',
        'In this game you can be a warrior, a wizard or a merchant.',
      ],
      [
        'Film opowiada o *wojowniku*, który wraca do domu po wielu latach.',
        'Фильм рассказывает о воине, который спустя много лет возвращается домой.',
        'The film is about a warrior who returns home after many years.',
      ],
      [
        'Mój dziadek to wielki *wojownik*, ale tylko przy krzyżówce.',
        'Мой дедушка – великий воин, но только над кроссвордом.',
        'My grandpa is a great warrior, but only over his crossword.',
      ],
    ],
    [
      ['wielki *wojownik*', 'великий воин', 'a great warrior'],
      ['duch *wojownika*', 'дух воина', 'a fighting spirit'],
    ],
    [
      '«Борец за свободу» – bojownik o wolność, а не wojownik.',
      'A freedom fighter is bojownik o wolność, not wojownik.',
    ]
  ),
  przystojny: page(
    [
      'Ładny, ale mówimy tak o mężczyźnie.',
      'Красивый, но так говорят о мужчине.',
      'Good-looking, said of a man.',
    ],
    [
      ['*przystojny* aktor', 'красивый актёр', 'a handsome actor'],
      ['dwaj *przystojni* bracia', 'два красивых брата', 'two handsome brothers'],
      ['jest coraz *przystojniejszy*', 'он всё краше', 'he’s getting more handsome'],
      [
        'umówiła się z *przystojnym* lekarzem',
        'она договорилась о свидании с красивым врачом',
        'she has a date with a good-looking doctor',
      ],
    ],
    [
      [
        'Na plakacie widać *przystojnego* mężczyznę z kubkiem kawy.',
        'На плакате красивый мужчина с кружкой кофе.',
        'The poster shows a handsome man with a mug of coffee.',
      ],
      [
        'Dzejson uważa, że jest *przystojny*, a lustro nie ma nic do powiedzenia.',
        'Джейсон считает себя красавцем, а зеркалу сказать нечего.',
        'Dzejson thinks he’s handsome, and the mirror has no comment.',
      ],
      [
        'Babcia mówi, że każdy lekarz z telewizji jest *przystojny*.',
        'Бабушка говорит, что все врачи по телевизору красавцы.',
        'Granny says every doctor on television is handsome.',
      ],
    ],
    [
      ['bardzo *przystojny* mężczyzna', 'очень красивый мужчина', 'a very handsome man'],
      ['*przystojny* i dobrze ubrany', 'красивый и хорошо одетый', 'handsome and well dressed'],
    ],
    [
      'О женщине przystojna звучит старомодно; лучше ładna или atrakcyjna. А «пристойный» по-польски przyzwoity.',
      'Przystojny is for men. “Decent” is przyzwoity.',
    ]
  ),
  rakieta: page(
    [
      'Pojazd, który leci w kosmos, albo płaski sprzęt do odbijania piłki.',
      'То, что летит в космос, или то, чем отбивают мяч.',
      'A craft that flies into space, or the thing you hit a ball with.',
    ],
    [
      ['*rakieta* kosmiczna', 'космическая ракета', 'a space rocket'],
      ['start *rakiety*', 'запуск ракеты', 'a rocket launch'],
      ['uderzyć piłkę *rakietą*', 'ударить по мячу ракеткой', 'to hit the ball with a racket'],
      ['trzymać *rakietę*', 'держать ракетку', 'to hold a racket'],
    ],
    [
      [
        'Dzieci zbudowały *rakietę* z kartonu po lodówce i od godziny lecą na Marsa.',
        'Дети соорудили ракету из коробки от холодильника и уже час летят на Марс.',
        'The children have built a rocket from a fridge box and have been flying to Mars for an hour.',
      ],
      [
        '*Rakieta* wystartowała zgodnie z planem.',
        'Ракета стартовала по плану.',
        'The rocket took off on schedule.',
      ],
      [
        'Teodor trzyma swoją *rakietę* w pokrowcu, a piłki w pudełku po butach.',
        'Теодор хранит ракетку в чехле, а мячи – в коробке из-под обуви.',
        'Teodor keeps his racket in a cover and the balls in a shoebox.',
      ],
    ],
    [
      ['*rakieta* tenisowa', 'теннисная ракетка', 'a tennis racket'],
      ['wystrzelić *rakietę*', 'запустить ракету', 'to launch a rocket'],
    ],
    [
      'И ракета, и теннисная ракетка – rakieta. А маленькая, для пинг-понга, – rakietka.',
      'Rakieta is both a rocket and a tennis racket. The small one for ping-pong is rakietka.',
    ]
  ),
  obrazek: page(
    [
      'Mały obraz, np. w książce albo na kubku.',
      'Маленькое изображение, например в книге или на кружке.',
      'A small picture, for instance in a book or on a mug.',
    ],
    [
      ['kolorowy *obrazek*', 'цветная картинка', 'a coloured picture'],
      ['oglądać *obrazki*', 'разглядывать картинки', 'to look at the pictures'],
      ['kubek z *obrazkiem*', 'кружка с картинкой', 'a mug with a picture on it'],
      ['książka bez *obrazków*', 'книга без картинок', 'a book without pictures'],
    ],
    [
      [
        'Córka wkleiła do zeszytu *obrazek* z żyrafą i dorysowała jej wąsy.',
        'Дочка вклеила в тетрадь картинку с жирафом и пририсовала ему усы.',
        'My daughter stuck a picture of a giraffe in her exercise book and drew a moustache on it.',
      ],
      [
        'Zamiast czytać, profesor ogląda *obrazki*, kiedy nikt nie patrzy.',
        'Вместо того чтобы читать, профессор разглядывает картинки, когда никто не смотрит.',
        'Instead of reading, the professor looks at the pictures when nobody’s watching.',
      ],
      [
        'Na *obrazku* widać dom, płot i psa większego od domu.',
        'На картинке дом, забор и собака больше дома.',
        'The picture shows a house, a fence and a dog bigger than the house.',
      ],
    ],
    [
      ['jak z *obrazka*', 'как с картинки', 'as pretty as a picture'],
      ['*obrazek* do pokolorowania', 'картинка-раскраска', 'a colouring picture'],
    ]
  ),
  brzydki: page(
    [
      'Taki, że niemiło na niego patrzeć. Też niemiły albo zły.',
      'Такой, что смотреть неприятно. Ещё о плохой погоде или поступке.',
      'Unpleasant to look at. Also said of bad weather or bad behaviour.',
    ],
    [
      ['*brzydka* pogoda', 'плохая погода', 'nasty weather'],
      ['*brzydkie* słowo', 'грубое слово', 'a rude word'],
      ['pogoda jest coraz *brzydsza*', 'погода всё хуже', 'the weather is getting nastier'],
      ['to było *brzydkie* zagranie', 'это был некрасивый ход', 'that was a mean trick'],
    ],
    [
      [
        'Ten budynek jest *brzydki*, ale ma świetną piekarnię na parterze.',
        'Это здание уродливое, зато на первом этаже отличная пекарня.',
        'The building is ugly, but there’s a great bakery on the ground floor.',
      ],
      [
        'Nie mów *brzydkich* słów przy babci.',
        'Не говори грубых слов при бабушке.',
        'Don’t use bad words in front of granny.',
      ],
      [
        'Teodor ma w przedpokoju *brzydką* lampę, którą dostał w prezencie, więc z grzeczności zapala ją co wieczór.',
        'У Теодора в прихожей уродливая лампа, которую ему подарили, так что из вежливости он включает её каждый вечер.',
        'Teodor has an ugly lamp in the hall, a present, so out of politeness he switches it on every evening.',
      ],
    ],
    [
      ['*brzydkie* kaczątko', 'гадкий утёнок', 'the ugly duckling'],
      ['*brzydki* nawyk', 'дурная привычка', 'a bad habit'],
    ]
  ),
  płuco: page(
    [
      'Narząd w klatce piersiowej, którym się oddycha.',
      'Орган в грудной клетке, которым дышат.',
      'The organ in your chest that you breathe with.',
    ],
    [
      ['zdrowe *płuca*', 'здоровые лёгкие', 'healthy lungs'],
      ['badanie *płuc*', 'обследование лёгких', 'a lung test'],
      ['oddychać pełnymi *płucami*', 'дышать полной грудью', 'to breathe deeply'],
      ['ból w lewym *płucu*', 'боль в левом лёгком', 'a pain in the left lung'],
    ],
    [
      [
        'Po spacerze w lesie *płuca* aż się cieszą.',
        'После прогулки в лесу лёгкие так и радуются.',
        'Your lungs are delighted after a walk in the woods.',
      ],
      [
        'Bociana ma takie *płuca*, że śpiewa bez mikrofonu, a słychać ją w sąsiednim bloku.',
        'У Бочаны такие лёгкие, что она поёт без микрофона, а слышно её в соседнем доме.',
        'Bociana has such lungs that she sings without a microphone and is heard in the next block.',
      ],
      [
        'Lekarka zleciła mi zdjęcie *płuc*.',
        'Врач назначила мне снимок лёгких.',
        'The doctor ordered a chest X-ray for me.',
      ],
    ],
    [
      ['zapalenie *płuc*', 'воспаление лёгких', 'pneumonia'],
      ['krzyczeć ile sił w *płucach*', 'кричать во всё горло', 'to shout at the top of your voice'],
    ],
    [
      'Лёгкое (орган) – płuco, а не «лёгкий» lekki. Воспаление лёгких – zapalenie płuc.',
      'A lung is płuco; lekki means “light”.',
    ]
  ),
  lodówka: page(
    [
      'Szafka, w której jest zimno i trzyma się jedzenie.',
      'Шкаф, внутри которого холодно и хранят еду.',
      'A cold cupboard where you keep food.',
    ],
    [
      ['pusta *lodówka*', 'пустой холодильник', 'an empty fridge'],
      ['wyjąć z *lodówki*', 'вынуть из холодильника', 'to take out of the fridge'],
      ['magnes na *lodówce*', 'магнитик на холодильнике', 'a fridge magnet'],
      ['czyścić *lodówkę*', 'мыть холодильник', 'to clean the fridge'],
    ],
    [
      [
        'W *lodówce* zostało pół cytryny i musztarda, więc idę na zakupy.',
        'В холодильнике осталось пол-лимона и горчица, так что иду за покупками.',
        'All that’s left in the fridge is half a lemon and some mustard, so I’m off to the shops.',
      ],
      [
        'Szarlotka trzyma w *lodówce* ciasto, którego nie wolno ruszać do niedzieli.',
        'Шарлотка держит в холодильнике пирог, который нельзя трогать до воскресенья.',
        'Szarlotka keeps a cake in the fridge that nobody may touch till Sunday.',
      ],
      [
        'Nowa *lodówka* jest tak cicha, że sprawdzam, czy działa.',
        'Новый холодильник такой тихий, что я проверяю, работает ли он.',
        'The new fridge is so quiet that I check whether it’s working.',
      ],
    ],
    [
      ['włożyć do *lodówki*', 'поставить в холодильник', 'to put in the fridge'],
      ['drzwi *lodówki*', 'дверца холодильника', 'the fridge door'],
    ],
    [
      'Морозилка – zamrażarka, а lód – лёд. Lodówka – холодильник целиком.',
      'A freezer is zamrażarka; lodówka is the fridge.',
    ]
  ),
  lew: page(
    [
      'Duży drapieżny kot; samiec ma grzywę. Też znak zodiaku.',
      'Большой хищный кот, у самца грива. А ещё знак зодиака.',
      'A large wild cat; the male has a mane. Also a star sign.',
    ],
    [
      ['ryk *lwa*', 'рык льва', 'a lion’s roar'],
      ['zdjęcie *lwów*', 'фото львов', 'a photo of lions'],
      ['walczyć jak *lew*', 'биться как лев', 'to fight like a lion'],
      ['film o młodym *lwie*', 'фильм о молодом льве', 'a film about a young lion'],
    ],
    [
      [
        '*Lwy* na pomniku przed biblioteką wyglądają na bardzo znudzone.',
        'Львы на памятнике перед библиотекой выглядят очень скучающими.',
        'The lions on the monument outside the library look very bored.',
      ],
      [
        'Karolina jest spod znaku *Lwa*, więc lubi być w centrum uwagi.',
        'Каролина по знаку Лев, так что любит быть в центре внимания.',
        'Karolina is a Leo, so she likes being the centre of attention.',
      ],
      [
        'Dziecko udaje *lwa* i ryczy na listonosza.',
        'Ребёнок изображает льва и рычит на почтальона.',
        'The child is pretending to be a lion and roaring at the postman.',
      ],
    ],
    [
      ['*lew* morski', 'морской лев', 'a sea lion'],
      ['*lew* salonowy', 'светский лев', 'a society darling'],
    ],
    [
      'Лев по-польски lew, но род. падеж lwa, без «e». А «львиная доля» – lwia część.',
      'The genitive drops the e: lwa. The lion’s share is lwia część.',
    ]
  ),
  sekretarz: page(
    [
      'Osoba, która w organizacji prowadzi dokumenty i notatki. Też wysoka funkcja.',
      'Тот, кто в организации ведёт бумаги и протоколы. А ещё высокая должность.',
      'Somebody who keeps the papers and minutes of an organisation. Also a high official post.',
    ],
    [
      ['*sekretarz* stowarzyszenia', 'секретарь общества', 'the secretary of an association'],
      ['funkcja *sekretarza*', 'должность секретаря', 'the post of secretary'],
      ['zostać *sekretarzem*', 'стать секретарём', 'to become secretary'],
      ['wybrać nowych *sekretarzy*', 'избрать новых секретарей', 'to elect new secretaries'],
    ],
    [
      [
        'Wybraliśmy Teodora na *sekretarza*, bo jako jedyny ma długopis.',
        'Мы выбрали Теодора секретарём, потому что ручка есть только у него.',
        'We elected Teodor secretary because he is the only one with a pen.',
      ],
      [
        '*Sekretarz* generalny organizacji wystąpił w wiadomościach.',
        'Генеральный секретарь организации выступил в новостях.',
        'The secretary-general of the organisation appeared on the news.',
      ],
      [
        'Proszę przesłać dokumenty do *sekretarza* komisji.',
        'Пришлите, пожалуйста, документы секретарю комиссии.',
        'Please send the documents to the committee secretary.',
      ],
    ],
    [
      ['*sekretarz* generalny', 'генеральный секретарь', 'the secretary-general'],
      [
        '*sekretarz* stanu',
        'статс-секретарь, в Польше – замминистра',
        'a secretary of state, in Poland a deputy minister',
      ],
    ],
    [
      'Секретарша в офисе – sekretarka. Sekretarz – это должность в организации или власти.',
      'An office secretary is usually sekretarka; sekretarz is an official post.',
    ]
  ),
  umożliwić: page(
    [
      'Sprawić, że coś staje się możliwe.',
      'Сделать так, чтобы что-то стало возможным.',
      'To make something possible for somebody.',
    ],
    [
      [
        '*umożliwić* komuś pracę',
        'дать кому-то возможность работать',
        'to enable somebody to work',
      ],
      [
        'aplikacja *umożliwia* płatność telefonem',
        'приложение позволяет платить телефоном',
        'the app lets you pay by phone',
      ],
      [
        'to *umożliwiło* mi wyjazd',
        'это позволило мне уехать',
        'that made it possible for me to go',
      ],
      [
        'chcemy *umożliwiać* dzieciom naukę',
        'мы хотим давать детям возможность учиться',
        'we want to give children the chance to learn',
      ],
    ],
    [
      [
        'Praca zdalna *umożliwia* mi mieszkanie na wsi.',
        'Удалённая работа позволяет мне жить в деревне.',
        'Remote work lets me live in the country.',
      ],
      [
        'Nowe przepisy *umożliwią* złożenie wniosku przez internet.',
        'Новые правила позволят подать заявление через интернет.',
        'The new rules will make it possible to apply online.',
      ],
      [
        'Sąsiad pożyczył nam drabinę i tym samym *umożliwił* malowanie sufitu, niestety.',
        'Сосед одолжил нам стремянку и тем самым, увы, сделал возможной покраску потолка.',
        'The neighbour lent us a ladder, thereby making it possible to paint the ceiling, alas.',
      ],
    ],
    [
      ['*umożliwić* dostęp', 'открыть доступ', 'to give access'],
      ['*umożliwić* kontakt', 'дать возможность связаться', 'to make contact possible'],
    ],
    [
      'Кому – дательный, а дальше существительное, не глагол: umożliwić mi wyjazd, а не „umożliwić mi wyjechać”.',
      'The person goes in the dative, then comes a noun, not a verb: umożliwić mi wyjazd, not “umożliwić mi wyjechać”.',
    ]
  ),
  skrót: page(
    [
      'Krótsza droga albo krótsza forma słowa.',
      'Более короткая дорога или укороченная запись слова.',
      'A shorter way somewhere, or a shortened form of a word.',
    ],
    [
      ['pójść na *skróty*', 'срезать путь', 'to take a shortcut'],
      ['opowiedz w *skrócie*', 'расскажи вкратце', 'tell me the short version'],
      ['*skrót* klawiszowy', 'горячая клавиша', 'a keyboard shortcut'],
      ['nie znam tego *skrótu*', 'я не знаю этого сокращения', 'I don’t know that abbreviation'],
    ],
    [
      [
        'W wiadomościach pokazali *skrót* całego meczu.',
        'В новостях показали обзор всего матча.',
        'The news showed the highlights of the whole match.',
      ],
      [
        'Teodor nie chodzi na *skróty*, nawet gdy chodnik robi koło.',
        'Теодор не срезает путь, даже когда тротуар идёт по кругу.',
        'Teodor never takes shortcuts, even when the pavement goes round in a circle.',
      ],
      [
        'W *skrócie*: pociąg odwołany, autobus zastępczy też.',
        'Если коротко: поезд отменили, автобус вместо него тоже.',
        'In short: the train is cancelled, and so is the replacement bus.',
      ],
    ],
    [
      ['pisać *skrótami*', 'писать сокращениями', 'to write in abbreviations'],
      ['droga na *skróty*', 'короткая дорога напрямик', 'a shortcut'],
    ],
    [
      '«Сокращение штата» – это zwolnienia или redukcja etatów, а не skrót.',
      'Job cuts are zwolnienia, not a skrót.',
    ]
  ),
  osobowość: page(
    [
      'To, jaki ktoś jest w środku: charakter i sposób bycia.',
      'То, какой человек внутри: характер и манера себя вести.',
      'What a person is like inside: their character and ways.',
    ],
    [
      ['silna *osobowość*', 'сильная личность', 'a strong personality'],
      ['test *osobowości*', 'тест на тип личности', 'a personality test'],
      ['znane *osobowości*', 'известные личности', 'well-known personalities'],
      ['człowiek z *osobowością*', 'человек с характером', 'a person with character'],
    ],
    [
      [
        'W ankiecie pytają o twoją *osobowość* i o ulubioną pizzę.',
        'В анкете спрашивают про твой характер и любимую пиццу.',
        'The survey asks about your personality and your favourite pizza.',
      ],
      [
        'Profesor mówi, że każda jego doniczka ma inną *osobowość*.',
        'Профессор говорит, что у каждого его цветочного горшка свой характер.',
        'The professor says each of his flowerpots has a different personality.',
      ],
      [
        'Ta gala przyciągnęła wiele *osobowości* świata kultury.',
        'На этот торжественный вечер пришло много известных деятелей культуры.',
        'The gala attracted many well-known figures from the world of culture.',
      ],
    ],
    [
      ['barwna *osobowość*', 'яркая личность', 'a colourful personality'],
      ['rozwój *osobowości*', 'развитие личности', 'personality development'],
    ],
    [
      '«Личные данные» – dane osobowe, а не osobowość.',
      'Personal data is dane osobowe, not osobowość.',
    ]
  ),
  rysunek: page(
    [
      'Coś narysowanego ołówkiem, kredką albo na komputerze.',
      'Что-то, нарисованное карандашом, мелком или на компьютере.',
      'Something drawn with a pencil, a crayon or on a computer.',
    ],
    [
      ['*rysunek* ołówkiem', 'рисунок карандашом', 'a pencil drawing'],
      ['lekcje *rysunku*', 'уроки рисования', 'drawing lessons'],
      ['wystawa *rysunków*', 'выставка рисунков', 'an exhibition of drawings'],
      ['kartka z *rysunkiem*', 'листок с рисунком', 'a sheet with a drawing on it'],
    ],
    [
      [
        'W instrukcji jest pięć *rysunków*, a mnie i tak wyszło półtorej szafy.',
        'В инструкции пять рисунков, а у меня всё равно вышло полтора шкафа.',
        'There are five drawings in the instructions, and I still ended up with a wardrobe and a half.',
      ],
      [
        'Teodor zrobił dokładny *rysunek* kuchni w skali jeden do dwudziestu.',
        'Теодор сделал точный чертёж кухни в масштабе один к двадцати.',
        'Teodor made an exact drawing of the kitchen at a scale of one to twenty.',
      ],
      [
        'Na zajęciach z *rysunku* rysujemy wciąż ten sam dzbanek.',
        'На занятиях по рисунку мы всё рисуем один и тот же кувшин.',
        'In drawing class we keep drawing the same jug.',
      ],
    ],
    [
      ['*rysunek* techniczny', 'технический чертёж', 'a technical drawing'],
      ['*rysunek* satyryczny', 'карикатура', 'a cartoon'],
    ],
    [
      'Рисунок на ткани или обоях – wzór, а не rysunek.',
      'A pattern on fabric or wallpaper is wzór.',
    ]
  ),
  kopalnia: page(
    [
      'Miejsce, gdzie z ziemi wydobywa się węgiel, sól albo złoto.',
      'Место, где из земли добывают уголь, соль или золото.',
      'A place where coal, salt or gold is dug out of the ground.',
    ],
    [
      ['*kopalnia* węgla', 'угольная шахта', 'a coal mine'],
      ['zwiedzić *kopalnię* soli', 'осмотреть соляную шахту', 'to tour a salt mine'],
      ['praca w śląskich *kopalniach*', 'работа на силезских шахтах', 'work in the Silesian mines'],
      ['wejście do *kopalni*', 'вход в шахту', 'the entrance to a mine'],
    ],
    [
      [
        'W Wieliczce zwiedza się *kopalnię* soli i schodzi po wielu schodach.',
        'В Величке осматривают соляную шахту и спускаются по множеству ступенек.',
        'At Wieliczka you tour a salt mine and go down a great many steps.',
      ],
      [
        'Ta strona to prawdziwa *kopalnia* informacji o szlakach w górach.',
        'Этот сайт – настоящий кладезь информации о горных тропах.',
        'This website is a real mine of information on mountain trails.',
      ],
      [
        'Niektóre *kopalnie* zamknięto i dziś są tam muzea.',
        'Некоторые шахты закрыли, и теперь там музеи.',
        'Some mines have been closed and are now museums.',
      ],
    ],
    [
      ['pracować w *kopalni*', 'работать на шахте', 'to work in a mine'],
      ['*kopalnia* pomysłów', 'неиссякаемый источник идей', 'a goldmine of ideas'],
    ]
  ),
  skała: page(
    [
      'Wielka, twarda masa kamienia w górach albo w ziemi.',
      'Огромная твёрдая каменная глыба в горах или в земле.',
      'A great hard mass of stone in the mountains or in the ground.',
    ],
    [
      ['stroma *skała*', 'крутая скала', 'a steep rock'],
      ['stać na *skale*', 'стоять на скале', 'to stand on a rock'],
      ['*skały* nad morzem', 'скалы над морем', 'rocks above the sea'],
      ['rodzaje *skał*', 'виды горных пород', 'kinds of rock'],
    ],
    [
      [
        'Zrobiliśmy zdjęcie na *skale*, a potem baliśmy się zejść.',
        'Мы сфотографировались на скале, а потом боялись слезть.',
        'We had our photo taken on the rock and then were afraid to climb down.',
      ],
      [
        'Ta *skała* z daleka wygląda jak głowa człowieka.',
        'Эта скала издалека похожа на человеческую голову.',
        'From a distance this rock looks like a human head.',
      ],
      [
        'Geolog pokazał nam próbki *skał* sprzed milionów lat.',
        'Геолог показал нам образцы пород возрастом в миллионы лет.',
        'The geologist showed us samples of rock millions of years old.',
      ],
    ],
    [
      ['twardy jak *skała*', 'твёрдый как камень', 'as hard as rock'],
      ['wspinać się po *skałach*', 'лазить по скалам', 'to climb rocks'],
    ],
    [
      'Камешек в руке – kamień, а не skała. Skała – большой массив.',
      'A stone you hold is kamień; skała is a large mass of rock.',
    ]
  ),
  lunch: page(
    [
      'Posiłek w środku dnia, zwykle w pracy.',
      'Приём пищи среди дня, обычно на работе.',
      'A meal in the middle of the day, usually at work.',
    ],
    [
      ['przerwa na *lunch*', 'обеденный перерыв', 'a lunch break'],
      ['po *lunchu*', 'после обеда', 'after lunch'],
      ['umówić się przed *lunchem*', 'договориться перед обедом', 'to meet before lunch'],
      ['ceny *lunchów*', 'цены на ланчи', 'lunch prices'],
    ],
    [
      [
        'W tej knajpie *lunch* z zupą kosztuje trzydzieści złotych.',
        'В этой забегаловке ланч с супом стоит тридцать злотых.',
        'At this place lunch with soup costs thirty zlotys.',
      ],
      [
        'Bociana przychodzi na *lunch* z nutami i śpiewa nad sałatką.',
        'Бочана приходит на обед с нотами и поёт над салатом.',
        'Bociana comes to lunch with her sheet music and sings over her salad.',
      ],
      [
        'Nie mam dziś czasu na *lunch*, zjem coś w drodze.',
        'Мне сегодня некогда обедать, перекушу по дороге.',
        'I’ve no time for lunch today, I’ll eat something on the way.',
      ],
    ],
    [
      ['zjeść *lunch*', 'пообедать', 'to have lunch'],
      ['*lunch* biznesowy', 'деловой обед', 'a business lunch'],
    ],
    [
      'Главный польский obiad – это обед после работы; lunch – перекус-обед в середине дня.',
      'The main Polish meal is obiad, often after work; lunch is a midday break meal.',
    ]
  ),
  uszkodzenie: page(
    [
      'Miejsce, w którym coś jest zepsute.',
      'Место, где что-то сломано или испорчено.',
      'A place where something is broken or spoilt.',
    ],
    [
      ['drobne *uszkodzenie*', 'небольшое повреждение', 'slight damage'],
      ['ślady *uszkodzeń*', 'следы повреждений', 'signs of damage'],
      ['z *uszkodzeniem* obudowy', 'с повреждённым корпусом', 'with a damaged case'],
      ['*uszkodzenia* dachu', 'повреждения крыши', 'damage to the roof'],
    ],
    [
      [
        'Ubezpieczyciel chce zdjęć każdego *uszkodzenia*.',
        'Страховщик требует фотографии каждого повреждения.',
        'The insurer wants photos of each bit of damage.',
      ],
      [
        'Burza spowodowała poważne *uszkodzenia* linii energetycznej.',
        'Гроза сильно повредила линию электропередачи.',
        'The storm seriously damaged the power line.',
      ],
      [
        '*Uszkodzenie* na ekranie wygląda jak mapa Wisły, ale telefon działa.',
        'Повреждение на экране похоже на карту Вислы, но телефон работает.',
        'The damage on the screen looks like a map of the Vistula, but the phone works.',
      ],
    ],
    [
      ['zgłosić *uszkodzenie*', 'сообщить о повреждении', 'to report damage'],
      ['*uszkodzenie* sprzętu', 'поломка оборудования', 'damage to equipment'],
    ],
    [
      'Повредить вещь – uszkodzić, а повредить здоровью – zaszkodzić: uszkodzić auto, но zaszkodzić zdrowiu.',
      'To damage a thing is uszkodzić; to be bad for somebody’s health is zaszkodzić zdrowiu.',
    ]
  ),
  chemiczny: page(
    [
      'Związany z chemią albo zrobiony sztucznie w fabryce.',
      'Связанный с химией или полученный искусственно на заводе.',
      'To do with chemistry, or made artificially in a factory.',
    ],
    [
      ['wzór *chemiczny*', 'химическая формула', 'a chemical formula'],
      ['pralnia *chemiczna*', 'химчистка', 'a dry cleaner’s'],
      ['skład *chemiczny* wody', 'химический состав воды', 'the chemical make-up of water'],
      ['środki *chemiczne*', 'химические средства', 'chemical products'],
    ],
    [
      [
        'Środki *chemiczne* trzymaj wysoko, żeby dzieci ich nie dosięgły.',
        'Химические средства держи повыше, чтобы дети не дотянулись.',
        'Keep chemical products high up, where children can’t reach them.',
      ],
      [
        'Płaszcz oddam do pralni *chemicznej*, bo w pralce skurczy się do rozmiaru psa.',
        'Пальто сдам в химчистку, а то в машинке оно сядет до собачьего размера.',
        'I’ll take the coat to the dry cleaner’s, or in the washing machine it will shrink to dog size.',
      ],
      [
        'To była zwykła reakcja *chemiczna*, choć wyglądała jak magia.',
        'Это была обычная химическая реакция, хотя выглядела как волшебство.',
        'It was an ordinary chemical reaction, though it looked like magic.',
      ],
    ],
    [
      ['reakcja *chemiczna*', 'химическая реакция', 'a chemical reaction'],
      ['związek *chemiczny*', 'химическое соединение', 'a chemical compound'],
    ]
  ),
  rozpoczęcie: page(
    [
      'Moment albo czynność, kiedy coś się zaczyna.',
      'Момент или действие, когда что-то начинают.',
      'The moment or act of beginning something.',
    ],
    [
      ['*rozpoczęcie* roku', 'начало учебного года', 'the start of the school year'],
      ['przed *rozpoczęciem* zajęć', 'до начала занятий', 'before classes start'],
      [
        'pomoc przy *rozpoczęciu* działalności',
        'помощь при открытии своего дела',
        'help with starting a business',
      ],
      ['od *rozpoczęcia* pracy', 'с начала работы', 'since starting work'],
    ],
    [
      [
        'Przed *rozpoczęciem* filmu proszę wyciszyć telefony.',
        'Перед началом фильма, пожалуйста, отключите звук телефонов.',
        'Please silence your phones before the film starts.',
      ],
      [
        'Szarlotka upiekła tort z okazji *rozpoczęcia* remontu.',
        'Шарлотка испекла торт по случаю начала ремонта.',
        'Szarlotka baked a cake to mark the start of the renovation.',
      ],
      [
        'Termin *rozpoczęcia* budowy przesunięto na wiosnę.',
        'Срок начала стройки перенесли на весну.',
        'The start of construction has been put back to spring.',
      ],
    ],
    [
      ['data *rozpoczęcia*', 'дата начала', 'a start date'],
      ['uroczyste *rozpoczęcie*', 'торжественное открытие', 'an opening ceremony'],
    ],
    [
      'Начало чего-то как период – początek (początek maja). Rozpoczęcie – официальный старт, открытие.',
      'The beginning of a period is początek. Rozpoczęcie is the act of starting.',
    ]
  ),
  'zorientować się': page(
    [
      'Nagle coś zrozumieć albo wiedzieć, gdzie się jest i co się dzieje.',
      'Вдруг что-то понять или разобраться, где ты и что происходит.',
      'To suddenly realise something, or to know where you are and what is going on.',
    ],
    [
      ['szybko *się zorientował*', 'он быстро сообразил', 'he quickly caught on'],
      ['*zorientuję się* w cenach', 'я разузнаю цены', 'I’ll find out about prices'],
      ['nie *orientuję się* w tym', 'я в этом не разбираюсь', 'I don’t know much about this'],
      ['*zorientowali się* za późno', 'они спохватились слишком поздно', 'they realised too late'],
    ],
    [
      [
        'Kto *się orientuje*, o której przyjedzie pociąg?',
        'Кто-нибудь знает, когда придёт поезд?',
        'Does anyone know when the train gets in?',
      ],
      [
        'Po kwadransie *zorientowaliśmy się*, że stoimy w złej kolejce.',
        'Через четверть часа мы поняли, что стоим не в той очереди.',
        'After a quarter of an hour we realised we were in the wrong queue.',
      ],
      [
        'W nowym mieście trudno *się zorientować* bez mapy.',
        'В новом городе трудно сориентироваться без карты.',
        'It’s hard to find your way around a new town without a map.',
      ],
    ],
    [
      ['*orientować się* w temacie', 'разбираться в теме', 'to be up on a subject'],
      ['*zorientować się* w sytuacji', 'разобраться в ситуации', 'to get the picture'],
    ],
    [
      'Zorientować się – «понять, заметить». «Ориентироваться на кого-то» – wzorować się na kimś.',
      'Zorientować się means to realise. To model yourself on somebody is wzorować się.',
    ]
  ),
  negatywny: page(
    [
      'Taki na „nie”: zły, przeciwny. O wyniku: nie znaleziono tego, czego szukano.',
      'Со знаком минус: плохой, против, или анализ ничего не нашёл.',
      'The “no” kind: bad, against, or a test that found nothing.',
    ],
    [
      ['*negatywny* wynik', 'отрицательный результат', 'a negative result'],
      ['*negatywna* ocena', 'отрицательная оценка', 'a poor rating'],
      ['*negatywne* emocje', 'негативные эмоции', 'negative emotions'],
      ['z *negatywnym* skutkiem', 'с плохими последствиями', 'with a bad effect'],
    ],
    [
      [
        'Bociana przeczytała dwie *negatywne* recenzje i przestała czytać wszystkie.',
        'Бочана прочитала две плохие рецензии и перестала читать все.',
        'Bociana read two bad reviews and stopped reading them all.',
      ],
      [
        'Hałas ma *negatywny* wpływ na sen i na sąsiadów.',
        'Шум плохо влияет на сон и на соседей.',
        'Noise has a bad effect on sleep and on the neighbours.',
      ],
      [
        'Urząd wydał decyzję *negatywną*, ale można się od niej odwołać.',
        'Ведомство приняло отрицательное решение, но его можно обжаловать.',
        'The office turned it down, but you can appeal.',
      ],
    ],
    [
      ['*negatywny* wpływ', 'отрицательное влияние', 'a negative effect'],
      ['*negatywna* odpowiedź', 'отрицательный ответ', 'a negative reply'],
    ],
    [
      '«Отрицательная температура» по-польски ujemna, а не negatywna.',
      'Sub-zero temperature is ujemna, not negatywna.',
    ]
  ),
  romantyczny: page(
    [
      'Pełen uczuć i nastroju, jak w filmie o miłości.',
      'Полный чувств и настроения, как в фильме о любви.',
      'Full of feeling and mood, like a love film.',
    ],
    [
      ['*romantyczny* wieczór', 'романтический вечер', 'a romantic evening'],
      ['komedia *romantyczna*', 'романтическая комедия', 'a romantic comedy'],
      ['w *romantycznym* nastroju', 'в романтичном настроении', 'in a romantic mood'],
      ['*romantyczne* wiersze', 'романтические стихи', 'romantic poems'],
    ],
    [
      [
        'On jest mało *romantyczny*: na rocznicę kupił żonie odkurzacz.',
        'Он не особо романтичен: на годовщину купил жене пылесос.',
        'He isn’t very romantic: for their anniversary he bought his wife a vacuum cleaner.',
      ],
      [
        'Obejrzeliśmy *romantyczny* film i oboje płakaliśmy, ja trochę bardziej.',
        'Мы посмотрели романтический фильм, и оба плакали, я чуть сильнее.',
        'We watched a romantic film and both cried, I a little more.',
      ],
      [
        'Profesor jest *romantyczny* i pisze wiersze na rachunkach za gaz.',
        'Профессор – романтик и пишет стихи на счетах за газ.',
        'The professor is romantic and writes poems on gas bills.',
      ],
    ],
    [
      ['*romantyczna* miłość', 'романтическая любовь', 'romantic love'],
      ['*romantyczny* spacer', 'романтическая прогулка', 'a romantic stroll'],
    ]
  ),
  zabezpieczenie: page(
    [
      'Coś, co chroni przed kradzieżą, szkodą albo stratą.',
      'То, что защищает от кражи, ущерба или потерь.',
      'Something that protects against theft, harm or loss.',
    ],
    [
      ['*zabezpieczenie* przed kradzieżą', 'защита от кражи', 'protection against theft'],
      ['brak *zabezpieczeń*', 'отсутствие защиты', 'a lack of safeguards'],
      ['*zabezpieczenia* w banku', 'системы защиты в банке', 'the bank’s security measures'],
      ['z dobrym *zabezpieczeniem*', 'с хорошей защитой', 'with good protection'],
    ],
    [
      [
        'Strona ma nowe *zabezpieczenia*, więc sam nie mogę się zalogować.',
        'На сайте новая защита, так что теперь и я сам не могу войти.',
        'The site has new security, so now I can’t log in myself.',
      ],
      [
        'Drzwi mają dodatkowe *zabezpieczenie* w postaci łańcuszka.',
        'У двери есть дополнительная защита – цепочка.',
        'The door has extra security in the form of a chain.',
      ],
      [
        'Oszczędności to *zabezpieczenie* na czarną godzinę.',
        'Сбережения – это подушка безопасности на чёрный день.',
        'Savings are a cushion for a rainy day.',
      ],
    ],
    [
      ['*zabezpieczenie* kredytu', 'обеспечение кредита', 'security for a loan'],
      ['*zabezpieczenie* przeciwpożarowe', 'противопожарная защита', 'fire protection'],
    ],
    [
      'От чего защита – przed и творительный: przed kradzieżą, а не od.',
      'It takes przed with the instrumental: przed kradzieżą.',
    ]
  ),
  szósty: page(
    ['Numer sześć w kolejności.', 'Тот, что идёт под номером шесть.', 'Number six in order.'],
    [
      ['*szóste* piętro', 'седьмой этаж', 'the sixth floor'],
      ['*szósty* maja', 'шестое мая', 'the sixth of May'],
      ['o *szóstej* rano', 'в шесть утра', 'at six in the morning'],
      ['za *szóstym* razem', 'с шестого раза', 'at the sixth attempt'],
    ],
    [
      [
        'Pociąg do Krakowa odjeżdża o *szóstej* czterdzieści.',
        'Поезд в Краков отправляется в шесть сорок.',
        'The train to Kraków leaves at six forty.',
      ],
      [
        'Teodor zdał egzamin na prawo jazdy za *szóstym* razem i ogłosił to całej klatce.',
        'Теодор сдал на права с шестого раза и объявил об этом всему подъезду.',
        'Teodor passed his driving test at the sixth attempt and told the whole stairwell.',
      ],
      [
        'Dziecko kończy w tym roku *szóstą* klasę.',
        'Ребёнок в этом году заканчивает шестой класс.',
        'The child is finishing sixth grade this year.',
      ],
    ],
    [
      ['*szósty* zmysł', 'шестое чувство', 'a sixth sense'],
      ['*szósta* rano', 'шесть утра', 'six in the morning'],
    ],
    [
      'Szóste piętro – это русский седьмой этаж: первый по-польски parter. «В шесть часов» – o szóstej.',
      'Floors are counted as in Britain: parter is the ground floor. At six is o szóstej, with an ordinal.',
    ]
  ),
  majątek: page(
    [
      'Wszystko, co ktoś ma: pieniądze, domy, rzeczy. Też bardzo dużo pieniędzy.',
      'Всё, что есть у человека: деньги, дома, вещи. Ещё – огромная сумма.',
      'Everything somebody owns: money, houses, things. Also a huge sum.',
    ],
    [
      ['dorobić się *majątku*', 'нажить состояние', 'to make a fortune'],
      ['zarządzać *majątkiem*', 'управлять имуществом', 'to manage property'],
      ['duże *majątki*', 'крупные состояния', 'large fortunes'],
      ['stracili cały *majątek*', 'они потеряли всё состояние', 'they lost all they had'],
    ],
    [
      [
        'Nowe opony to teraz *majątek*.',
        'Новые шины сейчас стоят целое состояние.',
        'New tyres cost a fortune now.',
      ],
      [
        'Po rozwodzie dzielili *majątek* przez dwa lata, a najdłużej kłócili się o ekspres do kawy.',
        'После развода они два года делили имущество и дольше всего спорили из-за кофемашины.',
        'After the divorce they spent two years dividing their property and argued longest over the coffee machine.',
      ],
      [
        'Prezydent miasta musi ujawnić swój *majątek*.',
        'Мэр города обязан раскрыть своё имущество.',
        'The mayor has to disclose their assets.',
      ],
    ],
    [
      ['kosztować *majątek*', 'стоить целое состояние', 'to cost a fortune'],
      ['*majątek* ruchomy', 'движимое имущество', 'movable property'],
    ],
    ['«Состояние» здоровья – stan, а не majątek.', 'A state of health is stan, not majątek.']
  ),
  ciągły: page(
    [
      'Taki, który trwa bez przerwy albo wraca raz za razem.',
      'Такой, что не прекращается или повторяется снова и снова.',
      'Going on without a break, or coming back again and again.',
    ],
    [
      ['*ciągły* hałas', 'постоянный шум', 'constant noise'],
      ['*ciągła* zmiana planów', 'вечная смена планов', 'endless changes of plan'],
      ['linia *ciągła*', 'сплошная линия', 'a solid line'],
      ['w *ciągłym* ruchu', 'в постоянном движении', 'always on the move'],
    ],
    [
      [
        'Przez te *ciągłe* opóźnienia zacząłem brać do pociągu kołdrę.',
        'Из-за этих вечных опозданий я стал брать в поезд одеяло.',
        'Because of these endless delays I’ve started taking a duvet on the train.',
      ],
      [
        'Kierowca nie może przekraczać *ciągłej* linii.',
        'Водителю нельзя пересекать сплошную линию.',
        'A driver must not cross a solid line.',
      ],
      [
        'Dzejson żyje w *ciągłym* pośpiechu, ale fryzurę ma zawsze idealną.',
        'Джейсон вечно спешит, но причёска у него всегда идеальная.',
        'Dzejson is always in a rush, but his hair is always perfect.',
      ],
    ],
    [
      ['*ciągły* stres', 'постоянный стресс', 'constant stress'],
      ['w trybie *ciągłym*', 'круглосуточно, без остановки', 'non-stop'],
    ],
    ['«Сплошная» линия на дороге – linia ciągła.', 'A solid road line is linia ciągła.']
  ),
  biurko: page(
    [
      'Stół do pracy i nauki, często z szufladami.',
      'Стол, за которым работают или учатся, часто с ящиками.',
      'A table for work or study, often with drawers.',
    ],
    [
      ['siedzieć przy *biurku*', 'сидеть за столом', 'to sit at a desk'],
      ['szuflada *biurka*', 'ящик стола', 'a desk drawer'],
      ['kupić nowe *biurko*', 'купить новый письменный стол', 'to buy a new desk'],
      ['kable pod *biurkiem*', 'провода под столом', 'the cables under the desk'],
    ],
    [
      [
        'W szufladzie *biurka* leży dziesięć długopisów i żaden nie pisze.',
        'В ящике стола лежат десять ручек, и ни одна не пишет.',
        'There are ten pens in the desk drawer and none of them writes.',
      ],
      [
        'Kierownik prosi, żeby nie jeść przy *biurkach*.',
        'Начальник просит не есть за рабочими столами.',
        'The manager asks people not to eat at their desks.',
      ],
      [
        'Karolina przykleiła do *biurka* kartkę z hasłem i nazywa to ochroną.',
        'Каролина приклеила к столу бумажку с паролем и называет это защитой.',
        'Karolina has stuck a note with her password to her desk and calls it security.',
      ],
    ],
    [
      ['praca za *biurkiem*', 'сидячая работа за столом', 'desk work'],
      ['*biurko* z szufladami', 'стол с ящиками', 'a desk with drawers'],
    ],
    ['Обеденный стол – stół, письменный – biurko.', 'A dining table is stół; a desk is biurko.']
  ),
  obrzydliwy: page(
    [
      'Taki, że aż robi się niedobrze.',
      'Такой, что аж тошнит от одного вида или запаха.',
      'So nasty that it makes you feel sick.',
    ],
    [
      ['*obrzydliwy* smak', 'мерзкий вкус', 'a disgusting taste'],
      ['*obrzydliwa* pogoda', 'мерзкая погода', 'foul weather'],
      ['coś *obrzydliwego*', 'что-то отвратительное', 'something revolting'],
      [
        'nie jedz tych *obrzydliwych* żelków',
        'не ешь эти гадкие мармеладки',
        'don’t eat those revolting jellies',
      ],
    ],
    [
      [
        'Proszę wynieść ten *obrzydliwy* worek, stoi tu od niedzieli.',
        'Вынесите этот мерзкий мешок, он стоит тут с воскресенья.',
        'Please take that revolting bag out, it has been here since Sunday.',
      ],
      [
        'Ogórki z dżemem to *obrzydliwe* połączenie, a Szarlotka je i mówi, że pyszne.',
        'Огурцы с вареньем – мерзкое сочетание, а Шарлотка ест и говорит, что вкусно.',
        'Cucumbers with jam are a revolting combination, yet Szarlotka eats them and says they’re delicious.',
      ],
      [
        'To było *obrzydliwe* zachowanie i powinien przeprosić.',
        'Это было отвратительное поведение, и ему следует извиниться.',
        'That was disgusting behaviour and he should apologise.',
      ],
    ],
    [
      ['*obrzydliwy* zapach', 'отвратительный запах', 'a revolting smell'],
      ['*obrzydliwy* typ', 'отвратительный тип', 'a disgusting character'],
    ]
  ),
  pierścień: page(
    [
      'Duży, ozdobny pierścionek albo coś w kształcie koła.',
      'Крупное украшение на палец или что-то в форме кольца.',
      'A large ornamental ring, or anything ring-shaped.',
    ],
    [
      ['złoty *pierścień*', 'золотой перстень', 'a gold ring'],
      ['*pierścienie* Saturna', 'кольца Сатурна', 'the rings of Saturn'],
      ['film o magicznym *pierścieniu*', 'фильм о волшебном кольце', 'a film about a magic ring'],
      ['pudełko z *pierścieniem*', 'коробочка с перстнем', 'a box with a ring'],
    ],
    [
      [
        'W muzeum leży *pierścień* króla z wielkim rubinem.',
        'В музее лежит королевский перстень с огромным рубином.',
        'A king’s ring with a huge ruby lies in the museum.',
      ],
      [
        'Miasto otacza *pierścień* obwodnicy, więc ciężarówki omijają centrum.',
        'Город окружён кольцом объездной дороги, так что грузовики минуют центр.',
        'A ring road encircles the city, so lorries bypass the centre.',
      ],
      [
        'Bociana zgubiła *pierścień* w cieście i cały chór jadł bardzo ostrożnie.',
        'Бочана уронила перстень в тесто, и весь хор ел пирог очень осторожно.',
        'Bociana lost her ring in the cake and the whole choir ate very carefully.',
      ],
    ],
    [
      ['*pierścień* z rubinem', 'перстень с рубином', 'a ruby ring'],
      ['zdjąć *pierścień* z palca', 'снять перстень с пальца', 'to take a ring off your finger'],
    ],
    [
      'Обручальное кольцо – obrączka, помолвочное – pierścionek. Pierścień – крупный перстень. Кольца на срезе дерева – słoje.',
      'A wedding ring is obrączka, an engagement ring pierścionek. Tree rings are słoje.',
    ]
  ),
  ślepy: page(
    [
      'Taki, który nie widzi. Ulica ślepa to taka bez wyjścia.',
      'Тот, кто не видит. А ślepa ulica – это тупик.',
      'Unable to see. A ślepa street is a dead end.',
    ],
    [
      ['*ślepy* pies', 'слепой пёс', 'a blind dog'],
      ['*ślepa* uliczka', 'тупик', 'a dead end'],
      ['*ślepe* kocięta', 'слепые котята', 'blind kittens'],
      ['*ślepa* wiara w nawigację', 'слепая вера в навигатор', 'blind faith in the satnav'],
    ],
    [
      [
        'Kocięta rodzą się *ślepe* i otwierają oczy po tygodniu lub dwóch.',
        'Котята рождаются слепыми и открывают глаза через неделю-две.',
        'Kittens are born blind and open their eyes after a week or two.',
      ],
      [
        'Ta ulica jest *ślepa*, trzeba zawrócić.',
        'Эта улица тупиковая, надо разворачиваться.',
        'This street is a dead end, we have to turn round.',
      ],
      [
        'Nie jestem *ślepy*, widzę, kto wyjadł krem z tortu.',
        'Я не слепой и вижу, кто выел крем из торта.',
        'I’m not blind, I can see who ate the cream off the cake.',
      ],
    ],
    [
      ['*ślepy* na wady', 'слепой к недостаткам', 'blind to faults'],
      ['*ślepy* traf', 'слепой случай', 'pure chance'],
    ],
    [
      'О людях вежливее niewidomy: ślepy звучит резко.',
      'For people niewidomy is polite; ślepy sounds blunt.',
    ]
  ),
  nagi: page(
    [
      'Bez ubrania albo bez żadnego pokrycia.',
      'Без одежды или вообще без всякого покрова.',
      'Without clothes or any covering.',
    ],
    [
      ['*nagi* człowiek', 'голый человек', 'a naked person'],
      ['*naga* prawda', 'голая правда', 'the naked truth'],
      ['*nagie* ściany', 'голые стены', 'bare walls'],
      ['widzieć *nagim* okiem', 'видеть невооружённым глазом', 'to see with the naked eye'],
    ],
    [
      [
        'Po przeprowadzce w pokoju były tylko *nagie* ściany i jedno krzesło.',
        'После переезда в комнате были только голые стены и один стул.',
        'After the move there were only bare walls and one chair in the room.',
      ],
      [
        'W muzeum jest rzeźba *nagiego* sportowca z dyskiem.',
        'В музее есть скульптура обнажённого атлета с диском.',
        'The museum has a sculpture of a naked athlete with a discus.',
      ],
      [
        'Ta gwiazda jest tak jasna, że widać ją *nagim* okiem.',
        'Эта звезда такая яркая, что видна невооружённым глазом.',
        'That star is so bright that you can see it with the naked eye.',
      ],
    ],
    [
      ['*nagie* drzewa', 'голые деревья', 'bare trees'],
      ['*nagie* drzewa', 'голые деревья', 'bare trees'],
    ],
    [
      'Разговорно чаще goły: goła głowa, gołe nogi. Nagi – чуть более книжное.',
      'In everyday speech goły is more common; nagi is a bit literary.',
    ]
  ),
  życiowy: page(
    [
      'Związany z życiem: ważny dla życia albo praktyczny, znany z życia.',
      'Связанный с жизнью: важный в судьбе или взятый из реального опыта.',
      'To do with life: important in your life, or practical and true to life.',
    ],
    [
      ['*życiowa* decyzja', 'важное жизненное решение', 'a life decision'],
      ['*życiowy* partner', 'спутник жизни', 'a life partner'],
      ['doświadczenie *życiowe*', 'житейский опыт', 'life experience'],
      ['kłopoty *życiowe*', 'жизненные неурядицы', 'life’s troubles'],
    ],
    [
      [
        'Po *życiową* radę chodzę do fryzjera, ma najwięcej czasu.',
        'За жизненным советом я хожу к парикмахеру: у него больше всего времени.',
        'For life advice I go to the barber, who has the most time.',
      ],
      [
        'Ta historia jest bardzo *życiowa*: każdy kiedyś zgubił klucze w ostatniej chwili.',
        'Это очень жизненная история: все хоть раз теряли ключи в последний момент.',
        'This story is very true to life: everyone has lost their keys at the last minute once.',
      ],
      [
        'Sportsmenka pobiła w sobotę swój rekord *życiowy*.',
        'Спортсменка в субботу побила свой личный рекорд.',
        'The athlete broke her personal best on Saturday.',
      ],
    ],
    [
      ['rekord *życiowy*', 'личный рекорд', 'a personal best'],
      ['droga *życiowa*', 'жизненный путь', 'a path through life'],
    ]
  ),
  operacyjny: page(
    [
      'Związany z operacją w szpitalu albo z działaniem systemu w komputerze.',
      'Связанный с операцией в больнице или с работой системы в компьютере.',
      'To do with surgery in hospital, or with the system that runs a computer.',
    ],
    [
      ['system *operacyjny*', 'операционная система', 'an operating system'],
      ['sala *operacyjna*', 'операционная', 'an operating theatre'],
      ['zysk *operacyjny*', 'операционная прибыль', 'operating profit'],
      ['na stole *operacyjnym*', 'на операционном столе', 'on the operating table'],
    ],
    [
      [
        'Pielęgniarka zawiozła pacjentkę na salę *operacyjną* punktualnie o ósmej.',
        'Медсестра отвезла пациентку в операционную ровно в восемь.',
        'The nurse took the patient to the operating theatre at eight sharp.',
      ],
      [
        'Informatyk zaktualizował systemy *operacyjne* w całym biurze.',
        'Айтишник обновил операционные системы во всём офисе.',
        'The IT man has updated the operating systems all over the office.',
      ],
      [
        'Firma ogłosiła rekordowy zysk *operacyjny*.',
        'Фирма объявила о рекордной операционной прибыли.',
        'The company announced a record operating profit.',
      ],
    ],
    [
      ['blok *operacyjny*', 'операционный блок', 'a surgical unit'],
      ['koszty *operacyjne*', 'операционные расходы', 'operating costs'],
    ]
  ),
  odkrycie: page(
    [
      'Coś, o czym wcześniej nikt nie wiedział, a teraz już wiadomo.',
      'То, о чём раньше никто не знал, а теперь знает.',
      'Something nobody knew about before and now does.',
    ],
    [
      ['ważne *odkrycie*', 'важное открытие', 'an important discovery'],
      ['dokonać *odkrycia*', 'сделать открытие', 'to make a discovery'],
      ['po *odkryciu* skarbu', 'после находки клада', 'after finding the treasure'],
      ['lista wielkich *odkryć*', 'список великих открытий', 'a list of great discoveries'],
    ],
    [
      [
        'Ten aktor to *odkrycie* sezonu, wcześniej grał drzewo.',
        'Этот актёр – открытие сезона: раньше он играл дерево.',
        'This actor is the find of the season; before that he played a tree.',
      ],
      [
        '*Odkrycie* penicyliny zmieniło medycynę.',
        'Открытие пенициллина изменило медицину.',
        'The discovery of penicillin changed medicine.',
      ],
      [
        'Profesor opowiada o swoich *odkryciach* w bibliotece.',
        'Профессор рассказывает о своих находках в библиотеке.',
        'The professor talks about his discoveries in the library.',
      ],
    ],
    [
      ['naukowe *odkrycie*', 'научное открытие', 'a scientific discovery'],
      ['*odkrycie* geograficzne', 'географическое открытие', 'a geographical discovery'],
    ],
    [
      '«Открытие» магазина – otwarcie, а не odkrycie. Odkrycie – только находка неизвестного.',
      'The opening of a shop is otwarcie. Odkrycie is a discovery.',
    ]
  ),
  komputerowy: page(
    ['Związany z komputerem.', 'Всё, что связано с компьютером.', 'Anything to do with computers.'],
    [
      ['gra *komputerowa*', 'компьютерная игра', 'a computer game'],
      ['sklep *komputerowy*', 'компьютерный магазин', 'a computer shop'],
      ['w sieci *komputerowej*', 'в компьютерной сети', 'on a computer network'],
      ['kurs *komputerowy*', 'компьютерные курсы', 'a computer course'],
    ],
    [
      [
        'W bibliotece można skorzystać ze sprzętu *komputerowego*.',
        'В библиотеке можно пользоваться компьютерной техникой.',
        'You can use computer equipment in the library.',
      ],
      [
        'Pan Rudek odmówił udziału w kursie *komputerowym*, bo był w porze drzemki.',
        'Рудек отказался от компьютерных курсов, потому что они совпали с его тихим часом.',
        'Rudek refused the computer course because it fell at nap time.',
      ],
      [
        'Ten film ma świetne efekty *komputerowe*.',
        'В этом фильме отличная компьютерная графика.',
        'The film has great computer effects.',
      ],
    ],
    [
      ['gry *komputerowe*', 'компьютерные игры', 'computer games'],
      ['program *komputerowy*', 'компьютерная программа', 'a computer program'],
    ]
  ),
  blog: page(
    [
      'Strona w internecie, na której ktoś regularnie pisze o swoich sprawach.',
      'Страничка в интернете, где кто-то регулярно пишет о своём.',
      'A web page where somebody writes regularly about their interests.',
    ],
    [
      ['prowadzić *bloga*', 'вести блог', 'to run a blog'],
      ['wpis na *blogu*', 'запись в блоге', 'a blog post'],
      ['czytam kilka *blogów*', 'я читаю несколько блогов', 'I read a few blogs'],
      ['zajmować się *blogiem*', 'заниматься блогом', 'to look after a blog'],
    ],
    [
      [
        'Na *blogu* Szarlotki przepis na sernik ma dwieście komentarzy.',
        'Рецепт чизкейка в блоге Шарлотки набрал двести комментариев.',
        'The cheesecake recipe on Szarlotka’s blog has two hundred comments.',
      ],
      [
        'Ten *blog* pomaga mi w nauce polskiego.',
        'Этот блог помогает мне учить польский.',
        'This blog helps me learn Polish.',
      ],
      [
        'Teodor prowadzi *bloga* o składaniu mebli i każdy wpis ma numerowane śruby.',
        'Теодор ведёт блог о сборке мебели, и в каждом посте шурупы пронумерованы.',
        'Teodor writes a blog about assembling furniture, and every post has numbered screws.',
      ],
    ],
    [
      ['*blog* kulinarny', 'кулинарный блог', 'a food blog'],
      ['*blog* podróżniczy', 'блог о путешествиях', 'a travel blog'],
    ],
    [
      'Поляки говорят и piszę blog, и prowadzę bloga. Второе разговорнее.',
      'Both prowadzić blog and bloga are heard; bloga is more colloquial.',
    ]
  ),
  fotografia: page(
    [
      'Zdjęcie, a także sztuka robienia zdjęć.',
      'Снимок, а ещё искусство фотосъёмки.',
      'A photo, and also the art of taking photos.',
    ],
    [
      ['stara *fotografia*', 'старая фотография', 'an old photograph'],
      ['kurs *fotografii*', 'курсы фотографии', 'a photography course'],
      ['robić *fotografie*', 'делать снимки', 'to take photographs'],
      ['ramka z *fotografią*', 'рамка с фотографией', 'a frame with a photograph'],
    ],
    [
      [
        'W salonie wisi *fotografia* całej rodziny na tle morza.',
        'В гостиной висит фотография всей семьи на фоне моря.',
        'A photo of the whole family by the sea hangs in the living room.',
      ],
      [
        'Interesuję się *fotografią* i noszę aparat nawet po bułki.',
        'Я увлекаюсь фотографией и беру камеру даже за булочками.',
        'I’m into photography and take my camera even when I go for rolls.',
      ],
      [
        'Na wystawie pokazano *fotografie* dawnej Warszawy.',
        'На выставке показали снимки старой Варшавы.',
        'The exhibition showed photographs of old Warsaw.',
      ],
    ],
    [
      ['*fotografia* cyfrowa', 'цифровая фотография', 'digital photography'],
      ['*fotografia* ślubna', 'свадебная фотосъёмка', 'wedding photography'],
    ],
    [
      'В быту чаще говорят zdjęcie; fotografia – официальнее. «Фотограф» – fotograf.',
      'The everyday word is zdjęcie; fotografia is more formal.',
    ]
  ),
  ojczyzna: page(
    [
      'Kraj, z którego ktoś pochodzi i z którym czuje więź.',
      'Страна, откуда человек родом и с которой чувствует связь.',
      'The country you come from and feel tied to.',
    ],
    [
      ['moja *ojczyzna*', 'моя родина', 'my homeland'],
      ['kochać *ojczyznę*', 'любить родину', 'to love your country'],
      ['daleko od *ojczyzny*', 'вдали от родины', 'far from home'],
      ['tęsknić za *ojczyzną*', 'скучать по родине', 'to miss your homeland'],
    ],
    [
      [
        'Włochy to *ojczyzna* pizzy, a mój balkon to jej filia.',
        'Италия – родина пиццы, а мой балкон – её филиал.',
        'Italy is the home of pizza, and my balcony is its branch office.',
      ],
      [
        'W wierszu poeta pisze o utraconej *ojczyźnie*.',
        'В стихотворении поэт пишет об утраченной родине.',
        'In the poem the poet writes about a lost homeland.',
      ],
      [
        'Wielu ludzi mieszka daleko od *ojczyzny* i dzwoni do rodziny co niedzielę.',
        'Многие живут вдали от родины и звонят семье каждое воскресенье.',
        'Many people live far from their homeland and ring their family every Sunday.',
      ],
    ],
    [
      ['druga *ojczyzna*', 'вторая родина', 'a second homeland'],
      ['mała *ojczyzna*', 'малая родина', 'your home region'],
    ]
  ),
  funt: page(
    [
      'Pieniądz w Wielkiej Brytanii, a także dawna jednostka wagi.',
      'Деньги Великобритании, а ещё старая мера веса.',
      'The money of the United Kingdom, and also an old unit of weight.',
    ],
    [
      ['jeden *funt*', 'один фунт', 'one pound'],
      ['pięć *funtów*', 'пять фунтов', 'five pounds'],
      ['kurs *funta*', 'курс фунта', 'the pound exchange rate'],
      ['płacić *funtami*', 'платить фунтами', 'to pay in pounds'],
    ],
    [
      [
        'Czy mogę tu wymienić *funty* na złotówki?',
        'Здесь можно обменять фунты на злотые?',
        'Can I change pounds into zlotys here?',
      ],
      [
        'Siostra przysłała mi z Londynu dwadzieścia *funtów* w kartce urodzinowej.',
        'Сестра прислала мне из Лондона двадцать фунтов в открытке на день рождения.',
        'My sister sent me twenty pounds from London in a birthday card.',
      ],
      [
        'Kurs *funta* spadł, więc kupiłam herbatę na zapas.',
        'Курс фунта упал, и я купила чай про запас.',
        'The pound fell, so I bought tea to have in stock.',
      ],
    ],
    [
      ['*funt* szterling', 'фунт стерлингов', 'the pound sterling'],
      ['cena w *funtach*', 'цена в фунтах', 'a price in pounds'],
    ],
    [
      'Dwa, trzy funty, но pięć funtów. Родительный единственного – funta: kurs funta.',
      'Dwa, trzy funty, but pięć funtów. The genitive singular is funta: kurs funta.',
    ]
  ),
  smutek: page(
    [
      'Uczucie, kiedy jest ci źle i nie masz ochoty się śmiać.',
      'Чувство, когда тяжело на душе и не хочется смеяться.',
      'The feeling when you are unhappy and don’t feel like laughing.',
    ],
    [
      ['czuć *smutek*', 'чувствовать грусть', 'to feel sad'],
      ['ze *smutkiem* w głosie', 'с грустью в голосе', 'with sadness in the voice'],
      ['powód do *smutku*', 'повод для грусти', 'a reason to be sad'],
      ['radości i *smutki*', 'радости и печали', 'joys and sorrows'],
    ],
    [
      [
        'Ze *smutkiem* informujemy, że kawiarnia będzie zamknięta w poniedziałki.',
        'С грустью сообщаем, что по понедельникам кафе не работает.',
        'We are sorry to announce that the café will be closed on Mondays.',
      ],
      [
        'Pies patrzy z takim *smutkiem*, że dostaje drugie śniadanie.',
        'Пёс смотрит с такой тоской, что получает второй завтрак.',
        'The dog looks so sad that he gets a second breakfast.',
      ],
      [
        'Bociana śpiewa o *smutku*, a publiczność szuka chusteczek.',
        'Бочана поёт о печали, а публика ищет платки.',
        'Bociana sings about sorrow and the audience looks for tissues.',
      ],
    ],
    [
      ['głęboki *smutek*', 'глубокая печаль', 'deep sadness'],
      ['pogrążyć się w *smutku*', 'погрузиться в печаль', 'to sink into sadness'],
    ]
  ),
  podążać: page(
    [
      'Iść za kimś albo w jakimś kierunku. Słowo trochę książkowe.',
      'Идти за кем-то или в каком-то направлении. Слово слегка книжное.',
      'To go after somebody or in a certain direction. A slightly literary word.',
    ],
    [
      ['*podążać* za przewodnikiem', 'идти за гидом', 'to follow the guide'],
      ['*podążam* za tobą', 'я иду за тобой', 'I’m right behind you'],
      ['*podążali* na północ', 'они двигались на север', 'they headed north'],
      ['*podążaj* za marzeniami', 'следуй за мечтой', 'follow your dreams'],
    ],
    [
      [
        'Proszę *podążać* za znakami do wyjścia.',
        'Следуйте, пожалуйста, по указателям к выходу.',
        'Please follow the signs to the exit.',
      ],
      [
        'Kaczki *podążały* za kobietą z chlebem przez cały park.',
        'Утки шли за женщиной с хлебом через весь парк.',
        'The ducks followed the woman with the bread right across the park.',
      ],
      [
        'Świat *podąża* naprzód, a mój router stoi w miejscu.',
        'Мир движется вперёд, а мой роутер стоит на месте.',
        'The world moves forward while my router stays put.',
      ],
    ],
    [
      ['*podążać* za modą', 'следить за модой', 'to follow fashion'],
      ['*podążać* swoją drogą', 'идти своим путём', 'to go your own way'],
    ],
    [
      'За кем – za и творительный: za przewodnikiem. А следить глазами или за новостями – śledzić.',
      'It takes za with the instrumental. To track the news is śledzić.',
    ]
  ),
  dokończyć: page(
    [
      'Zrobić do końca to, co się już zaczęło.',
      'Доделать то, что уже начато.',
      'To complete something already started.',
    ],
    [
      ['*dokończ* zupę', 'доешь суп', 'finish your soup'],
      ['*dokończymy* jutro', 'доделаем завтра', 'we’ll finish tomorrow'],
      ['nie *dokończyła* zdania', 'она не договорила фразу', 'she didn’t finish her sentence'],
      ['muszę to *dokończyć*', 'мне надо это доделать', 'I must finish this off'],
    ],
    [
      [
        'Daj mi *dokończyć*, zanim powiesz, że się mylę.',
        'Дай мне договорить, прежде чем скажешь, что я неправ.',
        'Let me finish before you say I’m wrong.',
      ],
      [
        'Robotnicy *dokończyli* chodnik, a tydzień później rozkopali go od nowa.',
        'Рабочие доделали тротуар, а через неделю снова его раскопали.',
        'The workers finished the pavement and dug it up again a week later.',
      ],
      [
        'Profesor *dokończył* wykład, choć wszyscy już stali w drzwiach.',
        'Профессор дочитал лекцию, хотя все уже стояли в дверях.',
        'The professor finished his lecture although everyone was already at the door.',
      ],
    ],
    [
      ['*dokończyć* zdanie', 'договорить фразу', 'to finish a sentence'],
      ['*dokończyć* remont', 'доделать ремонт', 'to finish the renovation'],
    ],
    [
      'Skończyć – просто закончить, dokończyć – довести начатое до конца.',
      'Skończyć is just to finish; dokończyć to complete what was left.',
    ]
  ),
  zamówienie: page(
    [
      'To, co klient wybrał i co trzeba mu przygotować albo przysłać.',
      'То, что покупатель просит приготовить или прислать.',
      'What a buyer asks to have made or sent.',
    ],
    [
      ['złożyć *zamówienie*', 'сделать заказ', 'to place an order'],
      ['numer *zamówienia*', 'номер заказа', 'an order number'],
      ['status *zamówień*', 'статус заказов', 'the status of orders'],
      ['kłopot z *zamówieniem*', 'проблема с заказом', 'a problem with the order'],
    ],
    [
      [
        'Czy mogę jeszcze zmienić *zamówienie*, zanim pójdzie do kuchni?',
        'Можно ещё изменить заказ, пока он не ушёл на кухню?',
        'Can I still change my order before it goes to the kitchen?',
      ],
      [
        'Sklep wysłał e-mail, że *zamówienie* czeka w paczkomacie.',
        'Магазин прислал письмо: заказ ждёт в постамате.',
        'The shop emailed to say the order is waiting at the parcel locker.',
      ],
      [
        'Szarlotka robi torty na *zamówienie* i nigdy nie obiecuje ich na jutro.',
        'Шарлотка делает торты на заказ и никогда не обещает на завтра.',
        'Szarlotka makes cakes to order and never promises them for the next day.',
      ],
    ],
    [
      ['przyjąć *zamówienie*', 'принять заказ', 'to take an order'],
      ['anulować *zamówienie*', 'отменить заказ', 'to cancel an order'],
    ],
    [
      '«Заказать» такси, блюдо – zamówić; «заказать» столик – zarezerwować.',
      'To order is zamówić; to book a table is zarezerwować.',
    ]
  ),
  chwała: page(
    [
      'Wielki szacunek i sława za coś wspaniałego.',
      'Большой почёт и слава за что-то великое.',
      'Great honour and fame for something splendid.',
    ],
    [
      ['*chwała* zwycięzcom', 'слава победителям', 'glory to the winners'],
      ['dla *chwały* klubu', 'во славу клуба', 'for the glory of the club'],
      ['okryć się *chwałą*', 'покрыть себя славой', 'to cover yourself in glory'],
      ['wrócić w *chwale*', 'вернуться со славой', 'to return in triumph'],
    ],
    [
      [
        'Ten sportowiec przyniósł *chwałę* całemu miastu.',
        'Этот спортсмен прославил весь город.',
        'That athlete brought glory to the whole town.',
      ],
      [
        '*Chwała* Bogu, zdążyliśmy na ostatni tramwaj.',
        'Слава богу, мы успели на последний трамвай.',
        'Thank heavens, we caught the last tram.',
      ],
      [
        'Teodor posprzątał garaż i teraz chodzi w *chwale* po całym domu.',
        'Теодор прибрал гараж и теперь ходит по дому героем.',
        'Teodor has tidied the garage and now walks about the house in glory.',
      ],
    ],
    [
      ['*chwała* Bogu', 'слава богу', 'thank goodness'],
      ['chwila *chwały*', 'минута славы', 'a moment of glory'],
    ],
    [
      'Слава певца или актёра – sława, а не chwała. Chwała – возвышенная, торжественная.',
      'A singer’s fame is sława. Chwała is lofty praise.',
    ]
  ),
  areszt: page(
    [
      'Miejsce, gdzie podejrzany czeka na proces. Także sama decyzja sądu, że ma tam być.',
      'Место, где подозреваемый ждёт суда. А ещё само заключение под стражу.',
      'A place where a suspect waits for trial. Also the court’s decision to hold them.',
    ],
    [
      ['trafić do *aresztu*', 'попасть под арест', 'to be taken into custody'],
      ['*areszt* domowy', 'домашний арест', 'house arrest'],
      ['siedzieć w *areszcie*', 'сидеть под арестом', 'to be held in custody'],
      ['grozić komuś *aresztem*', 'грозить кому-то арестом', 'to threaten somebody with arrest'],
    ],
    [
      [
        'Podejrzany spędził w *areszcie* dwa tygodnie, potem wyszedł za kaucją.',
        'Подозреваемый провёл под стражей две недели, потом вышел под залог.',
        'The suspect spent two weeks in custody and was then released on bail.',
      ],
      [
        'Podejrzany nie przyznaje się do winy i na razie pozostaje w *areszcie*.',
        'Подозреваемый не признаёт вину и пока остаётся под стражей.',
        'The suspect denies the charges and remains in custody for now.',
      ],
      [
        'Na lekcji o prawie mówiliśmy, kiedy wolno zastosować *areszt*.',
        'На уроке права мы говорили, когда можно применить арест.',
        'In the law lesson we discussed when arrest may be used.',
      ],
    ],
    [
      ['*areszt* śledczy', 'следственный изолятор', 'a remand centre'],
      ['tymczasowy *areszt*', 'заключение под стражу', 'temporary detention'],
    ],
    [
      'Areszt – обычно до суда, а срок по приговору отбывают в тюрьме: więzienie. Арестовать – aresztować.',
      'Areszt is usually before the trial; a sentence is served in więzienie, prison. To arrest is aresztować.',
    ]
  ),
};
