import type { Words } from '../../../concert/words.ts';
import { gap, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Bociana has locked Teodor out on her balcony, and she has no time to hear about it. */
export const debut: Debut = {
  title: ['Теодор на балконе', 'Teodor on the balcony'],
  goal: [
    'Договорись с тем, у кого нет ни минуты.',
    'Arrange something with a person who hasn’t got a minute.',
  ],
  listening: { first: [2, 7], again: [3, 8] },
  tasks: [
    meaning(
      'Ile czasu Teodor będzie czekał na Bocianę?',
      {
        lines: [
          [
            'narrator',
            'Teodor wieszał lampki na balkonie Bociany. Bociana zapomniała o nim, zamknęła drzwi i pojechała do opery. Jest czwarta, pada śnieg.',
          ],
          ['teodor', 'Bociano, wracasz już do domu?'],
          ['bociana', 'Kochany, jestem zajęta do ósmej. A do domu mam godzinę!'],
        ],
      },
      'zajęta do',
      ['Najwyżej cztery godziny.', 'Ponad cztery godziny.', 'Dokładnie cztery godziny.'],
      1,
      [
        'Сосчитай часы и не забудь про дорогу домой.',
        'Count the hours, and don’t forget that she still has to get home.',
      ],
      [
        'Zajęta do ósmej – занята до восьми: четыре часа и ещё дорога. Zajęta od ósmej дало бы Теодору надежду.',
        'Zajęta do ósmej: busy until eight. That’s four hours plus the way home. Zajęta od ósmej, busy from eight, would have given him some hope.',
      ]
    ),
    meaning(
      'Co Bociana proponuje Teodorowi?',
      {
        lines: [
          ['teodor', 'To ważne, Bociano. Potrzebuję tylko dziesięciu sekund.'],
          [
            'bociana',
            'Rozmawiasz z kobietą, która dziś śpiewa, jutro śpiewa, a pojutrze odbiera kwiaty! No dobrze, wcisnę cię w czwartek.',
          ],
        ],
      },
      'wcisnę',
      [
        'W czwartek znajdzie dla niego chwilę.',
        'W czwartek ustalą termin na przyszły tydzień.',
        'Porozmawiają jutro po jej występie.',
      ],
      0,
      [
        'На какой день Бочана предлагает назначить разговор?',
        'Which day has Bociana made room for Teodor in her diary?',
      ],
      [
        'Wcisnę cię w czwartek – «найду для тебя минутку в четверг». Бочана уже назначила день разговора.',
        'Wcisnę cię w czwartek means “I’ll squeeze you in on Thursday”. Bociana has already picked the day for their talk.',
      ]
    ),
    tiles(
      ['Сможешь вернуться домой до того, как я замёрзну?', 'Can you get home before I freeze?'],
      [
        'Dasz radę wrócić do domu, zanim zamarznę?',
        'Zanim zamarznę, dasz radę wrócić do domu?',
        'Dasz radę, zanim zamarznę, wrócić do domu?',
        'Dasz radę do domu wrócić, zanim zamarznę?',
      ],
      'rady przed tego',
      [
        '«До того, как» – это одно слово.',
        'Przed goes with a noun. Here a whole sentence follows.',
      ],
      [
        'Zanim – «до того, как», одним словом. Dasz radę…? – «сможешь?», а rady будет только с отрицанием.',
        'It’s przed ósmą, but zanim zamarznę: before a whole sentence you need zanim. Dasz radę…? asks whether somebody can manage.',
      ]
    ),
    scene(
      'Gdzie jest Teodor zdaniem Bociany?',
      {
        lines: [
          [
            'narrator',
            'Teodor marznie na balkonie w mieszkaniu Bociany. Ona siedzi w operze, w swojej garderobie.',
          ],
          ['teodor', 'Bociano, stoję na balkonie i nie mogę wyjść!'],
          [
            'bociana',
            'Nie możesz wyjść? Wszyscy tak mówią, kiedy śpiewam! Siadaj, kochany. Z balkonu najlepiej mnie słychać.',
          ],
        ],
      },
      ['W jej mieszkaniu.', 'Na widowni w operze.', 'Przed drzwiami garderoby.'],
      1,
      ['Балконы бывают не только в квартирах.', 'Flats aren’t the only places with a balcony.'],
      [
        'Zdaniem Bociany – «по мнению Бочаны». В опере тоже есть balkon, места для зрителей, и она уверена, что Теодор там.',
        'Zdaniem Bociany: in Bociana’s opinion. An opera house has a balkon too, and she’s sure he’s sitting there, spellbound.',
      ]
    ),
    gap(
      'Bociana pisze: „Po koncercie rozdaję autografy, więc w domu będę ___ o jedenastej, a może dopiero o północy”.',
      ['najpóźniej', 'wcześniej', 'najwcześniej'],
      2,
      [
        'Дочитай до конца: какое ещё время она допускает?',
        'Read to the end. What other time does she think possible?',
      ],
      [
        'Najwcześniej o jedenastej – в одиннадцать или позже, поэтому возможна и полночь. Najpóźniej полночь исключило бы.',
        'Najwcześniej sets the lower limit, so midnight is still possible. Najpóźniej would rule it out.',
      ]
    ),
    tiles(
      [
        'Можешь втиснуть меня между арией и аплодисментами?',
        'Can you squeeze me in between the aria and the applause?',
      ],
      [
        'Możesz wcisnąć mnie między arię a oklaski?',
        'Możesz mnie wcisnąć między arię a oklaski?',
        'Możesz mnie między arię a oklaski wcisnąć?',
        'Możesz między arię a oklaski mnie wcisnąć?',
        'Możesz między arię a oklaski wcisnąć mnie?',
        'Mnie możesz wcisnąć między arię a oklaski?',
      ],
      'aria oklasków mną',
      [
        'Втиснуть – это движение: спроси не «где?», а «куда?».',
        'Squeezing in is a movement. That decides the case after między.',
      ],
      [
        'Wcisnąć między arię a oklaski: движение, поэтому винительный падеж. Без движения – творительный: między arią a oklaskami jest cisza.',
        'With a movement, między takes the accusative: wcisnąć między arię a oklaski. Without one it’s the instrumental: między arią a oklaskami jest cisza.',
      ]
    ),
    scene(
      'Teodor przestaje krzyczeć. Co teraz zrobi pan Rudek?',
      {
        lines: [
          [
            'narrator',
            'Teodor woła z balkonu o pomoc. Na dole stoi pan Rudek, który ma zapasowy klucz.',
          ],
          ['teodor', 'Panie Rudku! Da pan radę mi otworzyć?!'],
          ['rudek', 'Dam radę. Po obiedzie. Obiad jem, kiedy jest cisza. A pan krzyczy.'],
        ],
      },
      [
        'Najpierw otworzy drzwi, potem zje obiad.',
        'Poczeka, aż Teodor skończy jeść obiad.',
        'Najpierw zje obiad, potem otworzy drzwi.',
      ],
      2,
      [
        'Тишина нужна Рудеку для обеда или для того, чтобы открыть дверь?',
        'Does Rudek need silence to eat his dinner or to open the door?',
      ],
      [
        'Сначала тишина, потом обед, потом ключ. Dam radę значит «смогу», но не значит «сейчас».',
        'First silence, then dinner, then the key. Dam radę means “I can manage that”, not “I’m on my way”.',
      ]
    ),
    reply(
      ['Спроси, до которого часа Бочана занята.', 'Ask Bociana until what time she’s busy.'],
      [['bociana', 'Halo? Mów szybko, kochanie, jestem straszliwie zajęta!']],
      [
        'Do której jesteś zajęta?',
        'Do której godziny jesteś zajęta?',
        'Do której będziesz zajęta?',
        'Do której godziny będziesz zajęta?',
        'A do której jesteś zajęta?',
        'A do której będziesz zajęta?',
        'Do kiedy jesteś zajęta?',
        'Do kiedy będziesz zajęta?',
        'Jak długo jesteś zajęta?',
        'Jak długo będziesz zajęta?',
        'Do której jesteś dziś zajęta?',
        'Do której dziś jesteś zajęta?',
        'Bociano, do której jesteś zajęta?',
      ],
      [
        'Слово «час» можно не называть, но род у него женский.',
        'The word for “hour” is feminine in Polish. You needn’t even say it.',
      ],
      [
        'Do której? – «до которого часа?». Слово godziny обычно опускают, как и в вопросах o której? и od której?',
        'Do której? is “until what time?”. The word godziny is usually left out, as in o której? and od której?',
      ]
    ),
    scene(
      'Kiedy Bociana otworzy Teodorowi?',
      {
        lines: [
          [
            'narrator',
            'Pan Rudek zjadł obiad i zasnął, a Teodor dalej marznie. O jedenastej pod balkonem staje Bociana.',
          ],
          ['bociana', 'Kochany, co za scena! Otworzę ci zaraz po ostatniej arii.'],
          ['teodor', 'A ile będzie tych ostatnich?'],
          ['bociana', 'Dla ciebie? Trzy!'],
        ],
      },
      ['Zaraz, zanim zacznie śpiewać.', 'Po pierwszej arii.', 'Po trzeciej arii.'],
      2,
      [
        'Zaraz само по себе – «сейчас». А zaraz po…?',
        'Zaraz on its own is “in a moment”. What about zaraz po…?',
      ],
      [
        'Zaraz po ostatniej arii – «сразу после последней арии», а последних у Бочаны три. Ромео хотя бы пришёл летом.',
        'Zaraz po ostatniej arii: right after the last aria, and tonight there are three last ones. Romeo at least had a warm night.',
      ]
    ),
    write(
      [
        'Твоё пальто заперто у Бочаны в гримёрке. Объясни, в чём дело, и попроси найти для тебя минуту.',
        'Your coat is locked in Bociana’s dressing room. Explain, and ask her to find a minute for you.',
      ],
      'Mój płaszcz został w twojej garderobie, a na dworze jest mróz. Dasz radę mnie wcisnąć przed koncertem? Wystarczy minuta.',
      'Explains that the coat is in Bociana’s dressing room and asks her to find a moment for the learner, for example with wcisnąć, okienko or dasz radę.',
      [
        'Сначала главное: где пальто. Потом просьба: dasz radę…? или możesz mnie wcisnąć…?',
        'The main thing first: where the coat is. Then the request: dasz radę…? or możesz mnie wcisnąć…?',
      ],
      [
        'Занятому человеку говори главное сразу. Теодор начал со слов «это важно» и стоял до одиннадцати.',
        'With busy people, say the main thing first. Teodor began with “it’s important”, and he was out there until eleven.',
      ],
      [['bociana', 'Kochanie, szybko, jestem zajęta do północy! O co chodzi?']]
    ),
  ],
};

export const words: Words = {
  arii: ['арии', 'aria'],
  autografy: ['автографы', 'autographs'],
  bociany: ['Бочаны', 'Bociana'],
  'co za scena': ['какая сцена', 'what a scene'],
  czekał: ['ждал', 'was waiting'],
  'do domu': ['домой', 'home'],
  'jest czwarta': ['сейчас четыре', 'it’s four o’clock'],
  klucz: ['ключ', 'key'],
  kobietą: ['женщиной', 'a woman'],
  krzyczeć: ['кричать', 'to shout'],
  krzyczy: ['кричит', 'are shouting'],
  'która dziś śpiewa': ['которая сегодня поёт', 'who’s singing today'],
  lampki: ['гирлянды', 'the fairy lights'],
  marznie: ['мёрзнет', 'is freezing'],
  możesz: ['можешь', 'you can'],
  'mów szybko': ['говори быстро', 'tell me quickly'],
  'na balkonie': ['на балконе', 'on the balcony'],
  'o północy': ['в полночь', 'at midnight'],
  'odbiera kwiaty': ['принимает цветы', 'is collecting flowers'],
  ostatniej: ['последней', 'the last'],
  otworzy: ['откроет', 'will open the door for'],
  'otworzę ci': ['открою тебе', 'I’ll let you in'],
  'pan rudek': ['пан Рудек', 'Mr Rudek'],
  pisze: ['пишет', 'writes'],
  'po obiedzie': ['после обеда', 'after lunch'],
  'pod balkonem': ['под балконом', 'under the balcony'],
  rozdaję: ['раздаю', 'I hand out'],
  rozmawiasz: ['разговариваешь', 'you’re talking'],
  staje: ['встаёт', 'comes and stands'],
  straszliwie: ['страшно', 'terribly'],
  'tych ostatnich': ['этих последних', 'of these last ones'],
  'w mieszkaniu': ['в квартире', 'in the flat'],
  'w swojej garderobie': ['в своей гримёрке', 'in her dressing room'],
  wieszał: ['вешал', 'was hanging up'],
  woła: ['зовёт, кричит', 'calls out'],
  'wszyscy tak mówią': ['все так говорят', 'everybody says that'],
  'z balkonu': ['с балкона', 'from the balcony'],
  zamknęła: ['закрыла', 'closed'],
  zapasowy: ['запасной', 'spare'],
  'zapomniała o nim': ['забыла о нём', 'forgot about him'],
  'zaraz po': ['сразу после', 'right after'],
  zasnął: ['заснул', 'fell asleep'],
  'zdaniem bociany': ['по мнению Бочаны', 'in Bociana’s opinion'],
  śpiewa: ['поёт', 'sings'],
};
