import type { Words } from '../../../concert/words.ts';
import { meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** The professor’s letter. In winter Warsaw is eight hours behind Tokyo and three behind Dubai. */
const invitation =
  'Szanowni Państwo! Pan Rudek zasypia o dziewiętnastej, dlatego w tym roku zapraszam na sylwestra już o piętnastej. O szesnastej wybije północ w Tokio i wzniesiemy pierwszy toast, mimo że w Warszawie będzie dopiero popołudnie. Kto długo pracuje, zdąży jeszcze na północ w Dubaju, która u nas wypada o dwudziestej pierwszej. Na spóźnialskich czeka północ w Londynie, godzinę po naszej. Uprzejmie proszę nie dzwonić do drzwi, tylko pukać, ponieważ ktoś może już spać. Z poważaniem, profesor';

/** Rudek never lives to see midnight, so the professor finds him one that comes at four. */
export const debut: Debut = {
  title: ['Новый год в четыре часа дня', 'New Year at four in the afternoon'],
  goal: [
    'Объясни, что ещё рано, уже поздно или надо подождать.',
    'Explain that it’s too early, too late or not time yet.',
  ],
  listening: { first: [2, 9], again: [4, 8] },
  tasks: [
    meaning(
      'Którą porę dnia ma na myśli pan Rudek?',
      {
        lines: [
          ['karolina', 'Panie Rudku, mam dla pana zaproszenie. Mogę wpaść jutro o ósmej?'],
          ['rudek', 'O ósmej już śpię.'],
        ],
      },
      'już',
      ['Poranek.', 'Wieczór.', 'Środek nocy.'],
      1,
      [
        'Восемь часов бывает дважды в день. Когда говорят «уже сплю»?',
        'There are two eights in a day. At which one are you “already” asleep?',
      ],
      [
        'Już śpię – «уже сплю»: дело к ночи. Утром Рудек сказал бы jeszcze śpię.',
        'Już śpię: I’m already asleep, so it’s evening. In the morning Rudek would say jeszcze śpię.',
      ]
    ),
    scene(
      'Jak skończyła się ta próba?',
      {
        lines: [
          ['karolina', 'Panie Rudku, niech pan poczeka z nami do północy! To tylko raz w roku.'],
          [
            'rudek',
            'Raz próbowałem. Zamknąłem oczy na minutę, a kiedy je otworzyłem, był już drugi stycznia.',
          ],
        ],
      },
      [
        'Pan Rudek przespał Nowy Rok.',
        'Pan Rudek spał tylko minutę.',
        'Pan Rudek doczekał północy.',
      ],
      0,
      [
        'Какого числа он закрыл глаза, а какого открыл?',
        'On what day did he close his eyes, and on what day did he open them?',
      ],
      [
        'Przespać Nowy Rok – проспать Новый год целиком. Проспать на работу – другое слово: zaspać do pracy.',
        'Przespać is to sleep right through something. To oversleep in the morning is zaspać.',
      ]
    ),
    tiles(
      [
        'В Токио уже полночь, а у нас только четыре.',
        'It’s already midnight in Tokyo, and only four here.',
      ],
      [
        'W Tokio jest już północ, a u nas dopiero czwarta.',
        'W Tokio już jest północ, a u nas dopiero czwarta.',
        'W Tokio już północ, a u nas jest dopiero czwarta.',
        'W Tokio już północ, a u nas dopiero jest czwarta.',
        'W Tokio już północ, a u nas dopiero czwarta.',
        'U nas jest dopiero czwarta, a w Tokio już północ.',
        'U nas dopiero czwarta, a w Tokio jest już północ.',
        'U nas dopiero czwarta, a w Tokio już jest północ.',
        'U nas dopiero czwarta, a w Tokio już północ.',
      ],
      'tylko cztery północy',
      [
        'Час по-польски – порядковое числительное. А «только» здесь значит «так рано».',
        'Polish hours are ordinals: “the fourth”. And “only” here means “as early as that”.',
      ],
      [
        'Już północ – «уже полночь», dopiero czwarta – «всего четыре». О времени на часах говорят dopiero, а не tylko.',
        'Już północ: midnight already. Dopiero czwarta: only four. When it feels early, the word is dopiero, not tylko.',
      ]
    ),
    scene(
      'Który tytuł najlepiej pasuje do zaproszenia?',
      { context: invitation },
      ['Sylwester odwołany', 'Kilka północy zamiast jednej', 'Lecimy na sylwestra do Tokio'],
      1,
      [
        'Сколько раз в этот вечер гости смогут встретить Новый год?',
        'How many times that night can the guests see the New Year in?',
      ],
      [
        'Гости никуда не летят, просто у каждого своя полночь: Рудеку – Токио, занятым – Дубай, опоздавшим – Лондон.',
        'Nobody is flying anywhere. There’s simply a midnight for everyone: Tokyo for Rudek, Dubai for the busy, London for the late.',
      ]
    ),
    scene(
      'Dzejson kończy pracę o dwudziestej. Na którą północ zdąży najwcześniej?',
      { context: invitation },
      ['W Tokio.', 'W Londynie.', 'W Dubaju.'],
      2,
      [
        'Сравни восемь вечера с каждой полночью по нашему времени.',
        'Compare eight in the evening with each midnight, by the clock in Poland.',
      ],
      [
        'К токийскому тосту в 16:00 он опоздал, а полночь Дубая у нас в 21:00. Wypada o… – «приходится на…».',
        'He’s missed the toast to Tokyo at 16:00, but midnight in Dubai comes at 21:00. Wypada o… is “it falls at…”.',
      ]
    ),
    reply(
      ['Останови Шарлотку: ещё слишком рано.', 'Stop Szarlotka: it’s still too early.'],
      [
        ['narrator', 'Jest za pięć czwarta. W Tokio zaraz wybije północ.'],
        ['szarlotka', 'Już można? Już? Otwieram szampana!'],
      ],
      [
        'Jeszcze za wcześnie!',
        'Nie, jeszcze za wcześnie!',
        'Jest jeszcze za wcześnie!',
        'Jeszcze jest za wcześnie!',
        'Nie, jest jeszcze za wcześnie!',
        'Za wcześnie jeszcze!',
        'Za wcześnie!',
        'Nie, za wcześnie!',
        'Jeszcze nie!',
        'Nie, jeszcze nie!',
        'Jeszcze nie można!',
        'Nie, jeszcze nie można!',
        'Jeszcze nie otwieraj!',
        'Nie otwieraj jeszcze!',
        'Nie otwieraj, jeszcze za wcześnie!',
        'Poczekaj, jeszcze za wcześnie!',
        'Poczekaj, jeszcze nie!',
        'Szarlotko, jeszcze za wcześnie!',
        'Szarlotko, jeszcze nie!',
        'Jeszcze pięć minut!',
      ],
      ['«Слишком» – короткое za.', '“Still” comes first, and “too” is the little word za.'],
      [
        'Jeszcze za wcześnie! – «ещё рано», а совсем коротко – jeszcze nie! Наоборот: już za późno.',
        'Jeszcze za wcześnie! or, shorter still, jeszcze nie! The opposite is już za późno.',
      ]
    ),
    scene(
      'Dlaczego pan Rudek zostaje?',
      {
        lines: [
          [
            'narrator',
            'Sylwester u profesora. Toast za Tokio już był, a północ w Dubaju wypada dopiero o dziewiątej.',
          ],
          ['karolina', 'Panie Rudku, już siódma! Nie idzie pan spać?'],
          ['rudek', 'Nie wypada wychodzić przed północą. Nawet jeśli to północ w Dubaju.'],
        ],
      },
      ['Boi się wracać po ciemku.', 'Czeka na gości z Dubaju.', 'Chce doczekać północy w Dubaju.'],
      2,
      ['Nie wypada – это о хороших манерах.', 'Nie wypada is about good manners.'],
      [
        'Nie wypada – «неприлично»: хороший гость до полуночи не уходит. А ближайшая полночь теперь в Дубае.',
        'Nie wypada: it isn’t done. A good guest doesn’t leave before midnight, and the next midnight is in Dubai.',
      ]
    ),
    tiles(
      [
        'Все уже зевают, только Рудеку ещё не хочется спать.',
        'Everyone’s already yawning. Only Rudek isn’t sleepy yet.',
      ],
      [
        'Wszyscy już ziewają, tylko Rudkowi jeszcze nie chce się spać.',
        'Wszyscy już ziewają, tylko Rudkowi się jeszcze nie chce spać.',
        'Wszyscy już ziewają, tylko Rudkowi jeszcze się nie chce spać.',
        'Wszyscy już ziewają, tylko Rudkowi nie chce się jeszcze spać.',
        'Wszyscy już ziewają, tylko Rudkowi nie chce się spać jeszcze.',
        'Wszyscy już ziewają, tylko Rudkowi spać się jeszcze nie chce.',
        'Wszyscy już ziewają, tylko Rudkowi spać jeszcze się nie chce.',
        'Wszyscy już ziewają, tylko Rudkowi jeszcze spać się nie chce.',
        'Wszyscy ziewają już, tylko Rudkowi jeszcze nie chce się spać.',
        'Już wszyscy ziewają, tylko Rudkowi jeszcze nie chce się spać.',
        'Już wszyscy ziewają, tylko Rudkowi jeszcze się nie chce spać.',
        'Już wszyscy ziewają, tylko Rudkowi nie chce się jeszcze spać.',
        'Tylko Rudkowi jeszcze nie chce się spać, wszyscy już ziewają.',
      ],
      'dopiero Rudek chcę',
      [
        '«Только» на этот раз выделяет одного из всех. Время тут ни при чём.',
        'This time “only” picks out one person. And in Polish, sleep “wants itself” to him.',
      ],
      [
        'Tylko Rudkowi – только ему одному, поэтому не dopiero. «Не хочется» – nie chce się, и кому? – Rudkowi.',
        'Tylko picks one from many, dopiero is about time. Nie chce mu się spać: he doesn’t feel like sleeping, with the person in the dative.',
      ]
    ),
    meaning(
      'Co chce powiedzieć pan Rudek?',
      {
        lines: [
          [
            'narrator',
            'W Warszawie minęła północ. Pan Rudek, który zwykle zasypia o siódmej wieczorem, właśnie tańczy.',
          ],
          ['karolina', 'Panie Rudku, a pan nie w łóżku?'],
          ['rudek', 'Spokojnie. W Nowym Jorku jest dopiero szósta.'],
        ],
      },
      'dopiero',
      ['Pora już iść spać.', 'Może jeszcze zostać.', 'Tęskni za Nowym Jorkiem.'],
      1,
      ['Для него шесть – это рано или поздно?', 'Does six sound early to him, or late?'],
      [
        'Dopiero szósta – «только шесть», а ложится он в семь. Главное – правильно выбрать город.',
        'Dopiero szósta: only six, and his bedtime is seven. You just have to pick the right city.',
      ]
    ),
    write(
      [
        'Объясни Рудеку, почему сейчас не время, и скажи, когда к тебе можно. Возьми хотя бы два слова: jeszcze, już, dopiero.',
        'Explain to Rudek why this isn’t the time, and say when he can come. Use at least two of these: jeszcze, już, dopiero.',
      ],
      'Panie Rudku, ja jeszcze śpię! Wstaję dopiero o dziesiątej. Zapraszam po południu na kawę.',
      'Explains to Rudek why six in the morning does not suit the learner and says when he can come, with at least two of the words jeszcze, już, dopiero. Addressing him politely is welcome.',
      [
        'Начни с Panie Rudku. Что ты делаешь в шесть утра и с какого часа принимаешь гостей?',
        'Start with Panie Rudku. What are you doing at six, and from when are you at home to guests?',
      ],
      [
        'Причина и своё время: jeszcze śpię, wstaję dopiero o… С обращением panie Rudku даже отказ в шесть утра звучит вежливо.',
        'A reason and an hour of your own: jeszcze śpię, wstaję dopiero o… With panie Rudku in front, even a no at six in the morning is polite.',
      ],
      [
        [
          'rudek',
          'Dzień dobry, tu Rudek. Jest szósta rano, czyli w Nowym Jorku wybija północ. Już idę na górę z szampanem.',
        ],
      ]
    ),
  ],
};

export const words: Words = {
  'do drzwi': ['в дверь', 'on the door'],
  drugi: ['второй', 'second'],
  dubaju: ['Дубае', 'Dubai'],
  'dwudziestej pierwszej': ['21 час', '9 p.m.'],
  dziewiętnastej: ['19 часов', '7 p.m.'],
  'godzinę po naszej': ['через час после нашей', 'an hour after ours'],
  'kończy pracę': ['заканчивает работу', 'finishes work'],
  'która u nas wypada': ['которая у нас приходится', 'which here falls'],
  londynie: ['Лондоне', 'London'],
  minutę: ['минуту', 'a minute'],
  minęła: ['прошла', 'is over'],
  'na którą północ': ['к какой полуночи', 'for which midnight'],
  'na północ w dubaju': ['к полуночи в Дубае', 'for midnight in Dubai'],
  'na spóźnialskich czeka': ['опоздавших ждёт', 'awaits the latecomers'],
  nami: ['нами', 'us'],
  'nie dzwonić': ['не звонить', 'do not call'],
  'nie idzie pan spać': ['вы не идёте спать', 'aren’t you going to bed'],
  'niech pan poczeka': ['подождите', 'do wait'],
  oczy: ['глаза', 'my eyes'],
  otworzyłem: ['я открыл', 'I opened'],
  'pan rudek': ['пан Рудек', 'Mr Rudek'],
  'przed północą': ['до полуночи', 'before midnight'],
  próbowałem: ['я пробовал', 'I tried'],
  pukać: ['стучать', 'knock'],
  północ: ['полночь', 'midnight'],
  'raz w roku': ['раз в году', 'once a year'],
  sylwester: ['встреча Нового года', 'New Year’s Eve'],
  szampana: ['шампанское', 'the champagne'],
  szampanem: ['шампанским', 'champagne'],
  'ta próba': ['эта попытка', 'this attempt'],
  tańczy: ['танцует', 'is dancing'],
  toast: ['тост', 'a toast'],
  'toast za tokio': ['тост за Токио', 'the toast to Tokyo'],
  tokio: ['Токио', 'Tokyo'],
  tytuł: ['заголовок', 'title'],
  'w nowym jorku': ['в Нью-Йорке', 'in New York'],
  'w tym roku': ['в этом году', 'this year'],
  'w łóżku': ['в постели', 'in bed'],
  warszawie: ['Варшаве', 'Warsaw'],
  'wybija północ': ['бьёт полночь', 'it’s striking midnight'],
  wybije: ['пробьёт', 'will strike'],
  wychodzić: ['уходить', 'to leave'],
  wypada: ['приходится', 'falls'],
  wzniesiemy: ['поднимем', 'we’ll raise'],
  'za pięć czwarta': ['без пяти четыре', 'five to four'],
  zamknąłem: ['я закрыл', 'I closed'],
  zaproszenia: ['приглашения', 'the invitation'],
};
