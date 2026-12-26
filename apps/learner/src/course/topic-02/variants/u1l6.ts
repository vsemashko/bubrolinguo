import type { Words } from '../../../concert/words.ts';
import {
  easier,
  gap,
  harder,
  scene,
  sort,
  tiles,
  translate,
  write,
  type Draft,
} from '../../author.ts';

/** Every first half of a sentence with every second half. */
const halves = (first: string[], second: string[]) =>
  first.flatMap((a) => second.map((b) => a + ', ' + b));

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. What had happened before something else did.
  [
    easier(
      tiles(
        [
          'Солнце выглянуло раньше, чем я нашёл зонт.',
          'The sun came out before I found my umbrella.',
        ],
        [
          'Słońce wyszło, zanim znalazłem parasol.',
          'Wyszło słońce, zanim znalazłem parasol.',
          'Słońce wyszło, zanim parasol znalazłem.',
          'Wyszło słońce, zanim parasol znalazłem.',
          'Zanim znalazłem parasol, wyszło słońce.',
          'Zanim znalazłem parasol, słońce wyszło.',
          'Zanim parasol znalazłem, wyszło słońce.',
          'Zanim parasol znalazłem, słońce wyszło.',
        ],
        'znalazł wyszła znaleźć',
        [
          'Кто нашёл: я или он? По-польски это видно по окончанию.',
          'Who found it, “I” or “he”? Look at the end of the verb.',
        ],
        [
          'Znalazłem – «я нашёл», znalazł – «он нашёл»: окончание заменяет «я». Проверено: чтобы вышло солнце, достаточно поискать зонт.',
          'Znalazłem is “I found”, znalazł is “he found”: the ending does the job of “I”. The surest way to get some sunshine is to look for an umbrella.',
        ]
      )
    ),
    tiles(
      [
        'Мы час ждали автобус, прежде чем кто-то прочитал расписание.',
        'We waited an hour for the bus before anyone read the timetable.',
      ],
      [
        ...halves(
          [
            'Czekaliśmy godzinę na autobus',
            'Godzinę czekaliśmy na autobus',
            'Czekaliśmy na autobus godzinę',
            'Na autobus czekaliśmy godzinę',
            'Godzinę na autobus czekaliśmy',
            'Na autobus godzinę czekaliśmy',
          ],
          ['zanim ktoś przeczytał rozkład.', 'zanim ktoś rozkład przeczytał.']
        ),
        ...halves(
          ['Zanim ktoś przeczytał rozkład', 'Zanim ktoś rozkład przeczytał'],
          [
            'czekaliśmy godzinę na autobus.',
            'godzinę czekaliśmy na autobus.',
            'czekaliśmy na autobus godzinę.',
            'na autobus czekaliśmy godzinę.',
            'godzinę na autobus czekaliśmy.',
            'na autobus godzinę czekaliśmy.',
          ]
        ),
      ],
      'nikt autobusu czytał',
      [
        'Ждать по-польски – czekać na. А какой дальше падеж?',
        'In Polish you wait “on” a bus. Mind the case after na.',
      ],
      [
        'Czekać na + винительный: na autobus, а не autobusu. Czekaliśmy долго, przeczytał один раз. По воскресеньям этот автобус не ходит.',
        'Czekać na takes the accusative: na autobus. “Anyone” is simply ktoś here, because nikt would need a nie. And there’s no bus on Sundays.',
      ]
    ),
    harder(
      tiles(
        [
          'Соседка неделю кормила нашего кота, прежде чем призналась, что боится его.',
          'The neighbour fed our cat for a week before she admitted she was scared of him.',
        ],
        [
          ...halves(
            [
              'Sąsiadka tydzień karmiła naszego kota',
              'Sąsiadka karmiła naszego kota tydzień',
              'Sąsiadka karmiła tydzień naszego kota',
              'Sąsiadka tydzień naszego kota karmiła',
              'Tydzień sąsiadka karmiła naszego kota',
              'Naszego kota sąsiadka tydzień karmiła',
              'Naszego kota sąsiadka karmiła tydzień',
              'Naszego kota tydzień karmiła sąsiadka',
              'Naszego kota karmiła tydzień sąsiadka',
            ],
            [
              'zanim przyznała, że się go boi.',
              'zanim przyznała, że boi się go.',
              'zanim przyznała, że go się boi.',
            ]
          ),
          ...halves(
            [
              'Zanim sąsiadka przyznała, że się go boi',
              'Zanim sąsiadka przyznała, że boi się go',
              'Zanim sąsiadka przyznała, że go się boi',
              'Sąsiadka, zanim przyznała, że się go boi',
              'Sąsiadka, zanim przyznała, że boi się go',
            ],
            [
              'tydzień karmiła naszego kota.',
              'karmiła naszego kota tydzień.',
              'karmiła tydzień naszego kota.',
              'naszego kota karmiła tydzień.',
            ]
          ),
          ...halves(
            [
              'Zanim przyznała, że się go boi',
              'Zanim przyznała, że boi się go',
              'Zanim przyznała, że go się boi',
            ],
            [
              'sąsiadka tydzień karmiła naszego kota.',
              'sąsiadka karmiła naszego kota tydzień.',
              'sąsiadka karmiła tydzień naszego kota.',
            ]
          ),
        ],
        'nakarmiła nasz tygodnia',
        [
          'Кормила целую неделю, а призналась один раз.',
          'The feeding went on all week. The confession took a second.',
        ],
        [
          'Karmiła – долго, przyznała – один раз: два вида в одном предложении. По-русски «призналась», а przyznać, że… обходится без się. Кот тоже её боялся, но молчал.',
          'Karmiła lasted a week, przyznała happened once: two aspects in one sentence. The only się belongs to bać się: się go boi. The cat was scared of her too, but kept quiet.',
        ]
      )
    ),
  ],
  // 2. Which comes first, and what may follow zanim.
  [
    easier(
      sort(
        [
          'Zjedz śniadanie, zanim przeczytasz wiadomości.',
          'Zjedz śniadanie, zanim wiadomości przeczytasz.',
          'Śniadanie zjedz, zanim przeczytasz wiadomości.',
          'Śniadanie zjedz, zanim wiadomości przeczytasz.',
          'Zanim przeczytasz wiadomości, zjedz śniadanie.',
          'Zanim wiadomości przeczytasz, zjedz śniadanie.',
          'Zanim przeczytasz wiadomości, śniadanie zjedz.',
          'Zanim wiadomości przeczytasz, śniadanie zjedz.',
        ],
        [
          'Один глагол – совет, другой – о будущем. Какой из них пойдёт за zanim?',
          'One verb is advice, the other is about the future. Which one goes after zanim?',
        ],
        [
          'После zanim стоит то, что подождёт: zanim przeczytasz. А совет zjedz – в другой половине. На голодный желудок новости перевариваются плохо.',
          'After zanim comes whatever can wait: zanim przeczytasz. The advice, zjedz, goes in the other half. The news is hard to digest on an empty stomach.',
        ]
      )
    ),
    sort(
      [
        'Umrę z głodu, zanim podadzą obiad.',
        'Umrę z głodu, zanim obiad podadzą.',
        'Z głodu umrę, zanim podadzą obiad.',
        'Z głodu umrę, zanim obiad podadzą.',
        'Zanim podadzą obiad, umrę z głodu.',
        'Zanim obiad podadzą, umrę z głodu.',
        'Zanim podadzą obiad, z głodu umrę.',
        'Zanim obiad podadzą, z głodu umrę.',
        'Podadzą obiad, zanim umrę z głodu.',
        'Podadzą obiad, zanim z głodu umrę.',
        'Obiad podadzą, zanim umrę z głodu.',
        'Obiad podadzą, zanim z głodu umrę.',
        'Zanim umrę z głodu, podadzą obiad.',
        'Zanim umrę z głodu, obiad podadzą.',
        'Zanim z głodu umrę, podadzą obiad.',
        'Zanim z głodu umrę, obiad podadzą.',
      ],
      [
        'Из этих слов выходят две разные истории. Одна заканчивается обедом.',
        'These words make two different stories. One of them ends with lunch.',
      ],
      [
        'Umrę z głodu, zanim podadzą obiad: первым успеет голод. Podadzą obiad, zanim umrę z głodu: первым успеет обед. Пессимист и оптимист за одним столиком.',
        'Umrę z głodu, zanim podadzą obiad: hunger gets there first. Podadzą obiad, zanim umrę z głodu: lunch does. A pessimist and an optimist at the same table.',
      ]
    ),
    harder(
      gap(
        'Wnuczka: „Babciu, co robiłaś wieczorami, zanim ___ smartfony?” Babcia: „A jak myślisz, skąd masz pięciu wujków?”',
        ['wymyślono', 'wymyślone', 'wymyślić'],
        0,
        [
          'Кто придумал смартфоны, внучке неважно. В польском для этого есть особая форма.',
          'The girl doesn’t care who invented them. Polish has a special form for that.',
        ],
        [
          'Wymyślono smartfony – «придумали смартфоны», неважно кто. Wymyślone – «придуманные», ему не хватает zostały. А откуда взялись дяди, теперь понятно.',
          'Wymyślono smartfony: “somebody invented” them, never mind who. Wymyślone would need zostały. And now we know where the uncles came from.',
        ]
      )
    ),
  ],
  // 3. What is leaking, and on whom.
  [
    easier(
      tiles(
        ['Осторожно, у тебя ручка течёт!', 'Careful, your pen’s leaking!'],
        [
          'Uwaga, cieknie ci długopis!',
          'Uwaga, długopis ci cieknie!',
          'Uwaga, długopis cieknie ci!',
          'Cieknie ci długopis, uwaga!',
          'Długopis ci cieknie, uwaga!',
          'Długopis cieknie ci, uwaga!',
        ],
        'cię ciekną długopisu',
        [
          '«У тебя» – одно короткое слово в дательном падеже.',
          'Here “your” is one tiny word in the dative.',
        ],
        [
          'Cieknie ci długopis: хозяин ручки стоит в дательном падеже, ci, а cię – винительный. Рубашка, судя по всему, уже в курсе.',
          'Cieknie ci długopis: the owner of the pen goes in the dative, ci. Cię is the accusative. Your shirt seems to have noticed already.',
        ]
      )
    ),
    tiles(
      [
        'У собаки слюнки текут, а это всего лишь реклама.',
        'The dog’s mouth is watering, and it’s only an advert.',
      ],
      [
        'Psu cieknie ślinka, a to tylko reklama.',
        'Psu ślinka cieknie, a to tylko reklama.',
        'Ślinka cieknie psu, a to tylko reklama.',
        'Ślinka psu cieknie, a to tylko reklama.',
        'Cieknie psu ślinka, a to tylko reklama.',
        'To tylko reklama, a psu cieknie ślinka.',
        'To tylko reklama, a psu ślinka cieknie.',
        'To tylko reklama, a ślinka psu cieknie.',
        'To tylko reklama, a ślinka cieknie psu.',
        'To tylko reklama, a cieknie psu ślinka.',
      ],
      'psa ślinkę ciekną',
      [
        'По-русски слюнок много, а по-польски она одна.',
        'Polish leaves the mouth out of it. What’s leaking, and whose is it?',
      ],
      [
        'Ślinka cieknie – «слюнки текут», всегда в единственном числе. Кому? – psu, дательный от pies. Рекламировали, правда, кошачий корм.',
        'Ślinka cieknie is how a mouth waters in Polish: the saliva leaks. Whose? Psu, the dative of pies. The advert was for cat food.',
      ]
    ),
    harder(
      tiles(
        [
          'С тех пор как мы починили крышу, течёт только в одном месте: над кроватью.',
          'Since we fixed the roof, it only leaks in one place: above the bed.',
        ],
        [
          ...halves(
            ['Odkąd naprawiliśmy dach', 'Odkąd dach naprawiliśmy'],
            [
              'cieknie tylko w jednym miejscu: nad łóżkiem.',
              'tylko w jednym miejscu cieknie: nad łóżkiem.',
              'cieknie w jednym tylko miejscu: nad łóżkiem.',
              'w jednym tylko miejscu cieknie: nad łóżkiem.',
              'w jednym miejscu tylko cieknie: nad łóżkiem.',
              'cieknie w jednym miejscu: tylko nad łóżkiem.',
              'tylko w jednym miejscu, nad łóżkiem, cieknie.',
              'cieknie tylko nad łóżkiem, w jednym miejscu.',
              'cieknie nad łóżkiem, tylko w jednym miejscu.',
            ]
          ),
          'Cieknie tylko w jednym miejscu, odkąd naprawiliśmy dach: nad łóżkiem.',
          'Cieknie tylko w jednym miejscu, nad łóżkiem, odkąd naprawiliśmy dach.',
          'Tylko w jednym miejscu cieknie, odkąd naprawiliśmy dach: nad łóżkiem.',
        ],
        'ciekną jedno łóżko',
        [
          'Где капает? После w и nad здесь разные падежи.',
          'Where is it leaking? W and nad take different cases here.',
        ],
        [
          'Cieknie обходится без подлежащего: где-то течёт, и всё. Где? – w jednym miejscu, nad łóżkiem. Остальной дом спит прекрасно.',
          'Cieknie needs no subject: something is leaking, full stop. Where? W jednym miejscu, nad łóżkiem. The rest of the house sleeps very well.',
        ]
      )
    ),
  ],
  // 4. Read a message and work out the rest.
  [
    easier(
      scene(
        'O co autor prosi przed jutrzejszą wizytą?',
        {
          lines: [
            [
              'professor',
              'Dzień dobry! Zanim Pan jutro przyjdzie, proszę umyć zęby. Ostatnio czułem czosnek. Do zobaczenia!',
            ],
            ['dzejson', 'Czyli jednak poczuł ten sos, chociaż miał maseczkę!'],
          ],
        },
        ['O założenie maseczki.', 'O zmianę sosu.', 'O umycie zębów.'],
        2,
        [
          'Отдели просьбу в сообщении от воспоминания о прошлой встрече.',
          'Separate the request in the message from the memory of the last visit.',
        ],
        [
          'Zanim Pan jutro przyjdzie значит «прежде чем вы завтра придёте». Автор просит почистить зубы, а чеснок объясняет причину.',
          'Zanim Pan jutro przyjdzie means “before you come tomorrow”. The request is to brush his teeth. The garlic explains why.',
        ]
      )
    ),
    scene(
      'Co planuje Ola?',
      {
        lines: [
          ['szarlotka', 'W lodówce nic nie ma. Co napisała Ola?'],
          [
            'karolina',
            'Zanim Marek wejdzie, zgaście światło i schowajcie się za kanapą. Tort stoi w wannie, bo nie zmieścił się w lodówce. Ola',
          ],
        ],
      },
      ['Niespodziankę dla Marka.', 'Zabawę w chowanego.', 'Oszczędzanie prądu.'],
      0,
      [
        'Темно, гости за диваном, в ванне торт. Что сейчас будет?',
        'Lights off, guests behind the sofa, a cake in the bath. What’s next?',
      ],
      [
        'Всё это надо успеть, zanim Marek wejdzie. Дальше по плану свет, крик «Niespodzianka!» и слегка мокрый торт.',
        'All this has to happen zanim Marek wejdzie. Next come the lights, a loud “Niespodzianka!” and a slightly damp cake.',
      ]
    ),
    harder(
      scene(
        'Co się stało rok temu?',
        {
          lines: [
            [
              'professor',
              'W czwartek od ósmej nie będzie wody. Prosimy zakręcić krany, zanim wyjdą Państwo do pracy. Rok temu ktoś o tym zapomniał, a sąsiad z dołu pamięta do dziś.',
            ],
            ['karolina', 'To dlatego sąsiad z dołu musiał malować sufit!'],
          ],
        },
        [
          'Sąsiad z dołu zapomniał o kranie.',
          'Woda zalała mieszkanie na dole.',
          'Przez cały tydzień nie było wody.',
        ],
        1,
        [
          'Воду отключат, а потом снова дадут. И если кран остался открытым…',
          'The water goes off, then comes back. And if a tap has been left open…',
        ],
        [
          'Без воды открытый кран молчит. Потом воду дают, а дома никого. Сосед снизу первым узнаёт, что она вернулась.',
          'With no water, an open tap makes no sound. Then the water comes back and nobody’s home. The neighbour downstairs is the first to find out.',
        ]
      )
    ),
  ],
  // 5. Before it’s too late, in your own words.
  [
    easier(
      translate(
        ['Разбуди меня, прежде чем уйдёшь на работу.', 'Wake me up before you go to work.'],
        [
          ...halves(
            ['Obudź mnie', 'Zbudź mnie'],
            [
              'zanim pójdziesz do pracy',
              'zanim wyjdziesz do pracy',
              'zanim pojedziesz do pracy',
              'zanim do pracy pójdziesz',
              'zanim do pracy wyjdziesz',
              'nim pójdziesz do pracy',
              'nim wyjdziesz do pracy',
              'nim pojedziesz do pracy',
            ]
          ),
          ...halves(
            [
              'Zanim pójdziesz do pracy',
              'Zanim wyjdziesz do pracy',
              'Zanim pojedziesz do pracy',
              'Nim pójdziesz do pracy',
              'Nim wyjdziesz do pracy',
              'Nim pojedziesz do pracy',
            ],
            ['obudź mnie', 'zbudź mnie']
          ),
          'Obudź mnie przed wyjściem do pracy',
          'Zbudź mnie przed wyjściem do pracy',
          'Przed wyjściem do pracy obudź mnie',
          'Przed wyjściem do pracy zbudź mnie',
          'Obudź mnie przed pójściem do pracy',
          'Zbudź mnie przed pójściem do pracy',
        ],
        [
          'Пойти – pójść. А какая форма нужна после zanim?',
          'To go, once, is pójść. Which form of it goes after zanim?',
        ],
        [
          'Zanim pójdziesz: совершенный вид и форма на «ты». Группа Wham! пела почти о том же, только не про работу.',
          'Zanim pójdziesz: perfective, with the “you” inside the verb. The go-go is optional.',
        ]
      )
    ),
    translate(
      [
        'Скажи ему правду, пока он не узнал её от соседей.',
        'Tell him the truth before he hears it from the neighbours.',
      ],
      [
        'Powiedz mu prawdę, zanim dowie się od sąsiadów',
        'Powiedz mu prawdę, zanim się dowie od sąsiadów',
        'Powiedz mu prawdę, zanim dowie się jej od sąsiadów',
        'Powiedz mu prawdę, zanim się jej dowie od sąsiadów',
        'Powiedz mu prawdę, zanim dowie się o niej od sąsiadów',
        'Powiedz mu prawdę, zanim się o niej dowie od sąsiadów',
        'Powiedz mu prawdę, zanim dowie się o tym od sąsiadów',
        'Powiedz mu prawdę, zanim się o tym dowie od sąsiadów',
        'Powiedz mu prawdę, zanim dowie się tego od sąsiadów',
        'Powiedz mu prawdę, zanim się tego dowie od sąsiadów',
        'Powiedz mu prawdę, zanim usłyszy ją od sąsiadów',
        'Powiedz mu prawdę, zanim ją usłyszy od sąsiadów',
        'Powiedz mu prawdę, zanim usłyszy to od sąsiadów',
        'Powiedz mu prawdę, zanim to usłyszy od sąsiadów',
        'Powiedz mu prawdę, zanim usłyszy o tym od sąsiadów',
        'Powiedz mu prawdę, zanim usłyszy o niej od sąsiadów',
        'Powiedz mu prawdę, zanim pozna ją od sąsiadów',
        'Powiedz mu prawdę, zanim ją pozna od sąsiadów',
        'Powiedz mu prawdę, zanim powiedzą mu sąsiedzi',
        'Powiedz mu prawdę, zanim sąsiedzi mu powiedzą',
        'Powiedz mu prawdę, zanim powiedzą mu ją sąsiedzi',
        'Powiedz mu prawdę, zanim powiedzą mu o tym sąsiedzi',
        'Powiedz mu prawdę, zanim zrobią to sąsiedzi',
        'Powiedz mu prawdę, zanim sąsiedzi to zrobią',
        'Zanim dowie się od sąsiadów, powiedz mu prawdę',
        'Zanim się dowie od sąsiadów, powiedz mu prawdę',
        'Zanim dowie się jej od sąsiadów, powiedz mu prawdę',
        'Zanim dowie się o niej od sąsiadów, powiedz mu prawdę',
        'Zanim dowie się o tym od sąsiadów, powiedz mu prawdę',
        'Zanim dowie się tego od sąsiadów, powiedz mu prawdę',
        'Zanim usłyszy ją od sąsiadów, powiedz mu prawdę',
        'Zanim usłyszy to od sąsiadów, powiedz mu prawdę',
        'Zanim powiedzą mu sąsiedzi, powiedz mu prawdę',
        'Zanim zrobią to sąsiedzi, powiedz mu prawdę',
        'Powiedz mu prawdę, nim dowie się od sąsiadów',
        'Powiedz mu prawdę, nim się dowie od sąsiadów',
        'Powiedz mu prawdę, nim dowie się jej od sąsiadów',
        'Powiedz mu prawdę, nim usłyszy ją od sąsiadów',
        'Nim dowie się od sąsiadów, powiedz mu prawdę',
      ],
      [
        'Узнает он один раз. И никакое «не» для этого не понадобится.',
        'He’ll find out once, in the future. Which aspect is that?',
      ],
      [
        '«Пока не узнал» – zanim się dowie: без nie. Dowiedzieć się od kogo? – od sąsiadów. Их служба новостей работает круглосуточно.',
        'Zanim się dowie: it’ll happen once, so it’s perfective. You find things out od kogoś, with the genitive: od sąsiadów. Their news service never closes.',
      ]
    ),
    harder(
      translate(
        [
          'Я закрутила все вентили, которые нашла, а соседей мы всё равно затопили.',
          'I turned off every valve I could find, and we still flooded the neighbours.',
        ],
        [
          ...halves(
            [
              'Zakręciłam wszystkie zawory, które znalazłam',
              'Zakręciłem wszystkie zawory, które znalazłem',
              'Zakręciłam wszystkie zawory, jakie znalazłam',
              'Zakręciłem wszystkie zawory, jakie znalazłem',
              'Zakręciłam wszystkie zawory, które mogłam znaleźć',
              'Zakręciłem wszystkie zawory, które mogłem znaleźć',
              'Zakręciłam wszystkie zawory, jakie mogłam znaleźć',
              'Zakręciłem wszystkie zawory, jakie mogłem znaleźć',
              'Zakręciłam wszystkie zawory, które udało mi się znaleźć',
              'Zakręciłem wszystkie zawory, które udało mi się znaleźć',
              'Zakręciłam wszystkie zawory, jakie udało mi się znaleźć',
              'Zakręciłem wszystkie zawory, jakie udało mi się znaleźć',
              'Zakręciłam każdy zawór, który znalazłam',
              'Zakręciłem każdy zawór, który znalazłem',
              'Zakręciłam każdy zawór, jaki znalazłam',
              'Zakręciłem każdy zawór, jaki znalazłem',
              'Zakręciłam każdy zawór, który mogłam znaleźć',
              'Zakręciłem każdy zawór, który mogłem znaleźć',
              'Zakręciłam każdy zawór, jaki mogłam znaleźć',
              'Zakręciłem każdy zawór, jaki mogłem znaleźć',
              'Zakręciłam każdy zawór, który udało mi się znaleźć',
              'Zakręciłem każdy zawór, który udało mi się znaleźć',
              'Pozakręcałam wszystkie zawory, które znalazłam',
              'Pozakręcałem wszystkie zawory, które znalazłem',
              'Pozakręcałam wszystkie zawory, jakie znalazłam',
              'Pozakręcałem wszystkie zawory, jakie znalazłem',
              'Zamknęłam wszystkie zawory, które znalazłam',
              'Zamknąłem wszystkie zawory, które znalazłem',
              'Zamknęłam wszystkie zawory, jakie znalazłam',
              'Zamknąłem wszystkie zawory, jakie znalazłem',
            ],
            [
              'a i tak zalaliśmy sąsiadów',
              'a sąsiadów i tak zalaliśmy',
              'a my i tak zalaliśmy sąsiadów',
              'a mimo to zalaliśmy sąsiadów',
              'a jednak zalaliśmy sąsiadów',
              'a mimo wszystko zalaliśmy sąsiadów',
              'ale i tak zalaliśmy sąsiadów',
              'ale sąsiadów i tak zalaliśmy',
              'ale mimo to zalaliśmy sąsiadów',
              'ale mimo wszystko zalaliśmy sąsiadów',
            ]
          ),
          // Only women may say zalałyśmy.
          ...halves(
            [
              'Zakręciłam wszystkie zawory, które znalazłam',
              'Zakręciłam wszystkie zawory, jakie znalazłam',
              'Zakręciłam wszystkie zawory, które mogłam znaleźć',
              'Zakręciłam wszystkie zawory, które udało mi się znaleźć',
              'Zakręciłam każdy zawór, który znalazłam',
              'Zakręciłam każdy zawór, jaki znalazłam',
            ],
            [
              'a i tak zalałyśmy sąsiadów',
              'a sąsiadów i tak zalałyśmy',
              'a my i tak zalałyśmy sąsiadów',
              'a mimo to zalałyśmy sąsiadów',
              'a jednak zalałyśmy sąsiadów',
              'a mimo wszystko zalałyśmy sąsiadów',
              'ale i tak zalałyśmy sąsiadów',
              'ale sąsiadów i tak zalałyśmy',
              'ale mimo to zalałyśmy sąsiadów',
              'ale mimo wszystko zalałyśmy sąsiadów',
            ]
          ),
        ],
        [
          'Вентилей много, и ó в слове zawór этого не любит. А «всё равно» – два коротких слова.',
          'One zawór, several… mind the ó. And “still” is two tiny words here.',
        ],
        [
          'Zawór – zawory: ó превращается в o. A i tak – «а всё равно». Самый нужный вентиль, как всегда, прятался за стиральной машиной.',
          'Zawór, zawory: the ó turns into o. A i tak is “and still”, when nothing has helped. The one that mattered was hiding behind the washing machine, as always.',
        ]
      )
    ),
  ],
  // 6. Turn it off, unscrew it, turn it on.
  [
    easier(
      tiles(
        ['Кто открутил колесо от моего велосипеда?', 'Who’s taken the wheel off my bike?'],
        [
          'Kto odkręcił koło od mojego roweru?',
          'Kto odkręcił od mojego roweru koło?',
          'Kto od mojego roweru odkręcił koło?',
          'Kto od mojego roweru koło odkręcił?',
          'Kto koło od mojego roweru odkręcił?',
          'Kto koło odkręcił od mojego roweru?',
        ],
        'mój zakręcił rowerem',
        [
          'Этим глаголом открывают краны и банки. А тут он добрался до колеса.',
          'The same verb opens taps and jars. This time it was a wheel.',
        ],
        [
          'Odkręcić можно кран, банку и колесо: всё, что крутится. От чего? – od roweru, родительный падеж. Седло пока на месте.',
          'Odkręcić is for taps, jars and wheels: anything that turns. Off what? Od roweru, in the genitive. The saddle is still there, for now.',
        ]
      )
    ),
    tiles(
      [
        'Я закрутил не тот вентиль, и теперь весь дом без воды.',
        'I turned off the wrong valve, and now the whole building has no water.',
      ],
      [
        'Zakręciłem zły zawór i teraz cały blok nie ma wody.',
        'Zakręciłem zły zawór i cały blok nie ma teraz wody.',
        'Zakręciłem zły zawór i cały blok teraz nie ma wody.',
        'Zakręciłem zły zawór i teraz nie ma wody cały blok.',
        'Zakręciłem zły zawór i teraz cały blok wody nie ma.',
        'Zakręciłem zły zawór i teraz wody nie ma cały blok.',
        'Zakręciłem zły zawór i teraz wody cały blok nie ma.',
        'Zakręciłem zły zawór i nie ma wody teraz cały blok.',
        'Zakręciłem zły zawór i cały blok wody teraz nie ma.',
        'Zakręciłem zły zawór i cały blok teraz wody nie ma.',
        'Zakręciłem zły zawór i nie ma teraz wody cały blok.',
        'Zakręciłem zły zawór i wody nie ma teraz cały blok.',
        'Zakręciłem zły zawór i wody teraz nie ma cały blok.',
        'Zakręciłem zły zawór i cały blok wody nie ma teraz.',
        'Zakręciłem zły zawór i cały blok nie ma wody teraz.',
        'Zły zawór zakręciłem i teraz cały blok nie ma wody.',
        'Zły zawór zakręciłem i cały blok nie ma teraz wody.',
        'Zły zawór zakręciłem i cały blok teraz nie ma wody.',
      ],
      'woda złego odkręciłem',
      ['В каком падеже вода, которой нет?', 'Which case does water take when there isn’t any?'],
      [
        'Nie ma wody: чего нет, то стоит в родительном. Zły – «плохой», но и «не тот»: zły zawór, zły numer. Сам вентиль ни в чём не виноват.',
        'What isn’t there goes in the genitive: nie ma wody. Zły is “bad”, but also “wrong”: zły zawór, zły numer. The valve itself is innocent.',
      ]
    ),
    harder(
      tiles(
        [
          'Когда я открываю горячую воду, муж в душе поёт на октаву выше.',
          'Whenever I turn on the hot water, my husband sings an octave higher in the shower.',
        ],
        [
          ...halves(
            ['Kiedy odkręcam ciepłą wodę', 'Kiedy ciepłą wodę odkręcam'],
            [
              'mąż pod prysznicem śpiewa o oktawę wyżej.',
              'mąż śpiewa pod prysznicem o oktawę wyżej.',
              'mąż śpiewa o oktawę wyżej pod prysznicem.',
              'mąż pod prysznicem o oktawę wyżej śpiewa.',
              'mąż o oktawę wyżej śpiewa pod prysznicem.',
              'mąż pod prysznicem śpiewa wyżej o oktawę.',
              'mąż śpiewa pod prysznicem wyżej o oktawę.',
              'mąż śpiewa wyżej o oktawę pod prysznicem.',
              'pod prysznicem mąż śpiewa o oktawę wyżej.',
              'pod prysznicem mąż śpiewa wyżej o oktawę.',
              'o oktawę wyżej śpiewa mąż pod prysznicem.',
            ]
          ),
          ...halves(
            [
              'Mąż pod prysznicem śpiewa o oktawę wyżej',
              'Mąż śpiewa pod prysznicem o oktawę wyżej',
              'Mąż śpiewa o oktawę wyżej pod prysznicem',
              'Mąż pod prysznicem o oktawę wyżej śpiewa',
              'Mąż o oktawę wyżej śpiewa pod prysznicem',
              'Mąż pod prysznicem śpiewa wyżej o oktawę',
              'Mąż śpiewa pod prysznicem wyżej o oktawę',
              'Mąż śpiewa wyżej o oktawę pod prysznicem',
              'Pod prysznicem mąż śpiewa o oktawę wyżej',
              'Pod prysznicem mąż śpiewa wyżej o oktawę',
            ],
            ['kiedy odkręcam ciepłą wodę.', 'kiedy ciepłą wodę odkręcam.']
          ),
        ],
        'oktawa wysoko prysznic',
        [
          'На сколько выше? Маленький предлог покажет разницу.',
          'How much higher? A tiny preposition shows the difference.',
        ],
        [
          'O oktawę wyżej: разницу показывает o с винительным. А горячая вода из крана по-польски просто ciepła. В старом доме её хватает только на одного.',
          'O oktawę wyżej: the difference takes o plus the accusative. Hot water from a tap is simply ciepła woda. In an old house there’s only enough of it for one.',
        ]
      )
    ),
  ],
  // 7. By ear: zanim, and what comes after it.
  [
    easier(
      scene(
        'Kogo szuka kapitan?',
        {
          listen:
            'Dzień dobry, mówi kapitan. Zanim wystartujemy, muszę znaleźć drugiego pilota. Czy ktoś go widział?',
          actor: 'professor',
        },
        ['Sternika jachtu.', 'Drugiego pilota.', 'Bramkarza drużyny.'],
        1,
        [
          'Капитан бывает и на корабле, и в команде. Что он собирается делать?',
          'A ship or a team can have a captain too. What is this one about to do?',
        ],
        [
          'Zanim wystartujemy значит «перед взлётом». Капитан ищет drugiego pilota, второго пилота.',
          'Zanim wystartujemy means “before we take off”. The captain is looking for drugiego pilota, the co-pilot.',
        ]
      )
    ),
    scene(
      'Co pan Rudek sprawdza przed snem?',
      {
        listen: 'Zanim pójdę spać, zawsze sprawdzam budzik. Dwa razy. Musi być wyłączony.',
        actor: 'rudek',
      },
      ['Czy budzik zadzwoni dwa razy.', 'Czy budzik jest na drugą.', 'Czy budzik jest wyłączony.'],
      2,
      [
        'К чему относится dwa razy? Дослушай последнюю фразу.',
        'What does dwa razy refer to? Listen to the last sentence.',
      ],
      [
        'Dwa razy относится к sprawdzam, «проверяю дважды». Рудек следит, чтобы будильник был wyłączony, то есть выключен.',
        'Dwa razy goes with sprawdzam, “I check twice”. Rudek makes sure his alarm is wyłączony, switched off.',
      ]
    ),
    harder(
      scene(
        'Co się wydarzyło wczoraj w teatrze?',
        {
          listen:
            'Szanowni państwo, prosimy wyłączyć telefony, zanim podniesiemy kurtynę. Wczoraj Hamlet zapytał: „Być albo nie być?”, a ktoś z trzeciego rzędu odpowiedział: „Halo, zaraz oddzwonię!”',
          actor: 'karolina',
        },
        ['Widz odebrał telefon.', 'Aktor zapomniał tekstu.', 'Telefon zadzwonił na scenie.'],
        0,
        ['Кто сидит в третьем ряду?', 'Who sits in the third row?'],
        [
          'В третьем ряду сидит публика, а zaraz oddzwonię – «сейчас перезвоню». Гамлет до сих пор ждёт ответа.',
          'The third row is the audience, and zaraz oddzwonię is “I’ll call you right back”. Hamlet is still waiting for an answer.',
        ]
      )
    ),
  ],
  // 8. Let’s do this before that.
  [
    easier(
      tiles(
        [
          'Давай запишем пароль, пока опять не забыли.',
          'Let’s write the password down before we forget it again.',
        ],
        [
          'Zapiszmy hasło, zanim znowu zapomnimy.',
          'Zapiszmy hasło, zanim zapomnimy znowu.',
          'Hasło zapiszmy, zanim znowu zapomnimy.',
          'Hasło zapiszmy, zanim zapomnimy znowu.',
          'Zanim znowu zapomnimy, zapiszmy hasło.',
          'Zanim zapomnimy znowu, zapiszmy hasło.',
          'Zanim znowu zapomnimy, hasło zapiszmy.',
          'Zanim zapomnimy znowu, hasło zapiszmy.',
          'Zapiszmy, zanim znowu zapomnimy hasło.',
        ],
        'nie zapominamy zapomnieć',
        [
          'Забывается всё в один миг. Какой это вид?',
          'Forgetting takes one second. Which aspect is that?',
        ],
        [
          '«Пока не забыли» – zanim zapomnimy: без nie и в будущем. А жёлтая бумажка на мониторе – это не тайник.',
          'Zanim zapomnimy: it only takes a second, so it’s perfective, and there’s no nie. A yellow note on the monitor is not a hiding place.',
        ]
      )
    ),
    tiles(
      [
        'Давай посчитаем стулья, прежде чем звать всю родню на праздники.',
        'Let’s count the chairs before we invite the whole family for Christmas.',
      ],
      [
        ...halves(
          ['Policzmy krzesła', 'Krzesła policzmy'],
          [
            'zanim zaprosimy całą rodzinę na święta.',
            'zanim zaprosimy na święta całą rodzinę.',
            'zanim całą rodzinę zaprosimy na święta.',
            'zanim na święta zaprosimy całą rodzinę.',
            'zanim całą rodzinę na święta zaprosimy.',
            'zanim na święta całą rodzinę zaprosimy.',
          ]
        ),
        ...halves(
          [
            'Zanim zaprosimy całą rodzinę na święta',
            'Zanim zaprosimy na święta całą rodzinę',
            'Zanim całą rodzinę zaprosimy na święta',
            'Zanim na święta zaprosimy całą rodzinę',
            'Zanim całą rodzinę na święta zaprosimy',
            'Zanim na święta całą rodzinę zaprosimy',
          ],
          ['policzmy krzesła.', 'krzesła policzmy.']
        ),
      ],
      'krzeseł zapraszamy cała',
      [
        '«Давай посчитаем» – одно слово. А кто будет звать родню?',
        '“Let’s count” is a single word. And who’s inviting the family?',
      ],
      [
        'Zanim zaprosimy: звать будем мы, и глагол это показывает. Стульев шесть, родственников девятнадцать, подоконников два.',
        'Zanim zaprosimy: the “we” is in the verb. That’s six chairs, nineteen relatives and two windowsills.',
      ]
    ),
    harder(
      tiles(
        [
          'Давай составим список, пока не зашли в магазин за молоком и не вышли с телевизором.',
          'Let’s make a list before we go into the shop for milk and come out with a television.',
        ],
        [
          ...halves(
            ['Zróbmy listę', 'Listę zróbmy'],
            [
              'zanim wejdziemy do sklepu po mleko i wyjdziemy z telewizorem.',
              'zanim wejdziemy po mleko do sklepu i wyjdziemy z telewizorem.',
              'zanim do sklepu wejdziemy po mleko i wyjdziemy z telewizorem.',
              'zanim po mleko wejdziemy do sklepu i wyjdziemy z telewizorem.',
              'zanim do sklepu po mleko wejdziemy i wyjdziemy z telewizorem.',
              'zanim po mleko do sklepu wejdziemy i wyjdziemy z telewizorem.',
              'zanim wejdziemy do sklepu po mleko i z telewizorem wyjdziemy.',
              'zanim wejdziemy po mleko do sklepu i z telewizorem wyjdziemy.',
            ]
          ),
          ...halves(
            [
              'Zanim wejdziemy do sklepu po mleko i wyjdziemy z telewizorem',
              'Zanim wejdziemy po mleko do sklepu i wyjdziemy z telewizorem',
              'Zanim do sklepu wejdziemy po mleko i wyjdziemy z telewizorem',
              'Zanim po mleko wejdziemy do sklepu i wyjdziemy z telewizorem',
              'Zanim do sklepu po mleko wejdziemy i wyjdziemy z telewizorem',
              'Zanim po mleko do sklepu wejdziemy i wyjdziemy z telewizorem',
              'Zanim wejdziemy do sklepu po mleko i z telewizorem wyjdziemy',
              'Zanim wejdziemy po mleko do sklepu i z telewizorem wyjdziemy',
            ],
            ['zróbmy listę.', 'listę zróbmy.']
          ),
        ],
        'za mlekiem nie',
        [
          'Вспомни «пойти по грибы». И посчитай, сколько nie нужно в польской фразе.',
          'Fetching milk takes a special preposition. And one zanim will do for both verbs.',
        ],
        [
          'Iść po mleko – как «пойти по грибы». Одного zanim хватает на два глагола, и nie не нужно. Скидка на телевизор, говорят, была отличная.',
          'You go po mleko and come out z telewizorem. One zanim covers both verbs, and neither needs a nie. In your defence, it was a very good price.',
        ]
      )
    ),
  ],
  // 9. Tell them what to do, and in what order.
  [
    easier(
      write(
        [
          'Ёж колючий. Подскажи Шарлотке, что сделать, прежде чем его обнимать.',
          'Hedgehogs have prickles. Tell Szarlotka what to do before she hugs one.',
        ],
        'Załóż rękawiczki, zanim go przytulisz!',
        'Tell Szarlotka what to do before she hugs the hedgehog: put gloves on, be careful, or leave him alone. A short order is enough.',
        [
          'Выручат перчатки. Их надевают тем же глаголом, что и крышку на блендер.',
          'Gloves would help. They go on with the same verb as the lid of a blender.',
        ],
        [
          'Załóż rękawiczki, zanim go przytulisz: сначала перчатки, потом нежности. Ёж, между прочим, обниматься не просил.',
          'Załóż rękawiczki, zanim go przytulisz: first the gloves, then the love. Nobody has asked the hedgehog, by the way.',
        ],
        [['szarlotka', 'Na podwórku jest jeż! Jaki śliczny! Zaraz go przytulę!']]
      )
    ),
    write(
      [
        'Помоги Джейсону успеть на самолёт: что сделать сначала, а что потом?',
        'Help Dzejson catch his plane: what should he do first, and what next?',
      ],
      'Wróć do domu po dokumenty, zanim pojedziesz na lotnisko! I weź prysznic.',
      'Tell Dzejson what to do first and what to do next so that he catches his plane to Barcelona. Any sensible order is fine.',
      [
        'Два действия и zanim между ними. Начать можно с wróć или weź.',
        'Two actions with zanim between them. You could start with wróć or weź.',
      ],
      [
        'Wróć po dokumenty, zanim pojedziesz na lotnisko: сначала документы, потом самолёт. Гантели в ручную кладь не берут.',
        'Wróć po dokumenty, zanim pojedziesz na lotnisko: papers first, plane second. Dumbbells don’t count as hand luggage.',
      ],
      [
        ['dzejson', 'Siema! Wygrałem weekend w Barcelonie!'],
        ['dzejson', 'Samolot za trzy godziny, a ja jestem jeszcze na siłowni! Co robić?'],
      ]
    ),
    harder(
      write(
        [
          'Рудек ещё никогда не сидел с ребёнком. Вежливо посоветуй, что сделать до прихода племянника, а что потом.',
          'Rudek has never looked after a child. Tell him politely what to do before his nephew comes, and what to do next.',
        ],
        'Zanim siostrzeniec przyjdzie, proszę schować wszystko, co może spaść, i na wszelki wypadek kupić lody. A potem może mu Pan poczytać bajki.',
        'Politely (proszę… or Pan) tell Pan Rudek what to do before his four-year-old nephew comes, and what to do with him afterwards. Any sensible advice is fine.',
        [
          'С Рудеком на «вы»: proszę schować… или może Pan… Сначала всё, что до прихода.',
          'Be polite: proszę schować… or może Pan… First everything before the visit.',
        ],
        [
          'Вежливый совет – proszę с инфинитивом или może Pan. На «ты» с Рудеком говорят только дети, так что завтра ему придётся привыкать.',
          'Polite advice is proszę plus an infinitive, or może Pan. Only children say ty to Rudek, so tomorrow he’ll hear it all day.',
        ],
        [
          ['rudek', 'Jutro przychodzi do mnie siostrzeniec. Na cały dzień.'],
          ['rudek', 'Ma cztery lata i nie pije kawy. Co się robi z takim gościem?'],
        ]
      )
    ),
  ],
  // 10. Just in case.
  [
    easier(
      tiles(
        ['На всякий случай я ничего не говорю.', 'I’m saying nothing, just in case.'],
        [
          'Na wszelki wypadek nic nie mówię.',
          'Na wszelki wypadek nie mówię nic.',
          'Nic nie mówię na wszelki wypadek.',
          'Nie mówię nic na wszelki wypadek.',
          'Nic na wszelki wypadek nie mówię.',
          'Nie mówię na wszelki wypadek nic.',
        ],
        'każdy coś mówić',
        ['Молчать по-польски надо дважды.', 'In Polish you have to say “not” twice to keep quiet.'],
        [
          'Nic nie mówię: два отрицания, как и по-русски. Проверенная тактика для совещаний и семейных ужинов.',
          'Nic nie mówię: Polish needs both negatives. A tried and tested tactic for meetings and family dinners.',
        ]
      )
    ),
    tiles(
      [
        'На всякий случай я сяду поближе к двери, потому что сосед сегодня читает свои стихи.',
        'I’ll sit near the door, just in case, because the neighbour’s reading his own poems tonight.',
      ],
      [
        ...halves(
          [
            'Na wszelki wypadek usiądę blisko drzwi',
            'Usiądę na wszelki wypadek blisko drzwi',
            'Usiądę blisko drzwi na wszelki wypadek',
            'Na wszelki wypadek blisko drzwi usiądę',
            'Blisko drzwi usiądę na wszelki wypadek',
          ],
          [
            'bo sąsiad czyta dziś swoje wiersze.',
            'bo sąsiad dziś czyta swoje wiersze.',
            'bo dziś sąsiad czyta swoje wiersze.',
            'bo sąsiad czyta swoje wiersze dziś.',
            'bo sąsiad swoje wiersze czyta dziś.',
            'bo sąsiad dziś swoje wiersze czyta.',
            'bo dziś sąsiad swoje wiersze czyta.',
            'bo dziś swoje wiersze czyta sąsiad.',
            'bo dziś czyta swoje wiersze sąsiad.',
            'bo swoje wiersze czyta dziś sąsiad.',
            'bo swoje wiersze dziś czyta sąsiad.',
          ]
        ),
        // Dziś is the same evening, wherever it stands.
        ...halves(
          [
            'Na wszelki wypadek usiądę dziś blisko drzwi',
            'Na wszelki wypadek dziś usiądę blisko drzwi',
            'Dziś na wszelki wypadek usiądę blisko drzwi',
            'Usiądę dziś na wszelki wypadek blisko drzwi',
            'Usiądę dziś blisko drzwi na wszelki wypadek',
          ],
          ['bo sąsiad czyta swoje wiersze.']
        ),
      ],
      'drzwiach wierszy usiąść',
      [
        'После blisko предлог не нужен. А какой нужен падеж?',
        'You don’t need a preposition after blisko. But which case is it?',
      ],
      [
        'Blisko чего? – drzwi: родительный падеж, просто форма та же. Swoje – значит, стихи его собственные. В этом и опасность.',
        'Blisko takes the genitive: blisko drzwi. Swoje tells you that the poems are his own, and that is exactly the problem.',
      ]
    ),
    harder(
      tiles(
        [
          'Жена спросила, заметил ли я что-нибудь, поэтому на всякий случай я похвалил причёску, туфли и занавески.',
          'My wife asked if I’d noticed anything, so I complimented her hair, her shoes and the curtains, just in case.',
        ],
        halves(
          ['Żona zapytała, czy coś zauważyłem', 'Żona zapytała, czy zauważyłem coś'],
          [
            'więc na wszelki wypadek pochwaliłem fryzurę, buty i firanki.',
            'więc pochwaliłem na wszelki wypadek fryzurę, buty i firanki.',
            'więc pochwaliłem fryzurę, buty i firanki na wszelki wypadek.',
            'więc pochwaliłem fryzurę, buty i na wszelki wypadek firanki.',
            'więc na wszelki wypadek pochwaliłem fryzurę, firanki i buty.',
            'więc na wszelki wypadek pochwaliłem buty, fryzurę i firanki.',
            'więc na wszelki wypadek pochwaliłem buty, firanki i fryzurę.',
            'więc na wszelki wypadek pochwaliłem firanki, fryzurę i buty.',
            'więc na wszelki wypadek pochwaliłem firanki, buty i fryzurę.',
          ]
        ),
        'jeśli fryzura',
        [
          '«Заметил ли я» – это вопрос внутри предложения. Каким словом он начинается?',
          '“If” has two translations. Here it introduces a question, not a condition.',
        ],
        [
          'Косвенный вопрос вводит czy: zapytała, czy coś zauważyłem. А jeśli – «если», для условий. Правильным ответом была новая собака.',
          'She “asked if” is zapytała, czy. Jeśli is the “if” of conditions. The right answer was the new dog, by the way.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  barcelonie: ['Барселоне', 'Barcelona'],
  'być albo nie być': ['быть или не быть', 'to be or not to be'],
  'co się robi': ['что делают', 'what does one do'],
  'co się wydarzyło': ['что произошло', 'what happened'],
  czułem: ['я чувствовал', 'I felt, I could smell'],
  'do dziś': ['до сих пор', 'to this day'],
  'drugiego pilota': ['второго пилота', 'the co-pilot'],
  hamlet: ['Гамлет', 'Hamlet'],
  'jak myślisz': ['как ты думаешь', 'what do you think'],
  jeż: ['ёж', 'a hedgehog'],
  kapitan: ['капитан', 'the captain'],
  'kogo szuka': ['кого ищет', 'who is … looking for'],
  kurtynę: ['занавес', 'the curtain'],
  'ma cztery lata': ['ему четыре года', 'he’s four'],
  'miał maseczkę': ['был в маске', 'was wearing a mask'],
  'mówi kapitan': ['говорит командир корабля', 'this is your captain speaking'],
  musiał: ['ему пришлось', 'had to'],
  'na cały dzień': ['на целый день', 'for the whole day'],
  'na podwórku': ['во дворе', 'in the yard'],
  'nie będzie wody': ['не будет воды', 'there’ll be no water'],
  'nie pije kawy': ['не пьёт кофе', 'doesn’t drink coffee'],
  'nie zmieścił się': ['не поместился', 'it didn’t fit'],
  'o tym zapomniał': ['забыл об этом', 'forgot about it'],
  odpowiedział: ['ответил', 'answered'],
  pamięta: ['помнит', 'remembers'],
  'pan jutro przyjdzie': ['вы завтра придёте', 'you come tomorrow'],
  pięciu: ['пять', 'five'],
  'poczuł ten sos': ['почувствовал запах соуса', 'smelt that sauce'],
  podniesiemy: ['поднимем', 'we raise'],
  'przed jutrzejszą wizytą': ['перед завтрашним визитом', 'before tomorrow’s appointment'],
  'przed snem': ['перед сном', 'before bed'],
  przytulę: ['обниму', 'I’ll hug'],
  robiłaś: ['ты делала', 'you did'],
  samolot: ['самолёт', 'the plane'],
  'sąsiad z dołu': ['сосед снизу', 'the neighbour downstairs'],
  'schowajcie się': ['спрячьтесь', 'hide'],
  siostrzeniec: ['племянник, сын сестры', 'nephew, sister’s son'],
  smartfony: ['смартфоны', 'smartphones'],
  'szanowni państwo': ['уважаемые дамы и господа', 'ladies and gentlemen'],
  śliczny: ['хорошенький', 'adorable'],
  telefony: ['телефоны', 'phones'],
  umyć: ['помыть, почистить', 'to wash, to brush'],
  'w czwartek od ósmej': ['в четверг с восьми', 'on Thursday from eight'],
  wejdzie: ['войдёт', 'comes in'],
  wieczorami: ['по вечерам', 'in the evenings'],
  wujków: ['дядей', 'uncles'],
  wygrałem: ['я выиграл', 'I’ve won'],
  'wyjdą państwo': ['вы выйдете', 'you leave'],
  wyłączony: ['выключен', 'switched off'],
  wyłączyć: ['выключить', 'to switch off'],
  wystartujemy: ['взлетим', 'we take off'],
  'z takim gościem': ['с таким гостем', 'with a guest like that'],
  'z trzeciego rzędu': ['из третьего ряда', 'in the third row'],
  'za kanapą': ['за диваном', 'behind the sofa'],
  'zakręcić krany': ['закрыть краны', 'to turn the taps off'],
  zapytał: ['спросил', 'asked'],
  'zaraz oddzwonię': ['сейчас перезвоню', 'I’ll call you right back'],
  zgaście: ['погасите', 'switch off'],
  znaleźć: ['найти', 'to find'],
};
