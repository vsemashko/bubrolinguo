import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, sort, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Zajęty do: busy until when
  [
    easier(
      tiles(
        ['Я занят до завтра, но скучаю!', 'I’m busy until tomorrow, but I miss you!'],
        [
          'Jestem zajęty do jutra, ale tęsknię!',
          'Do jutra jestem zajęty, ale tęsknię!',
          'Jestem do jutra zajęty, ale tęsknię!',
          'Zajęty jestem do jutra, ale tęsknię!',
          'Do jutra zajęty jestem, ale tęsknię!',
          'Tęsknię, ale jestem zajęty do jutra!',
          'Tęsknię, ale do jutra jestem zajęty!',
          'Tęsknię, ale jestem do jutra zajęty!',
        ],
        'jutro od',
        [
          'Как прощаются с тем, кого увидят завтра?',
          'How do you say goodbye to someone you’ll see tomorrow?',
        ],
        [
          'Как в прощании: do jutra! После do нужен родительный падеж, поэтому не do jutro.',
          'It’s the do jutra you know as a goodbye. Do takes the genitive, so it isn’t do jutro.',
        ]
      )
    ),
    tiles(
      [
        'Механик, занятый до весны, – это хороший знак.',
        'A mechanic who’s busy until spring is a good sign.',
      ],
      [
        'Mechanik zajęty do wiosny to dobry znak.',
        'Mechanik do wiosny zajęty to dobry znak.',
        'Zajęty do wiosny mechanik to dobry znak.',
        'Do wiosny zajęty mechanik to dobry znak.',
        'Dobry znak to mechanik zajęty do wiosny.',
        'Dobry znak to zajęty do wiosny mechanik.',
        'To dobry znak, mechanik zajęty do wiosny.',
      ],
      'wiosna zajęta dobrym',
      [
        'До какого времени года? После do меняется окончание.',
        'The season changes its ending after do. And instead of jest there’s a little to.',
      ],
      [
        'До чего? – do wiosny, родительный падеж. А механик, который свободен уже сегодня, – это zły znak.',
        'Do takes the genitive: do wiosny, and to works like “is”. A mechanic who’s free today would be a zły znak.',
      ]
    ),
    harder(
      tiles(
        [
          'Соседка утверждает, что занята до субботы, а сама с утра сидит на балконе.',
          'My neighbour claims she’s busy until Saturday, yet she’s been sitting on her balcony since this morning.',
        ],
        [
          'Sąsiadka twierdzi, że jest zajęta do soboty, a od rana siedzi na balkonie.',
          'Sąsiadka twierdzi, że jest zajęta do soboty, a siedzi od rana na balkonie.',
          'Sąsiadka twierdzi, że jest zajęta do soboty, a siedzi na balkonie od rana.',
          'Sąsiadka twierdzi, że jest zajęta do soboty, a na balkonie siedzi od rana.',
          'Sąsiadka twierdzi, że jest zajęta do soboty, a od rana na balkonie siedzi.',
          'Sąsiadka twierdzi, że jest zajęta do soboty, a na balkonie od rana siedzi.',
          'Sąsiadka twierdzi, że do soboty jest zajęta, a od rana siedzi na balkonie.',
          'Sąsiadka twierdzi, że do soboty jest zajęta, a siedzi od rana na balkonie.',
          'Sąsiadka twierdzi, że do soboty jest zajęta, a siedzi na balkonie od rana.',
          'Sąsiadka twierdzi, że do soboty jest zajęta, a na balkonie siedzi od rana.',
          'Sąsiadka twierdzi, że do soboty jest zajęta, a od rana na balkonie siedzi.',
          'Sąsiadka twierdzi, że do soboty jest zajęta, a na balkonie od rana siedzi.',
          'Sąsiadka twierdzi, że jest do soboty zajęta, a od rana siedzi na balkonie.',
          'Sąsiadka twierdzi, że jest do soboty zajęta, a siedzi od rana na balkonie.',
          'Sąsiadka twierdzi, że jest do soboty zajęta, a siedzi na balkonie od rana.',
          'Sąsiadka twierdzi, że jest do soboty zajęta, a na balkonie siedzi od rana.',
          'Sąsiadka twierdzi, że jest do soboty zajęta, a od rana na balkonie siedzi.',
          'Sąsiadka twierdzi, że jest do soboty zajęta, a na balkonie od rana siedzi.',
          'Sąsiadka twierdzi, że zajęta jest do soboty, a od rana siedzi na balkonie.',
          'Sąsiadka twierdzi, że zajęta jest do soboty, a siedzi od rana na balkonie.',
          'Sąsiadka twierdzi, że zajęta jest do soboty, a siedzi na balkonie od rana.',
          'Sąsiadka twierdzi, że zajęta jest do soboty, a na balkonie siedzi od rana.',
          'Sąsiadka twierdzi, że zajęta jest do soboty, a od rana na balkonie siedzi.',
          'Sąsiadka twierdzi, że zajęta jest do soboty, a na balkonie od rana siedzi.',
        ],
        'sobotę zajęty balkon',
        [
          'Здесь два отрезка времени: до чего и с чего?',
          'There are two spans of time here: until when, and since when?',
        ],
        [
          'С утра – od rana, а не z rana. После od и do нужен родительный падеж: od rana, do soboty.',
          'Od rana siedzi: she’s still out there, so Polish uses the present tense. Do and od both take the genitive.',
        ]
      )
    ),
  ],
  // 2. Wcisnąć: to squeeze in
  [
    easier(
      tiles(
        ['Пожалуйста, втисните меня куда-нибудь!', 'Please squeeze me in somewhere!'],
        [
          'Proszę mnie gdzieś wcisnąć!',
          'Proszę gdzieś mnie wcisnąć!',
          'Proszę mnie wcisnąć gdzieś!',
          'Proszę wcisnąć mnie gdzieś!',
        ],
        'mi mną gdzie',
        [
          'После proszę глагол стоит в инфинитиве. Втиснуть кого?',
          'After proszę the verb is an infinitive. Squeeze whom in?',
        ],
        [
          'Wcisnąć kogo? – mnie. А gdzieś значит и «где-нибудь», и «куда-нибудь».',
          'Wcisnąć takes the accusative: mnie. Proszę plus an infinitive is a polite, fairly formal request.',
        ]
      )
    ),
    tiles(
      [
        'Мне надо втиснуть сон между учёбой и работой.',
        'I need to squeeze some sleep in between uni and work.',
      ],
      [
        'Muszę wcisnąć sen między studia a pracę.',
        'Muszę sen wcisnąć między studia a pracę.',
        'Muszę wcisnąć między studia a pracę sen.',
        'Muszę między studia a pracę wcisnąć sen.',
        'Muszę sen między studia a pracę wcisnąć.',
        'Muszę między studia a pracę sen wcisnąć.',
        'Między studia a pracę muszę wcisnąć sen.',
        'Między studia a pracę muszę sen wcisnąć.',
        'Sen muszę wcisnąć między studia a pracę.',
        'Sen muszę między studia a pracę wcisnąć.',
      ],
      'snu pracą studiów',
      [
        'На какой вопрос здесь отвечает między: «где?» или «куда?»',
        'Does między answer “where?” or “where to?” here?',
      ],
      [
        'Wcisnąć – это движение внутрь, поэтому винительный падеж: między studia a pracę. Порядок как в жизни: сначала учёба, потом работа.',
        'Squeezing in is movement, so między takes the accusative: między studia a pracę. The order follows the day: uni first, then work.',
      ]
    ),
    harder(
      tiles(
        [
          'Стоматологу некогда поесть, а она обещала втиснуть ещё троих детей.',
          'The dentist has no time to eat, yet she’s promised to squeeze in three more children.',
        ],
        [
          'Dentystka nie ma kiedy zjeść, a obiecała wcisnąć jeszcze troje dzieci.',
          'Dentystka nie ma kiedy zjeść, a obiecała jeszcze wcisnąć troje dzieci.',
          'Dentystka nie ma kiedy zjeść, a obiecała jeszcze troje dzieci wcisnąć.',
          'Dentystka nie ma kiedy zjeść, a jeszcze obiecała wcisnąć troje dzieci.',
          'Dentystka nie ma kiedy zjeść, a jeszcze obiecała troje dzieci wcisnąć.',
          'Dentystka nie ma kiedy zjeść, a jeszcze troje dzieci obiecała wcisnąć.',
          'Dentystka zjeść nie ma kiedy, a obiecała wcisnąć jeszcze troje dzieci.',
          'Dentystka obiecała wcisnąć jeszcze troje dzieci, a nie ma kiedy zjeść.',
          'Dentystka obiecała jeszcze wcisnąć troje dzieci, a nie ma kiedy zjeść.',
          'Dentystka obiecała jeszcze troje dzieci wcisnąć, a nie ma kiedy zjeść.',
        ],
        'trzy trojga dziecko',
        [
          'Детей по-польски считают особыми числительными.',
          'Polish counts children with a special set of numerals.',
        ],
        [
          'С dzieci нужны собирательные числительные: dwoje, troje dzieci. «Некогда» – nie ma kiedy: nie mam kiedy spać.',
          'Children go with collective numerals: dwoje, troje dzieci. Nie ma kiedy zjeść is literally “she has no when to eat”.',
        ]
      )
    ),
  ],
  // 3. By ear: hours and how long things take
  [
    easier(
      scene(
        'Co robi Karolina o czwartej?',
        {
          lines: [
            ['dzejson', 'O czwartej będę miał przerwę. Mogę wtedy zadzwonić?'],
            ['karolina', 'Nagrywam od drugiej do piątej, zadzwoń później.'],
          ],
        },
        ['Odpoczywa po pracy.', 'Jest w trakcie nagrania.', 'Rozmawia przez telefon.'],
        1,
        [
          'Сравни время в записи и время в вопросе.',
          'Compare the time you hear with the time in the question.',
        ],
        [
          'Od drugiej do piątej – с двух до пяти, значит, в четыре запись ещё идёт. Звонить можно после пяти.',
          'Od drugiej do piątej is from two till five, so at four she’s still recording. Ring her after five.',
        ]
      )
    ),
    scene(
      'Jak długo Teodor będzie na budowie?',
      {
        lines: [
          ['rudek', 'O ósmej będę na budowie. Zaczeka pan na mnie?'],
          [
            'teodor',
            'Będę na budowie za kwadrans ósma, a o ósmej jadę dalej. Proszę się nie spóźnić.',
          ],
        ],
      },
      ['Piętnaście minut.', 'Czterdzieści pięć minut.', 'Trzydzieści minut.'],
      0,
      [
        'Za kwadrans ósma: это до восьми или уже после?',
        'Za kwadrans ósma: is that before eight or after?',
      ],
      [
        'Za kwadrans ósma – без четверти восемь, а в восемь он уезжает. Остаётся пятнадцать минут.',
        'Za kwadrans ósma is a quarter to eight, and he’s off at eight. That leaves fifteen minutes.',
      ]
    ),
    harder(
      scene(
        'O której najwcześniej można przyjść do profesora?',
        {
          lines: [
            ['szarlotka', 'Panie profesorze, mogę przyjść na konsultacje o jedenastej?'],
            [
              'professor',
              'Od dziewiątej mam dwa egzaminy, każdy po półtorej godziny, bo nikomu nie przerywam. Potem jestem do dyspozycji.',
            ],
          ],
        },
        ['O dziesiątej.', 'O jedenastej.', 'O dwunastej.'],
        2,
        [
          'Сколько экзаменов и сколько длится каждый?',
          'How many exams are there, and how long is each one?',
        ],
        [
          'Półtorej godziny – полтора часа, поэтому два экзамена идут с девяти до двенадцати. Jestem do dyspozycji значит «я в вашем распоряжении».',
          'Półtorej godziny is an hour and a half, so two exams take him from nine to twelve. Jestem do dyspozycji means “I’m all yours”.',
        ]
      )
    ),
  ],
  // 4. Najwcześniej: at the earliest
  [
    easier(
      gap(
        'Film obejrzymy później. Dzieci zasną najwcześniej o ___.',
        ['dziesiątą', 'dziesiąta', 'dziesiątej'],
        2,
        ['Вспомни вопрос «o której?».', 'Think of the question “o której?”.'],
        [
          'Окончание слышно уже в вопросе: o której? – o dziesiątej. Слово najwcześniej его не меняет.',
          'The question gives you the ending: o której? – o dziesiątej. Najwcześniej doesn’t change it.',
        ]
      )
    ),
    gap(
      'Do ortopedy mogę pana zapisać ___ na marzec, bo luty mamy już pełny.',
      ['najpóźniej', 'najwcześniej', 'najwcześniejszy'],
      1,
      [
        'Февраль занят. Март – это первая возможность или последняя?',
        'February’s full. Is March the first chance or the last one?',
      ],
      [
        'Раньше марта мест нет, поэтому najwcześniej. Najpóźniej na marzec значило бы, что март – последний срок.',
        'There’s nothing before March, so it’s najwcześniej. Najpóźniej na marzec would make March the deadline.',
      ]
    ),
    harder(
      gap(
        'Klatkę schodową malują do środy, więc szafę wniesiemy ___ w czwartek, a pewnie dopiero w piątek.',
        ['najwcześniej', 'najpóźniej', 'wcześniej'],
        0,
        [
          'Дочитай до конца: может ли получиться ещё позже?',
          'Read to the end: could it happen even later?',
        ],
        [
          'Скорее всего, шкаф занесут в пятницу, значит, четверг – самый ранний день. С najpóźniej пятница уже не подошла бы.',
          'Friday is more likely, so Thursday is the earliest day. With najpóźniej, Friday would be too late.',
        ]
      )
    ),
  ],
  // 5. Pasuje: whom the time suits
  [
    easier(
      tiles(
        ['Какой день вам подходит?', 'What day works for you?'],
        [
          'Jaki dzień panu pasuje?',
          'Jaki dzień pasuje panu?',
          'Jaki panu dzień pasuje?',
          'Jaki panu pasuje dzień?',
          'Jaki pasuje panu dzień?',
          'Panu jaki dzień pasuje?',
        ],
        'pana pan dnia',
        [
          'Подходит кому? Это вежливое «вы» к мужчине.',
          'Works for whom? It’s a polite “you” to a man.',
        ],
        [
          'Pasuje komu? – panu. К женщине: jaki dzień pani pasuje?',
          'Pasuje takes the dative: panu. To a woman it’s jaki dzień pani pasuje?',
        ]
      )
    ),
    tiles(
      [
        'Если тебе подходит последний сеанс, покупаю билеты.',
        'If the last showing works for you, I’ll get the tickets.',
      ],
      [
        'Jeśli pasuje ci ostatni seans, kupuję bilety.',
        'Jeśli ci pasuje ostatni seans, kupuję bilety.',
        'Jeśli ostatni seans ci pasuje, kupuję bilety.',
        'Jeśli ci ostatni seans pasuje, kupuję bilety.',
        'Jeśli ostatni seans pasuje ci, kupuję bilety.',
        'Kupuję bilety, jeśli pasuje ci ostatni seans.',
        'Kupuję bilety, jeśli ci pasuje ostatni seans.',
        'Kupuję bilety, jeśli ostatni seans ci pasuje.',
        'Kupuję bilety, jeśli ci ostatni seans pasuje.',
        'Kupuję bilety, jeśli ostatni seans pasuje ci.',
      ],
      'cię ostatniego biletów',
      [
        'Подлежащее здесь – сеанс. А в каком падеже «ты»?',
        'The showing is the subject here. So which case is “you” in?',
      ],
      [
        'Подходит кому? – ci. Решение принято на месте, поэтому настоящее время: kupuję.',
        'Pasuje takes the dative: ci. For a decision made on the spot the present tense will do: kupuję.',
      ]
    ),
    harder(
      tiles(
        [
          'Чем больше мне подходит дата, тем быстрее её кто-нибудь отменяет.',
          'The better a date suits me, the sooner someone cancels it.',
        ],
        [
          'Im bardziej pasuje mi termin, tym szybciej ktoś go odwołuje.',
          'Im bardziej mi pasuje termin, tym szybciej ktoś go odwołuje.',
          'Im bardziej termin mi pasuje, tym szybciej ktoś go odwołuje.',
          'Im bardziej mi termin pasuje, tym szybciej ktoś go odwołuje.',
          'Im bardziej termin pasuje mi, tym szybciej ktoś go odwołuje.',
          'Im bardziej pasuje mi termin, tym szybciej go ktoś odwołuje.',
          'Im bardziej mi pasuje termin, tym szybciej go ktoś odwołuje.',
          'Im bardziej termin mi pasuje, tym szybciej go ktoś odwołuje.',
          'Im bardziej mi termin pasuje, tym szybciej go ktoś odwołuje.',
          'Im bardziej termin pasuje mi, tym szybciej go ktoś odwołuje.',
          'Im termin bardziej mi pasuje, tym szybciej ktoś go odwołuje.',
          'Im termin bardziej mi pasuje, tym szybciej go ktoś odwołuje.',
          'Im termin mi bardziej pasuje, tym szybciej ktoś go odwołuje.',
        ],
        'mną terminu szybko',
        ['«Чем…, тем…» и по-польски ходят парой.', '“The…, the…” comes as a pair in Polish too.'],
        [
          'Im…, tym… – «чем…, тем…», и в обеих частях сравнительная степень. Termin мужского рода, поэтому go, хотя по-русски «её».',
          'Im…, tym… works like “the…, the…”, with a comparative in both halves: bardziej, szybciej.',
        ]
      )
    ),
  ],
  // 6. Między: in between or into the gap
  [
    easier(
      gap(
        'Lekcje odrabiam między matematyką a ___.',
        ['historię', 'historia', 'historią'],
        2,
        ['Оба предмета стоят в одной форме.', 'Both school subjects take the same form.'],
        [
          'Движения здесь нет, поэтому творительный падеж: między matematyką a historią. Хорошо, если перемена большая.',
          'No movement here, so both take the instrumental: między matematyką a historią. That’s one busy break.',
        ]
      )
    ),
    gap(
      'Zespół wciśnie nasze wesele między festiwal a ___ koncertową.',
      ['trasę', 'trasą', 'trasa'],
      0,
      [
        'В каком падеже festiwal? Это не именительный.',
        'Which case is festiwal in? It’s not the nominative.',
      ],
      [
        'Wcisnąć między co a co? – festiwal a trasę: оба слова в винительном. У festiwal он совпадает с именительным.',
        'Wcisnąć między takes the accusative: festiwal a trasę. With festiwal it just looks like the nominative.',
      ]
    ),
    harder(
      gap(
        'Kierowniczka znalazła dla mnie pięć minut między dwiema ___, ale cztery z nich przegadała przez telefon.',
        ['narady', 'naradami', 'narad'],
        1,
        ['Форму подсказывает числительное dwiema.', 'The numeral dwiema tells you the case.'],
        [
          'Dwiema – творительный падеж, значит, и naradami. С движением было бы иначе: wcisnąć między dwie narady.',
          'Dwiema is instrumental, so naradami has to match. With movement it changes: wcisnąć między dwie narady.',
        ]
      )
    ),
  ],
  // 7. Dać radę: to manage
  [
    easier(
      tiles(
        ['Без кофе я не справлюсь.', 'I can’t cope without coffee.'],
        [
          'Bez kawy nie dam rady.',
          'Nie dam rady bez kawy.',
          'Bez kawy rady nie dam.',
          'Nie dam bez kawy rady.',
        ],
        'radę kawa kawę',
        ['Здесь два слова в родительном падеже.', 'Two words here need the genitive.'],
        [
          'После bez – kawy, после nie – rady. Оба слова в родительном падеже и почти в рифму.',
          'Bez gives you kawy and nie gives you rady. Both are in the genitive, and they nearly rhyme.',
        ]
      )
    ),
    tiles(
      ['Справлюсь, если кто-нибудь подержит собаку.', 'I’ll manage if someone holds the dog.'],
      [
        'Dam radę, jeśli ktoś potrzyma psa.',
        'Dam radę, jeśli ktoś psa potrzyma.',
        'Dam radę, jeśli psa ktoś potrzyma.',
        'Jeśli ktoś potrzyma psa, dam radę.',
        'Jeśli ktoś psa potrzyma, dam radę.',
        'Jeśli psa ktoś potrzyma, dam radę.',
      ],
      'rady pies psu',
      [
        'Подержит кого? Из слова pies при этом кое-что выпадает.',
        'Hold whom? Pies loses something on the way.',
      ],
      [
        'Potrzyma kogo? – psa: из слова pies выпадает ie. А без nie остаётся radę.',
        'Potrzyma takes the accusative, and pies drops its ie: psa. With no nie around, it’s radę.',
      ]
    ),
    harder(
      tiles(
        [
          'Не уверена, что смогу пробежать этот марафон, но футболку уже купила.',
          'I’m not sure I can run this marathon, but I’ve already bought the T-shirt.',
        ],
        [
          'Nie jestem pewna, czy dam radę przebiec ten maraton, ale koszulkę już kupiłam.',
          'Nie jestem pewna, czy dam radę przebiec ten maraton, ale już kupiłam koszulkę.',
          'Nie jestem pewna, czy dam radę przebiec ten maraton, ale kupiłam już koszulkę.',
          'Nie jestem pewna, czy dam radę przebiec ten maraton, ale koszulkę kupiłam już.',
          'Nie jestem pewna, czy dam radę przebiec ten maraton, ale już koszulkę kupiłam.',
          'Nie jestem pewna, czy dam radę ten maraton przebiec, ale koszulkę już kupiłam.',
          'Nie jestem pewna, czy dam radę ten maraton przebiec, ale już kupiłam koszulkę.',
          'Nie jestem pewna, czy dam radę ten maraton przebiec, ale kupiłam już koszulkę.',
          'Nie jestem pewna, czy ten maraton dam radę przebiec, ale koszulkę już kupiłam.',
          'Nie jestem pewna, czy ten maraton dam radę przebiec, ale już kupiłam koszulkę.',
          'Nie jestem pewna, czy ten maraton dam radę przebiec, ale kupiłam już koszulkę.',
          'Koszulkę już kupiłam, ale nie jestem pewna, czy dam radę przebiec ten maraton.',
          'Już kupiłam koszulkę, ale nie jestem pewna, czy dam radę przebiec ten maraton.',
          'Kupiłam już koszulkę, ale nie jestem pewna, czy dam radę przebiec ten maraton.',
        ],
        'rady koszulka maratonu',
        ['К какому глаголу относится nie?', 'Which verb does nie belong to?'],
        [
          'Nie относится к jestem, а не к dam, поэтому radę. По-русски «не уверена, что», а по-польски czy: nie jestem pewna, czy…',
          'Nie belongs to jestem, not to dam, so it’s radę. And nie jestem pewna goes with czy, “whether”.',
        ]
      )
    ),
  ],
  // 8. By ear: when there is time for you
  [
    easier(
      scene(
        'Kiedy można się spotkać z panem Rudkiem?',
        { listen: 'Dziś nie. Jutro też nie. Może kiedyś.', actor: 'rudek' },
        ['Dziś po południu.', 'Nie wiadomo kiedy.', 'Jutro po południu.'],
        1,
        [
          'Указывают ли może и kiedyś на точную дату?',
          'Do może and kiedyś give you an exact date?',
        ],
        [
          'Kiedyś – это и «когда-то», и «когда-нибудь». Może kiedyś – «может, когда-нибудь»: дня он не называет.',
          'Kiedyś can mean “once” or “some day”. Może kiedyś is “maybe some day”, so there’s no date yet.',
        ]
      )
    ),
    scene(
      'Kiedy Dzejson znajdzie dla ciebie czas?',
      {
        listen: 'Środa odpada, ale w czwartek wcisnę cię między trening a zakupy.',
        actor: 'dzejson',
      },
      ['W czwartek po treningu.', 'W środę po treningu.', 'W czwartek przed treningiem.'],
      0,
      ['Odpada: что происходит со средой?', 'Odpada: what happens to Wednesday?'],
      [
        'Środa odpada – «среда отпадает». В четверг порядок такой: тренировка, ты, покупки.',
        'Środa odpada means Wednesday’s out. Thursday goes like this: training, you, shopping.',
      ]
    ),
    harder(
      scene(
        'Kiedy najlepiej odwiedzić Bocianę?',
        {
          listen:
            'W piątek mam premierę, w sobotę odsypiam, w niedzielę odbieram gratulacje. Człowiekiem będę najwcześniej w poniedziałek.',
          actor: 'bociana',
        },
        ['W sobotę po premierze.', 'W niedzielę po gratulacjach.', 'W poniedziałek lub później.'],
        2,
        ['Когда она снова почувствует себя человеком?', 'When will she feel human again?'],
        [
          'Odsypiać – отсыпаться. Человеком она снова станет не раньше понедельника, что для аиста совсем неплохо.',
          'Odsypiać is to catch up on sleep. She’ll feel human again on Monday at the earliest, which isn’t bad for a stork.',
        ]
      )
    ),
  ],
  // 9. Nie pasuje: when the time is no good
  [
    easier(
      gap(
        'Ósma rano nie pasuje ___, bo śpi do południa.',
        ['bratu', 'brata', 'brat'],
        0,
        [
          'Кому не подходит? Окончание почти как в русском.',
          'Eight doesn’t work for whom? You need the dative.',
        ],
        [
          'Pasuje komu? – bratu, почти как «брату». А у большинства слов мужского рода окончание -owi: mężowi, synowi.',
          'Pasuje takes the dative: bratu. Most masculine nouns take -owi instead: mężowi, synowi.',
        ]
      )
    ),
    sort(
      [
        'Jeśli ci nie pasuje, znajdziemy inną godzinę.',
        'Jeśli nie pasuje ci, znajdziemy inną godzinę.',
        'Jeśli nie pasuje, znajdziemy ci inną godzinę.',
        'Jeśli ci nie pasuje, inną godzinę znajdziemy.',
        'Jeśli nie pasuje ci, inną godzinę znajdziemy.',
        'Jeśli nie pasuje, inną godzinę ci znajdziemy.',
        'Znajdziemy inną godzinę, jeśli ci nie pasuje.',
        'Znajdziemy inną godzinę, jeśli nie pasuje ci.',
        'Znajdziemy ci inną godzinę, jeśli nie pasuje.',
        'Inną godzinę znajdziemy, jeśli ci nie pasuje.',
        'Inną godzinę znajdziemy, jeśli nie pasuje ci.',
        'Inną godzinę ci znajdziemy, jeśli nie pasuje.',
      ],
      ['Короткому ci нужна опора слева.', 'Short little ci needs a word to lean on.'],
      [
        'Безударное ci не может открыть предложение и всегда идёт за другим словом: jeśli ci…, znajdziemy ci…',
        'Unstressed ci can’t open a clause, so it always follows another word: jeśli ci…, znajdziemy ci…',
      ]
    ),
    harder(
      gap(
        'Urząd jest czynny do piętnastej, ___ nie pasuje nikomu, kto pracuje.',
        ['który', 'co', 'czego'],
        1,
        [
          'Что неудобно: само учреждение или всё, что сказано до запятой?',
          'What’s inconvenient: the office, or everything before the comma?',
        ],
        [
          'Co относится ко всей первой части: неудобно то, что закрываются в три. Który относилось бы только к слову urząd.',
          'Co stands for the whole first part: it’s the early closing that suits nobody. Który would point only to urząd.',
        ]
      )
    ),
  ],
  // 10. Wciśnie: someone will squeeze us in
  [
    easier(
      tiles(
        ['Кто нас втиснет перед праздниками?', 'Who’ll squeeze us in before Christmas?'],
        [
          'Kto nas wciśnie przed świętami?',
          'Kto wciśnie nas przed świętami?',
          'Kto nas przed świętami wciśnie?',
          'Kto przed świętami nas wciśnie?',
          'Kto przed świętami wciśnie nas?',
          'Przed świętami kto nas wciśnie?',
        ],
        'nam świętach my',
        ['Przed чем? Вспомни przed obiadem.', 'Przed what? Think of przed obiadem.'],
        [
          'Przed требует творительного падежа: przed świętami. Święta без уточнения – это Рождество или Пасха, смотря что ближе.',
          'Przed takes the instrumental: przed świętami. Święta on its own means Christmas or Easter, whichever is closer.',
        ]
      )
    ),
    tiles(
      [
        'Никто нас сегодня не втиснет, пошли домой.',
        'Nobody’s going to squeeze us in today, let’s go home.',
      ],
      [
        'Nikt nas dziś nie wciśnie, chodźmy do domu.',
        'Nikt dziś nas nie wciśnie, chodźmy do domu.',
        'Nikt nas nie wciśnie dziś, chodźmy do domu.',
        'Nikt dziś nie wciśnie nas, chodźmy do domu.',
        'Nikt nie wciśnie nas dziś, chodźmy do domu.',
        'Dziś nikt nas nie wciśnie, chodźmy do domu.',
        'Dziś nas nikt nie wciśnie, chodźmy do domu.',
        'Dziś nikt nie wciśnie nas, chodźmy do domu.',
        'Dziś nas nie wciśnie nikt, chodźmy do domu.',
        'Dziś nie wciśnie nas nikt, chodźmy do domu.',
        'Nas dziś nikt nie wciśnie, chodźmy do domu.',
        'Nas nikt dziś nie wciśnie, chodźmy do domu.',
        'Nas nikt nie wciśnie dziś, chodźmy do domu.',
        'Nas dziś nie wciśnie nikt, chodźmy do domu.',
        'Nie wciśnie nas dziś nikt, chodźmy do domu.',
        'Chodźmy do domu, nikt nas dziś nie wciśnie.',
        'Chodźmy do domu, nikt dziś nas nie wciśnie.',
        'Chodźmy do domu, nikt nas nie wciśnie dziś.',
        'Chodźmy do domu, dziś nikt nas nie wciśnie.',
        'Chodźmy do domu, dziś nas nikt nie wciśnie.',
        'Chodźmy do domu, nas dziś nikt nie wciśnie.',
      ],
      'nam nikogo dom',
      ['Nie стоит прямо перед глаголом.', 'Nie stays right in front of the verb.'],
      [
        'После nikt глаголу всё равно нужно nie, как и по-русски. А «домой» – это do domu.',
        'Even after nikt the verb needs nie: nikt nas nie wciśnie. “Home”, when you’re heading there, is do domu.',
      ]
    ),
    harder(
      tiles(
        [
          'Официант пообещал, что втиснет нас, как только кто-нибудь отменит бронь.',
          'The waiter promised to squeeze us in as soon as someone cancels their booking.',
        ],
        [
          'Kelner obiecał, że nas wciśnie, gdy tylko ktoś odwoła rezerwację.',
          'Kelner obiecał, że wciśnie nas, gdy tylko ktoś odwoła rezerwację.',
          'Kelner obiecał, że nas wciśnie, gdy tylko ktoś rezerwację odwoła.',
          'Kelner obiecał, że wciśnie nas, gdy tylko ktoś rezerwację odwoła.',
          'Kelner obiecał, że nas wciśnie, gdy ktoś tylko odwoła rezerwację.',
          'Kelner obiecał, że wciśnie nas, gdy ktoś tylko odwoła rezerwację.',
          'Kelner obiecał, że gdy tylko ktoś odwoła rezerwację, wciśnie nas.',
          'Kelner obiecał, że gdy tylko ktoś odwoła rezerwację, nas wciśnie.',
        ],
        'nami rezerwacji kogoś',
        [
          '«Как только» – это два коротких слова подряд.',
          '“As soon as” is two short words side by side.',
        ],
        [
          'Gdy tylko – «как только». Отмена ещё впереди, поэтому будущее время: odwoła.',
          'Gdy tylko is “as soon as”. English uses the present here, but Polish needs the future: odwoła.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  bocianę: ['Бочану', 'Bociana'],
  człowiekiem: ['человеком', 'human'],
  czynny: ['открыт, работает', 'open'],
  'do dyspozycji': ['в вашем распоряжении', 'at your disposal'],
  'do ortopedy': ['к ортопеду', 'with the orthopaedist'],
  'do profesora': ['к профессору', 'to see the professor'],
  drugiej: ['два (часа)', 'two (o’clock)'],
  dwiema: ['двумя', 'two'],
  dzieci: ['дети', 'the children'],
  egzaminy: ['экзамены', 'exams'],
  festiwal: ['фестиваль', 'a festival'],
  gratulacje: ['поздравления', 'congratulations'],
  'jadę dalej': ['еду дальше', 'I’m moving on'],
  'jak długo': ['как долго', 'how long'],
  każdy: ['каждый', 'each'],
  'kiedy najlepiej': ['когда лучше всего', 'when it’s best'],
  kiedyś: ['когда-нибудь', 'some day'],
  kierowniczka: ['начальница', 'the manager'],
  'klatkę schodową': ['лестничную клетку', 'the stairwell'],
  koncertową: ['концертный', 'concert'],
  konsultacje: ['консультацию', 'office hours'],
  lekcje: ['уроки', 'homework'],
  luty: ['февраль', 'February'],
  malują: ['красят', 'they’re painting'],
  marzec: ['март', 'March'],
  matematyką: ['математикой', 'maths'],
  nagrywam: ['записываю', 'I’m recording'],
  nasze: ['наше, нашу', 'our'],
  obejrzymy: ['посмотрим', 'we’ll watch'],
  odbieram: ['принимаю', 'I accept'],
  odpada: ['отпадает', 'is out'],
  odrabiam: ['делаю', 'I do'],
  odsypiam: ['отсыпаюсь', 'I’m catching up on sleep'],
  odwiedzić: ['навестить', 'to visit'],
  panem: ['паном', 'Mr'],
  pewnie: ['наверное', 'probably'],
  pięć: ['пять', 'five'],
  'po półtorej godziny': ['по полтора часа', 'an hour and a half each'],
  południa: ['полудня', 'noon'],
  'przegadała przez telefon': ['проговорила по телефону', 'she spent on the phone'],
  przerywam: ['перебиваю', 'I interrupt'],
  rudkiem: ['Рудеком', 'Rudek'],
  spóźnić: ['опоздать', 'to be late'],
  szafę: ['шкаф', 'the wardrobe'],
  śpi: ['спит', 'sleeps'],
  środy: ['среды', 'Wednesday'],
  urząd: ['госучреждение', 'the government office'],
  wciśnie: ['втиснет', 'will squeeze in'],
  wesele: ['свадьбу', 'the wedding'],
  wniesiemy: ['занесём', 'we’ll carry in'],
  'z nich': ['из них', 'of them'],
  'za kwadrans': ['без четверти', 'a quarter to'],
  zaczeka: ['подождёт', 'will wait'],
  zadzwonić: ['позвонить', 'make a phone call'],
  zadzwoń: ['позвони', 'call'],
  zakupy: ['покупки', 'shopping'],
  zapisać: ['записать', 'to book in'],
  zasną: ['заснут', 'will fall asleep'],
  zespół: ['группа', 'the band'],
  znajdzie: ['найдёт', 'will find'],
  znalazła: ['нашла', 'found'],
};
