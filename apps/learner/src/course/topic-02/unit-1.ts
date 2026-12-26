import { bi } from '../../concert/schema.ts';
import type { Words } from '../../concert/words.ts';
import {
  card,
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
import { pageSeventeen } from './stories.ts';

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
      'Co Szarlotka ma teraz zrobić?',
      {
        lines: [
          ['szarlotka', 'Owoce już są w środku. Mogę nacisnąć guzik?'],
          ['teodor', 'Zanim włączysz blender, załóż pokrywkę.'],
        ],
      },
      'zanim',
      ['Nacisnąć guzik.', 'Założyć pokrywkę.', 'Włożyć owoce do środka.'],
      1,
      [
        'Одно дело Шарлотка уже сделала. Что Теодор просит её сделать до нажатия кнопки?',
        'Szarlotka has already done one thing. What does Teodor want her to do before pressing the button?',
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
      ['Ktoś głośno tupie.', 'Z góry sypie się tynk.', 'Z góry kapie woda.'],
      2,
      [
        'Что происходит с потолком, хотя наверху никто не живёт?',
        'What is happening to the ceiling even though nobody lives upstairs?',
      ],
      [
        'Cieknie z sufitu значит «с потолка течёт». Кто устроил потоп, если наверху никто не живёт, пока загадка.',
        'Cieknie z sufitu means “water is leaking through the ceiling”. With nobody living upstairs, the cause is still a mystery.',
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
      'Gdzie kurier zostawił paczkę?',
      {
        lines: [
          ['karolina', 'I jak, paczka z butami dotarła do ciebie?'],
          [
            'teodor',
            'Kurier zostawił paczkę na trzecim piętrze, a ja mieszkam na drugim. Sąsiadka z góry mówi, że buty są bardzo wygodne.',
          ],
        ],
      },
      ['Piętro za wysoko.', 'Piętro za nisko.', 'Na właściwym piętrze.'],
      0,
      [
        'Сравни этаж Теодора с тем, на котором курьер оставил посылку.',
        'Compare Teodor’s floor with the one where the courier left the parcel.',
      ],
      [
        'Теодор живёт na drugim piętrze, а посылку оставили na trzecim, этажом выше. Теперь понятно, откуда соседка знает, что туфли удобные.',
        'Teodor lives na drugim piętrze, on the second floor. The courier left the parcel na trzecim, one floor higher, which explains how the neighbour knows the shoes are comfortable.',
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
  ['Опять что-то капает', 'Something’s dripping again'],
  [
    'Вчера был потоп, а сегодня на лестнице снова лужа. Откуда вода?',
    'Yesterday there was a flood, and today there’s a puddle on the stairs again. Where is it coming from?',
  ],
  [
    tuneIn(
      ['cieknie', 'течёт, протекает', 'is leaking'],
      ['na wszelki wypadek', 'на всякий случай', 'just in case'],
      ['kałuża', 'лужа', 'a puddle'],
      ['zakręciłem', 'я закрутил, перекрыл', 'I’ve turned it off']
    ),
    scene(
      'Po co Teodorowi tyle rzeczy w plecaku?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina i „Zanim wyjdziesz”, na żywo ze schodów naszej kamienicy. Wczoraj mieliśmy tu małą powódź, dlatego pytam sąsiadów, co robią, zanim wyjdą z domu. Teodorze, co ty masz w tym plecaku?',
          ],
          [
            'teodor',
            'Dzień dobry. Zanim wyjdę, zakręcam wodę i dwa razy sprawdzam gaz. Potem na wszelki wypadek pakuję parasol, latarkę, drugie buty i butelkę wody.',
          ],
          ['karolina', 'Po co ci woda? Przecież idziesz do pracy, a nie na pustynię!'],
          [
            'teodor',
            'Wczoraj wieczorem zakręcono wodę w całym domu i nie miałem z czego zrobić herbaty. Gdybym miał w domu choć jedną butelkę, spałbym dużo lepiej.',
          ],
        ],
      },
      [
        'Wyjeżdża dziś na długą wycieczkę.',
        'Chce być gotowy na wszystko.',
        'Pomaga sprzątać po powodzi.',
      ],
      1,
      [
        'Как он объясняет зонт, фонарик и вторые ботинки?',
        'How does he explain the umbrella, the torch and the spare shoes?',
      ],
      [
        'Na wszelki wypadek – «на всякий случай». Теодор ничего не ждёт, но готов ко всему.',
        'Na wszelki wypadek: just in case. Teodor doesn’t expect anything, but he’s ready for all of it.',
      ]
    ),
    scene(
      'Dlaczego Teodor wraca na górę?',
      {
        lines: [
          ['karolina', 'Teodorze, cicho! Słyszysz? Kap, kap… Na podłodze jest kałuża!'],
          [
            'teodor',
            'Znowu cieknie! Karolino, nie ruszaj się stąd. Biegnę na górę sprawdzić, czy dobrze zakręciłem kran.',
          ],
          ['karolina', 'A twój pociąg? I zostaw chociaż ten ciężki plecak!'],
          [
            'teodor',
            'Plecak idzie ze mną, bo może się przydać latarka. A pociąg odjeżdża za dwanaście minut. Trudno, wolę się spóźnić, niż znowu kogoś zalać. Gdybym teraz pojechał, i tak przez cały dzień myślałbym tylko o kranie.',
          ],
          [
            'karolina',
            'Dobrze. Drodzy słuchacze, Teodor biegnie na górę, a ja stoję na pierwszym piętrze i pilnuję kałuży.',
          ],
        ],
      },
      ['Zapomniał zabrać parasola.', 'Nie zdążył już na pociąg.', 'Boi się, że to jego wina.'],
      2,
      ['Что он хочет проверить?', 'What does he want to check?'],
      [
        'Czy dobrze zakręciłem kran: он не уверен, что закрыл кран. Поезд может подождать, а вода – нет.',
        'Czy dobrze zakręciłem kran: he isn’t sure he turned the tap off. The train can wait, but water can’t.',
      ]
    ),
    scene(
      'Dlaczego ta woda wydaje się Szarlotce dziwna?',
      {
        lines: [
          [
            'teodor',
            'Karolino, kran jest zakręcony, w mieszkaniu sucho. Ale na drugim piętrze też już jest kałuża!',
          ],
          [
            'szarlotka',
            'Cześć, tu Szarlotka! Już wycieram! I wiecie co? To bardzo dziwna woda! Drugie piętro wytarłam przed chwilą i było całkiem suche. Potem przeszedł Teodor i znowu zrobiło się mokro!',
          ],
          [
            'karolina',
            'Bo cieknie, Szarlotko. Rura jest pewnie w ścianie i woda idzie coraz wyżej.',
          ],
          ['szarlotka', 'Wyżej? Woda zwykle idzie w dół!'],
          [
            'teodor',
            'Trzeba zakręcić wodę w całym domu, zanim zaleje nam parter. Gdzie jest pan Rudek?',
          ],
        ],
      },
      [
        'Wraca, choć już jej nie było.',
        'Leci z rury, której nikt nie widzi.',
        'Jest cieplejsza niż wczoraj.',
      ],
      0,
      [
        'Что стало со вторым этажом после уборки?',
        'What happened to the second floor after she’d wiped it?',
      ],
      [
        'Było całkiem suche… i znowu zrobiło się mokro: только что было сухо – и опять лужа. Заметь, кто прошёл между этими двумя словами.',
        'Było całkiem suche… i znowu zrobiło się mokro: dry a moment ago, and wet again. Notice who walked past in between.',
      ]
    ),
    fact(
      'Pan Rudek idzie do piwnicy dopiero na prośbę Karoliny.',
      [
        ['karolina', 'Panie Rudku, dobrze, że pan schodzi! Czy da się zakręcić wodę w całym domu?'],
        ['rudek', 'Da się. Główny zawór jest w piwnicy, a ja właśnie tam idę.'],
        ['karolina', 'Z fotelem?'],
        ['rudek', 'Na wszelki wypadek.'],
        ['teodor', 'Proszę się pospieszyć, panie Rudku! Na parterze też już cieknie!'],
        [
          'rudek',
          'Nigdy się nie spieszę, panie Teodorze. Zanim człowiek dobiegnie, zwykle jest już po wszystkim. Zakręcę wodę, usiądę i sprawdzę, czy jest tam cicho.',
        ],
      ],
      false,
      ['Куда он шёл ещё до её вопроса?', 'Where was he going before she asked?'],
      [
        'Ja właśnie tam idę: он и так туда шёл, да ещё и с креслом. В подвале тихо, а вода – просто по пути.',
        'Ja właśnie tam idę: he was on his way there already, and with an armchair. It’s quiet in the basement, and the water is just on his way.',
      ]
    ),
    scene(
      'Jak Szarlotka znalazła źródło wody?',
      {
        lines: [
          [
            'karolina',
            'Pan Rudek zakręcił już wodę w całym domu. Sprawdziłam, z żadnego kranu nic nie leci. A tu dalej kapie!',
          ],
          [
            'teodor',
            'To niemożliwe! Byłem na drugim piętrze, na pierwszym, a teraz jestem na parterze, i wszędzie to samo!',
          ],
          ['szarlotka', 'Bo to nie dom cieknie. To ty ciekniesz, Teodorze!'],
          ['teodor', 'Ja? Szarlotko, bądźmy poważni.'],
          [
            'szarlotka',
            'Jestem poważna! Wytarłam całe schody i kapie tylko tam, gdzie akurat stoisz. Idź na górę! Widzisz? Teraz kapie na górze!',
          ],
        ],
      },
      [
        'Sprawdziła wszystkie krany w domu.',
        'Zauważyła, za kim chodzi kałuża.',
        'Zapytała o to pana Rudka.',
      ],
      1,
      [
        'Где капает, когда Теодор внизу? А когда наверху?',
        'Where does it drip when Teodor is downstairs? And upstairs?',
      ],
      [
        'Kapie tylko tam, gdzie akurat stoisz: капает там, где он стоит. Значит, to nie dom cieknie, течёт сам Теодор.',
        'Kapie tylko tam, gdzie akurat stoisz: it drips wherever he’s standing. So to nie dom cieknie, it’s Teodor himself.',
      ]
    ),
    scene(
      'Skąd brała się woda na schodach?',
      {
        lines: [
          ['karolina', 'Teodorze, pokaż plecak. Jaki mokry! A dobrze zakręciłeś tę butelkę?'],
          ['teodor', 'Zakręciłem wodę, gaz i krem do rąk. O butelce zapomniałem.'],
          ['szarlotka', 'Czyli szukałeś wody po całym domu i cały czas sam ją rozlewałeś!'],
          [
            'teodor',
            'Mimo to wszystko poszło zgodnie z planem. Od miesięcy noszę ze sobą drugie buty i wreszcie są potrzebne.',
          ],
          ['karolina', 'A pociąg, który miał odjechać za dwanaście minut?'],
          [
            'teodor',
            'Odjechał. Ale na wszelki wypadek zawsze wychodzę o jeden pociąg za wcześnie.',
          ],
          [
            'karolina',
            'Drodzy słuchacze, zanim wyjdziecie z domu, zakręćcie wodę. Także tę w plecaku!',
          ],
        ],
      },
      ['Z bagażu Teodora.', 'Z kranu, który ktoś odkręcił.', 'Z rury, którą naprawiono wczoraj.'],
      0,
      ['Что ещё, кроме крана, можно zakręcić?', 'What else can you zakręcić besides a tap?'],
      [
        'Zakręcić можно и кран, и крышку. O butelce zapomniałem: воду он перекрыл, а бутылку в рюкзаке не закрутил.',
        'You can zakręcić a tap, and a bottle top too. O butelce zapomniałem: he turned the water off but left the bottle open.',
      ]
    ),
  ],
  { once: true }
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
        lines: [
          ['teodor', 'Marek ma zakręcić wodę przed prysznicem? Przeczytaj jeszcze raz.'],
          [
            'karolina',
            'Cześć, Marku! Zanim weźmiesz prysznic, odkręć zawór pod zlewem. Zanim wyjdziesz, zakręć go, bo rura trochę cieknie. A jeśli zadzwoni telefon, to tylko papuga. Ola',
          ],
        ],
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
      'Co piją sąsiedzi, zanim Bociana zaśpiewa?',
      {
        listen:
          'Kochani, zanim zaśpiewam, piję herbatę z miodem. A sąsiedzi piją wtedy melisę. Też dbają o głos!',
        actor: 'bociana',
      },
      ['Herbatę z miodem.', 'Herbatkę z melisy.', 'Herbatę z cytryną.'],
      1,
      ['Кто говорит piję, а о ком звучит piją?', 'Who says piję and who is the subject of piją?'],
      [
        'Piję herbatę z miodem — это Бочана о себе. А соседи в это же время пьют чай из мелиссы, piją wtedy melisę.',
        'Bociana says piję herbatę z miodem, “I drink tea with honey”. Piją wtedy melisę means her neighbours drink lemon balm tea at the same time.',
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
  lessons: [before, pageSeventeen, practice, radio, review, final],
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
        'Dam ci znać – «дам тебе знать». Сначала сообщу тебе, потом куплю билеты. Пока ещё можно передумать.',
        'Dam ci znać means “I’ll let you know”. I’ll tell you first and buy the tickets afterwards. There’s still time to change your mind.',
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
  'coś widać': ['что-то видно', 'I can see something'],
  'czy o czymś zapomniałem': ['я ничего не забыл?', 'have I forgotten anything?'],
  'dbają o głos': ['берегут голос', 'look after their voices'],
  'do pracy': ['на работу', 'to work'],
  dopiję: ['допью', 'I’ll finish'],
  dotarła: ['дошла', 'arrived'],
  dywanikiem: ['ковриком', 'the bath mat'],
  fontanny: ['фонтаны', 'fountains'],
  gaz: ['газ', 'the gas'],
  historię: ['историю', 'a story'],
  instrukcję: ['инструкцию', 'instructions'],
  jedną: ['одну', 'one'],
  'już nie leci': ['уже не течёт', 'it’s not running any more'],
  kanapkami: ['бутербродами', 'sandwiches'],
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
  'ma zakręcić': ['должен перекрыть', 'is supposed to turn off'],
  'ma zrobić': ['должен сделать', 'is supposed to do'],
  'małą powódź': ['небольшое наводнение', 'a small flood'],
  'mama woła': ['мама кричит', 'Mum calls out'],
  marku: ['Марек (обращение)', 'Marek (addressing him)'],
  melisę: ['мелиссу, чай для спокойствия', 'lemon balm tea, for the nerves'],
  mieliśmy: ['у нас было', 'we had'],
  'miłego dnia': ['хорошего дня', 'have a nice day'],
  miodem: ['мёдом', 'honey'],
  mocniej: ['крепче, сильнее', 'tighter'],
  możesz: ['можешь', 'you can'],
  'na górę': ['наверх', 'upstairs'],
  'na trzecim piętrze': ['на четвёртом этаже', 'on the third floor'],
  'na wszelki wypadek': ['на всякий случай', 'just in case'],
  'nacisnąć guzik': ['нажать на кнопку', 'press the button'],
  'nad nami': ['над нами', 'above us'],
  'naprawdę dobrze trzyma': ['и правда хорошо держит', 'it really does hold well'],
  'naszej kamienicy': ['нашего старого городского дома', 'of our tenement house'],
  'nic takiego': ['ничего особенного', 'nothing much'],
  'nie szkodzi': ['ничего страшного', 'never mind'],
  'nikt nie mieszka': ['никто не живёт', 'nobody lives'],
  'obok mnie': ['мимо меня', 'past me'],
  odkręć: ['открути, открой', 'turn on'],
  odpadła: ['отвалилась', 'has come off'],
  odpowiem: ['отвечу', 'I answer'],
  otworzyłam: ['я открыла', 'I’ve opened it'],
  otworzysz: ['откроешь', 'you open'],
  owoce: ['фрукты', 'fruit'],
  'pana rudka': ['пана Рудека', 'Mr Rudek’s'],
  'pani usiądzie': ['вы сядете', 'you sit down'],
  papuga: ['попугай', 'the parrot'],
  parasolem: ['зонтом', 'an umbrella'],
  pić: ['пить', 'drink'],
  pierwsze: ['первое', 'the first'],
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
  'punkt drugi': ['пункт второй', 'point two'],
  pytam: ['спрашиваю', 'I’m asking'],
  pytanie: ['вопрос', 'a question'],
  'razem z': ['вместе с', 'together with'],
  ręczniki: ['полотенца', 'towels'],
  robicie: ['вы делаете', 'you do'],
  rodzina: ['семья', 'family'],
  rozmiar: ['размер', 'the size'],
  rura: ['труба', 'a pipe'],
  'sąsiadka z góry': ['соседка сверху', 'the neighbour upstairs'],
  segregator: ['папка-регистратор', 'ring binder'],
  'się nie spieszyć': ['не торопиться', 'take your time'],
  skleić: ['склеить', 'to glue together'],
  sofą: ['диваном', 'the sofa'],
  spakowałem: ['я упаковал', 'I’ve packed'],
  'spodoba się': ['понравится', 'will please'],
  sprawdzam: ['проверяю', 'I check'],
  sprawdziłem: ['я проверил', 'I’ve checked'],
  sprawdź: ['проверь', 'check'],
  stopni: ['градусов', 'degrees'],
  sufitu: ['потолка', 'the ceiling'],
  szalony: ['безумный', 'crazy'],
  taksówka: ['такси', 'the taxi'],
  'tego maila': ['это письмо', 'this email'],
  termos: ['термос', 'a thermos'],
  'tę stronę': ['эту страницу', 'that page'],
  'tuż przed wyjściem': ['перед самым выходом', 'right before going out'],
  'tylko że': ['только вот', 'except that'],
  'tysiąc lat temu': ['тысячу лет назад', 'a thousand years ago'],
  'w góry': ['в горы', 'to the mountains'],
  'w kuchni': ['на кухне', 'in the kitchen'],
  'w mojej kuchni': ['у меня на кухне', 'in my kitchen'],
  'w nagrodę': ['в награду', 'as a reward'],
  'w punkcie dziewiątym': ['в пункте девятом', 'in point nine'],
  wazon: ['вазу', 'a vase'],
  wejść: ['войти', 'come in'],
  weszła: ['вошла', 'came in'],
  'weźmiesz prysznic': ['примешь душ', 'you take a shower'],
  widzę: ['вижу', 'I can see'],
  wiedzieć: ['знать', 'to know'],
  włączysz: ['включишь', 'you switch on'],
  wraca: ['возвращается', 'goes back'],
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
  'z butami': ['с ботинками', 'with the shoes'],
  'za pralką': ['за стиральной машиной', 'behind the washing machine'],
  'zadzwoni telefon': ['зазвонит телефон', 'the phone rings'],
  zakręciłam: ['я перекрыла', 'I’ve turned it off'],
  zakręć: ['закрути, перекрой', 'turn off'],
  zalejemy: ['затопим', 'we flood'],
  załóż: ['надень', 'put on'],
  'zapisuje coś w zeszycie': [
    'записывает что-то в тетрадь',
    'he’s writing something in a notebook',
  ],
  'zapisz plik': ['сохрани файл', 'save the file'],
  zaśpiewam: ['спою', 'I’ll sing, I sing'],
  zawór: ['вентиль', 'the valve'],
  'ze schodów': ['с лестницы', 'from the stairs'],
  zlewem: ['раковиной', 'the sink'],
  znajdź: ['найди', 'find'],
  'zostało mi w łapie': ['осталась у меня в лапе', 'came off in my paw'],
  'zrobić pranie': ['постирать', 'to do the laundry'],
  'zróbmy zdjęcie': ['давай сделаем фото', 'let’s take a photo'],
  zza: ['из-за', 'from behind'],
  plecaku: ['рюкзаке', 'the rucksack'],
  wyjdą: ['выйдут', 'they leave'],
  zakręcam: ['перекрываю', 'I turn off'],
  pakuję: ['беру с собой', 'I pack'],
  'drugie buty': ['вторые ботинки', 'spare shoes'],
  'drugie piętro': ['третий этаж', 'the second floor'],
  butelkę: ['бутылку', 'the bottle'],
  pustynię: ['пустыню', 'the desert'],
  'nie miałem z czego zrobić': ['мне было не из чего сделать', 'I had nothing to make … with'],
  spałbym: ['я бы спал', 'I’d sleep'],
  kap: ['кап', 'drip'],
  kałuża: ['лужа', 'a puddle'],
  kogoś: ['кого-то', 'somebody'],
  'trudno, wolę się spóźnić': ['что ж, лучше опоздаю', 'oh well, I’d rather be late'],
  'kogoś zalać': ['кого-нибудь затопить', 'flood somebody'],
  kranie: ['кране', 'the tap'],
  'pilnuję kałuży': ['стерегу лужу', 'I’m guarding the puddle'],
  'wydaje się': ['кажется', 'seems'],
  szarlotce: ['Шарлотке', 'to Szarlotka'],
  dziwna: ['странная', 'strange'],
  'wiecie co': ['знаете что', 'you know what'],
  wytarłam: ['я вытерла', 'I wiped'],
  całkiem: ['совсем', 'quite'],
  'było całkiem suche': ['был совсем сухим', 'was quite dry'],
  suche: ['сухие', 'dry'],
  przeszedł: ['прошёл', 'walked past'],
  'zrobiło się mokro': ['стало мокро', 'it got wet'],
  'coraz wyżej': ['всё выше', 'higher and higher'],
  'zaleje nam parter': ['нам зальёт первый этаж', 'our ground floor is flooded'],
  'na prośbę': ['по просьбе', 'at the request of'],
  fotelem: ['креслом', 'the armchair'],
  'się pospieszyć': ['поторопиться', 'hurry up'],
  'się nie spieszę': ['не тороплюсь', 'am in a hurry'],
  dobiegnie: ['добежит', 'gets there'],
  zakręcę: ['перекрою', 'I’ll turn off'],
  źródło: ['источник', 'the source'],
  sprawdziłam: ['я проверила', 'I’ve checked'],
  'nic nie leci': ['ничего не течёт', 'nothing is running'],
  wszędzie: ['везде', 'everywhere'],
  ciekniesz: ['ты течёшь', 'you’re leaking'],
  'bądźmy poważni': ['давай серьёзно', 'let’s be serious'],
  stoisz: ['ты стоишь', 'you’re standing'],
  idź: ['иди', 'go'],
  widzisz: ['видишь', 'you see'],
  'skąd brała się': ['откуда бралась', 'where did … come from'],
  pokaż: ['покажи', 'show me'],
  zakręciłeś: ['ты закрутил', 'did you close'],
  krem: ['крем', 'cream'],
  butelce: ['бутылке', 'the bottle'],
  szukałeś: ['ты искал', 'you were looking for'],
  'po całym domu': ['по всему дому', 'all over the house'],
  'mimo to': ['несмотря на это', 'in spite of that'],
  'ze sobą': ['с собой', 'with me'],
  odjechać: ['уехать', 'to leave'],
  zakręćcie: ['закройте', 'turn off'],
  także: ['также, и', 'also, too'],
  'tyle rzeczy': ['столько вещей', 'so many things'],
  'choć jedną': ['хоть одну', 'at least one'],
  'dużo lepiej': ['намного лучше', 'much better'],
  'idziesz do pracy': ['идёшь на работу', 'you’re going to work'],
  'sam ją rozlewałeś': ['сам её и проливал', 'were spilling it yourself'],
  'jestem poważna': ['я серьёзно', 'I am serious'],
  'na pierwszym, a teraz': ['на втором, а теперь', 'on the first floor, and now'],
  'da się. główny': ['можно. Главный', 'yes. The main'],
  'po wszystkim': ['всё позади', 'all over'],
  'o jeden pociąg za wcześnie': ['на один поезд раньше', 'one train too early'],
  'ten ciężki plecak': ['этот тяжёлый рюкзак', 'that heavy rucksack'],
  'zostaw chociaż': ['оставь хотя бы', 'at least leave'],
  'może się przydać latarka': ['может пригодиться фонарик', 'a torch may come in handy'],
};
