import { bi } from '../../concert/schema.ts';
import type { Words } from '../../concert/words.ts';
import {
  gap,
  group,
  lesson,
  meaning,
  scene,
  sort,
  talk,
  tiles,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';

const id = 't02u5';

/**
 * A fact and a conclusion, each in its natural orders. „To” may be left out, and the conclusion may
 * come first, in speech even with „to”: „To zjedz z nami obiad, skoro już jesteś!”
 */
const since = (facts: string[], conclusions: string[], end = '.') =>
  facts.flatMap((fact) =>
    conclusions.flatMap((then) => [
      'Skoro ' + fact + ', to ' + then + end,
      'Skoro ' + fact + ', ' + then + end,
      then[0].toLocaleUpperCase('pl') + then.slice(1) + ', skoro ' + fact + end,
      'To ' + then + ', skoro ' + fact + end,
    ])
  );

const given = lesson(
  id + 'l1',
  'grammar',
  'professor',
  ['Раз так…', 'If that’s the case…'],
  [
    'Сделай вывод из того, что уже известно: skoro…, to…',
    'Draw a conclusion from what you both know: skoro…, to…',
  ],
  [
    meaning(
      'Co znaczy „skoro idziesz do kuchni”?',
      { context: 'O, wstajesz? Skoro idziesz do kuchni, to zrób mi herbatę.' },
      'skoro',
      ['Niedługo tam pójdziesz.', 'Może tam pójdziesz.', 'Widzę, że tam idziesz.'],
      2,
      [
        'Двое целый час сидели на диване и ждали, кто сдастся первым. И вот кто-то уже на ногах.',
        'Two people spent an hour on the sofa, each waiting for the other to give in. And now somebody’s on their feet.',
      ],
      [
        'Skoro – «раз»: человек уже встал, и это видят оба. Со «скоро» оно только созвучно: «скоро» – это niedługo или zaraz.',
        'Skoro is “since”: one of them is already up, and they can both see it. With jeśli, “if”, it would only be a guess.',
      ]
    ),
    tiles(
      ['Раз уж ты здесь, пообедай с нами.', 'Now that you’re here, have lunch with us.'],
      since(
        ['już jesteś', 'jesteś', 'jesteś już'],
        ['zjedz z nami obiad', 'zjedz obiad z nami', 'z nami zjedz obiad', 'obiad zjedz z nami']
      ),
      'jest nas zjeść',
      [
        'Гость зашёл «на минутку», а тарелка для него уже на столе. «Пообедай» по-польски – это два слова.',
        'He only popped in for a minute, but there’s already a plate on the table for him. “Have lunch” is an order here, and a kind one.',
      ],
      [
        'Skoro już jesteś – «раз уж ты здесь». To во второй половине – это «то», его можно и пропустить. А вот обед пропустить не дадут.',
        'Skoro już jesteś: now that you’re here. To is the “then” that English usually skips. You can skip it in Polish too. Lunch, you can’t.',
      ]
    ),
    gap(
      'Nie smakuje ci zupa? ___ tak, to jutro gotujesz ty.',
      ['Raz', 'Skoro', 'Zanim'],
      1,
      [
        'По-русски было бы «раз так». Но польское raz – совсем другое слово.',
        'Tak stands for the whole first sentence. Now it has to become a reason.',
      ],
      [
        'Skoro tak, to… – «раз так, то…», готовое начало для вывода. Raz – это «один раз», а zanim – «прежде чем». После такого предложения суп обычно сразу становится вкуснее.',
        'Skoro tak, to… is “in that case, …”, a ready-made opening for a conclusion. Raz is “once”, and zanim is “before”. After an offer like that, most soups improve on the spot.',
      ]
    ),
    meaning(
      'Co znaczy „dogadaliśmy się”?',
      { context: 'Ja chciałam w góry, on nad morze. Dogadaliśmy się: jedziemy nad jezioro.' },
      'dogadaliśmy się',
      ['Znaleźliśmy dobry kompromis.', 'Zgadliśmy, dokąd jechać.', 'Pokłóciliśmy się o urlop.'],
      0,
      [
        'Одному – горы, другому – море. И чем всё кончилось?',
        'Mountains for one, the seaside for the other. So how did it end?',
      ],
      [
        'Dogadać się – «договориться», найти общий язык. «Догадаться» – это domyślić się. Озеро – честный компромисс: ни гор, ни моря.',
        'Dogadać się is to come to terms, while fixing a time is umówić się. The lake is a true compromise: no mountains, and no sea either.',
      ]
    ),
    tiles(
      [
        'Раз ты платишь за спортзал, тебе стоит иногда туда ходить.',
        'Since you’re paying for the gym, you should go there sometimes.',
      ],
      since(
        ['płacisz za siłownię', 'za siłownię płacisz'],
        [
          'powinieneś tam czasem chodzić',
          'powinieneś czasem tam chodzić',
          'czasem powinieneś tam chodzić',
          'powinieneś tam chodzić czasem',
          'powinieneś chodzić tam czasem',
          'powinieneś czasem chodzić tam',
          'powinieneś czasem chodzić',
          'czasem powinieneś chodzić',
          'powinieneś chodzić czasem',
        ]
      ),
      'powinien płacić siłownia',
      [
        'Абонемент куплен в январе и с тех пор ни разу не вспотел. Форма powinien зависит от того, с кем говоришь.',
        'The membership was bought in January and hasn’t broken a sweat since. “Should” never changes in English. In Polish it does.',
      ],
      [
        'Мужчине говорят powinieneś, женщине – powinnaś, а powinien – это «он должен». Спортзал не в обиде: лучшие клиенты платят и не приходят.',
        'To a man it’s powinieneś, to a woman powinnaś, while powinien is “he should”. The gym isn’t complaining: its favourite members pay and never turn up.',
      ]
    ),
    gap(
      'Zgubiłam już trzeci klucz, więc chyba ___ zamieszkać w namiocie.',
      ['powinna', 'powinienem', 'powinnam'],
      2,
      ['Кто говорит, видно уже по первому слову.', 'The very first word tells you who’s speaking.'],
      [
        'Zgubiłam – это «я», и женщина, поэтому powinnam. Мужчина сказал бы zgubiłem и powinienem, а powinna – это «она должна». В палатке хотя бы нет замка.',
        'Zgubiłam is “I”, and a woman, so it’s powinnam. A man would say zgubiłem and powinienem, while powinna is “she should”. On the bright side, a tent has no lock.',
      ]
    ),
    meaning(
      'Jakich pieniędzy nie oddał właściciel?',
      { context: 'Wyprowadziliśmy się w maju, a właściciel jeszcze nie oddał nam kaucji.' },
      'kaucji',
      [
        'Tych, które płaci się co miesiąc.',
        'Tych, które wpłaca się na początku.',
        'Tych, za które kupuje się meble.',
      ],
      1,
      [
        'Oddać – «вернуть». Что возвращают тому, кто съезжает?',
        'Oddać is to give back. What do you get back when you move out?',
      ],
      [
        'Kaucja – залог: его вносят при въезде и забирают при выезде. Плата за каждый месяц – czynsz, и вот она уже не вернётся.',
        'Kaucja is the deposit: you pay it when you move in and get it back when you move out. The monthly rent is czynsz, and that’s gone for good.',
      ]
    ),
    tiles(
      [
        'Зачем тебе зонт, раз мы на кухне?',
        'What do you need an umbrella for when we’re in the kitchen?',
      ],
      [
        'Po co ci parasol, skoro jesteśmy w kuchni?',
        'Po co ci parasol, skoro w kuchni jesteśmy?',
        'Skoro jesteśmy w kuchni, po co ci parasol?',
        'Skoro w kuchni jesteśmy, po co ci parasol?',
      ],
      'cię parasola kuchnia',
      [
        'С потолка что-то капнуло. «Зачем» по-польски – два слова.',
        'Something’s just dripped from the ceiling. “What for” comes first here, and it’s two words.',
      ],
      [
        'Skoro может стоять и во второй половине, тогда to исчезает. Кстати, пан Рудек сказал бы, что на кухне зонт нужнее всего.',
        'Skoro can start the second half too, and then there’s no to. Pan Rudek, by the way, would say that the kitchen is exactly where you need an umbrella.',
      ]
    ),
    gap(
      'Jeden pilot, dwoje dzieci. Skoro nie umiecie się ___, to wyłączam telewizor.',
      ['dogadać', 'zgadnąć', 'dogadacie'],
      0,
      [
        'Уже летят подушки. Какая форма глагола нужна после umiecie?',
        'The cushions are already flying. What does umiecie do to the next verb?',
      ],
      [
        'Umieć требует инфинитива: nie umiecie się dogadać – «не можете договориться». Zgadnąć – «угадать», и się при нём не бывает. Пульт временно переходит к папе.',
        'Umieć takes an infinitive: nie umiecie się dogadać, you can’t work it out between you. Zgadnąć is to guess, and it never takes się. Until further notice, the remote belongs to Dad.',
      ]
    ),
    tiles(
      [
        'Раз мы въезжаем в субботу, ключи мы должны получить в пятницу.',
        'Since we’re moving in on Saturday, we should get the keys on Friday.',
      ],
      since(
        [
          'wprowadzamy się w sobotę',
          'w sobotę się wprowadzamy',
          'się wprowadzamy w sobotę',
          'się w sobotę wprowadzamy',
          'w sobotę wprowadzamy się',
        ],
        [
          'klucze powinniśmy dostać w piątek',
          'powinniśmy dostać klucze w piątek',
          'w piątek powinniśmy dostać klucze',
          'w piątek powinniśmy klucze dostać',
          'w piątek klucze powinniśmy dostać',
          'powinniśmy klucze dostać w piątek',
          'powinniśmy w piątek dostać klucze',
          'powinniśmy dostać w piątek klucze',
          'klucze w piątek powinniśmy dostać',
          'klucze powinniśmy w piątek dostać',
        ]
      ),
      'wyprowadzamy powinni soboty',
      [
        'Въезжают или съезжают? Приставки w- и wy- легко спутать, коробки в обоих случаях одинаковые.',
        'Moving in or moving out? That’s w- or wy-. The boxes look the same either way.',
      ],
      [
        'Wprowadzamy się – «въезжаем», wyprowadzamy się – «съезжаем». «Мы должны» – powinniśmy, а powinni – это «они должны».',
        'Wprowadzamy się: we’re moving in. Wyprowadzamy się: we’re moving out. And “we should” is powinniśmy, while powinni is “they should”.',
      ]
    ),
  ]
);

const story = lesson(
  id + 'l2',
  'story',
  'rudek',
  ['Тетрадь Рудека', 'Rudek’s notebook'],
  [
    'Стиральная машина молчит. Кто за неё заплатит?',
    'The washing machine is silent. Who’s going to pay for it?',
  ],
  [
    scene(
      'O co się spierają?',
      {
        lines: [
          [
            'rudek',
            'Jest piąta. O piątej jem kolację. A dziś stoję w łazience swoich lokatorów. Po kolana w białym praniu.',
          ],
          [
            'karolina',
            'Bo pralka nie działa. A skoro pralka jest pana, to chyba pan powinien zapłacić za naprawę.',
          ],
          [
            'rudek',
            'Skoro działała, zanim zalali państwo moją kuchnię, to chyba państwo powinni zapłacić.',
          ],
          ['teodor', 'W umowie jest napisane, że za naprawy płaci właściciel. Strona piąta.'],
          ['rudek', 'A za szkody płacą lokatorzy. Strona szósta.'],
        ],
      },
      [
        'O to, kto powinien zrobić pranie.',
        'O to, kto powinien zapłacić za naprawę.',
        'O to, kto napisał tę umowę.',
      ],
      1,
      [
        'Сравни, что написано на странице пять и что на странице шесть.',
        'Compare what page five says with what page six says.',
      ],
      [
        'Каждый доказывает, что платить должен другой: pan powinien, państwo powinni. Договор один, а страниц в нём, как назло, больше одной.',
        'Each side says that the other one should pay: pan powinien, państwo powinni. It’s the same contract. Unfortunately, it has more than one page.',
      ]
    ),
    scene(
      'Dlaczego „po połowie” tu nie pasuje?',
      {
        lines: [
          ['dzejson', 'Po co płacić? Zaraz ją naprawię! Raz, dwa, trzy, cztery…'],
          ['karolina', 'Dzejson, ty ją naprawiasz czy podnosisz?'],
          ['dzejson', 'Skoro jest taka ciężka, to przy okazji ćwiczę!'],
          ['bociana', 'Kochani, ona dalej milczy!'],
          ['dzejson', 'To dogadajmy się: kupujemy nową i wszyscy płacimy po połowie!'],
          ['professor', 'Panie Dzejsonie, nas jest siedmioro, a połowy są tylko dwie.'],
        ],
      },
      [
        'Nowa pralka jest dla nich za droga.',
        'Dzejson nie chce za nią płacić.',
        'Połowy są dwie, a osób jest siedem.',
      ],
      2,
      ['Профессор считает вслух. Посчитай с ним.', 'The professor is counting. Count along.'],
      [
        'Po połowie – «пополам», то есть на двоих. А в ванной siedmioro – семеро. Бицепс Джейсон тренирует чаще, чем дроби.',
        'Po połowie means half each, so it takes two. In that bathroom there are seven of them: siedmioro. Dzejson trains his biceps more often than his fractions.',
      ]
    ),
    scene(
      'Dlaczego pralka nie działała?',
      {
        lines: [
          [
            'professor',
            'Przepraszam, a co właściwie się zepsuło? Pani Szarlotko, chciała pani coś powiedzieć. Proszę.',
          ],
          [
            'szarlotka',
            'Nic się nie zepsuło! Zawór jest zakręcony! Od tamtego poniedziałku! A pokrętło mam w kieszeni!',
          ],
          ['karolina', 'Szarlotko! Dlaczego nic nie mówiłaś?!'],
          [
            'szarlotka',
            'Mówiłam! Cztery razy! A ty zawsze: „Nie teraz, Szarlotko!” Więc czekałam. I napisałam wszystko w segregatorze, na stronie siedemnastej!',
          ],
          ['teodor', 'Ktoś czyta mój segregator…'],
          ['professor', 'Ciekawy dom. Wszystko słychać, a nikt nie słucha.'],
        ],
      },
      ['Nie miała wody.', 'Dzejson ją zepsuł.', 'Była za stara.'],
      0,
      ['Что течёт через вентиль, когда он закрыт?', 'What comes through a valve when it’s closed?'],
      [
        'Zawór jest zakręcony – «вентиль закрыт»: воды нет, вот машина и не стирает. Шарлотка знала это целый месяц и честно ждала, когда наступит teraz.',
        'Zawór jest zakręcony: the valve is closed, and without water the machine won’t wash. Szarlotka has known for a month. She was only waiting for teraz to arrive.',
      ]
    ),
    scene(
      'Czym był „śnieg” w łazience?',
      {
        lines: [
          ['szarlotka', 'Już odkręcam! Proszę posłuchać! Mruczy jak pan Rudek!'],
          [
            'karolina',
            'Działa! Czyli nikt nie musi płacić. Tylko że pan przez cały miesiąc zapisywał w zeszycie nasze szkody…',
          ],
          [
            'rudek',
            'Jakie szkody? Zapisywałem pogodę. „Poniedziałek: w kuchni deszcz. Piątek: w piwnicy lato, na górze zima.”',
          ],
          ['bociana', '„Środa: w nocy burza.” Och, to o mnie!'],
          ['rudek', '„Sobota: w łazience śnieg.”'],
        ],
      },
      ['Proszkiem do prania.', 'Białym praniem.', 'Zimną wodą.'],
      1,
      [
        'Вспомни, в чём Рудек стоит по колено.',
        'Remember what Rudek is standing in, up to his knees.',
      ],
      [
        'Снег – это гора белого белья. Рудек записывал не убытки, а погоду в доме: дождь на кухне, лето в подвале у котла и грозу по имени Бочана.',
        'The snow is the mountain of white laundry. Rudek wasn’t adding up the damage. He was keeping a weather diary of the house: rain in the kitchen, summer by the boiler and a storm called Bociana.',
      ]
    ),
    scene(
      'Co pan Rudek naprawdę chce powiedzieć?',
      {
        lines: [
          ['karolina', 'To znaczy, że odda nam pan kaucję?'],
          ['rudek', 'Nie.'],
          ['karolina', 'Dlaczego?!'],
          [
            'rudek',
            'Kaucję oddaje się, kiedy ktoś się wyprowadza. Skoro zostajecie, to po co wam kaucja?',
          ],
          ['szarlotka', 'Cicho! Coś kapie!'],
          ['rudek', 'Zapiszę. „Niedziela: słonecznie. W kuchni możliwe opady.”'],
        ],
      },
      ['Nie ma już ich pieniędzy.', 'Chce, żeby się wyprowadzili.', 'Cieszy się, że zostają.'],
      2,
      [
        'Залог возвращают тем, кто уезжает. А эти?',
        'A deposit goes back to people who leave. And what are these people doing?',
      ],
      [
        'До сих пор он говорил только państwo, а тут вдруг zostajecie и wam – дружеское «вы, ребята». На языке Рудека это объятия.',
        'Until now it was always państwo. Suddenly he says zostajecie and wam, the way you’d talk to friends. Coming from Rudek, that’s a hug.',
      ]
    ),
  ],
  { once: true }
);

const practice = lesson(
  id + 'l3',
  'grammar',
  'teodor',
  ['Пополам', 'Half and half'],
  ['Поспорь о деньгах и не поссорься.', 'Argue about money and stay friends.'],
  [
    tiles(
      [
        'Раз мы заблудились вместе, давай заплатим за бензин пополам.',
        'Since we got lost together, let’s go halves on the petrol.',
      ],
      since(
        ['razem zabłądziliśmy', 'zabłądziliśmy razem'],
        [
          'zapłaćmy za benzynę po połowie',
          'zapłaćmy po połowie za benzynę',
          'za benzynę zapłaćmy po połowie',
          'po połowie zapłaćmy za benzynę',
        ]
      ),
      'połowę benzyna zabłądzić',
      [
        'Навигатор замолчал ещё под Радомом. «Пополам» – это po и местный падеж.',
        'The satnav gave up somewhere near Radom. Mind what happens to “half” after po.',
      ],
      [
        'Zapłaćmy po połowie – каждый платит свою половину. За что? – za benzynę. Кто держал карту, лучше не вспоминать.',
        'Zapłaćmy po połowie: let’s pay half each. You pay za something: za benzynę. Who was holding the map is a question best left alone.',
      ]
    ),
    gap(
      'Skoro kurtka ma dziurę, to ___ być tańsza.',
      ['powinien', 'powinna', 'powinno'],
      1,
      ['Кто должен быть дешевле: он, она или оно?', 'What should be cheaper? Look at how it ends.'],
      [
        'Kurtka powinna, płaszcz powinien, futro powinno. А у джинсов всё наоборот: больше дыр – выше цена.',
        'Kurtka powinna, płaszcz powinien, futro powinno: “should” agrees with the thing. Jeans are the exception, but only at the till: the more holes, the higher the price.',
      ]
    ),
    scene(
      'Dlaczego Natalia nie chce płacić?',
      {
        context:
          'Dzień dobry! Okno w kuchni się nie zamyka i od wczoraj mieszka z nami gołąb. Na zdjęciach z pierwszego dnia widać, że już wtedy było zepsute. Skoro tak, to chyba nie powinniśmy płacić za naprawę. Natalia',
      },
      ['Okno nie zamykało się od początku.', 'Okno zepsuł gołąb.', 'Okno jest już bardzo stare.'],
      0,
      ['Что видно на фотографиях из первого дня?', 'What do the photos from the first day show?'],
      [
        'Już wtedy – «уже тогда», в первый же день. Значит, платить должен хозяин. А голубь ни при чём: он просто увидел открытое окно и свой шанс.',
        'Już wtedy: even back then, on day one. So the bill is for the landlord. The pigeon is innocent. It simply saw an opening.',
      ]
    ),
    tiles(
      [
        'Раз холодильник на гарантии, ремонт должен быть бесплатным.',
        'Since the fridge is under guarantee, the repair should be free.',
      ],
      since(['lodówka jest na gwarancji'], ['naprawa powinna być za darmo']),
      'powinien gwarancję lodówkę',
      ['По-русски ремонт – «он». А naprawa?', 'Naprawa ends in -a, and “should” has noticed.'],
      [
        'Naprawa – «она»: powinna być. Za darmo – «бесплатно». Обычно холодильник честно ждёт, пока гарантия закончится, и ломается на следующее утро.',
        'Naprawa is feminine: powinna być. Za darmo is “for free”. Most fridges wait politely for the guarantee to run out and break down the next morning.',
      ]
    ),
    gap(
      'Wynajmujemy mieszkanie z kolegą. Czynsz i rachunki płacimy po ___, ale z lodówki znika tylko moja połowa.',
      ['połowa', 'połowę', 'połowie'],
      2,
      [
        'Po здесь просит того же падежа, что в po obiedzie.',
        'Here po takes the same case as in po obiedzie.',
      ],
      [
        'Po połowie – «пополам», местный падеж. Czynsz – плата за квартиру, а wynajmować – и «снимать», и «сдавать». О сыре в договоре, к сожалению, ни слова.',
        'Po połowie: half and half, in the locative. Czynsz is the rent, and you pay it without za: płacić czynsz. Sadly, the contract says nothing about cheese.',
      ]
    ),
    tiles(
      [
        'Раз мои ботинки съел ваш пёс, заплатить за новые, наверное, должны вы.',
        'Since it was your dog that ate my shoes, I think you should pay for new ones.',
      ],
      [
        ...since(
          [
            'to pana pies zjadł moje buty',
            'moje buty zjadł pana pies',
            'pana pies zjadł moje buty',
          ],
          [
            'chyba pan powinien zapłacić za nowe',
            'chyba pan powinien za nowe zapłacić',
            'chyba pan za nowe powinien zapłacić',
            'pan chyba powinien zapłacić za nowe',
            'chyba powinien pan zapłacić za nowe',
            'chyba powinien zapłacić pan za nowe',
            'chyba powinien zapłacić za nowe pan',
            'powinien chyba pan zapłacić za nowe',
            'powinien pan chyba zapłacić za nowe',
            'pan powinien chyba zapłacić za nowe',
            'chyba powinien pan za nowe zapłacić',
            'za nowe chyba pan powinien zapłacić',
            'za nowe pan chyba powinien zapłacić',
            'za nowe chyba powinien pan zapłacić',
            'za nowe chyba powinien zapłacić pan',
            'za nowe powinien chyba zapłacić pan',
            'za nowe powinien pan chyba zapłacić',
            'chyba za nowe pan powinien zapłacić',
            'chyba za nowe powinien zapłacić pan',
            'zapłacić za nowe chyba powinien pan',
            'zapłacić za nowe powinien chyba pan',
            'zapłacić za nowe chyba pan powinien',
          ]
        ),
        // „To pan powinien”, it’s you who should. There are only two tiles with „to”.
        ...since(
          ['moje buty zjadł pana pies', 'pana pies zjadł moje buty'],
          ['chyba to pan powinien zapłacić za nowe', 'za nowe chyba to pan powinien zapłacić']
        ),
        'Skoro to pana pies zjadł moje buty, chyba to pan powinien zapłacić za nowe.',
        'Chyba to pan powinien zapłacić za nowe, skoro to pana pies zjadł moje buty.',
      ],
      'powinni psa butów',
      [
        'Улики: один шнурок и очень довольная морда. «Вы» здесь – один человек, поэтому глагол как для «он».',
        'The evidence: one shoelace and a very happy face. Pan is “you”, but the verb treats him as “he”.',
      ],
      [
        'Pan powinien zapłacić: глагол как для «он», за ним инфинитив. Chyba – «наверное» – смягчает претензию. Пёс особенно рекомендует левый.',
        'Pan powinien zapłacić: the “he” form, and then an infinitive. Chyba takes the sting out of the claim. The dog particularly recommends the left one.',
      ]
    ),
    sort(
      [
        ...since(
          ['ty płacisz', 'płacisz ty'],
          ['ja zamawiam deser', 'deser zamawiam ja', 'ja deser zamawiam', 'deser ja zamawiam']
        ),
        ...since(
          ['ja zamawiam deser', 'deser zamawiam ja', 'ja deser zamawiam', 'deser ja zamawiam'],
          ['ty płacisz', 'płacisz ty']
        ),
        'Skoro to ty płacisz, ja zamawiam deser.',
        'Skoro to ty płacisz, deser zamawiam ja.',
        'Ja zamawiam deser, skoro to ty płacisz.',
        'Deser zamawiam ja, skoro to ty płacisz.',
        'Skoro to ja zamawiam deser, ty płacisz.',
        'Skoro to ja zamawiam deser, płacisz ty.',
        'Ty płacisz, skoro to ja zamawiam deser.',
        'Płacisz ty, skoro to ja zamawiam deser.',
      ],
      [
        'Сначала факт со skoro, потом вывод с to.',
        'First the fact with skoro, then the conclusion with to.',
      ],
      [
        'Ty и ja здесь нужны: один платит, другой заказывает. Можно и наоборот: skoro ja zamawiam deser, to ty płacisz. Логика та же, наглости больше.',
        'Ty and ja stay in, because one pays and the other one orders. It works the other way round too: skoro ja zamawiam deser, to ty płacisz. Same logic, more cheek.',
      ]
    ),
    tiles(
      [
        'Раз я ем суп, а ты омара, пополам мы не платим.',
        'Since I’m having soup and you’re having lobster, we’re not going halves.',
      ],
      since(
        ['ja jem zupę, a ty homara', 'jem zupę, a ty homara', 'zupę jem ja, a homara ty'],
        ['nie płacimy po połowie', 'po połowie nie płacimy']
      ),
      'zupa homar połowę',
      [
        'Принесли общий счёт. И суп, и омар стоят в одном падеже.',
        'One bill for the two of you. In Polish grammar a lobster counts as alive, even on a plate.',
      ],
      [
        'Jem zupę, jesz homara: винительный падеж, а живое склоняется как живое даже на тарелке. Платить пополам обычно предлагает тот, кто с омаром.',
        'Jem zupę, jesz homara: both are accusative, and living things keep their own ending even when served with lemon. Going halves is usually suggested by the one with the lobster.',
      ]
    ),
    scene(
      'Dlaczego Dzejson zaprasza Karolinę?',
      {
        lines: [
          ['karolina', 'Dzejson, pan Rudek nie oddał nam kaucji!'],
          ['dzejson', 'Nie oddał wam kolacji? To chodźcie do mnie, mam kurczaka z ryżem!'],
        ],
      },
      [
        'Chce jej pożyczyć pieniądze.',
        'Myśli, że Karolina jest głodna.',
        'Wie, że Karolina szuka mieszkania.',
      ],
      1,
      ['Произнеси вслух: kaucji, kolacji.', 'Say them aloud: kaucji, kolacji.'],
      [
        'Kaucja – залог, kolacja – ужин. Джейсон ослышался, но в чём-то прав: залогом сыт не будешь.',
        'Kaucja is a deposit, kolacja is dinner. Dzejson misheard, but he has a point: you can’t eat a deposit.',
      ]
    ),
    tiles(
      [
        'Раз ты не понимаешь договор, не подписывай его.',
        'Since you don’t understand the contract, don’t sign it.',
      ],
      [
        ...since(
          ['nie rozumiesz umowy', 'umowy nie rozumiesz'],
          ['jej nie podpisuj', 'nie podpisuj jej', 'nie podpisuj']
        ),
        ...since(
          ['jej nie rozumiesz', 'nie rozumiesz jej', 'nie rozumiesz'],
          ['nie podpisuj umowy', 'umowy nie podpisuj']
        ),
      ],
      'umowę ją go',
      [
        'Договор по-русски – «он», а umowa? И что делает с ней nie?',
        'Umowa is a “she”, in the second half too. And watch what nie does to her.',
      ],
      [
        'После nie – родительный падеж: nie rozumiesz umowy, jej nie podpisuj. Страницу шесть, как мы знаем, стоит прочесть дважды.',
        'Nie calls for the genitive: nie rozumiesz umowy, jej nie podpisuj. And as we now know, page six is worth reading twice.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Язык объявлений', 'Reading between the lines'],
  [
    'Каролина даёт урок языка, на котором сдают квартиры.',
    'Karolina teaches the language of flat ads.',
  ],
  [
    scene(
      'Co znaczy „przytulne” w ogłoszeniu?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina i kurs języków obcych. Dziś bardzo trudny język: ogłoszenia mieszkaniowe.',
          ],
          [
            'karolina',
            'Lekcja pierwsza. Skoro mieszkanie jest „przytulne”, to znaczy, że jest małe. Bardzo małe.',
          ],
        ],
      },
      ['W środku jest mało miejsca.', 'W środku jest ciepło.', 'W środku jest cicho.'],
      0,
      [
        'В словаре одно значение, у Каролины другое. Верь Каролине.',
        'The dictionary says one thing and Karolina says another. Trust Karolina.',
      ],
      [
        'Przytulne – «уютная». В объявлениях это значит, что до холодильника можно дотянуться, не вставая с кровати.',
        'Przytulne is “cosy”. In a flat ad it means that you can reach the fridge without getting out of bed.',
      ]
    ),
    scene(
      'Co jest naprawdę blisko mieszkania?',
      {
        lines: [
          ['teodor', 'A „blisko centrum”? Zmierzyłem. Jedenaście kilometrów!'],
          [
            'karolina',
            'To proste. Skoro pod domem jest przystanek, to jest blisko. Blisko autobusu do centrum.',
          ],
        ],
      },
      ['Centrum miasta.', 'Biuro Teodora.', 'Przystanek autobusowy.'],
      2,
      [
        'Что, по словам Каролины, есть прямо у дома?',
        'What does Karolina say is right outside the house?',
      ],
      [
        'До центра одиннадцать километров, зато остановка под окном. После blisko – родительный падеж: blisko centrum, blisko autobusu.',
        'The centre is eleven kilometres away, but the bus stop is right outside. Blisko takes the genitive: blisko centrum, blisko autobusu.',
      ]
    ),
    scene(
      'Co się stało z krzesłem?',
      {
        lines: [
          [
            'dzejson',
            'Siema, tu Dzejson! Było napisane „umeblowane”, a w środku stało jedno krzesło!',
          ],
          ['karolina', 'Skoro było krzesło, to było umeblowane.'],
          ['dzejson', 'Usiadłem na nim. Teraz już nie jest.'],
        ],
      },
      ['Dzejson je kupił.', 'Połamało się pod Dzejsonem.', 'Właściciel je zabrał.'],
      1,
      ['Джейсон – кабан. И он сел.', 'Dzejson is a wild boar. And he sat down.'],
      [
        'Umeblowane – «с мебелью». Вся мебель состояла из одного стула, и Джейсон на него сел. Поэтому teraz już nie jest – «теперь уже нет».',
        'Umeblowane is “furnished”. All the furniture was one chair, and Dzejson sat on it. So teraz już nie jest: not any more.',
      ]
    ),
    scene(
      'Dlaczego Bociana nie dostała mieszkania?',
      {
        lines: [
          [
            'bociana',
            'Szukali „spokojnej osoby”, więc zadzwoniłam. Zaśpiewałam im tylko „dzień dobry”.',
          ],
          ['karolina', 'I co?'],
          ['bociana', 'Rozłączyli się! Skoro nie lubią opery, to nie powinni mieć telefonu!'],
        ],
      },
      ['Była dla nich za głośna.', 'Zadzwoniła za późno.', 'Nie miała pieniędzy na kaucję.'],
      0,
      [
        'Кого искали хозяева и как Бочана поздоровалась?',
        'What sort of person were they looking for, and how did Bociana say hello?',
      ],
      [
        'Искали spokojną osobę, а услышали арию «Добрый день». Rozłączyć się – «положить трубку», и сделали это быстро.',
        'They wanted a spokojna osoba, somebody quiet, and got an aria called “Good morning”. Rozłączyć się is to hang up, and they were quick about it.',
      ]
    ),
    scene(
      'Co profesor mówi o swoim domu?',
      {
        lines: [
          ['professor', 'A co znaczy „mieszkanie z potencjałem”? Bardzo ładne wyrażenie.'],
          ['karolina', 'To znaczy, że jest stare i nic w nim nie działa.'],
          ['professor', 'Ach tak. W takim razie cały nasz dom ma ogromny potencjał.'],
        ],
      },
      [
        'Że można go drogo sprzedać.',
        'Że jest nowy i wygodny.',
        'Że wiele rzeczy się w nim psuje.',
      ],
      2,
      [
        'Каролина только что перевела слово potencjał. Подставь её перевод.',
        'Karolina has just translated potencjał. Put her translation into his sentence.',
      ],
      [
        'Z potencjałem в объявлениях значит «нужен ремонт». Профессор сделал из этого вывод: w takim razie – «в таком случае». Увы, логичный.',
        'In a flat ad, z potencjałem means that it needs work. W takim razie, “in that case”, the professor draws his conclusion. Sadly, it’s a logical one.',
      ]
    ),
    scene(
      'Czego naprawdę chce pan Rudek?',
      {
        lines: [
          [
            'rudek',
            'Moje ogłoszenie. „Wynajmę piwnicę. Ciemno, cicho, jeden fotel. Nie dzwonić przed dwunastą. Po dwunastej też nie.”',
          ],
          ['karolina', 'Panie Rudku, przecież nikt nie zadzwoni!'],
          ['rudek', 'Skoro nikt nie zadzwoni, to ogłoszenie jest dobre.'],
        ],
      },
      ['Nowego lokatora.', 'Ciszy i spokoju.', 'Większego mieszkania.'],
      1,
      [
        'Когда ему можно звонить? Прочти обе фразы о двенадцати.',
        'When are you allowed to ring him? Look at both sentences about twelve o’clock.',
      ],
      [
        'До двенадцати не звонить, после двенадцати тоже. Идеальное объявление для того, кому нужен święty spokój – чтобы его просто оставили в покое.',
        'No calls before twelve, and none after. It’s the perfect ad for somebody who wants święty spokój: simply to be left in peace.',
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
  'bociana',
  ['Итог темы', 'The whole topic'],
  ['Выражения всех пяти разделов вместе.', 'Expressions from all five units together.'],
  [
    tiles(
      [
        'Прежде чем вернуть нам залог, хозяин пересчитает все дырки в стенах.',
        'Before the landlord gives us our deposit back, he’ll count all the holes in the walls.',
      ],
      [
        'Zanim właściciel odda nam kaucję, policzy wszystkie dziury w ścianach.',
        'Zanim właściciel nam odda kaucję, policzy wszystkie dziury w ścianach.',
        'Zanim nam właściciel odda kaucję, policzy wszystkie dziury w ścianach.',
        'Zanim właściciel nam kaucję odda, policzy wszystkie dziury w ścianach.',
        'Zanim właściciel odda kaucję, policzy nam wszystkie dziury w ścianach.',
        'Zanim właściciel odda nam kaucję, policzy w ścianach wszystkie dziury.',
        'Zanim właściciel odda nam kaucję, wszystkie dziury w ścianach policzy.',
        'Zanim odda nam kaucję, właściciel policzy wszystkie dziury w ścianach.',
        'Zanim nam odda kaucję, właściciel policzy wszystkie dziury w ścianach.',
        'Zanim odda nam kaucję, właściciel policzy w ścianach wszystkie dziury.',
        'Zanim odda nam kaucję, właściciel wszystkie dziury w ścianach policzy.',
        'Właściciel policzy wszystkie dziury w ścianach, zanim odda nam kaucję.',
        'Właściciel policzy wszystkie dziury w ścianach, zanim nam odda kaucję.',
        'Właściciel policzy w ścianach wszystkie dziury, zanim odda nam kaucję.',
        'Właściciel wszystkie dziury w ścianach policzy, zanim odda nam kaucję.',
        'Właściciel, zanim odda nam kaucję, policzy wszystkie dziury w ścianach.',
        'Właściciel, zanim nam odda kaucję, policzy wszystkie dziury w ścianach.',
        'Wszystkie dziury w ścianach właściciel policzy, zanim odda nam kaucję.',
        'Wszystkie dziury w ścianach policzy właściciel, zanim odda nam kaucję.',
      ],
      'oddać kaucji ściany',
      [
        'По-русски «прежде чем вернуть», а после zanim инфинитива не бывает.',
        'Zanim wants a verb with a person in it, not an infinitive.',
      ],
      [
        'Zanim odda: после zanim нужна личная форма. Хозяин квартиры – właściciel, а gospodarz зовёт гостей. Народная мудрость: мелкие дырки замазывают белой зубной пастой.',
        'Zanim takes a verb with an ending: zanim odda. Oddać kaucję is to give back a deposit. Tenants’ folk wisdom: white toothpaste fills small holes.',
      ]
    ),
    gap(
      'Kran przestał ___ i zaczął śpiewać. Skoro tak, to dzwonię nie po hydraulika, tylko po stroiciela.',
      ['kapnąć', 'kapie', 'kapać'],
      2,
      [
        'Прекратить можно только то, что длилось. Одна капля не в счёт.',
        'You can only stop something that was going on. A single drop doesn’t count.',
      ],
      [
        'После przestać – несовершенный вид: przestał kapać. Kapnąć – «капнуть» один раз. Stroiciel настраивает рояли, а теперь, похоже, и краны.',
        'After przestać it’s always the imperfective: przestał kapać. Kapnąć is one single drip. A stroiciel tunes pianos and now, it seems, taps.',
      ]
    ),
    tiles(
      [
        'Раз интернет перестал работать, нам стоит наконец поговорить.',
        'Since the internet’s stopped working, we should finally have a talk.',
      ],
      since(
        ['internet przestał działać', 'przestał działać internet'],
        [
          'powinniśmy wreszcie porozmawiać',
          'wreszcie powinniśmy porozmawiać',
          'powinniśmy porozmawiać wreszcie',
        ]
      ),
      'powinni przestać działa',
      [
        'Вся семья впервые за неделю подняла глаза от экранов. Кому стоит поговорить? «Нам».',
        'The whole family has looked up from their screens for the first time this week. Who should talk? “We” should.',
      ],
      [
        'Przestał działać – «перестал работать», powinniśmy – «нам стоит». Через час интернет починят, так что говорите быстрее.',
        'Przestał działać: it’s stopped working. Powinniśmy: we should. It’ll be back in an hour, so talk fast.',
      ]
    ),
    scene(
      'O co chodzi Piotrowi?',
      {
        context:
          'Sąsiedzi! Umawialiśmy się, że odśnieżamy na zmianę, i dziś moja kolej. Niestety śnieg leży przed domem, a ja w łóżku z gorączką. Kto się ze mną zamieni? Skoro i tak leżę, to mogę w zamian popilnować waszych kotów. One też głównie leżą. Piotr z parteru',
      },
      [
        'Żeby ktoś odśnieżył za niego.',
        'Żeby ktoś popilnował jego kota.',
        'Żeby ktoś zadzwonił po lekarza.',
      ],
      0,
      [
        'Чья сегодня очередь и почему это проблема?',
        'Whose turn is it today, and why is that a problem?',
      ],
      [
        'Zamienić się – «поменяться»: сегодня снег убирает кто-то другой, а Пётр – в другой раз. Котов он предлагает взять на себя, занятие у них одно и то же.',
        'Zamienić się is to swap: somebody else clears the snow today, and Piotr does it another time. The cats are his side of the deal. They all have the same hobby.',
      ]
    ),
    translate(
      [
        'Раз сегодня моя очередь, посуду мою я.',
        'Since it’s my turn today, I’ll do the washing-up.',
      ],
      [
        ...since(
          [
            'dziś moja kolej',
            'dzisiaj moja kolej',
            'dziś jest moja kolej',
            'dzisiaj jest moja kolej',
            'dziś kolej na mnie',
            'dzisiaj kolej na mnie',
          ],
          [
            'ja zmywam',
            'zmywam ja',
            'zmywam',
            'ja pozmywam',
            'pozmywam ja',
            'pozmywam',
            'ja zmywam naczynia',
            'naczynia zmywam ja',
            'zmywam naczynia',
            'ja myję naczynia',
            'naczynia myję ja',
            'myję naczynia',
            'ja umyję naczynia',
            'naczynia umyję ja',
            'umyję naczynia',
            'ja pozmywam naczynia',
            'naczynia pozmywam ja',
            'pozmywam naczynia',
            'ja zmyję naczynia',
            'naczynia zmyję ja',
            'zmyję naczynia',
            'ja będę zmywać',
            'ja będę zmywał',
            'ja będę zmywała',
            'ja będę zmywać naczynia',
            'ja będę myć naczynia',
          ],
          ''
        ),
        // Without skoro, and just as Polish.
        ...['Dziś', 'Dzisiaj', 'Dziś jest', 'Dzisiaj jest'].flatMap((today) => [
          today + ' moja kolej, więc ja zmywam',
          today + ' moja kolej, więc zmywam',
          today + ' moja kolej, więc ja pozmywam',
          today + ' moja kolej, więc ja zmywam naczynia',
          today + ' moja kolej, więc ja myję naczynia',
          today + ' moja kolej, więc ja umyję naczynia',
          today + ' moja kolej, więc naczynia zmywam ja',
        ]),
      ],
      [
        'Очередь что-то делать и очередь в магазине – разные слова.',
        'In Polish, “turn” and “queue” are nearly the same word. You need the shorter one.',
      ],
      [
        'Skoro dziś moja kolej, to ja zmywam. Kolejka стоит в магазине, а kolej, к сожалению, приходит сама. Zmywać – «мыть посуду» одним словом.',
        'Skoro dziś moja kolej, to ja zmywam. A kolejka is a queue, and kolej is your turn. Zmywać is “to do the washing-up” in one word.',
      ]
    ),
    tiles(
      [
        'Мы договаривались, что за электричество платим пополам, но о сауне никто не говорил.',
        'We agreed to go halves on the electricity, but nobody said anything about a sauna.',
      ],
      [
        'za prąd płacimy po połowie',
        'płacimy za prąd po połowie',
        'płacimy po połowie za prąd',
        'po połowie płacimy za prąd',
        'za prąd po połowie płacimy',
      ].flatMap((deal) =>
        [
          'o saunie nikt nie mówił',
          'nikt nie mówił o saunie',
          'nikt o saunie nie mówił',
          'o saunie nie mówił nikt',
        ].map((but) => 'Umawialiśmy się, że ' + deal + ', ale ' + but + '.')
      ),
      'prądu saunę połowa',
      [
        'Счётчик крутится, как вентилятор. Сначала напомни, о чём был уговор.',
        'The meter’s spinning like a fan. Start with what the two of you agreed.',
      ],
      [
        'Umawialiśmy się, że… напоминает об уговоре и никого не обвиняет. Płacić za co? – za prąd, mówić o czym? – o saunie. Обсудить это можно прямо там.',
        'Umawialiśmy się, że… brings up the deal without blaming anybody. You pay za prąd, and you talk o saunie. You can also talk in it.',
      ]
    ),
    scene(
      'O co prosi pan Rudek?',
      {
        listen:
          'Pani Karolino, pani muzykę słychać w całym domu. Skoro tak, to czy mogłaby pani puścić coś ładniejszego?',
        actor: 'rudek',
      },
      ['O ciszę.', 'O inną muzykę.', 'O głośniejszą muzykę.'],
      1,
      [
        'Вслушайся в самое последнее слово. Это точно ciszej?',
        'Listen to the very last word. Is it really ciszej?',
      ],
      [
        'Ждёшь ciszej, а он просит coś ładniejszego – «что-нибудь покрасивее». Раз уж слушает весь дом, пусть будет что послушать.',
        'You expect ciszej, but he asks for coś ładniejszego, “something nicer”. If the whole house has to listen, it might as well enjoy it.',
      ]
    ),
    tiles(
      [
        'Мы с соседом договорились: он перестал сверлить, а я – петь.',
        'I’ve worked it out with the neighbour: he’s stopped drilling, and I’ve stopped singing.',
      ],
      ['Dogadałam się z sąsiadem', 'Z sąsiadem się dogadałam', 'Z sąsiadem dogadałam się'].flatMap(
        (start) =>
          [
            'on przestał wiercić, a ja przestałam śpiewać',
            'on przestał wiercić, a ja śpiewać',
            'przestał wiercić, a ja przestałam śpiewać',
            'przestał wiercić, a ja śpiewać',
            'on przestał wiercić, ja przestałam śpiewać',
            'on przestał wiercić, ja śpiewać',
            'ja przestałam śpiewać, a on przestał wiercić',
            'ja przestałam śpiewać, a on wiercić',
            'ja przestałam śpiewać, on przestał wiercić',
            'ja przestałam śpiewać, on wiercić',
            'przestałam śpiewać, a on przestał wiercić',
            'przestałam śpiewać, a on wiercić',
          ].map((deal) => start + ': ' + deal + '.')
      ),
      'przestałem sąsiada śpiewam',
      [
        'Первая плитка выдаёт, кто говорит: он или она.',
        'The first tile gives away who’s speaking, a man or a woman.',
      ],
      [
        'Dogadać się z kim? – z sąsiadem, творительный падеж. После przestać – несовершенный вид: wiercić, śpiewać. Соседи снизу уже вынули беруши.',
        'Dogadać się takes z and the instrumental: z sąsiadem. After przestać come imperfective verbs: wiercić, śpiewać. The people downstairs have taken out their earplugs.',
      ]
    ),
    write(
      [
        'В ванной капает с потолка, а сантехник придёт только вечером. О чём попросить соседку сверху? Напиши ей записку.',
        'Your bathroom ceiling is dripping, and the plumber can’t come until this evening. What should the woman upstairs do until then? Write her a note.',
      ],
      'Dzień dobry! Z sufitu w mojej łazience cieknie woda, a hydraulik przyjdzie dopiero wieczorem. Czy mogłaby Pani do tego czasu nie brać prysznica? Dziękuję!',
      'Write a polite note to the neighbour upstairs, a woman: water is coming through the bathroom ceiling, and until the plumber comes this evening she should do something that helps, such as turn her water off or skip her shower. Mentioning the plumber is optional.',
      [
        'Сначала факт о своём потолке, потом вежливая просьба.',
        'First a fact about your ceiling, then a polite request.',
      ],
      [
        'Факт: cieknie z sufitu. Просьба: czy mogłaby Pani nie brać prysznica? В записке Pani пишут с большой буквы, а «только вечером» – это dopiero wieczorem. Один душ на две квартиры – это уж слишком по-соседски.',
        'The fact: cieknie z sufitu. The request: czy mogłaby Pani nie brać prysznica? In a note, Pani takes a capital letter, and “not until this evening” is dopiero wieczorem. One shower for two flats is a bit too neighbourly.',
      ]
    ),
    tiles(
      [
        'Раз я могу объясниться по-польски с сантехником, я договорюсь с кем угодно.',
        'If I can make myself understood to a plumber in Polish, I’ll get along with anybody.',
      ],
      [
        'umiem się dogadać po polsku z hydraulikiem',
        'umiem się po polsku dogadać z hydraulikiem',
        'umiem dogadać się po polsku z hydraulikiem',
        'umiem się dogadać z hydraulikiem po polsku',
        'umiem dogadać się z hydraulikiem po polsku',
        'umiem po polsku dogadać się z hydraulikiem',
        'umiem po polsku się dogadać z hydraulikiem',
        'umiem po polsku z hydraulikiem się dogadać',
        'umiem się z hydraulikiem dogadać po polsku',
        'umiem się z hydraulikiem po polsku dogadać',
        'umiem się po polsku z hydraulikiem dogadać',
        'umiem z hydraulikiem dogadać się po polsku',
        'umiem z hydraulikiem się dogadać po polsku',
        'po polsku umiem się dogadać z hydraulikiem',
        'po polsku umiem dogadać się z hydraulikiem',
        'po polsku z hydraulikiem umiem się dogadać',
        'z hydraulikiem umiem się dogadać po polsku',
        'z hydraulikiem umiem dogadać się po polsku',
        'się umiem dogadać po polsku z hydraulikiem',
      ].flatMap((plumber) => [
        ...since(
          [plumber],
          ['dogadam się z każdym', 'z każdym się dogadam', 'z każdym dogadam się']
        ),
        // Się leans on the word before it, so here it cannot do without „to”.
        'Skoro ' + plumber + ', to się dogadam z każdym.',
        'Skoro ' + plumber + ', to się z każdym dogadam.',
        'To się dogadam z każdym, skoro ' + plumber + '.',
        'To się z każdym dogadam, skoro ' + plumber + '.',
      ]),
      'każdego hydraulika polski',
      [
        'Dogadać się здесь работает дважды: сначала это «объясниться», потом «договориться».',
        'Dogadać się does two jobs here: first “make yourself understood”, then “get along”.',
      ],
      [
        'Dogadać się po polsku – «объясниться», пусть и с ошибками. Если понял сантехник, поймут и остальные. Тема пройдена, дом стоит, зонт пусть остаётся на кухне.',
        'Dogadać się po polsku: to get by in Polish, mistakes and all. And if the plumber understood, so will everybody else. End of topic. The house is still standing, but leave the umbrella in the kitchen.',
      ]
    ),
  ]
);

export const unit5: Unit = unit({
  id,
  title: bi('Кто платит?', 'Who pays?'),
  goal: bi(
    'Договорись с хозяином квартиры, кто платит за ремонт.',
    'Settle with your landlord who pays for a repair.'
  ),
  expressions: {
    'skoro…, to…': ['skoro'],
    powinien: [
      ...['powinien', 'powinna', 'powinno', 'powinni', 'powinny', 'powinienem', 'powinnam'],
      ...['powinieneś', 'powinnaś', 'powinniśmy', 'powinnyśmy', 'powinniście', 'powinnyście'],
    ],
    'dogadać się': [
      ...['dogadać', 'dogadam', 'dogadasz', 'dogada', 'dogadamy', 'dogadacie', 'dogadają'],
      ...['dogadaj', 'dogadajmy', 'dogadajcie', 'dogadałem', 'dogadałam', 'dogadałeś'],
      ...['dogadałaś', 'dogadał', 'dogadała', 'dogadaliśmy', 'dogadałyśmy', 'dogadaliście'],
      ...['dogadałyście', 'dogadali', 'dogadały', 'dogadywać', 'dogaduję', 'dogadujesz'],
      ...['dogaduje', 'dogadujemy', 'dogadują'],
    ],
    'po połowie': ['po połowie'],
    'oddać kaucję': ['kaucja', 'kaucję', 'kaucji', 'kaucją'],
  },
  lessons: [given, story, practice, radio, review, final],
  reserve: group(id + 'r', [
    tiles(
      [
        'Раз публика спит, мне надо петь громче.',
        'Since the audience is asleep, I should sing louder.',
      ],
      since(
        ['publiczność śpi'],
        ['powinnam śpiewać głośniej', 'powinnam głośniej śpiewać', 'głośniej powinnam śpiewać']
      ),
      'powinna głośna śpią',
      [
        'Третий ряд уже храпит. Это слова Бочаны, значит, и форма женская.',
        'The third row is snoring. These are Bociana’s words, so “I” is a woman.',
      ],
      [
        'Powinnam – «мне надо», если говорит женщина. Głośno – «громко», głośniej – «громче». Закончить пораньше Бочане в голову не пришло.',
        'Powinnam: I should, said by a woman. Głośno is “loudly”, and głośniej is “louder”. Finishing early hasn’t crossed Bociana’s mind.',
      ]
    ),
    gap(
      'Nie znam włoskiego, ale w Rzymie jakoś się ___. Chciałam jedną kawę, dostałam trzy.',
      ['dogadałam', 'dogadał', 'dogadać'],
      0,
      ['Кто говорит? Посмотри на chciałam.', 'Who’s speaking? Look at chciałam.'],
      [
        'Jakoś się dogadałam – «как-то объяснилась». Это второе значение: понять друг друга на чужом языке. Ну, почти понять.',
        'Jakoś się dogadałam: I managed to make myself understood. That’s the other meaning of dogadać się. She was only two coffees out.',
      ]
    ),
    translate(
      ['Когда вы вернёте нам залог?', 'When will you give us our deposit back?'],
      [
        'Kiedy odda nam pan kaucję',
        'Kiedy odda nam pani kaucję',
        'Kiedy pan odda nam kaucję',
        'Kiedy pani odda nam kaucję',
        'Kiedy pan nam odda kaucję',
        'Kiedy pani nam odda kaucję',
        'Kiedy nam pan odda kaucję',
        'Kiedy nam pani odda kaucję',
        'Kiedy odda pan nam kaucję',
        'Kiedy odda pani nam kaucję',
        'Kiedy oddadzą nam państwo kaucję',
        'Kiedy państwo oddadzą nam kaucję',
        'Kiedy zwróci nam pan kaucję',
        'Kiedy zwróci nam pani kaucję',
        'Kiedy pan zwróci nam kaucję',
        'Kiedy pani zwróci nam kaucję',
        'Kiedy zwrócą nam państwo kaucję',
        'Kiedy państwo zwrócą nam kaucję',
        'Kiedy pan nam zwróci kaucję',
        'Kiedy pani nam zwróci kaucję',
        'Kiedy nam pan zwróci kaucję',
        'Kiedy nam pani zwróci kaucję',
        'Kiedy państwo nam oddadzą kaucję',
        'Kiedy państwo nam zwrócą kaucję',
        'Kiedy odda nam pan naszą kaucję',
        'Kiedy odda nam pani naszą kaucję',
        'Kiedy pan odda nam naszą kaucję',
        'Kiedy pani odda nam naszą kaucję',
        'Kiedy oddasz nam kaucję',
        'Kiedy oddacie nam kaucję',
        'Kiedy nam oddasz kaucję',
        'Kiedy nam oddacie kaucję',
        'Kiedy zwrócisz nam kaucję',
        'Kiedy zwrócicie nam kaucję',
        'Kiedy nam zwrócisz kaucję',
        'Kiedy nam zwrócicie kaucję',
        'Kiedy odzyskamy kaucję',
        'Kiedy odzyskamy naszą kaucję',
        'Kiedy dostaniemy kaucję z powrotem',
        'Kiedy dostaniemy naszą kaucję z powrotem',
        'Kiedy dostaniemy z powrotem kaucję',
        'Kiedy dostaniemy z powrotem naszą kaucję',
        'Kiedy dostaniemy zwrot kaucji',
        'Kiedy otrzymamy zwrot kaucji',
      ],
      [
        'Вопрос хозяину квартиры, а он не «вы», а pan.',
        'You’re asking your landlord, so “you” is pan here.',
      ],
      [
        'Kiedy odda nam pan kaucję? К женщине – pani, а вместо odda годится и zwróci. Эту фразу лучше выучить ещё до переезда.',
        'Kiedy odda nam pan kaucję? To a woman, say pani, and zwróci is as good as odda. A phrase to learn before you need it.',
      ]
    ),
    tiles(
      [
        'Мой пёс и пылесос никогда не найдут общий язык.',
        'My dog and the vacuum cleaner will never get along.',
      ],
      [
        ...['Mój pies i odkurzacz', 'Odkurzacz i mój pies', 'Mój odkurzacz i pies'].flatMap(
          (two) => [
            two + ' nigdy się nie dogadają.',
            two + ' nigdy nie dogadają się.',
            two + ' się nigdy nie dogadają.',
            two + ' nie dogadają się nigdy.',
            two + ' się nie dogadają nigdy.',
          ]
        ),
        'Nigdy się nie dogadają mój pies i odkurzacz.',
        'Nigdy nie dogadają się mój pies i odkurzacz.',
        'Nigdy mój pies i odkurzacz się nie dogadają.',
        'Nigdy się nie dogadają odkurzacz i mój pies.',
      ],
      'dogada odkurzacza moja',
      [
        '«Найти общий язык» здесь – один глагол. И в ссоре участвуют двое.',
        '“Get along” is one verb here. And it takes two to quarrel.',
      ],
      [
        'Pies i odkurzacz – это уже «они», поэтому dogadają, а не dogada. Мирные переговоры идут каждую субботу, и каждый раз одна из сторон срывается на лай.',
        'Pies i odkurzacz makes “they”, so it’s dogadają and not dogada. Peace talks are held every Saturday, and every Saturday one side starts barking.',
      ]
    ),
    scene(
      'Dlaczego Dzejson nie umyje panu Rudkowi włosów?',
      {
        lines: [
          ['rudek', 'Dzień dobry. Pada. A parasol został w kuchni.'],
          ['dzejson', 'Spokojna głowa! Skoro pan tak zmókł, to nie muszę panu myć włosów!'],
        ],
      },
      ['Są już mokre od deszczu.', 'Pan Rudek bardzo się spieszy.', 'W salonie nie ma dziś wody.'],
      0,
      ['Какая погода и где зонт?', 'What’s the weather like, and where’s the umbrella?'],
      [
        'Zmoknąć – «промокнуть под дождём»: pan zmókł. Голову Рудеку уже вымыла погода, причём za darmo.',
        'Zmoknąć is to get wet in the rain: pan zmókł. The weather has already washed Rudek’s hair, and za darmo too.',
      ]
    ),
    translate(
      ['Вы точно договоритесь.', 'You two will work it out, I’m sure.'],
      [
        'Na pewno się dogadacie',
        'Na pewno dogadacie się',
        'Dogadacie się na pewno',
        'Na pewno się jakoś dogadacie',
        'Na pewno jakoś się dogadacie',
        'Jakoś się dogadacie',
        'Jakoś się na pewno dogadacie',
        'Wy się na pewno dogadacie',
        'Wy na pewno się dogadacie',
        'Z pewnością się dogadacie',
        'Z pewnością dogadacie się',
        'Na sto procent się dogadacie',
        'Na pewno uda się wam dogadać',
        'Na pewno uda wam się dogadać',
        'Jestem pewien, że się dogadacie',
        'Jestem pewny, że się dogadacie',
        'Jestem pewna, że się dogadacie',
        'Jestem pewien, że dogadacie się',
        'Jestem pewny, że dogadacie się',
        'Jestem pewna, że dogadacie się',
        'Dogadacie się, jestem pewien',
        'Dogadacie się, jestem pewny',
        'Dogadacie się, jestem pewna',
        'Dogadacie się, jestem tego pewien',
        'Dogadacie się, jestem tego pewny',
        'Dogadacie się, jestem tego pewna',
        'Wy dwoje na pewno się dogadacie',
        'Na pewno się porozumiecie',
        'Na pewno dojdziecie do porozumienia',
        'Na pewno znajdziecie wspólny język',
        'Państwo na pewno się dogadają',
        'Na pewno się państwo dogadają',
        'Na pewno państwo się dogadają',
      ],
      [
        'Глагол похож на «догадаться», но значит другое.',
        'It’s a verb with się, and it starts with do-.',
      ],
      [
        'Na pewno się dogadacie. Так подбадривают перед трудным разговором – например, с хозяином квартиры.',
        'Na pewno się dogadacie. You say it to cheer people up before a difficult talk, with a landlord for instance.',
      ]
    ),
    tiles(
      [
        'Мы вернули байдарку без весла, поэтому залог нам не отдали.',
        'We gave the kayak back without the paddle, so they didn’t give us our deposit back.',
      ],
      [
        'Oddaliśmy kajak bez wiosła',
        'Kajak oddaliśmy bez wiosła',
        'Oddaliśmy bez wiosła kajak',
      ].flatMap((we) =>
        [
          'nie oddali nam kaucji',
          'kaucji nam nie oddali',
          'nam nie oddali kaucji',
          'nam kaucji nie oddali',
          'kaucji nie oddali nam',
        ].map((they) => we + ', więc ' + they + '.')
      ),
      'kaucję oddać wiosło',
      [
        'Вернули «мы», не отдали «они». Глагол тот же, формы разные.',
        'We gave it back. They didn’t. It’s the same verb twice, with two different endings.',
      ],
      [
        'Oddaliśmy – «мы вернули», oddali – «они вернули». После nie – родительный падеж: nie oddali kaucji. Весло тем временем подплывает к Гданьску.',
        'Oddaliśmy: we gave back. Oddali: they gave back. After nie comes the genitive: nie oddali nam kaucji. The paddle, meanwhile, is approaching Gdańsk.',
      ]
    ),
    gap(
      'Dlaczego szepczesz, ___ jesteśmy tu sami?',
      ['zanim', 'skoro', 'żeby'],
      1,
      [
        'Вторая половина – факт, из-за которого шёпот выглядит странно.',
        'The second half is a fact, and it makes the whispering look odd.',
      ],
      [
        'Вопрос, а за ним факт: dlaczego szepczesz, skoro jesteśmy sami? Zanim – «прежде чем», żeby – «чтобы». Хотя там, где трубы разносят голоса, шептать разумно.',
        'A question, and then a fact: dlaczego szepczesz, skoro jesteśmy sami? Zanim is “before”, and żeby is “so that”. Then again, in a house with talking pipes, whispering makes sense.',
      ]
    ),
    translate(
      ['Давай заплатим пополам.', 'Let’s go halves.'],
      [
        'Zapłaćmy po połowie',
        'Płaćmy po połowie',
        'Zapłaćmy pół na pół',
        'Płaćmy pół na pół',
        'Zapłaćmy na pół',
        'Płaćmy na pół',
        'To zapłaćmy po połowie',
        'Zapłacimy po połowie',
        'Płacimy po połowie',
        'Zapłacimy pół na pół',
        'Płacimy pół na pół',
        'Płacimy na pół',
        'Może zapłacimy po połowie',
        'Może zapłacimy pół na pół',
        'Zapłaćmy każdy po połowie',
        'Płacimy każdy po połowie',
        'Zapłaćmy za to po połowie',
        'Zapłaćmy rachunek po połowie',
        'Zróbmy pół na pół',
        'Zrzućmy się po połowie',
        'Złóżmy się po połowie',
        'Rozliczmy się po połowie',
        'Podzielmy się po połowie',
        'Podzielmy się pół na pół',
        'Dzielimy się po połowie',
        'Podzielmy się kosztami po połowie',
        'Podzielmy się kosztami na pół',
        'Podzielmy się kosztami',
        'Podzielmy się rachunkiem po połowie',
        'Podzielmy się rachunkiem na pół',
        'Podzielmy się rachunkiem',
        'Dzielimy rachunek na pół',
        'Podzielmy to na pół',
        'Podzielmy to po połowie',
        'Podzielmy koszty na pół',
        'Podzielmy koszty po połowie',
        'Podzielmy rachunek na pół',
        'Podzielmy rachunek po połowie',
      ],
      [
        '«Давай» здесь прячется в окончании глагола.',
        '“Let’s” is hiding in the ending of the verb.',
      ],
      [
        'Zapłaćmy po połowie. Pół na pół и na pół значат то же самое. Говорить это лучше до десерта.',
        'Zapłaćmy po połowie. Pół na pół and na pół mean the same. Best said before the desserts arrive.',
      ]
    ),
    tiles(
      [
        'Раз спина болит у тебя уже месяц, тебе стоит сходить к врачу.',
        'Since your back’s been hurting for a month, you should see a doctor.',
      ],
      since(
        [
          'plecy bolą cię od miesiąca',
          'od miesiąca bolą cię plecy',
          'bolą cię plecy od miesiąca',
          'bolą cię od miesiąca plecy',
          'plecy cię bolą od miesiąca',
          'plecy cię od miesiąca bolą',
          'plecy od miesiąca cię bolą',
          'od miesiąca plecy cię bolą',
          'od miesiąca cię bolą plecy',
          'cię plecy bolą od miesiąca',
          'cię bolą plecy od miesiąca',
          'cię od miesiąca plecy bolą',
          'cię od miesiąca bolą plecy',
        ],
        ['powinieneś iść do lekarza', 'do lekarza powinieneś iść', 'powinieneś do lekarza iść']
      ),
      'powinien boli lekarz',
      [
        'Спина по-русски одна, а plecy – их много.',
        'English has one “since” for reasons and for time. Polish has two: skoro and od.',
      ],
      [
        'Plecy bolą: слово plecy бывает только во множественном числе. «Уже месяц» – od miesiąca. И к врачу – do lekarza, а не do internetu.',
        'Plecy is always plural, so they bolą. Od miesiąca is “for a month now”, with the verb in the present. And it’s do lekarza, not do internetu.',
      ]
    ),
    tiles(
      [
        'Давай заплатим пополам: ты за гостиницу, а я за мороженое.',
        'Let’s go halves: you pay for the hotel, and I’ll pay for the ice cream.',
      ],
      ['ty za hotel', 'za hotel ty'].flatMap((you) =>
        ['ja za lody', 'za lody ja'].flatMap((me) => [
          'Zapłaćmy po połowie: ' + you + ', a ' + me + '.',
          'Zapłaćmy po połowie: ' + you + ', ' + me + '.',
          'Zapłaćmy po połowie: ' + me + ', a ' + you + '.',
          'Zapłaćmy po połowie: ' + me + ', ' + you + '.',
        ])
      ),
      'połowę hotelu lodów',
      [
        'Половины бывают разные. Но падеж после za один и тот же.',
        'Some halves are bigger than others. The case after za is the same for both.',
      ],
      [
        'Zapłacić za co? – za hotel, za lody, винительный падеж. Lody, «мороженое», бывают только во множественном числе. Поэтому, видимо, «пополам».',
        'Zapłacić za takes the accusative: za hotel, za lody. Ice cream is always plural in Polish, which may explain the maths.',
      ]
    ),
    scene(
      'Co profesor myśli o tej zgodzie?',
      {
        lines: [
          ['teodor', 'Przeczytałem sąsiadom wszystkie czternaście punktów. Wszyscy się zgadzają!'],
          ['professor', 'Panie Teodorze, skoro wszyscy się zgadzają, to ktoś nie słuchał.'],
        ],
      },
      ['Bardzo się z niej cieszy.', 'Wolałby mieć ją na piśmie.', 'Nie do końca w nią wierzy.'],
      2,
      [
        'Четырнадцать пунктов – и ни одного возражения. Что об этом думает профессор?',
        'Fourteen points and not a single objection. What does the professor make of that?',
      ],
      [
        'Если согласны все, значит, кто-то просто не слушал, полагает профессор. Скорее всего, начиная с третьего пункта.',
        'If everybody agrees, somebody can’t have been listening, says the professor. Probably not since point three.',
      ]
    ),
    sort(
      [
        ...since(['siedzę'], ['po co mam wstawać'], '?'),
        ...since(['mam wstawać'], ['po co siedzę'], '?'),
      ],
      [
        'Сначала факт, потом вопрос. Так рассуждает кот в кресле.',
        'First a fact, then a question. This is how a cat in an armchair thinks.',
      ],
      [
        'Вывод может быть и вопросом: to po co mam wstawać? – «зачем мне вставать?». Этот спор пан Рудек ещё никому не проигрывал.',
        'The conclusion can be a question too: to po co mam wstawać? Why would I get up? Pan Rudek has never lost this argument.',
      ]
    ),
    translate(
      [
        'Наверное, мне стоит извиниться перед соседями.',
        'I should probably apologise to the neighbours.',
      ],
      [
        'Chyba powinienem przeprosić sąsiadów',
        'Chyba powinnam przeprosić sąsiadów',
        'Powinienem chyba przeprosić sąsiadów',
        'Powinnam chyba przeprosić sąsiadów',
        'Chyba sąsiadów powinienem przeprosić',
        'Chyba sąsiadów powinnam przeprosić',
        'Pewnie powinienem przeprosić sąsiadów',
        'Pewnie powinnam przeprosić sąsiadów',
        'Powinienem pewnie przeprosić sąsiadów',
        'Powinnam pewnie przeprosić sąsiadów',
        'Prawdopodobnie powinienem przeprosić sąsiadów',
        'Prawdopodobnie powinnam przeprosić sąsiadów',
        'Raczej powinienem przeprosić sąsiadów',
        'Raczej powinnam przeprosić sąsiadów',
        'Może powinienem przeprosić sąsiadów',
        'Może powinnam przeprosić sąsiadów',
        'Myślę, że powinienem przeprosić sąsiadów',
        'Myślę, że powinnam przeprosić sąsiadów',
        'Chyba powinienem przeprosić swoich sąsiadów',
        'Chyba powinnam przeprosić swoich sąsiadów',
        'Chyba powinienem przeprosić moich sąsiadów',
        'Chyba powinnam przeprosić moich sąsiadów',
        'Chyba powinienem przeprosić naszych sąsiadów',
        'Chyba powinnam przeprosić naszych sąsiadów',
        'Chyba należy przeprosić sąsiadów',
        'Chyba muszę przeprosić sąsiadów',
        'Chyba trzeba przeprosić sąsiadów',
        'Chyba wypada przeprosić sąsiadów',
        'Chyba wypadałoby przeprosić sąsiadów',
        'Wypadałoby przeprosić sąsiadów',
        'Chyba warto przeprosić sąsiadów',
      ],
      [
        'Извиниться по-польски – не «перед кем», а «кого».',
        '“Should” depends on who you are. And “apologise to” has no “to” in Polish.',
      ],
      [
        'Chyba powinienem или, если говорит женщина, powinnam przeprosić sąsiadów: винительный падеж без предлога. Впрочем, вечеринка того стоила.',
        'Chyba powinienem, or powinnam if you’re a woman, przeprosić sąsiadów: the accusative and no preposition. It was a great party, though.',
      ]
    ),
    gap(
      'Oddałam trzydzieści butelek i dostałam piętnaście złotych ___.',
      ['kaucja', 'kaucję', 'kaucji'],
      2,
      ['Пятнадцать злотых… чего?', 'Fifteen zlotys of what? In Polish, that “of” is a case.'],
      [
        'После суммы – родительный падеж: piętnaście złotych kaucji. По пятьдесят грошей за бутылку, и очень хорошая вечеринка.',
        'After an amount comes the genitive: piętnaście złotych kaucji. That’s fifty groszy a bottle, and one very good party.',
      ]
    ),
    translate(
      [
        'Раз ты не можешь пойти, отдай кому-нибудь билет.',
        'Since you can’t go, give your ticket to somebody.',
      ],
      [
        ...since(
          ['nie możesz iść', 'nie możesz pójść', 'ty nie możesz iść', 'ty nie możesz pójść'],
          [
            'oddaj komuś bilet',
            'oddaj bilet komuś',
            'oddaj komuś swój bilet',
            'oddaj swój bilet komuś',
            'daj komuś bilet',
            'daj bilet komuś',
            'daj komuś swój bilet',
            'daj swój bilet komuś',
            'oddaj komuś ten bilet',
            'oddaj bilet komuś innemu',
            'oddaj komuś innemu bilet',
            'daj bilet komuś innemu',
          ],
          ''
        ),
        // Without skoro, and just as Polish.
        ...['iść', 'pójść'].flatMap((go) => [
          'Nie możesz ' + go + ', więc oddaj komuś bilet',
          'Nie możesz ' + go + ', więc oddaj komuś swój bilet',
          'Nie możesz ' + go + ', więc daj komuś swój bilet',
        ]),
      ],
      [
        '«Отдать» и «вернуть» по-польски – один глагол.',
        'The verb for “give away” is the one you know from “give back”.',
      ],
      [
        'Skoro nie możesz iść, to oddaj komuś bilet. Oddać – и «вернуть», и «отдать». Желающих на пятичасовую оперу лучше искать заранее.',
        'Skoro nie możesz iść, to oddaj komuś bilet. Oddać is both “give back” and “give away”. For a five-hour opera, start asking early.',
      ]
    ),
    tiles(
      ['Раз ты уже не спишь, пойдём побегаем!', 'Since you’re already awake, let’s go for a run!'],
      since(['już nie śpisz', 'nie śpisz już', 'nie śpisz'], ['chodźmy pobiegać'], '!'),
      'jeszcze śpi pobiegam',
      [
        'На часах 4:50, а вопрос «ты спишь?» прозвучал уже трижды. Już или jeszcze?',
        'It’s ten to five, and somebody has asked “Are you asleep?” for the third time. Już or jeszcze?',
      ],
      [
        'Już nie śpisz – «уже не спишь», jeszcze nie śpisz – «ещё не спишь». Для Шарлотки разницы нет: бегать можно в обоих случаях.',
        'Już nie śpisz: you’re awake now. Jeszcze nie śpisz: you haven’t dropped off yet. To Szarlotka it makes no difference: you can run either way.',
      ]
    ),
    gap(
      '___ druga pizza jest za darmo, to powinniśmy zamówić dwie.',
      ['Skoro', 'Chociaż', 'Żeby'],
      0,
      [
        'Вторая половина спорит с первой или следует из неё?',
        'Does the second half argue with the first, or follow from it?',
      ],
      [
        'Вторая пицца бесплатно – факт, а заказать две – вывод из него: skoro…, to… Chociaż – «хотя», żeby – «чтобы». С такой логикой ещё никто не спорил.',
        'The free pizza is a fact, and ordering two is the conclusion: skoro…, to… Chociaż is “although”, and żeby is “so that”. Nobody has ever argued with this kind of logic.',
      ]
    ),
    scene(
      'Co jest nie tak z tym mieszkaniem?',
      {
        listen:
          'Siema, to ja! Oglądam mieszkanie dla tego wysokiego klienta. Czynsz niski, kaucja niska, sufit też niski. Skoro on ma dwa metry, to chyba powinien szukać dalej.',
        actor: 'dzejson',
      },
      ['Ma za małą łazienkę.', 'Ma za wysoki czynsz.', 'Ma za niski sufit.'],
      2,
      [
        'Низкое здесь всё. Но что из этого мешает?',
        'Everything about it is low. Which of the three is the problem?',
      ],
      [
        'Ma dwa metry – «ростом два метра». Низкая плата и низкий залог – подарок, а низкий потолок – шишка.',
        'Ma dwa metry: he’s two metres tall. Low rent and a low deposit are good news. A low ceiling is a bump on the head.',
      ]
    ),
    write(
      ['Ответь Джейсону: кто платит за диван?', 'Answer Dzejson: who’s paying for the sofa?'],
      'Skoro to ty ją podniosłeś, to chyba ty powinieneś zapłacić za nową. Możemy też zapłacić po połowie, bo ta była już stara.',
      'Tell Dzejson who should pay for the sofa he broke, or suggest sharing the cost, and give a reason.',
      [
        'Факт, мягкий вывод и, если не жалко, компромисс.',
        'A fact, a soft conclusion and, if you’re feeling generous, a compromise.',
      ],
      [
        'Skoro to ty…, to chyba ty powinieneś…: chyba смягчает вывод, и дружба цела. Чего не скажешь о диване.',
        'Skoro to ty…, to chyba ty powinieneś…: chyba softens the blow. The friendship is in one piece. The sofa isn’t.',
      ],
      [
        [
          'dzejson',
          'Siema! Chciałem podnieść twoją kanapę jedną ręką. Teraz masz dwie małe. Co robimy?',
        ],
      ]
    ),
    tiles(
      [
        'Раз фильм начинается только в девять, мы успеем съесть весь попкорн.',
        'Since the film doesn’t start until nine, we’ve got time to eat all the popcorn.',
      ],
      since(
        [
          'film zaczyna się dopiero o dziewiątej',
          'film się zaczyna dopiero o dziewiątej',
          'film się dopiero o dziewiątej zaczyna',
          'film zaczyna się o dziewiątej dopiero',
          'się film zaczyna dopiero o dziewiątej',
          'film dopiero o dziewiątej się zaczyna',
          'dopiero o dziewiątej zaczyna się film',
          'dopiero o dziewiątej film się zaczyna',
        ],
        ['zdążymy zjeść cały popcorn', 'cały popcorn zdążymy zjeść', 'zdążymy cały popcorn zjeść']
      ),
      'już dziewiąta zdążyć',
      [
        'Раньше девяти не начнут. Какое «только» здесь нужно?',
        'Not before nine: which little word says that?',
      ],
      [
        'Dopiero o dziewiątej – «только в девять», не раньше. Zdążymy zjeść – «успеем съесть». До первых титров попкорн ещё никто не донёс.',
        'Dopiero o dziewiątej: not until nine. Zdążymy zjeść: we’ve got time to eat. No popcorn has ever made it to the opening credits anyway.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'roleplay',
    'rudek',
    ['Переписка с Рудеком', 'Texting Rudek'],
    [
      'Холодильник больше не холодит. Договорись, кто платит.',
      'The fridge has stopped cooling. Settle who pays.',
    ],
    [
      talk(
        [
          'Поздоровайся и скажи, что перестало работать.',
          'Say hello and tell him what has stopped working.',
        ],
        'Dzień dobry, panie Rudku! Lodówka przestała chłodzić.',
        'Tell the landlord that the fridge has stopped working.',
        [
          'Холодильник – lodówka, и ей больше не холодно: przestała…',
          'The fridge is lodówka, and it’s given up: przestała…',
        ],
        [
          'Lodówka przestała chłodzić – «холодильник перестал холодить». Lodówka nie działa проще и тоже верно.',
          'Lodówka przestała chłodzić: the fridge has stopped cooling. Lodówka nie działa is simpler and just as good.',
        ],
        [['rudek', 'Słucham. Jest prawie piąta, zaraz jem kolację. Co się stało?']]
      ),
      talk(
        ['Объясни, что никто не виноват.', 'Explain that it’s nobody’s fault.'],
        'Nikt jej nie zepsuł! Ona ma już dwadzieścia lat.',
        'Say that nobody broke the fridge, with any believable reason.',
        ['Начни с nikt и не забудь nie.', 'Start with nikt, and don’t forget nie.'],
        [
          'Nikt jej nie zepsuł: отрицание двойное, как и по-русски. А возраст – лучшее оправдание: ma już dwadzieścia lat.',
          'Nikt jej nie zepsuł: in Polish, nobody didn’t break it. And old age is the best excuse there is: ma już dwadzieścia lat.',
        ],
        [['rudek', 'Lodówka? Rok temu działała idealnie. Ciekawe, kto ją zepsuł.']]
      ),
      talk(
        ['Убеди его, что платить должен хозяин.', 'Persuade him that the owner should pay.'],
        'Skoro lodówka jest pana, to chyba pan powinien zapłacić.',
        'Give a reason why the landlord should pay for the repair.',
        [
          'Начни с факта, с которым он не поспорит: skoro lodówka jest…',
          'Start with a fact he can’t argue with: skoro lodówka jest…',
        ],
        [
          'Skoro lodówka jest pana, to chyba pan powinien zapłacić. Chyba звучит мягко, но не отступает.',
          'Skoro lodówka jest pana, to chyba pan powinien zapłacić. Chyba is soft, but it stands its ground.',
        ],
        [['rudek', 'Rozumiem. To ile zapłacisz za naprawę?']]
      ),
      talk(
        ['Согласись или откажись и объясни почему.', 'Agree or refuse, and say why.'],
        'Dobrze, ale skoro płacę połowę, to lodówka powinna być większa.',
        'Accept or refuse to split the cost and give a reason or a condition.',
        ['Dobrze, ale… или nie, bo…', 'Dobrze, ale… or nie, bo…'],
        [
          'Кто платит половину, может и условие поставить: skoro płacę połowę, to…',
          'If you’re paying half, you can set a condition: skoro płacę połowę, to…',
        ],
        [['rudek', 'Logiczne. Nie lubię, kiedy ktoś jest logiczny. A może po połowie?']]
      ),
      talk(
        ['Предложи день и время.', 'Suggest a day and a time.'],
        'Pasuje panu środa po dwunastej? Zaraz zadzwonię.',
        'Suggest a day and a time for the repairman, not in the morning.',
        [
          'Pasuje panu…? И помни: утро для Рудека начинается после полудня.',
          'Pasuje panu…? And remember that Rudek’s morning starts after noon.',
        ],
        [
          'Pasuje panu…? – с этого вопроса начинался весь курс. Теперь он помогает и холодильнику.',
          'Pasuje panu…? is where the whole course began. Now it’s saving a fridge.',
        ],
        [
          [
            'rudek',
            'No to się dogadaliśmy. Zadzwoń po fachowca i napisz mi, kiedy przyjdzie. Tylko nie rano.',
          ],
        ]
      ),
    ]
  ),
});

/**
 * Translations that topic 1 does not have, or that mean something else here. A phrase is listed when
 * its words would mislead one by one.
 */
export const words: Words = {
  białym: ['белом', 'white'],
  blisko: ['близко', 'close'],
  'blisko autobusu': ['близко к автобусу', 'close to the bus'],
  'blisko centrum': ['близко к центру', 'close to the centre'],
  'blisko mieszkania': ['рядом с квартирой', 'close to the flat'],
  burza: ['гроза', 'a storm'],
  butelek: ['бутылок', 'bottles'],
  chciałam: ['я хотела', 'I wanted'],
  'chciała pani': ['вы хотели', 'you wanted'],
  chciałem: ['я хотел', 'I wanted'],
  chodźcie: ['приходите', 'come'],
  ciekawe: ['интересно', 'I wonder'],
  'ciekawy dom': ['интересный дом', 'an interesting house'],
  ciemno: ['темно', 'dark'],
  'co jest nie tak': ['что не так', 'what’s wrong'],
  'co robimy': ['что будем делать', 'what do we do'],
  'coś ładniejszego': ['что-нибудь покрасивее', 'something nicer'],
  czekałam: ['я ждала', 'I waited'],
  czternaście: ['четырнадцать', 'fourteen'],
  'czy mogłaby pani': ['не могли бы вы (женщине)', 'could you (to a woman)'],
  czynsz: ['плату за квартиру', 'the rent'],
  'czynsz niski': ['плата низкая', 'low rent'],
  'dla tego wysokiego klienta': ['для того высокого клиента', 'for that tall client'],
  'do centrum': ['в центр', 'to the centre'],
  'do mnie': ['ко мне', 'to my place'],
  'dogadajmy się': ['давайте договоримся', 'let’s come to an agreement'],
  'dogadaliśmy się': ['мы договорились', 'we worked it out'],
  dostała: ['получила', 'get'],
  'druga pizza': ['вторая пицца', 'the second pizza'],
  'dwie małe': ['два маленьких', 'two small ones'],
  'dwoje dzieci': ['двое детей', 'two children'],
  działała: ['работала', 'worked'],
  'działała idealnie': ['работал идеально', 'it worked perfectly'],
  dziurę: ['дыру', 'a hole'],
  fotel: ['кресло', 'armchair'],
  gołąb: ['голубь', 'a pigeon'],
  gotujesz: ['готовишь', 'you’re cooking'],
  głównie: ['в основном', 'mostly'],
  'idziesz do kuchni': ['идёшь на кухню', 'you’re going to the kitchen'],
  'i co': ['и что же', 'and what happened'],
  jakich: ['каких', 'what'],
  'jakie szkody': ['какой ущерб', 'what damage'],
  'jak pan rudek': ['как пан Рудек', 'like Pan Rudek'],
  'ją zepsuł': ['его сломал', 'broke it'],
  jedenaście: ['одиннадцать', 'eleven'],
  'jedną kawę': ['один кофе', 'one coffee'],
  'jedną ręką': ['одной рукой', 'with one hand'],
  jedziemy: ['едем', 'we’re going'],
  'jem kolację': ['ужинаю', 'I have dinner'],
  'jesteśmy tu sami': ['мы здесь одни', 'we’re alone here'],
  'jeszcze nie oddał': ['ещё не вернул', 'still hasn’t given back'],
  'jest pana': ['ваша (к мужчине)', 'is yours (to a man)'],
  'jest piąta': ['пять часов', 'it’s five o’clock'],
  'jest prawie piąta': ['почти пять', 'it’s almost five'],
  'języków obcych': ['иностранных языков', 'foreign languages'],
  'już odkręcam': ['уже открываю', 'I’m turning it on right now'],
  kapie: ['капает', 'is dripping'],
  karolinę: ['Каролину', 'Karolina'],
  kaucja: ['залог', 'the deposit'],
  'kaucja niska': ['залог низкий', 'a low deposit'],
  kaucję: ['залог', 'the deposit'],
  kaucji: ['залог', 'the deposit'],
  kieszeni: ['кармане', 'my pocket'],
  klucz: ['ключ', 'key'],
  kolacji: ['ужин', 'dinner'],
  kran: ['кран', 'the tap'],
  krzesłem: ['стулом', 'the chair'],
  kuchnię: ['кухню', 'kitchen'],
  'kupujemy nową': ['покупаем новую', 'we’re buying a new one'],
  kurczaka: ['курица', 'chicken'],
  kurtka: ['куртка', 'the jacket'],
  lato: ['лето', 'summer'],
  'lekcja pierwsza': ['урок первый', 'lesson one'],
  leżą: ['лежат', 'lie around'],
  leżę: ['лежу', 'I’m lying down'],
  leży: ['лежит', 'is lying'],
  lodówki: ['холодильника', 'the fridge'],
  logiczne: ['логично', 'that’s logical'],
  logiczny: ['логичен', 'logical'],
  lokatorzy: ['жильцы', 'the tenants'],
  lubią: ['любят', 'they like'],
  'ładne wyrażenie': ['красивое выражение', 'a nice expression'],
  łazience: ['ванной', 'the bathroom'],
  'ma dwa metry': ['ростом два метра', 'is two metres tall'],
  małe: ['маленькая', 'small'],
  'mieć telefonu': ['иметь телефон', 'to have a phone'],
  'mieszka z nami': ['с нами живёт', 'has been living with us'],
  mieszkania: ['квартиру', 'the flat'],
  milczy: ['молчит', 'is silent'],
  'moja kolej': ['моя очередь', 'my turn'],
  'moje ogłoszenie': ['моё объявление', 'my ad'],
  mówiłaś: ['ты говорила', 'did you say'],
  'możliwe opady': ['возможны осадки', 'showers possible'],
  mruczy: ['мурлычет', 'it’s purring'],
  'mój segregator': ['мою папку', 'my binder'],
  'na górze': ['наверху', 'upstairs'],
  'na stronie siedemnastej': ['на странице семнадцать', 'on page seventeen'],
  'na zdjęciach': ['на фотографиях', 'in the photos'],
  'na zmianę': ['по очереди', 'taking turns'],
  'nad jezioro': ['на озеро', 'to a lake'],
  nam: ['нам', 'us, to us'],
  namiocie: ['палатке', 'a tent'],
  napisałam: ['я написала', 'I wrote'],
  napisz: ['напиши', 'text'],
  naprawę: ['ремонт', 'the repair'],
  naprawiasz: ['чинишь', 'are you fixing'],
  'nas jest siedmioro': ['нас семеро', 'there are seven of us'],
  'nasz dom': ['наш дом', 'our house'],
  'nasze szkody': ['наш ущерб', 'the damage we’ve done'],
  natalia: ['Наталья', 'Natalia'],
  'nic się nie zepsuło': ['ничего не сломалось', 'nothing’s broken'],
  'nic w nim nie działa': ['в ней ничего не работает', 'nothing in it works'],
  'nie dzwonić': ['не звонить', 'do not call'],
  'nie oddał': ['не вернул', 'hasn’t given back'],
  'nie po hydraulika': ['не сантехнику', 'not a plumber'],
  'nie smakuje ci': ['тебе не нравится', 'don’t you like'],
  'nie umyje': ['не помоет', 'won’t wash'],
  'no to się dogadaliśmy': ['ну вот и договорились', 'so we have a deal'],
  'o, wstajesz': ['о, встаёшь', 'oh, are you getting up'],
  'o co chodzi piotrowi': ['чего хочет Пётр', 'what does Piotr want'],
  'o piątej': ['в пять', 'at five'],
  'o tej zgodzie': ['об этом согласии', 'about this agreement'],
  'oglądam mieszkanie': ['смотрю квартиру', 'I’m viewing a flat'],
  'od tamtego poniedziałku': ['с того понедельника', 'since that Monday'],
  oddałam: ['я сдала', 'I took back'],
  'oddaje się': ['возвращают', 'you give back'],
  odśnieżamy: ['убираем снег', 'we clear the snow'],
  ogłoszeniu: ['объявлении', 'an ad'],
  'ogłoszenia mieszkaniowe': ['объявления о квартирах', 'flat ads'],
  ogromny: ['огромный', 'huge'],
  one: ['они', 'they'],
  opery: ['оперу', 'opera'],
  'pani karolino': ['пани Каролина (обращение)', 'Karolina (addressing her politely)'],
  'pani muzykę': ['вашу музыку', 'your music'],
  'pani szarlotko': ['пани Шарлотка (обращение)', 'Szarlotka (addressing her politely)'],
  państwo: ['вы (вежливо, к нескольким)', 'you (politely, to several people)'],
  'panu myć włosów': ['мыть вам голову', 'wash your hair'],
  parasol: ['зонт', 'the umbrella'],
  pieniędzy: ['денег', 'money'],
  pilot: ['пульт', 'remote control'],
  piotr: ['Пётр', 'Piotr'],
  piwnicę: ['подвал', 'cellar'],
  płacą: ['платят', 'pay'],
  płaci: ['платит', 'pays'],
  płacić: ['платить', 'to pay'],
  'płacimy po': ['платим по', 'we each pay'],
  'płacimy po połowie': ['платим пополам', 'we go halves'],
  'po co wam': ['зачем вам', 'what do you need'],
  'po kolana': ['по колено', 'up to my knees'],
  'po połowie': ['пополам', 'half and half'],
  'pod domem': ['у дома', 'outside the house'],
  podnieść: ['поднять', 'to lift'],
  podnosisz: ['поднимаешь', 'lifting'],
  pogodę: ['погоду', 'the weather'],
  pokrętło: ['ручка вентиля', 'the knob'],
  połowa: ['половина', 'half'],
  połowy: ['половины', 'halves'],
  popilnować: ['присмотреть за', 'look after'],
  potencjał: ['потенциал', 'potential'],
  powiedzieć: ['сказать', 'to say, to tell'],
  powinniśmy: ['мы должны', 'we should'],
  praniu: ['белье', 'laundry'],
  'proszę posłuchać': ['послушайте', 'listen, everyone'],
  'przed domem': ['перед домом', 'outside the house'],
  'przez cały miesiąc': ['целый месяц', 'for a whole month'],
  przestał: ['перестал', 'stopped'],
  'przy okazji': ['заодно', 'while I’m at it'],
  przystanek: ['остановка', 'a bus stop'],
  przytulne: ['уютная', 'cosy'],
  punktów: ['пунктов', 'points'],
  puścić: ['поставить', 'put on'],
  rachunki: ['счета', 'the bills'],
  'raz, dwa, trzy, cztery': ['раз, два, три, четыре', 'one, two, three, four'],
  'rozłączyli się': ['бросили трубку', 'they hung up'],
  rzymie: ['Риме', 'Rome'],
  sąsiadom: ['соседям', 'to the neighbours'],
  segregatorze: ['папке', 'the binder'],
  'się nie zamyka': ['не закрывается', 'won’t close'],
  'się spierają': ['спорят', 'are they arguing'],
  'się ze mną zamieni': ['поменяется со мной', 'will swap with me'],
  'się zepsuło': ['сломалось', 'broke'],
  'się zgadzają': ['согласны', 'agree'],
  skoro: ['раз, поскольку', 'since, given that'],
  'skoro tak': ['раз так', 'in that case'],
  słonecznie: ['солнечно', 'sunny'],
  słucha: ['слушает', 'listens'],
  słuchał: ['слушал', 'was listening'],
  słucham: ['слушаю', 'yes, hello'],
  słychać: ['слышно', 'you can hear'],
  'spokojna głowa': ['не волнуйтесь', 'don’t worry'],
  'spokojnej osoby': ['спокойного человека', 'a quiet person'],
  'stało jedno krzesło': ['стоял один стул', 'there was one chair'],
  stare: ['старая', 'old'],
  'strona piąta': ['страница пять', 'page five'],
  'strona szósta': ['страница шесть', 'page six'],
  'swoich lokatorów': ['своих жильцов', 'my tenants’'],
  'swoim domu': ['своём доме', 'his house'],
  szepczesz: ['шепчешь', 'are you whispering'],
  szkody: ['ущерб', 'damage'],
  'sufit też niski': ['потолок тоже низкий', 'a low ceiling too'],
  'szukać dalej': ['искать дальше', 'to keep looking'],
  szukali: ['искали', 'they were looking for'],
  śnieg: ['снег', 'snow'],
  'taka ciężka': ['такая тяжёлая', 'so heavy'],
  tańsza: ['дешевле', 'cheaper'],
  telewizor: ['телевизор', 'the television'],
  'to ja': ['это я', 'it’s me'],
  'to o mnie': ['это обо мне', 'that’s about me'],
  'to proste': ['это просто', 'it’s simple'],
  'trudny język': ['трудный язык', 'a difficult language'],
  trzeci: ['третий', 'third'],
  'twoją kanapę': ['твой диван', 'your sofa'],
  'tylko po stroiciela': ['а настройщику', 'but a piano tuner'],
  'tylko że': ['только вот', 'except that'],
  umeblowane: ['с мебелью', 'furnished'],
  umiecie: ['умеете', 'you can'],
  umowie: ['договоре', 'the contract'],
  'usiadłem na nim': ['я на него сел', 'I sat on it'],
  'w całym domu': ['во всём доме', 'all over the house'],
  'w góry': ['в горы', 'to the mountains'],
  'w kuchni': ['на кухне', 'in the kitchen'],
  'w łóżku': ['в постели', 'in bed'],
  'w maju': ['в мае', 'in May'],
  'w piwnicy': ['в подвале', 'in the cellar'],
  'w takim razie': ['в таком случае', 'in that case'],
  'w zamian': ['взамен', 'in return'],
  'waszych kotów': ['вашими котами', 'your cats'],
  widać: ['видно', 'you can see'],
  właściciel: ['хозяин, владелец', 'the landlord, the owner'],
  włoskiego: ['итальянского', 'Italian'],
  włosów: ['голову, волосы', 'hair'],
  wyłączam: ['выключаю', 'I’m switching off'],
  wynajmę: ['сдам', 'to let'],
  'wynajmujemy mieszkanie': ['снимаем квартиру', 'we’re renting a flat'],
  'wyprowadziliśmy się': ['мы съехали', 'we moved out'],
  'z gorączką': ['с температурой', 'with a fever'],
  'z kolegą': ['с приятелем', 'with a friend'],
  'z parteru': ['с первого этажа', 'from the ground floor'],
  'z pierwszego dnia': ['с первого дня', 'from the first day'],
  'z potencjałem': ['с потенциалом', 'with potential'],
  'z tym mieszkaniem': ['с этой квартирой', 'with this flat'],
  'z ryżem': ['с рисом', 'with rice'],
  'za darmo': ['бесплатно', 'free'],
  'za naprawy': ['за ремонт', 'for repairs'],
  zaczął: ['начал', 'started'],
  zadzwoni: ['позвонит', 'will call'],
  zadzwoniłam: ['я позвонила', 'I rang them'],
  'zadzwoń po fachowca': ['вызови мастера', 'get somebody in to fix it'],
  zakręcony: ['закрыт', 'turned off'],
  zalali: ['затопили', 'flooded'],
  zamieszkać: ['поселиться', 'to go and live'],
  zamówić: ['заказать', 'to order'],
  zapisywał: ['записывали', 'have been writing down'],
  zapisywałem: ['я записывал', 'I was writing down'],
  zapiszę: ['запишу', 'I’ll write that down'],
  zapłacić: ['заплатить', 'to pay'],
  zapłacisz: ['заплатишь', 'will you pay'],
  'zaraz ją naprawię': ['сейчас я её починю', 'I’ll fix it right away'],
  'zaraz jem kolację': ['сейчас буду ужинать', 'I’m about to have dinner'],
  'zaśpiewałam im': ['я спела им', 'I sang to them'],
  zawór: ['вентиль', 'the valve'],
  zepsute: ['сломано', 'broken'],
  zeszycie: ['тетради', 'your notebook'],
  zgubiłam: ['я потеряла', 'I’ve lost'],
  zima: ['зима', 'winter'],
  złotych: ['злотых', 'zlotys'],
  zmierzyłem: ['я измерил', 'I measured it'],
  zmókł: ['промокли', 'got soaked'],
  znika: ['исчезает', 'disappears'],
  zostajecie: ['вы остаётесь', 'you’re staying'],
  zrób: ['сделай', 'make'],
};
