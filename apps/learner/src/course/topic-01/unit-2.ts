import { bi } from '../../concert/schema.ts';
import {
  fact,
  gap,
  group,
  lesson,
  meaning,
  say,
  scene,
  sort,
  tiles,
  tuneIn,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';
import { supperAtSeven } from './stories.ts';

const id = 't01u2';

const already = lesson(
  id + 'l1',
  'grammar',
  'teodor',
  ['Уже, ещё и только', 'Already, still and not until'],
  [
    'Объясни, почему время не подходит: dopiero, jeszcze, już.',
    'Explain why a time doesn’t work: dopiero, jeszcze, już.',
  ],
  [
    meaning(
      'O której Teodor wraca do domu?',
      {
        lines: [
          ['szarlotka', 'O szóstej będę pod twoimi drzwiami. Otworzysz?'],
          ['teodor', 'Wracam dopiero o siódmej.'],
        ],
      },
      'dopiero',
      ['O siódmej.', 'Jeszcze przed szóstą.', 'O ósmej wieczorem.'],
      0,
      [
        'В ответе Теодора dopiero стоит перед временем возвращения.',
        'Listen for the time that follows dopiero in Teodor’s reply.',
      ],
      [
        'Dopiero o siódmej – не раньше семи. До этого времени его дома нет.',
        'Dopiero o siódmej means not until seven. He won’t be back before that.',
      ]
    ),
    gap(
      'Jest ósma rano, więc sklep jest ___ zamknięty. Otwierają o dziewiątej.',
      ['już', 'dopiero', 'jeszcze'],
      2,
      ['Магазин откроется позже.', 'The shop opens later.'],
      [
        'Магазин ещё не открылся: jest jeszcze zamknięty. Если он уже закрылся, скажем jest już zamknięty.',
        'The shop hasn’t opened yet, so it’s jeszcze zamknięty. Once it has closed, it’s już zamknięty.',
      ]
    ),
    tiles(
      ['В восемь я ещё сплю.', 'I’m still asleep at eight.'],
      ['O ósmej jeszcze śpię.', 'O ósmej śpię jeszcze.', 'Jeszcze śpię o ósmej.'],
      'już ósma śpi',
      ['Сон продолжается.', 'You haven’t woken up yet.'],
      [
        'Jeszcze śpię – ещё сплю. Już śpię – уже сплю.',
        'Jeszcze śpię means “I’m still asleep”. Już śpię means “I’m already asleep”.',
      ]
    ),
    meaning(
      'Co robi Dzejson o dziewiątej?',
      { lines: [['dzejson', 'Nie dzwoń o dziewiątej. Wtedy jeszcze ćwiczę.']] },
      'jeszcze',
      ['Dopiero zaczyna trening.', 'Kończy trening przed dziewiątą.', 'Nadal trenuje.'],
      2,
      ['Подумай, что в девять ещё не закончилось.', 'Think about what’s still going on at nine.'],
      [
        'Jeszcze ćwiczę: тренировка началась раньше и в девять продолжается.',
        'Jeszcze ćwiczę: the workout started earlier and is still going on at nine.',
      ]
    ),
    gap(
      'Pociąg odjechał o piątej, a jest szósta. Na ten pociąg ___ nie zdążysz.',
      ['już', 'jeszcze', 'dopiero'],
      0,
      ['Поздно.', 'It’s too late.'],
      [
        'Już nie zdążysz – ты уже не успеешь. Jeszcze nie значит «ещё не».',
        'Już nie zdążysz: it’s too late to make it. Jeszcze nie means “not yet”.',
      ]
    ),
    tiles(
      ['Я заканчиваю только после семи.', 'I don’t finish until after seven.'],
      ['Kończę dopiero po siódmej.', 'Dopiero po siódmej kończę.', 'Kończę po siódmej dopiero.'],
      'tylko siódma siódmą',
      ['Речь о том, насколько поздно заканчивается дело.', 'Think about how late the finish is.'],
      [
        'Dopiero po siódmej – только после семи, не раньше. Tylko ограничивает выбор: tylko w piątki – только по пятницам.',
        'Dopiero po siódmej means “not until after seven”. Tylko limits the choice: tylko w piątki, “only on Fridays”.',
      ]
    ),
    tiles(
      ['В десять я уже на работе.', 'I’m already at work by ten.'],
      [
        'O dziesiątej już jestem w pracy.',
        'O dziesiątej jestem już w pracy.',
        'O dziesiątej już w pracy jestem.',
        'Już jestem w pracy o dziesiątej.',
        'Jestem już w pracy o dziesiątej.',
      ],
      'jeszcze praca dziesiąta',
      ['На работе: w + какая форма?', 'At work: w plus which form?'],
      [
        'Już jestem w pracy – уже на работе. После w нужен местный падеж: w pracy.',
        'Już jestem w pracy: already at work. W takes the locative here: w pracy.',
      ]
    ),
    gap(
      'O czwartej nie mogę. Niestety kończę ___ o piątej, godzinę za późno.',
      ['jeszcze', 'dopiero', 'już'],
      1,
      ['Что значит godzinę za późno?', 'What does godzinę za późno mean?'],
      [
        'Предлагают четыре, а конец в пять, то есть позже: dopiero o piątej.',
        'Four was suggested, and you finish later than that: dopiero o piątej.',
      ]
    ),
    meaning(
      'Co mówi Bociana?',
      { lines: [['bociana', 'Po dziewiątej już nie śpiewam.']] },
      'już nie',
      [
        'Zaczyna śpiewać dopiero o dziewiątej.',
        'Kończy najpóźniej o dziewiątej.',
        'Kończy dopiero po dziewiątej.',
      ],
      1,
      ['Już nie: было и прекратилось.', 'Już nie: it was going on, and it stopped.'],
      [
        'После девяти она уже не поёт. Значит, заканчивает не позже девяти.',
        'She doesn’t sing after nine, so she finishes by nine at the latest.',
      ]
    ),
    tiles(
      ['В пятницу после обеда я уже не работаю.', 'On Friday afternoon I’m not working any more.'],
      [
        'W piątek po południu już nie pracuję.',
        'W piątek już nie pracuję po południu.',
        'W piątek już po południu nie pracuję.',
        'W piątek po południu nie pracuję już.',
      ],
      'jeszcze piątku południe',
      ['Как сказать «больше не», если действие закончилось?', 'How do you say “not any more”?'],
      [
        'Już nie pracuję – уже не работаю. Jeszcze nie pracuję значит «пока не работаю».',
        'Już nie pracuję: not any more. Jeszcze nie pracuję would mean “not yet”.',
      ]
    ),
  ]
);

const yet = lesson(
  id + 'l3',
  'grammar',
  'teodor',
  ['Ещё нет или уже нет?', 'Not yet or not any more?'],
  ['Скажи, что продолжается, а что закончилось.', 'Say what’s still going on and what’s over.'],
  [
    tiles(
      ['Сейчас только три часа!', 'It’s only three o’clock!'],
      ['Jest dopiero trzecia!', 'Jest trzecia dopiero!'],
      'trzeciej tylko jeszcze',
      ['Рано: до встречи ещё далеко.', 'It’s early. There’s plenty of time left.'],
      [
        'Jest dopiero trzecia: кажется, что рано. Час стоит в именительном падеже.',
        'Jest dopiero trzecia: it feels early. The hour stays in the nominative.',
      ]
    ),
    gap(
      'Spokojnie, mamy dużo czasu. Jest ___ druga!',
      ['już', 'wcześniej', 'dopiero'],
      2,
      ['Времени много, значит, ещё рано.', 'There’s plenty of time, so it’s early.'],
      [
        'Dopiero druga – всего два часа, ещё рано. Już druga – уже два, позже, чем ожидалось.',
        'Dopiero druga means “only two”, still early. Już druga means “two already”, later than expected.',
      ]
    ),
    tiles(
      ['Я ещё не знаю, когда закончу.', 'I don’t know yet when I’ll finish.'],
      ['Jeszcze nie wiem, kiedy skończę.', 'Nie wiem jeszcze, kiedy skończę.'],
      'już kończyć wie',
      ['Ответа пока нет, но он будет.', 'There’s no answer yet, but there will be.'],
      [
        'Jeszcze nie – ещё не: это пока не произошло. Już nie – больше не. Skończę – закончу, один раз.',
        'Jeszcze nie means “not yet”. Już nie means “not any more”. Skończę is one finished action.',
      ]
    ),
    scene(
      'Kiedy Teodor może być w domu najwcześniej?',
      {
        lines: [
          ['karolina', 'Teodorze, spotkamy się u ciebie o piątej?'],
          ['teodor', 'Mam dziś pracę do szóstej, a potem jeszcze godzinę drogi.'],
        ],
      },
      ['O piątej po południu.', 'O siódmej wieczorem.', 'Już o szóstej wieczorem.'],
      1,
      [
        'К часу окончания работы прибавь время в пути.',
        'Add the journey home to the time work finishes.',
      ],
      [
        'Do szóstej значит «до шести», а jeszcze godzinę drogi добавляет ещё час в пути. Раньше семи дома его не будет.',
        'Do szóstej means “until six”. Jeszcze godzinę drogi adds an hour of travel, so he can’t be home before seven.',
      ]
    ),
    tiles(
      ['Фильм уже начался?', 'Has the film started yet?'],
      [
        'Czy film już się zaczął?',
        'Czy film się już zaczął?',
        'Czy już się zaczął film?',
        'Film już się zaczął?',
        'Film się już zaczął?',
        'Czy już film się zaczął?',
        'Czy film już zaczął się?',
        'Już się zaczął film?',
        'Już film się zaczął?',
        'Zaczął się już film?',
      ],
      'zaczęła jeszcze zacznie',
      ['Film – мужской род.', 'Film is masculine.'],
      [
        'Już się zaczął – уже начался. Если нет, ответ: jeszcze nie.',
        'Już się zaczął: it has already started. If it hasn’t, the answer is jeszcze nie.',
      ]
    ),
    gap(
      'Obiad ___ nie jest gotowy. Będzie za dziesięć minut.',
      ['jeszcze', 'dopiero', 'już'],
      0,
      ['Обед будет чуть позже.', 'Lunch will be ready a bit later.'],
      [
        'Jeszcze nie jest gotowy – ещё не готов. Już nie значило бы, что готов он был раньше.',
        'Jeszcze nie jest gotowy: it isn’t ready yet. Już nie would mean it used to be ready.',
      ]
    ),
    tiles(
      ['Поезд только в десять, у нас есть время.', 'The train isn’t until ten, so we have time.'],
      [
        'Pociąg jest dopiero o dziesiątej, mamy czas.',
        'Pociąg jest o dziesiątej dopiero, mamy czas.',
        'Pociąg dopiero o dziesiątej, mamy czas.',
        'Pociąg o dziesiątej dopiero, mamy czas.',
      ],
      'tylko dziesiąta czasu',
      ['Поезд будет не раньше десяти.', 'The train won’t come before ten.'],
      [
        'Dopiero o dziesiątej – не раньше десяти. Tylko o dziesiątej значило бы, что других поездов нет.',
        'Dopiero o dziesiątej: not until ten. Tylko o dziesiątej would mean there are no other trains.',
      ]
    ),
    sort(
      [
        'Wrócę dopiero w przyszłym tygodniu.',
        'Wrócę w przyszłym tygodniu dopiero.',
        'Dopiero w przyszłym tygodniu wrócę.',
        'W przyszłym tygodniu dopiero wrócę.',
      ],
      ['Что подчёркивает dopiero?', 'What does dopiero stress?'],
      [
        'Обычно dopiero стоит перед тем, что оно подчёркивает. В разговоре его можно поставить и в конец.',
        'Dopiero normally comes before what it stresses. In conversation it can also come at the end.',
      ]
    ),
    tiles(
      ['Ты ещё работаешь или уже дома?', 'Are you still working or already at home?'],
      [
        'Jeszcze pracujesz czy już jesteś w domu?',
        'Jeszcze pracujesz czy jesteś już w domu?',
        'Pracujesz jeszcze czy już jesteś w domu?',
        'Pracujesz jeszcze czy jesteś już w domu?',
      ],
      'ponieważ dom pracuje',
      ['Какое «или» ставят в вопросе с выбором?', 'Which “or” asks you to choose?'],
      [
        'Когда просят выбрать одно из двух, обычно говорят czy: kawa czy herbata? Albo в вопросах тоже бывает, но здесь естественнее czy.',
        'To make someone choose between two things, Polish normally uses czy: kawa czy herbata? Albo occurs in questions too, but czy is more natural here.',
      ]
    ),
    scene(
      'Kiedy profesor ma czas?',
      {
        listen:
          'W poniedziałek mam wykład do dwunastej, a potem całe popołudnie wolne. W czwartek jestem wolny dopiero od trzeciej.',
        actor: 'professor',
      },
      ['W poniedziałek o jedenastej.', 'W czwartek o drugiej.', 'W poniedziałek po południu.'],
      2,
      ['Проверь каждый вариант по его словам.', 'Check every option against what he says.'],
      [
        'В понедельник лекция до двенадцати, потом он свободен. В четверг – не раньше трёх.',
        'On Monday his lecture ends at twelve. On Thursday he isn’t free until three.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'professor',
  ['Очередь за пончиками', 'The doughnut queue'],
  [
    'Профессор с четырёх утра ждёт один пончик и всех пропускает вперёд.',
    'The professor has queued for one doughnut since four a.m., and he lets everybody go first.',
  ],
  [
    tuneIn(
      ['w kolejce', 'в очереди', 'in the queue'],
      ['przepuściłem', 'я пропустил вперёд', 'I let somebody go first'],
      ['z różą', 'с розовым вареньем', 'with rose jam'],
      ['rozdałam', 'я раздала', 'I’ve given out']
    ),
    scene(
      'Jak zmieniła się sytuacja profesora?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina i „Poranek z mikrofonem”. Jest dopiero szósta, a przed nową cukiernią stoi już ponad dwadzieścia osób, mimo że otwierają o siódmej. Dzień dobry, panie profesorze! Długo pan czeka?',
          ],
          [
            'professor',
            'Od czwartej, pani Karolino. O czwartej byłem pierwszy, a teraz jestem dopiero ósmy.',
          ],
          ['karolina', 'Jak to? W kolejce zwykle idzie się do przodu!'],
          [
            'professor',
            'Zwykle tak. Najpierw jednak przepuściłem pewną panią, ponieważ tak mnie wychowano. Potem pojawił się jej mąż, a małżeństw przecież nie wypada rozdzielać.',
          ],
        ],
      },
      [
        'Jest coraz bliżej drzwi.',
        'Stracił miejsce, bo się spóźnił.',
        'Jest teraz dalej od wejścia.',
      ],
      2,
      ['Каким он был в четыре и каким стал?', 'Where was he at four, and where is he now?'],
      [
        'Byłem pierwszy, a teraz jestem dopiero ósmy. Dopiero здесь – «всего лишь»: был первым, стал только восьмым.',
        'Byłem pierwszy, a teraz jestem dopiero ósmy. Dopiero means “only” here: he was first and now he’s only eighth.',
      ]
    ),
    scene(
      'Dlaczego Karolina chce pilnować profesora?',
      {
        lines: [
          ['karolina', 'Na razie to dopiero dwie osoby. A pozostałe pięć?'],
          [
            'professor',
            'Sąsiedzi tego małżeństwa. I pies, który o nic nie prosił, tylko patrzył na mnie tak smutno, że nie potrafiłem mu odmówić.',
          ],
          ['karolina', 'Do siódmej przepuści pan pół miasta! A zależy panu na tych pączkach?'],
          [
            'professor',
            'Na jednym. Z różą. Takie piekła moja babcia i od tamtej pory nie jadłem równie dobrego. Gdybym był mniej uprzejmy, miałbym go prawie w ręku. Obawiam się jednak, że wtedy wcale by mi nie smakował.',
          ],
          ['karolina', 'Dobrze, to ja pana przypilnuję. Od teraz nikogo już pan nie przepuszcza!'],
        ],
      },
      ['Boi się, że profesor zaśnie.', 'Jest zbyt miły dla innych.', 'Pies ciągle mu przeszkadza.'],
      1,
      ['Чем он занят с четырёх утра?', 'What has he been doing since four?'],
      [
        'Nikogo już pan nie przepuszcza: больше он никого не пропустит. Сам профессор не умеет отказать даже собаке.',
        'Nikogo już pan nie przepuszcza: he won’t let anyone else through. Left to himself, he can’t refuse even a dog.',
      ]
    ),
    scene(
      'Dlaczego profesor jest teraz pierwszy?',
      {
        lines: [
          [
            'karolina',
            'Uwaga, drzwi się otwierają! Wszyscy biegną! Ale… zaraz, to przecież nie te drzwi!',
          ],
          [
            'rudek',
            'Dzień dobry, tu Rudek. Ja tu tylko mieszkam. Otworzyłem, bo chciałem wyjść po gazetę, a do kuchni weszło mi dwadzieścia osób. Jedna pani prosi o sześć z różą.',
          ],
          ['karolina', 'Myśleli, że już otwarte! Niech im pan powie, że cukiernia jest obok!'],
          ['rudek', 'Mówiłem. Odpowiedzieli, że poczekają.'],
          ['karolina', 'A pan, panie profesorze? Dlaczego pan nie pobiegł?'],
          [
            'professor',
            'Do cudzego domu nie wchodzę bez zaproszenia. Ale proszę spojrzeć, pani Karolino: przede mną nikogo już nie ma!',
          ],
        ],
      },
      [
        'Inni pomylili wejście.',
        'Innym znudziło się czekanie.',
        'Pan Rudek zaprosił go do środka.',
      ],
      0,
      ['Куда побежала очередь?', 'Where has the queue run off to?'],
      [
        'Myśleli, że już otwarte: открылась дверь Рудека, а люди решили, что это кондитерская. Перед профессором nikogo już nie ma.',
        'Myśleli, że już otwarte: Rudek’s door opened, and they took it for the cake shop. In front of the professor nikogo już nie ma.',
      ]
    ),
    fact(
      'Szarlotka zrobiła zakupy, kiedy cukiernia była jeszcze zamknięta.',
      [
        ['karolina', 'Jest pan pierwszy, panie profesorze! Jeszcze tylko dziesięć minut!'],
        ['szarlotka', 'Cześć, Karolino! Potrzymasz mi pudełka? Mam ich dwanaście!'],
        ['karolina', 'Szarlotko? Skąd masz tyle pudełek?'],
        ['szarlotka', 'Z cukierni! Kupiłam już wszystkie pączki, które mieli!'],
        ['karolina', 'Przecież tam jeszcze nikogo nie wpuszczają!'],
        [
          'szarlotka',
          'Z tyłu są drugie drzwi, przez które wnoszą mąkę. Zapytałam, czy mogę wejść, i nikt mi nie zabronił. Nie rozumiem, dlaczego wszyscy stoją akurat z tej strony. Tam nie ma żadnej kolejki! No to lecę, pa!',
        ],
        ['professor', 'Wszystkie? Z różą też?'],
      ],
      true,
      ['Через какую дверь она вошла?', 'Which door did she use?'],
      [
        'Jeszcze nikogo nie wpuszczają: для очереди ещё закрыто. А Шарлотка вошла там, где вносят муку, и купила всё.',
        'Jeszcze nikogo nie wpuszczają: for the queue it’s still closed. Szarlotka went in where they carry the flour and bought the lot.',
      ]
    ),
    scene(
      'Co ta kartka oznacza dla kolejki?',
      {
        lines: [
          [
            'karolina',
            'Siódma! Drzwi się otwierają… Nie, to tylko ktoś wiesza kartkę. Przeczyta pan, panie profesorze?',
          ],
          [
            'professor',
            '„Szanowni Klienci! Z przykrością informujemy, że wszystkie pączki zostały już sprzedane. Następne będą dopiero jutro. Dziękujemy za wyrozumiałość”.',
          ],
          ['karolina', 'Tak mi przykro! Wstał pan w środku nocy i wszystko na nic!'],
          [
            'professor',
            'Dlaczego na nic, pani Karolino? Gdybym został w łóżku, nie poznałbym ani tego miłego małżeństwa, ani psa. A poza tym przez dziesięć minut byłem pierwszy. Nie każdemu się to udaje.',
          ],
        ],
      },
      ['Pączki będą za godzinę.', 'Dziś pączków już nie będzie.', 'Cukiernia kończy działalność.'],
      1,
      [
        'Что стоит рядом с już и что рядом с dopiero?',
        'What goes with już, and what with dopiero?',
      ],
      [
        'Już sprzedane – уже проданы, а новые будут dopiero jutro: не раньше чем завтра. Сегодня ждать нечего.',
        'Już sprzedane: sold out. The next ones come dopiero jutro, not until tomorrow. There’s nothing to wait for today.',
      ]
    ),
    scene(
      'Co się stało z ostatnim pączkiem?',
      {
        lines: [
          ['szarlotka', 'Już jestem! Rozdałam prawie wszystkie!'],
          ['karolina', 'Rozdałaś, Szarlotko? To te pączki nie były dla ciebie?'],
          [
            'szarlotka',
            'Skąd! Były dla całej kolejki! Zaniosłam je do kuchni pana Rudka i zaczęłam od końca, żeby ci, którzy przyszli ostatni, nie musieli czekać. Został jeszcze jeden, z różą. Proszę, panie profesorze!',
          ],
          [
            'professor',
            'Pani Szarlotko… Pachnie dokładnie tak jak u babci. Chwileczkę. Ten pies znowu na mnie patrzy.',
          ],
          ['karolina', 'Panie profesorze, nie! Tylko nie to!'],
          ['professor', 'Już zjadł. Nic nie szkodzi. Jutro przyjdę już o trzeciej.'],
        ],
      },
      ['Profesor w końcu go zjadł.', 'Został w kuchni pana Rudka.', 'Zjadł go pies z kolejki.'],
      2,
      ['Кто съел: zjadłem или zjadł?', 'Who ate it: zjadłem or zjadł?'],
      [
        'Już zjadł – «уже съел», не «я съел». Съел пёс, который опять смотрел так, что профессор не смог отказать.',
        'Już zjadł: “he’s eaten it”, not “I’ve eaten it”. The dog looked at him again, and the professor couldn’t refuse.',
      ]
    ),
  ],
  { once: true }
);

const review = lesson(
  id + 'l5',
  'review',
  'szarlotka',
  ['Вспоминаем', 'Looking back'],
  ['То, что пора повторить, и твои ошибки.', 'What’s due today, and your mistakes.'],
  []
);

const final = lesson(
  id + 'l6',
  'review',
  'dzejson',
  ['Есть причина', 'A good reason'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      ['В пять я ещё на работе.', 'I’m still at work at five.'],
      [
        'O piątej jestem jeszcze w pracy.',
        'O piątej jeszcze jestem w pracy.',
        'O piątej jeszcze w pracy jestem.',
        'Jeszcze jestem w pracy o piątej.',
        'Jestem jeszcze w pracy o piątej.',
      ],
      'już piąta praca',
      ['Работа продолжается.', 'You haven’t finished yet.'],
      [
        'Jeszcze w pracy – ещё на работе. Już w pracy значит «уже на работе».',
        'Jeszcze w pracy: still at work. Już w pracy: already at work.',
      ]
    ),
    gap(
      'Tego sklepu ___ nie ma. Zamknęli go rok temu.',
      ['jeszcze', 'dopiero', 'już'],
      2,
      ['Раньше магазин работал.', 'The shop used to be open.'],
      [
        'Już nie ma – больше нет. Jeszcze nie ma значило бы, что магазин только собираются открыть.',
        'Już nie ma: it’s gone. Jeszcze nie ma would mean the shop hasn’t opened yet.',
      ]
    ),
    tiles(
      ['Профессор вернётся только через неделю.', 'The professor won’t be back for a week.'],
      [
        'Profesor wróci dopiero za tydzień.',
        'Profesor dopiero za tydzień wróci.',
        'Profesor wróci za tydzień dopiero.',
      ],
      'tylko tygodniu wrócić',
      ['Через сколько? Za + винительный падеж.', 'How soon? Za plus the accusative.'],
      [
        'Dopiero za tydzień – не раньше чем через неделю. Tylko здесь не подходит: речь о том, что ждать долго.',
        'Dopiero za tydzień: not for a week. Tylko doesn’t fit, because the point is the long wait.',
      ]
    ),
    scene(
      'Co powinni zrobić przyjaciele Karoliny?',
      {
        lines: [
          [
            'karolina',
            'Cześć, tu Karolina. Pociąg ma godzinę opóźnienia, jestem dopiero w Radomiu. Zacznijcie obiad beze mnie, już coś jem w pociągu.',
          ],
          ['szarlotka', 'To schowam ci kawałek ciasta. O ile coś zostanie!'],
        ],
      },
      ['Poczekać z obiadem godzinę.', 'Zacząć jeść bez niej.', 'Odebrać ją w Radomiu.'],
      1,
      ['О чём Каролина просит?', 'What is Karolina asking for?'],
      [
        'Dopiero w Radomiu – пока только в Радоме. Поезд опаздывает, поэтому Каролина просит начать обед без неё.',
        'Dopiero w Radomiu means she’s only reached Radom so far. The train is late, so Karolina asks them to start lunch without her.',
      ]
    ),
    translate(
      ['Я ещё не знаю, когда приду.', 'I don’t know yet when I’ll come.'],
      [
        'Jeszcze nie wiem, kiedy przyjdę',
        'Nie wiem jeszcze, kiedy przyjdę',
        'Jeszcze nie wiem, o której przyjdę',
        'Nie wiem jeszcze, o której przyjdę',
        'Jeszcze nie wiem, kiedy będę',
        'Nie wiem jeszcze, kiedy będę',
        'Jeszcze nie wiem, o której będę',
        'Nie wiem jeszcze, o której będę',
      ],
      ['Пока не известно, но станет известно.', 'It isn’t known yet, but it will be.'],
      [
        'Jeszcze nie wiem – пока не знаю. Przyjdę – приду, один раз в будущем.',
        'Jeszcze nie wiem: I don’t know yet. Przyjdę is one visit in the future.',
      ]
    ),
    tiles(
      ['Окно у меня будет не раньше пятницы.', 'I won’t have a gap until Friday.'],
      [
        'Mam okienko dopiero w piątek.',
        'Okienko mam dopiero w piątek.',
        'Okienko dopiero w piątek mam.',
        'Okienko mam w piątek dopiero.',
        'Mam dopiero w piątek okienko.',
        'Dopiero w piątek mam okienko.',
      ],
      'już piątku okienka',
      ['Не раньше: одно слово.', 'Not until: one word.'],
      ['Dopiero w piątek – не раньше пятницы.', 'Dopiero w piątek: not until Friday.']
    ),
    tiles(
      ['Не звони сейчас, дети уже спят.', 'Don’t call now, the kids are already asleep.'],
      ['Nie dzwoń teraz, dzieci już śpią.', 'Teraz nie dzwoń, dzieci już śpią.'],
      'jeszcze śpi dziećmi',
      ['Детей несколько: какая форма глагола?', 'More than one child: which verb form?'],
      [
        'Dzieci śpią – множественное число. Już śpią – уже спят, jeszcze śpią – ещё спят.',
        'Dzieci śpią is plural. Już śpią: already asleep. Jeszcze śpią: still asleep.',
      ]
    ),
    scene(
      'Od której można rozmawiać z Bocianą?',
      {
        listen:
          'Nie dzwońcie do mnie przed południem. O dziesiątej jeszcze śpię, o jedenastej już nie śpię, ale jeszcze nie rozmawiam.',
        actor: 'bociana',
      },
      ['Od dziesiątej.', 'Od jedenastej.', 'Od dwunastej.'],
      2,
      ['Przed południem: до какого часа?', 'Until what time does przed południem last?'],
      [
        'В одиннадцать она уже не спит, но ещё не разговаривает. Przed południem – до двенадцати.',
        'At eleven she’s awake but not talking yet. Przed południem means before noon.',
      ]
    ),
    write(
      [
        'Откажись: в четыре ты на работе. Предложи время позже.',
        'Say no: you’re at work at four. Suggest a later time.',
      ],
      'O czwartej jeszcze pracuję. Pasuje mi dopiero po szóstej.',
      'Say that at four the learner is still at work and suggest a later time.',
      [
        'Скажи, что работа в четыре ещё продолжается, и предложи другое время.',
        'Explain that you’re still working at four and suggest a later time.',
      ],
      [
        'Jeszcze объясняет, почему не подходит. Dopiero po подсказывает, с какого часа можно.',
        'Jeszcze explains why it doesn’t work. Dopiero po says from when it does.',
      ],
      [['teodor', 'Spotkamy się jutro o czwartej?']]
    ),
    tiles(
      ['После девяти Бочана уже не поёт.', 'After nine Bociana doesn’t sing any more.'],
      [
        'Po dziewiątej Bociana już nie śpiewa.',
        'Po dziewiątej Bociana nie śpiewa już.',
        'Bociana po dziewiątej już nie śpiewa.',
        'Bociana już nie śpiewa po dziewiątej.',
        'Po dziewiątej już Bociana nie śpiewa.',
      ],
      'jeszcze dziewiąta śpiewam',
      ['Больше не поёт.', 'Not any more.'],
      [
        'Już nie śpiewa – больше не поёт. Jeszcze nie śpiewa значит «пока не поёт».',
        'Już nie śpiewa: not any more. Jeszcze nie śpiewa would be “not yet”.',
      ]
    ),
  ]
);

export const unit2: Unit = unit({
  id,
  title: bi('Почему не подходит?', 'Why doesn’t it work?'),
  goal: bi(
    'Объясни, что ещё рано или уже поздно.',
    'Explain that it’s still too early or already too late.'
  ),
  expressions: { dopiero: ['dopiero'], jeszcze: ['jeszcze'], już: ['już'] },
  lessons: [already, supperAtSeven, yet, radio, review, final],
  reserve: group(id + 'r', [
    gap(
      'Ostatni autobus odjeżdża o dwudziestej trzeciej. O północy ___ nie ma autobusów. Weź taksówkę.',
      ['już', 'dopiero', 'jeszcze'],
      0,
      ['Последний автобус уже ушёл.', 'The last bus has left.'],
      [
        'Już nie ma – больше нет. Jeszcze nie ma значило бы «пока нет».',
        'Już nie ma: there are none any more. Jeszcze nie ma would be “not yet”.',
      ]
    ),
    tiles(
      ['Магазин ещё закрыт.', 'The shop is still closed.'],
      [
        'Sklep jest jeszcze zamknięty.',
        'Sklep jeszcze jest zamknięty.',
        'Sklep jest zamknięty jeszcze.',
      ],
      'już zamknięta sklepu',
      ['Он скоро откроется.', 'It’ll open soon.'],
      [
        'Jeszcze zamknięty: откроется позже. Sklep мужского рода, поэтому zamknięty.',
        'Jeszcze zamknięty: it opens later. Sklep is masculine, hence zamknięty.',
      ]
    ),
    gap(
      'Myślisz, że zaraz otworzą? Niestety, otwierają ___ za godzinę. Szkoda tyle czekać.',
      ['jeszcze', 'dopiero', 'już'],
      1,
      ['Откроют не так скоро, как хочется.', 'It’s later than you’d like.'],
      [
        'Dopiero za godzinę – только через час, раньше идти незачем.',
        'Dopiero za godzinę: not for another hour, so there’s no point going now.',
      ]
    ),
    translate(
      ['Я заканчиваю только в девять вечера.', 'I don’t finish until nine in the evening.'],
      [
        'Kończę dopiero o dziewiątej wieczorem',
        'Kończę dopiero o dwudziestej pierwszej',
        'Kończę pracę dopiero o dziewiątej wieczorem',
        'Kończę pracę dopiero o dwudziestej pierwszej',
        'Dopiero o dziewiątej wieczorem kończę',
        'Dopiero o dziewiątej wieczorem kończę pracę',
        'Dopiero o dwudziestej pierwszej kończę',
        'Dopiero o dwudziestej pierwszej kończę pracę',
        'Pracę kończę dopiero o dziewiątej wieczorem',
        'Pracę kończę dopiero o dwudziestej pierwszej',
      ],
      [
        'Подчеркни, что раньше девяти закончить не получится.',
        'Stress that finishing before nine is impossible.',
      ],
      [
        'Dopiero o dziewiątej wieczorem или dopiero o dwudziestej pierwszej.',
        'Dopiero o dziewiątej wieczorem, or dopiero o dwudziestej pierwszej.',
      ]
    ),
    translate(
      ['В пять я ещё работаю.', 'I’m still working at five.'],
      [
        'O piątej jeszcze pracuję',
        'O piątej pracuję jeszcze',
        'O siedemnastej jeszcze pracuję',
        'O siedemnastej pracuję jeszcze',
        'Jeszcze pracuję o piątej',
        'Jeszcze pracuję o siedemnastej',
        'O piątej jeszcze jestem w pracy',
        'O piątej jestem jeszcze w pracy',
      ],
      ['В пять рабочий день продолжается.', 'The working day is still in progress at five.'],
      [
        'O piątej jeszcze pracuję. Сразу понятно, почему пять не подходит.',
        'O piątej jeszcze pracuję. It explains right away why five won’t work.',
      ]
    ),
    tiles(
      ['Мы ещё не обедали.', 'We haven’t had lunch yet.'],
      [
        'Jeszcze nie jedliśmy obiadu.',
        'Nie jedliśmy jeszcze obiadu.',
        'Obiadu jeszcze nie jedliśmy.',
        'Jeszcze obiadu nie jedliśmy.',
        'Obiadu nie jedliśmy jeszcze.',
        'Nie jedliśmy obiadu jeszcze.',
      ],
      'już obiad jemy',
      ['После nie у слова obiad другая форма.', 'Obiad changes its form after nie.'],
      [
        'Jeść obiad, но nie jeść obiadu: при отрицании родительный падеж.',
        'Jeść obiad, but nie jeść obiadu: negation takes the genitive.',
      ]
    ),
    tiles(
      ['Он здесь уже не живёт.', 'He doesn’t live here any more.'],
      [
        'On już tu nie mieszka.',
        'On tu już nie mieszka.',
        'On już nie mieszka tu.',
        'Już tu nie mieszka.',
        'Tu już nie mieszka.',
        'Już nie mieszka tu.',
      ],
      'jeszcze mieszkać niego',
      ['Раньше жил, а теперь нет.', 'He used to, but not now.'],
      [
        'Już nie mieszka – больше не живёт. Jeszcze nie mieszka – ещё не переехал сюда.',
        'Już nie mieszka: not any more. Jeszcze nie mieszka: he hasn’t moved in yet.',
      ]
    ),
    tiles(
      ['Сегодня только вторник!', 'It’s only Tuesday today!'],
      [
        'Dziś jest dopiero wtorek!',
        'Dziś dopiero wtorek!',
        'Jest dziś dopiero wtorek!',
        'Dziś dopiero jest wtorek!',
      ],
      'tylko wtorku będzie',
      ['До выходных ещё далеко.', 'The weekend is still far away.'],
      [
        'Dopiero wtorek – всего лишь вторник, ждать ещё долго.',
        'Dopiero wtorek: it’s only Tuesday, with a long way still to go.',
      ]
    ),
    translate(
      ['В десять вечера я уже сплю.', 'I’m already asleep at ten in the evening.'],
      [
        'O dziesiątej wieczorem już śpię',
        'O dwudziestej drugiej już śpię',
        'Już śpię o dziesiątej wieczorem',
        'O dziesiątej wieczorem ja już śpię',
        'Już śpię o dwudziestej drugiej',
        'O dwudziestej drugiej ja już śpię',
        'Ja już śpię o dziesiątej wieczorem',
        'Ja już śpię o dwudziestej drugiej',
      ],
      ['Сон к этому времени начался.', 'You have fallen asleep by then.'],
      [
        'Już śpię – уже сплю. Jeszcze śpię – всё ещё сплю, то есть сон продолжается.',
        'Już śpię: I’m already asleep. Jeszcze śpię: I’m still asleep, so the sleep goes on.',
      ]
    ),
    translate(
      ['Она уже не работает в банке.', 'She doesn’t work at the bank any more.'],
      [
        'Ona już nie pracuje w banku',
        'Już nie pracuje w banku',
        'Ona nie pracuje już w banku',
        'Nie pracuje już w banku',
        'Ona w banku już nie pracuje',
        'W banku już nie pracuje',
        'W banku ona już nie pracuje',
        'Ona już w banku nie pracuje',
      ],
      ['Раньше работала, а теперь нет.', 'She used to, but not now.'],
      [
        'Już nie pracuje – больше не работает. W banku – местный падеж.',
        'Już nie pracuje: not any more. W banku is in the locative.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'speaking',
    'karolina',
    ['Восемь фраз вслух', 'Eight phrases aloud'],
    ['Скажи их по-польски. Напечатать тоже можно.', 'Say them in Polish. Typing is fine too.'],
    [
      say(
        ['Мне подходит пятница.', 'Friday works for me.'],
        ['Pasuje mi piątek', 'Piątek mi pasuje'],
        ['Кому подходит? Вспомни падеж.', 'Who does it work for? Think of the case.'],
        ['Pasuje mi piątek.', 'Pasuje mi piątek.']
      ),
      say(
        ['Сегодня я не смогу.', 'I can’t make it today.'],
        [
          'Dziś nie dam rady',
          'Dzisiaj nie dam rady',
          'Nie dam dziś rady',
          'Nie dam dzisiaj rady',
          'Dziś nie mogę',
          'Dzisiaj nie mogę',
          'Nie mogę dziś',
          'Nie mogę dzisiaj',
          'Nie dam rady dziś',
          'Nie dam rady dzisiaj',
          'Dziś nie dam rady przyjść',
          'Dzisiaj nie dam rady przyjść',
        ],
        [
          'Вспомни выражение со словом rada в отрицании.',
          'Think of the expression with rada in the negative.',
        ],
        ['Dziś nie dam rady.', 'Dziś nie dam rady.']
      ),
      say(
        ['В пять я ещё работаю.', 'I’m still working at five.'],
        [
          'O piątej jeszcze pracuję',
          'O piątej pracuję jeszcze',
          'O siedemnastej jeszcze pracuję',
          'O siedemnastej pracuję jeszcze',
          'Jeszcze pracuję o piątej',
          'Jeszcze pracuję o siedemnastej',
          'O piątej jeszcze jestem w pracy',
          'O piątej jestem jeszcze w pracy',
        ],
        ['Работа в это время продолжается.', 'The work is still in progress at that time.'],
        ['O piątej jeszcze pracuję.', 'O piątej jeszcze pracuję.']
      ),
      say(
        ['Я заканчиваю только в шесть.', 'I don’t finish until six.'],
        [
          'Kończę dopiero o szóstej',
          'Kończę pracę dopiero o szóstej',
          'Kończę dopiero o osiemnastej',
          'Dopiero o szóstej kończę',
          'Dopiero o osiemnastej kończę',
          'Kończę pracę dopiero o osiemnastej',
        ],
        ['Раньше шести закончить не получится.', 'Finishing before six is impossible.'],
        ['Kończę dopiero o szóstej.', 'Kończę dopiero o szóstej.']
      ),
      say(
        ['У меня окно в среду.', 'I’ve got a gap on Wednesday.'],
        [
          'Mam okienko w środę',
          'W środę mam okienko',
          'Mam w środę okienko',
          'W środę mam wolne',
          'Mam wolne w środę',
        ],
        ['Вспомни уменьшительную форму слова okno.', 'Think of the diminutive of okno.'],
        ['Mam okienko w środę.', 'Mam okienko w środę.']
      ),
      say(
        ['В девять я уже сплю.', 'I’m already asleep at nine.'],
        [
          'O dziewiątej już śpię',
          'Już śpię o dziewiątej',
          'O dwudziestej pierwszej już śpię',
          'Już śpię o dwudziestej pierwszej',
          'O dziewiątej ja już śpię',
        ],
        ['Сон начался до девяти.', 'You fell asleep before nine.'],
        ['O dziewiątej już śpię.', 'O dziewiątej już śpię.']
      ),
      say(
        ['Буду самое раннее в семь.', 'I’ll be there at seven at the earliest.'],
        [
          'Będę najwcześniej o siódmej',
          'Najwcześniej będę o siódmej',
          'Będę najwcześniej o dziewiętnastej',
          'Będę o siódmej najwcześniej',
          'Najwcześniej o siódmej będę',
          'Najwcześniej będę o dziewiętnastej',
        ],
        ['Семь – самое раннее возможное время.', 'Seven is the earliest possible time.'],
        ['Będę najwcześniej o siódmej.', 'Będę najwcześniej o siódmej.']
      ),
      say(
        ['Магазин уже закрыт.', 'The shop is already closed.'],
        ['Sklep jest już zamknięty', 'Sklep już jest zamknięty', 'Sklep już zamknięty'],
        ['Магазин успел закрыться.', 'The shop has closed by now.'],
        ['Sklep jest już zamknięty.', 'Sklep jest już zamknięty.']
      ),
    ]
  ),
});
