import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  wejść: page(
    [
      'Pójść z zewnątrz do środka albo w górę, na przykład po schodach.',
      'Попасть пешком снаружи внутрь, а ещё подняться: по лестнице или на гору.',
      'To get from outside to inside on foot, or to climb up: stairs or a hill.',
    ],
    [
      ['*wejść* do pokoju', 'войти в комнату', 'to go into the room'],
      ['*wejdź* po schodach', 'поднимись по лестнице', 'go up the stairs'],
      ['*weszliśmy* na wieżę', 'мы поднялись на башню', 'we climbed the tower'],
      ['*wchodzę* do sklepu', 'я захожу в магазин', 'I’m going into the shop'],
      ['proszę *wejść*', 'входите, пожалуйста', 'do come in'],
    ],
    [
      [
        'Zanim *wejdziesz* do kina, wycisz telefon.',
        'Прежде чем войдёшь в кинотеатр, выключи звук на телефоне.',
        'Before you go into the cinema, put your phone on silent.',
      ],
      [
        '*Weszłam* do sklepu po mleko i wyszłam z kwiatem doniczkowym.',
        'Я зашла в магазин за молоком, а вышла с цветком в горшке.',
        'I went into the shop for milk and came out with a pot plant.',
      ],
      [
        'Teodor *wchodzi* na czwarte piętro pieszo i sprawdza, czy schodów jest tyle, co wczoraj.',
        'Теодор поднимается на пятый этаж пешком и проверяет, столько ли ступенек, сколько вчера.',
        'Teodor walks up to the fourth floor and checks there are as many steps as yesterday.',
      ],
    ],
    [
      ['*wejść* na stronę', 'зайти на сайт', 'to go to a website'],
      ['*wejść* w życie', 'вступить в силу', 'to come into force'],
      ['*wejść* do windy', 'войти в лифт', 'to get into the lift'],
    ],
    [
      'Войти в комнату – wejść do pokoju, а не w pokój. «Подняться по лестнице» тоже wejść: wejść po schodach.',
      'Entering takes do: wejść do pokoju, not w. Going upstairs is wejść po schodach.',
    ]
  ),
  przejść: page(
    [
      'Pójść z jednej strony na drugą, przez coś albo obok czegoś.',
      'Пройти с одной стороны на другую, через что-то или мимо.',
      'To walk from one side to the other, through something or past it.',
    ],
    [
      ['*przejść* przez ulicę', 'перейти улицу', 'to cross the street'],
      [
        '*przeszłam* obok i nie zauważyłam',
        'я прошла мимо и не заметила',
        'I walked right past without noticing',
      ],
      ['*przejdźmy* do kuchni', 'перейдём на кухню', 'let’s move to the kitchen'],
      [
        'ból *przejdzie* do jutra',
        'боль к завтрашнему дню пройдёт',
        'the pain will be gone by tomorrow',
      ],
      ['*przechodzę* tędy co rano', 'я прохожу здесь каждое утро', 'I pass this way every morning'],
    ],
    [
      [
        'Na drugą stronę torów *przejdziesz* tylko tunelem.',
        'На другую сторону путей можно перейти только по тоннелю.',
        'You can only get to the other side of the tracks through the underpass.',
      ],
      [
        'Z nową koleżanką *przeszłam* na ty po pierwszej kawie, a po trzeciej pożyczyłam od niej rower.',
        'С новой коллегой мы перешли на «ты» после первой чашки кофе, а после третьей я одолжила у неё велосипед.',
        'My new colleague and I were on first names after one coffee, and after the third I borrowed her bike.',
      ],
      [
        'Przez te drzwi *przechodzi* się bokiem, bo szafę da się przesunąć tylko teoretycznie.',
        'Через эту дверь проходят боком: шкаф можно сдвинуть только теоретически.',
        'You go through this door sideways, since the wardrobe can only be moved in theory.',
      ],
    ],
    [
      ['*przejść* na emeryturę', 'выйти на пенсию', 'to retire'],
      ['*przejść* na ty', 'перейти на «ты»', 'to get on first-name terms'],
      ['*przejść* przez pasy', 'перейти по зебре', 'to use a zebra crossing'],
    ],
    [
      '«Перейти дорогу» – przejść przez ulicę: не забудь przez. А «пройти мимо» – przejść obok, с родительным.',
      'Crossing is przejść przez plus the accusative; walking past is przejść obok plus the genitive.',
    ]
  ),
  podejść: page(
    [
      'Pójść w stronę kogoś albo czegoś i stanąć bliżej.',
      'Сократить расстояние пешком: подойти к кому-то или чему-то.',
      'To walk towards somebody or something and end up nearer.',
    ],
    [
      ['*podejść* do okienka', 'подойти к окошку', 'to go up to the counter'],
      ['*podejdź* bliżej', 'подойди поближе', 'come closer'],
      ['*podszedłem* do sprzedawcy', 'я подошёл к продавцу', 'I went up to the shop assistant'],
      [
        'dziecko *podchodzi* do psa',
        'ребёнок подходит к собаке',
        'the child is walking up to the dog',
      ],
      ['czy mogę *podejść*?', 'можно подойти?', 'may I come up?'],
    ],
    [
      [
        'Proszę *podejść* do okienka numer trzy, a numerek zostawić na ladzie.',
        'Подойдите, пожалуйста, к окошку номер три, а талончик оставьте на стойке.',
        'Please go to counter three and leave your ticket on the desk.',
      ],
      [
        'Łabędź *podszedł* do naszego koca i przez chwilę sprawdzał kanapki.',
        'Лебедь подошёл к нашему пледу и некоторое время проверял бутерброды.',
        'A swan walked up to our blanket and inspected the sandwiches for a while.',
      ],
      [
        '*Podeszła* do tablicy, napisała datę i od razu zapomniała, co dalej.',
        'Она подошла к доске, написала дату и тут же забыла, что дальше.',
        'She went up to the board, wrote the date and promptly forgot what came next.',
      ],
    ],
    [
      ['*podejść* do tematu', 'подойти к вопросу', 'to approach a subject'],
      ['*podejść* do egzaminu', 'пойти на экзамен', 'to sit an exam'],
      ['*podejść* do kasy', 'подойти к кассе', 'to go to the till'],
    ],
    [
      'Подойти к кому-то – podejść do и родительный: do okienka, do sprzedawcy. А ключ или размер «подошёл» – это pasuje.',
      'Coming up to somebody takes do with the genitive: podejść do okienka, do sprzedawcy.',
    ]
  ),
  odejść: page(
    [
      'Pójść dalej od kogoś lub czegoś, czasem na dobre, na przykład z pracy.',
      'Отдалиться пешком, иногда насовсем: например уйти с работы.',
      'To move away on foot, sometimes for good, for instance from a job.',
    ],
    [
      ['*odejść* od okna', 'отойти от окна', 'to step away from the window'],
      ['*odszedłem* na chwilę', 'я отошёл на минутку', 'I stepped away for a minute'],
      ['*odchodzi* z pracy', 'она увольняется', 'she is leaving her job'],
      ['nie *odchodź* daleko', 'не уходи далеко', 'don’t go far'],
      ['ludzie *odeszli* od kasy', 'люди отошли от кассы', 'people moved away from the till'],
    ],
    [
      [
        'Nie *odchodź* od garnka, bo kasza lubi się przypalać.',
        'Не отходи от кастрюли, а то каша любит пригорать.',
        'Don’t leave the pan, porridge burns easily.',
      ],
      [
        'Koleżanka *odchodzi* z firmy w piątek i już przyniosła pudełko na swoje rzeczy.',
        'Коллега увольняется в пятницу и уже принесла коробку для своих вещей.',
        'A colleague is leaving on Friday and has already brought a box for her things.',
      ],
      [
        '*Odeszli* od stołu dopiero wtedy, kiedy skończył się sernik.',
        'Они встали из-за стола только тогда, когда закончился чизкейк.',
        'They didn’t leave the table until the cheesecake was gone.',
      ],
    ],
    [
      ['*odejść* od stołu', 'встать из-за стола', 'to leave the table'],
      ['*odejść* z pracy', 'уволиться', 'to leave a job'],
      ['*odejść* na emeryturę', 'уйти на пенсию', 'to retire'],
    ],
    [
      'Поезд «отходит» – обычно odjeżdża: pociąg odjeżdża o ósmej. Глагол odejść – прежде всего о тех, кто идёт пешком или уходит с работы.',
      'A train usually odjeżdża: pociąg odjeżdża o ósmej. Odejść is mainly for people on foot, or leaving a job.',
    ]
  ),
  zejść: page(
    [
      'Pójść w dół, na przykład po schodach albo z góry.',
      'Двигаться вниз пешком: по лестнице, с горы или с дерева.',
      'To go down on foot: stairs, a hill or a tree.',
    ],
    [
      ['*zejść* po schodach', 'спуститься по лестнице', 'to go down the stairs'],
      ['*zejdź* z krzesła', 'слезь со стула', 'get down from the chair'],
      ['*zszedłem* do piwnicy', 'я спустился в подвал', 'I went down to the cellar'],
      ['*schodzimy* ze szlaku', 'мы сходим с тропы', 'we’re leaving the trail'],
      ['*zeszła* na dół po pocztę', 'она спустилась за почтой', 'she went down for the post'],
    ],
    [
      [
        '*Zejdę* po paczkę, a ty pilnuj, żeby ziemniaki nie wykipiały.',
        'Спущусь за посылкой, а ты следи, чтобы картошка не убежала.',
        'I’ll pop down for the parcel, you make sure the potatoes don’t boil over.',
      ],
      [
        'Z gór *schodziliśmy* po ciemku i myliliśmy owce z kamieniami.',
        'С гор мы спускались в темноте и путали овец с камнями.',
        'We came down the mountain in the dark, mistaking sheep for rocks.',
      ],
      [
        'Ta plama po kawie nie chce *zejść*, choć prałem spodnie dwa razy.',
        'Это кофейное пятно никак не сходит, хотя я дважды стирал брюки.',
        'This coffee stain won’t come out, although I’ve washed the trousers twice.',
      ],
    ],
    [
      ['*zejść* na dół', 'спуститься вниз', 'to go downstairs'],
      ['*zejść* komuś z drogi', 'уйти с чьей-то дороги', 'to get out of somebody’s way'],
      ['*zejść* na inny temat', 'перейти на другую тему', 'to drift onto another topic'],
    ],
    [
      'Из автобуса и поезда не «сходят»: wysiąść. И формы: zszedł, но zeszła, zeszli – с e.',
      'Off a bus or train is wysiąść, not zejść. Note zszedł but zeszła, zeszli.',
    ]
  ),
  wyjechać: page(
    [
      'Opuścić jakieś miejsce samochodem lub pociągiem albo udać się gdzieś na dłużej, na przykład za granicę.',
      'Покинуть место на транспорте, в том числе надолго, например за границу.',
      'To leave a place by vehicle, sometimes for long, for instance abroad.',
    ],
    [
      ['*wyjechać* za granicę', 'уехать за границу', 'to go abroad'],
      ['*wyjeżdżam* w piątek', 'я уезжаю в пятницу', 'I’m leaving on Friday'],
      ['auto *wyjechało* z garażu', 'машина выехала из гаража', 'the car came out of the garage'],
      ['*wyjedziemy* po śniadaniu', 'выедем после завтрака', 'we’ll set off after breakfast'],
      ['oni *wyjechali* na weekend', 'они уехали на выходные', 'they’ve gone away for the weekend'],
    ],
    [
      [
        'Jak będziecie *wyjeżdżać*, zostawcie klucz komuś z klatki.',
        'Когда будете уезжать, оставьте ключ кому-нибудь из соседей по подъезду.',
        'When you go away, leave the key with someone on your stairwell.',
      ],
      [
        'Ze wsi *wyjechał* traktor i przez dziesięć kilometrów wszyscy jechali za nim.',
        'Из деревни выехал трактор, и десять километров все ехали за ним.',
        'A tractor pulled out of the village, and everyone crawled behind it for ten kilometres.',
      ],
      [
        'Dzejson *wyjeżdża* na urlop z dwiema walizkami, z czego jedna jest na lokówki.',
        'Джейсон уезжает в отпуск с двумя чемоданами, один из них под плойки.',
        'Dzejson is going on holiday with two suitcases, one of them for his curling tongs.',
      ],
    ],
    [
      ['*wyjechać* z parkingu', 'выехать с парковки', 'to drive out of the car park'],
      ['*wyjechać* na wakacje', 'уехать на каникулы', 'to go on holiday'],
      ['*wyjechać* służbowo', 'уехать в командировку', 'to go away on business'],
    ],
    [
      'Уехать – wyjechać, а польское ujechać значит «проехать какое-то расстояние»: daleko nie ujedziesz.',
      'To go away is wyjechać; ujechać means to cover some distance: daleko nie ujedziesz.',
    ]
  ),
  zawrócić: page(
    [
      'Zmienić kierunek na przeciwny i ruszyć w stronę, z której się przyszło.',
      'Сменить направление на обратное и двинуться туда, откуда пришли.',
      'To turn round and head back the way you came.',
    ],
    [
      ['*zawrócić* w połowie drogi', 'повернуть назад на полпути', 'to turn back halfway'],
      ['*zawróciliśmy* po parasol', 'мы вернулись за зонтом', 'we turned back for the umbrella'],
      ['tu nie wolno *zawracać*', 'здесь разворот запрещён', 'no U-turns here'],
      ['*zawróć* na rondzie', 'развернись на кольце', 'turn round at the roundabout'],
      ['kierowca *zawraca*', 'водитель разворачивается', 'the driver is turning round'],
    ],
    [
      [
        'Jeśli zaczyna grzmieć, lepiej *zawrócić* i zejść z grani.',
        'Если начинает греметь, лучше повернуть назад и уйти с хребта.',
        'If you hear thunder, it’s better to turn back and leave the ridge.',
      ],
      [
        'Pan Rudek *zawrócił* spod sklepu, bo przypomniał sobie o drzemce.',
        'Рудек развернулся у самого магазина, потому что вспомнил про дневной сон.',
        'Rudek turned round right outside the shop, having remembered his nap.',
      ],
      [
        'Na autostradzie nie *zawracaj*, tylko jedź do następnego zjazdu.',
        'На автостраде не разворачивайся, а езжай до следующего съезда.',
        'Don’t turn round on the motorway, drive on to the next exit.',
      ],
    ],
    [
      ['*zawracać* komuś głowę', 'надоедать кому-то пустяками', 'to bother somebody'],
      ['*zawrócić* z drogi', 'повернуть с полпути', 'to turn back on the way'],
      ['*zawrócić* samochód', 'развернуть машину', 'to turn the car round'],
    ],
    [
      '«Вернуть книгу» – zwrócić, а не zawrócić. А nie zawracaj mi głowy значит «не приставай с пустяками».',
      'Returning a book is zwrócić, not zawrócić. Nie zawracaj mi głowy means “stop bothering me”.',
    ]
  ),
  dotrzeć: page(
    [
      'Znaleźć się wreszcie tam, dokąd się szło albo jechało, często z trudem.',
      'Дойти или доехать, особенно когда это было непросто.',
      'To get where you were heading, especially when it wasn’t easy.',
    ],
    [
      ['*dotrzeć* na czas', 'добраться вовремя', 'to get there on time'],
      ['jak tam *dotrzeć*?', 'как туда добраться?', 'how do you get there?'],
      ['*dotarłam* do domu', 'я добралась до дома', 'I made it home'],
      ['paczka *dotrze* jutro', 'посылка придёт завтра', 'the parcel will arrive tomorrow'],
      ['powoli to do mnie *dociera*', 'до меня постепенно доходит', 'it’s slowly sinking in'],
    ],
    [
      [
        'Napisz mi wiadomość, kiedy *dotrzesz* do hotelu.',
        'Напиши мне, когда доберёшься до отеля.',
        'Send me a message when you get to the hotel.',
      ],
      [
        'Do schroniska *dotarliśmy* mokrzy, ale z suchymi kanapkami.',
        'До приюта мы добрались мокрые, зато с сухими бутербродами.',
        'We reached the mountain hut soaked, but with dry sandwiches.',
      ],
      [
        'Do Karoliny dopiero po całej piosence *dotarło*, że mikrofon jest włączony.',
        'До Каролины только после целой песни дошло, что микрофон включён.',
        'Only after a whole song did it dawn on Karolina that the mike was live.',
      ],
    ],
    [
      ['*dotrzeć* do celu', 'добраться до цели', 'to reach your destination'],
      ['*dotarło* do mnie', 'до меня дошло', 'it dawned on me'],
      ['*dotrzeć* do klientów', 'достучаться до клиентов', 'to reach customers'],
    ],
    [
      '«До меня дошло» – dotarło do mnie. А просто «доехать» и «дойти» без трудностей – чаще dojechać и dojść.',
      '“It dawned on me” is dotarło do mnie. Ordinary arriving is usually dojechać or dojść.',
    ]
  ),
  ruszyć: page(
    [
      'Zacząć się poruszać albo zacząć działać.',
      'Начать двигаться, в переносном смысле – начать работать.',
      'To start moving, or figuratively to get going.',
    ],
    [
      ['*ruszyć* w drogę', 'отправиться в путь', 'to set off'],
      ['pociąg *ruszył*', 'поезд тронулся', 'the train pulled out'],
      ['*ruszamy* za pięć minut', 'отправляемся через пять минут', 'we’re leaving in five minutes'],
      ['*ruszaj* się', 'пошевеливайся', 'get a move on'],
      ['nie *ruszaj* tego', 'не трогай это', 'don’t touch that'],
    ],
    [
      [
        'Remont w końcu *ruszył*, więc od rana słychać wiertarkę.',
        'Ремонт наконец начался, так что с утра слышно дрель.',
        'The renovation has finally started, so there’s a drill going since morning.',
      ],
      [
        'Jeśli *ruszymy* przed siódmą, zjemy śniadanie już nad morzem.',
        'Если выедем до семи, позавтракаем уже на море.',
        'If we set off before seven, we’ll have breakfast by the sea.',
      ],
      [
        'Bociana nie *ruszyła* się z kanapy, ale głośno kibicowała sprzątającym.',
        'Бочана не сдвинулась с дивана, зато громко болела за тех, кто убирал.',
        'Bociana didn’t budge from the sofa but cheered loudly for everyone doing the cleaning.',
      ],
    ],
    [
      ['*ruszyć* z miejsca', 'сдвинуться с места', 'to get off the mark'],
      ['*ruszyć* głową', 'пораскинуть мозгами', 'to use your head'],
      ['akcja *rusza* w maju', 'акция стартует в мае', 'the campaign starts in May'],
    ],
    [
      'Nie ruszaj tego – это «не трогай». А ruszać się – «двигаться»: nie ruszaj się – «не шевелись».',
      'Nie ruszaj tego means “don’t touch it”; nie ruszaj się means “don’t move”.',
    ]
  ),
  nosić: page(
    [
      'Trzymać coś przy sobie i z tym chodzić, często albo wiele razy. Także mieć ubranie na sobie.',
      'Ходить с чем-то в руках или на себе, снова и снова. А также носить одежду.',
      'To carry something about, again and again. Also to wear clothes.',
    ],
    [
      ['*nosić* wodę', 'носить воду', 'to carry water'],
      ['*noszę* okulary', 'я ношу очки', 'I wear glasses'],
      [
        'ona *nosi* brata na barana',
        'она носит брата на закорках',
        'she gives her brother piggyback rides',
      ],
      [
        '*nosiliśmy* meble cały dzień',
        'мы таскали мебель весь день',
        'we carried furniture all day',
      ],
      [
        'nie *noś* tych butów do pracy',
        'не носи эти туфли на работу',
        'don’t wear those shoes to work',
      ],
    ],
    [
      [
        'Zakupy na trzecie piętro *noszę* sam, windy w tej kamienicy nie ma.',
        'Покупки на четвёртый этаж я ношу сам, лифта в этом доме нет.',
        'I carry the shopping up to the third floor myself, this building has no lift.',
      ],
      [
        'W przedszkolu dzieci *noszą* kapcie, a panie noszą wszystko inne.',
        'В детском саду дети носят тапочки, а воспитательницы носят всё остальное.',
        'At nursery the children wear slippers and the staff carry everything else.',
      ],
      [
        'Latem profesor *nosi* wełniany sweter i twierdzi, że to klimatyzacja.',
        'Летом профессор носит шерстяной свитер и говорит, что это кондиционер.',
        'In summer the professor wears a wool jumper and calls it air conditioning.',
      ],
    ],
    [
      ['*nosić* brodę', 'носить бороду', 'to have a beard'],
      ['*nosić* na rękach', 'носить на руках', 'to carry in your arms'],
      ['*nosić* nazwisko', 'носить фамилию', 'to bear a surname'],
    ],
    [
      '«Несу сейчас» – niosę (nieść), а noszę – это «ношу», часто или вообще.',
      'Carrying something right now is niosę, from nieść; noszę is for habit or wearing.',
    ]
  ),
  przynieść: page(
    [
      'Pójść po coś i wrócić z tym w ręku albo na plecach.',
      'Сходить за чем-то и доставить сюда руками.',
      'To go and get something and carry it here.',
    ],
    [
      ['*przynieść* krzesło', 'принести стул', 'to bring a chair'],
      ['*przyniósł* kwiaty', 'он принёс цветы', 'he brought flowers'],
      ['*przynieś* mi okulary', 'принеси мне очки', 'fetch me my glasses'],
      ['*przynosimy* własne kubki', 'мы приносим свои кружки', 'we bring our own mugs'],
      ['to *przyniesie* zysk', 'это принесёт прибыль', 'this will bring a profit'],
    ],
    [
      [
        'Na zebranie *przynieś* dowód osobisty i ostatni rachunek za prąd.',
        'На собрание принеси удостоверение личности и последний счёт за свет.',
        'Bring your ID card and your last electricity bill to the meeting.',
      ],
      [
        'Szarlotka *przyniosła* do pracy ciasto, więc nikt nie wyszedł wcześniej.',
        'Шарлотка принесла на работу пирог, поэтому никто не ушёл пораньше.',
        'Szarlotka brought a cake to work, so nobody left early.',
      ],
      [
        'Pies *przynosi* mi rękawiczkę, którą sam wcześniej ukrył.',
        'Пёс приносит мне перчатку, которую сам перед этим спрятал.',
        'The dog brings me the glove he hid himself a moment earlier.',
      ],
    ],
    [
      ['*przynieść* szczęście', 'принести счастье', 'to bring luck'],
      ['*przynieść* efekt', 'дать результат', 'to bring results'],
      ['*przynieść* wstyd', 'опозорить', 'to bring shame on'],
    ],
    [
      'Пешком несут – przynieść, на машине везут – przywieźć. Мужская форма przyniósł, но przynieśli – с e.',
      'By foot is przynieść, by vehicle przywieźć. Note przyniósł but przynieśli.',
    ]
  ),
  przywieźć: page(
    [
      'Dostarczyć coś albo kogoś samochodem, pociągiem czy innym pojazdem.',
      'Доставить что-то или кого-то транспортом.',
      'To deliver something or somebody by vehicle.',
    ],
    [
      ['*przywieźć* pamiątkę', 'привезти сувенир', 'to bring back a souvenir'],
      [
        '*przywiozłam* ci ser z gór',
        'я привезла тебе сыр с гор',
        'I brought you cheese from the mountains',
      ],
      ['*przywieź* dzieci o piątej', 'привези детей в пять', 'bring the children at five'],
      ['*przywożą* meble w sobotę', 'мебель привозят в субботу', 'the furniture comes on Saturday'],
      ['brat *przywiezie* drabinę', 'брат привезёт стремянку', 'my brother will bring the ladder'],
    ],
    [
      [
        'Tata *przywiezie* babcię z dworca, a ja w tym czasie skończę obiad.',
        'Папа привезёт бабушку с вокзала, а я тем временем доделаю обед.',
        'Dad will bring Grandma from the station while I finish making lunch.',
      ],
      [
        'Z wakacji *przywiozła* magnes na lodówkę i pół plaży w butach.',
        'Из отпуска она привезла магнитик на холодильник и полпляжа в туфлях.',
        'From her holiday she brought back a fridge magnet and half the beach in her shoes.',
      ],
      [
        'Obiad *przywieźli* godzinę po czasie, ale deser gratis.',
        'Обед привезли на час позже, зато десерт бесплатно.',
        'Lunch arrived an hour late, but the dessert was free.',
      ],
    ],
    [
      ['*przywieźć* z zagranicy', 'привезти из-за границы', 'to bring from abroad'],
      ['*przywieźć* na miejsce', 'доставить на место', 'to bring to the spot'],
    ],
    [
      'Прошедшее время: przywiózł, przywiozła, но przywieźli – корень меняется.',
      'The past changes its vowel: przywiózł, przywiozła, but przywieźli.',
    ]
  ),
  prowadzić: page(
    [
      'Iść z przodu i pokazywać drogę, kierować samochodem albo jakąś sprawą.',
      'Идти впереди и показывать путь, управлять машиной или делом.',
      'To go first and show the way, to drive a car or to run something.',
    ],
    [
      ['*prowadzić* samochód', 'водить машину', 'to drive a car'],
      ['*prowadzę* lekcję', 'я веду урок', 'I’m teaching a lesson'],
      ['ta droga *prowadzi* do lasu', 'эта дорога ведёт в лес', 'this road leads to the forest'],
      ['*prowadził* psa na smyczy', 'он вёл собаку на поводке', 'he was walking the dog on a lead'],
      ['*poprowadź* nas do wyjścia', 'проводи нас к выходу', 'lead us to the exit'],
    ],
    [
      [
        'Po nocy w pracy nie powinnaś *prowadzić*, weź taksówkę.',
        'После ночной смены тебе не стоит садиться за руль, возьми такси.',
        'After a night shift you shouldn’t drive, take a taxi.',
      ],
      [
        'Od roku *prowadzimy* małą kawiarnię obok dworca.',
        'Уже год мы держим маленькое кафе рядом с вокзалом.',
        'We’ve been running a little café by the station for a year.',
      ],
      [
        'Teodor *poprowadził* wycieczkę w takim tempie, że o przerwę poprosił nawet Dzejson.',
        'Теодор повёл группу в таком темпе, что о передышке попросил даже Джейсон.',
        'Teodor led the hike at such a pace that even Dzejson asked for a break.',
      ],
    ],
    [
      ['*prowadzić* firmę', 'руководить фирмой', 'to run a business'],
      ['*prowadzić* rozmowę', 'вести разговор', 'to hold a conversation'],
      ['*prowadzić* dwa do zera', 'вести два – ноль', 'to lead two–nil'],
    ],
    [
      '«Водить машину» – prowadzić или jeździć samochodem. Польское wodzić здесь не подходит.',
      'Driving is prowadzić samochód or jeździć samochodem; wodzić doesn’t mean that.',
    ]
  ),
  ciągnąć: page(
    [
      'Przesuwać coś do siebie albo za sobą.',
      'Двигать что-то к себе или за собой.',
      'To move something towards you or along behind you.',
    ],
    [
      ['*ciągnąć* sanki', 'тащить санки', 'to pull a sledge'],
      ['*ciągnij* drzwi do siebie', 'тяни дверь на себя', 'pull the door towards you'],
      ['koń *ciągnie* wóz', 'лошадь тянет телегу', 'the horse is pulling the cart'],
      ['*ciągnęliśmy* losy', 'мы тянули жребий', 'we drew lots'],
      ['*pociągnij* za sznurek', 'дёрни за шнурок', 'give the string a pull'],
    ],
    [
      [
        'Nie *ciągnij* mnie za rękaw, przecież już idę.',
        'Не тяни меня за рукав, я же уже иду.',
        'Stop tugging at my sleeve, I’m coming.',
      ],
      [
        'Zebranie *ciągnęło* się tak długo, że skończyła się kawa i cierpliwość.',
        'Собрание тянулось так долго, что закончились и кофе, и терпение.',
        'The meeting dragged on so long that both the coffee and the patience ran out.',
      ],
      [
        'Pies *ciągnie* mnie prosto do sklepu mięsnego, choć idziemy do apteki.',
        'Пёс тащит меня прямиком в мясную лавку, хотя мы идём в аптеку.',
        'The dog is dragging me straight to the butcher’s, though we’re off to the chemist’s.',
      ],
    ],
    [
      ['*ciągnie* mnie w góry', 'меня тянет в горы', 'I feel drawn to the mountains'],
      ['*ciągnie* się w nieskończoność', 'тянется бесконечно', 'it drags on for ever'],
      ['*pociągnąć* za sobą', 'повлечь за собой', 'to entail'],
    ],
    [
      'На двери ciągnąć – это «на себя», pchać – «от себя». А в прошедшем меняется гласная: ciągnął, но ciągnęła, ciągnęli.',
      'On a door ciągnąć means “pull” and pchać means “push”. In the past the vowel changes: ciągnął but ciągnęła, ciągnęli.',
    ]
  ),
  pchać: page(
    [
      'Naciskać tak, żeby coś ruszyło przed siebie, od ciebie.',
      'Давить так, чтобы предмет поехал вперёд, от тебя.',
      'To press on something so that it moves away from you.',
    ],
    [
      ['*pchać* wózek', 'толкать коляску', 'to push a pram'],
      ['nie *pchaj* się', 'не толкайся, не лезь', 'don’t push in'],
      [
        'ludzie *pchają* się do drzwi',
        'люди ломятся к дверям',
        'people are pushing towards the door',
      ],
      ['*pchnij* mocno', 'толкни посильнее', 'give it a hard push'],
      ['*pchnęła* furtkę', 'она толкнула калитку', 'she pushed the gate'],
    ],
    [
      [
        'Nie *pchaj* się do wyjścia, i tak wszyscy wysiadamy na tej stacji.',
        'Не толкайся у выхода, мы всё равно все выходим на этой станции.',
        'Don’t shove towards the door, we’re all getting off at this station anyway.',
      ],
      [
        'Żeby drzwi się otworzyły, *pchnij* je biodrem, bo klamka nie działa.',
        'Чтобы дверь открылась, толкни её бедром: ручка не работает.',
        'To open the door, give it a shove with your hip, the handle is broken.',
      ],
      [
        'Od przystanku do domu *pchaliśmy* łóżeczko z marketu meblowego.',
        'От остановки до дома мы толкали детскую кроватку из мебельного.',
        'We pushed a cot from the furniture store all the way home from the bus stop.',
      ],
    ],
    [
      ['*pchać* wózek', 'толкать тележку', 'to push a trolley'],
      ['*pchać* się do przodu', 'пробиваться вперёд', 'to elbow your way forward'],
    ]
  ),
  'przewrócić się': page(
    [
      'Stracić równowagę i znaleźć się na boku albo na ziemi.',
      'Потерять равновесие и оказаться на боку или на земле.',
      'To lose your balance and end up on your side or on the ground.',
    ],
    [
      ['*przewrócić się* na rowerze', 'упасть с велосипеда', 'to fall off your bike'],
      ['kubek *się przewrócił*', 'кружка опрокинулась', 'the mug tipped over'],
      [
        'dziecko *przewraca się* ze śmiechu',
        'ребёнок валится со смеху',
        'the child is rolling about laughing',
      ],
      ['uważaj, bo *się przewrócisz*', 'осторожно, а то упадёшь', 'careful or you’ll fall'],
      ['drzewa *się przewróciły*', 'деревья повалило', 'the trees came down'],
    ],
    [
      [
        'Dziadek prawie *przewrócił się* na lodzie, ale złapał go listonosz.',
        'Дедушка чуть не упал на льду, но его подхватил почтальон.',
        'Grandpa nearly took a tumble on the ice, but the postman caught him.',
      ],
      [
        'Ta choinka *przewróci się*, jeśli powiesisz na niej jeszcze jedną bombkę.',
        'Эта ёлка упадёт, если повесишь на неё ещё один шарик.',
        'This tree will topple over if you hang one more bauble on it.',
      ],
      [
        'Gdy Teodor wstawał, *przewrócił się* cały stos segregatorów, a razem z nim kawa.',
        'Когда Теодор вставал, повалилась целая стопка папок, а вместе с ней и кофе.',
        'When Teodor got up, a whole pile of binders went over, coffee included.',
      ],
    ],
    [
      [
        '*przewrócić się* na drugi bok',
        'перевернуться на другой бок',
        'to turn over onto the other side',
      ],
      ['*przewracać się* w łóżku', 'ворочаться в кровати', 'to toss and turn'],
      ['*przewrócić* kartkę', 'перевернуть страницу', 'to turn a page'],
    ],
    [
      'Тот, кто стоял и завалился, – przewrócić się или upaść; то, что летит вниз с высоты, – spaść.',
      'A standing thing przewraca się; something falling from a height spada.',
    ]
  ),
  spaść: page(
    [
      'Polecieć z góry na dół. Mówi się też o cenach i temperaturze.',
      'Полететь вниз с высоты. А ещё так говорят о ценах и температуре.',
      'To drop from above. Prices and temperatures can do it too.',
    ],
    [
      ['*spaść* z roweru', 'упасть с велосипеда', 'to fall off a bike'],
      ['liście *spadają*', 'листья падают', 'the leaves are falling'],
      ['ceny *spadły*', 'цены упали', 'prices have dropped'],
      ['śnieg *spadnie* w nocy', 'ночью выпадет снег', 'it’ll snow overnight'],
      ['*spadaj* stąd', 'проваливай отсюда', 'clear off'],
    ],
    [
      [
        'Telefon *spadł* mi z parapetu, ale na szczęście trafił w kosz z praniem.',
        'Телефон упал с подоконника, но, к счастью, угодил в корзину с бельём.',
        'My phone fell off the windowsill but luckily landed in the laundry basket.',
      ],
      [
        'Temperatura *spadnie* w nocy do minus pięciu stopni.',
        'Ночью температура опустится до минус пяти.',
        'The temperature will drop to minus five overnight.',
      ],
      [
        'Kamień *spadł* mi z serca, kiedy walizka wyjechała na taśmę.',
        'У меня камень с души свалился, когда чемодан выехал на ленте.',
        'A weight fell off my mind when my suitcase came round on the belt.',
      ],
    ],
    [
      ['*spaść* z nieba', 'свалиться с неба', 'to come out of the blue'],
      ['*spaść* na cztery łapy', 'выйти сухим из воды', 'to land on your feet'],
      ['*spaść* ze schodów', 'упасть с лестницы', 'to fall down the stairs'],
    ],
    [
      'Spadaj – это грубое «проваливай». И не путай spaść «упасть» со spać «спать».',
      'Spadaj is a rude “get lost”. Don’t mix up spaść (to fall) with spać (to sleep).',
    ]
  ),
  'położyć się': page(
    [
      'Przyjąć pozycję leżącą, na przykład żeby odpocząć albo spać.',
      'Устроиться горизонтально: отдохнуть или поспать.',
      'To get into a horizontal position to rest or sleep.',
    ],
    [
      ['*położyć się* na kanapie', 'лечь на диван', 'to lie down on the sofa'],
      ['*połóż się* na chwilę', 'приляг на минутку', 'have a little lie down'],
      ['*kładę się* o jedenastej', 'я ложусь в одиннадцать', 'I go to bed at eleven'],
      ['*położyliśmy się* spać', 'мы легли спать', 'we went to bed'],
      ['*położyła się* z książką', 'она легла с книгой', 'she lay down with a book'],
    ],
    [
      [
        'Lekarz kazał *położyć się* i poczekać, aż ciśnienie spadnie.',
        'Врач велел лечь и подождать, пока давление не снизится.',
        'The doctor told me to lie down and wait for my blood pressure to come down.',
      ],
      [
        'Latem *kładziemy się* w ogrodzie na kocu i liczymy samoloty.',
        'Летом мы ложимся в саду на плед и считаем самолёты.',
        'In summer we lie on a blanket in the garden and count planes.',
      ],
      [
        'Profesor *położył się* na biurku i mówi, że to przerwa naukowa.',
        'Профессор улёгся на письменный стол и говорит, что это научный перерыв.',
        'The professor has stretched out on his desk and calls it a research break.',
      ],
    ],
    [
      ['*położyć się* spać', 'лечь спать', 'to go to bed'],
      ['*kłaść się* z kurami', 'ложиться с курами', 'to go to bed very early'],
      ['*położyć się* do łóżka', 'лечь в постель', 'to get into bed'],
    ]
  ),
  stanąć: page(
    [
      'Zatrzymać się albo przyjąć pozycję stojącą.',
      'Прекратить движение или принять положение стоя.',
      'To come to a halt or get to a standing position.',
    ],
    [
      ['*stanąć* w kolejce', 'встать в очередь', 'to join the queue'],
      [
        'autobus *stanął* na środku mostu',
        'автобус остановился посреди моста',
        'the bus stopped in the middle of the bridge',
      ],
      ['*stań* przy oknie', 'встань у окна', 'stand by the window'],
      ['*stajemy* na parkingu', 'останавливаемся на парковке', 'we’re stopping in the car park'],
      ['praca *stanęła*', 'работа встала', 'work has ground to a halt'],
    ],
    [
      [
        'Po godzinie jazdy *stanęliśmy* na stacji po kawę.',
        'После часа езды мы остановились на заправке за кофе.',
        'After an hour’s drive we stopped at a petrol station for coffee.',
      ],
      [
        'Na widok pająka Dzejson *stanął* na krześle i poprosił o pomoc.',
        'Увидев паука, Джейсон встал на стул и попросил о помощи.',
        'At the sight of a spider Dzejson got up on a chair and asked for help.',
      ],
      [
        'Remont *stanął*, bo fachowiec czeka na płytki od maja.',
        'Ремонт встал, потому что мастер с мая ждёт плитку.',
        'The work has stopped, the builder has been waiting for tiles since May.',
      ],
    ],
    [
      ['*stanąć* na nogi', 'встать на ноги', 'to get back on your feet'],
      ['*stanąć* w obronie', 'встать на защиту', 'to stand up for'],
      ['*stanąć* na czerwonym', 'остановиться на красный', 'to stop at a red light'],
    ],
    [
      '«Встать с постели» – wstać, а не stanąć. Stanąć – это остановиться или оказаться стоя где-то.',
      'Getting out of bed is wstać. Stanąć is to stop, or to take up a standing spot.',
    ]
  ),
  'schylić się': page(
    [
      'Zgiąć plecy tak, żeby być niżej.',
      'Согнуть спину и стать ниже.',
      'To bend your back and get lower.',
    ],
    [
      ['*schylić się* po klucz', 'нагнуться за ключом', 'to bend down for a key'],
      ['*schyl się* trochę', 'нагнись немного', 'bend down a little'],
      ['*schyliła się* pod gałęzią', 'она пригнулась под веткой', 'she ducked under a branch'],
      ['nie mogę *się schylać*', 'мне нельзя нагибаться', 'I’m not allowed to bend over'],
      ['*schylam się* po piłkę', 'я нагибаюсь за мячом', 'I’m bending down for the ball'],
    ],
    [
      [
        'Kiedy będziesz wysiadać z auta, *schyl się*, bo nad drzwiami jest gałąź.',
        'Когда будешь выходить из машины, нагнись: над дверью ветка.',
        'Duck when you get out of the car, there’s a branch over the door.',
      ],
      [
        'Szarlotka *schyliła się* do piekarnika akurat wtedy, gdy zadzwonił domofon.',
        'Шарлотка нагнулась к духовке как раз тогда, когда зазвонил домофон.',
        'Szarlotka bent down to the oven just as the entry phone rang.',
      ],
      [
        '*Schylali się* po kasztany, aż kieszenie zrobiły się ciężkie.',
        'Они нагибались за каштанами, пока карманы не отяжелели.',
        'They kept bending down for conkers until their pockets grew heavy.',
      ],
    ],
    [
      ['*schylić się* po coś', 'нагнуться за чем-то', 'to bend down for something'],
      ['*schylić* głowę', 'наклонить голову', 'to bow your head'],
    ]
  ),
  'odwrócić się': page(
    [
      'Obrócić ciało w drugą stronę.',
      'Повернуться в другую сторону: назад или прочь.',
      'To turn your body the other way.',
    ],
    [
      ['*odwrócić się* do okna', 'повернуться к окну', 'to turn to the window'],
      ['*odwróć się* plecami', 'повернись спиной', 'turn your back'],
      ['*odwrócił się* na pięcie', 'он развернулся на каблуках', 'he turned on his heel'],
      ['wszyscy *się odwrócili*', 'все обернулись', 'everybody turned round'],
      ['kot *odwraca się* tyłem', 'кот поворачивается задом', 'the cat turns its back'],
    ],
    [
      [
        'Nie zapakuję prezentu, dopóki się nie *odwrócisz*.',
        'Не буду заворачивать подарок, пока ты не отвернёшься.',
        'I’m not wrapping the present until you turn round.',
      ],
      [
        'Karolina *odwróciła się* od mikrofonu i kichnęła na całe studio.',
        'Каролина отвернулась от микрофона и чихнула на всю студию.',
        'Karolina turned away from the mike and sneezed across the whole studio.',
      ],
      [
        'Kiedy firma wpadła w kłopoty, *odwrócili się* od niej wszyscy.',
        'Когда у фирмы начались проблемы, от неё все отвернулись.',
        'When the company got into trouble, everyone turned away from it.',
      ],
    ],
    [
      ['*odwrócić się* od kogoś', 'отвернуться от кого-то', 'to turn your back on somebody'],
      ['*odwrócić* uwagę', 'отвлечь внимание', 'to distract attention'],
      ['karta się *odwróciła*', 'удача повернулась другим боком', 'the tables have turned'],
    ]
  ),
  'zbliżyć się': page(
    [
      'Znaleźć się bliżej czegoś: w przestrzeni, w czasie albo w przyjaźni.',
      'Оказаться ближе: в пространстве, во времени или в отношениях.',
      'To come nearer in space, in time or as friends.',
    ],
    [
      ['*zbliżyć się* do brzegu', 'приблизиться к берегу', 'to get close to the shore'],
      ['*zbliża się* zima', 'приближается зима', 'winter is coming'],
      ['nie *zbliżaj się* do krawędzi', 'не подходи близко к краю', 'stay away from the edge'],
      ['*zbliżyli się* do siebie', 'они сблизились', 'they grew close'],
      ['*zbliżamy się* do Krakowa', 'подъезжаем к Кракову', 'we’re approaching Kraków'],
    ],
    [
      [
        'Termin oddania projektu *zbliża się*, a my dopiero wybieramy kolor okładki.',
        'Срок сдачи проекта приближается, а мы только выбираем цвет обложки.',
        'The project deadline is closing in and we’re still choosing the cover colour.',
      ],
      [
        'Proszę nie *zbliżać się* do ekranu, bo czujnik zacznie piszczeć.',
        'Пожалуйста, не подходите к экрану, а то датчик запищит.',
        'Please don’t go near the screen or the sensor will beep.',
      ],
      [
        'Podczas remontu bardzo się do siebie *zbliżyli*, głównie dlatego, że mieli jeden pokój.',
        'Во время ремонта они очень сблизились, в основном потому, что комната у них была одна.',
        'They grew very close while doing up the flat, mainly because they had only one room.',
      ],
    ],
    [
      ['*zbliżać się* do końca', 'подходить к концу', 'to be drawing to a close'],
      ['*zbliżyć* telefon do terminala', 'поднести телефон к терминалу', 'to tap your phone'],
      ['*zbliżać* się wielkimi krokami', 'быть не за горами', 'to be just round the corner'],
    ],
    [
      'Приблизиться к чему-то – zbliżyć się do и родительный: do brzegu, do granicy.',
      'Approaching takes do with the genitive: zbliżyć się do brzegu, do granicy.',
    ]
  ),
  pędzić: page(
    [
      'Iść, biec albo jechać bardzo szybko, bo jest mało czasu.',
      'Очень быстро идти, бежать или ехать.',
      'To walk, run or drive very fast.',
    ],
    [
      ['*pędzić* do pracy', 'мчаться на работу', 'to rush to work'],
      ['samochód *pędzi*', 'машина несётся', 'the car is speeding'],
      ['*popędziliśmy* na dworzec', 'мы помчались на вокзал', 'we dashed to the station'],
      ['czas *pędzi*', 'время летит', 'time races by'],
      ['*pędzę*, pa', 'всё, побежала', 'must dash, bye'],
    ],
    [
      [
        'Muszę *pędzić*, bo zaraz odjeżdża ostatni autobus.',
        'Мне нужно бежать: сейчас уйдёт последний автобус.',
        'I must run, the last bus is about to leave.',
      ],
      [
        'Pan Rudek nigdy nie *pędzi*, chyba że słychać wózek z lodami.',
        'Рудек никогда не спешит, разве что услышит тележку с мороженым.',
        'Rudek never rushes, unless he hears the ice cream cart.',
      ],
      [
        'Po tej drodze kierowcy *pędzą* jak na wyścigach.',
        'По этой дороге водители несутся как на гонках.',
        'Drivers tear along this road as if it were a race.',
      ],
    ],
    [
      ['*pędzić* na złamanie karku', 'мчаться сломя голову', 'to go at breakneck speed'],
      ['*pędzić* jak szalony', 'нестись как угорелый', 'to race like mad'],
    ]
  ),
  'potknąć się': page(
    [
      'Zahaczyć o coś nogą i stracić równowagę.',
      'Зацепиться ногой и чуть не упасть.',
      'To catch your foot on something and lose your balance.',
    ],
    [
      ['*potknąć się* o próg', 'споткнуться о порог', 'to trip over the doorstep'],
      ['*potknąłem się* na schodach', 'я споткнулся на лестнице', 'I tripped on the stairs'],
      ['nie *potknij się*', 'не споткнись', 'don’t trip'],
      ['*potyka się* co chwilę', 'постоянно спотыкается', 'keeps tripping'],
      ['każdy czasem *się potknie*', 'каждый иногда ошибается', 'everybody slips up sometimes'],
    ],
    [
      [
        'Ktoś zostawił walizkę w przejściu i wszyscy *się o nią potykają*.',
        'Кто-то оставил чемодан в проходе, и все о него спотыкаются.',
        'Someone has left a suitcase in the aisle and everybody keeps tripping over it.',
      ],
      [
        'Wchodził na scenę dostojnie, aż *się potknął* o własną pelerynę.',
        'Он торжественно выходил на сцену, пока не споткнулся о собственный плащ.',
        'He made a stately entrance, right up to tripping over his own cape.',
      ],
      [
        '*Potknęła się* na ostatnim zdaniu, ale nikt nie zauważył.',
        'Она запнулась на последней фразе, но никто не заметил.',
        'She stumbled over the last sentence, but nobody noticed.',
      ],
    ],
    [
      ['*potknąć się* o kamień', 'споткнуться о камень', 'to trip over a stone'],
      ['*potknąć się* na egzaminie', 'оступиться на экзамене', 'to slip up in an exam'],
    ]
  ),
  wpaść: page(
    [
      'Odwiedzić kogoś na krótko albo niechcący znaleźć się w czymś.',
      'Заглянуть ненадолго или нечаянно оказаться внутри чего-то.',
      'To visit briefly, or to end up inside something by accident.',
    ],
    [
      ['*wpaść* na herbatę', 'заскочить на чай', 'to pop round for tea'],
      ['piłka *wpadła* do rzeki', 'мяч упал в реку', 'the ball went into the river'],
      ['*wpadam* po klucze', 'забегаю за ключами', 'I’m popping in for the keys'],
      ['*wpadłem* na pomysł', 'мне пришла в голову идея', 'I had an idea'],
      ['*wpadniemy* w sobotę', 'заскочим в субботу', 'we’ll drop by on Saturday'],
    ],
    [
      [
        '*Wpadnij* po pracy, mamy za dużo zupy.',
        'Заходи после работы, у нас слишком много супа.',
        'Drop by after work, we’ve made too much soup.',
      ],
      [
        'Dziecko *wpadło* w kałużę po kolana i jest tym zachwycone.',
        'Ребёнок по колено ухнул в лужу и в полном восторге.',
        'The child has plunged knee-deep into a puddle and is delighted.',
      ],
      [
        'Samochód *wpadł* na słup, więc przez godzinę nie było prądu.',
        'Машина врезалась в столб, и целый час не было света.',
        'A car ran into a pole, so there was no power for an hour.',
      ],
    ],
    [
      ['*wpaść* w poślizg', 'попасть в занос', 'to go into a skid'],
      ['*wpaść* pod samochód', 'попасть под машину', 'to get run over'],
      ['*wpaść* w panikę', 'впасть в панику', 'to panic'],
    ],
    [
      'Предлог меняет смысл: wpaść do kogoś – заскочить в гости, wpaść na kogoś – случайно встретить или налететь, wpaść w panikę – впасть в панику.',
      'The preposition matters: wpaść do kogoś is to drop in on somebody, wpaść na kogoś to bump into them, wpaść w panikę to panic.',
    ]
  ),
};
