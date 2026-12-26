import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Karolina records a programme about silence with the professor, and nobody is silent. */
export const debut: Debut = {
  title: ['Передача о тишине', 'A programme about silence'],
  goal: [
    'Скажи, что мешает, и вежливо попроси говорить тише или громче.',
    'Say what’s bothering you and politely ask people to be quieter or louder.',
  ],
  listening: { first: [2, 9], again: [4, 9] },
  tasks: [
    meaning(
      'Czego chce Karolina?',
      {
        lines: [
          ['professor', 'Dobry wieczór. Opowiem dziś państwu o ciszy.'],
          ['karolina', 'Panie profesorze, to jest radio, a pana słabo słychać.'],
        ],
      },
      'słabo słychać',
      [
        'Żeby profesor opowiadał krócej.',
        'Żeby profesor mówił głośniej.',
        'Żeby profesor mówił ciszej.',
      ],
      1,
      [
        'Słabo – «слабо». Что здесь слабое: профессор или его голос?',
        'Słabo is “weakly”. What is weak here, the professor or his voice?',
      ],
      [
        'Słabo pana słychać – вас плохо слышно. Кого слышно, стоит в винительном: pana, panią, cię.',
        'Słabo pana słychać: I can hardly hear you. The person you hear is in the accusative: pana, panią, cię.',
      ]
    ),
    meaning(
      'Za co przeprasza Szarlotka?',
      {
        lines: [
          ['karolina', 'Stop! Na nagraniu słychać, jak ktoś chrupie marchewkę.'],
          ['szarlotka', 'Ojej! Przepraszam, że nikogo nie poczęstowałam!'],
        ],
      },
      'przepraszam, że',
      [
        'Za to, że się nie podzieliła.',
        'Za głośne jedzenie podczas nagrania.',
        'Za swoje spóźnienie.',
      ],
      0,
      ['Что она называет сразу после że?', 'What does she mention right after że?'],
      [
        'После przepraszam, że идёт сама вина: że nikogo nie poczęstowałam, «что никого не угостила». Хруст Шарлотку не смущает.',
        'After przepraszam, że comes the thing you’re sorry for: że nikogo nie poczęstowałam, for not offering any round. The crunching doesn’t trouble her.',
      ]
    ),
    tiles(
      [
        'Не могла бы ты доесть морковку за дверью?',
        'Could you finish your carrot outside the door, please?',
      ],
      [
        'Czy mogłabyś dojeść marchewkę za drzwiami?',
        'Mogłabyś dojeść marchewkę za drzwiami?',
        'Czy mogłabyś za drzwiami dojeść marchewkę?',
        'Mogłabyś za drzwiami dojeść marchewkę?',
        'Czy mogłabyś marchewkę dojeść za drzwiami?',
        'Mogłabyś marchewkę dojeść za drzwiami?',
        'Czy marchewkę mogłabyś dojeść za drzwiami?',
        'Marchewkę mogłabyś dojeść za drzwiami?',
      ],
      'mogłaby drzwi marchewka',
      [
        'Дверь по-польски всегда во множественном числе.',
        'A door is always plural in Polish, even a single one.',
      ],
      [
        'Не могла бы ты – одно слово mogłabyś, и без «не». За дверью – za drzwiami, даже если дверь одна.',
        'Mogłabyś is “could you” to a woman you call ty. Drzwi has no singular, so it’s za drzwiami.',
      ]
    ),
    meaning(
      'Co profesor zrobił rano z telefonem?',
      {
        lines: [
          ['karolina', 'Panie profesorze, to pana telefon? W środku nagrania?'],
          [
            'professor',
            'Najmocniej przepraszam. Rano go ściszyłem i byłem pewien, że to wystarczy. Zwykle dzwoni znacznie głośniej.',
          ],
        ],
      },
      'ściszyłem',
      ['Wyłączył go.', 'Zostawił go u siebie w domu.', 'Zmniejszył głośność.'],
      2,
      [
        'Телефон всё-таки зазвонил. Что же профессор с ним сделал?',
        'It rang all the same. So what can he have done to it?',
      ],
      [
        'Ściszyć – убавить звук, wyłączyć – выключить. Znacznie głośniej – «гораздо громче», и это страшно представить.',
        'Ściszyć is to turn down, wyłączyć is to turn off. Znacznie głośniej: a great deal louder, which hardly bears thinking about.',
      ]
    ),
    match(
      [
        ['nagranie', 'запись', 'a recording'],
        ['nagroda', 'награда', 'a prize'],
        ['przerywać', 'перебивать', 'to interrupt'],
        ['chrupać', 'хрустеть', 'to crunch'],
        ['szeptać', 'шептать', 'to whisper'],
      ],
      [
        'Внутри nagranie спрятано слово grać.',
        'There’s grać, “to play”, inside one of these words.',
      ],
      [
        'Перебивать кого-то – przerywać: буквально «прерывать». А nagroda достаётся тому, кто дослушал.',
        'Przerywać is to break in or to break off. And whoever listens to the end deserves a nagroda.',
      ]
    ),
    tiles(
      [
        'Извините, что перебиваю, но вас плохо слышно.',
        'I’m sorry to interrupt, but I can hardly hear you.',
      ],
      [
        'Przepraszam, że przerywam, ale słabo pana słychać.',
        'Przepraszam, że przerywam, ale pana słabo słychać.',
        'Przepraszam, że przerywam, ale słabo słychać pana.',
        'Przepraszam, że przerywam, ale pana słychać słabo.',
      ],
      'pan słuchać przerywać',
      [
        'Это профессору. «Вас» – от слова pan.',
        'You’re talking to the professor. Polish has no word for “can” here.',
      ],
      [
        'Przepraszam, że + глагол в форме «я»: że przerywam. А у słychać нет ни лица, ни числа.',
        'Where English is sorry “to interrupt”, Polish is sorry “that I’m interrupting”: że przerywam.',
      ]
    ),
    scene(
      'Co trzeba nagrać jeszcze raz?',
      {
        lines: [
          [
            'karolina',
            'Posłuchałam całości. Słychać zarówno marchewkę, jak i telefon, natomiast profesora prawie nie słychać.',
          ],
        ],
      },
      ['Dzwonek telefonu.', 'Słowa profesora.', 'Chrupanie marchewki.'],
      1,
      [
        'Zarówno – не «всё равно». Чего на записи не хватает?',
        'Zarówno…, jak i… joins two things, and natomiast sets a third against them.',
      ],
      [
        'Zarówno…, jak i… – «как…, так и…», natomiast – «а вот». Удались все звуки, кроме главного.',
        'Zarówno…, jak i… is “both… and…”, natomiast is “whereas”. Every sound worked except the one that matters.',
      ]
    ),
    reply(
      [
        'Профессора едва слышно. Вежливо попроси его говорить громче.',
        'You can hardly hear the professor. Politely ask him to speak louder.',
      ],
      [['professor', 'Zaczynamy od nowa. Czy teraz dobrze mnie słychać?']],
      [
        'Czy mógłby pan mówić głośniej?',
        'Czy mógłby pan mówić trochę głośniej?',
        'Czy mógłby pan trochę głośniej mówić?',
        'Czy mógłby pan mówić jeszcze głośniej?',
        'Czy mógłby pan mówić jeszcze trochę głośniej?',
        'Czy pan mógłby mówić głośniej?',
        'Czy pan mógłby mówić trochę głośniej?',
        'Mógłby pan mówić głośniej?',
        'Mógłby pan mówić trochę głośniej?',
        'Mógłby pan trochę głośniej mówić?',
        'Mógłby pan mówić jeszcze głośniej?',
        'Panie profesorze, czy mógłby pan mówić głośniej?',
        'Panie profesorze, czy mógłby pan mówić trochę głośniej?',
        'Przepraszam, czy mógłby pan mówić głośniej?',
        'Przepraszam, czy mógłby pan mówić trochę głośniej?',
        'Nie bardzo, czy mógłby pan mówić głośniej?',
        'Nie bardzo, czy mógłby pan mówić trochę głośniej?',
        'Niestety nie, czy mógłby pan mówić głośniej?',
        'Niestety nie, czy mógłby pan mówić trochę głośniej?',
        'Niestety słabo pana słychać, czy mógłby pan mówić głośniej?',
        'Niestety słabo pana słychać, czy mógłby pan mówić trochę głośniej?',
        'Czy może pan mówić głośniej?',
        'Czy może pan mówić trochę głośniej?',
        'Może pan mówić głośniej?',
        'Proszę mówić głośniej.',
        'Proszę mówić trochę głośniej.',
      ],
      [
        'К профессору – на pan. «Громче» – родня głośno.',
        'The professor is pan. And you need the opposite of ciszej.',
      ],
      [
        'Czy mógłby pan mówić… – а дальше głośniej, ciszej или wolniej. Proszę mówić głośniej тоже верно, но звучит как распоряжение.',
        'Czy mógłby pan mówić…, and then głośniej, ciszej or wolniej. Proszę mówić głośniej is correct too, but it sounds like an order.',
      ]
    ),
    scene(
      'Co słychać na nowym nagraniu?',
      {
        lines: [
          [
            'karolina',
            'Nareszcie! Dwadzieścia minut o ciszy i nikt nie przeszkadzał. Tylko dlaczego mikrofon jest wyłączony?',
          ],
          ['szarlotka', 'To ja! Wyłączyłam go na samym początku, żeby nie było słychać marchewki!'],
        ],
      },
      ['Głos profesora.', 'Chrupanie marchewki.', 'Zupełnie nic.'],
      2,
      ['Когда Шарлотка выключила микрофон?', 'When did Szarlotka switch the microphone off?'],
      [
        'Żeby nie było słychać – «чтобы не было слышно». Передача о тишине удалась: двадцать минут чистой тишины.',
        'Żeby nie było słychać: so that it couldn’t be heard. As programmes about silence go, it’s perfect.',
      ]
    ),
    write(
      [
        'Рудек спит у самого микрофона, а запись вот-вот начнётся. Скажи ему, что именно слышно, и вежливо попроси перестать.',
        'Rudek is asleep right by the microphone, and the recording is about to start. Tell him what can be heard and politely ask him to stop.',
      ],
      'Przepraszam, że pana budzę, panie Rudku, ale na nagraniu słychać, jak pan mruczy. Czy mógłby pan odpocząć w pokoju obok?',
      'Tells Pan Rudek politely (pan) that his purring can be heard on the recording and asks him to be quieter, to stop or to move to another place.',
      [
        'Извинение, факт, просьба. И к Рудеку – на pan.',
        'Sorry, fact, request. And Rudek is pan, even when he’s asleep.',
      ],
      [
        'Говори о том, что слышно, а не о том, кто виноват: słychać, jak pan mruczy. Рудек ведь «только закрыл глаза».',
        'Say what can be heard, not who is to blame: słychać, jak pan mruczy. After all, he had only closed his eyes.',
      ],
      [
        ['narrator', 'Karolina zaczyna trzeci raz. Obok mikrofonu mruczy przez sen pan Rudek.'],
        ['rudek', 'Słucham? Ja nie śpię. Ja tylko zamknąłem oczy.'],
      ]
    ),
  ],
};

export const words: Words = {
  'byłem pewien': ['я был уверен', 'I was sure'],
  'chrupie marchewkę': ['хрустит морковкой', 'is crunching a carrot'],
  'jeszcze raz': ['ещё раз', 'once more'],
  'mruczy przez sen': ['мурлычет во сне', 'is purring in his sleep'],
  'na nagraniu': ['на записи', 'on the recording'],
  'na nowym nagraniu': ['на новой записи', 'on the new recording'],
  'na samym początku': ['в самом начале', 'at the very beginning'],
  'nikogo nie poczęstowałam': ['никого не угостила', 'I didn’t offer anybody any'],
  'nikt nie przeszkadzał': ['никто не мешал', 'nobody disturbed us'],
  'od nowa': ['заново', 'from the beginning'],
  'opowiem dziś państwu': ['расскажу вам сегодня', 'today I’ll tell you'],
  'posłuchałam całości': ['я послушала всё целиком', 'I’ve listened to the whole thing'],
  'rano go ściszyłem': ['утром я убавил звук', 'I turned it down this morning'],
  'słabo słychać': ['плохо слышно', 'can hardly be heard'],
  stop: ['стоп', 'stop'],
  'trzeba nagrać': ['нужно записать', 'has to be recorded'],
  'tylko zamknąłem oczy': ['только закрыл глаза', 'only closed my eyes'],
  'w środku nagrania': ['посреди записи', 'in the middle of a recording'],
  'z telefonem': ['с телефоном', 'with the phone'],
  'zwykle dzwoni znacznie głośniej': [
    'обычно он звонит гораздо громче',
    'it usually rings much louder',
  ],
  'zarówno marchewkę': ['как морковку', 'both the carrot'],
  'żeby nie było słychać marchewki': [
    'чтобы не было слышно морковку',
    'so nobody would hear the carrot',
  ],
  'o ciszy': ['о тишине', 'about silence'],
  'to wystarczy': ['этого хватит', 'that would be enough'],
  'pana telefon': ['ваш телефон', 'your phone'],
};
