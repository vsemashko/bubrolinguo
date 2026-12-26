import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  uroda: page(
    [
      'To, że ktoś ładnie wygląda. Mówimy tak o ludziach, rzadziej o miejscach.',
      'Красота человека, его внешность. О местах так говорят реже.',
      'A person’s good looks. It’s used of places too, but less often.',
    ],
    [
      ['dbać o *urodę*', 'ухаживать за собой', 'to look after your looks'],
      ['salon *urody*', 'салон красоты', 'a beauty salon'],
      ['słynęła z *urody*', 'она славилась красотой', 'she was famous for her beauty'],
      ['naturalna *uroda*', 'естественная красота', 'natural beauty'],
      [
        'zachwycił się jej *urodą*',
        'он был очарован её красотой',
        'he was enchanted by her beauty',
      ],
    ],
    [
      [
        'Kosmetyki do włosów są na półce ze zdrowiem i *urodą*.',
        'Средства для волос стоят на полке «Здоровье и красота».',
        'Hair products are on the health and beauty shelf.',
      ],
      [
        'Dzejson uważa, że *uroda* zaczyna się od dobrze umytych włosów.',
        'Джейсон считает, что красота начинается с хорошо вымытых волос.',
        'Dzejson believes that beauty starts with properly washed hair.',
      ],
      [
        'Malarz był oczarowany *urodą* małych polskich miasteczek.',
        'Художник был очарован красотой маленьких польских городков.',
        'The painter was charmed by the beauty of small Polish towns.',
      ],
    ],
    [
      [
        'mieć nieprzeciętną *urodę*',
        'быть необыкновенно красивым человеком',
        'to be unusually good-looking',
      ],
      ['*uroda* przemija', 'красота проходит', 'beauty fades'],
    ],
    [
      '«Урод» здесь ни при чём: uroda – это красота. Урод – brzydal, уродливый – brzydki.',
      'Uroda is beauty, although a Russian hears urod, an ugly person. Ugly is brzydki.',
    ]
  ),
  krawat: page(
    [
      'Mężczyźni noszą go pod szyją do koszuli i garnituru.',
      'Его повязывают под воротник рубашки, обычно к костюму.',
      'A strip of cloth worn round the neck with a shirt and a suit.',
    ],
    [
      ['zawiązać *krawat*', 'завязать галстук', 'to tie a tie'],
      ['węzeł *krawata*', 'узел галстука', 'a tie knot'],
      ['przyszedł pod *krawatem*', 'он пришёл при галстуке', 'he came in a tie'],
      ['plama na *krawacie*', 'пятно на галстуке', 'a stain on the tie'],
      ['pełna szafa *krawatów*', 'полный шкаф галстуков', 'a wardrobe full of ties'],
    ],
    [
      [
        'Czy na rozmowę kwalifikacyjną trzeba założyć *krawat*?',
        'На собеседование обязательно надевать галстук?',
        'Do I have to wear a tie to a job interview?',
      ],
      [
        'Dzejson wiąże *krawaty* całej rodzinie, bo tylko on obejrzał film do końca.',
        'Джейсон завязывает галстуки всей родне: только он досмотрел ролик до конца.',
        'Dzejson ties everybody’s ties in the family, because only he watched the video to the end.',
      ],
      [
        'Dyrektor zdjął *krawat* i zebranie od razu zrobiło się krótsze.',
        'Директор снял галстук, и собрание сразу стало короче.',
        'The director took off his tie, and the meeting got shorter at once.',
      ],
    ],
    [
      ['*krawat* w paski', 'галстук в полоску', 'a striped tie'],
      ['*krawat* do garnituru', 'галстук к костюму', 'a tie to go with a suit'],
    ],
    [
      'Не «кровать»: кровать – это łóżko. А галстук-бабочка – muszka.',
      'It sounds like the Russian for a bed, which in Polish is łóżko. A bow tie is muszka.',
    ]
  ),
  dynia: page(
    [
      'Duże pomarańczowe warzywo. Jesienią robi się z niego zupę.',
      'Большой оранжевый овощ, осенью из него варят суп.',
      'A big orange vegetable that people make into soup in autumn.',
    ],
    [
      ['zupa z *dyni*', 'тыквенный суп', 'pumpkin soup'],
      ['upiec *dynię*', 'запечь тыкву', 'to roast a pumpkin'],
      ['ciasto z *dynią*', 'пирог с тыквой', 'a pumpkin cake'],
      ['pole pełne *dyń*', 'поле, полное тыкв', 'a field full of pumpkins'],
      ['*dynia* na parapecie', 'тыква на подоконнике', 'a pumpkin on the windowsill'],
    ],
    [
      [
        'W październiku *dynie* są na targu tańsze niż papryka.',
        'В октябре тыквы на рынке дешевле, чем перец.',
        'In October pumpkins are cheaper at the market than peppers.',
      ],
      [
        'Szarlotka dodała *dynię* do sernika, do chleba i prawie do kawy.',
        'Шарлотка добавила тыкву в чизкейк, в хлеб и чуть было не в кофе.',
        'Szarlotka put pumpkin in the cheesecake, in the bread and very nearly in the coffee.',
      ],
      [
        '*Dynia* z naszej działki wygrała konkurs i nie mieści się w bagażniku.',
        'Тыква с нашей дачи победила на конкурсе и не влезает в багажник.',
        'The pumpkin from our allotment won a competition and won’t fit in the boot.',
      ],
    ],
    [
      ['pieczona *dynia*', 'запечённая тыква', 'roast pumpkin'],
      ['pestki *dyni*', 'тыквенные семечки', 'pumpkin seeds'],
    ],
    [
      'Не «дыня»: дыня по-польски – melon.',
      'It sounds like the Russian for a melon. A melon is simply melon in Polish, and dynia is always a pumpkin.',
    ]
  ),
  czaszka: page(
    [
      'Kości głowy. W środku jest mózg.',
      'Кости головы, внутри которых находится мозг.',
      'The bones of the head, with the brain inside.',
    ],
    [
      ['kości *czaszki*', 'кости черепа', 'the bones of the skull'],
      ['narysować *czaszkę*', 'нарисовать череп', 'to draw a skull'],
      [
        'dinozaur z ogromną *czaszką*',
        'динозавр с огромным черепом',
        'a dinosaur with a huge skull',
      ],
      ['w *czaszce* znajduje się mózg', 'в черепе находится мозг', 'the brain is inside the skull'],
      ['koszulka w *czaszki*', 'футболка с черепами', 'a T-shirt with skulls on it'],
    ],
    [
      [
        'W muzeum można zobaczyć *czaszkę* mamuta.',
        'В музее можно увидеть череп мамонта.',
        'You can see a mammoth’s skull in the museum.',
      ],
      [
        'Kask dobrze chroni *czaszkę*, dlatego na rowerze zawsze go zakładam.',
        'Шлем хорошо защищает череп, поэтому на велосипеде я всегда его надеваю.',
        'A helmet protects your skull well, so I always wear one on my bike.',
      ],
      [
        'Dzejson kupił koszulkę z groźną *czaszką*, a mama wyprasowała mu ją w kant.',
        'Джейсон купил футболку с грозным черепом, а мама отгладила её со стрелками.',
        'Dzejson bought a T-shirt with a fierce skull on it, and his mum ironed it with creases.',
      ],
    ],
    [
      ['ludzka *czaszka*', 'человеческий череп', 'a human skull'],
      ['uraz *czaszki*', 'травма черепа', 'a skull injury'],
    ],
    [
      'Не «чашка»: чашка – это filiżanka, а кружка – kubek.',
      'It sounds like the Russian for a cup. In Polish you drink from a filiżanka or, if it’s a mug, a kubek.',
    ]
  ),
  biegun: page(
    [
      'Punkt na samej górze albo na samym dole globusa.',
      'Самая верхняя или самая нижняя точка глобуса.',
      'The very top or the very bottom point of the globe.',
    ],
    [
      ['*biegun* północny', 'северный полюс', 'the North Pole'],
      ['wyprawa na *biegun*', 'экспедиция на полюс', 'an expedition to the pole'],
      ['zimno jak na *biegunie*', 'холодно, как на полюсе', 'as cold as the North Pole'],
      ['blisko *bieguna*', 'близко к полюсу', 'close to the pole'],
      ['oba *bieguny* Ziemi', 'оба полюса Земли', 'both poles of the Earth'],
    ],
    [
      [
        'Samolot leciał nad *biegunem*, bo tak było najkrócej.',
        'Самолёт летел над полюсом, потому что так ближе всего.',
        'The plane flew over the pole because that was the shortest way.',
      ],
      [
        'Karolina rozmawiała na żywo z badaczką z *bieguna*. Było słychać głównie wiatr.',
        'Каролина говорила в прямом эфире с исследовательницей на полюсе. Слышно было в основном ветер.',
        'Karolina talked live to a researcher at the pole. Mostly you could hear the wind.',
      ],
      [
        'W biurze klimatyzacja działa jak na *biegunie*, więc latem pracuję w szaliku.',
        'В офисе кондиционер работает как на полюсе, и летом я сижу в шарфе.',
        'The air conditioning in our office thinks it’s at the North Pole, so in summer I work in a scarf.',
      ],
    ],
    [
      ['*biegun* południowy', 'южный полюс', 'the South Pole'],
      ['zdobyć *biegun*', 'покорить полюс', 'to reach the pole'],
    ],
    [
      'Не «бегун»: бегун – это biegacz. А fotel na biegunach – это кресло-качалка.',
      'It sounds like the Russian for a runner, which is biegacz. And fotel na biegunach has nothing to do with ice: it’s a rocking chair.',
    ]
  ),
  dworzec: page(
    [
      'Budynek, z którego jedziemy dalej pociągiem albo autobusem.',
      'Здание, откуда отправляются поезда или междугородние автобусы.',
      'The building where trains or coaches leave from.',
    ],
    [
      ['*dworzec* główny', 'главный вокзал', 'the main station'],
      ['spotkajmy się na *dworcu*', 'встретимся на вокзале', 'let’s meet at the station'],
      ['wyjście z *dworca*', 'выход с вокзала', 'the way out of the station'],
      [
        'parking przed *dworcem*',
        'парковка перед вокзалом',
        'the car park in front of the station',
      ],
      ['zabytkowe *dworce*', 'старинные вокзалы', 'historic railway stations'],
    ],
    [
      [
        'Przepraszam, jak dojść na *dworzec* autobusowy?',
        'Извините, как пройти на автовокзал?',
        'Excuse me, how do I get to the bus station?',
      ],
      [
        'Pan profesor czekał na *dworcu* godzinę, zanim sprawdził datę na bilecie.',
        'Профессор прождал на вокзале час, прежде чем посмотрел на дату в билете.',
        'The professor waited at the station for an hour before he checked the date on his ticket.',
      ],
      [
        'Na *dworcu* najłatwiej spotkać znajomych, zwłaszcza tych, którym się nie oddzwoniło.',
        'На вокзале легче всего встретить знакомых, особенно тех, кому забыли перезвонить.',
        'A station is the easiest place to meet people you know, especially the ones you never rang back.',
      ],
    ],
    [
      ['*Dworzec* Centralny', 'Центральный вокзал', 'the Central Station'],
      [
        'odwieźć kogoś na *dworzec*',
        'отвезти кого-то на вокзал',
        'to drive somebody to the station',
      ],
    ],
    [
      'Не «дворец»: дворец – это pałac. Предлог как в русском: na dworcu, na dworzec.',
      'It sounds like the Russian for a palace, which is pałac. The preposition is na: jadę na dworzec, czekam na dworcu.',
    ]
  ),
  stołek: page(
    [
      'Małe krzesło bez oparcia.',
      'Сиденье на ножках, но без спинки.',
      'A small seat with legs but no back.',
    ],
    [
      ['wejść na *stołek*', 'залезть на табуретку', 'to climb onto a stool'],
      ['siedzieć na *stołku*', 'сидеть на табуретке', 'to sit on a stool'],
      ['bez *stołka* nie sięgnę', 'без табуретки я не достану', 'I can’t reach it without a stool'],
      ['wysokie *stołki* przy barze', 'высокие стулья у барной стойки', 'tall stools at the bar'],
      ['stolik z dwoma *stołkami*', 'столик с двумя табуретками', 'a small table with two stools'],
    ],
    [
      [
        'Podaj mi *stołek*, muszę zmienić żarówkę.',
        'Подай мне табуретку, надо поменять лампочку.',
        'Pass me the stool, I need to change the bulb.',
      ],
      [
        'Pan Rudek przyniósł na koncert własny *stołek* i usiadł tuż przy wyjściu.',
        'Рудек принёс на концерт свою табуретку и сел у самого выхода.',
        'Rudek brought his own stool to the concert and sat right by the exit.',
      ],
      [
        'Synek przysunął *stołek* do szafki i cukierki przestały być bezpieczne.',
        'Сынишка придвинул табуретку к шкафчику, и конфеты оказались в опасности.',
        'My little boy pushed the stool up to the cupboard, and the sweets were no longer safe.',
      ],
    ],
    [
      ['drewniany *stołek*', 'деревянная табуретка', 'a wooden stool'],
      ['*stołek* barowy', 'барный стул', 'a bar stool'],
    ],
    [
      'Не «столик» (это stolik) и не «стул» (это krzesło): у stołka нет спинки. В переносном смысле stołek – «тёплое место, должность».',
      'You sit on a stołek and eat at a stolik, a small table. Figuratively stołek is a cushy job somebody holds on to.',
    ]
  ),
  pozory: page(
    [
      'To, jak coś wygląda, chociaż naprawdę jest inaczej.',
      'То, чем что-то кажется, хотя на деле всё иначе.',
      'What something looks like when the truth is different.',
    ],
    [
      ['*pozory* mylą', 'внешность обманчива', 'appearances are deceptive'],
      ['wbrew *pozorom*', 'вопреки первому впечатлению', 'contrary to appearances'],
      ['sądzić po *pozorach*', 'судить по внешности', 'to judge by appearances'],
      ['to tylko gra *pozorów*', 'это всё одна видимость', 'it’s all just for show'],
      ['zachować *pozory*', 'соблюсти приличия', 'to keep up appearances'],
    ],
    [
      [
        'Wbrew *pozorom* ten egzamin nie jest trudny.',
        'Вопреки первому впечатлению, этот экзамен несложный.',
        'Contrary to appearances, this exam isn’t hard.',
      ],
      [
        'Nie oceniaj ludzi po *pozorach*. Ten pan w dresie to nasz dyrektor.',
        'Не суди о людях по внешности. Вон тот мужчина в спортивном костюме – наш директор.',
        'Don’t judge people by appearances. That man in the tracksuit is our director.',
      ],
      [
        'Przed wizytą teściowej zachowujemy *pozory*: bałagan mieszka tymczasowo w szafie.',
        'Перед визитом тёщи мы соблюдаем приличия: беспорядок временно живёт в шкафу.',
        'Before my mother-in-law’s visit we keep up appearances: the mess lives in the wardrobe for now.',
      ],
    ],
    [
      ['stwarzać *pozory*', 'создавать видимость', 'to put on a show'],
      ['dla zachowania *pozorów*', 'для вида', 'for the sake of appearances'],
    ],
    [
      'Не «позор»: позор – это wstyd, hańba. А z pozoru значит «на первый взгляд»: z pozoru łatwe.',
      'It sounds like the Russian for a disgrace, which is wstyd or hańba. The phrase z pozoru means “on the face of it”.',
    ]
  ),
  woń: page(
    [
      'Zapach, tylko w stylu książkowym. Może być miła albo przykra.',
      '«Запах» книжным языком. Он может быть и приятным, и неприятным.',
      'A literary word for a smell, pleasant or not.',
    ],
    [
      ['delikatna *woń* kwiatów', 'нежный аромат цветов', 'a delicate scent of flowers'],
      ['ogród pełen *woni*', 'сад, полный ароматов', 'a garden full of scents'],
      [
        'wypełnić pokój *wonią* kawy',
        'наполнить комнату ароматом кофе',
        'to fill a room with the scent of coffee',
      ],
      ['egzotyczne *wonie*', 'экзотические ароматы', 'exotic scents'],
    ],
    [
      [
        'Jeśli poczujesz *woń* gazu, otwórz okno, wyjdź z domu i zadzwoń pod numer 992.',
        'Если почувствуешь запах газа, открой окно, выйди из дома и позвони по номеру 992.',
        'If you notice a smell of gas, open a window, leave the house and ring 992.',
      ],
      [
        'W starej bibliotece unosiła się *woń* kurzu i papieru.',
        'В старой библиотеке стоял запах пыли и бумаги.',
        'There was a smell of dust and paper in the old library.',
      ],
      [
        'Po obozie rozeszła się *woń* bigosu i harcerze nagle przestali śpiewać.',
        'По лагерю разнёсся аромат бигоса, и харцеры вдруг перестали петь.',
        'The scent of bigos drifted through the camp, and the scouts suddenly stopped singing.',
      ],
    ],
    [
      ['*woń* perfum', 'аромат духов', 'the scent of perfume'],
      ['przykra *woń*', 'неприятный запах', 'an unpleasant smell'],
    ],
    [
      'Не «вонь»: вонь – это smród. Woń бывает и прекрасной, но в разговоре обычно говорят zapach.',
      'It sounds like the Russian for a stink, which is smród. In everyday talk people simply say zapach.',
    ]
  ),
  zasadzka: page(
    [
      'Ktoś się chowa i czeka, żeby nagle kogoś zaatakować albo złapać.',
      'Кто-то прячется и ждёт, чтобы внезапно напасть или поймать.',
      'People hide and wait so that they can attack or catch somebody by surprise.',
    ],
    [
      ['wpaść w *zasadzkę*', 'попасть в засаду', 'to walk into an ambush'],
      ['uniknąć *zasadzki*', 'избежать засады', 'to escape an ambush'],
      ['czekać w *zasadzce*', 'ждать в засаде', 'to lie in ambush'],
      ['to pachnie *zasadzką*', 'это похоже на засаду', 'this smells like an ambush'],
    ],
    [
      [
        'W tej grze zawsze wpadam w *zasadzkę* na tym samym moście.',
        'В этой игре я всегда попадаю в засаду на одном и том же мосту.',
        'In this game I always walk into an ambush on the same bridge.',
      ],
      [
        'Przewodnik pokazał nam wąwóz, w którym wojsko przygotowało *zasadzkę*.',
        'Экскурсовод показал нам ущелье, где войско устроило засаду.',
        'The guide showed us the ravine where the army had set up an ambush.',
      ],
      [
        'Karolina urządziła na dyrektora teatru *zasadzkę* z mikrofonem tuż przy windzie.',
        'Каролина устроила на директора театра засаду с микрофоном прямо у лифта.',
        'Karolina ambushed the theatre director with a microphone right by the lift.',
      ],
    ],
    [
      ['urządzić *zasadzkę*', 'устроить засаду', 'to set up an ambush'],
      ['*zasadzka* na kogoś', 'засада на кого-то', 'a trap set for somebody'],
    ],
    [
      'Русская «засада» – это zasadzka, а похожее zasada значит «правило, принцип». Поэтому w zasadzie – «в принципе», а не «в засаде».',
      'Don’t mix it up with zasada, a rule. That’s why w zasadzie means “in principle” and not “in an ambush”.',
    ]
  ),
  pamiętnik: page(
    [
      'Zeszyt, w którym ktoś zapisuje swoje myśli i to, co przeżył.',
      'Тетрадь, куда человек записывает свои мысли и события дня.',
      'A notebook where you write down your thoughts and what happened to you.',
    ],
    [
      ['pisać *pamiętnik*', 'вести дневник', 'to keep a diary'],
      ['strona z *pamiętnika*', 'страница из дневника', 'a page from a diary'],
      [
        'napisać o tym w *pamiętniku*',
        'написать об этом в дневнике',
        'to write about it in your diary',
      ],
      ['*pamiętniki* babci', 'дневники бабушки', 'Grandma’s diaries'],
      ['ten blog jest moim *pamiętnikiem*', 'этот блог – мой дневник', 'this blog is my diary'],
    ],
    [
      [
        'Nie wolno czytać cudzego *pamiętnika*.',
        'Нельзя читать чужой дневник.',
        'You mustn’t read somebody else’s diary.',
      ],
      [
        'Karolina prowadzi *pamiętnik* od podstawówki, więc nikt nie kłóci się z nią o daty.',
        'Каролина ведёт дневник с начальной школы, поэтому о датах с ней никто не спорит.',
        'Karolina has kept a diary since primary school, so nobody argues with her about dates.',
      ],
      [
        'Mój *pamiętnik* z diety kończy się drugiego stycznia.',
        'Мой дневник диеты заканчивается вторым января.',
        'My diet diary ends on the second of January.',
      ],
    ],
    [
      ['prowadzić *pamiętnik*', 'вести дневник', 'to keep a diary'],
      ['*pamiętnik* z podróży', 'путевой дневник', 'a travel journal'],
    ],
    [
      'Не «памятник»: памятник – это pomnik. А дневник школьника – dzienniczek.',
      'It sounds like the Russian for a monument, which is pomnik. A daily newspaper or a class register is dziennik.',
    ]
  ),
  fabuła: page(
    [
      'To, co po kolei dzieje się w książce albo w filmie.',
      'То, что происходит в книге или фильме, событие за событием.',
      'What happens in a book or a film, step by step.',
    ],
    [
      ['opowiedzieć *fabułę*', 'пересказать сюжет', 'to tell the plot'],
      ['zwrot w *fabule*', 'поворот сюжета', 'a twist in the plot'],
      ['film bez *fabuły*', 'фильм без сюжета', 'a film without a plot'],
      [
        'książka z ciekawą *fabułą*',
        'книга с интересным сюжетом',
        'a book with an interesting plot',
      ],
    ],
    [
      [
        'Proszę krótko streścić *fabułę* tej powieści.',
        'Кратко перескажите, пожалуйста, сюжет этого романа.',
        'Please give a short summary of the plot of this novel.',
      ],
      [
        'Nie zdradzaj mi *fabuły*, jestem dopiero na piątej stronie.',
        'Не раскрывай мне сюжет, я только на пятой странице.',
        'Don’t give away the plot, I’m only on page five.',
      ],
      [
        'Pan profesor opowiadał *fabułę* dwóch filmów naraz i wyszedł z tego trzeci.',
        'Профессор пересказывал сюжет двух фильмов сразу, и получился третий.',
        'The professor was telling the plots of two films at once, and out came a third.',
      ],
    ],
    [
      ['wciągająca *fabuła*', 'захватывающий сюжет', 'a gripping plot'],
      ['*fabuła* gry', 'сюжет игры', 'the storyline of a game'],
    ],
    [
      '«Фабула» по-русски слово книжное, а fabuła – самое обычное: «сюжет». Но сюжет в новостях – materiał. Художественный фильм – film fabularny.',
      'It has nothing to do with “fabulous”: film fabularny is simply a feature film.',
    ]
  ),
  listonosz: page(
    [
      'Przynosi do domu listy i drobne przesyłki.',
      'Тот, кто приносит домой письма и небольшие посылки.',
      'The person who brings letters and small parcels to your door.',
    ],
    [
      ['czekać na *listonosza*', 'ждать почтальона', 'to wait for the postman'],
      ['podziękować *listonoszowi*', 'поблагодарить почтальона', 'to thank the postman'],
      ['porozmawiać z *listonoszem*', 'поговорить с почтальоном', 'to talk to the postman'],
      ['nasi *listonosze*', 'наши почтальоны', 'our postmen'],
      ['był już *listonosz*?', 'почтальон уже приходил?', 'has the postman been yet?'],
    ],
    [
      [
        '*Listonosz* zostawił awizo, więc muszę iść na pocztę.',
        'Почтальон оставил извещение, так что надо идти на почту.',
        'The postman left a delivery notice, so I have to go to the post office.',
      ],
      [
        'Pan Rudek otwiera tylko *listonoszowi*, i to dopiero po trzecim dzwonku.',
        'Рудек открывает только почтальону, да и то лишь после третьего звонка.',
        'Rudek only opens the door to the postman, and then only after the third ring.',
      ],
      [
        'Ciocia poznała męża, bo był *listonoszem* i ciągle mylił skrzynki.',
        'Тётя познакомилась с мужем, потому что он был почтальоном и вечно путал почтовые ящики.',
        'My aunt met her husband because he was a postman and kept mixing up the letter boxes.',
      ],
    ],
    [
      ['praca *listonosza*', 'работа почтальона', 'a postman’s job'],
      ['*listonosz* z paczką', 'почтальон с посылкой', 'a postman with a parcel'],
    ],
    [
      'Он носит не «листы»: list – это «письмо», лист бумаги – kartka, а лист на дереве – liść.',
      'List is a letter. What you take to the supermarket is lista zakupów.',
    ]
  ),
  mielizna: page(
    [
      'Miejsce w rzece albo w morzu, gdzie woda jest bardzo płytka.',
      'Место в реке или в море, где очень мелко.',
      'A place in a river or the sea where the water is very shallow.',
    ],
    [
      ['osiąść na *mieliźnie*', 'сесть на мель', 'to run aground'],
      ['wpłynąć na *mieliznę*', 'налететь на мель', 'to run onto a sandbar'],
      ['zejść z *mielizny*', 'сняться с мели', 'to get off a sandbar'],
      ['rzeka pełna *mielizn*', 'река, полная отмелей', 'a river full of shallows'],
    ],
    [
      [
        'Na tej mapie zaznaczono wszystkie *mielizny* przy ujściu rzeki.',
        'На этой карте отмечены все отмели в устье реки.',
        'This map shows all the sandbars at the mouth of the river.',
      ],
      [
        'Kajak utknął na *mieliźnie*, więc resztę spływu zrobiliśmy pieszo.',
        'Байдарка застряла на мели, и остаток маршрута мы прошли пешком.',
        'The kayak got stuck on a sandbar, so we did the rest of the river on foot.',
      ],
      [
        'Rozmowa osiadła na *mieliźnie*, kiedy wujek zapytał o ślub.',
        'Разговор сел на мель, когда дядя спросил про свадьбу.',
        'The conversation ran aground when my uncle asked about the wedding.',
      ],
    ],
    [
      ['utknąć na *mieliźnie*', 'застрять на мели', 'to get stuck on a sandbar'],
      ['piaszczysta *mielizna*', 'песчаная отмель', 'a sandbank'],
    ],
    [
      'Похоже на «мелкий», но мелкая вода – płytka woda, а мелкие деньги – drobne. И чередование: mielizna, но na mieliźnie.',
      'Shallow water is płytka woda. Watch the spelling: mielizna, but na mieliźnie.',
    ]
  ),
  rozkosz: page(
    [
      'Bardzo duża przyjemność. Słowo mocne i trochę książkowe.',
      'Огромное удовольствие. Слово сильное и немного книжное.',
      'Very great pleasure. A strong and slightly literary word.',
    ],
    [
      ['zjeść coś z *rozkoszą*', 'съесть что-то с наслаждением', 'to eat something with delight'],
      ['co za *rozkosz*!', 'какое блаженство!', 'what bliss!'],
      ['westchnienie *rozkoszy*', 'вздох наслаждения', 'a sigh of delight'],
      ['*rozkosze* urlopu', 'радости отпуска', 'the delights of a holiday'],
    ],
    [
      [
        'Po całym dniu na nogach z *rozkoszą* położyłam się na kanapie.',
        'Проведя весь день на ногах, я с наслаждением легла на диван.',
        'After a whole day on my feet it was bliss to lie down on the sofa.',
      ],
      [
        'Pan Rudek z *rozkoszą* słucha ciszy, szczególnie tej o czternastej.',
        'Рудек с наслаждением слушает тишину, особенно ту, что в два часа дня.',
        'Rudek listens to silence with delight, especially the two o’clock kind.',
      ],
      [
        'Szarlotka patrzyła z *rozkoszą*, jak znika ostatni kawałek makowca.',
        'Шарлотка с наслаждением смотрела, как исчезает последний кусок макового рулета.',
        'Szarlotka watched with delight as the last piece of poppy seed cake disappeared.',
      ],
    ],
    [
      ['prawdziwa *rozkosz*', 'истинное наслаждение', 'pure delight'],
      ['*rozkosz* dla podniebienia', 'праздник вкуса', 'a treat for the palate'],
    ],
    [
      'Не «роскошь»: роскошь – это luksus или przepych.',
      'It sounds like the Russian for luxury, which is luksus. The adjective rozkoszny is “adorable”, said of a baby or a kitten.',
    ]
  ),
  płot: page(
    [
      'Stoi wokół domu albo ogrodu i pokazuje, gdzie kończy się działka.',
      'Он стоит вокруг дома или сада и показывает, где кончается участок.',
      'It stands round a house or a garden and shows where the land ends.',
    ],
    [
      ['pomalować *płot*', 'покрасить забор', 'to paint the fence'],
      ['dziura w *płocie*', 'дыра в заборе', 'a hole in the fence'],
      [
        'rower oparty o *płot*',
        'велосипед, прислонённый к забору',
        'a bike leaning against the fence',
      ],
      ['sad za *płotem*', 'сад за забором', 'an orchard behind the fence'],
      ['deska z *płotu*', 'доска от забора', 'a board from the fence'],
    ],
    [
      [
        'W sobotę malujemy *płot*, więc załóż stare ubranie.',
        'В субботу мы красим забор, так что надень старую одежду.',
        'We’re painting the fence on Saturday, so wear old clothes.',
      ],
      [
        'Wiatr przewrócił *płot* i od tygodnia mamy wspólny trawnik.',
        'Ветер повалил забор, и уже неделю у нас общий газон.',
        'The wind blew the fence down, and for a week now we’ve had a shared lawn.',
      ],
      [
        'Teodor zmierzył *płot* trzy razy i wie, że jest krzywy o centymetr.',
        'Теодор трижды измерил забор и знает, что тот кривой на сантиметр.',
        'Teodor has measured the fence three times and knows it’s one centimetre out.',
      ],
    ],
    [
      ['drewniany *płot*', 'деревянный забор', 'a wooden fence'],
      ['wysoki *płot*', 'высокий забор', 'a high fence'],
    ],
    [
      'Не «плот»: плот на реке – это tratwa. И не plotka: это «сплетня».',
      'Mind the ł: płotka is a small fish, and plotka is a piece of gossip. A raft is tratwa.',
    ]
  ),
  lada: page(
    [
      'Długi stół w sklepie. Z jednej strony stoi sprzedawca, z drugiej klient.',
      'Длинный стол в магазине: с одной стороны продавец, с другой покупатель.',
      'The long table in a shop, with the seller on one side and you on the other.',
    ],
    [
      ['stać za *ladą*', 'стоять за прилавком', 'to stand behind the counter'],
      ['położyć coś na *ladzie*', 'положить что-то на прилавок', 'to put something on the counter'],
      ['podejść do *lady*', 'подойти к прилавку', 'to go up to the counter'],
      ['oprzeć się o *ladę*', 'опереться о прилавок', 'to lean on the counter'],
      ['szklana *lada*', 'стеклянный прилавок', 'a glass counter'],
    ],
    [
      [
        'Proszę podejść do *lady*, zaraz zapakuję pani ciasto.',
        'Подойдите к прилавку, я сейчас упакую вам торт.',
        'Please come up to the counter, I’ll wrap your cake in a moment.',
      ],
      [
        'Zostawiłam telefon na *ladzie* w aptece i oddali mi go razem z syropem.',
        'Я оставила телефон на прилавке в аптеке, и мне вернули его вместе с сиропом.',
        'I left my phone on the counter at the chemist’s, and they gave it back to me with the cough syrup.',
      ],
      [
        'W tej cukierni najpierw widać *ladę*, potem eklery, a na końcu pusty portfel.',
        'В этой кондитерской сначала видишь прилавок, потом эклеры, а в конце – пустой кошелёк.',
        'In this cake shop you first see the counter, then the éclairs and finally an empty wallet.',
      ],
    ],
    [
      ['*lada* chłodnicza', 'холодильная витрина', 'a chilled display counter'],
      ['spod *lady*', 'из-под прилавка', 'under the counter'],
    ],
    [
      'Не «лад»: лад, порядок – это ład, а «ладно» – dobrze. Lada chwila, lada dzień – другое слово: «с минуты на минуту», «со дня на день».',
      'In lada chwila and lada dzień it’s another word altogether: “any minute now”, “any day now”.',
    ]
  ),
  bańka: page(
    [
      'Cienka kula z wody i mydła, w środku ma tylko powietrze.',
      'Тонкий шарик из мыльной воды, внутри один воздух.',
      'A thin ball of soapy water with nothing but air inside.',
    ],
    [
      ['*bańka* mydlana', 'мыльный пузырь', 'a soap bubble'],
      ['puszczać *bańki*', 'пускать мыльные пузыри', 'to blow bubbles'],
      ['płyn do *baniek*', 'жидкость для мыльных пузырей', 'bubble mixture'],
      ['żyć w *bańce*', 'жить в своём пузыре', 'to live in a bubble'],
      ['przebić *bańkę* palcem', 'проткнуть пузырь пальцем', 'to pop a bubble with your finger'],
    ],
    [
      [
        'Na festynie każde dziecko dostało płyn do *baniek*.',
        'На празднике каждый ребёнок получил набор для мыльных пузырей.',
        'Every child at the fête got a bottle of bubble mixture.',
      ],
      [
        'Żyjemy w internetowej *bańce* i czytamy tylko to, z czym się zgadzamy.',
        'Мы живём в интернет-пузыре и читаем только то, с чем согласны.',
        'We live in an internet bubble and only read what we agree with.',
      ],
      [
        'Dzejson puszcza *bańki* klientom, którzy boją się nożyczek. Mają po czterdzieści lat.',
        'Джейсон пускает мыльные пузыри клиентам, которые боятся ножниц. Им лет по сорок.',
        'Dzejson blows bubbles for clients who are afraid of scissors. They’re about forty.',
      ],
    ],
    [
      ['*bańka* informacyjna', 'информационный пузырь', 'a filter bubble'],
      ['*bańka* pękła', 'пузырь лопнул', 'the bubble burst'],
    ],
    [
      'Не «банка» (стеклянная – słoik, жестяная – puszka) и не «банька» (sauna). В разговоре bańka – ещё и миллион.',
      'A glass jar is słoik and a tin is puszka. In slang bańka is also a million: zarobił bańkę.',
    ]
  ),
  ukrop: page(
    [
      'Woda, która się gotuje albo przed chwilą się gotowała.',
      'Вода, которая кипит или только что кипела.',
      'Water that is boiling or has just boiled.',
    ],
    [
      ['zalać herbatę *ukropem*', 'залить чай кипятком', 'to pour boiling water over the tea'],
      [
        'wrzucić makaron do *ukropu*',
        'бросить макароны в кипяток',
        'to drop the pasta into boiling water',
      ],
      ['uwijać się jak w *ukropie*', 'крутиться как белка в колесе', 'to be run off your feet'],
      ['to nie woda, to *ukrop*!', 'это не вода, а кипяток!', 'this isn’t water, it’s boiling!'],
    ],
    [
      [
        'Zalej zioła *ukropem* i odczekaj dziesięć minut.',
        'Залей травы кипятком и подожди десять минут.',
        'Pour boiling water over the herbs and wait ten minutes.',
      ],
      [
        'Przed świętami w cukierni wszyscy uwijają się jak w *ukropie*.',
        'Перед праздниками в кондитерской все крутятся как белки в колесе.',
        'Before Christmas everybody at the cake shop is run off their feet.',
      ],
      [
        'Z kranu leci albo *ukrop*, albo lód. Hydraulik mówi, że wybór jest najważniejszy.',
        'Из крана течёт или кипяток, или лёд. Сантехник говорит, что главное – иметь выбор.',
        'The tap gives you either boiling water or ice. The plumber says that having a choice is what matters.',
      ],
    ],
    [
      ['jak w *ukropie*', 'в бешеном темпе', 'at a frantic pace'],
      ['gorący jak *ukrop*', 'горячий, как кипяток', 'as hot as boiling water'],
    ],
    [
      'Не «укроп»: укроп – это koperek. Кипяток чаще зовут wrzątek, а ukrop живёт в обороте uwijać się jak w ukropie.',
      'It sounds like the Russian for dill, which is koperek. The everyday word is wrzątek; ukrop is stronger.',
    ]
  ),
  frajer: page(
    [
      'Ktoś naiwny, kogo łatwo oszukać. Słowo potoczne i niemiłe.',
      'Наивный человек, которого легко обмануть. Слово разговорное и обидное.',
      'Somebody naive who is easy to cheat. Colloquial and insulting.',
    ],
    [
      ['robić z kogoś *frajera*', 'делать из кого-то лоха', 'to make a mug of somebody'],
      ['nie jestem *frajerem*', 'я не лох', 'I’m not a mug'],
      ['szukać *frajerów*', 'искать лохов', 'to look for suckers'],
      ['sami *frajerzy*', 'одни лохи', 'nothing but suckers'],
      ['ale ze mnie *frajer*', 'ну я и лох', 'what a mug I am'],
    ],
    [
      [
        'Nie daj z siebie zrobić *frajera* i przeczytaj to, co jest małym drukiem.',
        'Не дай сделать из себя лоха и прочитай то, что написано мелким шрифтом.',
        'Don’t let them make a mug of you, and read the small print.',
      ],
      [
        'Stałem godzinę w kolejce, a obok była pusta kasa. Ale ze mnie *frajer*.',
        'Я час стоял в очереди, а рядом была свободная касса. Ну я и лох.',
        'I queued for an hour, and there was an empty till right next to me. What a mug I am.',
      ],
      [
        'Myślał, że znalazł *frajera*, ale babcia poprosiła go o dowód i numer telefonu.',
        'Он думал, что нашёл лоха, но бабушка попросила у него паспорт и номер телефона.',
        'He thought he’d found a sucker, but Grandma asked for his ID and phone number.',
      ],
    ],
    [
      ['wyjść na *frajera*', 'оказаться лохом', 'to end up looking like a mug'],
      ['za *frajer*', 'на халяву', 'for free, for nothing'],
    ],
    [
      'Русский «фраер» нередко «пижон», а это szpaner. Frajer – только «лох». О себе так можно в шутку, а другому это оскорбление.',
      'Fine as a joke about yourself, an insult to anybody else. A milder word is naiwniak.',
    ]
  ),
  krewny: page(
    [
      'Ktoś z rodziny, na przykład wujek albo kuzyn z drugiego końca kraju.',
      'Человек из родни, например дядя или кузен с другого конца страны.',
      'Somebody in the family, such as an uncle or a cousin from the far end of the country.',
    ],
    [
      ['daleki *krewny*', 'дальний родственник', 'a distant relative'],
      ['mieszkać u *krewnych*', 'жить у родственников', 'to stay with relatives'],
      ['pomóc *krewnemu*', 'помочь родственнику', 'to help a relative'],
      [
        'przyjechali *krewni* z Poznania',
        'приехали родственники из Познани',
        'relatives from Poznań have come',
      ],
      ['spotkanie z *krewnymi*', 'встреча с родственниками', 'a meeting with relatives'],
    ],
    [
      [
        'Mam w Krakowie *krewnych*, więc nie szukam hotelu.',
        'У меня в Кракове родственники, так что отель я не ищу.',
        'I have relatives in Kraków, so I’m not looking for a hotel.',
      ],
      [
        'Kiedy kupiliśmy dom nad morzem, odezwało się sześciu nowych *krewnych*.',
        'Когда мы купили дом у моря, объявилось шесть новых родственников.',
        'When we bought a house by the sea, six new relatives got in touch.',
      ],
      [
        'Proszę wpisać numer telefonu najbliższego *krewnego*.',
        'Впишите, пожалуйста, номер телефона ближайшего родственника.',
        'Please fill in the phone number of your closest relative.',
      ],
    ],
    [
      ['bliski *krewny*', 'близкий родственник', 'a close relative'],
      ['*krewny* ze strony mamy', 'родственник по маминой линии', 'a relative on my mother’s side'],
    ],
    [
      'Не «кровный»: кровный брат – rodzony brat. Склоняется как прилагательное: krewnego, krewnemu. Женщина – krewna.',
      'It declines like an adjective: krewnego, krewnemu, krewnym. A woman is krewna.',
    ]
  ),
  jagoda: page(
    [
      'Mały granatowy owoc z lasu. Brudzi palce, język i obrus.',
      'Мелкая тёмно-синяя лесная ягода, от которой синеют пальцы и язык.',
      'A small dark blue berry from the forest that stains your fingers and tongue.',
    ],
    [
      ['iść na *jagody*', 'пойти за черникой', 'to go bilberry picking'],
      ['pierogi z *jagodami*', 'вареники с черникой', 'bilberry pierogi'],
      ['słoik *jagód*', 'банка черники', 'a jar of bilberries'],
      [
        'w *jagodach* jest dużo witamin',
        'в чернике много витаминов',
        'bilberries are full of vitamins',
      ],
    ],
    [
      [
        'W lipcu przy drodze można kupić *jagody* w słoikach.',
        'В июле у дороги можно купить чернику в банках.',
        'In July you can buy bilberries in jars by the roadside.',
      ],
      [
        'Zbieraliśmy *jagody* trzy godziny, a do domu dotarło pięć sztuk.',
        'Мы собирали чернику три часа, а до дома добралось пять ягод.',
        'We picked bilberries for three hours, and five of them made it home.',
      ],
      [
        'Szarlotka robi drożdżówki z *jagodami* tylko w sezonie, czyli zdecydowanie za krótko.',
        'Шарлотка печёт булочки с черникой только в сезон, то есть явно слишком недолго.',
        'Szarlotka only bakes bilberry buns in season, which is far too short.',
      ],
    ],
    [
      ['leśne *jagody*', 'лесная черника', 'wild bilberries'],
      ['zbierać *jagody*', 'собирать чернику', 'to pick bilberries'],
    ],
    [
      'Не любая «ягода»: ягоды вообще – owoce, а jagody – обычно черника. Клубника – truskawka. В Кракове чернику зовут borówki.',
      'Usually just bilberries, not any berry: a strawberry is truskawka. In Kraków people call bilberries borówki.',
    ]
  ),
  uprawa: page(
    [
      'Sadzenie roślin i dbanie o nie aż do zbiorów.',
      'Когда сажают растения и ухаживают за ними ради урожая.',
      'Planting crops and looking after them until the harvest.',
    ],
    [
      ['*uprawa* warzyw', 'выращивание овощей', 'growing vegetables'],
      ['zajmować się *uprawą* zbóż', 'заниматься выращиванием зерновых', 'to grow cereals'],
      ['ziemia pod *uprawę*', 'земля под посевы', 'land for growing crops'],
      ['koszt *uprawy*', 'затраты на выращивание', 'the cost of growing'],
      ['susza zniszczyła *uprawy*', 'засуха погубила посевы', 'the drought destroyed the crops'],
    ],
    [
      [
        'Ulewa zniszczyła *uprawy* w całym powiecie.',
        'Ливень погубил посевы во всём районе.',
        'The downpour destroyed crops all over the county.',
      ],
      [
        'Rodzice żyją z *uprawy* truskawek, więc w czerwcu nikt nie bierze urlopu.',
        'Родители живут за счёт выращивания клубники, поэтому в июне никто не берёт отпуск.',
        'My parents make a living growing strawberries, so nobody takes a holiday in June.',
      ],
      [
        'Teodor prowadzi w kuchni *uprawę* bazylii i zapisuje w tabeli każdy listek.',
        'Теодор выращивает на кухне базилик и записывает в таблицу каждый листик.',
        'Teodor grows basil in the kitchen and enters every leaf in a spreadsheet.',
      ],
    ],
    [
      ['*uprawa* roli', 'возделывание земли', 'tilling the land'],
      ['*uprawa* ekologiczna', 'органическое земледелие', 'organic farming'],
    ],
    [
      'Не «управа»: «найти на кого-то управу» – znaleźć na kogoś sposób. А животных разводят: это hodowla.',
      'Only plants: breeding animals is hodowla. The verb is uprawiać, and it goes with sport too: uprawiać sport.',
    ]
  ),
  chytry: page(
    [
      'Taki, który chce wszystko dla siebie. Albo taki, który umie sprytnie oszukać.',
      'Тот, кто хочет всё себе. Или тот, кто умеет ловко обмануть.',
      'Wanting everything for yourself. Or good at tricking people.',
    ],
    [
      ['*chytry* plan', 'хитрый план', 'a cunning plan'],
      ['*chytra* mina', 'хитрое лицо', 'a sly look'],
      ['*chytre* oczy', 'хитрые глаза', 'sly eyes'],
      ['nie bądź taka *chytra*', 'не жадничай', 'don’t be so greedy'],
      ['sztuczka *chytrego* sprzedawcy', 'уловка хитрого продавца', 'a crafty salesman’s trick'],
    ],
    [
      [
        'Nie bądź *chytry*, weź tyle, ile naprawdę zjesz.',
        'Не жадничай, возьми столько, сколько действительно съешь.',
        'Don’t be greedy, take only as much as you’ll really eat.',
      ],
      [
        'Dzieci miały *chytry* plan: posprzątały pokój, zanim poprosiły o kino.',
        'У детей был хитрый план: они убрали комнату, прежде чем попроситься в кино.',
        'The children had a cunning plan: they tidied their room before asking about the cinema.',
      ],
      [
        'Kupiłem najtańsze buty, potem drugie i trzecie. *Chytry* dwa razy traci.',
        'Я купил самые дешёвые ботинки, потом вторые и третьи. Скупой платит дважды.',
        'I bought the cheapest shoes, then a second pair and a third. Buy cheap, buy twice.',
      ],
    ],
    [
      ['*chytry* jak lis', 'хитрый как лиса', 'as sly as a fox'],
      ['*chytry* na pieniądze', 'жадный до денег', 'greedy for money'],
    ],
    [
      'Не всегда «хитрый»: в разговоре chytry часто «жадный». «Хитрый» с похвалой, то есть смекалистый, – sprytny.',
      'In everyday talk it’s often “greedy, stingy”. Clever in a good way is sprytny.',
    ]
  ),
  chudy: page(
    [
      'Człowiek: waży mało, czasem za mało. Jedzenie: ma mało tłuszczu.',
      'О человеке: весит мало, иногда слишком. О еде: в ней мало жира.',
      'Of people: weighing little, sometimes too little. Of food: low in fat.',
    ],
    [
      ['*chude* mleko', 'обезжиренное молоко', 'skimmed milk'],
      ['*chudy* twaróg', 'нежирный творог', 'low-fat curd cheese'],
      ['plasterek *chudej* szynki', 'ломтик постной ветчины', 'a slice of lean ham'],
      ['*chuda* gałązka', 'тоненькая веточка', 'a thin twig'],
      ['był wysoki i *chudy*', 'он был высокий и худой', 'he was tall and thin'],
    ],
    [
      [
        'Poproszę dwadzieścia deka *chudej* szynki, w cienkich plasterkach.',
        'Двести граммов постной ветчины, пожалуйста, тонкими ломтиками.',
        'Two hundred grams of lean ham, please, thinly sliced.',
      ],
      [
        'Po remoncie mamy piękną łazienkę i bardzo *chudy* portfel.',
        'После ремонта у нас прекрасная ванная и очень тощий кошелёк.',
        'After the renovation we have a beautiful bathroom and a very thin wallet.',
      ],
      [
        'Kot ze schroniska był *chudy*. Teraz zajmuje całą kanapę i pół fotela.',
        'Кот из приюта был тощим. Теперь он занимает весь диван и половину кресла.',
        'The cat from the shelter was skinny. Now it takes up the whole sofa and half an armchair.',
      ],
    ],
    [
      ['*chudy* jak patyk', 'худой как щепка', 'as thin as a rake'],
      ['*chude* lata', 'тощие годы', 'lean years'],
    ],
    [
      'О человеке chudy – скорее «тощий», вежливее szczupły. А «худой» в смысле «дырявый» – dziurawy.',
      'Of a person it’s closer to “skinny” and may hurt. A compliment is szczupły, slim.',
    ]
  ),
  niedbały: page(
    [
      'Zrobiony szybko i bez uwagi. Albo taki, który tak pracuje.',
      'Сделанный кое-как, без старания. Или тот, кто так работает.',
      'Done quickly and without care. Or working that way.',
    ],
    [
      ['*niedbałe* pismo', 'небрежный почерк', 'careless handwriting'],
      ['*niedbała* robota', 'небрежная работа', 'a sloppy job'],
      ['*niedbały* strój', 'небрежная одежда', 'sloppy clothes'],
      ['*niedbałym* ruchem', 'небрежным жестом', 'with a careless gesture'],
    ],
    [
      [
        'Firma odpowiada za *niedbały* remont, więc zróbmy zdjęcia.',
        'Фирма отвечает за небрежный ремонт, так что давай сделаем фотографии.',
        'The company is responsible for the sloppy renovation, so let’s take photos.',
      ],
      [
        'Moje pismo jest tak *niedbałe*, że listę zakupów czytamy całą rodziną.',
        'У меня такой небрежный почерк, что список покупок мы читаем всей семьёй.',
        'My handwriting is so sloppy that it takes the whole family to read the shopping list.',
      ],
      [
        'Rzuciła *niedbałym* tonem, że zna tego aktora, i czekała na pytania.',
        'Она небрежным тоном обронила, что знает этого актёра, и стала ждать вопросов.',
        'She remarked in a careless tone that she knew the actor, and waited for questions.',
      ],
    ],
    [
      ['*niedbały* podpis', 'небрежная подпись', 'a scribbled signature'],
      ['*niedbały* styl', 'небрежный стиль', 'a careless style'],
    ],
    [
      'Не «небывалый»: небывалый – это niebywały. Niedbały – от dbać, «заботиться»: тот, кто не заботится о деле.',
      'It comes from dbać, to take care, with nie in front. Don’t mix it up with niebywały, “unheard-of”.',
    ]
  ),
  przytomny: page(
    [
      'Nie śpi i nie zemdlał, wie, co się dzieje. Albo: szybko i mądrze reaguje.',
      'Не спит, не в обмороке и понимает, что происходит. Или быстро и разумно реагирует.',
      'Awake, not fainted and aware of what’s going on. Or quick to react sensibly.',
    ],
    [
      ['pacjent jest *przytomny*', 'пациент в сознании', 'the patient is conscious'],
      [
        'cały czas była *przytomna*',
        'она всё время была в сознании',
        'she was conscious all the time',
      ],
      ['*przytomne* pytanie', 'толковый вопрос', 'a sensible question'],
      [
        'szukamy *przytomnego* kierowcy',
        'ищем водителя, который не спит на ходу',
        'we need a driver who is wide awake',
      ],
    ],
    [
      [
        'Sprawdź, czy poszkodowana osoba jest *przytomna*, i zadzwoń pod 112.',
        'Проверь, в сознании ли пострадавший, и позвони по номеру 112.',
        'Check whether the injured person is conscious, and ring 112.',
      ],
      [
        'Karolina zadała *przytomne* pytanie i cała sala zaczęła szukać czegoś w notatkach.',
        'Каролина задала толковый вопрос, и весь зал стал что-то искать в записях.',
        'Karolina asked a sensible question, and the whole room began looking for something in their notes.',
      ],
      [
        'Na porannym zebraniu naprawdę *przytomny* był tylko ekspres do kawy.',
        'На утреннем собрании по-настоящему бодрой была только кофемашина.',
        'At the morning meeting the only one really awake was the coffee machine.',
      ],
    ],
    [
      ['w pełni *przytomny*', 'в полном сознании', 'fully conscious'],
      ['ledwo *przytomny* ze zmęczenia', 'еле живой от усталости', 'dead on your feet'],
    ],
    [
      'Похоже на «притомиться», а это zmęczyć się, почти наоборот. «Потерять сознание» – stracić przytomność.',
      'The noun is przytomność: stracić przytomność is to pass out, odzyskać przytomność is to come round.',
    ]
  ),
  owocny: page(
    [
      'Taki, który dał dobre wyniki: praca, rozmowa, spotkanie.',
      'Принёсший хорошие результаты: о работе, разговоре, встрече.',
      'Bringing good results. Said of work, talks and meetings.',
    ],
    [
      ['*owocna* współpraca', 'плодотворное сотрудничество', 'a fruitful partnership'],
      ['*owocne* rozmowy', 'плодотворные переговоры', 'productive talks'],
      ['życzę *owocnej* nauki', 'желаю плодотворной учёбы', 'I hope your studies go well'],
      ['*owocny* dzień', 'продуктивный день', 'a productive day'],
      [
        'życzymy *owocnych* obrad',
        'желаем плодотворной работы',
        'we wish you a productive meeting',
      ],
    ],
    [
      [
        'Dziękujemy za *owocną* współpracę i liczymy na kolejne projekty.',
        'Благодарим за плодотворное сотрудничество и надеемся на новые проекты.',
        'Thank you for the fruitful cooperation, and we look forward to further projects.',
      ],
      [
        'Poranek był *owocny*: znalazłam klucze, okulary i zeszłoroczny bilet do kina.',
        'Утро было плодотворным: я нашла ключи, очки и прошлогодний билет в кино.',
        'It was a productive morning: I found my keys, my glasses and last year’s cinema ticket.',
      ],
      [
        'Bociana odbyła z dyrygentem *owocną* rozmowę. Słyszały ją trzy piętra.',
        'У Бочаны был плодотворный разговор с дирижёром. Его слышали три этажа.',
        'Bociana had a productive talk with the conductor. Three floors heard it.',
      ],
    ],
    [
      ['*owocne* spotkanie', 'плодотворная встреча', 'a productive meeting'],
      [
        'wyjątkowo *owocny* rok',
        'исключительно плодотворный год',
        'an exceptionally productive year',
      ],
    ],
    [
      'Не «овощной»: овощной – это warzywny. А фруктовый чай или сок – owocowy.',
      'Only figurative. Fruit tea or a fruit yoghurt is owocowy: herbata owocowa, jogurt owocowy.',
    ]
  ),
  hodować: page(
    [
      'Mieć zwierzęta albo rośliny i dbać o nie, żeby rosły.',
      'Держать животных или растения и ухаживать за ними, чтобы росли.',
      'To keep animals or plants and look after them so that they grow.',
    ],
    [
      ['*hodować* owce', 'разводить овец', 'to raise sheep'],
      ['*hoduję* rybki', 'я развожу рыбок', 'I keep fish'],
      ['dziadek *hodował* gołębie', 'дедушка разводил голубей', 'Grandad used to breed pigeons'],
      ['*wyhodować* nową odmianę', 'вывести новый сорт', 'to develop a new variety'],
      ['sama *wyhodowała* tę różę', 'она сама вырастила эту розу', 'she grew this rose herself'],
    ],
    [
      [
        'W tym gospodarstwie *hoduje* się krowy i kury.',
        'На этой ферме разводят коров и кур.',
        'They keep cows and hens on this farm.',
      ],
      [
        'Teodor *wyhodował* na parapecie cytrynę i przedstawia ją gościom.',
        'Теодор вырастил на подоконнике лимон и представляет его гостям.',
        'Teodor has grown a lemon on his windowsill and introduces it to visitors.',
      ],
      [
        'Moja siostra *hoduje* kaktusy, bo wybaczają jej wyjazdy.',
        'Моя сестра выращивает кактусы, потому что они прощают ей отъезды.',
        'My sister grows cacti because they forgive her for going away.',
      ],
    ],
    [
      ['*hodować* konie', 'разводить лошадей', 'to breed horses'],
      ['*hodować* kwiaty w doniczkach', 'выращивать цветы в горшках', 'to grow flowers in pots'],
    ],
    [
      'Похоже на «ходить», но ходить – chodzić. Детей не hodują, а wychowują. Поле и огород – uprawiać: uprawiać ziemniaki.',
      'Not for children: you bring them up, wychowywać. For crops say uprawiać: uprawiać ziemniaki.',
    ]
  ),
  kpić: page(
    [
      'Śmiać się z kogoś złośliwie albo nie traktować go poważnie.',
      'Зло смеяться над кем-то или не принимать его всерьёз.',
      'To laugh at somebody unkindly or not take them seriously.',
    ],
    [
      ['*kpić* z kogoś', 'насмехаться над кем-то', 'to mock somebody'],
      ['chyba sobie *kpisz*!', 'издеваешься, что ли?', 'you must be joking!'],
      ['nie *kpij* ze mnie', 'не смейся надо мной', 'don’t make fun of me'],
      ['*kpili* z jego pomysłu', 'они насмехались над его идеей', 'they scoffed at his idea'],
      ['los z nas *zakpił*', 'судьба над нами посмеялась', 'fate played a joke on us'],
    ],
    [
      [
        'Nie *kpij* z kogoś, kto dopiero się uczy.',
        'Не смейся над тем, кто только учится.',
        'Don’t make fun of somebody who is still learning.',
      ],
      [
        'Sto złotych za parking? Pan chyba sobie *kpi*!',
        'Сто злотых за парковку? Вы, наверное, издеваетесь!',
        'A hundred zlotys for parking? You must be joking!',
      ],
      [
        'Pogoda z nas *zakpiła*: słońce wyszło, kiedy złożyliśmy namiot.',
        'Погода над нами посмеялась: солнце вышло, когда мы сложили палатку.',
        'The weather made fools of us: the sun came out just when we’d packed up the tent.',
      ],
    ],
    [
      ['*kpić* z przepisów', 'плевать на правила', 'to make a mockery of the rules'],
      ['*kpić* w żywe oczy', 'издеваться в открытую', 'to mock somebody to their face'],
    ],
    [
      'Не «копить»: копить деньги – oszczędzać, odkładać. И не «над», а z и родительный: kpić z kogoś.',
      'It takes z with the genitive: kpić z kolegi, to mock a colleague. Chyba sobie kpisz is rude to a stranger.',
    ]
  ),
  ubliżać: page(
    [
      'Mówić komuś przykre słowa, które go obrażają.',
      'Говорить кому-то обидные, унизительные слова.',
      'To say things to somebody that hurt their dignity.',
    ],
    [
      ['*ubliżać* komuś', 'оскорблять кого-то', 'to insult somebody'],
      ['nie chciał ci *ubliżyć*', 'он не хотел тебя оскорбить', 'he didn’t mean to insult you'],
      ['kto komu *ubliżył*?', 'кто кого оскорбил?', 'who insulted whom?'],
      [
        'kibice *ubliżali* sędziemu',
        'болельщики оскорбляли судью',
        'the fans were insulting the referee',
      ],
      ['to mi *ubliża*', 'это для меня унизительно', 'I find that insulting'],
    ],
    [
      [
        'Możemy się nie zgadzać, ale proszę mi nie *ubliżać*.',
        'Мы можем не соглашаться, но прошу меня не оскорблять.',
        'We may disagree, but please don’t insult me.',
      ],
      [
        'Klient zaczął *ubliżać* kasjerce, więc musiał opuścić sklep.',
        'Покупатель начал оскорблять кассира, и ему пришлось покинуть магазин.',
        'A customer started insulting the cashier, so he had to leave the shop.',
      ],
      [
        'Szarlotka uważa, że keczup *ubliża* jej zapiekance.',
        'Шарлотка считает, что кетчуп оскорбляет её запеканку.',
        'Szarlotka feels that ketchup is an insult to her casserole.',
      ],
    ],
    [
      ['publicznie komuś *ubliżyć*', 'публично кого-то оскорбить', 'to insult somebody in public'],
      [
        '*ubliżać* czyjejś godności',
        'унижать чьё-то достоинство',
        'to be an affront to somebody’s dignity',
      ],
    ],
    [
      'Не «ублажать»: ублажать – это dogadzać. И дательный падеж: ubliżać komuś, но obrażać kogoś.',
      'It takes the dative: ubliżać komuś. Its neighbour obrażać takes the accusative: obrażać kogoś.',
    ]
  ),
};
