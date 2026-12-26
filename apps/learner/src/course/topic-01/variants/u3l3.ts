import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, sort, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Mieć na myśli: asking what somebody means
  [
    easier(
      tiles(
        ['Кажется, я знаю, кого ты имеешь в виду.', 'I think I know who you mean.'],
        [
          'Chyba wiem, kogo masz na myśli.',
          'Wiem chyba, kogo masz na myśli.',
          'Kogo masz na myśli, chyba wiem.',
        ],
        'kto kim myślisz',
        [
          'Kto здесь меняет форму. Речь о том, кто вечно паркуется сразу на двух местах.',
          'Kto changes its form here. It’s about that person who always parks across two spaces.',
        ],
        [
          'Mieć na myśli кого? – kogo, винительный падеж. Имя соседа можно и не называть.',
          'Mieć na myśli takes the accusative, so kto becomes kogo. No need to name names.',
        ]
      )
    ),
    tiles(
      [
        'Какую версию ты имеешь в виду, если они все окончательные?',
        'Which version do you mean if they’re all final?',
      ],
      [
        'Którą wersję masz na myśli, skoro wszystkie są ostateczne?',
        'Którą wersję masz na myśli, skoro ostateczne są wszystkie?',
        'Którą wersję masz na myśli, skoro są wszystkie ostateczne?',
        'Którą masz na myśli wersję, skoro wszystkie są ostateczne?',
        'Którą masz wersję na myśli, skoro wszystkie są ostateczne?',
        'Skoro wszystkie są ostateczne, którą wersję masz na myśli?',
        'Skoro ostateczne są wszystkie, którą wersję masz na myśli?',
        'Skoro wszystkie są ostateczne, którą masz na myśli wersję?',
      ],
      'wersja wszyscy ostateczna',
      [
        'В папке «финал», «финал 2» и «финал точно». И помни: wszyscy – только о людях.',
        'The folder has “final”, “final 2” and “final FINAL”. And remember, wszyscy is only for people.',
      ],
      [
        'Skoro – «раз уж»: причина всем известна. Какую версию? – którą wersję, винительный падеж.',
        'Skoro is “if” in the sense of “given that”. Wersja goes into the accusative: którą wersję.',
      ]
    ),
    harder(
      tiles(
        [
          'Что ты имеешь в виду, говоря, что это почти ничего не стоило?',
          'What do you mean when you say it cost next to nothing?',
        ],
        [
          'Co masz na myśli, mówiąc, że to prawie nic nie kosztowało?',
          'Co masz na myśli, mówiąc, że to nie kosztowało prawie nic?',
          'Co masz na myśli, mówiąc, że prawie nic to nie kosztowało?',
          'Co masz na myśli, mówiąc, że nie kosztowało to prawie nic?',
          'Co masz na myśli, mówiąc, że to nic prawie nie kosztowało?',
          'Co masz na myśli, mówiąc, że prawie nic nie kosztowało?',
          'Co masz na myśli, mówiąc, że nie kosztowało prawie nic?',
          'Mówiąc, że to prawie nic nie kosztowało, co masz na myśli?',
        ],
        'mówić niczym kosztować',
        [
          'Во дворе стоит новая яхта. А рядом с «ничего» нужно ещё одно отрицание, как и по-русски.',
          'There’s a brand-new yacht in the drive. And in Polish, “nothing” still needs a “not”.',
        ],
        [
          'Co masz na myśli, mówiąc…? – «что ты имеешь в виду, когда говоришь…?». Mówiąc – «говоря», форма одна для всех.',
          'Co masz na myśli, mówiąc…? is “what do you mean when you say…?”. Mówiąc, “saying”, is the same for everyone.',
        ]
      )
    ),
  ],
  // 2. Chodzi mi o: the preposition, the past, the accusative
  [
    easier(
      gap(
        'Ale tu śmierdzi! Chodzi mi ___ ser, a nie o twoje perfumy.',
        ['w', 'na', 'o'],
        2,
        [
          'Сравни обе половины второй фразы: они устроены одинаково.',
          'Compare the two halves of the second sentence. They work the same way.',
        ],
        [
          'Chodzi mi o ser, nie chodzi mi o perfumy: предлог всегда o, хотя по-русски «дело в». Про духи лучше уточнять сразу.',
          'Chodzi mi o ser, nie chodzi mi o perfumy: it’s always o. Not a moment too soon, either.',
        ]
      )
    ),
    gap(
      'Klientowi chyba ___ o coś innego, bo patrzy na projekt i płacze.',
      ['chodziło', 'chodził', 'chodzili'],
      0,
      ['В каком падеже стоит клиент?', 'Which case is the client in?'],
      [
        'Klientowi – дательный, значит, подлежащего нет, и в прошедшем времени всегда chodziło. Клиент явно имел в виду другое.',
        'Klientowi is dative, so there’s no subject, and the past is always chodziło. The client clearly had something else in mind.',
      ]
    ),
    harder(
      gap(
        'Klient: „Nikt nie czyta regulaminu do końca!” Bank: „Właśnie o ___ nam chodzi, proszę podpisać tutaj”.',
        ['tym', 'to', 'temu'],
        1,
        [
          'Вспомни вопрос: o co chodzi? или o czym chodzi?',
          'Think of the question: is it o co chodzi? or o czym chodzi?',
        ],
        [
          'Chodzi o to, но mówimy o tym. Właśnie o to nam chodzi – «именно это нам и нужно»: банк хотя бы честен.',
          'It’s chodzi o to, but mówimy o tym. Właśnie o to nam chodzi means “that’s exactly the idea”. At least the bank is honest.',
        ]
      )
    ),
  ],
  // 3. Dobrze rozumiem, że: a polite way to check
  [
    easier(
      tiles(
        ['Я правильно понимаю, что это была шутка?', 'Am I right that it was a joke?'],
        ['Dobrze rozumiem, że to był żart?', 'Dobrze rozumiem, że był to żart?'],
        'była żartu rozumieć',
        ['Никто не засмеялся. И какого рода żart?', 'Nobody laughed. And what gender is żart?'],
        [
          'Żart мужского рода, поэтому był, хотя по-русски «шутка была». Прежде чем обижаться, лучше уточнить.',
          'Żart is masculine, so it’s był. Always check before you take offence.',
        ]
      )
    ),
    tiles(
      [
        'Я правильно понимаю, что морковный пирог считается овощем?',
        'Am I right that carrot cake counts as a vegetable?',
      ],
      [
        'Dobrze rozumiem, że ciasto marchewkowe liczy się jako warzywo?',
        'Dobrze rozumiem, że ciasto marchewkowe się liczy jako warzywo?',
        'Dobrze rozumiem, że ciasto marchewkowe jako warzywo się liczy?',
        'Dobrze rozumiem, że marchewkowe ciasto liczy się jako warzywo?',
        'Dobrze rozumiem, że marchewkowe ciasto się liczy jako warzywo?',
        'Dobrze rozumiem, że jako warzywo liczy się ciasto marchewkowe?',
        'Dobrze rozumiem, że jako warzywo liczy się marchewkowe ciasto?',
      ],
      'warzywem liczyć marchewkowy',
      [
        'Диетолог тяжело вздыхает. А после jako падеж не такой, как в слове «овощем».',
        'Your dietitian is already sighing. The cake and the vegetable take the same case here.',
      ],
      [
        'Liczyć się jako – «считаться», а дальше именительный: jako warzywo. Надежда умирает последней.',
        'Liczyć się jako is “to count as”, and here the nominative follows: jako warzywo. Nice try, though.',
      ]
    ),
    harder(
      tiles(
        [
          'Если я правильно понимаю, эта машина такая дешёвая, потому что в ней нет двигателя?',
          'If I understand correctly, this car is so cheap because it hasn’t got an engine?',
        ],
        [
          'O ile dobrze rozumiem, ten samochód jest taki tani, bo nie ma silnika?',
          'O ile dobrze rozumiem, ten samochód jest taki tani, bo silnika nie ma?',
          'O ile dobrze rozumiem, ten samochód taki tani jest, bo nie ma silnika?',
          'O ile dobrze rozumiem, taki tani jest ten samochód, bo nie ma silnika?',
          'O ile rozumiem dobrze, ten samochód jest taki tani, bo nie ma silnika?',
          'Ten samochód, o ile dobrze rozumiem, jest taki tani, bo nie ma silnika?',
          'Ten samochód jest taki tani, bo nie ma silnika, o ile dobrze rozumiem?',
        ],
        'silnik tania ta',
        ['«Если» здесь – два коротких слова подряд.', '“If” is two short words here.'],
        [
          'O ile dobrze rozumiem звучит чуть официальнее, чем с jeśli. Samochód мужского рода: ten, tani. Зато бензина совсем не ест.',
          'O ile dobrze rozumiem is a touch more formal than jeśli. Nie ma takes the genitive: silnika. At least it’s cheap to run.',
        ]
      )
    ),
  ],
  // 4. Who understood what
  [
    easier(
      scene(
        'Co Szarlotka może pokazać profesorowi?',
        {
          lines: [
            ['professor', 'Dobrze rozumiem, że pies zjadł pani pracę domową?'],
            ['szarlotka', 'Została tylko okładka. Mogę ją panu pokazać.'],
          ],
        },
        ['Całą pracę domową.', 'Samą okładkę.', 'Ostatnią stronę pracy.'],
        1,
        [
          'Обрати внимание на то, что осталось после визита собаки.',
          'Listen for what was left after the dog got to the homework.',
        ],
        [
          'Została tylko okładka значит «осталась только обложка». Именно её Шарлотка предлагает показать.',
          'Została tylko okładka means “only the cover is left”. That’s what Szarlotka offers to show him.',
        ]
      )
    ),
    scene(
      'Co miała na myśli Karolina?',
      {
        lines: [
          [
            'karolina',
            'Mówiłam: „Kup karton mleka, a jak będą jajka, weź dziesięć”. Skąd tyle mleka?',
          ],
          ['dzejson', 'Kupiłem dziesięć kartonów. Przecież były jajka!'],
        ],
      },
      [
        'Karton mleka i dziesięć jajek.',
        'Dziesięć kartonów mleka, jeśli są jajka.',
        'Dziesięć jajek zamiast mleka.',
      ],
      0,
      ['Представь её список покупок.', 'Imagine her shopping list.'],
      [
        'Weź dziesięć – то есть десять яиц. Джейсон понял иначе: если яйца есть, бери десять пакетов молока.',
        'Karolina meant ten eggs. Dzejson understood: if they have eggs, get ten cartons of milk.',
      ]
    ),
    harder(
      scene(
        'O co pytała Karolina?',
        {
          lines: [
            ['karolina', 'Ja jestem panną, a ty?'],
            ['dzejson', 'Ja też jestem wolny! Może kino w sobotę?'],
            ['karolina', 'Dzejson, chodzi mi o datę urodzenia, a nie o randkę!'],
          ],
        },
        ['O stan cywilny.', 'O wolny termin.', 'O znak zodiaku.'],
        2,
        [
          'При чём тут дата рождения? И что ещё значит panna?',
          'What’s a date of birth got to do with it? And what else can panna mean?',
        ],
        [
          'Panna – и незамужняя женщина, и Дева по гороскопу. Джейсон услышал первое, а Каролина имела в виду второе.',
          'A panna is a single woman, but also a Virgo. Dzejson heard the first, and Karolina meant the second.',
        ]
      )
    ),
  ],
  // 5. Przesłyszeć się: to mishear
  [
    easier(
      tiles(
        [
          'Либо я ослышался, либо собака мяукает.',
          'Either I’m hearing things, or the dog’s miaowing.',
        ],
        [
          'Albo się przesłyszałem, albo pies miauczy.',
          'Albo przesłyszałem się, albo pies miauczy.',
          'Albo pies miauczy, albo się przesłyszałem.',
          'Albo pies miauczy, albo przesłyszałem się.',
          'Albo się przesłyszałem, albo miauczy pies.',
          'Albo przesłyszałem się, albo miauczy pies.',
          'Albo miauczy pies, albo się przesłyszałem.',
          'Albo miauczy pies, albo przesłyszałem się.',
        ],
        'przesłyszał miauczeć psa',
        [
          'Ветеринар тоже в растерянности. «Либо…, либо…» – это одно слово дважды.',
          'The vet’s puzzled too. “Either…, or…” is the same word twice.',
        ],
        [
          'Albo…, albo… – «либо…, либо…». Мужчина скажет przesłyszałem się, женщина – przesłyszałam się.',
          'Albo…, albo… is “either…, or…”. A man says przesłyszałem się, and a woman says przesłyszałam się.',
        ]
      )
    ),
    tiles(
      [
        'Соседка ослышалась. Сменился код, а не кот.',
        'The neighbour misheard. It’s the code that’s changed, not the cat.',
      ],
      [
        'Sąsiadka się przesłyszała. Zmienił się kod, a nie kot.',
        'Sąsiadka się przesłyszała. Kod się zmienił, a nie kot.',
        'Sąsiadka się przesłyszała. Kod zmienił się, a nie kot.',
        'Sąsiadka się przesłyszała. Zmienił się kod, nie kot.',
        'Sąsiadka się przesłyszała. Kod się zmienił, nie kot.',
        'Sąsiadka się przesłyszała. Nie kot się zmienił, a kod.',
        'Sąsiadka przesłyszała się. Zmienił się kod, a nie kot.',
        'Sąsiadka przesłyszała się. Kod się zmienił, a nie kot.',
        'Sąsiadka przesłyszała się. Kod zmienił się, a nie kot.',
        'Sąsiadka przesłyszała się. Zmienił się kod, nie kot.',
        'Sąsiadka przesłyszała się. Kod się zmienił, nie kot.',
        'Sąsiadka przesłyszała się. Nie kot się zmienił, a kod.',
        'Zmienił się kod, a nie kot. Sąsiadka się przesłyszała.',
        'Kod się zmienił, a nie kot. Sąsiadka się przesłyszała.',
      ],
      'przesłyszał kodu kota',
      [
        'Оба глагола здесь возвратные. А теперь произнеси вслух kod и kot.',
        'Both verbs need się. And now say kod and kot out loud.',
      ],
      [
        'В конце слова d звучит как t, поэтому kod и kot не отличить на слух, как «код» и «кот».',
        'A final d sounds like t, so kod and kot are pronounced exactly the same. An easy mistake to make.',
      ]
    ),
    harder(
      tiles(
        [
          'Врач велел дедушке меньше солить, а он ослышался и теперь меньше курит.',
          'The doctor told Grandad to cut down on salt, but he misheard and now he smokes less.',
        ],
        [
          'Lekarz kazał dziadkowi mniej solić, a on się przesłyszał i teraz mniej pali.',
          'Lekarz kazał dziadkowi mniej solić, a on się przesłyszał i teraz pali mniej.',
          'Lekarz kazał dziadkowi mniej solić, a on się przesłyszał i mniej teraz pali.',
          'Lekarz kazał dziadkowi mniej solić, a on się przesłyszał i pali teraz mniej.',
          'Lekarz kazał dziadkowi mniej solić, a on przesłyszał się i teraz mniej pali.',
          'Lekarz kazał dziadkowi mniej solić, a on przesłyszał się i teraz pali mniej.',
          'Lekarz kazał dziadkowi mniej solić, a on przesłyszał się i mniej teraz pali.',
          'Lekarz kazał dziadkowi mniej solić, a on przesłyszał się i pali teraz mniej.',
          'Lekarz kazał dziadkowi solić mniej, a on się przesłyszał i teraz mniej pali.',
          'Lekarz kazał dziadkowi solić mniej, a on się przesłyszał i teraz pali mniej.',
          'Lekarz kazał dziadkowi solić mniej, a on się przesłyszał i pali teraz mniej.',
          'Lekarz kazał dziadkowi solić mniej, a on przesłyszał się i teraz mniej pali.',
          'Lekarz kazał dziadkowi solić mniej, a on przesłyszał się i teraz pali mniej.',
          'Lekarz kazał dziadkowi solić mniej, a on przesłyszał się i pali teraz mniej.',
          'Lekarz dziadkowi kazał mniej solić, a on się przesłyszał i teraz mniej pali.',
          'Lekarz dziadkowi kazał mniej solić, a on się przesłyszał i teraz pali mniej.',
          'Dziadkowi lekarz kazał mniej solić, a on się przesłyszał i teraz mniej pali.',
          'Dziadkowi lekarz kazał mniej solić, a on się przesłyszał i teraz pali mniej.',
        ],
        'palić dziadka kazać',
        [
          'Велел кому? Ошибка, кстати, пошла на пользу.',
          'Told whom? It was a healthy mistake, by the way.',
        ],
        [
          'Solić и palić звучат похоже. Kazać кому? – dziadkowi, как и по-русски «велеть кому».',
          'Solić and palić sound alike. Kazać, “to tell someone to do something”, takes the dative: dziadkowi.',
        ]
      )
    ),
  ],
  // 6. Czyli: the same thing in other words
  [
    easier(
      gap(
        'W weekendy wstaję wcześnie, ___ przed południem.',
        ['czy', 'czyli', 'oprócz'],
        1,
        ['Рано – это когда? У каждого по-своему.', 'How early is early? It depends who you ask.'],
        [
          'Czyli объясняет сказанное: «рано» здесь значит «до полудня». А czy – это «или» в вопросах.',
          'Czyli explains what wcześnie means here: any time before noon. Czy is “or” in questions.',
        ]
      )
    ),
    gap(
      'Nasi zagrali pięknie i przegrali, ___ wszystko po staremu.',
      ['czyli', 'zamiast', 'czy'],
      0,
      [
        'Красиво сыграли и проиграли. Это новость?',
        'They played beautifully and lost. Is that news?',
      ],
      [
        'Czyli подводит итог: «то есть всё как всегда». Po staremu – по-старому, без перемен.',
        'Czyli sums it up: “so, business as usual”. Po staremu means “same as ever”.',
      ]
    ),
    harder(
      gap(
        'Pielęgniarka uprzedziła, że może trochę zaboleć, ___ będzie bolało jak diabli.',
        ['czyżby', 'żeby', 'czyli'],
        2,
        [
          'Переведи с языка медсестёр на человеческий.',
          'Translate that from nurse-speak into plain language.',
        ],
        [
          'Czyli – «то есть»: за вежливым «может быть немного больно» прячется «будет адски больно». А żeby и czyżby с формой będzie не сочетаются.',
          'Czyli is “in other words”: behind the polite “it might hurt a bit” there’s “it’ll hurt like hell”. Żeby and czyżby never go with będzie.',
        ]
      )
    ),
  ],
  // 7. Chodzi o: the point and the real reason
  [
    easier(
      tiles(
        ['Тут речь о чести семьи!', 'This is about the family’s honour!'],
        [
          'Tu chodzi o honor rodziny!',
          'Chodzi tu o honor rodziny!',
          'Chodzi o honor rodziny!',
          'Tu o honor rodziny chodzi!',
          'O honor rodziny tu chodzi!',
          'O honor rodziny chodzi!',
        ],
        'honorze rodzina chodzą',
        [
          'Партия в карты, и дедушка проигрывает. Падеж нужен винительный.',
          'It’s a game of cards, and Grandad’s losing. You need the accusative.',
        ],
        [
          'По-русски «о чести», а здесь винительный: chodzi o honor. O honorze – после mówić: mówimy o honorze.',
          'Chodzi o takes the accusative: o honor. O honorze goes with mówić: mówimy o honorze.',
        ]
      )
    ),
    tiles(
      [
        'Рудек ничего такого не имеет в виду, он всегда так смотрит.',
        'Rudek doesn’t mean anything by it, he always looks like that.',
      ],
      [
        'Rudkowi o nic nie chodzi, on zawsze tak patrzy.',
        'Rudkowi o nic nie chodzi, on tak zawsze patrzy.',
        'Rudkowi o nic nie chodzi, on tak patrzy zawsze.',
        'Rudkowi o nic nie chodzi, zawsze tak patrzy.',
        'Rudkowi o nic nie chodzi, tak zawsze patrzy.',
        'Rudkowi nie chodzi o nic, on zawsze tak patrzy.',
        'Rudkowi nie chodzi o nic, on tak zawsze patrzy.',
        'Rudkowi nie chodzi o nic, on tak patrzy zawsze.',
        'Rudkowi nie chodzi o nic, zawsze tak patrzy.',
        'Rudkowi nie chodzi o nic, tak zawsze patrzy.',
        'O nic Rudkowi nie chodzi, on zawsze tak patrzy.',
        'Nie chodzi Rudkowi o nic, on zawsze tak patrzy.',
        'Rudkowi o nic nie chodzi, Rudek zawsze tak patrzy.',
        'Rudek zawsze tak patrzy, Rudkowi o nic nie chodzi.',
        'On zawsze tak patrzy, Rudkowi o nic nie chodzi.',
      ],
      'Rudek niczym patrzeć',
      [
        'Рудек здесь в дательном падеже. А новый сосед волнуется зря.',
        'Rudek goes into the dative here. And the new neighbour has nothing to worry about.',
      ],
      [
        'Chodzi кому? – Rudkowi, дательный падеж. С nic глаголу всё равно нужно nie: o nic nie chodzi.',
        'The person goes into the dative: Rudkowi. Even with nic, the verb needs nie: o nic nie chodzi.',
      ]
    ),
    harder(
      tiles(
        [
          'Дело не в том, как вы поёте, а в том, в котором часу.',
          'It’s not how you sing that bothers me, it’s what time you do it.',
        ],
        [
          'Nie chodzi mi o to, jak pani śpiewa, tylko o to, o której godzinie.',
          'Nie chodzi mi o to, jak pani śpiewa, tylko o której godzinie.',
          'Nie chodzi mi o to, jak śpiewa pani, tylko o to, o której godzinie.',
          'Nie chodzi o to, jak pani śpiewa, tylko o to, o której godzinie.',
          'Nie chodzi o to, jak pani śpiewa, tylko o której godzinie.',
          'Nie o to mi chodzi, jak pani śpiewa, tylko o to, o której godzinie.',
          'Nie o to mi chodzi, jak pani śpiewa, tylko o której godzinie.',
          'Nie o to chodzi, jak pani śpiewa, tylko o to, o której godzinie.',
          'Nie o to chodzi, jak pani śpiewa, tylko o której godzinie.',
          'Nie chodzi mi o to, jak pani śpiewa, tylko o to, o której.',
          'Nie chodzi mi o to, jak pani śpiewa, tylko o której.',
          'Nie chodzi o to, jak pani śpiewa, tylko o to, o której.',
          'Nie chodzi o to, jak pani śpiewa, tylko o której.',
          'Nie o to mi chodzi, jak pani śpiewa, tylko o to, o której.',
          'Nie o to mi chodzi, jak pani śpiewa, tylko o której.',
          'Nie o to chodzi, jak pani śpiewa, tylko o to, o której.',
          'Nie o to chodzi, jak pani śpiewa, tylko o której.',
          'Nie chodzi mi o to, jak, tylko o to, o której godzinie pani śpiewa.',
          'Nie chodzi mi o to, jak, tylko o której godzinie pani śpiewa.',
          'Nie chodzi o to, jak, tylko o to, o której godzinie pani śpiewa.',
          'Nie chodzi o to, jak, tylko o której godzinie pani śpiewa.',
          'Chodzi mi nie o to, jak pani śpiewa, tylko o to, o której godzinie.',
          'Chodzi nie o to, jak pani śpiewa, tylko o to, o której godzinie.',
        ],
        'tym śpiewać godziny',
        [
          'Сосед очень вежлив, хотя уже три часа ночи. Слово to понадобится дважды.',
          'The neighbour’s being very polite for three in the morning. You’ll need the Polish word to twice.',
        ],
        [
          'Перед придаточным chodzi o требует to: chodzi o to, jak… Падеж винительный, поэтому не o tym.',
          'Before a clause, chodzi o needs to: chodzi o to, jak… It’s the accusative, so not o tym.',
        ]
      )
    ),
  ],
  // 8. O co chodzi: word order
  [
    easier(
      sort(
        ['O co chodzi z tym rowerem?', 'O co z tym rowerem chodzi?', 'Z tym rowerem o co chodzi?'],
        [
          'Велосипед стоит в ванне. Начни вопрос с предлога.',
          'The bike’s in the bath. Start the question with the preposition.',
        ],
        [
          'O co chodzi z…? – «что за история с…?». Предлог o не отрывается от co, а после z – творительный: z tym rowerem.',
          'O co chodzi z…? is “what’s the story with…?”. O stays next to co, and z takes the instrumental: z tym rowerem.',
        ]
      )
    ),
    sort(
      [
        'Nie zgaduj, o co mi chodzi, tylko zapytaj.',
        'Nie zgaduj, tylko zapytaj, o co mi chodzi.',
        'Nie zgaduj, zapytaj tylko, o co mi chodzi.',
        'Nie zgaduj, o co mi chodzi, zapytaj tylko.',
        'Tylko nie zgaduj, o co mi chodzi, zapytaj.',
        'Tylko nie zgaduj, zapytaj, o co mi chodzi.',
        'Zapytaj, o co mi chodzi, tylko nie zgaduj.',
        'Zapytaj, tylko nie zgaduj, o co mi chodzi.',
        'Zapytaj tylko, o co mi chodzi, nie zgaduj.',
        'Tylko zapytaj, o co mi chodzi, nie zgaduj.',
        'Tylko zapytaj, nie zgaduj, o co mi chodzi.',
        'O co mi chodzi, nie zgaduj, tylko zapytaj.',
      ],
      [
        'Чай, плед и новый телевизор уже предложены. Сначала – чего не делать, потом – что сделать.',
        'Tea, a blanket and a new TV have been offered already. First what not to do, then what to do.',
      ],
      [
        'Вопрос внутри предложения сохраняет порядок слов: o co mi chodzi. Nie…, tylko… – «не…, а…».',
        'A question inside a sentence keeps its word order: o co mi chodzi. Nie…, tylko… is “don’t…, just…”.',
      ]
    ),
    harder(
      sort(
        [
          'Dopiero po godzinie zrozumiałam, że chodziło mu o zupełnie inny film.',
          'Dopiero po godzinie zrozumiałam, że mu chodziło o zupełnie inny film.',
          'Dopiero po godzinie zrozumiałam, że chodziło mu zupełnie o inny film.',
          'Dopiero po godzinie zrozumiałam, że mu chodziło zupełnie o inny film.',
          'Dopiero po godzinie zrozumiałam, że chodziło mu o inny zupełnie film.',
          'Dopiero po godzinie zrozumiałam, że chodziło mu o film zupełnie inny.',
          'Dopiero po godzinie zrozumiałam, że o zupełnie inny film mu chodziło.',
          'Dopiero po godzinie zrozumiałam, że zupełnie o inny film mu chodziło.',
          'Dopiero po godzinie zrozumiałam, że mu o zupełnie inny film chodziło.',
          'Zrozumiałam dopiero po godzinie, że chodziło mu o zupełnie inny film.',
          'Zrozumiałam dopiero po godzinie, że mu chodziło o zupełnie inny film.',
          'Zrozumiałam dopiero po godzinie, że chodziło mu zupełnie o inny film.',
          'Zrozumiałam dopiero po godzinie, że o zupełnie inny film mu chodziło.',
          'Po godzinie dopiero zrozumiałam, że chodziło mu o zupełnie inny film.',
          'Że chodziło mu o zupełnie inny film, zrozumiałam dopiero po godzinie.',
        ],
        ['Начни с того, когда всё выяснилось.', 'Start with when it all became clear.'],
        [
          'Chodziło mu o… – «он имел в виду». Zupełnie inny – совсем другой: час разговора, и всё о разных фильмах.',
          'Chodziło mu o… is “he meant”. A whole hour of talking about two different films: zupełnie inny is “completely different”.',
        ]
      )
    ),
  ],
  // 9. By ear: one word, two meanings
  [
    easier(
      scene(
        'Gdzie Karolina spędziła weekend?',
        {
          listen: 'Weekend spędziłam w Łodzi. Nie, nie na wodzie. Chodzi mi o miasto!',
          actor: 'karolina',
        },
        ['W łódce na jeziorze.', 'W dużym mieście.', 'W domu nad wodą.'],
        1,
        ['Łódź на карте или łódź на воде?', 'Łódź on the map or łódź on the water?'],
        [
          'Łódź – большой город, а łódź – лодка. На слух большой буквы не слышно, вот Каролина и уточняет.',
          'Łódź is a big city, and łódź is a boat. You can’t hear a capital letter, so Karolina has to explain.',
        ]
      )
    ),
    scene(
      'Co Bociana chciała dostać?',
      {
        listen:
          'Prosiłam o golf, bo w garderobie jest zimno jak w lodówce. A ty mi kupujesz kij i piłeczki! Chodziło mi o sweter, kochany.',
        actor: 'bociana',
      },
      ['Samochód marki Golf.', 'Zestaw do gry w golfa.', 'Ciepły sweter.'],
      2,
      [
        'У слова golf три значения. Какое спасёт от холода?',
        'Golf has three meanings. Which one helps against the cold?',
      ],
      [
        'Golf – это игра, машина и ещё водолазка, свитер с высоким воротником. Бочане холодно, а не скучно.',
        'Golf is a game, a car and, in Polish, a polo neck too. Bociana is cold, not bored.',
      ]
    ),
    harder(
      scene(
        'Dlaczego pan Rudek mówi o sukience?',
        {
          listen:
            'Dzień dobry, mówi Rudek. Dziękuję za zaproszenie na małą czarną. Kawę wypiję z przyjemnością. Jeśli jednak chodzi pani o sukienkę, to wolę zostać w domu.',
          actor: 'rudek',
        },
        [
          'Bo mała czarna ma dwa znaczenia.',
          'Bo rozlał kawę na czarną sukienkę.',
          'Bo ma kupić sukienkę na spotkanie.',
        ],
        0,
        [
          'Две вещи бывают маленькими и чёрными. Какие?',
          'Two things can be small and black. Which ones?',
        ],
        [
          'Mała czarna – это чашечка чёрного кофе, но и маленькое чёрное платье. Рудек уточняет, что именно его ждёт.',
          'A mała czarna is a small black coffee, but also a little black dress. Rudek wants to know which one he’s in for.',
        ]
      )
    ),
  ],
  // 10. Mieć na myśli: putting it right
  [
    easier(
      tiles(
        ['Я имею в виду ужин, а не свадьбу!', 'I mean dinner, not a wedding!'],
        [
          'Mam na myśli kolację, a nie ślub!',
          'Mam na myśli kolację, nie ślub!',
          'Kolację mam na myśli, a nie ślub!',
          'Kolację mam na myśli, nie ślub!',
          'Mam kolację na myśli, a nie ślub!',
          'Mam kolację na myśli, nie ślub!',
          'Na myśli mam kolację, a nie ślub!',
          'Na myśli mam kolację, nie ślub!',
          'Nie ślub mam na myśli, a kolację!',
        ],
        'kolacja ślubu myślę',
        [
          'Приглашение поняли слишком серьёзно. И какой падеж нужен после mieć na myśli?',
          'Someone’s taken your invitation far too seriously. And which case does mieć na myśli take?',
        ],
        [
          'После mieć na myśli – винительный падеж: kolację. А у слова ślub он такой же, как именительный.',
          'Mieć na myśli takes the accusative: kolację. With ślub it looks just like the nominative.',
        ]
      )
    ),
    tiles(
      [
        'Вы, наверное, имеете в виду моего брата, послушный – это я.',
        'You must mean my brother, I’m the well-behaved one.',
      ],
      [
        'Chyba ma pani na myśli mojego brata, ja jestem ten grzeczny.',
        'Chyba pani ma na myśli mojego brata, ja jestem ten grzeczny.',
        'Pani chyba ma na myśli mojego brata, ja jestem ten grzeczny.',
        'Pani ma chyba na myśli mojego brata, ja jestem ten grzeczny.',
        'Ma pani chyba na myśli mojego brata, ja jestem ten grzeczny.',
        'Chyba ma pani mojego brata na myśli, ja jestem ten grzeczny.',
        'Chyba pani ma mojego brata na myśli, ja jestem ten grzeczny.',
        'Chyba pani mojego brata ma na myśli, ja jestem ten grzeczny.',
        'Pani chyba mojego brata ma na myśli, ja jestem ten grzeczny.',
        'Chyba mojego brata ma pani na myśli, ja jestem ten grzeczny.',
        'Chyba mojego brata pani ma na myśli, ja jestem ten grzeczny.',
        'Mojego brata chyba ma pani na myśli, ja jestem ten grzeczny.',
        'Mojego brata ma pani chyba na myśli, ja jestem ten grzeczny.',
        'Ja jestem ten grzeczny, chyba ma pani na myśli mojego brata.',
        'Ja jestem ten grzeczny, chyba pani ma na myśli mojego brata.',
        'Ja jestem ten grzeczny, pani chyba ma na myśli mojego brata.',
        'Ja jestem ten grzeczny, pani ma chyba na myśli mojego brata.',
        'Chyba ma pani na myśli mojego brata, ten grzeczny jestem ja.',
        'Chyba pani ma na myśli mojego brata, ten grzeczny jestem ja.',
        'Pani chyba ma na myśli mojego brata, ten grzeczny jestem ja.',
        'Chyba ma pani na myśli mojego brata, ja jestem grzeczny.',
        'Chyba pani ma na myśli mojego brata, ja jestem grzeczny.',
        'Pani chyba ma na myśli mojego brata, ja jestem grzeczny.',
        'Chyba ma pani na myśli mojego brata, grzeczny jestem ja.',
        'Chyba pani ma na myśli mojego brata, grzeczny jestem ja.',
        'Chyba ma pani na myśli brata, ja jestem ten grzeczny.',
      ],
      'mój brat grzecznie',
      [
        'Учительница показывает на разбитое окно. Имеет в виду кого?',
        'The teacher’s pointing at a broken window. Watch the ending of “my brother”.',
      ],
      [
        'Кого? – mojego brata, точно как «моего брата». Ten grzeczny – «тот, который послушный», и существительное не нужно.',
        'With men, the accusative looks like the genitive: mojego brata. Ten grzeczny is “the good one”, with no noun needed.',
      ]
    ),
    harder(
      tiles(
        [
          'Когда я просила честный отзыв, я не имела в виду настолько честный.',
          'When I asked for an honest opinion, I didn’t mean quite that honest.',
        ],
        [
          'Kiedy prosiłam o szczerą opinię, nie miałam na myśli aż tak szczerej.',
          'Kiedy prosiłam o szczerą opinię, nie miałam aż tak szczerej na myśli.',
          'Kiedy prosiłam o szczerą opinię, aż tak szczerej nie miałam na myśli.',
          'Kiedy prosiłam o szczerą opinię, nie miałam na myśli tak szczerej.',
          'Kiedy prosiłam o szczerą opinię, tak szczerej nie miałam na myśli.',
          'Kiedy o szczerą opinię prosiłam, nie miałam na myśli aż tak szczerej.',
          'Nie miałam na myśli aż tak szczerej, kiedy prosiłam o szczerą opinię.',
          'Aż tak szczerej nie miałam na myśli, kiedy prosiłam o szczerą opinię.',
          'Nie miałam na myśli tak szczerej, kiedy prosiłam o szczerą opinię.',
        ],
        'opinia szczera prosić',
        [
          '«Честный» понадобится дважды, но в разных падежах.',
          'You’ll need “honest” twice, in two different cases.',
        ],
        [
          'Mam na myśli szczerą opinię, но nie mam na myśli szczerej: с отрицанием нужен родительный. Aż tak – «настолько».',
          'It’s mam na myśli szczerą opinię, but nie mam na myśli szczerej: negation takes the genitive. Aż tak is “quite that”.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'ale tu śmierdzi': ['как же тут воняет', 'it really stinks in here'],
  bank: ['банк', 'the bank'],
  'będzie bolało': ['будет больно', 'it will hurt'],
  budzika: ['будильника', 'alarm clock'],
  były: ['были', 'there were'],
  chciała: ['хотела', 'wanted'],
  'chodzi mi': ['я имею в виду', 'I mean'],
  'chodzi pani o': ['вы имеете в виду', 'you mean'],
  'chodziło mi o': ['я имела в виду', 'I meant'],
  'coś innego': ['что-то другое', 'something else'],
  czyta: ['читает', 'reads'],
  'datę urodzenia': ['дату рождения', 'your date of birth'],
  'do końca': ['до конца', 'to the end'],
  'dobrze rozumiem': ['правильно понимаю', 'I understand correctly'],
  dostać: ['получить', 'to get'],
  garderobie: ['гримёрке', 'the dressing room'],
  golf: ['водолазку', 'a polo neck'],
  jajka: ['яйца', 'eggs'],
  'jak będą': ['если будут', 'if there are'],
  'jak diabli': ['адски, чертовски', 'like hell'],
  'jak w lodówce': ['как в холодильнике', 'like in a fridge'],
  jednak: ['однако, всё же', 'however'],
  jeśli: ['если', 'if'],
  karton: ['пакет', 'a carton'],
  kartonów: ['пакетов', 'cartons'],
  kij: ['клюшку', 'a golf club'],
  kino: ['кино', 'the cinema'],
  klientowi: ['клиенту', 'the client'],
  kup: ['купи', 'buy'],
  kupiłem: ['я купил', 'I bought'],
  kupujesz: ['покупаешь', 'you’re buying'],
  łodzi: ['Лодзи', 'Łódź'],
  'małą czarną': ['чашечку чёрного кофе', 'a small black coffee'],
  miasto: ['город', 'the city'],
  'miała na myśli': ['имела в виду', 'meant'],
  mleka: ['молока', 'milk'],
  'może trochę zaboleć': ['может быть немного больно', 'it might hurt a bit'],
  'mówi o': ['говорит о', 'is talking about'],
  'mówi rudek': ['это Рудек', 'Rudek speaking'],
  mówiłam: ['я говорила', 'I said'],
  'nam chodzi': ['нам нужно', 'we’re after'],
  nasi: ['наши', 'our team'],
  'o co pytała': ['о чём спрашивала', 'what did she ask about'],
  okładka: ['обложка', 'the cover'],
  panną: ['незамужняя; Дева', 'single; a Virgo'],
  patrzy: ['смотрит', 'is looking'],
  perfumy: ['духи', 'perfume'],
  pielęgniarka: ['медсестра', 'the nurse'],
  pies: ['пёс', 'the dog'],
  pięknie: ['красиво', 'beautifully'],
  piłeczki: ['мячики', 'balls'],
  płacze: ['плачет', 'is crying'],
  'po staremu': ['по-старому', 'the same as ever'],
  podpisać: ['подписать', 'to sign'],
  'pracę domową': ['домашнюю работу', 'homework'],
  projekt: ['проект', 'the design'],
  przegrali: ['проиграли', 'lost'],
  randkę: ['свидание', 'a date'],
  regulaminu: ['условия, правила', 'the terms and conditions'],
  ser: ['сыр', 'the cheese'],
  'skąd tyle mleka': ['откуда столько молока', 'why is there so much milk'],
  spędziła: ['провела', 'spent'],
  spędziłam: ['я провела', 'I spent'],
  sukience: ['платье', 'a dress'],
  sukienkę: ['платье', 'the dress'],
  sweter: ['свитер', 'a jumper'],
  tutaj: ['здесь', 'here'],
  uprzedziła: ['предупредила', 'warned'],
  'w weekendy': ['по выходным', 'at weekends'],
  'w wiadomości': ['в сообщении', 'in the message'],
  wcześnie: ['рано', 'early'],
  wodzie: ['воде', 'the water'],
  wolę: ['предпочитаю, лучше', 'I’d rather'],
  wypiję: ['выпью', 'I’ll drink'],
  'z przyjemnością': ['с удовольствием', 'with pleasure'],
  zagrali: ['сыграли', 'played'],
  zimno: ['холодно', 'cold'],
  zjadł: ['съел', 'ate'],
  zostać: ['остаться', 'stay'],
  została: ['осталась', 'was left'],
};
