import { bi } from '../../concert/schema.ts';
import {
  fact,
  gap,
  group,
  lesson,
  meaning,
  scene,
  sort,
  tiles,
  tuneIn,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';
import { nextFriday } from './stories.ts';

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
      ['znam', 'pytam', 'rozumiem'],
      2,
      [
        'Новость кто-то услышал и хочет её проверить.',
        'Somebody has heard the news and wants to make sure.',
      ],
      [
        'Dobrze rozumiem, że…? – «Правильно ли я понимаю, что…?» Вежливый способ переспросить. А znać никогда не стоит перед że.',
        'Dobrze rozumiem, że…? is “Am I right that…?”, a polite way to check. Znać never goes with że.',
      ]
    ),
    meaning(
      'Jaką godzinę zapisał Teodor przez pomyłkę?',
      {
        lines: [
          ['karolina', 'Teodorze, dlaczego byłeś tu już dwie godziny temu?'],
          ['teodor', 'Przepraszam, przesłyszałem się. Zapisałem trzynastą zamiast trzeciej.'],
        ],
      },
      'przesłyszałem się',
      ['Piętnastą.', 'Trzynastą.', 'Jedenastą.'],
      1,
      [
        'Что стоит перед zamiast, а что после?',
        'What comes before zamiast and what comes after it?',
      ],
      [
        'Zapisałem trzynastą zamiast trzeciej значит «я записал час дня вместо трёх». Przesłyszałem się объясняет, почему он пришёл на два часа раньше.',
        'Zapisałem trzynastą zamiast trzeciej means “I wrote down one instead of three”. Przesłyszałem się explains why he arrived two hours early.',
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
      'Którą informację Szarlotka podaje wprost?',
      { lines: [['szarlotka', 'Widzimy się o siódmej tam, gdzie zawsze!']] },
      ['Adres spotkania.', 'Godzinę spotkania.', 'Dokładną datę spotkania.'],
      1,
      ['Что скрывается за словами tam, gdzie zawsze?', 'What does tam, gdzie zawsze leave unsaid?'],
      [
        'O siódmej даёт точное время. Tam, gdzie zawsze значит «там, где всегда», а конкретное место Шарлотка не называет.',
        'O siódmej gives the time. Tam, gdzie zawsze means “at the usual place”, which Szarlotka doesn’t name.',
      ]
    ),
  ]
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
      'Którą godzinę Teodor ma na myśli?',
      {
        lines: [
          ['karolina', 'Masz na myśli ósmą rano czy ósmą wieczorem?'],
          ['teodor', 'Tę po pracy. Rano nawet nie słyszę budzika.'],
        ],
      },
      ['Ósmą rano przed pracą.', 'Ósmą wieczorem.', 'Wpół do ósmej wieczorem.'],
      1,
      [
        'Сравни два варианта Каролины с тем, что Теодор говорит об утре.',
        'Compare Karolina’s two times with what Teodor says about the morning.',
      ],
      [
        'Tę po pracy значит «ту, которая после работы». В восемь утра он ещё не слышит даже будильника.',
        'Tę po pracy means “the one after work”. At eight in the morning he can’t even hear his alarm.',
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
      'Czego Teodor nie rozumie w wiadomości Bociany?',
      {
        listen:
          'Dzień dobry, pani Bociano. Dziękuję za wiadomość, ale jedna rzecz nie jest dla mnie jasna. Pisze pani: jutro o wpół do. Czyli o wpół do której?',
        actor: 'teodor',
      },
      ['O której mają się spotkać.', 'Gdzie mają się spotkać.', 'Którego dnia mają się spotkać.'],
      0,
      ['Что уже ясно из слов jutro o wpół do?', 'What does jutro o wpół do already tell us?'],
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
  [
    'Рудек просит не стучать. А потом с ним прощается вся улица.',
    'Rudek asks people not to knock. Then the whole street comes to say goodbye.',
  ],
  [
    tuneIn(
      ['pukać', 'стучать в дверь', 'to knock'],
      ['się wyprowadza', 'съезжает с квартиры', 'is moving out'],
      ['walizkę', 'чемодан', 'a suitcase'],
      ['nieporozumienie', 'недоразумение', 'a misunderstanding']
    ),
    scene(
      'O co prosi pan Rudek?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina i „Poczta głosowa”. Dziś mamy tylko jedną wiadomość, za to mówi o niej cała ulica. Nagrał ją pan Rudek. Posłuchajmy.',
          ],
          [
            'rudek',
            'Tu Rudek. W czwartek nie będzie mnie w domu. Proszę nie pukać, ponieważ i tak nikt nie otworzy. A kiedy będę, też proszę nie pukać.',
          ],
          [
            'karolina',
            'Czyli wszystko jasne. W studiu jest Szarlotka, która miała przekazać to sąsiadom. Udało się?',
          ],
          ['szarlotka', 'Pewnie, Karolino! Powtórzyłam wszystkim, i to własnymi słowami!'],
          ['karolina', 'Tego się właśnie bałam.'],
        ],
      },
      [
        'Żeby zawsze dawać mu spokój.',
        'Żeby nie pukać tylko w czwartek.',
        'Żeby ktoś otworzył mu drzwi.',
      ],
      0,
      [
        'Дослушай до конца: что будет, когда он дома?',
        'Listen to the end: what about when he’s in?',
      ],
      [
        'A kiedy będę, też proszę nie pukać: когда он дома, стучать тоже не надо. То есть никогда.',
        'A kiedy będę, też proszę nie pukać: when he’s in, please don’t knock either. In other words, never.',
      ]
    ),
    scene(
      'Skąd Szarlotka wzięła, że pan Rudek wyjeżdża na długo?',
      {
        lines: [
          ['karolina', 'A jakie to były słowa, Szarlotko?'],
          ['szarlotka', 'Powiedziałam Teodorowi, że w czwartek pan Rudek wyjeżdża. Na długo!'],
          ['karolina', 'Na długo? Chyba się przesłyszałaś. On tego nie powiedział!'],
          [
            'szarlotka',
            'Wcale się nie przesłyszałam! Ale miał taki smutny głos, jakby żegnał się z całą ulicą. Gdyby wychodził na godzinę, niczego by nie nagrywał, prawda? Ja po prostu umiem usłyszeć to, czego ludzie nie mówią.',
          ],
          ['karolina', 'Powinnaś pracować w radiu. Tylko nie w wiadomościach.'],
        ],
      },
      ['Powiedział jej o tym Teodor.', 'Sama to wymyśliła.', 'Te słowa padły w nagraniu.'],
      1,
      ['Что она умеет «услышать»?', 'What is it that she can “hear”?'],
      [
        'Umiem usłyszeć to, czego ludzie nie mówią: она слышит то, чего никто не говорил. В записи этих слов нет.',
        'Umiem usłyszeć to, czego ludzie nie mówią: she hears what nobody has said. It isn’t in the recording.',
      ]
    ),
    fact(
      'Teodor powiedział Bocianie o Ameryce.',
      [
        ['bociana', 'Halo, kochani, tu Bociana! Pan Rudek płynie do Ameryki!'],
        ['karolina', 'Do Ameryki?! Kto ci to powiedział?'],
        [
          'bociana',
          'Nikt, kochana, sama się domyśliłam! Teodor słyszał od Szarlotki, że pan Rudek wyjeżdża na długo, czyli się wyprowadza. Dlatego zrobił mu walizkę, i to z drewna. A z drewnianą walizką płynie się wyłącznie do Ameryki!',
        ],
        ['karolina', 'Czy dobrze rozumiem, że widziałaś tylko walizkę?'],
        [
          'bociana',
          'To zupełnie wystarczy! Mam już pieśń na pożegnanie, która trwa czterdzieści minut. Zaraz do niego zapukam!',
        ],
      ],
      false,
      [
        'Что рассказал Теодор, а что додумала Бочана?',
        'What did Teodor tell her, and what did she add?',
      ],
      [
        'Nikt, sama się domyśliłam: Америку она придумала сама. От Теодора были только слова o wyprowadzce и деревянный чемодан.',
        'Nikt, sama się domyśliłam: America was her own idea. All she had from Teodor was a wooden suitcase and the news that Rudek was moving out.',
      ]
    ),
    scene(
      'Dlaczego sąsiadka oddała parasol właśnie teraz?',
      {
        lines: [
          [
            'rudek',
            'Dzień dobry, tu Rudek. Prosiłem, żeby nie pukać. Od rana puka do mnie cała ulica.',
          ],
          ['karolina', 'Ojej, panie Rudku. A czego chcą?'],
          [
            'rudek',
            'Pożegnać się. Pan Dzejson płakał. Sąsiadka oddała mi parasol, który pożyczyła dziesięć lat temu i o którym nigdy nie chciała rozmawiać. O co chodzi?',
          ],
          [
            'karolina',
            'To jedno wielkie nieporozumienie. Ludzie myślą, że w czwartek płynie pan do Ameryki.',
          ],
          ['rudek', 'Do Ameryki. A zdążę wrócić na obiad?'],
        ],
      },
      [
        'Uznała, że to ostatnia okazja.',
        'Znalazła go dopiero dziś rano.',
        'Pan Rudek chciał go zabrać do Ameryki.',
      ],
      0,
      ['Зачем соседи пришли к Рудеку?', 'Why have the neighbours come to see Rudek?'],
      [
        'Pożegnać się: все решили, что он уезжает навсегда. Раз так, зонт надо вернуть сейчас, другого случая не будет.',
        'Pożegnać się: they think he’s leaving for good. So the umbrella has to go back now, because there won’t be another chance.',
      ]
    ),
    scene(
      'Jak Szarlotka zrozumiała słowa „tylko jeden”?',
      {
        lines: [
          ['karolina', 'To dokąd pan właściwie jedzie, panie Rudku?'],
          ['rudek', 'Nigdzie nie jadę. Idę do dentysty. Na godzinę.'],
          ['szarlotka', 'Do dentysty?! Ojej! To znaczy, że jest pan poważnie chory!'],
          ['rudek', 'Nie to miałem na myśli, pani Szarlotko. Chodzi o jeden ząb. Tylko jeden.'],
          ['szarlotka', 'Słyszeliście? Panu Rudkowi został tylko jeden ząb! Jak on teraz je?'],
          ['karolina', 'Szarlotko, błagam cię, nikomu tego nie powtarzaj!'],
          ['szarlotka', 'Za późno! Napisałam już wszystkim, żeby gotowali mu zupę!'],
        ],
      },
      ['Że boli go jeden ząb.', 'Że wizyta potrwa godzinę.', 'Że nie ma innych zębów.'],
      2,
      ['Зачем ему, по её мнению, суп?', 'Why does she think he needs soup?'],
      [
        'Chodzi o jeden ząb – «речь об одном зубе». А Шарлотка услышала został tylko jeden ząb: «остался только один».',
        'Chodzi o jeden ząb: it’s about one tooth. What Szarlotka heard was został tylko jeden ząb: only one tooth is left.',
      ]
    ),
    scene(
      'Co Szarlotka chce powiedzieć na końcu?',
      {
        lines: [
          [
            'karolina',
            'Panie Rudku, bardzo pana przepraszam. Zaraz powiem wszystkim, że to nieporozumienie i że nigdzie się pan nie wybiera.',
          ],
          [
            'rudek',
            'Proszę chwilę poczekać. Pod drzwiami stoi walizka. Obok jedenaście garnków zupy. A pani Bociana śpiewa na schodach i mówi, że to dopiero wstęp.',
          ],
          ['karolina', 'Czyli co mam powiedzieć?'],
          ['rudek', 'Że wyjeżdżam. Zaraz po dentyście. Na długo.'],
          ['karolina', 'Ale przecież mówił pan, że…'],
          ['szarlotka', 'A nie mówiłam?'],
        ],
      },
      ['Że miała rację.', 'Że niczego nie mówiła.', 'Że to wszystko jej wina.'],
      0,
      [
        'Что она говорила о Рудеке с самого начала?',
        'What has she been saying about Rudek from the start?',
      ],
      [
        'A nie mówiłam? – «А я что говорила!» Так радуются своей правоте. И ведь права: выдумка стала правдой.',
        'A nie mówiłam? means “I told you so!” She’s pleased to be right. And she is: the story she made up has come true.',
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
        lines: [
          [
            'karolina',
            'Dzień dobry! Prosiłam o dwa bilety na szóstego maja, a dostałam sześć biletów na drugiego. Ktoś mnie chyba źle zrozumiał. Czy można to zmienić?',
          ],
          ['rudek', 'A te na drugiego mam anulować?'],
        ],
      },
      [
        'Sześciu biletów na drugiego maja.',
        'Dwóch biletów na szóstego maja.',
        'Dwóch biletów na drugiego maja.',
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
      ['Przed wejściem do opery.', 'Na przystanku pod operą.', 'W środku, przy kasie.'],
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
  lessons: [words, nextFriday, practice, radio, review, final],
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
