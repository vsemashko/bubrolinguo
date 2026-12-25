import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  zmienić: page(
    [
      'Zrobić tak, że coś jest inne niż przedtem: fryzura, praca albo plan.',
      'Сделать так, чтобы стало не как раньше: другая причёска, другая работа, другой план.',
      'To make something different from before: your hair, your job or your plans.',
    ],
    [
      ['*zmienić* pracę', 'сменить работу', 'to change jobs'],
      ['*zmieniłam* numer telefonu', 'у меня новый номер телефона', 'I’ve changed my phone number'],
      ['*zmień* hasło', 'смени пароль', 'change your password'],
      ['nie *zmieniaj* tematu', 'не меняй тему', 'don’t change the subject'],
      ['to niczego nie *zmienia*', 'это ничего не меняет', 'that doesn’t change anything'],
    ],
    [
      [
        'Czy mogę *zmienić* termin wizyty z czwartku na piątek?',
        'Можно перенести приём с четверга на пятницу?',
        'Can I change my appointment from Thursday to Friday?',
      ],
      [
        'Pan Rudek nigdy nie *zmienia* zdania, najwyżej temat rozmowy.',
        'Рудек никогда не меняет своего мнения, разве что тему разговора.',
        'Rudek never changes his mind, only the subject.',
      ],
      [
        'Bank każe mi *zmienić* hasło, a ja dopiero co zapamiętałam stare.',
        'Банк требует сменить пароль, а я только-только запомнила старый.',
        'My bank wants me to change my password, and I’ve only just memorised the old one.',
      ],
    ],
    [
      ['*zmienić* zdanie', 'передумать', 'to change one’s mind'],
      ['*zmienić* plany', 'изменить планы', 'to change plans'],
      ['*zmienić* na lepsze', 'изменить к лучшему', 'to change for the better'],
    ],
    [
      'Передумать – zmienić zdanie, а похожее przemyśleć значит «обдумать». Поменять деньги – wymienić.',
      'Changing your mind is zmienić zdanie. Changing money is wymienić, and changing trains is przesiąść się.',
    ]
  ),
  zwiększyć: page(
    [
      'Sprawić, żeby czegoś było więcej: pieniędzy, miejsc albo szans.',
      'Сделать, чтобы чего-то стало больше: денег, мест, шансов.',
      'To make a number or an amount bigger: money, places or chances.',
    ],
    [
      ['*zwiększyć* szanse', 'повысить шансы', 'to improve your chances'],
      ['lekarz *zwiększył* dawkę', 'врач увеличил дозу', 'the doctor increased the dose'],
      [
        'firma *zwiększa* produkcję',
        'фирма наращивает производство',
        'the company is increasing production',
      ],
      [
        '*zwiększymy* liczbę miejsc',
        'мы увеличим количество мест',
        'we’ll increase the number of places',
      ],
      ['to *zwiększa* ryzyko', 'это повышает риск', 'this increases the risk'],
    ],
    [
      [
        'Miasto *zwiększyło* liczbę autobusów i teraz w korku stoją dwa zamiast jednego.',
        'Город увеличил количество автобусов, и теперь в пробке стоят два вместо одного.',
        'The city has increased the number of buses, and now two are stuck in the traffic jam instead of one.',
      ],
      [
        'Jeśli *zwiększymy* zamówienie, dostawa będzie za darmo.',
        'Если увеличим заказ, доставка будет бесплатной.',
        'If we make the order bigger, delivery will be free.',
      ],
      [
        'Nie *zwiększaj* prędkości tylko dlatego, że wyprzedził nas traktor.',
        'Не прибавляй скорость только потому, что нас обогнал трактор.',
        'Don’t speed up just because a tractor has overtaken us.',
      ],
    ],
    [
      ['*zwiększyć* budżet', 'увеличить бюджет', 'to increase the budget'],
      ['*zwiększyć* prędkość', 'прибавить скорость', 'to increase speed'],
    ],
    [
      'Zwiększyć – о количестве и силе. Увеличить фотографию или квартиру – powiększyć: powiększ to zdjęcie.',
      'Zwiększyć is for numbers and amounts. A photo or a flat is made bigger with powiększyć: powiększ to zdjęcie.',
    ]
  ),
  zmniejszyć: page(
    [
      'Sprawić, żeby czegoś było mniej albo żeby coś było słabsze.',
      'Сделать, чтобы чего-то стало меньше или чтобы оно ослабло.',
      'To make something less or weaker, such as spending, stress or speed.',
    ],
    [
      ['*zmniejszyć* ilość cukru', 'класть меньше сахара', 'to cut down on sugar'],
      ['*zmniejsz* prędkość', 'сбавь скорость', 'slow down'],
      [
        'szef *zmniejszył* nam budżet',
        'начальник урезал нам бюджет',
        'the boss has cut our budget',
      ],
      ['to *zmniejsza* stres', 'это снижает стресс', 'it reduces stress'],
      ['*zmniejszymy* porcje', 'мы сделаем порции поменьше', 'we’ll make the portions smaller'],
    ],
    [
      [
        'Kiedy woda się zagotuje, *zmniejsz* ogień i gotuj ryż przez kwadrans.',
        'Когда вода закипит, убавь огонь и вари рис пятнадцать минут.',
        'When the water boils, turn the heat down and cook the rice for a quarter of an hour.',
      ],
      [
        'Fabryka *zmniejszyła* czekoladę, ale cena tego nie zauważyła.',
        'Фабрика уменьшила шоколадку, но цена этого не заметила.',
        'The factory made the chocolate bar smaller, but the price didn’t notice.',
      ],
      [
        'Grube zasłony trochę *zmniejszają* hałas z ulicy.',
        'Плотные шторы немного приглушают шум с улицы.',
        'Thick curtains reduce the noise from the street a little.',
      ],
    ],
    [
      ['*zmniejszyć* ryzyko', 'снизить риск', 'to reduce the risk'],
      ['*zmniejszyć* o połowę', 'уменьшить вдвое', 'to cut by half'],
    ],
    [
      'Уменьшить на десять процентов – zmniejszyć o dziesięć procent: предлог o, а не na. О ценах чаще говорят obniżyć.',
      '“By how much” takes o: zmniejszyć o dziesięć procent. With prices you’ll hear obniżyć more often: obniżyć cenę.',
    ]
  ),
  skrócić: page(
    [
      'Zrobić coś krótszym: spodnie, film, drogę albo urlop.',
      'Сделать короче: брюки, текст, дорогу или отпуск.',
      'To make something shorter: trousers, a text, a journey or a holiday.',
    ],
    [
      ['*skrócić* zasłony', 'укоротить шторы', 'to shorten the curtains'],
      ['*skróć* ten tekst o połowę', 'сократи этот текст вдвое', 'cut this text by half'],
      ['*skrócili* nam przerwę', 'нам сократили перерыв', 'they’ve cut our break short'],
      [
        'nowy most *skraca* podróż',
        'новый мост сокращает дорогу',
        'the new bridge makes the journey shorter',
      ],
      ['*skrócimy* zebranie', 'мы сократим собрание', 'we’ll keep the meeting short'],
    ],
    [
      [
        'Musieliśmy *skrócić* urlop, bo w domu pękła rura.',
        'Нам пришлось сократить отпуск: дома лопнула труба.',
        'We had to cut our holiday short because a pipe burst at home.',
      ],
      [
        'Teodor *skrócił* instrukcję do jednego zdania: nie dotykać.',
        'Теодор сократил инструкцию до одного предложения: не трогать.',
        'Teodor cut the instructions down to one sentence: do not touch.',
      ],
      [
        'Boki proszę *skrócić*, a górę tylko trochę wyrównać.',
        'По бокам покороче, пожалуйста, а сверху только чуть подровнять.',
        'Shorter at the sides, please, and just a trim on top.',
      ],
    ],
    [
      ['*skrócić* spodnie', 'укоротить брюки', 'to shorten trousers'],
      ['*skrócić* sobie drogę', 'срезать путь', 'to take a short cut'],
      ['*skrócić* do minimum', 'свести к минимуму', 'to cut to a minimum'],
    ],
    [
      'Skrócić – сделать короче. Сократить расходы – zmniejszyć или ograniczyć wydatki, а сократить людей – zwolnić.',
      'Skrócić is about length and time. Costs are cut with zmniejszyć or ograniczyć: ograniczyć wydatki.',
    ]
  ),
  'pogorszyć się': page(
    [
      'Stać się gorszym: tak bywa z pogodą, wzrokiem albo humorem.',
      'Стать хуже: так бывает с погодой, зрением или настроением.',
      'To become worse, as the weather, your eyesight or your mood can.',
    ],
    [
      ['pogoda *się pogorszyła*', 'погода испортилась', 'the weather has got worse'],
      ['wzrok mi *się pogorszył*', 'у меня ухудшилось зрение', 'my eyesight has got worse'],
      ['sytuacja *się pogarsza*', 'ситуация ухудшается', 'the situation is getting worse'],
      ['jakość może *się pogorszyć*', 'качество может ухудшиться', 'the quality may get worse'],
      [
        'warunki na drodze *się pogorszą*',
        'условия на дороге ухудшатся',
        'driving conditions will get worse',
      ],
    ],
    [
      [
        'Jeśli do jutra *się pogorszy*, proszę zadzwonić do przychodni.',
        'Если до завтра станет хуже, позвоните в поликлинику.',
        'If it gets worse by tomorrow, please call the clinic.',
      ],
      [
        'Obsługa *się pogorszyła*, odkąd restauracja dostała nagrodę za obsługę.',
        'Обслуживание стало хуже с тех пор, как ресторан получил награду за обслуживание.',
        'The service has got worse since the restaurant won an award for its service.',
      ],
      [
        'Humor pana Rudka nie może *się pogorszyć*. Niżej jest już tylko piwnica.',
        'Настроение Рудека ухудшиться не может. Ниже только подвал.',
        'Rudek’s mood can’t get any worse. The only thing below it is the cellar.',
      ],
    ],
    [
      ['*pogarszać się* z dnia na dzień', 'ухудшаться с каждым днём', 'to get worse by the day'],
      ['wyraźnie *się pogorszyć*', 'заметно ухудшиться', 'to get noticeably worse'],
    ]
  ),
  rozwijać: page(
    [
      'Pracować nad czymś tak, żeby było coraz lepsze albo większe. Rozwinąć można też dywan.',
      'Делать так, чтобы росло и становилось лучше: талант, фирму, память. А ещё раскатать то, что свёрнуто.',
      'To make something grow and get better: a talent, a firm, your memory. Also to unroll something.',
    ],
    [
      ['*rozwijać* talent', 'развивать талант', 'to develop a talent'],
      ['*rozwinęła* własną firmę', 'она развила свою фирму', 'she has built up her own business'],
      ['muzyka *rozwija* pamięć', 'музыка развивает память', 'music is good for your memory'],
      ['*rozwiń* ten dywan', 'раскатай этот ковёр', 'unroll this carpet'],
    ],
    [
      [
        'Ten kurs pomaga mi *rozwijać* słownictwo potrzebne w pracy.',
        'Этот курс помогает мне расширять словарный запас, нужный для работы.',
        'This course helps me build up the vocabulary I need at work.',
      ],
      [
        '*Rozwinęliśmy* dywan w nowym mieszkaniu i znaleźliśmy klucze do starego.',
        'Мы раскатали ковёр в новой квартире и нашли ключи от старой.',
        'We unrolled the carpet in our new flat and found the keys to the old one.',
      ],
      [
        'Dzejson *rozwija* talent aktorski: każdemu mówi, że ładnie mu w grzywce.',
        'Джейсон развивает актёрский талант: каждому говорит, что ему идёт чёлка.',
        'Dzejson is developing his acting skills: he tells everyone that a fringe suits them.',
      ],
    ],
    [
      ['*rozwijać* umiejętności', 'развивать навыки', 'to develop your skills'],
      ['*rozwijać* zainteresowania', 'развивать свои увлечения', 'to pursue your interests'],
      ['*rozwinąć* skrzydła', 'расправить крылья', 'to spread your wings'],
    ]
  ),
  powodować: page(
    [
      'Być przyczyną czegoś, najczęściej kłopotów.',
      'Быть причиной, чаще всего чего-то неприятного: аварии, пробки, шума.',
      'To be the reason something happens, usually something unpleasant.',
    ],
    [
      ['co *powoduje* ten błąd?', 'из-за чего возникает эта ошибка?', 'what’s causing this error?'],
      ['kto to *spowodował*?', 'из-за кого это случилось?', 'who caused this?'],
      [
        'burza *spowodowała* awarię prądu',
        'из-за грозы отключилось электричество',
        'the storm caused a power cut',
      ],
      [
        'remonty *powodują* korki',
        'из-за ремонтов возникают пробки',
        'roadworks cause traffic jams',
      ],
      ['może *powodować* uczulenie', 'может вызывать аллергию', 'may cause an allergy'],
    ],
    [
      [
        'Ten syrop może *powodować* senność, dlatego nie prowadź po nim samochodu.',
        'От этого сиропа может клонить в сон, поэтому после него не садись за руль.',
        'This syrup can make you sleepy, so don’t drive after taking it.',
      ],
      [
        'Błąd w mailu *spowodował*, że na kameralne spotkanie przyszło dwieście osób.',
        'Из-за ошибки в письме на камерную встречу пришло двести человек.',
        'Because of a mistake in an email, two hundred people turned up for a small get-together.',
      ],
      [
        'Uszkodzony kabel *spowodował* awarię i całe biuro grało w karty.',
        'Из-за повреждённого кабеля случилась авария, и весь офис играл в карты.',
        'A damaged cable caused a power cut, and the whole office played cards.',
      ],
    ],
    [
      ['*spowodować* wypadek', 'стать виновником аварии', 'to cause an accident'],
      ['*powodować* problemy', 'создавать проблемы', 'to cause problems'],
    ],
    [
      'Вызвать врача или такси – wezwać. Powodować – только о причинах: śnieg powoduje korki.',
      'Powodować is mostly for trouble. To make somebody laugh is rozśmieszyć.',
    ]
  ),
  zniknąć: page(
    [
      'Przestać być widocznym: był klucz i nie ma klucza.',
      'Был – и нет: ключ, автобус или последнее печенье.',
      'To stop being visible or findable: the key was here, and now it isn’t.',
    ],
    [
      ['*zniknęły* mi klucze', 'у меня пропали ключи', 'my keys have disappeared'],
      ['nie *znikaj* bez słowa', 'не исчезай, ничего не сказав', 'don’t disappear without a word'],
      [
        'plama *zniknie* po praniu',
        'пятно исчезнет после стирки',
        'the stain will come out in the wash',
      ],
      ['śnieg już *znika*', 'снег уже сходит', 'the snow is already disappearing'],
      ['ten sklep *zniknął*', 'этот магазин исчез', 'that shop is gone'],
    ],
    [
      [
        'Wiadomość *zniknęła*, zanim zdążyłam ją przeczytać.',
        'Сообщение исчезло, прежде чем я успела его прочитать.',
        'The message disappeared before I had time to read it.',
      ],
      [
        'Kiedy trzeba zmywać, goście *znikają* szybciej niż sałatka.',
        'Когда надо мыть посуду, гости исчезают быстрее салата.',
        'When there’s washing-up to do, the guests disappear faster than the salad.',
      ],
      [
        'Magik *zniknął* ze sceny, a razem z nim pieniądze za bilety.',
        'Фокусник исчез со сцены, а вместе с ним и деньги за билеты.',
        'The magician vanished from the stage, and so did the ticket money.',
      ],
    ],
    [
      ['*zniknąć* bez śladu', 'исчезнуть без следа', 'to vanish without trace'],
      ['*zniknąć* z oczu', 'скрыться из виду', 'to disappear from sight'],
      ['*znikać* w oczach', 'таять на глазах', 'to disappear before your eyes'],
    ],
    [
      'В прошедшем ą остаётся только у него: on zniknął, но ona zniknęła, oni zniknęli.',
      'The past tense changes its vowel: on zniknął, but ona zniknęła, oni zniknęli.',
    ]
  ),
  'pojawić się': page(
    [
      'Stać się widocznym albo gdzieś przyjść. Przeciwieństwo: zniknąć.',
      'Стать видимым или куда-то прийти. Противоположность – zniknąć.',
      'To come into view, or to arrive somewhere. The opposite is zniknąć.',
    ],
    [
      ['*pojawił się* nowy problem', 'появилась новая проблема', 'a new problem has come up'],
      ['*pojawiły się* pierwsze grzyby', 'появились первые грибы', 'the first mushrooms are out'],
      [
        'bilety *pojawią się* jutro',
        'билеты появятся завтра',
        'tickets will be available tomorrow',
      ],
      [
        'na ekranie *pojawia się* błąd',
        'на экране появляется ошибка',
        'an error comes up on the screen',
      ],
      ['nie *pojawiaj się* przed ósmą', 'раньше восьми не появляйся', 'don’t turn up before eight'],
    ],
    [
      [
        'Wyniki egzaminu *pojawią się* na stronie w przyszłym tygodniu.',
        'Результаты экзамена появятся на сайте на следующей неделе.',
        'The exam results will appear on the website next week.',
      ],
      [
        'Teodor *pojawił się* punktualnie, czyli pół godziny przed wszystkimi.',
        'Теодор появился вовремя, то есть на полчаса раньше всех.',
        'Teodor turned up on time, that is, half an hour before everybody else.',
      ],
      [
        'Na suficie *pojawiła się* plama podobna do naszego dyrektora.',
        'На потолке появилось пятно, похожее на нашего директора.',
        'A stain that looks like our director has appeared on the ceiling.',
      ],
    ],
    [
      ['*pojawić się* w pracy', 'появиться на работе', 'to turn up at work'],
      ['*pojawić się* w sprzedaży', 'появиться в продаже', 'to go on sale'],
      ['*pojawić się* znikąd', 'появиться из ниоткуда', 'to appear out of nowhere'],
    ]
  ),
  'stać się': page(
    [
      'Zmienić się w kogoś albo w coś innego. A „co się stało?” to pytanie o to, co się wydarzyło.',
      'Превратиться в кого-то или во что-то другое. А co się stało? – это «что случилось?».',
      'To turn into somebody or something else. And co się stało? means “what’s happened?”',
    ],
    [
      ['co *się stało*?', 'что случилось?', 'what’s happened?'],
      ['*stał się* sławny', 'он стал знаменитым', 'he became famous'],
      ['to *staje się* nudne', 'это становится скучным', 'this is getting boring'],
      [
        'kiedyś *stanie się* to łatwe',
        'когда-нибудь это станет легко',
        'one day it will become easy',
      ],
      ['to może *stać się* problemem', 'это может стать проблемой', 'it may become a problem'],
    ],
    [
      [
        'Nic się nie *stało*, to tylko kubek. Ulubiony, ale tylko kubek.',
        'Ничего страшного, это просто кружка. Любимая, но просто кружка.',
        'No harm done, it’s only a mug. My favourite one, but only a mug.',
      ],
      [
        'Polski *staje się* łatwiejszy, kiedy przestajesz liczyć końcówki.',
        'Польский становится легче, когда перестаёшь считать окончания.',
        'Polish gets easier once you stop counting the endings.',
      ],
      [
        'Po przeprowadzce salon *stał się* magazynem na kartony.',
        'После переезда гостиная превратилась в склад коробок.',
        'After the move the living room turned into a warehouse for boxes.',
      ],
    ],
    [
      ['*stać się* sławnym', 'стать знаменитым', 'to become famous'],
      ['*stać się* nawykiem', 'войти в привычку', 'to become a habit'],
      ['cokolwiek *się stanie*', 'что бы ни случилось', 'whatever happens'],
    ],
    [
      'Стать врачом, директором – zostać: została lekarką. Stać się – измениться: stała się spokojniejsza.',
      'For jobs and roles use zostać: została lekarką. Stać się is for a change: stała się spokojniejsza.',
    ]
  ),
  zostawić: page(
    [
      'Nie wziąć czegoś ze sobą: specjalnie albo przez pomyłkę.',
      'Не взять с собой: нарочно или по рассеянности.',
      'Not to take something with you, on purpose or by mistake.',
    ],
    [
      ['*zostaw* to', 'оставь это, не трогай', 'leave it alone'],
      ['*zostawiłem* portfel w domu', 'я оставил кошелёк дома', 'I’ve left my wallet at home'],
      ['*zostawię* klucze u ciebie', 'я оставлю ключи у тебя', 'I’ll leave the keys with you'],
      [
        'nie *zostawiaj* otwartego okna',
        'не оставляй окно открытым',
        'don’t leave the window open',
      ],
      [
        'czy mogę tu *zostawić* walizkę?',
        'можно оставить здесь чемодан?',
        'can I leave my suitcase here?',
      ],
    ],
    [
      [
        'Kurier *zostawił* paczkę w sklepie na dole.',
        'Курьер оставил посылку в магазине внизу.',
        'The courier left the parcel at the shop downstairs.',
      ],
      [
        '*Zostawiliśmy* samochód na parkingu numer osiem. Albo trzy.',
        'Мы оставили машину на парковке номер восемь. Или три.',
        'We left the car in car park number eight. Or three.',
      ],
      [
        'Karolina *zostawiła* mi wiadomość głosową. Słucham jej już drugi dzień.',
        'Каролина оставила мне голосовое сообщение. Слушаю его уже второй день.',
        'Karolina left me a voice message. This is my second day of listening to it.',
      ],
    ],
    [
      ['*zostawić* w spokoju', 'оставить в покое', 'to leave somebody alone'],
      ['*zostawić* napiwek', 'оставить чаевые', 'to leave a tip'],
      ['*zostawić* na później', 'оставить на потом', 'to leave for later'],
    ],
    [
      'Не путай в прошедшем: zostawiłem – я оставил, zostałem – я остался.',
      'Leaving a place is another verb: wychodzę z domu. And zostać means to stay: zostałam w domu.',
    ]
  ),
  brakować: page(
    [
      'Czegoś jest za mało albo nie ma tego wcale.',
      'Чего-то слишком мало или нет совсем.',
      'There’s too little of something, or none at all.',
    ],
    [
      ['*brakuje* nam krzeseł', 'нам не хватает стульев', 'we’re short of chairs'],
      ['*zabrakło* chleba', 'хлеб закончился', 'the bread has run out'],
      ['kawy nie *zabraknie*', 'кофе хватит всем', 'there’ll be enough coffee for everybody'],
      [
        'nigdy nie *brakowało* mu pomysłów',
        'идей ему всегда хватало',
        'he has never been short of ideas',
      ],
      ['zaczyna *brakować* miejsca', 'места уже почти не остаётся', 'we’re running out of space'],
    ],
    [
      [
        'Do rachunku *brakuje* nam dwóch złotych i kolegi, który właśnie wyszedł.',
        'Чтобы оплатить счёт, нам не хватает двух злотых и приятеля, который только что вышел.',
        'To pay the bill we’re short of two zlotys and one friend, who has just left.',
      ],
      [
        'W tym formularzu *brakuje* podpisu, proszę podpisać tutaj.',
        'В этом бланке нет подписи, распишитесь, пожалуйста, вот здесь.',
        'There’s a signature missing on this form, please sign here.',
      ],
      [
        'Na wykład przyszło tylu ludzi, że *zabrakło* krzeseł. Rozdawali lody.',
        'На лекцию пришло столько людей, что не хватило стульев. Там раздавали мороженое.',
        'So many people came to the lecture that there weren’t enough chairs. They were giving out ice cream.',
      ],
    ],
    [
      ['*brakuje* mi ciebie', 'мне тебя не хватает', 'I miss you'],
      ['*brakuje* mi słów', 'у меня нет слов', 'I’m lost for words'],
      ['tylko tego *brakowało*!', 'только этого не хватало!', 'that’s all we needed!'],
    ],
    [
      'Не хватает – brakuje, уже без nie. А nie brakuje czasu значит наоборот: времени достаточно.',
      'What’s missing goes in the genitive: brakuje krzeseł. And nie brakuje means there’s plenty.',
    ]
  ),
  wystarczyć: page(
    [
      'Jest tyle, ile trzeba, i nie trzeba więcej.',
      'Есть столько, сколько нужно, и больше не требуется.',
      'There’s as much as you need, and you don’t need any more.',
    ],
    [
      ['to *wystarczy*', 'этого хватит', 'that’s enough'],
      ['dwie godziny nam *wystarczą*', 'двух часов нам хватит', 'two hours will be enough for us'],
      ['*wystarczyło* jedno słowo', 'хватило одного слова', 'one word was enough'],
      [
        'pieniędzy *wystarcza* do piątku',
        'денег хватает до пятницы',
        'the money lasts till Friday',
      ],
      [
        'może nie *wystarczyć* dla wszystkich',
        'на всех может не хватить',
        'there may not be enough for everybody',
      ],
    ],
    [
      [
        'Nie trzeba iść do urzędu, *wystarczy* wysłać wniosek przez internet.',
        'Идти в учреждение не нужно, достаточно отправить заявление через интернет.',
        'You don’t have to go to the office, you can just send the application online.',
      ],
      [
        'Farby *wystarczyło* na trzy ściany. Na czwartej wisi duży plakat.',
        'Краски хватило на три стены. На четвёртой висит большой плакат.',
        'There was enough paint for three walls. There’s a big poster on the fourth.',
      ],
      [
        'Panu Rudkowi do szczęścia *wystarczają* fotel, koc i nasza nieobecność.',
        'Рудеку для счастья достаточно кресла, пледа и нашего отсутствия.',
        'All Rudek needs to be happy is an armchair, a blanket and us somewhere else.',
      ],
    ],
    [
      ['*wystarczy* zapytać', 'достаточно спросить', 'you only have to ask'],
      ['w zupełności *wystarczy*', 'этого вполне достаточно', 'that’s quite enough'],
    ],
    [
      'Двух яиц хватит – dwa jajka wystarczą: то, чего хватает, – в именительном, и глагол с ним согласуется.',
      'The verb agrees with what is enough: jedno jajko wystarczy, but dwa jajka wystarczą.',
    ]
  ),
  dodać: page(
    [
      'Dołożyć coś do tego, co już jest: sól do zupy albo jedno zdanie do listu.',
      'Прибавить к тому, что уже есть: соль в суп или ещё одну фразу в письмо.',
      'To put something extra with what is already there: salt in the soup or a line in a letter.',
    ],
    [
      ['*dodaj* więcej cukru', 'добавь побольше сахара', 'add more sugar'],
      ['*dodałam* cię do grupy', 'я добавила тебя в группу', 'I’ve added you to the group'],
      ['nie *dodawaj* czosnku', 'не добавляй чеснок', 'don’t add any garlic'],
      ['dwa *dodać* dwa', 'два плюс два', 'two plus two'],
      ['sport *dodaje* energii', 'спорт придаёт энергии', 'sport gives you energy'],
    ],
    [
      [
        '„I proszę się nie śmiać”, *dodał* dyrektor, a wtedy wszyscy zaczęli się śmiać.',
        '«И прошу не смеяться», – добавил директор, и тут все засмеялись.',
        '“And please don’t laugh,” added the director, and that’s when everybody started laughing.',
      ],
      [
        'Do sosu *dodaję* łyżkę miodu i sok z cytryny.',
        'В соус я добавляю ложку мёда и лимонный сок.',
        'I add a spoonful of honey and some lemon juice to the sauce.',
      ],
      [
        'Ciocia *dodała* mnie do znajomych i w jeden wieczór skomentowała wszystkie zdjęcia.',
        'Тётя добавила меня в друзья и за один вечер прокомментировала все фотографии.',
        'My aunt added me as a friend and commented on all my photos in a single evening.',
      ],
    ],
    [
      ['*dodać* do koszyka', 'добавить в корзину', 'to add to basket'],
      ['*dodać* odwagi', 'придать смелости', 'to give somebody courage'],
      ['warto *dodać*, że', 'стоит добавить, что', 'it’s worth adding that'],
    ],
    [
      'Добавить в суп – dodać do zupy: do и родительный, а не w.',
      'To add to something is dodać do and the genitive: dodać cukier do herbaty.',
    ]
  ),
  zawierać: page(
    [
      'Mieć coś w środku: tak mówimy o jedzeniu, tekstach i dokumentach.',
      'Иметь внутри, в составе: так говорят о продуктах, текстах и документах.',
      'To have something inside: said of food, texts and documents.',
    ],
    [
      ['*zawiera* cukier', 'содержит сахар', 'contains sugar'],
      [
        'te ciastka nie *zawierają* mleka',
        'в этом печенье нет молока',
        'these biscuits contain no milk',
      ],
      [
        'list *zawierał* dobrą wiadomość',
        'в письме была хорошая новость',
        'the letter contained good news',
      ],
      [
        'umowa musi *zawierać* datę',
        'в договоре должна быть дата',
        'a contract must include a date',
      ],
      ['paczka *zawierała* szkło', 'в посылке было стекло', 'the parcel contained glass'],
    ],
    [
      [
        'Sprawdź skład, bo ten chleb może *zawierać* orzechy.',
        'Проверь состав: в этом хлебе могут быть орехи.',
        'Check the ingredients, this bread may contain nuts.',
      ],
      [
        'CV powinno *zawierać* numer telefonu, najlepiej własny.',
        'В резюме должен быть номер телефона, желательно свой.',
        'A CV should include a phone number, preferably your own.',
      ],
      [
        'Wiadomość od szefa *zawierała* trzy słowa: „Gdzie pan jest?”',
        'Сообщение от начальника состояло из трёх слов: «Где вы сейчас?»',
        'The message from my boss contained three words: “Where are you?”',
      ],
    ],
    [
      ['*zawierać* błędy', 'содержать ошибки', 'to contain mistakes'],
      ['nie *zawiera* glutenu', 'не содержит глютена', 'gluten-free'],
      ['*zawierać* umowę', 'заключать договор', 'to enter into a contract'],
    ],
    [
      'Содержать семью – utrzymywać rodzinę. А zawierać umowę – это «заключать договор».',
      'After nie comes the genitive: zawiera cukier, but nie zawiera cukru.',
    ]
  ),
  większość: page(
    [
      'Więcej niż połowa: sześć z dziesięciu to już większość.',
      'Больше половины: шесть из десяти – это уже большинство.',
      'More than half: six out of ten is already a majority.',
    ],
    [
      ['*większość* ludzi', 'большинство людей', 'most people'],
      ['w *większości* przypadków', 'в большинстве случаев', 'in most cases'],
      [
        'wygrać *większością* głosów',
        'победить большинством голосов',
        'to win by a majority of votes',
      ],
      ['należeć do *większości*', 'быть в большинстве', 'to be in the majority'],
    ],
    [
      [
        '*Większość* sklepów jest w niedzielę zamknięta, więc zrób zakupy w sobotę.',
        'Большинство магазинов в воскресенье закрыто, так что сходи за покупками в субботу.',
        'Most shops are closed on Sundays, so do your shopping on Saturday.',
      ],
      [
        'W naszym domu decyduje *większość*, czyli mama.',
        'У нас дома решает большинство, то есть мама.',
        'In our house the majority decides, in other words Mum.',
      ],
      [
        'Byliśmy nad morzem, ale przez *większość* urlopu suszyliśmy namiot.',
        'Мы были на море, но большую часть отпуска сушили палатку.',
        'We were at the seaside, but we spent most of the holiday drying the tent.',
      ],
    ],
    [
      ['zdecydowana *większość*', 'подавляющее большинство', 'the vast majority'],
      ['*większość* czasu', 'большая часть времени', 'most of the time'],
    ],
    [
      'Большая часть года – większość roku: одно слово и на «большинство», и на «большую часть».',
      'The verb goes with większość and is singular: większość sklepów jest zamknięta.',
    ]
  ),
  mnóstwo: page(
    [
      'Bardzo, bardzo dużo czegoś. Mówi się tak z radością albo ze strachem.',
      'Очень-очень много. Говорят и с радостью, и с ужасом.',
      'A very large number or amount. People say it with joy or with horror.',
    ],
    [
      ['*mnóstwo* ludzi', 'куча народу', 'loads of people'],
      [
        'przyszła z *mnóstwem* pytań',
        'она пришла с кучей вопросов',
        'she came with lots of questions',
      ],
      ['po *mnóstwie* prób', 'после множества попыток', 'after a great many attempts'],
      ['mimo *mnóstwa* zalet', 'несмотря на массу достоинств', 'despite its many good points'],
    ],
    [
      [
        'Na ten weekend mam *mnóstwo* planów. Pierwszy to drzemka.',
        'На эти выходные у меня куча планов. Первый – вздремнуть.',
        'I’ve got loads of plans for this weekend. The first one is a nap.',
      ],
      [
        'W okolicy jest *mnóstwo* sklepów, więc nie potrzebujemy samochodu.',
        'В округе полно магазинов, так что машина нам не нужна.',
        'There are lots of shops nearby, so we don’t need a car.',
      ],
      [
        'Zostało *mnóstwo* śrubek, ale szafa stoi. Na razie.',
        'Осталась куча винтиков, но шкаф стоит. Пока.',
        'There are loads of screws left over, but the wardrobe is standing. For now.',
      ],
    ],
    [
      ['*mnóstwo* pracy', 'уйма работы', 'a lot of work'],
      ['*mnóstwo* rzeczy do zrobienia', 'куча дел', 'loads of things to do'],
      ['*mnóstwo* razy', 'много раз', 'many times'],
    ]
  ),
  prawie: page(
    [
      'Jeszcze trochę i będzie: prawie sto to na przykład dziewięćdziesiąt dziewięć.',
      'Ещё чуть-чуть – и было бы: prawie sto – это, например, девяносто девять.',
      'Not quite, but very close: prawie sto is ninety-nine, for example.',
    ],
    [
      ['*prawie* wszyscy', 'почти все', 'almost everybody'],
      ['*prawie* skończyłam', 'я почти закончила', 'I’ve almost finished'],
      ['*prawie* dwa metry', 'почти два метра', 'almost two metres'],
      ['*prawie* się spóźniłem', 'я чуть не опоздал', 'I was nearly late'],
      ['*prawie* nic nie widzę', 'я почти ничего не вижу', 'I can hardly see anything'],
    ],
    [
      [
        'Jest *prawie* ósma, za chwilę zaczynamy.',
        'Почти восемь, сейчас начинаем.',
        'It’s almost eight, we’re about to start.',
      ],
      [
        '*Prawie* nikt nie lubi poniedziałków. Teodor lubi, bo zaczyna wtedy nową listę.',
        'Понедельники почти никто не любит. А Теодор любит: он начинает новый список.',
        'Hardly anyone likes Mondays. Teodor does, because he gets to start a new list.',
      ],
      [
        '*Prawie* kupiłam namiot, ale przypomniałam sobie, że boję się mrówek.',
        'Я чуть не купила палатку, но вспомнила, что боюсь муравьёв.',
        'I nearly bought a tent, but then I remembered I’m afraid of ants.',
      ],
    ],
    [
      ['*prawie* na pewno', 'почти наверняка', 'almost certainly'],
      ['*prawie* zawsze', 'почти всегда', 'almost always'],
    ],
    [
      'Чуть не упал – prawie upadł, без nie. С nie смысл обратный: prawie nie spał – «почти не спал».',
      'Hardly anybody is prawie nikt, hardly ever is prawie nigdy, and the verb still takes nie: prawie nikt nie wie.',
    ]
  ),
  około: page(
    [
      'Mniej więcej tyle, trochę mniej albo trochę więcej.',
      'Примерно столько: чуть меньше или чуть больше.',
      'More or less that number, a little under or a little over.',
    ],
    [
      ['*około* południa', 'около полудня', 'around noon'],
      ['*około* stu złotych', 'примерно сто злотых', 'about a hundred zlotys'],
      ['*około* dwudziestu osób', 'человек двадцать', 'about twenty people'],
      ['*około* kilometra', 'около километра', 'about a kilometre'],
    ],
    [
      [
        'Od przystanku do nas jest *około* pięciuset metrów.',
        'От остановки до нас около пятисот метров.',
        'It’s about five hundred metres from the bus stop to our place.',
      ],
      [
        'Fachowiec mówi, że remont potrwa *około* dwóch tygodni. Przywiózł własny materac.',
        'Мастер говорит, что ремонт займёт около двух недель. И привёз с собой матрас.',
        'The builder says the work will take about two weeks. He’s brought his own mattress.',
      ],
      [
        'Fortepian Bociany waży *około* trzystu kilo i mieszka na czwartym piętrze bez windy.',
        'Рояль Бочаны весит около трёхсот килограммов и живёт на пятом этаже без лифта.',
        'Bociana’s grand piano weighs about three hundred kilos and lives on the fourth floor, with no lift.',
      ],
    ],
    [
      ['*około* godziny', 'около часа', 'about an hour'],
      ['*około* północy', 'около полуночи', 'around midnight'],
    ],
    [
      'Около – только о числах и времени. Около школы, рядом – koło szkoły или obok szkoły.',
      'Około is for numbers and time. Near a place is koło or obok: koło szkoły, obok szkoły.',
    ]
  ),
  ponad: page(
    [
      'Więcej niż: ponad sto to na przykład sto jeden.',
      'Больше, чем сказано: ponad sto – это сто один и дальше.',
      'More than the number you hear: ponad sto starts at a hundred and one.',
    ],
    [
      ['*ponad* sto osób', 'больше ста человек', 'over a hundred people'],
      ['*ponad* połowa', 'больше половины', 'over half'],
      ['czekam *ponad* rok', 'жду больше года', 'I’ve been waiting for over a year'],
      [
        'samolot leci *ponad* chmurami',
        'самолёт летит над облаками',
        'the plane is flying above the clouds',
      ],
    ],
    [
      [
        'Na wizytę u okulisty czeka się u nas *ponad* pół roku.',
        'К окулисту у нас ждут больше полугода.',
        'You have to wait over six months here to see an eye doctor.',
      ],
      [
        'Szarlotka upiekła *ponad* sto ciastek, ale do rana przetrwały cztery.',
        'Шарлотка испекла больше ста печений, но до утра дотянули четыре.',
        'Szarlotka baked over a hundred biscuits, but only four made it to the morning.',
      ],
      [
        'Z urlopu przywieźliśmy *ponad* dwa tysiące zdjęć. Goście nagle mają inne plany.',
        'Из отпуска мы привезли больше двух тысяч фотографий. У гостей вдруг появились другие планы.',
        'We came back from holiday with over two thousand photos. Our guests suddenly have other plans.',
      ],
    ],
    [
      ['*ponad* wszystko', 'больше всего на свете', 'more than anything'],
      ['*ponad* siły', 'не по силам', 'too much for somebody'],
    ],
    [
      'После ponad число не меняется: ponad sto osób, ponad dwa lata. По-русски иначе: больше ста, больше двух.',
      'After ponad the number stays as it is: ponad dwa lata. After około it changes: około dwóch lat.',
    ]
  ),
  zbyt: page(
    [
      'Więcej, niż trzeba, i to już przeszkadza. Częściej mówi się „za”: za drogi.',
      'Больше, чем надо, и это уже мешает. В разговоре чаще скажут za: za drogi.',
      'More than is good. In everyday speech you’ll hear za more often: za drogi.',
    ],
    [
      ['*zbyt* drogi', 'слишком дорогой', 'too expensive'],
      ['*zbyt* wiele pytań', 'слишком много вопросов', 'too many questions'],
      ['mówi pan *zbyt* szybko', 'вы говорите слишком быстро', 'you’re speaking too fast'],
      ['jest już *zbyt* późno', 'уже слишком поздно', 'it’s too late now'],
    ],
    [
      [
        'Te buty są *zbyt* małe, poproszę o numer większe.',
        'Эти ботинки слишком маленькие, дайте, пожалуйста, на размер больше.',
        'These shoes are too small, could I have the next size up, please?',
      ],
      [
        'Pan Rudek uważa, że nawet cisza bywa czasem *zbyt* głośna.',
        'Рудек считает, что даже тишина иногда слишком громкая.',
        'Rudek thinks that even silence can sometimes be too loud.',
      ],
      [
        'Zadałam rodzinie *zbyt* trudne pytanie: co jutro na obiad?',
        'Я задала семье слишком трудный вопрос: что завтра на обед?',
        'I asked my family too difficult a question: what’s for lunch tomorrow?',
      ],
    ],
    [
      ['*zbyt* często', 'слишком часто', 'too often'],
      [
        '*zbyt* piękne, żeby było prawdziwe',
        'слишком хорошо, чтобы быть правдой',
        'too good to be true',
      ],
    ],
    [
      'С глаголом нужно za bardzo: za bardzo się martwisz. А niezbyt, одним словом, – «не очень».',
      'With a verb say za bardzo: za bardzo się martwisz, “you worry too much”. And niezbyt, in one word, means “not very”.',
    ]
  ),
  dość: page(
    [
      'Trochę mniej niż „bardzo”. A „mam dość!” znaczy: już nie mogę.',
      'Заметно, но не очень: dość zimno – это куртка, а не шуба. А mam dość! – «с меня хватит!».',
      'More than a little, but less than very. And mam dość! means “I’ve had enough!”',
    ],
    [
      ['*dość* drogo', 'довольно дорого', 'quite expensive'],
      ['*dość* często', 'довольно часто', 'quite often'],
      ['mamy *dość* czasu', 'у нас достаточно времени', 'we’ve got enough time'],
      ['*dość* tego!', 'хватит!', 'that’s enough!'],
    ],
    [
      [
        'Mieszkanie jest *dość* małe, ale jasne i blisko metra.',
        'Квартира довольно маленькая, зато светлая и рядом с метро.',
        'The flat is quite small, but it’s bright and close to the metro.',
      ],
      [
        'Po godzinie w sklepie z meblami tata miał *dość* i położył się na najdroższym łóżku.',
        'Через час в мебельном магазине папе надоело, и он лёг на самую дорогую кровать.',
        'After an hour in the furniture shop Dad had had enough and lay down on the most expensive bed.',
      ],
      [
        'Mój szef jest *dość* spokojny, dopóki działa drukarka.',
        'Мой начальник довольно спокойный, пока работает принтер.',
        'My boss is fairly calm, as long as the printer works.',
      ],
    ],
    [
      ['mieć *dość*', 'быть сытым по горло', 'to be fed up'],
      ['*dość* dobrze', 'довольно хорошо', 'fairly well'],
      ['*dość* dużo', 'довольно много', 'quite a lot'],
    ],
    [
      'Мне это надоело – mam tego dość: кто устал – в именительном, а что надоело – в родительном.',
      'To be fed up with something is mieć dość and the genitive: mam dość tego hałasu.',
    ]
  ),
  'o wiele': page(
    [
      'Duża różnica między jednym a drugim: o wiele lepszy, o wiele dalej.',
      'Большая разница при сравнении: o wiele lepszy – намного лучше.',
      'A big difference when you compare two things: o wiele lepszy is much better.',
    ],
    [
      ['*o wiele* lepiej', 'намного лучше', 'much better'],
      ['*o wiele* tańszy', 'намного дешевле', 'much cheaper'],
      ['*o wiele* więcej ludzi', 'намного больше людей', 'many more people'],
      [
        '*o wiele* dalej, niż myślałam',
        'намного дальше, чем я думала',
        'much further than I thought',
      ],
    ],
    [
      [
        'Na targu pomidory są *o wiele* smaczniejsze niż w sklepie.',
        'На рынке помидоры гораздо вкуснее, чем в магазине.',
        'Tomatoes from the market are much tastier than from the shop.',
      ],
      [
        'Teodor przyjechał *o wiele* za wcześnie i zdążył naprawić nam dzwonek.',
        'Теодор приехал намного раньше, чем нужно, и успел починить нам звонок.',
        'Teodor arrived far too early and had time to mend our doorbell.',
      ],
      [
        'Po polsku mówi się *o wiele* łatwiej, kiedy nikt nie poprawia.',
        'По-польски говорить гораздо легче, когда никто не поправляет.',
        'It’s much easier to speak Polish when nobody corrects you.',
      ],
    ],
    [
      ['*o wiele* większy', 'намного больше', 'much bigger'],
      ['*o wiele* za drogi', 'намного дороже, чем нужно', 'far too expensive'],
    ],
    [
      'Намного лучше – o wiele lepiej: предлог o, а не na. Можно и dużo lepiej, тогда уже без o.',
      'There are two ways to say much better: o wiele lepiej with o, or dużo lepiej without it.',
    ]
  ),
  zniszczyć: page(
    [
      'Zrobić coś takiego, że rzecz już się do niczego nie nadaje.',
      'Сделать с вещью такое, что она больше ни на что не годится.',
      'To damage a thing so badly that it’s no longer any use.',
    ],
    [
      ['*zniszczyć* buty', 'испортить обувь', 'to ruin your shoes'],
      ['burza *zniszczyła* dach', 'буря разрушила крышу', 'the storm destroyed the roof'],
      ['sól *niszczy* samochody', 'соль портит машины', 'salt ruins cars'],
      ['nie *niszcz* książek', 'не порть книги', 'don’t ruin the books'],
      [
        '*zniszczyli* stare dokumenty',
        'старые документы уничтожили',
        'they destroyed the old documents',
      ],
    ],
    [
      [
        'Kiedy dostanie pani nową kartę, starą proszę *zniszczyć*.',
        'Когда получите новую карту, старую, пожалуйста, уничтожьте.',
        'When you get your new card, please destroy the old one.',
      ],
      [
        'Fala *zniszczyła* nasz zamek z piasku. Dzieci już zdążyły wynająć pokoje.',
        'Волна разрушила наш замок из песка. А дети уже успели сдать в нём комнаты.',
        'A wave destroyed our sandcastle. The children had already rented out the rooms.',
      ],
      [
        'Wilgoć *niszczy* ściany, dlatego trzeba często otwierać okna.',
        'Сырость портит стены, поэтому нужно почаще открывать окна.',
        'Damp ruins walls, so you have to open the windows often.',
      ],
    ],
    [
      ['*zniszczyć* dowody', 'уничтожить улики', 'to destroy the evidence'],
      ['*zniszczyć* doszczętnie', 'уничтожить полностью', 'to destroy completely'],
    ],
    [
      'Испортить вечер или настроение – zepsuć: zepsuł mi humor. Zniszczyć – сильнее, до полной негодности.',
      'To spoil an evening or a mood is zepsuć: zepsuł mi humor. Zniszczyć is stronger, it leaves nothing to save.',
    ]
  ),
  dotyczyć: page(
    [
      'Mówić o czymś albo mieć z czymś związek. Częste słowo w urzędach i regulaminach.',
      'Быть о чём-то, иметь к этому отношение. Обычное слово в письмах и правилах.',
      'To be about something or to apply to somebody. A usual word in letters and rules.',
    ],
    [
      ['to mnie nie *dotyczy*', 'меня это не касается', 'this doesn’t apply to me'],
      ['pytania *dotyczą* pracy', 'вопросы касаются работы', 'the questions are about work'],
      [
        'rozmowa *dotyczyła* urlopu',
        'разговор был об отпуске',
        'the conversation was about holidays',
      ],
      [
        'zmiany będą *dotyczyć* wszystkich',
        'изменения коснутся всех',
        'the changes will affect everybody',
      ],
    ],
    [
      [
        'Proszę napisać w temacie, czego *dotyczy* wiadomość.',
        'Укажите в теме, о чём ваше сообщение.',
        'Please say in the subject line what your message is about.',
      ],
      [
        'Promocja nigdy nie *dotyczy* rzeczy, którą akurat trzymam w ręce.',
        'Скидка никогда не распространяется на то, что у меня в руках.',
        'The special offer never applies to the thing I happen to be holding.',
      ],
      [
        'Napis „nie karmić” *dotyczył* kaczek, ale Dzejson wziął go do siebie.',
        'Надпись «не кормить» относилась к уткам, но Джейсон принял её на свой счёт.',
        'The “do not feed” sign was about the ducks, but Dzejson took it personally.',
      ],
    ],
    [
      ['czego to *dotyczy*?', 'по какому вопросу?', 'what is it about?'],
      ['nie *dotyczy*', 'не относится (так пишут в анкетах)', 'not applicable (on a form)'],
    ],
    [
      'Касаться темы – dotyczyć, касаться рукой – dotykać. После обоих родительный без предлога: dotyczy pracy.',
      'It takes the genitive with no preposition: dotyczy pracy. Don’t mix it up with dotykać, to touch.',
    ]
  ),
  zależeć: page(
    [
      'Coś innego decyduje, jak będzie. A „zależy mi” znaczy: to dla mnie ważne.',
      'Быть таким, как решит кто-то или что-то другое. А zależy mi – «мне это важно».',
      'To be decided by something else. And zależy mi means “I care about it”.',
    ],
    [
      ['to *zależy*', 'смотря как', 'it depends'],
      ['ceny *zależą* od sezonu', 'цены зависят от сезона', 'prices depend on the season'],
      ['bardzo jej na tym *zależało*', 'для неё это было очень важно', 'it mattered to her a lot'],
      [
        'wszystko będzie *zależeć* od wyniku',
        'всё будет зависеть от результата',
        'everything will depend on the result',
      ],
    ],
    [
      [
        'Czas dostawy *zależy* od tego, gdzie pani mieszka.',
        'Срок доставки зависит от того, где вы живёте.',
        'The delivery time depends on where you live.',
      ],
      [
        'Bardzo mi *zależy* na tej pracy, dlatego przyszedłem dzień wcześniej.',
        'Мне очень нужна эта работа, поэтому я пришёл на день раньше.',
        'I really want this job, that’s why I’ve come a day early.',
      ],
      [
        'Od jednego guzika *zależała* godność taty, więc na weselu nie tańczył.',
        'От одной пуговицы зависело папино достоинство, так что на свадьбе он не танцевал.',
        'Dad’s dignity depended on a single button, so he didn’t dance at the wedding.',
      ],
    ],
    [
      ['to *zależy* od ciebie', 'это зависит от тебя', 'it’s up to you'],
      ['*zależy* mi na czasie', 'мне нужно побыстрее', 'I’m in a hurry'],
    ],
    [
      'Zależy od – «зависит от», а zależy mi na – «мне важно»: zależy mi na spokoju.',
      'There are two patterns: zależy od is “depends on”, zależy mi na is “I care about”: zależy mi na spokoju.',
    ]
  ),
  należeć: page(
    [
      'Być czyjąś własnością albo częścią jakiejś grupy.',
      'Быть чьей-то собственностью или частью группы.',
      'To be somebody’s property or a part of a group.',
    ],
    [
      ['do kogo *należy* ta kurtka?', 'чья это куртка?', 'whose jacket is this?'],
      ['*należę* do chóru', 'я пою в хоре', 'I’m in a choir'],
      ['te klucze *należą* do niej', 'это её ключи', 'these keys belong to her'],
      [
        'dom *należał* do dziadka',
        'дом принадлежал дедушке',
        'the house belonged to my grandfather',
      ],
      ['*należy* poczekać', 'следует подождать', 'you should wait'],
    ],
    [
      [
        'Wniosek *należy* wypełnić czarnym długopisem. Mam oczywiście niebieski.',
        'Заявление следует заполнить чёрной ручкой. У меня, конечно, синяя.',
        'The form must be filled in with a black pen. Mine, of course, is blue.',
      ],
      [
        'Ta część ogrodu *należy* do mieszkania na parterze.',
        'Эта часть сада относится к квартире на первом этаже.',
        'This part of the garden belongs to the ground-floor flat.',
      ],
      [
        'Bociana *należy* do osób, które śpiewają nawet w windzie.',
        'Бочана из тех, кто поёт даже в лифте.',
        'Bociana is one of those people who sing even in the lift.',
      ],
    ],
    [
      ['*należeć* do rodziny', 'быть членом семьи', 'to be part of the family'],
      ['*należeć* do najlepszych', 'быть одним из лучших', 'to be among the best'],
      ['ile się *należy*?', 'сколько с меня?', 'how much do I owe you?'],
    ],
    [
      'Принадлежать брату – należeć do brata: do и родительный, а не дательный.',
      'It’s należeć do and the genitive: należy do brata. And należy with an infinitive means “one should”.',
    ]
  ),
  stracić: page(
    [
      'Już czegoś nie mieć: pracy, czasu, nadziei. Klucze można raczej zgubić.',
      'Больше не иметь: работы, времени, надежды. А о ключах и зонтах говорят zgubić.',
      'To no longer have something: a job, time, hope. For keys and umbrellas it’s zgubić.',
    ],
    [
      ['*stracić* pracę', 'потерять работу', 'to lose your job'],
      ['tylko *tracimy* czas', 'мы только зря теряем время', 'we’re just wasting time'],
      ['nie *trać* nadziei', 'не теряй надежды', 'don’t lose hope'],
      ['*stracił* dużo pieniędzy', 'он потерял много денег', 'he lost a lot of money'],
      ['nic nie *stracisz*', 'ты ничего не потеряешь', 'you won’t lose anything'],
    ],
    [
      [
        'Jeśli nie wyślesz dokumentów do piątku, *stracisz* miejsce na kursie.',
        'Если не отправишь документы до пятницы, потеряешь место на курсе.',
        'If you don’t send the documents by Friday, you’ll lose your place on the course.',
      ],
      [
        'Pan Rudek *stracił* cierpliwość i wyniósł budzik na balkon.',
        'Рудек потерял терпение и вынес будильник на балкон.',
        'Rudek lost patience and put the alarm clock out on the balcony.',
      ],
      [
        'Drużyna *straciła* trzy punkty, a trener głos.',
        'Команда потеряла три очка, а тренер – голос.',
        'The team lost three points, and the coach lost his voice.',
      ],
    ],
    [
      ['*stracić* głowę', 'потерять голову', 'to lose your head'],
      ['*stracić* ochotę', 'потерять желание', 'to go off the idea'],
      ['*stracić* przytomność', 'потерять сознание', 'to lose consciousness'],
    ],
    [
      'Tracić похоже на «тратить», но значит «терять». Тратить деньги – wydawać: wydałam sto złotych.',
      'Something you can’t find is zgubić: zgubiłem klucze. Stracić is for a job, time, money or hope.',
    ]
  ),
  zyskać: page(
    [
      'Dostać coś dobrego: czas, pieniądze albo przyjaciela. Przeciwieństwo: stracić.',
      'Получить что-то хорошее: время, деньги или друга. Противоположность – stracić.',
      'To get something good, such as time, money or a friend. The opposite is stracić.',
    ],
    [
      ['*zyskałam* przyjaciela', 'у меня появился друг', 'I’ve made a friend'],
      ['co na tym *zyskam*?', 'что мне это даст?', 'what will I get out of it?'],
      ['wszyscy na tym *zyskują*', 'от этого все в выигрыше', 'everybody benefits from it'],
      ['obraz *zyskał* na wartości', 'картина выросла в цене', 'the painting has gone up in value'],
      ['żeby *zyskać* na czasie', 'чтобы выиграть время', 'to buy some time'],
    ],
    [
      [
        'Jeśli pojedziemy autostradą, *zyskamy* pół godziny.',
        'Если поедем по автостраде, выиграем полчаса.',
        'If we take the motorway, we’ll save half an hour.',
      ],
      [
        'Na naszym remoncie *zyskał* tylko sklep z farbami.',
        'На нашем ремонте выиграл только магазин красок.',
        'The only one to gain from our renovation was the paint shop.',
      ],
      [
        'Dzięki nowym okularom Teodor *zyskał* pewność siebie. I zobaczył, kto do niego macha.',
        'Благодаря новым очкам Теодор стал увереннее в себе. И увидел, кто ему машет.',
        'His new glasses have given Teodor confidence. He can also see who’s been waving at him.',
      ],
    ],
    [
      ['*zyskać* popularność', 'стать популярным', 'to become popular'],
      ['*zyskać* zaufanie', 'завоевать доверие', 'to win somebody’s trust'],
    ],
    [
      'Выиграть время – zyskać, а выиграть матч или в лотерею – wygrać.',
      'Zyskać is to gain something. To win a match or the lottery is wygrać.',
    ]
  ),
};
