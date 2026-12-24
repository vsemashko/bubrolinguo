import { bi } from '../../concert/schema.ts';
import {
  card,
  gap,
  group,
  lesson,
  meaning,
  scene,
  sort,
  tiles,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';

const id = 't01u1';

const words = lesson(
  id + 'l1',
  'mixed',
  'karolina',
  ['Есть окошко?', 'Got a free slot?'],
  ['Предложи время и скажи, когда не получится.', 'Suggest a time and say when you can’t.'],
  [
    meaning(
      'Co znaczy „mam okienko”?',
      { context: 'W środę mam okienko między drugą a trzecią.' },
      'mam okienko',
      ['Siedzę wtedy przy oknie.', 'Mam wtedy wolną chwilę.', 'Mam wtedy ważne spotkanie.'],
      1,
      ['Okienko между двумя делами.', 'Okienko sits between two other things to do.'],
      [
        'Okienko – свободное время между занятиями. Так говорят о работе, учёбе и записи к врачу.',
        'Okienko is a free slot between things you have to do: at work, at school or at the doctor’s.',
      ]
    ),
    tiles(
      ['Мне подходит четверг.', 'Thursday works for me.'],
      ['Pasuje mi czwartek.', 'Czwartek mi pasuje.'],
      'mną czwartku ja',
      ['Кому подходит? Нужна короткая форма.', 'Works for whom? Use the short form.'],
      [
        'Pasuje komu? – mi. Если подчёркиваешь «именно мне», скажи mnie: mnie pasuje czwartek.',
        'Pasuje takes “to whom”: mi. To stress “me”, start with mnie: mnie pasuje czwartek.',
      ]
    ),
    meaning(
      'Co znaczy „nie dam rady”?',
      { context: 'Przepraszam, dziś nie dam rady przyjść.' },
      'nie dam rady',
      ['Nie mogę tego zrobić.', 'Nie mam dla ciebie rady.', 'Nie wiem, dokąd iść.'],
      0,
      ['Человек извиняется. За что?', 'Someone is apologising. What for?'],
      [
        'Dać radę – справиться, суметь. Nie dam rady przyjść значит «не смогу прийти».',
        'Dać radę means to manage. Nie dam rady przyjść is “I can’t make it”.',
      ]
    ),
    tiles(
      ['Сегодня я не смогу прийти.', 'I can’t make it today.'],
      [
        'Dziś nie dam rady przyjść.',
        'Dziś przyjść nie dam rady.',
        'Nie dam rady dziś przyjść.',
        'Nie dam rady przyjść dziś.',
      ],
      'radę przychodzę jutro',
      ['После nie меняется форма слова rada.', 'Rada changes its form after nie.'],
      [
        'В выражении dać radę винительный падеж при отрицании меняется на родительный: nie dam rady.',
        'In dać radę, the accusative changes to the genitive under negation: nie dam rady.',
      ]
    ),
    tiles(
      ['У меня окно между двумя и тремя.', 'I’ve got a gap between two and three.'],
      ['Mam okienko między drugą a trzecią.', 'Mam między drugą a trzecią okienko.'],
      'druga trzecia okienka',
      ['Między чем? Часы здесь меняют окончание.', 'Both hours change their endings after między.'],
      [
        'Między drugą a trzecią: творительный падеж, а между часами стоит a.',
        'Między drugą a trzecią: both hours are in the instrumental, joined by a.',
      ]
    ),
    scene(
      'Która odpowiedź ma sens?',
      { lines: [['karolina', 'Pasuje ci poniedziałek o piątej po pracy?']] },
      [
        'Tak, pracuję do szóstej.',
        'Nie, mam wtedy okienko.',
        'Nie, kończę najwcześniej o szóstej.',
      ],
      2,
      ['Проверь, подходит ли причина к tak или nie.', 'Check that the reason fits tak or nie.'],
      [
        'Если работа заканчивается самое раннее в шесть, пять не подходит. А okienko – повод сказать tak.',
        'If you finish at six at the earliest, five won’t work. An okienko would be a reason to say tak.',
      ]
    ),
    meaning(
      'Co znaczy „najwcześniej o piątej”?',
      { context: 'Będę w domu najwcześniej o piątej.' },
      'najwcześniej o piątej',
      ['Przed piątą.', 'O piątej rano.', 'O piątej albo później.'],
      2,
      ['Сравни с najpóźniej.', 'Compare it with najpóźniej.'],
      [
        'Najwcześniej ставит нижнюю границу: в пять или позже. Наоборот – najpóźniej.',
        'Najwcześniej sets the lower limit: at five or later. The opposite is najpóźniej.',
      ]
    ),
    tiles(
      ['Я буду самое раннее в шесть.', 'I’ll be there at six at the earliest.'],
      [
        'Będę najwcześniej o szóstej.',
        'Będę o szóstej najwcześniej.',
        'Najwcześniej będę o szóstej.',
        'Najwcześniej o szóstej będę.',
      ],
      'wcześnie szósta w',
      ['Со временем нужен предлог o.', 'Use o with clock time.'],
      [
        'O szóstej, а не w szóstej. Najwcześniej обычно стоит прямо перед временем.',
        'It’s o szóstej, never w szóstej. Najwcześniej usually goes right before the time.',
      ]
    ),
    gap(
      'W środę ___ nie pasuje. Może w piątek?',
      ['mną', 'mi', 'ja'],
      1,
      ['Не подходит кому?', 'It doesn’t work for whom?'],
      [
        'Pasować komu? – mi, дательный падеж. Mną отвечает на вопрос «кем?».',
        'Pasować takes the dative: mi. Mną is the instrumental.',
      ]
    ),
    meaning(
      'Co mówi Dzejson?',
      { lines: [['dzejson', 'Mogę cię wcisnąć między dwa spotkania.']] },
      'wcisnąć',
      ['Znajdzie dla ciebie chwilę.', 'Przełoży cię na inny dzień.', 'Nie ma dla ciebie czasu.'],
      0,
      ['Он очень занят, но…', 'He’s busy, but…'],
      [
        'Wcisnąć буквально «втиснуть». О времени: найти место в плотном расписании.',
        'Wcisnąć is literally “to squeeze in”, and it works the same way for a busy schedule.',
      ]
    ),
  ]
);

const story = lesson(
  id + 'l2',
  'story',
  'karolina',
  ['Когда репетиция?', 'When do we rehearse?'],
  ['Найди время, которое подходит всем.', 'Find a time that works for everyone.'],
  [
    scene(
      'Dlaczego Teodorowi nie pasuje szesnasta?',
      {
        lines: [
          ['karolina', 'Słuchajcie, szukam terminu na próbę. Może w środę o szesnastej?'],
          ['teodor', 'O szesnastej jeszcze pracuję. Kończę dopiero o osiemnastej.'],
          ['karolina', 'To o osiemnastej?'],
          ['dzejson', 'O osiemnastej już jestem na siłowni. Mięśnie nie mogą czekać.'],
          ['karolina', 'A o której kończysz?'],
          ['dzejson', 'Najwcześniej o dwudziestej pierwszej. W środę robię nogi.'],
        ],
      },
      ['Ćwiczy wtedy na siłowni.', 'Jest wtedy w pracy.', 'Ma wtedy inną próbę.'],
      1,
      ['Что Теодор делает в четыре?', 'What is Teodor doing at four?'],
      [
        'В четыре Теодор ещё работает. А в спортзале в шесть будет Джейсон.',
        'Teodor is still working at four. The one at the gym, at six, is Dzejson.',
      ]
    ),
    scene(
      'Co robi Bociana o dziesiątej rano?',
      {
        lines: [
          ['bociana', 'Po dwudziestej pierwszej już nie śpiewam. Głos musi odpocząć.'],
          ['karolina', 'To może rano? O dziesiątej?'],
          ['bociana', 'O dziesiątej? Kochana, o dziesiątej ja dopiero wstaję.'],
          ['szarlotka', 'A ja o dziesiątej mam okienko! Całe piętnaście minut!'],
          ['karolina', 'Szarlotko, w piętnaście minut to my nawet mikrofonu nie podłączymy.'],
        ],
      },
      ['Śpiewa w operze.', 'Podłącza mikrofon.', 'Wstaje z łóżka.'],
      2,
      ['Не перепутай Бочану и Шарлотку.', 'Keep Bociana apart from Szarlotka.'],
      [
        'Dopiero подчёркивает, что это поздно: в десять она только встаёт.',
        'Dopiero shows that it’s late for that: at ten she’s only just getting up.',
      ]
    ),
    scene(
      'Czym jest zajęty pan Rudek przed dwunastą?',
      {
        lines: [
          ['rudek', 'Ja jestem zajęty do dwunastej.'],
          ['karolina', 'A co pan robi do dwunastej?'],
          ['rudek', 'Nic. I nie lubię, kiedy ktoś mi przeszkadza.'],
          [
            'teodor',
            'Mogę wcisnąć próbę między obiad a zebranie. Mam dokładnie dwadzieścia minut.',
          ],
          ['karolina', 'Teodorze, to jest próba, a nie wizyta u dentysty.'],
        ],
      },
      ['Niczym, chce mieć spokój.', 'Je obiad z Teodorem.', 'Ma wizytę u dentysty.'],
      0,
      ['Что отвечает Рудек Каролине?', 'What does Rudek tell Karolina?'],
      [
        'Рудек честно говорит nic, «ничего». Просто не любит, когда ему мешают.',
        'Rudek admits he does nothing. He just doesn’t like being disturbed.',
      ]
    ),
    scene(
      'Kiedy w sobotę Dzejson może przyjść na próbę?',
      {
        lines: [
          ['karolina', 'Dobrze. A sobota?'],
          ['dzejson', 'W sobotę dam radę, ale dopiero po siódmej wieczorem.'],
          ['szarlotka', 'O siódmej wieczorem siedzę już w pociągu do babci!'],
          ['bociana', 'A w niedzielę mam koncert.'],
          ['karolina', 'Czyli nie ma ani jednego terminu, który pasuje wszystkim. Cudownie.'],
        ],
      },
      ['Rano, przed siódmą.', 'Po siódmej wieczorem.', 'Cały dzień oprócz wieczora.'],
      1,
      ['Какой предлог стоит перед временем?', 'Which preposition comes before the time?'],
      [
        'Dopiero po siódmej – только после семи. А Шарлотка в семь уже в поезде.',
        'Dopiero po siódmej means only after seven. Szarlotka is already on her train at seven.',
      ]
    ),
    scene(
      'Dlaczego Teodor proponuje szóstą rano?',
      {
        lines: [
          ['teodor', 'Chwileczkę… A szósta rano?'],
          ['karolina', 'Szósta rano? Przecież wtedy wszyscy jeszcze śpią!'],
          ['teodor', 'No właśnie. Nikt jeszcze nie pracuje, nie ćwiczy i nie śpiewa.'],
          ['bociana', 'Dam radę. Po prostu nie pójdę spać.'],
          ['karolina', 'Dobrze. Środa, szósta rano. Panie Rudku, przyniesie pan kawę?'],
          ['rudek', 'Nie dam rady. Mówiłem przecież: jestem zajęty do dwunastej.'],
        ],
      },
      [
        'Bo wszyscy lubią wcześnie wstawać.',
        'Bo tylko wtedy sala jest wolna.',
        'Bo prawie wszyscy są wtedy wolni.',
      ],
      2,
      ['Чем заняты друзья в шесть утра?', 'What is everyone doing at six in the morning?'],
      [
        'В шесть утра ещё никто не работает и не тренируется. Кроме Рудека: он занят ничегонеделанием.',
        'At six nobody is working or training yet. Except Rudek, who is busy doing nothing.',
      ]
    ),
  ],
  { once: true }
);

const busy = lesson(
  id + 'l3',
  'mixed',
  'dzejson',
  ['Втиснешь меня?', 'Can you fit me in?'],
  ['Договорись с тем, у кого мало времени.', 'Arrange a time with someone who’s very busy.'],
  [
    tiles(
      ['Рудек занят до двенадцати.', 'Rudek is busy until twelve.'],
      [
        'Rudek jest zajęty do dwunastej.',
        'Rudek do dwunastej jest zajęty.',
        'Rudek jest do dwunastej zajęty.',
        'Do dwunastej Rudek jest zajęty.',
      ],
      'dwunasta zajęta od',
      ['До какого времени? После do нужен родительный падеж.', 'Do takes the genitive.'],
      [
        'Zajęty do dwunastej – занят до двенадцати. Od dwunastej значило бы «с двенадцати».',
        'Zajęty do dwunastej is “busy until twelve”. Od dwunastej would be “from twelve”.',
      ]
    ),
    tiles(
      ['Могу втиснуть тебя между двумя встречами.', 'I can squeeze you in between two meetings.'],
      ['Mogę cię wcisnąć między dwa spotkania.', 'Mogę wcisnąć cię między dwa spotkania.'],
      'tobie dwóch spotkaniach',
      ['Между чем и чем нужно найти время?', 'Between which two things do you need to find time?'],
      [
        'Wcisnąć między co? – dwa spotkania. Здесь движение внутрь, поэтому винительный падеж.',
        'You squeeze something into a place, so między takes the accusative: dwa spotkania.',
      ]
    ),
    scene(
      'Do której pan Rudek ma czas?',
      {
        listen: 'Może być w piątek. Mam czas od trzeciej, ale tylko przez godzinę.',
        actor: 'rudek',
      },
      ['Do trzeciej.', 'Do późnego wieczora.', 'Do czwartej.'],
      2,
      ['Когда начинается этот час?', 'When does that hour start?'],
      ['С трёх на один час – значит, до четырёх.', 'An hour starting at three ends at four.']
    ),
    gap(
      'Przed ósmą na pewno nie skończę. Skończę ___ o ósmej.',
      ['wcześnie', 'wcześniejszy', 'najwcześniej'],
      2,
      ['Раньше восьми не получится.', 'It won’t happen before eight.'],
      [
        'Najwcześniej o ósmej – в восемь или позже. Wcześnie o ósmej значило бы, что восемь – это рано.',
        'Najwcześniej o ósmej: at eight or later. Wcześnie would mean that eight is early.',
      ]
    ),
    tiles(
      ['Тебе подходит пятница вечером?', 'Does Friday evening work for you?'],
      ['Pasuje ci piątek wieczorem?', 'Piątek wieczorem ci pasuje?', 'Piątek ci pasuje wieczorem?'],
      'cię piątku wieczoru',
      ['Подходит кому? Ci или cię?', 'Works for whom? Ci or cię?'],
      [
        'Pasuje komu? – ci. Cię отвечает на вопрос «кого?»: widzę cię.',
        'Pasuje takes ci, “to you”. Cię is a direct object: widzę cię.',
      ]
    ),
    gap(
      'Wcisnę pana między ___ a obiad.',
      ['zebraniem', 'zebranie', 'zebraniu'],
      1,
      ['Obiad стоит в той же форме.', 'Obiad is in the same form.'],
      [
        'Wcisnąć między co a co? – zebranie a obiad, винительный падеж.',
        'You squeeze him in between two things: zebranie a obiad, both accusative.',
      ]
    ),
    tiles(
      ['Сможешь прийти к семи?', 'Can you come for seven?'],
      ['Dasz radę przyjść na siódmą?', 'Dasz radę na siódmą przyjść?', 'Dasz radę na siódmą?'],
      'rady siódmej przyjdziesz',
      ['Прийти к какому времени? Na + винительный.', 'By what time? Na plus the accusative.'],
      [
        'Przyjść na siódmą – прийти к семи. Без отрицания dać radę, а не rady.',
        'Przyjść na siódmą: to come for seven. Without nie, it’s radę, not rady.',
      ]
    ),
    scene(
      'Kiedy Bociana ma czas?',
      {
        listen:
          'W tym tygodniu jestem zajęta do czwartku, ale w piątek mogę cię wcisnąć o dwunastej.',
        actor: 'bociana',
      },
      ['W piątek w południe.', 'W czwartek rano.', 'W środę o dwunastej.'],
      0,
      ['Послушай, что будет после ale.', 'Listen to what comes after ale.'],
      [
        'В пятницу она найдёт время в двенадцать. Здесь речь о полудне.',
        'She can fit you in at twelve on Friday. Here she means noon.',
      ]
    ),
    sort(
      [
        'Dlaczego sobota ci nie pasuje?',
        'Dlaczego nie pasuje ci sobota?',
        'Dlaczego ci nie pasuje sobota?',
        'Dlaczego ci sobota nie pasuje?',
      ],
      ['Начни с вопросительного слова.', 'Start with the question word.'],
      [
        'Безударное ci ставят после первого слова или рядом с глаголом. В начале фразы говорят tobie.',
        'Unstressed ci follows the first word or stays close to the verb. At the start of a sentence, use tobie.',
      ]
    ),
    tiles(
      ['Врач втиснет вас в понедельник.', 'The doctor will squeeze you in on Monday.'],
      [
        'Lekarz wciśnie panią w poniedziałek.',
        'Lekarz w poniedziałek wciśnie panią.',
        'Lekarz panią wciśnie w poniedziałek.',
        'Lekarz w poniedziałek panią wciśnie.',
        'W poniedziałek lekarz panią wciśnie.',
        'W poniedziałek lekarz wciśnie panią.',
      ],
      'pani wcisnąć poniedziałku',
      ['«Вас» к женщине: винительный падеж.', '“You” to a woman, in the accusative.'],
      [
        'Wcisnąć kogo? – panią. К мужчине: wciśnie pana.',
        'Wcisnąć takes the accusative: panią. To a man it would be pana.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Кто к парикмахеру?', 'Who needs a haircut?'],
  ['Слушатели записываются к одному парикмахеру.', 'Listeners try to book the same hairdresser.'],
  [
    scene(
      'O czym jest ta audycja?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina. Dziś gościem jest Dzejson, fryzjer z naszej ulicy.',
          ],
          ['dzejson', 'Najlepszy fryzjer z naszej ulicy.'],
          ['karolina', 'Jest też jedyny. Kto chce się dziś wcisnąć do Dzejsona? Dzwońcie!'],
        ],
      },
      [
        'Dzejson szuka nowej pracy.',
        'Słuchacze umawiają się do fryzjera.',
        'Karolina otwiera salon fryzjerski.',
      ],
      1,
      ['Зачем просят звонить?', 'Why should listeners call?'],
      [
        'Каролина приглашает звонить тех, кто хочет попасть к Джейсону.',
        'Karolina invites calls from people who want to get in to see Dzejson.',
      ]
    ),
    scene(
      'Kiedy Teodor idzie do fryzjera?',
      {
        lines: [
          ['teodor', 'Dzień dobry, tu Teodor. Czy jutro o czternastej jest miejsce?'],
          ['dzejson', 'O czternastej strzygę. Mam okienko dopiero o szesnastej trzydzieści.'],
          ['teodor', 'Wtedy jestem jeszcze na budowie. A w czwartek?'],
          ['dzejson', 'W czwartek o ósmej rano.'],
          ['teodor', 'Pasuje mi. Pracę zaczynam dopiero o dziesiątej.'],
        ],
      },
      ['W czwartek rano.', 'Jutro o czternastej.', 'Jutro po szesnastej.'],
      0,
      ['Дождись слов pasuje mi.', 'Wait for the words pasuje mi.'],
      [
        'На два часа у Джейсона уже есть клиент, а в половине пятого Теодор ещё на стройке. Они договариваются на четверг в восемь.',
        'Dzejson already has a client at two, and Teodor is still on site at half past four. They agree on Thursday at eight.',
      ]
    ),
    scene(
      'O której Bociana powinna przyjść?',
      {
        lines: [
          [
            'bociana',
            'Tu Bociana. Potrzebuję fryzury na premierę! O siedemnastej muszę już być w teatrze.',
          ],
          ['dzejson', 'To może o piętnastej?'],
          ['bociana', 'Kochany, moje włosy potrzebują trzech godzin.'],
          ['dzejson', 'Trzech godzin? To już nie fryzura, to remont.'],
        ],
      },
      ['O piętnastej.', 'O siedemnastej.', 'O trzynastej.'],
      2,
      [
        'Сколько времени займёт причёска и когда ей надо быть в театре?',
        'How long does her hair take, and when must she be at the theatre?',
      ],
      [
        'В пять она должна быть в театре, а причёска займёт три часа. Из трёх вариантов подходит час дня.',
        'She has to be at the theatre at five and needs three hours, so only one o’clock works.',
      ]
    ),
    scene(
      'Co nie podoba się panu Rudkowi?',
      {
        lines: [
          ['rudek', 'Rudek. Ile to trwa?'],
          ['dzejson', 'Dziesięć minut.'],
          ['rudek', 'Za długo. Po dziesięciu minutach to ja już dawno śpię.'],
        ],
      },
      ['Cena.', 'Czas wizyty.', 'Nowa fryzura.'],
      1,
      ['На что он отвечает za długo?', 'What is he calling za długo?'],
      [
        'Десять минут для Рудека za długo, слишком долго. За это время он успеет заснуть.',
        'Ten minutes is za długo for Rudek. He could be fast asleep by then.',
      ]
    ),
    scene(
      'Dlaczego trudno umówić Szarlotkę?',
      {
        lines: [
          ['szarlotka', 'Tu Szarlotka! Dasz radę mnie wcisnąć jutro przed pracą?'],
          ['dzejson', 'O której zaczynasz?'],
          ['szarlotka', 'O dziewiątej! Ale o siódmej mam jeszcze basen, a o ósmej norweski!'],
          ['dzejson', 'To kiedy mam cię strzyc?'],
          ['szarlotka', 'W tramwaju! Mam tam okienko!'],
        ],
      },
      ['Nie ma rano czasu na wizytę w salonie.', 'Boi się fryzjera.', 'Zapomniała o basenie.'],
      0,
      ['Что у неё в семь и в восемь?', 'What does she do at seven and at eight?'],
      [
        'Бассейн, норвежский, работа. Окошко есть только в трамвае.',
        'A swim, Norwegian and work. Her only free slot is on the tram.',
      ]
    ),
    scene(
      'Co robi Dzejson po dwudziestej?',
      {
        lines: [
          ['karolina', 'Dzejson, a kiedy masz czas dla siebie?'],
          ['dzejson', 'Dopiero po dwudziestej. Wtedy sam się strzygę.'],
          ['karolina', 'I kto ci mówi, że ładnie?'],
          ['dzejson', 'Lustro. Ono zawsze ma okienko.'],
        ],
      },
      ['Myje lustra w salonie.', 'Przyjmuje ostatnich klientów.', 'Obcina sobie włosy.'],
      2,
      ['Sam się strzygę: кто кого?', 'Sam się strzygę: who does it to whom?'],
      [
        'Sam się strzygę – стригу себя сам. Obcinać włosy значит то же, что strzyc.',
        'Sam się strzygę means he cuts his own hair. Obcinać włosy is another way to say strzyc.',
      ]
    ),
  ],
  { once: true }
);

/** The first review has nothing to look back on. It shows whether the course starts at the right place. */
const warmup = lesson(
  id + 'l5',
  'review',
  'professor',
  ['Что ты уже знаешь', 'What you already know'],
  [
    'Разные темы. По ответам видно, подходит ли тебе уровень.',
    'Mixed topics that show whether the level suits you.',
  ],
  [
    tiles(
      ['Вчера мы долго искали ключи.', 'We spent ages looking for the keys yesterday.'],
      [
        'Wczoraj długo szukaliśmy kluczy.',
        'Wczoraj szukaliśmy długo kluczy.',
        'Wczoraj szukaliśmy kluczy długo.',
        'Wczoraj kluczy szukaliśmy długo.',
      ],
      'klucze szukamy długie',
      ['Szukać чего?', 'Szukać takes the genitive.'],
      ['Szukać kogo? czego? – kluczy.', 'Szukać takes the genitive: kluczy.']
    ),
    gap(
      'Zwykle ___ obiad w domu, ale wczoraj poszliśmy do restauracji.',
      ['ugotujemy', 'gotujemy', 'ugotowaliśmy'],
      1,
      ['Zwykle – это привычка.', 'Zwykle points to a habit.'],
      [
        'Это привычка, которая сохраняется сейчас: zwykle gotujemy.',
        'This is a current habit, so we use the imperfective present: zwykle gotujemy.',
      ]
    ),
    translate(
      ['Я не знаю, когда он вернётся.', 'I don’t know when he’ll be back.'],
      ['Nie wiem, kiedy wróci', 'Nie wiem, kiedy on wróci', 'Nie wiem, kiedy przyjdzie z powrotem'],
      [
        'Важно само возвращение, а не дорога.',
        'What matters is that he’ll be back, not the journey.',
      ],
      [
        'Wróci – вернётся. Здесь важно само возвращение как результат. Местоимение on можно опустить.',
        'Wróci means “he’ll be back”. The focus is on completing the return. You can leave out on.',
      ]
    ),
    tiles(
      ['Это фильм, о котором все говорят.', 'It’s the film everyone is talking about.'],
      ['To film, o którym wszyscy mówią.', 'To film, o którym mówią wszyscy.'],
      'który wszystkich mówi',
      ['Говорят о чём? После o нужен местный падеж.', 'O takes the locative here.'],
      ['Mówić o czym? – o filmie, o którym.', 'Mówić o takes the locative: o którym.']
    ),
    scene(
      'Co się stanie w poniedziałek?',
      {
        context:
          'Uprzejmie informujemy, że w poniedziałek winda będzie nieczynna z powodu naprawy. Za utrudnienia przepraszamy.',
      },
      ['Trzeba będzie chodzić po schodach.', 'Zamkną cały budynek.', 'Zamontują nową windę.'],
      0,
      ['Nieczynna: работает или нет?', 'Nieczynna: is it working or not?'],
      [
        'Winda nieczynna – лифт не работает, его чинят. Остаётся лестница.',
        'Winda nieczynna: the lift is out of order for repairs, so it’s the stairs.',
      ]
    ),
    gap(
      'Marta ma gorączkę, ___ dziś nie przyjdzie.',
      ['chociaż', 'ponieważ', 'więc'],
      2,
      ['Сначала причина, потом следствие.', 'The cause comes first, then the result.'],
      [
        'Więc вводит следствие: у неё температура, поэтому она не придёт.',
        'Więc introduces the result: she has a fever, so she isn’t coming.',
      ]
    ),
    write(
      ['Ответь двумя фразами.', 'Answer in two sentences.'],
      'Było super. W sobotę byliśmy w górach, a niedzielę spędziliśmy w domu.',
      'Say in about two sentences what the learner did at the weekend. Any activities are fine.',
      ['Прошедшее время: byłem или byłam.', 'Use the past tense: byłem or byłam.'],
      [
        'Подойдут любые занятия. В прошедшем времени форма зависит от того, кто говорит.',
        'Any activities are fine. Past-tense forms depend on who is speaking.',
      ],
      [['dzejson', 'I jak ci minął weekend?']]
    ),
    tiles(
      ['Мне нужны две новые подушки.', 'I need two new pillows.'],
      'Potrzebuję dwóch nowych poduszek.',
      'dwie nowe poduszki',
      ['Potrzebować чего?', 'Potrzebować takes the genitive.'],
      [
        'Potrzebować kogo? czego? – dwóch nowych poduszek.',
        'Potrzebować takes the genitive, and all three words follow it.',
      ]
    ),
    scene(
      'Dlaczego Teodor pojechał pociągiem?',
      {
        listen: 'Miałem lecieć w piątek, ale przez mgłę odwołali lot, więc pojechałem pociągiem.',
        actor: 'teodor',
      },
      ['Spóźnił się na samolot.', 'Nie znalazł biletu na samolot.', 'Przez pogodę nie było lotu.'],
      2,
      ['Miałem lecieć: план или факт?', 'Miałem lecieć: a plan or a fact?'],
      [
        'Miałem lecieć – собирался лететь, но рейс отменили из-за тумана. Поехал поездом.',
        'Miałem lecieć: he was going to fly, but fog cancelled the flight, so he took a train.',
      ]
    ),
    tiles(
      ['Если бы у нас было время, мы бы поехали с тобой.', 'If we had time, we’d go with you.'],
      [
        'Gdybyśmy mieli czas, pojechalibyśmy z tobą.',
        'Gdybyśmy czas mieli, pojechalibyśmy z tobą.',
      ],
      'mamy jeśli ty',
      ['Нереальное условие: gdyby.', 'An unreal condition: gdyby.'],
      [
        'Gdybyśmy mieli…, pojechalibyśmy…: окончание -śmy присоединяется в обеих частях.',
        'Gdybyśmy mieli…, pojechalibyśmy…: -śmy appears in both parts.',
      ]
    ),
  ]
);

const final = lesson(
  id + 'l6',
  'review',
  'karolina',
  ['Договорились!', 'It’s a date!'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      ['Среда мне не подходит, может, четверг?', 'Wednesday doesn’t work for me, maybe Thursday?'],
      ['Środa mi nie pasuje, może czwartek?', 'Środa nie pasuje mi, może czwartek?'],
      'środę czwartku mną',
      ['Что подходит? Именительный падеж.', 'What works? Use the nominative.'],
      [
        'Środa – подлежащее, поэтому именительный падеж. W środę значит «в среду».',
        'Środa is the subject here, so it’s nominative. W środę means “on Wednesday”.',
      ]
    ),
    gap(
      'Jestem zajęta ___ trzeciej. Punkt trzecia kończę pracę i od razu mogę się spotkać.',
      ['do', 'od', 'po'],
      0,
      ['Что происходит ровно в три?', 'What happens at exactly three?'],
      [
        'Занятость заканчивается в три: do trzeciej. Od trzeciej значило бы, что она начинается.',
        'She’s busy until three: do trzeciej. Od trzeciej would mean it starts at three.',
      ]
    ),
    tiles(
      ['Сможешь втиснуть меня перед обедом?', 'Can you squeeze me in before lunch?'],
      [
        'Dasz radę mnie wcisnąć przed obiadem?',
        'Dasz radę wcisnąć mnie przed obiadem?',
        'Dasz radę przed obiadem mnie wcisnąć?',
        'Dasz radę przed obiadem wcisnąć mnie?',
      ],
      'rady obiad ja',
      ['Прошу втиснуть кого? И перед чем?', 'Squeeze whom in? And before what?'],
      [
        'Dasz radę + инфинитив: сможешь ли что-то сделать. Przed – с творительным: przed obiadem.',
        'Dasz radę plus an infinitive asks whether someone can manage it. Przed takes the instrumental: przed obiadem.',
      ]
    ),
    scene(
      'O której chce się spotkać Szarlotka?',
      {
        lines: [
          ['szarlotka', 'Spotkajmy się o ósmej!'],
          ['dzejson', 'Rano czy wieczorem?'],
          [
            'szarlotka',
            'Wieczorem? Przecież o tej porze już śpię! Musimy się spotkać przed pracą.',
          ],
        ],
      },
      ['O ósmej wieczorem.', 'O ósmej rano.', 'Dopiero po ósmej.'],
      1,
      ['Когда она уже спит?', 'When is she already asleep?'],
      [
        'Вечером в восемь она уже спит, поэтому встречаемся утром.',
        'By eight in the evening she’s asleep, so she means the morning.',
      ]
    ),
    translate(
      ['У меня есть окно в четверг утром.', 'I’ve got a free slot on Thursday morning.'],
      [
        'W czwartek rano mam okienko',
        'Mam okienko w czwartek rano',
        'Mam w czwartek rano okienko',
        'Rano w czwartek mam okienko',
        'W czwartek rano mam wolne',
        'Mam wolne w czwartek rano',
        'W czwartek rano mam wolną chwilę',
        'Mam wolną chwilę w czwartek rano',
        'Mam przerwę w czwartek rano',
      ],
      ['Окно между делами – маленькое okno.', 'A free slot is a little okno.'],
      [
        'Mam okienko w czwartek rano. Время можно поставить и в начало.',
        'Mam okienko w czwartek rano. The time can also come first.',
      ]
    ),
    tiles(
      ['Профессор занят до пятницы.', 'The professor is busy until Friday.'],
      [
        'Profesor jest zajęty do piątku.',
        'Profesor do piątku jest zajęty.',
        'Profesor jest do piątku zajęty.',
        'Do piątku profesor jest zajęty.',
      ],
      'piątek zajęta od',
      ['До чего? Do + родительный падеж.', 'Until when? Do takes the genitive.'],
      [
        'Do piątku – до пятницы: piątek теряет e. Так же wtorek – do wtorku.',
        'Do piątku: piątek loses its e. Wtorek does the same: do wtorku.',
      ]
    ),
    tiles(
      ['Встретимся самое раннее в девять.', 'We’ll meet at nine at the earliest.'],
      [
        'Spotkamy się najwcześniej o dziewiątej.',
        'Spotkamy się o dziewiątej najwcześniej.',
        'Najwcześniej spotkamy się o dziewiątej.',
        'Najwcześniej o dziewiątej się spotkamy.',
      ],
      'spotkać dziewiąta wcześnie',
      ['Одна встреча в будущем.', 'One meeting in the future.'],
      [
        'Spotkamy się – встретимся. Spotykamy się говорят о регулярных или уже назначенных встречах: jutro spotykamy się o dziewiątej.',
        'Spotkamy się means “we’ll meet”. Spotykamy się is for regular or already arranged meetings: jutro spotykamy się o dziewiątej.',
      ]
    ),
    scene(
      'Kiedy w środę Teodor ma okienko?',
      {
        context:
          'Cześć! W środę jestem zajęty do piątej. Potem mam dwie godziny wolnego, bo na siódmą mam bilet do kina. Może w czwartek? Teodor',
      },
      ['Między piątą a siódmą.', 'Przed piątą.', 'Po siódmej.'],
      0,
      [
        'Найди два времени: когда освободится и когда уйдёт.',
        'Find when he’s free and when he goes out.',
      ],
      [
        'До пяти он занят, в семь кино. Свободно время между ними.',
        'He’s busy until five and has a film at seven. The time in between is free.',
      ]
    ),
    write(
      ['Откажись и предложи другой день.', 'Say no and suggest another day.'],
      'W środę nie dam rady. Pasuje ci czwartek?',
      'Say that Wednesday evening does not work and suggest another day.',
      [
        'Сначала откажись, затем спроси, подходит ли другой день.',
        'Decline first, then ask whether another day works.',
      ],
      [
        'Подойдёт любой другой день. Причину можно не называть.',
        'Any other day is fine. You don’t have to give a reason.',
      ],
      [['karolina', 'Idziemy w środę wieczorem do kina?']]
    ),
    tiles(
      ['Им не подходит ни один день.', 'No day works for them.'],
      [
        'Nie pasuje im żaden dzień.',
        'Żaden dzień im nie pasuje.',
        'Żaden dzień nie pasuje im.',
        'Im nie pasuje żaden dzień.',
        'Im żaden dzień nie pasuje.',
      ],
      'ich każdy dnia',
      ['Кому? И какое слово значит «ни один»?', 'For whom? And which word means “not a single”?'],
      [
        'Żaden требует nie при глаголе: żaden dzień nie pasuje. Im – кому, ich – кого.',
        'Żaden needs nie before the verb: żaden dzień nie pasuje. Im is “to them”, ich is “them”.',
      ]
    ),
  ]
);

export const unit1: Unit = unit({
  id,
  title: bi('Подходит ли время?', 'Does the time work?'),
  goal: bi('Предложи время, даже если все заняты.', 'Suggest a time, even when everyone is busy.'),
  expressions: {
    'pasuje mi': ['pasuje'],
    'mieć okienko': ['okienko', 'okienka'],
    'dać radę': ['dam radę', 'dam rady', 'dasz radę', 'damy radę'],
    'być zajętym do': ['zajęty do', 'zajęta do'],
    najwcześniej: ['najwcześniej'],
    wcisnąć: ['wcisnąć', 'wcisnę', 'wciśnie'],
  },
  lessons: [words, story, busy, radio, warmup, final],
  reserve: group(id + 'r', [
    tiles(
      ['Мне подходит любой день, кроме среды.', 'Any day but Wednesday works for me.'],
      [
        'Pasuje mi każdy dzień oprócz środy.',
        'Każdy dzień oprócz środy mi pasuje.',
        'Każdy dzień mi pasuje oprócz środy.',
      ],
      'środę mną każda',
      ['Oprócz + родительный падеж.', 'Oprócz takes the genitive.'],
      ['Oprócz kogo? czego? – środy.', 'Oprócz takes the genitive: środy.']
    ),
    tiles(
      ['Парикмахер занят до пяти.', 'The hairdresser is busy until five.'],
      [
        'Fryzjer jest zajęty do piątej.',
        'Fryzjer do piątej jest zajęty.',
        'Fryzjer jest do piątej zajęty.',
        'Do piątej fryzjer jest zajęty.',
      ],
      'piąta zajęta od',
      ['До какого часа?', 'Until what time?'],
      ['Do piątej – до пяти, родительный падеж.', 'Do piątej: until five, in the genitive.']
    ),
    tiles(
      ['Мы справимся без профессора.', 'We’ll manage without the professor.'],
      ['Damy radę bez profesora.', 'Damy bez profesora radę.', 'Bez profesora damy radę.'],
      'rady profesor dajemy',
      ['Вспомни выражение со словом rada.', 'Recall the expression with the noun rada.'],
      [
        'Damy radę: одно действие в будущем. Bez kogo? – profesora.',
        'Damy radę is a single future action. Bez takes the genitive: profesora.',
      ]
    ),
    translate(
      ['Тебе подходит вторник?', 'Does Tuesday work for you?'],
      [
        'Pasuje ci wtorek?',
        'Czy pasuje ci wtorek?',
        'Wtorek ci pasuje?',
        'Czy wtorek ci pasuje?',
        'Pasuje ci we wtorek?',
        'Czy pasuje ci we wtorek?',
        'We wtorek ci pasuje?',
        'Czy we wtorek ci pasuje?',
        'Tobie pasuje wtorek?',
        'Czy tobie pasuje wtorek?',
      ],
      ['В каком падеже стоит тот, кому подходит?', 'Which case does pasować take for the person?'],
      [
        'Pasuje ci wtorek? Можно начать с czy, смысл тот же.',
        'Pasuje ci wtorek? You can start with czy, and the meaning stays the same.',
      ]
    ),
    translate(
      ['Завтра я не смогу.', 'I can’t make it tomorrow.'],
      [
        'Jutro nie dam rady',
        'Nie dam jutro rady',
        'Nie dam rady jutro',
        'Jutro nie mogę',
        'Nie mogę jutro',
        'Jutro nie będę mógł',
        'Jutro nie będę mogła',
        'Jutro nie dam rady przyjść',
        'Nie dam rady jutro przyjść',
        'Jutro nie mogę przyjść',
        'Nie będę mógł jutro',
        'Nie będę mogła jutro',
      ],
      ['Можно ответить выражением с глаголом dać.', 'You can use an expression with dać.'],
      [
        'Jutro nie dam rady: коротко и вежливо. Можно и проще: jutro nie mogę.',
        'Jutro nie dam rady is short and polite. Jutro nie mogę works too.',
      ]
    ),
    translate(
      ['У меня окно между часом и двумя.', 'I’ve got a gap between one and two.'],
      [
        'Mam okienko między pierwszą a drugą',
        'Między pierwszą a drugą mam okienko',
        'Mam okienko między pierwszą i drugą',
        'Mam okienko między trzynastą a czternastą',
        'Mam przerwę między pierwszą a drugą',
        'Mam wolne między pierwszą a drugą',
        'Mam między pierwszą a drugą okienko',
        'Między trzynastą a czternastą mam okienko',
        'Między pierwszą a drugą mam wolne',
        'Między pierwszą a drugą mam przerwę',
      ],
      ['Час дня – pierwsza или trzynasta.', 'One o’clock is pierwsza or trzynasta.'],
      [
        'Między pierwszą a drugą: оба часа в творительном падеже.',
        'Między pierwszą a drugą: both hours are in the instrumental.',
      ]
    ),
    gap(
      'Niestety jutro nie dam ___ przyjść.',
      ['rada', 'radę', 'rady'],
      2,
      ['Перед глаголом стоит nie.', 'There’s a nie before the verb.'],
      [
        'Dam radę, но nie dam rady: отрицание меняет винительный падеж на родительный.',
        'Dam radę, but nie dam rady: negation turns the accusative into the genitive.',
      ]
    ),
    tiles(
      ['Я закончу самое раннее в четверг.', 'I’ll finish on Thursday at the earliest.'],
      [
        'Skończę najwcześniej w czwartek.',
        'Najwcześniej skończę w czwartek.',
        'Skończę w czwartek najwcześniej.',
        'Najwcześniej w czwartek skończę.',
      ],
      'czwartku wcześnie skończyć',
      ['Раньше четверга не получится.', 'It won’t happen before Thursday.'],
      [
        'Najwcześniej w czwartek – в четверг или позже. Наоборот – najpóźniej w czwartek.',
        'Najwcześniej w czwartek: on Thursday or later. The opposite is najpóźniej w czwartek.',
      ]
    ),
    tiles(
      ['Парикмахер втиснет нас в субботу.', 'The hairdresser will fit us in on Saturday.'],
      [
        'Fryzjer wciśnie nas w sobotę.',
        'Fryzjer nas wciśnie w sobotę.',
        'Fryzjer w sobotę nas wciśnie.',
        'Fryzjer w sobotę wciśnie nas.',
        'W sobotę fryzjer nas wciśnie.',
        'W sobotę fryzjer wciśnie nas.',
      ],
      'my sobota wcisnąć',
      ['Втиснет кого и когда?', 'Fit whom in, and when?'],
      [
        'Wcisnąć kogo? – nas. День – w + винительный: w sobotę.',
        'Wcisnąć takes the accusative: nas. For the day use w plus the accusative: w sobotę.',
      ]
    ),
    // What the learner may already know, for the reviews of the next units.
    translate(
      ['Я живу здесь уже три года.', 'I’ve been living here for three years.'],
      [
        'Mieszkam tu już trzy lata',
        'Mieszkam tutaj już trzy lata',
        'Już trzy lata tu mieszkam',
        'Już trzy lata tutaj mieszkam',
        'Mieszkam tu od trzech lat',
        'Mieszkam tutaj od trzech lat',
        'Mieszkam tu już od trzech lat',
        'Mieszkam tutaj już od trzech lat',
        'Od trzech lat tu mieszkam',
        'Od trzech lat mieszkam tutaj',
        'Mieszkam tu trzy lata',
        'Mieszkam tutaj trzy lata',
        'Już od trzech lat tu mieszkam',
        'Już od trzech lat mieszkam tutaj',
        'Od trzech lat tutaj mieszkam',
        'Od trzech lat mieszkam tu',
        'Tu mieszkam już trzy lata',
      ],
      ['Действие продолжается, время настоящее.', 'It’s still true, so use the present tense.'],
      [
        'Mieszkam już trzy lata или mieszkam od trzech lat. Верно и то и другое.',
        'Mieszkam już trzy lata and mieszkam od trzech lat are both right.',
      ]
    ),
    tiles(
      ['Этот суп вкуснее вчерашнего.', 'This soup is tastier than yesterday’s.'],
      'Ta zupa jest smaczniejsza niż wczorajsza.',
      'smaczne wczoraj bardziej',
      ['С каким словом согласуется прилагательное?', 'Which noun decides the adjective ending?'],
      [
        'Smaczniejsza уже значит «вкуснее». Не сочетай её с bardziej.',
        'Smaczniejsza already means “tastier”. Don’t combine it with bardziej.',
      ]
    ),
    tiles(
      ['Попроси его, чтобы он перезвонил.', 'Ask him to call back.'],
      'Poproś go, żeby oddzwonił.',
      'oddzwoni jemu że',
      ['Это просьба о том, чего ещё не произошло.', 'The requested action hasn’t happened yet.'],
      [
        'Poprosić, żeby + форма прошедшего времени: żeby oddzwonił.',
        'Poprosić, żeby takes a past-tense form: żeby oddzwonił.',
      ]
    ),
    scene(
      'Czego chce sprzedawca?',
      {
        lines: [
          ['karolina', 'Dzień dobry. Kupiłam wczoraj ten telefon i już się nie włącza.'],
          ['dzejson', 'A ma pani paragon?'],
        ],
      },
      ['Pieniędzy za naprawę.', 'Dowodu zakupu.', 'Starego telefonu.'],
      1,
      ['Что дают в магазине после оплаты?', 'What do you get when you pay in a shop?'],
      [
        'Paragon – чек, подтверждение покупки.',
        'A paragon is a receipt, which serves as proof of purchase.',
      ]
    ),
    write(
      ['Ответь одной-двумя фразами.', 'Answer in a sentence or two.'],
      'Mieszkam w Polsce i chcę swobodnie rozmawiać z ludźmi.',
      'Give any reason for learning Polish in one or two sentences.',
      ['Начни с bo или żeby.', 'You can start with bo or żeby.'],
      [
        'Причину вводит bo, цель – żeby: uczę się, żeby zdać egzamin.',
        'Bo gives a reason, żeby gives a purpose: uczę się, żeby zdać egzamin.',
      ],
      [['professor', 'Skąd pomysł, żeby uczyć się polskiego?']]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'words',
    'szarlotka',
    ['Карточки', 'Word cards'],
    ['Вспомни десять выражений раздела.', 'Recall ten expressions from the unit.'],
    [
      card(
        ['Мне подходит', 'Works for me'],
        ['pasuje mi', 'mnie pasuje'],
        ['Pasuje…', 'Pasuje…'],
        ['Pasuje mi środa.', 'Pasuje mi środa.']
      ),
      card(
        ['Свободное время между делами', 'A free slot between things to do'],
        ['okienko'],
        ['Маленькое okno.', 'A little okno.'],
        ['Mam okienko o drugiej.', 'Mam okienko o drugiej.']
      ),
      card(
        ['Я не смогу, не справлюсь', 'I can’t make it'],
        ['nie dam rady'],
        ['Nie dam…', 'Nie dam…'],
        ['Dziś nie dam rady.', 'Dziś nie dam rady.']
      ),
      card(
        ['Самое раннее', 'At the earliest'],
        ['najwcześniej'],
        ['Превосходная степень от wcześnie.', 'The superlative of wcześnie.'],
        ['Będę najwcześniej o szóstej.', 'Będę najwcześniej o szóstej.']
      ),
      card(
        ['Втиснуть (в расписание)', 'To squeeze in'],
        ['wcisnąć'],
        [
          'Буквально – засунуть в тесное место.',
          'Literally, to force something into a tight space.',
        ],
        ['Mogę cię wcisnąć o dwunastej.', 'Mogę cię wcisnąć o dwunastej.']
      ),
      card(
        ['Занят или занята до пяти', 'Busy until five'],
        ['zajęty do piątej', 'zajęta do piątej'],
        ['Do + родительный падеж.', 'Do plus the genitive.'],
        ['Jestem zajęty do piątej. Jestem zajęta do piątej.', 'Use zajęty or zajęta.']
      ),
      card(
        ['Сможешь? Справишься?', 'Can you manage?'],
        ['dasz radę', 'czy dasz radę'],
        ['Без отрицания: radę.', 'Without nie it’s radę.'],
        ['Dasz radę przyjść na siódmą?', 'Dasz radę przyjść na siódmą?']
      ),
      card(
        ['Прийти к семи', 'To come for seven'],
        ['przyjść na siódmą'],
        ['Na + винительный падеж.', 'Na plus the accusative.'],
        ['Dasz radę przyjść na siódmą?', 'Dasz radę przyjść na siódmą?']
      ),
      card(
        ['Между двумя и тремя', 'Between two and three'],
        ['między drugą a trzecią', 'między drugą i trzecią', 'między czternastą a piętnastą'],
        ['Między … a …', 'Między … a …'],
        ['Mam okienko między drugą a trzecią.', 'Mam okienko między drugą a trzecią.']
      ),
      card(
        ['Не подходит ни один день', 'No day works'],
        ['nie pasuje żaden dzień', 'żaden dzień nie pasuje'],
        ['Żaden… nie…', 'Żaden… nie…'],
        ['Nie pasuje mi żaden dzień.', 'Nie pasuje mi żaden dzień.']
      ),
    ]
  ),
});
