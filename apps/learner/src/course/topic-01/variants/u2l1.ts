import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // dopiero: not earlier
  [
    easier(
      meaning(
        'Kiedy Szarlotka może otworzyć pierwszy prezent?',
        {
          lines: [
            ['szarlotka', 'A jak otworzę tylko jeden, zanim zjemy obiad?'],
            ['karolina', 'Prezenty otwieramy dopiero wieczorem!'],
          ],
        },
        'dopiero',
        ['Zaraz, przed obiadem.', 'Zaraz po obiedzie.', 'Wieczorem.'],
        2,
        [
          'Сначала предлагают открыть один подарок. Какое условие ставит Каролина?',
          'The request is to open just one present. What condition does Karolina set?',
        ],
        [
          'Dopiero wieczorem – только вечером, не раньше. Tylko jeden – другое «только»: один и не больше.',
          'Dopiero wieczorem: not until this evening. Tylko jeden is a different “only”: one and no more.',
        ]
      )
    ),
    meaning(
      'Co Karolina mówi o trasie autokaru?',
      {
        lines: [
          ['dzejson', 'Teraz nie wysiadam. Skorzystam z toalety na następnej stacji.'],
          ['karolina', 'Następna toaleta jest dopiero za pięćdziesiąt kilometrów.'],
        ],
      },
      'dopiero',
      [
        'Do następnej toalety jest aż pięćdziesiąt kilometrów.',
        'Pięćdziesiąt kilometrów temu minęli ostatnią toaletę.',
        'Do następnej toalety zostało jeszcze piętnaście kilometrów.',
      ],
      0,
      ['Вслушайся в число после dopiero za.', 'Listen for the number after dopiero za.'],
      [
        'Dopiero говорит и о расстоянии: ближе пятидесяти километров туалета нет. Придётся потерпеть.',
        'Dopiero works for distance too: no toilet for another fifty kilometres. Cross your legs!',
      ]
    ),
    harder(
      meaning(
        'Co mówi Bociana o egzaminie?',
        {
          lines: [
            ['dzejson', 'Ja zdałem za trzecim razem. A ty?'],
            [
              'bociana',
              'Egzamin na prawo jazdy zdałam dopiero za piątym razem. Egzaminator płakał ze szczęścia.',
            ],
          ],
        },
        'dopiero',
        ['Nie zdała pięć razy z rzędu.', 'Nie zdała cztery razy.', 'Nie zdała tylko trzy razy.'],
        1,
        ['Сколько попыток было до удачной?', 'How many attempts came before the lucky one?'],
        [
          'Dopiero za piątym razem – только с пятого раза. Значит, до этого было четыре неудачи.',
          'Dopiero za piątym razem: not until the fifth attempt. So four went wrong before that.',
        ]
      )
    ),
  ],
  // jeszcze: the old state goes on
  [
    easier(
      gap(
        'Mleko jest po terminie, ale ___ dobre. Chyba.',
        ['jeszcze', 'już', 'dopiero'],
        0,
        ['Понюхай. Можно пить?', 'Give it a sniff. Is it all right to drink?'],
        [
          'Срок годности вышел, но молоко не испортилось: jeszcze dobre. Когда прокиснет, скажем już kwaśne – уже кислое.',
          'It’s past its date, but it hasn’t gone off: jeszcze dobre. Once it has, it’ll be już kwaśne, already sour.',
        ]
      )
    ),
    gap(
      'Na zdjęciu z liceum tata ma ___ włosy. Dziś jest łysy jak kolano.',
      ['dopiero', 'jeszcze', 'już'],
      1,
      ['Что стало с папиной причёской потом?', 'What happened to Dad’s hair later on?'],
      [
        'Тогда волосы ещё были: ma jeszcze włosy. Łysy jak kolano – лысый как коленка.',
        'He still had hair back then: ma jeszcze włosy. A Polish bald head is like a knee, not a coot.',
      ]
    ),
    harder(
      gap(
        'Generał ma sześćdziesiąt lat, ale dla mamy jest ___ za młody, żeby wracać po dziesiątej.',
        ['już', 'dopiero', 'jeszcze'],
        2,
        ['Мама заметила, что сын вырос?', 'Has his mum noticed that he’s grown up?'],
        [
          'Молодость проходит, старость приходит. Поэтому jeszcze za młody – ещё слишком молод, но już za stary – уже слишком стар.',
          'You start out young and end up old. So it’s jeszcze za młody, “still too young”, but już za stary, “already too old”.',
        ]
      )
    ),
  ],
  // jeszcze with a verb
  [
    easier(
      tiles(
        ['Подожди, я ещё ищу ботинки!', 'Wait, I’m still looking for my shoes!'],
        [
          'Poczekaj, jeszcze szukam butów!',
          'Poczekaj, szukam jeszcze butów!',
          'Poczekaj, jeszcze butów szukam!',
          'Poczekaj, butów jeszcze szukam!',
          'Poczekaj, szukam butów jeszcze!',
          'Jeszcze szukam butów, poczekaj!',
          'Szukam jeszcze butów, poczekaj!',
          'Jeszcze butów szukam, poczekaj!',
        ],
        'już buty szukać',
        ['Поиски не закончились.', 'The search isn’t over.'],
        [
          'Jeszcze szukam – ещё ищу. Już szukam – «сейчас найду»: поиски только начались. Искать чего? – butów.',
          'Jeszcze szukam: still at it. Już szukam is “I’m on it”: the search has only just begun. Szukać takes the genitive: butów.',
        ]
      )
    ),
    tiles(
      [
        'Молодые уже спят, а бабушка ещё танцует!',
        'The newlyweds are already asleep, and Grandma’s still dancing!',
      ],
      [
        'Młodzi już śpią, a babcia jeszcze tańczy!',
        'Młodzi już śpią, a babcia tańczy jeszcze!',
        'Młodzi śpią już, a babcia jeszcze tańczy!',
        'Młodzi śpią już, a babcia tańczy jeszcze!',
        'Młodzi już śpią, babcia jeszcze tańczy!',
        'Babcia jeszcze tańczy, a młodzi już śpią!',
        'Babcia jeszcze tańczy, a młodzi śpią już!',
        'Babcia tańczy jeszcze, a młodzi już śpią!',
        'Babcia tańczy jeszcze, a młodzi śpią już!',
      ],
      'młodych śpię tańczą',
      ['Свадьба. Кто устал, а кто нет?', 'It’s a wedding. Who’s worn out, and who isn’t?'],
      [
        'Już – началось: молодые уснули. Jeszcze – не закончилось: бабушка танцует дальше.',
        'Już: it has begun, and the couple are asleep. Jeszcze: it isn’t over, and Grandma dances on.',
      ]
    ),
    harder(
      tiles(
        [
          'Не выбрасывай эти провода! Не знаю, для чего они, но ещё пригодятся.',
          'Don’t throw those cables away! I don’t know what they’re for, but they’ll come in handy yet.',
        ],
        [
          'Nie wyrzucaj tych kabli! Nie wiem, do czego są, ale jeszcze się przydadzą.',
          'Nie wyrzucaj tych kabli! Nie wiem, do czego są, ale przydadzą się jeszcze.',
          'Nie wyrzucaj tych kabli! Nie wiem, do czego są, ale się jeszcze przydadzą.',
          'Nie wyrzucaj tych kabli! Nie wiem, do czego są, ale jeszcze przydadzą się.',
          'Tych kabli nie wyrzucaj! Nie wiem, do czego są, ale jeszcze się przydadzą.',
          'Tych kabli nie wyrzucaj! Nie wiem, do czego są, ale przydadzą się jeszcze.',
          'Tych kabli nie wyrzucaj! Nie wiem, do czego są, ale się jeszcze przydadzą.',
          'Nie wyrzucaj tych kabli! Do czego są, nie wiem, ale jeszcze się przydadzą.',
          'Nie wyrzucaj tych kabli! Do czego są, nie wiem, ale przydadzą się jeszcze.',
          'Nie wyrzucaj tych kabli! Nie wiem do czego, ale jeszcze się przydadzą.',
          'Nie wyrzucaj tych kabli! Nie wiem do czego, ale przydadzą się jeszcze.',
          'Nie wyrzucaj tych kabli! Nie wiem do czego, ale się jeszcze przydadzą.',
        ],
        'kable dla przydać',
        [
          'По-польски здесь «не выбрасывай чего?», а не «что?».',
          'After nie, the cables go into the genitive.',
        ],
        [
          'Здесь jeszcze смотрит в будущее: jeszcze się przyda – девиз любой коробки с проводами. А «для чего» – do czego, без dla.',
          'Here jeszcze looks to the future: jeszcze się przyda is the motto of every box of old cables. And “what for” is do czego, not dla czego.',
        ]
      )
    ),
  ],
  // jeszcze: it has not stopped
  [
    easier(
      meaning(
        'Co mówi pan Rudek kelnerowi?',
        { lines: [['rudek', 'Proszę zostawić talerz. Jeszcze jem.']] },
        'jeszcze',
        ['Nie zacząłem jeść.', 'Nie skończyłem jeść.', 'Nie chcę jeść.'],
        1,
        ['Тарелка уже пустая?', 'Is the plate empty?'],
        [
          'Jeszcze jem – я ещё ем. Когда обед закончен, говорят już zjadłem.',
          'Jeszcze jem: I’m still eating. When the meal is over, it’s już zjadłem.',
        ]
      )
    ),
    meaning(
      'Co znaczy „jeszcze wysyłają”?',
      { context: 'W tym urzędzie jeszcze wysyłają faksy.' },
      'jeszcze',
      [
        'Robili to dawniej i nadal to robią.',
        'Robili to dawniej, ale przestali.',
        'Zaczną to robić w przyszłym roku.',
      ],
      0,
      ['Факсы появились давно. А сейчас?', 'Faxes have been around for ages. And today?'],
      [
        'Jeszcze wysyłają: отправляли раньше и до сих пор отправляют. Если бы перестали, было бы już nie wysyłają.',
        'Jeszcze wysyłają: they used to and they still do. If they had stopped, it would be już nie wysyłają.',
      ]
    ),
    harder(
      meaning(
        'Jak poszło zebranie?',
        {
          lines: [
            ['karolina', 'I jak zebranie, Teodorze?'],
            [
              'teodor',
              'Zaczęliśmy o ósmej. O jedenastej jeszcze omawialiśmy pierwszy punkt: kolor krzeseł.',
            ],
          ],
        },
        'jeszcze',
        [
          'Pierwszy punkt zaczęli omawiać o jedenastej.',
          'Pierwszy punkt skończyli przed jedenastą.',
          'Trzy godziny nie wystarczyły na pierwszy punkt.',
        ],
        2,
        [
          'Во сколько начали и докуда дошли к одиннадцати?',
          'When did they start, and how far had they got by eleven?',
        ],
        [
          'Начали в восемь, а в одиннадцать всё ещё обсуждали стулья: jeszcze omawialiśmy. Три часа, и ни одного решения.',
          'They began at eight and were still on the chairs at eleven: jeszcze omawialiśmy. Three hours, no decision.',
        ]
      )
    ),
  ],
  // już nie: it is over
  [
    easier(
      gap(
        'Nie bój się! Dinozaury ___ nie żyją.',
        ['jeszcze', 'dopiero', 'już'],
        2,
        ['Динозавры – это прошлое или будущее?', 'Are dinosaurs the past or the future?'],
        [
          'Динозавры жили давно, а теперь их нет: już nie żyją. Jeszcze nie значило бы, что они только появятся.',
          'They lived long ago, and now they’re gone: już nie żyją. Jeszcze nie would mean they’re still to come.',
        ]
      )
    ),
    gap(
      'Zapisz mój nowy numer, starego ___ nie używam. Dzwonił na niego tylko bank.',
      ['już', 'jeszcze', 'dopiero'],
      0,
      ['Каким номером пользовались раньше?', 'Which number was in use before?'],
      [
        'Старый номер остался в прошлом: już nie używam. Jeszcze nie używam подошло бы к новому, пока он не работает.',
        'The old number is history: już nie używam. Jeszcze nie używam would suit a new one that isn’t active yet.',
      ]
    ),
    harder(
      gap(
        'Wujek obejrzał film z wesela i obiecał, że ___ nigdy nie weźmie mikrofonu do ręki.',
        ['jeszcze', 'już', 'dopiero'],
        1,
        ['Дядя обещает что-то на будущее.', 'His promise is about the future.'],
        [
          'Już nigdy – больше никогда. Jeszcze nigdy – ещё ни разу, обычно о прошлом: jeszcze nigdy nie śpiewał.',
          'Już nigdy means “never again”. Jeszcze nigdy, “never before”, usually looks back: jeszcze nigdy nie śpiewał.',
        ]
      )
    ),
  ],
  // dopiero: later than one would like
  [
    easier(
      tiles(
        [
          'По утрам я разговариваю только после кофе.',
          'I don’t talk in the morning until I’ve had my coffee.',
        ],
        [
          'Rano rozmawiam dopiero po kawie.',
          'Rozmawiam rano dopiero po kawie.',
          'Rano dopiero po kawie rozmawiam.',
          'Dopiero po kawie rozmawiam rano.',
          'Rano rozmawiam po kawie dopiero.',
        ],
        'kawę rozmawia jeszcze',
        ['После po слово kawa меняет окончание.', 'Kawa changes its ending after po.'],
        [
          'Dopiero po kawie – только после кофе, не раньше. Po в значении «после» требует местного падежа: po kawie, po obiedzie.',
          'Dopiero po kawie: not until after coffee. When po means “after”, it takes the locative: po kawie, po obiedzie.',
        ]
      )
    ),
    tiles(
      ['И ты говоришь мне это только сейчас?!', 'You’re only telling me this now?!'],
      [
        'Dopiero teraz mi to mówisz?!',
        'Teraz dopiero mi to mówisz?!',
        'Teraz mi to dopiero mówisz?!',
        'Teraz mi dopiero to mówisz?!',
        'Dopiero teraz mówisz mi to?!',
        'Teraz dopiero mówisz mi to?!',
        'Mówisz mi to dopiero teraz?!',
        'Mówisz mi to teraz dopiero?!',
        'To dopiero teraz mi mówisz?!',
        'To mi dopiero teraz mówisz?!',
        'To mi mówisz dopiero teraz?!',
        'To teraz dopiero mi mówisz?!',
        'To mówisz mi dopiero teraz?!',
        'Dopiero teraz to mi mówisz?!',
        'Teraz dopiero to mi mówisz?!',
        'Dopiero teraz mi mówisz?!',
      ],
      'tylko tego mówić',
      ['Новость пришла слишком поздно.', 'The news has come rather late.'],
      [
        'Dopiero teraz – только сейчас, позже, чем надо. Tylko teraz значило бы «сейчас и больше никогда».',
        'Dopiero teraz: only now, later than it should be. Tylko teraz would mean “now and at no other time”.',
      ]
    ),
    harder(
      tiles(
        [
          'Дети заснули только после третьей сказки, а папа уже после первой.',
          'The kids didn’t drop off until the third story, but Dad was already asleep after the first.',
        ],
        [
          'Dzieci zasnęły dopiero po trzeciej bajce, a tata już po pierwszej.',
          'Dzieci zasnęły dopiero po trzeciej, a tata już po pierwszej bajce.',
          'Dzieci dopiero po trzeciej zasnęły, a tata już po pierwszej bajce.',
          'Dopiero po trzeciej dzieci zasnęły, a tata już po pierwszej bajce.',
          'Dopiero po trzeciej zasnęły dzieci, a tata już po pierwszej bajce.',
          'Dzieci dopiero po trzeciej bajce zasnęły, a tata już po pierwszej.',
          'Dopiero po trzeciej bajce dzieci zasnęły, a tata już po pierwszej.',
          'Dopiero po trzeciej bajce zasnęły dzieci, a tata już po pierwszej.',
          'Dzieci zasnęły po trzeciej bajce dopiero, a tata już po pierwszej.',
          'Dzieci zasnęły dopiero po trzeciej bajce, tata już po pierwszej.',
        ],
        'tylko zasnęli bajka',
        ['Кто продержался дольше, дети или папа?', 'Who held out longer, the kids or Dad?'],
        [
          'Дети держались долго, dopiero po trzeciej, а папа сдался рано, już po pierwszej. О детях говорят zasnęły, а не zasnęli.',
          'The kids held out (dopiero po trzeciej), and Dad gave in early (już po pierwszej). And it’s dzieci zasnęły, not zasnęli.',
        ]
      )
    ),
  ],
  // już: by now
  [
    easier(
      tiles(
        ['Шеф уже всё знает.', 'The boss already knows everything.'],
        [
          'Szef już wszystko wie.',
          'Szef już wie wszystko.',
          'Szef wszystko już wie.',
          'Szef wie już wszystko.',
          'Szef wszystko wie już.',
          'Szef wie wszystko już.',
          'Już szef wszystko wie.',
          'Wszystko już szef wie.',
          'Wszystko szef już wie.',
        ],
        'jeszcze wiedzieć wszystkim',
        ['Новости в офисе расходятся быстро.', 'News travels fast in an office.'],
        [
          'Już wie – уже знает, скрывать поздно. Jeszcze nie wie значило бы, что время пока есть.',
          'Już wie: he knows, so it’s too late to hide it. Jeszcze nie wie would give you a little time.',
        ]
      )
    ),
    tiles(
      [
        'Я уже полчаса слушаю музыку в трубке!',
        'I’ve been listening to hold music down the phone for half an hour already!',
      ],
      [
        'Już pół godziny słucham muzyki w słuchawce!',
        'Już pół godziny słucham w słuchawce muzyki!',
        'Już pół godziny w słuchawce słucham muzyki!',
        'Już pół godziny muzyki słucham w słuchawce!',
        'Już słucham muzyki w słuchawce pół godziny!',
        'Już słucham pół godziny muzyki w słuchawce!',
        'Pół godziny już słucham muzyki w słuchawce!',
        'Pół godziny już słucham w słuchawce muzyki!',
        'Pół godziny słucham już muzyki w słuchawce!',
        'Słucham muzyki w słuchawce już pół godziny!',
        'Słucham w słuchawce muzyki już pół godziny!',
        'Słucham w słuchawce już pół godziny muzyki!',
        'Słucham już pół godziny muzyki w słuchawce!',
        'Słucham już pół godziny w słuchawce muzyki!',
        'Słucham muzyki już pół godziny w słuchawce!',
        'Słucham już muzyki w słuchawce pół godziny!',
        'Muzyki w słuchawce słucham już pół godziny!',
        'W słuchawce już pół godziny słucham muzyki!',
        'W słuchawce słucham muzyki już pół godziny!',
        'W słuchawce słucham już pół godziny muzyki!',
      ],
      'jeszcze muzykę słuchawka',
      ['Słuchać чего? Нужен родительный падеж.', 'Słuchać takes the genitive.'],
      [
        'Już pół godziny – уже полчаса. Jeszcze pół godziny значило бы, что ждать ещё столько же.',
        'Już pół godziny: half an hour so far. Jeszcze pół godziny would mean another half hour to go.',
      ]
    ),
    harder(
      tiles(
        [
          'Пока Теодор дочитал инструкцию, Шарлотка уже собрала шкаф вверх ногами.',
          'By the time Teodor had read the instructions, Szarlotka had already put the wardrobe together upside down.',
        ],
        [
          'Zanim Teodor przeczytał instrukcję, Szarlotka już złożyła szafę do góry nogami.',
          'Zanim Teodor przeczytał instrukcję, Szarlotka złożyła już szafę do góry nogami.',
          'Zanim Teodor przeczytał instrukcję, Szarlotka już szafę złożyła do góry nogami.',
          'Zanim Teodor przeczytał instrukcję, Szarlotka szafę już złożyła do góry nogami.',
          'Zanim Teodor przeczytał instrukcję, Szarlotka już złożyła szafę nogami do góry.',
          'Zanim Teodor przeczytał instrukcję, Szarlotka złożyła już szafę nogami do góry.',
          'Zanim Teodor instrukcję przeczytał, Szarlotka już złożyła szafę do góry nogami.',
          'Zanim Teodor instrukcję przeczytał, Szarlotka złożyła już szafę do góry nogami.',
          'Szarlotka już złożyła szafę do góry nogami, zanim Teodor przeczytał instrukcję.',
          'Szarlotka złożyła już szafę do góry nogami, zanim Teodor przeczytał instrukcję.',
          'Szarlotka już złożyła szafę nogami do góry, zanim Teodor przeczytał instrukcję.',
          'Szarlotka złożyła już szafę nogami do góry, zanim Teodor przeczytał instrukcję.',
        ],
        'jeszcze czytał złożył',
        [
          'Один читает, другая хватается за отвёртку.',
          'One of them reads, the other grabs a screwdriver.',
        ],
        [
          'Zanim…, już… – «пока…, уже…». После zanim здесь законченное действие: przeczytał, а не czytał.',
          'Zanim…, już…: “by the time…, already…”. The reading has to be finished, hence przeczytał, not czytał.',
        ]
      )
    ),
  ],
  // dopiero: not so soon
  [
    easier(
      gap(
        'Szarlotko, zdejmij kurtkę! Wychodzimy ___ za godzinę.',
        ['już', 'dopiero', 'jeszcze'],
        1,
        [
          'Шарлотка, как всегда, готова раньше всех.',
          'Szarlotka’s ready long before everyone else, as usual.',
        ],
        [
          'До выхода ещё целый час: dopiero za godzinę. Już za godzinę говорят, когда пора спешить.',
          'There’s a whole hour to go: dopiero za godzinę. Już za godzinę would mean it’s time to hurry.',
        ]
      )
    ),
    gap(
      'Pociąg mamy o siódmej, a śniadanie w hotelu jest ___ od ósmej. Weź kanapki!',
      ['jeszcze', 'już', 'dopiero'],
      2,
      ['Что раньше: завтрак или поезд?', 'Which comes first, breakfast or the train?'],
      [
        'К началу завтрака поезд уже уйдёт: dopiero od ósmej, не раньше. Отсюда и бутерброды.',
        'By the time breakfast starts, the train will have gone: dopiero od ósmej, not until eight. Hence the sandwiches.',
      ]
    ),
    harder(
      gap(
        'Szef długo nie wierzył, że winda się psuje. Uwierzył ___ wtedy, kiedy sam w niej utknął.',
        ['dopiero', 'już', 'jeszcze'],
        0,
        ['Быстро ли его убедили?', 'Was he quick to believe it?'],
        [
          'Шеф поверил поздно, когда застрял сам: dopiero wtedy, kiedy… Już wtedy значило бы, что это случилось рано.',
          'He came round late, once he got stuck himself: dopiero wtedy, kiedy… Już wtedy would mean it happened early on.',
        ]
      )
    ),
  ],
  // już nie: it used to be so
  [
    easier(
      meaning(
        'Co mówi pacjent?',
        { context: 'Panie doktorze, już nie kaszlę! Teraz kicham.' },
        'już nie',
        ['Kaszel minął.', 'Kaszel wrócił.', 'Kaszel się zaczyna.'],
        0,
        ['Что было раньше и что теперь?', 'What was it before, and what is it now?'],
        [
          'Już nie kaszlę – больше не кашляю: было и прошло. Зато теперь новая беда.',
          'Już nie kaszlę: the cough was there, and now it’s gone. Shame about the sneezing.',
        ]
      )
    ),
    meaning(
      'Co wiemy o bracie Bociany?',
      { context: 'Mój brat już nie jest wegetarianinem. Wytrzymał trzy dni.' },
      'już nie',
      [
        'Przestał jeść mięso trzy dni temu.',
        'Po trzech dniach zrezygnował z diety.',
        'Dopiero za trzy dni przejdzie na dietę.',
      ],
      1,
      [
        'Сравни, что было в эти три дня и что изменилось после них.',
        'Compare those three days with what came afterwards.',
      ],
      [
        'Już nie jest: он был вегетарианцем и перестал. Продержался всего три дня – wytrzymał trzy dni.',
        'Już nie jest: he was one, and now he isn’t. Wytrzymał trzy dni means he lasted three days.',
      ]
    ),
    harder(
      meaning(
        'Po co dzwoni pan Rudek?',
        {
          listen:
            'Dzień dobry, tu Rudek. Proszę już nikogo nie przysyłać. Pralka działa, sąsiad uderzył ją młotkiem.',
          actor: 'rudek',
        },
        'już nikogo nie',
        ['Żeby umówić wizytę.', 'Żeby podziękować za wizytę.', 'Żeby odwołać wizytę.'],
        2,
        ['Рудеку ещё нужен мастер?', 'Does Rudek still need a repairman?'],
        [
          'Już nikogo nie przysyłać – больше никого не присылать. Мастер был нужен, а теперь нет: визит отменяется.',
          'Już nikogo nie przysyłać: don’t send anyone any more. He needed a repairman, but not now, so the visit is off.',
        ]
      )
    ),
  ],
  // już nie: no longer
  [
    easier(
      tiles(
        ['Кот нас больше не любит.', 'The cat doesn’t like us any more.'],
        [
          'Kot już nas nie lubi.',
          'Kot nas już nie lubi.',
          'Kot już nie lubi nas.',
          'Kot nie lubi nas już.',
          'Kot nas nie lubi już.',
          'Kot nie lubi już nas.',
          'Już nas kot nie lubi.',
          'Już kot nas nie lubi.',
          'Już nas nie lubi kot.',
          'Już nie lubi nas kot.',
          'Nas kot już nie lubi.',
          'Nas już kot nie lubi.',
          'Nie lubi nas już kot.',
        ],
        'jeszcze więcej lubią',
        ['Раньше любил, а теперь обиделся.', 'It used to, but now it’s offended.'],
        [
          '«Больше не любит» – это już nie lubi, без więcej. Jeszcze nie lubi – пока не любит: тогда есть надежда.',
          '“Doesn’t like us any more” is już nie lubi, without więcej. Jeszcze nie lubi would be “not yet”, so there’d be hope.',
        ]
      )
    ),
    tiles(
      [
        'Будильник нам больше не нужен: у нас собака.',
        'We don’t need an alarm clock any more, we’ve got a dog.',
      ],
      [
        'Nie potrzebujemy już budzika, mamy psa.',
        'Już nie potrzebujemy budzika, mamy psa.',
        'Nie potrzebujemy budzika już, mamy psa.',
        'Budzika już nie potrzebujemy, mamy psa.',
        'Budzika nie potrzebujemy już, mamy psa.',
        'Już budzika nie potrzebujemy, mamy psa.',
        'Mamy psa, nie potrzebujemy już budzika.',
        'Mamy psa, już nie potrzebujemy budzika.',
        'Mamy psa, już budzika nie potrzebujemy.',
        'Mamy psa, budzika już nie potrzebujemy.',
        'Mamy psa, budzika nie potrzebujemy już.',
      ],
      'jeszcze budzik pies',
      ['Potrzebować чего? Mieć кого?', 'Alarm clock and dog: both change their endings.'],
      [
        'Nie potrzebujemy już – больше не нужен. Potrzebować чего? – budzika, mieć кого? – psa.',
        'Nie potrzebujemy już: we don’t need one any more. Potrzebować takes the genitive: budzika.',
      ]
    ),
    harder(
      tiles(
        [
          'Сын уже не спрашивает, можно ли взять машину, а спрашивает, где ключи.',
          'Our son no longer asks if he can take the car, but where the keys are.',
        ],
        [
          'Syn już nie pyta, czy może wziąć samochód, tylko gdzie są kluczyki.',
          'Syn nie pyta już, czy może wziąć samochód, tylko gdzie są kluczyki.',
          'Syn już nie pyta, czy może samochód wziąć, tylko gdzie są kluczyki.',
          'Syn nie pyta już, czy może samochód wziąć, tylko gdzie są kluczyki.',
          'Syn już nie pyta, czy może wziąć samochód, tylko gdzie kluczyki.',
          'Syn nie pyta już, czy może wziąć samochód, tylko gdzie kluczyki.',
          'Syn już nie pyta, czy może wziąć samochód, tylko gdzie kluczyki są.',
          'Syn nie pyta już, czy może wziąć samochód, tylko gdzie kluczyki są.',
        ],
        'jeszcze pytać samochodu',
        [
          'Раньше ему нужно было разрешение, а теперь только ключи.',
          'He used to need permission. Now he just needs the keys.',
        ],
        [
          'Już nie…, tylko… – уже не одно, а другое. После nie польское tylko часто значит «а».',
          'Już nie…, tylko…: no longer one thing but another. After nie, tylko often means “but”.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  autokaru: ['автобуса', 'of the coach'],
  bank: ['банк', 'the bank'],
  'bój się': ['бойся', 'be afraid'],
  bracie: ['брате', 'the brother'],
  brat: ['брат', 'brother'],
  dinozaury: ['динозавры', 'dinosaurs'],
  długo: ['долго', 'for a long time'],
  'dla mamy': ['для мамы', 'to his mum'],
  'do ręki': ['в руки', 'in his hands'],
  dobre: ['хорошее', 'good'],
  działa: ['работает', 'works'],
  dzwoni: ['звонит', 'is calling'],
  dzwonił: ['звонил', 'called'],
  egzamin: ['экзамен', 'the test'],
  egzaminator: ['экзаменатор', 'the examiner'],
  egzaminie: ['экзамене', 'the test'],
  faksy: ['факсы', 'faxes'],
  generał: ['генерал', 'the general'],
  hotelu: ['отеле', 'the hotel'],
  'już nikogo nie': ['больше никого не', 'nobody any more'],
  kanapki: ['бутерброды', 'sandwiches'],
  kaszlę: ['кашляю', 'I’m coughing'],
  kicham: ['чихаю', 'I’m sneezing'],
  kierowca: ['водитель', 'the driver'],
  kolor: ['цвет', 'the colour'],
  krzeseł: ['стульев', 'of the chairs'],
  kurtkę: ['куртку', 'your jacket'],
  liceum: ['лицея, старшей школы', 'secondary school'],
  'łysy jak kolano': ['лысый как коленка', 'as bald as a coot'],
  'ma sześćdziesiąt lat': ['ему шестьдесят лет', 'is sixty'],
  mama: ['мама', 'Mum'],
  mleko: ['молоко', 'the milk'],
  młotkiem: ['молотком', 'with a hammer'],
  'na niego': ['на него', 'it, that number'],
  następnej: ['следующей', 'next'],
  'nie żyją': ['умерли, их нет в живых', 'are dead, not alive'],
  obejrzał: ['посмотрел', 'watched'],
  obiecał: ['пообещал', 'promised'],
  omawialiśmy: ['мы обсуждали', 'we were discussing'],
  otwieramy: ['открываем', 'we’re opening'],
  otworzysz: ['откроешь', 'you open'],
  pacjent: ['пациент', 'the patient'],
  'po co': ['зачем', 'what for'],
  'po terminie': ['просрочено', 'past its best-before date'],
  poszło: ['прошло', 'went'],
  pralka: ['стиральная машина', 'the washing machine'],
  'prawo jazdy': ['водительские права', 'a driving licence'],
  prezenty: ['подарки', 'the presents'],
  przysyłać: ['присылать', 'to send'],
  punkt: ['пункт', 'item'],
  'sam w niej utknął': ['сам в нём застрял', 'got stuck in it himself'],
  'się psuje': ['ломается', 'keeps breaking down'],
  'skorzystam z': ['воспользуюсь', 'I’ll use'],
  stacji: ['заправке, станции', 'station'],
  starego: ['старого', 'the old one'],
  szef: ['начальник', 'the boss'],
  śniadanie: ['завтрак', 'breakfast'],
  talerz: ['тарелку', 'the plate'],
  tata: ['папа', 'Dad'],
  toaleta: ['туалет', 'toilet'],
  toalety: ['туалет', 'a toilet'],
  trasie: ['маршруте', 'route'],
  uderzył: ['ударил', 'hit'],
  uwierzył: ['поверил', 'he believed it'],
  używam: ['использую', 'I use'],
  'w tym urzędzie': ['в этом учреждении', 'at this government office'],
  wegetarianinem: ['вегетарианец', 'a vegetarian'],
  wesela: ['свадьбы', 'the wedding'],
  weźmie: ['возьмёт', 'will take'],
  wierzył: ['верил', 'believed'],
  wracać: ['возвращаться', 'to come home'],
  wujek: ['дядя', 'uncle'],
  wychodzimy: ['выходим', 'we’re leaving'],
  wysiadam: ['выхожу', 'I get off'],
  wysyłają: ['отправляют', 'they send'],
  wytrzymał: ['он продержался', 'he lasted'],
  'za pięćdziesiąt kilometrów': ['через пятьдесят километров', 'in fifty kilometres'],
  'za piątym razem': ['с пятого раза', 'at the fifth attempt'],
  'za młody': ['слишком молод', 'too young'],
  'za trzecim razem': ['с третьего раза', 'on the third try'],
  zapisz: ['запиши', 'save, write down'],
  zdałam: ['я сдала', 'I passed'],
  zdałem: ['я сдал', 'I passed'],
  zdejmij: ['сними', 'take off'],
  zdjęciu: ['фотографии', 'photo'],
  'ze szczęścia': ['от счастья', 'with joy'],
  zjemy: ['съедим', 'we’ll eat'],
  zostawić: ['оставить', 'to leave'],
};
