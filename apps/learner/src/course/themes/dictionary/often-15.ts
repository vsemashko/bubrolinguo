import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  zakończenie: page(
    [
      'Ostatnia część filmu, książki albo spotkania.',
      'То, чем заканчивается фильм, книга или встреча.',
      'The last part of a film, a book or a meeting.',
    ],
    [
      ['szczęśliwe *zakończenie*', 'счастливый конец', 'a happy ending'],
      ['nie zdradzaj *zakończenia*', 'не рассказывай концовку', 'don’t give away the ending'],
      ['na *zakończenie* spotkania', 'в завершение встречи', 'to close the meeting'],
      ['przed *zakończeniem* pracy', 'перед окончанием работы', 'before finishing work'],
      [
        'nie mów mi o *zakończeniu*',
        'не говори мне про концовку',
        'don’t tell me about the ending',
      ],
      ['ta gra ma trzy *zakończenia*', 'у этой игры три концовки', 'this game has three endings'],
    ],
    [
      [
        'Na *zakończenie* roku szkolnego dzieci przynoszą nauczycielom kwiaty.',
        'В конце учебного года дети дарят учителям цветы.',
        'At the end of the school year, children bring their teachers flowers.',
      ],
      [
        'Zasnęłam przed *zakończeniem*, więc nadal nie wiem, kto to zrobił.',
        'Я заснула перед самым концом, так что до сих пор не знаю, кто это сделал.',
        'I fell asleep before the ending, so I still don’t know who did it.',
      ],
      [
        'Pan Rudek czyta najpierw *zakończenie*, żeby potem spać spokojnie.',
        'Рудек сначала читает концовку, чтобы потом спать спокойно.',
        'Rudek reads the ending first so that he can sleep in peace afterwards.',
      ],
    ],
    [
      ['na *zakończenie*', 'в заключение', 'to finish, finally'],
      ['nieoczekiwane *zakończenie*', 'неожиданная развязка', 'an unexpected ending'],
    ]
  ),
  produkt: page(
    [
      'Coś, co ktoś zrobił, żeby to sprzedać.',
      'То, что произвели, чтобы продавать: от йогурта до пылесоса.',
      'Something made in order to be sold, from yoghurt to a vacuum cleaner.',
    ],
    [
      ['świeże *produkty*', 'свежие продукты', 'fresh produce'],
      ['brak *produktu* w sklepie', 'товара нет в магазине', 'the product is out of stock'],
      ['zadowolony z *produktu*', 'доволен покупкой', 'happy with the product'],
      ['zapytaj o ten *produkt*', 'спроси об этом товаре', 'ask about this product'],
      ['lista *produktów*', 'список продуктов', 'a list of products'],
    ],
    [
      [
        'Szarlotka kupuje *produkty* na targu i zna każdego sprzedawcę po imieniu.',
        'Шарлотка покупает продукты на рынке и знает всех продавцов по имени.',
        'Szarlotka buys her ingredients at the market and knows every seller by name.',
      ],
      [
        'Ten *produkt* jest chwilowo niedostępny, proszę spróbować w przyszłym tygodniu.',
        'Этого товара временно нет, зайдите, пожалуйста, на следующей неделе.',
        'This product is temporarily unavailable, please try again next week.',
      ],
      [
        'W reklamie *produkt* sam myje okna, a w domu tylko ładnie stoi.',
        'В рекламе это средство само моет окна, а дома только красиво стоит.',
        'In the advert the product washes the windows by itself; at home it just stands there looking nice.',
      ],
    ],
    [
      ['*produkty* spożywcze', 'продукты питания', 'groceries'],
      ['*produkty* mleczne', 'молочные продукты', 'dairy products'],
    ],
    [
      '«Сходить за продуктами» – pójść na zakupy или po jedzenie. А produkty – это скорее слово из рецепта или с этикетки.',
      'Going out for food is pójść na zakupy; produkty belongs rather to recipes and labels.',
    ]
  ),
  mięso: page(
    [
      'To, z czego robi się kotlety, szynkę i rosół.',
      'То, из чего делают котлеты, ветчину и бульон.',
      'What cutlets, ham and chicken soup are made from.',
    ],
    [
      ['kilo *mięsa*', 'кило мяса', 'a kilo of meat'],
      ['nie jem *mięsa*', 'я не ем мяса', 'I don’t eat meat'],
      ['*mięso* na grilla', 'мясо для гриля', 'meat for the barbecue'],
      ['pierogi z *mięsem*', 'вареники с мясом', 'dumplings with meat'],
      ['w *mięsie* jest dużo białka', 'в мясе много белка', 'there’s a lot of protein in meat'],
    ],
    [
      [
        '*Mięso* trzeba rozmrozić w lodówce, a nie na kaloryferze.',
        'Мясо надо размораживать в холодильнике, а не на батарее.',
        'Meat should be defrosted in the fridge, not on the radiator.',
      ],
      [
        'Czy w tej zupie jest *mięso*?',
        'В этом супе есть мясо?',
        'Is there any meat in this soup?',
      ],
      [
        'Teodor kroi *mięso* na równe kostki i chyba mierzy je linijką.',
        'Теодор режет мясо ровными кубиками и, кажется, меряет их линейкой.',
        'Teodor cuts the meat into even cubes and seems to measure them with a ruler.',
      ],
    ],
    [
      ['*mięso* mielone', 'фарш', 'minced meat'],
      ['chude *mięso*', 'постное мясо', 'lean meat'],
    ],
    [
      'Фарш – это mięso mielone. Farsz по-польски – любая начинка, хоть из капусты с грибами.',
      'Minced meat is mięso mielone; farsz is any filling, even cabbage and mushrooms.',
    ]
  ),
  przerwać: page(
    [
      'Zrobić tak, że coś nagle przestaje trwać albo ktoś nie kończy zdania.',
      'Сделать так, что что-то останавливается на середине или кто-то не может договорить.',
      'To make something stop halfway, or not let somebody finish a sentence.',
    ],
    [
      ['nie *przerywaj* mi', 'не перебивай меня', 'don’t interrupt me'],
      ['*przerwali* mecz', 'матч прервали', 'the match was stopped'],
      ['*przerwijmy* na chwilę', 'прервёмся ненадолго', 'let’s stop for a moment'],
      ['*przerwała* studia', 'она прервала учёбу', 'she interrupted her studies'],
      ['deszcz *przerwał* nam piknik', 'дождь прервал наш пикник', 'rain cut our picnic short'],
    ],
    [
      [
        'Profesor *przerwał* wykład, bo nie mógł znaleźć okularów, które miał na nosie.',
        'Профессор прервал лекцию, потому что не мог найти очки, которые были у него на носу.',
        'The professor broke off his lecture because he couldn’t find the glasses on his own nose.',
      ],
      [
        'Strasznie *przerywa*, prawie cię nie słyszę, zadzwonię za chwilę.',
        'Связь всё время прерывается, я тебя почти не слышу, сейчас перезвоню.',
        'The line keeps cutting out, I can hardly hear you. I’ll call back in a moment.',
      ],
      [
        'Kiedy Bociana śpiewa, nikt nie śmie jej *przerwać*, nawet kurier.',
        'Когда Бочана поёт, никто не смеет её прервать, даже курьер.',
        'When Bociana is singing, nobody dares to interrupt her, not even a courier.',
      ],
    ],
    [
      ['*przerwać* ciszę', 'нарушить молчание', 'to break the silence'],
      ['*przerwać* w pół słowa', 'оборвать на полуслове', 'to cut off mid-sentence'],
    ]
  ),
  podejrzany: page(
    [
      'Coś z nim chyba jest nie tak i lepiej uważać.',
      'С ним, похоже, что-то не так, и лучше быть начеку.',
      'Something seems wrong with it, so it’s better to be careful.',
    ],
    [
      ['*podejrzany* link', 'подозрительная ссылка', 'a suspicious link'],
      ['*podejrzana* cisza', 'подозрительная тишина', 'a suspicious silence'],
      [
        'nie otwieraj *podejrzanych* wiadomości',
        'не открывай подозрительные письма',
        'don’t open suspicious messages',
      ],
      ['coś w tym jest *podejrzanego*', 'тут что-то нечисто', 'there’s something fishy about it'],
    ],
    [
      [
        'W pokoju dzieci panuje *podejrzana* cisza, idę sprawdzić.',
        'В детской подозрительно тихо, пойду проверю.',
        'It’s suspiciously quiet in the children’s room, I’ll go and check.',
      ],
      [
        'Cena jest tak niska, że aż *podejrzana*.',
        'Цена такая низкая, что это даже подозрительно.',
        'The price is so low that it’s suspicious.',
      ],
      [
        'Jeśli zobaczysz w tramwaju *podejrzaną* paczkę, powiedz o tym motorniczemu.',
        'Если увидишь в трамвае подозрительный пакет, скажи об этом водителю.',
        'If you see a suspicious package on the tram, tell the driver.',
      ],
    ],
    [
      ['*podejrzana* sprawa', 'тёмное дело', 'a fishy business'],
      ['*podejrzany* typ', 'подозрительный тип', 'a shady character'],
    ],
    [
      'В новостях podejrzany – это ещё и «подозреваемый»: policja przesłuchała podejrzanego.',
      'In the news podejrzany is also a noun, “a suspect”: policja przesłuchała podejrzanego.',
    ]
  ),
  oficjalny: page(
    [
      'Potwierdzony przez tych, którzy o tym decydują, albo bardzo poważny w stylu.',
      'Подтверждённый теми, кто решает, или очень строгий по тону.',
      'Confirmed by those in charge, or very formal in style.',
    ],
    [
      ['*oficjalny* dokument', 'официальный документ', 'an official document'],
      ['*oficjalne* pismo', 'официальное письмо', 'a formal letter'],
      ['na *oficjalnej* stronie', 'на официальном сайте', 'on the official website'],
      ['mówił *oficjalnym* tonem', 'он говорил официальным тоном', 'he spoke in a formal tone'],
      [
        'czekamy na *oficjalną* decyzję',
        'ждём официального решения',
        'we’re waiting for the official decision',
      ],
    ],
    [
      [
        '*Oficjalne* wyniki rekrutacji będą w poniedziałek na stronie uczelni.',
        'Официальные результаты приёма появятся в понедельник на сайте вуза.',
        'The official admission results will be on the university website on Monday.',
      ],
      [
        'Na *oficjalne* spotkanie włóż coś innego niż bluzę z kapturem.',
        'На официальную встречу надень что-нибудь посерьёзнее толстовки с капюшоном.',
        'Wear something other than a hoodie to the formal meeting.',
      ],
      [
        '*Oficjalna* wersja jest taka, że uciekł mi autobus.',
        'По официальной версии, автобус ушёл у меня из-под носа.',
        'The official version is that I just missed the bus.',
      ],
    ],
    [
      ['*oficjalna* wizyta', 'официальный визит', 'an official visit'],
      ['strój *oficjalny*', 'официальная одежда', 'formal dress'],
    ]
  ),
  zarówno: page(
    [
      'Łączy dwie rzeczy, które obie się liczą: to tak samo jak tamto.',
      'Связывает две вещи, и обе верны: и то, и это.',
      'It links two things that are both true: this one and that one too.',
    ],
    [
      ['*zarówno* dzieci, jak i dorośli', 'как дети, так и взрослые', 'children as well as adults'],
      ['*zarówno* w domu, jak i w pracy', 'и дома, и на работе', 'both at home and at work'],
      ['*zarówno* wczoraj, jak i dziś', 'и вчера, и сегодня', 'yesterday as well as today'],
      [
        'dobre *zarówno* na ciepło, jak i na zimno',
        'вкусно и горячим, и холодным',
        'good both hot and cold',
      ],
    ],
    [
      [
        'Kurs jest dla każdego, *zarówno* dla początkujących, jak i dla zaawansowanych.',
        'Курс для всех: как для начинающих, так и для продвинутых.',
        'The course is for everyone, beginners and advanced learners alike.',
      ],
      [
        'Bilet działa *zarówno* w tramwaju, jak i w autobusie.',
        'Билет действует и в трамвае, и в автобусе.',
        'The ticket is valid on trams as well as buses.',
      ],
      [
        'Kot śpi *zarówno* na łóżku, jak i na klawiaturze, byle nie w swoim koszyku.',
        'Кот спит и на кровати, и на клавиатуре, лишь бы не в своей корзинке.',
        'The cat sleeps on the bed as well as on the keyboard, anywhere but in its own basket.',
      ],
    ],
    [
      ['*zarówno* jeden, jak i drugi', 'и тот, и другой', 'both of them'],
      [
        '*zarówno* teraz, jak i w przyszłości',
        'как сейчас, так и в будущем',
        'now and in the future',
      ],
    ],
    [
      'Вторая половина пары – jak i, а не просто i: zarówno w domu, jak i w pracy.',
      'The second half of the pair is jak i, not just i: zarówno w domu, jak i w pracy.',
    ]
  ),
  liceum: page(
    [
      'Szkoła po podstawówce, przed studiami, z maturą na końcu.',
      'Школа между основной, восьмилетней, и вузом; в конце сдают выпускные экзамены – matura.',
      'The school between primary school and university, ending with the matura exam.',
    ],
    [
      ['chodzić do *liceum*', 'учиться в лицее', 'to go to secondary school'],
      ['kolega z *liceum*', 'школьный приятель', 'a friend from secondary school'],
      ['uczy w *liceum*', 'преподаёт в старших классах', 'teaches at a secondary school'],
      ['w mieście są dwa *licea*', 'в городе два лицея', 'there are two secondary schools in town'],
      ['ranking *liceów*', 'рейтинг лицеев', 'a ranking of secondary schools'],
    ],
    [
      [
        'W *liceum* uczyłam się niemieckiego, a pamiętam z niego tylko jedno słowo.',
        'В старших классах я учила немецкий, а помню из него только одно слово.',
        'I learnt German at secondary school and remember exactly one word of it.',
      ],
      [
        'Nauka w *liceum* trwa w Polsce cztery lata.',
        'В польском лицее учатся четыре года.',
        'Secondary school in Poland lasts four years.',
      ],
      [
        'Po *liceum* córka chce studiować weterynarię.',
        'После лицея дочь хочет учиться на ветеринара.',
        'After secondary school our daughter wants to study veterinary medicine.',
      ],
    ],
    [
      ['*liceum* ogólnokształcące', 'общеобразовательный лицей', 'a general secondary school'],
      ['skończyć *liceum*', 'окончить лицей', 'to finish secondary school'],
    ],
    [
      'В единственном числе liceum не склоняется: w liceum, z liceum. Во множественном склоняется: licea, liceów.',
      'In the singular it never changes: w liceum, z liceum. The plural does: licea, liceów.',
    ]
  ),
  śniadanie: page(
    ['Pierwszy posiłek dnia.', 'Первая еда за день, обычно утром.', 'The first meal of the day.'],
    [
      ['zjeść *śniadanie*', 'позавтракать', 'to have breakfast'],
      [
        'co chcesz na *śniadanie*?',
        'что ты хочешь на завтрак?',
        'what would you like for breakfast?',
      ],
      ['przed *śniadaniem*', 'до завтрака', 'before breakfast'],
      ['nocleg bez *śniadania*', 'ночлег без завтрака', 'a room without breakfast'],
      ['porozmawiamy przy *śniadaniu*', 'поговорим за завтраком', 'we’ll talk over breakfast'],
    ],
    [
      [
        'Drugie *śniadanie* biorę do pracy w pudełku.',
        'Второй завтрак я беру на работу в контейнере.',
        'I take my mid-morning snack to work in a box.',
      ],
      [
        'Dzejson je na *śniadanie* sześć jajek i pyta, co będzie na deser.',
        'Джейсон ест на завтрак шесть яиц и спрашивает, что будет на десерт.',
        'Dzejson has six eggs for breakfast and asks what’s for pudding.',
      ],
      [
        'W niedziele *śniadania* trwają u nas do południa i płynnie przechodzą w obiad.',
        'По воскресеньям завтраки длятся у нас до полудня и плавно переходят в обед.',
        'On Sundays our breakfasts last until noon and slide smoothly into lunch.',
      ],
    ],
    [
      ['drugie *śniadanie*', 'перекус в середине дня', 'a mid-morning snack'],
      ['*śniadanie* wliczone w cenę', 'завтрак включён в стоимость', 'breakfast included'],
    ],
    [
      'Глагола «завтракать» в обычной речи нет: говорят jeść śniadanie, zjeść śniadanie.',
      'There’s no everyday one-word verb for having breakfast: say jeść śniadanie or zjeść śniadanie.',
    ]
  ),
  śledztwo: page(
    [
      'Szukanie, kto to zrobił i jak było naprawdę.',
      'Когда выясняют, кто это сделал и как всё было на самом деле.',
      'Finding out who did it and what really happened.',
    ],
    [
      ['prowadzić *śledztwo*', 'вести расследование', 'to conduct an investigation'],
      ['wyniki *śledztwa*', 'результаты следствия', 'the findings of the investigation'],
      [
        'prokurator kieruje *śledztwem*',
        'следствием руководит прокурор',
        'a prosecutor is in charge of the investigation',
      ],
      ['nowy trop w *śledztwie*', 'новая зацепка в деле', 'a new lead in the investigation'],
    ],
    [
      [
        'W tym filmie *śledztwo* prowadzi emerytowana nauczycielka.',
        'В этом фильме расследование ведёт учительница на пенсии.',
        'In this film the investigation is led by a retired teacher.',
      ],
      [
        'Policja nie podaje szczegółów, bo *śledztwo* trwa.',
        'Полиция не сообщает подробностей, так как идёт следствие.',
        'The police aren’t giving details because the investigation is ongoing.',
      ],
      [
        'Profesor wszczął *śledztwo* w sprawie przestawionego fotela i przesłuchał odkurzacz.',
        'Профессор начал расследование по делу о передвинутом кресле и допросил пылесос.',
        'The professor opened an inquiry into who had moved his armchair and questioned the vacuum cleaner.',
      ],
    ],
    [
      ['*śledztwo* dziennikarskie', 'журналистское расследование', 'a journalistic investigation'],
      ['wszcząć *śledztwo*', 'возбудить дело', 'to open an investigation'],
    ]
  ),
  wyjątek: page(
    [
      'Coś, czego zasada nie obejmuje.',
      'То, на что общее правило не распространяется.',
      'Something the general rule doesn’t apply to.',
    ],
    [
      ['nie ma *wyjątków*', 'исключений нет', 'there are no exceptions'],
      ['z *wyjątkiem* niedziel', 'за исключением воскресений', 'except Sundays'],
      ['jesteś *wyjątkiem*', 'ты исключение', 'you’re an exception'],
      ['w drodze *wyjątku*', 'в порядке исключения', 'as an exception'],
      ['od reguły są *wyjątki*', 'из правила есть исключения', 'there are exceptions to the rule'],
    ],
    [
      [
        'Wszyscy z *wyjątkiem* jednej osoby przynieśli dokumenty.',
        'Все, за исключением одного человека, принесли документы.',
        'Everyone except one person brought their documents.',
      ],
      [
        'Ta polska końcówka ma tyle *wyjątków*, że sama czuje się jak wyjątek.',
        'У этого польского окончания столько исключений, что оно само чувствует себя исключением.',
        'This Polish ending has so many exceptions that it feels like one itself.',
      ],
      [
        'Pan Rudek nikogo nie wpuszcza po obiedzie, *wyjątkiem* jest listonosz z emeryturą.',
        'Рудек никого не пускает после обеда, исключение составляет почтальон с пенсией.',
        'Rudek lets nobody in after lunch; the exception is the postman bringing his pension.',
      ],
    ],
    [
      ['z *wyjątkiem*', 'за исключением', 'with the exception of'],
      ['zrobić *wyjątek*', 'сделать исключение', 'to make an exception'],
    ]
  ),
  sprowadzić: page(
    [
      'Postarać się, żeby ktoś albo coś tu przyjechało z daleka.',
      'Сделать так, чтобы что-то или кого-то доставили сюда издалека.',
      'To get something or somebody brought here from elsewhere.',
    ],
    [
      ['*sprowadzić* auto z zagranicy', 'пригнать машину из-за границы', 'to import a car'],
      [
        '*sprowadzamy* owoce z Hiszpanii',
        'мы ввозим фрукты из Испании',
        'we import fruit from Spain',
      ],
      ['*sprowadziła* fachowca', 'она привела мастера', 'she got a specialist in'],
      ['*sprowadź* dzieci na dół', 'приведи детей вниз', 'bring the children downstairs'],
      ['*sprowadził* się do Krakowa', 'он переехал в Краков', 'he moved to Kraków'],
    ],
    [
      [
        'Księgarnia może *sprowadzić* tę książkę w ciągu tygodnia.',
        'Книжный может заказать и привезти эту книгу за неделю.',
        'The bookshop can get this book in within a week.',
      ],
      [
        'Szarlotka *sprowadza* wanilię aż z Madagaskaru i liczy każdą laskę.',
        'Шарлотка выписывает ваниль с самого Мадагаскара и считает каждый стручок.',
        'Szarlotka has vanilla shipped all the way from Madagascar and counts every pod.',
      ],
      [
        'Wszystko można *sprowadzić* do jednego pytania: kto za to zapłaci?',
        'Всё можно свести к одному вопросу: кто будет платить?',
        'It all comes down to one question: who is going to pay?',
      ],
    ],
    [
      ['*sprowadzić* pomoc', 'привести помощь', 'to fetch help'],
      ['*sprowadzać* na złą drogę', 'сбивать с пути', 'to lead astray'],
    ],
    [
      'Sprowadzić się – это переехать куда-то жить: sprowadzili się w maju.',
      'Sprowadzić się means to move in somewhere: sprowadzili się w maju.',
    ]
  ),
  charakter: page(
    [
      'To, jaki ktoś jest w środku: miły, uparty, spokojny.',
      'То, какой человек внутри: добрый, упрямый, спокойный.',
      'What somebody is like inside: kind, stubborn, calm.',
    ],
    [
      ['silny *charakter*', 'сильный характер', 'a strong character'],
      ['cechy *charakteru*', 'черты характера', 'character traits'],
      ['kobieta z *charakterem*', 'женщина с характером', 'a woman of character'],
      ['to nie leży w jego *charakterze*', 'это не в его характере', 'it’s not in his character'],
      ['różne *charaktery*', 'разные характеры', 'different characters'],
    ],
    [
      [
        'Mamy zupełnie różne *charaktery*, dlatego dobrze nam się razem mieszka.',
        'У нас совсем разные характеры, поэтому нам хорошо живётся вместе.',
        'Our characters are completely different, which is why we live together so well.',
      ],
      [
        'Spotkanie miało nieformalny *charakter*.',
        'Встреча носила неформальный характер.',
        'The meeting was informal in nature.',
      ],
      [
        'Stary tramwaj ma *charakter*: rusza, kiedy sam uzna to za stosowne.',
        'У старого трамвая есть характер: он трогается, когда сам сочтёт нужным.',
        'The old tram has character: it sets off when it sees fit.',
      ],
    ],
    [
      ['mieć dobry *charakter*', 'иметь добрый нрав', 'to be good-natured'],
      ['*charakter* pisma', 'почерк', 'handwriting'],
    ],
    [
      '«Персонаж» в книге или фильме – postać, а charakter – это нрав.',
      'A character in a book or film is postać; charakter is somebody’s nature.',
    ]
  ),
  emocja: page(
    [
      'Silne uczucie, na przykład radość, złość albo strach.',
      'Сильное чувство: радость, злость, страх.',
      'A strong feeling such as joy, anger or fear.',
    ],
    [
      ['pełen *emocji*', 'полный эмоций', 'full of emotion'],
      ['nie ulegaj *emocjom*', 'не поддавайся эмоциям', 'don’t give in to your emotions'],
      ['mówić bez *emocji*', 'говорить без эмоций', 'to speak without emotion'],
      ['co za *emocje*!', 'вот это страсти!', 'how exciting!'],
      ['nie panuje nad *emocjami*', 'не владеет собой', 'can’t control their emotions'],
    ],
    [
      [
        'Najpierw ochłoń, a potem odpisz, bo na razie przemawiają przez ciebie *emocje*.',
        'Сначала остынь, а потом отвечай, пока что в тебе говорят эмоции.',
        'Cool down first and then reply, it’s your emotions talking now.',
      ],
      [
        'Finał szachowy wzbudził takie *emocje*, że ktoś aż kichnął.',
        'Шахматный финал вызвал такие страсти, что кто-то даже чихнул.',
        'The chess final stirred such excitement that somebody actually sneezed.',
      ],
      [
        'Dzieci uczą się w przedszkolu nazywać swoje *emocje*.',
        'В детском саду дети учатся называть свои эмоции.',
        'At nursery children learn to name their emotions.',
      ],
    ],
    [
      ['wzbudzać *emocje*', 'вызывать бурные чувства', 'to stir emotions'],
      ['ukrywać *emocje*', 'скрывать чувства', 'to hide one’s emotions'],
    ]
  ),
  fala: page(
    [
      'Woda, która się podnosi i idzie w stronę brzegu. Także coś, co przychodzi masowo.',
      'Вода, которая поднимается и катится к берегу. А ещё всё, что приходит разом.',
      'Water rising and rolling towards the shore. Also anything that arrives all at once.',
    ],
    [
      ['wysokie *fale*', 'высокие волны', 'high waves'],
      ['*fala* upałów', 'волна жары', 'a heatwave'],
      ['skakać przez *fale*', 'прыгать через волны', 'to jump the waves'],
      ['szum *fal*', 'шум волн', 'the sound of the waves'],
      ['po pierwszej *fali* mrozów', 'после первой волны морозов', 'after the first cold snap'],
    ],
    [
      [
        'Idzie *fala* upałów, więc przynieś wentylator z piwnicy.',
        'Идёт волна жары, так что принеси вентилятор из подвала.',
        'A heatwave is coming, so bring the fan up from the cellar.',
      ],
      [
        'Na plaży wisi czerwona flaga: *fale* są dziś zbyt duże, żeby się kąpać.',
        'На пляже висит красный флаг: волны сегодня слишком большие, чтобы купаться.',
        'The red flag is up on the beach: the waves are too big for swimming today.',
      ],
      [
        'Po ogłoszeniu wyprzedaży przez sklep przeszła *fala* ludzi z koszykami.',
        'После объявления о распродаже по магазину прокатилась волна людей с корзинками.',
        'Once the sale was announced, a wave of people with baskets swept through the shop.',
      ],
    ],
    [
      ['być na *fali*', 'быть на волне успеха', 'to be on a roll'],
      ['*fale* radiowe', 'радиоволны', 'radio waves'],
    ]
  ),
  dyskusja: page(
    [
      'Rozmowa, w której ludzie mówią, co myślą, i podają argumenty.',
      'Разговор, где люди высказывают мнения и приводят доводы.',
      'A conversation in which people give their views and argue for them.',
    ],
    [
      ['brać udział w *dyskusji*', 'участвовать в обсуждении', 'to take part in a discussion'],
      ['otworzyć *dyskusję*', 'открыть обсуждение', 'to open the discussion'],
      ['bez *dyskusji*', 'без разговоров', 'no arguing'],
      ['po długich *dyskusjach*', 'после долгих споров', 'after long discussions'],
      ['nie mam ochoty na *dyskusje*', 'мне не хочется спорить', 'I don’t feel like arguing'],
    ],
    [
      [
        'Po długiej *dyskusji* wybraliśmy tę samą pizzę co zawsze.',
        'После долгого обсуждения мы выбрали ту же пиццу, что и всегда.',
        'After a long discussion we chose the same pizza as always.',
      ],
      [
        'Zapraszamy na *dyskusję* o przyszłości naszej dzielnicy.',
        'Приглашаем на обсуждение будущего нашего района.',
        'Join us for a discussion about the future of our neighbourhood.',
      ],
      [
        '„Marsz do ładowarki i bez *dyskusji*!” – rozkazał Teodor robotowi sprzątającemu.',
        '«Марш на зарядку, и без разговоров!» – приказал Теодор роботу-пылесосу.',
        '“Off to your charger, and no arguing!” Teodor told the robot vacuum cleaner.',
      ],
    ],
    [
      ['gorąca *dyskusja*', 'жаркий спор', 'a heated discussion'],
      ['temat do *dyskusji*', 'тема для обсуждения', 'a topic for discussion'],
    ]
  ),
  gdyż: page(
    [
      'Podaje powód, tak jak „bo”, ale w piśmie i w oficjalnej mowie.',
      'То же, что «bo», но из объявлений, писем и докладов.',
      'The same as bo, but found in notices, letters and speeches.',
    ],
    [
      [
        'odmawiamy, *gdyż* minął termin',
        'отказываем, так как срок истёк',
        'we refuse, as the deadline has passed',
      ],
      [
        'proszę o wyrozumiałość, *gdyż* dopiero zaczynam',
        'прошу снисхождения, поскольку я только начинаю',
        'please bear with me, as I’m new here',
      ],
      [
        'wyszliśmy wcześniej, *gdyż* padało',
        'мы ушли раньше, так как шёл дождь',
        'we left early since it was raining',
      ],
      [
        'nie jest to proste, *gdyż* brakuje danych',
        'это непросто, поскольку не хватает данных',
        'it isn’t simple, as data are missing',
      ],
    ],
    [
      [
        'Winda nie działa, *gdyż* czekamy na części.',
        'Лифт не работает, так как мы ждём запчасти.',
        'The lift is out of order, as we are waiting for parts.',
      ],
      [
        'Piszę do państwa, *gdyż* paczka do dziś nie dotarła.',
        'Пишу вам, поскольку посылка до сих пор не пришла.',
        'I am writing to you because the parcel has still not arrived.',
      ],
      [
        'Kot odmówił udziału w zdjęciu, *gdyż* był w tym czasie pod łóżkiem.',
        'Кот отказался участвовать в съёмке, поскольку находился в это время под кроватью.',
        'The cat declined to take part in the photo, being under the bed at the time.',
      ],
    ],
    [
      ['*gdyż*, jak wiadomo, …', 'поскольку, как известно, …', 'for, as everyone knows, …'],
      ['*gdyż* w przeciwnym razie', 'поскольку в противном случае', 'since otherwise'],
    ],
    [
      'С gdyż фразу не начинают: оно стоит только во второй части. В начале – ponieważ или skoro.',
      'A sentence never starts with gdyż: it only opens the second half. At the start use ponieważ or skoro.',
    ]
  ),
  prezes: page(
    [
      'Ktoś, kto kieruje całą firmą albo organizacją.',
      'Человек, который руководит всей фирмой или организацией.',
      'The person who runs a whole company or organisation.',
    ],
    [
      ['gabinet *prezesa*', 'кабинет директора', 'the president’s office'],
      ['zanieś to *prezesowi*', 'отнеси это директору', 'take this to the president'],
      ['spotkanie z *prezesem*', 'встреча с главой компании', 'a meeting with the chairman'],
      ['nowi *prezesi* spółek', 'новые главы компаний', 'new company presidents'],
    ],
    [
      [
        '*Prezes* naszej spółdzielni przyjmuje mieszkańców we wtorki.',
        'Председатель нашего кооператива принимает жильцов по вторникам.',
        'The chairman of our housing cooperative sees residents on Tuesdays.',
      ],
      [
        'Karolina miała przeprowadzić wywiad z *prezesem*, a rozmawiała z portierem.',
        'Каролина должна была взять интервью у директора, а поговорила с вахтёром.',
        'Karolina was supposed to interview the president and ended up talking to the doorman.',
      ],
      [
        'Nowy *prezes* obiecał mniej zebrań i zwołał zebranie, żeby to omówić.',
        'Новый директор пообещал меньше собраний и созвал собрание, чтобы это обсудить.',
        'The new president promised fewer meetings and called a meeting to discuss it.',
      ],
    ],
    [
      ['*prezes* zarządu', 'председатель правления', 'the chairman of the board'],
      ['pan *prezes*', 'господин директор', 'Mr President (of a company)'],
    ],
    [
      'Это не президент страны: тот prezydent. Prezydentem зовётся и мэр большого города.',
      'A company’s prezes is not a prezydent: that is the head of state, or the mayor of a large city.',
    ]
  ),
  'do zobaczenia': page(
    [
      'Mówisz to na pożegnanie, kiedy jeszcze się spotkacie.',
      'Так прощаются, когда ещё увидятся.',
      'What you say on parting when you will meet again.',
    ],
    [
      ['*do zobaczenia* jutro', 'до завтра', 'see you tomorrow'],
      ['*do zobaczenia* wkrótce', 'до скорого', 'see you soon'],
      ['no to *do zobaczenia*', 'ну, увидимся', 'well, see you then'],
      ['*do zobaczenia* na zajęciach', 'увидимся на занятиях', 'see you in class'],
    ],
    [
      [
        'Dziękujemy za wspólny wieczór i *do zobaczenia* za tydzień.',
        'Спасибо, что провели этот вечер с нами, до встречи через неделю.',
        'Thank you for spending the evening with us, and see you next week.',
      ],
      [
        '*Do zobaczenia* na peronie, będę tym z wielką walizką.',
        'Увидимся на перроне, меня можно узнать по огромному чемодану.',
        'See you on the platform, I’ll be the one with the huge suitcase.',
      ],
      [
        'Klientka postanowiła sama obciąć sobie grzywkę. „*Do zobaczenia* jutro” – powiedział Dzejson.',
        'Клиентка решила сама подстричь себе чёлку. «До завтра», – сказал Джейсон.',
        'A customer decided to cut her own fringe. “See you tomorrow,” said Dzejson.',
      ],
    ],
    [
      ['*do zobaczenia* niebawem', 'до скорой встречи', 'see you before long'],
      ['*do zobaczenia* na miejscu', 'увидимся на месте', 'see you there'],
    ]
  ),
  zdradzić: page(
    [
      'Powiedzieć coś, co miało być tajemnicą, albo nie być wiernym.',
      'Рассказать то, что было тайной, или не сохранить верность.',
      'To tell what was meant to be secret, or to be unfaithful.',
    ],
    [
      ['nie *zdradzę* ci tego', 'я тебе этого не скажу', 'I won’t tell you that'],
      ['*zdradził* nas uśmiech', 'нас выдала улыбка', 'our smile gave us away'],
      ['*zdradź* chociaż imię', 'назови хотя бы имя', 'at least reveal the name'],
      ['aktorka *zdradza* plany', 'актриса раскрывает планы', 'the actress reveals her plans'],
      ['nigdy jej nie *zdradzał*', 'он ей никогда не изменял', 'he never cheated on her'],
    ],
    [
      [
        'Kucharz *zdradził* nam, że sekret tej zupy to dużo czasu i jeszcze więcej masła.',
        'Повар открыл нам, что секрет этого супа – много времени и ещё больше масла.',
        'The chef let us in on the secret of this soup: plenty of time and even more butter.',
      ],
      [
        'Mina Teodora *zdradza*, że ktoś ruszał jego narzędzia.',
        'По лицу Теодора видно, что кто-то трогал его инструменты.',
        'Teodor’s face gives away that somebody has been touching his tools.',
      ],
      [
        'Organizatorzy nie *zdradzają* jeszcze, kto wystąpi na festiwalu.',
        'Организаторы пока не раскрывают, кто выступит на фестивале.',
        'The organisers aren’t saying yet who will perform at the festival.',
      ],
    ],
    [
      ['*zdradzić* tajemnicę', 'выдать тайну', 'to give away a secret'],
      ['*zdradzać* objawy', 'проявлять признаки', 'to show signs'],
    ],
    [
      'Изменить жене – zdradzić żonę: винительный, а не дательный. А «изменить план» – zmienić plan.',
      'To cheat on somebody takes a direct object: zdradzić żonę. To change a plan is zmienić.',
    ]
  ),
  ptak: page(
    [
      'Zwierzę ze skrzydłami, piórami i dziobem.',
      'Животное с крыльями, перьями и клювом.',
      'An animal with wings, feathers and a beak.',
    ],
    [
      ['karmnik dla *ptaków*', 'кормушка для птиц', 'a bird feeder'],
      ['nasyp *ptakom* ziarna', 'насыпь птицам зерна', 'put out some seed for the birds'],
      ['z lotu *ptaka*', 'с высоты птичьего полёта', 'from a bird’s-eye view'],
      [
        'opowiadał o rzadkim *ptaku*',
        'он рассказывал о редкой птице',
        'he talked about a rare bird',
      ],
      ['obserwować *ptaki*', 'наблюдать за птицами', 'to go birdwatching'],
    ],
    [
      [
        'Na jesieni wiele *ptaków* odlatuje na południe.',
        'Осенью многие птицы улетают на юг.',
        'In autumn many birds fly south.',
      ],
      [
        '*Ptak* usiadł na masce auta i patrzył, jak je myję.',
        'Птица села на капот и смотрела, как я мою машину.',
        'A bird sat down on the bonnet and watched me wash the car.',
      ],
      [
        'Chlebem lepiej nie karmić *ptaków* w parku.',
        'Птиц в парке лучше не кормить хлебом.',
        'It’s better not to feed bread to the birds in the park.',
      ],
    ],
    [
      ['*ptak* drapieżny', 'хищная птица', 'a bird of prey'],
      ['*ptaki* wędrowne', 'перелётные птицы', 'migratory birds'],
    ]
  ),
  alkohol: page(
    [
      'Napój taki jak piwo, wino czy wódka, albo to, co w nim uderza do głowy.',
      'Напитки вроде пива и вина, а ещё спирт, который в них есть.',
      'Drinks such as beer and wine, or the substance in them that goes to your head.',
    ],
    [
      ['sklep z *alkoholem*', 'алкогольный магазин', 'an off-licence'],
      ['napój bez *alkoholu*', 'безалкогольный напиток', 'an alcohol-free drink'],
      ['zawartość *alkoholu*', 'содержание алкоголя', 'alcohol content'],
      [
        '*alkohol* tylko dla pełnoletnich',
        'спиртное только совершеннолетним',
        'alcohol for over-18s only',
      ],
      ['półka z mocnymi *alkoholami*', 'полка с крепкими напитками', 'the spirits shelf'],
    ],
    [
      [
        'Prowadzę, więc dziś nie piję *alkoholu*.',
        'Я за рулём, так что сегодня не пью.',
        'I’m driving, so no alcohol for me today.',
      ],
      [
        'Przy kasie mogą poprosić o dowód, kiedy kupujesz *alkohol*.',
        'На кассе могут попросить документ, когда ты покупаешь спиртное.',
        'You may be asked for ID at the till when you buy alcohol.',
      ],
      [
        'W tym cieście nie ma *alkoholu*, mogą je jeść także dzieci.',
        'В этом пироге нет алкоголя, его можно и детям.',
        'There’s no alcohol in this cake, so children can have it too.',
      ],
    ],
    [
      ['mocny *alkohol*', 'крепкий алкоголь', 'spirits'],
      ['pod wpływem *alkoholu*', 'в нетрезвом виде', 'under the influence of alcohol'],
    ],
    ['Ударение в alkohol – на «ko»: al-KO-hol.', 'Mind the stress: al-KO-hol.']
  ),
  nadać: page(
    [
      'Oddać przesyłkę, żeby pojechała do kogoś. Także dać czemuś nazwę albo kształt.',
      'Сдать посылку, чтобы её доставили. А ещё дать имя или придать форму.',
      'To hand in a parcel for delivery. Also to give something a name or a shape.',
    ],
    [
      ['*nadam* to jutro', 'я отправлю это завтра', 'I’ll post it tomorrow'],
      ['*nadaj* list polecony', 'отправь письмо заказным', 'send the letter by registered post'],
      ['*nadali* psu imię', 'они дали собаке кличку', 'they gave the dog a name'],
      [
        'radio *nadaje* całą dobę',
        'радио вещает круглосуточно',
        'the radio broadcasts round the clock',
      ],
      [
        '*nadawała* bagaż na lotnisku',
        'она сдавала багаж в аэропорту',
        'she was checking in her luggage',
      ],
    ],
    [
      [
        'Paczkę można *nadać* także w automacie przed sklepem.',
        'Посылку можно отправить и через автомат перед магазином.',
        'You can also send the parcel from the locker outside the shop.',
      ],
      [
        'Radio *nadaje* wiadomości co godzinę, a Karolina ani razu nie ziewnęła do mikrofonu.',
        'Радио передаёт новости каждый час, а Каролина ни разу не зевнула в микрофон.',
        'The station broadcasts the news every hour, and Karolina has not yawned into the microphone once.',
      ],
      [
        'Czosnek *nadał* zupie charakter, a całej klatce zapach.',
        'Чеснок придал супу характер, а всему подъезду запах.',
        'The garlic gave the soup character and the whole stairwell a smell.',
      ],
    ],
    [
      ['*nadać* bagaż', 'сдать багаж', 'to check in luggage'],
      ['*nadawać* sens', 'придавать смысл', 'to give meaning'],
    ],
    [
      'С się смысл другой: nadawać się – это «годиться, подходить»: ten garnek nadaje się do zupy.',
      'With się the meaning changes: nadawać się is “to be suitable”: ten garnek nadaje się do zupy.',
    ]
  ),
  latać: page(
    [
      'Poruszać się w powietrzu, tam i z powrotem albo regularnie.',
      'Двигаться по воздуху: туда-сюда или регулярно. Ещё так говорят о беготне.',
      'To move through the air, to and fro or regularly. Also said of dashing about.',
    ],
    [
      [
        '*latam* do domu dwa razy w roku',
        'я летаю домой два раза в год',
        'I fly home twice a year',
      ],
      ['ptaki *latają* nisko', 'птицы летают низко', 'the birds are flying low'],
      [
        '*latała* po sklepach cały dzień',
        'она весь день бегала по магазинам',
        'she was dashing round the shops all day',
      ],
      ['nie *lataj* bez czapki', 'не бегай без шапки', 'don’t run around without a hat'],
    ],
    [
      [
        'Teodor woli pociąg, bo nie lubi *latać*.',
        'Теодор предпочитает поезд, потому что не любит летать.',
        'Teodor prefers the train because he doesn’t like flying.',
      ],
      [
        'Stąd samoloty *latają* do Londynu codziennie.',
        'Отсюда самолёты летают в Лондон каждый день.',
        'Planes fly from here to London every day.',
      ],
      [
        'Profesor *lata* po piętrach i szuka sali, w której już trwa jego wykład.',
        'Профессор бегает по этажам и ищет аудиторию, где уже идёт его лекция.',
        'The professor is dashing from floor to floor, looking for the room where his lecture has already begun.',
      ],
    ],
    [
      ['*latać* samolotem', 'летать самолётом', 'to travel by plane'],
      [
        '*latać* z kwiatka na kwiatek',
        'порхать с цветка на цветок',
        'to flit from one thing to another',
      ],
    ],
    [
      'Latać – туда-сюда или регулярно; один рейс прямо сейчас – lecieć: właśnie lecę do Gdańska.',
      'Latać is repeated or to and fro; one flight now is lecieć: właśnie lecę do Gdańska.',
    ]
  ),
  wrzucić: page(
    [
      'Jednym ruchem rzucić coś do środka. Także dodać coś do internetu.',
      'Одним движением кинуть что-то внутрь. А ещё выложить в интернет.',
      'To toss something inside in one go. Also to post something online.',
    ],
    [
      ['*wrzuć* list do skrzynki', 'брось письмо в ящик', 'drop the letter in the box'],
      [
        '*wrzucę* rzeczy do pralki',
        'закину вещи в стиралку',
        'I’ll bung the things in the washing machine',
      ],
      ['*wrzuciła* zdjęcia do sieci', 'она выложила фото в сеть', 'she posted the photos online'],
      [
        'nie *wrzucaj* szkła do papieru',
        'не бросай стекло в бумагу',
        'don’t put glass in the paper bin',
      ],
      [
        '*wrzucili* pieniądze do puszki',
        'они опустили деньги в копилку для сбора',
        'they put money in the collection tin',
      ],
    ],
    [
      [
        'Kiedy woda się zagotuje, posól ją i *wrzuć* makaron.',
        'Когда вода закипит, посоли её и засыпь макароны.',
        'When the water boils, add salt and throw in the pasta.',
      ],
      [
        '*Wrzuciłam* klucze do torby i od tej pory nikt ich nie widział.',
        'Я бросила ключи в сумку, и с тех пор их никто не видел.',
        'I dropped my keys into my bag and nobody has seen them since.',
      ],
      [
        'Dzejson *wrzuca* do sieci każdą fryzurę, także tę własną sprzed lat.',
        'Джейсон выкладывает в сеть каждую причёску, даже свою собственную многолетней давности.',
        'Dzejson posts every hairstyle online, even his own from years ago.',
      ],
    ],
    [
      ['*wrzucić* bieg', 'включить передачу', 'to put the car in gear'],
      ['*wrzucić* na luz', 'расслабиться, не напрягаться', 'to take it easy'],
    ],
    [
      'Бросить курить – это rzucić palenie, без w-. Wrzucić – только внутрь чего-то.',
      'To give up smoking is rzucić, without w-. Wrzucić is only into something.',
    ]
  ),
  wczesny: page(
    [
      'Taki, który jest na początku dnia, roku albo przed zwykłą porą.',
      'Тот, что бывает в начале дня или года, или раньше обычного.',
      'Happening at the start of the day or year, or before the usual time.',
    ],
    [
      ['*wczesna* wiosna', 'ранняя весна', 'early spring'],
      ['od *wczesnych* godzin', 'с раннего утра', 'from the early hours'],
      ['*wczesnym* popołudniem', 'в начале второй половины дня', 'in the early afternoon'],
      ['*wcześniejszy* pociąg', 'поезд пораньше', 'an earlier train'],
      ['we *wczesnym* dzieciństwie', 'в раннем детстве', 'in early childhood'],
    ],
    [
      [
        'Jeśli ci pasuje, mam też *wcześniejszy* termin, we wtorek o ósmej.',
        'Если тебе удобно, есть и время пораньше: во вторник в восемь.',
        'If it suits you, I also have an earlier slot, on Tuesday at eight.',
      ],
      [
        '*Wczesnym* rankiem w parku są tylko biegacze i bardzo senne psy.',
        'Ранним утром в парке только бегуны и очень сонные собаки.',
        'In the early morning the park holds only joggers and very sleepy dogs.',
      ],
      [
        'Dla pana Rudka dziewiąta to *wczesna* pora, a czternasta to pora na drzemkę.',
        'Для Рудека девять часов – это рань, а два часа дня – время вздремнуть.',
        'For Rudek nine o’clock is early and two o’clock is nap time.',
      ],
    ],
    [
      ['*wczesnym* rankiem', 'ранним утром', 'early in the morning'],
      ['*wczesne* wstawanie', 'ранний подъём', 'getting up early'],
    ]
  ),
  zapewne: page(
    [
      'Mówisz tak, kiedy prawie na pewno tak jest, ale nie sprawdzałeś.',
      'Так говорят, когда почти наверняка так и есть, но это не проверено.',
      'Said when something is almost certainly so, though you haven’t checked.',
    ],
    [
      [
        '*zapewne* już słyszeliście',
        'вы, наверное, уже слышали',
        'you have presumably heard already',
      ],
      [
        'przyjdzie, *zapewne* z opóźnieniem',
        'придёт, надо думать, с опозданием',
        'they’ll come, late no doubt',
      ],
      ['ma pan *zapewne* rację', 'вы, вероятно, правы', 'you are probably right'],
      [
        '*zapewne* to jakaś pomyłka',
        'должно быть, это какая-то ошибка',
        'this is presumably some mistake',
      ],
    ],
    [
      [
        '*Zapewne* zastanawiacie się, po co to zebranie.',
        'Вы, вероятно, гадаете, зачем это собрание.',
        'You are probably wondering what this meeting is for.',
      ],
      [
        'Sklep jest pusty, bo *zapewne* wszyscy oglądają mecz.',
        'В магазине пусто: надо полагать, все смотрят матч.',
        'The shop is empty; presumably everyone is watching the match.',
      ],
      [
        'Kot, który siedzi obok rozbitej doniczki, *zapewne* nic o niej nie wie.',
        'Кот, сидящий рядом с разбитым горшком, надо полагать, ничего о нём не знает.',
        'The cat sitting next to the broken flowerpot presumably knows nothing about it.',
      ],
    ],
    [
      ['*zapewne* tak', 'вероятно, да', 'presumably so'],
      ['*zapewne* nie', 'вряд ли, надо думать', 'presumably not'],
    ],
    [
      'Не путай с zapewnić, «заверить»: zapewne – только «вероятно», без гарантии.',
      'Don’t mix it up with zapewnić, to assure: zapewne is only “probably”, with no guarantee.',
    ]
  ),
  czwarty: page(
    [
      'Ten po trzecim, numer cztery.',
      'Тот, что идёт после третьего.',
      'The one that comes after the third.',
    ],
    [
      ['na *czwartym* piętrze', 'на пятом этаже, если считать по-русски', 'on the fourth floor'],
      ['*czwarta* rano', 'четыре утра', 'four in the morning'],
      ['o *czwartej* po południu', 'в четыре часа дня', 'at four in the afternoon'],
      ['co *czwarty* mieszkaniec', 'каждый четвёртый житель', 'one resident in four'],
      ['skończył *czwartą* klasę', 'он окончил четвёртый класс', 'he has finished year four'],
    ],
    [
      [
        'Jestem *czwarta* w kolejce, więc to jeszcze chwilę potrwa.',
        'Я четвёртая в очереди, так что это ещё немного затянется.',
        'I’m fourth in the queue, so this will take a while.',
      ],
      [
        'Spotkajmy się o *czwartej* przed kinem.',
        'Встретимся в четыре у кинотеатра.',
        'Let’s meet at four outside the cinema.',
      ],
      [
        'To już *czwarta* kawa profesora, bo trzy poprzednie gdzieś odstawił.',
        'Это уже четвёртый кофе профессора, потому что три предыдущих он где-то оставил.',
        'This is the professor’s fourth coffee, since he has put the previous three down somewhere.',
      ],
    ],
    [
      ['po *czwarte*', 'в-четвёртых', 'fourthly'],
      ['*czwarta* część', 'четверть', 'a quarter'],
    ],
    [
      'Czwarte piętro – это по-русски пятый этаж: первый зовётся parter. А «в четыре часа» – o czwartej.',
      'Czwarte piętro is the British fourth floor, the American fifth. “At four o’clock” is o czwartej.',
    ]
  ),
  sobota: page(
    [
      'Dzień między piątkiem a niedzielą.',
      'День между пятницей и воскресеньем.',
      'The day between Friday and Sunday.',
    ],
    [
      ['w *sobotę* wieczorem', 'в субботу вечером', 'on Saturday evening'],
      ['do *soboty*', 'до субботы', 'until Saturday'],
      ['przed *sobotą*', 'до наступления субботы', 'before Saturday'],
      ['opowiem ci o *sobocie*', 'я расскажу тебе про субботу', 'I’ll tell you about Saturday'],
      ['cztery *soboty* w miesiącu', 'четыре субботы в месяце', 'four Saturdays in a month'],
    ],
    [
      [
        'W każdą *sobotę* Szarlotka piecze, a cała klatka przypadkiem ją odwiedza.',
        'Каждую субботу Шарлотка печёт, и весь подъезд случайно заходит в гости.',
        'Every Saturday Szarlotka bakes, and the whole stairwell happens to drop in.',
      ],
      [
        'Czy przychodnia jest otwarta w *sobotę*?',
        'Поликлиника в субботу открыта?',
        'Is the clinic open on Saturday?',
      ],
      [
        '*Sobota* minęła tak szybko, że zdążyłam tylko zdjąć piżamę.',
        'Суббота пролетела так быстро, что я успела только снять пижаму.',
        'Saturday went by so fast that I only had time to get out of my pyjamas.',
      ],
    ],
    [
      ['wolna *sobota*', 'выходная суббота', 'a Saturday off'],
      ['od *soboty*', 'с субботы', 'from Saturday'],
    ],
    ['«По субботам» – w soboty, а не po.', '“On Saturdays” is w soboty, not po.']
  ),
  kumpel: page(
    [
      'Potoczne słowo na dobrego kolegę.',
      'Разговорное слово: хороший товарищ, свой парень.',
      'An informal word for a good friend.',
    ],
    [
      ['*kumpel* z pracy', 'приятель с работы', 'a mate from work'],
      ['urodziny *kumpla*', 'день рождения приятеля', 'a mate’s birthday'],
      ['idę z *kumplem* na mecz', 'иду с дружком на матч', 'I’m going to the match with a mate'],
      ['pożyczyłem *kumplowi* rower', 'я одолжил приятелю велосипед', 'I lent a mate my bike'],
      ['*kumple* czekają', 'ребята ждут', 'the lads are waiting'],
    ],
    [
      [
        'Spotkałem w tramwaju *kumpla* z wojska i tak się zagadaliśmy, że przejechaliśmy swój przystanek.',
        'Я встретил в трамвае армейского приятеля, и мы так заболтались, что проехали свою остановку.',
        'I met an army mate on the tram and we got talking and missed our stop.',
      ],
      [
        'Mój *kumpel* zna się na komputerach, zapytam go.',
        'Мой приятель разбирается в компьютерах, я его спрошу.',
        'My mate knows about computers, I’ll ask him.',
      ],
      [
        'Teodor ma jednego *kumpla*, za to wpisanego w kalendarz na cały rok.',
        'У Теодора один приятель, зато внесённый в календарь на весь год вперёд.',
        'Teodor has just one mate, but that mate is in his diary for the whole year.',
      ],
    ],
    [
      ['dobry *kumpel*', 'хороший приятель', 'a good mate'],
      ['*kumpel* z podwórka', 'друг детства, со двора', 'a childhood mate'],
    ],
    [
      'В родительном и винительном «е» выпадает: kumpla, не kumpela. Kumpela – это подружка, женщина.',
      'The e drops out: kumpla. A kumpela is a female friend.',
    ]
  ),
  ściągnąć: page(
    [
      'Pociągnąć coś i zdjąć. Potocznie też pobrać z internetu albo przepisać na egzaminie.',
      'Потянув, снять. В разговорной речи ещё скачать из сети или списать на экзамене.',
      'To pull something off. Informally also to download it or to copy in an exam.',
    ],
    [
      ['*ściągnij* sweter', 'стяни свитер', 'pull your jumper off'],
      ['*ściągnąłem* aplikację', 'я скачал приложение', 'I downloaded the app'],
      ['nie *ściągaj* na egzaminie', 'не списывай на экзамене', 'don’t cheat in the exam'],
      ['*ściągnęła* brwi', 'она нахмурила брови', 'she knitted her brows'],
      ['wystawa *ściąga* tłumy', 'выставка собирает толпы', 'the exhibition is drawing crowds'],
    ],
    [
      [
        'Najpierw *ściągam* pościel, a dopiero potem sprawdzam, czy mam drugą.',
        'Сначала я снимаю постельное бельё и только потом проверяю, есть ли у меня другое.',
        'First I strip the bed, and only then do I check whether I have spare sheets.',
      ],
      [
        '*Ściągnij* sobie mapę, bo w górach nie ma zasięgu.',
        'Скачай себе карту, потому что в горах нет связи.',
        'Download the map, because there’s no signal in the mountains.',
      ],
      [
        'Zapach ciasta *ściągnął* do kuchni całą rodzinę i jednego obcego pana z drabiną.',
        'Запах пирога собрал на кухне всю семью и одного незнакомого мужчину со стремянкой.',
        'The smell of cake drew the whole family to the kitchen, plus one strange man with a ladder.',
      ],
    ],
    [
      ['*ściągnąć* z internetu', 'скачать из интернета', 'to download from the internet'],
      ['*ściągać* od kolegi', 'списывать у товарища', 'to copy from a classmate'],
    ],
    [
      'Списать у соседа – ściągać od kogoś. А ściąga – это шпаргалка.',
      'To crib from somebody is ściągać od kogoś, and a ściąga is a crib sheet.',
    ]
  ),
  wymiar: page(
    [
      'Długość, szerokość albo wysokość czegoś.',
      'Длина, ширина или высота предмета.',
      'The length, width or height of something.',
    ],
    [
      ['podać *wymiary*', 'указать размеры', 'to give the measurements'],
      ['nie znam *wymiarów*', 'я не знаю габаритов', 'I don’t know the dimensions'],
      ['w pełnym *wymiarze* godzin', 'на полную ставку', 'full time'],
      ['film w trzech *wymiarach*', 'фильм в трёх измерениях', 'a film in three dimensions'],
      [
        'to nadaje sprawie nowy *wymiar*',
        'это придаёт делу новое измерение',
        'that gives the matter a new dimension',
      ],
    ],
    [
      [
        'Kurier pyta o *wymiary* paczki i jej wagę.',
        'Курьер спрашивает размеры посылки и её вес.',
        'The courier asks for the size and weight of the parcel.',
      ],
      [
        'Pracuję w niepełnym *wymiarze*, więc popołudnia mam wolne.',
        'Я работаю неполный день, поэтому после обеда свободен.',
        'I work part time, so my afternoons are free.',
      ],
      [
        'Teodor spisał *wymiary* lodówki, windy, schodów i na wszelki wypadek własne.',
        'Теодор записал размеры холодильника, лифта, лестницы и на всякий случай свои собственные.',
        'Teodor noted the measurements of the fridge, the lift, the stairs and, just in case, his own.',
      ],
    ],
    [
      ['*wymiar* sprawiedliwości', 'система правосудия', 'the justice system'],
      ['*wymiary* zewnętrzne', 'внешние габариты', 'external dimensions'],
    ],
    ['Размер одежды – это rozmiar, не wymiar.', 'A clothes size is rozmiar, not wymiar.']
  ),
  miejski: page(
    [
      'Należący do miasta albo typowy dla miasta.',
      'Принадлежащий городу или такой, как бывает в городе.',
      'Belonging to the city or typical of a town.',
    ],
    [
      ['komunikacja *miejska*', 'городской транспорт', 'public transport'],
      ['urząd *miejski*', 'городская управа', 'the town hall'],
      ['w *miejskiej* bibliotece', 'в городской библиотеке', 'at the city library'],
      ['na *miejskim* targowisku', 'на городском рынке', 'at the town market'],
      ['koło *miejskiego* parku', 'возле городского парка', 'near the city park'],
    ],
    [
      [
        'Bilet na komunikację *miejską* można kupić w aplikacji.',
        'Билет на городской транспорт можно купить в приложении.',
        'You can buy a public transport ticket in an app.',
      ],
      [
        'Teodor zna wszystkie *miejskie* toalety w promieniu trzech kilometrów.',
        'Теодор знает все городские туалеты в радиусе трёх километров.',
        'Teodor knows every public toilet within three kilometres.',
      ],
      [
        'Na *miejskim* basenie o siódmej pływają tylko emeryci i bardzo uparci ludzie.',
        'В городском бассейне в семь утра плавают только пенсионеры и очень упрямые люди.',
        'At seven in the municipal pool there are only pensioners and very stubborn people.',
      ],
    ],
    [
      ['życie *miejskie*', 'городская жизнь', 'city life'],
      ['straż *miejska*', 'муниципальная стража (следит за порядком)', 'the city guard'],
    ],
    [
      '«Городской телефон» – telefon stacjonarny, не miejski.',
      'A landline is telefon stacjonarny, not miejski.',
    ]
  ),
  przysięgać: page(
    [
      'Bardzo poważnie zapewniać, że mówi się prawdę albo że coś się zrobi.',
      'Очень торжественно уверять, что говоришь правду или что сделаешь обещанное.',
      'To assure somebody very solemnly that you’re telling the truth or will do something.',
    ],
    [
      ['*przysięgam* na wszystko', 'клянусь чем угодно', 'I swear on everything'],
      [
        '*przysięgał*, że zamknął drzwi',
        'он клялся, что закрыл дверь',
        'he swore he had locked the door',
      ],
      ['nie *przysięgaj*, tylko zrób', 'не клянись, а сделай', 'don’t swear, just do it'],
      [
        'świadkowie *przysięgają* mówić prawdę',
        'свидетели клянутся говорить правду',
        'witnesses swear to tell the truth',
      ],
      [
        '*przysięgaliśmy* sobie miłość',
        'мы клялись друг другу в любви',
        'we vowed to love each other',
      ],
    ],
    [
      [
        '*Przysięgam*, że ten rachunek za prąd wczoraj był mniejszy.',
        'Клянусь, вчера этот счёт за свет был меньше.',
        'I swear this electricity bill was smaller yesterday.',
      ],
      [
        'Karolina *przysięga*, że mikrofon był wyłączony, kiedy śpiewała.',
        'Каролина клянётся, что микрофон был выключен, когда она пела.',
        'Karolina swears the microphone was off while she was singing.',
      ],
      [
        'Nie będę *przysięgać*, ale chyba widziałam twoje okulary w lodówce.',
        'Клясться не стану, но, кажется, я видела твои очки в холодильнике.',
        'I couldn’t swear to it, but I think I saw your glasses in the fridge.',
      ],
    ],
    [
      ['*przysięgać* na honor', 'клясться честью', 'to swear on one’s honour'],
      ['*przysięgać* wierność', 'клясться в верности', 'to swear loyalty'],
    ]
  ),
  wystawić: page(
    [
      'Postawić coś na zewnątrz albo na widok. Także napisać komuś fakturę czy receptę.',
      'Вынести что-то наружу или на всеобщее обозрение. А ещё оформить счёт или рецепт.',
      'To put something outside or on show. Also to make out an invoice or a prescription.',
    ],
    [
      ['*wystawię* panu fakturę', 'я выставлю вам счёт', 'I’ll make out an invoice for you'],
      ['*wystaw* kwiaty na balkon', 'вынеси цветы на балкон', 'put the flowers out on the balcony'],
      [
        '*wystawiła* meble na sprzedaż',
        'она выставила мебель на продажу',
        'she put the furniture up for sale',
      ],
      ['teatr *wystawia* komedię', 'театр ставит комедию', 'the theatre is staging a comedy'],
      [
        'nie *wystawiaj* głowy przez okno',
        'не высовывай голову в окно',
        'don’t stick your head out of the window',
      ],
    ],
    [
      [
        'Czy mogą państwo *wystawić* zaświadczenie o zatrudnieniu?',
        'Вы можете выдать справку о работе?',
        'Could you issue a certificate of employment?',
      ],
      [
        'Profesor *wystawił* studentom same piątki, bo pomylił kolumny.',
        'Профессор поставил студентам одни пятёрки, потому что перепутал столбцы.',
        'The professor gave all his students top marks because he mixed up the columns.',
      ],
      [
        'Dzejson *wystawia* twarz do słońca i nazywa to przerwą w pracy.',
        'Джейсон подставляет лицо солнцу и называет это перерывом в работе.',
        'Dzejson turns his face to the sun and calls it a break from work.',
      ],
    ],
    [
      ['*wystawić* ocenę', 'поставить оценку', 'to give a mark'],
      ['*wystawić* kogoś do wiatru', 'обмануть, подвести', 'to stand somebody up'],
    ]
  ),
  wiatr: page(
    ['Powietrze, które się rusza.', 'Воздух, который движется.', 'Air on the move.'],
    [
      ['wieje *wiatr*', 'дует ветер', 'the wind is blowing'],
      ['nie ma dziś *wiatru*', 'сегодня безветренно', 'there’s no wind today'],
      ['szukaj *wiatru* w polu', 'ищи ветра в поле', 'good luck finding that again'],
      ['jechać pod *wiatr*', 'ехать против ветра', 'to ride into the wind'],
      ['liście na *wietrze*', 'листья на ветру', 'leaves in the wind'],
      ['iść z *wiatrem*', 'идти по ветру', 'to walk with the wind behind you'],
    ],
    [
      [
        'Zamknij okno, bo *wiatr* rozrzuci papiery po całym pokoju.',
        'Закрой окно, а то ветер разбросает бумаги по всей комнате.',
        'Shut the window, or the wind will blow the papers all over the room.',
      ],
      [
        'Pranie wyschło na *wietrze* w godzinę, a jedna koszula poleciała zwiedzać okolicę.',
        'Бельё высохло на ветру за час, а одна рубашка улетела осматривать окрестности.',
        'The washing dried in the wind within an hour, and one shirt flew off sightseeing.',
      ],
      [
        'Bociana mówi, że *wiatr* szkodzi głosowi, i owija szyję trzema szalikami.',
        'Бочана говорит, что ветер вреден для голоса, и обматывает шею тремя шарфами.',
        'Bociana says the wind is bad for the voice and wraps three scarves round her neck.',
      ],
    ],
    [
      ['porywisty *wiatr*', 'порывистый ветер', 'a gusty wind'],
      ['rzucać słowa na *wiatr*', 'бросать слова на ветер', 'to make empty promises'],
    ],
    [
      '«На ветру» – na wietrze: в местном падеже «ia» переходит в «ie».',
      'In the locative the vowel changes: na wietrze, “in the wind”.',
    ]
  ),
  zarzut: page(
    [
      'Słowa, że ktoś zrobił coś złego albo że coś ma wadę.',
      'Когда говорят, что кто-то поступил плохо или что в чём-то есть изъян.',
      'Saying that somebody has done wrong or that something is faulty.',
    ],
    [
      ['stawiać *zarzuty*', 'предъявлять обвинения', 'to bring charges'],
      ['odpowiedzieć na *zarzuty*', 'ответить на обвинения', 'to answer the accusations'],
      ['działa bez *zarzutu*', 'работает безупречно', 'it works perfectly'],
      ['pod *zarzutem* kradzieży', 'по обвинению в краже', 'on a charge of theft'],
      [
        'bronić się przed *zarzutami*',
        'защищаться от обвинений',
        'to defend oneself against accusations',
      ],
    ],
    [
      [
        'Prokurator postawił mu dwa *zarzuty*.',
        'Прокурор предъявил ему два обвинения.',
        'The prosecutor brought two charges against him.',
      ],
      [
        'Moja drukarka działa bez *zarzutu*, dopóki nie trzeba czegoś wydrukować.',
        'Мой принтер работает безупречно, пока не надо что-нибудь напечатать.',
        'My printer works perfectly until something needs printing.',
      ],
      [
        'Pan Rudek odpiera *zarzut*, że chrapie: on tylko głośno myśli.',
        'Рудек отвергает обвинение в храпе: он просто громко думает.',
        'Rudek denies the accusation of snoring: he is merely thinking aloud.',
      ],
    ],
    [
      ['bez *zarzutu*', 'безупречно', 'faultless'],
      ['poważny *zarzut*', 'серьёзное обвинение', 'a serious accusation'],
    ],
    [
      'Упрёк кому-то – zarzut wobec kogoś; а «обвинить» в разговоре – oskarżyć или zarzucić komuś coś.',
      'An accusation against somebody is zarzut wobec kogoś; to accuse somebody of something is zarzucić komuś coś.',
    ]
  ),
  agencja: page(
    [
      'Firma, która coś załatwia dla innych: pracę, mieszkanie, reklamę.',
      'Фирма, которая что-то устраивает для других: работу, жильё, рекламу.',
      'A firm that arranges things for others: jobs, flats, advertising.',
    ],
    [
      ['*agencja* pracy', 'кадровое агентство', 'an employment agency'],
      ['pracownik *agencji*', 'сотрудник агентства', 'an agency worker'],
      ['zadzwoń do *agencji*', 'позвони в агентство', 'ring the agency'],
      ['zatrudniony przez *agencję*', 'нанят через агентство', 'hired through an agency'],
      ['umowa z *agencją*', 'договор с агентством', 'a contract with an agency'],
    ],
    [
      [
        '*Agencje* prasowe podały tę wiadomość przed północą.',
        'Информационные агентства сообщили эту новость до полуночи.',
        'The news agencies reported it before midnight.',
      ],
      [
        'Latem pracowałem przez *agencję* w magazynie.',
        'Летом я работал на складе через агентство.',
        'In the summer I worked at a warehouse through an agency.',
      ],
      [
        '*Agencja* reklamowa szukała hasła tydzień i znalazła je na serwetce po obiedzie.',
        'Рекламное агентство неделю искало слоган и нашло его на салфетке после обеда.',
        'The advertising agency spent a week looking for a slogan and found it on a napkin after lunch.',
      ],
    ],
    [
      ['*agencja* nieruchomości', 'агентство недвижимости', 'an estate agency'],
      ['*agencja* reklamowa', 'рекламное агентство', 'an advertising agency'],
    ]
  ),
  pięknie: page(
    [
      'W bardzo ładny sposób.',
      'Очень красиво; так хвалят то, как что-то сделано.',
      'In a very lovely way.',
    ],
    [
      ['*pięknie* wyglądasz', 'прекрасно выглядишь', 'you look lovely'],
      ['*pięknie* dziękuję', 'большое спасибо', 'thank you so much'],
      ['*pięknie* pachnie', 'чудесно пахнет', 'it smells wonderful'],
      ['no to *pięknie*!', 'ну замечательно!', 'well, that’s just great!'],
      ['dziś jest *pięknie*', 'сегодня чудесно', 'it’s beautiful today'],
    ],
    [
      [
        'W górach jesienią jest naprawdę *pięknie*.',
        'В горах осенью по-настоящему красиво.',
        'It’s truly beautiful in the mountains in autumn.',
      ],
      [
        'Szarlotka *pięknie* zapakowała prezent, więc nikt nie chce go otworzyć.',
        'Шарлотка так красиво упаковала подарок, что никто не хочет его открывать.',
        'Szarlotka wrapped the present so beautifully that nobody wants to open it.',
      ],
      [
        '*Pięknie*, autobus właśnie odjechał i znowu zaczyna lać.',
        'Прекрасно: автобус только что ушёл, и снова начинается ливень.',
        'Lovely: the bus has just left and it’s starting to pour again.',
      ],
    ],
    [
      ['*pięknie* proszę', 'очень прошу', 'pretty please'],
      ['*pięknie* ubrany', 'нарядно одетый', 'beautifully dressed'],
    ]
  ),
  lato: page(
    [
      'Najcieplejsza pora roku, po wiośnie, a przed jesienią.',
      'Самое тёплое время года: после весны и до осени.',
      'The warmest season, after spring and before autumn.',
    ],
    [
      ['*latem* jeździmy nad morze', 'летом мы ездим на море', 'in summer we go to the seaside'],
      ['w środku *lata*', 'в разгар лета', 'at the height of summer'],
      ['czekam na *lato*', 'я жду лета', 'I’m looking forward to summer'],
      ['babie *lato*', 'бабье лето', 'an Indian summer'],
      ['ma siedem *lat*', 'ему семь лет', 'he is seven'],
    ],
    [
      [
        '*Latem* w tramwaju jest goręcej niż w piekarniku.',
        'Летом в трамвае жарче, чем в духовке.',
        'In summer it’s hotter on the tram than in the oven.',
      ],
      [
        'Co będziecie robić w *lecie*?',
        'Что вы будете делать летом?',
        'What will you be doing in the summer?',
      ],
      [
        'Pan Rudek całe *lato* pilnował cienia pod jedynym drzewem na podwórku.',
        'Рудек всё лето сторожил тень под единственным деревом во дворе.',
        'Rudek spent the whole summer guarding the shade under the only tree in the yard.',
      ],
    ],
    [
      ['całe *lato*', 'всё лето', 'all summer'],
      ['ubranie na *lato*', 'летняя одежда', 'summer clothes'],
    ],
    [
      'Lat – это и родительный от rok: pięć lat – «пять лет». Летом – latem или w lecie.',
      'Lat also serves as “years”: pięć lat is five years. “In summer” is latem or w lecie.',
    ]
  ),
  łazienka: page(
    [
      'Pomieszczenie, w którym człowiek się myje.',
      'Комната, где моются, а часто там же стоит и унитаз.',
      'The room where you wash, often with the toilet in it too.',
    ],
    [
      ['mała *łazienka*', 'маленькая ванная', 'a small bathroom'],
      ['remont *łazienki*', 'ремонт ванной', 'a bathroom refit'],
      ['idę do *łazienki*', 'я в ванную', 'I’m off to the bathroom'],
      ['płytki w *łazience*', 'плитка в ванной', 'the bathroom tiles'],
      ['posprzątaj *łazienkę*', 'убери в ванной', 'clean the bathroom'],
    ],
    [
      [
        'Mieszkanie ma dwa pokoje, kuchnię i *łazienkę* z oknem.',
        'В квартире две комнаты, кухня и ванная с окном.',
        'The flat has two rooms, a kitchen and a bathroom with a window.',
      ],
      [
        'Dzejson siedzi w *łazience* tak długo, że zdążyliśmy zjeść obiad.',
        'Джейсон сидит в ванной так долго, что мы успели пообедать.',
        'Dzejson spends so long in the bathroom that we’ve had time to eat lunch.',
      ],
      [
        'Teodor ułożył w *łazience* szczoteczki według daty zakupu.',
        'Теодор разложил в ванной зубные щётки по дате покупки.',
        'In the bathroom Teodor has arranged the toothbrushes by date of purchase.',
      ],
    ],
    [
      ['*łazienka* z wanną', 'ванная комната с ванной', 'a bathroom with a bath'],
      ['pójść do *łazienki*', 'отлучиться в туалет', 'to go to the bathroom'],
    ],
    [
      'Ванная комната – łazienka, а wanna – это сама ванна.',
      'Wanna is only the bathtub; the room is łazienka.',
    ]
  ),
  ekipa: page(
    [
      'Grupa ludzi, którzy razem coś robią. Potocznie też paczka znajomych.',
      'Группа людей, делающих общее дело. В разговорной речи ещё и своя компания.',
      'A group of people doing a job together. Informally also your gang of friends.',
    ],
    [
      ['*ekipa* remontowa', 'ремонтная бригада', 'a team of builders'],
      ['cała *ekipa* filmowa', 'вся съёмочная группа', 'the whole film crew'],
      ['dzwonię po *ekipę*', 'вызываю бригаду', 'I’m calling a crew in'],
      ['pracuje z dobrą *ekipą*', 'работает с хорошей командой', 'works with a good team'],
      ['dwie *ekipy* ratunkowe', 'две спасательные команды', 'two rescue teams'],
    ],
    [
      [
        '*Ekipa* przyjedzie w poniedziałek między ósmą a kiedyś.',
        'Бригада приедет в понедельник между восемью и когда-нибудь.',
        'The crew will come on Monday between eight and whenever.',
      ],
      [
        'Fajna z was *ekipa*, chętnie przyjdę jeszcze raz.',
        'Хорошая у вас компания, с удовольствием приду ещё.',
        'You’re a nice bunch, I’d love to come again.',
      ],
      [
        'Telewizyjna *ekipa* czekała na tęczę, a nakręciła gołębia.',
        'Съёмочная группа ждала радугу, а сняла голубя.',
        'The TV crew waited for a rainbow and filmed a pigeon.',
      ],
    ],
    [
      ['*ekipa* telewizyjna', 'съёмочная группа телевидения', 'a TV crew'],
      ['zgrana *ekipa*', 'дружная команда', 'a close-knit team'],
    ],
    [
      '«Экипаж» самолёта или корабля – załoga, не ekipa.',
      'The crew of a plane or a ship is załoga, not ekipa.',
    ]
  ),
  wątpliwość: page(
    [
      'Kiedy nie jesteś pewien, czy to prawda albo czy tak będzie dobrze.',
      'Когда нет уверенности, правда ли это и правильно ли так.',
      'When you aren’t sure that something is true or right.',
    ],
    [
      ['bez *wątpliwości*', 'без сомнения', 'without a doubt'],
      ['rozwiać czyjeś *wątpliwości*', 'развеять чьи-то сомнения', 'to dispel somebody’s doubts'],
      ['nie ulega *wątpliwości*', 'не подлежит сомнению', 'it is beyond doubt'],
      ['mam pewną *wątpliwość*', 'у меня есть одно сомнение', 'I have a certain doubt'],
      ['podzielił się *wątpliwościami*', 'он поделился сомнениями', 'he shared his doubts'],
      [
        'poddać coś w *wątpliwość*',
        'поставить что-то под сомнение',
        'to call something into question',
      ],
    ],
    [
      [
        'W razie *wątpliwości* proszę zapytać farmaceutę.',
        'Если есть сомнения, спросите фармацевта.',
        'If in doubt, ask the pharmacist.',
      ],
      [
        'Nikt nie miał *wątpliwości*, kto zjadł tort: miał krem na nosie.',
        'Никто не сомневался, кто съел торт: у него на носу был крем.',
        'Nobody had any doubt who had eaten the cake: there was cream on his nose.',
      ],
      [
        'Teodor ma dwie *wątpliwości* i obie zapisał w tabeli.',
        'У Теодора два сомнения, и оба занесены в таблицу.',
        'Teodor has two doubts and has entered both in a table.',
      ],
    ],
    [
      ['nie mam *wątpliwości*', 'у меня нет сомнений', 'I have no doubt'],
      ['budzić *wątpliwości*', 'вызывать сомнения', 'to raise doubts'],
    ]
  ),
  niewinny: page(
    [
      'Taki, który nie zrobił nic złego. Albo coś zupełnie niegroźnego.',
      'Тот, кто не сделал ничего плохого. Или что-то совсем безобидное.',
      'Somebody who has done nothing wrong, or something quite harmless.',
    ],
    [
      ['*niewinny* żart', 'невинная шутка', 'a harmless joke'],
      ['*niewinna* mina', 'невинное выражение лица', 'an innocent face'],
      ['to było *niewinne* pytanie', 'это был безобидный вопрос', 'it was an innocent question'],
      ['uznany za *niewinnego*', 'признанный невиновным', 'found not guilty'],
      ['udawać *niewinną*', 'прикидываться невинной', 'to play the innocent'],
    ],
    [
      [
        'Oskarżony przez cały proces powtarzał, że jest *niewinny*.',
        'Подсудимый весь процесс повторял, что невиновен.',
        'Throughout the trial the defendant kept saying he was innocent.',
      ],
      [
        'Od *niewinnego* pytania o drogę zaczęła się godzinna rozmowa o grzybach.',
        'С невинного вопроса о дороге начался часовой разговор о грибах.',
        'An innocent question about the way turned into an hour’s talk about mushrooms.',
      ],
      [
        'Jedno *niewinne* ciasteczko to u mnie początek całej paczki.',
        'Одно безобидное печеньице у меня – это начало всей пачки.',
        'For me one harmless little biscuit is the start of the whole packet.',
      ],
    ],
    [
      ['*niewinny* flirt', 'невинный флирт', 'a harmless flirtation'],
      ['z *niewinną* miną', 'с невинным видом', 'looking all innocent'],
    ],
    [
      '«Я не виноват» – to nie moja wina. Niewinny говорят о суде или о невинном виде.',
      'For everyday “it’s not my fault” say to nie moja wina; niewinny is for courts or innocent looks.',
    ]
  ),
  bzdura: page(
    [
      'Coś zupełnie nieprawdziwego albo głupiego.',
      'Что-то совершенно неверное или глупое.',
      'Something completely untrue or silly.',
    ],
    [
      ['to kompletna *bzdura*', 'это полная чушь', 'that’s complete rubbish'],
      ['nie gadaj *bzdur*', 'не неси чепуху', 'don’t talk rubbish'],
      [
        'pokłócili się o jakąś *bzdurę*',
        'они поссорились из-за ерунды',
        'they quarrelled over some nonsense',
      ],
      ['wierzyć w takie *bzdury*', 'верить в такую чушь', 'to believe such nonsense'],
      ['szkoda czasu na *bzdury*', 'жалко тратить время на ерунду', 'rubbish isn’t worth the time'],
    ],
    [
      [
        'Podobno kaktusa nie trzeba podlewać. *Bzdura*, sprawdzałem.',
        'Говорят, кактус поливать не надо. Чушь, я проверял.',
        'They say a cactus needs no watering. Nonsense, I’ve checked.',
      ],
      [
        'Nie wierz we wszystko z internetu, bo pełno tam *bzdur*.',
        'Не верь всему из интернета, там полно чепухи.',
        'Don’t believe everything online, it’s full of nonsense.',
      ],
      [
        'Profesor słuchał tych *bzdur* z uwagą, bo myślał, że to jego doktorant.',
        'Профессор внимательно слушал эту чушь, думая, что это его аспирант.',
        'The professor listened to this nonsense attentively, thinking it was his PhD student.',
      ],
    ],
    [
      ['wierutna *bzdura*', 'несусветная чушь', 'utter nonsense'],
      ['opowiadać *bzdury*', 'нести вздор', 'to talk nonsense'],
    ]
  ),
  płynąć: page(
    [
      'Poruszać się po wodzie w jedną stronę. O wodzie albo czasie: lecieć dalej.',
      'Двигаться по воде в одном направлении. О воде и времени: течь.',
      'To move across water in one direction. Of water or time: to flow.',
    ],
    [
      ['*płyniemy* na wyspę', 'мы плывём на остров', 'we’re sailing to the island'],
      [
        'łódka *popłynęła* z prądem',
        'лодку понесло по течению',
        'the boat drifted off with the current',
      ],
      ['łzy *płyną* po policzkach', 'слёзы текут по щекам', 'tears are running down the cheeks'],
      ['czas szybko *płynął*', 'время летело быстро', 'the time flew by'],
      ['*płyń* do brzegu', 'плыви к берегу', 'swim to the shore'],
    ],
    [
      [
        'Wisła *płynie* przez Kraków i przez Warszawę.',
        'Висла течёт через Краков и Варшаву.',
        'The Vistula flows through Kraków and Warsaw.',
      ],
      [
        'Z kranu *płynie* tylko zimna woda, chyba znów jest awaria.',
        'Из крана течёт только холодная вода, кажется, опять авария.',
        'Only cold water is coming out of the tap, there must be another breakdown.',
      ],
      [
        'Dzejson *popłynął* na drugi brzeg i wrócił mostem, żeby nie psuć fryzury.',
        'Джейсон поплыл на другой берег и вернулся по мосту, чтобы не портить причёску.',
        'Dzejson swam to the other bank and came back by the bridge so as not to spoil his hair.',
      ],
    ],
    [
      ['*płynąć* statkiem', 'плыть на корабле', 'to travel by ship'],
      ['*płynąć* pod prąd', 'плыть против течения', 'to swim against the tide'],
    ],
    [
      'Płynąć – один раз и в одну сторону; плавать вообще или в бассейне – pływać.',
      'Płynąć is one trip in one direction; swimming in general or in a pool is pływać.',
    ]
  ),
  marzec: page(
    ['Trzeci miesiąc roku.', 'Третий месяц года.', 'The third month of the year.'],
    [
      ['w *marcu*', 'в марте', 'in March'],
      ['ósmego *marca*', 'восьмого марта', 'on the eighth of March'],
      ['między *marcem* a majem', 'между мартом и маем', 'between March and May'],
      ['cały *marzec*', 'весь март', 'the whole of March'],
    ],
    [
      [
        'Ósmego *marca* kolejka do kwiaciarni sięga aż do przystanku.',
        'Восьмого марта очередь в цветочный тянется до самой остановки.',
        'On the eighth of March the queue at the florist’s reaches all the way to the bus stop.',
      ],
      [
        'Umowa kończy się w *marcu*.',
        'Договор заканчивается в марте.',
        'The contract ends in March.',
      ],
      [
        '*Marzec* w tym roku zmieniał pogodę częściej niż Karolina stacje w radiu.',
        'Март в этом году менял погоду чаще, чем Каролина радиостанции.',
        'This March changed the weather more often than Karolina changes radio stations.',
      ],
    ],
    [
      [
        'w *marcu* jak w garncu',
        'в марте погода семь раз на дню меняется',
        'March weather changes by the hour',
      ],
      ['od *marca*', 'с марта', 'from March'],
    ],
    [
      'Беглое «e» уходит, а «rz» становится «r»: marzec, но marca, w marcu.',
      'The e drops out and rz turns into r: marzec, but marca, w marcu.',
    ]
  ),
  księżyc: page(
    [
      'Ten jasny krąg albo rogalik na niebie w nocy.',
      'Яркий круг или серп на ночном небе.',
      'The bright disc or crescent in the night sky.',
    ],
    [
      ['pełnia *księżyca*', 'полнолуние', 'a full moon'],
      ['lot na *księżyc*', 'полёт на Луну', 'a flight to the moon'],
      ['przy świetle *księżyca*', 'при свете луны', 'by moonlight'],
      ['spacer pod *księżycem*', 'прогулка под луной', 'a walk in the moonlight'],
      ['wiersz o *księżycu*', 'стихотворение о луне', 'a poem about the moon'],
    ],
    [
      [
        'Dziś *księżyc* wygląda jak rogalik.',
        'Сегодня месяц похож на рогалик.',
        'The moon looks like a croissant tonight.',
      ],
      [
        'Teodor sprawdza fazy *księżyca*, zanim posieje rzodkiewkę.',
        'Теодор проверяет фазы луны, прежде чем посеять редиску.',
        'Teodor checks the phases of the moon before sowing radishes.',
      ],
      [
        'Pies wył do *księżyca*, a to była latarnia.',
        'Пёс выл на луну, а это был фонарь.',
        'The dog was howling at the moon, which was in fact a street lamp.',
      ],
    ],
    [
      ['nów *księżyca*', 'новолуние', 'a new moon'],
      ['spaść z *księżyca*', 'с луны свалиться', 'to be from another planet'],
    ],
    [
      '«Месяц» как срок – miesiąc. Księżyc – только то, что на небе.',
      'A month is miesiąc; księżyc is only the thing in the sky.',
    ]
  ),
  wyłącznie: page(
    [
      'Tylko to i nic innego; trochę bardziej oficjalnie niż „tylko”.',
      'Только это и ничего другого; звучит чуть официальнее, чем «tylko».',
      'Only this and nothing else; a touch more formal than tylko.',
    ],
    [
      [
        'parking *wyłącznie* dla mieszkańców',
        'парковка только для жильцов',
        'residents’ parking only',
      ],
      ['płatność *wyłącznie* gotówką', 'оплата только наличными', 'cash payment only'],
      ['to *wyłącznie* moja wina', 'виноват только я', 'it’s entirely my fault'],
      ['myśli *wyłącznie* o sobie', 'думает только о себе', 'thinks only of themselves'],
      ['nie *wyłącznie* dla dzieci', 'не только для детей', 'not for children only'],
    ],
    [
      [
        'Zamówienia przyjmujemy *wyłącznie* przez internet.',
        'Заказы мы принимаем исключительно через интернет.',
        'We take orders online only.',
      ],
      [
        'Pan Rudek słucha *wyłącznie* ciszy, i to niezbyt głośno.',
        'Рудек слушает исключительно тишину, и то негромко.',
        'Rudek listens to nothing but silence, and not too loud at that.',
      ],
      [
        'Przyszłam tu *wyłącznie* dla towarzystwa, a ciasto to przypadek.',
        'Я пришла сюда исключительно ради компании, а пирог – случайность.',
        'I came purely for the company; the cake is a coincidence.',
      ],
    ],
    [
      ['*wyłącznie* dla dorosłych', 'только для взрослых', 'adults only'],
      ['prawie *wyłącznie*', 'почти исключительно', 'almost exclusively'],
    ]
  ),
  doskonale: page(
    [
      'Bardzo, bardzo dobrze; bez żadnych braków.',
      'Очень и очень хорошо, лучше некуда.',
      'Very well indeed, with nothing lacking.',
    ],
    [
      ['*doskonale* wiesz', 'ты прекрасно знаешь', 'you know perfectly well'],
      ['czuję się *doskonale*', 'чувствую себя превосходно', 'I feel great'],
      ['*doskonale* się bawiliśmy', 'мы отлично повеселились', 'we had a wonderful time'],
      ['mówi *doskonale* po polsku', 'прекрасно говорит по-польски', 'speaks excellent Polish'],
      ['*doskonale*, to do jutra', 'отлично, тогда до завтра', 'excellent, till tomorrow then'],
    ],
    [
      [
        'Ta kurtka *doskonale* chroni przed deszczem.',
        'Эта куртка отлично защищает от дождя.',
        'This jacket keeps the rain out perfectly.',
      ],
      [
        'Kot *doskonale* słyszy otwieranie puszki, za to swojego imienia wcale.',
        'Кот прекрасно слышит, как открывают банку, зато своё имя – совсем нет.',
        'The cat hears a tin being opened perfectly well, but never its own name.',
      ],
      [
        'Bociana *doskonale* wie, gdzie w sali jest najlepsze echo.',
        'Бочана прекрасно знает, где в зале лучшее эхо.',
        'Bociana knows exactly where in the hall the best echo is.',
      ],
    ],
    [
      ['*doskonale* sobie radzić', 'прекрасно справляться', 'to manage splendidly'],
      ['*doskonale* wiedzieć', 'отлично знать', 'to know full well'],
    ]
  ),
  stworzenie: page(
    [
      'Żywa istota, zwłaszcza zwierzę. Także to, że coś powstaje.',
      'Живое существо, чаще зверюшка. А ещё то, что что-то создают.',
      'A living being, especially an animal. Also the making of something.',
    ],
    [
      ['biedne *stworzenie*', 'бедное создание', 'poor creature'],
      ['karmić wszystkie *stworzenia*', 'кормить всякую живность', 'to feed every creature'],
      ['*stworzenie* nowej aplikacji', 'создание нового приложения', 'the creation of a new app'],
      [
        'praca nad *stworzeniem* planu',
        'работа над составлением плана',
        'work on drawing up a plan',
      ],
      [
        'film o morskich *stworzeniach*',
        'фильм о морских обитателях',
        'a film about sea creatures',
      ],
    ],
    [
      [
        'Leniwiec to *stworzenie*, które rozumiem najlepiej.',
        'Ленивец – это существо, которое я понимаю лучше всех.',
        'The sloth is the creature I understand best.',
      ],
      [
        '*Stworzenie* tej strony zajęło nam dwa miesiące.',
        'На создание этого сайта у нас ушло два месяца.',
        'Creating this website took us two months.',
      ],
      [
        'Szarlotka nie przegoni żadnego *stworzenia*, więc ślimaki jedzą z nią truskawki.',
        'Шарлотка не прогонит ни одно живое существо, так что улитки едят клубнику вместе с ней.',
        'Szarlotka won’t chase away any creature, so the snails share her strawberries.',
      ],
    ],
    [
      ['*stworzenie* świata', 'сотворение мира', 'the creation of the world'],
      ['żywe *stworzenie*', 'живое существо', 'a living creature'],
    ]
  ),
  owszem: page(
    [
      'Grzeczne „tak”, często wbrew temu, co ktoś myślał, i z jakimś „ale”.',
      'Вежливое «да», часто вопреки ожиданиям собеседника и с неким «но».',
      'A polite “yes”, often against what was assumed and with a “but” to follow.',
    ],
    [
      ['*owszem*, ale nie dziś', 'да, но не сегодня', 'yes, but not today'],
      ['*owszem*, słyszałem o tym', 'да, я об этом слышал', 'yes, I have heard of it'],
      ['*owszem*, czemu nie', 'да, почему бы и нет', 'yes, why not'],
      ['drogie, *owszem*, lecz dobre', 'дорого, да, зато хорошо', 'expensive, granted, but good'],
    ],
    [
      [
        'Czy mogę zapłacić kartą? *Owszem*, od dziesięciu złotych.',
        'Можно заплатить картой? Да, от десяти злотых.',
        'May I pay by card? Yes, from ten zlotys.',
      ],
      [
        'Profesor, *owszem*, pamięta o zebraniu, tylko nie wie, o którym.',
        'Профессор о собрании, конечно, помнит, только не знает о каком.',
        'The professor does indeed remember the meeting, just not which one.',
      ],
      [
        'Mieszkanie jest, *owszem*, ładne, ale na piątym piętrze bez windy.',
        'Квартира, спору нет, хорошая, но на шестом этаже без лифта.',
        'The flat is nice, granted, but it’s on the fifth floor with no lift.',
      ],
    ],
    [
      ['a i *owszem*', 'а как же', 'why, certainly'],
      ['*owszem*, owszem', 'да-да, конечно', 'yes, quite so'],
    ]
  ),
  książę: page(
    [
      'Syn króla albo władca księstwa.',
      'Сын короля или правитель княжества.',
      'The son of a king, or the ruler of a duchy.',
    ],
    [
      ['zamek *księcia*', 'замок князя', 'the duke’s castle'],
      ['list do *księcia*', 'письмо принцу', 'a letter to the prince'],
      ['bajka o *księciu*', 'сказка о принце', 'a fairy tale about a prince'],
      ['rozmawiać z *księciem*', 'говорить с князем', 'to speak to the duke'],
      ['dwaj młodzi *książęta*', 'два юных принца', 'two young princes'],
    ],
    [
      [
        'Mieszko Pierwszy był *księciem*, królem został dopiero jego syn.',
        'Мешко Первый был князем, королём стал только его сын.',
        'Mieszko the First was a duke; only his son became king.',
      ],
      [
        'W bajce *książę* szuka właścicielki pantofelka i nikogo nie pyta o rozmiar.',
        'В сказке принц ищет хозяйку туфельки и ни у кого не спрашивает размер.',
        'In the fairy tale the prince hunts for the owner of the slipper without asking anybody’s size.',
      ],
      [
        'Kiedy brat ma katar, zachowuje się jak *książę*, a my robimy za służbę.',
        'Когда у брата насморк, он ведёт себя как принц, а мы у него за прислугу.',
        'When my brother has a cold, he behaves like a prince and we are the staff.',
      ],
    ],
    [
      ['*książę* z bajki', 'принц из сказки', 'Prince Charming'],
      ['żyć jak *książę*', 'жить по-царски', 'to live like a lord'],
    ],
    [
      'Książę – это и «князь», и «принц». А ksiądz – священник, не перепутай.',
      'Książę is a prince or a duke; ksiądz, which looks similar, is a priest.',
    ]
  ),
  okoliczność: page(
    [
      'To, co się dzieje dookoła sprawy i ma na nią wpływ.',
      'То, что происходит вокруг события и влияет на него.',
      'What surrounds an event and affects it.',
    ],
    [
      ['w tych *okolicznościach*', 'при таких обстоятельствах', 'under the circumstances'],
      [
        'jest jeszcze jedna *okoliczność*',
        'есть ещё одно обстоятельство',
        'there is one more circumstance',
      ],
      [
        'zależnie od *okoliczności*',
        'в зависимости от обстоятельств',
        'depending on the circumstances',
      ],
      ['wbrew *okolicznościom*', 'вопреки обстоятельствам', 'against the odds'],
      [
        'wyjaśnić *okoliczności* wypadku',
        'выяснить обстоятельства аварии',
        'to establish the circumstances of the accident',
      ],
    ],
    [
      [
        'Spotkaliśmy się w Gdańsku przez zbieg *okoliczności*.',
        'Мы встретились в Гданьске по стечению обстоятельств.',
        'We met in Gdańsk by coincidence.',
      ],
      [
        '„W żadnych *okolicznościach* nie otwieraj piekarnika” – powiedziała Szarlotka.',
        '«Ни при каких обстоятельствах не открывай духовку», – сказала Шарлотка.',
        '“Under no circumstances open the oven,” said Szarlotka.',
      ],
      [
        'Karolina ma mowę na każdą *okoliczność*, nawet na otwarcie nowej windy.',
        'У Каролины есть речь на любой случай, даже на открытие нового лифта.',
        'Karolina has a speech for every occasion, even the opening of a new lift.',
      ],
    ],
    [
      ['zbieg *okoliczności*', 'совпадение', 'a coincidence'],
      ['na tę *okoliczność*', 'по этому случаю', 'for the occasion'],
    ]
  ),
  zimny: page(
    [
      'O niskiej temperaturze, nie ciepły. O człowieku: bez serdeczności.',
      'С низкой температурой, не тёплый. О человеке: неприветливый.',
      'Low in temperature, not warm. Of a person: unfriendly.',
    ],
    [
      ['*zimna* woda', 'холодная вода', 'cold water'],
      ['napiję się czegoś *zimnego*', 'выпью чего-нибудь холодного', 'I’ll have a cold drink'],
      ['w *zimnej* piwnicy', 'в холодном подвале', 'in a cold cellar'],
      ['zachować *zimną* krew', 'сохранять хладнокровие', 'to keep cool'],
      ['coraz *zimniejsze* noce', 'ночи всё холоднее', 'the nights are getting colder'],
    ],
    [
      [
        'Poproszę kawę z *zimnym* mlekiem, bo zaraz mam tramwaj.',
        'Мне кофе с холодным молоком, а то у меня скоро трамвай.',
        'A coffee with cold milk, please, I have a tram to catch.',
      ],
      [
        'Sala była tak *zimna*, że Bociana śpiewała w czapce.',
        'В зале было так холодно, что Бочана пела в шапке.',
        'The hall was so cold that Bociana sang in her woolly hat.',
      ],
      [
        'Kaloryfer jest *zimny*, a to już październik.',
        'Батарея холодная, а на дворе уже октябрь.',
        'The radiator is cold and it’s already October.',
      ],
    ],
    [
      ['*zimne* nóżki', 'холодец из свиных ножек', 'pork in aspic'],
      ['*zimny* prysznic', 'холодный душ', 'a cold shower'],
    ],
    [
      '«Мне холодно» – jest mi zimno, не jestem zimny.',
      '“I’m cold” is jest mi zimno; jestem zimny would mean you are cold to the touch or unfriendly.',
    ]
  ),
  zajść: page(
    [
      'O słońcu: schować się za horyzont. O zmianach i pomyłkach: zdarzyć się.',
      'О солнце: скрыться за горизонт. О переменах и ошибках: случиться.',
      'Of the sun: to go down. Of changes and mistakes: to happen.',
    ],
    [
      ['słońce *zachodzi*', 'солнце садится', 'the sun is setting'],
      ['*zaszła* pomyłka', 'произошла ошибка', 'there has been a mistake'],
      ['*zaszły* duże zmiany', 'произошли большие перемены', 'big changes have taken place'],
      ['jeśli *zajdzie* potrzeba', 'в случае необходимости', 'if the need arises'],
      ['co tu *zaszło*?', 'что здесь произошло?', 'what happened here?'],
    ],
    [
      [
        'W grudniu słońce *zachodzi* przed czwartą.',
        'В декабре солнце садится раньше четырёх.',
        'In December the sun sets before four.',
      ],
      [
        'Przepraszamy, *zaszło* nieporozumienie z pana rezerwacją.',
        'Извините, с вашей бронью вышло недоразумение.',
        'We’re sorry, there has been a misunderstanding about your booking.',
      ],
      [
        'U nas w domu *zaszły* zmiany: fotel stoi teraz tam, gdzie chciała babcia.',
        'У нас дома произошли перемены: кресло теперь стоит там, где хотела бабушка.',
        'There have been changes at home: the armchair now stands where Grandma wanted it.',
      ],
    ],
    [
      ['*zajść* w ciążę', 'забеременеть', 'to get pregnant'],
      ['*zachodzić* w głowę', 'ломать голову', 'to rack one’s brains'],
    ],
    [
      '«Закат» – zachód słońca, от того же глагола. А zajść w ciążę – это «забеременеть».',
      '“Sunset” is zachód słońca, from the same verb; zajść w ciążę means to get pregnant.',
    ]
  ),
  prawny: page(
    [
      'Związany z prawem, czyli z przepisami.',
      'Связанный с законом и правилами, по которым он действует.',
      'To do with the law and its rules.',
    ],
    [
      ['porada *prawna*', 'юридическая консультация', 'legal advice'],
      ['akt *prawny*', 'нормативный акт', 'a legal act'],
      ['ze względów *prawnych*', 'по юридическим причинам', 'for legal reasons'],
      ['podjąć kroki *prawne*', 'принять законные меры', 'to take legal action'],
      ['stan *prawny* działki', 'юридический статус участка', 'the legal status of the plot'],
    ],
    [
      [
        'W wielu urzędach można dostać darmową pomoc *prawną*.',
        'Во многих учреждениях можно получить бесплатную юридическую помощь.',
        'You can get free legal aid at many council offices.',
      ],
      [
        'Zanim kupisz mieszkanie, sprawdź jego stan *prawny*.',
        'Прежде чем покупать квартиру, проверь её юридическую чистоту.',
        'Before buying a flat, check its legal status.',
      ],
      [
        'Teodor czyta regulaminy od deski do deski i zna skutki *prawne* kliknięcia „OK”.',
        'Теодор читает правила от корки до корки и знает, чем юридически грозит кнопка «ОК».',
        'Teodor reads terms and conditions cover to cover and knows the legal effects of clicking “OK”.',
      ],
    ],
    [
      ['osoba *prawna*', 'юридическое лицо', 'a legal entity'],
      ['skutki *prawne*', 'правовые последствия', 'legal consequences'],
    ]
  ),
  przekroczyć: page(
    [
      'Przejść przez jakąś linię albo mieć czegoś więcej, niż wolno.',
      'Перейти некую черту или набрать больше, чем разрешено.',
      'To go across a line, or to go over what is allowed.',
    ],
    [
      ['*przekroczyć* granicę', 'пересечь границу', 'to cross the border'],
      ['*przekroczysz* limit', 'ты превысишь лимит', 'you’ll go over the limit'],
      ['nie *przekraczaj* prędkości', 'не превышай скорость', 'don’t speed'],
      [
        'cena *przekroczyła* nasz budżet',
        'цена вышла за наш бюджет',
        'the price went over our budget',
      ],
      ['to *przekracza* moje możliwości', 'это выше моих сил', 'that is beyond me'],
    ],
    [
      [
        'Walizka *przekracza* dozwoloną wagę o dwa kilo, czyli o trzy pary butów.',
        'Чемодан тяжелее нормы на два кило, то есть на три пары обуви.',
        'The suitcase is two kilos over the limit, in other words three pairs of shoes.',
      ],
      [
        'Ledwo *przekroczyliśmy* granicę, a telefon już przysłał mi cennik roamingu.',
        'Едва мы пересекли границу, а телефон уже прислал мне тарифы роуминга.',
        'We had hardly crossed the border when my phone sent me the roaming charges.',
      ],
      [
        'Frekwencja na zebraniu *przekroczyła* oczekiwania: przyszły aż cztery osoby.',
        'Явка на собрание превзошла ожидания: пришли целых четыре человека.',
        'Turnout at the meeting exceeded expectations: a whole four people came.',
      ],
    ],
    [
      ['*przekroczyć* próg', 'переступить порог', 'to cross the threshold'],
      ['*przekraczać* wszelkie granice', 'переходить всякие границы', 'to go beyond all limits'],
    ],
    [
      'Дорогу по переходу – przejść przez ulicę. Przekroczyć – границу, норму, скорость.',
      'Crossing a street is przejść przez ulicę; przekroczyć is for borders, limits and speed.',
    ]
  ),
  kandydat: page(
    [
      'Ktoś, kto chce dostać jakieś miejsce, pracę albo tytuł.',
      'Тот, кто хочет получить место, работу или звание.',
      'Somebody who wants to get a post, a job or a title.',
    ],
    [
      ['dobry *kandydat*', 'подходящий кандидат', 'a good candidate'],
      ['rozmowa z *kandydatem*', 'беседа с кандидатом', 'an interview with the applicant'],
      ['zadzwonimy do *kandydata*', 'мы позвоним соискателю', 'we’ll ring the applicant'],
      [
        '*kandydaci* czekają na korytarzu',
        'претенденты ждут в коридоре',
        'the applicants are waiting in the corridor',
      ],
      ['lista *kandydatów*', 'список кандидатов', 'the list of candidates'],
    ],
    [
      [
        'Wszyscy *kandydaci* dostali odpowiedź w ciągu tygodnia.',
        'Все кандидаты получили ответ в течение недели.',
        'All the applicants got an answer within a week.',
      ],
      [
        'Na *kandydata* na męża babcia patrzy głównie przy stole.',
        'К кандидату в мужья бабушка присматривается в основном за столом.',
        'Grandma assesses a would-be husband mainly at the dinner table.',
      ],
      [
        '*Kandydatowi* radzimy przyjść dziesięć minut wcześniej.',
        'Кандидату советуем прийти на десять минут раньше.',
        'We advise the candidate to arrive ten minutes early.',
      ],
    ],
    [
      ['*kandydat* do pracy', 'соискатель', 'a job applicant'],
      ['*kandydat* na prezesa', 'кандидат в председатели', 'a candidate for chairman'],
    ],
    [
      'Кандидат в председатели – kandydat na prezesa: na и винительный. А на работу – kandydat do pracy.',
      'A candidate for a post takes na with the accusative: kandydat na prezesa. For a job it is do: kandydat do pracy.',
    ]
  ),
  stosunek: page(
    [
      'To, co ktoś o czymś myśli i czuje, albo jak żyją ze sobą ludzie czy kraje.',
      'Как человек к чему-то относится, а также связи между людьми или странами.',
      'How somebody feels about something, or how people or countries get on.',
    ],
    [
      ['mój *stosunek* do pracy', 'моё отношение к работе', 'my attitude to work'],
      ['*stosunki* międzynarodowe', 'международные отношения', 'international relations'],
      ['w *stosunku* do zeszłego roku', 'по сравнению с прошлым годом', 'compared with last year'],
      [
        'zerwanie *stosunków* dyplomatycznych',
        'разрыв дипломатических отношений',
        'the breaking off of diplomatic relations',
      ],
      [
        'dobry *stosunek* jakości do ceny',
        'хорошее соотношение цены и качества',
        'good value for money',
      ],
    ],
    [
      [
        'Ceny wzrosły w *stosunku* do zeszłej zimy.',
        'По сравнению с прошлой зимой цены выросли.',
        'Prices have risen compared with last winter.',
      ],
      [
        'Pan Rudek ma życzliwy *stosunek* do muzyki, pod warunkiem że nikt nie gra.',
        'Рудек относится к музыке доброжелательно, при условии что никто не играет.',
        'Rudek takes a kindly view of music, provided nobody is playing any.',
      ],
      [
        'Profesor napisał książkę o *stosunkach* polsko-czeskich i zostawił ją w pociągu.',
        'Профессор написал книгу о польско-чешских отношениях и забыл её в поезде.',
        'The professor wrote a book on Polish–Czech relations and left it on the train.',
      ],
    ],
    [
      ['w *stosunku* do', 'по отношению к', 'in relation to'],
      ['*stosunek* pracy', 'трудовые отношения', 'an employment relationship'],
    ],
    [
      'Отношения в паре – это związek или relacja. Stosunek без пояснения может значить половой акт.',
      'A couple’s relationship is związek or relacja; stosunek on its own can mean intercourse.',
    ]
  ),
  dany: page(
    [
      'Ten właśnie, o którym teraz mowa.',
      'Именно тот, о котором сейчас речь.',
      'The very one now being talked about.',
    ],
    [
      ['w *danym* momencie', 'в тот или иной момент', 'at a given moment'],
      ['w *danej* sytuacji', 'в данной ситуации', 'in the situation in question'],
      ['*dany* produkt', 'конкретный товар', 'the product in question'],
      ['w *danym* dniu', 'в тот или иной день', 'on a particular day'],
      [
        'zależy od *danej* osoby',
        'зависит от конкретного человека',
        'depends on the person concerned',
      ],
    ],
    [
      [
        'Na bilecie widać, czy można go użyć w *danej* strefie.',
        'На билете видно, можно ли по нему ездить в конкретной зоне.',
        'The ticket shows whether it can be used in a particular zone.',
      ],
      [
        'Aplikacja pokazuje, czy *dany* lek jest dziś w aptece.',
        'Приложение показывает, есть ли сегодня нужное лекарство в аптеке.',
        'The app shows whether a given medicine is in stock at the chemist’s today.',
      ],
      [
        'Dzejson dobiera fryzurę do *danej* głowy, a nie do zdjęcia z gazety.',
        'Джейсон подбирает причёску под конкретную голову, а не под фото из журнала.',
        'Dzejson picks a cut to suit the head in question, not a photo in a magazine.',
      ],
    ],
    [
      ['w *danej* chwili', 'в конкретный момент', 'at the given moment'],
      ['w *danym* przypadku', 'в данном случае', 'in this particular case'],
    ],
    [
      '«В данный момент», то есть сейчас, – w tej chwili. W danej chwili – «в тот момент, о котором речь». А dane – данные.',
      '“Right now” is w tej chwili; w danej chwili is “at the moment in question”. Dane is also the noun “data”.',
    ]
  ),
  boski: page(
    [
      'Należący do boga. W rozmowie: tak dobry, że aż trudno uwierzyć.',
      'Принадлежащий богу. А в разговоре: настолько хороший, что не верится.',
      'Belonging to a god. In chat: so good it’s hard to believe.',
    ],
    [
      ['*boski* zapach', 'божественный запах', 'a heavenly smell'],
      ['*boska* muzyka', 'божественная музыка', 'divine music'],
      ['z *boską* pomocą', 'с божьей помощью', 'with God’s help'],
      ['wakacje były *boskie*', 'отпуск был сказочный', 'the holiday was heavenly'],
      ['na *boskiej* plaży', 'на сказочном пляже', 'on a heavenly beach'],
    ],
    [
      [
        'W greckich mitach *boska* rodzina kłóci się jak każda inna.',
        'В греческих мифах божественное семейство ссорится, как любое другое.',
        'In the Greek myths the divine family squabbles like any other.',
      ],
      [
        'Z kuchni idzie *boski* zapach, więc nagle wszyscy chcą pomóc.',
        'Из кухни идёт божественный запах, и вдруг все хотят помочь.',
        'A heavenly smell is coming from the kitchen, so suddenly everybody wants to help.',
      ],
      [
        'Bociana uważa, że jej głos jest *boski*, a sąsiedzi mówią, że na pewno donośny.',
        'Бочана считает свой голос божественным, а соседи говорят, что он точно громкий.',
        'Bociana thinks her voice is divine; the neighbours say it certainly carries.',
      ],
    ],
    [
      ['*boski* spokój', 'блаженный покой', 'blissful peace'],
      ['na litość *boską*!', 'ради бога!', 'for heaven’s sake!'],
    ]
  ),
  chęć: page(
    [
      'To, że ktoś chce coś zrobić albo coś mieć.',
      'Когда хочется что-то сделать или получить.',
      'Wanting to do or to have something.',
    ],
    [
      ['z *chęcią*', 'с удовольствием', 'gladly'],
      ['mimo najlepszych *chęci*', 'при всём желании', 'with the best will in the world'],
      ['nie mam *chęci*', 'у меня нет желания', 'I don’t feel like it'],
      ['ma *chęć* na lody', 'ему хочется мороженого', 'he fancies an ice cream'],
      ['liczą się dobre *chęci*', 'важны добрые намерения', 'it’s the thought that counts'],
    ],
    [
      [
        'Z *chęcią* pomogę ci przy przeprowadzce, byle nie z pianinem.',
        'Я охотно помогу тебе с переездом, только без пианино.',
        'I’ll gladly help you move, as long as there’s no piano.',
      ],
      [
        'Do nauki języka potrzebne są *chęci* i kwadrans dziennie.',
        'Для изучения языка нужны желание и четверть часа в день.',
        'Learning a language takes willingness and a quarter of an hour a day.',
      ],
      [
        '*Chęć* na drzemkę naszła pana Rudka tuż po poprzedniej drzemce.',
        'Желание вздремнуть пришло к Рудеку сразу после предыдущей дрёмы.',
        'The urge to nap came over Rudek right after his previous nap.',
      ],
    ],
    [
      ['dobre *chęci*', 'благие намерения', 'good intentions'],
      ['mieć *chęć* na coś', 'хотеть чего-то', 'to fancy something'],
    ]
  ),
  plus: page(
    [
      'Dobra strona czegoś. Także znak dodawania i temperatura powyżej zera.',
      'Хорошая сторона чего-либо. А ещё знак сложения и температура выше нуля.',
      'The good side of something. Also the addition sign and a temperature above zero.',
    ],
    [
      ['duży *plus*', 'большой плюс', 'a big plus'],
      ['ma same *plusy*', 'одни плюсы', 'it has nothing but advantages'],
      ['pięć stopni na *plusie*', 'пять градусов тепла', 'five degrees above zero'],
      ['ocena z *plusem*', 'оценка с плюсом', 'a mark with a plus'],
      ['nie widzę w tym *plusów*', 'не вижу в этом плюсов', 'I see no advantages in it'],
    ],
    [
      [
        'Spisz *plusy* i minusy, zanim zmienisz pracę.',
        'Выпиши плюсы и минусы, прежде чем менять работу.',
        'List the pros and cons before you change jobs.',
      ],
      [
        'Dwa *plus* dwa to cztery, chyba że w sklepie jest promocja.',
        'Два плюс два – четыре, если только в магазине не акция.',
        'Two plus two is four, unless the shop has an offer on.',
      ],
      [
        'Dużym *plusem* tego hotelu jest śniadanie podawane do południa.',
        'Большой плюс этого отеля – завтрак, который подают до полудня.',
        'A big plus of this hotel is that breakfast is served until noon.',
      ],
    ],
    [
      ['*plusy* i minusy', 'за и против', 'pros and cons'],
      ['na *plus*', 'в лучшую сторону', 'for the better'],
    ]
  ),
  'skontaktować się': page(
    [
      'Zadzwonić albo napisać do kogoś, żeby coś załatwić.',
      'Позвонить или написать кому-то по делу.',
      'To ring or write to somebody about something.',
    ],
    [
      ['*skontaktuję się* z tobą jutro', 'я свяжусь с тобой завтра', 'I’ll get in touch tomorrow'],
      ['*skontaktuj się* z lekarzem', 'обратись к врачу', 'contact a doctor'],
      [
        'firma *skontaktowała się* z nami',
        'фирма связалась с нами',
        'the firm got in touch with us',
      ],
      ['rzadko *się kontaktujemy*', 'мы редко общаемся', 'we are rarely in touch'],
      ['jak mamy *się kontaktować*?', 'как нам держать связь?', 'how shall we keep in touch?'],
    ],
    [
      [
        'Kurier *skontaktował się* ze mną, gdy już stał pod niewłaściwym domem.',
        'Курьер связался со мной, когда уже стоял у чужого дома.',
        'The courier got in touch once he was already standing outside the wrong house.',
      ],
      [
        'Jeśli w pokoju nie ma ręczników, proszę *skontaktować się* z recepcją.',
        'Если в номере нет полотенец, обратитесь, пожалуйста, на ресепшен.',
        'If there are no towels in your room, please contact reception.',
      ],
      [
        'Profesor *kontaktuje się* ze studentami tylko przez kartki na drzwiach.',
        'Профессор общается со студентами только записками на двери.',
        'The professor communicates with students solely through notes on his door.',
      ],
    ],
    [
      ['*skontaktować się* mailowo', 'связаться по электронной почте', 'to get in touch by email'],
      ['*kontaktować się* z urzędem', 'обращаться в учреждение', 'to deal with an office'],
    ]
  ),
};
