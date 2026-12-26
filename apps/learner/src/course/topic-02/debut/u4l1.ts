import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Karolina and Teodor queue for hours, by turns, and nobody knows what the queue is for. */
export const debut: Debut = {
  title: ['За чем очередь?', 'What’s the queue for?'],
  goal: [
    'Напомни, как вы договорились и чья теперь очередь.',
    'Remind people what you agreed and whose turn it is.',
  ],
  listening: { first: [2, 6], again: [3, 7] },
  tasks: [
    meaning(
      'Co teraz robi Teodor?',
      {
        lines: [
          ['narrator', 'Rano przed kamienicą stoi długa kolejka, a w niej Karolina i Teodor.'],
          ['karolina', 'Nie wiem, co tu dają, ale tyle osób nie może się mylić!'],
          ['teodor', 'Dobrze, ale stójmy na zmianę.'],
          ['karolina', 'Świetnie. To ja idę na kawę!'],
        ],
      },
      'na zmianę',
      ['Idzie na kawę z Karoliną.', 'Stoi w kolejce sam.', 'Wraca do domu.'],
      1,
      [
        'Каролина уходит первой. Что по уговору остаётся Теодору?',
        'Karolina takes the first break. Under the deal, what does that leave for Teodor?',
      ],
      [
        'Na zmianę – «по очереди»: пока один пьёт кофе, другой стоит. Стоять вместе было бы stójmy razem.',
        'Na zmianę is “by turns”: while one has coffee, the other queues. Standing there together would be stójmy razem.',
      ]
    ),
    meaning(
      'Kto teraz zostaje w kolejce?',
      {
        lines: [
          ['teodor', 'Nie było cię godzinę! To była kawa czy obiad?'],
          ['karolina', 'Jedno i drugie. Teraz twoja kolej na przerwę.'],
        ],
      },
      'twoja kolej',
      ['Teodor', 'Oboje', 'Karolina'],
      2,
      [
        'Kolej и kolejka – не одно и то же слово.',
        'Kolej isn’t kolejka. Which of them would you rather get?',
      ],
      [
        'Twoja kolej na przerwę – «твоя очередь отдыхать», и Теодор уходит. Очередь, в которой стоят, – это kolejka.',
        'Twoja kolej na przerwę: it’s your turn for a break, so Teodor may go. Kolejka is the line of people, kolej is the turn.',
      ]
    ),
    tiles(
      ['Чья сейчас очередь стоять в очереди?', 'Whose turn is it to stand in the queue now?'],
      [
        'Czyja teraz kolej stać w kolejce?',
        'Czyja kolej teraz stać w kolejce?',
        'Czyja kolej stać teraz w kolejce?',
        'Czyja kolej stać w kolejce teraz?',
        'Czyja teraz kolej w kolejce stać?',
        'Teraz czyja kolej stać w kolejce?',
      ],
      'czyj kolei stoi',
      [
        'По-русски здесь одно слово дважды, а по-польски – два разных.',
        'The two nouns look like twins in Polish. One of them is feminine and hides it well.',
      ],
      [
        'Kolej – черёд, kolejka – люди друг за другом. Kolej женского рода: czyja kolej, moja kolej.',
        'Kolej is the turn, kolejka is the line. And kolej is feminine: czyja kolej, moja kolej.',
      ]
    ),
    meaning(
      'Gdzie jest teraz Karolina?',
      {
        lines: [
          ['narrator', 'Po południu Teodor dzwoni do Karoliny.'],
          ['teodor', 'Pilnujesz naszego miejsca?'],
          ['karolina', 'Nie martw się, Dzejson stoi za mnie.'],
        ],
      },
      'za mnie',
      ['W kolejce, przed Dzejsonem.', 'W kolejce, za Dzejsonem.', 'Nie ma jej w kolejce.'],
      2,
      ['Посмотри на падеж: za mnie, а не za mną.', 'Check the case: it’s za mnie, not za mną.'],
      [
        'Za mnie – «вместо меня»: Джейсон стоит, а Каролина гуляет. Za mną значило бы «позади меня».',
        'Za mnie is “in my place”: Dzejson queues and Karolina is free. Za mną would put him right behind her.',
      ]
    ),
    match(
      [
        ['moja kolej', 'мой черёд', 'my turn'],
        ['kolejka', 'очередь из людей', 'a line of people'],
        ['na zmianę', 'по очереди', 'by turns'],
        ['za mnie', 'вместо меня', 'in my place'],
        ['za mną', 'позади меня', 'behind me'],
      ],
      [
        'Русскую «очередь» поляки делят на три: люди, черёд и порядок.',
        'Za takes two cases here. One is about a job, the other about a place.',
      ],
      [
        'Kolejka – люди, kolej – черёд, na zmianę – сначала один, потом другой. И всё это по-русски «очередь».',
        'Za mnie, with the accusative: somebody does it in my place. Za mną, with the instrumental: somebody is behind me.',
      ]
    ),
    scene(
      'Co Karolina wie na pewno?',
      {
        lines: [
          ['teodor', 'Na co my właściwie czekamy?'],
          [
            'karolina',
            'Pani, która stoi przed nami, słyszała o rowerach za pół ceny. Pan za nami czeka natomiast na bilety do opery. Nikt nic nie wie, ale wszyscy stoją, więc ja też.',
          ],
        ],
      },
      ['Że będą tanie rowery.', 'Że inni też czekają.', 'Że będą bilety do opery.'],
      1,
      [
        'Słyszała – ещё не значит «знает». А что Каролина видит своими глазами?',
        'Two of these are only rumours. What can she see for herself?',
      ],
      [
        'Велосипеды и билеты – только слухи, а очередь настоящая. Natomiast – «а вот»: книжный родственник слова a.',
        'The bikes and the tickets are rumours, but the queue is real. Natomiast is “on the other hand”, a more formal a.',
      ]
    ),
    tiles(
      [
        'Мы договаривались стоять по очереди, а стою только я!',
        'We agreed to take turns queueing, and I’m the only one standing here!',
      ],
      [
        'Umawialiśmy się, że stoimy na zmianę, a stoję tylko ja!',
        'Umawialiśmy się, że na zmianę stoimy, a stoję tylko ja!',
        'Umawialiśmy się, że stoimy na zmianę, a tylko ja stoję!',
        'Umawialiśmy się, że na zmianę stoimy, a tylko ja stoję!',
      ],
      'stać zmiana kolejka',
      [
        'По-польски договариваются не «стоять», а «что стоим».',
        '“Agreed to do” becomes “agreed that we do” in Polish.',
      ],
      [
        'После umawialiśmy się идёт że и глагол с лицом: że stoimy. Так напоминают об уговоре, и никто не обвинён.',
        'After umawialiśmy się comes że and a verb with a person: że stoimy. It reminds people of the deal and blames nobody.',
      ]
    ),
    reply(
      [
        'Сжалься над Теодором: предложи постоять вместо него.',
        'Take pity on Teodor: offer to stand there in his place.',
      ],
      [['teodor', 'Stoję tu od trzech godzin i nie czuję nóg. A Karolina „zaraz wraca”!']],
      [
        'Postoję za ciebie.',
        'Ja postoję za ciebie.',
        'Ja za ciebie postoję.',
        'Postoję tu za ciebie.',
        'Teraz ja postoję za ciebie.',
        'Teraz postoję za ciebie.',
        'Postoję teraz za ciebie.',
        'Mogę postać za ciebie.',
        'Mogę za ciebie postać.',
        'Mogę tu postać za ciebie.',
        'Mogę postać tu za ciebie.',
        'Chętnie postoję za ciebie.',
        'Może postoję za ciebie?',
        'Może ja postoję za ciebie?',
        'Postać za ciebie?',
        'Idź, postoję za ciebie.',
        'Idź, ja postoję za ciebie.',
        'Idź odpocząć, postoję za ciebie.',
        'Idź odpocząć, ja postoję za ciebie.',
        'Odpocznij, postoję za ciebie.',
        'Odpocznij, ja postoję za ciebie.',
        'Zamieńmy się, postoję za ciebie.',
        'Zamieńmy się, ja postoję za ciebie.',
        'Będę stać za ciebie.',
        'Postoję zamiast ciebie.',
        'Ja postoję zamiast ciebie.',
        'Mogę postać zamiast ciebie.',
        'Zastąpię cię.',
        'Mogę cię zastąpić.',
      ],
      [
        '«Постою» по-польски почти такое же. За кем-то или за кого-то?',
        'Stoję is “I’m standing”. Add po- for “a while”, then say in whose place.',
      ],
      [
        'Postoję za ciebie – «постою вместо тебя». Dla ciebie – это уже подарок: «ради тебя».',
        'Za ciebie is “in your place”. Dla ciebie is “for you” as a present.',
      ]
    ),
    scene(
      'Co się okazało?',
      {
        lines: [
          [
            'narrator',
            'Po czterech godzinach Karolina i Teodor są prawie na początku. Przed nimi stoi już tylko pan Rudek.',
          ],
          ['karolina', 'Panie Rudku, na co pan czeka?'],
          [
            'rudek',
            'Na nic. Stanąłem tu rano, ponieważ świeciło słońce. Po chwili ktoś stanął za mną. A potem czterdzieści osób.',
          ],
        ],
      },
      ['Nic tu nie dają.', 'Pan Rudek sprzedaje bilety.', 'Wszyscy chcieli się opalać.'],
      0,
      [
        'Ответ – в первых двух словах Рудека. И они касаются всех.',
        'Rudek’s first two words answer Karolina, and forty other people.',
      ],
      [
        'Рудек грелся на солнце, а остальные встали за ним: za mną – «позади меня». Za mnie было бы «вместо меня».',
        'Rudek was only warming himself, and the rest lined up behind him: za mną. Za mnie would be “in my place”.',
      ]
    ),
    write(
      [
        'Согласись или откажись, но договорись честно. Пригодятся na zmianę, pana kolej, za pana.',
        'Say yes or no, but make it a fair deal. Try na zmianę, pana kolej or za pana.',
      ],
      'Dobrze, postoję za pana, ale tylko pół godziny. Potem znowu pana kolej. Możemy stać na zmianę, dopóki świeci słońce!',
      'Agrees or refuses to keep Pan Rudek’s place in the queue and settles the turns: who stands there, when or in whose place.',
      [
        'Скажи, сколько ты простоишь и что будет потом. К Рудеку – на pan.',
        'Say how long you’ll stand there and what happens next. It’s pan with Rudek.',
      ],
      [
        'В честном уговоре есть срок и черёд: postoję za pana pół godziny, a potem pana kolej.',
        'A fair deal has a limit and a turn: postoję za pana pół godziny, a potem pana kolej.',
      ],
      [
        [
          'rudek',
          'Zaraz piąta, idę na kolację. Kto za mnie postoi? Bez pierwszej osoby nie ma kolejki.',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'czterech godzinach': ['четыре часа', 'four hours'],
  dają: ['дают', 'they’re giving out'],
  kamienicą: ['старым городским домом', 'the tenement house'],
  kolejka: ['очередь', 'the queue'],
  'na początku': ['в начале', 'at the front'],
  'naszego miejsca': ['наше место', 'our place'],
  'nie czuję': ['не чувствую', 'I can’t feel'],
  'nie martw się': ['не волнуйся', 'don’t worry'],
  'nie może się mylić': ['не может ошибаться', 'can’t be wrong'],
  okazało: ['оказалось', 'turned out'],
  'pan za nami': ['мужчина за нами', 'the man behind us'],
  'pani, która': ['женщина, которая', 'the woman who'],
  'pierwszej osoby': ['первого человека', 'the first person'],
  pilnujesz: ['ты сторожишь', 'are you guarding'],
  'przed nami': ['перед нами', 'in front of us'],
  'przed nimi': ['перед ними', 'in front of them'],
  rowerach: ['велосипедах', 'bikes'],
  stanąłem: ['я встал', 'I stood'],
  stanął: ['встал', 'stood'],
  stójmy: ['давай стоять', 'let’s stand'],
  słyszała: ['слышала', 'has heard'],
  'za mną': ['позади меня', 'behind me'],
  'za pół ceny': ['за полцены', 'half price'],
  'zaraz wraca': ['сейчас вернётся', 'will be right back'],
  'świeciło słońce': ['светило солнце', 'the sun was shining'],
};
