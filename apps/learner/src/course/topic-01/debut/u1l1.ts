import type { Words } from '../../../concert/words.ts';
import { match, meaning, reply, scene, tiles, write, type Debut } from '../../author.ts';

/** Dzejson has toothache and an excuse for every hour. Karolina finds one that he cannot refuse. */
export const debut: Debut = {
  title: ['Зуб и расписание', 'A tooth and a timetable'],
  goal: [
    'Предложи время, откажись и скажи, когда сможешь.',
    'Suggest a time, turn one down and say when you can make it.',
  ],
  listening: { first: [2, 9], again: [6, 10] },
  tasks: [
    meaning(
      'Co Karolina chce powiedzieć?',
      {
        lines: [
          ['narrator', 'Dzejson niczego się nie boi. Oprócz dentystki. A właśnie boli go ząb.'],
          ['karolina', 'Dentystka, do której chodzę, ma jutro okienko.'],
          ['dzejson', 'To niech je zamknie, bo się przeziębi!'],
        ],
      },
      'okienko',
      [
        'Dentystka ma jutro wolne.',
        'Dentystka może go jutro przyjąć.',
        'W gabinecie trzeba zamknąć okno.',
      ],
      1,
      [
        'Джейсон делает вид, что речь о форточке. А что бывает у врача между двумя пациентами?',
        'Dzejson pretends it’s about a real window. What might a dentist have between two patients?',
      ],
      [
        'Mieć okienko – «иметь окно» в расписании, свободное время между делами. Mieć wolne – другое: в этот день вообще не работать.',
        'Mieć okienko is to have a gap between other things to do. Mieć wolne is different: it’s a day off.',
      ]
    ),
    meaning(
      'Jest za pięć ósma. Kto jeszcze pracuje?',
      {
        lines: [
          ['karolina', 'Dentystka przyjmuje dziś do ósmej. Dasz radę?'],
          ['dzejson', 'Strzygę dziś cały zespół metalowy, więc kończę najwcześniej o ósmej.'],
        ],
      },
      'najwcześniej',
      ['Tylko dentystka.', 'Tylko Dzejson.', 'Oboje.'],
      2,
      [
        'Za pięć ósma значит «без пяти восемь». Сравни, когда заканчивается приём и когда освободится Джейсон.',
        'Za pięć ósma means “five to eight”. Compare when the dentist finishes with when Dzejson can leave.',
      ],
      [
        'В 7:55 оба ещё работают. Стоматолог принимает до восьми (do ósmej), а Джейсон закончит самое раннее в восемь (najwcześniej o ósmej).',
        'At 7:55 both are still working. The dentist sees patients until eight (do ósmej), and Dzejson finishes at eight at the earliest (najwcześniej o ósmej).',
      ]
    ),
    tiles(
      [
        'Мне подходит любой день, в который стоматолог не работает.',
        'Any day when the dentist isn’t working suits me.',
      ],
      [
        'Pasuje mi każdy dzień, w którym dentystka nie pracuje.',
        'Mnie pasuje każdy dzień, w którym dentystka nie pracuje.',
        'Pasuje mi każdy dzień, w którym nie pracuje dentystka.',
        'Mnie pasuje każdy dzień, w którym nie pracuje dentystka.',
        'Każdy dzień, w którym dentystka nie pracuje, mi pasuje.',
        'Każdy dzień, w którym dentystka nie pracuje, pasuje mi.',
        'Każdy dzień, w którym nie pracuje dentystka, mi pasuje.',
        'Każdy dzień, w którym nie pracuje dentystka, pasuje mi.',
      ],
      'mnie który żaden',
      [
        '«День, в который…» отвечает на вопрос «когда?», и падеж в польском другой.',
        'Polish doesn’t say “a day when” here but “a day in which”.',
      ],
      [
        'Dzień, w którym… – «день, в который…», но падеж местный. Подходит кому? – mi, а в начале фразы mnie: mnie pasuje…',
        'Dzień, w którym… is literally “a day in which…”. “To me” is mi, or mnie at the start of a sentence: mnie pasuje…',
      ]
    ),
    meaning(
      'Czy dentystka przyjmie Dzejsona w środę?',
      {
        lines: [
          ['dzejson', 'W środę? Szkoda, na pewno wszystko zajęte.'],
          ['karolina', 'Zajęte. Ale dentystka cię wciśnie.'],
        ],
      },
      'wciśnie',
      [
        'Nie, nie ma już miejsc.',
        'Tak, znajdzie dla niego chwilę.',
        'Nie, przełoży wizytę na później.',
      ],
      1,
      [
        'Представь полный автобус и ещё одного пассажира.',
        'Think of a full lift and one more passenger.',
      ],
      [
        'Wcisnąć kogoś – «втиснуть»: в плотное расписание, а то и на полный диван. Мест нет, но минута найдётся.',
        'Wcisnąć kogoś is to squeeze somebody in, on a full day as well as on a full sofa.',
      ]
    ),
    match(
      [
        ['mam okienko', 'у меня есть окно', 'I’ve got a free slot'],
        ['mam wolne', 'у меня выходной', 'I’ve got the day off'],
        ['nie dam rady', 'у меня не получится', 'I can’t make it'],
        ['najwcześniej', 'самое раннее', 'at the earliest'],
        ['najpóźniej', 'самое позднее', 'at the latest'],
      ],
      [
        'Okienko – это час или два, а wolne – целый день.',
        'Okienko is an hour or so, wolne is the whole day.',
      ],
      [
        'Dać radę – «справиться», поэтому nie dam rady – «у меня не получится», а не «не дам совета».',
        'Dać radę is to manage. Rada also means “advice”, but nobody is refusing any here.',
      ]
    ),
    tiles(
      [
        'Джейсон занят до пятницы, а потом само пройдёт.',
        'Dzejson is busy until Friday, and then it’ll go away by itself.',
      ],
      [
        'Dzejson jest zajęty do piątku, a potem samo przejdzie.',
        'Dzejson jest zajęty do piątku, a potem przejdzie samo.',
        'Dzejson do piątku jest zajęty, a potem samo przejdzie.',
        'Dzejson do piątku jest zajęty, a potem przejdzie samo.',
        'Dzejson jest do piątku zajęty, a potem samo przejdzie.',
        'Dzejson jest do piątku zajęty, a potem przejdzie samo.',
        'Do piątku Dzejson jest zajęty, a potem samo przejdzie.',
        'Do piątku Dzejson jest zajęty, a potem przejdzie samo.',
      ],
      'piątek przyjdzie sam',
      [
        'Пройдёт или придёт? Разница в одной букве.',
        'Two of the tiles differ by one letter. One is “to come”, the other “to pass”.',
      ],
      [
        'Przejdzie – «пройдёт», przyjdzie – «придёт». А после do нужен родительный падеж: do piątku.',
        'Przejdzie is “it’ll pass”, przyjdzie is “he’ll come”. After do, piątek turns into piątku.',
      ]
    ),
    reply(
      ['Спроси, подойдёт ли Джейсону четверг.', 'Ask Dzejson whether Thursday suits him.'],
      [
        [
          'dzejson',
          'Dobra, pójdę do dentystki, ale tylko z tobą! Ja się nie boję, po prostu sam nie trafię. Kiedy idziemy?',
        ],
      ],
      [
        'Pasuje ci czwartek?',
        'Czwartek ci pasuje?',
        'Czy pasuje ci czwartek?',
        'Czy czwartek ci pasuje?',
        'Czy ci pasuje czwartek?',
        'Tobie pasuje czwartek?',
        'Pasuje ci w czwartek?',
        'W czwartek ci pasuje?',
        'Czy pasuje ci w czwartek?',
        'Czy w czwartek ci pasuje?',
        'Będzie ci pasował czwartek?',
        'Czy będzie ci pasował czwartek?',
        'Czwartek będzie ci pasował?',
        'Pasowałby ci czwartek?',
        'Czy pasowałby ci czwartek?',
        'Odpowiada ci czwartek?',
        'Czwartek ci odpowiada?',
        'Czy odpowiada ci czwartek?',
        'Może w czwartek?',
        'Może czwartek?',
        'A może w czwartek?',
        'A może czwartek?',
        'Może być czwartek?',
        'Może być w czwartek?',
      ],
      [
        'Четверг здесь подлежащее, а Джейсон – «тебе».',
        'Thursday is the subject here, and “him” turns into “to you”.',
      ],
      [
        'Pasuje ci czwartek? – коротко и по-дружески. Можно и с предлогом: pasuje ci w czwartek?',
        'Pasuje ci czwartek? is short and friendly. With a preposition it works too: pasuje ci w czwartek?',
      ]
    ),
    scene(
      'Po co Karolina to mówi?',
      {
        lines: [
          ['narrator', 'Dzejson dalej boi się dentystki, więc Karolina zmienia plan.'],
          ['karolina', 'Dentystka szuka fryzjera. Mówi, że w całym mieście nie ma dobrego.'],
          ['dzejson', 'Jak to nie ma? Kiedy jej pasuje?'],
          ['karolina', 'Dziś o szóstej, w jej gabinecie. Weź nożyczki.'],
        ],
      },
      [
        'Żeby Dzejson sam przyszedł do gabinetu.',
        'Żeby dentystka miała wreszcie ładną fryzurę.',
        'Żeby Dzejson zarobił na leczenie zęba.',
      ],
      0,
      [
        'Чего Джейсон боится, а чем гордится?',
        'What is Dzejson afraid of, and what is he proud of?',
      ],
      [
        'Страх она обходит через гордость: в кабинет Джейсон прибежит сам, да ещё с ножницами. Jak to nie ma? – «как это нет?!»',
        'She gets round his fear by way of his pride, and he’ll walk into the surgery by himself. Jak to nie ma? What do you mean, there isn’t one?',
      ]
    ),
    scene(
      'Jak skończyła się wizyta?',
      {
        lines: [
          ['narrator', 'Dzejson wraca od dentystki.'],
          [
            'dzejson',
            'Powiedziała, że włosy mogą poczekać, a ząb nie! Gdybym wiedział, uciekłbym przez okno.',
          ],
          ['karolina', 'I jak ząb?'],
          ['dzejson', 'Jaki ząb?'],
        ],
      },
      [
        'Dzejson uciekł przez okno.',
        'Dentystka zajęła się zębem.',
        'Dentystka ma już nową fryzurę.',
      ],
      1,
      [
        'Убежал ли он на самом деле? Обрати внимание на -bym.',
        'Did he really run away? Mind the ending -bym.',
      ],
      [
        'Gdybym wiedział, uciekłbym – «если бы я знал, убежал бы». Не знал, вот и не убежал, а про зуб уже и думать забыл.',
        'Gdybym wiedział, uciekłbym: if I’d known, I’d have run away. He didn’t know, so he stayed, and the tooth is history.',
      ]
    ),
    write(
      [
        'В семь утра ты не сможешь. Откажись, назови причину и предложи другое время.',
        'Seven in the morning is no good. Say no, give a reason and suggest another time.',
      ],
      'Niestety o siódmej nie dam rady, bo odprowadzam dzieci do szkoły. Pasuje mi czwartek, najwcześniej o czwartej.',
      'Turns down tomorrow at seven, gives any reason and suggests another day or hour.',
      [
        'Отказ, причина, своё время: nie dam rady…, bo…, pasuje mi…',
        'A no, a reason, a time of your own: nie dam rady…, bo…, pasuje mi…',
      ],
      [
        'Причина и новое время превращают «нет» в договорённость. И никто не подумает, что дело в страхе.',
        'With a reason and a new time, a no becomes an arrangement. And nobody will think you’re scared.',
      ],
      [['karolina', 'Dentystka pytała też o ciebie. Ma okienko jutro o siódmej rano. Pasuje ci?']]
    ),
  ],
};

export const words: Words = {
  'boi się': ['боится', 'is afraid of'],
  dentystka: ['стоматолог', 'the dentist'],
  dentystki: ['стоматолога', 'the dentist'],
  'do której chodzę': ['к которой я хожу', 'whom I go to'],
  dobrego: ['хорошего', 'a good one'],
  'gdybym wiedział': ['если бы я знал', 'if I’d known'],
  'jak to nie ma': ['как это нет', 'what do you mean, there isn’t'],
  'jej pasuje': ['ей подходит', 'suits her'],
  mogą: ['могут', 'can'],
  'niczego się nie boi': ['ничего не боится', 'isn’t afraid of anything'],
  'nie trafię': ['не найду дорогу', 'I won’t find the way'],
  'niech je zamknie': ['пусть закроет его', 'let her close it'],
  oprócz: ['кроме', 'except'],
  'przez okno': ['через окно', 'through the window'],
  przyjmie: ['примет', 'will see'],
  przyjmuje: ['принимает', 'sees patients'],
  pytała: ['спрашивала', 'was asking'],
  pójdę: ['пойду', 'I’ll go'],
  'się nie boję': ['не боюсь', 'I’m not scared'],
  'się przeziębi': ['простудится', 'she’ll catch a cold'],
  'szuka fryzjera': ['ищет парикмахера', 'is looking for a hairdresser'],
  uciekłbym: ['я убежал бы', 'I would have run away'],
  'w całym mieście': ['во всём городе', 'in the whole town'],
  'w jej gabinecie': ['в её кабинете', 'in her surgery'],
  'wraca od dentystki': ['возвращается от стоматолога', 'is back from the dentist'],
  zajęte: ['занято', 'taken'],
  'zespół metalowy': ['метал-группу', 'heavy metal band'],
  zmienia: ['меняет', 'changes'],
};
