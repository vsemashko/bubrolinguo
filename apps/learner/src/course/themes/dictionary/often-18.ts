import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  ograniczyć: page(
    [
      'Robisz tak, żeby czegoś było mniej albo żeby nie przekraczało jakiejś granicy.',
      'Сделать так, чтобы чего-то стало меньше.',
      'To keep something down or make there be less of it.',
    ],
    [
      ['muszę *ograniczyć* wydatki', 'мне надо урезать расходы', 'I need to cut my spending'],
      ['*ograniczam* kawę', 'я стараюсь пить поменьше кофе', 'I’m cutting down on coffee'],
      [
        'miasto *ograniczyło* prędkość',
        'в городе ограничили скорость',
        'the city has lowered the speed limit',
      ],
      ['*ogranicz* się do faktów', 'ограничься фактами', 'stick to the facts'],
    ],
    [
      [
        '*Ograniczyłem* czas przed ekranem i nagle wiem, jaki mam kolor ścian.',
        'Я стал меньше сидеть перед экраном и вдруг узнал, какого цвета у меня стены.',
        'I cut my screen time and suddenly I know what colour my walls are.',
      ],
      [
        'Zimą remont drogi *ograniczy* ruch do jednego pasa.',
        'Зимой из-за ремонта дороги движение сузят до одной полосы.',
        'This winter the roadworks will reduce traffic to one lane.',
      ],
      [
        'Na spotkaniu *ograniczamy* się do trzech tematów, inaczej siedzimy do nocy.',
        'На встрече мы ограничиваемся тремя темами, иначе сидим до ночи.',
        'At the meeting we stick to three topics, otherwise we’re there all night.',
      ],
    ],
    [
      ['*ograniczyć* do minimum', 'свести к минимуму', 'to keep to a minimum'],
      ['*ograniczyć* ryzyko', 'снизить риск', 'to reduce the risk'],
    ]
  ),
  potwór: page(
    [
      'Wielkie, straszne stworzenie z bajek i filmów.',
      'Большое страшное существо из сказок и фильмов.',
      'A big, frightening creature from stories and films.',
    ],
    [
      ['morski *potwór*', 'морское чудовище', 'a sea monster'],
      ['bać się *potwora*', 'бояться чудовища', 'to be afraid of a monster'],
      ['film o *potworach*', 'фильм про монстров', 'a film about monsters'],
      ['walczyć z *potworem*', 'сражаться с чудовищем', 'to fight a monster'],
    ],
    [
      [
        'W tej bajce *potwór* boi się ciemności i śpi przy lampce.',
        'В этой сказке чудовище боится темноты и спит с ночником.',
        'In this story the monster is afraid of the dark and sleeps with a night light.',
      ],
      [
        'Syn narysował *potwora* i mówi, że to jego pani od matematyki. Pani poprosiła o kopię.',
        'Сын нарисовал чудовище и говорит, что это учительница математики. Она попросила копию.',
        'My son drew a monster and says it’s his maths teacher. She asked for a copy.',
      ],
      [
        'Na festynie dzieci przebrały się za duchy i *potwory*.',
        'На празднике дети нарядились привидениями и монстрами.',
        'At the fair the children dressed up as ghosts and monsters.',
      ],
    ],
    [
      ['*potwór* z bajki', 'сказочное чудовище', 'a monster from a fairy tale'],
      ['*potwór* spod łóżka', 'монстр из-под кровати', 'the monster under the bed'],
    ]
  ),
  wynikać: page(
    [
      'Jedno bierze się z drugiego: z faktów można wyciągnąć taki wniosek.',
      'Когда из одного следует другое: по фактам можно сделать такой вывод.',
      'One thing comes out of another: the facts lead to that conclusion.',
    ],
    [
      ['z tego *wynika*, że…', 'из этого следует, что…', 'it follows that…'],
      [
        'to może *wynikać* ze zmęczenia',
        'это может быть от усталости',
        'it may be due to tiredness',
      ],
      [
        'kłótnie *wynikały* z pośpiechu',
        'ссоры возникали из-за спешки',
        'the quarrels came from rushing',
      ],
      [
        'problemy *wynikają* z błędu',
        'проблемы происходят из-за ошибки',
        'the problems are due to a mistake',
      ],
    ],
    [
      [
        'Z umowy *wynika*, że za drobne naprawy płaci lokator.',
        'Из договора следует, что за мелкий ремонт платит жилец.',
        'The contract says that the tenant pays for small repairs.',
      ],
      [
        'Opóźnienie *wynikało* z awarii na torach.',
        'Задержка была вызвана аварией на путях.',
        'The delay was due to a fault on the line.',
      ],
      [
        'Z ankiety *wynika*, że wszyscy lubią zebrania. Ankietę wypełniał tylko szef.',
        'По опросу выходит, что все любят собрания. Отвечал на него только начальник.',
        'The survey shows that everybody loves meetings. Only the boss filled it in.',
      ],
    ],
    [
      ['jak *wynika* z badań', 'как следует из исследований', 'as research shows'],
      ['nic z tego nie *wynika*', 'это ничего не значит', 'nothing follows from that'],
    ],
    [
      '«Следует из договора» – wynika z umowy: z и родительный. О жидкости «вытекать» – wyciekać, а не wynikać.',
      'The preposition is z with the genitive: wynika z umowy. It is about logic and causes, never about liquids.',
    ]
  ),
  wykazać: page(
    [
      'Pokazać, że coś jest prawdą albo że ktoś ma jakąś cechę.',
      'Показать, что что-то так и есть, или проявить какое-то качество.',
      'To show that something is true, or that you have a certain quality.',
    ],
    [
      ['badania *wykazały*, że…', 'исследования показали, что…', 'studies have shown that…'],
      ['*wykazać* się wiedzą', 'проявить знания', 'to show what you know'],
      ['*wykazuje* duże zainteresowanie', 'проявляет большой интерес', 'shows great interest'],
      [
        '*wykaż* dochody w zeznaniu',
        'укажи доходы в декларации',
        'list your income in the tax return',
      ],
    ],
    [
      [
        'Kontrola nie *wykazała* żadnych błędów.',
        'Проверка не выявила никаких ошибок.',
        'The inspection found no errors.',
      ],
      [
        'W nowej pracy chcę się *wykazać*, więc przychodzę pierwsza i włączam ekspres.',
        'На новой работе я хочу себя проявить, поэтому прихожу первой и включаю кофемашину.',
        'I want to prove myself in the new job, so I get in first and switch on the coffee machine.',
      ],
      [
        'Teodor *wykazał* się cierpliwością i przeczytał całą instrukcję, nawet po duńsku.',
        'Теодор проявил терпение и прочитал всю инструкцию, даже на датском.',
        'Teodor showed patience and read the whole manual, even the Danish part.',
      ],
    ],
    [
      ['*wykazać* się odwagą', 'проявить смелость', 'to show courage'],
      ['jak *wykazała* analiza', 'как показал анализ', 'as the analysis showed'],
    ],
    [
      'Проявить себя или качество – wykazać się и творительный: wykazać się cierpliwością.',
      'To show a quality is wykazać się with the instrumental: wykazać się cierpliwością.',
    ]
  ),
  obawa: page(
    [
      'Kiedy myślisz, że może stać się coś złego.',
      'Когда думаешь, что может случиться что-то нехорошее.',
      'The feeling that something bad might happen.',
    ],
    [
      ['*obawa* o zdrowie dziecka', 'тревога за здоровье ребёнка', 'worry about a child’s health'],
      ['bez *obaw*', 'не беспокойтесь', 'no need to worry'],
      [
        'z *obawą* otworzyłem rachunek',
        'я с опаской открыл счёт',
        'I opened the bill with some dread',
      ],
      [
        'mówiła o swoich *obawach*',
        'она говорила о своих опасениях',
        'she talked about her worries',
      ],
    ],
    [
      [
        'Rodzice mają *obawy*, czy sobie poradzę sama w Krakowie.',
        'Родители переживают, справлюсь ли я одна в Кракове.',
        'My parents are worried whether I’ll manage on my own in Kraków.',
      ],
      [
        'Bez *obaw*, pies tylko chce powąchać pańskie zakupy.',
        'Не бойтесь, собака просто хочет понюхать ваши покупки.',
        'Don’t worry, the dog only wants to sniff your shopping.',
      ],
      [
        'Nasze *obawy* okazały się niepotrzebne: wszyscy zdali.',
        'Наши опасения оказались напрасными: все сдали.',
        'Our fears turned out to be unnecessary: everybody passed.',
      ],
    ],
    [
      ['*obawa* przed porażką', 'боязнь неудачи', 'fear of failure'],
      ['wyrazić *obawy*', 'выразить опасения', 'to voice concerns'],
    ],
    [
      'Бояться чего-то – obawa przed и творительный: obawa przed porażką. Тревога за кого-то – obawa o: obawa o dziecko.',
      'Fear of something is obawa przed with the instrumental; worry about somebody is obawa o with the accusative.',
    ]
  ),
  podwójny: page(
    [
      'Dwa razy większy albo złożony z dwóch.',
      'В два раза больше или состоящий из двух.',
      'Twice as big, or made of two.',
    ],
    [
      ['*podwójne* łóżko', 'двуспальная кровать', 'a double bed'],
      ['pokój z *podwójnym* oknem', 'комната с двойным окном', 'a room with a double window'],
      ['zawiązać na *podwójny* węzeł', 'завязать двойным узлом', 'to tie a double knot'],
      ['*podwójna* korzyść', 'двойная выгода', 'a double benefit'],
    ],
    [
      [
        'Rower to *podwójna* oszczędność: na biletach i na siłowni.',
        'Велосипед – это двойная экономия: на билетах и на спортзале.',
        'A bike saves you twice: on tickets and on the gym.',
      ],
      [
        'Pan Rudek ma *podwójne* okna i zatyczki w uszach, bo chór ćwiczy w soboty.',
        'У Рудека двойные окна и беруши в ушах, потому что по субботам репетирует хор.',
        'Rudek has double windows and earplugs because the choir rehearses on Saturdays.',
      ],
      [
        'Za pracę w święto dostajemy *podwójną* stawkę.',
        'За работу в праздник нам платят по двойной ставке.',
        'We get double pay for working on a holiday.',
      ],
    ],
    [
      ['*podwójne* dno', 'двойное дно', 'a false bottom'],
      ['w *podwójnej* roli', 'в двойной роли', 'in a double role'],
    ]
  ),
  pogoda: page(
    [
      'To, co dzieje się na dworze: słońce, deszcz, wiatr, mróz.',
      'То, что творится на улице: солнце, дождь, ветер, мороз.',
      'What it is doing outside: sun, rain, wind or frost.',
    ],
    [
      ['jaka jest *pogoda*?', 'какая погода?', 'what’s the weather like?'],
      ['prognoza *pogody*', 'прогноз погоды', 'the weather forecast'],
      ['przy dobrej *pogodzie*', 'в хорошую погоду', 'in good weather'],
      ['cieszyć się *pogodą*', 'радоваться погоде', 'to enjoy the weather'],
    ],
    [
      [
        'Na weekend zapowiadają piękną *pogodę*, więc myję okna. Niech pada w poniedziałek.',
        'На выходные обещают прекрасную погоду, так что я мою окна. Пусть льёт в понедельник.',
        'They promise lovely weather for the weekend, so I’m washing the windows. Let it rain on Monday.',
      ],
      [
        'Sprawdź *pogodę*, zanim wyjdziesz w sandałach.',
        'Проверь погоду, прежде чем идти в сандалиях.',
        'Check the weather before you go out in sandals.',
      ],
      [
        'Gdy brakuje tematów, Teodor mówi o *pogodzie* i zawsze ma dane z trzech dni.',
        'Когда нечего сказать, Теодор говорит о погоде, и у него всегда есть данные за три дня.',
        'When there’s nothing to say, Teodor talks about the weather, with figures for three days.',
      ],
    ],
    [
      ['ładna *pogoda*', 'хорошая погода', 'nice weather'],
      ['brzydka *pogoda*', 'плохая погода', 'nasty weather'],
      ['*pogoda* ducha', 'бодрость духа', 'cheerfulness'],
    ],
    [
      'Погода по-польски pogoda, но pogodny – это и о небе, и о человеке: ясный, жизнерадостный.',
      'Pogodny describes both a clear sky and a cheerful person.',
    ]
  ),
  ależ: page(
    [
      'Dodaje emocji: mocno się zgadzasz, protestujesz albo się dziwisz.',
      'Усиливает чувства: горячее согласие, возражение или удивление.',
      'It adds feeling: eager agreement, protest or surprise.',
    ],
    [
      ['*ależ* tak!', 'ну конечно да!', 'why, yes!'],
      ['*ależ* nie ma za co', 'да не за что', 'oh, don’t mention it'],
      ['*ależ* tu zimno!', 'ну и холод тут!', 'it’s freezing in here!'],
      ['*ależ* proszę pana!', 'послушайте, ну что вы!', 'but sir, really!'],
    ],
    [
      [
        '– Przeszkadzam? – *Ależ* skąd, i tak udawałem, że pracuję.',
        '– Я мешаю? – Да что вы, я всё равно только делал вид, что работаю.',
        '“Am I disturbing you?” “Not at all, I was only pretending to work anyway.”',
      ],
      [
        '*Ależ* tu porządek! A, pomyliłem piętra.',
        'Ну и порядок тут! А, я ошибся этажом.',
        'How tidy it is in here! Oh, I’ve got the wrong floor.',
      ],
      [
        '*Ależ* to był długi tydzień.',
        'Ну и длинная же выдалась неделя.',
        'What a long week that was.',
      ],
    ],
    [
      ['*ależ* oczywiście', 'ну разумеется', 'but of course'],
      ['*ależ* skąd', 'вовсе нет', 'not at all'],
    ]
  ),
  posiadanie: page(
    [
      'Oficjalne słowo: to, że coś jest twoje albo że to masz.',
      'Официальное слово: когда что-то принадлежит тебе или есть у тебя.',
      'A formal word for the fact of having or owning something.',
    ],
    [
      ['*posiadanie* mieszkania', 'владение квартирой', 'owning a flat'],
      [
        'dowód *posiadania* roweru',
        'подтверждение, что велосипед твой',
        'proof that you own the bike',
      ],
      [
        'być w *posiadaniu* dokumentów',
        'располагать документами',
        'to be in possession of the documents',
      ],
      [
        'obowiązki związane z *posiadaniem* psa',
        'обязанности владельца собаки',
        'the duties that come with owning a dog',
      ],
    ],
    [
      [
        '*Posiadanie* samochodu w centrum to głównie szukanie parkingu.',
        'Иметь машину в центре – это в основном искать, где припарковаться.',
        'Owning a car in the city centre mostly means looking for somewhere to park.',
      ],
      [
        'Urząd jest już w *posiadaniu* pańskiego wniosku.',
        'Ваше заявление уже поступило в учреждение.',
        'The office already has your application.',
      ],
      [
        'Profesor wszedł w *posiadanie* trzeciej pary okularów, bo dwóch pierwszych nie może znaleźć.',
        'Профессор обзавёлся третьей парой очков, потому что две первые найти не может.',
        'The professor has acquired a third pair of glasses, as he can’t find the first two.',
      ],
    ],
    [
      ['*posiadanie* nieruchomości', 'владение недвижимостью', 'property ownership'],
      ['wejść w *posiadanie*', 'получить во владение', 'to come into possession'],
    ],
    [
      'В разговоре просто mieć: mam psa, а не posiadam psa. Posiadanie – слово канцелярское.',
      'In everyday speech just use mieć; posiadanie sounds official.',
    ]
  ),
  stop: page(
    [
      'Mówisz tak, żeby ktoś od razu przestał albo stanął. Także znak drogowy, a w rozmowie autostop.',
      'Так говорят, чтобы кто-то сразу остановился. Ещё это дорожный знак, а в разговоре – автостоп.',
      'What you say to make somebody stop at once. Also a road sign and, in talk, hitchhiking.',
    ],
    [
      ['znak *stop*', 'знак «стоп»', 'a stop sign'],
      ['światła *stopu*', 'стоп-сигналы', 'brake lights'],
      ['jechać *stopem*', 'ехать автостопом', 'to hitchhike'],
      ['felgi z lekkich *stopów*', 'легкосплавные диски', 'alloy wheels'],
    ],
    [
      [
        'Przed znakiem *stop* trzeba się zatrzymać, nawet gdy droga jest pusta.',
        'Перед знаком «стоп» нужно остановиться, даже если дорога пустая.',
        'You have to stop at a stop sign even when the road is empty.',
      ],
      [
        'Na studiach jeździłam *stopem* nad morze, a dziś sprawdzam, czy w pociągu działa gniazdko.',
        'Студенткой я ездила к морю автостопом, а теперь проверяю, работает ли в поезде розетка.',
        'As a student I used to hitchhike to the seaside; now I check whether the socket on the train works.',
      ],
      [
        'Brąz to *stop* miedzi i cyny, a mosiądz miedzi i cynku.',
        'Бронза – это сплав меди и олова, а латунь – меди и цинка.',
        'Bronze is an alloy of copper and tin, and brass of copper and zinc.',
      ],
    ],
    [
      ['*stop* metali', 'сплав металлов', 'a metal alloy'],
      ['powiedzieć *stop*', 'сказать «стоп»', 'to say stop'],
    ],
    [
      'Stop – ещё и «сплав»: stop metali. А stopy чаще всего от слова stopa: ступня или ставка.',
      'Stop is also an alloy: stop metali. And stopy usually comes from stopa, a foot or a rate.',
    ]
  ),
  praktyka: page(
    [
      'Robienie czegoś naprawdę, nie tylko czytanie o tym. To też staż studenta w firmie.',
      'Когда что-то делают на самом деле, а не только читают об этом. А ещё это студенческая практика.',
      'Actually doing something, not just reading about it. Also a student’s placement.',
    ],
    [
      ['w *praktyce*', 'на практике', 'in practice'],
      [
        'mieć *praktyki* w szpitalu',
        'проходить практику в больнице',
        'to do a placement at a hospital',
      ],
      [
        'teoria nie wygra z *praktyką*',
        'теория не заменит практику',
        'theory is no match for practice',
      ],
      ['wcielić plan w *praktykę*', 'воплотить план в жизнь', 'to put a plan into practice'],
    ],
    [
      [
        'Studenci odbywają *praktyki* latem, najczęściej przy kserokopiarce.',
        'Студенты проходят практику летом, чаще всего возле ксерокса.',
        'Students do their placements in summer, mostly beside the photocopier.',
      ],
      [
        'Po roku *praktyki* parkuję równolegle za drugim razem.',
        'После года тренировок я паркуюсь параллельно со второй попытки.',
        'After a year of practice I can parallel park on the second go.',
      ],
      [
        'W *praktyce* sklep otwierają kwadrans po ósmej.',
        'На деле магазин открывают в четверть девятого.',
        'In practice the shop opens at a quarter past eight.',
      ],
    ],
    [
      ['lata *praktyki*', 'годы практики', 'years of practice'],
      ['*praktyka* czyni mistrza', 'повторенье – мать ученья', 'practice makes perfect'],
    ]
  ),
  wyścig: page(
    [
      'Zawody o to, kto będzie pierwszy albo najszybszy.',
      'Состязание за то, кто придёт первым или окажется быстрее.',
      'A contest to see who is first or fastest.',
    ],
    [
      ['*wyścig* kolarski', 'велогонка', 'a cycling race'],
      [
        'przed *wyścigiem* sprawdź opony',
        'перед гонкой проверь шины',
        'check your tyres before the race',
      ],
      ['wystartować w *wyścigu*', 'участвовать в гонке', 'to take part in a race'],
      ['chodzić na *wyścigi* konne', 'ходить на скачки', 'to go to the horse races'],
    ],
    [
      [
        'Z powodu *wyścigu* kolarskiego zamknęli pół centrum.',
        'Из-за велогонки перекрыли полцентра.',
        'Half the city centre is closed because of a cycling race.',
      ],
      [
        'Dzejson przed *wyścigiem* układa włosy, bo na mecie robią zdjęcia.',
        'Джейсон перед забегом укладывает волосы, потому что на финише фотографируют.',
        'Dzejson does his hair before a race because they take photos at the finish.',
      ],
      [
        'Sprzątamy na *wyścigi*, przegrany myje łazienkę.',
        'Убираемся наперегонки: проигравший моет ванную.',
        'We race each other at cleaning, and the loser does the bathroom.',
      ],
    ],
    [
      ['*wyścig* z czasem', 'гонка со временем', 'a race against time'],
      ['na *wyścigi*', 'наперегонки', 'trying to outdo each other'],
    ]
  ),
  pełnia: page(
    [
      'Noc, gdy widać cały okrągły księżyc. Też chwila, gdy czegoś jest najwięcej.',
      'Когда луна совсем круглая. А ещё самый разгар чего-то, например лета.',
      'When the moon is completely round. Also the height of something, say of summer.',
    ],
    [
      ['dziś jest *pełnia*', 'сегодня полнолуние', 'there’s a full moon tonight'],
      ['patrzeć na *pełnię*', 'смотреть на полную луну', 'to look at the full moon'],
      ['w *pełni* się zgadzam', 'я полностью согласна', 'I fully agree'],
      [
        'cieszyć się *pełnią* życia',
        'наслаждаться жизнью в полной мере',
        'to enjoy life to the full',
      ],
    ],
    [
      [
        'Jest *pełnia* lata, a w biurze ktoś włączył grzejnik.',
        'Лето в самом разгаре, а в офисе кто-то включил обогреватель.',
        'It’s the height of summer and somebody at the office has switched a heater on.',
      ],
      [
        'Nie w *pełni* rozumiem tę umowę, proszę wytłumaczyć punkt piąty.',
        'Я не совсем понимаю этот договор, объясните, пожалуйста, пятый пункт.',
        'I don’t fully understand this contract, could you explain point five?',
      ],
      [
        'Przy *pełni* księżyca ogród widać prawie jak w dzień.',
        'В полнолуние сад видно почти как днём.',
        'With a full moon you can see the garden almost as well as by day.',
      ],
    ],
    [
      ['w *pełni*', 'полностью', 'fully'],
      ['*pełnia* szczęścia', 'полное счастье', 'complete happiness'],
    ],
    [
      '«Полностью» – w pełni. Это родственник слова pełny, а не отдельное наречие.',
      '“Fully” is w pełni, literally “in fullness”.',
    ]
  ),
  porzucić: page(
    [
      'Zostawić kogoś albo coś i nie wracać, także plan czy zawód.',
      'Оставить кого-то или что-то насовсем, в том числе план или профессию.',
      'To leave somebody or something for good, including a plan or a career.',
    ],
    [
      ['*porzucić* nadzieję', 'оставить надежду', 'to give up hope'],
      ['*porzuciła* pracę w banku', 'она бросила работу в банке', 'she quit her job at the bank'],
      ['nie *porzucaj* marzeń', 'не бросай мечты', 'don’t give up your dreams'],
      [
        'ktoś *porzucił* kanapę pod blokiem',
        'кто-то бросил диван у дома',
        'somebody has dumped a sofa outside the block',
      ],
    ],
    [
      [
        'Latem niektórzy *porzucają* śmieci w lesie, choć kosz stoi obok.',
        'Летом некоторые бросают мусор в лесу, хотя урна рядом.',
        'In summer some people dump rubbish in the woods, with a bin right there.',
      ],
      [
        'Bociana na chwilę *porzuciła* operę dla karaoke i teraz nie oddaje mikrofonu.',
        'Бочана ненадолго променяла оперу на караоке и теперь не отдаёт микрофон.',
        'Bociana left opera for karaoke for a while and now won’t hand back the microphone.',
      ],
      [
        'Nie *porzucę* nauki polskiego, nawet jeśli dopełniacz mnie nie lubi.',
        'Я не брошу учить польский, даже если родительный падеж меня не любит.',
        'I won’t give up Polish, even if the genitive doesn’t like me.',
      ],
    ],
    [
      ['*porzucić* studia', 'бросить учёбу', 'to drop out'],
      ['*porzucić* samochód', 'бросить машину', 'to abandon a car'],
    ],
    [
      '«Бросить курить» – rzucić palenie, без po-. Porzucić звучит книжно и значит «насовсем».',
      'For quitting a habit say rzucić; porzucić is more bookish and final.',
    ]
  ),
  włączyć: page(
    [
      'Sprawić, że urządzenie zaczyna działać, albo dodać coś do całości.',
      'Сделать так, чтобы прибор заработал, или добавить что-то к целому.',
      'To make a device start working, or to add something to a whole.',
    ],
    [
      ['*włączyć* ogrzewanie', 'включить отопление', 'to turn the heating on'],
      ['*włączyłam* pralkę', 'я включила стиральную машину', 'I put the washing machine on'],
      ['*włączamy* się do akcji', 'мы присоединяемся к акции', 'we’re joining the campaign'],
      ['nie *włączaj* jeszcze radia', 'пока не включай радио', 'don’t put the radio on yet'],
    ],
    [
      [
        'Zanim zadzwonisz po fachowca, sprawdź, czy ktoś w ogóle *włączył* to do prądu.',
        'Прежде чем звать мастера, проверь, включил ли это кто-нибудь в розетку.',
        'Before you call a repairman, check that somebody has actually plugged the thing in.',
      ],
      [
        '*Włączę* tylko jeden odcinek, powiedziałam o dwudziestej. Jest trzecia.',
        'Включу только одну серию, сказала я в восемь вечера. Сейчас три часа ночи.',
        'I’ll put on just one episode, I said at eight. It’s three in the morning.',
      ],
      [
        'Ogrzewanie w biurze *włączają* dopiero wtedy, gdy wszyscy już kichają.',
        'Отопление в офисе включают только тогда, когда все уже чихают.',
        'They only turn the office heating on once everybody is already sneezing.',
      ],
    ],
    [
      ['*włączyć* się do rozmowy', 'вступить в разговор', 'to join a conversation'],
      ['*włączyć* kierunkowskaz', 'включить поворотник', 'to indicate'],
    ],
    [
      'Следи за приставкой: włączyć – включить, wyłączyć – выключить. Присоединиться – włączyć się do и родительный.',
      'Wyłączyć means off, włączyć means on. To join in is włączyć się do.',
    ]
  ),
  głosowanie: page(
    [
      'Każdy mówi, co wybiera, a potem liczy się głosy.',
      'Каждый говорит, за что он, а потом считают голоса.',
      'Everyone says what they choose and then the votes are counted.',
    ],
    [
      ['wziąć udział w *głosowaniu*', 'принять участие в голосовании', 'to take part in a vote'],
      ['wynik *głosowania*', 'результат голосования', 'the result of the vote'],
      ['przed *głosowaniem*', 'перед голосованием', 'before the vote'],
      ['*głosowanie* przez internet', 'голосование через интернет', 'online voting'],
    ],
    [
      [
        'W *głosowaniu* mieszkańców wygrał plac zabaw, a nie parking.',
        'На голосовании жильцов победила детская площадка, а не парковка.',
        'In the residents’ vote the playground beat the car park.',
      ],
      [
        'Wyniki *głosowania* ogłoszą jutro rano.',
        'Результаты голосования объявят завтра утром.',
        'The results of the vote will be announced tomorrow morning.',
      ],
      [
        'Profesor zarządził tajne *głosowanie* nad terminem egzaminu i poznał wszystkie charaktery pisma.',
        'Профессор устроил тайное голосование о дате экзамена и узнал все почерки.',
        'The professor held a secret ballot on the exam date and recognised every handwriting.',
      ],
    ],
    [
      ['tajne *głosowanie*', 'тайное голосование', 'a secret ballot'],
      ['poddać pod *głosowanie*', 'поставить на голосование', 'to put to the vote'],
    ]
  ),
  padać: page(
    [
      'O deszczu i śniegu: leci z nieba. O rzeczach i ludziach: leci w dół.',
      'О дожде и снеге – идёт с неба. О вещах и людях – летит вниз.',
      'Of rain or snow: it comes down. Of things and people: they fall.',
    ],
    [
      ['*pada* śnieg', 'идёт снег', 'it’s snowing'],
      ['czy będzie *padać*?', 'будет дождь?', 'is it going to rain?'],
      ['wczoraj *padało* cały dzień', 'вчера весь день шёл дождь', 'it rained all day yesterday'],
      ['liście *padają* na ścieżkę', 'листья падают на дорожку', 'leaves fall onto the path'],
      ['*padam* ze zmęczenia', 'я валюсь с ног от усталости', 'I’m dead on my feet'],
    ],
    [
      [
        'Jeśli jutro będzie *padało*, piknik robimy w salonie.',
        'Если завтра пойдёт дождь, пикник устроим в гостиной.',
        'If it rains tomorrow, we’ll have the picnic in the living room.',
      ],
      [
        'Po całym dniu sprzątania *padam* na kanapę i udaję poduszkę.',
        'После целого дня уборки я падаю на диван и притворяюсь подушкой.',
        'After a whole day of cleaning I drop onto the sofa and pretend to be a cushion.',
      ],
      [
        'Na zebraniu *padały* różne pomysły, także jeden dobry.',
        'На собрании звучали разные идеи, в том числе одна хорошая.',
        'Various ideas came up at the meeting, including one good one.',
      ],
    ],
    [
      ['*pada* deszcz', 'идёт дождь', 'it’s raining'],
      ['*padać* bez przerwy', 'идти не переставая', 'to rain non-stop'],
    ],
    [
      '«Идёт дождь» – pada deszcz, а не idzie. А один раз упасть – upaść или spaść, не padać.',
      'Rain does not “go” in Polish: pada deszcz. For a single fall use upaść or spaść.',
    ]
  ),
  księga: page(
    [
      'Duża, gruba, ważna książka albo zeszyt na wpisy i rachunki.',
      'Большая, важная книга или журнал для записей и счетов.',
      'A big, important book, or a volume for records and accounts.',
    ],
    [
      ['stara *księga*', 'старинный фолиант', 'an old tome'],
      ['wpis do *księgi* gości', 'запись в книге отзывов', 'an entry in the guest book'],
      ['zapisane w *księdze*', 'записано в книге', 'written down in the book'],
      ['prowadzić *księgi* rachunkowe', 'вести бухгалтерские книги', 'to keep the accounts'],
      ['szukać w starych *księgach*', 'искать в старых книгах', 'to search old registers'],
    ],
    [
      [
        'Przed zakupem mieszkania trzeba sprawdzić *księgę* wieczystą.',
        'Перед покупкой квартиры нужно проверить реестровую запись о ней.',
        'Before buying a flat you need to check the land register.',
      ],
      [
        'W schronisku leży *księga*, do której turyści wpisują pogodę i żale.',
        'В приюте лежит книга, куда туристы записывают погоду и жалобы.',
        'At the hostel there’s a book where hikers write down the weather and their grievances.',
      ],
      [
        'Profesor otworzył *księgę* i kichał przez dobrą minutę.',
        'Профессор открыл фолиант и чихал добрую минуту.',
        'The professor opened the tome and sneezed for a full minute.',
      ],
    ],
    [
      ['*księga* gości', 'книга отзывов', 'a guest book'],
      ['*księga* wieczysta', 'реестр прав на недвижимость', 'a land register'],
    ]
  ),
  ścieżka: page(
    [
      'Wąska dróżka, którą idzie się pieszo albo jedzie rowerem.',
      'Узкая дорожка, по которой ходят пешком или ездят на велосипеде.',
      'A narrow way for walking or cycling.',
    ],
    [
      ['*ścieżka* rowerowa', 'велодорожка', 'a cycle path'],
      ['jechać *ścieżką*', 'ехать по дорожке', 'to ride along a path'],
      ['zejść ze *ścieżki*', 'сойти с тропинки', 'to step off the path'],
      [
        'w parku jest dużo *ścieżek*',
        'в парке много дорожек',
        'there are lots of paths in the park',
      ],
    ],
    [
      [
        'Nie idź *ścieżką* rowerową, bo rowerzyści mają dzwonki i opinie.',
        'Не иди по велодорожке: у велосипедистов есть звонки и своё мнение.',
        'Don’t walk on the cycle path: cyclists have bells and opinions.',
      ],
      [
        'Wzdłuż rzeki biegnie równa *ścieżka*, dobra dla wózka.',
        'Вдоль реки идёт ровная дорожка, удобная для коляски.',
        'A smooth path runs along the river, fine for a pram.',
      ],
      [
        'Pan Rudek chodzi do sklepu *ścieżką* za garażami, żeby nikogo nie spotkać.',
        'Рудек ходит в магазин тропинкой за гаражами, чтобы никого не встретить.',
        'Rudek takes the path behind the garages to the shop so as not to meet anybody.',
      ],
    ],
    [
      ['*ścieżka* dźwiękowa', 'саундтрек', 'a soundtrack'],
      ['*ścieżka* kariery', 'карьерный путь', 'a career path'],
    ]
  ),
  winny: page(
    [
      'Taki, przez którego stało się coś złego. Także: taki, który ma komuś coś oddać.',
      'Тот, из-за кого случилось что-то плохое. А ещё тот, кто кому-то должен.',
      'The one who caused something bad. Also somebody who owes something.',
    ],
    [
      ['czuję się *winny*', 'я чувствую себя виноватым', 'I feel guilty'],
      ['to ona jest *winna*', 'это она виновата', 'she’s the one to blame'],
      ['jestem ci *winna* dychę', 'я тебе должна десятку', 'I owe you a tenner'],
      ['szukać *winnych*', 'искать виноватых', 'to look for someone to blame'],
    ],
    [
      [
        'Jestem panu *winien* przeprosiny i jedno pudełko po pierogach.',
        'Я должен перед вами извиниться и вернуть коробку из-под вареников.',
        'I owe you an apology and a pierogi box.',
      ],
      [
        'Sąd uznał, że kierowca nie jest *winny*.',
        'Суд признал, что водитель не виновен.',
        'The court found that the driver was not guilty.',
      ],
      [
        'Za opóźnienie *winna* jest drukarka, ja tylko na nią patrzyłem.',
        'В задержке виноват принтер, я на него только смотрел.',
        'The printer is to blame for the delay; I was only looking at it.',
      ],
    ],
    [
      ['być *winnym* wypadku', 'быть виновником аварии', 'to be to blame for an accident'],
      ['ile jestem *winny*?', 'сколько я должен?', 'how much do I owe?'],
    ],
    [
      'О долге спрашивают и так: ile jestem winien? А ocet winny – это уже «винный уксус».',
      'Winny can also mean “made with wine”: ocet winny, wine vinegar.',
    ]
  ),
  wprost: page(
    [
      'Bez owijania w bawełnę, od razu to, co myślisz. Albo prosto, bez przystanków.',
      'Без обиняков, как есть. Или прямо, никуда не сворачивая.',
      'Without beating about the bush. Or straight, with no detour.',
    ],
    [
      ['powiedzieć coś *wprost*', 'сказать прямо', 'to say something outright'],
      ['zapytaj go *wprost*', 'спроси его напрямую', 'ask him directly'],
      [
        'z pracy *wprost* na lotnisko',
        'с работы сразу в аэропорт',
        'straight from work to the airport',
      ],
      ['*wprost* przeciwnie', 'как раз наоборот', 'quite the opposite'],
      ['to *wprost* niewiarygodne', 'это просто невероятно', 'that’s simply unbelievable'],
    ],
    [
      [
        'Proszę mówić *wprost*, czy ten samochód da się jeszcze naprawić.',
        'Скажите прямо, можно ли ещё починить эту машину.',
        'Please tell me straight whether this car can still be repaired.',
      ],
      [
        '– Nudzisz się? – *Wprost* przeciwnie, liczę kafelki.',
        '– Тебе скучно? – Наоборот, я считаю плитки.',
        '“Are you bored?” “Quite the opposite, I’m counting tiles.”',
      ],
      [
        'Dzieci pobiegły ze szkoły *wprost* do cukierni.',
        'Дети побежали из школы прямиком в кондитерскую.',
        'The children ran from school straight to the cake shop.',
      ],
    ],
    [
      ['*wprost* proporcjonalnie', 'прямо пропорционально', 'in direct proportion'],
      ['nie *wprost*', 'намёками', 'indirectly'],
    ]
  ),
  album: page(
    [
      'Książka na zdjęcia albo z dużymi obrazami. Także płyta z piosenkami.',
      'Книга для фото или с репродукциями. А ещё музыкальный альбом.',
      'A book for photos or full of pictures. Also a record of songs.',
    ],
    [
      ['rodzinny *album*', 'семейный альбом', 'a family album'],
      ['zdjęcia z *albumu*', 'фото из альбома', 'photos from the album'],
      ['piosenka na nowym *albumie*', 'песня на новом альбоме', 'a song on the new album'],
      ['przeglądać stare *albumy*', 'листать старые альбомы', 'to look through old albums'],
    ],
    [
      [
        'Babcia wyciąga *album* zawsze wtedy, gdy przyprowadzam kogoś nowego.',
        'Бабушка достаёт альбом всякий раз, когда я привожу кого-то нового.',
        'Grandma gets the album out whenever I bring somebody new.',
      ],
      [
        'Bociana nagrała *album* i rozdaje go sąsiadom, także tym z zatyczkami.',
        'Бочана записала альбом и раздаёт его соседям, даже тем, кто ходит с берушами.',
        'Bociana has recorded an album and is handing it to the neighbours, even those with earplugs.',
      ],
      [
        'Na urodziny dostał *album* o polskich zamkach.',
        'На день рождения он получил альбом о польских замках.',
        'For his birthday he got a picture book about Polish castles.',
      ],
    ],
    [
      ['*album* ze zdjęciami', 'фотоальбом', 'a photo album'],
      ['wydać *album*', 'выпустить альбом', 'to release an album'],
    ]
  ),
  pozostawić: page(
    [
      'To samo co „zostawić”, tylko bardziej oficjalnie: z ogłoszeń i pism.',
      'То же, что zostawić, но официальнее: в объявлениях и документах.',
      'The same as zostawić but more formal, as in notices and letters.',
    ],
    [
      ['*pozostawić* bez odpowiedzi', 'оставить без ответа', 'to leave unanswered'],
      [
        'hotel *pozostawia* wiele do życzenia',
        'отель оставляет желать лучшего',
        'the hotel leaves much to be desired',
      ],
      [
        '*pozostawiła* po sobie porządek',
        'она оставила после себя порядок',
        'she left things tidy behind her',
      ],
      ['decyzję *pozostawiam* panu', 'решение оставляю за вами', 'I leave the decision to you'],
    ],
    [
      [
        'Goście *pozostawiają* kurtki w szatni i dostają numerek.',
        'Посетители оставляют куртки в гардеробе и получают номерок.',
        'Guests leave their coats in the cloakroom and get a numbered tag.',
      ],
      [
        'Proszę *pozostawić* wiadomość po sygnale.',
        'Пожалуйста, оставьте сообщение после сигнала.',
        'Please leave a message after the tone.',
      ],
      [
        'Dzejson *pozostawił* klientce grzywkę i od tej pory się nie widzieli.',
        'Джейсон оставил клиентке чёлку, и с тех пор они не виделись.',
        'Dzejson left the client her fringe, and they haven’t met since.',
      ],
    ],
    [
      ['*pozostawić* ślad', 'оставить след', 'to leave a trace'],
      ['*pozostawić* bez zmian', 'оставить без изменений', 'to leave unchanged'],
    ]
  ),
  istotny: page(
    [
      'Ważny, taki, który coś naprawdę zmienia.',
      'Важный, такой, что действительно что-то меняет.',
      'Important enough to make a real difference.',
    ],
    [
      ['*istotny* szczegół', 'существенная деталь', 'an important detail'],
      ['to nie jest *istotne*', 'это несущественно', 'that’s beside the point'],
      [
        '*istotna* zmiana w umowie',
        'существенное изменение в договоре',
        'a significant change to the contract',
      ],
      ['nie pominąć *istotnych* faktów', 'не упустить важные факты', 'not to leave out key facts'],
    ],
    [
      [
        'Kolor auta nie jest *istotny*, ważne, żeby zapalało w styczniu.',
        'Цвет машины не важен, главное, чтобы в январе она заводилась.',
        'The colour of the car doesn’t matter as long as it starts in January.',
      ],
      [
        'Proszę podać wszystkie *istotne* informacje o chorobach w rodzinie.',
        'Укажите все существенные сведения о болезнях в семье.',
        'Please give all relevant information about illnesses in the family.',
      ],
      [
        'Profesor pominął jeden *istotny* drobiazg: datę.',
        'Профессор упустил одну существенную мелочь: дату.',
        'The professor left out one significant little thing: the date.',
      ],
    ],
    [
      ['*istotny* wpływ', 'существенное влияние', 'a significant influence'],
      ['co *istotne*', 'что важно', 'importantly'],
    ]
  ),
  norma: page(
    [
      'To, co jest zwykłe i oczekiwane, albo ilość, której wymagają przepisy.',
      'То, что считается обычным, или уровень, который требуют правила.',
      'What is usual and expected, or the level the rules require.',
    ],
    [
      ['stać się *normą*', 'стать нормой', 'to become the norm'],
      ['przekroczenie *norm* hałasu', 'превышение норм по шуму', 'breaking the noise limits'],
      ['taka jest *norma*', 'так положено', 'that’s the standard'],
      ['wrócić do *normy*', 'вернуться к норме', 'to get back to normal'],
      ['spełniać unijne *normy*', 'соответствовать нормам ЕС', 'to meet EU standards'],
    ],
    [
      [
        'Wyniki krwi są w *normie*, więc może pan przestać czytać internet.',
        'Анализы крови в норме, так что можете перестать читать интернет.',
        'Your blood results are normal, so you can stop reading the internet.',
      ],
      [
        'Po świętach życie powoli wraca do *normy*, a spodnie jeszcze nie.',
        'После праздников жизнь понемногу входит в колею, а брюки пока нет.',
        'After the holidays life slowly gets back to normal; the trousers don’t yet.',
      ],
      [
        'Wiertarka pana z góry przekracza wszystkie *normy*.',
        'Дрель жильца сверху превышает все мыслимые нормы.',
        'The drill of the man upstairs breaks every limit there is.',
      ],
    ],
    [
      ['przekroczyć *normę*', 'превысить норму', 'to exceed the limit'],
      ['zgodnie z *normą*', 'согласно норме', 'according to the standard'],
    ],
    [
      '«Анализы в норме» – wyniki są w normie. А на «как дела?» вместо «нормально» чаще отвечают w porządku.',
      'Test results are w normie. To “how are you” Poles more often say w porządku than normalnie.',
    ]
  ),
  detektyw: page(
    [
      'Człowiek, który zbiera ślady i ustala, kto co zrobił.',
      'Человек, который собирает улики и выясняет, кто что сделал. Сыщик, а не книга.',
      'A person who gathers clues and finds out who did what.',
    ],
    [
      ['prywatny *detektyw*', 'частный детектив', 'a private detective'],
      ['biuro *detektywów*', 'детективное агентство', 'a detective agency'],
      ['bawić się w *detektywa*', 'играть в сыщика', 'to play detective'],
      ['znani książkowi *detektywi*', 'знаменитые книжные сыщики', 'famous fictional detectives'],
    ],
    [
      [
        'W tym serialu *detektyw* od razu wie, kto jest winny, ale czeka do końca odcinka.',
        'В этом сериале сыщик сразу знает, кто виноват, но ждёт конца серии.',
        'In this series the detective knows at once who did it but waits till the end of the episode.',
      ],
      [
        'Profesor sam był *detektywem* przez godzinę, aż znalazł klucze we własnym bucie.',
        'Профессор целый час был сыщиком, пока не нашёл ключи в собственном ботинке.',
        'The professor played detective for an hour until he found the keys in his own shoe.',
      ],
      [
        'Sąsiadka z parteru zastąpi trzech *detektywów* i nie bierze pieniędzy.',
        'Соседка с первого этажа заменит трёх сыщиков и денег не берёт.',
        'The woman on the ground floor is worth three detectives and charges nothing.',
      ],
    ],
    [
      ['serial o *detektywie*', 'сериал о сыщике', 'a series about a detective'],
      ['wynająć *detektywa*', 'нанять детектива', 'to hire a detective'],
    ],
    [
      'Детектив-книга или фильм – это kryminał, а не detektyw. Detektyw – только человек.',
      'A detective story or film is a kryminał; detektyw is only the person.',
    ]
  ),
  tłum: page(
    [
      'Bardzo dużo ludzi w jednym miejscu.',
      'Очень много людей в одном месте.',
      'A very large number of people in one place.',
    ],
    [
      ['przeciskać się przez *tłum*', 'протискиваться сквозь толпу', 'to squeeze through a crowd'],
      ['zniknąć w *tłumie*', 'затеряться в толпе', 'to vanish into the crowd'],
      ['*tłumy* turystów', 'толпы туристов', 'crowds of tourists'],
      ['nie lubię *tłumów*', 'я не люблю толпу', 'I don’t like crowds'],
    ],
    [
      [
        'Latem nad morzem są takie *tłumy*, że ręcznik rozkłada się o świcie.',
        'Летом на море такие толпы, что полотенце расстилают на рассвете.',
        'In summer the seaside is so crowded that people lay out their towels at dawn.',
      ],
      [
        'Zgubiłam koleżankę w *tłumie*, ale słyszałam jej śmiech.',
        'Я потеряла подругу в толпе, но слышала её смех.',
        'I lost my friend in the crowd, but I could hear her laughing.',
      ],
      [
        'Przed wejściem na stadion zebrał się wielki *tłum*.',
        'Перед входом на стадион собралась огромная толпа.',
        'A huge crowd gathered outside the stadium.',
      ],
    ],
    [
      ['*tłum* ludzi', 'толпа людей', 'a crowd of people'],
      ['walić *tłumami*', 'валить толпами', 'to flock'],
    ],
    [
      'Tłum – толпа, мужского рода: ten tłum. Tłumaczyć – это переводить и объяснять, совсем другое слово.',
      'Tłum is masculine and means a crowd; tłumaczyć, to translate, is a different word.',
    ]
  ),
  funkcja: page(
    [
      'To, do czego coś służy, co urządzenie umie, albo rola człowieka w grupie.',
      'Для чего что-то нужно, что умеет прибор, или роль человека в коллективе.',
      'What something is for, what a device can do, or a person’s role in a group.',
    ],
    [
      ['bez tej *funkcji*', 'без этой функции', 'without this feature'],
      ['jaka jest *funkcja* tego guzika?', 'для чего эта кнопка?', 'what is this button for?'],
      ['telefon z wieloma *funkcjami*', 'телефон с кучей функций', 'a phone with lots of features'],
      ['objąć nową *funkcję*', 'вступить в новую должность', 'to take up a new post'],
    ],
    [
      [
        'Czy ten piekarnik ma *funkcję* czyszczenia? Pytam ze względów osobistych.',
        'Есть ли у этой духовки функция очистки? Спрашиваю из личных соображений.',
        'Does this oven have a self-cleaning setting? I’m asking for personal reasons.',
      ],
      [
        'Teodor pełni *funkcję* gospodarza grupy i prowadzi tabelkę, kto przynosi mleko.',
        'Теодор у нас за старшего и ведёт таблицу, кто приносит молоко.',
        'Teodor is the group’s organiser and keeps a chart of who brings the milk.',
      ],
      [
        'Wyjaśnię, jakie *funkcje* mają te przyciski na pilocie.',
        'Я объясню, что делают эти кнопки на пульте.',
        'I’ll explain what these buttons on the remote do.',
      ],
    ],
    [
      ['pełnić *funkcję*', 'выполнять функцию', 'to serve as'],
      ['*funkcja* matematyczna', 'математическая функция', 'a mathematical function'],
    ]
  ),
  załoga: page(
    [
      'Ludzie, którzy razem pracują na statku lub w samolocie. Czasem też cała firma.',
      'Люди, которые вместе работают на судне или в самолёте. Иногда весь коллектив.',
      'The people who work on a ship or a plane. Sometimes a whole company’s staff.',
    ],
    [
      ['*załoga* statku', 'экипаж корабля', 'a ship’s crew'],
      ['członek *załogi*', 'член экипажа', 'a crew member'],
      ['rozmawiać z *załogą*', 'говорить с коллективом', 'to talk to the staff'],
      ['podziękować *załodze*', 'поблагодарить экипаж', 'to thank the crew'],
    ],
    [
      [
        'Kapitan zebrał *załogę* i zapytał, kto zjadł ostatnie ciastka.',
        'Капитан собрал экипаж и спросил, кто съел последнее печенье.',
        'The captain called the crew together and asked who had eaten the last biscuits.',
      ],
      [
        'Nasza kajakowa *załoga* to dwie osoby i jedno wiosło.',
        'Экипаж нашей байдарки – два человека и одно весло.',
        'Our kayak crew is two people and one paddle.',
      ],
      [
        'Dyrektor podziękował całej *załodze* za ciężki rok.',
        'Директор поблагодарил весь коллектив за трудный год.',
        'The director thanked all the staff for a hard year.',
      ],
    ],
    [
      ['cała *załoga*', 'весь экипаж', 'the whole crew'],
      ['*załoga* karetki', 'бригада скорой', 'an ambulance crew'],
    ]
  ),
  pokaz: page(
    [
      'Ktoś coś pokazuje publiczności: modę, film, sztuczne ognie, działanie sprzętu.',
      'Когда что-то показывают публике: моду, фильм, салют, работу прибора.',
      'Something put on for people to watch: fashion, a film, fireworks, how a device works.',
    ],
    [
      ['*pokaz* mody', 'показ мод', 'a fashion show'],
      ['początek *pokazu*', 'начало показа', 'the start of the show'],
      ['po *pokazie* filmu', 'после показа фильма', 'after the screening'],
      ['chodzić na *pokazy* lotnicze', 'ходить на авиашоу', 'to go to air shows'],
      ['to tylko na *pokaz*', 'это всё напоказ', 'that’s only for show'],
    ],
    [
      [
        '*Pokaz* garnków trwał dwie godziny, a darmowy obiad pięć minut.',
        'Презентация кастрюль длилась два часа, а бесплатный обед пять минут.',
        'The cookware demonstration took two hours and the free lunch five minutes.',
      ],
      [
        'Przed *pokazem* prosimy wyciszyć telefony.',
        'Перед показом просим выключить звук на телефонах.',
        'Please silence your phones before the show.',
      ],
      [
        'Gość uśmiecha się na *pokaz*, a w środku liczy minuty.',
        'Гость улыбается напоказ, а про себя считает минуты.',
        'The guest smiles for show while secretly counting the minutes.',
      ],
    ],
    [
      ['*pokaz* sztucznych ogni', 'фейерверк, салют', 'a firework display'],
      ['*pokaz* slajdów', 'слайд-шоу', 'a slide show'],
    ]
  ),
  rzadko: page(
    [
      'Nie za często: raz na jakiś czas, z długimi przerwami.',
      'Нечасто: от случая к случаю, с большими перерывами.',
      'Not often, with long gaps in between.',
    ],
    [
      ['*rzadko* kiedy', 'редко когда', 'hardly ever'],
      ['bardzo *rzadko*', 'очень редко', 'very rarely'],
      ['widujemy się *rzadko*', 'мы редко видимся', 'we don’t see each other often'],
      ['*rzadko* spotykany', 'редко встречающийся', 'rarely found'],
      ['nie tak *rzadko*', 'не так уж редко', 'not so rarely'],
    ],
    [
      [
        'Autobus na tej linii jeździ *rzadko*, lepiej sprawdź rozkład.',
        'Автобус по этому маршруту ходит редко, лучше проверь расписание.',
        'The bus on this line doesn’t run often, better check the timetable.',
      ],
      [
        'Pan Rudek *rzadko* się uśmiecha, ale sąsiedzi mają to na zdjęciu.',
        'Рудек редко улыбается, но у соседей есть фото.',
        'Rudek rarely smiles, but the neighbours have it on photo.',
      ],
      [
        '*Rzadko* kto czyta regulamin do końca.',
        'Мало кто дочитывает правила до конца.',
        'Hardly anybody reads the rules to the end.',
      ],
    ],
    [
      ['*rzadko* bywać w domu', 'редко бывать дома', 'to be rarely at home'],
      ['*rzadko* kto', 'мало кто', 'hardly anybody'],
    ],
    [
      'Прилагательное rzadki – и «редкий», и «жидкий»: rzadka zupa.',
      'The adjective rzadki means both “rare” and “thin, runny”: rzadka zupa.',
    ]
  ),
  praktycznie: page(
    [
      'Prawie, w zasadzie. Albo tak, żeby było wygodnie i z pożytkiem.',
      'Почти что, по сути. Или так, чтобы было удобно и с толком.',
      'Almost, as good as. Or in a sensible, useful way.',
    ],
    [
      ['*praktycznie* niemożliwe', 'практически невозможно', 'practically impossible'],
      ['*praktycznie* wszyscy', 'почти все', 'practically everybody'],
      ['ubrać się *praktycznie*', 'одеться практично', 'to dress sensibly'],
      [
        'kuchnia urządzona *praktycznie*',
        'удобно обставленная кухня',
        'a sensibly laid out kitchen',
      ],
      ['*praktycznie* rzecz biorąc', 'по сути дела', 'for all practical purposes'],
    ],
    [
      [
        'Nic nie jadłem od rana, *praktycznie* jestem przezroczysty.',
        'Я с утра ничего не ел, я уже практически прозрачный.',
        'I haven’t eaten since morning, I’m practically see-through.',
      ],
      [
        'Ten sklep jest *praktycznie* pod domem, dwie minuty pieszo.',
        'Этот магазин буквально у дома, две минуты пешком.',
        'The shop is practically on the doorstep, two minutes on foot.',
      ],
      [
        'Teodor pakuje się *praktycznie*: trzy koszule i przedłużacz.',
        'Теодор пакуется практично: три рубашки и удлинитель.',
        'Teodor packs sensibly: three shirts and an extension lead.',
      ],
    ],
    [
      ['*praktycznie* nic', 'практически ничего', 'next to nothing'],
      ['*praktycznie* za darmo', 'почти даром', 'practically free'],
    ]
  ),
  ciepły: page(
    [
      'Trochę gorący, przyjemny. Także o człowieku: miły i serdeczny.',
      'Не горячий, а приятно тёплый. А ещё о человеке: душевный, приветливый.',
      'Pleasantly hot, not burning. Also of a person: kind and friendly.',
    ],
    [
      ['*ciepła* woda', 'тёплая вода', 'warm water'],
      ['nie mam *ciepłych* skarpet', 'у меня нет тёплых носков', 'I have no warm socks'],
      ['*ciepłe* przyjęcie', 'тёплый приём', 'a warm welcome'],
      ['w *ciepłym* łóżku', 'в тёплой постели', 'in a warm bed'],
      ['szukam *cieplejszej* kurtki', 'ищу куртку потеплее', 'I’m looking for a warmer jacket'],
    ],
    [
      [
        'Obiad jest jeszcze *ciepły*, siadaj od razu.',
        'Обед ещё тёплый, садись скорее.',
        'Dinner’s still warm, sit down straight away.',
      ],
      [
        'Szarlotka ma dla gości *ciepłe* słowo i jeszcze cieplejsze bułki.',
        'У Шарлотки для гостей есть тёплое слово и ещё более тёплые булочки.',
        'Szarlotka has a warm word for guests and even warmer rolls.',
      ],
      [
        'Zapowiadają *ciepły* weekend, więc kurtki wracają do szafy, chyba że nie.',
        'Обещают тёплые выходные, так что куртки возвращаются в шкаф, а может, и нет.',
        'A warm weekend is forecast, so the coats go back in the wardrobe, or maybe not.',
      ],
    ],
    [
      ['*ciepłe* kraje', 'тёплые края', 'warmer climes'],
      ['*ciepłe* kapcie', 'тёплые тапки', 'warm slippers'],
    ],
    [
      '«Оденься тепло» – ubierz się ciepło: здесь наречие ciepło, а не прилагательное ciepły.',
      '“Dress warmly” is ubierz się ciepło: the adverb is ciepło, not ciepły.',
    ]
  ),
  kilometr: page(
    [
      'Tysiąc metrów, miara drogi i odległości.',
      'Тысяча метров: этим меряют расстояния.',
      'A thousand metres, used for distances.',
    ],
    [
      ['*kilometr* stąd', 'в километре отсюда', 'a kilometre from here'],
      ['pięć *kilometrów* pieszo', 'пять километров пешком', 'five kilometres on foot'],
      ['sto *kilometrów* na godzinę', 'сто километров в час', 'a hundred kilometres an hour'],
      ['po dwóch *kilometrach*', 'через два километра', 'after two kilometres'],
      ['widać z *kilometra*', 'за километр видно', 'you can see it a mile off'],
    ],
    [
      [
        'Biegam trzy *kilometry* dziennie, jeden po bułki i dwa na pokaz.',
        'Я пробегаю три километра в день: один за булками и два напоказ.',
        'I run three kilometres a day, one to the baker’s and two for show.',
      ],
      [
        'Na autostradzie korek ma już dziesięć *kilometrów*.',
        'Пробка на трассе уже растянулась на десять километров.',
        'The jam on the motorway is already ten kilometres long.',
      ],
      [
        'Plaża jest o *kilometr* od domu, ale pod górę.',
        'Пляж в километре от дома, но в гору.',
        'The beach is a kilometre from the house, but uphill.',
      ],
    ],
    [
      ['*kilometr* na godzinę', 'километр в час', 'a kilometre per hour'],
      ['ciągnąć się *kilometrami*', 'тянуться километрами', 'to stretch for miles'],
    ],
    [
      'По-польски ударение в kilometr на предпоследний слог: ki-LO-metr, а не «киломЕтр».',
      'Polish stresses it ki-LO-metr, not on the last syllable.',
    ]
  ),
  upaść: page(
    [
      'Nagle znaleźć się na ziemi, bo tracisz równowagę. Też o firmie: zbankrutować.',
      'Потерять равновесие и оказаться на земле. О фирме – разориться.',
      'To lose your balance and end up on the ground. Of a firm: to go under.',
    ],
    [
      ['*upadłem* na lodzie', 'я упал на льду', 'I fell on the ice'],
      ['łyżka *upadła* na podłogę', 'ложка упала на пол', 'the spoon fell on the floor'],
      ['nie *upadnij*', 'не упади', 'don’t fall'],
      ['firma *upada*', 'фирма разоряется', 'the firm is going under'],
      ['wszystkie plany *upadły*', 'все планы рухнули', 'all the plans fell through'],
    ],
    [
      [
        'Trzymaj się poręczy, żebyś nie *upadła*.',
        'Держись за перила, чтобы не упасть.',
        'Hold the rail so you don’t fall.',
      ],
      [
        'Kiedy *upadnie* mi klucz, zawsze trafia pod lodówkę.',
        'Когда у меня падает ключ, он всегда оказывается под холодильником.',
        'When I drop my key, it always ends up under the fridge.',
      ],
      [
        'Mała cukiernia mogła *upaść*, ale uratował ją pączek z różą.',
        'Маленькая кондитерская могла разориться, но её спас пончик с вареньем из роз.',
        'The little cake shop could have gone under, but a rose-jam doughnut saved it.',
      ],
    ],
    [
      ['*upaść* na duchu', 'пасть духом', 'to lose heart'],
      ['*upaść* na głowę', 'сойти с ума, рехнуться', 'to be out of one’s mind'],
    ],
    [
      'Чаще о вещах – spaść («сверху вниз»), о человеке, который не устоял, – upaść или przewrócić się.',
      'Things falling from a height usually spaść; a person losing balance upada.',
    ]
  ),
  pozwolenie: page(
    [
      'Zgoda, że coś wolno zrobić, często na papierze z urzędu.',
      'Согласие на что-то, часто в виде бумаги из учреждения.',
      'A yes to doing something, often an official paper.',
    ],
    [
      ['*pozwolenie* na budowę', 'разрешение на строительство', 'a building permit'],
      ['za czyimś *pozwoleniem*', 'с чьего-то разрешения', 'with somebody’s permission'],
      ['wyjść bez *pozwolenia*', 'выйти без спроса', 'to leave without permission'],
      ['zapomnieć o *pozwoleniu*', 'забыть о разрешении', 'to forget about the permit'],
    ],
    [
      [
        'Czy mam *pozwolenie*, żeby wziąć ostatni kawałek?',
        'Можно мне забрать последний кусочек?',
        'Do I have permission to take the last piece?',
      ],
      [
        'Sąsiad remontuje z *pozwoleniem*, ale o siódmej rano w sobotę.',
        'Сосед делает ремонт с разрешением, но в семь утра в субботу.',
        'The neighbour has a permit for his works, but not for seven on a Saturday.',
      ],
      [
        '*Pozwolenie* przyszło po pół roku, kiedy już nie pamiętaliśmy, o co prosiliśmy.',
        'Разрешение пришло через полгода, когда мы уже забыли, о чём просили.',
        'The permit arrived six months later, when we’d forgotten what we’d asked for.',
      ],
    ],
    [
      ['*pozwolenie* na broń', 'разрешение на оружие', 'a gun licence'],
      ['za *pozwoleniem*', 'с вашего позволения', 'with your permission'],
    ],
    [
      'Разрешение на что-то – pozwolenie na и винительный: na budowę. А разрешение конфликта – rozwiązanie.',
      'Permission for something is pozwolenie na with the accusative.',
    ]
  ),
  edukacja: page(
    [
      'Wszystko, czego człowiek uczy się w szkole i poza nią, i cały system szkół.',
      'Всё, чему человека учат в школе и вне её, а также вся система образования.',
      'Everything a person is taught in and out of school, and the school system.',
    ],
    [
      ['*edukacja* dzieci', 'обучение детей', 'children’s education'],
      ['minister *edukacji*', 'министр образования', 'the minister of education'],
      ['wspierać *edukację*', 'поддерживать образование', 'to support education'],
      ['zajmować się *edukacją*', 'заниматься просвещением', 'to work in education'],
    ],
    [
      [
        'Rząd obiecuje więcej pieniędzy na *edukację*.',
        'Правительство обещает больше денег на образование.',
        'The government promises more money for education.',
      ],
      [
        'Teodor uważa, że *edukacja* powinna obejmować wymianę bezpieczników.',
        'Теодор считает, что обучение должно включать замену пробок.',
        'Teodor thinks education should include changing fuses.',
      ],
      [
        'Na *edukacji* nie warto oszczędzać, na długopisach już tak.',
        'На образовании экономить не стоит, на ручках можно.',
        'Don’t skimp on education; you can on pens.',
      ],
    ],
    [
      ['*edukacja* seksualna', 'половое воспитание', 'sex education'],
      ['*edukacja* domowa', 'семейное обучение', 'home schooling'],
    ],
    [
      'Образование как уровень в анкете – wykształcenie: wykształcenie wyższe. Edukacja – сам процесс.',
      'On a form your level of education is wykształcenie; edukacja is the process.',
    ]
  ),
  sukienka: page(
    [
      'Ubranie dla kobiety lub dziewczynki, góra i dół w jednym.',
      'Одежда для женщин и девочек: верх и юбка – одно целое.',
      'A woman’s or girl’s garment, top and skirt in one.',
    ],
    [
      ['letnia *sukienka*', 'летнее платье', 'a summer dress'],
      ['w nowej *sukience*', 'в новом платье', 'in a new dress'],
      [
        'szukać butów do *sukienki*',
        'искать туфли к платью',
        'to look for shoes to go with a dress',
      ],
      ['mam za dużo *sukienek*', 'у меня слишком много платьев', 'I have too many dresses'],
      ['*sukienkę* trzeba wyprasować', 'платье надо погладить', 'the dress needs ironing'],
    ],
    [
      [
        'Czy ta *sukienka* jest dostępna w rozmiarze trzydzieści osiem?',
        'Есть ли это платье в тридцать восьмом размере?',
        'Is this dress available in size thirty-eight?',
      ],
      [
        'Karolina ma trzy *sukienki* na wesela i żadnej na zwykły wtorek.',
        'У Каролины три платья на свадьбы и ни одного на обычный вторник.',
        'Karolina has three dresses for weddings and none for an ordinary Tuesday.',
      ],
      [
        'Przymierzyłam *sukienkę* i zakochałam się od pierwszego guzika.',
        'Я примерила платье и влюбилась с первой пуговицы.',
        'I tried the dress on and fell in love from the first button.',
      ],
    ],
    [
      ['*sukienka* wieczorowa', 'вечернее платье', 'an evening dress'],
      ['włożyć *sukienkę*', 'надеть платье', 'to put on a dress'],
    ]
  ),
  przywódca: page(
    [
      'Ten, kto prowadzi grupę, partię albo kraj i kogo inni słuchają.',
      'Тот, кто ведёт за собой группу, партию или страну и кого слушают.',
      'The one who leads a group, party or country and is listened to.',
    ],
    [
      ['urodzony *przywódca*', 'прирождённый лидер', 'a born leader'],
      ['spotkanie *przywódców*', 'встреча лидеров', 'a meeting of leaders'],
      ['rozmawiać z *przywódcą*', 'говорить с лидером', 'to talk to the leader'],
      ['wybrać *przywódcę* grupy', 'выбрать лидера группы', 'to choose a group leader'],
    ],
    [
      [
        'W Brukseli spotkali się *przywódcy* kilku państw.',
        'В Брюсселе встретились лидеры нескольких государств.',
        'The leaders of several countries met in Brussels.',
      ],
      [
        'Na lekcji historii mówiliśmy o *przywódcy* powstania.',
        'На уроке истории мы говорили о вожде восстания.',
        'In history class we talked about the leader of the uprising.',
      ],
      [
        'Teodor ma mapę i plan, więc zostaje *przywódcą* wycieczki, chce czy nie.',
        'У Теодора есть карта и план, так что лидером похода быть ему, хочет он того или нет.',
        'Teodor has a map and a plan, so he’s the leader of the outing whether he likes it or not.',
      ],
    ],
    [
      ['*przywódca* państwa', 'глава государства', 'a head of state'],
      ['*przywódca* duchowy', 'духовный лидер', 'a spiritual leader'],
    ]
  ),
  myślenie: page(
    [
      'To, co robi głowa, gdy się nad czymś zastanawiasz. Także sposób patrzenia.',
      'То, чем занята голова, когда над чем-то думаешь. А ещё образ мыслей.',
      'What your head does when you puzzle over something. Also a way of seeing things.',
    ],
    [
      ['sposób *myślenia*', 'образ мыслей', 'a way of thinking'],
      ['dać do *myślenia*', 'заставить задуматься', 'to give pause for thought'],
      ['*myślenie* nie boli', 'думать не больно', 'thinking doesn’t hurt'],
      ['książka o szybkim *myśleniu*', 'книга о быстром мышлении', 'a book about fast thinking'],
      ['zajęty *myśleniem* o obiedzie', 'занятый мыслями об обеде', 'busy thinking about lunch'],
    ],
    [
      [
        'Twoje *myślenie* jest logiczne, tylko zaczyna się od błędnego założenia.',
        'Ты рассуждаешь логично, только отправная точка неверна.',
        'Your reasoning is logical, it just starts from a wrong assumption.',
      ],
      [
        'Ten rachunek za prąd dał nam do *myślenia*.',
        'Этот счёт за электричество заставил нас задуматься.',
        'That electricity bill gave us something to think about.',
      ],
      [
        'Pan Rudek mówi, że to nie drzemka, tylko głębokie *myślenie* z zamkniętymi oczami.',
        'Рудек говорит, что это не дремота, а глубокое размышление с закрытыми глазами.',
        'Rudek says it isn’t a nap but deep thinking with his eyes closed.',
      ],
    ],
    [
      ['pozytywne *myślenie*', 'позитивное мышление', 'positive thinking'],
      ['krytyczne *myślenie*', 'критическое мышление', 'critical thinking'],
    ]
  ),
  grób: page(
    [
      'Miejsce, gdzie ktoś jest pochowany, zwykle z płytą i napisem.',
      'Место, где человек похоронен, обычно с плитой и надписью.',
      'The place where somebody is buried, usually with a stone and an inscription.',
    ],
    [
      ['rodzinny *grób*', 'семейная могила', 'a family grave'],
      ['porządkować *groby*', 'убирать могилы', 'to tidy the graves'],
      ['kwiaty na *grobie*', 'цветы на могиле', 'flowers on a grave'],
      ['szukać *grobu* dziadka', 'искать могилу деда', 'to look for a grandfather’s grave'],
      ['stać przy *grobie*', 'стоять у могилы', 'to stand by a grave'],
    ],
    [
      [
        'Przed świętem jedziemy umyć *groby* i postawić chryzantemy.',
        'Перед праздником мы едем помыть могилы и поставить хризантемы.',
        'Before the holiday we go to wash the graves and put out chrysanthemums.',
      ],
      [
        'Archeolodzy odkryli *grób* sprzed trzech tysięcy lat.',
        'Археологи обнаружили захоронение трёхтысячелетней давности.',
        'Archaeologists discovered a grave three thousand years old.',
      ],
      [
        'Na *grobie* poety turyści zostawiają ołówki.',
        'На могиле поэта туристы оставляют карандаши.',
        'Tourists leave pencils on the poet’s grave.',
      ],
    ],
    [
      [
        'odwiedzać *groby* bliskich',
        'навещать могилы близких',
        'to visit the graves of loved ones',
      ],
      [
        '*Grób* Nieznanego Żołnierza',
        'Могила Неизвестного Солдата',
        'the Tomb of the Unknown Soldier',
      ],
    ],
    [
      'Русский «гроб» – это trumna, а grób – могила. И ó меняется на o: grobu, na grobie.',
      'A coffin is trumna; grób is the grave. The ó turns into o in other forms: grobu, na grobie.',
    ]
  ),
  podejście: page(
    [
      'To, jak ktoś do czegoś się zabiera albo jak to widzi. Także próba, na przykład egzaminu.',
      'Как человек берётся за дело и смотрит на него. А ещё попытка, например на экзамене.',
      'The way somebody tackles or sees something. Also a try, say at an exam.',
    ],
    [
      ['nowe *podejście* do nauki', 'новый подход к учёбе', 'a new approach to study'],
      ['zdać za pierwszym *podejściem*', 'сдать с первой попытки', 'to pass at the first try'],
      [
        'brakuje mi twojego *podejścia*',
        'мне не хватает твоего отношения к делу',
        'I miss your way of seeing things',
      ],
      ['po trzecim *podejściu*', 'после третьей попытки', 'after the third attempt'],
    ],
    [
      [
        'Lubię jej *podejście*: najpierw herbata, potem panika.',
        'Мне нравится, как она подходит к делу: сначала чай, потом паника.',
        'I like her approach: tea first, panic later.',
      ],
      [
        'Za drugim *podejściem* router zaczął działać.',
        'Со второй попытки роутер заработал.',
        'At the second attempt the router started working.',
      ],
      [
        'Strome *podejście* na szczyt zajęło nam godzinę.',
        'Крутой подъём на вершину занял у нас час.',
        'The steep climb to the top took us an hour.',
      ],
    ],
    [
      ['*podejście* do życia', 'отношение к жизни', 'an attitude to life'],
      ['indywidualne *podejście*', 'индивидуальный подход', 'an individual approach'],
    ],
    [
      '«Подход к чему-то» – podejście do и родительный: do dzieci, do pracy.',
      'An approach to something is podejście do with the genitive.',
    ]
  ),
  prasa: page(
    [
      'Gazety i czasopisma razem, a także dziennikarze, którzy w nich piszą.',
      'Газеты и журналы вместе, а ещё журналисты, которые в них пишут.',
      'Newspapers and magazines together, and the journalists who write in them.',
    ],
    [
      ['czytać *prasę*', 'читать газеты', 'to read the papers'],
      ['informacja dla *prasy*', 'сообщение для прессы', 'a press release'],
      ['pisali o tym w *prasie*', 'об этом писали в газетах', 'it was in the papers'],
      ['porozmawiać z *prasą*', 'поговорить с журналистами', 'to talk to the press'],
    ],
    [
      [
        'W bibliotece można za darmo czytać codzienną *prasę*.',
        'В библиотеке можно бесплатно читать свежие газеты.',
        'You can read the daily papers free at the library.',
      ],
      [
        'Aktor uciekł przed *prasą* tylnym wyjściem i wpadł na śmietnik.',
        'Актёр сбежал от прессы через чёрный ход и налетел на мусорный бак.',
        'The actor fled the press by the back door and walked into a bin.',
      ],
      [
        'Według lokalnej *prasy* nowy most otworzą w czerwcu.',
        'По данным местной прессы, новый мост откроют в июне.',
        'According to the local press the new bridge will open in June.',
      ],
    ],
    [
      ['wolna *prasa*', 'свободная пресса', 'a free press'],
      ['*prasa* kolorowa', 'глянцевые журналы', 'glossy magazines'],
    ],
    [
      'Prasa – это ещё и пресс, например для винограда; от prasować – гладить утюгом.',
      'Prasa is also a press for squeezing; prasować means to iron.',
    ]
  ),
  ignorować: page(
    [
      'Udawać, że czegoś albo kogoś nie ma, nie reagować.',
      'Делать вид, что кого-то или чего-то нет, и никак не реагировать.',
      'To act as if something or somebody isn’t there and not respond.',
    ],
    [
      [
        '*ignoruję* głupie komentarze',
        'я не обращаю внимания на глупые комментарии',
        'I ignore silly comments',
      ],
      ['*zignorował* moją wiadomość', 'он проигнорировал моё сообщение', 'he ignored my message'],
      ['nie *ignoruj* bólu', 'не игнорируй боль', 'don’t ignore pain'],
      ['oni *ignorują* zakaz', 'они не обращают внимания на запрет', 'they ignore the ban'],
    ],
    [
      [
        'Proszę nie *ignorować* czerwonej lampki, ona nie świeci dla ozdoby.',
        'Пожалуйста, не игнорируйте красную лампочку, она горит не для красоты.',
        'Please don’t ignore the red light, it isn’t there for decoration.',
      ],
      [
        '*Zignorowałam* budzik trzy razy i teraz biegnę w dwóch różnych butach.',
        'Я трижды проигнорировала будильник и теперь бегу в разных ботинках.',
        'I ignored the alarm three times and now I’m running in odd shoes.',
      ],
      [
        'Dzieci świetnie *ignorują* słowo „sprzątać”, a „lody” słyszą przez ścianę.',
        'Дети отлично не слышат слово «убирать», зато «мороженое» слышат сквозь стену.',
        'Children are great at ignoring the word “tidy”, yet hear “ice cream” through a wall.',
      ],
    ],
    [
      ['całkowicie *ignorować*', 'полностью игнорировать', 'to ignore completely'],
      ['*ignorować* przepisy', 'пренебрегать правилами', 'to disregard the rules'],
    ]
  ),
  opis: page(
    [
      'Słowa, które mówią, jak coś lub ktoś wygląda, jakie jest i co się stało.',
      'Слова о том, как что-то или кто-то выглядит и что произошло.',
      'Words telling what something or somebody is like, or what happened.',
    ],
    [
      ['dokładny *opis*', 'подробное описание', 'a detailed description'],
      ['zdjęcie z *opisem*', 'фото с описанием', 'a photo with a caption'],
      [
        'przeczytać *opisy* produktów',
        'прочитать описания товаров',
        'to read the product descriptions',
      ],
      ['w *opisie* filmu', 'в аннотации фильма', 'in the film’s description'],
    ],
    [
      [
        'Przeczytaj *opis* oferty, zanim wpłacisz zaliczkę.',
        'Прочитай описание предложения, прежде чем вносить аванс.',
        'Read the description of the offer before paying a deposit.',
      ],
      [
        'Policja prosi o pomoc i podaje *opis* zaginionego psa.',
        'Полиция просит о помощи и даёт приметы пропавшей собаки.',
        'The police ask for help and give a description of the missing dog.',
      ],
      [
        'Po *opisie* profesora hydraulik spodziewał się powodzi, a kapał tylko kran.',
        'После описания профессора сантехник ожидал потопа, а это просто капал кран.',
        'After the professor’s description the plumber was expecting a flood, but it was only a dripping tap.',
      ],
    ],
    [
      ['*opis* przedmiotu', 'описание товара', 'an item description'],
      ['*opis* podróży', 'рассказ о путешествии', 'an account of a journey'],
    ]
  ),
  ogród: page(
    [
      'Kawałek ziemi przy domu z kwiatami, drzewami i warzywami.',
      'Участок у дома с цветами, деревьями и овощами.',
      'A piece of land by a house with flowers, trees and vegetables.',
    ],
    [
      ['praca w *ogrodzie*', 'работа в саду', 'gardening'],
      ['ławka z widokiem na *ogród*', 'скамейка с видом на сад', 'a bench overlooking the garden'],
      ['wyjść do *ogrodu*', 'выйти в сад', 'to go out into the garden'],
      ['*ogrody* za domami', 'сады за домами', 'the gardens behind the houses'],
      ['*ogród* botaniczny', 'ботанический сад', 'a botanical garden'],
    ],
    [
      [
        'Latem jemy śniadanie w *ogrodzie*, razem z osami.',
        'Летом мы завтракаем в саду вместе с осами.',
        'In summer we have breakfast in the garden, together with the wasps.',
      ],
      [
        'Babcia rozmawia z pomidorami w *ogrodzie* i trzeba przyznać, że rosną.',
        'Бабушка разговаривает в огороде с помидорами, и, надо признать, они растут.',
        'Grandma talks to the tomatoes in the garden, and, to be fair, they grow.',
      ],
      [
        'W niedzielę idziemy do *ogrodu* zoologicznego.',
        'В воскресенье мы идём в зоопарк.',
        'On Sunday we’re going to the zoo.',
      ],
    ],
    [
      ['przyjęcie w *ogrodzie*', 'вечеринка в саду', 'a garden party'],
      ['*ogród* działkowy', 'садовые участки', 'allotments'],
    ],
    [
      'Огород с грядками – warzywnik, фруктовый сад – sad, а ogród – любой сад у дома.',
      'A vegetable patch is warzywnik, an orchard is sad; ogród is any garden.',
    ]
  ),
  ponieść: page(
    [
      'Dostać coś złego jako skutek: koszty, stratę, porażkę. Albo nieść przez chwilę.',
      'Получить что-то неприятное как итог: расходы, убыток, поражение.',
      'To take on something bad as a result: costs, a loss or a defeat.',
    ],
    [
      ['*ponieść* koszty', 'понести расходы', 'to bear the costs'],
      ['drużyna *poniosła* porażkę', 'команда потерпела поражение', 'the team suffered a defeat'],
      ['firma *ponosi* straty', 'фирма несёт убытки', 'the firm is making losses'],
      ['ja za to nie *ponoszę* winy', 'я в этом не виноват', 'I’m not to blame for it'],
      ['*poniosły* go nerwy', 'у него сдали нервы', 'his nerves got the better of him'],
    ],
    [
      [
        'Organizator nie *ponosi* odpowiedzialności za rzeczy zostawione w szatni.',
        'Организатор не несёт ответственности за вещи, оставленные в гардеробе.',
        'The organiser is not responsible for items left in the cloakroom.',
      ],
      [
        'Przepraszam, *poniosły* mnie emocje, to tylko krzyżówka.',
        'Простите, меня занесло, это же всего лишь кроссворд.',
        'Sorry, I got carried away, it’s only a crossword.',
      ],
      [
        'Czy ktoś może *ponieść* tę siatkę? Ja już niosę arbuza.',
        'Кто-нибудь может понести этот пакет? Я уже несу арбуз.',
        'Can somebody carry this bag? I’ve already got a watermelon.',
      ],
    ],
    [
      ['*ponieść* klęskę', 'потерпеть неудачу', 'to fail badly'],
      ['*ponieść* odpowiedzialność', 'понести ответственность', 'to be held responsible'],
    ],
    [
      '«Потерпеть поражение» – ponieść porażkę, а не cierpieć.',
      'To suffer a defeat is ponieść porażkę, not cierpieć.',
    ]
  ),
  królewski: page(
    [
      'Należący do króla albo taki jak dla króla: bogaty, wielki.',
      'Принадлежащий королю или такой, какой ему под стать: роскошный.',
      'Belonging to a king, or fit for one: rich and grand.',
    ],
    [
      ['Zamek *Królewski*', 'Королевский замок', 'the Royal Castle'],
      ['rodzina *królewska*', 'королевская семья', 'the royal family'],
      ['*królewskie* śniadanie', 'царский завтрак', 'a breakfast fit for a king'],
      ['w *królewskiej* sypialni', 'в королевской спальне', 'in the royal bedchamber'],
      ['z *królewską* godnością', 'с королевским достоинством', 'with royal dignity'],
    ],
    [
      [
        'W Warszawie zwiedziliśmy Zamek *Królewski*, ten przy kolumnie.',
        'В Варшаве мы осмотрели Королевский замок, тот, что у колонны.',
        'In Warsaw we visited the Royal Castle, the one by the column.',
      ],
      [
        'Dzejson siedzi na fotelu fryzjerskim z *królewską* miną.',
        'Джейсон сидит в парикмахерском кресле с царственным видом.',
        'Dzejson sits in the barber’s chair looking regal.',
      ],
      [
        'Po długiej wędrówce zwykła zupa to *królewska* uczta.',
        'После долгого похода простой суп – это царский пир.',
        'After a long hike plain soup is a royal feast.',
      ],
    ],
    [
      ['Trakt *Królewski*', 'Королевский тракт', 'the Royal Route'],
      ['po *królewsku*', 'по-королевски, по-царски', 'like a king'],
    ]
  ),
  odrobina: page(
    [
      'Bardzo mała ilość czegoś, zwykle mówimy tak, gdy prosimy o trochę.',
      'Совсем немного чего-то: так часто просят или уговаривают.',
      'A very small amount, often said when asking for some.',
    ],
    [
      ['*odrobina* mleka', 'капелька молока', 'a drop of milk'],
      ['z *odrobiną* szczęścia', 'если чуть-чуть повезёт', 'with a bit of luck'],
      ['poproszę *odrobinę* cukru', 'капельку сахара, пожалуйста', 'just a little sugar, please'],
      ['ani *odrobiny* kurzu', 'ни пылинки', 'not a speck of dust'],
      ['dodawać po *odrobinie*', 'добавлять понемножку', 'to add a little at a time'],
    ],
    [
      [
        'Mam dla ciebie *odrobinę* czasu między jednym zebraniem a drugim.',
        'У меня есть для тебя минутка между двумя собраниями.',
        'I’ve got a little time for you between one meeting and the next.',
      ],
      [
        '*Odrobina* cynamonu i cała kuchnia udaje, że są święta.',
        'Щепотка корицы, и вся кухня делает вид, что сейчас праздник.',
        'A pinch of cinnamon and the whole kitchen pretends it’s a holiday.',
      ],
      [
        'Czy mogłaby pani ściszyć radio chociaż o *odrobinę*?',
        'Не могли бы вы чуточку убавить радио?',
        'Could you turn the radio down just a tiny bit?',
      ],
    ],
    [
      ['*odrobina* szczęścia', 'капля удачи', 'a bit of luck'],
      ['*odrobinę* za dużo', 'чуточку многовато', 'a tiny bit too much'],
    ]
  ),
  zaś: page(
    [
      'Zestawia dwie rzeczy, które się różnią. Stoi po pierwszym słowie, nie na początku.',
      'Противопоставляет две вещи. Стоит после первого слова, как русское «же».',
      'It sets two things side by side. It comes after the first word, not at the start.',
    ],
    [
      ['on czyta, ona *zaś* śpi', 'он читает, она же спит', 'he reads, while she sleeps'],
      [
        'latem jest tłok, zimą *zaś* pusto',
        'летом толпа, зимой же пусто',
        'crowded in summer, empty in winter',
      ],
      ['co *zaś* się tyczy opłat', 'что же касается платежей', 'as for the fees'],
      ['reszta *zaś* należy do ciebie', 'остальное же за тобой', 'the rest is up to you'],
    ],
    [
      [
        'Pierwszy tom jest ciekawy, drugi *zaś* służy mi jako podstawka pod laptop.',
        'Первый том интересный, второй же служит мне подставкой для ноутбука.',
        'The first volume is interesting; the second props up my laptop.',
      ],
      [
        'Bilety normalne kosztują dwadzieścia złotych, ulgowe *zaś* dziesięć.',
        'Обычные билеты стоят двадцать злотых, а льготные десять.',
        'Full tickets cost twenty zlotys, while reduced ones cost ten.',
      ],
      [
        'Profesor zgubił parasol, kapelusz *zaś* znalazł, ale cudzy.',
        'Профессор потерял зонт, шляпу же нашёл, но чужую.',
        'The professor has lost his umbrella; a hat, on the other hand, he has found, but it’s somebody else’s.',
      ],
    ],
    [
      ['zwłaszcza *zaś*', 'особенно же', 'and in particular'],
      ['co *zaś* do…', 'что же до…', 'as for…'],
    ],
    [
      'Zaś не ставят в начале предложения. В разговоре чаще natomiast или просто a.',
      'Zaś never opens a sentence; in speech people use a or natomiast.',
    ]
  ),
  pizza: page(
    [
      'Płaski placek z sosem i serem, pieczony w piecu.',
      'Плоская лепёшка с соусом и сыром из печи.',
      'A flat round of dough with sauce and cheese, baked in an oven.',
    ],
    [
      ['*pizza* na wynos', 'пицца навынос', 'a takeaway pizza'],
      ['kawałek *pizzy*', 'кусок пиццы', 'a slice of pizza'],
      ['zamówić dwie *pizze*', 'заказать две пиццы', 'to order two pizzas'],
      ['pudełko po *pizzy*', 'коробка из-под пиццы', 'a pizza box'],
      ['wszyscy za *pizzą*', 'все за пиццу', 'everyone’s for pizza'],
    ],
    [
      [
        'W piątki zamawiamy *pizzę* i nikt nie pyta o warzywa.',
        'По пятницам мы заказываем пиццу, и никто не спрашивает про овощи.',
        'On Fridays we order pizza and nobody asks about vegetables.',
      ],
      [
        'Teodor kroi *pizzę* od linijki, żeby każdy dostał po równo.',
        'Теодор режет пиццу по линейке, чтобы всем досталось поровну.',
        'Teodor cuts the pizza with a ruler so that everyone gets the same.',
      ],
      [
        'Czy ta *pizza* jest bardzo ostra? Proszę o szczerą odpowiedź.',
        'Эта пицца очень острая? Только честно.',
        'Is this pizza very hot? Please be honest.',
      ],
    ],
    [
      ['*pizza* na cienkim cieście', 'пицца на тонком тесте', 'a thin-crust pizza'],
      ['*pizza* z pieczarkami', 'пицца с грибами', 'a mushroom pizza'],
    ]
  ),
  ośrodek: page(
    [
      'Miejsce, w którym ludzie się leczą, uczą albo odpoczywają.',
      'Учреждение или база: где лечат, учат или отдыхают.',
      'A place run for some purpose: treatment, training or holidays.',
    ],
    [
      ['*ośrodek* zdrowia', 'поликлиника', 'a health centre'],
      ['dyrektor *ośrodka*', 'директор центра', 'the director of the centre'],
      ['mieszkać w *ośrodku*', 'жить на базе', 'to stay at a resort'],
      ['*ośrodki* pomocy społecznej', 'центры социальной помощи', 'social services centres'],
      [
        'współpraca z *ośrodkiem* kultury',
        'сотрудничество с домом культуры',
        'work with the arts centre',
      ],
    ],
    [
      [
        '*Ośrodek* zdrowia przyjmuje zapisy od siódmej, telefon odbiera od dwunastej.',
        'Поликлиника записывает с семи, а трубку берёт с двенадцати.',
        'The health centre takes bookings from seven and answers the phone from twelve.',
      ],
      [
        'W *ośrodku* kultury jest w środy kurs tańca dla dorosłych.',
        'В доме культуры по средам курсы танцев для взрослых.',
        'There’s a dance class for adults at the arts centre on Wednesdays.',
      ],
      [
        'Bociana śpiewała w *ośrodku* wczasowym i goście nagle polubili spacery.',
        'Бочана пела на базе отдыха, и гости вдруг полюбили прогулки.',
        'Bociana sang at the holiday resort and the guests suddenly took to going for walks.',
      ],
    ],
    [
      ['*ośrodek* wczasowy', 'база отдыха', 'a holiday resort'],
      ['*ośrodek* sportowy', 'спортивный центр', 'a sports centre'],
    ]
  ),
  przeciwny: page(
    [
      'Taki, który się nie zgadza. Albo taki, który jest po drugiej stronie, odwrotny.',
      'Тот, кто не согласен. Или то, что с другой стороны, наоборот.',
      'Somebody who is against it. Or what is on the other side, the reverse.',
    ],
    [
      ['jestem temu *przeciwna*', 'я против этого', 'I’m against it'],
      ['po *przeciwnej* stronie ulicy', 'на противоположной стороне улицы', 'across the street'],
      ['iść w *przeciwnym* kierunku', 'идти в обратную сторону', 'to go in the opposite direction'],
      ['mieć *przeciwne* zdanie', 'быть противоположного мнения', 'to hold the opposite view'],
      [
        'sąsiedzi są *przeciwni* remontowi',
        'соседи против ремонта',
        'the neighbours are against the renovation',
      ],
    ],
    [
      [
        'Przystanek w stronę dworca jest po *przeciwnej* stronie.',
        'Остановка в сторону вокзала на другой стороне улицы.',
        'The stop towards the station is across the road.',
      ],
      [
        'Nie jestem *przeciwny* sportowi, dopóki to nie ja biegam.',
        'Я не против спорта, пока бегать не мне.',
        'I’m not against sport, as long as I’m not the one running.',
      ],
      [
        'Myślałam, że będzie mi *przeciwna*, a ona pierwsza podpisała mój wniosek.',
        'Я думала, она будет против, а она первой подписала моё заявление.',
        'I thought she’d be against me, but she was the first to sign my application.',
      ],
    ],
    [
      ['płeć *przeciwna*', 'противоположный пол', 'the opposite sex'],
      ['w *przeciwnym* razie', 'в противном случае', 'otherwise'],
    ],
    [
      '«Противный» (неприятный) – это okropny. Przeciwny значит только «против» или «противоположный».',
      'Przeciwny never means nasty; that is okropny.',
    ]
  ),
  post: page(
    [
      'Wiadomość, którą ktoś publikuje w internecie. Też czas, gdy się czegoś nie je.',
      'Запись, которую публикуют в интернете. А ещё время, когда не едят мясо.',
      'Something published online. Also a time of going without certain food.',
    ],
    [
      ['komentarze pod *postem*', 'комментарии под постом', 'comments under a post'],
      ['w tym *poście*', 'в этом посте', 'in this post'],
      ['usunąć stare *posty*', 'удалить старые посты', 'to delete old posts'],
      ['w czasie *postu*', 'во время поста', 'during Lent'],
    ],
    [
      [
        'Pod *postem* o parkowaniu jest już dwieście komentarzy.',
        'Под постом о парковке уже двести комментариев.',
        'There are already two hundred comments under the parking post.',
      ],
      [
        'Karolina usunęła *post*, zanim przeczytał go szef. Zdążyła o sekundę.',
        'Каролина удалила пост раньше, чем его увидел начальник. Успела за секунду.',
        'Karolina deleted the post before the boss could read it, with a second to spare.',
      ],
      [
        'W Wielkim *Poście* babcia nie piecze mazurków, tylko je planuje.',
        'В Великий пост бабушка не печёт мазурки, а только планирует.',
        'In Lent Grandma doesn’t bake mazurek cakes, she only plans them.',
      ],
    ],
    [
      ['dodać *post*', 'выложить пост', 'to post'],
      ['Wielki *Post*', 'Великий пост', 'Lent'],
    ],
    [
      'В предложном: w poście. Почта – это poczta, а пост охраны – posterunek.',
      'The locative is w poście. A guard post is posterunek, the mail is poczta.',
    ]
  ),
  absolutnie: page(
    [
      'Całkiem, bez wyjątku. Mówi się też, żeby mocno powiedzieć „tak” albo „nie”.',
      'Совсем, без исключений. Так же горячо говорят «да» или «нет».',
      'Completely, without exception. Also an emphatic yes or no.',
    ],
    [
      ['*absolutnie* nie', 'ни в коем случае', 'absolutely not'],
      ['*absolutnie* wszystko', 'абсолютно всё', 'absolutely everything'],
      [
        'to *absolutnie* nie twoja wina',
        'это совершенно не твоя вина',
        'it’s absolutely not your fault',
      ],
      ['to *absolutnie* konieczne', 'это совершенно необходимо', 'it’s absolutely necessary'],
      ['nie mam *absolutnie* nic', 'у меня совсем ничего нет', 'I have nothing at all'],
    ],
    [
      [
        'Jestem *absolutnie* pewna, że zamknęłam drzwi. Wracam sprawdzić.',
        'Я абсолютно уверена, что закрыла дверь. Иду проверять.',
        'I’m absolutely sure I locked the door. I’m going back to check.',
      ],
      [
        'Proszę *absolutnie* nie wyłączać komputera podczas aktualizacji.',
        'Ни в коем случае не выключайте компьютер во время обновления.',
        'Do not under any circumstances switch off the computer during the update.',
      ],
      [
        'Teodor ma *absolutnie* wszystko w pudełkach z etykietami.',
        'У Теодора абсолютно всё лежит в коробках с наклейками.',
        'Teodor keeps absolutely everything in labelled boxes.',
      ],
    ],
    [
      ['*absolutnie* tak', 'безусловно да', 'most definitely'],
      ['*absolutnie* pewny', 'абсолютно уверен', 'dead certain'],
    ]
  ),
  zmierzać: page(
    [
      'Iść albo jechać w jakąś stronę. O rozmowie: chcieć dojść do jakiegoś wniosku.',
      'Двигаться куда-то. А в разговоре – к чему-то вести.',
      'To move towards a place. In talk, to be leading up to something.',
    ],
    [
      ['*zmierzamy* do celu', 'мы движемся к цели', 'we’re getting closer to the goal'],
      ['do czego *zmierzasz*?', 'к чему ты клонишь?', 'what are you getting at?'],
      ['statek *zmierzał* do portu', 'корабль направлялся в порт', 'the ship was heading for port'],
      ['wszystko *zmierza* ku końcowi', 'всё идёт к концу', 'it’s all drawing to a close'],
      [
        'tłumy *zmierzają* na stadion',
        'толпы идут на стадион',
        'crowds are heading to the stadium',
      ],
    ],
    [
      [
        'Sprawy *zmierzają* w dobrą stronę, mamy już nawet klucze.',
        'Дела идут на лад, у нас уже даже есть ключи.',
        'Things are heading the right way, we’ve even got the keys.',
      ],
      [
        'Nie wiem, do czego *zmierza* ta historia, ale zrobię sobie herbatę.',
        'Не знаю, к чему ведёт эта история, но пойду заварю чаю.',
        'I don’t know where this story is going, but I’ll make some tea.',
      ],
      [
        'Właśnie *zmierzam* do domu, będę za dziesięć minut.',
        'Я как раз иду домой, буду через десять минут.',
        'I’m on my way home, I’ll be there in ten minutes.',
      ],
    ],
    [
      ['*zmierzać* do celu', 'идти к цели', 'to move towards a goal'],
      ['*zmierzać* w kierunku', 'направляться в сторону', 'to head in the direction of'],
    ],
    [
      'Zmierzyć – это «измерить», а zmierzch – «сумерки». Направляться – zmierzać do и родительный.',
      'Zmierzyć is to measure; zmierzać do is to head for.',
    ]
  ),
  kryzys: page(
    [
      'Trudny czas, kiedy coś idzie bardzo źle i trzeba działać.',
      'Тяжёлое время, когда всё идёт плохо и надо что-то делать.',
      'A hard time when things go badly and something must be done.',
    ],
    [
      ['*kryzys* gospodarczy', 'экономический кризис', 'an economic crisis'],
      ['wyjść z *kryzysu*', 'выйти из кризиса', 'to come out of a crisis'],
      ['w czasie *kryzysu*', 'во время кризиса', 'during a crisis'],
      ['poradzić sobie z *kryzysem*', 'справиться с кризисом', 'to cope with a crisis'],
      ['mówić o *kryzysie*', 'говорить о кризисе', 'to talk about a crisis'],
    ],
    [
      [
        'Po trzech godzinach skręcania szafy przyszedł *kryzys* i instrukcja poleciała pod stół.',
        'После трёх часов сборки шкафа наступил кризис, и инструкция полетела под стол.',
        'Three hours into the wardrobe came the crisis, and the instructions went under the table.',
      ],
      [
        'Wiele małych firm nie przetrwało *kryzysu*.',
        'Многие маленькие фирмы не пережили кризис.',
        'Many small firms did not survive the crisis.',
      ],
      [
        'Teodor ma na *kryzys* skarbonkę, listę i zapas makaronu.',
        'У Теодора на случай кризиса есть копилка, список и запас макарон.',
        'For a crisis Teodor has a piggy bank, a list and a stock of pasta.',
      ],
    ],
    [
      ['*kryzys* wieku średniego', 'кризис среднего возраста', 'a midlife crisis'],
      ['*kryzys* w związku', 'кризис в отношениях', 'a rough patch in a relationship'],
    ]
  ),
  nienawiść: page(
    [
      'Bardzo silne złe uczucie do kogoś albo czegoś.',
      'Очень сильное враждебное чувство к кому-то или чему-то.',
      'A very strong hostile feeling towards somebody or something.',
    ],
    [
      ['*nienawiść* do wojny', 'ненависть к войне', 'hatred of war'],
      ['mowa *nienawiści*', 'язык вражды', 'hate speech'],
      ['patrzeć z *nienawiścią*', 'смотреть с ненавистью', 'to look with hatred'],
      ['budzić *nienawiść*', 'вызывать ненависть', 'to stir up hatred'],
    ],
    [
      [
        'Mowa *nienawiści* w internecie może być przestępstwem.',
        'Разжигание ненависти в интернете может быть преступлением.',
        'Hate speech online can be a crime.',
      ],
      [
        'Na lekcji czytaliśmy, jak *nienawiść* niszczy dwie rodziny.',
        'На уроке мы читали о том, как ненависть губит две семьи.',
        'In class we read how hatred destroys two families.',
      ],
      [
        'Ze zwykłej zazdrości rzadko rodzi się *nienawiść*, częściej plotka.',
        'Из обычной зависти редко рождается ненависть, чаще сплетня.',
        'Plain envy rarely breeds hatred, more often gossip.',
      ],
    ],
    [
      ['*nienawiść* do kogoś', 'ненависть к кому-то', 'hatred of somebody'],
      ['szerzyć *nienawiść*', 'разжигать ненависть', 'to spread hatred'],
    ],
    [
      'Ненависть к кому-то – nienawiść do и родительный, а не k: nienawiść do kłamstwa.',
      'Hatred of something is nienawiść do with the genitive.',
    ]
  ),
  strażnik: page(
    [
      'Ktoś, kto pilnuje miejsca, porządku albo czegoś ważnego.',
      'Тот, кто охраняет место, следит за порядком или бережёт что-то важное.',
      'Somebody who guards a place, keeps order or protects something.',
    ],
    [
      ['*strażnik* miejski', 'сотрудник городской стражи', 'a city warden'],
      ['zawołać *strażnika*', 'позвать охранника', 'to call a guard'],
      ['porozmawiać ze *strażnikiem*', 'поговорить с охранником', 'to talk to the guard'],
      ['*strażnicy* przy bramie', 'охранники у ворот', 'the guards at the gate'],
      [
        'dzień dobry, panie *strażniku*',
        'здравствуйте, господин охранник',
        'good morning, officer',
      ],
    ],
    [
      [
        '*Strażnik* miejski wystawił mandat za parkowanie na trawniku.',
        'Городская стража выписала штраф за парковку на газоне.',
        'A city warden gave a fine for parking on the grass.',
      ],
      [
        'Nocny *strażnik* rozwiązał przez rok tysiąc krzyżówek.',
        'Ночной сторож за год решил тысячу кроссвордов.',
        'The night watchman solved a thousand crosswords in a year.',
      ],
      [
        'Babcia uważa się za *strażnika* rodzinnych przepisów i nikomu ich nie dyktuje.',
        'Бабушка считает себя хранительницей семейных рецептов и никому их не диктует.',
        'Grandma sees herself as the guardian of the family recipes and dictates them to nobody.',
      ],
    ],
    [
      ['*strażnik* leśny', 'лесник, лесной инспектор', 'a forest ranger'],
      ['*strażnik* tradycji', 'хранитель традиций', 'a keeper of tradition'],
    ],
    [
      'Пожарный – strażak, а strażnik – охранник или стражник.',
      'A firefighter is strażak; strażnik is a guard.',
    ]
  ),
  porwać: page(
    [
      'Zabrać kogoś siłą albo coś nagle chwycić i unieść. Też: bardzo zachwycić.',
      'Увести силой, внезапно схватить и унести. А ещё – увлечь.',
      'To take somebody by force or snatch something away. Also to carry one away with delight.',
    ],
    [
      ['*porwać* samolot', 'угнать самолёт', 'to hijack a plane'],
      ['fala *porwała* ręcznik', 'волна унесла полотенце', 'a wave swept the towel away'],
      ['*porwał* mnie ten film', 'этот фильм меня захватил', 'the film swept me away'],
      ['*porywać* tłumy', 'увлекать толпу', 'to stir the crowds'],
      [
        'nie dam się *porwać* emocjom',
        'я не поддамся эмоциям',
        'I won’t let feelings carry me away',
      ],
    ],
    [
      [
        'W tej bajce smok *porywa* księżniczkę, a ona urządza mu jaskinię.',
        'В этой сказке дракон похищает принцессу, а она принимается обустраивать ему пещеру.',
        'In this story a dragon carries off a princess, and she sets about doing up his cave.',
      ],
      [
        'Jej opowieść tak nas *porwała*, że przypaliliśmy ryż.',
        'Её рассказ так нас увлёк, что у нас подгорел рис.',
        'Her story gripped us so much that we burnt the rice.',
      ],
      [
        'Prąd rzeki może *porwać* nawet dobrego pływaka.',
        'Течение реки может унести даже хорошего пловца.',
        'A river current can sweep away even a good swimmer.',
      ],
    ],
    [
      ['*porwać* kogoś do tańca', 'увлечь кого-то в танец', 'to sweep somebody into a dance'],
      ['*porwać* dla okupu', 'похитить ради выкупа', 'to kidnap for ransom'],
    ],
    [
      '«Порвать» бумагу или штаны – podrzeć, rozerwać. Porwać – это прежде всего похитить и унести.',
      'To tear paper or trousers is podrzeć or rozerwać.',
    ]
  ),
  'w lewo': page(
    [
      'W stronę lewej ręki. Odpowiada na pytanie „dokąd”.',
      'В сторону левой руки, отвечает на вопрос «куда».',
      'Towards your left hand; it answers “which way”.',
    ],
    [
      ['skręć *w lewo*', 'поверни налево', 'turn left'],
      ['spójrz *w lewo*', 'посмотри налево', 'look left'],
      ['przesuń to trochę *w lewo*', 'подвинь это чуть левее', 'move it a bit to the left'],
      ['trzecie drzwi i *w lewo*', 'третья дверь и налево', 'the third door, then left'],
      ['ani *w lewo*, ani w prawo', 'ни влево, ни вправо', 'neither left nor right'],
    ],
    [
      [
        'Za kościołem proszę skręcić *w lewo* i jechać do końca.',
        'За костёлом поверните налево и езжайте до конца.',
        'Turn left after the church and drive to the end.',
      ],
      [
        'Przesuń obraz *w lewo*. Nie, to drugie lewo.',
        'Сдвинь картину влево. Нет, в другое лево.',
        'Move the picture left. No, the other left.',
      ],
      [
        'Przed przejściem spójrz najpierw *w lewo*.',
        'Перед переходом сначала посмотри налево.',
        'Look left first before crossing.',
      ],
    ],
    [
      ['*w lewo* i w prawo', 'налево и направо', 'left and right'],
      ['skręt *w lewo*', 'поворот налево', 'a left turn'],
    ],
    [
      '«Налево» (куда) – w lewo, «слева» (где) – po lewej. А делать что-то na lewo в разговоре – «незаконно, тайком».',
      'For direction say w lewo, for position po lewej. Doing something na lewo is colloquial for doing it illegally, on the sly.',
    ]
  ),
  stosować: page(
    [
      'Używać czegoś w określony sposób: leku, metody, zasady. „Stosować się do zasad” to ich przestrzegać.',
      'Пользоваться по правилам: лекарством, методом. Stosować się do – соблюдать.',
      'To use something in a set way: a medicine, a method. Stosować się do means to follow.',
    ],
    [
      ['*stosować* dietę', 'соблюдать диету', 'to be on a diet'],
      ['proszę się *stosować* do znaków', 'соблюдайте знаки', 'please follow the signs'],
      ['*stosuję* prostą metodę', 'я пользуюсь простым методом', 'I use a simple method'],
      [
        'jak *stosujemy* ten płyn?',
        'как мы используем эту жидкость?',
        'how do we apply this liquid?',
      ],
      ['sklep *zastosował* zniżki', 'магазин ввёл скидки', 'the shop applied discounts'],
    ],
    [
      [
        'Lek należy *stosować* zgodnie z ulotką lub zaleceniem lekarza.',
        'Лекарство следует применять согласно инструкции или назначению врача.',
        'The medicine should be taken as the leaflet or your doctor says.',
      ],
      [
        '*Stosuję* zasadę, że nie kupuję niczego po dwudziestej drugiej. Aplikacja ma inną.',
        'У меня правило: ничего не покупать после десяти вечера. У приложения другое.',
        'My rule is to buy nothing after ten at night. The app has another one.',
      ],
      [
        'Kierowcy muszą *stosować* się do przepisów, także na parkingu.',
        'Водители обязаны соблюдать правила, в том числе на стоянке.',
        'Drivers must follow the rules, car parks included.',
      ],
    ],
    [
      ['*stosować* w praktyce', 'применять на практике', 'to put into practice'],
      ['*stosować* się do zaleceń', 'выполнять рекомендации', 'to follow advice'],
    ],
    [
      'Соблюдать – stosować się do и родительный: stosuję się do zasad. Без się значит «применять».',
      'To obey is stosować się do; without się it means to apply.',
    ]
  ),
  zranić: page(
    [
      'Zrobić komuś ranę na ciele albo sprawić przykrość słowami.',
      'Нанести рану телу или больно задеть словом.',
      'To wound the body, or to hurt somebody with words.',
    ],
    [
      ['*zranić* uczucia', 'задеть чувства', 'to hurt somebody’s feelings'],
      ['te słowa *ranią*', 'эти слова ранят', 'those words hurt'],
      ['*zraniłam* się w palec', 'я поранила палец', 'I hurt my finger'],
      ['nie chciał cię *zranić*', 'он не хотел тебя обидеть', 'he didn’t mean to hurt you'],
      ['ktoś go *zranił*', 'кто-то его ранил', 'somebody hurt him'],
    ],
    [
      [
        'Nie chcę cię *zranić*, ale ten wąs ci nie służy.',
        'Не хочу тебя обидеть, но эти усы тебе не идут.',
        'I don’t want to hurt you, but that moustache doesn’t suit you.',
      ],
      [
        'Uważaj na szkło, możesz się *zranić* w stopę.',
        'Осторожно, стекло: можно поранить ногу.',
        'Careful of the glass, you could cut your foot.',
      ],
      [
        'Milczenie czasem *rani* bardziej niż kłótnia.',
        'Молчание порой ранит сильнее ссоры.',
        'Silence sometimes hurts more than a row.',
      ],
    ],
    [
      ['*zranić* do żywego', 'задеть за живое', 'to cut to the quick'],
      ['łatwo ją *zranić*', 'её легко обидеть', 'she’s easily hurt'],
    ]
  ),
  wyjazd: page(
    [
      'To, że ktoś gdzieś jedzie i wyjeżdża z miejsca. Też droga, którą się wyjeżdża.',
      'Когда уезжают куда-то. А ещё место, где выезжают.',
      'Going away somewhere. Also the way out by car.',
    ],
    [
      ['*wyjazd* służbowy', 'командировка', 'a business trip'],
      ['data *wyjazdu*', 'дата отъезда', 'the departure date'],
      [
        'myślę o *wyjeździe* w góry',
        'я подумываю о поездке в горы',
        'I’m thinking about a trip to the mountains',
      ],
      ['dużo *wyjazdów*', 'много поездок', 'lots of trips'],
      ['proszę nie zastawiać *wyjazdu*', 'не загораживайте выезд', 'please don’t block the exit'],
    ],
    [
      [
        'Na *wyjazd* bierzemy namiot, śpiwory i zapasowy namiot.',
        'В поездку берём палатку, спальники и запасную палатку.',
        'For the trip we’re taking a tent, sleeping bags and a spare tent.',
      ],
      [
        '*Wyjazd* z parkingu jest płatny, wjazd darmowy, jak w pułapce.',
        'Выезд со стоянки платный, а въезд бесплатный, прямо мышеловка.',
        'You pay to leave the car park and not to enter it, like a trap.',
      ],
      [
        'Po powrocie z *wyjazdu* w lodówce zostało tylko światło.',
        'Когда мы вернулись из поездки, в холодильнике оставался только свет.',
        'When we got back from the trip there was nothing in the fridge but the light.',
      ],
    ],
    [
      ['*wyjazd* integracyjny', 'корпоративный выезд', 'a company away day'],
      ['*wyjazd* na wakacje', 'поездка на каникулы', 'a holiday trip'],
    ],
    [
      'В предложном: o wyjeździe. «Въезд» – wjazd, а wyjazd – выезд и отъезд.',
      'The locative is o wyjeździe. Wjazd is the way in, wyjazd the way out.',
    ]
  ),
  krajowy: page(
    [
      'Taki, który jest z tego kraju albo działa w jego granicach.',
      'То, что из этой страны или действует внутри неё.',
      'Coming from the country or staying within its borders.',
    ],
    [
      ['loty *krajowe*', 'внутренние рейсы', 'domestic flights'],
      ['*krajowy* rejestr', 'общегосударственный реестр', 'a national register'],
      [
        'droga *krajowa* numer siedem',
        'дорога государственного значения номер семь',
        'national road number seven',
      ],
      ['owoce z *krajowych* sadów', 'фрукты из местных садов', 'fruit from home orchards'],
      ['na rynku *krajowym*', 'на внутреннем рынке', 'on the home market'],
    ],
    [
      [
        'Loty *krajowe* odlatują z drugiego terminalu.',
        'Внутренние рейсы вылетают из второго терминала.',
        'Domestic flights leave from the second terminal.',
      ],
      [
        'Ten ser to produkt *krajowy*, choć nazywa się po francusku.',
        'Этот сыр – местный продукт, хотя называется по-французски.',
        'This cheese is made here, though it has a French name.',
      ],
      [
        'Profesor czyta wiadomości *krajowe*, a o zagranicznych słyszy od fryzjera.',
        'Профессор читает новости страны, а о зарубежных узнаёт от парикмахера.',
        'The professor reads the home news and gets the foreign news from his hairdresser.',
      ],
    ],
    [
      ['produkt *krajowy* brutto', 'валовой внутренний продукт', 'gross domestic product'],
      ['przesyłka *krajowa*', 'посылка по стране', 'a domestic parcel'],
    ]
  ),
  zagraniczny: page(
    [
      'Z innego kraju albo dotyczący innych krajów.',
      'Из другой страны или связанный с другими странами.',
      'From another country, or to do with other countries.',
    ],
    [
      ['*zagraniczna* podróż', 'поездка за границу', 'a trip abroad'],
      [
        'studenci z *zagranicznych* uczelni',
        'студенты из иностранных вузов',
        'students from universities abroad',
      ],
      [
        'rozmowa z *zagranicznym* gościem',
        'разговор с иностранным гостем',
        'a chat with a guest from abroad',
      ],
      ['minister spraw *zagranicznych*', 'министр иностранных дел', 'the foreign minister'],
      ['*zagraniczne* media', 'зарубежные СМИ', 'the foreign media'],
    ],
    [
      [
        'Do naszego biura przyjechał *zagraniczny* klient, więc wszyscy nagle mówią po angielsku.',
        'К нам в офис приехал иностранный клиент, так что все вдруг заговорили по-английски.',
        'A foreign client has come to the office, so everybody suddenly speaks English.',
      ],
      [
        'Za *zagraniczną* wypłatę z bankomatu bank pobiera opłatę.',
        'За снятие денег в банкомате за границей банк берёт комиссию.',
        'The bank charges for withdrawals from a cash machine abroad.',
      ],
      [
        'Karolina puszcza w radiu *zagraniczne* piosenki i śpiewa je po swojemu.',
        'Каролина ставит на радио иностранные песни и поёт их на свой лад.',
        'Karolina plays foreign songs on the radio and sings them her own way.',
      ],
    ],
    [
      ['wyjazd *zagraniczny*', 'поездка за границу', 'a trip abroad'],
      ['kontakty *zagraniczne*', 'зарубежные связи', 'foreign contacts'],
    ],
    [
      'Иностранный язык – język obcy, а не zagraniczny. «За границей» – za granicą.',
      'A foreign language is język obcy; abroad is za granicą.',
    ]
  ),
  kradzież: page(
    [
      'To, że ktoś zabiera cudzą rzecz bez pytania, żeby ją mieć.',
      'Когда чужую вещь забирают без спроса, чтобы присвоить.',
      'Taking somebody else’s property to keep it.',
    ],
    [
      ['zgłosić *kradzież*', 'заявить о краже', 'to report a theft'],
      ['ubezpieczenie od *kradzieży*', 'страховка от кражи', 'theft insurance'],
      ['seria *kradzieży* w bloku', 'серия краж в доме', 'a string of thefts in the block'],
      ['paść ofiarą *kradzieży*', 'стать жертвой кражи', 'to fall victim to theft'],
      ['ostrzegają przed *kradzieżami*', 'предупреждают о кражах', 'they warn of thefts'],
    ],
    [
      [
        'Po *kradzieży* karty trzeba od razu zadzwonić do banku i ją zablokować.',
        'После кражи карты нужно сразу позвонить в банк и заблокировать её.',
        'If your card is stolen, ring the bank at once and block it.',
      ],
      [
        'Ubezpieczenie obejmuje *kradzież* z mieszkania, ale nie z balkonu.',
        'Страховка покрывает кражу из квартиры, но не с балкона.',
        'The insurance covers theft from the flat but not from the balcony.',
      ],
      [
        'Sklep zamontował kamery, odkąd zaczęły się *kradzieże*.',
        'Магазин повесил камеры, когда начались кражи.',
        'The shop put up cameras when the thefts started.',
      ],
    ],
    [
      ['*kradzież* z włamaniem', 'кража со взломом', 'burglary'],
      ['*kradzież* tożsamości', 'кража личности', 'identity theft'],
    ]
  ),
  wirus: page(
    [
      'Bardzo mały zarazek albo szkodliwy program w komputerze.',
      'Мельчайший возбудитель болезни или вредная программа.',
      'A tiny germ, or a harmful program in a computer.',
    ],
    [
      ['złapać *wirusa*', 'подхватить вирус', 'to catch a virus'],
      ['szczepionka przeciw *wirusom*', 'вакцина от вирусов', 'a vaccine against viruses'],
      ['walczyć z *wirusem*', 'бороться с вирусом', 'to fight a virus'],
      ['nowe *wirusy* w sieci', 'новые вирусы в сети', 'new viruses online'],
      [
        'program do usuwania *wirusów*',
        'программа для удаления вирусов',
        'a virus removal program',
      ],
    ],
    [
      [
        'To chyba jakiś *wirus*, proszę zostać w domu i dużo pić.',
        'Похоже на какой-то вирус, посидите дома и побольше пейте.',
        'It seems to be a virus; stay at home and drink plenty.',
      ],
      [
        'Nie otwieraj tego załącznika, może mieć *wirusa*.',
        'Не открывай это вложение, там может быть вирус.',
        'Don’t open that attachment, it may have a virus.',
      ],
      [
        'Antywirus znalazł trzy *wirusy* i jeden stary horoskop.',
        'Антивирус нашёл три вируса и один старый гороскоп.',
        'The antivirus found three viruses and one old horoscope.',
      ],
    ],
    [
      ['*wirus* grypy', 'вирус гриппа', 'the flu virus'],
      ['*wirus* komputerowy', 'компьютерный вирус', 'a computer virus'],
    ],
    [
      'Винительный как у одушевлённых: złapać wirusa, mam wirusa.',
      'The accusative looks like the genitive: złapać wirusa.',
    ]
  ),
  religijny: page(
    [
      'Związany z religią, a o człowieku: taki, który wierzy i chodzi się modlić.',
      'Связанный с религией; о человеке – верующий.',
      'To do with religion; of a person, believing and practising.',
    ],
    [
      ['święto *religijne*', 'религиозный праздник', 'a religious holiday'],
      ['osoba *religijna*', 'верующий человек', 'a religious person'],
      ['bardzo *religijni* sąsiedzi', 'очень набожные соседи', 'very religious neighbours'],
      ['słuchać muzyki *religijnej*', 'слушать духовную музыку', 'to listen to religious music'],
      ['ze względów *religijnych*', 'по религиозным причинам', 'for religious reasons'],
    ],
    [
      [
        'Babcia jest bardzo *religijna* i w każdą niedzielę chodzi na mszę.',
        'Бабушка очень верующая и каждое воскресенье ходит на мессу.',
        'Grandma is very religious and goes to Mass every Sunday.',
      ],
      [
        'Na lekcji oglądaliśmy obrazy o tematyce *religijnej*.',
        'На уроке мы рассматривали картины на религиозные темы.',
        'In class we looked at paintings on religious themes.',
      ],
      [
        'Szkoła szanuje święta *religijne* wszystkich uczniów.',
        'Школа уважает религиозные праздники всех учеников.',
        'The school respects the religious holidays of all pupils.',
      ],
    ],
    [
      ['wychowanie *religijne*', 'религиозное воспитание', 'a religious upbringing'],
      ['wolność *religijna*', 'свобода вероисповедания', 'freedom of religion'],
    ]
  ),
  zainteresowanie: page(
    [
      'To, że coś cię ciekawi. W liczbie mnogiej: to, co lubisz robić po pracy.',
      'Когда что-то вызывает любопытство. Во множественном числе – увлечения.',
      'Wanting to know about something. In the plural, your hobbies.',
    ],
    [
      ['okazać *zainteresowanie*', 'проявить интерес', 'to show interest'],
      ['cieszyć się *zainteresowaniem*', 'вызывать интерес, быть популярным', 'to be popular'],
      [
        'dziękujemy za *zainteresowanie* ofertą',
        'благодарим за интерес к предложению',
        'thank you for your interest in our offer',
      ],
      ['jakie masz *zainteresowania*?', 'какие у тебя увлечения?', 'what are your interests?'],
      [
        'mówiła o swoim *zainteresowaniu* historią',
        'она говорила о своём интересе к истории',
        'she talked about her interest in history',
      ],
    ],
    [
      [
        'W CV wpisałam *zainteresowania*: góry, kryminały i drzemki.',
        'В резюме я написала увлечения: горы, детективы и дневной сон.',
        'Under interests on my CV I put mountains, crime novels and naps.',
      ],
      [
        'Kot słuchał z dużym *zainteresowaniem*, dopóki nie skończyła się szynka.',
        'Кот слушал с большим интересом, пока не кончилась ветчина.',
        'The cat listened with great interest until the ham ran out.',
      ],
      [
        'Wystawa wzbudziła takie *zainteresowanie*, że przedłużono ją o miesiąc.',
        'Выставка вызвала такой интерес, что её продлили на месяц.',
        'The exhibition drew so much interest that it was extended by a month.',
      ],
    ],
    [
      ['wzbudzić *zainteresowanie*', 'вызвать интерес', 'to arouse interest'],
      ['z *zainteresowaniem*', 'с интересом', 'with interest'],
    ],
    [
      'Интерес к чему-то – zainteresowanie и творительный: sportem. Interes по-польски – дело, выгода.',
      'Interest in something takes the instrumental: zainteresowanie sportem. Interes means business.',
    ]
  ),
  wydanie: page(
    [
      'Jedna wersja książki lub gazety wydrukowana w danym czasie. Też: oddanie czegoś komuś.',
      'Версия книги или номер газеты. А ещё – выдача документа или вещи.',
      'One version of a book or a paper. Also the handing out of something.',
    ],
    [
      ['pierwsze *wydanie*', 'первое издание', 'a first edition'],
      [
        'w porannym *wydaniu* wiadomości',
        'в утреннем выпуске новостей',
        'in the morning news bulletin',
      ],
      [
        'tuż przed *wydaniem* książki',
        'перед самым выходом книги',
        'just before the book came out',
      ],
      [
        'różne *wydania* tej powieści',
        'разные издания этого романа',
        'various editions of the novel',
      ],
      ['data *wydania* dowodu', 'дата выдачи удостоверения', 'the date your ID card was issued'],
    ],
    [
      [
        'Na *wydanie* paszportu czeka się zwykle kilka tygodni.',
        'Выдачи паспорта обычно ждут несколько недель.',
        'You usually wait a few weeks for a passport to be issued.',
      ],
      [
        'Profesor ma pierwsze *wydanie* słownika i pokazuje je gościom w rękawiczkach.',
        'У профессора есть первое издание словаря, и он показывает его гостям в перчатках.',
        'The professor owns a first edition of the dictionary and wears gloves to show it to guests.',
      ],
      [
        'Pan Rudek w *wydaniu* porannym jest groźniejszy niż wieczorem.',
        'Рудек в утреннем варианте опаснее, чем в вечернем.',
        'The morning edition of Rudek is more dangerous than the evening one.',
      ],
    ],
    [
      ['*wydanie* specjalne', 'спецвыпуск', 'a special issue'],
      ['miejsce *wydania*', 'место издания или выдачи', 'the place of issue'],
    ]
  ),
  magia: page(
    [
      'Czary, coś, czego nie da się wytłumaczyć. Też urok, który coś ma.',
      'Волшебство, нечто необъяснимое. А ещё особое очарование.',
      'Spells and things that cannot be explained. Also a special charm.',
    ],
    [
      ['*magia* świąt', 'волшебство праздников', 'the magic of the holidays'],
      ['wierzyć w *magię*', 'верить в магию', 'to believe in magic'],
      ['książka o *magii*', 'книга о магии', 'a book about magic'],
      ['to graniczy z *magią*', 'это почти волшебство', 'it’s close to magic'],
    ],
    [
      [
        'Router zaczął działać sam, to jakaś *magia*.',
        'Роутер заработал сам, это какая-то магия.',
        'The router started working by itself, it’s some sort of magic.',
      ],
      [
        'Dzieci czytają książkę o szkole *magii* pod kołdrą.',
        'Дети читают под одеялом книгу о школе магии.',
        'The children are reading a book about a school of magic under the duvet.',
      ],
      [
        '*Magia* świąt działa, dopóki nie trzeba myć naczyń.',
        'Праздничное волшебство действует, пока не приходится мыть посуду.',
        'The magic of the holidays works until there’s washing up to do.',
      ],
    ],
    [
      ['czarna *magia*', 'китайская грамота', 'a closed book'],
      ['*magia* kina', 'волшебство кино', 'the magic of cinema'],
    ],
    [
      '«Для меня это тёмный лес» – по-польски to dla mnie czarna magia.',
      'When something is double Dutch to you, it is czarna magia.',
    ]
  ),
  oficjalnie: page(
    [
      'Tak, jak ogłoszono publicznie albo zapisano. Także sztywno i z dystansem.',
      'Так, как объявлено или записано. А ещё – чопорно, без фамильярности.',
      'As announced or on record. Also stiffly, with formality.',
    ],
    [
      ['*oficjalnie* otworzyć', 'официально открыть', 'to open officially'],
      ['*oficjalnie* potwierdzone', 'официально подтверждено', 'officially confirmed'],
      [
        '*oficjalnie* jeszcze nic nie wiadomo',
        'официально пока ничего не известно',
        'nothing is known officially yet',
      ],
      ['mówić *oficjalnie*', 'говорить официальным тоном', 'to speak formally'],
      ['ubrać się *oficjalnie*', 'одеться строго', 'to dress formally'],
    ],
    [
      [
        'Od poniedziałku *oficjalnie* pracuję tu jako stażysta od kawy.',
        'С понедельника я официально работаю здесь стажёром по кофе.',
        'As of Monday I officially work here as the intern in charge of coffee.',
      ],
      [
        'Nowy park *oficjalnie* otworzą w maju, ale psy już tam chodzą.',
        'Новый парк официально откроют в мае, но собаки уже туда ходят.',
        'The new park opens officially in May, but the dogs are already using it.',
      ],
      [
        'Do urzędu napisałam bardzo *oficjalnie*: „Szanowni Państwo”.',
        'В учреждение я написала очень официально: «Уважаемые дамы и господа».',
        'I wrote to the office very formally: “Dear Sir or Madam”.',
      ],
    ],
    [
      ['*oficjalnie* ogłosić', 'официально объявить', 'to announce officially'],
      ['nie do końca *oficjalnie*', 'не совсем официально', 'somewhat unofficially'],
    ]
  ),
  dostrzec: page(
    [
      'Zobaczyć coś, co trudno zauważyć, albo zrozumieć, że coś istnieje.',
      'Разглядеть то, что трудно заметить, или понять, что что-то есть.',
      'To catch sight of what is hard to notice, or to realise it is there.',
    ],
    [
      [
        'z trudem *dostrzegłem* napis',
        'я с трудом разглядел надпись',
        'I could barely make out the sign',
      ],
      ['*dostrzegam* różnicę', 'я вижу разницу', 'I see the difference'],
      [
        'szef *dostrzeże* twoją pracę',
        'начальник заметит твою работу',
        'the boss will notice your work',
      ],
      ['nie *dostrzegała* problemu', 'она не видела проблемы', 'she didn’t see the problem'],
      [
        '*dostrzegli* światło w oknie',
        'они заметили свет в окне',
        'they caught sight of a light in the window',
      ],
    ],
    [
      [
        'Bez okularów profesor nie *dostrzeże* słonia w salonie.',
        'Без очков профессор не разглядит и слона в гостиной.',
        'Without his glasses the professor wouldn’t spot an elephant in the sitting room.',
      ],
      [
        'Warto *dostrzec*, że kolega też się starał.',
        'Стоит заметить, что коллега тоже старался.',
        'It’s worth noticing that your colleague tried too.',
      ],
      [
        'Z okna samolotu *dostrzegłam* nasz blok, a przynajmniej tak twierdzę.',
        'Из окна самолёта я разглядела наш дом, по крайней мере я так утверждаю.',
        'I spotted our block from the plane window, or so I claim.',
      ],
    ],
    [
      ['*dostrzec* kogoś w tłumie', 'разглядеть кого-то в толпе', 'to spot somebody in a crowd'],
      ['trudno *dostrzec*', 'трудно разглядеть', 'hard to make out'],
    ]
  ),
  zarząd: page(
    [
      'Grupa ludzi, która kieruje firmą, klubem albo stowarzyszeniem.',
      'Группа людей, которая руководит фирмой, клубом или объединением.',
      'The group that runs a firm, club or association.',
    ],
    [
      ['członek *zarządu*', 'член правления', 'a board member'],
      ['prezes *zarządu*', 'председатель правления', 'the chair of the board'],
      ['rozmawiać z *zarządem*', 'говорить с руководством', 'to talk to the management'],
      ['zasiadać w *zarządzie*', 'входить в правление', 'to sit on the board'],
      ['*zarządy* spółdzielni', 'правления кооперативов', 'cooperative boards'],
    ],
    [
      [
        '*Zarząd* wspólnoty obiecał naprawić domofon przed latem.',
        'Правление дома обещало починить домофон до лета.',
        'The residents’ board promised to fix the entry phone before summer.',
      ],
      [
        'Wysłaliśmy pismo do *zarządu* i czekamy na odpowiedź.',
        'Мы отправили письмо в правление и ждём ответа.',
        'We sent a letter to the board and are waiting for a reply.',
      ],
      [
        'Teodor kandyduje do *zarządu* działek z programem o równych płotach.',
        'Теодор выдвигается в правление садового товарищества с программой о ровных заборах.',
        'Teodor is standing for the allotment committee on a platform of straight fences.',
      ],
    ],
    [
      ['*zarząd* spółki', 'правление компании', 'a company’s board'],
      ['*zarząd* dróg', 'дорожное управление', 'the roads authority'],
    ]
  ),
  wymiana: page(
    [
      'Dajesz jedno i dostajesz drugie albo stare zastępujesz nowym.',
      'Отдаёшь одно и получаешь другое или меняешь старое на новое.',
      'Giving one thing for another, or putting a new one in place of the old.',
    ],
    [
      ['*wymiana* opon', 'замена шин', 'a tyre change'],
      ['kurs *wymiany* walut', 'обменный курс', 'the exchange rate'],
      ['pojechać na *wymianę*', 'поехать по обмену', 'to go on an exchange'],
      ['po *wymianie* zamka', 'после замены замка', 'after changing the lock'],
    ],
    [
      [
        '*Wymiana* dowodu osobistego jest w urzędzie bezpłatna.',
        'Замена удостоверения личности в учреждении бесплатна.',
        'Replacing your ID card at the office is free.',
      ],
      [
        'Po krótkiej *wymianie* zdań pan Rudek zamknął okno.',
        'После короткого обмена репликами Рудек закрыл окно.',
        'After a brief exchange of words Rudek shut the window.',
      ],
      [
        'Zróbmy *wymianę*: ty myjesz okna, ja gotuję.',
        'Давай меняться: ты моешь окна, а я готовлю.',
        'Let’s swap: you wash the windows and I cook.',
      ],
    ],
    [
      ['*wymiana* studencka', 'студенческий обмен', 'a student exchange'],
      ['*wymiana* zdań', 'обмен мнениями, перепалка', 'an exchange of words'],
    ],
    [
      '«Замена» вещи – wymiana na nową; «замена» человека на работе – zastępstwo.',
      'Replacing a part is wymiana; standing in for a person is zastępstwo.',
    ]
  ),
  paliwo: page(
    [
      'To, co się spala, żeby silnik albo piec działał: benzyna, gaz, węgiel.',
      'То, что сжигают, чтобы работал двигатель или печь: бензин, газ, уголь.',
      'What is burnt to run an engine or a stove: petrol, gas, coal.',
    ],
    [
      ['cena *paliwa*', 'цена топлива', 'the price of fuel'],
      ['kończy nam się *paliwo*', 'у нас кончается топливо', 'we’re running out of fuel'],
      ['oszczędzać na *paliwie*', 'экономить на топливе', 'to save on fuel'],
      ['rośnie podatek od *paliw*', 'растёт налог на топливо', 'the fuel tax is going up'],
      ['handel *paliwami*', 'торговля топливом', 'the fuel trade'],
    ],
    [
      [
        'Przed długą trasą warto sprawdzić, ile jest *paliwa*.',
        'Перед дальней дорогой стоит проверить, сколько топлива в баке.',
        'Before a long drive check how much fuel you have.',
      ],
      [
        '*Paliwo* znowu podrożało, więc rower nagle wygląda sympatycznie.',
        'Топливо опять подорожало, и велосипед вдруг стал выглядеть симпатично.',
        'Fuel has gone up again, and suddenly the bike looks rather nice.',
      ],
      [
        'Ten piec spala bardzo mało *paliwa*.',
        'Эта печь расходует очень мало топлива.',
        'This stove burns very little fuel.',
      ],
    ],
    [
      ['stacja *paliw*', 'автозаправка', 'a filling station'],
      ['*paliwa* kopalne', 'ископаемое топливо', 'fossil fuels'],
    ]
  ),
};
