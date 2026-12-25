import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  mebel: page(
    [
      'Duża rzecz w domu, na której się siedzi, śpi albo w której się coś trzyma.',
      'Крупная вещь в доме: на ней сидят, спят или в ней что-то хранят.',
      'A large thing at home that you sit or sleep on, or keep things in.',
    ],
    [
      [
        'nowy *mebel* do salonu',
        'новый предмет мебели в гостиную',
        'a new piece of furniture for the living room',
      ],
      ['sklep z *meblami*', 'мебельный магазин', 'a furniture shop'],
      ['komplet *mebli* kuchennych', 'кухонный гарнитур', 'a set of kitchen units'],
      ['przestawić *meble*', 'переставить мебель', 'to move the furniture around'],
      ['kurz na *meblach*', 'пыль на мебели', 'dust on the furniture'],
    ],
    [
      [
        'Wynajmę mieszkanie bez *mebli*, bo mam swoje.',
        'Сниму квартиру без мебели: у меня есть своя.',
        'I’ll rent an unfurnished flat, as I have furniture of my own.',
      ],
      [
        '*Meble* mają przywieźć między ósmą a dwudziestą, więc nigdzie się nie ruszam.',
        'Мебель обещали привезти с восьми до двадцати, так что я никуда не выхожу.',
        'The furniture is due between eight and eight, so I’m not going anywhere.',
      ],
      [
        'Teodor mierzy każdy *mebel* dwa razy, a schody tylko raz, i tu jest problem.',
        'Теодор каждый предмет мебели измеряет дважды, а лестницу только раз, и в этом проблема.',
        'Teodor measures every piece of furniture twice and the stairs only once, and that’s the trouble.',
      ],
    ],
    [
      ['*meble* na wymiar', 'мебель на заказ', 'made-to-measure furniture'],
      ['skręcać *meble*', 'собирать мебель', 'to assemble furniture'],
    ],
    [
      'Русская «мебель» бывает только в единственном числе, а польское meble – во множественном: te meble są nowe. Одна вещь – mebel.',
      'Furniture is plural in Polish: te meble są nowe. One piece of it is a mebel.',
    ]
  ),
  szuflada: page(
    [
      'Skrzynka w szafce albo w biurku, którą się wysuwa i zamyka.',
      'Ящик в шкафу или столе, который выдвигают и задвигают.',
      'A box in a cupboard or desk that slides out and in.',
    ],
    [
      ['pełna *szuflada*', 'полный ящик', 'a full drawer'],
      ['zajrzeć do *szuflady*', 'заглянуть в ящик', 'to look in the drawer'],
      ['trzymać coś w *szufladzie*', 'держать что-то в ящике', 'to keep something in a drawer'],
      ['komoda z *szufladami*', 'комод с ящиками', 'a chest of drawers'],
      ['porządek w *szufladach*', 'порядок в ящиках', 'tidy drawers'],
    ],
    [
      [
        'Umowa leży w drugiej *szufladzie* od góry.',
        'Договор лежит во втором ящике сверху.',
        'The contract is in the second drawer from the top.',
      ],
      [
        '*Szuflada* się zacięła, a w środku jest nóż, którym można by ją otworzyć.',
        'Ящик заклинило, а внутри лежит нож, которым его можно было бы открыть.',
        'The drawer is stuck, and inside it is the knife that could have opened it.',
      ],
      [
        'Szarlotka ma osobną *szufladę* na foremki do ciastek w kształcie gwiazdek.',
        'У Шарлотки отдельный ящик для формочек в виде звёздочек.',
        'Szarlotka has a whole drawer just for star-shaped biscuit cutters.',
      ],
    ],
    [
      ['wysunąć *szufladę*', 'выдвинуть ящик', 'to pull out a drawer'],
      ['pisać do *szuflady*', 'писать в стол', 'to write with no plan to publish'],
    ],
    [
      'Ящик в столе – szuflada, а почтовый или с инструментами – skrzynka. «Писать в стол» – pisać do szuflady.',
      'A drawer is a szuflada; a letterbox or toolbox is a skrzynka. Writing that stays unpublished goes do szuflady.',
    ]
  ),
  kanapa: page(
    [
      'Miękki mebel dla dwóch lub trzech osób, na którym można też spać.',
      'Мягкая мебель на двоих или троих, на ней можно и спать.',
      'A soft seat for two or three people that you can also sleep on.',
    ],
    [
      ['rozkładana *kanapa*', 'раскладной диван', 'a sofa bed'],
      ['położyć się na *kanapie*', 'прилечь на диван', 'to lie down on the sofa'],
      [
        'pilot wpadł za *kanapę*',
        'пульт завалился за диван',
        'the remote has fallen behind the sofa',
      ],
      ['nie wstawać z *kanapy*', 'не вставать с дивана', 'not to get off the sofa'],
      ['salon z dwiema *kanapami*', 'гостиная с двумя диванами', 'a living room with two sofas'],
    ],
    [
      [
        'Czy ta *kanapa* ma schowek na pościel?',
        'В этом диване есть ящик для белья?',
        'Does this sofa have storage for bedding?',
      ],
      [
        'Kupiliśmy *kanapę* szerszą niż drzwi i przez tydzień siedzieliśmy na klatce schodowej.',
        'Мы купили диван шире двери и неделю сидели на нём в подъезде.',
        'We bought a sofa wider than the door and spent a week sitting on it in the stairwell.',
      ],
      [
        'Pan Rudek ma na *kanapie* dołek dopasowany do siebie i nikogo tam nie wpuszcza.',
        'У Рудека на диване есть вмятина точно по его фигуре, и туда он никого не пускает.',
        'Rudek’s sofa has a hollow shaped exactly like him, and nobody else is allowed in it.',
      ],
    ],
    [
      ['rozłożyć *kanapę*', 'разложить диван', 'to fold out a sofa'],
      ['siedzieć na *kanapie*', 'сидеть на диване', 'to sit on the sofa'],
    ],
    [
      'Kanapka – не маленький диван, а бутерброд. А польское dywan – это ковёр.',
      'A kanapka is not a little sofa but a sandwich. And a dywan is a carpet, whatever it sounds like.',
    ]
  ),
  poduszka: page(
    [
      'Miękki worek z wypełnieniem, który kładzie się pod głowę albo pod plecy.',
      'Мягкий мешок с набивкой: кладут под голову или под спину.',
      'A soft filled bag you put under your head or behind your back.',
    ],
    [
      ['miękka *poduszka*', 'мягкая подушка', 'a soft pillow'],
      ['spać bez *poduszki*', 'спать без подушки', 'to sleep without a pillow'],
      ['głowa na *poduszce*', 'голова на подушке', 'a head on the pillow'],
      ['kanapa z *poduszkami*', 'диван с подушками', 'a sofa with cushions'],
      ['dwie poszewki na *poduszki*', 'две наволочки', 'two pillowcases'],
    ],
    [
      [
        'Czy można prosić o dodatkową *poduszkę* do pokoju?',
        'Можно попросить ещё одну подушку в номер?',
        'Could I have an extra pillow for the room, please?',
      ],
      [
        'Dzieci zbudowały z *poduszek* twierdzę i wpuszczają tylko tych, którzy mają ciastka.',
        'Дети построили крепость из подушек и пускают только тех, у кого есть печенье.',
        'The children have built a fort out of cushions and only let in people with biscuits.',
      ],
      [
        'Bociana mówi, że śpi na trzech *poduszkach* ze względu na głos.',
        'Бочана говорит, что спит на трёх подушках ради голоса.',
        'Bociana says she sleeps on three pillows for the sake of her voice.',
      ],
    ],
    [
      ['strzepnąć *poduszkę*', 'взбить подушку', 'to plump up a pillow'],
      ['*poduszka* powietrzna', 'подушка безопасности', 'an airbag'],
    ]
  ),
  kołdra: page(
    [
      'Gruba, miękka rzecz do przykrywania się w nocy, zwykle w poszwie.',
      'Толстое мягкое одеяло для сна, обычно в пододеяльнике.',
      'A thick soft cover for the night, usually inside a cover of its own.',
    ],
    [
      ['ciepła *kołdra*', 'тёплое одеяло', 'a warm duvet'],
      ['wejść pod *kołdrę*', 'забраться под одеяло', 'to get under the duvet'],
      [
        'nie wychylać nosa spod *kołdry*',
        'не высовывать носа из-под одеяла',
        'not to poke your nose out from under the duvet',
      ],
      ['półka z *kołdrami*', 'полка с одеялами', 'a shelf of duvets'],
    ],
    [
      [
        'Na lato mamy cienką *kołdrę*, a na zimę grubą.',
        'На лето у нас тонкое одеяло, а на зиму толстое.',
        'We have a thin duvet for summer and a thick one for winter.',
      ],
      [
        'Kto w nocy zabiera *kołdrę*, ten rano robi śniadanie.',
        'Кто ночью стягивает одеяло, тот утром готовит завтрак.',
        'Whoever steals the duvet at night makes breakfast in the morning.',
      ],
      [
        'Wciągnąć *kołdrę* w poszwę to dla mnie cały trening.',
        'Заправить одеяло в пододеяльник – это для меня целая тренировка.',
        'Getting a duvet into its cover is a full workout for me.',
      ],
    ],
    [
      ['ściągnąć *kołdrę*', 'стянуть одеяло', 'to pull the duvet off'],
      ['poszwa na *kołdrę*', 'пододеяльник', 'a duvet cover'],
    ],
    [
      'Толстое одеяло в пододеяльнике – kołdra, а плед или тонкое шерстяное одеяло – koc.',
      'A thick duvet in a cover is a kołdra; a blanket or throw is a koc.',
    ]
  ),
  koc: page(
    [
      'Ciepły kawałek materiału, którym można się przykryć w dzień albo który rozkłada się na trawie.',
      'Тёплое полотно, чтобы укрыться днём или постелить на траву.',
      'A warm sheet of cloth to wrap up in by day or to spread on the grass.',
    ],
    [
      ['wełniany *koc*', 'шерстяной плед', 'a wool blanket'],
      ['przykryć kogoś *kocem*', 'укрыть кого-то пледом', 'to put a blanket over somebody'],
      ['leżeć pod *kocem*', 'лежать под пледом', 'to lie under a blanket'],
      ['rozdać pasażerom *koce*', 'раздать пассажирам пледы', 'to hand the passengers blankets'],
      ['kosz pełen *koców*', 'корзина, полная пледов', 'a basket full of blankets'],
    ],
    [
      [
        'Zimno ci? Na fotelu leży *koc*.',
        'Тебе холодно? На кресле лежит плед.',
        'Are you cold? There’s a blanket on the armchair.',
      ],
      [
        'W pociągu wysiadło ogrzewanie, więc konduktorka przyniosła herbatę i *koce*.',
        'В поезде отключилось отопление, и проводница принесла чай и пледы.',
        'The heating on the train failed, so the conductor brought tea and blankets.',
      ],
      [
        'Karolina prowadziła poranną audycję w *kocu*, ale w radiu tego nie widać.',
        'Каролина вела утренний эфир, завернувшись в плед, но по радио этого не видно.',
        'Karolina did the breakfast show wrapped in a blanket, but that doesn’t show on the radio.',
      ],
    ],
    [
      ['*koc* elektryczny', 'электрическое одеяло', 'an electric blanket'],
      ['owinąć się *kocem*', 'закутаться в плед', 'to wrap yourself in a blanket'],
    ]
  ),
  pościel: page(
    [
      'To, czym się ściele łóżko: prześcieradło, poszwa i poszewki.',
      'То, чем застилают кровать: простыня, пододеяльник и наволочки.',
      'What you make a bed with: the sheet, duvet cover and pillowcases.',
    ],
    [
      ['czysta *pościel*', 'чистое постельное бельё', 'clean bedding'],
      ['komplet *pościeli*', 'комплект белья', 'a set of bed linen'],
      ['zmienić *pościel*', 'сменить бельё', 'to change the sheets'],
      ['szafa z *pościelą*', 'шкаф с постельным бельём', 'a linen cupboard'],
      ['spać w świeżej *pościeli*', 'спать на свежем белье', 'to sleep in fresh sheets'],
    ],
    [
      [
        '*Pościel* i ręczniki są wliczone w cenę noclegu.',
        'Постельное бельё и полотенца входят в цену ночлега.',
        'Bed linen and towels are included in the price of the night.',
      ],
      [
        'Dzejson wybrał *pościel* w lamparcie cętki i nie przyjmuje żadnych uwag.',
        'Джейсон выбрал бельё с леопардовым принтом и никаких замечаний не принимает.',
        'Dzejson has chosen leopard-print bedding and will hear no comments.',
      ],
      [
        'Powiesiłam *pościel* na balkonie i od razu zaczęło padać.',
        'Я вывесила бельё на балкон, и тут же пошёл дождь.',
        'I hung the bedding out on the balcony and it started raining at once.',
      ],
    ],
    [
      ['*pościel* z bawełny', 'хлопковое бельё', 'cotton bedding'],
      ['zdjąć *pościel*', 'снять бельё с постели', 'to strip the bed'],
    ],
    [
      'Pościel – не «постель», а постельное бельё, слово женского рода. «Лечь в постель» – położyć się do łóżka.',
      'Pościel is the linen, not the bed itself. To go to bed is pójść do łóżka.',
    ]
  ),
  dywan: page(
    [
      'Duży kawałek grubej tkaniny, który kładzie się na podłodze.',
      'Большой кусок плотной ткани, который стелют на пол.',
      'A large piece of thick fabric you lay on the floor.',
    ],
    [
      ['puszysty *dywan*', 'пушистый ковёр', 'a fluffy rug'],
      ['odkurzyć *dywan*', 'пропылесосить ковёр', 'to vacuum the carpet'],
      ['siedzieć na *dywanie*', 'сидеть на ковре', 'to sit on the rug'],
      ['rogi *dywanu*', 'углы ковра', 'the corners of the rug'],
      ['trzepak do *dywanów*', 'стойка для выбивания ковров', 'a frame for beating carpets'],
    ],
    [
      [
        'Zwiń *dywan*, zanim zaczniemy malować.',
        'Сверни ковёр, пока мы не начали красить.',
        'Roll up the carpet before we start painting.',
      ],
      [
        'Profesor potknął się o *dywan* we własnym gabinecie i zapytał, od kiedy on tu jest.',
        'Профессор споткнулся о ковёр в собственном кабинете и спросил, давно ли он тут лежит.',
        'The professor tripped over the rug in his own study and asked how long it had been there.',
      ],
      [
        'Dzieci bawią się na *dywanie* w sklep, a płacić trzeba klockami.',
        'Дети играют на ковре в магазин, и платить надо кубиками.',
        'The children are playing shop on the rug, and you pay in building blocks.',
      ],
    ],
    [
      ['wyprać *dywan*', 'постирать ковёр', 'to wash a carpet'],
      ['zamiatać coś pod *dywan*', 'замалчивать проблему', 'to sweep something under the carpet'],
    ],
    [
      'Dywan – это ковёр. Русский диван по-польски kanapa или sofa.',
      'A dywan is a carpet. A divan or sofa is a kanapa.',
    ]
  ),
  lustro: page(
    [
      'Gładka tafla, w której widać siebie.',
      'Гладкое стекло, в котором видно себя.',
      'A smooth pane of glass you can see yourself in.',
    ],
    [
      ['duże *lustro*', 'большое зеркало', 'a large mirror'],
      ['przejrzeć się w *lustrze*', 'посмотреться в зеркало', 'to look at yourself in the mirror'],
      ['stać przed *lustrem*', 'стоять перед зеркалом', 'to stand in front of the mirror'],
      ['wytrzeć *lustra* w łazience', 'протереть зеркала в ванной', 'to wipe the bathroom mirrors'],
      ['sala pełna *luster*', 'зал, полный зеркал', 'a hall full of mirrors'],
    ],
    [
      [
        'Po gorącej kąpieli *lustro* zaparowało i nic w nim nie widać.',
        'После горячей ванны зеркало запотело, и в нём ничего не видно.',
        'After a hot bath the mirror has steamed up and you can’t see a thing in it.',
      ],
      [
        'Dzejson mija każde *lustro* bardzo powoli.',
        'Джейсон проходит мимо любого зеркала очень медленно.',
        'Dzejson walks past every mirror very slowly.',
      ],
      [
        'Czy to *lustro* można powiesić w poziomie?',
        'Это зеркало можно повесить горизонтально?',
        'Can this mirror be hung sideways?',
      ],
    ],
    [
      ['*lustro* w ramie', 'зеркало в раме', 'a framed mirror'],
      [
        'przymierzać przed *lustrem*',
        'примерять перед зеркалом',
        'to try things on in front of a mirror',
      ],
    ],
    [
      'Lustro – это зеркало. Русская люстра – żyrandol.',
      'A lustro is a mirror. A chandelier is a żyrandol.',
    ]
  ),
  parapet: page(
    [
      'Płaska półka pod oknem, ulubione miejsce doniczek.',
      'Плоская полка под окном, любимое место цветочных горшков.',
      'The flat ledge under a window, a favourite spot for flowerpots.',
    ],
    [
      ['szeroki *parapet*', 'широкий подоконник', 'a wide windowsill'],
      ['brzeg *parapetu*', 'край подоконника', 'the edge of the sill'],
      [
        'położyć klucze na *parapecie*',
        'положить ключи на подоконник',
        'to put the keys on the windowsill',
      ],
      ['wytrzeć *parapety*', 'протереть подоконники', 'to wipe the windowsills'],
      [
        'gołębie pod moimi *parapetami*',
        'голуби под моими подоконниками',
        'pigeons under my windowsills',
      ],
    ],
    [
      [
        'Deszcz tak bębni o *parapet*, że nie słychać telewizora.',
        'Дождь так барабанит по подоконнику, что телевизора не слышно.',
        'The rain is drumming on the sill so hard you can’t hear the TV.',
      ],
      [
        'Nie stawiaj świeczki na *parapecie* pod firanką.',
        'Не ставь свечу на подоконник под тюлем.',
        'Don’t put a candle on the windowsill under the net curtain.',
      ],
      [
        'Profesor zostawił herbatę na *parapecie* we wtorek i teraz prowadzi nad nią badania.',
        'Профессор оставил чай на подоконнике во вторник и теперь ведёт над ним исследования.',
        'The professor left his tea on the windowsill on Tuesday and is now doing research on it.',
      ],
    ],
    [
      ['*parapet* okienny', 'подоконник', 'a window ledge'],
      ['siedzieć na *parapecie*', 'сидеть на подоконнике', 'to sit on the windowsill'],
    ],
    [
      'Parapet – это подоконник. Русский парапет на набережной или мосту – murek или balustrada.',
      'A parapet in Polish is a windowsill. A parapet on a bridge or wall is a balustrada or murek.',
    ]
  ),
  podłoga: page(
    ['To, po czym się chodzi w domu.', 'То, по чему ходят дома.', 'What you walk on indoors.'],
    [
      ['drewniana *podłoga*', 'деревянный пол', 'a wooden floor'],
      ['umyć *podłogę*', 'вымыть пол', 'to wash the floor'],
      ['usiąść na *podłodze*', 'сесть на пол', 'to sit down on the floor'],
      ['sprzątanie *podłóg*', 'уборка полов', 'cleaning the floors'],
      ['deski pod *podłogą*', 'доски под полом', 'boards under the floor'],
    ],
    [
      [
        'Uwaga, *podłoga* jest jeszcze mokra!',
        'Осторожно, пол ещё мокрый!',
        'Careful, the floor’s still wet!',
      ],
      [
        'Na studiach jedliśmy na *podłodze*, bo stół przyjechał dopiero po dyplomie.',
        'В студенчестве мы ели на полу, потому что стол привезли уже после диплома.',
        'As students we ate on the floor, because the table arrived only after graduation.',
      ],
      [
        'Teodor ułożył *podłogę* tak równo, że kulka nie chce się po niej toczyć.',
        'Теодор уложил пол так ровно, что шарик по нему катиться отказывается.',
        'Teodor laid the floor so level that a marble refuses to roll on it.',
      ],
    ],
    [
      ['ogrzewanie w *podłodze*', 'тёплый пол', 'underfloor heating'],
      ['zamiatać *podłogę*', 'подметать пол', 'to sweep the floor'],
    ]
  ),
  ściana: page(
    [
      'Pionowa część domu, która dzieli pokoje i trzyma dach.',
      'Вертикальная часть дома, которая разделяет комнаты и держит крышу.',
      'An upright part of a building that divides the rooms and holds up the roof.',
    ],
    [
      ['biała *ściana*', 'белая стена', 'a white wall'],
      ['oprzeć się o *ścianę*', 'прислониться к стене', 'to lean against the wall'],
      ['słuchać przez *ścianę*', 'слушать через стену', 'to listen through the wall'],
      ['w czterech *ścianach*', 'в четырёх стенах', 'within four walls'],
      ['kolor *ścian*', 'цвет стен', 'the colour of the walls'],
    ],
    [
      [
        '*Ściany* w tym bloku są takie cienkie, że słyszę, jak ktoś obiera jajko.',
        'Стены в этом доме такие тонкие, что слышно, как кто-то чистит яйцо.',
        'The walls in this block are so thin that I can hear somebody peeling an egg.',
      ],
      [
        'Zegar zawieś na tej *ścianie*, naprzeciwko drzwi.',
        'Часы повесь на эту стену, напротив двери.',
        'Hang the clock on this wall, opposite the door.',
      ],
      [
        'Trzeba pomalować *ścianę*, zanim wniesiemy szafę.',
        'Надо покрасить стену, пока мы не внесли шкаф.',
        'The wall needs painting before we bring the wardrobe in.',
      ],
    ],
    [
      ['pomalować *ściany*', 'покрасить стены', 'to paint the walls'],
      ['mówić do *ściany*', 'говорить как со стеной', 'to talk to a brick wall'],
    ],
    [
      'Стена дома или комнаты – ściana, а отдельно стоящая, вокруг сада или города, – mur.',
      'A wall of a room or house is a ściana; a free-standing wall round a garden or town is a mur.',
    ]
  ),
  dach: page(
    [
      'Górna część domu, która chroni przed deszczem i śniegiem.',
      'Верх дома, который защищает от дождя и снега.',
      'The top of a house that keeps out rain and snow.',
    ],
    [
      ['czerwony *dach*', 'красная крыша', 'a red roof'],
      ['naprawa *dachu*', 'ремонт крыши', 'roof repairs'],
      ['taras na *dachu*', 'терраса на крыше', 'a roof terrace'],
      ['ptaki na *dachach*', 'птицы на крышах', 'birds on the roofs'],
      ['pokój pod *dachem*', 'комната под крышей', 'a room under the roof'],
      ['mieć *dach* nad głową', 'иметь крышу над головой', 'to have a roof over your head'],
    ],
    [
      [
        'Śnieg zsunął się z *dachu* prosto na świeżo umyty samochód.',
        'Снег съехал с крыши прямо на только что вымытую машину.',
        'The snow slid off the roof straight onto a freshly washed car.',
      ],
      [
        'Czy ten *dach* był ostatnio remontowany?',
        'Эту крышу давно ремонтировали?',
        'Has this roof been repaired recently?',
      ],
      [
        'Bociana śpiewała na *dachu* i cała ulica nagle wyszła na balkony.',
        'Бочана запела на крыше, и вся улица вдруг высыпала на балконы.',
        'Bociana sang on the roof, and the whole street suddenly came out onto their balconies.',
      ],
    ],
    [
      ['*dach* przecieka', 'крыша течёт', 'the roof is leaking'],
      ['pod jednym *dachem*', 'под одной крышей', 'under one roof'],
    ]
  ),
  sypialnia: page(
    [
      'Pokój, w którym stoi łóżko i w którym się śpi.',
      'Комната с кроватью, где спят.',
      'The room with the bed in it, where you sleep.',
    ],
    [
      ['mała *sypialnia*', 'маленькая спальня', 'a small bedroom'],
      ['urządzić *sypialnię*', 'обставить спальню', 'to furnish a bedroom'],
      ['okno w *sypialni*', 'окно в спальне', 'the bedroom window'],
      ['mieszkanie z dwiema *sypialniami*', 'квартира с двумя спальнями', 'a two-bedroom flat'],
    ],
    [
      [
        '*Sypialnia* wychodzi na podwórko, więc jest w niej cicho.',
        'Спальня выходит во двор, так что там тихо.',
        'The bedroom looks onto the courtyard, so it’s quiet.',
      ],
      [
        'Przed snem dobrze jest wywietrzyć *sypialnię*.',
        'Перед сном полезно проветрить спальню.',
        'It’s a good idea to air the bedroom before going to sleep.',
      ],
      [
        'Pan Rudek zamknął się w *sypialni* i powiesił na drzwiach kartkę „Nie ma mnie”.',
        'Рудек закрылся в спальне и повесил на дверь записку «Меня нет».',
        'Rudek shut himself in the bedroom and put a note on the door saying “I’m not in”.',
      ],
    ],
    [
      ['meble do *sypialni*', 'мебель для спальни', 'bedroom furniture'],
      ['wietrzyć *sypialnię*', 'проветривать спальню', 'to air the bedroom'],
    ]
  ),
  pralka: page(
    [
      'Maszyna, która pierze za nas ubrania.',
      'Машина, которая стирает за нас одежду.',
      'A machine that washes our clothes for us.',
    ],
    [
      ['nowa *pralka*', 'новая стиральная машина', 'a new washing machine'],
      ['włączyć *pralkę*', 'включить стиралку', 'to switch the washing machine on'],
      ['bęben w *pralce*', 'барабан в стиральной машине', 'the drum of a washing machine'],
      ['sklep z *pralkami*', 'магазин стиральных машин', 'a shop selling washing machines'],
    ],
    [
      [
        '*Pralka* skacze przy wirowaniu i powoli wychodzi z łazienki.',
        'При отжиме стиралка прыгает и постепенно выходит из ванной.',
        'The washing machine hops during the spin and is slowly leaving the bathroom.',
      ],
      [
        'Czy w mieszkaniu jest *pralka*, czy trzeba chodzić do pralni?',
        'В квартире есть стиральная машина или придётся ходить в прачечную?',
        'Is there a washing machine in the flat, or do I have to go to a launderette?',
      ],
      [
        'Teodor ma na *pralce* tabelkę z temperaturami, zalaminowaną.',
        'У Теодора на стиральной машине заламинированная таблица температур.',
        'Teodor has a laminated chart of temperatures on his washing machine.',
      ],
    ],
    [
      ['nastawić *pralkę*', 'запустить стирку', 'to put a wash on'],
      ['*pralka* z suszarką', 'стиральная машина с сушкой', 'a washer-dryer'],
    ]
  ),
  zmywarka: page(
    [
      'Maszyna, która myje naczynia.',
      'Машина, которая моет посуду.',
      'A machine that washes the dishes.',
    ],
    [
      ['cicha *zmywarka*', 'тихая посудомойка', 'a quiet dishwasher'],
      [
        'włożyć kubek do *zmywarki*',
        'поставить кружку в посудомойку',
        'to put a mug in the dishwasher',
      ],
      [
        'naczynia w *zmywarce* są czyste',
        'посуда в посудомойке чистая',
        'the dishes in the dishwasher are clean',
      ],
      ['tabletki do *zmywarek*', 'таблетки для посудомоечных машин', 'dishwasher tablets'],
    ],
    [
      [
        'Kto rozładuje *zmywarkę*? Bo ja ładowałam.',
        'Кто разгрузит посудомойку? Загружала-то я.',
        'Who’s going to empty the dishwasher? I’m the one who filled it.',
      ],
      [
        '*Zmywarka* skończyła w środku nocy i zapiszczała, żeby wszyscy wiedzieli.',
        'Посудомойка закончила посреди ночи и запищала, чтобы все об этом знали.',
        'The dishwasher finished in the middle of the night and beeped so that everyone would know.',
      ],
      [
        'Tego kubka nie wkładaj do *zmywarki*, bo zejdzie z niego obrazek.',
        'Эту кружку не ставь в посудомойку, а то рисунок сойдёт.',
        'Don’t put this mug in the dishwasher, or the picture will come off.',
      ],
    ],
    [
      ['rozładować *zmywarkę*', 'разгрузить посудомойку', 'to empty the dishwasher'],
      ['można myć w *zmywarce*', 'можно мыть в посудомойке', 'dishwasher-safe'],
    ]
  ),
  piekarnik: page(
    [
      'Gorąca szafka w kuchni, w której się piecze.',
      'Горячий шкаф на кухне, в котором пекут.',
      'The hot box in the kitchen where you bake and roast.',
    ],
    [
      ['nagrzany *piekarnik*', 'разогретая духовка', 'a preheated oven'],
      [
        'wyjąć blachę z *piekarnika*',
        'вынуть противень из духовки',
        'to take a tray out of the oven',
      ],
      ['wstawić coś do *piekarnika*', 'поставить что-то в духовку', 'to put something in the oven'],
      ['szyba w *piekarniku*', 'стекло в дверце духовки', 'the glass in the oven door'],
      ['kuchnia gazowa z *piekarnikiem*', 'газовая плита с духовкой', 'a gas cooker with an oven'],
    ],
    [
      [
        'Nagrzej *piekarnik* do dwustu stopni.',
        'Разогрей духовку до двухсот градусов.',
        'Heat the oven to two hundred degrees.',
      ],
      [
        'W nowym mieszkaniu trzymam w *piekarniku* buty, bo i tak nie gotuję.',
        'В новой квартире я держу в духовке обувь: всё равно не готовлю.',
        'In my new flat I keep shoes in the oven, since I don’t cook anyway.',
      ],
      [
        'Czy ten *piekarnik* ma termoobieg?',
        'В этой духовке есть конвекция?',
        'Does this oven have a fan setting?',
      ],
    ],
    [
      ['nagrzać *piekarnik*', 'разогреть духовку', 'to preheat the oven'],
      ['*piekarnik* z termoobiegiem', 'духовка с конвекцией', 'a fan oven'],
    ],
    [
      'Piekarnik – это духовка, а пекарня – piekarnia.',
      'A piekarnik is an oven; a piekarnia is a bakery.',
    ]
  ),
  gniazdko: page(
    [
      'Miejsce w ścianie, do którego wkłada się wtyczkę, żeby był prąd.',
      'Место в стене, куда вставляют вилку, чтобы пошёл ток.',
      'The place in the wall where you push a plug in to get electricity.',
    ],
    [
      ['wolne *gniazdko*', 'свободная розетка', 'a free socket'],
      ['nie ma tu *gniazdka*', 'здесь нет розетки', 'there’s no socket here'],
      ['ładowarka w *gniazdku*', 'зарядка в розетке', 'a charger in the socket'],
      [
        'listwa z pięcioma *gniazdkami*',
        'удлинитель на пять розеток',
        'a power strip with five sockets',
      ],
    ],
    [
      [
        'Czy w tym przedziale jest *gniazdko*?',
        'В этом купе есть розетка?',
        'Is there a socket in this compartment?',
      ],
      [
        'Nie dotykaj *gniazdka* mokrymi rękami.',
        'Не трогай розетку мокрыми руками.',
        'Don’t touch the socket with wet hands.',
      ],
      [
        'Profesor przez godzinę dziwił się, że czajnik nie działa, a wtyczka leżała obok *gniazdka*.',
        'Профессор целый час удивлялся, что чайник не работает, а вилка лежала рядом с розеткой.',
        'The professor spent an hour wondering why the kettle didn’t work, while the plug lay next to the socket.',
      ],
    ],
    [
      ['włożyć wtyczkę do *gniazdka*', 'вставить вилку в розетку', 'to put a plug in the socket'],
      ['wyjąć z *gniazdka*', 'выдернуть из розетки', 'to unplug'],
    ]
  ),
  klamka: page(
    [
      'Uchwyt przy drzwiach, który się naciska, żeby je otworzyć.',
      'Ручка на двери, на которую нажимают, чтобы открыть.',
      'The handle you press down to open a door.',
    ],
    [
      ['mosiężna *klamka*', 'латунная ручка', 'a brass handle'],
      ['nacisnąć *klamkę*', 'нажать на ручку', 'to press the handle'],
      ['kurtka na *klamce*', 'куртка на дверной ручке', 'a jacket on the door handle'],
      ['wymiana *klamek*', 'замена дверных ручек', 'replacing the handles'],
    ],
    [
      [
        '*Klamka* w drzwiach balkonowych się rusza i trzeba ją dokręcić.',
        'Ручка на балконной двери болтается, надо её подкрутить.',
        'The handle on the balcony door is loose and needs tightening.',
      ],
      [
        'Ktoś powiesił na naszej *klamce* torbę z jabłkami i nie zostawił kartki.',
        'Кто-то повесил нам на дверь пакет яблок и не оставил записки.',
        'Somebody hung a bag of apples on our door handle and left no note.',
      ],
      [
        'Karolina już trzyma rękę na *klamce*, ale ma jeszcze jedną wiadomość.',
        'Каролина уже взялась за дверную ручку, но у неё есть ещё одна новость.',
        'Karolina already has her hand on the door handle, but she has one more piece of news.',
      ],
    ],
    [
      ['*klamka* zapadła', 'решение принято, назад пути нет', 'the die is cast'],
      ['chwycić za *klamkę*', 'взяться за ручку', 'to take hold of the handle'],
    ]
  ),
  wieszak: page(
    [
      'Rzecz, na której wiesza się ubrania: w szafie albo na ścianie.',
      'То, на что вешают одежду: в шкафу или на стене.',
      'Something to hang clothes on, in a wardrobe or on the wall.',
    ],
    [
      ['drewniany *wieszak*', 'деревянная вешалка', 'a wooden hanger'],
      ['zdjąć sukienkę z *wieszaka*', 'снять платье с вешалки', 'to take a dress off the hanger'],
      ['koszula na *wieszaku*', 'рубашка на вешалке', 'a shirt on a hanger'],
      ['brakuje mi *wieszaków*', 'мне не хватает вешалок', 'I’m short of hangers'],
    ],
    [
      [
        'Czy mogę dostać *wieszak* na płaszcz?',
        'Можно мне вешалку для пальто?',
        'Could I have a hanger for my coat?',
      ],
      [
        'W hotelowej szafie były trzy *wieszaki* i żaden nie dał się wyjąć.',
        'В гостиничном шкафу было три вешалки, и ни одну нельзя было снять.',
        'There were three hangers in the hotel wardrobe, and none of them would come off.',
      ],
      [
        'W nocy *wieszak* z płaszczem wygląda jak wysoki pan, który czeka na odpowiedź.',
        'Ночью вешалка с пальто похожа на высокого мужчину, который ждёт ответа.',
        'At night the coat stand looks like a tall man waiting for an answer.',
      ],
    ],
    [
      ['*wieszak* na ręczniki', 'вешалка для полотенец', 'a towel rail'],
      ['powiesić na *wieszaku*', 'повесить на вешалку', 'to hang on a hanger'],
    ]
  ),
  próg: page(
    [
      'Niska listwa na podłodze pod drzwiami.',
      'Невысокая планка на полу под дверью.',
      'The low strip across the floor under a door.',
    ],
    [
      ['wysoki *próg*', 'высокий порог', 'a high threshold'],
      ['nie przekroczę tego *progu*', 'ноги моей здесь не будет', 'I won’t set foot in there'],
      ['stanąć w *progu*', 'остановиться на пороге', 'to stand in the doorway'],
      ['wycieraczka przed *progiem*', 'коврик перед порогом', 'a mat in front of the doorstep'],
      ['za wysokie *progi* na nasze nogi', 'не по Сеньке шапка', 'way out of our league'],
    ],
    [
      [
        'Mama stała w *progu* i jeszcze pięć minut mówiła mi, żebym założyła czapkę.',
        'Мама стояла на пороге и ещё пять минут уговаривала меня надеть шапку.',
        'Mum stood in the doorway and spent another five minutes telling me to wear a hat.',
      ],
      [
        'Przenieśli lodówkę przez *próg* dopiero za trzecim razem.',
        'Холодильник перенесли через порог только с третьей попытки.',
        'They got the fridge over the threshold only at the third attempt.',
      ],
      [
        'Od *progu* czuć było, że ktoś smaży cebulę.',
        'Уже с порога было понятно, что кто-то жарит лук.',
        'You could tell from the doorstep that somebody was frying onions.',
      ],
    ],
    [
      ['od samego *progu*', 'с самого порога', 'from the moment you walk in'],
      ['*próg* zwalniający', '«лежачий полицейский»', 'a speed bump'],
    ]
  ),
  ręcznik: page(
    [
      'Kawałek miękkiej tkaniny do wycierania się.',
      'Кусок мягкой ткани, чтобы вытираться.',
      'A piece of soft cloth for drying yourself.',
    ],
    [
      ['suchy *ręcznik*', 'сухое полотенце', 'a dry towel'],
      ['nie zapomnij *ręcznika*', 'не забудь полотенце', 'don’t forget a towel'],
      ['wytrzeć się *ręcznikiem*', 'вытереться полотенцем', 'to dry yourself with a towel'],
      ['stos *ręczników*', 'стопка полотенец', 'a pile of towels'],
    ],
    [
      [
        'Gdzie mogę znaleźć czysty *ręcznik*?',
        'Где мне найти чистое полотенце?',
        'Where can I find a clean towel?',
      ],
      [
        'Na siłowni trzeba mieć *ręcznik* i zmienne buty.',
        'В спортзал нужно брать полотенце и сменную обувь.',
        'At the gym you need a towel and a change of shoes.',
      ],
      [
        'Dzejson zajął leżak o szóstej, kładąc na nim *ręcznik*, i poszedł spać.',
        'Джейсон в шесть утра занял шезлонг, бросив на него полотенце, и пошёл спать.',
        'Dzejson claimed a sunbed at six by putting his towel on it, then went back to bed.',
      ],
    ],
    [
      ['*ręcznik* kąpielowy', 'банное полотенце', 'a bath towel'],
      ['*ręcznik* papierowy', 'бумажное полотенце', 'a paper towel'],
    ],
    [
      'Ręcznik – это полотенце. Русский «ручник» в машине – hamulec ręczny.',
      'A ręcznik is a towel. A car’s handbrake is the hamulec ręczny.',
    ]
  ),
};
