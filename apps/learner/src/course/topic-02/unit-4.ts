import { bi } from '../../concert/schema.ts';
import type { Words } from '../../concert/words.ts';
import {
  gap,
  group,
  lesson,
  meaning,
  say,
  scene,
  sort,
  tiles,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';

const id = 't02u4';

/** „We agreed that…” in either aspect, said by a mixed company or by women only. */
const agreed = (what: string[]) =>
  ['Umawialiśmy się', 'Umawiałyśmy się', 'Umówiliśmy się', 'Umówiłyśmy się'].flatMap((we) =>
    what.map((deal) => we + ', że ' + deal)
  );

/** Two sentences that may stand in either order. */
const either = (first: string[], second: string[]) =>
  first.flatMap((a) => second.flatMap((b) => [a + ' ' + b, b + ' ' + a]));

const turns = lesson(
  id + 'l1',
  'words',
  'karolina',
  ['По очереди', 'Taking turns'],
  ['Напомни, как вы договорились.', 'Remind the others what you agreed.'],
  [
    meaning(
      'Co znaczy „na zmianę”?',
      {
        context:
          'W nocy wstajemy do dziecka na zmianę. O drugiej wstałam ja. Jest czwarta i mąż udaje, że śpi.',
      },
      'na zmianę',
      ['Zawsze oboje razem.', 'Raz mama, raz tata.', 'Żeby coś zmienić.'],
      1,
      [
        'Почему муж притворяется именно в четыре?',
        'Why is the husband pretending at four, of all times?',
      ],
      [
        'Na zmianę – по очереди. В два встала она, в четыре черёд мужа.',
        'Na zmianę is “by turns”. She got up at two, so at four it’s his go.',
      ]
    ),
    tiles(
      [
        'Посуду мы моем по очереди, а пачкаем все сразу.',
        'We take turns washing up, but we all make the mess at once.',
      ],
      [
        'Zmywamy na zmianę, ale brudzimy wszyscy naraz.',
        'Zmywamy na zmianę, ale brudzimy naraz wszyscy.',
        'Zmywamy na zmianę, ale wszyscy brudzimy naraz.',
        'Zmywamy na zmianę, ale wszyscy naraz brudzimy.',
        'Na zmianę zmywamy, ale brudzimy wszyscy naraz.',
        'Na zmianę zmywamy, ale wszyscy brudzimy naraz.',
        'Na zmianę zmywamy, ale brudzimy naraz wszyscy.',
        'Na zmianę zmywamy, ale wszyscy naraz brudzimy.',
        'Brudzimy wszyscy naraz, ale zmywamy na zmianę.',
        'Wszyscy brudzimy naraz, ale zmywamy na zmianę.',
        'Wszyscy naraz brudzimy, ale zmywamy na zmianę.',
      ],
      'zmiana zmywać brudzić',
      ['После na здесь винительный падеж.', 'Na takes the accusative here.'],
      [
        'Zmywać – мыть посуду. Na zmianę – по очереди, naraz – одновременно.',
        'Zmywać is to wash up. Na zmianę: by turns. Naraz: all at once.',
      ]
    ),
    meaning(
      'Co mówi pacjent?',
      {
        context:
          'W przychodni: „Przepraszam panią, teraz moja kolej. Stoję w tej kolejce od ósmej, a pani dopiero przyszła”.',
      },
      'moja kolej',
      ['Teraz ja wchodzę do lekarza.', 'Pani może wejść pierwsza.', 'Zaraz mam pociąg.'],
      0,
      ['Кто пришёл раньше: он или она?', 'Who got here first, him or her?'],
      [
        'Moja kolej – моя очередь, мой черёд. Kolejka – очередь из людей, а ещё kolej – это железная дорога.',
        'Moja kolej is “my turn”. A kolejka is a queue of people, and kolej is also the railway.',
      ]
    ),
    tiles(
      [
        'Льёт. Чья сегодня очередь гулять с собакой?',
        'It’s pouring. Whose turn is it to walk the dog today?',
      ],
      either(
        ['Leje.'],
        [
          'Czyja dziś kolej wyjść z psem?',
          'Czyja kolej dziś wyjść z psem?',
          'Czyja kolej wyjść dziś z psem?',
          'Czyja kolej wyjść z psem dziś?',
          'Dziś czyja kolej wyjść z psem?',
          'Czyja dziś kolej z psem wyjść?',
          'Czyja kolej dziś z psem wyjść?',
        ]
      ),
      'czyj kolei psa',
      [
        'Слово kolej женского рода, хотя с виду и не скажешь.',
        'Kolej is feminine, though it doesn’t look it.',
      ],
      [
        'Czyja kolej – чья очередь, дальше инфинитив: czyja kolej wyjść. А kolejka – это очередь из людей.',
        'Czyja kolej, “whose turn”, takes an infinitive: czyja kolej wyjść. A kolejka is a queue.',
      ]
    ),
    gap(
      'Umawialiśmy się, ___ w niedzielę gotujesz ty. Dlaczego znowu dzwonisz po pizzę?',
      ['żeby', 'czy', 'że'],
      2,
      [
        'Дальше идёт сам уговор, а не цель и не вопрос.',
        'What follows is the agreement itself, not a purpose or a question.',
      ],
      [
        'Umawialiśmy się, że… – мы договаривались, что… Так напоминают об уговоре. О дате говорят иначе: umówiliśmy się na środę.',
        'Umawialiśmy się, że… is “we agreed that…”, a way to remind people of a deal. For a date, it’s umówiliśmy się na środę.',
      ]
    ),
    tiles(
      [
        'Мы договаривались, что твой беспорядок остаётся в твоей комнате.',
        'We agreed that your mess stays in your room.',
      ],
      [
        'Umawialiśmy się, że twój bałagan zostaje w twoim pokoju.',
        'Umawialiśmy się, że twój bałagan w twoim pokoju zostaje.',
        'Umawialiśmy się, że w twoim pokoju zostaje twój bałagan.',
      ],
      'bałaganu twoje pokój',
      ['Где остаётся? После w – местный падеж.', 'Stays where? W takes the locative here.'],
      [
        'Twój bałagan – именительный падеж, w twoim pokoju – местный. Zostaje – остаётся: уговор всё ещё в силе.',
        'Twój bałagan is nominative, w twoim pokoju locative. Zostaje is in the present: the deal still stands.',
      ]
    ),
    meaning(
      'Co robi pan Rudek?',
      {
        lines: [
          ['dzejson', 'Od szóstej rano ćwiczę! Nie mam kiedy odpocząć!'],
          ['rudek', 'Proszę się nie martwić. Odpoczywam za pana.'],
        ],
      },
      'za pana',
      [
        'Odpoczywa razem z Dzejsonem.',
        'Siedzi za plecami Dzejsona.',
        'Odpoczywa zamiast Dzejsona.',
      ],
      2,
      [
        'У Джейсона на отдых нет времени. А у Рудека?',
        'Dzejson has no time to rest. What about Rudek?',
      ],
      [
        'Za pana – вместо вас. Джейсон тренируется, а Рудек за него отдыхает. «Ради вас» было бы dla pana.',
        'Za pana is “in your place”. Dzejson trains and Rudek does the resting. “For your sake” would be dla pana.',
      ]
    ),
    meaning(
      'O co prosi Ania?',
      {
        context:
          'Ania pisze do koleżanki z pracy: „Zamienisz się ze mną? Ty weźmiesz moją sobotę, a ja twoją niedzielę. Siostra znowu bierze ślub”.',
      },
      'Zamienisz się',
      [
        'Żeby koleżanka pracowała za nią w sobotę.',
        'Żeby koleżanka poszła z nią na ślub.',
        'Żeby koleżanka trochę się zmieniła.',
      ],
      0,
      [
        'Что Аня отдаёт и что берёт взамен?',
        'What does Ania give away, and what does she take instead?',
      ],
      [
        'Zamienić się – поменяться: здесь суббота в обмен на воскресенье. Zmienić się, без a, – измениться, стать другим.',
        'Zamienić się is to swap, here a Saturday for a Sunday. Without the a, zmienić się is “to change”, to become different.',
      ]
    ),
    tiles(
      [
        'Вынеси за меня мусор, а я помою за тебя посуду.',
        'Take the rubbish out for me and I’ll wash up for you.',
      ],
      [
        'Wynieś za mnie śmieci, a ja pozmywam za ciebie.',
        'Wynieś śmieci za mnie, a ja pozmywam za ciebie.',
        'Wynieś za mnie śmieci, a ja za ciebie pozmywam.',
        'Wynieś śmieci za mnie, a ja za ciebie pozmywam.',
        'Wynieś za mnie śmieci, a za ciebie pozmywam ja.',
        'Wynieś śmieci za mnie, a za ciebie pozmywam ja.',
        'Wynieś za mnie śmieci, a za ciebie ja pozmywam.',
        'Wynieś śmieci za mnie, a za ciebie ja pozmywam.',
      ],
      'mną tobą zmywać',
      [
        'Вместо кого? После za – винительный падеж.',
        'In whose place? Za takes the accusative here.',
      ],
      [
        'Za mnie, za ciebie – вместо меня, вместо тебя. А za mną, za tobą – позади меня, позади тебя.',
        'Za mnie, za ciebie: in my place, in your place. Za mną, za tobą: behind me, behind you.',
      ]
    ),
    scene(
      'Jak mu o tym przypomnieć bez kłótni?',
      {
        context: 'Zlew jest pełny, zmywarka pusta, a Tomek leży na kanapie. Dziś jego kolej.',
      },
      [
        'Tomek, odpoczywaj, ja pozmywam.',
        'Tomek, umawialiśmy się, że zmywamy na zmianę.',
        'Tomek, ty nigdy nic nie robisz!',
      ],
      1,
      ['Нужны и чистая посуда, и мирный вечер.', 'You want clean dishes and a peaceful evening.'],
      [
        'Umawialiśmy się, że… напоминает об уговоре и никого не обвиняет. С ty nigdy… начинаются ссоры.',
        'Umawialiśmy się, że… reminds him of the deal and blames nobody. Ty nigdy… is how rows begin.',
      ]
    ),
  ]
);

const story = lesson(
  id + 'l2',
  'story',
  'teodor',
  ['Чужая ванная', 'Someone else’s bathroom'],
  [
    'Убрать ванную обещали все. Кто же её уберёт?',
    'Everyone has promised to clean the bathroom. So who will?',
  ],
  [
    scene(
      'O co chodzi Karolinie?',
      {
        lines: [
          ['karolina', 'Za godzinę przychodzi moja mama, a w łazience leży góra prania!'],
          ['teodor', 'Bo pralka nie działa. Od miesiąca.'],
          ['szarlotka', 'Właśnie, pralka! Chciałam wam powiedzieć, że…'],
          [
            'karolina',
            'Nie teraz, Szarlotko! Umawialiśmy się, że sprzątamy łazienkę na zmianę. Czyja teraz kolej?',
          ],
          [
            'teodor',
            'Chwileczkę, mam grafik. Niebieski to ja, czerwony to ty, żółty to Szarlotka. Marzec jest żółty.',
          ],
        ],
      },
      [
        'Żeby mama naprawiła pralkę.',
        'Żeby Teodor zmienił kolory.',
        'Żeby ktoś szybko posprzątał łazienkę.',
      ],
      2,
      ['Кто придёт через час и что увидит?', 'Who’s coming in an hour, and what will she see?'],
      [
        'Czyja teraz kolej? – чья сейчас очередь? Мама будет через час, а в ванной гора белья.',
        'Czyja teraz kolej? is “Whose turn is it now?”. Her mum is coming in an hour, and there’s a mountain of laundry in the bathroom.',
      ]
    ),
    {
      ...scene(
        'Co znaczy „na zapas”?',
        {
          lines: [
            ['szarlotka', 'Ale ja już posprzątałam! Cztery razy w lutym! Na zapas!'],
            ['teodor', 'Łazienki nie można posprzątać na zapas!'],
            ['szarlotka', 'Dlaczego? Zupę można ugotować na zapas!'],
            ['karolina', 'Szarlotko, łazienka to nie zupa. Weź mop, proszę.'],
            [
              'szarlotka',
              'Nie mogę, to już nie moja kolej! Zamieniłam się z Dzejsonem. Upiekłam mu ciasto, a on posprząta za mnie.',
            ],
          ],
        },
        ['Wcześniej, niż trzeba.', 'Bardzo dokładnie.', 'Za kogoś innego.'],
        0,
        ['Зачем варят сразу много супа?', 'Why would you cook a lot of soup in one go?'],
        [
          'Na zapas – впрок, заранее. С супом это работает, а с ванной – нет.',
          'Na zapas is “in advance”, to have a supply. It works for soup, but not for a bathroom.',
        ]
      ),
      noGloss: ['na zapas'],
    },
    scene(
      'Co Dzejson zrobił dla Bociany?',
      {
        lines: [
          ['dzejson', 'Siema! Kto mnie woła? Słyszałem swoje imię w kaloryferze!'],
          ['karolina', 'Dzejson, dobrze, że jesteś! Podobno dziś ty sprzątasz naszą łazienkę.'],
          [
            'dzejson',
            'Ja? Nie, ja zamieniłem się z Bocianą. Zrobiłem jej fryzurę na premierę, a ona posprząta za mnie.',
          ],
          ['teodor', 'Ale Bociana tu nie mieszka!'],
          ['dzejson', 'Ja też nie.'],
        ],
      },
      ['Upiekł jej ciasto.', 'Ładnie ją uczesał.', 'Posprzątał za nią łazienkę.'],
      1,
      ['Чем Джейсон зарабатывает на жизнь?', 'What does Dzejson do for a living?'],
      [
        'Zrobiłem jej fryzurę – сделал ей причёску. Пирог пекла Шарлотка, а убирать за Джейсона должна Бочана.',
        'Zrobiłem jej fryzurę: I did her hair. The cake was Szarlotka’s, and Bociana is the one who has to clean for him.',
      ]
    ),
    scene(
      'Czego boi się Karolina?',
      {
        lines: [
          ['bociana', 'Ja z mopem? Kochani, przecież ja mam skrzydła, nie ręce!'],
          ['karolina', 'Ale zamieniłaś się z Dzejsonem!'],
          [
            'bociana',
            'Tak, a potem zamieniłam się z panem Rudkiem! Ja przez tydzień nie śpiewam po siódmej, a on posprząta za mnie.',
          ],
          ['teodor', 'Z panem Rudkiem?! Przecież to jego mieszkanie!'],
          ['karolina', 'I jego pralka! A on nie wie, że się zepsuła!'],
        ],
      },
      [
        'Że pan Rudek zobaczy zepsutą pralkę.',
        'Że Bociana będzie śpiewać po siódmej.',
        'Że Dzejson zje całe ciasto.',
      ],
      0,
      ['Чего ещё не знает хозяин квартиры?', 'What doesn’t the landlord know yet?'],
      [
        'On nie wie, że się zepsuła – он не знает, что машина сломалась. А машина его.',
        'On nie wie, że się zepsuła: he doesn’t know that the washing machine has broken. And it’s his.',
      ]
    ),
    scene(
      'Czy pan Rudek wierzy Karolinie?',
      {
        lines: [
          ['rudek', 'Dzień dobry. Podobno teraz moja kolej. Przyniosłem mop.'],
          ['karolina', 'Panie Rudku, naprawdę nie trzeba! Sami posprzątamy!'],
          ['rudek', 'Umowa to umowa. A dlaczego pranie leży na pralce, a nie w pralce?'],
          ['karolina', 'Bo my… lubimy prać ręcznie!'],
          ['rudek', 'Aha. Zapiszę.'],
          [
            'rudek',
            'Domofon znowu zadzwonił u mnie. Pani mama pije moją kawę i bardzo ciekawie opowiada. O mojej pralce. Porozmawiamy jutro.',
          ],
        ],
      },
      [
        'Tak, bo sam też pierze ręcznie.',
        'Nie, i bardzo się na nią gniewa.',
        'Nie, ale nie mówi tego wprost.',
      ],
      2,
      ['Что рассказала ему мама Каролины?', 'What has Karolina’s mum told him?'],
      [
        'Мама уже всё рассказала ему за кофе. Но Рудек не спорит: aha, zapiszę, porozmawiamy jutro.',
        'Her mum has already told him everything over coffee. He doesn’t argue, though: aha, zapiszę, porozmawiamy jutro.',
      ]
    ),
  ],
  { once: true }
);

const practice = lesson(
  id + 'l3',
  'mixed',
  'bociana',
  ['Поменяемся?', 'Shall we swap?'],
  ['Договорись, кто что делает и за кого.', 'Settle who does what, and for whom.'],
  [
    tiles(
      [
        'Заберёшь за меня посылку? Курьер боится моей собаки.',
        'Will you take in a parcel for me? The courier’s afraid of my dog.',
      ],
      either(
        ['Odbierzesz za mnie paczkę?', 'Odbierzesz paczkę za mnie?'],
        ['Kurier boi się mojego psa.', 'Kurier się boi mojego psa.']
      ),
      'mną paczka pies',
      [
        'Za – с винительным падежом, bać się – с родительным.',
        'Za takes the accusative, bać się the genitive.',
      ],
      [
        'Odebrać za kogoś – забрать вместо кого-то. Bać się кого? – mojego psa.',
        'Odebrać za kogoś is to accept something in somebody’s place. Bać się takes the genitive: mojego psa.',
      ]
    ),
    gap(
      'Babciu, nie oszukuj! Rzucałaś kostką już dwa razy, teraz ___ kolej.',
      ['mój', 'moje', 'moja'],
      2,
      ['Какого рода слово kolej?', 'What gender is kolej?'],
      [
        'Kolej женского рода: moja kolej. Ещё говорят teraz kolej na mnie. Бабушку, впрочем, не остановит ни то ни другое.',
        'Kolej is feminine: moja kolej. People also say teraz kolej na mnie. Neither will stop Grandma.',
      ]
    ),
    tiles(
      [
        'Вы не поменяетесь со мной местами? Мой муж храпит.',
        'Would you swap seats with me? My husband’s snoring.',
      ],
      either(
        [
          'Czy zamieni się pani ze mną miejscami?',
          'Czy zamieni się ze mną pani miejscami?',
          'Czy zamieni się pani miejscami ze mną?',
          'Czy pani zamieni się ze mną miejscami?',
          'Czy pani zamieni się miejscami ze mną?',
          'Czy pani się ze mną zamieni miejscami?',
          'Czy pani się zamieni ze mną miejscami?',
          'Czy pani się zamieni miejscami ze mną?',
          'Czy się pani ze mną zamieni miejscami?',
          'Czy się pani zamieni ze mną miejscami?',
          'Czy pani ze mną się zamieni miejscami?',
          'Czy pani ze mną zamieni się miejscami?',
          'Zamieni się pani ze mną miejscami?',
          'Zamieni się pani miejscami ze mną?',
        ],
        ['Mój mąż chrapie.']
      ),
      'zmieni miejscach mężem',
      ['Поменяться чем? Творительный падеж.', 'Swap what? Use the instrumental.'],
      [
        'Zamienić się czym и z kim: miejscami, ze mną. А zmienić się – измениться, стать другим.',
        'Zamienić się takes the instrumental twice: miejscami, ze mną. Zmienić się is to become different.',
      ]
    ),
    scene(
      'Co zrobił mąż?',
      {
        context:
          'Żona: „Obiecałeś, że się zmienisz i zaczniesz odkurzać!” Mąż: „Przecież się zamieniłem. Dziś odkurza syn”.',
      },
      ['Oddał synowi swoją kolej.', 'Stał się lepszym mężem.', 'Odkurzył dom razem z synem.'],
      0,
      [
        'Zmienić się и zamienić się: разница в одну букву.',
        'Zmienić się and zamienić się: one letter apart.',
      ],
      [
        'Жена просила zmienić się – измениться. Муж предпочёл zamienić się – поменяться с сыном.',
        'She asked for zmienić się, to change. He went for zamienić się, to swap, with their son.',
      ]
    ),
    tiles(
      [
        'Мы договаривались, что отчёт будет в пятницу, а не в следующей жизни.',
        'We agreed the report would be here on Friday, not in the next life.',
      ],
      [
        'Umawialiśmy się, że raport będzie w piątek, a nie w przyszłym życiu.',
        'Umawialiśmy się, że w piątek będzie raport, a nie w przyszłym życiu.',
        'Umawialiśmy się, że będzie raport w piątek, a nie w przyszłym życiu.',
        'Umawialiśmy się, że raport w piątek będzie, a nie w przyszłym życiu.',
        'Umawialiśmy się, że raport będzie w piątek, nie w przyszłym życiu.',
      ],
      'piątku przyszłe życie',
      [
        'Предлог w здесь дважды, а падежи разные.',
        'W comes up twice here, with two different cases.',
      ],
      [
        'W piątek – винительный, как со всеми днями недели. W przyszłym życiu – местный. Umawialiśmy się, że… напоминает о сроке, а шутка смягчает упрёк.',
        'W piątek is accusative, like every day of the week. W przyszłym życiu is locative. Umawialiśmy się, że… brings up the deadline, and the joke takes the edge off.',
      ]
    ),
    gap(
      'Bliźniacy zamienili się ___ i przez tydzień nikt tego nie zauważył.',
      ['klasami', 'klasy', 'klasach'],
      0,
      ['Поменялись чем?', 'Swapped what? Think of the case.'],
      [
        'Zamienić się czym? – творительный падеж: klasami, miejscami, dyżurami.',
        'Zamienić się takes the instrumental: klasami, miejscami, dyżurami.',
      ]
    ),
    tiles(
      [
        'Бочана смотрит сериал и то смеётся, то плачет.',
        'Bociana is watching a series, laughing and crying by turns.',
      ],
      [
        'Bociana ogląda serial i na zmianę śmieje się i płacze.',
        'Bociana ogląda serial i na zmianę płacze i śmieje się.',
        'Bociana ogląda serial i na zmianę się śmieje i płacze.',
        'Bociana ogląda serial i na zmianę płacze i się śmieje.',
        'Bociana ogląda serial i się na zmianę śmieje i płacze.',
        'Bociana ogląda serial i śmieje się i płacze na zmianę.',
        'Bociana ogląda serial i płacze i śmieje się na zmianę.',
        'Bociana ogląda serial i się śmieje i płacze na zmianę.',
        'Bociana ogląda serial, na zmianę śmieje się i płacze.',
        'Bociana ogląda serial, na zmianę się śmieje i płacze.',
        'Bociana ogląda serial, śmieje się i płacze na zmianę.',
      ],
      'zmiana śmiać płakać',
      ['«То…, то…» – это ведь тоже по очереди.', 'Moods can take turns too, just like people.'],
      [
        'Na zmianę говорят и о двух людях, и о двух занятиях: то смеётся, то плачет.',
        'Na zmianę works for two people and for two activities: now laughing, now crying.',
      ]
    ),
    gap(
      'Mam gorączkę, nie dam rady przyjść. Pójdziesz za ___ na zebranie? Wystarczy siedzieć i kiwać głową.',
      ['mną', 'mnie', 'mi'],
      1,
      ['Вместо меня или следом за мной?', 'In my place, or right behind me?'],
      [
        'Za mnie – вместо меня. Za mną – следом за мной, но больной-то остаётся дома.',
        'Za mnie: in my place. Za mną would be “after me”, but the patient is staying at home.',
      ]
    ),
    scene(
      'Dlaczego Teodor będzie dziś żartować?',
      {
        listen:
          'Dzień dobry, tu Teodor. Według grafiku dziś moja kolej żartować. Żart zacznie się za trzy minuty i potrwa czterdzieści sekund. Proszę przygotować uśmiech.',
        actor: 'teodor',
      },
      ['Bo ma świetny humor.', 'Bo tak jest w planie.', 'Bo sąsiedzi są smutni.'],
      1,
      ['Что решает, кто и когда шутит?', 'What decides who jokes, and when?'],
      [
        'Według grafiku moja kolej – по графику моя очередь. У Теодора даже шутки идут по расписанию.',
        'Według grafiku moja kolej: by the rota, it’s my turn. Even Teodor’s jokes run to a timetable.',
      ]
    ),
    tiles(
      [
        'Стоматолог спрашивает, чья сейчас очередь, и вдруг все читают газеты.',
        'The dentist asks whose turn it is now, and suddenly everyone’s reading the papers.',
      ],
      [
        'Dentysta pyta, czyja teraz kolej, i nagle wszyscy czytają gazety.',
        'Dentysta pyta, czyja teraz kolej, i wszyscy nagle czytają gazety.',
        'Dentysta pyta, czyja kolej teraz, i nagle wszyscy czytają gazety.',
        'Dentysta pyta, czyja kolej teraz, i wszyscy nagle czytają gazety.',
        'Dentysta pyta, czyja teraz kolej, i wszyscy czytają nagle gazety.',
      ],
      'czyj wszystko czytać',
      [
        'Косвенный вопрос начинается так же, как прямой.',
        'An indirect question starts just like a direct one.',
      ],
      [
        'Внутри фразы вопрос не меняется: czyja teraz kolej. Wszyscy – все люди, wszystko – всё.',
        'The question stays the same inside a longer sentence: czyja teraz kolej. Wszyscy is everyone, wszystko everything.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Пресса с лестницы', 'News from the stairs'],
  [
    'Каролина читает записки с доски в подъезде.',
    'Karolina reads the notes on the board downstairs.',
  ],
  [
    scene(
      'Co będzie czytać Karolina?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina. Czas na przegląd prasy. Gazety dziś nie mam, więc czytam tablicę ogłoszeń na naszej klatce schodowej.',
          ],
          ['karolina', 'Temat dnia: czyja kolej myć schody?'],
        ],
      },
      ['Artykuły z gazety.', 'Kartki od sąsiadów.', 'Książkę o sprzątaniu.'],
      1,
      ['Что люди вешают на доску в подъезде?', 'What do people pin to a notice board?'],
      [
        'Газеты у неё нет, зато есть доска с записками. В старых домах жильцы часто моют лестницу по очереди.',
        'She has no newspaper, but there’s a board full of notes. In old houses the tenants often take turns washing the stairs.',
      ]
    ),
    scene(
      'Dlaczego Dzejson pisze, że jest z parteru?',
      {
        lines: [
          [
            'karolina',
            'Kartka od Teodora: „Nowy grafik! Każdy myje schody od swoich drzwi do parteru”.',
          ],
          ['karolina', 'Pod spodem odpowiedź: „Świetny pomysł! Dzejson, salon na parterze”.'],
          ['teodor', 'Dzejson, przecież ty mieszkasz na drugim piętrze!'],
        ],
      },
      ['Właśnie się przeprowadził.', 'Zapomniał, gdzie mieszka.', 'Nie chce myć schodów.'],
      2,
      [
        'Сколько ступенек от первого этажа до первого этажа?',
        'How many steps are there from the ground floor to the ground floor?',
      ],
      [
        'Каждый моет от своих дверей вниз, а ниже parteru мыть нечего. Drugie piętro – по-русски третий этаж.',
        'Everyone washes from their own door down, and below the parter there’s nothing left to wash.',
      ]
    ),
    scene(
      'Co się stało z kostiumem?',
      {
        lines: [
          ['karolina', 'Wtorek, kartka od Szarlotki: „Wyniosłam śmieci za wszystkich!”'],
          [
            'karolina',
            'Środa, kartka od Bociany: „Kto zabrał mój kostium? Był w czarnym worku pod drzwiami!”',
          ],
          ['szarlotka', 'Ojej. To nie były śmieci?'],
        ],
      },
      ['Szarlotka go wyrzuciła.', 'Szarlotka go wyprała.', 'Bociana zostawiła go w operze.'],
      0,
      ['Что обычно лежит в чёрных мешках?', 'What usually goes into black bags?'],
      [
        'Wyniosłam śmieci za wszystkich – вынесла мусор за всех, а заодно и костюм. Worek – мешок.',
        'Wyniosłam śmieci za wszystkich: I took everyone’s rubbish out. And a costume with it. A worek is a bag.',
      ]
    ),
    scene(
      'Kiedy pan Rudek umyje schody?',
      {
        lines: [
          [
            'karolina',
            'Następna kartka: „Panie Rudku, umawialiśmy się, że myjemy schody na zmianę. Teraz Pana kolej. Teodor”.',
          ],
          ['karolina', 'I odpowiedź: „Dobrze, na zmianę: raz Państwo, raz nie ja. Rudek”.'],
        ],
      },
      ['Zaraz po Teodorze.', 'W przyszłym tygodniu.', 'Nigdy.'],
      2,
      [
        'Посчитай, сколько раз в этом графике моет он сам.',
        'Count how many of the turns in his answer are his own.',
      ],
      [
        'Raz Państwo, raz nie ja: один раз вы, другой раз не я. Очередь есть, а Рудека в ней нет.',
        'Raz Państwo, raz nie ja: once it’s you, once it’s not me. There’s a rota, and Rudek isn’t in it.',
      ]
    ),
    scene(
      'Dlaczego profesor siedzi w domu?',
      {
        lines: [
          [
            'karolina',
            'A to od profesora: „Umyłem schody. Są piękne. Bardzo proszę po nich nie chodzić”.',
          ],
          ['karolina', 'Panie profesorze, to jak pan wychodzi z domu?'],
          ['professor', 'Nie wychodzę, pani Karolino. Od wtorku. Szkoda schodów!'],
        ],
      },
      ['Boi się, że spadnie.', 'Nie chce pobrudzić schodów.', 'Schody są zamknięte.'],
      1,
      ['Чего ему жалко?', 'What would he hate to spoil?'],
      [
        'Szkoda schodów – жалко лестницу. Он попросил по ней не ходить и сам держит слово.',
        'Szkoda schodów: it’d be a shame to spoil the stairs. He asked people not to walk on them, and he keeps his word.',
      ]
    ),
    scene(
      'Dlaczego Karolina nagle kończy program?',
      {
        lines: [
          [
            'karolina',
            'I ostatnia kartka, duża i czerwona: „Dyżur w tym tygodniu: Karo…” Ojej, kończy nam się czas!',
          ],
          ['teodor', 'Karolino, przeczytaj do końca.'],
          ['karolina', 'Halo? Nic nie słychać! Do usłyszenia!'],
        ],
      },
      ['To jej kolej myć schody.', 'Nie umie przeczytać kartki.', 'Telefon się zepsuł.'],
      0,
      ['Как, по-твоему, заканчивается эта записка?', 'How do you think that note ends?'],
      [
        'Dyżur – дежурство. В старых домах такая табличка кочует от двери к двери, и на этой неделе она у Каролины.',
        'Dyżur is a turn of duty. In old houses a little sign with that word moves from door to door, and this week it’s on Karolina’s.',
      ]
    ),
  ],
  { once: true }
);

const review = lesson(
  id + 'l5',
  'review',
  'rudek',
  ['Вспоминаем', 'Looking back'],
  ['То, что пора повторить, и твои ошибки.', 'What’s due today, and your mistakes.'],
  []
);

const final = lesson(
  id + 'l6',
  'review',
  'szarlotka',
  ['Ни пылинки', 'Not a speck of dust'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      [
        'Одолжишь мне пылесос? Сегодня моя очередь делать вид, что убираю.',
        'Will you lend me your vacuum cleaner? Today it’s my turn to pretend I’m cleaning.',
      ],
      either(
        ['Pożyczysz mi odkurzacz?'],
        [
          'Dziś moja kolej udawać, że sprzątam.',
          'Moja dziś kolej udawać, że sprzątam.',
          'Moja kolej dziś udawać, że sprzątam.',
          'Moja kolej udawać dziś, że sprzątam.',
        ]
      ),
      'mnie mój ubieram',
      [
        'Осторожно: слово, похожее на «убираю», совсем не про уборку.',
        'Kolej takes an infinitive, but after że you need an “I” form.',
      ],
      [
        'Убираю – sprzątam. А ubieram – одеваю или наряжаю: ubieram choinkę.',
        'Moja kolej udawać, że sprzątam. Ubieram is “I’m dressing” somebody, or decorating the tree: ubieram choinkę.',
      ]
    ),
    gap(
      'Mamy jeden parasol na dwie osoby, więc mokniemy na ___.',
      ['zmianę', 'zmiana', 'zmian'],
      0,
      [
        'Один под зонтом, другой мокнет, потом наоборот.',
        'One stays dry, the other gets wet, and then you switch.',
      ],
      [
        'Na zmianę – застывшее выражение с винительным падежом: по очереди.',
        'Na zmianę, “by turns”, is a fixed phrase in the accusative.',
      ]
    ),
    tiles(
      [
        'Мы договаривались, что в выходные не говорим о работе, даже во сне.',
        'We agreed not to talk about work at the weekend, not even in our sleep.',
      ],
      [
        'Umawialiśmy się, że w weekend nie mówimy o pracy, nawet przez sen.',
        'Umawialiśmy się, że nie mówimy w weekend o pracy, nawet przez sen.',
        'Umawialiśmy się, że nie mówimy o pracy w weekend, nawet przez sen.',
        'Umawialiśmy się, że o pracy w weekend nie mówimy, nawet przez sen.',
        'Umawialiśmy się, że w weekend o pracy nie mówimy, nawet przez sen.',
        'Umawialiśmy się, że o pracy nie mówimy w weekend, nawet przez sen.',
        'Umawialiśmy się, że w weekend nawet przez sen nie mówimy o pracy.',
        'Umawialiśmy się, że w weekend nie mówimy nawet przez sen o pracy.',
        'Umawialiśmy się, że nawet przez sen w weekend nie mówimy o pracy.',
        'Umawialiśmy się, że nawet przez sen nie mówimy w weekend o pracy.',
        'Umawialiśmy się, że nawet przez sen nie mówimy o pracy w weekend.',
      ],
      'pracę snu mówić',
      [
        'После że нужна форма «мы», а не инфинитив.',
        'After że you need a “we” form, not an infinitive.',
      ],
      [
        'Umawialiśmy się, że nie mówimy – после że глагол с лицом. Mówić przez sen – говорить во сне.',
        'Umawialiśmy się, że nie mówimy: że needs a verb with a person. Mówić przez sen is to talk in your sleep.',
      ]
    ),
    scene(
      'Co Teodor znajdzie w kuchni?',
      {
        context:
          'Teodorze, upiekłam dla ciebie tort! Długo nie wracałeś, więc zjadłam go za ciebie. Był pyszny! Szarlotka',
      },
      ['Cały tort.', 'Połowę tortu.', 'Pusty talerz.'],
      2,
      [
        'Dla ciebie и za ciebie – не одно и то же.',
        'Dla ciebie and za ciebie aren’t the same thing.',
      ],
      [
        'Dla ciebie – для тебя, в подарок. Za ciebie – вместо тебя. Торт пекли для Теодора, а съела его Шарлотка.',
        'Dla ciebie: for you, as a present. Za ciebie: in your place. The cake was for Teodor, and Szarlotka ate it.',
      ]
    ),
    translate(
      ['Чья сейчас очередь?', 'Whose turn is it now?'],
      [
        'Czyja teraz kolej',
        'Czyja jest teraz kolej',
        'Czyja teraz jest kolej',
        'Czyja to teraz kolej',
        'Czyja kolej teraz',
        'Teraz czyja kolej',
        'Czyja kolej',
        'Czyja jest kolej',
        'Czyja to kolej',
        'Na kogo teraz kolej',
        'Kto teraz',
      ],
      ['Не kolejka: речь не о людях у кассы.', 'Not kolejka: nobody’s queuing here.'],
      [
        'Czyja teraz kolej? Нейтральный вопрос: никого не обвиняет, но все сразу начинают вспоминать.',
        'Czyja teraz kolej? It’s a neutral question: it blames nobody, yet everyone starts thinking back.',
      ]
    ),
    tiles(
      [
        'Мы поменялись квартирами с семьёй из Лиссабона. Кот не заметил.',
        'We swapped flats with a family from Lisbon. The cat didn’t notice.',
      ],
      [
        'Zamieniliśmy się mieszkaniami z rodziną z Lizbony. Kot nie zauważył.',
        'Zamieniliśmy się z rodziną z Lizbony mieszkaniami. Kot nie zauważył.',
        'Z rodziną z Lizbony zamieniliśmy się mieszkaniami. Kot nie zauważył.',
        'Mieszkaniami zamieniliśmy się z rodziną z Lizbony. Kot nie zauważył.',
      ],
      'mieszkaniach rodzinę zauważyć',
      [
        'И чем, и с кем: дважды один и тот же падеж.',
        'What you swap and who with: the same case twice.',
      ],
      [
        'Zamienić się czym, z kim: творительный падеж. Без się меняют вещь на вещь: zamienić rower na hulajnogę.',
        'Zamienić się takes the instrumental for both. Without się you swap one thing for another: zamienić rower na hulajnogę, a bike for a scooter.',
      ]
    ),
    scene(
      'Co się stało z kwiatami?',
      {
        listen:
          'Dzień dobry, tu Szarlotka! Podlałam dziś kwiaty na schodach! Za wszystkich sąsiadów! Siedem razy! Tylko dlaczego one teraz pływają?',
        actor: 'szarlotka',
      },
      ['Nikt ich nie podlał.', 'Dostały za dużo wody.', 'Ktoś je wyrzucił.'],
      1,
      ['Сколько раз их полили?', 'How many times were they watered?'],
      [
        'Podlałam za wszystkich – полила вместо всех. Семь соседей, семь леек, и цветы поплыли.',
        'Podlałam za wszystkich: I watered them on everyone’s behalf. Seven neighbours, seven watering cans, and the flowers are afloat.',
      ]
    ),
    tiles(
      [
        'У нас даже кот ждёт своей очереди в ванную.',
        'At our place even the cat waits its turn for the bathroom.',
      ],
      [
        'U nas nawet kot czeka na swoją kolej do łazienki.',
        'Nawet kot u nas czeka na swoją kolej do łazienki.',
        'Nawet kot czeka u nas na swoją kolej do łazienki.',
        'U nas do łazienki nawet kot czeka na swoją kolej.',
        'U nas nawet kot do łazienki czeka na swoją kolej.',
        'U nas nawet kot czeka do łazienki na swoją kolej.',
        'U nas na swoją kolej do łazienki czeka nawet kot.',
        'U nas czeka na swoją kolej do łazienki nawet kot.',
      ],
      'kolei łazienka swoje',
      ['Czekać na кого или на что?', 'Czekać na takes which case?'],
      [
        'По-русски ждут очереди, а по-польски czekać na kolej. Винительный падеж виден по swoją.',
        'Czekać na takes the accusative, and it shows in swoją: czekać na swoją kolej.',
      ]
    ),
    write(
      ['Сегодня не получится. Предложи обмен.', 'You can’t do it today. Suggest a swap.'],
      'Cześć, Dzejson! Dziś nie dam rady, coś mi wypadło. Zamienisz się ze mną? Umyj dziś schody za mnie, a ja umyję je za ciebie w przyszłym tygodniu.',
      'Tell Dzejson that today is impossible and offer him a swap: another day or another chore.',
      [
        'Откажись, предложи поменяться и скажи, что сделаешь взамен.',
        'Say no, suggest a swap and say what you’ll do in return.',
      ],
      [
        'Zamienisz się ze mną? – дружеская просьба, а za mnie и za ciebie показывают, кто за кого работает.',
        'Zamienisz się ze mną? is a friendly request, and za mnie, za ciebie make it clear who does what for whom.',
      ],
      [['dzejson', 'Siema! Dziś twoja kolej myć schody. Wiadro już czeka pod twoimi drzwiami!']]
    ),
    tiles(
      ['Никто не выучит польский за тебя.', 'Nobody can learn Polish for you.'],
      [
        'Nikt nie nauczy się polskiego za ciebie.',
        'Nikt nie nauczy się za ciebie polskiego.',
        'Nikt się nie nauczy polskiego za ciebie.',
        'Nikt się nie nauczy za ciebie polskiego.',
        'Nikt za ciebie nie nauczy się polskiego.',
        'Nikt za ciebie się nie nauczy polskiego.',
        'Nikt się za ciebie nie nauczy polskiego.',
        'Nikt się za ciebie polskiego nie nauczy.',
        'Nikt za ciebie się polskiego nie nauczy.',
        'Nikt za ciebie polskiego się nie nauczy.',
        'Nikt się polskiego za ciebie nie nauczy.',
        'Nikt się polskiego nie nauczy za ciebie.',
        'Nikt polskiego nie nauczy się za ciebie.',
        'Nikt polskiego się nie nauczy za ciebie.',
        'Nikt polskiego się za ciebie nie nauczy.',
        'Nikt polskiego za ciebie się nie nauczy.',
        'Za ciebie nikt nie nauczy się polskiego.',
        'Za ciebie nikt się nie nauczy polskiego.',
        'Za ciebie nikt się polskiego nie nauczy.',
        'Za ciebie nikt polskiego się nie nauczy.',
        'Polskiego nikt nie nauczy się za ciebie.',
        'Polskiego nikt się nie nauczy za ciebie.',
        'Polskiego nikt się za ciebie nie nauczy.',
        'Polskiego nikt za ciebie się nie nauczy.',
        'Polskiego za ciebie nikt się nie nauczy.',
        'Nie nauczy się polskiego za ciebie nikt.',
        'Nie nauczy się za ciebie polskiego nikt.',
      ],
      'tobą polski nauczyć',
      ['Nauczyć się чего? Родительный падеж.', 'Nauczyć się takes the genitive.'],
      [
        'Nauczyć się czego? – polskiego. Za ciebie – вместо тебя. Зато и похвала за этот раздел вся твоя.',
        'Nauczyć się takes the genitive: polskiego. Za ciebie: in your place. Then again, the credit for this unit is all yours too.',
      ]
    ),
  ]
);

export const unit4: Unit = unit({
  id,
  title: bi('Чья очередь?', 'Whose turn is it?'),
  goal: bi(
    'Выясни, чья очередь убирать, и договорись об обмене.',
    'Find out whose turn it is to clean, and arrange a swap.'
  ),
  expressions: {
    'na zmianę': ['na zmianę'],
    'czyja kolej': [
      'czyja kolej',
      'czyja teraz kolej',
      'czyja dziś kolej',
      'czyja dzisiaj kolej',
      'czyja to kolej',
      'czyja jest kolej',
      'czyja jest teraz kolej',
      'moja kolej',
      'twoja kolej',
      'jego kolej',
      'jej kolej',
      'nasza kolej',
      'wasza kolej',
      'ich kolej',
      'pana kolej',
      'pani kolej',
      'swoją kolej',
      'kolej na',
    ],
    'umawialiśmy się, że': [
      'umawialiśmy się że',
      'umawiałyśmy się że',
      'umówiliśmy się że',
      'umówiłyśmy się że',
    ],
    'zamienić się': [
      'zamienić',
      'zamienię',
      'zamienisz',
      'zamieni',
      'zamienimy',
      'zamienicie',
      'zamienią',
      'zamień',
      'zamieńmy',
      'zamieńcie',
      'zamieniłem',
      'zamieniłam',
      'zamieniłeś',
      'zamieniłaś',
      'zamienił',
      'zamieniła',
      'zamieniliśmy',
      'zamieniłyśmy',
      'zamienili',
      'zamieniać',
      'zamieniam',
      'zamieniamy',
    ],
    'za mnie': [
      'za mnie',
      'za ciebie',
      'za niego',
      'za nią',
      'za nas',
      'za was',
      'za nich',
      'za pana',
      'za panią',
      'za wszystkich',
    ],
  },
  lessons: [turns, story, practice, radio, review, final],
  reserve: group(id + 'r', [
    tiles(
      [
        'Давай поменяемся: я останусь дома, а ты пойдёшь в школу.',
        'Let’s swap: I’ll stay at home and you’ll go to school.',
      ],
      [
        'Zamieńmy się: ja zostanę w domu, a ty pójdziesz do szkoły.',
        'Zamieńmy się: ty pójdziesz do szkoły, a ja zostanę w domu.',
        'Zamieńmy się: ty pójdziesz do szkoły, a w domu zostanę ja.',
        'Zamieńmy się: ja zostanę w domu, a do szkoły pójdziesz ty.',
        'Zamieńmy się: w domu zostanę ja, a do szkoły pójdziesz ty.',
        'Zamieńmy się: w domu zostanę ja, a ty pójdziesz do szkoły.',
        'Zamieńmy się: do szkoły pójdziesz ty, a ja zostanę w domu.',
        'Zamieńmy się: do szkoły pójdziesz ty, a w domu zostanę ja.',
        'Zamieńmy się: zostanę w domu, a ty pójdziesz do szkoły.',
      ],
      'zostać szkole iść',
      [
        '«Давай поменяемся» – одно слово на -my и się.',
        '“Let’s swap” is one word ending in -my, plus się.',
      ],
      [
        'Zamieńmy się – давай поменяемся, как spotkajmy się. Мама пока думает над предложением.',
        'Zamieńmy się, “let’s swap”, is built like spotkajmy się. Mum is still considering the offer.',
      ]
    ),
    gap(
      '___ się, że wrócisz przed północą, a jest już druga!',
      ['Zamienialiśmy', 'Umawialiśmy', 'Zmienialiśmy'],
      1,
      ['Уговор, обмен или перемена?', 'An agreement, a swap or a change?'],
      [
        'Umawialiśmy się, że… – это уговор. Zamieniać się – меняться с кем-то, zmieniać się – становиться другим.',
        'Umawialiśmy się, że… is about an agreement. Zamieniać się is to swap, zmieniać się to change.',
      ]
    ),
    translate(
      ['Мы с братом готовим по очереди.', 'My brother and I take turns cooking.'],
      [
        ...[
          'Z bratem',
          'Z moim bratem',
          'My z bratem',
          'Ja z bratem',
          'Ja i brat',
          'Ja i mój brat',
          'Brat i ja',
          'Mój brat i ja',
          'Razem z bratem',
        ].flatMap((we) => [we + ' gotujemy na zmianę', we + ' na zmianę gotujemy']),
        'Gotujemy z bratem na zmianę',
        'Gotujemy na zmianę z bratem',
        'Gotujemy z moim bratem na zmianę',
        'Gotujemy na zmianę z moim bratem',
        'Na zmianę gotujemy z bratem',
        'Gotuję z bratem na zmianę',
        'Gotuję na zmianę z bratem',
        'Gotuję z moim bratem na zmianę',
        'Gotuję na zmianę z moim bratem',
      ],
      [
        '«Мы» спрячется в окончании глагола.',
        'You won’t need a verb for “take turns”, just one for cooking.',
      ],
      [
        'Z bratem gotujemy na zmianę: «мы» уже есть в окончании -my.',
        'Z bratem gotujemy na zmianę. Polish has no verb for “to take turns”, so na zmianę does the job.',
      ]
    ),
    tiles(
      [
        'Робот пылесосит за нас, а мы ходим за ним.',
        'The robot does the vacuuming for us, and we walk behind it.',
      ],
      [
        'Robot odkurza za nas, a my chodzimy za nim.',
        'Robot za nas odkurza, a my chodzimy za nim.',
        'Robot odkurza za nas, a my za nim chodzimy.',
        'Robot za nas odkurza, a my za nim chodzimy.',
        'Robot odkurza za nas, a za nim chodzimy my.',
        'Za nas odkurza robot, a my chodzimy za nim.',
        'Za nas odkurza robot, a my za nim chodzimy.',
      ],
      'nami niego odkurzać',
      [
        'Один раз za – это «вместо», другой раз – «следом».',
        'One za is “in our place”, the other is “behind”.',
      ],
      [
        'Za nas – вместо нас, винительный падеж. Za nim – следом за ним, творительный.',
        'Za nas: in our place, with the accusative. Za nim: behind it, with the instrumental.',
      ]
    ),
    gap(
      'Kartka w urzędzie: „Proszę wziąć numerek i kanapkę i czekać ___ swoją kolej”.',
      ['o', 'do', 'na'],
      2,
      ['Czekać… кого, чего? По-польски с предлогом.', 'Which preposition does czekać take?'],
      [
        'Czekać na + винительный: na swoją kolej, na autobus, na cud.',
        'Czekać takes na and the accusative: na swoją kolej, na autobus, na cud, for a miracle.',
      ]
    ),
    translate(
      ['Подожди, сейчас не твоя очередь!', 'Wait, it’s not your turn now!'],
      ['Poczekaj', 'Zaczekaj', 'Czekaj'].flatMap((wait) =>
        [
          'teraz nie twoja kolej',
          'to nie twoja kolej',
          'nie twoja kolej',
          'teraz to nie twoja kolej',
          'to teraz nie twoja kolej',
          'teraz nie jest twoja kolej',
          'to nie jest twoja kolej',
          'to nie jest teraz twoja kolej',
          'jeszcze nie twoja kolej',
          'to jeszcze nie twoja kolej',
        ].map((turn) => wait + ', ' + turn)
      ),
      ['Вспомни, что говорят за настольной игрой.', 'Think of what people say over a board game.'],
      [
        'Teraz nie twoja kolej. Глагол не нужен: teraz moja kolej, teraz twoja kolej.',
        'Teraz nie twoja kolej. There’s no need for a verb: teraz moja kolej, teraz twoja kolej.',
      ]
    ),
    tiles(
      [
        'Едем на велосипеде по очереди: я с горки, ты в горку.',
        'We take turns on the bike: I ride downhill, you ride uphill.',
      ],
      [
        'Jedziemy rowerem na zmianę',
        'Jedziemy na zmianę rowerem',
        'Rowerem jedziemy na zmianę',
        'Na zmianę jedziemy rowerem',
      ].flatMap((we) =>
        [
          'ja z góry, ty pod górę',
          'ty pod górę, ja z góry',
          'z góry ja, pod górę ty',
          'pod górę ty, z góry ja',
        ].map((who) => we + ': ' + who + '.')
      ),
      'zmiana rower góra',
      [
        'Вниз – родительный падеж, вверх – винительный.',
        'Downhill takes the genitive, uphill the accusative.',
      ],
      [
        'Na zmianę – по очереди. Z góry – вниз, pod górę – вверх. Очень честный уговор.',
        'Na zmianę: by turns. Z góry: downhill. Pod górę: uphill. A perfectly fair deal.',
      ]
    ),
    gap(
      'Mam dyżur w sylwestra. Kto się ze ___ zamieni? Dorzucam ciasto!',
      ['mnie', 'mną', 'mi'],
      1,
      ['Поменяется с кем?', 'Swap with whom?'],
      [
        'Zamienić się z kim? – ze mną, творительный падеж. А вместо меня – za mnie, винительный.',
        'Zamienić się z takes the instrumental: ze mną. “In my place” takes the accusative: za mnie.',
      ]
    ),
    translate(
      ['Мы договаривались, что платишь ты.', 'We agreed that you’d pay.'],
      agreed([
        'ty płacisz',
        'płacisz ty',
        'to ty płacisz',
        'płacisz',
        'ty zapłacisz',
        'zapłacisz ty',
        'to ty zapłacisz',
        'zapłacisz',
      ]),
      [
        'Напомни об уговоре, но никого не обвиняй.',
        'Remind them of the deal without blaming anyone.',
      ],
      [
        'Umawialiśmy się, że ty płacisz. Если договаривались одни женщины – umawiałyśmy się.',
        'Umawialiśmy się, że ty płacisz. If you’re all women, it’s umawiałyśmy się.',
      ]
    ),
    tiles(
      ['Зубы почищены, теперь очередь за сказкой.', 'Teeth brushed. Now it’s the story’s turn.'],
      [
        'Zęby umyte, teraz kolej na bajkę.',
        'Zęby umyte, kolej teraz na bajkę.',
        'Zęby umyte, teraz na bajkę kolej.',
        'Umyte zęby, teraz kolej na bajkę.',
      ],
      'bajka ząb umyć',
      ['Kolej на кого или на что: какой падеж?', 'Which case does kolej na take?'],
      [
        'Kolej na + винительный, и о людях, и о делах: kolej na ciebie, kolej na bajkę.',
        'Kolej na takes the accusative, for people and for things: kolej na ciebie, kolej na bajkę.',
      ]
    ),
    gap(
      'Goście poszli, a deser został. Trudno, zjemy go za ___!',
      ['nich', 'nimi', 'im'],
      0,
      ['Вместо кого?', 'In whose place?'],
      [
        'Za nich – вместо них, винительный падеж. Чего не сделаешь ради гостей!',
        'Za nich: in their place, with the accusative. The things we do for our guests!',
      ]
    ),
    translate(
      ['Поменяемся местами?', 'Shall we swap places?'],
      [
        'Zamienimy się miejscami',
        'Zamieńmy się miejscami',
        'Zamieniamy się miejscami',
        'Może zamienimy się miejscami',
        'Może się zamienimy miejscami',
        'A może zamienimy się miejscami',
        'Może zamieńmy się miejscami',
        'Czy zamienimy się miejscami',
        'Zamienisz się ze mną miejscami',
        'Czy zamienisz się ze mną miejscami',
        'Chcesz się zamienić miejscami',
        'Chcesz zamienić się miejscami',
        'Zamieni się pan ze mną miejscami',
        'Zamieni się pani ze mną miejscami',
        'Możemy się zamienić miejscami',
        'Możemy zamienić się miejscami',
        'Czy możemy się zamienić miejscami',
        'Czy możemy zamienić się miejscami',
      ],
      [
        'Не потеряй в глаголе букву a, а то получится «станем другими».',
        'Mind the a in the verb, or you’ll become different people.',
      ],
      [
        'Zamienimy się miejscami? А zmienimy się – изменимся.',
        'Zamienimy się miejscami? Zmienimy się would be “we’ll change”.',
      ]
    ),
    tiles(
      [
        'Мы договорились, что не покупаем подарки. А что в этой коробке?',
        'We agreed we weren’t buying presents. So what’s in that box?',
      ],
      either(
        [
          'Umówiliśmy się, że nie kupujemy prezentów.',
          'Umówiliśmy się, że prezentów nie kupujemy.',
        ],
        [
          'A co jest w tym pudełku?',
          'A co w tym pudełku jest?',
          'A w tym pudełku co jest?',
          'A co w tym pudełku?',
        ]
      ),
      'prezenty pudełko kupować',
      ['После nie у дополнения другой падеж.', 'The object changes its case after nie.'],
      [
        'Kupujemy prezenty, но nie kupujemy prezentów. Umówiliśmy się, że… – и один обязательно нарушит.',
        'Kupujemy prezenty, but nie kupujemy prezentów. Umówiliśmy się, że…, and there’s always one who breaks the deal.',
      ]
    ),
    translate(
      ['Кто сходит за меня в спортзал?', 'Who’ll go to the gym for me?'],
      [
        'Kto pójdzie za mnie na siłownię',
        'Kto za mnie pójdzie na siłownię',
        'Kto pójdzie na siłownię za mnie',
        'Kto na siłownię pójdzie za mnie',
        'Kto za mnie na siłownię pójdzie',
        'Kto pójdzie za mnie do siłowni',
        'Kto za mnie pójdzie do siłowni',
        'Kto pójdzie do siłowni za mnie',
        'Kto pójdzie zamiast mnie na siłownię',
        'Kto pójdzie na siłownię zamiast mnie',
        'Kto zamiast mnie pójdzie na siłownię',
        'Kto pójdzie zamiast mnie do siłowni',
        'Kto pójdzie do siłowni zamiast mnie',
      ],
      ['Вместо тебя, а не следом за тобой.', 'In your place, not right behind you.'],
      [
        'Kto pójdzie za mnie na siłownię? Можно и zamiast mnie. Мышцы, увы, вырастут не у тебя.',
        'Kto pójdzie za mnie na siłownię? Zamiast mnie works too. The muscles, sadly, won’t be yours.',
      ]
    ),
    sort(
      [
        'W tym namiocie można spać tylko na zmianę.',
        'W tym namiocie spać można tylko na zmianę.',
        'W tym namiocie tylko na zmianę można spać.',
        'W tym namiocie można tylko na zmianę spać.',
        'W tym namiocie można tylko spać na zmianę.',
        'Można spać w tym namiocie tylko na zmianę.',
        'Spać w tym namiocie można tylko na zmianę.',
        'Tylko na zmianę można spać w tym namiocie.',
        'Można w tym namiocie spać tylko na zmianę.',
      ],
      ['Tylko стоит перед тем, что ограничивает.', 'Tylko goes right before what it limits.'],
      [
        'Tylko na zmianę – только по очереди: все сразу не поместятся.',
        'Tylko na zmianę: only by turns. Everyone at once won’t fit.',
      ]
    ),
    sort(
      [
        'ktoś wstanie za mnie',
        'ktoś za mnie wstanie',
        'za mnie ktoś wstanie',
        'za mnie wstanie ktoś',
        'wstanie ktoś za mnie',
        'wstanie za mnie ktoś',
      ].flatMap((plea) => [
        'Niech ' + plea + ', ja jeszcze śpię.',
        'Niech ' + plea + ', ja śpię jeszcze.',
        'Ja jeszcze śpię, niech ' + plea + '.',
      ]),
      ['Начни с niech, это польское «пусть».', 'Start with niech, the “let somebody” word.'],
      [
        'Niech ktoś wstanie – пусть кто-нибудь встанет. Za mnie – вместо меня, и желательно каждый день.',
        'Niech ktoś wstanie: let somebody get up. Za mnie: in my place, ideally every day.',
      ]
    ),
    scene(
      'Kto śpi teraz w łóżku?',
      {
        context: 'Umówiliśmy się, że pies nie śpi z nami w łóżku. Od wczoraj śpimy na podłodze.',
      },
      ['Właściciele psa.', 'Pies.', 'Wszyscy razem.'],
      1,
      ['Куда перебрались хозяева?', 'Where have the owners moved to?'],
      [
        'Уговор соблюдён: собака спит не с ними. Просто кровать досталась ей.',
        'Nobody broke the agreement: the dog doesn’t sleep with them. It just kept the bed.',
      ]
    ),
    scene(
      'Co musi jeszcze zrobić Ania?',
      {
        context:
          'Ania: „Zamieńmy się: ty wynieś śmieci, a ja posprzątam łazienkę”. Tomek: „Dobrze. Łazienkę posprzątałem już rano”.',
      },
      ['Posprzątać łazienkę.', 'Wynieść śmieci.', 'Już nic.'],
      2,
      ['Что Аня отдала и что получила взамен?', 'What did Ania give away, and what did she get?'],
      [
        'Мусор достался Томеку, а Ане – ванная, которая уже чистая. Удачный обмен.',
        'Tomek gets the rubbish, and Ania gets the bathroom, which is already clean. A good swap.',
      ]
    ),
    scene(
      'Co robi dziś Bociana?',
      {
        listen:
          'Halo, tu Bociana! Dziś śpiewam za tenora, bo biedak ma katar. Jutro śpiewam za siebie, a w niedzielę odpoczywam za nas oboje!',
        actor: 'bociana',
      },
      ['Zastępuje chorego kolegę.', 'Śpiewa razem z tenorem.', 'Leczy katar w domu.'],
      0,
      ['Сколько певцов сегодня на сцене?', 'How many singers are on stage today?'],
      [
        'Za tenora – вместо тенора: у него насморк. Zastępować – заменять кого-то.',
        'Za tenora: in the tenor’s place, because he has a cold. Zastępować is to stand in for someone.',
      ]
    ),
    scene(
      'Czego chce pan Rudek?',
      {
        context:
          'Kartka na domofonie: „Szukają Państwo Dzejsona? Proszę nacisnąć pięć. Szukają Państwo mnie? Proszę szukać dalej. Rudek”.',
      },
      [
        'Żeby Dzejson do niego przyszedł.',
        'Żeby ktoś naprawił domofon.',
        'Żeby nikt do niego nie dzwonił.',
      ],
      2,
      ['Номер Джейсона он назвал. А свой?', 'He gives Dzejson’s number. What about his own?'],
      [
        'Proszę szukać dalej – ищите дальше. Своего номера Рудек не назвал, и это не случайно.',
        'Proszę szukać dalej: please keep looking. He hasn’t given his own number, and that’s no accident.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'speaking',
    'karolina',
    ['На общей кухне', 'In a shared kitchen'],
    ['Восемь фраз для тех, кто живёт вместе.', 'Eight phrases for people who share a flat.'],
    [
      say(
        ['Чья сегодня очередь мыть посуду?', 'Whose turn is it to wash up today?'],
        [
          ...[
            'Czyja dziś kolej',
            'Czyja dzisiaj kolej',
            'Czyja kolej dziś',
            'Czyja kolej dzisiaj',
            'Czyja jest dziś kolej',
            'Czyja jest dzisiaj kolej',
            'Dziś czyja kolej',
            'Dzisiaj czyja kolej',
          ].flatMap((whose) =>
            [
              ' zmywać',
              ' pozmywać',
              ' na zmywanie',
              ' zmywać naczynia',
              ' pozmywać naczynia',
              ' myć naczynia',
              ' umyć naczynia',
              ', żeby pozmywać',
            ].map((chore) => whose + chore)
          ),
          'Czyja kolej zmywać dziś',
          'Czyja kolej zmywać dzisiaj',
          'Kto dziś zmywa',
          'Kto dzisiaj zmywa',
          'Kto dziś zmywa naczynia',
          'Kto dzisiaj zmywa naczynia',
          'Kto dziś myje naczynia',
          'Kto dzisiaj myje naczynia',
        ],
        [
          'Слово «посуда» не понадобится: оно уже внутри глагола.',
          'You won’t need a word for dishes, the verb has it built in.',
        ],
        [
          'Czyja dziś kolej zmywać? Можно и myć naczynia.',
          'Czyja dziś kolej zmywać? Myć naczynia works too.',
        ]
      ),
      say(
        ['Сейчас моя очередь.', 'It’s my turn now.'],
        [
          'Teraz moja kolej',
          'Teraz jest moja kolej',
          'To teraz moja kolej',
          'Teraz to moja kolej',
          'To moja kolej',
          'Moja kolej teraz',
          'Moja kolej',
          'Teraz kolej na mnie',
          'Kolej na mnie',
          'Teraz ja',
        ],
        ['Глагол не нужен.', 'You don’t need a verb.'],
        [
          'Teraz moja kolej. Ещё говорят kolej na mnie.',
          'Teraz moja kolej. People also say kolej na mnie.',
        ]
      ),
      say(
        ['Мы убираем по очереди.', 'We take turns cleaning.'],
        ['Sprzątamy na zmianę', 'My sprzątamy na zmianę', 'Na zmianę sprzątamy'],
        [
          'Осторожно: ubierać – это не про уборку.',
          'One verb for cleaning, and two short words for the turns.',
        ],
        [
          'Sprzątamy na zmianę. А ubierać – одевать, наряжать.',
          'Sprzątamy na zmianę. No verb for “take turns” needed.',
        ]
      ),
      say(
        ['Мы договаривались, что ты вынесешь мусор.', 'We agreed that you’d take the rubbish out.'],
        agreed([
          'wyniesiesz śmieci',
          'ty wyniesiesz śmieci',
          'to ty wyniesiesz śmieci',
          'śmieci wyniesiesz ty',
          'wyrzucisz śmieci',
          'ty wyrzucisz śmieci',
          'to ty wyrzucisz śmieci',
          'śmieci wyrzucisz ty',
          'wynosisz śmieci',
          'ty wynosisz śmieci',
          'śmieci wynosisz ty',
          'ty wyrzucasz śmieci',
        ]),
        ['После że – форма «ты» в будущем времени.', 'After że use the “you” form in the future.'],
        [
          'Umawialiśmy się, że wyniesiesz śmieci. Две подруги скажут umawiałyśmy się.',
          'Umawialiśmy się, że wyniesiesz śmieci. Two women would say umawiałyśmy się.',
        ]
      ),
      say(
        ['Поменяешься со мной?', 'Will you swap with me?'],
        [
          'Zamienisz się ze mną',
          'Czy zamienisz się ze mną',
          'Zamienimy się',
          'Może się zamienimy',
          'Zamieniłbyś się ze mną',
          'Zamieniłabyś się ze mną',
          'Chcesz się ze mną zamienić',
          'Chcesz zamienić się ze mną',
          'Możesz się ze mną zamienić',
          'Możesz zamienić się ze mną',
          'Czy możesz się ze mną zamienić',
          'Mógłbyś się ze mną zamienić',
          'Mogłabyś się ze mną zamienić',
          'Mógłbyś zamienić się ze mną',
          'Mogłabyś zamienić się ze mną',
          'Czy mógłbyś się ze mną zamienić',
          'Czy mogłabyś się ze mną zamienić',
          'Zamieni się pan ze mną',
          'Zamieni się pani ze mną',
        ],
        ['Глагол возвратный: не забудь się.', 'The verb is reflexive, so don’t forget się.'],
        [
          'Zamienisz się ze mną? Z kim? – творительный падеж. А zmienisz się, без a, – «изменишься».',
          'Zamienisz się ze mną? Z takes the instrumental: ze mną. Without the a, zmienisz się would be “you’ll change”.',
        ]
      ),
      say(
        ['Завтра я уберу за тебя.', 'I’ll clean in your place tomorrow.'],
        [
          'Jutro posprzątam za ciebie',
          'Jutro za ciebie posprzątam',
          'Posprzątam jutro za ciebie',
          'Posprzątam za ciebie jutro',
          'Jutro ja posprzątam za ciebie',
          'Jutro ja za ciebie posprzątam',
          'Ja jutro posprzątam za ciebie',
          'Jutro to ja posprzątam za ciebie',
          'Jutro posprzątam zamiast ciebie',
          'Jutro ja posprzątam zamiast ciebie',
          'Posprzątam jutro zamiast ciebie',
          'Jutro sprzątam za ciebie',
          'Jutro będę sprzątać za ciebie',
        ],
        ['Один раз и до конца: совершенный вид.', 'One finished job: use the perfective.'],
        [
          'Jutro posprzątam za ciebie. Za ciebie – вместо тебя, dla ciebie – ради тебя.',
          'Jutro posprzątam za ciebie. Za ciebie: in your place. Dla ciebie: for your sake.',
        ]
      ),
      say(
        ['Сегодня я не смогу, может, завтра?', 'I can’t today, maybe tomorrow?'],
        [
          'Dziś nie dam rady',
          'Dzisiaj nie dam rady',
          'Nie dam dziś rady',
          'Nie dam dzisiaj rady',
          'Nie dam rady dziś',
          'Nie dam rady dzisiaj',
          'Dziś nie mogę',
          'Dzisiaj nie mogę',
          'Nie mogę dziś',
          'Nie mogę dzisiaj',
          'Dziś nie będę mógł',
          'Dziś nie będę mogła',
          'Dzisiaj nie będę mógł',
          'Dzisiaj nie będę mogła',
          'Dziś mi nie pasuje',
          'Dzisiaj mi nie pasuje',
        ].flatMap((no) => [no + ', może jutro', no + ', to może jutro', no + ', a może jutro']),
        ['Вспомни выражение со словом rada.', 'Think of the expression with rada.'],
        [
          'Dziś nie dam rady, może jutro? Отказ, а сразу за ним предложение.',
          'Dziś nie dam rady, może jutro? A no with an offer attached.',
        ]
      ),
      say(
        ['Спасибо, что напоминаешь!', 'Thanks for reminding me!'],
        [
          'Dzięki, że mi przypominasz',
          'Dziękuję, że mi przypominasz',
          'Dzięki, że przypominasz',
          'Dziękuję, że przypominasz',
          'Dzięki, że mi o tym przypominasz',
          'Dziękuję, że mi o tym przypominasz',
          'Dzięki, że mi przypomniałeś',
          'Dzięki, że mi przypomniałaś',
          'Dziękuję, że mi przypomniałeś',
          'Dziękuję, że mi przypomniałaś',
          'Dzięki, że przypomniałeś',
          'Dzięki, że przypomniałaś',
          'Dziękuję, że przypomniałeś',
          'Dziękuję, że przypomniałaś',
          'Dzięki za przypomnienie',
          'Dziękuję za przypomnienie',
        ],
        ['Напоминать кому? Дательный падеж.', '“Remind” takes the dative: to me.'],
        [
          'Dzięki, że mi przypominasz! Так и ссоры не будет.',
          'Dzięki, że mi przypominasz! And that’s one row avoided.',
        ]
      ),
    ]
  ),
});

/** Translations that are missing in topic 1 or mean something else here. */
export const words: Words = {
  aha: ['ага', 'I see'],
  babciu: ['бабушка (обращение)', 'Grandma'],
  'bez kłótni': ['без ссоры', 'without a row'],
  biedak: ['бедняга', 'the poor thing'],
  'bierze ślub': ['выходит замуж', 'is getting married'],
  bliźniacy: ['близнецы', 'the twins'],
  bociany: ['Бочаны', 'Bociana'],
  chciałam: ['я хотела', 'I wanted'],
  ciekawie: ['интересно', 'in an interesting way'],
  czarnym: ['чёрном', 'black'],
  czerwona: ['красная', 'red'],
  czterdzieści: ['сорок', 'forty'],
  czyja: ['чья', 'whose'],
  czytać: ['читать', 'read'],
  'deser został': ['десерт остался', 'the dessert is still here'],
  'długo nie wracałeś': ['тебя долго не было', 'you were gone a long time'],
  'do dziecka': ['к ребёнку', 'to see to the baby'],
  'do koleżanki z pracy': ['коллеге', 'to a colleague'],
  'do usłyszenia': ['до новых встреч в эфире', 'until next time'],
  'dobrze, że jesteś': ['хорошо, что ты здесь', 'good thing you’re here'],
  domofon: ['домофон', 'the intercom'],
  domofonie: ['домофоне', 'the intercom'],
  'dopiero przyszła': ['только что пришли', 'have only just come'],
  dorzucam: ['добавлю', 'I’ll throw in'],
  duża: ['большая', 'big'],
  dyżur: ['дежурство', 'duty, a shift'],
  dzejsonem: ['Джейсоном', 'Dzejson'],
  'dzwonisz po pizzę': ['заказываешь пиццу по телефону', 'are you phoning for a pizza'],
  gazety: ['газеты', 'a newspaper'],
  'goście poszli': ['гости ушли', 'the guests have left'],
  gotujesz: ['готовишь', 'you’re cooking'],
  imię: ['имя', 'name'],
  'ja też nie': ['я тоже нет', 'neither do I'],
  jego: ['его', 'his'],
  'jest czwarta': ['сейчас четыре', 'it’s four o’clock'],
  kanapie: ['диване', 'the sofa'],
  kanapkę: ['бутерброд', 'a sandwich'],
  karo: ['Каро…', 'Karo…'],
  karolinie: ['Каролине', 'Karolina'],
  katar: ['насморк', 'a cold'],
  'kiwać głową': ['кивать', 'to nod'],
  'klatce schodowej': ['лестничной клетке', 'stairwell'],
  kolej: ['очередь, черёд', 'turn'],
  kostium: ['костюм', 'costume'],
  kostiumem: ['костюмом', 'the costume'],
  kończy: ['заканчивает', 'end'],
  'kończy nam się czas': ['у нас кончается время', 'we’re running out of time'],
  kwiatami: ['цветами', 'the flowers'],
  kwiaty: ['цветы', 'the flowers'],
  leży: ['лежит', 'is lying'],
  lubimy: ['мы любим', 'we like'],
  lutym: ['феврале', 'February'],
  łazience: ['ванной', 'the bathroom'],
  łazienka: ['ванная', 'a bathroom'],
  łazienki: ['ванную', 'a bathroom'],
  łazienkę: ['ванную', 'the bathroom'],
  mieszka: ['живёт', 'live'],
  mieszkasz: ['живёшь', 'you live'],
  'moją kawę': ['мой кофе', 'my coffee'],
  mojej: ['моей', 'my'],
  mokniemy: ['мокнем', 'we get wet'],
  mop: ['швабру', 'a mop'],
  mopem: ['шваброй', 'a mop'],
  'musi jeszcze zrobić': ['ещё должна сделать', 'still has to do'],
  myć: ['мыть', 'to wash'],
  myje: ['моет', 'washes'],
  myjemy: ['мы моем', 'we wash'],
  'na drugim piętrze': ['на третьем этаже', 'on the second floor'],
  'na dwie osoby': ['на двоих', 'for two people'],
  'na zapas': ['впрок, заранее', 'in advance'],
  'na zmianę': ['по очереди', 'by turns'],
  nacisnąć: ['нажать', 'press'],
  nagle: ['вдруг', 'suddenly'],
  nami: ['нами', 'us'],
  'naprawdę nie trzeba': ['правда не нужно', 'there’s really no need'],
  naszą: ['нашу', 'our'],
  'nic nie słychać': ['ничего не слышно', 'I can’t hear a thing'],
  'nie mam kiedy': ['мне некогда', 'I have no time'],
  'nie można': ['нельзя', 'you can’t'],
  'nie oszukuj': ['не жульничай', 'don’t cheat'],
  niebieski: ['синий', 'blue'],
  numerek: ['талончик', 'a queue ticket'],
  'o co chodzi karolinie': ['чего хочет Каролина', 'what does Karolina want'],
  'o tym': ['об этом', 'about it'],
  obiecałeś: ['ты обещал', 'you promised'],
  'od miesiąca': ['уже месяц', 'for a month'],
  'od ósmej': ['с восьми', 'since eight'],
  'od szóstej rano': ['с шести утра', 'since six in the morning'],
  'od wtorku': ['со вторника', 'since Tuesday'],
  odkurza: ['пылесосит', 'is vacuuming'],
  odkurzać: ['пылесосить', 'vacuuming'],
  one: ['они', 'they'],
  opowiada: ['рассказывает', 'talks'],
  ostatnia: ['последняя', 'the last'],
  'pana kolej': ['ваша очередь', 'your turn'],
  'pani mama': ['ваша мама', 'your mum'],
  państwo: ['вы (вежливо, к нескольким)', 'you (politely, to several people)'],
  parasol: ['зонт', 'umbrella'],
  parteru: ['первого этажа', 'the ground floor'],
  pełny: ['полный', 'full'],
  pije: ['пьёт', 'is drinking'],
  pływają: ['плавают', 'are floating'],
  'po nich nie chodzić': ['по ней не ходить', 'not to walk on them'],
  podlałam: ['я полила', 'I’ve watered'],
  podłodze: ['полу', 'the floor'],
  porozmawiamy: ['поговорим', 'we’ll talk'],
  posprząta: ['уберёт', 'will clean'],
  posprzątać: ['убрать', 'clean'],
  posprzątałam: ['я убрала', 'I’ve cleaned'],
  posprzątałem: ['я убрал', 'I cleaned'],
  posprzątam: ['уберу', 'I’ll clean'],
  posprzątamy: ['уберём', 'we’ll clean'],
  powiedzieć: ['сказать', 'to tell'],
  pójdziesz: ['пойдёшь', 'will you go'],
  prać: ['стирать', 'washing clothes'],
  pralce: ['стиральной машине', 'the washing machine'],
  prania: ['белья', 'of laundry'],
  pranie: ['бельё', 'the laundry'],
  profesora: ['профессора', 'the professor'],
  program: ['программу', 'the programme'],
  'przed północą': ['до полуночи', 'before midnight'],
  przeczytaj: ['прочитай', 'read it'],
  'przegląd prasy': ['обзор прессы', 'a look at the papers'],
  'przez tydzień': ['целую неделю', 'for a week'],
  przychodzi: ['приходит', 'is coming'],
  przypomnieć: ['напомнить', 'remind'],
  pusta: ['пустая', 'empty'],
  pyszny: ['очень вкусный', 'delicious'],
  ręce: ['руки', 'hands'],
  ręcznie: ['вручную', 'by hand'],
  'rzucałaś kostką': ['ты бросала кубик', 'you’ve rolled the dice'],
  sami: ['сами', 'ourselves'],
  schody: ['лестницу', 'the stairs'],
  'są piękne': ['она прекрасна', 'they’re beautiful'],
  'siedem razy': ['семь раз', 'seven times'],
  'siedzi w domu': ['сидит дома', 'is staying at home'],
  siedzieć: ['сидеть', 'sit'],
  'się zamieniłem': ['я поменялся', 'I’ve swapped'],
  'się zepsuła': ['сломалась', 'has broken'],
  'się zmienisz': ['изменишься', 'you’d change'],
  słyszałem: ['я слышал', 'I heard'],
  sprzątamy: ['мы убираем', 'we clean'],
  sprzątasz: ['убираешь', 'are cleaning'],
  'swoich drzwi': ['своей двери', 'their own door'],
  swoją: ['свою', 'your'],
  swoje: ['своё', 'my own'],
  'szkoda schodów': ['жалко лестницу', 'it would be a shame to spoil the stairs'],
  'szukać dalej': ['искать дальше', 'keep looking'],
  'szukają państwo': ['вы ищете', 'are you looking for'],
  śpimy: ['мы спим', 'we’ve been sleeping'],
  świetny: ['отличная', 'brilliant'],
  'tablicę ogłoszeń': ['доску объявлений', 'the notice board'],
  tej: ['этой', 'this'],
  'temat dnia': ['тема дня', 'the topic of the day'],
  'to ja': ['это я', 'is me'],
  'to jak pan wychodzi': ['как же вы выходите', 'then how do you get'],
  'to nie były śmieci': ['это был не мусор', 'wasn’t that rubbish'],
  'to nie zupa': ['это не суп', 'isn’t soup'],
  'to szarlotka': ['это Шарлотка', 'is Szarlotka'],
  'to ty': ['это ты', 'is you'],
  tomek: ['Томек', 'Tomek'],
  twoją: ['твоё', 'your'],
  'tylko dlaczego': ['только почему', 'but why'],
  ugotować: ['сварить', 'cook'],
  'umowa to umowa': ['уговор есть уговор', 'a deal’s a deal'],
  'umówiliśmy się': ['мы договорились', 'we agreed'],
  umyje: ['вымоет', 'will wash'],
  umyłem: ['я вымыл', 'I’ve washed'],
  uśmiech: ['улыбку', 'a smile'],
  'w kuchni': ['на кухне', 'in the kitchen'],
  'w przychodni': ['в поликлинике', 'at the clinic'],
  'w sylwestra': ['в новогоднюю ночь', 'on New Year’s Eve'],
  'w urzędzie': ['в госучреждении', 'in a government office'],
  'według grafiku': ['по графику', 'according to the rota'],
  weźmiesz: ['возьмёшь', 'you’ll take'],
  wiadro: ['ведро', 'the bucket'],
  wierzy: ['верит', 'believe'],
  woła: ['зовёт', 'is calling'],
  worku: ['мешке', 'bag'],
  wrócisz: ['вернёшься', 'you’d be back'],
  wstajemy: ['мы встаём', 'we get up'],
  wstałam: ['встала', 'got up'],
  wynieś: ['вынеси', 'take out'],
  wyniosłam: ['я вынесла', 'I’ve taken out'],
  wziąć: ['взять', 'take'],
  'za ciebie': ['за тебя, вместо тебя', 'for you, in your place'],
  'za mnie': ['за меня, вместо меня', 'for me, in my place'],
  'za nas oboje': ['за нас обоих', 'for both of us'],
  'za pana': ['за вас, вместо вас', 'for you, in your place'],
  'za siebie': ['за себя', 'for myself'],
  'za tenora': ['за тенора, вместо тенора', 'for the tenor, in his place'],
  'za trzy minuty': ['через три минуты', 'in three minutes'],
  'za wszystkich': ['за всех, вместо всех', 'for everyone'],
  zabrał: ['забрал', 'took'],
  'zacznie się': ['начнётся', 'will start'],
  zaczniesz: ['начнёшь', 'you’d start'],
  zadzwonił: ['зазвонил', 'rang'],
  zamieni: ['поменяется', 'will swap'],
  'zamienili się': ['поменялись', 'swapped'],
  'zamienisz się': ['поменяешься', 'will you swap'],
  'zamieniłam się': ['я поменялась', 'I’ve swapped'],
  'zamieniłaś się': ['ты поменялась', 'you swapped'],
  'zamieniłem się': ['я поменялся', 'I’ve swapped'],
  'zamieńmy się': ['давай поменяемся', 'let’s swap'],
  zapiszę: ['запишу', 'I’ll write that down'],
  zjadłam: ['я съела', 'I ate'],
  zlew: ['раковина', 'the sink'],
  zmywarka: ['посудомойка', 'the dishwasher'],
  'zrobiłem jej fryzurę': ['я сделал ей причёску', 'I did her hair'],
  zupę: ['суп', 'soup'],
  żart: ['шутка', 'the joke'],
  żartować: ['шутить', 'to joke'],
  'że śpi': ['что спит', 'that he’s asleep'],
  żółty: ['жёлтый', 'yellow'],
};
