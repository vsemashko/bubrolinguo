import { bi } from '../../../concert/schema.ts';
import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Bociana has lost a brooch in the shape of a clef. Dzejson hears “key” and breaks down a door. */
export const debut: Debut = {
  title: ['Не тот ключ', 'The wrong key'],
  goal: [
    'Поправь того, кто тебя не так понял, и объясни, о чём речь.',
    'Put somebody right and explain what you really mean.',
  ],
  glossary: { 'spokojna głowa': bi('не волнуйся', 'don’t worry') },
  listening: { first: [2, 7], again: [4, 9] },
  tasks: [
    meaning(
      'O czym mówił Dzejson?',
      {
        lines: [
          ['narrator', 'Do salonu Dzejsona wpada Bociana. Za godzinę śpiewa w operze.'],
          ['bociana', 'Ratunku, zgubiłam klucz!'],
          ['dzejson', 'Spokojna głowa! Weź mój, francuski.'],
          ['bociana', 'Po co mi francuski? Dziś śpiewam po włosku!'],
          ['dzejson', 'Nie to miałem na myśli…'],
        ],
      },
      'miałem na myśli',
      ['O języku.', 'O narzędziu.', 'O piosence.'],
      1,
      [
        'Утром Джейсон стрижёт, а вечером чинит всё подряд.',
        'Dzejson cuts hair in the morning and repairs things in the evening.',
      ],
      [
        'Nie to miałem na myśli – «я не это имел в виду». Klucz francuski – разводной ключ, и по-итальянски с ним не споёшь.',
        'Nie to miałem na myśli: that’s not what I meant. A klucz can be a key or a spanner, and a klucz francuski is an adjustable one.',
      ]
    ),
    meaning(
      'Co wynika ze słów Bociany?',
      {
        lines: [
          ['bociana', 'Zgubiłam klucz, a za godzinę śpiewam!'],
          ['dzejson', 'Zaraz wyważę drzwi! Kto, jak nie ja?'],
          ['bociana', 'Ależ nie chodzi mi o drzwi!'],
        ],
      },
      'nie chodzi mi o',
      ['Bociana nigdzie nie idzie.', 'Drzwi się nie otwierają.', 'Dzejson źle ją zrozumiał.'],
      2,
      [
        'Кто-нибудь здесь собирается ходить? Посмотри на слова после chodzi.',
        'Is anybody going anywhere? Look at what follows chodzi.',
      ],
      [
        'Nie chodzi mi o… – «я не о том». Дверь ни при чём, но Джейсон уже разбегается.',
        'Nie chodzi mi o…: that’s not what I’m talking about. The door is innocent, but Dzejson is already taking a run-up.',
      ]
    ),
    tiles(
      ['Я правильно понимаю, что дверь была открыта?', 'Am I right that the door was open?'],
      [
        'Dobrze rozumiem, że drzwi były otwarte?',
        'Rozumiem dobrze, że drzwi były otwarte?',
        'Dobrze rozumiem, że były otwarte drzwi?',
      ],
      'była otwarta co',
      [
        'Drzwi – слово вроде «ножниц» и «ворот».',
        'In Polish, one door is like one pair of scissors.',
      ],
      [
        'Drzwi бывают только во множественном числе: drzwi były otwarte. Жаль, что Джейсон проверил это уже потом.',
        'Drzwi has only a plural: drzwi były otwarte. It’s a pity that Dzejson checked afterwards.',
      ]
    ),
    meaning(
      'Co zgubiła Bociana?',
      {
        lines: [
          ['narrator', 'Dzejson chce pomóc Bocianie. Wraca ze sklepu z dużą gruszką.'],
          ['dzejson', 'Proszę, nowa! Jeszcze większa niż tamta.'],
          ['bociana', 'Kochany, chyba się przesłyszałeś!'],
        ],
      },
      'przesłyszałeś',
      ['Broszkę.', 'Gruszkę.', 'Walizkę.'],
      0,
      [
        'Джейсон расслышал почти всё. Какое слово звучит похоже?',
        'Dzejson got most of it. Which word sounds nearly the same?',
      ],
      [
        'Przesłyszeć się – «ослышаться»: сказано было broszka, «брошь», а услышано gruszka, «груша».',
        'Przesłyszeć się is to mishear: she said broszka, a brooch, and he heard gruszka, a pear.',
      ]
    ),
    match(
      [
        ['klucz do drzwi', 'ключ от двери', 'a door key'],
        ['klucz wiolinowy', 'скрипичный ключ', 'a treble clef'],
        ['nie o to chodzi', 'дело не в этом', 'that’s not the point'],
        ['przesłyszeć się', 'ослышаться', 'to mishear'],
        ['przejęzyczyć się', 'оговориться', 'to misspeak'],
      ],
      [
        'Ключей здесь два, и открывает только один.',
        'There are two keys here, and only one of them opens anything.',
      ],
      [
        'Przesłyszał się тот, кто слушал, przejęzyczył się тот, кто говорил. А ключ «от двери» по-польски чаще всего do drzwi.',
        'Przesłyszał się is about the listener’s ears, przejęzyczył się about the speaker’s tongue.',
      ]
    ),
    tiles(
      [
        'Почему ты сразу не сказала, что речь о броши?',
        'Why didn’t you say at once that it’s about a brooch?',
      ],
      [
        'Dlaczego od razu nie powiedziałaś, że chodzi o broszkę?',
        'Dlaczego nie powiedziałaś od razu, że chodzi o broszkę?',
        'Dlaczego nie od razu powiedziałaś, że chodzi o broszkę?',
        'Dlaczego od razu nie powiedziałaś, że o broszkę chodzi?',
        'Dlaczego nie powiedziałaś od razu, że o broszkę chodzi?',
      ],
      'broszce co powiedziała',
      [
        '«Речь о…» по-польски – глагол, который обычно значит «ходит».',
        'For “it’s about” Polish takes a verb that usually means walking.',
      ],
      [
        'Chodzi o co? – o broszkę. А в mówimy o broszce падеж другой, как в русском. «Сразу» – od razu.',
        'Chodzi o takes the accusative, o broszkę, but mówimy o takes the locative, o broszce. Od razu is “at once”.',
      ]
    ),
    meaning(
      'Ile rzeczy zgubiła Bociana?',
      {
        lines: [
          ['rudek', 'Co pani zgubiła?'],
          [
            'bociana',
            'Klucz wiolinowy, czyli złotą broszkę! Dostałam ją po pierwszym koncercie. Bez niej nie wychodzę na scenę, bo głos mi się trzęsie.',
          ],
        ],
      },
      'czyli',
      ['Dwie.', 'Jedną.', 'Trzy.'],
      1,
      [
        'На «или» это слово похоже только с виду.',
        'Does czyli add another thing, or name the same one again?',
      ],
      [
        'Czyli – «то есть»: скрипичный ключ и есть брошь. С i пропаж было бы две.',
        'Czyli is “that is”: the clef and the brooch are the same thing. With i there would be two.',
      ]
    ),
    reply(
      [
        'Вежливо скажи пану Рудеку, что он, кажется, ослышался.',
        'Politely tell Pan Rudek that he must have misheard.',
      ],
      [['rudek', 'Podobno pani Bociana zgubiła gruszkę. Mogę oddać swoją. Nadgryzioną.']],
      [
        'Chyba się pan przesłyszał.',
        'Chyba pan się przesłyszał.',
        'Chyba przesłyszał się pan.',
        'Pan się chyba przesłyszał.',
        'Pan chyba się przesłyszał.',
        'Przesłyszał się pan.',
        'Pan się przesłyszał.',
        'Przesłyszał się pan chyba.',
        'Panie Rudku, chyba się pan przesłyszał.',
        'Panie Rudku, chyba pan się przesłyszał.',
        'Panie Rudku, przesłyszał się pan.',
        'Przepraszam, chyba się pan przesłyszał.',
        'Przepraszam, chyba pan się przesłyszał.',
        'Przepraszam, ale chyba się pan przesłyszał.',
        'Przepraszam, ale chyba pan się przesłyszał.',
        'Wydaje mi się, że się pan przesłyszał.',
        'Wydaje mi się, że pan się przesłyszał.',
        'Obawiam się, że się pan przesłyszał.',
        'Obawiam się, że pan się przesłyszał.',
        'Musiał się pan przesłyszeć.',
        'Musiał pan się przesłyszeć.',
        'Chyba źle pan usłyszał.',
        'Chyba pan źle usłyszał.',
      ],
      [
        '«Кажется» здесь – короткое chyba. К Рудеку обращаются на pan.',
        'Start with chyba. It’s pan with Rudek, so the verb is the one you’d use for “he”.',
      ],
      [
        'Chyba смягчает, и ошибка уже никому не обидна. Другу скажи chyba się przesłyszałeś, подруге – przesłyszałaś.',
        'Chyba takes the sting out. To a friend it’s chyba się przesłyszałeś or przesłyszałaś.',
      ]
    ),
    scene(
      'Co znalazł pan Rudek?',
      {
        lines: [
          [
            'rudek',
            'Znalazłem na schodach klucz. Ponieważ nie było na nim numeru, sprawdziłem wszystkie drzwi, od piwnicy aż po strych. Nie pasuje do żadnych.',
          ],
          ['bociana', 'Bo tego się nie wkłada do zamka, panie Rudku. To się nosi na sukni!'],
        ],
      },
      ['Klucz do piwnicy.', 'Narzędzie Dzejsona.', 'Ozdobę.'],
      2,
      ['Что бывает на вечернем платье?', 'What might you find on an evening dress?'],
      [
        'To się nosi – «это носят», tego się nie wkłada – «это не вставляют». Рудек честно проверил все двери скрипичным ключом.',
        'To się nosi: you wear it. Polish says się where English says “you”. Rudek has tried every door in the house with a treble clef.',
      ]
    ),
    write(
      [
        'Бочана потеряла брошь в виде скрипичного ключа, а Джейсон выломал дверь. Объясни пану Рудеку, как это вышло.',
        'Bociana lost a brooch in the shape of a treble clef, and Dzejson broke down a door. Explain it to Pan Rudek.',
      ],
      'Przepraszam, panie Rudku, to nieporozumienie. Bociana miała na myśli klucz wiolinowy, czyli broszkę, a Dzejson myślał, że chodzi o klucz do drzwi.',
      'Explains politely to Pan Rudek that it was a misunderstanding: Bociana meant a brooch in the shape of a treble clef, and Dzejson thought of a door key.',
      [
        'Начни с Przepraszam, to nieporozumienie. Потом: кто что имел в виду и кто что понял.',
        'Start with Przepraszam, to nieporozumienie. Then say who meant what.',
      ],
      [
        'Формула на такой случай: … miała na myśli…, a … myślał, że chodzi o… Дверь она не починит, а отношения – да.',
        'A formula to keep: … miała na myśli…, a … myślał, że chodzi o… It won’t mend the door, but it’ll mend the mood.',
      ],
      [
        [
          'rudek',
          'Broszkę oddałem. A teraz proszę mi wytłumaczyć, dlaczego drzwi leżą na podłodze.',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  ależ: ['да ведь', 'but'],
  'aż po strych': ['до самого чердака', 'all the way up to the attic'],
  bociany: ['Бочаны', 'Bociana'],
  broszkę: ['брошь', 'brooch'],
  dużą: ['большой', 'a big'],
  francuski: ['французский', 'French'],
  gruszką: ['грушей', 'pear'],
  gruszkę: ['грушу', 'pear'],
  klucz: ['ключ', 'key'],
  leżą: ['лежат', 'lie around'],
  'miałem na myśli': ['я имел в виду', 'I meant'],
  'mogę oddać swoją': ['могу отдать свою', 'I can let her have mine'],
  'na nim': ['на нём', 'on it'],
  nadgryzioną: ['надкушенную', 'with a bite out of it'],
  niej: ['неё', 'it'],
  nosi: ['носит', 'wears'],
  numeru: ['номера', 'number'],
  oddałem: ['я отдал', 'I’ve given back'],
  pierwszym: ['первого', 'first'],
  piwnicy: ['подвала', 'the cellar'],
  'pomóc bocianie': ['помочь Бочане', 'to help Bociana'],
  'po włosku': ['по-итальянски', 'in Italian'],
  podłodze: ['полу', 'the floor'],
  przesłyszałeś: ['ты ослышался', 'you misheard'],
  rzeczy: ['вещей', 'things'],
  salonu: ['салон', 'the salon'],
  sprawdziłem: ['я проверил', 'I’ve checked'],
  słów: ['слов', 'words'],
  tamta: ['та', 'that one'],
  trzęsie: ['дрожит', 'shakes'],
  wiolinowy: ['скрипичный', 'treble (clef)'],
  większa: ['больше', 'bigger'],
  wkłada: ['вставляет', 'puts in'],
  wraca: ['возвращается', 'goes back'],
  wynika: ['следует', 'follows'],
  wytłumaczyć: ['объяснить', 'explain'],
  wyważę: ['выломаю', 'I’ll break down'],
  zgubiła: ['потеряла', 'has lost'],
  zgubiłam: ['я потеряла', 'I’ve lost'],
  znalazł: ['нашёл', 'found'],
  złotą: ['золотую', 'golden'],
  śpiewa: ['поёт', 'sings'],
  żadnych: ['никаким', 'any'],
};
