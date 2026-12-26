import type { Words } from '../../../concert/words.ts';
import { meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

const letter =
  'Szanowna Pani Szarlotko, dziękuję, że zajmie się Pani moim mieszkaniem. Zanim Pani wejdzie, proszę na wszelki wypadek zapukać: mnie nie będzie, ale książki nie lubią niespodzianek. Kwiaty proszę podlać, natomiast książki wystarczy pozdrowić. Jeśli będzie padać, proszę podstawić wiadro pod okno, ponieważ dach trochę cieknie. Zanim Pani wyjdzie, proszę zakręcić wodę, żebyśmy nie zalali pani Bociany. Herbatniki stoją za Szekspirem. Z wyrazami szacunku, Żubrowski';

/** Szarlotka looks after the professor’s flat for one day, and Bociana’s grand piano gets wet. */
export const debut: Debut = {
  title: ['Профессор уехал на один день', 'The professor’s day out'],
  goal: [
    'Пойми записку с просьбами, предупреди о воде и успокой хозяина.',
    'Follow a note full of requests, warn about water and calm the owner down.',
  ],
  listening: { first: [2, 9], again: [4, 7] },
  tasks: [
    meaning(
      'Jaki błąd popełniła Szarlotka?',
      {
        lines: [
          ['narrator', 'Szarlotka ma podlać kwiaty, kiedy profesor wyjedzie. Otwiera drzwi.'],
          ['professor', 'Dzień dobry, pani Szarlotko. Przyszła pani, zanim wyjechałem.'],
        ],
      },
      'zanim',
      ['Przyszła za wcześnie.', 'Przyszła za późno.', 'Pomyliła mieszkania.'],
      0,
      [
        'Что было раньше: её приход или его отъезд?',
        'Which came first: her visit or his departure?',
      ],
      [
        'Zanim wyjechałem – «прежде чем я уехал». Профессор ещё в тапках, а Шарлотка уже с лейкой.',
        'Zanim wyjechałem: before I’d left. The professor is still in his slippers, and there’s Szarlotka with a watering can.',
      ]
    ),
    meaning(
      'Co się dzieje w mieszkaniu profesora?',
      {
        lines: [
          ['bociana', 'Halo, Szarlotko! Cieknie mi z sufitu prosto na fortepian!'],
          [
            'szarlotka',
            'Ojej! Jestem u profesora. Poszłam szukać herbatników, zanim zakręciłam wodę!',
          ],
        ],
      },
      'zanim zakręciłam',
      ['Woda jest już zakręcona.', 'Ktoś naprawia tam sufit.', 'Woda ciągle leci z kranu.'],
      2,
      [
        'Она ушла за печеньем. А до крана руки дошли?',
        'She went off to look for biscuits. Had she dealt with the tap by then?',
      ],
      [
        'Poszłam, zanim zakręciłam: сначала печенье, а кран так и остался открытым. Cieknie z sufitu – «течёт с потолка».',
        'Poszłam, zanim zakręciłam: she went before she’d turned it off, so it’s still running. Cieknie z sufitu: the ceiling is leaking.',
      ]
    ),
    tiles(
      [
        'Прежде чем звонить профессору, закрой кран!',
        'Before you call the professor, turn the tap off!',
      ],
      [
        'Zanim zadzwonisz do profesora, zakręć kran!',
        'Zanim do profesora zadzwonisz, zakręć kran!',
        'Zanim zadzwonisz do profesora, kran zakręć!',
        'Zakręć kran, zanim zadzwonisz do profesora!',
        'Zakręć kran, zanim do profesora zadzwonisz!',
        'Kran zakręć, zanim zadzwonisz do profesora!',
      ],
      'dzwonić profesorowi odkręć',
      [
        'Кто позвонит? И по-польски звонят не «кому», а…',
        'You’ll call him once. And in Polish you call “to” somebody.',
      ],
      [
        'Zanim zadzwonisz, а не инфинитив. И dzwonić do kogo: do profesora, хотя по-русски – «профессору».',
        'Zanim zadzwonisz: one call, so it’s perfective. And it’s dzwonić do, with the genitive: do profesora.',
      ]
    ),
    scene(
      'Jaki tytuł najlepiej pasuje do tego listu?',
      { context: letter },
      ['Zaproszenie na herbatę', 'Skarga na sąsiadkę', 'Opieka nad mieszkaniem'],
      2,
      [
        'Почти в каждом предложении есть proszę. О чём все эти просьбы?',
        'There’s a proszę in nearly every sentence. What are all these requests about?',
      ],
      [
        'Цветы, ведро, вода: профессор просит присмотреть за квартирой. Opieka nad – «забота о», «присмотр за».',
        'Flowers, a bucket, the water: he’s asking her to look after his flat. Opieka nad is “care of”.',
      ]
    ),
    scene(
      'Do czego potrzebne jest wiadro?',
      { context: letter },
      ['Do podlewania kwiatów.', 'Do łapania deszczu.', 'Do mycia okien.'],
      1,
      [
        'Найди ponieważ: после него идёт причина.',
        'Find ponieważ. The reason comes right after it.',
      ],
      [
        'Ponieważ dach trochę cieknie: крыша протекает, и в дождь под окном нужно ведро. Ponieważ – то же bo, но для писем.',
        'Ponieważ dach trochę cieknie: the roof leaks, so when it rains the bucket goes under the window. Ponieważ is bo in its Sunday best.',
      ]
    ),
    reply(
      [
        'Профессор звонит узнать, как дела. Успокой его: вода уже перекрыта.',
        'The professor is on the phone, and he’s worried. Calm him down: the water is off already.',
      ],
      [['professor', 'Dobry wieczór, tu Żubrowski. Mam złe przeczucie. Czy u mnie jest sucho?']],
      [
        '',
        'Tak, ',
        'Spokojnie, ',
        'Proszę się nie martwić, ',
        'Wszystko w porządku, ',
        'Panie profesorze, ',
        'Proszę się nie martwić, panie profesorze, ',
      ].flatMap((calm) =>
        [
          'woda jest już zakręcona',
          'woda już jest zakręcona',
          'już zakręciłem wodę',
          'już zakręciłam wodę',
          'zakręciłem już wodę',
          'zakręciłam już wodę',
          'wodę już zakręciłem',
          'wodę już zakręciłam',
          'już zakręciliśmy wodę',
          'już zakręciłyśmy wodę',
          'zakręciliśmy już wodę',
          'zakręciłyśmy już wodę',
          'woda została już zakręcona',
          'kran jest już zakręcony',
          'kran już jest zakręcony',
        ].map((off) => (calm ? calm + off : off[0].toLocaleUpperCase('pl') + off.slice(1)) + '.')
      ),
      [
        'Глагол – zakręcić. Можно сказать про воду: «она уже…», а можно про себя.',
        'Use zakręcić. Either the water is…, or you have already…',
      ],
      [
        'Woda jest już zakręcona, а о себе – już zakręciłem или zakręciłam wodę. Про рояль он пока не спрашивал.',
        'Woda jest już zakręcona, or już zakręciłem (zakręciłam) wodę. He hasn’t asked about the piano. Yet.',
      ]
    ),
    meaning(
      'Czego chce Bociana?',
      {
        lines: [
          [
            'bociana',
            'Szarlotko, odkręć tę wodę jeszcze raz! Krople, które spadały na fortepian, grały walca. Nigdy nie miałam tak punktualnego pianisty!',
          ],
        ],
      },
      'odkręć tę wodę',
      ['Żeby znowu kapało.', 'Żeby z kranu nic nie leciało.', 'Żeby przyszedł prawdziwy pianista.'],
      0,
      [
        'Od- или za-? От этой приставки зависит весь концерт.',
        'Od- or za-? The whole concert hangs on it.',
      ],
      [
        'Odkręć – «открой», а не «закрой». Час назад Бочана жаловалась, но капли попали в ритм.',
        'Odkręć is “turn it on”. An hour ago she was complaining, but the drops did keep excellent time.',
      ]
    ),
    tiles(
      [
        'Шарлотка успела всё вытереть, прежде чем вернулся профессор.',
        'Szarlotka managed to wipe everything up before the professor got back.',
      ],
      [
        'Szarlotka zdążyła wszystko wytrzeć, zanim wrócił profesor.',
        'Szarlotka zdążyła wszystko wytrzeć, zanim profesor wrócił.',
        'Szarlotka zdążyła wytrzeć wszystko, zanim wrócił profesor.',
        'Szarlotka zdążyła wytrzeć wszystko, zanim profesor wrócił.',
        'Szarlotka wszystko zdążyła wytrzeć, zanim wrócił profesor.',
        'Szarlotka wszystko zdążyła wytrzeć, zanim profesor wrócił.',
        'Wszystko zdążyła Szarlotka wytrzeć, zanim wrócił profesor.',
        'Zdążyła Szarlotka wszystko wytrzeć, zanim wrócił profesor.',
        'Zanim wrócił profesor, Szarlotka zdążyła wszystko wytrzeć.',
        'Zanim profesor wrócił, Szarlotka zdążyła wszystko wytrzeć.',
        'Zanim wrócił profesor, Szarlotka zdążyła wytrzeć wszystko.',
        'Zanim profesor wrócił, Szarlotka zdążyła wytrzeć wszystko.',
        'Zanim wrócił profesor, Szarlotka wszystko zdążyła wytrzeć.',
        'Zanim profesor wrócił, Szarlotka wszystko zdążyła wytrzeć.',
      ],
      'wytarła wracał nie',
      [
        'Профессор вернулся один раз, а «успела» требует ещё одного глагола.',
        '“Managed to” is a single verb here, and it needs an infinitive.',
      ],
      [
        'Zdążyła + инфинитив: zdążyła wytrzeć. Zanim wrócił – совершенный вид: вернулся один раз, и пол к тому времени был сухой.',
        'Zdążyć plus an infinitive is to manage something in time. Zanim wrócił is perfective: he came back once, to a dry floor.',
      ]
    ),
    meaning(
      'Dlaczego profesor puka do własnego mieszkania?',
      {
        lines: [
          ['narrator', 'Wieczorem ktoś puka do drzwi. Szarlotka otwiera.'],
          [
            'professor',
            'Dobry wieczór. Wiem, że to moje mieszkanie, ale na wszelki wypadek zapukałem.',
          ],
        ],
      },
      'na wszelki wypadek',
      ['Miał po drodze wypadek.', 'Nie chciał nikomu przeszkodzić.', 'Zostawił klucze w pociągu.'],
      1,
      [
        'Профессор и в чужой, и в своей квартире очень вежлив.',
        'He’s a very polite man, even at his own front door.',
      ],
      [
        'Na wszelki wypadek – «на всякий случай»: вдруг внутри кто-то занят. Ничего не стряслось, ключи при нём.',
        'Na wszelki wypadek: just in case somebody was busy inside. There’s been no accident, and the keys are in his pocket.',
      ]
    ),
    write(
      [
        'Объясни Шарлотке, что делать в твоей квартире. Возьми хотя бы два выражения: zanim, zakręcić, na wszelki wypadek, zalać.',
        'Tell Szarlotka what to do in your flat. Use at least two of these: zanim, zakręcić, na wszelki wypadek, zalać.',
      ],
      'Zanim wyjdziesz, zakręć wodę, żebyśmy nie zalali sąsiadów. A na wszelki wypadek zapisz numer do mojej siostry.',
      'Gives Szarlotka clear instructions for looking after the learner’s flat, with at least two of the expressions zanim, zakręcić, na wszelki wypadek, zalać.',
      [
        'Представь её с лейкой у твоего крана. Что она должна сделать, прежде чем уйти?',
        'Picture her with a watering can at your tap. What must she do before she leaves?',
      ],
      [
        'Главное вперёд: zanim wyjdziesz, zakręć wodę. Причину добавит żeby: żebyśmy nie zalali sąsiadów.',
        'The main thing first: zanim wyjdziesz, zakręć wodę. Then the reason with żeby: żebyśmy nie zalali sąsiadów.',
      ],
      [
        [
          'szarlotka',
          'Słyszałam, że jedziesz na urlop! To ja zajmę się twoim mieszkaniem. Tylko powiedz, o czym mam pamiętać!',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  błąd: ['ошибку', 'mistake'],
  'grały walca': ['играли вальс', 'were playing a waltz'],
  herbatniki: ['печенье', 'the biscuits'],
  herbatników: ['печенье', 'the biscuits'],
  'jedziesz na urlop': ['ты едешь в отпуск', 'you’re going on holiday'],
  krople: ['капли', 'the drops'],
  'ma podlać': ['должна полить', 'is supposed to water'],
  'mnie nie będzie': ['меня не будет', 'I won’t be there'],
  'moim mieszkaniem': ['моей квартирой', 'my flat'],
  'nigdy nie miałam': ['у меня никогда не было', 'I’ve never had'],
  'o czym mam pamiętać': ['о чём мне не забыть', 'what should I remember'],
  'odkręć tę wodę': ['открой эту воду', 'turn that water on'],
  'pani bociany': ['пани Бочану', 'Bociana'],
  'pani wejdzie': ['вы войдёте', 'you go in'],
  'pani wyjdzie': ['вы выйдете', 'you leave'],
  podlać: ['полить', 'to water'],
  podstawić: ['подставить', 'to put underneath'],
  poszłam: ['я пошла', 'I went'],
  potrzebne: ['нужно', 'needed'],
  przeczucie: ['предчувствие', 'feeling'],
  'przyszła pani': ['вы пришли', 'you came'],
  spadały: ['падали', 'were falling'],
  'tak punktualnego pianisty': ['такого пунктуального пианиста', 'such a punctual pianist'],
  'to ja zajmę się': ['тогда я присмотрю', 'then I’ll look after'],
  'to moje mieszkanie': ['это моя квартира', 'this is my flat'],
  'twoim mieszkaniem': ['твоей квартирой', 'your flat'],
  tytuł: ['заголовок', 'title'],
  wyjechałem: ['я уехал', 'I left'],
  wyjedzie: ['уедет', 'leaves'],
  'wystarczy pozdrowić': ['достаточно поприветствовать', 'just need a hello'],
  'własnego mieszkania': ['своей квартиры', 'his own flat'],
  'za szekspirem': ['за Шекспиром', 'behind Shakespeare'],
  'zajmie się pani': ['вы присмотрите', 'you’ll look after'],
  zakręcić: ['закрыть, перекрыть', 'to turn off'],
  zapukałem: ['я постучал', 'I knocked'],
  złe: ['плохое', 'a bad'],
};
