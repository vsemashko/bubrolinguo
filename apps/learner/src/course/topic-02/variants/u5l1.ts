import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, tiles, type Draft } from '../../author.ts';

const sentence = (text: string) => text[0].toLocaleUpperCase('pl') + text.slice(1);

/** Both halves have their natural orders, and either of them may come first. */
const halves = (first: string[], second: string[], end = '.') =>
  first.flatMap((a) =>
    second.flatMap((b) => [sentence(a + ', ' + b + end), sentence(b + ', ' + a + end)])
  );

/**
 * A fact and a conclusion. „To” may be left out, and in speech it also opens a conclusion that comes
 * first: „To sam zaśpiewaj, skoro się śmiejesz!”
 */
const since = (facts: string[], conclusions: string[], end = '.') =>
  halves(
    facts.map((fact) => 'skoro ' + fact),
    conclusions.flatMap((then) => ['to ' + then, then]),
    end
  );

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Skoro: a fact that both sides know, or that somebody has just stated
  [
    easier(
      meaning(
        'Jaka jest teraz pogoda?',
        {
          lines: [
            ['szarlotka', 'Teodorze, skoro pada, to gramy w tenisa w domu!'],
            ['teodor', 'A wazon?'],
            ['szarlotka', 'Wazon będzie sędzią!'],
          ],
        },
        'skoro',
        ['Zaraz zacznie padać.', 'Deszcz już pada.', 'Nie wiadomo, czy pada.'],
        1,
        ['Почему теннис переехал с корта в квартиру?', 'Why has the tennis moved indoors?'],
        [
          'Skoro pada – «раз идёт дождь»: он уже идёт. «Скоро» – это zaraz, а «если» – jeśli. Матч не доиграли: судья разбился.',
          'Skoro pada: since it’s raining. That’s a fact, while jeśli, “if”, leaves it open. The match was stopped early. The umpire went to pieces.',
        ]
      )
    ),
    meaning(
      'Co wcześniej powiedział kierowca?',
      {
        context:
          'Policjant do kierowcy: „Skoro to pies prowadził samochód, to poproszę jego prawo jazdy”.',
      },
      'skoro',
      ['Że samochód prowadził pies.', 'Że pies ma prawo jazdy.', 'Że zaraz pokaże dokumenty.'],
      0,
      [
        'Полицейский повторяет чужие слова. Чьи?',
        'The policeman’s repeating somebody else’s words. Whose?',
      ],
      [
        'Skoro подхватывает то, что уже сказано: «раз за рулём был пёс…» Верить этому необязательно. Права пёс, кстати, забыл дома.',
        'Skoro picks up what somebody’s just said: since the dog was driving… It doesn’t mean you believe it. The dog, sadly, left his licence at home.',
      ]
    ),
    harder(
      meaning(
        'Dlaczego Teodor uważa, że krzywa jest podłoga?',
        {
          listen:
            'Dzień dobry, tu Teodor. Dwie osoby mówią, że mój nowy stół jest krzywy. Skoro sam go zrobiłem, to krzywa musi być podłoga.',
          actor: 'teodor',
        },
        'skoro',
        ['Bo tak mówią dwie osoby.', 'Bo niedługo zrobi nową.', 'Bo sam zrobił ten stół.'],
        2,
        [
          'Чужим глазам он не верит. А чему верит?',
          'He doesn’t trust other people’s eyes. So what does he trust?',
        ],
        [
          'Skoro sam go zrobiłem – «раз я сделал его сам». Значит, стол ровный, а виноват пол. Следующие на очереди – стены.',
          'Skoro sam go zrobiłem: since I made it myself. So the table’s perfect, and it’s the floor that’s crooked. The walls are next.',
        ]
      )
    ),
  ],
  // 2. Skoro…, to… with an order or a suggestion
  [
    easier(
      tiles(
        ['Раз ты смеёшься, спой сам!', 'Since you’re laughing, you sing it!'],
        [
          ...since(['się śmiejesz', 'śmiejesz się'], ['sam zaśpiewaj', 'zaśpiewaj sam'], '!'),
          // Here „to” is the song.
          ...halves(
            ['skoro się śmiejesz', 'skoro śmiejesz się'],
            ['sam to zaśpiewaj', 'zaśpiewaj to sam'],
            '!'
          ),
        ],
        'śmieje zaśpiewać sami',
        [
          'Друг хихикает, пока ты поёшь. Отдай ему микрофон.',
          'Your friend’s giggling at your singing. Hand him the microphone.',
        ],
        [
          'После skoro – факт, после to – приказ. А się любит забегать вперёд: skoro się śmiejesz. Осторожно: он может и согласиться.',
          'First the fact, then the order. And się likes to jump ahead of its verb: skoro się śmiejesz. Careful, he might say yes.',
        ]
      )
    ),
    tiles(
      [
        'Раз уж ты ешь мою картошку фри, передай хотя бы соль.',
        'Since you’re already eating my chips, at least pass the salt.',
      ],
      [
        ...since(
          [
            'już jesz moje frytki',
            'jesz już moje frytki',
            'już moje frytki jesz',
            'moje frytki już jesz',
            'jesz moje frytki',
            'moje frytki jesz',
          ],
          [
            'podaj chociaż sól',
            'chociaż podaj sól',
            'podaj sól chociaż',
            'chociaż sól podaj',
            'sól chociaż podaj',
            'sól podaj chociaż',
          ]
        ),
        // „Już” may hurry the salt as well.
        ...since(
          ['jesz moje frytki'],
          ['podaj już chociaż sól', 'już podaj chociaż sól', 'już chociaż podaj sól']
        ),
      ],
      'jedz moich podać',
      [
        'Кто-то ведь сказал, что не голоден. «Хотя бы» по-польски – одно слово.',
        'Somebody said they weren’t hungry. “At least” is a single word in Polish.',
      ],
      [
        'Skoro już – «раз уж»: картошку не спасти. Chociaż – это и «хотя», и «хотя бы», как здесь. Кетчуп он уже нашёл сам.',
        'Skoro już: it’s happening, so you may as well deal with it. Chociaż is “although”, but here it’s “at least”. The ketchup, he’s already found.',
      ]
    ),
    harder(
      tiles(
        [
          'Раз поезд всё равно стоит посреди леса, пойдём по грибы!',
          'Since the train’s stuck in the middle of the woods anyway, let’s go mushroom picking!',
        ],
        since(
          [
            'pociąg i tak stoi w środku lasu',
            'i tak pociąg stoi w środku lasu',
            'pociąg stoi i tak w środku lasu',
            'i tak stoi pociąg w środku lasu',
            'pociąg i tak w środku lasu stoi',
            'pociąg w środku lasu i tak stoi',
            'w środku lasu i tak stoi pociąg',
            'i tak w środku lasu stoi pociąg',
            'i tak pociąg w środku lasu stoi',
            'w środku lasu pociąg i tak stoi',
          ],
          ['chodźmy na grzyby', 'na grzyby chodźmy'],
          '!'
        ),
        'las grzybów chodzimy',
        [
          'Стоим уже два часа, за окном боровики. «Всё равно» – два коротких слова.',
          'Two hours without moving, and there are mushrooms outside. “Anyway” is two tiny words.',
        ],
        [
          'I tak – «всё равно», а iść na grzyby – «идти по грибы». Ещё час стоянки, и в вагоне-ресторане будет свежий суп.',
          'I tak is “anyway”, and iść na grzyby is to go mushroom picking. One more hour, and there’ll be fresh soup in the dining car.',
        ]
      )
    ),
  ],
  // 3. Skoro and not żeby or zanim. Skoro już: if it really must be. Skoro mowa o…: speaking of…
  [
    easier(
      gap(
        'Trzecia godzina zebrania. ___ szef śpi, to my też!',
        ['Żeby', 'Zanim', 'Skoro'],
        2,
        [
          'Шеф спит, и это видят все. Что из этого следует?',
          'The boss is asleep. Everyone can see it. So what follows?',
        ],
        [
          'Skoro вводит факт, to – вывод: раз он спит, то и нам можно. Żeby – «чтобы», zanim – «прежде чем». Начальник подаёт пример.',
          'Skoro brings a fact, and the rest follows: since he’s asleep, so are we. Żeby is “so that”, zanim “before”. That’s what they call leading by example.',
        ]
      )
    ),
    gap(
      'Dzejson: „Skoro ___ musisz wiedzieć, to tak, śpię z misiem. Ma na imię Zdzisław”.',
      ['dopiero', 'już', 'raz'],
      1,
      [
        'Признание через силу: его об этом явно спросили не в первый раз.',
        'He’d rather not say, but somebody keeps asking.',
      ],
      [
        'Skoro już musisz wiedzieć – «раз уж тебе так надо знать». Raz – это «один раз», dopiero – «только». Здзислав, кстати, спит у стенки.',
        'Skoro już musisz wiedzieć is “if you must know”. Raz is “once”, dopiero “only just”. Zdzisław, by the way, gets the side by the wall.',
      ]
    ),
    harder(
      gap(
        'Karolina: „Jaki piękny dywan! A skoro ___ o dywanie, to właśnie wylałam na niego kawę”.',
        ['mowa', 'mówiąc', 'mowy'],
        0,
        [
          'Комплимент – и сразу признание. «Раз уж речь о ковре…»: нужно существительное.',
          'First a compliment, then a confession. “Speaking of the carpet…”, but with a noun.',
        ],
        [
          'Skoro mowa o… – «раз уж речь о…», а mowa и есть «речь». Nie ma mowy – «и речи быть не может». Это она услышит, когда спросит про залог.',
          'Skoro mowa o… is “speaking of…”, and mowa is a noun, “speech”. Nie ma mowy is “no way”. She’ll hear it when she asks for her deposit back.',
        ]
      )
    ),
  ],
  // 4. Dogadać się: to come to terms, and not to guess
  [
    easier(
      meaning(
        'Jak dzieci podzielą tort?',
        {
          lines: [
            ['szarlotka', 'Panie profesorze, mam podzielić tort po równo?'],
            ['professor', 'Dzieci się dogadały: syn kroi tort, a córka wybiera kawałek.'],
          ],
        },
        'się dogadały',
        [
          'Syn kroi, córka wybiera.',
          'Córka kroi, syn wybiera.',
          'Szarlotka kroi, dzieci wybierają.',
        ],
        0,
        [
          'Шарлотка предлагает помощь, но дети уже договорились. Кто выберет кусок?',
          'Szarlotka offers to help, but the children have already agreed. Who gets to choose a piece?',
        ],
        [
          'Dzieci się dogadały значит «дети договорились». Сын режет, а первый выбор за дочкой, так что ему выгодно отрезать поровну.',
          'Dzieci się dogadały means “the children reached an agreement”. The son cuts and the daughter chooses, so he has a good reason to make the slices equal.',
        ]
      )
    ),
    meaning(
      'Dlaczego w ich domu nie ma kuchni?',
      {
        lines: [
          ['dzejson', 'Panie profesorze, czemu oni gotują w garażu?'],
          [
            'professor',
            'Natalia i Piotr się nie dogadali, więc ich nowy dom ma dwa wejścia i ani jednej kuchni.',
          ],
        ],
      },
      'się nie dogadali',
      ['Nikt o niej nie pomyślał.', 'Nie doszli do porozumienia.', 'Zabrakło na nią pieniędzy.'],
      1,
      [
        'Два входа – два мнения. А что стало с кухней?',
        'Two front doors, two opinions. So what happened to the kitchen?',
      ],
      [
        'Nie dogadali się – «не договорились», а «не догадались» – nie domyślili się. Зато в этом доме не бывает грязной посуды.',
        'Nie dogadali się: they couldn’t come to an agreement. On the bright side, a house with no kitchen never has any washing-up.',
      ]
    ),
    harder(
      meaning(
        'Co ustalili pan Rudek i jego lekarz?',
        {
          lines: [
            ['karolina', 'A lekarz nic nie mówi o tych pięciu pączkach?'],
            [
              'rudek',
              'Z moim lekarzem dogadaliśmy się już dawno. On nie pyta, ile jem. A ja nie pytam, ile on pali. Wyniki badań mamy podobne.',
            ],
          ],
        },
        'dogadaliśmy się',
        [
          'Że pan Rudek będzie mniej jeść.',
          'Że lekarz w końcu rzuci palenie.',
          'Że o pewne rzeczy nie pytają.',
        ],
        2,
        [
          'О чём каждый из них молчит и почему?',
          'What does each of them keep quiet about? And why?',
        ],
        [
          'Dogadaliśmy się – «мы договорились»: каждый молчит о чужой слабости. Приём длится две минуты, и оба довольны.',
          'Dogadaliśmy się: we came to an understanding. Neither mentions the other’s weakness. Appointments take two minutes, and everyone’s happy.',
        ]
      )
    ),
  ],
  // 5. Powinien changes with the person: powinnaś, powinieneś, powinni państwo
  [
    easier(
      tiles(
        ['Тебе не стоит это есть, это мыло!', 'You shouldn’t eat that, it’s soap!'],
        halves(
          [
            'nie powinnaś tego jeść',
            'nie powinnaś jeść tego',
            'tego nie powinnaś jeść',
            'tego jeść nie powinnaś',
            'jeść tego nie powinnaś',
            'jeść nie powinnaś tego',
          ],
          ['to mydło'],
          '!'
        ),
        'powinna powinno mydłem',
        [
          'Похоже на пирожное, пахнет клубникой и пенится. А «это» после nie меняется.',
          'It looks like a cupcake and smells of strawberries. Careful, nie changes “that”.',
        ],
        [
          'После nie – родительный падеж: tego, а не to. Женщине – powinnaś, мужчине – powinieneś. Зато икать она будет пузырями.',
          'Nie calls for the genitive: tego. A woman hears powinnaś, a man powinieneś. Too late, though: she’s already hiccuping bubbles.',
        ]
      )
    ),
    tiles(
      [
        'Раз ты помнишь мой пин-код, тебе стоит помнить и о моём дне рождения.',
        'Since you remember my PIN, you should remember my birthday too.',
      ],
      since(
        ['pamiętasz mój PIN', 'mój PIN pamiętasz'],
        [
          'powinieneś pamiętać też o moich urodzinach',
          'powinieneś też pamiętać o moich urodzinach',
          'powinieneś pamiętać o moich urodzinach też',
          'powinieneś też o moich urodzinach pamiętać',
          'powinieneś o moich urodzinach też pamiętać',
          'powinieneś o moich urodzinach pamiętać też',
          'też powinieneś pamiętać o moich urodzinach',
          'też powinieneś o moich urodzinach pamiętać',
          'też o moich urodzinach powinieneś pamiętać',
          'pamiętać o moich urodzinach też powinieneś',
          'o moich urodzinach też powinieneś pamiętać',
          'o moich urodzinach też pamiętać powinieneś',
          'o moich urodzinach powinieneś też pamiętać',
          'o moich urodzinach powinieneś pamiętać też',
          'pamiętać powinieneś też o moich urodzinach',
          'pamiętać też powinieneś o moich urodzinach',
          'o moich urodzinach pamiętać też powinieneś',
          'o moich urodzinach też powinieneś',
          'powinieneś pamiętać o moich urodzinach',
          'powinieneś o moich urodzinach pamiętać',
          'o moich urodzinach powinieneś pamiętać',
        ]
      ),
      'powinien urodziny pamiętam',
      [
        'Подарка снова нет. Номер помнят просто так, а праздник – с предлогом.',
        'No present again. A number you just remember, but a birthday takes a preposition.',
      ],
      [
        'Pamiętać co? – PIN, pamiętać o czym? – o urodzinach. Обиднее всего, что пин-код – это и есть дата рождения.',
        'You remember a PIN, but you remember o urodzinach, with o and the locative. The worst of it is that the PIN is the birthday.',
      ]
    ),
    harder(
      tiles(
        [
          'Раз вы обещали вид на море, вам стоит хотя бы повесить картину.',
          'Since you promised a sea view, you should at least hang up a picture.',
        ],
        since(
          [
            'obiecali państwo widok na morze',
            'państwo obiecali widok na morze',
            'widok na morze obiecali państwo',
            'widok na morze państwo obiecali',
            'państwo widok na morze obiecali',
            'obiecali widok na morze',
            'widok na morze obiecali',
          ],
          [
            'powinni państwo przynajmniej powiesić obraz',
            'państwo powinni przynajmniej powiesić obraz',
            'powinni państwo powiesić przynajmniej obraz',
            'państwo powinni powiesić przynajmniej obraz',
            'powinni państwo przynajmniej obraz powiesić',
            'państwo powinni przynajmniej obraz powiesić',
            'powinni państwo obraz przynajmniej powiesić',
            'państwo powinni obraz przynajmniej powiesić',
            'powinni przynajmniej obraz państwo powiesić',
            'państwo przynajmniej obraz powinni powiesić',
            'powinni przynajmniej państwo powiesić obraz',
            'powinni przynajmniej państwo obraz powiesić',
            'przynajmniej powinni państwo powiesić obraz',
            'przynajmniej powinni państwo obraz powiesić',
            'przynajmniej państwo powinni powiesić obraz',
            'przynajmniej państwo powinni obraz powiesić',
            'państwo przynajmniej powinni powiesić obraz',
            'państwo przynajmniej powinni obraz powiesić',
            'przynajmniej obraz powinni państwo powiesić',
            'przynajmniej obraz państwo powinni powiesić',
            'obraz przynajmniej powinni państwo powiesić',
            'obraz przynajmniej państwo powinni powiesić',
            'obraz powinni państwo przynajmniej powiesić',
            'obraz państwo powinni przynajmniej powiesić',
            'powinni państwo powiesić obraz przynajmniej',
            'państwo powinni powiesić obraz przynajmniej',
            'powinni przynajmniej powiesić obraz',
            'powinni powiesić przynajmniej obraz',
            'przynajmniej powinni powiesić obraz',
            'powinni przynajmniej obraz powiesić',
            'przynajmniej obraz powinni powiesić',
          ]
          // Once is enough for „państwo”, but without it these would be other people.
        ).filter((order) => /państwo/i.test(order)),
        'powinien obiecał morzu',
        [
          'Из окна видна парковка. «Вы» – это весь отель сразу.',
          'The window looks out on the car park. “You” is the whole hotel.',
        ],
        [
          'Państwo требует форм «они»: obiecali państwo, powinni państwo. Przynajmniej – «хотя бы». Отель предложил открытку.',
          'Państwo takes the “they” forms: obiecali państwo, powinni państwo. Przynajmniej is “at least”. Reception has offered a postcard.',
        ]
      )
    ),
  ],
  // 6. The form of powinien: to whom, about what, how many
  [
    easier(
      gap(
        'Mamo, ___ już spać! Jutro masz egzamin.',
        ['powinieneś', 'powinna', 'powinnaś'],
        2,
        ['Это говорят маме, а не о маме.', 'This is said to Mum, not about her.'],
        [
          'Маме говорят powinnaś, папе – powinieneś, а powinna – это «она должна». Дети ждали этой минуты двенадцать лет.',
          'To Mum it’s powinnaś, to Dad powinieneś, and powinna is “she should”. Her children have waited twelve years to say this.',
        ]
      )
    ),
    gap(
      'Dentysta mówi, że ból ___ zaraz minąć, i podaje mi rachunek.',
      ['powinien', 'powinna', 'powinno'],
      0,
      ['По-русски боль – «она». А по-польски?', 'Ból ends in a consonant. What does that make it?'],
      [
        'Ból – «он», поэтому powinien, хотя по-русски боль – «она». Зубу уже легче. Теперь болит кошелёк.',
        'Ból ends in a consonant, so it’s a “he”: powinien. The tooth feels better already. Now it’s the wallet that hurts.',
      ]
    ),
    harder(
      gap(
        '„Dziesięć minut ___ wystarczyć” – powiedział w poniedziałek hydraulik. Jest piątek, a on ma już u nas swój kubek.',
        ['powinny', 'powinno', 'powinien'],
        1,
        [
          'Две, три, четыре минуты – это «они». А десять?',
          'Two, three or four minutes are a “they”. And ten?',
        ],
        [
          'Dziesięć minut powinno – как «десять минут прошло»: глагол в среднем роде. А trzy minuty powinny. В воскресенье он придёт на обед.',
          'Numbers like five or ten turn the verb neuter: dziesięć minut powinno, but trzy minuty powinny. He’s coming to lunch on Sunday.',
        ]
      )
    ),
  ],
  // 7. Kaucja: the money that comes back
  [
    easier(
      meaning(
        'Kiedy dostaniesz te dziesięć złotych z powrotem?',
        {
          context: 'Kartka na jarmarku: „Herbata pięć złotych, kaucja za kubek dziesięć złotych”.',
        },
        'kaucja',
        ['Kiedy stłuczesz kubek.', 'Kiedy oddasz kubek.', 'Kiedy kupisz drugą herbatę.'],
        1,
        ['Чай твой. А кружка?', 'The tea’s yours. What about the mug?'],
        [
          'Kaucja – залог: вернёшь кружку, вернут и деньги. Хотя у многих поляков дома уже целая полка таких кружек.',
          'A kaucja is a deposit: the mug goes back, and so does your money. Mind you, plenty of Poles have a whole shelf of these mugs at home.',
        ]
      )
    ),
    meaning(
      'Co musi wrócić całe, żeby klient odzyskał pieniądze?',
      {
        context: 'W wypożyczalni nart: „Kaucję oddajemy, jeśli wrócą całe. Narty, nie narciarze”.',
      },
      'kaucję',
      ['Buty do nart.', 'Oba kijki.', 'Obie narty.'],
      2,
      [
        'После условия возврата залога сотрудница уточняет, о чём идёт речь.',
        'After explaining the condition for returning the deposit, the assistant names the item.',
      ],
      [
        'Kaucję oddajemy, jeśli wrócą całe значит «вернём залог, если их вернут целыми». Całe относится к лыжам, а о лыжниках сказали бы cali.',
        'Kaucję oddajemy, jeśli wrócą całe means “we return the deposit if they come back in one piece”. Całe refers to the skis. For the skiers you’d hear cali.',
      ]
    ),
    harder(
      meaning(
        'Za co właściciel chce podwójną kaucję?',
        {
          listen:
            'Kochani, wynajmuję domek w górach. Właściciel chce podwójną kaucję! Myślałam, że za fortepian. Ale nie! Za lustra i szyby!',
          actor: 'bociana',
        },
        'kaucję',
        ['Za lustra i szyby.', 'Za fortepian i lustra.', 'Za meble i podłogę.'],
        0,
        [
          'Сначала звучит догадка Бочаны. Дослушай, как она сама себя поправляет.',
          'First you hear Bociana’s guess. Listen for her correction.',
        ],
        [
          'Myślałam, że za fortepian — «я думала, что за рояль». Хозяин просит двойной залог за зеркала и стёкла.',
          'Myślałam, że za fortepian means “I thought it was for the piano”. The owner wants a double deposit for the mirrors and windowpanes.',
        ]
      )
    ),
  ],
  // 8. Skoro in the second half, without „to”
  [
    easier(
      tiles(
        [
          'Кто съел морковку, раз у нас нет кролика?',
          'Who ate the carrot if we haven’t got a rabbit?',
        ],
        [
          ...halves(
            ['kto zjadł marchewkę', 'kto marchewkę zjadł', 'marchewkę kto zjadł'],
            ['skoro nie mamy królika', 'skoro królika nie mamy'],
            '?'
          ),
          'Kto, skoro nie mamy królika, zjadł marchewkę?',
        ],
        'królik zjadła marchewka',
        [
          'Сначала вопрос, потом факт. И nie меняет кролика.',
          'First the question, then the fact. And nie does something to the rabbit.',
        ],
        [
          'Skoro стоит во второй половине, и to уже не нужно. Nie mamy кого? – królika. Подозреваемый один: папа на диете.',
          'Here skoro starts the second half, so there’s no to. After nie comes the genitive: królika. One suspect so far: Dad’s on a diet.',
        ]
      )
    ),
    tiles(
      [
        'Почему Бочана стучит в окно, раз у неё есть ключи?',
        'Why is Bociana knocking on the window if she’s got keys?',
      ],
      [
        ...halves(
          [
            'dlaczego Bociana puka w okno',
            'dlaczego Bociana w okno puka',
            'dlaczego puka Bociana w okno',
            'dlaczego puka w okno Bociana',
            'dlaczego w okno puka Bociana',
            'dlaczego w okno Bociana puka',
            'Bociana dlaczego puka w okno',
          ],
          ['skoro ma klucze', 'skoro klucze ma'],
          '?'
        ),
        ...halves(
          ['dlaczego puka w okno', 'dlaczego w okno puka'],
          ['skoro Bociana ma klucze', 'skoro Bociana klucze ma'],
          '?'
        ),
        'Dlaczego Bociana, skoro ma klucze, puka w okno?',
      ],
      'pukają kluczy oknie',
      [
        'У Бочаны есть крылья, и лифт ей ни к чему. Сначала вопрос, потом факт.',
        'Bociana has wings, so who needs a lift? First the question, then the fact.',
      ],
      [
        'Pukać w okno – «стучать в окно», skoro ma klucze – «раз у неё есть ключи». Бочана – аист, до окна ей ближе, чем до двери.',
        'You knock w okno, with the accusative, and skoro ma klucze is “if she’s got keys”. She’s a stork, so the window’s closer than the door.',
      ]
    ),
    harder(
      tiles(
        [
          'Неудивительно, что соседи нас любят, раз у них есть наш пароль от интернета.',
          'No wonder the neighbours like us, since they’ve got our internet password.',
        ],
        [
          ...halves(
            [
              'nic dziwnego, że sąsiedzi nas lubią',
              'nic dziwnego, że nas sąsiedzi lubią',
              'nic dziwnego, że sąsiedzi lubią nas',
              'nic dziwnego, że lubią nas sąsiedzi',
              'nic dziwnego, że nas lubią sąsiedzi',
            ],
            [
              'skoro mają nasze hasło do internetu',
              'skoro nasze hasło do internetu mają',
              'skoro mają do internetu nasze hasło',
              'skoro do internetu mają nasze hasło',
              'skoro hasło do internetu mają nasze',
              'skoro nasze mają hasło do internetu',
            ]
          ),
          ...halves(
            ['nic dziwnego, że nas lubią', 'nic dziwnego, że lubią nas'],
            [
              'skoro sąsiedzi mają nasze hasło do internetu',
              'skoro nasze hasło do internetu mają sąsiedzi',
              'skoro mają sąsiedzi nasze hasło do internetu',
            ]
          ),
          'Nic dziwnego, skoro mają nasze hasło do internetu, że sąsiedzi nas lubią.',
          'Nic dziwnego, skoro sąsiedzi mają nasze hasło do internetu, że nas lubią.',
        ],
        'dziwne nam internet',
        [
          '«Неудивительно» – два слова, за ними że. Причина – в конце.',
          '“No wonder” is two words here too, and że comes next. The reason goes last.',
        ],
        [
          'Nic dziwnego, że… – «неудивительно, что…», а skoro вводит всем известный факт. Дружба крепнет с каждым сериалом.',
          'Nic dziwnego, że… is “no wonder”, and skoro adds the fact behind it. The friendship grows stronger with every series they stream.',
        ]
      )
    ),
  ],
  // 9. The forms of dogadać się, and dogadywać się: to get along
  [
    easier(
      gap(
        'Ja mam czajnik, ty masz prąd. Jakoś się ___!',
        ['zgadniemy', 'dogadać', 'dogadamy'],
        2,
        [
          'Чаю хочется обоим, а поодиночке его не заварить. Что же «мы» сделаем?',
          'You both want tea, and neither of you can make it alone. So what will “we” do?',
        ],
        [
          'Jakoś się dogadamy – «как-нибудь договоримся». Zgadnąć – «угадать», и się при нём не бывает. Осталось найти третьего, с чаем.',
          'Jakoś się dogadamy: we’ll sort something out. Zgadnąć is to guess, and it never takes się. Now all you need is a third person, with tea.',
        ]
      )
    ),
    gap(
      'Moja mama i teściowa świetnie się ___. Zaczynam się bać.',
      ['dogadują', 'dogaduje', 'dogadali'],
      0,
      [
        'Посчитай их. И это уже кончилось или ещё продолжается?',
        'Count them. And is it over, or is it still going on?',
      ],
      [
        'Dogadywać się – «ладить». Их две: dogadują się, а dogadali – это с мужчиной в компании. В субботу у них кофе. Тема – ты.',
        'Dogadywać się is to get along, and two of them dogadują się. Dogadali needs at least one man. They’re having coffee on Saturday. The topic is you.',
      ]
    ),
    harder(
      gap(
        'Zanim ___ się co do koloru kuchni, farba wyschła w puszce.',
        ['dogadamy', 'dogadaliśmy', 'dogadywaliśmy'],
        1,
        [
          'Спор закончился, краска тоже. Нужен результат, а не процесс.',
          'The argument’s over, and so is the paint. You need a result.',
        ],
        [
          'Всё уже позади и случилось один раз: после zanim – dogadaliśmy się, совершенный вид. Кухня осталась белой, зато все помирились.',
          'It’s over, and it happened once, so zanim takes the perfective past: dogadaliśmy się. The kitchen’s staying white, but everyone’s friends.',
        ]
      )
    ),
  ],
  // 10. Powinniśmy, and somebody who should
  [
    easier(
      tiles(
        [
          'Наверное, нам стоит уйти: хозяин надел пижаму.',
          'We should probably go. The host’s put his pyjamas on.',
        ],
        halves(
          [
            'chyba powinniśmy iść',
            'powinniśmy chyba iść',
            'powinniśmy iść chyba',
            'iść chyba powinniśmy',
            'chyba iść powinniśmy',
          ],
          ['gospodarz włożył piżamę', 'gospodarz piżamę włożył']
        ),
        'powinni włożyć piżama',
        [
          '«Ну, хорошо посидели», – говорит он уже в третий раз. «Нам» спрятано в глаголе.',
          'He’s said “Well, this was lovely” three times. “We” is hiding in the verb.',
        ],
        [
          'Powinniśmy – «нам стоит», powinni – «им стоит». Gospodarz зовёт гостей, а хозяин квартиры – właściciel. Пижама, кстати, парадная.',
          'Powinniśmy is “we should”, powinni “they should”. A gospodarz has guests, a właściciel has tenants. To be fair, they’re his best pyjamas.',
        ]
      )
    ),
    tiles(
      [
        'Раз у нас только один плед, нам стоит помириться.',
        'Since we’ve only got one blanket, we should make up.',
      ],
      [
        ...since(
          [
            'mamy tylko jeden koc',
            'tylko jeden koc mamy',
            'tylko jeden mamy koc',
            'jeden tylko mamy koc',
            'jeden koc tylko mamy',
            'koc tylko jeden mamy',
            'mamy jeden koc tylko',
            'koc mamy tylko jeden',
            'mamy koc tylko jeden',
            'mamy jeden tylko koc',
            'jeden tylko koc mamy',
          ],
          ['powinniśmy się pogodzić', 'powinniśmy pogodzić się', 'pogodzić się powinniśmy']
        ),
        // Się leans on the word before it, so here it cannot do without „to”.
        ...halves(
          ['skoro mamy tylko jeden koc', 'skoro tylko jeden koc mamy'],
          ['to się powinniśmy pogodzić', 'to się pogodzić powinniśmy']
        ),
      ],
      'powinni koca pogodzili',
      [
        'Отопление выключили, ссору – нет. Кому стоит помириться?',
        'The heating’s off, but the argument’s still on. Who should make up?',
      ],
      [
        'Pogodzić się – «помириться», powinniśmy – «нам стоит». Ничто так не укрепляет отношения, как холодная батарея.',
        'Pogodzić się is to make up, and powinniśmy is “we should”. Nothing brings people closer than a cold radiator.',
      ]
    ),
    harder(
      tiles(
        [
          'Раз гости уже танцуют, кто-то должен сказать им, что они перепутали свадьбы.',
          'Since the guests are already dancing, somebody should tell them they’ve got the wrong wedding.',
        ],
        since(
          [
            'goście już tańczą',
            'goście tańczą już',
            'już tańczą goście',
            'już goście tańczą',
            'tańczą już goście',
          ],
          [
            'ktoś powinien im powiedzieć',
            'ktoś powinien powiedzieć im',
            'ktoś im powinien powiedzieć',
            'ktoś im powiedzieć powinien',
            'powinien im ktoś powiedzieć',
            'powinien ktoś im powiedzieć',
            'powinien ktoś powiedzieć im',
            'im ktoś powinien powiedzieć',
            'im powinien ktoś powiedzieć',
          ].flatMap((then) => [then + ', że pomylili wesela', then + ', że wesela pomylili'])
        ),
        'powinni mu weselu',
        [
          'Цветы те же, оркестр тот же, а невеста другая. Кто-то – это «он» или «они»?',
          'Same flowers, same band, wrong couple. Is “somebody” one person or many?',
        ],
        [
          'Ktoś – «он», поэтому powinien. Wesele – это застолье с танцами, а сама церемония – ślub. Танцуют они, впрочем, лучше всех.',
          'Ktoś is a “he”, so it’s powinien. You mix up two weddings, so they’re plural: pomylili wesela. To be fair, they’re the best dancers here.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'a wazon': ['а ваза', 'what about the vase'],
  'ani jednej kuchni': ['ни одной кухни', 'not a single kitchen'],
  'boi się': ['боится', 'is afraid of'],
  ból: ['боль', 'pain'],
  'co do koloru kuchni': ['насчёт цвета кухни', 'about the colour of the kitchen'],
  'co ustalili': ['о чём договорились', 'what did … agree on'],
  córka: ['дочь', 'daughter'],
  czajnik: ['чайник', 'the kettle'],
  dentysta: ['стоматолог', 'the dentist'],
  'do kierowcy': ['водителю', 'to the driver'],
  dostanie: ['получит', 'will get'],
  dostaniesz: ['получишь', 'you’ll get'],
  'dwa wejścia': ['два входа', 'two entrances'],
  'dwie osoby mówią': ['два человека говорят', 'two people say'],
  farba: ['краска', 'paint'],
  gotują: ['готовят еду', 'they cook'],
  'gramy w tenisa': ['играем в теннис', 'we’re playing tennis'],
  herbata: ['чай', 'tea'],
  'ich nowy dom': ['их новый дом', 'their new house'],
  'ile jem': ['сколько я ем', 'how much I eat'],
  'ile on pali': ['сколько он курит', 'how much he smokes'],
  'jaki piękny dywan': ['какой красивый ковёр', 'what a beautiful carpet'],
  'już dawno': ['уже давно', 'long ago'],
  kroi: ['режет', 'cuts'],
  'krzywa jest podłoga': ['кривой именно пол', 'it’s the floor that’s crooked'],
  'krzywa musi być podłoga': ['кривым должен быть пол', 'it must be the floor that’s crooked'],
  krzywy: ['кривой', 'crooked'],
  'lustra i szyby': ['зеркала и оконные стёкла', 'mirrors and window panes'],
  'ma na imię': ['его зовут', 'his name is'],
  'mam podzielić': ['мне разделить', 'should I divide'],
  minąć: ['пройти', 'to pass'],
  musisz: ['тебе надо', 'you have to'],
  'na jarmarku': ['на ярмарке', 'at the fair'],
  'na niego kawę': ['на него кофе', 'coffee on it'],
  'narty, nie narciarze': ['лыжи, а не лыжники', 'the skis, not the skiers'],
  'nie ma kuchni': ['нет кухни', 'there is no kitchen'],
  'nie pyta': ['не спрашивает', 'doesn’t ask'],
  'nie pytam': ['не спрашиваю', 'don’t ask'],
  'o dywanie': ['о ковре', 'the carpet'],
  oddajemy: ['возвращаем', 'we give back'],
  'odzyskał pieniądze': ['получил деньги обратно', 'gets the money back'],
  'pięciu pączkach': ['пяти пончиках', 'five doughnuts'],
  'po równo': ['поровну', 'into equal shares'],
  podaje: ['подаёт', 'hands'],
  podobne: ['похожие', 'similar'],
  podwójną: ['двойной, двойную', 'double'],
  podzielą: ['поделят', 'will divide'],
  pogoda: ['погода', 'the weather'],
  policjant: ['полицейский', 'the policeman'],
  'poproszę jego prawo jazdy': ['попрошу его права', 'let me see his licence'],
  rachunek: ['счёт', 'the bill'],
  'sam go zrobiłem': ['я сделал его сам', 'I made it myself'],
  'się bać': ['бояться', 'to be afraid'],
  'się dogadały': ['договорились', 'have come to an agreement'],
  'się nie dogadali': ['не договорились', 'couldn’t come to an agreement'],
  'swój kubek': ['свою кружку', 'his own mug'],
  'śpię z misiem': ['сплю с плюшевым мишкой', 'I sleep with a teddy bear'],
  'te dziesięć złotych': ['эти десять злотых', 'those ten zlotys'],
  teściowa: ['тёща, свекровь', 'my mother-in-law'],
  'to pies prowadził samochód': ['это пёс вёл машину', 'it was the dog driving the car'],
  'trzecia godzina zebrania': ['третий час собрания', 'the third hour of the meeting'],
  tych: ['этих, эти', 'these'],
  uważa: ['считает', 'thinks'],
  'w garażu': ['в гараже', 'in the garage'],
  'w ich domu': ['в их доме', 'in their house'],
  'w puszce': ['в банке', 'in the tin'],
  'w wypożyczalni nart': ['в прокате лыж', 'at a ski hire shop'],
  'wazon będzie sędzią': ['ваза будет судьёй', 'the vase will be the umpire'],
  'właśnie wylałam': ['я только что пролила', 'I’ve just spilled'],
  wrócą: ['вернутся', 'they come back'],
  wybiera: ['выбирает', 'chooses'],
  'wynajmuję domek w górach': ['снимаю домик в горах', 'I’m renting a cottage in the mountains'],
  'wyniki badań': ['результаты анализов', 'test results'],
  wyschła: ['высохла', 'dried up'],
  wystarczyć: ['хватить', 'to be enough'],
  'z moim lekarzem': ['с моим врачом', 'with my doctor'],
  'z powrotem': ['обратно', 'back'],
  'za kubek': ['за кружку', 'for the mug'],
  zdzisław: ['Здзислав', 'Zdzisław, a man’s name'],
};
