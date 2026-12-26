import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Bociana sits in the salon with dye on her hair, and Pan Rudek has turned the water off, just in case. */
export const debut: Debut = {
  title: ['Пять минут до розового', 'Five minutes to pink'],
  goal: [
    'Предупреди и посоветуй, пока не поздно: zanim, zakręcić, na wszelki wypadek.',
    'Warn and advise before it’s too late: zanim, zakręcić, na wszelki wypadek.',
  ],
  listening: { first: [2, 9], again: [4, 10] },
  tasks: [
    meaning(
      'Dlaczego Dzejson nie może spłukać farby?',
      {
        lines: [
          ['bociana', 'Dzejson, spłucz mi już tę farbę z włosów!'],
          ['dzejson', 'Odkręciłem kran do końca i nic. Ktoś zakręcił wodę w całym domu!'],
        ],
      },
      'zakręcił wodę',
      ['Nie otworzył jeszcze kranu.', 'Ktoś odciął wodę.', 'Woda jest za gorąca.'],
      1,
      [
        'Два глагола на -kręcić смотрят в разные стороны.',
        'Two verbs with -kręcić turn in opposite directions.',
      ],
      [
        'Odkręcić – открыть кран, zakręcić – перекрыть. Кран Джейсона открыт до упора, но воды нет во всём доме.',
        'Odkręcić is to turn on, zakręcić is to turn off. Dzejson’s tap is fully open, but somebody has cut the water off.',
      ]
    ),
    meaning(
      'Co wiemy o włosach Bociany?',
      {
        lines: [
          ['dzejson', 'Spokojna głowa! Mamy jeszcze pięć minut, zanim włosy zrobią się różowe.'],
          ['bociana', 'Różowe?! W piątek śpiewam Toskę!'],
        ],
      },
      'zanim',
      ['Są różowe od pięciu minut.', 'Zawsze były różowe.', 'Jeszcze nie są różowe.'],
      2,
      [
        'Пять минут уже прошли или ещё впереди?',
        'Are those five minutes behind them or ahead of them?',
      ],
      [
        'Zanim zrobią się różowe – «прежде чем станут розовыми»: пять минут ещё есть. Тоске этого хватит, если дадут воду.',
        'Zanim zrobią się różowe: before they turn pink. So there are five minutes left, and all they need is water.',
      ]
    ),
    tiles(
      [
        'Пан Рудек на всякий случай перекрыл воду во всём доме.',
        'Pan Rudek has turned the water off in the whole building, just in case.',
      ],
      [
        'Pan Rudek na wszelki wypadek zakręcił wodę w całym domu.',
        'Pan Rudek na wszelki wypadek zakręcił w całym domu wodę.',
        'Pan Rudek na wszelki wypadek w całym domu zakręcił wodę.',
        'Pan Rudek zakręcił wodę w całym domu na wszelki wypadek.',
        'Pan Rudek zakręcił w całym domu wodę na wszelki wypadek.',
        'Pan Rudek zakręcił na wszelki wypadek wodę w całym domu.',
        'Pan Rudek zakręcił wodę na wszelki wypadek w całym domu.',
        'Pan Rudek w całym domu zakręcił wodę na wszelki wypadek.',
        'Pan Rudek w całym domu na wszelki wypadek zakręcił wodę.',
        'Pan Rudek wodę w całym domu zakręcił na wszelki wypadek.',
        'Na wszelki wypadek pan Rudek zakręcił wodę w całym domu.',
        'Na wszelki wypadek pan Rudek zakręcił w całym domu wodę.',
        'Na wszelki wypadek pan Rudek w całym domu zakręcił wodę.',
        'Na wszelki wypadek zakręcił pan Rudek wodę w całym domu.',
        'Na wszelki wypadek w całym domu pan Rudek zakręcił wodę.',
        'W całym domu pan Rudek zakręcił wodę na wszelki wypadek.',
        'W całym domu pan Rudek na wszelki wypadek zakręcił wodę.',
        'W całym domu na wszelki wypadek pan Rudek zakręcił wodę.',
        'Wodę w całym domu pan Rudek zakręcił na wszelki wypadek.',
        'Wodę w całym domu zakręcił na wszelki wypadek pan Rudek.',
        'Wodę w całym domu na wszelki wypadek zakręcił pan Rudek.',
      ],
      'wszystkim każdy zakrył',
      [
        '«Всякий» и «весь» здесь переводятся не так, как хочется.',
        '“Just in case” is a set phrase of three words, and “the whole” isn’t “every”.',
      ],
      [
        '«Весь дом» – cały dom, wszystkie domy – это «все дома». А zakryć – накрыть: крышкой, но не вентилем.',
        'The whole building is cały dom, while wszystkie domy is all the buildings. Zakryć is to cover, zakręcić to turn off.',
      ]
    ),
    meaning(
      'Dlaczego pan Rudek zakręcił wodę?',
      {
        context:
          'Uwaga! Rano w mojej kuchni padało z sufitu. Dlatego na wszelki wypadek zakręcono wodę w całym domu. Zabrania się odkręcania kranów. Rudek',
      },
      'na wszelki wypadek',
      [
        'Bo boi się następnej powodzi.',
        'Bo miał wypadek na schodach.',
        'Bo nie zapłacił za wodę w lutym.',
      ],
      0,
      [
        'Утром с потолка лило. О чём он думает наперёд?',
        'Water came through his ceiling this morning. What is he thinking ahead to?',
      ],
      [
        'Na wszelki wypadek – «на всякий случай», чтобы не залило опять. Zakręcono, zabrania się – так пишут в объявлениях: кто это сделал, не говорят.',
        'Na wszelki wypadek: just in case it happens again. Zakręcono and zabrania się are the language of notices. They don’t say who, although here everyone can guess.',
      ]
    ),
    match(
      [
        ['zakręcić', 'закрутить, перекрыть', 'to turn off'],
        ['odkręcić', 'открутить, открыть', 'to turn on'],
        ['zakryć', 'накрыть', 'to cover'],
        ['zalać', 'залить, затопить', 'to flood'],
        ['nalać', 'налить', 'to pour'],
      ],
      [
        'Кран крутят, чай наливают, а соседей, увы, заливают.',
        'You turn a tap, pour some tea and, on a bad day, flood the neighbours.',
      ],
      [
        'Zakręcić похоже на «закрутить», zakryć – на «закрыть». Но кран закрывают только первым.',
        'Zakręcić and zakryć differ by a few letters. Only the first one stops the water. The second just hides the tap.',
      ]
    ),
    scene(
      'Co się zaraz stanie?',
      {
        lines: [
          [
            'rudek',
            'Dobrze. Zanim odkręcę wodę, proszę sprawdzić, czy wszystkie krany są zakręcone.',
          ],
          ['dzejson', 'Spokojna głowa! Wszystkie!'],
          ['narrator', 'W salonie jeden kran jest odkręcony do końca.'],
          ['rudek', 'W takim razie odkręcam.'],
        ],
      },
      ['Nic, bo krany są zakręcone.', 'Woda zaleje salon.', 'Zabraknie wody w kranach.'],
      1,
      ['Кому верить: Джейсону или рассказчику?', 'Whom do you believe, Dzejson or the narrator?'],
      [
        'Odkręcony do końca – открыт до упора. Воды не было, и Джейсон о нём забыл. Сейчас вспомнит.',
        'Odkręcony do końca is fully open. There was no water, so Dzejson forgot about it. He’s about to remember.',
      ]
    ),
    tiles(
      [
        'Закрой кран, пока вода не дошла до двери!',
        'Turn the tap off before the water reaches the door!',
      ],
      [
        'Zakręć kran, zanim woda dojdzie do drzwi!',
        'Zakręć kran, zanim dojdzie woda do drzwi!',
        'Zakręć kran, zanim dojdzie do drzwi woda!',
        'Zakręć kran, zanim do drzwi dojdzie woda!',
        'Zakręć kran, zanim woda do drzwi dojdzie!',
        'Kran zakręć, zanim woda dojdzie do drzwi!',
        'Zanim woda dojdzie do drzwi, zakręć kran!',
        'Zanim dojdzie woda do drzwi, zakręć kran!',
        'Zanim dojdzie do drzwi woda, zakręć kran!',
        'Zanim do drzwi dojdzie woda, zakręć kran!',
        'Zanim woda do drzwi dojdzie, zakręć kran!',
        'Zanim woda dojdzie do drzwi, kran zakręć!',
      ],
      'nie doszła zakryj',
      [
        'Вода ещё не у двери, и «не» по-польски не понадобится.',
        'The water will get there once, and soon. Which verb form says that?',
      ],
      [
        '«Пока не дошла» – zanim dojdzie: будущее и никакого nie. Кран закручивают: zakręć, а не zakryj.',
        'Zanim dojdzie: the perfective future, where English has a present tense. And zakryj would only cover the tap.',
      ]
    ),
    reply(
      [
        'Скажи Джейсону, чтобы закрыл кран и вытер пол.',
        'Tell Dzejson to turn the tap off and wipe the floor.',
      ],
      [['dzejson', 'Ratunku! Woda jest wszędzie! Co mam robić?']],
      [
        'Zakręć kran',
        'Zakręć wodę',
        'Zakręć ten kran',
        'Zakręć kurek',
        'Szybko zakręć kran',
        'Zakręć szybko kran',
        'Najpierw zakręć kran',
        'Zamknij kran',
        'Zamknij wodę',
      ].flatMap((first) =>
        [
          'i wytrzyj podłogę',
          'a potem wytrzyj podłogę',
          'i potem wytrzyj podłogę',
          'potem wytrzyj podłogę',
          'i zetrzyj podłogę',
          'i wytrzyj wodę z podłogi',
          'i zetrzyj wodę z podłogi',
        ].map((then) => `${first} ${then}.`)
      ),
      ['Пол, который вытирают, – не piętro.', 'The floor you wipe isn’t the floor you live on.'],
      [
        'Zakręć kran i wytrzyj podłogę. Podłoga – пол под ногами, piętro – этаж.',
        'Zakręć kran i wytrzyj podłogę. Podłoga is under your feet, piętro is a storey.',
      ]
    ),
    meaning(
      'Co będzie z farbą na włosach Bociany?',
      {
        lines: [
          ['dzejson', 'Podłoga sucha! Bociano, teraz szybko spłuczę ci farbę.'],
          ['rudek', 'Czym? Wodę już zakręciłem. Na wszelki wypadek.'],
        ],
      },
      'zakręciłem',
      ['Zostanie na włosach.', 'Spłynie razem z wodą.', 'Spadnie na podłogę.'],
      0,
      [
        'Czym? – «чем?». Есть ли у Джейсона вода?',
        'Czym? is “with what?”. Has Dzejson got any water?',
      ],
      [
        'Zakręciłem – «перекрыл»: воды опять нет во всём доме. В пятницу Тоска будет розовой.',
        'Zakręciłem: he’s turned it off again, in the whole building. On Friday, Tosca will be pink.',
      ]
    ),
    write(
      [
        'Дай Джейсону два совета перед отъездом: один с zanim, другой с na wszelki wypadek.',
        'Give Dzejson two pieces of advice before he leaves: one with zanim, one with na wszelki wypadek.',
      ],
      'Zanim wyjedziesz, sprawdź, czy wszystkie krany są zakręcone. I na wszelki wypadek zostaw klucze sąsiadom.',
      'Gives Dzejson two sensible pieces of advice before his trip, using zanim with a perfective verb and na wszelki wypadek.',
      [
        'Подумай, на что способны краны, и начни с Zanim wyjedziesz…',
        'Think of what taps can do, and start with Zanim wyjedziesz…',
      ],
      [
        'Zanim wyjedziesz, sprawdź…, na wszelki wypadek zostaw… Первое – про порядок, второе – про «мало ли что».',
        'Zanim wyjedziesz, sprawdź…, na wszelki wypadek zostaw… The first is about order, the second about bad luck.',
      ],
      [
        [
          'dzejson',
          'Jutro zamykam salon i na tydzień wyjeżdżam nad morze! O czym mam pamiętać przed wyjazdem?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'co mam robić': ['что мне делать', 'what should I do'],
  farby: ['краску', 'the dye'],
  farbę: ['краску', 'the dye'],
  'na tydzień wyjeżdżam': ['на неделю уезжаю', 'I’m going away for a week'],
  'na włosach': ['на волосах', 'on the hair'],
  'o czym mam pamiętać': ['о чём мне не забыть', 'what should I remember'],
  'o włosach': ['о волосах', 'about the hair'],
  odkręcam: ['открываю', 'I’m turning it on'],
  'odkręcania kranów': ['открывать краны', 'turning on the taps'],
  odkręciłem: ['я открыл', 'I’ve turned on'],
  'odkręcę wodę': ['открою воду', 'I turn the water on'],
  'padało z sufitu': ['лило с потолка', 'it was raining from the ceiling'],
  'przed wyjazdem': ['перед отъездом', 'before I leave'],
  różowe: ['розовые', 'pink'],
  'się zaraz stanie': ['сейчас случится', 'is about to happen'],
  spłucz: ['смой', 'rinse out'],
  spłuczę: ['смою', 'I’ll rinse out'],
  spłukać: ['смыть', 'to rinse out'],
  sucha: ['сухой', 'dry'],
  'są zakręcone': ['закрыты', 'are turned off'],
  toskę: ['Тоску (в опере)', 'Tosca'],
  'z farbą': ['с краской', 'to the dye'],
  'z włosów': ['с волос', 'out of my hair'],
  zakręcił: ['перекрыл', 'has turned off'],
  zakręcono: ['перекрыли', 'has been turned off'],
  'zrobią się': ['станут', 'turn'],
};
