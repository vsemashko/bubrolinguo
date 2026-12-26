import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Dzejson wants to cut Karolina’s hair, and no hour of the week suits them both. */
export const debut: Debut = {
  title: ['Стрижка в полночь', 'A haircut at midnight'],
  goal: [
    'Объясни, почему время не подходит: dopiero, jeszcze, już.',
    'Explain why a time doesn’t suit you: dopiero, jeszcze, już.',
  ],
  listening: { first: [2, 7], again: [1, 9] },
  tasks: [
    meaning(
      'Kiedy Karolina będzie w domu?',
      {
        lines: [
          ['dzejson', 'Siema! Przyjdę jutro o siódmej wieczorem i cię ostrzygę!'],
          ['karolina', 'O siódmej jeszcze mnie nie będzie.'],
        ],
      },
      'jeszcze',
      ['Przed siódmą.', 'Po siódmej.', 'Dokładnie o siódmej.'],
      1,
      [
        'В семь она в пути. Но куда – домой или из дома?',
        'At seven she’s on her way. But is it to her flat, or away from it?',
      ],
      [
        'Jeszcze mnie nie będzie – «меня ещё не будет»: Каролина вернётся позже. Już mnie nie będzie значило бы, что она к семи уйдёт.',
        'Jeszcze mnie nie będzie: she won’t be back yet. Już mnie nie będzie would mean that she’ll have left by then.',
      ]
    ),
    meaning(
      'Sobota rano. Kto chciałby dłużej pospać?',
      {
        lines: [
          ['dzejson', 'Wstawaj, jest już dziewiąta!'],
          ['karolina', 'Daj spokój, jest dopiero dziewiąta!'],
        ],
      },
      'dopiero',
      ['Karolina', 'Dzejson', 'Oboje'],
      0,
      [
        'Время одно и то же. Кому кажется, что ещё рано?',
        'It’s the same hour for both. Which of them thinks it’s early?',
      ],
      [
        'Часы одни, а чувства разные. Już dziewiąta – «уже девять, так поздно», dopiero dziewiąta – «всего девять, такая рань».',
        'One clock, two moods. Już dziewiąta means nine already, how late! Dopiero dziewiąta means only nine, how early!',
      ]
    ),
    tiles(
      ['Я заканчиваю работу только в пять.', 'I don’t finish work until five.'],
      [
        'Kończę pracę dopiero o piątej.',
        'Pracę kończę dopiero o piątej.',
        'Dopiero o piątej kończę pracę.',
        'Kończę dopiero o piątej pracę.',
        'O piątej dopiero kończę pracę.',
      ],
      'tylko piąta w',
      [
        '«Только» здесь значит «не раньше». Для этого в польском есть особое слово.',
        '“Not until” is a single word in Polish, and there’s no “not” in it.',
      ],
      [
        'Dopiero o piątej – «не раньше пяти». Tylko o piątej – «ровно в пять и ни в какое другое время».',
        'Dopiero o piątej: not before five. Tylko o piątej: at five and at no other time.',
      ]
    ),
    scene(
      'Czy umówią się na środę?',
      {
        lines: [
          ['dzejson', 'W środę mogę tylko o czwartej.'],
          ['karolina', 'A ja dopiero o piątej.'],
        ],
      },
      ['Tak, na czwartą.', 'Tak, na wpół do piątej.', 'Nie, to się nie uda.'],
      2,
      [
        'Кто не может раньше, а кто – ни раньше, ни позже?',
        'One of them can’t come earlier. The other can’t come earlier or later.',
      ],
      [
        'У Джейсона одно-единственное время (tylko), а Каролина раньше пяти не может (dopiero). Волосы тем временем растут.',
        'Dzejson has one slot and no other (tylko), and Karolina can’t make it before five (dopiero). Meanwhile, the hair keeps growing.',
      ]
    ),
    match(
      [
        ['jeszcze nie', 'ещё нет', 'not yet'],
        ['już nie', 'больше нет', 'no longer'],
        ['dopiero jutro', 'завтра, не раньше', 'not until tomorrow'],
        ['już jutro', 'уже завтра', 'as soon as tomorrow'],
        ['jeszcze dziś', 'сегодня же', 'before today is over'],
      ],
      [
        'Dopiero отодвигает время, już приближает.',
        'Dopiero puts things off, już brings them closer.',
      ],
      [
        'Jeszcze nie – дело впереди, już nie – дело позади. Кто обещает jeszcze dziś, тот успеет до полуночи.',
        'Jeszcze nie: it’s still to come. Już nie: it’s over. Whoever promises jeszcze dziś has until midnight.',
      ]
    ),
    tiles(
      ['В семь меня уже не будет дома.', 'By seven I’ll have left home.'],
      [
        'O siódmej już mnie nie będzie w domu.',
        'O siódmej mnie już nie będzie w domu.',
        'O siódmej nie będzie mnie już w domu.',
        'O siódmej już nie będzie mnie w domu.',
        'O siódmej już mnie w domu nie będzie.',
        'O siódmej mnie już w domu nie będzie.',
        'O siódmej w domu już mnie nie będzie.',
        'O siódmej w domu mnie już nie będzie.',
        'O siódmej nie będzie już mnie w domu.',
        'Już mnie nie będzie w domu o siódmej.',
        'Mnie już nie będzie w domu o siódmej.',
        'Nie będzie mnie już w domu o siódmej.',
        'Już nie będzie mnie w domu o siódmej.',
        'W domu już mnie nie będzie o siódmej.',
      ],
      'jeszcze ja będę',
      [
        'По-польски, как и по-русски: нет кого?',
        'Polish says “there won’t be me”, so the verb isn’t in the first person.',
      ],
      [
        'Już mnie nie będzie – уйду до семи. Jeszcze mnie nie będzie – вернусь после семи. Одно слово, а Джейсон стоит перед закрытой дверью.',
        'Już mnie nie będzie: I’ll be gone. Jeszcze mnie nie będzie: I won’t be back yet. One small word, and Dzejson is standing at a locked door.',
      ]
    ),
    scene(
      'Dzejson dzwoni o północy. Kogo obudził?',
      {
        lines: [
          ['dzejson', 'Śpicie? Znalazłem termin!'],
          ['karolina', 'Teraz już nie śpię.'],
          ['teodor', 'A ja jeszcze nie śpię.'],
        ],
      },
      ['Karolinę', 'Teodora', 'Nikogo'],
      0,
      [
        'Не спят оба. Но у кого сон закончился, а у кого и не начинался?',
        'They’re both awake. But whose sleep is over, and whose hasn’t begun?',
      ],
      [
        'Już nie śpię – «больше не сплю», jeszcze nie śpię – «ещё не сплю». Одно слово решает, кто завтра не поздоровается с Джейсоном.',
        'Już nie śpię: not any more. Jeszcze nie śpię: not yet. One word tells you who won’t be saying hello to Dzejson tomorrow.',
      ]
    ),
    reply(
      ['Откажись: в четыре ты ещё на работе.', 'Say no: at four you’re still at work.'],
      [['dzejson', 'To może ty? O czwartej mam wolny fotel!']],
      [
        'O czwartej jestem jeszcze w pracy.',
        'O czwartej jeszcze jestem w pracy.',
        'O czwartej będę jeszcze w pracy.',
        'O czwartej jeszcze będę w pracy.',
        'Jestem jeszcze w pracy o czwartej.',
        'Jeszcze jestem w pracy o czwartej.',
        'Będę jeszcze w pracy o czwartej.',
        'Jeszcze będę w pracy o czwartej.',
        'Jestem jeszcze w pracy.',
        'Jeszcze jestem w pracy.',
        'Będę jeszcze w pracy.',
        'Jeszcze będę w pracy.',
        'Nie mogę, o czwartej jestem jeszcze w pracy.',
        'Nie mogę, jestem jeszcze w pracy.',
        'Niestety o czwartej jestem jeszcze w pracy.',
        'O szesnastej jestem jeszcze w pracy.',
      ],
      ['«На работе» по-польски – не na, а w.', '“At work” is w pracy: Poles are in it, not at it.'],
      [
        'Jestem jeszcze w pracy – готовая причина для отказа. Час подставь любой.',
        'Jestem jeszcze w pracy is a reason that always works. Put any hour in front of it.',
      ]
    ),
    scene(
      'Co będzie dalej?',
      {
        lines: [
          ['narrator', 'Umówili się wreszcie na ósmą. Jest ósma.'],
          ['dzejson', 'Halo? Dopiero wychodzę z domu!'],
        ],
      },
      ['Dzejson będzie punktualnie.', 'Dzejson się spóźni.', 'Dzejson już nie przyjdzie.'],
      1,
      ['Он выходит раньше, чем нужно, или позже?', 'Is he leaving in good time, or a bit late?'],
      [
        'Dopiero wychodzę – «только сейчас выхожу», хотя пора уже стоять под дверью с ножницами. Каролина успеет поужинать.',
        'Dopiero wychodzę: he’s only just leaving, when he should be at the door with his scissors. Karolina has time for dinner.',
      ]
    ),
    write(
      [
        'Откажись и объясни, почему время не подходит. Возьми хотя бы два слова: dopiero, jeszcze, już.',
        'Say no and explain why. Use at least two of these: dopiero, jeszcze, już.',
      ],
      'Niestety jutro mi nie pasuje, w tych godzinach jestem jeszcze w pracy. Wracam dopiero o szóstej.',
      'Refuses the time politely and gives a reason with at least two of the words dopiero, jeszcze, już.',
      [
        'Начни с Niestety. Потом скажи, где ты в это время или когда возвращаешься.',
        'Start with Niestety. Then say where you are at that time, or when you get back.',
      ],
      [
        'Хороший отказ – это причина и своё время: jestem jeszcze…, wracam dopiero o…',
        'A good refusal has a reason and an hour of your own: jestem jeszcze…, wracam dopiero o…',
      ],
      [['dzejson', 'Dziś cię nie ostrzygę, nie zdążę! To może jutro, między ósmą a szesnastą?']]
    ),
  ],
};

export const words: Words = {
  chciałby: ['хотел бы', 'would like'],
  'daj spokój': ['перестань', 'give me a break'],
  kogo: ['кого', 'who'],
  obudził: ['разбудил', 'woke up'],
  ostrzygę: ['подстригу', 'I’ll cut (somebody’s) hair'],
  pospać: ['поспать', 'to sleep a bit'],
  szesnastą: ['шестнадцатью', 'four p.m.'],
  umówili: ['договорились', 'arranged'],
  umówią: ['договорятся', 'will arrange'],
  wstawaj: ['вставай', 'get up'],
  zdążę: ['успею', 'I’ll make it'],
  znalazłem: ['я нашёл', 'I’ve found'],
  śpicie: ['вы спите', 'you’re asleep'],
};
