import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  poniedziałek: page(
    [
      'Pierwszy dzień tygodnia pracy, zaraz po niedzieli.',
      'Первый рабочий день недели, сразу после воскресенья.',
      'The first working day of the week, straight after Sunday.',
    ],
    [
      ['w *poniedziałek*', 'в понедельник', 'on Monday'],
      ['od *poniedziałku* do piątku', 'с понедельника по пятницу', 'from Monday to Friday'],
      [
        'przed *poniedziałkiem* nie zdążę',
        'до понедельника не успею',
        'I won’t manage it before Monday',
      ],
      ['w *poniedziałki* mam basen', 'по понедельникам у меня бассейн', 'I go swimming on Mondays'],
    ],
    [
      [
        'Zadzwonię do pani w *poniedziałek* przed południem.',
        'Я позвоню вам в понедельник до полудня.',
        'I’ll ring you on Monday before noon.',
      ],
      [
        'Karolina w każdy *poniedziałek* zaczyna nowe życie, zwykle tylko do wtorku.',
        'Каждый понедельник Каролина начинает новую жизнь, обычно только до вторника.',
        'Karolina starts a new life every Monday, usually just until Tuesday.',
      ],
      [
        'W *poniedziałki* muzeum jest nieczynne, więc pocałowaliśmy klamkę.',
        'По понедельникам музей закрыт, так что мы поцеловали замок.',
        'The museum is shut on Mondays, so we found the door locked.',
      ],
    ],
    [
      ['w przyszły *poniedziałek*', 'в следующий понедельник', 'next Monday'],
      ['*poniedziałek* rano', 'утро понедельника', 'Monday morning'],
    ],
    [
      '«По понедельникам» – w poniedziałki, с предлогом w и винительным, а не po.',
      '“On Mondays” is w poniedziałki, with w and the accusative.',
    ]
  ),
  rower: page(
    [
      'Ma dwa koła i pedały. Jedzie, dopóki kręcisz nogami.',
      'Два колеса и педали: едет, пока крутишь ногами.',
      'Two wheels and pedals: it goes as long as your legs do.',
    ],
    [
      ['jeżdżę na *rowerze*', 'я езжу на велосипеде', 'I ride a bike'],
      ['pojedźmy *rowerem*', 'поехали на велосипеде', 'let’s go by bike'],
      ['nie mam *roweru*', 'у меня нет велосипеда', 'I haven’t got a bike'],
      ['stojak na *rowery*', 'стойка для велосипедов', 'a bike rack'],
    ],
    [
      [
        'Do pracy jeżdżę *rowerem*, chyba że leje.',
        'На работу я езжу на велосипеде, если не льёт.',
        'I cycle to work unless it’s pouring.',
      ],
      [
        'Czy w tym pociągu można przewozić *rowery*?',
        'В этом поезде можно перевозить велосипеды?',
        'Can you take bikes on this train?',
      ],
      [
        'Teodor myje *rower* co sobotę, a samochodu nie mył od wiosny.',
        'Теодор моет велосипед каждую субботу, а машину не мыл с весны.',
        'Teodor washes his bike every Saturday and hasn’t washed the car since spring.',
      ],
    ],
    [
      ['droga dla *rowerów*', 'велодорожка', 'a cycle path'],
      ['wypożyczyć *rower*', 'взять велосипед напрокат', 'to hire a bike'],
    ],
    [
      '«На велосипеде» – и rowerem, и na rowerze: jadę rowerem, jadę na rowerze. Но не «na rowerem».',
      '“By bike” is either rowerem or na rowerze: jadę rowerem, jadę na rowerze.',
    ]
  ),
  wybuch: page(
    [
      'Nagle coś pęka z hukiem. Tak samo nagle może zacząć się śmiech albo złość.',
      'Что-то разом разлетается с грохотом. Так же внезапно бывает смех или гнев.',
      'Something blows apart with a bang. Laughter or anger can break out the same way.',
    ],
    [
      ['doszło do *wybuchu*', 'произошёл взрыв', 'there was an explosion'],
      ['*wybuch* złości', 'вспышка гнева', 'an outburst of anger'],
      ['przed *wybuchem* wojny', 'до начала войны', 'before the war broke out'],
      ['słychać było dwa *wybuchy*', 'было слышно два взрыва', 'two explosions could be heard'],
    ],
    [
      [
        'Strażacy sprawdzają, co spowodowało *wybuch* w piwnicy.',
        'Пожарные выясняют, что вызвало взрыв в подвале.',
        'Firefighters are checking what caused the explosion in the cellar.',
      ],
      [
        'Na lekcji historii mówiliśmy o *wybuchu* pierwszej wojny światowej.',
        'На уроке истории мы говорили о начале Первой мировой войны.',
        'In history class we talked about the outbreak of the First World War.',
      ],
      [
        'Po moim solo na flecie rozległ się *wybuch* oklasków. Chyba z ulgi.',
        'После моего соло на флейте раздался взрыв аплодисментов. Кажется, от облегчения.',
        'My flute solo was followed by a burst of applause. Relief, I think.',
      ],
    ],
    [
      ['*wybuch* śmiechu', 'взрыв смеха', 'a burst of laughter'],
      ['*wybuch* wulkanu', 'извержение вулкана', 'a volcanic eruption'],
    ]
  ),
  uroczy: page(
    [
      'Tak miły i ładny, że od razu się uśmiechasz.',
      'Такой милый и приятный, что сразу хочется улыбнуться.',
      'So sweet and pleasant that you smile straight away.',
    ],
    [
      ['*uroczy* zakątek', 'прелестный уголок', 'a charming spot'],
      ['*urocza* kawiarnia', 'очаровательное кафе', 'a lovely café'],
      [
        'to bardzo *urocze* z twojej strony',
        'это очень мило с твоей стороны',
        'that’s very sweet of you',
      ],
      ['spędziliśmy *uroczy* wieczór', 'мы провели чудесный вечер', 'we had a lovely evening'],
    ],
    [
      [
        'Za rynkiem jest *urocza* uliczka z małymi sklepami.',
        'За рыночной площадью есть прелестная улочка с маленькими лавками.',
        'Behind the market square there’s a charming little street with small shops.',
      ],
      [
        'Pan Rudek potrafi być *uroczy*, zwłaszcza kiedy śpi.',
        'Рудек умеет быть очаровательным, особенно когда спит.',
        'Rudek can be charming, especially when he’s asleep.',
      ],
      [
        'Gospodyni była *urocza* i na drogę dała nam słoik dżemu.',
        'Хозяйка была просто чудо и дала нам в дорогу банку варенья.',
        'Our hostess was lovely and gave us a jar of jam for the road.',
      ],
    ],
    [
      ['*uroczy* uśmiech', 'обаятельная улыбка', 'a charming smile'],
      ['naprawdę *urocze* miejsce', 'действительно милое место', 'a really lovely place'],
    ],
    [
      'Не путай: uroczy wieczór – прелестный вечер, а uroczysty wieczór – торжественный.',
      'Uroczy means “charming”; uroczysty means “formal, ceremonial”: an uroczysty wieczór is a gala.',
    ]
  ),
  głęboko: page(
    [
      'Daleko w dół albo w środek. O śnie: bardzo mocno.',
      'Далеко вниз или внутрь. О сне: очень крепко.',
      'Far down or far inside. Said of sleep: very soundly.',
    ],
    [
      ['oddychać *głęboko*', 'глубоко дышать', 'to breathe deeply'],
      ['*głęboko* pod ziemią', 'глубоко под землёй', 'deep underground'],
      ['spać *głęboko*', 'крепко спать', 'to sleep soundly'],
      ['*głęboko* w lesie', 'далеко в лесу', 'deep in the forest'],
      ['*głęboko* się zastanowić', 'глубоко задуматься', 'to think hard'],
    ],
    [
      [
        'Proszę *głęboko* odetchnąć i na chwilę zatrzymać powietrze.',
        'Сделайте глубокий вдох и ненадолго задержите воздух.',
        'Take a deep breath and hold it for a moment.',
      ],
      [
        'Klucze leżały *głęboko* na dnie plecaka, pod kanapką z wtorku.',
        'Ключи лежали глубоко на дне рюкзака, под бутербродом со вторника.',
        'The keys were deep at the bottom of the rucksack, under Tuesday’s sandwich.',
      ],
      [
        'Tu nie jest *głęboko*, woda sięga najwyżej do pasa.',
        'Здесь неглубоко, вода доходит самое большее до пояса.',
        'It isn’t deep here, the water comes up to your waist at most.',
      ],
    ],
    [
      ['*głęboko* wierzyć', 'глубоко верить', 'to believe deeply'],
      ['*głęboko* zakorzeniony', 'глубоко укоренившийся', 'deeply rooted'],
    ]
  ),
  muzeum: page(
    [
      'Budynek, w którym ogląda się stare i cenne rzeczy.',
      'Здание, где смотрят на старые и ценные вещи.',
      'A building where you look at old and precious things.',
    ],
    [
      ['idziemy do *muzeum*', 'мы идём в музей', 'we’re going to the museum'],
      ['warszawskie *muzea*', 'варшавские музеи', 'Warsaw museums'],
      ['dużo ciekawych *muzeów*', 'много интересных музеев', 'lots of interesting museums'],
      ['chodzić po *muzeach*', 'ходить по музеям', 'to go round museums'],
    ],
    [
      [
        'We wtorki wstęp do tego *muzeum* jest darmowy.',
        'По вторникам вход в этот музей бесплатный.',
        'Admission to this museum is free on Tuesdays.',
      ],
      [
        '*Muzeum* otwierają o dziesiątej, mamy czas na śniadanie.',
        'Музей открывают в десять, у нас есть время позавтракать.',
        'The museum opens at ten, we’ve time for breakfast.',
      ],
      [
        'Profesora wyproszono z *muzeum*, bo usiadł na eksponacie i zaczął czytać.',
        'Профессора попросили из музея: он сел на экспонат и стал читать.',
        'The professor was asked to leave the museum after sitting down on an exhibit to read.',
      ],
    ],
    [
      ['*muzeum* sztuki', 'художественный музей', 'an art museum'],
      ['zwiedzać *muzeum*', 'осматривать музей', 'to visit a museum'],
    ],
    [
      'В единственном числе muzeum не склоняется: w muzeum, przed muzeum.',
      'In the singular muzeum never changes: w muzeum, przed muzeum.',
    ]
  ),
  biblioteka: page(
    [
      'Miejsce, skąd bierze się książki i potem je oddaje.',
      'Место, где берут книги, а потом возвращают.',
      'A place where you borrow books and later give them back.',
    ],
    [
      ['idę do *biblioteki*', 'я иду в библиотеку', 'I’m off to the library'],
      ['uczę się w *bibliotece*', 'я занимаюсь в библиотеке', 'I study at the library'],
      [
        'przystanek przed *biblioteką*',
        'остановка перед библиотекой',
        'the stop outside the library',
      ],
      [
        'zamknęli *bibliotekę* na remont',
        'библиотеку закрыли на ремонт',
        'they’ve closed the library for repairs',
      ],
    ],
    [
      [
        'Żeby zapisać się do *biblioteki*, wystarczy dowód osobisty.',
        'Чтобы записаться в библиотеку, достаточно удостоверения личности.',
        'An ID card is enough to join the library.',
      ],
      [
        'Nasza *biblioteka* wypożycza też gry planszowe i wędki. Ryb na razie nie.',
        'Наша библиотека выдаёт ещё настольные игры и удочки. Рыбу пока нет.',
        'Our library also lends board games and fishing rods. No fish so far.',
      ],
      [
        'Teodor oddał książkę do *biblioteki* dzień przed terminem i czekał na pochwałę.',
        'Теодор вернул книгу в библиотеку за день до срока и ждал похвалы.',
        'Teodor returned his library book a day early and waited to be praised.',
      ],
    ],
    [
      ['karta do *biblioteki*', 'читательский билет', 'a library card'],
      ['wypożyczyć z *biblioteki*', 'взять в библиотеке', 'to borrow from the library'],
    ]
  ),
  otwarcie: page(
    [
      'Chwila, w której coś się otwiera albo zaczyna działać.',
      'Момент, когда что-то открывают или оно начинает работать.',
      'The moment something is opened or starts operating.',
    ],
    [
      ['godziny *otwarcia*', 'часы работы', 'opening hours'],
      ['uroczyste *otwarcie*', 'торжественное открытие', 'a grand opening'],
      ['przed *otwarciem* kasy', 'до открытия кассы', 'before the till opens'],
      [
        'spotkajmy się na *otwarciu* wystawy',
        'встретимся на открытии выставки',
        'let’s meet at the exhibition opening',
      ],
    ],
    [
      [
        'Godziny *otwarcia* przychodni wiszą na drzwiach.',
        'Часы работы поликлиники висят на двери.',
        'The clinic’s opening hours are on the door.',
      ],
      [
        '*Otwarcie* nowego mostu przesunięto na wiosnę.',
        'Открытие нового моста перенесли на весну.',
        'The opening of the new bridge has been put off until spring.',
      ],
      [
        'Przed *otwarciem* wystawy Bociana zaśpiewała tak, że obrazy się przekrzywiły.',
        'Перед открытием выставки Бочана спела так, что картины покосились.',
        'Before the exhibition opened, Bociana sang so hard that the pictures tilted.',
      ],
    ],
    [
      ['*otwarcie* sezonu', 'открытие сезона', 'the start of the season'],
      ['dzień *otwarcia*', 'день открытия', 'opening day'],
    ],
    [
      'Otwarcie – ещё и наречие «открыто»: powiedz to otwarcie, «скажи прямо».',
      'Otwarcie is also an adverb, “openly”: powiedz to otwarcie.',
    ]
  ),
  kwiecień: page(
    [
      'Czwarty miesiąc roku. Raz słońce, raz śnieg.',
      'Четвёртый месяц года: то солнце, то снег.',
      'The fourth month of the year: sunshine one minute, snow the next.',
    ],
    [
      ['w *kwietniu*', 'в апреле', 'in April'],
      ['początek *kwietnia*', 'начало апреля', 'the beginning of April'],
      ['przed *kwietniem* nie skończymy', 'до апреля не закончим', 'we won’t finish before April'],
      ['*kwiecień* był zimny', 'апрель был холодным', 'April was cold'],
    ],
    [
      [
        'Piątego *kwietnia* mam egzamin z polskiego.',
        'Пятого апреля у меня экзамен по польскому.',
        'I have a Polish exam on the fifth of April.',
      ],
      [
        'Zeznanie podatkowe trzeba złożyć do końca *kwietnia*.',
        'Налоговую декларацию нужно подать до конца апреля.',
        'Your tax return has to be filed by the end of April.',
      ],
      [
        'W *kwietniu* Teodor zmienia opony i nikt go od tego nie odwiedzie.',
        'В апреле Теодор меняет шины, и отговорить его невозможно.',
        'In April Teodor changes his tyres and nothing will talk him out of it.',
      ],
    ],
    [
      [
        '*kwiecień* plecień',
        'апрель переменчив (из пословицы)',
        'changeable April (from a proverb)',
      ],
      ['w połowie *kwietnia*', 'в середине апреля', 'in mid-April'],
    ]
  ),
  wytrzymać: page(
    [
      'Znieść coś trudnego do końca i się nie poddać.',
      'Дотерпеть что-то трудное до конца и не сдаться.',
      'To get through something hard without giving in.',
    ],
    [
      ['nie *wytrzymam* dłużej', 'я больше не выдержу', 'I can’t stand it any longer'],
      ['*wytrzymaj* jeszcze chwilę', 'потерпи ещё чуть-чуть', 'hang on a little longer'],
      ['ten most *wytrzyma* wszystko', 'этот мост выдержит всё', 'this bridge will take anything'],
      [
        '*wytrzymali* do końca meczu',
        'они продержались до конца матча',
        'they lasted to the end of the match',
      ],
    ],
    [
      [
        'Jeśli *wytrzymasz* tydzień bez słodyczy, upiekę ci tort w nagrodę.',
        'Если продержишься неделю без сладкого, я испеку тебе в награду торт.',
        'If you last a week without sweets, I’ll bake you a cake as a reward.',
      ],
      [
        'Ta bateria *wytrzyma* cały dzień, spokojnie.',
        'Эта батарея спокойно продержится весь день.',
        'This battery will easily last the whole day.',
      ],
      [
        'Pan Rudek *wytrzymał* na koncercie dziesięć minut, z czego osiem w szatni.',
        'Рудек выдержал на концерте десять минут, из них восемь в гардеробе.',
        'Rudek lasted ten minutes at the concert, eight of them in the cloakroom.',
      ],
    ],
    [
      ['nie móc *wytrzymać* ze śmiechu', 'лопаться от смеха', 'to be helpless with laughter'],
      ['*wytrzymać* z kimś', 'уживаться с кем-то', 'to put up with somebody'],
    ]
  ),
  wizja: page(
    [
      'Obraz w głowie: jak coś ma wyglądać w przyszłości.',
      'Картина в голове: как что-то должно выглядеть в будущем.',
      'A picture in your head of how something should look in the future.',
    ],
    [
      ['moja *wizja* kuchni', 'моё представление о кухне', 'my vision for the kitchen'],
      ['nie mam żadnej *wizji*', 'у меня нет никакого замысла', 'I have no vision at all'],
      ['przedstawić *wizję*', 'представить своё видение', 'to set out a vision'],
      [
        'mamy różne *wizje* wakacji',
        'мы по-разному представляем себе отпуск',
        'we have different ideas of a holiday',
      ],
    ],
    [
      [
        'Architekt pokazał nam swoją *wizję* ogrodu na małym rysunku.',
        'Архитектор показал нам на маленьком рисунке, каким он видит сад.',
        'The architect showed us his vision for the garden in a small drawing.',
      ],
      [
        'Każdy kandydat ma inną *wizję* rozwoju miasta.',
        'У каждого кандидата своё видение развития города.',
        'Each candidate has a different vision for the town.',
      ],
      [
        'Teodor ma *wizję* idealnej szuflady i żadna łyżka jej nie zepsuje.',
        'У Теодора есть образ идеального ящика, и ни одна ложка его не испортит.',
        'Teodor has a vision of the perfect drawer and no spoon is going to spoil it.',
      ],
    ],
    [
      ['*wizja* przyszłości', 'видение будущего', 'a vision of the future'],
      ['na *wizji*', 'в прямом эфире, на экране', 'on air'],
    ]
  ),
  głodny: page(
    ['Taki, któremu chce się jeść.', 'Такой, которому хочется есть.', 'Somebody who wants to eat.'],
    [
      ['jestem *głodny* jak wilk', 'я голоден как волк', 'I’m as hungry as a wolf'],
      [
        'nie chodź na zakupy *głodna*',
        'не ходи за покупками на голодный желудок',
        'don’t go shopping hungry',
      ],
      ['nakarmić *głodne* dzieci', 'накормить голодных детей', 'to feed hungry children'],
      [
        'zrobię zupę dla *głodnych*',
        'я сварю суп для голодных',
        'I’ll make soup for whoever is hungry',
      ],
      [
        'po basenie jestem jeszcze *głodniejszy*',
        'после бассейна я ещё голоднее',
        'after swimming I’m even hungrier',
      ],
    ],
    [
      [
        'Jeśli jesteś *głodna*, w lodówce są pierogi.',
        'Если хочешь есть, в холодильнике вареники.',
        'If you’re hungry, there are pierogi in the fridge.',
      ],
      [
        '*Głodni* goście patrzyli na zegarek, a potem na chleb.',
        'Голодные гости смотрели на часы, а потом на хлеб.',
        'The hungry guests looked at the clock and then at the bread.',
      ],
      [
        'Nigdy nie piszę do urzędu, kiedy jestem *głodny*.',
        'Я никогда не пишу в учреждения, когда хочу есть.',
        'I never write to an office when I’m hungry.',
      ],
    ],
    [
      ['chodzić *głodnym*', 'ходить голодным', 'to go hungry'],
      ['*głodny* wiedzy', 'жаждущий знаний', 'hungry for knowledge'],
    ]
  ),
  europejski: page(
    [
      'Z Europy albo dotyczący Europy.',
      'Из Европы или связанный с Европой.',
      'From Europe or to do with Europe.',
    ],
    [
      ['Unia *Europejska*', 'Европейский союз', 'the European Union'],
      ['kraj *europejski*', 'европейская страна', 'a European country'],
      [
        'studiować w *europejskim* mieście',
        'учиться в европейском городе',
        'to study in a European city',
      ],
      [
        'podróż po *europejskich* stolicach',
        'путешествие по европейским столицам',
        'a trip round European capitals',
      ],
    ],
    [
      [
        'Ta karta ubezpieczenia działa w większości *europejskich* krajów.',
        'Эта страховая карта действует в большинстве европейских стран.',
        'This insurance card works in most European countries.',
      ],
      [
        'Nasza drużyna gra w tym roku w *europejskich* pucharach.',
        'Наша команда играет в этом году в еврокубках.',
        'Our team is playing in the European cups this year.',
      ],
      [
        'Profesor zna wszystkie *europejskie* rzeki, ale nie drogę do stołówki.',
        'Профессор знает все европейские реки, но не дорогу в столовую.',
        'The professor knows every river in Europe, but not the way to the canteen.',
      ],
    ],
    [
      ['Parlament *Europejski*', 'Европейский парламент', 'the European Parliament'],
      ['standardy *europejskie*', 'европейские стандарты', 'European standards'],
    ]
  ),
  religia: page(
    [
      'Wiara w Boga lub bogów razem z modlitwą, świętami i zasadami.',
      'Вера в Бога или богов вместе с тем, как её исповедуют.',
      'Belief in God or gods, together with the practices that go with it.',
    ],
    [
      [
        'każda *religia* ma święta',
        'у каждой религии есть праздники',
        'every religion has its festivals',
      ],
      ['wolność *religii*', 'свобода вероисповедания', 'freedom of religion'],
      ['interesować się *religią*', 'интересоваться религией', 'to take an interest in religion'],
      ['trzy wielkie *religie*', 'три крупные религии', 'three major religions'],
    ],
    [
      [
        'Konstytucja gwarantuje wolność sumienia i *religii*.',
        'Конституция гарантирует свободу совести и вероисповедания.',
        'The constitution guarantees freedom of conscience and religion.',
      ],
      [
        'Na studiach miałam rok historii *religii* i bardzo to lubiłam.',
        'В университете у меня был год истории религии, и мне очень нравилось.',
        'At university I had a year of history of religion and really enjoyed it.',
      ],
      [
        'Córka ma dzisiaj *religię* na ostatniej lekcji.',
        'У дочки сегодня религия последним уроком.',
        'My daughter has religious education last thing today.',
      ],
    ],
    [
      ['lekcja *religii*', 'урок религии', 'a religious education lesson'],
      ['wyznawać *religię*', 'исповедовать религию', 'to practise a religion'],
    ]
  ),
  chiński: page(
    [
      'Z Chin albo dotyczący Chin.',
      'Из Китая или связанный с Китаем.',
      'From China or to do with China.',
    ],
    [
      ['słownik języka *chińskiego*', 'словарь китайского языка', 'a Chinese dictionary'],
      ['*chińska* herbata', 'китайский чай', 'Chinese tea'],
      [
        'obiad w *chińskiej* restauracji',
        'обед в китайском ресторане',
        'lunch at a Chinese restaurant',
      ],
      ['*chińskie* znaki', 'китайские иероглифы', 'Chinese characters'],
    ],
    [
      [
        'Bociana śpiewa włoskie arie, a z języka *chińskiego* zna tylko słowo „herbata”.',
        'Бочана поёт итальянские арии, а из китайского языка знает только слово «чай».',
        'Bociana sings Italian arias, but the only Chinese word she knows is “tea”.',
      ],
      [
        '*Chiński* Nowy Rok wypada w styczniu albo w lutym.',
        'Китайский Новый год приходится на январь или февраль.',
        'Chinese New Year falls in January or February.',
      ],
      [
        'Kolega chciał mieć tatuaż z *chińskim* znakiem odwagi, a ma na ręce słowo „zupa”.',
        'Приятель хотел татуировку с китайским иероглифом «смелость», а на руке у него слово «суп».',
        'My friend wanted a tattoo of the Chinese character for courage and has the word “soup” on his arm.',
      ],
    ],
    [
      ['Wielki Mur *Chiński*', 'Великая Китайская стена', 'the Great Wall of China'],
      ['język *chiński*', 'китайский язык', 'the Chinese language'],
    ],
    [
      'Великая Китайская стена – Wielki Mur, не «ściana».',
      'The Great Wall is a mur, never a ściana.',
    ]
  ),
  zdolność: page(
    [
      'To, że ktoś coś potrafi, zwłaszcza od urodzenia.',
      'То, что человек что-то может, особенно от природы.',
      'Being able to do something, especially by nature.',
    ],
    [
      ['*zdolność* do pracy', 'трудоспособность', 'fitness for work'],
      [
        'nie mam *zdolności* do języków',
        'у меня нет способностей к языкам',
        'I have no gift for languages',
      ],
      ['rozwijać swoje *zdolności*', 'развивать свои способности', 'to develop your abilities'],
      ['ktoś z dużymi *zdolnościami*', 'человек с большими способностями', 'somebody very able'],
    ],
    [
      [
        'Bank sprawdza naszą *zdolność* kredytową przed decyzją.',
        'Банк проверяет нашу кредитоспособность, прежде чем принять решение.',
        'The bank checks our creditworthiness before deciding.',
      ],
      [
        'Od dziecka miała *zdolności* plastyczne i pomalowane ściany w domu.',
        'С детства у неё были художественные способности и разрисованные стены дома.',
        'From childhood she had a gift for art, and painted walls at home.',
      ],
      [
        'Po trzeciej kawie tracę *zdolność* siedzenia w miejscu.',
        'После третьей чашки кофе я теряю способность усидеть на месте.',
        'After the third coffee I lose the ability to sit still.',
      ],
    ],
    [
      ['*zdolność* kredytowa', 'кредитоспособность', 'creditworthiness'],
      ['*zdolności* do matematyki', 'способности к математике', 'a gift for maths'],
    ]
  ),
  straż: page(
    [
      'Ludzie, którzy pilnują porządku albo czegoś strzegą. Pożarna gasi ogień.',
      'Люди, которые что-то охраняют или следят за порядком. Пожарная тушит огонь.',
      'People who guard something or keep order. The fire one puts out fires.',
    ],
    [
      ['*straż* pożarna', 'пожарная охрана', 'the fire brigade'],
      ['wóz *straży* pożarnej', 'пожарная машина', 'a fire engine'],
      ['stać na *straży*', 'стоять на страже', 'to stand guard'],
      [
        'rozmawiałem ze *strażą* miejską',
        'я разговаривал с городской стражей',
        'I spoke to the municipal wardens',
      ],
    ],
    [
      [
        '*Straż* pożarna przyjechała po pięciu minutach.',
        'Пожарные приехали через пять минут.',
        'The fire brigade arrived within five minutes.',
      ],
      [
        'Sąd stoi na *straży* naszych praw.',
        'Суд стоит на страже наших прав.',
        'The courts stand guard over our rights.',
      ],
      [
        'Teodor dzwoni do *straży* miejskiej, gdy ktoś parkuje na trawniku.',
        'Теодор звонит в городскую стражу, когда кто-то паркуется на газоне.',
        'Teodor rings the municipal wardens when somebody parks on the lawn.',
      ],
    ],
    [
      ['*straż* miejska', 'городская стража (муниципальная служба)', 'the municipal wardens'],
      ['*straż* graniczna', 'пограничная служба', 'the border guard'],
    ],
    [
      'Straż pożarna – пожарные; один пожарный – strażak. Straż miejska – не полиция.',
      'Straż pożarna is the fire brigade; one firefighter is a strażak. Straż miejska isn’t the police.',
    ]
  ),
  zamiana: page(
    [
      'Dajesz coś i w zamian dostajesz coś innego.',
      'Отдаёшь одно и получаешь взамен другое.',
      'You give one thing and get another in return.',
    ],
    [
      [
        'przed *zamianą* zapytaj szefa',
        'перед обменом спроси начальника',
        'ask the boss before swapping',
      ],
      ['zaproponować *zamianę*', 'предложить обмен', 'to suggest a swap'],
      [
        'nie zgadzam się na tę *zamianę*',
        'я не согласна на этот обмен',
        'I won’t agree to that swap',
      ],
      ['stracić na *zamianie*', 'прогадать при обмене', 'to lose out on a swap'],
      ['*zamiana* mieszkań', 'обмен квартирами', 'a flat swap'],
    ],
    [
      [
        'Czy zgodzi się pani na *zamianę* miejsc? Chcielibyśmy siedzieć razem.',
        'Вы не согласитесь поменяться местами? Нам хотелось бы сидеть вместе.',
        'Would you mind swapping seats? We’d like to sit together.',
      ],
      [
        'Przez *zamianę* walizek na lotnisku mam teraz cudzy smoking i czyjeś płetwy.',
        'Из-за путаницы с чемоданами в аэропорту у меня теперь чужой смокинг и чьи-то ласты.',
        'After a suitcase mix-up at the airport I now have a stranger’s dinner jacket and somebody’s flippers.',
      ],
      [
        'Dzejson zaproponował *zamianę*: on strzyże, ja myję mu okna.',
        'Джейсон предложил обмен: он стрижёт, а я мою ему окна.',
        'Dzejson suggested a swap: he cuts my hair, I clean his windows.',
      ],
    ],
    [
      ['w *zamian* za', 'взамен, в обмен на', 'in exchange for'],
      ['*zamiana* ról', 'обмен ролями', 'a role reversal'],
    ],
    [
      'Обмен товара в магазине – обычно wymiana, а не zamiana. А перемена – zmiana: zmiana pogody.',
      'Exchanging goods in a shop is usually wymiana, and a change is zmiana: zmiana pogody.',
    ]
  ),
  talent: page(
    [
      'To, co komuś przychodzi łatwo, jakby się z tym urodził.',
      'То, что человеку даётся легко, будто он с этим родился.',
      'What comes easily to somebody, as if they were born with it.',
    ],
    [
      ['mieć *talent* do języków', 'иметь талант к языкам', 'to have a gift for languages'],
      ['brakuje mi *talentu*', 'мне не хватает таланта', 'I lack the talent'],
      ['dziecko z wielkim *talentem*', 'ребёнок с большим талантом', 'a very gifted child'],
      ['konkurs młodych *talentów*', 'конкурс юных талантов', 'a young talent contest'],
    ],
    [
      [
        'Twoja córka ma *talent*, powinna chodzić na rysunek.',
        'У твоей дочки талант, ей надо ходить на рисование.',
        'Your daughter has talent, she ought to take drawing classes.',
      ],
      [
        'Sam *talent* nie wystarczy, trzeba jeszcze ćwiczyć.',
        'Одного таланта мало, нужно ещё заниматься.',
        'Talent alone isn’t enough, you have to practise too.',
      ],
      [
        'Szarlotka szuka wśród gości *talentów* do zmywania.',
        'Шарлотка ищет среди гостей таланты по части мытья посуды.',
        'Szarlotka is scouting her guests for washing-up talent.',
      ],
    ],
    [
      ['prawdziwy *talent*', 'настоящий талант', 'real talent'],
      ['ukryte *talenty*', 'скрытые таланты', 'hidden talents'],
    ]
  ),
  reprezentować: page(
    [
      'Występować w czyimś imieniu albo w barwach szkoły, firmy, kraju.',
      'Выступать от чьего-то имени или за школу, фирму, страну.',
      'To act on somebody’s behalf, or to play or speak for a school, firm or country.',
    ],
    [
      ['*reprezentuję* firmę', 'я представляю фирму', 'I represent the company'],
      ['kogo pan *reprezentuje*?', 'кого вы представляете?', 'who do you represent?'],
      ['*reprezentowała* szkołę', 'она выступала за школу', 'she represented the school'],
      [
        '*reprezentują* różne poglądy',
        'они придерживаются разных взглядов',
        'they hold different views',
      ],
    ],
    [
      [
        'Nasza drużyna będzie *reprezentować* miasto na zawodach.',
        'Наша команда будет представлять город на соревнованиях.',
        'Our team will represent the town at the competition.',
      ],
      [
        'Dzień dobry, *reprezentuję* administrację budynku.',
        'Здравствуйте, я из управляющей компании дома.',
        'Good morning, I’m from the building management.',
      ],
      [
        'Pan Rudek *reprezentował* klatkę schodową i przespał całe zebranie.',
        'Рудек представлял подъезд и проспал всё собрание.',
        'Rudek represented the stairwell and slept through the whole meeting.',
      ],
    ],
    [
      ['*reprezentować* kraj', 'представлять страну', 'to represent your country'],
      ['*reprezentować* wysoki poziom', 'быть на высоком уровне', 'to be of a high standard'],
    ],
    [
      '«Представить» гостя – przedstawić; «представить себе» – wyobrazić sobie. Reprezentować – только за кого-то.',
      'To introduce somebody is przedstawić; reprezentować is to act for them.',
    ]
  ),
  sięgnąć: page(
    [
      'Wyciągnąć rękę, żeby coś wziąć. Także: dochodzić aż do jakiegoś miejsca.',
      'Протянуть руку, чтобы что-то взять. А ещё – доходить до какого-то места.',
      'To stretch out your hand to take something. Also to extend as far as a place.',
    ],
    [
      ['nie mogę *sięgnąć*', 'не могу дотянуться', 'I can’t reach'],
      ['*sięgnij* na górną półkę', 'достань с верхней полки', 'reach up to the top shelf'],
      ['*sięgnął* po portfel', 'он полез за кошельком', 'he reached for his wallet'],
      ['woda *sięga* do kolan', 'вода доходит до колен', 'the water comes up to the knees'],
      [
        '*sięgam* po tę książkę co roku',
        'я берусь за эту книгу каждый год',
        'I turn to this book every year',
      ],
    ],
    [
      [
        'Czy możesz *sięgnąć* po sól? Stoi za tobą.',
        'Достанешь соль? Она позади тебя.',
        'Could you reach for the salt? It’s behind you.',
      ],
      [
        'Kolejka do okienka *sięga* aż do drzwi.',
        'Очередь в окошко тянется до самой двери.',
        'The queue for the window stretches right to the door.',
      ],
      [
        'Zawsze *sięgamy* po ostatnie ciastko jednocześnie.',
        'Мы всегда тянемся за последним печеньем одновременно.',
        'We always reach for the last biscuit at the same time.',
      ],
    ],
    [
      ['*sięgać* po telefon', 'тянуться к телефону', 'to reach for your phone'],
      ['*sięgać* pamięcią', 'вспоминать (далёкое прошлое)', 'to think back'],
    ],
    [
      'За чем тянутся – po и винительный: po sól, po książkę.',
      'You reach for something with po and the accusative.',
    ]
  ),
  symbol: page(
    [
      'Znak albo rzecz, która oznacza coś większego.',
      'Знак или вещь, за которыми стоит что-то большее.',
      'A sign or object that stands for something bigger.',
    ],
    [
      ['*symbol* miasta', 'символ города', 'the symbol of the town'],
      ['stać się *symbolem*', 'стать символом', 'to become a symbol'],
      ['co znaczą te *symbole*?', 'что значат эти значки?', 'what do these symbols mean?'],
      [
        'nie rozumiem tych *symboli*',
        'я не понимаю этих значков',
        'I don’t understand these symbols',
      ],
    ],
    [
      [
        'Syrenka jest *symbolem* Warszawy.',
        'Русалка – символ Варшавы.',
        'The mermaid is the symbol of Warsaw.',
      ],
      [
        'Na metce są *symbole*, które mówią, jak prać sweter.',
        'На ярлыке есть значки, которые объясняют, как стирать свитер.',
        'There are symbols on the label telling you how to wash the jumper.',
      ],
      [
        'Fartuch w kwiaty stał się *symbolem* naszej kuchni. Nikt nie chce go włożyć.',
        'Фартук в цветочек стал символом нашей кухни. Надевать его никто не хочет.',
        'The flowery apron has become the symbol of our kitchen. Nobody will put it on.',
      ],
    ],
    [
      ['*symbol* narodowy', 'национальный символ', 'a national symbol'],
      ['*symbol* sukcesu', 'символ успеха', 'a symbol of success'],
    ]
  ),
  humor: page(
    [
      'Jak się czujesz: wesoło czy nie. Też to, co śmieszy.',
      'Какое у человека настроение. А ещё то, что вызывает смех.',
      'What mood you are in. Also what makes people laugh.',
    ],
    [
      ['w dobrym *humorze*', 'в хорошем настроении', 'in a good mood'],
      ['poczucie *humoru*', 'чувство юмора', 'a sense of humour'],
      ['mówić z *humorem*', 'говорить с юмором', 'to speak with humour'],
      ['mam dosyć jego *humorów*', 'мне надоели его капризы', 'I’ve had enough of his moods'],
    ],
    [
      [
        'Szefowa jest dziś w dobrym *humorze*, idź prosić o urlop.',
        'Начальница сегодня в хорошем настроении, иди проси отпуск.',
        'The boss is in a good mood today, go and ask for leave.',
      ],
      [
        'Lubię ludzi z poczuciem *humoru*.',
        'Я люблю людей с чувством юмора.',
        'I like people with a sense of humour.',
      ],
      [
        'Deszcz popsuł nam *humor*, ale tylko do obiadu.',
        'Дождь испортил нам настроение, но только до обеда.',
        'The rain spoiled our mood, but only until lunch.',
      ],
    ],
    [
      ['poprawić komuś *humor*', 'поднять кому-то настроение', 'to cheer somebody up'],
      ['nie w *humorze*', 'не в духе', 'out of sorts'],
    ],
    [
      'Mieć humory (во множественном) – капризничать, а не «быть остроумным».',
      'Mieć humory, in the plural, means to be moody.',
    ]
  ),
  poniżej: page(
    [
      'Niżej niż coś albo dalej w tekście.',
      'Ниже чего-то или дальше по тексту.',
      'Lower than something, or further down the page.',
    ],
    [
      ['*poniżej* zera', 'ниже нуля', 'below zero'],
      ['*poniżej* średniej', 'ниже среднего', 'below average'],
      ['patrz *poniżej*', 'см. ниже', 'see below'],
      ['*poniżej* pięciu minut', 'меньше пяти минут', 'under five minutes'],
      ['piętro *poniżej*', 'этажом ниже', 'one floor down'],
    ],
    [
      [
        'Dzieci *poniżej* czterech lat wchodzą za darmo.',
        'Дети младше четырёх лет проходят бесплатно.',
        'Children under four get in free.',
      ],
      [
        'Wszystkie szczegóły podajemy *poniżej*.',
        'Все подробности приводим ниже.',
        'All the details are given below.',
      ],
      [
        'Moje ciasto wyszło *poniżej* oczekiwań, a konkretnie płaskie.',
        'Мой пирог не оправдал ожиданий: если точнее, вышел плоским.',
        'My cake turned out below expectations, to be precise, flat.',
      ],
    ],
    [
      ['*poniżej* oczekiwań', 'ниже ожиданий', 'below expectations'],
      ['*poniżej* normy', 'ниже нормы', 'below the norm'],
    ],
    [
      'После poniżej – родительный: poniżej zera. «Унижать» – это poniżać, не путай на письме.',
      'Poniżej takes the genitive: poniżej zera.',
    ]
  ),
  przejąć: page(
    [
      'Wziąć po kimś to, co robił lub miał.',
      'Взять себе то, чем до этого занимался или владел другой.',
      'To take on what somebody else was doing or had.',
    ],
    [
      ['*przejmę* twoją zmianę', 'я возьму твою смену', 'I’ll take over your shift'],
      ['*przejmij* kierownicę', 'возьми руль', 'take the wheel'],
      ['syn *przejął* firmę', 'сын принял фирму', 'the son took over the firm'],
      [
        'nowy właściciel *przejmie* umowy',
        'новый владелец переоформит договоры на себя',
        'the new owner will take over the contracts',
      ],
    ],
    [
      [
        'Czy może pani *przejąć* tę sprawę od kolegi?',
        'Вы можете принять это дело у коллеги?',
        'Could you take this case over from your colleague?',
      ],
      [
        'Po obiedzie dzieci *przejęły* kanapę i pilota.',
        'После обеда дети захватили диван и пульт.',
        'After lunch the children took over the sofa and the remote.',
      ],
      [
        'Jestem zmęczony, teraz ty *przejmij* mieszanie.',
        'Я устал, теперь мешай ты.',
        'I’m tired, you take over the stirring.',
      ],
    ],
    [
      ['*przejąć* inicjatywę', 'перехватить инициативу', 'to seize the initiative'],
      ['*przejąć* obowiązki', 'принять обязанности', 'to take over duties'],
    ],
    [
      'Przejąć się – это уже «расстроиться, принять близко к сердцу»: nie przejmuj się!',
      'Przejąć się means to get upset: nie przejmuj się, don’t worry.',
    ]
  ),
  zapisać: page(
    [
      'Zachować coś pismem albo w komputerze. Zapisać się to dołączyć.',
      'Сохранить на бумаге или в компьютере. А zapisać się – записаться куда-то.',
      'To keep something on paper or on a computer. Zapisać się is to sign up.',
    ],
    [
      ['*zapisz* plik', 'сохрани файл', 'save the file'],
      ['czy pani to *zapisała*?', 'вы это записали?', 'did you write it down?'],
      ['lekarz *zapisał* mi krople', 'врач выписал мне капли', 'the doctor prescribed me drops'],
      [
        '*zapisuję* wydatki w zeszycie',
        'я записываю расходы в тетрадь',
        'I note my spending in an exercise book',
      ],
      [
        'chcę się *zapisać* na kurs',
        'я хочу записаться на курсы',
        'I want to sign up for a course',
      ],
    ],
    [
      [
        'Proszę *zapisać* numer sprawy, przyda się przy okienku.',
        'Запишите номер дела, он пригодится в окошке.',
        'Write down the case number, you’ll need it at the counter.',
      ],
      [
        'Zapomniałam *zapisać* dokument i komputer się zawiesił.',
        'Я забыла сохранить документ, а компьютер завис.',
        'I forgot to save the document and the computer froze.',
      ],
      [
        'Profesor *zapisuje* pomysły na biletach, a bilety wyrzuca.',
        'Профессор записывает идеи на билетах, а билеты выбрасывает.',
        'The professor jots his ideas on tickets and then throws the tickets away.',
      ],
    ],
    [
      ['*zapisać* się do lekarza', 'записаться к врачу', 'to make a doctor’s appointment'],
      ['*zapisać* na dysku', 'сохранить на диске', 'to save to disk'],
    ],
    [
      'К врачу записываются с предлогом do: zapisać się do lekarza. А на курс – na kurs.',
      'With a doctor it’s do, with a course na: zapisać się do lekarza, zapisać się na kurs.',
    ]
  ),
  aktor: page(
    [
      'Ktoś, kto gra role w teatrze, filmie albo serialu.',
      'Тот, кто играет роли в театре, кино или сериале.',
      'Somebody who plays parts in the theatre, films or series.',
    ],
    [
      ['znany *aktor*', 'известный актёр', 'a well-known actor'],
      ['autograf *aktora*', 'автограф актёра', 'an actor’s autograph'],
      ['być *aktorem*', 'быть актёром', 'to be an actor'],
      ['*aktorzy* wychodzą na scenę', 'актёры выходят на сцену', 'the actors come on stage'],
      ['kwiaty dla *aktorów*', 'цветы актёрам', 'flowers for the cast'],
    ],
    [
      [
        'Kto jest twoim ulubionym *aktorem*?',
        'Кто твой любимый актёр?',
        'Who is your favourite actor?',
      ],
      [
        '*Aktorzy* kłaniali się trzy razy, choć klaskała głównie jedna babcia.',
        'Актёры трижды выходили на поклон, хотя хлопала в основном одна бабушка.',
        'The actors took three bows, though it was mostly one granny clapping.',
      ],
      [
        'Widziałam tego *aktora* w aptece, kupował plastry.',
        'Я видела этого актёра в аптеке, он покупал пластырь.',
        'I saw that actor at the chemist’s, buying plasters.',
      ],
    ],
    [
      ['*aktor* teatralny', 'театральный актёр', 'a stage actor'],
      ['dobór *aktorów*', 'подбор актёров', 'casting'],
    ]
  ),
  grudzień: page(
    [
      'Dwunasty, ostatni miesiąc roku. Wtedy są święta.',
      'Двенадцатый, последний месяц года, время праздников.',
      'The twelfth and last month, the holiday season.',
    ],
    [
      ['w *grudniu*', 'в декабре', 'in December'],
      ['koniec *grudnia*', 'конец декабря', 'the end of December'],
      ['przed *grudniem*', 'до декабря', 'before December'],
      ['*grudzień* był ciepły', 'декабрь был тёплым', 'December was mild'],
    ],
    [
      [
        'Umowa kończy się trzydziestego pierwszego *grudnia*.',
        'Договор заканчивается тридцать первого декабря.',
        'The contract ends on the thirty-first of December.',
      ],
      [
        'W *grudniu* ciemno robi się już przed czwartą.',
        'В декабре темнеет уже до четырёх.',
        'In December it gets dark before four.',
      ],
      [
        'Od początku *grudnia* wszędzie pachnie mandarynkami.',
        'С начала декабря везде пахнет мандаринами.',
        'From early December everything smells of tangerines.',
      ],
    ],
    [
      ['w połowie *grudnia*', 'в середине декабря', 'in mid-December'],
      [
        'szóstego *grudnia*, w mikołajki',
        'шестого декабря, в день святого Николая',
        'on the sixth of December, St Nicholas Day',
      ],
    ]
  ),
  zastrzelić: page(
    ['Zabić strzałem z broni.', 'Убить выстрелом из оружия.', 'To kill with a shot from a gun.'],
    [
      [
        '*zastrzeliła* go w trzecim akcie',
        'она застрелила его в третьем акте',
        'she shot him in act three',
      ],
      ['ktoś *zastrzelił* szeryfa', 'кто-то застрелил шерифа', 'somebody shot the sheriff'],
      [
        '*zastrzelili* go w ostatniej scenie',
        'его застрелили в последней сцене',
        'he was shot in the final scene',
      ],
      [
        'w tej grze nikogo nie *zastrzelisz*',
        'в этой игре никого не застрелишь',
        'you can’t shoot anybody in this game',
      ],
    ],
    [
      [
        'W powieści detektyw musi odkryć, kto *zastrzelił* hrabiego.',
        'В романе сыщик должен выяснить, кто застрелил графа.',
        'In the novel the detective has to find out who shot the count.',
      ],
      [
        'W wiadomościach podali, że myśliwy *zastrzelił* rannego dzika.',
        'В новостях сообщили, что охотник застрелил раненого кабана.',
        'The news said a hunter had shot an injured boar.',
      ],
      [
        'W finale sezonu główny bohater o mało nie *zastrzelił* własnego brata.',
        'В финале сезона главный герой чуть не застрелил собственного брата.',
        'In the season finale the hero nearly shot his own brother.',
      ],
    ],
    [
      ['*zastrzelić* z pistoletu', 'застрелить из пистолета', 'to shoot with a pistol'],
      ['*zastrzelić* kogoś pytaniem', 'ошарашить вопросом', 'to stump somebody with a question'],
    ]
  ),
  mucha: page(
    [
      'Mały owad, który bzyczy. Także kokarda pod szyją zamiast krawata.',
      'Маленькое жужжащее насекомое. А ещё галстук-бабочка.',
      'A small buzzing insect. Also a bow tie.',
    ],
    [
      ['*mucha* w zupie', 'муха в супе', 'a fly in the soup'],
      ['nie skrzywdzi *muchy*', 'и мухи не обидит', 'wouldn’t hurt a fly'],
      ['ganiać za *muchą*', 'гоняться за мухой', 'to chase a fly'],
      ['okno pełne *much*', 'окно, полное мух', 'a window full of flies'],
      ['pan w *musze*', 'господин в бабочке', 'a gentleman in a bow tie'],
    ],
    [
      [
        'Jedna *mucha* obudziła pana Rudka i teraz płaci za to cała kamienica.',
        'Одна муха разбудила Рудека, и теперь за это расплачивается весь дом.',
        'A single fly woke Rudek, and now the whole building is paying for it.',
      ],
      [
        'Na ślub brata włożę *muchę* zamiast krawata.',
        'На свадьбу брата я надену бабочку вместо галстука.',
        'I’ll wear a bow tie instead of a tie to my brother’s wedding.',
      ],
      [
        'Latem wieszamy w oknie siatkę na *muchy*.',
        'Летом мы вешаем на окно сетку от мух.',
        'In summer we put a fly screen in the window.',
      ],
    ],
    [
      ['robić z *muchy* słonia', 'делать из мухи слона', 'to make a mountain out of a molehill'],
      ['ruszać się jak *mucha* w smole', 'еле шевелиться', 'to move at a snail’s pace'],
    ],
    [
      'Mucha – это ещё и галстук-бабочка. А бабочка-насекомое – motyl.',
      'Mucha also means a bow tie; a butterfly is a motyl.',
    ]
  ),
  ustawić: page(
    [
      'Postawić w dobrym miejscu albo wybrać właściwe ustawienia.',
      'Поставить как надо или выбрать нужные настройки.',
      'To put something in the right place or choose the right settings.',
    ],
    [
      ['*ustaw* krzesła w rzędach', 'расставь стулья рядами', 'put the chairs in rows'],
      ['*ustawię* ci telefon', 'я настрою тебе телефон', 'I’ll set up your phone'],
      ['*ustawili* się do zdjęcia', 'они встали для общего фото', 'they lined up for a photo'],
      ['*ustawiam* głośność', 'я настраиваю громкость', 'I’m adjusting the volume'],
    ],
    [
      [
        'Gdzie mam *ustawić* ten regał?',
        'Куда мне поставить этот стеллаж?',
        'Where shall I put this bookcase?',
      ],
      [
        'Teodor *ustawia* przyprawy alfabetycznie i sprawdza to po gościach.',
        'Теодор расставляет специи по алфавиту и проверяет после гостей.',
        'Teodor arranges his spices alphabetically and checks them after guests leave.',
      ],
      [
        '*Ustawiłam* pralkę na czterdzieści stopni.',
        'Я поставила стиральную машину на сорок градусов.',
        'I’ve set the washing machine to forty degrees.',
      ],
    ],
    [
      ['*ustawić* hasło', 'установить пароль', 'to set a password'],
      ['*ustawić* się w kolejce', 'встать в очередь', 'to join the queue'],
    ]
  ),
  wytłumaczyć: page(
    [
      'Powiedzieć coś tak, żeby ktoś zrozumiał.',
      'Рассказать так, чтобы человек понял.',
      'To put something so that somebody understands it.',
    ],
    [
      ['*wytłumacz* mi to', 'объясни мне это', 'explain it to me'],
      ['zaraz ci *wytłumaczę*', 'сейчас я тебе объясню', 'I’ll explain in a moment'],
      [
        'nauczycielka *wytłumaczyła* czasy',
        'учительница объяснила времена',
        'the teacher explained the tenses',
      ],
      ['nie da się tego *wytłumaczyć*', 'это невозможно объяснить', 'there’s no explaining it'],
    ],
    [
      [
        'Czy ktoś może mi *wytłumaczyć*, jak działa ten parkomat?',
        'Кто-нибудь может объяснить мне, как работает этот паркомат?',
        'Can somebody explain to me how this parking meter works?',
      ],
      [
        'Pani w urzędzie *wytłumaczyła* mi wszystko cierpliwie, nawet drugi raz.',
        'Женщина в учреждении терпеливо мне всё объяснила, даже во второй раз.',
        'The woman at the office patiently explained everything, twice.',
      ],
      [
        'Niech pan *wytłumaczy*, skąd te okulary w lodówce.',
        'Объясните, откуда эти очки в холодильнике.',
        'Please explain what these glasses are doing in the fridge.',
      ],
    ],
    [
      ['*wytłumaczyć* na przykładzie', 'объяснить на примере', 'to explain with an example'],
      ['*wytłumaczyć* się z czegoś', 'оправдаться в чём-то', 'to account for something'],
    ],
    [
      'Кому объясняют – дательный: wytłumacz mi. А tłumaczyć ещё и «переводить».',
      'The person goes in the dative: wytłumacz mi. Tłumaczyć also means to translate.',
    ]
  ),
  fragment: page(
    [
      'Kawałek większej całości: tekstu, filmu, drogi.',
      'Кусок чего-то большего: текста, фильма, дороги.',
      'A piece of something bigger: a text, a film, a road.',
    ],
    [
      ['*fragment* tekstu', 'отрывок текста', 'a passage of a text'],
      ['brakuje ważnego *fragmentu*', 'не хватает важного куска', 'an important part is missing'],
      ['we *fragmencie* o rodzinie', 'в отрывке о семье', 'in the passage about the family'],
      ['czytać *fragmenty*', 'читать отрывки', 'to read extracts'],
    ],
    [
      [
        'Proszę przeczytać drugi *fragment* na głos.',
        'Прочитайте, пожалуйста, второй отрывок вслух.',
        'Please read the second passage aloud.',
      ],
      [
        'Ten *fragment* drogi jest zamknięty do wiosny.',
        'Этот участок дороги закрыт до весны.',
        'This stretch of road is closed until spring.',
      ],
      [
        'Karolina puściła w radiu *fragment* wywiadu z naszym burmistrzem.',
        'Каролина поставила по радио отрывок из интервью с нашим мэром.',
        'Karolina played an excerpt of the interview with our mayor on the radio.',
      ],
    ],
    [
      ['*fragment* filmu', 'отрывок из фильма', 'a clip from a film'],
      ['we *fragmentach*', 'кусками, по частям', 'in fragments'],
    ]
  ),
  analiza: page(
    [
      'Dokładne sprawdzanie czegoś część po części.',
      'Внимательный разбор чего-то по частям.',
      'A close look at something, part by part.',
    ],
    [
      ['*analiza* rynku', 'анализ рынка', 'market analysis'],
      ['zrobić *analizę*', 'провести анализ', 'to carry out an analysis'],
      ['po *analizie* dokumentów', 'после изучения документов', 'after examining the documents'],
      ['wyniki *analiz*', 'результаты анализов', 'the results of the analyses'],
    ],
    [
      [
        '*Analiza* rachunków pokazała, że najwięcej wydajemy na kawę.',
        'Разбор счетов показал, что больше всего мы тратим на кофе.',
        'Going through the bills showed that we spend most on coffee.',
      ],
      [
        'Szef zamówił *analizę*, dlaczego spotkania trwają tak długo, i zwołał w tej sprawie spotkanie.',
        'Начальник заказал анализ, почему совещания такие долгие, и созвал по этому поводу совещание.',
        'The boss ordered an analysis of why meetings run so long and called a meeting about it.',
      ],
      [
        'Na polskim robiliśmy *analizę* wiersza.',
        'На уроке польского мы делали разбор стихотворения.',
        'In Polish class we analysed a poem.',
      ],
    ],
    [
      ['*analiza* danych', 'анализ данных', 'data analysis'],
      ['szczegółowa *analiza*', 'подробный анализ', 'a detailed analysis'],
    ],
    [
      'Анализ крови – обычно badanie krwi, а «сдать анализы» – zrobić badania.',
      'A blood test is usually badanie krwi, and to have tests done is zrobić badania.',
    ]
  ),
  ucieczka: page(
    [
      'Szybkie oddalenie się od kogoś lub czegoś, żeby cię nie złapali.',
      'Когда быстро уходят, чтобы не поймали.',
      'Getting away fast so as not to be caught.',
    ],
    [
      ['rzucić się do *ucieczki*', 'броситься бежать', 'to take flight'],
      ['ratować się *ucieczką*', 'спасаться бегством', 'to save yourself by fleeing'],
      ['plan *ucieczki*', 'план побега', 'an escape plan'],
      ['marzyć o *ucieczce*', 'мечтать о побеге', 'to dream of escaping'],
      ['zaplanować *ucieczkę*', 'спланировать побег', 'to plan an escape'],
    ],
    [
      [
        '*Ucieczka* z miasta na weekend dobrze nam zrobiła.',
        'Побег из города на выходные пошёл нам на пользу.',
        'Escaping the city for the weekend did us good.',
      ],
      [
        'Pies wybrał *ucieczkę*, kiedy usłyszał słowo „kąpiel”.',
        'Услышав слово «купаться», пёс выбрал бегство.',
        'The dog chose flight on hearing the word “bath”.',
      ],
      [
        'Film opowiada o *ucieczce* z więzienia przez tunel.',
        'Фильм рассказывает о побеге из тюрьмы через туннель.',
        'The film is about a prison escape through a tunnel.',
      ],
    ],
    [
      ['*ucieczka* z domu', 'побег из дома', 'running away from home'],
      ['*ucieczka* przed deszczem', 'бегство от дождя', 'a dash out of the rain'],
    ],
    [
      'От кого-то бегут – przed и творительный: ucieczka przed deszczem. Откуда – z: z więzienia.',
      'Flight from a thing is przed; escape from a place is z.',
    ]
  ),
  ekspert: page(
    [
      'Ktoś, kto bardzo dobrze zna się na jakiejś dziedzinie.',
      'Тот, кто очень хорошо разбирается в своей области.',
      'Somebody who knows a field very well.',
    ],
    [
      ['*ekspert* od ogrodów', 'знаток садов', 'a garden expert'],
      ['opinia *eksperta*', 'мнение эксперта', 'an expert opinion'],
      ['porozmawiać z *ekspertem*', 'поговорить с экспертом', 'to talk to an expert'],
      [
        '*eksperci* mówią, że będzie drożej',
        'эксперты говорят, что подорожает',
        'experts say prices will rise',
      ],
      ['nie wierzę tym *ekspertom*', 'я не верю этим экспертам', 'I don’t trust these experts'],
    ],
    [
      [
        'W radiu *ekspert* radził, jak oszczędzać prąd.',
        'По радио эксперт советовал, как экономить электричество.',
        'An expert on the radio gave advice on saving electricity.',
      ],
      [
        'Nie jestem *ekspertem*, ale ta rura chyba nie powinna śpiewać.',
        'Я не эксперт, но эта труба, кажется, не должна петь.',
        'I’m no expert, but I don’t think that pipe is meant to sing.',
      ],
      [
        'Teodor został naszym *ekspertem* od składania mebli.',
        'Теодор стал нашим экспертом по сборке мебели.',
        'Teodor has become our expert on assembling furniture.',
      ],
    ],
    [
      ['*ekspert* w swojej dziedzinie', 'эксперт в своей области', 'an expert in their field'],
      ['*ekspert* od wszystkiego', 'специалист по всему', 'an expert on everything'],
    ],
    [
      'Эксперт по чему-то – od с родительным: ekspert od komputerów.',
      'An expert on something: ekspert od komputerów.',
    ]
  ),
  lekki: page(
    [
      'Mało waży albo jest słaby, niewielki.',
      'Мало весит или несильный, небольшой.',
      'Weighing little, or mild and slight.',
    ],
    [
      ['*lekki* plecak', 'лёгкий рюкзак', 'a light rucksack'],
      ['*lekka* kurtka', 'лёгкая куртка', 'a light jacket'],
      ['*lekkie* śniadanie', 'лёгкий завтрак', 'a light breakfast'],
      ['z *lekkim* uśmiechem', 'с лёгкой улыбкой', 'with a slight smile'],
      ['ten plecak jest *lżejszy*', 'этот рюкзак легче', 'this rucksack is lighter'],
    ],
    [
      [
        'Wieczorem będzie *lekki* mróz, weź rękawiczki.',
        'Вечером будет лёгкий мороз, возьми перчатки.',
        'There’ll be a slight frost this evening, take your gloves.',
      ],
      [
        'Od rana mam *lekki* ból głowy.',
        'У меня с утра немного болит голова.',
        'I’ve had a slight headache since this morning.',
      ],
      [
        'Szarlotka obiecała *lekki* deser, a podała go w wiadrze.',
        'Шарлотка обещала лёгкий десерт, а подала его в ведре.',
        'Szarlotka promised a light dessert and served it in a bucket.',
      ],
    ],
    [
      ['*lekka* atletyka', 'лёгкая атлетика', 'athletics'],
      ['z *lekkim* sercem', 'с лёгким сердцем', 'with a light heart'],
    ],
    [
      '«Лёгкое задание» – łatwe zadanie, а не lekkie. Lekki – прежде всего о весе и силе.',
      'An easy task is łatwe, not lekkie; lekki is about weight and strength.',
    ]
  ),
  paść: page(
    [
      'Nagle upaść. Mówi się też o pytaniu, które ktoś zadał, i o baterii.',
      'Внезапно рухнуть. Так говорят и о прозвучавшем вопросе, и о севшей батарее.',
      'To drop suddenly. Also said of a question being asked or a battery dying.',
    ],
    [
      ['*padnę* ze zmęczenia', 'свалюсь от усталости', 'I’ll drop with exhaustion'],
      ['*padło* ważne pytanie', 'прозвучал важный вопрос', 'an important question was asked'],
      ['*padł* mi telefon', 'у меня сел телефон', 'my phone has died'],
      [
        '*padła* propozycja przerwy',
        'прозвучало предложение сделать перерыв',
        'somebody suggested a break',
      ],
    ],
    [
      [
        'Bateria *padła* akurat przy kasie, a płacę tylko telefonem.',
        'Батарея села прямо на кассе, а плачу я только телефоном.',
        'The battery died right at the till, and I only pay by phone.',
      ],
      [
        'Kiedy *padnie* pani nazwisko, proszę wejść do gabinetu.',
        'Когда назовут вашу фамилию, заходите в кабинет.',
        'When your name is called, please go into the surgery.',
      ],
      [
        'Pies *padł* na dywan i udaje, że spaceru nie przeżyje.',
        'Пёс рухнул на ковёр и делает вид, что прогулки ему не вынести.',
        'The dog has flopped on the rug and is pretending it can’t face a walk.',
      ],
    ],
    [
      ['*paść* na kolana', 'упасть на колени', 'to fall to your knees'],
      ['*paść* ofiarą oszustwa', 'стать жертвой обмана', 'to fall victim to a fraud'],
    ],
    [
      'Paść – «упасть». А «пасти коров» – paść krowy, с другим спряжением: pasę.',
      'This paść means to drop; paść krowy, to graze cows, is another verb.',
    ]
  ),
  istnienie: page(
    [
      'To, że coś jest, że istnieje.',
      'То, что что-то есть на свете.',
      'The fact that something is there, that it exists.',
    ],
    [
      [
        '*istnienie* życia w kosmosie',
        'существование жизни в космосе',
        'the existence of life in space',
      ],
      ['przez sto lat *istnienia*', 'за сто лет существования', 'in a hundred years of existence'],
      [
        'wiedzieć o czyimś *istnieniu*',
        'знать о чьём-то существовании',
        'to know that somebody exists',
      ],
      [
        'cieszyć się samym *istnieniem*',
        'радоваться самому существованию',
        'to enjoy simply existing',
      ],
    ],
    [
      [
        'Nasza biblioteka obchodzi pięćdziesięciolecie *istnienia*.',
        'Наша библиотека отмечает пятьдесят лет со дня основания.',
        'Our library is celebrating fifty years of existence.',
      ],
      [
        'Profesor od lat bada możliwość *istnienia* życia na innych planetach.',
        'Профессор давно изучает, возможна ли жизнь на других планетах.',
        'The professor has long been studying whether life could exist on other planets.',
      ],
      [
        'Zacząłem wątpić w *istnienie* drugiej skarpetki.',
        'Я начал сомневаться в существовании второго носка.',
        'I’ve begun to doubt the existence of the other sock.',
      ],
    ],
    [
      ['przez cały czas *istnienia*', 'за всё время существования', 'throughout its existence'],
      ['racja *istnienia*', 'смысл существования', 'reason to exist'],
    ]
  ),
  klatka: page(
    [
      'Dom z prętami dla zwierząt. Klatka schodowa to schody w bloku.',
      'Домик из прутьев для животных. А klatka schodowa – подъезд с лестницей.',
      'A barred home for animals. A klatka schodowa is a stairwell.',
    ],
    [
      ['chomik w *klatce*', 'хомяк в клетке', 'a hamster in a cage'],
      ['otworzyć *klatkę*', 'открыть клетку', 'to open the cage'],
      ['sprzątamy *klatki*', 'мы убираем клетки', 'we clean the cages'],
      ['w bloku jest pięć *klatek*', 'в доме пять подъездов', 'the block has five entrances'],
    ],
    [
      [
        'Mieszkam w trzeciej *klatce*, na drugim piętrze.',
        'Я живу в третьем подъезде, на третьем этаже.',
        'I live at the third entrance, on the second floor.',
      ],
      [
        'Na *klatce* schodowej znów pachnie czyimś obiadem.',
        'В подъезде опять пахнет чьим-то обедом.',
        'The stairwell smells of somebody’s dinner again.',
      ],
      [
        'Kanarek ma większą *klatkę* niż ja pokój.',
        'У канарейки клетка больше, чем у меня комната.',
        'The canary’s cage is bigger than my room.',
      ],
    ],
    [
      ['*klatka* schodowa', 'подъезд, лестничная клетка', 'a stairwell'],
      ['*klatka* piersiowa', 'грудная клетка', 'the chest'],
    ],
    [
      '«Клетка» на бумаге и ткани – kratka, а в организме – komórka.',
      'A square on paper is kratka; a cell in the body is komórka.',
    ]
  ),
  pojazd: page(
    [
      'Wszystko, czym się jeździ: auto, autobus, rower.',
      'Всё, на чём ездят: машина, автобус, велосипед.',
      'Anything you travel in or on: a car, a bus, a bike.',
    ],
    [
      ['*pojazd* elektryczny', 'электромобиль', 'an electric vehicle'],
      ['właściciel *pojazdu*', 'владелец транспортного средства', 'the owner of the vehicle'],
      ['ktoś siedzi w *pojeździe*', 'кто-то сидит в машине', 'somebody is sitting in the vehicle'],
      ['zakaz wjazdu dla *pojazdów*', 'въезд транспорту запрещён', 'no vehicles allowed'],
    ],
    [
      [
        'Dokumenty *pojazdu* proszę mieć przy sobie.',
        'Документы на машину держите при себе.',
        'Please keep the vehicle documents with you.',
      ],
      [
        'Straż miejska usuwa źle zaparkowane *pojazdy*.',
        'Городская стража эвакуирует неправильно припаркованные машины.',
        'The municipal wardens tow away badly parked vehicles.',
      ],
      [
        'Dzejson nazywa swój stary skuter *pojazdem* przyszłości.',
        'Джейсон называет свой старый скутер транспортом будущего.',
        'Dzejson calls his old scooter the vehicle of the future.',
      ],
    ],
    [
      ['*pojazd* uprzywilejowany', 'машина спецслужб с мигалкой', 'an emergency vehicle'],
      ['*pojazd* mechaniczny', 'механическое транспортное средство', 'a motor vehicle'],
    ]
  ),
  gracz: page(
    [
      'Ktoś, kto gra w grę albo sport.',
      'Тот, кто играет в игру или в спорте.',
      'Somebody who plays a game or a sport.',
    ],
    [
      [
        'ruch należy do *gracza* po lewej',
        'ходит игрок слева',
        'it’s the turn of the player on the left',
      ],
      [
        'oddaj kostkę *graczowi* obok',
        'отдай кубик игроку рядом',
        'pass the die to the next player',
      ],
      ['gra dla czterech *graczy*', 'игра на четверых', 'a game for four players'],
      ['być dobrym *graczem*', 'быть хорошим игроком', 'to be a good player'],
    ],
    [
      [
        'Gra jest dla dwóch do sześciu *graczy*, a kłóci się zwykle siedmiu.',
        'Игра рассчитана на компанию от двух до шести человек, а ссорятся обычно семеро.',
        'The game is for two to six players, and usually seven end up arguing.',
      ],
      [
        'Nowy *gracz* w drużynie strzelił już dwie bramki.',
        'Новый игрок в команде уже забил два гола.',
        'The new player on the team has already scored two goals.',
      ],
      [
        'Teodor jako *gracz* liczy każdy punkt, nawet cudzy.',
        'Теодор как игрок считает каждое очко, даже чужое.',
        'As a player, Teodor counts every point, even other people’s.',
      ],
    ],
    [
      ['*gracz* rezerwowy', 'запасной игрок', 'a substitute'],
      ['*gracz* komputerowy', 'геймер', 'a video gamer'],
    ]
  ),
  start: page(
    [
      'Chwila, w której coś rusza: bieg, samolot, projekt.',
      'Момент, когда что-то начинается или трогается с места.',
      'The moment something sets off: a race, a plane, a project.',
    ],
    [
      ['linia *startu*', 'линия старта', 'the starting line'],
      ['przed *startem* samolotu', 'перед взлётом самолёта', 'before take-off'],
      ['dobry *start* w życiu', 'хороший старт в жизни', 'a good start in life'],
      ['stracić czas na *starcie*', 'потерять время на старте', 'to lose time at the start'],
    ],
    [
      [
        'Na czas *startu* proszę zapiąć pasy.',
        'На время взлёта пристегните ремни.',
        'Please fasten your seat belts for take-off.',
      ],
      [
        '*Start* kursu w październiku, zapisy do końca września.',
        'Начало курса в октябре, запись до конца сентября.',
        'The course starts in October; sign up by the end of September.',
      ],
      [
        'Po mocnym *starcie* pan Rudek zwolnił i usiadł na ławce.',
        'После бодрого старта Рудек сбавил ход и сел на скамейку.',
        'After a strong start Rudek slowed down and sat on a bench.',
      ],
    ],
    [
      ['*start* i lądowanie', 'взлёт и посадка', 'take-off and landing'],
      ['na dobry *start*', 'для хорошего начала', 'to get off to a good start'],
    ]
  ),
  fizyczny: page(
    [
      'Związany z ciałem i mięśniami albo z fizyką.',
      'Связанный с телом и мышцами или с физикой.',
      'To do with the body and muscles, or with physics.',
    ],
    [
      ['praca *fizyczna*', 'физический труд', 'manual work'],
      ['kondycja *fizyczna*', 'физическая форма', 'physical fitness'],
      ['ćwiczenia *fizyczne*', 'физические упражнения', 'physical exercise'],
      ['lekcja wychowania *fizycznego*', 'урок физкультуры', 'a PE lesson'],
    ],
    [
      [
        'Lekarz radzi mi więcej aktywności *fizycznej*.',
        'Врач советует мне больше двигаться.',
        'The doctor advises me to be more physically active.',
      ],
      [
        'Po całym dniu przy komputerze brakuje mi *fizycznego* zmęczenia.',
        'После целого дня за компьютером мне не хватает физической усталости.',
        'After a whole day at the computer I miss being physically tired.',
      ],
      [
        'Dzejson mówi, że strzyżenie to praca *fizyczna*, i pokazuje biceps.',
        'Джейсон говорит, что стрижка – это физический труд, и показывает бицепс.',
        'Dzejson says cutting hair is manual labour and shows off his biceps.',
      ],
    ],
    [
      ['wychowanie *fizyczne*', 'физкультура', 'physical education'],
      ['osoba *fizyczna*', 'физическое лицо', 'a natural person, a private individual'],
    ],
    [
      '«Физкультура» – WF, по первым буквам: wychowanie fizyczne.',
      'PE is usually just WF, from wychowanie fizyczne.',
    ]
  ),
  przerażać: page(
    [
      'Sprawiać, że ktoś bardzo się boi.',
      'Вызывать у кого-то сильный страх.',
      'To make somebody very frightened.',
    ],
    [
      ['to mnie *przeraża*', 'меня это ужасает', 'it terrifies me'],
      ['*przerażają* mnie te ceny', 'меня пугают эти цены', 'these prices appal me'],
      [
        'nie chciałam cię *przerazić*',
        'я не хотела тебя напугать',
        'I didn’t mean to frighten you',
      ],
      ['ta myśl go *przeraziła*', 'эта мысль привела его в ужас', 'the thought horrified him'],
    ],
    [
      [
        'Trochę *przeraża* mnie ilość papierów do wypełnienia.',
        'Меня немного пугает, сколько бумаг надо заполнить.',
        'The amount of paperwork to fill in slightly terrifies me.',
      ],
      [
        'Nie *przerażaj* dziecka opowieściami przed snem.',
        'Не пугай ребёнка страшными рассказами перед сном.',
        'Don’t scare the child with stories at bedtime.',
      ],
      [
        'Profesora *przeraziła* w formularzu rubryka „proszę odpowiedzieć krótko”.',
        'Профессора привела в ужас графа анкеты «ответьте кратко».',
        'The professor was horrified by a box on the form that said “please answer briefly”.',
      ],
    ],
    [
      ['*przeraża* mnie sama myśl', 'меня пугает сама мысль', 'the very thought terrifies me'],
      [
        '*przerazić* się na widok rachunku',
        'ужаснуться при виде счёта',
        'to be horrified at the sight of the bill',
      ],
    ]
  ),
  uśmiech: page(
    [
      'Kąciki ust idą do góry, bo komuś jest miło.',
      'Уголки губ поднимаются, когда человеку приятно.',
      'The corners of your mouth go up because you are pleased.',
    ],
    [
      ['szeroki *uśmiech*', 'широкая улыбка', 'a broad smile'],
      ['bez *uśmiechu*', 'без улыбки', 'without a smile'],
      ['przywitać *uśmiechem*', 'встретить улыбкой', 'to greet with a smile'],
      ['pełno *uśmiechów* na zdjęciu', 'на фото сплошные улыбки', 'a photo full of smiles'],
    ],
    [
      [
        'Masz ładny *uśmiech*, powinieneś częściej go pokazywać.',
        'У тебя красивая улыбка, почаще бы её показывать.',
        'You’ve a lovely smile, you should show it more often.',
      ],
      [
        'Fotograf poprosił o *uśmiech*, a pan Rudek pokazał jeden ząb.',
        'Фотограф попросил улыбнуться, и Рудек показал один зуб.',
        'The photographer asked for a smile, and Rudek showed one tooth.',
      ],
      [
        'Oddała mi książkę z *uśmiechem* i z plamą po kawie.',
        'Она вернула мне книгу с улыбкой и с кофейным пятном.',
        'She gave me my book back with a smile and a coffee stain.',
      ],
    ],
    [
      ['z *uśmiechem* na twarzy', 'с улыбкой на лице', 'with a smile on your face'],
      ['odwzajemnić *uśmiech*', 'улыбнуться в ответ', 'to smile back'],
    ]
  ),
  fundusz: page(
    [
      'Pieniądze zbierane na jakiś cel albo instytucja, która je dzieli.',
      'Деньги, отложенные на какую-то цель, или организация, что их распределяет.',
      'Money set aside for a purpose, or a body that shares it out.',
    ],
    [
      ['*fundusz* remontowy', 'ремонтный фонд', 'a repair fund'],
      ['pieniądze z *funduszu*', 'деньги из фонда', 'money from the fund'],
      [
        'wpłacać co miesiąc na *fundusz*',
        'каждый месяц вносить в фонд',
        'to pay into the fund monthly',
      ],
      ['brak *funduszy*', 'нехватка средств', 'lack of funds'],
      ['kto zarządza *funduszem*?', 'кто управляет фондом?', 'who manages the fund?'],
    ],
    [
      [
        'Spółdzielnia podniosła opłatę na *fundusz* remontowy.',
        'Кооператив поднял взнос в ремонтный фонд.',
        'The housing association has raised the repair fund charge.',
      ],
      [
        'Most zbudowano z *funduszy* europejskich.',
        'Мост построили на средства европейских фондов.',
        'The bridge was built with European funds.',
      ],
      [
        'Z braku *funduszy* Szarlotka sama robi marcepan.',
        'Из-за нехватки средств Шарлотка делает марципан сама.',
        'For lack of funds Szarlotka makes her own marzipan.',
      ],
    ],
    [
      ['*fundusz* emerytalny', 'пенсионный фонд', 'a pension fund'],
      [
        'Narodowy *Fundusz* Zdrowia',
        'Национальный фонд здоровья (NFZ)',
        'the National Health Fund',
      ],
    ]
  ),
  fabryka: page(
    [
      'Duży budynek z maszynami, gdzie coś się produkuje.',
      'Большое здание с машинами, где что-то производят.',
      'A large building full of machines where things are made.',
    ],
    [
      ['pracować w *fabryce*', 'работать на заводе', 'to work at a factory'],
      ['brama *fabryki*', 'проходная завода', 'the factory gate'],
      ['zamknęli *fabrykę*', 'фабрику закрыли', 'they’ve closed the factory'],
      [
        'przed *fabryką* stoi kiosk',
        'перед заводом стоит киоск',
        'there’s a kiosk outside the factory',
      ],
      ['w okolicy są dwie *fabryki*', 'в округе два завода', 'there are two factories in the area'],
    ],
    [
      [
        'Mój tata przez trzydzieści lat pracował w *fabryce* mebli.',
        'Мой папа тридцать лет проработал на мебельной фабрике.',
        'My dad worked at a furniture factory for thirty years.',
      ],
      [
        'Zwiedzaliśmy *fabrykę* cukierków i nikt nie chciał wyjść.',
        'Мы были на экскурсии на конфетной фабрике, и никто не хотел уходить.',
        'We toured a sweet factory and nobody wanted to leave.',
      ],
      [
        'Autobus pod samą *fabrykę* jeździ co godzinę.',
        'Автобус до самого завода ходит раз в час.',
        'A bus runs right to the factory once an hour.',
      ],
    ],
    [
      ['*fabryka* samochodów', 'автомобильный завод', 'a car factory'],
      ['prosto z *fabryki*', 'прямо с завода', 'straight from the factory'],
    ],
    [
      '«Завод» – fabryka или zakład. А zawód по-польски – профессия или разочарование.',
      'A works is fabryka or zakład; zawód means a profession or a disappointment.',
    ]
  ),
  głośno: page(
    [
      'Tak, że dobrze słychać, nawet za bardzo.',
      'Так, что хорошо слышно, а порой даже слишком.',
      'So that it can be heard well, sometimes too well.',
    ],
    [
      ['mówić *głośno*', 'говорить громко', 'to speak loudly'],
      ['czytać *głośno*', 'читать вслух', 'to read aloud'],
      ['*głośno* się śmiać', 'громко смеяться', 'to laugh out loud'],
      ['nie tak *głośno*!', 'не так громко!', 'not so loud!'],
      ['*głośno* myśleć', 'думать вслух', 'to think out loud'],
    ],
    [
      [
        'Proszę nie rozmawiać tak *głośno*, tu jest czytelnia.',
        'Не разговаривайте так громко, здесь читальный зал.',
        'Please don’t talk so loudly, this is a reading room.',
      ],
      [
        'Telewizor gra tak *głośno*, że znam już cały serial przez ścianę.',
        'Телевизор орёт так, что я уже знаю весь сериал через стену.',
        'The TV is so loud that I know the whole series through the wall.',
      ],
      [
        'Bociana ćwiczy *głośno*, a ja udaję, że to radio.',
        'Бочана репетирует во весь голос, а я делаю вид, что это радио.',
        'Bociana practises loudly, and I pretend it’s the radio.',
      ],
    ],
    [
      ['*głośno* i wyraźnie', 'громко и отчётливо', 'loud and clear'],
      ['powiedzieć coś *głośno*', 'сказать что-то вслух', 'to say something out loud'],
    ],
    ['«Вслух» – это тоже głośno или na głos: czytać na głos.', '“Aloud” is głośno or na głos.']
  ),
  księżniczka: page(
    [
      'Córka króla albo królowej. Też o kimś, kto każe się obsługiwać.',
      'Дочь короля или королевы. Так зовут и того, кто ждёт, что всё сделают за него.',
      'A king’s or queen’s daughter. Also somebody who expects to be waited on.',
    ],
    [
      ['zła *księżniczka*', 'злая принцесса', 'a wicked princess'],
      ['bal *księżniczek*', 'бал принцесс', 'a ball of princesses'],
      ['przebrać się za *księżniczkę*', 'нарядиться принцессой', 'to dress up as a princess'],
      ['bajka o *księżniczce*', 'сказка о принцессе', 'a tale about a princess'],
    ],
    [
      [
        'W przedszkolu było dziewięć *księżniczek* i jeden dinozaur.',
        'В детском саду было девять принцесс и один динозавр.',
        'At the nursery there were nine princesses and one dinosaur.',
      ],
      [
        'Na koniec bajki rycerz żeni się z *księżniczką*.',
        'В конце сказки рыцарь женится на принцессе.',
        'At the end of the tale the knight marries the princess.',
      ],
      [
        'Nie jestem *księżniczką*, sama wniosę tę szafę.',
        'Я не принцесса, этот шкаф занесу сама.',
        'I’m no princess, I’ll carry this wardrobe in myself.',
      ],
    ],
    [
      ['zaczarowana *księżniczka*', 'заколдованная принцесса', 'an enchanted princess'],
      ['czuć się jak *księżniczka*', 'чувствовать себя принцессой', 'to feel like a princess'],
    ]
  ),
  całkowity: page(
    [
      'Taki w stu procentach, bez żadnego „ale” i bez reszty.',
      'Стопроцентный, без остатка и без оговорок.',
      'A hundred per cent, with nothing left over.',
    ],
    [
      ['*całkowita* cisza', 'полная тишина', 'complete silence'],
      ['*całkowity* koszt', 'общая стоимость', 'the total cost'],
      ['*całkowite* zaćmienie', 'полное затмение', 'a total eclipse'],
      ['mam *całkowitą* pewność', 'я абсолютно уверен', 'I’m absolutely sure'],
    ],
    [
      [
        'Proszę podać *całkowitą* kwotę razem z opłatami.',
        'Назовите, пожалуйста, полную сумму вместе со сборами.',
        'Please give the total amount including fees.',
      ],
      [
        'Żaden krem nie daje *całkowitej* ochrony przed słońcem.',
        'Ни один крем не даёт полной защиты от солнца.',
        'No cream gives complete protection from the sun.',
      ],
      [
        'Teodor ma *całkowite* zaufanie do list i żadnego do pamięci.',
        'Теодор полностью доверяет спискам и совсем не доверяет памяти.',
        'Teodor has complete faith in lists and none in memory.',
      ],
    ],
    [
      ['*całkowity* zakaz', 'полный запрет', 'a total ban'],
      ['mieć *całkowitą* rację', 'быть абсолютно правым', 'to be absolutely right'],
    ]
  ),
  przebywać: page(
    [
      'Być gdzieś przez jakiś czas. To słowo z urzędów i wiadomości.',
      'Быть где-то какое-то время. Слово из учреждений и новостей.',
      'To be somewhere for a while. A word from offices and the news.',
    ],
    [
      ['*przebywam* za granicą', 'я нахожусь за границей', 'I’m abroad'],
      [
        'gdzie pani obecnie *przebywa*?',
        'где вы сейчас проживаете?',
        'where are you currently staying?',
      ],
      [
        '*przebywali* razem w pokoju',
        'они находились вместе в комнате',
        'they were in the room together',
      ],
      ['lubię *przebywać* w lesie', 'я люблю бывать в лесу', 'I like spending time in the forest'],
    ],
    [
      [
        'Szefowa *przebywa* na urlopie do piętnastego.',
        'Начальница в отпуске до пятнадцатого.',
        'The boss is on leave until the fifteenth.',
      ],
      [
        'Osoby nieupoważnione nie mogą *przebywać* na terenie budowy.',
        'Посторонним запрещено находиться на стройке.',
        'Unauthorised persons may not be on the building site.',
      ],
      [
        'Dzieci za długo *przebywały* same w kuchni i mąka jest teraz wszędzie.',
        'Дети слишком долго были на кухне одни, и мука теперь повсюду.',
        'The children were alone in the kitchen too long, and there’s flour everywhere.',
      ],
    ],
    [
      ['*przebywać* na zwolnieniu', 'быть на больничном', 'to be on sick leave'],
      ['*przebywać* w szpitalu', 'находиться в больнице', 'to be in hospital'],
    ],
    [
      'Это официальное слово. В разговоре скажи просто jestem: jestem u rodziców.',
      'It is formal. In chat just say jestem.',
    ]
  ),
  dziwnie: page(
    [
      'Inaczej niż zwykle, tak że to zaskakuje.',
      'Не так, как обычно, так что это удивляет.',
      'Not as usual, in a way that surprises you.',
    ],
    [
      ['*dziwnie* się czuję', 'я странно себя чувствую', 'I feel strange'],
      ['patrzeć *dziwnie*', 'странно смотреть', 'to give a funny look'],
      ['*dziwnie* to brzmi', 'это странно звучит', 'that sounds odd'],
      ['*dziwnie* znajomy głos', 'странно знакомый голос', 'a strangely familiar voice'],
    ],
    [
      [
        'Dlaczego tak *dziwnie* na mnie patrzysz? Mam coś na nosie?',
        'Почему ты так странно на меня смотришь? У меня что-то на носу?',
        'Why are you looking at me like that? Have I got something on my nose?',
      ],
      [
        'Po przeprowadzce *dziwnie* się śpi w nowym pokoju.',
        'После переезда как-то странно спится в новой комнате.',
        'After a move you sleep strangely in a new room.',
      ],
      [
        'Pan Rudek był dziś *dziwnie* miły, więc wszyscy się martwią.',
        'Рудек сегодня был на удивление мил, так что все волнуются.',
        'Rudek was strangely nice today, so everybody’s worried.',
      ],
    ],
    [
      ['*dziwnie* pachnieć', 'странно пахнуть', 'to smell funny'],
      ['*dziwnie* podobny', 'удивительно похожий', 'strangely similar'],
    ]
  ),
  przejrzeć: page(
    [
      'Popatrzeć po kolei, ale niezbyt długo, żeby coś sprawdzić.',
      'Пробежаться глазами по всему, чтобы что-то проверить.',
      'To go through something quickly to check it.',
    ],
    [
      ['*przejrzyj* umowę', 'просмотри договор', 'look through the contract'],
      ['*przejrzę* to wieczorem', 'я посмотрю это вечером', 'I’ll look it over tonight'],
      [
        '*przeglądałam* stare zdjęcia',
        'я перебирала старые фото',
        'I was looking through old photos',
      ],
      ['*przeglądam* się w lustrze', 'я смотрюсь в зеркало', 'I’m looking at myself in the mirror'],
    ],
    [
      [
        'Czy mógłby pan *przejrzeć* mój wniosek przed złożeniem?',
        'Не могли бы вы просмотреть моё заявление перед подачей?',
        'Could you look over my application before I hand it in?',
      ],
      [
        'W poczekalni *przeglądaliśmy* gazety sprzed dwóch lat.',
        'В приёмной мы листали газеты двухлетней давности.',
        'In the waiting room we leafed through two-year-old newspapers.',
      ],
      [
        '*Przejrzała* szafę i stwierdziła, że nie ma w co się ubrać.',
        'Она пересмотрела весь шкаф и заключила, что надеть нечего.',
        'She went through her wardrobe and concluded she had nothing to wear.',
      ],
    ],
    [
      ['*przeglądać* internet', 'сидеть в интернете, листать', 'to browse the internet'],
      ['*przejrzeć* na oczy', 'прозреть', 'to see the light'],
    ],
    [
      'Przeglądać się – не «просматривать», а «смотреться»: przeglądam się w lustrze.',
      'Przeglądać się means to look at yourself: przeglądam się w lustrze.',
    ]
  ),
  scenariusz: page(
    [
      'Tekst, według którego kręci się film. Też plan, jak coś może się potoczyć.',
      'Текст, по которому снимают фильм. А ещё вариант того, как всё может пойти.',
      'The text a film is shot from. Also a way things might turn out.',
    ],
    [
      ['napisać *scenariusz*', 'написать сценарий', 'to write a script'],
      ['autor *scenariusza*', 'автор сценария', 'the scriptwriter'],
      ['czarny *scenariusz*', 'худший вариант', 'the worst-case scenario'],
      ['pracować nad *scenariuszem*', 'работать над сценарием', 'to work on a script'],
      ['mamy dwa *scenariusze*', 'у нас два варианта развития событий', 'we have two scenarios'],
    ],
    [
      [
        'Film ma świetnych aktorów i bardzo słaby *scenariusz*.',
        'В фильме отличные актёры и очень слабый сценарий.',
        'The film has great actors and a very weak script.',
      ],
      [
        'Teodor ma plan na każdy *scenariusz*, nawet na deszcz meteorytów.',
        'У Теодора есть план на любой сценарий, даже на метеоритный дождь.',
        'Teodor has a plan for every scenario, even a meteor shower.',
      ],
      [
        'Aktorka dostała *scenariusz* wczoraj i uczy się go w tramwaju.',
        'Актриса получила сценарий вчера и учит его в трамвае.',
        'The actress got the script yesterday and is learning it on the tram.',
      ],
    ],
    [
      ['*scenariusz* filmu', 'сценарий фильма', 'a film script'],
      ['według *scenariusza*', 'по сценарию', 'according to the script'],
    ]
  ),
  wojenny: page(
    [
      'Związany z wojną, o wojnie albo z jej czasów.',
      'Связанный с войной, о войне или того времени.',
      'To do with war, about war or from wartime.',
    ],
    [
      ['film *wojenny*', 'военный фильм', 'a war film'],
      ['lata *wojenne*', 'военные годы', 'the war years'],
      ['z czasów *wojennych*', 'с военных времён', 'from wartime'],
      [
        'powieść o *wojennej* przeszłości',
        'роман о военном прошлом',
        'a novel about a wartime past',
      ],
    ],
    [
      [
        'W muzeum jest wystawa listów z okresu *wojennego*.',
        'В музее выставка писем военного времени.',
        'The museum has an exhibition of wartime letters.',
      ],
      [
        'Babcia rzadko opowiada o swoim *wojennym* dzieciństwie.',
        'Бабушка редко рассказывает о своём военном детстве.',
        'Granny rarely talks about her wartime childhood.',
      ],
      [
        'Ten most odbudowano po zniszczeniach *wojennych*.',
        'Этот мост восстановили после военных разрушений.',
        'This bridge was rebuilt after war damage.',
      ],
    ],
    [
      ['stan *wojenny*', 'военное положение', 'martial law'],
      ['działania *wojenne*', 'военные действия', 'hostilities'],
    ],
    [
      '«Военный» человек – wojskowy или żołnierz. Wojenny – только о войне.',
      'A military person is wojskowy; wojenny is about war.',
    ]
  ),
  nocny: page(
    [
      'Taki, który jest albo działa w nocy.',
      'Такой, что бывает или работает ночью.',
      'Happening or working at night.',
    ],
    [
      ['*nocny* autobus', 'ночной автобус', 'a night bus'],
      ['koszula *nocna*', 'ночная рубашка', 'a nightdress'],
      ['pracuję na *nocnej* zmianie', 'я работаю в ночную смену', 'I work the night shift'],
      ['głośne *nocne* rozmowy', 'громкие ночные разговоры', 'loud late-night talk'],
    ],
    [
      [
        'Po *nocnej* zmianie śpię do południa.',
        'После ночной смены я сплю до полудня.',
        'After a night shift I sleep till noon.',
      ],
      [
        'Czy w okolicy jest *nocna* apteka?',
        'Поблизости есть ночная аптека?',
        'Is there an all-night chemist nearby?',
      ],
      [
        'Pan Rudek nie znosi *nocnych* koncertów, dziennych zresztą też.',
        'Рудек не выносит ночных концертов, да и дневных тоже.',
        'Rudek can’t stand night-time concerts, or daytime ones.',
      ],
    ],
    [
      ['*nocny* marek', '«сова», полуночник', 'a night owl'],
      ['szafka *nocna*', 'прикроватная тумбочка', 'a bedside table'],
    ]
  ),
  więzień: page(
    ['Ktoś, kto siedzi w więzieniu.', 'Тот, кто сидит в тюрьме.', 'Somebody who is in prison.'],
    [
      ['list od *więźnia*', 'письмо от заключённого', 'a letter from a prisoner'],
      [
        '*więźniowie* pracują w kuchni',
        'заключённые работают на кухне',
        'the prisoners work in the kitchen',
      ],
      ['cele dla *więźniów*', 'камеры для заключённых', 'cells for prisoners'],
      ['rozmowa z *więźniem*', 'разговор с заключённым', 'a talk with a prisoner'],
    ],
    [
      [
        'W tej powieści *więzień* przez lata kopie tunel łyżką.',
        'В этом романе узник годами роет туннель ложкой.',
        'In this novel a prisoner spends years digging a tunnel with a spoon.',
      ],
      [
        '*Więźniowie* mogą się uczyć i zdobyć zawód.',
        'Заключённые могут учиться и получить профессию.',
        'Prisoners can study and learn a trade.',
      ],
      [
        'Przewodnik pokazał nam w zamku celę ostatniego *więźnia*.',
        'Гид показал нам в замке камеру последнего узника.',
        'The guide showed us the last prisoner’s cell in the castle.',
      ],
    ],
    [
      ['*więzień* polityczny', 'политзаключённый', 'a political prisoner'],
      ['*więzień* własnych nawyków', 'узник собственных привычек', 'a prisoner of your own habits'],
    ],
    [
      'Więzień – человек, więzienie – тюрьма. И две формы основы: więzień, но więźnia, więźniowie.',
      'Więzień is the person, więzienie the prison. The stem changes: więzień, but więźnia, więźniowie.',
    ]
  ),
  uwolnić: page(
    [
      'Sprawić, że ktoś albo coś znów jest wolne.',
      'Сделать так, чтобы кто-то снова стал свободен.',
      'To make somebody or something free again.',
    ],
    [
      ['*uwolnij* psa ze smyczy', 'спусти собаку с поводка', 'let the dog off the lead'],
      [
        'policja *uwolniła* zakładników',
        'полиция освободила заложников',
        'the police freed the hostages',
      ],
      [
        'to mnie *uwolni* od zmywania',
        'это избавит меня от мытья посуды',
        'that will free me from washing up',
      ],
      [
        'chcą *uwolnić* miasto od korków',
        'город хотят избавить от пробок',
        'they want to rid the city of traffic jams',
      ],
    ],
    [
      [
        'Jak *uwolnić* suwak, który się zaciął?',
        'Как освободить заевшую молнию?',
        'How do you free a stuck zip?',
      ],
      [
        'Zmywarka *uwolniła* nas od codziennych kłótni.',
        'Посудомойка избавила нас от ежедневных ссор.',
        'The dishwasher freed us from daily arguments.',
      ],
      [
        'Sąd uznał, że jest niewinny, i kazał go natychmiast *uwolnić*.',
        'Суд признал его невиновным и велел немедленно освободить.',
        'The court found him not guilty and ordered his immediate release.',
      ],
    ],
    [
      ['*uwolnić* się od stresu', 'избавиться от стресса', 'to free yourself from stress'],
      ['*uwolnić* z pułapki', 'освободить из ловушки', 'to free from a trap'],
    ]
  ),
  adwokat: page(
    [
      'Prawnik, który radzi ludziom i broni ich w sądzie.',
      'Юрист, который консультирует людей и защищает их в суде.',
      'A lawyer who advises people and defends them in court.',
    ],
    [
      ['list od *adwokata*', 'письмо от адвоката', 'a letter from a lawyer'],
      ['porozmawiać z *adwokatem*', 'поговорить с адвокатом', 'to talk to a lawyer'],
      ['pieniądze dla *adwokatów*', 'деньги адвокатам', 'money for the lawyers'],
      ['*adwokaci* obu stron', 'адвокаты обеих сторон', 'the lawyers for both sides'],
    ],
    [
      [
        'Przed podpisaniem tej umowy zapytaj *adwokata*.',
        'Перед тем как подписать этот договор, спроси адвоката.',
        'Ask a lawyer before signing that contract.',
      ],
      [
        'Mój *adwokat* mówi powoli, bo bierze pieniądze za godzinę.',
        'Мой адвокат говорит медленно: у него почасовая оплата.',
        'My lawyer speaks slowly because he charges by the hour.',
      ],
      [
        'W serialu *adwokat* zawsze znajduje dowód w ostatniej minucie.',
        'В сериале адвокат всегда находит доказательство в последнюю минуту.',
        'In the series the lawyer always finds the evidence at the last minute.',
      ],
    ],
    [
      ['porada u *adwokata*', 'консультация у адвоката', 'a consultation with a lawyer'],
      ['*adwokat* diabła', 'адвокат дьявола', 'the devil’s advocate'],
    ]
  ),
  plac: page(
    [
      'Duże puste miejsce w mieście. Plac zabaw to miejsce dla dzieci.',
      'Большое открытое место в городе. Plac zabaw – детская площадка.',
      'A large open space in town. A plac zabaw is a playground.',
    ],
    [
      ['spotkajmy się na *placu*', 'встретимся на площади', 'let’s meet in the square'],
      ['na środku *placu*', 'посреди площади', 'in the middle of the square'],
      ['za *placem* jest poczta', 'за площадью почта', 'the post office is beyond the square'],
      ['przejść przez *plac*', 'пройти через площадь', 'to cross the square'],
      ['w mieście są dwa *place*', 'в городе две площади', 'there are two squares in town'],
    ],
    [
      [
        'W soboty na *placu* jest targ z warzywami i serami.',
        'По субботам на площади рынок с овощами и сырами.',
        'On Saturdays there’s a market in the square with vegetables and cheese.',
      ],
      [
        'Dzieci są na *placu* zabaw z dziadkiem.',
        'Дети на детской площадке с дедушкой.',
        'The children are at the playground with their grandad.',
      ],
      [
        'Tramwaj objeżdża *plac* dookoła, więc widać go dwa razy.',
        'Трамвай объезжает площадь кругом, так что её видно дважды.',
        'The tram goes all round the square, so you see it twice.',
      ],
    ],
    [
      ['*plac* zabaw', 'детская площадка', 'a playground'],
      ['*plac* budowy', 'стройплощадка', 'a building site'],
    ],
    [
      '«Площадь квартиры» – powierzchnia или metraż, не plac.',
      'A flat’s floor area is powierzchnia or metraż, never plac.',
    ]
  ),
  biegać: page(
    [
      'Poruszać się szybko na nogach, wiele razy albo dla sportu.',
      'Быстро передвигаться на ногах, много раз или ради спорта.',
      'To move fast on foot, repeatedly or as a sport.',
    ],
    [
      ['*biegam* po parku', 'я бегаю по парку', 'I jog in the park'],
      ['czy ty *biegasz*?', 'ты бегаешь?', 'do you go running?'],
      [
        'dzieci *biegają* po korytarzu',
        'дети бегают по коридору',
        'the children are running about the corridor',
      ],
      ['*biegaliśmy* po sklepach', 'мы носились по магазинам', 'we rushed round the shops'],
      ['nie *biegaj* z nożyczkami', 'не бегай с ножницами', 'don’t run with scissors'],
    ],
    [
      [
        'Zaczęłam *biegać* dwa miesiące temu i nie mam już zadyszki na schodach.',
        'Я начала бегать два месяца назад и уже не задыхаюсь на лестнице.',
        'I started running two months ago and stairs no longer finish me off.',
      ],
      [
        'Cały tydzień *biegałem* po urzędach z jednym formularzem.',
        'Всю неделю я бегал по учреждениям с одним бланком.',
        'I spent the whole week running from office to office with one form.',
      ],
      [
        'Pies *biega* w kółko, bo stracił z oczu własny ogon.',
        'Пёс бегает кругами: потерял из виду собственный хвост.',
        'The dog is running in circles because it has lost sight of its own tail.',
      ],
    ],
    [
      ['*biegać* po zakupy', 'бегать за покупками', 'to pop out for shopping'],
      ['*biegać* za kimś', 'бегать за кем-то', 'to chase after somebody'],
    ],
    [
      'Biegać – много раз, туда-сюда; biec – сейчас и в одну сторону: biegnę na tramwaj.',
      'Biegać is running about or as a habit; biec is running one way now.',
    ]
  ),
  burmistrz: page(
    [
      'Człowiek wybrany, żeby kierować miastem.',
      'Человек, которого выбрали управлять городом.',
      'The person elected to run a town.',
    ],
    [
      ['wybory na *burmistrza*', 'выборы мэра', 'the mayoral election'],
      ['list do *burmistrza*', 'письмо мэру', 'a letter to the mayor'],
      ['nasz nowy *burmistrz*', 'наш новый мэр', 'our new mayor'],
      ['spotkanie z *burmistrzem*', 'встреча с мэром', 'a meeting with the mayor'],
      ['zjazd *burmistrzów*', 'съезд мэров', 'a conference of mayors'],
    ],
    [
      [
        'Mieszkańcy napisali do *burmistrza* w sprawie dziury w jezdni.',
        'Жители написали мэру по поводу ямы на дороге.',
        'The residents wrote to the mayor about the hole in the road.',
      ],
      [
        'Nowy *burmistrz* jeździ do ratusza rowerem.',
        'Новый мэр ездит в ратушу на велосипеде.',
        'The new mayor cycles to the town hall.',
      ],
      [
        'Karolina pytała *burmistrza* o basen, a on mówił o pogodzie.',
        'Каролина спрашивала мэра про бассейн, а он говорил о погоде.',
        'Karolina asked the mayor about the swimming pool, and he talked about the weather.',
      ],
    ],
    [
      ['zastępca *burmistrza*', 'заместитель мэра', 'the deputy mayor'],
      ['urząd *burmistrza*', 'администрация мэра', 'the mayor’s office'],
    ],
    [
      'В больших городах мэр называется prezydent miasta, а не burmistrz.',
      'Big cities have a prezydent miasta rather than a burmistrz.',
    ]
  ),
  gotować: page(
    [
      'Robić jedzenie, zwłaszcza w garnku z gorącą wodą.',
      'Делать еду, особенно в кастрюле с кипятком.',
      'To make food, especially in a pot of hot water.',
    ],
    [
      ['*gotuję* obiad', 'я готовлю обед', 'I’m cooking lunch'],
      ['*ugotuj* ziemniaki', 'свари картошку', 'boil the potatoes'],
      ['kto dziś *gotuje*?', 'кто сегодня готовит?', 'who’s cooking today?'],
      ['*ugotowała* rosół', 'она сварила бульон', 'she made chicken broth'],
      ['woda się *gotuje*', 'вода кипит', 'the water is boiling'],
    ],
    [
      [
        'Jajka na miękko *gotujemy* około czterech minut.',
        'Яйца всмятку варим около четырёх минут.',
        'We boil soft eggs for about four minutes.',
      ],
      [
        'Jeśli ty *ugotujesz*, ja pozmywam.',
        'Если ты приготовишь, я помою посуду.',
        'If you cook, I’ll wash up.',
      ],
      [
        'Profesor *gotował* jajko z zegarkiem w ręku i wrzucił do wody zegarek.',
        'Профессор варил яйцо с часами в руке и бросил в воду часы.',
        'The professor was boiling an egg with his watch in his hand and dropped the watch in.',
      ],
    ],
    [
      ['*gotować* na parze', 'готовить на пару', 'to steam'],
      ['umieć *gotować*', 'уметь готовить', 'to be able to cook'],
    ],
    [
      '«Готовиться» к экзамену – przygotowywać się, а не gotować się. Gotować się – кипеть.',
      'To prepare for an exam is przygotowywać się; gotować się means to boil.',
    ]
  ),
  konsekwencja: page(
    [
      'To, co z czegoś wynika. Też trzymanie się raz podjętej decyzji.',
      'То, что из чего-то вытекает. А ещё упорство в своём решении.',
      'What follows from something. Also sticking to what you decided.',
    ],
    [
      ['ponieść *konsekwencje*', 'понести последствия', 'to face the consequences'],
      [
        'brak *konsekwencji*',
        'непоследовательность или отсутствие последствий',
        'lack of consistency',
      ],
      ['z żelazną *konsekwencją*', 'с железной последовательностью', 'with iron consistency'],
      [
        'nie myślał o *konsekwencjach*',
        'он не думал о последствиях',
        'he didn’t think about the consequences',
      ],
    ],
    [
      [
        'Każda decyzja ma swoje *konsekwencje*.',
        'У каждого решения есть свои последствия.',
        'Every decision has its consequences.',
      ],
      [
        'W wychowaniu psa najważniejsza jest *konsekwencja*.',
        'В воспитании собаки главное – последовательность.',
        'The key to training a dog is consistency.',
      ],
      [
        'Szarlotka z żelazną *konsekwencją* dodaje cynamon nawet do zupy.',
        'Шарлотка с железной последовательностью кладёт корицу даже в суп.',
        'Szarlotka adds cinnamon with iron consistency, even to soup.',
      ],
    ],
    [
      ['w *konsekwencji*', 'в результате', 'as a result'],
      ['poważne *konsekwencje*', 'серьёзные последствия', 'serious consequences'],
    ]
  ),
  darmowy: page(
    [
      'Taki, za który nic się nie płaci.',
      'Такой, за который не нужно платить.',
      'Costing nothing.',
    ],
    [
      ['*darmowa* dostawa', 'бесплатная доставка', 'free delivery'],
      ['*darmowe* badania', 'бесплатные обследования', 'free check-ups'],
      ['bez *darmowego* parkingu', 'без бесплатной парковки', 'without free parking'],
      [
        'aplikacja z *darmowym* okresem próbnym',
        'приложение с бесплатным пробным периодом',
        'an app with a free trial',
      ],
    ],
    [
      [
        'W kawiarni jest *darmowy* internet, hasło leży przy kasie.',
        'В кафе бесплатный интернет, пароль лежит у кассы.',
        'The café has free internet, the password is by the till.',
      ],
      [
        '*Darmowa* dostawa od stu złotych, więc dokupiłem skarpetki.',
        'Доставка бесплатна от ста злотых, так что я докупил носки.',
        'Delivery is free over a hundred zlotys, so I added some socks.',
      ],
      [
        'Czy te lekcje są naprawdę *darmowe*?',
        'Эти уроки правда бесплатные?',
        'Are these lessons really free?',
      ],
    ],
    [
      ['*darmowy* bilet', 'бесплатный билет', 'a free ticket'],
      ['*darmowa* wersja', 'бесплатная версия', 'the free version'],
    ],
    [
      '«Даром» – za darmo, а wolny – «свободный»: wolne miejsce. Но надпись wstęp wolny – это «вход бесплатный».',
      'Free of charge is darmowy or za darmo; wolny is “vacant”: wolne miejsce. But the sign wstęp wolny means free entry.',
    ]
  ),
  mur: page(
    [
      'Gruba ściana z cegły lub kamienia, zwykle na dworze.',
      'Толстая стена из кирпича или камня, обычно под открытым небом.',
      'A thick wall of brick or stone, usually outdoors.',
    ],
    [
      ['wysoki *mur*', 'высокая стена', 'a high wall'],
      ['za *murem*', 'за стеной', 'behind the wall'],
      ['dom bez *muru*', 'дом без ограды', 'a house without a wall round it'],
      ['spacer po *murach* zamku', 'прогулка по стенам замка', 'a walk along the castle walls'],
      ['stanąć pod *murem*', 'встать у стены', 'to stand by the wall'],
    ],
    [
      [
        'Stare *mury* miasta widać już z dworca.',
        'Старые городские стены видно уже с вокзала.',
        'You can see the old city walls from the station.',
      ],
      [
        'Kot siedzi na *murze* i ocenia przechodniów.',
        'Кот сидит на стене и оценивает прохожих.',
        'The cat sits on the wall judging passers-by.',
      ],
      [
        'Na *murze* obok szkoły ktoś namalował ogromnego bociana.',
        'На стене возле школы кто-то нарисовал огромного аиста.',
        'Somebody has painted a huge stork on the wall by the school.',
      ],
    ],
    [
      ['*mur* z cegły', 'кирпичная стена', 'a brick wall'],
      ['stać *murem* za kimś', 'стоять горой за кого-то', 'to stand solidly behind somebody'],
    ],
    [
      'Стена в комнате – ściana. Mur – каменная ограда или толстая стена снаружи.',
      'A wall in a room is ściana; mur is masonry outdoors.',
    ]
  ),
  sierpień: page(
    [
      'Ósmy miesiąc roku, środek lata.',
      'Восьмой месяц года, разгар лета.',
      'The eighth month, high summer.',
    ],
    [
      ['w *sierpniu*', 'в августе', 'in August'],
      ['koniec *sierpnia*', 'конец августа', 'the end of August'],
      ['przed *sierpniem*', 'до августа', 'before August'],
      ['*sierpień* był gorący', 'август был жарким', 'August was hot'],
    ],
    [
      [
        'Urlop mam od piętnastego *sierpnia*.',
        'Отпуск у меня с пятнадцатого августа.',
        'My leave starts on the fifteenth of August.',
      ],
      [
        'W *sierpniu* nad morzem trudno o wolny kawałek piasku.',
        'В августе на море трудно найти свободный клочок песка.',
        'In August it’s hard to find a free patch of sand at the seaside.',
      ],
      [
        'Pod koniec *sierpnia* wieczory robią się chłodniejsze.',
        'В конце августа вечера становятся прохладнее.',
        'Towards the end of August the evenings turn cooler.',
      ],
    ],
    [
      ['w połowie *sierpnia*', 'в середине августа', 'in mid-August'],
      ['pierwszy *sierpnia*', 'первое августа', 'the first of August'],
    ]
  ),
  liga: page(
    [
      'Grupa drużyn, które grają ze sobą o miejsca.',
      'Группа команд, которые играют друг с другом за места.',
      'A group of teams that play each other for places.',
    ],
    [
      ['pierwsza *liga*', 'первая лига', 'the first division'],
      ['mecz *ligi* siatkówki', 'матч волейбольной лиги', 'a volleyball league match'],
      ['grać w *lidze*', 'играть в лиге', 'to play in a league'],
      ['spaść z *ligi*', 'вылететь из лиги', 'to be relegated'],
      ['rządzić całą *ligą*', 'быть сильнейшими в лиге', 'to rule the league'],
    ],
    [
      [
        'W sobotę zaczyna się nowy sezon *ligi*.',
        'В субботу начинается новый сезон лиги.',
        'The new league season starts on Saturday.',
      ],
      [
        'Dzejson kibicuje drużynie z trzeciej *ligi* i mówi, że to z wyboru.',
        'Джейсон болеет за команду из третьей лиги и говорит, что это осознанный выбор.',
        'Dzejson supports a third-division team and says it’s by choice.',
      ],
      [
        'Nasze miasto ma wreszcie klub w pierwszej *lidze*.',
        'У нашего города наконец-то есть клуб в первой лиге.',
        'Our town finally has a club in the first division.',
      ],
    ],
    [
      ['*Liga* Mistrzów', 'Лига чемпионов', 'the Champions League'],
      ['to inna *liga*', 'это совсем другой уровень', 'that’s a different league'],
    ]
  ),
  niewielki: page(
    [
      'Raczej mały, ale mówi się to łagodniej.',
      'Скорее маленький, но сказано помягче.',
      'Rather small, said more gently.',
    ],
    [
      ['*niewielki* dom', 'небольшой дом', 'a smallish house'],
      ['*niewielka* różnica', 'небольшая разница', 'a slight difference'],
      ['za *niewielką* opłatą', 'за небольшую плату', 'for a small fee'],
      ['z *niewielkimi* zmianami', 'с небольшими изменениями', 'with minor changes'],
    ],
    [
      [
        'Mieszkamy w *niewielkim* mieście pod Krakowem.',
        'Мы живём в небольшом городе под Краковом.',
        'We live in a small town near Kraków.',
      ],
      [
        'Jest *niewielka* szansa, że zdążymy na ten pociąg.',
        'Есть небольшой шанс, что мы успеем на этот поезд.',
        'There’s a slim chance we’ll catch that train.',
      ],
      [
        'Szarlotka zapowiedziała *niewielki* podwieczorek i przyniosła trzy ciasta.',
        'Шарлотка объявила, что будет скромный полдник, и принесла три пирога.',
        'Szarlotka announced a small afternoon snack and brought three cakes.',
      ],
    ],
    [
      ['w *niewielkim* stopniu', 'в небольшой степени', 'to a small extent'],
      ['*niewielka* ilość', 'небольшое количество', 'a small amount'],
    ]
  ),
  przywrócić: page(
    [
      'Sprawić, że coś znów jest tak jak przedtem.',
      'Сделать так, чтобы стало как было.',
      'To make something the way it was before.',
    ],
    [
      ['*przywróć* ustawienia', 'восстанови настройки', 'restore the settings'],
      [
        '*przywrócili* połączenie autobusowe',
        'восстановили автобусный маршрут',
        'they’ve brought the bus service back',
      ],
      ['to *przywróci* mu siły', 'это вернёт ему силы', 'that will restore his strength'],
      ['*przywracać* porządek', 'наводить порядок заново', 'to restore order'],
    ],
    [
      [
        'Elektrycy *przywrócili* prąd po dwóch godzinach.',
        'Электрики вернули свет через два часа.',
        'The electricians restored the power after two hours.',
      ],
      [
        'Czy można *przywrócić* usunięte zdjęcia?',
        'Можно ли восстановить удалённые фото?',
        'Can deleted photos be recovered?',
      ],
      [
        'Ciepła zupa *przywraca* mnie do życia po spacerze w deszczu.',
        'Горячий суп возвращает меня к жизни после прогулки под дождём.',
        'Hot soup brings me back to life after a walk in the rain.',
      ],
    ],
    [
      ['*przywrócić* równowagę', 'восстановить равновесие', 'to restore the balance'],
      ['*przywrócić* do pracy', 'восстановить на работе', 'to reinstate at work'],
    ]
  ),
  typowy: page(
    [
      'Taki jak zwykle w podobnych przypadkach.',
      'Такой, какой обычно и бывает в подобных случаях.',
      'Just what you would usually expect.',
    ],
    [
      ['*typowy* błąd', 'типичная ошибка', 'a typical mistake'],
      ['*typowa* polska kuchnia', 'типичная польская кухня', 'typical Polish cooking'],
      ['to dla niej *typowe*', 'это для неё типично', 'that’s typical of her'],
      ['w *typowym* bloku', 'в типовом доме', 'in a typical block of flats'],
    ],
    [
      [
        'To *typowy* objaw przeziębienia, nie ma się czym martwić.',
        'Это обычный симптом простуды, волноваться не о чем.',
        'It’s a typical cold symptom, nothing to worry about.',
      ],
      [
        'Jak wygląda twój *typowy* dzień w pracy?',
        'Как выглядит твой обычный рабочий день?',
        'What does your typical working day look like?',
      ],
      [
        'Spóźnił się i przyniósł kwiaty, *typowy* Dzejson.',
        'Опоздал и принёс цветы – типичный Джейсон.',
        'Late and carrying flowers: typical Dzejson.',
      ],
    ],
    [
      ['*typowy* przykład', 'типичный пример', 'a typical example'],
      ['*typowy* dla tego regionu', 'характерный для этого региона', 'typical of this region'],
    ]
  ),
  temperatura: page(
    [
      'Jak ciepło albo zimno jest coś lub ktoś.',
      'Насколько что-то или кто-то тёплый или холодный.',
      'How hot or cold something or somebody is.',
    ],
    [
      ['*temperatura* powietrza', 'температура воздуха', 'the air temperature'],
      ['zmierzyć *temperaturę*', 'измерить температуру', 'to take the temperature'],
      ['spadek *temperatury*', 'понижение температуры', 'a drop in temperature'],
      ['piec w *temperaturze* 180 stopni', 'выпекать при 180 градусах', 'to bake at 180 degrees'],
      ['wysokie *temperatury*', 'высокие температуры', 'high temperatures'],
    ],
    [
      [
        '*Temperatura* w nocy spadnie do minus pięciu stopni.',
        'Ночью температура опустится до минус пяти.',
        'The temperature will drop to minus five overnight.',
      ],
      [
        'Od wczoraj mam *temperaturę* i zostaję w łóżku.',
        'У меня со вчерашнего дня температура, и я остаюсь в постели.',
        'I’ve had a temperature since yesterday and I’m staying in bed.',
      ],
      [
        'Wino ma swoją *temperaturę*, a zupa mamy musi parzyć.',
        'У вина своя температура, а мамин суп должен обжигать.',
        'Wine has its own temperature, but mum’s soup has to scald.',
      ],
    ],
    [
      ['mierzyć *temperaturę*', 'мерить температуру', 'to take a temperature'],
      ['w *temperaturze* pokojowej', 'при комнатной температуре', 'at room temperature'],
    ],
    [
      '«У меня температура» – mam gorączkę, а в разговоре и mam temperaturę.',
      'For a fever say mam gorączkę or, informally, mam temperaturę.',
    ]
  ),
  styczeń: page(
    ['Pierwszy miesiąc roku.', 'Первый месяц года.', 'The first month of the year.'],
    [
      ['w *styczniu*', 'в январе', 'in January'],
      ['pierwszy *stycznia*', 'первое января', 'the first of January'],
      ['przed *styczniem*', 'до января', 'before January'],
      ['*styczeń* był mroźny', 'январь был морозным', 'January was frosty'],
    ],
    [
      [
        'Sesja egzaminacyjna zaczyna się pod koniec *stycznia*.',
        'Экзаменационная сессия начинается в конце января.',
        'The exam session begins at the end of January.',
      ],
      [
        'Od *stycznia* bilety w tramwaju będą droższe.',
        'С января билеты на трамвай подорожают.',
        'Tram tickets go up from January.',
      ],
      [
        'W *styczniu* noworoczne postanowienia jeszcze działają, przynajmniej do trzeciego.',
        'В январе новогодние обещания ещё действуют, по крайней мере до третьего числа.',
        'In January New Year resolutions still hold, at least until the third.',
      ],
    ],
    [
      ['w połowie *stycznia*', 'в середине января', 'in mid-January'],
      ['*styczeń* i luty', 'январь и февраль', 'January and February'],
    ]
  ),
  listopad: page(
    [
      'Jedenasty miesiąc roku, ciemny i mokry.',
      'Одиннадцатый месяц года, тёмный и сырой.',
      'The eleventh month, dark and wet.',
    ],
    [
      ['w *listopadzie*', 'в ноябре', 'in November'],
      ['jedenasty *listopada*', 'одиннадцатое ноября', 'the eleventh of November'],
      ['przed *listopadem*', 'до ноября', 'before November'],
      ['*listopad* był szary', 'ноябрь был серым', 'November was grey'],
    ],
    [
      [
        'Jedenastego *listopada* sklepy są zamknięte.',
        'Одиннадцатого ноября магазины закрыты.',
        'The shops are shut on the eleventh of November.',
      ],
      [
        'W *listopadzie* Teodor zmienia opony na zimowe.',
        'В ноябре Теодор меняет шины на зимние.',
        'In November Teodor switches to winter tyres.',
      ],
      [
        'Od początku *listopada* nie widziałam słońca.',
        'С начала ноября я не видела солнца.',
        'I haven’t seen the sun since early November.',
      ],
    ],
    [
      ['w połowie *listopada*', 'в середине ноября', 'in mid-November'],
      ['długi weekend w *listopadzie*', 'длинные выходные в ноябре', 'a long weekend in November'],
    ],
    [
      'Listopad – это ноябрь, не октябрь. А «листопад» – opadanie liści.',
      'Listopad is November; the fall of leaves is opadanie liści.',
    ]
  ),
  zimno: page(
    [
      'Niska temperatura. Mówi się też: jest zimno.',
      'Низкая температура. Как наречие: jest zimno – «холодно».',
      'Low temperature. As an adverb, jest zimno means “it’s cold”.',
    ],
    [
      ['trząść się z *zimna*', 'дрожать от холода', 'to shiver with cold'],
      ['czekać na *zimnie*', 'ждать на холоде', 'to wait in the cold'],
      ['*zimno* mi w nogi', 'у меня мёрзнут ноги', 'my feet are cold'],
      ['chronić rury przed *zimnem*', 'защищать трубы от холода', 'to protect pipes from the cold'],
    ],
    [
      [
        'Wejdź, nie stój na *zimnie* bez czapki.',
        'Заходи, не стой на холоде без шапки.',
        'Come in, don’t stand in the cold without a hat.',
      ],
      [
        'Dzisiaj jest tak *zimno*, że pies nie chce wyjść.',
        'Сегодня так холодно, что пёс не хочет выходить.',
        'It’s so cold today that the dog won’t go out.',
      ],
      [
        'Bociana chroni gardło przed *zimnem* trzema szalikami.',
        'Бочана защищает горло от холода тремя шарфами.',
        'Bociana protects her throat from the cold with three scarves.',
      ],
    ],
    [
      ['na *zimno*', 'в холодном виде', 'served cold'],
      ['*zimno* jak w lodówce', 'холодно, как в холодильнике', 'as cold as a fridge'],
    ]
  ),
  porównanie: page(
    [
      'Patrzenie, czym dwie rzeczy się różnią i co mają wspólnego.',
      'Когда смотрят, чем две вещи различаются и что у них общего.',
      'Looking at how two things differ and what they share.',
    ],
    [
      ['*porównanie* cen', 'сравнение цен', 'a price comparison'],
      ['unikać *porównań*', 'избегать сравнений', 'to avoid comparisons'],
      [
        'nie zgadzam się z tym *porównaniem*',
        'я не согласна с этим сравнением',
        'I don’t agree with that comparison',
      ],
      [
        'w *porównaniu* z zeszłym rokiem',
        'по сравнению с прошлым годом',
        'compared with last year',
      ],
      ['trafne *porównania*', 'меткие сравнения', 'apt comparisons'],
    ],
    [
      [
        '*Porównanie* ofert zajęło mi cały wieczór.',
        'Сравнение предложений заняло у меня весь вечер.',
        'Comparing the offers took me the whole evening.',
      ],
      [
        'W *porównaniu* z poprzednim mieszkaniem to jest pałac.',
        'По сравнению с прошлой квартирой это дворец.',
        'Compared with the last flat, this is a palace.',
      ],
      [
        'Nowy ekspres jest nie do *porównania* ze starym: robi kawę.',
        'Новая кофемашина не идёт ни в какое сравнение со старой: эта делает кофе.',
        'There’s no comparing the new coffee machine with the old one: this one makes coffee.',
      ],
    ],
    [
      ['dla *porównania*', 'для сравнения', 'by way of comparison'],
      ['bez *porównania* lepszy', 'несравненно лучше', 'far and away better'],
    ],
    ['«По сравнению с» – w porównaniu z, а не po porównaniu.', '“Compared with” is w porównaniu z.']
  ),
  skrzywdzić: page(
    [
      'Zrobić komuś coś złego, tak że cierpi.',
      'Сделать кому-то плохо, так что человек страдает.',
      'To do somebody wrong so that they suffer.',
    ],
    [
      ['nie chcę cię *skrzywdzić*', 'я не хочу тебя обидеть', 'I don’t want to hurt you'],
      ['kto cię *skrzywdził*?', 'кто тебя обидел?', 'who has wronged you?'],
      ['nie *krzywdź* zwierząt', 'не обижай животных', 'don’t be cruel to animals'],
      [
        'ta ocena go *skrzywdziła*',
        'с этой оценкой с ним поступили несправедливо',
        'that mark did him an injustice',
      ],
    ],
    [
      [
        'Tymi słowami możesz kogoś bardzo *skrzywdzić*.',
        'Такими словами можно сильно кого-то ранить.',
        'You can hurt somebody badly with words like that.',
      ],
      [
        'Los mnie *skrzywdził*: mam urlop i sprzątam piwnicę.',
        'Судьба меня обидела: отпуск, а я убираю подвал.',
        'Fate has wronged me: I’m on leave and I’m clearing out the cellar.',
      ],
      [
        'Nie *skrzywdzimy* tego tortu, tylko trochę go spróbujemy.',
        'Мы не причиним торту вреда, только чуть-чуть попробуем.',
        'We won’t harm the cake, we’ll just try a little.',
      ],
    ],
    [
      ['*skrzywdzić* dziecko', 'обидеть ребёнка', 'to harm a child'],
      ['nie *skrzywdzić* muchy', 'и мухи не обидеть', 'not to hurt a fly'],
    ]
  ),
};
