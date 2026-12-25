import { bi } from '../../concert/schema.ts';
import type { Words } from '../../concert/words.ts';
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

const id = 't02u1';

const before = lesson(
  id + 'l1',
  'grammar',
  'teodor',
  ['Сначала это, потом то', 'First this, then that'],
  [
    'Скажи, что сделать до того, как случится что-то другое: zanim.',
    'Say what to do before something else happens: zanim.',
  ],
  [
    meaning(
      'Co trzeba zrobić najpierw?',
      { lines: [['teodor', 'Zanim włączysz blender, załóż pokrywkę.']] },
      'zanim',
      ['Włączyć blender.', 'Założyć pokrywkę.', 'Umyć ściany.'],
      1,
      [
        'Что будет, если сразу нажать на кнопку?',
        'What happens if you go straight for the button?',
      ],
      [
        'Zanim – «прежде чем». В предложении первым стоит блендер, а в жизни первой идёт крышка. Иначе придётся мыть стены.',
        'Zanim is “before”. The blender comes first in the sentence, but in real life the lid does. Otherwise you’ll be washing the walls.',
      ]
    ),
    tiles(
      ['Позвони, прежде чем прийти.', 'Call before you come over.'],
      ['Zadzwoń, zanim przyjdziesz.', 'Zanim przyjdziesz, zadzwoń.'],
      'przed przychodzisz przyjść',
      [
        'По глаголу после zanim всегда видно, кто действует.',
        'Przed goes with a noun. Which word goes with a verb?',
      ],
      [
        'По-русски «прежде чем прийти», а после zanim инфинитива не бывает: zanim przyjdziesz. Хозяева как раз успеют спрятать беспорядок в шкаф.',
        'With a noun it’s przed: przed obiadem. With a verb it’s zanim: zanim przyjdziesz. Your hosts will have time to hide the mess in the wardrobe.',
      ]
    ),
    gap(
      'Zanim ___ tego maila, popraw pierwsze słowo: „Szalony Panie Dyrektorze”.',
      ['wysyłasz', 'wysłać', 'wyślesz'],
      2,
      [
        'Письмо уйдёт один раз, и вернуть его не выйдет.',
        'It’ll be sent once, and there’s no getting it back.',
      ],
      [
        'Отправишь один раз, поэтому совершенный вид: zanim wyślesz. А письмо начинают с Szanowny, «уважаемый», а не с Szalony, «безумный». Даже если это правда.',
        'You’ll send it once, so zanim takes the perfective: wyślesz. And a letter opens with Szanowny, “dear”, not with Szalony, “crazy”. Even if it’s true.',
      ]
    ),
    meaning(
      'Dlaczego mama mówi o kurtce?',
      { context: 'Jest trzydzieści stopni, a mama woła: „Weź kurtkę na wszelki wypadek!”' },
      'na wszelki wypadek',
      ['Może się zrobić zimno.', 'Na drodze był wypadek.', 'Na dworze pada śnieg.'],
      0,
      ['Сейчас жарко. О чём мама думает наперёд?', 'It’s hot now. What is Mum thinking ahead to?'],
      [
        'Na wszelki wypadek – «на всякий случай»: вдруг похолодает. Отдельно wypadek – несчастный случай, но здесь страдает только тот, кто весь день таскает куртку под мышкой.',
        'Na wszelki wypadek is “just in case”: it might turn cold. On its own, wypadek is an accident, but here the only victim is the one who carries the jacket all day.',
      ]
    ),
    tiles(
      [
        'Прежде чем уехать в отпуск, давай перекроем воду.',
        'Before we go on holiday, let’s turn the water off.',
      ],
      [
        'Zanim wyjedziemy na urlop, zakręćmy wodę.',
        'Zanim na urlop wyjedziemy, zakręćmy wodę.',
        'Zakręćmy wodę, zanim wyjedziemy na urlop.',
        'Zakręćmy wodę, zanim na urlop wyjedziemy.',
      ],
      'wyjeżdżamy woda zakryjmy',
      ['Кран крутят, а не накрывают.', 'You turn a tap, you don’t cover it.'],
      [
        'Zakręcić wodę – перекрыть воду, а zakryć – накрыть, например крышкой. Теперь спокойно отдохнёте и вы, и соседи снизу.',
        'Zakręcić wodę is to turn the water off, zakryć is to cover. Now you can relax on your holiday, and so can the people downstairs.',
      ]
    ),
    gap(
      'Zapisz plik, ___ wyłączą prąd! Potem będzie za późno.',
      ['przed', 'zanim', 'kiedy'],
      1,
      ['Что должно случиться раньше?', 'Which has to happen first?'],
      [
        'Zanim wyłączą prąd – прежде чем отключат электричество. С kiedy вышло бы «сохрани, когда отключат», а в темноте сохранять поздно. После przed нужно существительное: przed obiadem.',
        'Zanim wyłączą prąd: before they cut the power. Kiedy would be “when they cut it”, and by then there’s nothing left to save. Przed needs a noun: przed obiadem.',
      ]
    ),
    meaning(
      'Jaki problem ma ta rodzina?',
      { context: 'Cieknie z sufitu, a nad nami nikt nie mieszka.' },
      'cieknie',
      ['Nikt nie chce z nimi mieszkać.', 'Sąsiedzi za głośno tańczą.', 'Z góry leci do nich woda.'],
      2,
      ['Пора искать ведро. Или зонтик.', 'Time to find a bucket. Or an umbrella.'],
      [
        'Cieknie – течёт там, где не должно: из крана, из трубы, с потолка. А кто забыл закрыть воду, если наверху никого нет, – загадка.',
        'Cieknie is “it’s leaking”: from a tap, a pipe or the ceiling. Who left the water on if nobody lives up there is a mystery.',
      ]
    ),
    tiles(
      [
        'Я залила ноутбук кофе раньше, чем сохранила фотографии.',
        'I spilled coffee on my laptop before I’d saved the photos.',
      ],
      [
        'Zalałam laptop kawą, zanim zapisałam zdjęcia.',
        'Zalałam laptop kawą, zanim zdjęcia zapisałam.',
        'Zalałam kawą laptop, zanim zapisałam zdjęcia.',
        'Laptop zalałam kawą, zanim zapisałam zdjęcia.',
        'Kawą zalałam laptop, zanim zapisałam zdjęcia.',
        'Zanim zapisałam zdjęcia, zalałam laptop kawą.',
        'Zanim zapisałam zdjęcia, zalałam kawą laptop.',
        'Zanim zdjęcia zapisałam, zalałam laptop kawą.',
        'Zanim zapisałam zdjęcia, laptop zalałam kawą.',
        'Zanim zapisałam zdjęcia, kawą zalałam laptop.',
      ],
      'kawę zapisać zalał',
      ['Залить чем? В польском kawa склоняется.', 'What did you spill? Use the instrumental.'],
      [
        'Zalać co czym: laptop kawą. По-русски «кофе» не меняется, а kawa меняется. Людей она будит, а ноутбуки – наоборот.',
        'Zalać takes two cases: laptop is the victim, in the accusative, and kawą is the liquid, in the instrumental. Coffee wakes people up. With laptops it’s the other way round.',
      ]
    ),
    gap(
      'Zanim ___ taksówka, zdążymy się jeszcze pokłócić.',
      ['przyjedzie', 'nie przyjedzie', 'przyjechać'],
      0,
      ['Такси приедет, сомнений нет.', 'The taxi will come. Nobody doubts that.'],
      [
        'По-русски «пока не приедет», а в польском отрицание лишнее: zanim przyjedzie taksówka. Помириться можно по дороге в аэропорт.',
        'After zanim there’s no infinitive and no nie: zanim przyjedzie taksówka. You can make up on the way to the airport.',
      ]
    ),
    tiles(
      [
        'Нам надо съесть шоколад, пока дети не вернулись из школы.',
        'We have to eat the chocolate before the kids get back from school.',
      ],
      [
        'Musimy zjeść czekoladę, zanim dzieci wrócą ze szkoły.',
        'Musimy zjeść czekoladę, zanim dzieci ze szkoły wrócą.',
        'Musimy zjeść czekoladę, zanim wrócą dzieci ze szkoły.',
        'Musimy zjeść czekoladę, zanim ze szkoły wrócą dzieci.',
        'Musimy zjeść czekoladę, zanim wrócą ze szkoły dzieci.',
        'Musimy czekoladę zjeść, zanim dzieci wrócą ze szkoły.',
        'Czekoladę musimy zjeść, zanim dzieci wrócą ze szkoły.',
        'Zanim dzieci wrócą ze szkoły, musimy zjeść czekoladę.',
        'Zanim dzieci ze szkoły wrócą, musimy zjeść czekoladę.',
        'Zanim wrócą dzieci ze szkoły, musimy zjeść czekoladę.',
        'Zanim ze szkoły wrócą dzieci, musimy zjeść czekoladę.',
        'Zanim wrócą ze szkoły dzieci, musimy zjeść czekoladę.',
      ],
      'nie wracają szkoła',
      ['Нужно ли здесь русское «не»?', 'They’ll come back once, and soon.'],
      [
        '«Пока дети не вернулись» – zanim dzieci wrócą: без nie и в будущем. Делиться – прекрасная привычка. С завтрашнего дня.',
        'Zanim dzieci wrócą is in the future, though English says “get back”. Sharing is a wonderful habit. Starting tomorrow.',
      ]
    ),
  ],
  { glossary: { zdążymy: bi('успеем', 'we’ll have time to') } }
);

const story = lesson(
  id + 'l2',
  'story',
  'szarlotka',
  ['Страница семнадцать', 'Page seventeen'],
  [
    'Шарлотка дома одна, а из-под стиральной машины льётся вода.',
    'Szarlotka is home alone, and water is pouring out from behind the washing machine.',
  ],
  [
    scene(
      'Dlaczego Szarlotka dzwoni do Teodora?',
      {
        lines: [
          ['szarlotka', 'Halo, Teodor? W naszej łazience pływa dywanik!'],
          ['teodor', 'Jak to pływa? Szarlotko, jest szósta rano, siedzę w pociągu.'],
          [
            'szarlotka',
            'Chciałam zrobić pranie, zanim wstanie słońce. Odpadła jakaś rura i zza pralki leje się woda!',
          ],
          [
            'teodor',
            'Spokojnie. Mamy na to instrukcję. Zielony segregator, strona siedemnasta. Leży na pralce.',
          ],
          ['szarlotka', 'Już nie leży! Właśnie przepłynął obok mnie!'],
        ],
      },
      ['Nie może znaleźć segregatora.', 'W łazience leje się woda.', 'Boi się, że Teodor zaśpi.'],
      1,
      ['Почему поплыл коврик?', 'Why is the bath mat floating?'],
      [
        'Zza pralki leje się woda – из-за стиральной машины льётся вода. А папку искать не надо: она только что проплыла мимо.',
        'Zza pralki leje się woda: water is pouring out from behind the washing machine. She doesn’t need to look for the binder. It’s just floated past.',
      ]
    ),
    scene(
      'Co trzeba było zrobić najpierw?',
      {
        lines: [
          ['teodor', 'Nie szkodzi, znam tę stronę na pamięć. Słuchaj. Zanim wyłączysz prąd…'],
          ['szarlotka', 'Wyłączyłam!'],
          ['teodor', '…znajdź latarkę.'],
          ['szarlotka', 'Aha. Teodorze? Nic nie widzę.'],
          ['teodor', 'Proszę cię, słuchaj do końca!'],
        ],
      },
      ['Znaleźć latarkę.', 'Wyłączyć prąd.', 'Zapalić światło.'],
      0,
      [
        'Дослушай Теодора до конца. Шарлотка не смогла.',
        'Listen to Teodor right to the end. Szarlotka couldn’t.',
      ],
      [
        'Zanim wyłączysz prąd, znajdź latarkę: сначала фонарик, потом электричество. Шарлотка сделала то, что услышала первым.',
        'Zanim wyłączysz prąd, znajdź latarkę: first the torch, then the power. Szarlotka did whatever she heard first.',
      ]
    ),
    scene(
      'Dlaczego woda jest już w kuchni?',
      {
        lines: [
          ['teodor', 'Punkt drugi. Zanim otworzysz drzwi…'],
          ['szarlotka', 'Otworzyłam! Od razu coś widać!'],
          ['teodor', '…połóż ręczniki na progu.'],
          ['szarlotka', 'Ojej. Woda już płynie do kuchni. Razem z dywanikiem.'],
        ],
      },
      [
        'Ręczniki na progu były za mokre.',
        'Teodor zapomniał zamknąć drzwi.',
        'Szarlotka za wcześnie otworzyła drzwi.',
      ],
      2,
      ['Что Теодор не успел договорить?', 'What didn’t Teodor get to say in time?'],
      [
        'Próg – порог. Сначала полотенца, потом дверь, но Шарлотка снова оказалась быстрее инструкции.',
        'Próg is the threshold. First the towels, then the door, but Szarlotka was quicker than the instructions again.',
      ]
    ),
    scene(
      'Dlaczego rada Karoliny pomogła?',
      {
        lines: [
          [
            'karolina',
            'Halo, tu Karolina! Mam jedną minutę, zaraz wchodzę na antenę. Dlaczego pan Rudek pisze, że słyszy morze?',
          ],
          ['teodor', 'Karolino, jesteśmy dopiero przy punkcie drugim.'],
          [
            'karolina',
            'Szarlotko, zakręć zawór za pralką, zanim zalejemy sąsiadów! To mieszkanie pana Rudka! Nie odda nam kaucji!',
          ],
          ['szarlotka', 'Zakręciłam! Już nie leci!'],
          ['teodor', 'Ale zawór jest dopiero w punkcie dziewiątym…'],
        ],
      },
      [
        'Karolina sama zakręciła zawór.',
        'Najważniejsza rzecz była na początku.',
        'Karolina przeczytała całą instrukcję.',
      ],
      1,
      [
        'С чего начинает Каролина, а с чего Теодор?',
        'How does Karolina start her sentence, and how does Teodor?',
      ],
      [
        'Каролина начала с главного: zakręć zawór. А zanim оставила на конец, когда Шарлотка уже сделала то, что нужно.',
        'Karolina started with what mattered, zakręć zawór, and left zanim for the end. By then Szarlotka had already done the right thing.',
      ]
    ),
    scene(
      'Jak pan Rudek mówi o wodzie w kuchni?',
      {
        lines: [
          ['szarlotka', 'Tylko że pokrętło zostało mi w łapie. Co mam z nim zrobić?'],
          ['karolina', 'Nie teraz, Szarlotko! Ktoś puka. To na pewno on!'],
          ['rudek', 'Dzień dobry. W mojej kuchni pada.'],
          ['szarlotka', 'Ojej, panie Rudku! Bardzo przepraszam! Już wycieram!'],
          ['rudek', 'Proszę się nie spieszyć. Zanim pani skończy, dopiję kawę. Pod parasolem.'],
          ['karolina', 'Szarlotko, dlaczego tam tak cicho? Co on robi?'],
          ['szarlotka', 'Zapisuje coś w zeszycie…'],
          ['rudek', 'Nic takiego. Miłego dnia.'],
        ],
      },
      ['Spokojnie i z ironią.', 'Głośno i ze złością.', 'Wesoło, bo lubi deszcz.'],
      0,
      [
        'Кофе под зонтом. Похоже на крик?',
        'Coffee under an umbrella. Does that sound like shouting?',
      ],
      [
        'W mojej kuchni pada – «у меня на кухне идёт дождь». Юмор у Рудека сухой, в отличие от кухни.',
        'W mojej kuchni pada: “It’s raining in my kitchen”. Rudek’s humour is dry. His kitchen isn’t.',
      ]
    ),
  ],
  {
    once: true,
    glossary: {
      'jak pan rudek': bi('как пан Рудек', 'how Mr Rudek'),
      pisze: bi('пишет', 'writes'),
      pływa: bi('плавает', 'is floating'),
      pomogła: bi('помог', 'helped'),
    },
  }
);

const practice = lesson(
  id + 'l3',
  'grammar',
  'rudek',
  ['Пока не поздно', 'Before it’s too late'],
  ['Предупреди, посоветуй, объясни порядок.', 'Warn, advise and say what comes first.'],
  [
    tiles(
      [
        'Подставь ведро и вытри пол, пока никто не поскользнулся.',
        'Put a bucket under it and wipe the floor before someone slips.',
      ],
      [
        'Podstaw wiadro i wytrzyj podłogę, zanim ktoś się poślizgnie.',
        'Podstaw wiadro i wytrzyj podłogę, zanim się ktoś poślizgnie.',
        'Podstaw wiadro i wytrzyj podłogę, zanim ktoś poślizgnie się.',
        'Zanim ktoś się poślizgnie, podstaw wiadro i wytrzyj podłogę.',
        'Zanim się ktoś poślizgnie, podstaw wiadro i wytrzyj podłogę.',
        'Zanim ktoś poślizgnie się, podstaw wiadro i wytrzyj podłogę.',
        'Wytrzyj podłogę i podstaw wiadro, zanim ktoś się poślizgnie.',
        'Wytrzyj podłogę i podstaw wiadro, zanim się ktoś poślizgnie.',
        'Wytrzyj podłogę i podstaw wiadro, zanim ktoś poślizgnie się.',
        'Zanim ktoś się poślizgnie, wytrzyj podłogę i podstaw wiadro.',
        'Zanim się ktoś poślizgnie, wytrzyj podłogę i podstaw wiadro.',
        'Zanim ktoś poślizgnie się, wytrzyj podłogę i podstaw wiadro.',
      ],
      'nikt piętro poślizgnąć',
      [
        'По-русски «никто не», хотя кто-то точно поскользнётся.',
        'Polish has two floors: one you wipe and one you live on.',
      ],
      [
        'Zanim ktoś się poślizgnie, дословно «прежде чем кто-то поскользнётся»: ни nikt, ни nie. Ведро ловит капли, тряпка – лужу. Осталось поймать сантехника.',
        'Podłoga is the floor you wipe, piętro is the one you live on. The bucket catches the drops and the cloth catches the puddle. Now you just have to catch a plumber.',
      ]
    ),
    gap(
      'Kran znowu kapie i nie mogę spać. ___ go mocniej.',
      ['Zakryj', 'Zakręć', 'Odkręć'],
      1,
      ['Крути, но в нужную сторону.', 'Turn it, but turn it the right way.'],
      [
        'Zakręcić – закрутить, odkręcić – открутить. А zakryć – накрыть: кран можно спрятать под полотенцем, но капать он будет и там.',
        'Zakręcić is to turn off, odkręcić is to turn on. Zakryć is to cover: you could hang a towel over the tap, but it would still drip.',
      ]
    ),
    tiles(
      ['На всякий случай я поставил три будильника.', 'I’ve set three alarms, just in case.'],
      [
        'Na wszelki wypadek nastawiłem trzy budziki.',
        'Na wszelki wypadek trzy budziki nastawiłem.',
        'Nastawiłem trzy budziki na wszelki wypadek.',
        'Nastawiłem na wszelki wypadek trzy budziki.',
        'Trzy budziki nastawiłem na wszelki wypadek.',
      ],
      'każdy budzik trzech',
      ['«Всякий» здесь не każdy.', 'It’s a fixed phrase, and there’s no każdy in it.'],
      [
        'Na wszelki wypadek не меняется никогда. Первый будильник будит, второй злит, третий поднимает.',
        'Na wszelki wypadek never changes. The first alarm wakes you, the second annoys you, the third gets you up.',
      ]
    ),
    scene(
      'Gdzie są teraz nowe buty?',
      {
        context:
          'Kurier zostawił paczkę na trzecim piętrze, a ja mieszkam na drugim. Sąsiadka z góry mówi, że buty są bardzo wygodne.',
      },
      ['Na nogach sąsiadki.', 'W samochodzie kuriera.', 'Na drugim piętrze.'],
      0,
      [
        'Откуда соседка знает, что они удобные?',
        'How does the neighbour know they’re comfortable?',
      ],
      [
        'Соседка их уже носит. А trzecie piętro по-русски – четвёртый этаж: первый называется parter, и считать начинают со следующего.',
        'She’s already wearing them. Polish floors work like British ones: trzecie piętro is the third floor, and the ground floor is parter.',
      ]
    ),
    tiles(
      [
        'Эта бутылка протекает, у меня весь рюкзак мокрый!',
        'This bottle’s leaking, my whole rucksack is wet!',
      ],
      [
        'Ta butelka cieknie, cały plecak mam mokry!',
        'Ta butelka cieknie, mam cały plecak mokry!',
        'Ta butelka cieknie, mam cały mokry plecak!',
        'Ta butelka cieknie, mam mokry cały plecak!',
        'Ta butelka cieknie, plecak mam cały mokry!',
        'Ta butelka cieknie, mam plecak cały mokry!',
        'Cieknie ta butelka, cały plecak mam mokry!',
        'Cieknie ta butelka, mam cały plecak mokry!',
        'Cały plecak mam mokry, ta butelka cieknie!',
        'Mam cały plecak mokry, ta butelka cieknie!',
        'Mam cały mokry plecak, ta butelka cieknie!',
        'Plecak mam cały mokry, ta butelka cieknie!',
      ],
      'butelkę mokra całego',
      ['«У меня» здесь – глагол mieć.', '“My” is hiding in a verb here.'],
      [
        'Cały plecak mam mokry – «у меня весь рюкзак мокрый». На бутылке написано «не протекает», но читать она не умеет.',
        'Plecak mam mokry: literally, “I have the rucksack wet”. The label says “leakproof”, but the bottle can’t read.',
      ]
    ),
    gap(
      'Zróbmy zdjęcie choinki, zanim kot ___ ją po raz pierwszy.',
      ['przewraca', 'przewrócić', 'przewróci'],
      2,
      ['Один прыжок, и ёлка на полу.', 'One jump, and the tree’s on the floor.'],
      [
        'Опрокинет одним прыжком, поэтому совершенный вид: zanim przewróci. Po raz pierwszy – «в первый раз»: хозяева своего кота знают.',
        'It’ll take him one jump, so zanim needs the perfective: przewróci. Po raz pierwszy is “for the first time”. They know their cat.',
      ]
    ),
    tiles(
      [
        'Прежде чем взять ножницы, спроси клиента, чего он хочет.',
        'Before you pick up the scissors, ask the client what he wants.',
      ],
      [
        'Zanim weźmiesz nożyczki, zapytaj klienta, czego chce.',
        'Zanim nożyczki weźmiesz, zapytaj klienta, czego chce.',
        'Zapytaj klienta, czego chce, zanim weźmiesz nożyczki.',
        'Zapytaj klienta, czego chce, zanim nożyczki weźmiesz.',
      ],
      'bierzesz wziąć klientowi',
      [
        'По-русски «прежде чем взять». А кто возьмёт?',
        'You’ll pick them up once. Which form says that?',
      ],
      [
        'Zanim weźmiesz: инфинитива после zanim нет. Волосы отрастут, но не к пятнице.',
        'Zanim weźmiesz: you, once, so it’s perfective. Hair grows back, but not by Friday.',
      ]
    ),
    gap(
      'Zakręć wodę, bo zaraz ___ sąsiadów!',
      ['nalejemy', 'zalejemy', 'rozlejemy'],
      1,
      ['Соседи живут снизу, а вода течёт вниз.', 'They live downstairs, and water runs down.'],
      [
        'Nalać можно чай, rozlać – суп, а соседей – только zalać, «залить». Zatopić тоже не подойдёт: топят корабли.',
        'Nalać is to pour, rozlać is to spill, and only zalać, “to flood”, works for neighbours. Zatopić won’t do either: that’s for ships.',
      ]
    ),
    tiles(
      [
        'Прежде чем я успел сделать фото, олень убежал.',
        'Before I had time to take a photo, the deer ran away.',
      ],
      [
        'Zanim zdążyłem zrobić zdjęcie, jeleń uciekł.',
        'Zanim zdążyłem zdjęcie zrobić, jeleń uciekł.',
        'Jeleń uciekł, zanim zdążyłem zrobić zdjęcie.',
        'Jeleń uciekł, zanim zdążyłem zdjęcie zrobić.',
        'Jeleń, zanim zdążyłem zrobić zdjęcie, uciekł.',
      ],
      'zdążyć zrobię uciekać',
      ['«Успеть» здесь стоит сразу после zanim.', '“Have time to” is a single verb in Polish.'],
      [
        'Zanim zdążyłem + инфинитив – «прежде чем я успел». Зато получился прекрасный портрет куста.',
        'Zanim zdążyłem plus an infinitive is “before I had time to…”. You did get a lovely portrait of a bush.',
      ]
    ),
    scene(
      'Jaka wizyta spodoba się panu Rudkowi?',
      {
        listen:
          'Dzień dobry, proszę wejść. Zanim pani usiądzie, mam tylko jedno pytanie. O której pani wychodzi?',
        actor: 'rudek',
      },
      ['Długa i wesoła.', 'Z ciastem i kawą.', 'Bardzo krótka.'],
      2,
      [
        'Гостья ещё не села, а он уже спрашивает…',
        'She hasn’t even sat down, and he’s already asking…',
      ],
      [
        'O której pani wychodzi? – «во сколько вы уходите?». И узнать это надо, zanim pani usiądzie. Рудек любит гостей, особенно когда они уходят.',
        'O której pani wychodzi? is “What time are you leaving?”, and he asks it zanim pani usiądzie, before she’s even sat down. Rudek loves visitors, especially when they leave.',
      ]
    ),
  ],
  {
    glossary: {
      'na drugim': bi('на третьем', 'on the second'),
      wizyta: bi('визит', 'a visit'),
      wychodzi: bi('уходите', 'are leaving'),
    },
  }
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Перед выходом', 'On the way out'],
  [
    'Каролина с микрофоном ловит соседей на лестнице.',
    'Karolina catches her neighbours on the stairs, microphone in hand.',
  ],
  [
    scene(
      'O co dziś pyta Karolina?',
      {
        lines: [
          ['karolina', 'Dzień dobry, tu Karolina, na żywo ze schodów naszej kamienicy.'],
          [
            'karolina',
            'Wczoraj mieliśmy tu małą powódź, więc dziś pytam sąsiadów: co robicie, zanim wyjdziecie z domu?',
          ],
        ],
      },
      [
        'Kto wczoraj zalał łazienkę.',
        'Dokąd sąsiedzi wychodzą tak rano.',
        'Co sąsiedzi robią przed wyjściem.',
      ],
      2,
      ['Её вопрос идёт после слов pytam sąsiadów.', 'Her question comes after pytam sąsiadów.'],
      [
        'Zanim wyjdziecie z domu – прежде чем выйдете. С существительным то же самое: przed wyjściem. А чей был потоп, она в эфире тактично не говорит.',
        'Zanim wyjdziecie z domu: before you leave the house. With a noun it’s przed wyjściem. Whose flood it was, she tactfully keeps to herself.',
      ]
    ),
    scene(
      'Po co Teodor wraca na górę?',
      {
        lines: [
          [
            'teodor',
            'Zanim wyjdę, sprawdzam wodę, gaz i prąd. Potem zamykam drzwi i schodzę na dół.',
          ],
          ['karolina', 'I idziesz do pracy?'],
          ['teodor', 'Jeszcze nie. Wracam na górę i sprawdzam, czy wszystko sprawdziłem.'],
        ],
      },
      [
        'Żeby zamknąć drzwi na klucz.',
        'Żeby sprawdzić wszystko jeszcze raz.',
        'Żeby jednak zostać w domu.',
      ],
      1,
      ['Дверь он уже закрыл. Что ещё?', 'He’s already locked the door. So what’s left?'],
      [
        'Sprawdzam, czy wszystko sprawdziłem – «проверяю, всё ли я проверил». При такой лестнице и спортзал не нужен.',
        'Sprawdzam, czy wszystko sprawdziłem: “I check that I’ve checked everything”. With stairs like these, who needs a gym?',
      ]
    ),
    scene(
      'Dlaczego profesor się spóźnia?',
      {
        lines: [
          ['professor', 'Zanim wyjdę, czytam jedną stronę książki. Tylko jedną!'],
          ['karolina', 'To dlaczego pan się zawsze spóźnia, panie profesorze?'],
          ['professor', 'Bo potem muszę wiedzieć, co jest na następnej.'],
        ],
      },
      [
        'Nigdy nie kończy na jednej stronie.',
        'Czyta bardzo wolno i uważnie.',
        'Nie może znaleźć swojej książki.',
      ],
      0,
      ['Что он делает, когда страница заканчивается?', 'What does he do when the page ends?'],
      [
        'Co jest na następnej? – «что на следующей?». Страницы как семечки: на одной не остановиться.',
        'Co jest na następnej? is “What’s on the next one?”. Pages are like crisps. Nobody stops at one.',
      ]
    ),
    scene(
      'Co naprawdę słyszy Bociana?',
      {
        lines: [
          [
            'bociana',
            'Kochana, ja zawsze wychodzę trzy razy! Zanim naprawdę wyjdę, dwa razy wracam, bo słyszę brawa!',
          ],
          [
            'karolina',
            'To nie są brawa, Bociano. To sąsiedzi pukają w ścianę, bo trzaskasz drzwiami.',
          ],
        ],
      },
      ['Brawa publiczności.', 'Pukanie sąsiadów.', 'Własny śpiew.'],
      1,
      ['Кому верить: Бочане или Каролине?', 'Who’s right, Bociana or Karolina?'],
      [
        'Brawa – аплодисменты, а trzaskać drzwiami – хлопать дверью. Так что хлопает здесь только сама Бочана.',
        'Brawa is applause, and trzaskać drzwiami is to slam the door. The neighbours are knocking on the wall, and not for an encore.',
      ]
    ),
    scene(
      'Dlaczego pan Rudek rzadko wychodzi?',
      {
        lines: [
          ['karolina', 'O, pan Rudek! A co pan robi, zanim wyjdzie z domu?'],
          ['rudek', 'Zadaję sobie pytanie: po co? I zostaję.'],
          ['karolina', 'Ale dziś pan wychodzi. I to z fotelem!'],
          ['rudek', 'Z mieszkania. Nie z domu.'],
        ],
      },
      ['Boi się wody na schodach.', 'Ma za ciężki fotel.', 'Nie widzi powodu.'],
      2,
      ['Какой вопрос он себе задаёт?', 'What does he ask himself?'],
      [
        'Po co? – «зачем?». Ответа обычно не находится, и он остаётся. С таким креслом это нетрудно.',
        'Po co? is “What for?”. He can’t usually think of an answer, so he stays in. With an armchair like that, who wouldn’t?',
      ]
    ),
    scene(
      'Dlaczego Szarlotka jest w kapciach?',
      {
        lines: [
          ['szarlotka', 'A ja dziś wyszłam, zanim zadzwonił budzik!'],
          ['karolina', 'Szarlotko, ty masz na nogach kapcie.'],
          ['szarlotka', 'Bo wyszłam też, zanim znalazłam buty!'],
        ],
      },
      ['Za bardzo się spieszyła.', 'Zaraz wraca do łóżka.', 'Jej buty jeszcze schną.'],
      0,
      ['Что она сделала раньше, чем следовало?', 'What did she do too soon?'],
      [
        'Wyszłam, zanim znalazłam buty – «вышла раньше, чем нашла ботинки». Kapcie – тапки. Зато на остановке она будет первой.',
        'Wyszłam, zanim znalazłam buty: she left before she’d found her shoes. Kapcie are slippers. Still, she’ll be first at the bus stop.',
      ]
    ),
  ],
  {
    once: true,
    glossary: {
      czytam: bi('читаю', 'I read'),
      idziesz: bi('идёшь', 'do you go'),
      wracam: bi('возвращаюсь', 'I go back'),
      wyjdę: bi('выйду', 'I go out'),
      zamykam: bi('закрываю', 'I lock'),
    },
  }
);

const review = lesson(
  id + 'l5',
  'review',
  'dzejson',
  ['Вспоминаем', 'Looking back'],
  ['То, что пора повторить, и твои ошибки.', 'What’s due today, and your mistakes.'],
  []
);

const final = lesson(
  id + 'l6',
  'review',
  'bociana',
  ['Сухо!', 'Dry at last!'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      [
        'Прежде чем повесить картину, Теодор два часа измерял стену.',
        'Before he hung the picture, Teodor spent two hours measuring the wall.',
      ],
      [
        'Zanim powiesił obraz, Teodor dwie godziny mierzył ścianę.',
        'Zanim powiesił obraz, Teodor mierzył ścianę dwie godziny.',
        'Zanim powiesił obraz, Teodor mierzył dwie godziny ścianę.',
        'Zanim Teodor powiesił obraz, dwie godziny mierzył ścianę.',
        'Zanim Teodor powiesił obraz, mierzył ścianę dwie godziny.',
        'Zanim Teodor powiesił obraz, mierzył dwie godziny ścianę.',
        'Teodor dwie godziny mierzył ścianę, zanim powiesił obraz.',
        'Teodor mierzył ścianę dwie godziny, zanim powiesił obraz.',
        'Teodor mierzył dwie godziny ścianę, zanim powiesił obraz.',
        'Teodor, zanim powiesił obraz, dwie godziny mierzył ścianę.',
        'Teodor, zanim powiesił obraz, mierzył ścianę dwie godziny.',
        'Dwie godziny Teodor mierzył ścianę, zanim powiesił obraz.',
        'Zanim powiesił obraz, Teodor przez dwie godziny mierzył ścianę.',
        'Zanim powiesił obraz, Teodor mierzył ścianę przez dwie godziny.',
        'Zanim powiesił obraz, Teodor mierzył przez dwie godziny ścianę.',
        'Zanim powiesił obraz, przez dwie godziny Teodor mierzył ścianę.',
        'Zanim Teodor powiesił obraz, przez dwie godziny mierzył ścianę.',
        'Zanim Teodor powiesił obraz, mierzył ścianę przez dwie godziny.',
        'Zanim Teodor powiesił obraz, mierzył przez dwie godziny ścianę.',
        'Teodor przez dwie godziny mierzył ścianę, zanim powiesił obraz.',
        'Teodor mierzył ścianę przez dwie godziny, zanim powiesił obraz.',
        'Teodor mierzył przez dwie godziny ścianę, zanim powiesił obraz.',
        'Teodor, zanim powiesił obraz, przez dwie godziny mierzył ścianę.',
        'Teodor, zanim powiesił obraz, mierzył ścianę przez dwie godziny.',
        'Przez dwie godziny Teodor mierzył ścianę, zanim powiesił obraz.',
      ],
      'wieszał godzin przez',
      [
        'Одно действие долгое, другое – на один раз.',
        'One action went on and on, the other took a second.',
      ],
      [
        'Mierzył долго, powiesił один раз: два вида в одном предложении. Картина висит идеально. Теперь он измеряет картину.',
        'Mierzył went on for two hours, powiesił happened once, so one sentence needs both aspects. The picture is perfectly straight. Now he’s measuring the picture.',
      ]
    ),
    sort(
      [
        'Zdążę wrócić, zanim przyjdą goście.',
        'Zdążę wrócić, zanim goście przyjdą.',
        'Zanim przyjdą goście, zdążę wrócić.',
        'Zanim goście przyjdą, zdążę wrócić.',
        'Goście przyjdą, zanim zdążę wrócić.',
        'Przyjdą goście, zanim zdążę wrócić.',
        'Zanim zdążę wrócić, przyjdą goście.',
        'Zanim zdążę wrócić, goście przyjdą.',
      ],
      ['Сначала реши, кто будет дома раньше.', 'Decide who’s home first: you or the guests.'],
      [
        'Zdążę wrócić, zanim przyjdą goście – успею раньше гостей. Goście przyjdą, zanim zdążę wrócić – гости успеют раньше меня. Слова те же, а вечер совсем другой.',
        'Zdążę wrócić, zanim przyjdą goście: I’ll be back in time. Goście przyjdą, zanim zdążę wrócić: they’ll get there first. The same words, a very different evening.',
      ]
    ),
    tiles(
      ['У меня течёт из носа, есть платок?', 'My nose is running. Have you got a tissue?'],
      [
        'Cieknie mi z nosa, masz chusteczkę?',
        'Z nosa mi cieknie, masz chusteczkę?',
        'Masz chusteczkę? Cieknie mi z nosa.',
        'Masz chusteczkę? Z nosa mi cieknie.',
      ],
      'nosie ciekną chusteczka',
      [
        'Из чего течёт? Родительный падеж.',
        'In Polish your nose doesn’t run. Something leaks from it.',
      ],
      [
        'Cieknie говорят о кранах, трубах и носах. Сантехник поможет только с первыми двумя.',
        'Cieknie works for taps, pipes and noses. A plumber can only help with the first two.',
      ]
    ),
    scene(
      'Co Marek ma zrobić tuż przed wyjściem?',
      {
        context:
          'Cześć, Marku! Zanim weźmiesz prysznic, odkręć zawór pod zlewem. Zanim wyjdziesz, zakręć go, bo rura trochę cieknie. A jeśli zadzwoni telefon, to tylko papuga. Ola',
      },
      ['Odkręcić zawór.', 'Odebrać telefon.', 'Zakręcić zawór.'],
      2,
      [
        'Поручений два, и перед каждым zanim. Какое – о выходе?',
        'There are two orders with zanim. Which one is about going out?',
      ],
      [
        'Zanim weźmiesz prysznic – odkręć, а zanim wyjdziesz, то есть tuż przed wyjściem, – zakręć. На звонки пусть отвечает попугай.',
        'Zanim weźmiesz prysznic: odkręć. Zanim wyjdziesz, so tuż przed wyjściem: zakręć. As for the phone, the parrot can get it.',
      ]
    ),
    translate(
      [
        'Закрой кран, пока мы не затопили весь отель!',
        'Turn the tap off before we flood the whole hotel!',
      ],
      [
        'Zakręć kran, zanim zalejemy cały hotel',
        'Zanim zalejemy cały hotel, zakręć kran',
        'Zakręć wodę, zanim zalejemy cały hotel',
        'Zanim zalejemy cały hotel, zakręć wodę',
        'Zakręć ten kran, zanim zalejemy cały hotel',
        'Zakręć kurek, zanim zalejemy cały hotel',
        'Zakręć kran, zanim cały hotel zalejemy',
        'Zakręć kran, nim zalejemy cały hotel',
        'Nim zalejemy cały hotel, zakręć kran',
        'Zakręć wodę, nim zalejemy cały hotel',
        'Zamknij kran, zanim zalejemy cały hotel',
        'Zanim zalejemy cały hotel, zamknij kran',
        'Zamknij wodę, zanim zalejemy cały hotel',
      ],
      [
        '«Пока не» по-польски – одно слово, и никакого nie после него.',
        'Which “before” goes with a verb? And you’d only flood the hotel once.',
      ],
      [
        'Zanim zalejemy: по-русски «пока не затопили», а в польском nie лишнее. Бассейн у отеля уже есть, второй в холле ни к чему.',
        'Zanim zalejemy: no nie, just a perfective verb. The hotel already has a pool. It doesn’t need another one in the lobby.',
      ]
    ),
    tiles(
      [
        'Я открыла красный кран, а течёт холодная вода.',
        'I turned on the red tap, but cold water’s coming out.',
      ],
      [
        'Odkręciłam czerwony kran, a leci zimna woda.',
        'Odkręciłam czerwony kran, a leci woda zimna.',
        'Odkręciłam czerwony kran, a woda leci zimna.',
        'Odkręciłam czerwony kran, a zimna woda leci.',
        'Czerwony kran odkręciłam, a leci zimna woda.',
      ],
      'zakręciłam czerwona zimną',
      ['Из крана вода по-польски «летит».', 'In Polish, water “flies” out of a tap.'],
      [
        'Odkręcić – открыть кран, zakręcić – закрыть. Вода из крана leci, дословно «летит». Горячая, похоже, уже улетела.',
        'Odkręcić is to turn on, zakręcić is to turn off. Water from a tap leci, literally “flies”. The hot water seems to have flown already.',
      ]
    ),
    scene(
      'Dlaczego sąsiedzi naprawdę piją melisę?',
      {
        listen:
          'Kochani, zanim zaśpiewam, piję herbatę z miodem. A sąsiedzi piją wtedy melisę. Też dbają o głos!',
        actor: 'bociana',
      },
      ['Boli ich gardło.', 'Chcą się uspokoić.', 'Będą śpiewać z Bocianą.'],
      1,
      [
        'Певице полезен мёд. А что полезно слушателям?',
        'Honey is good for the singer. What’s good for the audience?',
      ],
      [
        'Мелиссу в Польше пьют, чтобы успокоить нервы: перед экзаменом, перед свадьбой и, как видно, перед концертом Бочаны.',
        'Poles drink melisa, lemon balm tea, to calm their nerves: before an exam, before a wedding and, it seems, before Bociana sings.',
      ]
    ),
    tiles(
      [
        'Давай что-нибудь съедим, прежде чем пойти к Оле на ужин.',
        'Let’s eat something before we go to Ola’s for dinner.',
      ],
      [
        'Zjedzmy coś, zanim pójdziemy do Oli na kolację.',
        'Zjedzmy coś, zanim pójdziemy na kolację do Oli.',
        'Zjedzmy coś, zanim do Oli pójdziemy na kolację.',
        'Coś zjedzmy, zanim pójdziemy do Oli na kolację.',
        'Zanim pójdziemy do Oli na kolację, zjedzmy coś.',
        'Zanim pójdziemy na kolację do Oli, zjedzmy coś.',
        'Zanim do Oli pójdziemy na kolację, zjedzmy coś.',
        'Zanim pójdziemy do Oli na kolację, coś zjedzmy.',
      ],
      'idziemy Ola kolacja',
      [
        'Оля готовит редко, но смело. А пойдём мы один раз.',
        'Ola’s cooking is adventurous. And we’re only going once.',
      ],
      [
        'Zanim pójdziemy – совершенный вид, один поход в гости. Порядок простой: бутерброд, Олин суп, комплименты.',
        'Zanim pójdziemy is perfective: one visit. The order is simple: a sandwich, Ola’s soup, the compliments.',
      ]
    ),
    write(
      [
        'Теперь инструкция нужна самому Теодору. Скажи, что сделать сначала, а что потом.',
        'This time it’s Teodor who needs instructions. Tell him what to do first and what to do next.',
      ],
      'Zakręć wodę, zanim zaleje ci projekty! Potem podnieś je z podłogi i podstaw wiadro.',
      'Tell Teodor what to do first and what to do next: turn the water off and save the designs from the wet floor. Any sensible order is fine.',
      [
        'Начни с главного, а причину добавь через zanim.',
        'Start with the main thing, then add the reason with zanim.',
      ],
      [
        'Zakręć wodę, zanim zaleje ci projekty: главное вперёд, как у Каролины. Девять пунктов не понадобились.',
        'Zakręć wodę, zanim zaleje ci projekty: the main thing first, the way Karolina does it. No need for nine points.',
      ],
      [
        [
          'teodor',
          'Halo, tu Teodor! W moim biurze cieknie rura, na podłodze leżą projekty, a segregator został w domu. Co robić?',
        ],
      ]
    ),
    tiles(
      [
        'Наконец-то сухо, но на всякий случай я оставлю ведро.',
        'It’s dry at last, but I’ll leave the bucket there, just in case.',
      ],
      [
        'Nareszcie sucho, ale na wszelki wypadek zostawię wiadro.',
        'Nareszcie sucho, ale na wszelki wypadek wiadro zostawię.',
        'Nareszcie sucho, ale zostawię wiadro na wszelki wypadek.',
        'Nareszcie sucho, ale zostawię na wszelki wypadek wiadro.',
        'Nareszcie sucho, ale wiadro zostawię na wszelki wypadek.',
        'Nareszcie sucho, ale wiadro na wszelki wypadek zostawię.',
      ],
      'suchy wiadra zostawić',
      ['«Сухо» и по-польски наречие.', 'Here “dry” is an adverb, not an adjective.'],
      [
        'Sucho, zimno, cicho: о том, что вокруг, говорят наречием, с jest или без него. А ведро пусть постоит. Дом старый.',
        'Sucho, zimno, cicho: how things are around you takes an adverb in Polish, with or without jest. And do leave the bucket. It’s an old house.',
      ]
    ),
  ]
);

export const unit1: Unit = unit({
  id,
  title: bi('Перекрой воду!', 'Turn the water off!'),
  goal: bi(
    'Объясни по телефону, что делать, пока льётся вода.',
    'Explain on the phone what to do while the water is running.'
  ),
  expressions: {
    zanim: ['zanim'],
    zakręcić: (
      'zakręcić zakręć zakręćmy zakręćcie zakręcę zakręcisz zakręci zakręcimy zakręcą ' +
      'zakręciłem zakręciłam zakręciłeś zakręciłaś zakręcił zakręciła zakręciliśmy ' +
      'zakręciłyśmy zakręcili zakręcony zakręcona zakręcone zakręcać zakręcam ' +
      'odkręcić odkręć odkręćmy odkręćcie odkręcę odkręcisz odkręci odkręcimy odkręcą ' +
      'odkręciłem odkręciłam odkręciłeś odkręciłaś odkręcił odkręciła odkręciliśmy ' +
      'odkręciłyśmy odkręcili odkręcony odkręcona odkręcone odkręcać odkręcam'
    ).split(' '),
    zalać: (
      'zalać zaleję zalejesz zaleje zalejemy zalejecie zaleją zalałem zalałam zalałeś ' +
      'zalałaś zalał zalała zalało zalaliśmy zalałyśmy zalali zalany zalana zalane ' +
      'zalewać zalewa'
    ).split(' '),
    cieknie: ['cieknie', 'ciekną', 'ciekło', 'ciekł', 'ciekła', 'ciekły', 'ciec', 'cieknąć'],
    'na wszelki wypadek': ['na wszelki wypadek'],
  },
  lessons: [before, story, practice, radio, review, final],
  reserve: group(id + 'r', [
    tiles(
      [
        'Шарлотка была на остановке раньше, чем встал водитель.',
        'Szarlotka was at the bus stop before the driver had got up.',
      ],
      [
        'Szarlotka była na przystanku, zanim kierowca wstał.',
        'Szarlotka była na przystanku, zanim wstał kierowca.',
        'Zanim kierowca wstał, Szarlotka była na przystanku.',
        'Zanim wstał kierowca, Szarlotka była na przystanku.',
      ],
      'przystanek wstawał przed',
      ['Встал он один раз, и было это позже.', 'He got up once, and that was later.'],
      [
        'Zanim wstał: и в прошлом после zanim обычно совершенный вид. Билет Шарлотка купила ещё вчера.',
        'Zanim wstał: in the past, too, zanim usually takes the perfective. Szarlotka had bought her ticket the day before.',
      ]
    ),
    gap(
      'Jutro, zanim ___ ci krew, możesz pić tylko wodę. Kawa będzie w nagrodę.',
      ['pobierają', 'pobrać', 'pobiorą'],
      2,
      ['Завтра, один раз и совсем не больно.', 'Tomorrow, once, and it won’t hurt a bit.'],
      [
        'Zanim pobiorą ci krew – прежде чем у тебя возьмут кровь: один раз, поэтому совершенный вид. Кофе и правда лучше после.',
        'Zanim pobiorą ci krew: before they take your blood. It’s just one blood test, so it’s perfective. And the coffee tastes better afterwards.',
      ]
    ),
    translate(
      ['Подумай, прежде чем ответить.', 'Think before you answer.'],
      [
        'Pomyśl, zanim odpowiesz',
        'Zanim odpowiesz, pomyśl',
        'Zastanów się, zanim odpowiesz',
        'Zanim odpowiesz, zastanów się',
        'Pomyśl, nim odpowiesz',
        'Nim odpowiesz, pomyśl',
        'Zastanów się, nim odpowiesz',
        'Nim odpowiesz, zastanów się',
        'Pomyśl przed odpowiedzią',
        'Zastanów się przed odpowiedzią',
        'Najpierw pomyśl, potem odpowiedz',
        'Najpierw pomyśl, a potem odpowiedz',
      ],
      ['Не инфинитив: кто ответит?', 'Who’s going to answer? The verb has to show it.'],
      [
        'Pomyśl, zanim odpowiesz. Совет подходит и к этому заданию.',
        'Pomyśl, zanim odpowiesz. Good advice for this exercise too.',
      ]
    ),
    tiles(
      [
        'Сосед сверху мыл окна и залил мне весь балкон.',
        'My upstairs neighbour was cleaning his windows and flooded my whole balcony.',
      ],
      [
        'Sąsiad z góry mył okna i zalał mi cały balkon.',
        'Sąsiad z góry mył okna i mi zalał cały balkon.',
        'Sąsiad z góry mył okna i cały balkon mi zalał.',
        'Sąsiad z góry mył okna i cały mi balkon zalał.',
        'Sąsiad z góry mył okna i balkon mi cały zalał.',
        'Sąsiad z góry mył okna i mnie zalał cały balkon.',
      ],
      'mnie całego zalała',
      ['Залил кому? Нужна короткая форма.', 'Polish says he flooded it “to me”.'],
      [
        'Zalał mi balkon: пострадавший стоит в дательном падеже, как и по-русски. Зато окна у соседа теперь чистые, и твой балкон тоже.',
        'Zalał mi balkon: the victim is in the dative, mi. On the bright side, his windows are clean, and so is your balcony.',
      ]
    ),
    gap(
      'Chcę skleić wazon, ale nie mogę ___ kleju. Naprawdę dobrze trzyma!',
      ['zakręcić', 'odkręcić', 'odkryć'],
      1,
      ['Крышка должна сняться.', 'The top has to come off.'],
      [
        'Od- открывает, za- закрывает: odkręcić – открутить, zakręcić – закрутить. Odkryć – открыть, но Америку. А клей и правда отличный.',
        'Od- undoes, za- closes: odkręcić, zakręcić. Odkryć is to discover, America for example. And yes, it’s excellent glue.',
      ]
    ),
    translate(
      ['В ванной течёт кран.', 'The bathroom tap is leaking.'],
      [
        'W łazience cieknie kran',
        'Kran w łazience cieknie',
        'Cieknie kran w łazience',
        'W łazience kran cieknie',
        'W łazience cieknie z kranu',
        'Cieknie nam kran w łazience',
        'W łazience cieknie nam kran',
        'W łazience przecieka kran',
        'Kran w łazience przecieka',
        'Przecieka kran w łazience',
        'W łazience kapie z kranu',
        'Kran w łazience kapie',
        'W łazience kapie kran',
      ],
      ['Так говорят и о носе.', 'Noses do it too.'],
      [
        'Kran cieknie, woda leci, rzeka płynie, а по-русски всё это «течёт».',
        'W łazience cieknie kran. If it’s only the odd drop, say kapie.',
      ]
    ),
    tiles(
      [
        'На всякий случай я оставляю ключи у соседки.',
        'I leave my keys with the neighbour, just in case.',
      ],
      [
        'Na wszelki wypadek zostawiam klucze u sąsiadki.',
        'Na wszelki wypadek zostawiam u sąsiadki klucze.',
        'Na wszelki wypadek klucze zostawiam u sąsiadki.',
        'Zostawiam klucze u sąsiadki na wszelki wypadek.',
        'Zostawiam u sąsiadki klucze na wszelki wypadek.',
        'Zostawiam na wszelki wypadek klucze u sąsiadki.',
        'Zostawiam klucze na wszelki wypadek u sąsiadki.',
        'Zostawiam u sąsiadki na wszelki wypadek klucze.',
        'Klucze zostawiam u sąsiadki na wszelki wypadek.',
        'Klucze na wszelki wypadek zostawiam u sąsiadki.',
        'Klucze zostawiam na wszelki wypadek u sąsiadki.',
        'U sąsiadki zostawiam klucze na wszelki wypadek.',
        'Klucze u sąsiadki zostawiam na wszelki wypadek.',
        'Na wszelki wypadek u sąsiadki zostawiam klucze.',
      ],
      'sąsiadkę kluczy każdy',
      ['У кого? U + родительный падеж.', 'With whom? U takes the genitive.'],
      [
        'Zostawić klucze u kogo? – u sąsiadki. Осталось запомнить, у которой.',
        'You leave your keys u sąsiadki, in the genitive. Now you only have to remember which neighbour.',
      ]
    ),
    scene(
      'Co jest nie tak z sofą?',
      {
        lines: [
          ['karolina', 'Przyszła moja nowa sofa! Ma dwadzieścia centymetrów.'],
          ['teodor', 'Zanim klikniesz „Kup teraz”, sprawdź rozmiar.'],
          ['karolina', 'Dziękuję, Teodorze. Masz może chomika?'],
        ],
      },
      ['Jest o wiele za mała.', 'Nie podoba się Teodorowi.', 'Jeszcze nie przyszła.'],
      0,
      ['Кто поместится на двадцати сантиметрах?', 'Who would fit on twenty centimetres?'],
      [
        'Двадцать сантиметров – диван для хомяка. Rozmiar, «размер», лучше смотреть, zanim klikniesz, а не после.',
        'Twenty centimetres is a sofa for a hamster. Rozmiar is the size, and it’s best to check it zanim klikniesz, not after.',
      ]
    ),
    gap(
      'W tym hotelu ___ wszystkie krany. Goście myślą, że to fontanny.',
      ['ciekną', 'cieknie', 'ciec'],
      0,
      ['Подлежащее стоит после глагола.', 'The subject comes after the verb.'],
      [
        'Kran cieknie, krany ciekną, а инфинитив – ciec. За фонтаны, говорят, скоро добавят звезду.',
        'Kran cieknie, krany ciekną, and the infinitive is ciec. The hotel is hoping for an extra star for the fountains.',
      ]
    ),
    tiles(
      ['Кто опять не закрутил зубную пасту?', 'Who’s left the top off the toothpaste again?'],
      [
        'Kto znowu nie zakręcił pasty do zębów?',
        'Kto znowu pasty do zębów nie zakręcił?',
        'Kto nie zakręcił znowu pasty do zębów?',
        'Kto pasty do zębów znowu nie zakręcił?',
      ],
      'pastę zęby zakręciła',
      ['По-русски «пасту», а в польском nie меняет падеж.', 'Mind the case after nie.'],
      [
        'Zakręcić pastę, но nie zakręcić pasty: при отрицании – родительный. Вопрос, впрочем, риторический: в квартире живут двое.',
        'Zakręcić pastę, but nie zakręcić pasty: after nie comes the genitive. It’s a rhetorical question anyway. There are only two of you.',
      ]
    ),
    write(
      [
        'Профессор собрался в горы. Посоветуй, что ещё взять с собой и что проверить перед выходом.',
        'The professor is off to the mountains. Tell him what else to take and what to check before he sets out.',
      ],
      'Proszę wziąć jeszcze kurtkę i latarkę na wszelki wypadek. I proszę sprawdzić pogodę, zanim Pan wyjdzie!',
      'Tell the professor politely what else to take to the mountains, just in case, and what to check before he sets out. Any sensible advice is fine.',
      [
        'С профессором на «вы»: proszę wziąć… А как будет «на всякий случай»?',
        'Be polite: proszę wziąć… And what’s “just in case”?',
      ],
      [
        'Kurtkę i latarkę – na wszelki wypadek, а погоду – zanim Pan wyjdzie. В Татрах она меняется быстрее, чем профессор дочитывает страницу.',
        'A jacket and a torch na wszelki wypadek, and the forecast zanim Pan wyjdzie. In the Tatras the weather changes before the professor can finish a page.',
      ],
      [
        [
          'professor',
          'Dzień dobry! Jutro idę w góry. Spakowałem dwanaście książek i termos. Czy o czymś zapomniałem?',
        ],
      ]
    ),
    sort(
      [
        'Po burzy zalało nam piwnicę.',
        'Po burzy nam zalało piwnicę.',
        'Po burzy nam piwnicę zalało.',
        'Po burzy piwnicę nam zalało.',
        'Zalało nam piwnicę po burzy.',
        'Zalało nam po burzy piwnicę.',
        'Piwnicę nam zalało po burzy.',
        'Piwnicę zalało nam po burzy.',
        'Piwnicę po burzy nam zalało.',
        'Piwnicę nam po burzy zalało.',
        'Nam po burzy zalało piwnicę.',
        'Nam zalało piwnicę po burzy.',
        'Nam po burzy piwnicę zalało.',
        'Nam piwnicę zalało po burzy.',
      ],
      ['Подлежащего нет: виновата погода.', 'There’s no subject. Blame the weather.'],
      [
        'Zalało nam piwnicę – «нам залило подвал». Так говорят, когда виновата стихия. Зато картошка в подвале теперь мытая.',
        'Zalało nam piwnicę: our cellar got flooded. Polish uses the neuter with no subject when nature is to blame. At least the potatoes are clean now.',
      ]
    ),
    translate(
      ['Мы затопили соседей снизу.', 'We’ve flooded the neighbours downstairs.'],
      [
        'Zalaliśmy sąsiadów z dołu',
        'Zalałyśmy sąsiadów z dołu',
        'Zalaliśmy sąsiadów na dole',
        'Zalałyśmy sąsiadów na dole',
        'Zalaliśmy sąsiadów pod nami',
        'Zalałyśmy sąsiadów pod nami',
        'Zalaliśmy sąsiadów piętro niżej',
        'Zalałyśmy sąsiadów piętro niżej',
        'Sąsiadów z dołu zalaliśmy',
        'Sąsiadów z dołu zalałyśmy',
        'Zalaliśmy mieszkanie sąsiadów z dołu',
        'Zalałyśmy mieszkanie sąsiadów z dołu',
        'Zalaliśmy mieszkanie sąsiadom z dołu',
        'Zalałyśmy mieszkanie sąsiadom z dołu',
        'Zalaliśmy sąsiadom z dołu mieszkanie',
        'Zalałyśmy sąsiadom z dołu mieszkanie',
      ],
      [
        'Сосед сверху – sąsiad z góry. А снизу?',
        'The neighbour upstairs is sąsiad z góry. And downstairs?',
      ],
      [
        'Сверху – z góry, снизу – z dołu. Лучше спуститься к ним с тортом, чем ждать, пока они поднимутся с ведром.',
        'Upstairs is z góry, downstairs is z dołu. Go down with a cake before they come up with a bucket.',
      ]
    ),
    tiles(
      [
        'Я дам тебе знать, прежде чем купить билеты.',
        'I’ll let you know before I buy the tickets.',
      ],
      [
        'Dam ci znać, zanim kupię bilety.',
        'Dam ci znać, zanim bilety kupię.',
        'Zanim kupię bilety, dam ci znać.',
        'Zanim bilety kupię, dam ci znać.',
        'Dam znać, zanim kupię bilety.',
        'Zanim kupię bilety, dam znać.',
      ],
      'cię kupuję kupić',
      ['Кому дам знать? И кто купит билеты?', 'You’ll buy them once. Which “I” form is that?'],
      [
        'Dać znać – «дать знать», из темы о встречах. Zanim kupię: до этой минуты ещё можно передумать.',
        'You know dać znać from the meetings topic: to let somebody know. Zanim kupię: until that moment you can still change your mind.',
      ]
    ),
    scene(
      'Co profesor zrobi najpierw?',
      {
        listen:
          'Zanim odpowiem na pani pytanie, opowiem krótką historię. Zaczyna się tysiąc lat temu.',
        actor: 'professor',
      },
      ['Odpowie na pytanie.', 'Zada pytanie.', 'Opowie historię.'],
      2,
      ['Дослушай предложение до точки.', 'Listen right to the end of the sentence.'],
      [
        'Zanim odpowiem…, opowiem…: сначала история, потом ответ. История короткая, всего на тысячу лет.',
        'Zanim odpowiem…, opowiem…: first the story, then the answer. It’s a short story. It only covers a thousand years.',
      ]
    ),
    translate(
      ['Сделай копию фотографий на всякий случай.', 'Make a copy of the photos, just in case.'],
      [
        'Zrób kopię zdjęć na wszelki wypadek',
        'Na wszelki wypadek zrób kopię zdjęć',
        'Zrób na wszelki wypadek kopię zdjęć',
        'Zrób sobie kopię zdjęć na wszelki wypadek',
        'Na wszelki wypadek zrób sobie kopię zdjęć',
        'Zrób kopię tych zdjęć na wszelki wypadek',
        'Na wszelki wypadek zrób kopię tych zdjęć',
        'Zrób kopię zapasową zdjęć na wszelki wypadek',
        'Na wszelki wypadek zrób kopię zapasową zdjęć',
        'Zrób kopię fotografii na wszelki wypadek',
        'Na wszelki wypadek zrób kopię fotografii',
        'Skopiuj zdjęcia na wszelki wypadek',
        'Na wszelki wypadek skopiuj zdjęcia',
      ],
      ['Готовое выражение начинается с na.', 'The fixed phrase starts with na.'],
      [
        'Zrób kopię zdjęć na wszelki wypadek. Ноутбук и кофе по-прежнему стоят слишком близко.',
        'Zrób kopię zdjęć na wszelki wypadek. The laptop and the coffee still live too close together.',
      ]
    ),
    gap(
      'Marek wszedł na ring, a ___ weszła mama z kanapkami.',
      ['za nim', 'zanim', 'kiedy'],
      0,
      ['Второй половины у предложения нет.', 'There’s no second half to this sentence.'],
      [
        'Za nim – «за ним», два слова. Zanim – «прежде чем», и ему нужна вторая половина предложения. На слух одинаково, но бутерброды всё решают.',
        'Za nim, two words, is “behind him”. Zanim, one word, is “before”, and it needs a second half of the sentence. They sound the same, but the sandwiches give it away.',
      ]
    ),
    translate(
      ['Перекрой газ, прежде чем выйти.', 'Turn the gas off before you go out.'],
      [
        'Zakręć gaz, zanim wyjdziesz',
        'Zanim wyjdziesz, zakręć gaz',
        'Zakręć gaz, zanim wyjdziesz z domu',
        'Zanim wyjdziesz z domu, zakręć gaz',
        'Zakręć gaz, nim wyjdziesz',
        'Nim wyjdziesz, zakręć gaz',
        'Zakręć gaz przed wyjściem',
        'Przed wyjściem zakręć gaz',
        'Wyłącz gaz, zanim wyjdziesz',
        'Zanim wyjdziesz, wyłącz gaz',
        'Wyłącz gaz przed wyjściem',
        'Przed wyjściem wyłącz gaz',
        'Zamknij gaz, zanim wyjdziesz',
        'Zanim wyjdziesz, zamknij gaz',
        'Zakręć gaz przed wyjściem z domu',
        'Przed wyjściem z domu zakręć gaz',
      ],
      ['Глагол тот же, что и для крана.', 'Use the same verb as for a tap.'],
      [
        'Zakręć gaz, zanim wyjdziesz. Можно и wyłącz gaz. Возвращаться и проверять ещё раз не обязательно, но Теодор бы вернулся.',
        'Zakręć gaz, zanim wyjdziesz. Wyłącz gaz is fine too. You don’t have to go back and check, though Teodor would.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'words',
    'szarlotka',
    ['Карточки на всякий случай', 'Cards, just in case'],
    ['Вспомни десять выражений раздела.', 'Recall ten expressions from the unit.'],
    [
      card(
        ['Прежде чем ты придёшь', 'Before you come'],
        ['zanim przyjdziesz', 'zanim przyjedziesz', 'nim przyjdziesz', 'nim przyjedziesz'],
        [
          'Одно слово вместо двух и глагол совершенного вида.',
          'One word for “before”, then a perfective verb.',
        ],
        ['Zadzwoń, zanim przyjdziesz.', 'Zadzwoń, zanim przyjdziesz.']
      ),
      card(
        ['Перекрой воду!', 'Turn the water off!'],
        ['zakręć wodę', 'zamknij wodę'],
        ['Её закручивают, как крышку на банке.', 'You twist it shut, like the lid on a jar.'],
        ['Zakręć wodę, zanim zalejemy sąsiadów!', 'Zakręć wodę, zanim zalejemy sąsiadów!']
      ),
      card(
        ['Открой кран', 'Turn the tap on'],
        ['odkręć kran', 'odkręć wodę', 'odkręć kurek', 'otwórz kran'],
        ['Zakręć наоборот.', 'The opposite of zakręć.'],
        ['Odkręć kran i umyj ręce.', 'Odkręć kran i umyj ręce.']
      ),
      card(
        ['Мы затопили соседей', 'We’ve flooded the neighbours'],
        ['zalaliśmy sąsiadów', 'zalałyśmy sąsiadów'],
        ['Не zatopić: соседи не корабль.', 'Not zatopić: neighbours aren’t a ship.'],
        ['Zalaliśmy sąsiadów, idę z ciastem.', 'Zalaliśmy sąsiadów, idę z ciastem.']
      ),
      card(
        ['Кран течёт', 'The tap is leaking'],
        [
          'kran cieknie',
          'cieknie kran',
          'kran przecieka',
          'przecieka kran',
          'kran kapie',
          'cieknie z kranu',
          'kapie z kranu',
        ],
        [
          'Сантехник слышит это каждый день. Глагол на cie-.',
          'Plumbers hear it every day. The verb starts with cie-.',
        ],
        ['Kran cieknie, podstaw wiadro.', 'Kran cieknie, podstaw wiadro.']
      ),
      card(
        ['На всякий случай', 'Just in case'],
        ['na wszelki wypadek'],
        [
          'Три слова. Из-за них берут зонтик в ясный день.',
          'Three words. They’re why you take an umbrella on a sunny day.',
        ],
        ['Weź parasol na wszelki wypadek.', 'Weź parasol na wszelki wypadek.']
      ),
      card(
        ['Вентиль', 'A valve'],
        ['zawór'],
        ['Один такой прячется за стиральной машиной.', 'There’s one behind the washing machine.'],
        ['Zakręć zawór za pralką! А wentyl – это вентиль на колесе.', 'Zakręć zawór za pralką!']
      ),
      card(
        ['Выключи электричество', 'Switch off the power'],
        ['wyłącz prąd', 'odłącz prąd'],
        [
          'Но сначала найди фонарик. Слово короткое, на p.',
          'Find a torch first. The noun is short and starts with p.',
        ],
        ['Zanim wyłączysz prąd, znajdź latarkę.', 'Zanim wyłączysz prąd, znajdź latarkę.']
      ),
      card(
        ['Вытри пол', 'Wipe the floor'],
        ['wytrzyj podłogę', 'zetrzyj podłogę', 'przetrzyj podłogę'],
        [
          'Тот пол, что под ногами, а не этаж.',
          'The floor under your feet, not the one you live on.',
        ],
        ['Wytrzyj podłogę, bo jest mokra.', 'Wytrzyj podłogę, bo jest mokra.']
      ),
      card(
        ['На третьем этаже', 'On the second floor'],
        ['na drugim piętrze', 'na 2 piętrze'],
        [
          'Первый этаж – parter, и счёт начинается после него.',
          'The ground floor is parter, and you start counting after it.',
        ],
        [
          'Mieszkam na drugim piętrze – живу на третьем этаже: parter в счёт не идёт.',
          'Mieszkam na drugim piętrze: I live on the second floor. The parter doesn’t count.',
        ]
      ),
    ]
  ),
});

/** Translations that topic 1 does not have, or has in another sense. */
export const words: Words = {
  aha: ['ага', 'I see'],
  biurze: ['офисе', 'office'],
  blender: ['блендер', 'the blender'],
  brawa: ['аплодисменты', 'applause'],
  'buty są': ['ботинки', 'the shoes are'],
  chciałam: ['я хотела', 'I wanted'],
  choinki: ['ёлки', 'of the Christmas tree'],
  chomika: ['хомяка', 'a hamster'],
  'ci krew': ['у тебя кровь', 'your blood'],
  cieknie: ['течёт, протекает', 'is leaking'],
  'co mam z nim zrobić': ['что мне с ней делать', 'what should I do with it'],
  'co trzeba było zrobić': ['что нужно было сделать', 'what should have been done'],
  'coś widać': ['что-то видно', 'I can see something'],
  'czy o czymś zapomniałem': ['я ничего не забыл?', 'have I forgotten anything?'],
  'dbają o głos': ['берегут голос', 'look after their voices'],
  'do pracy': ['на работу', 'to work'],
  dopiję: ['допью', 'I’ll finish'],
  dywanik: ['коврик', 'the bath mat'],
  dywanikiem: ['ковриком', 'the bath mat'],
  fontanny: ['фонтаны', 'fountains'],
  gaz: ['газ', 'the gas'],
  'gdzie są': ['где', 'where are'],
  historię: ['историю', 'a story'],
  'i to z fotelem': ['да ещё с креслом', 'and with an armchair too'],
  instrukcję: ['инструкцию', 'instructions'],
  jedną: ['одну', 'one'],
  'już nie leci': ['уже не течёт', 'it’s not running any more'],
  kanapkami: ['бутербродами', 'sandwiches'],
  kapcie: ['тапки', 'slippers'],
  kapie: ['капает', 'is dripping'],
  kaucji: ['залог', 'the deposit'],
  kleju: ['клей', 'the glue'],
  klikniesz: ['кликнешь', 'you click'],
  kran: ['кран', 'the tap'],
  krany: ['краны', 'the taps'],
  krótką: ['короткую', 'a short'],
  'ktoś puka': ['кто-то стучит в дверь', 'somebody’s at the door'],
  'kup teraz': ['купить сейчас', 'buy now'],
  kurier: ['курьер', 'the courier'],
  kurtce: ['куртке', 'a jacket'],
  latarkę: ['фонарик', 'a torch'],
  'leje się': ['льётся', 'is pouring'],
  'leżą projekty': ['лежат проекты', 'the designs are lying'],
  leży: ['лежит', 'is lying'],
  łazience: ['ванной', 'the bathroom'],
  'ma dwadzieścia centymetrów': ['длиной двадцать сантиметров', 'is twenty centimetres long'],
  'ma zrobić': ['должен сделать', 'is supposed to do'],
  'małą powódź': ['небольшое наводнение', 'a small flood'],
  'mama woła': ['мама кричит', 'Mum calls out'],
  marku: ['Марек (обращение)', 'Marek (addressing him)'],
  melisę: ['мелиссу, чай для спокойствия', 'lemon balm tea, for the nerves'],
  mieliśmy: ['у нас было', 'we had'],
  'miłego dnia': ['хорошего дня', 'have a nice day'],
  minutę: ['минуту', 'minute'],
  miodem: ['мёдом', 'honey'],
  mocniej: ['крепче, сильнее', 'tighter'],
  możesz: ['можешь', 'you can'],
  'na górę': ['наверх', 'upstairs'],
  'na nogach': ['на ногах', 'on your feet'],
  'na trzecim piętrze': ['на четвёртом этаже', 'on the third floor'],
  'na wszelki wypadek': ['на всякий случай', 'just in case'],
  'nad nami': ['над нами', 'above us'],
  nam: ['нам', 'us, to us'],
  'naprawdę dobrze trzyma': ['и правда хорошо держит', 'it really does hold well'],
  'naszej kamienicy': ['нашего старого городского дома', 'of our tenement house'],
  następnej: ['следующей', 'the next one'],
  'nic takiego': ['ничего особенного', 'nothing much'],
  'nie szkodzi': ['ничего страшного', 'never mind'],
  'nikt nie mieszka': ['никто не живёт', 'nobody lives'],
  'o, pan rudek': ['о, пан Рудек', 'oh, it’s Mr Rudek'],
  'obok mnie': ['мимо меня', 'past me'],
  odkręć: ['открути, открой', 'turn on'],
  odpadła: ['отвалилась', 'has come off'],
  odpowiem: ['отвечу', 'I answer'],
  otworzyłam: ['я открыла', 'I’ve opened it'],
  otworzysz: ['откроешь', 'you open'],
  'pana rudka': ['пана Рудека', 'Mr Rudek’s'],
  'pani skończy': ['вы закончите', 'you finish'],
  'pani usiądzie': ['вы сядете', 'you sit down'],
  papuga: ['попугай', 'the parrot'],
  parasolem: ['зонтом', 'an umbrella'],
  pić: ['пить', 'drink'],
  pierwsze: ['первое', 'the first'],
  piją: ['пьют', 'drink'],
  'po raz pierwszy': ['в первый раз', 'for the first time'],
  podłodze: ['полу', 'the floor'],
  pokłócić: ['поссориться', 'to quarrel'],
  pokrętło: ['ручка вентиля', 'the knob'],
  pokrywkę: ['крышку', 'the lid'],
  połóż: ['положи', 'put'],
  popraw: ['исправь', 'correct'],
  pralce: ['стиральной машине', 'the washing machine'],
  pralki: ['стиральной машины', 'the washing machine'],
  prąd: ['электричество', 'the power'],
  progu: ['пороге', 'the threshold'],
  przepłynął: ['проплыл', 'it floated'],
  'przy punkcie drugim': ['на втором пункте', 'at point two'],
  'przyszła moja nowa sofa': ['приехал мой новый диван', 'my new sofa has arrived'],
  pukają: ['стучат', 'are knocking'],
  'punkt drugi': ['пункт второй', 'point two'],
  pytam: ['спрашиваю', 'I’m asking'],
  pytanie: ['вопрос', 'a question'],
  rada: ['совет', 'advice'],
  'razem z': ['вместе с', 'together with'],
  ręczniki: ['полотенца', 'towels'],
  robicie: ['вы делаете', 'you do'],
  rodzina: ['семья', 'family'],
  rozmiar: ['размер', 'the size'],
  rura: ['труба', 'a pipe'],
  rzadko: ['редко', 'rarely'],
  'sąsiadka z góry': ['соседка сверху', 'the neighbour upstairs'],
  'schodzę na dół': ['спускаюсь вниз', 'I go downstairs'],
  segregator: ['папка-регистратор', 'ring binder'],
  'się nie spieszyć': ['не торопиться', 'take your time'],
  skleić: ['склеить', 'to glue together'],
  słońce: ['солнце', 'the sun'],
  słuchaj: ['слушай', 'listen'],
  'słyszy bociana': ['слышит Бочана', 'Bociana hears'],
  'słyszy morze': ['слышит море', 'he can hear the sea'],
  sofą: ['диваном', 'the sofa'],
  spakowałem: ['я упаковал', 'I’ve packed'],
  'spodoba się': ['понравится', 'will please'],
  spóźnia: ['опаздывает', 'is late'],
  sprawdzam: ['проверяю', 'I check'],
  sprawdziłem: ['я проверил', 'I’ve checked'],
  sprawdź: ['проверь', 'check'],
  stopni: ['градусов', 'degrees'],
  'stronę książki': ['страницу книги', 'page of a book'],
  sufitu: ['потолка', 'the ceiling'],
  szalony: ['безумный', 'crazy'],
  taksówka: ['такси', 'the taxi'],
  'tego maila': ['это письмо', 'this email'],
  termos: ['термос', 'a thermos'],
  'tę stronę': ['эту страницу', 'that page'],
  'to nie są': ['это не', 'those aren’t'],
  trochę: ['немного', 'a bit'],
  'trzaskasz drzwiami': ['хлопаешь дверью', 'you slam the door'],
  'tuż przed wyjściem': ['перед самым выходом', 'right before going out'],
  'tylko że': ['только вот', 'except that'],
  'tysiąc lat temu': ['тысячу лет назад', 'a thousand years ago'],
  'w góry': ['в горы', 'to the mountains'],
  'w kuchni': ['на кухне', 'in the kitchen'],
  'w mojej kuchni': ['у меня на кухне', 'in my kitchen'],
  'w nagrodę': ['в награду', 'as a reward'],
  'w punkcie dziewiątym': ['в пункте девятом', 'in point nine'],
  wazon: ['вазу', 'a vase'],
  'wchodzę na antenę': ['выхожу в эфир', 'I’m going on air'],
  wejść: ['войти', 'come in'],
  weszła: ['вошла', 'came in'],
  'weźmiesz prysznic': ['примешь душ', 'you take a shower'],
  widzę: ['вижу', 'I can see'],
  wiedzieć: ['знать', 'to know'],
  włączysz: ['включишь', 'you switch on'],
  'woda już płynie': ['вода уже течёт', 'the water is already flowing'],
  wraca: ['возвращается', 'goes back'],
  wstanie: ['встанет', 'rises'],
  'wszedł na ring': ['вышел на ринг', 'stepped into the ring'],
  wychodzi: ['выходит, уходит', 'goes out, leaves'],
  wycieram: ['вытираю', 'I’m wiping it up'],
  wyjdzie: ['выйдет', 'goes out'],
  wyjdziecie: ['выйдете', 'you go out'],
  wyjdziesz: ['выйдешь', 'you go out'],
  wyłączą: ['отключат', 'they cut off'],
  wyłączyłam: ['я выключила', 'I’ve switched it off'],
  wyłączysz: ['выключишь', 'you switch off'],
  wyszłam: ['я вышла', 'I went out'],
  'z mieszkania': ['из квартиры', 'out of the flat'],
  'za pralką': ['за стиральной машиной', 'behind the washing machine'],
  'zadaję sobie pytanie': ['задаю себе вопрос', 'I ask myself'],
  'zadzwoni telefon': ['зазвонит телефон', 'the phone rings'],
  'zadzwonił budzik': ['зазвонил будильник', 'the alarm went off'],
  zakręciłam: ['я перекрыла', 'I’ve turned it off'],
  zakręć: ['закрути, перекрой', 'turn off'],
  zalejemy: ['затопим', 'we flood'],
  załóż: ['надень', 'put on'],
  'zapisuje coś w zeszycie': [
    'записывает что-то в тетрадь',
    'he’s writing something in a notebook',
  ],
  'zapisz plik': ['сохрани файл', 'save the file'],
  zaśpiewam: ['спою', 'I sing'],
  zawór: ['вентиль', 'the valve'],
  'ze schodów': ['с лестницы', 'from the stairs'],
  zlewem: ['раковиной', 'the sink'],
  znajdź: ['найди', 'find'],
  znalazłam: ['я нашла', 'I found'],
  zostaję: ['остаюсь', 'I stay'],
  'zostało mi w łapie': ['осталась у меня в лапе', 'came off in my paw'],
  'zrobić pranie': ['постирать', 'to do the laundry'],
  'zróbmy zdjęcie': ['давай сделаем фото', 'let’s take a photo'],
  zza: ['из-за', 'from behind'],
};
