import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Both halves of a sentence have their natural orders, and any two of them go together. */
const halves = (first: string[], second: string[]) =>
  first.flatMap((a) => second.map((b) => a + ', ' + b + '.'));

const letter =
  'Szanowni Państwo, dziękuję, że pamiętali Państwo o moich urodzinach. Chętnie bym na nie przyszedł, ale niestety mam już plany: od rana odpoczywam. W związku z tym uprzejmie proszę o przełożenie przyjęcia na termin, który pasuje wszystkim oprócz mnie. Jeśli to niemożliwe, proszę świętować beze mnie, cicho i najwyżej do ósmej. Tort można zostawić pod moimi drzwiami. Proszę nie pukać. Z poważaniem, Rudek';

/** Dzejson plans a surprise party for Pan Rudek, and Pan Rudek politely declines his own birthday. */
export const debut: Debut = {
  title: ['День рождения без именинника', 'A party without the birthday boy'],
  goal: [
    'Договорись о празднике, пойми вежливый отказ и откажись вежливо.',
    'Fix a date for a party, understand a polite refusal and give one yourself.',
  ],
  listening: { first: [1, 9], again: [4, 7] },
  tasks: [
    meaning(
      'Co wynika ze słów Karoliny?',
      {
        lines: [
          ['dzejson', 'W sobotę pan Rudek ma urodziny. Zrobimy mu niespodziankę! O siódmej rano!'],
          [
            'karolina',
            'Chętnie bym przyszła, ale mam nocną audycję. O siódmej dopiero wracam do domu.',
          ],
        ],
      },
      'chętnie bym przyszła',
      ['Przyjdzie na siódmą.', 'O siódmej nie da rady.', 'Przyjdzie tuż po siódmej.'],
      1,
      [
        'С чем Каролина связывает семь утра – с приходом на праздник или с возвращением домой?',
        'Does Karolina mention seven as the time she’ll arrive at the party or get home?',
      ],
      [
        'Chętnie bym przyszła, ale… – «я бы с радостью пришла, но…». В семь Каролина только возвращается домой и прийти позже не обещает.',
        'Chętnie bym przyszła, ale… means “I’d love to come, but…”. At seven Karolina is only just getting home, and she makes no promise to come later.',
      ]
    ),
    scene(
      'Dlaczego nie będzie niespodzianki?',
      {
        lines: [
          ['karolina', 'Komu powiedziałeś o niespodziance dla pana Rudka?'],
          ['dzejson', 'Wysłałem zaproszenie wszystkim, którzy mieszkają w tym domu!'],
          ['karolina', 'Czyli jemu też.'],
        ],
      },
      ['Pan Rudek już o niej wie.', 'Nikt nie dostał zaproszenia.', 'Pan Rudek się wyprowadził.'],
      0,
      ['Czyli подводит итог. Кому – jemu?', 'Czyli sums it up. Who is jemu?'],
      [
        'Wszystkim, którzy tu mieszkają, czyli jemu też – «то есть и ему». Джейсон был очень старателен.',
        'Wszystkim, którzy tu mieszkają, czyli jemu też: “so him as well”. Dzejson was very thorough.',
      ]
    ),
    tiles(
      [
        'К сожалению, сюрприза не будет, пан Рудек уже всё знает.',
        'Unfortunately there won’t be a surprise, Pan Rudek already knows everything.',
      ],
      halves(
        [
          'Niestety niespodzianki nie będzie',
          'Niestety nie będzie niespodzianki',
          'Niespodzianki niestety nie będzie',
          'Niespodzianki nie będzie niestety',
        ],
        [
          'pan Rudek już wszystko wie',
          'pan Rudek wszystko już wie',
          'pan Rudek wie już wszystko',
          'pan Rudek już wie wszystko',
        ]
      ),
      'niespodzianka zna jeszcze',
      [
        'Новости знают одним глаголом, а людей и города – другим.',
        'Polish has one “know” for people and places and another for facts.',
      ],
      [
        'Wiedzieć – знать факт: wszystko wie. Znać – быть знакомым: zna miasto. И нет чего? Niespodzianki nie będzie.',
        'Wiedzieć is for facts: wszystko wie. Znać is for people, places and songs. Nie będzie takes the genitive: niespodzianki.',
      ]
    ),
    scene(
      'Jaki tytuł najlepiej pasuje do tego listu?',
      { context: letter },
      ['Przyjdę trochę później', 'Moje urodziny beze mnie', 'Zapraszam do siebie na tort'],
      1,
      [
        'Chętnie bym przyszedł, ale… Придёт ли автор письма?',
        'Chętnie bym przyszedł, ale… Will the writer be there or not?',
      ],
      [
        'Письмо очень вежливое, но это отказ: proszę świętować beze mnie. От собственного дня рождения.',
        'It’s a very polite letter, but it’s a no: proszę świętować beze mnie. To his own birthday party.',
      ]
    ),
    scene(
      'Jaki termin byłby najlepszy dla pana Rudka?',
      { context: letter },
      [
        'Taki, w którym on nie może przyjść.',
        'Taki, w którym wszyscy mają czas.',
        'Taki, w którym nikt nie ma czasu.',
      ],
      0,
      [
        'Найди в письме слово oprócz. Кому дата не должна подойти?',
        'Find the word oprócz. Whom should the date not suit?',
      ],
      [
        'Termin, który pasuje wszystkim oprócz mnie: подходит всем, кроме него. Тогда и отказываться не придётся.',
        'Termin, który pasuje wszystkim oprócz mnie: it suits everyone except him. Then he won’t even have to say no.',
      ]
    ),
    match(
      [
        ['przełożyć', 'перенести', 'to put off, to move'],
        ['odwołać', 'отменить', 'to cancel'],
        ['coś mi wypadło', 'у меня появилось дело', 'something’s come up'],
        ['może innym razem', 'может, в другой раз', 'maybe another time'],
        ['ominie mnie', 'пройдёт без меня', 'I’ll miss it'],
      ],
      [
        'Одно слово сохраняет праздник, другое хоронит.',
        'One of these saves the party, and one kills it.',
      ],
      [
        'Przełożyć – праздник будет в другой день, odwołać – не будет вообще. Рудек согласен на оба варианта.',
        'Przełożyć: it’s on another day. Odwołać: it’s off for good. Rudek would be happy with either.',
      ]
    ),
    tiles(
      [
        'Мы бы с радостью спели громче, но уже девятый час.',
        'We’d love to sing louder, but it’s already past eight.',
      ],
      halves(
        ['zaśpiewali', 'zaśpiewały'].flatMap((sung) => [
          `Chętnie byśmy ${sung} głośniej`,
          `Chętnie byśmy głośniej ${sung}`,
          `Głośniej chętnie byśmy ${sung}`,
        ]),
        ['ale jest już po ósmej', 'ale już jest po ósmej', 'ale już po ósmej']
      ),
      'dziewiąta zaśpiewały zaśpiewaliśmy',
      [
        'Девятый час – это сколько пробило?',
        'The ending for “we” hangs on to by. And “past” is a preposition with a case of its own.',
      ],
      [
        '«Девятый час» – po ósmej: восемь уже пробило. А -śmy держится за by: byśmy zaśpiewali или zaśpiewały.',
        'Chętnie byśmy zaśpiewali, or zaśpiewały if you’re all women: -śmy goes with by. Po ósmej is “past eight”.',
      ]
    ),
    reply(
      [
        'Откажись: к сожалению, так рано у тебя не получится.',
        'Say no: unfortunately you can’t make it that early.',
      ],
      [['dzejson', 'Zaśpiewamy panu Rudkowi jutro, o szóstej rano, pod drzwiami! Przyjdziesz?']],
      [
        'Niestety tak wcześnie nie dam rady.',
        'Niestety nie dam rady tak wcześnie.',
        'Niestety nie dam rady przyjść tak wcześnie.',
        'Niestety tak wcześnie nie dam rady przyjść.',
        'Niestety nie dam rady.',
        'Niestety o szóstej nie dam rady.',
        'Niestety nie dam rady o szóstej.',
        'Niestety nie dam rady przyjść o szóstej.',
        'Tak wcześnie niestety nie dam rady.',
        'O szóstej niestety nie dam rady.',
        'Niestety tak rano nie dam rady.',
        'Niestety jutro nie dam rady.',
        'Niestety tak wcześnie nie mogę.',
        'Niestety nie mogę tak wcześnie.',
        'Niestety nie mogę przyjść tak wcześnie.',
        'Niestety to dla mnie za wcześnie.',
        'Niestety dla mnie to za wcześnie.',
        'To dla mnie niestety za wcześnie.',
        'Niestety nie uda mi się tak wcześnie.',
        'Niestety nie uda mi się przyjść tak wcześnie.',
        'Przykro mi, ale tak wcześnie nie dam rady.',
        'Przykro mi, ale nie dam rady tak wcześnie.',
        'Chętnie, ale tak wcześnie nie dam rady.',
      ],
      [
        'Dam radę – «получится». А что с radę сделает nie?',
        'Dam radę is “I can make it”. What does nie do to radę?',
      ],
      [
        'Dam radę, но nie dam rady: после nie – родительный. Niestety в начале смягчает отказ.',
        'Dam radę, but nie dam rady: after nie comes the genitive. Niestety at the start softens it.',
      ]
    ),
    meaning(
      'Za co dziękuje pan Rudek?',
      {
        lines: [
          ['narrator', 'W niedzielę pan Rudek jest wyspany i pachnie tortem.'],
          ['rudek', 'Ominęły mnie własne urodziny. Dziękuję. To był najlepszy prezent.'],
        ],
      },
      'ominęły mnie',
      [
        'Za tort, który dostał mimo nieobecności.',
        'Za to, że na przyjęciu było cicho.',
        'Za to, że świętowali bez niego.',
      ],
      2,
      [
        'Что сам Рудек говорит прямо перед словом dziękuję?',
        'What does Rudek himself say just before dziękuję?',
      ],
      [
        'Ominęły mnie urodziny – праздник прошёл без меня. Обычно так жалуются, а Рудек благодарит.',
        'Ominęły mnie urodziny: the party happened without me. Most people would be complaining. He’s saying thank you.',
      ]
    ),
    write(
      [
        'Откажись вежливо и предложи другое время. Возьми хотя бы два выражения: chętnie bym…, dopiero, przełożyć, pasuje mi, innym razem.',
        'Say no politely and suggest another time. Use at least two of these: chętnie bym…, dopiero, przełożyć, pasuje mi, innym razem.',
      ],
      'Dzięki, że o mnie pomyślałeś, ale o szóstej jeszcze śpię. Może przełożymy koncert na niedzielę? Pasuje mi dopiero po dwunastej.',
      'Politely turns down the orchestra at six in the morning and suggests another time, with at least two of the expressions chętnie bym, dopiero, przełożyć, pasuje mi, innym razem.',
      [
        'Поблагодари, назови причину и дай Джейсону свой час.',
        'Thank him, give a reason and name an hour of your own.',
      ],
      [
        'Dzięki, że…, chętnie bym…, ale…, może przełożymy…? Вся тема в одном ответе.',
        'Dzięki, że…, chętnie bym…, ale…, może przełożymy…? That’s the whole topic in one answer.',
      ],
      [
        [
          'dzejson',
          'Pan Rudek nie chciał orkiestry, więc oddaję ją tobie! W sobotę o szóstej rano gramy pod twoim oknem. Cieszysz się?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  byłby: ['был бы', 'would be'],
  'chętnie bym na nie przyszedł': ['я бы с радостью на него пришёл', 'I’d love to come to it'],
  'chętnie bym przyszła': ['я бы с радостью пришла', 'I’d love to come'],
  'cieszysz się': ['радуешься', 'are you pleased'],
  'dla pana rudka': ['для пана Рудека', 'for Mr Rudek'],
  dziękuje: ['благодарит', 'is saying thank you'],
  gramy: ['играем', 'we’re playing'],
  jemu: ['ему', 'him'],
  'mieszkają w tym domu': ['живут в этом доме', 'live in this building'],
  'nie chciał': ['не хотел', 'didn’t want'],
  niemożliwe: ['невозможно', 'impossible'],
  niespodzianki: ['сюрприза', 'a surprise'],
  'nocną audycję': ['ночную передачу', 'a night-time programme'],
  'o moich urodzinach': ['о моём дне рождения', 'my birthday'],
  'o niespodziance': ['о сюрпризе', 'about the surprise'],
  'o przełożenie przyjęcia': ['о переносе праздника', 'for the party to be moved'],
  'oddaję ją tobie': ['отдаю его тебе', 'I’m passing it on to you'],
  'oprócz mnie': ['кроме меня', 'except me'],
  orkiestry: ['оркестра', 'an orchestra'],
  'pachnie tortem': ['пахнет тортом', 'smells of cake'],
  'pamiętali państwo': ['вы помнили', 'you remembered'],
  'pod twoim oknem': ['у тебя под окном', 'under your window'],
  powiedziałeś: ['ты сказал', 'you told'],
  tytuł: ['заголовок', 'title'],
  'uprzejmie proszę': ['вежливо прошу', 'I kindly ask'],
  'w związku z tym': ['в связи с этим', 'for this reason'],
  'wracam do domu': ['возвращаюсь домой', 'I get home'],
  wyspany: ['выспавшийся', 'well rested'],
  wysłałem: ['я отправил', 'I sent'],
  własne: ['собственные', 'my own'],
  zaśpiewamy: ['споём', 'we’ll sing'],
  'zrobimy mu niespodziankę': ['устроим ему сюрприз', 'we’ll give him a surprise'],
  świętować: ['праздновать', 'to celebrate'],
};
