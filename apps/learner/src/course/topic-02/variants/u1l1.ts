import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, tiles, type Draft } from '../../author.ts';

const sentence = (text: string) => text[0].toLocaleUpperCase('pl') + text.slice(1);

/** Both halves have their natural orders, any two of them go together, and either may come first. */
const halves = (first: string[], second: string[], end = '.') => [
  ...first.flatMap((a) => second.map((b) => sentence(a + ', ' + b + end))),
  ...second.flatMap((b) => first.map((a) => sentence(b + ', ' + a + end))),
];

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Zanim: what comes first
  [
    easier(
      meaning(
        'Co trzeba zrobić najpierw?',
        {
          lines: [
            ['dzejson', 'Boli mnie oko, kiedy piję herbatę!'],
            ['teodor', 'Zanim się napijesz, wyjmij łyżeczkę.'],
          ],
        },
        'zanim',
        ['Napić się herbaty.', 'Zamknąć oko.', 'Wyjąć łyżeczkę.'],
        2,
        ['Почему у Джейсона болит глаз?', 'Why does Dzejson’s eye hurt?'],
        [
          'Zanim się napijesz – «прежде чем пить». Сначала ложечка, потом чай. Окулист может подождать.',
          'Zanim się napijesz is “before you drink”. Spoon out first, tea second. The eye doctor can wait.',
        ]
      )
    ),
    meaning(
      'Co syn pana Rudka powiedział wcześniej niż „mama”?',
      {
        lines: [
          ['karolina', 'U nas pierwszym słowem było „tata”. A u pana?'],
          ['rudek', 'Nasz syn powiedział „nie”, zanim powiedział „mama”. Zostało mu to do dziś.'],
        ],
      },
      'zanim',
      ['„Nie”.', '„Tak”.', '„Tata”.'],
      0,
      [
        'Каролина и Рудек говорят о разных детях. Вслушайся в слова Рудека перед zanim.',
        'Karolina and Rudek are talking about different children. Listen to what Rudek says before zanim.',
      ],
      [
        'Сын Рудека сказал «нет», zanim powiedział „mama”, то есть раньше, чем сказал «мама». А «папа» прозвучало в истории Каролины.',
        'Rudek’s son said “no” zanim powiedział „mama”, before he said “mama”. It was Karolina who mentioned “daddy”.',
      ]
    ),
    harder(
      meaning(
        'Gdzie trzeba skręcić?',
        {
          lines: [
            ['dzejson', 'Panie Rudku, mam skręcić dopiero za rondem?'],
            [
              'rudek',
              'Proszę jechać prosto. Zanim dojedzie pan do ronda, proszę skręcić w lewo. Rondo jest ładne, ale ja tam nie mieszkam.',
            ],
          ],
        },
        'zanim',
        ['Na rondzie.', 'Przed rondem.', 'Za rondem.'],
        1,
        ['До какого места ехать прямо?', 'How far should the driver go straight on?'],
        [
          'Zanim dojedzie pan do ronda – «не доезжая до кольца», то есть przed rondem. Кто доехал до кольца, дом Рудека уже проехал.',
          'Zanim dojedzie pan do ronda: before you get to the roundabout, so przed rondem. If you’ve reached it, you’ve missed Rudek’s house.',
        ]
      )
    ),
  ],
  // 2. Zanim takes a verb that shows who
  [
    easier(
      tiles(
        ['Помой грушу, прежде чем её съесть.', 'Wash the pear before you eat it.'],
        [
          'Umyj gruszkę, zanim ją zjesz.',
          'Umyj gruszkę, zanim zjesz ją.',
          'Umyj gruszkę, zanim zjesz.',
          'Gruszkę umyj, zanim ją zjesz.',
          'Gruszkę umyj, zanim zjesz.',
          'Zanim zjesz gruszkę, umyj ją.',
          'Zanim gruszkę zjesz, umyj ją.',
          'Zanim ją zjesz, umyj gruszkę.',
          'Zanim zjesz, umyj gruszkę.',
          'Umyj ją, zanim zjesz gruszkę.',
        ],
        'przed zjeść jej',
        ['Кто съест грушу? По глаголу это видно.', 'Is there a noun or a verb after “before”?'],
        [
          'После zanim инфинитива не бывает: zanim ją zjesz. И сначала постучи: вдруг внутри уже кто-то живёт.',
          'Przed goes with a noun, zanim with a verb: zanim ją zjesz. And do knock first. Somebody may already be living in there.',
        ]
      )
    ),
    tiles(
      [
        'Спроси кота, прежде чем садиться в его кресло.',
        'Ask the cat before you sit down in his armchair.',
      ],
      halves(
        ['zapytaj kota', 'kota zapytaj'],
        ['zanim usiądziesz w jego fotelu', 'zanim w jego fotelu usiądziesz']
      ),
      'usiąść fotel kot',
      [
        'По-русски садятся куда, а по-польски – где.',
        'In Polish it matters where you end up, not where you’re heading.',
      ],
      [
        'Usiąść gdzie? – w fotelu, предложный падеж, хотя по-русски «в кресло». Если кот промолчал, ответ – нет.',
        'Usiąść takes the locative: w fotelu. If the cat says nothing, the answer is no.',
      ]
    ),
    harder(
      tiles(
        [
          'Врач сказал, что больно не будет, и вышел раньше, чем я успел спросить: «Кому?»',
          'The doctor said it wouldn’t hurt and left before I had time to ask: “Hurt who?”',
        ],
        [
          'Lekarz powiedział, że nie będzie bolało, i wyszedł, zanim zdążyłem zapytać: kogo?',
          'Lekarz powiedział, że bolało nie będzie, i wyszedł, zanim zdążyłem zapytać: kogo?',
          'Powiedział lekarz, że nie będzie bolało, i wyszedł, zanim zdążyłem zapytać: kogo?',
          'Lekarz powiedział, że nie będzie bolało, i zanim zdążyłem zapytać kogo, wyszedł.',
          'Nie będzie bolało, powiedział lekarz i wyszedł, zanim zdążyłem zapytać: kogo?',
        ],
        'komu zdążyć wychodził',
        [
          'Больно кому? По-польски здесь другой падеж.',
          'With boleć, the one who suffers isn’t in the dative.',
        ],
        [
          'Boli kogo? – винительный падеж, а по-русски «больно кому». Zanim zdążyłem – «раньше, чем успел». Врач, кстати, не соврал: ему больно не было.',
          'Boleć takes the accusative: kogo? Zanim zdążyłem is “before I had time to”. And to be fair, it didn’t hurt the doctor at all.',
        ]
      )
    ),
  ],
  // 3. The verb after zanim: once, and by somebody
  [
    easier(
      gap(
        'Spotkanie potrwa jeszcze godzinę. Wyłącz kamerę, zanim ___!',
        ['ziewniesz', 'ziewnąć', 'ziewanie'],
        0,
        ['Кто вот-вот зевнёт?', 'Who’s about to yawn?'],
        [
          'Глагол после zanim показывает, кто: zanim ziewniesz. Инфинитив и существительное не подходят. Из всей встречи коллеги запомнят именно зевок.',
          'After zanim the verb shows who: zanim ziewniesz, “before you yawn”. An infinitive or a noun won’t do. And a yawn is all they’d remember of the meeting.',
        ]
      )
    ),
    gap(
      'Jutro bierzesz ślub? Zanim ___ „tak”, zapytaj, kto będzie gotował.',
      ['mówisz', 'powiesz', 'powiedzieć'],
      1,
      [
        'Сколько раз на собственной свадьбе говорят «да»?',
        'How many times do you say “I do” at your own wedding?',
      ],
      [
        '«Да» говорят один раз, поэтому совершенный вид: zanim powiesz. А спросить лучше сегодня: потом готовит тот, кто первым проголодался.',
        'You’ll only say it once, so it’s the perfective: zanim powiesz. And do ask today. After the wedding, whoever gets hungry first does the cooking.',
      ]
    ),
    harder(
      gap(
        'Sprzedaliśmy starą kanapę, zanim ___, że dziadek trzymał w niej oszczędności.',
        ['dowiemy się', 'dowiadywaliśmy się', 'dowiedzieliśmy się'],
        2,
        ['Диван уже уехал, и тайна уже раскрыта.', 'The sofa’s gone, and the secret’s out.'],
        [
          'Всё уже случилось, и узнали они один раз: прошедшее время, совершенный вид. Где-то стоит самый дорогой диван в городе.',
          'It’s all over, and they found out once, so it’s the perfective past: dowiedzieliśmy się. Somebody in town now owns a very expensive sofa.',
        ]
      )
    ),
  ],
  // 4. Na wszelki wypadek: just in case
  [
    easier(
      meaning(
        'Po co mówić to psu?',
        { context: 'Zawsze mówię psu, o której wrócę. Na wszelki wypadek.' },
        'na wszelki wypadek',
        ['Bo miał dziś wypadek.', 'Bo może coś rozumie.', 'Bo też wychodzi z domu.'],
        1,
        [
          'Собака не ответит. Зачем тогда говорить?',
          'The dog isn’t going to answer. So why bother?',
        ],
        [
          'Na wszelki wypadek – «на всякий случай»: вдруг она понимает. А просто wypadek – несчастный случай. Например, с тапками, если опоздать.',
          'Na wszelki wypadek is “just in case”: maybe he does understand. A plain wypadek is an accident, the kind your slippers have when you’re late.',
        ]
      )
    ),
    meaning(
      'Po co jej to zdanie?',
      { context: 'Na wszelki wypadek nauczyłam się mówić „to nie ja” w pięciu językach.' },
      'na wszelki wypadek',
      ['Miała wypadek za granicą.', 'Pracuje jako tłumaczka.', 'Kiedyś może się przydać.'],
      2,
      ['Когда люди говорят «это не я»?', 'When do people say “it wasn’t me”?'],
      [
        'Na wszelki wypadek – «на всякий случай»: вдруг где-нибудь что-нибудь разобьётся. Аварии за границей не было. Честное слово.',
        'Na wszelki wypadek is “just in case”: something might get broken somewhere. There hasn’t been any accident abroad. Honestly.',
      ]
    ),
    harder(
      meaning(
        'Czego spodziewa się profesor?',
        {
          listen:
            'Idę do urzędu tylko po jeden podpis. Na wszelki wypadek biorę kolację, śniadanie i szczoteczkę do zębów. Nikomu nie będę przeszkadzać.',
          actor: 'professor',
        },
        'na wszelki wypadek',
        ['Bardzo długiego czekania.', 'Zaproszenia na kolację.', 'Wypadku po drodze.'],
        0,
        ['Зачем там зубная щётка?', 'Why would he need a toothbrush there?'],
        [
          'Ужин, завтрак и щётка na wszelki wypadek: к утру могут и не управиться. Но профессор оптимист: обед он не взял.',
          'Dinner, breakfast and a toothbrush, na wszelki wypadek: he may still be waiting in the morning. An optimist, though. He hasn’t packed lunch.',
        ]
      )
    ),
  ],
  // 5. Zakręcić and odkręcić
  [
    easier(
      tiles(
        [
          'Сын открутил кукле голову и плачет.',
          'Our son’s unscrewed the doll’s head, and he’s crying.',
        ],
        [
          'Syn odkręcił lalce głowę i płacze.',
          'Syn odkręcił głowę lalce i płacze.',
          'Syn lalce odkręcił głowę i płacze.',
          'Syn lalce głowę odkręcił i płacze.',
          'Syn głowę odkręcił lalce i płacze.',
          'Syn głowę lalce odkręcił i płacze.',
          'Lalce syn odkręcił głowę i płacze.',
          'Odkręcił syn lalce głowę i płacze.',
        ],
        'zakręcił głowa lalkę',
        ['Od- или za-? И кому не повезло?', 'Od- or za-? And who did he do it to?'],
        [
          'Od- снимает: крышку, колесо, а тут и голову. У кого? – lalce, дательный падеж. Голова укатилась под диван, отсюда и слёзы.',
          'Od- takes things off: a lid, a wheel, a head. Polish says he did it “to the doll”, lalce. The head’s rolled under the sofa, hence the tears.',
        ]
      )
    ),
    tiles(
      [
        'Прежде чем откручивать этот винт, проверь, что на нём висит.',
        'Before you undo that screw, check what’s hanging on it.',
      ],
      halves(
        ['zanim odkręcisz tę śrubę', 'zanim tę śrubę odkręcisz'],
        ['sprawdź, co na niej wisi', 'sprawdź, co wisi na niej']
      ),
      'odkręcić zakręcisz nią',
      ['Od- или za-? И у кого в руках отвёртка?', 'Od- or za-? And who’s holding the screwdriver?'],
      [
        'Od- откручивает, za- закручивает, а кто это делает, видно по глаголу после zanim: odkręcisz. На винте могла держаться полка, люстра или весь план на выходные.',
        'Od- undoes, za- does up, and the verb after zanim shows who: odkręcisz. That screw could be holding a shelf, a chandelier or all your plans for the weekend.',
      ]
    ),
    harder(
      tiles(
        [
          'Выключи воду, прежде чем звонить маме, а то вы опять заболтаетесь на час.',
          'Turn the water off before you ring your mum, because you two will end up chatting for an hour again.',
        ],
        [
          'bo znowu się zagadacie na godzinę',
          'bo znowu zagadacie się na godzinę',
          'bo się znowu zagadacie na godzinę',
          'bo się zagadacie znowu na godzinę',
          'bo zagadacie się znowu na godzinę',
          'bo znowu się na godzinę zagadacie',
          'bo się znowu na godzinę zagadacie',
          'bo znowu na godzinę się zagadacie',
        ].flatMap((reason) =>
          halves(
            ['zakręć wodę', 'wodę zakręć'],
            ['zanim zadzwonisz do mamy', 'zanim do mamy zadzwonisz'],
            ', ' + reason + '.'
          )
        ),
        'zadzwonić mamie godzina',
        [
          'По-русски звонят кому. А по-польски?',
          'In Polish you ring “to” somebody. And who does the ringing?',
        ],
        [
          'Zadzwonić do kogo? – do mamy, родительный падеж. Zagadać się – «заболтаться». За час мама узнает все новости, а соседи снизу – одну.',
          'You ring do mamy, with do and the genitive. Zagadać się is to get carried away talking. After an hour your mum has all your news, and the people downstairs have some of their own.',
        ]
      )
    ),
  ],
  // 6. Zanim with a verb, przed with a noun, and what happened since
  [
    easier(
      gap(
        'Zdejmij kask, ___ wejdziesz do banku!',
        ['przed', 'zanim', 'po'],
        1,
        [
          'Что стоит после пропуска: существительное или глагол?',
          'What comes right after the gap, a noun or a verb?',
        ],
        [
          'Przed стоит перед существительным: przed wejściem. Перед глаголом – zanim: zanim wejdziesz. Да и кассирам так спокойнее.',
          'Przed goes with a noun, przed wejściem, and zanim with a verb, zanim wejdziesz. The cashiers will be so relieved.',
        ]
      )
    ),
    gap(
      'Wyprałem żonie kurtkę, ___ wyjęła z niej bilety do opery. Bilety są teraz bardzo czyste.',
      ['kiedy', 'przed', 'zanim'],
      2,
      ['Почему билеты такие чистые?', 'Why are the tickets so clean?'],
      [
        'Билеты постирались вместе с курткой: zanim wyjęła – «прежде чем достала». С kiedy они бы уцелели, а przed требует существительного. Какая жалость, придётся смотреть футбол.',
        'The tickets were in the wash too: zanim wyjęła, before she’d taken them out. With kiedy they’d have survived, and przed needs a noun. What a shame. Football it is, then.',
      ]
    ),
    harder(
      gap(
        '___ ciocia odkryła emotki, pisała do nas długie listy. Teraz dostajemy trzy serduszka i kaktus.',
        ['Zanim', 'Odkąd', 'Dopóki'],
        0,
        [
          'Длинные письма были до смайликов или после?',
          'Did the long letters come before the emojis or after them?',
        ],
        [
          'Zanim – «до того как», odkąd – «с тех пор как». Dopóki подошло бы только с nie: dopóki nie odkryła emotek. Что значит кактус, не знает никто.',
          'Zanim is “before”, odkąd is “ever since”. Dopóki would only work with nie: dopóki nie odkryła emotek. Nobody knows what the cactus means.',
        ]
      )
    ),
  ],
  // 7. Cieknie: it leaks, it runs
  [
    easier(
      meaning(
        'Jaki problem mają rybki?',
        {
          lines: [
            ['szarlotka', 'Panie Rudku, akwarium cieknie!'],
            ['rudek', 'Wiem. Rybki też.'],
          ],
        },
        'cieknie',
        ['Mają za małe akwarium.', 'Boją się pana Rudka.', 'Mają coraz mniej wody.'],
        2,
        [
          'Рыбки уже всё поняли. А что с аквариумом?',
          'The fish have worked it out. What’s wrong with the tank?',
        ],
        [
          'Cieknie – «течёт, протекает»: кран, крыша, аквариум. Воды всё меньше, а кот смотрит всё внимательнее.',
          'Cieknie is “it’s leaking”: a tap, a roof, a fish tank. There’s less and less water, and the cat is more and more interested.',
        ]
      )
    ),
    meaning(
      'Co się dzieje w biurze?',
      { context: 'W biurze cieknie dach. Dyrektor mówi, że to burza mózgów.' },
      'cieknie',
      ['Nikt nie ma pomysłów.', 'Do środka wpada deszcz.', 'Wszyscy się kłócą.'],
      1,
      ['Директор шутит. А что с крышей?', 'The director’s joking. What’s the roof doing?'],
      [
        'Cieknie dach – «течёт крыша», причём буквально. Burza mózgów – «мозговой штурм», дословно «буря мозгов». С дождём она наконец-то настоящая.',
        'Cieknie dach: the roof’s leaking. Burza mózgów is a brainstorm, literally “a storm of brains”, and this one finally comes with rain.',
      ]
    ),
    harder(
      meaning(
        'Dlaczego pan Rudek naprawdę idzie do sąsiadki?',
        {
          listen:
            'Sąsiadka z góry piecze sernik. Od godziny cieknie mi ślinka. Pójdę do niej. Sprawdzić, czy nie cieknie kran.',
          actor: 'rudek',
        },
        'cieknie mi ślinka',
        ['Ma ochotę na sernik.', 'Chce naprawić jej kran.', 'Potrzebuje chusteczki.'],
        0,
        [
          'Что началось час назад, ещё до всяких кранов?',
          'What started an hour ago, before he thought of any tap?',
        ],
        [
          'Cieknie mi ślinka – «слюнки текут». Кран – только повод зайти. Вилку Рудек возьмёт с собой. Na wszelki wypadek.',
          'Cieknie mi ślinka: “my mouth’s watering”. The tap is only an excuse. He’s taking his own fork. Na wszelki wypadek.',
        ]
      )
    ),
  ],
  // 8. Zalać: what gets flooded, and with what
  [
    easier(
      tiles(
        ['Море затопило наш замок из песка!', 'The sea’s flooded our sandcastle!'],
        [
          'Morze zalało nasz zamek z piasku!',
          'Morze nasz zamek z piasku zalało!',
          'Nasz zamek z piasku zalało morze!',
          'Nasz zamek z piasku morze zalało!',
          'Zalało morze nasz zamek z piasku!',
          'Zalało nasz zamek z piasku morze!',
        ],
        'zalała naszego piasek',
        ['Morze – «оно». А замок из чего?', 'Morze ends in -e. Which ending does the verb need?'],
        [
          'Morze – средний род, поэтому zalało. Замок из чего? – z piasku. Строили три часа, волна справилась за секунду.',
          'Morze is neuter, so it’s zalało, and the castle is z piasku, “out of sand”. Three hours to build, one second to flood.',
        ]
      )
    ),
    tiles(
      [
        'Я всегда нюхаю молоко, прежде чем залить им хлопья.',
        'I always smell the milk before I pour it on my cereal.',
      ],
      [
        ...halves(
          [
            'zawsze wącham mleko',
            'mleko zawsze wącham',
            'wącham zawsze mleko',
            'zawsze mleko wącham',
          ],
          [
            'zanim zaleję nim płatki',
            'zanim nim zaleję płatki',
            'zanim płatki nim zaleję',
            'zanim nim płatki zaleję',
            'zanim zaleję płatki',
            'zanim płatki zaleję',
            // In books „nim” also means „zanim”.
            'nim zaleję płatki',
            'nim płatki zaleję',
          ]
        ),
        'Zawsze, zanim zaleję nim płatki, wącham mleko.',
        'Zawsze, zanim nim zaleję płatki, wącham mleko.',
        'Zawsze, zanim zaleję płatki, wącham mleko.',
      ],
      'zalać niego płatków',
      ['Залить что? Винительный падеж. А чем?', 'In Polish you “flood” the cereal with the milk.'],
      [
        'Привычка привычкой, а после zanim – совершенный вид: zaleję. Залить чем? – mlekiem, а чтобы не повторяться – nim. Если молоко пахнет приключениями, хлопья ещё можно спасти.',
        'It’s a habit, but zanim still takes the perfective: zaleję. With what? Mlekiem, the instrumental, or nim for short. If it smells of adventure, you can still save the cereal.',
      ]
    ),
    harder(
      tiles(
        [
          'Я залил борщом белую скатерть будущей тёщи ещё до того, как представился.',
          'I spilled beetroot soup on my future mother-in-law’s white tablecloth before I’d even introduced myself.',
        ],
        halves(
          [
            'zalałem barszczem biały obrus przyszłej teściowej',
            'zalałem biały obrus przyszłej teściowej barszczem',
            'zalałem przyszłej teściowej biały obrus barszczem',
            'zalałem przyszłej teściowej barszczem biały obrus',
            'zalałem barszczem przyszłej teściowej biały obrus',
            'barszczem zalałem biały obrus przyszłej teściowej',
            'barszczem zalałem przyszłej teściowej biały obrus',
            'biały obrus przyszłej teściowej zalałem barszczem',
            'przyszłej teściowej zalałem biały obrus barszczem',
            'przyszłej teściowej zalałem barszczem biały obrus',
          ],
          [
            'jeszcze zanim się przedstawiłem',
            'jeszcze zanim przedstawiłem się',
            'zanim jeszcze się przedstawiłem',
            'zanim się jeszcze przedstawiłem',
            'zanim się przedstawiłem',
          ]
        ),
        'barszcz zalała przedstawić',
        [
          'Залить чем? И кто представился? Глагол это покажет.',
          'Flooded with what? The instrumental. And the last verb has to say “I”.',
        ],
        [
          'Zalać co czym: obrus – barszczem. Jeszcze zanim – «ещё до того, как». Представляться уже не обязательно: такого жениха и так не забудут.',
          'Zalać co czym: obrus, the tablecloth, barszczem, with the soup. Jeszcze zanim is “even before”. No need to introduce himself now. They’ll never forget him.',
        ]
      )
    ),
  ],
  // 9. No nie after zanim
  [
    easier(
      gap(
        'Zamknij okno, zanim ___ komary!',
        ['nie wlecą', 'wlecieć', 'wlecą'],
        2,
        [
          'Они уже у окна. Влетят или нет?',
          'They’re already at the window. Will they come in or not?',
        ],
        [
          '«Пока не налетели комары» – zanim wlecą komary, без nie. Стучаться они не умеют, а на ужин остаются всегда.',
          'After zanim there’s no nie and no infinitive: zanim wlecą komary. Mosquitoes never knock, and they always stay for dinner.',
        ]
      )
    ),
    gap(
      'Szef dał mi podwyżkę! Uciekam, zanim ___ zdanie.',
      ['nie zmieni', 'zmieni', 'zmienia'],
      1,
      [
        'Передумать он может в любую минуту. Одного раза хватит.',
        'It could happen any minute, and it only takes a second.',
      ],
      [
        '«Пока не передумал» – zanim zmieni zdanie, без nie. И вид совершенный: передумать – дело одной секунды. Поблагодарить начальника можно и с лестницы.',
        'Zmienić zdanie is to change your mind. English says “before he changes”, but zanim wants the perfective, zmieni, and no nie. You can always thank him from the stairs.',
      ]
    ),
    harder(
      gap(
        'Wyszliśmy z imprezy, zanim ___ poprosił nas o pomoc w sprzątaniu.',
        ['ktokolwiek', 'nikt', 'kogokolwiek'],
        0,
        [
          'Есть ли в предложении nie? И кто должен был попросить?',
          'Is there a nie anywhere? And who would have done the asking?',
        ],
        [
          'Nikt живёт только вместе с nie, а zanim обходится без него. Поэтому «пока никто не попросил» – zanim ktokolwiek poprosił. Мудрый гость уходит за минуту до швабры.',
          '“Anyone” is ktokolwiek here. Nikt can’t live without nie, and zanim doesn’t bring one. A wise guest leaves a minute before the mop comes out.',
        ]
      )
    ),
  ],
  // 10. Zanim in all kinds of sentences
  [
    easier(
      tiles(
        ['Дай мне поесть, прежде чем я кого-нибудь укушу!', 'Feed me before I bite someone!'],
        halves(
          ['daj mi jeść', 'jeść mi daj', 'daj jeść'],
          ['zanim kogoś ugryzę', 'zanim ugryzę kogoś'],
          '!'
        ),
        'ktoś ugryźć nikogo',
        ['Укусить кого? Винительный падеж.', 'Ktoś does the biting. Who gets bitten?'],
        [
          'Ktoś – «кто-то», kogoś – «кого-то». Daj mi jeść – «дай мне поесть». Один бутерброд, и все целы.',
          'Ktoś is the one who bites, kogoś is the one who gets bitten. Daj mi jeść: “give me something to eat”. One sandwich, and nobody gets hurt.',
        ]
      )
    ),
    tiles(
      [
        'Прежде чем просить её руки, выучи её фамилию.',
        'Before you ask for her hand, learn her surname.',
      ],
      [
        ...halves(
          [
            'zanim poprosisz ją o rękę',
            'zanim ją poprosisz o rękę',
            'zanim o rękę ją poprosisz',
            'zanim poprosisz o rękę',
          ],
          ['naucz się jej nazwiska', 'jej nazwiska się naucz', 'jej nazwiska naucz się']
        ),
        // There is one „jej” only, and it may stand beside the hand as well.
        ...halves(
          ['zanim poprosisz o jej rękę', 'zanim o jej rękę poprosisz'],
          ['naucz się nazwiska', 'nazwiska się naucz']
        ),
      ],
      'poprosić ręka nazwisko',
      ['Nauczyć się чего? Родительный падеж.', 'Nauczyć się takes the genitive.'],
      [
        'Poprosić kogo o co: ją o rękę. Nauczyć się czego: nazwiska. Её фамилия – Szczebrzeszyńska, так что начинай сегодня.',
        'You ask somebody for something, ją o rękę, but nauczyć się takes the genitive: nazwiska. Hers is Szczebrzeszyńska, so start today.',
      ]
    ),
    harder(
      tiles(
        [
          'Пока мы зажгли последнюю свечку на торте профессора, первая уже давно погасла.',
          'By the time we’d lit the last candle on the professor’s cake, the first had long gone out.',
        ],
        halves(
          [
            'zanim zapaliliśmy ostatnią świeczkę na torcie profesora',
            'zanim zapaliliśmy na torcie profesora ostatnią świeczkę',
            'zanim na torcie profesora zapaliliśmy ostatnią świeczkę',
            'zanim ostatnią świeczkę zapaliliśmy na torcie profesora',
            'zanim ostatnią świeczkę na torcie profesora zapaliliśmy',
          ],
          [
            'pierwsza już dawno zgasła',
            'pierwsza dawno już zgasła',
            'pierwsza zgasła już dawno',
            'już dawno zgasła pierwsza',
            'dawno już zgasła pierwsza',
            'pierwsza dawno zgasła',
          ]
        ),
        'zapalaliśmy zgasnąć tortu',
        [
          'Последнюю свечку зажгли один раз. Какой нужен вид?',
          'The last candle was lit once. Which aspect do you need?',
        ],
        [
          'Здесь zanim – это «пока», то есть «к тому времени, как». Вид совершенный: zapaliliśmy. Сколько было свечек, профессор вежливо умалчивает.',
          'Zanim can be “by the time” too, and it still wants the perfective: zapaliliśmy. How many candles there were, the professor politely won’t say.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  akwarium: ['аквариум', 'the fish tank'],
  'będzie gotował': ['будет готовить', 'will cook'],
  'bierzesz ślub': ['женишься, выходишь замуж', 'you’re getting married'],
  'bilety są teraz': ['билеты теперь', 'the tickets are now'],
  'biorę kolację': ['беру ужин', 'I’m taking dinner'],
  'boli mnie oko': ['у меня болит глаз', 'my eye hurts'],
  'burza mózgów': ['мозговой штурм', 'a brainstorm'],
  'cieknie mi ślinka': ['у меня слюнки текут', 'my mouth is watering'],
  czyste: ['чистые', 'clean'],
  dach: ['крыша', 'the roof'],
  dał: ['дал', 'gave'],
  'długie listy': ['длинные письма', 'long letters'],
  'do niej': ['к ней', 'to her'],
  'do sąsiadki': ['к соседке', 'to the neighbour’s'],
  'do urzędu': ['в госучреждение', 'to a government office'],
  'dojedzie pan': ['вы доедете', 'you get'],
  dostajemy: ['мы получаем', 'we get'],
  dyrektor: ['директор', 'the director'],
  emotki: ['смайлики, эмодзи', 'emojis'],
  imprezy: ['вечеринки', 'the party'],
  jechać: ['ехать', 'to go, to drive'],
  'jeszcze godzinę': ['ещё час', 'another hour'],
  kamerę: ['камеру', 'the camera'],
  kask: ['шлем, каска', 'helmet'],
  komary: ['комары', 'mosquitoes'],
  ładne: ['красивое, красивые', 'nice, pretty'],
  łyżeczkę: ['ложечку', 'the teaspoon'],
  'mam skręcić': ['мне повернуть', 'should I turn'],
  'mówić to psu': ['говорить это собаке', 'tell the dog that'],
  'mówię psu': ['говорю собаке', 'I tell the dog'],
  'nasz syn': ['наш сын', 'our son'],
  'nauczyłam się mówić': ['я научилась говорить', 'I’ve learned to say'],
  'nie będę przeszkadzać': ['не буду мешать', 'I won’t disturb'],
  odkryła: ['открыла для себя', 'discovered'],
  oszczędności: ['сбережения', 'savings'],
  piecze: ['печёт', 'is baking'],
  'pierwszym słowem': ['первым словом', 'the first word'],
  'pisała do nas': ['писала нам', 'used to write to us'],
  'po co jej': ['зачем ей', 'what does she need … for'],
  'po jeden podpis': ['за одной подписью', 'for one signature'],
  poprosił: ['попросил', 'asked'],
  prosto: ['прямо', 'straight on'],
  ronda: ['кольца, кругового перекрёстка', 'the roundabout'],
  rondo: ['кольцо, круговой перекрёсток', 'the roundabout'],
  rybki: ['рыбки', 'the fish'],
  'się napijesz': ['попьёшь', 'you drink'],
  skręcić: ['повернуть', 'to turn'],
  'spodziewa się': ['ожидает', 'is expecting'],
  sprzedaliśmy: ['мы продали', 'we sold'],
  'starą kanapę': ['старый диван', 'the old sofa'],
  syna: ['сына', 'the son’s'],
  'szczoteczkę do zębów': ['зубную щётку', 'a toothbrush'],
  'to nie ja': ['это не я', 'it wasn’t me'],
  'to zdanie': ['эта фраза', 'that sentence'],
  'trzy serduszka': ['три сердечка', 'three little hearts'],
  trzymał: ['держал, хранил', 'kept'],
  uciekam: ['убегаю', 'I’m off'],
  'w lewo': ['налево', 'left'],
  'w niej': ['в нём, в ней', 'in it'],
  'w pięciu językach': ['на пяти языках', 'in five languages'],
  'w sprzątaniu': ['в уборке', 'with the cleaning up'],
  'wejdziesz do banku': ['войдёшь в банк', 'you go into the bank'],
  wyjęła: ['вынула, достала', 'took out'],
  wyjmij: ['вынь', 'take out'],
  wyłącz: ['выключи', 'turn off'],
  'wyprałem żonie kurtkę': ['я постирал жене куртку', 'I washed my wife’s jacket'],
  wyszliśmy: ['мы ушли', 'we left'],
  'z niej': ['из неё', 'out of it'],
  'za rondem': ['за кольцом', 'past the roundabout'],
  zamknij: ['закрой', 'close'],
  zapytaj: ['спроси', 'ask'],
  zdanie: ['мнение', 'opinion, mind'],
  'zostało mu to do dziś': ['таким он и остался', 'he’s been like that ever since'],
};
