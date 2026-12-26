import type { Words } from '../../../concert/words.ts';
import { meaning, next, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Teodor’s Christmas tree is too tall, and a hairdresser offers to trim it. */
export const debut: Debut = {
  title: ['Ёлку покороче', 'Just a trim for the tree'],
  goal: [
    'Скажи, что ещё продолжается, а что уже закончилось.',
    'Say what’s still going on and what’s over.',
  ],
  listening: { first: [4, 6], again: [4, 10] },
  tasks: [
    meaning(
      'Co wiemy o choince?',
      {
        lines: [
          ['narrator', 'Teodor kupił do pracowni wielką choinkę. Wieczorem dzwoni Karolina.'],
          ['karolina', 'Halo, Teodorze? Choinka stoi?'],
          ['teodor', 'Jeszcze nie. Dzejson poszedł po nożyczki.'],
        ],
      },
      'jeszcze',
      [
        'Stała już, ale się przewróciła.',
        'Na razie nikt jej nie postawił.',
        'Stoi, ale trochę krzywo.',
      ],
      1,
      ['Сравни: jeszcze nie и już nie.', 'Compare jeszcze nie with już nie.'],
      [
        'Jeszcze nie – «ещё нет»: всё впереди. Już nie значило бы, что ёлка стояла, но больше не стоит.',
        'Jeszcze nie: not yet, so it’s still to come. Już nie would mean that the tree was up and isn’t any more.',
      ]
    ),
    meaning(
      'Co Dzejson chce powiedzieć?',
      {
        lines: [
          [
            'narrator',
            'Choinka jest za wysoka. Dzejson, który na co dzień strzyże ludzi, skraca ją nożyczkami.',
          ],
          ['teodor', 'I jak ci idzie?'],
          ['dzejson', 'Uciąłem dopiero dziesięć centymetrów!'],
        ],
      },
      'dopiero',
      ['Praca jest prawie skończona.', 'Uciął trochę za dużo.', 'To jeszcze nie koniec.'],
      2,
      [
        'Для него десять сантиметров – это много или мало?',
        'Does ten centimetres sound like a lot to him, or a little?',
      ],
      [
        'Dopiero dziesięć – «пока только десять», и Джейсон продолжит. Już dziesięć звучало бы так, будто дело почти сделано.',
        'Dopiero dziesięć: only ten so far, and there’s more to come. Już dziesięć would sound like good progress.',
      ]
    ),
    tiles(
      [
        'Ёлка ещё слишком высокая, а ножницы уже тупые.',
        'The tree is still too tall, and the scissors are already blunt.',
      ],
      [
        'Choinka jest jeszcze za wysoka, a nożyczki są już tępe.',
        'Choinka jest jeszcze za wysoka, a nożyczki już są tępe.',
        'Choinka jeszcze jest za wysoka, a nożyczki są już tępe.',
        'Choinka jeszcze jest za wysoka, a nożyczki już są tępe.',
        'Choinka jeszcze za wysoka, a nożyczki już tępe.',
        'Choinka jest jeszcze za wysoka, a nożyczki już tępe.',
        'Choinka jeszcze jest za wysoka, a nożyczki już tępe.',
        'Nożyczki są już tępe, a choinka jest jeszcze za wysoka.',
        'Nożyczki są już tępe, a choinka jeszcze jest za wysoka.',
        'Nożyczki już są tępe, a choinka jest jeszcze za wysoka.',
        'Nożyczki już są tępe, a choinka jeszcze jest za wysoka.',
      ],
      'dopiero wysoko tępy',
      ['«Слишком» здесь короче, чем кажется: две буквы.', '“Too” is a word of two letters.'],
      [
        'Za wysoka – «слишком высокая»: za стоит прямо перед прилагательным. И не забудь jest и są.',
        'Za wysoka is “too tall”, with za right before the adjective. Scissors are plural in both languages: nożyczki są.',
      ]
    ),
    scene(
      'Co się stało na końcu?',
      {
        lines: [
          ['narrator', 'Dzejson skraca choinkę, a Teodor patrzy i mówi, kiedy przestać.'],
          ['teodor', 'Jeszcze za wysoka… Jeszcze za wysoka… Już za niska!'],
        ],
      },
      ['Dzejson uciął za dużo.', 'Dzejson uciął w sam raz.', 'Dzejson uciął za mało.'],
      0,
      [
        'Обрати внимание на то, как Теодор меняет оценку после już.',
        'Listen for how Teodor describes the tree after już.',
      ],
      [
        'Jeszcze za wysoka, już za niska: нужную высоту проскочили. Кто бывал у парикмахера, тот поймёт.',
        'Jeszcze za wysoka, już za niska: they went straight past the right height. Anyone who’s had a haircut knows the feeling.',
      ]
    ),
    reply(
      ['Останови Джейсона: уже хватит.', 'Stop Dzejson: that’s enough now.'],
      [['dzejson', 'Choinka jest krzywa? Spokojna głowa! Skrócę ją jeszcze trochę!']],
      [
        'Już wystarczy!',
        'Nie, już wystarczy!',
        'Wystarczy już!',
        'Nie, wystarczy już!',
        'Wystarczy!',
        'Nie, wystarczy!',
        'Dziękuję, już wystarczy!',
        'Nie, dziękuję, już wystarczy!',
        'Stop, już wystarczy!',
        'Dzejson, już wystarczy!',
        'Nie skracaj, już wystarczy!',
        'Już dość!',
        'Dość już!',
        'Nie, już dość!',
        'Już starczy!',
      ],
      ['Два слова. Одно из них – «уже».', 'Two words will do, and the first is “already”.'],
      [
        'Już wystarczy! – «уже хватит». Так останавливают парикмахера, официанта с перцем и тётю с добавкой.',
        'Już wystarczy! stops a hairdresser, a waiter with a pepper mill and an aunt with a second helping.',
      ]
    ),
    meaning(
      'Kiedy Teodorowi podobała się choinka?',
      {
        lines: [
          ['karolina', 'Podobno Dzejson ostrzygł ci choinkę. Ładna jest?'],
          ['teodor', 'Już nie.'],
        ],
      },
      'już nie',
      ['Tylko po strzyżeniu.', 'Tylko przed strzyżeniem.', 'Przed strzyżeniem i po nim.'],
      1,
      [
        'Сравни короткие ответы już nie и jeszcze nie.',
        'Compare the short replies już nie and jeszcze nie.',
      ],
      [
        'Już nie – «больше нет»: до стрижки ёлка была красивая. Jeszcze nie хотя бы оставило надежду.',
        'Już nie: not any more. Jeszcze nie would at least have left some hope.',
      ]
    ),
    tiles(
      [
        'Теодор вспомнил о линейке только после стрижки.',
        'Teodor didn’t remember his ruler until after the haircut.',
      ],
      [
        'Teodor przypomniał sobie o linijce dopiero po strzyżeniu.',
        'Teodor dopiero po strzyżeniu przypomniał sobie o linijce.',
        'Dopiero po strzyżeniu Teodor przypomniał sobie o linijce.',
        'Dopiero po strzyżeniu przypomniał sobie Teodor o linijce.',
        'O linijce Teodor przypomniał sobie dopiero po strzyżeniu.',
        'O linijce przypomniał sobie Teodor dopiero po strzyżeniu.',
        'Teodor o linijce przypomniał sobie dopiero po strzyżeniu.',
        'Teodor sobie przypomniał o linijce dopiero po strzyżeniu.',
        'Teodor przypomniał sobie dopiero po strzyżeniu o linijce.',
      ],
      'tylko się linijkę',
      [
        '«Вспомнил» по-польски – два слова. А «только» здесь о том, что поздно.',
        'Polish turns this around: he remembered, but only then, when it was too late.',
      ],
      [
        'Dopiero po strzyżeniu – «только после стрижки», то есть поздно. Вспомнить – przypomnieć sobie, а przypomnieć без sobie – «напомнить».',
        'Dopiero po strzyżeniu: not until after the haircut. Przypomnieć sobie is to remember, przypomnieć komuś is to remind somebody.',
      ]
    ),
    next(
      [
        ['karolina', 'Przyniosłam sto bombek! Gdzie stoi choinka?'],
        ['teodor', 'Na biurku. Za kubkiem.'],
      ],
      'karolina',
      [
        'To dokupię jeszcze sto, bo nie wystarczy.',
        'To kiedy ją wreszcie postawicie?',
        'To dziewięćdziesiąt osiem zabieram do domu.',
      ],
      2,
      [
        'Какого роста ёлка, если она прячется за кружкой?',
        'How tall is a tree that hides behind a mug?',
      ],
      [
        'Ёлка меньше кружки, так что пригодятся два шара. To… в начале ответа – «тогда, в таком случае».',
        'A tree that hides behind a mug has room for two baubles. To… at the start of an answer is “in that case”.',
      ]
    ),
    scene(
      'W co wierzy Dzejson?',
      {
        lines: [
          [
            'narrator',
            'Dzejson, który jest fryzjerem, skrócił choinkę Teodora. Niewiele z niej zostało.',
          ],
          ['dzejson', 'Spokojna głowa, odrośnie! Centymetr na miesiąc!'],
          [
            'teodor',
            'Uciąłeś dwa metry, więc będzie jak dawniej dopiero za szesnaście lat i osiem miesięcy.',
          ],
        ],
      },
      [
        'Choinki rosną tak samo jak włosy.',
        'Włosy rosną szybciej niż choinki.',
        'Teodor kupi nową choinkę dopiero za rok.',
      ],
      0,
      ['Что обычно растёт на сантиметр в месяц?', 'What usually grows a centimetre a month?'],
      [
        'Odrosnąć – «отрасти заново». С волосами так и бывает, а со срубленной ёлкой – нет, хотя Теодор посчитал верно.',
        'Odrosnąć is to grow back. It works for hair but not for a tree without roots, however good Teodor’s arithmetic is.',
      ]
    ),
    write(
      [
        'Останови его и скажи, что сейчас с твоей ёлкой. Возьми хотя бы два слова: jeszcze, już, dopiero.',
        'Stop him and tell him how things are with your tree. Use at least two of these: jeszcze, już, dopiero.',
      ],
      'Nie przychodź! Choinkę kupię dopiero jutro, jeszcze nie mam nawet bombek.',
      'Stops Dzejson or puts him off and says something about the learner’s own tree, or that there is none, with at least two of the words jeszcze, już, dopiero.',
      [
        'Ёлка ещё стоит, уже не стоит или появится только завтра?',
        'Is it still up, already gone, or coming only tomorrow?',
      ],
      [
        'Три состояния любой ёлки: jeszcze stoi, już nie stoi, kupię dopiero jutro. Последнее от ножниц защищает лучше всего.',
        'Any tree is in one of three states: jeszcze stoi, już nie stoi, kupię dopiero jutro. The last one is the safest from scissors.',
      ],
      [
        [
          'dzejson',
          'Siema! Mam nowe nożyczki i wolny wieczór. Masz jeszcze choinkę? Już do ciebie idę!',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  bombek: ['ёлочных шаров', 'baubles'],
  centymetr: ['сантиметр', 'a centimetre'],
  centymetrów: ['сантиметров', 'centimetres'],
  choince: ['ёлке', 'the Christmas tree'],
  choinka: ['ёлка', 'the Christmas tree'],
  choinkę: ['ёлку', 'the Christmas tree'],
  dziewięćdziesiąt: ['девяносто', 'ninety'],
  fryzjerem: ['парикмахер', 'a hairdresser'],
  'jak ci idzie': ['как у тебя идут дела', 'how are you getting on'],
  'jak dawniej': ['как раньше', 'as it used to be'],
  krzywa: ['кривая', 'crooked'],
  kupił: ['купил', 'bought'],
  metry: ['метра', 'metres'],
  miesięcy: ['месяцев', 'months'],
  'na co dzień': ['в обычной жизни', 'normally'],
  'na miesiąc': ['в месяц', 'a month'],
  niewiele: ['немного', 'not much'],
  osiem: ['восемь', 'eight'],
  ostrzygł: ['подстриг', 'has given a haircut to'],
  'podobała się': ['нравилась', 'appealed to'],
  'poszedł po nożyczki': ['пошёл за ножницами', 'has gone for the scissors'],
  przestać: ['перестать', 'stop'],
  przyniosłam: ['я принесла', 'I’ve brought'],
  skraca: ['укорачивает', 'is shortening'],
  skrócił: ['укоротил', 'has shortened'],
  'spokojna głowa': ['не волнуйтесь', 'don’t worry'],
  sto: ['сто', 'a hundred'],
  strzyże: ['стрижёт', 'cuts hair for'],
  uciąłem: ['я отрезал', 'I’ve cut off'],
  uciąłeś: ['ты отрезал', 'you’ve cut off'],
  'w co wierzy': ['во что верит', 'what does he believe'],
  wieczór: ['вечер', 'evening'],
  wielką: ['огромную', 'a huge'],
  'z niej': ['из неё', 'out of it'],
  'za kubkiem': ['за кружкой', 'behind the mug'],
  'za niska': ['слишком низкая', 'too short'],
  'za szesnaście lat': ['через шестнадцать лет', 'in sixteen years'],
  'za wysoka': ['слишком высокая', 'too tall'],
  'zabieram do domu': ['забираю домой', 'I’m taking home'],
  zostało: ['осталось', 'is left'],
  ładna: ['красивая', 'pretty'],
};
