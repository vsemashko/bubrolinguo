import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, scene, sort, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Mieć na myśli: what somebody means
  [
    easier(
      meaning(
        'O co pyta mąż?',
        { context: 'Żona: „Ktoś powinien wynieść śmieci”. Mąż: „Masz na myśli sąsiada?”' },
        'masz na myśli',
        ['Co żona myśli o sąsiedzie.', 'Czy sąsiad ma to zrobić.', 'Czy sąsiad jest w domu.'],
        1,
        [
          'Муж прекрасно понял, о ком речь. Но вдруг повезёт?',
          'He knows exactly who she means. But it’s worth a try.',
        ],
        [
          'Masz na myśli sąsiada? – «ты имеешь в виду соседа?». Но ktoś powinien… в семье почти всегда значит «ты».',
          'Masz na myśli sąsiada? is “Do you mean the neighbour?”. Nice try: at home, ktoś powinien… nearly always means “you”.',
        ]
      )
    ),
    meaning(
      'Którą nogę podniósł klient?',
      { lines: [['dzejson', 'Lewa noga w górę! Nie, mam na myśli tę drugą lewą!']] },
      'mam na myśli',
      ['Prawą.', 'Lewą.', 'Obie.'],
      0,
      ['Джейсон недоволен. Что пошло не так?', 'Dzejson isn’t happy. What went wrong?'],
      [
        'Mam na myśli – «я имею в виду». Двух левых ног не бывает: клиент поднял правую, вот тренер и просит «другую левую».',
        'Mam na myśli is “I mean”. Nobody has two left legs: the client has raised his right, so Dzejson asks for “the other left”.',
      ]
    ),
    harder(
      meaning(
        'Co lekarz miał na myśli?',
        {
          context:
            'Lekarz zalecił mi więcej ruchu. Stoję w korku i coś czuję, że nie to miał na myśli.',
        },
        'miał na myśli',
        ['Więcej jazdy samochodem.', 'Więcej snu i odpoczynku.', 'Więcej sportu i spacerów.'],
        2,
        [
          'У слова ruch два значения. Какое выпишет врач?',
          'Ruch has two meanings. Which one would a doctor prescribe?',
        ],
        [
          'Nie to miał na myśli – «не это он имел в виду». Ruch, как и «движение», бывает и на дороге, и в спортзале, а врачам ближе второе.',
          'Nie to miał na myśli is “that’s not what he meant”. Ruch can be traffic or exercise, and doctors tend to prefer the second kind.',
        ]
      )
    ),
  ],
  // 2. Mieć na myśli in sentences: whom or what goes in the accusative
  [
    easier(
      tiles(
        ['Я имею в виду ту, в очках.', 'I mean the one in glasses.'],
        [
          'Mam na myśli tę w okularach.',
          'Tę w okularach mam na myśli.',
          'Mam tę w okularach na myśli.',
          'Na myśli mam tę w okularach.',
        ],
        'ta okulary myślę',
        [
          'Иметь в виду кого? Падеж тот же, что и в русском.',
          'Which case does mieć na myśli take?',
        ],
        [
          'Mam na myśli кого? – tę, винительный падеж. Показывать пальцем невежливо, а очки – отличная примета.',
          'Mam na myśli takes the accusative: tę, not ta. Pointing is rude, so thank goodness for glasses.',
        ]
      )
    ),
    tiles(
      ['Красивый пони, но мы имели в виду хомяка.', 'Lovely pony, but we had a hamster in mind.'],
      [
        'Piękny kucyk, ale mieliśmy na myśli chomika.',
        'Piękny kucyk, ale chomika mieliśmy na myśli.',
        'Piękny kucyk, ale na myśli mieliśmy chomika.',
        'Piękny kucyk, ale mieliśmy chomika na myśli.',
        'Kucyk piękny, ale mieliśmy na myśli chomika.',
        'Kucyk piękny, ale chomika mieliśmy na myśli.',
        'Kucyk piękny, ale na myśli mieliśmy chomika.',
        'Kucyk piękny, ale mieliśmy chomika na myśli.',
      ],
      'chomik chomikiem myśl',
      [
        'Хомяк живой, и для падежа это важно.',
        'A hamster is alive, and in Polish grammar that matters.',
      ],
      [
        'Mieć na myśli кого? – chomika: у живых существ мужского рода винительный падеж как родительный. Пони придётся вернуть.',
        'Mieć na myśli takes the accusative, where a masculine animal gets the ending -a: chomika. The pony will have to go back.',
      ]
    ),
    harder(
      tiles(
        [
          'Он обещал мне звезду с неба, но, кажется, имел в виду ту, что с ёлки.',
          'He promised me a star from the sky, but I think he meant the one from the Christmas tree.',
        ],
        [
          'Obiecał mi gwiazdkę z nieba, ale chyba miał na myśli tę z choinki.',
          'Obiecał mi gwiazdkę z nieba, ale miał chyba na myśli tę z choinki.',
          'Obiecał mi gwiazdkę z nieba, ale miał na myśli chyba tę z choinki.',
          'Obiecał mi gwiazdkę z nieba, ale na myśli miał chyba tę z choinki.',
          'Obiecał mi gwiazdkę z nieba, ale chyba na myśli miał tę z choinki.',
          'Obiecał mi gwiazdkę z nieba, ale chyba miał tę z choinki na myśli.',
          'Obiecał mi gwiazdkę z nieba, ale miał chyba tę z choinki na myśli.',
          'Obiecał mi gwiazdkę z nieba, ale chyba tę z choinki miał na myśli.',
          'Obiecał mi gwiazdkę z nieba, ale tę z choinki chyba miał na myśli.',
          'Obiecał mi gwiazdkę z nieba, ale tę z choinki miał chyba na myśli.',
          'Obiecał mi gwiazdkę z nieba, ale na myśli chyba miał tę z choinki.',
          'Gwiazdkę z nieba mi obiecał, ale chyba miał na myśli tę z choinki.',
          'Gwiazdkę z nieba mi obiecał, ale miał chyba na myśli tę z choinki.',
        ],
        'gwiazdka ta niebo',
        ['Две звезды, и обе в винительном падеже.', 'Two stars, both in the accusative.'],
        [
          'Obiecywać gwiazdkę z nieba – обещать невозможное. А miał na myśli какую? – tę z choinki, винительный падеж.',
          'To promise somebody gwiazdkę z nieba is to promise them the moon. After miał na myśli you need the accusative: tę z choinki.',
        ]
      )
    ),
  ],
  // 3. Chodzi o: what somebody wants or is talking about
  [
    easier(
      meaning(
        'Co znaczy „o co mu chodzi”?',
        { context: 'Kot miauczy od godziny. O co mu chodzi?' },
        'o co mu chodzi',
        ['Dokąd on idzie?', 'Jak długo miauczy?', 'Czego on chce?'],
        2,
        [
          'Он сидит у пустой миски и смотрит на тебя.',
          'He’s sitting by an empty bowl and staring at you.',
        ],
        [
          'O co mu chodzi? – «чего он хочет?». Ходьба тут ни при чём, а с котами ответ почти всегда один: еда.',
          'O co mu chodzi? is “What does he want?” and has nothing to do with walking. With cats, the answer is nearly always food.',
        ]
      )
    ),
    meaning(
      'Z czym Bociana przyszła do lekarza?',
      {
        lines: [['bociana', 'Panie doktorze, chodzi o mój głos. Sąsiedzi przestali narzekać!']],
      },
      'chodzi o',
      ['Ze skargą na sąsiadów.', 'Z obawą o swój głos.', 'Z prośbą o ciszę.'],
      1,
      [
        'Раньше соседи жаловались на её пение. И вдруг тишина…',
        'The neighbours used to complain about her singing. And now, silence…',
      ],
      [
        'Chodzi o mój głos – дело в моём голосе. Соседи молчат, и Бочана решила, что поёт уже не так громко.',
        'Chodzi o mój głos: it’s about my voice. The neighbours have gone quiet, so Bociana thinks she isn’t loud enough any more.',
      ]
    ),
    harder(
      meaning(
        'Czego nie wie wnuczka?',
        {
          context:
            'Babcia pyta, kiedy będą dzieci. Nie wiem, czy chodzi jej o obiad, czy o naszą przyszłość.',
        },
        'chodzi jej o',
        [
          'O co babcia naprawdę pyta.',
          'O której babcia podaje obiad.',
          'Ile dzieci zaprosiła babcia.',
        ],
        0,
        [
          '«Сегодня в два» или «мы ещё думаем»?',
          '“Today at two” or “we’re still thinking about it”?',
        ],
        [
          'Kiedy będą dzieci? – и «когда придут?», и «когда появятся?». Chodzi jej o… – она имеет в виду…',
          'Kiedy będą dzieci? can mean “When will the kids be here?” or “When will you have kids?”. Chodzi jej o… is “she means…”.',
        ]
      )
    ),
  ],
  // 4. Chodzi o in sentences: the accusative
  [
    easier(
      tiles(
        ['Речь не всегда о тебе!', 'It’s not always about you!'],
        [
          'Nie zawsze chodzi o ciebie!',
          'Nie zawsze o ciebie chodzi!',
          'Nie chodzi zawsze o ciebie!',
          'Nie o ciebie zawsze chodzi!',
          'O ciebie nie zawsze chodzi!',
        ],
        'tobie ty chodzisz',
        [
          'Кто-то принял на свой счёт даже прогноз погоды. Какой падеж нужен после chodzi o?',
          'Somebody’s even taken the weather forecast personally. Which case comes after chodzi o?',
        ],
        [
          'Chodzi o kogo? – o ciebie, винительный падеж. O tobie бывает после mówić: mówimy o tobie.',
          'Chodzi o takes the accusative: o ciebie. O tobie goes with mówić: mówimy o tobie, “we’re talking about you”.',
        ]
      )
    ),
    tiles(
      ['Речь шла о двух копиях, а не о двухстах!', 'I meant two copies, not two hundred!'],
      [
        'Chodziło mi o dwie kopie, a nie o dwieście!',
        'Chodziło mi o dwie kopie, a nie dwieście!',
        'Chodziło mi o dwie kopie, nie o dwieście!',
        'Chodziło mi o dwie kopie, nie dwieście!',
        'Chodziło o dwie kopie, a nie o dwieście!',
        'Chodziło o dwie kopie, a nie dwieście!',
        'Chodziło o dwie kopie, nie o dwieście!',
        'Chodziło o dwie kopie, nie dwieście!',
        'O dwie kopie mi chodziło, a nie o dwieście!',
        'O dwie kopie mi chodziło, a nie dwieście!',
        'O dwie kopie mi chodziło, nie o dwieście!',
        'O dwie kopie mi chodziło, nie dwieście!',
        'O dwie kopie chodziło mi, a nie o dwieście!',
        'O dwie kopie chodziło, a nie o dwieście!',
        'Nie o dwieście mi chodziło, a o dwie kopie!',
        'Nie chodziło mi o dwieście, a o dwie kopie!',
      ],
      'dwóch kopiach chodziły',
      [
        'Принтер гудит уже час. По-русски «о двух копиях», а по-польски падеж другой.',
        'The printer’s been going for an hour. Which case does chodziło mi o take?',
      ],
      [
        'После chodziło mi o нужен винительный падеж: dwie kopie. Dwie и dwieście на слух похожи, а бумаги уходит в сто раз больше.',
        'Chodziło mi o takes the accusative: dwie kopie. Dwie and dwieście sound alike, but one of them empties the printer.',
      ]
    ),
    harder(
      tiles(
        [
          'Дело в том, что у моего кота аллергия на мою девушку.',
          'The thing is, my cat’s allergic to my girlfriend.',
        ],
        [
          'Chodzi o to, że mój kot jest uczulony na moją dziewczynę.',
          'Chodzi o to, że mój kot uczulony jest na moją dziewczynę.',
          'Chodzi o to, że mój kot na moją dziewczynę jest uczulony.',
          'Chodzi o to, że mój kot jest na moją dziewczynę uczulony.',
          'Chodzi o to, że na moją dziewczynę mój kot jest uczulony.',
          'Chodzi o to, że na moją dziewczynę uczulony jest mój kot.',
          'Chodzi o to, że na moją dziewczynę jest uczulony mój kot.',
          'O to chodzi, że mój kot jest uczulony na moją dziewczynę.',
        ],
        'tym mojej uczulona',
        [
          '«Дело в том, что…» по-польски умещается в четыре слова.',
          '“The thing is…” takes four short words in Polish.',
        ],
        [
          'Chodzi o to, że… – дело в том, что… После chodzi o и здесь винительный: o to, а не o tym. Спорить с котом бесполезно.',
          'Chodzi o to, że… is “the thing is…”, and uczulony na takes the accusative: na moją dziewczynę. There’s no arguing with a cat.',
        ]
      )
    ),
  ],
  // 5. Czyli: the same thing in other words
  [
    easier(
      meaning(
        'Ile osób przedstawia mama?',
        { context: 'To mój brat, czyli twój wujek.' },
        'czyli',
        ['Jedną osobę.', 'Dwie osoby.', 'Trzy osoby.'],
        0,
        ['Кем тебе приходится мамин брат?', 'What do you call your mum’s brother?'],
        [
          'Czyli – «то есть»: мамин брат и есть твой дядя. Человек один, а названий у него два.',
          'Czyli means “that is”: Mum’s brother is your uncle. One man, two names for him.',
        ]
      )
    ),
    meaning(
      'Kto naprawdę przygotuje obiad?',
      { context: 'Dziś gotuje tata, czyli zamawiamy pizzę.' },
      'czyli',
      ['Tata z dziećmi.', 'Kucharz w pizzerii.', 'Mama po pracy.'],
      1,
      ['Что в этой семье значит «готовит папа»?', 'What does “Dad’s cooking” mean in this family?'],
      [
        'Czyli здесь «другими словами»: папа готовит, другими словами, звонит в пиццерию.',
        'Here czyli is “in other words”: Dad’s cooking, in other words, Dad’s on the phone to the pizzeria.',
      ]
    ),
    harder(
      meaning(
        'Kiedy jest impreza?',
        {
          listen:
            'Przyjdę w sobotę, czyli dzień po imprezie. Będzie cicho i na pewno zostanie sałatka.',
          actor: 'rudek',
        },
        'czyli',
        ['W piątek.', 'W sobotę.', 'W niedzielę.'],
        0,
        [
          'В субботу придёт Рудек. А остальные гости?',
          'Rudek’s coming on Saturday. What about the other guests?',
        ],
        [
          'Суббота – dzień po imprezie, значит, вечеринка в пятницу. Рудек любит праздники, с которых все уже ушли.',
          'Saturday is dzień po imprezie, the day after, so the party’s on Friday. Rudek prefers a party once everyone’s gone home.',
        ]
      )
    ),
  ],
  // 6. Czyli in sentences: checking and summing up
  [
    easier(
      tiles(
        ['То есть утюг всё ещё включён?', 'So the iron’s still on?'],
        [
          'Czyli żelazko wciąż jest włączone?',
          'Czyli żelazko jest wciąż włączone?',
          'Czyli żelazko wciąż włączone?',
          'Czyli wciąż jest włączone żelazko?',
          'Czyli wciąż włączone jest żelazko?',
          'Czyli wciąż żelazko jest włączone?',
          'Czyli jest wciąż włączone żelazko?',
        ],
        'włączony żelazku być',
        [
          'Самолёт только что взлетел. И какого рода żelazko?',
          'Your plane has just taken off. And what gender is żelazko?',
        ],
        [
          'Żelazko среднего рода, поэтому włączone, а wciąż – «всё ещё». После такого вопроса обычно звонят соседям.',
          'Żelazko is neuter, hence włączone, and wciąż is “still”. After a question like that, people usually ring the neighbours.',
        ]
      )
    ),
    tiles(
      [
        'То есть я несу два чемодана, а ты телефон?',
        'So I’m carrying two suitcases, and you’re carrying your phone?',
      ],
      [
        'Czyli ja niosę dwie walizki, a ty telefon?',
        'Czyli ja niosę dwie walizki, a telefon ty?',
        'Czyli ja dwie walizki niosę, a ty telefon?',
        'Czyli ja dwie walizki niosę, a telefon ty?',
        'Czyli dwie walizki niosę ja, a ty telefon?',
        'Czyli dwie walizki niosę ja, a telefon ty?',
        'Czyli dwie walizki ja niosę, a ty telefon?',
        'Czyli dwie walizki ja niosę, a telefon ty?',
        'Czyli niosę dwie walizki, a ty telefon?',
      ],
      'dwa walizek telefonu',
      [
        'Отпуск начинается прекрасно. А какого рода walizka?',
        'The holiday’s off to a great start. And what gender is walizka?',
      ],
      [
        'Чемодан – он, а walizka – она, поэтому dwie walizki. Czyli тут вежливо заменяет вопрос «Ты серьёзно?».',
        'Walizka is feminine, so it’s dwie walizki, not dwa. Here czyli is a polite way of asking “Are you serious?”.',
      ]
    ),
    harder(
      tiles(
        [
          'То есть, чтобы получить справку, мне сначала нужно принести эту же справку?',
          'So to get the certificate, I first have to bring the very same certificate?',
        ],
        [
          'Czyli żeby dostać zaświadczenie, muszę najpierw przynieść to samo zaświadczenie?',
          'Czyli żeby dostać zaświadczenie, najpierw muszę przynieść to samo zaświadczenie?',
          'Czyli żeby dostać zaświadczenie, muszę przynieść najpierw to samo zaświadczenie?',
          'Czyli żeby dostać zaświadczenie, muszę najpierw to samo zaświadczenie przynieść?',
          'Czyli żeby dostać zaświadczenie, najpierw muszę to samo zaświadczenie przynieść?',
          'Czyli żeby dostać zaświadczenie, muszę to samo zaświadczenie najpierw przynieść?',
          'Czyli żeby dostać zaświadczenie, najpierw to samo zaświadczenie muszę przynieść?',
          'Czyli żeby dostać zaświadczenie, to samo zaświadczenie muszę najpierw przynieść?',
          'Czyli żeby dostać zaświadczenie, to samo zaświadczenie najpierw muszę przynieść?',
          'Czyli żeby dostać zaświadczenie, muszę przynieść to samo zaświadczenie najpierw?',
          'Czyli żeby zaświadczenie dostać, muszę najpierw przynieść to samo zaświadczenie?',
          'Czyli żeby zaświadczenie dostać, najpierw muszę przynieść to samo zaświadczenie?',
          'Czyli muszę najpierw przynieść zaświadczenie, żeby dostać to samo zaświadczenie?',
          'Czyli najpierw muszę przynieść zaświadczenie, żeby dostać to samo zaświadczenie?',
          'Czyli muszę przynieść najpierw zaświadczenie, żeby dostać to samo zaświadczenie?',
          'Czyli muszę najpierw przynieść to samo zaświadczenie, żeby dostać zaświadczenie?',
          'Czyli najpierw muszę przynieść to samo zaświadczenie, żeby dostać zaświadczenie?',
        ],
        'dostanę ten zaświadczeniu',
        [
          'После żeby здесь инфинитив. А какого рода zaświadczenie?',
          'Here żeby takes an infinitive. And what gender is zaświadczenie?',
        ],
        [
          'Żeby dostać – чтобы получить, а zaświadczenie среднего рода, поэтому to samo. Справка для справки: обычный день в госучреждении.',
          'Żeby dostać is “in order to get”, and zaświadczenie is neuter, hence “to samo”. A form to get a form: just another day at a government office.',
        ]
      )
    ),
  ],
  // 7. Dobrze rozumiem, że: a polite way to check
  [
    easier(
      gap(
        'Dobrze rozumiem, ___ pies też potrzebuje biletu?',
        ['co', 'że', 'żeby'],
        1,
        [
          'Контролёр заглядывает под сиденье. А нужное слово просто соединяет две части предложения.',
          'The ticket inspector’s looking under your seat. The missing word simply links the two halves of the sentence.',
        ],
        [
          'Rozumiem, że… – понимаю, что…, а co – это «что именно»: rozumiem, co mówisz. Билет на дальний поезд собаке, кстати, и правда нужен.',
          'Rozumiem, że… is “I understand that…”, while co is “what”: rozumiem, co mówisz. And yes, on a Polish long-distance train a dog does need a ticket.',
        ]
      )
    ),
    sort(
      [
        'Dobrze rozumiem, że nikt z nas nie ma klucza?',
        'Dobrze rozumiem, że nikt z nas klucza nie ma?',
        'Dobrze rozumiem, że klucza nikt z nas nie ma?',
        'Dobrze rozumiem, że klucza nie ma nikt z nas?',
        'Dobrze rozumiem, że nie ma klucza nikt z nas?',
        'Dobrze rozumiem, że z nas nikt nie ma klucza?',
        'Dobrze rozumiem, że nikt nie ma z nas klucza?',
        'Dobrze rozumiem, że z nas nikt klucza nie ma?',
        'Dobrze rozumiem, że klucza z nas nikt nie ma?',
        'Dobrze rozumiem, że klucza nie ma z nas nikt?',
        'Dobrze rozumiem, że z nas klucza nikt nie ma?',
        'Dobrze rozumiem, że nie ma nikt z nas klucza?',
        'Rozumiem dobrze, że nikt z nas nie ma klucza?',
        'Że nikt z nas nie ma klucza, dobrze rozumiem?',
      ],
      [
        'Компания друзей стоит у запертого дачного домика.',
        'A group of friends is standing outside a locked holiday cottage.',
      ],
      [
        'Рядом с nikt нужно и nie: nikt z nas nie ma. А после nie ma – родительный падеж: klucza.',
        'Nikt needs nie as well: nikt z nas nie ma. And nie ma takes the genitive: klucza.',
      ]
    ),
    harder(
      gap(
        '___ dobrze rozumiem, to nowa winda działa bez zarzutu, ale na razie tylko na parterze.',
        ['Gdyby', 'Czy', 'Jeśli'],
        2,
        [
          'После запятой стоит to, а не że. И вопросительного знака в конце нет.',
          'After the comma there’s to, not że. And there’s no question mark at the end.',
        ],
        [
          'Jeśli dobrze rozumiem, to… – «если я правильно понимаю, то…», а с czy нужно że: czy dobrze rozumiem, że…? Лифт, который никуда не едет, – просто маленькая комната.',
          'Jeśli dobrze rozumiem, to… works like “if…, then…”, while czy needs że: czy dobrze rozumiem, że…? And a lift that doesn’t go anywhere is just a small room.',
        ]
      )
    ),
  ],
  // 8. Przesłyszeć się: to hear something else
  [
    easier(
      meaning(
        'Co Teodor chce sprawdzić?',
        {
          lines: [
            ['rudek', 'Od maja będzie pan zarabiał o sto złotych więcej.'],
            ['teodor', 'Przesłyszałem się? Naprawdę dostaję podwyżkę?'],
          ],
        },
        'przesłyszałem się',
        ['Czy podwyżka będzie w maju.', 'Czy dostał już wypłatę.', 'Czy dobrze usłyszał.'],
        2,
        ['Новость слишком хороша, чтобы сразу поверить.', 'The news sounds too good to be true.'],
        [
          'Przesłyszałem się? – мне не послышалось? Так переспрашивают, когда не верят своим ушам.',
          'Przesłyszałem się? is “Did I mishear?”. You say it when you can’t believe your ears.',
        ]
      )
    ),
    meaning(
      'Dlaczego Teodor wrócił bez bułek?',
      {
        lines: [
          ['szarlotka', 'Mamy ser, mamy masło. A gdzie pieczywo na śniadanie?'],
          ['teodor', 'Miałem kupić bułki, ale się przesłyszałem. Za to mamy dwie nowe półki!'],
        ],
      },
      'się przesłyszałem',
      ['Pomylił dwa słowa.', 'Zgubił listę zakupów.', 'Nie znalazł piekarni.'],
      0,
      ['Сравни первые звуки в bułki и półki.', 'Compare the first sounds in bułki and półki.'],
      [
        'Przesłyszałem się значит «я ослышался». Вместо bułki, булочек, Теодор услышал półki, полки.',
        'Przesłyszałem się means “I misheard”. Teodor heard półki, shelves, instead of bułki, bread rolls.',
      ]
    ),
    harder(
      meaning(
        'Czego dowiaduje się słuchacz o nagrodzie?',
        {
          lines: [
            ['professor', 'Czy dobrze usłyszałem? Można wygrać krowę?'],
            [
              'karolina',
              'Nie przesłyszał się pan! Główna nagroda w naszym konkursie to krowa. Niestety tylko odbiór osobisty.',
            ],
          ],
        },
        'nie przesłyszał się pan',
        [
          'Że krowę dostarczą mu do domu.',
          'Że po krowę musi przyjechać.',
          'Że dostanie pieniądze zamiast krowy.',
        ],
        1,
        ['Уточни, кто должен ехать за призом.', 'Who has to travel to collect the prize?'],
        [
          'Nie przesłyszał się pan значит «вы не ослышались». Приз и правда корова, а odbiór osobisty значит, что за ней придётся приехать лично.',
          'Nie przesłyszał się pan means “you heard correctly”. The prize really is a cow, and odbiór osobisty means the winner has to collect it in person.',
        ]
      )
    ),
  ],
  // 9. Nieporozumienie: a misunderstanding
  [
    easier(
      tiles(
        ['Мы познакомились из-за одного недоразумения.', 'We met because of a misunderstanding.'],
        [
          'Poznaliśmy się przez jedno nieporozumienie.',
          'Poznaliśmy się przez nieporozumienie.',
          'Przez jedno nieporozumienie się poznaliśmy.',
          'Przez jedno nieporozumienie poznaliśmy się.',
          'Przez nieporozumienie się poznaliśmy.',
        ],
        'jednego nieporozumienia poznać',
        [
          'Przez здесь «из-за», но падеж другой.',
          'Here przez is “because of”. Which case does it take?',
        ],
        [
          'После przez – винительный падеж: przez jedno nieporozumienie. Многие романы начались со слов «Ой, это ваш зонт?».',
          'Przez takes the accusative: przez jedno nieporozumienie. Plenty of couples began with “Sorry, is that your umbrella?”.',
        ]
      )
    ),
    tiles(
      [
        'Это недоразумение, я здесь только убираю.',
        'This is a misunderstanding, I just clean here.',
      ],
      [
        'To nieporozumienie, ja tu tylko sprzątam.',
        'To nieporozumienie, ja tylko tu sprzątam.',
        'To nieporozumienie, ja tylko sprzątam tu.',
        'To nieporozumienie, ja tu sprzątam tylko.',
        'To nieporozumienie, ja sprzątam tu tylko.',
        'To nieporozumienie, tu ja tylko sprzątam.',
        'To nieporozumienie, tu tylko sprzątam.',
        'To nieporozumienie, tylko tu sprzątam.',
        'To nieporozumienie, tylko sprzątam tu.',
        'To nieporozumienie, sprzątam tu tylko.',
        'Ja tu tylko sprzątam, to nieporozumienie.',
        'Ja tylko tu sprzątam, to nieporozumienie.',
      ],
      'nieporozumieniu sprzątać mnie',
      [
        'Только убираю или только я? Следи за tylko.',
        'Only cleaning, or only me? Watch where tylko goes.',
      ],
      [
        'Tylko обычно стоит перед тем, к чему относится: tylko sprzątam. Ja tu tylko sprzątam – крылатая фраза, вроде «моё дело маленькое».',
        'Tylko usually goes before the word it limits: tylko sprzątam. Ja tu tylko sprzątam is a famous Polish line, much like “Don’t ask me, I just work here”.',
      ]
    ),
    harder(
      tiles(
        [
          'Достаточно, чтобы муж говорил о машине, а жена – о брате, и недоразумение готово.',
          'All it takes is the husband talking about the car and the wife about her brother, and there’s your misunderstanding.',
        ],
        [
          'Wystarczy, że mąż mówi o samochodzie, a żona o bracie, i nieporozumienie gotowe.',
          'Wystarczy, że mąż mówi o samochodzie, a żona o bracie, i gotowe nieporozumienie.',
          'Wystarczy, że mąż mówi o samochodzie, żona o bracie, i nieporozumienie gotowe.',
          'Wystarczy, że mąż mówi o samochodzie, żona o bracie, i gotowe nieporozumienie.',
          'Wystarczy, że mąż mówi o samochodzie, a o bracie żona, i nieporozumienie gotowe.',
          'Wystarczy, że mąż o samochodzie mówi, a żona o bracie, i nieporozumienie gotowe.',
          'Wystarczy, że mąż o samochodzie mówi, a żona o bracie, i gotowe nieporozumienie.',
          'Wystarczy, że żona mówi o bracie, a mąż o samochodzie, i nieporozumienie gotowe.',
          'Wystarczy, że żona mówi o bracie, a mąż o samochodzie, i gotowe nieporozumienie.',
          'Wystarczy, że o samochodzie mówi mąż, a o bracie żona, i nieporozumienie gotowe.',
          'Wystarczy, że o samochodzie mówi mąż, a o bracie żona, i gotowe nieporozumienie.',
          'Nieporozumienie gotowe, wystarczy, że mąż mówi o samochodzie, a żona o bracie.',
        ],
        'samochód brata gotowy',
        [
          'Mówić o и chodzi o требуют разных падежей.',
          'Mówić o and chodzi o take different cases.',
        ],
        [
          'Mówić o + местный падеж: o samochodzie, o bracie. Оба мужского рода, поэтому trzeba go sprzedać («надо его продать») каждый поймёт по-своему.',
          'Mówić o takes the locative: o samochodzie, o bracie. The two nouns are masculine, so trzeba go sprzedać means both “we should sell it” and “we should sell him”.',
        ]
      )
    ),
  ],
  // 10. What is unclear, and who got it wrong
  [
    easier(
      scene(
        'O co trzeba zapytać szefa?',
        { context: 'Szef napisał do ciebie: „Proszę to zrobić na jutro!”' },
        ['Na kiedy trzeba to zrobić?', 'Co trzeba zrobić?', 'Kto ma się tym zająć?'],
        1,
        [
          'Больше в сообщении ни слова. Можно ли сразу браться за дело?',
          'That’s the whole message. Could you get started straight away?',
        ],
        [
          'Срок известен: na jutro. Исполнитель тоже: пишут тебе. А вот что такое to, придётся уточнить.',
          'The deadline is clear, na jutro, and so is who has to do it: you. But “to” could be anything, so you’d better ask.',
        ]
      )
    ),
    scene(
      'Jakie włosy ma teraz Karolina?',
      {
        lines: [
          ['karolina', 'Tylko dwa centymetry, proszę.'],
          ['dzejson', 'Gotowe! Zostawiłem dokładnie dwa centymetry.'],
        ],
      },
      ['Trochę krótsze.', 'Takie jak przedtem.', 'Bardzo krótkie.'],
      2,
      [
        'Что Джейсон сделал с двумя сантиметрами?',
        'What did Dzejson do with those two centimetres?',
      ],
      [
        'Zostawiłem – «я оставил», а Каролина просила столько отрезать. Вот зачем нужно dobrze rozumiem, że…?',
        'Zostawiłem is “I left”, and Karolina wanted that much off. This is what dobrze rozumiem, że…? is for.',
      ]
    ),
    harder(
      scene(
        'Co pomyliła recepcjonistka?',
        {
          listen:
            'Prosiłem o salę na osiemnastego, a nie na osiemnastą! Goście przyjadą dopiero za dwa tygodnie.',
          actor: 'teodor',
        },
        ['Datę z godziną.', 'Dzień z nocą.', 'Salę z pokojem.'],
        0,
        ['Послушай окончания: -ego и -ą.', 'Listen to the endings: -ego and -ą.'],
        [
          'Na osiemnastego – на восемнадцатое число, na osiemnastą – на шесть вечера. Зал готов, а гости будут через две недели.',
          'Na osiemnastego is for the eighteenth, na osiemnastą is for six in the evening. The room’s ready, two weeks too early.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  babcia: ['бабушка', 'Grandma'],
  'bez zarzutu': ['безупречно', 'perfectly'],
  będą: ['будут', 'will be'],
  'będzie pan zarabiał': ['вы будете зарабатывать', 'you’ll earn'],
  biletu: ['билет', 'a ticket'],
  brat: ['брат', 'brother'],
  bułek: ['булочек', 'the rolls'],
  bułki: ['булочки', 'rolls'],
  byłeś: ['ты был', 'were you there'],
  centymetry: ['сантиметра', 'centimetres'],
  'chodzi jej o': ['она имеет в виду', 'she means'],
  'chodzi o': ['речь о, дело в', 'it’s about'],
  'coś czuję': ['что-то мне подсказывает', 'something tells me'],
  'dobrze rozumiem': ['правильно понимаю', 'I understand correctly'],
  dostaję: ['получаю', 'I’m getting'],
  'dowiaduje się': ['узнаёт', 'finds out'],
  działa: ['работает', 'works'],
  dzieci: ['дети', 'the children'],
  główna: ['главный', 'the main'],
  goście: ['гости', 'the guests'],
  gotuje: ['готовит', 'is cooking'],
  'ile osób': ['сколько человек', 'how many people'],
  impreza: ['вечеринка', 'the party'],
  imprezie: ['вечеринки', 'the party'],
  informację: ['информацию', 'piece of information'],
  konkursie: ['конкурсе', 'competition'],
  krowa: ['корова', 'a cow'],
  krowę: ['корову', 'a cow'],
  lekarz: ['врач', 'the doctor'],
  lewa: ['левая', 'left'],
  lewą: ['левую', 'left'],
  maja: ['мая', 'May'],
  mama: ['мама', 'Mum'],
  masło: ['масло', 'butter'],
  'miał na myśli': ['имел в виду', 'meant'],
  'miałem kupić': ['должен был купить', 'I was supposed to buy'],
  mąż: ['муж', 'the husband'],
  miauczy: ['мяукает', 'has been miaowing'],
  'na jutro': ['к завтрашнему дню', 'by tomorrow'],
  'na razie tylko': ['пока только', 'for now only'],
  nagroda: ['приз', 'prize'],
  nagrodzie: ['призе', 'the prize'],
  'napisał do ciebie': ['написал тебе', 'wrote to you'],
  narzekać: ['жаловаться', 'complaining'],
  'naszą przyszłość': ['наше будущее', 'our future'],
  naszym: ['нашем', 'our'],
  noga: ['нога', 'leg'],
  nogę: ['ногу', 'leg'],
  nowa: ['новый', 'new'],
  'o co': ['о чём', 'for what; about what'],
  'o co mu chodzi': ['чего он хочет', 'what does he want'],
  'odbiór osobisty': ['самовывоз', 'collection in person'],
  osiemnastą: ['шесть вечера', 'six in the evening'],
  osiemnastego: ['восемнадцатое число', 'the eighteenth'],
  parterze: ['первом этаже', 'the ground floor'],
  pieczywo: ['хлеб, выпечка', 'bread and rolls'],
  pies: ['собака', 'the dog'],
  pizzę: ['пиццу', 'a pizza'],
  'podaje wprost': ['называет прямо', 'states explicitly'],
  podniósł: ['поднял', 'raised'],
  podwyżkę: ['прибавку к зарплате', 'a pay rise'],
  pomyliła: ['перепутала', 'mixed up'],
  półki: ['полки', 'shelves'],
  powinien: ['должен', 'should'],
  pracownik: ['сотрудник', 'the employee'],
  'prosiłem o': ['я просил', 'I asked for'],
  przedstawia: ['представляет', 'is introducing'],
  przestali: ['перестали', 'have stopped'],
  'przesłyszał się pan': ['вы ослышались', 'you misheard'],
  'przez pomyłkę': ['по ошибке', 'by mistake'],
  przygotuje: ['приготовит', 'will make'],
  przyjadą: ['приедут', 'are arriving'],
  przyszła: ['пришла', 'came'],
  recepcjonistka: ['администратор', 'the receptionist'],
  ruchu: ['движения', 'exercise; traffic'],
  salę: ['зал', 'a room'],
  sałatka: ['салат', 'salad'],
  sąsiada: ['соседа', 'the neighbour'],
  sąsiedzi: ['соседи', 'neighbours'],
  'się przesłyszałem': ['ослышался', 'I misheard'],
  słuchacz: ['слушатель', 'the listener'],
  sprawdzić: ['проверить', 'check'],
  'stoję w korku': ['стою в пробке', 'I’m stuck in traffic'],
  szef: ['начальник', 'the boss'],
  szefa: ['начальника', 'the boss'],
  śmieci: ['мусор', 'the rubbish'],
  tata: ['папа', 'Dad'],
  'tę drugą': ['ту, другую', 'the other'],
  twój: ['твой', 'your'],
  tygodnie: ['недели', 'weeks'],
  usłyszałem: ['услышал', 'heard'],
  'w górę': ['вверх', 'up'],
  wiem: ['знаю', 'I know'],
  więcej: ['больше', 'more'],
  wnuczka: ['внучка', 'the granddaughter'],
  wrócił: ['вернулся', 'came back'],
  wujek: ['дядя', 'uncle'],
  wynieść: ['вынести', 'take out'],
  zalecił: ['порекомендовал', 'recommended'],
  zamawiamy: ['заказываем', 'we’re ordering'],
  zapisał: ['записал, завещал', 'wrote down'],
  zapytać: ['спросить', 'to ask'],
  zostanie: ['останется', 'will be left over'],
  zostawiłem: ['я оставил', 'I’ve left'],
  żona: ['жена', 'the wife'],
};
