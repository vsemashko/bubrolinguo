import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  przedsiębiorca: page(
    [
      'Ktoś, kto prowadzi własną firmę i sam odpowiada za to, czy ona zarabia.',
      'Человек со своим делом, который сам отвечает за то, приносит ли оно деньги.',
      'Somebody who runs their own business and answers for whether it makes money.',
    ],
    [
      ['młody *przedsiębiorca*', 'молодой предприниматель', 'a young entrepreneur'],
      [
        'ulga dla *przedsiębiorców*',
        'льгота для предпринимателей',
        'tax relief for business owners',
      ],
      ['zostać *przedsiębiorcą*', 'стать предпринимателем', 'to become an entrepreneur'],
      [
        'spotkanie z lokalnymi *przedsiębiorcami*',
        'встреча с местными предпринимателями',
        'a meeting with local business owners',
      ],
    ],
    [
      [
        'Każdy *przedsiębiorca* musi trzymać faktury przez kilka lat.',
        'Каждый предприниматель обязан хранить счета-фактуры несколько лет.',
        'Every business owner has to keep invoices for several years.',
      ],
      [
        'Miasto pomaga małym *przedsiębiorcom*, którzy otwierają sklepy w centrum.',
        'Город помогает мелким предпринимателям, которые открывают магазины в центре.',
        'The town helps small business owners who open shops in the centre.',
      ],
      [
        'Siedmioletni *przedsiębiorca* sprzedawał lemoniadę, a za cytryny płaciła mama.',
        'Семилетний предприниматель торговал лимонадом, а за лимоны платила мама.',
        'The seven-year-old entrepreneur sold lemonade, while Mum paid for the lemons.',
      ],
    ],
    [
      ['drobny *przedsiębiorca*', 'мелкий предприниматель', 'a small trader'],
      ['związek *przedsiębiorców*', 'союз предпринимателей', 'a business owners’ association'],
    ]
  ),
  działalność: page(
    [
      'To, czym ktoś się zajmuje. Własna działalność to firma jednego właściciela.',
      'То, чем кто-то занимается. Własna działalność – это фирма с одним владельцем, вроде ИП.',
      'What somebody does. Your own działalność is a business with a single owner.',
    ],
    [
      ['*działalność* gospodarcza', 'предпринимательская деятельность', 'business activity'],
      ['prowadzić własną *działalność*', 'вести своё дело', 'to run your own business'],
      [
        'zajmować się *działalnością* społeczną',
        'заниматься общественной работой',
        'to do community work',
      ],
      ['koniec *działalności*', 'прекращение деятельности', 'the end of operations'],
    ],
    [
      [
        'Od kiedy prowadzę *działalność*, sam płacę sobie za urlop, czyli wcale.',
        'С тех пор как у меня своё дело, отпускные я плачу себе сам, то есть никак.',
        'Since I set up on my own I’ve been paying my own holiday money, which means none.',
      ],
      [
        'Muzeum prowadzi też *działalność* edukacyjną dla szkół.',
        'Музей ведёт и просветительскую работу для школ.',
        'The museum also runs educational activities for schools.',
      ],
      [
        'Sklep zawiesił *działalność* na czas remontu.',
        'Магазин приостановил работу на время ремонта.',
        'The shop has suspended trading during the renovation.',
      ],
    ],
    [
      ['zawiesić *działalność*', 'приостановить деятельность', 'to suspend business'],
      [
        'jednoosobowa *działalność*',
        'индивидуальное предпринимательство',
        'a sole trader business',
      ],
      ['rozpocząć *działalność*', 'начать деятельность', 'to start trading'],
    ]
  ),
  faktura: page(
    [
      'Dokument, który mówi, kto co sprzedał, komu i za ile.',
      'Документ о том, кто, кому, что и за сколько продал.',
      'A document saying who sold what to whom, and for how much.',
    ],
    [
      ['wystawić *fakturę*', 'выставить счёт', 'to issue an invoice'],
      ['kopia *faktury*', 'копия счёта', 'a copy of the invoice'],
      ['błąd na *fakturze*', 'ошибка в счёте', 'a mistake on the invoice'],
      ['dwie zaległe *faktury*', 'два просроченных счёта', 'two overdue invoices'],
      ['segregator z *fakturami*', 'папка со счетами', 'a file of invoices'],
    ],
    [
      [
        'Proszę przesłać *fakturę* mailem, najlepiej do piątku.',
        'Пришлите, пожалуйста, счёт на электронную почту, лучше до пятницы.',
        'Please email the invoice, preferably by Friday.',
      ],
      [
        'Termin płatności *faktury* to czternaście dni.',
        'Срок оплаты счёта – четырнадцать дней.',
        'The invoice is payable within fourteen days.',
      ],
      [
        'Profesor zrobił z *faktury* zakładkę i szuka jej teraz w siedmiu książkach.',
        'Профессор сделал из счёта закладку и теперь ищет его в семи книгах.',
        'The professor used the invoice as a bookmark and is now searching seven books for it.',
      ],
    ],
    [
      ['*faktura* za prąd', 'счёт за электричество', 'an electricity bill'],
      ['opłacić *fakturę*', 'оплатить счёт', 'to pay an invoice'],
    ],
    [
      'Нужна faktura на фирму – назови NIP, пока не пробили чек. Если в чеке нет NIP, выписать её на фирму потом нельзя.',
      'For a company invoice, give your NIP before the receipt is printed; without it you won’t get one later.',
    ]
  ),
  zysk: page(
    [
      'To, co zostaje z zarobionych pieniędzy, kiedy odejmiesz wszystkie koszty.',
      'То, что остаётся от выручки, когда вычтешь все расходы.',
      'What is left of the money coming in once you take off all the costs.',
    ],
    [
      ['czysty *zysk*', 'чистая прибыль', 'pure profit'],
      ['podatek od *zysku*', 'налог на прибыль', 'tax on profit'],
      ['sprzedać z *zyskiem*', 'продать с прибылью', 'to sell at a profit'],
      ['liczyć *zyski*', 'подсчитывать прибыль', 'to count the profits'],
    ],
    [
      [
        'Po odjęciu kosztów *zysk* wyniósł całe osiem złotych.',
        'За вычетом расходов прибыль составила целых восемь злотых.',
        'After costs, the profit came to a whole eight zlotys.',
      ],
      [
        'Firma zainwestowała *zyski* w nowe maszyny.',
        'Фирма вложила прибыль в новое оборудование.',
        'The company invested its profits in new machinery.',
      ],
      [
        'Liczysz na szybki *zysk*, a tu najpierw trzeba kupić piec.',
        'Ты рассчитываешь на быструю прибыль, а тут сначала надо купить печь.',
        'You’re hoping for a quick profit, but first you have to buy an oven.',
      ],
    ],
    [
      ['przynosić *zysk*', 'приносить прибыль', 'to make a profit'],
      ['*zysk* netto', 'чистая прибыль после налогов', 'net profit'],
    ]
  ),
  strata: page(
    [
      'Coś, co było, a czego już nie ma: pieniądze, czas, rzecz. Przeciwieństwo zysku.',
      'То, что было и чего больше нет: деньги, время, вещь. Противоположность прибыли.',
      'Something you had and no longer have: money, time, a thing. The opposite of profit.',
    ],
    [
      ['ogromna *strata*', 'огромная потеря', 'a huge loss'],
      ['rok zakończony *stratą*', 'год, который закончился с убытком', 'a year ending in a loss'],
      [
        'szkoda mówić o *stratach*',
        'об убытках лучше не говорить',
        'the losses don’t bear talking about',
      ],
      ['ponieść *stratę*', 'понести убыток', 'to suffer a loss'],
      ['rachunek zysków i *strat*', 'отчёт о прибылях и убытках', 'a profit and loss account'],
    ],
    [
      [
        'W pierwszym roku restauracja przynosiła same *straty*.',
        'В первый год ресторан приносил одни убытки.',
        'In its first year the restaurant made nothing but losses.',
      ],
      [
        'Ubezpieczenie pokryło *straty* po zalaniu biura.',
        'Страховка покрыла ущерб после того, как офис залило.',
        'The insurance covered the losses after the office was flooded.',
      ],
      [
        'Nie widzieliście tego filmu? Żadna *strata*, jedyna dobra scena jest w zwiastunie.',
        'Не видели этот фильм? Невелика потеря: единственная хорошая сцена есть в трейлере.',
        'You haven’t seen that film? No great loss: the only good scene is in the trailer.',
      ],
    ],
    [
      ['*strata* czasu', 'пустая трата времени', 'a waste of time'],
      ['odrobić *straty*', 'наверстать упущенное', 'to make up the losses'],
    ],
    [
      'Strata – это потеря или убыток, а деньги, отданные за покупку, – wydatek. Зато strata czasu – это «пустая трата времени».',
      'A strata is a loss. Money you simply spend is a wydatek.',
    ]
  ),
  konkurencja: page(
    [
      'Inne firmy, które chcą tych samych klientów, albo sama walka o nich.',
      'Другие фирмы, которым нужны те же клиенты, или сама борьба за них.',
      'Other firms after the same customers, or the fight for them itself.',
    ],
    [
      ['duża *konkurencja*', 'большая конкуренция', 'stiff competition'],
      [
        'nie boimy się *konkurencji*',
        'мы не боимся конкурентов',
        'we aren’t afraid of the competition',
      ],
      ['przegrać z *konkurencją*', 'проиграть конкурентам', 'to lose to the competition'],
      ['podglądać *konkurencję*', 'подглядывать за конкурентами', 'to spy on your rivals'],
    ],
    [
      [
        'Dzięki *konkurencji* bilety na autobus do Krakowa są tańsze.',
        'Благодаря конкуренции билеты на автобус до Кракова стали дешевле.',
        'Thanks to competition, coach tickets to Kraków are cheaper.',
      ],
      [
        'Teodor poszedł sprawdzić, co robi *konkurencja*, i wrócił z ich kartą stałego klienta.',
        'Теодор пошёл разведать, что делают конкуренты, и вернулся с их картой постоянного клиента.',
        'Teodor went to see what the rivals were up to and came back with their loyalty card.',
      ],
      [
        'W tej branży *konkurencja* jest ogromna, ale dobry fryzjer zawsze znajdzie klientów.',
        'В этой сфере конкуренция огромная, но хороший парикмахер клиентов всегда найдёт.',
        'Competition in this trade is fierce, but a good hairdresser will always find customers.',
      ],
    ],
    [
      ['ostra *konkurencja*', 'жёсткая конкуренция', 'fierce competition'],
      ['nieuczciwa *konkurencja*', 'недобросовестная конкуренция', 'unfair competition'],
    ],
    [
      'В спорте konkurencja – это ещё и вид соревнований: następna konkurencja to skok w dal.',
      'In sport, konkurencja also means an event: the next one is the long jump.',
    ]
  ),
  rynek: page(
    [
      'Wszyscy, którzy coś sprzedają i kupują. A w mieście to także główny plac.',
      'Все, кто что-то продаёт и покупает. А в городе это ещё и главная площадь.',
      'Everybody buying and selling something. In a town it is also the main square.',
    ],
    [
      ['*rynek* pracy', 'рынок труда', 'the job market'],
      ['liderzy *rynku*', 'лидеры рынка', 'market leaders'],
      ['kamienica za *rynkiem*', 'дом за главной площадью', 'a house behind the main square'],
      [
        'konkurować na zagranicznych *rynkach*',
        'конкурировать на зарубежных рынках',
        'to compete in foreign markets',
      ],
    ],
    [
      [
        'Na *rynku* mieszkań ceny znowu poszły w górę.',
        'На рынке жилья цены опять поползли вверх.',
        'Prices on the housing market have gone up again.',
      ],
      [
        'Spotkajmy się na *rynku* pod ratuszem, przy zegarze.',
        'Давай встретимся на главной площади у ратуши, под часами.',
        'Let’s meet in the main square by the town hall, under the clock.',
      ],
      [
        'Ta firma weszła na polski *rynek* z jednym produktem i dużą pewnością siebie.',
        'Эта фирма вышла на польский рынок с одним товаром и большой самоуверенностью.',
        'The company entered the Polish market with one product and a great deal of confidence.',
      ],
    ],
    [
      ['wejść na *rynek*', 'выйти на рынок', 'to enter the market'],
      ['czarny *rynek*', 'чёрный рынок', 'the black market'],
    ],
    [
      'Rynek в городе – это главная площадь, даже если на ней ничего не продают. За овощами идут na targ или na bazar.',
      'In a town, rynek is the main square, stalls or no stalls. For vegetables you go to the targ or bazar.',
    ]
  ),
  produkować: page(
    [
      'Robić coś w dużej ilości, zwykle w fabryce, żeby potem to sprzedać.',
      'Делать что-то в больших количествах, обычно на заводе, чтобы потом продать.',
      'To make something in large quantities, usually in a factory, in order to sell it.',
    ],
    [
      ['*produkować* meble', 'производить мебель', 'to make furniture'],
      ['*produkujemy* sery', 'мы производим сыры', 'we make cheese'],
      ['kto to *wyprodukował*?', 'кто это изготовил?', 'who made this?'],
      ['chcemy *wyprodukować* więcej', 'мы хотим выпустить больше', 'we want to produce more'],
      [
        'fabryka *produkuje* dniem i nocą',
        'фабрика выпускает продукцию круглосуточно',
        'the factory turns goods out day and night',
      ],
    ],
    [
      [
        'W tym miasteczku od stu lat *produkują* porcelanę.',
        'В этом городке уже сто лет делают фарфор.',
        'This little town has been making china for a hundred years.',
      ],
      [
        'Jedno spotkanie potrafi *wyprodukować* więcej notatek niż decyzji.',
        'Одно совещание способно породить больше записей, чем решений.',
        'A single meeting can produce more notes than decisions.',
      ],
      [
        'Nasza pasieka *produkuje* tylko tyle miodu, ile zje rodzina.',
        'Наша пасека даёт ровно столько мёда, сколько съест семья.',
        'Our apiary makes only as much honey as the family can eat.',
      ],
    ],
    [
      ['*produkować* na eksport', 'производить на экспорт', 'to produce for export'],
      ['masowo *produkować*', 'производить массово', 'to mass-produce'],
    ]
  ),
  reklama: page(
    [
      'Film, plakat albo napis, który namawia, żeby coś kupić.',
      'Ролик, плакат или надпись, которые уговаривают что-то купить.',
      'A clip, a poster or a sign that tries to get you to buy something.',
    ],
    [
      ['głupia *reklama*', 'дурацкая реклама', 'a silly advert'],
      ['przerwa na *reklamy*', 'рекламная пауза', 'an advert break'],
      ['nie wierzę *reklamom*', 'я не верю рекламе', 'I don’t trust adverts'],
      ['zrobić sobie *reklamę*', 'сделать себе рекламу', 'to advertise yourself'],
      ['za dużo *reklam*', 'слишком много рекламы', 'too many adverts'],
    ],
    [
      [
        'Najlepszą *reklamą* małej kawiarni jest zapach z otwartych drzwi.',
        'Лучшая реклама маленькой кофейни – запах из открытой двери.',
        'A small café’s best advert is the smell from its open door.',
      ],
      [
        'Karolina nagrywa w radiu *reklamy* i mówi w domu tym samym głosem.',
        'Каролина записывает на радио рекламу и дома разговаривает тем же голосом.',
        'Karolina records adverts at the radio and talks in that same voice at home.',
      ],
      [
        'W skrzynce są tylko *reklamy* i jeden rachunek.',
        'В почтовом ящике одна реклама и один счёт.',
        'There’s nothing in the letterbox but adverts and one bill.',
      ],
    ],
    [
      ['*reklama* w telewizji', 'реклама по телевизору', 'a TV advert'],
      ['blok *reklam*', 'рекламный блок', 'a block of adverts'],
    ],
    [
      'Не путай с reklamacja: это претензия к товару. А пакет из магазина в разговорной речи – reklamówka.',
      'Don’t confuse it with reklamacja, a complaint about goods. A plastic carrier bag is a reklamówka.',
    ]
  ),
  negocjować: page(
    [
      'Rozmawiać tak długo, aż obie strony zgodzą się na cenę albo warunki.',
      'Разговаривать, пока обе стороны не согласятся на цену или условия.',
      'To keep talking until both sides agree on a price or on terms.',
    ],
    [
      ['*negocjować* cenę', 'обсуждать цену', 'to negotiate a price'],
      [
        '*negocjujemy* z klientem',
        'мы ведём переговоры с клиентом',
        'we’re negotiating with a client',
      ],
      ['*wynegocjowała* podwyżkę', 'она добилась прибавки', 'she has negotiated a rise'],
      ['*negocjowali* całą noc', 'они вели переговоры всю ночь', 'they negotiated all night'],
      ['*wynegocjuj* lepszy termin', 'выторгуй срок получше', 'get us a better deadline'],
    ],
    [
      [
        'Przed podpisaniem umowy warto *negocjować*, potem jest za późno.',
        'До подписания договора стоит торговаться, потом уже поздно.',
        'It’s worth negotiating before you sign; afterwards it’s too late.',
      ],
      [
        'Udało mi się *wynegocjować* jeden dzień pracy z domu.',
        'Мне удалось выбить один день работы из дома.',
        'I managed to negotiate one day a week working from home.',
      ],
      [
        'Córka *negocjuje* porę spania jak zawodowy prawnik.',
        'Дочка торгуется о времени отхода ко сну как профессиональный юрист.',
        'My daughter negotiates bedtime like a professional lawyer.',
      ],
    ],
    [
      ['*negocjować* warunki', 'обсуждать условия', 'to negotiate terms'],
      ['*wynegocjować* rabat', 'выторговать скидку', 'to get a discount'],
    ]
  ),
  ryzyko: page(
    [
      'Możliwość, że coś pójdzie źle i coś stracisz.',
      'Вероятность, что что-то пойдёт не так и ты чего-то лишишься.',
      'The chance that something will go wrong and you will lose out.',
    ],
    [
      ['duże *ryzyko*', 'большой риск', 'a high risk'],
      ['nie ma *ryzyka*', 'риска нет', 'there’s no risk'],
      ['podejmować *ryzyko*', 'идти на риск', 'to take a risk'],
      ['porozmawiajmy o *ryzyku*', 'поговорим о риске', 'let’s talk about the risk'],
      ['mimo *ryzyka*', 'несмотря на риск', 'despite the risk'],
      ['pogodzić się z *ryzykiem*', 'смириться с риском', 'to accept the risk'],
    ],
    [
      [
        'Kupujesz na własne *ryzyko*, bo tego towaru nie można zwrócić.',
        'Покупаешь на свой страх и риск: этот товар возврату не подлежит.',
        'You buy at your own risk, because these goods can’t be returned.',
      ],
      [
        'Zawsze jest *ryzyko*, że pociąg się spóźni, więc wyjedźmy wcześniej.',
        'Всегда есть риск, что поезд опоздает, так что давай выедем пораньше.',
        'There’s always a risk the train will be late, so let’s set off early.',
      ],
      [
        'Bociana lubi *ryzyko*: ćwiczy wysokie nuty obok nowych kieliszków.',
        'Бочана любит риск: распевает высокие ноты рядом с новыми бокалами.',
        'Bociana likes taking risks: she practises her high notes next to the new wine glasses.',
      ],
    ],
    [
      ['na własne *ryzyko*', 'на свой страх и риск', 'at your own risk'],
      ['zmniejszyć *ryzyko*', 'снизить риск', 'to reduce the risk'],
    ],
    [
      'В образцовом произношении ударение в ryzyko – на первый слог, а не на предпоследний.',
      'In careful speech ryzyko is stressed on the first syllable, not on the last but one.',
    ]
  ),
  ryzykować: page(
    [
      'Robić coś, chociaż może się to źle skończyć.',
      'Делать что-то, хотя это может плохо кончиться.',
      'To do something even though it may end badly.',
    ],
    [
      ['nie warto *ryzykować*', 'не стоит рисковать', 'it isn’t worth the risk'],
      ['dużo *ryzykujesz*', 'ты сильно рискуешь', 'you’re taking a big risk'],
      ['*zaryzykowałam* i wygrałam', 'я рискнула и выиграла', 'I took a chance and won'],
      ['*zaryzykujmy*', 'давай рискнём', 'let’s chance it'],
    ],
    [
      [
        'Nie *ryzykuj* pracą dla jednego złośliwego maila.',
        'Не рискуй работой ради одного язвительного письма.',
        'Don’t risk your job for the sake of one snarky email.',
      ],
      [
        'Profesor *zaryzykował* i wyszedł bez parasola, bo parasol i tak od wtorku jeździ pociągiem.',
        'Профессор рискнул и вышел без зонта: зонт всё равно со вторника катается на поезде.',
        'The professor took a chance and went out without his umbrella, which has been riding the trains since Tuesday anyway.',
      ],
      [
        'Kto parkuje na chodniku przed urzędem, ten *ryzykuje* mandat.',
        'Кто паркуется на тротуаре перед администрацией, рискует получить штраф.',
        'Park on the pavement outside the town hall and you risk a fine.',
      ],
    ],
    [
      ['*ryzykować* życie', 'рисковать жизнью', 'to risk your life'],
      ['nie chcieć *ryzykować*', 'не хотеть рисковать', 'not to want to take any chances'],
    ]
  ),
  gospodarka: page(
    [
      'Wszystko, co kraj produkuje, sprzedaje i kupuje, razem z pracą i pieniędzmi.',
      'Всё, что страна производит, продаёт и покупает, вместе с работой и деньгами.',
      'Everything a country makes, sells and buys, along with its jobs and money.',
    ],
    [
      ['polska *gospodarka*', 'польская экономика', 'the Polish economy'],
      ['rozwój *gospodarki*', 'развитие экономики', 'economic development'],
      ['kłopoty w *gospodarce*', 'проблемы в экономике', 'trouble in the economy'],
      [
        'interesować się *gospodarką*',
        'интересоваться экономикой',
        'to take an interest in the economy',
      ],
    ],
    [
      [
        'Turystyka jest ważna dla *gospodarki* tego regionu.',
        'Туризм важен для экономики этого региона.',
        'Tourism matters to the economy of this region.',
      ],
      [
        'Dzejson twierdzi, że ratuje *gospodarkę*, kiedy kupuje trzecią parę butów.',
        'Джейсон утверждает, что спасает экономику, когда покупает третью пару обуви.',
        'Dzejson claims he is saving the economy when he buys a third pair of shoes.',
      ],
      [
        'W wiadomościach mówili, że *gospodarka* rośnie szybciej, niż się spodziewano.',
        'В новостях сказали, что экономика растёт быстрее, чем ожидалось.',
        'The news said the economy is growing faster than expected.',
      ],
    ],
    [
      ['*gospodarka* rynkowa', 'рыночная экономика', 'a market economy'],
      ['stan *gospodarki*', 'состояние экономики', 'the state of the economy'],
    ],
    [
      'Экономика страны – gospodarka. Ekonomia – это наука, её изучают в вузе.',
      'A country’s economy is gospodarka. Ekonomia is the subject you study.',
    ]
  ),
  dostawca: page(
    [
      'Firma albo człowiek, który przywozi towar albo zapewnia usługę, na przykład internet.',
      'Тот, кто привозит товар или обеспечивает услугой, например интернетом.',
      'A firm or a person that brings you goods or provides a service, such as internet.',
    ],
    [
      ['stały *dostawca*', 'постоянный поставщик', 'a regular supplier'],
      ['*dostawca* internetu', 'интернет-провайдер', 'an internet provider'],
      ['rozmawiać z *dostawcą*', 'говорить с поставщиком', 'to talk to the supplier'],
      ['polecić komuś *dostawcę*', 'посоветовать кому-то поставщика', 'to recommend a supplier'],
      ['szukamy nowych *dostawców*', 'ищем новых поставщиков', 'we’re looking for new suppliers'],
    ],
    [
      [
        'Zmieniliśmy *dostawcę* prądu i płacimy trochę mniej.',
        'Мы сменили поставщика электричества и платим чуть меньше.',
        'We switched electricity supplier and pay a bit less.',
      ],
      [
        '*Dostawca* pizzy zna już kod do naszego domofonu lepiej niż my.',
        'Доставщик пиццы знает код нашего домофона уже лучше нас.',
        'The pizza delivery man knows our door code better than we do by now.',
      ],
      [
        'Warzywa bierzemy od jednego *dostawcy* spod Lublina.',
        'Овощи мы берём у одного поставщика из-под Люблина.',
        'We get our vegetables from a single supplier near Lublin.',
      ],
    ],
    [
      ['*dostawca* prądu', 'поставщик электричества', 'an electricity supplier'],
      ['zmienić *dostawcę*', 'сменить поставщика', 'to switch supplier'],
    ]
  ),
  warunek: page(
    [
      'Coś, co musi być spełnione, żeby reszta mogła się zdarzyć.',
      'То, что должно выполняться, чтобы всё остальное состоялось.',
      'Something that has to be met before the rest can happen.',
    ],
    [
      ['jeden *warunek*', 'одно условие', 'one condition'],
      ['pod *warunkiem*, że wrócisz', 'при условии, что ты вернёшься', 'provided you come back'],
      ['dobre *warunki* pracy', 'хорошие условия труда', 'good working conditions'],
      ['nie ma *warunków* do nauki', 'нет условий для учёбы', 'there’s nowhere fit to study'],
      ['zapoznać się z *warunkami*', 'ознакомиться с условиями', 'to read the terms'],
    ],
    [
      [
        'Pójdę z tobą na ten wernisaż pod *warunkiem*, że będzie coś do jedzenia.',
        'Я пойду с тобой на этот вернисаж при условии, что там будет что поесть.',
        'I’ll come to the private view with you, provided there’s something to eat.',
      ],
      [
        'Przeczytaj *warunki* umowy, zanim klikniesz „akceptuję”.',
        'Прочитай условия договора, прежде чем нажать «принимаю».',
        'Read the terms of the contract before you click “accept”.',
      ],
      [
        'W takich *warunkach* nie da się pracować: kaloryfer stuka bez przerwy.',
        'В таких условиях работать невозможно: батарея стучит без остановки.',
        'No one can work in these conditions: the radiator knocks non-stop.',
      ],
    ],
    [
      ['spełnić *warunek*', 'выполнить условие', 'to meet a condition'],
      ['postawić *warunek*', 'поставить условие', 'to set a condition'],
    ],
    [
      '«При условии, что» – pod warunkiem, że: предлог pod, а не przy.',
      '“Provided that” is pod warunkiem, że, with pod and not przy.',
    ]
  ),
  branża: page(
    [
      'Część gospodarki, w której firmy robią podobne rzeczy, na przykład budownictwo.',
      'Часть экономики, где фирмы занимаются похожим делом, например строительство.',
      'A part of the economy where firms do similar things, such as building.',
    ],
    [
      ['*branża* turystyczna', 'туристическая отрасль', 'the tourism industry'],
      ['dobrze znam tę *branżę*', 'я хорошо знаю эту сферу', 'I know this trade well'],
      ['ludzie z *branży*', 'люди из этой сферы', 'people in the trade'],
      ['pracować w tej *branży*', 'работать в этой сфере', 'to work in this industry'],
      [
        'targi dla różnych *branż*',
        'выставка для разных отраслей',
        'a trade fair for various industries',
      ],
    ],
    [
      [
        'Po studiach trafiłam do *branży* filmowej, czyli sprzedaję bilety w kinie.',
        'После учёбы я попала в киноиндустрию, то есть продаю билеты в кинотеатре.',
        'After university I got into the film industry, which means I sell cinema tickets.',
      ],
      [
        'Ta *branża* szybko się rozwija i szuka ludzi.',
        'Эта отрасль быстро растёт и ищет людей.',
        'This industry is growing fast and looking for people.',
      ],
      [
        'Chcę zmienić *branżę*, ale jeszcze nie wiem, na jaką.',
        'Хочу сменить сферу, но пока не знаю, на какую.',
        'I want to change industries, but I don’t know which to yet.',
      ],
    ],
    [
      ['*branża* IT', 'сфера IT', 'the IT industry'],
      ['zmienić *branżę*', 'сменить сферу деятельности', 'to switch industries'],
    ]
  ),
  usługa: page(
    [
      'Praca, którą ktoś robi dla klienta za pieniądze: naprawa, sprzątanie, transport.',
      'Работа для клиента за деньги: ремонт, уборка, перевозка.',
      'Work done for a customer for money: repairs, cleaning, transport.',
    ],
    [
      ['płatna *usługa*', 'платная услуга', 'a paid service'],
      ['koszt *usługi*', 'стоимость услуги', 'the cost of the service'],
      [
        'dziękujemy za skorzystanie z naszych *usług*',
        'спасибо, что воспользовались нашими услугами',
        'thank you for using our services',
      ],
      ['zamówić *usługę*', 'заказать услугу', 'to order a service'],
    ],
    [
      [
        'Ta firma świadczy *usługi* remontowe w całym mieście.',
        'Эта фирма оказывает ремонтные услуги по всему городу.',
        'This firm does renovation work all over town.',
      ],
      [
        'Czy dowóz jest w cenie, czy to osobna *usługa*?',
        'Доставка входит в цену или это отдельная услуга?',
        'Is delivery included, or is it a separate service?',
      ],
      [
        'Pan Rudek chętnie zapłaciłby za *usługę* wyłączania cudzych telefonów w pociągu.',
        'Рудек охотно заплатил бы за услугу по выключению чужих телефонов в поезде.',
        'Rudek would gladly pay for a service that switched off other people’s phones on trains.',
      ],
    ],
    [
      ['świadczyć *usługi*', 'оказывать услуги', 'to provide services'],
      ['*usługa* kurierska', 'курьерская услуга', 'a courier service'],
    ],
    [
      'Услуга другу, по-свойски, – przysługa: zrób mi przysługę. Usługa – это то, что стоит денег и есть в прайсе.',
      'A favour for a friend is przysługa: zrób mi przysługę. Usługa is something on a price list.',
    ]
  ),
  marka: page(
    [
      'Nazwa i znak, po których poznajemy towary jednej firmy.',
      'Название и знак, по которым узнают товары одной фирмы.',
      'The name and sign by which we know one firm’s goods.',
    ],
    [
      ['znana *marka*', 'известный бренд', 'a well-known brand'],
      ['płacić za *markę*', 'переплачивать за бренд', 'to pay for the name'],
      ['samochód dobrej *marki*', 'машина хорошей марки', 'a car of a good make'],
      ['ubrania drogich *marek*', 'вещи дорогих брендов', 'clothes from expensive brands'],
    ],
    [
      ['Jakiej *marki* jest pana samochód?', 'Какой марки ваша машина?', 'What make is your car?'],
      [
        'Ta mała piekarnia stała się *marką*, którą zna całe miasto.',
        'Эта маленькая пекарня стала маркой, которую знает весь город.',
        'That little bakery has become a name the whole town knows.',
      ],
      [
        'Szarlotka chce mieć własną *markę* i już od tygodnia rysuje jabłko.',
        'Шарлотка хочет свой бренд и уже неделю рисует яблоко.',
        'Szarlotka wants her own brand and has spent a week drawing an apple.',
      ],
    ],
    [
      ['*marka* własna sklepu', 'собственная марка магазина', 'a shop’s own brand'],
      ['budować *markę*', 'развивать бренд', 'to build a brand'],
    ],
    [
      'Почтовая марка – znaczek. А польская marka – это торговая марка или старая немецкая валюта.',
      'A postage stamp is a znaczek. Marka is a brand, or the old German currency.',
    ]
  ),
  zbankrutować: page(
    [
      'Stracić tyle pieniędzy, że firmy nie da się dalej prowadzić.',
      'Потерять столько денег, что держать фирму дальше невозможно.',
      'To lose so much money that the business cannot carry on.',
    ],
    [
      ['firma może *zbankrutować*', 'фирма может разориться', 'the company may go under'],
      ['linia lotnicza *zbankrutowała*', 'авиакомпания обанкротилась', 'the airline went bust'],
      [
        'nie *zbankrutujesz* od jednej kawy',
        'от одной чашки кофе не разоришься',
        'one coffee won’t bankrupt you',
      ],
      [
        'coraz więcej kin *bankrutuje*',
        'всё больше кинотеатров разоряется',
        'more and more cinemas are going under',
      ],
    ],
    [
      [
        'Biuro podróży *zbankrutowało*, ale klienci odzyskali pieniądze za wyjazd.',
        'Турфирма обанкротилась, но клиентам вернули деньги за поездку.',
        'The travel agency went bust, but its customers got their money back for the trip.',
      ],
      [
        'Restauracja nie *zbankrutowała* tylko dzięki zupom na wynos.',
        'Ресторан не разорился только благодаря супам навынос.',
        'Only takeaway soup saved the restaurant from going under.',
      ],
      [
        'Mój syn twierdzi, że *zbankrutował*, bo sam musiał sobie kupić lizaka.',
        'Мой сын заявляет, что обанкротился: ему пришлось самому купить себе леденец.',
        'My son says he is bankrupt because he had to buy his own lollipop.',
      ],
    ],
    [
      ['*zbankrutować* przez długi', 'разориться из-за долгов', 'to go bankrupt through debt'],
      ['o mało nie *zbankrutować*', 'чуть не разориться', 'to come close to going bust'],
    ],
    [
      'В польском без się: firma zbankrutowała. Русское «-ся» сюда не переносится.',
      'There is no się here: firma zbankrutowała.',
    ]
  ),
};
