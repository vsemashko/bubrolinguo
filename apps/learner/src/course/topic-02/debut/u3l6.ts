import type { Words } from '../../../concert/words.ts';
import { meaning, next, reply, scene, tiles, write, type Debut } from '../../author.ts';

const notice =
  'Drodzy Sąsiedzi! W związku z hałasem, który w środę obudził cały dom, wprowadzam nowe zasady. Po pierwsze, po dwudziestej drugiej mówimy ciszej, a radio ściszamy. Po drugie, na schodach zabrania się biegać, tańczyć oraz śpiewać, nawet kołysanki. Po trzecie, każdy, kto wraca po dwudziestej drugiej, zdejmuje buty już na parterze. Osoby, którym mimo to coś przeszkadza, proszę o wpis do zielonego segregatora. Segregator jest dostępny codziennie od siódmej do siódmej piętnaście. Teodor';

/** Teodor forbids noise, and now the whole house keeps quiet so loudly that nobody can sleep. */
export const debut: Debut = {
  title: ['Осторожный шум', 'Careful noise'],
  goal: [
    'Договорись с соседями о тишине: извинись, объясни, попроси.',
    'Come to an understanding about noise: apologise, explain, ask.',
  ],
  listening: { first: [1, 5], again: [2, 7] },
  tasks: [
    meaning(
      'Kiedy po raz pierwszy ma być cicho według regulaminu?',
      {
        lines: [
          [
            'teodor',
            'Napisałem regulamin. Od dziś po dwudziestej drugiej w tym domu nikogo nie będzie słychać.',
          ],
          ['bociana', 'Nikogo? Kochany, nawet mnie?'],
        ],
      },
      'słychać',
      ['Dziś po 22.00.', 'Jutro po 22.00.', 'Dziś po 23.00.'],
      0,
      [
        'Обрати внимание на день после od и время после po.',
        'Listen for the day after od and the time after po.',
      ],
      [
        'Nikogo nie będzie słychać значит «никого не будет слышно». Тишина после десяти начинается уже сегодня (od dziś).',
        'Nikogo nie będzie słychać means “no one will be heard”. The rule about keeping quiet after ten starts today (od dziś).',
      ]
    ),
    scene(
      'Który tytuł pasuje do tego ogłoszenia?',
      { context: notice },
      ['Zaproszenie na nocny koncert', 'Skarga na głośnego sąsiada', 'Zasady ciszy nocnej'],
      2,
      [
        'Теодор пишет одному человеку или всем?',
        'Is Teodor writing to one person or to everybody?',
      ],
      [
        'W związku z…, po pierwsze…, zabrania się… – так пишут правила для всех. В жалобе был бы назван виновник.',
        'W związku z…, po pierwsze…, zabrania się…: that’s the language of rules for everybody. A complaint would say who did it.',
      ]
    ),
    tiles(
      [
        'После десяти музыки не слышно, зато слышно каждый шаг.',
        'After ten you can’t hear any music, but you can hear every step.',
      ],
      [
        'Po dziesiątej nie słychać muzyki, za to słychać każdy krok.',
        'Po dziesiątej nie słychać muzyki, za to każdy krok słychać.',
        'Po dziesiątej muzyki nie słychać, za to słychać każdy krok.',
        'Po dziesiątej muzyki nie słychać, za to każdy krok słychać.',
        'Nie słychać muzyki po dziesiątej, za to słychać każdy krok.',
        'Nie słychać po dziesiątej muzyki, za to słychać każdy krok.',
        'Muzyki po dziesiątej nie słychać, za to słychać każdy krok.',
        'Muzyki nie słychać po dziesiątej, za to słychać każdy krok.',
        'Muzyki po dziesiątej nie słychać, za to każdy krok słychać.',
      ],
      'muzykę każdego słuchać',
      [
        'Не слышно чего? А слышно что?',
        'Nie changes the case, and only one half of the sentence has it.',
      ],
      [
        'С отрицанием – родительный: nie słychać muzyki. Без него – винительный: słychać krok.',
        'With nie it’s the genitive: nie słychać muzyki. Without it, the accusative: słychać krok.',
      ]
    ),
    scene(
      'Bociana wraca o dwudziestej trzeciej. Idzie na górę w butach i śpiewa na schodach kołysankę. Ile zasad łamie?',
      { context: notice },
      ['Jedną.', 'Dwie.', 'Żadnej.'],
      1,
      [
        'Проверь по пунктам: сначала обувь, потом песня.',
        'Go through the points: first the shoes, then the song.',
      ],
      [
        'Обувь снимает каждый, кто возвращается после десяти. А петь на лестнице zabrania się, даже колыбельные: nawet kołysanki.',
        'Everybody who comes home after ten takes off their shoes. And singing on the stairs is forbidden, nawet kołysanki, even lullabies.',
      ]
    ),
    meaning(
      'Do kogo mówi Bociana?',
      {
        lines: [
          ['narrator', 'Północ. Bociana, Karolina i Dzejson idą po schodach na palcach.'],
          ['bociana', 'Ćśś! Mógłbyś szeptać trochę ciszej?'],
        ],
      },
      'mógłbyś',
      ['Do Dzejsona.', 'Do Karoliny.', 'Do obojga.'],
      0,
      ['Прислушайся: -łbyś или -łabyś?', 'Listen closely: -łbyś or -łabyś?'],
      [
        'Mógłbyś – мужчине, mogłabyś – женщине, moglibyście – обоим сразу. Шептать тише шёпота он пока не умеет.',
        'Mógłbyś is for a man, mogłabyś for a woman, moglibyście for both at once. How to whisper more quietly than a whisper is his problem.',
      ]
    ),
    tiles(
      ['Извините, что мы так громко молчим.', 'We’re sorry for keeping quiet so loudly.'],
      ['Przepraszamy, że tak głośno milczymy.', 'Przepraszamy, że milczymy tak głośno.'],
      'za milczeć głośny',
      [
        'Громко как? И кто молчит, должен сказать глагол.',
        'Not “for keeping quiet”, but “that we keep quiet”.',
      ],
      [
        'Przepraszamy, że + глагол в личной форме: że milczymy. Молчим как? – głośno, это наречие.',
        'Przepraszamy, że takes a full verb: że milczymy. With za you’d need a noun: przepraszamy za hałas.',
      ]
    ),
    next(
      [
        ['narrator', 'Rano. Pan Rudek ma czerwone oczy i pije już trzecią kawę.'],
        ['teodor', 'Regulamin działa, panie Rudku! Wszyscy szepczą i chodzą na palcach!'],
      ],
      'rudek',
      [
        'Wiem. Nareszcie się wyspałem.',
        'Wiem. Słychać ich do rana.',
        'Wiem. W ogóle nic nie słychać.',
      ],
      1,
      ['Как выглядит Рудек сегодня утром?', 'What does Rudek look like this morning?'],
      [
        'Słychać ich do rana – их слышно до утра. Когда весь дом старается не шуметь, скрипит каждая ступенька.',
        'Słychać ich do rana: you can hear them till morning. When a whole house tries not to make a noise, every step creaks.',
      ]
    ),
    reply(
      [
        'Из-за шёпота на лестнице никто не спит, и ты звонишь в дверь пана Рудека. Сначала извинись, что будишь его.',
        'The whispering on the stairs keeps everybody awake, so you ring Rudek’s bell. First say sorry for waking him.',
      ],
      [['rudek', 'Słucham. Jest trzecia w nocy.']],
      [
        'Przepraszam, że pana budzę.',
        'Przepraszam, że budzę pana.',
        'Bardzo przepraszam, że pana budzę.',
        'Najmocniej przepraszam, że pana budzę.',
        'Przepraszam, że pana obudziłem.',
        'Przepraszam, że pana obudziłam.',
        'Bardzo przepraszam, że pana obudziłem.',
        'Bardzo przepraszam, że pana obudziłam.',
        'Przepraszam, że obudziłem pana.',
        'Przepraszam, że obudziłam pana.',
        'Panie Rudku, przepraszam, że pana budzę.',
        'Przepraszam, panie Rudku, że pana budzę.',
        'Przepraszam, że pana budzę, panie Rudku.',
        'Dobry wieczór, przepraszam, że pana budzę.',
        'Przepraszam, że pana budzę w nocy.',
        'Przepraszam, że budzę pana w nocy.',
        'Przepraszam, że pana budzę w środku nocy.',
        'Przepraszam, że pana budzę o tej porze.',
        'Przepraszam, że pana budzę tak późno.',
        'Przepraszam, że przeszkadzam.',
        'Przepraszam, że przeszkadzam tak późno.',
        'Przepraszam, że przeszkadzam o tej porze.',
        'Przepraszam, że panu przeszkadzam.',
        'Przepraszam, że niepokoję.',
        'Przepraszam, że pana niepokoję.',
      ],
      [
        'Кого будишь? К Рудеку обращаются на pan.',
        'Rudek is pan, and he’s the one being woken. So which case?',
      ],
      [
        'Przepraszam, że pana budzę: pana – винительный от pan. Рудек, правда, и не ложился.',
        'Przepraszam, że pana budzę: pana is the accusative of pan. Not that Rudek had been asleep.',
      ]
    ),
    meaning(
      'Czego chce pan Rudek?',
      {
        lines: [
          [
            'rudek',
            'Panie Teodorze, czy mógłby pan odwołać ten regulamin? Dawniej sąsiedzi hałasowali normalnie, natomiast teraz hałasują ostrożnie. Przy normalnym hałasie umiem spać.',
          ],
        ],
      },
      'odwołać',
      ['Żeby było jeszcze ciszej.', 'Żeby regulamin był dłuższy.', 'Żeby było tak jak przedtem.'],
      2,
      [
        'При каком шуме ему спится: старом или новом?',
        'Which noise can he sleep through, the old one or the new one?',
      ],
      [
        'Odwołać – «отменить»: правила, встречу, концерт. Рудеку мешает не шум, а соседи, которые изо всех сил не шумят.',
        'Odwołać is to call something off: a rule, a meeting, a concert. Rudek can sleep through noise, just not through people trying not to make any.',
      ]
    ),
    write(
      [
        'Полночь, а Теодор за стеной пробивает дыроколом сотни листов. Попроси его вежливо: извинение, факт, просьба.',
        'It’s midnight, and next door Teodor is punching holes in hundreds of sheets. Ask him politely: sorry, fact, request.',
      ],
      'Przepraszam, że przeszkadzam, Teodorze, ale jest północ i u mnie słychać każdą kartkę. Mógłbyś robić to trochę ciszej albo skończyć jutro?',
      'Tells Teodor politely (ty) that his hole punch can be heard and asks him to be quieter, to stop or to finish at another time. An apology at the start is welcome but not required.',
      [
        'Przepraszam, że…, u mnie słychać…, mógłbyś… С Теодором вы на ты.',
        'Przepraszam, że…, u mnie słychać…, mógłbyś… You and Teodor are on first-name terms.',
      ],
      [
        'Три шага работают лучше любых правил: przepraszam, że…, słychać…, mógłbyś… И никакого segregatora.',
        'Three steps work better than any set of rules: przepraszam, że…, słychać…, mógłbyś… And no green binder.',
      ],
      [
        [
          'teodor',
          'Dobrze, regulamin został odwołany. Od dziś każdy sam prosi sąsiadów o ciszę. A teraz przepraszam, muszę przedziurkować jeszcze trzysta kartek.',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'a radio ściszamy': ['а радио делаем тише', 'and turn the radio down'],
  ćśś: ['тсс', 'shh'],
  'chodzą na palcach': ['ходят на цыпочках', 'walk on tiptoe'],
  'coś przeszkadza': ['что-то мешает', 'something bothers'],
  dawniej: ['раньше', 'before'],
  'dostępny codziennie': ['доступна ежедневно', 'available every day'],
  'hałasowali normalnie': ['шумели нормально', 'made normal noise'],
  'hałasują ostrożnie': ['шумят осторожно', 'make careful noise'],
  'idzie na górę': ['идёт наверх', 'goes upstairs'],
  'idą po schodach na palcach': ['поднимаются на цыпочках', 'are tiptoeing up the stairs'],
  'ile zasad łamie': ['сколько правил она нарушает', 'how many rules does she break'],
  'ma czerwone oczy': ['у него красные глаза', 'has red eyes'],
  'napisałem regulamin': ['я написал правила', 'I’ve written house rules'],
  'nawet kołysanki': ['даже колыбельные', 'not even lullabies'],
  'nowe zasady': ['новые правила', 'new rules'],
  'odwołać ten regulamin': ['отменить эти правила', 'cancel these rules'],
  'osoby, którym': ['люди, которым', 'people whom'],
  'każdy, kto wraca': ['каждый, кто возвращается', 'anybody who comes home'],
  'od siódmej do siódmej piętnaście': ['с семи до семи пятнадцати', 'from seven to seven fifteen'],
  'już trzecią kawę': ['уже третий кофе', 'his third coffee already'],
  'każdy sam prosi': ['каждый сам просит', 'everybody asks'],
  'o ciszę': ['о тишине', 'for quiet'],
  'proszę o wpis': ['прошу сделать запись', 'please make an entry'],
  'do zielonego segregatora': ['в зелёной папке', 'in the green binder'],
  'wraca o dwudziestej trzeciej': ['возвращается в 23 часа', 'comes home at 11 p.m.'],
  'nikogo nie będzie słychać': ['никого не будет слышно', 'nobody will be heard'],
  'słychać ich': ['их слышно', 'you can hear them'],
  'mówimy ciszej': ['говорим тише', 'we speak more quietly'],
  'po dwudziestej drugiej': ['после десяти вечера', 'after ten at night'],
  przedziurkować: ['пробить дыроколом', 'to punch holes in'],
  'po drugie': ['во-вторых', 'second'],
  'po trzecie': ['в-третьих', 'third'],
  'przy normalnym hałasie': ['при нормальном шуме', 'through normal noise'],
  regulamin: ['правила', 'the rules'],
  'regulamin został odwołany': ['правила отменены', 'the rules have been cancelled'],
  szepczą: ['шепчутся', 'are whispering'],
  'trzysta kartek': ['триста листов', 'three hundred sheets'],
  tytuł: ['заголовок', 'title'],
  'w związku z hałasem': ['в связи с шумом', 'because of the noise'],
  wprowadzam: ['ввожу', 'I am introducing'],
  'tańczyć oraz śpiewać': ['танцевать и петь', 'to dance or sing'],
};
