import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, sort, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Thanks, but: tym razem, następnym razem, nie dam rady
  [
    easier(
      tiles(
        ['Нет, на этот раз плачу я!', 'No, this time I’m the one paying!'],
        [
          'Nie, tym razem płacę ja!',
          'Nie, tym razem ja płacę!',
          'Nie, ja tym razem płacę!',
          'Nie, ja płacę tym razem!',
          'Nie, płacę ja tym razem!',
          'Nie, płacę tym razem ja!',
        ],
        'ten razu płaci',
        [
          'Счёт уже на столе, и друг тянется к нему первым. «На этот раз» – без предлога.',
          'The bill’s on the table, and your friend’s reaching for it first. “This time” is in the instrumental.',
        ],
        [
          'Tym razem – на этот раз. Ja в самом конце звучит твёрдо: плачу именно я, и не спорь.',
          'Tym razem is “this time”. Putting ja at the very end makes it firm: I’m paying, not you, and no arguing.',
        ]
      )
    ),
    tiles(
      [
        'Спасибо за помощь, но в следующий раз я вызову сантехника.',
        'Thanks for your help, but next time I’m calling a plumber.',
      ],
      [
        'Dzięki za pomoc, ale następnym razem wezwę hydraulika.',
        'Dzięki za pomoc, ale wezwę następnym razem hydraulika.',
        'Dzięki za pomoc, ale wezwę hydraulika następnym razem.',
        'Dzięki za pomoc, ale następnym razem hydraulika wezwę.',
        'Za pomoc dzięki, ale następnym razem wezwę hydraulika.',
        'Następnym razem wezwę hydraulika, ale dzięki za pomoc.',
      ],
      'pomocy następny hydraulik',
      [
        'Вода на кухне уже по щиколотку. Вызвать кого?',
        'The water in the kitchen’s already ankle-deep. Watch the ending on “plumber”.',
      ],
      [
        '«В следующий раз» – творительный падеж без предлога: następnym razem. Вызвать кого? – hydraulika, как и по-русски «сантехника».',
        'Następnym razem is “next time”, with no preposition. With men, the accusative looks like the genitive: wezwę hydraulika.',
      ]
    ),
    harder(
      tiles(
        [
          'На этот раз мы не сможем всё съесть, разве что разбудим дядю.',
          'We won’t manage to eat it all this time, unless we wake Uncle up.',
        ],
        [
          'Tym razem nie damy rady zjeść wszystkiego, chyba że obudzimy wujka.',
          'Tym razem nie damy rady wszystkiego zjeść, chyba że obudzimy wujka.',
          'Tym razem wszystkiego nie damy rady zjeść, chyba że obudzimy wujka.',
          'Tym razem wszystkiego zjeść nie damy rady, chyba że obudzimy wujka.',
          'Tym razem zjeść wszystkiego nie damy rady, chyba że obudzimy wujka.',
          'Wszystkiego tym razem nie damy rady zjeść, chyba że obudzimy wujka.',
          'Wszystkiego nie damy rady tym razem zjeść, chyba że obudzimy wujka.',
          'Wszystkiego nie damy rady zjeść tym razem, chyba że obudzimy wujka.',
          'Nie damy rady zjeść wszystkiego tym razem, chyba że obudzimy wujka.',
          'Nie damy rady zjeść tym razem wszystkiego, chyba że obudzimy wujka.',
          'Nie damy rady tym razem zjeść wszystkiego, chyba że obudzimy wujka.',
          'Nie damy rady tym razem wszystkiego zjeść, chyba że obudzimy wujka.',
          'Nie damy rady wszystkiego zjeść tym razem, chyba że obudzimy wujka.',
          'Nie damy tym razem rady zjeść wszystkiego, chyba że obudzimy wujka.',
          'Tym razem nie damy rady zjeść wszystkiego, chyba że wujka obudzimy.',
        ],
        'wszystko wujek radę',
        [
          'Бабушка несёт с кухни ещё одно блюдо. Что nie делает с падежом?',
          'Grandma’s bringing in yet another dish. “Unless” is two words in Polish.',
        ],
        [
          'Nie действует и на расстоянии, отсюда родительный падеж: zjeść wszystkiego. Chyba że – «разве что». Дядя, впрочем, уже идёт на запах пирога.',
          'Nie works at a distance too, hence the genitive: zjeść wszystkiego. Chyba że is “unless”. Uncle’s already up, by the way: he can smell the cake.',
        ]
      )
    ),
  ],
  // 2. Chętnie bym: the form that follows by
  [
    easier(
      gap(
        'Chętnie bym ___, ale to kaktus.',
        ['usiąść', 'usiądę', 'usiadła'],
        2,
        [
          'Хозяева очень гостеприимны, просто растения у них повсюду. Вспомни chętnie bym poszedł.',
          'Your hosts are lovely, they just keep plants everywhere. Think of chętnie bym poszedł.',
        ],
        [
          'После bym нужна форма прошедшего времени: chętnie bym usiadła. Мужчина скажет usiadł.',
          'Bym goes with the past form: chętnie bym usiadła. A man says usiadł.',
        ]
      )
    ),
    gap(
      'Orkiestra chętnie by ___ na bis, ale publiczność już uciekła.',
      ['zagrali', 'zagrała', 'zagrał'],
      1,
      [
        'Музыкантов там человек сорок, но слово одно. Какого оно рода?',
        'There may be forty musicians in it, but it’s a single word. What gender is it?',
      ],
      [
        'Оркестр – он, а orkiestra – она, сколько бы в ней ни играло людей: by zagrała. Publiczność тоже одна, хотя сбежали все: uciekła.',
        'An orkiestra is a “she” in the singular, however many people are playing: by zagrała. So is publiczność, even if they’ve all run away: uciekła.',
      ]
    ),
    harder(
      gap(
        'Chętnie bym ___ pani miejsca, ale to ja prowadzę ten tramwaj.',
        ['ustąpił', 'ustąpiłem', 'ustąpiłbym'],
        0,
        [
          'И «я», и «бы» в этой фразе уже есть. В каком слове они спрятались?',
          'This sentence already has both “I” and “would”. Which word are they hiding in?',
        ],
        [
          'В bym уже есть и by, и окончание -m, поэтому дальше просто ustąpił. Ustąpić komuś miejsca – уступить место, но не водительское.',
          'Bym already holds both by and the ending -m, so plain ustąpił is enough. Ustąpić komuś miejsca is to give someone your seat, unless you’re the driver.',
        ]
      )
    ),
  ],
  // 3. Polite refusals: hearing the no behind the thank you
  [
    easier(
      scene(
        'Co klientka chce zrobić w cukierni?',
        {
          lines: [
            ['szarlotka', 'Komu mam zapakować ten sernik? Co powiedziała klientka?'],
            [
              'karolina',
              'Klientka w cukierni: „Dziękuję, ja tylko popatrzę. Od wczoraj jestem na diecie”.',
            ],
          ],
        },
        ['Tylko się rozejrzeć.', 'Kupić sernik bez cukru.', 'Zamówić mały kawałek tortu.'],
        0,
        ['Что клиентка говорит после dziękuję?', 'What does the customer say after dziękuję?'],
        [
          'Dziękuję в ответ на предложение – обычно «нет, спасибо». Tylko popatrzę – я только посмотрю.',
          'When you’re offered something, dziękuję usually means “no, thank you”. Tylko popatrzę: I’ll just have a look.',
        ]
      )
    ),
    scene(
      'Kto zgadza się przyjść na kolację?',
      {
        lines: [
          ['szarlotka', 'W sobotę robię kolację! Kto przyjdzie?'],
          ['teodor', 'Chętnie, ale dopiero po siódmej.'],
          ['rudek', 'Niestety już jadłem.'],
          ['bociana', 'Marzę o kolacji u ciebie, kochana! Może innym razem?'],
        ],
      },
      ['Tylko Bociana.', 'Tylko Teodor.', 'Teodor i Bociana.'],
      1,
      [
        'Вежливо ответили все трое. А кто согласился?',
        'All three are polite. Who’s actually saying yes?',
      ],
      [
        'Chętnie, ale dopiero po siódmej – это «да», просто с опозданием. Бочана мечтает, но może innym razem – вежливое «нет», а Рудек наелся заранее.',
        'Chętnie, ale dopiero po siódmej is a yes, he’ll just be late. Bociana may well dream of it, but może innym razem is a polite no, and Rudek has eaten well in advance.',
      ]
    ),
    harder(
      scene(
        'Co wydawnictwo zrobi z powieścią?',
        {
          lines: [
            ['teodor', 'Wydawnictwo odpisało! Przeczytasz mi, kiedy ukaże się moja książka?'],
            [
              'bociana',
              'Szanowny Panie, dziękujemy za przesłanie powieści. Przeczytała ją cała redakcja, niektórzy nawet do końca. Niestety nie znajdujemy dla niej miejsca w naszych planach. Życzymy powodzenia w innych wydawnictwach.',
            ],
          ],
        },
        ['Wyda ją trochę później.', 'Wyda tylko początek.', 'Nie wyda jej wcale.'],
        2,
        ['Где автору желают удачи?', 'Where are they wishing him luck?'],
        [
          'Nie znajdujemy miejsca и powodzenia w innych wydawnictwach – вежливое, но окончательное «нет». Wydać – издать.',
          'Nie znajdujemy miejsca and powodzenia w innych wydawnictwach add up to a polite but final no. Wydać is to publish.',
        ]
      )
    ),
  ],
  // 4. Ominie mnie: what passed me by, for better or worse
  [
    easier(
      tiles(
        ['Простите за опоздание, что я пропустила?', 'Sorry I’m late, what did I miss?'],
        [
          'Przepraszam za spóźnienie, co mnie ominęło?',
          'Przepraszam za spóźnienie, co ominęło mnie?',
          'Co mnie ominęło? Przepraszam za spóźnienie.',
        ],
        'mi ominął spóźnieniem',
        [
          'Все уже смеются, а над чем – непонятно. «Что» здесь подлежащее.',
          'Everyone’s laughing, and you’ve no idea why. “What” is the subject here.',
        ],
        [
          'Дословно «что меня миновало?». С co глагол в среднем роде: ominęło.',
          'Literally, “what passed me by?”. With co the verb is neuter: ominęło.',
        ]
      )
    ),
    tiles(
      [
        'Я две минуты искал пульт и пропустил три гола.',
        'I spent two minutes looking for the remote and missed three goals.',
      ],
      [
        'Dwie minuty szukałem pilota i ominęły mnie trzy gole.',
        'Dwie minuty szukałem pilota i trzy gole mnie ominęły.',
        'Dwie minuty szukałem pilota i trzy gole ominęły mnie.',
        'Dwie minuty szukałem pilota i mnie ominęły trzy gole.',
        'Dwie minuty szukałem pilota i mnie trzy gole ominęły.',
        'Szukałem pilota dwie minuty i ominęły mnie trzy gole.',
        'Szukałem pilota dwie minuty i trzy gole mnie ominęły.',
        'Szukałem dwie minuty pilota i ominęły mnie trzy gole.',
        'Szukałem dwie minuty pilota i trzy gole mnie ominęły.',
        'Pilota szukałem dwie minuty i ominęły mnie trzy gole.',
        'Pilota szukałem dwie minuty i trzy gole mnie ominęły.',
        'Dwie minuty pilota szukałem i ominęły mnie trzy gole.',
        'Dwie minuty pilota szukałem i trzy gole mnie ominęły.',
        'Pilota dwie minuty szukałem i ominęły mnie trzy gole.',
      ],
      'gola pilot mi',
      [
        'Pilot, как всегда, был под диваном, и это не лётчик. После trzy не тот падеж, что по-русски.',
        'The pilot was under the sofa, as always. Not the flying kind, of course. The goals are the subject here.',
      ],
      [
        'По-русски «три гола», а здесь именительный множественного: trzy gole. Они меня и миновали: ominęły mnie.',
        'Trzy gole is the subject, so the verb is plural: ominęły mnie. Literally, three goals passed me by.',
      ]
    ),
    harder(
      tiles(
        [
          'Я думала, что мытьё посуды меня минует, но у посудомойки были другие планы.',
          'I thought I’d get out of washing up, but the dishwasher had other plans.',
        ],
        [
          'Myślałam, że ominie mnie zmywanie, ale zmywarka miała inne plany.',
          'Myślałam, że zmywanie mnie ominie, ale zmywarka miała inne plany.',
          'Myślałam, że mnie ominie zmywanie, ale zmywarka miała inne plany.',
          'Myślałam, że mnie zmywanie ominie, ale zmywarka miała inne plany.',
          'Myślałam, że zmywanie ominie mnie, ale zmywarka miała inne plany.',
          'Myślałam, że ominie mnie zmywanie, ale inne plany miała zmywarka.',
          'Myślałam, że zmywanie mnie ominie, ale inne plany miała zmywarka.',
          'Myślałam, że mnie ominie zmywanie, ale inne plany miała zmywarka.',
          'Myślałam, że mnie zmywanie ominie, ale inne plany miała zmywarka.',
          'Myślałam, że ominie mnie zmywanie, ale zmywarka inne miała plany.',
          'Myślałam, że zmywanie mnie ominie, ale zmywarka inne miała plany.',
          'Myślałam, że ominie mnie zmywanie, ale zmywarka inne plany miała.',
          'Myślałam, że zmywanie mnie ominie, ale zmywarka inne plany miała.',
        ],
        'zmywania mi planów',
        [
          'Посудомойка моргнула, пискнула и замолчала. По-польски она «имела» планы.',
          'It blinked, beeped and died. In Polish it’s the washing-up that does the passing by.',
        ],
        [
          'Миновать может и неприятное: ominie mnie zmywanie – мыть посуду не придётся. Планы «имеет» посудомойка, поэтому zmywarka miała.',
          'It isn’t only nice things that pass us by: ominie mnie zmywanie is “I won’t have to wash up”. After myślałam, że, Polish keeps the future tense.',
        ]
      )
    ),
  ],
  // 5. Innym razem: which time, and in which case
  [
    easier(
      gap(
        'Wpadnij innym ___, teraz się kąpię!',
        ['raz', 'razem', 'razy'],
        1,
        [
          'Кричать приходится через дверь ванной. Нужен творительный падеж.',
          'This one has to be shouted through the bathroom door. You need the instrumental.',
        ],
        [
          'Innym razem – в другой раз. Raz подошло бы к inny, а razy стоит после чисел: dwa razy.',
          'Innym razem is “another time”. Raz would go with inny, and razy follows numbers: dwa razy.',
        ]
      )
    ),
    gap(
      'Dziś robimy grilla, więc niech pada ___ razem!',
      ['ostatnim', 'każdym', 'innym'],
      2,
      [
        'Угли уже красные, а туча уже чёрная. Какой из этих случаев ещё впереди?',
        'The charcoal’s red, and the cloud’s black. Which of these times is still to come?',
      ],
      [
        'Innym razem – в другой раз. Ostatnim razem – в прошлый раз, а «каждый раз» требует za: za każdym razem.',
        'Innym razem is “another time”. Ostatnim razem is “last time”, and “every time” needs za: za każdym razem.',
      ]
    ),
    harder(
      gap(
        'Sąsiad raz mówi, że był kapitanem, ___ razem, że kucharzem, ale na statku nikt go nie widział.',
        ['innym', 'inny', 'drugi'],
        0,
        [
          'То капитан, то повар. Падеж подскажет слово после пропуска.',
          'One day a captain, the next day a cook. The word after the gap shows you the case.',
        ],
        [
          'Raz…, innym razem… – то одно, то другое. С drugi тоже можно, но в том же падеже: drugim razem.',
          'Raz…, innym razem… is “one time this, another time that”. Drugi would work too, but it needs the same case: drugim razem.',
        ]
      )
    ),
  ],
  // 6. Chętnie by, ale: a good reason why not
  [
    easier(
      tiles(
        ['Я бы с радостью пришёл, но где ты живёшь?', 'I’d love to come, but where do you live?'],
        'Chętnie bym przyszedł, ale gdzie mieszkasz?',
        'by przyjść mieszkać',
        [
          'Приглашение чудесное, только адреса в нём нет. Окончание «я» присоединяется к by.',
          'It’s a lovely invitation, just without an address. The ending for “I” joins by.',
        ],
        [
          'Мужчина скажет chętnie bym przyszedł, женщина – chętnie bym przyszła. By без -m – это уже «он бы».',
          'A man says chętnie bym przyszedł, a woman chętnie bym przyszła. Without the -m, by would mean “he would”.',
        ]
      )
    ),
    tiles(
      [
        'Холодильник с радостью бы закрылся, но в нём арбуз.',
        'The fridge would gladly close, but there’s a watermelon in it.',
      ],
      [
        'Lodówka chętnie by się zamknęła, ale jest w niej arbuz.',
        'Lodówka chętnie by się zamknęła, ale w niej jest arbuz.',
        'Lodówka by się chętnie zamknęła, ale jest w niej arbuz.',
        'Lodówka by się chętnie zamknęła, ale w niej jest arbuz.',
        'Lodówka by chętnie się zamknęła, ale jest w niej arbuz.',
        'Lodówka by chętnie się zamknęła, ale w niej jest arbuz.',
        'Chętnie by się lodówka zamknęła, ale jest w niej arbuz.',
        'Chętnie by się lodówka zamknęła, ale w niej jest arbuz.',
        'Chętnie by się zamknęła lodówka, ale jest w niej arbuz.',
        'Chętnie by się zamknęła lodówka, ale w niej jest arbuz.',
      ],
      'zamknął nim bym',
      [
        'На рынке опять кто-то увлёкся. Какого рода lodówka?',
        'Somebody got carried away at the market again. What gender is lodówka?',
      ],
      [
        'Холодильник – он, а lodówka – она: by się zamknęła и w niej. По-русски глагол здесь не нужен, а по-польски без jest никак.',
        'Lodówka is feminine, hence by się zamknęła and w niej. Się usually comes right after by.',
      ]
    ),
    harder(
      tiles(
        [
          'Сын с радостью убрал бы комнату, если бы только мог найти пол.',
          'Our son would gladly tidy his room if only he could find the floor.',
        ],
        [
          'Syn chętnie by posprzątał pokój, gdyby tylko mógł znaleźć podłogę.',
          'Syn by chętnie posprzątał pokój, gdyby tylko mógł znaleźć podłogę.',
          'Syn chętnie by pokój posprzątał, gdyby tylko mógł znaleźć podłogę.',
          'Chętnie by syn posprzątał pokój, gdyby tylko mógł znaleźć podłogę.',
          'Syn by chętnie pokój posprzątał, gdyby tylko mógł znaleźć podłogę.',
          'Syn by pokój chętnie posprzątał, gdyby tylko mógł znaleźć podłogę.',
          'Syn pokój chętnie by posprzątał, gdyby tylko mógł znaleźć podłogę.',
          'Pokój syn chętnie by posprzątał, gdyby tylko mógł znaleźć podłogę.',
          'Syn chętnie by posprzątał pokój, gdyby mógł tylko znaleźć podłogę.',
          'Syn chętnie by posprzątał pokój, gdyby tylko podłogę mógł znaleźć.',
          'Syn chętnie by posprzątał pokój, gdyby tylko mógł podłogę znaleźć.',
          'Syn by chętnie posprzątał pokój, gdyby mógł tylko znaleźć podłogę.',
          'Gdyby tylko mógł znaleźć podłogę, syn chętnie by posprzątał pokój.',
          'Gdyby tylko mógł znaleźć podłogę, syn by chętnie posprzątał pokój.',
          'Gdyby tylko mógł znaleźć podłogę, chętnie by syn posprzątał pokój.',
          'Gdyby tylko syn mógł znaleźć podłogę, chętnie by posprzątał pokój.',
          'Gdyby syn tylko mógł znaleźć podłogę, chętnie by posprzątał pokój.',
          'Gdyby syn mógł tylko znaleźć podłogę, chętnie by posprzątał pokój.',
          'Syn, gdyby tylko mógł znaleźć podłogę, chętnie by posprzątał pokój.',
        ],
        'jeśli podłoga pokoju',
        [
          'Где-то под носками он должен быть. «Если бы» по-польски – одно слово.',
          'It must be somewhere under the socks. This “if” has by built into it.',
        ],
        [
          'Gdyby – «если бы», by уже внутри, поэтому дальше прошедшее время: gdyby mógł. А сразу после глагола by пишут слитно: posprzątałby.',
          'Gdyby is “if” with by built in, so the past form follows: gdyby mógł. Straight after a verb, by joins it in one word: posprzątałby.',
        ]
      )
    ),
  ],
  // 7. Dzięki, że: where the short words and the endings go
  [
    easier(
      sort(
        ['Dzięki, że mi nie pomagałeś!', 'Dzięki, że nie pomagałeś mi!'],
        [
          'Шкаф собран, лишних винтиков не осталось, все пальцы целы. Что неразлучно с глаголом: nie или mi?',
          'The wardrobe’s up, there are no screws left over, and nobody’s hurt. Which one never leaves the verb, nie or mi?',
        ],
        [
          'Nie держится за глагол, а короткое mi обычно встаёт перед ними: że mi nie pomagałeś. Иногда лучшая помощь – посидеть на диване.',
          'Nie sticks to the verb, and the short mi usually goes before them both: że mi nie pomagałeś. Sometimes the best help is staying on the sofa.',
        ]
      )
    ),
    sort(
      [
        'Dzięki, że mi ją przedstawiłeś, ale to moja żona.',
        'Dzięki, że przedstawiłeś mi ją, ale to moja żona.',
        'Dzięki, że ją mi przedstawiłeś, ale to moja żona.',
        'To moja żona, ale dzięki, że mi ją przedstawiłeś.',
        'To moja żona, ale dzięki, że przedstawiłeś mi ją.',
        'To moja żona, ale dzięki, że ją mi przedstawiłeś.',
      ],
      [
        'Вечеринка, гостя знакомят с очаровательной дамой. Два коротких местоимения стоят рядом: какое раньше?',
        'A guest at a party is being introduced to a charming woman. The two short pronouns stand together. Which goes first?',
      ],
      [
        'Обычно сначала кому, потом кого: mi ją, ci go. Przedstawić – представить, познакомить, хоть бы и с собственной женой.',
        'Usually “to whom” comes first, then “whom”: mi ją, ci go. Przedstawić is to introduce, even to your own wife.',
      ]
    ),
    harder(
      sort(
        [
          'Dzięki, że trzymaliście kciuki, ale wolałbym, żebyście trzymali drabinę.',
          'Dzięki, że trzymaliście kciuki, ale wolałbym, żebyście drabinę trzymali.',
          'Dzięki, że kciuki trzymaliście, ale wolałbym, żebyście trzymali drabinę.',
          'Dzięki, że kciuki trzymaliście, ale wolałbym, żebyście drabinę trzymali.',
          'Dzięki, że trzymaliście drabinę, ale wolałbym, żebyście trzymali kciuki.',
          'Dzięki, że trzymaliście drabinę, ale wolałbym, żebyście kciuki trzymali.',
          'Dzięki, że drabinę trzymaliście, ale wolałbym, żebyście trzymali kciuki.',
          'Dzięki, że drabinę trzymaliście, ale wolałbym, żebyście kciuki trzymali.',
          'Wolałbym, żebyście trzymali drabinę, ale dzięki, że trzymaliście kciuki.',
          'Wolałbym, żebyście trzymali kciuki, ale dzięki, że trzymaliście drabinę.',
        ],
        [
          'Разговор в травмпункте. Окончание «вы» нужно дважды, но держится за разные слова.',
          'A conversation in A&E. The ending for “you lot” is needed twice, but on different kinds of words.',
        ],
        [
          'Że trzymaliście, но żebyście trzymali: żeby забирает окончание себе. Trzymać kciuki – держать кулачки, а стремянке нужны руки.',
          'Że trzymaliście, but żebyście trzymali: żeby takes the ending for itself. Trzymać kciuki is to keep your fingers crossed, but a ladder needs hands.',
        ]
      )
    ),
  ],
  // 8. Niestety and plany: who has what, and until when
  [
    easier(
      tiles(
        [
          'К сожалению, у врача теперь мой насморк.',
          'Unfortunately, the doctor’s got my cold now.',
        ],
        [
          'Niestety lekarz ma teraz mój katar.',
          'Niestety lekarz teraz ma mój katar.',
          'Niestety teraz lekarz ma mój katar.',
          'Niestety teraz mój katar ma lekarz.',
          'Niestety mój katar ma teraz lekarz.',
          'Niestety mój katar teraz ma lekarz.',
          'Niestety lekarz ma mój katar teraz.',
          'Lekarz ma teraz niestety mój katar.',
          'Lekarz ma niestety teraz mój katar.',
          'Lekarz niestety ma teraz mój katar.',
          'Lekarz niestety teraz ma mój katar.',
          'Lekarz teraz ma niestety mój katar.',
          'Lekarz ma teraz mój katar, niestety.',
          'Teraz lekarz ma niestety mój katar.',
          'Teraz lekarz niestety ma mój katar.',
          'Teraz niestety lekarz ma mój katar.',
          'Teraz mój katar ma niestety lekarz.',
          'Mój katar ma teraz niestety lekarz.',
          'Mój katar ma niestety teraz lekarz.',
        ],
        'lekarza mojego jest',
        [
          'Приём прошёл успешно, если не считать одной мелочи. Кто «имеет» насморк?',
          'The appointment went well, apart from one little thing. Who’s got the cold? Use the nominative.',
        ],
        [
          'По-русски «у врача», а по-польски он подлежащее: lekarz ma katar. Осталось пожелать ему скорого выздоровления.',
          'Lekarz is the subject: lekarz ma katar. All that’s left is to wish him a speedy recovery.',
        ]
      )
    ),
    tiles(
      [
        'Тёща с тестем поменяли планы и остаются до праздников.',
        'My in-laws have changed their plans and are staying until Christmas.',
      ],
      [
        'Teściowie zmienili plany i zostają do świąt.',
        'Teściowie zmienili plany i do świąt zostają.',
        'Teściowie plany zmienili i zostają do świąt.',
        'Zmienili teściowie plany i zostają do świąt.',
        'Plany teściowie zmienili i zostają do świąt.',
      ],
      'świętach zmieniły planów',
      [
        'Чемоданы уже стояли в прихожей, а на дворе октябрь. До чего? – родительный падеж.',
        'Their bags were already by the door, and it’s only October. “Until” takes the genitive.',
      ],
      [
        'Один из teściowie – мужчина, поэтому zmienili, а не zmieniły. Do świąt – до праздников: повезёт – до Рождества, не повезёт – до Пасхи.',
        'Teściowie are your in-laws, and with a man among them it’s zmienili. Do świąt is “until Christmas”, or until Easter if you’re really unlucky.',
      ]
    ),
    harder(
      tiles(
        [
          'У нового шефа на нас большие планы, к сожалению, все на выходные.',
          'Our new boss has big plans for us, unfortunately all for the weekend.',
        ],
        [
          'Nowy szef ma wobec nas wielkie plany, niestety wszystkie na weekend.',
          'Nowy szef ma wielkie plany wobec nas, niestety wszystkie na weekend.',
          'Nowy szef ma wobec nas wielkie plany, wszystkie niestety na weekend.',
          'Nowy szef ma wielkie plany wobec nas, wszystkie niestety na weekend.',
          'Nowy szef ma wobec nas wielkie plany, wszystkie na weekend, niestety.',
          'Nowy szef ma wielkie plany wobec nas, wszystkie na weekend, niestety.',
          'Nowy szef wobec nas ma wielkie plany, niestety wszystkie na weekend.',
          'Wobec nas nowy szef ma wielkie plany, niestety wszystkie na weekend.',
          'Wielkie plany ma wobec nas nowy szef, niestety wszystkie na weekend.',
          'Wielkie plany wobec nas ma nowy szef, niestety wszystkie na weekend.',
          'Ma wobec nas nowy szef wielkie plany, niestety wszystkie na weekend.',
          'Niestety nowy szef ma wobec nas wielkie plany, wszystkie na weekend.',
          'Niestety nowy szef ma wielkie plany wobec nas, wszystkie na weekend.',
          'Nowy szef ma niestety wobec nas wielkie plany, wszystkie na weekend.',
          'Nowy szef niestety ma wobec nas wielkie plany, wszystkie na weekend.',
          'Nowy szef ma wobec nas niestety wielkie plany, wszystkie na weekend.',
        ],
        'nowego nam planów',
        [
          '«На нас» здесь не na nas. Поищи предлог посолиднее.',
          '“For us” isn’t dla nas this time. Look for a more formal preposition.',
        ],
        [
          'Mieć wobec kogoś plany – иметь на кого-то планы. Wobec требует родительного падежа: wobec nas.',
          'Mieć wobec kogoś plany is to have plans for somebody. Wobec takes the genitive: wobec nas.',
        ]
      )
    ),
  ],
  // 9. By ear: no to this, but yes to that
  [
    easier(
      scene(
        'Gdzie będzie pan Rudek?',
        {
          listen: 'Na spacer? Nie, dziękuję. Za to chętnie pomacham wam z okna.',
          actor: 'rudek',
        },
        ['W parku.', 'Na ławce.', 'W domu.'],
        2,
        ['Откуда он собирается махать?', 'Where will he be waving from?'],
        [
          'Z okna – из окна, значит, он дома. Za to – зато: гулять он не пойдёт, зато помашет с удовольствием.',
          'Z okna is “from the window”, so he’s at home. Za to shows the contrast: no to the walk, yes to a friendly wave.',
        ]
      )
    ),
    scene(
      'Co zrobi profesor?',
      {
        listen:
          'Dziękuję za zaproszenie na wycieczkę rowerową. Roweru niestety nie mam, mam za to wygodne buty. Proszę się nie martwić, wyjdę dzień wcześniej.',
        actor: 'professor',
      },
      ['Pójdzie pieszo.', 'Kupi rower.', 'Zostanie w domu.'],
      0,
      ['Велосипеда нет. А что есть?', 'He hasn’t got a bike. What has he got?'],
      [
        'Mam za to wygodne buty – зато есть удобные ботинки. Он не отказывается, а идёт пешком и выходит на день раньше.',
        'Mam za to wygodne buty: he does have comfortable shoes. He isn’t saying no, he’s walking, and setting off a day early.',
      ]
    ),
    harder(
      scene(
        'Co Teodor jest gotów zrobić?',
        {
          listen:
            'Dzięki, że mnie zapraszasz na noc do domku na drzewie. Chętnie bym przyszedł, ale jako architekt dokładnie go obejrzałem. Za to mogę poczekać na dole z herbatą i apteczką.',
          actor: 'teodor',
        },
        [
          'Przenocować na drzewie z apteczką.',
          'Zostać na dole z herbatą.',
          'Wejść do domku tylko na herbatę.',
        ],
        1,
        ['Обрати внимание на слова после za to mogę.', 'Listen for what comes after za to mogę.'],
        [
          'Chętnie bym przyszedł, ale… вводит вежливый отказ. Za to mogę poczekać na dole значит «зато я могу подождать внизу».',
          'Chętnie bym przyszedł, ale… introduces a polite refusal. Za to mogę poczekać na dole means “I can wait down below instead”.',
        ]
      )
    ),
  ],
  // 10. Innym razem: put off, politely
  [
    easier(
      tiles(
        [
          'Судья уснул, доиграем матч в другой раз!',
          'The referee’s fallen asleep, we’ll finish the match another time!',
        ],
        [
          'Sędzia zasnął, dokończymy mecz innym razem!',
          'Sędzia zasnął, mecz dokończymy innym razem!',
          'Sędzia zasnął, innym razem dokończymy mecz!',
          'Sędzia zasnął, dokończymy innym razem mecz!',
          'Sędzia zasnął, mecz innym razem dokończymy!',
          'Sędzia zasnął, innym razem mecz dokończymy!',
          'Zasnął sędzia, dokończymy mecz innym razem!',
          'Zasnął sędzia, mecz dokończymy innym razem!',
          'Dokończymy mecz innym razem, sędzia zasnął!',
          'Mecz dokończymy innym razem, sędzia zasnął!',
          'Innym razem dokończymy mecz, sędzia zasnął!',
          'Dokończymy innym razem mecz, sędzia zasnął!',
          'Dokończymy mecz innym razem, zasnął sędzia!',
        ],
        'inny meczem zasnąć',
        [
          'Девяностая минута, счёт по нулям. «В другой раз» – творительный падеж.',
          'Ninetieth minute, still nil–nil. “Another time” is in the instrumental.',
        ],
        [
          'Dokończyć – довести до конца: матч, суп, рассказ. Innym razem – без предлога.',
          'Dokończyć is to finish what you’ve started: a match, a soup, a story. Innym razem has no preposition.',
        ]
      )
    ),
    tiles(
      [
        'Добро пожаловать в Краков! Ваш багаж прилетит в другой раз.',
        'Welcome to Kraków! Your luggage will be arriving another time.',
      ],
      [
        'Witamy w Krakowie! Państwa bagaż przyleci innym razem.',
        'Witamy Państwa w Krakowie! Bagaż przyleci innym razem.',
        'Witamy w Krakowie! Bagaż Państwa przyleci innym razem.',
        'Państwa bagaż przyleci innym razem. Witamy w Krakowie!',
        'Bagaż Państwa przyleci innym razem. Witamy w Krakowie!',
      ],
      'Kraków przylecieć razu',
      [
        'Стюардесса по-прежнему улыбается. Поляки приветствуют не «куда», а «где».',
        'The flight attendant’s still smiling. “Welcome to” takes the locative in Polish.',
      ],
      [
        'По-русски «в Краков», а здесь местный падеж: witamy w Krakowie. Państwa bagaż – вежливое «ваш» сразу для всего самолёта.',
        'It’s witamy w Krakowie, in the locative. Państwa bagaż is the polite “your luggage”, said to a whole plane at once.',
      ]
    ),
    harder(
      tiles(
        [
          'Она сказала, что, может, в другой раз, но так мило, что я понял только на остановке.',
          'She said maybe another time, but so nicely that I only realised at the bus stop.',
        ],
        [
          'Powiedziała, że może innym razem, ale tak miło, że zrozumiałem dopiero na przystanku.',
          'Powiedziała, że może innym razem, ale tak miło, że dopiero na przystanku zrozumiałem.',
          'Powiedziała, że może innym razem, ale tak miło, że na przystanku dopiero zrozumiałem.',
          'Powiedziała, że może innym razem, ale tak miło, że zrozumiałem na przystanku dopiero.',
        ],
        'miła przystanek innego',
        [
          'Отказ был безупречен. Że понадобится дважды.',
          'It was a flawless refusal. You’ll need że twice.',
        ],
        [
          'Może innym razem нередко значит просто «нет». Tak miło, że… – так мило, что…, а dopiero – только, не раньше.',
          'Może innym razem often simply means no. Tak miło, że… is “so nicely that…”, and dopiero is “not until”.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  apteczką: ['аптечкой', 'a first-aid kit'],
  architekt: ['архитектор', 'an architect'],
  brata: ['брата', 'a brother'],
  buty: ['ботинки', 'shoes'],
  'cała redakcja': ['вся редакция', 'all our editors'],
  'chętnie by': ['с радостью бы', 'would gladly'],
  'do domku na drzewie': ['в домик на дереве', 'to the treehouse'],
  'do końca': ['до конца', 'to the end'],
  'dokładnie go obejrzałem': ['тщательно его осмотрел', 'I’ve had a thorough look at it'],
  dziękujemy: ['благодарим', 'thank you'],
  gotów: ['готов', 'willing'],
  grilla: ['барбекю', 'a barbecue'],
  herbatą: ['чаем', 'tea'],
  innych: ['других', 'other'],
  jadłem: ['я ел', 'I’ve eaten'],
  jako: ['как', 'as'],
  kaktus: ['кактус', 'a cactus'],
  kapitanem: ['капитаном', 'a captain'],
  klientka: ['покупательница', 'the customer'],
  'marzę o kolacji': ['мечтаю об ужине', 'I dream of dinner'],
  kucharzem: ['поваром', 'a cook'],
  'mogę poczekać': ['могу подождать', 'I can wait'],
  'na bis': ['на бис', 'an encore'],
  'na dole': ['внизу', 'down below'],
  'nie mam': ['у меня нет', 'I haven’t got'],
  'nie znajdujemy dla niej miejsca': ['не находим для него места', 'we can’t find room for it'],
  'niech pada': ['пусть идёт дождь', 'let it rain'],
  niektórzy: ['некоторые', 'some of them'],
  noc: ['ночь', 'the night'],
  'od wczoraj': ['со вчерашнего дня', 'since yesterday'],
  odpisało: ['ответило', 'wrote back'],
  okna: ['окна', 'the window'],
  orkiestra: ['оркестр', 'the orchestra'],
  'pani miejsca': ['вам место', 'you my seat'],
  pasowałyby: ['подошли бы', 'would work'],
  planach: ['планах', 'plans'],
  pomacham: ['помашу', 'I’ll wave'],
  popatrzę: ['посмотрю', 'I’ll have a look'],
  powieścią: ['романом', 'the novel'],
  powodzenia: ['удачи', 'good luck'],
  propozycję: ['предложение', 'offer'],
  'proszę się nie martwić': ['не беспокойтесь', 'please don’t worry'],
  'przeczytała ją': ['прочитала его', 'has read it'],
  publiczność: ['публика', 'the audience'],
  raz: ['то, один раз', 'one time'],
  razem: ['раз', 'time'],
  robię: ['готовлю', 'I’m making'],
  roweru: ['велосипеда', 'a bike'],
  'się kąpię': ['принимаю ванну', 'I’m having a bath'],
  spacer: ['прогулку', 'a walk'],
  statku: ['корабле', 'the ship'],
  'szanowny panie': ['уважаемый господин', 'Dear Sir'],
  'to ja prowadzę': ['это я веду', 'I’m the one driving'],
  tramwaj: ['трамвай', 'tram'],
  'u ciebie': ['у тебя', 'at your place'],
  uciekła: ['сбежала', 'has run away'],
  'ukaże się': ['выйдет в свет', 'will be published'],
  wam: ['вам', 'to you'],
  widział: ['видел', 'saw'],
  wpadnij: ['заходи', 'drop by'],
  'wycieczkę rowerową': ['велопрогулку', 'a bike ride'],
  wydawnictwach: ['издательствах', 'publishing houses'],
  wydawnictwo: ['издательство', 'the publisher'],
  wygodne: ['удобные', 'comfortable'],
  wyjdę: ['выйду', 'I’ll set off'],
  'za przesłanie powieści': ['за присланный роман', 'for sending us your novel'],
  zapakować: ['упаковать', 'to wrap up'],
  zapraszasz: ['приглашаешь', 'you’re inviting'],
  'zgadza się przyjść': ['соглашается прийти', 'agrees to come'],
  zjadłam: ['я съела', 'I ate'],
  zrobi: ['сделает', 'will do'],
  życzymy: ['желаем', 'we wish you'],
};
