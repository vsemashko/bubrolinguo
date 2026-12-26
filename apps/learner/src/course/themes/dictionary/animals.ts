import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  gołąb: page(
    [
      'Szary ptak z miasta, który chodzi po rynku i grucha.',
      'Городская птица, которая расхаживает по площади и воркует.',
      'A town bird that struts round the square and coos.',
    ],
    [
      ['tłusty *gołąb*', 'толстый голубь', 'a plump pigeon'],
      ['stado *gołębi*', 'стая голубей', 'a flock of pigeons'],
      ['nie karmić *gołębi*', 'не кормить голубей', 'not to feed the pigeons'],
      ['okruchy dla *gołębia*', 'крошки для голубя', 'crumbs for a pigeon'],
      ['plac z *gołębiami*', 'площадь с голубями', 'a square with pigeons'],
    ],
    [
      [
        'Na balkonie *gołębie* założyły gniazdo i teraz to my chodzimy na palcach.',
        'Голуби свили гнездо на балконе, и теперь на цыпочках ходим мы.',
        'Pigeons have nested on the balcony, and now we are the ones tiptoeing.',
      ],
      [
        'Turyści robią *gołębiom* zdjęcia, a mieszkańcy po prostu je omijają.',
        'Туристы фотографируют голубей, а местные их просто обходят.',
        'Tourists take photos of the pigeons, and locals just walk round them.',
      ],
      [
        '*Gołąb* usiadł na pomniku i najwyraźniej nie zamierza się stamtąd ruszać.',
        'Голубь уселся на памятник и явно не собирается оттуда слезать.',
        'A pigeon has settled on the monument and clearly has no plans to move.',
      ],
    ],
    [
      ['*gołąb* pocztowy', 'почтовый голубь', 'a carrier pigeon'],
      ['*gołąb* pokoju', 'голубь мира', 'the dove of peace'],
    ],
    [
      'Польское gołąb – и голубь, и «голубка мира». А gołąbki на тарелке – это голубцы, не птицы.',
      'Gołąb is both a pigeon and a dove. Gołąbki on a plate are stuffed cabbage rolls, not birds.',
    ]
  ),
  bocian: page(
    [
      'Duży biały ptak z czerwonym dziobem, który wraca do nas wiosną.',
      'Большая белая птица с красным клювом, которая весной возвращается в Польшу.',
      'A big white bird with a red beak that comes back in spring.',
    ],
    [
      ['biały *bocian*', 'белый аист', 'a white stork'],
      ['gniazdo *bociana*', 'гнездо аиста', 'a stork’s nest'],
      ['*bociany* odlatują', 'аисты улетают', 'the storks are flying off'],
      ['łąka pełna *bocianów*', 'луг, полный аистов', 'a meadow full of storks'],
      ['zrobić zdjęcie *bocianowi*', 'сфотографировать аиста', 'to take a photo of a stork'],
    ],
    [
      [
        'Kiedy przylatują *bociany*, wiadomo, że można powoli chować zimowe kurtki.',
        'Когда прилетают аисты, ясно: зимние куртки можно понемногу убирать.',
        'When the storks arrive, you know you can start putting the winter coats away.',
      ],
      [
        'Na wsi wszyscy wiedzą, kto pierwszy zobaczył w tym roku *bociana*.',
        'В деревне все знают, кто в этом году первым увидел аиста.',
        'In the village everybody knows who saw the first stork this year.',
      ],
      [
        'Teodor policzył *bociany* we wsi i założył dla nich osobną tabelkę.',
        'Теодор пересчитал аистов в деревне и завёл для них отдельную таблицу.',
        'Teodor counted the storks in the village and started a separate spreadsheet for them.',
      ],
    ],
    [
      ['*bocian* przynosi dzieci', 'аист приносит детей', 'the stork brings babies'],
      ['*bocian* klekocze', 'аист щёлкает клювом', 'a stork clatters its beak'],
    ]
  ),
  wilk: page(
    [
      'Dziki krewny psa. Żyje w lesie w grupie i potrafi wyć.',
      'Дикий родственник собаки: живёт в лесу стаей и умеет выть.',
      'The dog’s wild relative, which lives in the forest in a pack and howls.',
    ],
    [
      ['szary *wilk*', 'серый волк', 'a grey wolf'],
      ['wataha *wilków*', 'стая волков', 'a pack of wolves'],
      ['ślady *wilka*', 'следы волка', 'wolf tracks'],
      ['bajka o *wilku*', 'сказка про волка', 'a tale about a wolf'],
      ['biegać z *wilkami*', 'бегать с волками', 'to run with wolves'],
    ],
    [
      [
        'W Bieszczadach *wilki* żyją naprawdę, ale turyści rzadko je widują.',
        'В Бещадах волки действительно водятся, но туристы видят их редко.',
        'There really are wolves in the Bieszczady, but tourists rarely see them.',
      ],
      [
        'Przewodnik mówił o *wilkach* tak długo, aż wszyscy zaczęli oglądać się za siebie.',
        'Гид так долго рассказывал о волках, что все начали оглядываться.',
        'The guide talked about wolves so long that everyone started looking over their shoulder.',
      ],
      [
        'Nasz piesek uważa się za *wilka*, dopóki nie zobaczy odkurzacza.',
        'Наш пёсик считает себя волком, пока не увидит пылесос.',
        'Our little dog thinks he’s a wolf until he sees the vacuum cleaner.',
      ],
    ],
    [
      ['o *wilku* mowa', 'лёгок на помине', 'speak of the devil'],
      ['głodny jak *wilk*', 'голодный как волк', 'as hungry as a wolf'],
    ]
  ),
  lis: page(
    [
      'Rude zwierzę z puszystym ogonem, w bajkach zawsze sprytne.',
      'Рыжий зверь с пушистым хвостом, в сказках всегда хитрый.',
      'A red animal with a bushy tail, always the clever one in stories.',
    ],
    [
      ['chytry *lis*', 'хитрый лис', 'a sly fox'],
      ['nora *lisa*', 'лисья нора', 'a fox’s den'],
      ['dwa młode *lisy*', 'два лисёнка', 'two fox cubs'],
      [
        'kurnik zamknięty przed *lisem*',
        'курятник, запертый от лисы',
        'a henhouse locked against the fox',
      ],
      ['pełno *lisów*', 'полно лис', 'full of foxes'],
    ],
    [
      [
        'Na osiedlu widziano *lisa*, który przechodził po pasach jak porządny mieszkaniec.',
        'Во дворах видели лису, которая переходила по «зебре», как порядочный жилец.',
        'A fox was seen on the estate using the zebra crossing like a model resident.',
      ],
      [
        'Nie dawaj *lisom* jedzenia, bo przestaną bać się ludzi.',
        'Не подкармливай лис, а то они перестанут бояться людей.',
        'Don’t feed the foxes, or they’ll stop being afraid of people.',
      ],
      [
        'Nasz egzaminator to stary *lis*: zna wszystkie wymówki studentów.',
        'Наш экзаменатор – старый лис: знает все студенческие отговорки.',
        'Our examiner is an old fox: he knows every student excuse.',
      ],
    ],
    [
      ['stary *lis*', 'старый лис, стреляный воробей', 'a sly old fox'],
      ['chytry jak *lis*', 'хитрый как лиса', 'as sly as a fox'],
    ],
    [
      'В русском «лиса» женского рода, а польский lis – мужского: ten lis, rudy lis, widzę lisa. Самка – lisica.',
      'Lis is masculine: ten lis, widzę lisa. A vixen is lisica.',
    ]
  ),
  niedźwiedź: page(
    [
      'Wielki, ciężki zwierz z lasu i gór, który zimą śpi.',
      'Большой тяжёлый зверь из лесов и гор, который зимой спит.',
      'A big heavy animal of forests and mountains that sleeps through the winter.',
    ],
    [
      ['brunatny *niedźwiedź*', 'бурый медведь', 'a brown bear'],
      ['tropy *niedźwiedzia*', 'следы медведя', 'bear tracks'],
      ['uwaga na *niedźwiedzie*', 'осторожно, медведи', 'beware of bears'],
      ['film o *niedźwiedziach*', 'фильм про медведей', 'a film about bears'],
      [
        'stanąć oko w oko z *niedźwiedziem*',
        'оказаться нос к носу с медведем',
        'to come face to face with a bear',
      ],
    ],
    [
      [
        'Na szlaku stoi tablica, że w okolicy są *niedźwiedzie*, więc śpiewamy głośno.',
        'На тропе табличка, что тут водятся медведи, поэтому мы громко поём.',
        'A sign on the trail says there are bears about, so we’re singing loudly.',
      ],
      [
        'Po ośmiu godzinach snu pan Rudek mruczy jak *niedźwiedź* i szuka śniadania.',
        'После восьми часов сна Рудек ворчит как медведь и ищет завтрак.',
        'After eight hours’ sleep Rudek growls like a bear and looks for breakfast.',
      ],
      [
        'Nie zostawiaj jedzenia przed namiotem, bo może przyciągnąć *niedźwiedzia*.',
        'Не оставляй еду у палатки: она может привлечь медведя.',
        'Don’t leave food outside the tent, as it may attract a bear.',
      ],
    ],
    [
      ['*niedźwiedź* polarny', 'белый медведь', 'a polar bear'],
      ['spać jak *niedźwiedź*', 'спать как сурок', 'to sleep like a log'],
    ],
    [
      'Белого медведя обычно называют niedźwiedź polarny, а бурый – это niedźwiedź brunatny.',
      'A polar bear is usually niedźwiedź polarny, and a brown bear is niedźwiedź brunatny.',
    ]
  ),
  zając: page(
    [
      'Zwierzę z długimi uszami, które bardzo szybko biega po polach.',
      'Зверь с длинными ушами, который очень быстро носится по полям.',
      'A long-eared animal that races across the fields.',
    ],
    [
      ['szybki *zając*', 'быстрый заяц', 'a fast hare'],
      ['uszy *zająca*', 'заячьи уши', 'a hare’s ears'],
      ['w polu pełno *zajęcy*', 'в поле полно зайцев', 'the field is full of hares'],
      ['pies pobiegł za *zającem*', 'собака побежала за зайцем', 'the dog ran after a hare'],
      ['przyglądać się *zającom*', 'наблюдать за зайцами', 'to watch the hares'],
    ],
    [
      [
        'Dzieci szukają w ogrodzie czekoladek, które podobno przyniósł im *zając*.',
        'Дети ищут в саду шоколадки, которые будто бы принёс им заяц.',
        'The children are hunting for chocolates in the garden that the hare supposedly brought.',
      ],
      [
        'Z okna pociągu widać czasem sarny i *zające*.',
        'Из окна поезда иногда видно косуль и зайцев.',
        'From the train you can sometimes see roe deer and hares.',
      ],
      [
        'Dzejson chciał dogonić *zająca*, ale skończyło się na spacerze.',
        'Джейсон хотел догнать зайца, но всё кончилось обычной прогулкой.',
        'Dzejson wanted to catch up with the hare, but it ended as a stroll.',
      ],
    ],
    [
      ['strachliwy jak *zając*', 'трусливый как заяц', 'as timid as a hare'],
      ['*zając* wielkanocny', 'пасхальный заяц', 'the Easter bunny'],
    ],
    [
      'Безбилетник по-польски не заяц, а pasażer na gapę: jechać na gapę.',
      'A fare dodger isn’t a zając in Polish: travelling without a ticket is jechać na gapę.',
    ]
  ),
  wiewiórka: page(
    [
      'Małe rude zwierzę z wielkim ogonem, które mieszka na drzewach.',
      'Маленький рыжий зверёк с большим хвостом, живёт на деревьях.',
      'A small red animal with a huge tail that lives in trees.',
    ],
    [
      ['ruda *wiewiórka*', 'рыжая белка', 'a red squirrel'],
      ['orzech dla *wiewiórki*', 'орех для белки', 'a nut for the squirrel'],
      ['dać orzeszek *wiewiórce*', 'дать белке орешек', 'to give a squirrel a nut'],
      ['zobaczyć *wiewiórkę*', 'увидеть белку', 'to see a squirrel'],
      ['park pełen *wiewiórek*', 'парк, полный белок', 'a park full of squirrels'],
    ],
    [
      [
        'W Łazienkach *wiewiórki* podchodzą do ludzi i zaglądają im do kieszeni.',
        'В парке Лазенки белки подходят к людям и заглядывают им в карманы.',
        'In Łazienki Park the squirrels come up to people and peer into their pockets.',
      ],
      [
        '*Wiewiórka* zapomniała, gdzie schowała orzechy, i doskonale ją rozumiem.',
        'Белка забыла, где спрятала орехи, и я её прекрасно понимаю.',
        'The squirrel has forgotten where it hid its nuts, and I know the feeling.',
      ],
      [
        'Cicho, za tobą siedzi *wiewiórka*, możesz zrobić zdjęcie.',
        'Тихо, за тобой сидит белка, можешь сфотографировать.',
        'Quiet, there’s a squirrel behind you, you can get a photo.',
      ],
    ],
    [
      ['zwinny jak *wiewiórka*', 'ловкий как белка', 'as nimble as a squirrel'],
      ['*wiewiórka* gryzie orzech', 'белка грызёт орех', 'a squirrel is gnawing a nut'],
    ],
    [
      'Białko по-польски – это не белка, а белок, и в яйце, и в питании. Белка – wiewiórka.',
      'Białko sounds like the Russian for squirrel but means protein or egg white. A squirrel is wiewiórka.',
    ]
  ),
  jeż: page(
    [
      'Małe zwierzę z kolcami na plecach, które chodzi nocą po ogrodzie.',
      'Маленький зверёк с иголками на спине, по ночам бродит по саду.',
      'A small animal with a prickly back that potters round gardens at night.',
    ],
    [
      ['mały *jeż*', 'маленький ёжик', 'a little hedgehog'],
      ['kolce *jeża*', 'иголки ежа', 'a hedgehog’s spines'],
      ['domek dla *jeży*', 'домик для ежей', 'a house for hedgehogs'],
      ['wpaść na *jeża*', 'наткнуться на ежа', 'to come across a hedgehog'],
      [
        'nocne spotkanie z *jeżem*',
        'ночная встреча с ежом',
        'a night-time encounter with a hedgehog',
      ],
    ],
    [
      [
        'Jesienią nie sprzątaj wszystkich liści, bo śpią w nich *jeże*.',
        'Осенью не убирай все листья: в них спят ежи.',
        'Don’t clear away all the leaves in autumn, hedgehogs sleep in them.',
      ],
      [
        '*Jeże* nie powinny pić mleka, lepiej postawić im miseczkę z wodą.',
        'Ежам нельзя молоко, лучше поставить им миску с водой.',
        'Hedgehogs shouldn’t drink milk, put out a bowl of water instead.',
      ],
      [
        'Po wizycie u Dzejsona profesor wygląda jak *jeż* i udaje, że tak chciał.',
        'После визита к Джейсону профессор похож на ежа и делает вид, что так и хотел.',
        'After a visit to Dzejson the professor looks like a hedgehog and pretends that was the plan.',
      ],
    ],
    [
      ['włosy na *jeża*', 'стрижка «ёжиком»', 'a crew cut'],
      ['kłujący jak *jeż*', 'колючий как ёж', 'as prickly as a hedgehog'],
    ]
  ),
  dzik: page(
    [
      'Dzika świnia z lasu, z grubą sierścią i dużym ryjem.',
      'Дикая свинья из леса, с жёсткой щетиной и большим рылом.',
      'A wild pig from the woods with a bristly coat and a big snout.',
    ],
    [
      ['ogromny *dzik*', 'огромный кабан', 'a huge boar'],
      ['ślady *dzików*', 'следы кабанов', 'boar tracks'],
      ['uciekać przed *dzikiem*', 'убегать от кабана', 'to run away from a boar'],
      ['spotkać *dzika*', 'встретить кабана', 'to meet a wild boar'],
      ['kłopot z *dzikami*', 'проблема с кабанами', 'trouble with boars'],
    ],
    [
      [
        'Nad morzem *dziki* chodzą po plaży, jakby też miały urlop.',
        'На море кабаны гуляют по пляжу, будто у них тоже отпуск.',
        'At the seaside boars stroll along the beach as if they were on holiday too.',
      ],
      [
        'Jeśli zobaczysz *dzika* z młodymi, nie podchodź i spokojnie się wycofaj.',
        'Если увидишь кабана с поросятами, не подходи и спокойно отступи.',
        'If you see a boar with young, don’t go near and back away calmly.',
      ],
      [
        'Karolina ogłosiła w radiu, że *dziki* znów czekają na przystanku przy szkole.',
        'Каролина объявила по радио, что кабаны опять ждут на остановке у школы.',
        'Karolina announced on the radio that the boars are waiting at the school bus stop again.',
      ],
    ],
    [
      ['stado *dzików*', 'стадо кабанов', 'a herd of boar'],
      ['*dzik* ryje w ziemi', 'кабан роет землю', 'a boar roots in the ground'],
    ],
    [
      'Dzik – это зверь, кабан. А «дикий» – dziki: dziki kot. Формы легко перепутать: dzika – и «кабана», и «дикая».',
      'Dzik is a wild boar, while dziki means wild: dziki kot is a wild cat.',
    ]
  ),
  żaba: page(
    [
      'Małe zielone zwierzę, które skacze i mieszka blisko wody.',
      'Маленькое зелёное существо, которое прыгает и живёт у воды.',
      'A small green creature that jumps and lives near water.',
    ],
    [
      ['zielona *żaba*', 'зелёная лягушка', 'a green frog'],
      ['skok *żaby*', 'прыжок лягушки', 'a frog’s leap'],
      ['złapać *żabę*', 'поймать лягушку', 'to catch a frog'],
      ['chór *żab*', 'лягушачий хор', 'a chorus of frogs'],
      [
        'bajka o księciu i *żabie*',
        'сказка про принца и лягушку',
        'the tale of the prince and the frog',
      ],
    ],
    [
      [
        'Wieczorem *żaby* koncertują tak głośno, że Bociana bierze to za konkurencję.',
        'Вечером лягушки поют так громко, что Бочана видит в этом конкуренцию.',
        'In the evening the frogs sing so loudly that Bociana takes it as competition.',
      ],
      [
        'Na tej drodze wiosną uważaj na *żaby*, bo idą do stawu.',
        'Весной на этой дороге осторожнее с лягушками: они идут к пруду.',
        'Watch out for frogs on this road in spring, they’re on their way to the pond.',
      ],
      [
        'Pocałowałam *żabę*, ale książę się nie pojawił.',
        'Я поцеловала лягушку, но принц так и не появился.',
        'I kissed the frog, but no prince turned up.',
      ],
    ],
    [
      ['*żaba* rechocze', 'лягушка квакает', 'a frog croaks'],
      ['skakać jak *żaba*', 'прыгать как лягушка', 'to hop like a frog'],
    ],
    [
      'Плавать брассом – pływać żabką, буквально «лягушечкой». А żabka – ещё и прищепка для штор.',
      'Breaststroke in Polish is żabka, literally “little frog”: pływać żabką.',
    ]
  ),
  pszczoła: page(
    [
      'Pracowity owad w paski, który robi miód i może użądlić.',
      'Трудолюбивое полосатое насекомое: делает мёд и может ужалить.',
      'A hard-working striped insect that makes honey and can sting.',
    ],
    [
      ['*pszczoła* na kwiatku', 'пчела на цветке', 'a bee on a flower'],
      ['rój *pszczół*', 'пчелиный рой', 'a swarm of bees'],
      ['odgonić *pszczołę*', 'отогнать пчелу', 'to shoo a bee away'],
      ['opiekować się *pszczołami*', 'ухаживать за пчёлами', 'to look after bees'],
      ['łąka dla *pszczół*', 'луг для пчёл', 'a meadow for bees'],
    ],
    [
      [
        'Nie machaj rękami, *pszczoła* sama odleci.',
        'Не маши руками, пчела сама улетит.',
        'Don’t wave your arms about, the bee will leave by itself.',
      ],
      [
        'Teodor postawił na dachu ul i mówi o *pszczołach* jak o swoim zespole.',
        'Теодор поставил на крыше улей и говорит о пчёлах как о своей команде.',
        'Teodor has put a hive on the roof and talks about the bees as if they were his team.',
      ],
      [
        'Po użądleniu *pszczoły* wyjmij żądło, przyłóż zimny okład i obserwuj, czy nie puchnie.',
        'После укуса пчелы вынь жало, приложи холод и следи, нет ли отёка.',
        'After a bee sting, take the sting out, put something cold on it and watch for swelling.',
      ],
    ],
    [
      ['pracowity jak *pszczoła*', 'трудолюбивый как пчёлка', 'as busy as a bee'],
      ['użądlenie *pszczoły*', 'укус пчелы', 'a bee sting'],
    ],
    [
      'Пчела и оса не «кусают», а жалят: pszczoła mnie użądliła. Глагол ugryźć – для тех, у кого зубы, и для комаров.',
      'Bees and wasps sting: użądlić. Dogs and mosquitoes bite: ugryźć.',
    ]
  ),
  mrówka: page(
    [
      'Bardzo mały owad, który żyje w wielkiej gromadzie i ciągle coś nosi.',
      'Очень маленькое насекомое: живёт огромной семьёй и вечно что-то тащит.',
      'A tiny insect that lives in a huge crowd and is always carrying something.',
    ],
    [
      ['czarna *mrówka*', 'чёрный муравей', 'a black ant'],
      ['droga *mrówki*', 'путь муравья', 'an ant’s route'],
      ['w kuchni pełno *mrówek*', 'на кухне полно муравьёв', 'the kitchen is full of ants'],
      ['strzepnąć *mrówkę*', 'стряхнуть муравья', 'to brush off an ant'],
      ['walka z *mrówkami*', 'борьба с муравьями', 'the fight against ants'],
    ],
    [
      [
        '*Mrówki* urządziły sobie autostradę od balkonu prosto do słoika z dżemem.',
        'Муравьи проложили трассу от балкона прямо к банке с вареньем.',
        'The ants have built a motorway from the balcony straight to the jam jar.',
      ],
      [
        'Nie siadaj tutaj, pod tym drzewem są *mrówki*.',
        'Не садись сюда, под этим деревом муравьи.',
        'Don’t sit here, there are ants under this tree.',
      ],
      [
        'Nie zostawiaj okruchów na blacie, bo zaraz przyjdą *mrówki*.',
        'Не оставляй крошки на столешнице, а то сразу придут муравьи.',
        'Don’t leave crumbs on the worktop, or the ants will be here in no time.',
      ],
    ],
    [
      ['pracowity jak *mrówka*', 'работящий как муравей', 'as hard-working as an ant'],
      ['*mrówki* chodzą po plecach', 'мурашки по спине', 'shivers down the spine'],
    ],
    [
      'Mrówka женского рода, хотя «муравей» мужского: ta mrówka, mała mrówka.',
      'Mrówka is feminine: ta mrówka, although the Russian word is masculine.',
    ]
  ),
  pająk: page(
    [
      'Małe stworzenie na ośmiu nogach, które robi sieć.',
      'Маленькое создание на восьми ногах, которое плетёт паутину.',
      'A small creature on eight legs that spins a web.',
    ],
    [
      ['duży *pająk*', 'большой паук', 'a big spider'],
      ['sieć *pająka*', 'сеть паука', 'a spider’s web'],
      ['bać się *pająków*', 'бояться пауков', 'to be afraid of spiders'],
      ['wypuścić *pająka* za okno', 'выпустить паука за окно', 'to put a spider out of the window'],
      ['sam na sam z *pająkiem*', 'наедине с пауком', 'alone with a spider'],
    ],
    [
      [
        'Dzejson podnosi sto kilo, ale do *pająka* w wannie woła sąsiadkę.',
        'Джейсон поднимает сто кило, но из-за паука в ванне зовёт соседку.',
        'Dzejson can lift a hundred kilos, but calls the woman next door about a spider in the bath.',
      ],
      [
        'Nie zabijaj *pająka*, złap go w szklankę i wynieś na dwór.',
        'Не убивай паука, поймай его в стакан и вынеси на улицу.',
        'Don’t kill the spider, catch it in a glass and take it outside.',
      ],
      [
        'Te *pająki* na suficie są zupełnie niegroźne.',
        'Эти пауки на потолке совершенно безобидны.',
        'Those spiders on the ceiling are completely harmless.',
      ],
    ],
    [
      ['*pająk* snuje sieć', 'паук плетёт паутину', 'a spider spins a web'],
      ['*pająk* krzyżak', 'паук-крестовик', 'a garden spider'],
    ],
    [
      'Паутина по-польски pajęczyna: буква ą из pająk здесь меняется на ę.',
      'A cobweb is pajęczyna: the ą of pająk turns into ę.',
    ]
  ),
  motyl: page(
    [
      'Owad z dużymi kolorowymi skrzydłami, który lata od kwiatka do kwiatka.',
      'Насекомое с большими цветными крыльями, порхает с цветка на цветок.',
      'An insect with big bright wings that flits from flower to flower.',
    ],
    [
      ['żółty *motyl*', 'жёлтая бабочка', 'a yellow butterfly'],
      ['skrzydła *motyla*', 'крылья бабочки', 'a butterfly’s wings'],
      ['mam *motyle* w brzuchu', 'у меня бабочки в животе', 'I have butterflies in my stomach'],
      ['łapać *motyle*', 'ловить бабочек', 'to catch butterflies'],
      ['ogród pełen *motyli*', 'сад, полный бабочек', 'a garden full of butterflies'],
    ],
    [
      [
        'Pierwszy żółty *motyl* to znak, że wiosna już nie żartuje.',
        'Первая жёлтая бабочка – знак, что весна пришла всерьёз.',
        'The first yellow butterfly means spring is here in earnest.',
      ],
      [
        'Karolina ma *motyle* w brzuchu i od rana myli nazwiska na antenie.',
        'У Каролины бабочки в животе, и она с утра путает фамилии в эфире.',
        'Karolina has butterflies and has been muddling surnames on air all morning.',
      ],
      [
        'Nie przeszkadzaj *motylowi*, właśnie suszy skrzydła.',
        'Не мешай бабочке, она как раз сушит крылья.',
        'Don’t disturb the butterfly, it’s drying its wings.',
      ],
    ],
    [
      ['kolekcja *motyli*', 'коллекция бабочек', 'a butterfly collection'],
      ['*motyl* nocny', 'ночной мотылёк', 'a moth'],
    ],
    [
      'Motyl мужского рода и значит «бабочка». Русский «мотыль», корм для рыб, по-польски ochotka. Галстук-бабочка – muszka.',
      'Motyl is masculine. A bow tie is not a motyl but a muszka.',
    ]
  ),
  ogon: page(
    [
      'To, czym pies macha z tyłu, kiedy się cieszy.',
      'То, чем собака машет сзади, когда радуется.',
      'The thing at the back that a dog wags when it is happy.',
    ],
    [
      ['puszysty *ogon*', 'пушистый хвост', 'a bushy tail'],
      ['koniec *ogona*', 'кончик хвоста', 'the tip of a tail'],
      ['machać *ogonem*', 'вилять хвостом', 'to wag one’s tail'],
      ['nadepnąć kotu na *ogon*', 'наступить кошке на хвост', 'to tread on a cat’s tail'],
      ['ptaki z długimi *ogonami*', 'птицы с длинными хвостами', 'birds with long tails'],
    ],
    [
      [
        'Zza kanapy wystaje tylko *ogon*, ale pies uważa, że świetnie się schował.',
        'Из-за дивана торчит только хвост, но пёс уверен, что отлично спрятался.',
        'Only his tail sticks out from behind the sofa, but the dog thinks he’s well hidden.',
      ],
      [
        'Uważaj, żeby nie przytrzasnąć kotu *ogona* drzwiami.',
        'Смотри не прищеми кошке хвост дверью.',
        'Mind you don’t shut the cat’s tail in the door.',
      ],
      [
        'Nasz autobus znów wlecze się za traktorem w długim *ogonie* samochodów.',
        'Наш автобус опять тащится за трактором в длинном хвосте машин.',
        'Our bus is crawling along behind a tractor again, in a long line of cars.',
      ],
    ],
    [
      ['merdać *ogonem*', 'вилять хвостом', 'to wag its tail'],
      ['w *ogonie*', 'в хвосте, среди отстающих', 'at the tail end'],
    ],
    [
      'В родительном – ogona, не «ogonu»: koniec ogona. А очередь в разговорной речи тоже бывает ogonek.',
      'The genitive is ogona. An ogonek is also the little hook under ą and ę.',
    ]
  ),
  futro: page(
    [
      'Gęste włosy zwierzęcia albo ciepły płaszcz z takich włosów.',
      'Густая шерсть зверя или тёплая шуба из неё.',
      'An animal’s thick coat, or a warm coat made from it.',
    ],
    [
      ['miękkie *futro*', 'мягкий мех', 'soft fur'],
      ['kłaki *futra*', 'клочья шерсти', 'tufts of fur'],
      ['płaszcz ze sztucznym *futrem*', 'пальто с искусственным мехом', 'a coat with fake fur'],
      ['rzep w *futrze*', 'репейник в шерсти', 'a burr in the fur'],
      ['szafa pełna *futer*', 'шкаф, полный шуб', 'a wardrobe full of fur coats'],
    ],
    [
      [
        'Po spacerze w *futrze* psa siedzi pół łąki.',
        'После прогулки в собачьей шерсти сидит пол-луга.',
        'After a walk half the meadow is stuck in the dog’s coat.',
      ],
      [
        'Na wiosnę królik zmienia *futro* i sprzątam dwa razy częściej.',
        'Весной кролик линяет, и я убираю вдвое чаще.',
        'In spring the rabbit moults and I clean twice as often.',
      ],
      [
        'Kaptur ma sztuczne *futro*, a grzeje jak prawdziwe.',
        'На капюшоне искусственный мех, а греет как настоящий.',
        'The hood has fake fur, but it’s as warm as the real thing.',
      ],
    ],
    [
      ['sztuczne *futro*', 'искусственный мех', 'fake fur'],
      ['lśniące *futro*', 'лоснящаяся шерсть', 'a glossy coat'],
    ],
    [
      'Futro – и мех, и сама шуба: włożyła futro. Шерсть собаки или кошки чаще называют sierść, а шерсть для свитера – wełna.',
      'Futro is both fur and a fur coat. A dog’s coat is usually sierść, and wool for a jumper is wełna.',
    ]
  ),
  smycz: page(
    [
      'Długi pasek, na którym prowadzi się psa, żeby nie uciekł.',
      'Длинный ремешок, на котором водят собаку, чтобы не убежала.',
      'A long strap for walking a dog so that it doesn’t run off.',
    ],
    [
      ['skórzana *smycz*', 'кожаный поводок', 'a leather lead'],
      ['pies na *smyczy*', 'собака на поводке', 'a dog on a lead'],
      ['szarpać *smyczą*', 'дёргать поводок', 'to tug at the lead'],
      ['szukać *smyczy*', 'искать поводок', 'to look for the lead'],
      ['*smycz* i kaganiec', 'поводок и намордник', 'a lead and a muzzle'],
    ],
    [
      [
        'W parku psy powinny chodzić na *smyczy*, inaczej można dostać mandat.',
        'В парке собак положено водить на поводке, иначе можно получить штраф.',
        'Dogs should be on a lead in the park, or you can be fined.',
      ],
      [
        'Na słowo „*smycz*” nasz pies budzi się nawet z najgłębszego snu.',
        'На слово «поводок» наш пёс просыпается даже из самого глубокого сна.',
        'At the word “lead” our dog wakes from even the deepest sleep.',
      ],
      [
        'Czy mógłby pan skrócić *smycz*? Moje dziecko boi się psów.',
        'Вы не могли бы укоротить поводок? Мой ребёнок боится собак.',
        'Could you shorten the lead, please? My child is afraid of dogs.',
      ],
    ],
    [
      ['spuścić psa ze *smyczy*', 'спустить собаку с поводка', 'to let a dog off the lead'],
      ['prowadzić na *smyczy*', 'вести на поводке', 'to walk on a lead'],
    ],
    [
      'Smycz женского рода: ta smycz, na smyczy. А «смычок» для скрипки – smyczek.',
      'Smycz is feminine: ta smycz. A violin bow is smyczek.',
    ]
  ),
  weterynarz: page(
    [
      'Lekarz od zwierząt. Do niego idzie się z psem albo kotem.',
      'Врач для животных: к нему идут с собакой или кошкой.',
      'A doctor for animals: you go there with your dog or cat.',
    ],
    [
      ['dobry *weterynarz*', 'хороший ветеринар', 'a good vet'],
      ['wizyta u *weterynarza*', 'визит к ветеринару', 'a visit to the vet'],
      ['zadzwonić do *weterynarza*', 'позвонить ветеринару', 'to ring the vet'],
      ['rozmawiać z *weterynarzem*', 'поговорить с ветеринаром', 'to talk to the vet'],
      ['gabinet dwóch *weterynarzy*', 'кабинет двух ветеринаров', 'a two-vet practice'],
    ],
    [
      [
        'Nasz *weterynarz* zna imiona wszystkich psów z osiedla, tylko właścicieli myli.',
        'Наш ветеринар знает клички всех собак в округе, только хозяев путает.',
        'Our vet knows every dog on the estate by name and only mixes up the owners.',
      ],
      [
        '*Weterynarz* kazał ważyć psa raz w miesiącu.',
        'Ветеринар велел раз в месяц взвешивать собаку.',
        'The vet told us to weigh the dog once a month.',
      ],
      [
        'Chciałabym umówić królika do *weterynarza* na czwartek po południu.',
        'Я бы хотела записать кролика к ветеринару на четверг после обеда.',
        'I’d like to book the rabbit in with the vet for Thursday afternoon.',
      ],
    ],
    [
      ['iść do *weterynarza*', 'идти к ветеринару', 'to go to the vet'],
      ['dyżurny *weterynarz*', 'дежурный ветеринар', 'the vet on call'],
    ],
    [
      'К ветеринару – do weterynarza, а не «k»: к врачу и к мастеру по-польски ходят do. Приём у него – u weterynarza.',
      'To the vet is do weterynarza, and at the vet’s is u weterynarza.',
    ]
  ),
  karmić: page(
    [
      'Dawać komuś jedzenie. Nakarmić to zrobić to raz, do syta.',
      'Давать кому-то еду. Nakarmić – это накормить досыта.',
      'To give somebody food. Nakarmić means to do it until they are full.',
    ],
    [
      [
        '*karmić* psa dwa razy dziennie',
        'кормить собаку два раза в день',
        'to feed the dog twice a day',
      ],
      ['kto dziś *karmi* rybki?', 'кто сегодня кормит рыбок?', 'who’s feeding the fish today?'],
      ['już go *nakarmiłam*', 'я его уже покормила', 'I’ve already fed him'],
      ['*nakarm* kota', 'покорми кота', 'feed the cat'],
      ['*karmimy* ptaki ziarnem', 'мы кормим птиц зерном', 'we feed the birds grain'],
    ],
    [
      [
        'W sobotę nas nie będzie, więc sąsiadka *nakarmi* rybki i podleje kwiaty.',
        'В субботу нас не будет, так что соседка покормит рыбок и польёт цветы.',
        'We’re away on Saturday, so the woman next door will feed the fish and water the plants.',
      ],
      [
        'Kot twierdzi, że nikt go dziś nie *karmił*, choć miska jeszcze pachnie.',
        'Кот утверждает, что сегодня его никто не кормил, хотя миска ещё пахнет.',
        'The cat insists nobody has fed him today, though the bowl still smells of dinner.',
      ],
      [
        'Szarlotka *nakarmiła* wszystkich gości i jeszcze spakowała im ciasto na drogę.',
        'Шарлотка накормила всех гостей и ещё завернула им пирог с собой.',
        'Szarlotka fed all her guests and packed them some cake to take home.',
      ],
    ],
    [
      ['*karmić* z ręki', 'кормить с руки', 'to feed by hand'],
      ['*karmić* piersią', 'кормить грудью', 'to breastfeed'],
    ],
    [
      'Чем кормят – творительный без предлога: karmić psa suchą karmą. А сама еда для животных – karma, это не судьба.',
      'The food goes in the instrumental: karmić psa suchą karmą. Karma is also the everyday word for pet food.',
    ]
  ),
  głaskać: page(
    [
      'Przesuwać delikatnie dłonią po kimś, na przykład po kocie.',
      'Мягко водить ладонью по кому-нибудь, например по кошке.',
      'To run your hand gently over somebody, a cat for instance.',
    ],
    [
      ['*głaskać* psa po głowie', 'гладить пса по голове', 'to stroke a dog’s head'],
      ['mama *głaszcze* dziecko', 'мама гладит ребёнка', 'the mum is stroking her child'],
      ['czy mogę *pogłaskać*?', 'можно погладить?', 'may I stroke him?'],
      [
        '*pogłaskała* kota i poszła',
        'она погладила кота и ушла',
        'she gave the cat a stroke and left',
      ],
      ['nie *głaszcz* obcych psów', 'не гладь чужих собак', 'don’t stroke strange dogs'],
    ],
    [
      [
        'Zanim *pogłaszczesz* psa, zapytaj właściciela, czy wolno.',
        'Прежде чем гладить собаку, спроси у хозяина, можно ли.',
        'Before you stroke a dog, ask the owner if you may.',
      ],
      [
        '*Głaskałam* kota przez godzinę, bo nie miałam serca wstać z kanapy.',
        'Я час гладила кота, потому что духу не хватило встать с дивана.',
        'I stroked the cat for an hour because I hadn’t the heart to get off the sofa.',
      ],
      [
        'Królik pozwala się *głaskać* tylko wtedy, kiedy sam ma na to ochotę.',
        'Кролик разрешает себя гладить, только когда сам этого хочет.',
        'The rabbit only lets you stroke him when he feels like it.',
      ],
    ],
    [
      ['*głaskać* pod włos', 'гладить против шерсти', 'to stroke the wrong way'],
      ['*głaskać* po głowie', 'гладить по голове', 'to stroke somebody’s head'],
    ],
    [
      'Бельё по-польски не głaskać, а prasować. Głaskać – только рукой и с нежностью.',
      'Ironing clothes is prasować. Głaskać is only done by hand and with affection.',
    ]
  ),
  ugryźć: page(
    [
      'Złapać zębami, żeby odgryźć kawałek albo zrobić komuś krzywdę.',
      'Схватить зубами: откусить кусок или сделать кому-то больно.',
      'To close your teeth on something, to take a piece or to hurt.',
    ],
    [
      ['*ugryźć* jabłko', 'откусить яблоко', 'to take a bite of an apple'],
      ['pies nie *gryzie*', 'собака не кусается', 'the dog doesn’t bite'],
      ['*ugryzł* mnie komar', 'меня укусил комар', 'a mosquito has bitten me'],
      ['*ugryź* kawałek', 'откуси кусочек', 'have a bite'],
      ['sweter *gryzie*', 'свитер колется', 'the jumper is itchy'],
    ],
    [
      [
        'Szczeniak *gryzie* wszystko, co znajdzie, a najchętniej nowe buty.',
        'Щенок грызёт всё, что найдёт, особенно охотно новые туфли.',
        'The puppy chews whatever he finds, preferably new shoes.',
      ],
      [
        'Jeśli *ugryzie* cię obcy pies, przemyj ranę i idź do lekarza.',
        'Если тебя укусит чужая собака, промой рану и сходи к врачу.',
        'If a strange dog bites you, wash the wound and see a doctor.',
      ],
      [
        'Dzejson *ugryzł* gorący pieróg i przez chwilę mówił bez spółgłosek.',
        'Джейсон надкусил горячий вареник и некоторое время говорил без согласных.',
        'Dzejson bit into a hot dumpling and spoke without consonants for a while.',
      ],
    ],
    [
      ['*ugryźć* się w język', 'прикусить язык', 'to bite one’s tongue'],
      ['*gryźć* kość', 'грызть кость', 'to gnaw a bone'],
    ],
    [
      '«Собака кусается» – pies gryzie, без się. А gryzę się czymś значит «я из-за чего-то переживаю».',
      '“The dog bites” is pies gryzie, without się. Gryźć się czymś means to fret about something.',
    ]
  ),
  roślina: page(
    [
      'Wszystko, co rośnie z ziemi i ma korzenie, na przykład kwiat albo trawa.',
      'Всё, что растёт из земли и имеет корни: цветок, трава, дерево.',
      'Anything that grows out of the ground on roots: a flower, grass, a tree.',
    ],
    [
      ['zielona *roślina*', 'зелёное растение', 'a green plant'],
      ['liście *rośliny*', 'листья растения', 'the leaves of a plant'],
      ['przesadzić *roślinę*', 'пересадить растение', 'to repot a plant'],
      ['sklep z *roślinami*', 'магазин растений', 'a plant shop'],
      ['ziemia do *roślin*', 'грунт для растений', 'potting compost'],
    ],
    [
      [
        'Czy ta *roślina* jest bezpieczna dla kota?',
        'Это растение безопасно для кошки?',
        'Is this plant safe for a cat?',
      ],
      [
        'Teodor podlewa każdą *roślinę* w czwartki, nawet tę z plastiku, dla porządku.',
        'Теодор по четвергам поливает каждое растение, для порядка даже пластиковое.',
        'Teodor waters every plant on Thursdays, even the plastic one, for consistency.',
      ],
      [
        'Zimą *rośliny* z balkonu przenosimy do mieszkania.',
        'Зимой мы переносим растения с балкона в квартиру.',
        'In winter we move the balcony plants indoors.',
      ],
    ],
    [
      ['*roślina* doniczkowa', 'комнатное растение', 'a pot plant'],
      ['*rośliny* strączkowe', 'бобовые', 'pulses'],
    ],
    [
      'В русском «растение» среднего рода, а roślina – женского: ta roślina, piękna roślina.',
      'Roślina is feminine: ta roślina, unlike the neuter Russian word.',
    ]
  ),
  krzak: page(
    [
      'Niska roślina z wieloma gałązkami od samej ziemi.',
      'Невысокое растение, у которого много веток от самой земли.',
      'A low plant with many branches from the ground up.',
    ],
    [
      ['gęsty *krzak*', 'густой куст', 'a thick bush'],
      ['*krzak* róży', 'розовый куст', 'a rose bush'],
      ['owoce z *krzaka*', 'ягоды с куста', 'berries straight off the bush'],
      ['szukać piłki w *krzakach*', 'искать мяч в кустах', 'to look for the ball in the bushes'],
      ['posadzić kilka *krzaków*', 'посадить несколько кустов', 'to plant a few bushes'],
    ],
    [
      [
        'Na działce mamy trzy *krzaki* porzeczek i jeden leżak.',
        'На даче у нас три куста смородины и один шезлонг.',
        'On our allotment we have three currant bushes and one deckchair.',
      ],
      [
        'Piłka znów wpadła w *krzaki*, więc mecz ma przerwę.',
        'Мяч опять улетел в кусты, так что в матче перерыв.',
        'The ball has gone into the bushes again, so the match is on hold.',
      ],
      [
        'Maliny prosto z *krzaka* smakują najlepiej, zwłaszcza cudze.',
        'Малина прямо с куста вкуснее всего, особенно чужая.',
        'Raspberries straight off the bush taste best, especially someone else’s.',
      ],
    ],
    [
      ['*krzak* malin', 'малиновый куст', 'a raspberry bush'],
      ['siedzieć w *krzakach*', 'сидеть в кустах', 'to hide in the bushes'],
    ]
  ),
  gałąź: page(
    [
      'Część drzewa, która wyrasta z pnia i ma na sobie liście.',
      'Часть дерева, которая растёт из ствола и несёт листья.',
      'The part of a tree that grows from the trunk and carries the leaves.',
    ],
    [
      ['sucha *gałąź*', 'сухая ветка', 'a dead branch'],
      ['cień tej *gałęzi*', 'тень от этой ветки', 'the shade of that branch'],
      ['usiąść na *gałęzi*', 'сесть на ветку', 'to perch on a branch'],
      ['obciąć *gałęzie*', 'обрезать ветки', 'to prune the branches'],
      ['huśtawka pod *gałęzią*', 'качели под веткой', 'a swing under the branch'],
    ],
    [
      [
        'Nie parkuj pod tym drzewem, bo z niego spadają *gałęzie*.',
        'Не паркуйся под этим деревом: с него падают ветки.',
        'Don’t park under that tree, branches fall off it.',
      ],
      [
        'Kot wszedł na najwyższą *gałąź* i teraz udaje, że tam mieszka.',
        'Кот залез на самую высокую ветку и теперь делает вид, что там живёт.',
        'The cat climbed to the highest branch and is now pretending he lives there.',
      ],
      [
        'Po burzy w parku leżało pełno połamanych *gałęzi*.',
        'После грозы в парке валялось полно сломанных веток.',
        'After the storm the park was littered with broken branches.',
      ],
    ],
    [
      ['zwisać z *gałęzi*', 'свисать с ветки', 'to hang from a branch'],
      ['*gałąź* przemysłu', 'отрасль промышленности', 'a branch of industry'],
    ],
    [
      'Gałąź женского рода и склоняется gałęzi, gałęzią. Маленькая веточка – gałązka.',
      'Gałąź is feminine: tej gałęzi. A twig is gałązka.',
    ]
  ),
  sadzić: page(
    [
      'Wkładać do ziemi młodą roślinę albo cebulkę, żeby rosła.',
      'Закапывать в землю корни саженца или луковицу, чтобы росли.',
      'To put a young plant or a bulb into the ground so that it grows.',
    ],
    [
      ['*sadzić* drzewa', 'сажать деревья', 'to plant trees'],
      ['co roku *sadzę* pomidory', 'каждый год я сажаю помидоры', 'I plant tomatoes every year'],
      ['*posadziliśmy* jabłoń', 'мы посадили яблоню', 'we’ve planted an apple tree'],
      ['*posadź* to w cieniu', 'посади это в тени', 'plant this in the shade'],
      ['babcia *sadzi* kwiaty', 'бабушка сажает цветы', 'granny is planting flowers'],
    ],
    [
      [
        'Przed blokiem *posadzili* młode lipy i od razu postawili przy nich tabliczkę.',
        'Перед домом посадили молодые липы и сразу поставили возле них табличку.',
        'They planted young limes outside the block and put up a sign at once.',
      ],
      [
        'Szarlotka *posadziła* rabarbar i już planuje z niego trzy ciasta.',
        'Шарлотка посадила ревень и уже планирует из него три пирога.',
        'Szarlotka has planted rhubarb and is already planning three cakes from it.',
      ],
      [
        'Kiedy najlepiej *sadzić* truskawki, wiosną czy w sierpniu?',
        'Когда лучше сажать клубнику, весной или в августе?',
        'When is it best to plant strawberries, in spring or in August?',
      ],
    ],
    [
      ['*sadzić* w doniczce', 'сажать в горшок', 'to plant in a pot'],
      ['*posadzić* drzewo', 'посадить дерево', 'to plant a tree'],
    ],
    [
      'Рассаду, луковицы и деревья сажают – sadzić, а семена сеют – siać: sadzę pomidory, но sieję marchewkę.',
      'Seedlings, bulbs and trees go with sadzić, seeds with siać: sadzę pomidory, but sieję marchewkę.',
    ]
  ),
  rosnąć: page(
    [
      'Stawać się coraz większym: dziecko, drzewo, cena.',
      'Становиться всё больше: про ребёнка, дерево или цену.',
      'To get bigger and bigger: a child, a tree or a price.',
    ],
    [
      ['trawa szybko *rośnie*', 'трава быстро растёт', 'the grass grows fast'],
      ['*rosną* tu grzyby', 'здесь растут грибы', 'mushrooms grow here'],
      ['ale *urosłaś*!', 'ну ты и вымахала!', 'how you’ve grown!'],
      ['ceny *rosły*', 'цены росли', 'prices were rising'],
      [
        'syn *urósł* o pięć centymetrów',
        'сын вырос на пять сантиметров',
        'my son has grown five centimetres',
      ],
    ],
    [
      [
        'Drożdżowe ciasto *rośnie* w cieple, więc nie otwieraj okna.',
        'Дрожжевое тесто подходит в тепле, так что не открывай окно.',
        'Yeast dough rises in the warm, so don’t open the window.',
      ],
      [
        'Czynsz *rośnie* co roku, a kuchnia wcale nie robi się większa.',
        'Квартплата растёт каждый год, а кухня больше не становится.',
        'The rent goes up every year, but the kitchen gets no bigger.',
      ],
      [
        'Posadziłam awokado z pestki i *urosło* już do kolan.',
        'Я посадила авокадо из косточки, и оно уже выросло до колен.',
        'I planted an avocado stone and it’s already knee high.',
      ],
    ],
    [
      ['*rosnąć* jak na drożdżach', 'расти как на дрожжах', 'to shoot up'],
      [
        'apetyt *rośnie* w miarę jedzenia',
        'аппетит приходит во время еды',
        'the more you get, the more you want',
      ],
    ],
    [
      'Прошедшее время без «ną»: rósł, rosła, rośli, а не «rosnął». «Вырос» о ребёнке – urósł.',
      'The past has no ną: rósł, rosła, rośli, never “rosnął”.',
    ]
  ),
  kwitnąć: page(
    [
      'Mieć kwiaty. Zakwitnąć to zacząć je mieć.',
      'Стоять в цвету. Zakwitnąć – это зацвести.',
      'To have flowers out. Zakwitnąć means to come into flower.',
    ],
    [
      ['róże *kwitną* do października', 'розы цветут до октября', 'the roses flower till October'],
      ['kaktus *zakwitł*', 'кактус зацвёл', 'the cactus has flowered'],
      ['kiedy *kwitnie* lipa?', 'когда цветёт липа?', 'when does the lime tree bloom?'],
      ['łąka *kwitła* na żółto', 'луг цвёл жёлтым', 'the meadow was yellow with flowers'],
      ['zaraz *zakwitną* bzy', 'скоро зацветёт сирень', 'the lilac will be out soon'],
    ],
    [
      [
        'Kiedy *kwitną* kasztany, maturzyści wiedzą, że żarty się skończyły.',
        'Когда цветут каштаны, выпускники знают: шутки кончились.',
        'When the chestnuts bloom, school leavers know the fun is over.',
      ],
      [
        'Kaktus profesora *zakwitł*, ale profesor zauważył to dopiero na zdjęciu.',
        'Кактус профессора зацвёл, но профессор заметил это только на фотографии.',
        'The professor’s cactus flowered, but he only noticed it in a photo.',
      ],
      [
        'W kwietniu u nas pod oknem *zakwitnie* magnolia.',
        'В апреле у нас под окном зацветёт магнолия.',
        'In April the magnolia under our window will come out.',
      ],
    ],
    [
      ['*kwitnąć* na biało', 'цвести белым', 'to have white blossom'],
      ['interes *kwitnie*', 'дело процветает', 'business is booming'],
    ],
    [
      'Прошедшее – kwitł, kwitła, zakwitł, без «ną». А kwit – это квитанция.',
      'The past is kwitł, kwitła, without ną. A kwit is a receipt, not a flower.',
    ]
  ),
  więdnąć: page(
    [
      'Tracić świeżość i opadać, zwykle z braku wody.',
      'Терять свежесть и никнуть, обычно без воды.',
      'To lose freshness and droop, usually for lack of water.',
    ],
    [
      ['kwiaty *więdną*', 'цветы вянут', 'the flowers are wilting'],
      ['bukiet już *zwiądł*', 'букет уже завял', 'the bouquet has already wilted'],
      ['róża *więdła* powoli', 'роза вяла медленно', 'the rose was slowly fading'],
      ['bazylia zaraz *zwiędnie*', 'базилик вот-вот завянет', 'the basil is about to wilt'],
      ['nie daj jej *zwiędnąć*', 'не дай ей завянуть', 'don’t let it wilt'],
    ],
    [
      [
        'W upał pomidory na balkonie *więdną* już przed południem.',
        'В жару помидоры на балконе вянут ещё до полудня.',
        'In a heatwave the balcony tomatoes wilt before noon.',
      ],
      [
        'Bociana dostała tyle róż, że połowa *zwiędła*, zanim znalazły się wazony.',
        'Бочане подарили столько роз, что половина завяла, пока нашлись вазы.',
        'Bociana got so many roses that half had wilted before enough vases turned up.',
      ],
      [
        'Podlej paprotkę, bo całkiem *zwiędnie*.',
        'Полей папоротник, а то совсем завянет.',
        'Water the fern or it’ll wilt completely.',
      ],
    ],
    [
      ['uszy *więdną*', 'уши вянут', 'it’s painful to hear'],
      ['*zwiędnąć* z upału', 'завять от жары', 'to wilt in the heat'],
    ],
    [
      'Прошедшее у мужского рода с «ą»: wiądł, zwiądł, а дальше через «ę»: więdła, zwiędły.',
      'The vowel changes in the past: zwiądł, but zwiędła and zwiędły.',
    ]
  ),
  owca: page(
    [
      'Zwierzę, które daje wełnę i mleko. Lubi żyć w stadzie.',
      'Домашнее животное, которое даёт шерсть и молоко и держится стада.',
      'A farm animal that gives wool and milk and likes to stay with the flock.',
    ],
    [
      ['stado *owiec*', 'стадо овец', 'a flock of sheep'],
      ['hodować *owce*', 'разводить овец', 'to keep sheep'],
      ['strzyc *owcę*', 'стричь овцу', 'to shear a sheep'],
      ['*owca* z małym', 'овца с ягнёнком', 'a sheep with her lamb'],
      ['pies biegnie za *owcami*', 'собака бежит за овцами', 'the dog is running after the sheep'],
    ],
    [
      [
        'W górach nasz autobus czekał kwadrans, aż *owce* przejdą przez drogę.',
        'В горах наш автобус четверть часа ждал, пока овцы перейдут дорогу.',
        'In the mountains our bus waited a quarter of an hour for the sheep to cross the road.',
      ],
      [
        'Prawdziwy oscypek robi się głównie z mleka *owiec*, dlatego zimą trudno go kupić.',
        'Настоящий осцыпек делают в основном из овечьего молока, поэтому зимой его трудно купить.',
        'Real oscypek is made mainly from sheep’s milk, which is why it’s hard to get in winter.',
      ],
      [
        'Nawet *owca* zna głos swojego pasterza, a nasz pies udaje, że nas nie zna.',
        'Даже овца знает голос своего пастуха, а наш пёс делает вид, что мы незнакомы.',
        'Even a sheep knows its shepherd’s voice, while our dog pretends he’s never met us.',
      ],
    ],
    [
      ['czarna *owca*', 'паршивая овца', 'the black sheep'],
      ['i wilk syty, i *owca* cała', 'и волки сыты, и овцы целы', 'everybody gets what they want'],
    ],
    [
      'Чтобы уснуть, поляки считают не овец, а баранов: liczyć barany.',
      'To fall asleep, Poles count not sheep but rams: liczyć barany.',
    ]
  ),
  koza: page(
    [
      'Zwierzę z rogami i bródką. Daje mleko i wejdzie na każdą skałę.',
      'Животное с рогами и бородкой. Даёт молоко и залезет на любую скалу.',
      'An animal with horns and a little beard. It gives milk and can climb any rock.',
    ],
    [
      ['mleko od *kozy*', 'козье молоко', 'goat’s milk'],
      ['karmić *kozę*', 'кормить козу', 'to feed a goat'],
      ['*koza* na skale', 'коза на скале', 'a goat on a rock'],
      ['stado *kóz*', 'стадо коз', 'a herd of goats'],
      ['zagroda z *kozami*', 'загон с козами', 'a goat pen'],
    ],
    [
      [
        'Gospodarz trzyma dwie *kozy* i sprzedaje świeży ser.',
        'Хозяин держит двух коз и продаёт свежий сыр.',
        'The farmer keeps two goats and sells fresh cheese.',
      ],
      [
        'Teodor obliczył wysokość płotu, ale *koza* nie czytała jego obliczeń.',
        'Теодор рассчитал высоту забора, но коза его расчётов не читала.',
        'Teodor calculated the height of the fence, but the goat hadn’t read his calculations.',
      ],
      [
        'Nie znam tego tańca, ale raz *kozie* śmierć, idę na parkiet.',
        'Я не знаю этого танца, но была не была, иду танцевать.',
        'I don’t know this dance, but here goes, I’m off to the dance floor.',
      ],
    ],
    [
      ['raz *kozie* śmierć', 'была не была', 'here goes nothing'],
      [
        'przyszła *koza* do woza',
        'сам прибежал, как понадобилось',
        'now you come running, when you need something',
      ],
    ],
    [
      'Koza – ещё и печка-буржуйка, а siedzieć w kozie – сидеть в школе после уроков за плохое поведение.',
      'Koza is also a small iron stove, and siedzieć w kozie means to be kept in after school.',
    ]
  ),
  kura: page(
    [
      'Ptak, który chodzi po podwórku i znosi jajka.',
      'Домашняя птица, которая несёт яйца.',
      'The farmyard bird that lays eggs.',
    ],
    [
      ['*kura* znosi jajka', 'курица несёт яйца', 'a hen lays eggs'],
      ['karmić *kury*', 'кормить кур', 'to feed the hens'],
      ['jajka od szczęśliwych *kur*', 'яйца от счастливых кур', 'eggs from happy hens'],
      ['rosół z *kury*', 'куриный бульон', 'chicken broth'],
      ['gonić *kurę* po podwórku', 'гоняться за курицей по двору', 'to chase a hen round the yard'],
    ],
    [
      [
        'Na wsi chodzę spać z *kurami*, ale wstaję dopiero na obiad.',
        'В деревне я ложусь с курами, но встаю только к обеду.',
        'In the country I go to bed with the hens, but I only get up for lunch.',
      ],
      [
        'Kod na jajku zaczyna się od trójki, czyli *kura* żyła w klatce.',
        'Код на яйце начинается с тройки, значит, курица жила в клетке.',
        'The code on the egg starts with a three, so the hen was kept in a cage.',
      ],
      [
        'Lekarz pisze jak *kura* pazurem, na szczęście receptę dostałam w telefonie.',
        'Врач пишет как курица лапой, хорошо, что рецепт пришёл мне на телефон.',
        'The doctor’s handwriting is a scrawl. Luckily, the prescription came to my phone.',
      ],
    ],
    [
      ['pisać jak *kura* pazurem', 'писать как курица лапой', 'to have terrible handwriting'],
      ['*kura* domowa', 'домохозяйка (пренебрежительно)', 'a housewife (dismissive)'],
    ],
    [
      'Живая птица – kura, а мясо в магазине – чаще kurczak: pierś z kurczaka, kurczak z ryżem.',
      'The live bird is kura, but the meat in the shop is usually kurczak: pierś z kurczaka, kurczak z ryżem.',
    ]
  ),
  kaczka: page(
    [
      'Ptak z szerokim dziobem, który dobrze pływa.',
      'Птица с широким клювом, которая отлично плавает.',
      'A water bird with a broad beak.',
    ],
    [
      ['*kaczka* z jabłkami', 'утка с яблоками', 'duck with apples'],
      ['karmić *kaczki*', 'кормить уток', 'to feed the ducks'],
      ['pierś z *kaczki*', 'утиная грудка', 'a duck breast'],
      ['staw pełen *kaczek*', 'пруд, полный уток', 'a pond full of ducks'],
      ['*kaczkę* pieczemy dwie godziny', 'утку запекаем два часа', 'roast the duck for two hours'],
    ],
    [
      [
        'Nie karm *kaczek* chlebem, bo im szkodzi. Lepsza jest sałata.',
        'Не корми уток хлебом, он им вреден. Лучше дай салат.',
        'Don’t feed the ducks bread, it’s bad for them. Lettuce is better.',
      ],
      [
        'Wiadomość o darmowej kawie okazała się *kaczką* dziennikarską, ale kolejka już stała.',
        'Новость о бесплатном кофе оказалась газетной уткой, но очередь уже стояла.',
        'The news about free coffee turned out to be a hoax, but the queue had already formed.',
      ],
      [
        'W niedzielę Szarlotka piecze *kaczkę* z jabłkami, wpadnij o drugiej.',
        'В воскресенье Шарлотка запекает утку с яблоками, заходи в два.',
        'Szarlotka is roasting a duck with apples on Sunday, drop by at two.',
      ],
    ],
    [
      ['puszczać *kaczki* na wodzie', 'пускать «блинчики» по воде', 'to skim stones'],
      ['*kaczka* dziennikarska', 'газетная утка', 'a hoax in the press'],
    ],
    [
      'Kwakać по-польски – «крякать»: kaczka kwacze. А лягушка «квакает» иначе: żaba kumka.',
      'Puszczać kaczki has no ducks in it: you skim stones across the water. Real ducks kwaczą.',
    ]
  ),
  indyk: page(
    [
      'Duży ptak z czerwoną szyją. Jego mięso jest chude.',
      'Крупная птица с красной шеей. Мясо у неё нежирное.',
      'A big bird with a red neck. Its meat is lean.',
    ],
    [
      ['pierś z *indyka*', 'грудка индейки', 'a turkey breast'],
      ['*indyk* w sosie', 'индейка в соусе', 'turkey in sauce'],
      ['sałatka z *indykiem*', 'салат с индейкой', 'turkey salad'],
      ['hodować *indyki*', 'разводить индюков', 'to raise turkeys'],
      ['farma *indyków*', 'индюшачья ферма', 'a turkey farm'],
    ],
    [
      [
        'Poproszę pół kilo mielonego z *indyka*.',
        'Полкило фарша из индейки, пожалуйста.',
        'Half a kilo of turkey mince, please.',
      ],
      [
        'Zamiast wędliny kładę na chleb pieczonego *indyka*, jest mniej słony.',
        'Вместо колбасы кладу на хлеб запечённую индейку, она не такая солёная.',
        'I put roast turkey on my bread instead of cold cuts, it’s less salty.',
      ],
      [
        'Nadął się jak *indyk*, bo kelner podał zupę najpierw mnie.',
        'Он надулся как индюк, потому что официант сначала подал суп мне.',
        'He puffed himself up like a turkey because the waiter had served me my soup first.',
      ],
    ],
    [
      ['nadęty jak *indyk*', 'надутый как индюк', 'as puffed up as a turkey'],
      ['kotlet z *indyka*', 'котлета из индейки', 'a turkey cutlet'],
    ],
    [
      '«Индейка» в магазине – мужского рода, indyk: filet z indyka. Indyczka – это самка.',
      'The bird and its meat are the same word: filet z indyka. An indyczka is a female turkey.',
    ]
  ),
  mysz: page(
    [
      'Małe szare zwierzę z długim ogonem. Także to, czym klikasz przy komputerze.',
      'Маленький серый зверёк с длинным хвостом. И то, чем щёлкают у компьютера.',
      'A small grey animal with a long tail. Also what you click with at a computer.',
    ],
    [
      ['biała *mysz*', 'белая мышь', 'a white mouse'],
      ['ogon *myszy*', 'мышиный хвост', 'a mouse’s tail'],
      ['ruszyć *myszą*', 'пошевелить мышкой', 'to move the mouse'],
      ['kot poluje na *myszy*', 'кот охотится на мышей', 'the cat hunts mice'],
      ['pułapka na *myszy*', 'мышеловка', 'a mousetrap'],
    ],
    [
      [
        'Kliknij prawym przyciskiem *myszy* i wybierz „kopiuj”.',
        'Щёлкни правой кнопкой мыши и выбери «копировать».',
        'Right-click and choose “copy”.',
      ],
      [
        'Siedziałam cicho jak *mysz* pod miotłą, a szef i tak zapytał właśnie mnie.',
        'Я сидела тихо как мышь, а начальник всё равно спросил именно меня.',
        'I kept as quiet as a mouse, but the boss asked me anyway.',
      ],
      [
        'Bociana zobaczyła *mysz* i zaśpiewała najwyższy dźwięk w karierze.',
        'Бочана увидела мышь и взяла самую высокую ноту в карьере.',
        'Bociana saw a mouse and hit the highest note of her career.',
      ],
    ],
    [
      ['szara *mysz*', 'серая мышка, незаметный человек', 'somebody nobody notices'],
      ['cicho jak *mysz* pod miotłą', 'тихо как мышь', 'as quiet as a mouse'],
    ],
    [
      'У компьютера чаще говорят myszka: kliknij myszką. Дословно cicho jak mysz pod miotłą – «тихо как мышь под метлой».',
      'The one by the computer is mostly called myszka: kliknij myszką. And the quiet Polish mouse sits under a broom.',
    ]
  ),
  jeleń: page(
    [
      'Duże zwierzę leśne. Samiec ma piękne, wielkie rogi.',
      'Крупный лесной зверь. У самца большие ветвистые рога.',
      'A large forest animal. The male has big branching antlers.',
    ],
    [
      ['stado *jeleni*', 'стадо оленей', 'a herd of deer'],
      ['rogi *jelenia*', 'рога оленя', 'a stag’s antlers'],
      ['uwaga na *jelenie*', 'осторожно, олени', 'watch out for deer'],
      ['młody *jeleń*', 'молодой олень', 'a young stag'],
      ['spotkanie z *jeleniem*', 'встреча с оленем', 'an encounter with a deer'],
    ],
    [
      [
        'Zwolnij, wieczorem *jelenie* często przechodzą przez drogę.',
        'Сбавь скорость, вечером олени часто переходят дорогу.',
        'Slow down, deer often cross the road in the evening.',
      ],
      [
        'We wrześniu w Bieszczadach słychać nocą ryk *jeleni*.',
        'В сентябре в Бещадах по ночам слышно, как ревут олени.',
        'In September you can hear the stags roaring at night in the Bieszczady mountains.',
      ],
      [
        'Dwieście złotych za przyszycie guzika? Proszę poszukać innego *jelenia*.',
        'Двести злотых за пришитую пуговицу? Поищите другого простака.',
        'Two hundred zlotys to sew on a button? Find yourself another mug.',
      ],
    ],
    [
      ['robić z kogoś *jelenia*', 'держать кого-то за дурака', 'to take somebody for a mug'],
      ['szukać *jelenia*', 'искать простака', 'to look for a sucker'],
    ],
    [
      'В разговоре jeleń – ещё и простак, которого легко обмануть. А маленькая стройная косуля – это sarna.',
      'Colloquially jeleń is also a sucker, somebody easy to cheat. The small, slender roe deer is sarna.',
    ]
  ),
  wróbel: page(
    [
      'Mały, szaro-brązowy ptak, który mieszka w mieście i nie boi się ludzi.',
      'Маленькая серо-коричневая птица. Живёт в городе и не боится людей.',
      'A small grey-brown bird that lives in towns and isn’t afraid of people.',
    ],
    [
      ['mały *wróbel*', 'маленький воробей', 'a little sparrow'],
      ['gniazdo *wróbla*', 'гнездо воробья', 'a sparrow’s nest'],
      ['karmić *wróble*', 'кормить воробьёв', 'to feed the sparrows'],
      ['stado *wróbli*', 'стая воробьёв', 'a flock of sparrows'],
      [
        'podzielić się bułką z *wróblem*',
        'поделиться булкой с воробьём',
        'to share your roll with a sparrow',
      ],
    ],
    [
      [
        'Zimą wieszam na balkonie karmnik dla *wróbli*.',
        'Зимой я вешаю на балконе кормушку для воробьёв.',
        'In winter I put up a bird feeder on the balcony for the sparrows.',
      ],
      [
        'Umowa jest mała, ale pewna: lepszy *wróbel* w garści niż gołąb na dachu.',
        'Контракт небольшой, зато надёжный: лучше синица в руках, чем журавль в небе.',
        'It’s a small contract but a sure one: a bird in the hand is worth two in the bush.',
      ],
      [
        'O ich ślubie ćwierkają już wszystkie *wróble*, tylko pan młody jeszcze nic nie wie.',
        'Об их свадьбе уже все воробьи чирикают, только жених ещё ничего не знает.',
        'The whole town is talking about their wedding. Only the groom hasn’t heard yet.',
      ],
    ],
    [
      ['lepszy *wróbel* w garści', 'лучше синица в руках', 'a bird in the hand'],
      [
        'strzelać z armaty do *wróbla*',
        'стрелять из пушки по воробьям',
        'to use a sledgehammer to crack a nut',
      ],
    ],
    [
      'Вместо синицы и журавля у поляков воробей и голубь: lepszy wróbel w garści niż gołąb na dachu.',
      'In the Polish proverb the bird in the hand is a sparrow, and the one you can’t catch is a pigeon on the roof.',
    ]
  ),
  wrona: page(
    [
      'Duży, mądry ptak, szary z czarną głową i czarnymi skrzydłami.',
      'Крупная умная птица, серая с чёрной головой и крыльями.',
      'A big, clever bird, grey with a black head and wings.',
    ],
    [
      ['*wrona* kracze', 'ворона каркает', 'a crow is cawing'],
      ['gniazdo *wrony*', 'гнездо вороны', 'a crow’s nest'],
      ['stado *wron*', 'стая ворон', 'a flock of crows'],
      [
        'przegonić *wronę* z balkonu',
        'прогнать ворону с балкона',
        'to chase a crow off the balcony',
      ],
      ['pies szczeka na *wrony*', 'собака лает на ворон', 'the dog barks at the crows'],
    ],
    [
      [
        'Nie zostawiaj śniadania na ławce, *wrony* tylko na to czekają.',
        'Не оставляй завтрак на скамейке, вороны только этого и ждут.',
        'Don’t leave your breakfast on the bench, that’s just what the crows are waiting for.',
      ],
      [
        'W tym biurze wszyscy szepczą. Kiedy wejdziesz między *wrony*, musisz krakać jak i one.',
        'В этом офисе все говорят шёпотом. С волками жить – по-волчьи выть.',
        'Everyone in this office whispers. When in Rome, do as the Romans do.',
      ],
      [
        '*Wrony* zapamiętują twarze, więc lepiej im się nie narażać.',
        'Вороны запоминают лица, так что лучше с ними не ссориться.',
        'Crows remember faces, so it’s best not to get on the wrong side of them.',
      ],
    ],
    [
      ['kiedy wejdziesz między *wrony*', 'с волками жить…', 'when in Rome…'],
      ['*wrona* siwa', 'серая ворона', 'a hooded crow'],
    ],
    [
      'Ворон – это kruk. А biały kruk – очень редкая книга, а не «белая ворона».',
      'The raven is kruk, and a biały kruk, “a white raven”, is a very rare book.',
    ]
  ),
  osa: page(
    [
      'Owad w żółto-czarne paski. Żądli, a miodu nie robi.',
      'Насекомое в жёлто-чёрную полоску. Жалит, а мёда не даёт.',
      'A yellow and black striped insect that stings and makes no honey.',
    ],
    [
      ['użądliła mnie *osa*', 'меня ужалила оса', 'I’ve been stung by a wasp'],
      ['gniazdo *os*', 'осиное гнездо', 'a wasps’ nest'],
      ['odgonić *osę*', 'отогнать осу', 'to shoo a wasp away'],
      ['*osy* lecą do słodkiego', 'осы летят на сладкое', 'wasps go for anything sweet'],
      [
        'uważaj, siedzisz obok *osy*',
        'осторожно, рядом с тобой оса',
        'careful, there’s a wasp next to you',
      ],
    ],
    [
      [
        'Nie machaj rękami, *osa* sama odleci.',
        'Не маши руками, оса сама улетит.',
        'Don’t wave your arms about, the wasp will go away on its own.',
      ],
      [
        'Pod dachem jest gniazdo *os*, trzeba wezwać fachowca.',
        'Под крышей осиное гнездо, надо вызвать специалиста.',
        'There’s a wasps’ nest under the roof, we’ll have to call somebody in.',
      ],
      [
        'Od rana jest zła jak *osa*, bo ktoś wypił jej kawę.',
        'Она с утра злая как оса: кто-то выпил её кофе.',
        'She’s been in a foul mood since morning, because somebody drank her coffee.',
      ],
    ],
    [
      ['zły jak *osa*', 'злой как оса', 'like a bear with a sore head'],
      ['talia *osy*', 'осиная талия', 'a wasp waist'],
    ],
    [
      'Осы и пчёлы żądlą: użądliła mnie osa. А комары gryzą: pogryzły mnie komary.',
      'Wasps and bees żądlą: użądliła mnie osa. Mosquitoes gryzą: pogryzły mnie komary.',
    ]
  ),
  biedronka: page(
    [
      'Mały czerwony owad w czarne kropki, przyjaciel ogrodników.',
      'Маленький красный жук в чёрную точку. Садоводы его любят.',
      'A small red beetle with black spots, and a gardener’s friend.',
    ],
    [
      ['*biedronka* na liściu', 'божья коровка на листе', 'a ladybird on a leaf'],
      ['kropki *biedronki*', 'точки божьей коровки', 'a ladybird’s spots'],
      ['znaleźć *biedronkę*', 'найти божью коровку', 'to find a ladybird'],
      ['bajka o *biedronce*', 'сказка о божьей коровке', 'a story about a ladybird'],
      ['kubek w *biedronki*', 'кружка с божьими коровками', 'a mug with ladybirds on it'],
    ],
    [
      [
        '*Biedronki* zjadają mszyce, więc nie usuwaj ich z róż.',
        'Божьи коровки едят тлю, так что не убирай их с роз.',
        'Ladybirds eat greenfly, so leave them on the roses.',
      ],
      [
        'Córka nosi kalosze w *biedronki* nawet w słońce, tak na wszelki wypadek.',
        'Дочка носит резиновые сапоги с божьими коровками даже в солнечный день, просто на всякий случай.',
        'My daughter wears her ladybird wellies even in the sunshine, just in case.',
      ],
      [
        'Jesienią *biedronki* chowają się w oknach i śpią tam do wiosny.',
        'Осенью божьи коровки забираются в оконные рамы и спят там до весны.',
        'In autumn ladybirds hide in the window frames and sleep there until spring.',
      ],
    ],
    [
      ['*biedronka* siedmiokropka', 'семиточечная божья коровка', 'a seven-spot ladybird'],
      ['sukienka w *biedronki*', 'платье с божьими коровками', 'a dress with ladybirds on it'],
    ],
    [
      'Рисунок на вещи – w и винительный: kubek w biedronki, sukienka w kropki. А в стишке просят: biedronko, leć do nieba!',
      'A pattern takes w with the accusative: kubek w biedronki, sukienka w kropki. And in the children’s rhyme: biedronko, leć do nieba!',
    ]
  ),
  ślimak: page(
    [
      'Małe, bardzo powolne zwierzę. Swój dom nosi ze sobą.',
      'Маленькое и очень медленное животное, которое носит дом с собой.',
      'A small, very slow creature that carries its house around.',
    ],
    [
      ['muszla *ślimaka*', 'раковина улитки', 'a snail’s shell'],
      [
        'poruszać się w tempie *ślimaka*',
        'двигаться со скоростью улитки',
        'to move at a snail’s pace',
      ],
      ['*ślimaki* zjadły mi sałatę', 'улитки съели мой салат', 'the snails have eaten my lettuce'],
      ['walczyć ze *ślimakami*', 'бороться с улитками', 'to fight the snails in your garden'],
      ['*ślimak* na liściu kapusty', 'улитка на капустном листе', 'a snail on a cabbage leaf'],
    ],
    [
      [
        'Po deszczu patrz pod nogi, na chodniku jest pełno *ślimaków*.',
        'После дождя смотри под ноги, на тротуаре полно улиток.',
        'Watch your step after the rain, the pavement is full of snails.',
      ],
      [
        'Internet działa dziś jak *ślimak*, film załaduje się chyba na święta.',
        'Интернет сегодня ползёт как улитка, фильм загрузится разве что к праздникам.',
        'The internet is crawling today, the film might load by Christmas.',
      ],
      [
        'Zjazd z autostrady to długi *ślimak*, więc zwolnij wcześniej.',
        'Съезд с автострады – это длинная петля, так что притормози заранее.',
        'The motorway exit is a long loop, so slow down in good time.',
      ],
    ],
    [
      [
        '*ślimak*, ślimak, pokaż rogi',
        'улитка, улитка, высуни рога',
        'snail, snail, put out your horns',
      ],
      ['wlec się jak *ślimak*', 'плестись как улитка', 'to crawl along at a snail’s pace'],
    ],
    [
      'Слизень по-польски – тоже ślimak, только без домика: ślimak bez muszli.',
      'A slug is a ślimak too, only without a shell: ślimak bez muszli.',
    ]
  ),
};
