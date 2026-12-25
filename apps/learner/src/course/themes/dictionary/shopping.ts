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
};
