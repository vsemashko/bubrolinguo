import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** What Pan Rudek reports after his night at the telescope. */
const report =
  'Szanowny Panie Profesorze, uprzejmie informuję, że od trzeciej do czwartej pilnowałem teleskopu za panią Karolinę, z którą się zamieniłem. Piętnaście po trzeciej nad kominem pojawiła się kometa. Była duża, jasna i bardzo cicha. Umawialiśmy się, że osoba, która ją zobaczy, obudzi cały dom. Nie obudziłem jednak nikogo, ponieważ po raz pierwszy od miesiąca wszyscy spokojnie spali. Będzie ją widać jeszcze jedną noc, a potem dopiero za siedemdziesiąt lat. Proszę wtedy zapukać, tylko niezbyt głośno. Z poważaniem, Rudek. PS Zdjęć nie robiłem. Kometa nie prosiła.';

/** The house waits for a comet by turns, and it comes to the one who wakes nobody. */
export const debut: Debut = {
  title: ['Комета в три часа ночи', 'A comet at three in the morning'],
  goal: [
    'Договорись о ночных дежурствах: кто, когда и за кого.',
    'Settle the night shifts: who, when and in whose place.',
  ],
  listening: { first: [2, 7], again: [4, 7] },
  tasks: [
    meaning(
      'Co Karolina ma robić o trzeciej?',
      {
        lines: [
          [
            'professor',
            'Dziś w nocy zobaczymy kometę, która wraca co siedemdziesiąt lat! Teleskop mam jednak tylko jeden, więc będziemy obserwować niebo na zmianę.',
          ],
          ['karolina', 'Cudownie! Byle nie w środku nocy.'],
          ['professor', 'O trzeciej pani kolej.'],
        ],
      },
      'pani kolej',
      ['Stać w kolejce do teleskopu.', 'Spać jak wszyscy.', 'Patrzeć w niebo.'],
      2,
      [
        'Что соседи делят между собой: места друг за другом или время?',
        'What are the neighbours sharing out: places in a line, or hours?',
      ],
      [
        'Pani kolej – «ваша очередь»: с трёх у телескопа Каролина. Стоять друг за другом – это уже kolejka.',
        'Pani kolej is “your turn”: from three o’clock the telescope is Karolina’s. A line of people would be a kolejka.',
      ]
    ),
    meaning(
      'O której będzie patrzeć Karolina?',
      {
        lines: [
          [
            'karolina',
            'Panie Rudku, pan patrzy o dziewiątej wieczorem, a ja o trzeciej w nocy. Zamieni się pan ze mną?',
          ],
          ['rudek', 'Dobrze. O dziewiątej i tak już śpię.'],
          ['karolina', 'Czyli ja o trzeciej… Nie, chwila, odwrotnie!'],
        ],
      },
      'zamieni się',
      ['O trzeciej.', 'O dziewiątej.', 'W ogóle nie będzie.'],
      1,
      [
        'Рудек берёт её час. А что она получает взамен?',
        'Rudek takes her hour. What does she get in return?',
      ],
      [
        'Zamienić się – «поменяться»: ему достаются три часа ночи, ей – девять вечера. Свободна она была бы, если бы он просто посидел za nią.',
        'A swap works both ways: he gets three in the morning, she gets nine in the evening. If he only did it za nią, she’d have the night off.',
      ]
    ),
    tiles(
      [
        'Он посидит у телескопа за меня, а я посплю.',
        'He’ll sit at the telescope in my place, and I’ll get some sleep.',
      ],
      [
        'On posiedzi przy teleskopie za mnie, a ja pośpię.',
        'On posiedzi za mnie przy teleskopie, a ja pośpię.',
        'On za mnie posiedzi przy teleskopie, a ja pośpię.',
        'On przy teleskopie posiedzi za mnie, a ja pośpię.',
        'Posiedzi przy teleskopie za mnie, a ja pośpię.',
        'Posiedzi za mnie przy teleskopie, a ja pośpię.',
        'Za mnie posiedzi przy teleskopie on, a ja pośpię.',
        'Za mnie przy teleskopie posiedzi on, a ja pośpię.',
        'Przy teleskopie posiedzi za mnie on, a ja pośpię.',
        'Przy teleskopie za mnie posiedzi on, a ja pośpię.',
        'Przy teleskopie on posiedzi za mnie, a ja pośpię.',
        'Za mnie on posiedzi przy teleskopie, a ja pośpię.',
      ],
      'u mną teleskopu',
      [
        'U по-польски – это чаще у кого-то дома. Рядом с вещью сидят иначе.',
        'You sit at a telescope the way you sit at a table. And “in my place” has the accusative.',
      ],
      [
        'Przy teleskopie, как przy stole и przy komputerze. За меня – za mnie, а za mną он сидел бы у тебя за спиной.',
        'Przy teleskopie, just like przy stole. Za mnie is “in my place”, while za mną would put him right behind you.',
      ]
    ),
    scene(
      'Dlaczego Szarlotka obudziła sąsiadów?',
      {
        lines: [
          [
            'narrator',
            'Pierwsza w nocy. Szarlotka puka do wszystkich drzwi i krzyczy: „Kometa! Kometa!”',
          ],
          [
            'professor',
            'Pani Szarlotko, to samolot do Gdańska. Umawialiśmy się przecież, że budzimy wszystkich tylko z powodu komety.',
          ],
        ],
      },
      ['Wzięła samolot za kometę.', 'Zobaczyła nad domem kometę.', 'Samolot leciał za głośno.'],
      0,
      ['Что на самом деле было в небе?', 'What was really up in the sky?'],
      [
        'В небе был самолёт, а разбудил всех стук в дверь. Umawialiśmy się przecież, że… – «мы же договаривались»: так напоминают об уговоре, с лёгким упрёком.',
        'It was only a plane, and it was the knocking that woke everybody. Przecież in umawialiśmy się przecież, że… is “after all”: a reminder with a touch of reproach.',
      ]
    ),
    match(
      [
        ['umawialiśmy się, że…', 'мы договаривались, что…', 'we agreed that…'],
        ['umówiliśmy się na trzecią', 'мы договорились на три часа', 'we’re meeting at three'],
        ['zamienię się z tobą', 'я поменяюсь с тобой', 'I’ll swap with you'],
        ['zrobię to za ciebie', 'я сделаю это вместо тебя', 'I’ll do it in your place'],
        ['robimy to na zmianę', 'мы делаем это по очереди', 'we take turns doing it'],
      ],
      [
        'Дважды «договориться»: один раз об условии, другой – о времени.',
        'Two of these are about arrangements: one recalls a deal, the other sets a time.',
      ],
      [
        'Umawialiśmy się, że… напоминает об уговоре, umówiliśmy się na… назначает час.',
        'Umawialiśmy się, że… is about what you agreed, umówiliśmy się na… about when you’re meeting.',
      ]
    ),
    scene(
      'Co robi pan Rudek w tym liście?',
      { context: report },
      [
        'Skarży się, że sąsiedzi znowu hałasują w nocy.',
        'Umawia się z profesorem na następną noc.',
        'Tłumaczy, dlaczego nikogo nie obudził.',
      ],
      2,
      [
        'Найди слово jednak: самое важное стоит рядом с ним.',
        'Look for jednak, “however”. The real news is right beside it.',
      ],
      [
        'Всё письмо ради одной фразы: nie obudziłem jednak nikogo, ponieważ… Jednak и ponieważ звучат чуть строже, чем ale и bo, и в письме они к месту.',
        'It all leads up to nie obudziłem jednak nikogo, ponieważ… Jednak and ponieważ sound a little more formal than ale and bo, which suits a letter.',
      ]
    ),
    scene(
      'Co według pana Rudka stałoby się tej nocy, gdyby zapukał?',
      {
        lines: [
          ['professor', 'Gdyby pan zapukał, wszyscy zobaczylibyśmy kometę!'],
          ['rudek', 'Gdybym zapukał, nikt by się nie wyspał.'],
        ],
      },
      ['Wszyscy zobaczyliby kometę.', 'Wszyscy byliby niewyspani.', 'Wszyscy spaliby dalej.'],
      1,
      [
        'Оба представляют, что было бы после стука. Какую часть этой истории рассказывает Рудек?',
        'Both men imagine what would have happened after a knock. Which part does Rudek describe?',
      ],
      [
        'Рудек говорит nikt by się nie wyspał – «никто бы не выспался». А про то, что все увидели бы комету, говорит профессор.',
        'Rudek says nikt by się nie wyspał, “no one would have had enough sleep”. It’s the professor who says everyone would have seen the comet.',
      ]
    ),
    tiles(
      [
        'Пан Рудек, мы же договаривались, что вы разбудите всех!',
        'Pan Rudek, we did agree that you’d wake everybody up!',
      ],
      ['przecież umawialiśmy się', 'umawialiśmy się przecież', 'przecież się umawialiśmy'].flatMap(
        (deal) =>
          [
            'pan obudzi wszystkich',
            'obudzi pan wszystkich',
            'pan wszystkich obudzi',
            'wszystkich pan obudzi',
            'wszystkich obudzi pan',
          ].map((plan) => 'Panie Rudku, ' + deal + ', że ' + plan + '!')
      ),
      'wy obudzicie wszystko',
      [
        'Профессор с Рудеком на «вы». По-польски это особое слово, а глагол при нём – как при «он».',
        'The professor isn’t on first-name terms with Rudek. What does that do to the verb?',
      ],
      [
        '«Вы» одному человеку – pan obudzi, а obudzicie говорят нескольким друзьям. Przecież – наше «же».',
        'Pan obudzi: “you”, with the verb of “he”. Obudzicie is for several friends. Przecież adds the “but” of “but we agreed!”',
      ]
    ),
    reply(
      ['Предложи пану Рудеку поменяться с тобой.', 'Ask Pan Rudek to swap with you.'],
      [
        [
          'rudek',
          'Dziś ostatnia noc z kometą. O trzeciej znowu moja kolej. I znowu nikogo nie obudzę.',
        ],
      ],
      [
        'Zamieni się pan ze mną?',
        'Czy zamieni się pan ze mną?',
        'Panie Rudku, zamieni się pan ze mną?',
        'Panie Rudku, czy zamieni się pan ze mną?',
        'Pan się ze mną zamieni?',
        'Czy pan się ze mną zamieni?',
        'Czy pan zamieni się ze mną?',
        'Może zamieni się pan ze mną?',
        'Może się pan ze mną zamieni?',
        'Czy mógłby się pan ze mną zamienić?',
        'Czy mógłby pan się ze mną zamienić?',
        'Czy mógłby pan zamienić się ze mną?',
        'Mógłby się pan ze mną zamienić?',
        'Mógłby pan się ze mną zamienić?',
        'Panie Rudku, czy mógłby się pan ze mną zamienić?',
        'Panie Rudku, czy mógłby pan się ze mną zamienić?',
        'Czy może się pan ze mną zamienić?',
        'Czy może pan się ze mną zamienić?',
        'Zamieniłby się pan ze mną?',
        'Zamieńmy się.',
        'Zamieńmy się, panie Rudku.',
        'Panie Rudku, zamieńmy się.',
        'Zamienimy się?',
        'Może się zamienimy?',
        'Panie Rudku, może się zamienimy?',
        'Czy możemy się zamienić?',
        'Możemy się zamienić?',
        'Chciałbym się z panem zamienić.',
        'Chciałabym się z panem zamienić.',
        'Proszę się ze mną zamienić.',
      ],
      [
        'Zamienić się z kim? И не забудь, что Рудек – pan.',
        'You swap z somebody, so “with me” needs the instrumental. And Rudek is pan.',
      ],
      [
        'Zamieni się pan ze mną? – коротко и дружелюбно. Ещё вежливее: czy mógłby się pan ze mną zamienić?',
        'Zamieni się pan ze mną? is short and friendly. To be even more polite: czy mógłby się pan ze mną zamienić?',
      ]
    ),
    write(
      [
        'Предложи план на ночь: кто и когда смотрит и кто всех разбудит. Пригодятся na zmianę, kolej, zamienić się, za…',
        'Suggest a plan for the night: who watches when, and who wakes the others. Try na zmianę, kolej, zamienić się or za…',
      ],
      'Obserwujmy niebo na zmianę: pan do drugiej, a potem moja kolej. Zamienię się z panem Rudkiem i obudzę wszystkich za niego!',
      'Suggests a plan for the night: who watches the sky when, or who wakes the others, with an expression such as na zmianę, kolej, zamienić się or za kogoś.',
      [
        'Начни с Obserwujmy niebo na zmianę. Дальше – кто первый, чья потом очередь и кто всех будит.',
        'Start with Obserwujmy niebo na zmianę. Then say who goes first, whose turn is next and who does the waking.',
      ],
      [
        'В хорошем плане есть порядок и ответственный: najpierw pan, potem moja kolej, a ja obudzę wszystkich.',
        'A good plan has an order and somebody in charge: najpierw pan, potem moja kolej, a ja obudzę wszystkich.',
      ],
      [
        [
          'professor',
          'Dziś mamy ostatnią szansę! Pan Rudek nikogo nie budzi, a ja zawsze zasypiam przy teleskopie. Jak to zorganizować?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  chwila: ['минутка, момент', 'a moment, a while'],
  budzimy: ['будим', 'we wake'],
  była: ['была', 'was'],
  'będzie patrzeć': ['будет смотреть', 'will be watching'],
  'będziemy obserwować niebo': ['будем наблюдать за небом', 'we’ll be watching the sky'],
  'będzie ją widać': ['её будет видно', 'you’ll be able to see it'],
  'do gdańska': ['в Гданьск', 'to Gdańsk'],
  'do wszystkich drzwi i krzyczy': ['во все двери и кричит', 'on every door, shouting'],
  'jak to zorganizować': ['как это устроить', 'how do we organise it'],
  'jasna i bardzo cicha': ['яркая и очень тихая', 'bright and very quiet'],
  kometa: ['комета', 'the comet'],
  komety: ['кометы', 'the comet'],
  kometę: ['комету', 'the comet'],
  'ma robić': ['должна делать', 'is supposed to do'],
  'mamy ostatnią szansę': ['у нас последний шанс', 'it’s our last chance'],
  'nad kominem': ['над трубой', 'above the chimney'],
  'nie prosiła': ['не просила', 'didn’t ask'],
  niezbyt: ['не слишком', 'not too'],
  obudzi: ['разбудит', 'would wake'],
  obudziłem: ['я разбудил', 'I woke'],
  'nikogo nie obudzę': ['никого не разбужу', 'I won’t wake anybody'],
  'nikt by się nie wyspał': ['никто бы не выспался', 'nobody would have got any sleep'],
  'noc z kometą': ['ночь с кометой', 'the night with the comet'],
  'pierwsza w nocy': ['час ночи', 'one in the morning'],
  pilnowałem: ['я дежурил', 'I watched over'],
  'pojawiła się': ['появилась', 'appeared'],
  ps: ['P. S.', 'P.S.'],
  robiłem: ['я делал', 'I took'],
  'spokojnie spali': ['спокойно спали', 'were sleeping peacefully'],
  'stałoby się': ['случилось бы', 'would have happened'],
  'tej nocy': ['этой ночью', 'that night'],
  teleskopie: ['телескопе', 'the telescope'],
  teleskopu: ['телескопа', 'the telescope'],
  teleskop: ['телескоп', 'telescope'],
  'w tym liście': ['в этом письме', 'in this letter'],
  'w środku nocy': ['посреди ночи', 'in the middle of the night'],
  'wraca co siedemdziesiąt lat': [
    'возвращается раз в семьдесят лет',
    'comes back every seventy years',
  ],
  'z którą się zamieniłem': ['с которой я поменялся', 'with whom I swapped'],
  'za siedemdziesiąt lat': ['через семьдесят лет', 'in seventy years'],
  zasypiam: ['засыпаю', 'I fall asleep'],
  'gdyby pan zapukał': ['если бы вы постучали', 'if you had knocked'],
  'gdybym zapukał': ['если бы я постучал', 'if I had knocked'],
  'wszyscy zobaczylibyśmy kometę': ['мы бы все увидели комету', 'we would all have seen the comet'],
  zobaczy: ['увидит', 'sees'],
};
