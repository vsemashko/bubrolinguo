import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  płaszcz: page(
    [
      'Długie ubranie, które wkłada się na wszystko, kiedy wychodzi się z domu.',
      'Длинная верхняя одежда, её надевают поверх всего остального, выходя из дома.',
      'A long outer garment you put on over everything else to go out.',
    ],
    [
      ['zimowy *płaszcz*', 'зимнее пальто', 'a winter coat'],
      ['guziki od *płaszcza*', 'пуговицы от пальто', 'the coat buttons'],
      ['chodzić w *płaszczu*', 'ходить в пальто', 'to go about in a coat'],
      ['szatnia pełna *płaszczy*', 'гардероб, полный пальто', 'a cloakroom full of coats'],
      [
        'schować ręce pod *płaszczem*',
        'спрятать руки под пальто',
        'to hide your hands under your coat',
      ],
    ],
    [
      [
        '*Płaszcze* proszę zostawić w szatni, numerki są na ladzie.',
        'Пальто, пожалуйста, сдайте в гардероб, номерки на стойке.',
        'Please leave your coats in the cloakroom; the tickets are on the counter.',
      ],
      [
        'Szarlotka powiesiła *płaszcz* na krześle i teraz oba pachną cynamonem.',
        'Шарлотка повесила пальто на стул, и теперь оба пахнут корицей.',
        'Szarlotka hung her coat on a chair, and now they both smell of cinnamon.',
      ],
      [
        'W tym *płaszczu* wyglądasz jak detektyw, który szuka przystanku.',
        'В этом пальто ты выглядишь как детектив, который ищет остановку.',
        'In that coat you look like a detective searching for the bus stop.',
      ],
    ],
    [
      ['*płaszcz* przeciwdeszczowy', 'дождевик, плащ', 'a raincoat'],
      ['zdjąć *płaszcz*', 'снять пальто', 'to take off your coat'],
      ['zapiąć *płaszcz*', 'застегнуть пальто', 'to button up your coat'],
    ],
    [
      'Польский płaszcz – это чаще всего пальто. Русский плащ от дождя – płaszcz przeciwdeszczowy.',
      'A płaszcz is usually a warm coat. For a raincoat say płaszcz przeciwdeszczowy.',
    ]
  ),
  rękawiczka: page(
    [
      'Ubranie na dłoń. Zwykle są dwie, dopóki jedna nie zginie.',
      'Одежда для кисти руки. Обычно их две, пока одна не потеряется.',
      'Clothing for your hand. There are usually two, until one goes missing.',
    ],
    [
      ['zgubiona *rękawiczka*', 'потерянная перчатка', 'a lost glove'],
      ['para *rękawiczek*', 'пара перчаток', 'a pair of gloves'],
      ['włóż *rękawiczki*', 'надень перчатки', 'put your gloves on'],
      ['pisać w *rękawiczkach*', 'писать в перчатках', 'to write with gloves on'],
      ['z *rękawiczką* w ręku', 'с перчаткой в руке', 'with a glove in your hand'],
    ],
    [
      [
        'Do sprzątania piwnicy weź grube *rękawiczki*.',
        'Для уборки в подвале возьми толстые перчатки.',
        'Take thick gloves for cleaning out the cellar.',
      ],
      [
        'Telefon nie reaguje na moje *rękawiczki*, więc na mrozie odpisuję nosem.',
        'Телефон не реагирует на мои перчатки, так что на морозе я отвечаю носом.',
        'My phone ignores my gloves, so in the frost I reply with my nose.',
      ],
      [
        'Pan Rudek śpi w *rękawiczkach*, bo nie chce mu się wstać i zamknąć okna.',
        'Рудек спит в перчатках, потому что ему лень встать и закрыть окно.',
        'Rudek sleeps in gloves because he can’t be bothered to get up and shut the window.',
      ],
    ],
    [
      ['skórzane *rękawiczki*', 'кожаные перчатки', 'leather gloves'],
      ['*rękawiczki* jednorazowe', 'одноразовые перчатки', 'disposable gloves'],
    ],
    [
      'Rękawiczka – это перчатка, а не рукавичка. Варежки – rękawiczki z jednym palcem.',
      'A rękawiczka normally has fingers; mittens are rękawiczki z jednym palcem, gloves with one finger.',
    ]
  ),
  bielizna: page(
    [
      'To, co nosi się pod ubraniem, najbliżej skóry.',
      'То, что носят под одеждой, прямо на теле.',
      'What you wear under your clothes, next to your skin.',
    ],
    [
      ['czysta *bielizna*', 'чистое бельё', 'clean underwear'],
      ['komplet *bielizny*', 'комплект белья', 'a set of underwear'],
      ['kupić *bieliznę*', 'купить бельё', 'to buy underwear'],
      ['dział z *bielizną*', 'отдел нижнего белья', 'the underwear section'],
    ],
    [
      [
        'Spakuj *bieliznę* na tydzień i jeden komplet na wszelki wypadek.',
        'Возьми бельё на неделю и ещё одну смену на всякий случай.',
        'Pack underwear for a week, plus one spare set just in case.',
      ],
      [
        '*Bielizny* po przymierzeniu zwykle nie można zwrócić.',
        'Нижнее бельё после примерки обычно не принимают обратно.',
        'You usually can’t return underwear once it has been tried on.',
      ],
      [
        'Ciepła *bielizna* to jedyny powód, dla którego Bociana śpiewa na dworze.',
        'Только благодаря тёплому белью Бочана соглашается петь на улице.',
        'Warm underwear is the only reason Bociana agrees to sing outdoors.',
      ],
    ],
    [
      ['*bielizna* termiczna', 'термобельё', 'thermal underwear'],
      ['*bielizna* pościelowa', 'постельное бельё', 'bed linen'],
    ],
    [
      'Просто bielizna – это нижнее бельё. Постельное – pościel или bielizna pościelowa, а мокрое после стирки – pranie.',
      'Bielizna on its own means underwear. Bed linen is pościel, and washing hung up to dry is pranie.',
    ]
  ),
  garnitur: page(
    [
      'Marynarka i spodnie z tego samego materiału, na ważne okazje.',
      'Пиджак и брюки из одной ткани – для важных случаев.',
      'A jacket and trousers in the same cloth, for occasions that matter.',
    ],
    [
      ['granatowy *garnitur*', 'тёмно-синий костюм', 'a navy suit'],
      ['spodnie od *garnituru*', 'брюки от костюма', 'the suit trousers'],
      ['pan w *garniturze*', 'мужчина в костюме', 'a man in a suit'],
      ['sklep z *garniturami*', 'магазин мужских костюмов', 'a shop that sells suits'],
      ['trzy *garnitury* w szafie', 'три костюма в шкафу', 'three suits in the wardrobe'],
    ],
    [
      [
        'Muszę oddać *garnitur* do pralni przed sobotnim ślubem.',
        'Мне надо сдать костюм в химчистку до субботней свадьбы.',
        'I need to take my suit to the cleaner’s before Saturday’s wedding.',
      ],
      [
        'Na egzaminie ustnym wszyscy siedzieli w *garniturach*, a profesor w swetrze włożonym na lewą stronę.',
        'На устном экзамене все сидели в костюмах, а профессор – в свитере наизнанку.',
        'At the oral exam everyone wore suits, and the professor a jumper inside out.',
      ],
      [
        'Z tego *garnituru* wyrosłem, chociaż w sklepie mówili, że będzie na lata.',
        'Из этого костюма я вырос, хотя в магазине обещали, что он прослужит годы.',
        'I’ve grown out of this suit, though the shop said it would last for years.',
      ],
    ],
    [
      ['szyć *garnitur* na miarę', 'шить костюм на заказ', 'to have a suit made to measure'],
      ['*garnitur* na ślub', 'свадебный костюм', 'a wedding suit'],
    ],
    [
      'Мебельный гарнитур – не garnitur, а komplet mebli. Польский garnitur висит в шкафу: это мужской костюм.',
      'A garnitur is a man’s suit. A matching set of furniture is a komplet mebli.',
    ]
  ),
  kieszeń: page(
    [
      'Mały worek wszyty w ubranie, na klucze, drobne i stare paragony.',
      'Маленький мешочек, вшитый в одежду, – для ключей, мелочи и старых чеков.',
      'A little bag sewn into your clothes, for keys, coins and old receipts.',
    ],
    [
      ['dziurawa *kieszeń*', 'дырявый карман', 'a pocket with a hole in it'],
      ['mieć coś w *kieszeni*', 'держать что-то в кармане', 'to have something in your pocket'],
      ['spodnie bez *kieszeni*', 'брюки без карманов', 'trousers with no pockets'],
      ['wypchane *kieszenie*', 'набитые карманы', 'bulging pockets'],
      [
        'kurtka z czterema *kieszeniami*',
        'куртка с четырьмя карманами',
        'a jacket with four pockets',
      ],
      [
        'nie noś telefonu w tylnej *kieszeni*',
        'не носи телефон в заднем кармане',
        'don’t carry your phone in your back pocket',
      ],
    ],
    [
      [
        'Przed praniem sprawdź wszystkie *kieszenie*.',
        'Перед стиркой проверь все карманы.',
        'Check all the pockets before you wash it.',
      ],
      [
        'Ta sukienka ma *kieszenie*, więc Karolina mówi o niej od rana.',
        'У этого платья есть карманы, поэтому Каролина с утра только о нём и говорит.',
        'This dress has pockets, so Karolina has been talking about it all morning.',
      ],
      [
        'Klucze były w *kieszeni*, a ja przez pół godziny szukałem ich po całym mieszkaniu.',
        'Ключи лежали в кармане, а я полчаса искал их по всей квартире.',
        'The keys were in my pocket while I spent half an hour searching the whole flat.',
      ],
    ],
    [
      ['*kieszeń* na piersi', 'нагрудный карман', 'a breast pocket'],
      ['płacić z własnej *kieszeni*', 'платить из своего кармана', 'to pay out of your own pocket'],
    ],
    [
      'Карман в русском мужского рода, а kieszeń – женского: ta kieszeń, moja kieszeń, w tylnej kieszeni.',
      'Kieszeń is feminine, although it ends in a consonant: ta kieszeń, w tylnej kieszeni.',
    ]
  ),
  guzik: page(
    [
      'Mały krążek, który przekłada się przez dziurkę, żeby zapiąć ubranie.',
      'Маленький кружок, который продевают в петлю, чтобы застегнуть одежду.',
      'A small disc you push through a hole to fasten your clothes.',
    ],
    [
      ['urwany *guzik*', 'оторванная пуговица', 'a button that has come off'],
      [
        'szukać *guzika* pod łóżkiem',
        'искать пуговицу под кроватью',
        'to look for a button under the bed',
      ],
      ['płaszcz z dużymi *guzikami*', 'пальто с большими пуговицами', 'a coat with big buttons'],
      ['koszula bez dwóch *guzików*', 'рубашка без двух пуговиц', 'a shirt missing two buttons'],
    ],
    [
      [
        'Zapiąłeś koszulę na zły *guzik*.',
        'Рубашка у тебя застёгнута не на ту пуговицу.',
        'You’ve done your shirt up on the wrong button.',
      ],
      [
        'Do nowego swetra dodali zapasowy *guzik*, który zgubiłam jeszcze w sklepie.',
        'К новому свитеру приложили запасную пуговицу, которую я потеряла ещё в магазине.',
        'The new jumper came with a spare button, which I lost before leaving the shop.',
      ],
      [
        'Teodor trzyma *guziki* w słoikach, osobno każdy kolor i rozmiar.',
        'Теодор держит пуговицы в банках: каждый цвет и размер отдельно.',
        'Teodor keeps buttons in jars, a separate one for every colour and size.',
      ],
    ],
    [
      ['zapiąć *guzik*', 'застегнуть пуговицу', 'to do up a button'],
      ['przyszyć *guzik*', 'пришить пуговицу', 'to sew on a button'],
    ]
  ),
  pasek: page(
    [
      'Długi kawałek skóry lub materiału, który trzyma spodnie na miejscu.',
      'Длинная полоска кожи или ткани, чтобы брюки не сползали.',
      'A long strip of leather or cloth that keeps your trousers up.',
    ],
    [
      ['skórzany *pasek*', 'кожаный ремень', 'a leather belt'],
      ['dziurka w *pasku*', 'дырка в ремне', 'a hole in a belt'],
      ['nie mam *paska*', 'у меня нет ремня', 'I haven’t got a belt'],
      ['szlafrok z *paskiem*', 'халат с поясом', 'a dressing gown with a belt'],
      ['półka z *paskami*', 'полка с ремнями', 'a shelf of belts'],
    ],
    [
      [
        'Na lotnisku trzeba zdjąć *pasek* i włożyć go do kuwety.',
        'В аэропорту надо снять ремень и положить его в лоток.',
        'At the airport you have to take your belt off and put it in the tray.',
      ],
      [
        'Dzejson nosi *pasek* z wielką klamrą, w której można się przejrzeć.',
        'Джейсон носит ремень с огромной пряжкой, в которую можно смотреться как в зеркало.',
        'Dzejson wears a belt with a buckle big enough to check your hair in.',
      ],
      [
        'Szukam *paska* do zegarka, bo stary pękł mi w autobusie.',
        'Я ищу ремешок для часов: старый порвался в автобусе.',
        'I’m looking for a watch strap; the old one broke on the bus.',
      ],
    ],
    [
      ['zapiąć *pasek*', 'застегнуть ремень', 'to do up your belt'],
      ['bluzka w *paski*', 'кофточка в полоску', 'a striped top'],
      ['*pasek* do torby', 'ремень для сумки', 'a bag strap'],
    ]
  ),
  obcas: page(
    [
      'Twarda część buta pod piętą, która dodaje wzrostu.',
      'Твёрдая часть обуви под пяткой, которая прибавляет роста.',
      'The hard part of a shoe under your heel, which makes you taller.',
    ],
    [
      ['płaski *obcas*', 'плоский каблук', 'a flat heel'],
      ['buty na *obcasie*', 'туфли на каблуке', 'shoes with a heel'],
      ['nie umiem chodzić na *obcasach*', 'я не умею ходить на каблуках', 'I can’t walk in heels'],
      ['but bez *obcasa*', 'туфля без каблука', 'a shoe that has lost its heel'],
    ],
    [
      [
        '*Obcas* utknął mi między kostkami bruku na rynku.',
        'У меня каблук застрял между булыжниками на площади.',
        'My heel got stuck between the cobbles in the square.',
      ],
      [
        'Szewc naprawi ten *obcas* od ręki, proszę chwilę poczekać.',
        'Сапожник починит этот каблук сразу, подождите минутку.',
        'The cobbler will fix that heel on the spot, just wait a moment.',
      ],
      [
        'Na cały dzień zwiedzania weź buty bez *obcasów*.',
        'На целый день экскурсий возьми обувь без каблуков.',
        'For a whole day of sightseeing, take shoes without heels.',
      ],
    ],
    [
      ['złamać *obcas*', 'сломать каблук', 'to break a heel'],
      ['buty na wysokim *obcasie*', 'туфли на высоком каблуке', 'high-heeled shoes'],
    ]
  ),
  spódnica: page(
    [
      'Ubranie od pasa w dół, bez osobnych nogawek.',
      'Одежда от пояса вниз, без штанин.',
      'Clothing from the waist down, with no separate legs.',
    ],
    [
      ['plisowana *spódnica*', 'плиссированная юбка', 'a pleated skirt'],
      ['długość *spódnicy*', 'длина юбки', 'the length of a skirt'],
      ['włożyć *spódnicę*', 'надеть юбку', 'to put on a skirt'],
      ['wieszak ze *spódnicami*', 'вешалка с юбками', 'a rail of skirts'],
      ['dobrze mi w tej *spódnicy*', 'эта юбка мне идёт', 'I look good in this skirt'],
    ],
    [
      [
        'Ta *spódnica* jest za krótka na rower, a za długa na upał.',
        'Эта юбка слишком короткая для велосипеда и слишком длинная для жары.',
        'This skirt is too short for cycling and too long for a heatwave.',
      ],
      [
        'Przymierzyłam pięć *spódnic* i wyszłam z parasolem.',
        'Я перемерила пять юбок и вышла из магазина с зонтом.',
        'I tried on five skirts and left the shop with an umbrella.',
      ],
      [
        'Czy można skrócić *spódnicę* o kilka centymetrów?',
        'Можно укоротить юбку на несколько сантиметров?',
        'Could you shorten the skirt by a few centimetres?',
      ],
    ],
    [
      ['*spódnica* do kolan', 'юбка до колен', 'a knee-length skirt'],
      ['skrócić *spódnicę*', 'укоротить юбку', 'to shorten a skirt'],
    ]
  ),
  plama: page(
    [
      'Brudne miejsce w innym kolorze, zwykle na tym, co najjaśniejsze.',
      'Грязное место другого цвета, обычно на самом светлом.',
      'A dirty patch of a different colour, usually on the palest thing you own.',
    ],
    [
      ['tłusta *plama*', 'жирное пятно', 'a greasy stain'],
      ['nie ma ani jednej *plamy*', 'нет ни одного пятна', 'there isn’t a single stain'],
      ['zetrzeć *plamę*', 'стереть пятно', 'to wipe off a stain'],
      ['obrus w *plamach*', 'скатерть в пятнах', 'a tablecloth covered in stains'],
      [
        'posypać solą świeżą *plamę*',
        'посыпать свежее пятно солью',
        'to put salt on a fresh stain',
      ],
    ],
    [
      [
        'Tej *plamy* nie da się usunąć w domu, trzeba iść do pralni.',
        'Это пятно дома не вывести, придётся идти в химчистку.',
        'This stain won’t come out at home; it’ll have to go to the cleaner’s.',
      ],
      [
        'Na suficie pojawiła się mokra *plama*, więc dzwonię do sąsiadów z góry.',
        'На потолке появилось мокрое пятно, так что я звоню соседям сверху.',
        'A damp patch has appeared on the ceiling, so I’m ringing the people upstairs.',
      ],
      [
        'Szarlotka mówi, że fartuch bez *plam* to fartuch, w którym nic się nie upiekło.',
        'Шарлотка говорит, что фартук без пятен – это фартук, в котором ничего не испекли.',
        'Szarlotka says an apron without stains is an apron in which nothing has been baked.',
      ],
    ],
    [
      ['wywabić *plamę*', 'вывести пятно', 'to get a stain out'],
      ['*plama* z kawy', 'пятно от кофе', 'a coffee stain'],
      ['dać *plamę*', 'опростоволоситься', 'to mess up, to let people down'],
    ]
  ),
  przyszyć: page(
    [
      'Przymocować coś do materiału igłą i nitką.',
      'Прикрепить что-то к ткани иголкой с ниткой.',
      'To fix something to cloth with a needle and thread.',
    ],
    [
      ['*przyszyję* ci ten guzik', 'я пришью тебе эту пуговицу', 'I’ll sew that button on for you'],
      [
        'babcia *przyszyła* metkę z nazwiskiem',
        'бабушка пришила метку с фамилией',
        'Grandma sewed on a name tag',
      ],
      ['*przyszyj* mocniej', 'пришей покрепче', 'sew it on more firmly'],
      ['*przyszywam* łatę', 'я пришиваю заплатку', 'I’m sewing on a patch'],
      [
        'trudno *przyszywać* bez okularów',
        'без очков пришивать трудно',
        'it’s hard to sew things on without glasses',
      ],
    ],
    [
      [
        'Czy może mi pani *przyszyć* tę szelkę do plecaka?',
        'Вы не могли бы пришить мне эту лямку к рюкзаку?',
        'Could you sew this strap back onto my rucksack?',
      ],
      [
        'Teodor *przyszył* guziki tak porządnie, że kurtkę zdejmuje teraz przez głowę.',
        'Теодор пришил пуговицы так основательно, что куртку теперь снимает через голову.',
        'Teodor sewed the buttons on so thoroughly that he now takes his jacket off over his head.',
      ],
      [
        'Mama *przyszywa* misiowi łapkę, a córka pilnuje, żeby nie bolało.',
        'Мама пришивает плюшевому мишке лапу, а дочка следит, чтобы мишке не было больно.',
        'Mum is sewing the teddy’s paw back on while her daughter makes sure it doesn’t hurt.',
      ],
    ],
    [
      ['*przyszyć* guzik', 'пришить пуговицу', 'to sew on a button'],
      ['*przyszyć* łatę', 'пришить заплатку', 'to sew on a patch'],
    ],
    [
      'Пришить к чему-то – przyszyć do и родительный: do płaszcza, do spodni.',
      'To sew something onto something is przyszyć do with the genitive: do płaszcza, do spodni.',
    ]
  ),
  'przebrać się': page(
    [
      'Zdjąć jedno ubranie i włożyć inne.',
      'Снять одну одежду и надеть другую.',
      'To take off one set of clothes and put on another.',
    ],
    [
      ['idę się *przebrać*', 'пойду переоденусь', 'I’m going to get changed'],
      ['*przebiorę się* i wychodzimy', 'я переоденусь, и выходим', 'I’ll get changed and we’ll go'],
      ['*przebrał się* za pirata', 'он нарядился пиратом', 'he dressed up as a pirate'],
      [
        'dzieci *przebierają się* na bal',
        'дети наряжаются на праздник',
        'the children are dressing up for the party',
      ],
      [
        '*przebierz się*, zanim usiądziesz',
        'переоденься, прежде чем садиться',
        'change before you sit down',
      ],
    ],
    [
      [
        'Na siłowni można *się przebrać* w szatni po lewej stronie.',
        'В спортзале можно переодеться в раздевалке слева.',
        'At the gym you can get changed in the room on the left.',
      ],
      [
        'Bociana *przebiera się* trzy razy w czasie koncertu i za każdym razem dostaje brawa.',
        'Бочана переодевается за концерт три раза, и каждый раз ей аплодируют.',
        'Bociana changes three times during a concert and gets applause every time.',
      ],
      [
        'Pan Rudek *przebrał się* w piżamę o siódmej i nikomu już nie otworzy.',
        'Рудек в семь переоделся в пижаму и больше никому не откроет.',
        'Rudek put his pyjamas on at seven and won’t open the door to anyone now.',
      ],
    ],
    [
      ['*przebrać się* w piżamę', 'переодеться в пижаму', 'to change into pyjamas'],
      ['*przebrać się* za kogoś', 'нарядиться кем-то', 'to dress up as somebody'],
    ],
    [
      'Переодеться во что-то – przebrać się w и винительный, а нарядиться кем-то – przebrać się za: za wilka.',
      'You change into clothes with w: w dres. You dress up as someone with za: za wilka.',
    ]
  ),
  modny: page(
    [
      'Taki, jaki teraz wszyscy chcą mieć albo nosić.',
      'Такой, какой сейчас все хотят иметь или носить.',
      'The kind everybody wants to have or wear just now.',
    ],
    [
      ['*modny* kolor', 'модный цвет', 'a fashionable colour'],
      ['*modna* fryzura', 'модная причёска', 'a fashionable hairstyle'],
      ['w *modnej* kawiarni', 'в модном кафе', 'in a trendy café'],
      [
        'coraz *modniejszy* sport',
        'всё более модный вид спорта',
        'a sport that is more and more in fashion',
      ],
      ['*modni* goście', 'модные гости', 'fashionable guests'],
    ],
    [
      [
        'Szerokie spodnie znowu są *modne*, a ja nigdy nie przestałem ich nosić.',
        'Широкие брюки опять в моде, а я их носить и не переставал.',
        'Wide trousers are in again, and I never stopped wearing them.',
      ],
      [
        'Dzejson wie, jaka fryzura będzie *modna* wiosną, zanim nadejdzie zima.',
        'Джейсон знает, какая причёска будет модной весной, ещё до того, как придёт зима.',
        'Dzejson knows which haircut will be in next spring before winter has even arrived.',
      ],
      [
        'W tym roku *modny* jest zielony, więc w sklepach trudno o cokolwiek innego.',
        'В этом году в моде зелёный, так что в магазинах трудно найти что-то другое.',
        'Green is in this year, so it’s hard to find anything else in the shops.',
      ],
    ],
    [
      ['*modny* w tym sezonie', 'модный в этом сезоне', 'in fashion this season'],
      ['*modny* lokal', 'модное заведение', 'a trendy place'],
    ]
  ),
  luźny: page(
    [
      'Taki, który nie przylega do ciała i nigdzie nie uciska.',
      'Такой, что не прилегает к телу и нигде не жмёт.',
      'Not close to the body and not pinching anywhere.',
    ],
    [
      ['*luźny* strój', 'свободная одежда', 'loose clothing'],
      ['*luźna* koszula', 'свободная рубашка', 'a loose shirt'],
      ['w *luźnych* spodniach', 'в широких брюках', 'in loose trousers'],
      ['trochę *luźniejszy*', 'чуть посвободнее', 'a bit looser'],
    ],
    [
      [
        'Na badanie proszę włożyć *luźne* ubranie.',
        'На обследование наденьте, пожалуйста, свободную одежду.',
        'Please wear loose clothing for the examination.',
      ],
      [
        'Ten pierścionek zrobił się *luźny* i boję się, że zjedzie do zlewu.',
        'Кольцо стало болтаться, и я боюсь, что оно соскользнёт в раковину.',
        'This ring has become loose, and I’m afraid it’ll slip off into the sink.',
      ],
      [
        'W piątki w biurze obowiązuje *luźny* strój, ale kapcie Teodor uważa za przesadę.',
        'По пятницам в офисе свободный дресс-код, но тапки, по мнению Теодора, – уже перебор.',
        'Fridays are casual at the office, but Teodor considers slippers a step too far.',
      ],
    ],
    [
      ['*luźny* krój', 'свободный крой', 'a loose cut'],
      ['*luźna* rozmowa', 'непринуждённый разговор', 'a casual chat'],
    ]
  ),
  ciasny: page(
    [
      'Taki, w którym jest za mało miejsca: but, spodnie albo kuchnia.',
      'Такой, где мало места: обувь, брюки или кухня.',
      'Without enough room in it: a shoe, trousers or a kitchen.',
    ],
    [
      ['*ciasny* kołnierzyk', 'тесный воротник', 'a tight collar'],
      ['*ciasna* kuchnia', 'тесная кухня', 'a cramped kitchen'],
      ['w *ciasnej* windzie', 'в тесном лифте', 'in a cramped lift'],
      ['za *ciasne* w pasie', 'тесны в поясе', 'tight at the waist'],
      ['jeszcze *ciaśniejszy*', 'ещё более тесный', 'even tighter'],
    ],
    [
      [
        'Ta marynarka jest *ciasna* w ramionach.',
        'Этот пиджак тесен в плечах.',
        'This jacket is tight across the shoulders.',
      ],
      [
        'Mieszkanie jest tak *ciasne*, że otwieram lodówkę, stojąc w przedpokoju.',
        'Квартира такая тесная, что холодильник я открываю, стоя в прихожей.',
        'The flat is so cramped that I open the fridge while standing in the hall.',
      ],
      [
        'Po praniu w gorącej wodzie sweter jest tak *ciasny*, że pasuje już tylko na lalkę.',
        'После стирки в горячей воде свитер так сел, что теперь годится только кукле.',
        'After a hot wash the jumper is so tight that now it only fits a doll.',
      ],
    ],
    [
      ['*ciasny* parking', 'тесная парковка', 'a cramped car park'],
      ['*ciasne* buty', 'тесная обувь', 'tight shoes'],
    ]
  ),
  'w kratkę': page(
    [
      'Z wzorem z przecinających się linii, jak kartka w zeszycie do matematyki.',
      'С узором из пересекающихся линий, как листок в тетради по математике.',
      'With a pattern of crossing lines, like the paper in a maths exercise book.',
    ],
    [
      ['spódnica *w kratkę*', 'юбка в клетку', 'a checked skirt'],
      ['zeszyt *w kratkę*', 'тетрадь в клетку', 'a squared notebook'],
      ['koc *w kratkę*', 'клетчатый плед', 'a checked blanket'],
      ['chodzić *w kratkę*', 'ходить через раз', 'to attend on and off'],
    ],
    [
      [
        'Do matematyki potrzebny jest zeszyt *w kratkę*, nie w linie.',
        'Для математики нужна тетрадь в клетку, а не в линейку.',
        'For maths you need a squared notebook, not a lined one.',
      ],
      [
        'Teodor ma siedem koszul *w kratkę* i twierdzi, że każda jest zupełnie inna.',
        'У Теодора семь рубашек в клетку, и он уверяет, что все совершенно разные.',
        'Teodor has seven checked shirts and insists each one is completely different.',
      ],
      [
        'Na angielski chodzę ostatnio *w kratkę*, bo mam dyżury w pracy.',
        'На английский я в последнее время хожу через раз из-за дежурств на работе.',
        'Lately I’ve been going to English only on and off because of shifts at work.',
      ],
    ],
    [
      ['obrus *w kratkę*', 'клетчатая скатерть', 'a checked tablecloth'],
      ['pogoda *w kratkę*', 'переменчивая погода', 'changeable weather'],
    ],
    [
      'Клетка для птицы или зверя – klatka, а клетчатый узор – kratka: koszula w kratkę.',
      'A cage is a klatka; the check pattern is kratka: koszula w kratkę.',
    ]
  ),
  fryzura: page(
    [
      'Sposób, w jaki włosy są obcięte i ułożone.',
      'То, как подстрижены и уложены волосы.',
      'The way your hair is cut and arranged.',
    ],
    [
      ['krótka *fryzura*', 'короткая стрижка', 'a short hairstyle'],
      ['zmiana *fryzury*', 'смена причёски', 'a change of hairstyle'],
      ['zrobić sobie *fryzurę*', 'сделать себе причёску', 'to do your hair'],
      ['w tej *fryzurze* ci do twarzy', 'эта причёска тебе идёт', 'that hairstyle suits you'],
      ['katalog z *fryzurami*', 'каталог причёсок', 'a book of hairstyles'],
    ],
    [
      [
        'Ta *fryzura* nie wymaga suszarki, wystarczy przeczesać palcami.',
        'Этой стрижке фен не нужен, достаточно провести по волосам пальцами.',
        'This cut needs no hairdryer; just run your fingers through it.',
      ],
      [
        'Po czapce z mojej *fryzury* zostaje tylko wspomnienie.',
        'После шапки от моей причёски остаются одни воспоминания.',
        'After a woolly hat, my hairstyle is just a memory.',
      ],
      [
        'Dzejson układa *fryzury* ślubne jedną ręką, a drugą przestawia fotel z panną młodą.',
        'Джейсон делает свадебные причёски одной рукой, а другой передвигает кресло вместе с невестой.',
        'Dzejson does bridal hairstyles with one hand and moves the chair, bride and all, with the other.',
      ],
    ],
    [
      ['modna *fryzura*', 'модная причёска', 'a fashionable hairstyle'],
      ['poprawić *fryzurę*', 'поправить причёску', 'to tidy your hair'],
    ]
  ),
  broda: page(
    [
      'Włosy rosnące pod ustami i na policzkach. Tak samo mówi się na dół twarzy.',
      'Волосы под ртом и на щеках. Тем же словом называют и подбородок.',
      'The hair below the mouth and on the cheeks. The word also means the chin.',
    ],
    [
      ['gęsta *broda*', 'густая борода', 'a thick beard'],
      ['pan z *brodą*', 'мужчина с бородой', 'a man with a beard'],
      ['zapuścić *brodę*', 'отрастить бороду', 'to grow a beard'],
      ['okruchy w *brodzie*', 'крошки в бороде', 'crumbs in a beard'],
      [
        'bez *brody* wyglądasz młodziej',
        'без бороды ты выглядишь моложе',
        'you look younger without the beard',
      ],
    ],
    [
      [
        'Teodor przycina *brodę* w każdą niedzielę, z linijką w ręku.',
        'Теодор подравнивает бороду каждое воскресенье с линейкой в руке.',
        'Teodor trims his beard every Sunday with a ruler in his hand.',
      ],
      [
        'Mały usiadł i oparł *brodę* na rękach, bo bajka zrobiła się poważna.',
        'Малыш сел и подпёр подбородок руками: сказка пошла серьёзная.',
        'The little one sat with his chin in his hands, because the story had turned serious.',
      ],
      [
        'Dzejson strzyże też *brody*, ale trzeba się umówić wcześniej.',
        'Джейсон стрижёт и бороды, но записываться надо заранее.',
        'Dzejson trims beards too, but you need to book ahead.',
      ],
    ],
    [
      ['kawał z *brodą*', 'анекдот с бородой', 'an old chestnut'],
      ['przystrzyc *brodę*', 'подстричь бороду', 'to trim a beard'],
    ],
    [
      'Broda – это и борода, и подбородок: skaleczyć się w brodę. А брод через реку – bród.',
      'Broda is both beard and chin: skaleczyć się w brodę. A ford across a river is a bród.',
    ]
  ),
  wąsy: page(
    [
      'Włosy między nosem a ustami. Koty też je mają.',
      'Волосы между носом и губой. У котов они тоже есть.',
      'The hair between nose and mouth. Cats have them too.',
    ],
    [
      ['sumiaste *wąsy*', 'пышные обвислые усы', 'a big drooping moustache'],
      ['pan bez *wąsów*', 'мужчина без усов', 'a man without a moustache'],
      ['do twarzy mu z *wąsami*', 'усы ему идут', 'a moustache suits him'],
      ['mleko na *wąsach*', 'молоко на усах', 'milk on your moustache'],
      [
        'chłopiec z dorysowanymi *wąsami*',
        'мальчик с пририсованными усами',
        'a boy with a drawn-on moustache',
      ],
    ],
    [
      [
        'Ktoś dorysował pani na plakacie *wąsy* i okulary.',
        'Кто-то пририсовал даме на афише усы и очки.',
        'Somebody has drawn a moustache and glasses on the lady on the poster.',
      ],
      [
        'Dziadek zgolił *wąsy* i wnuczka przez godzinę nie chciała mu otworzyć.',
        'Дедушка сбрил усы, и внучка целый час не хотела ему открывать.',
        'Grandpa shaved off his moustache, and his granddaughter wouldn’t let him in for an hour.',
      ],
      [
        'Na zdjęciu do dowodu mam *wąsy*, których już dawno nie noszę.',
        'На фото в удостоверении личности у меня усы, которых давно уже нет.',
        'In my ID photo I have a moustache I got rid of long ago.',
      ],
    ],
    [
      ['zapuścić *wąsy*', 'отрастить усы', 'to grow a moustache'],
      ['zgolić *wąsy*', 'сбрить усы', 'to shave off a moustache'],
    ]
  ),
  okulary: page(
    [
      'Dwa szkiełka w oprawce, dzięki którym lepiej widać.',
      'Два стёклышка в оправе, чтобы лучше видеть.',
      'Two lenses in a frame that help you see better.',
    ],
    [
      ['gdzie są moje *okulary*?', 'где мои очки?', 'where are my glasses?'],
      ['chodzić bez *okularów*', 'ходить без очков', 'to go about without glasses'],
      ['pani w *okularach*', 'женщина в очках', 'a woman in glasses'],
      ['etui z *okularami*', 'футляр с очками', 'a case with glasses in it'],
    ],
    [
      [
        'Zaparowały mi *okulary* i przywitałem się z wieszakiem.',
        'У меня запотели очки, и я поздоровался с вешалкой.',
        'My glasses steamed up and I said hello to the coat stand.',
      ],
      [
        'Okulista powiedział, że potrzebuję *okularów* do czytania.',
        'Окулист сказал, что мне нужны очки для чтения.',
        'The eye doctor said I need reading glasses.',
      ],
      [
        'Karolina ma *okulary* przeciwsłoneczne na głowie nawet w grudniu.',
        'Каролина даже в декабре носит солнечные очки на макушке.',
        'Karolina has sunglasses perched on her head even in December.',
      ],
    ],
    [
      ['*okulary* przeciwsłoneczne', 'солнечные очки', 'sunglasses'],
      ['włożyć *okulary*', 'надеть очки', 'to put your glasses on'],
    ],
    [
      'Очки в игре – не okulary, а punkty. И okulary бывают только во множественном числе: te okulary.',
      'Okulary is always plural, just like glasses: te okulary. One pair is jedne okulary, two are dwie pary okularów.',
    ]
  ),
  biżuteria: page(
    [
      'Pierścionki, kolczyki i inne ozdoby, które nosi się na sobie.',
      'Кольца, серьги и прочее, что носят, чтобы украсить себя.',
      'Rings, earrings and other things you wear to look nice.',
    ],
    [
      ['srebrna *biżuteria*', 'серебряные украшения', 'silver jewellery'],
      ['pudełko na *biżuterię*', 'шкатулка для украшений', 'a jewellery box'],
      ['stoisko z *biżuterią*', 'прилавок с украшениями', 'a jewellery stall'],
      ['nie noszę *biżuterii*', 'я не ношу украшений', 'I don’t wear jewellery'],
    ],
    [
      [
        'Przed rezonansem trzeba zdjąć całą *biżuterię*.',
        'Перед МРТ нужно снять все украшения.',
        'You have to take off all your jewellery before an MRI scan.',
      ],
      [
        'Teodor twierdzi, że jego zegarek to sprzęt, a nie *biżuteria*.',
        'Теодор утверждает, что его часы – это прибор, а не украшение.',
        'Teodor maintains that his watch is equipment, not jewellery.',
      ],
      [
        'Szarlotka zdejmuje *biżuterię*, zanim zacznie wyrabiać ciasto.',
        'Шарлотка снимает украшения, прежде чем месить тесто.',
        'Szarlotka takes her jewellery off before kneading dough.',
      ],
    ],
    [
      ['sztuczna *biżuteria*', 'бижутерия', 'costume jewellery'],
      ['*biżuteria* ze srebra', 'украшения из серебра', 'jewellery made of silver'],
    ],
    [
      'Biżuteria – это и золото с камнями, не только русская «бижутерия». Дешёвые побрякушки – sztuczna biżuteria.',
      'Biżuteria covers real gold and stones too. Costume jewellery is sztuczna biżuteria.',
    ]
  ),
  szczupły: page(
    [
      'Dość chudy, ale w ładny sposób.',
      'Худой в хорошем смысле – о фигуре, которую хвалят.',
      'Thin in a flattering way.',
    ],
    [
      ['*szczupły* chłopak', 'стройный парень', 'a slim young man'],
      ['*szczupła* sylwetka', 'стройная фигура', 'a slim figure'],
      ['*szczupłe* palce', 'тонкие пальцы', 'slender fingers'],
      ['o *szczupłej* twarzy', 'с худощавым лицом', 'with a thin face'],
      ['jeszcze *szczuplejszy*', 'ещё стройнее', 'even slimmer'],
    ],
    [
      [
        'Ten krój dobrze leży na *szczupłych* osobach.',
        'Этот фасон хорошо сидит на стройных людях.',
        'This cut hangs well on slim people.',
      ],
      [
        'Mój brat w czerni wydaje się *szczuplejszy*, a w żółtym widać go z drugiego brzegu.',
        'В чёрном мой брат кажется стройнее, а в жёлтом его видно с другого берега.',
        'My brother seems slimmer in black, and in yellow he can be seen from the far bank.',
      ],
      [
        'Kurier, *szczupły* i cichy, wniósł pralkę na czwarte piętro sam.',
        'Курьер, худощавый и тихий, в одиночку занёс стиральную машину на пятый этаж.',
        'The courier, slim and quiet, carried the washing machine up to the fourth floor on his own.',
      ],
    ],
    [
      ['*szczupła* figura', 'стройная фигура', 'a slim build'],
      ['wysoki i *szczupły*', 'высокий и стройный', 'tall and slim'],
    ],
    [
      'Szczupły – комплимент. Chudy часто звучит как «тощий», хотя про творог или мясо это просто «нежирный».',
      'Szczupły is a compliment. Chudy can sound like “skinny”, though of cheese or meat it just means lean.',
    ]
  ),
  'golić się': page(
    [
      'Usuwać sobie włosy z twarzy lub ciała maszynką.',
      'Убирать волосы с лица или тела бритвой.',
      'To remove the hair from your face or body with a razor.',
    ],
    [
      ['*golę się* co drugi dzień', 'я бреюсь через день', 'I shave every other day'],
      [
        '*ogolił się* przed rozmową o pracę',
        'он побрился перед собеседованием',
        'he shaved before the job interview',
      ],
      ['muszę się *ogolić*', 'мне надо побриться', 'I need a shave'],
      ['czym *się golisz*?', 'чем ты бреешься?', 'what do you shave with?'],
      ['*ogól się*, zanim wyjdziesz', 'побрейся перед выходом', 'have a shave before you go out'],
    ],
    [
      [
        'Dzejson *goli się* na gładko, a włosy zapuszcza do ramion.',
        'Джейсон гладко бреется, зато волосы отращивает до плеч.',
        'Dzejson is clean-shaven but grows his hair down to his shoulders.',
      ],
      [
        'Pan Rudek na urlopie nie *goli się* wcale i mówi, że to odpoczynek dla twarzy.',
        'В отпуске Рудек совсем не бреется и говорит, что даёт лицу отдохнуть.',
        'On holiday Rudek doesn’t shave at all and calls it a rest for his face.',
      ],
      [
        'W pociągu trudno *się ogolić*, kiedy wagonem rzuca na każdym zakręcie.',
        'В поезде трудно побриться, когда швыряет на каждом повороте.',
        'It’s hard to shave on a train that lurches at every bend.',
      ],
    ],
    [
      ['*golić się* maszynką', 'бриться станком или электробритвой', 'to shave with a razor'],
      ['*golić się* na sucho', 'бриться без пены', 'to dry shave'],
    ]
  ),
  wygląd: page(
    [
      'To, jak ktoś lub coś się prezentuje.',
      'То, как кто-то или что-то выглядит.',
      'How somebody or something looks.',
    ],
    [
      ['elegancki *wygląd*', 'элегантный вид', 'a smart appearance'],
      ['dbać o *wygląd*', 'следить за внешностью', 'to take care of your appearance'],
      ['z *wyglądu* miły', 'приятный на вид', 'pleasant to look at'],
      [
        'nowy dworzec zachwyca *wyglądem*',
        'новый вокзал поражает своим видом',
        'the new station looks stunning',
      ],
      ['nie sądź po *wyglądzie*', 'не суди по внешности', 'don’t judge by appearances'],
    ],
    [
      [
        'Z *wyglądu* ta walizka jest mała, a mieści pół szafy.',
        'С виду чемодан маленький, а вмещает полшкафа.',
        'The suitcase looks small, but it holds half a wardrobe.',
      ],
      [
        'Po remoncie *wygląd* klatki schodowej bardzo się poprawił.',
        'После ремонта вид подъезда стал намного лучше.',
        'The stairwell looks much better after the redecorating.',
      ],
      [
        'Dzejson mówi, że o *wygląd* dba tylko pięć godzin dziennie.',
        'Джейсон говорит, что занимается внешностью всего пять часов в день.',
        'Dzejson says he only spends five hours a day on his appearance.',
      ],
    ],
    [
      ['*wygląd* zewnętrzny', 'внешний вид', 'outward appearance'],
      ['zmienić *wygląd*', 'изменить внешность', 'to change your look'],
    ],
    [
      'Глагол «выглядеть» – wyglądać, а wyglądać przez okno – это «выглядывать» в окно.',
      'The verb wyglądać means to look like something, but wyglądać przez okno is to look out of the window.',
    ]
  ),
  rękaw: page(
    [
      'Część koszuli albo swetra, w którą wkładasz rękę.',
      'Часть рубашки или свитера, в которую просовывают руку.',
      'The part of a shirt or a jumper that your arm goes into.',
    ],
    [
      ['koszula z krótkim *rękawem*', 'рубашка с коротким рукавом', 'a short-sleeved shirt'],
      ['plama na *rękawie*', 'пятно на рукаве', 'a stain on the sleeve'],
      ['skrócić *rękawy*', 'укоротить рукава', 'to shorten the sleeves'],
      ['sweter bez *rękawów*', 'свитер без рукавов', 'a sleeveless jumper'],
    ],
    [
      [
        'W tej marynarce *rękawy* są za długie, da się je skrócić?',
        'У этого пиджака слишком длинные рукава, их можно укоротить?',
        'The sleeves are too long on this jacket, can they be shortened?',
      ],
      [
        'Synek pociągnął mnie za *rękaw* i na cały autobus zapytał, czemu ten pan śpi.',
        'Сынок потянул меня за рукав и на весь автобус спросил, почему дядя спит.',
        'My little boy tugged at my sleeve and asked, for the whole bus to hear, why that man was asleep.',
      ],
      [
        'Szef na razie mówi „nie”, ale mam jeszcze asa w *rękawie*: sernik.',
        'Начальник пока говорит «нет», но у меня ещё есть козырь в рукаве: чизкейк.',
        'The boss is saying no for now, but I’ve still got an ace up my sleeve: cheesecake.',
      ],
    ],
    [
      ['zakasać *rękawy*', 'засучить рукава', 'to roll up your sleeves'],
      ['as w *rękawie*', 'козырь в рукаве', 'an ace up your sleeve'],
    ],
    [
      '«Засучить рукава» – zakasać rękawy, а вот «спустя рукава» – просто byle jak.',
      'Somebody who tells one joke after another sypie żartami jak z rękawa, as if out of a sleeve.',
    ]
  ),
  kolczyk: page(
    [
      'Mała ozdoba, którą nosi się w uchu. Zwykle są dwie, dopóki jedna nie zginie.',
      'Маленькое украшение для уха. Обычно их два, пока одно не потеряется.',
      'A little ornament for your ear. There are usually two, until one gets lost.',
    ],
    [
      ['para *kolczyków*', 'пара серёжек', 'a pair of earrings'],
      ['nosić *kolczyki*', 'носить серёжки', 'to wear earrings'],
      ['szukać *kolczyka*', 'искать серёжку', 'to look for an earring'],
      ['chłopak z *kolczykiem* w uchu', 'парень с серьгой в ухе', 'a boy with an earring'],
    ],
    [
      [
        'Te *kolczyki* są srebrne czy tylko wyglądają na srebrne?',
        'Эти серьги серебряные или только выглядят как серебряные?',
        'Are these earrings silver, or do they only look it?',
      ],
      [
        'Przed badaniem proszę zdjąć *kolczyki* i łańcuszek.',
        'Перед обследованием снимите, пожалуйста, серьги и цепочку.',
        'Please take off your earrings and chain before the examination.',
      ],
      [
        'Jeden *kolczyk* wpadł za szafę, więc szafa jest dziś bardziej elegancka ode mnie.',
        'Одна серёжка упала за шкаф, так что шкаф сегодня наряднее меня.',
        'One earring fell behind the wardrobe, so today the wardrobe is better dressed than I am.',
      ],
    ],
    [
      ['złote *kolczyki*', 'золотые серёжки', 'gold earrings'],
      ['*kolczyk* w nosie', 'пирсинг в носу', 'a nose ring'],
    ],
    [
      'Похоже на «кольцо», но это серьга. Кольцо на палец – pierścionek или obrączka.',
      'A piercing in the nose or the eyebrow is a kolczyk too: kolczyk w nosie, w brwi.',
    ]
  ),
  pierścionek: page(
    [
      'Ozdoba na palec, często z małym kamieniem. Taką dostaje się przy zaręczynach.',
      'Украшение на палец, часто с камешком. Такое дарят при помолвке.',
      'Jewellery for your finger, often with a small stone. It’s what people give when they propose.',
    ],
    [
      ['*pierścionek* po babci', 'бабушкино кольцо', 'my grandmother’s ring'],
      ['ręce bez *pierścionków*', 'руки без колец', 'hands without rings'],
      ['pudełko z *pierścionkiem*', 'коробочка с кольцом', 'a box with a ring in it'],
      ['rozmiar *pierścionka*', 'размер кольца', 'the size of a ring'],
    ],
    [
      [
        'Ten *pierścionek* jest trochę za luźny, czy można go zmniejszyć?',
        'Это кольцо немного велико, его можно уменьшить?',
        'This ring is a bit too loose, can it be made smaller?',
      ],
      [
        'Zdejmij *pierścionki*, zanim zaczniesz wyrabiać ciasto.',
        'Сними кольца, прежде чем месить тесто.',
        'Take your rings off before you start kneading the dough.',
      ],
      [
        'Przymierzyłam *pierścionek* dla żartu i już nie zszedł. Kosztował trzy pensje.',
        'Я ради шутки примерила кольцо, а снять его не получилось. Стоило оно три зарплаты.',
        'I tried on a ring for a laugh, and it wouldn’t come off. It cost three months’ pay.',
      ],
    ],
    [
      ['*pierścionek* zaręczynowy', 'помолвочное кольцо', 'an engagement ring'],
      ['srebrny *pierścionek*', 'серебряное колечко', 'a silver ring'],
    ],
    [
      'Гладкое обручальное кольцо, которым обмениваются на свадьбе, – obrączka. Pierścionek дарят раньше, на помолвку.',
      'The plain ring from the wedding itself is obrączka. The one with a stone, for the engagement, is pierścionek.',
    ]
  ),
  naszyjnik: page(
    [
      'Ozdoba na szyję: z pereł, ze srebra albo z kolorowych kamieni.',
      'Украшение на шею: из жемчуга, серебра или цветных камней.',
      'A piece of jewellery for your neck, made of pearls, silver or coloured stones.',
    ],
    [
      ['zapiąć *naszyjnik*', 'застегнуть ожерелье', 'to fasten a necklace'],
      [
        'suknia i *naszyjnik* do kompletu',
        'платье и ожерелье к нему',
        'a gown with a necklace to match',
      ],
      ['zapięcie *naszyjnika*', 'застёжка ожерелья', 'the clasp of a necklace'],
      ['zdjęcie w *naszyjniku* mamy', 'фото в мамином ожерелье', 'a photo in Mum’s necklace'],
      ['kolekcja *naszyjników*', 'коллекция ожерелий', 'a collection of necklaces'],
    ],
    [
      [
        'Pomożesz mi zapiąć z tyłu ten *naszyjnik*?',
        'Поможешь мне застегнуть сзади это ожерелье?',
        'Could you help me fasten this necklace at the back?',
      ],
      [
        '*Naszyjnik* słynnej aktorki sprzedano na aukcji za dwa miliony dolarów.',
        'Ожерелье знаменитой актрисы продали на аукционе за два миллиона долларов.',
        'A famous actress’s necklace was sold at auction for two million dollars.',
      ],
      [
        'Bociana ma na szyi *naszyjnik* tak ciężki, że kłania się tylko raz.',
        'На шее у Бочаны такое тяжёлое ожерелье, что кланяется она только один раз.',
        'Bociana is wearing such a heavy necklace that she only bows once.',
      ],
    ],
    [
      ['*naszyjnik* z pereł', 'жемчужное ожерелье', 'a pearl necklace'],
      ['złoty *naszyjnik*', 'золотое колье', 'a gold necklace'],
    ],
    [
      'Не «ошейник»: у собаки – obroża. Тонкая цепочка – łańcuszek, а бусы – korale.',
      'A thin chain is łańcuszek, a string of beads is korale, and what a dog wears is obroża.',
    ]
  ),
  szalik: page(
    [
      'Długi, ciepły kawałek wełny albo materiału. Zimą owijasz nim szyję.',
      'Длинная тёплая полоса шерсти или ткани. Зимой ею обматывают шею.',
      'A long warm piece of wool or fabric that you wrap round your neck in winter.',
    ],
    [
      ['gruby *szalik*', 'толстый шарф', 'a thick scarf'],
      ['owinąć się *szalikiem*', 'замотаться шарфом', 'to wrap yourself in a scarf'],
      [
        'czapka i rękawiczki, ale bez *szalika*',
        'шапка и перчатки, но без шарфа',
        'a hat and gloves but no scarf',
      ],
      ['*szaliki* kibiców', 'шарфы болельщиков', 'football fans’ scarves'],
    ],
    [
      [
        'Załóż *szalik*, na dworze jest minus osiem.',
        'Надень шарф, на улице минус восемь.',
        'Put your scarf on, it’s minus eight outside.',
      ],
      [
        'Zostawiłam wczoraj w szatni zielony *szalik*. Czy ktoś go oddał?',
        'Я вчера оставила в гардеробе зелёный шарф. Его никто не передавал?',
        'I left a green scarf in the cloakroom yesterday. Has anybody handed it in?',
      ],
      [
        'Na meczu cały sektor podniósł *szaliki*, a mój tata kanapkę.',
        'На матче весь сектор поднял шарфы, а мой папа – бутерброд.',
        'At the match the whole stand held up their scarves, and my dad held up his sandwich.',
      ],
    ],
    [
      ['wełniany *szalik*', 'шерстяной шарф', 'a woollen scarf'],
      ['*szalik* w paski', 'шарф в полоску', 'a striped scarf'],
    ],
    [
      'Szalik – длинный и узкий. Широкая накидка на плечи – szal, а платок – chustka или apaszka.',
      'Szalik is long and narrow. A wide wrap for your shoulders is szal, and a square scarf is chustka or apaszka.',
    ]
  ),
  skarpetka: page(
    [
      'Nosi się ją na stopie, w bucie. Kupujesz zawsze dwie, a po praniu różnie bywa.',
      'Его надевают на ногу под ботинок. Покупают всегда два, а после стирки бывает по-разному.',
      'You wear it on your foot, inside your shoe. You always buy two, and after the wash you never know.',
    ],
    [
      ['para *skarpetek*', 'пара носков', 'a pair of socks'],
      ['wełniane *skarpetki*', 'шерстяные носки', 'woollen socks'],
      ['dziura w *skarpetce*', 'дырка в носке', 'a hole in a sock'],
      ['chodzić w samych *skarpetkach*', 'ходить в одних носках', 'to walk around in your socks'],
    ],
    [
      [
        'Kupiłam pięć par czarnych *skarpetek*, wszystkie takie same.',
        'Я купила пять пар чёрных носков, все одинаковые.',
        'I bought five pairs of black socks, all the same.',
      ],
      [
        'U lekarza zauważyłem, że mam dziurę w *skarpetce*. Lekarz też miał.',
        'У врача я заметил, что у меня дырка в носке. У врача тоже была.',
        'At the doctor’s I noticed a hole in my sock. The doctor had one too.',
      ],
      [
        'Weź w góry grube *skarpetki*, na szlaku jest mokro.',
        'Возьми в горы толстые носки, на тропе мокро.',
        'Take thick socks to the mountains, the trail is wet.',
      ],
    ],
    [
      ['*skarpetki* nie do pary', 'носки из разных пар', 'odd socks'],
      ['bawełniane *skarpetki*', 'хлопковые носки', 'cotton socks'],
    ],
    [
      'Nosek – это «носик», а не «носок». Большой толстый носок – skarpeta, в ней прячут и деньги от банка: w skarpecie.',
      'A big thick one is skarpeta. People who don’t trust banks keep their money w skarpecie.',
    ]
  ),
  schludny: page(
    [
      'Czysty, uprasowany, uczesany, wszystko na swoim miejscu. Niekoniecznie elegancki.',
      'Чистый, отглаженный, причёсанный, всё на своих местах. Не обязательно нарядный.',
      'Clean, ironed, combed, everything in its place. Not necessarily smart.',
    ],
    [
      ['*schludny* wygląd', 'опрятный внешний вид', 'a neat appearance'],
      ['*schludna* fryzura', 'аккуратная причёска', 'a neat haircut'],
      ['*schludne* mieszkanie', 'чистенькая квартира', 'a neat flat'],
      ['*schludniejszy* niż zwykle', 'опрятнее, чем обычно', 'neater than usual'],
    ],
    [
      [
        'Szukamy kelnera. Mile widziane doświadczenie i *schludny* wygląd.',
        'Ищем официанта. Приветствуются опыт и опрятный внешний вид.',
        'We’re looking for a waiter. Experience and a neat appearance are welcome.',
      ],
      [
        'Pokój był mały, ale *schludny*, z oknem na park.',
        'Комната была маленькая, но чистая и аккуратная, с окном в парк.',
        'The room was small but neat, with a window onto the park.',
      ],
      [
        'Przed wizytą mamy poprosiłem Dzejsona o coś *schludnego*. Wyszedłem z irokezem.',
        'Перед приездом мамы я попросил Джейсона сделать что-нибудь аккуратное. Вышел с ирокезом.',
        'Before Mum’s visit I asked Dzejson for something neat. I walked out with a mohican.',
      ],
    ],
    [
      ['*schludny* strój', 'опрятная одежда', 'neat clothes'],
      ['czysty i *schludny*', 'чистый и опрятный', 'clean and tidy'],
    ],
    [
      'Не путать со schudnąć, «похудеть»: там нет l. Противоположность schludny – niechlujny.',
      'Don’t mix it up with schudnąć, to lose weight. The opposite of schludny is niechlujny, scruffy.',
    ]
  ),
};
