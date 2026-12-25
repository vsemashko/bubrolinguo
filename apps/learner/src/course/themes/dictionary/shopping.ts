import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  przymierzyć: page(
    [
      'Włożyć na chwilę w sklepie i zobaczyć w lustrze, że to nie to.',
      'Надеть на минутку в магазине и увидеть в зеркале, что это не то.',
      'To put something on in the shop for a moment and see in the mirror that it isn’t you.',
    ],
    [
      ['mogę to *przymierzyć*?', 'можно это примерить?', 'can I try this on?'],
      ['*przymierz* większy rozmiar', 'примерь размер побольше', 'try a bigger size'],
      ['*przymierzyłam* pięć par', 'я примерила пять пар', 'I’ve tried on five pairs'],
      [
        'nie lubię *przymierzać* spodni',
        'не люблю мерить брюки',
        'I don’t like trying on trousers',
      ],
      ['niech pan *przymierzy* ten płaszcz', 'примерьте это пальто', 'try on this coat, sir'],
    ],
    [
      [
        'Zanim *przymierzysz* sukienkę, spójrz na cenę, a potem już tylko na sukienkę.',
        'Прежде чем примерить платье, посмотри на цену, а потом уже только на платье.',
        'Before you try the dress on, look at the price, and after that only at the dress.',
      ],
      [
        'Teodor *przymierzył* kask i nie chciał go zdjąć aż do domu.',
        'Теодор примерил каску и не хотел её снимать до самого дома.',
        'Teodor tried on a helmet and wouldn’t take it off until we got home.',
      ],
      [
        'Kto *przymierza* tylko lewy but, ten w domu odkrywa, że prawy jest mniejszy.',
        'Кто меряет только левый ботинок, тот дома узнаёт, что правый меньше.',
        'If you only try on the left shoe, you find out at home that the right one is smaller.',
      ],
    ],
    [
      ['*przymierzyć* w przymierzalni', 'примерить в примерочной', 'to try on in the fitting room'],
      [
        '*przymierzyć* przed lustrem',
        'примерить перед зеркалом',
        'to try on in front of the mirror',
      ],
    ],
    [
      'Zmierzyć – прежде всего измерить: gorączkę, pokój. Про одежду говорят и mierzyć, но точнее przymierzyć.',
      'Zmierzyć is first of all to measure: a room, a temperature. For clothes people say mierzyć too, but przymierzyć is the exact word.',
    ]
  ),
  promocja: page(
    [
      'Taniej niż wczoraj. Dlatego kupujesz trzy zamiast jednego.',
      'Дешевле, чем вчера. Поэтому берёшь три вместо одного.',
      'Cheaper than yesterday, so you buy three instead of one.',
    ],
    [
      ['wielka *promocja*', 'большая акция', 'a big special offer'],
      ['kupić w *promocji*', 'купить по акции', 'to buy on special offer'],
      ['koniec *promocji*', 'конец акции', 'the end of the special offer'],
      ['polować na *promocje*', 'охотиться за скидками', 'to hunt for special offers'],
      [
        'tydzień z *promocją* na kawę',
        'неделя со скидкой на кофе',
        'a week with an offer on coffee',
      ],
    ],
    [
      [
        'Masło było w *promocji*, więc jemy teraz masło z odrobiną chleba.',
        'Масло продавали со скидкой, так что теперь едим масло с кусочком хлеба.',
        'Butter was on offer, so now we’re eating butter with a little bread.',
      ],
      [
        '*Promocja* trwa do niedzieli albo do ostatniego odkurzacza.',
        'Акция действует до воскресенья или до последнего пылесоса.',
        'The offer lasts until Sunday or until the last vacuum cleaner.',
      ],
      [
        'Dzięki tym *promocjom* oszczędziłem w tym miesiącu więcej, niż zarobiłem.',
        'Благодаря этим акциям экономия за месяц вышла больше зарплаты.',
        'Thanks to these offers I’ve saved more this month than I’ve earned.',
      ],
    ],
    [
      ['być w *promocji*', 'продаваться по акции', 'to be on special offer'],
      ['*promocja* książki', 'презентация книги', 'a book launch'],
    ],
    [
      'Акция в магазине – promocja. Akcja – это действие фильма, акция протеста или бумага на бирже (akcje).',
      'In a shop it means lower prices. Getting a better job is awans, not promocja.',
    ]
  ),
  paragon: page(
    [
      'Kawałek papieru z kasy. Potrzebny dopiero wtedy, kiedy go nie ma.',
      'Бумажка с кассы. Нужна только тогда, когда её уже нет.',
      'A slip of paper from the till. You only need it once it’s gone.',
    ],
    [
      ['czy podać *paragon*?', 'чек нужен?', 'would you like the receipt?'],
      ['nie mam *paragonu*', 'у меня нет чека', 'I don’t have the receipt'],
      ['zwrot tylko z *paragonem*', 'возврат только с чеком', 'returns only with a receipt'],
      ['cena na *paragonie*', 'цена в чеке', 'the price on the receipt'],
      ['torba pełna *paragonów*', 'сумка, полная чеков', 'a bag full of receipts'],
    ],
    [
      [
        'Trzymam *paragony* z pięciu lat, ale nigdy nie ma wśród nich tego właściwego.',
        'Храню чеки за пять лет, но нужного среди них никогда нет.',
        'I keep five years of receipts, but never the right one.',
      ],
      [
        'Na *paragonie* był szampan, którego nikt przy stole nie zamawiał.',
        'В чеке было шампанское, которого никто за столом не заказывал.',
        'There was champagne on the receipt that nobody at the table had ordered.',
      ],
      [
        'Lista zakupów Dzejsona jest krótsza niż jego *paragon*: „mięso”.',
        'Список покупок Джейсона короче, чем его чек: «мясо».',
        'Dzejson’s shopping list is shorter than his receipt: “meat”.',
      ],
    ],
    [
      ['wydrukować *paragon*', 'напечатать чек', 'to print a receipt'],
      ['zachować *paragon*', 'сохранить чек', 'to keep the receipt'],
    ],
    [
      'Czek – это банковский чек. В магазине дают paragon, а для фирмы – fakturę.',
      'Czek is a bank cheque. In a shop you get a paragon, and a company asks for a faktura.',
    ]
  ),
  zwrot: page(
    [
      'Rzecz wraca do sklepu, a pieniądze do ciebie.',
      'Вещь возвращается в магазин, а деньги – к тебе.',
      'The thing goes back to the shop and the money comes back to you.',
    ],
    [
      ['*zwrot* pieniędzy', 'возврат денег', 'a refund'],
      ['czternaście dni na *zwrot*', 'четырнадцать дней на возврат', 'fourteen days to return it'],
      ['nie przyjmujemy *zwrotów*', 'возвраты не принимаем', 'no returns'],
      ['paczka ze *zwrotem*', 'посылка с возвратом', 'a parcel with a return'],
      [
        'informacja o *zwrocie* podatku',
        'сообщение о возврате налога',
        'information about a tax refund',
      ],
    ],
    [
      [
        '*Zwrot* kaucji dostaniemy w ciągu miesiąca, chyba że znajdą dziurę za szafą.',
        'Залог вернут в течение месяца, если не найдут дыру за шкафом.',
        'We’ll get the deposit back within a month, unless they find the hole behind the wardrobe.',
      ],
      [
        'Po świętach w kolejce do *zwrotów* stoją same swetry z reniferem.',
        'После праздников в очереди на возврат стоят одни свитера с оленями.',
        'After Christmas the queue for returns is nothing but reindeer jumpers.',
      ],
      [
        'Bilety są bez możliwości *zwrotu*, nawet jeśli Bociana zachoruje.',
        'Билеты возврату не подлежат, даже если Бочана заболеет.',
        'The tickets are non-refundable, even if Bociana falls ill.',
      ],
    ],
    [
      ['*zwrot* kosztów', 'возмещение расходов', 'reimbursement'],
      ['*zwrot* kaucji', 'возврат залога', 'the return of a deposit'],
    ],
    [
      'Ещё zwrot – это выражение: „na zapas” to przydatny zwrot. И команда «кругом!»: w tył zwrot!',
      'Zwrot is also a set phrase: „na zapas” to przydatny zwrot.',
    ]
  ),
  wymienić: page(
    [
      'Oddać jedno i dostać drugie: za mały sweter na większy, starą rurę na nową.',
      'Отдать одно и получить другое: маленький свитер на большой, старую трубу на новую.',
      'To give one thing back and get another: a small jumper for a bigger one, an old pipe for a new one.',
    ],
    [
      [
        '*wymienić* buty na większe',
        'обменять ботинки на размер больше',
        'to change shoes for a bigger size',
      ],
      ['*wymieniliśmy* okna', 'мы поменяли окна', 'we’ve replaced the windows'],
      ['*wymień* żarówkę', 'поменяй лампочку', 'change the light bulb'],
      [
        'gdzie można *wymieniać* pieniądze?',
        'где можно менять деньги?',
        'where can one change money?',
      ],
      ['*wymienię* to jutro', 'я поменяю это завтра', 'I’ll exchange it tomorrow'],
    ],
    [
      [
        'Fachowiec *wymienił* uszczelkę, a przy okazji całą łazienkę.',
        'Мастер заменил прокладку, а заодно и всю ванную.',
        'The repairman replaced the seal and, while he was at it, the whole bathroom.',
      ],
      [
        'Czy mogą mi państwo *wymienić* tę książkę na taką, która dobrze się kończy?',
        'Не могли бы вы обменять мне эту книгу на такую, которая хорошо кончается?',
        'Could you exchange this book for one that ends well?',
      ],
      [
        'Proszę *wymienić* trzy największe rzeki w Polsce. Wannę Bociany proszę pominąć.',
        'Назовите три крупнейшие реки Польши. Ванну Бочаны просим не считать.',
        'Name the three largest rivers in Poland. Please leave out Bociana’s bath.',
      ],
    ],
    [
      ['*wymienić* olej', 'поменять масло', 'to change the oil'],
      ['*wymienić* się numerami', 'обменяться номерами', 'to exchange phone numbers'],
    ],
    [
      'Zmienić – сделать другим: zmienić plany. Wymienić – взять новое вместо старого: wymienić baterię.',
      'Zmienić makes a thing different: zmienić plany. Wymienić puts a new one in its place: wymienić baterię.',
    ]
  ),
  reklamacja: page(
    [
      'Mówisz sklepowi, że rzecz jest zepsuta, i prosisz o nową albo o pieniądze.',
      'Сообщаешь магазину, что вещь сломана, и просишь новую или деньги назад.',
      'You tell the shop that the thing is faulty and ask for a new one or your money.',
    ],
    [
      ['złożyć *reklamację*', 'подать жалобу на товар', 'to make a complaint'],
      ['*reklamacja* butów', 'жалоба на обувь', 'a complaint about shoes'],
      ['odpowiedź na *reklamację*', 'ответ на жалобу', 'the reply to a complaint'],
      ['kłopot z *reklamacją*', 'возня с претензией', 'trouble with a complaint'],
      ['napisać w *reklamacji*', 'написать в жалобе', 'to write in a complaint'],
    ],
    [
      [
        'Sklep odrzucił *reklamację*, bo na butach były ślady używania, czyli nóg.',
        'Магазин отклонил жалобу: на ботинках были следы использования, то есть ног.',
        'The shop rejected the complaint because the shoes showed signs of use, namely feet.',
      ],
      [
        'Na odpowiedź w sprawie *reklamacji* czeka się do czternastu dni.',
        'Ответа на претензию ждут до четырнадцати дней.',
        'It takes up to fourteen days to get a reply to a complaint.',
      ],
      [
        'Po trzeciej *reklamacji* sprzedawca zaczął witać mnie po imieniu.',
        'После третьей жалобы продавец стал здороваться со мной по имени.',
        'After my third complaint the shop assistant began to greet me by name.',
      ],
    ],
    [
      ['uznać *reklamację*', 'признать претензию обоснованной', 'to accept a complaint'],
      ['rozpatrzyć *reklamację*', 'рассмотреть претензию', 'to consider a complaint'],
    ],
    [
      'Похоже на рекламу, но значит другое: реклама – это reklama. На шумного соседа reklamację не подают, на него – skarga.',
      'It looks like reklama, advertising, but means something else. About a noisy neighbour you make a skarga.',
    ]
  ),
  gwarancja: page(
    [
      'Przez dwa lata naprawiają za darmo. Rzecz psuje się w trzecim roku.',
      'Два года чинят бесплатно. На третий год вещь ломается.',
      'They repair it for free for two years. It breaks in the third.',
    ],
    [
      ['*gwarancja* na dwa lata', 'гарантия на два года', 'a two-year guarantee'],
      ['być na *gwarancji*', 'быть на гарантии', 'to be under guarantee'],
      ['naprawa w ramach *gwarancji*', 'ремонт по гарантии', 'a repair under guarantee'],
      ['dać *gwarancję*', 'дать гарантию', 'to give a guarantee'],
      ['telewizor z *gwarancją*', 'телевизор с гарантией', 'a television with a guarantee'],
    ],
    [
      [
        'Dzejson daje na swoją pracę *gwarancję*: póki stoi obok, wszystko działa.',
        'Джейсон даёт на свою работу гарантию: пока он стоит рядом, всё работает.',
        'Dzejson gives a guarantee on his work: as long as he stands next to it, it runs.',
      ],
      [
        'Nie ma *gwarancji*, że będzie słońce, ale komary będą na pewno.',
        'Нет гарантии, что будет солнце, но комары будут точно.',
        'There’s no guarantee of sun, but there will certainly be mosquitoes.',
      ],
      [
        'Zanim wezwiesz fachowca, sprawdź, czy lodówka nie jest jeszcze na *gwarancji*.',
        'Прежде чем вызывать мастера, проверь, не на гарантии ли ещё холодильник.',
        'Before you call a repairman, check whether the fridge is still under guarantee.',
      ],
    ],
    [
      ['okres *gwarancji*', 'срок гарантии', 'the guarantee period'],
      ['*gwarancja* jakości', 'гарантия качества', 'a guarantee of quality'],
    ],
    [
      'Вещь на гарантии – na gwarancji, а чинят её w ramach gwarancji, не «po gwarancji»: po gwarancji – это когда она уже кончилась.',
      'Na gwarancji means it’s still covered. Po gwarancji means it’s too late.',
    ]
  ),
  rozmiar: page(
    [
      'Numer albo litera na metce. W każdym sklepie znaczy co innego.',
      'Цифра или буква на бирке. В каждом магазине значит что-то своё.',
      'A number or a letter on the label. It means something different in every shop.',
    ],
    [
      ['jaki ma pani *rozmiar*?', 'какой у вас размер?', 'what size are you?'],
      ['nie ma mojego *rozmiaru*', 'нет моего размера', 'they don’t have my size'],
      ['buty w *rozmiarze* 38', 'обувь тридцать восьмого размера', 'size 38 shoes'],
      ['o dwa *rozmiary* za duże', 'велики на два размера', 'two sizes too big'],
      ['tabela *rozmiarów*', 'таблица размеров', 'a size chart'],
    ],
    [
      [
        'Wzięłam mniejszy *rozmiar* dla motywacji i teraz motywacja wisi w szafie.',
        'Я взяла размер поменьше, для мотивации, и теперь мотивация висит в шкафу.',
        'I bought a smaller size for motivation, and now the motivation hangs in my wardrobe.',
      ],
      [
        'Dla Dzejsona największy *rozmiar* koszuli to dopiero początek rozmowy.',
        'Для Джейсона самый большой размер рубашки – это только начало разговора.',
        'For Dzejson the largest shirt size is only the beginning of the conversation.',
      ],
      [
        'Nikt nie spodziewał się awarii takich *rozmiarów*, a najmniej hydraulik.',
        'Никто не ожидал аварии таких масштабов, а меньше всех – сантехник.',
        'Nobody expected a breakdown on such a scale, least of all the plumber.',
      ],
    ],
    [
      ['*rozmiar* buta', 'размер обуви', 'shoe size'],
      ['*rozmiar* zdjęcia', 'размер фотографии', 'the size of a photo'],
      ['*rozmiar* uniwersalny', 'один размер на всех', 'one size fits all'],
    ],
    [
      'Размер платы или штрафа – не rozmiar, а wysokość: wysokość opłaty, wysokość czynszu.',
      'How big a sum is, is not its rozmiar but its wysokość: wysokość czynszu is the amount of the rent.',
    ]
  ),
  koszyk: page(
    [
      'Nosisz go po sklepie, aż zaboli cię ręka. Wtedy żałujesz, że to nie wózek.',
      'Её носят по магазину, пока не заболит рука. Тогда становится жаль, что это не тележка.',
      'You carry it round the shop until your arm hurts. Then you wish it were a trolley.',
    ],
    [
      ['wziąć *koszyk*', 'взять корзинку', 'to take a basket'],
      ['włożyć do *koszyka*', 'положить в корзину', 'to put in the basket'],
      ['co masz w *koszyku*?', 'что у тебя в корзине?', 'what’s in your basket?'],
      ['chodzić z *koszykiem*', 'ходить с корзинкой', 'to walk around with a basket'],
      ['nie ma już *koszyków*', 'корзинки закончились', 'there are no baskets left'],
    ],
    [
      [
        'Od marca mam w *koszyku* internetowym buty i odwiedzam je co wieczór.',
        'С марта у меня в интернет-корзине лежат ботинки, и каждый вечер я их навещаю.',
        'I’ve had a pair of shoes in my online basket since March, and I visit them every evening.',
      ],
      [
        'Babcia wróciła z lasu z *koszykiem* pełnym grzybów i z jedną żabą.',
        'Бабушка вернулась из леса с корзинкой, полной грибов, и с одной лягушкой.',
        'Grandma came back from the forest with a basket full of mushrooms and one frog.',
      ],
      [
        'Pan Rudek stawia *koszyk* na podłodze i popycha go nogą przez cały sklep.',
        'Рудек ставит корзинку на пол и толкает её ногой через весь магазин.',
        'Rudek puts his basket on the floor and pushes it through the whole shop with his foot.',
      ],
    ],
    [
      ['dodać do *koszyka*', 'добавить в корзину', 'to add to the basket'],
      ['wiklinowy *koszyk*', 'плетёная корзинка', 'a wicker basket'],
      ['*koszyk* na zakupy', 'корзинка для покупок', 'a shopping basket'],
    ],
    [
      'Kosz – это чаще всего мусорная корзина: wyrzucić do kosza – выбросить. А покупки кладут do koszyka.',
      'Kosz is mostly a bin: wyrzucić do kosza is to throw away. Your shopping goes do koszyka.',
    ]
  ),
  dostawa: page(
    [
      'Zakupy same przyjeżdżają do ciebie. Trzeba tylko być w domu.',
      'Покупки приезжают к тебе сами. Надо только быть дома.',
      'Your shopping comes to you by itself. All you have to do is be at home.',
    ],
    [
      ['darmowa *dostawa*', 'бесплатная доставка', 'free delivery'],
      ['koszt *dostawy*', 'стоимость доставки', 'the delivery cost'],
      ['czekać na *dostawę*', 'ждать доставку', 'to wait for a delivery'],
      ['zakupy z *dostawą*', 'покупки с доставкой', 'shopping with delivery'],
      ['opóźnienie w *dostawie*', 'задержка доставки', 'a delay in delivery'],
    ],
    [
      [
        'Pizza z darmową *dostawą* przyjechała, kiedy nikt już nie pamiętał, kto ją zamawiał.',
        'Пицца с бесплатной доставкой приехала, когда никто уже не помнил, кто её заказывал.',
        'The pizza with free delivery arrived when nobody remembered any more who had ordered it.',
      ],
      [
        'Za *dostawę* na trzecie piętro bez windy kurier powinien dostać medal.',
        'За доставку на четвёртый этаж без лифта курьеру полагается медаль.',
        'For a delivery to the third floor without a lift the courier deserves a medal.',
      ],
      [
        'Sprzedawca obiecuje na czwartek nową *dostawę* choinek. Dziś jest dwudziesty siódmy grudnia.',
        'Продавец обещает к четвергу новую партию ёлок. Сегодня двадцать седьмое декабря.',
        'The shop assistant promises a new delivery of Christmas trees on Thursday. Today is the twenty-seventh of December.',
      ],
    ],
    [
      ['*dostawa* do domu', 'доставка на дом', 'home delivery'],
      ['*dostawa* do paczkomatu', 'доставка в постамат', 'delivery to a parcel locker'],
      ['termin *dostawy*', 'срок доставки', 'the delivery date'],
    ],
    [
      'Доставка на дом – dostawa do domu, с do, а не с na. Привозит её kurier или dostawca.',
      'To your home is do domu: dostawa do domu. The person who brings it is a kurier or a dostawca.',
    ]
  ),
  jakość: page(
    [
      'Czy rzecz jest dobra, czy tylko ładnie wygląda.',
      'Показывает, хорошая это вещь или только красивая.',
      'Whether a thing is good or only looks good.',
    ],
    [
      ['dobra *jakość*', 'хорошее качество', 'good quality'],
      ['stosunek *jakości* do ceny', 'соотношение цены и качества', 'value for money'],
      ['kontrola *jakości*', 'контроль качества', 'quality control'],
      ['zachwycać się *jakością*', 'восхищаться качеством', 'to be delighted with the quality'],
      [
        'film dostępny w kilku *jakościach*',
        'фильм, доступный в разном качестве',
        'a video available in several qualities',
      ],
    ],
    [
      [
        'Połączenie jest fatalnej *jakości*, ale Bocianę słychać i bez telefonu.',
        'Связь ужасного качества, но Бочану слышно и без телефона.',
        'The line is of terrible quality, but you can hear Bociana even without a phone.',
      ],
      [
        'Cena rośnie co roku, a *jakość* czeka na swoją kolej.',
        'Цена растёт каждый год, а качество ждёт своей очереди.',
        'The price goes up every year, and the quality is waiting for its turn.',
      ],
      [
        'Na zdjęciu tak słabej *jakości* każdy pies wygląda jak wilk.',
        'На фото такого плохого качества любая собака похожа на волка.',
        'In a photo of such poor quality any dog looks like a wolf.',
      ],
    ],
    [
      ['wysoka *jakość*', 'высокое качество', 'high quality'],
      ['*jakość* powietrza', 'качество воздуха', 'air quality'],
      ['*jakość* życia', 'качество жизни', 'the quality of life'],
    ],
    [
      'Русское «в качестве гостя» – jako gość или w charakterze gościa, а не «w jakości gościa».',
      'A person’s good qualities are zalety, not jakości. Jakość is about things and services.',
    ]
  ),
  opakowanie: page(
    [
      'Papier, karton i plastik wokół rzeczy. Zwykle większe niż sama rzecz.',
      'Бумага, картон и пластик вокруг вещи. Обычно больше, чем сама вещь.',
      'The paper, cardboard and plastic around a thing. Usually bigger than the thing itself.',
    ],
    [
      ['otworzyć *opakowanie*', 'открыть упаковку', 'to open the pack'],
      ['w oryginalnym *opakowaniu*', 'в оригинальной упаковке', 'in the original packaging'],
      ['dwa *opakowania* tabletek', 'две упаковки таблеток', 'two packs of tablets'],
      [
        'waży kilogram z *opakowaniem*',
        'весит килограмм с упаковкой',
        'it weighs a kilo with the packaging',
      ],
      ['mniej plastikowych *opakowań*', 'меньше пластиковой упаковки', 'less plastic packaging'],
    ],
    [
      [
        'Kot docenił prezent, ale tylko *opakowanie*.',
        'Кот оценил подарок, но только упаковку.',
        'The cat appreciated the present, but only the packaging.',
      ],
      [
        'Na *opakowaniu* jest uśmiechnięta krowa, a w środku sam olej palmowy.',
        'На упаковке улыбается корова, а внутри одно пальмовое масло.',
        'There’s a smiling cow on the pack and nothing but palm oil inside.',
      ],
      [
        'Puste *opakowania* po jogurcie wrzucamy do żółtego pojemnika, a nie za kanapę.',
        'Пустые упаковки от йогурта бросаем в жёлтый контейнер, а не за диван.',
        'Empty yoghurt pots go in the yellow bin, not behind the sofa.',
      ],
    ],
    [
      ['puste *opakowanie*', 'пустая упаковка', 'an empty pack'],
      ['szczelne *opakowanie*', 'герметичная упаковка', 'airtight packaging'],
      ['*opakowanie* na prezent', 'подарочная упаковка', 'gift packaging'],
    ],
    [
      'Пустая упаковка от чего-то – opakowanie po czymś: opakowanie po lodach. А посылка – это paczka.',
      'An empty pack takes po: opakowanie po lodach is an empty ice cream tub. A parcel is a paczka.',
    ]
  ),
  przymierzalnia: page(
    [
      'Mała kabina z lustrem i jednym haczykiem na jedenaście rzeczy.',
      'Маленькая кабинка с зеркалом и одним крючком на одиннадцать вещей.',
      'A small cubicle with a mirror and one hook for eleven things.',
    ],
    [
      ['gdzie jest *przymierzalnia*?', 'где примерочная?', 'where’s the fitting room?'],
      ['kolejka do *przymierzalni*', 'очередь в примерочную', 'the queue for the fitting room'],
      ['szukam *przymierzalni*', 'ищу примерочную', 'I’m looking for the fitting room'],
      ['zająć *przymierzalnię*', 'занять примерочную', 'to take a fitting room'],
      [
        'lustro przed *przymierzalnią*',
        'зеркало перед примерочной',
        'the mirror outside the fitting room',
      ],
      ['dwie wolne *przymierzalnie*', 'две свободные примерочные', 'two free fitting rooms'],
    ],
    [
      [
        'Profesor wszedł do *przymierzalni* w jednym swetrze, a wyszedł w trzech.',
        'Профессор вошёл в примерочную в одном свитере, а вышел в трёх.',
        'The professor went into the fitting room in one jumper and came out in three.',
      ],
      [
        'Przed *przymierzalnią* siedzi trzech mężów i żaden już nie pamięta, po co przyszedł.',
        'Перед примерочной сидят три мужа, и ни один уже не помнит, зачем пришёл.',
        'Three husbands are sitting outside the fitting room, and none of them remembers why they came.',
      ],
      [
        'W tej *przymierzalni* jest tak ciasno, że sweter przymierza się po jednym rękawie.',
        'В этой примерочной так тесно, что свитер меряют по одному рукаву.',
        'This fitting room is so cramped that you try a jumper on one sleeve at a time.',
      ],
    ],
    [
      ['wejść do *przymierzalni*', 'зайти в примерочную', 'to go into the fitting room'],
      ['lustro w *przymierzalni*', 'зеркало в примерочной', 'the fitting room mirror'],
    ],
    [
      'Раздевалка в бассейне – szatnia или przebieralnia. А в przymierzalni только примеряют одежду.',
      'At the pool you change in a szatnia or a przebieralnia. A przymierzalnia is only for trying things on.',
    ]
  ),
};
