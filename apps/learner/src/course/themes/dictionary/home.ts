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
  łyżka: page(
    [
      'Jesz nią zupę, a w przepisach mierzysz nią mąkę, olej i cukier.',
      'Ею едят суп, а в рецептах отмеряют муку, масло и сахар.',
      'You eat soup with it, and in recipes you measure flour, oil and sugar with it.',
    ],
    [
      ['jeść zupę *łyżką*', 'есть суп ложкой', 'to eat soup with a spoon'],
      ['dwie *łyżki* oliwy', 'две ложки оливкового масла', 'two tablespoons of olive oil'],
      ['pięć *łyżek* mąki', 'пять ложек муки', 'five tablespoons of flour'],
      ['drewniana *łyżka*', 'деревянная ложка', 'a wooden spoon'],
    ],
    [
      [
        'Dodaj trzy *łyżki* cukru i dokładnie wymieszaj.',
        'Добавь три ложки сахара и хорошо перемешай.',
        'Add three tablespoons of sugar and mix well.',
      ],
      [
        'Kelner przyniósł zupę, ale zapomniał o *łyżce*.',
        'Официант принёс суп, но забыл про ложку.',
        'The waiter brought the soup but forgot the spoon.',
      ],
      [
        'Synek macha *łyżką* jak dyrygent, więc połowa kaszki gra już na ścianie.',
        'Сынок машет ложкой, как дирижёр, так что половина каши уже играет на стене.',
        'My little boy waves his spoon like a conductor, so half his porridge is already playing on the wall.',
      ],
    ],
    [
      ['*łyżka* stołowa', 'столовая ложка', 'a tablespoon'],
      ['*łyżka* do butów', 'рожок для обуви', 'a shoehorn'],
    ],
    [
      'Чайная ложка – łyżeczka. В рецепте łyżka без пояснений – столовая.',
      'The small one for tea is łyżeczka. In a recipe łyżka on its own means a tablespoon.',
    ]
  ),
  widelec: page(
    [
      'Ma trzy albo cztery zęby i leży po lewej stronie talerza.',
      'У неё три или четыре зубца, а лежит она слева от тарелки.',
      'It has three or four prongs and lies to the left of the plate.',
    ],
    [
      ['podać *widelec*', 'подать вилку', 'to pass a fork'],
      ['jeść *widelcem*', 'есть вилкой', 'to eat with a fork'],
      ['brakuje jednego *widelca*', 'не хватает одной вилки', 'there’s one fork missing'],
      ['noże i *widelce*', 'ножи и вилки', 'knives and forks'],
    ],
    [
      [
        'Przepraszam, spadł mi *widelec*, mogę prosić o drugi?',
        'Простите, у меня упала вилка, можно другую?',
        'Excuse me, I’ve dropped my fork, could I have another one?',
      ],
      [
        'Rozgnieć banana *widelcem* i dodaj do owsianki.',
        'Разомни банан вилкой и добавь в овсянку.',
        'Mash the banana with a fork and add it to your porridge.',
      ],
      [
        'Kotlet był tak twardy, że zgiął się na nim *widelec*.',
        'Котлета была такая жёсткая, что об неё погнулась вилка.',
        'The cutlet was so tough that it bent my fork.',
      ],
    ],
    [
      ['nóż i *widelec*', 'нож и вилка', 'a knife and fork'],
      ['nabić na *widelec*', 'наколоть на вилку', 'to spear with a fork'],
    ],
    [
      'Электрическая вилка – wtyczka, а садовые вилы – widły.',
      'A garden fork is widły, and a fork in the road is rozwidlenie.',
    ]
  ),
  szklanka: page(
    [
      'Wysoka, ze szkła i bez ucha. Do wody, soku albo herbaty. W przepisach to też miara.',
      'Высокий, из стекла и без ручки. Для воды, сока или чая. В рецептах это ещё и мера.',
      'Tall, made of glass, with no handle. For water, juice or tea. In recipes it’s a measure too.',
    ],
    [
      ['*szklanka* soku', 'стакан сока', 'a glass of juice'],
      ['wypić *szklankę* mleka', 'выпить стакан молока', 'to drink a glass of milk'],
      ['pić ze *szklanki*', 'пить из стакана', 'to drink from a glass'],
      ['herbata w *szklance*', 'чай в стакане', 'tea in a glass'],
      ['sześć *szklanek*', 'шесть стаканов', 'six glasses'],
    ],
    [
      [
        'Czy mogę prosić o *szklankę* wody z kranu?',
        'Можно мне стакан воды из-под крана?',
        'Could I have a glass of tap water, please?',
      ],
      [
        'Na to ciasto potrzebne są dwie *szklanki* mąki.',
        'Для этого теста нужны два стакана муки.',
        'You need two cups of flour for this dough.',
      ],
      [
        'Na drogach jest *szklanka*, kurier wjechał na podwórko bokiem.',
        'На дорогах каток, курьер въехал во двор боком.',
        'The roads are like glass, the courier came into the yard sideways.',
      ],
    ],
    [
      ['pół *szklanki* cukru', 'полстакана сахара', 'half a cup of sugar'],
      ['burza w *szklance* wody', 'буря в стакане воды', 'a storm in a teacup'],
    ],
    [
      'Szklanka – только из стекла, а бумажный стаканчик – kubek. В разговоре szklanka – ещё и гололёд.',
      'It’s always made of glass: a paper cup is kubek. In spoken Polish szklanka is also ice on the road.',
    ]
  ),
  kubek: page(
    [
      'Duży, z uchem i bez spodka. Do herbaty, kakao i grzania rąk.',
      'Большая, с ручкой и без блюдца. Для чая, какао и согревания рук.',
      'Big, with a handle and no saucer. For tea, cocoa and warming your hands.',
    ],
    [
      ['mój ulubiony *kubek*', 'моя любимая кружка', 'my favourite mug'],
      ['pić z *kubka*', 'пить из кружки', 'to drink from a mug'],
      ['kawa w papierowym *kubku*', 'кофе в бумажном стаканчике', 'coffee in a paper cup'],
      ['półka z *kubkami*', 'полка с кружками', 'a shelf of mugs'],
    ],
    [
      [
        'Zostaw *kubek* w zlewie, zaraz go umyję.',
        'Оставь кружку в раковине, я сейчас помою.',
        'Leave the mug in the sink, I’ll wash it in a minute.',
      ],
      [
        'Kawa we własnym *kubku* kosztuje tu o złotówkę mniej.',
        'Кофе в свою кружку здесь стоит на злотый дешевле.',
        'Coffee in your own mug is a zloty cheaper here.',
      ],
      [
        'Teodor podpisał wszystkie *kubki* w kuchni, nawet te jednorazowe.',
        'Теодор подписал все кружки на кухне, даже одноразовые стаканчики.',
        'Teodor has put names on all the mugs in the kitchen, even the disposable cups.',
      ],
    ],
    [
      ['*kubek* herbaty', 'кружка чая', 'a mug of tea'],
      ['*kubek* termiczny', 'термокружка', 'a travel mug'],
    ],
    [
      'Не кубок и не кубик: спортивный кубок – puchar, кубик – kostka.',
      'A mug with a handle is kubek, a cup with a saucer is filiżanka, and a cup you win is puchar.',
    ]
  ),
  korkociąg: page(
    [
      'Metalowa spirala z rączką. Wkręcasz ją w korek i ciągniesz.',
      'Металлическая спираль с ручкой: вкручиваешь в пробку и тянешь.',
      'A metal spiral with a handle: you screw it into the cork and pull.',
    ],
    [
      ['szukać *korkociągu*', 'искать штопор', 'to look for the corkscrew'],
      ['otworzyć wino *korkociągiem*', 'открыть вино штопором', 'to open wine with a corkscrew'],
      [
        'wkręcić *korkociąg* w korek',
        'вкрутить штопор в пробку',
        'to screw the corkscrew into the cork',
      ],
      ['szuflada pełna *korkociągów*', 'ящик, полный штопоров', 'a drawer full of corkscrews'],
    ],
    [
      [
        'Masz w domu *korkociąg*? Przyniosłem wino do kolacji.',
        'У тебя дома есть штопор? Я принёс вино к ужину.',
        'Have you got a corkscrew at home? I’ve brought some wine for dinner.',
      ],
      [
        'W domku na wakacje były cztery *korkociągi* i ani jednego noża do chleba.',
        'В домике, который мы сняли на отпуск, было четыре штопора и ни одного хлебного ножа.',
        'In our holiday cottage there were four corkscrews and not a single bread knife.',
      ],
      [
        'Ta butelka ma zakrętkę, *korkociąg* nie będzie potrzebny.',
        'На этой бутылке винтовая крышка, штопор не понадобится.',
        'This bottle has a screw cap, we won’t need the corkscrew.',
      ],
    ],
    [
      ['*korkociąg* do wina', 'штопор для вина', 'a wine corkscrew'],
      ['otworzyć bez *korkociągu*', 'открыть без штопора', 'to open without a corkscrew'],
    ],
    [
      'Слово подсказывает себя само: korek – «пробка», ciągnąć – «тянуть».',
      'The word explains itself: korek is a cork and ciągnąć is to pull.',
    ]
  ),
  otwieracz: page(
    [
      'Małe narzędzie kuchenne: zdejmuje kapsel z butelki albo otwiera puszkę.',
      'Маленькая кухонная вещь: снимает крышку с бутылки или открывает банку.',
      'A small kitchen tool that takes the cap off a bottle or opens a tin.',
    ],
    [
      ['*otwieracz* do butelek', 'открывашка для бутылок', 'a bottle opener'],
      [
        'otworzyć puszkę *otwieraczem*',
        'открыть банку открывашкой',
        'to open a tin with a tin opener',
      ],
      ['nie mam *otwieracza*', 'у меня нет открывашки', 'I haven’t got an opener'],
      ['elektryczne *otwieracze*', 'электрические открывашки', 'electric openers'],
    ],
    [
      [
        'Czy w tym mieszkaniu jest *otwieracz* do konserw?',
        'В этой квартире есть консервный нож?',
        'Is there a tin opener in this flat?',
      ],
      [
        'Bez *otwieracza* ta puszka jest tylko ładną ozdobą.',
        'Без открывашки эта банка – всего лишь красивое украшение.',
        'Without an opener this tin is just a pretty ornament.',
      ],
      [
        'Mam *otwieracz* przy kluczach, więc na każdym grillu jestem ważną osobą.',
        'У меня открывашка на связке ключей, поэтому на любых шашлыках я важная персона.',
        'I keep a bottle opener on my key ring, so I’m an important person at every barbecue.',
      ],
    ],
    [
      ['*otwieracz* do konserw', 'консервный нож', 'a tin opener'],
      ['*otwieracz* do piwa', 'открывашка для пива', 'a bottle opener for beer'],
    ],
    [
      'Для чего открывашка, говорят с do: otwieracz do butelek, do puszek. А для винной пробки нужен korkociąg.',
      'What it opens comes after do: otwieracz do butelek, do puszek. A wine cork needs a korkociąg.',
    ]
  ),
  materac: page(
    [
      'Gruby i miękki, leży na łóżku pod prześcieradłem. Może być też dmuchany.',
      'Толстый и мягкий, лежит на кровати под простынёй. Бывает и надувной.',
      'Thick and soft, it lies on the bed under the sheet. There are inflatable ones too.',
    ],
    [
      ['twardy *materac*', 'жёсткий матрас', 'a firm mattress'],
      ['spać na *materacu*', 'спать на матрасе', 'to sleep on a mattress'],
      ['łóżko z *materacem*', 'кровать с матрасом', 'a bed with a mattress'],
      ['wybór *materaca*', 'выбор матраса', 'choosing a mattress'],
    ],
    [
      [
        'Szukam *materaca* o wymiarach sto sześćdziesiąt na dwieście.',
        'Я ищу матрас размером сто шестьдесят на двести.',
        'I’m looking for a mattress, a hundred and sixty by two hundred.',
      ],
      [
        'Wujek położył się wieczorem na dmuchanym *materacu*, a obudził się na podłodze.',
        'Дядя вечером лёг на надувной матрас, а проснулся на полу.',
        'In the evening my uncle lay down on an airbed, and he woke up on the floor.',
      ],
      [
        'Co kilka miesięcy warto odwrócić *materac* na drugą stronę.',
        'Раз в несколько месяцев матрас стоит переворачивать.',
        'It’s a good idea to turn the mattress over every few months.',
      ],
    ],
    [
      ['dmuchany *materac*', 'надувной матрас', 'an airbed'],
      ['wygodny *materac*', 'удобный матрас', 'a comfortable mattress'],
    ],
    [
      'В конце не «с», а «ц»: materac, без materaca, na materacu.',
      'It ends in c, pronounced ts: materac, bez materaca, na materacu.',
    ]
  ),
  prześcieradło: page(
    [
      'Duży kawałek materiału na materac. Na nim się śpi, a przykrywa się kołdrą.',
      'Большой кусок ткани поверх матраса. На ней спят, а укрываются одеялом.',
      'The big piece of cloth over the mattress. You sleep on it, with the duvet on top of you.',
    ],
    [
      ['zmienić *prześcieradło*', 'сменить простыню', 'to change the sheet'],
      ['kilka *prześcieradeł*', 'несколько простыней', 'a few sheets'],
      ['spać na świeżym *prześcieradle*', 'спать на свежей простыне', 'to sleep on a fresh sheet'],
      [
        'przykryć kanapę *prześcieradłem*',
        'накрыть диван простынёй',
        'to cover the sofa with a sheet',
      ],
    ],
    [
      [
        'Potrzebne mi jest *prześcieradło* na łóżko dziewięćdziesiąt na dwieście.',
        'Мне нужна простыня на кровать девяносто на двести.',
        'I need a sheet for a bed ninety by two hundred.',
      ],
      [
        'Duch w przedpokoju potknął się o własne *prześcieradło* i zaczął chichotać.',
        'Привидение в прихожей споткнулось о собственную простыню и захихикало.',
        'The ghost in the hall tripped over its own sheet and began to giggle.',
      ],
      [
        'W upały śpię pod samym *prześcieradłem*, bez kołdry.',
        'В жару я сплю под одной простынёй, без одеяла.',
        'In hot weather I sleep under just a sheet, without a duvet.',
      ],
    ],
    [
      ['*prześcieradło* z gumką', 'простыня на резинке', 'a fitted sheet'],
      ['czyste *prześcieradło*', 'чистая простыня', 'a clean sheet'],
    ],
    [
      'Пододеяльник – poszwa, наволочка – poszewka, а весь комплект – pościel.',
      'The duvet cover is poszwa, the pillowcase is poszewka, and the whole set is pościel.',
    ]
  ),
  zasłona: page(
    [
      'Gruby materiał po bokach okna. Wieczorem go zaciągasz i nikt nie widzi, co robisz.',
      'Плотная ткань по бокам окна. Вечером её задёргивают, и никто не видит, чем ты занимаешься.',
      'The thick fabric at the sides of a window. Draw it in the evening and nobody can see in.',
    ],
    [
      ['zaciągnąć *zasłony*', 'задёрнуть шторы', 'to draw the curtains'],
      ['pokój bez *zasłon*', 'комната без штор', 'a room without curtains'],
      ['schować się za *zasłoną*', 'спрятаться за шторой', 'to hide behind the curtain'],
      ['odsunąć *zasłonę*', 'отодвинуть штору', 'to pull back the curtain'],
      ['*zasłona* prysznicowa', 'шторка для душа', 'a shower curtain'],
    ],
    [
      [
        'Rozsuń *zasłony*, niech wpadnie trochę słońca.',
        'Раздвинь шторы, пусть станет посветлее.',
        'Open the curtains and let some sun in.',
      ],
      [
        'Pan Rudek zaciąga *zasłony* o trzeciej po południu i ogłasza noc.',
        'Рудек задёргивает шторы в три часа дня и объявляет ночь.',
        'Rudek draws the curtains at three in the afternoon and declares it night.',
      ],
      [
        'Te *zasłony* trzeba skrócić o dziesięć centymetrów, bo leżą na podłodze.',
        'Эти шторы нужно укоротить на десять сантиметров, они лежат на полу.',
        'These curtains need shortening by ten centimetres, they’re lying on the floor.',
      ],
    ],
    [
      ['grube *zasłony*', 'плотные шторы', 'heavy curtains'],
      ['*zasłona* dymna', 'дымовая завеса', 'a smokescreen'],
    ],
    [
      'Плотная – zasłona, тонкая и прозрачная – firanka. А занавес в театре – kurtyna.',
      'The thick one is zasłona and the net one is firanka. The curtain in a theatre is kurtyna.',
    ]
  ),
  firanka: page(
    [
      'Cienki, prawie przezroczysty materiał w oknie. Wpuszcza światło, ale trochę zasłania pokój.',
      'Тонкая, почти прозрачная ткань на окне: свет пропускает, а комнату немного прячет.',
      'Thin, almost see-through fabric in a window. It lets the light in but hides the room a little.',
    ],
    [
      ['prać *firanki*', 'стирать тюль', 'to wash the net curtains'],
      ['okno bez *firanek*', 'окно без занавесок', 'a window without net curtains'],
      ['powiesić *firankę*', 'повесить тюль', 'to hang a net curtain'],
      ['kwiaty za *firanką*', 'цветы за занавеской', 'flowers behind the net curtain'],
    ],
    [
      [
        'Nie mamy *firanek*, bo lubimy dużo światła.',
        'У нас нет занавесок, потому что мы любим, когда много света.',
        'We have no net curtains because we like a lot of light.',
      ],
      [
        'Przed świętami wszyscy piorą *firanki*, więc na osiedlu widać cudze choinki.',
        'Перед праздниками все стирают тюль, поэтому во всём районе видны чужие ёлки.',
        'Before Christmas everybody washes their net curtains, so you can see other people’s trees.',
      ],
      [
        'Wieszanie *firanek* to sport: drabina, sto żabek i jedna osoba od dobrych rad.',
        'Вешать тюль – это спорт: стремянка, сто зажимов и один человек, который даёт советы.',
        'Hanging net curtains is a sport: a ladder, a hundred clips and one person giving advice.',
      ],
    ],
    [
      ['*firanki* w oknach', 'занавески на окнах', 'net curtains in the windows'],
      ['zdjąć *firanki*', 'снять тюль', 'to take down the net curtains'],
    ],
    [
      'Тюль по-польски чаще во множественном: firanki. У многих на окне и то и другое: firanki и zasłony.',
      'Many Polish windows have both: thin white firanki all day, and thick zasłony for the night.',
    ]
  ),
  umywalka: page(
    [
      'Jest w łazience pod lustrem. Myjesz w niej ręce, a nad nią zęby.',
      'Она в ванной, под зеркалом. В ней моют руки, а над ней чистят зубы.',
      'It’s in the bathroom, under the mirror. You wash your hands in it and brush your teeth over it.',
    ],
    [
      ['umyć ręce w *umywalce*', 'помыть руки в раковине', 'to wash your hands in the basin'],
      ['lustro nad *umywalką*', 'зеркало над раковиной', 'the mirror over the washbasin'],
      ['wyczyścić *umywalkę*', 'почистить раковину', 'to clean the washbasin'],
      ['zatkana *umywalka*', 'засорившаяся раковина', 'a blocked washbasin'],
    ],
    [
      [
        'Nie odkręcaj wody, pierścionek wpadł mi do *umywalki*!',
        'Не включай воду, у меня кольцо упало в раковину!',
        'Don’t turn on the tap, I’ve dropped my ring in the washbasin!',
      ],
      [
        'Hydraulik wymienił *umywalkę* w godzinę, a szukaliśmy go miesiąc.',
        'Сантехник поменял раковину за час, а искали мы его месяц.',
        'The plumber changed the washbasin in an hour, and it took us a month to find him.',
      ],
      [
        'Mamy dwie *umywalki*, żeby rano nikt się nie kłócił. Kłócimy się o lustro.',
        'У нас две раковины, чтобы утром никто не ссорился. Ссоримся из-за зеркала.',
        'We have two washbasins so that nobody argues in the morning. We argue over the mirror.',
      ],
    ],
    [
      ['szafka pod *umywalką*', 'шкафчик под раковиной', 'the cabinet under the washbasin'],
      ['kran przy *umywalce*', 'кран у раковины', 'the washbasin tap'],
    ],
    [
      'В ванной – umywalka, на кухне – zlew. А морская раковина – muszla.',
      'In the bathroom it’s umywalka, in the kitchen zlew. English can call both a sink, Polish can’t.',
    ]
  ),
  wanna: page(
    [
      'Stoi w łazience. Nalewasz do niej wody i leżysz, aż ktoś zapuka.',
      'Стоит в ванной комнате. Наливаешь воду и лежишь, пока кто-нибудь не постучит.',
      'It’s in the bathroom. You fill it with water and lie there until somebody knocks.',
    ],
    [
      ['leżeć w *wannie*', 'лежать в ванне', 'to lie in the bath'],
      ['nalać wody do *wanny*', 'набрать ванну', 'to run a bath'],
      ['umyć *wannę*', 'помыть ванну', 'to clean the bath'],
      ['łazienka z *wanną*', 'санузел с ванной', 'a bathroom with a bath'],
    ],
    [
      [
        'Czy w tym pokoju jest *wanna*, czy tylko prysznic?',
        'В этом номере есть ванна или только душ?',
        'Does this room have a bath, or just a shower?',
      ],
      [
        'Profesor czyta w *wannie*, dlatego jego książki są dwa razy grubsze.',
        'Профессор читает в ванне, поэтому его книги в два раза толще.',
        'The professor reads in the bath, which is why his books are twice as thick.',
      ],
      [
        'Po całym dniu na nartach marzę tylko o *wannie* i gorącej herbacie.',
        'После целого дня на лыжах я мечтаю только о ванне и горячем чае.',
        'After a whole day’s skiing all I dream of is a bath and some hot tea.',
      ],
    ],
    [
      ['wejść do *wanny*', 'залезть в ванну', 'to get into the bath'],
      ['*wanna* z hydromasażem', 'ванна с гидромассажем', 'a whirlpool bath'],
    ],
    [
      'Wanna – только сама ванна, а комната – łazienka. Принять ванну – wziąć kąpiel.',
      'Wanna is only the tub. The room is łazienka, and to have a bath is wziąć kąpiel.',
    ]
  ),
  strych: page(
    [
      'Miejsce pod samym dachem, zwykle pełne rzeczy, których szkoda wyrzucić.',
      'Место под самой крышей, обычно полное вещей, которые жалко выбросить.',
      'The space right under the roof, usually full of things nobody wants to throw away.',
    ],
    [
      ['wejść na *strych*', 'подняться на чердак', 'to go up to the loft'],
      ['zejść ze *strychu*', 'спуститься с чердака', 'to come down from the loft'],
      ['dach nad *strychem*', 'крыша над чердаком', 'the roof above the loft'],
      [
        'na *strychach* kamienic',
        'на чердаках старых домов',
        'in the lofts of old tenement houses',
      ],
    ],
    [
      [
        'Zanieś te pudła na *strych*, w piwnicy jest za wilgotno.',
        'Отнеси эти коробки на чердак, в подвале слишком сыро.',
        'Take these boxes up to the loft, it’s too damp in the cellar.',
      ],
      [
        'Dach przecieka i na *strychu* stoją już trzy wiadra.',
        'Крыша протекает, и на чердаке стоят уже три ведра.',
        'The roof is leaking, and there are already three buckets in the loft.',
      ],
      [
        'Znalazłam na *strychu* listy miłosne do babci. To nie jest pismo dziadka.',
        'Я нашла на чердаке любовные письма к бабушке. Почерк не дедушкин.',
        'In the attic I found some love letters to Grandma. The handwriting isn’t Grandpa’s.',
      ],
    ],
    [
      ['graty na *strychu*', 'хлам на чердаке', 'junk in the loft'],
      ['suszyć pranie na *strychu*', 'сушить бельё на чердаке', 'to dry the washing in the loft'],
    ],
    [
      'На чердаке не живут. Если под крышей сделали жильё, мансарду, это уже poddasze.',
      'Strych is for storage. If somebody lives up there, it’s poddasze: mieszkanie na poddaszu.',
    ]
  ),
  taras: page(
    [
      'Duże miejsce przy domu na świeżym powietrzu, z podłogą, ale zwykle bez dachu.',
      'Большая открытая площадка у дома: пол есть, а крыши обычно нет.',
      'A large open-air space next to a house, with a floor but usually no roof.',
    ],
    [
      ['siedzieć na *tarasie*', 'сидеть на террасе', 'to sit on the terrace'],
      ['mieszkanie z *tarasem*', 'квартира с террасой', 'a flat with a terrace'],
      ['wyjść na *taras*', 'выйти на террасу', 'to go out onto the terrace'],
      [
        'schody z *tarasu* do ogrodu',
        'лестница с террасы в сад',
        'steps from the terrace to the garden',
      ],
    ],
    [
      [
        'Szukamy mieszkania z *tarasem*, najlepiej blisko metra.',
        'Мы ищем квартиру с террасой, лучше недалеко от метро.',
        'We’re looking for a flat with a terrace, preferably near the metro.',
      ],
      [
        'Zjedzmy kolację na *tarasie*, póki nie pada.',
        'Давайте поужинаем на террасе, пока нет дождя.',
        'Let’s have dinner on the terrace while it isn’t raining.',
      ],
      [
        '*Taras* widokowy jest na trzydziestym piętrze, a winda dzisiaj odpoczywa.',
        'Смотровая площадка на тридцатом этаже, а лифт сегодня отдыхает.',
        'The viewing terrace is on the thirtieth floor, and the lift is having a rest today.',
      ],
    ],
    [
      ['*taras* widokowy', 'смотровая площадка', 'a viewing terrace'],
      ['drzwi na *taras*', 'дверь на террасу', 'the terrace door'],
    ],
    [
      'По-русски она, по-польски он: duży taras, na tarasie. Balkon меньше и висит на стене дома.',
      'A balkon hangs on the wall of a building. A taras is bigger and lies on the ground or on a roof.',
    ]
  ),
};
