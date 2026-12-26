import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, tiles, type Draft } from '../../author.ts';

/** Both halves of a sentence have their natural orders, and any two of them go together. */
const halves = (first: string[], second: string[]) =>
  first.flatMap((a) => second.map((b) => a + ', ' + b + '.'));

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Chętnie bym…, ale: somebody would love to, and it means no
  [
    easier(
      meaning(
        'Co Karolinie nie pasuje?',
        {
          lines: [
            ['dzejson', 'Zatańczymy?'],
            ['karolina', 'Chętnie bym zatańczyła, ale z tobą?'],
          ],
        },
        'chętnie bym',
        ['Muzyka do tańca.', 'Partner do tańca.', 'Pora rozpoczęcia tańców.'],
        1,
        [
          'На какой части приглашения она останавливается после ale?',
          'Which part of the invitation does she question after ale?',
        ],
        [
          'Chętnie bym zatańczyła значит «я бы с радостью потанцевала». Вопрос ale z tobą? выражает сомнение именно в выборе партнёра.',
          'Chętnie bym zatańczyła means “I’d love to dance”. Ale z tobą? questions the choice of partner.',
        ]
      )
    ),
    meaning(
      'Jak pan Rudek tłumaczy swoją odmowę?',
      {
        lines: [
          ['szarlotka', 'Panie Rudku, proszę otworzyć! Wiem, że pan tam jest!'],
          ['rudek', 'Chętnie bym otworzył, ale nie ma mnie w domu.'],
        ],
      },
      'chętnie bym',
      ['Nie ma go w domu.', 'Nie ma klucza.', 'Nie zna hasła.'],
      0,
      ['Какую причину Рудек называет после ale?', 'What reason does Rudek give after ale?'],
      [
        'Chętnie bym otworzył, ale… звучит как вежливый отказ. Рудек отвечает из квартиры, в которой его, по его же словам, нет.',
        'Chętnie bym otworzył, ale… sounds like a polite refusal. Rudek answers from inside the very flat he claims to be away from.',
      ]
    ),
    harder(
      meaning(
        'Co zrobił student?',
        {
          lines: [
            ['dzejson', 'Panie profesorze, co pan sądzi o mojej pracy?'],
            [
              'professor',
              'Chętnie bym panu postawił piątkę, ale tę pracę napisałem ja. Trzydzieści lat temu.',
            ],
          ],
        },
        'chętnie bym',
        ['Dostał najlepszą ocenę.', 'Oddał pracę za późno.', 'Skopiował cudzą pracę.'],
        2,
        [
          'Вслушайся: кто написал эту работу и когда?',
          'Listen out for who wrote the essay, and when.',
        ],
        [
          'Chętnie bym postawił – «я бы с радостью поставил», но пятёрки не будет: студент списал у самого профессора. В хорошем вкусе ему не откажешь.',
          'Chętnie bym postawił: he’d love to give him a five, the top mark, but the student has copied the professor’s own essay. You can’t fault his taste.',
        ]
      )
    ),
  ],
  // 2. Chętnie byśmy: the ending for “we” leaves the verb and joins by
  [
    easier(
      tiles(
        [
          'Мы бы с радостью заплатили, но официант исчез.',
          'We’d gladly pay, but the waiter’s vanished.',
        ],
        [
          'Chętnie byśmy zapłacili, ale kelner zniknął.',
          'Chętnie byśmy zapłacili, ale zniknął kelner.',
        ],
        'by zapłacić zniknęli',
        [
          'Пальто надеты, деньги на столе. Что добавляет к by слово «мы»?',
          'Coats on, cash on the table. What does “we” add to by?',
        ],
        [
          'Окончание -śmy прицепляется к by, а не к глаголу: byśmy zapłacili. Официант появится, как только компания двинется к двери.',
          'The -śmy ending hangs on to by, not to the verb: byśmy zapłacili. The waiter will reappear the moment you head for the door.',
        ]
      )
    ),
    tiles(
      [
        'Мы бы с радостью тебе поверили, но мы видели фотографии.',
        'We’d love to believe you, but we’ve seen the photos.',
      ],
      halves(
        ['Chętnie byśmy ci uwierzyli', 'Chętnie ci byśmy uwierzyli', 'Chętnie byśmy uwierzyli ci'],
        ['ale widzieliśmy zdjęcia', 'ale zdjęcia widzieliśmy']
      ),
      'uwierzyliśmy cię zdjęć',
      [
        'Друг клянётся, что весь отпуск сидел на диете. Следи за -śmy: в каждой половине у него своё место.',
        'A friend swears he stuck to his diet all holiday. Watch -śmy: it sits somewhere different in each half.',
      ],
      [
        'By забирает -śmy у глагола: byśmy uwierzyli. А где by нет, окончание, как и торт на снимке, остаётся на месте: widzieliśmy.',
        'By takes -śmy away from the verb: byśmy uwierzyli, but widzieliśmy. And uwierzyć needs the dative: ci, not cię.',
      ]
    ),
    harder(
      tiles(
        [
          'Мы бы с радостью поели рыбы на море, но банк отказал нам в кредите.',
          'We’d love to eat fish at the seaside, but the bank has refused us a loan.',
        ],
        halves(
          [
            'Chętnie byśmy zjedli rybę nad morzem',
            'Chętnie byśmy zjedli nad morzem rybę',
            'Chętnie byśmy nad morzem zjedli rybę',
            'Chętnie byśmy rybę zjedli nad morzem',
            'Chętnie byśmy rybę nad morzem zjedli',
            'Chętnie byśmy nad morzem rybę zjedli',
            'Nad morzem chętnie byśmy zjedli rybę',
            'Rybę chętnie byśmy zjedli nad morzem',
            'Rybę nad morzem chętnie byśmy zjedli',
          ],
          [
            'ale bank odmówił nam kredytu',
            'ale bank nam odmówił kredytu',
            'ale bank nam kredytu odmówił',
            'ale bank kredytu nam odmówił',
            'ale nam bank odmówił kredytu',
            'ale nam bank kredytu odmówił',
            'ale kredytu nam bank odmówił',
            'ale kredytu bank nam odmówił',
            'ale kredytu odmówił nam bank',
          ]
        ),
        'nas kredyt morze',
        [
          'Отказал кому и в чём? В польском это два падежа и ни одного предлога.',
          'The bank refused whom, and what? Odmówić needs two different cases.',
        ],
        [
          'Odmówić komu czego: nam kredytu. А счета из балтийских ресторанов поляки зовут paragony grozy, «чеки ужасов».',
          'Odmówić takes a dative and a genitive: nam kredytu. Poles have a name for seaside restaurant bills: paragony grozy, “horror receipts”.',
        ]
      )
    ),
  ],
  // 3. Bym, byśmy and the past form after them
  [
    easier(
      gap(
        'Ja chętnie ___ schudł, ale mama gotuje.',
        ['bym', 'byś', 'by'],
        0,
        [
          'Из кухни пахнет голубцами. Кто здесь подлежащее?',
          'Something smells wonderful in the kitchen. Who’s the subject here?',
        ],
        [
          'Ja – bym, ty – byś, on – просто by. Диета начнётся, как только мама уедет в отпуск.',
          'Ja takes bym, ty takes byś, and “he” or “she” takes plain by. The diet starts as soon as Mum goes on holiday.',
        ]
      )
    ),
    gap(
      'Jestem trenerką. Chętnie bym ___ windą, ale klienci patrzą.',
      ['pojechał', 'pojadę', 'pojechała'],
      2,
      ['Кто здесь мечтает о лифте: он или она?', 'Who’s dreaming of the lift here, him or her?'],
      [
        'После bym – форма прошедшего времени, а trenerka – женщина: bym pojechała. Ехать, между прочим, всего на третий этаж.',
        'Bym goes with the past form, and a trenerka is a woman: bym pojechała. It’s only two floors up, by the way.',
      ]
    ),
    harder(
      gap(
        'Żona i ja chętnie ___ pojechali na wakacje osobno, ale mamy tylko jedną walizkę.',
        ['by', 'byśmy', 'bym'],
        1,
        ['Замени żona i ja одним словом.', 'Swap żona i ja for a single word.'],
        [
          'Żona i ja – это my, поэтому byśmy pojechali. Osobno – «порознь», но иногда один чемодан спасает брак.',
          'Żona i ja adds up to “we”, so it’s byśmy pojechali. Osobno is “separately”, but sometimes a suitcase saves a marriage.',
        ]
      )
    ),
  ],
  // 4. Innym razem: at another time, or a gentle no
  [
    easier(
      meaning(
        'Co tata mówi synkowi?',
        { context: 'Basen zamknięty. Może innym razem, kapitanie!' },
        'innym razem',
        ['Popływasz gdzie indziej.', 'Popływasz innego dnia.', 'Popływasz razem ze mną.'],
        1,
        [
          'На двери замок, а капитан уже в ластах. Innym – это о времени или о месте?',
          'The door’s locked, and the captain’s already in his flippers. Is innym about time or place?',
        ],
        [
          'Innym razem – «в другой раз», то есть не сегодня. Само по себе razem значит «вместе», а о другом месте сказали бы gdzie indziej.',
          'Innym razem is “another time”, so not today. On its own, razem means “together”, and another place would be gdzie indziej.',
        ]
      )
    ),
    meaning(
      'Co postanowił pracownik?',
      { context: 'Szef właśnie kopnął drukarkę. O urlop poproszę innym razem.' },
      'innym razem',
      ['Zapytać szefa jeszcze raz.', 'Zrezygnować z urlopu.', 'Poczekać na lepszy dzień.'],
      2,
      [
        'Принтер уже получил своё. Стоит ли сейчас стучаться к шефу?',
        'The printer’s already had it. Is this the moment to knock on the boss’s door?',
      ],
      [
        'Innym razem – «в другой раз», когда шеф остынет. Отпуск от этого никуда не денется, а «ещё раз» было бы jeszcze raz.',
        'Innym razem is “another time”, once the boss has cooled down. The holiday’s still on the cards, and “once more” would be jeszcze raz.',
      ]
    ),
    harder(
      meaning(
        'Co wiemy o nowej fryzurze?',
        {
          listen:
            'Gotowe! Lusterko podam pani innym razem, najlepiej za miesiąc. Ma pani może czapkę?',
          actor: 'dzejson',
        },
        'innym razem',
        ['Że się nie udała.', 'Że zachwyciła klientkę.', 'Że będzie gotowa za miesiąc.'],
        0,
        [
          'Обычно парикмахеры сами спешат поднести зеркало.',
          'Hairdressers usually can’t wait to hold up the mirror.',
        ],
        [
          'Innym razem – «в другой раз», то есть только не сейчас. А вопрос о шапке – это уже чистосердечное признание.',
          'Innym razem is “another time”, as in any time but now. And asking about a hat is as good as a confession.',
        ]
      )
    ),
  ],
  // 5. Dzięki, że… and a verb
  [
    easier(
      tiles(
        [
          'Спасибо, что ты есть! У тебя есть машина?',
          'Thanks for being there! Have you got a car?',
        ],
        ['Dzięki, że jesteś! Masz samochód?', 'Dzięki, że jesteś! Samochód masz?'],
        'jest mieć samochodu',
        [
          'Сначала от души, потом по делу. «У тебя есть» по-польски – один глагол.',
          'First from the heart, then down to business. Where English has “for being”, Polish has że and a verb.',
        ],
        [
          'После dzięki, że идёт обычный глагол: dzięki, że jesteś. Так говорят самым близким, особенно в день переезда.',
          'Dzięki, że takes an ordinary verb: dzięki, że jesteś. You say it to your nearest and dearest, especially on moving day.',
        ]
      )
    ),
    tiles(
      [
        'Спасибо, что испекла хлеб, папа уже ищет пилу.',
        'Thanks for baking the bread, Dad’s already looking for a saw.',
      ],
      halves(
        ['Dzięki, że upiekłaś chleb', 'Dzięki, że chleb upiekłaś'],
        [
          'tata już szuka piły',
          'tata szuka już piły',
          'tata już piły szuka',
          'tata piły już szuka',
          'już tata szuka piły',
          'już tata piły szuka',
          'piły tata już szuka',
          'piły już tata szuka',
          'piły już szuka tata',
        ]
      ),
      'upiekła piłę szukać',
      [
        'Хлебный нож уже сломался. «Испекла» – это «ты» или «она»? И какой падеж нужен после szukać?',
        'The bread knife’s already snapped. You’re talking to the baker, and the verb has to show it. Which case follows szukać?',
      ],
      [
        'Upiekłaś говорят в лицо, upiekła – о ком-то третьем. А после szukać нужен родительный падеж: szuka piły. Зачерстветь этому хлебу, по крайней мере, уже не грозит.',
        'Upiekłaś is “you baked”, upiekła is “she baked”. And szukać takes the genitive: szuka piły. On the bright side, this loaf will never go stale.',
      ]
    ),
    harder(
      tiles(
        [
          'Ребята, спасибо, что не смеялись над моим польским, когда я заказал кота вместо котлеты.',
          'Thanks, everyone, for not laughing at my Polish when I ordered a cat instead of a cutlet.',
        ],
        [
          ...halves(
            [
              'Dzięki, że nie śmialiście się z mojego polskiego',
              'Dzięki, że się nie śmialiście z mojego polskiego',
              'Dzięki, że się z mojego polskiego nie śmialiście',
              'Dzięki, że z mojego polskiego się nie śmialiście',
              'Dzięki, że z mojego polskiego nie śmialiście się',
            ],
            [
              'kiedy zamówiłem kota zamiast kotleta',
              'kiedy zamiast kotleta zamówiłem kota',
              'kiedy zamówiłem zamiast kotleta kota',
              'kiedy kota zamówiłem zamiast kotleta',
              'kiedy kota zamiast kotleta zamówiłem',
              'kiedy zamiast kotleta kota zamówiłem',
            ]
          ),
          'Dzięki, że kiedy zamówiłem kota zamiast kotleta, nie śmialiście się z mojego polskiego.',
          'Dzięki, że kiedy zamiast kotleta zamówiłem kota, nie śmialiście się z mojego polskiego.',
        ],
        'śmiali moim kotlet',
        [
          'По-русски смеются над чем-то, а по-польски – z czegoś. И спасибо здесь не одному человеку.',
          'To laugh at something is śmiać się z czegoś. And you’re thanking more than one person.',
        ],
        [
          'Z mojego polskiego, zamiast kotleta: и śmiać się z, и zamiast требуют родительного падежа. Кот, к счастью, не обиделся.',
          'Śmiać się z and zamiast both take the genitive: z mojego polskiego, zamiast kotleta. Luckily, the cat took it well.',
        ]
      )
    ),
  ],
  // 6. Dzięki, że…: the link, and whom we thank
  [
    easier(
      gap(
        'Dzięki, ___ nie pytasz, ile zapłaciłam.',
        ['za', 'żeby', 'że'],
        2,
        [
          'После пропуска идёт глагол, а не вещь.',
          'What comes after the gap is a verb, not a thing.',
        ],
        [
          'С глаголом – dzięki, że nie pytasz, а с существительным – dzięki za pomoc. И вообще, всё было со скидкой.',
          'With a verb it’s dzięki, że nie pytasz, and with a noun dzięki za pomoc. And anyway, it was all in the sale.',
        ]
      )
    ),
    gap(
      'Dzięki, że ___ psa, synku. Tylko dlaczego wracasz z dwoma?',
      ['wyprowadziłeś', 'wyprowadził', 'wyprowadziłaś'],
      0,
      ['Говорят с сыном, а не о сыне.', 'You’re talking to your son, not about him.'],
      [
        'Сыну – wyprowadziłeś, дочери – wyprowadziłaś, а wyprowadził – это «он выгулял». Откуда вторая собака, грамматика не объясняет.',
        'To a son it’s wyprowadziłeś, to a daughter wyprowadziłaś, while wyprowadził is “he took it for a walk”. Where the second dog came from is beyond grammar.',
      ]
    ),
    harder(
      gap(
        'Dzięki, że ___ ze mnie sztangę. Bez was, dziewczyny, leżałbym pod nią do jutra.',
        ['zdjęliście', 'zdjęłyście', 'zdjęły'],
        1,
        [
          'Кому говорят спасибо? Ответ – во втором предложении.',
          'Who’s being thanked? The second sentence will tell you.',
        ],
        [
          'Женщинам говорят zdjęłyście, а если в компании есть хоть один мужчина – zdjęliście. Zdjęły – это «они сняли», а здесь «вы».',
          'To women it’s zdjęłyście, but with even one man in the group it’s zdjęliście. Zdjęły is “they took off”, and this is “you”.',
        ]
      )
    ),
  ],
  // 7. Ominąć: it passes somebody by
  [
    easier(
      meaning(
        'Co mówi Szarlotka?',
        { lines: [['szarlotka', 'Śpisz? Ominie cię wschód słońca!']] },
        'ominie cię',
        [
          'Prześpisz wschód słońca.',
          'Wschód słońca już przegapiliśmy.',
          'Obudzę cię przed wschodem słońca.',
        ],
        0,
        [
          'Послушай, о чём предупреждает форма ominie.',
          'Listen for the warning conveyed by ominie.',
        ],
        [
          'Ominie cię wschód słońca – «рассвет пройдёт мимо тебя»: он состоится, но без тебя. Из-под одеяла это звучит вполне терпимо.',
          'Ominie cię wschód słońca is “you’ll miss the sunrise”: it’ll go ahead, just without you. From under the duvet, that sounds quite acceptable.',
        ]
      )
    ),
    meaning(
      'Czego żałuje Karolina?',
      {
        lines: [
          [
            'karolina',
            'Wróciłam z urlopu. Ominęły mnie dwa zebrania i jedna plotka. Zebrań nie żałuję.',
          ],
        ],
      },
      'ominęły mnie',
      [
        'Że była na dwóch zebraniach.',
        'Że nie usłyszała plotki.',
        'Że opowiedziała plotkę na zebraniu.',
      ],
      1,
      [
        'О собраниях она не горюет. Что остаётся?',
        'She isn’t losing any sleep over the meetings. So what’s left?',
      ],
      [
        'Ominęły mnie – «прошли мимо меня»: и собрания, и сплетня случились без Каролины. Протоколы собраний ей пришлют, а сплетни никто не протоколирует.',
        'Ominęły mnie: it all happened without her. She’ll get the minutes of the meetings, but nobody takes minutes of the gossip.',
      ]
    ),
    harder(
      meaning(
        'Co pan Rudek mówi o filmie?',
        {
          listen:
            'Byłem w kinie. Zasnąłem na reklamach, obudziłem się na napisach. Nic mnie nie ominęło.',
          actor: 'rudek',
        },
        'nic mnie nie ominęło',
        ['Że obejrzał go do końca.', 'Że obejrzy go jeszcze raz.', 'Że nie ma czego żałować.'],
        2,
        [
          'Реклама – до фильма, титры – после. А что было между ними?',
          'Adverts come before the film and credits after it. What happened in between?',
        ],
        [
          'Nic mnie nie ominęło – «я ничего не потерял». Фильм Рудек проспал от начала до конца и остался доволен.',
          'Nic mnie nie ominęło: I didn’t miss a thing. Rudek slept through the whole film and reckons that’s the best way to see it.',
        ]
      )
    ),
  ],
  // 8. Niestety and plans for a time
  [
    easier(
      tiles(
        ['У тебя уже есть планы на новогоднюю ночь?', 'Do you have plans for New Year’s Eve yet?'],
        [
          'Masz już plany na sylwestra?',
          'Już masz plany na sylwestra?',
          'Masz już na sylwestra plany?',
          'Masz na sylwestra już plany?',
          'Masz plany już na sylwestra?',
          'Na sylwestra masz już plany?',
          'Na sylwestra już masz plany?',
          'Plany na sylwestra już masz?',
          'Plany na sylwestra masz już?',
          'Plany masz już na sylwestra?',
        ],
        'sylwester planów mieć',
        [
          'Новогодняя ночь по-польски носит мужское имя. И склоняется как имя.',
          'New Year’s Eve has a man’s name in Polish, and it declines like one.',
        ],
        [
          'Na sylwestra – винительный падеж, будто речь о человеке. Готовь ответ: спрашивать об этом поляки начинают в октябре.',
          'Na sylwestra is accusative, as if it were a person. Have an answer ready: Poles start asking in October.',
        ]
      )
    ),
    tiles(
      [
        'К сожалению, даже на этом острове есть связь.',
        'Unfortunately, there’s a signal even on this island.',
      ],
      [
        'Niestety nawet na tej wyspie jest zasięg.',
        'Niestety nawet na tej wyspie zasięg jest.',
        'Niestety jest zasięg nawet na tej wyspie.',
        'Niestety zasięg jest nawet na tej wyspie.',
        'Niestety zasięg nawet na tej wyspie jest.',
        'Nawet na tej wyspie jest niestety zasięg.',
        'Nawet na tej wyspie niestety jest zasięg.',
        'Nawet na tej wyspie zasięg niestety jest.',
        'Nawet na tej wyspie jest zasięg, niestety.',
        'Zasięg jest niestety nawet na tej wyspie.',
        'Zasięg niestety jest nawet na tej wyspie.',
        'Zasięg niestety nawet na tej wyspie jest.',
        'Zasięg jest nawet na tej wyspie, niestety.',
        'Jest niestety zasięg nawet na tej wyspie.',
        'Jest zasięg nawet na tej wyspie, niestety.',
      ],
      'wyspę ten zasięgu',
      [
        'Шеф уже набирает номер. Остров по-польски – «она», и вопрос здесь «где?».',
        'The boss is already dialling. Wyspa is feminine, and the question is “where?”.',
      ],
      [
        'Na tej wyspie – местный падеж. Обычно вздыхают niestety nie ma zasięgu, но не те, кто прячется здесь от начальника.',
        'Na tej wyspie is locative. People usually sigh niestety nie ma zasięgu, but not the ones hiding from their boss.',
      ]
    ),
    harder(
      tiles(
        [
          'К сожалению, у родителей уже есть планы на мой отпуск, ведь забор сам себя не покрасит.',
          'Unfortunately, my parents already have plans for my holiday, because the fence won’t paint itself.',
        ],
        halves(
          [
            'Niestety rodzice mają już plany na mój urlop',
            'Niestety rodzice już mają plany na mój urlop',
            'Niestety rodzice mają już na mój urlop plany',
            'Niestety rodzice już mają na mój urlop plany',
            'Niestety rodzice na mój urlop mają już plany',
            'Niestety rodzice na mój urlop już mają plany',
            'Niestety na mój urlop rodzice mają już plany',
            'Niestety na mój urlop rodzice już mają plany',
            'Niestety plany na mój urlop mają już rodzice',
            'Niestety plany na mój urlop rodzice już mają',
            'Rodzice niestety mają już plany na mój urlop',
            'Rodzice niestety już mają plany na mój urlop',
            'Rodzice mają już niestety plany na mój urlop',
            'Rodzice mają niestety już plany na mój urlop',
            'Na mój urlop rodzice mają już niestety plany',
            'Na mój urlop rodzice niestety mają już plany',
          ],
          [
            'bo płot sam się nie pomaluje',
            'bo płot się sam nie pomaluje',
            'bo płot nie pomaluje się sam',
            'bo płot się nie pomaluje sam',
            'bo sam się płot nie pomaluje',
            'bo sam płot się nie pomaluje',
            'bo się płot sam nie pomaluje',
            'bo się sam płot nie pomaluje',
          ]
        ),
        'planów samo pomalować',
        [
          'Мама уже купила краску. Планы на что? А sam или samo, подскажет род слова płot.',
          'Mum’s already bought the paint. Plans for what? And the gender of płot will tell you whether it’s sam or samo.',
        ],
        [
          'Płot – «он», поэтому sam się nie pomaluje. О делах вообще говорят samo się nie zrobi, «само не сделается». Кисть родители вручат прямо на пороге.',
          'Płot is masculine, so it’s sam się nie pomaluje. About jobs in general, Poles say samo się nie zrobi, “it won’t do itself”. Your parents will be waiting at the door with a brush.',
        ]
      )
    ),
  ],
  // 9. Plain by: he, she and they
  [
    easier(
      gap(
        'Kot chętnie ___ przeprosił, ale jest kotem.',
        ['bym', 'byś', 'by'],
        2,
        [
          'Сосиска ушла со стола сама. Виноват «я», «ты» или кто-то третий?',
          'The sausage left the table all by itself. Is the culprit “I”, “you” or a third party?',
        ],
        [
          'Кот – это «он», поэтому просто by: kot chętnie by przeprosił. Jest kotem – «он кот», других оправданий у него нет.',
          'The cat is “he”, so it’s plain by: kot chętnie by przeprosił. Ale jest kotem, “but he’s a cat”, is his entire defence.',
        ]
      )
    ),
    gap(
      'Goście chętnie ___ już poszli, ale pies śpi na ich butach.',
      ['byśmy', 'by', 'bym'],
      1,
      [
        'Гости – это «они». Нужно ли by окончание?',
        'The guests are “they”. Does by need an ending?',
      ],
      [
        'By одинаково для «он» и «они», меняется только глагол: gość by poszedł, goście by poszli. А собака спит себе дальше.',
        'By is the same for “he” and “they”, and only the verb changes: gość by poszedł, goście by poszli. And you know what they say about sleeping dogs.',
      ]
    ),
    harder(
      gap(
        'Każdy z nas chętnie ___ wysiadł, ale kolejka górska właśnie ruszyła.',
        ['by', 'bym', 'byśmy'],
        0,
        [
          'С чем согласуется wysiadł: с każdy или с nas?',
          'What does wysiadł agree with, każdy or nas?',
        ],
        [
          'Każdy z nas – «каждый из нас», то есть один человек: by wysiadł. «Мы» – это byśmy wysiedli, но выйти уже не успеет никто.',
          'Każdy z nas is “each of us”, so one person: by wysiadł. “We” would be byśmy wysiedli, but it’s too late for either.',
        ]
      )
    ),
  ],
  // 10. Chętnie by in sentences about other people
  [
    easier(
      tiles(
        [
          'Бабушка с радостью бы забыла, но она помнит.',
          'Grandma would gladly forget, but she remembers.',
        ],
        [
          'Babcia chętnie by zapomniała, ale pamięta.',
          'Babcia by chętnie zapomniała, ale pamięta.',
          'Chętnie by babcia zapomniała, ale pamięta.',
          'Chętnie by zapomniała babcia, ale pamięta.',
        ],
        'bym zapomnieć pamiętać',
        [
          'Любимую вазу разбили двадцать лет назад. Какое by подойдёт бабушке?',
          'Somebody broke her favourite vase twenty years ago. Which by does Grandma need?',
        ],
        [
          'Babcia – это ona, поэтому просто by, без окончания. Zapomnieć – забыть, pamiętać – помнить, особенно ту вазу.',
          'Babcia is ona, so by stays plain. Zapomnieć is to forget and pamiętać is to remember, especially that vase.',
        ]
      )
    ),
    tiles(
      [
        'Дядя не умеет играть, но с радостью бы нам что-нибудь сыграл.',
        'My uncle can’t play, but he’d gladly play us something.',
      ],
      halves(
        [
          'Wujek nie umie grać',
          'Wujek grać nie umie',
          'Grać wujek nie umie',
          'Nie umie wujek grać',
        ],
        [
          'ale chętnie by nam coś zagrał',
          'ale chętnie coś by nam zagrał',
          'ale chętnie by coś nam zagrał',
          'ale chętnie by zagrał nam coś',
          'ale chętnie by nam zagrał coś',
          'ale chętnie nam by coś zagrał',
          'ale by nam chętnie coś zagrał',
          'ale by nam coś chętnie zagrał',
          'ale by chętnie nam coś zagrał',
          'ale by chętnie coś nam zagrał',
          'ale by coś nam chętnie zagrał',
          'ale by nam chętnie zagrał coś',
          'ale coś by nam chętnie zagrał',
          'ale coś chętnie by nam zagrał',
          'ale nam chętnie by coś zagrał',
          'ale nam by chętnie coś zagrał',
        ]
      ),
      'bym nas umieć',
      [
        'Дядя уже тянется к гитаре. Короткие by и nam любят стоять поближе к chętnie.',
        'He’s already reaching for the guitar. Short words like by and nam like to stay close to chętnie.',
      ],
      [
        'Chętnie by nam coś zagrał: короткие слова обычно стоят перед глаголом. На этот раз ale никого не спасёт, концерт будет.',
        'Chętnie by nam coś zagrał: the short words usually go before the verb. This time ale, “but”, won’t save you: the concert’s going ahead.',
      ]
    ),
    harder(
      tiles(
        [
          'Учитель тоже с радостью бы прогулял уроки, но боится директрисы.',
          'The teacher would love to bunk off too, but he’s afraid of the headmistress.',
        ],
        halves(
          [
            'Nauczyciel też chętnie by poszedł na wagary',
            'Nauczyciel też by chętnie poszedł na wagary',
            'Nauczyciel chętnie by też poszedł na wagary',
            'Nauczyciel chętnie też by poszedł na wagary',
            'Nauczyciel by też chętnie poszedł na wagary',
            'Nauczyciel by chętnie też poszedł na wagary',
            'Nauczyciel na wagary też chętnie by poszedł',
            'Nauczyciel na wagary też by chętnie poszedł',
            'Nauczyciel też chętnie by na wagary poszedł',
            'Nauczyciel też by chętnie na wagary poszedł',
            'Nauczyciel też na wagary chętnie by poszedł',
            'Chętnie by nauczyciel też poszedł na wagary',
            'Chętnie by też nauczyciel poszedł na wagary',
            'Na wagary nauczyciel też chętnie by poszedł',
            'Na wagary nauczyciel też by chętnie poszedł',
            'Na wagary też chętnie by nauczyciel poszedł',
          ],
          ['ale boi się dyrektorki', 'ale się boi dyrektorki', 'ale dyrektorki się boi']
        ),
        'pójść wagarach dyrektorkę',
        [
          'По-польски на прогул идут, почти как на прогулку. А куда идут – это винительный падеж.',
          'In Polish you “go” bunking off, just as you go na spacer. So it’s the accusative.',
        ],
        [
          'Pójść na wagary – прогулять уроки, а bać się требует родительного падежа: dyrektorki. В первый день весны в Польше отмечают День прогульщика, Dzień Wagarowicza, но учителей на него не зовут.',
          'Pójść na wagary is to bunk off, and bać się takes the genitive: dyrektorki. Poland even has a Truants’ Day, Dzień Wagarowicza, on the first day of spring, but teachers aren’t invited.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  butach: ['ботинках', 'shoes'],
  'co zrobił': ['что сделал', 'what did … do'],
  drukarkę: ['принтер', 'the printer'],
  dwoma: ['двумя', 'two'],
  dziewczyny: ['девушки', 'girls'],
  filmie: ['фильме', 'the film'],
  fryzurze: ['причёске', 'haircut'],
  goście: ['гости', 'the guests'],
  gotuje: ['готовит', 'is cooking'],
  'jedną walizkę': ['один чемодан', 'one suitcase'],
  'jest kotem': ['он кот', 'he’s a cat'],
  'jestem trenerką': ['я тренер (женщина)', 'I’m a trainer (a woman)'],
  jutra: ['завтра', 'tomorrow'],
  'każdy z nas': ['каждый из нас', 'each of us'],
  kapitanie: ['капитан', 'Captain'],
  kinie: ['кино', 'the cinema'],
  klienci: ['клиенты', 'my clients'],
  'kolejka górska': ['американские горки', 'the roller coaster'],
  kopnął: ['пнул', 'has kicked'],
  lat: ['лет', 'years'],
  leżałbym: ['я бы лежал', 'I’d be lying'],
  lusterko: ['зеркальце', 'the hand mirror'],
  mama: ['мама', 'Mum'],
  'ma pani może': ['у вас случайно нет', 'do you happen to have'],
  mojej: ['моей', 'my'],
  najlepiej: ['лучше всего', 'ideally'],
  napisach: ['титрах', 'the credits'],
  'napisałem ja': ['написал я сам', 'I wrote myself'],
  nią: ['ней', 'it'],
  'nic mnie nie ominęło': ['я ничего не пропустил', 'I didn’t miss anything'],
  'nie ma mnie w domu': ['меня нет дома', 'I’m not at home'],
  nowej: ['новой', 'new'],
  'o urlop': ['об отпуске', 'for time off'],
  'obudziłem się': ['я проснулся', 'I woke up'],
  osobno: ['отдельно друг от друга', 'separately'],
  otworzyć: ['открыть', 'open'],
  otworzył: ['открыл', 'open'],
  'panu postawił piątkę': ['поставил вам пятёрку', 'give you a five, the top mark'],
  patrzą: ['смотрят', 'are watching'],
  'pies śpi': ['собака спит', 'the dog is asleep'],
  'podam pani': ['подам вам', 'I’ll hand you'],
  pojechali: ['поехали', 'go'],
  poproszę: ['попрошу', 'I’ll ask'],
  postanowił: ['решил', 'decided'],
  poszli: ['ушли', 'leave'],
  pracownik: ['сотрудник', 'the employee'],
  pracy: ['работе', 'work'],
  przeprosił: ['извинился', 'apologise'],
  pytasz: ['спрашиваешь', 'you’re asking'],
  reklamach: ['рекламе', 'the adverts'],
  ruszyła: ['тронулись', 'has set off'],
  'swoją odmowę': ['свой отказ', 'his refusal'],
  sądzi: ['думает, считает', 'thinks'],
  schudł: ['похудел', 'lose weight'],
  seans: ['сеанс', 'showing'],
  student: ['студент', 'the student'],
  synkowi: ['сыночку', 'to his little boy'],
  synku: ['сынок', 'son'],
  szef: ['начальник', 'the boss'],
  sztangę: ['штангу', 'the barbell'],
  tłumaczy: ['объясняет', 'explains'],
  śpisz: ['спишь', 'you’re asleep'],
  tata: ['папа', 'Dad'],
  temu: ['назад', 'ago'],
  'tę pracę': ['эту работу', 'this essay'],
  tobą: ['тобой', 'you'],
  trzydzieści: ['тридцать', 'thirty'],
  urlopu: ['отпуска', 'leave'],
  wakacje: ['каникулы, отпуск', 'holidays'],
  was: ['вас', 'you'],
  wiem: ['знаю', 'I know'],
  windą: ['на лифте', 'in the lift'],
  wracasz: ['возвращаешься', 'are you coming back'],
  wróciłam: ['я вернулась', 'I’ve come back'],
  'wschód słońca': ['рассвет, восход солнца', 'the sunrise'],
  wysiadł: ['вышел', 'get off'],
  'za miesiąc': ['через месяц', 'in a month'],
  zapłaciłam: ['я заплатила', 'I paid'],
  zasnąłem: ['я заснул', 'I fell asleep'],
  'ze mnie': ['с меня', 'off me'],
  zatańczymy: ['потанцуем', 'shall we dance'],
  zatańczyła: ['потанцевала', 'dance'],
  zebrania: ['собрания', 'meetings'],
  zebrań: ['собраний', 'the meetings'],
  zrobi: ['сделает', 'will do'],
  żałuje: ['жалеет', 'regrets'],
  żałuję: ['жалею', 'I regret'],
  'żona i ja': ['жена и я', 'my wife and I'],
};
