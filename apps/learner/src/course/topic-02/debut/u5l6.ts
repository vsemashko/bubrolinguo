import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** What the film people ask for. They are bringing their own rain. */
const letter =
  'Szanowni Państwo, kręcimy film, w którym zakochani spotykają się w starej kuchni. Kuchnia, którą widzieliśmy na pierwszym piętrze, jest idealna, dlatego chcielibyśmy ją wynająć na jedną sobotę. Zapłacimy tysiąc złotych. Uprzejmie prosimy, żeby podczas zdjęć nie było słychać sąsiadów. Dzień wcześniej prosimy również zakręcić wszystkie krany, które ciekną. W ostatniej scenie będzie wprawdzie padać, ale deszcz przywieziemy sami. Z poważaniem, Studio Kropla';

/** A film is shot in Pan Rudek’s kitchen, and it needs rain. He has always had some there. */
export const debut: Debut = {
  title: ['Кино на кухне', 'Lights, camera, kitchen'],
  goal: [
    'Подготовь дом к съёмкам: вода, тишина, соседи и деньги – и всё по-польски.',
    'Get the house ready for a film: water, quiet, neighbours and money, all in Polish.',
  ],
  listening: { first: [2, 9], again: [4, 7] },
  tasks: [
    scene(
      'Który tytuł najlepiej pasuje do tego listu?',
      { context: letter },
      ['„Kuchnia na jeden dzień”', '„Jak naprawić stary kran”', '„Zaproszenie na premierę filmu”'],
      0,
      [
        'Хорошее название подходит ко всему письму, а не к одной просьбе.',
        'A good title covers the whole letter, not just one of its requests.',
      ],
      [
        'Письмо пишут ради одного: снять кухню на субботу. Краны и тишина – только условия, а премьеры ещё нет.',
        'They’re writing for one reason: to rent the kitchen for a Saturday. Taps and quiet are only conditions, and there’s no premiere yet.',
      ]
    ),
    meaning(
      'Czego według pana Rudka potrzebują filmowcy?',
      {
        lines: [
          [
            'bociana',
            'Kochani, film w naszym domu! Zagram główną rolę i zaśpiewam w nim trzy arie!',
          ],
          ['rudek', 'Skoro szukają kuchni, to chyba wystarczy im kuchnia.'],
        ],
      },
      'skoro',
      ['Kuchni i śpiewaczki.', 'Tylko kuchni.', 'Tylko śpiewaczki.'],
      1,
      [
        'Отдели планы Бочаны от вывода Рудека. Что идёт после to chyba wystarczy im?',
        'Separate Bociana’s plans from Rudek’s conclusion. What comes after to chyba wystarczy im?',
      ],
      [
        'Skoro szukają kuchni, to… значит «раз они ищут кухню, то…». Рудек думает, что кухни им хватит, а три арии пока только в планах Бочаны.',
        'Skoro szukają kuchni, to… means “since they’re looking for a kitchen, then…”. Rudek thinks a kitchen will do, while the three arias are Bociana’s idea.',
      ]
    ),
    tiles(
      [
        'Прежде чем они приедут, мы должны закрутить все краны.',
        'Before they come, we should turn off all the taps.',
      ],
      [
        'Zanim przyjadą, powinniśmy zakręcić wszystkie krany.',
        'Zanim przyjadą, wszystkie krany powinniśmy zakręcić.',
        'Zanim przyjadą, powinniśmy wszystkie krany zakręcić.',
        'Powinniśmy zakręcić wszystkie krany, zanim przyjadą.',
        'Powinniśmy wszystkie krany zakręcić, zanim przyjadą.',
        'Wszystkie krany powinniśmy zakręcić, zanim przyjadą.',
        'Powinniśmy, zanim przyjadą, zakręcić wszystkie krany.',
      ],
      'powinni przyjechać zakręcimy',
      [
        'В «мы должны» по-польски «мы» спрятано в окончании.',
        '“We should” is one word, and it isn’t the same as “they should”.',
      ],
      [
        'Powinniśmy – «мы должны», powinni – «они должны». После zanim – глагол с лицом: zanim przyjadą.',
        'Powinniśmy is “we should”, powinni “they should”. And zanim takes a verb with a person: zanim przyjadą.',
      ]
    ),
    scene(
      'Skąd weźmie się deszcz?',
      {
        lines: [
          ['narrator', 'Sobota. Przed ostatnią sceną zepsuła się maszyna do deszczu.'],
          ['teodor', 'Bez deszczu nie ma filmu! Zadzwońmy po fachowca!'],
          [
            'rudek',
            'Nie trzeba, panie Teodorze. Proszę włączyć u siebie pralkę. U mnie zaraz zacznie padać.',
          ],
        ],
      },
      ['Z naprawionej maszyny.', 'Przez otwarte okno.', 'Z mieszkania Teodora.'],
      2,
      [
        'Кто включит воду, а у кого пойдёт дождь?',
        'Who’ll be running the water, and who’ll be getting the rain?',
      ],
      [
        'Zacznie padać – «начнётся дождь». Стирают наверху, капает у Рудека, и мастера вызывать не нужно: zadzwonić po fachowca.',
        'Zacznie padać: it’ll start to rain. The washing is done upstairs, the rain falls at Rudek’s, and nobody has to zadzwonić po fachowca.',
      ]
    ),
    match(
      [
        ['zanim', 'прежде чем', 'before'],
        ['przestać', 'перестать', 'to stop doing'],
        ['ciszej', 'тише', 'more quietly'],
        ['na zmianę', 'по очереди', 'by turns'],
        ['po połowie', 'пополам', 'half and half'],
      ],
      [
        'Здесь по одному выражению из каждого раздела темы.',
        'There’s one expression here from each unit of the topic.',
      ],
      [
        'Пять разделов – пять выражений. С ними можно пережить и потоп, и соседей, и общий счёт.',
        'Five units, five expressions. They’ll get you through a flood, a neighbour and a shared bill.',
      ]
    ),
    scene(
      'Kiedy trzeba zakręcić krany?',
      { context: letter },
      ['W sobotę rano.', 'W piątek.', 'Nie wiadomo.'],
      1,
      [
        'Найди в письме день съёмок и отступи от него назад.',
        'Find the day of the filming in the letter, then count back.',
      ],
      [
        'Снимают в субботу, а краны закрывают dzień wcześniej – «днём раньше», то есть в пятницу. Wprawdzie…, ale… – «хотя и…, но…».',
        'They film on Saturday, and dzień wcześniej is the day before, so Friday. Wprawdzie…, ale… is “it’s true that…, but…”.',
      ]
    ),
    tiles(
      [
        'Мы договорились: половина денег за кухню, половина за тишину.',
        'We’ve made a deal: half the money for the kitchen, half for the silence.',
      ],
      [
        'Dogadaliśmy się: połowa pieniędzy za kuchnię, połowa za ciszę.',
        'Dogadaliśmy się: połowa pieniędzy za ciszę, połowa za kuchnię.',
        'Dogadaliśmy się: połowa za kuchnię, połowa pieniędzy za ciszę.',
        'Dogadaliśmy się: za kuchnię połowa pieniędzy, za ciszę połowa.',
        'Dogadaliśmy się: za kuchnię połowa pieniędzy, połowa za ciszę.',
      ],
      'domyśliliśmy kuchnią ciszą',
      [
        'Dogadać się – не «догадаться». А после za здесь тот же падеж, что в «платить за квартиру».',
        'It’s a deal, not a guess. And you pay za something, with the accusative.',
      ],
      [
        'Dogadaliśmy się – «мы договорились», domyśliliśmy się – «мы догадались». Zapłacić за что? – za kuchnię, za ciszę.',
        'Dogadaliśmy się: we made a deal. Domyśliliśmy się: we worked it out. Money is paid za kuchnię, za ciszę.',
      ]
    ),
    reply(
      [
        'Съёмка уже идёт. Начни с «раз снимают фильм» и попроси Бочану говорить тише.',
        'The camera’s running. Start with “since they’re shooting a film” and ask Bociana to speak more quietly.',
      ],
      [['bociana', 'Kochani, kręcą film! Słyszycie, jaki mam dziś piękny głos?!']],
      ['skoro kręcą film', 'skoro kręcą tu film', 'skoro tu kręcą film'].flatMap((fact) =>
        [
          'czy mogłabyś mówić ciszej?',
          'czy mogłabyś mówić trochę ciszej?',
          'czy mogłabyś trochę ciszej mówić?',
          'czy mogłabyś ciszej mówić?',
          'mogłabyś mówić ciszej?',
          'mogłabyś mówić trochę ciszej?',
          'możesz mówić ciszej?',
          'możesz mówić trochę ciszej?',
          'czy możesz mówić ciszej?',
          'czy możesz mówić trochę ciszej?',
          'mów ciszej.',
          'mów trochę ciszej.',
          'mów ciszej, proszę.',
          'mów, proszę, ciszej.',
          'proszę, mów ciszej.',
        ].flatMap((plea) => [
          'S' + fact.slice(1) + ', to ' + plea,
          'S' + fact.slice(1) + ', ' + plea,
          'Bociano, ' + fact + ', to ' + plea,
          'Bociano, ' + fact + ', ' + plea,
          plea[0].toLocaleUpperCase('pl') + plea.slice(1, -1) + ', ' + fact + plea.slice(-1),
        ])
      ),
      [
        'Skoro kręcą film, to… Дальше – вежливое «не могла бы ты», ведь с Бочаной все на «ты».',
        'Skoro kręcą film, to… Then a polite “could you”. Bociana is a woman, and it’s ty with her.',
      ],
      [
        'Skoro даёт причину, а czy mogłabyś не даёт обидеться: Бочана услышит похвалу голосу, а не упрёк.',
        'Skoro gives the reason, and czy mogłabyś keeps it friendly. A man would hear czy mógłbyś.',
      ]
    ),
    meaning(
      'Co wynika ze słów pana Rudka?',
      {
        lines: [
          ['teodor', 'Panie Rudku, umawialiśmy się, że połowa pieniędzy jest nasza. Za ciszę!'],
          ['rudek', 'Zgadza się. Tylko że państwo powinni byli wtedy milczeć.'],
        ],
      },
      'powinni byli',
      [
        'Sąsiedzi mieli milczeć, ale nie milczeli.',
        'Sąsiedzi mieli milczeć i dotrzymali słowa.',
        'Sąsiedzi milczeli, choć nie musieli.',
      ],
      0,
      [
        'Рудек сначала соглашается. Какая оговорка следует за tylko że?',
        'Rudek agrees at first. What does he add after tylko że?',
      ],
      [
        'Państwo powinni byli wtedy milczeć значит «вам следовало тогда молчать». Рудек упрекает соседей за то, что они нарушили тишину.',
        'Państwo powinni byli wtedy milczeć means “you should have kept quiet then”. Rudek is looking back and reproaching the neighbours for breaking the silence.',
      ]
    ),
    write(
      [
        'Предложи план для всего дома. Возьми хотя бы два выражения: zanim, skoro…, to…, powinien, na zmianę, po połowie.',
        'Suggest a plan for the whole house. Use at least two of these: zanim, skoro…, to…, powinien, na zmianę, po połowie.',
      ],
      'Zanim przyjadą, zakręćmy wszystkie krany. Skoro ma być cicho, to Bociana powinna pojechać na wycieczkę. A pieniędzmi podzielimy się po połowie!',
      'Suggests a plan for a quiet day of filming in the house, or for sharing the money, with at least two expressions such as zanim, skoro, powinien, na zmianę or po połowie.',
      [
        'Вода, тишина, деньги. Начни с Zanim przyjadą… или Skoro ma być cicho, to…',
        'Water, quiet, money. Start with Zanim przyjadą… or Skoro ma być cicho, to…',
      ],
      [
        'Zanim ставит дела по порядку, skoro объясняет, зачем они, а powinien просит, но не приказывает.',
        'Zanim puts things in order, skoro says why, and powinien asks without giving orders.',
      ],
      [
        [
          'rudek',
          'Studio wraca za tydzień. Zapłaci dwa tysiące, ale tylko za zupełną ciszę. Kto ma jakiś pomysł?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  chcielibyśmy: ['мы хотели бы', 'we would like'],
  deszczu: ['дождя', 'rain'],
  filmowcy: ['кинематографисты', 'the filmmakers'],
  filmu: ['фильма', 'the film'],
  'główną rolę': ['главную роль', 'the leading role'],
  idealna: ['идеальная', 'perfect'],
  im: ['им', 'for them'],
  kręcimy: ['мы снимаем', 'we’re shooting'],
  kręcą: ['снимают', 'they’re shooting'],
  maszyna: ['машина', 'the machine'],
  milczeć: ['молчать', 'to keep quiet'],
  'na pierwszym piętrze': ['на втором этаже', 'on the first floor'],
  'naszym domu': ['нашем доме', 'our house'],
  padać: ['идти (о дожде)', 'to rain'],
  piękny: ['красивый', 'beautiful'],
  'podczas zdjęć': ['во время съёмок', 'during the filming'],
  'powinni byli': ['должны были', 'should have'],
  pralkę: ['стиральную машину', 'the washing machine'],
  'przed ostatnią sceną': ['перед последней сценой', 'before the last scene'],
  przywieziemy: ['привезём', 'we’ll bring'],
  'skąd weźmie się': ['откуда возьмётся', 'where will … come from'],
  starej: ['старой', 'an old'],
  'studio kropla': ['студия «Капля»', 'Raindrop Studio'],
  'trzy arie': ['три арии', 'three arias'],
  'w ostatniej scenie': ['в последней сцене', 'in the last scene'],
  widzieliśmy: ['мы видели', 'we saw'],
  wynająć: ['снять', 'to rent'],
  'włączyć u siebie': ['включить у себя', 'turn on … at your place'],
  'zacznie padać': ['пойдёт дождь', 'it’ll start raining'],
  zadzwońmy: ['давайте позвоним', 'let’s call'],
  zakochani: ['влюблённые', 'two people in love'],
  'zaśpiewam w nim': ['спою в нём', 'I’ll sing … in it'],
  'zgadza się': ['всё верно', 'that’s right'],
  zupełną: ['полную', 'complete'],
};
