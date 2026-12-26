import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  sztuka: page(
    [
      'Obrazy, muzyka, teatr. Ale też jedna rzecz, kiedy liczy się towar.',
      'Живопись, музыка и театр. А ещё это «штука» товара: pięć złotych za sztukę.',
      'Painting, music and theatre. At a market stall it’s also a single item, as in five złoty each.',
    ],
    [
      ['*sztuka* współczesna', 'современное искусство', 'contemporary art'],
      ['muzeum *sztuki*', 'художественный музей', 'an art museum'],
      ['po dwa złote za *sztukę*', 'по два злотых за штуку', 'two złoty apiece'],
      ['pięć *sztuk* bagażu', 'пять мест багажа', 'five pieces of luggage'],
      ['iść na *sztukę* do teatru', 'пойти в театр на пьесу', 'to go and see a play'],
    ],
    [
      [
        'Poproszę trzy *sztuki*, ale te bardziej dojrzałe.',
        'Мне три штуки, пожалуйста, только поспелее.',
        'Three, please, but the riper ones.',
      ],
      [
        'Zaparkować tu przed świętami to prawdziwa *sztuka*.',
        'Припарковаться здесь перед праздниками – это настоящее искусство.',
        'Parking here before the holidays is a real art.',
      ],
      [
        'Pan Rudek patrzył na współczesną *sztukę* i pytał, kiedy skończą montaż.',
        'Рудек смотрел на современное искусство и спрашивал, когда закончат монтаж.',
        'Rudek gazed at the contemporary art and asked when they’d finish putting it up.',
      ],
    ],
    [
      ['dzieło *sztuki*', 'произведение искусства', 'a work of art'],
      ['*sztuka* teatralna', 'театральная пьеса', 'a stage play'],
    ],
    [
      'Sztuka – это не «шутка»: пошутить по-польски – zażartować, а шутка – żart.',
      'Sztuka is art or a piece, never a joke. A joke is żart.',
    ]
  ),
  widz: page(
    [
      'Ktoś, kto ogląda przedstawienie, film albo mecz.',
      'Тот, кто смотрит спектакль, фильм или матч.',
      'Someone who watches a play, a film or a match.',
    ],
    [
      ['uważny *widz*', 'внимательный зритель', 'an attentive viewer'],
      ['miejsce dla *widza*', 'место для зрителя', 'a seat for a spectator'],
      ['*widzowie* wstali', 'зрители встали', 'the audience stood up'],
      ['sala na dwustu *widzów*', 'зал на двести зрителей', 'a hall that seats two hundred'],
      ['podziękować *widzom*', 'поблагодарить зрителей', 'to thank the audience'],
    ],
    [
      [
        'Dla *widzów* poniżej dwunastu lat ten film się nie nadaje.',
        'Зрителям младше двенадцати этот фильм не подходит.',
        'This film isn’t suitable for viewers under twelve.',
      ],
      [
        'Drodzy *widzowie*, po przerwie wracamy z prognozą pogody.',
        'Дорогие зрители, после перерыва мы вернёмся с прогнозом погоды.',
        'Dear viewers, we’ll be back with the weather after the break.',
      ],
      [
        'Magik pożyczył od *widza* banknot, a ten do dziś czeka na zwrot.',
        'Фокусник взял у зрителя купюру, и тот до сих пор ждёт, когда её вернут.',
        'The magician borrowed a note from a spectator, who’s still waiting to get it back.',
      ],
    ],
    [
      ['*widzowie* przed telewizorami', 'телезрители', 'viewers at home'],
      ['przyciągnąć *widzów*', 'привлечь зрителей', 'to draw an audience'],
    ],
    [
      'Зритель – widz, а «вид» из окна – widok. Во множественном числе – widzowie.',
      'A viewer is widz, and the view from a window is widok.',
    ]
  ),
  przedstawienie: page(
    [
      'To, co aktorzy pokazują na scenie przed publicznością.',
      'То, что актёры показывают на сцене, чаще всего так говорят о театре.',
      'What actors put on a stage for an audience.',
    ],
    [
      ['szkolne *przedstawienie*', 'школьный спектакль', 'a school play'],
      ['bilety na *przedstawienie*', 'билеты на спектакль', 'tickets for the show'],
      ['przed *przedstawieniem*', 'перед спектаклем', 'before the performance'],
      ['w trakcie *przedstawienia*', 'во время спектакля', 'during the show'],
      ['grać w *przedstawieniu*', 'играть в спектакле', 'to act in a play'],
      ['dwa *przedstawienia* dziennie', 'два спектакля в день', 'two shows a day'],
    ],
    [
      [
        '*Przedstawienie* zaczyna się o siódmej, spóźnionych nie wpuszczają.',
        'Спектакль начинается в семь, опоздавших не пускают.',
        'The show starts at seven, and latecomers aren’t let in.',
      ],
      [
        'Po *przedstawieniu* dzieci nie chciały zdjąć wąsów i tak poszły spać.',
        'После спектакля дети не захотели снимать усы и так и легли спать.',
        'After the show the children refused to take off their moustaches and went to bed in them.',
      ],
      [
        'Na *przedstawieniu* kukiełkowym najgłośniej śmiali się dziadkowie.',
        'На кукольном спектакле громче всех смеялись дедушки и бабушки.',
        'At the puppet show it was the grandparents who laughed loudest.',
      ],
    ],
    [
      ['*przedstawienie* kukiełkowe', 'кукольный спектакль', 'a puppet show'],
      [
        'zrobić z czegoś *przedstawienie*',
        'устроить из чего-то целый спектакль',
        'to make a scene over something',
      ],
    ],
    [
      '«Не имею представления» – это не przedstawienie, а nie mam pojęcia. Przedstawienie – это прежде всего спектакль.',
      '“I have no idea” is nie mam pojęcia. Przedstawienie is mainly a show.',
    ]
  ),
  wystąpić: page(
    [
      'Wyjść przed ludzi i coś zaśpiewać, zagrać albo powiedzieć.',
      'Выйти к публике: спеть, сыграть или что-то сказать.',
      'To get up in front of people and sing, play or say something.',
    ],
    [
      ['*wystąpić* w filmie', 'сняться в фильме', 'to appear in a film'],
      ['*wystąpi* chór ze szkoły', 'выступит школьный хор', 'the school choir will perform'],
      ['*występuję* pierwszy raz', 'я выступаю впервые', 'it’s my first time performing'],
      ['*wystąpiła* w radiu', 'она выступила на радио', 'she spoke on the radio'],
      ['nie chcę *występować*', 'не хочу выступать', 'I don’t want to perform'],
    ],
    [
      [
        'Karolina ma *wystąpić* na konferencji i od tygodnia mówi do lustra.',
        'Каролине предстоит выступить на конференции, и она уже неделю разговаривает с зеркалом.',
        'Karolina is due to speak at a conference and has been talking to the mirror all week.',
      ],
      [
        'W naszym domu kultury często *występują* młode zespoły.',
        'В нашем доме культуры часто выступают молодые группы.',
        'Young bands often play at our community centre.',
      ],
      [
        'Dzejson *wystąpił* w przebraniu pirata i nawet fryzjerki go nie poznały.',
        'Джейсон выступил в костюме пирата, и его не узнали даже коллеги по салону.',
        'Dzejson performed dressed as a pirate, and even the salon staff didn’t recognise him.',
      ],
    ],
    [
      ['*wystąpić* na scenie', 'выступить на сцене', 'to perform on stage'],
      ['*wystąpić* o dofinansowanie', 'подать заявку на финансирование', 'to apply for funding'],
    ],
    [
      'Wystąpić o что-то – это официально попросить: wystąpić o urlop, o zwrot pieniędzy.',
      'Wystąpić o something means to apply for it formally: leave, a refund, a grant.',
    ]
  ),
  oklaski: page(
    [
      'Klaskanie ludzi, którym się coś podobało.',
      'Хлопки в ладоши, когда людям понравилось.',
      'The clapping of people who liked what they saw or heard.',
    ],
    [
      ['głośne *oklaski*', 'громкие аплодисменты', 'loud applause'],
      ['burza *oklasków*', 'буря аплодисментов', 'a storm of applause'],
      [
        'zejść ze sceny przy *oklaskach*',
        'уйти со сцены под аплодисменты',
        'to leave the stage to applause',
      ],
      ['nagrodzić *oklaskami*', 'наградить аплодисментами', 'to applaud somebody'],
      [
        'podziękować za *oklaski*',
        'поблагодарить за аплодисменты',
        'to thank people for the applause',
      ],
    ],
    [
      [
        'Prosimy o gorące *oklaski* dla naszych kucharzy.',
        'Бурные аплодисменты нашим поварам, пожалуйста.',
        'A warm round of applause for our cooks, please.',
      ],
      [
        'Profesor skończył wykład, dostał *oklaski* i mówił jeszcze dwadzieścia minut.',
        'Профессор закончил лекцию, сорвал аплодисменты и говорил ещё двадцать минут.',
        'The professor finished his lecture, got his applause and talked for another twenty minutes.',
      ],
      [
        'Dziecko usłyszało *oklaski* i postanowiło, że od dziś śpiewa codziennie.',
        'Ребёнок услышал аплодисменты и решил, что теперь будет петь каждый день.',
        'The child heard the applause and decided to sing every day from now on.',
      ],
    ],
    [
      ['gromkie *oklaski*', 'бурные аплодисменты', 'thunderous applause'],
      ['*oklaski* na stojąco', 'овация стоя', 'a standing ovation'],
    ],
    [
      'Аплодировать кому-то – bić komuś brawo или klaskać; само слово oklaski бывает только во множественном числе.',
      'To applaud somebody is bić komuś brawo. Oklaski is only plural.',
    ]
  ),
  reżyser: page(
    [
      'Osoba, która mówi aktorom, jak grać, i odpowiada za cały film.',
      'Человек, который говорит актёрам, как играть, и отвечает за весь фильм.',
      'The person who tells the actors how to play it and answers for the whole film.',
    ],
    [
      ['znany *reżyser*', 'известный режиссёр', 'a well-known director'],
      ['film młodego *reżysera*', 'фильм молодого режиссёра', 'a film by a young director'],
      ['rozmowa z *reżyserem*', 'разговор с режиссёром', 'a talk with the director'],
      ['nagroda dla *reżysera*', 'награда режиссёру', 'an award for the director'],
      ['dwaj *reżyserzy*', 'два режиссёра', 'two directors'],
    ],
    [
      [
        'Po seansie będzie można zadać *reżyserowi* kilka pytań.',
        'После сеанса можно будет задать режиссёру несколько вопросов.',
        'After the screening you can put a few questions to the director.',
      ],
      [
        'Teodor byłby dobrym *reżyserem*, bo nawet spontaniczne sceny ma w tabeli.',
        'Из Теодора вышел бы хороший режиссёр: даже импровизации у него расписаны в таблице.',
        'Teodor would make a good director, as even his spontaneous scenes are in a spreadsheet.',
      ],
      [
        '*Reżyser* szukał do filmu starego tramwaju i znalazł go na naszej pętli.',
        'Режиссёр искал для фильма старый трамвай и нашёл его на нашем кольце.',
        'The director was looking for an old tram and found it at our terminus.',
      ],
    ],
    [
      ['*reżyser* teatralny', 'театральный режиссёр', 'a theatre director'],
      ['*reżyser* filmowy', 'кинорежиссёр', 'a film director'],
    ],
    [
      'Ударение не как в русском: re-ŻY-ser, на предпоследнем слоге. А директор фирмы – dyrektor.',
      'The stress is on the middle syllable: re-ŻY-ser. A company director is dyrektor.',
    ]
  ),
  powieść: page(
    [
      'Długa książka z wymyśloną historią i wieloma bohaterami.',
      'Большая книга с выдуманной историей, которая читается не за один вечер.',
      'A long book with an invented story, more than one evening’s reading.',
    ],
    [
      ['długa *powieść*', 'длинный роман', 'a long novel'],
      ['autor tej *powieści*', 'автор этого романа', 'the author of this novel'],
      ['film na podstawie *powieści*', 'фильм по роману', 'a film based on a novel'],
      ['w jego *powieściach*', 'в его романах', 'in his novels'],
      ['zajęty nową *powieścią*', 'поглощённый новым романом', 'busy with a new novel'],
      ['pięć *powieści* na urlop', 'пять романов в отпуск', 'five novels for the holiday'],
    ],
    [
      [
        'Czytasz teraz jakąś dobrą *powieść*, którą mogłabym potem pożyczyć?',
        'Читаешь сейчас какой-нибудь хороший роман, который можно взять почитать?',
        'Are you reading a good novel I could borrow?',
      ],
      [
        'W tej *powieści* kryminalnej winny jest ogrodnik i wiadomo to już z okładki.',
        'В этом детективе виноват садовник, и это понятно уже по обложке.',
        'In this crime novel the gardener did it, and you can tell from the cover.',
      ],
      [
        'Profesor pisze *powieść* i na razie ma świetny tytuł.',
        'Профессор пишет роман и пока что придумал отличное название.',
        'The professor is writing a novel and so far has a great title.',
      ],
    ],
    [
      ['*powieść* kryminalna', 'детективный роман', 'a crime novel'],
      ['*powieść* w odcinkach', 'роман с продолжением', 'a serialised novel'],
    ],
    [
      'Powieść – это роман, а не «повесть». Польское же romans – любовный роман или интрижка.',
      'A novel is powieść. A romans is a love affair or a romance.',
    ]
  ),
  opowiadanie: page(
    [
      'Krótka historia, którą da się przeczytać za jednym razem.',
      'Короткая проза, которую читают в один присест.',
      'A short piece of fiction you can read in one go.',
    ],
    [
      ['krótkie *opowiadanie*', 'короткий рассказ', 'a short story'],
      ['zbiór *opowiadań*', 'сборник рассказов', 'a collection of stories'],
      ['bohater *opowiadania*', 'герой рассказа', 'the hero of the story'],
      ['w tym *opowiadaniu*', 'в этом рассказе', 'in this story'],
      ['konkurs na *opowiadanie*', 'конкурс на лучший рассказ', 'a short story competition'],
    ],
    [
      [
        'Na jutro mamy przeczytać *opowiadanie* i zapisać trzy pytania.',
        'К завтрашнему дню надо прочитать рассказ и записать три вопроса.',
        'For tomorrow we have to read a story and write down three questions.',
      ],
      [
        'W tym zbiorze każde *opowiadanie* kończy się na przystanku.',
        'В этом сборнике каждый рассказ заканчивается на остановке.',
        'Every story in this collection ends at a bus stop.',
      ],
      [
        'Babcia wysłała *opowiadanie* na konkurs i wygrała toster.',
        'Бабушка отправила рассказ на конкурс и выиграла тостер.',
        'Grandma entered a story in a competition and won a toaster.',
      ],
    ],
    [
      ['*opowiadanie* kryminalne', 'детективный рассказ', 'a detective story'],
      ['*opowiadanie* dla dzieci', 'рассказ для детей', 'a children’s story'],
    ]
  ),
  wiersz: page(
    [
      'Krótki utwór pisany wersami, często z rymami.',
      'Короткий текст в стихах, часто с рифмой. Им же называют и одну строчку.',
      'A short piece written in lines, often rhymed. The word also means a single line of text.',
    ],
    [
      ['nauczyć się *wiersza*', 'выучить стихотворение', 'to learn a poem'],
      ['tomik *wierszy*', 'сборник стихов', 'a book of poems'],
      ['mówić *wierszem*', 'говорить стихами', 'to speak in verse'],
      ['w tym *wierszu*', 'в этом стихотворении', 'in this poem'],
      ['czytać dzieciom *wiersze*', 'читать детям стихи', 'to read poems to children'],
    ],
    [
      [
        'Na swoich imieninach dziadek zawsze mówi ten sam *wiersz*, a kończymy go wszyscy chórem.',
        'На своих именинах дедушка всегда читает одно и то же стихотворение, а конец мы все подхватываем хором.',
        'On his name day Grandad always recites the same poem, and we all join in at the end.',
      ],
      [
        'Proszę przeczytać drugi *wiersz* od góry, tam jest błąd.',
        'Прочтите, пожалуйста, вторую строку сверху, там ошибка.',
        'Please read the second line from the top, there’s a mistake in it.',
      ],
      [
        'Profesor zna sto *wierszy* na pamięć i żadnego numeru telefonu.',
        'Профессор знает наизусть сто стихотворений и ни одного номера телефона.',
        'The professor knows a hundred poems by heart and not one phone number.',
      ],
    ],
    [
      ['recytować *wiersz*', 'читать стихотворение наизусть', 'to recite a poem'],
      ['biały *wiersz*', 'белый стих', 'blank verse'],
    ],
    [
      'Wiersz – это и стихотворение, и строка текста: w drugim wierszu – во второй строке.',
      'Wiersz is both a poem and a line of text: w drugim wierszu means in the second line.',
    ]
  ),
  pisarz: page(
    [
      'Ktoś, kto pisze powieści albo opowiadania.',
      'Тот, кто пишет книги, чаще всего прозу.',
      'Someone who writes books, usually fiction.',
    ],
    [
      ['ulubiony *pisarz*', 'любимый писатель', 'a favourite writer'],
      ['dom znanego *pisarza*', 'дом известного писателя', 'a famous writer’s house'],
      ['spotkanie z *pisarzem*', 'встреча с писателем', 'a meeting with an author'],
      ['polscy *pisarze*', 'польские писатели', 'Polish writers'],
      [
        'nagroda dla młodych *pisarzy*',
        'премия для молодых писателей',
        'a prize for young writers',
      ],
    ],
    [
      [
        'Kto jest twoim ulubionym *pisarzem* i od czego mam zacząć?',
        'Кто твой любимый писатель и с чего мне начать?',
        'Who’s your favourite writer, and where should I start?',
      ],
      [
        'W bibliotece było spotkanie z *pisarzem*, a na koniec ciasto.',
        'В библиотеке была встреча с писателем, а в конце пирог.',
        'There was an evening with an author at the library, with cake at the end.',
      ],
      [
        '*Pisarz* podpisał mi książkę i pomylił moje imię, więc teraz jest jeszcze cenniejsza.',
        'Писатель подписал мне книгу и перепутал моё имя, так что теперь она ещё ценнее.',
        'The writer signed my book and got my name wrong, so now it’s even more precious.',
      ],
    ],
    [
      ['*pisarz* dla dzieci', 'детский писатель', 'a children’s writer'],
      ['początkujący *pisarz*', 'начинающий писатель', 'a budding writer'],
    ],
    [
      'Не путать с «писарем», который переписывал бумаги: pisarz – это писатель.',
      'It doesn’t mean a clerk or scribe: a pisarz is an author.',
    ]
  ),
  bohater: page(
    [
      'Ktoś bardzo odważny. Albo postać, o której jest książka czy film.',
      'Смельчак, а также персонаж книги или фильма, вокруг которого всё крутится.',
      'A very brave person, or the character a book or film is about.',
    ],
    [
      ['główny *bohater*', 'главный герой', 'the main character'],
      ['przygody *bohatera*', 'приключения героя', 'the hero’s adventures'],
      ['kibicować *bohaterowi*', 'болеть за героя', 'to root for the hero'],
      ['zrobić z kogoś *bohatera*', 'сделать из кого-то героя', 'to make a hero of somebody'],
      ['*bohaterowie* serialu', 'герои сериала', 'the characters in the series'],
    ],
    [
      [
        'Strażak, który zdjął kota z drzewa, został *bohaterem* całej ulicy.',
        'Пожарный, снявший кота с дерева, стал героем всей улицы.',
        'The firefighter who got the cat down became the hero of the whole street.',
      ],
      [
        'Nie lubię, kiedy *bohaterowie* mogliby po prostu porozmawiać, a tego nie robią.',
        'Не люблю, когда герои могли бы просто поговорить, но не делают этого.',
        'I hate it when the characters could simply talk and don’t.',
      ],
      [
        'Pan Rudek został *bohaterem* wieczoru, bo jako jedyny miał korkociąg.',
        'Рудек стал героем вечера: штопор оказался только у него.',
        'Rudek was the hero of the evening, being the only one with a corkscrew.',
      ],
    ],
    [
      ['*bohater* narodowy', 'национальный герой', 'a national hero'],
      ['*bohater* drugoplanowy', 'второстепенный персонаж', 'a supporting character'],
    ],
    [
      'Bohater – это герой, а не богач: богатый по-польски bogaty.',
      'A bohater is a hero. Rich is bogaty, despite the similar sound.',
    ]
  ),
  tytuł: page(
    [
      'Nazwa książki, filmu albo piosenki. Także to, co zdobywa mistrz.',
      'Как называется книга, фильм или песня. А ещё то, что получает чемпион.',
      'The name of a book, film or song, and also what a champion wins.',
    ],
    [
      ['długi *tytuł*', 'длинное название', 'a long title'],
      ['bez *tytułu*', 'без названия', 'untitled'],
      ['pod *tytułem*', 'под названием', 'entitled'],
      ['zdobyć *tytuł* mistrza', 'завоевать титул чемпиона', 'to win the champion’s title'],
      ['mylić *tytuły*', 'путать названия', 'to mix up titles'],
    ],
    [
      [
        'Jaki *tytuł* miał ten serial o lekarzach z małego miasta?',
        'Как назывался тот сериал о врачах из маленького города?',
        'What was that series about small-town doctors called?',
      ],
      [
        'Szarlotka szuka *tytułu* dla swojej książki z przepisami, na razie ma „Ciasta”.',
        'Шарлотка ищет название для своей книги рецептов, пока есть только «Пироги».',
        'Szarlotka is looking for a title for her recipe book, and so far has “Cakes”.',
      ],
      [
        'W bibliotece nie mogli znaleźć książki, bo pamiętałem tylko, że *tytuł* był niebieski.',
        'В библиотеке не могли найти книгу: я помнил только, что название было синее.',
        'The library couldn’t find the book, as all I remembered was that the title was blue.',
      ],
    ],
    [
      ['*tytuł* naukowy', 'учёное звание', 'an academic title'],
      ['*tytułem* wstępu', 'в качестве вступления', 'by way of introduction'],
    ],
    [
      'Название книги или фильма – tytuł, а название улицы, фирмы или города – nazwa.',
      'A book or film has a tytuł, but a street, firm or town has a nazwa.',
    ]
  ),
  okładka: page(
    [
      'Zewnętrzna część książki, zeszytu albo płyty.',
      'То, что снаружи у книги, тетради или пластинки.',
      'The outside of a book, an exercise book or a record.',
    ],
    [
      ['twarda *okładka*', 'твёрдая обложка', 'a hard cover'],
      ['zdjęcie na *okładce*', 'фото на обложке', 'a picture on the cover'],
      ['zmienić *okładkę*', 'сменить обложку', 'to change the cover'],
      ['nie oceniaj po *okładce*', 'не суди по обложке', 'don’t judge by the cover'],
      [
        'zeszyt z niebieską *okładką*',
        'тетрадь с синей обложкой',
        'an exercise book with a blue cover',
      ],
    ],
    [
      [
        'Wolisz wydanie w miękkiej *okładce* czy w twardej?',
        'Тебе издание в мягкой обложке или в твёрдой?',
        'Would you like the paperback or the hardback?',
      ],
      [
        'Bociana jest na *okładce* programu i wzięła do domu czterdzieści egzemplarzy.',
        'Бочана попала на обложку программки и унесла домой сорок экземпляров.',
        'Bociana is on the cover of the programme and took forty copies home.',
      ],
      [
        'Dziecko narysowało na *okładce* słońce, więc książka z biblioteki jest już nasza.',
        'Ребёнок нарисовал на обложке солнце, так что библиотечная книга теперь наша.',
        'The child drew a sun on the cover, so the library book is now ours.',
      ],
    ],
    [
      ['w twardej *okładce*', 'в твёрдом переплёте', 'in hardback'],
      ['trafić na *okładkę*', 'попасть на обложку', 'to make the cover'],
    ],
    [
      'Обложка – okładka, а похожее okład – это компресс.',
      'A cover is okładka. The similar okład is a compress.',
    ]
  ),
  tłumacz: page(
    [
      'Ktoś, kto przekłada teksty albo rozmowy na inny język.',
      'Тот, кто переводит тексты или разговоры с языка на язык.',
      'Someone who turns writing or speech into another language.',
    ],
    [
      ['*tłumacz* przysięgły', 'присяжный переводчик', 'a sworn translator'],
      ['poszukać *tłumacza*', 'поискать переводчика', 'to look for a translator'],
      [
        'rozmawiać przez *tłumacza*',
        'говорить через переводчика',
        'to speak through an interpreter',
      ],
      ['zapłacić *tłumaczowi*', 'заплатить переводчику', 'to pay the translator'],
      ['praca dla *tłumaczy*', 'работа для переводчиков', 'work for translators'],
    ],
    [
      [
        'Do urzędu akt urodzenia musi przełożyć *tłumacz* przysięgły.',
        'Для учреждения свидетельство о рождении должен перевести присяжный переводчик.',
        'For the office, your birth certificate has to be translated by a sworn translator.',
      ],
      [
        'Karolina rozmawiała z gościem bez *tłumacza*, głównie za pomocą uśmiechu.',
        'Каролина говорила с гостем без переводчика, в основном с помощью улыбки.',
        'Karolina talked to the guest without an interpreter, mostly by smiling.',
      ],
      [
        'Aplikacja to kiepski *tłumacz*: zamek w kurtce zamieniła w pałac.',
        'Приложение – плохой переводчик: молния на куртке у него превратилась в замок.',
        'The app is a poor translator: it turned the zip on my jacket into a castle.',
      ],
    ],
    [
      ['*tłumacz* symultaniczny', 'синхронный переводчик', 'a simultaneous interpreter'],
      ['biuro *tłumaczy*', 'бюро переводов', 'a translation agency'],
    ],
    [
      'Глагол tłumaczyć значит не только «переводить», но и «объяснять»: wytłumacz mi – объясни мне.',
      'The verb tłumaczyć also means “to explain”: wytłumacz mi is “explain it to me”.',
    ]
  ),
  malarz: page(
    [
      'Ktoś, kto maluje obrazy. Albo ściany w twoim mieszkaniu.',
      'Тот, кто пишет картины. А также тот, кто красит стены в квартире.',
      'Someone who paints pictures, or the walls of your flat.',
    ],
    [
      ['słynny *malarz*', 'знаменитый художник', 'a famous painter'],
      ['obrazy tego *malarza*', 'картины этого художника', 'this painter’s pictures'],
      ['pozować *malarzowi*', 'позировать художнику', 'to sit for a painter'],
      [
        'umówić się z *malarzem*',
        'договориться с маляром',
        'to arrange a visit from the decorator',
      ],
      [
        '*malarze* skończyli kuchnię',
        'маляры закончили кухню',
        'the decorators have finished the kitchen',
      ],
    ],
    [
      [
        'Ten *malarz* sprzedał w tym roku jeden obraz, i to sąsiadowi.',
        'Этот художник за год продал одну картину, да и ту соседу.',
        'This painter has sold just one picture this year, and that to a neighbour.',
      ],
      [
        'Zna pani dobrego *malarza*? Chcemy odświeżyć salon.',
        'Вы не знаете хорошего маляра? Мы хотим освежить гостиную.',
        'Do you know a good decorator? We want to freshen up the living room.',
      ],
      [
        '*Malarze* wyszli na chwilę w środę, a drabina nadal stoi w przedpokoju.',
        'В среду маляры вышли на минутку, а стремянка так и стоит в прихожей.',
        'The painters popped out on Wednesday, and the ladder is still in the hall.',
      ],
    ],
    [
      ['*malarz* pokojowy', 'маляр', 'a house painter'],
      ['*malarz* portrecista', 'художник-портретист', 'a portrait painter'],
    ],
    [
      'Художник картин и маляр по-польски одно слово: malarz. Маляр уточняют: malarz pokojowy.',
      'One word covers both the artist and the decorator. To be clear, the latter is malarz pokojowy.',
    ]
  ),
  obraz: page(
    [
      'To, co namalował malarz. Tak samo mówi się o widoku na ekranie.',
      'Полотно художника. Так же называют и картинку на экране.',
      'What a painter makes. It’s also the picture on a screen.',
    ],
    [
      ['piękny *obraz*', 'красивая картина', 'a beautiful painting'],
      ['rama od *obrazu*', 'рама от картины', 'a picture frame'],
      ['stać przed *obrazem*', 'стоять перед картиной', 'to stand in front of a painting'],
      ['na tym *obrazie*', 'на этой картине', 'in this painting'],
      ['kolekcja *obrazów*', 'коллекция картин', 'a collection of paintings'],
    ],
    [
      [
        'Na tym *obrazie* widać nasz rynek sto lat temu.',
        'На этой картине – наша рыночная площадь сто лет назад.',
        'This painting shows our market square a hundred years ago.',
      ],
      [
        'Telewizor ma dźwięk, ale nie ma *obrazu*, więc pan Rudek słucha meczu.',
        'У телевизора есть звук, но нет картинки, так что Рудек слушает матч.',
        'The TV has sound but no picture, so Rudek is listening to the match.',
      ],
      [
        'Proszę nie dotykać *obrazów*, nawet tych, które wyglądają na mokre.',
        'Просим не трогать картины, даже те, что выглядят ещё мокрыми.',
        'Please don’t touch the paintings, even the ones that look wet.',
      ],
    ],
    [
      ['*obraz* olejny', 'картина маслом', 'an oil painting'],
      ['powiesić *obraz*', 'повесить картину', 'to hang a picture'],
    ],
    [
      'Obraz – это картина или изображение. «Образ жизни» – styl życia, а образ героя в книге – postać.',
      'Obraz is a picture. A way of life is styl życia, and a figure in a book is postać.',
    ]
  ),
  rzeźba: page(
    [
      'Figura z kamienia, drewna albo metalu, którą można obejść dookoła.',
      'Фигура из камня, дерева или металла, которую можно обойти кругом.',
      'A figure in stone, wood or metal that you can walk all round.',
    ],
    [
      ['drewniana *rzeźba*', 'деревянная скульптура', 'a wooden sculpture'],
      ['autor *rzeźby*', 'автор скульптуры', 'the sculptor of the piece'],
      ['spotkajmy się pod *rzeźbą*', 'встретимся у скульптуры', 'let’s meet by the sculpture'],
      ['ogród pełen *rzeźb*', 'сад, полный скульптур', 'a garden full of sculptures'],
      ['przyglądać się *rzeźbie*', 'разглядывать скульптуру', 'to look closely at a sculpture'],
    ],
    [
      [
        'Przed biblioteką postawili nową *rzeźbę* i nikt nie wie, co przedstawia.',
        'Перед библиотекой поставили новую скульптуру, и никто не знает, что она изображает.',
        'They’ve put a new sculpture outside the library, and no one knows what it shows.',
      ],
      [
        'Ta *rzeźba* z lodu ma czas do południa.',
        'У этой ледяной скульптуры есть время только до полудня.',
        'This ice sculpture has until noon.',
      ],
      [
        'W parku są trzy *rzeźby* i na każdej siedzi gołąb.',
        'В парке три скульптуры, и на каждой сидит голубь.',
        'There are three sculptures in the park, each with a pigeon on it.',
      ],
    ],
    [
      ['*rzeźba* z drewna', 'скульптура из дерева', 'a wood carving'],
      ['*rzeźba* terenu', 'рельеф местности', 'the lie of the land'],
    ]
  ),
  wystawa: page(
    [
      'Miejsce, gdzie pokazują obrazy albo inne rzeczy. Też okno sklepu.',
      'Показ картин или других вещей для публики. А ещё витрина магазина.',
      'A display of pictures or other things for the public, or a shop window.',
    ],
    [
      ['nowa *wystawa*', 'новая выставка', 'a new exhibition'],
      ['bilet na *wystawę*', 'билет на выставку', 'a ticket for the exhibition'],
      ['na *wystawie* sklepu', 'в витрине магазина', 'in the shop window'],
      ['otwarcie *wystawy*', 'открытие выставки', 'the opening of an exhibition'],
      ['chodzić po *wystawach*', 'ходить по выставкам', 'to go round exhibitions'],
    ],
    [
      [
        'Ta *wystawa* jest czynna do końca marca, codziennie oprócz poniedziałków.',
        'Эта выставка открыта до конца марта, ежедневно, кроме понедельника.',
        'The exhibition runs until the end of March, daily except Mondays.',
      ],
      [
        'Podobają mi się te buty z *wystawy*, tylko cena trochę mniej.',
        'Мне нравятся эти туфли на витрине, а вот цена не очень.',
        'I like those shoes in the window, the price not so much.',
      ],
      [
        'Teodor obejrzał *wystawę* zegarów i poprawił trzy, które się spóźniały.',
        'Теодор посмотрел выставку часов и подвёл три, которые отставали.',
        'Teodor visited a clock exhibition and set right the three that were slow.',
      ],
    ],
    [
      ['*wystawa* czasowa', 'временная выставка', 'a temporary exhibition'],
      ['urządzić *wystawę*', 'устроить выставку', 'to put on an exhibition'],
    ],
    [
      'Wystawa – это и выставка, и витрина: buty na wystawie стоят в окне магазина.',
      'Wystawa is also a shop window: buty na wystawie are shoes in the window.',
    ]
  ),
  stworzyć: page(
    [
      'Zrobić coś nowego, czego jeszcze nie było.',
      'Сделать что-то новое, чего раньше не было.',
      'To make something new that didn’t exist before.',
    ],
    [
      ['*stworzyć* coś od zera', 'создать что-то с нуля', 'to create something from scratch'],
      ['*stworzyli* nowy zespół', 'они создали новую команду', 'they set up a new team'],
      ['*tworzymy* razem gazetkę', 'мы вместе делаем газету', 'we make a newsletter together'],
      ['ona *tworzy* muzykę do filmów', 'она пишет музыку для фильмов', 'she composes film music'],
      ['*stwórz* silne hasło', 'придумай надёжный пароль', 'create a strong password'],
    ],
    [
      [
        'Chcemy *stworzyć* miejsce, gdzie sąsiedzi mogą wypić kawę i pogadać.',
        'Мы хотим создать место, где соседи смогут выпить кофе и поболтать.',
        'We want to create a place where neighbours can have coffee and a chat.',
      ],
      [
        'Dzieci *stworzyły* na korytarzu miasto z pudełek i nie da się przejść.',
        'Дети построили в коридоре город из коробок, и теперь не пройти.',
        'The children have made a city of boxes in the hall, and there’s no getting past.',
      ],
      [
        'Ten artysta *tworzy* tylko w nocy, a sąsiedzi znają każde jego dzieło ze słuchu.',
        'Этот художник творит только по ночам, и соседи знают все его работы на слух.',
        'This artist works only at night, so the neighbours know every piece by ear.',
      ],
    ],
    [
      ['*stworzyć* warunki', 'создать условия', 'to create the right conditions'],
      ['*tworzyć* parę', 'быть парой', 'to make a couple'],
    ],
    [
      'Завести аккаунт – założyć konto: так говорят чаще, чем stworzyć konto.',
      'To set up an account you usually say założyć konto.',
    ]
  ),
  dzieło: page(
    [
      'Coś ważnego, co ktoś stworzył: książka, obraz, symfonia.',
      'То, что кто-то создал: книга, картина, симфония. Слово торжественное.',
      'Something a person has created, a book, painting or symphony. It’s a solemn word.',
    ],
    [
      ['wybitne *dzieło*', 'выдающееся произведение', 'an outstanding work'],
      ['autor *dzieła*', 'автор произведения', 'the author of the work'],
      [
        'podziwiać czyjeś *dzieło*',
        'любоваться чьим-то творением',
        'to admire somebody’s handiwork',
      ],
      [
        'stać przed swoim *dziełem*',
        'стоять перед своим творением',
        'to stand before your own creation',
      ],
      ['zbiór *dzieł*', 'собрание сочинений', 'a collection of works'],
    ],
    [
      [
        'To najsłynniejsze *dzieło* tego kompozytora, na pewno je znasz.',
        'Это самое знаменитое произведение этого композитора, ты его точно знаешь.',
        'It’s this composer’s most famous work, you’re sure to know it.',
      ],
      [
        'Ten bałagan w kuchni to *dzieło* Szarlotki i dwóch kilogramów mąki.',
        'Этот разгром на кухне – дело рук Шарлотки и двух килограммов муки.',
        'This mess in the kitchen is the work of Szarlotka and two kilos of flour.',
      ],
      [
        'W tym muzeum wiszą *dzieła* malarzy z całej Europy.',
        'В этом музее висят работы художников со всей Европы.',
        'This museum has works by painters from all over Europe.',
      ],
    ],
    [
      ['*dzieło* sztuki', 'произведение искусства', 'a work of art'],
      ['*dzieło* przypadku', 'дело случая', 'a matter of chance'],
    ],
    [
      'Dzieło – не «дело»: дело – это sprawa. Зато «приступить к делу» – przystąpić do dzieła.',
      'Dzieło is a work, while a matter or a case is sprawa.',
    ]
  ),
  chór: page(
    [
      'Grupa ludzi, którzy śpiewają razem.',
      'Группа людей, поющих вместе.',
      'A group of people who sing together.',
    ],
    [
      ['szkolny *chór*', 'школьный хор', 'the school choir'],
      ['próba *chóru*', 'репетиция хора', 'choir practice'],
      ['zapisać się do *chóru*', 'записаться в хор', 'to join a choir'],
      ['śpiewać w *chórze*', 'петь в хоре', 'to sing in a choir'],
      ['odpowiedzieć *chórem*', 'ответить хором', 'to answer all together'],
      ['konkurs *chórów*', 'конкурс хоров', 'a choir competition'],
    ],
    [
      [
        '*Chór* spotyka się w środy o szóstej w sali obok biblioteki.',
        'Хор собирается по средам в шесть в зале рядом с библиотекой.',
        'The choir meets on Wednesdays at six in the room next to the library.',
      ],
      [
        'Bociana przyszła do *chóru* i po tygodniu reszta śpiewa już tylko w tle.',
        'Бочана пришла в хор, и через неделю остальные поют у неё на подпевках.',
        'Bociana joined the choir, and a week later the others are her backing singers.',
      ],
      [
        'Dzieci zapytane, kto chce lody, odpowiedziały *chórem*.',
        'Дети на вопрос, кто хочет мороженого, ответили хором.',
        'Asked who wanted ice cream, the children answered as one.',
      ],
    ],
    [
      ['*chór* mieszany', 'смешанный хор', 'a mixed choir'],
      ['dyrygent *chóru*', 'хормейстер', 'a choirmaster'],
    ],
    [
      'Пишется с ó, которое звучит как «у»: chór читается «хур».',
      'The ó sounds like oo, so chór is said roughly like “khoor”.',
    ]
  ),
  skrzypce: page(
    [
      'Mały instrument ze strunami, na którym gra się smyczkiem.',
      'Маленький струнный инструмент, на котором играют смычком.',
      'A small stringed instrument played with a bow.',
    ],
    [
      ['stare *skrzypce*', 'старая скрипка', 'an old violin'],
      ['futerał na *skrzypce*', 'футляр от скрипки', 'a violin case'],
      ['grać na *skrzypcach*', 'играть на скрипке', 'to play the violin'],
      [
        'wyjść na scenę ze *skrzypcami*',
        'выйти на сцену со скрипкой',
        'to walk on stage with a violin',
      ],
      ['dwoje *skrzypiec*', 'две скрипки', 'two violins'],
    ],
    [
      [
        'Moja siostra gra na *skrzypcach* od przedszkola.',
        'Моя сестра играет на скрипке с детского сада.',
        'My sister has played the violin since nursery school.',
      ],
      [
        'Dziadek trzyma *skrzypce* na szafie i mówi, że kiedyś do nich wróci.',
        'Дедушка держит скрипку на шкафу и говорит, что когда-нибудь к ней вернётся.',
        'Grandad keeps the violin on top of the wardrobe and says he’ll go back to it one day.',
      ],
      [
        'W tym zespole pierwsze *skrzypce* gra ktoś, kto przynosi kanapki.',
        'В этой группе первую скрипку играет тот, кто приносит бутерброды.',
        'In this band, first fiddle is played by whoever brings the sandwiches.',
      ],
    ],
    [
      ['grać pierwsze *skrzypce*', 'играть первую скрипку', 'to play first fiddle'],
      ['lekcje gry na *skrzypcach*', 'уроки игры на скрипке', 'violin lessons'],
    ],
    [
      'Скрипка одна, а слово во множественном числе: te skrzypce są nowe.',
      'One violin, yet the word is plural: te skrzypce są nowe.',
    ]
  ),
  recenzja: page(
    [
      'Tekst, w którym ktoś ocenia książkę, film albo przedstawienie.',
      'Текст, где кто-то оценивает книгу, фильм или спектакль.',
      'A piece of writing that judges a book, a film or a show.',
    ],
    [
      ['dobra *recenzja*', 'хорошая рецензия', 'a good review'],
      ['autor *recenzji*', 'автор рецензии', 'the writer of the review'],
      ['napisać *recenzję*', 'написать рецензию', 'to write a review'],
      ['film z kiepskimi *recenzjami*', 'фильм с плохими отзывами', 'a film with poor reviews'],
      ['nie czytam *recenzji*', 'я не читаю рецензии', 'I don’t read reviews'],
    ],
    [
      [
        'Przed kinem zawsze czytam *recenzje*, ale i tak idę na to, co grają najwcześniej.',
        'Перед кино я всегда читаю отзывы, а потом всё равно иду на самый ранний сеанс.',
        'I always read the reviews before the cinema, then go to whatever’s on first.',
      ],
      [
        'Karolina przeczytała na antenie *recenzję* i od razu zadzwonił autor.',
        'Каролина прочитала в эфире рецензию, и тут же позвонил автор.',
        'Karolina read a review on air, and the author phoned straight away.',
      ],
      [
        'W *recenzji* napisali, że dekoracje były świetne, a o aktorach ani słowa.',
        'В рецензии написали, что декорации отличные, а об актёрах ни слова.',
        'The review said the set was superb and not a word about the actors.',
      ],
    ],
    [
      ['pochlebna *recenzja*', 'хвалебный отзыв', 'a favourable review'],
      ['zebrać dobre *recenzje*', 'получить хорошие отзывы', 'to get good reviews'],
    ]
  ),
  kurtyna: page(
    [
      'Ciężki materiał przed sceną w teatrze. Idzie w górę na początku i opada na końcu.',
      'Тяжёлая ткань перед сценой в театре. Поднимается в начале и опускается в конце.',
      'The heavy cloth in front of a theatre stage. It goes up at the start and comes down at the end.',
    ],
    [
      ['*kurtyna* w górę!', 'поднять занавес!', 'curtain up!'],
      ['czekać za *kurtyną*', 'ждать за занавесом', 'to wait behind the curtain'],
      ['opuścić *kurtynę*', 'опустить занавес', 'to lower the curtain'],
      [
        'zza *kurtyny* słychać śmiech',
        'из-за занавеса слышен смех',
        'you can hear laughter from behind the curtain',
      ],
      ['haft na *kurtynie*', 'вышивка на занавесе', 'the embroidery on the curtain'],
    ],
    [
      [
        '*Kurtyna* idzie w górę o dziewiętnastej, spóźnieni wchodzą dopiero po przerwie.',
        'Занавес поднимается в семь вечера, опоздавших пускают только после антракта.',
        'The curtain goes up at seven, and latecomers are let in only after the interval.',
      ],
      [
        'Za *kurtyną* ekipa zmienia dekoracje przed drugim aktem.',
        'За занавесом рабочие сцены меняют декорации перед вторым актом.',
        'Behind the curtain the crew is changing the set for the second act.',
      ],
      [
        'Bociana tak długo się kłaniała, że *kurtyna* opadła jej na suknię.',
        'Бочана кланялась так долго, что занавес опустился ей на платье.',
        'Bociana took so long over her bows that the curtain came down on her dress.',
      ],
    ],
    [
      ['*kurtyna* opada', 'занавес опускается', 'the curtain falls'],
      ['żelazna *kurtyna*', 'железный занавес', 'the Iron Curtain'],
    ],
    [
      'Дома на окнах – zasłony (плотные) и firanki (тюль), а kurtyna висит в театре.',
      'The curtains at home are zasłony, and the net ones are firanki. A kurtyna hangs in a theatre.',
    ]
  ),
};
