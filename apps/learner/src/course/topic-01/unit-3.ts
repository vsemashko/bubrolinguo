import { bi } from '../../concert/schema.ts';
import {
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

const id = 't01u3';

const words = lesson(
  id + 'l1',
  'words',
  'karolina',
  ['Что ты имеешь в виду?', 'What do you mean?'],
  ['Уточни, о чём идёт речь.', 'Check what someone is talking about.'],
  [
    meaning(
      'Co znaczy „masz na myśli”?',
      { context: 'Którą kawiarnię masz na myśli? Tę przy dworcu?' },
      'masz na myśli',
      ['O której kawiarni mówisz?', 'Którą kawiarnię lubisz?', 'Do której kawiarni idziesz?'],
      0,
      ['Представь, что в городе две кофейни.', 'Imagine there are two cafés in town.'],
      [
        'Mieć na myśli – иметь в виду. Спрашиваем, о какой именно кофейне речь.',
        'Mieć na myśli is “to mean”, “to have in mind”. We’re asking which café it is.',
      ]
    ),
    tiles(
      ['Ты имеешь в виду эту пятницу?', 'Do you mean this Friday?'],
      ['Masz na myśli ten piątek?', 'Ten piątek masz na myśli?'],
      'myśl tego piątku',
      ['Вспомни устойчивое выражение с глаголом mieć.', 'Think of a fixed expression with mieć.'],
      [
        'После mieć na myśli стоит винительный падеж: ten piątek, tę środę.',
        'Mieć na myśli takes the accusative: ten piątek, tę środę.',
      ]
    ),
    meaning(
      'Co mówi Karolina?',
      { lines: [['karolina', 'Nie chodzi mi o cenę. Chodzi mi o czas.']] },
      'chodzi mi o',
      [
        'Cena jest dla niej za wysoka.',
        'Ważny jest dla niej czas, a nie cena.',
        'Nie ma czasu pytać o cenę.',
      ],
      1,
      [
        'Сравни два предложения: с nie и без него.',
        'Compare the two sentences, with and without nie.',
      ],
      [
        'Chodzi mi o… – я говорю о…, для меня дело в… Здесь дело во времени.',
        'Chodzi mi o… means “what I mean is…”, “it’s about…”. Here it’s about time.',
      ]
    ),
    tiles(
      ['Речь о завтрашней встрече.', 'It’s about tomorrow’s meeting.'],
      ['Chodzi o jutrzejsze spotkanie.', 'O jutrzejsze spotkanie chodzi.'],
      'jutrzejszym spotkaniu spotkania',
      ['После o здесь винительный падеж.', 'Here o takes the accusative.'],
      [
        'Chodzi o co? – jutrzejsze spotkanie. А вот mówimy o jutrzejszym spotkaniu: там местный падеж.',
        'Chodzi o takes the accusative: jutrzejsze spotkanie. Compare mówimy o jutrzejszym spotkaniu, with the locative.',
      ]
    ),
    meaning(
      'Co robi tu słowo „czyli”?',
      { context: 'Wracam pojutrze, czyli w piątek.' },
      'czyli',
      ['Podaje przyczynę.', 'Dodaje drugą możliwość.', 'Wyjaśnia to samo inaczej.'],
      2,
      ['Pojutrze и piątek – один день или два?', 'Are pojutrze and piątek one day or two?'],
      [
        'Czyli – то есть. Послезавтра и есть пятница. С czy, «или», его легко перепутать.',
        'Czyli means “that is”. The day after tomorrow is Friday. Don’t mix it up with czy, “or”.',
      ]
    ),
    tiles(
      [
        'То есть встречаемся у тебя, а не у Теодора?',
        'So we’re meeting at your place, not Teodor’s?',
      ],
      [
        'Czyli spotykamy się u ciebie, a nie u Teodora?',
        'Czyli u ciebie się spotykamy, a nie u Teodora?',
        'Czyli się spotykamy u ciebie, a nie u Teodora?',
      ],
      'albo tobie Teodorowi',
      ['У кого? Предлог u + родительный падеж.', 'At whose place? U plus the genitive.'],
      [
        'Czyli в начале вопроса – «то есть», «значит». Так проверяют, всё ли понятно.',
        'Czyli at the start of a question means “so”. It’s a way to check what you’ve understood.',
      ]
    ),
    gap(
      'Czy ja dobrze ___, że jutro nie ma próby?',
      ['rozumie', 'rozumieć', 'rozumiem'],
      2,
      ['Глагол согласуется с ja.', 'The verb goes with ja.'],
      [
        'Dobrze rozumiem, że…? – «Правильно ли я понимаю, что…?» Вежливый способ переспросить.',
        'Dobrze rozumiem, że…? is “Am I right that…?”, a polite way to check.',
      ]
    ),
    meaning(
      'Co się stało Teodorowi?',
      {
        lines: [
          ['teodor', 'Przepraszam, przesłyszałem się. Zapisałem trzynastą zamiast trzeciej.'],
        ],
      },
      'przesłyszałem się',
      ['Zapomniał zapisać godzinę.', 'Źle usłyszał godzinę.', 'Nie znalazł adresu.'],
      1,
      ['Trzynasta и trzecia звучат похоже.', 'Trzynasta and trzecia sound alike.'],
      [
        'Przesłyszeć się – ослышаться. По той же модели przejęzyczyć się – оговориться.',
        'Przesłyszeć się is “to mishear”. Przejęzyczyć się, “to misspeak”, is built the same way.',
      ]
    ),
    tiles(
      [
        'Это недоразумение: каждый имел в виду другую встречу.',
        'It’s a misunderstanding: everyone meant a different meeting.',
      ],
      [
        'To nieporozumienie: każdy miał na myśli inne spotkanie.',
        'To nieporozumienie: każdy inne spotkanie miał na myśli.',
      ],
      'porozumienie innym wszyscy',
      ['Соглашение или недоразумение?', 'An agreement or a misunderstanding?'],
      [
        'Porozumienie – соглашение, взаимопонимание. Nieporozumienie – недоразумение.',
        'Porozumienie is an agreement. Nieporozumienie is a misunderstanding.',
      ]
    ),
    scene(
      'Karolina nie jest pewna miejsca. Co odpowie?',
      { lines: [['szarlotka', 'Widzimy się o siódmej tam, gdzie zawsze!']] },
      [
        'Czyli o siódmej, dobrze rozumiem?',
        'Czyli przed kinem, dobrze rozumiem?',
        'Czyli nie idziemy, dobrze rozumiem?',
      ],
      1,
      ['Что уже ясно, а что нет?', 'What’s clear already, and what isn’t?'],
      [
        'Время Шарлотка назвала, а место нет. Поэтому уточняем место: czyli przed kinem?',
        'Szarlotka gave the time but not the place, so check the place: czyli przed kinem?',
      ]
    ),
  ]
);

const story = lesson(
  id + 'l2',
  'story',
  'professor',
  ['В следующую пятницу', 'Next Friday'],
  ['Профессор всех пригласил. Но когда?', 'The professor has invited everyone. But when?'],
  [
    scene(
      'Dziś jest środa. Który piątek ma na myśli profesor?',
      {
        lines: [
          ['professor', 'Zapraszam na mój wykład w przyszły piątek. Będzie ciasto.'],
          ['karolina', 'W przyszły piątek, czyli pojutrze?'],
          ['professor', 'Nie, nie. Mam na myśli przyszły, a nie najbliższy.'],
          ['dzejson', 'Dla mnie najbliższy to przyszły. Przecież jeszcze go nie było.'],
          ['professor', 'Panie Dzejsonie, to jest logika, a nie siłownia.'],
          ['dzejson', 'A ciasto? Też dopiero w przyszłym tygodniu?'],
        ],
      },
      ['Piątek w tym tygodniu.', 'Piątek w następnym tygodniu.', 'Każdy piątek miesiąca.'],
      1,
      ['Что профессор ответил на pojutrze?', 'What did the professor say to pojutrze?'],
      [
        'Ближайшая пятница – послезавтра, а он говорит о следующей. Przyszły piątek поляки и сами часто уточняют.',
        'The nearest Friday is in two days, and he means the one after. Poles often have to check przyszły piątek too.',
      ]
    ),
    scene(
      'Co pomylił Dzejson?',
      {
        lines: [
          ['dzejson', 'Halo, Karolina? Jestem pod uniwersytetem. Gdzie wy wszyscy jesteście?'],
          ['karolina', 'W domu. Wykład jest dopiero za tydzień.'],
          ['dzejson', 'Jak to? Profesor powiedział: w piątek. A dziś jest piątek.'],
          ['karolina', 'Chodziło mu o następny.'],
          ['dzejson', 'Ale ja już przyniosłem widelec!'],
        ],
      },
      ['Godzinę wykładu.', 'Miejsce wykładu.', 'Tydzień.'],
      2,
      ['День недели он запомнил верно.', 'He got the day of the week right.'],
      [
        'Место и день верные, но он пришёл на неделю раньше.',
        'The place and the day are right, but he’s a week early.',
      ]
    ),
    scene(
      'Jak Teodor tłumaczy zamknięte drzwi?',
      {
        lines: [
          ['karolina', 'Dziwne. Jest piątek, jest osiemnasta, a drzwi są zamknięte.'],
          ['teodor', 'Może się przesłyszeliśmy? Może chodziło o szóstą rano?'],
          ['karolina', 'Teodorze, nikt nie prowadzi wykładów o szóstej rano.'],
          ['teodor', 'Ja prowadzę. Dla siebie. Przed lustrem.'],
          ['karolina', 'Dzwonię do profesora.'],
        ],
      },
      [
        'Może źle usłyszeli godzinę.',
        'Może profesor zgubił klucz.',
        'Może wykład już się skończył.',
      ],
      0,
      ['Что значит przesłyszeliśmy się?', 'What does przesłyszeliśmy się mean?'],
      [
        'Шесть вечера – osiemnasta, а просто szósta может быть и утром. Теодор думает, что они ослышались.',
        'Six in the evening is osiemnasta, while szósta alone can be the morning. Teodor thinks they misheard.',
      ]
    ),
    scene(
      'Dlaczego nikt nie wiedział o sobocie?',
      {
        lines: [
          ['karolina', 'Panie profesorze, stoimy pod drzwiami. Gdzie pan jest?'],
          ['professor', 'W domu. Piekę ciasto na jutro.'],
          ['karolina', 'Na jutro? Czyli wykład jest w sobotę?!'],
          ['professor', 'Oczywiście. W piątek sala była zajęta. Nie pisałem o tym?'],
          ['karolina', 'Nie, panie profesorze. Nie pisał pan.'],
          ['professor', 'Hm. Napisać napisałem. Ale chyba nie wysłałem.'],
        ],
      },
      [
        'Karolina nie przeczytała wiadomości.',
        'Wiadomość nie została wysłana.',
        'Profesor dopiero dziś zmienił zdanie.',
      ],
      1,
      ['Что стало с его сообщением?', 'What happened to his message?'],
      [
        'Napisać napisałem – написать-то написал. Но, похоже, так и не отправил.',
        'Napisać napisałem means “I did write it”. Apparently, he never sent it.',
      ]
    ),
    scene(
      'Dlaczego temat wykładu jest zabawny?',
      {
        lines: [
          ['professor', 'Witam państwa! Temat wykładu: „Jak unikać nieporozumień”.'],
          ['karolina', 'Pan żartuje, prawda?'],
          ['professor', 'Skądże. Pracuję nad tym od dwudziestu lat.'],
          ['dzejson', 'A gdzie ciasto?'],
          ['professor', 'Ciasto? Ciasto będzie w przyszły piątek.'],
        ],
      },
      [
        'Bo profesor zapomniał, o czym mówi.',
        'Bo profesor sam wywołał całe to nieporozumienie.',
        'Bo wykład jest tylko o cieście.',
      ],
      1,
      ['Из-за кого все перепутали день?', 'Who made everyone get the day wrong?'],
      [
        'Он учит избегать недоразумений, а сам только что запутал всех. И с пирогом всё начинается снова.',
        'He teaches people to avoid misunderstandings and has just caused one. And with the cake it starts all over.',
      ]
    ),
  ],
  { once: true }
);

const practice = lesson(
  id + 'l3',
  'mixed',
  'dzejson',
  ['Речь о другом', 'That’s not what I meant'],
  ['Переспроси, поправь и объясни.', 'Check, correct and explain.'],
  [
    tiles(
      ['Что именно ты имеешь в виду?', 'What exactly do you mean?'],
      ['Co dokładnie masz na myśli?', 'Co masz dokładnie na myśli?', 'Co masz na myśli dokładnie?'],
      'myślisz dokładny mieć',
      ['«Именно» – наречие.', '“Exactly” is an adverb here.'],
      [
        'Co masz na myśli? – что ты имеешь в виду? Co myślisz? – что ты думаешь?',
        'Co masz na myśli? is “What do you mean?”. Co myślisz? is “What do you think?”.',
      ]
    ),
    gap(
      'Nie ___ mi o pieniądze, tylko o zasady.',
      ['chodzę', 'chodzi', 'chodzą'],
      1,
      ['Подлежащего здесь нет.', 'This sentence has no subject.'],
      [
        'Chodzi mi o… – безличное выражение, форма всегда одна: chodzi, а в прошедшем времени chodziło.',
        'Chodzi mi o… is impersonal, so it’s always chodzi, or chodziło in the past.',
      ]
    ),
    tiles(
      [
        'Я правильно понимаю, что ты уже не приедешь?',
        'Am I right that you’re not coming any more?',
      ],
      ['Dobrze rozumiem, że już nie przyjedziesz?', 'Dobrze rozumiem, że nie przyjedziesz już?'],
      'dobry zrozumieć jeszcze',
      [
        'Планы были, но изменились: какое слово нужно?',
        'The plan has changed: which word shows it?',
      ],
      [
        'Już nie przyjedziesz – уже не приедешь. Здесь перед że ставим запятую.',
        'Już nie przyjedziesz: you’re not coming after all. Here we put a comma before że.',
      ]
    ),
    scene(
      'Która odpowiedź ma sens?',
      { lines: [['karolina', 'Masz na myśli ósmą rano czy ósmą wieczorem?']] },
      ['Tak, dokładnie.', 'Wieczorem, rano jeszcze śpię.', 'Nie, chodzi mi o ósmą.'],
      1,
      ['Можно ли на такой вопрос ответить tak?', 'Can you answer this question with tak?'],
      [
        'Вопрос с czy между двумя вариантами требует выбрать один. Tak ничего не проясняет.',
        'A question with czy between two options asks you to pick one. Tak explains nothing.',
      ]
    ),
    tiles(
      ['Рудек, наверное, ослышался.', 'Rudek probably misheard.'],
      [
        'Rudek chyba się przesłyszał.',
        'Chyba Rudek się przesłyszał.',
        'Rudek się chyba przesłyszał.',
        'Chyba się Rudek przesłyszał.',
        'Rudek chyba przesłyszał się.',
        'Chyba Rudek przesłyszał się.',
      ],
      'usłyszał przesłyszała sobie',
      ['Глагол возвратный.', 'The verb is reflexive.'],
      [
        'Usłyszał – услышал. Przesłyszał się – услышал не то. Chyba – наверное, кажется.',
        'Usłyszał: he heard it. Przesłyszał się: he heard it wrong. Chyba: probably, I think.',
      ]
    ),
    gap(
      'Dziś jest wtorek. Spotykamy się za dwa dni, ___ w czwartek.',
      ['albo', 'oprócz', 'czyli'],
      2,
      ['Посчитай дни.', 'Count the days.'],
      [
        'Через два дня после вторника и есть четверг, поэтому czyli – «то есть».',
        'Two days after Tuesday is Thursday, so it’s czyli, “that is”.',
      ]
    ),
    tiles(
      ['Дело не в деньгах, а во времени.', 'It’s not about money, it’s about time.'],
      ['Nie chodzi o pieniądze, tylko o czas.', 'Nie o pieniądze chodzi, tylko o czas.'],
      'pieniędzy czasu chodzę',
      ['O + винительный падеж, и при отрицании тоже.', 'O takes the accusative, even after nie.'],
      [
        'При отрицании падеж после предлога не меняется: nie chodzi o pieniądze. Противопоставление – tylko.',
        'Negation doesn’t change the case after a preposition: nie chodzi o pieniądze. Tylko marks the contrast.',
      ]
    ),
    sort(
      [
        'O którą kawiarnię ci chodzi?',
        'Chodzi ci o którą kawiarnię?',
        'O którą ci kawiarnię chodzi?',
      ],
      ['Начни с предлога.', 'Start with the preposition.'],
      [
        'В вопросе предлог идёт вместе с вопросительным словом: o co ci chodzi? o którą ci chodzi?',
        'The preposition goes with the question word: o co ci chodzi? o którą ci chodzi?',
      ]
    ),
    scene(
      'Czego nie rozumie Teodor?',
      {
        listen:
          'Dzień dobry, pani Bociano. Dziękuję za wiadomość, ale jedna rzecz nie jest dla mnie jasna. Pisze pani: jutro o wpół do. Czyli o wpół do której?',
        actor: 'teodor',
      },
      ['O której jest spotkanie.', 'Gdzie jest spotkanie.', 'Którego dnia jest spotkanie.'],
      0,
      ['Чего не хватает после wpół do?', 'What’s missing after wpół do?'],
      [
        'Wpół do… требует часа: wpół do ósmej – половина восьмого. Час Бочана и забыла.',
        'Wpół do… needs an hour: wpół do ósmej is half past seven. Bociana left it out.',
      ]
    ),
    tiles(
      ['Извини, я имею в виду другую Анну.', 'Sorry, I mean a different Anna.'],
      ['Przepraszam, mam na myśli inną Annę.', 'Przepraszam, inną Annę mam na myśli.'],
      'innej Anna myślę',
      ['Кого? Винительный падеж.', 'Whom? Use the accusative.'],
      [
        'Mam na myśli kogo? – inną Annę. То же самое: chodzi mi o inną Annę.',
        'Mam na myśli takes the accusative: inną Annę. Chodzi mi o inną Annę means the same.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'szarlotka',
  ['Голосовое от Рудека', 'A voice message from Rudek'],
  ['Одно сообщение и четыре пересказа.', 'One message, retold four times.'],
  [
    scene(
      'O co prosi pan Rudek?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina. Mamy dziś wiadomość głosową od pana Rudka. Posłuchajmy.',
          ],
          ['rudek', 'Tu Rudek. W czwartek nie będzie mnie w domu. Proszę nie pukać.'],
        ],
      },
      [
        'Żeby nikt nie pukał do drzwi.',
        'Żeby ktoś go odwiedził.',
        'Żeby ktoś zadzwonił w czwartek.',
      ],
      0,
      ['Последнее предложение сообщения.', 'The last sentence of his message.'],
      [
        'Proszę nie pukać – прошу не стучать. Больше он ни о чём не просил.',
        'Proszę nie pukać: please don’t knock. That’s all he asked for.',
      ]
    ),
    scene(
      'Co Szarlotka dodała od siebie?',
      {
        lines: [
          ['karolina', 'Szarlotko, komu powtórzyłaś tę wiadomość?'],
          [
            'szarlotka',
            'Tylko Teodorowi! Powiedziałam, że pan Rudek wyjeżdża w czwartek. Na długo!',
          ],
          ['karolina', 'Na długo? Przecież on tego nie powiedział.'],
          ['szarlotka', 'Ale miał taki smutny głos!'],
        ],
      },
      ['Że to będzie czwartek.', 'Że nie wolno pukać.', 'Że wyjazd jest długi.'],
      2,
      ['Сравни с тем, что сказал сам Рудек.', 'Compare it with what Rudek himself said.'],
      [
        'Рудек говорил только про четверг. Na długo Шарлотка услышала в его голосе.',
        'Rudek only mentioned Thursday. Szarlotka heard na długo in the tone of his voice.',
      ]
    ),
    scene(
      'Dlaczego Teodor zrobił walizkę?',
      {
        lines: [
          ['teodor', 'Tu Teodor. Dobrze zrozumiałem, że pan Rudek się wyprowadza?'],
          ['karolina', 'Nie! Skąd ten pomysł?'],
          [
            'teodor',
            'Szarlotka powiedziała, że wyjeżdża na długo. Czyli się wyprowadza. Zrobiłem mu już walizkę. Z drewna.',
          ],
        ],
      },
      [
        'Sam wyjeżdża na długo.',
        'Myślał, że pan Rudek zmienia mieszkanie.',
        'Pan Rudek go o to poprosił.',
      ],
      1,
      ['Какой вывод Теодор сделал после czyli?', 'What did Teodor conclude after czyli?'],
      [
        'Wyprowadzać się – съезжать, переезжать. Уезжает надолго, значит, съезжает, решил Теодор.',
        'Wyprowadzać się is to move out. Away for long, so he must be moving out, Teodor decided.',
      ]
    ),
    scene(
      'Skąd się wzięła Ameryka?',
      {
        lines: [
          ['bociana', 'Tu Bociana. Pan Rudek płynie do Ameryki!'],
          ['karolina', 'Do Ameryki?! Kto pani to powiedział?'],
          [
            'bociana',
            'Teodor powiedział mi o walizce. A z drewnianą walizką płynie się tylko do Ameryki. Mam już pieśń na pożegnanie!',
          ],
        ],
      },
      ['Bociana sama to wymyśliła.', 'Teodor tak powiedział.', 'Pan Rudek ma tam rodzinę.'],
      0,
      ['Что на самом деле сказал ей Теодор?', 'What did Teodor actually tell her?'],
      [
        'Теодор сказал только о чемодане. Америку Бочана додумала сама.',
        'Teodor only mentioned the suitcase. Bociana came up with America herself.',
      ]
    ),
    scene(
      'Dokąd naprawdę idzie pan Rudek w czwartek?',
      {
        lines: [
          [
            'rudek',
            'Rudek. Od rana wszyscy się ze mną żegnają. Dzejson nawet płakał. O co chodzi?',
          ],
          [
            'karolina',
            'To jedno wielkie nieporozumienie, panie Rudku. Dokąd pan jedzie w czwartek?',
          ],
          ['rudek', 'Nigdzie nie jadę. Idę do dentysty. Na godzinę.'],
        ],
      },
      ['Na lotnisko.', 'Do Dzejsona.', 'Do dentysty.'],
      2,
      ['Слушай самый конец.', 'Listen to the very end.'],
      [
        'Его не будет дома всего час: он идёт к зубному.',
        'He’ll be out for just an hour, at the dentist’s.',
      ]
    ),
    scene(
      'Jak Szarlotka zrozumiała słowa „tylko jeden ząb”?',
      {
        lines: [
          ['karolina', 'Szarlotko, co teraz powiesz wszystkim?'],
          ['szarlotka', 'Prawdę! Że pan Rudek ma poważną operację!'],
          ['rudek', 'Proszę pani, to tylko jeden ząb.'],
          ['szarlotka', 'Słyszeliście? Został mu tylko jeden ząb!'],
        ],
      },
      ['Że boli go jeden ząb.', 'Że nie ma innych zębów.', 'Że wizyta będzie krótka.'],
      1,
      ['Что значит został mu?', 'What does został mu mean?'],
      [
        'Został mu jeden ząb – у него остался один зуб. А Рудек говорил, что лечить нужно только один.',
        'Został mu jeden ząb: he has one tooth left. Rudek meant that only one needs fixing.',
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
  'professor',
  ['Теперь всё ясно', 'All clear now'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      ['То есть концерт уже не в субботу?', 'So the concert isn’t on Saturday any more?'],
      [
        'Czyli koncert już nie jest w sobotę?',
        'Czyli koncert nie jest już w sobotę?',
        'Czyli koncert już nie w sobotę?',
        'Czyli już nie w sobotę jest koncert?',
      ],
      'jeszcze koncertu sobota',
      ['Начни со слова, которое значит «то есть».', 'Start with the word for “so”, “that is”.'],
      [
        'Czyli подводит итог услышанному: czyli już nie w sobotę?',
        'Czyli sums up what you’ve heard: czyli już nie w sobotę?',
      ]
    ),
    gap(
      'Kiedy mówię „duże mieszkanie”, mam na ___ co najmniej cztery pokoje.',
      ['myśl', 'myślach', 'myśli'],
      2,
      ['Устойчивое выражение, форма одна.', 'It’s a fixed phrase with one form.'],
      [
        'В выражении mieć na myśli меняется только глагол: mam na myśli, mieliśmy na myśli.',
        'Only the verb changes in mieć na myśli: mam na myśli, mieliśmy na myśli.',
      ]
    ),
    tiles(
      ['О каком документе идёт речь?', 'Which document is this about?'],
      ['O jaki dokument chodzi?', 'Chodzi o jaki dokument?'],
      'jakim dokumencie chodzę',
      ['Падеж не тот, что в русском.', 'Use the accusative.'],
      [
        'По-русски «о каком документе», а по-польски винительный: o jaki dokument chodzi?',
        'Chodzi o takes the accusative: o jaki dokument chodzi?',
      ]
    ),
    scene(
      'Czego potrzebuje Karolina?',
      {
        context:
          'Dzień dobry! Prosiłam o dwa bilety na szóstego maja, a dostałam sześć biletów na drugiego. Ktoś mnie chyba źle zrozumiał. Czy można to zmienić? Karolina',
      },
      [
        'Sześciu biletów na drugiego maja.',
        'Dwóch biletów na szóstego maja.',
        'Zwrotu wszystkich pieniędzy.',
      ],
      1,
      ['Что она просила, а что получила?', 'What did she ask for, and what did she get?'],
      [
        'Она просила dwa na szóstego, а получила sześć na drugiego. Нужно то, о чём она просила.',
        'She asked for dwa na szóstego and got sześć na drugiego. She still needs what she asked for.',
      ]
    ),
    translate(
      ['Что ты имеешь в виду?', 'What do you mean?'],
      [
        'Co masz na myśli',
        'O co ci chodzi',
        'Co chcesz przez to powiedzieć',
        'O czym mówisz',
        'Co przez to rozumiesz',
        'Jak to rozumieć',
        'Jak mam to rozumieć',
        'Co przez to chcesz powiedzieć',
        'Co masz przez to na myśli',
      ],
      ['Подойдёт и myśl, и chodzić.', 'You can build it with myśl or with chodzić.'],
      [
        'Co masz na myśli? или o co ci chodzi? Второе с резким тоном звучит как «чего тебе?».',
        'Co masz na myśli? or o co ci chodzi? Said sharply, the second one means “What’s your problem?”.',
      ]
    ),
    tiles(
      ['Кажется, произошло недоразумение.', 'I think there’s been a misunderstanding.'],
      [
        'Chyba doszło do nieporozumienia.',
        'Doszło chyba do nieporozumienia.',
        'Do nieporozumienia chyba doszło.',
      ],
      'nieporozumienie doszedł na',
      ['Dojść do… «Дойти» до чего?', 'Dojść do… takes the genitive.'],
      [
        'Doszło do nieporozumienia – произошло недоразумение. Так же: doszło do wypadku.',
        'Doszło do nieporozumienia: there’s been a misunderstanding. Likewise, doszło do wypadku.',
      ]
    ),
    scene(
      'Gdzie dokładnie czeka Bociana?',
      {
        listen:
          'Kochany, nie pod operą, tylko w operze! Pod operą wieje, a ja jutro śpiewam. Stoję w środku, obok kasy.',
        actor: 'bociana',
      },
      ['Przed wejściem.', 'Na przystanku.', 'W budynku opery.'],
      2,
      ['Pod или w?', 'Pod or w?'],
      [
        'Pod operą – у входа, снаружи. W operze, w środku – внутри.',
        'Pod operą: outside, by the entrance. W operze, w środku: inside.',
      ]
    ),
    tiles(
      ['Профессор имел в виду другой день.', 'The professor meant a different day.'],
      [
        'Profesor miał na myśli inny dzień.',
        'Profesor inny dzień miał na myśli.',
        'Inny dzień profesor miał na myśli.',
      ],
      'innego dnia myślał',
      ['Изменяется только глагол mieć.', 'Only the verb mieć changes.'],
      [
        'Miał na myśli – имел в виду. Можно и иначе: chodziło mu o inny dzień.',
        'Miał na myśli: he meant. You could also say chodziło mu o inny dzień.',
      ]
    ),
    write(
      ['Уточни день и место встречи.', 'Check the day and the place.'],
      'Czyli w poniedziałek? I masz na myśli tę kawiarnię przy parku?',
      'Ask Szarlotka to clarify which day after the weekend and which place she means.',
      [
        'Назови свою догадку и спроси, верна ли она.',
        'Say what you think it is and ask if that’s right.',
      ],
      [
        'Можно спросить прямо: o który dzień ci chodzi? Можно назвать догадку: czyli w poniedziałek?',
        'You can ask directly, o który dzień ci chodzi?, or offer a guess: czyli w poniedziałek?',
      ],
      [['szarlotka', 'To widzimy się po weekendzie tam, gdzie ostatnio!']]
    ),
    tiles(
      [
        'Я правильно понимаю, что билет нужно купить заранее?',
        'Am I right that you have to buy the ticket in advance?',
      ],
      [
        'Dobrze rozumiem, że bilet trzeba kupić wcześniej?',
        'Dobrze rozumiem, że trzeba kupić bilet wcześniej?',
        'Dobrze rozumiem, że trzeba wcześniej kupić bilet?',
        'Dobrze rozumiem, że bilet trzeba wcześniej kupić?',
        'Dobrze rozumiem, że wcześniej trzeba kupić bilet?',
        'Dobrze rozumiem, że bilet wcześniej trzeba kupić?',
      ],
      'biletu kupię rozumieć',
      ['После trzeba – инфинитив.', 'Trzeba is followed by an infinitive.'],
      [
        'Trzeba kupić – нужно купить. Wcześniej здесь значит «заранее».',
        'Trzeba kupić: you have to buy. Wcześniej here means “in advance”.',
      ]
    ),
  ]
);

export const unit3: Unit = unit({
  id,
  title: bi('Правильно ли это понято?', 'Did I get that right?'),
  goal: bi('Переспроси, если что-то непонятно.', 'Ask again when something isn’t clear.'),
  expressions: {
    'mieć na myśli': ['na myśli'],
    'chodzi mi o': ['chodzi', 'chodziło'],
    czyli: ['czyli'],
    'dobrze rozumiem, że': ['dobrze rozumiem'],
    'przesłyszeć się': ['przesłyszałem', 'przesłyszał', 'przesłyszała'],
    nieporozumienie: ['nieporozumienie', 'nieporozumienia'],
  },
  lessons: [words, story, practice, radio, review, final],
  reserve: group(id + 'r', [
    tiles(
      ['Ты имеешь в виду старый адрес?', 'Do you mean the old address?'],
      ['Masz na myśli stary adres?', 'Stary adres masz na myśli?'],
      'starego adresu myśl',
      ['Какой адрес? Винительный падеж.', 'Which address? Use the accusative.'],
      [
        'Masz na myśli + винительный: stary adres.',
        'Masz na myśli takes the accusative: stary adres.',
      ]
    ),
    gap(
      'O co ci właściwie ___? Nie rozumiem pytania.',
      ['chodzisz', 'chodzi', 'chodzić'],
      1,
      ['Безличная форма.', 'It’s impersonal.'],
      [
        'O co ci chodzi? – что ты имеешь в виду, в чём дело?',
        'O co ci chodzi? is “What do you mean?” or “What’s the matter?”.',
      ]
    ),
    tiles(
      ['То есть всё остаётся как было?', 'So everything stays as it was?'],
      ['Czyli wszystko zostaje tak, jak było?', 'Czyli wszystko zostaje, jak było?'],
      'wszyscy zostać był',
      ['Wszystko – средний род, единственное число.', 'Wszystko is neuter and singular.'],
      [
        'Wszystko zostaje, wszystko było. Wszyscy – все люди.',
        'Wszystko zostaje, wszystko było. Wszyscy means “everyone”.',
      ]
    ),
    translate(
      ['Я правильно понимаю, что поезда нет?', 'Am I right that there’s no train?'],
      [
        'Dobrze rozumiem, że nie ma pociągu',
        'Czy dobrze rozumiem, że nie ma pociągu',
        'Dobrze rozumiem, że pociągu nie ma',
        'Rozumiem, że nie ma pociągu',
        'Czyli nie ma pociągu',
        'Czy dobrze rozumiem, że pociągu nie ma',
        'Jeśli dobrze rozumiem, nie ma pociągu',
        'Dobrze zrozumiałem, że nie ma pociągu',
        'Dobrze zrozumiałam, że nie ma pociągu',
        'Czy dobrze zrozumiałem, że nie ma pociągu',
        'Czy dobrze zrozumiałam, że nie ma pociągu',
      ],
      ['Вспомни вежливый способ переспросить.', 'Remember the polite way to check.'],
      [
        'Dobrze rozumiem, że nie ma pociągu? После nie ma – родительный падеж.',
        'Dobrze rozumiem, że nie ma pociągu? Nie ma takes the genitive.',
      ]
    ),
    translate(
      ['Речь о моей работе.', 'It’s about my job.'],
      [
        'Chodzi o moją pracę',
        'Chodzi mi o moją pracę',
        'O moją pracę chodzi',
        'To dotyczy mojej pracy',
        'Mowa o mojej pracy',
        'Chodzi tu o moją pracę',
      ],
      ['Безличный глагол и предлог o.', 'An impersonal verb with o.'],
      ['Chodzi o + винительный: o moją pracę.', 'Chodzi o takes the accusative: o moją pracę.']
    ),
    tiles(
      [
        'Бочана ослышалась: концерт в шесть, а не в десять.',
        'Bociana misheard: the concert is at six, not ten.',
      ],
      [
        'Bociana się przesłyszała: koncert jest o szóstej, a nie o dziesiątej.',
        'Bociana przesłyszała się: koncert jest o szóstej, a nie o dziesiątej.',
      ],
      'przesłyszał szósta dziesiąta',
      ['Бочана – она.', 'Bociana is a she.'],
      [
        'О времени: o szóstej, o dziesiątej. Bociana się przesłyszała – Бочана ослышалась.',
        'For the time, say o szóstej, o dziesiątej. Bociana się przesłyszała: Bociana misheard.',
      ]
    ),
    translate(
      ['Какой магазин ты имеешь в виду?', 'Which shop do you mean?'],
      [
        'Który sklep masz na myśli',
        'Jaki sklep masz na myśli',
        'O który sklep ci chodzi',
        'O jaki sklep ci chodzi',
        'O który sklep chodzi',
        'O jaki sklep chodzi',
        'O którym sklepie mówisz',
        'O jakim sklepie mówisz',
      ],
      ['Можно сказать двумя способами.', 'There are two ways to say it.'],
      [
        'Który sklep masz na myśli? или o który sklep ci chodzi?',
        'Który sklep masz na myśli? or o który sklep ci chodzi?',
      ]
    ),
    gap(
      'Ona czekała w środku, a on na zewnątrz. Zwykłe ___.',
      ['zrozumienie', 'nieporozumienie', 'porozumienie'],
      1,
      ['Поняли ли они друг друга?', 'Did they understand each other?'],
      [
        'Nieporozumienie – недоразумение. Porozumienie, наоборот, – соглашение.',
        'Nieporozumienie is a misunderstanding. Porozumienie is the opposite, an agreement.',
      ]
    ),
    translate(
      ['То есть завтра выходной?', 'So tomorrow is a day off?'],
      [
        'Czyli jutro jest wolne',
        'Czyli jutro wolne',
        'Czyli jutro mamy wolne',
        'Czyli jutro jest dzień wolny',
        'Czyli jutro jest wolny dzień',
        'Czyli jutro jest wolne od pracy',
        'Czyli jutro dzień wolny',
        'Czyli jutro mamy dzień wolny',
        'To jutro mamy wolne',
        'To jutro wolne',
      ],
      ['«То есть» – одно слово.', '“So” is one word here.'],
      [
        'Czyli jutro jest wolne? Mieć wolne – быть на выходном.',
        'Czyli jutro jest wolne? Mieć wolne is to have a day off.',
      ]
    ),
    sort(
      ['Nie to mieliśmy na myśli.'],
      ['Что именно отрицаем?', 'What exactly is being denied?'],
      [
        'Nie стоит перед тем, что отрицаем: не это, а другое.',
        'Nie goes right before what it denies: not this, but something else.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'writing',
    'professor',
    ['Два сообщения', 'Two messages'],
    ['Уточни детали письменно.', 'Check the details in writing.'],
    [
      write(
        [
          'В городе два памятника. Уточни, о каком речь, и спроси про инструменты.',
          'There are two monuments in town. Check which one, and ask about the tools.',
        ],
        'Cześć, Teodorze! Masz na myśli pomnik w parku czy ten przy ratuszu? I o co chodzi z narzędziami? Przecież idziemy tylko na kawę.',
        'Ask Teodor which monument he means and why he is bringing tools.',
        [
          'Начни с приветствия, потом два вопроса.',
          'Start with a greeting, then ask two questions.',
        ],
        [
          'Уточнить можно через masz na myśli, chodzi ci o или czyli.',
          'You can check with masz na myśli, chodzi ci o or czyli.',
        ],
        [['teodor', 'Spotkajmy się jutro przy pomniku. Wezmę narzędzia.']]
      ),
      write(
        [
          'Ответь профессору вежливо: уточни, какой текст и к какому дню.',
          'Reply politely to the professor: check which text it is and by what day.',
        ],
        'Dzień dobry, Panie Profesorze! Chcę się upewnić, czy chodzi o tekst o mieście. Do kiedy mam go przynieść?',
        'Politely ask the professor which text he means and by what day it is needed.',
        ['К профессору – pan, а не ty.', 'Address the professor as pan, not ty.'],
        [
          'В письме обращение пишут с большой буквы: Panie Profesorze.',
          'In a letter the form of address is capitalised: Panie Profesorze.',
        ],
        [['professor', 'Proszę przynieść tekst przed następnymi zajęciami.']]
      ),
    ]
  ),
});
