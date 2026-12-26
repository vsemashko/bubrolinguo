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
  małżeństwo: page(
    [
      'Dwoje ludzi po ślubie i ich wspólne życie.',
      'Супруги и их совместная жизнь. Словом называют и саму пару: młode małżeństwo.',
      'Two married people and their life together. It can also mean the couple itself.',
    ],
    [
      ['udane *małżeństwo*', 'счастливый брак', 'a happy marriage'],
      ['po roku *małżeństwa*', 'после года брака', 'after a year of marriage'],
      ['pomyśleć o *małżeństwie*', 'задуматься о браке', 'to think about marriage'],
      [
        'przed *małżeństwem* mieszkali osobno',
        'до брака они жили отдельно',
        'they lived apart before they married',
      ],
      [
        'dwa *małżeństwa* z naszego bloku',
        'две супружеские пары из нашего дома',
        'two married couples from our block',
      ],
    ],
    [
      [
        'Obok nas wprowadziło się młode *małżeństwo* z psem.',
        'Рядом с нами поселилась молодая пара с собакой.',
        'A young married couple with a dog has moved in next door.',
      ],
      [
        'Teodor uważa, że w *małżeństwie* najważniejszy jest wspólny kalendarz.',
        'Теодор считает, что в браке главное – общий календарь.',
        'Teodor believes that the key to a marriage is a shared calendar.',
      ],
      [
        'Dla *małżeństw* z długim stażem urząd organizuje uroczystość z medalami.',
        'Для супругов, много лет проживших вместе, власти устраивают торжество с медалями.',
        'The town hall holds a medal ceremony for long-married couples.',
      ],
    ],
    [
      ['zawrzeć *małżeństwo*', 'вступить в брак', 'to get married, formally'],
      ['*małżeństwo* z rozsądku', 'брак по расчёту', 'a marriage of convenience'],
    ],
    [
      'Брак в смысле супружества – małżeństwo. Польское brak – это «нехватка», «отсутствие»: brak czasu.',
      'The Polish word brak has nothing to do with weddings: it means a lack, as in brak czasu.',
    ]
  ),
  wesele: page(
    [
      'Przyjęcie po ślubie: jedzenie, muzyka i tańce, często do świtu.',
      'Праздник после регистрации или венчания: еда, музыка и танцы, часто до рассвета.',
      'The party after the wedding ceremony: food, music and dancing, often till dawn.',
    ],
    [
      ['huczne *wesele*', 'шумная свадьба', 'a big, lively reception'],
      ['zaproszenie na *wesele*', 'приглашение на свадьбу', 'an invitation to the reception'],
      [
        'poznali się na *weselu*',
        'они познакомились на свадьбе',
        'they met at a wedding reception',
      ],
      ['przed *weselem*', 'перед свадьбой', 'before the reception'],
      [
        'trzy *wesela* w jedno lato',
        'три свадьбы за одно лето',
        'three wedding parties in one summer',
      ],
    ],
    [
      [
        'Szarlotka piecze na to *wesele* pięciopiętrowy tort.',
        'Шарлотка печёт на эту свадьбу торт в пять ярусов.',
        'Szarlotka is baking a five-tier cake for this wedding.',
      ],
      [
        'Idziemy w sobotę na *wesele*, więc nie czekajcie z kolacją.',
        'В субботу мы идём на свадьбу, так что не ждите нас к ужину.',
        'We’re going to a wedding on Saturday, so don’t wait for us with supper.',
      ],
      [
        'Po trzech *weselach* z rzędu mój portfel prosi o przerwę.',
        'После трёх свадеб подряд мой кошелёк просит передышки.',
        'After three weddings in a row my wallet is asking for a break.',
      ],
    ],
    [
      ['wyprawić *wesele*', 'сыграть свадьбу', 'to throw a wedding reception'],
      ['*wesele* na sto osób', 'свадьба на сто человек', 'a reception for a hundred'],
    ],
    [
      'Ślub – это сама регистрация или венчание, а wesele – застолье и танцы после.',
      'Ślub is the ceremony, wesele is the party that follows.',
    ]
  ),
  synowa: page(
    [
      'Żona twojego syna.',
      'Жена сына. А жену брата, тоже невестку, поляки называют иначе – bratowa.',
      'Your son’s wife. A brother’s wife is a different word, bratowa.',
    ],
    [
      ['nasza przyszła *synowa*', 'наша будущая невестка', 'our future daughter-in-law'],
      ['prezent dla *synowej*', 'подарок невестке', 'a present for our daughter-in-law'],
      ['lubię swoją *synową*', 'я люблю свою невестку', 'I like my daughter-in-law'],
      ['rozmawiać z *synową*', 'разговаривать с невесткой', 'to talk to your daughter-in-law'],
      ['obie *synowe* są lekarkami', 'обе невестки – врачи', 'both daughters-in-law are doctors'],
    ],
    [
      [
        '*Synowa* zadzwoniła, że spóźnią się na obiad pół godziny.',
        'Невестка позвонила, что они опоздают на обед на полчаса.',
        'Our daughter-in-law rang to say they’d be half an hour late for lunch.',
      ],
      [
        'Pan Rudek udaje, że śpi, żeby nie pomagać *synowej* przy zakupach.',
        'Рудек притворяется спящим, чтобы не помогать невестке с покупками.',
        'Rudek pretends to be asleep so as not to help his daughter-in-law with the shopping.',
      ],
      [
        'Od *synowej* dostałam szalik tak długi, że starczy dla dwóch osób.',
        'Невестка подарила мне такой длинный шарф, что хватит на двоих.',
        'My daughter-in-law gave me a scarf long enough for two.',
      ],
    ],
    [
      ['przyszła *synowa*', 'будущая невестка', 'a future daughter-in-law'],
      [
        'traktować *synową* jak córkę',
        'относиться к невестке как к дочери',
        'to treat your daughter-in-law like a daughter',
      ],
    ],
    [
      'Synowa – существительное, но склоняется как прилагательное: synowej, synową, synowe.',
      'Synowa is a noun that takes adjective endings: synowej, synową, synowe.',
    ]
  ),
  zięć: page(
    [
      'Mąż twojej córki. Ty jesteś dla niego teściem albo teściową.',
      'Муж дочери. Ему вы приходитесь тестем или тёщей.',
      'Your daughter’s husband. To him you’re the father-in-law or mother-in-law.',
    ],
    [
      ['nasz nowy *zięć*', 'наш новый зять', 'our new son-in-law'],
      ['samochód *zięcia*', 'машина зятя', 'the son-in-law’s car'],
      ['dać *zięciowi* klucze', 'дать зятю ключи', 'to give your son-in-law the keys'],
      [
        'jechać z *zięciem* na ryby',
        'ехать с зятем на рыбалку',
        'to go fishing with your son-in-law',
      ],
      ['obaj *zięciowie*', 'оба зятя', 'both sons-in-law'],
    ],
    [
      [
        '*Zięć* obiecał, że w sobotę pomoże nam przy przeprowadzce.',
        'Зять обещал, что в субботу поможет нам с переездом.',
        'Our son-in-law has promised to help us move on Saturday.',
      ],
      [
        'Teściowa nałożyła *zięciowi* trzecią dokładkę, zanim zdążył odmówić.',
        'Тёща положила зятю третью добавку, прежде чем он успел отказаться.',
        'His mother-in-law gave him a third helping before he could say no.',
      ],
      [
        'Z moim *zięciem* można rozmawiać o wszystkim, byle nie o piłce.',
        'С моим зятем можно говорить о чём угодно, только не о футболе.',
        'You can talk to my son-in-law about anything except football.',
      ],
    ],
    [
      ['przyszły *zięć*', 'будущий зять', 'a future son-in-law'],
      ['ulubiony *zięć*', 'любимый зять', 'a favourite son-in-law'],
    ],
    [
      'Польское zięć – только муж дочери. Муж сестры – szwagier, а не zięć.',
      'Zięć is only a daughter’s husband. A sister’s husband is szwagier.',
    ]
  ),
  przodek: page(
    [
      'Ktoś z twojej rodziny, kto żył dawno przed tobą.',
      'Родственник, живший задолго до тебя: прадед, его отец и так далее в глубь веков.',
      'A member of your family who lived long before you did.',
    ],
    [
      ['mój daleki *przodek*', 'мой дальний предок', 'a distant ancestor of mine'],
      ['dom naszych *przodków*', 'дом наших предков', 'our ancestors’ house'],
      [
        'szukać informacji o *przodku*',
        'искать сведения о предке',
        'to look for information about an ancestor',
      ],
      ['być dumnym z *przodka*', 'гордиться предком', 'to be proud of an ancestor'],
      ['nasi *przodkowie*', 'наши предки', 'our ancestors'],
    ],
    [
      [
        'Nasi *przodkowie* nie mieli lodówek, a jakoś przechowywali jedzenie.',
        'У наших предков не было холодильников, а еду они как-то хранили.',
        'Our ancestors had no fridges and still managed to keep their food.',
      ],
      [
        'Teodor zrobił w arkuszu drzewo genealogiczne z setką *przodków*.',
        'Теодор составил в таблице родословное древо с сотней предков.',
        'Teodor has made a spreadsheet family tree with a hundred ancestors.',
      ],
      [
        'W archiwum można znaleźć akt urodzenia *przodka* sprzed stu lat.',
        'В архиве можно найти запись о рождении предка столетней давности.',
        'In the archive you can find an ancestor’s birth record from a century ago.',
      ],
    ],
    [
      ['daleki *przodek*', 'дальний предок', 'a distant ancestor'],
      ['odziedziczyć po *przodkach*', 'унаследовать от предков', 'to inherit from your ancestors'],
    ]
  ),
  pokolenie: page(
    [
      'Ludzie w podobnym wieku: dziadkowie to jedno, rodzice drugie, dzieci trzecie.',
      'Люди примерно одного возраста: бабушки и дедушки – одно, родители – другое, дети – третье.',
      'People of about the same age: grandparents are one, parents another, children a third.',
    ],
    [
      ['młode *pokolenie*', 'молодое поколение', 'the younger generation'],
      [
        'przepis z *pokolenia* na pokolenie',
        'рецепт из поколения в поколение',
        'a recipe passed down the generations',
      ],
      ['ludzie mojego *pokolenia*', 'люди моего поколения', 'people of my generation'],
      ['kilka *pokoleń* lekarzy', 'несколько поколений врачей', 'several generations of doctors'],
      ['różnica między *pokoleniami*', 'разница между поколениями', 'a gap between generations'],
    ],
    [
      [
        'Moje *pokolenie* pamięta jeszcze telefony z kablem.',
        'Моё поколение ещё помнит телефоны с проводом.',
        'My generation still remembers phones with a cord.',
      ],
      [
        'Ten zegar chodzi w naszej rodzinie od czterech *pokoleń* i zawsze się spóźnia.',
        'Эти часы ходят в нашей семье уже четыре поколения и вечно отстают.',
        'This clock has been in the family for four generations and has always run slow.',
      ],
      [
        'O tym, co jest modne, każde *pokolenie* ma własne zdanie.',
        'О том, что модно, у каждого поколения своё мнение.',
        'Every generation has its own idea of what’s fashionable.',
      ],
    ],
    [
      ['konflikt *pokoleń*', 'конфликт поколений', 'a generation gap'],
      ['następne *pokolenia*', 'будущие поколения', 'generations to come'],
    ]
  ),
  niemowlę: page(
    [
      'Bardzo małe dziecko, mniej więcej do pierwszych urodzin.',
      'Совсем маленький ребёнок, примерно до года.',
      'A very small child, up to about the first birthday.',
    ],
    [
      ['śpiące *niemowlę*', 'спящий младенец', 'a sleeping baby'],
      ['ubranka dla *niemowląt*', 'одежда для младенцев', 'baby clothes'],
      ['czytać coś *niemowlęciu*', 'читать что-нибудь младенцу', 'to read something to a baby'],
      ['mama z *niemowlęciem*', 'мама с младенцем', 'a mother with a baby'],
      [
        'trzy *niemowlęta* w przychodni',
        'три младенца в поликлинике',
        'three babies at the clinic',
      ],
    ],
    [
      [
        'W tramwaju ustąpiłem miejsca pani z *niemowlęciem*.',
        'В трамвае я уступил место женщине с младенцем.',
        'On the tram I gave up my seat to a woman with a baby.',
      ],
      [
        'Bociana zaśpiewała kołysankę i *niemowlę* obudziło się z zachwytu.',
        'Бочана спела колыбельную, и младенец проснулся от восторга.',
        'Bociana sang a lullaby, and the baby woke up in sheer delight.',
      ],
      [
        'W sklepie jest osobny dział z jedzeniem dla *niemowląt*.',
        'В магазине есть отдельный отдел детского питания для самых маленьких.',
        'The shop has a separate section for baby food.',
      ],
    ],
    [
      ['karmić *niemowlę*', 'кормить младенца', 'to feed a baby'],
      ['spać jak *niemowlę*', 'спать как младенец', 'to sleep like a baby'],
    ],
    [
      'Niemowlę – среднего рода, и при склонении основа длиннее: niemowlęcia, niemowlęciu, а во множественном – niemowlęta, niemowląt.',
      'Niemowlę is neuter and grows a longer stem: niemowlęcia, niemowlęta.',
    ]
  ),
  nastolatek: page(
    [
      'Ktoś, kto ma kilkanaście lat: już nie dziecko, jeszcze nie dorosły.',
      'Уже не ребёнок, ещё не взрослый: тот, кому «-надцать» лет.',
      'Somebody in their teens: no longer a child, not yet an adult.',
    ],
    [
      ['typowy *nastolatek*', 'типичный подросток', 'a typical teenager'],
      ['pokój *nastolatka*', 'комната подростка', 'a teenager’s room'],
      [
        'tłumaczyć coś *nastolatkowi*',
        'объяснять что-то подростку',
        'to explain something to a teenager',
      ],
      ['rozmawiać z *nastolatkiem*', 'разговаривать с подростком', 'to talk to a teenager'],
      ['film dla *nastolatków*', 'фильм для подростков', 'a film for teenagers'],
    ],
    [
      [
        'Karolina robi w radiu audycję, którą prowadzą sami *nastolatkowie*.',
        'Каролина делает на радио передачу, которую ведут сами подростки.',
        'Karolina produces a radio show presented entirely by teenagers.',
      ],
      [
        'Jako *nastolatek* chciałem mieć zespół, a skończyło się na flecie.',
        'Подростком я хотел собрать группу, а всё кончилось флейтой.',
        'As a teenager I wanted a band, and I ended up with a recorder.',
      ],
      [
        'Ten *nastolatek* w windzie pierwszy powiedział „dzień dobry”.',
        'Этот подросток в лифте первым поздоровался.',
        'The teenager in the lift was the first to say hello.',
      ],
    ],
    [
      ['zbuntowany *nastolatek*', 'бунтующий подросток', 'a rebellious teenager'],
      ['zachowywać się jak *nastolatek*', 'вести себя как подросток', 'to behave like a teenager'],
    ]
  ),
  dorastać: page(
    [
      'Z dziecka powoli stawać się dorosłym.',
      'Постепенно превращаться из ребёнка во взрослого.',
      'To turn, little by little, from a child into an adult.',
    ],
    [
      ['*dorastałem* na wsi', 'я вырос в деревне', 'I grew up in the country'],
      ['kiedy *dorośniesz*', 'когда вырастешь', 'when you grow up'],
      ['dzieci szybko *dorastają*', 'дети быстро взрослеют', 'children grow up fast'],
      ['ona już *dorosła*', 'она уже повзрослела', 'she has grown up now'],
      ['czas *dorosnąć*', 'пора повзрослеть', 'time to grow up'],
    ],
    [
      [
        '*Dorastałam* w małym mieście, gdzie wszyscy znali mojego psa.',
        'Я выросла в маленьком городе, где все знали мою собаку.',
        'I grew up in a small town where everybody knew my dog.',
      ],
      [
        'Kiedy *dorosnę*, kupię sobie tyle lodów, ile zechcę – powiedział czterdziestolatek.',
        'Когда вырасту, куплю себе столько мороженого, сколько захочу, – сказал сорокалетний мужчина.',
        'When I grow up I’ll buy as much ice cream as I like, said the man of forty.',
      ],
      [
        'Rozmowy o pieniądzach pomagają nastolatkom *dorosnąć*.',
        'Разговоры о деньгах помогают подросткам повзрослеть.',
        'Talking about money helps teenagers grow up.',
      ],
    ],
    [
      ['*dorastać* w dużej rodzinie', 'расти в большой семье', 'to grow up in a big family'],
      ['*dorosnąć* do decyzji', 'созреть для решения', 'to be ready for a decision'],
    ],
    [
      'Dorosnąć в прошедшем теряет ną: dorósł, dorosła, dorośli.',
      'The past of dorosnąć drops the ną: dorósł, dorosła, dorośli.',
    ]
  ),
  ciąża: page(
    [
      'Czas, kiedy kobieta czeka na urodzenie dziecka, około dziewięciu miesięcy.',
      'Время, когда женщина ждёт ребёнка, около девяти месяцев.',
      'The time when a woman is expecting a baby, about nine months.',
    ],
    [
      ['być w *ciąży*', 'быть беременной', 'to be pregnant'],
      ['zajść w *ciążę*', 'забеременеть', 'to get pregnant'],
      ['początek *ciąży*', 'начало беременности', 'early pregnancy'],
      [
        'przed *ciążą* biegała',
        'до беременности она бегала',
        'she used to run before her pregnancy',
      ],
      ['*ciąża* przebiega dobrze', 'беременность протекает хорошо', 'the pregnancy is going well'],
    ],
    [
      [
        'Moja siostra jest w piątym miesiącu *ciąży*.',
        'Моя сестра на пятом месяце беременности.',
        'My sister is five months pregnant.',
      ],
      [
        'W aptece i w przychodni kobiety w *ciąży* są obsługiwane poza kolejnością.',
        'Беременных в аптеке и поликлинике обслуживают без очереди.',
        'Pregnant women can skip the queue at the chemist’s and the clinic.',
      ],
      [
        'Prezenterka ogłosiła swoją *ciążę* na antenie, zanim powiedziała szefowi.',
        'Ведущая объявила о своей беременности в эфире раньше, чем сказала начальнику.',
        'The presenter announced her pregnancy on air before telling her boss.',
      ],
    ],
    [
      ['test na *ciążę*', 'тест на беременность', 'a pregnancy test'],
      ['zwolnienie w *ciąży*', 'больничный по беременности', 'sick leave during pregnancy'],
    ],
    [
      '«Беременна» обычно говорят оборотом jest w ciąży. «На пятом месяце» – w piątym miesiącu ciąży.',
      'Pregnant is usually jest w ciąży, literally is in pregnancy.',
    ]
  ),
  przedszkole: page(
    [
      'Miejsce, gdzie małe dzieci bawią się i uczą, zanim pójdą do szkoły.',
      'Сюда ходят малыши до школы, пока родители на работе.',
      'Where small children go before school age while their parents are at work.',
    ],
    [
      ['publiczne *przedszkole*', 'государственный детский сад', 'a public nursery school'],
      [
        'zapisać dziecko do *przedszkola*',
        'записать ребёнка в сад',
        'to enrol a child at nursery school',
      ],
      ['bawić się w *przedszkolu*', 'играть в садике', 'to play at nursery school'],
      ['plac przed *przedszkolem*', 'площадка перед садом', 'the yard in front of the nursery'],
      ['brakuje *przedszkoli*', 'не хватает детских садов', 'there aren’t enough nursery schools'],
    ],
    [
      [
        'Odbiorę małego z *przedszkola* przed czwartą.',
        'Я заберу малыша из садика до четырёх.',
        'I’ll pick the little one up from nursery before four.',
      ],
      [
        'Rekrutacja do *przedszkoli* rusza zwykle wiosną, przez internet.',
        'Приём в детские сады обычно открывается весной, через интернет.',
        'Nursery school applications usually open in spring, online.',
      ],
      [
        'Dzejson czytał w *przedszkolu* bajki i wyszedł z kokardą we włosach.',
        'Джейсон читал в садике сказки и вышел с бантом в волосах.',
        'Dzejson read stories at the nursery and came out with a bow in his hair.',
      ],
    ],
    [
      ['chodzić do *przedszkola*', 'ходить в детский сад', 'to attend nursery school'],
      [
        'odebrać dziecko z *przedszkola*',
        'забрать ребёнка из сада',
        'to pick a child up from nursery',
      ],
    ]
  ),
  bajka: page(
    [
      'Opowieść dla dzieci, często ze smokiem albo z mówiącym zwierzęciem. Tak mówi się też o kreskówce.',
      'Детская история с чудесами. Так же называют и мультик.',
      'A children’s story full of wonders. The word is also used for a cartoon.',
    ],
    [
      ['*bajka* na dobranoc', 'сказка на ночь', 'a bedtime story'],
      ['książka z *bajkami*', 'книга сказок', 'a book of fairy tales'],
      ['opowiedz mi *bajkę*', 'расскажи мне сказку', 'tell me a story'],
      ['jak w *bajce*', 'как в сказке', 'like in a fairy tale'],
      ['nie opowiadaj *bajek*', 'не рассказывай сказки', 'don’t tell me fairy stories'],
    ],
    [
      [
        'Dzieci oglądają *bajki* tylko pół godziny dziennie.',
        'Дети смотрят мультики всего полчаса в день.',
        'The children watch cartoons for only half an hour a day.',
      ],
      [
        'Pan Rudek zna tylko jedną *bajkę*: o misiu, który zasnął na zimę i nikt go nie budził.',
        'Рудек знает только одну сказку: про мишку, который уснул на зиму, и никто его не будил.',
        'Rudek knows only one story: about a bear who went to sleep for the winter and nobody woke him.',
      ],
      [
        'Ten hotel nad jeziorem wygląda jak z *bajki*.',
        'Эта гостиница у озера выглядит как из сказки.',
        'That hotel by the lake looks like something out of a fairy tale.',
      ],
    ],
    [
      ['morał *bajki*', 'мораль сказки', 'the moral of the story'],
      [
        'opowiadać *bajki*',
        'рассказывать сказки, выдумывать',
        'to tell stories, to make things up',
      ],
    ],
    [
      'Это не «байка», а сказка. И мультики дети тоже называют bajki: oglądać bajki – смотреть мультики.',
      'To a child bajki are often cartoons: oglądać bajki means to watch cartoons.',
    ]
  ),
  rozpieszczać: page(
    [
      'Pozwalać komuś na wszystko i dawać mu za dużo przyjemności.',
      'Позволять всё и задаривать так, что человек привыкает к этому.',
      'To let somebody have their way and give them too many treats.',
    ],
    [
      ['*rozpieszczać* dzieci', 'баловать детей', 'to spoil children'],
      ['nie *rozpieszczaj* go', 'не балуй его', 'don’t spoil him'],
      ['babcia mnie *rozpieściła*', 'бабушка меня избаловала', 'granny spoilt me'],
      ['pogoda nas nie *rozpieszcza*', 'погода нас не балует', 'the weather isn’t kind to us'],
      [
        '*rozpieszczę* cię śniadaniem do łóżka',
        'побалую тебя завтраком в постель',
        'I’ll spoil you with breakfast in bed',
      ],
    ],
    [
      [
        'W tym tygodniu pogoda nas nie *rozpieszcza*, więc weź kurtkę.',
        'На этой неделе погода нас не балует, так что возьми куртку.',
        'The weather’s not being kind this week, so take a jacket.',
      ],
      [
        'Ciocia tak *rozpieściła* psa, że je tylko z talerzyka.',
        'Тётя так избаловала собаку, что та ест только с блюдечка.',
        'My aunt has spoilt the dog so much that it will only eat off a saucer.',
      ],
      [
        'Rodzice boją się, że *rozpieszczą* syna prezentami.',
        'Родители боятся, что избалуют сына подарками.',
        'The parents are afraid that presents will spoil their son.',
      ],
    ],
    [
      [
        '*rozpieszczać* kogoś prezentami',
        'баловать кого-то подарками',
        'to spoil somebody with presents',
      ],
      ['*rozpieszczać* wnuki', 'баловать внуков', 'to spoil your grandchildren'],
    ],
    [
      'Польское balować – это «гулять на вечеринке», а не «баловать». Баловать – rozpieszczać.',
      'Balować means to party. To spoil a child is rozpieszczać.',
    ]
  ),
  przytulić: page(
    [
      'Objąć kogoś czule, żeby poczuł się bezpiecznie.',
      'Нежно обнять, чтобы человеку стало спокойно и тепло.',
      'To put your arms round somebody tenderly so that they feel safe.',
    ],
    [
      ['*przytul* mnie', 'обними меня', 'give me a hug'],
      ['*przytulić* psa', 'прижать к себе собаку', 'to cuddle a dog'],
      ['*przytuliła* się do mamy', 'она прижалась к маме', 'she snuggled up to her mum'],
      ['*przytulają* się na powitanie', 'они обнимаются при встрече', 'they hug when they meet'],
    ],
    [
      [
        'Kiedy wnuczek się przewróci, babcia najpierw go *przytula*.',
        'Когда внук падает, бабушка первым делом прижимает его к себе.',
        'When her grandson falls over, granny gives him a cuddle first.',
      ],
      [
        'Czasem człowiek chce tylko, żeby ktoś go *przytulił* i nic nie radził.',
        'Иногда хочется только, чтобы тебя обняли и ничего не советовали.',
        'Sometimes all you want is a hug and no advice.',
      ],
      [
        'Kot pozwala się *przytulać* dokładnie przez trzy sekundy.',
        'Кошка позволяет себя обнимать ровно три секунды.',
        'The cat allows itself to be cuddled for exactly three seconds.',
      ],
    ],
    [
      ['mocno *przytulić*', 'крепко обнять', 'to hug tight'],
      ['*przytulić* się do kogoś', 'прижаться к кому-то', 'to snuggle up to somebody'],
    ],
    [
      'Без się – винительный: przytulić dziecko. С się – do и родительный: przytulić się do mamy.',
      'Without się take the accusative; with się use do and the genitive.',
    ]
  ),
  pocałować: page(
    [
      'Dotknąć ustami kogoś albo czegoś, z miłością lub na powitanie.',
      'Коснуться губами – из нежности или здороваясь.',
      'To touch somebody or something with your lips, out of love or in greeting.',
    ],
    [
      ['*pocałował* ją w policzek', 'он поцеловал её в щёку', 'he kissed her on the cheek'],
      ['*pocałuj* babcię', 'поцелуй бабушку', 'give granny a kiss'],
      [
        '*całują* się na przystanku',
        'они целуются на остановке',
        'they’re kissing at the bus stop',
      ],
      ['chciałam go *pocałować*', 'я хотела его поцеловать', 'I wanted to kiss him'],
      ['*całuję* mocno', 'крепко целую', 'lots of love'],
    ],
    [
      [
        'Przed wyjściem do pracy zawsze *całuję* żonę w czoło.',
        'Перед уходом на работу я всегда целую жену в лоб.',
        'Before leaving for work I always kiss my wife on the forehead.',
      ],
      [
        'Na końcu kartki babcia napisała „*całuję*” i narysowała serce.',
        'В конце открытки бабушка написала «целую» и нарисовала сердечко.',
        'At the end of the card granny wrote “love and kisses” and drew a heart.',
      ],
      [
        'Pod jemiołą Teodor *pocałował* Karolinę i sprawdził, czy to się liczy.',
        'Под омелой Теодор поцеловал Каролину и проверил, считается ли это.',
        'Teodor kissed Karolina under the mistletoe and then checked whether it counted.',
      ],
    ],
    [
      ['*pocałować* w rękę', 'поцеловать руку', 'to kiss somebody’s hand'],
      ['*całować* na pożegnanie', 'целовать на прощание', 'to kiss goodbye'],
    ]
  ),
  'ożenić się': page(
    [
      'Wziąć ślub i mieć żonę. Tak mówi się tylko o mężczyźnie.',
      'Вступить в брак – говорят только о мужчине.',
      'To take a wife. It is said only of a man.',
    ],
    [
      ['*ożenił się* z Włoszką', 'он женился на итальянке', 'he married an Italian woman'],
      ['chcę *się ożenić*', 'я хочу жениться', 'I want to get married'],
      ['kiedy *się ożenisz*?', 'когда ты женишься?', 'when will you get married?'],
      ['*żeni się* w czerwcu', 'он женится в июне', 'he’s getting married in June'],
      ['*ożeń się* wreszcie', 'женись уже наконец', 'it’s time you got married'],
    ],
    [
      [
        'Kuzyn *żeni się* w sierpniu i szuka tańszej orkiestry.',
        'Двоюродный брат женится в августе и ищет оркестр подешевле.',
        'My cousin is getting married in August and is looking for a cheaper band.',
      ],
      [
        'Profesor tak długo czytał, że prawie zapomniał *się ożenić*.',
        'Профессор так долго читал, что чуть не забыл жениться.',
        'The professor spent so long reading that he nearly forgot to get married.',
      ],
      [
        'Dziadek *ożenił się* z babcią, kiedy oboje mieli po dwadzieścia lat.',
        'Дедушка женился на бабушке, когда им обоим было по двадцать лет.',
        'Grandad married grandma when they were both twenty.',
      ],
    ],
    [
      ['*ożenić się* z miłości', 'жениться по любви', 'to marry for love'],
      ['*ożenić się* drugi raz', 'жениться во второй раз', 'to marry again'],
    ],
    [
      'Только о мужчине, и предлог z: ożenić się z Anią, не «на». О женщине – wyjść za mąż za kogoś.',
      'Only for a man, and with z: ożenić się z Anią. For a woman it’s wyjść za mąż, with za: za Adama.',
    ]
  ),
  'rozstać się': page(
    [
      'Przestać być razem albo pożegnać się na dłużej.',
      'Перестать быть парой или надолго разлучиться.',
      'To stop being a couple, or to part for a long time.',
    ],
    [
      ['*rozstał się* z dziewczyną', 'он расстался с девушкой', 'he split up with his girlfriend'],
      [
        'nie mogę *się rozstać* z tym swetrem',
        'не могу расстаться с этим свитером',
        'I can’t part with this jumper',
      ],
      ['*rozstaliśmy się* w zgodzie', 'мы расстались по-хорошему', 'we parted on good terms'],
      [
        '*rozstają się* na dworcu',
        'они расстаются на вокзале',
        'they’re saying goodbye at the station',
      ],
    ],
    [
      [
        'Koleżanka *rozstała się* z chłopakiem i przyszła do mnie z lodami.',
        'Подруга рассталась с парнем и пришла ко мне с мороженым.',
        'My friend split up with her boyfriend and turned up at my place with ice cream.',
      ],
      [
        'Pan Rudek nie umie *się rozstać* z fotelem, który ma trzy nogi.',
        'Рудек никак не может расстаться с креслом, у которого три ножки.',
        'Rudek can’t bring himself to part with an armchair that has three legs.',
      ],
      [
        '*Rozstaniemy się* na lotnisku i zobaczymy się dopiero w lipcu.',
        'Мы простимся в аэропорту и увидимся только в июле.',
        'We’ll say goodbye at the airport and won’t meet again until July.',
      ],
    ],
    [
      ['*rozstać się* po latach', 'расстаться спустя годы', 'to split up after many years'],
      ['*rozstać się* z pracą', 'распрощаться с работой', 'to leave a job'],
    ],
    [
      'Расстаться с кем-то – rozstać się z kimś. Официальный развод – это уже rozwód и rozwieść się.',
      'Rozstać się is to split up; a legal divorce is rozwieść się.',
    ]
  ),
  związek: page(
    [
      'To, że dwoje ludzi jest razem, albo to, co łączy dwie sprawy.',
      'Когда двое вместе, а ещё то, что связывает два явления.',
      'Two people being together, or whatever connects two things.',
    ],
    [
      ['szczęśliwy *związek*', 'счастливые отношения', 'a happy relationship'],
      ['być w *związku*', 'состоять в отношениях', 'to be in a relationship'],
      ['nie widzę *związku*', 'не вижу связи', 'I see no connection'],
      ['w *związku* z urlopem', 'в связи с отпуском', 'because of the holidays'],
      ['*związki* na odległość', 'отношения на расстоянии', 'long-distance relationships'],
      ['przed tym *związkiem*', 'до этих отношений', 'before this relationship'],
    ],
    [
      [
        'Karolina pyta słuchaczy, czy *związek* na odległość ma sens.',
        'Каролина спрашивает слушателей, есть ли смысл в отношениях на расстоянии.',
        'Karolina asks listeners whether a long-distance relationship makes sense.',
      ],
      [
        'W *związku* z remontem przychodnia jest dziś nieczynna.',
        'В связи с ремонтом поликлиника сегодня не работает.',
        'The clinic is closed today because of building work.',
      ],
      [
        'Profesor bada *związek* między kawą a gubieniem parasoli.',
        'Профессор изучает связь между кофе и потерянными зонтами.',
        'The professor is studying the link between coffee and lost umbrellas.',
      ],
    ],
    [
      ['poważny *związek*', 'серьёзные отношения', 'a serious relationship'],
      [
        'mieć *związek* z czymś',
        'иметь отношение к чему-то',
        'to have something to do with something',
      ],
    ],
    [
      'Русским «отношениям» пары соответствует единственное число: związek, w związku. А w związku z – это «в связи с».',
      'A couple’s relationship is singular: związek. W związku z means because of.',
    ]
  ),
  randka: page(
    [
      'Umówione spotkanie dwóch osób, które się sobie podobają.',
      'Встреча двоих, которые друг другу нравятся.',
      'An arranged meeting between two people who like each other.',
    ],
    [
      ['udana *randka*', 'удачное свидание', 'a successful date'],
      ['umówić się na *randkę*', 'назначить свидание', 'to arrange a date'],
      ['spóźnić się na *randkę*', 'опоздать на свидание', 'to be late for a date'],
      ['opowiadać o *randce*', 'рассказывать о свидании', 'to talk about a date'],
      ['po trzech *randkach*', 'после трёх свиданий', 'after three dates'],
    ],
    [
      [
        'W piątek nie mogę, bo mam *randkę*.',
        'В пятницу не могу: у меня свидание.',
        'I can’t make Friday, I’ve got a date.',
      ],
      [
        'Na *randce* rozmawiali trzy godziny, głównie o tym, jak parkować.',
        'На свидании они проговорили три часа, в основном о том, как парковаться.',
        'On their date they talked for three hours, mostly about parking.',
      ],
      [
        'Rodzice raz w miesiącu chodzą na *randkę*, a nas zostawiają z babcią.',
        'Родители раз в месяц ходят на свидание, а нас оставляют с бабушкой.',
        'Once a month our parents go on a date and leave us with granny.',
      ],
    ],
    [
      ['iść na *randkę*', 'идти на свидание', 'to go on a date'],
      ['*randka* w ciemno', 'свидание вслепую', 'a blind date'],
    ],
    [
      'Randka – только романтическое свидание. Деловая встреча – spotkanie, а «до свидания» – do widzenia.',
      'Randka is only romantic. A business meeting is spotkanie.',
    ]
  ),
  wierny: page(
    [
      'Ktoś, kto zostaje przy tobie i nie zdradza.',
      'Тот, кто остаётся рядом и не предаёт.',
      'Somebody who stays by you and never betrays you.',
    ],
    [
      ['*wierny* przyjaciel', 'верный друг', 'a loyal friend'],
      ['*wierna* żona', 'верная жена', 'a faithful wife'],
      [
        'nagroda dla *wiernych* klientów',
        'награда постоянным клиентам',
        'a reward for loyal customers',
      ],
      ['*wierniejszy* niż pies', 'преданнее собаки', 'more loyal than a dog'],
      [
        'być *wiernym* swoim zasadom',
        'оставаться верным своим принципам',
        'to stick to your principles',
      ],
    ],
    [
      [
        'Bociana ma *wiernych* słuchaczy, którzy przychodzą na każdy koncert.',
        'У Бочаны есть преданные слушатели, которые ходят на каждый концерт.',
        'Bociana has loyal fans who come to every concert.',
      ],
      [
        'Od lat jestem *wierna* piekarni za rogiem.',
        'Я уже много лет верна булочной за углом.',
        'I’ve been faithful to the bakery round the corner for years.',
      ],
      [
        'Film jest dość *wierny* książce, tylko kot dostał większą rolę.',
        'Фильм довольно точно следует книге, только коту дали роль побольше.',
        'The film is fairly true to the book, only the cat got a bigger part.',
      ],
    ],
    [
      ['*wierny* kibic', 'преданный болельщик', 'a loyal fan'],
      ['*wierna* kopia', 'точная копия', 'an exact copy'],
    ],
    [
      '«Верный ответ» – это dobra или poprawna odpowiedź, а не wierna. Wierny – о преданности и точности копии.',
      'A correct answer is poprawna, not wierna. Wierny is about loyalty or a faithful copy.',
    ]
  ),
  'przyjaźnić się': page(
    [
      'Być czyimś przyjacielem. Zaprzyjaźnić się to dopiero nim zostać.',
      'Быть друзьями. А zaprzyjaźnić się – только подружиться.',
      'To be somebody’s friend. Zaprzyjaźnić się is to become one.',
    ],
    [
      ['*przyjaźnimy się* od lat', 'мы дружим много лет', 'we’ve been friends for years'],
      ['*przyjaźni się* z Teodorem', 'дружит с Теодором', 'is friends with Teodor'],
      ['*zaprzyjaźniłam się* z nimi', 'я с ними подружилась', 'I made friends with them'],
      ['łatwo *się zaprzyjaźnić*', 'легко подружиться', 'it’s easy to make friends'],
      ['nasze dzieci *się przyjaźnią*', 'наши дети дружат', 'our children are friends'],
    ],
    [
      [
        'Na kursie *zaprzyjaźniłem się* z dwiema osobami z Gruzji.',
        'На курсах я подружился с двумя людьми из Грузии.',
        'On the course I made friends with two people from Georgia.',
      ],
      [
        'Szarlotka i Bociana *przyjaźnią się*, choć jedna wstaje o piątej, a druga o dwunastej.',
        'Шарлотка и Бочана дружат, хотя одна встаёт в пять, а другая в двенадцать.',
        'Szarlotka and Bociana are friends, though one gets up at five and the other at noon.',
      ],
      [
        'Pies i listonosz chyba nigdy *się nie zaprzyjaźnią*.',
        'Пёс и почтальон, похоже, никогда не подружатся.',
        'The dog and the postman will probably never be friends.',
      ],
    ],
    [
      ['*przyjaźnić się* od dzieciństwa', 'дружить с детства', 'to be friends from childhood'],
      ['szybko *się zaprzyjaźnić*', 'быстро подружиться', 'to make friends quickly'],
    ],
    [
      'В польском глагол всегда с się и с предлогом z: przyjaźnię się z nią.',
      'The verb always takes się, and z for the other person.',
    ]
  ),
  młodość: page(
    [
      'Czas, kiedy jest się młodym: po dzieciństwie, przed wiekiem średnim.',
      'Пора между детством и зрелыми годами.',
      'The time of life between childhood and middle age.',
    ],
    [
      ['moja *młodość*', 'моя молодость', 'my youth'],
      ['wspomnienia z *młodości*', 'воспоминания молодости', 'memories of one’s youth'],
      [
        'w *młodości* grał w zespole',
        'в молодости он играл в группе',
        'he played in a band when he was young',
      ],
      ['tęsknić za *młodością*', 'скучать по молодости', 'to miss one’s youth'],
      ['muzyka mojej *młodości*', 'музыка моей молодости', 'the music of my youth'],
    ],
    [
      [
        'Mama pokazała zdjęcia z *młodości*, a tam fryzura jak chmura.',
        'Мама показала фотографии своей молодости, а там причёска как облако.',
        'Mum showed us photos from her youth, featuring hair like a cloud.',
      ],
      [
        'W *młodości* mieszkałam w akademiku i umiałam gotować na jednym palniku.',
        'В молодости я жила в общежитии и умела готовить на одной конфорке.',
        'When I was young I lived in a hall of residence and could cook on a single ring.',
      ],
      [
        'Ta piosenka przypomina rodzicom *młodość*.',
        'Эта песня напоминает родителям о молодости.',
        'That song reminds my parents of their youth.',
      ],
    ],
    [
      ['wieczna *młodość*', 'вечная молодость', 'eternal youth'],
      ['druga *młodość*', 'вторая молодость', 'a second youth'],
    ],
    [
      'Młodość – это пора жизни. Молодые люди как группа, «молодёжь», – młodzież.',
      'Młodość is a time of life; young people as a group are młodzież.',
    ]
  ),
  teść: page(
    [
      'Ojciec żony albo ojciec męża.',
      'Отец жены или отец мужа: для обоих в польском одно слово.',
      'Your wife’s father or your husband’s father.',
    ],
    [
      ['mój *teść*', 'мой тесть', 'my father-in-law'],
      ['samochód *teścia*', 'машина тестя', 'my father-in-law’s car'],
      [
        'pomóc *teściowi* w ogrodzie',
        'помочь тестю в саду',
        'to help your father-in-law in the garden',
      ],
      [
        'grać z *teściem* w szachy',
        'играть со свёкром в шахматы',
        'to play chess with your father-in-law',
      ],
      ['obiad u *teściów*', 'обед у родителей мужа', 'lunch at my in-laws’'],
    ],
    [
      [
        '*Teść* pożyczył nam wiertarkę i przyjechał razem z nią.',
        'Тесть одолжил нам дрель и приехал вместе с ней.',
        'My father-in-law lent us his drill and came along with it.',
      ],
      [
        'W niedzielę jedziemy do *teściów*, więc muszę jeszcze kupić kwiaty.',
        'В воскресенье мы едем к родителям мужа, так что мне ещё нужно купить цветы.',
        'We’re going to my in-laws’ on Sunday, so I still have to buy flowers.',
      ],
      [
        'Z *teściem* rozmawiam głównie o pogodzie i zawsze się zgadzamy.',
        'С тестем мы говорим в основном о погоде и всегда друг с другом согласны.',
        'My father-in-law and I mostly talk about the weather, and we always agree.',
      ],
    ],
    [
      ['przyszły *teść*', 'будущий тесть', 'a future father-in-law'],
      ['mieszkać z *teściami*', 'жить с родителями жены', 'to live with your in-laws'],
    ],
    [
      'Teściowie – оба родителя мужа или жены вместе: jedziemy do teściów. По отдельности – teść и teściowa.',
      'Teściowie are both parents-in-law together: jedziemy do teściów.',
    ]
  ),
  szwagier: page(
    [
      'Mąż siostry albo brat żony czy męża.',
      'Муж сестры, брат жены или брат мужа: по-польски всё это одно слово.',
      'Your sister’s husband, or your wife’s or husband’s brother.',
    ],
    [
      ['mój *szwagier*', 'мой шурин', 'my brother-in-law'],
      ['firma *szwagra*', 'фирма шурина', 'my brother-in-law’s company'],
      [
        'oddać *szwagrowi* przyczepę',
        'вернуть шурину прицеп',
        'to give your brother-in-law his trailer back',
      ],
      [
        'robić remont ze *szwagrem*',
        'делать ремонт с шурином',
        'to do up a flat with your brother-in-law',
      ],
      ['mam dwóch *szwagrów*', 'у меня два шурина', 'I have two brothers-in-law'],
    ],
    [
      [
        'Mój *szwagier* pracuje w urzędzie i wie, które okienko jest naprawdę czynne.',
        'Муж моей сестры работает в городской администрации и знает, какое окошко действительно работает.',
        'My brother-in-law works at the council office and knows which window is actually open.',
      ],
      [
        'Zapytaj *szwagra*, czy pomoże nam w sobotę przy przeprowadzce.',
        'Спроси мужа сестры, не поможет ли он нам в субботу с переездом.',
        'Ask your brother-in-law if he’ll help us with the move on Saturday.',
      ],
      [
        'Na weselu siedziałam obok *szwagra*, więc wiem już wszystko o silnikach.',
        'На свадьбе я сидела рядом с деверем, так что теперь знаю о двигателях всё.',
        'At the wedding I sat next to my brother-in-law, so now I know everything about engines.',
      ],
    ],
    [
      ['były *szwagier*', 'бывший шурин', 'an ex-brother-in-law'],
      [
        'kupić samochód od *szwagra*',
        'купить машину у шурина',
        'to buy a car from your brother-in-law',
      ],
    ],
    [
      'Zięć – только муж дочери. Муж сестры, хотя по-русски он тоже зять, – это szwagier.',
      'Don’t mix it up with zięć, your daughter’s husband. Your sister’s husband is szwagier.',
    ]
  ),
  szwagierka: page(
    [
      'Siostra męża albo żony. Także żona brata.',
      'Сестра мужа, сестра жены или жена брата.',
      'Your husband’s or wife’s sister, or your brother’s wife.',
    ],
    [
      ['moja *szwagierka*', 'моя золовка', 'my sister-in-law'],
      ['dzieci *szwagierki*', 'дети золовки', 'my sister-in-law’s children'],
      [
        'kupić prezent *szwagierce*',
        'купить подарок свояченице',
        'to buy your sister-in-law a present',
      ],
      [
        'bardzo lubię *szwagierkę*',
        'я очень люблю свою золовку',
        'I’m very fond of my sister-in-law',
      ],
      [
        'iść ze *szwagierką* na zakupy',
        'пойти со свояченицей по магазинам',
        'to go shopping with your sister-in-law',
      ],
    ],
    [
      [
        'Moja *szwagierka* jest pielęgniarką i cała rodzina dzwoni do niej zamiast na infolinię.',
        'Моя золовка медсестра, и вся родня звонит ей вместо горячей линии.',
        'My sister-in-law is a nurse, and the whole family rings her instead of the helpline.',
      ],
      [
        'Dzieci zostają w sobotę u *szwagierki*, więc mamy wolny wieczór.',
        'В субботу дети остаются у свояченицы, так что вечер у нас свободный.',
        'The children are staying at my sister-in-law’s on Saturday, so we have the evening free.',
      ],
      [
        'Przepis na ten sernik dała mi *szwagierka*, ale o jednym składniku zapomniała powiedzieć. Specjalnie.',
        'Рецепт этого чизкейка дала мне золовка, но об одном ингредиенте сказать забыла. Нарочно.',
        'My sister-in-law gave me the recipe for this cheesecake but forgot to mention one ingredient. On purpose.',
      ],
    ],
    [
      ['przyszła *szwagierka*', 'будущая золовка', 'a future sister-in-law'],
      ['dogadywać się ze *szwagierką*', 'ладить с золовкой', 'to get on with your sister-in-law'],
    ],
    [
      'Жену брата называют ещё и bratowa. А вот жена сына, невестка, – это synowa.',
      'A brother’s wife is also called bratowa. Your son’s wife is synowa.',
    ]
  ),
  narzeczony: page(
    [
      'Mężczyzna między zaręczynami a ślubem.',
      'Мужчина после помолвки, но до свадьбы.',
      'A man after the engagement and before the wedding.',
    ],
    [
      ['mój *narzeczony*', 'мой жених', 'my fiancé'],
      ['rodzice *narzeczonego*', 'родители жениха', 'my fiancé’s parents'],
      ['dała *narzeczonemu* klucze', 'она дала жениху ключи', 'she gave her fiancé the keys'],
      ['mieszkać z *narzeczonym*', 'жить с женихом', 'to live with your fiancé'],
      ['para *narzeczonych*', 'помолвленная пара', 'an engaged couple'],
    ],
    [
      [
        'Poznajcie się, to mój *narzeczony*.',
        'Познакомьтесь, это мой жених.',
        'I’d like you to meet my fiancé.',
      ],
      [
        'Zostawiłam *narzeczonego* na godzinę z babcią i widział już wszystkie moje zdjęcia z przedszkola.',
        'Я на час оставила жениха с бабушкой, и он уже видел все мои детсадовские фотографии.',
        'I left my fiancé with Grandma for an hour, and he’s already seen all my nursery school photos.',
      ],
      [
        'Wybieramy z *narzeczonym* salę na wesele i na razie zgadzamy się tylko co do daty.',
        'Мы с женихом выбираем зал для свадьбы и пока сошлись только на дате.',
        'My fiancé and I are choosing a wedding venue, and so far we only agree on the date.',
      ],
    ],
    [
      ['były *narzeczony*', 'бывший жених', 'a former fiancé'],
      ['przyjść z *narzeczonym*', 'прийти с женихом', 'to come with your fiancé'],
    ],
    [
      'На самой свадьбе жених уже не narzeczony, а pan młody. Склоняется слово как прилагательное: bez narzeczonego.',
      'On the wedding day itself he’s pan młody. The word is declined like an adjective: bez narzeczonego, z narzeczonym.',
    ]
  ),
  narzeczona: page(
    [
      'Kobieta, która przyjęła pierścionek i czeka na ślub.',
      'Девушка, которая приняла предложение и ждёт свадьбы.',
      'A woman who has said yes to a proposal and is waiting for the wedding.',
    ],
    [
      ['jego *narzeczona*', 'его невеста', 'his fiancée'],
      ['pierścionek dla *narzeczonej*', 'кольцо для невесты', 'a ring for his fiancée'],
      [
        'przedstawić rodzicom *narzeczoną*',
        'познакомить родителей с невестой',
        'to introduce your fiancée to your parents',
      ],
      ['tydzień bez *narzeczonej*', 'неделя без невесты', 'a week without his fiancée'],
      [
        'obie *narzeczone* znają się ze szkoły',
        'обе невесты знакомы ещё со школы',
        'the two fiancées know each other from school',
      ],
    ],
    [
      [
        'Przyjdę na kolację z *narzeczoną*, ona nie je mięsa.',
        'Я приду на ужин с невестой, она не ест мяса.',
        'I’ll be bringing my fiancée to dinner. She doesn’t eat meat.',
      ],
      [
        'Mamy wspólnego psa, pralkę i ogródek, ale w formularzu to wciąż tylko *narzeczona*.',
        'У нас общая собака, общая стиралка и общий огород, но в анкете она всё ещё просто невеста.',
        'We share a dog, a washing machine and a garden, but on the form she’s still only my fiancée.',
      ],
      [
        '*Narzeczona* mojego brata uczy się polskiego i już poprawia jego błędy.',
        'Невеста моего брата учит польский и уже исправляет его ошибки.',
        'My brother’s fiancée is learning Polish and already corrects his mistakes.',
      ],
    ],
    [
      ['była *narzeczona*', 'бывшая невеста', 'a former fiancée'],
      [
        'wyjechać z *narzeczoną* na weekend',
        'уехать с невестой на выходные',
        'to go away with your fiancée for the weekend',
      ],
    ],
    [
      'На свадьбе невеста – уже panna młoda. А невестка, жена сына, – это synowa.',
      'On the wedding day she’s panna młoda. The word is declined like an adjective: dla narzeczonej, z narzeczoną.',
    ]
  ),
  chrzest: page(
    [
      'Uroczystość w kościele, podczas której ktoś staje się chrześcijaninem.',
      'Церковный обряд, после которого человек становится христианином.',
      'The church ceremony at which somebody becomes a Christian.',
    ],
    [
      ['zaproszenie na *chrzest*', 'приглашение на крещение', 'an invitation to a christening'],
      ['data *chrztu*', 'дата крещения', 'the date of the baptism'],
      ['obiad po *chrzcie*', 'праздничный обед после крещения', 'the lunch after the christening'],
      [
        'przed *chrztem* rozmawiamy z księdzem',
        'перед крещением мы беседуем со священником',
        'before the baptism we talk to the priest',
      ],
      [
        'w tę niedzielę są dwa *chrzty*',
        'в это воскресенье два крещения',
        'there are two christenings this Sunday',
      ],
    ],
    [
      [
        '*Chrzest* córki odbędzie się dwunastego maja o jedenastej, serdecznie zapraszamy.',
        'Крещение дочери состоится двенадцатого мая в одиннадцать, будем рады вас видеть.',
        'Our daughter’s christening is on the twelfth of May at eleven, and we’d love you to come.',
      ],
      [
        'Za datę *chrztu* Polski uważa się rok 966.',
        'Датой крещения Польши считается 966 год.',
        'The year 966 is regarded as the date of Poland’s baptism.',
      ],
      [
        'Dzień przed świętami w okienku na poczcie to był mój *chrzest* bojowy.',
        'День перед праздниками в окошке на почте стал моим боевым крещением.',
        'A day at the post office counter just before Christmas was my baptism of fire.',
      ],
    ],
    [
      ['*chrzest* bojowy', 'боевое крещение', 'a baptism of fire'],
      ['trzymać dziecko do *chrztu*', 'быть крёстным или крёстной', 'to be a child’s godparent'],
    ],
    [
      'Chrzest – сам обряд, а chrzciny – ещё и семейный праздник после него. Русский «крест» – это krzyż.',
      'Chrzest is the ceremony, chrzciny is the family party as well. Mind the endings: chrztu, chrztem, but po chrzcie.',
    ]
  ),
};
