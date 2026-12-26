import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  alfa: page(
    [
      'Pierwsza litera greckiego alfabetu. Także ktoś, kto rządzi w grupie.',
      'Первая греческая буква, а ещё тот, кто в группе главный.',
      'The first Greek letter, and also the one in charge of a group.',
    ],
    [
      ['od *alfy* do omegi', 'от и до', 'from A to Z'],
      ['nie jestem *alfą* i omegą', 'я не всезнайка', 'I don’t know everything'],
      ['samiec *alfa*', 'альфа-самец', 'an alpha male'],
      ['wersja *alfa*', 'альфа-версия', 'an alpha version'],
      [
        'oznaczmy ten kąt przez *alfę*',
        'обозначим этот угол буквой альфа',
        'let’s call this angle alpha',
      ],
    ],
    [
      [
        'Znam ten przepis od *alfy* do omegi, możesz pytać o każdy gram.',
        'Я знаю этот рецепт от и до, спрашивай про каждый грамм.',
        'I know this recipe inside out, you can ask about every gram.',
      ],
      [
        'Szef uważa się za *alfę* i omegę, a nie umie włączyć ekspresu.',
        'Начальник считает, что знает всё на свете, а сам не может включить кофемашину.',
        'The boss thinks he knows everything, yet he can’t turn on the coffee machine.',
      ],
      [
        'To dopiero wersja *alfa*, więc aplikacja ma prawo się zawieszać.',
        'Это пока только альфа-версия, так что приложению можно зависать.',
        'It’s only the alpha version, so the app is allowed to freeze.',
      ],
    ],
    [
      ['*alfa* i omega', 'знаток всего на свете', 'a know-all'],
      ['promieniowanie *alfa*', 'альфа-излучение', 'alpha radiation'],
    ],
    [
      'По-русски «альфа и омега» – это самое главное в чём-то, а польское alfa i omega – чаще человек, который всё знает.',
      'In Polish alfa i omega is usually a person, somebody who knows everything, not the beginning and the end.',
    ]
  ),
  zapowiadać: page(
    [
      'Mówić wcześniej, że coś będzie. Albo być znakiem, że to nadchodzi.',
      'Заранее сообщить, что что-то будет, или быть приметой этого.',
      'To say in advance that something is coming, or to be a sign of it.',
    ],
    [
      ['*zapowiadają* deszcz', 'обещают дождь', 'they’re forecasting rain'],
      ['*zapowiedział*, że wróci', 'он предупредил, что вернётся', 'he said he would be back'],
      ['*zapowiada* się ciekawie', 'обещает быть интересно', 'it promises to be interesting'],
      [
        '*zapowiedz* się, zanim wpadniesz',
        'предупреди, прежде чем заходить',
        'let me know before you drop in',
      ],
      ['*zapowiem* następną piosenkę', 'я объявлю следующую песню', 'I’ll introduce the next song'],
    ],
    [
      [
        'Karolina *zapowiada* piosenki w radiu takim głosem, jakby rozdawała prezenty.',
        'Каролина объявляет песни на радио таким голосом, будто раздаёт подарки.',
        'Karolina introduces songs on the radio as if she were handing out presents.',
      ],
      [
        'Dzień *zapowiadał* się spokojnie, a potem zadzwonił domofon.',
        'День обещал быть спокойным, а потом зазвонил домофон.',
        'It promised to be a quiet day, and then the entryphone rang.',
      ],
      [
        'Szef *zapowiedział* podwyżki. Nie dodał, że chodzi o kawę z automatu.',
        'Начальник объявил о повышении. Он не уточнил, что речь о кофе из автомата.',
        'The boss announced a rise. He didn’t add that he meant the vending machine coffee.',
      ],
    ],
    [
      ['*zapowiada* się świetnie', 'всё обещает быть отлично', 'it looks very promising'],
      ['*zapowiedzieć* kontrolę', 'предупредить о проверке', 'to announce an inspection'],
    ]
  ),
  dział: page(
    [
      'Część firmy, sklepu albo gazety, która zajmuje się jedną sprawą.',
      'Часть фирмы, магазина или газеты, где занимаются чем-то одним.',
      'A part of a company, shop or paper that deals with one thing.',
    ],
    [
      ['*dział* kadr', 'отдел кадров', 'the HR department'],
      ['kierownik *działu*', 'начальник отдела', 'the head of department'],
      ['pracuję w *dziale* sprzedaży', 'я работаю в отделе продаж', 'I work in sales'],
      ['sklep ma nowe *działy*', 'в магазине новые отделы', 'the shop has new departments'],
      [
        'współpraca między *działami*',
        'сотрудничество между отделами',
        'cooperation between departments',
      ],
    ],
    [
      [
        'W którym *dziale* znajdę baterie?',
        'В каком отделе у вас батарейки?',
        'Which section are the batteries in?',
      ],
      [
        'Teodora przenieśli do innego *działu*, więc po kolei przeniósł tam dwanaście segregatorów.',
        'Теодора перевели в другой отдел, и он по очереди перетащил туда двенадцать папок.',
        'Teodor was moved to another department, so he carried twelve binders over, one by one.',
      ],
      [
        'Nasz *dział* siedzi tam, gdzie kończy się zasięg.',
        'Наш отдел сидит там, где кончается связь.',
        'Our department sits where the phone signal ends.',
      ],
    ],
    [
      ['*dział* obsługi klienta', 'отдел обслуживания клиентов', 'the customer service department'],
      ['*dział* spożywczy', 'продуктовый отдел', 'the food section'],
    ],
    [
      'Раздел в газете, на сайте или в магазине – dział, а глава или раздел в книге – rozdział.',
      'A section of a paper, website or shop is a dział; a chapter of a book is a rozdział.',
    ]
  ),
  zapalenie: page(
    [
      'Choroba, przy której jakieś miejsce w ciele boli i jest czerwone albo gorące.',
      'Когда какое-то место в теле болит, краснеет или горит: горло, ухо, лёгкие.',
      'When some part of the body hurts and turns red or hot.',
    ],
    [
      ['*zapalenie* płuc', 'воспаление лёгких', 'pneumonia'],
      ['objawy *zapalenia* gardła', 'признаки воспаления горла', 'symptoms of a throat infection'],
      ['z *zapaleniem* ucha', 'с воспалением уха', 'with an ear infection'],
      ['po *zapaleniu* oskrzeli', 'после бронхита', 'after bronchitis'],
      ['częste *zapalenia* uszu', 'частые отиты', 'frequent ear infections'],
    ],
    [
      [
        'Z *zapaleniem* ucha nie powinno się chodzić na basen.',
        'С воспалением уха не стоит ходить в бассейн.',
        'You shouldn’t go swimming with an ear infection.',
      ],
      [
        'Po *zapaleniu* płuc trzeba porządnie odpocząć.',
        'После воспаления лёгких нужно как следует отдохнуть.',
        'You need a proper rest after pneumonia.',
      ],
      [
        'Czy te krople są na *zapalenie* spojówek?',
        'Эти капли – от конъюнктивита?',
        'Are these drops for conjunctivitis?',
      ],
    ],
    [
      ['*zapalenie* gardła', 'воспаление горла', 'a throat infection'],
      ['ostre *zapalenie*', 'острое воспаление', 'an acute inflammation'],
    ],
    [
      'Zapalenie – это и «зажигание» свечи, но зажигание в машине – zapłon.',
      'Zapalenie can also be the lighting of a candle, but a car’s ignition is zapłon.',
    ]
  ),
  prokuratura: page(
    [
      'Urząd, który prowadzi śledztwa i oskarża przed sądem.',
      'Орган, который ведёт следствие и выступает с обвинением в суде.',
      'The office that runs investigations and brings charges in court.',
    ],
    [
      [
        'rzecznik *prokuratury*',
        'представитель прокуратуры',
        'a spokesperson for the prosecutor’s office',
      ],
      ['zawiadomić *prokuraturę*', 'сообщить в прокуратуру', 'to notify the prosecutor'],
      [
        'sprawa trafiła do *prokuratury*',
        'дело передали в прокуратуру',
        'the case went to the prosecutor',
      ],
      ['pracować w *prokuraturze*', 'работать в прокуратуре', 'to work at the prosecutor’s office'],
      [
        'tym zajmuje się *prokuratura*',
        'этим занимается прокуратура',
        'the prosecutor is dealing with it',
      ],
    ],
    [
      [
        '*Prokuratura* umorzyła postępowanie z braku dowodów.',
        'Прокуратура прекратила дело за недостатком доказательств.',
        'The prosecutor dropped the case for lack of evidence.',
      ],
      [
        'O podejrzeniu oszustwa można zawiadomić policję albo *prokuraturę*.',
        'О подозрении в мошенничестве можно сообщить в полицию или прокуратуру.',
        'You can report a suspected fraud to the police or the prosecutor.',
      ],
      [
        'Teodor oglądał serial, w którym *prokuratura* przez dwa odcinki szukała jednej faktury.',
        'Теодор смотрел сериал, где прокуратура две серии искала один счёт.',
        'Teodor watched a series where the prosecutors spent two episodes looking for one invoice.',
      ],
    ],
    [
      ['*prokuratura* rejonowa', 'районная прокуратура', 'the district prosecutor’s office'],
      ['śledztwo *prokuratury*', 'следствие прокуратуры', 'a prosecutor’s investigation'],
    ]
  ),
  stadion: page(
    [
      'Duży teren z boiskiem i miejscami dla widzów.',
      'Большое спортивное поле с трибунами вокруг.',
      'A large sports ground with stands around it.',
    ],
    [
      ['iść na *stadion*', 'идти на стадион', 'to go to the stadium'],
      ['trybuny *stadionu*', 'трибуны стадиона', 'the stadium stands'],
      ['czekać przed *stadionem*', 'ждать перед стадионом', 'to wait outside the stadium'],
      ['koncert na *stadionie*', 'концерт на стадионе', 'a stadium concert'],
      ['nowoczesne *stadiony*', 'современные стадионы', 'modern stadiums'],
    ],
    [
      [
        'Obok naszego bloku budują nowy *stadion*.',
        'Рядом с нашим домом строят новый стадион.',
        'They’re building a new stadium next to our block.',
      ],
      [
        'Spotkajmy się przed *stadionem*, przy wejściu numer trzy.',
        'Давай встретимся перед стадионом, у третьего входа.',
        'Let’s meet outside the stadium, at entrance three.',
      ],
      [
        'Pan Rudek mieszka przy *stadionie* i poznaje wynik meczu po samym hałasie.',
        'Рудек живёт у стадиона и узнаёт счёт матча по одному только шуму.',
        'Rudek lives by the stadium and can tell the score from the noise alone.',
      ],
    ],
    [
      ['*stadion* olimpijski', 'олимпийский стадион', 'an Olympic stadium'],
      ['mecz na *stadionie*', 'матч на стадионе', 'a match at the stadium'],
    ]
  ),
  agresywny: page(
    [
      'Taki, który łatwo atakuje – słowem albo siłą.',
      'Тот, кто чуть что нападает – словами или силой.',
      'Quick to attack, in words or with force.',
    ],
    [
      ['*agresywne* zachowanie', 'агрессивное поведение', 'aggressive behaviour'],
      ['*agresywna* reklama', 'агрессивная реклама', 'aggressive advertising'],
      ['mówić *agresywnym* tonem', 'говорить агрессивным тоном', 'to speak in an aggressive tone'],
      ['*agresywni* kierowcy', 'агрессивные водители', 'aggressive drivers'],
      ['nie bądź taki *agresywny*', 'не будь таким агрессивным', 'don’t be so aggressive'],
    ],
    [
      [
        'Kiedy ktoś mówi do mnie *agresywnym* tonem, po prostu kończę rozmowę.',
        'Когда со мной говорят агрессивно, я просто заканчиваю разговор.',
        'When somebody takes an aggressive tone with me, I simply end the conversation.',
      ],
      [
        'Teodor nie znosi *agresywnej* reklamy, zwłaszcza tej, która krzyczy o pralkach.',
        'Теодор терпеть не может агрессивную рекламу, особенно ту, что орёт про стиральные машины.',
        'Teodor can’t stand aggressive adverts, especially the ones shouting about washing machines.',
      ],
      [
        'Na tej drodze często zdarzają się *agresywni* kierowcy.',
        'На этой дороге часто попадаются агрессивные водители.',
        'You often come across aggressive drivers on this road.',
      ],
    ],
    [
      ['*agresywny* styl jazdy', 'агрессивный стиль вождения', 'an aggressive driving style'],
      ['*agresywny* pies', 'агрессивная собака', 'an aggressive dog'],
    ]
  ),
  niedobrze: page(
    [
      'Nie tak, jak powinno być. „Jest mi niedobrze” – zaraz mogę zwymiotować.',
      'Не так, как надо. А jest mi niedobrze значит «меня тошнит».',
      'Not as it should be. Jest mi niedobrze means “I feel sick”.',
    ],
    [
      ['to *niedobrze*', 'это плохо', 'that’s not good'],
      ['jest mi *niedobrze*', 'меня тошнит', 'I feel sick'],
      ['*niedobrze* to wygląda', 'выглядит это неважно', 'it doesn’t look good'],
      [
        '*niedobrze*, że nikt nie dzwoni',
        'плохо, что никто не звонит',
        'it’s bad that nobody’s calling',
      ],
    ],
    [
      [
        'Od czytania w autobusie robi mi się *niedobrze*.',
        'От чтения в автобусе меня начинает тошнить.',
        'Reading on the bus makes me feel sick.',
      ],
      [
        '*Niedobrze* się stało, że nikt nas nie uprzedził.',
        'Нехорошо вышло, что нас никто не предупредил.',
        'It’s a pity nobody warned us.',
      ],
      [
        'Router mruga na czerwono. To chyba *niedobrze*, prawda?',
        'Роутер мигает красным. Это ведь плохой знак, да?',
        'The router is blinking red. That’s not good, is it?',
      ],
    ],
    [
      ['*niedobrze* mi', 'мне нехорошо', 'I feel sick'],
      ['to *niedobrze* wróży', 'это не к добру', 'that doesn’t bode well'],
    ],
    [
      'Если тошнит, говорят jest mi niedobrze; источник тошноты – с od: niedobrze mi od jazdy.',
      'For nausea say jest mi niedobrze; its cause takes od: niedobrze mi od jazdy.',
    ]
  ),
  bestia: page(
    [
      'Duże, groźne zwierzę. Żartem też ktoś sprytny albo straszny.',
      'Крупный страшный зверь, а в шутку – кто-то ловкий или вредный.',
      'A large fierce animal; jokingly, someone cunning or terrible.',
    ],
    [
      ['ta *bestia* gryzie', 'этот зверь кусается', 'that beast bites'],
      ['oswoić *bestię*', 'приручить чудовище', 'to tame the beast'],
      ['ryk *bestii*', 'рёв зверя', 'the roar of the beast'],
      ['Piękna i *Bestia*', '«Красавица и чудовище»', 'Beauty and the Beast'],
      ['bajki o *bestiach*', 'сказки о чудовищах', 'tales about beasts'],
    ],
    [
      [
        'W tej bajce dziewczyna oswaja *bestię* dobrym słowem.',
        'В этой сказке девушка приручает чудовище добрым словом.',
        'In this fairy tale a girl tames the beast with kind words.',
      ],
      [
        'Nasz stary odkurzacz to prawdziwa *bestia*: wciąga nawet firanki.',
        'Наш старый пылесос – настоящий зверь: засасывает даже занавески.',
        'Our old vacuum cleaner is a real beast: it even swallows the curtains.',
      ],
      [
        'Sprytna *bestia* z tego psa: dobrze wie, gdzie leżą parówki.',
        'Хитрая бестия этот пёс: прекрасно знает, где лежат сосиски.',
        'A crafty devil, that dog: he knows exactly where the sausages are.',
      ],
    ],
    [
      ['dzika *bestia*', 'дикий зверь', 'a wild beast'],
      ['sprytna *bestia*', 'хитрая бестия', 'a crafty devil'],
    ]
  ),
  uświadomić: page(
    [
      'Sprawić, że ktoś wreszcie coś rozumie. „Uświadomić sobie” – samemu to zrozumieć.',
      'Сделать так, чтобы человек понял. А uświadomić sobie – осознать самому.',
      'To make someone see something; with sobie, to realise it yourself.',
    ],
    [
      ['*uświadomić* sobie błąd', 'осознать ошибку', 'to realise your mistake'],
      [
        '*uświadomiłem* sobie, która jest godzina',
        'до меня дошло, который час',
        'it hit me what time it was',
      ],
      ['*uświadom* mu to delikatnie', 'объясни ему это деликатно', 'break it to him gently'],
      [
        '*uświadomili* nam ryzyko',
        'нам объяснили, чем это грозит',
        'they made us aware of the risk',
      ],
      ['nagle sobie *uświadomisz*', 'вдруг до тебя дойдёт', 'it will suddenly dawn on you'],
    ],
    [
      [
        'Na lotnisku *uświadomiłam* sobie, że paszport został w drugiej torbie.',
        'В аэропорту до меня дошло, что паспорт остался в другой сумке.',
        'At the airport I realised that my passport was in my other bag.',
      ],
      [
        'Ktoś musi *uświadomić* panu Rudkowi, że radio da się ściszyć.',
        'Кто-то должен объяснить Рудеку, что радио можно сделать тише.',
        'Somebody has to make Rudek aware that a radio can be turned down.',
      ],
      [
        'Ta rozmowa *uświadomiła* mi, jak mało wiem o podatkach.',
        'Этот разговор показал мне, как мало я знаю о налогах.',
        'That conversation made me see how little I know about taxes.',
      ],
    ],
    [
      ['*uświadomić* sobie, że…', 'осознать, что…', 'to realise that…'],
      [
        '*uświadomić* komuś problem',
        'донести до кого-то проблему',
        'to make someone see a problem',
      ],
    ],
    [
      '«Осознать» – обязательно с sobie: uświadomiłem sobie. Без sobie это «объяснить другому», кому – в дательном.',
      'To realise is uświadomić sobie; without sobie it means making somebody else see.',
    ]
  ),
  trudność: page(
    [
      'To, przez co coś nie idzie łatwo.',
      'То, из-за чего что-то даётся нелегко.',
      'Whatever stops something from being easy.',
    ],
    [
      [
        'mieć *trudności* w szkole',
        'испытывать трудности в школе',
        'to have difficulties at school',
      ],
      ['z *trudnością*', 'с трудом', 'with difficulty'],
      ['mimo *trudności*', 'несмотря на трудности', 'despite the difficulties'],
      [
        'nie zrażać się *trudnościami*',
        'не пасовать перед трудностями',
        'not to be put off by difficulties',
      ],
      ['opowiadać o *trudnościach*', 'рассказывать о трудностях', 'to talk about the difficulties'],
    ],
    [
      [
        'Z *trudnością* zamknąłem walizkę, bo wiozę mamie trzy słoiki ogórków.',
        'Я с трудом закрыл чемодан: везу маме три банки огурцов.',
        'I could hardly shut my suitcase: I’m taking my mum three jars of gherkins.',
      ],
      [
        'Proszę dać znać, jeśli będą *trudności* z logowaniem.',
        'Дайте знать, если будут проблемы со входом.',
        'Let us know if you have any trouble logging in.',
      ],
      [
        'Bez *trudności* znalazłam wasz nowy adres.',
        'Я без труда нашла ваш новый адрес.',
        'I found your new address without any difficulty.',
      ],
    ],
    [
      ['pokonać *trudności*', 'преодолеть трудности', 'to overcome difficulties'],
      ['sprawiać komuś *trudność*', 'даваться кому-то с трудом', 'to be hard for someone'],
    ],
    [
      'Трудности с чем-то – z и творительный: trudności z zasypianiem. А «с трудом» чаще всего z trudem.',
      'Trouble with something takes z and the instrumental: trudności z zasypianiem. “With difficulty” is most often z trudem.',
    ]
  ),
  naczynie: page(
    [
      'Garnek, miska, szklanka i podobne rzeczy na jedzenie albo płyny.',
      'Всё, во что кладут еду и наливают питьё: кастрюля, миска, стакан.',
      'A pot, bowl, glass or anything else that holds food or drink.',
    ],
    [
      ['zmywać *naczynia*', 'мыть посуду', 'to do the washing-up'],
      ['płyn do *naczyń*', 'средство для мытья посуды', 'washing-up liquid'],
      ['szafka z *naczyniami*', 'шкафчик с посудой', 'the crockery cupboard'],
      ['w szklanym *naczyniu*', 'в стеклянной посуде', 'in a glass dish'],
      ['żaroodporne *naczynie*', 'жаропрочная форма', 'an ovenproof dish'],
    ],
    [
      [
        'Czy to *naczynie* można wstawić do piekarnika?',
        'Эту посуду можно ставить в духовку?',
        'Can this dish go in the oven?',
      ],
      [
        'Skończył się płyn do *naczyń*, kup po drodze.',
        'Закончилось средство для посуды, купи по пути.',
        'We’re out of washing-up liquid, get some on your way.',
      ],
      [
        'Do jajecznicy z trzech jajek Teodor użył dziewięciu *naczyń*.',
        'На яичницу из трёх яиц Теодор извёл девять предметов посуды.',
        'Teodor used nine dishes to scramble three eggs.',
      ],
    ],
    [
      ['*naczynia* kuchenne', 'кухонная посуда', 'kitchenware'],
      ['*naczynie* do zapiekania', 'форма для запекания', 'a baking dish'],
    ],
    [
      '«Посуда» – это naczynia, во множественном числе; одно naczynie – это один сосуд или форма.',
      'The crockery as a whole is naczynia; a single naczynie is one dish or vessel.',
    ]
  ),
  ciastko: page(
    [
      'Mała słodka rzecz do kawy: kruche albo z kremem.',
      'Маленькое сладкое к кофе: печенье или пирожное.',
      'A small sweet thing to have with coffee, a biscuit or a pastry.',
    ],
    [
      ['upiec *ciastka*', 'испечь печенье', 'to bake biscuits'],
      ['paczka *ciastek*', 'пачка печенья', 'a packet of biscuits'],
      ['kawałek *ciastka*', 'кусочек пирожного', 'a bit of pastry'],
      ['z *ciastkiem* w ręku', 'с печеньем в руке', 'biscuit in hand'],
      ['okruchy po *ciastkach*', 'крошки от печенья', 'biscuit crumbs'],
    ],
    [
      [
        'Szarlotka upiekła *ciastka* dla całej klatki i schowała trzy dla siebie.',
        'Шарлотка напекла печенья на весь подъезд и три штуки припрятала себе.',
        'Szarlotka baked biscuits for the whole stairwell and hid three for herself.',
      ],
      [
        'Masz ochotę na *ciastko* do herbaty?',
        'Хочешь печенье к чаю?',
        'Fancy a biscuit with your tea?',
      ],
      [
        'Paczka *ciastek* żyje w naszym biurze średnio cztery minuty.',
        'Пачка печенья живёт у нас в офисе в среднем четыре минуты.',
        'A packet of biscuits survives about four minutes in our office.',
      ],
    ],
    [
      ['kruche *ciastko*', 'песочное печенье', 'a shortbread biscuit'],
      ['*ciastko* z kremem', 'пирожное с кремом', 'a cream cake'],
    ],
    [
      'Одна штучка – ciastko, а ciasto – это тесто или пирог целиком.',
      'A single pastry or biscuit is ciastko; ciasto is dough or a whole cake.',
    ]
  ),
  poranek: page(
    [
      'Początek dnia. Słowo trochę ładniejsze i bardziej uroczyste niż „rano”.',
      'Начало дня; звучит чуть более торжественно, чем просто rano.',
      'The start of the day; a slightly more poetic word than rano.',
    ],
    [
      ['miły *poranek*', 'приятное утро', 'a pleasant morning'],
      ['od samego *poranka*', 'с самого утра', 'since early morning'],
      ['o *poranku*', 'поутру', 'in the early morning'],
      ['cieszyć się *porankiem*', 'наслаждаться утром', 'to enjoy the morning'],
      ['w letnie *poranki*', 'летом по утрам', 'on summer mornings'],
    ],
    [
      [
        'O *poranku* w parku słychać tylko ptaki i jednego biegacza, który głośno sapie.',
        'Поутру в парке слышно только птиц и одного громко пыхтящего бегуна.',
        'Early in the morning all you hear in the park is birds and one jogger puffing.',
      ],
      [
        'Od samego *poranka* telefon dzwoni bez przerwy.',
        'С самого утра телефон звонит не переставая.',
        'The phone has been ringing non-stop since early morning.',
      ],
      ['Życzę panu miłego *poranka*!', 'Желаю вам приятного утра!', 'Have a lovely morning!'],
    ],
    [
      ['chłodny *poranek*', 'прохладное утро', 'a chilly morning'],
      ['mglisty *poranek*', 'туманное утро', 'a misty morning'],
    ]
  ),
  jesień: page(
    [
      'Pora roku po lecie, a przed zimą.',
      'Время года после лета: жёлтые листья, дожди и грибы.',
      'The season after summer: yellow leaves, rain and mushrooms.',
    ],
    [
      ['przyszła *jesień*', 'наступила осень', 'autumn has arrived'],
      ['pierwszy dzień *jesieni*', 'первый день осени', 'the first day of autumn'],
      ['*jesienią*', 'осенью', 'in autumn'],
      ['czekać na *jesień*', 'ждать осени', 'to wait for autumn'],
      ['dwie *jesienie* temu', 'позапрошлой осенью', 'two autumns ago'],
    ],
    [
      [
        '*Jesienią* chodzimy na grzyby i wracamy głównie z liśćmi w butach.',
        'Осенью мы ходим за грибами и приносим в основном листья в ботинках.',
        'In autumn we go mushroom picking and come back mostly with leaves in our shoes.',
      ],
      [
        'Remont planujemy dopiero na *jesień*.',
        'Ремонт мы планируем только на осень.',
        'We’re not planning the renovation until the autumn.',
      ],
      [
        'Tej *jesieni* muszę kupić porządny płaszcz.',
        'Этой осенью мне надо купить приличное пальто.',
        'This autumn I must buy a decent coat.',
      ],
    ],
    [
      ['złota polska *jesień*', 'золотая осень', 'a golden Polish autumn'],
      ['późną *jesienią*', 'поздней осенью', 'in late autumn'],
    ]
  ),
  dawka: page(
    [
      'Tyle leku albo czegoś innego, ile przyjmuje się na jeden raz.',
      'Сколько лекарства или чего-то ещё получают за один раз.',
      'The amount of a medicine, or of anything else, taken at one time.',
    ],
    [
      ['dzienna *dawka*', 'суточная доза', 'a daily dose'],
      ['zwiększyć *dawkę*', 'увеличить дозу', 'to increase the dose'],
      ['dwie *dawki* szczepionki', 'две дозы вакцины', 'two doses of a vaccine'],
      ['po pierwszej *dawce*', 'после первой дозы', 'after the first dose'],
      [
        'nie przekraczać zalecanych *dawek*',
        'не превышать рекомендованных доз',
        'not to exceed the recommended doses',
      ],
    ],
    [
      [
        'Nie zwiększaj *dawki* bez rozmowy z lekarzem.',
        'Не увеличивай дозу, не поговорив с врачом.',
        'Don’t increase the dose without talking to a doctor.',
      ],
      [
        'Druga *dawka* szczepionki jest za miesiąc.',
        'Вторая доза вакцины – через месяц.',
        'The second dose of the vaccine is due in a month.',
      ],
      [
        'Po porannej *dawce* wiadomości muszę obejrzeć coś o jeżach.',
        'После утренней порции новостей мне нужно посмотреть что-нибудь про ёжиков.',
        'After my morning dose of news I need to watch something about hedgehogs.',
      ],
    ],
    [
      ['*dawka* leku', 'доза лекарства', 'a dose of medicine'],
      ['spora *dawka* humoru', 'изрядная порция юмора', 'a good dose of humour'],
    ]
  ),
  aktualnie: page(
    [
      'Teraz, w tym okresie – przedtem albo potem może być inaczej.',
      'Сейчас, на данный момент; раньше или потом может быть иначе.',
      'At the moment; it may be different before or after.',
    ],
    [
      ['*aktualnie* nie ma miejsc', 'сейчас мест нет', 'there are no places at the moment'],
      [
        'gdzie *aktualnie* mieszkasz?',
        'где ты сейчас живёшь?',
        'where are you living at the moment?',
      ],
      ['*aktualnie* trwa remont', 'сейчас идёт ремонт', 'renovation work is in progress'],
      [
        '*aktualnie* szukam pracy',
        'в данный момент я ищу работу',
        'I’m currently looking for a job',
      ],
      ['*aktualnie* w promocji', 'сейчас по акции', 'currently on offer'],
    ],
    [
      [
        '*Aktualnie* wszystkie okienka są zajęte, proszę czekać na swój numerek.',
        'В настоящий момент все окошки заняты, ждите свой номерок.',
        'All the windows are busy at present, please wait for your number.',
      ],
      [
        'Teodor *aktualnie* układa przyprawy alfabetycznie, więc obiad się spóźni.',
        'Теодор как раз расставляет специи по алфавиту, так что обед задержится.',
        'Teodor is currently arranging the spices alphabetically, so lunch will be late.',
      ],
      [
        'Czy może pani powiedzieć, gdzie *aktualnie* jest moja paczka?',
        'Не могли бы вы сказать, где сейчас моя посылка?',
        'Could you tell me where my parcel is at the moment?',
      ],
    ],
    [
      ['*aktualnie* niedostępny', 'сейчас недоступен', 'currently unavailable'],
      ['*aktualnie* trwa', 'сейчас идёт', 'is currently under way'],
    ],
    [
      'Aktualnie – это «сейчас», а не «актуально». «Это актуально» – to jest aktualne.',
      'Aktualnie means “currently”, not “actually”.',
    ]
  ),
  mile: page(
    [
      'Przyjemnie dla kogoś. Najczęściej w stałych zwrotach, jak „mile widziany”.',
      'Приятно, по-доброму; чаще всего в устойчивых оборотах вроде mile widziany.',
      'Pleasantly; mostly in set phrases such as mile widziany.',
    ],
    [
      ['*mile* widziany', 'желателен, приветствуется', 'welcome, an advantage'],
      ['*mile* zaskoczona', 'приятно удивлена', 'pleasantly surprised'],
      ['*mile* spędzony czas', 'приятно проведённое время', 'time pleasantly spent'],
      ['*mile* wspominać', 'вспоминать с теплотой', 'to remember fondly'],
    ],
    [
      [
        'W tej pracy znajomość niemieckiego będzie *mile* widziana.',
        'Знание немецкого на этой работе будет преимуществом.',
        'Knowledge of German will be an advantage in this job.',
      ],
      [
        'Wakacje u babci wspominam bardzo *mile*.',
        'Каникулы у бабушки я вспоминаю с большой теплотой.',
        'I have very fond memories of holidays at my grandma’s.',
      ],
      [
        'Dzejson był *mile* zaskoczony, bo klient przyniósł mu sernik zamiast reklamacji.',
        'Джейсон был приятно удивлён: клиент принёс ему сырник вместо жалобы.',
        'Dzejson was pleasantly surprised: a client brought him a cheesecake instead of a complaint.',
      ],
    ],
    [
      ['*mile* widziane doświadczenie', 'опыт приветствуется', 'experience is an advantage'],
      ['*mile* spędzić czas', 'приятно провести время', 'to have a pleasant time'],
    ],
    [
      '«Приятно познакомиться» – miło mi, не mile. А «мили» по-польски тоже mile (одна – mila).',
      'Pleased to meet you is miło mi, not mile. Mile is also the plural of mila, a mile.',
    ]
  ),
  brutalny: page(
    [
      'Bardzo ostry i bez litości – o ludziach, o grze albo o prawdzie.',
      'Жестокий, грубый, без пощады: такими бывают игра и даже правда.',
      'Harsh and without mercy, said of people, a game or the truth.',
    ],
    [
      ['*brutalne* sceny', 'жестокие сцены', 'violent scenes'],
      ['w *brutalny* sposób', 'грубым образом', 'in a brutal way'],
      ['po *brutalnym* faulu', 'после грубого фола', 'after a rough foul'],
      ['powiedzieć *brutalną* prawdę', 'сказать жестокую правду', 'to tell the brutal truth'],
      ['*brutalni* przeciwnicy', 'грубые соперники', 'rough opponents'],
    ],
    [
      [
        '*Brutalna* prawda jest taka, że kawa w biurze się skończyła.',
        'Суровая правда такова: кофе в офисе закончился.',
        'The brutal truth is that the office is out of coffee.',
      ],
      [
        'Sędzia wyrzucił zawodnika z boiska za *brutalny* faul.',
        'Судья удалил игрока с поля за грубый фол.',
        'The referee sent the player off for a brutal foul.',
      ],
      [
        'Poniedziałkowy budzik to *brutalne* zderzenie z rzeczywistością.',
        'Будильник в понедельник – это жестокое столкновение с реальностью.',
        'The Monday alarm clock is a brutal collision with reality.',
      ],
    ],
    [
      ['*brutalna* prawda', 'жестокая правда', 'the brutal truth'],
      ['*brutalny* faul', 'грубый фол', 'a brutal foul'],
    ]
  ),
  niepodległość: page(
    [
      'Kiedy kraj sam o sobie decyduje i nie rządzi nim inne państwo.',
      'Когда страна сама решает за себя и ею не управляет другое государство.',
      'When a country runs itself and is not ruled by another one.',
    ],
    [
      ['ogłosić *niepodległość*', 'провозгласить независимость', 'to declare independence'],
      ['Święto *Niepodległości*', 'День независимости', 'Independence Day'],
      ['walka o *niepodległość*', 'борьба за независимость', 'the fight for independence'],
      ['cieszyć się *niepodległością*', 'радоваться независимости', 'to enjoy independence'],
    ],
    [
      [
        'W muzeum jest nowa wystawa o tym, jak Polska odzyskała *niepodległość*.',
        'В музее открылась новая выставка о том, как Польша вернула независимость.',
        'The museum has a new exhibition on how Poland regained independence.',
      ],
      [
        'W Święto *Niepodległości* w Poznaniu je się rogale świętomarcińskie.',
        'В День независимости в Познани едят свентомартинские рогалики.',
        'On Independence Day people in Poznań eat St Martin’s croissants.',
      ],
      [
        'Na historii mówiliśmy o kraju, który długo walczył o *niepodległość*.',
        'На уроке истории мы говорили о стране, которая долго боролась за независимость.',
        'In history we talked about a country that fought for independence for a long time.',
      ],
    ],
    [
      ['odzyskać *niepodległość*', 'вернуть независимость', 'to regain independence'],
      ['utracić *niepodległość*', 'утратить независимость', 'to lose independence'],
    ],
    [
      'О человеке так не говорят: «независимый» человек – niezależny, а niepodległość – о странах и народах.',
      'An independent person is niezależny; niepodległość is for countries and nations.',
    ]
  ),
  pożyczka: page(
    [
      'Pieniądze, które bierzesz na jakiś czas, a potem oddajesz.',
      'Деньги, взятые на время: потом их возвращают, часто с процентами.',
      'Money you borrow for a time and pay back later.',
    ],
    [
      ['wziąć *pożyczkę*', 'взять заём', 'to take out a loan'],
      ['rata *pożyczki*', 'взнос по займу', 'a loan instalment'],
      ['*pożyczka* bez odsetek', 'беспроцентная ссуда', 'an interest-free loan'],
      ['kłopoty z *pożyczką*', 'проблемы с займом', 'trouble with a loan'],
      ['reklama *pożyczek*', 'реклама займов', 'an advert for loans'],
    ],
    [
      [
        'Przed wzięciem *pożyczki* przeczytaj umowę do samego końca.',
        'Прежде чем брать заём, дочитай договор до самого конца.',
        'Before taking out a loan, read the agreement to the very end.',
      ],
      [
        'Spłaciłam ostatnią ratę *pożyczki* i z radości kupiłam sobie frytki.',
        'Я выплатила последний взнос по займу и на радостях купила себе картошку фри.',
        'I paid off the last instalment of the loan and treated myself to chips.',
      ],
      [
        'Czy w naszej firmie można dostać *pożyczkę* na remont?',
        'У нас на работе можно получить ссуду на ремонт?',
        'Can you get a loan for home repairs from our company?',
      ],
    ],
    [
      ['udzielić *pożyczki*', 'выдать ссуду', 'to grant a loan'],
      ['spłacać *pożyczkę*', 'выплачивать заём', 'to pay off a loan'],
    ],
    [
      'Pożyczyć – это и «взять в долг» (od kogoś), и «дать в долг» (komuś).',
      'Pożyczyć means both to borrow (od kogoś) and to lend (komuś).',
    ]
  ),
  płacz: page(
    [
      'Łzy i głos, kiedy komuś jest bardzo smutno.',
      'Слёзы вместе с голосом: когда кому-то очень горько.',
      'Tears and the sound that goes with them.',
    ],
    [
      ['słychać *płacz*', 'слышен плач', 'you can hear crying'],
      ['być bliskim *płaczu*', 'чуть не плакать', 'to be close to tears'],
      ['wybuchnąć *płaczem*', 'расплакаться', 'to burst into tears'],
      ['ciągłe *płacze* i krzyki', 'вечные слёзы и крики', 'constant crying and shouting'],
      ['*płacz* nic nie da', 'слезами тут не поможешь', 'crying won’t help'],
    ],
    [
      [
        'W nocy obudził mnie *płacz* dziecka za ścianą.',
        'Ночью меня разбудил детский плач за стеной.',
        'A child crying next door woke me in the night.',
      ],
      [
        'Siostra była bliska *płaczu*, kiedy zobaczyła swoją nową grzywkę.',
        'Сестра чуть не расплакалась, когда увидела свою новую чёлку.',
        'My sister was close to tears when she saw her new fringe.',
      ],
      [
        'Chłopiec z *płaczem* pokazał mamie lody, które leżały na chodniku.',
        'Мальчик с плачем показал маме мороженое, которое лежало на тротуаре.',
        'In tears, the boy showed his mum the ice cream lying on the pavement.',
      ],
    ],
    [
      ['uderzyć w *płacz*', 'удариться в слёзы', 'to burst into tears'],
      ['*płacz* dziecka', 'детский плач', 'a child’s crying'],
    ],
    [
      'Не путать: płacz – «плач» и «плачь», а «плати» – płać.',
      'Płacz means “crying” or “cry!”; “pay!” is płać.',
    ]
  ),
  biologiczny: page(
    [
      'Związany z żywymi organizmami albo z biologią.',
      'Связанный с живыми организмами или с биологией как наукой.',
      'To do with living things or with biology.',
    ],
    [
      ['rodzice *biologiczni*', 'биологические родители', 'birth parents'],
      ['nauki *biologiczne*', 'биологические науки', 'the biological sciences'],
      ['różnorodność *biologiczna*', 'биологическое разнообразие', 'biodiversity'],
      ['w sensie *biologicznym*', 'в биологическом смысле', 'in the biological sense'],
      [
        'badać próbki *biologiczne*',
        'исследовать биологические пробы',
        'to test biological samples',
      ],
    ],
    [
      [
        'Po latach odnalazła swojego *biologicznego* ojca.',
        'Спустя годы она нашла своего биологического отца.',
        'Years later she found her birth father.',
      ],
      [
        'Na wykładzie mówili o różnorodności *biologicznej* w miejskich parkach.',
        'На лекции говорили о биологическом разнообразии в городских парках.',
        'The lecture was about biodiversity in city parks.',
      ],
      [
        'Moja córka studiuje nauki *biologiczne* i rozmawia z paprocią jak z koleżanką.',
        'Моя дочь изучает биологические науки и разговаривает с папоротником как с подругой.',
        'My daughter is studying the biological sciences and talks to her fern like a friend.',
      ],
    ],
    [
      ['zegar *biologiczny*', 'биологические часы', 'the body clock'],
      ['badania *biologiczne*', 'биологические исследования', 'biological research'],
    ]
  ),
  kredytowy: page(
    [
      'Związany z kredytem, czyli z pieniędzmi pożyczonymi z banku.',
      'Связанный с кредитом, то есть с деньгами, взятыми у банка.',
      'To do with credit, that is, money borrowed from a bank.',
    ],
    [
      ['karta *kredytowa*', 'кредитная карта', 'a credit card'],
      ['historia *kredytowa*', 'кредитная история', 'a credit history'],
      ['płacić kartą *kredytową*', 'платить кредиткой', 'to pay by credit card'],
      ['limit na karcie *kredytowej*', 'лимит по кредитке', 'a credit card limit'],
      ['doradca *kredytowy*', 'кредитный консультант', 'a loan adviser'],
    ],
    [
      [
        'Czy mogę tu zapłacić kartą *kredytową*?',
        'Здесь можно расплатиться кредитной картой?',
        'Can I pay by credit card here?',
      ],
      [
        'Zastrzegłam kartę *kredytową*, a potem znalazłam ją w kieszeni.',
        'Я заблокировала кредитку, а потом нашла её в кармане.',
        'I cancelled my credit card and then found it in my pocket.',
      ],
      [
        'Doradca *kredytowy* uśmiechał się, dopóki nie doszliśmy do moich dochodów.',
        'Кредитный консультант улыбался, пока мы не дошли до моих доходов.',
        'The loan adviser smiled until we got to my income.',
      ],
    ],
    [
      ['zdolność *kredytowa*', 'кредитоспособность', 'creditworthiness'],
      ['umowa *kredytowa*', 'кредитный договор', 'a loan agreement'],
    ]
  ),
  odcisk: page(
    [
      'Ślad po czymś, co zostało mocno przyciśnięte. Także twarde, bolące miejsce od butów.',
      'След от нажатия, а ещё мозоль, например, от тесных туфель.',
      'A mark left by pressure; also a corn from tight shoes.',
    ],
    [
      ['*odciski* palców', 'отпечатки пальцев', 'fingerprints'],
      ['*odcisk* buta w błocie', 'отпечаток ботинка в грязи', 'a bootprint in the mud'],
      ['plaster na *odciski*', 'мозольный пластырь', 'a corn plaster'],
      ['z *odciskiem* na pięcie', 'с мозолью на пятке', 'with a corn on your heel'],
      [
        'po *odcisku* nie ma śladu',
        'от мозоли не осталось и следа',
        'the corn has gone completely',
      ],
    ],
    [
      [
        'Od nowych butów zrobił mi się *odcisk* na małym palcu.',
        'От новых туфель у меня на мизинце появилась мозоль.',
        'My new shoes have given me a corn on my little toe.',
      ],
      [
        'Na wycieraczce został *odcisk* buta, rozmiar czterdzieści sześć, a nikt z nas takiego nie nosi.',
        'На коврике остался след ботинка сорок шестого размера, а у нас такой никто не носит.',
        'There’s a size forty-six bootprint on the doormat, and none of us takes that size.',
      ],
      [
        'Profesor obejrzał *odcisk* na kubku i odkrył, że to jego własny palec.',
        'Профессор изучил отпечаток на кружке и установил, что палец его собственный.',
        'The professor examined the print on the mug and discovered it was his own finger.',
      ],
    ],
    [
      ['pobrać *odciski* palców', 'снять отпечатки пальцев', 'to take fingerprints'],
      ['nadepnąć komuś na *odcisk*', 'наступить на больную мозоль', 'to tread on someone’s toes'],
    ]
  ),
  negocjacje: page(
    [
      'Rozmowy, w których dwie strony szukają zgody, na przykład co do ceny.',
      'Разговоры, в которых две стороны ищут согласия: о цене или условиях.',
      'Talks in which two sides try to agree, say on a price.',
    ],
    [
      ['trwają *negocjacje*', 'идут переговоры', 'talks are under way'],
      ['etap *negocjacji*', 'этап переговоров', 'a stage of the talks'],
      ['przed *negocjacjami*', 'перед переговорами', 'before the talks'],
      ['po *negocjacjach*', 'после переговоров', 'after the talks'],
      ['dzięki *negocjacjom*', 'благодаря переговорам', 'thanks to the talks'],
    ],
    [
      [
        'Trwają *negocjacje* płacowe, więc szef chodzi po biurze bardzo cicho.',
        'Идут переговоры о зарплате, поэтому начальник ходит по офису очень тихо.',
        'Pay talks are on, so the boss is walking round the office very quietly.',
      ],
      [
        'Czy cena tego roweru jest do *negocjacji*?',
        'Цена на этот велосипед обсуждается?',
        'Is the price of this bike negotiable?',
      ],
      [
        'Po godzinie *negocjacji* pies dostał zgodę na kanapę, ale tylko w dni parzyste i nieparzyste.',
        'После часа переговоров псу разрешили лежать на диване, но только по чётным и нечётным дням.',
        'After an hour of talks the dog was allowed on the sofa, but only on odd and even days.',
      ],
    ],
    [
      ['cena do *negocjacji*', 'цена обсуждается', 'price negotiable'],
      ['prowadzić *negocjacje*', 'вести переговоры', 'to hold talks'],
    ]
  ),
  rozdawać: page(
    [
      'Dawać coś po kolei wielu osobom.',
      'Давать что-то многим по очереди: листовки, подарки, карты.',
      'To give something to many people, one by one.',
    ],
    [
      ['*rozdaję* ulotki', 'я раздаю листовки', 'I hand out flyers'],
      ['*rozdaj* zeszyty', 'раздай тетради', 'hand out the exercise books'],
      ['*rozdamy* nagrody', 'мы раздадим призы', 'we’ll give out the prizes'],
      ['*rozdała* wszystkie ciastka', 'она раздала всё печенье', 'she gave away all the biscuits'],
      ['*rozdawali* za darmo', 'раздавали бесплатно', 'they were giving them out free'],
    ],
    [
      [
        '*Rozdaj* karty, a ja zaparzę herbatę.',
        'Раздай карты, а я заварю чай.',
        'Deal the cards while I make the tea.',
      ],
      [
        'Przed świętami *rozdaliśmy* rodzinie ubrania, których już nie nosimy.',
        'Перед праздниками мы раздали родным одежду, которую уже не носим.',
        'Before the holidays we gave our family the clothes we no longer wear.',
      ],
      [
        'Szarlotka chętnie *rozdaje* przepisy, ale zawsze pomija jeden składnik.',
        'Шарлотка охотно раздаёт рецепты, но всегда пропускает один ингредиент.',
        'Szarlotka is happy to hand out recipes, but always leaves out one ingredient.',
      ],
    ],
    [
      ['*rozdawać* karty', 'сдавать карты', 'to deal cards'],
      ['*rozdawać* autografy', 'раздавать автографы', 'to sign autographs'],
    ]
  ),
  potwierdzenie: page(
    [
      'Znak albo dokument, że coś jest prawdą, dotarło albo się odbyło.',
      'Бумага или сообщение о том, что всё верно, дошло или состоялось.',
      'A paper or message saying something is true, has arrived or has happened.',
    ],
    [
      ['*potwierdzenie* przelewu', 'подтверждение перевода', 'proof of payment'],
      [
        'nie mam *potwierdzenia* wpłaty',
        'у меня нет квитанции об оплате',
        'I have no proof of payment',
      ],
      [
        'list za *potwierdzeniem* odbioru',
        'письмо с уведомлением о вручении',
        'a letter with proof of delivery',
      ],
      ['na *potwierdzenie* swoich słów', 'в подтверждение своих слов', 'to back up your words'],
      [
        'w *potwierdzeniu* jest błąd',
        'в подтверждении ошибка',
        'there’s a mistake in the confirmation',
      ],
    ],
    [
      [
        'Proszę zachować *potwierdzenie* nadania listu.',
        'Сохраните квитанцию об отправке письма.',
        'Please keep the proof of posting.',
      ],
      [
        'Wyślij mi *potwierdzenie* przelewu, bo właściciel mieszkania nic nie widzi.',
        'Пришли мне подтверждение перевода, а то хозяин квартиры ничего не видит.',
        'Send me the proof of payment, because the landlord can’t see anything.',
      ],
      [
        'Czekam na *potwierdzenie* wizyty u dentysty i w głębi serca liczę, że nie przyjdzie.',
        'Жду подтверждения записи к стоматологу и в глубине души надеюсь, что оно не придёт.',
        'I’m waiting for the dentist to confirm, secretly hoping they won’t.',
      ],
    ],
    [
      ['*potwierdzenie* odbioru', 'подтверждение получения', 'proof of delivery'],
      ['*potwierdzenie* rezerwacji', 'подтверждение брони', 'a booking confirmation'],
    ]
  ),
  narazić: page(
    [
      'Zrobić tak, że komuś albo czemuś może stać się coś złego.',
      'Поставить под удар: сделать так, что может случиться плохое.',
      'To put someone or something in a position where harm is possible.',
    ],
    [
      ['*narazić* kogoś na koszty', 'ввести кого-то в расходы', 'to put someone to expense'],
      ['*narażać* zdrowie', 'рисковать здоровьем', 'to risk your health'],
      [
        '*narazisz* się szefowi',
        'попадёшь в немилость к начальнику',
        'you’ll get on the wrong side of the boss',
      ],
      ['nie *narażaj* się', 'не лезь на рожон', 'don’t stick your neck out'],
      [
        '*naraził* firmę na straty',
        'он поставил фирму под угрозу убытков',
        'he exposed the company to losses',
      ],
    ],
    [
      [
        'Strażacy często *narażają* życie, żeby pomagać innym.',
        'Пожарные часто рискуют жизнью, чтобы помогать другим.',
        'Firefighters often risk their lives to help others.',
      ],
      [
        'Teodor *naraził* się teściowej, bo posolił zupę przed spróbowaniem.',
        'Теодор впал в немилость у тёщи: посолил суп, не попробовав.',
        'Teodor got on the wrong side of his mother-in-law by salting the soup before tasting it.',
      ],
      [
        'Nie chcę pana *narażać* na dodatkowe koszty.',
        'Не хочу вводить вас в лишние расходы.',
        'I don’t want to put you to extra expense.',
      ],
    ],
    [
      ['*narażać* na niebezpieczeństwo', 'подвергать опасности', 'to put in danger'],
      [
        '*narazić* się komuś',
        'навлечь на себя чьё-то недовольство',
        'to get on someone’s wrong side',
      ],
    ],
    [
      'Чему подвергнуть – na и винительный: narazić na straty. А «кому-то не угодить» – narazić się komuś.',
      'What someone is exposed to takes na: narazić na straty. Narazić się komuś is to displease them.',
    ]
  ),
  protokół: page(
    [
      'Dokument z zapisem tego, co się działo albo co ustalono.',
      'Документ, где записано, что происходило и о чём договорились.',
      'A written record of what happened or was agreed.',
    ],
    [
      ['spisać *protokół*', 'составить протокол', 'to draw up a report'],
      ['zapisać w *protokole*', 'занести в протокол', 'to put in the minutes'],
      ['podpis pod *protokołem*', 'подпись под протоколом', 'a signature on the report'],
      ['kopia *protokołu*', 'копия протокола', 'a copy of the report'],
      ['*protokoły* z zebrań', 'протоколы собраний', 'minutes of meetings'],
    ],
    [
      [
        'Przy odbiorze mieszkania spisujemy *protokół* ze stanem liczników.',
        'При приёмке квартиры мы составляем акт с показаниями счётчиков.',
        'When we take over the flat we draw up a report with the meter readings.',
      ],
      [
        'Kto dziś pisze *protokół*? Wszyscy nagle patrzą w okno.',
        'Кто сегодня ведёт протокол? Все вдруг смотрят в окно.',
        'Who’s taking the minutes today? Suddenly everybody is looking out of the window.',
      ],
      [
        'Proszę dopisać do *protokołu*, że domofon nie działa od marca.',
        'Добавьте, пожалуйста, в протокол, что домофон не работает с марта.',
        'Please add to the minutes that the entryphone hasn’t worked since March.',
      ],
    ],
    [
      ['*protokół* zdawczo-odbiorczy', 'акт приёма-передачи', 'a handover report'],
      ['*protokół* z zebrania', 'протокол собрания', 'minutes of a meeting'],
    ]
  ),
  zrzucić: page(
    [
      'Sprawić, że coś spada z góry. Także przerzucić na kogoś winę.',
      'Сбросить что-то сверху вниз; ещё – свалить на кого-то вину.',
      'To make something fall from above; also to shift the blame.',
    ],
    [
      ['*zrzucić* winę na kogoś', 'свалить вину на кого-то', 'to put the blame on someone'],
      ['*zrzuć* plecak', 'сбрось рюкзак', 'drop your rucksack'],
      ['kot *zrzucił* kubek', 'кот сбросил кружку', 'the cat knocked the mug off'],
      ['*zrzucili* śnieg z dachu', 'снег с крыши сбросили', 'they cleared the snow off the roof'],
      ['*zrzucimy* się na prezent', 'скинемся на подарок', 'we’ll chip in for a present'],
    ],
    [
      [
        '*Zrzućmy* się na prezent dla szefowej, po dwadzieścia złotych.',
        'Давайте скинемся начальнице на подарок, по двадцать злотых.',
        'Let’s chip in for a present for the boss, twenty zlotys each.',
      ],
      [
        'Dzejson stłukł wazon i próbował *zrzucić* winę na przeciąg.',
        'Джейсон разбил вазу и попытался свалить всё на сквозняк.',
        'Dzejson broke the vase and tried to blame the draught.',
      ],
      [
        'Po pracy *zrzucę* buty i nie ruszę się z kanapy do jutra.',
        'После работы скину туфли и до завтра не встану с дивана.',
        'After work I’ll kick off my shoes and not leave the sofa until tomorrow.',
      ],
    ],
    [
      ['*zrzucić* parę kilo', 'сбросить пару килограммов', 'to lose a few kilos'],
      [
        '*zrzucić* odpowiedzialność na innych',
        'переложить ответственность на других',
        'to shift the responsibility onto others',
      ],
    ]
  ),
  filozofia: page(
    [
      'Nauka o tym, czym jest świat i jak żyć. Także czyjeś podejście do sprawy.',
      'Наука о мире и о том, как жить, а ещё чей-то подход к делу.',
      'The study of what the world is and how to live; also your approach to something.',
    ],
    [
      ['studiować *filozofię*', 'изучать философию', 'to study philosophy'],
      ['wykład z *filozofii*', 'лекция по философии', 'a philosophy lecture'],
      ['*filozofia* starożytna', 'античная философия', 'ancient philosophy'],
      [
        'z taką *filozofią* daleko zajdziesz',
        'с такой философией далеко пойдёшь',
        'with that philosophy you’ll go far',
      ],
      [
        'interesować się *filozofią*',
        'интересоваться философией',
        'to be interested in philosophy',
      ],
    ],
    [
      [
        'Profesor wykłada *filozofię* i od rana szuka sensu, a przy okazji kluczy.',
        'Профессор преподаёт философию и с утра ищет смысл, а заодно ключи.',
        'The professor teaches philosophy and has been looking for meaning all morning, and for his keys too.',
      ],
      [
        'Ugotować ryż to naprawdę żadna *filozofia*.',
        'Сварить рис – дело совсем нехитрое.',
        'Cooking rice really isn’t rocket science.',
      ],
      [
        'Mamy nową *filozofię* firmy: mniej spotkań. Omówimy ją na trzech spotkaniach.',
        'У фирмы новая философия: меньше собраний. Обсудим её на трёх собраниях.',
        'The company has a new philosophy: fewer meetings. We’ll discuss it at three meetings.',
      ],
    ],
    [
      ['to żadna *filozofia*', 'дело нехитрое', 'there’s nothing to it'],
      ['życiowa *filozofia*', 'жизненная философия', 'a philosophy of life'],
    ]
  ),
  troska: page(
    [
      'Myślenie o kimś i dbanie, żeby było mu dobrze. „Troski” to też zmartwienia.',
      'Внимание к тому, чтобы человеку было хорошо. А troski – это ещё и печали.',
      'Care that someone should be all right; in the plural it also means worries.',
    ],
    [
      ['*troska* o dzieci', 'забота о детях', 'concern for the children'],
      ['dziękuję za *troskę*', 'спасибо за заботу', 'thank you for your concern'],
      ['z *troską* w głosie', 'с тревогой в голосе', 'with concern in one’s voice'],
      ['otoczyć kogoś *troską*', 'окружить кого-то заботой', 'to surround someone with care'],
      ['życie bez *trosk*', 'жизнь без забот', 'a carefree life'],
    ],
    [
      [
        'Dziękuję za *troskę*, ale czapkę już mam.',
        'Спасибо за заботу, но шапка у меня уже есть.',
        'Thanks for your concern, but I’ve already got a hat.',
      ],
      [
        'Firma z *troski* o nasze plecy zabrała krzesła, żebyśmy więcej stali.',
        'Из заботы о наших спинах фирма убрала стулья, чтобы мы больше стояли.',
        'Out of concern for our backs, the company took the chairs away so that we’d stand more.',
      ],
      [
        'Na urlopie zapominam o codziennych *troskach*.',
        'В отпуске я забываю о повседневных заботах.',
        'On holiday I forget my everyday worries.',
      ],
    ],
    [
      ['*troska* o zdrowie', 'забота о здоровье', 'concern for one’s health'],
      ['codzienne *troski*', 'повседневные заботы', 'everyday worries'],
    ],
    [
      '«Забота о маме» – troska o mamę: после o здесь винительный, как и в dbać o zdrowie.',
      'Troska takes o with the accusative: troska o mamę, just like dbać o zdrowie.',
    ]
  ),
  wódka: page(
    [
      'Mocny, przezroczysty napój z alkoholem.',
      'Крепкий прозрачный алкогольный напиток.',
      'A strong, clear alcoholic drink.',
    ],
    [
      ['butelka *wódki*', 'бутылка водки', 'a bottle of vodka'],
      [
        'schować *wódkę* do zamrażarki',
        'убрать водку в морозилку',
        'to put the vodka in the freezer',
      ],
      ['*wódka* z sokiem', 'водка с соком', 'vodka and juice'],
      ['kieliszek po *wódce*', 'рюмка из-под водки', 'an empty vodka glass'],
      ['*wódki* smakowe', 'ароматизированные водки', 'flavoured vodkas'],
    ],
    [
      [
        'W Warszawie jest nawet muzeum polskiej *wódki*.',
        'В Варшаве есть даже музей польской водки.',
        'Warsaw even has a museum of Polish vodka.',
      ],
      [
        'Nie sprzedajemy *wódki* osobom poniżej osiemnastego roku życia.',
        'Мы не продаём водку лицам младше восемнадцати лет.',
        'We don’t sell vodka to anyone under eighteen.',
      ],
      [
        'Dziękuję, nie piję *wódki*, poproszę sok.',
        'Спасибо, водку я не пью, мне сок, пожалуйста.',
        'No vodka for me, thanks, I’ll have juice.',
      ],
    ],
    [
      ['kieliszek *wódki*', 'рюмка водки', 'a shot of vodka'],
      ['czysta *wódka*', 'чистая водка', 'clear vodka'],
    ]
  ),
  imigrant: page(
    [
      'Ktoś, kto przyjechał z innego kraju, żeby tu mieszkać.',
      'Тот, кто приехал из другой страны, чтобы здесь жить.',
      'Someone who has moved here from another country to live.',
    ],
    [
      ['*imigrant* z Ukrainy', 'иммигрант из Украины', 'an immigrant from Ukraine'],
      ['prawa *imigrantów*', 'права иммигрантов', 'immigrants’ rights'],
      ['pomagać *imigrantom*', 'помогать иммигрантам', 'to help immigrants'],
      ['rozmawiać z *imigrantem*', 'разговаривать с иммигрантом', 'to talk to an immigrant'],
      ['*imigranci* uczą się języka', 'иммигранты учат язык', 'immigrants learn the language'],
    ],
    [
      [
        'Urząd miasta otworzył punkt informacyjny dla *imigrantów*.',
        'Мэрия открыла информационный пункт для иммигрантов.',
        'The city council has opened an information point for immigrants.',
      ],
      [
        'Wielu *imigrantów* uczy się polskiego wieczorami, po pracy.',
        'Многие иммигранты учат польский по вечерам, после работы.',
        'Many immigrants study Polish in the evenings, after work.',
      ],
      [
        'Czytałam wywiad z *imigrantem*, który otworzył w Łodzi piekarnię.',
        'Я читала интервью с иммигрантом, который открыл в Лодзи пекарню.',
        'I read an interview with an immigrant who opened a bakery in Łódź.',
      ],
    ],
    [
      ['*imigrant* zarobkowy', 'трудовой иммигрант', 'an economic migrant'],
      ['dzieci *imigrantów*', 'дети иммигрантов', 'children of immigrants'],
    ],
    [
      'Во множественном – imigranci. Кто уехал из своей страны – emigrant, кто приехал – imigrant.',
      'Plural imigranci. An emigrant leaves a country, an imigrant arrives in one.',
    ]
  ),
  przypadkowy: page(
    [
      'Taki, którego nikt nie planował ani nie wybierał.',
      'То, что вышло само, без плана и без выбора.',
      'Not planned or chosen; it just happened.',
    ],
    [
      ['*przypadkowe* spotkanie', 'случайная встреча', 'a chance meeting'],
      ['*przypadkowa* zbieżność', 'случайное совпадение', 'a coincidence'],
      ['wybrać *przypadkową* książkę', 'взять первую попавшуюся книгу', 'to pick a book at random'],
      ['*przypadkowi* ludzie', 'случайные люди', 'random people'],
      ['zestaw *przypadkowych* liczb', 'набор случайных чисел', 'a set of random numbers'],
    ],
    [
      [
        'Wszelkie podobieństwo do pana Rudka jest całkowicie *przypadkowe*.',
        'Любое сходство с Рудеком совершенно случайно.',
        'Any resemblance to Rudek is purely coincidental.',
      ],
      [
        'Na hasło lepiej wybrać trzy *przypadkowe* słowa niż imię psa.',
        'Для пароля лучше взять три случайных слова, чем кличку собаки.',
        'For a password, three random words are better than your dog’s name.',
      ],
      [
        'To *przypadkowe* zdjęcie okazało się najlepsze z całego wyjazdu.',
        'Этот случайный снимок оказался лучшим за всю поездку.',
        'That accidental snap turned out to be the best of the whole trip.',
      ],
    ],
    [
      ['*przypadkowe* odkrycie', 'случайное открытие', 'an accidental discovery'],
      ['*przypadkowa* osoba', 'случайный человек', 'a random person'],
    ]
  ),
  komentować: page(
    [
      'Mówić albo pisać, co się o czymś myśli.',
      'Говорить или писать, что ты о чём-то думаешь.',
      'To say or write what you think about something.',
    ],
    [
      ['*komentuję* na żywo', 'я комментирую в прямом эфире', 'I commentate live'],
      ['*skomentował* mój wpis', 'он оставил комментарий к моему посту', 'he commented on my post'],
      ['nie będę tego *komentować*', 'не буду это комментировать', 'I won’t comment on that'],
      [
        '*skomentuj* to jednym zdaniem',
        'прокомментируй это одной фразой',
        'comment on it in one sentence',
      ],
      ['chętnie *skomentujemy*', 'мы охотно прокомментируем', 'we’ll be happy to comment'],
    ],
    [
      [
        'Pod przepisem na żurek ludzie *komentują* głównie to, czego nie dodali.',
        'Под рецептом журека люди пишут в основном о том, чего они туда не положили.',
        'Under the żurek recipe people mostly comment on what they didn’t put in.',
      ],
      [
        'Rzecznik urzędu nie chciał *skomentować* tej sprawy.',
        'Представитель управления не захотел комментировать это дело.',
        'The office spokesperson declined to comment on the matter.',
      ],
      [
        'Teodor *skomentował* mój bałagan jednym westchnieniem.',
        'Теодор прокомментировал мой беспорядок одним вздохом.',
        'Teodor commented on my mess with a single sigh.',
      ],
    ],
    [
      ['*skomentować* wpis', 'прокомментировать пост', 'to comment on a post'],
      ['*komentować* mecz', 'комментировать матч', 'to commentate on a match'],
    ]
  ),
  poprawa: page(
    [
      'Kiedy jest lepiej, niż było. W szkole też drugie podejście do sprawdzianu.',
      'Когда стало лучше, чем было. В школе – ещё и вторая попытка написать контрольную.',
      'When things are better than before; at school, also a resit.',
    ],
    [
      ['*poprawa* pogody', 'улучшение погоды', 'an improvement in the weather'],
      ['nie ma *poprawy*', 'улучшения нет', 'there’s no improvement'],
      ['nadzieja na *poprawę*', 'надежда на улучшение', 'hope of improvement'],
      [
        'cieszyć się z *poprawy* wyników',
        'радоваться улучшению результатов',
        'to be glad of better results',
      ],
      [
        'po *poprawie* sprawdzianu',
        'после того как контрольную переписали',
        'after the test resit',
      ],
    ],
    [
      [
        'Jeśli do piątku nie będzie *poprawy*, proszę przyjść jeszcze raz.',
        'Если до пятницы не станет лучше, придите ещё раз.',
        'If there’s no improvement by Friday, please come back.',
      ],
      [
        'Uczeń obiecał *poprawę* i na wszelki wypadek nie powiedział, od kiedy.',
        'Ученик пообещал исправиться и на всякий случай не уточнил, с какого числа.',
        'The pupil promised to do better and, just in case, didn’t say from when.',
      ],
      [
        'We wtorek mamy *poprawę* sprawdzianu z matematyki.',
        'Во вторник мы переписываем контрольную по математике.',
        'On Tuesday we have the maths test resit.',
      ],
    ],
    [
      ['obiecać *poprawę*', 'пообещать исправиться', 'to promise to do better'],
      ['*poprawa* warunków', 'улучшение условий', 'better conditions'],
    ]
  ),
  rejestr: page(
    [
      'Urzędowy spis: kto, co i kiedy. A w śpiewie – wysokość głosu.',
      'Официальный список, куда всё записывают. В пении – регистр голоса.',
      'An official list of entries; in singing, the range of a voice.',
    ],
    [
      ['wpisać do *rejestru*', 'внести в реестр', 'to enter in the register'],
      ['sprawdzić w *rejestrze*', 'проверить по реестру', 'to check in the register'],
      ['prowadzić *rejestr*', 'вести учёт', 'to keep a register'],
      ['*rejestry* publiczne', 'публичные реестры', 'public registers'],
      ['niski *rejestr* głosu', 'низкий регистр голоса', 'a low vocal register'],
    ],
    [
      [
        'Kiedy Bociana schodzi w niski *rejestr*, szklanki w kredensie zaczynają dzwonić.',
        'Когда Бочана переходит в нижний регистр, стаканы в буфете начинают звенеть.',
        'When Bociana drops into her low register, the glasses in the cupboard start ringing.',
      ],
      [
        'Tę firmę znajdziesz w *rejestrze* przedsiębiorców w internecie.',
        'Эту фирму можно найти в реестре предпринимателей в интернете.',
        'You can find this company in the online register of businesses.',
      ],
      [
        'Prowadzimy *rejestr* gości, więc proszę się wpisać.',
        'Мы ведём учёт гостей, так что запишитесь, пожалуйста.',
        'We keep a visitors’ register, so please sign in.',
      ],
    ],
    [
      ['*rejestr* przedsiębiorców', 'реестр предпринимателей', 'a register of businesses'],
      ['*rejestr* dłużników', 'реестр должников', 'a register of debtors'],
    ]
  ),
  mówienie: page(
    [
      'Sama czynność: ktoś używa słów na głos. Na egzaminie to część ustna.',
      'Сам процесс, когда говорят; на экзамене – устная часть.',
      'The act of speaking; in an exam, the oral part.',
    ],
    [
      ['*mówienie* po polsku', 'умение говорить по-польски', 'speaking Polish'],
      ['sposób *mówienia*', 'манера речи', 'a way of speaking'],
      ['kłopoty z *mówieniem*', 'трудности с речью', 'difficulty in speaking'],
      ['przy *mówieniu*', 'во время разговора', 'while speaking'],
      ['ćwiczyć *mówienie*', 'тренировать разговорную речь', 'to practise speaking'],
    ],
    [
      [
        'Profesor ma taki sposób *mówienia*, że po minucie chce się robić notatki.',
        'У профессора такая манера речи, что через минуту тянет конспектировать.',
        'The professor has a way of speaking that makes you want to take notes within a minute.',
      ],
      [
        'Najwięcej ćwiczę *mówienie* w warzywniaku, bo pani ma dużo czasu.',
        'Разговорную речь я тренирую в основном в овощной лавке: у продавщицы много времени.',
        'I practise speaking mostly at the greengrocer’s, because the lady there has plenty of time.',
      ],
      [
        'Z *mówieniem* przez telefon wciąż mam kłopot.',
        'Говорить по телефону мне всё ещё трудно.',
        'I still find speaking on the phone hard.',
      ],
    ],
    [
      ['*mówienie* do siebie', 'разговоры с самим собой', 'talking to yourself'],
      ['*mówienie* prawdy', 'умение говорить правду', 'telling the truth'],
    ]
  ),
  orzeł: page(
    [
      'Duży ptak drapieżny. Jest w godle Polski i na monetach.',
      'Большая хищная птица: она на гербе Польши и на монетах.',
      'A large bird of prey, seen on the Polish emblem and on coins.',
    ],
    [
      ['*orzeł* krąży nad lasem', 'орёл кружит над лесом', 'an eagle is circling over the forest'],
      ['gniazdo *orła*', 'гнездо орла', 'an eagle’s nest'],
      ['godło z *orłem*', 'герб с орлом', 'an emblem with an eagle'],
      ['*orły* na śniegu', '«снежные ангелы»', 'snow angels'],
      [
        'nie jestem *orłem* z matematyki',
        'в математике я звёзд с неба не хватаю',
        'I’m no genius at maths',
      ],
    ],
    [
      [
        'W godle Polski jest biały *orzeł* w złotej koronie.',
        'На гербе Польши – белый орёл в золотой короне.',
        'The Polish emblem shows a white eagle with a golden crown.',
      ],
      [
        'W górach widzieliśmy *orła*, ale zanim wyjęłam telefon, już go nie było.',
        'В горах мы видели орла, но пока я доставала телефон, его и след простыл.',
        'We saw an eagle in the mountains, but by the time I got my phone out it had gone.',
      ],
      [
        'Dzieci robią na śniegu *orły*, a rodzice liczą mokre kurtki.',
        'Дети делают на снегу «ангелов», а родители считают мокрые куртки.',
        'The children are making snow angels and the parents are counting wet jackets.',
      ],
    ],
    [
      ['*orzeł* czy reszka', 'орёл или решка', 'heads or tails'],
      ['nie być *orłem*', 'звёзд с неба не хватать', 'to be no high-flyer'],
    ]
  ),
  koniecznie: page(
    [
      'Naprawdę trzeba, nie wolno tego pominąć. Tak też gorąco coś polecamy.',
      'Непременно, без вариантов. Так же что-то горячо советуют.',
      'Without fail; also how you strongly recommend something.',
    ],
    [
      ['*koniecznie* zadzwoń', 'обязательно позвони', 'do ring'],
      [
        'musisz to *koniecznie* zobaczyć',
        'тебе непременно надо это увидеть',
        'you simply must see it',
      ],
      ['czy to *koniecznie* dziś?', 'это обязательно сегодня?', 'does it have to be today?'],
      [
        '*koniecznie* chciał pomóc',
        'он во что бы то ни стало хотел помочь',
        'he insisted on helping',
      ],
      [
        '– Wpaść do was? – *Koniecznie*!',
        '– К вам зайти? – Обязательно!',
        '“Shall I drop in?” “You must!”',
      ],
    ],
    [
      [
        'Proszę *koniecznie* zabrać ze sobą dowód osobisty.',
        'Обязательно возьмите с собой удостоверение личности.',
        'Be sure to bring your ID card.',
      ],
      [
        'Teodor *koniecznie* chciał sam złożyć szafę, więc teraz mamy bardzo oryginalny regał.',
        'Теодор непременно хотел сам собрать шкаф, и теперь у нас весьма оригинальный стеллаж.',
        'Teodor insisted on assembling the wardrobe himself, so now we have a very original set of shelves.',
      ],
      [
        'Jak wrócisz, *koniecznie* opowiedz, jak było.',
        'Когда вернёшься, обязательно расскажи, как всё прошло.',
        'When you get back, be sure to tell me how it went.',
      ],
    ],
    [
      ['*koniecznie* daj znać', 'обязательно дай знать', 'be sure to let me know'],
      ['*koniecznie* chcieć', 'непременно хотеть', 'to insist on'],
    ],
    [
      'Не путать с «конечно»: «конечно» – oczywiście или jasne, а koniecznie – «обязательно».',
      'Koniecznie means “be sure to”; “of course” is oczywiście.',
    ]
  ),
  jaskinia: page(
    [
      'Duża pusta przestrzeń w skale albo pod ziemią.',
      'Большая пустота в скале или под землёй.',
      'A large hollow in rock or under the ground.',
    ],
    [
      ['zwiedzać *jaskinię*', 'осматривать пещеру', 'to visit a cave'],
      ['wejście do *jaskini*', 'вход в пещеру', 'the cave entrance'],
      ['przed *jaskinią*', 'перед пещерой', 'in front of the cave'],
      ['*jaskinie* w górach', 'пещеры в горах', 'caves in the mountains'],
      ['dużo *jaskiń*', 'много пещер', 'lots of caves'],
    ],
    [
      [
        'W Tatrach jest wiele *jaskiń*, ale nie do każdej wolno wchodzić.',
        'В Татрах много пещер, но не в каждую можно заходить.',
        'There are many caves in the Tatras, but you aren’t allowed into all of them.',
      ],
      [
        'Do *jaskini* weź ciepłą bluzę, nawet w lipcu.',
        'В пещеру возьми тёплую кофту, даже в июле.',
        'Take a warm top into the cave, even in July.',
      ],
      [
        'Pokój nastolatka to *jaskinia*: ciemno, cicho i dużo starych kubków.',
        'Комната подростка – это пещера: темно, тихо и много старых кружек.',
        'A teenager’s room is a cave: dark, quiet and full of old mugs.',
      ],
    ],
    [
      ['*jaskinia* solna', 'соляная пещера', 'a salt cave'],
      ['*jaskinia* lwa', 'логово льва', 'the lion’s den'],
    ]
  ),
  głupio: page(
    [
      'Bez sensu. „Głupio mi” – jest mi wstyd albo niezręcznie.',
      'Неумно; а głupio mi значит «мне неловко».',
      'Without sense; głupio mi means “I feel awkward”.',
    ],
    [
      ['*głupio* mi', 'мне неловко', 'I feel bad'],
      ['*głupio* wyszło', 'неловко получилось', 'that was awkward'],
      ['*głupio* zrobiłem', 'я сделал глупость', 'I did a silly thing'],
      ['*głupio* się uśmiechać', 'глупо улыбаться', 'to grin foolishly'],
      ['byłoby *głupio* odmówić', 'было бы неудобно отказаться', 'it would be awkward to say no'],
    ],
    [
      [
        'Trochę mi *głupio* prosić cię o to jeszcze raz.',
        'Мне немного неудобно просить тебя об этом ещё раз.',
        'I feel a bit bad asking you this again.',
      ],
      [
        '*Głupio* wyszło: kupiliśmy młodej parze drugi toster.',
        'Неловко вышло: мы подарили молодожёнам второй тостер.',
        'That was awkward: we bought the newlyweds a second toaster.',
      ],
      [
        'Profesor uśmiechał się *głupio*, bo cały wykład prowadził w swetrze na lewą stronę.',
        'Профессор смущённо улыбался: всю лекцию он прочитал в свитере наизнанку.',
        'The professor grinned sheepishly: he had given the whole lecture in an inside-out jumper.',
      ],
    ],
    [
      ['*głupio* się czuć', 'чувствовать себя неловко', 'to feel awkward'],
      ['*głupio* zapytać', 'неловко спросить', 'embarrassing to ask'],
    ],
    [
      'Głupio mi – это не «я глуп», а «мне неудобно, стыдно».',
      'Głupio mi does not mean “I’m stupid” but “I feel bad about it”.',
    ]
  ),
  grecki: page(
    [
      'Z Grecji albo związany z Grecją.',
      'Из Греции или связанный с Грецией.',
      'From Greece or to do with Greece.',
    ],
    [
      ['jogurt *grecki*', 'греческий йогурт', 'Greek yoghurt'],
      ['wyspy *greckie*', 'греческие острова', 'the Greek islands'],
      ['litery *greckiego* alfabetu', 'буквы греческого алфавита', 'letters of the Greek alphabet'],
      ['na *greckiej* wyspie', 'на греческом острове', 'on a Greek island'],
      [
        'czytać *greckich* filozofów',
        'читать греческих философов',
        'to read the Greek philosophers',
      ],
    ],
    [
      [
        'Lecimy na jedną z *greckich* wysp i nie bierzemy laptopów.',
        'Мы летим на один из греческих островов и ноутбуки с собой не берём.',
        'We’re flying to one of the Greek islands and leaving our laptops behind.',
      ],
      [
        'Profesor czyta mity *greckie* przed snem, a potem śni mu się, że Zeus szuka okularów.',
        'Профессор читает на ночь греческие мифы, а потом ему снится, что Зевс ищет очки.',
        'The professor reads Greek myths at bedtime and then dreams that Zeus is looking for his glasses.',
      ],
      [
        'Czy macie jogurt *grecki*?',
        'У вас есть греческий йогурт?',
        'Do you have any Greek yoghurt?',
      ],
    ],
    [
      ['sałatka *grecka*', 'греческий салат', 'a Greek salad'],
      ['mitologia *grecka*', 'греческая мифология', 'Greek mythology'],
    ],
    [
      'Ryba po grecku – польское блюдо: рыба под овощами. В Греции его искать не стоит.',
      'Ryba po grecku is a Polish dish, fish under vegetables; don’t look for it in Greece.',
    ]
  ),
  debata: page(
    [
      'Publiczna rozmowa, w której ludzie bronią różnych zdań.',
      'Публичный разговор, где каждый отстаивает своё мнение.',
      'A public discussion where people defend different views.',
    ],
    [
      ['*debata* o szkole', 'дискуссия о школе', 'a debate about schools'],
      ['wziąć udział w *debacie*', 'участвовать в дебатах', 'to take part in a debate'],
      ['prowadzić *debatę*', 'вести дебаты', 'to chair a debate'],
      ['temat *debaty*', 'тема дискуссии', 'the subject of the debate'],
      ['po wielu *debatach*', 'после долгих споров', 'after many debates'],
    ],
    [
      [
        'Karolina prowadzi w radiu *debatę* o tym, czy miasto potrzebuje więcej ławek.',
        'Каролина ведёт на радио дискуссию о том, нужно ли городу больше скамеек.',
        'Karolina is chairing a radio debate on whether the city needs more benches.',
      ],
      [
        'Na zebraniu wybuchła *debata* o tym, kto ma kupować papier do drukarki.',
        'На собрании разгорелся спор о том, кто должен покупать бумагу для принтера.',
        'A debate broke out at the meeting over who should buy the printer paper.',
      ],
      [
        'Czy ktoś z was oglądał wczorajszą *debatę*?',
        'Кто-нибудь из вас смотрел вчерашние дебаты?',
        'Did any of you watch yesterday’s debate?',
      ],
    ],
    [
      ['*debata* publiczna', 'общественная дискуссия', 'a public debate'],
      ['gorąca *debata*', 'жаркий спор', 'a heated debate'],
    ],
    [
      '«Дебаты» по-русски всегда во множественном, а по-польски одна debata.',
      'Polish has a singular: one debata.',
    ]
  ),
  oskarżony: page(
    [
      'Ktoś, o kim sąd ma ustalić, czy popełnił przestępstwo.',
      'Тот, о ком суд решает, совершил ли он преступление.',
      'The person a court is trying for an offence.',
    ],
    [
      ['obrońca *oskarżonego*', 'защитник обвиняемого', 'the defence lawyer'],
      ['ława *oskarżonych*', 'скамья подсудимых', 'the dock'],
      ['udzielić głosu *oskarżonemu*', 'дать слово подсудимому', 'to let the accused speak'],
      ['porozmawiać z *oskarżonym*', 'поговорить с обвиняемым', 'to talk to the accused'],
      ['*oskarżeni* nie przyszli', 'подсудимые не явились', 'the accused did not appear'],
    ],
    [
      [
        '*Oskarżony* ma prawo odmówić składania wyjaśnień.',
        'Обвиняемый имеет право отказаться давать показания.',
        'The accused has the right to remain silent.',
      ],
      [
        'W tym serialu *oskarżony* zawsze okazuje się niewinny w ostatnich pięciu minutach.',
        'В этом сериале обвиняемый всегда оказывается невиновным за пять минут до конца.',
        'In this series the accused always turns out to be innocent in the last five minutes.',
      ],
      [
        'Sąd uniewinnił *oskarżonego* z braku dowodów.',
        'Суд оправдал подсудимого за недостатком доказательств.',
        'The court acquitted the accused for lack of evidence.',
      ],
    ],
    [
      ['wyjaśnienia *oskarżonego*', 'показания обвиняемого', 'the accused’s testimony'],
      ['przesłuchać *oskarżonego*', 'допросить обвиняемого', 'to question the accused'],
    ],
    [
      'Склоняется как прилагательное: obrońca oskarżonego, o oskarżonym.',
      'It declines like an adjective: obrońca oskarżonego, o oskarżonym.',
    ]
  ),
  beznadziejny: page(
    [
      'Taki, który nie daje nadziei. Potocznie: bardzo zły.',
      'Не оставляющий надежды, а в разговоре – просто отвратительный.',
      'Leaving no hope; in everyday speech, simply very bad.',
    ],
    [
      ['*beznadziejny* przypadek', 'безнадёжный случай', 'a hopeless case'],
      ['*beznadziejna* pogoda', 'отвратительная погода', 'awful weather'],
      ['w *beznadziejnej* sytuacji', 'в безвыходном положении', 'in a hopeless situation'],
      ['*beznadziejne* zadanie', 'безнадёжная задача', 'a hopeless task'],
      ['jesteście *beznadziejni*!', 'вы безнадёжны!', 'you’re hopeless!'],
    ],
    [
      [
        'Pogoda była *beznadziejna*, więc wreszcie posprzątaliśmy piwnicę.',
        'Погода была отвратительная, так что мы наконец убрали подвал.',
        'The weather was awful, so we finally cleared out the cellar.',
      ],
      [
        'W rysowaniu jestem *beznadziejna*: mój koń wygląda jak stół.',
        'Рисую я безнадёжно: моя лошадь похожа на стол.',
        'I’m hopeless at drawing: my horse looks like a table.',
      ],
      [
        'Nie ma sytuacji *beznadziejnych*, są tylko sytuacje bez zasięgu.',
        'Безвыходных положений не бывает, бывают только положения без связи.',
        'There are no hopeless situations, only situations with no signal.',
      ],
    ],
    [
      ['*beznadziejna* sprawa', 'гиблое дело', 'a lost cause'],
      ['*beznadziejna* miłość', 'безнадёжная любовь', 'hopeless love'],
    ]
  ),
  transakcja: page(
    [
      'Kupno, sprzedaż albo inna operacja z pieniędzmi.',
      'Покупка, продажа или другая операция с деньгами.',
      'A purchase, a sale or any other movement of money.',
    ],
    [
      ['potwierdzić *transakcję*', 'подтвердить операцию', 'to confirm a transaction'],
      ['historia *transakcji*', 'история операций', 'transaction history'],
      ['przed *transakcją*', 'перед сделкой', 'before the deal'],
      [
        'opłata za *transakcje* kartą',
        'комиссия за операции по карте',
        'a fee for card transactions',
      ],
      ['SMS o każdej *transakcji*', 'СМС о каждой операции', 'a text about every transaction'],
    ],
    [
      [
        'W aplikacji banku widać całą historię *transakcji*.',
        'В приложении банка видна вся история операций.',
        'The banking app shows your whole transaction history.',
      ],
      [
        'Czy to na pewno bezpieczna *transakcja*?',
        'Это точно безопасная сделка?',
        'Are you sure this is a safe deal?',
      ],
      [
        'Dzieci wymieniły kanapkę na naklejkę i uznały, że to udana *transakcja*.',
        'Дети обменяли бутерброд на наклейку и сочли сделку удачной.',
        'The children swapped a sandwich for a sticker and called it a good deal.',
      ],
    ],
    [
      ['*transakcja* bezgotówkowa', 'безналичная операция', 'a cashless transaction'],
      ['zawrzeć *transakcję*', 'заключить сделку', 'to make a deal'],
    ]
  ),
  profesjonalny: page(
    [
      'Zrobiony tak, jak robi to ktoś, kto się na tym zna i z tego żyje.',
      'Сделанный так, как делает мастер своего дела.',
      'Done the way an expert who makes a living from it would do it.',
    ],
    [
      ['*profesjonalny* sprzęt', 'профессиональное оборудование', 'professional equipment'],
      ['*profesjonalna* obsługa', 'квалифицированное обслуживание', 'professional service'],
      ['w *profesjonalny* sposób', 'профессионально', 'in a professional way'],
      ['szukać *profesjonalnej* pomocy', 'искать помощь специалиста', 'to seek professional help'],
      ['*profesjonalni* muzycy', 'профессиональные музыканты', 'professional musicians'],
    ],
    [
      [
        'Obsługa była bardzo *profesjonalna*, nawet kiedy rozlałem kompot.',
        'Обслуживали очень профессионально, даже когда я разлил компот.',
        'The service was very professional, even when I spilt the compote.',
      ],
      [
        'Na tę plamę pomoże chyba tylko *profesjonalne* czyszczenie.',
        'С этим пятном поможет разве что профессиональная чистка.',
        'Only professional cleaning is likely to shift this stain.',
      ],
      [
        'Teodor zrobił *profesjonalny* wykres, kto ile razy wyniósł śmieci.',
        'Теодор начертил профессиональный график: кто сколько раз вынес мусор.',
        'Teodor made a professional chart of who had taken the rubbish out how many times.',
      ],
    ],
    [
      ['*profesjonalna* porada', 'консультация специалиста', 'expert advice'],
      ['*profesjonalne* podejście', 'профессиональный подход', 'a professional approach'],
    ],
    [
      '«Профессиональное образование» и «профессиональная болезнь» – zawodowe: wykształcenie zawodowe.',
      'Vocational training and occupational disease take zawodowy, not profesjonalny.',
    ]
  ),
  przysługa: page(
    [
      'Coś, co robisz dla kogoś z życzliwości, bez pieniędzy.',
      'То, что делают для другого по-дружески, бесплатно.',
      'Something you do for someone out of kindness, without pay.',
    ],
    [
      ['zrobić *przysługę*', 'сделать одолжение', 'to do a favour'],
      ['prosić o *przysługę*', 'просить об услуге', 'to ask a favour'],
      ['w ramach *przysługi*', 'в порядке одолжения', 'as a favour'],
      ['*przysługa* za przysługę', 'услуга за услугу', 'one good turn deserves another'],
      ['wymiana *przysług*', 'обмен услугами', 'an exchange of favours'],
    ],
    [
      [
        'Czy możesz mi zrobić *przysługę* i odebrać paczkę?',
        'Сделаешь мне одолжение, заберёшь посылку?',
        'Could you do me a favour and collect my parcel?',
      ],
      [
        'Pan Rudek prosi o jedną *przysługę*: żeby nikt nie śpiewał przed dziesiątą.',
        'Рудек просит об одном одолжении: чтобы никто не пел до десяти.',
        'Rudek asks just one favour: no singing before ten.',
      ],
      [
        'Sąsiedzi żyją z wymiany *przysług*: on wierci, ona piecze.',
        'Соседи живут обменом услугами: он сверлит, она печёт.',
        'The neighbours live by swapping favours: he drills, she bakes.',
      ],
    ],
    [
      ['wyświadczyć *przysługę*', 'оказать услугу', 'to do a favour'],
      ['niedźwiedzia *przysługa*', 'медвежья услуга', 'a disservice'],
    ],
    [
      'Платная услуга – usługa, дружеская – przysługa.',
      'A paid service is usługa; a favour is przysługa.',
    ]
  ),
  opiekun: page(
    [
      'Ktoś, kto dba o dziecko, starszą osobę, grupę albo zwierzę.',
      'Тот, кто присматривает за ребёнком, пожилым, группой или животным.',
      'Someone who looks after a child, an elderly person, a group or an animal.',
    ],
    [
      ['*opiekun* grupy', 'руководитель группы', 'a group leader'],
      ['pod okiem *opiekuna*', 'под присмотром взрослого', 'under a carer’s eye'],
      [
        'oddać psa nowemu *opiekunowi*',
        'передать пса новому хозяину',
        'to give a dog to a new keeper',
      ],
      ['rozmawiać z *opiekunem* roku', 'говорить с куратором курса', 'to talk to the year tutor'],
      ['*opiekunowie* dzieci', 'опекуны детей', 'the children’s guardians'],
    ],
    [
      [
        'Do zgody potrzebny jest podpis rodzica lub *opiekuna*.',
        'Для согласия нужна подпись родителя или опекуна.',
        'The consent form needs the signature of a parent or guardian.',
      ],
      [
        '*Opiekun* kolonii liczył dzieci trzy razy i zawsze wychodziło o jedno więcej.',
        'Вожатый трижды пересчитывал детей, и каждый раз выходило на одного больше.',
        'The camp leader counted the children three times and always got one too many.',
      ],
      [
        'Schronisko szuka dla starszego psa spokojnego *opiekuna*.',
        'Приют ищет для пожилого пса спокойного хозяина.',
        'The shelter is looking for a calm keeper for an elderly dog.',
      ],
    ],
    [
      ['*opiekun* prawny', 'законный опекун', 'a legal guardian'],
      [
        '*opiekun* osoby starszej',
        'сиделка для пожилого человека',
        'a carer for an elderly person',
      ],
    ],
    [
      'О женщине – opiekunka; так называют и няню или сиделку.',
      'A woman is opiekunka, a word also used for a nanny or a carer.',
    ]
  ),
  komiks: page(
    [
      'Historia opowiedziana rysunkami i dymkami z tekstem.',
      'История в картинках с репликами в «облачках».',
      'A story told in drawings with speech bubbles.',
    ],
    [
      ['czytać *komiks*', 'читать комикс', 'to read a comic'],
      ['bohater *komiksu*', 'герой комикса', 'a comic book character'],
      ['w tym *komiksie*', 'в этом комиксе', 'in this comic'],
      ['nowe *komiksy*', 'новые комиксы', 'new comics'],
      ['kolekcja *komiksów*', 'коллекция комиксов', 'a comic collection'],
    ],
    [
      [
        'Uczę się polskiego z *komiksów*, więc umiem już krzyczeć „bum” i „o nie”.',
        'Я учу польский по комиксам и уже умею кричать «бум» и «о нет».',
        'I’m learning Polish from comics, so I can already shout “boom” and “oh no”.',
      ],
      [
        'Teodor trzyma każdy *komiks* w osobnej folii.',
        'Теодор хранит каждый комикс в отдельной обложке.',
        'Teodor keeps every comic in its own plastic sleeve.',
      ],
      [
        'W naszej bibliotece jest cała półka z *komiksami*.',
        'В нашей библиотеке целая полка комиксов.',
        'Our library has a whole shelf of comics.',
      ],
    ],
    [
      ['*komiks* o superbohaterach', 'комикс о супергероях', 'a superhero comic'],
      ['rysownik *komiksów*', 'художник комиксов', 'a comic artist'],
    ]
  ),
  indywidualny: page(
    [
      'Dla jednej osoby albo zależny od tej jednej osoby.',
      'Для одного человека или зависящий от конкретного человека.',
      'For one person, or depending on that particular person.',
    ],
    [
      ['trening *indywidualny*', 'индивидуальная тренировка', 'one-to-one training'],
      ['sprawa *indywidualna*', 'личное дело каждого', 'a personal matter'],
      ['klient *indywidualny*', 'частный клиент', 'a private customer'],
      ['w przypadkach *indywidualnych*', 'в отдельных случаях', 'in individual cases'],
      [
        'płacić za lekcje *indywidualne*',
        'платить за индивидуальные уроки',
        'to pay for private lessons',
      ],
    ],
    [
      [
        'To, ile snu ktoś potrzebuje, to sprawa bardzo *indywidualna*.',
        'Сколько человеку нужно спать – дело сугубо индивидуальное.',
        'How much sleep a person needs is a very individual matter.',
      ],
      [
        'Automat w przychodni obiecuje *indywidualne* podejście do każdego pacjenta.',
        'Автоответчик в поликлинике обещает индивидуальный подход к каждому пациенту.',
        'The clinic’s answering machine promises an individual approach to every patient.',
      ],
      [
        'Profesor ma *indywidualny* system układania książek: gdzie spadną, tam mieszkają.',
        'У профессора своя система расстановки книг: где упали, там и живут.',
        'The professor has his own system of shelving books: wherever they fall, they live.',
      ],
    ],
    [
      ['*indywidualne* podejście', 'индивидуальный подход', 'an individual approach'],
      [
        '*indywidualny* tok studiów',
        'индивидуальный план обучения',
        'an individual study programme',
      ],
    ]
  ),
  prywatność: page(
    [
      'To, że twoje sprawy są tylko twoje i nikt do nich nie zagląda.',
      'Когда твои дела остаются только твоими и никто в них не заглядывает.',
      'Keeping your affairs to yourself, with nobody looking in.',
    ],
    [
      ['szanować *prywatność*', 'уважать личное пространство', 'to respect privacy'],
      ['prawo do *prywatności*', 'право на частную жизнь', 'the right to privacy'],
      ['polityka *prywatności*', 'политика конфиденциальности', 'a privacy policy'],
      ['cieszyć się *prywatnością*', 'наслаждаться уединением', 'to enjoy your privacy'],
    ],
    [
      [
        'Przed kliknięciem „zgadzam się” warto przeczytać politykę *prywatności*.',
        'Прежде чем нажать «согласен», стоит прочитать политику конфиденциальности.',
        'Before clicking “I agree” it’s worth reading the privacy policy.',
      ],
      [
        'Pan Rudek tak ceni *prywatność*, że na domofonie zamiast nazwiska ma kropkę.',
        'Рудек так дорожит приватностью, что на домофоне у него вместо фамилии точка.',
        'Rudek values his privacy so much that his name on the entryphone is just a dot.',
      ],
      [
        'Czy ta aplikacja szanuje moją *prywatność*?',
        'Это приложение уважает мою приватность?',
        'Does this app respect my privacy?',
      ],
    ],
    [
      ['naruszenie *prywatności*', 'нарушение приватности', 'an invasion of privacy'],
      ['ustawienia *prywatności*', 'настройки приватности', 'privacy settings'],
    ]
  ),
  dym: page(
    [
      'Szara albo czarna chmura, która unosi się od ognia.',
      'Серое или чёрное облако, которое поднимается от огня.',
      'The grey or black cloud that rises from a fire.',
    ],
    [
      ['gryzący *dym*', 'едкий дым', 'acrid smoke'],
      ['kłęby *dymu*', 'клубы дыма', 'clouds of smoke'],
      ['pachnieć *dymem*', 'пахнуть дымом', 'to smell of smoke'],
      ['kuchnia cała w *dymie*', 'кухня вся в дыму', 'a kitchen full of smoke'],
    ],
    [
      [
        'Po ognisku cała kurtka pachnie *dymem*.',
        'После костра вся куртка пахнет дымом.',
        'After a bonfire your whole jacket smells of smoke.',
      ],
      [
        'W domu warto mieć czujnik *dymu*.',
        'В доме стоит иметь датчик дыма.',
        'It’s worth having a smoke detector at home.',
      ],
      [
        'Teodor poczuł *dym* i przybiegł z gaśnicą, a to tylko Szarlotka piekła paprykę.',
        'Теодор почуял дым и прибежал с огнетушителем, а это Шарлотка всего лишь запекала перец.',
        'Teodor smelt smoke and ran in with an extinguisher, but it was only Szarlotka roasting peppers.',
      ],
    ],
    [
      ['czujnik *dymu*', 'датчик дыма', 'a smoke detector'],
      ['pójść z *dymem*', 'сгореть дотла', 'to go up in smoke'],
    ]
  ),
  moralny: page(
    [
      'Związany z tym, co dobre, a co złe.',
      'Связанный с тем, что хорошо, а что плохо.',
      'To do with what is right and what is wrong.',
    ],
    [
      ['*moralne* zasady', 'нравственные принципы', 'moral principles'],
      ['*moralna* ocena', 'моральная оценка', 'a moral judgement'],
      ['z *moralnego* punktu widzenia', 'с моральной точки зрения', 'from a moral point of view'],
      [
        'nie mieć *moralnych* wątpliwości',
        'не испытывать моральных сомнений',
        'to have no moral doubts',
      ],
      [
        'człowiek z kręgosłupem *moralnym*',
        'человек с нравственным стержнем',
        'a person with moral backbone',
      ],
    ],
    [
      [
        'Kanapy z tobą nie poniosę, ale mogę dać ci wsparcie *moralne*.',
        'Диван я с тобой не понесу, но могу оказать моральную поддержку.',
        'I won’t carry the sofa with you, but I can give you moral support.',
      ],
      [
        'Profesor przez godzinę omawiał dylemat *moralny*: czy wolno czytać cudzą gazetę przez ramię.',
        'Профессор целый час разбирал моральную дилемму: можно ли читать чужую газету через плечо.',
        'The professor spent an hour on a moral dilemma: may one read a stranger’s paper over their shoulder?',
      ],
      [
        'To nie jest nielegalne, ale z *moralnego* punktu widzenia wygląda słabo.',
        'Это не противозаконно, но с моральной точки зрения выглядит так себе.',
        'It isn’t illegal, but morally it doesn’t look great.',
      ],
    ],
    [
      ['*moralne* wsparcie', 'моральная поддержка', 'moral support'],
      ['*moralny* obowiązek', 'моральный долг', 'a moral duty'],
    ],
    [
      '«Мораль басни» – morał: jaki z tego morał? А moralność – это «нравственность».',
      'The moral of a story is morał: jaki z tego morał? Moralność means morality.',
    ]
  ),
  potencjał: page(
    [
      'To, co ktoś albo coś mogłoby dać, gdyby to wykorzystać.',
      'То, на что кто-то или что-то способно, если это раскрыть.',
      'What someone or something could achieve if it were put to use.',
    ],
    [
      ['wykorzystać *potencjał*', 'использовать потенциал', 'to make the most of the potential'],
      ['brak *potencjału*', 'отсутствие потенциала', 'a lack of potential'],
      ['z takim *potencjałem*', 'с таким потенциалом', 'with such potential'],
      [
        'mówić o *potencjale* miasta',
        'говорить о возможностях города',
        'to speak of the city’s potential',
      ],
    ],
    [
      [
        'Ten ogródek ma *potencjał*, trzeba tylko usunąć z niego dwie opony.',
        'У этого маленького сада есть потенциал, надо только убрать из него две покрышки.',
        'This little garden has potential; you just need to remove two tyres from it.',
      ],
      [
        'Firma szuka ludzi z *potencjałem*, najchętniej takim, który nie prosi o podwyżkę.',
        'Фирма ищет людей с потенциалом, желательно таким, который не просит прибавки.',
        'The company is looking for people with potential, ideally the sort that doesn’t ask for a rise.',
      ],
      [
        'Warto rozwijać swój *potencjał*, choćby małymi krokami.',
        'Свой потенциал стоит развивать, хотя бы маленькими шагами.',
        'It’s worth developing your potential, even in small steps.',
      ],
    ],
    [
      ['ogromny *potencjał*', 'огромный потенциал', 'huge potential'],
      ['*potencjał* rozwoju', 'потенциал развития', 'potential for growth'],
    ]
  ),
  zgodny: page(
    [
      'Taki, który pasuje do czegoś. O ludziach: tacy, którzy się nie kłócą.',
      'Совпадающий с чем-то; о людях – дружные, не спорящие.',
      'Matching something; of people, getting along without quarrels.',
    ],
    [
      ['*zgodny* z prawem', 'законный', 'lawful'],
      ['*zgodna* z umową', 'соответствующая договору', 'in line with the agreement'],
      ['*zgodne* małżeństwo', 'дружная пара', 'a harmonious couple'],
      ['byli *zgodni* co do jednego', 'в одном они были единодушны', 'they agreed on one thing'],
      ['kilka *zgodnych* opinii', 'несколько совпадающих мнений', 'several matching opinions'],
    ],
    [
      [
        'Wszyscy byli *zgodni*: pizzę zamawiamy bez ananasa.',
        'Все сошлись на том, что пиццу заказываем без ананаса.',
        'Everyone agreed: we order the pizza without pineapple.',
      ],
      [
        'Proszę sprawdzić, czy dane są *zgodne* z dowodem osobistym.',
        'Проверьте, пожалуйста, совпадают ли данные с удостоверением личности.',
        'Please check that the details match your ID card.',
      ],
      [
        'To *zgodne* małżeństwo: on zapomina, a ona pamięta za dwoje.',
        'Это дружная пара: он забывает, а она помнит за двоих.',
        'They are a well-matched couple: he forgets and she remembers for two.',
      ],
    ],
    [
      ['*zgodnym* chórem', 'хором, в один голос', 'in unison'],
      ['*zgodny* z prawdą', 'соответствующий истине', 'true to the facts'],
    ],
    [
      '«Я согласен» – zgadzam się, а не jestem zgodny: это значит «я покладистый».',
      'I agree is zgadzam się; jestem zgodny means I’m easy to get on with.',
    ]
  ),
  priorytet: page(
    [
      'Sprawa ważniejsza od innych, którą robi się najpierw.',
      'Дело важнее прочих, его делают в первую очередь.',
      'A matter more important than others, dealt with first.',
    ],
    [
      ['*priorytet* na dziś', 'главное на сегодня', 'today’s priority'],
      ['być *priorytetem*', 'быть приоритетом', 'to be a priority'],
      ['mieć inne *priorytety*', 'иметь другие приоритеты', 'to have other priorities'],
      ['lista *priorytetów*', 'список приоритетов', 'a list of priorities'],
      ['nadać *priorytet* sprawie', 'дать делу первоочередность', 'to give a matter priority'],
    ],
    [
      [
        'Zdrowie powinno być *priorytetem*, więc odkładam sprzątanie.',
        'Здоровье должно быть в приоритете, поэтому уборку я откладываю.',
        'Health should come first, so I’m putting off the cleaning.',
      ],
      [
        'Teodor ma listę *priorytetów*, a na jej szczycie: zrobić nową listę.',
        'У Теодора есть список приоритетов, и первый пункт в нём – составить новый список.',
        'Teodor has a list of priorities, and at the top of it: make a new list.',
      ],
      [
        'Każde z nas ma w życiu inne *priorytety*.',
        'У каждого из нас в жизни свои приоритеты.',
        'Each of us has different priorities in life.',
      ],
    ],
    [
      ['najwyższy *priorytet*', 'высший приоритет', 'top priority'],
      ['ustalić *priorytety*', 'расставить приоритеты', 'to set priorities'],
    ]
  ),
  panika: page(
    [
      'Nagły, wielki strach, przy którym przestaje się myśleć.',
      'Внезапный сильный страх, когда перестаёшь соображать.',
      'Sudden great fear that stops you thinking.',
    ],
    [
      ['wybuchła *panika*', 'началась паника', 'panic broke out'],
      ['bez *paniki*!', 'без паники!', 'don’t panic!'],
      ['wpadać w *panikę*', 'впадать в панику', 'to panic'],
      ['reagować *paniką*', 'реагировать паникой', 'to react with panic'],
      ['w *panice*', 'в панике', 'in a panic'],
    ],
    [
      [
        'Bez *paniki*, pociąg mamy dopiero za godzinę.',
        'Без паники, поезд у нас только через час.',
        'Don’t panic, our train isn’t for another hour.',
      ],
      [
        'Profesor w *panice* szukał okularów, które miał na nosie.',
        'Профессор в панике искал очки, которые были у него на носу.',
        'The professor searched in a panic for the glasses that were on his nose.',
      ],
      [
        'Na widok pająka wpadam w *panikę* i wzywam posiłki.',
        'При виде паука я впадаю в панику и вызываю подкрепление.',
        'At the sight of a spider I panic and call for reinforcements.',
      ],
    ],
    [
      ['wpaść w *panikę*', 'впасть в панику', 'to panic'],
      ['siać *panikę*', 'сеять панику', 'to spread panic'],
    ]
  ),
  zakupy: page(
    [
      'Kupowanie w sklepach, a także to, co się kupiło.',
      'И поход по магазинам, и то, что там куплено.',
      'Going round the shops, and also the things bought there.',
    ],
    [
      ['robić *zakupy*', 'делать покупки', 'to do the shopping'],
      ['lista *zakupów*', 'список покупок', 'a shopping list'],
      ['torba z *zakupami*', 'сумка с покупками', 'a bag of shopping'],
      ['po dużych *zakupach*', 'после большой закупки', 'after a big shop'],
      [
        'dzięki *zakupom* przez internet',
        'благодаря покупкам через интернет',
        'thanks to online shopping',
      ],
    ],
    [
      [
        'Czy możesz mi pomóc wnieść *zakupy* na górę?',
        'Поможешь мне занести покупки наверх?',
        'Can you help me carry the shopping upstairs?',
      ],
      [
        'Po sobotnich *zakupach* okazuje się, że nie ma papieru toaletowego.',
        'После субботней закупки выясняется, что туалетной бумаги нет.',
        'After the Saturday shop it turns out there’s no toilet paper.',
      ],
      [
        'Karolina robi *zakupy* przez internet o północy, a rano czyta, co wybrała.',
        'Каролина делает покупки в интернете в полночь, а утром читает, что выбрала.',
        'Karolina shops online at midnight and reads in the morning what she picked.',
      ],
    ],
    [
      ['iść na *zakupy*', 'идти за покупками', 'to go shopping'],
      ['drobne *zakupy*', 'мелкие покупки', 'a few bits of shopping'],
    ],
    [
      '«Пойти за покупками» – iść na zakupy: с na, не za.',
      'To go shopping is iść na zakupy, with na.',
    ]
  ),
  kostium: page(
    [
      'Strój do teatru, na bal albo do pływania. Także damski żakiet ze spódnicą.',
      'Наряд для сцены, бала или купания; ещё женский костюм с юбкой.',
      'An outfit for the stage, a fancy-dress party or swimming; also a woman’s suit.',
    ],
    [
      ['*kostium* kąpielowy', 'купальник', 'a swimming costume'],
      ['w *kostiumie* pirata', 'в костюме пирата', 'dressed as a pirate'],
      ['bez *kostiumu*', 'без костюма', 'without a costume'],
      ['projektantka *kostiumów*', 'художница по костюмам', 'a costume designer'],
      ['stare *kostiumy* teatralne', 'старые театральные костюмы', 'old stage costumes'],
    ],
    [
      [
        'Mam już *kostium* kąpielowy i ręcznik, brakuje mi tylko odwagi.',
        'Купальник и полотенце у меня уже есть, не хватает только смелости.',
        'I’ve got a swimming costume and a towel; all I lack is the courage.',
      ],
      [
        'Teodor przyszedł na bal w *kostiumie* arkusza kalkulacyjnego.',
        'Теодор пришёл на бал в костюме электронной таблицы.',
        'Teodor came to the party dressed as a spreadsheet.',
      ],
      [
        '*Kostiumy* do tego przedstawienia szyto przez pół roku.',
        'Костюмы к этому спектаклю шили полгода.',
        'The costumes for this production took six months to make.',
      ],
    ],
    [
      ['*kostium* karnawałowy', 'карнавальный костюм', 'a carnival costume'],
      ['*kostium* teatralny', 'театральный костюм', 'a stage costume'],
    ],
    [
      'Мужской костюм с пиджаком – garnitur, а не kostium.',
      'A man’s suit is garnitur, not kostium.',
    ]
  ),
  pokojowy: page(
    [
      'Bez walki i kłótni. Albo taki do pokoju w domu.',
      'Без борьбы и ссор – или предназначенный для комнаты.',
      'Without fighting; or meant for a room indoors.',
    ],
    [
      ['kwiaty *pokojowe*', 'комнатные цветы', 'house plants'],
      ['*Pokojowa* Nagroda Nobla', 'Нобелевская премия мира', 'the Nobel Peace Prize'],
      ['w temperaturze *pokojowej*', 'при комнатной температуре', 'at room temperature'],
      ['w *pokojowych* zamiarach', 'с мирными намерениями', 'with peaceful intentions'],
      ['drogą *pokojową*', 'мирным путём', 'by peaceful means'],
    ],
    [
      [
        'Masło wyjmij wcześniej, powinno mieć temperaturę *pokojową*.',
        'Масло достань заранее, оно должно быть комнатной температуры.',
        'Take the butter out beforehand; it should be at room temperature.',
      ],
      [
        'Przychodzę w *pokojowych* zamiarach i z ciastem.',
        'Я пришёл с миром и с пирогом.',
        'I come in peace, and with cake.',
      ],
      [
        'Szarlotka ma tyle roślin *pokojowych*, że gości sadza w kuchni.',
        'У Шарлотки столько комнатных растений, что гостей она сажает на кухне.',
        'Szarlotka has so many house plants that she seats her guests in the kitchen.',
      ],
    ],
    [
      ['temperatura *pokojowa*', 'комнатная температура', 'room temperature'],
      ['*pokojowe* rozwiązanie', 'мирное решение', 'a peaceful solution'],
    ]
  ),
  dowolny: page(
    [
      'Taki, jaki chcesz: wszystko jedno który.',
      'Какой захочешь, без разницы который.',
      'Whichever you like; it doesn’t matter which.',
    ],
    [
      ['w *dowolnym* momencie', 'в любой момент', 'at any time'],
      ['*dowolna* liczba osób', 'любое количество людей', 'any number of people'],
      ['o *dowolnej* porze', 'в любое время суток', 'at any hour'],
      ['*dowolne* danie z karty', 'любое блюдо из меню', 'any dish on the menu'],
      [
        'wybrać *dowolnych* pięć zdjęć',
        'выбрать любые пять фотографий',
        'to choose any five photos',
      ],
    ],
    [
      [
        'Umowę można wypowiedzieć w *dowolnym* momencie, z miesięcznym wyprzedzeniem.',
        'Договор можно расторгнуть в любой момент, предупредив за месяц.',
        'You can end the contract at any time with a month’s notice.',
      ],
      [
        'Dzwoń o *dowolnej* porze, byle nie przed dziesiątą.',
        'Звони в любое время, только не раньше десяти.',
        'Ring at any time, as long as it isn’t before ten.',
      ],
      [
        'Proszę napisać krótki list na *dowolny* temat.',
        'Напишите короткое письмо на любую тему.',
        'Write a short letter on any subject you like.',
      ],
    ],
    [
      ['w *dowolnej* kolejności', 'в любом порядке', 'in any order'],
      ['styl *dowolny*', 'вольный стиль', 'freestyle'],
    ],
    [
      'Не путать с «довольный»: это zadowolony, а dowolny – «любой».',
      'Dowolny means “any”; “pleased” is zadowolony.',
    ]
  ),
  wygodnie: page(
    [
      'Tak, że nic nie uwiera i nie trzeba się wysilać.',
      'Так, что ничего не давит и не надо напрягаться.',
      'So that nothing pinches and no effort is needed.',
    ],
    [
      ['*wygodnie* siedzieć', 'удобно сидеть', 'to sit comfortably'],
      ['*wygodnie* się ułożyć', 'удобно улечься', 'to get comfortable lying down'],
      ['czy panu *wygodnie*?', 'вам удобно?', 'are you comfortable?'],
      ['tak jest *wygodnie*', 'так удобно', 'it’s handy that way'],
      [
        'płacić telefonem jest *wygodnie*',
        'платить телефоном удобно',
        'paying by phone is convenient',
      ],
    ],
    [
      [
        'W tych butach chodzi się bardzo *wygodnie*.',
        'В этих туфлях очень удобно ходить.',
        'These shoes are very comfortable to walk in.',
      ],
      [
        'Proszę *wygodnie* usiąść i nie ruszać głową, zaraz strzyżemy.',
        'Садитесь поудобнее и не крутите головой, сейчас будем стричь.',
        'Make yourself comfortable and keep your head still, we’re about to cut.',
      ],
      [
        'Przy metrze mieszka się *wygodnie*, o ile lubisz słyszeć pociągi pod łóżkiem.',
        'Жить у метро удобно, если нравится слышать поезда под кроватью.',
        'Living by the metro is convenient, as long as you like hearing trains under your bed.',
      ],
    ],
    [
      ['*wygodnie* się rozsiąść', 'удобно расположиться', 'to settle in comfortably'],
      ['żyć *wygodnie*', 'жить с комфортом', 'to live comfortably'],
    ],
    [
      '«Мне удобно в пятницу» (подходит) – обычно pasuje mi w piątek.',
      'For “Friday suits me” Poles usually say pasuje mi w piątek.',
    ]
  ),
  wzajemnie: page(
    [
      'Jeden drugiemu tak samo. Także odpowiedź na życzenia.',
      'Друг другу в равной мере; так же отвечают на пожелания.',
      'Each to the other alike; also the reply to good wishes.',
    ],
    [
      [
        '– Miłego dnia! – *Wzajemnie*!',
        '– Хорошего дня! – И вам!',
        '“Have a nice day!” “You too!”',
      ],
      ['pomagać sobie *wzajemnie*', 'помогать друг другу', 'to help one another'],
      ['szanować się *wzajemnie*', 'уважать друг друга', 'to respect each other'],
      ['*wzajemnie* się uzupełniać', 'дополнять друг друга', 'to complement each other'],
      ['obwiniać się *wzajemnie*', 'обвинять друг друга', 'to blame each other'],
    ],
    [
      [
        'Kiedy ktoś wyjeżdża, sąsiedzi *wzajemnie* podlewają sobie kwiaty.',
        'Когда кто-то уезжает, соседи поливают друг другу цветы.',
        'When one of them is away, the neighbours water each other’s plants.',
      ],
      [
        'Profesor i Dzejson *wzajemnie* się podziwiają: jeden za wiedzę, drugi za fryzurę.',
        'Профессор и Джейсон восхищаются друг другом: один – знаниями, другой – причёской.',
        'The professor and Dzejson admire each other: one for the knowledge, the other for the hairstyle.',
      ],
      [
        '– Udanego weekendu! – *Wzajemnie*, i proszę odpocząć.',
        '– Удачных выходных! – И вам, отдохните как следует.',
        '“Have a good weekend!” “You too, and get some rest.”',
      ],
    ],
    [
      ['*wzajemnie* na siebie wpływać', 'влиять друг на друга', 'to influence each other'],
      ['*wzajemnie* się wykluczać', 'исключать друг друга', 'to be mutually exclusive'],
    ],
    [
      'Wzajemnie отвечают на пожелания, а на dzień dobry – снова dzień dobry.',
      'Wzajemnie answers a good wish; dzień dobry is answered with dzień dobry.',
    ]
  ),
  mechanizm: page(
    [
      'Części, które razem pracują. Także to, jak coś działa.',
      'Части, работающие вместе, а ещё то, как что-то устроено.',
      'Parts working together; also the way something works.',
    ],
    [
      ['naprawić *mechanizm*', 'починить механизм', 'to repair the mechanism'],
      ['części *mechanizmu*', 'детали механизма', 'parts of a mechanism'],
      ['w *mechanizmie* zamka', 'в механизме замка', 'in the lock mechanism'],
      ['*mechanizmy* rynku', 'механизмы рынка', 'market mechanisms'],
      [
        'zegar z prostym *mechanizmem*',
        'часы с простым механизмом',
        'a clock with a simple mechanism',
      ],
    ],
    [
      [
        'Zegarmistrz wyczyścił *mechanizm* i nie chciał zdradzić, co tam znalazł.',
        'Часовщик почистил механизм и отказался говорить, что он там нашёл.',
        'The watchmaker cleaned the mechanism and refused to say what he had found in it.',
      ],
      [
        'Profesor tłumaczy *mechanizm* inflacji na przykładzie drożdżówek.',
        'Профессор объясняет механизм инфляции на примере булочек.',
        'The professor explains how inflation works using sweet buns.',
      ],
      [
        'Do *mechanizmu* zamka dostał się piasek.',
        'В механизм замка попал песок.',
        'Sand has got into the lock.',
      ],
    ],
    [
      ['*mechanizm* działania', 'принцип действия', 'the way something works'],
      ['*mechanizm* obronny', 'защитный механизм', 'a defence mechanism'],
    ]
  ),
  oszustwo: page(
    [
      'Kiedy ktoś celowo wprowadza w błąd, zwykle dla pieniędzy.',
      'Когда кого-то намеренно вводят в заблуждение, обычно ради денег.',
      'Deliberately misleading someone, usually for money.',
    ],
    [
      ['paść ofiarą *oszustwa*', 'стать жертвой мошенников', 'to fall victim to a scam'],
      ['nowe *oszustwa* w internecie', 'новые мошеннические схемы в интернете', 'new online scams'],
      ['to zwykłe *oszustwo*', 'это обычный обман', 'that’s a plain swindle'],
      ['dorobić się na *oszustwie*', 'нажиться на обмане', 'to get rich by fraud'],
      ['walka z *oszustwami*', 'борьба с мошенничеством', 'fighting fraud'],
    ],
    [
      [
        'Bank ostrzega klientów przed nowym *oszustwem* przez telefon.',
        'Банк предупреждает клиентов о новом телефонном мошенничестве.',
        'The bank is warning customers about a new telephone scam.',
      ],
      [
        'Próbę *oszustwa* warto od razu zgłosić w swoim banku.',
        'О попытке мошенничества стоит сразу сообщить в свой банк.',
        'It’s worth reporting an attempted fraud to your bank at once.',
      ],
      [
        'Wielka paczka, a w środku sześć chipsów: to prawie *oszustwo*.',
        'Огромная пачка, а внутри шесть чипсов: это уже почти обман.',
        'A huge bag with six crisps in it: that’s practically fraud.',
      ],
    ],
    [
      ['*oszustwo* internetowe', 'интернет-мошенничество', 'an online scam'],
      ['ofiara *oszustwa*', 'жертва мошенничества', 'a victim of fraud'],
    ],
    [
      '«Афера» как обман – oszustwo; польское afera – это чаще громкий скандал.',
      'Polish afera usually means a scandal; a swindle is oszustwo.',
    ]
  ),
  mit: page(
    [
      'Dawna opowieść o bogach. Także coś, w co wielu wierzy, choć to nieprawda.',
      'Древнее сказание о богах; а ещё то, во что многие верят зря.',
      'An old tale about gods; also something many believe although it’s untrue.',
    ],
    [
      ['*mit* o Ikarze', 'миф об Икаре', 'the myth of Icarus'],
      ['to tylko *mit*', 'это всего лишь миф', 'it’s only a myth'],
      ['świat *mitów*', 'мир мифов', 'the world of myths'],
      ['czytać *mity* greckie', 'читать греческие мифы', 'to read Greek myths'],
      ['w tym *micie*', 'в этом мифе', 'in this myth'],
    ],
    [
      [
        'W *micie* o Ikarze chłopak leci zbyt blisko słońca.',
        'В мифе об Икаре юноша подлетает слишком близко к солнцу.',
        'In the myth of Icarus the boy flies too close to the sun.',
      ],
      [
        'Teodor obalił *mit*, że patelnia, która długo stoi w zlewie, umyje się sama.',
        'Теодор развенчал миф о том, что сковородка, долго стоящая в раковине, отмоется сама.',
        'Teodor has debunked the myth that a pan left in the sink long enough will wash itself.',
      ],
      [
        'Wokół tego aktora narosło wiele *mitów*.',
        'Об этом актёре ходит множество мифов.',
        'Many myths have grown up around this actor.',
      ],
    ],
    [
      ['obalić *mit*', 'развеять миф', 'to explode a myth'],
      ['*mity* i legendy', 'мифы и легенды', 'myths and legends'],
    ]
  ),
  końcowy: page(
    [
      'Taki, który jest na samym końcu czegoś.',
      'Тот, что в самом конце: остановка, оценка, титры.',
      'Coming at the very end of something.',
    ],
    [
      ['przystanek *końcowy*', 'конечная остановка', 'the last stop'],
      ['wynik *końcowy*', 'итоговый результат', 'the final result'],
      ['ocena *końcowa*', 'итоговая оценка', 'a final mark'],
      ['w *końcowej* części', 'в заключительной части', 'in the final part'],
      ['napisy *końcowe*', 'финальные титры', 'the closing credits'],
    ],
    [
      [
        'Zasnąłem w autobusie i obudziłem się na przystanku *końcowym*.',
        'Я заснул в автобусе и проснулся на конечной.',
        'I fell asleep on the bus and woke up at the last stop.',
      ],
      [
        'Cena *końcowa* może być wyższa o koszt dostawy.',
        'Итоговая цена может быть выше на стоимость доставки.',
        'The final price may be higher by the cost of delivery.',
      ],
      [
        'Sędzia zagwizdał, a wynik *końcowy* zaskoczył nawet bramkarza.',
        'Судья дал свисток, и итоговый счёт удивил даже вратаря.',
        'The referee blew the whistle, and the final score surprised even the goalkeeper.',
      ],
    ],
    [
      ['egzamin *końcowy*', 'итоговый экзамен', 'a final exam'],
      ['efekt *końcowy*', 'конечный результат', 'the end result'],
    ]
  ),
};
