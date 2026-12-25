import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  czasopismo: page(
    [
      'Gazeta, która wychodzi co tydzień, co miesiąc albo rzadziej, zwykle z grubszą okładką.',
      'Выходит раз в неделю, в месяц или реже, часто на глянцевой бумаге.',
      'It comes out weekly, monthly or less often, often on glossy paper.',
    ],
    [
      ['popularne *czasopismo*', 'популярный журнал', 'a popular magazine'],
      [
        'czytać o tym w *czasopiśmie*',
        'читать об этом в журнале',
        'to read about it in a magazine',
      ],
      ['prenumerata *czasopisma*', 'подписка на журнал', 'a magazine subscription'],
      ['stos starych *czasopism*', 'стопка старых журналов', 'a pile of old magazines'],
      ['pisać do *czasopism*', 'писать для журналов', 'to write for magazines'],
    ],
    [
      [
        'To *czasopismo* wychodzi raz w miesiącu i kosztuje tyle co obiad.',
        'Этот журнал выходит раз в месяц и стоит как обед.',
        'This magazine comes out once a month and costs as much as a lunch.',
      ],
      [
        'Profesor czyta w wannie *czasopisma* naukowe, dlatego każde jest pofalowane.',
        'Профессор читает научные журналы в ванне, поэтому все они пошли волнами.',
        'The professor reads academic journals in the bath, so every one of them is wavy.',
      ],
      [
        'W bibliotece możesz za darmo przeglądać *czasopisma* na miejscu.',
        'В библиотеке можно бесплатно полистать журналы прямо на месте.',
        'At the library you can browse the magazines for free on the spot.',
      ],
    ],
    [
      ['*czasopismo* naukowe', 'научный журнал', 'an academic journal'],
      ['prenumerować *czasopismo*', 'выписывать журнал', 'to subscribe to a magazine'],
    ],
    [
      'Журнал – это czasopismo. Польское dziennik – ежедневная газета, дневник или школьный журнал с оценками.',
      'A magazine is czasopismo; dziennik is a daily paper, a diary or a school register.',
    ]
  ),
  artykuł: page(
    [
      'Tekst na jeden temat w gazecie, czasopiśmie albo w internecie.',
      'Текст на одну тему в газете, журнале или на сайте.',
      'A piece of writing on one subject in a paper, a magazine or online.',
    ],
    [
      ['ciekawy *artykuł*', 'интересная статья', 'an interesting article'],
      ['autor *artykułu*', 'автор статьи', 'the author of the article'],
      ['piszą o tym w *artykule*', 'об этом пишут в статье', 'the article says so'],
      ['zgadzam się z tym *artykułem*', 'я согласен с этой статьёй', 'I agree with that article'],
      ['seria *artykułów*', 'серия статей', 'a series of articles'],
    ],
    [
      [
        'Wyślij mi link do tego *artykułu*, przeczytam w pociągu.',
        'Пришли мне ссылку на эту статью, прочитаю в поезде.',
        'Send me the link to that article and I’ll read it on the train.',
      ],
      [
        'Teodor czyta każdy *artykuł* do końca, łącznie z drobnym drukiem pod zdjęciem.',
        'Теодор дочитывает каждую статью до конца, включая мелкий шрифт под фотографией.',
        'Teodor reads every article to the end, including the small print under the photo.',
      ],
      [
        'Ten *artykuł* jest płatny, widać tylko pierwsze zdanie, i to bardzo obiecujące.',
        'Статья платная: видно только первое предложение, зато многообещающее.',
        'The article is paywalled: you only see the first sentence, and a very promising one.',
      ],
    ],
    [
      ['opublikować *artykuł*', 'опубликовать статью', 'to publish an article'],
      ['*artykuł* na pierwszej stronie', 'статья на первой полосе', 'a front-page article'],
    ],
    [
      'Artykuły spożywcze или biurowe – это не статьи, а товары: продукты и канцелярия.',
      'Artykuły spożywcze or biurowe are not articles but goods: groceries and office supplies.',
    ]
  ),
  nagłówek: page(
    [
      'Duży napis nad tekstem, który ma cię zachęcić do czytania.',
      'Крупная надпись над текстом, чтобы тебе захотелось читать дальше.',
      'The big line above a text, meant to make you read on.',
    ],
    [
      ['krzykliwy *nagłówek*', 'кричащий заголовок', 'a screaming headline'],
      ['nie ma *nagłówka*', 'заголовка нет', 'there’s no headline'],
      [
        'oprócz *nagłówka* jest tam tylko zdjęcie',
        'кроме заголовка там только фото',
        'apart from the headline there’s only a photo',
      ],
      [
        'tekst z dziwnym *nagłówkiem*',
        'текст со странным заголовком',
        'a text with an odd headline',
      ],
      ['czytać same *nagłówki*', 'читать одни заголовки', 'to read only the headlines'],
    ],
    [
      [
        'Nie wierz *nagłówkom*, przeczytaj cały tekst.',
        'Не верь заголовкам, прочитай весь текст.',
        'Don’t trust headlines, read the whole piece.',
      ],
      [
        'Rano przeglądam tylko *nagłówki*, resztę zostawiam na wieczór.',
        'Утром я только пробегаю заголовки, а остальное оставляю на вечер.',
        'In the morning I just skim the headlines and leave the rest for the evening.',
      ],
      [
        'Karolina tak długo wymyślała *nagłówek*, że wiadomość zdążyła się zestarzeć.',
        'Каролина так долго придумывала заголовок, что новость успела устареть.',
        'Karolina spent so long on the headline that the news went stale.',
      ],
    ],
    [
      ['chwytliwy *nagłówek*', 'цепляющий заголовок', 'a catchy headline'],
      ['*nagłówki* gazet', 'газетные заголовки', 'newspaper headlines'],
    ]
  ),
  dziennikarz: page(
    [
      'Człowiek, który zbiera wiadomości i opowiada o nich w prasie, radiu albo telewizji.',
      'Добывает новости и рассказывает о них в газете, на радио или по телевизору.',
      'Gathers the news and tells it in the press, on the radio or on TV.',
    ],
    [
      ['młody *dziennikarz*', 'молодой журналист', 'a young journalist'],
      ['pytanie od *dziennikarza*', 'вопрос от журналиста', 'a question from a journalist'],
      ['powiedziała *dziennikarzom*', 'она сказала журналистам', 'she told the journalists'],
      ['rozmawiać z *dziennikarzem*', 'говорить с журналистом', 'to talk to a journalist'],
      [
        '*dziennikarze* czekają przed urzędem',
        'журналисты ждут перед мэрией',
        'the journalists are waiting outside the town hall',
      ],
    ],
    [
      [
        'Chcę zostać *dziennikarzem*, bo lubię zadawać pytania.',
        'Я хочу стать журналистом, потому что люблю задавать вопросы.',
        'I want to be a journalist because I like asking questions.',
      ],
      [
        '*Dziennikarz* lokalnej gazety zna tu każdą dziurę w chodniku.',
        'Журналист местной газеты знает здесь каждую яму на тротуаре.',
        'The local paper’s journalist knows every hole in the pavement here.',
      ],
      [
        'Burmistrz tak unikał *dziennikarzy*, że wyszedł z urzędu przez bibliotekę.',
        'Мэр так избегал журналистов, что вышел из мэрии через библиотеку.',
        'The mayor avoided the journalists so hard that he left the town hall through the library.',
      ],
    ],
    [
      ['*dziennikarz* sportowy', 'спортивный журналист', 'a sports journalist'],
      ['*dziennikarz* radiowy', 'радиожурналист', 'a radio journalist'],
    ]
  ),
  wywiad: page(
    [
      'Rozmowa, w której dziennikarz pyta, a gość odpowiada, żeby inni mogli to przeczytać albo usłyszeć.',
      'Беседа для публики: журналист спрашивает, гость отвечает.',
      'A conversation for the public: the journalist asks and the guest answers.',
    ],
    [
      ['ciekawy *wywiad*', 'интересное интервью', 'an interesting interview'],
      ['koniec *wywiadu*', 'конец интервью', 'the end of the interview'],
      ['powiedziała to w *wywiadzie*', 'она сказала это в интервью', 'she said it in an interview'],
      ['przed *wywiadem*', 'перед интервью', 'before the interview'],
      ['czytam tylko *wywiady*', 'я читаю только интервью', 'I only read the interviews'],
    ],
    [
      [
        'Karolina przeprowadziła *wywiad* ze śpiewaczką i nie zdołała jej przerwać.',
        'Каролина взяла интервью у оперной певицы и так и не сумела её остановить.',
        'Karolina interviewed an opera singer and never managed to interrupt her.',
      ],
      [
        'Czytałaś *wywiad* z naszą nauczycielką w szkolnej gazetce?',
        'Тебе уже попадалось интервью с нашей учительницей в школьной газете?',
        'Have you read the interview with our teacher in the school paper?',
      ],
      [
        'Pan Rudek nie udziela *wywiadów*, zwłaszcza o siódmej rano w kapciach.',
        'Рудек не даёт интервью, тем более в семь утра и в тапках.',
        'Rudek gives no interviews, especially not at seven in the morning in his slippers.',
      ],
    ],
    [
      ['przeprowadzić *wywiad* z kimś', 'взять у кого-то интервью', 'to interview somebody'],
      ['udzielić *wywiadu*', 'дать интервью', 'to give an interview'],
    ],
    [
      'Wywiad – ещё и разведка: agent wywiadu. Взять интервью – przeprowadzić wywiad, а не wziąć.',
      'Wywiad also means intelligence, as in spies. A journalist does przeprowadzić wywiad.',
    ]
  ),
  wydarzenie: page(
    [
      'Coś, co się stało i o czym warto mówić, albo impreza zaplanowana dla ludzi.',
      'То, что произошло и о чём стоит говорить, или мероприятие для публики.',
      'Something that happened and is worth talking about, or a planned public occasion.',
    ],
    [
      ['ważne *wydarzenie*', 'важное событие', 'an important event'],
      ['świadek tego *wydarzenia*', 'свидетель этого события', 'a witness to the event'],
      ['opowiedz o tym *wydarzeniu*', 'расскажи об этом событии', 'tell us about the event'],
      [
        '*wydarzenia* z ostatniego tygodnia',
        'события последней недели',
        'the events of the past week',
      ],
      ['latem jest pełno *wydarzeń*', 'летом полно мероприятий', 'lots of events in summer'],
    ],
    [
      [
        'W ten weekend w parku będzie kilka darmowych *wydarzeń* dla dzieci.',
        'В эти выходные в парке будет несколько бесплатных мероприятий для детей.',
        'There are several free events for children in the park this weekend.',
      ],
      [
        'Gazeta opisała *wydarzenie* tak dokładnie, jakby ktoś tam naprawdę był.',
        'Газета описала событие так подробно, будто там и правда кто-то был.',
        'The paper described the event in such detail that you’d think somebody had been there.',
      ],
      [
        'To było dla mnie najważniejsze *wydarzenie* w tym roku.',
        'Для меня это было главное событие года.',
        'For me it was the biggest event of the year.',
      ],
    ],
    [
      ['*wydarzenie* kulturalne', 'культурное событие', 'a cultural event'],
      ['przebieg *wydarzeń*', 'ход событий', 'the course of events'],
    ]
  ),
  źródło: page(
    [
      'Miejsce, z którego coś pochodzi: informacja, pieniądze albo woda w górach.',
      'Откуда что-то берётся: сведения, деньги или вода в горах.',
      'Where something comes from: information, money or water in the hills.',
    ],
    [
      ['pewne *źródło*', 'надёжный источник', 'a reliable source'],
      ['wiem to z dobrego *źródła*', 'знаю из надёжного источника', 'I have it on good authority'],
      ['sprawdzić to w *źródle*', 'проверить это по источнику', 'to check it in the source'],
      ['bez podania *źródła*', 'без указания источника', 'without giving the source'],
      ['dwa *źródła* dochodu', 'два источника дохода', 'two sources of income'],
      ['brak *źródeł*', 'источников нет', 'there are no sources'],
    ],
    [
      [
        'Dziennikarz nie zdradzi swojego *źródła*, choćby go prosić cały wieczór.',
        'Журналист не выдаст свой источник, сколько его ни проси.',
        'A journalist won’t give away a source, however long you beg.',
      ],
      [
        'W pracy zaliczeniowej trzeba podać wszystkie *źródła*.',
        'В курсовой работе нужно указать все источники.',
        'In a term paper you have to list all your sources.',
      ],
      [
        'Szlak prowadzi do *źródła*, z którego latem można nabrać zimnej wody.',
        'Тропа ведёт к роднику, где летом можно набрать холодной воды.',
        'The trail leads to a spring where you can fill up with cold water in summer.',
      ],
    ],
    [
      ['*źródło* informacji', 'источник информации', 'a source of information'],
      ['gorące *źródła*', 'горячие источники', 'hot springs'],
    ],
    [
      'В родительном множественного – źródeł, с беглым e, а в предложном единственного – o źródle.',
      'The genitive plural is źródeł, and the locative singular is o źródle.',
    ]
  ),
  odcinek: page(
    [
      'Jedna część serialu lub audycji. Także kawałek drogi.',
      'Одна часть сериала или передачи. А ещё отрезок дороги.',
      'One part of a series or a programme. Also a stretch of road.',
    ],
    [
      ['nowy *odcinek*', 'новая серия', 'a new episode'],
      ['koniec *odcinka*', 'конец серии', 'the end of the episode'],
      ['w tym *odcinku*', 'в этом выпуске', 'in this episode'],
      ['obejrzeć trzy *odcinki*', 'посмотреть три серии', 'to watch three episodes'],
      ['serial ma sto *odcinków*', 'в сериале сто серий', 'the series has a hundred episodes'],
    ],
    [
      [
        'Nie mów, co było dalej, nie widziałam ostatniego *odcinka*.',
        'Не рассказывай, что было дальше, я не видела последнюю серию.',
        'Don’t say what happened, I haven’t seen the last episode.',
      ],
      [
        'Bociana ogląda każdy *odcinek* dwa razy: raz dla fabuły, raz dla kapeluszy.',
        'Бочана смотрит каждую серию дважды: раз ради сюжета, раз ради шляп.',
        'Bociana watches every episode twice: once for the plot and once for the hats.',
      ],
      [
        'Na tym *odcinku* drogi trzeba zwolnić, bo trwa remont.',
        'На этом участке дороги нужно сбавить скорость: идёт ремонт.',
        'Slow down on this stretch of road, there are roadworks.',
      ],
    ],
    [
      ['pilotażowy *odcinek*', 'пилотная серия', 'a pilot episode'],
      ['*odcinek* drogi', 'участок дороги', 'a stretch of road'],
    ],
    [
      'Серия сериала – odcinek. Польское seria – это ряд или цикл, например seria odcinków.',
      'An episode is odcinek; seria is a run of them.',
    ]
  ),
  nagranie: page(
    [
      'Dźwięk albo film zapisany po to, żeby można było do niego wrócić.',
      'Звук или видео, сохранённые, чтобы можно было включить ещё раз.',
      'Sound or film saved so that you can play it again.',
    ],
    [
      ['stare *nagranie*', 'старая запись', 'an old recording'],
      ['jakość *nagrania*', 'качество записи', 'the quality of the recording'],
      ['słychać to na *nagraniu*', 'это слышно на записи', 'you can hear it on the recording'],
      ['razem z *nagraniem*', 'вместе с записью', 'along with the recording'],
      ['studio *nagrań*', 'студия звукозаписи', 'a recording studio'],
    ],
    [
      [
        'Możesz mi wysłać *nagranie* z dzisiejszych zajęć?',
        'Можешь прислать мне запись сегодняшнего занятия?',
        'Can you send me the recording of today’s class?',
      ],
      [
        'Na *nagraniu* z urodzin przez dziesięć minut widać tylko czyjeś buty.',
        'На видео с дня рождения десять минут видны только чьи-то ботинки.',
        'For ten minutes the birthday video shows nothing but somebody’s shoes.',
      ],
      [
        'Bociana słucha swoich *nagrań* i sama sobie bije brawo.',
        'Бочана слушает свои записи и сама себе аплодирует.',
        'Bociana listens to her own recordings and applauds herself.',
      ],
    ],
    [
      ['*nagranie* z kamery', 'запись с камеры', 'camera footage'],
      ['odtworzyć *nagranie*', 'включить запись', 'to play a recording'],
    ]
  ),
  słuchacz: page(
    [
      'Ktoś, kto słucha radia, koncertu albo wykładu.',
      'Тот, кто слушает радио, концерт или лекцию.',
      'Somebody listening to the radio, a concert or a lecture.',
    ],
    [
      ['uważny *słuchacz*', 'внимательный слушатель', 'an attentive listener'],
      ['telefon od *słuchacza*', 'звонок слушателя', 'a call from a listener'],
      ['drodzy *słuchacze*', 'дорогие слушатели', 'dear listeners'],
      ['list do *słuchaczy*', 'обращение к слушателям', 'a letter to the listeners'],
      ['rozmowa ze *słuchaczami*', 'разговор со слушателями', 'a chat with the listeners'],
    ],
    [
      [
        'Do studia zadzwonił *słuchacz* i poprosił o piosenkę dla żony.',
        'В студию позвонил слушатель и попросил песню для жены.',
        'A listener rang the studio and asked for a song for his wife.',
      ],
      [
        'Dobry *słuchacz* nie przerywa i nie zerka co chwilę na telefon.',
        'Хороший слушатель не перебивает и не поглядывает то и дело в телефон.',
        'A good listener doesn’t interrupt or keep glancing at the phone.',
      ],
      [
        'Profesor mówił dwie godziny i ani razu nie zauważył, że ostatni *słuchacz* wyszedł.',
        'Профессор говорил два часа и так и не заметил, что последний слушатель ушёл.',
        'The professor talked for two hours and never noticed that the last listener had left.',
      ],
    ],
    [
      ['*słuchacz* radia', 'радиослушатель', 'a radio listener'],
      ['*słuchacz* kursu', 'слушатель курсов', 'a student on a course'],
    ]
  ),
  czytelnik: page(
    [
      'Ktoś, kto czyta książkę albo gazetę, także ten, kto chodzi do biblioteki.',
      'Тот, кто читает книгу или газету, а ещё посетитель библиотеки.',
      'Somebody who reads a book or a paper, or uses a library.',
    ],
    [
      ['stały *czytelnik*', 'постоянный читатель', 'a regular reader'],
      ['list od *czytelnika*', 'письмо читателя', 'a reader’s letter'],
      ['drodzy *czytelnicy*', 'дорогие читатели', 'dear readers'],
      ['konkurs dla *czytelników*', 'конкурс для читателей', 'a competition for readers'],
      ['spotkanie z *czytelnikami*', 'встреча с читателями', 'a meeting with readers'],
    ],
    [
      [
        'Autorka spotyka się z *czytelnikami* w bibliotece w piątek o osiemnastej.',
        'Писательница встречается с читателями в библиотеке в пятницу в шесть вечера.',
        'The author is meeting her readers at the library on Friday at six.',
      ],
      [
        'Dzejson to wzorowy *czytelnik*: kryminały oddaje na czas, tylko pachną szamponem.',
        'Джейсон – образцовый читатель: детективы возвращает вовремя, только пахнут они шампунем.',
        'Dzejson is a model reader: the crime novels come back on time, only smelling of shampoo.',
      ],
      [
        'Każdy *czytelnik* może wypożyczyć pięć książek na miesiąc.',
        'Каждый читатель может взять пять книг на месяц.',
        'Every reader may borrow five books for a month.',
      ],
    ],
    [
      ['karta *czytelnika*', 'читательский билет', 'a library card'],
      ['listy od *czytelników*', 'письма читателей', 'readers’ letters'],
    ],
    [
      'Читальный зал – czytelnia. А lektor – это не читатель, а голос за кадром или преподаватель языка.',
      'Lektor is a voice-over reader or a language teacher, not a reader of books.',
    ]
  ),
  opublikować: page(
    [
      'Pokazać tekst albo zdjęcie wszystkim: w gazecie, w książce albo w internecie.',
      'Сделать так, чтобы текст или фото увидели все: в газете, книге или интернете.',
      'To put a text or a photo out for everyone: in print or online.',
    ],
    [
      ['*opublikowała* książkę', 'она опубликовала книгу', 'she’s published a book'],
      [
        '*opublikujemy* wyniki w piątek',
        'опубликуем результаты в пятницу',
        'we’ll publish the results on Friday',
      ],
      ['rzadko coś *publikuję*', 'я редко что-то публикую', 'I rarely post anything'],
      [
        'nie *publikuj* cudzych zdjęć',
        'не выкладывай чужие фото',
        'don’t post other people’s photos',
      ],
      ['warto to *opublikować*', 'это стоит опубликовать', 'it’s worth publishing'],
    ],
    [
      [
        'Profesor *opublikował* artykuł, który przeczytały cztery osoby, w tym on sam.',
        'Профессор опубликовал статью, которую прочитали четыре человека, включая его самого.',
        'The professor published an article that four people read, himself included.',
      ],
      [
        'Szkoła *publikuje* plan lekcji na swojej stronie pod koniec sierpnia.',
        'Школа выкладывает расписание на сайте в конце августа.',
        'The school puts the timetable on its website at the end of August.',
      ],
      [
        'Zanim *opublikujesz* zdjęcie znajomych, zapytaj ich o zgodę.',
        'Прежде чем выложить фото знакомых, спроси у них разрешения.',
        'Before you post a photo of your friends, ask if they mind.',
      ],
    ],
    [
      ['*opublikować* w internecie', 'выложить в интернет', 'to post online'],
      ['*publikować* regularnie', 'публиковать регулярно', 'to publish regularly'],
    ]
  ),
  komentarz: page(
    [
      'Kilka słów o tym, co ktoś napisał, powiedział albo zrobił.',
      'Несколько слов о том, что кто-то написал, сказал или сделал.',
      'A few words on what somebody has written, said or done.',
    ],
    [
      ['miły *komentarz*', 'приятный комментарий', 'a nice comment'],
      [
        'powstrzymam się od *komentarza*',
        'воздержусь от комментариев',
        'I’ll refrain from comment',
      ],
      ['odpowiedzieć na *komentarz*', 'ответить на комментарий', 'to reply to a comment'],
      ['zdjęcie z *komentarzem*', 'фото с комментарием', 'a photo with a comment'],
      ['czytać *komentarze*', 'читать комментарии', 'to read the comments'],
    ],
    [
      [
        'Nie czytaj *komentarzy* przed snem, bo nie zaśniesz.',
        'Не читай комментарии перед сном, а то не уснёшь.',
        'Don’t read the comments before bed or you won’t sleep.',
      ],
      [
        'Teodor zostawił w sklepie internetowym *komentarz* z tabelką i trzema wykresami.',
        'Теодор оставил в интернет-магазине отзыв с таблицей и тремя графиками.',
        'Teodor left the online shop a review with a table and three charts.',
      ],
      [
        'Dzięki za miły *komentarz*, od razu lepiej mi się pracuje.',
        'Спасибо за добрые слова в комментарии, сразу легче работается.',
        'Thanks for the kind comment, I’m working better already.',
      ],
    ],
    [
      ['dodać *komentarz*', 'оставить комментарий', 'to add a comment'],
      ['bez *komentarza*', 'без комментариев', 'without comment'],
    ]
  ),
  fałszywy: page(
    [
      'Nieprawdziwy albo udający coś innego, żeby kogoś oszukać.',
      'Ненастоящий или выдающий себя за что-то другое, чтобы обмануть.',
      'Not true, or pretending to be something else in order to trick you.',
    ],
    [
      ['*fałszywy* banknot', 'фальшивая купюра', 'a forged banknote'],
      ['*fałszywa* informacja', 'ложная информация', 'false information'],
      ['*fałszywe* konto', 'поддельный аккаунт', 'a fake account'],
      ['pod *fałszywym* nazwiskiem', 'под вымышленной фамилией', 'under a false name'],
      ['unikaj *fałszywych* stron', 'избегай поддельных сайтов', 'steer clear of fake websites'],
    ],
    [
      [
        'Ktoś założył *fałszywy* profil z moim zdjęciem i pisze lepsze wiersze niż ja.',
        'Кто-то завёл поддельный профиль с моим фото и пишет стихи лучше моих.',
        'Somebody has set up a fake profile with my photo and writes better poems than I do.',
      ],
      [
        'Ta wiadomość z banku wygląda na *fałszywą*, więc w nic nie klikaj.',
        'Это сообщение из банка похоже на поддельное, так что никуда не нажимай.',
        'That message from the bank looks fake, so don’t click on anything.',
      ],
      [
        'Uśmiechał się, ale był to uśmiech tak *fałszywy* jak jego śpiew.',
        'Он улыбался, но улыбка была такой же фальшивой, как его пение.',
        'He was smiling, but the smile was as false as his singing.',
      ],
    ],
    [
      ['*fałszywy* alarm', 'ложная тревога', 'a false alarm'],
      ['*fałszywy* trop', 'ложный след', 'a false lead'],
    ],
    [
      'Фальшивить в пении – fałszować. А fałszywy o человеке – двуличный, неискренний.',
      'Said of a person, fałszywy means two-faced. To sing out of tune is fałszować.',
    ]
  ),
  sławny: page(
    [
      'Taki, którego zna albo o którym słyszało bardzo dużo ludzi.',
      'Такой, о котором слышала уйма людей.',
      'Known to a great many people.',
    ],
    [
      ['*sławny* aktor', 'знаменитый актёр', 'a famous actor'],
      ['*sławna* śpiewaczka', 'знаменитая певица', 'a famous singer'],
      ['*sławni* ludzie', 'знаменитости', 'famous people'],
      ['nie chcę być *sławny*', 'я не хочу быть знаменитым', 'I don’t want to be famous'],
      [
        'wywiad ze *sławnym* pisarzem',
        'интервью со знаменитым писателем',
        'an interview with a famous writer',
      ],
    ],
    [
      [
        'Nasze miasteczko jest *sławne* z pierników i z jednego dużego ronda.',
        'Наш городок славится пряниками и одним большим кольцом на дороге.',
        'Our little town is famous for its gingerbread and one big roundabout.',
      ],
      [
        'Bociana marzy, żeby być tak *sławna*, że będzie musiała chodzić w ciemnych okularach.',
        'Бочана мечтает стать такой знаменитой, чтобы пришлось ходить в тёмных очках.',
        'Bociana dreams of being so famous that she has to wear dark glasses.',
      ],
      [
        'Widziałam w pociągu *sławnego* dziennikarza, jadł kanapkę jak wszyscy.',
        'Я видела в поезде известного журналиста: ел бутерброд, как все.',
        'I saw a famous journalist on the train, eating a sandwich like everybody else.',
      ],
    ],
    [
      ['*sławny* na cały świat', 'известный на весь мир', 'world-famous'],
      ['stać się *sławnym*', 'стать знаменитым', 'to become famous'],
    ],
    [
      'По-русски «славный» часто значит «милый», а польское sławny – только «знаменитый». Милый – miły, fajny.',
      'Sławny means famous, not nice or sweet.',
    ]
  ),
  wpis: page(
    [
      'Jeden tekst dodany na blogu albo w serwisie, a także notatka w rejestrze.',
      'Одна публикация в блоге или соцсети, а ещё строчка в реестре.',
      'One post on a blog or a social site, or an entry in a register.',
    ],
    [
      ['nowy *wpis*', 'новый пост', 'a new post'],
      ['autor *wpisu*', 'автор поста', 'the author of the post'],
      ['zdjęcie we *wpisie*', 'фото в посте', 'the photo in the post'],
      ['pod tym *wpisem*', 'под этим постом', 'under this post'],
      ['usunąć stare *wpisy*', 'удалить старые посты', 'to delete old posts'],
    ],
    [
      [
        'Przeczytałam twój *wpis* o górach i już szukam butów.',
        'Я прочитала твой пост про горы и уже ищу ботинки.',
        'I’ve read your post about the mountains and I’m already looking for boots.',
      ],
      [
        'Karolina usunęła *wpis* po pięciu minutach, ale wszyscy zdążyli zrobić zrzut ekranu.',
        'Каролина удалила пост через пять минут, но все уже успели сделать скриншот.',
        'Karolina deleted the post after five minutes, but everyone had taken a screenshot.',
      ],
      [
        'Pod każdym *wpisem* o rowerach ktoś zaczyna kłótnię o kaski.',
        'Под каждым постом о велосипедах кто-нибудь начинает спор про шлемы.',
        'Under every post about bikes somebody starts a row about helmets.',
      ],
    ],
    [
      ['dodać *wpis*', 'опубликовать пост', 'to add a post'],
      ['*wpis* na blogu', 'запись в блоге', 'a blog post'],
    ]
  ),
  ankieta: page(
    [
      'Zestaw pytań do wielu osób, żeby dowiedzieć się, co myślą.',
      'Список вопросов для многих людей, чтобы узнать их мнение.',
      'A set of questions put to many people to find out what they think.',
    ],
    [
      ['krótka *ankieta*', 'короткий опрос', 'a short survey'],
      ['wyniki *ankiety*', 'результаты опроса', 'the results of the survey'],
      ['zaznaczyć w *ankiecie*', 'отметить в анкете', 'to tick in the questionnaire'],
      ['przeprowadzić *ankietę*', 'провести опрос', 'to run a survey'],
      ['po tylu *ankietach*', 'после стольких опросов', 'after so many surveys'],
    ],
    [
      [
        'W *ankiecie* wyszło, że mieszkańcy chcą więcej ławek i mniej ankiet.',
        'Опрос показал, что жители хотят побольше лавочек и поменьше опросов.',
        'The survey showed that residents want more benches and fewer surveys.',
      ],
      [
        '*Ankieta* jest anonimowa, więc można pisać szczerze.',
        'Анкета анонимная, так что можно писать откровенно.',
        'The questionnaire is anonymous, so you can be frank.',
      ],
      [
        'Teodor wypełnia każdą *ankietę* i dodaje uwagi na osobnej kartce.',
        'Теодор заполняет любую анкету и прикладывает замечания на отдельном листе.',
        'Teodor fills in every questionnaire and adds his comments on a separate sheet.',
      ],
    ],
    [
      ['wypełnić *ankietę*', 'заполнить анкету', 'to fill in a questionnaire'],
      ['*ankieta* internetowa', 'интернет-опрос', 'an online survey'],
    ],
    [
      'Анкета на визу или в учреждении – обычно formularz или kwestionariusz. Ankieta – чаще опрос мнений.',
      'A form you fill in at an office is usually formularz; ankieta is mostly a survey.',
    ]
  ),
  ogłosić: page(
    [
      'Powiedzieć coś oficjalnie, tak żeby wszyscy się dowiedzieli.',
      'Сообщить официально, чтобы узнали все.',
      'To say something officially, so that everybody knows.',
    ],
    [
      ['*ogłosić* wyniki', 'объявить результаты', 'to announce the results'],
      [
        '*ogłosiliśmy* to na stronie',
        'мы объявили об этом на сайте',
        'we announced it on the website',
      ],
      [
        'zaraz *ogłoszą* zwycięzcę',
        'сейчас объявят победителя',
        'they’re about to name the winner',
      ],
      [
        'burmistrz *ogłasza* konkurs',
        'мэр объявляет конкурс',
        'the mayor is launching a competition',
      ],
      ['*ogłoś* to wszystkim', 'объяви это всем', 'tell everyone'],
    ],
    [
      [
        'Kierownik *ogłosił*, że od poniedziałku kawa w biurze jest płatna.',
        'Заведующий объявил, что с понедельника кофе в офисе платный.',
        'The manager announced that office coffee costs money from Monday.',
      ],
      [
        'Na dworcu *ogłaszają*, że pociąg jest opóźniony, ale nikt nie rozumie o ile.',
        'На вокзале объявляют, что поезд опаздывает, но никто не разбирает, на сколько.',
        'They announce at the station that the train is late, but nobody can make out how late.',
      ],
      [
        'Nazwiska przyjętych *ogłosimy* w przyszłym tygodniu.',
        'Фамилии принятых мы объявим на следующей неделе.',
        'We’ll announce the names of those accepted next week.',
      ],
    ],
    [
      ['*ogłosić* konkurs', 'объявить конкурс', 'to launch a competition'],
      ['*ogłosić* przez megafon', 'объявить по громкоговорителю', 'to announce over a loudspeaker'],
    ]
  ),
  pilot: page(
    [
      'Małe pudełko z przyciskami, którym zmienia się kanały z kanapy. A także człowiek, który lata samolotem.',
      'Коробочка с кнопками, чтобы не вставать с дивана. А ещё лётчик.',
      'The little box that saves you getting off the sofa. Also the person who flies a plane.',
    ],
    [
      ['gdzie jest *pilot*?', 'где пульт?', 'where’s the remote?'],
      ['podaj mi *pilota*', 'дай мне пульт', 'pass me the remote'],
      ['baterie do *pilota*', 'батарейки для пульта', 'batteries for the remote'],
      ['bawić się *pilotem*', 'вертеть в руках пульт', 'to fiddle with the remote'],
      ['mamy trzy *piloty*', 'у нас три пульта', 'we’ve got three remotes'],
    ],
    [
      [
        'Pan Rudek śpi z *pilotem* w ręku i budzi się, gdy ktoś zmieni program.',
        'Рудек спит с пультом в руке и просыпается, стоит кому-то переключить программу.',
        'Rudek sleeps with the remote in his hand and wakes up the moment anyone changes the programme.',
      ],
      [
        'Wymień baterie w *pilocie*, bo działa tylko z bliska.',
        'Поменяй батарейки в пульте, а то он работает только вблизи.',
        'Change the batteries in the remote, it only works close up.',
      ],
      [
        'Znaleźliśmy *pilota* w lodówce i nikt się nie przyznaje.',
        'Пульт нашёлся в холодильнике, и никто не сознаётся.',
        'We found the remote in the fridge and nobody is owning up.',
      ],
    ],
    [
      ['*pilot* do telewizora', 'пульт от телевизора', 'a TV remote'],
      [
        'przełączać kanały *pilotem*',
        'переключать каналы пультом',
        'to switch channels with the remote',
      ],
    ],
    [
      'Pilot – и пульт, и лётчик. Пульт в винительном тоже pilota: weź pilota. Во множественном: пульты – piloty, лётчики – piloci.',
      'The remote has the accusative pilota too: weź pilota. Two remotes are dwa piloty, two airline pilots dwaj piloci.',
    ]
  ),
  'na bieżąco': page(
    [
      'Znać najnowsze wiadomości albo robić coś od razu, bez odkładania.',
      'Знать все свежие новости или делать всё сразу, не накапливая.',
      'To know the latest, or to do things as they come, without letting them pile up.',
    ],
    [
      ['jestem *na bieżąco*', 'я в курсе', 'I’m up to date'],
      ['informuj mnie *na bieżąco*', 'держи меня в курсе', 'keep me posted'],
      ['zmywam *na bieżąco*', 'мою посуду сразу', 'I wash up as I go'],
      ['płacić rachunki *na bieżąco*', 'платить по счетам вовремя', 'to pay bills as they come'],
      ['trudno być *na bieżąco*', 'трудно за всем уследить', 'it’s hard to keep up'],
    ],
    [
      [
        'Rób notatki *na bieżąco*, to przed egzaminem nie będzie paniki.',
        'Веди конспекты по ходу дела, тогда перед экзаменом не будет паники.',
        'Take notes as you go and there’ll be no panic before the exam.',
      ],
      [
        'Nie jestem *na bieżąco* z serialem, więc proszę bez szczegółów.',
        'Я отстаю по сериалу, так что, пожалуйста, без подробностей.',
        'I’m behind with the series, so no details, please.',
      ],
      [
        'Teodor sprząta *na bieżąco*, czyli zanim ktokolwiek zdąży nabrudzić.',
        'Теодор убирает сразу, то есть раньше, чем кто-то успеет намусорить.',
        'Teodor cleans as he goes, that is, before anyone has had time to make a mess.',
      ],
    ],
    [
      ['być *na bieżąco* z czymś', 'быть в курсе чего-то', 'to be up to date with something'],
      ['sprawdzać *na bieżąco*', 'проверять по ходу', 'to check as you go'],
    ],
    [
      '«В курсе» – не na kursie (это «на курсах»), а na bieżąco. С темой – предлог z: z wiadomościami.',
      'Up to date with something is na bieżąco z plus the instrumental.',
    ]
  ),
  zmyślić: page(
    [
      'Opowiedzieć coś, czego nie było, tak jakby było.',
      'Рассказать о том, чего не было, так, будто было.',
      'To tell something that never happened as if it had.',
    ],
    [
      ['*zmyśliła* całą historię', 'она выдумала всю историю', 'she made up the whole story'],
      ['nie *zmyślaj*', 'не выдумывай', 'stop making things up'],
      ['*zmyślasz*, prawda?', 'ты ведь сочиняешь, да?', 'you’re making it up, aren’t you?'],
      ['tego nie da się *zmyślić*', 'такое не придумаешь', 'you couldn’t make it up'],
      [
        'coś *zmyślę* po drodze',
        'что-нибудь придумаю по дороге',
        'I’ll make something up on the way',
      ],
    ],
    [
      [
        'Dziennikarz, który *zmyśla* cytaty, szybko traci pracę.',
        'Журналист, который выдумывает цитаты, быстро теряет работу.',
        'A journalist who invents quotes soon loses the job.',
      ],
      [
        'Dzejson *zmyślił* klientkę, która przyjeżdża do niego helikopterem.',
        'Джейсон выдумал клиентку, которая прилетает к нему на вертолёте.',
        'Dzejson invented a client who comes to him by helicopter.',
      ],
      [
        'Nie wiem, kto to powiedział, i nie chcę nic *zmyślać*.',
        'Я не знаю, кто это сказал, и не хочу ничего сочинять.',
        'I don’t know who said it, and I don’t want to make anything up.',
      ],
    ],
    [
      ['*zmyślić* historię', 'выдумать историю', 'to make up a story'],
      ['*zmyślić* wymówkę', 'придумать отговорку', 'to invent an excuse'],
    ],
    [
      'Zmyślny – это «смышлёный», а не «выдуманный». Выдуманный – zmyślony.',
      'Zmyślny means clever; made-up is zmyślony.',
    ]
  ),
  wiarygodny: page(
    [
      'Taki, któremu można uwierzyć, bo mówi prawdę i ma na to dowody.',
      'Такой, которому можно верить: не врёт и может это доказать.',
      'One you can believe, because it tells the truth and can back it up.',
    ],
    [
      ['*wiarygodny* świadek', 'надёжный свидетель', 'a credible witness'],
      ['*wiarygodne* źródło', 'достоверный источник', 'a reliable source'],
      ['ten tekst nie jest *wiarygodny*', 'этому тексту верить нельзя', 'this text isn’t reliable'],
      [
        'szukam *wiarygodnych* danych',
        'ищу достоверные данные',
        'I’m looking for reliable figures',
      ],
      ['z *wiarygodną* wymówką', 'с правдоподобной отговоркой', 'with a plausible excuse'],
    ],
    [
      [
        'Zanim coś udostępnisz, sprawdź, czy strona jest *wiarygodna*.',
        'Прежде чем чем-то поделиться, проверь, можно ли доверять сайту.',
        'Before you share something, check whether the website is reliable.',
      ],
      [
        'Pan Rudek uważa za *wiarygodne* tylko te prognozy, które zapowiadają deszcz.',
        'Рудек считает достоверными только те прогнозы, что обещают дождь.',
        'The only forecasts Rudek finds credible are the ones that promise rain.',
      ],
      [
        'Świadek był *wiarygodny*, dopóki nie pomylił roweru z tramwajem.',
        'Свидетелю верили, пока он не спутал велосипед с трамваем.',
        'The witness was credible until he mistook a bicycle for a tram.',
      ],
    ],
    [
      ['*wiarygodne* informacje', 'достоверная информация', 'reliable information'],
      ['*wiarygodne* wytłumaczenie', 'правдоподобное объяснение', 'a plausible explanation'],
    ]
  ),
};
