import type { Words } from '../../../concert/words.ts';
import { fact, match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Dzejson and Teodor swap jobs for a day. A fringe disappears, and a balcony becomes a house. */
export const debut: Debut = {
  title: ['Ножницы и линейка', 'Scissors and a ruler'],
  goal: [
    'Договорись об обмене: кто что делает и за кого.',
    'Arrange a swap: who does what, and in whose place.',
  ],
  listening: { first: [2, 6], again: [4, 9] },
  tasks: [
    meaning(
      'Co Teodor otworzy jutro o ósmej?',
      {
        lines: [
          ['narrator', 'Dzejson jest fryzjerem, a Teodor architektem. Pracują obok siebie.'],
          ['dzejson', 'Siema, sąsiedzie! Zamienimy się jutro na jeden dzień?'],
          ['teodor', 'Dobrze. Otworzę punktualnie o ósmej.'],
        ],
      },
      'zamienimy się',
      ['Swoje biuro.', 'Salon Dzejsona.', 'I biuro, i salon.'],
      1,
      [
        'Zamienić się, а не zmienić się: одна буква, и утро совсем другое.',
        'Mind the a in the verb. Without it, nobody would go anywhere.',
      ],
      [
        'Zamienić się – «поменяться»: Теодор идёт в салон, Джейсон – в бюро. Zmienić się, без a, – «измениться».',
        'Zamienić się is to swap: Teodor gets the salon and Dzejson the office. Zmienić się, without the a, is to become different.',
      ]
    ),
    meaning(
      'Kto miał narysować ten dom?',
      {
        lines: [
          ['dzejson', 'Siema! Narysowałem za ciebie dom dla Ani!'],
          ['teodor', 'Tak szybko? Ja od trzech godzin strzygę Bocianę.'],
        ],
      },
      'za ciebie',
      ['Dzejson', 'Ania', 'Teodor'],
      2,
      [
        'Сравни za и dla: кто получит дом, а чья это была работа?',
        'Compare za and dla. Who gets the house, and whose job was it?',
      ],
      [
        'Za ciebie – «вместо тебя»: работа была Теодора. Dla Ani – «для Ани»: дом достанется ей.',
        'Za ciebie is “in your place”, so it was Teodor’s job. Dla Ani is “for Ania”: she gets the house.',
      ]
    ),
    tiles(
      [
        'Я подрезаю чёлку по очереди: то слева, то справа.',
        'I trim the fringe by turns: now on the left, now on the right.',
      ],
      [
        'Skracam grzywkę na zmianę',
        'Skracam na zmianę grzywkę',
        'Na zmianę skracam grzywkę',
        'Grzywkę skracam na zmianę',
      ].flatMap((cut) => [
        cut + ': raz z lewej, raz z prawej.',
        cut + ': raz z prawej, raz z lewej.',
      ]),
      'to lewa zmiana',
      [
        '«То…, то…» по-польски начинается вовсе не с to.',
        'Don’t look for teraz in “now…, now…”. Polish counts here instead.',
      ],
      [
        'Raz…, raz… – «то…, то…». А na zmianę годится и для двух людей, и для двух сторон одной чёлки.',
        'Raz…, raz… is “now…, now…”. Na zmianę works for two people, and also for two sides of one fringe.',
      ]
    ),
    scene(
      'Co się stało z grzywką?',
      {
        lines: [
          [
            'bociana',
            'Teodorze, umawialiśmy się, że skrócisz grzywkę tylko trochę! Gdzie ona jest?!',
          ],
          ['teodor', 'Zero z lewej, zero z prawej. Idealnie równo.'],
        ],
      },
      ['Nic z niej nie zostało.', 'Jest nadal za długa.', 'Z jednej strony jest krótsza.'],
      0,
      [
        'Посчитай вместе с Теодором: сколько слева и сколько справа?',
        'Do the sum with Teodor: how much on the left, and how much on the right?',
      ],
      [
        'Ноль слева и ноль справа – и правда ровно. Только уговор был другой: umawialiśmy się, że… tylko trochę.',
        'Nothing on the left, nothing on the right: perfectly even. That just wasn’t the deal: umawialiśmy się, że… tylko trochę.',
      ]
    ),
    match(
      [
        ['zamienić się', 'поменяться', 'to swap'],
        ['zmienić się', 'измениться', 'to become different'],
        ['skrócić', 'укоротить', 'to make shorter'],
        ['za ciebie', 'вместо тебя', 'in your place'],
        ['dla ciebie', 'для тебя', 'for you, as a present'],
      ],
      [
        'В zamienić się слышна «замена», в zmienić się – «изменение».',
        'Za ciebie saves you some work. Dla ciebie brings you a present.',
      ],
      [
        'Чтобы zamienić się, нужны двое. А zmienić się можно и в одиночку, особенно после стрижки.',
        'It takes two to zamienić się. You can zmienić się on your own, especially after a haircut.',
      ]
    ),
    fact(
      'Dzejson narysował więcej, niż zamówiła Ania.',
      [
        [
          'dzejson',
          'Dom, który narysowałem dla Ani, ma siłownię, saunę i trzy łazienki. Kuchni natomiast nie ma, bo zabrakło na nią miejsca.',
        ],
        ['teodor', 'Dzejson… Ona chciała tylko balkon.'],
      ],
      true,
      [
        'Сравни список Джейсона с тем, что Теодор называет после tylko.',
        'Compare Dzejson’s list with what Teodor mentions after tylko.',
      ],
      [
        'Chciała tylko balkon значит «она хотела только балкон». А Джейсон нарисовал целый дом с сауной, спортзалом и тремя ванными.',
        'Chciała tylko balkon means “she only wanted a balcony”. Dzejson drew a whole house with a sauna, a gym and three bathrooms.',
      ]
    ),
    tiles(
      ['Мы договаривались поменяться только на один день!', 'We agreed to swap for one day only!'],
      [
        'Umawialiśmy się, że zamienimy się tylko na jeden dzień!',
        'Umawialiśmy się, że się zamienimy tylko na jeden dzień!',
        'Umawialiśmy się, że tylko na jeden dzień się zamienimy!',
        'Umawialiśmy się, że tylko na jeden dzień zamienimy się!',
      ],
      'zmienimy zamienić jednego',
      [
        'После że нужно «мы». И проверь букву a в глаголе.',
        'After że you need a “we” form. And mind the a in the verb.',
      ],
      [
        'Umawialiśmy się, że zamienimy się – «договаривались поменяться». Zmienimy się обещало бы, что вы станете другими людьми.',
        'Umawialiśmy się, że zamienimy się: we agreed to swap. Zmienimy się would promise that you’ll become different people.',
      ]
    ),
    reply(
      [
        'Ты в салоне, и Теодор смотрит на тебя. Скажи, что сейчас не твоя очередь.',
        'You’re at the salon, and Teodor is looking at you. Tell him it isn’t your turn.',
      ],
      [['teodor', 'Kto następny? Zapraszam na fotel. Linijka już czeka.']],
      [
        'To nie moja kolej.',
        'Teraz nie moja kolej.',
        'Nie moja kolej.',
        'To jeszcze nie moja kolej.',
        'Jeszcze nie moja kolej.',
        'To nie jest moja kolej.',
        'Teraz nie jest moja kolej.',
        'To nie jest teraz moja kolej.',
        'To jeszcze nie jest moja kolej.',
        'Teraz to nie moja kolej.',
        'To teraz nie moja kolej.',
        'To nie moja kolej teraz.',
        'To na pewno nie moja kolej.',
        'Na pewno nie moja kolej.',
        'Przepraszam, to nie moja kolej.',
        'Przepraszam, teraz nie moja kolej.',
        'Przepraszam, ale to nie moja kolej.',
        'Nie, to nie moja kolej.',
        'Nie, teraz nie moja kolej.',
        'Nie ja, to nie moja kolej.',
        'Ja nie, to nie moja kolej.',
        'Teraz kolej nie na mnie.',
        'Teraz nie kolej na mnie.',
        'To nie kolej na mnie.',
        'Teraz nie ja.',
        'Nie ja.',
      ],
      [
        'Kolej или kolejka? Тебе нужен черёд, а не люди на стульях.',
        'You need the word for a turn, not for a line of people. No verb is necessary.',
      ],
      [
        'To nie moja kolej, и глагол не нужен. А moja kolejka в баре значит, что за всех платишь ты.',
        'To nie moja kolej, and no verb is needed. Careful: in a bar, moja kolejka means that the drinks are on you.',
      ]
    ),
    scene(
      'Czego Dzejson chce od Teodora?',
      {
        lines: [
          [
            'narrator',
            'Po premierze do salonu przychodzi dwanaście osób. Każda chce mieć fryzurę, którą ma Bociana.',
          ],
          ['bociana', 'Kochani, to najnowsza moda! Bez grzywki słychać mnie jeszcze lepiej!'],
          ['dzejson', 'Teodor, ratunku! Zamienimy się jeszcze raz?'],
        ],
      },
      ['Żeby przeprosił Bocianę.', 'Żeby narysował nową siłownię.', 'Żeby ostrzygł jego klientów.'],
      2,
      [
        'Если они снова поменяются, у кого окажутся ножницы?',
        'If they swap again, who ends up with the scissors?',
      ],
      [
        'Zamienimy się jeszcze raz? – и двенадцать чёлок достаются Теодору. По-русски причёска «у Бочаны», а по-польски она её «имеет», отсюда и винительный: fryzura, którą ma Bociana.',
        'If they swap again, twelve fringes are waiting for Teodor and his ruler. In fryzura, którą ma Bociana the word który takes the accusative, because she has it.',
      ]
    ),
    write(
      [
        'Согласись или откажись и предложи обмен: что Джейсон сделает за тебя?',
        'Say yes or no and offer a swap: what will Dzejson do in your place?',
      ],
      'Dobrze, ostrzygę trzy osoby za ciebie, ale zamieńmy się: ty posprzątasz za mnie kuchnię. A potem kolej na Teodora!',
      'Agrees or refuses to cut hair in Dzejson’s place and offers some swap: who does what, and for whom.',
      [
        'Zamieńmy się: ja…, a ty… И не забудь za ciebie или za mnie.',
        'Zamieńmy się: ja…, a ty… Say who does what, and in whose place.',
      ],
      [
        'В честном обмене два za: ja za ciebie, ty za mnie. С одним выходит просто одолжение.',
        'A fair swap has two za in it: ja za ciebie, ty za mnie. With only one, it’s a favour.',
      ],
      [
        [
          'dzejson',
          'Siema! Dwanaście osób czeka, a Teodor nie otwiera drzwi! Ostrzyżesz trzy osoby za mnie? Linijka leży na fotelu!',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  architektem: ['архитектор', 'an architect'],
  'dla ani': ['для Ани', 'for Ania'],
  'fryzurę, którą': ['причёску, которая', 'the hairstyle that'],
  grzywki: ['чёлки', 'a fringe'],
  grzywką: ['чёлкой', 'the fringe'],
  grzywkę: ['чёлку', 'the fringe'],
  każda: ['каждая', 'every one'],
  'kuchni natomiast nie ma': ['а вот кухни нет', 'there’s no kitchen, though'],
  linijka: ['линейка', 'the ruler'],
  'miał narysować': ['должен был нарисовать', 'was supposed to draw'],
  mieć: ['иметь', 'to have'],
  moda: ['мода', 'fashion'],
  'na nią miejsca': ['на неё места', 'room for it'],
  najnowsza: ['последняя', 'the latest'],
  narysował: ['нарисовал', 'drew'],
  narysowałem: ['я нарисовал', 'I’ve drawn'],
  ostrzyżesz: ['подстрижёшь', 'will you cut (somebody’s) hair'],
  otworzę: ['открою', 'I’ll open'],
  'pracują obok siebie': ['работают рядом', 'they work side by side'],
  premierze: ['премьеры', 'the opening night'],
  równo: ['ровно', 'even'],
  saunę: ['сауну', 'a sauna'],
  skrócisz: ['укоротишь', 'you’d trim'],
  sąsiedzie: ['сосед (обращение)', 'neighbour'],
  'teodor otworzy': ['Теодор откроет', 'Teodor will open'],
  'trzy łazienki': ['три ванные', 'three bathrooms'],
  'z lewej': ['слева', 'on the left'],
  'z prawej': ['справа', 'on the right'],
  zamówiła: ['заказала', 'ordered'],
};
