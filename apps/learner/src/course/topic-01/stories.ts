import { bi, type Stage } from '../../concert/schema.ts';
import { fact, finale, lesson, missing, next, scene } from '../author.ts';

/**
 * The stories of the topic. Each is a small play: a wish, an obstacle, a turn and a pay-off, with a
 * narrator who says where it is and who comes in. A stage stands with the line that changes it.
 */

const studio: Stage = { at: 'karolina', on: ['karolina', 'teodor'] };
export const rehearsal = lesson(
  't01u1l2',
  'story',
  'karolina',
  ['Когда репетиция?', 'When do we rehearse?'],
  [
    'Концерт в субботу, а Теодор занят всегда.',
    'The concert is on Saturday, and Teodor is always busy.',
  ],
  [
    scene(
      'Dlaczego Teodor nie chce przesunąć obiadu?',
      {
        lines: [
          [
            'narrator',
            'Jest poniedziałek. W sobotę Karolina i Teodor mają razem koncert, ale jeszcze ani razu nie ćwiczyli.',
            studio,
          ],
          ['karolina', 'Teodorze! Szukam terminu na próbę. Może w środę o szesnastej?'],
          ['narrator', 'Teodor otwiera swój kalendarz, który jest grubszy niż słownik.'],
          [
            'teodor',
            'O szesnastej jeszcze pracuję. Kończę najwcześniej o osiemnastej, a wtedy jem obiad. I nigdy go nie przesuwam, ponieważ głodny robię krzywe półki. Potem sprzątam biurko, i to do dwudziestej drugiej, bo każdy ołówek ma u mnie swoje miejsce.',
          ],
        ],
      },
      ['Po obiedzie wraca do pracy.', 'Obiad gotuje mu Karolina.', 'Głodny źle pracuje.'],
      2,
      ['Причина стоит после слова ponieważ.', 'The reason comes after the word ponieważ.'],
      [
        'Głodny robię krzywe półki: на голодный желудок полки выходят кривые. Ponieważ – то же, что bo, только солиднее.',
        'Głodny robię krzywe półki: when he’s hungry, his shelves come out crooked. Ponieważ is a more formal bo.',
      ]
    ),
    missing(
      [['karolina', 'Rozumiem, wieczory należą do ołówków. A czwartek?']],
      [
        'teodor',
        'W czwartek mam okienko! Mogę ___ próbę między obiad a zebranie, pod warunkiem że zmieścimy się w dwunastu minutach.',
      ],
      ['wcisnąć', 'odwołać', 'skończyć'],
      0,
      [
        'Он рад, что нашлось окошко, пусть и на двенадцать минут. Что он сделает с репетицией?',
        'He’s pleased to have found a gap, if only of twelve minutes. What can he do with the rehearsal?',
      ],
      [
        'Wcisnąć – втиснуть между двумя делами: między obiad a zebranie. Pod warunkiem że – «при условии, что».',
        'Wcisnąć means to squeeze in: między obiad a zebranie. Pod warunkiem że is “on condition that”.',
      ]
    ),
    scene(
      'Dlaczego pan Rudek nie chce otworzyć studia wcześniej?',
      {
        lines: [
          [
            'karolina',
            'W dwanaście minut nawet nie podłączymy mikrofonu! W programie mamy dwadzieścia piosenek, z których ty znasz tylko połowę, więc potrzebujemy co najmniej dwóch godzin.',
          ],
          [
            'narrator',
            'Do studia wchodzi pan Rudek, który ma klucze do całego budynku.',
            { ...studio, on: ['karolina', 'teodor', 'rudek'] },
          ],
          ['karolina', 'Panie Rudku, o której otwiera pan studio?'],
          ['rudek', 'O dwunastej. Do dwunastej jestem zajęty.'],
          ['karolina', 'A co pan robi do dwunastej?'],
          ['rudek', 'Nic. Ale robię to bardzo dokładnie. I nie lubię, kiedy ktoś mi przeszkadza.'],
        ],
      },
      ['Nie ma jeszcze kluczy.', 'Do południa chce mieć spokój.', 'Studio jest rano zajęte.'],
      1,
      ['Чем он занят до двенадцати?', 'What keeps him busy until twelve?'],
      [
        'Рудек честно признаётся: nic, «ничего». Зато делает он это добросовестно и просит не мешать.',
        'Rudek admits he does nothing. But he does it thoroughly and doesn’t want to be disturbed.',
      ]
    ),
    next(
      [
        [
          'narrator',
          'Karolina przegląda kalendarz Teodora. Między siódmą rano a dwudziestą drugą nie ma w nim ani jednej wolnej godziny.',
        ],
        [
          'karolina',
          'Cudownie. W sobotę koncert, a my nie mamy kiedy ćwiczyć. Powinnam była szukać terminu już miesiąc temu.',
        ],
        ['teodor', 'Chwileczkę… A szósta rano? O szóstej rano mój kalendarz jest pusty!'],
      ],
      'karolina',
      [
        'Szkoda, wieczorem mam już inne plany.',
        'O szóstej rano? Przecież wtedy wszyscy jeszcze śpią!',
        'Dobrze, to do zobaczenia jutro po obiedzie.',
      ],
      1,
      [
        'Теодор предлагает утро, причём очень раннее.',
        'Teodor suggests the morning, and a very early one.',
      ],
      [
        'Szósta rano – шесть утра. Вечер и время после обеда тут ни при чём.',
        'Szósta rano is six in the morning, so an evening or an afternoon makes no sense.',
      ]
    ),
    fact(
      'Pan Rudek zgodził się otworzyć studio wcześniej niż zwykle.',
      [
        [
          'teodor',
          'No właśnie! Skoro nikt jeszcze nie pracuje, to nikt nie będzie nam przeszkadzał.',
        ],
        ['karolina', 'Panie Rudku, da pan radę otworzyć studio w środę o szóstej rano?'],
        [
          'rudek',
          'Dam radę. O szóstej dopiero zaczynam nic nie robić. Jedne drzwi mogę jeszcze otworzyć.',
        ],
      ],
      true,
      ['Dać radę – справиться, смочь.', 'Dać radę means to manage.'],
      [
        'Dam radę – «смогу». Обычно он открывает в двенадцать, а в среду откроет в шесть.',
        'Dam radę means “I can manage”. He usually opens at twelve, but on Wednesday it will be six.',
      ],
      true
    ),
    scene(
      'Dlaczego Teodor zaproponował szóstą rano?',
      {
        lines: [
          [
            'narrator',
            'Środa, szósta rano. Studio jest otwarte, a kawa gorąca. Karolina i pan Rudek czekają. Nie ma tylko Teodora.',
            { ...studio, on: ['karolina', 'rudek'] },
          ],
          [
            'narrator',
            'Karolina dzwoni do Teodora, który odbiera dopiero za siódmym razem.',
            { at: 'karolina', on: ['karolina', 'rudek'], far: { at: 'teodor', on: ['teodor'] } },
          ],
          ['karolina', 'Teodorze, gdzie jesteś? Czekamy na ciebie!'],
          ['teodor', 'Karolina? Nie mogę teraz rozmawiać. Jestem bardzo zajęty.'],
          ['karolina', 'Czym jesteś zajęty o szóstej rano?!'],
          [
            'teodor',
            'Śpię. Do kalendarza wpisuję wszystko: pracę, obiad, nawet ołówki, ale zapomniałem wpisać sen. Dlatego szósta rano wyglądała na wolną. Gdybym o tym pamiętał, nigdy bym jej nie zaproponował.',
          ],
        ],
      },
      [
        'W kalendarzu nic wtedy nie miał.',
        'O tej porze nigdy już nie śpi.',
        'Pan Rudek nie miał innego terminu.',
      ],
      0,
      ['Чего не хватало в его календаре?', 'What was missing from his calendar?'],
      [
        'Wyglądała na wolną – «казалась свободной». Сон он не записал, вот шесть утра и выглядели пустыми.',
        'Wyglądała na wolną: it looked free. He never wrote sleep into his calendar, so six o’clock seemed empty.',
      ]
    ),
    finale(
      [
        ['rudek', 'Widzi pani? Do dwunastej lepiej nic nie planować.'],
        [
          'karolina',
          'Dobrze, Teodorze, wciśnij mnie w czwartek. Mikrofon podłączę już dziś, żeby nie stracić ani jednej z tych dwunastu minut.',
        ],
      ],
      [
        ['termin', 'дата, время встречи', 'a date, a time'],
        ['mam okienko', 'у меня есть свободное время', 'I’ve got a free slot'],
        ['wcisnąć', 'втиснуть', 'to squeeze in'],
        ['dam radę', 'у меня получится', 'I’ll manage'],
        ['przeszkadzać', 'мешать', 'to disturb'],
      ]
    ),
  ],
  { once: true }
);

const supper: Stage = { at: 'karolina', on: ['karolina'] };
export const supperAtSeven = lesson(
  't01u2l2',
  'story',
  'karolina',
  ['Уже еду!', 'I’m on my way!'],
  [
    'Каролина ждёт гостей к семи. Где они на самом деле?',
    'Karolina is expecting guests at seven. Where are they really?',
  ],
  [
    scene(
      'Skąd Karolina wie, że Dzejson jeszcze nie wyszedł z domu?',
      {
        lines: [
          [
            'narrator',
            'Karolina zaprosiła przyjaciół na kolację, którą gotowała od rana. Zupa jest gorąca, stół nakryty, a krzesła puste.',
            supper,
          ],
          [
            'narrator',
            'Karolina bierze telefon. Najpierw dzwoni do Dzejsona.',
            { ...supper, far: { at: 'bathroom', on: ['dzejson'] } },
          ],
          ['karolina', 'Halo, Dzejson? Jest już siódma. Gdzie jesteś?'],
          [
            'dzejson',
            'Już jadę! Będę za pięć minut! Byłbym wcześniej, ale na moście jest straszny korek.',
          ],
          ['karolina', 'A co tak szumi?'],
          ['dzejson', 'To… deszcz.'],
          [
            'karolina',
            'Przecież nie pada. Gdybyś naprawdę siedział w samochodzie, słyszałabym silnik, a nie wodę. Ty jeszcze jesteś pod prysznicem!',
          ],
        ],
      },
      ['Widzi go przez okno.', 'Sam się do tego przyznał.', 'Zdradził go dźwięk w telefonie.'],
      2,
      ['Что она слышит, а чего не слышит?', 'What can she hear, and what can’t she hear?'],
      [
        'Она слышит воду, а не мотор. Gdybyś siedział…, słyszałabym… – так говорят о том, чего на деле нет.',
        'She can hear water, not an engine. Gdybyś siedział…, słyszałabym…: if you were sitting there, I’d hear it.',
      ]
    ),
    next(
      [
        ['dzejson', 'Ale już bez szamponu! Zaraz wychodzę!'],
        [
          'narrator',
          'Karolina dzwoni do Szarlotki, która nigdy się nie spóźnia.',
          { ...supper, far: { at: 'stairs', on: ['szarlotka'] } },
        ],
        [
          'szarlotka',
          'Ja już jestem na miejscu! Stoję pod twoimi drzwiami i pukam, ale nikt nie otwiera!',
        ],
        ['narrator', 'Karolina otwiera drzwi. Nikogo tam nie ma.'],
        ['karolina', 'Dziwne. A jaki to adres?'],
        [
          'szarlotka',
          'Zielone drzwi, ulica Lipowa, numer dwanaście. Wszystko się zgadza, tylko nazwisko na drzwiach jest jakieś obce.',
        ],
      ],
      'karolina',
      [
        'Szarlotko, na Lipowej już nie mieszkam. Od dwóch lat!',
        'Świetnie, już cię widzę! Wchodź, zupa jest jeszcze gorąca!',
        'Przepraszam, jeszcze jestem pod prysznicem!',
      ],
      0,
      [
        'Обе стоят у дверей, но друг друга не видят.',
        'They’re both at a door, but they can’t see each other.',
      ],
      [
        'За дверью никого, а на Липовой чужая фамилия: это старый адрес. Już nie mieszkam – больше не живу.',
        'Nobody’s there, and the name on the door is a stranger’s: it’s the old address. Już nie mieszkam: I no longer live there.',
      ]
    ),
    fact(
      'Szarlotka zna nowy adres Karoliny.',
      [
        [
          'szarlotka',
          'Ojej, faktycznie! Przecież sama nosiłam twoje kartony, mimo że bolały mnie plecy. Nowy adres zapisałam sobie nawet na ręce, tylko że potem umyłam ręce. Nieważne, już biegnę! Będę za pół godziny!',
        ],
        [
          'narrator',
          'Szarlotka rozłącza się, zanim Karolina zdąży podać adres. Mija godzina. Karolina siedzi sama, a zupa stygnie.',
          supper,
        ],
      ],
      false,
      [
        'Куда она записала адрес и что было потом?',
        'Where did she write it, and what happened next?',
      ],
      [
        'Запись смылась, а новую Шарлотка не дождалась: rozłącza się, zanim… Она уже бежит, но не знает куда.',
        'The note got washed off, and she hangs up before (zanim) she hears it again. She’s running, but where to?',
      ]
    ),
    scene(
      'Dlaczego Teodor przyszedł godzinę później?',
      {
        lines: [
          [
            'narrator',
            'Ktoś puka. To Teodor, jak zawsze elegancki.',
            { ...supper, on: ['karolina', 'teodor'] },
          ],
          ['teodor', 'Dobry wieczór! Czy już wszystko zjedliście?'],
          ['karolina', 'Teodorze! Nikogo jeszcze nie ma. Jesteś pierwszy.'],
          [
            'teodor',
            'Pierwszy? Przecież jest już ósma! Specjalnie przyszedłem godzinę później! Bo zawsze przychodzę punktualnie i zawsze siedzę sam. O siódmej wszyscy dopiero szukają butów, a ja chciałem, żeby choć raz ktoś czekał na mnie.',
          ],
        ],
      },
      ['Pomylił godzinę.', 'Miał dość czekania na innych.', 'Długo szukał butów.'],
      1,
      ['Что бывает, когда Теодор приходит вовремя?', 'What happens when Teodor comes on time?'],
      [
        'Specjalnie – нарочно. Он всегда приходит вовремя и сидит один, вот и решил хоть раз опоздать.',
        'Specjalnie means on purpose. He’s always on time and always alone, so for once he came late.',
      ]
    ),
    missing(
      [
        ['karolina', 'To poczekamy razem. Siadaj! Zupa jest już zimna, ale za to cała dla ciebie.'],
        [
          'narrator',
          'Kwadrans później w drzwiach staje Dzejson. Ma mokrą głowę i szampon za uchem.',
          { ...supper, on: ['karolina', 'teodor', 'dzejson'] },
        ],
        ['dzejson', 'Mówiłem, że będę za pięć minut! Gdyby nie ten korek, byłbym nawet wcześniej.'],
      ],
      ['teodor', 'Pięć minut? Jest ___ piętnaście po ósmej! A ten korek masz za uchem.'],
      ['jeszcze', 'już', 'dopiero'],
      1,
      ['Рано это или поздно для ужина в семь?', 'Is that early or late for a supper at seven?'],
      [
        'Już: уже так поздно. Dopiero значило бы, что ещё рано, «только четверть девятого».',
        'Już: it’s as late as that. Dopiero would mean it’s still early, “only a quarter past eight”.',
      ]
    ),
    scene(
      'Dlaczego Teodor zjadł całą zupę?',
      {
        lines: [
          ['narrator', 'Dzejson zagląda do garnka, w którym nic już nie ma.'],
          ['dzejson', 'A gdzie jest zupa?'],
          [
            'teodor',
            'Karolina powiedziała wyraźnie, że jest cała dla mnie. Nie chciałem być niegrzeczny, więc zjadłem wszystko, mimo że po trzecim talerzu było mi już trochę ciężko.',
          ],
        ],
      },
      [
        'Wziął słowa Karoliny dosłownie.',
        'Był bardzo głodny po pracy.',
        'Chciał zrobić Dzejsonowi na złość.',
      ],
      0,
      [
        'Хотелось ли ему есть после третьей тарелки?',
        'Did he still feel like eating after the third plate?',
      ],
      [
        'Cała dla ciebie – просто щедрость, а он понял буквально: dosłownie. Доедал уже через силу, из вежливости.',
        'Cała dla ciebie was only Karolina being generous, but he took it literally: dosłownie. He finished it out of politeness.',
      ]
    ),
    finale(
      [
        ['karolina', 'Trudno, zamawiam pizzę. Będzie za pięć minut.'],
        ['teodor', 'Normalne pięć minut czy pięć minut Dzejsona?'],
        [
          'narrator',
          'Znowu ktoś puka. To Szarlotka z pizzą. Kurier też pojechał najpierw na Lipową i spotkał ją tam pod zielonymi drzwiami.',
          { ...supper, on: ['karolina', 'teodor', 'dzejson', 'szarlotka'] },
        ],
      ],
      [
        ['już', 'уже', 'already'],
        ['jeszcze', 'ещё, до сих пор', 'still'],
        ['dopiero', 'только, не раньше', 'not until'],
        ['specjalnie', 'нарочно', 'on purpose'],
        ['stygnąć', 'остывать', 'to get cold'],
      ]
    ),
  ],
  { once: true, glossary: { trudno: bi('ничего не поделаешь', 'oh well') } }
);

const study: Stage = { at: 'professor', on: ['professor', 'karolina', 'dzejson'] };
export const nextFriday = lesson(
  't01u3l2',
  'story',
  'professor',
  ['В следующую пятницу', 'Next Friday'],
  [
    'Профессор пригласил на лекцию. Но когда?',
    'The professor has invited you to a lecture. But when?',
  ],
  [
    scene(
      'Jest środa. Który piątek ma na myśli profesor?',
      {
        lines: [
          [
            'narrator',
            'Jest środa. Karolina i Dzejson piją herbatę u profesora, który ma dla nich zaproszenie.',
            study,
          ],
          ['professor', 'Zapraszam na mój wykład w przyszły piątek. Tutaj, u mnie. Będzie ciasto.'],
          ['karolina', 'W przyszły piątek, czyli pojutrze?'],
          [
            'professor',
            'Nie, nie. Pojutrze jest najbliższy piątek, natomiast ja mam na myśli przyszły. To dwa zupełnie różne piątki, mimo że większość ludzi je myli, a potem stoi pod drzwiami i się dziwi.',
          ],
          ['dzejson', 'Dla mnie najbliższy to przyszły. Przecież jeszcze go nie było.'],
          ['professor', 'Bardzo logiczne, panie Dzejsonie. Ale nie.'],
        ],
      },
      ['Piątek w tym tygodniu.', 'Piątek w następnym tygodniu.', 'Dowolny piątek w tym miesiącu.'],
      1,
      [
        'Najbliższy – ближайший. А что профессор говорит после natomiast?',
        'Najbliższy is the nearest one. And what does he say after natomiast?',
      ],
      [
        'Не послезавтра, а через неделю: przyszły, а не najbliższy. Natomiast противопоставляет, как русское «а».',
        'Not the day after tomorrow, but the Friday after. Natomiast sets the two apart, like “whereas”.',
      ]
    ),
    missing(
      [
        [
          'narrator',
          'Mijają dwa dni. Dzejson stoi pod drzwiami profesora. Nikt nie otwiera, więc Dzejson dzwoni do Karoliny.',
          { at: 'stairs', on: ['dzejson'], far: { at: 'karolina', on: ['karolina'] } },
        ],
        [
          'dzejson',
          'Halo, Karolina? Gdzie wy wszyscy jesteście? Profesor powiedział: w piątek. A dziś jest piątek!',
        ],
      ],
      [
        'karolina',
        'Ja jestem w domu, Dzejson. Profesorowi chodziło o ___ piątek, więc wykład jest dopiero za tydzień.',
      ],
      ['dzisiejszy', 'wczorajszy', 'następny'],
      2,
      ['Лекция только через неделю.', 'The lecture isn’t for another week.'],
      [
        'Chodziło mu o… – он имел в виду. Лекция через неделю, значит, в następny piątek.',
        'Chodziło mu o… means “he meant”. The lecture is in a week, so it’s następny piątek.',
      ]
    ),
    next(
      [
        ['dzejson', 'Ale ja już przyniosłem widelec!'],
        [
          'narrator',
          'Mija tydzień. Znowu jest piątek i znowu nikt nie otwiera. Teraz pod drzwiami stoją Dzejson i Karolina.',
          { at: 'stairs', on: ['dzejson', 'karolina'] },
        ],
        [
          'dzejson',
          'Może się przesłyszeliśmy? Może to znowu nie ten piątek? Gdyby profesor po prostu podał datę, siedzielibyśmy już przy cieście.',
        ],
        [
          'narrator',
          'Karolina dzwoni do profesora. Telefon słychać zza drzwi.',
          {
            at: 'stairs',
            on: ['dzejson', 'karolina'],
            far: { at: 'professor', on: ['professor'] },
          },
        ],
        ['karolina', 'Panie profesorze, stoimy pod drzwiami! Co pan robi?'],
        [
          'professor',
          'Piszę wykład na jutro. Proszę państwa o ciszę, ponieważ trudno się skupić, kiedy ktoś puka.',
        ],
      ],
      'karolina',
      [
        'Na jutro? Czyli wykład jest w sobotę?!',
        'Na jutro? Czyli wykład już był?!',
        'Na jutro? Czyli wykład trwa już godzinę?!',
      ],
      0,
      ['Сегодня пятница. А завтра?', 'Today is Friday. So what’s tomorrow?'],
      [
        'Сегодня пятница, а лекция завтра. Czyli, то есть, в субботу.',
        'Today is Friday and the lecture is tomorrow. Czyli, in other words, on Saturday.',
      ]
    ),
    scene(
      'Dlaczego nikt nie wiedział o sobocie?',
      {
        lines: [
          [
            'professor',
            'Oczywiście, że w sobotę. Wczoraj zauważyłem, że nie zdążę na dziś, dlatego przesunąłem wykład o jeden dzień. Napisałem o tym do państwa długi list, w którym wszystko dokładnie wyjaśniłem.',
          ],
          ['karolina', 'Nie dostaliśmy żadnego listu, panie profesorze.'],
          ['professor', 'Hm. Napisać to napisałem, ale chyba go nie wysłałem.'],
        ],
      },
      [
        'Dzejson zapomniał o tym powiedzieć.',
        'Karolina nie otworzyła listu.',
        'List nie opuścił domu profesora.',
      ],
      2,
      ['Чем napisać отличается от wysłać?', 'How is napisać different from wysłać?'],
      [
        'Napisać – написать, wysłać – отправить. Письмо написано, но так и лежит у профессора.',
        'Napisać is to write and wysłać is to send. The letter is written, but it’s still at the professor’s.',
      ]
    ),
    fact(
      'Profesor przyznaje, że sam też powoduje nieporozumienia.',
      [
        [
          'narrator',
          'Sobota. Karolina i Dzejson wreszcie siedzą u profesora. Profesor zakłada okulary i otwiera zeszyt.',
          study,
        ],
        ['professor', 'Witam państwa! Temat wykładu: „Jak unikać nieporozumień”.'],
        ['karolina', 'Pan żartuje, prawda?'],
        [
          'professor',
          'Skądże. Pracuję nad tym od dwudziestu lat. Zarówno w domu, jak i w pracy nieporozumienia biorą się stąd, że ktoś wie coś ważnego, ale nikomu tego nie mówi. Na szczęście mnie to nie dotyczy.',
        ],
      ],
      false,
      ['Последняя фраза профессора – о нём самом.', 'His last sentence is about himself.'],
      [
        'Mnie to nie dotyczy – «меня это не касается». Себя он виноватым не считает, хотя письмо так и не отправил.',
        'Mnie to nie dotyczy: that doesn’t apply to me. He sees no fault in himself, unsent letter or not.',
      ],
      true
    ),
    scene(
      'Dlaczego Dzejson nadal nie wie, kiedy będzie ciasto?',
      {
        lines: [
          [
            'narrator',
            'Wykład trwa trzy godziny, podczas których Dzejson ani na chwilę nie odkłada widelca.',
          ],
          [
            'dzejson',
            'Bardzo ciekawe, panie profesorze. A gdzie jest ciasto, które pan nam obiecał?',
          ],
          ['professor', 'Ciasto? Ciasto będzie w przyszły piątek.'],
        ],
      },
      [
        'Profesor zmienił nagle temat.',
        'Odpowiedź można rozumieć na dwa sposoby.',
        'Profesor zjadł ciasto sam.',
      ],
      1,
      ['С какого слова началась вся эта путаница?', 'Which word did the whole muddle begin with?'],
      [
        'W przyszły piątek: та же ловушка, что и в самом начале. Восемь дней с вилкой, и всё сначала!',
        'W przyszły piątek: the same trap as at the beginning. Eight days with a fork, and back to the start!',
      ]
    ),
    finale(
      [
        ['karolina', 'W przyszły czy w najbliższy, panie profesorze?'],
        ['professor', 'Och. Właśnie o tym jest druga część wykładu.'],
      ],
      [
        ['mam na myśli', 'я имею в виду', 'I mean'],
        ['czyli', 'то есть', 'in other words'],
        ['przesłyszeć się', 'ослышаться', 'to mishear'],
        ['nieporozumienie', 'недоразумение', 'a misunderstanding'],
        ['unikać', 'избегать', 'to avoid'],
      ]
    ),
  ],
  { once: true }
);

const workshop: Stage = { at: 'teodor', on: ['teodor', 'bociana'] };
export const threePosters = lesson(
  't01u4l2',
  'story',
  'bociana',
  ['Три афиши', 'Three posters'],
  ['Бочана переносит концерт. Опять.', 'Bociana is moving her concert. Again.'],
  [
    scene(
      'Czego Bociana boi się w sobotę?',
      {
        lines: [
          [
            'narrator',
            'Teodor zrobił plakaty na koncert Bociany: pięćdziesiąt sztuk, wszystkie identyczne. Do pracowni wpada Bociana.',
            workshop,
          ],
          ['bociana', 'Piękne! Ale sobota jest nieaktualna. Musimy przełożyć mój koncert.'],
          ['teodor', 'Dlaczego? Plakaty już wiszą na dole. Wszystkie pięćdziesiąt.'],
          [
            'bociana',
            'W sobotę jest mecz. Kto wtedy przyjdzie do opery? Ostatnio też śpiewałam w dniu meczu. Przyszło dwunastu widzów, z których połowa pomyliła drzwi. Gdybym wiedziała, że piłkarze znowu wybiorą moją sobotę, od razu poprosiłabym o inny termin.',
          ],
        ],
      },
      ['Prawie pustej sali.', 'Hałasu z boiska.', 'Spotkania z piłkarzami.'],
      0,
      [
        'Сколько зрителей пришло в прошлый раз и сколько из них – к ней?',
        'How many came last time, and how many of them came for her?',
      ],
      [
        'Dwunastu widzów, z których połowa…: двенадцать зрителей, из них половина ошиблась дверью. Все остальные были на матче.',
        'Dwunastu widzów, z których połowa…: twelve people, half of whom had the wrong door. The rest were at the match.',
      ]
    ),
    missing(
      [
        ['bociana', 'Przełóżmy go na niedzielę. Teodorze, nowe plakaty!'],
        ['narrator', 'Teodor pracuje całą noc.', { ...workshop, on: ['teodor'] }],
        ['narrator', 'Rano plakaty na niedzielę są gotowe. Bociana wpada znowu.', workshop],
      ],
      [
        'bociana',
        'Kochany, niedziela też jest nieaktualna! Coś mi ___: mam sesję zdjęciową, której w żaden sposób nie da się przełożyć.',
      ],
      ['spadło', 'zginęło', 'wypadło'],
      2,
      [
        'Устойчивое выражение: появилось срочное дело.',
        'A set phrase for when something comes up.',
      ],
      [
        'Coś mi wypadło – появилось неожиданное дело. Глагол wypaść здесь не о падении.',
        'Coś mi wypadło means something has come up. Nothing actually falls here.',
      ]
    ),
    next(
      [
        ['teodor', 'Jaką sesję?'],
        ['bociana', 'Do plakatu.'],
        [
          'narrator',
          'Do pracowni przychodzi Karolina, która chce kupić bilet. Nikt jednak nie wie, na jaki dzień.',
          { ...workshop, on: ['teodor', 'bociana', 'karolina'] },
        ],
        ['bociana', 'Mam! Poniedziałek o dwudziestej!'],
        [
          'karolina',
          'O dwudziestej jeszcze pracuję, a bardzo chciałabym cię usłyszeć. Czy dałoby się to przesunąć o godzinę?',
        ],
        ['bociana', 'Dla ciebie, kochana, nawet o dwie! Zaczynamy o osiemnastej.'],
      ],
      'karolina',
      [
        'Szkoda, w niedzielę nie mogę.',
        'Ale ja miałam na myśli później…',
        'Dziękuję, o dwudziestej drugiej mi pasuje.',
      ],
      1,
      ['В какую сторону Бочана сдвинула концерт?', 'Which way did Bociana move the concert?'],
      [
        'Каролина в восемь ещё работает, ей нужно позже. А концерт теперь раньше, в шесть.',
        'Karolina is still at work at eight, so she needs a later time. Now it’s earlier, at six.',
      ]
    ),
    fact(
      'Teodor żałuje, że od razu wpisał na plakatach datę.',
      [
        ['narrator', 'Teodor pracuje drugą noc.', { ...workshop, on: ['teodor'] }],
        [
          'narrator',
          'Rano trzecia seria jest gotowa: poniedziałek, osiemnasta. Bociana i Karolina już czekają.',
          { ...workshop, on: ['teodor', 'bociana', 'karolina'] },
        ],
        ['teodor', 'Nic już nie zmieniamy, prawda?'],
        [
          'bociana',
          'Oczywiście, że nie! Tylko jedna mała rzecz. Opera napisała do mnie: „Uprzejmie przypominamy, że w poniedziałki budynek jest zamknięty dla publiczności”.',
        ],
        [
          'teodor',
          'Czyli nie spałem dwie noce, mam sto pięćdziesiąt plakatów i ani jednego koncertu. Powinienem był zostawić na nich puste miejsce, w które każdy wpisałby sobie taki dzień, jaki lubi.',
        ],
      ],
      true,
      [
        'Powinienem był… – он говорит о том, чего не сделал.',
        'Powinienem był…: he’s talking about something he didn’t do.',
      ],
      [
        'Powinienem był zostawić – «надо было оставить». Так жалеют о том, чего уже не исправить.',
        'Powinienem był zostawić: I should have left. That’s how you regret what can’t be changed any more.',
      ]
    ),
    scene(
      'Dlaczego Teodorowi pasuje ta zmiana?',
      {
        lines: [
          ['narrator', 'Nagle dzwoni telefon. Bociana słucha i uśmiecha się coraz szerzej.'],
          [
            'bociana',
            'Kochani, boisko jest pod wodą, więc odwołali mecz! Skoro nikt nie gra, przekładamy koncert na sobotę!',
          ],
          ['karolina', 'Przecież od soboty zaczęliśmy!'],
          [
            'teodor',
            'Nie szkodzi. Plakaty na sobotę wiszą już na dole, więc pierwszy raz w tym tygodniu mogę iść spać.',
          ],
        ],
      },
      [
        'Sam chętnie obejrzałby mecz.',
        'Bociana obiecała mu bilet.',
        'Myśli, że pracę ma już za sobą.',
      ],
      2,
      ['Что на эту субботу уже готово?', 'What has he already got ready for that Saturday?'],
      [
        'Афиши на субботу давно висят, и он собирается спать. Mieć coś za sobą – оставить что-то позади.',
        'The Saturday posters are up already, so he can sleep. Mieć coś za sobą is to have something behind you.',
      ]
    ),
    scene(
      'Co teraz musi zrobić Teodor?',
      {
        lines: [
          [
            'narrator',
            'W drzwiach staje pan Rudek. Wygląda na zadowolonego.',
            { ...workshop, on: ['teodor', 'bociana', 'karolina', 'rudek'] },
          ],
          ['rudek', 'Dzień dobry. Na dole wisiały jakieś plakaty.'],
          ['teodor', 'Moje! A gdzie są teraz?'],
          [
            'rudek',
            'Wyrzuciłem. Wszystkie. Zasłaniały mi okno. A przez to okno od trzydziestu lat patrzę, czy ktoś nie idzie.',
          ],
        ],
      },
      ['Zrobić plakaty jeszcze raz.', 'Umyć okno pana Rudka.', 'Odwołać sobotni koncert.'],
      0,
      ['Что стало с афишами на субботу?', 'What happened to the posters for Saturday?'],
      [
        'Афиши на субботу Рудек выбросил: wyrzuciłem. Нужны новые, в четвёртый раз.',
        'Rudek threw the Saturday posters away: wyrzuciłem. New ones are needed, for the fourth time.',
      ]
    ),
    finale(
      [
        ['bociana', 'Teodorze, kochany… Pięćdziesiąt sztuk. Na sobotę.'],
        ['teodor', 'Dobrze. Ale tym razem napiszę: „Koncert. Kiedyś”.'],
      ],
      [
        ['przełożyć', 'перенести на другой день', 'to move to another day'],
        ['odwołać', 'отменить', 'to cancel'],
        ['przesunąć', 'сдвинуть по времени', 'to shift'],
        ['nieaktualny', 'уже не в силе', 'no longer valid'],
        ['coś mi wypadło', 'у меня появилось срочное дело', 'something’s come up'],
      ]
    ),
  ],
  { once: true }
);

const barber: Stage = { at: 'dzejson', on: ['dzejson', 'karolina', 'teodor'] };
// At six in December it is still dark.
const cafe: Stage = { at: 'cafe', on: ['karolina'], dark: true };
export const riverAtFive = lesson(
  't01u5l2',
  'story',
  'dzejson',
  ['Река в пять утра', 'The river at five a.m.'],
  ['Джейсон зовёт всех купаться. В декабре.', 'Dzejson invites everyone for a swim. In December.'],
  [
    scene(
      'Co Karolina naprawdę myśli o tym pomyśle?',
      {
        lines: [
          [
            'narrator',
            'Grudzień. Karolina i Teodor piją u Dzejsona kawę. Za oknem pada śnieg, a Dzejson ma pomysł.',
            barber,
          ],
          [
            'dzejson',
            'W sobotę o piątej rano kąpiemy się w rzece! Woda ma cztery stopnie i właśnie o to chodzi: ciało pracuje, głowa odpoczywa, a po wyjściu człowiek czuje się o dziesięć lat młodszy. Gdybym odkrył to wcześniej, dziś chodziłbym jeszcze do przedszkola.',
          ],
          [
            'karolina',
            'W grudniu?! Dzięki, że o mnie pomyślałeś. Chętnie bym poszła, ale mam już plany.',
          ],
          ['dzejson', 'Na piątą rano?'],
          ['karolina', 'Tak. Śpię.'],
        ],
      },
      [
        'Żałuje, że nie może pójść.',
        'Nie ma na niego najmniejszej ochoty.',
        'Uważa, że piątek byłby lepszy.',
      ],
      1,
      ['Что у неё за «планы»?', 'What exactly are her “plans”?'],
      [
        'Dzięki, że…, chętnie bym…, ale… – формула вежливого отказа. А «планы» – это просто сон.',
        'Dzięki, że…, chętnie bym…, ale… is the recipe for a polite no. Her “plans” are to be asleep.',
      ]
    ),
    missing(
      [['dzejson', 'Teodorze, a ty? Komu jak komu, ale tobie odpoczynek na pewno się przyda.']],
      [
        'teodor',
        'Ja też ___ poszedł, ale niestety mam problem z uchem, które nie znosi zimnej wody.',
      ],
      ['chętnie bym', 'na pewno', 'może innym razem'],
      0,
      ['Так начинают вежливый отказ.', 'This is how a polite refusal begins.'],
      [
        'Chętnie bym poszedł – «я бы с радостью пошёл». Частица bym переехала с глагола на chętnie.',
        'Chętnie bym poszedł: I’d love to go. The particle bym has moved from the verb to chętnie.',
      ]
    ),
    fact(
      'Teodor odmawia, ponieważ źle słyszy.',
      [
        ['dzejson', 'Z uchem? Wczoraj słyszałeś przez ścianę, co jem!'],
        [
          'teodor',
          'No właśnie. Słyszę za dużo, i to nie tylko u ciebie, ale też na całej ulicy. Każdy lekarz powiedziałby mi, że potrzebuję ciszy.',
        ],
        ['dzejson', 'Pod wodą jest bardzo cicho, Teodorze.'],
        ['teodor', 'Może innym razem. Na przykład w lipcu.'],
      ],
      false,
      ['Что он слышал вчера через стену?', 'What did he hear through the wall yesterday?'],
      [
        'Слышит он прекрасно, даже słyszę za dużo. Ухо – отговорка, а może innym razem – вежливое «нет».',
        'His hearing is excellent: słyszę za dużo. The ear is an excuse, and może innym razem is a polite “no”.',
      ],
      true
    ),
    next(
      [
        [
          'narrator',
          'Sobota, szósta rano. Karolina nie może spać, więc siedzi w kawiarni. Kawa, gazeta, nikogo znajomego.',
          cafe,
        ],
        [
          'karolina',
          'Nareszcie cisza. Cudownie. I pomyśleć, że mogłabym teraz stać po szyję w lodowatej wodzie!',
        ],
        [
          'narrator',
          'Drzwi się otwierają. Wchodzi Teodor w wielkim szaliku.',
          { ...cafe, on: ['karolina', 'teodor'] },
        ],
        ['karolina', 'Teodor? A twoje ucho?'],
      ],
      'teodor',
      [
        'Dziękuję, woda była ciepła.',
        'Świetnie, idziemy razem nad rzekę!',
        'Karolina? A twoje plany?',
      ],
      2,
      [
        'Оба придумали отговорку, и оба пойманы.',
        'Both made up an excuse, and both have been caught.',
      ],
      [
        'Каролина спрашивает про его отговорку, и он отвечает тем же: A twoje plany?',
        'Karolina asks about his excuse, and he answers in kind: A twoje plany?',
      ]
    ),
    scene(
      'Dlaczego Dzejson nie wszedł do wody?',
      {
        lines: [
          [
            'karolina',
            'Skończyły się o piątej. Siadaj, tylko ani słowa Dzejsonowi! Gdyby nas tu zobaczył, musielibyśmy się kąpać aż do wiosny.',
          ],
          [
            'narrator',
            'Drzwi znowu się otwierają. Wchodzi Dzejson. Jest suchy i trochę smutny.',
            { ...cafe, on: ['karolina', 'teodor', 'dzejson'] },
          ],
          ['dzejson', 'Dzień dobry. Gorącą czekoladę, proszę. Bardzo gorącą.'],
          ['karolina', 'Dzejson? A rzeka?'],
          [
            'dzejson',
            'Wstałem o czwartej, szedłem godzinę przez śnieg, a na miejscu okazało się, że rzeka jest zajęta. Pływał tam pan Rudek, który oświadczył, że przychodzi nad rzekę wyłącznie dla ciszy. I popatrzył na mnie tak, że nawet nie zdjąłem czapki.',
          ],
        ],
      },
      [
        'Woda była dla niego za zimna.',
        'Zrozumiał, że komuś by przeszkadzał.',
        'Zabłądził w śniegu.',
      ],
      1,
      ['Зачем туда ходит Рудек?', 'What does Rudek go there for?'],
      [
        'Wyłącznie dla ciszy – исключительно ради тишины. Это вежливое «уходи», и Джейсон его понял.',
        'Wyłącznie dla ciszy, purely for the silence, is a polite way of saying “go away”. Dzejson took the hint.',
      ]
    ),
    scene(
      'Dlaczego Karolina i Teodor czują się niezręcznie?',
      {
        lines: [
          ['narrator', 'Dzejson patrzy na Karolinę, potem na Teodora, potem na dwie duże kawy.'],
          ['dzejson', 'Chwileczkę. A co wy tu robicie?'],
          ['karolina', 'My? Czekamy na ciebie! Baliśmy się, że zmarzniesz. Prawda, Teodorze?'],
          ['teodor', 'Ja… leczę ucho. Kawą.'],
        ],
      },
      [
        'Martwią się o zdrowie Dzejsona.',
        'Nie mają czym zapłacić za kawę.',
        'Ich wymówki właśnie wyszły na jaw.',
      ],
      2,
      [
        'Где оба должны были быть в это время, по их словам?',
        'Where did they both say they’d be at this hour?',
      ],
      [
        'Она «спит», у него «болит ухо», а оба сидят в кафе. Wyjść na jaw – раскрыться, стать явным.',
        'She’s “asleep”, he’s “ill”, and here they are over coffee. Wyjść na jaw is to come to light.',
      ]
    ),
    finale(
      [
        [
          'narrator',
          'Drzwi otwierają się trzeci raz. Wchodzi pan Rudek, z którego futra kapie woda.',
          { ...cafe, on: ['karolina', 'teodor', 'dzejson', 'rudek'] },
        ],
        ['rudek', 'Rzeka już wolna. Niestety moje futro schnie trzy dni.'],
        ['dzejson', 'Mam suszarkę! A wy słyszeliście? Rzeka wolna! Idziemy?'],
        ['karolina', 'Chętnie bym poszła, ale…'],
      ],
      [
        ['chętnie bym', 'я бы с радостью', 'I’d love to'],
        ['niestety', 'к сожалению', 'unfortunately'],
        ['innym razem', 'в другой раз', 'some other time'],
        ['dzięki, że', 'спасибо, что', 'thanks for'],
        ['suszarka', 'фен', 'a hairdryer'],
      ]
    ),
  ],
  { once: true }
);
