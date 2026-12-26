import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Both halves of a sentence have their natural orders, and any two of them go together. */
const halves = (first: string[], second: string[]) =>
  first.flatMap((a) => second.map((b) => a + ', ' + b + '.'));

/** Teodor shows three thousand photos of bridges. Everybody says no, until one photo shows Karolina. */
export const debut: Debut = {
  title: ['Три тысячи мостов', 'Three thousand bridges'],
  goal: [
    'Откажись вежливо и распознай вежливый отказ: chętnie bym…, ale.',
    'Say no politely, and spot a polite no: chętnie bym…, ale.',
  ],
  listening: { first: [2, 6], again: [1, 7] },
  tasks: [
    meaning(
      'Czy Karolina przyjdzie w piątek?',
      {
        lines: [
          [
            'teodor',
            'W piątek pokazuję zdjęcia z wakacji. Trzy tysiące zdjęć i na każdym jest most!',
          ],
          ['karolina', 'Chętnie bym przyszła, ale pracuję do ósmej.'],
        ],
      },
      'chętnie bym przyszła',
      ['Tak, ale dopiero po ósmej.', 'Tak, jeszcze przed ósmą.', 'Nie, nie przyjdzie.'],
      2,
      [
        'Сравни: chętnie przyjdę и chętnie bym przyszła. Что из этого обещание?',
        'Compare chętnie przyjdę with chętnie bym przyszła. Which one is a promise?',
      ],
      [
        'Chętnie bym przyszła, ale… – вежливое «нет»: пришла бы, да не придёт. Согласие звучало бы так: chętnie przyjdę, ale po ósmej.',
        'Chętnie bym przyszła, ale… is “I’d love to, but…”: a polite no. A yes would be chętnie przyjdę, ale po ósmej.',
      ]
    ),
    meaning(
      'Kto wyraźnie zapowiedział, że wpadnie na pięć minut?',
      {
        lines: [
          ['teodor', 'Dla tych, którzy w piątek pracują, powtarzam pokaz w sobotę.'],
          ['karolina', 'Chętnie bym wpadła, ale mam tylko pięć minut.'],
          ['teodor', 'Czyli mogę cię wpisać…'],
          ['karolina', 'Nie, nie! Mnie nie licz.'],
          ['dzejson', 'A ja chętnie wpadnę, ale tylko na pięć minut!'],
        ],
      },
      'chętnie bym wpadła',
      ['Karolina', 'Dzejson', 'Oboje'],
      1,
      [
        'У обоих есть пять минут. У кого в ответе звучит bym?',
        'They’ve both got five minutes. Which of them uses bym?',
      ],
      [
        'Джейсон говорит chętnie wpadnę – «с радостью заскочу». Каролина говорит chętnie bym wpadła – «заскочила бы», но ничего не обещает.',
        'Dzejson says chętnie wpadnę, “I’ll gladly drop in”. Karolina says chętnie bym wpadła, “I’d love to drop in”, without making a promise.',
      ]
    ),
    tiles(
      [
        'Мы бы с радостью посмотрели ещё один мост, но уже полночь.',
        'We’d love to see one more bridge, but it’s already midnight.',
      ],
      halves(
        ['obejrzeli', 'obejrzały'].flatMap((seen) => [
          `Chętnie byśmy ${seen} jeszcze jeden most`,
          `Chętnie byśmy jeszcze jeden most ${seen}`,
          `Jeszcze jeden most chętnie byśmy ${seen}`,
          `Jeszcze jeden most byśmy chętnie ${seen}`,
        ]),
        ['ale jest już północ', 'ale już jest północ', 'ale już północ']
      ),
      'obejrzeliśmy obejrzały by',
      [
        'Рядом с by глагол теряет окончание «мы». Куда оно уходит?',
        'When by is around, the verb loses its “we” ending. Where does it go?',
      ],
      [
        'Chętnie byśmy obejrzeli: окончание -śmy перебралось к by. Если в гостях одни женщины – obejrzały.',
        'Chętnie byśmy obejrzeli: the ending -śmy has moved over to by. A group of women would say obejrzały.',
      ]
    ),
    meaning(
      'Ile zdjęć obejrzał Dzejson?',
      {
        lines: [
          [
            'teodor',
            'Przygotowałem trzy tysiące zdjęć. Dzejson wyszedł po pięciu minutach i ominęło go dwa tysiące dziewięćset!',
          ],
        ],
      },
      'ominęło go',
      ['Prawie wszystkie.', 'Tylko sto.', 'Ani jednego.'],
      1,
      [
        'Вспомни русское «миновать». Что здесь надо вычесть?',
        'Ominąć is to pass somebody by. So what do you have to subtract?',
      ],
      [
        'Ominęło go – прошло мимо него, он это пропустил. Кто пропустил, стоит в винительном: go, mnie, cię.',
        'Ominęło go: he missed them, they passed him by. Whoever misses out is in the accusative: go, mnie, cię.',
      ]
    ),
    match(
      [
        ['chętnie przyjdę', 'с радостью приду', 'I’ll gladly come'],
        ['chętnie bym przyszedł', 'я бы с радостью, но…', 'I’d love to come, but…'],
        ['może innym razem', 'может, в другой раз', 'maybe another time'],
        ['mam już plany', 'у меня уже есть планы', 'I already have plans'],
        ['ominie mnie', 'пройдёт без меня', 'I’ll miss it'],
      ],
      ['Среди пяти фраз только одно обещание.', 'Only one of the five is a promise.'],
      [
        'Chętnie przyjdę – жди к ужину. Chętnie bym przyszedł (или przyszła) – ужинай без меня.',
        'Chętnie przyjdę: set a place for me. Chętnie bym przyszedł, or przyszła from a woman: start without me.',
      ]
    ),
    scene(
      'Co tak zaskoczyło Karolinę?',
      {
        lines: [
          [
            'dzejson',
            'Karolina, widziałem zdjęcie, na którym śpisz z otwartą buzią. Jutro Teodor pokaże je Bocianie!',
          ],
          ['karolina', 'Co?! To ja chętnie przyjdę. Z nożyczkami!'],
        ],
      },
      [
        'Bociana ma zobaczyć zdjęcie Karoliny.',
        'Teodor ma sfotografować śpiącą Karolinę.',
        'Dzejson ma pokazać zdjęcie Karoliny Teodorowi.',
      ],
      0,
      [
        'Кто уже видел фотографию, а кому её только собираются показать?',
        'Who has already seen the photo, and who is about to see it?',
      ],
      [
        'Pokaże je Bocianie – «покажет снимок Бочане». Услышав это, Каролина уже без всякого bym говорит chętnie przyjdę и берёт ножницы.',
        'Pokaże je Bocianie means “he’ll show it to Bociana”. That gets a definite chętnie przyjdę from Karolina, with no bym. She’s bringing scissors.',
      ]
    ),
    tiles(
      ['Спасибо, что не показал это Бочане.', 'Thanks for not showing it to Bociana.'],
      [
        'Dzięki, że nie pokazałeś tego Bocianie.',
        'Dzięki, że nie pokazałeś Bocianie tego.',
        'Dzięki, że tego nie pokazałeś Bocianie.',
        'Dzięki, że tego Bocianie nie pokazałeś.',
        'Dzięki, że Bocianie tego nie pokazałeś.',
        'Dzięki, że Bocianie nie pokazałeś tego.',
      ],
      'co to pokazać',
      [
        'Вопросительное «что» здесь ни при чём. А «это» после nie меняет падеж.',
        'Polish thanks with a whole verb: “thanks that you didn’t…”',
      ],
      [
        'Dzięki, że…: «что» между двумя частями – это że. И pokazałeś to, но nie pokazałeś tego.',
        'Dzięki, że nie pokazałeś: że and a full verb do the job of “for not showing”. After nie, to becomes tego.',
      ]
    ),
    reply(
      [
        'Скажи, что ты бы с радостью, но в воскресенье работаешь.',
        'Say you’d love to go, but you’re working on Sunday.',
      ],
      [['dzejson', 'W niedzielę idziemy do Teodora oglądać mosty. Idziesz z nami?']],
      halves(
        [
          'Chętnie bym poszedł',
          'Chętnie bym poszła',
          'Chętnie bym z wami poszedł',
          'Chętnie bym z wami poszła',
          'Chętnie bym poszedł z wami',
          'Chętnie bym poszła z wami',
          'Bardzo chętnie bym poszedł',
          'Bardzo chętnie bym poszła',
          'Chętnie bym przyszedł',
          'Chętnie bym przyszła',
          'Chętnie poszedłbym z wami',
          'Chętnie poszłabym z wami',
          'Chętnie poszedłbym',
          'Chętnie poszłabym',
          'Z przyjemnością bym poszedł',
          'Z przyjemnością bym poszła',
          'Chętnie',
        ],
        [
          'ale w niedzielę pracuję',
          'ale pracuję w niedzielę',
          'ale niestety w niedzielę pracuję',
          'ale w niedzielę jestem w pracy',
          'ale w niedzielę muszę pracować',
          'ale pracuję',
        ]
      ),
      [
        'После chętnie bym глагол стоит в прошедшем времени, и окончание «я» ему уже не нужно.',
        'After chętnie bym the verb looks like the past, and it doesn’t need an ending for “I”.',
      ],
      [
        'Chętnie bym poszedł или poszła, ale w niedzielę pracuję: желание, ale, причина. Никто не в обиде.',
        'Chętnie bym poszedł or poszła, ale w niedzielę pracuję: a wish, ale, a reason, and nobody’s hurt.',
      ]
    ),
    scene(
      'Dlaczego Karolina nie chce już jeździć pociągiem?',
      {
        lines: [
          ['karolina', 'Teodorze, oddaj mi zdjęcie, na którym śpię z otwartą buzią!'],
          ['teodor', 'Chętnie bym oddał, ale wygrało konkurs. Od jutra będzie wisiało na dworcu.'],
          ['karolina', 'W takim razie od jutra jeżdżę rowerem.'],
        ],
      },
      [
        'Bilety są dla niej za drogie.',
        'Woli oglądać mosty z roweru.',
        'Na dworcu będzie jej zdjęcie.',
      ],
      2,
      [
        'Фотографию Теодор не отдал. Где она окажется завтра?',
        'She isn’t getting the photo back. So where will it be tomorrow?',
      ],
      [
        'Chętnie bym oddał, ale… – не отдаст. Снимок получил приз, и Каролину с открытым ртом увидит весь вокзал.',
        'Chętnie bym oddał, ale… means he won’t. The photo has won a prize, and now the whole station will see her asleep.',
      ]
    ),
    write(
      [
        'Теперь Теодор зовёт тебя. Откажись вежливо: начни с chętnie bym… и назови причину, которая годится на все три дня.',
        'Now Teodor is inviting you. Say no politely: start with chętnie bym… and give a reason that covers all three days.',
      ],
      'Dzięki, że o mnie pomyślałeś! Chętnie byśmy przyszli, ale przez cały weekend mamy gości. Może innym razem?',
      'Politely turns down the evening with photos of tunnels on all three days, with chętnie bym (or byśmy), ale and a believable reason.',
      [
        'Причина «в пятницу работаю» не спасёт: останутся суббота и воскресенье.',
        '“I’m working on Friday” won’t save you: there’s still Saturday and Sunday.',
      ],
      [
        'Chętnie bym przyszedł или przyszła, ale… и причина. В конце можно добавить: może innym razem.',
        'Chętnie bym przyszedł or przyszła, ale… and a reason. You can finish with może innym razem.',
      ],
      [
        [
          'teodor',
          'Mam nowe zdjęcia: dwa tysiące tuneli! Przyjdziesz w piątek, w sobotę czy w niedzielę?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'mnie nie licz': ['на меня не рассчитывай', 'count me out'],
  bocianie: ['Бочане', 'to Bociana'],
  'będzie wisiało': ['будет висеть', 'it’ll be hanging'],
  'chętnie bym oddał': ['я бы с радостью отдал', 'I’d gladly give it back'],
  'chętnie bym przyszła': ['я бы с радостью пришла', 'I’d love to come'],
  'chętnie bym wpadła': ['я бы с радостью заскочила', 'I’d love to drop in'],
  'dla tych': ['для тех', 'for those'],
  dziewięćset: ['девятьсот', 'nine hundred'],
  jeździć: ['ездить', 'to travel'],
  'jeżdżę rowerem': ['езжу на велосипеде', 'I go by bike'],
  karolinę: ['Каролину', 'Karolina'],
  mosty: ['мосты', 'the bridges'],
  'na każdym jest most': ['на каждой мост', 'there’s a bridge in each one'],
  'na którym śpisz': ['на которой ты спишь', 'in which you’re asleep'],
  oddaj: ['отдай', 'give back'],
  oglądać: ['смотреть', 'to look at'],
  'ominęło go': ['он пропустил', 'he missed'],
  'po pięciu minutach': ['через пять минут', 'after five minutes'],
  pokazuję: ['показываю', 'I’m showing'],
  'powtarzam pokaz': ['повторяю показ', 'I’m repeating the show'],
  przygotowałem: ['я подготовил', 'I’d prepared'],
  'to ja chętnie przyjdę': ['тогда я с радостью приду', 'then I’ll gladly come'],
  tuneli: ['туннелей', 'tunnels'],
  tysiące: ['тысячи', 'thousand'],
  'w piątek pracują': ['в пятницу работают', 'work on Friday'],
  'w takim razie': ['в таком случае', 'in that case'],
  widziałem: ['я видел', 'I saw'],
  wpadnie: ['заглянет, заскочит', 'drops by'],
  wpadnę: ['заскочу', 'I’ll drop in'],
  'wygrało konkurs': ['она выиграла конкурс', 'it won a competition'],
  'idziesz z nami': ['пойдёшь с нами', 'are you coming with us'],
  'z otwartą buzią': ['с открытым ртом', 'with your mouth open'],
  zapowiedział: ['объявил', 'announced'],
  zaskoczyło: ['удивило', 'surprised'],
  'zdjęcia z wakacji': ['фотографии с отдыха', 'my holiday photos'],
  zdjęcie: ['фотография', 'a photo'],
  zdjęć: ['фотографий', 'photos'],
};
