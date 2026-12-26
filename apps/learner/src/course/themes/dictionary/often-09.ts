import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  boleć: page(
    [
      'Czujesz w jakimś miejscu coś bardzo nieprzyjemnego.',
      'Когда где-то в теле неприятно и хочется, чтобы перестало. Болит орган, а не человек.',
      'When some part of you feels sore. The body part is the subject, not you.',
    ],
    [
      ['*boli* mnie głowa', 'у меня болит голова', 'I’ve got a headache'],
      ['czy to *boli*?', 'это больно?', 'does it hurt?'],
      ['nogi mnie *bolą*', 'у меня болят ноги', 'my legs ache'],
      ['brzuch mnie *bolał* od śmiechu', 'от смеха болел живот', 'my sides ached from laughing'],
      [
        'gardło już mnie nie *bolało*',
        'горло у меня уже не болело',
        'my throat had stopped hurting',
      ],
    ],
    [
      [
        'Gdzie pana *boli* i od kiedy?',
        'Где у вас болит и с какого времени?',
        'Where does it hurt, and since when?',
      ],
      [
        'Po pierwszym dniu na nartach *bolało* mnie wszystko oprócz uszu.',
        'После первого дня на лыжах у меня болело всё, кроме ушей.',
        'After the first day of skiing everything hurt except my ears.',
      ],
      [
        'Jeśli ząb dalej będzie *bolał*, proszę przyjść w piątek.',
        'Если зуб не перестанет болеть, приходите в пятницу.',
        'If the tooth keeps hurting, please come on Friday.',
      ],
    ],
    [
      ['*boli* mnie gardło', 'у меня болит горло', 'I’ve got a sore throat'],
      ['aż *boli*', 'аж больно', 'so much that it hurts'],
    ],
    [
      'По-русски «у меня болит», а по-польски boli mnie: mnie boli głowa, не u mnie. А «болеть» гриппом – это chorować.',
      'Poles say boli mnie głowa, with mnie as an object. To be ill is chorować, not boleć.',
    ]
  ),
  los: page(
    [
      'To, co ci się w życiu przydarza. Także kartka z numerem, dzięki której można coś wygrać.',
      'Судьба: то, что с тобой случается. А ещё билет лотереи.',
      'What happens to you in life. It is also a lottery ticket.',
    ],
    [
      ['ironia *losu*', 'ирония судьбы', 'the irony of fate'],
      ['zostawić na pastwę *losu*', 'бросить на произвол судьбы', 'to leave to the mercy of fate'],
      [
        'interesować się czyimś *losem*',
        'интересоваться чьей-то судьбой',
        'to care what becomes of somebody',
      ],
      ['kupić dwa *losy*', 'купить два лотерейных билета', 'to buy two lottery tickets'],
      ['dziękować *losowi*', 'благодарить судьбу', 'to thank one’s lucky stars'],
    ],
    [
      [
        'Ciągniemy *losy*, kto dzisiaj zmywa po kolacji.',
        'Тянем жребий, кто сегодня моет посуду после ужина.',
        'We’re drawing lots for who washes up after supper.',
      ],
      [
        '*Los* bywa złośliwy: deszcz zaczął padać zaraz po umyciu okien.',
        'Судьба бывает вредной: дождь пошёл сразу после мытья окон.',
        'Fate can be mean: the rain started right after the windows had been washed.',
      ],
      [
        'Autor opisuje *losy* jednej rodziny przez trzy pokolenia.',
        'Автор описывает судьбу одной семьи на протяжении трёх поколений.',
        'The author follows the fortunes of one family over three generations.',
      ],
    ],
    [
      ['kusić *los*', 'искушать судьбу', 'to tempt fate'],
      ['zrządzeniem *losu*', 'волею судьбы', 'by a twist of fate'],
    ]
  ),
  pole: page(
    [
      'Duży kawałek ziemi, na którym coś rośnie. Także miejsce w formularzu, gdzie się wpisuje.',
      'Поле, где что-то растёт. А ещё графа в бланке и клетка на доске.',
      'A large piece of farmland. Also a box on a form or a square on a board.',
    ],
    [
      ['pracować w *polu*', 'работать в поле', 'to work in the fields'],
      ['wypełnić wymagane *pola*', 'заполнить обязательные поля', 'to fill in the required fields'],
      ['*pole* namiotowe', 'кемпинг, место для палаток', 'a campsite'],
      [
        'koń stoi na czarnym *polu*',
        'конь стоит на чёрном поле',
        'the knight is on a black square',
      ],
      ['wśród *pól* i łąk', 'среди полей и лугов', 'among fields and meadows'],
    ],
    [
      [
        'Nocujemy na *polu* namiotowym nad samym jeziorem.',
        'Мы ночуем в кемпинге у самого озера.',
        'We’re staying at a campsite right by the lake.',
      ],
      [
        'Proszę zaznaczyć *pole* „wyrażam zgodę” i kliknąć „dalej”.',
        'Отметьте, пожалуйста, графу «я согласен» и нажмите «далее».',
        'Please tick the “I agree” box and click “next”.',
      ],
      [
        'Na *polu* za wsią co rano spacerują dwa bociany.',
        'По полю за деревней каждое утро гуляют два аиста.',
        'Two storks stroll about the field beyond the village every morning.',
      ],
    ],
    [
      ['*pole* widzenia', 'поле зрения', 'field of vision'],
      ['mieć *pole* do popisu', 'есть где развернуться', 'to have room to show what you can do'],
    ],
    [
      'В Кракове na polu значит просто «на улице», «во дворе»: na polu zimno – это «на улице холодно».',
      'In Kraków na polu simply means “outside”: na polu zimno is “it’s cold outside”.',
    ]
  ),
  służyć: page(
    [
      'Być do czegoś potrzebnym i używanym. Gdy coś komuś służy, dobrze na niego działa.',
      'Для чего-то предназначаться или быть кому-то полезным.',
      'To be used for something. Also to do somebody good.',
    ],
    [
      ['to *służy* do krojenia', 'это нужно для нарезки', 'this is used for cutting'],
      ['morskie powietrze mi *służy*', 'морской воздух идёт мне на пользу', 'sea air does me good'],
      ['czym mogę *służyć*?', 'чем могу помочь?', 'how may I help you?'],
      ['*służył* w wojsku', 'он служил в армии', 'he served in the army'],
      [
        'te buty długo mi *służyły*',
        'эти ботинки долго мне служили',
        'these boots served me well for a long time',
      ],
    ],
    [
      [
        'Dziadek opowiadał, jak *służył* w marynarce i pierwszy raz zobaczył morze.',
        'Дедушка рассказывал, как служил на флоте и впервые увидел море.',
        'Grandad used to tell how he served in the navy and saw the sea for the first time.',
      ],
      [
        'Do czego *służy* ta śrubka, która została po złożeniu szafy?',
        'Для чего нужен этот винтик, который остался после сборки шкафа?',
        'What is this screw for, the one left over after assembling the wardrobe?',
      ],
      [
        'Urlop ci *służy*, wyglądasz o pięć lat młodziej.',
        'Отпуск тебе на пользу: выглядишь лет на пять моложе.',
        'The holiday is doing you good, you look five years younger.',
      ],
    ],
    [
      ['*służyć* radą', 'помочь советом', 'to offer advice'],
      ['*służyć* do czegoś', 'служить для чего-то', 'to be used for something'],
    ]
  ),
  wyjście: page(
    [
      'Drzwi, którymi się wychodzi. Także sposób na poradzenie sobie z kłopotem.',
      'Дверь, через которую выходят. А ещё способ выбраться из трудного положения.',
      'The door you leave by. Also a way of getting out of a difficulty.',
    ],
    [
      ['*wyjście* ewakuacyjne', 'запасной выход', 'an emergency exit'],
      ['nie mam *wyjścia*', 'у меня нет выбора', 'I have no choice'],
      ['czekam przy *wyjściu*', 'жду у выхода', 'I’m waiting by the exit'],
      ['przed *wyjściem* z domu', 'перед выходом из дома', 'before leaving the house'],
      [
        'z parkingu są dwa *wyjścia*',
        'из паркинга два выхода',
        'there are two ways out of the car park',
      ],
    ],
    [
      [
        'Proszę nie zastawiać *wyjścia* rowerami.',
        'Пожалуйста, не загораживайте выход велосипедами.',
        'Please don’t block the exit with bikes.',
      ],
      [
        'Jest tylko jedno *wyjście* z tej sytuacji: powiedzieć prawdę i przynieść ciasto.',
        'Из этого положения есть только один выход: сказать правду и принести пирог.',
        'There’s only one way out of this: tell the truth and bring a cake.',
      ],
      [
        'Przed *wyjściem* Teodor sprawdza kuchenkę, okna i jeszcze raz kuchenkę.',
        'Перед выходом Теодор проверяет плиту, окна и ещё раз плиту.',
        'Before going out Teodor checks the cooker, the windows and the cooker again.',
      ],
    ],
    [
      ['sytuacja bez *wyjścia*', 'безвыходное положение', 'a no-win situation'],
      ['punkt *wyjścia*', 'отправная точка', 'the starting point'],
    ],
    [
      '«У меня нет выхода» – nie mam wyjścia. А «выходной» – это dzień wolny.',
      'Nie mam wyjścia means “I have no choice”. A day off is dzień wolny.',
    ]
  ),
  niezły: page(
    [
      'Całkiem dobry, lepszy, niż się można było spodziewać.',
      'Вполне хороший, даже лучше, чем ждали. Бывает и в смысле «ну и ну».',
      'Quite good, better than expected. It can also mean “quite a”.',
    ],
    [
      ['*niezły* wynik', 'неплохой результат', 'a pretty good score'],
      ['*niezła* pensja', 'неплохая зарплата', 'a decent salary'],
      ['*niezłe* ziółko', 'тот ещё фрукт', 'quite a handful'],
      ['narobić *niezłego* bałaganu', 'устроить знатный бардак', 'to make quite a mess'],
      ['w *niezłym* stanie', 'в неплохом состоянии', 'in fairly good condition'],
    ],
    [
      [
        'Sprzedam rower w *niezłym* stanie, dzwonek działa co drugi raz.',
        'Продам велосипед в неплохом состоянии, звонок работает через раз.',
        'For sale: bike in fairly good condition, the bell works every other time.',
      ],
      [
        '*Niezły* jesteś, naprawdę sam to zmontowałeś?',
        'Ну ты даёшь, неужели это всё твоих рук дело?',
        'Not bad at all, did you really put this together yourself?',
      ],
      [
        'Dzejson ma *niezły* głos, ale śpiewa tylko przy suszarce.',
        'У Джейсона неплохой голос, но поёт он только под шум фена.',
        'Dzejson has quite a good voice, but he only sings over the hairdryer.',
      ],
    ],
    [
      ['*niezła* historia', 'вот это история', 'quite a story'],
      ['całkiem *niezły*', 'очень даже неплохой', 'really not bad'],
    ]
  ),
  mistrz: page(
    [
      'Ktoś, kto coś robi lepiej niż inni, albo kto wygrał zawody.',
      'Тот, кто делает что-то лучше всех, или победитель соревнований.',
      'Somebody who does something better than others, or who has won a championship.',
    ],
    [
      ['*mistrz* świata', 'чемпион мира', 'a world champion'],
      ['uczyć się od *mistrza*', 'учиться у мастера', 'to learn from a master'],
      ['kibicować *mistrzom*', 'болеть за чемпионов', 'to cheer the champions'],
      ['*mistrzowie* kuchni', 'мастера кулинарии', 'master chefs'],
      ['jest *mistrzem* wymówek', 'он мастер отговорок', 'he’s a master of excuses'],
    ],
    [
      [
        'W finale *mistrz* Polski przegrał z drużyną z małego miasta.',
        'В финале чемпион Польши проиграл команде из маленького городка.',
        'In the final the Polish champions lost to a small-town team.',
      ],
      [
        'Pan Rudek jest *mistrzem* drzemki: zasypia, zanim czajnik się zagotuje.',
        'Рудек – мастер вздремнуть: засыпает раньше, чем закипит чайник.',
        'Rudek is a champion napper: he’s asleep before the kettle boils.',
      ],
      [
        'Stary *mistrz* pokazał uczniom, jak trzymać pędzel.',
        'Старый мастер показал ученикам, как держать кисть.',
        'The old master showed his pupils how to hold the brush.',
      ],
    ],
    [
      ['*mistrz* olimpijski', 'олимпийский чемпион', 'an Olympic champion'],
      ['*mistrz* w swoim fachu', 'мастер своего дела', 'a master of one’s trade'],
    ],
    [
      'Мастер, который чинит кран, – это fachowiec или hydraulik; mistrz – это виртуоз или чемпион.',
      'The man who comes to fix the tap is a fachowiec; mistrz is a virtuoso or a champion.',
    ]
  ),
  postać: page(
    [
      'Człowiek albo zwierzę z książki czy filmu. Także czyjaś sylwetka albo forma czegoś.',
      'Персонаж книги или фильма, а также чей-то силуэт или вид, форма.',
      'A character in a story. Also somebody’s outline, or the form something takes.',
    ],
    [
      ['ciemna *postać* we mgle', 'тёмная фигура в тумане', 'a dark figure in the fog'],
      ['lek w *postaci* syropu', 'лекарство в виде сиропа', 'medicine in the form of syrup'],
      ['*postacie* z bajek', 'сказочные персонажи', 'fairy-tale characters'],
      [
        'kubek z *postacią* z bajki',
        'кружка с героем мультика',
        'a mug with a cartoon character on it',
      ],
      ['znana *postać* w mieście', 'известная в городе личность', 'a well-known figure in town'],
    ],
    [
      [
        'We mgle zobaczyłam wysoką *postać*, a to był tylko słup w kurtce.',
        'В тумане я увидела высокую фигуру, а это был всего лишь столб в куртке.',
        'I saw a tall figure in the fog, but it was only a post wearing a jacket.',
      ],
      [
        'Zwrot dostanie pan w *postaci* bonu na zakupy.',
        'Деньги вам вернут в виде купона на покупки.',
        'You’ll get the refund in the form of a shopping voucher.',
      ],
      [
        'Na bal każdy ma się przebrać za *postać* z książki.',
        'На бал все должны нарядиться персонажами из книг.',
        'Everybody is to come to the ball dressed as a character from a book.',
      ],
    ],
    [
      ['w *postaci*', 'в виде', 'in the form of'],
      ['*postać* historyczna', 'историческая личность', 'a historical figure'],
    ],
    [
      '«Персонаж» по-польски postać, женского рода: ta postać, даже если это мужчина или дракон.',
      'Postać is feminine even when the character is a man: ta postać.',
    ]
  ),
  wiara: page(
    [
      'Pewność, że coś jest prawdą albo że ktoś da radę. Także religia.',
      'Уверенность, что что-то правда или что кто-то справится. А ещё религия.',
      'Being sure that something is true or that somebody will manage. Also religion.',
    ],
    [
      ['*wiara* w siebie', 'вера в себя', 'self-belief'],
      ['to nie do *wiary*', 'невероятно', 'that’s unbelievable'],
      ['dać *wiarę* plotkom', 'поверить сплетням', 'to believe the gossip'],
      ['w dobrej *wierze*', 'из лучших побуждений', 'in good faith'],
      ['ludzie różnych *wiar*', 'люди разных вероисповеданий', 'people of different faiths'],
    ],
    [
      [
        'Po trzech udanych sernikach wróciła mi *wiara* w piekarnik.',
        'После трёх удачных чизкейков ко мне вернулась вера в духовку.',
        'Three good cheesecakes later my faith in the oven is back.',
      ],
      [
        'Sprzedałem ten telefon w dobrej *wierze*, wtedy jeszcze działał.',
        'Телефон я продавал без задней мысли: тогда он ещё работал.',
        'I sold that phone in good faith, it still worked back then.',
      ],
      [
        'Nie trać *wiary*, autobus w końcu przyjedzie.',
        'Не теряй веры, автобус когда-нибудь приедет.',
        'Don’t lose faith, the bus will come in the end.',
      ],
    ],
    [
      ['stracić *wiarę* w coś', 'разувериться в чём-то', 'to lose faith in something'],
      ['nie do *wiary*', 'уму непостижимо', 'beyond belief'],
    ],
    [
      'Не путай wierze и wierzę: w dobrej wierze – падеж слова wiara, а wierzę – «я верю».',
      'Mind the ending: wierze is a case of wiara (w dobrej wierze), while wierzę means “I believe”.',
    ]
  ),
  drzewo: page(
    [
      'Wysoka roślina z pniem, gałęziami i liśćmi.',
      'Высокое растение со стволом, ветками и листьями.',
      'A tall plant with a trunk, branches and leaves.',
    ],
    [
      ['posadzić *drzewo*', 'посадить дерево', 'to plant a tree'],
      ['wspinać się na *drzewa*', 'лазить по деревьям', 'to climb trees'],
      [
        'liście spadają z *drzew*',
        'листья падают с деревьев',
        'the leaves are falling off the trees',
      ],
      ['ptak na *drzewie*', 'птица на дереве', 'a bird in a tree'],
      ['rozmawiać z *drzewami*', 'разговаривать с деревьями', 'to talk to trees'],
    ],
    [
      [
        'Wiosną *drzewa* przed blokiem kwitną i cała klatka kicha.',
        'Весной деревья перед домом цветут, и весь подъезд чихает.',
        'In spring the trees outside the block blossom and the whole stairwell sneezes.',
      ],
      [
        'Wichura złamała stare *drzewo* przy przystanku.',
        'Буря сломала старое дерево у остановки.',
        'The gale broke the old tree by the bus stop.',
      ],
      [
        'Zostawiłem rower pod *drzewem* i wróciłem po niego z liśćmi w koszyku.',
        'Я оставил велосипед под деревом, а забрал уже с листьями в корзинке.',
        'I left my bike under a tree and came back to a basket full of leaves.',
      ],
    ],
    [
      ['*drzewo* owocowe', 'фруктовое дерево', 'a fruit tree'],
      ['*drzewo* genealogiczne', 'генеалогическое древо', 'a family tree'],
    ],
    [
      'Дерево как материал – drewno: stół z drewna, не z drzewa. Drzewo растёт.',
      'A tree is drzewo, wood as a material is drewno.',
    ]
  ),
  szybki: page(
    [
      'Taki, który trwa krótko albo porusza się z dużą prędkością.',
      'Тот, что двигается с большой скоростью или занимает мало времени.',
      'Moving at high speed or taking very little time.',
    ],
    [
      ['*szybki* internet', 'быстрый интернет', 'fast internet'],
      ['*szybka* decyzja', 'скорое решение', 'a quick decision'],
      ['w *szybkim* tempie', 'в быстром темпе', 'at a fast pace'],
      ['*szybszy* sposób', 'способ побыстрее', 'a quicker way'],
      ['*szybcy* biegacze', 'быстрые бегуны', 'fast runners'],
    ],
    [
      [
        'Umówmy się na *szybką* kawę przed pracą.',
        'Давай по-быстрому выпьем кофе перед работой.',
        'Let’s meet for a quick coffee before work.',
      ],
      [
        'Winda jest *szybka*, ale tylko w dół.',
        'Лифт быстрый, но только вниз.',
        'The lift is fast, but only on the way down.',
      ],
      [
        'Życzę *szybkiego* powrotu do zdrowia.',
        'Желаю скорейшего выздоровления.',
        'I wish you a speedy recovery.',
      ],
    ],
    [
      ['*szybka* kolej', 'скоростная железная дорога', 'a high-speed railway'],
      ['bar *szybkiej* obsługi', 'закусочная быстрого питания', 'a fast-food place'],
    ],
    [
      'Szybka – это ещё и оконное стёклышко или экран телефона: pęknięta szybka – треснувшее стекло.',
      'Szybka is also a small pane of glass: pęknięta szybka is a cracked screen.',
    ]
  ),
  internet: page(
    [
      'Sieć, przez którą komputery i telefony łączą się z całym światem.',
      'Сеть, через которую телефоны и компьютеры связаны со всем миром.',
      'The network that connects phones and computers to the whole world.',
    ],
    [
      ['szukać w *internecie*', 'искать в интернете', 'to search online'],
      ['nie ma *internetu*', 'нет интернета', 'the internet is down'],
      ['kupić przez *internet*', 'купить через интернет', 'to buy online'],
      [
        'zapłacić za dostęp do *internetu*',
        'заплатить за доступ в интернет',
        'to pay for internet access',
      ],
      [
        'cieszyć się szybkim *internetem*',
        'радоваться быстрому интернету',
        'to enjoy fast internet',
      ],
    ],
    [
      [
        'Zapłaciłam rachunek przez *internet* w trzy minuty.',
        'Я оплатила счёт через интернет за три минуты.',
        'I paid the bill online in three minutes.',
      ],
      [
        'Kiedy pada *internet*, pan Rudek zyskuje ciszę, a sąsiedzi tracą humor.',
        'Когда падает интернет, Рудек наслаждается тишиной, а у соседей портится настроение.',
        'When the internet goes down, Rudek enjoys the quiet and the neighbours’ mood sinks.',
      ],
      [
        'Profesor wpisał w *internecie* „gdzie są moje okulary” i czeka.',
        'Профессор вбил в интернете «где мои очки» и ждёт.',
        'The professor typed “where are my glasses” into the internet and is waiting.',
      ],
    ],
    [
      ['szybki *internet*', 'быстрый интернет', 'fast internet'],
      ['przez *internet*', 'через интернет, онлайн', 'online'],
    ],
    [
      '«В интернете» – w internecie, а купить или заплатить «онлайн» – przez internet.',
      '“On the internet” is w internecie, to buy something online is przez internet.',
    ]
  ),
  park: page(
    [
      'Duży ogród w mieście, gdzie każdy może spacerować i siedzieć.',
      'Большой сад в городе, где все могут гулять и сидеть на скамейках.',
      'A large garden in a town where anyone can walk and sit.',
    ],
    [
      ['ławka w *parku*', 'скамейка в парке', 'a park bench'],
      ['iść przez *park*', 'идти через парк', 'to walk through the park'],
      ['alejki w *parku*', 'аллеи в парке', 'paths in the park'],
      ['miasto pełne *parków*', 'город, где много парков', 'a city full of parks'],
      ['za *parkiem* skręć w lewo', 'за парком поверни налево', 'turn left past the park'],
    ],
    [
      [
        'W niedzielę cały *park* należy do psów i ich zmęczonych ludzi.',
        'По воскресеньям весь парк принадлежит собакам и их усталым людям.',
        'On Sundays the whole park belongs to the dogs and their tired people.',
      ],
      [
        'Przystanek jest zaraz przy wejściu do *parku*.',
        'Остановка прямо у входа в парк.',
        'The bus stop is right by the park entrance.',
      ],
      [
        'Teodor zna wszystkie *parki* w mieście i każdej ławce dał ocenę.',
        'Теодор знает все парки в городе и каждой скамейке поставил оценку.',
        'Teodor knows every park in town and has given each bench a mark.',
      ],
    ],
    [
      ['*park* narodowy', 'национальный парк', 'a national park'],
      ['*park* rozrywki', 'парк развлечений', 'an amusement park'],
    ]
  ),
  jednostka: page(
    [
      'To, czym coś się mierzy. Także jeden człowiek albo jeden oddział jakiejś całości.',
      'То, чем измеряют. А ещё отдельный человек или подразделение организации.',
      'What you measure things in. Also one person, or one division of a larger body.',
    ],
    [
      ['*jednostka* miary', 'единица измерения', 'a unit of measurement'],
      ['*jednostka* straży pożarnej', 'пожарная часть', 'a fire brigade unit'],
      ['cena za *jednostkę*', 'цена за единицу', 'the unit price'],
      ['prawa *jednostki*', 'права личности', 'the rights of the individual'],
      ['służyć w *jednostce*', 'служить в части', 'to serve in a unit'],
      ['przeliczać *jednostki*', 'переводить единицы', 'to convert units'],
    ],
    [
      [
        'Na etykiecie pod ceną jest jeszcze cena za *jednostkę*, na przykład za kilogram.',
        'На ценнике под ценой указана ещё цена за единицу, например за килограмм.',
        'Under the price on the label there is also the unit price, per kilogram for instance.',
      ],
      [
        'Na miejsce pojechały trzy *jednostki* straży pożarnej.',
        'На место выехали три пожарных расчёта.',
        'Three fire brigade units were sent to the scene.',
      ],
      [
        'Profesor tłumaczył różne *jednostki* czasu przez dwie godziny, czyli 7200 sekund.',
        'Профессор два часа объяснял разные единицы времени, то есть 7200 секунд.',
        'The professor spent two hours, that is 7,200 seconds, explaining units of time.',
      ],
    ],
    [
      ['*jednostka* wojskowa', 'воинская часть', 'a military unit'],
      ['*jednostka* organizacyjna', 'структурное подразделение', 'an organisational unit'],
    ]
  ),
  obecny: page(
    [
      'Taki, który jest teraz albo jest tu, na miejscu.',
      'Тот, что есть сейчас, или тот, кто находится здесь.',
      'Existing now, or being here in the room.',
    ],
    [
      ['*obecny* adres', 'нынешний адрес', 'your current address'],
      ['w *obecnej* chwili', 'в настоящий момент', 'at the present moment'],
      ['*obecni* na sali', 'присутствующие в зале', 'those present in the room'],
      ['w *obecnych* czasach', 'в наше время', 'these days'],
      ['czy wszyscy są *obecni*?', 'все на месте?', 'is everybody here?'],
    ],
    [
      [
        'W *obecnej* sytuacji lepiej nie pytać szefa o podwyżkę.',
        'В нынешней ситуации лучше не спрашивать начальника о прибавке.',
        'As things stand, better not ask the boss for a rise.',
      ],
      [
        'Proszę podać *obecne* miejsce pracy.',
        'Укажите, пожалуйста, нынешнее место работы.',
        'Please give your current place of work.',
      ],
      [
        'Na wykładzie byłem *obecny*, ale głównie ciałem.',
        'На лекции я присутствовал, но в основном телом.',
        'I was present at the lecture, though mainly in body.',
      ],
    ],
    [
      ['*obecny* stan rzeczy', 'нынешнее положение дел', 'the present state of things'],
      [
        'być *obecnym* przy czymś',
        'присутствовать при чём-то',
        'to be there when something happens',
      ],
    ],
    [
      'Не путай с obcy – «чужой». На перекличке отвечают obecny, obecna или просто jestem.',
      'Don’t mix it up with obcy, “strange, foreign”. At a roll call Poles answer obecny, obecna or jestem.',
    ]
  ),
  powstać: page(
    [
      'Zacząć istnieć, zostać zbudowanym albo zrobionym.',
      'Начать существовать: кто-то это построил, создал или оно само появилось.',
      'To come into being: to be built, founded or made.',
    ],
    [
      ['*powstała* nowa firma', 'появилась новая фирма', 'a new company was set up'],
      ['jak *powstaje* film', 'как создаётся фильм', 'how a film is made'],
      ['tu *powstanie* basen', 'здесь построят бассейн', 'a swimming pool will be built here'],
      [
        'z tego *powstają* problemy',
        'из-за этого возникают проблемы',
        'this gives rise to problems',
      ],
      ['*powstawały* nowe osiedla', 'вырастали новые жилые районы', 'new estates were going up'],
    ],
    [
      [
        'Nasz chór *powstał* przypadkiem, na przystanku w czasie ulewy.',
        'Наш хор возник случайно, на остановке во время ливня.',
        'Our choir came about by chance, at a bus stop in a downpour.',
      ],
      [
        'Obok szkoły *powstaje* nowa przychodnia.',
        'Рядом со школой строится новая поликлиника.',
        'A new clinic is being built next to the school.',
      ],
      [
        'Jeśli nikt nie posprząta, w kuchni *powstanie* nowy gatunek.',
        'Если никто не уберёт, на кухне зародится новый биологический вид.',
        'If nobody cleans up, a new species will evolve in the kitchen.',
      ],
    ],
    [
      ['*powstać* z niczego', 'возникнуть из ничего', 'to come from nothing'],
      ['*powstać* z miejsc', 'встать с мест', 'to rise from one’s seats'],
    ],
    [
      '«Произошло, случилось» – не powstało, а stało się. Powstać значит начать существовать.',
      'For “happened” say stało się; powstać means to come into being.',
    ]
  ),
  straszny: page(
    [
      'Taki, że się boisz, albo po prostu bardzo zły czy bardzo duży.',
      'То, что пугает, а в разговоре – что угодно очень сильное или очень плохое.',
      'Something that frightens you, or in everyday talk anything very bad or very big.',
    ],
    [
      ['*straszna* historia', 'страшная история', 'a scary story'],
      ['*straszny* upał', 'жуткая жара', 'a terrible heat'],
      ['bez *strasznych* szczegółów', 'без жутких подробностей', 'without the gory details'],
      ['nic *strasznego*', 'ничего страшного', 'it’s no big deal'],
      ['jesteś *strasznym* śpiochem', 'ты ужасный соня', 'you’re a terrible sleepyhead'],
    ],
    [
      [
        'Nic *strasznego*, to tylko kawa, obrus się wypierze.',
        'Ничего страшного, это всего лишь кофе, скатерть отстирается.',
        'Never mind, it’s only coffee, the tablecloth will wash.',
      ],
      [
        'Na klatce był *straszny* hałas, bo ktoś wnosił pianino.',
        'В подъезде стоял страшный шум: кто-то заносил пианино.',
        'There was an awful din in the stairwell, somebody was carrying a piano in.',
      ],
      [
        'W domu pełnym nastolatków nie ma *straszniejszych* słów niż „internet nie działa”.',
        'В доме, где полно подростков, нет слов страшнее, чем «интернет не работает».',
        'In a house full of teenagers there are no scarier words than “the internet is down”.',
      ],
    ],
    [
      ['*straszna* szkoda', 'ужасно жаль', 'a great pity'],
      ['*straszny* bałagan', 'жуткий беспорядок', 'a dreadful mess'],
    ],
    [
      '«Мне страшно» – boję się: jestem straszny значило бы «я страшный». «Ничего страшного» в ответ на извинение – nic strasznego.',
      '“I’m scared” is boję się; jestem straszny would mean “I’m frightening”.',
    ]
  ),
  palec: page(
    [
      'Jedna z pięciu części dłoni albo stopy.',
      'Их по пять на каждой руке и на каждой ноге.',
      'One of the five on each hand or foot.',
    ],
    [
      ['skaleczyć się w *palec*', 'порезать палец', 'to cut your finger'],
      ['wskazać *palcem*', 'показать пальцем', 'to point with your finger'],
      ['stać na *palcach*', 'стоять на цыпочках', 'to stand on tiptoe'],
      ['nie ruszyć *palcem*', 'пальцем не пошевелить', 'not to lift a finger'],
      ['pięć *palców*', 'пять пальцев', 'five fingers'],
    ],
    [
      [
        'Uderzyłem się w mały *palec* u nogi i poznałem kilka nowych słów.',
        'Я ударился мизинцем на ноге и узнал несколько новых слов.',
        'I stubbed my little toe and discovered several new words.',
      ],
      [
        'Pierścionek nie chce zejść z *palca*.',
        'Кольцо не снимается с пальца.',
        'The ring won’t come off my finger.',
      ],
      [
        'Bociana chodzi po mieszkaniu na *palcach*, ale śpiewa na cały głos.',
        'Бочана ходит по квартире на цыпочках, зато поёт во весь голос.',
        'Bociana walks round the flat on tiptoe but sings at the top of her voice.',
      ],
    ],
    [
      ['mieć coś w małym *palcu*', 'знать как свои пять пальцев', 'to know something inside out'],
      ['*palce* lizać', 'пальчики оближешь', 'finger-licking good'],
    ],
    [
      'И на руке, и на ноге: palec u ręki, palec u nogi. Большой палец руки – kciuk.',
      'Palec covers toes too: palec u nogi. The thumb is kciuk.',
    ]
  ),
  wobec: page(
    [
      'Mówi, do kogo odnosi się twoje zachowanie albo czemu trzeba stawić czoło. Z dopełniaczem.',
      'Как ты ведёшь себя с кем-то, или перед чем оказываешься. С родительным падежом.',
      'Says who your behaviour is aimed at, or what you are faced with. It takes the genitive.',
    ],
    [
      ['uprzejmy *wobec* gości', 'вежливый с гостями', 'polite to guests'],
      [
        'wszyscy są równi *wobec* prawa',
        'перед законом все равны',
        'everyone is equal before the law',
      ],
      ['*wobec* tego idziemy pieszo', 'в таком случае идём пешком', 'in that case we’ll walk'],
      ['być w porządku *wobec* kogoś', 'поступать с кем-то честно', 'to do right by somebody'],
      ['bezradny *wobec* upału', 'бессильный перед жарой', 'helpless against the heat'],
    ],
    [
      [
        'Sąsiedzi są *wobec* nas bardzo życzliwi, od kiedy sprzedałem perkusję.',
        'Соседи к нам очень доброжелательны с тех пор, как я продал барабаны.',
        'The neighbours have been very kind to us since I sold the drum kit.',
      ],
      [
        '*Wobec* tego spotkajmy się w poniedziałek o dziesiątej.',
        'Тогда давайте встретимся в понедельник в десять.',
        'In that case let’s meet on Monday at ten.',
      ],
      [
        '*Wobec* kolejki przed cukiernią nawet Szarlotka była bezradna.',
        'Перед очередью у кондитерской даже Шарлотка оказалась бессильна.',
        'Faced with the queue outside the cake shop, even Szarlotka was helpless.',
      ],
    ],
    [
      ['*wobec* tego', 'в таком случае', 'in that case'],
      ['lojalny *wobec* kogoś', 'верный кому-то', 'loyal to somebody'],
    ],
    [
      '«Вежлив с кем-то» – uprzejmy wobec kogoś или dla kogoś, не z kimś.',
      'Polite to somebody is uprzejmy wobec or dla, not z.',
    ]
  ),
  dostęp: page(
    [
      'Możliwość wejścia gdzieś albo korzystania z czegoś.',
      'Возможность куда-то попасть или чем-то пользоваться.',
      'Being able to get into a place or to use something.',
    ],
    [
      ['*dostęp* do internetu', 'доступ в интернет', 'internet access'],
      ['brak *dostępu*', 'нет доступа', 'access denied'],
      ['płacić za *dostęp*', 'платить за доступ', 'to pay for access'],
      [
        'dzięki *dostępowi* do danych',
        'благодаря доступу к данным',
        'thanks to access to the data',
      ],
      [
        'mieszkanie z *dostępem* do ogrodu',
        'квартира с выходом в сад',
        'a flat with access to the garden',
      ],
    ],
    [
      [
        'Przez remont nie ma *dostępu* do piwnicy, a tam są wszystkie narty.',
        'Из-за ремонта в подвал не попасть, а там все лыжи.',
        'The building work has cut off the cellar, and all the skis are down there.',
      ],
      [
        'Tylko kierowniczka ma *dostęp* do tych dokumentów.',
        'Доступ к этим документам есть только у начальницы.',
        'Only the manager has access to these documents.',
      ],
      [
        'Rodzice poprosili o *dostęp* do moich zdjęć, więc przygotowałam osobny album.',
        'Родители попросили доступ к моим фотографиям, и я подготовила отдельный альбом.',
        'My parents asked for access to my photos, so I prepared a separate album.',
      ],
    ],
    [
      ['mieć *dostęp* do czegoś', 'иметь доступ к чему-то', 'to have access to something'],
      ['łatwy *dostęp*', 'свободный доступ', 'easy access'],
    ],
    [
      'Доступ к чему-то – dostęp do и родительный: do konta. Предлог k тут не нужен.',
      'Access to something is dostęp do with the genitive.',
    ]
  ),
  partia: page(
    [
      'Jedna rozgrywka, organizacja polityczna albo część towaru zrobiona naraz.',
      'Одна сыгранная игра, политическая партия или часть товара, выпущенная за раз.',
      'One round of a game, a political organisation, or a batch of goods.',
    ],
    [
      ['*partia* szachów', 'партия в шахматы', 'a game of chess'],
      ['członek *partii*', 'член партии', 'a party member'],
      ['nowa *partia* towaru', 'новая партия товара', 'a new batch of goods'],
      ['zaśpiewać swoją *partię*', 'спеть свою партию', 'to sing your part'],
      ['piec w trzech *partiach*', 'печь в три захода', 'to bake in three batches'],
    ],
    [
      [
        'W programie informacyjnym przedstawiciele dwóch *partii* mówili o podatkach.',
        'В новостях представители двух партий говорили о налогах.',
        'On the news, representatives of two parties talked about taxes.',
      ],
      [
        'Bociana ćwiczy główną *partię*, więc cała kamienica zna ją już na pamięć.',
        'Бочана разучивает главную партию, так что весь дом уже знает её наизусть.',
        'Bociana is rehearsing the lead part, so the whole building already knows it by heart.',
      ],
      [
        'Pierwsza *partia* ciastek zniknęła, zanim druga trafiła do piekarnika.',
        'Первая партия печенья исчезла раньше, чем вторая попала в духовку.',
        'The first batch of biscuits was gone before the second went into the oven.',
      ],
    ],
    [
      ['*partia* polityczna', 'политическая партия', 'a political party'],
      ['rozegrać *partię*', 'сыграть партию', 'to play a game'],
    ]
  ),
  'odbyć się': page(
    [
      'Mówi się tak o spotkaniu, ślubie czy egzaminie: miało być i było.',
      'О встрече, концерте или экзамене: состоялось, прошло.',
      'Said of a meeting, a wedding or an exam: it happens as planned.',
    ],
    [
      ['kiedy *odbędzie się* ślub?', 'когда будет свадьба?', 'when is the wedding?'],
      ['egzamin *odbył się* online', 'экзамен прошёл онлайн', 'the exam was held online'],
      [
        'zajęcia *odbywają się* we wtorki',
        'занятия проходят по вторникам',
        'classes are held on Tuesdays',
      ],
      ['mecz nie *odbył się*', 'матч не состоялся', 'the match didn’t take place'],
      ['*odbyła się* rozprawa', 'состоялось судебное заседание', 'a court hearing was held'],
    ],
    [
      [
        'Próby chóru *odbywają się* w piwnicy, z szacunku dla sąsiadów.',
        'Репетиции хора проходят в подвале – из уважения к соседям.',
        'Choir practice is held in the cellar, out of respect for the neighbours.',
      ],
      [
        'Jeśli będzie padać, piknik *odbędzie się* za tydzień.',
        'Если пойдёт дождь, пикник состоится через неделю.',
        'If it rains, the picnic will be held a week later.',
      ],
      [
        'Spotkanie *odbyło się* w miłej atmosferze i skończyło się po trzech godzinach.',
        'Встреча прошла в приятной атмосфере и закончилась через три часа.',
        'The meeting took place in a pleasant atmosphere and ended three hours later.',
      ],
    ],
    [
      ['*odbyć się* zgodnie z planem', 'пройти по плану', 'to go ahead as planned'],
      ['*odbyć się* bez problemów', 'пройти без проблем', 'to go off without a hitch'],
    ],
    [
      '«Концерт пройдёт в субботу» – koncert odbędzie się w sobotę, а не „przejdzie”.',
      'The event is the subject, and się is needed: koncert odbędzie się w sobotę.',
    ]
  ),
  okno: page(
    [
      'Szklana część ściany, przez którą wpada światło i widać ulicę.',
      'Стекло в стене, через которое идёт свет и видно улицу. А ещё окошко на экране.',
      'The glass opening in a wall that lets in light. Also a window on a screen.',
    ],
    [
      ['otworzyć *okno*', 'открыть окно', 'to open the window'],
      ['wyjrzeć przez *okno*', 'выглянуть в окно', 'to look out of the window'],
      ['miejsce przy *oknie*', 'место у окна', 'a window seat'],
      ['mycie *okien*', 'мытьё окон', 'window cleaning'],
      ['za *oknem* pada', 'за окном идёт дождь', 'it’s raining outside'],
    ],
    [
      [
        'Czy mogę zamknąć *okno*? Trochę wieje.',
        'Можно я закрою окно? Немного дует.',
        'May I close the window? There’s a bit of a draught.',
      ],
      [
        'Kot godzinami siedzi w *oknie* i ocenia przechodniów.',
        'Кот часами сидит на окне и оценивает прохожих.',
        'The cat sits in the window for hours, judging the passers-by.',
      ],
      [
        'Kliknąłem w reklamę i otworzyło się dwanaście *okien*.',
        'Я кликнул по рекламе, и открылось двенадцать окон.',
        'I clicked on an advert and twelve windows opened.',
      ],
    ],
    [
      ['*okno* na świat', 'окно в мир', 'a window on the world'],
      ['*okno* dachowe', 'мансардное окно', 'a skylight'],
    ],
    [
      '«Выглянуть в окно» – przez okno: wyjrzeć przez okno. «На окне сидит» – siedzi w oknie или na parapecie.',
      'Look out of the window is przez okno.',
    ]
  ),
  stacja: page(
    [
      'Miejsce, gdzie staje pociąg lub metro, gdzie się tankuje albo skąd nadaje radio.',
      'Где останавливается поезд или метро, где заправляют машину; ещё теле- или радиостанция.',
      'Where trains or the metro stop, where you fill up, or a broadcasting channel.',
    ],
    [
      ['*stacja* benzynowa', 'заправка', 'a petrol station'],
      ['na *stacji* metra', 'на станции метро', 'at a metro station'],
      ['za dwie *stacje* wysiadamy', 'через две станции выходим', 'we get off in two stops'],
      ['przed *stacją*', 'перед станцией', 'outside the station'],
      ['przełączać *stacje*', 'переключать радиостанции', 'to flick through the radio stations'],
    ],
    [
      [
        'Karolina pracuje w *stacji* radiowej i w domu uwielbia ciszę.',
        'Каролина работает на радиостанции и дома обожает тишину.',
        'Karolina works at a radio station and loves silence at home.',
      ],
      [
        'Pociąg stoi na *stacji* już kwadrans i nikt nie wie dlaczego.',
        'Поезд стоит на станции уже четверть часа, и никто не знает почему.',
        'The train has been standing at the station for a quarter of an hour and nobody knows why.',
      ],
      [
        'Na *stacji* kupiłam płyn do szyb i trzy hot dogi.',
        'На заправке я купила омыватель для стёкол и три хот-дога.',
        'At the petrol station I bought screen wash and three hot dogs.',
      ],
    ],
    [
      ['*stacja* kolejowa', 'железнодорожная станция', 'a railway station'],
      ['*stacja* paliw', 'заправка', 'a filling station'],
    ],
    [
      'Большой вокзал – dworzec, а маленькая остановка поезда – stacja. Остановка автобуса – przystanek.',
      'A big railway terminal is dworzec; a bus stop is przystanek.',
    ]
  ),
  wyciągnąć: page(
    [
      'Wziąć coś ze środka i pokazać na zewnątrz. Albo rozprostować rękę czy nogi.',
      'Достать что-то изнутри или вытянуть руку или ноги. А ещё – выудить сведения.',
      'To take something out, or to stretch out your arm or legs. Also to get information out of somebody.',
    ],
    [
      ['*wyciągnąć* wniosek', 'сделать вывод', 'to draw a conclusion'],
      ['*wyciągnij* rękę', 'протяни руку', 'hold out your hand'],
      [
        '*wyciąga* pranie z pralki',
        'он вынимает бельё из стиралки',
        'he’s taking the washing out of the machine',
      ],
      [
        'trudno coś z niego *wyciągnąć*',
        'из него слова не вытянешь',
        'it’s hard to get anything out of him',
      ],
      ['*wyciągnęli* mnie z domu', 'они вытащили меня из дома', 'they dragged me out of the house'],
    ],
    [
      [
        'Po pracy siadam na kanapie i *wyciągam* nogi.',
        'После работы я сажусь на диван и вытягиваю ноги.',
        'After work I sit down on the sofa and stretch out my legs.',
      ],
      [
        'Proszę *wyciągnąć* dowód i przygotować bilet.',
        'Достаньте, пожалуйста, удостоверение и приготовьте билет.',
        'Please take out your ID and have your ticket ready.',
      ],
      [
        'Dzejson *wyciągnął* z plecaka suszarkę, bo na biwaku nigdy nie wiadomo.',
        'Джейсон вытащил из рюкзака фен: в походе всякое бывает.',
        'Dzejson pulled a hairdryer out of his rucksack, because you never know when camping.',
      ],
    ],
    [
      ['*wyciągnąć* wnioski', 'сделать выводы', 'to learn a lesson'],
      ['*wyciągnąć* pomocną dłoń', 'протянуть руку помощи', 'to offer a helping hand'],
    ],
    [
      '«Сделать вывод» – wyciągnąć wniosek, дословно «вытащить»: nie zrobić wniosek.',
      'To draw a conclusion is wyciągnąć wniosek.',
    ]
  ),
  obrona: page(
    [
      'To, co się robi, żeby kogoś albo coś ochronić. W sporcie: gracze przed bramką.',
      'Всё, что делают, чтобы кого-то защитить. В спорте – защитники, на учёбе – защита диплома.',
      'What you do to protect somebody. In sport the defenders, at university the thesis defence.',
    ],
    [
      ['stanąć w *obronie*', 'встать на защиту', 'to stand up for somebody'],
      ['grać w *obronie*', 'играть в защите', 'to play in defence'],
      ['*obrona* pracy magisterskiej', 'защита диплома', 'a thesis defence'],
      ['linia *obrony*', 'линия защиты', 'a line of defence'],
      [
        'co masz na swoją *obronę*?',
        'что скажешь в своё оправдание?',
        'what have you got to say for yourself?',
      ],
    ],
    [
      [
        'Adwokat przygotował *obronę* na podstawie zeznań świadków.',
        'Адвокат построил защиту на показаниях свидетелей.',
        'The lawyer built the defence on the witnesses’ statements.',
      ],
      [
        'W przyszłym tygodniu mam *obronę* i nagle zapomniałam, o czym pisałam.',
        'На следующей неделе у меня защита, и я вдруг забыла, о чём писала.',
        'My thesis defence is next week and I’ve suddenly forgotten what I wrote about.',
      ],
      [
        'Teodor stanął w *obronie* instrukcji, której nikt inny nie przeczytał.',
        'Теодор встал на защиту инструкции, которую больше никто не читал.',
        'Teodor stood up for the instructions that nobody else had read.',
      ],
    ],
    [
      ['stanąć w czyjejś *obronie*', 'вступиться за кого-то', 'to stick up for somebody'],
      ['*obrona* cywilna', 'гражданская оборона', 'civil defence'],
    ],
    [
      'Защита диплома – obrona, а защита природы – ochrona przyrody. Obrona – от нападения, ochrona – чтобы сберечь.',
      'Obrona fends off an attack; protecting nature is ochrona.',
    ]
  ),
  uderzyć: page(
    [
      'Mocno i nagle czymś w coś trafić.',
      'Резко и с силой попасть чем-то по чему-то. А ещё – поразить, бросаться в глаза.',
      'To strike something hard and suddenly. Also to strike somebody as odd.',
    ],
    [
      ['*uderzyć* się w głowę', 'удариться головой', 'to bang your head'],
      ['deszcz *uderza* o szyby', 'дождь бьёт в стёкла', 'the rain is beating on the windows'],
      ['piorun *uderzył* w drzewo', 'молния ударила в дерево', 'lightning struck a tree'],
      [
        '*uderzyło* mnie, że milczy',
        'меня поразило, что он молчит',
        'it struck me that he said nothing',
      ],
      ['fala *uderzyła* o brzeg', 'волна ударила о берег', 'a wave hit the shore'],
    ],
    [
      [
        'Proszę uważać i nie *uderzyć* walizką w drzwi.',
        'Осторожно, не стукните чемоданом о дверь.',
        'Mind you don’t bang the door with your suitcase.',
      ],
      [
        'Pan Rudek *uderza* pięścią w stół, a potem pyta, o czym była mowa.',
        'Рудек стучит кулаком по столу, а потом спрашивает, о чём шла речь.',
        'Rudek bangs his fist on the table and then asks what they were talking about.',
      ],
      [
        'Po wejściu do cukierni *uderzył* mnie zapach cynamonu i przegrałam.',
        'В кондитерской меня накрыло запахом корицы, и я сдалась.',
        'As I walked into the cake shop the smell of cinnamon hit me and I was lost.',
      ],
    ],
    [
      ['*uderzyć* pięścią w stół', 'стукнуть кулаком по столу', 'to bang your fist on the table'],
      [
        'woda sodowa *uderzyła* mu do głowy',
        'у него закружилась голова от успеха',
        'success has gone to his head',
      ],
    ],
    [
      '«Удариться головой» – uderzyć się w głowę: чем ударяешься, то идёт с w в винительном.',
      'To bang your head is uderzyć się w głowę.',
    ]
  ),
  dziewczynka: page(
    [
      'Dziecko płci żeńskiej, mniej więcej do dwunastu lat.',
      'Ребёнок женского пола, ещё не подросток и тем более не девушка.',
      'A female child, not yet a teenager or a young woman.',
    ],
    [
      ['grzeczna *dziewczynka*', 'хорошая девочка', 'a good little girl'],
      ['imię dla *dziewczynki*', 'имя для девочки', 'a name for a girl'],
      ['dać *dziewczynce* kredki', 'дать девочке карандаши', 'to give the girl some crayons'],
      ['dwie *dziewczynki* na huśtawce', 'две девочки на качелях', 'two girls on a swing'],
      ['klasa pełna *dziewczynek*', 'класс, где полно девочек', 'a class full of girls'],
    ],
    [
      [
        'Sąsiadom urodziła się *dziewczynka*, więc od miesiąca chodzimy na palcach.',
        'У соседей родилась девочка, так что мы уже месяц ходим на цыпочках.',
        'The neighbours have had a baby girl, so we’ve been walking on tiptoe for a month.',
      ],
      [
        'Jako *dziewczynka* chciałam zostać kierowcą śmieciarki.',
        'В детстве я мечтала стать водителем мусоровоза.',
        'As a little girl I wanted to drive a dustbin lorry.',
      ],
      [
        'Dwie *dziewczynki* z drugiej klasy zagrały jednego smoka, bo obie chciały mieć ogon.',
        'Две второклассницы сыграли одного дракона, потому что обе хотели хвост.',
        'Two girls from year two played one dragon, because they both wanted a tail.',
      ],
    ],
    [
      ['mała *dziewczynka*', 'маленькая девочка', 'a little girl'],
      ['*dziewczynka* w wieku szkolnym', 'девочка школьного возраста', 'a girl of school age'],
    ],
    [
      'Dziewczynka – ребёнок, dziewczyna – девушка или «моя девушка»: to jest moja dziewczyna.',
      'Dziewczynka is a child; dziewczyna is a young woman or a girlfriend.',
    ]
  ),
  znajomy: page(
    [
      'Ktoś, kogo znasz, ale niekoniecznie bardzo blisko.',
      'Человек, которого ты знаешь, но не обязательно близкий друг.',
      'A person you know, though not necessarily well.',
    ],
    [
      ['dawny *znajomy*', 'старый знакомый', 'an old acquaintance'],
      ['spotkać *znajomego*', 'встретить знакомого', 'to run into somebody you know'],
      ['wyjazd ze *znajomymi*', 'поездка с друзьями', 'a trip with friends'],
      ['mam wielu *znajomych*', 'у меня много знакомых', 'I know lots of people'],
      [
        'opowiedz o tym *znajomemu*',
        'расскажи об этом знакомому',
        'tell somebody you know about it',
      ],
    ],
    [
      [
        'W sobotę przychodzą *znajomi*, więc nagle trzeba umyć wszystko.',
        'В субботу придут друзья, так что внезапно нужно вымыть всё.',
        'Friends are coming on Saturday, so suddenly everything needs washing.',
      ],
      [
        'Kanapę kupiliśmy od *znajomego*, który się przeprowadzał.',
        'Диван мы купили у знакомого, который переезжал.',
        'We bought the sofa from somebody we know who was moving.',
      ],
      [
        'Karolina ma tylu *znajomych*, że zakupy zajmują jej dwie godziny.',
        'У Каролины столько знакомых, что поход за покупками занимает у неё два часа.',
        'Karolina knows so many people that her shopping takes two hours.',
      ],
    ],
    [
      ['*znajomy* z pracy', 'знакомый по работе', 'somebody from work'],
      ['wspólni *znajomi*', 'общие знакомые', 'mutual friends'],
    ],
    [
      'Znajomi у поляков – это и «друзья, компания»: idę ze znajomymi. Przyjaciel – только очень близкий.',
      'Znajomi often means “friends” in general; przyjaciel is a really close one.',
    ]
  ),
  tekst: page(
    [
      'Słowa zapisane jedno po drugim: artykuł, list, piosenka.',
      'Написанные слова: статья, письмо, слова песни. В разговоре – ещё и меткая фраза.',
      'Written words: an article, a letter, lyrics. In talk also a clever line.',
    ],
    [
      ['*tekst* piosenki', 'слова песни', 'song lyrics'],
      ['błąd w *tekście*', 'ошибка в тексте', 'a mistake in the text'],
      ['autor *tekstu*', 'автор текста', 'the author of the piece'],
      ['przetłumaczyć dwa *teksty*', 'перевести два текста', 'to translate two texts'],
      ['ale *tekst*!', 'вот это выдал!', 'what a line!'],
    ],
    [
      [
        'Teodor czyta *tekst* umowy do samego końca, z przypisami.',
        'Теодор читает текст договора до самого конца, вместе со сносками.',
        'Teodor reads the contract right to the end, footnotes included.',
      ],
      [
        'Nie znam *tekstu*, więc na refrenie głośno mruczę.',
        'Слов я не знаю, поэтому на припеве громко мычу.',
        'I don’t know the words, so I hum loudly through the chorus.',
      ],
      [
        'Wyślę ci *tekst* wieczorem, sprawdź, proszę, przecinki.',
        'Вечером пришлю тебе текст, проверь, пожалуйста, запятые.',
        'I’ll send you the text this evening, please check the commas.',
      ],
    ],
    [
      ['*tekst* źródłowy', 'исходный текст', 'the source text'],
      ['rzucić *tekstem*', 'выдать фразочку', 'to come out with a line'],
    ]
  ),
  żart: page(
    [
      'Coś, co się mówi albo robi, żeby rozśmieszyć.',
      'То, что говорят или делают, чтобы насмешить.',
      'Something said or done to make people laugh.',
    ],
    [
      ['opowiadać *żarty*', 'рассказывать шутки', 'to tell jokes'],
      ['*żarty* na bok', 'шутки в сторону', 'joking aside'],
      ['nie ma z nim *żartów*', 'с ним шутки плохи', 'he is not to be trifled with'],
      ['koniec z *żartami*', 'хватит шутить', 'no more joking'],
      ['to nie są *żarty*', 'это не шутки', 'this is no joke'],
      ['obrócić w *żart*', 'обратить в шутку', 'to turn it into a joke'],
    ],
    [
      [
        'Myślałam, że to *żart*, a oni naprawdę chcą zebrania w sobotę.',
        'Я думала, это шутка, а они и правда хотят собрание в субботу.',
        'I thought it was a joke, but they really do want a meeting on Saturday.',
      ],
      [
        'Profesor śmieje się z *żartów* dzień później, już w tramwaju.',
        'Профессор смеётся над шутками на следующий день, уже в трамвае.',
        'The professor laughs at jokes a day later, on the tram.',
      ],
      [
        'Bez *żartów*, musimy zdążyć przed zamknięciem urzędu.',
        'Кроме шуток, нам надо успеть до закрытия учреждения.',
        'Seriously, we have to get there before the office closes.',
      ],
    ],
    [
      ['dla *żartu*', 'в шутку', 'for a laugh'],
      ['ładne *żarty*!', 'ничего себе шуточки!', 'you must be joking!'],
    ],
    [
      '«Шутить» – żartować, «в шутку» – dla żartu или żartem. Kawał – это тоже анекдот, а не только «кусок».',
      '“To joke” is żartować; kawał also means a joke, not only a chunk.',
    ]
  ),
  śpiewać: page(
    [
      'Wydawać głosem melodię, zwykle ze słowami.',
      'Издавать голосом мелодию, обычно со словами.',
      'To make music with your voice, usually with words.',
    ],
    [
      ['*śpiewać* w chórze', 'петь в хоре', 'to sing in a choir'],
      ['*śpiewam* sopranem', 'я пою сопрано', 'I sing soprano'],
      ['*zaśpiewaj* coś', 'спой что-нибудь', 'sing something'],
      ['wszyscy *śpiewali* „Sto lat”', 'все пели «Сто лят»', 'everybody sang “Sto lat”'],
      [
        'ptaki *śpiewają* od czwartej',
        'птицы поют с четырёх',
        'the birds have been singing since four',
      ],
    ],
    [
      [
        'Na imieninach cioci *zaśpiewaliśmy* „Sto lat” w trzech tonacjach naraz.',
        'На тётиных именинах мы спели «Сто лят» сразу в трёх тональностях.',
        'At auntie’s name day we sang “Sto lat” in three keys at once.',
      ],
      [
        'Dziecko zasypia tylko wtedy, gdy *śpiewa* mu tata.',
        'Ребёнок засыпает только тогда, когда ему поёт папа.',
        'The baby only falls asleep when Dad sings.',
      ],
      [
        'Czy umiesz *śpiewać*? Brakuje nam jednego głosu w chórze.',
        'Ты умеешь петь? Нам в хоре не хватает одного голоса.',
        'Can you sing? Our choir is one voice short.',
      ],
    ],
    [
      ['*śpiewać* na całe gardło', 'петь во всё горло', 'to sing at the top of your voice'],
      ['*śpiewać* czysto', 'петь чисто', 'to sing in tune'],
    ]
  ),
  krótki: page(
    [
      'Taki, który ma małą długość albo trwa mało czasu.',
      'Небольшой в длину или недолгий по времени.',
      'Small in length, or lasting only a little while.',
    ],
    [
      ['*krótka* przerwa', 'короткий перерыв', 'a short break'],
      ['*krótkie* włosy', 'короткие волосы', 'short hair'],
      ['od *krótkiego* czasu', 'с недавних пор', 'for a short time now'],
      ['w *krótkim* rękawie', 'в футболке с коротким рукавом', 'in short sleeves'],
      ['*krótszy* tydzień pracy', 'более короткая рабочая неделя', 'a shorter working week'],
    ],
    [
      [
        'To był *krótki* urlop: zdążyliśmy tylko rozpakować walizki.',
        'Отпуск вышел короткий: мы успели только распаковать чемоданы.',
        'It was a short holiday: we only had time to unpack.',
      ],
      [
        'Po *krótkiej* drzemce pan Rudek potrzebuje długiego odpoczynku.',
        'После короткого сна Рудеку нужен долгий отдых.',
        'After a short nap Rudek needs a long rest.',
      ],
      [
        'Proszę napisać *krótki* opis usterki.',
        'Кратко опишите, пожалуйста, неисправность.',
        'Please write a short description of the fault.',
      ],
    ],
    [
      ['na *krótką* metę', 'в краткосрочной перспективе', 'in the short run'],
      ['w *krótkim* czasie', 'за короткое время', 'in a short time'],
    ],
    [
      '«Коротко говоря» – krótko mówiąc. А niedługo по-польски чаще значит «скоро», чем «недолго».',
      '“In short” is krótko mówiąc.',
    ]
  ),
  uczynić: page(
    [
      'Książkowe „zrobić”: sprawić, że ktoś albo coś staje się jakieś.',
      'Книжное «сделать»: превратить кого-то во что-то или сделать каким-то.',
      'A bookish “make”: to cause somebody or something to become something.',
    ],
    [
      ['*uczynić* kogoś szczęśliwym', 'сделать кого-то счастливым', 'to make somebody happy'],
      ['co mam *czynić*?', 'что мне делать?', 'what am I to do?'],
      ['ta maść *czyni* cuda', 'эта мазь творит чудеса', 'this ointment works wonders'],
      [
        '*uczynił* z pokoju magazyn',
        'он превратил комнату в склад',
        'he turned the room into a storeroom',
      ],
      ['*czynią*, co mogą', 'они делают всё, что могут', 'they do what they can'],
    ],
    [
      [
        'Jedno zdanie szefowej *uczyniło* ten poniedziałek całkiem znośnym.',
        'Одна фраза начальницы сделала этот понедельник вполне сносным.',
        'One sentence from the boss made this Monday quite bearable.',
      ],
      [
        'Trening *czyni* mistrza, mówi trener i sam siada na ławce.',
        'Практика – путь к мастерству, говорит тренер и садится на скамейку.',
        'Practice makes perfect, says the coach, and sits down on the bench.',
      ],
      [
        'Ta przyprawa *czyni* z każdej zupy całkiem inne danie.',
        'Эта приправа превращает любой суп в совсем другое блюдо.',
        'This spice turns any soup into a different dish altogether.',
      ],
    ],
    [
      ['*uczynić* zaszczyt', 'оказать честь', 'to do somebody the honour'],
      ['*czynić* postępy', 'делать успехи', 'to make progress'],
    ],
    [
      'В обычной речи – robić, zrobić; czynić звучит торжественно. Сделать кем-то – uczynić kogoś kimś, с творительным.',
      'In everyday speech say zrobić; czynić sounds solemn. “To make somebody something” takes the instrumental: uczynić kogoś szczęśliwym.',
    ]
  ),
  niby: page(
    [
      'Mówisz tak, gdy coś tylko udaje albo nie bardzo w to wierzysz.',
      'Когда что-то только кажется таким или говорящий в это не очень верит.',
      'For something that only seems so, or that you don’t quite believe.',
    ],
    [
      ['*niby* nic, a boli', 'вроде пустяк, а болит', 'it’s nothing really, yet it hurts'],
      ['co ty *niby* robisz?', 'и что это ты такое делаешь?', 'and what exactly are you doing?'],
      ['tak *na niby*', 'понарошку', 'just pretend'],
      ['*niby* wiosna, a zimno', 'вроде весна, а холодно', 'spring, supposedly, but cold'],
      ['*niby* dlaczego?', 'это с чего бы?', 'and why exactly?'],
    ],
    [
      [
        'Dzieci gotują *na niby* zupę z liści i każą mi ją jeść.',
        'Дети понарошку варят суп из листьев и заставляют меня его есть.',
        'The children make pretend soup out of leaves and make me eat it.',
      ],
      [
        '*Niby* wszystko spakowałam, a w hotelu brakuje mi ładowarki.',
        'Вроде бы всё собрала, а в гостинице не хватает зарядки.',
        'I thought I’d packed everything, yet at the hotel I’m missing my charger.',
      ],
      [
        'Jak mam *niby* zdążyć, skoro autobus właśnie odjechał?',
        'И как я, по-твоему, успею, если автобус только что ушёл?',
        'And how exactly am I to make it when the bus has just left?',
      ],
    ],
    [
      ['na *niby*', 'понарошку', 'make-believe'],
      ['*niby* to', 'будто бы', 'ostensibly'],
    ],
    [
      '«Вроде бы» и «якобы» – niby; а «вроде стола» (что-то похожее) – coś w rodzaju stołu.',
      'For “a kind of table” say coś w rodzaju stołu.',
    ]
  ),
  dokonać: page(
    [
      'Urzędowe albo uroczyste „zrobić coś ważnego”: przelew, wybór, odkrycie.',
      'Официальное или торжественное «сделать»: перевод, выбор, открытие. С родительным.',
      'A formal or grand way of saying you carry something out: a transfer, a choice, a discovery.',
    ],
    [
      ['*dokonać* wyboru', 'сделать выбор', 'to make a choice'],
      [
        '*dokonali* wielkiego odkrycia',
        'они совершили большое открытие',
        'they made a great discovery',
      ],
      ['proszę *dokonać* wpłaty', 'внесите, пожалуйста, оплату', 'please make the payment'],
      ['*dokonujemy* przeglądu', 'мы проводим осмотр', 'we are carrying out an inspection'],
      ['*dokonała* niemożliwego', 'она сделала невозможное', 'she did the impossible'],
    ],
    [
      [
        'Rezerwacji można *dokonać* przez telefon albo na stronie hotelu.',
        'Забронировать можно по телефону или на сайте гостиницы.',
        'Bookings can be made by phone or on the hotel’s website.',
      ],
      [
        'Naukowcy *dokonali* odkrycia, a profesor zgubił w tym czasie drugą rękawiczkę.',
        'Учёные сделали открытие, а профессор тем временем потерял вторую перчатку.',
        'The scientists made a discovery, and meanwhile the professor lost his other glove.',
      ],
      [
        'Ekipa *dokonywała* cudów, żeby skończyć łazienkę przed świętami.',
        'Бригада творила чудеса, чтобы закончить ванную до праздников.',
        'The builders worked miracles to finish the bathroom before the holidays.',
      ],
    ],
    [
      ['*dokonać* zakupu', 'совершить покупку', 'to make a purchase'],
      ['*dokonać* zmian', 'внести изменения', 'to make changes'],
    ],
    [
      'После dokonać – родительный: dokonać wyboru, не „dokonać wybór”.',
      'It takes the genitive: dokonać wyboru.',
    ]
  ),
  organizacja: page(
    [
      'Grupa ludzi działająca razem albo to, jak coś jest przygotowane i ułożone.',
      'Объединение людей с общей целью, а ещё то, как что-то устроено и подготовлено.',
      'A group working for a common aim, or the way something is arranged.',
    ],
    [
      ['*organizacja* pracy', 'организация труда', 'the way work is organised'],
      ['działać w *organizacji*', 'работать в организации', 'to be active in an organisation'],
      ['zapisać się do *organizacji*', 'вступить в организацию', 'to join an organisation'],
      [
        'wspierać różne *organizacje*',
        'поддерживать разные организации',
        'to support various organisations',
      ],
      [
        'za *organizację* dostaje szóstkę',
        'за организацию – высший балл',
        'top marks for organisation',
      ],
    ],
    [
      [
        'Karolina działa w *organizacji*, która szuka domów dla bezdomnych psów.',
        'Каролина работает в организации, которая ищет дома для бездомных псов.',
        'Karolina is active in an organisation that finds homes for stray dogs.',
      ],
      [
        '*Organizacja* wycieczki była wzorowa: Teodor zaplanował nawet czas na spóźnienia.',
        'Поездка была организована образцово: Теодор запланировал даже время на опоздания.',
        'The outing was perfectly organised: Teodor had even set aside time for people being late.',
      ],
      [
        '*Organizacje* sąsiedzkie zbierają w tym tygodniu używane meble.',
        'Соседские объединения на этой неделе собирают подержанную мебель.',
        'Neighbourhood groups are collecting used furniture this week.',
      ],
    ],
    [
      [
        '*organizacja* pozarządowa',
        'неправительственная организация',
        'a non-governmental organisation',
      ],
      ['dobra *organizacja* czasu', 'грамотное распределение времени', 'good time management'],
    ]
  ),
  niebo: page(
    [
      'To, co widzisz nad głową: błękit, chmury, nocą gwiazdy.',
      'То, что над головой: синева, облака, а ночью звёзды.',
      'What you see above your head: blue, clouds, and stars at night.',
    ],
    [
      ['błękitne *niebo*', 'голубое небо', 'a blue sky'],
      ['gwiazdy na *niebie*', 'звёзды на небе', 'stars in the sky'],
      ['spać pod gołym *niebem*', 'спать под открытым небом', 'to sleep in the open air'],
      ['spaść z *nieba*', 'свалиться с неба', 'to fall from the sky'],
      ['wznieść oczy ku *niebu*', 'возвести глаза к небу', 'to raise your eyes to heaven'],
    ],
    [
      [
        'Na biwaku leżeliśmy i liczyliśmy gwiazdy, póki *niebo* się nie zachmurzyło.',
        'В походе мы лежали и считали звёзды, пока небо не затянуло.',
        'On the camping trip we lay counting stars until the sky clouded over.',
      ],
      [
        'Ten sernik to po prostu *niebo* w gębie.',
        'Этот чизкейк просто объедение.',
        'This cheesecake is simply heaven.',
      ],
      [
        'Pomoc spadła nam z *nieba*: sąsiad akurat miał drabinę.',
        'Помощь свалилась на нас с неба: у соседа как раз нашлась лестница.',
        'It was a godsend: our neighbour happened to have a ladder.',
      ],
    ],
    [
      ['pod gołym *niebem*', 'под открытым небом', 'in the open air'],
      ['poruszyć *niebo* i ziemię', 'перевернуть всё вверх дном', 'to move heaven and earth'],
    ],
    [
      'Нёбо во рту – podniebienie. А «под открытым небом» – pod gołym niebem, «под голым небом».',
      'The roof of the mouth is podniebienie, not niebo.',
    ]
  ),
  kawałek: page(
    [
      'Część czegoś, odkrojona albo oderwana. Także niedaleka droga.',
      'Часть от целого, отрезанная или отломанная. А ещё – небольшое расстояние или песня.',
      'A part cut or broken off a whole. Also a short distance, or a song.',
    ],
    [
      ['*kawałek* chleba', 'кусок хлеба', 'a piece of bread'],
      ['to jeszcze *kawałek* stąd', 'отсюда ещё порядочно', 'it’s still a bit of a way from here'],
      ['pokroić na *kawałki*', 'порезать на кусочки', 'to cut into pieces'],
      ['po *kawałku*', 'по кусочку', 'bit by bit'],
      ['nie zjadłam ani *kawałka*', 'я не съела ни кусочка', 'I haven’t eaten a single bite'],
    ],
    [
      [
        'Kubek rozpadł się na *kawałki*, a herbata została na dywanie.',
        'Кружка разлетелась на куски, а чай остался на ковре.',
        'The mug fell to pieces and the tea stayed on the carpet.',
      ],
      [
        'Na przystanek jest *kawałek* drogi, lepiej wyjdźmy wcześniej.',
        'До остановки идти прилично, давайте выйдем пораньше.',
        'It’s a fair walk to the stop, we’d better leave early.',
      ],
      [
        'Zostawiłam ci *kawałek* pizzy z jednym grzybem.',
        'Я оставила тебе кусок пиццы с одним грибом.',
        'I saved you a slice of pizza with one mushroom on it.',
      ],
    ],
    [
      ['*kawałek* ciasta', 'кусок пирога', 'a piece of cake'],
      ['ładny *kawałek*', 'хороший кусок пути; клёвая песня', 'a good distance; a nice tune'],
    ]
  ),
  pamięć: page(
    [
      'To, dzięki czemu nie zapominasz. Także miejsce w komputerze na pliki.',
      'То, чем запоминают. А ещё место для файлов в телефоне или компьютере.',
      'What lets you remember. Also the storage in a phone or computer.',
    ],
    [
      ['mieć dobrą *pamięć*', 'иметь хорошую память', 'to have a good memory'],
      ['uczyć się na *pamięć*', 'учить наизусть', 'to learn by heart'],
      ['brak *pamięci*', 'не хватает памяти', 'out of memory'],
      [
        'sięgać *pamięcią* do dzieciństwa',
        'мысленно возвращаться в детство',
        'to cast your mind back to childhood',
      ],
      ['zachować w *pamięci*', 'сохранить в памяти', 'to keep in your memory'],
    ],
    [
      [
        'Profesor zna na *pamięć* całe wiersze, ale nie swój numer telefonu.',
        'Профессор знает наизусть целые стихотворения, но не свой номер телефона.',
        'The professor knows whole poems by heart, but not his own phone number.',
      ],
      [
        'Zapisz to od razu, bo nie ufam swojej *pamięci*.',
        'Запиши сразу, потому что своей памяти я не доверяю.',
        'Write it down at once, because I don’t trust my memory.',
      ],
      [
        'Babcia z *pamięci* dyktuje przepis i zawsze coś w nim zmienia.',
        'Бабушка диктует рецепт по памяти и всякий раз что-нибудь в нём меняет.',
        'Grandma dictates the recipe from memory and changes something every time.',
      ],
    ],
    [
      ['na *pamięć*', 'наизусть', 'by heart'],
      ['*pamięć* do twarzy', 'память на лица', 'a memory for faces'],
    ],
    [
      'Память на лица – pamięć do twarzy. Наизусть – na pamięć. «На память» о поездке – na pamiątkę.',
      'A keepsake of a trip is na pamiątkę.',
    ]
  ),
  popełnić: page(
    [
      'Zrobić coś złego albo błędnego: błąd, gafę, przestępstwo.',
      'Сделать что-то плохое или неправильное: ошибку, бестактность, преступление. Добрые дела так не «совершают».',
      'To do something wrong: a mistake, a blunder, a crime. You don’t use it for good deeds.',
    ],
    [
      ['*popełnić* błąd', 'допустить ошибку', 'to make a mistake'],
      ['*popełniłem* gafę', 'я сел в лужу', 'I made a blunder'],
      [
        'często *popełniamy* te same błędy',
        'мы часто повторяем одни и те же ошибки',
        'we often make the same mistakes',
      ],
      [
        'kto *popełnił* to przestępstwo?',
        'кто совершил это преступление?',
        'who committed this crime?',
      ],
      ['*popełniają* plagiat', 'они занимаются плагиатом', 'they are committing plagiarism'],
    ],
    [
      [
        'W przelewie *popełniłem* jedną pomyłkę i sąsiad dostał mój czynsz.',
        'В переводе я сделал одну ошибку, и мою квартплату получил сосед.',
        'I made one mistake in the transfer and my neighbour got my rent.',
      ],
      [
        'Kto się uczy, ten *popełnia* błędy, i to jest zupełnie normalne.',
        'Кто учится, тот ошибается, и это совершенно нормально.',
        'Anyone who is learning makes mistakes, and that’s perfectly normal.',
      ],
      [
        'Jeśli dodasz sól do ciasta zamiast cukru, *popełnisz* błąd, który zapamiętają goście.',
        'Если положить в пирог соль вместо сахара, гости эту ошибку запомнят.',
        'Put salt in the cake instead of sugar and your guests will remember the mistake.',
      ],
    ],
    [
      ['*popełnić* gafę', 'допустить бестактность', 'to make a faux pas'],
      ['*popełnić* przestępstwo', 'совершить преступление', 'to commit a crime'],
    ],
    [
      '«Допустить ошибку» – popełnić błąd или просто zrobić błąd. Сочетание dokonać błędu по-польски не говорят.',
      'A mistake is popełnić błąd or zrobić błąd, never dokonać błędu.',
    ]
  ),
  nadejść: page(
    [
      'O czasie, porze roku albo wiadomości: zacząć się, dotrzeć.',
      'О времени, сезоне или известии: вот оно, уже здесь.',
      'Said of a time, a season or news: it is here at last.',
    ],
    [
      ['*nadeszła* zima', 'пришла зима', 'winter has come'],
      ['*nadchodzi* burza', 'надвигается гроза', 'a storm is coming'],
      ['kiedy *nadejdzie* czas', 'когда придёт время', 'when the time comes'],
      ['*nadchodzą* święta', 'приближаются праздники', 'the holidays are coming up'],
      ['*nadszedł* mój dzień', 'настал мой день', 'my day has come'],
    ],
    [
      [
        'W końcu *nadszedł* piątek i nikt już nie udaje, że pracuje.',
        'Наконец настала пятница, и никто уже не делает вид, что работает.',
        'Friday has finally come and nobody is pretending to work any more.',
      ],
      [
        'Odpowiedź z urzędu *nadejdzie* pocztą w ciągu trzydziestu dni.',
        'Ответ из учреждения придёт по почте в течение тридцати дней.',
        'The office’s reply will come by post within thirty days.',
      ],
      [
        'Kiedy *nadejdą* mrozy, pomidory z balkonu przeprowadzą się do kuchni.',
        'Когда ударят морозы, помидоры с балкона переедут на кухню.',
        'When the frosts come, the tomatoes on the balcony will move into the kitchen.',
      ],
    ],
    [
      ['*nadeszła* pora na coś', 'настало время для чего-то', 'the time has come for something'],
      ['*nadchodzą* ciężkie czasy', 'наступают трудные времена', 'hard times are coming'],
    ],
    [
      'Обычный человек или автобус przychodzi, przyjeżdża; nadchodzi время, гроза, праздник.',
      'A bus or a guest does not nadchodzić in everyday talk; seasons and moments do.',
    ]
  ),
  hotel: page(
    [
      'Budynek, w którym płaci się za nocleg w pokoju.',
      'Дом, где за деньги ночуют в номерах.',
      'A building where you pay to sleep in a room.',
    ],
    [
      ['zameldować się w *hotelu*', 'заселиться в гостиницу', 'to check in at a hotel'],
      ['wyjść z *hotelu*', 'выйти из гостиницы', 'to leave the hotel'],
      ['tanie *hotele*', 'дешёвые гостиницы', 'cheap hotels'],
      ['przed *hotelem*', 'перед гостиницей', 'outside the hotel'],
      ['właściciel dwóch *hoteli*', 'владелец двух отелей', 'the owner of two hotels'],
    ],
    [
      [
        'Nasz *hotel* miał widok na morze, jeśli ktoś wyszedł na dach.',
        'В нашем отеле был вид на море – если вылезти на крышу.',
        'Our hotel had a sea view, if you climbed onto the roof.',
      ],
      [
        'Czy w tym *hotelu* można płacić kartą?',
        'В этой гостинице можно расплатиться картой?',
        'Can you pay by card at this hotel?',
      ],
      [
        'Kot nocuje w *hotelu* dla zwierząt i podobno bardzo się obraził.',
        'Кот ночует в гостинице для животных и, говорят, очень обиделся.',
        'The cat is staying at a pet hotel and is said to be deeply offended.',
      ],
    ],
    [
      ['*hotel* pięciogwiazdkowy', 'пятизвёздочный отель', 'a five-star hotel'],
      ['pokój w *hotelu*', 'номер в гостинице', 'a hotel room'],
    ],
    [
      'Номер в гостинице – pokój, а не numer: rezerwuję pokój. Заселение – zameldowanie.',
      'A hotel room is pokój; numer is just its number.',
    ]
  ),
  zatem: page(
    [
      'Trochę oficjalne „więc”: z tego, co było przed chwilą, coś wynika.',
      'Немного книжное «значит, итак»: из сказанного следует вывод.',
      'A slightly formal “so”: something follows from what was just said.',
    ],
    [
      ['*zatem* do jutra', 'итак, до завтра', 'so, until tomorrow'],
      ['a *zatem* wygraliśmy', 'стало быть, мы победили', 'so we’ve won'],
      ['jest *zatem* jasne, że', 'итак, ясно, что', 'it is clear, then, that'],
      ['co *zatem* robimy?', 'так что же нам делать?', 'so what do we do?'],
      ['*zatem* postanowione', 'значит, решено', 'that’s settled, then'],
    ],
    [
      [
        'Urząd jest dziś nieczynny, *zatem* wniosek złożę w przyszłym tygodniu.',
        'Учреждение сегодня закрыто, поэтому заявление я подам на следующей неделе.',
        'The office is closed today, so I’ll hand in the application next week.',
      ],
      [
        'Profesor ma okulary na głowie, a *zatem* poszukiwania można zakończyć.',
        'Очки у профессора на голове, а значит, поиски можно прекратить.',
        'The professor’s glasses are on his head, so the search can be called off.',
      ],
      [
        'Pociąg ma pół godziny opóźnienia, *zatem* zdążę jeszcze zjeść zupę.',
        'Поезд опаздывает на полчаса, так что я ещё успею съесть суп.',
        'The train is half an hour late, so I’ve still got time for soup.',
      ],
    ],
    [
      ['a *zatem*', 'а стало быть', 'and so'],
      ['*zatem* dobrze', 'ну что ж, хорошо', 'very well then'],
    ],
    [
      'Zatem – это вывод («значит»), а не «затем»: «затем, потом» – potem, następnie.',
      'Zatem means “therefore”, not “then, next”, which is potem.',
    ]
  ),
  przyjęcie: page(
    [
      'Uroczyste spotkanie z jedzeniem. Także to, że się kogoś albo coś przyjmuje.',
      'Праздничная встреча гостей с угощением. А ещё приём на работу, в школу или принятие чего-то.',
      'A formal party with food. Also being admitted somewhere, or accepting something.',
    ],
    [
      ['wydać *przyjęcie*', 'устроить приём', 'to give a party'],
      ['zaprosić na *przyjęcie*', 'пригласить на банкет', 'to invite to a party'],
      ['przed *przyjęciem* do pracy', 'перед приёмом на работу', 'before being taken on'],
      ['rozmawiać na *przyjęciu*', 'болтать на приёме', 'to chat at a party'],
      ['nie lubię dużych *przyjęć*', 'не люблю больших приёмов', 'I don’t like big parties'],
    ],
    [
      [
        'Szarlotka piecze na *przyjęcie* trzy ciasta, bo dwa to wstyd.',
        'Шарлотка печёт к приёму три пирога, потому что два – это позор.',
        'Szarlotka is baking three cakes for the party, because two would be a disgrace.',
      ],
      [
        'Dziękujemy za *przyjęcie* zaproszenia, do zobaczenia w sobotę.',
        'Спасибо, что приняли приглашение, увидимся в субботу.',
        'Thank you for accepting the invitation, see you on Saturday.',
      ],
      [
        'Termin składania wniosków o *przyjęcie* do przedszkola mija w marcu.',
        'Срок подачи заявлений на приём в детский сад истекает в марте.',
        'Applications for a nursery place close in March.',
      ],
    ],
    [
      ['godziny *przyjęć*', 'приёмные часы', 'consulting hours'],
      ['ciepłe *przyjęcie*', 'тёплый приём', 'a warm welcome'],
    ],
    [
      '«Приём у врача» – wizyta, не przyjęcie. Но на двери кабинета: godziny przyjęć.',
      'A doctor’s appointment is wizyta, not przyjęcie.',
    ]
  ),
  zadać: page(
    [
      'Postawić komuś pytanie albo dać uczniom pracę do zrobienia.',
      'Обратиться с вопросом или дать ученикам задание.',
      'To put a question to somebody, or to give pupils work to do.',
    ],
    [
      ['*zadać* pytanie', 'задать вопрос', 'to ask a question'],
      [
        'nauczycielka *zadała* wiersz',
        'учительница задала выучить стихотворение',
        'the teacher set a poem to learn',
      ],
      ['*zadajesz* trudne pytania', 'ты задаёшь трудные вопросы', 'you ask hard questions'],
      ['co wam *zadali*?', 'что вам задали?', 'what homework did you get?'],
      ['*zadaj* sobie trud', 'потрудись', 'take the trouble'],
    ],
    [
      [
        'Dziennikarze *zadawali* rzecznikowi urzędu pytania o nowy parking.',
        'Журналисты задавали представителю мэрии вопросы о новой парковке.',
        'Journalists were asking the council spokesperson about the new car park.',
      ],
      [
        'Dzieci *zadają* po sto pytań dziennie, w tym dziewięćdziesiąt przez drzwi łazienki.',
        'Дети задают по сто вопросов в день, из них девяносто – через дверь ванной.',
        'Children ask a hundred questions a day, ninety of them through the bathroom door.',
      ],
      [
        'Na jutro pani nic nam nie *zadała*, sprawdziłam trzy razy.',
        'На завтра учительница ничего не задала, я проверила три раза.',
        'The teacher hasn’t set us anything for tomorrow, I’ve checked three times.',
      ],
    ],
    [
      ['*zadać* sobie pytanie', 'задаться вопросом', 'to ask oneself'],
      ['*zadawać* się z kimś', 'водиться с кем-то', 'to hang around with somebody'],
    ],
    [
      'Не путай с zdać – «сдать»: zadać pytanie, но zdać egzamin.',
      'Don’t mix it up with zdać, “to pass”: zadać pytanie, but zdać egzamin.',
    ]
  ),
  odwiedzić: page(
    [
      'Pójść albo pojechać do kogoś lub dokądś, żeby tam trochę pobyć.',
      'Прийти или приехать к кому-то в гости, побывать в каком-то месте.',
      'To go and see a person or a place for a while.',
    ],
    [
      ['*odwiedzić* rodziców', 'навестить родителей', 'to visit your parents'],
      ['*odwiedź* nas kiedyś', 'заходи к нам как-нибудь', 'come and see us sometime'],
      ['*odwiedzamy* ich co miesiąc', 'мы бываем у них каждый месяц', 'we visit them every month'],
      ['*odwiedził* wystawę', 'он побывал на выставке', 'he went to the exhibition'],
      ['muzeum *odwiedzają* tłumy', 'в музей ходят толпы людей', 'crowds visit the museum'],
    ],
    [
      [
        'Latem *odwiedziliśmy* wieś, w której urodził się dziadek.',
        'Летом мы побывали в деревне, где родился дедушка.',
        'In the summer we visited the village where Grandad was born.',
      ],
      [
        'Teodor *odwiedza* dentystę dwa razy w roku i sam mu o tym przypomina.',
        'Теодор ходит к стоматологу два раза в год и сам ему об этом напоминает.',
        'Teodor sees the dentist twice a year and reminds the dentist about it himself.',
      ],
      [
        'Tę stronę *odwiedziło* już tysiąc osób, z czego połowa to moja mama.',
        'На эту страницу зашла уже тысяча человек, половина из них – моя мама.',
        'A thousand people have visited the page, half of them my mum.',
      ],
    ],
    [
      [
        '*odwiedzić* kogoś w szpitalu',
        'навестить кого-то в больнице',
        'to visit somebody in hospital',
      ],
      ['*odwiedzić* stronę', 'зайти на сайт', 'to visit a website'],
    ],
    [
      'К людям – только odwiedzić: odwiedzić babcię. А осматривать музей или город – zwiedzać: zwiedzać zamek.',
      'With people only odwiedzić works: odwiedzić babcię. Going round a castle or a town is zwiedzać.',
    ]
  ),
  ilość: page(
    [
      'Ile czegoś jest, zwłaszcza tego, czego nie liczy się na sztuki.',
      'Сколько чего-то есть, особенно того, что не считают поштучно: воды, соли, времени.',
      'How much there is of something, especially of what you don’t count one by one.',
    ],
    [
      ['duża *ilość* wody', 'большое количество воды', 'a large amount of water'],
      ['w małych *ilościach*', 'понемногу', 'in small quantities'],
      [
        'liczy się jakość, nie *ilość*',
        'важно качество, а не количество',
        'it’s quality that counts, not quantity',
      ],
      ['przesadzić z *ilością* cukru', 'переборщить с сахаром', 'to overdo the sugar'],
      ['przy takiej *ilości* pracy', 'при таком объёме работы', 'with this much work'],
      ['kupować w hurtowych *ilościach*', 'покупать оптом', 'to buy in bulk'],
    ],
    [
      [
        'Przed biegiem ważna jest *ilość* wypitej wody, ale też pora.',
        'Перед пробежкой важно, сколько воды выпить и когда.',
        'Before a run it matters how much water you drink, and when.',
      ],
      [
        'Na promocji babcia kupiła kaszę w *ilości*, która wystarczy wnukom wnuków.',
        'По акции бабушка купила столько крупы, что хватит внукам её внуков.',
        'On special offer Grandma bought enough groats to feed her grandchildren’s grandchildren.',
      ],
      [
        'Po takiej *ilości* bigosu należy mi się drzemka.',
        'После такого количества бигоса мне положено вздремнуть.',
        'After that much bigos I’m owed a nap.',
      ],
    ],
    [
      ['duża *ilość*', 'большое количество', 'a large quantity'],
      ['w dowolnej *ilości*', 'в любом количестве', 'in any amount'],
    ],
    [
      'О людях и вещах, которые считают, правильнее liczba: liczba osób, liczba błędów. Ilość – вода, мука, время.',
      'Use liczba for countable things: liczba osób, but ilość wody.',
    ]
  ),
  łódź: page(
    [
      'Mały statek, którym pływa się po wodzie, często z wiosłami.',
      'Небольшое судно, чтобы плавать по воде, часто с вёслами.',
      'A small vessel for going on water, often with oars.',
    ],
    [
      ['płynąć *łodzią*', 'плыть на лодке', 'to go by boat'],
      ['wsiąść do *łodzi*', 'сесть в лодку', 'to get into a boat'],
      ['rybackie *łodzie*', 'рыбацкие лодки', 'fishing boats'],
      ['*łódź* podwodna', 'подводная лодка', 'a submarine'],
      ['przystań dla *łodzi*', 'пристань для лодок', 'a landing stage for boats'],
    ],
    [
      [
        'Na brzegu leżała *łódź*, a w niej spał pies.',
        'На берегу лежала лодка, а в ней спала собака.',
        'A boat lay on the shore with a dog asleep in it.',
      ],
      [
        'W *łodzi* wszyscy muszą mieć kamizelki, nawet ci, którzy świetnie pływają.',
        'В лодке все должны быть в жилетах, даже отличные пловцы.',
        'Everyone in the boat must wear a life jacket, even strong swimmers.',
      ],
      [
        'Wędkarze wypłynęli *łodziami* o świcie i wrócili z jedną rybą i długą opowieścią.',
        'Рыбаки вышли на лодках на рассвете и вернулись с одной рыбой и длинным рассказом.',
        'The anglers set out in their boats at dawn and came back with one fish and a long story.',
      ],
    ],
    [
      ['*łódź* motorowa', 'моторная лодка', 'a motorboat'],
      ['*łódź* ratunkowa', 'спасательная шлюпка', 'a lifeboat'],
    ],
    [
      'Łódź с большой буквы – город Лодзь: jadę do Łodzi. «На лодке» – łodzią, без предлога.',
      'Łódź with a capital is the city. “By boat” is łodzią, with no preposition.',
    ]
  ),
  komputer: page(
    [
      'Urządzenie z ekranem i klawiaturą do pracy, nauki i zabawy.',
      'Машина с экраном и клавиатурой, на которой работают, учатся и играют.',
      'A machine with a screen and a keyboard for work, study and play.',
    ],
    [
      ['włączyć *komputer*', 'включить компьютер', 'to switch on the computer'],
      ['pracować przy *komputerze*', 'работать за компьютером', 'to work at a computer'],
      ['hasło do *komputera*', 'пароль от компьютера', 'the computer password'],
      ['dwa *komputery* w domu', 'два компьютера дома', 'two computers at home'],
      [
        'szkoła kupiła dziesięć *komputerów*',
        'школа купила десять компьютеров',
        'the school has bought ten computers',
      ],
    ],
    [
      [
        '*Komputer* znowu się zawiesił akurat wtedy, kiedy nie zapisałam pliku.',
        'Компьютер опять завис именно тогда, когда я не сохранила файл.',
        'The computer froze again, just when I hadn’t saved the file.',
      ],
      [
        'Dzejson podłączył do *komputera* głośniki i teraz cała klatka zna jego playlistę.',
        'Джейсон подключил к компьютеру колонки, и теперь весь подъезд знает его плейлист.',
        'Dzejson has plugged speakers into his computer, and now the whole stairwell knows his playlist.',
      ],
      [
        'Czy mogę na chwilę skorzystać z twojego *komputera*?',
        'Можно на минутку воспользоваться твоим компьютером?',
        'May I use your computer for a moment?',
      ],
    ],
    [
      ['*komputer* przenośny', 'ноутбук', 'a laptop'],
      ['gra na *komputer*', 'компьютерная игра', 'a computer game'],
    ],
    [
      '«За компьютером» – przy komputerze или przed komputerem, не za: za komputerem значит «позади него».',
      'Sitting at a computer is przy komputerze; za komputerem means behind it.',
    ]
  ),
  obecnie: page(
    [
      'Teraz, w tym okresie. Trochę oficjalnie, często w urzędach i wiadomościach.',
      'Сейчас, в нынешний период. Звучит чуть официально.',
      'Now, in the present period. It sounds a little formal.',
    ],
    [
      ['*obecnie* nie pracuję', 'сейчас я не работаю', 'I’m not working at present'],
      ['gdzie pan *obecnie* mieszka?', 'где вы сейчас проживаете?', 'where do you currently live?'],
      [
        '*obecnie* trwa remont',
        'в настоящее время идёт ремонт',
        'repairs are under way at present',
      ],
      ['tak jest *obecnie*', 'так обстоит дело сейчас', 'that’s how things are now'],
      ['droższy niż *obecnie*', 'дороже, чем сейчас', 'dearer than now'],
    ],
    [
      [
        '*Obecnie* wszystkie linie są zajęte, proszę czekać.',
        'В настоящее время все линии заняты, ожидайте.',
        'All lines are currently busy, please hold.',
      ],
      [
        'Teodor *obecnie* segreguje śrubki według długości i nie należy mu przeszkadzać.',
        'Теодор в данный момент сортирует винтики по длине, и мешать ему не стоит.',
        'Teodor is currently sorting screws by length and is not to be disturbed.',
      ],
      [
        'Mój brat był kucharzem, a *obecnie* prowadzi sklep z rowerami.',
        'Мой брат был поваром, а сейчас держит веломагазин.',
        'My brother used to be a cook and now runs a bike shop.',
      ],
    ],
    [
      ['tak jak *obecnie*', 'так, как сейчас', 'as at present'],
      ['nawet *obecnie*', 'даже сейчас', 'even now'],
    ],
    [
      'Obecnie – слово чуть официальное, для анкет и новостей. В разговоре проще teraz.',
      'In conversation teraz is more natural; obecnie belongs to forms and news.',
    ]
  ),
  baza: page(
    [
      'Zbiór danych albo miejsce, z którego się wyrusza i do którego wraca. Także podstawa.',
      'Набор данных, место, откуда выходят и куда возвращаются, или основа чего-то.',
      'A store of data, a place you set out from and return to, or a basis for something.',
    ],
    [
      ['*baza* wojskowa', 'военная база', 'a military base'],
      ['wpisać do *bazy*', 'занести в базу', 'to enter into the database'],
      ['wrócić do *bazy*', 'вернуться на базу', 'to return to base'],
      [
        'mieć dobrą *bazę* noclegową',
        'иметь хорошие возможности для ночлега',
        'to have plenty of places to stay',
      ],
      ['korzystać z *baz* danych', 'пользоваться базами данных', 'to use databases'],
    ],
    [
      [
        'Nasza *baza* w górach to mały pensjonat z wielkim piecem.',
        'Наша база в горах – маленький пансион с огромной печью.',
        'Our base in the mountains is a small guesthouse with a huge stove.',
      ],
      [
        'Rosół jest dobrą *bazą* dla wielu zup.',
        'Бульон – хорошая основа для многих супов.',
        'Chicken broth is a good base for many soups.',
      ],
      [
        'Po obiedzie dzieci wracają do *bazy* pod stołem i nikogo tam nie wpuszczają.',
        'После обеда дети возвращаются на базу под столом и никого туда не пускают.',
        'After dinner the children go back to their base under the table and let nobody in.',
      ],
    ],
    [
      ['*baza* danych', 'база данных', 'a database'],
      ['*baza* wypadowa', 'отправная точка для вылазок', 'a base for trips'],
    ],
    [
      '«База отдыха» – ośrodek wypoczynkowy, а «оптовая база» – hurtownia.',
      'A holiday centre is an ośrodek wypoczynkowy and a wholesale depot is a hurtownia, not a baza.',
    ]
  ),
  zdecydować: page(
    [
      'Wybrać, co się zrobi. Zdecydować się na coś: wreszcie coś wybrać.',
      'Выбрать, как поступить. Zdecydować się na что-то – наконец на что-то решиться.',
      'To choose what to do. With się and na it means to make up your mind on something.',
    ],
    [
      ['ty *zdecyduj*', 'решай ты', 'you decide'],
      ['nie mogę się *zdecydować*', 'никак не могу определиться', 'I can’t make up my mind'],
      ['*zdecydowaliśmy*, że zostajemy', 'мы решили остаться', 'we decided to stay'],
      ['to *decyduje* o wyniku', 'это решает исход', 'that decides the result'],
      ['*zdecydowała* się na psa', 'она решилась завести собаку', 'she decided to get a dog'],
    ],
    [
      [
        'Zanim się *zdecydujesz* na to mieszkanie, posłuchaj, jak w nocy jeżdżą tramwaje.',
        'Прежде чем выбрать эту квартиру, послушай, как ночью ходят трамваи.',
        'Before you settle on that flat, listen to the trams at night.',
      ],
      [
        'O wszystkim w tym domu *decyduje* kot, my tylko płacimy rachunki.',
        'Всё в этом доме решает кот, мы только платим по счетам.',
        'The cat decides everything in this house, we just pay the bills.',
      ],
      [
        'Komisja *zdecyduje* o stypendiach w przyszłym tygodniu.',
        'Комиссия примет решение о стипендиях на следующей неделе.',
        'The committee will decide on the grants next week.',
      ],
    ],
    [
      ['*zdecydować* się na coś', 'решиться на что-то', 'to decide on something'],
      ['*decydować* o czymś', 'решать что-то', 'to have the say in something'],
    ],
    [
      'Решиться на что-то – zdecydować się na, с винительным. А «решить задачу» – rozwiązać, не zdecydować.',
      'To solve a problem is rozwiązać; zdecydować is only to decide.',
    ]
  ),
  oczekiwać: page(
    [
      'Uważać, że ktoś powinien coś zrobić, albo czekać na coś ważnego.',
      'Считать, что кто-то должен что-то сделать, или ждать чего-то. Требует родительного.',
      'To think somebody ought to do something, or to await something. It takes the genitive.',
    ],
    [
      ['*oczekuję* wyjaśnień', 'я жду объяснений', 'I expect an explanation'],
      ['czego *oczekujesz*?', 'чего ты ждёшь?', 'what do you expect?'],
      ['*oczekujemy* odpowiedzi', 'мы ожидаем ответа', 'we look forward to your reply'],
      ['nie *oczekiwała* cudów', 'она не ждала чудес', 'she didn’t expect miracles'],
      ['nie *oczekuj* zbyt wiele', 'не жди слишком многого', 'don’t expect too much'],
    ],
    [
      [
        'Klient *oczekuje*, że paczka dojdzie jutro, najlepiej wczoraj.',
        'Клиент ожидает, что посылка придёт завтра, а лучше вчера.',
        'The customer expects the parcel tomorrow, preferably yesterday.',
      ],
      [
        'Czego pan *oczekuje* od tej pracy?',
        'Чего вы ждёте от этой работы?',
        'What do you expect from this job?',
      ],
      [
        'Po tym przepisie *oczekiwałem* tortu, a wyszło coś do jedzenia łyżką.',
        'От этого рецепта я ждал торт, а получилось нечто, что едят ложкой.',
        'I expected a cake from that recipe and got something you eat with a spoon.',
      ],
    ],
    [
      [
        '*oczekiwać* od kogoś czegoś',
        'ждать чего-то от кого-то',
        'to expect something of somebody',
      ],
      ['*oczekiwać* na decyzję', 'ожидать решения', 'to await a decision'],
    ],
    [
      'Ждать автобус – czekać na autobus. Oczekiwać – «ожидать» чего-то от кого-то: oczekuję od ciebie pomocy.',
      'For waiting at a stop say czekać na; oczekiwać is to expect.',
    ]
  ),
  zmusić: page(
    [
      'Sprawić, że ktoś robi coś, czego nie chce.',
      'Добиться, чтобы кто-то делал то, чего не хочет.',
      'To make somebody do something they don’t want to do.',
    ],
    [
      ['*zmusić* kogoś do pracy', 'заставить кого-то работать', 'to make somebody work'],
      ['*zmuszam* się do ćwiczeń', 'я заставляю себя заниматься', 'I force myself to exercise'],
      ['nikt cię nie *zmusza*', 'никто тебя не заставляет', 'nobody is forcing you'],
      [
        'sytuacja *zmusiła* nas do zmian',
        'обстоятельства вынудили нас пойти на перемены',
        'circumstances forced us to make changes',
      ],
      ['nie *zmuszaj* go', 'не заставляй его', 'don’t force him'],
    ],
    [
      [
        'Brak prądu *zmusił* rodzinę do rozmowy przy świecach.',
        'Отключение света вынудило семью поговорить при свечах.',
        'The power cut forced the family to talk by candlelight.',
      ],
      [
        'Szarlotka nikogo nie *zmusza* do jedzenia, ona tylko patrzy.',
        'Шарлотка никого не заставляет есть, она просто смотрит.',
        'Szarlotka doesn’t force anybody to eat, she just looks.',
      ],
      [
        'Pana Rudka nic nie *zmusi* do wyjścia z domu przed południem.',
        'Рудека ничто не заставит выйти из дома до полудня.',
        'Nothing will make Rudek leave the house before noon.',
      ],
    ],
    [
      [
        '*zmusić* kogoś do czegoś',
        'заставить кого-то сделать что-то',
        'to force somebody into something',
      ],
      ['*zmusić* się do uśmiechu', 'заставить себя улыбнуться', 'to force a smile'],
    ],
    [
      '«Заставить сделать» – zmusić do и существительное от глагола: do sprzątania. Инфинитив здесь не ставят.',
      'Zmusić takes do with a noun: zmusić do sprzątania, not an infinitive.',
    ]
  ),
  wróg: page(
    [
      'Ktoś, kto jest przeciwko tobie i źle ci życzy.',
      'Тот, кто против тебя и желает тебе зла. В шутку – всё, что очень мешает.',
      'Somebody who is against you and wishes you harm. Jokingly, anything that stands in your way.',
    ],
    [
      ['*wróg* publiczny numer jeden', 'враг общества номер один', 'public enemy number one'],
      ['narobić sobie *wrogów*', 'нажить себе врагов', 'to make enemies'],
      ['pokonać *wroga*', 'победить врага', 'to defeat the enemy'],
      ['walka z *wrogiem*', 'борьба с врагом', 'the fight against the enemy'],
      ['*wrogowie* się pogodzili', 'враги помирились', 'the enemies made it up'],
    ],
    [
      [
        'W filmie bohater przez dwie godziny ściga swojego *wroga*.',
        'В фильме герой два часа гонится за своим врагом.',
        'In the film the hero spends two hours chasing his enemy.',
      ],
      [
        'Pośpiech to *wróg* dobrego ciasta.',
        'Спешка – враг хорошего теста.',
        'Haste is the enemy of a good cake.',
      ],
      [
        'Mole są *wrogami* mojego swetra i na razie prowadzą.',
        'Моль – враг моего свитера, и пока она ведёт в счёте.',
        'Moths are the enemies of my jumper, and so far they are winning.',
      ],
    ],
    [
      ['największy *wróg*', 'злейший враг', 'the worst enemy'],
      ['śmiertelny *wróg*', 'заклятый враг', 'a sworn enemy'],
    ],
    [
      '«Враждебный» по-польски wrogi: wrogie spojrzenie. А в именительном пишется wróg, с ó, но wroga, wrogowie – уже с o.',
      'The vowel changes: wróg, but wroga, wrogowie.',
    ]
  ),
  gazeta: page(
    [
      'Papier z wiadomościami, który wychodzi codziennie albo co tydzień.',
      'Листы с новостями, выходящие каждый день или раз в неделю. Бывают и в интернете.',
      'Printed or online news that comes out daily or weekly.',
    ],
    [
      ['czytać *gazetę*', 'читать газету', 'to read the paper'],
      ['artykuł w *gazecie*', 'статья в газете', 'an article in the paper'],
      ['kiosk z *gazetami*', 'газетный киоск', 'a newspaper kiosk'],
      ['piszą o tym w *gazetach*', 'об этом пишут в газетах', 'it’s in the papers'],
      ['stos starych *gazet*', 'стопка старых газет', 'a pile of old newspapers'],
    ],
    [
      [
        'O nowym rondzie napisała nawet lokalna *gazeta*.',
        'О новой круговой развязке написала даже местная газета.',
        'Even the local paper wrote about the new roundabout.',
      ],
      [
        '*Gazeta* leży na wycieraczce i moknie, bo nikt nie chce zejść po nią w kapciach.',
        'Газета лежит на коврике и мокнет: никому не хочется спускаться за ней в тапках.',
        'The paper is getting wet on the doormat because nobody wants to go down for it in slippers.',
      ],
      [
        'Możesz mi kupić po drodze *gazetę* z programem telewizyjnym?',
        'Купишь мне по дороге газету с телепрограммой?',
        'Could you get me a paper with the TV listings on your way?',
      ],
    ],
    [
      ['*gazeta* codzienna', 'ежедневная газета', 'a daily paper'],
      ['*gazeta* lokalna', 'местная газета', 'a local paper'],
    ]
  ),
  energia: page(
    [
      'Siła do działania. Także prąd i ciepło, za które płaci się rachunki.',
      'Силы, чтобы что-то делать. А ещё электричество и тепло, за которые приходят счета.',
      'The strength to do things. Also the power and heat you get bills for.',
    ],
    [
      ['mieć dużo *energii*', 'быть полным сил', 'to have lots of energy'],
      ['oszczędzać *energię*', 'экономить энергию', 'to save energy'],
      ['tryskać *energią*', 'излучать энергию', 'to be bursting with energy'],
      ['ceny *energii*', 'цены на электричество', 'energy prices'],
      ['*energia* ze słońca', 'солнечная энергия', 'solar energy'],
    ],
    [
      [
        'Po obiedzie cała moja *energia* idzie na trawienie.',
        'После обеда вся моя энергия уходит на пищеварение.',
        'After lunch all my energy goes into digesting.',
      ],
      [
        'Żeby oszczędzać *energię*, gaście światło w pustych pokojach.',
        'Чтобы экономить электричество, выключайте свет в пустых комнатах.',
        'To save energy, turn off the lights in empty rooms.',
      ],
      [
        'Bociana wróciła z urlopu pełna *energii* i od ósmej ćwiczy gamy.',
        'Бочана вернулась из отпуска полная сил и с восьми утра поёт гаммы.',
        'Bociana came back from holiday full of energy and has been singing scales since eight.',
      ],
    ],
    [
      ['pełen *energii*', 'полный энергии', 'full of energy'],
      ['*energia* odnawialna', 'возобновляемая энергия', 'renewable energy'],
    ]
  ),
  'do widzenia': page(
    [
      'Tak się żegnasz z kimś, komu mówisz pan albo pani.',
      'Вежливое прощание, особенно с теми, с кем ты на «вы».',
      'A polite goodbye, especially to people you call pan or pani.',
    ],
    [
      ['*do widzenia* pani', 'до свидания (женщине)', 'goodbye, madam'],
      ['no to *do widzenia*', 'ну, до свидания', 'well, goodbye then'],
      ['*do widzenia*, miłego dnia', 'до свидания, хорошего дня', 'goodbye, have a nice day'],
      ['*do widzenia*, do jutra', 'до свидания, до завтра', 'goodbye, see you tomorrow'],
    ],
    [
      [
        'Dziękuję za pomoc, *do widzenia*!',
        'Спасибо за помощь, до свидания!',
        'Thank you for your help, goodbye!',
      ],
      [
        'Pan Rudek mówi gościom *do widzenia* już od progu, na wszelki wypadek.',
        'Рудек говорит гостям «до свидания» прямо с порога, на всякий случай.',
        'Rudek says goodbye to guests right at the door as they arrive, just in case.',
      ],
      [
        'Sprzedawczyni odpowiedziała „*do widzenia*” i dopiero wtedy zauważyłem, że nie mam siatki.',
        'Продавщица ответила «до свидания», и только тогда я заметил, что забыл пакет.',
        'The shop assistant said goodbye, and only then did I notice I hadn’t got my bag.',
      ],
    ],
    [
      ['powiedzieć *do widzenia*', 'попрощаться', 'to say goodbye'],
      ['*do widzenia* państwu', 'всего доброго (группе)', 'goodbye, everyone'],
    ],
    [
      'Друзьям скорее cześć, pa; do widzenia – для официального «вы».',
      'With friends say cześć or pa; do widzenia is for pan and pani.',
    ]
  ),
  społeczny: page(
    [
      'Taki, który dotyczy ludzi razem, a nie jednej osoby.',
      'Касающийся общества, многих людей сразу, а не одного человека.',
      'Concerning society, people together rather than one person.',
    ],
    [
      ['ważny problem *społeczny*', 'важная социальная проблема', 'an important social problem'],
      ['pomoc *społeczna*', 'социальная помощь', 'social welfare'],
      ['ubezpieczenie *społeczne*', 'социальное страхование', 'social insurance'],
      ['na tle *społecznym*', 'на социальной почве', 'on social grounds'],
      [
        'ze *społecznego* punktu widzenia',
        'с общественной точки зрения',
        'from a social point of view',
      ],
    ],
    [
      [
        'W gazecie piszą o ważnych problemach *społecznych*, na przykład o samotności.',
        'В газете пишут о важных социальных проблемах, например об одиночестве.',
        'The paper writes about important social problems, such as loneliness.',
      ],
      [
        'Karolina robi w radiu audycję o kampaniach *społecznych*.',
        'Каролина делает на радио передачу о социальной рекламе.',
        'Karolina makes a radio programme about public awareness campaigns.',
      ],
      [
        'Sąsiad pełni funkcję *społeczną*: wie, kto, z kim i o której.',
        'Сосед выполняет общественную функцию: знает, кто, с кем и во сколько.',
        'Our neighbour performs a social function: he knows who, with whom and at what time.',
      ],
    ],
    [
      ['opieka *społeczna*', 'социальная служба', 'social care'],
      ['kampania *społeczna*', 'социальная кампания', 'a public awareness campaign'],
    ],
    [
      'Соцсети – media społecznościowe, а не społeczne. Дом престарелых – dom pomocy społecznej.',
      'Social media are media społecznościowe.',
    ]
  ),
  sekunda: page(
    [
      'Bardzo krótki czas. W rozmowie: chwilka.',
      'Шестидесятая часть минуты, а в разговоре – просто «минутка».',
      'A sixtieth of a minute, or in talk just a moment.',
    ],
    [
      ['za *sekundę* wracam', 'я мигом', 'I’ll be back in a second'],
      ['ani *sekundy* dłużej', 'ни секунды дольше', 'not a second longer'],
      ['w ciągu kilku *sekund*', 'за несколько секунд', 'within a few seconds'],
      ['spóźnił się o dwie *sekundy*', 'он опоздал на две секунды', 'he was two seconds late'],
      ['czas liczony w *sekundach*', 'время, которое считают секундами', 'time counted in seconds'],
    ],
    [
      [
        'Masz *sekundę*? Chcę cię o coś zapytać.',
        'Есть секундка? Хочу кое о чём спросить.',
        'Have you got a second? I want to ask you something.',
      ],
      [
        'Mikrofalówka liczy ostatnie *sekundy* tak wolno, że zdążę zgłodnieć drugi raz.',
        'Микроволновка отсчитывает последние секунды так медленно, что я успеваю проголодаться ещё раз.',
        'The microwave counts down the last seconds so slowly that I have time to get hungry all over again.',
      ],
      [
        'Zawodnik wygrał o jedną setną *sekundy*.',
        'Спортсмен выиграл одну сотую секунды.',
        'The competitor won by a hundredth of a second.',
      ],
    ],
    [
      ['ułamek *sekundy*', 'доля секунды', 'a split second'],
      ['co do *sekundy*', 'секунда в секунду', 'to the second'],
    ]
  ),
  raport: page(
    [
      'Dokument, w którym opisuje się, co się stało albo co zrobiono.',
      'Документ о том, что было сделано или произошло, для начальства или для всех.',
      'A document saying what was done or what happened, for a boss or the public.',
    ],
    [
      ['złożyć *raport*', 'подать отчёт', 'to submit a report'],
      ['dane z *raportu*', 'данные из отчёта', 'figures from the report'],
      ['błąd w *raporcie*', 'ошибка в отчёте', 'a mistake in the report'],
      ['przeczytać dwa *raporty*', 'прочитать два отчёта', 'to read two reports'],
      ['zająć się *raportem*', 'заняться отчётом', 'to get on with the report'],
    ],
    [
      [
        '*Raport* ma sto stron, a wniosek mieści się w jednym zdaniu.',
        'В отчёте сто страниц, а вывод умещается в одно предложение.',
        'The report is a hundred pages long and its conclusion fits into one sentence.',
      ],
      [
        'Proszę wysłać *raport* do końca tygodnia.',
        'Пришлите, пожалуйста, отчёт до конца недели.',
        'Please send the report by the end of the week.',
      ],
      [
        'Dzieci złożyły *raport*: wazon stłukł się sam.',
        'Дети отчитались: ваза разбилась сама.',
        'The children have made their report: the vase broke all by itself.',
      ],
    ],
    [
      ['*raport* roczny', 'годовой отчёт', 'an annual report'],
      ['zdać *raport*', 'доложить', 'to report back'],
    ],
    [
      'Обычный рабочий отчёт чаще sprawozdanie или raport; счёт за траты – rozliczenie.',
      'A statement of expenses is rozliczenie, not raport.',
    ]
  ),
  wszelki: page(
    [
      'Każdy możliwy. Słowo dość oficjalne, znane z „na wszelki wypadek”.',
      'Все какие только есть. Слово книжное, но «на всякий случай» говорят все.',
      'All there might be. A formal word, but na wszelki wypadek is everyday.',
    ],
    [
      ['za *wszelką* cenę', 'любой ценой', 'at all costs'],
      ['ponad *wszelką* wątpliwość', 'вне всякого сомнения', 'beyond all doubt'],
      ['*wszelkie* prawa zastrzeżone', 'все права защищены', 'all rights reserved'],
      ['bez *wszelkich* opłat', 'без всяких сборов', 'free of any charges'],
    ],
    [
      [
        '*Wszelkie* pytania proszę kierować do sekretariatu.',
        'Со всеми вопросами обращайтесь в секретариат.',
        'Please address any questions to the office.',
      ],
      [
        'Pan Rudek za *wszelką* cenę unikał zebrania i poszedł nawet na spacer.',
        'Рудек любой ценой избегал собрания и даже пошёл гулять.',
        'Rudek avoided the meeting at all costs and even went for a walk.',
      ],
      [
        'Teodor sprawdził *wszelkie* możliwości i wybrał tę z tabelką.',
        'Теодор проверил все возможные варианты и выбрал тот, что с таблицей.',
        'Teodor checked every possibility and picked the one with a chart.',
      ],
    ],
    [
      ['na *wszelki* wypadek', 'на всякий случай', 'just in case'],
      ['*wszelkiego* rodzaju', 'всякого рода', 'all sorts of'],
    ],
    [
      '«Всякое бывает» – różnie bywa. Wszelki не заменяет «каждый» в обычной речи: каждый день – każdy dzień.',
      'For “every day” say każdy dzień; wszelki means “any kind of”.',
    ]
  ),
  sporo: page(
    [
      'Więcej niż trochę, choć jeszcze nie ogromnie dużo.',
      'Больше, чем «немного», хотя и не очень уж много. С родительным.',
      'More than a little, though not enormously much. It takes the genitive.',
    ],
    [
      ['*sporo* pracy', 'немало работы', 'quite a bit of work'],
      ['*sporo* ludzi', 'довольно много народу', 'quite a few people'],
      ['*sporo* się nauczyłem', 'я многому научился', 'I learnt quite a lot'],
      ['*sporo* za drogo', 'слишком уж дорого', 'a good deal too expensive'],
      ['*sporo* wcześniej', 'заметно раньше', 'a good while earlier'],
    ],
    [
      [
        'Na przystanku stało *sporo* osób, a autobusu nie było widać.',
        'На остановке стояло довольно много людей, а автобуса не было видно.',
        'Quite a few people were waiting at the stop and there was no bus in sight.',
      ],
      [
        'Od kiedy piekę sama, wydaję *sporo* mniej na słodycze i sporo więcej na masło.',
        'С тех пор как я пеку сама, на сладости уходит гораздо меньше, а на масло – гораздо больше.',
        'Since I started baking, I spend far less on sweets and far more on butter.',
      ],
      [
        'Masz *sporo* racji, ale i tak kupię ten namiot.',
        'Во многом твоя правда, но палатку я всё равно куплю.',
        'You have a point, but I’m buying that tent anyway.',
      ],
    ],
    [
      ['*sporo* czasu', 'немало времени', 'quite a while'],
      ['*sporo* mniej', 'гораздо меньше', 'a lot less'],
    ],
    [
      'После sporo – родительный, а глагол в единственном числе: sporo ludzi przyszło.',
      'It takes the genitive and a singular verb: sporo ludzi przyszło.',
    ]
  ),
};
