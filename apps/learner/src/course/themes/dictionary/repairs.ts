import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  narzędzie: page(
    [
      'To, co bierzesz do ręki, żeby coś zrobić albo naprawić.',
      'То, что берут в руки, чтобы что-то сделать или починить.',
      'Something you pick up in order to make or fix a thing.',
    ],
    [
      ['przydatne *narzędzie*', 'полезный инструмент', 'a useful tool'],
      ['skrzynka z *narzędziami*', 'ящик с инструментами', 'a toolbox'],
      [
        'nie mam odpowiednich *narzędzi*',
        'у меня нет подходящих инструментов',
        'I haven’t got the right tools',
      ],
      ['pracować tym *narzędziem*', 'работать этим инструментом', 'to work with this tool'],
      [
        'telefon to teraz *narzędzie* pracy',
        'телефон теперь рабочий инструмент',
        'a phone is a work tool these days',
      ],
    ],
    [
      [
        'Czy mogę pożyczyć od pana jakieś *narzędzie* do przecinania drutu?',
        'Можно одолжить у вас что-нибудь, чем режут проволоку?',
        'Could I borrow something from you that cuts wire?',
      ],
      [
        'Pan Rudek nikomu nie pożycza *narzędzi*, bo ostatnie wróciły do niego po dwóch zimach.',
        'Рудек никому не даёт инструменты, потому что в прошлый раз они вернулись к нему через две зимы.',
        'Rudek lends his tools to nobody, because last time they came back two winters later.',
      ],
      [
        'Odłóż *narzędzia* na miejsce, zanim ktoś na nich usiądzie.',
        'Положи инструменты на место, пока на них кто-нибудь не сел.',
        'Put the tools back before somebody sits on them.',
      ],
    ],
    [
      ['komplet *narzędzi*', 'набор инструментов', 'a set of tools'],
      ['*narzędzia* ogrodowe', 'садовый инвентарь', 'garden tools'],
    ],
    [
      'Музыкальный инструмент – instrument, а пила и отвёртка – narzędzia.',
      'A musical instrument is instrument; a saw and a screwdriver are narzędzia.',
    ]
  ),
  młotek: page(
    [
      'Trzonek i ciężka główka. Służy do wbijania gwoździ, a czasem trafia w palec.',
      'Ручка и тяжёлая головка: забивает гвозди, а иногда попадает по пальцам.',
      'A handle with a heavy head, for driving in nails and now and then finding a finger.',
    ],
    [
      ['gumowy *młotek*', 'резиновый молоток', 'a rubber mallet'],
      ['trzonek *młotka*', 'ручка молотка', 'the handle of a hammer'],
      ['uderz lekko *młotkiem*', 'слегка ударь молотком', 'tap it lightly with a hammer'],
      ['w zestawie nie ma *młotków*', 'в наборе нет молотков', 'there are no hammers in the set'],
      ['nie mamy w domu *młotka*', 'у нас дома нет молотка', 'we haven’t got a hammer at home'],
    ],
    [
      [
        'Pożyczysz mi *młotek* na pół godziny?',
        'Дашь мне молоток на полчаса?',
        'Will you lend me a hammer for half an hour?',
      ],
      [
        'Profesor szukał *młotka* całe popołudnie, a potem powiesił obraz za pomocą buta.',
        'Профессор полдня искал молоток, а потом повесил картину с помощью ботинка.',
        'The professor spent all afternoon looking for the hammer and then hung the picture with the help of a shoe.',
      ],
      [
        'Kotlety rozbij drewnianym *młotkiem*, tym z kuchni, nie tym z piwnicy.',
        'Отбей котлеты деревянным молотком – кухонным, а не тем, что в подвале.',
        'Beat the cutlets with the wooden mallet, the kitchen one, not the one from the cellar.',
      ],
    ],
    [
      ['uderzyć *młotkiem*', 'ударить молотком', 'to hit with a hammer'],
      ['*młotek* do mięsa', 'молоток для отбивания мяса', 'a meat mallet'],
    ]
  ),
  gwóźdź: page(
    [
      'Ostry kawałek metalu z płaską główką, który wbija się w drewno albo w ścianę.',
      'Острый металлический стержень со шляпкой: его забивают в дерево или в стену.',
      'A sharp piece of metal with a flat head that you hammer into wood or a wall.',
    ],
    [
      ['długi *gwóźdź*', 'длинный гвоздь', 'a long nail'],
      ['łebek *gwoździa*', 'шляпка гвоздя', 'the head of a nail'],
      [
        'powiesić kalendarz na *gwoździu*',
        'повесить календарь на гвоздь',
        'to hang a calendar on a nail',
      ],
      ['garść *gwoździ*', 'горсть гвоздей', 'a handful of nails'],
      [
        'przybić deskę dwoma *gwoździami*',
        'прибить доску двумя гвоздями',
        'to fix a board with two nails',
      ],
    ],
    [
      [
        'Uważaj, w tej desce jest jeszcze stary *gwóźdź*.',
        'Осторожно, в этой доске ещё торчит старый гвоздь.',
        'Careful, there’s still an old nail in that board.',
      ],
      [
        '*Gwoździem* wieczoru był tort Szarlotki, który nie dotrwał do północy.',
        'Гвоздём вечера был торт Шарлотки, который не дожил до полуночи.',
        'The highlight of the evening was Szarlotka’s cake, which didn’t survive until midnight.',
      ],
      [
        'Karolina powiesiła zegar na *gwoździu*, który miał inne plany.',
        'Каролина повесила часы на гвоздь, у которого были другие планы.',
        'Karolina hung the clock on a nail that had other plans.',
      ],
    ],
    [
      ['wbić *gwóźdź*', 'забить гвоздь', 'to hammer in a nail'],
      ['*gwóźdź* programu', 'гвоздь программы', 'the highlight of the show'],
    ],
    [
      'Гвоздика, цветок, по-польски goździk – без w.',
      'The flower we call a carnation is goździk, without the w of gwóźdź.',
    ]
  ),
  wbić: page(
    [
      'Uderzyć tak, żeby coś ostrego weszło w ścianę albo w drewno. Można też wbić jajko do miski.',
      'Ударами загнать что-то острое внутрь. А ещё так говорят про яйцо, разбитое в миску.',
      'To drive something sharp into something. You also use it for cracking an egg into a bowl.',
    ],
    [
      ['*wbiję* to jednym uderzeniem', 'забью одним ударом', 'I’ll get it in with one blow'],
      ['*wbij* dwa jajka do miski', 'разбей два яйца в миску', 'crack two eggs into a bowl'],
      [
        'ktoś *wbija* kołki w ogródku',
        'кто-то вбивает колышки в саду',
        'someone is hammering stakes into the garden',
      ],
      [
        '*wbiliśmy* sobie to do głowy',
        'мы это крепко вбили себе в голову',
        'we’ve got that firmly into our heads',
      ],
      ['*wbiła* wzrok w podłogę', 'она уставилась в пол', 'she fixed her eyes on the floor'],
    ],
    [
      [
        'Nie *wbijaj* gwoździ w tę ścianę, biegnie tam kabel.',
        'Не забивай гвозди в эту стену, там идёт кабель.',
        'Don’t hammer nails into that wall, there’s a cable in it.',
      ],
      [
        'Profesor *wbijał* ten gwóźdź tak długo, że po drugiej stronie ściany sąsiadom spadł zegar.',
        'Профессор забивал этот гвоздь так долго, что у соседей за стеной упали часы.',
        'The professor hammered at that nail so long that the neighbours’ clock fell off the other side of the wall.',
      ],
      [
        'Namiot stanie dopiero wtedy, kiedy *wbijemy* wszystkie śledzie.',
        'Палатка встанет только тогда, когда мы забьём все колышки.',
        'The tent will only stand once we’ve hammered in all the pegs.',
      ],
    ],
    [
      ['*wbić* gwóźdź', 'забить гвоздь', 'to hammer in a nail'],
      ['*wbić* sobie do głowy', 'вбить себе в голову', 'to get something into your head'],
    ],
    [
      'Забить гвоздь – wbić, а забить гол – strzelić gola. И не zabić: это «убить».',
      'You wbić a nail but strzelić a goal. And mind zabić, which means to kill.',
    ]
  ),
  przykręcić: page(
    [
      'Umocować coś śrubami, kręcąc nimi. Można też przykręcić gaz, czyli go zmniejszyć.',
      'Закрепить что-то винтами. А ещё przykręcić gaz – это убавить огонь.',
      'To fix something with screws. Also, to przykręcić the gas is to turn it down.',
    ],
    [
      ['*przykręcę* ci tę klamkę', 'прикручу тебе эту ручку', 'I’ll screw that handle on for you'],
      [
        '*przykręciła* nogi do stołu',
        'она прикрутила ножки к столу',
        'she screwed the legs onto the table',
      ],
      ['*przykręćmy* kaloryfer', 'давайте убавим батарею', 'let’s turn the radiator down'],
      ['śrubki *przykręca* się na końcu', 'винтики закручивают в конце', 'the screws go in last'],
      ['nie *przykręcaj* za mocno', 'не затягивай слишком сильно', 'don’t screw it too tight'],
    ],
    [
      [
        'Trzeba *przykręcić* wieszak, bo trzyma się na jednej śrubie.',
        'Надо прикрутить вешалку, она держится на одном винте.',
        'The coat rack needs screwing on, it’s hanging by one screw.',
      ],
      [
        '*Przykręć* gaz i gotuj zupę jeszcze pół godziny.',
        'Убавь огонь и вари суп ещё полчаса.',
        'Turn the gas down and simmer the soup for another half hour.',
      ],
      [
        'Teodor *przykręcił* wszystkie regały do ściany, bo lubi spać spokojnie.',
        'Теодор прикрутил все стеллажи к стене, потому что любит спать спокойно.',
        'Teodor has screwed all the shelving units to the wall, because he likes to sleep soundly.',
      ],
    ],
    [
      ['*przykręcić* śrubę', 'затянуть винт', 'to tighten a screw'],
      ['*przykręcić* gaz', 'убавить газ', 'to turn the gas down'],
    ]
  ),
  klej: page(
    [
      'Gęsta substancja, dzięki której jedna rzecz trzyma się drugiej.',
      'Густая масса, благодаря которой одна вещь держится на другой.',
      'Thick stuff that makes one thing stay stuck to another.',
    ],
    [
      ['mocny *klej*', 'сильный клей', 'strong glue'],
      ['tubka *kleju*', 'тюбик клея', 'a tube of glue'],
      ['posmaruj brzegi *klejem*', 'намажь края клеем', 'spread glue on the edges'],
      [
        'w szufladzie są trzy zaschnięte *kleje*',
        'в ящике три засохших клея',
        'there are three dried-up glues in the drawer',
      ],
      ['tu nie ma ani kropli *kleju*', 'тут нет ни капли клея', 'there isn’t a drop of glue here'],
    ],
    [
      [
        'Zakręć *klej*, bo za godzinę będzie twardy jak kamień.',
        'Закрой клей, а то через час он станет твёрдым как камень.',
        'Put the cap back on the glue or it’ll be rock hard in an hour.',
      ],
      [
        'Jaki *klej* nadaje się do butów?',
        'Какой клей подходит для обуви?',
        'What glue is good for shoes?',
      ],
      [
        'Profesor posmarował kopertę *klejem*, a zaraz potem przypomniał sobie o liście.',
        'Профессор намазал конверт клеем и тут же вспомнил про письмо.',
        'The professor glued the envelope shut and then remembered the letter.',
      ],
    ],
    [
      ['*klej* do drewna', 'клей для дерева', 'wood glue'],
      ['*klej* w sztyfcie', 'клей-карандаш', 'a glue stick'],
    ]
  ),
  skleić: page(
    [
      'Połączyć klejem to, co pękło albo było osobno.',
      'Соединить клеем то, что сломалось или было по отдельности.',
      'To join with glue something that has broken or was in pieces.',
    ],
    [
      ['*skleję* ci tę ramkę', 'склею тебе эту рамку', 'I’ll glue that frame for you'],
      [
        '*sklej* to i nie ruszaj do jutra',
        'склей и не трогай до завтра',
        'glue it and don’t touch it till tomorrow',
      ],
      [
        'dzieci *kleją* łańcuch na choinkę',
        'дети клеят гирлянду на ёлку',
        'the children are making paper chains for the tree',
      ],
      [
        '*skleiliśmy* model samolotu',
        'мы склеили модель самолёта',
        'we’ve glued a model plane together',
      ],
      ['oczy mi się *kleją*', 'у меня слипаются глаза', 'my eyes keep closing'],
    ],
    [
      [
        'Da się to *skleić* czy trzeba kupić nowe?',
        'Это можно склеить или придётся покупать новое?',
        'Can this be glued, or do we need a new one?',
      ],
      [
        'Teodor *skleił* okulary tak dokładnie, że śladu prawie nie widać.',
        'Теодор склеил очки так аккуратно, что следа почти не видно.',
        'Teodor glued the glasses so neatly that you can hardly see the join.',
      ],
      [
        'Pan Rudek *klei* coś przy stole i prosi, żeby nikt nie oddychał.',
        'Рудек что-то клеит за столом и просит всех не дышать.',
        'Rudek is gluing something at the table and asks everyone not to breathe.',
      ],
    ],
    [
      ['*skleić* kubek', 'склеить кружку', 'to glue a mug'],
      ['*kleić* pierogi', 'лепить вареники', 'to make pierogi'],
    ],
    [
      'Что-то к поверхности приклеивают другим глаголом: przykleić znaczek.',
      'To stick something onto a surface is przykleić, as in przykleić znaczek.',
    ]
  ),
  taśma: page(
    [
      'Długi, wąski pasek, często z klejem po jednej stronie.',
      'Длинная узкая полоса, часто липкая с одной стороны.',
      'A long narrow strip, often sticky on one side.',
    ],
    [
      ['przezroczysta *taśma*', 'прозрачный скотч', 'clear sticky tape'],
      ['rolka *taśmy*', 'рулон скотча', 'a roll of tape'],
      ['zaklej karton *taśmą*', 'заклей коробку скотчем', 'tape up the box'],
      ['odklej tę *taśmę* od ściany', 'отклей эту ленту от стены', 'peel that tape off the wall'],
      [
        'na *taśmie* w sklepie leżą już zakupy',
        'покупки уже лежат на ленте в магазине',
        'the shopping is already on the belt at the till',
      ],
    ],
    [
      [
        'Gdzie są nożyczki? Nie będę gryźć *taśmy*.',
        'Где ножницы? Я не собираюсь грызть скотч.',
        'Where are the scissors? I’m not going to bite through the tape.',
      ],
      [
        'Karolina ma w szufladzie stare *taśmy* z pierwszymi audycjami i nie pozwala ich słuchać.',
        'У Каролины в ящике лежат старые плёнки с первыми передачами, и слушать их она не даёт.',
        'Karolina keeps old tapes of her first programmes in a drawer and won’t let anyone listen.',
      ],
      [
        'Połóż zakupy na *taśmie* i nie zapomnij o torbie.',
        'Выложи покупки на ленту и не забудь про сумку.',
        'Put your shopping on the belt and don’t forget the bag.',
      ],
    ],
    [
      ['*taśma* klejąca', 'клейкая лента, скотч', 'sticky tape'],
      ['*taśma* miernicza', 'рулетка', 'a tape measure'],
      ['*taśma* izolacyjna', 'изолента', 'insulating tape'],
    ],
    ['Лента для волос – это wstążka, а не taśma.', 'A ribbon for your hair is wstążka, not taśma.']
  ),
  farba: page(
    [
      'Kolorowa ciecz, którą pokrywa się ściany, drewno albo włosy.',
      'Цветной жидкий состав, которым покрывают стены, дерево или волосы.',
      'A coloured liquid for covering walls, wood or hair.',
    ],
    [
      ['biała *farba*', 'белая краска', 'white paint'],
      ['puszka *farby*', 'банка краски', 'a tin of paint'],
      ['ubrudzić się *farbą*', 'испачкаться краской', 'to get paint all over yourself'],
      ['kupić *farbę* do włosów', 'купить краску для волос', 'to buy hair dye'],
      ['komplet *farb* wodnych', 'набор акварельных красок', 'a set of watercolours'],
    ],
    [
      [
        'Ile *farby* potrzeba na taki mały pokój?',
        'Сколько краски нужно на такую маленькую комнату?',
        'How much paint do you need for a small room like this?',
      ],
      [
        'Ta *farba* schnie dwie godziny, więc usiądź i niczego nie dotykaj.',
        'Эта краска сохнет два часа, так что сядь и ничего не трогай.',
        'This paint takes two hours to dry, so sit down and touch nothing.',
      ],
      [
        'Dzejson wybierał *farbę* do salonu tak długo, że poprzednia znowu stała się modna.',
        'Джейсон так долго выбирал краску для салона, что прежняя снова вошла в моду.',
        'Dzejson took so long choosing paint for the salon that the old colour came back into fashion.',
      ],
    ],
    [
      ['*farba* do ścian', 'краска для стен', 'wall paint'],
      ['świeża *farba*', 'свежая краска', 'wet paint'],
    ],
    [
      'Выражение puścić farbę – не про краску, а «проболтаться».',
      'Puścić farbę has nothing to do with paint: it means to spill the beans.',
    ]
  ),
  malować: page(
    [
      'Nakładać farbę na ścianę albo robić farbami obraz. Malować się to robić makijaż.',
      'Покрывать краской или писать картину. А malować się – это краситься, то есть наносить макияж.',
      'To put paint on something or paint a picture. Malować się is to put on make-up.',
    ],
    [
      ['*maluję* kuchnię na żółto', 'крашу кухню в жёлтый', 'I’m painting the kitchen yellow'],
      ['*pomaluj* też parapet', 'покрась и подоконник', 'paint the windowsill too'],
      [
        'kto tak krzywo *pomalował* płot?',
        'кто так криво покрасил забор?',
        'who painted the fence so unevenly?',
      ],
      ['*malowaliśmy* cały weekend', 'мы красили все выходные', 'we were painting all weekend'],
      ['*pomalowała* paznokcie', 'она накрасила ногти', 'she painted her nails'],
    ],
    [
      [
        'W przyszłym tygodniu *pomalujemy* korytarz, więc nie zapraszaj gości.',
        'На следующей неделе покрасим коридор, так что гостей не зови.',
        'We’re painting the hall next week, so don’t invite anyone.',
      ],
      [
        'Bociana *maluje* się godzinę przed występem, a śpiewa przy tym gamy.',
        'Бочана красится за час до выступления и при этом распевает гаммы.',
        'Bociana does her make-up an hour before the show, singing scales as she goes.',
      ],
      [
        'Dzieci *malują* dom, słońce i coś, co chyba jest psem.',
        'Дети рисуют дом, солнце и что-то, что, видимо, собака.',
        'The children are painting a house, the sun and something that is probably a dog.',
      ],
    ],
    [
      ['*malować* ściany', 'красить стены', 'to paint walls'],
      ['*malować* się', 'краситься, делать макияж', 'to put on make-up'],
    ],
    [
      'Карандашом рисуют – rysować, а красками – malować. Покрасить стену – pomalować, а волосы – ufarbować.',
      'With a pencil it is rysować, with paint malować. Hair is dyed with farbować.',
    ]
  ),
  pędzel: page(
    [
      'Trzonek z włosiem, którym nakłada się farbę albo klej.',
      'Ручка с ворсом, которой наносят краску или клей.',
      'A handle with bristles for putting on paint or glue.',
    ],
    [
      ['szeroki *pędzel*', 'широкая кисть', 'a broad brush'],
      ['umyj końcówkę *pędzla*', 'промой кончик кисти', 'wash the tip of the brush'],
      [
        'maluję to małym *pędzlem*',
        'я крашу это маленькой кистью',
        'I’m painting it with a small brush',
      ],
      ['zestaw *pędzli*', 'набор кистей', 'a set of brushes'],
      ['*pędzle* moczą się w słoiku', 'кисти отмокают в банке', 'the brushes are soaking in a jar'],
    ],
    [
      [
        'Po pracy od razu umyj *pędzle*, bo jutro będą jak patyki.',
        'После работы сразу промой кисти, иначе завтра они будут как палки.',
        'Wash the brushes as soon as you finish, or tomorrow they’ll be like sticks.',
      ],
      [
        'Czy te *pędzle* nadają się do farb olejnych?',
        'Эти кисти подходят для масляных красок?',
        'Are these brushes suitable for oil paints?',
      ],
      [
        'Pan Rudek maluje płot tym samym *pędzlem* od tak dawna, że został w nim jeden włos.',
        'Рудек так давно красит забор одной и той же кистью, что в ней остался один волосок.',
        'Rudek has been painting the fence with the same brush for so long that it has one bristle left.',
      ],
    ],
    [
      ['*pędzel* do farby', 'малярная кисть', 'a paintbrush'],
      [
        'machnąć *pędzlem*',
        'махнуть кистью, быстро подкрасить',
        'to give something a quick lick of paint',
      ],
    ],
    [
      'Кисть руки – dłoń, а pędzel – только инструмент.',
      'Pędzel is only for paint, glue and the like; a brush for hair, shoes or floors is szczotka.',
    ]
  ),
  drabina: page(
    [
      'Lekkie schodki, które nosisz ze sobą tam, gdzie chcesz wejść wyżej.',
      'Переносные ступеньки: ставишь там, где надо забраться повыше.',
      'Steps you carry to wherever you need to get higher up.',
    ],
    [
      ['aluminiowa *drabina*', 'алюминиевая стремянка', 'an aluminium ladder'],
      ['szczebel *drabiny*', 'перекладина лестницы', 'the rung of a ladder'],
      ['stać na *drabinie*', 'стоять на стремянке', 'to stand on a ladder'],
      ['przynieś *drabinę*', 'принеси стремянку', 'bring the ladder'],
      [
        'straż ma długie *drabiny*',
        'у пожарных длинные лестницы',
        'the fire brigade has long ladders',
      ],
    ],
    [
      [
        'Przytrzymaj *drabinę*, dopóki nie zejdę.',
        'Подержи лестницу, пока я не спущусь.',
        'Hold the ladder until I get down.',
      ],
      [
        'Profesor wszedł na *drabinę* po książkę i czytał tam do kolacji.',
        'Профессор залез на стремянку за книгой и читал там до ужина.',
        'The professor climbed a ladder to get a book and stayed up there reading until supper.',
      ],
      [
        'Czy ktoś w bloku ma *drabinę* do pożyczenia?',
        'У кого-нибудь в доме можно одолжить стремянку?',
        'Has anyone in the block got a ladder we could borrow?',
      ],
    ],
    [
      ['wejść na *drabinę*', 'залезть на лестницу', 'to climb a ladder'],
      ['rozłożyć *drabinę*', 'разложить стремянку', 'to open out a ladder'],
    ],
    [
      'Лестница в подъезде – schody, а drabina – только переносная.',
      'Stairs in a building are schody; drabina is only a ladder.',
    ]
  ),
  kabel: page(
    [
      'Długi przewód w izolacji, którym płynie prąd albo sygnał.',
      'Длинный провод в изоляции, по которому идёт ток или сигнал.',
      'A long insulated wire that carries power or a signal.',
    ],
    [
      ['czarny *kabel*', 'чёрный провод', 'a black cable'],
      ['końcówka *kabla*', 'конец провода', 'the end of a cable'],
      ['podłącz monitor *kablem*', 'подключи монитор кабелем', 'connect the monitor with a cable'],
      ['plątanina *kabli*', 'клубок проводов', 'a tangle of cables'],
      ['te *kable* trzeba schować', 'эти провода надо убрать', 'these cables need hiding'],
    ],
    [
      [
        'Masz może *kabel* do takiego telefonu?',
        'У тебя нет случайно провода для такого телефона?',
        'Have you got a cable for a phone like this?',
      ],
      [
        'Uwaga na *kabel*, już dwie osoby o niego zahaczyły.',
        'Осторожно, провод: о него уже двое зацепились.',
        'Watch the cable, two people have already tripped over it.',
      ],
      [
        'Karolina rozplątuje *kable* w studiu i mówi, że to jej codzienna gimnastyka.',
        'Каролина распутывает провода в студии и говорит, что это её ежедневная гимнастика.',
        'Karolina untangles the cables in the studio and calls it her daily exercise.',
      ],
    ],
    [
      ['*kabel* do ładowania', 'провод для зарядки', 'a charging cable'],
      ['*kabel* zasilający', 'кабель питания', 'a power cable'],
    ]
  ),
  część: page(
    [
      'Kawałek całości. Części zamienne wkłada się do zepsutej rzeczy w miejsce starych.',
      'Кусок целого. А części zamienne – это запчасти.',
      'A piece of a whole. Części zamienne are spare parts.',
    ],
    [
      ['brakuje jednej *części*', 'не хватает одной детали', 'one part is missing'],
      ['większą *część* dnia', 'большую часть дня', 'most of the day'],
      ['z tą *częścią* sobie poradzę', 'с этой частью я справлюсь', 'I can manage that bit'],
      [
        'warsztat nie ma takich *części*',
        'в мастерской нет таких деталей',
        'the workshop hasn’t got parts like that',
      ],
      ['film w trzech *częściach*', 'фильм в трёх частях', 'a film in three parts'],
    ],
    [
      [
        'Na którą *część* miasta masz widok z okna?',
        'На какую часть города выходят твои окна?',
        'Which part of town does your window look out on?',
      ],
      [
        'Fachowiec mówi, że *część* przyjdzie w tym tygodniu, ale nie mówi, w którym roku.',
        'Мастер говорит, что деталь придёт на этой неделе, но не говорит, какого года.',
        'The repairman says the part will arrive this week, but doesn’t say of which year.',
      ],
      [
        'Pierwsza *część* remontu poszła gładko: wybraliśmy datę.',
        'Первая часть ремонта прошла гладко: мы выбрали дату.',
        'The first part of the renovation went smoothly: we chose a date.',
      ],
    ],
    [
      ['*części* zamienne', 'запчасти', 'spare parts'],
      ['po *części*', 'отчасти', 'partly'],
      ['*część* mowy', 'часть речи', 'a part of speech'],
    ],
    [
      'Не путать: część – часть, cześć – «привет», а często – «часто».',
      'Don’t mix up część (a part), cześć (hi) and często (often).',
    ]
  ),
  remont: page(
    [
      'Większe prace, po których mieszkanie, dom albo droga wyglądają jak nowe.',
      'Большие работы, после которых квартира, дом или дорога как новые.',
      'Big works after which a flat, a house or a road looks like new.',
    ],
    [
      ['generalny *remont*', 'капитальный ремонт', 'a complete renovation'],
      ['koszt *remontu*', 'стоимость ремонта', 'the cost of the works'],
      ['odkładać na *remont*', 'откладывать на ремонт', 'to save up for the works'],
      ['mieszkanie po *remoncie*', 'квартира после ремонта', 'a newly renovated flat'],
      [
        'po dwóch *remontach* mam dość',
        'после двух ремонтов с меня хватит',
        'after two renovations I’ve had enough',
      ],
    ],
    [
      [
        'Sklep jest nieczynny z powodu *remontu*.',
        'Магазин закрыт на ремонт.',
        'The shop is closed for refurbishment.',
      ],
      [
        'Przed *remontem* byliśmy zgodnym małżeństwem, teraz kłócimy się o fugi.',
        'До ремонта мы были дружной парой, а теперь спорим из-за затирки для плитки.',
        'Before the renovation we were a harmonious couple; now we argue about grout.',
      ],
      [
        'Czy po *remoncie* czynsz pójdzie w górę?',
        'После ремонта квартплата вырастет?',
        'Will the rent go up after the works?',
      ],
    ],
    [
      ['robić *remont*', 'делать ремонт', 'to do up a place'],
      ['*remont* drogi', 'ремонт дороги', 'roadworks'],
    ],
    [
      'Сломанный телефон или часы – это не remont, а naprawa.',
      'A broken phone or watch needs naprawa, not remont.',
    ]
  ),
  pęknąć: page(
    [
      'Dostać rysę na wylot albo rozlecieć się z trzaskiem, jak rura albo balon.',
      'Дать трещину или лопнуть с треском, как труба или шарик.',
      'To get a crack right through, or to burst with a bang, like a pipe or a balloon.',
    ],
    [
      ['szyba może *pęknąć*', 'стекло может треснуть', 'the pane may crack'],
      ['w nocy *pękła* rura', 'ночью лопнула труба', 'a pipe burst in the night'],
      [
        'farba *pęka* na suficie',
        'краска на потолке трескается',
        'the paint on the ceiling is cracking',
      ],
      [
        'balony *pękały* jeden po drugim',
        'шарики лопались один за другим',
        'the balloons burst one after another',
      ],
      ['zaraz *pęknę* z dumy', 'сейчас лопну от гордости', 'I’m about to burst with pride'],
    ],
    [
      [
        '*Pękł* mi ekran, ale telefon jeszcze działa.',
        'У меня треснул экран, но телефон ещё работает.',
        'My screen has cracked, but the phone still works.',
      ],
      [
        'Po takiej porcji pierogów chyba *pęknę*.',
        'После такой порции вареников я, кажется, лопну.',
        'After a plate of pierogi that size I think I’ll burst.',
      ],
      [
        'Jeśli lód *pęknie*, nie podchodź bliżej, tylko dzwoń po pomoc.',
        'Если лёд треснет, не подходи ближе, а звони и зови на помощь.',
        'If the ice cracks, don’t go any closer, phone for help.',
      ],
    ],
    [
      ['*pękać* ze śmiechu', 'лопаться от смеха', 'to split your sides laughing'],
      ['*pękła* rura', 'лопнула труба', 'a pipe has burst'],
    ]
  ),
  przeciekać: page(
    [
      'Przepuszczać wodę tam, gdzie nie trzeba: przez dach, rurę albo dziurę w bucie.',
      'Пропускать воду там, где не надо: через крышу, трубу или дырку в ботинке.',
      'To let water through where it shouldn’t: a roof, a pipe or a hole in a shoe.',
    ],
    [
      ['dach znowu *przecieka*', 'крыша опять течёт', 'the roof is leaking again'],
      ['moje buty *przeciekają*', 'у меня промокают ботинки', 'my shoes let water in'],
      [
        'sufit *przeciekał* całą noc',
        'всю ночь протекал потолок',
        'the ceiling was leaking all night',
      ],
      [
        'jeśli namiot zacznie *przeciekać*',
        'если палатка начнёт протекать',
        'if the tent starts leaking',
      ],
      [
        'informacje *przeciekały* do prasy',
        'информация просачивалась в прессу',
        'information was leaking to the press',
      ],
    ],
    [
      [
        'Dzień dobry, chyba coś u mnie *przecieka*. Czy nie ma pan plamy na suficie?',
        'Здравствуйте, кажется, у меня что-то течёт. У вас нет пятна на потолке?',
        'Hello, I think something is leaking at my place. Is there a stain on your ceiling?',
      ],
      [
        'Ten termos *przecieka*, więc nie wkładaj go do plecaka z dokumentami.',
        'Этот термос протекает, не клади его в рюкзак с документами.',
        'This flask leaks, so don’t put it in the rucksack with the documents.',
      ],
      [
        'Bociana mówi, że kiedy dach *przecieka*, ćwiczy arie w kaloszach.',
        'Бочана говорит, что, когда крыша течёт, она репетирует арии в резиновых сапогах.',
        'Bociana says that when the roof leaks she practises her arias in wellingtons.',
      ],
    ],
    [
      ['dach *przecieka*', 'крыша протекает', 'the roof leaks'],
      [
        'czas *przecieka* przez palce',
        'время утекает сквозь пальцы',
        'time slips through your fingers',
      ],
    ]
  ),
  'zatkać się': page(
    [
      'Przestać przepuszczać wodę albo powietrze, bo coś siedzi w środku: w rurze, odpływie albo w nosie.',
      'Перестать пропускать, потому что внутри что-то застряло: в трубе, сливе или в носу.',
      'To stop letting anything through because something is stuck inside: a pipe, a drain or a nose.',
    ],
    [
      ['zlew może *się zatkać*', 'раковина может засориться', 'the sink may get blocked'],
      ['*zatkała się* rura', 'засорилась труба', 'the pipe is blocked'],
      ['*zatkały mi się* uszy', 'у меня заложило уши', 'my ears are blocked'],
      ['filtr ciągle *się zatyka*', 'фильтр постоянно забивается', 'the filter keeps clogging'],
      [
        'jeśli odpływ *się zatka*, dzwoń',
        'если слив засорится, звони',
        'if the drain gets blocked, call',
      ],
    ],
    [
      [
        'Nie wrzucaj ryżu do zlewu, bo *się zatka*.',
        'Не бросай рис в раковину, засорится.',
        'Don’t put rice down the sink or it’ll block.',
      ],
      [
        'W samolocie przy lądowaniu często *zatykają mi się* uszy.',
        'В самолёте при посадке у меня часто закладывает уши.',
        'My ears often get blocked when a plane is landing.',
      ],
      [
        'Profesorowi *zatkał się* ekspres, bo wsypał do niego kaszę zamiast kawy.',
        'У профессора забилась кофемашина, потому что он насыпал в неё крупу вместо кофе.',
        'The professor’s coffee machine got blocked because he filled it with buckwheat instead of coffee.',
      ],
    ],
    [
      ['*zatkać się* na dobre', 'засориться намертво', 'to get completely blocked'],
      ['nos *się zatyka*', 'нос закладывает', 'your nose gets blocked'],
    ],
    [
      'Разговорное zatkało mnie – это «я потерял дар речи», а не простуда.',
      'Colloquial zatkało mnie means “I was speechless”, not a cold.',
    ]
  ),
  rozebrać: page(
    [
      'Zdjąć po kolei wszystko, z czego coś jest złożone. Rozebrać kogoś to zdjąć mu ubranie.',
      'Разъять на детали. А если речь о человеке, rozebrać – это раздеть.',
      'To take something to pieces. Said of a person, rozebrać means to undress them.',
    ],
    [
      [
        '*rozbiorę* to łóżko jutro',
        'разберу эту кровать завтра',
        'I’ll take the bed apart tomorrow',
      ],
      ['*rozebraliśmy* regał', 'мы разобрали стеллаж', 'we’ve dismantled the shelving'],
      [
        'po świętach *rozbierzemy* choinkę',
        'после праздников уберём ёлку',
        'we’ll take the tree down after the holidays',
      ],
      [
        'dzieci *rozbierają* zegarek',
        'дети разбирают часы',
        'the children are taking a watch apart',
      ],
      ['*rozbierz* się i usiądź', 'раздевайся и садись', 'take your coat off and sit down'],
    ],
    [
      [
        'Nie *rozbieraj* pralki sam, stracisz gwarancję.',
        'Не разбирай стиральную машину самостоятельно: пропадёт гарантия.',
        'Don’t take the washing machine apart yourself, you’ll lose the guarantee.',
      ],
      [
        'Pan Rudek *rozebrał* budzik, który dzwonił, i od tej pory śpi spokojnie.',
        'Рудек разобрал звонивший будильник и с тех пор спит спокойно.',
        'Rudek took the ringing alarm clock to pieces and has slept soundly ever since.',
      ],
      [
        'Starą altanę *rozbiorą* w przyszłym miesiącu i postawią ławki.',
        'Старую беседку снесут в следующем месяце и поставят скамейки.',
        'They’ll pull down the old summerhouse next month and put benches there.',
      ],
    ],
    [
      ['*rozebrać* na części', 'разобрать на части', 'to take to pieces'],
      ['*rozebrać* się', 'раздеться', 'to get undressed'],
    ],
    [
      'Разобрать вещи или бумаги по местам – не rozebrać, а posegregować или uporządkować.',
      'Sorting out papers or things is posegregować or uporządkować, not rozebrać.',
    ]
  ),
  bezpiecznik: page(
    [
      'Mały wyłącznik, który odcina prąd, zanim stanie się coś złego.',
      'Маленький выключатель, который отрубает ток, пока не случилась беда.',
      'A small switch that cuts the power before anything bad happens.',
    ],
    [
      ['wyskoczył *bezpiecznik*', 'выбило пробку', 'a fuse has tripped'],
      ['zapas *bezpieczników*', 'запас предохранителей', 'a stock of spare fuses'],
      [
        'nie majstruj przy *bezpieczniku*',
        'не ковыряйся в предохранителе',
        'don’t tinker with the fuse',
      ],
      [
        'te stare *bezpieczniki* trzeba wymienić',
        'эти старые пробки пора заменить',
        'these old fuses need replacing',
      ],
      [
        'z nowym *bezpiecznikiem* działa',
        'с новым предохранителем работает',
        'it works with a new fuse',
      ],
    ],
    [
      [
        'Gdzie w tym mieszkaniu są *bezpieczniki*?',
        'Где в этой квартире щиток?',
        'Where’s the fuse box in this flat?',
      ],
      [
        'Kiedy Szarlotka włącza piekarnik i mikser naraz, *bezpiecznik* się obraża.',
        'Когда Шарлотка включает духовку и миксер разом, предохранитель обижается.',
        'When Szarlotka turns on the oven and the mixer at once, the fuse takes offence.',
      ],
      [
        'Zanim wymienisz gniazdko, wyłącz *bezpiecznik*.',
        'Прежде чем менять розетку, выключи предохранитель.',
        'Switch off the fuse before you replace a socket.',
      ],
    ],
    [
      ['wybiło *bezpiecznik*', 'выбило пробки', 'the fuse has blown'],
      ['skrzynka z *bezpiecznikami*', 'электрощиток', 'the fuse box'],
    ],
    [
      'В разговоре ещё говорят korki: wywaliło korki. А korek на дороге – это пробка из машин.',
      'People also call fuses korki: wywaliło korki. A korek on the road is a traffic jam.',
    ]
  ),
  instrukcja: page(
    [
      'Kartka albo książeczka, która mówi krok po kroku, co robić.',
      'Листок или книжечка, где по шагам сказано, что делать.',
      'A sheet or booklet that tells you step by step what to do.',
    ],
    [
      ['czytelna *instrukcja*', 'понятная инструкция', 'clear instructions'],
      ['rysunek w *instrukcji*', 'рисунок в инструкции', 'a diagram in the manual'],
      ['zgodnie z *instrukcją*', 'согласно инструкции', 'as the instructions say'],
      ['przeczytaj *instrukcję*', 'прочитай инструкцию', 'read the instructions'],
      ['szuflada starych *instrukcji*', 'ящик старых инструкций', 'a drawer of old manuals'],
    ],
    [
      [
        'Czy jest do tego *instrukcja* po polsku?',
        'К этому есть инструкция на польском?',
        'Are there instructions for this in Polish?',
      ],
      [
        'Pan Rudek czyta *instrukcje* dopiero wtedy, kiedy coś już dymi.',
        'Рудек читает инструкции, только когда что-нибудь уже дымится.',
        'Rudek reads instructions only once something is already smoking.',
      ],
      [
        'Postępuj według *instrukcji* na ekranie biletomatu.',
        'Следуй указаниям на экране билетного автомата.',
        'Follow the instructions on the ticket machine screen.',
      ],
    ],
    [
      ['*instrukcja* obsługi', 'инструкция по эксплуатации', 'a user manual'],
      ['*instrukcja* bezpieczeństwa', 'инструкция по безопасности', 'safety instructions'],
    ]
  ),
};
