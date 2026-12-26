import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, translate, write, type Draft } from '../../author.ts';

/** Every order of the first sentence with every order of the second. */
const sentences = (first: string[], second: string[]) =>
  first.flatMap((a) => second.map((b) => a + ' ' + b));

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  [
    easier(
      tiles(
        [
          'Давай вызовем Бартека, шкаф слишком тяжёлый!',
          'Let’s call in Bartek, the wardrobe’s too heavy!',
        ],
        [
          'Zadzwońmy po Bartka, szafa jest za ciężka!',
          'Zadzwońmy po Bartka, szafa za ciężka!',
          'Zadzwońmy po Bartka, szafa za ciężka jest!',
          'Zadzwońmy po Bartka, za ciężka jest szafa!',
          'Zadzwońmy po Bartka, za ciężka szafa!',
          'Po Bartka zadzwońmy, szafa jest za ciężka!',
          'Szafa jest za ciężka, zadzwońmy po Bartka!',
          'Szafa jest za ciężka, po Bartka zadzwońmy!',
          'Szafa za ciężka, zadzwońmy po Bartka!',
          'Za ciężka jest szafa, zadzwońmy po Bartka!',
        ],
        'Bartkowi szafę ciężki',
        [
          'Вызвать кого? Падеж тот же, что и по-русски.',
          'Who are you sending for? That’s the accusative.',
        ],
        [
          'Zadzwonić po kogo? – po Bartka, винительный падеж. К переезду готовят две вещи: коробки и список друзей.',
          'Zadzwonić po takes the accusative: po Bartka. Moving house takes two things: boxes and a list of friends.',
        ]
      )
    ),
    tiles(
      [
        'Я вызвала трубочиста. Когда он придёт, схватись за пуговицу.',
        'I’ve called a chimney sweep. When he comes, grab a button.',
      ],
      [
        'Zadzwoniłam po kominiarza. Kiedy przyjdzie, złap się za guzik.',
        'Zadzwoniłam po kominiarza. Złap się za guzik, kiedy przyjdzie.',
        'Zadzwoniłam po kominiarza. Kiedy przyjdzie, za guzik się złap.',
        // Poles say it without się too.
        'Zadzwoniłam po kominiarza. Kiedy przyjdzie, złap za guzik.',
        'Zadzwoniłam po kominiarza. Złap za guzik, kiedy przyjdzie.',
        'Po kominiarza zadzwoniłam. Kiedy przyjdzie, złap się za guzik.',
        'Kiedy przyjdzie, złap się za guzik. Zadzwoniłam po kominiarza.',
      ],
      'kominiarzem przychodzi guzikiem',
      [
        'Он ещё не пришёл. Какое время тогда нужно после kiedy?',
        'He isn’t here yet. So which tense does Polish use after kiedy?',
      ],
      [
        'Zadzwonić po kominiarza – винительный падеж. Złapać się za guzik – схватиться за пуговицу: в Польше так делают при виде трубочиста, на счастье.',
        'English says “when he comes”, but Polish uses the future: kiedy przyjdzie. Złapać się za guzik is to grab hold of a button. Poles do it for luck when they see a chimney sweep.',
      ]
    ),
    harder(
      tiles(
        [
          'Прежде чем я успел вызвать техпомощь, папа начал разбирать двигатель.',
          'Before I had time to call for roadside assistance, Dad started taking the engine apart.',
        ],
        [
          'Zanim zdążyłem zadzwonić po pomoc drogową, tata zaczął rozbierać silnik.',
          'Zanim zdążyłem zadzwonić po pomoc drogową, tata zaczął silnik rozbierać.',
          'Zanim zdążyłem zadzwonić po pomoc drogową, silnik zaczął rozbierać tata.',
          'Zanim zdążyłem po pomoc drogową zadzwonić, tata zaczął rozbierać silnik.',
          'Zanim po pomoc drogową zdążyłem zadzwonić, tata zaczął rozbierać silnik.',
          'Tata zaczął rozbierać silnik, zanim zdążyłem zadzwonić po pomoc drogową.',
          'Tata zaczął rozbierać silnik, zanim zdążyłem po pomoc drogową zadzwonić.',
          'Tata zaczął silnik rozbierać, zanim zdążyłem zadzwonić po pomoc drogową.',
          'Tata, zanim zdążyłem zadzwonić po pomoc drogową, zaczął rozbierać silnik.',
        ],
        'pomocy drogowa rozebrać',
        [
          'Двигатель разбирают долго. Какой вид нужен после zaczął?',
          'Taking an engine apart takes a while. Which aspect follows zaczął?',
        ],
        [
          'Zdążyłem zadzwonić, но zaczął rozbierać: начинают делать, а не сделать. Кто соберёт двигатель обратно, пока не обсуждали.',
          'Zdążyłem zadzwonić, but zaczął rozbierać: zacząć only takes the imperfective. Nobody has mentioned putting the engine back together.',
        ]
      )
    ),
  ],
  [
    easier(
      gap(
        'Szef pisze do Magdy: „Zepsuł ___ się tramwaj? Przecież mieszkasz nad biurem!”',
        ['ci', 'cię', 'twój'],
        0,
        [
          'Трамвай сломался у Магды. По-польски здесь «кому?».',
          'In Polish the tram breaks down “to” somebody. Which case is that?',
        ],
        [
          'Zepsuł ci się tramwaj? – у тебя сломался трамвай? Пострадавший стоит в дательном падеже: ci, а не cię. Отговорка хорошая, адрес неудачный.',
          'Zepsuł ci się tramwaj? Whoever has the problem goes into the dative: ci, not cię. A good excuse, just not at this address.',
        ]
      )
    ),
    gap(
      'Nowi sąsiedzi znają już wszystkich. Zepsuł ___ się zamek i do północy siedzieli na schodach.',
      ['ich', 'nich', 'im'],
      2,
      ['Продолжи ряд: mi, ci, mu, jej, nam…', 'Carry on: mi, ci, mu, jej, nam…'],
      [
        'Zepsuł im się zamek – у них сломался замок: im, дательный падеж. А ich – это «их»: ich zamek. Один вечер на лестнице – и знакомиться больше не с кем.',
        'Zepsuł im się zamek: their lock broke, with im in the dative. Ich is “their” in ich zamek. One evening on the stairs, and you’ve met everybody.',
      ]
    ),
    harder(
      gap(
        'Magda myśli, że to romantyczna kolacja przy świecach, a ___ zwyczajnie zepsuła się lampa.',
        ['Bartek', 'Bartkowi', 'Bartka'],
        1,
        [
          'С местоимением было бы mu. В каком падеже тогда имя?',
          'With a pronoun it would be mu. So which case does his name go into?',
        ],
        [
          'По-русски «у Бартека», а по-польски дательный падеж: Bartkowi zepsuła się lampa. Лишь бы он не починил её до десерта.',
          'In English it’s “Bartek’s lamp”, but in Polish the lamp breaks “to” Bartek, in the dative: Bartkowi zepsuła się lampa. Let’s hope he doesn’t fix it before dessert.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        [
          'Сообщи о неисправности, пока балкон не упал.',
          'Report the fault before the balcony falls off.',
        ],
        [
          'Zgłoś usterkę, zanim balkon spadnie.',
          'Zgłoś usterkę, zanim spadnie balkon.',
          'Zanim balkon spadnie, zgłoś usterkę.',
          'Zanim spadnie balkon, zgłoś usterkę.',
          'Usterkę zgłoś, zanim balkon spadnie.',
          'Usterkę zgłoś, zanim spadnie balkon.',
        ],
        'usterce spadł spada',
        [
          'Балкон ещё держится: падение – дело будущего.',
          'The balcony’s still up there, so the fall is in the future.',
        ],
        [
          'Zgłosić co? – usterkę, без предлога. После zanim здесь будущее: zanim spadnie, хотя по-русски «пока не упал». Цветы с балкона лучше занести.',
          'Zgłosić takes an object straight away: usterkę. After zanim it’s the future here: zanim spadnie. And do bring the flowers in.',
        ]
      )
    ),
    tiles(
      [
        'Сообщаю об этой неисправности уже в пятый раз. Консультант сначала спрашивает, как дети.',
        'I’m reporting this fault for the fifth time now. First the adviser asks how the kids are.',
      ],
      [
        ...sentences(
          [
            'Zgłaszam tę usterkę już piąty raz.',
            'Już piąty raz zgłaszam tę usterkę.',
            'Tę usterkę zgłaszam już piąty raz.',
            'Zgłaszam już piąty raz tę usterkę.',
            'Zgłaszam już tę usterkę piąty raz.',
            'Piąty raz już zgłaszam tę usterkę.',
            'Piąty raz zgłaszam już tę usterkę.',
            'Już piąty raz tę usterkę zgłaszam.',
            'Tę usterkę już piąty raz zgłaszam.',
          ],
          [
            'Konsultant najpierw pyta, co u dzieci.',
            'Konsultant pyta najpierw, co u dzieci.',
            'Najpierw konsultant pyta, co u dzieci.',
          ]
        ),
        'Konsultant najpierw pyta, co u dzieci. Zgłaszam tę usterkę już piąty raz.',
        'Konsultant najpierw pyta, co u dzieci. Już piąty raz zgłaszam tę usterkę.',
      ],
      'dzieciach usterce zgłoszę',
      [
        'Здесь поляки спросят не «как», а «что».',
        '“How are the kids?” doesn’t need a verb in Polish.',
      ],
      [
        'Co u dzieci? – как дети? Так же спрашивают co u ciebie? Zgłaszam – «сообщаю», а zgłoszę – уже «сообщу». К десятому звонку пригласят на свадьбу.',
        'Co u dzieci? is “how are the kids?”, just like co u ciebie? Zgłaszam is “I’m reporting”, while zgłoszę is “I’ll report”. After the tenth call you’re family.',
      ]
    ),
    harder(
      tiles(
        [
          'Бартек заявил об угоне машины, а потом нашёл её на другом этаже парковки.',
          'Bartek reported his car stolen and then found it on another floor of the car park.',
        ],
        [
          'Bartek zgłosił kradzież samochodu, a potem znalazł go na innym piętrze parkingu.',
          'Bartek zgłosił kradzież samochodu, a potem go znalazł na innym piętrze parkingu.',
          'Bartek zgłosił kradzież samochodu, a potem na innym piętrze parkingu go znalazł.',
          'Bartek zgłosił kradzież samochodu, a znalazł go potem na innym piętrze parkingu.',
          'Bartek zgłosił kradzież samochodu, potem znalazł go na innym piętrze parkingu.',
          'Bartek zgłosił kradzież samochodu, potem go znalazł na innym piętrze parkingu.',
          'Kradzież samochodu Bartek zgłosił, a potem znalazł go na innym piętrze parkingu.',
        ],
        'kradzieży ją piętro',
        [
          'Машина – она, а samochód – он. От этого зависит одно короткое слово.',
          'Samochód is masculine, and the little word for “it” has to match.',
        ],
        [
          'Zgłosić kradzież – заявить о краже, снова без предлога. Samochód – он, поэтому znalazł go. Машина всё это время ждала этажом выше.',
          'Zgłosić kradzież: to report a theft. Samochód is masculine, so he found go. The only thing missing was the right floor.',
        ]
      )
    ),
  ],
  [
    easier(
      scene(
        'Co się zmieniło po szkole?',
        {
          lines: [
            ['dzejson', 'Mogę już zostawić buty w przedpokoju?'],
            [
              'karolina',
              'Nasz pies skończył szkołę dla psów. Przestał gryźć buty i dostał dyplom. Dyplom zjadł w drodze do domu.',
            ],
          ],
        },
        ['Zaczął gryźć buty.', 'Nie gryzie już butów.', 'Przestał jeść papier.'],
        1,
        [
          'Чего пёс больше не делает? И что он сделал по дороге?',
          'What doesn’t the dog do any more? And what did he do on the way home?',
        ],
        [
          'Przestał gryźć buty – больше не грызёт ботинки. Бумагу на занятиях, видимо, не проходили.',
          'Przestał gryźć buty: he doesn’t chew shoes any more. Paper, it seems, wasn’t on the course.',
        ]
      )
    ),
    scene(
      'Co się stało z bieżnią numer trzy?',
      {
        lines: [
          ['dzejson', 'Ten pan już trzeci raz prosi o pomoc. Co tu piszą?'],
          [
            'karolina',
            'Kartka na siłowni: „Uwaga! Bieżnia numer trzy przestała się wyłączać. Pana, który na niej biegnie, prosimy o cierpliwość. Serwis będzie za godzinę”.',
          ],
        ],
      },
      ['Nie da się jej wyłączyć.', 'Nie da się jej włączyć.', 'Wyłącza się co pół godziny.'],
      0,
      [
        'Вслушайся в глагол после przestała się. Что перестало работать?',
        'Listen to the verb after przestała się. Which function stopped working?',
      ],
      [
        'Przestała się wyłączać значит «перестала выключаться». Дорожка всё ещё движется, а мастера ждать целый час.',
        'Przestała się wyłączać means “it stopped switching off”. The treadmill is still running and help is an hour away.',
      ]
    ),
    harder(
      scene(
        'Dlaczego druga część zacznie się wcześniej?',
        {
          lines: [
            [
              'karolina',
              'Szanowni Państwo! Z powodu awarii ogrzewania prosimy nie zostawiać płaszczy w szatni. Drugą część koncertu zaczniemy wcześniej, zanim orkiestra przestanie czuć palce. Dyrekcja filharmonii',
            ],
            ['teodor', 'To ja pójdę po płaszcze, a ty zajmij nam miejsca.'],
          ],
        },
        ['Orkiestra miała wypadek.', 'W szatni zabrakło miejsca.', 'Muzykom marzną ręce.'],
        2,
        [
          'Почему зрителей просят оставить пальто при себе?',
          'Why is the audience asked to hold on to their coats?',
        ],
        [
          'Awaria ogrzewania – поломка отопления, а авария на дороге – wypadek. Przestać czuć palce – перестать чувствовать пальцы. Скрипачам это ни к чему.',
          'Awaria ogrzewania: the heating has broken down, and nobody has had an accident. Przestać czuć palce: to lose the feeling in your fingers. Not ideal for a violinist.',
        ]
      )
    ),
  ],
  [
    easier(
      translate(
        ['Телефон наконец перестал звонить.', 'The phone has finally stopped ringing.'],
        [
          'Telefon wreszcie przestał dzwonić',
          'Telefon w końcu przestał dzwonić',
          'Telefon nareszcie przestał dzwonić',
          'Wreszcie telefon przestał dzwonić',
          'W końcu telefon przestał dzwonić',
          'Nareszcie telefon przestał dzwonić',
          'Wreszcie przestał dzwonić telefon',
          'W końcu przestał dzwonić telefon',
          'Nareszcie przestał dzwonić telefon',
          'Telefon przestał wreszcie dzwonić',
          'Telefon przestał w końcu dzwonić',
          'Telefon przestał nareszcie dzwonić',
          'Telefon przestał dzwonić, wreszcie',
          'Telefon przestał dzwonić, w końcu',
          'Telefon przestał dzwonić, nareszcie',
          'Ten telefon wreszcie przestał dzwonić',
          'Ten telefon w końcu przestał dzwonić',
          'Ten telefon nareszcie przestał dzwonić',
          'Wreszcie ten telefon przestał dzwonić',
          'W końcu ten telefon przestał dzwonić',
          'Nareszcie ten telefon przestał dzwonić',
          'Wreszcie przestał dzwonić ten telefon',
          'W końcu przestał dzwonić ten telefon',
          'Nareszcie przestał dzwonić ten telefon',
          'Komórka wreszcie przestała dzwonić',
          'Komórka w końcu przestała dzwonić',
          'Komórka nareszcie przestała dzwonić',
          'Telefon wreszcie ucichł',
          'Telefon w końcu ucichł',
          'Telefon nareszcie ucichł',
          'Telefon wreszcie zamilkł',
          'Telefon w końcu zamilkł',
          'Telefon nareszcie zamilkł',
        ],
        [
          'Dzwonić или zadzwonić? После «перестал» подходит только один глагол.',
          'Dzwonić or zadzwonić? Only one of them can come after “stopped”.',
        ],
        [
          'Przestał dzwonić: после przestać – только несовершенный вид. «Наконец» – wreszcie, w końcu или nareszcie. Пан Рудек выбрал бы nareszcie.',
          'Przestał dzwonić: przestać only takes the imperfective. “Finally” can be wreszcie, w końcu or nareszcie. Pan Rudek would go for nareszcie.',
        ]
      )
    ),
    translate(
      ['Она перестала отвечать на мои сообщения.', 'She’s stopped answering my messages.'],
      [
        'Przestała odpowiadać na moje wiadomości',
        'Ona przestała odpowiadać na moje wiadomości',
        'Przestała mi odpowiadać na wiadomości',
        'Ona przestała mi odpowiadać na wiadomości',
        'Przestała odpowiadać mi na wiadomości',
        'Ona przestała odpowiadać mi na wiadomości',
        'Przestała na moje wiadomości odpowiadać',
        'Na moje wiadomości przestała odpowiadać',
        'Przestała odpisywać na moje wiadomości',
        'Ona przestała odpisywać na moje wiadomości',
        'Przestała mi odpisywać na wiadomości',
        'Ona przestała mi odpisywać na wiadomości',
        'Przestała odpisywać mi na wiadomości',
        'Ona przestała odpisywać mi na wiadomości',
        'Przestała mi odpisywać',
        'Ona przestała mi odpisywać',
        'Przestała odpowiadać na wiadomości ode mnie',
        'Ona przestała odpowiadać na wiadomości ode mnie',
        'Przestała odpisywać na wiadomości ode mnie',
        'Ona przestała odpisywać na wiadomości ode mnie',
        'Przestała odpowiadać na moje SMS-y',
        'Ona przestała odpowiadać na moje SMS-y',
        'Przestała odpisywać na moje SMS-y',
        'Ona przestała odpisywać na moje SMS-y',
        'Przestała mi odpisywać na SMS-y',
        'Ona przestała mi odpisywać na SMS-y',
        'Przestała odpowiadać na moje smsy',
        'Ona przestała odpowiadać na moje smsy',
        'Przestała odpisywać na moje smsy',
        'Ona przestała odpisywać na moje smsy',
        'Przestała mi odpisywać na smsy',
        'Ona przestała mi odpisywać na smsy',
        'Przestała odpowiadać na moje esemesy',
        'Ona przestała odpowiadać na moje esemesy',
        'Przestała odpisywać na moje esemesy',
        'Ona przestała odpisywać na moje esemesy',
        'Już nie odpowiada na moje wiadomości',
        'Ona już nie odpowiada na moje wiadomości',
        'Nie odpowiada już na moje wiadomości',
        'Ona nie odpowiada już na moje wiadomości',
        'Już nie odpisuje na moje wiadomości',
        'Ona już nie odpisuje na moje wiadomości',
        'Nie odpisuje już na moje wiadomości',
        'Ona nie odpisuje już na moje wiadomości',
        'Już mi nie odpisuje',
        'Ona już mi nie odpisuje',
      ],
      [
        'Отвечают «на что?», а вид после «перестала» несовершенный.',
        'In Polish you answer “on” something.',
      ],
      [
        'Odpowiadać na co? – na wiadomości. В переписке говорят и odpisywać. Возможно, сорок сообщений за вечер – это многовато.',
        'Odpowiadać needs na: na wiadomości. For messages there’s also odpisywać, “to write back”. Perhaps forty in one evening was a few too many.',
      ]
    ),
    harder(
      translate(
        [
          'Если ты не перестанешь зевать, я тоже начну.',
          'If you don’t stop yawning, I’ll start too.',
        ],
        [
          'Jeśli nie przestaniesz ziewać, ja też zacznę',
          'Jeśli nie przestaniesz ziewać, to ja też zacznę',
          'Jeśli nie przestaniesz ziewać, też zacznę',
          'Jeśli nie przestaniesz ziewać, to też zacznę',
          'Jeśli nie przestaniesz ziewać, ja też zacznę ziewać',
          'Jeśli nie przestaniesz ziewać, to ja też zacznę ziewać',
          'Jeśli nie przestaniesz ziewać, też zacznę ziewać',
          'Jeśli nie przestaniesz ziewać, to też zacznę ziewać',
          'Jeśli nie przestaniesz ziewać, i ja zacznę',
          'Jeśli nie przestaniesz ziewać, to i ja zacznę',
          'Jeśli nie przestaniesz ziewać, zacznę i ja',
          'Jeśli nie przestaniesz ziewać, to zacznę i ja',
          'Jeśli nie przestaniesz ziewać, zacznę też ja',
          'Jeśli nie przestaniesz ziewać, zacznę też',
          'Jeśli ty nie przestaniesz ziewać, ja też zacznę',
          'Jeśli ty nie przestaniesz ziewać, to ja też zacznę',
          'Jeżeli nie przestaniesz ziewać, ja też zacznę',
          'Jeżeli nie przestaniesz ziewać, to ja też zacznę',
          'Jeżeli nie przestaniesz ziewać, też zacznę',
          'Jeżeli nie przestaniesz ziewać, to też zacznę',
          'Jeżeli nie przestaniesz ziewać, ja też zacznę ziewać',
          'Jeżeli nie przestaniesz ziewać, to ja też zacznę ziewać',
          'Jeżeli nie przestaniesz ziewać, też zacznę ziewać',
          'Jeżeli nie przestaniesz ziewać, to też zacznę ziewać',
          'Jeżeli nie przestaniesz ziewać, i ja zacznę',
          'Jeżeli nie przestaniesz ziewać, to i ja zacznę',
          'Jak nie przestaniesz ziewać, ja też zacznę',
          'Jak nie przestaniesz ziewać, to ja też zacznę',
          'Jak nie przestaniesz ziewać, też zacznę',
          'Jak nie przestaniesz ziewać, to też zacznę',
          'Jak nie przestaniesz ziewać, ja też zacznę ziewać',
          'Jak nie przestaniesz ziewać, to ja też zacznę ziewać',
          'Jak nie przestaniesz ziewać, też zacznę ziewać',
          'Jak nie przestaniesz ziewać, to też zacznę ziewać',
          'Jak nie przestaniesz ziewać, to i ja zacznę',
          'Ja też zacznę, jeśli nie przestaniesz ziewać',
          'Też zacznę, jeśli nie przestaniesz ziewać',
          'Ja też zacznę ziewać, jeśli nie przestaniesz',
          'Też zacznę ziewać, jeśli nie przestaniesz',
          'Ja też zacznę, jeżeli nie przestaniesz ziewać',
          'Ja też zacznę ziewać, jeżeli nie przestaniesz',
          'Też zacznę, jeżeli nie przestaniesz ziewać',
          'Też zacznę ziewać, jeżeli nie przestaniesz',
          'Ja też zacznę, jak nie przestaniesz ziewać',
          'Ja też zacznę ziewać, jak nie przestaniesz',
          'Też zacznę ziewać, jak nie przestaniesz',
          'Przestań ziewać, bo ja też zacznę',
          'Przestań ziewać, bo też zacznę',
          'Przestań ziewać, bo i ja zacznę',
          'Przestań ziewać, bo ja też zacznę ziewać',
          'Jeśli dalej będziesz ziewać, ja też zacznę',
          'Jeśli dalej będziesz ziewać, to ja też zacznę',
          'Jak dalej będziesz ziewać, to ja też zacznę',
        ],
        [
          'Зевать – ziewać. А «перестанешь» и «начну» – это будущее от przestać и zacząć.',
          'To yawn is ziewać. You’ll also need the future of both przestać and zacząć.',
        ],
        [
          'Przestać – przestaniesz, zacząć – zacznę: в будущем основа меняется. А дочитать это, не зевнув, удаётся не всем.',
          'Przestać, przestaniesz; zacząć, zacznę: the stem changes in the future. And Polish uses that future after jeśli, where English says “don’t stop”. Still not yawning?',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['У меня сломался зонт, бежим!', 'My umbrella’s broken, let’s run!'],
        [
          'Zepsuł mi się parasol, biegniemy!',
          'Parasol mi się zepsuł, biegniemy!',
          'Parasol zepsuł mi się, biegniemy!',
          'Biegniemy, zepsuł mi się parasol!',
          'Biegniemy, parasol mi się zepsuł!',
          'Biegniemy, parasol zepsuł mi się!',
        ],
        'zepsuło parasolem biegną',
        [
          'Ни «у меня», ни «мой»: хватит короткого слова перед się.',
          'No word for “my”: one short word before się will do.',
        ],
        [
          'Zepsuł mi się parasol: хозяин зонта – короткое mi, и стоит оно перед się. В сухую погоду зонты почему-то не ломаются.',
          'Zepsuł mi się parasol: the owner is the little mi, and it stands before się. Umbrellas never break on a sunny day.',
        ]
      )
    ),
    tiles(
      [
        'Сосед купил гриль побольше, и у меня сразу испортилось настроение.',
        'The neighbour bought a bigger barbecue, and my good mood was gone at once.',
      ],
      [
        'Sąsiad kupił większy grill i od razu zepsuł mi się humor.',
        'Sąsiad kupił większy grill i od razu humor mi się zepsuł.',
        'Sąsiad kupił większy grill i od razu mi się zepsuł humor.',
        'Sąsiad kupił większy grill i od razu mi się humor zepsuł.',
        'Sąsiad kupił większy grill i od razu humor zepsuł mi się.',
        'Sąsiad kupił większy grill i humor od razu mi się zepsuł.',
        'Sąsiad kupił większy grill i humor od razu zepsuł mi się.',
        'Sąsiad kupił większy grill i humor mi się od razu zepsuł.',
        'Sąsiad kupił większy grill i humor mi się zepsuł od razu.',
        'Sąsiad kupił większy grill i humor zepsuł mi się od razu.',
        'Sąsiad kupił większy grill i zepsuł mi się od razu humor.',
        'Sąsiad kupił większy grill i zepsuł mi się humor od razu.',
        'Sąsiad kupił większy grill i mi się od razu zepsuł humor.',
        'Sąsiad kupił większy grill i mi się od razu humor zepsuł.',
        'Sąsiad kupił większy grill i mi się zepsuł humor od razu.',
        'Sąsiad kupił większy grill i mi się humor od razu zepsuł.',
      ],
      'zepsuło większe humoru',
      ['Humor здесь – не юмор, а настроение.', 'Humor isn’t a joke here: it’s your mood.'],
      [
        'Zepsuł mi się humor – у меня испортилось настроение. Так же говорят о погоде: zepsuła się pogoda. Сосед, кстати, ни о чём не догадывается.',
        'Zepsuł mi się humor: my good mood has gone. The weather can go the same way: zepsuła się pogoda. The neighbour has no idea.',
      ]
    ),
    harder(
      tiles(
        [
          'У нас сломался холодильник, а вместе с ним испортилось всё, что было внутри.',
          'Our fridge has broken down, and everything inside has gone off with it.',
        ],
        [
          'Zepsuła nam się lodówka, a razem z nią wszystko, co było w środku.',
          'Zepsuła nam się lodówka, a razem z nią wszystko, co w środku było.',
          'Zepsuła nam się lodówka, a z nią razem wszystko, co było w środku.',
          'Zepsuła nam się lodówka, a wszystko, co było w środku, razem z nią.',
          'Zepsuła nam się lodówka, a wszystko, co w środku było, razem z nią.',
          'Zepsuła nam się lodówka, razem z nią wszystko, co było w środku.',
          'Zepsuła nam się lodówka, a z nią wszystko, co było w środku.',
          'Zepsuła nam się lodówka, a z nią wszystko, co w środku było.',
          'Zepsuła nam się lodówka, a razem z nią wszystko, co w środku.',
          'Lodówka nam się zepsuła, a razem z nią wszystko, co było w środku.',
          'Lodówka nam się zepsuła, a razem z nią wszystko, co w środku było.',
          'Lodówka nam się zepsuła, a wszystko, co było w środku, razem z nią.',
          'Lodówka nam się zepsuła, a z nią wszystko, co było w środku.',
          'Lodówka zepsuła nam się, a razem z nią wszystko, co było w środku.',
          'Nam się zepsuła lodówka, a razem z nią wszystko, co było w środku.',
          'Nam się lodówka zepsuła, a razem z nią wszystko, co było w środku.',
          'Zepsuła się nam lodówka, a razem z nią wszystko, co było w środku.',
          'Lodówka się nam zepsuła, a razem z nią wszystko, co było w środku.',
          'Lodówka zepsuła się nam, a razem z nią wszystko, co było w środku.',
        ],
        'nim zepsuł środek',
        [
          'Польскому хватит одного глагола и на холодильник, и на сыр.',
          'Polish needs just one verb for both the fridge and the cheese.',
        ],
        [
          'Zepsuć się – и сломаться, и испортиться: lodówka się zepsuła, mleko się zepsuło. Lodówka – она, поэтому razem z nią.',
          'Zepsuć się is both “to break down” and “to go off”: lodówka się zepsuła, mleko się zepsuło. Lodówka is feminine, so it’s razem z nią.',
        ]
      )
    ),
  ],
  [
    easier(
      scene(
        'Dlaczego Dzejson zaprasza dziś tylko łysych?',
        {
          listen:
            'Siema, tu Dzejson! Zepsuły mi się wszystkie suszarki. Dziś zapraszam tylko łysych!',
          actor: 'dzejson',
        },
        ['Umieją naprawić suszarkę.', 'Ma dla nich nowe suszarki.', 'Nie trzeba im suszyć włosów.'],
        2,
        ['Зачем парикмахеру фен?', 'What does a hairdresser need a hairdryer for?'],
        [
          'Zepsuły mi się suszarki: фенов много, поэтому zepsuły. Потолок Рудека не прошёл для них даром, а лысину сушить не нужно.',
          'Zepsuły mi się suszarki: several hairdryers, so the verb is plural. Rudek’s ceiling was too much for them, and a bald head dries by itself.',
        ]
      )
    ),
    scene(
      'Dlaczego Teodor nadal stoi na peronie?',
      {
        listen:
          'Dzień dobry, chciałbym zgłosić usterkę. Zegar na peronie spóźnia się o cztery sekundy. Sprawdzałem to całą godzinę. Niestety w tym czasie odjechał mój pociąg.',
        actor: 'teodor',
      },
      [
        'Za długo sprawdzał zegar.',
        'Zegar spóźnia się o godzinę.',
        'Jego pociąg jeszcze nie przyjechał.',
      ],
      0,
      [
        'Четыре секунды – мелочь. А сколько он их проверял?',
        'Four seconds is nothing. But how long did he spend checking?',
      ],
      [
        'Zegar się spóźnia – часы отстают. Всего на четыре секунды, но проверял их Теодор целый час, а поезд ушёл вовремя.',
        'A clock can spóźniać się too: it runs slow. Only by four seconds, but Teodor spent an hour on them, and the train left on time.',
      ]
    ),
    harder(
      scene(
        'Co zrobił hydraulik?',
        {
          listen:
            'Zadzwoniłem po hydraulika. Zacząłem mu opowiadać o historii wodociągów i nie mogłem przestać. Po trzech godzinach podziękował za wykład i poszedł. A kran cieknie dalej.',
          actor: 'professor',
        },
        [
          'Naprawił kran i poszedł.',
          'Długo słuchał profesora.',
          'Opowiedział profesorowi o rurach.',
        ],
        1,
        ['Кто рассказывал, а кто благодарил?', 'Who did the talking, and who said thank you?'],
        [
          'Podziękował za wykład – поблагодарил за лекцию: три часа он только слушал. Теперь он знает всё о римских акведуках, а кран всё ещё течёт.',
          'Podziękował za wykład: he said thank you for the lecture, so for three hours he just listened. He knows all about Roman aqueducts now, and the tap’s still leaking.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Перестаньте целоваться, зелёный свет!', 'Stop kissing, the light’s green!'],
        [
          'Przestańcie się całować, jest zielone!',
          'Przestańcie całować się, jest zielone!',
          'Przestańcie się całować, zielone!',
          'Jest zielone, przestańcie się całować!',
          'Jest zielone, przestańcie całować się!',
          'Zielone, przestańcie się całować!',
          'Przestańcie się całować, zielone jest!',
          'Zielone jest, przestańcie się całować!',
        ],
        'przestali całują zielony',
        ['Свет по-польски – оно: światło.', 'The light is neuter in Polish: światło.'],
        [
          'Przestań – одному, przestańcie – двоим и больше: в одиночку не целуются. Zielone – это zielone światło, зелёный свет.',
          'Przestań is for one person, przestańcie for two or more, and kissing takes two. Zielone is short for zielone światło.',
        ]
      )
    ),
    tiles(
      [
        'Когда ты наконец перестанешь искать отговорки и начнёшь искать носки?',
        'When will you finally stop looking for excuses and start looking for your socks?',
      ],
      [
        'Kiedy wreszcie przestaniesz szukać wymówek i zaczniesz szukać skarpetek?',
        'Kiedy przestaniesz wreszcie szukać wymówek i zaczniesz szukać skarpetek?',
        'Kiedy przestaniesz szukać wymówek i wreszcie zaczniesz szukać skarpetek?',
        'Kiedy przestaniesz szukać wymówek i zaczniesz wreszcie szukać skarpetek?',
        'Kiedy wreszcie zaczniesz szukać skarpetek i przestaniesz szukać wymówek?',
        'Kiedy zaczniesz wreszcie szukać skarpetek i przestaniesz szukać wymówek?',
        'Kiedy zaczniesz szukać skarpetek i wreszcie przestaniesz szukać wymówek?',
        'Kiedy zaczniesz szukać skarpetek i przestaniesz wreszcie szukać wymówek?',
      ],
      'wymówkami skarpetkach poszukać',
      ['По-польски ищут не «что», а «чего».', 'Szukać takes the same case as nie ma.'],
      [
        'Szukać чего? – родительный падеж: wymówek, skarpetek. Окончания нет, зато появляется e: wymówka – wymówek. А второй носок всё равно не найдётся.',
        'Szukać takes the genitive: wymówek, skarpetek. There’s no ending, but an e slips in: wymówka, wymówek. The second sock won’t turn up anyway.',
      ]
    ),
    harder(
      tiles(
        [
          'С тех пор как я начала готовить, муж перестал жаловаться на столовую на работе.',
          'Since I started cooking, my husband has stopped complaining about the canteen at work.',
        ],
        [
          'Odkąd zaczęłam gotować, mąż przestał narzekać na stołówkę w pracy.',
          'Odkąd zaczęłam gotować, mąż przestał na stołówkę w pracy narzekać.',
          'Odkąd zaczęłam gotować, mąż na stołówkę w pracy przestał narzekać.',
          'Odkąd zaczęłam gotować, mąż przestał narzekać w pracy na stołówkę.',
          'Odkąd zaczęłam gotować, mąż przestał w pracy narzekać na stołówkę.',
          'Odkąd zaczęłam gotować, mąż w pracy przestał narzekać na stołówkę.',
          'Odkąd zaczęłam gotować, na stołówkę w pracy mąż przestał narzekać.',
          'Mąż przestał narzekać na stołówkę w pracy, odkąd zaczęłam gotować.',
          'Mąż, odkąd zaczęłam gotować, przestał narzekać na stołówkę w pracy.',
        ],
        'ugotować stołówce narzeka',
        [
          'Начинают и перестают делать, а не сделать.',
          'Start cooking, stop complaining: both need the same aspect.',
        ],
        [
          'Odkąd – с тех пор как. Narzekać na co? – na stołówkę, винительный падеж. И это, увы, не комплимент.',
          'Odkąd: since the moment when. Narzekać na takes the accusative: na stołówkę. It isn’t quite a compliment.',
        ]
      )
    ),
  ],
  [
    easier(
      write(
        [
          'По дороге что-то сломалось. Объясни, что именно, и попроси начинать без тебя.',
          'Something has broken down on the way. Say what, and tell them to start without you.',
        ],
        'Zepsuł mi się rower! Zacznijcie beze mnie.',
        'Tell Karolina that something has broken down on the way (a bike, a car, a bus, anything at all) and that the friends should start without the learner.',
        ['Сначала Zepsuł mi się…, потом Zacznijcie…', 'First Zepsuł mi się…, then Zacznijcie…'],
        [
          'Глагол согласуется с вещью: zepsuł się rower, zepsuła się taksówka. «Без меня» – beze mnie: перед mnie у bez появляется лишнее e.',
          'The verb agrees with the thing: zepsuł się rower, zepsuła się taksówka. “Without me” is beze mnie: before mnie, bez gets an extra e.',
        ],
        [['karolina', 'Pizza stygnie, film czeka, a ciebie nie ma! Co się stało?']]
      )
    ),
    write(
      [
        'Бочана икает перед самым концертом. Посоветуй, что ей делать.',
        'Bociana has the hiccups just before a concert. Tell her what to do.',
      ],
      'Przestań na chwilę mówić i powoli wypij szklankę wody. A na wszelki wypadek zadzwoń po lekarza!',
      'Bociana has the hiccups and has to sing in an hour. Give her at least one piece of advice on how to stop them. Serious or silly advice is fine.',
      ['Przestań… Wypij… Policz… Zadzwoń po…', 'Przestań… Wypij… Policz… Zadzwoń po…'],
      [
        'Совет другу – повелительное наклонение: przestań, wypij, policz. Говорят, помогает и хороший испуг, но только не перед концертом.',
        'Advice to a friend takes the imperative: przestań, wypij, policz. A good fright is said to help too, but not right before a concert.',
      ],
      [['bociana', 'Zaczęłam czkać i nie mogę przestać! A za godzinę śpiewam! Co robić?']]
    ),
    harder(
      write(
        [
          'Новый телевизор сам включается в три часа ночи. Напиши в магазин: что случилось, когда это началось и чего ты хочешь.',
          'Your new TV turns itself on at three in the morning. Write to the shop: what’s wrong, when it started and what you want them to do.',
        ],
        'Dzień dobry! Zgłaszam usterkę: mój nowy telewizor od poniedziałku sam się włącza o trzeciej w nocy i nie chce przestać grać. Na dodatek wybiera same horrory. Proszę o wymianę albo o zwrot pieniędzy.',
        'Write a message to the shop where the learner bought a new television. It switches itself on at three in the morning. Say what is wrong, when it started, and what the shop should do (repair it, replace it, give the money back or send somebody). Two to four sentences are enough.',
        [
          'Начни с Dzień dobry, chciałbym zgłosić… или chciałabym. «Сам включается» – sam się włącza.',
          'Start with Dzień dobry, chciałbym zgłosić… or chciałabym. “Turns itself on” is sam się włącza.',
        ],
        [
          'Od poniedziałku – с понедельника, и глагол в настоящем времени: sam się włącza. А просят так: proszę o naprawę, o wymianę, o zwrot pieniędzy.',
          'Od poniedziałku, “since Monday”, goes with the present in Polish: sam się włącza. And you ask with proszę o: o naprawę, o wymianę, o zwrot pieniędzy.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Дорогая, у меня насморк. Вызови священника!', 'Darling, I’ve got a cold. Call a priest!'],
        [
          'Kochanie, mam katar. Zadzwoń po księdza!',
          'Kochanie, zadzwoń po księdza! Mam katar.',
          'Mam katar, kochanie. Zadzwoń po księdza!',
          'Mam katar. Zadzwoń po księdza, kochanie!',
          'Zadzwoń po księdza, kochanie! Mam katar.',
          'Zadzwoń po księdza! Mam katar, kochanie.',
        ],
        'ksiądz księdzu kataru',
        [
          'У слова ksiądz меняется и середина, а не только конец.',
          'Ksiądz changes in the middle too, not just at the end.',
        ],
        [
          'Ksiądz – po księdza: ą превращается в ę, как в mąż – męża. Священника зовут к умирающим, а мужской насморк – дело серьёзное.',
          'Ksiądz, po księdza: ą turns into ę, just like mąż, męża. A priest is called for the dying, and a man with a cold is always dying.',
        ]
      )
    ),
    tiles(
      [
        'Дочь вызвала бабушку, потому что я выключила ей мультик.',
        'My daughter called in Gran because I switched off her cartoon.',
      ],
      [
        'Córka zadzwoniła po babcię, bo wyłączyłam jej bajkę.',
        'Córka zadzwoniła po babcię, bo jej wyłączyłam bajkę.',
        'Córka zadzwoniła po babcię, bo jej bajkę wyłączyłam.',
        'Córka zadzwoniła po babcię, bo bajkę jej wyłączyłam.',
        'Córka po babcię zadzwoniła, bo wyłączyłam jej bajkę.',
        'Po babcię zadzwoniła córka, bo wyłączyłam jej bajkę.',
      ],
      'babci ją bajka',
      [
        'Бабушка нужна здесь, и срочно. Какой падеж после po?',
        'Gran’s needed here, and fast. Which case comes after po?',
      ],
      [
        'Zadzwonić po babcię – чтобы приехала. Zadzwonić do babci – просто поговорить, но тут срочно нужен адвокат.',
        'Zadzwonić po babcię gets her to come over. Zadzwonić do babci would only be for a chat, and this girl needs a lawyer.',
      ]
    ),
    harder(
      tiles(
        [
          'Я вызову электрика, если окажется, что мы оплатили счёт за электричество.',
          'I’ll call an electrician if it turns out that we’ve paid the electricity bill.',
        ],
        [
          'Zadzwonię po elektryka, jeśli się okaże, że zapłaciliśmy rachunek za prąd.',
          'Zadzwonię po elektryka, jeśli okaże się, że zapłaciliśmy rachunek za prąd.',
          'Zadzwonię po elektryka, jeśli się okaże, że rachunek za prąd zapłaciliśmy.',
          'Zadzwonię po elektryka, jeśli okaże się, że rachunek za prąd zapłaciliśmy.',
          'Zadzwonię po elektryka, jeśli się okaże, że zapłaciliśmy za prąd.',
          'Zadzwonię po elektryka, jeśli okaże się, że zapłaciliśmy za prąd.',
          'Zadzwonię po elektryka, jeśli się okaże, że za prąd zapłaciliśmy.',
          'Zadzwonię po elektryka, jeśli okaże się, że za prąd zapłaciliśmy.',
          'Po elektryka zadzwonię, jeśli się okaże, że zapłaciliśmy rachunek za prąd.',
          'Po elektryka zadzwonię, jeśli okaże się, że zapłaciliśmy rachunek za prąd.',
          'Jeśli się okaże, że zapłaciliśmy rachunek za prąd, zadzwonię po elektryka.',
          'Jeśli okaże się, że zapłaciliśmy rachunek za prąd, zadzwonię po elektryka.',
          'Jeśli się okaże, że rachunek za prąd zapłaciliśmy, zadzwonię po elektryka.',
          'Jeśli okaże się, że rachunek za prąd zapłaciliśmy, zadzwonię po elektryka.',
          'Jeśli się okaże, że zapłaciliśmy za prąd, zadzwonię po elektryka.',
          'Jeśli okaże się, że zapłaciliśmy za prąd, zadzwonię po elektryka.',
        ],
        'okazało rachunku prądu',
        [
          'Здесь два будущих: «вызову» и «окажется».',
          'English says “if it turns out”, but Polish puts that in the future.',
        ],
        [
          'Okazać się – оказаться: jeśli się okaże. Rachunek за что? – za prąd, винительный падеж. Иногда весь ремонт – один банковский перевод.',
          'Okazać się is “to turn out”, and after jeśli it goes into the future: jeśli się okaże. A bill for something is a rachunek za: za prąd. Sometimes a bank transfer is the whole repair.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  biegnie: ['бежит', 'is running'],
  bieżnia: ['беговая дорожка', 'the treadmill'],
  bieżnią: ['беговой дорожкой', 'the treadmill'],
  'całą godzinę': ['целый час', 'a whole hour'],
  'ciebie nie ma': ['тебя нет', 'you’re not here'],
  'do magdy': ['Магде', 'to Magda'],
  dostał: ['получил', 'got'],
  'druga część': ['вторая часть', 'the second half'],
  'drugą część koncertu': ['вторую часть концерта', 'the second half of the concert'],
  dyplom: ['диплом', 'a diploma'],
  'dyrekcja filharmonii': ['дирекция филармонии', 'the concert hall management'],
  'historii wodociągów': ['истории водопровода', 'the history of water pipes'],
  'i poszedł': ['и ушёл', 'and left'],
  lampa: ['лампа', 'the lamp'],
  łysych: ['лысых', 'bald people'],
  'na niej': ['на ней', 'on it'],
  'nad biurem': ['над офисом', 'above the office'],
  'nasz pies': ['наш пёс', 'our dog'],
  'nie mogę przestać': ['не могу перестать', 'I can’t stop'],
  'nie mogłem przestać': ['не мог остановиться', 'I couldn’t stop'],
  nowi: ['новые', 'new'],
  'pana, który': ['мужчину, который', 'the man who'],
  peronie: ['платформе', 'the platform'],
  piszą: ['пишут', 'write, say'],
  pizza: ['пицца', 'the pizza'],
  płaszczy: ['пальто', 'coats'],
  'po płaszcze': ['за пальто', 'to get the coats'],
  'po szkole': ['после школы', 'after school'],
  'po trzech godzinach': ['через три часа', 'after three hours'],
  'podziękował za wykład': ['поблагодарил за лекцию', 'he thanked me for the lecture'],
  'prosimy o cierpliwość': ['просим набраться терпения', 'please be patient'],
  'przestanie czuć palce': ['перестанет чувствовать пальцы', 'loses the feeling in its fingers'],
  'przestał gryźć': ['перестал грызть', 'stopped chewing'],
  'przestała się wyłączać': ['перестала выключаться', 'has stopped switching off'],
  'przy świecach': ['при свечах', 'by candlelight'],
  'romantyczna kolacja': ['романтический ужин', 'a romantic dinner'],
  serwis: ['сервис, мастера', 'the service team'],
  siedzieli: ['сидели', 'sat'],
  skończył: ['закончил', 'finished'],
  sprawdzałem: ['я проверял', 'I was checking'],
  'spóźnia się o cztery sekundy': ['отстаёт на четыре секунды', 'is four seconds slow'],
  'szanowni państwo': ['уважаемые дамы и господа', 'ladies and gentlemen'],
  szatni: ['гардеробе', 'the cloakroom'],
  'szkołę dla psów': ['собачью школу', 'dog school'],
  'ten pan': ['этот мужчина', 'this man'],
  'w drodze do domu': ['по дороге домой', 'on the way home'],
  'w tym czasie': ['за это время', 'in the meantime'],
  'z powodu awarii ogrzewania': ['из-за поломки отопления', 'because the heating has broken down'],
  zaczniemy: ['начнём', 'we’ll start'],
  'zacząłem mu opowiadać': ['я начал ему рассказывать', 'I started telling him'],
  'zaczęłam czkać': ['я начала икать', 'I’ve got the hiccups'],
  'zadzwoniłem po hydraulika': ['я вызвал сантехника', 'I called a plumber'],
  'zajmij nam miejsca': ['займи нам места', 'save us some seats'],
  zegar: ['часы', 'the clock'],
  zepsuła: ['сломалась', 'broke'],
  'zepsuły mi się wszystkie suszarki': [
    'у меня сломались все фены',
    'all my hairdryers have broken',
  ],
  'znają już wszystkich': ['уже всех знают', 'already know everybody'],
  zostawiać: ['оставлять', 'to leave'],
  zwyczajnie: ['просто', 'simply'],
};
