import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Dzejson makes smoothies at five in the morning. Every complaint makes the noise worse. */
export const debut: Debut = {
  title: ['Коктейль в пять утра', 'A smoothie at five in the morning'],
  goal: [
    'Пожалуйся на шум вежливо: извинение, факт, просьба.',
    'Complain about noise politely: sorry, fact, request.',
  ],
  listening: { first: [2, 7], again: [5, 10] },
  tasks: [
    meaning(
      'Co obudziło Karolinę?',
      {
        lines: [
          ['narrator', 'Jest piąta rano. Dzejson, który mieszka za ścianą, robi koktajl.'],
          ['karolina', 'Dzejson! U mnie w łóżku słychać twoje banany!'],
        ],
      },
      'słychać',
      ['Hałas.', 'Zapach.', 'Głód.'],
      0,
      [
        'Каким чувством Каролина заметила бананы?',
        'With which of her senses did Karolina notice the bananas?',
      ],
      [
        'Słychać – «слышно», и форма у него одна для всех. О запахе сказали бы u mnie czuć banany.',
        'Słychać means “can be heard”, and it never changes. For the smell it would be u mnie czuć banany.',
      ]
    ),
    meaning(
      'O co prosi pan Rudek?',
      {
        lines: [
          ['rudek', 'Panie Dzejsonie, czy mógłby pan ściszyć to urządzenie?'],
          [
            'dzejson',
            'Nie ma jak, panie Rudku! Radio można ściszyć, a blender nie. Albo działa, albo nie działa!',
          ],
        ],
      },
      'ściszyć',
      [
        'Żeby Dzejson wyłączył blender.',
        'Żeby radio grało trochę ciszej.',
        'Żeby blender pracował ciszej.',
      ],
      2,
      [
        'К какому прибору относится просьба? Вспомни разницу между ściszyć и wyłączyć.',
        'Which appliance is the request about? Think about the difference between ściszyć and wyłączyć.',
      ],
      [
        'Ściszyć значит «сделать тише», wyłączyć – «выключить». Радио Джейсон приводит для сравнения, а блендер у него либо работает, либо нет.',
        'Ściszyć means to turn down, and wyłączyć means to switch off. Dzejson mentions the radio for comparison because his blender only has an on/off switch.',
      ]
    ),
    tiles(
      [
        'Не могли бы вы завтракать на час позже?',
        'Could you have your breakfast an hour later, please?',
      ],
      [
        'Czy mógłby pan jeść śniadanie godzinę później?',
        'Czy mógłby pan godzinę później jeść śniadanie?',
        'Czy mógłby pan jeść godzinę później śniadanie?',
        'Czy mógłby pan śniadanie jeść godzinę później?',
        'Czy pan mógłby jeść śniadanie godzinę później?',
        'Czy pan mógłby godzinę później jeść śniadanie?',
        'Czy pan mógłby jeść godzinę później śniadanie?',
        'Czy pan mógłby śniadanie jeść godzinę później?',
        'Mógłby pan jeść śniadanie godzinę później?',
        'Mógłby pan godzinę później jeść śniadanie?',
        'Mógłby pan jeść godzinę później śniadanie?',
        'Pan mógłby jeść śniadanie godzinę później?',
        'Pan mógłby godzinę później jeść śniadanie?',
      ],
      'na mogliby godzina',
      [
        'Завтракать – это два слова, а «на» здесь лишнее.',
        'One man is pan. And “an hour later” needs no preposition.',
      ],
      [
        'При pan глагол стоит как при «он»: czy mógłby pan. На час позже – просто godzinę później.',
        'Czy mógłby pan is “could you” to a man you don’t call ty. An hour later: godzinę później, in the accusative.',
      ]
    ),
    scene(
      'Sąsiedzi skarżyli się na głośny blender. Co będzie jutro?',
      {
        lines: [
          [
            'dzejson',
            'Każdy, kto przyszedł się poskarżyć, dostał koktajl na przeprosiny. Wszystkim smakowało, dlatego od jutra robię osiem!',
          ],
        ],
      },
      ['Blender będzie działał ciszej.', 'Blender będzie działał dłużej.', 'Nic się nie zmieni.'],
      1,
      ['Сколько теперь работы у блендера?', 'How much work does the blender have now?'],
      [
        'Восемь коктейлей – и шум на всё утро. Na przeprosiny – «в знак извинения».',
        'Eight smoothies mean noise for longer. Na przeprosiny is “by way of apology”.',
      ]
    ),
    match(
      [
        ['słychać', 'слышно', 'can be heard'],
        ['słuchać', 'слушать', 'to listen'],
        ['ściszyć', 'сделать тише', 'to turn down'],
        ['hałas', 'шум от соседей', 'noise'],
        ['szum', 'шум моря', 'the sound of the sea'],
      ],
      [
        'Первые два слова отличает одна буква: y – само доносится, u – сам стараешься.',
        'Słychać happens to you. Słuchać is something you do.',
      ],
      [
        'Море и листья шумят приятно, это szum. Соседи, дрели и блендеры – это hałas.',
        'The sea and the leaves make a szum. Drills, blenders and neighbours make hałas.',
      ]
    ),
    tiles(
      ['Того, кто просит тишины, не слышно.', 'You can’t hear the one who’s asking for quiet.'],
      [
        'Nie słychać tego, kto prosi o ciszę.',
        'Tego, kto prosi o ciszę, nie słychać.',
        'Nie słychać tego, kto o ciszę prosi.',
        'Tego, kto o ciszę prosi, nie słychać.',
      ],
      'ciszy słuchać ten',
      [
        'По-польски просят «о что?».',
        'In Polish you ask o something. And mind the case after nie słychać.',
      ],
      [
        'Prosić o + винительный падеж: prosi o ciszę. А «того, кто» – tego, kto: после nie słychać родительный.',
        'Prosić o takes the accusative: o ciszę. “The one who” is ten, kto, and after nie słychać it turns into tego, kto.',
      ]
    ),
    meaning(
      'Do kogo zwraca się pan Rudek?',
      {
        lines: [
          ['narrator', 'Jest szósta rano. Dzejson i Karolina stoją na schodach.'],
          ['karolina', 'Ciszej, bo jeszcze kogoś…'],
          ['dzejson', 'Ja przecież nic nie…'],
          ['rudek', 'Przepraszam, że przeszkadzam. Czy mogłaby pani prosić o ciszę trochę ciszej?'],
        ],
      },
      'mogłaby pani',
      ['Do Dzejsona.', 'Do Karoliny.', 'Do obojga.'],
      1,
      ['Какое слово идёт сразу после mogłaby?', 'Which word comes right after mogłaby?'],
      [
        'Mogłaby pani – вежливая просьба к женщине. К Джейсону Рудек обратился бы mógłby pan, а к обоим – mogliby państwo.',
        'Mogłaby pani is a polite request to a woman. Rudek would say mógłby pan to Dzejson and mogliby państwo to both of them.',
      ]
    ),
    reply(
      [
        'Вы на ты. Вежливо попроси Джейсона выключить блендер.',
        'You’re on first-name terms. Politely ask Dzejson to turn the blender off.',
      ],
      [['dzejson', 'Siema! Mów głośniej, nic nie słyszę! Blender jest za głośny!']],
      [
        'Mógłbyś wyłączyć blender?',
        'Czy mógłbyś wyłączyć blender?',
        'Mógłbyś wyłączyć ten blender?',
        'Czy mógłbyś wyłączyć ten blender?',
        'Mógłbyś go wyłączyć?',
        'Czy mógłbyś go wyłączyć?',
        'Mógłbyś na chwilę wyłączyć blender?',
        'Czy mógłbyś na chwilę wyłączyć blender?',
        'Mógłbyś wyłączyć na chwilę blender?',
        'Czy mógłbyś wyłączyć na chwilę blender?',
        'Mógłbyś wyłączyć blender na chwilę?',
        'Czy mógłbyś wyłączyć blender na chwilę?',
        'Dzejson, mógłbyś wyłączyć blender?',
        'Dzejson, czy mógłbyś wyłączyć blender?',
        'Przepraszam, mógłbyś wyłączyć blender?',
        'Przepraszam, czy mógłbyś wyłączyć blender?',
        'Mógłbyś, proszę, wyłączyć blender?',
        'Czy mógłbyś, proszę, wyłączyć blender?',
        'Możesz wyłączyć blender?',
        'Czy możesz wyłączyć blender?',
        'Możesz go wyłączyć?',
        'Wyłącz blender, proszę.',
        'Wyłącz, proszę, blender.',
        'Proszę, wyłącz blender.',
      ],
      [
        'На этот раз не ściszyć, а совсем выключить. «Не мог бы ты» – одно слово.',
        'Not ściszyć this time, but off for good. “Could you” is a single word.',
      ],
      [
        'Mógłbyś – мужчине на ты, mogłabyś – женщине, mógłby pan – на вы. А «не» из «не мог бы ты» по-польски не нужно.',
        'Mógłbyś to a man you call ty, mogłabyś to a woman, mógłby pan to a stranger. Czy in front is up to you.',
      ]
    ),
    scene(
      'Kto teraz usłyszy blender?',
      {
        lines: [
          [
            'dzejson',
            'Zaniosłem blender do piwnicy, żeby nikomu nie przeszkadzał. Spokojna głowa!',
          ],
          ['karolina', 'Do piwnicy? Przecież stamtąd idą rury, przez które wszystko słychać!'],
        ],
      },
      ['Tylko Karolina i pan Rudek.', 'Zupełnie nikt.', 'Wszyscy sąsiedzi.'],
      2,
      ['Куда ведут трубы из подвала?', 'Where do the pipes from the cellar lead?'],
      [
        'Rury, przez które słychać – трубы, через которые слышно. Предлог стоит перед który, как и в русском.',
        'Rury, przez które…: pipes “through which”. Two people used to wake up at five, now it’s the whole house.',
      ]
    ),
    write(
      [
        'Вежливо пожалуйся: извинись, скажи, что у тебя слышно, и попроси начинать позже.',
        'Complain politely: say sorry, say what you can hear, and ask him to start later.',
      ],
      'Cześć, Dzejson! Przepraszam, że marudzę, ale o piątej słychać cię w całym domu. Mógłbyś zacząć dopiero o ósmej? Wtedy chętnie wypiję bananowy.',
      'Tells Dzejson politely that the blender can be heard early in the morning and asks him to start later, to do it somewhere else or to be quieter. An apology at the start is welcome but not required.',
      [
        'Przepraszam, że…, słychać…, mógłbyś… Забудешь про третий шаг – получишь коктейль.',
        'Przepraszam, że…, słychać…, mógłbyś… Leave out the third step and you’ll get a smoothie.',
      ],
      [
        'Факт – это то, что слышно у тебя, а не то, какой Джейсон шумный. Просьба в конце решает дело.',
        'The fact is what you can hear, not what is wrong with him. And without the request at the end nothing changes.',
      ],
      [
        [
          'dzejson',
          'Siema! Blender stoi już w piwnicy, więc jutro o piątej robię koktajle dla całego domu! Jaki smak dla ciebie?',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'co obudziło': ['что разбудило', 'what woke'],
  'dostał koktajl na przeprosiny': [
    'получил коктейль в знак извинения',
    'got a smoothie to say sorry',
  ],
  'do piwnicy': ['в подвал', 'to the cellar'],
  'do kogo zwraca się': ['к кому обращается', 'who is … speaking to'],
  'jaki smak dla ciebie': ['какой вкус тебе', 'which flavour would you like'],
  'jest za głośny': ['слишком громкий', 'is too loud'],
  'co będzie jutro': ['что будет завтра', 'what will happen tomorrow'],
  'dla całego domu': ['для всего дома', 'for the whole house'],
  'nie ma jak': ['никак не получится', 'there’s no way to do it'],
  'przyszedł się poskarżyć': ['пришёл пожаловаться', 'came to complain'],
  'prosić o ciszę': ['просить о тишине', 'ask for quiet'],
  'robi koktajl': ['делает коктейль', 'is making a smoothie'],
  'robię koktajle': ['делаю коктейли', 'I’m making smoothies'],
  'robię osiem': ['делаю восемь', 'I’m making eight'],
  'skarżyli się na głośny blender': [
    'жаловались на громкий блендер',
    'complained about the loud blender',
  ],
  'stamtąd idą': ['оттуда идут', 'from there run'],
  'stoi już w piwnicy': ['уже стоит в подвале', 'is in the cellar now'],
  'to urządzenie': ['это устройство', 'that device'],
  'twoje banany': ['твои бананы', 'your bananas'],
  'u mnie w łóżku': ['у меня в постели', 'in my bed'],
  'wszystkim smakowało': ['всем понравилось', 'everybody liked it'],
  zaniosłem: ['я отнёс', 'I’ve taken'],
  'żeby nikomu nie przeszkadzał': ['чтобы никому не мешал', 'so that it won’t disturb anybody'],
  'rury, przez które': ['трубы, через которые', 'pipes through which'],
};
