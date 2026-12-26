import type { Words } from '../../../concert/words.ts';
import { match, meaning, next, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Karolina and Dzejson get a speeding ticket on the way to the airport and argue about who pays. */
export const debut: Debut = {
  title: ['Штраф на двоих', 'A ticket for two'],
  goal: [
    'Поспорь о деньгах спокойно: приведи довод, скажи, кто что должен, и договорись.',
    'Argue about money calmly: give a reason, say who should pay, and settle it.',
  ],
  listening: { first: [1, 6], again: [3, 9] },
  tasks: [
    meaning(
      'Co wynika ze słów Karoliny?',
      {
        lines: [
          [
            'narrator',
            'Dzejson i Karolina jechali na lotnisko. Dostali mandat: czterysta złotych.',
          ],
          ['karolina', 'Skoro prowadziłeś, to płacisz!'],
        ],
      },
      'skoro',
      [
        'Płacą po połowie, bo jechali razem.',
        'Dzejson płaci, bo prowadził.',
        'Karolina płaci, bo prowadziła.',
      ],
      1,
      [
        'Какой довод Каролина приводит после skoro? Вспомни, к кому она обращается.',
        'What reason does Karolina give after skoro? Think about who she’s talking to.',
      ],
      [
        'Skoro вводит довод, а to – вывод. По словам Каролины, раз за рулём был Джейсон, ему и платить.',
        'Skoro prowadziłeś, to płacisz means “since you were driving, you pay”. Skoro gives the reason and to introduces Karolina’s conclusion.',
      ]
    ),
    next(
      [
        ['narrator', 'Dzejson dostał mandat za szybką jazdę. Karolina jechała razem z nim.'],
        ['karolina', 'Dzejson, masz coś na swoją obronę?'],
      ],
      'dzejson',
      [
        'Skoro krzyczałaś „Szybciej!”, to zapłać połowę.',
        'Skoro krzyczałaś „Szybciej!”, to zapłacę sam.',
        'Skoro krzyczałaś „Szybciej!”, to nie płać nic.',
      ],
      0,
      [
        'Джейсон защищается. Какой вывод ему выгоден?',
        'Dzejson is defending himself. Which conclusion suits him?',
      ],
      [
        'Skoro помогает ответить доводом на довод: берёшь факт и делаешь из него свой вывод.',
        'Skoro lets you answer one argument with another: take a fact and draw your own conclusion.',
      ]
    ),
    tiles(
      ['Раз мы ехали вместе, то платим вместе.', 'Since we drove together, we pay together.'],
      [
        'Skoro jechaliśmy razem, to płacimy razem.',
        'Skoro razem jechaliśmy, to razem płacimy.',
        'Skoro jechaliśmy razem, to razem płacimy.',
        'Skoro razem jechaliśmy, to płacimy razem.',
        'Skoro jechaliśmy razem, płacimy razem.',
        'Skoro razem jechaliśmy, razem płacimy.',
        'Skoro jechaliśmy razem, razem płacimy.',
        'Skoro razem jechaliśmy, płacimy razem.',
        'Płacimy razem, skoro jechaliśmy razem.',
        'Płacimy razem, skoro razem jechaliśmy.',
        'Razem płacimy, skoro razem jechaliśmy.',
        'Razem płacimy, skoro jechaliśmy razem.',
        'To płacimy razem, skoro jechaliśmy razem.',
        'To razem płacimy, skoro razem jechaliśmy.',
      ],
      'raz wkrótce jechali',
      [
        '«Раз» здесь – не число, а «если уж так вышло».',
        '“Since” isn’t about time here. It’s about a fact.',
      ],
      [
        '«Раз…, то…» – это skoro…, to… Польское raz – «один раз» или «однажды».',
        'Since…, (then)…: skoro…, to… The second word can be left out in both languages.',
      ]
    ),
    scene(
      'Kto komu ma oddać pieniądze?',
      {
        lines: [
          ['bociana', 'Kochani, cisza! Ja was rozsądzę.'],
          ['bociana', 'Powinnaś oddać mu dwieście złotych.'],
        ],
      },
      ['Karolina Dzejsonowi', 'Dzejson Karolinie', 'Oboje Bocianie'],
      0,
      [
        'Посмотри на окончание -aś: к кому обращается Бочана?',
        'Look at the ending -aś. Who is Bociana talking to?',
      ],
      [
        'Powinnaś говорят женщине, powinieneś – мужчине, а о себе женщина скажет powinnam. Кто кому, видно по окончанию и по слову mu – «ему».',
        'Powinnaś is said to a woman and powinieneś to a man. The ending and the little word mu, “to him”, tell you who owes whom.',
      ]
    ),
    match(
      [
        ['skoro', 'раз уж', 'since, seeing that'],
        ['wkrótce', 'скоро', 'soon'],
        ['dogadać się', 'договориться', 'to come to terms'],
        ['domyślić się', 'догадаться', 'to guess, to work it out'],
        ['po połowie', 'пополам', 'fifty-fifty'],
      ],
      [
        'Два слова только притворяются русскими: skoro и dogadać się.',
        'Dogadać się takes two people. Domyślić się takes only one.',
      ],
      [
        'Dogadać się – не «догадаться», а «договориться». Запомни порядок: сначала domyślić się, в чём дело, потом dogadać się.',
        'Remember the order: first domyślić się, work out what it’s about, then dogadać się, come to terms.',
      ]
    ),
    meaning(
      'Co Dzejson myśli o tym, jak jechał?',
      {
        lines: [
          ['dzejson', 'I co, zdążyłaś? Jechałem tak szybko, że…'],
          ['bociana', 'A mój samolot i tak miał dwie godziny opóźnienia…'],
          ['dzejson', 'Co?! To powinienem był jechać wolniej!'],
        ],
      },
      'powinienem był',
      [
        'Powinien był wyjechać wcześniej.',
        'Powinien był wybrać inną trasę.',
        'Powinien był zwolnić.',
      ],
      2,
      [
        'О чём Джейсон жалеет, когда узнаёт о задержке самолёта? Слушай, что идёт после powinienem był.',
        'What does Dzejson regret when he hears about the flight delay? Listen for the words after powinienem był.',
      ],
      [
        'Powinienem był jechać wolniej значит «мне надо было ехать медленнее». Узнав о задержке самолёта, Джейсон жалеет, что спешил.',
        'Powinienem był jechać wolniej means “I should have driven more slowly”. Now that he knows about the flight delay, Dzejson regrets rushing.',
      ]
    ),
    tiles(
      ['Мы не должны ссориться из-за денег.', 'We shouldn’t argue about money.'],
      [
        'Nie powinniśmy się kłócić o pieniądze.',
        'Nie powinniśmy kłócić się o pieniądze.',
        'Nie powinniśmy się o pieniądze kłócić.',
        'Nie powinniśmy o pieniądze się kłócić.',
        'O pieniądze nie powinniśmy się kłócić.',
        'O pieniądze nie powinniśmy kłócić się.',
        'O pieniądze się nie powinniśmy kłócić.',
      ],
      'pieniędzy powinni z',
      [
        'По-польски ссорятся «о что»: предлог o и винительный падеж.',
        'In Polish you argue o something, with the accusative.',
      ],
      [
        'Kłócić się o pieniądze – «ссориться из-за денег». Powinniśmy мягче, чем musimy, и в споре звучит спокойнее.',
        'Kłócić się o pieniądze: to argue about money. Powinniśmy is softer than musimy, which helps in an argument.',
      ]
    ),
    reply(
      ['Предложи заплатить пополам.', 'Suggest splitting it down the middle.'],
      [['karolina', 'Dobrze, już się nie kłócę. To co proponujesz?']],
      [
        'Zapłaćmy po połowie.',
        'Płaćmy po połowie.',
        'Płacimy po połowie.',
        'Zapłacimy po połowie.',
        'Podzielmy się po połowie.',
        'Podzielmy to po połowie.',
        'Podzielmy to na pół.',
        'Może zapłacimy po połowie?',
        'Może zapłaćmy po połowie.',
        'Zapłaćmy to po połowie.',
        'Zapłaćmy pół na pół.',
        'Płacimy pół na pół.',
        'Może po połowie?',
        'Po połowie.',
      ],
      [
        '«Давай заплатим» – одно слово, оно кончается на -my.',
        '“Let’s pay” is one word, and it ends in -my.',
      ],
      [
        'Po połowie – «пополам», каждому по двести. Разговорный вариант – pół na pół.',
        'Po połowie: two hundred each. Pół na pół says the same, only more casually.',
      ]
    ),
    scene(
      'Co zrobili Karolina i Dzejson?',
      {
        lines: [
          ['bociana', 'I jak? Mam śpiewać coś smutnego?'],
          ['karolina', 'Nie trzeba. Dogadaliśmy się!'],
        ],
      },
      ['Domyślili się, kto zawinił.', 'Doszli do porozumienia.', 'Przestali ze sobą rozmawiać.'],
      1,
      [
        'Вспомни пару: dogadać się и domyślić się.',
        'Think of the two verbs: dogadać się and domyślić się.',
      ],
      [
        'Dogadać się – договориться так, чтобы устроило обоих. Книжный вариант – dojść do porozumienia. Штраф, правда, меньше не стал.',
        'Dogadać się is to agree on something that suits both. In writing it’s dojść do porozumienia. The fine, sadly, is still the same.',
      ]
    ),
    write(
      [
        'Возрази спокойно: приведи довод со skoro…, to… и предложи честный вариант.',
        'Disagree calmly: give a reason with skoro…, to… and suggest something fair.',
      ],
      'Skoro suszysz włosy dwanaście godzin dziennie, to powinieneś zapłacić trochę więcej. Na pewno się dogadamy.',
      'Disagrees politely, gives a reason with skoro and suggests a fair way to split the bill.',
      [
        'Факт после skoro, вывод после to. В выводе пригодится powinieneś.',
        'The fact goes after skoro, the conclusion after to. Powinieneś will help.',
      ],
      [
        'Факт, вывод и готовность договориться – и это уже не ссора. Dogadamy się в конце снимает напряжение.',
        'A fact, a conclusion and the will to agree: that’s no longer a quarrel. Dogadamy się at the end takes the heat out.',
      ],
      [
        [
          'dzejson',
          'Suszę klientom włosy dwanaście godzin dziennie. Rachunek za prąd po połowie, jak zawsze?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  jechał: ['ехал', 'was driving'],
  jechałem: ['ехал', 'travelled'],
  zdążyłaś: ['ты успела', 'you made it in time'],
  czterysta: ['четыреста', 'four hundred'],
  dostali: ['получили', 'got'],
  dwieście: ['двести', 'two hundred'],
  jechali: ['ехали', 'were driving'],
  klientom: ['клиентам', 'for my customers'],
  krzyczałaś: ['ты кричала', 'you were shouting'],
  kłócę: ['ссорюсь', 'I’m arguing'],
  mandat: ['штраф', 'a ticket, a fine'],
  obronę: ['защиту', 'defence'],
  oddać: ['отдать, вернуть', 'to give back'],
  powinnaś: ['тебе следует', 'you should'],
  proponujesz: ['ты предлагаешь', 'you suggest'],
  prowadziłeś: ['ты был за рулём', 'you were driving'],
  rozsądzę: ['рассужу', 'I’ll settle it'],
  smutnego: ['грустного', 'sad'],
  suszę: ['сушу', 'I dry'],
  słów: ['слов', 'words'],
  wolniej: ['медленнее', 'more slowly'],
  wynika: ['следует', 'follows'],
  zapłać: ['заплати', 'pay'],
};
