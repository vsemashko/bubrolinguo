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
      'Co robi Teodor wieczorem, po obiedzie?',
      {
        lines: [
          [
            'narrator',
            'Jest poniedziałek. W sobotę Karolina i Teodor mają razem koncert, ale jeszcze ani razu nie ćwiczyli.',
            studio,
          ],
          ['karolina', 'Szukam terminu na próbę. Może w środę o szesnastej?'],
          ['narrator', 'Teodor otwiera swój kalendarz. Kalendarz jest bardzo gruby.'],
          ['teodor', 'O szesnastej jeszcze pracuję. Kończę najwcześniej o osiemnastej.'],
          ['karolina', 'To o osiemnastej?'],
          ['teodor', 'O osiemnastej jem obiad. A potem sprzątam biurko. Do dwudziestej drugiej.'],
        ],
      },
      ['Jeszcze pracuje.', 'Ćwiczy przed koncertem.', 'Sprząta biurko.'],
      2,
      ['Что стоит после слова potem?', 'What comes after the word potem?'],
      [
        'A potem sprzątam biurko: после обеда он убирает стол. До десяти вечера!',
        'A potem sprzątam biurko: after dinner he tidies his desk. Until ten at night!',
      ]
    ),
    missing(
      [['karolina', 'A czwartek?']],
      [
        'teodor',
        'W czwartek mam okienko! Mogę ___ próbę między obiad a zebranie. Mam dokładnie dwanaście minut.',
      ],
      ['wcisnąć', 'ugotować', 'zgubić'],
      0,
      [
        'Между обедом и собранием всего двенадцать минут. Что сделать с репетицией?',
        'There are only twelve minutes between dinner and a meeting. What can he do with the rehearsal?',
      ],
      [
        'Wcisnąć – втиснуть, найти место между двумя делами: między obiad a zebranie.',
        'Wcisnąć means to squeeze in between two other things: między obiad a zebranie.',
      ]
    ),
    scene(
      'Czym jest zajęty pan Rudek do dwunastej?',
      {
        lines: [
          ['karolina', 'Dwanaście minut? W dwanaście minut nawet nie podłączymy mikrofonu!'],
          [
            'narrator',
            'Do studia wchodzi pan Rudek. To on ma klucze do całego budynku.',
            { ...studio, on: ['karolina', 'teodor', 'rudek'] },
          ],
          ['karolina', 'Panie Rudku, o której otwiera pan studio?'],
          ['rudek', 'O dwunastej. Do dwunastej jestem zajęty.'],
          ['karolina', 'A co pan robi do dwunastej?'],
          ['rudek', 'Nic. I nie lubię, kiedy ktoś mi przeszkadza.'],
        ],
      },
      ['Naprawia mikrofon.', 'Niczym, chce mieć spokój.', 'Szuka kluczy do studia.'],
      1,
      ['Что Рудек отвечает Каролине?', 'What does Rudek tell Karolina?'],
      [
        'Рудек честно говорит nic, «ничего». И просит в этом не мешать.',
        'Rudek admits he does nothing. And he doesn’t like being disturbed while he does it.',
      ]
    ),
    next(
      [
        [
          'narrator',
          'Karolina patrzy na kalendarz Teodora. Środa, czwartek, piątek… Nie ma ani jednej wolnej godziny.',
        ],
        ['karolina', 'Cudownie. W sobotę koncert, a my nie mamy kiedy ćwiczyć.'],
        ['teodor', 'Chwileczkę… A szósta rano? O szóstej rano mój kalendarz jest pusty!'],
      ],
      'karolina',
      [
        'Szkoda, wieczorem mam już inne plany.',
        'O szóstej rano? Przecież wtedy wszyscy jeszcze śpią!',
        'Dobrze, to do zobaczenia po obiedzie.',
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
      'Pan Rudek może otworzyć studio o szóstej rano.',
      [
        ['teodor', 'No właśnie. Nikt jeszcze nie pracuje i nikt nam nie przeszkadza.'],
        ['karolina', 'Panie Rudku, da pan radę otworzyć studio w środę o szóstej rano?'],
        ['rudek', 'Dam radę. O szóstej dopiero zaczynam nic nie robić.'],
      ],
      true,
      ['Dać radę – справиться, смочь.', 'Dać radę means to manage.'],
      [
        'Dam radę – «смогу». В шесть Рудек уже на ногах и как раз приступает к своему «ничего».',
        'Dam radę means “I can manage”. At six Rudek is up and just about to start doing nothing.',
      ]
    ),
    scene(
      'Dlaczego Teodor nie przyszedł na próbę?',
      {
        lines: [
          [
            'narrator',
            'Środa, szósta rano. Karolina i pan Rudek czekają. Studio jest otwarte, a kawa gorąca. Nie ma tylko Teodora.',
            { ...studio, on: ['karolina', 'rudek'] },
          ],
          [
            'narrator',
            'Karolina dzwoni do Teodora. Teodor odbiera dopiero za siódmym razem.',
            { at: 'karolina', on: ['karolina', 'rudek'], far: { at: 'teodor', on: ['teodor'] } },
          ],
          ['karolina', 'Teodorze, gdzie jesteś? Czekamy na ciebie!'],
          ['teodor', 'Karolina? Nie mogę teraz rozmawiać. Jestem bardzo zajęty.'],
          ['karolina', 'Czym jesteś zajęty o szóstej rano?!'],
          ['teodor', 'Śpię. Zapomniałem wpisać sen do kalendarza.'],
        ],
      },
      [
        'Zapomniał, że o szóstej zwykle śpi.',
        'Pan Rudek nie otworzył studia.',
        'O szóstej miał zebranie.',
      ],
      0,
      ['Чем Теодор занят в шесть утра?', 'What is Teodor busy with at six in the morning?'],
      [
        'Утро в календаре было пустым, потому что сон Теодор туда не записал. А в шесть он спит.',
        'His calendar was empty at six because he never wrote sleep into it. And at six he’s asleep.',
      ]
    ),
    finale(
      [
        ['rudek', 'Widzi pani? Do dwunastej lepiej nic nie planować.'],
        [
          'karolina',
          'Dobrze, Teodorze, wciśnij mnie w czwartek. Dwanaście minut! Mikrofon podłączę już dziś.',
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
      'Gdzie naprawdę jest Dzejson?',
      {
        lines: [
          [
            'narrator',
            'Karolina zaprosiła przyjaciół na kolację. Zupa jest gorąca, stół nakryty, a krzesła puste.',
            supper,
          ],
          [
            'narrator',
            'Karolina bierze telefon. Najpierw dzwoni do Dzejsona.',
            { ...supper, far: { at: 'bathroom', on: ['dzejson'] } },
          ],
          ['karolina', 'Halo, Dzejson? Jest już siódma. Gdzie jesteś?'],
          ['dzejson', 'Już jadę! Będę za pięć minut!'],
          ['karolina', 'A co tak szumi?'],
          ['dzejson', 'To… deszcz.'],
          ['karolina', 'Przecież nie pada. Ty jeszcze jesteś pod prysznicem!'],
        ],
      },
      ['W samochodzie.', 'Na deszczu.', 'W łazience.'],
      2,
      ['Что шумит, если дождя нет?', 'What’s making that noise if it isn’t raining?'],
      [
        'Дождя нет, шумит душ. Jeszcze: он до сих пор там, хотя говорит już jadę.',
        'It isn’t raining, that’s the shower. Jeszcze: he’s still in it, though he says już jadę.',
      ]
    ),
    next(
      [
        ['dzejson', 'Ale już bez szamponu! Zaraz wychodzę!'],
        [
          'narrator',
          'Karolina dzwoni do Szarlotki. Szarlotka nigdy się nie spóźnia.',
          { ...supper, far: { at: 'stairs', on: ['szarlotka'] } },
        ],
        ['szarlotka', 'Ja już jestem na miejscu! Stoję pod twoimi drzwiami i pukam!'],
        ['narrator', 'Karolina otwiera drzwi. Nikogo tam nie ma.'],
        ['karolina', 'Dziwne. A jaki to adres?'],
        ['szarlotka', 'Zielone drzwi, ulica Lipowa, numer dwanaście…'],
      ],
      'karolina',
      [
        'Szarlotko, na Lipowej już nie mieszkam. Od dwóch lat!',
        'Świetnie, już cię widzę! Wchodź!',
        'Przepraszam, jeszcze jestem pod prysznicem!',
      ],
      0,
      [
        'Обе стоят у дверей, но друг друга не видят.',
        'They’re both at a door, but they can’t see each other.',
      ],
      [
        'За дверью никого: Шарлотка приехала по старому адресу. Już nie mieszkam – больше не живу.',
        'There’s nobody at the door: Szarlotka is at the old address. Już nie mieszkam: I no longer live there.',
      ]
    ),
    fact(
      'Szarlotka wie, gdzie teraz mieszka Karolina.',
      [
        ['szarlotka', 'Ojej! Już biegnę! Będę za pół godziny!'],
        [
          'narrator',
          'Szarlotka nie pyta o nowy adres i rozłącza się. Mija godzina. Karolina siedzi sama, a zupa stygnie.',
          supper,
        ],
      ],
      false,
      ['О чём Шарлотка не спросила?', 'What did Szarlotka not ask about?'],
      [
        'Nie pyta o nowy adres: Шарлотка уже бежит, но не знает куда.',
        'Nie pyta o nowy adres: Szarlotka is already running, but she doesn’t know where to.',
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
          ['teodor', 'Pierwszy? Przecież jest już ósma! Specjalnie przyszedłem godzinę później!'],
          ['karolina', 'Specjalnie? Dlaczego?'],
          ['teodor', 'Bo zawsze przychodzę punktualnie i zawsze siedzę sam.'],
        ],
      },
      ['Pomylił godzinę.', 'Nie chciał znowu siedzieć sam.', 'Długo szukał adresu.'],
      1,
      ['Что бывает, когда Теодор приходит вовремя?', 'What happens when Teodor comes on time?'],
      [
        'Specjalnie – нарочно. Он приходит вовремя и всегда сидит один, вот и опоздал специально.',
        'Specjalnie means on purpose. He’s always on time and always alone, so this time he came late.',
      ]
    ),
    missing(
      [
        ['karolina', 'Dziś też. Siadaj. Zupa jest już zimna, ale za to cała dla ciebie.'],
        [
          'narrator',
          'Kwadrans później w drzwiach staje Dzejson. Ma mokrą głowę i szampon za uchem.',
          { ...supper, on: ['karolina', 'teodor', 'dzejson'] },
        ],
        ['dzejson', 'Mówiłem: będę za pięć minut!'],
      ],
      ['teodor', 'Pięć minut? Jest ___ piętnaście po ósmej!'],
      ['jeszcze', 'już', 'dopiero'],
      1,
      ['Рано это или поздно для ужина в семь?', 'Is that early or late for a supper at seven?'],
      [
        'Już: уже так поздно. Dopiero значило бы, что ещё рано, «только четверть девятого».',
        'Już: it’s as late as that. Dopiero would mean it’s still early, “only a quarter past eight”.',
      ]
    ),
    scene(
      'Co się stało z zupą?',
      {
        lines: [
          ['narrator', 'Dzejson zagląda do garnka. Garnek jest pusty.'],
          ['dzejson', 'A gdzie jest zupa?'],
          ['teodor', 'Była cała dla mnie. Karolina tak powiedziała.'],
        ],
      },
      ['Teodor ją zjadł.', 'Karolina ją wylała.', 'Dzejson ją przyniósł.'],
      0,
      ['Кто всё это время сидел за столом?', 'Who has been sitting at the table all this time?'],
      [
        'Каролина сказала, что весь суп для Теодора. Он понял это буквально.',
        'Karolina said all of the soup was for Teodor. He took her at her word.',
      ]
    ),
    finale(
      [
        ['karolina', 'Trudno, zamawiam pizzę. Będzie za pięć minut.'],
        ['teodor', 'Normalne pięć minut czy pięć minut Dzejsona?'],
        [
          'narrator',
          'Znowu ktoś puka. To Szarlotka z pizzą. Kurier też pojechał najpierw na Lipową.',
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
            'Jest środa. Karolina i Dzejson piją herbatę u profesora. Profesor ma dla nich zaproszenie.',
            study,
          ],
          ['professor', 'Zapraszam na mój wykład w przyszły piątek. Tutaj, u mnie. Będzie ciasto.'],
          ['karolina', 'W przyszły piątek, czyli pojutrze?'],
          ['professor', 'Nie, nie. Mam na myśli przyszły, a nie najbliższy.'],
          ['dzejson', 'Dla mnie najbliższy to przyszły. Przecież jeszcze go nie było.'],
          ['professor', 'Bardzo logiczne, panie Dzejsonie. Ale nie.'],
        ],
      },
      ['Piątek w tym tygodniu.', 'Piątek w następnym tygodniu.', 'Każdy piątek w tym miesiącu.'],
      1,
      [
        'Najbliższy – ближайший. Профессор говорит не о нём.',
        'Najbliższy is the nearest one, and he doesn’t mean that.',
      ],
      [
        'Не послезавтра, а через неделю: przyszły, а не najbliższy.',
        'Not the day after tomorrow, but the Friday after: przyszły, not najbliższy.',
      ]
    ),
    missing(
      [
        [
          'narrator',
          'Mijają dwa dni. Dzejson stoi pod drzwiami profesora. Nikt nie otwiera, więc Dzejson dzwoni do Karoliny.',
          { at: 'stairs', on: ['dzejson'], far: { at: 'karolina', on: ['karolina'] } },
        ],
        ['dzejson', 'Halo, Karolina? Gdzie wy wszyscy jesteście?'],
        ['karolina', 'W domu. Wykład jest dopiero za tydzień.'],
        ['dzejson', 'Jak to? Profesor powiedział: w piątek. A dziś jest piątek!'],
      ],
      ['karolina', 'Tak, ale chodziło mu o ___ piątek.'],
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
        ['dzejson', 'Może się przesłyszeliśmy? Może to znowu nie ten piątek?'],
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
        ['professor', 'Piszę wykład na jutro. Proszę państwa o ciszę.'],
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
          ['professor', 'Oczywiście. Dziś wykład nie jest jeszcze gotowy. Nie pisałem o tym?'],
          ['karolina', 'Nie, panie profesorze. Nie pisał pan.'],
          ['professor', 'Hm. Napisać to napisałem, ale chyba nie wysłałem.'],
        ],
      },
      [
        'Dzejson nie powtórzył tego Karolinie.',
        'Karolina nie przeczytała wiadomości.',
        'Wiadomość nie została wysłana.',
      ],
      2,
      ['Чем napisać отличается от wysłać?', 'How is napisać different from wysłać?'],
      [
        'Профессор написал сообщение, но, похоже, не отправил: chyba nie wysłałem.',
        'He wrote the message, but probably never sent it: chyba nie wysłałem.',
      ]
    ),
    fact(
      'Profesor od dawna interesuje się nieporozumieniami.',
      [
        [
          'narrator',
          'Sobota. Karolina i Dzejson wreszcie siedzą u profesora. Profesor zakłada okulary i otwiera zeszyt.',
          study,
        ],
        ['professor', 'Witam państwa! Temat wykładu: „Jak unikać nieporozumień”.'],
        ['karolina', 'Pan żartuje, prawda?'],
        ['professor', 'Skądże. Pracuję nad tym od dwudziestu lat.'],
      ],
      true,
      ['Как долго он над этим работает?', 'How long has he been working on it?'],
      [
        'Он не шутит: Pracuję nad tym od dwudziestu lat, двадцать лет изучает недоразумения.',
        'He isn’t joking: Pracuję nad tym od dwudziestu lat, he’s studied misunderstandings for twenty years.',
      ]
    ),
    scene(
      'Kiedy będzie ciasto?',
      {
        lines: [
          ['narrator', 'Wykład trwa trzy godziny. Przez cały czas Dzejson trzyma w ręku widelec.'],
          ['dzejson', 'Bardzo ciekawe, panie profesorze. A gdzie jest ciasto?'],
          ['professor', 'Ciasto? Ciasto będzie w przyszły piątek.'],
        ],
      },
      ['Dziś, po wykładzie.', 'W piątek, ale nie wiadomo który.', 'Jutro rano.'],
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
      'Dlaczego Bociana nie chce śpiewać w sobotę?',
      {
        lines: [
          [
            'narrator',
            'Teodor zrobił plakaty na koncert Bociany. Pięćdziesiąt sztuk, wszystkie identyczne. Do pracowni wpada Bociana.',
            workshop,
          ],
          ['bociana', 'Piękne! Ale sobota jest nieaktualna. Musimy przełożyć mój koncert.'],
          ['teodor', 'Dlaczego? Plakaty już wiszą na dole. Wszystkie pięćdziesiąt.'],
          ['bociana', 'W sobotę jest mecz. Kto wtedy przyjdzie do opery?'],
        ],
      },
      [
        'Boi się, że nikt nie przyjdzie.',
        'Sama chce obejrzeć mecz.',
        'Nie podobają jej się plakaty.',
      ],
      0,
      ['Где будет публика в субботу?', 'Where will the audience be on Saturday?'],
      [
        'Все будут смотреть матч. Kto wtedy przyjdzie? – вопрос, на который ответ «никто».',
        'Everybody will be watching the match. Kto wtedy przyjdzie? expects the answer “nobody”.',
      ]
    ),
    missing(
      [
        ['teodor', 'No dobrze. Na kiedy chcesz go przełożyć?'],
        ['bociana', 'Na niedzielę. Teodorze, nowe plakaty!'],
        ['narrator', 'Teodor pracuje całą noc.', { ...workshop, on: ['teodor'] }],
        ['narrator', 'Rano plakaty na niedzielę są gotowe. Bociana wpada znowu.', workshop],
      ],
      ['bociana', 'Kochany, niedziela też jest nieaktualna! Coś mi ___. Mam sesję zdjęciową.'],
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
          'Do pracowni przychodzi Karolina. Chce kupić bilet, ale nikt nie wie, na jaki dzień.',
          { ...workshop, on: ['teodor', 'bociana', 'karolina'] },
        ],
        ['bociana', 'Mam! Poniedziałek o dwudziestej!'],
        ['karolina', 'O dwudziestej jeszcze pracuję. Da się to przesunąć o godzinę?'],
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
      'Koncert będzie w poniedziałek o osiemnastej.',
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
          'Oczywiście, że nie! Tylko jedna mała rzecz. W poniedziałki opera jest zamknięta.',
        ],
        ['teodor', 'Czyli mam sto pięćdziesiąt plakatów i ani jednego koncertu.'],
      ],
      false,
      ['Работает ли опера в понедельник?', 'Is the opera open on Mondays?'],
      [
        'Opera jest zamknięta. Афиши есть, а концерта нет: ani jednego koncertu.',
        'Opera jest zamknięta. There are posters, but no concert at all: ani jednego koncertu.',
      ]
    ),
    scene(
      'Dlaczego koncert może być w sobotę?',
      {
        lines: [
          ['narrator', 'Nagle dzwoni telefon. Bociana słucha i uśmiecha się coraz szerzej.'],
          [
            'bociana',
            'Kochani, boisko jest pod wodą i odwołali mecz! Przekładamy koncert na sobotę!',
          ],
          ['karolina', 'Przecież od soboty zaczęliśmy!'],
          ['teodor', 'Nie szkodzi. Plakaty na sobotę wiszą już na dole.'],
        ],
      },
      ['Karolina nie pracuje w sobotę.', 'Opera kupiła nowe plakaty.', 'Meczu nie będzie.'],
      2,
      ['Что значит odwołać?', 'What does odwołać mean?'],
      [
        'Odwołać – отменить. Матча не будет, и публика свободна.',
        'Odwołać means to cancel. There’s no match, so the audience is free.',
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
          ['rudek', 'Wyrzuciłem. Wszystkie. Zasłaniały mi okno.'],
        ],
      },
      ['Znowu zrobić plakaty.', 'Umyć okno pana Rudka.', 'Odwołać mecz.'],
      0,
      ['Что стало с афишами на субботу?', 'What happened to the posters for Saturday?'],
      [
        'Афиши на субботу Рудек выбросил: wyrzuciłem. Нужны новые.',
        'Rudek threw the Saturday posters away: wyrzuciłem. New ones are needed.',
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
      'Jakie plany ma Karolina na piątą rano?',
      {
        lines: [
          [
            'narrator',
            'Grudzień. Karolina i Teodor piją u Dzejsona kawę. Za oknem pada śnieg, a Dzejson ma pomysł.',
            barber,
          ],
          ['dzejson', 'W sobotę kąpiemy się w rzece! O piątej rano!'],
          ['karolina', 'W grudniu?!'],
          ['dzejson', 'Woda ma cztery stopnie. Ciało pracuje, głowa odpoczywa!'],
          ['karolina', 'Dzięki, że o mnie pomyślałeś. Chętnie bym poszła, ale mam już plany.'],
          ['dzejson', 'Na piątą rano?'],
          ['karolina', 'Tak. Śpię.'],
        ],
      },
      ['Idzie do pracy.', 'Zostaje w łóżku.', 'Jedzie nad rzekę.'],
      1,
      ['Что она отвечает последним словом?', 'What’s the last thing she says?'],
      [
        'Śpię – «сплю». Вежливый отказ: спасибо, желание и ale с причиной.',
        'Śpię: she’ll be asleep. A polite no: thanks, a wish, and ale with a reason.',
      ]
    ),
    missing(
      [['dzejson', 'Teodorze, a ty?']],
      ['teodor', 'Ja też ___ poszedł, ale niestety mam problem z uchem.'],
      ['chętnie bym', 'na pewno', 'może innym razem'],
      0,
      ['Так начинают вежливый отказ.', 'This is how a polite refusal begins.'],
      [
        'Chętnie bym poszedł – «я бы с радостью пошёл». Частица bym переехала с глагола на chętnie.',
        'Chętnie bym poszedł: I’d love to go. The particle bym has moved from the verb to chętnie.',
      ]
    ),
    fact(
      'Teodor wymyślił problem z uchem, bo nie chce się kąpać.',
      [
        ['dzejson', 'Z uchem? Wczoraj słyszałeś przez ścianę, co jem!'],
        ['teodor', 'No właśnie. Słyszę za dużo. Muszę odpocząć.'],
        ['dzejson', 'Pod wodą jest bardzo cicho, Teodorze.'],
        ['teodor', 'Może innym razem. Na przykład w lipcu.'],
      ],
      true,
      [
        'Человек, который слышит сквозь стену, жалуется на ухо.',
        'He can hear through a wall, and it’s his ear he complains about.',
      ],
      [
        'Слышит он прекрасно. Może innym razem, да ещё в июле – вежливое «нет».',
        'His hearing is excellent. Może innym razem, and in July at that, is a polite “no”.',
      ]
    ),
    next(
      [
        [
          'narrator',
          'Sobota, szósta rano. Karolina nie może spać, więc siedzi w kawiarni. Kawa, gazeta, nikogo znajomego.',
          cafe,
        ],
        ['karolina', 'Nareszcie cisza. Cudownie.'],
        [
          'narrator',
          'Drzwi się otwierają. Wchodzi Teodor w wielkim szaliku.',
          { ...cafe, on: ['karolina', 'teodor'] },
        ],
        ['karolina', 'Teodor? A twoje ucho?'],
      ],
      'teodor',
      ['Dziękuję, woda była ciepła.', 'Dzień dobry, jestem Teodor.', 'Karolina? A twoje plany?'],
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
      'Dlaczego Dzejson nie kąpał się w rzece?',
      {
        lines: [
          ['karolina', 'Skończyły się o piątej. Siadaj. Tylko ani słowa Dzejsonowi!'],
          [
            'narrator',
            'Drzwi znowu się otwierają. Wchodzi Dzejson. Jest suchy i trochę smutny.',
            { ...cafe, on: ['karolina', 'teodor', 'dzejson'] },
          ],
          ['dzejson', 'Dzień dobry. Gorącą czekoladę, proszę. Bardzo gorącą.'],
          ['karolina', 'Dzejson? A rzeka?'],
          ['dzejson', 'Miejsce było zajęte. Pływał tam pan Rudek. Powiedział, że lubi ciszę.'],
        ],
      },
      ['Woda była za zimna.', 'Pan Rudek chciał być tam sam.', 'Zabolało go ucho.'],
      1,
      ['Кто уже был в реке и что он сказал?', 'Who was already in the river, and what did he say?'],
      [
        'Lubi ciszę – вежливый способ сказать «уходи». И в реке Рудек охраняет свой покой.',
        'Lubi ciszę is a polite way of saying “go away”. Rudek guards his peace even in a river.',
      ]
    ),
    scene(
      'Co naprawdę robią w kawiarni Karolina i Teodor?',
      {
        lines: [
          ['narrator', 'Dzejson patrzy na Karolinę, potem na Teodora, potem na dwie duże kawy.'],
          ['dzejson', 'Chwileczkę. A co wy tu robicie?'],
          ['karolina', 'My? Czekamy na ciebie! Prawda, Teodorze?'],
          ['teodor', 'Ja… leczę ucho. Kawą.'],
        ],
      },
      ['Leczą ucho Teodora.', 'Czekają na Dzejsona.', 'Chowają się przed Dzejsonem.'],
      2,
      [
        'Помнишь, что Каролина сказала Теодору о Джейсоне?',
        'Remember what Karolina told Teodor about Dzejson?',
      ],
      [
        'Оба отказались купаться и надеялись, что Джейсон не узнает: ani słowa Dzejsonowi.',
        'They both said no to the swim and hoped Dzejson wouldn’t find out: ani słowa Dzejsonowi.',
      ]
    ),
    finale(
      [
        [
          'narrator',
          'Drzwi otwierają się trzeci raz. Wchodzi pan Rudek. Z jego futra kapie woda.',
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
