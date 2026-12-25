import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  naukowiec: page(
    [
      'Ktoś, kto zawodowo bada świat i szuka nowych odpowiedzi.',
      'Человек, чья работа – изучать мир и искать новые ответы.',
      'Somebody whose job is to study the world and look for new answers.',
    ],
    [
      ['młody *naukowiec*', 'молодой учёный', 'a young scientist'],
      ['wywiad z *naukowcem*', 'интервью с учёным', 'an interview with a scientist'],
      ['*naukowcy* odkryli', 'учёные обнаружили', 'scientists have discovered'],
      ['zespół *naukowców*', 'группа учёных', 'a team of scientists'],
    ],
    [
      [
        '*Naukowcy* twierdzą, że po dobrej drzemce łatwiej zapamiętać słówka.',
        'Учёные утверждают, что после хорошего дневного сна слова запоминаются легче.',
        'Scientists say words are easier to remember after a good nap.',
      ],
      [
        'Karolina zaprosiła do radia *naukowca*, który od dziesięciu lat liczy pszczoły.',
        'Каролина пригласила на радио учёного, который уже десять лет считает пчёл.',
        'Karolina invited onto the radio a scientist who has been counting bees for ten years.',
      ],
      [
        'Żeby zostać *naukowcem*, trzeba lubić pytać i cierpliwie czekać.',
        'Чтобы стать учёным, нужно любить задавать вопросы и уметь ждать.',
        'To be a scientist you have to like asking questions and be good at waiting.',
      ],
    ],
    [
      ['*naukowcy* z Krakowa', 'учёные из Кракова', 'scientists from Kraków'],
      ['szalony *naukowiec*', 'безумный учёный', 'a mad scientist'],
    ]
  ),
  zbadać: page(
    [
      'Dokładnie obejrzeć pacjenta albo przyjrzeć się sprawie, żeby się czegoś dowiedzieć.',
      'Внимательно осмотреть пациента или разобраться в каком-то вопросе.',
      'To look closely at a patient or a question in order to find something out.',
    ],
    [
      ['*zbadać* pacjenta', 'осмотреть пациента', 'to examine a patient'],
      ['policja to *zbada*', 'полиция это расследует', 'the police will look into it'],
      [
        '*badam* ten temat od roku',
        'я изучаю эту тему уже год',
        'I’ve been researching this topic for a year',
      ],
      [
        'czy ktoś cię już *zbadał*?',
        'тебя уже кто-нибудь осматривал?',
        'has anyone examined you yet?',
      ],
      ['*zbadaliśmy* próbki wody', 'мы исследовали пробы воды', 'we’ve tested the water samples'],
    ],
    [
      [
        'W laboratorium *badają*, czy wodę z tej studni można pić.',
        'В лаборатории проверяют, можно ли пить воду из этого колодца.',
        'The lab is testing whether the water from this well is safe to drink.',
      ],
      [
        'Pediatra najpierw *zbadał* pluszowego misia i dopiero wtedy syn otworzył buzię.',
        'Педиатр сначала осмотрел плюшевого мишку, и только тогда сын открыл рот.',
        'The paediatrician examined the teddy bear first, and only then did my son open his mouth.',
      ],
      [
        'Profesor tak długo *badał* sprawę zaginionej kanapki, że opisał to w artykule.',
        'Профессор так долго расследовал пропажу бутерброда, что написал об этом статью.',
        'The professor investigated the case of the missing sandwich so long that he wrote a paper on it.',
      ],
    ],
    [
      ['*zbadać* sprawę', 'разобраться в деле', 'to look into a matter'],
      ['*badać* wzrok', 'проверять зрение', 'to test somebody’s eyesight'],
    ]
  ),
  odkryć: page(
    [
      'Znaleźć albo zauważyć coś, o czym przedtem nikt nie wiedział.',
      'Найти или заметить то, о чём раньше не знали.',
      'To find or notice something that wasn’t known before.',
    ],
    [
      ['*odkryć* nową planetę', 'открыть новую планету', 'to discover a new planet'],
      [
        '*odkryliśmy* świetną kawiarnię',
        'мы открыли для себя отличное кафе',
        'we’ve discovered a great café',
      ],
      ['kto to *odkrył*?', 'кто это открыл?', 'who discovered it?'],
      [
        'dzieci *odkrywają* świat',
        'дети открывают для себя мир',
        'children are discovering the world',
      ],
      [
        'ciągle *odkrywam* coś nowego',
        'постоянно открываю что-то новое',
        'I keep discovering new things',
      ],
    ],
    [
      [
        'Kto i kiedy *odkrył* tę wyspę? Przewodnik zna aż trzy wersje.',
        'Кто и когда открыл этот остров? У экскурсовода есть целых три версии.',
        'Who discovered this island, and when? The guide knows no fewer than three versions.',
      ],
      [
        'Na strychu *odkryliśmy* pudełko ze starymi zdjęciami dziadków.',
        'На чердаке мы обнаружили коробку со старыми фотографиями бабушки и дедушки.',
        'In the attic we found a box of old photos of our grandparents.',
      ],
      [
        'Teodor *odkrył*, że pilot działa lepiej, jeśli w środku są baterie.',
        'Теодор выяснил, что пульт работает лучше, если в нём есть батарейки.',
        'Teodor discovered that the remote works better with batteries in it.',
      ],
    ],
    [
      ['*odkryć* prawdę', 'узнать правду', 'to find out the truth'],
      ['*odkryć* karty', 'раскрыть карты', 'to show your hand'],
    ],
    [
      'Открыть дверь, окно или магазин – otworzyć. Odkryć – только найти новое или снять то, чем накрыто.',
      'You open a door with otworzyć. Odkryć is to discover or to uncover.',
    ]
  ),
  wynalazek: page(
    [
      'Nowa rzecz, którą ktoś wymyślił i której przedtem nie było.',
      'Новая вещь, которую кто-то придумал и которой раньше не существовало.',
      'A new thing somebody has thought up that didn’t exist before.',
    ],
    [
      ['genialny *wynalazek*', 'гениальное изобретение', 'a brilliant invention'],
      ['autor *wynalazku*', 'автор изобретения', 'the inventor'],
      ['patent na *wynalazek*', 'патент на изобретение', 'a patent on an invention'],
      [
        'historia wielkich *wynalazków*',
        'история великих изобретений',
        'the history of great inventions',
      ],
      [
        'z tym *wynalazkiem* żyje się łatwiej',
        'с этим изобретением живётся легче',
        'life is easier with this invention',
      ],
    ],
    [
      [
        'Zmywarka to *wynalazek*, który uratował niejedną przyjaźń między lokatorami.',
        'Посудомойка – изобретение, спасшее не одну дружбу между соседями по квартире.',
        'The dishwasher is an invention that has saved many a friendship between flatmates.',
      ],
      [
        'W muzeum techniki można zobaczyć *wynalazki* sprzed stu lat.',
        'В музее техники можно увидеть изобретения столетней давности.',
        'At the museum of technology you can see inventions from a hundred years ago.',
      ],
      [
        'Nowy *wynalazek* Dzejsona to suszarka przypięta do kasku. Klienci się wahają.',
        'Новое изобретение Джейсона – фен, прикреплённый к шлему. Клиенты колеблются.',
        'Dzejson’s new invention is a hairdryer strapped to a helmet. Clients are hesitating.',
      ],
    ],
    [
      ['*wynalazek* stulecia', 'изобретение века', 'the invention of the century'],
      ['nowoczesne *wynalazki*', 'современные новшества', 'modern gadgets'],
    ],
    [
      'Изобрести – wynaleźć, а открыть уже существующее в природе – odkryć. Изобретение – wynalazek.',
      'To invent is wynaleźć, to discover is odkryć. The thing invented is a wynalazek.',
    ]
  ),
  wynik: page(
    [
      'To, co wychodzi na końcu: liczenia, meczu, egzaminu albo badania krwi.',
      'То, что получается в конце: подсчёта, матча, экзамена или анализа крови.',
      'What comes out at the end of a sum, a match, an exam or a blood test.',
    ],
    [
      ['dobry *wynik*', 'хороший результат', 'a good result'],
      ['*wyniki* egzaminu', 'результаты экзамена', 'the exam results'],
      ['nie znam *wyniku*', 'я не знаю, какой счёт', 'I don’t know the score'],
      ['w *wyniku* awarii', 'в результате аварии', 'as a result of a breakdown'],
      ['cieszyć się z *wyników*', 'радоваться результатам', 'to be pleased with the results'],
    ],
    [
      [
        '*Wyniki* rekrutacji pojawią się na stronie w lipcu.',
        'Результаты приёма появятся на сайте в июле.',
        'The admission results will appear on the website in July.',
      ],
      [
        'Sprawdź działanie jeszcze raz, bo *wynik* wyszedł ujemny, a to są jabłka.',
        'Проверь вычисления ещё раз: результат вышел отрицательный, а речь о яблоках.',
        'Check the sum again: the answer is negative, and we’re talking about apples.',
      ],
      [
        'Bociana tak przeżywała mecz, że przy *wyniku* dwa do dwóch zaśpiewała.',
        'Бочана так переживала за матч, что при счёте два – два запела.',
        'Bociana got so worked up over the match that at two–all she burst into song.',
      ],
    ],
    [
      ['*wynik* badania krwi', 'результат анализа крови', 'a blood test result'],
      ['końcowy *wynik*', 'окончательный счёт', 'the final score'],
    ]
  ),
  wzór: page(
    [
      'Krótki zapis z literami do liczenia. Także rysunek, który się powtarza.',
      'Короткая запись буквами, по которой считают. А ещё повторяющийся рисунок на ткани.',
      'A short rule in letters for working things out. Also a design that repeats.',
    ],
    [
      ['*wzór* na pole koła', 'формула площади круга', 'the formula for the area of a circle'],
      [
        'sweter w norweskie *wzory*',
        'свитер с норвежским узором',
        'a jumper with a Norwegian pattern',
      ],
      ['nie pamiętam tego *wzoru*', 'не помню эту формулу', 'I can’t remember that formula'],
      ['pismo według *wzoru*', 'заявление по образцу', 'a letter following the template'],
      ['kartka ze *wzorami*', 'листок с формулами', 'a sheet of formulas'],
    ],
    [
      [
        'Na egzaminie z matematyki można mieć kartę ze *wzorami*.',
        'На экзамене по математике можно пользоваться листом с формулами.',
        'In the maths exam you’re allowed a formula sheet.',
      ],
      [
        'Wniosek proszę wypełnić tak, jak pokazuje *wzór* na ścianie.',
        'Заполните, пожалуйста, заявление так, как показано на образце на стене.',
        'Please fill in the form the way the sample on the wall shows.',
      ],
      [
        'Ten *wzór* na tapecie tak męczy oczy, że śpię twarzą do szafy.',
        'Узор на обоях так утомляет глаза, что я сплю лицом к шкафу.',
        'The wallpaper pattern is so tiring that I sleep facing the wardrobe.',
      ],
    ],
    [
      ['*wzór* chemiczny', 'химическая формула', 'a chemical formula'],
      ['brać z kogoś *wzór*', 'брать с кого-то пример', 'to follow somebody’s example'],
    ],
    [
      'Wzór – это не «взор». Взгляд по-польски wzrok или spojrzenie.',
      'Wzór looks like a Russian word for a gaze, but it means a formula, pattern or model.',
    ]
  ),
  siła: page(
    [
      'To, dzięki czemu można coś podnieść, pchnąć albo jeszcze wytrzymać.',
      'То, благодаря чему можно что-то поднять, толкнуть или ещё немного продержаться.',
      'What lets you lift or push something, or just keep going.',
    ],
    [
      ['brak mi *siły*', 'у меня нет сил', 'I have no strength left'],
      ['z całej *siły*', 'изо всех сил', 'with all your might'],
      ['człowiek w *sile* wieku', 'человек в расцвете сил', 'somebody in the prime of life'],
      ['zbierać *siły*', 'набираться сил', 'to build up your strength'],
      ['*siłą* rzeczy', 'само собой, поневоле', 'inevitably'],
      [
        'po urlopie z nowymi *siłami*',
        'после отпуска с новыми силами',
        'back from holiday with new energy',
      ],
    ],
    [
      [
        '*Siła* wiatru była tak duża, że z balkonu spadły wszystkie doniczki.',
        'Ветер был такой силы, что с балкона попадали все горшки.',
        'The wind was so strong that all the flowerpots fell off the balcony.',
      ],
      [
        'Po całym dniu przy komputerze nie mam już *siły* gotować.',
        'После целого дня за компьютером готовить уже нет сил.',
        'After a whole day at the computer I haven’t got the energy to cook.',
      ],
      [
        'Szarlotka wyrabia ciasto z taką *siłą*, że stół przesuwa się pod okno.',
        'Шарлотка месит тесто с такой силой, что стол уезжает к окну.',
        'Szarlotka kneads dough so hard that the table travels over to the window.',
      ],
    ],
    [
      ['*siła* woli', 'сила воли', 'willpower'],
      ['nie mieć *siły*', 'не иметь сил', 'to have no energy'],
    ]
  ),
  ciepło: page(
    [
      'To, co grzeje ręce przy kaloryferze. Także serdeczność między ludźmi.',
      'То, что греет руки у батареи. А ещё сердечность между людьми.',
      'What warms your hands by the radiator. Also kindness between people.',
    ],
    [
      ['*ciepło* z kaloryfera', 'тепло от батареи', 'the heat from the radiator'],
      ['ta roślina potrzebuje *ciepła*', 'этому растению нужно тепло', 'this plant needs warmth'],
      ['tęsknić za *ciepłem*', 'скучать по теплу', 'to long for warm weather'],
      ['w *cieple* ciasto rośnie', 'в тепле тесто поднимается', 'dough rises in the warm'],
    ],
    [
      [
        'Ten koc dobrze trzyma *ciepło*, chociaż prawie nic nie waży.',
        'Этот плед хорошо держит тепло, хотя почти ничего не весит.',
        'This blanket holds the warmth well, though it weighs next to nothing.',
      ],
      [
        'Jak miło wejść z mrozu do *ciepła* i zdjąć mokre buty.',
        'Как приятно зайти с мороза в тепло и снять мокрые ботинки.',
        'It’s so nice to come in from the frost into the warmth and take off your wet shoes.',
      ],
      [
        'O *cieple* w tym biurze decyduje ten, kto siedzi najbliżej termostatu.',
        'Насколько тепло в этом офисе, решает тот, кто сидит ближе всех к термостату.',
        'How warm this office is depends on whoever sits closest to the thermostat.',
      ],
    ],
    [
      ['*ciepło* domowe', 'домашнее тепло', 'the warmth of home'],
      ['fala *ciepła*', 'волна тепла', 'a warm spell'],
    ]
  ),
  powierzchnia: page(
    [
      'Wierzch czegoś, na przykład stołu. Także to, ile metrów ma pokój.',
      'Верхняя сторона чего-то, например стола. А ещё сколько метров в комнате.',
      'The top side of something, such as a table. Also how many square metres a room has.',
    ],
    [
      ['gładka *powierzchnia*', 'гладкая поверхность', 'a smooth surface'],
      ['czyścić *powierzchnię* blatu', 'чистить поверхность столешницы', 'to clean the worktop'],
      ['tuż pod *powierzchnią*', 'у самой поверхности', 'just below the surface'],
      [
        'nurek wypłynął na *powierzchnię*',
        'ныряльщик всплыл на поверхность',
        'the diver came up to the surface',
      ],
      ['opłata od *powierzchni*', 'плата в зависимости от площади', 'a charge based on floor area'],
      ['sklep o dużej *powierzchni*', 'магазин большой площади', 'a large shop'],
    ],
    [
      [
        '*Powierzchnia* lodu na jeziorze wygląda pewnie, ale lepiej nie sprawdzać.',
        'Лёд на озере выглядит крепким, но лучше не проверять.',
        'The ice on the lake looks solid, but better not test it.',
      ],
      [
        'W ogłoszeniu podali *powierzchnię* razem z balkonem i piwnicą.',
        'В объявлении указали площадь вместе с балконом и подвалом.',
        'The advert gave the floor area including the balcony and the cellar.',
      ],
      [
        'Ten płyn nadaje się do wszystkich *powierzchni* oprócz tej, którą mam.',
        'Это средство подходит для любых поверхностей, кроме той, что у меня.',
        'This cleaner is suitable for every surface except the one I’ve got.',
      ],
    ],
    [
      ['*powierzchnia* mieszkania', 'площадь квартиры', 'the floor area of a flat'],
      ['na *powierzchni* wody', 'на поверхности воды', 'on the surface of the water'],
    ],
    [
      'Площадь квартиры – powierzchnia или metraż, площадь в городе – plac, а площадь круга в геометрии – pole.',
      'The area of a flat is powierzchnia, a square in a town is plac, and the area of a circle in maths is pole.',
    ]
  ),
  kształt: page(
    [
      'To, czy coś jest okrągłe, kwadratowe czy jeszcze inne.',
      'То, какой предмет по очертаниям: круглый, квадратный или ещё какой-то.',
      'Whether something is round, square or something else.',
    ],
    [
      ['dziwny *kształt*', 'странная форма', 'an odd shape'],
      ['stół w *kształcie* litery L', 'стол в форме буквы L', 'an L-shaped table'],
      ['różne *kształty*', 'разные формы', 'different shapes'],
      ['pudełka o różnych *kształtach*', 'коробки разной формы', 'boxes of various shapes'],
      ['nabierać *kształtów*', 'обретать очертания', 'to take shape'],
    ],
    [
      [
        'Makaron o tym *kształcie* najlepiej trzyma sos.',
        'Макароны такой формы лучше всего держат соус.',
        'Pasta of this shape holds sauce best.',
      ],
      [
        'Po trzech spotkaniach nasz projekt wreszcie nabrał *kształtów*.',
        'После трёх встреч наш проект наконец обрёл очертания.',
        'After three meetings our project finally took shape.',
      ],
      [
        'Dziecko narysowało coś o *kształcie* gruszki i twierdzi, że to ja.',
        'Ребёнок нарисовал нечто в форме груши и утверждает, что это я.',
        'The child drew something shaped like a pear and says it’s me.',
      ],
    ],
    [
      ['w *kształcie* koła', 'в форме круга', 'in the shape of a circle'],
      ['*kształt* twarzy', 'форма лица', 'the shape of a face'],
    ],
    [
      'Школьная форма – mundurek, форма для пирога – forma или foremka. Kształt – только очертания.',
      'Kształt is only the outline of a thing. A baking tin is a forma and a school uniform a mundurek.',
    ]
  ),
  koło: page(
    [
      'Okrągła figura. Także to okrągłe, na czym jeździ rower i samochód.',
      'Круглая фигура. А ещё то круглое, на чём ездят велосипед и машина.',
      'A round figure. Also the round thing a bike or a car rolls on.',
    ],
    [
      ['cztery *koła*', 'четыре колеса', 'four wheels'],
      ['pole *koła*', 'площадь круга', 'the area of a circle'],
      ['siedzieć w *kole*', 'сидеть в кругу', 'to sit in a circle'],
      ['komplet *kół* do wózka', 'комплект колёс для коляски', 'a set of pram wheels'],
      ['rower z dużymi *kołami*', 'велосипед с большими колёсами', 'a bike with big wheels'],
    ],
    [
      [
        'Przedszkolaki stanęły w *kole* i złapały się za ręce.',
        'Дошкольники встали в круг и взялись за руки.',
        'The nursery children stood in a circle and held hands.',
      ],
      [
        'Walizka bez jednego *koła* robi na peronie więcej hałasu niż pociąg.',
        'Чемодан без одного колеса шумит на перроне громче поезда.',
        'A suitcase missing a wheel makes more noise on the platform than the train.',
      ],
      [
        'Teodor zapisał się do *koła* szachowego i od razu zrobił im grafik.',
        'Теодор записался в шахматный кружок и сразу составил им расписание.',
        'Teodor joined the chess club and drew up a rota for them straight away.',
      ],
    ],
    [
      ['*koło* zapasowe', 'запасное колесо', 'a spare wheel'],
      ['*koło* ratunkowe', 'спасательный круг', 'a lifebuoy'],
    ],
    [
      'Koło domu – это «возле дома», а не колесо: mieszkam koło dworca.',
      'Koło is also a preposition meaning near: mieszkam koło dworca.',
    ]
  ),
  kąt: page(
    [
      'Miejsce, gdzie spotykają się dwie linie albo dwie ściany.',
      'Место, где сходятся две линии или две стены.',
      'The place where two lines or two walls meet.',
    ],
    [
      ['*kąt* prosty', 'прямой угол', 'a right angle'],
      ['stać w *kącie*', 'стоять в углу', 'to stand in the corner'],
      ['suma *kątów*', 'сумма углов', 'the sum of the angles'],
      ['pod tym *kątem*', 'под этим углом', 'from this angle'],
      ['zaglądać we wszystkie *kąty*', 'заглядывать во все углы', 'to look into every corner'],
    ],
    [
      [
        'Postawmy choinkę w *kącie* przy oknie, z daleka od kaloryfera.',
        'Давай поставим ёлку в углу у окна, подальше от батареи.',
        'Let’s put the Christmas tree in the corner by the window, away from the radiator.',
      ],
      [
        'Suma *kątów* w trójkącie to zawsze sto osiemdziesiąt stopni.',
        'Сумма углов треугольника всегда равна ста восьмидесяти градусам.',
        'The angles of a triangle always add up to a hundred and eighty degrees.',
      ],
      [
        'Po roku w akademiku marzę o własnym *kącie* i własnym czajniku.',
        'После года в общежитии мечтаю о собственном угле и собственном чайнике.',
        'After a year in student halls I dream of my own little place and my own kettle.',
      ],
    ],
    [
      ['własny *kąt*', 'свой угол, своё жильё', 'a place of your own'],
      ['*kąt* widzenia', 'угол зрения', 'an angle of vision'],
    ],
    [
      'Угол дома снаружи и угол улиц – róg: na rogu. Kąt – это угол внутри комнаты и в математике.',
      'A street corner is róg, na rogu. Kąt is the inside corner of a room, or an angle.',
    ]
  ),
  gwiazda: page(
    [
      'Jasny punkt na niebie w nocy. Także ktoś bardzo sławny.',
      'Светящаяся точка на ночном небе. А ещё очень известный человек.',
      'A bright point in the night sky. Also somebody very famous.',
    ],
    [
      ['pierwsza *gwiazda*', 'первая звезда', 'the first star'],
      ['niebo pełne *gwiazd*', 'небо, полное звёзд', 'a sky full of stars'],
      ['spać pod *gwiazdami*', 'спать под звёздами', 'to sleep under the stars'],
      ['autograf od *gwiazdy*', 'автограф от звезды', 'an autograph from a star'],
      ['opowiadać o *gwieździe*', 'рассказывать о звезде', 'to talk about a star'],
    ],
    [
      [
        'W Wigilię dzieci wypatrują pierwszej *gwiazdy*, żeby można było siadać do stołu.',
        'В сочельник дети высматривают первую звезду, чтобы можно было садиться за стол.',
        'On Christmas Eve children watch for the first star so that supper can begin.',
      ],
      [
        'Słońce też jest *gwiazdą*, tylko stoi dużo bliżej niż inne.',
        'Солнце – тоже звезда, только намного ближе остальных.',
        'The sun is a star too, just a lot closer than the others.',
      ],
      [
        'Po jednym występie na festynie Bociana zachowuje się jak *gwiazda*.',
        'После одного выступления на городском празднике Бочана ведёт себя как звезда.',
        'After one show at the town fête Bociana has been acting like a star.',
      ],
    ],
    [
      ['spadająca *gwiazda*', 'падающая звезда', 'a shooting star'],
      ['*gwiazda* filmowa', 'кинозвезда', 'a film star'],
    ]
  ),
  powietrze: page(
    [
      'To, czym oddychamy. Nie widać go, ale czuć, kiedy wieje.',
      'То, чем мы дышим. Его не видно, но чувствуется, когда дует.',
      'What we breathe. You can’t see it, but you feel it when the wind blows.',
    ],
    [
      ['czyste *powietrze*', 'чистый воздух', 'clean air'],
      ['spacer na świeżym *powietrzu*', 'прогулка на свежем воздухе', 'a walk in the fresh air'],
      ['jakość *powietrza*', 'качество воздуха', 'air quality'],
      ['balon pełen *powietrza*', 'шарик, полный воздуха', 'a balloon full of air'],
      ['oddychać morskim *powietrzem*', 'дышать морским воздухом', 'to breathe sea air'],
    ],
    [
      [
        'Zimą w wielu miastach aplikacja ostrzega, że *powietrze* jest złe.',
        'Зимой во многих городах приложение предупреждает, что воздух грязный.',
        'In winter in many towns an app warns you that the air is bad.',
      ],
      [
        'Wyjdę na chwilę na *powietrze*, bo tu jest strasznie duszno.',
        'Выйду ненадолго на воздух, а то здесь очень душно.',
        'I’ll step outside for some air, it’s terribly stuffy in here.',
      ],
      [
        'W oponie jest za mało *powietrza*, a kompresor na stacji przyjmuje tylko monety.',
        'В шине мало воздуха, а компрессор на заправке принимает только монеты.',
        'The tyre is low on air, and the pump at the petrol station only takes coins.',
      ],
    ],
    [
      ['zanieczyszczenie *powietrza*', 'загрязнение воздуха', 'air pollution'],
      ['wisieć w *powietrzu*', 'витать в воздухе', 'to be in the air'],
    ]
  ),
  złoto: page(
    [
      'Drogi żółty metal, z którego robi się obrączki i medale.',
      'Дорогой жёлтый металл, из которого делают кольца и медали.',
      'A costly yellow metal used for rings and medals.',
    ],
    [
      ['czyste *złoto*', 'чистое золото', 'pure gold'],
      ['kolczyki ze *złota*', 'серьги из золота', 'gold earrings'],
      ['płacić *złotem*', 'платить золотом', 'to pay in gold'],
      ['nasza drużyna zdobyła *złoto*', 'наша команда взяла золото', 'our team won gold'],
      ['marzyć o *złocie*', 'мечтать о золоте', 'to dream of gold'],
    ],
    [
      [
        'Po babci zostały mi kolczyki ze *złota* i przepis na makowiec.',
        'От бабушки мне достались золотые серёжки и рецепт макового рулета.',
        'My grandmother left me gold earrings and a recipe for poppy seed cake.',
      ],
      [
        'Cena *złota* znowu wzrosła, a moja obrączka udaje, że jej to nie dotyczy.',
        'Золото опять подорожало, а моё обручальное кольцо делает вид, что его это не касается.',
        'Gold has gone up again, and my wedding ring is pretending it’s none of its business.',
      ],
      [
        'Dobry hydraulik w niedzielę jest na wagę *złota*.',
        'Хороший сантехник в воскресенье – на вес золота.',
        'A good plumber on a Sunday is worth their weight in gold.',
      ],
    ],
    [
      ['na wagę *złota*', 'на вес золота', 'worth its weight in gold'],
      ['sztabka *złota*', 'слиток золота', 'a gold bar'],
    ],
    [
      'Złoty – это и «золотой», и польская валюта: złoty zegarek, ale pięć złotych.',
      'Złoty means both golden and the Polish currency: złoty zegarek, but pięć złotych.',
    ]
  ),
  drewno: page(
    [
      'Materiał z drzewa: na meble, na podłogi i do pieca.',
      'Материал, который получают из деревьев: для мебели, полов и печки.',
      'The material that comes from trees, for furniture, floors and the stove.',
    ],
    [
      ['suche *drewno*', 'сухие дрова', 'dry firewood'],
      ['zabawki z *drewna*', 'игрушки из дерева', 'wooden toys'],
      ['rzeźbić w *drewnie*', 'вырезать по дереву', 'to carve in wood'],
      ['palić *drewnem*', 'топить дровами', 'to heat with wood'],
    ],
    [
      [
        'Przed zimą trzeba kupić *drewno* do kominka i schować je przed deszczem.',
        'До зимы нужно купить дров для камина и спрятать их от дождя.',
        'Before winter you need to buy wood for the fireplace and keep it out of the rain.',
      ],
      [
        'Deska z *drewna* nie lubi zmywarki, więc myję ją ręcznie.',
        'Деревянная доска не любит посудомойку, поэтому я мою её вручную.',
        'A wooden board doesn’t like the dishwasher, so I wash it by hand.',
      ],
      [
        'Pan Rudek rąbie *drewno* tylko wtedy, kiedy ktoś patrzy i może podziwiać.',
        'Рудек рубит дрова только тогда, когда кто-то смотрит и может восхититься.',
        'Rudek only chops wood when somebody is there to admire him.',
      ],
    ],
    [
      ['rąbać *drewno*', 'колоть дрова', 'to chop wood'],
      ['lite *drewno*', 'массив дерева', 'solid wood'],
    ],
    [
      'Растущее дерево – drzewo, а материал и дрова – drewno: stół z drewna, не z drzewa.',
      'A living tree is drzewo, the material and firewood are drewno.',
    ]
  ),
  szkło: page(
    [
      'Przezroczysty i kruchy materiał, z którego robi się szklanki i okna.',
      'Прозрачный хрупкий материал, из которого делают стаканы и окна.',
      'A clear, breakable material that glasses and windows are made of.',
    ],
    [
      ['ostre kawałki *szkła*', 'острые осколки стекла', 'sharp bits of glass'],
      ['miska ze *szkła*', 'стеклянная миска', 'a glass bowl'],
      ['pojemnik na *szkło*', 'контейнер для стекла', 'a bottle bank'],
      [
        'znaczek pod *szkłem* powiększającym',
        'марка под лупой',
        'a stamp under a magnifying glass',
      ],
      ['odbijać się w *szkle*', 'отражаться в стекле', 'to be reflected in the glass'],
    ],
    [
      [
        '*Szkło* wyrzucamy do zielonego pojemnika, a papier do niebieskiego.',
        'Стекло выбрасываем в зелёный контейнер, а бумагу – в синий.',
        'Glass goes into the green bin and paper into the blue one.',
      ],
      [
        'Na paczce napisali „uwaga, *szkło*”, więc kurier rzucił nią bardzo delikatnie.',
        'На посылке написано «осторожно, стекло», поэтому курьер бросил её очень нежно.',
        'The parcel said “careful, glass”, so the courier threw it very gently.',
      ],
      [
        'Profesor szuka okularów przez *szkło* powiększające, bo tak jest bardziej naukowo.',
        'Профессор ищет очки с лупой: так научнее.',
        'The professor is looking for his glasses with a magnifying glass, because it’s more scientific.',
      ],
    ],
    [
      ['tłuczone *szkło*', 'битое стекло', 'broken glass'],
      ['*szkło* hartowane', 'закалённое стекло', 'tempered glass'],
    ],
    [
      'Стекло в окне или машине обычно szyba, а не szkło. А стакан – szklanka.',
      'A window pane or a windscreen is a szyba. Szkło is the material.',
    ]
  ),
  zmierzyć: page(
    [
      'Sprawdzić miarką albo termometrem, ile coś ma centymetrów czy stopni.',
      'Узнать рулеткой или термометром, сколько в чём-то сантиметров или градусов.',
      'To use a tape or a thermometer to find the length or temperature.',
    ],
    [
      ['*zmierz* temperaturę', 'измерь температуру', 'take your temperature'],
      ['*mierzę* ciśnienie', 'измеряю давление', 'I’m taking my blood pressure'],
      ['czy ktoś to *zmierzył*?', 'кто-нибудь это измерял?', 'did anyone measure it?'],
      [
        'pielęgniarka *mierzy* pacjenta',
        'медсестра измеряет рост пациента',
        'the nurse is measuring the patient’s height',
      ],
      ['*zmierzymy* czas', 'засечём время', 'we’ll time it'],
    ],
    [
      [
        'Dzejson *mierzy* grzywki linijką i jest z tego bardzo dumny.',
        'Джейсон измеряет чёлки линейкой и очень этим гордится.',
        'Dzejson measures fringes with a ruler and is very proud of it.',
      ],
      [
        'Pielęgniarka *zmierzyła* mi ciśnienie i kazała chwilę posiedzieć.',
        'Медсестра измерила мне давление и велела немного посидеть.',
        'The nurse took my blood pressure and told me to sit for a moment.',
      ],
      [
        'Czym *mierzyć* długość pokoju, skoro miarka znowu gdzieś przepadła?',
        'Чем измерять длину комнаты, если рулетка опять куда-то пропала?',
        'What do we measure the room with, now the tape has vanished again?',
      ],
    ],
    [
      ['*zmierzyć* gorączkę', 'измерить температуру больному', 'to take a temperature'],
      ['*mierzyć* wysoko', 'метить высоко', 'to aim high'],
    ],
    [
      'Одежду в магазине примеряют – przymierzyć. Zmierzyć – узнать размер или величину.',
      'To try clothes on is przymierzyć. Zmierzyć is to measure.',
    ]
  ),
  obliczyć: page(
    [
      'Dojść do liczby przez dodawanie, mnożenie i inne działania.',
      'Получить число с помощью сложения, умножения и других действий.',
      'To arrive at a figure by adding, multiplying and so on.',
    ],
    [
      [
        '*obliczyć* pole kwadratu',
        'вычислить площадь квадрата',
        'to calculate the area of a square',
      ],
      [
        '*obliczamy* koszt remontu',
        'считаем, во что обойдётся ремонт',
        'we’re working out the cost of the renovation',
      ],
      ['bank *obliczył* ratę', 'банк рассчитал платёж', 'the bank calculated the instalment'],
      [
        'program sam *oblicza* podatek',
        'программа сама считает налог',
        'the program works out the tax itself',
      ],
    ],
    [
      [
        '*Obliczcie* prędkość pociągu, który nigdy się nie spóźnia.',
        'Вычислите скорость поезда, который никогда не опаздывает.',
        'Calculate the speed of a train that is never late.',
      ],
      [
        'Ten kalkulator na stronie pomaga *obliczyć* wysokość opłaty.',
        'Этот калькулятор на сайте помогает рассчитать размер взноса.',
        'The calculator on the website helps you work out the fee.',
      ],
      [
        'Księgowa *obliczyła*, że urząd skarbowy musi nam oddać trzy złote. Świętujemy.',
        'Бухгалтер подсчитала, что налоговая должна вернуть нам три злотых. Празднуем.',
        'The accountant worked out that the tax office owes us three złoty. We’re celebrating.',
      ],
    ],
    [
      ['*obliczyć* koszty', 'рассчитать расходы', 'to work out the costs'],
      ['*obliczyć* średnią', 'вычислить среднее', 'to calculate the average'],
    ]
  ),
  liczba: page(
    [
      'Na przykład 7 albo 250. Pokazuje, ile czegoś jest.',
      'Например, 7 или 250: показывает, сколько чего-то есть.',
      '7 or 250, for example: it shows how many there are of something.',
    ],
    [
      ['parzysta *liczba*', 'чётное число', 'an even number'],
      ['duża *liczba* ludzi', 'большое количество людей', 'a large number of people'],
      ['podać *liczbę* osób', 'указать число человек', 'to state the number of people'],
      ['działania na *liczbach*', 'действия с числами', 'sums with numbers'],
      ['w *liczbie* mnogiej', 'во множественном числе', 'in the plural'],
    ],
    [
      [
        '*Liczba* miejsc na kursie jest ograniczona, więc nie czekaj z zapisem.',
        'Количество мест на курсе ограничено, так что не тяни с записью.',
        'Places on the course are limited, so don’t put off signing up.',
      ],
      [
        'Wpisz w formularzu *liczbę* dzieci, a nie ich imiona.',
        'Укажи в форме количество детей, а не их имена.',
        'Put the number of children on the form, not their names.',
      ],
      [
        'Ta *liczba* wygląda dobrze w raporcie, tylko nikt nie wie, skąd się wzięła.',
        'Это число хорошо смотрится в отчёте, только никто не знает, откуда оно взялось.',
        'That figure looks good in the report, only nobody knows where it came from.',
      ],
    ],
    [
      ['*liczba* pojedyncza', 'единственное число', 'the singular'],
      ['okrągła *liczba*', 'круглое число', 'a round number'],
    ],
    [
      '«Какое сегодня число?» – Który dzisiaj jest? Дату словом liczba не называют. Номер дома или телефона – numer.',
      'Liczba is a quantity. A date is data, and a house or phone number is numer.',
    ]
  ),
  połowa: page(
    [
      'Jedna z dwóch równych części. Także środek miesiąca albo roku.',
      'Одна из двух равных частей. А ещё середина месяца или года.',
      'One of two equal parts. Also the middle of a month or a year.',
    ],
    [
      ['*połowa* ceny', 'половина цены', 'half the price'],
      ['w *połowie* drogi', 'на полпути', 'halfway there'],
      ['oddaj mi *połowę*', 'отдай мне половину', 'give me half'],
      ['przed *połową* miesiąca', 'до середины месяца', 'before the middle of the month'],
      [
        'dwie *połowy* po czterdzieści pięć minut',
        'два тайма по сорок пять минут',
        'two halves of forty-five minutes',
      ],
    ],
    [
      [
        'Mniej więcej w *połowie* filmu zorientowałam się, że już go widziałam.',
        'Примерно на середине фильма я поняла, что уже его видела.',
        'About halfway through the film I realised I’d seen it before.',
      ],
      [
        'Czynsz płacimy po *połowie*, a rachunek za prąd zależnie od tego, kto dłużej gra na komputerze.',
        'Квартплату делим пополам, а счёт за свет – смотря кто дольше играет на компьютере.',
        'We split the rent half and half, and the electricity by who plays games longer.',
      ],
      [
        'Druga *połowa* meczu była ciekawsza, przynajmniej tak słyszał pan Rudek przez sen.',
        'Второй тайм был интереснее, по крайней мере так сквозь сон слышал Рудек.',
        'The second half was more exciting, or so Rudek heard in his sleep.',
      ],
    ],
    [
      ['za *połowę* ceny', 'за полцены', 'at half price'],
      ['druga *połowa*', 'вторая половинка', 'your other half'],
    ],
    [
      '«Половина второго» – wpół do drugiej, а не połowa drugiej.',
      'Half past one is wpół do drugiej in Polish, “halfway to the second”, not połowa.',
    ]
  ),
  'sztuczna inteligencja': page(
    [
      'Program, który odpowiada, pisze i rysuje, jakby myślał jak człowiek.',
      'Программа, которая отвечает, пишет и рисует так, будто думает как человек.',
      'A program that answers, writes and draws as if it thought like a person.',
    ],
    [
      [
        'rozwój *sztucznej inteligencji*',
        'развитие искусственного интеллекта',
        'the development of artificial intelligence',
      ],
      [
        'zapytać o to *sztuczną inteligencję*',
        'спросить об этом у нейросети',
        'to ask AI about it',
      ],
      ['praca ze *sztuczną inteligencją*', 'работа с искусственным интеллектом', 'working with AI'],
      [
        '*sztuczna inteligencja* się myli',
        'искусственный интеллект ошибается',
        'AI makes mistakes',
      ],
    ],
    [
      [
        'W pracy mamy szkolenie o tym, jak korzystać ze *sztucznej inteligencji*.',
        'На работе у нас обучение тому, как пользоваться искусственным интеллектом.',
        'At work we’re getting training on how to use artificial intelligence.',
      ],
      [
        '*Sztuczna inteligencja* przetłumaczyła mi list z urzędu na ludzki język.',
        'Нейросеть перевела мне письмо из учреждения на человеческий язык.',
        'AI translated a letter from the office into plain human language.',
      ],
      [
        'Karolina robi audycję o *sztucznej inteligencji* i pyta ją, co o tym myśli.',
        'Каролина делает передачу об искусственном интеллекте и спрашивает его самого, что он об этом думает.',
        'Karolina is making a programme about AI and is asking it what it thinks.',
      ],
    ],
    [
      ['korzystać ze *sztucznej inteligencji*', 'пользоваться нейросетями', 'to use AI'],
      [
        'narzędzie oparte na *sztucznej inteligencji*',
        'инструмент на основе ИИ',
        'an AI-based tool',
      ],
    ]
  ),
};
