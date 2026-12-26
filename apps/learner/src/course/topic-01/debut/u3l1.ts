import type { Words } from '../../../concert/words.ts';
import { match, meaning, next, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Karolina writes a message without Polish marks. Szarlotka brings doughnuts instead of parcels. */
export const debut: Debut = {
  title: ['Посылки или пончики?', 'Parcels or doughnuts?'],
  goal: [
    'Уточни, что человек имеет в виду, и распутай недоразумение.',
    'Find out what somebody means and clear up a misunderstanding.',
  ],
  listening: { first: [1, 6], again: [8, 10] },
  tasks: [
    meaning(
      'Na co czekała Karolina?',
      {
        lines: [
          ['narrator', 'Szarlotka stawia na biurku dwanaście pączków.'],
          ['karolina', 'Szarlotko, miałam na myśli paczki, a nie pączki!'],
        ],
      },
      'miałam na myśli',
      ['Na coś słodkiego.', 'Na przesyłki.', 'Na jedno i na drugie.'],
      1,
      [
        'Paczka приезжает с курьером, pączek – с вареньем.',
        'A paczka comes with a courier, a pączek comes with jam.',
      ],
      [
        'Mieć na myśli – «иметь в виду». В сообщении не хватило одного хвостика под буквой ą, и вот в офисе праздник.',
        'Mieć na myśli is to mean something. One little tail was missing in her message, and now there’s a party in the office.',
      ]
    ),
    meaning(
      'Co robi Karolina?',
      {
        lines: [
          ['szarlotka', 'Ojej! To o kim mówisz? O Teodorze?'],
          ['karolina', 'Nie, nie. Chodzi mi o kuriera.'],
        ],
      },
      'chodzi mi o',
      ['Idzie po kuriera.', 'Chodzi z kurierem.', 'Mówi, kogo ma na myśli.'],
      2,
      [
        'Сравни: o kuriera, po kuriera, z kurierem. Здесь кто-нибудь куда-нибудь идёт?',
        'Compare: o kuriera, po kuriera, z kurierem. Is anybody going anywhere?',
      ],
      [
        'Chodzi mi o… – «я имею в виду…», дальше винительный падеж. Ходить при этом никому не нужно.',
        'Chodzi mi o… is “I mean…”, followed by the accusative. Nobody has to walk anywhere.',
      ]
    ),
    tiles(
      [
        'Я правильно понимаю, что курьер ждёт внизу?',
        'Do I understand correctly that the courier is waiting downstairs?',
      ],
      [
        'Dobrze rozumiem, że kurier czeka na dole?',
        'Dobrze rozumiem, że kurier na dole czeka?',
        'Dobrze rozumiem, że na dole czeka kurier?',
        'Rozumiem dobrze, że kurier czeka na dole?',
        'Rozumiem dobrze, że na dole czeka kurier?',
      ],
      'co kuriera czekam',
      [
        '«Что» здесь не спрашивает, а соединяет две части.',
        'Here “that” joins two halves. In Polish you can’t leave it out.',
      ],
      [
        'Dobrze rozumiem, że… – быстрый способ проверить себя. «Что» между двумя частями – это że, а co только спрашивает.',
        'Dobrze rozumiem, że… is a quick way to check. Że joins the halves, while co only asks “what”.',
      ]
    ),
    next(
      [
        ['szarlotka', 'Kurier zostawił paczki, ale tylko na parterze.'],
        ['szarlotka', 'I już odjeżdża!'],
      ],
      'karolina',
      ['Czyli wniesie je na górę?', 'Czyli niesiemy je same?', 'Czyli wróci z nimi jutro?'],
      1,
      [
        'После czyli идёт вывод из того, что уже сказано.',
        'Czyli is followed by what you make of the news.',
      ],
      [
        'Czyli – «то есть, значит»: повторяешь мысль своими словами и ждёшь «да» или «нет». На «или» оно только похоже.',
        'Czyli is “so”: you say it again in your own words and wait for a yes or a no.',
      ]
    ),
    match(
      [
        ['mam na myśli', 'я имею в виду', 'I mean'],
        ['o co ci chodzi?', 'ты о чём?', 'what are you getting at?'],
        ['czyli', 'то есть', 'in other words'],
        ['przesłyszałem się', 'я ослышался', 'I misheard'],
        ['nieporozumienie', 'недоразумение', 'a misunderstanding'],
      ],
      [
        'Внутри przesłyszałem się спрятан слух, внутри myśli – мысли.',
        'There’s hearing inside przesłyszałem się and thinking inside myśli.',
      ],
      [
        'O co ci chodzi? спокойным голосом – вопрос, а громким – уже ссора. «Или» по-польски – albo, lub, а в вопросе czy.',
        'O co ci chodzi? is a question when it’s quiet and a quarrel when it’s loud.',
      ]
    ),
    scene(
      'Ile kosztowały pączki?',
      {
        lines: [
          ['teodor', 'Pączki kosztowały piętnaście złotych?'],
          ['szarlotka', 'Nie, pięćdziesiąt.'],
          ['teodor', 'Za jeden?!'],
          ['szarlotka', 'Za wszystkie!'],
          ['teodor', 'Przepraszam, przesłyszałem się.'],
        ],
      },
      ['15 zł', '50 zł', '55 zł'],
      1,
      [
        'Вслушайся в конец числа, которым Шарлотка поправляет Теодора.',
        'Listen to the end of the number Szarlotka uses to correct Teodor.',
      ],
      [
        'Теодор спрашивает про piętnaście (15), а Шарлотка поправляет его – pięćdziesiąt (50). Przesłyszałem się – «я ослышался».',
        'Teodor asks about piętnaście (15), and Szarlotka corrects him to pięćdziesiąt (50). Przesłyszałem się means “I misheard”.',
      ]
    ),
    reply(
      [
        'Пан Рудек на что-то намекает. Вежливо спроси, что он имеет в виду.',
        'Pan Rudek is hinting at something. Ask him politely what he means.',
      ],
      [['rudek', 'Te paczki na schodach… No, wiadomo.']],
      [
        'Co ma pan na myśli?',
        'Co pan ma na myśli?',
        'Co ma pan przez to na myśli?',
        'Co pan ma przez to na myśli?',
        'Co chce pan przez to powiedzieć?',
        'Co pan chce przez to powiedzieć?',
        'Co pan przez to rozumie?',
        'O co panu chodzi?',
        'Przepraszam, co ma pan na myśli?',
        'Przepraszam, co pan ma na myśli?',
        'Przepraszam, o co panu chodzi?',
      ],
      ['К Рудеку обращаются на pan. Начни с Co.', 'It’s pan with Rudek, not ty. Start with Co.'],
      [
        'Co ma pan na myśli? – вежливо и нейтрально. O co panu chodzi? тоже поймут, но это может прозвучать резко.',
        'Co ma pan na myśli? is polite and neutral. O co panu chodzi? works too, but it can sound sharp.',
      ]
    ),
    tiles(
      ['Я о том, что пахнет пончиками.', 'What I mean is that it smells of doughnuts.'],
      [
        'Chodzi mi o to, że pachnie pączkami.',
        'Chodzi mi o to, że pączkami pachnie.',
        'Mi chodzi o to, że pachnie pączkami.',
      ],
      'pączki paczkami chodzę po',
      [
        'Перед целой фразой нужна связка из трёх слов: o to, że.',
        'Before a whole sentence you need three little words: o to, że.',
      ],
      [
        'Chodzi mi o kuriera, но chodzi mi o to, że… Перед целой фразой добавляй to, że. А пан Рудек просто проголодался.',
        'Chodzi mi o kuriera, but chodzi mi o to, że… when a whole sentence follows. And Pan Rudek is simply hungry.',
      ]
    ),
    scene(
      'Co się właściwie stało?',
      {
        lines: [
          ['teodor', 'Kto zamówił dwanaście pączków? Bo ja nie!'],
          ['karolina', 'Nikt. To nieporozumienie: o jeden ogonek za dużo.'],
        ],
      },
      [
        'Jedno słowo zostało źle zrozumiane.',
        'Ktoś nie zapłacił za pączki.',
        'Karolina pokłóciła się z Szarlotką.',
      ],
      0,
      ['Ogonek – хвостик под буквой ą.', 'The ogonek is the little tail under ą.'],
      [
        'Nieporozumienie – «недоразумение»: никто не врал и не ссорился, просто не так поняли. Зато все сыты.',
        'Nieporozumienie: nobody lied and nobody quarrelled. They just got it wrong, and now everyone’s full.',
      ]
    ),
    write(
      [
        'Где и когда – ты не помнишь. Предложи свою догадку: czyli, chodzi ci o… или dobrze rozumiem, że…',
        'You can’t remember where or when. Offer a guess with czyli, chodzi ci o… or dobrze rozumiem, że…',
      ],
      'Chodzi ci o kawiarnię obok biura? Czyli widzimy się o piątej?',
      'Checks the place or the time by offering a guess, with czyli, chodzi ci o or dobrze rozumiem, że.',
      [
        'Назови место или время, а Теодор подтвердит или поправит.',
        'Name a place or an hour, and Teodor will say yes or put you right.',
      ],
      [
        'Не спрашивай просто co?, а предложи свою версию: Chodzi ci o kawiarnię? Czyli o piątej? Так недоразумений меньше.',
        'Don’t just ask co? Offer your version: Chodzi ci o kawiarnię? Czyli o piątej? It saves a lot of doughnuts.',
      ],
      [['teodor', 'To widzimy się tam, gdzie zwykle, o tej samej porze co zwykle!']]
    ),
  ],
};

export const words: Words = {
  biurku: ['письменном столе', 'the desk'],
  je: ['их', 'them'],
  kosztowały: ['стоили', 'cost'],
  kuriera: ['курьера', 'courier'],
  niesiemy: ['несём', 'we’re carrying'],
  no: ['ну', 'well'],
  paczki: ['посылки', 'parcels'],
  piętnaście: ['пятнадцать', 'fifteen'],
  same: ['сами', 'ourselves'],
  stawia: ['ставит', 'puts'],
  te: ['эти', 'these'],
  wiadomo: ['известно', 'you know'],
  zamówił: ['заказал', 'ordered'],
  złotych: ['злотых', 'zlotys'],
};
