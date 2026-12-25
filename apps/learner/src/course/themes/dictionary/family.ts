import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  rodzeństwo: page(
    [
      'Wszyscy twoi bracia i siostry, jednym słowem.',
      'Братья и сёстры одним словом. В русском такого нет, а в польском оно звучит каждый день.',
      'All your brothers and sisters in one word. Polish uses it every day, not only in forms.',
    ],
    [
      ['masz *rodzeństwo*?', 'у тебя есть братья или сёстры?', 'do you have any siblings?'],
      ['troje *rodzeństwa*', 'трое братьев и сестёр', 'three brothers and sisters'],
      [
        'pomagać młodszemu *rodzeństwu*',
        'помогать младшим братьям и сёстрам',
        'to help one’s younger brothers and sisters',
      ],
      [
        'pokój dzielony z *rodzeństwem*',
        'комната, общая с братьями и сёстрами',
        'a room shared with one’s brothers and sisters',
      ],
      [
        'opowiadać o *rodzeństwie*',
        'рассказывать о братьях и сёстрах',
        'to talk about one’s brothers and sisters',
      ],
    ],
    [
      [
        'Moje *rodzeństwo* pamięta każdą szklankę, którą stłukłem, ale nikt nie pamięta o moich urodzinach.',
        'Мои братья и сёстры помнят каждый стакан, который я разбил, но про мой день рождения не помнит никто.',
        'My brothers and sisters remember every glass I ever broke, but nobody remembers my birthday.',
      ],
      [
        'Teodor jest najstarszy z *rodzeństwa* i już w przedszkolu układał wszystkim grafik.',
        'Теодор – старший из детей в семье и ещё в детском саду составлял всем расписание.',
        'Teodor is the eldest child in his family and was drawing up everybody’s timetable back in nursery school.',
      ],
      [
        'Starsze *rodzeństwo* chodzi do szkoły, a w domu rządzi najmłodsza siostra.',
        'Старшие братья и сёстры ходят в школу, а домом правит самая младшая сестра.',
        'The older brothers and sisters go to school, and the youngest sister runs the house.',
      ],
    ],
    [
      ['starsze *rodzeństwo*', 'старшие братья и сёстры', 'older brothers and sisters'],
      ['najstarszy z *rodzeństwa*', 'старший из детей в семье', 'the eldest of the children'],
    ],
    [
      'Глагол в единственном числе: rodzeństwo mieszka w Krakowie. А считают так: dwoje, troje, czworo rodzeństwa.',
      'The verb is singular: rodzeństwo mieszka w Krakowie. And you count like this: dwoje, troje, czworo rodzeństwa.',
    ]
  ),
  teściowa: page(
    [
      'Mama twojej żony albo twojego męża. Lepiej pamiętać o jej imieninach.',
      'Мама жены или мужа: и тёща, и свекровь одним словом. О её именинах лучше помнить.',
      'The mother of your wife or your husband. Her name day is a good date to remember.',
    ],
    [
      ['moja *teściowa* piecze chleb', 'моя тёща печёт хлеб', 'my mother-in-law bakes bread'],
      ['obiad u *teściowej*', 'обед у тёщи', 'lunch at one’s mother-in-law’s'],
      [
        'zaprosić *teściową* na kawę',
        'пригласить свекровь на кофе',
        'to invite one’s mother-in-law for coffee',
      ],
      [
        'obie *teściowe* się lubią',
        'тёща и свекровь нравятся друг другу',
        'the two mothers-in-law like each other',
      ],
      [
        'kwiaty dla obu *teściowych*',
        'цветы и тёще, и свекрови',
        'flowers for both mothers-in-law',
      ],
    ],
    [
      [
        'Moja *teściowa* uczy się włoskiego i w pizzerii rozmawia już tylko z kucharzem.',
        'Моя свекровь учит итальянский и в пиццерии разговаривает теперь только с поваром.',
        'My mother-in-law is learning Italian, and at the pizzeria she now talks only to the chef.',
      ],
      [
        'Wiertarkę pożyczamy od *teściowej*, bo ma lepszą niż nasz hydraulik.',
        'Дрель мы одалживаем у тёщи: у неё она лучше, чем у нашего сантехника.',
        'We borrow the drill from my mother-in-law. Hers is better than our plumber’s.',
      ],
      [
        'Mąż wyjechał na tydzień, więc z *teściową* oglądamy wreszcie to, co lubimy.',
        'Муж уехал на неделю, и мы со свекровью наконец смотрим то, что любим.',
        'My husband is away for a week, so my mother-in-law and I finally watch what we like.',
      ],
    ],
    [
      ['przyszła *teściowa*', 'будущая тёща или свекровь', 'a future mother-in-law'],
      [
        'mieszkać z *teściową*',
        'жить со свекровью или с тёщей',
        'to live with one’s mother-in-law',
      ],
    ],
    [
      'Склоняется как прилагательное: u teściowej, z teściową, dwie teściowe. А teść – это и тесть, и свёкор.',
      'It has the endings of an adjective: u teściowej, z teściową, dwie teściowe. The father-in-law is teść.',
    ]
  ),
  wnuk: page(
    [
      'Syn twojego syna albo twojej córki. U babci nigdy nie jest głodny.',
      'Сын сына или дочери. У бабушки голодным не бывает никогда.',
      'Your son’s or your daughter’s son. At Grandma’s he is never hungry.',
    ],
    [
      ['najstarszy *wnuk*', 'старший внук', 'the eldest grandson'],
      ['kupić *wnukowi* rower', 'купить внуку велосипед', 'to buy one’s grandson a bike'],
      [
        'iść z *wnukiem* na lody',
        'пойти с внуком поесть мороженого',
        'to take one’s grandson out for ice cream',
      ],
      ['zdjęcia *wnuków*', 'фотографии внуков', 'photos of the grandchildren'],
      ['opowiadać o *wnukach*', 'рассказывать о внуках', 'to talk about one’s grandchildren'],
    ],
    [
      [
        'Dziadek czyta *wnukom* bajki i zawsze zasypia pierwszy.',
        'Дедушка читает внукам сказки и всегда засыпает первым.',
        'Grandad reads stories to his grandchildren and is always the first to fall asleep.',
      ],
      [
        '*Wnuki* przyjeżdżają w sobotę, więc babcia smaży kotlety od czwartku.',
        'Внуки приезжают в субботу, поэтому бабушка жарит котлеты с четверга.',
        'The grandchildren are coming on Saturday, so Grandma has been frying cutlets since Thursday.',
      ],
      [
        'Sąsiadka pożycza nam *wnuka*, kiedy trzeba ustawić telewizor.',
        'Соседка одалживает нам внука, когда надо настроить телевизор.',
        'Our neighbour lends us her grandson whenever the TV needs setting up.',
      ],
    ],
    [
      ['ukochany *wnuk*', 'любимый внук', 'a beloved grandson'],
      ['dzieci i *wnuki*', 'дети и внуки', 'children and grandchildren'],
    ],
    [
      'В разговоре чаще wnuki, торжественно – wnukowie. И глагол разный: wnuki przyjechały, но wnukowie przyjechali.',
      'Everyday Polish says wnuki, formal Polish wnukowie. The verb changes too: wnuki przyjechały, but wnukowie przyjechali.',
    ]
  ),
  rozwód: page(
    [
      'Koniec małżeństwa: byli mężem i żoną, a teraz już nie są.',
      'Официальный конец брака: были мужем и женой, а теперь нет.',
      'The official end of a marriage: they were husband and wife, and now they aren’t.',
    ],
    [
      ['ich *rozwód* trwał rok', 'их развод тянулся год', 'their divorce took a year'],
      ['rok po *rozwodzie*', 'через год после развода', 'a year after the divorce'],
      ['nie chcieć *rozwodu*', 'не хотеть развода', 'not to want a divorce'],
      ['jeszcze przed *rozwodem*', 'ещё до развода', 'back before the divorce'],
      ['coraz więcej *rozwodów*', 'всё больше разводов', 'more and more divorces'],
    ],
    [
      [
        'Moi rodzice po *rozwodzie* zostali przyjaciółmi i razem chodzą na moje koncerty.',
        'Мои родители после развода остались друзьями и вместе ходят на мои концерты.',
        'After the divorce my parents stayed friends, and they come to my concerts together.',
      ],
      [
        'Wspólny remont kuchni o mało nie skończył się *rozwodem*.',
        'Совместный ремонт кухни чуть не закончился разводом.',
        'Doing up the kitchen together nearly ended in divorce.',
      ],
      [
        'Od lat mówią o *rozwodzie*, ale żadne nie chce pakować książek.',
        'Они годами говорят о разводе, но паковать книги не хочется ни ему, ни ей.',
        'They’ve been talking about a divorce for years, but neither wants to pack the books.',
      ],
    ],
    [
      ['wziąć *rozwód*', 'развестись', 'to get divorced'],
      ['pozew o *rozwód*', 'иск о разводе', 'a divorce petition'],
    ],
    [
      'Развестись с кем-то – wziąć rozwód z kimś или rozwieść się. А развод на деньги – это oszustwo: rozwód бывает только у супругов.',
      'You “take” it: wziąć rozwód z kimś. A divorced person is rozwiedziony or rozwiedziona.',
    ]
  ),
  'urodzić się': page(
    [
      'Przyjść na świat. Potem co roku tego dnia jest tort.',
      'Появиться на свет. С тех пор раз в год в этот день полагается торт.',
      'To come into the world. After that, once a year on that day, there is cake.',
    ],
    [
      ['gdzie pani *się urodziła*?', 'где вы родились?', 'where were you born?'],
      ['*urodzili się* w maju', 'они родились в мае', 'they were born in May'],
      ['dziecko *urodzi się* latem', 'ребёнок родится летом', 'the baby will be born in summer'],
      [
        'dobre pomysły *rodzą się* w nocy',
        'хорошие идеи рождаются ночью',
        'good ideas are born at night',
      ],
    ],
    [
      [
        'Odkąd *urodził się* nasz syn, wiemy dokładnie, jak wygląda świat o piątej rano.',
        'С тех пор как родился наш сын, мы точно знаем, как выглядит мир в пять утра.',
        'Ever since our son was born, we’ve known exactly what the world looks like at five in the morning.',
      ],
      [
        'Moja babcia *urodziła się* na wsi i do dziś nie wierzy w mleko z kartonu.',
        'Моя бабушка родилась в деревне и до сих пор не верит в молоко из пакета.',
        'My grandma was born in the country and still doesn’t believe in milk from a carton.',
      ],
      [
        'Nikt nie *rodzi się* mistrzem, chociaż Dzejson twierdzi, że strzygł już w przedszkolu.',
        'Мастерами не рождаются, хотя Джейсон утверждает, что стриг ещё в детском саду.',
        'Nobody is born a master, though Dzejson claims he was cutting hair back in nursery school.',
      ],
    ],
    [
      ['*urodzić się* w czepku', 'родиться в рубашке', 'to be born lucky'],
      [
        '*urodzić się* i wychować w Łodzi',
        'родиться и вырасти в Лодзи',
        'to be born and raised in Łódź',
      ],
    ],
    [
      'Без się это «родить»: urodziła syna. А в анкете спросят miejsce urodzenia, место рождения.',
      'Without się it means to give birth: urodziła syna, she had a son. In a form look for miejsce urodzenia, the place of birth.',
    ]
  ),
  wychować: page(
    [
      'Dbać o dziecko, aż dorośnie, i nauczyć je mówić „dzień dobry”.',
      'Вырастить ребёнка и научить его жить среди людей. Хотя бы здороваться.',
      'To care for a child until it grows up, and to teach it how to live with people. Or at least to say hello.',
    ],
    [
      ['dobrze *wychować* dzieci', 'хорошо воспитать детей', 'to bring up one’s children well'],
      ['*wychowała* mnie babcia', 'меня вырастила бабушка', 'my grandma brought me up'],
      ['*wychowuje* syna sama', 'она растит сына одна', 'she’s raising her son on her own'],
      [
        'nie *wychowuj* cudzych dzieci',
        'не воспитывай чужих детей',
        'don’t bring up other people’s children',
      ],
      ['*wychować* się nad morzem', 'вырасти у моря', 'to grow up by the sea'],
    ],
    [
      [
        'Dziecko można *wychować*, a z kotem trzeba się dogadać.',
        'Ребёнка можно воспитать, а с котом приходится договариваться.',
        'A child can be brought up, but with a cat you have to come to terms.',
      ],
      [
        '*Wychowaliśmy* trzech synów i żaden nie wie, gdzie stoi odkurzacz.',
        'Мы вырастили троих сыновей, и ни один не знает, где стоит пылесос.',
        'We’ve raised three sons, and not one of them knows where the vacuum cleaner is.',
      ],
      [
        'Dziadek *wychowywał* nas na książkach i naleśnikach, głównie na naleśnikach.',
        'Дедушка растил нас на книгах и блинах, в основном на блинах.',
        'Grandad raised us on books and pancakes, mostly pancakes.',
      ],
    ],
    [
      [
        'samotnie *wychowywać* dziecko',
        'растить ребёнка в одиночку',
        'to raise a child on one’s own',
      ],
      [
        '*wychować* na dobrego człowieka',
        'вырастить хорошим человеком',
        'to raise somebody to be a good person',
      ],
    ],
    [
      'Вырасти где-то – wychować się: wychowałam się w Łodzi. Воспитанный человек – dobrze wychowany.',
      'To grow up somewhere is wychować się: wychowałam się w Łodzi. A well-mannered person is dobrze wychowany.',
    ]
  ),
  'opiekować się': page(
    [
      'Dbać o kogoś, kto sam sobie nie poradzi: o dziecko, o chorego albo o kota.',
      'Быть рядом с тем, кто сам не справится: с ребёнком, больным или котом.',
      'To take care of somebody who can’t manage alone: a child, a sick person or a cat.',
    ],
    [
      ['*opiekuję się* babcią', 'я ухаживаю за бабушкой', 'I look after my grandma'],
      [
        'kto *zaopiekuje się* kwiatami?',
        'кто присмотрит за цветами?',
        'who will look after the plants?',
      ],
      [
        '*opiekowali się* nami jak rodziną',
        'о нас заботились как о родных',
        'they took care of us like family',
      ],
      ['*zaopiekuj się* nim przez godzinę', 'присмотри за ним часок', 'look after him for an hour'],
    ],
    [
      [
        'Sąsiadka *opiekuje się* moimi kwiatami i po każdym urlopie mam ich więcej.',
        'Соседка присматривает за моими цветами, и после каждого отпуска их становится больше.',
        'My neighbour looks after my plants, and after every holiday I have more of them.',
      ],
      [
        'Studentka, która *opiekuje się* dziećmi, zna już nazwy wszystkich dinozaurów.',
        'Студентка, которая сидит с детьми, уже знает названия всех динозавров.',
        'The student who looks after the children already knows the names of all the dinosaurs.',
      ],
      [
        'Karolina *zaopiekowała się* turystą, który od godziny szukał dworca na dworcu.',
        'Каролина взяла под опеку туриста, который уже час искал вокзал на вокзале.',
        'Karolina took care of a tourist who had spent an hour at the station looking for the station.',
      ],
    ],
    [
      ['*opiekować się* dzieckiem', 'присматривать за ребёнком', 'to look after a child'],
      ['*opiekować się* chorym', 'ухаживать за больным', 'to care for a sick person'],
    ],
    [
      'Без «о» и «за», просто творительный: opiekować się dzieckiem, kotem, ogrodem. Предлог o нужен глаголу dbać: dbać o ogród.',
      'No preposition, just the instrumental: opiekować się dzieckiem, kotem, ogrodem. It’s dbać that takes o: dbać o ogród.',
    ]
  ),
  'kłócić się': page(
    [
      'Rozmawiać ze złością: mówią wszyscy, a nie słucha nikt.',
      'Спорить со злостью: говорят все, а слушать некому.',
      'To argue in anger: everybody talks, and nobody listens.',
    ],
    [
      ['nie *kłóćcie się*!', 'не ссорьтесь!', 'stop quarrelling!'],
      ['*kłócić się* o pieniądze', 'ссориться из-за денег', 'to argue about money'],
      ['*pokłócił się* z szefem', 'он поссорился с начальником', 'he had a row with his boss'],
      ['rzadko *się kłócimy*', 'мы редко ссоримся', 'we seldom quarrel'],
      ['znowu *się pokłócili*', 'они опять поссорились', 'they’ve fallen out again'],
    ],
    [
      [
        'Sąsiedzi *kłócą się* tak ciekawie, że ściszamy telewizor.',
        'Соседи ссорятся так интересно, что мы убавляем звук в телевизоре.',
        'Our neighbours’ rows are so interesting that we turn the TV down.',
      ],
      [
        'Nie *kłóć się* z nawigacją, ona i tak ma więcej czasu.',
        'Не спорь с навигатором, у него всё равно времени больше.',
        'Don’t argue with the satnav. It has more time than you do.',
      ],
      [
        '*Pokłóciłyśmy się* o przepis na sernik i teraz w domu są dwa serniki.',
        'Мы поссорились из-за рецепта чизкейка, и теперь дома два чизкейка.',
        'We fell out over a cheesecake recipe, and now there are two cheesecakes at home.',
      ],
    ],
    [
      ['*kłócić się* o drobiazgi', 'ссориться по мелочам', 'to squabble over little things'],
      ['*pokłócić się* na dobre', 'рассориться окончательно', 'to fall out for good'],
    ],
    [
      'Из-за чего – kłócić się o coś: o pieniądze, o drobiazgi. А спорить спокойно, без ссоры, – dyskutować.',
      'You quarrel o coś: o pieniądze, o drobiazgi. A calm argument about ideas is dyskutować.',
    ]
  ),
  'pogodzić się': page(
    [
      'Po kłótni podać sobie rękę i znowu normalnie rozmawiać.',
      'Закончить ссору, подать друг другу руку и снова нормально разговаривать.',
      'To end a quarrel, shake hands and talk normally again.',
    ],
    [
      ['*pogódźcie się* wreszcie!', 'помиритесь наконец!', 'make up, will you!'],
      ['już *się pogodziliśmy*', 'мы уже помирились', 'we’ve already made up'],
      ['*pogodziła się* z siostrą', 'она помирилась с сестрой', 'she’s made up with her sister'],
      ['*pogodzić się* z porażką', 'смириться с поражением', 'to come to terms with losing'],
      ['nie *godzę się* na to', 'на это я не пойду', 'I won’t agree to that'],
    ],
    [
      [
        'Kolację jedli osobno, ale przy deserze już *się pogodzili*.',
        'Ужинали они порознь, но за десертом уже помирились.',
        'They ate dinner separately, but by dessert they had made up.',
      ],
      [
        'Pan Rudek *pogodził się* z sąsiadem, kiedy nad nimi zamieszkał perkusista.',
        'Рудек помирился с соседом, когда над ними поселился барабанщик.',
        'Rudek made up with his neighbour when a drummer moved in above them.',
      ],
      [
        'Profesor *pogodził się* już z tym, że okularów szuka zawsze w okularach.',
        'Профессор уже смирился с тем, что очки всегда ищет в очках.',
        'The professor has accepted that he always looks for his glasses with his glasses on.',
      ],
    ],
    [
      ['*pogodzić się* po kłótni', 'помириться после ссоры', 'to make up after a quarrel'],
      ['*pogodzić się* z losem', 'смириться с судьбой', 'to accept one’s fate'],
    ],
    [
      'С человеком – помириться, а с фактом – смириться: pogodzić się z porażką. Godzić się na coś – соглашаться на что-то.',
      'With a person it’s to make up, with a fact it’s to accept it: pogodzić się z porażką. Godzić się na coś is to agree to it.',
    ]
  ),
  'zakochać się': page(
    [
      'Pokochać kogoś, często nagle: myśleć tylko o nim i zapomnieć o obiedzie.',
      'Полюбить кого-то, часто внезапно: думать только о нём и забыть про обед.',
      'To start loving somebody, often suddenly, to think of nothing else and forget about lunch.',
    ],
    [
      ['ona chyba *się zakochała*', 'она, кажется, влюбилась', 'I think she’s fallen in love'],
      [
        '*zakochać się* w koledze z pracy',
        'влюбиться в коллегу',
        'to fall in love with a colleague',
      ],
      [
        '*zakochasz się* w tym mieście',
        'в этот город ты влюбишься',
        'you’ll fall in love with this city',
      ],
      ['*zakochuje się* co tydzień', 'влюбляется каждую неделю', 'he falls in love every week'],
      [
        '*zakochali się* w sobie na studiach',
        'они полюбили друг друга в университете',
        'they fell in love at university',
      ],
    ],
    [
      [
        'Bociana *zakochuje się* w każdym tenorze, dopóki ten nie zacznie śpiewać.',
        'Бочана влюбляется в каждого тенора, пока тот не запоёт.',
        'Bociana falls in love with every tenor until he starts to sing.',
      ],
      [
        '*Zakochaliśmy się* w tym mieszkaniu od razu, a w czynszu ani trochę.',
        'В эту квартиру мы влюбились сразу, а в квартплату – ни капли.',
        'We fell in love with this flat at once, but not at all with the rent.',
      ],
      [
        'Mój brat *zakochał się* w bibliotekarce i pierwszy raz w życiu oddaje książki na czas.',
        'Мой брат влюбился в библиотекаршу и впервые в жизни сдаёт книги вовремя.',
        'My brother has fallen in love with a librarian and, for the first time in his life, returns his books on time.',
      ],
    ],
    [
      [
        '*zakochać się* od pierwszego wejrzenia',
        'влюбиться с первого взгляда',
        'to fall in love at first sight',
      ],
      ['*zakochać się* bez pamięci', 'влюбиться без памяти', 'to fall head over heels in love'],
    ],
    [
      'Влюбиться в кого-то – zakochać się w kimś, предложный падеж: w koledze, w Karolinie, w tym mieście.',
      'It takes w and the locative: zakochać się w koledze, w Karolinie, w tym mieście. English “with” doesn’t work here.',
    ]
  ),
  dorosły: page(
    [
      'Ktoś, kto ma już osiemnaście lat. Chodzi spać, kiedy chce, czyli za późno.',
      'Тот, кому уже есть восемнадцать. Ложится спать когда хочет, то есть слишком поздно.',
      'Somebody who is eighteen or older. Adults go to bed whenever they like, that is, too late.',
    ],
    [
      ['on jest już *dorosły*', 'он уже взрослый', 'he’s an adult now'],
      ['bilet dla *dorosłych*', 'билет для взрослых', 'an adult ticket'],
      ['mają *dorosłą* córkę', 'у них взрослая дочь', 'they have a grown-up daughter'],
      ['oboje są *dorośli*', 'они оба взрослые', 'they’re both adults'],
      ['decyzja *dorosłego* człowieka', 'решение взрослого человека', 'a grown-up’s decision'],
    ],
    [
      [
        'Moje *dorosłe* dzieci mieszkają osobno, ale ich pranie nadal mieszka u mnie.',
        'Мои взрослые дети живут отдельно, а их стирка по-прежнему живёт у меня.',
        'My grown-up children have moved out, but their laundry still lives with me.',
      ],
      [
        'Przy stole dla *dorosłych* mówiono o kredytach, więc Karolina usiadła z dziećmi.',
        'За столом для взрослых говорили о кредитах, поэтому Каролина села с детьми.',
        'At the grown-ups’ table they were talking about loans, so Karolina sat with the children.',
      ],
      [
        '*Dorośli* też boją się dentysty, tylko lepiej to ukrywają.',
        'Взрослые тоже боятся стоматолога, просто лучше это скрывают.',
        'Grown-ups are afraid of the dentist too. They just hide it better.',
      ],
    ],
    [
      ['osoba *dorosła*', 'взрослый человек', 'an adult'],
      ['*dorosłe* życie', 'взрослая жизнь', 'adult life'],
    ],
    [
      'Взрослые вообще – dorośli, но взрослые дети – dorosłe dzieci, а взрослые дочери – dorosłe córki.',
      'Adults in general are dorośli, but grown-up children are dorosłe dzieci, and grown-up daughters dorosłe córki.',
    ]
  ),
  podobny: page(
    [
      'Prawie taki sam, ale nie całkiem. Jak dwaj bracia albo dwie czarne walizki na lotnisku.',
      'Почти такой же, но не совсем. Как два брата или два чёрных чемодана в аэропорту.',
      'Almost the same, but not quite. Like two brothers or two black suitcases at the airport.',
    ],
    [
      ['on jest *podobny* do ojca', 'он похож на отца', 'he’s like his father'],
      ['jesteśmy w *podobnym* wieku', 'мы примерно ровесники', 'we’re about the same age'],
      ['mam *podobną* kurtkę', 'у меня похожая куртка', 'I have a similar jacket'],
      ['bracia są do siebie *podobni*', 'братья похожи друг на друга', 'the brothers look alike'],
    ],
    [
      [
        'Karolina jest *podobna* do mamy, zwłaszcza kiedy mówi: „A nie mówiłam?”',
        'Каролина похожа на маму, особенно когда говорит: «А что я говорила?»',
        'Karolina is like her mum, especially when she says, “Didn’t I tell you?”',
      ],
      [
        'Mieliśmy *podobny* problem z drukarką. Teraz piszemy ręcznie.',
        'У нас была похожая проблема с принтером. Теперь мы пишем от руки.',
        'We had a similar problem with our printer. Now we write by hand.',
      ],
      [
        'Te klucze są tak *podobne*, że profesor zawsze zaczyna od niewłaściwego.',
        'Эти ключи такие похожие, что профессор всегда начинает не с того.',
        'These keys are so alike that the professor always starts with the wrong one.',
      ],
    ],
    [
      ['*podobni* jak dwie krople wody', 'похожи как две капли воды', 'like two peas in a pod'],
      ['w *podobny* sposób', 'похожим образом', 'in a similar way'],
      ['coś *podobnego*!', 'надо же!', 'well I never!'],
    ],
    [
      'Похож на кого-то – podobny do kogoś, без na: podobna do mamy. А podobno – это «говорят, вроде бы».',
      'It’s podobny do kogoś: podobna do mamy. Don’t mix it up with podobno, which means “they say”.',
    ]
  ),
  dzieciństwo: page(
    [
      'Lata, kiedy człowiek jest mały, a wakacje nie mają końca.',
      'Годы, когда человек маленький, а лето бесконечное.',
      'The years when you are small and the summers never end.',
    ],
    [
      ['szczęśliwe *dzieciństwo*', 'счастливое детство', 'a happy childhood'],
      ['przyjaciel z *dzieciństwa*', 'друг детства', 'a childhood friend'],
      ['tęsknić za *dzieciństwem*', 'скучать по детству', 'to miss one’s childhood'],
      [
        'książka o *dzieciństwie* na wsi',
        'книга о детстве в деревне',
        'a book about a childhood in the country',
      ],
    ],
    [
      [
        'W *dzieciństwie* chciałam być strażakiem, a dziś boję się zapalić gaz.',
        'В детстве мечтала стать пожарным, а теперь боюсь зажечь газ.',
        'As a child I wanted to be a firefighter, and now I’m afraid to light the stove.',
      ],
      [
        'Zapach drożdżówek przypomina mi *dzieciństwo*, a zapach przypalonych drożdżówek – tatę.',
        'Запах булочек напоминает мне о детстве, а запах подгоревших булочек – о папе.',
        'The smell of sweet buns reminds me of my childhood, and the smell of burnt buns of my dad.',
      ],
      [
        'Całe *dzieciństwo* dzieliłem pokój z bratem i jego puzonem.',
        'Всё детство я делил комнату с братом и его тромбоном.',
        'I spent my whole childhood sharing a room with my brother and his trombone.',
      ],
    ],
    [
      ['wspomnienia z *dzieciństwa*', 'воспоминания детства', 'childhood memories'],
      ['smak *dzieciństwa*', 'вкус детства', 'the taste of childhood'],
    ],
    [
      'Друг детства – przyjaciel z dzieciństwa, с предлогом z. А с детства – od dzieciństwa или od dziecka.',
      'A childhood friend is przyjaciel z dzieciństwa. Since childhood is od dzieciństwa or od dziecka.',
    ]
  ),
  rocznica: page(
    [
      'Dzień, w którym mija rok, dziesięć albo pięćdziesiąt lat od ślubu czy innego ważnego wydarzenia.',
      'День, когда со свадьбы или другого важного события прошёл ровно год, десять или пятьдесят лет.',
      'The day when exactly one, ten or fifty years have passed since a wedding or another big event.',
    ],
    [
      ['*rocznica* ślubu', 'годовщина свадьбы', 'a wedding anniversary'],
      ['prezent na *rocznicę*', 'подарок на годовщину', 'an anniversary present'],
      ['tydzień przed *rocznicą*', 'за неделю до годовщины', 'a week before the anniversary'],
      ['pamiętać o *rocznicy*', 'помнить о годовщине', 'to remember an anniversary'],
      ['kalendarz *rocznic*', 'календарь памятных дат', 'a calendar of anniversaries'],
    ],
    [
      [
        'Na dziesiątą *rocznicę* ślubu pojechali do Wenecji, a w jedenastą wciąż ją spłacali.',
        'На десятую годовщину свадьбы они поехали в Венецию, а в одиннадцатую всё ещё за неё расплачивались.',
        'For their tenth wedding anniversary they went to Venice, and on their eleventh they were still paying it off.',
      ],
      [
        'Setna *rocznica* otwarcia teatru wypadła w czasie remontu, więc Bociana śpiewała w kasku.',
        'Столетие театра пришлось на ремонт, и Бочана пела в каске.',
        'The theatre’s hundredth anniversary fell during building work, so Bociana sang in a hard hat.',
      ],
      [
        'Dziś mija druga *rocznica* dnia, w którym winda działała od rana do wieczora.',
        'Сегодня вторая годовщина дня, когда лифт работал с утра до вечера.',
        'Today is the second anniversary of the day the lift worked from morning till night.',
      ],
    ],
    [
      ['okrągła *rocznica*', 'круглая дата', 'a big round anniversary'],
      ['obchodzić *rocznicę*', 'отмечать годовщину', 'to celebrate an anniversary'],
    ],
    [
      'День рождения человека – urodziny, а не rocznica. В саму годовщину – w rocznicę: w rocznicę ślubu.',
      'A person’s birthday is urodziny, not rocznica. On the anniversary itself is w rocznicę: w rocznicę ślubu.',
    ]
  ),
  wspomnienie: page(
    [
      'Coś, co dawno minęło, a zostało w głowie. Z każdym rokiem jest tam ładniejsza pogoda.',
      'То, что давно прошло, а в голове осталось. С каждым годом погода там всё лучше.',
      'Something long gone that has stayed in your head. The weather there gets better every year.',
    ],
    [
      ['piękne *wspomnienie*', 'прекрасное воспоминание', 'a beautiful memory'],
      ['*wspomnienia* z podróży', 'воспоминания о поездке', 'memories of a trip'],
      ['wracać do *wspomnień*', 'возвращаться к воспоминаниям', 'to go back to one’s memories'],
      ['żyć *wspomnieniami*', 'жить воспоминаниями', 'to live on one’s memories'],
      [
        'uśmiechać się na samo *wspomnienie*',
        'улыбаться при одном воспоминании',
        'to smile at the very memory',
      ],
    ],
    [
      [
        'We *wspomnieniach* dziadka droga do szkoły prowadziła pod górę w obie strony.',
        'В воспоминаниях дедушки дорога в школу шла в гору в обе стороны.',
        'In Grandad’s memories the way to school was uphill in both directions.',
      ],
      [
        'Mam tylko jedno *wspomnienie* z przedszkola: ktoś zjadł mój kisiel.',
        'Из детского сада у меня только одно воспоминание: кто-то съел мой кисель.',
        'I have only one memory of nursery school: somebody ate my pudding.',
      ],
      [
        'Profesor napisał *wspomnienia*, ale nie pamięta, gdzie je położył.',
        'Профессор написал воспоминания, но не помнит, куда их положил.',
        'The professor has written his memoirs but can’t remember where he put them.',
      ],
    ],
    [
      ['miłe *wspomnienie*', 'приятное воспоминание', 'a pleasant memory'],
      ['*wspomnienie* z dzieciństwa', 'воспоминание из детства', 'a childhood memory'],
    ],
    [
      'О поездке, об отпуске, о детстве – с предлогом z: wspomnienia z podróży, z urlopu, z dzieciństwa. А память – это pamięć.',
      'Memories of a trip take z: wspomnienia z podróży. The ability to remember is another word: pamięć.',
    ]
  ),
  przyjaźń: page(
    [
      'Ludzie się lubią i mogą na siebie liczyć. Nawet w niedzielę, nawet z wiertarką.',
      'Когда люди близки и могут друг на друга рассчитывать. Даже в воскресенье, даже с дрелью.',
      'People like each other and can count on each other. Even on a Sunday, even with a drill.',
    ],
    [
      ['prawdziwa *przyjaźń*', 'настоящая дружба', 'true friendship'],
      ['początek *przyjaźni*', 'начало дружбы', 'the beginning of a friendship'],
      ['nazywać to *przyjaźnią*', 'называть это дружбой', 'to call it friendship'],
      ['szkolne *przyjaźnie*', 'школьная дружба', 'school friendships'],
    ],
    [
      [
        'Ta *przyjaźń* przetrwała dwie przeprowadzki i wspólne składanie szafy.',
        'Эта дружба пережила два переезда и совместную сборку шкафа.',
        'This friendship has survived two house moves and assembling a wardrobe together.',
      ],
      [
        'Męska *przyjaźń* według Dzejsona: trening o szóstej rano i ani słowa o uczuciach.',
        'Мужская дружба по Джейсону: тренировка в шесть утра и ни слова о чувствах.',
        'Male friendship according to Dzejson: training at six in the morning and not a word about feelings.',
      ],
      [
        'Dzieci zawarły *przyjaźń* na całe życie, czyli do środy.',
        'Дети подружились на всю жизнь, то есть до среды.',
        'The children became friends for life, that is, until Wednesday.',
      ],
    ],
    [
      ['wieloletnia *przyjaźń*', 'многолетняя дружба', 'a friendship of many years'],
      ['zawrzeć *przyjaźń*', 'подружиться', 'to strike up a friendship'],
    ],
    [
      'Дружить с кем-то – przyjaźnić się z kimś. А drużba – это не дружба, а свидетель со стороны жениха.',
      'To be friends with somebody is przyjaźnić się z kimś. The word drużba looks close, but it means a best man.',
    ]
  ),
};
