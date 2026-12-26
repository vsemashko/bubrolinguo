import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Teodor cannot say no. Karolina teaches him, and he learns it a little too well. */
export const debut: Debut = {
  title: ['Теодор учится отказывать', 'Teodor learns to say no'],
  goal: [
    'Откажись мягко: спасибо, причина и другой день.',
    'Say no gently: thanks, a reason and another day.',
  ],
  listening: { first: [2, 5], again: [3, 9] },
  tasks: [
    meaning(
      'Czego Karolina uczy Teodora?',
      {
        lines: [
          [
            'teodor',
            'W sobotę o dziesiątej naprawiam Dzejsonowi półkę, słucham, jak śpiewa Bociana, i lepię z Szarlotką pierogi.',
          ],
          ['karolina', 'Wszystko naraz? Powtarzaj za mną: „Niestety mam już plany”.'],
        ],
      },
      'mam już plany',
      ['Planowania soboty.', 'Odmawiania.', 'Lepienia pierogów.'],
      1,
      [
        'Кому говорят такую фразу и в ответ на что?',
        'When do people say this, and in answer to what?',
      ],
      [
        'Niestety mam już plany говорят, когда отказывают. Какие планы, уточнять не обязательно, особенно если их нет.',
        'Niestety mam już plany is how you turn something down. Nobody has to hear what the plans are, especially if there aren’t any.',
      ]
    ),
    meaning(
      'Co Teodor daje do zrozumienia Szarlotce?',
      {
        lines: [
          ['szarlotka', 'Teodorze, idziemy na spacer?'],
          ['teodor', 'Może innym razem.'],
          ['narrator', 'Mija pięć minut.'],
          ['szarlotka', 'Już jest inny raz! Idziemy?'],
        ],
      },
      'innym razem',
      ['Teraz raczej nie.', 'Za pięć minut chętnie.', 'Jutro na pewno.'],
      0,
      [
        'Кто в разговоре решил, что пяти минут достаточно?',
        'Who decides that five minutes is long enough to wait?',
      ],
      [
        'Może innym razem – «может, в другой раз». Теодор вежливо отказывается от прогулки сейчас и не назначает нового времени.',
        'Może innym razem means “maybe another time”. Teodor politely declines the walk for now and leaves the timing open.',
      ]
    ),
    tiles(
      [
        'Спасибо, что пришла, но сегодня я никуда не иду.',
        'Thanks for coming, but I’m not going anywhere today.',
      ],
      [
        'Dzięki, że przyszłaś, ale dziś nigdzie nie idę.',
        'Dzięki, że przyszłaś, ale nigdzie dziś nie idę.',
        'Dzięki, że przyszłaś, ale nigdzie nie idę dziś.',
        'Dzięki, że przyszłaś, ale dziś nie idę nigdzie.',
        'Dzięki, że przyszłaś, ale nie idę dziś nigdzie.',
        'Dzięki, że przyszłaś, ale nie idę nigdzie dziś.',
      ],
      'co przyszła nigdy',
      [
        '«Нигде» и «никуда» по-польски – одно слово.',
        'In Polish two negatives go together happily.',
      ],
      [
        'Nigdzie – и «нигде», и «никуда», а nigdy – «никогда». «Спасибо, что…» – dzięki, że…',
        'Dzięki, że przyszłaś: thanks plus a whole verb. “Not anywhere” is nigdzie nie, with both negatives. Nigdy is “never”.',
      ]
    ),
    scene(
      'Którą odpowiedź pochwali Karolina?',
      {
        lines: [
          [
            'karolina',
            'Po pierwsze, podziękuj. Po drugie, podaj powód. Po trzecie, zaproponuj inny dzień.',
          ],
          ['szarlotka', 'Teodorze, w sobotę lepimy pierogi. Przyjdziesz?'],
        ],
      },
      [
        'Niestety mam już plany na całą sobotę. Może w niedzielę?',
        'Dzięki, że o mnie pomyślałaś, ale nie. Może w niedzielę?',
        'Dzięki, że pytasz, ale mam już plany. Może w niedzielę?',
      ],
      2,
      ['Проверь каждый ответ по трём её пунктам.', 'Tick off her three steps in every answer.'],
      [
        'Спасибо, причина, другой день. В одном ответе нет причины, в другом – спасибо.',
        'Thanks, a reason, another day. One answer gives no reason, and one forgets to say thank you.',
      ]
    ),
    meaning(
      'Dlaczego Teodor się uśmiecha?',
      {
        lines: [
          ['szarlotka', 'Naprawdę nie przyjdziesz? Ominie cię lepienie pięciuset pierogów!'],
          ['teodor', 'Wiem. Od rana się uśmiecham.'],
        ],
      },
      'ominie cię',
      ['Nie będzie musiał lepić.', 'Będzie lepił razem z Szarlotką.', 'Dostanie pięćset pierogów.'],
      0,
      [
        'Пятьсот вареников кто-то слепит. Но кто?',
        'Somebody’s going to make five hundred pierogi. But who?',
      ],
      [
        'Ominie cię – «пройдёт мимо тебя». Чаще так говорят с сожалением, но Теодор считает иначе.',
        'Ominie cię: it’ll pass you by. People usually say it with regret. Teodor sees it differently.',
      ]
    ),
    match(
      [
        ['razem', 'вместе', 'together'],
        ['tym razem', 'в этот раз', 'this time'],
        ['innym razem', 'в другой раз', 'another time'],
        ['następnym razem', 'в следующий раз', 'next time'],
        ['jeszcze raz', 'ещё раз', 'once more'],
      ],
      ['Одно razem – совсем не про «раз».', 'One of these has nothing to do with time.'],
      [
        'Без соседа razem – «вместе». После tym, innym, następnym это творительный падеж слова raz, и предлог «в» ему не нужен.',
        'On its own, razem is “together”. After tym, innym or następnym it’s raz, “time”, in the instrumental, with no preposition.',
      ]
    ),
    tiles(
      [
        'Теодор пропустит ужин, зато выспится.',
        'Teodor will miss dinner, but at least he’ll get a good night’s sleep.',
      ],
      [
        'Teodora ominie kolacja, ale za to się wyśpi.',
        'Teodora ominie kolacja, ale się za to wyśpi.',
        'Teodora ominie kolacja, za to się wyśpi.',
        'Kolacja ominie Teodora, ale za to się wyśpi.',
        'Kolacja ominie Teodora, ale się za to wyśpi.',
        'Kolacja ominie Teodora, za to się wyśpi.',
        'Teodora kolacja ominie, ale za to się wyśpi.',
        'Teodora kolacja ominie, ale się za to wyśpi.',
        'Teodora kolacja ominie, za to się wyśpi.',
        'Ominie Teodora kolacja, ale za to się wyśpi.',
        'Ominie Teodora kolacja, ale się za to wyśpi.',
        'Ominie Teodora kolacja, za to się wyśpi.',
      ],
      'Teodor kolacji ominął',
      [
        'По-польски не Теодор пропускает ужин. Ужин сам проходит мимо.',
        'In Polish it isn’t Teodor who does the missing. The dinner does it to him.',
      ],
      [
        'Kogo ominie? Teodora. Co ominie? Kolacja. Человек в винительном, а событие – подлежащее.',
        'Teodora is the object and kolacja is the subject: the dinner passes him by. Ale za to is “but at least”.',
      ]
    ),
    reply(
      [
        'Поблагодари Шарлотку за то, что она о тебе подумала, и скажи, что у тебя уже есть планы.',
        'Thank Szarlotka for thinking of you and say you already have plans.',
      ],
      [['szarlotka', 'Teodor nie może, to może ty? W sobotę lepimy pierogi!']],
      ['Dzięki', 'Dziękuję', 'Bardzo dziękuję', 'Dziękuję ci', 'Wielkie dzięki'].flatMap((thanks) =>
        ['że o mnie pomyślałaś', 'że pomyślałaś o mnie', 'że o mnie myślisz'].flatMap((why) =>
          [
            'ale mam już plany',
            'ale już mam plany',
            'ale niestety mam już plany',
            'ale mam już inne plany',
            'ale niestety mam już inne plany',
            'ale na sobotę mam już plany',
            'ale w sobotę mam już plany',
            'ale mam już plany na sobotę',
          ].map((plans) => `${thanks}, ${why}, ${plans}.`)
        )
      ),
      [
        'Два шага: dzięki, że… и ale… А подумала она о ком?',
        'Two steps: dzięki, że… and then ale… Mind the verb: you’re thanking a woman.',
      ],
      [
        'Dzięki, że o mnie pomyślałaś, ale mam już plany. Мужчине сказали бы pomyślałeś.',
        'Dzięki, że o mnie pomyślałaś, ale mam już plany. To a man you’d say pomyślałeś.',
      ]
    ),
    scene(
      'Jaki problem ma teraz Teodor?',
      {
        lines: [
          ['karolina', 'Teodorze, kolacja! Szarlotka przyniosła nam pierogi.'],
          ['teodor', 'Dzięki, że o mnie pomyślałaś, ale niestety mam już plany.'],
          ['karolina', 'Jakie plany? Przecież siedzisz już przy stole!'],
        ],
      },
      [
        'Jest umówiony z kimś innym.',
        'Nie umie już powiedzieć „tak”.',
        'Nie wie, gdzie jest kolacja.',
      ],
      1,
      [
        'Он сидит за столом и ждёт ужина. Есть ли у него планы?',
        'He’s sitting at the table, waiting for dinner. Does he really have plans?',
      ],
      [
        'Планов у него нет, фраза вылетела сама. Урок удался даже слишком хорошо.',
        'He has no plans at all. The phrase just came out by itself. The lesson went a little too well.',
      ]
    ),
    write(
      [
        'Красить не хочется, обижать Каролину тоже. Ответь по её же рецепту: спасибо, причина, другой день.',
        'You don’t want to paint, and you don’t want to hurt Karolina. Use her own recipe: thanks, a reason, another day.',
      ],
      'Dzięki, że o mnie pomyślałaś! Niestety jutro od rana pracuję. Może w przyszły weekend?',
      'Turns Karolina down gently: thanks her, gives a reason and suggests another day or another way to help.',
      [
        'Начни с dzięki, że… Потом niestety и причина, а в конце – другой день.',
        'Start with dzięki, że… Then niestety and a reason, and finish with another day.',
      ],
      [
        'Dzięki, że…, niestety…, może…? Три шага, и дружба цела. Кухня, правда, тоже прежнего цвета.',
        'Dzięki, że…, niestety…, może…? Three steps, and you’re still friends. The kitchen is still the old colour, too.',
      ],
      [
        [
          'karolina',
          'Nauczyłam Teodora odmawiać i teraz nie mam z kim malować kuchni! Pomożesz mi jutro o siódmej rano?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'daje do zrozumienia': ['даёт понять', 'implies'],
  'inny raz': ['другой раз', 'another time'],
  kolacja: ['ужин', 'dinner'],
  'lepienie pięciuset pierogów': ['лепка пятисот вареников', 'making five hundred pierogi'],
  'lepimy pierogi': ['лепим вареники', 'we’re making pierogi'],
  'lepię z szarlotką pierogi': ['леплю с Шарлоткой вареники', 'I’m making pierogi with Szarlotka'],
  malować: ['красить', 'to paint'],
  'mija pięć minut': ['проходит пять минут', 'five minutes go by'],
  'naprawiam dzejsonowi półkę': ['чиню Джейсону полку', 'I’m mending Dzejson’s shelf'],
  nauczyłam: ['я научила', 'I’ve taught'],
  'o mnie pomyślałaś': ['ты обо мне подумала', 'you thought of me'],
  odmawiać: ['отказывать', 'to say no'],
  'po drugie, podaj powód': ['во-вторых, назови причину', 'second, give a reason'],
  'po pierwsze, podziękuj': ['во-первых, поблагодари', 'first, say thank you'],
  'po trzecie, zaproponuj inny dzień': [
    'в-третьих, предложи другой день',
    'third, suggest another day',
  ],
  pochwali: ['похвалит', 'will praise'],
  'powtarzaj za mną': ['повторяй за мной', 'repeat after me'],
  'przyniosła nam pierogi': ['принесла нам вареники', 'brought us some pierogi'],
  'siedzisz już przy stole': ['ты уже сидишь за столом', 'you’re already at the table'],
  'się uśmiecha': ['улыбается', 'is smiling'],
  'się uśmiecham': ['улыбаюсь', 'I’ve been smiling'],
  szarlotce: ['Шарлотке', 'to Szarlotka'],
  'słucham, jak śpiewa bociana': ['слушаю, как поёт Бочана', 'I’m listening to Bociana sing'],
  uczy: ['учит', 'is teaching'],
};
