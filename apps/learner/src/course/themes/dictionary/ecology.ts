import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  środowisko: page(
    [
      'Przyroda i wszystko wokół nas. Tak nazywa się też ludzi, których łączy zawód albo zainteresowania.',
      'Всё, что нас окружает: воздух, вода, лес. А ещё люди одного круга или профессии.',
      'Nature and everything around us. It also means a circle of people, say in one profession.',
    ],
    [
      ['ochrona *środowiska*', 'охрана окружающей среды', 'environmental protection'],
      ['dbać o *środowisko*', 'беречь природу', 'to look after the environment'],
      [
        'żyć w zgodzie ze *środowiskiem*',
        'жить в согласии с природой',
        'to live in harmony with the environment',
      ],
      ['szkodzić *środowisku*', 'вредить окружающей среде', 'to harm the environment'],
      ['znany w *środowisku* lekarzy', 'известный в кругу врачей', 'well known among doctors'],
    ],
    [
      [
        'Rower jest lepszy dla *środowiska* niż samochód, zwłaszcza w centrum.',
        'Велосипед лучше для природы, чем машина, особенно в центре.',
        'A bike is better for the environment than a car, especially in the centre.',
      ],
      [
        'W naszym *środowisku* wszyscy wiedzą, kto piecze najlepsze drożdżowe.',
        'В нашем кругу все знают, кто печёт лучшую сдобу.',
        'In our circle everyone knows who bakes the best yeast cake.',
      ],
      [
        'Teatr dostał nagrodę od miasta za troskę o *środowisko*: dekoracje są z kartonów po butach.',
        'Театр получил от города награду за заботу о природе: декорации сделаны из обувных коробок.',
        'The theatre got a city award for caring about the environment: the set is made of shoe boxes.',
      ],
    ],
    [
      ['*środowisko* naturalne', 'природная среда', 'the natural environment'],
      ['przyjazny dla *środowiska*', 'экологичный', 'environmentally friendly'],
    ],
    [
      'Środa – это день недели, а «окружающая среда» – środowisko.',
      'Środa is Wednesday. The environment is środowisko.',
    ]
  ),
  śmieci: page(
    [
      'To, co wyrzucamy, bo już się do niczego nie przyda.',
      'Всё то, что выбрасывают, потому что оно больше ни на что не годится.',
      'The things we throw away because they’re no use any more.',
    ],
    [
      ['wynieść *śmieci*', 'вынести мусор', 'to take the rubbish out'],
      ['worek na *śmieci*', 'мешок для мусора', 'a bin bag'],
      ['kosz ze *śmieciami*', 'корзина с мусором', 'a basket of rubbish'],
      ['grzebać w *śmieciach*', 'рыться в мусоре', 'to rummage through the rubbish'],
      [
        'akcja przeciwko *śmieciom* w lesie',
        'акция против мусора в лесу',
        'a campaign against litter in the woods',
      ],
    ],
    [
      [
        'Na szlaku nie ma koszy, więc *śmieci* zabieramy do plecaka.',
        'На тропе нет урн, поэтому мусор мы забираем с собой в рюкзак.',
        'There are no bins on the trail, so we put our rubbish in the rucksack.',
      ],
      [
        'Opłatę za wywóz *śmieci* znowu podnieśli, i to od stycznia.',
        'Плату за вывоз мусора опять подняли, причём с января.',
        'The rubbish collection fee has gone up again, from January at that.',
      ],
      [
        'Profesor wyniósł *śmieci*, a teczkę z wykładem zostawił na wycieraczce. Potem sprawdził, czy na pewno nie odwrotnie.',
        'Профессор вынес мусор, а папку с лекцией оставил на коврике. Потом проверил, точно ли не наоборот.',
        'The professor took the rubbish out and left his lecture folder on the doormat. Then he checked it wasn’t the other way round.',
      ],
    ],
    [
      ['wywóz *śmieci*', 'вывоз мусора', 'rubbish collection'],
      ['wyrzucić do *śmieci*', 'выбросить в мусор', 'to throw in the bin'],
    ],
    [
      'По-польски «мусор» – только множественное число: te śmieci są ciężkie, dużo śmieci.',
      'Śmieci is always plural: te śmieci są ciężkie, dużo śmieci.',
    ]
  ),
  śmietnik: page(
    [
      'Miejsce albo duży pojemnik, gdzie wyrzuca się śmieci z całego domu.',
      'Место с контейнерами или большой бак, куда выносят мусор из квартир.',
      'The spot or large container where the whole building’s rubbish goes.',
    ],
    [
      ['klucz do *śmietnika*', 'ключ от мусорной площадки', 'the key to the bin area'],
      ['stoi przy *śmietniku*', 'стоит у мусорных баков', 'it’s standing by the bins'],
      [
        'nowy *śmietnik* pod blokiem',
        'новая площадка для баков у дома',
        'a new bin area by the block',
      ],
      ['skręcić za *śmietnikiem*', 'повернуть за мусорными баками', 'to turn after the bins'],
      ['zamknięte *śmietniki*', 'запертые контейнерные площадки', 'locked bin shelters'],
    ],
    [
      [
        'Ktoś wystawił koło *śmietnika* całkiem dobry fotel. Po kwadransie już go nie było.',
        'Кто-то выставил у баков вполне хорошее кресло. Через четверть часа его уже не было.',
        'Somebody put a perfectly good armchair out by the bins. A quarter of an hour later it was gone.',
      ],
      [
        '*Śmietnik* jest za garażami, po lewej stronie.',
        'Мусорные баки за гаражами, слева.',
        'The bins are behind the garages, on the left.',
      ],
      [
        'Pan Rudek pisze do spółdzielni, że klapa *śmietnika* trzaska akurat w porze jego drzemki.',
        'Рудек пишет в жилищный кооператив, что крышка бака хлопает как раз во время его дневного сна.',
        'Rudek writes to the housing association that the bin lid bangs right at nap time.',
      ],
    ],
    [
      ['wyrzucić do *śmietnika*', 'выбросить в мусорный бак', 'to throw in the bin'],
      ['altana ze *śmietnikami*', 'навес для мусорных баков', 'a bin shelter'],
    ],
    [
      'Ведро под раковиной обычно называют kosz na śmieci, а śmietnik чаще всего – баки во дворе.',
      'The one under the sink is usually a kosz na śmieci. Śmietnik mostly means the bins outside.',
    ]
  ),
  segregować: page(
    [
      'Dzielić rzeczy na grupy, najczęściej śmieci: osobno papier, szkło i plastik.',
      'Раскладывать по группам, чаще всего мусор: бумагу, стекло и пластик по отдельности.',
      'To divide things into groups, usually rubbish: paper, glass and plastic apart.',
    ],
    [
      ['*segregować* śmieci', 'сортировать мусор', 'to sort the rubbish'],
      ['*segreguję* od lat', 'я давно сортирую мусор', 'I’ve been sorting waste for years'],
      ['czy tu się *segreguje*?', 'здесь сортируют мусор?', 'do people sort their waste here?'],
      [
        '*posegregowałam* dokumenty',
        'я разобрала документы по папкам',
        'I’ve sorted out the documents',
      ],
      [
        '*posegreguj* to przed wyjściem',
        'разбери это перед уходом',
        'sort this out before you leave',
      ],
    ],
    [
      [
        'W Polsce *segregujemy* śmieci do pojemników w różnych kolorach.',
        'В Польше мы раскладываем мусор по бакам разных цветов.',
        'In Poland we sort rubbish into bins of different colours.',
      ],
      [
        'Zużyte baterie *segreguj* osobno, pudełko na nie stoi w wielu sklepach.',
        'Старые батарейки собирай отдельно: коробка для них стоит во многих магазинах.',
        'Keep used batteries separate: many shops have a box for them.',
      ],
      [
        'Teodor *posegregował* śrubki według długości i przez chwilę był naprawdę szczęśliwy.',
        'Теодор рассортировал шурупы по длине и на минуту был по-настоящему счастлив.',
        'Teodor sorted his screws by length and for a moment was truly happy.',
      ],
    ],
    [
      ['*segregować* odpady', 'сортировать отходы', 'to sort waste'],
      ['*posegregować* pranie', 'разобрать бельё перед стиркой', 'to sort the laundry'],
    ]
  ),
  odpady: page(
    [
      'Resztki i niepotrzebne rzeczy z domu albo z fabryki. Słowo bardziej urzędowe niż „śmieci”.',
      'Официальное название того, что выбрасывают дома или на заводе. В быту говорят śmieci.',
      'The official word for what homes and factories throw out. At home people say śmieci.',
    ],
    [
      ['*odpady* zmieszane', 'смешанные отходы', 'mixed waste'],
      ['wywóz *odpadów*', 'вывоз отходов', 'waste collection'],
      ['pojemnik z *odpadami* bio', 'бак с биоотходами', 'a bin of food and garden waste'],
      ['ustawa o *odpadach*', 'закон об отходах', 'the law on waste'],
      [
        '*odpady* po remoncie',
        'строительный мусор после ремонта',
        'building waste after a renovation',
      ],
    ],
    [
      [
        'Starą pralkę i inne duże *odpady* można zawieźć do PSZOK-u.',
        'Старую стиральную машину и другие крупные отходы можно отвезти в пункт раздельного приёма.',
        'An old washing machine and other bulky waste can be taken to the local recycling centre.',
      ],
      [
        'Zatłuszczony karton po pizzy to *odpady* zmieszane, nie papier.',
        'Жирная коробка из-под пиццы – это смешанные отходы, а не бумага.',
        'A greasy pizza box is mixed waste, not paper.',
      ],
      [
        'Przed dniem odbioru *odpadów* pan Rudek nie śpi, bo pilnuje, kto co wystawia.',
        'Накануне вывоза отходов Рудек не спит: следит, кто что выносит.',
        'The night before collection Rudek stays awake to watch who puts what out.',
      ],
    ],
    [
      ['*odpady* niebezpieczne', 'опасные отходы', 'hazardous waste'],
      ['odbiór *odpadów*', 'приём и вывоз отходов', 'waste pick-up'],
    ]
  ),
  makulatura: page(
    [
      'Zużyty papier, z którego można zrobić nowy. Tak mówi się też o słabych książkach.',
      'Старая бумага, из которой сделают новую. А ещё так ругают никчёмные книги.',
      'Used paper that can be made into new. People also call bad books this.',
    ],
    [
      ['zbiórka *makulatury*', 'сбор макулатуры', 'a waste paper collection'],
      ['oddać na *makulaturę*', 'сдать в макулатуру', 'to send for recycling'],
      ['karton z *makulaturą*', 'коробка с макулатурой', 'a box of waste paper'],
      ['szukać w *makulaturze*', 'искать в макулатуре', 'to search through the waste paper'],
      ['ta książka to *makulatura*', 'эта книга – макулатура', 'that book is rubbish'],
    ],
    [
      [
        'Szkoła zbiera *makulaturę* i chce kupić za to piłki.',
        'Школа собирает макулатуру и хочет купить на эти деньги мячи.',
        'The school is collecting waste paper and wants to buy balls with the money.',
      ],
      [
        'Paragony i brudne chusteczki to nie *makulatura*, wyrzuć je do zmieszanych.',
        'Чеки и грязные салфетки – не макулатура, выбрось их в смешанные отходы.',
        'Receipts and used tissues aren’t recyclable paper, put them in mixed waste.',
      ],
      [
        'Profesor przejrzał całą *makulaturę* i przyniósł połowę z powrotem, bo jeszcze jej nie przeczytał.',
        'Профессор перебрал всю макулатуру и половину принёс обратно, потому что ещё не прочитал.',
        'The professor went through all the waste paper and brought half of it back, as he hadn’t read it yet.',
      ],
    ],
    [
      ['stos *makulatury*', 'стопка макулатуры', 'a pile of waste paper'],
      ['papier z *makulatury*', 'бумага из вторсырья', 'recycled paper'],
    ]
  ),
  butelka: page(
    [
      'Naczynie z wąską szyjką na wodę, sok albo olej, ze szkła lub plastiku.',
      'Сосуд с узким горлышком для воды, сока или масла, стеклянный или пластиковый.',
      'A glass or plastic container with a narrow neck, for water, juice or oil.',
    ],
    [
      ['*butelka* wody', 'бутылка воды', 'a bottle of water'],
      ['napić się z *butelki*', 'попить из бутылки', 'to drink from the bottle'],
      ['nakarmić dziecko *butelką*', 'покормить ребёнка из бутылочки', 'to bottle-feed a baby'],
      ['kilka pustych *butelek*', 'несколько пустых бутылок', 'a few empty bottles'],
      ['list w *butelce*', 'письмо в бутылке', 'a message in a bottle'],
    ],
    [
      [
        'Poproszę dużą *butelkę* wody niegazowanej.',
        'Большую бутылку воды без газа, пожалуйста.',
        'A large bottle of still water, please.',
      ],
      [
        'Za puste *butelki* ze znakiem kaucji duży sklep oddaje pieniądze, nawet bez paragonu.',
        'За пустые бутылки со знаком залога большой магазин возвращает деньги, даже без чека.',
        'A big shop gives you money back for empty bottles with the deposit mark, even without a receipt.',
      ],
      [
        'Teodor zabrał do sklepu czternaście *butelek*, a wrócił z piętnastą, pełną.',
        'Теодор отнёс в магазин четырнадцать бутылок, а вернулся с пятнадцатой, полной.',
        'Teodor took fourteen bottles to the shop and came home with a fifteenth, a full one.',
      ],
    ],
    [
      ['zakręcić *butelkę*', 'закрутить бутылку', 'to screw the cap on a bottle'],
      ['szklana *butelka*', 'стеклянная бутылка', 'a glass bottle'],
    ]
  ),
  puszka: page(
    [
      'Metalowe opakowanie na jedzenie albo napój.',
      'Металлическая упаковка для консервов или напитка.',
      'A metal container for food or a drink.',
    ],
    [
      ['*puszka* groszku', 'банка горошка', 'a tin of peas'],
      ['dwie *puszki* soku', 'две банки сока', 'two cans of juice'],
      ['kupić *puszkę* farby', 'купить банку краски', 'to buy a tin of paint'],
      ['ryba w *puszce*', 'рыбные консервы', 'tinned fish'],
      ['pełno *puszek* w lesie', 'полно банок в лесу', 'loads of cans in the woods'],
    ],
    [
      [
        'Pustą *puszkę* po kukurydzy wrzuć do żółtego pojemnika.',
        'Пустую банку из-под кукурузы выбрось в жёлтый бак.',
        'Put the empty sweetcorn tin in the yellow bin.',
      ],
      [
        'Masz może w domu *puszkę* pomidorów? Sklep już zamknięty.',
        'Нет ли у тебя дома банки помидоров? Магазин уже закрыт.',
        'Do you happen to have a tin of tomatoes? The shop’s shut.',
      ],
      [
        'Dzejson zgniata *puszki* jedną ręką, ale najpierw sprawdza, czy nie ma na nich znaku kaucji.',
        'Джейсон сминает банки одной рукой, но сначала проверяет, нет ли на них знака залога.',
        'Dzejson crushes cans with one hand, but first checks there’s no deposit mark on them.',
      ],
    ],
    [
      ['*puszka* po napoju', 'банка из-под напитка', 'an empty drink can'],
      ['otworzyć *puszkę*', 'открыть банку', 'to open a tin'],
    ],
    [
      'Жестяная банка – puszka, а стеклянная – słoik: słoik dżemu, но puszka groszku.',
      'A metal tin is puszka, a glass jar is słoik: słoik dżemu, but puszka groszku.',
    ]
  ),
  zanieczyszczenie: page(
    [
      'To, że w powietrzu, wodzie albo ziemi jest coś, co szkodzi.',
      'Когда в воздухе, воде или почве оказывается то, что им вредит.',
      'Harmful stuff getting into the air, the water or the soil.',
    ],
    [
      ['duże *zanieczyszczenie* powietrza', 'сильное загрязнение воздуха', 'heavy air pollution'],
      ['poziom *zanieczyszczenia*', 'уровень загрязнения', 'the pollution level'],
      ['walka z *zanieczyszczeniem*', 'борьба с загрязнением', 'the fight against pollution'],
      ['filtr usuwa *zanieczyszczenia*', 'фильтр убирает примеси', 'the filter removes impurities'],
      ['woda bez *zanieczyszczeń*', 'вода без примесей', 'water free of impurities'],
    ],
    [
      [
        'Przez *zanieczyszczenie* rzeki nie wolno się w niej kąpać.',
        'Из-за загрязнения в этой реке нельзя купаться.',
        'The river is too polluted to swim in.',
      ],
      [
        'Kiedy *zanieczyszczenie* jest duże, lepiej nie biegać po mieście.',
        'Когда загрязнение сильное, лучше не бегать по городу.',
        'When pollution is high, it’s better not to go running in town.',
      ],
      [
        'Bociana śpiewa przy zamkniętym oknie i mówi, że to z powodu *zanieczyszczeń*. Ulica nie narzeka.',
        'Бочана поёт с закрытым окном и говорит, что это из-за грязного воздуха. Улица не жалуется.',
        'Bociana sings with the window shut and blames the pollution. The street isn’t complaining.',
      ],
    ],
    [
      ['*zanieczyszczenie* środowiska', 'загрязнение окружающей среды', 'environmental pollution'],
      ['normy *zanieczyszczeń*', 'нормы загрязнения', 'pollution limits'],
    ]
  ),
  spaliny: page(
    [
      'Gazy i dym z silnika albo pieca, czyli to, co zostaje po spaleniu paliwa.',
      'Газы и дым из двигателя или печи: то, что остаётся, когда сгорает топливо.',
      'The gases from an engine or a stove, what’s left once the fuel has burnt.',
    ],
    [
      ['czarne *spaliny* z rury', 'чёрный дым из выхлопной трубы', 'black fumes from the exhaust'],
      ['zapach *spalin*', 'запах выхлопных газов', 'the smell of exhaust'],
      ['oddychać *spalinami*', 'дышать выхлопными газами', 'to breathe in exhaust fumes'],
      ['przepisy o *spalinach*', 'правила о выхлопах', 'the rules on emissions'],
      [
        'diagnosta bada *spaliny*',
        'на техосмотре проверяют выхлоп',
        'the vehicle inspector tests the emissions',
      ],
    ],
    [
      [
        'Na rondzie w godzinach szczytu czuć głównie *spaliny*.',
        'На кольце в час пик пахнет в основном выхлопами.',
        'At rush hour the roundabout smells mostly of exhaust fumes.',
      ],
      [
        'Stare auto nie przeszło przeglądu przez *spaliny*.',
        'Старая машина не прошла техосмотр из-за выхлопа.',
        'The old car failed its inspection because of its emissions.',
      ],
      [
        'Pan Rudek woli nie otwierać okna: z dołu lecą *spaliny*, a z góry gamy.',
        'Рудек предпочитает не открывать окно: снизу тянет выхлопом, а сверху гаммами.',
        'Rudek would rather not open the window: fumes drift up from below and scales down from above.',
      ],
    ],
    [
      ['*spaliny* z diesla', 'выхлоп дизеля', 'diesel fumes'],
      ['norma emisji *spalin*', 'норма выбросов', 'an emissions standard'],
    ],
    [
      'Слово spaliny бывает только во множественном числе: te spaliny są trujące.',
      'Spaliny is only ever plural: te spaliny są trujące.',
    ]
  ),
  komin: page(
    [
      'Pionowa rura na dachu, którą dym wychodzi z domu. Tak nazywa się też szalik bez końców, wkładany przez głowę.',
      'Труба на крыше, через которую выходит дым. А ещё так называют шарф-снуд.',
      'The stack on a roof that lets the smoke out. It’s also the word for a snood.',
    ],
    [
      ['dym z *komina*', 'дым из трубы', 'smoke from the chimney'],
      ['czyścić *komin*', 'чистить дымоход', 'to sweep the chimney'],
      ['bocian na *kominie*', 'аист на трубе', 'a stork on the chimney'],
      ['fabryka z *kominami*', 'завод с трубами', 'a factory with chimneys'],
      ['czerwone *kominy*', 'красные трубы', 'red chimneys'],
    ],
    [
      [
        'Kominiarz przychodzi raz w roku sprawdzić *komin*.',
        'Трубочист приходит раз в год проверить дымоход.',
        'The chimney sweep comes once a year to check the chimney.',
      ],
      [
        'Po czarnym dymie z *komina* widać, że ktoś pali byle czym.',
        'По чёрному дыму из трубы видно, что кто-то топит чем попало.',
        'Black smoke from a chimney shows somebody is burning any old thing.',
      ],
      [
        'Profesor wyliczył, że przez ten *komin* nie przejdzie żaden prezent większy od mandarynki.',
        'Профессор подсчитал, что в эту трубу не пролезет ни один подарок больше мандарина.',
        'The professor has worked out that no present bigger than a tangerine will fit down this chimney.',
      ],
    ],
    [
      ['*komin* fabryczny', 'заводская труба', 'a factory chimney'],
      ['ciepły *komin* na szyję', 'тёплый шарф-снуд', 'a warm snood'],
    ],
    [
      'Водопроводная труба – rura, а дымовая на крыше – komin.',
      'A water pipe is rura, the chimney on a roof is komin.',
    ]
  ),
  zużyć: page(
    [
      'Użyć czegoś tak, że zostaje tego mniej albo nic. Mówi się tak o prądzie, wodzie i zapasach.',
      'Пустить что-то в дело так, что его убудет: ток, воду, запасы.',
      'To get through a supply of something, like power, water or stock.',
    ],
    [
      ['*zużywać* dużo prądu', 'расходовать много электричества', 'to use a lot of electricity'],
      [
        'lodówka *zużywa* mało energii',
        'холодильник тратит мало энергии',
        'the fridge uses little energy',
      ],
      ['*zużyliśmy* cały papier', 'мы израсходовали всю бумагу', 'we’ve used up all the paper'],
      ['*zużyj* to do piątku', 'израсходуй это до пятницы', 'use it up by Friday'],
      ['ile *zużyjesz* farby?', 'сколько краски у тебя уйдёт?', 'how much paint will you use?'],
    ],
    [
      [
        'Ten samochód *zużywa* mniej paliwa niż poprzedni.',
        'Эта машина расходует меньше топлива, чем прежняя.',
        'This car uses less fuel than the last one.',
      ],
      [
        'Sprawdź licznik, ile wody *zużyliśmy* w tym miesiącu.',
        'Посмотри по счётчику, сколько воды мы израсходовали в этом месяце.',
        'Check the meter to see how much water we’ve used this month.',
      ],
      [
        'Dzejson *zużył* pół tubki żelu na jedną grzywkę i ani trochę nie żałuje.',
        'Джейсон извёл полтюбика геля на одну чёлку и ничуть не жалеет.',
        'Dzejson used half a tube of gel on one fringe and doesn’t regret a thing.',
      ],
    ],
    [
      ['*zużyć* zapasy', 'израсходовать запасы', 'to use up the supplies'],
      ['*zużywać* energię', 'потреблять энергию', 'to consume energy'],
    ],
    [
      'Używać czegoś – «пользоваться», родительный. Zużywać coś – «расходовать», винительный: zużywam wodę.',
      'Używać czegoś means to use something. Zużywać coś means to use it up, with the accusative.',
    ]
  ),
  marnować: page(
    [
      'Używać czegoś bez sensu albo pozwolić, żeby przepadło.',
      'Тратить без толку или дать чему-то пропасть.',
      'To use something pointlessly or let it go to nothing.',
    ],
    [
      ['*marnować* czas', 'терять время зря', 'to waste time'],
      ['*marnujesz* wodę', 'ты зря льёшь воду', 'you’re wasting water'],
      ['*zmarnowałam* cały dzień', 'я потеряла целый день', 'I’ve wasted the whole day'],
      [
        'szkoda, żeby się *zmarnowało*',
        'жалко, если пропадёт',
        'it’d be a shame to let it go to waste',
      ],
      ['nie *zmarnuj* okazji', 'не упусти случай', 'don’t waste the chance'],
    ],
    [
      [
        'Zakręć kran, kiedy myjesz zęby, i nie *marnuj* wody.',
        'Закрывай кран, пока чистишь зубы, и не трать воду зря.',
        'Turn the tap off while you brush your teeth and don’t waste water.',
      ],
      [
        'W Polsce wiele osób *marnuje* chleb, bo kupuje za dużo.',
        'В Польше многие выбрасывают хлеб, потому что покупают слишком много.',
        'Plenty of people in Poland waste bread because they buy too much.',
      ],
      [
        'Karolina *zmarnowała* godzinę na szukanie telefonu, przez który właśnie rozmawiała.',
        'Каролина потратила час на поиски телефона, по которому в это время разговаривала.',
        'Karolina wasted an hour looking for the phone she was talking on.',
      ],
    ],
    [
      ['*marnować* jedzenie', 'выбрасывать еду', 'to waste food'],
      ['*zmarnować* szansę', 'упустить шанс', 'to waste a chance'],
    ],
    [
      'Зря потратить – zmarnować, а просто потратить деньги – wydać.',
      'To squander something is zmarnować. Simply spending money is wydać.',
    ]
  ),
  chronić: page(
    [
      'Pilnować, żeby komuś albo czemuś nie stało się nic złego.',
      'Не давать в обиду: следить, чтобы с кем-то или чем-то не случилось плохого.',
      'To keep somebody or something safe from harm.',
    ],
    [
      ['*chronić* przyrodę', 'охранять природу', 'to protect nature'],
      [
        'parasol *chroni* przed deszczem',
        'зонт защищает от дождя',
        'an umbrella keeps the rain off',
      ],
      ['*chronią* nas przepisy', 'нас защищают правила', 'the rules protect us'],
      ['to *ochroni* twój telefon', 'это защитит твой телефон', 'this will protect your phone'],
      ['*chroń* swoje dane', 'береги личные данные', 'protect your data'],
    ],
    [
      [
        'W parku narodowym *chroni* się rośliny i zwierzęta.',
        'В национальном парке охраняют растения и животных.',
        'Plants and animals are protected in a national park.',
      ],
      [
        'Ta folia *ochroni* ekran przed zarysowaniem.',
        'Эта плёнка защитит экран от царапин.',
        'This film will protect the screen from scratches.',
      ],
      [
        'Szarlotka *chroniła* sernik przed gośćmi aż do samego deseru.',
        'Шарлотка защищала чизкейк от гостей до самого десерта.',
        'Szarlotka defended the cheesecake from her guests right up to dessert.',
      ],
    ],
    [
      ['*chronić* przed zimnem', 'защищать от холода', 'to protect from the cold'],
      ['*chronić* środowisko', 'охранять окружающую среду', 'to protect the environment'],
    ],
    [
      '«Защищать от» – chronić przed и творительный: przed słońcem, а не od słońca.',
      'Protect from is chronić przed plus the instrumental: przed słońcem, not od słońca.',
    ]
  ),
  ocieplenie: page(
    [
      'To, że robi się cieplej. Także nowa warstwa na ścianach, która trzyma ciepło.',
      'Когда становится теплее. А ещё слой на стенах дома, который удерживает тепло.',
      'Things getting warmer. Also the layer put on walls to keep the heat in.',
    ],
    [
      ['*ocieplenie* klimatu', 'потепление климата', 'global warming'],
      ['skutki *ocieplenia*', 'последствия потепления', 'the effects of warming'],
      ['dom po *ociepleniu*', 'дом после утепления', 'a house after insulating'],
      [
        'zająć się *ociepleniem* ścian',
        'заняться утеплением стен',
        'to see to insulating the walls',
      ],
      ['przed *ociepleniem* budynku', 'до утепления здания', 'before the building was insulated'],
    ],
    [
      [
        'Na weekend zapowiadają lekkie *ocieplenie*.',
        'На выходных обещают небольшое потепление.',
        'A slight warming is forecast for the weekend.',
      ],
      [
        'Spółdzielnia zbiera pieniądze na *ocieplenie* bloku.',
        'Жилищный кооператив собирает деньги на утепление дома.',
        'The housing association is raising money to insulate the block.',
      ],
      [
        'Profesor mówił o *ociepleniu* tak długo, że sala zdążyła ostygnąć.',
        'Профессор говорил о потеплении так долго, что аудитория успела остыть.',
        'The professor talked about warming so long that the lecture hall went cold.',
      ],
    ],
    [
      ['globalne *ocieplenie*', 'глобальное потепление', 'global warming'],
      ['*ocieplenie* budynku', 'утепление здания', 'insulating a building'],
    ]
  ),
  odnawialny: page(
    [
      'Taki, który sam wraca i nie kończy się od używania.',
      'То, что восполняется само и не заканчивается от того, что им пользуются.',
      'Something that renews itself and doesn’t run out with use.',
    ],
    [
      [
        '*odnawialne* źródła energii',
        'возобновляемые источники энергии',
        'renewable energy sources',
      ],
      [
        'prąd ze źródeł *odnawialnych*',
        'ток из возобновляемых источников',
        'power from renewable sources',
      ],
      ['*odnawialny* surowiec', 'возобновляемое сырьё', 'a renewable raw material'],
      ['energia *odnawialna*', 'возобновляемая энергия', 'renewable energy'],
      [
        'inwestować w energię *odnawialną*',
        'вкладывать в зелёную энергию',
        'to invest in renewables',
      ],
    ],
    [
      [
        'Drewno to surowiec *odnawialny*, jeśli sadzi się nowe drzewa.',
        'Древесина – возобновляемое сырьё, если сажать новые деревья.',
        'Wood is a renewable material as long as new trees get planted.',
      ],
      [
        'Nasza gmina chce mieć więcej prądu z *odnawialnych* źródeł.',
        'Наша гмина хочет получать больше тока из возобновляемых источников.',
        'Our district wants more of its power from renewable sources.',
      ],
      [
        'Teodor tłumaczył przy kolacji, co to jest energia *odnawialna*, a zupa stygła.',
        'Теодор объяснял за ужином, что такое возобновляемая энергия, а суп остывал.',
        'Teodor explained renewable energy over supper while the soup went cold.',
      ],
    ],
    [
      ['*odnawialne* źródło', 'возобновляемый источник', 'a renewable source'],
      ['energetyka *odnawialna*', 'зелёная энергетика', 'the renewables industry'],
    ]
  ),
  węgiel: page(
    [
      'Czarny, twardy materiał z kopalni, który się pali i daje ciepło.',
      'Чёрный твёрдый камень из шахты, которым топят.',
      'The black stuff from a mine that is burnt for heat.',
    ],
    [
      ['tona *węgla*', 'тонна угля', 'a ton of coal'],
      ['kupić *węgiel* na zimę', 'купить уголь на зиму', 'to buy coal for the winter'],
      ['siarka w *węglu*', 'сера в угле', 'sulphur in coal'],
      ['rysować *węglem*', 'рисовать углём', 'to draw in charcoal'],
      ['prąd z *węgla*', 'ток из угля', 'power from coal'],
    ],
    [
      [
        'Na Śląsku od lat wydobywa się *węgiel*.',
        'В Силезии давно добывают уголь.',
        'Coal has been mined in Silesia for years.',
      ],
      [
        'W Krakowie nie wolno już palić w piecach *węglem* ani drewnem.',
        'В Кракове уже нельзя топить печи ни углём, ни дровами.',
        'In Kraków you’re no longer allowed to burn coal or wood in stoves.',
      ],
      [
        'Dzejson nosi babciom *węgiel* z piwnicy i nie bierze pieniędzy, tylko pierogi.',
        'Джейсон носит бабушкам уголь из подвала и берёт не деньгами, а варениками.',
        'Dzejson carries coal up from the cellar for old ladies and takes payment only in pierogi.',
      ],
    ],
    [
      ['kopalnia *węgla*', 'угольная шахта', 'a coal mine'],
      ['worek *węgla*', 'мешок угля', 'a sack of coal'],
    ],
    [
      'Węgiel – это «уголь», а не «угол»: угол улицы – róg, угол комнаты – kąt.',
      'Węgiel is coal. A corner is róg on a street and kąt in a room.',
    ]
  ),
  gatunek: page(
    [
      'Grupa zwierząt albo roślin tego samego typu. Mówi się też o typie filmu czy sera.',
      'Группа одинаковых животных или растений. А ещё жанр фильма или сорт сыра.',
      'A group of animals or plants of one type. Also a genre of film or a sort of cheese.',
    ],
    [
      ['rzadki *gatunek* ptaka', 'редкий вид птиц', 'a rare species of bird'],
      ['ochrona *gatunku*', 'охрана вида', 'protection of a species'],
      ['sto *gatunków* roślin', 'сто видов растений', 'a hundred plant species'],
      ['ser w lepszym *gatunku*', 'сыр получше', 'a better quality of cheese'],
      ['różne *gatunki* filmowe', 'разные жанры фильмов', 'different film genres'],
    ],
    [
      [
        'W tym lesie żyje kilka rzadkich *gatunków* sów.',
        'В этом лесу живёт несколько редких видов сов.',
        'Several rare species of owl live in this forest.',
      ],
      [
        'Na ciemny balkon wybierz *gatunek*, który lubi cień.',
        'Для тёмного балкона выбери вид, который любит тень.',
        'For a dark balcony choose a species that likes shade.',
      ],
      [
        'Profesor opisał nowy *gatunek* chrząszcza, a potem zgubił go razem z pudełkiem po zapałkach.',
        'Профессор описал новый вид жука, а потом потерял его вместе со спичечным коробком.',
        'The professor described a new species of beetle and then lost it, matchbox and all.',
      ],
    ],
    [
      ['zagrożony *gatunek*', 'вид под угрозой', 'an endangered species'],
      ['*gatunek* literacki', 'литературный жанр', 'a literary genre'],
    ],
    [
      'Вид из окна – widok, вид спорта – dyscyplina, сорт яблок – odmiana, а вид животных – gatunek.',
      'A view is widok, a sport is dyscyplina, a variety of apple is odmiana, and a species is gatunek.',
    ]
  ),
  wyginąć: page(
    [
      'O całej grupie zwierząt albo roślin: zniknąć ze świata na zawsze.',
      'Исчезнуть с лица земли целым видом, насовсем.',
      'When a whole kind of animal or plant disappears from the world for good.',
    ],
    [
      ['ten gatunek może *wyginąć*', 'этот вид может вымереть', 'this species could die out'],
      ['dinozaury *wyginęły*', 'динозавры вымерли', 'the dinosaurs died out'],
      ['tur *wyginął* w Polsce', 'тур вымер в Польше', 'the aurochs died out in Poland'],
      [
        'bez ochrony te ptaki *wyginą*',
        'без охраны эти птицы вымрут',
        'without protection these birds will die out',
      ],
      ['żeby żaby nie *wyginęły*', 'чтобы лягушки не вымерли', 'so that the frogs don’t die out'],
    ],
    [
      [
        'Dinozaury *wyginęły* dawno, ale w przedszkolu mają się doskonale.',
        'Динозавры давно вымерли, но в детском саду прекрасно себя чувствуют.',
        'The dinosaurs died out long ago, but they’re doing splendidly at nursery school.',
      ],
      [
        'Jeśli nie będziemy chronić lasów, wiele zwierząt może *wyginąć*.',
        'Если не беречь леса, многие животные могут вымереть.',
        'If we don’t protect the forests, many animals may die out.',
      ],
      [
        'Pan Rudek uważa, że dobrzy listonosze *wyginęli* razem z kopertami.',
        'Рудек считает, что хорошие почтальоны вымерли вместе с конвертами.',
        'Rudek believes good postmen died out along with envelopes.',
      ],
    ],
    [
      ['*wyginąć* bezpowrotnie', 'исчезнуть безвозвратно', 'to die out for good'],
      ['o mało nie *wyginąć*', 'чуть не вымереть', 'to come close to extinction'],
    ]
  ),
  jednorazowy: page(
    [
      'Do użycia tylko raz, a potem do wyrzucenia. Także coś, co zdarza się raz.',
      'Рассчитанный на один раз: использовал и выбросил. А ещё то, что бывает лишь однажды.',
      'Made to be used once and thrown away. Also something that happens only once.',
    ],
    [
      ['*jednorazowy* kubek', 'одноразовый стаканчик', 'a disposable cup'],
      ['*jednorazowe* rękawiczki', 'одноразовые перчатки', 'disposable gloves'],
      [
        'płyn w *jednorazowych* saszetkach',
        'средство в разовых пакетиках',
        'liquid in single-use sachets',
      ],
      ['*jednorazowa* opłata', 'разовый платёж', 'a one-off fee'],
      ['koszt *jednorazowego* biletu', 'цена разового билета', 'the price of a single ticket'],
    ],
    [
      [
        'Zamiast *jednorazowej* torby weź tę z materiału.',
        'Вместо одноразового пакета возьми тканевую сумку.',
        'Take the cloth bag instead of a disposable one.',
      ],
      [
        'To była *jednorazowa* sytuacja i więcej się nie powtórzy.',
        'Это был единичный случай, больше такого не будет.',
        'It was a one-off and it won’t happen again.',
      ],
      [
        'Karolina ma w radiu *jednorazową* przepustkę od trzynastu miesięcy.',
        'У Каролины на радио разовый пропуск уже тринадцать месяцев.',
        'Karolina has been getting into the radio station on a single-visit pass for thirteen months.',
      ],
    ],
    [
      ['*jednorazowego* użytku', 'одноразового использования', 'single-use'],
      ['*jednorazowy* wydatek', 'разовый расход', 'a one-off expense'],
    ]
  ),
  szkodliwy: page(
    [
      'Taki, który robi krzywdę zdrowiu, przyrodzie albo rzeczom.',
      'Такой, от которого хуже здоровью, природе или вещам.',
      'Something that does damage to health, nature or things.',
    ],
    [
      ['*szkodliwy* dla zdrowia', 'вредный для здоровья', 'bad for your health'],
      ['*szkodliwe* substancje', 'вредные вещества', 'harmful substances'],
      [
        'dodatek za pracę w *szkodliwych* warunkach',
        'доплата за вредные условия труда',
        'extra pay for hazardous work',
      ],
      ['sól *szkodliwa* dla roślin', 'вредная для растений соль', 'salt that harms plants'],
      [
        'walka ze *szkodliwym* nawykiem',
        'борьба с вредной привычкой',
        'the fight against a harmful habit',
      ],
    ],
    [
      [
        'Hałas jest *szkodliwy* nie tylko dla uszu.',
        'Шум вреден не только для ушей.',
        'Noise isn’t only bad for your ears.',
      ],
      [
        'Sól na chodniku jest *szkodliwa* dla psich łap i dla butów.',
        'Соль на тротуаре вредна для собачьих лап и для обуви.',
        'Salt on the pavement is bad for dogs’ paws and for shoes.',
      ],
      [
        'Bociana uważa, że dla głosu nie ma nic bardziej *szkodliwego* niż przeciąg i recenzent.',
        'Бочана считает, что для голоса нет ничего вреднее сквозняка и критика.',
        'Bociana believes nothing is worse for the voice than a draught and a reviewer.',
      ],
    ],
    [
      ['*szkodliwe* skutki', 'вредные последствия', 'harmful effects'],
      ['mało *szkodliwy*', 'почти безвредный', 'fairly harmless'],
    ],
    [
      'О вредном человеке по-польски говорят не szkodliwy, а złośliwy, в разговоре ещё wredny.',
      'A nasty or spiteful person isn’t szkodliwy but złośliwy or, in casual speech, wredny.',
    ]
  ),
  szkodzić: page(
    [
      'Robić coś złego zdrowiu, przyrodzie albo czyjejś sprawie.',
      'Делать хуже здоровью, природе или чьему-то делу.',
      'To do damage to health, nature or somebody’s cause.',
    ],
    [
      ['palenie *szkodzi*', 'курение вредит', 'smoking does harm'],
      ['te spaliny *szkodzą* drzewom', 'эти выхлопы вредят деревьям', 'these fumes harm the trees'],
      [
        'co ci *szkodzi* spróbować?',
        'что тебе стоит попробовать?',
        'what harm is there in trying?',
      ],
      ['mleko mi *zaszkodziło*', 'мне стало плохо от молока', 'the milk didn’t agree with me'],
      ['to nie *zaszkodzi*', 'это не помешает', 'it won’t do any harm'],
    ],
    [
      [
        'Zbyt głośna muzyka *szkodzi* słuchowi.',
        'Слишком громкая музыка вредит слуху.',
        'Music that’s too loud damages your hearing.',
      ],
      [
        'Weź szalik, na pewno nie *zaszkodzi*.',
        'Возьми шарф, точно не помешает.',
        'Take a scarf, it certainly won’t hurt.',
      ],
      [
        'Pan Rudek twierdzi, że poranna gimnastyka *szkodzi* jego charakterowi.',
        'Рудек утверждает, что утренняя зарядка вредит его характеру.',
        'Rudek maintains that morning exercises are bad for his character.',
      ],
    ],
    [
      ['*szkodzić* zdrowiu', 'вредить здоровью', 'to damage your health'],
      ['nic nie *szkodzi*', 'ничего страшного', 'never mind'],
    ],
    [
      '«Ничего страшного» в ответ на извинение – nic nie szkodzi. А «не помешает» – nie zaszkodzi.',
      'Nic nie szkodzi is how you say never mind. Nie zaszkodzi means it won’t hurt.',
    ]
  ),
};
