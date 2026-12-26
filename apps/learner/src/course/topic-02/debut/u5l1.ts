import type { Words } from '../../../concert/words.ts';
import {
  match,
  meaning,
  missing,
  next,
  reply,
  scene,
  tiles,
  write,
  type Debut,
} from '../../author.ts';

/** A fact and a conclusion, each in its natural orders, with and without „to”. */
const since = (facts: string[], conclusions: string[], end = '.') =>
  facts.flatMap((fact) =>
    conclusions.flatMap((then) => [
      'Skoro ' + fact + ', to ' + then + end,
      'Skoro ' + fact + ', ' + then + end,
      then[0].toLocaleUpperCase('pl') + then.slice(1) + ', skoro ' + fact + end,
      'To ' + then + ', skoro ' + fact + end,
    ])
  );

/** The professor and Dzejson share a kayak and draw their conclusions, each his own. */
export const debut: Debut = {
  title: ['Двое в одной лодке', 'Two in one kayak'],
  goal: [
    'Сделай вывод из того, что уже известно: skoro…, to…',
    'Draw a conclusion from what everybody knows: skoro…, to…',
  ],
  listening: { first: [2, 4], again: [4, 7] },
  tasks: [
    meaning(
      'Czy profesor umie pływać?',
      {
        lines: [
          ['narrator', 'Nad rzeką otwarto wypożyczalnię kajaków.'],
          ['dzejson', 'Skoro pan umie pływać, panie profesorze, to bierzemy kajak!'],
          ['professor', 'Dobrze, panie Dzejsonie. A dokąd popłyniemy?'],
        ],
      },
      'skoro',
      ['Może tak, a może nie.', 'Tak, Dzejson o tym wie.', 'Jeszcze nie, ale niedługo.'],
      1,
      [
        'Skoro похоже на «скоро», но не о времени.',
        'With jeśli, “if”, Dzejson would only be guessing. Is he?',
      ],
      [
        'Skoro – «раз уж»: Джейсон говорит о том, что ему уже известно. «Скоро» – это niedługo, а для догадки есть jeśli.',
        'Skoro is “since”, for a fact that’s already known. With jeśli the professor’s swimming would still be a question.',
      ]
    ),
    scene(
      'Jak według profesora wiosłują obaj panowie?',
      {
        lines: [
          ['rudek', 'Dzień dobry. Mijają panowie to drzewo już trzeci raz.'],
          ['dzejson', 'Niemożliwe! Wiosłuję z całej siły!'],
          ['professor', 'Ja również, panie Dzejsonie. Obawiam się jednak, że obaj po prawej.'],
        ],
      },
      ['Obaj po prawej stronie.', 'Obaj po lewej stronie.', 'Każdy po innej stronie.'],
      0,
      [
        'Послушай, что профессор добавляет после ja również.',
        'What does the professor add after ja również?',
      ],
      [
        'Ja również значит «я тоже», а obaj po prawej – «оба справа». Вот почему они уже в третий раз проплывают мимо того же дерева.',
        'Ja również means “me too”, and obaj po prawej means “both on the right”. That explains why they’re passing the same tree for the third time.',
      ]
    ),
    tiles(
      ['Раз мы уже мокрые, то поплыли дальше!', 'Since we’re already wet, let’s keep going!'],
      since(
        ['już jesteśmy mokrzy', 'jesteśmy już mokrzy', 'mokrzy już jesteśmy'],
        ['płyńmy dalej'],
        '!'
      ),
      'raz mokrych popłynęli',
      [
        '«Поплыли!» – это призыв, а не рассказ о прошлом.',
        '“Let’s” is hidden in the ending of the verb.',
      ],
      [
        'Раз…, то… – skoro…, to… По-русски зовут прошедшим временем: «поплыли!», «пошли!», а по-польски есть своя форма: płyńmy, chodźmy.',
        'Skoro + a fact, to + a conclusion. “Let’s” is one word ending in -my: płyńmy, chodźmy.',
      ]
    ),
    meaning(
      'Ile Dzejson dostanie, kiedy odda kajak?',
      {
        lines: [
          [
            'dzejson',
            'Za kajak zapłaciłem osiemdziesiąt złotych. I dałem jeszcze sto złotych kaucji!',
          ],
          ['professor', 'W takim razie oddajmy go przed szóstą.'],
        ],
      },
      'kaucji',
      ['80 zł', '180 zł', '100 zł'],
      2,
      ['Какая сумма относится к слову kaucji?', 'Which amount goes with the word kaucji?'],
      [
        'Sto złotych kaucji – это сто злотых залога. Когда Джейсон сдаст лодку, он получит залог обратно, а восемьдесят злотых за прокат останутся у владельца.',
        'Sto złotych kaucji is a deposit of 100 zł, which Dzejson gets back when he returns the kayak. The 80 zł rental fee stays with the owner.',
      ]
    ),
    match(
      [
        ['skoro', 'раз уж', 'since, seeing that'],
        ['niedługo', 'скоро', 'soon'],
        ['kaucja', 'залог', 'a deposit'],
        ['czynsz', 'плата за квартиру', 'rent'],
        ['dogadać się', 'договориться', 'to come to terms'],
      ],
      [
        'Skoro и dogadać się только притворяются русскими словами.',
        'You pay both the kaucja and the czynsz. Only one of them comes back.',
      ],
      [
        'Skoro – не «скоро», а dogadać się – не «догадаться». Kaucja возвращается, czynsz – никогда.',
        'The kaucja comes back when you leave, the czynsz is gone every month. And skoro is “since” for reasons, never for time.',
      ]
    ),
    {
      ...next(
        [
          ['dzejson', 'Panie profesorze, płyniemy nie w tę stronę! Dom jest za nami!'],
          [
            'professor',
            'Z jednej strony ma pan rację. Z drugiej strony świeci słońce, jest pięknie i nikomu się nie spieszy.',
          ],
        ],
        'professor',
        [
          'Skoro tak, to natychmiast wracajmy do domu.',
          'Skoro tak, to płyńmy jeszcze kawałek.',
          'Skoro tak, to zadzwońmy po pomoc.',
        ],
        1,
        [
          'Вывод следует из второй половины мысли: она для профессора важнее.',
          'What comes after z drugiej strony usually wins.',
        ],
        [
          'Skoro tak – «раз так»: вывод из всего сказанного. А z jednej strony…, z drugiej strony… возьми с собой на экзамен.',
          'Skoro tak is “in that case”: it sums up what has just been said. And z jednej strony…, z drugiej strony… is worth taking to the exam.',
        ]
      ),
      prompt: 'Jak profesor skończy swoją myśl?',
    },
    tiles(
      ['Вы должны сидеть, а не стоять!', 'You should be sitting, not standing!'],
      [
        'Powinien pan siedzieć, a nie stać!',
        'Pan powinien siedzieć, a nie stać!',
        'Powinien pan siedzieć, nie stać!',
        'Pan powinien siedzieć, nie stać!',
        'Siedzieć pan powinien, a nie stać!',
        'Siedzieć powinien pan, a nie stać!',
        'Pan siedzieć powinien, a nie stać!',
      ],
      'wy powinni siedzi',
      [
        'Профессор обращается к одному Джейсону, и на «вы».',
        'The professor is talking to one man, and politely. “You” isn’t ty here.',
      ],
      [
        'Pan powinien + инфинитив. Powinni – про нескольких: panowie powinni. Powinien мягче, чем musi, и Джейсон всё-таки встал.',
        'Pan powinien + infinitive, and powinni for several people. Powinien is softer than musi, so Dzejson stood up anyway.',
      ]
    ),
    reply(
      [
        'Джейсон мокрый с головы до ног. Сделай вывод: раз он мокрый, то ты пойдёшь пешком.',
        'Dzejson is dripping from head to toe. Draw your conclusion: since he’s wet, you’ll walk.',
      ],
      [['dzejson', 'Siema! W kajaku jest jeszcze jedno miejsce! Płyniesz z nami do domu?']],
      [
        ...since(
          ['jesteś mokry', 'jesteś cały mokry', 'jesteś taki mokry', 'ty jesteś mokry'],
          [
            'pójdę pieszo',
            'ja pójdę pieszo',
            'idę pieszo',
            'ja idę pieszo',
            'wolę iść pieszo',
            'ja wolę iść pieszo',
            'pójdę na piechotę',
            'ja pójdę na piechotę',
            'idę na piechotę',
            'ja idę na piechotę',
            'wrócę pieszo',
            'ja wrócę pieszo',
          ]
        ),
        'Jesteś mokry, więc pójdę pieszo.',
        'Jesteś mokry, więc ja pójdę pieszo.',
        'Jesteś cały mokry, więc pójdę pieszo.',
        'Jesteś cały mokry, więc ja pójdę pieszo.',
        'Jesteś mokry, więc idę pieszo.',
        'Jesteś mokry, więc ja idę pieszo.',
      ],
      [
        'Сначала факт, который видят все, потом вывод. «Пешком» – pieszo.',
        'First the fact that everybody can see, then your conclusion. “On foot” is pieszo.',
      ],
      [
        'Skoro jesteś mokry, to ja pójdę pieszo: факт говорит сам за себя, и объяснять отказ не нужно.',
        'Skoro jesteś mokry, to ja pójdę pieszo: the fact speaks for itself, and nobody can take offence.',
      ]
    ),
    missing(
      [
        ['narrator', 'Jest siódma. Wypożyczalnię zamknięto godzinę temu.'],
        ['dzejson', 'Spokojna głowa! Zaraz oddamy kajak i dostanę swoje sto złotych!'],
      ],
      ['professor', 'Obawiam się, panie Dzejsonie, że dziś nikt nie odda panu ___.'],
      ['kaucji', 'kolacji', 'kolejki'],
      0,
      [
        'За что Джейсон оставил в прокате сто злотых?',
        'What do you call the hundred zlotys that he left at the hire place?',
      ],
      [
        'Oddać kaucję – «вернуть залог», а после nie нужен родительный: nie odda kaucji. Kolacja – всего лишь ужин.',
        'Oddać kaucję is to give back a deposit, and nie turns it into kaucji. Kolacja sounds close, but it’s only dinner.',
      ]
    ),
    write(
      [
        'Возрази: skoro…, to… Потом предложи, как всё уладить с паном Рудеком.',
        'Disagree, using skoro…, to…, and suggest how to settle it with Pan Rudek.',
      ],
      'Panie Rudku, skoro kajak jest z wypożyczalni, to powinniśmy go oddać. Ale na pewno się dogadamy: kaucją podzielimy się po połowie!',
      'Disagrees politely with Pan Rudek, gives a reason with skoro and suggests a way to settle it.',
      [
        'Найди факт, с которым он не поспорит: чья это лодка на самом деле? Потом предложи сделку.',
        'Find a fact he can’t deny: whose kayak is it really? Then offer him a deal.',
      ],
      [
        'Он сделал вывод из одного факта, ты – из другого. Na pewno się dogadamy превращает спор в сделку.',
        'He started from one fact, and you from another. Na pewno się dogadamy turns the argument into a deal.',
      ],
      [
        [
          'rudek',
          'Ten kajak leży pod moim oknem od wczoraj. Skoro tak, to chyba jest mój. Już w nim spałem.',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  dałem: ['я дал', 'I gave'],
  'dom jest za nami': ['дом позади нас', 'home is behind us'],
  'dostanę swoje sto': ['получу свои сто', 'I’ll get my hundred'],
  'jest pięknie': ['красиво', 'it’s beautiful'],
  'jeszcze jedno miejsce': ['ещё одно место', 'one more seat'],
  'jeszcze kawałek': ['ещё немного', 'a bit further'],
  'już w nim spałem': ['я в ней уже спал', 'I’ve already slept in it'],
  kajaku: ['байдарке', 'the kayak'],
  kajak: ['байдарка, байдарку', 'the kayak'],
  kajaków: ['байдарок', 'kayaks'],
  'ma pan rację': ['вы правы', 'you’re right'],
  'mijają panowie to drzewo': ['вы проплываете мимо этого дерева', 'you’re passing this tree'],
  'nad rzeką': ['у реки', 'by the river'],
  'nie w tę stronę': ['не в ту сторону', 'the wrong way'],
  'nikomu się nie spieszy': ['никто не спешит', 'nobody’s in a hurry'],
  obaj: ['оба', 'both of us'],
  'obaj panowie': ['оба мужчины', 'both men'],
  'obawiam się': ['боюсь', 'I’m afraid'],
  oddajmy: ['давайте вернём', 'let’s return'],
  oddamy: ['вернём', 'we’ll return'],
  otwarto: ['открыли', 'has opened'],
  'po prawej': ['справа', 'on the right'],
  'pod moim oknem': ['под моим окном', 'under my window'],
  popłyniemy: ['поплывём', 'shall we go'],
  'przed szóstą': ['до шести', 'before six'],
  płyniemy: ['мы плывём', 'we’re going'],
  płyniesz: ['ты плывёшь', 'are you coming'],
  pływać: ['плавать', 'to swim'],
  płyńmy: ['давайте плыть', 'let’s go on'],
  również: ['тоже', 'as well'],
  wiosłuję: ['гребу', 'I’m paddling'],
  wiosłują: ['гребут', 'are paddling'],
  wypożyczalnię: ['прокат', 'the hire place'],
  'z całej siły': ['изо всех сил', 'with all my strength'],
  'z drugiej strony': ['с другой стороны', 'on the other hand'],
  'z jednej strony': ['с одной стороны', 'on the one hand'],
  zamknięto: ['закрыли', 'was closed'],
  'świeci słońce': ['светит солнце', 'the sun is shining'],
};
