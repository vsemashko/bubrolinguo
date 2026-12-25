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
  sprzedawca: page(
    [
      'Ktoś, kto w sklepie pomaga klientom i sprzedaje im rzeczy.',
      'Человек, который работает в магазине: подскажет, покажет и пробьёт покупку.',
      'Someone who works in a shop, helps you find things and takes your money.',
    ],
    [
      ['miły *sprzedawca*', 'приветливый продавец', 'a friendly shop assistant'],
      [
        'poprosić *sprzedawcę* o pomoc',
        'попросить продавца помочь',
        'to ask an assistant for help',
      ],
      ['rozmawiać ze *sprzedawcą*', 'разговаривать с продавцом', 'to talk to the shop assistant'],
      [
        'szukają *sprzedawców* na święta',
        'на праздники ищут продавцов',
        'they’re looking for staff for the holidays',
      ],
      ['praca *sprzedawcy*', 'работа продавца', 'the job of a shop assistant'],
    ],
    [
      [
        '*Sprzedawca* powiedział, że większy rozmiar przyjedzie we wtorek.',
        'Продавец сказал, что размер побольше привезут во вторник.',
        'The assistant said the bigger size would arrive on Tuesday.',
      ],
      [
        'Teodor zadał *sprzedawcy* czternaście pytań o czajnik i zapisał odpowiedzi.',
        'Теодор задал продавцу четырнадцать вопросов о чайнике и записал ответы.',
        'Teodor asked the assistant fourteen questions about a kettle and wrote down the answers.',
      ],
      [
        'Przed zamknięciem *sprzedawcy* robią się dziwnie punktualni.',
        'Перед закрытием продавцы вдруг становятся удивительно пунктуальными.',
        'Just before closing time, shop staff become remarkably punctual.',
      ],
    ],
    [
      [
        '*sprzedawca* w sklepie obuwniczym',
        'продавец в обувном магазине',
        'an assistant in a shoe shop',
      ],
      ['zawołać *sprzedawcę*', 'позвать продавца', 'to call an assistant over'],
    ],
    [
      'Окончание женское, а род мужской: ten miły sprzedawca. Во множественном – ci sprzedawcy. О женщине обычно говорят sprzedawczyni.',
      'It ends in -a but it is masculine: ten miły sprzedawca. A woman is usually a sprzedawczyni.',
    ]
  ),
  wyprzedaż: page(
    [
      'Sklep obniża ceny, żeby pozbyć się towaru i zrobić miejsce na nowy.',
      'Магазин снижает цены, чтобы избавиться от остатков и освободить место под новое.',
      'A shop cuts its prices to clear old stock and make room for new things.',
    ],
    [
      ['letnia *wyprzedaż*', 'летняя распродажа', 'the summer sale'],
      ['kupić coś na *wyprzedaży*', 'купить что-то на распродаже', 'to buy something in a sale'],
      ['czekać na *wyprzedaże*', 'ждать распродаж', 'to wait for the sales'],
      [
        'sklep kusi *wyprzedażą*',
        'магазин заманивает распродажей',
        'the shop is luring people in with a sale',
      ],
    ],
    [
      [
        'Niektóre sklepy tuż przed *wyprzedażą* podnoszą ceny.',
        'Некоторые магазины прямо перед распродажей поднимают цены.',
        'Some shops put their prices up just before a sale.',
      ],
      [
        'Dzejson wrócił z *wyprzedaży* w dwóch kurtkach naraz, bo tak było wygodniej nieść.',
        'Джейсон вернулся с распродажи сразу в двух куртках: так было удобнее нести.',
        'Dzejson came home from the sales wearing two jackets, because that was the easiest way to carry them.',
      ],
      [
        'Na *wyprzedażach* rzadko zostaje mój rozmiar.',
        'На распродажах редко остаётся мой размер.',
        'My size is rarely left in the sales.',
      ],
    ],
    [
      ['trwa *wyprzedaż*', 'идёт распродажа', 'there’s a sale on'],
      ['*wyprzedaż* garażowa', 'гаражная распродажа', 'a garage sale'],
    ],
    [
      'Wyprzedaż – женского рода: ta duża wyprzedaż, na tej wyprzedaży.',
      'Wyprzedaż is feminine: ta duża wyprzedaż.',
    ]
  ),
  zniżka: page(
    [
      'Płacisz mniej niż zwykle, na przykład jako student, emeryt albo stały klient.',
      'Платишь меньше обычного, скажем как студент, пенсионер или постоянный клиент.',
      'You pay less than usual, for instance as a student, a pensioner or a regular.',
    ],
    [
      ['studencka *zniżka*', 'студенческая скидка', 'a student discount'],
      ['dać komuś *zniżkę*', 'сделать кому-то скидку', 'to give somebody a discount'],
      ['bilet ze *zniżką*', 'билет со скидкой', 'a reduced ticket'],
      ['nie ma żadnych *zniżek*', 'никаких скидок нет', 'there are no discounts at all'],
      ['zapytać o *zniżkę*', 'спросить про скидку', 'to ask about a discount'],
    ],
    [
      [
        'Czy jest jakaś *zniżka*, jeśli kupię dwie pary?',
        'Будет ли какая-нибудь скидка, если я возьму две пары?',
        'Is there any discount if I buy two pairs?',
      ],
      [
        'Szarlotka daje *zniżkę* na ciasto każdemu, kto pozmywa.',
        'Шарлотка делает скидку на пирог всем, кто помоет посуду.',
        'Szarlotka gives a discount on cake to anyone who does the washing-up.',
      ],
      [
        'W pociągach PKP studenci mają sporą *zniżkę*, ale muszą mieć legitymację.',
        'В поездах PKP у студентов солидная скидка, но нужен студенческий.',
        'On PKP trains students get a big discount, but they must carry their student card.',
      ],
    ],
    [
      ['*zniżka* na bilety', 'скидка на билеты', 'a discount on tickets'],
      ['dziesięć procent *zniżki*', 'скидка десять процентов', 'ten per cent off'],
      ['*zniżka* dla seniorów', 'скидка для пожилых', 'a senior discount'],
    ]
  ),
  metka: page(
    [
      'Mała karteczka albo kawałek materiału z ceną, rozmiarem lub składem.',
      'Бумажка или тканевый ярлычок, где указаны цена, размер или состав.',
      'A small tag or a bit of cloth that shows the price, size or what it’s made of.',
    ],
    [
      ['*metka* z ceną', 'ценник на вещи', 'a price tag'],
      ['odciąć *metkę*', 'отрезать бирку', 'to cut off the tag'],
      ['sukienka z *metką*', 'платье с биркой', 'a dress with the tag still on'],
      ['rozmiar na *metce*', 'размер на ярлыке', 'the size on the label'],
      ['swetry bez *metek*', 'свитера без бирок', 'jumpers with no labels'],
    ],
    [
      [
        'Proszę nie odrywać *metki*, dopóki pani nie zdecyduje, czy zostawia spodnie.',
        'Не отрывайте бирку, пока не решите, оставляете ли брюки.',
        'Please don’t tear off the tag until you’ve decided whether to keep the trousers.',
      ],
      [
        'Cena na *metce* była inna niż przy kasie, więc poprosiłem o wyjaśnienie.',
        'Цена на бирке отличалась от цены на кассе, так что я попросил объяснить.',
        'The price on the tag didn’t match the one at the till, so I asked why.',
      ],
      [
        '*Metka* drapała mnie w szyję przez całe zebranie.',
        'Ярлык всё собрание царапал мне шею.',
        'The label scratched my neck all through the meeting.',
      ],
    ],
    [
      ['oderwać *metkę*', 'оторвать бирку', 'to tear off a tag'],
      ['sprawdzić *metkę*', 'посмотреть на ярлык', 'to check the label'],
    ],
    [
      'Metka – это не «метка», а ярлычок на товаре. А ещё так называют мягкую копчёную колбасу, которую мажут на хлеб.',
      'Metka is a tag or label. It is also the name of a soft smoked sausage that you spread on bread.',
    ]
  ),
  półka: page(
    [
      'Płaska deska w szafie, na ścianie albo w sklepie, na której stawia się rzeczy.',
      'Горизонтальная доска в шкафу, на стене или в магазине, куда что-нибудь ставят.',
      'A flat board in a cupboard, on a wall or in a shop that you put things on.',
    ],
    [
      ['pusta *półka*', 'пустая полка', 'an empty shelf'],
      ['odłożyć na *półkę*', 'положить обратно на полку', 'to put back on the shelf'],
      ['stoi na *półce*', 'стоит на полке', 'it’s on the shelf'],
      ['wytrzeć *półki*', 'протереть полки', 'to wipe the shelves'],
      ['sześć nowych *półek*', 'шесть новых полок', 'six new shelves'],
    ],
    [
      [
        'Najtańsze rzeczy często leżą na najniższej *półce*.',
        'Самое дешёвое часто лежит на самой нижней полке.',
        'The cheapest things are often on the bottom shelf.',
      ],
      [
        'Teodor ułożył przyprawy na *półce* alfabetycznie i pilnuje, żeby tak zostało.',
        'Теодор расставил приправы на полке по алфавиту и следит, чтобы так и было.',
        'Teodor arranged the spices on the shelf alphabetically and makes sure they stay that way.',
      ],
      [
        'Powiesiłam *półkę* sama i od tego dnia nic na niej nie stawiam.',
        'Я сама повесила полку и с того дня ничего на неё не ставлю.',
        'I put up the shelf myself, and since that day I haven’t put a thing on it.',
      ],
    ],
    [
      ['*półka* na książki', 'книжная полка', 'a bookshelf'],
      ['z wyższej *półki*', 'высокого класса', 'top-of-the-range'],
    ]
  ),
  wózek: page(
    [
      'Coś na kółkach do wożenia zakupów, bagażu albo małego dziecka.',
      'Штука на колёсиках, в которой возят покупки, багаж или малыша.',
      'Something on wheels for moving shopping, luggage or a baby.',
    ],
    [
      ['*wózek* na zakupy', 'тележка для покупок', 'a shopping trolley'],
      ['pchać *wózek*', 'катить тележку', 'to push a trolley'],
      ['nie ma wolnych *wózków*', 'свободных тележек нет', 'there are no free trolleys'],
      ['dziecko śpi w *wózku*', 'ребёнок спит в коляске', 'the baby is asleep in the pram'],
      ['spacer z *wózkiem*', 'прогулка с коляской', 'a walk with the pram'],
    ],
    [
      [
        'Do *wózka* potrzebna jest moneta albo żeton.',
        'Для тележки нужна монета или жетон.',
        'You need a coin or a token for the trolley.',
      ],
      [
        'Pan Rudek zostawił *wózek* w poprzek alejki i ogłosił, że myśli.',
        'Рудек оставил тележку поперёк прохода и объявил, что думает.',
        'Rudek left his trolley across the aisle and announced that he was thinking.',
      ],
      [
        'Do tego autobusu z *wózkiem* wsiądziesz bez problemu, bo ma niską podłogę.',
        'В этот автобус ты с коляской зайдёшь без труда: у него низкий пол.',
        'You’ll get on this bus with a pram easily, it has a low floor.',
      ],
    ],
    [
      ['*wózek* dziecięcy', 'детская коляска', 'a pram'],
      ['*wózek* inwalidzki', 'инвалидная коляска', 'a wheelchair'],
    ],
    [
      'Одним словом wózek называют и тележку в магазине, и детскую коляску. Смысл подсказывает ситуация.',
      'One word, wózek, covers a shop trolley and a pram. The situation tells you which.',
    ]
  ),
  siatka: page(
    [
      'Torba na zakupy z folii albo z materiału.',
      'Пакет или тряпичная сумка, в которой несут покупки из магазина.',
      'A plastic or cloth bag for carrying your shopping home.',
    ],
    [
      ['foliowa *siatka*', 'полиэтиленовый пакет', 'a plastic bag'],
      ['włożyć do *siatki*', 'положить в пакет', 'to put into the bag'],
      ['dźwigać ciężkie *siatki*', 'тащить тяжёлые пакеты', 'to lug heavy bags'],
      ['wrócić z pełną *siatką*', 'вернуться с полным пакетом', 'to come back with a full bag'],
      ['szuflada pełna *siatek*', 'ящик, полный пакетов', 'a drawer full of carrier bags'],
    ],
    [
      ['Czy potrzebuje pan *siatki*?', 'Вам нужен пакет?', 'Do you need a bag?'],
      [
        '*Siatka* pękła na schodach i pomarańcze zeszły do piwnicy same.',
        'Пакет порвался на лестнице, и апельсины сами спустились в подвал.',
        'The bag split on the stairs and the oranges went down to the cellar by themselves.',
      ],
      [
        'Bociana nosi nuty w *siatce* po ziemniakach i wcale jej to nie przeszkadza.',
        'Бочана носит ноты в пакете из-под картошки, и ей это ничуть не мешает.',
        'Bociana carries her sheet music in an old potato bag and doesn’t mind a bit.',
      ],
    ],
    [
      ['*siatka* na zakupy', 'сумка для покупок', 'a shopping bag'],
      ['płatna *siatka*', 'платный пакет', 'a bag you pay for'],
    ],
    [
      'Siatka – это и пакет из магазина, и сетка, например на окне от комаров. Пакет также называют reklamówka.',
      'Siatka means a carrier bag and also a net or mesh. A plastic bag is also called a reklamówka.',
    ]
  ),
  paczka: page(
    [
      'Coś zapakowanego, co się wysyła albo kupuje w jednym opakowaniu.',
      'То, что присылают по почте или курьером, а ещё упаковка печенья или чипсов.',
      'Something wrapped up and sent to you, or a packet of biscuits or crisps.',
    ],
    [
      ['odebrać *paczkę*', 'забрать посылку', 'to pick up a parcel'],
      ['*paczka* chipsów', 'пачка чипсов', 'a packet of crisps'],
      ['wysłać coś w *paczce*', 'отправить что-то в посылке', 'to send something in a parcel'],
      ['nadać dwie *paczki*', 'отправить две посылки', 'to send off two parcels'],
      ['stos *paczek*', 'гора посылок', 'a pile of parcels'],
    ],
    [
      [
        '*Paczkę* można odebrać z automatu o każdej porze, nawet w piżamie.',
        'Посылку из постамата можно забрать в любое время, хоть в пижаме.',
        'You can collect a parcel from the locker at any hour, even in your pyjamas.',
      ],
      [
        'Profesor otworzył *paczkę* i dopiero wtedy przeczytał, że jest do kogoś innego.',
        'Профессор вскрыл посылку и только потом прочитал, что она адресована другому человеку.',
        'The professor opened the parcel and only then read that it was meant for somebody else.',
      ],
      [
        'Kup po drodze dwie *paczki* makaronu.',
        'Купи по дороге две пачки макарон.',
        'Buy two packets of pasta on the way.',
      ],
    ],
    [
      ['*paczka* z internetu', 'посылка из интернет-магазина', 'a parcel from an online shop'],
      ['cała nasza *paczka*', 'вся наша компания', 'our whole gang'],
    ],
    [
      'Paczka przyjaciół – это компания друзей, а не коробка. А русская «посылка» по-польски – paczka или przesyłka.',
      'Paczka also means a gang of friends: nasza stara paczka.',
    ]
  ),
  towar: page(
    [
      'Wszystko, co sklep ma na sprzedaż.',
      'Всё то, что в магазине выставлено на продажу.',
      'Everything a shop has for sale.',
    ],
    [
      ['świeży *towar*', 'свежий товар', 'fresh goods'],
      ['nie ma *towaru*', 'товара нет', 'the goods are out of stock'],
      ['oglądać *towary*', 'рассматривать товары', 'to look at the goods'],
      ['półki pełne *towarów*', 'полки, полные товаров', 'shelves full of goods'],
      ['płacić za *towar*', 'платить за товар', 'to pay for the goods'],
    ],
    [
      [
        '*Towar* można zwrócić w ciągu czternastu dni, jeśli kupiło się go przez internet.',
        'Купленное через интернет можно вернуть в течение четырнадцати дней.',
        'Goods bought online can be returned within fourteen days.',
      ],
      [
        'Karolina tak opisała w radiu ten *towar*, że wszyscy chcieli go kupić, choć były to zwykłe wiadra.',
        'Каролина так расписала товар по радио, что купить захотели все, хотя это были обычные вёдра.',
        'Karolina described the goods so well on the radio that everyone wanted them, though they were ordinary buckets.',
      ],
      [
        'Czy ten *towar* jest jeszcze w magazynie?',
        'Этот товар ещё есть на складе?',
        'Is this item still in the stockroom?',
      ],
    ],
    [
      ['*towar* z przeceny', 'уценённый товар', 'marked-down goods'],
      ['zamówić *towar*', 'заказать товар', 'to order goods'],
    ]
  ),
  wybór: page(
    [
      'Gdy jest kilka rzeczy i można wziąć tę, którą się woli.',
      'Когда есть из чего выбирать, и чем больше вариантов, тем труднее решиться.',
      'When there are several things and you get to pick the one you like.',
    ],
    [
      ['duży *wybór*', 'большой выбор', 'a wide choice'],
      ['nie mam *wyboru*', 'у меня нет выбора', 'I have no choice'],
      ['dokonać *wyboru*', 'сделать выбор', 'to make a choice'],
      ['pomóc w *wyborze*', 'помочь выбрать', 'to help with the choice'],
      ['jestem zachwycona *wyborem*', 'я в восторге от выбора', 'I’m delighted with the selection'],
    ],
    [
      [
        '*Wybór* butów w moim rozmiarze jest tu bardzo mały.',
        'Выбор обуви моего размера тут очень маленький.',
        'There are very few shoes here in my size.',
      ],
      [
        'Dzejson pokazał klientowi dwie fryzury i powiedział, że *wybór* należy do nożyczek.',
        'Джейсон показал клиенту две причёски и сказал, что выбирать будут ножницы.',
        'Dzejson showed the client two haircuts and said the scissors would decide.',
      ],
      [
        'To był dobry *wybór*, pralka działa bez zarzutu.',
        'Это был удачный выбор: стиральная машина работает безупречно.',
        'It was a good choice, the washing machine works perfectly.',
      ],
    ],
    [
      ['szeroki *wybór*', 'широкий ассортимент', 'a wide range'],
      ['trudny *wybór*', 'трудный выбор', 'a hard choice'],
      ['do *wyboru*', 'на выбор', 'to choose from'],
    ],
    [
      'Множественное число wybory обычно означает «выборы», голосование. А «ассортимент» в магазине – просто wybór.',
      'The plural wybory usually means an election.',
    ]
  ),
  'opłacać się': page(
    [
      'Coś się opłaca, kiedy zysk jest większy niż koszt albo wysiłek.',
      'Когда пользы или выгоды больше, чем затрат и хлопот, дело того стоит.',
      'When what you get is more than what it costs you, it’s worth it.',
    ],
    [
      ['to się *opłaca*', 'это выгодно', 'it pays'],
      ['nie *opłaca mi się*', 'мне это невыгодно', 'it isn’t worth it for me'],
      [
        '*opłaciło się* kupować hurtem',
        'покупать оптом оказалось выгодно',
        'buying in bulk paid off',
      ],
      ['zobaczysz, że się *opłaci*', 'увидишь, это окупится', 'you’ll see, it will pay off'],
      [
        'większe paczki bardziej się *opłacają*',
        'большие пачки выгоднее',
        'bigger packs are better value',
      ],
    ],
    [
      [
        'Czy *opłaca się* naprawiać ten stary czajnik?',
        'Есть ли смысл чинить этот старый чайник?',
        'Is it worth repairing this old kettle?',
      ],
      [
        'Czekałam w kolejce godzinę i *opłaciło się*, bo dostałam ostatni tort.',
        'Я простояла в очереди час, и не зря: мне достался последний торт.',
        'I queued for an hour and it paid off: I got the last cake.',
      ],
      [
        'Teodor policzył, że własna drukarka mu się nie *opłaca*, i wydrukował te obliczenia na czterech kartkach.',
        'Теодор подсчитал, что свой принтер ему невыгоден, и распечатал расчёт на четырёх листах.',
        'Teodor worked out that owning a printer didn’t pay, and printed the figures on four pages.',
      ],
    ],
    [
      ['*opłaca się* czekać', 'стоит подождать', 'it’s worth waiting'],
      ['nie *opłaca się*', 'нет смысла, невыгодно', 'it isn’t worth it'],
    ],
    [
      'Это не «оплачиваться» про счёт. Кому выгодно – в дательном: opłaca mi się. Оплатить счёт – opłacić rachunek, уже без się.',
      'The person it pays goes in the dative: opłaca mi się. Without się, opłacić means to pay a bill.',
    ]
  ),
  dostępny: page(
    [
      'Taki, który można teraz kupić, dostać albo z którego można skorzystać.',
      'Такой, который сейчас можно купить, получить или использовать.',
      'Something you can buy, get or use right now.',
    ],
    [
      ['*dostępny* od ręki', 'есть в наличии, можно взять сразу', 'available straight away'],
      [
        'wersja *dostępna* w sklepie',
        'модель, которая есть в магазине',
        'the version you can get in the shop',
      ],
      ['bilety są już *dostępne*', 'билеты уже в продаже', 'tickets are on sale now'],
      ['nie ma *dostępnych* terminów', 'свободных дат нет', 'there are no available slots'],
      ['łatwo *dostępne* miejsce', 'место, куда легко добраться', 'an easy place to get to'],
    ],
    [
      [
        'Lekarz będzie *dostępny* dopiero w poniedziałek po południu.',
        'Врач сможет принять только в понедельник после обеда.',
        'The doctor won’t be available until Monday afternoon.',
      ],
      [
        'Bilety na recital Bociany są jeszcze *dostępne*, bo nie wie o nim nikt oprócz niej.',
        'Билеты на концерт Бочаны ещё есть, потому что о нём не знает никто, кроме неё самой.',
        'Tickets for Bociana’s recital are still available, since nobody but her knows about it.',
      ],
      [
        'Czy ta kurtka jest *dostępna* w większym rozmiarze?',
        'Эта куртка есть размером побольше?',
        'Is this jacket available in a larger size?',
      ],
    ],
    [
      ['*dostępny* online', 'доступный онлайн', 'available online'],
      ['*dostępny* dla wszystkich', 'открытый для всех', 'open to everyone'],
    ],
    [
      'Про цену «доступная» лучше przystępna: przystępna cena. Dostępny – это прежде всего «есть в наличии».',
      'An affordable price is przystępna cena. Dostępny mainly means that you can get it.',
    ]
  ),
  używany: page(
    [
      'Ktoś już tego używał, więc nie jest nowe i zwykle kosztuje mniej.',
      'Уже был у кого-то в деле, поэтому не новый и обычно дешевле.',
      'Somebody has had it before, so it isn’t new and it’s usually cheaper.',
    ],
    [
      ['*używany* samochód', 'подержанная машина', 'a used car'],
      ['*używana* pralka', 'подержанная стиральная машина', 'a second-hand washing machine'],
      ['*używane* książki', 'подержанные книги', 'second-hand books'],
      ['sklep z *używaną* odzieżą', 'магазин секонд-хенд', 'a second-hand clothes shop'],
    ],
    [
      [
        'Przed kupnem *używanego* telefonu sprawdź, czy bateria jeszcze trzyma.',
        'Перед покупкой подержанного телефона проверь, держит ли ещё аккумулятор.',
        'Before buying a used phone, check that the battery still holds a charge.',
      ],
      [
        'Profesor kupił *używany* podręcznik i znalazł w nim własne nazwisko.',
        'Профессор купил подержанный учебник и нашёл в нём свою фамилию.',
        'The professor bought a second-hand textbook and found his own name in it.',
      ],
      [
        'Ten fotel jest *używany*, ale wygląda jak nowy.',
        'Это кресло не новое, но выглядит как новое.',
        'This armchair is second-hand, but it looks like new.',
      ],
    ],
    [
      ['*używany* sprzęt', 'подержанная техника', 'used equipment'],
      ['mało *używany*', 'почти новый', 'hardly used'],
    ]
  ),
  stoisko: page(
    [
      'Miejsce w hali, na targu albo w sklepie, gdzie sprzedaje się jeden rodzaj rzeczy.',
      'Точка на рынке, ярмарке или в большом магазине, где продают что-то одно.',
      'A spot in a market, fair or big shop that sells one kind of thing.',
    ],
    [
      ['*stoisko* z warzywami', 'овощной прилавок', 'a vegetable stall'],
      ['stać przy *stoisku*', 'стоять у прилавка', 'to stand at the stall'],
      ['kupić na *stoisku*', 'купить в отделе', 'to buy at the counter'],
      ['chodzić między *stoiskami*', 'ходить между рядами', 'to walk among the stalls'],
      ['tłum przy *stoiskach*', 'толпа у прилавков', 'a crowd at the stalls'],
    ],
    [
      [
        '*Stoisko* rybne jest w poniedziałki nieczynne.',
        'Рыбный отдел по понедельникам не работает.',
        'The fish counter is closed on Mondays.',
      ],
      [
        'Szarlotka ma na jarmarku własne *stoisko* i zwykle sprzedaje wszystko przed południem.',
        'У Шарлотки на ярмарке свой прилавок, и обычно всё раскупают до полудня.',
        'Szarlotka has her own stall at the fair and usually sells out before noon.',
      ],
      [
        'Czekaj na mnie przy *stoisku* z kwiatami.',
        'Жди меня у цветочного прилавка.',
        'Wait for me by the flower stall.',
      ],
    ],
    [
      ['*stoisko* z pieczywem', 'хлебный отдел', 'the bread counter'],
      ['rozłożyć *stoisko*', 'разложить товар на лотке', 'to set up a stall'],
    ]
  ),
  targ: page(
    [
      'Plac ze straganami, gdzie kupuje się warzywa, owoce, jajka i inne rzeczy.',
      'Площадь с лотками, где покупают овощи, фрукты, яйца и всякую всячину.',
      'A square full of stalls selling fruit, veg, eggs and all sorts.',
    ],
    [
      ['sobotni *targ*', 'субботний базар', 'the Saturday market'],
      ['kupować na *targu*', 'покупать на рынке', 'to shop at the market'],
      ['wracać z *targu*', 'возвращаться с рынка', 'to come back from the market'],
      [
        'przed *targiem* nie ma gdzie zaparkować',
        'перед рынком негде припарковаться',
        'there’s nowhere to park outside the market',
      ],
      ['w mieście są dwa *targi*', 'в городе два рынка', 'there are two markets in town'],
    ],
    [
      [
        'Pomidory z *targu* są droższe, ale mają smak.',
        'Помидоры с рынка дороже, зато у них есть вкус.',
        'Tomatoes from the market cost more, but they taste of something.',
      ],
      [
        'Pan Rudek chodzi na *targ* o szóstej, żeby ponarzekać, zanim zrobi się tłok.',
        'Рудек ходит на рынок в шесть, чтобы поворчать, пока не набежал народ.',
        'Rudek goes to the market at six, so he can grumble before the crowds arrive.',
      ],
      [
        'We wtorki *targ* jest mały, lepiej przyjść w sobotę.',
        'По вторникам рынок маленький, лучше прийти в субботу.',
        'The market is small on Tuesdays, so it’s better to come on Saturday.',
      ],
    ],
    [
      ['pchli *targ*', 'блошиный рынок', 'a flea market'],
      ['dobić *targu*', 'ударить по рукам', 'to strike a deal'],
    ],
    [
      'Множественное targi – это выставка-ярмарка: targi książki. Базар, куда ходят за овощами, – targ.',
      'The plural targi means a trade fair: targi książki is a book fair.',
    ]
  ),
  dopłacić: page(
    [
      'Zapłacić jeszcze trochę ponad to, co już zapłacono albo co jest w cenie.',
      'Добавить денег сверх того, что уже заплачено или входит в цену.',
      'To pay a bit more on top of what you’ve paid or what’s included.',
    ],
    [
      ['*dopłacę* dziesięć złotych', 'я доплачу десять злотых', 'I’ll pay ten zlotys extra'],
      [
        'trzeba *dopłacić* do biletu',
        'нужно доплатить за билет',
        'you have to pay a supplement on the ticket',
      ],
      ['*dopłaciłam* różnicę', 'я доплатила разницу', 'I paid the difference'],
      [
        'za dostawę nic się nie *dopłaca*',
        'за доставку доплачивать не нужно',
        'there’s no extra charge for delivery',
      ],
    ],
    [
      [
        'Jeśli wymieni go pani na większy model, trzeba będzie *dopłacić*.',
        'Если поменяете его на модель побольше, придётся доплатить.',
        'If you exchange it for a bigger model, you’ll have to pay the difference.',
      ],
      [
        'Konduktor powiedział, że w pierwszej klasie trzeba *dopłacać* także za drzemkę, i pan Rudek uwierzył.',
        'Проводник сказал, что в первом классе доплачивают и за сон, и Рудек поверил.',
        'The conductor said first class charged extra for napping, and Rudek believed him.',
      ],
      [
        'Czy za drugi bagaż też się *dopłaca*?',
        'За второй багаж тоже нужно доплачивать?',
        'Is there an extra charge for a second bag too?',
      ],
    ],
    [
      [
        '*dopłacić* do pokoju z balkonem',
        'доплатить за номер с балконом',
        'to pay more for a room with a balcony',
      ],
      ['*dopłacić* kartą', 'доплатить картой', 'to pay the rest by card'],
    ]
  ),
  'targować się': page(
    [
      'Prosić o niższą cenę, aż obie strony się zgodzą.',
      'Просить уступить и спорить о цене, пока обоих не устроит.',
      'To argue about the price until you both agree on a lower one.',
    ],
    [
      [
        '*targuję się* o każdą złotówkę',
        'я торгуюсь из-за каждого злотого',
        'I haggle over every zloty',
      ],
      [
        'nie *targuj się*, to apteka',
        'не торгуйся, это аптека',
        'don’t haggle, this is a chemist’s',
      ],
      ['długo się *targowali*', 'они долго торговались', 'they haggled for ages'],
      ['może się *potarguję*', 'может, поторгуюсь', 'maybe I’ll try to beat the price down'],
      ['*targują się* od godziny', 'они уже час торгуются', 'they’ve been haggling for an hour'],
    ],
    [
      [
        'W zwykłym sklepie nikt się nie *targuje*.',
        'В обычном магазине никто не торгуется.',
        'Nobody haggles in an ordinary shop.',
      ],
      [
        'Karolina tak długo się *targowała* o lampę, że dostała ją razem z krzesłem.',
        'Каролина так долго торговалась за лампу, что получила к ней ещё и стул.',
        'Karolina haggled over a lamp for so long that they threw in a chair.',
      ],
      [
        'Możesz się *potargować*, zwłaszcza pod koniec dnia.',
        'Можешь поторговаться, особенно под вечер.',
        'You can try haggling, especially at the end of the day.',
      ],
    ],
    [
      ['*targować się* o cenę', 'торговаться о цене', 'to haggle over the price'],
      ['*targować się* ze sprzedawcą', 'торговаться с продавцом', 'to haggle with the seller'],
    ],
    [
      'Предмет спора – o и винительный: targować się o cenę. А «торговать» чем-то – handlować.',
      'What you haggle over takes o and the accusative: targować się o cenę.',
    ]
  ),
  sprzedać: page(
    [
      'Oddać komuś rzecz i dostać za to pieniądze.',
      'Отдать кому-то вещь и получить за неё деньги.',
      'To give somebody a thing and get money for it.',
    ],
    [
      ['*sprzedam* rower', 'продам велосипед', 'bike for sale'],
      ['*sprzedała* mieszkanie', 'она продала квартиру', 'she sold her flat'],
      ['tu *sprzedają* świeże ryby', 'здесь продают свежую рыбу', 'they sell fresh fish here'],
      ['*sprzedaję* tylko za gotówkę', 'я продаю только за наличные', 'I only sell for cash'],
      ['bilety dobrze się *sprzedają*', 'билеты хорошо расходятся', 'the tickets are selling well'],
    ],
    [
      [
        'Czy może mi pani *sprzedać* pół chleba?',
        'Можете продать мне полбуханки?',
        'Could you sell me half a loaf?',
      ],
      [
        'Profesor *sprzedał* biurko razem z szufladą, w której leżały niesprawdzone kolokwia.',
        'Профессор продал стол вместе с ящиком, где лежали непроверенные работы.',
        'The professor sold his desk along with the drawer full of unmarked tests.',
      ],
      [
        'W niedziele większość sklepów jest zamknięta, ale ta piekarnia *sprzedaje* bułki od rana.',
        'По воскресеньям большинство магазинов закрыто, но эта пекарня продаёт булочки с самого утра.',
        'Most shops are closed on Sundays, but this bakery sells rolls from early morning.',
      ],
    ],
    [
      ['*sprzedać* za pół ceny', 'продать за полцены', 'to sell at half price'],
      ['*sprzedawać* przez internet', 'продавать через интернет', 'to sell online'],
    ],
    [
      'Sprzedam в объявлении – это будущее время, «продам». Настоящее – sprzedaję, «продаю».',
      'Sprzedam in an ad is a future form. “I’m selling” right now is sprzedaję.',
    ]
  ),
  dostarczyć: page(
    [
      'Przywieźć albo przynieść komuś to, na co czeka.',
      'Привезти или принести человеку то, чего он ждёт.',
      'To bring somebody the thing they’re waiting for.',
    ],
    [
      ['*dostarczymy* jutro', 'доставим завтра', 'we’ll deliver tomorrow'],
      [
        'paczkę *dostarczyli* rano',
        'посылку доставили утром',
        'they delivered the parcel in the morning',
      ],
      [
        '*dostarczają* zakupy do domu',
        'они привозят продукты на дом',
        'they bring groceries to your door',
      ],
      [
        'kurier *dostarczył* dwa pudła',
        'курьер доставил две коробки',
        'the courier delivered two boxes',
      ],
      ['*dostarczyć* zaświadczenie', 'принести справку', 'to hand in a certificate'],
    ],
    [
      [
        'Sklep ma *dostarczyć* meble w ciągu dwóch tygodni.',
        'Магазин должен доставить мебель в течение двух недель.',
        'The shop is supposed to deliver the furniture within two weeks.',
      ],
      [
        'Karolina zamówiła pizzę do studia i kazała ją *dostarczyć* po cichu, bo jest na antenie.',
        'Каролина заказала пиццу в студию и велела доставить тихо: она в эфире.',
        'Karolina ordered a pizza to the studio and asked for it to be delivered quietly, as she was on air.',
      ],
      [
        'Do urzędu trzeba *dostarczyć* jeszcze jedno zdjęcie.',
        'В ведомство нужно принести ещё одну фотографию.',
        'One more photo has to be handed in to the office.',
      ],
    ],
    [
      ['*dostarczyć* do domu', 'доставить на дом', 'to deliver to your home'],
      ['*dostarczyć* na czas', 'доставить вовремя', 'to deliver on time'],
    ],
    [
      'Не путай с dostawić: это «приставить, поставить ещё», например стул к столу. «Доставить» – dostarczyć.',
      'Dostawić looks like the Russian word but means to add one more, such as a chair at the table.',
    ]
  ),
  okazja: page(
    [
      'Dobra chwila na coś albo zakup dużo tańszy niż zwykle.',
      'Удачный момент для чего-нибудь или покупка намного дешевле обычного.',
      'A good moment to do something, or a thing going much cheaper than usual.',
    ],
    [
      ['prawdziwa *okazja*', 'настоящая удача, выгодное предложение', 'a real bargain'],
      ['nie było *okazji*', 'не было случая', 'there was never a chance'],
      ['wykorzystać *okazję*', 'воспользоваться случаем', 'to take the opportunity'],
      ['kwiaty z *okazji* urodzin', 'цветы по случаю дня рождения', 'flowers for a birthday'],
      ['polować na *okazje*', 'охотиться за выгодными покупками', 'to hunt for bargains'],
    ],
    [
      [
        'Przy *okazji* kup też mleko.',
        'Заодно купи и молока.',
        'While you’re at it, get some milk too.',
      ],
      [
        'Bociana korzysta z każdej *okazji*, żeby zaśpiewać, nawet przy odbiorze paczki.',
        'Бочана пользуется любым случаем спеть, даже когда забирает посылку.',
        'Bociana takes every chance to sing, even while picking up a parcel.',
      ],
      [
        'To świetna *okazja*, żeby poznać nowych sąsiadów.',
        'Это отличный повод познакомиться с новыми соседями.',
        'It’s a great chance to meet the new neighbours.',
      ],
    ],
    [
      ['z *okazji* świąt', 'по случаю праздников', 'for the holidays'],
      ['trafiła się *okazja*', 'подвернулся удачный случай', 'a good chance came up'],
    ],
    [
      'Z okazji – это «по случаю» праздника. А «случайно» – przypadkiem, не от okazja.',
      'Z okazji means “to mark” an event. “By chance” is przypadkiem.',
    ]
  ),
  podróbka: page(
    [
      'Rzecz, która udaje markową, ale zrobił ją ktoś inny.',
      'Вещь, которая притворяется фирменной, а сделана кем-то другим.',
      'A thing that pretends to be a famous make but isn’t.',
    ],
    [
      ['tania *podróbka*', 'дешёвая подделка', 'a cheap fake'],
      ['to nie wygląda na *podróbkę*', 'на подделку не похоже', 'it doesn’t look like a fake'],
      ['płacić za *podróbkę*', 'платить за подделку', 'to pay for a fake'],
      ['uważaj na *podróbki*', 'остерегайся подделок', 'watch out for fakes'],
      ['stragan pełen *podróbek*', 'лоток, заваленный подделками', 'a stall full of fakes'],
    ],
    [
      [
        'Ta torebka to *podróbka*, ale nosi się ją wygodnie.',
        'Эта сумочка – подделка, но носить её удобно.',
        'This handbag is a fake, but it’s comfortable to carry.',
      ],
      [
        'Teodor rozpoznał *podróbkę* po tym, że w instrukcji nie było ani jednego zdania z sensem.',
        'Теодор распознал подделку по тому, что в инструкции не было ни одной осмысленной фразы.',
        'Teodor spotted the fake because the manual didn’t contain a single sentence that made sense.',
      ],
      [
        'Jeśli cena jest podejrzanie niska, to może być *podróbka*.',
        'Если цена подозрительно низкая, это может быть подделка.',
        'If the price is suspiciously low, it may be a fake.',
      ],
    ],
    [
      ['kupić *podróbkę*', 'купить подделку', 'to buy a fake'],
      ['handel *podróbkami*', 'торговля подделками', 'trade in fakes'],
    ]
  ),
};
