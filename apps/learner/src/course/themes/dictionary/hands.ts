import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  położyć: page(
    [
      'Umieścić coś tak, żeby leżało.',
      'Пристроить вещь так, чтобы она лежала, а не стояла и не висела.',
      'To put something somewhere so that it lies flat.',
    ],
    [
      ['*połóż* to na stole', 'положи это на стол', 'put it on the table'],
      [
        '*kładę* telefon obok łóżka',
        'я кладу телефон рядом с кроватью',
        'I put my phone by the bed',
      ],
      [
        'nie *kładź* butów na krześle',
        'не клади обувь на стул',
        'don’t put your shoes on the chair',
      ],
      ['*położył* klucze na półce', 'он положил ключи на полку', 'he put the keys on the shelf'],
      ['*położę* dziecko spać', 'уложу ребёнка спать', 'I’ll put the child to bed'],
    ],
    [
      [
        'Pan Rudek *położył* sobie gazetę na twarzy i oznajmił, że czyta.',
        'Рудек положил газету на лицо и объявил, что читает.',
        'Rudek laid the newspaper over his face and announced that he was reading.',
      ],
      [
        'Gdzie mam *położyć* te ręczniki?',
        'Куда мне положить эти полотенца?',
        'Where shall I put these towels?',
      ],
      [
        'Zawsze *kładziemy* pocztę na szafce przy drzwiach.',
        'Мы всегда кладём почту на тумбочку у двери.',
        'We always put the post on the cabinet by the door.',
      ],
    ],
    [
      ['*położyć* kafelki', 'положить плитку', 'to lay tiles'],
      ['*kłaść* się wcześnie', 'ложиться рано', 'to go to bed early'],
    ],
    [
      'По-русски «куда»: положить на стол. А по-польски обычно «где», в местном падеже: położyć na stole, położyć na półce.',
      'Polish usually says where the thing ends up lying, in the locative: położyć na stole, położyć na półce.',
    ]
  ),
  postawić: page(
    [
      'Umieścić coś tak, żeby stało.',
      'Пристроить вещь так, чтобы она стояла: чашку, вазу, шкаф.',
      'To put something so that it stands: a cup, a vase, a wardrobe.',
    ],
    [
      ['*postaw* to na podłodze', 'поставь это на пол', 'put it on the floor'],
      [
        '*stawiam* rower przy ścianie',
        'я ставлю велосипед у стены',
        'I stand my bike against the wall',
      ],
      [
        '*postawiła* wazon na oknie',
        'она поставила вазу на окно',
        'she put the vase on the windowsill',
      ],
      ['gdzie *postawimy* szafę?', 'куда мы поставим шкаф?', 'where shall we put the wardrobe?'],
      ['dziś ja *stawiam*', 'сегодня я угощаю', 'it’s on me today'],
    ],
    [
      [
        'Teodor *stawia* kubki w szafce uchem w prawo, wszystkie bez wyjątku.',
        'Теодор ставит кружки в шкаф ручкой вправо, все до единой.',
        'Teodor puts his mugs in the cupboard with the handle to the right, every single one.',
      ],
      [
        'Nie *stawiaj* walizki w przejściu.',
        'Не ставь чемодан в проходе.',
        'Don’t stand your suitcase in the aisle.',
      ],
      [
        'Karolina zdała egzamin i obiecała, że *postawi* wszystkim lody.',
        'Каролина сдала экзамен и пообещала, что угостит всех мороженым.',
        'Karolina passed her exam and promised to treat everybody to ice cream.',
      ],
    ],
    [
      ['*postawić* komuś kawę', 'угостить кого-то кофе', 'to buy somebody a coffee'],
      ['*stawiać* pytanie', 'ставить вопрос', 'to pose a question'],
    ],
    [
      'Postawić komuś obiad – это не подать на стол, а угостить и заплатить за него.',
      'Postawić komuś obiad is not about serving it: it means paying for their lunch.',
    ]
  ),
  powiesić: page(
    [
      'Umieścić coś tak, żeby wisiało.',
      'Пристроить вещь так, чтобы она висела: на крючке, гвозде или верёвке.',
      'To put something so that it hangs: on a hook, a nail or a line.',
    ],
    [
      ['*powieś* kurtkę', 'повесь куртку', 'hang your jacket up'],
      [
        '*wieszam* pranie na balkonie',
        'я вешаю бельё на балконе',
        'I hang the washing on the balcony',
      ],
      [
        '*powiesiła* lampę nad stołem',
        'она повесила лампу над столом',
        'she hung a lamp over the table',
      ],
      ['trzeba *powiesić* firanki', 'надо повесить занавески', 'the net curtains need hanging'],
      ['gdzie *powiesimy* lustro?', 'куда мы повесим зеркало?', 'where shall we hang the mirror?'],
    ],
    [
      [
        'Dzejson *powiesił* w salonie fryzjerskim zdjęcie swoich bicepsów, podobno dla dekoracji.',
        'Джейсон повесил в парикмахерской фото своих бицепсов, говорит, для красоты.',
        'Dzejson hung a photo of his biceps in the salon, purely as decoration, he says.',
      ],
      [
        '*Powiesisz* ręczniki, kiedy pralka skończy?',
        'Повесишь полотенца, когда машинка достирает?',
        'Will you hang up the towels when the machine finishes?',
      ],
      [
        'Nie *wieszaj* mokrych skarpetek na kaloryferze w salonie.',
        'Не вешай мокрые носки на батарею в гостиной.',
        'Don’t hang wet socks on the radiator in the living room.',
      ],
    ],
    [
      ['*wieszać* pranie', 'развешивать бельё', 'to hang out the washing'],
      ['*powiesić* coś na ścianie', 'повесить что-то на стену', 'to hang something on the wall'],
    ]
  ),
  trzymać: page(
    [
      'Mieć coś w ręce i nie puszczać.',
      'Когда вещь в руке и её не отпускают. А ещё это значит хранить где-то.',
      'To have something in your hand and not let go. Also to store it somewhere.',
    ],
    [
      ['*trzymaj* mocno', 'держи крепко', 'hold on tight'],
      ['*potrzymaj* mi kurtkę', 'подержи мою куртку', 'hold my jacket for me'],
      [
        'mleko *trzymamy* w lodówce',
        'молоко мы держим в холодильнике',
        'we keep milk in the fridge',
      ],
      ['*trzymała* dziecko za rękę', 'она держала ребёнка за руку', 'she held the child’s hand'],
      [
        '*trzymam* za ciebie kciuki',
        'держу за тебя кулаки',
        'I’m keeping my fingers crossed for you',
      ],
    ],
    [
      [
        'Szarlotka *trzyma* przepisy w pudełku po butach i niczego nie może tam znaleźć.',
        'Шарлотка хранит рецепты в коробке из-под обуви и ничего не может там найти.',
        'Szarlotka keeps her recipes in a shoebox and can’t find a thing in it.',
      ],
      [
        'W autobusie *trzymaj* się poręczy.',
        'В автобусе держись за поручень.',
        'Hold the handrail on the bus.',
      ],
      [
        '*Potrzymam* drzwi, a wy wnoście tę kanapę.',
        'Я подержу дверь, а вы заносите диван.',
        'I’ll hold the door while you carry that sofa in.',
      ],
    ],
    [
      ['*trzymać* kciuki', 'болеть за кого-то, держать кулаки', 'to keep one’s fingers crossed'],
      ['*trzymać* się za ręce', 'держаться за руки', 'to hold hands'],
    ],
    [
      'За удачу поляки держат большие пальцы: trzymam kciuki. А «держись!» на прощание – trzymaj się!',
      'Poles keep their thumbs, not crossed fingers: trzymam kciuki. Trzymaj się! also means “take care”.',
    ]
  ),
  podnieść: page(
    [
      'Przenieść coś z dołu do góry.',
      'Переместить снизу вверх: перчатку с пола, руку на уроке или цену в магазине.',
      'To move something upwards: a glove off the floor, your hand in class or a price.',
    ],
    [
      ['*podnieś* to z podłogi', 'подними это с пола', 'pick that up off the floor'],
      ['*podnoszę* rękę', 'я поднимаю руку', 'I put my hand up'],
      ['*podniósł* głowę znad książki', 'он поднял голову от книги', 'he looked up from his book'],
      ['znowu *podnieśli* czynsz', 'опять подняли квартплату', 'they’ve put the rent up again'],
      ['nie *podnoś* głosu', 'не повышай голос', 'don’t raise your voice'],
    ],
    [
      [
        'Profesor *podniósł* z chodnika guzik i dopiero w domu odkrył, że własny.',
        'Профессор поднял с тротуара пуговицу и только дома обнаружил, что она его собственная.',
        'The professor picked a button up off the pavement and found out at home it was his own.',
      ],
      [
        'Kto jest za, niech *podniesie* rękę.',
        'Кто за, пусть поднимет руку.',
        'All those in favour, raise your hands.',
      ],
      [
        'Tego pudła sama nie *podniosę*, pomożesz mi?',
        'Эту коробку мне не поднять, поможешь?',
        'I can’t lift this box on my own, will you help me?',
      ],
    ],
    [
      ['*podnieść* cenę', 'поднять цену', 'to raise a price'],
      ['*podnosić* ciężary', 'поднимать тяжести', 'to lift weights'],
    ],
    [
      'Ответить на звонок – odebrać telefon. А podnieść telefon – это просто поднять его, например с пола.',
      'To answer a call is odebrać telefon. Podnieść telefon is just picking the thing up, off the floor for instance.',
    ]
  ),
  upuścić: page(
    [
      'Niechcący wypuścić coś z ręki, tak że spada.',
      'Нечаянно выпустить из рук, и вещь летит вниз.',
      'To let something slip out of your hand by accident, so that it falls.',
    ],
    [
      ['nie *upuść* tego', 'не урони это', 'don’t drop it'],
      ['*upuściłam* widelec', 'я уронила вилку', 'I’ve dropped my fork'],
      ['ciągle coś *upuszczam*', 'я вечно что-нибудь роняю', 'I keep dropping things'],
      [
        '*upuścisz* i po telefonie',
        'уронишь – и конец телефону',
        'drop it and that’s the end of the phone',
      ],
    ],
    [
      [
        'Bociana *upuściła* mikrofon, ale i tak było ją słychać w ostatnim rzędzie.',
        'Бочана уронила микрофон, но её всё равно было слышно в последнем ряду.',
        'Bociana dropped the microphone, but you could still hear her in the back row.',
      ],
      [
        'Przepraszam, chyba pan coś *upuścił*.',
        'Извините, вы, кажется, что-то уронили.',
        'Excuse me, I think you’ve dropped something.',
      ],
      [
        'Niosę jajka, więc nie mów nic śmiesznego, bo je *upuszczę*.',
        'Я несу яйца, так что не смеши меня, а то уроню.',
        'I’m carrying eggs, so don’t say anything funny or I’ll drop them.',
      ],
    ],
    [
      ['*upuścić* na podłogę', 'уронить на пол', 'to drop on the floor'],
      ['*upuścić* z rąk', 'выронить из рук', 'to let slip from your hands'],
    ],
    [
      'Upuścić – только то, что было в руках. Уронить вазу со стола локтем – zrzucić, опрокинуть стул – przewrócić.',
      'Upuścić is for things you were holding. Knocking a vase off a table is zrzucić, knocking a chair over is przewrócić.',
    ]
  ),
  zdjąć: page(
    [
      'Usunąć coś z siebie albo z miejsca, gdzie wisi lub stoi.',
      'Убрать что-то с себя, со стены или с верхней полки.',
      'To remove something from yourself, from a wall or from a high shelf.',
    ],
    [
      ['*zdejmij* płaszcz', 'сними пальто', 'take your coat off'],
      ['*zdejmuję* okulary', 'я снимаю очки', 'I take my glasses off'],
      ['*zdjęła* obraz ze ściany', 'она сняла картину со стены', 'she took the picture down'],
      ['proszę nie *zdejmować* maski', 'пожалуйста, не снимайте маску', 'please keep your mask on'],
      [
        '*zdejmiesz* mi ten karton?',
        'снимешь мне эту коробку?',
        'will you get that box down for me?',
      ],
    ],
    [
      [
        'Teodor *zdejmuje* zegarek tylko po to, żeby sprawdzić, czy dobrze chodzi.',
        'Теодор снимает часы только для того, чтобы проверить, точно ли они идут.',
        'Teodor only takes his watch off to check that it’s keeping good time.',
      ],
      [
        'U nas w domu nie każemy gościom *zdejmować* butów.',
        'У нас дома гостей не заставляют разуваться.',
        'In our house we don’t make guests take their shoes off.',
      ],
      [
        'Pan Rudek *zdjął* dzwonek z drzwi i nareszcie miał swoją ciszę.',
        'Рудек снял с двери звонок и наконец получил свою тишину.',
        'Rudek took the bell off his door and at last had his peace and quiet.',
      ],
    ],
    [
      ['*zdjąć* kurtkę', 'снять куртку', 'to take off a jacket'],
      ['*zdjąć* garnek z ognia', 'снять кастрюлю с огня', 'to take a pot off the heat'],
    ],
    [
      'Снять квартиру – wynająć, снять деньги – wypłacić. А сфотографировать – zrobić zdjęcie.',
      'Zdjąć isn’t for taking photos: that’s zrobić zdjęcie, even though zdjęcie means a photo.',
    ]
  ),
  włożyć: page(
    [
      'Umieścić coś w środku. O ubraniu znaczy też: założyć.',
      'Поместить что-то внутрь: в сумку, ящик, карман. Об одежде – ещё и надеть.',
      'To put something inside a bag, a drawer or a pocket. With clothes it also means to put on.',
    ],
    [
      ['*włóż* to do torby', 'положи это в сумку', 'put it in the bag'],
      [
        '*wkładam* kartę do bankomatu',
        'я вставляю карту в банкомат',
        'I put my card into the cash machine',
      ],
      [
        '*włożyła* list do koperty',
        'она вложила письмо в конверт',
        'she put the letter in an envelope',
      ],
      [
        'nie *wkładaj* rąk do kieszeni',
        'не суй руки в карманы',
        'don’t put your hands in your pockets',
      ],
      ['*włożę* coś ciepłego', 'надену что-нибудь тёплое', 'I’ll put something warm on'],
    ],
    [
      [
        'Czy mogę *włożyć* plecak na górną półkę?',
        'Можно положить рюкзак на верхнюю полку?',
        'May I put my rucksack on the top shelf?',
      ],
      [
        'Karolina *wkłada* dużo serca w swoje audycje, nawet te o nawozach.',
        'Каролина вкладывает душу в свои передачи, даже в передачи об удобрениях.',
        'Karolina puts her heart into her shows, even the ones about fertiliser.',
      ],
      [
        'Szarlotka *włożyła* ciasto do piekarnika i zabroniła wszystkim otwierać drzwiczki.',
        'Шарлотка поставила пирог в духовку и запретила всем открывать дверцу.',
        'Szarlotka put the cake in the oven and forbade everyone to open the door.',
      ],
    ],
    [
      ['*włożyć* dużo pracy', 'вложить много труда', 'to put in a lot of work'],
      ['*włożyć* sweter', 'надеть свитер', 'to put on a sweater'],
    ],
    [
      'Włożyć – это и «надеть»: włóż czapkę значит «надень шапку».',
      'Włożyć also means to put on clothes: włóż czapkę is “put your hat on”.',
    ]
  ),
  wyjąć: page(
    [
      'Zabrać coś ze środka.',
      'Извлечь то, что лежит внутри: из сумки, кармана, духовки.',
      'To get something out of where it is: a bag, a pocket, the oven.',
    ],
    [
      ['*wyjmij* ręce z kieszeni', 'вынь руки из карманов', 'take your hands out of your pockets'],
      [
        '*wyjmuję* mięso z zamrażarki',
        'я достаю мясо из морозилки',
        'I’m getting the meat out of the freezer',
      ],
      ['*wyjął* portfel', 'он достал кошелёк', 'he took out his wallet'],
      [
        '*wyjęła* ciasto z piekarnika',
        'она вынула пирог из духовки',
        'she took the cake out of the oven',
      ],
      [
        '*wyjmiesz* naczynia ze zmywarki?',
        'вытащишь посуду из посудомойки?',
        'will you empty the dishwasher?',
      ],
    ],
    [
      [
        'Proszę *wyjąć* laptop z plecaka i położyć go osobno.',
        'Достаньте, пожалуйста, ноутбук из рюкзака и положите отдельно.',
        'Please take your laptop out of your rucksack and put it down separately.',
      ],
      [
        'Dzejson *wyjął* z torby grzebień, hantle i kanapkę, właśnie w tej kolejności.',
        'Джейсон вынул из сумки расчёску, гантели и бутерброд, именно в таком порядке.',
        'Dzejson took a comb, dumbbells and a sandwich out of his bag, in that order.',
      ],
      [
        '*Wyjmuj* pranie od razu, to nie trzeba będzie prasować.',
        'Вынимай бельё сразу, тогда и гладить не придётся.',
        'Take the washing out straight away and you won’t have to iron it.',
      ],
    ],
    [
      ['*wyjąć* pranie z pralki', 'вынуть бельё из стиралки', 'to take washing out of the machine'],
      ['*wyjąć* klucze z torby', 'достать ключи из сумки', 'to get the keys out of a bag'],
    ]
  ),
  przykryć: page(
    [
      'Położyć coś na wierzchu, żeby osłonić to, co jest pod spodem.',
      'Положить сверху крышку, плед или ткань, чтобы защитить то, что внизу.',
      'To put a lid, a blanket or a cloth over something to protect it.',
    ],
    [
      ['*przykryj* garnek', 'накрой кастрюлю', 'put the lid on the pot'],
      [
        '*przykrywam* ciasto ściereczką',
        'я накрываю тесто полотенцем',
        'I cover the dough with a tea towel',
      ],
      [
        '*przykryła* dziecko kocem',
        'она укрыла ребёнка пледом',
        'she put a blanket over the child',
      ],
      ['śnieg *przykrył* chodniki', 'снег укрыл тротуары', 'snow covered the pavements'],
      [
        '*przykryjemy* meble folią',
        'накроем мебель плёнкой',
        'we’ll cover the furniture with plastic sheeting',
      ],
    ],
    [
      [
        'Przed malowaniem *przykryjcie* podłogę gazetami.',
        'Перед покраской застелите пол газетами.',
        'Cover the floor with newspapers before you paint.',
      ],
      [
        'Pan Rudek *przykrył* się kocem po same uszy i udawał, że nie ma go w domu.',
        'Рудек накрылся пледом по самые уши и сделал вид, что его нет дома.',
        'Rudek pulled the blanket up to his ears and pretended he wasn’t in.',
      ],
      [
        'Na noc zawsze *przykrywamy* klatkę papugi, żeby nie komentowała.',
        'На ночь мы всегда накрываем клетку с попугаем, чтобы он ничего не комментировал.',
        'We always cover the parrot’s cage at night so that it stops commenting.',
      ],
    ],
    [
      ['*przykryć* pokrywką', 'накрыть крышкой', 'to put a lid on'],
      ['*przykryć* się kołdrą', 'укрыться одеялом', 'to pull the duvet over yourself'],
    ],
    [
      'Накрыть на стол – nakryć do stołu. Przykryć – это положить что-то сверху, чтобы закрыть.',
      'Laying the table is nakryć do stołu. Przykryć means putting something over a thing to cover it.',
    ]
  ),
  owinąć: page(
    [
      'Otoczyć coś dookoła papierem albo materiałem.',
      'Обвить что-то бумагой, тканью или шарфом со всех сторон.',
      'To put paper or cloth all the way round something.',
    ],
    [
      ['*owiń* to folią', 'оберни это плёнкой', 'wrap it in film'],
      [
        '*owijam* kanapki papierem',
        'я заворачиваю бутерброды в бумагу',
        'I wrap the sandwiches in paper',
      ],
      ['*owinęła* szyję szalikiem', 'она обмотала шею шарфом', 'she wound a scarf round her neck'],
      ['*owinął* się ręcznikiem', 'он обернулся полотенцем', 'he wrapped a towel round himself'],
      ['czym to *owiniemy*?', 'во что мы это завернём?', 'what shall we wrap it in?'],
    ],
    [
      [
        'Szarlotka *owinęła* ciasto ściereczką, żeby dojechało ciepłe.',
        'Шарлотка укутала пирог полотенцем, чтобы довезти тёплым.',
        'Szarlotka wrapped the cake in a tea towel so that it would arrive warm.',
      ],
      [
        'Na zimę *owiń* kran w ogrodzie starym kocem.',
        'На зиму замотай садовый кран старым одеялом.',
        'Wrap an old blanket round the garden tap for the winter.',
      ],
      [
        'Ta mała *owinęła* sobie dziadka wokół palca w jedno popołudnie.',
        'Эта малышка за один день стала вить из дедушки верёвки.',
        'It took that little girl one afternoon to wrap her grandpa round her finger.',
      ],
    ],
    [
      ['*owinąć* w papier', 'завернуть в бумагу', 'to wrap in paper'],
      [
        '*owinąć* sobie kogoś wokół palca',
        'вить из кого-то верёвки',
        'to wrap somebody round your finger',
      ],
    ]
  ),
  związać: page(
    [
      'Złączyć coś sznurkiem albo wstążką, żeby się nie rozpadło.',
      'Стянуть верёвкой или лентой, чтобы не распалось.',
      'To fasten things with string or ribbon so that they stay together.',
    ],
    [
      ['*zwiąż* to sznurkiem', 'перевяжи это верёвкой', 'tie it up with string'],
      ['*wiążę* krawat', 'я завязываю галстук', 'I’m tying my tie'],
      [
        '*związała* włosy gumką',
        'она стянула волосы резинкой',
        'she tied her hair back with a band',
      ],
      [
        '*związali* kartony w paczkę',
        'они связали картонки в пачку',
        'they tied the cardboard into a bundle',
      ],
      [
        'ledwo *wiążemy* koniec z końcem',
        'мы еле сводим концы с концами',
        'we can barely make ends meet',
      ],
    ],
    [
      [
        'Kwiaciarka *związała* tulipany żółtą wstążką.',
        'Цветочница перевязала тюльпаны жёлтой лентой.',
        'The florist tied the tulips with a yellow ribbon.',
      ],
      [
        'Dzejson długo *wiązał* krawat, a w końcu włożył muszkę na gumce.',
        'Джейсон долго завязывал галстук, а в итоге надел бабочку на резинке.',
        'Dzejson struggled with his tie for ages and then put on a bow tie on elastic.',
      ],
      [
        '*Zwiąż* czymś te kable, bo ciągle się o nie potykam.',
        'Свяжи чем-нибудь эти провода, а то я всё время о них спотыкаюсь.',
        'Tie those cables together with something, I keep tripping over them.',
      ],
    ],
    [
      ['*wiązać* koniec z końcem', 'сводить концы с концами', 'to make ends meet'],
      ['*związać* włosy', 'завязать волосы', 'to tie your hair back'],
    ],
    [
      'Вязать на спицах – не wiązać, а robić na drutach.',
      'Knitting is robić na drutach: wiązać is about tying.',
    ]
  ),
  połączyć: page(
    [
      'Sprawić, że dwie rzeczy są razem albo mają ze sobą kontakt.',
      'Сделать так, чтобы две вещи стали одним целым или были связаны.',
      'To make two things one, or to give them a link with each other.',
    ],
    [
      ['*połącz* te dwa kable', 'соедини эти два провода', 'connect these two cables'],
      ['coś nas *łączy*', 'нас кое-что объединяет', 'we have something in common'],
      [
        '*połączyła* pracę z nauką',
        'она совместила работу с учёбой',
        'she combined work with study',
      ],
      [
        '*połączę* panią z kierownikiem',
        'соединю вас с начальником',
        'I’ll put you through to the manager',
      ],
      ['*połączyli* dwie firmy', 'две фирмы объединили', 'they merged the two companies'],
    ],
    [
      [
        'Ta linia kolejowa *łączy* lotnisko z centrum miasta.',
        'Эта железнодорожная ветка связывает аэропорт с центром города.',
        'This railway line links the airport with the city centre.',
      ],
      [
        'Profesor *połączył* telefon z drukarką i przez godzinę czekał, aż odbierze.',
        'Профессор соединил телефон с принтером и целый час ждал, когда тот возьмёт трубку.',
        'The professor connected his phone to the printer and waited an hour for it to answer.',
      ],
      [
        '*Połącz* mąkę z jajkami i mieszaj, aż znikną grudki.',
        'Соедини муку с яйцами и мешай, пока не разойдутся комки.',
        'Combine the flour with the eggs and stir until the lumps are gone.',
      ],
    ],
    [
      [
        '*łączyć* przyjemne z pożytecznym',
        'сочетать приятное с полезным',
        'to mix business with pleasure',
      ],
      ['*łączyć* się z internetem', 'подключаться к интернету', 'to connect to the internet'],
    ]
  ),
  podzielić: page(
    [
      'Zrobić z jednej całości kilka części.',
      'Сделать из целого несколько частей: пирог, расходы, работу.',
      'To make several parts out of a whole: a cake, the costs, the work.',
    ],
    [
      ['*podziel* ciasto na pół', 'раздели пирог пополам', 'cut the cake in half'],
      [
        '*dzielimy* rachunek na dwoje',
        'мы делим счёт на двоих',
        'we split the bill between the two of us',
      ],
      ['*podzielili* się pracą', 'они распределили работу', 'they shared out the work'],
      [
        '*podzielę* się z tobą kanapką',
        'я поделюсь с тобой бутербродом',
        'I’ll share my sandwich with you',
      ],
      ['dwanaście *dzieli* się przez trzy', 'двенадцать делится на три', 'twelve divides by three'],
    ],
    [
      [
        'Teodor *podzielił* czekoladę od linijki i nikt nie odważył się dyskutować.',
        'Теодор разделил шоколадку по линейке, и никто не решился спорить.',
        'Teodor divided the chocolate with a ruler, and nobody dared to argue.',
      ],
      [
        'Autorka *dzieli* książkę na trzy części.',
        'Писательница делит книгу на три части.',
        'The author divides the book into three parts.',
      ],
      [
        '*Podziel* się z nami tym przepisem, bo zupa była świetna.',
        'Поделись с нами этим рецептом, суп был отличный.',
        'Do share that recipe with us, the soup was great.',
      ],
    ],
    [
      [
        '*dzielić* mieszkanie z kimś',
        'снимать квартиру на пару с кем-то',
        'to share a flat with somebody',
      ],
      [
        '*podzielić* się opłatkiem',
        'преломить облатку в сочельник',
        'to share the Christmas wafer',
      ],
    ],
    [
      'Поделиться чем-то – podzielić się czymś, в творительном: podziel się czekoladą.',
      'What you share goes in the instrumental: podziel się czekoladą.',
    ]
  ),
  podrzeć: page(
    [
      'Zniszczyć papier albo materiał, rozrywając go na części.',
      'Уничтожить бумагу или ткань, разрывая на части. Одежду – протереть до дыр.',
      'To destroy paper or cloth by pulling it apart. With clothes, to wear into holes.',
    ],
    [
      ['*podrzyj* ten rachunek', 'порви этот счёт', 'tear that bill up'],
      [
        '*drę* stare wyciągi z banku',
        'я рву старые банковские выписки',
        'I tear up old bank statements',
      ],
      [
        '*podarłam* spodnie na płocie',
        'я порвала брюки о забор',
        'I tore my trousers on the fence',
      ],
      [
        'dziecko szybko *drze* buty',
        'ребёнок быстро снашивает обувь',
        'the child wears out shoes fast',
      ],
      ['koszula się *podarła*', 'рубашка порвалась', 'the shirt got torn'],
    ],
    [
      [
        'Bociana *podarła* złą recenzję, a potem posklejała, żeby przeczytać jeszcze raz.',
        'Бочана порвала плохую рецензию, а потом склеила, чтобы перечитать.',
        'Bociana tore up the bad review, then taped it together to read it again.',
      ],
      [
        'Nie *drzyj* tej koperty, w środku jest jeszcze bilet.',
        'Не рви конверт, там ещё лежит билет.',
        'Don’t tear the envelope, there’s still a ticket inside.',
      ],
      [
        'Zanim wyrzucisz stare dokumenty, *podrzyj* je na małe kawałki.',
        'Прежде чем выбросить старые документы, порви их на мелкие клочки.',
        'Before you throw old documents away, tear them into small pieces.',
      ],
    ],
    [
      ['*podrzeć* na strzępy', 'изорвать в клочья', 'to tear to shreds'],
      ['*podrzeć* rajstopy', 'порвать колготки', 'to ladder your tights'],
    ],
    [
      'Не всё, что «рвётся», по-польски drze się. Нитка или верёвка – pęka, цветы не рвут этим глаголом, а zrywają.',
      'Drzeć is for paper and cloth. A thread or a rope pęka, and picking flowers is zrywać kwiaty.',
    ]
  ),
  dotknąć: page(
    [
      'Położyć na czymś rękę albo palec, choćby na chwilę.',
      'Коснуться чего-то рукой или пальцем, пусть и на секунду.',
      'To put your hand or finger on something, even for a moment.',
    ],
    [
      ['nie *dotykaj* żelazka', 'не трогай утюг', 'don’t touch the iron'],
      ['*dotknij* ekranu', 'коснитесь экрана', 'touch the screen'],
      ['*dotknęła* materiału', 'она пощупала ткань', 'she felt the fabric'],
      [
        'ledwo *dotknąłem* i spadło',
        'я еле дотронулся, а оно упало',
        'I barely touched it and it fell',
      ],
      ['*dotykam* nogami dna', 'я достаю ногами до дна', 'my feet touch the bottom'],
    ],
    [
      [
        'W muzeum nie wolno *dotykać* eksponatów.',
        'В музее нельзя трогать экспонаты руками.',
        'You mustn’t touch the exhibits in a museum.',
      ],
      [
        'Dzejson *dotknął* moich włosów i długo milczał.',
        'Джейсон потрогал мои волосы и долго молчал.',
        'Dzejson touched my hair and was silent for a long while.',
      ],
      [
        'Wystarczy *dotknąć* czytnika kartą i zapłacone.',
        'Достаточно приложить карту к терминалу, и оплачено.',
        'Just tap the reader with your card and it’s paid.',
      ],
    ],
    [
      ['*dotknąć* dłonią', 'коснуться ладонью', 'to touch with your hand'],
      [
        'problem, który *dotyka* wielu osób',
        'проблема, которая касается многих',
        'a problem that affects many people',
      ],
    ],
    [
      'Здесь нет предлога: дотронуться до стены – dotknąć ściany, в родительном.',
      'No preposition, just the genitive: dotknąć ściany.',
    ]
  ),
  nacisnąć: page(
    [
      'Przycisnąć coś palcem albo nogą, żeby zadziałało.',
      'Надавить пальцем или ногой, чтобы что-то сработало.',
      'To push with a finger or foot so that something works.',
    ],
    [
      ['*naciśnij* zielony przycisk', 'нажми зелёную кнопку', 'press the green button'],
      ['*naciskam* klamkę', 'я нажимаю на ручку двери', 'I press down the door handle'],
      ['*nacisnęła* dzwonek', 'она позвонила в дверь', 'she pressed the doorbell'],
      ['nie *naciskaj* na mnie', 'не дави на меня', 'don’t pressure me'],
      ['jak *naciśniesz*, to zapiszczy', 'если нажмёшь, запищит', 'it’ll beep if you press it'],
    ],
    [
      [
        'Pan Rudek *nacisnął* hamulec, bo gołąb wyraźnie miał pierwszeństwo.',
        'Рудек нажал на тормоз: голубь явно считал, что дорога его.',
        'Rudek braked, because the pigeon clearly had right of way.',
      ],
      [
        'Żeby otworzyć drzwi w tramwaju, trzeba *nacisnąć* przycisk.',
        'Чтобы открыть дверь в трамвае, нужно нажать кнопку.',
        'You have to press the button to open the tram door.',
      ],
      [
        'Sprzedawca mocno *naciskał*, więc nic nie kupiliśmy.',
        'Продавец так настойчиво давил, что мы ничего не купили.',
        'The salesman pushed so hard that we bought nothing at all.',
      ],
    ],
    [
      ['*nacisnąć* guzik', 'нажать кнопку', 'to press a button'],
      ['*nacisnąć* pedał', 'нажать на педаль', 'to step on a pedal'],
    ],
    [
      'Кнопку обычно нажимают без предлога: nacisnąć guzik. А naciskać na kogoś – это уже давить на человека.',
      'A button normally takes no preposition: nacisnąć guzik. Naciskać na kogoś means to pressure somebody.',
    ]
  ),
  pomachać: page(
    [
      'Poruszać ręką w powietrzu, na przykład na powitanie albo pożegnanie.',
      'Подвигать рукой в воздухе, например здороваясь или прощаясь.',
      'To move your hand in the air, to say hello or goodbye.',
    ],
    [
      ['*pomachaj* babci', 'помаши бабушке', 'wave to grandma'],
      ['*macham* na taksówkę', 'я машу такси', 'I’m flagging down a taxi'],
      ['*machała* chusteczką', 'она махала платочком', 'she was waving a handkerchief'],
      ['pies *macha* ogonem', 'собака виляет хвостом', 'the dog is wagging its tail'],
      [
        '*pomachali* nam z balkonu',
        'они помахали нам с балкона',
        'they waved to us from the balcony',
      ],
    ],
    [
      [
        'Dzieci *machają* każdemu pociągowi, a maszynista czasem odpowiada.',
        'Дети машут каждому поезду, и машинист иногда отвечает.',
        'The children wave at every train, and sometimes the driver waves back.',
      ],
      [
        'Jak mnie zobaczysz w tłumie, to *pomachaj*.',
        'Увидишь меня в толпе – помаши.',
        'If you spot me in the crowd, give me a wave.',
      ],
      [
        'Bociana *pomachała* publiczności i została jeszcze na pięć bisów, o które nikt nie prosił.',
        'Бочана помахала публике и осталась ещё на пять номеров на бис, о которых никто не просил.',
        'Bociana waved to the audience and stayed for five encores nobody had asked for.',
      ],
    ],
    [
      ['*machać* ręką na pożegnanie', 'махать на прощание', 'to wave goodbye'],
      ['*machać* do kogoś', 'махать кому-то', 'to wave at somebody'],
    ],
    [
      'Кому – двумя способами: machać komuś или machać do kogoś. А такси останавливают с na: machać na taksówkę.',
      'Two patterns are right: machać komuś and machać do kogoś. Flagging down a taxi is machać na taksówkę.',
    ]
  ),
  wskazać: page(
    [
      'Pokazać coś palcem albo powiedzieć, o które chodzi.',
      'Показать пальцем или назвать, что именно имеется в виду.',
      'To point at something, or to say which one you mean.',
    ],
    [
      ['*wskaż* właściwą odpowiedź', 'отметьте правильный ответ', 'choose the correct answer'],
      ['strzałka *wskazuje* wyjście', 'стрелка указывает на выход', 'the arrow shows the way out'],
      [
        '*wskazała* na mapie nasz hotel',
        'она показала на карте наш отель',
        'she pointed out our hotel on the map',
      ],
      ['zegar *wskazywał* północ', 'часы показывали полночь', 'the clock said midnight'],
      [
        'wszystko *wskazuje* na deszcz',
        'всё говорит о том, что будет дождь',
        'everything points to rain',
      ],
    ],
    [
      [
        'Świadek miał *wskazać* złodzieja, a wskazał policjanta.',
        'Свидетель должен был указать на вора, а показал на полицейского.',
        'The witness was meant to point out the thief and pointed at the policeman.',
      ],
      [
        'Czy może mi pani *wskazać* drogę na dworzec?',
        'Не подскажете, как пройти на вокзал?',
        'Could you tell me the way to the station?',
      ],
      [
        'Termometr za oknem *wskazuje* minus piętnaście.',
        'Термометр за окном показывает минус пятнадцать.',
        'The thermometer outside says minus fifteen.',
      ],
    ],
    [
      ['*wskazać* palcem', 'показать пальцем', 'to point a finger'],
      ['*wskazać* drogę', 'указать дорогу', 'to show the way'],
    ]
  ),
  nalać: page(
    [
      'Sprawić, żeby płyn znalazł się w szklance, misce albo wannie.',
      'Сделать так, чтобы жидкость оказалась в чашке, миске или ванне.',
      'To make a liquid flow into a cup, a bowl or a bath.',
    ],
    [
      ['*nalej* mi wody', 'налей мне воды', 'pour me some water'],
      [
        '*nalewam* zupę do talerzy',
        'я разливаю суп по тарелкам',
        'I’m ladling the soup into the plates',
      ],
      ['*nalała* dziecku soku', 'она налила ребёнку сока', 'she poured the child some juice'],
      ['*nalejesz* paliwa po drodze?', 'заправишься по дороге?', 'will you fill up on the way?'],
      ['nie *nalewaj* po sam brzeg', 'не наливай до краёв', 'don’t fill it to the brim'],
    ],
    [
      [
        'Szarlotka *nalała* wszystkim kompotu, zanim ktokolwiek zdążył poprosić.',
        'Шарлотка налила всем компота, никто и попросить не успел.',
        'Szarlotka poured everyone some compote before anybody could ask.',
      ],
      [
        '*Nalej* ciepłej wody do miski i dodaj trochę płynu.',
        'Налей в миску тёплой воды и добавь немного средства.',
        'Pour warm water into a bowl and add a bit of washing-up liquid.',
      ],
      [
        'Profesor *nalewał* kawę do kubka, który stał w drugim pokoju.',
        'Профессор наливал кофе в кружку, которая стояла в другой комнате.',
        'The professor was pouring coffee for a mug that was in the other room.',
      ],
    ],
    [
      ['*nalać* do pełna', 'налить до краёв, заправить полный бак', 'to fill up'],
      ['*nalać* sobie herbaty', 'налить себе чаю', 'to pour yourself some tea'],
    ]
  ),
  stłuc: page(
    [
      'Rozbić coś kruchego: szklankę, talerz albo szybę.',
      'Расколотить что-то хрупкое: стакан, тарелку, стекло.',
      'To smash something fragile: a glass, a plate, a window pane.',
    ],
    [
      ['*stłukłam* talerz', 'я разбила тарелку', 'I’ve broken a plate'],
      ['kto *stłukł* szybę?', 'кто разбил стекло?', 'who broke the window?'],
      ['uważaj, bo *stłuczesz*', 'осторожно, разобьёшь', 'careful or you’ll break it'],
      ['szklanka się *stłukła*', 'стакан разбился', 'the glass broke'],
      ['nie chciałem tego *stłuc*', 'я не хотел это разбивать', 'I didn’t mean to break it'],
    ],
    [
      [
        'Karolina *stłukła* szklaną miarkę i teraz piecze na oko.',
        'Каролина разбила мерный стакан и теперь печёт на глаз.',
        'Karolina broke her measuring jug and now bakes by guesswork.',
      ],
      [
        'Wczoraj *stłukłem* sobie kolano na schodach.',
        'Вчера я ушиб колено на лестнице.',
        'Yesterday I bruised my knee on the stairs.',
      ],
      [
        'Nic się nie stało, to tylko kubek, i tak kiedyś by się *stłukł*.',
        'Ничего страшного, это всего лишь кружка, когда-нибудь всё равно бы разбилась.',
        'Never mind, it’s only a mug, it was bound to break some day.',
      ],
    ],
    [
      ['*stłuc* na drobne kawałki', 'разбить вдребезги', 'to smash to pieces'],
      ['*stłuc* sobie łokieć', 'ушибить локоть', 'to bang your elbow'],
    ],
    [
      'Stłuc – о стекле и посуде, а stłuc kolano – это ушибить. Разбить машину – rozbić samochód.',
      'Stłuc is for glass and china, and for bruising a knee. Crashing a car is rozbić samochód.',
    ]
  ),
  zbudować: page(
    [
      'Zrobić coś dużego z wielu części, na przykład dom albo most.',
      'Возвести что-то из многих частей: дом, мост, а иногда и фразу.',
      'To make something big out of many parts: a house, a bridge, even a sentence.',
    ],
    [
      ['*budują* nowe osiedle', 'строят новый квартал', 'they’re building a new estate'],
      ['dziadek *zbudował* ten dom', 'этот дом построил дедушка', 'grandad built this house'],
      [
        '*zbudujemy* karmnik dla ptaków',
        'мы смастерим кормушку для птиц',
        'we’ll make a bird feeder',
      ],
      [
        '*buduję* zdanie po polsku',
        'я строю предложение по-польски',
        'I’m putting a sentence together in Polish',
      ],
      ['chcą *budować* metro', 'хотят строить метро', 'they want to build a metro'],
    ],
    [
      [
        'Teodor *zbudował* półkę, która przeżyje nas wszystkich i pewnie cały blok.',
        'Теодор соорудил полку, которая переживёт весь наш дом.',
        'Teodor built a shelf that will outlast the whole block of flats.',
      ],
      [
        'Ten most *budowali* przez cztery lata.',
        'Этот мост строили четыре года.',
        'It took four years to build this bridge.',
      ],
      [
        'Zaufanie *buduje* się powoli, a traci jednym SMS-em.',
        'Доверие строится долго, а теряется от одной эсэмэски.',
        'Trust is built slowly and lost with a single text.',
      ],
    ],
    [
      ['*budować* dom', 'строить дом', 'to build a house'],
      ['*budować* zaufanie', 'выстраивать доверие', 'to build trust'],
    ]
  ),
  użyć: page(
    [
      'Wziąć coś i zrobić tym to, do czego jest potrzebne.',
      'Взять вещь и пустить её в дело.',
      'To take something and do the job with it.',
    ],
    [
      ['*użyj* młotka', 'возьми молоток', 'use a hammer'],
      [
        '*używam* słownika w telefonie',
        'я пользуюсь словарём в телефоне',
        'I use a dictionary on my phone',
      ],
      ['*użyła* mojego ręcznika', 'она вытерлась моим полотенцем', 'she used my towel'],
      [
        'nie *używamy* windy w czasie pożaru',
        'при пожаре лифтом не пользуются',
        'we don’t use the lift in a fire',
      ],
      [
        'nigdy nie *użył* tego słowa',
        'он никогда не употреблял это слово',
        'he has never used that word',
      ],
    ],
    [
      [
        'Do tego ciasta *użyłam* masła, a nie margaryny.',
        'Для этого пирога я взяла масло, а не маргарин.',
        'I used butter in this cake, not margarine.',
      ],
      [
        'Pan Rudek nie *używa* budzika, budzi go sama złość na śmieciarkę.',
        'Рудеку не нужен будильник: его будит злость на мусоровоз.',
        'Rudek doesn’t use an alarm clock: sheer rage at the bin lorry wakes him.',
      ],
      [
        'Czy mogę *użyć* pana telefonu? Mój się rozładował.',
        'Можно воспользоваться вашим телефоном? Мой разрядился.',
        'May I use your phone? Mine has died.',
      ],
    ],
    [
      ['*użyć* siły', 'применить силу', 'to use force'],
      ['*użyć* wyobraźni', 'включить воображение', 'to use your imagination'],
    ],
    [
      'После użyć и używać – родительный, а не винительный и не творительный: używam noża.',
      'Both take the genitive: używam noża, użyj łyżki.',
    ]
  ),
  korzystać: page(
    [
      'Używać czegoś, co ci służy albo daje jakąś korzyść.',
      'Пользоваться тем, что доступно: библиотекой, интернетом, случаем.',
      'To make use of what is there for you: a library, the internet, a chance.',
    ],
    [
      ['*korzystam* z okazji', 'пользуюсь случаем', 'I’m taking the opportunity'],
      ['*korzystaj* z urlopu', 'пользуйся отпуском', 'make the most of your holiday'],
      ['nie *korzystała* z pomocy', 'она не обращалась за помощью', 'she didn’t use any help'],
      [
        '*skorzystamy* z twojego zaproszenia',
        'мы воспользуемся твоим приглашением',
        'we’ll take you up on your invitation',
      ],
      [
        'czy mogę *skorzystać* z toalety?',
        'можно воспользоваться туалетом?',
        'may I use the toilet?',
      ],
    ],
    [
      [
        'Seniorzy *korzystają* z darmowych przejazdów w wielu miastach.',
        'Во многих городах пожилые ездят бесплатно.',
        'In many towns older people can travel free.',
      ],
      [
        'Świeciło słońce, więc *skorzystaliśmy* z pogody i zjedliśmy obiad na balkonie.',
        'Выглянуло солнце, и мы этим воспользовались: пообедали на балконе.',
        'The sun was out, so we made the most of it and had lunch on the balcony.',
      ],
      [
        'Teodor *korzysta* z każdej promocji, nawet na karmę dla rybek, których nie ma.',
        'Теодор не пропускает ни одной акции, даже на корм для рыбок, которых у него нет.',
        'Teodor takes up every offer, even on food for fish he doesn’t have.',
      ],
    ],
    [
      ['*korzystać* z internetu', 'пользоваться интернетом', 'to use the internet'],
      ['*skorzystać* z okazji', 'воспользоваться случаем', 'to seize the chance'],
    ],
    [
      'Пользоваться чем-то – korzystać z и родительный: z telefonu, а не творительный.',
      'It takes z and the genitive: korzystać z telefonu.',
    ]
  ),
  zapiąć: page(
    [
      'Zamknąć ubranie, torbę albo pas, tak żeby się nie otworzyły.',
      'Закрыть на пуговицы, молнию или пряжку.',
      'To close something with buttons, a zip or a buckle.',
    ],
    [
      ['*zapnij* pasy', 'пристегнись', 'fasten your seat belt'],
      ['*zapinam* sandały', 'я застёгиваю сандалии', 'I’m doing up my sandals'],
      ['*zapięła* torebkę', 'она застегнула сумочку', 'she closed her handbag'],
      ['nie *zapięli* plecaka', 'они не застегнули рюкзак', 'they didn’t zip up the rucksack'],
      ['*zapniesz* mi naszyjnik?', 'застегнёшь мне ожерелье?', 'will you do up my necklace?'],
    ],
    [
      [
        'Pies pozwala sobie *zapiąć* obrożę tylko za kawałek sera.',
        'Пёс даёт застегнуть на себе ошейник только за кусочек сыра.',
        'The dog only lets you do up his collar in exchange for a bit of cheese.',
      ],
      [
        'Kierowca nie ruszy, dopóki wszyscy nie *zapną* pasów.',
        'Водитель не тронется, пока все не пристегнутся.',
        'The driver won’t set off until everyone has fastened their belts.',
      ],
      [
        'Po świętach nie mogę *zapiąć* spodni, które na pewno się skurczyły.',
        'После праздников брюки не застёгиваются: наверняка сели.',
        'After the holidays I can’t do up my trousers, which have obviously shrunk.',
      ],
    ],
    [
      ['*zapiąć* pasy', 'пристегнуть ремни', 'to buckle up'],
      ['*zapiąć* zamek', 'застегнуть молнию', 'to zip up'],
    ],
    [
      'Здесь zamek – это молния на одежде. Zamek бывает ещё дверным замком и замком-крепостью.',
      'Here zamek is a zip; the same word is also a door lock and a castle.',
    ]
  ),
  odłożyć: page(
    [
      'Położyć coś z powrotem na miejsce albo na bok. O pieniądzach: zostawić na później.',
      'Положить на место или в сторонку, а о деньгах – приберечь.',
      'To put something back or to one side; with money, to save it up.',
    ],
    [
      ['*odłóż* to na miejsce', 'положи это на место', 'put it back where it goes'],
      ['*odkładam* na wakacje', 'я откладываю на отпуск', 'I’m saving for a holiday'],
      ['*odłożyła* słuchawkę', 'она положила трубку', 'she put the receiver down'],
      ['*odłożymy* to na później', 'отложим это на потом', 'we’ll leave that for later'],
      [
        'nie *odkładaj* tego na jutro',
        'не откладывай это на завтра',
        'don’t put it off till tomorrow',
      ],
    ],
    [
      [
        'Co miesiąc *odkładamy* trochę pieniędzy na nową pralkę.',
        'Каждый месяц мы откладываем немного на новую стиралку.',
        'We put a little aside every month for a new washing machine.',
      ],
      [
        'Bociana *odłożyła* nuty i oznajmiła, że dziś śpiewa z serca, czyli dłużej.',
        'Бочана отложила ноты и объявила, что сегодня поёт сердцем, то есть дольше.',
        'Bociana put the music aside and announced that today she would sing from the heart, meaning longer.',
      ],
      [
        'Czy może pani *odłożyć* dla mnie ten sweter do jutra?',
        'Не могли бы вы отложить для меня этот свитер до завтра?',
        'Could you keep this sweater aside for me until tomorrow?',
      ],
    ],
    [
      ['*odłożyć* na bok', 'отложить в сторону', 'to set aside'],
      ['*odkładać* na później', 'откладывать на потом', 'to put off'],
    ]
  ),
};
