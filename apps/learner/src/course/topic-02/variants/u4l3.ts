import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, sort, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Za + accusative: something done in somebody’s place
  [
    easier(
      tiles(
        ['Кот ответил за меня на звонок.', 'The cat answered the phone for me.'],
        [
          'Kot odebrał za mnie telefon.',
          'Kot odebrał telefon za mnie.',
          'Kot za mnie odebrał telefon.',
          'Telefon odebrał za mnie kot.',
          'Telefon za mnie odebrał kot.',
          'Telefon odebrał kot za mnie.',
          'Za mnie telefon odebrał kot.',
          'Za mnie odebrał telefon kot.',
          'Za mnie kot odebrał telefon.',
          'Kot telefon odebrał za mnie.',
          'Kot za mnie telefon odebrał.',
          'Kot telefon za mnie odebrał.',
          'Telefon kot odebrał za mnie.',
          'Odebrał za mnie telefon kot.',
          'Odebrał telefon za mnie kot.',
        ],
        'mną na odebrać',
        [
          'Звонил шеф, и беседовали они минут десять. После za здесь винительный падеж.',
          'It was the boss, and they talked for a good ten minutes. Za takes the accusative here.',
        ],
        [
          'Za mnie – вместо меня. Odebrać telefon – ответить на звонок, и na тут не нужно. Шеф доволен: его ни разу не перебили.',
          'Za mnie: in my place. Odebrać telefon: to answer the phone. The boss was delighted: he wasn’t interrupted once.',
        ]
      )
    ),
    tiles(
      [
        'Ответь за меня клиенту, а то я напишу, что думаю.',
        'Answer the customer for me, or I’ll write what I think.',
      ],
      ['Odpisz za mnie klientowi', 'Odpisz klientowi za mnie', 'Klientowi odpisz za mnie'].flatMap(
        (favour) =>
          ['bo ja napiszę, co myślę', 'bo napiszę, co myślę', 'bo napiszę, co ja myślę'].map(
            (threat) => favour + ', ' + threat + '.'
          )
      ),
      'mną klienta myśleć',
      [
        'Это его четвёртое письмо за утро. Угрозу «а то…» по-польски вводят так же, как причину.',
        'It’s his fourth email this morning. Polish introduces an “or else” just like a reason.',
      ],
      [
        'Bo – не только «потому что», но и «а то». Odpisać komu? – klientowi. Клиент с понедельника пишет капслоком.',
        'Bo isn’t only “because”, it’s “or else” as well. Odpisać takes the dative: klientowi. He’s been writing in capitals since Monday.',
      ]
    ),
    harder(
      tiles(
        [
          'Навигатор решил за нас, и мы проводим отпуск в стране, языка которой не знаем.',
          'The satnav decided for us, and we’re spending our holiday in a country whose language we don’t speak.',
        ],
        [
          'Nawigacja zdecydowała za nas',
          'Nawigacja za nas zdecydowała',
          'Zdecydowała za nas nawigacja',
          'Zdecydowała nawigacja za nas',
          'Za nas zdecydowała nawigacja',
          'Za nas nawigacja zdecydowała',
        ].flatMap((turn) =>
          ['i spędzamy urlop w kraju', 'i urlop spędzamy w kraju'].flatMap((stay) =>
            ['którego języka nie znamy', 'którego nie znamy języka'].map(
              (talk) => turn + ' ' + stay + ', ' + talk + '.'
            )
          )
        ),
        'nami której język',
        [
          'Ехали всего лишь на озеро. «Которой» подстраивается под kraj, а он мужского рода.',
          'They were only going to the lake. “Whose” has to match kraj, and kraj is masculine.',
        ],
        [
          'Za nas – вместо нас. По-польски którego идёт первым: którego języka, а после nie – родительный. Местные очень милы и говорят всё громче.',
          'Za nas: in our place. Którego matches kraj, and języka is in the genitive because of nie. The locals are lovely and speak louder and louder.',
        ]
      )
    ),
  ],
  // 2. Kolej is feminine, and the words around it have to know that
  [
    easier(
      gap(
        'Dlaczego zawsze ja przepraszam pierwsza? Dziś ___ kolej!',
        ['twoja', 'twój', 'ty'],
        0,
        [
          'Ссорятся-то двое. Kolej с виду мужского рода, но вид обманчив.',
          'It takes two to argue. Kolej looks masculine, but looks can deceive.',
        ],
        [
          'Twoja kolej: слово женского рода, как и русская «очередь». Из-за чего поссорились, оба давно забыли.',
          'Twoja kolej: the word is feminine. As for the row, neither of them can remember what it was about.',
        ]
      )
    ),
    gap(
      'Ciocia znowu upiekła sernik z czosnkiem. ___ dziś kolej poprosić o dokładkę?',
      ['Czyj', 'Kto', 'Czyja'],
      2,
      [
        'За столом тихо, все изучают скатерть. Очередь по-польски – он или она?',
        'Silence, and everyone’s studying the tablecloth. Is kolej a he or a she?',
      ],
      [
        'Czyja kolej – чья очередь: слово kolej женского рода. А kto – это просто «кто». Dokładka – добавка. Рецепт, говорят, семейный.',
        'Czyja kolej: whose turn, and kolej is feminine. Kto is only “who”. A dokładka is a second helping. It’s an old family recipe, they say.',
      ]
    ),
    harder(
      gap(
        'Nauczyciel pytał nas po kolei z historii. Kiedy ___ kolej na mnie, zadzwonił dzwonek.',
        ['przyszedł', 'przyszła', 'przyszło'],
        1,
        [
          'Сорок четыре минуты страха. Глагол подстраивается под слово kolej.',
          'Forty-four minutes of fear. The verb has to match kolej.',
        ],
        [
          'Przyszła kolej na mnie – пришла моя очередь, и она женского рода. А po kolei – по порядку, один за другим. Спасибо тому, кто придумал звонок.',
          'Przyszła kolej na mnie: my turn came, and it’s feminine. Po kolei is “one after another”. Whoever invented the bell, thank you.',
        ]
      )
    ),
  ],
  // 3. Zamienić się: with whom, and what for what
  [
    easier(
      tiles(
        ['Давай поменяемся кроватями, я боюсь высоты.', 'Let’s swap beds, I’m afraid of heights.'],
        [
          'Zamieńmy się łóżkami, boję się wysokości.',
          'Boję się wysokości, zamieńmy się łóżkami.',
          'Zamieńmy się łóżkami, wysokości się boję.',
          'Wysokości się boję, zamieńmy się łóżkami.',
        ],
        'łóżkach wysokość zamienić',
        [
          'Ночь, хостел, двухъярусная кровать. «Давай» прячется в окончании глагола.',
          'Night-time, a hostel, a bunk bed. “Let’s” is hiding in the ending of the verb.',
        ],
        [
          'Zamienić się czym? – łóżkami. Bać się czego? – wysokości. До пола там, между прочим, полтора метра.',
          'Zamienić się takes the instrumental, łóżkami, and bać się the genitive, wysokości. It’s a metre and a half to the floor, by the way.',
        ]
      )
    ),
    tiles(
      [
        'Бабушка поменялась с внуком телефонами и теперь играет до полуночи.',
        'Grandma’s swapped phones with her grandson, and now she’s up gaming till midnight.',
      ],
      [
        'Babcia zamieniła się z wnukiem telefonami',
        'Babcia zamieniła się telefonami z wnukiem',
        'Babcia się zamieniła z wnukiem telefonami',
        'Babcia się zamieniła telefonami z wnukiem',
        'Babcia się z wnukiem zamieniła telefonami',
        'Babcia się z wnukiem telefonami zamieniła',
        'Babcia się telefonami zamieniła z wnukiem',
        'Babcia z wnukiem zamieniła się telefonami',
        'Babcia z wnukiem się zamieniła telefonami',
        'Zamieniła się babcia z wnukiem telefonami',
        'Zamieniła się babcia telefonami z wnukiem',
      ].flatMap((swap) =>
        ['i teraz gra do północy', 'i gra teraz do północy', 'i teraz do północy gra'].map(
          (night) => swap + ' ' + night + '.'
        )
      ),
      'wnuka telefonach północ',
      [
        'Внуку достались большие кнопки. Здесь два творительных падежа и один родительный.',
        'He’s now got the one with the big buttons. That’s two instrumentals and a genitive.',
      ],
      [
        'Zamienić się z kim? czym? – z wnukiem telefonami. До полуночи – do północy. Внук зовёт её ужинать уже в третий раз.',
        'Zamienić się z wnukiem, telefonami: the instrumental for both. Do takes the genitive: do północy. He’s called her to dinner three times already.',
      ]
    ),
    harder(
      tiles(
        [
          'Родители поменялись с детьми ролями, и теперь уже они спрашивают, далеко ли ещё.',
          'The parents have swapped roles with the children, and now they’re the ones asking if it’s much further.',
        ],
        [
          'Rodzice zamienili się z dziećmi rolami',
          'Rodzice zamienili się rolami z dziećmi',
          'Rodzice się zamienili z dziećmi rolami',
          'Rodzice się zamienili rolami z dziećmi',
          'Rodzice się z dziećmi zamienili rolami',
          'Rodzice się z dziećmi rolami zamienili',
          'Rodzice się rolami zamienili z dziećmi',
          'Rodzice z dziećmi zamienili się rolami',
          'Rodzice z dziećmi się zamienili rolami',
          'Zamienili się rodzice z dziećmi rolami',
          'Zamienili się rodzice rolami z dziećmi',
        ].flatMap((swap) => [
          ...[
            'i teraz to oni pytają',
            'i to oni teraz pytają',
            'i to oni pytają teraz',
            'i teraz to pytają oni',
          ].flatMap((now) =>
            ['czy daleko jeszcze', 'czy jeszcze daleko'].map(
              (far) => swap + ' ' + now + ', ' + far + '.'
            )
          ),
          // The tile „to” also fits into the question: Czy to jeszcze daleko?
          ...['i teraz oni pytają', 'i oni teraz pytają', 'i teraz pytają oni'].flatMap((now) =>
            [
              'czy daleko jeszcze',
              'czy jeszcze daleko',
              'czy to jeszcze daleko',
              'czy to daleko jeszcze',
            ].map((far) => swap + ' ' + now + ', ' + far + '.')
          ),
        ]),
        'rolach dzieci',
        [
          'Третий час в поезде. Чтобы выделить «именно они», хватит короткого to.',
          'Three hours on the train. To stress “they’re the ones”, a little to will do.',
        ],
        [
          'Z dziećmi, rolami – дважды творительный падеж. «Ли» – это czy, и стоит оно впереди: czy daleko jeszcze. Дети смотрят в окно и вздыхают.',
          'Z dziećmi, rolami: the instrumental for both. “If” in an indirect question is czy: czy daleko jeszcze. The children gaze out of the window and sigh.',
        ]
      )
    ),
  ],
  // 4. What people swap, what they share by turns, and what has stayed the same
  [
    easier(
      scene(
        'Dlaczego Karolina nie może gotować?',
        {
          lines: [
            ['karolina', 'Teodorze, zamienimy się? Dziś ja gotuję, a ty zmywasz!'],
            ['teodor', 'W grafiku jest napisane: „Karolina nie gotuje”.'],
            ['karolina', 'Kto to dopisał?'],
            ['teodor', 'Wszyscy. Dzień po twojej zupie.'],
          ],
        },
        [
          'Nie zrobiła jeszcze zakupów.',
          'Sama tak napisała w grafiku.',
          'Jej zupa nikomu nie smakowała.',
        ],
        2,
        ['Когда в графике появилась эта строчка?', 'When was that line added to the rota?'],
        [
          'Zamienimy się? – «поменяемся?» Поздно: уже dzień po twojej zupie, на следующий день после супа, весь дом сделал выводы.',
          'Zamienimy się? is “shall we swap?”. Too late: dzień po twojej zupie, the day after your soup, the whole house drew the same conclusion.',
        ]
      )
    ),
    scene(
      'Co się nie zmieniło?',
      {
        lines: [
          ['karolina', 'Co ci zaproponował dyrektor banku? Nowe konto?'],
          [
            'teodor',
            'Spotkałem kolegę z podstawówki. Jest dziś dyrektorem banku, ale się nie zmienił: dalej chce się zamieniać kanapkami.',
          ],
        ],
      },
      [
        'Kolega woli cudze kanapki.',
        'Kolega chodzi do podstawówki.',
        'Kolega często zmienia zdanie.',
      ],
      0,
      [
        'Zmienić się и zamieniać się: чего он не сделал, а что предлагает до сих пор?',
        'Zmienić się and zamieniać się: which one hasn’t he done, and which does he still suggest?',
      ],
      [
        'Nie zmienił się – не изменился. Zamieniać się kanapkami – меняться бутербродами. В банке это называется обменный курс.',
        'Nie zmienił się: he hasn’t changed. Zamieniać się kanapkami: to swap sandwiches. At the bank they call it the exchange rate.',
      ]
    ),
    harder(
      scene(
        'Jaki jest sekret tego małżeństwa?',
        {
          lines: [
            ['karolina', 'Panie profesorze, przeczyta pan list od tej pary?'],
            [
              'professor',
              'Jesteśmy dziesięć lat po ślubie i ani razu się nie pokłóciliśmy. Mąż pracuje w nocy, ja w dzień, więc z łóżka korzystamy na zmianę.',
            ],
          ],
        },
        ['Śpią w osobnych łóżkach.', 'Śpią o różnych porach.', 'Razem pracują w nocy.'],
        1,
        [
          'Сопоставь график работы каждого со словами na zmianę.',
          'Match each work schedule to the words na zmianę.',
        ],
        [
          'Z łóżka korzystamy na zmianę значит «пользуемся кроватью по очереди». Один из супругов работает днём, другой ночью.',
          'Z łóżka korzystamy na zmianę means “we take turns using the bed”. One spouse works by day and the other by night.',
        ]
      )
    ),
  ],
  // 5. Umawialiśmy się, że: a deal, and somebody who breaks it
  [
    easier(
      tiles(
        ['Мы договаривались, что никто не смотрит!', 'We agreed that nobody would look!'],
        [
          'Umawialiśmy się, że nikt nie patrzy!',
          'Umawialiśmy się, że nie patrzy nikt!',
          'Nikt nie patrzy, umawialiśmy się!',
        ],
        'patrzą nikogo patrzeć',
        [
          'Мэр города впервые встал на коньки. После nikt глагол просит ещё и nie.',
          'It’s the mayor’s first time on ice skates. Nikt won’t work without nie.',
        ],
        [
          'Nikt nie patrzy: отрицаний два, как и по-русски. Umawialiśmy się, że… напоминает об уговоре. Репортаж покажут в вечерних новостях.',
          'Nikt nie patrzy: Polish needs both negatives. Umawialiśmy się, że… reminds people of a deal. It’ll be on the evening news.',
        ]
      )
    ),
    tiles(
      [
        'Мы договаривались, что ты пылесосишь, а я поднимаю ноги.',
        'We agreed that you’d hoover and I’d lift my feet.',
      ],
      [
        ...['ty odkurzasz', 'odkurzasz ty', 'odkurzasz'].flatMap((you) =>
          ['ja podnoszę nogi', 'ja nogi podnoszę', 'nogi podnoszę ja', 'nogi ja podnoszę'].map(
            (me) => 'Umawialiśmy się, że ' + you + ', a ' + me + '.'
          )
        ),
        ...[
          'ja podnoszę nogi',
          'podnoszę nogi',
          'ja nogi podnoszę',
          'nogi podnoszę ja',
          'nogi ja podnoszę',
        ].flatMap((me) =>
          ['ty odkurzasz', 'odkurzasz ty'].map(
            (you) => 'Umawialiśmy się, że ' + me + ', a ' + you + '.'
          )
        ),
        'Ty odkurzasz, a ja podnoszę nogi, umawialiśmy się.',
        'Ja podnoszę nogi, a ty odkurzasz, umawialiśmy się.',
      ],
      'odkurzać nóg podnieść',
      [
        'Диван, воскресенье, честное разделение труда. После że – обычное настоящее время.',
        'Sunday, a sofa and a fair division of labour. After że, plain present tense will do.',
      ],
      [
        'Ty odkurzasz, a ja podnoszę nogi. Здесь a – как русское «а»: ты одно, я другое. Устают, что характерно, оба.',
        'Ty odkurzasz, a ja podnoszę nogi: the little a sets one job against the other. They’re both exhausted afterwards.',
      ]
    ),
    harder(
      tiles(
        [
          'Мы договорились, что раньше десяти никто не встаёт, но дедушка договор не подписывал.',
          'We agreed that nobody gets up before ten, but Grandad never signed the agreement.',
        ],
        [
          'nikt nie wstaje przed dziesiątą',
          'przed dziesiątą nikt nie wstaje',
          'nikt przed dziesiątą nie wstaje',
          'nie wstaje nikt przed dziesiątą',
          'nie wstaje przed dziesiątą nikt',
          'przed dziesiątą nie wstaje nikt',
        ].flatMap((deal) =>
          [
            'dziadek nie podpisał umowy',
            'dziadek umowy nie podpisał',
            'umowy nie podpisał dziadek',
            'umowy dziadek nie podpisał',
            'nie podpisał umowy dziadek',
            'nie podpisał dziadek umowy',
          ].map((but) => 'Umówiliśmy się, że ' + deal + ', ale ' + but + '.')
        ),
        'umowę dziesiąta podpisać',
        [
          'В пять утра уже поёт радио. У неподписанного договора не тот падеж, что у подписанного.',
          'Five a.m., and the radio’s on. An unsigned agreement isn’t in the same case as a signed one.',
        ],
        [
          'Podpisał umowę, но nie podpisał umowy: после nie родительный падеж. Зато к десяти на столе блины на всех.',
          'Podpisał umowę, but nie podpisał umowy: nie calls for the genitive. On the bright side, there are pancakes for everyone by ten.',
        ]
      )
    ),
  ],
  // 6. Zamienić się and its cases
  [
    easier(
      // „Mam” and not „moje jest”: otherwise „Moje nie jest większe, zamienię się!” is right as well.
      sort(
        [
          'Nie zamienię się, mam większy kawałek!',
          'Mam większy kawałek, nie zamienię się!',
          'Nie zamienię się, kawałek mam większy!',
          'Kawałek mam większy, nie zamienię się!',
          'Nie zamienię się, większy mam kawałek!',
          'Większy mam kawałek, nie zamienię się!',
        ],
        [
          'Пирог разрезали не очень ровно. Начни с отказа.',
          'The cake wasn’t cut very evenly. Start with a refusal.',
        ],
        [
          'Nie zamienię się – не поменяюсь: się не может втиснуться между nie и глаголом. Сказал это, между прочим, генеральный директор.',
          'Nie zamienię się: I’m not swapping. Się can’t squeeze in between nie and the verb. That, by the way, was the managing director speaking.',
        ]
      )
    ),
    gap(
      'Zamieniliśmy się ___ z sąsiadami z góry. Teraz to my tupiemy, a oni pukają w kaloryfer.',
      ['piętra', 'piętrach', 'piętrami'],
      2,
      [
        'Теперь топот слушают они. В каком падеже стоит то, чем меняются?',
        'Now they get to listen to the stomping. Which case does the thing you swap take?',
      ],
      [
        'Zamienić się czym? – piętrami. To my tupiemy – топаем уже мы: to выделяет, кто именно. Есть на свете справедливость.',
        'What you swap is in the instrumental: piętrami. In to my tupiemy, the to puts the stress on “we”. There is justice in this world.',
      ]
    ),
    harder({
      ...gap(
        'Kopciuszku, o północy kareta zamieni się ___. Weź na wszelki wypadek bilet na tramwaj.',
        ['dynią', 'w dynię', 'w dyni'],
        1,
        [
          'Меняются чем-то, а превращаются во что-то. Что происходит с каретой?',
          'You can swap something, or you can turn into something. Which is happening to the coach?',
        ],
        [
          'Zamienić się w + винительный – превратиться: w dynię. Творительный без предлога – для обмена: zamienić się miejscami. Туфли тоже лучше взять запасные.',
          'Zamienić się w plus the accusative: to turn into something. The plain instrumental is for swaps: zamienić się miejscami. Take a spare pair of shoes, too.',
        ]
      ),
      // A tap on the verb would give the answer away.
      noGloss: ['zamieni się'],
    }),
  ],
  // 7. Na zmianę: who takes turns, and what comes of it
  [
    easier(
      tiles(
        ['Мама и банк звонят по очереди.', 'Mum and the bank take turns ringing.'],
        [
          'Mama i bank dzwonią na zmianę.',
          'Bank i mama dzwonią na zmianę.',
          'Mama i bank na zmianę dzwonią.',
          'Bank i mama na zmianę dzwonią.',
          'Na zmianę dzwonią mama i bank.',
          'Na zmianę dzwonią bank i mama.',
          'Na zmianę mama i bank dzwonią.',
          'Na zmianę bank i mama dzwonią.',
          'Dzwonią na zmianę mama i bank.',
          'Dzwonią na zmianę bank i mama.',
          'Dzwonią mama i bank na zmianę.',
          'Dzwonią bank i mama na zmianę.',
        ],
        'zmiana banku dzwonić',
        [
          'Обоим от тебя что-то нужно. «По очереди» застыло в винительном падеже.',
          'They both want something from you. In Polish, “taking turns” isn’t a verb.',
        ],
        [
          'Na zmianę – по очереди: то она, то он. Мама спрашивает, когда внуки, банк – когда деньги.',
          'Na zmianę: first one, then the other. Mum’s asking about grandchildren, the bank’s asking about money.',
        ]
      )
    ),
    tiles(
      [
        'Фотографируем мы по очереди, поэтому вместе нас нет ни на одном снимке.',
        'We take turns taking photos, so there isn’t a single one of us together.',
      ],
      [
        'Zdjęcia robimy na zmianę',
        'Robimy zdjęcia na zmianę',
        'Na zmianę robimy zdjęcia',
        'Robimy na zmianę zdjęcia',
        'Zdjęcia na zmianę robimy',
      ].flatMap((turns) =>
        [
          'na żadnym nie jesteśmy razem',
          'razem nie jesteśmy na żadnym',
          'nie jesteśmy razem na żadnym',
          'nie jesteśmy na żadnym razem',
          'na żadnym razem nie jesteśmy',
          'razem na żadnym nie jesteśmy',
        ].map((result) => turns + ', więc ' + result + '.')
      ),
      'zmiana żadne zdjęć',
      [
        'Две недели в Риме, триста кадров. «Ни на одном» – это одно слово с предлогом.',
        'Two weeks in Rome, three hundred photos. “Not a single one” is just one word in Polish.',
      ],
      [
        'Na żadnym nie jesteśmy razem: żaden не отменяет nie. Соседи до сих пор уверены, что отдыхали они порознь.',
        'Na żadnym nie jesteśmy razem: żaden still needs nie. The neighbours are convinced they went on separate holidays.',
      ]
    ),
    harder(
      tiles(
        [
          'Чайки и туристы по очереди едят одну и ту же картошку фри, но платят только туристы.',
          'The seagulls and the tourists take turns eating the same chips, but only the tourists pay.',
        ],
        [
          'Mewy i turyści jedzą na zmianę te same frytki',
          'Mewy i turyści na zmianę jedzą te same frytki',
          'Mewy i turyści jedzą te same frytki na zmianę',
          'Mewy i turyści te same frytki jedzą na zmianę',
          'Turyści i mewy jedzą na zmianę te same frytki',
          'Turyści i mewy na zmianę jedzą te same frytki',
          'Turyści i mewy jedzą te same frytki na zmianę',
          'Turyści i mewy te same frytki jedzą na zmianę',
          'Na zmianę mewy i turyści jedzą te same frytki',
          'Na zmianę turyści i mewy jedzą te same frytki',
          'Na zmianę jedzą te same frytki mewy i turyści',
          'Na zmianę jedzą te same frytki turyści i mewy',
          'Te same frytki jedzą na zmianę mewy i turyści',
          'Te same frytki jedzą na zmianę turyści i mewy',
          'Te same frytki na zmianę jedzą mewy i turyści',
          'Te same frytki na zmianę jedzą turyści i mewy',
          'Te same frytki jedzą mewy i turyści na zmianę',
          'Te same frytki jedzą turyści i mewy na zmianę',
          'Te same frytki mewy i turyści jedzą na zmianę',
          'Te same frytki turyści i mewy jedzą na zmianę',
        ].flatMap((lunch) =>
          ['płacą tylko turyści', 'tylko turyści płacą'].map(
            (bill) => lunch + ', ale ' + bill + '.'
          )
        ),
        'zmiana frytek turystów',
        [
          'Балтика, август, один пакетик на всех. Картошка фри по-польски во множественном числе.',
          'The Baltic coast in August, one bag between them. “The same” has to agree with a plural.',
        ],
        [
          'Te same – те же самые, takie same – такие же, но другие. Чайки клянутся, что пакетик был ничей.',
          'Te same: the very same ones. Takie same: others of the same kind. The gulls swear that nobody was using the bag.',
        ]
      )
    ),
  ],
  // 8. The pronoun after za: in somebody’s place, not behind their back
  [
    easier(
      gap(
        'Nie pamiętasz hasła? Haker wpisze je za ___!',
        ['ciebie', 'tobą', 'ci'],
        0,
        [
          'Пароль – «12345», хакер справится. Вместо тебя или где-то позади?',
          'The password’s “12345”, so he’ll manage. In your place, or somewhere behind you?',
        ],
        [
          'Za ciebie – вместо тебя, za tobą – позади тебя. Работает он, кстати, быстрее техподдержки.',
          'Za ciebie: in your place. Za tobą: behind you. He’s quicker than tech support, by the way.',
        ]
      )
    ),
    gap(
      'Kiedy prowadzę, mama siedzi obok i hamuje za ___, chociaż nie ma czym.',
      ['mną', 'mi', 'mnie'],
      2,
      [
        'Педаль одна, но маму это не останавливает. Вместо кого она тормозит?',
        'There’s only one brake pedal, but that doesn’t stop her. In whose place is she braking?',
      ],
      [
        'Hamuje za mnie – тормозит вместо меня. А za mną – позади меня: там тормозят все остальные.',
        'Hamuje za mnie: she brakes in my place. Za mną is “behind me”, and that’s where everyone else is braking.',
      ]
    ),
    harder(
      gap(
        'Nasza zmywarka od tygodnia jest na urlopie, więc zmywam za ___ ja, a ona tylko patrzy.',
        ['niej', 'nią', 'ją'],
        1,
        [
          'Вместо кого? После предлога «её» выглядит не так, как в одиночку.',
          'In whose place? After a preposition, “her” doesn’t look the way it does on its own.',
        ],
        [
          'Widzę ją, но zmywam za nią: после предлога добавляется n. А niej – другой падеж: bez niej. Мастер, кстати, тоже в отпуске.',
          'Widzę ją, but zmywam za nią: a preposition adds an n. Niej is another case: bez niej. The repairman’s on holiday as well.',
        ]
      )
    ),
  ],
  // 9. By ear: whose place, whose pizza, whose turn
  [
    easier(
      scene(
        'Co teraz robi Dzejson?',
        {
          listen:
            'Siema, tu Dzejson! Zamieniłem się z klientem miejscami. Siedzę w jego fotelu, bardzo wygodny! Tylko po co on bierze nożyczki?',
          actor: 'dzejson',
        },
        ['Podaje klientowi nożyczki.', 'Siedzi w fotelu klienta.', 'Wstaje z fotela klienta.'],
        1,
        [
          'Джейсон и клиент поменялись местами. Кто теперь хвалит кресло?',
          'Dzejson and his customer have swapped places. Who is admiring the chair now?',
        ],
        [
          'Zamieniłem się z klientem miejscami значит «я поменялся с клиентом местами». Джейсон уже сидит в кресле, а ножницы берёт клиент.',
          'Zamieniłem się z klientem miejscami means “I swapped places with the customer”. Dzejson is in the chair and the customer is picking up the scissors.',
        ]
      )
    ),
    scene(
      'Dlaczego pan Rudek odbierze pizzę?',
      {
        listen:
          'Słucham? Nie, pani Karolina mieszka piętro wyżej. Pizza? Nic nie zamawiałem. Z tuńczykiem? Chwileczkę, już schodzę. Odbiorę ją za panią Karolinę.',
        actor: 'rudek',
      },
      ['Karolina go o to poprosiła.', 'Sam ją zamówił.', 'Ma ochotę na tuńczyka.'],
      2,
      [
        'Домофон опять перепутал квартиры. После какого слова Рудек передумал?',
        'The intercom has mixed up the flats again. Which word changed his mind?',
      ],
      [
        'Odbiorę za panią Karolinę – заберу вместо Каролины. Помогать он не спешил, пока не услышал z tuńczykiem, «с тунцом». До третьего этажа пицца не доедет.',
        'Odbiorę za panią Karolinę: I’ll take it in for Karolina. He was in no hurry to help until he heard z tuńczykiem, “with tuna”. That pizza will never reach the second floor.',
      ]
    ),
    harder(
      scene(
        'Kto naprawdę zmywa w tym domu?',
        {
          listen:
            'Dzień dobry, tu Teodor. Zmywamy z Karoliną na zmianę: ona w dni parzyste, ja w nieparzyste. Dziwnym trafem w dni parzyste zawsze jemy w restauracji.',
          actor: 'teodor',
        },
        ['Tylko Teodor.', 'Tylko Karolina.', 'Oboje tak samo często.'],
        0,
        [
          'Чья очередь в чётные дни? И где они тогда ужинают?',
          'Whose turn is it on even days? And where do they eat then?',
        ],
        [
          'Dni parzyste – чётные дни, очередь Каролины. Но именно тогда мыть нечего. Dziwnym trafem – «по странному совпадению».',
          'Dni parzyste are even days, Karolina’s turn. That’s exactly when there’s nothing to wash up. Dziwnym trafem: “by a strange coincidence”.',
        ]
      )
    ),
  ],
  // 10. Whose turn it is, inside a longer sentence
  [
    easier(
      tiles(
        ['Делай вид, что не знаешь, чья очередь!', 'Pretend you don’t know whose turn it is!'],
        ['Udawaj, że nie wiesz, czyja kolej!'],
        'czyj wiedzieć kolei',
        [
          'Гора посуды, шаги в коридоре. После że – форма «ты».',
          'A mountain of dishes, footsteps in the hall. After że you need a “you” form.',
        ],
        [
          'Że nie wiesz, czyja kolej: и внутри фразы «чья» – это czyja. План хорош, но у мамы есть график.',
          'Że nie wiesz, czyja kolej: inside a longer sentence, “whose” is still czyja. A good plan, except that Mum’s got the rota.',
        ]
      )
    ),
    tiles(
      [
        'Посмотри в графике, чья сегодня очередь кормить крокодила.',
        'Check the rota to see whose turn it is to feed the crocodile today.',
      ],
      ['Sprawdź w grafiku', 'W grafiku sprawdź'].flatMap((look) =>
        [
          'czyja dziś kolej karmić krokodyla',
          'czyja kolej dziś karmić krokodyla',
          'czyja kolej karmić dziś krokodyla',
          'czyja kolej karmić krokodyla dziś',
          'czyja dziś kolej krokodyla karmić',
        ].map((whose) => look + ', ' + whose + '.')
      ),
      'czyj karmi krokodyl',
      [
        'Зоопарк, утро понедельника, никто не спешит. Кормить кого? Винительный падеж.',
        'Monday morning at the zoo, and nobody’s in a hurry. Feed whom? That’s the accusative.',
      ],
      [
        'Czyja kolej + инфинитив: karmić krokodyla. У живых существ мужского рода в винительном падеже -a. Крокодил знает график наизусть.',
        'Czyja kolej takes an infinitive: karmić krokodyla. Masculine animals get an -a in the accusative. The crocodile knows the rota by heart.',
      ]
    ),
    harder(
      tiles(
        [
          'Автоответчик говорит, что моя очередь подойдёт через сорок минут, и снова включает Вивальди.',
          'The recorded voice says my turn will come in forty minutes and puts Vivaldi on again.',
        ],
        [
          'moja kolej przyjdzie za czterdzieści minut',
          'za czterdzieści minut przyjdzie moja kolej',
          'przyjdzie moja kolej za czterdzieści minut',
          'za czterdzieści minut moja kolej przyjdzie',
          'moja kolej za czterdzieści minut przyjdzie',
          'przyjdzie za czterdzieści minut moja kolej',
        ].flatMap((wait) =>
          [
            'znowu puszcza Vivaldiego',
            'puszcza znowu Vivaldiego',
            'puszcza Vivaldiego znowu',
            'znowu Vivaldiego puszcza',
            'Vivaldiego znowu puszcza',
          ].map((music) => 'Automat mówi, że ' + wait + ', i ' + music + '.')
        ),
        'mój minuty Vivaldi',
        [
          'Горячая линия банка. Фамилия композитора по-польски склоняется.',
          'You’re on hold. In Polish, even a composer’s surname changes its ending.',
        ],
        [
          'Moja kolej przyjdzie – моя очередь подойдёт, puszczać Vivaldiego – включать Вивальди. Это «Времена года», и ты услышишь все четыре.',
          'Moja kolej przyjdzie: my turn will come. Puszczać Vivaldiego: to put Vivaldi on. It’s “The Four Seasons”, and you’ll be hearing all of them.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'ani razu się nie pokłóciliśmy': ['ни разу не поссорились', 'we’ve never once had a row'],
  'bardzo wygodny': ['очень удобное', 'very comfortable'],
  czosnkiem: ['чесноком', 'garlic'],
  'dni parzyste': ['чётные дни', 'even days'],
  dokładkę: ['добавку', 'a second helping'],
  dopisał: ['дописал', 'added'],
  'dyrektorem banku': ['директор банка', 'a bank director'],
  'dziwnym trafem': ['по странному совпадению', 'by a strange coincidence'],
  dzwonek: ['звонок', 'the bell'],
  'dzień po twojej zupie': ['на следующий день после твоего супа', 'the day after your soup'],
  fotelu: ['кресле', 'armchair'],
  gotować: ['готовить', 'cook'],
  gotuję: ['готовлю', 'I’m cooking'],
  grafiku: ['графике', 'the rota'],
  haker: ['хакер', 'a hacker'],
  hamuje: ['тормозит', 'brakes'],
  hasła: ['пароль', 'the password'],
  jemy: ['едим', 'we eat'],
  'jesteśmy dziesięć lat po ślubie': ['мы женаты десять лет', 'we’ve been married for ten years'],
  'już schodzę': ['уже спускаюсь', 'I’m on my way down'],
  kareta: ['карета', 'the coach'],
  'kareta zamieni się': ['карета превратится', 'the coach will turn'],
  karoliną: ['Каролиной', 'Karolina'],
  'kiedy prowadzę': ['когда я за рулём', 'when I’m driving'],
  klientem: ['клиентом', 'a customer'],
  'kolegę z podstawówki': ['приятеля из начальной школы', 'a friend from primary school'],
  'kolej na mnie': ['моя очередь', 'my turn'],
  kopciuszku: ['Золушка', 'Cinderella'],
  miejscami: ['местами', 'places'],
  'mieszka piętro wyżej': ['живёт этажом выше', 'lives one floor up'],
  'na urlopie': ['в отпуске', 'on holiday'],
  nasza: ['наша', 'our'],
  nauczyciel: ['учитель', 'the teacher'],
  'nic nie zamawiałem': ['я ничего не заказывал', 'I didn’t order anything'],
  'nie ma czym': ['нечем', 'has nothing to do it with'],
  'nie może': ['не может', 'can’t'],
  nieparzyste: ['нечётные', 'odd ones'],
  'nowe konto': ['новый счёт', 'a new account'],
  'od tej pary': ['от этой пары', 'from this couple'],
  odbierze: ['заберёт', 'will take'],
  odbiorę: ['заберу', 'I’ll take'],
  'ona tylko patrzy': ['она только смотрит', 'it just looks on'],
  'oni pukają': ['они стучат', 'they’re knocking'],
  pamiętasz: ['помнишь', 'remember'],
  'pani karolina': ['пани Каролина', 'Ms Karolina'],
  pizza: ['пицца', 'the pizza'],
  'po kolei': ['по порядку, одного за другим', 'one after another'],
  'poprosić o': ['попросить', 'to ask for'],
  'przepraszam pierwsza': ['извиняюсь первой', 'apologise first'],
  'pytał nas': ['спрашивал нас', 'was testing us'],
  sąsiadami: ['соседями', 'neighbours'],
  sekret: ['секрет', 'the secret'],
  'się nie zmienił': ['не изменился', 'hasn’t changed'],
  'się nie zmieniło': ['не изменилось', 'hasn’t changed'],
  'się zamieniać': ['меняться', 'to swap'],
  'siedzi obok': ['сидит рядом', 'sits next to me'],
  spotkałem: ['я встретил', 'I met'],
  'tego małżeństwa': ['этого брака', 'of this marriage'],
  'teraz to my': ['теперь уже мы', 'now we’re the ones'],
  tupiemy: ['топаем', 'stomping'],
  'tylko po co': ['только зачем', 'but why'],
  upiekła: ['испекла', 'has baked'],
  'w dzień': ['днём', 'during the day'],
  'w restauracji': ['в ресторане', 'at a restaurant'],
  'wpisze je': ['введёт его', 'will type it in'],
  'z historii': ['по истории', 'on history'],
  'z łóżka korzystamy': ['кроватью пользуемся', 'we use the bed'],
  'z tuńczykiem': ['с тунцом', 'with tuna'],
  'za panią karolinę': ['вместо пани Каролины', 'for Karolina, in her place'],
  'zamienimy się': ['поменяемся', 'shall we swap'],
  'zamieniliśmy się': ['мы поменялись', 'we’ve swapped'],
  zaproponował: ['предложил', 'suggested, offered'],
  'zmywa w tym domu': ['моет посуду в этом доме', 'does the washing-up in this house'],
  zmywam: ['мою посуду', 'I’m washing up'],
  zmywasz: ['моешь посуду', 'you wash up'],
};
