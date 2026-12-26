import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  egzamin: page(
    [
      'Ktoś pyta, ty odpowiadasz, a na końcu wiadomo, ile naprawdę umiesz.',
      'Тебя спрашивают, ты отвечаешь, а в конце ясно, сколько ты знаешь на самом деле.',
      'Somebody asks, you answer, and in the end it’s clear how much you really know.',
    ],
    [
      ['trudny *egzamin*', 'трудный экзамен', 'a difficult exam'],
      ['uczyć się do *egzaminu*', 'готовиться к экзамену', 'to study for an exam'],
      ['stres przed *egzaminem*', 'волнение перед экзаменом', 'nerves before an exam'],
      ['spotkać się po *egzaminie*', 'встретиться после экзамена', 'to meet after the exam'],
      ['w czerwcu mam trzy *egzaminy*', 'в июне у меня три экзамена', 'I have three exams in June'],
    ],
    [
      [
        '*Egzamin* z polskiego ma kilka części, a najdłuższa to czekanie na korytarzu.',
        'В экзамене по польскому несколько частей, и самая длинная – ожидание в коридоре.',
        'The Polish exam has several parts, and the longest is waiting in the corridor.',
      ],
      [
        'Po *egzaminie* wszyscy porównują odpowiedzi i psują sobie humor na cały wieczór.',
        'После экзамена все сравнивают ответы и портят себе настроение на весь вечер.',
        'After the exam everybody compares answers and ruins their own mood for the whole evening.',
      ],
      [
        'Na *egzamin* proszę zabrać dowód i długopis, najlepiej taki, który pisze.',
        'На экзамен возьмите удостоверение личности и ручку, лучше такую, которая пишет.',
        'Please bring your ID and a pen to the exam, ideally one that writes.',
      ],
    ],
    [
      ['*egzamin* ustny', 'устный экзамен', 'an oral exam'],
      ['*egzamin* na prawo jazdy', 'экзамен на права', 'a driving test'],
      ['podejść do *egzaminu*', 'пойти сдавать экзамен', 'to take an exam'],
    ],
    [
      'Экзамен по чему-то – egzamin z czegoś: z historii, z polskiego. А «po» здесь значит «после»: po egzaminie.',
      'An exam in something takes z: egzamin z historii, z polskiego. And you study do egzaminu.',
    ]
  ),
  zdać: page(
    [
      'Dobrze odpowiedzieć na egzaminie i mieć go wreszcie za sobą.',
      'Успешно пройти экзамен и больше о нём не думать.',
      'To get through an exam successfully and never think about it again.',
    ],
    [
      ['*zdać* egzamin z polskiego', 'сдать экзамен по польскому', 'to pass a Polish exam'],
      ['na pewno *zdasz*', 'ты точно сдашь', 'you’ll pass for sure'],
      ['wszyscy *zdali*!', 'все сдали!', 'everybody passed!'],
      ['jutro *zdaję* matematykę', 'завтра я сдаю математику', 'I sit my maths exam tomorrow'],
      [
        'kto nie *zda*, wraca we wrześniu',
        'кто не сдаст, придёт снова в сентябре',
        'whoever doesn’t pass comes back in September',
      ],
    ],
    [
      [
        '*Zdawałam* trzy razy i trzy razy padał deszcz. Winny jest deszcz.',
        'Было три попытки, и все три раза шёл дождь. Виноват дождь.',
        'I took it three times, and it rained three times. I blame the rain.',
      ],
      [
        'Karolina obiecała babci, że *zda*, więc babcia już upiekła tort.',
        'Каролина пообещала бабушке, что сдаст, и бабушка уже испекла торт.',
        'Karolina promised Grandma she would pass, so Grandma has already baked a cake.',
      ],
      [
        'Połowa grupy *zdała* w czerwcu, a druga połowa zwiedza bibliotekę.',
        'Половина группы сдала в июне, а вторая половина осматривает библиотеку.',
        'Half the group passed in June, and the other half is touring the library.',
      ],
    ],
    [
      ['*zdać* maturę', 'сдать выпускные экзамены', 'to pass the school-leaving exams'],
      ['*zdać* za pierwszym razem', 'сдать с первого раза', 'to pass first time'],
      ['*zdać* sobie sprawę', 'осознать', 'to realise'],
    ],
    [
      'Zdawać – ещё не успех, а только попытка: zdawałem, ale nie zdałem. Об успехе говорят zdać: zdałem, zdałam.',
      'Zdawać only means to sit an exam: zdawałem, ale nie zdałem – I took it but didn’t pass. Success is zdać.',
    ]
  ),
  oblać: page(
    [
      'Nie zdać egzaminu. To słowo potoczne, ale zna je każdy student.',
      'Не сдать экзамен. Слово разговорное, но его знает каждый студент.',
      'Not to pass an exam. It’s informal, but every student knows it.',
    ],
    [
      ['*oblać* matematykę', 'завалить математику', 'to fail maths'],
      ['boję się, że *obleję*', 'боюсь, что провалюсь', 'I’m afraid I’ll fail'],
      ['pół grupy *oblało*', 'полгруппы провалилось', 'half the group failed'],
      [
        '*oblali* tylko dwaj studenci',
        'провалились только два студента',
        'only two students failed',
      ],
      ['zawsze *oblewa* teorię', 'всегда заваливает теорию', 'always fails the theory part'],
    ],
    [
      [
        'Karolina *oblała* egzamin na prawo jazdy, bo przepuściła wszystkich, także zaparkowane samochody.',
        'Каролина провалила экзамен на права, потому что пропустила всех, даже припаркованные машины.',
        'Karolina failed her driving test because she gave way to everybody, even the parked cars.',
      ],
      [
        'Jeśli *oblejesz*, możesz spróbować jeszcze raz za miesiąc.',
        'Если провалишь, можно попробовать ещё раз через месяц.',
        'If you fail, you can try again in a month.',
      ],
      [
        'Ten profesor nikogo nie *oblewa*, bo nie pamięta, kto był na egzaminie.',
        'Этот профессор никого не заваливает, потому что не помнит, кто был на экзамене.',
        'This professor never fails anybody, because he can’t remember who sat the exam.',
      ],
    ],
    [
      ['*oblać* egzamin', 'провалить экзамен', 'to fail an exam'],
      ['*oblać* kogoś wodą', 'облить кого-то водой', 'to pour water over somebody'],
    ],
    [
      'Этим же глаголом обливают водой. В письме в деканат лучше нейтральное nie zdać: nie zdałem egzaminu.',
      'Literally it means to pour liquid over something. In formal writing choose nie zdać: nie zdałem egzaminu.',
    ]
  ),
  ocena: page(
    [
      'Cyfra, którą nauczyciel stawia za twoją pracę. W szkole od jedynki do szóstki.',
      'Цифра, которую учитель ставит за работу. В польской школе – от единицы до шестёрки, и шестёрка лучше всех.',
      'The number a teacher gives for your work. Polish schools go from one to six, and six is the best.',
    ],
    [
      ['dobra *ocena*', 'хорошая оценка', 'a good mark'],
      ['praca bez *oceny*', 'работа без оценки', 'a piece of work without a mark'],
      ['dostać *ocenę* z historii', 'получить оценку по истории', 'to get a mark in history'],
      ['średnia *ocen*', 'средний балл', 'a grade average'],
      ['rozmawiać o *ocenach*', 'говорить об оценках', 'to talk about marks'],
    ],
    [
      [
        'Teodor prosi o *ocenę* nawet po umyciu naczyń.',
        'Теодор просит поставить ему оценку даже за помытую посуду.',
        'Teodor asks for a mark even after doing the dishes.',
      ],
      [
        'Kiedy rodzice pytają o *oceny*, syn nagle chce wynieść śmieci.',
        'Когда родители спрашивают об оценках, сын вдруг хочет вынести мусор.',
        'When his parents ask about his marks, the son suddenly wants to take the rubbish out.',
      ],
      [
        'Na końcową *ocenę* składają się prace domowe, projekt i egzamin.',
        'Итоговая оценка складывается из домашних заданий, проекта и экзамена.',
        'The final mark is made up of homework, a project and the exam.',
      ],
    ],
    [
      ['wystawić *ocenę*', 'поставить оценку', 'to give a mark'],
      ['*ocena* z polskiego', 'оценка по польскому', 'a mark in Polish'],
      ['*ocena* ryzyka', 'оценка рисков', 'a risk assessment'],
    ],
    [
      'Оценка по предмету – z, а не «po»: ocena z matematyki. В вузах лучшая оценка обычно пятёрка, а не шестёрка.',
      'A mark in a subject takes z: ocena z matematyki. At university the top mark is usually five, not six.',
    ]
  ),
  notatka: page(
    [
      'Kilka słów na kartce albo w telefonie, żeby nie musieć wszystkiego pamiętać.',
      'Пара слов на листке или в телефоне, чтобы не держать всё в голове. А notatki с лекции – это конспект.',
      'A few words on paper or in your phone, so that you don’t have to remember everything.',
    ],
    [
      ['krótka *notatka*', 'короткая заметка', 'a short note'],
      ['robić *notatki*', 'делать записи, конспектировать', 'to take notes'],
      ['zajrzeć do *notatek*', 'заглянуть в записи', 'to look at one’s notes'],
      ['zeszyt z *notatkami*', 'тетрадь с записями', 'a notebook full of notes'],
      [
        'w *notatkach* nic o tym nie ma',
        'в записях об этом ничего нет',
        'there’s nothing about it in the notes',
      ],
    ],
    [
      [
        'Karolina robi *notatki* w czterech kolorach, a potem szuka piątego.',
        'Каролина делает записи четырьмя цветами, а потом ищет пятый.',
        'Karolina takes notes in four colours and then looks for a fifth.',
      ],
      [
        'Znalazłem starą *notatkę*: „Pamiętaj!”. Nie wiem tylko, o czym.',
        'Нашлась старая заметка: «Не забудь!» Непонятно только, о чём.',
        'I found an old note: “Remember!” I just don’t know what.',
      ],
      [
        'Po zebraniu trzeba napisać krótką *notatkę* i wysłać ją całemu działowi.',
        'После собрания надо написать короткий отчёт и разослать его всему отделу.',
        'After the meeting you have to write a short memo and send it to the whole department.',
      ],
    ],
    [
      ['*notatki* z wykładu', 'конспект лекции', 'lecture notes'],
      ['*notatka* służbowa', 'служебная записка', 'an official memo'],
      ['*notatka* prasowa', 'заметка в газете', 'a short news item'],
    ],
    [
      'Конспект лекции – это notatki, всегда во множественном числе. Польское konspekt – план урока или статьи, а не записи студента.',
      'What you write down in a lecture is plural: notatki. A konspekt is an outline of a lesson or a text, not your notes.',
    ]
  ),
  wymowa: page(
    [
      'To, jak brzmi słowo, kiedy mówisz je głośno.',
      'То, как слово звучит вслух: звуки и ударение. В польском ударение почти всегда на предпоследнем слоге.',
      'How a word sounds when you say it aloud. In Polish the stress is almost always on the last syllable but one.',
    ],
    [
      ['dobra *wymowa*', 'хорошее произношение', 'good pronunciation'],
      ['uczyć się *wymowy*', 'учиться произношению', 'to learn pronunciation'],
      ['poprawić *wymowę*', 'улучшить произношение', 'to improve one’s pronunciation'],
      ['kłopot z *wymową*', 'трудности с произношением', 'trouble with pronunciation'],
      ['błędy w *wymowie*', 'ошибки в произношении', 'mistakes in pronunciation'],
    ],
    [
      [
        'W internetowym słowniku można posłuchać *wymowy* każdego słowa.',
        'В онлайн-словаре можно послушать произношение любого слова.',
        'In an online dictionary you can listen to the pronunciation of every word.',
      ],
      [
        'Bociana śpiewa po włosku z piękną *wymową* i nie rozumie ani słowa.',
        'Бочана поёт по-итальянски с прекрасным произношением и не понимает ни слова.',
        'Bociana sings in Italian with beautiful pronunciation and doesn’t understand a word.',
      ],
      [
        'Miesiąc ćwiczyłam *wymowę* „ś” i „sz”, a papuga nauczyła się w jeden dzień.',
        'На произношение «ś» и «sz» у меня ушёл месяц, а попугай научился за день.',
        'I practised the pronunciation of “ś” and “sz” for a month, and the parrot got it in a day.',
      ],
    ],
    [
      ['poprawna *wymowa*', 'правильное произношение', 'correct pronunciation'],
      ['*wymowa* i pisownia', 'произношение и написание', 'pronunciation and spelling'],
    ],
    [
      'Не путай с umowa – «договор» и rozmowa – «разговор». А выговор от начальника – nagana.',
      'Three words look alike: wymowa is pronunciation, umowa a contract and rozmowa a conversation.',
    ]
  ),
  słownik: page(
    [
      'Gruba książka albo aplikacja, w której sprawdzasz słowa.',
      'Толстая книга или приложение, где ищут слова: что они значат, как пишутся, как склоняются.',
      'A thick book or an app where you look words up: what they mean, how to spell them, how they change.',
    ],
    [
      ['gruby *słownik*', 'толстый словарь', 'a thick dictionary'],
      ['zajrzeć do *słownika*', 'заглянуть в словарь', 'to look in a dictionary'],
      ['czytać ze *słownikiem*', 'читать со словарём', 'to read with a dictionary'],
      ['nie ma tego w *słowniku*', 'этого нет в словаре', 'it isn’t in the dictionary'],
      ['półka ze *słownikami*', 'полка со словарями', 'a shelf of dictionaries'],
    ],
    [
      [
        'W *słowniku* pana Rudka brakuje tylko jednego słowa: „przepraszam”.',
        'В словаре Рудека не хватает только одного слова: «извините».',
        'Only one word is missing from Rudek’s vocabulary: “sorry”.',
      ],
      [
        'Kupiłam trzy *słowniki* i teraz mam trzy różne odpowiedzi.',
        'Куплено три словаря, и теперь у меня три разных ответа.',
        'I bought three dictionaries, and now I have three different answers.',
      ],
      [
        'Na egzaminie nie wolno korzystać ze *słownika* ani z telefonu.',
        'На экзамене нельзя пользоваться ни словарём, ни телефоном.',
        'You mustn’t use a dictionary or a phone in the exam.',
      ],
    ],
    [
      ['*słownik* polsko-rosyjski', 'польско-русский словарь', 'a Polish–Russian dictionary'],
      ['*słownik* ortograficzny', 'орфографический словарь', 'a spelling dictionary'],
      ['sprawdzić w *słowniku*', 'посмотреть в словаре', 'to look something up'],
    ],
    [
      'Слова, которые учат к уроку, – это słówka: Mam nauczyć się dwudziestu słówek. Słownik на дом не задают.',
      'The words you learn for a lesson are słówka: Mam nauczyć się dwudziestu słówek.',
    ]
  ),
  przetłumaczyć: page(
    [
      'Powiedzieć albo napisać to samo w innym języku.',
      'Сказать или написать то же самое на другом языке и ничего по дороге не потерять.',
      'To say or write the same thing in another language without losing anything on the way.',
    ],
    [
      ['*przetłumaczyć* na polski', 'перевести на польский', 'to translate into Polish'],
      ['kto to *przetłumaczył*?', 'кто это перевёл?', 'who translated this?'],
      [
        '*przetłumacz* mi to zdanie',
        'переведи мне это предложение',
        'translate this sentence for me',
      ],
      [
        '*przetłumaczę* list do jutra',
        'я переведу письмо к завтрашнему дню',
        'I’ll translate the letter by tomorrow',
      ],
      ['ona *tłumaczy* książki', 'она переводит книги', 'she translates books'],
    ],
    [
      [
        'Czy ktoś *przetłumaczy* mi ten żart, zanim wszyscy przestaną się śmiać?',
        'Кто-нибудь переведёт мне эту шутку, пока все не перестали смеяться?',
        'Will somebody translate this joke for me before everybody stops laughing?',
      ],
      [
        'Akt urodzenia musi *przetłumaczyć* tłumacz przysięgły.',
        'Свидетельство о рождении должен перевести присяжный переводчик.',
        'A birth certificate has to be translated by a sworn translator.',
      ],
      [
        'Kot miauczy, a Szarlotka *tłumaczy*: „Mówi, że chce sernika”.',
        'Кот мяукает, а Шарлотка переводит: «Говорит, что хочет чизкейка».',
        'The cat miaows, and Szarlotka translates: “He says he wants cheesecake.”',
      ],
    ],
    [
      [
        '*tłumaczyć* z rosyjskiego na polski',
        'переводить с русского на польский',
        'to translate from Russian into Polish',
      ],
      ['*przetłumaczyć* słowo w słowo', 'перевести дословно', 'to translate word for word'],
    ],
    [
      'Tłumaczyć – ещё и «объяснять»: tłumaczy dzieciom zadanie. А перевести деньги – przelać.',
      'Tłumaczyć also means to explain: tłumaczy dzieciom zadanie. The context tells you which one it is.',
    ]
  ),
  zapamiętać: page(
    [
      'Nauczyć się czegoś tak, żeby zostało w głowie.',
      'Выучить или увидеть что-то так, чтобы оно осталось в голове.',
      'To take something in so that it stays in your head.',
    ],
    [
      ['łatwo *zapamiętać*', 'легко запомнить', 'easy to remember'],
      ['*zapamiętaj* ten adres', 'запомни этот адрес', 'remember this address'],
      ['*zapamiętali* moje imię', 'они запомнили моё имя', 'they remembered my name'],
      ['*zapamiętam* to na długo', 'я запомню это надолго', 'I’ll remember this for a long time'],
      ['szybko *zapamiętuje* słowa', 'быстро запоминает слова', 'learns words quickly'],
    ],
    [
      [
        'Ten numer łatwo *zapamiętać*, bo są w nim same siódemki.',
        'Этот номер легко запомнить: в нём одни семёрки.',
        'This number is easy to remember, because it’s all sevens.',
      ],
      [
        'Bociana *zapamiętała* całą operę, ale nie pamięta, gdzie zaparkowała.',
        'Бочана запомнила всю оперу, но не помнит, где оставила машину.',
        'Bociana has memorised a whole opera, but she can’t remember where she parked.',
      ],
      [
        'Dzejson *zapamiętuje* klientów po fryzurach, więc po strzyżeniu pyta, kim są.',
        'Джейсон запоминает клиентов по причёскам, поэтому после стрижки спрашивает, кто они.',
        'Dzejson remembers his clients by their hair, so after the haircut he asks who they are.',
      ],
    ],
    [
      ['*zapamiętać* na całe życie', 'запомнить на всю жизнь', 'to remember for life'],
      ['*zapamiętać* hasło', 'запомнить пароль', 'to memorise a password'],
    ],
    [
      'Zapamiętać – запомнить, один раз и надолго. А помнить – pamiętać: zapamiętałem, więc pamiętam.',
      'Zapamiętać is the moment it goes in, pamiętać is when it’s already there: zapamiętałem, więc pamiętam.',
    ]
  ),
  zapomnieć: page(
    [
      'Przestać coś pamiętać, na przykład gdzie leżą klucze.',
      'Перестать что-то помнить: имя, дату или где лежат ключи. А ещё – оставить вещь дома.',
      'To stop remembering something: a name, a date, where the keys are. Also to leave a thing behind.',
    ],
    [
      ['*zapomnij* o tym', 'забудь об этом', 'forget about it'],
      ['znowu *zapomnieli* kluczy', 'они опять забыли ключи', 'they’ve forgotten their keys again'],
      ['nie *zapomnę* zadzwonić', 'я не забуду позвонить', 'I won’t forget to ring'],
      ['*zapominam* o wszystkim', 'я обо всём забываю', 'I forget everything'],
      ['nie wolno o tym *zapomnieć*', 'об этом нельзя забывать', 'you mustn’t forget about it'],
    ],
    [
      [
        'Nie *zapomnij* listy zakupów, jak ostatnim razem. I przedostatnim.',
        'Не забудь список покупок, как в прошлый раз. И как в позапрошлый.',
        'Don’t forget the shopping list like last time. And the time before.',
      ],
      [
        'Kelner *zapomniał* o nas tak dokładnie, że zgasił światło i poszedł do domu.',
        'Официант забыл о нас так основательно, что погасил свет и ушёл домой.',
        'The waiter forgot about us so thoroughly that he turned off the light and went home.',
      ],
      [
        'Nigdy nie *zapominam* twarzy, tylko nie wiem, czyje są.',
        'Я никогда не забываю лица, просто не знаю, чьи они.',
        'I never forget a face, I just don’t know whose it is.',
      ],
    ],
    [
      ['*zapomnieć* o urodzinach', 'забыть о дне рождения', 'to forget a birthday'],
      ['*zapomnieć* kluczy', 'забыть ключи', 'to forget one’s keys'],
      ['zupełnie *zapomnieć*', 'совсем забыть', 'to forget completely'],
    ],
    [
      'Забытая вещь стоит в родительном: zapomniałem telefonu, kluczy. А забыть о деле – o czymś: zapomniałem o spotkaniu.',
      'A thing left behind stands in the genitive: zapomniałem telefonu, kluczy. With plans use o: zapomniałem o spotkaniu.',
    ]
  ),
  poprawić: page(
    [
      'Znaleźć błąd i zrobić tak, żeby było dobrze.',
      'Найти ошибку и сделать как надо. А ещё поправить то, что криво: галстук, подушку, причёску.',
      'To find a mistake and put it right. Also to straighten what’s crooked: a tie, a pillow, your hair.',
    ],
    [
      ['*poprawić* błędy', 'исправить ошибки', 'to correct mistakes'],
      ['*popraw* mnie, jeśli się mylę', 'поправь меня, если я ошибаюсь', 'correct me if I’m wrong'],
      ['jutro to *poprawię*', 'завтра я это исправлю', 'I’ll correct it tomorrow'],
      [
        '*poprawiła* mężowi krawat',
        'она поправила мужу галстук',
        'she straightened her husband’s tie',
      ],
      ['nie *poprawiaj* mnie ciągle', 'не поправляй меня всё время', 'don’t keep correcting me'],
    ],
    [
      [
        'Proszę mnie *poprawiać*, ale nie przy każdym słowie, bo nie skończymy obiadu.',
        'Поправляйте меня, пожалуйста, но не на каждом слове, а то мы не доедим обед.',
        'Please correct me, but not every word, or we’ll never finish lunch.',
      ],
      [
        'Syn *poprawił* ocenę z chemii i od tygodnia mówi tylko o tym.',
        'Сын исправил оценку по химии и уже неделю говорит только об этом.',
        'Our son improved his chemistry mark and has talked of nothing else for a week.',
      ],
      [
        'Dobra herbata *poprawia* humor, a sernik poprawia herbatę.',
        'Хороший чай улучшает настроение, а чизкейк улучшает чай.',
        'Good tea improves your mood, and cheesecake improves the tea.',
      ],
    ],
    [
      ['*poprawić* ocenę', 'исправить оценку', 'to improve a mark'],
      ['*poprawić* komuś humor', 'поднять кому-то настроение', 'to cheer somebody up'],
      ['*poprawić* włosy', 'поправить волосы', 'to tidy one’s hair'],
    ],
    [
      'Кран чинят: naprawić kran. Ошибку исправляют: poprawić błąd. А поправиться после болезни – wyzdrowieć.',
      'You poprawić a mistake or a text, but you naprawić a tap or a car.',
    ]
  ),
  pomyłka: page(
    [
      'Coś zrobione źle przez nieuwagę: zły numer, zły autobus, nie ta walizka.',
      'Ошибка по рассеянности: не тот номер, не тот автобус, не тот чемодан.',
      'A slip made without thinking: the wrong number, the wrong bus, the wrong suitcase.',
    ],
    [
      ['to *pomyłka*', 'это ошибка', 'it’s a mistake'],
      ['przez *pomyłkę*', 'по ошибке', 'by mistake'],
      ['bez *pomyłek*', 'без ошибок', 'without mistakes'],
      ['drobne *pomyłki* w rachunku', 'мелкие ошибки в счёте', 'small mistakes in the bill'],
    ],
    [
      [
        '– Czy to apteka? – *Pomyłka*, ale mam syrop na kaszel.',
        '– Это аптека? – Вы ошиблись номером, но сироп от кашля у меня есть.',
        '“Is that the chemist’s?” “Wrong number, but I do have some cough syrup.”',
      ],
      [
        'Profesor przez *pomyłkę* poprowadził wykład dla kucharzy i wszystkim się podobało.',
        'Профессор по ошибке прочитал лекцию поварам, и всем понравилось.',
        'By mistake the professor gave a lecture to a room of cooks, and everybody liked it.',
      ],
      [
        'Urząd przyznał się do *pomyłki* i wysłał przeprosiny na zły adres.',
        'Ведомство признало ошибку и отправило извинения не на тот адрес.',
        'The office admitted its mistake and sent the apology to the wrong address.',
      ],
    ],
    [
      ['*pomyłka* w adresie', 'ошибка в адресе', 'a mistake in the address'],
      ['fatalna *pomyłka*', 'роковая ошибка', 'a fatal mistake'],
      ['zaszła *pomyłka*', 'произошла ошибка', 'there has been a mistake'],
    ],
    [
      'По ошибке – przez pomyłkę. Ошибка в диктанте или в упражнении – чаще błąd: zrobić błąd.',
      'By mistake is przez pomyłkę. A mistake in grammar or spelling is usually błąd: zrobić błąd.',
    ]
  ),
  przykład: page(
    [
      'Jedna konkretna rzecz, dzięki której nagle rozumiesz regułę.',
      'Один конкретный случай, после которого правило вдруг становится понятным.',
      'One concrete case, after which the rule suddenly makes sense.',
    ],
    [
      ['dobry *przykład*', 'хороший пример', 'a good example'],
      ['kilka *przykładów*', 'несколько примеров', 'a few examples'],
      ['nie ma *przykładu*', 'нет примера', 'there’s no example'],
      ['wyjaśnić na *przykładzie*', 'объяснить на примере', 'to explain with an example'],
      ['reguła z *przykładem*', 'правило с примером', 'a rule with an example'],
    ],
    [
      [
        'Mam ochotę na coś lekkiego, na *przykład* na dużą pizzę.',
        'Хочется чего-нибудь лёгкого, например большой пиццы.',
        'I feel like something light, for example a large pizza.',
      ],
      [
        'Po trzech *przykładach* reguła jest jasna, a po czwartym już nie.',
        'После трёх примеров правило понятно, а после четвёртого уже нет.',
        'After three examples the rule is clear, and after the fourth it no longer is.',
      ],
      [
        'Biorę *przykład* z kota: śpię, kiedy inni sprzątają.',
        'Беру пример с кота: сплю, пока другие убирают.',
        'I follow the cat’s example: I sleep while others clean.',
      ],
    ],
    [
      ['na *przykład*', 'например', 'for example'],
      ['podać *przykład*', 'привести пример', 'to give an example'],
      ['brać *przykład* z kogoś', 'брать с кого-то пример', 'to follow somebody’s example'],
    ],
    [
      'Пример по-польски «подают»: podać przykład. Сокращение np. читают полностью: na przykład.',
      'You give an example with podać: podać przykład. The short form np. is read out in full: na przykład.',
    ]
  ),
  zajęcia: page(
    [
      'Lekcje na uczelni, na kursie albo w klubie. Na jednych się pisze, na innych tańczy.',
      'Занятия в вузе, на курсах или в клубе: на одних пишут, на других танцуют.',
      'Lessons at university, on a course or at a club. In some you write, in others you dance.',
    ],
    [
      ['*zajęcia* są odwołane', 'занятия отменены', 'classes are cancelled'],
      ['dziś nie ma *zajęć*', 'сегодня нет занятий', 'there are no classes today'],
      ['kawa przed *zajęciami*', 'кофе перед занятиями', 'coffee before class'],
      ['rozmawiać na *zajęciach*', 'разговаривать на занятиях', 'to talk in class'],
      [
        'dzięki *zajęciom* mam nowych znajomych',
        'благодаря занятиям у меня новые знакомые',
        'thanks to the classes I’ve made new friends',
      ],
    ],
    [
      [
        '*Zajęcia* z gotowania prowadzi Szarlotka, więc zaczynamy od deseru i na nim kończymy.',
        'Уроки кулинарии ведёт Шарлотка, поэтому мы начинаем с десерта и им же заканчиваем.',
        'Szarlotka runs the cooking classes, so we start with dessert and finish with it too.',
      ],
      [
        'Po *zajęciach* na basenie cała grupa idzie na frytki, dla równowagi.',
        'После занятий в бассейне вся группа идёт есть картошку фри. Для равновесия.',
        'After the swimming class the whole group goes for chips, for balance.',
      ],
      [
        'W piątki nie mam *zajęć*, dlatego najbardziej lubię czwartkowe wieczory.',
        'По пятницам у меня нет занятий, поэтому больше всего я люблю вечер четверга.',
        'I have no classes on Fridays, so I like Thursday evenings best.',
      ],
    ],
    [
      ['*zajęcia* z polskiego', 'занятия по польскому', 'Polish classes'],
      ['prowadzić *zajęcia*', 'вести занятия', 'to teach a class'],
      ['chodzić na *zajęcia*', 'ходить на занятия', 'to go to classes'],
    ],
    [
      'Занятия с преподавателем – только множественное число. Zajęcie в единственном – дело, которым кто-то занят: ciekawe zajęcie.',
      'Even one class is plural: zajęcia. The singular zajęcie is something to do, an occupation: ciekawe zajęcie.',
    ]
  ),
  'skupić się': page(
    [
      'Myśleć tylko o jednej rzeczy i nie patrzeć co minutę w telefon.',
      'Думать только об одном и не смотреть каждую минуту в телефон.',
      'To think of one thing only and not look at your phone every minute.',
    ],
    [
      ['*skup się*!', 'сосредоточься!', 'concentrate!'],
      ['nie mogę *się skupić*', 'не могу сосредоточиться', 'I can’t concentrate'],
      [
        '*skupmy się* na jednym pytaniu',
        'сосредоточимся на одном вопросе',
        'let’s focus on one question',
      ],
      ['*skupia się* tylko na pracy', 'думает только о работе', 'focuses only on work'],
    ],
    [
      [
        'Teodor *skupił się* tak mocno, że nie zauważył, kiedy wszyscy wyszli.',
        'Теодор так сосредоточился, что не заметил, как все ушли.',
        'Teodor concentrated so hard that he didn’t notice everybody leave.',
      ],
      [
        'Żeby *się skupić*, Bociana gasi światło, zamyka oczy i zasypia.',
        'Чтобы сосредоточиться, Бочана гасит свет, закрывает глаза и засыпает.',
        'To concentrate, Bociana turns off the light, closes her eyes and falls asleep.',
      ],
      [
        'Po obiedzie *skupiam się* głównie na drzemce.',
        'После обеда всё моё внимание – дневному сну.',
        'After lunch I focus mainly on my nap.',
      ],
    ],
    [
      ['*skupić się* na nauce', 'сосредоточиться на учёбе', 'to concentrate on studying'],
      ['*skupić się* na celu', 'сосредоточиться на цели', 'to focus on a goal'],
    ],
    [
      'Похоже на «скупиться», но жадность ни при чём: это skąpić. Сосредоточиться на чём-то – skupić się na czymś.',
      'It takes na with the locative: skupić się na pracy, na rozmowie, na jednym pytaniu.',
    ]
  ),
  ćwiczyć: page(
    [
      'Robić coś wiele razy, aż w końcu samo wychodzi.',
      'Делать одно и то же много раз, пока не начнёт получаться само. И заниматься спортом тоже.',
      'To do the same thing many times until it comes by itself. Also to work out.',
    ],
    [
      ['*ćwiczę* dwa razy w tygodniu', 'я занимаюсь два раза в неделю', 'I work out twice a week'],
      ['*ćwicz* codziennie', 'упражняйся каждый день', 'practise every day'],
      [
        'dzieci *ćwiczą* dialog',
        'дети репетируют диалог',
        'the children are practising a dialogue',
      ],
      ['*ćwiczyć* grę na pianinie', 'заниматься на пианино', 'to practise the piano'],
      ['muszę jeszcze *poćwiczyć*', 'мне надо ещё потренироваться', 'I need some more practice'],
    ],
    [
      [
        'Dzejson *ćwiczy* nawet na przystanku, więc autobusy trochę się boją zatrzymać.',
        'Джейсон тренируется даже на остановке, и автобусы немного боятся останавливаться.',
        'Dzejson works out even at the bus stop, so the buses are a little afraid to stop.',
      ],
      [
        'Wystarczy *ćwiczyć* pisanie dziesięć minut dziennie, ale naprawdę codziennie.',
        'Достаточно упражняться в письме десять минут в день, но действительно каждый день.',
        'Ten minutes of writing practice a day is enough, as long as it really is every day.',
      ],
      [
        'Pan Rudek *ćwiczył* oszczędzanie energii: od rana leżał na kanapie.',
        'Рудек тренировался экономить энергию: с утра лежал на диване.',
        'Rudek was practising saving energy: he’d been lying on the sofa since morning.',
      ],
    ],
    [
      ['*ćwiczyć* wymowę', 'тренировать произношение', 'to practise one’s pronunciation'],
      ['*ćwiczyć* na siłowni', 'тренироваться в спортзале', 'to work out at the gym'],
      ['*ćwiczyć* jogę', 'заниматься йогой', 'to do yoga'],
    ],
    [
      'Ни się, ни предлога обычно не нужно: ćwiczę wymowę, ćwiczę jogę. Само упражнение – ćwiczenie.',
      'You usually need no się and no preposition: ćwiczę wymowę, ćwiczę jogę. An exercise is ćwiczenie.',
    ]
  ),
  podręcznik: page(
    [
      'Książka, z której uczysz się w szkole albo na kursie.',
      'Книга, по которой учатся в школе или на курсах: правила, тексты и упражнения.',
      'The book you study from at school or on a course.',
    ],
    [
      ['*podręcznik* do historii', 'учебник истории', 'a history textbook'],
      ['otwórzcie *podręczniki*', 'откройте учебники', 'open your textbooks'],
      ['ćwiczenie z *podręcznika*', 'упражнение из учебника', 'an exercise from the textbook'],
      ['nie mam *podręczników*', 'у меня нет учебников', 'I haven’t got any textbooks'],
      ['odpowiedź jest w *podręczniku*', 'ответ есть в учебнике', 'the answer is in the textbook'],
    ],
    [
      [
        'Otwórzcie *podręcznik* na stronie czterdziestej i przeczytajcie dialog.',
        'Откройте учебник на сороковой странице и прочитайте диалог.',
        'Open your textbook at page forty and read the dialogue.',
      ],
      [
        'Używane *podręczniki* można kupić przez internet za połowę ceny.',
        'Подержанные учебники можно купить в интернете за полцены.',
        'You can buy second-hand textbooks online at half price.',
      ],
      [
        'Na okładce *podręcznika* wszyscy się uśmiechają. Widać nie dotarli do dopełniacza.',
        'На обложке учебника все улыбаются. Видно, до родительного падежа они ещё не дошли.',
        'Everyone on the textbook cover is smiling. Clearly they haven’t got to the genitive yet.',
      ],
    ],
    [
      ['*podręcznik* do polskiego', 'учебник польского', 'a Polish textbook'],
      ['przykład jak z *podręcznika*', 'хрестоматийный пример', 'a textbook example'],
    ],
    [
      'Учебник чего – podręcznik do и родительный: do matematyki, do polskiego.',
      'Polish says a textbook “to” a subject: podręcznik do matematyki, with do and the genitive.',
    ]
  ),
  wypracowanie: page(
    [
      'Dłuższy tekst na zadany temat, który uczeń pisze w szkole albo w domu.',
      'Текст на заданную тему, который ученик пишет в классе или дома и получает за него оценку.',
      'A longer text on a set topic that a pupil writes and gets marked for.',
    ],
    [
      ['temat *wypracowania*', 'тема сочинения', 'the essay topic'],
      ['napisać dwa *wypracowania*', 'написать два сочинения', 'to write two essays'],
      ['błędy w *wypracowaniu*', 'ошибки в сочинении', 'mistakes in the essay'],
      ['stos *wypracowań*', 'стопка сочинений', 'a pile of essays'],
      [
        'mam kłopot z tym *wypracowaniem*',
        'у меня не получается это сочинение',
        'I’m having trouble with this essay',
      ],
    ],
    [
      [
        'Nauczycielka oddała nam *wypracowania* i poprosiła, żebyśmy je poprawili.',
        'Учительница раздала нам сочинения и попросила их исправить.',
        'The teacher handed our essays back and asked us to correct them.',
      ],
      [
        'Karolina pisała w szkole *wypracowania* tak szybko, że długopis ledwo za nią nadążał.',
        'В школе Каролина писала сочинения так быстро, что ручка едва за ней поспевала.',
        'At school Karolina wrote essays so fast that her pen could barely keep up.',
      ],
      [
        'W tym *wypracowaniu* najciekawszy jest ślad po kubku na pierwszej stronie.',
        'Самое интересное в этом сочинении – след от кружки на первой странице.',
        'The most interesting thing in this essay is the mug ring on page one.',
      ],
    ],
    [
      ['*wypracowanie* na temat przyjaźni', 'сочинение о дружбе', 'an essay on friendship'],
      ['oddać *wypracowanie*', 'сдать сочинение', 'to hand in an essay'],
    ]
  ),
  rozdział: page(
    [
      'Jedna z większych części książki, zwykle z numerem i tytułem.',
      'Одна из больших частей книги, обычно с номером и названием.',
      'One of the large parts of a book, usually with a number and a title.',
    ],
    [
      ['pierwszy *rozdział*', 'первая глава', 'the first chapter'],
      ['koniec *rozdziału*', 'конец главы', 'the end of the chapter'],
      ['w trzecim *rozdziale*', 'в третьей главе', 'in the third chapter'],
      ['przeczytać dwa *rozdziały*', 'прочитать две главы', 'to read two chapters'],
      [
        'książka z krótkimi *rozdziałami*',
        'книга с короткими главами',
        'a book with short chapters',
      ],
    ],
    [
      [
        'Na jutro trzeba przeczytać trzeci *rozdział* i zrobić notatki.',
        'К завтрашнему дню нужно прочитать третью главу и сделать заметки.',
        'For tomorrow we have to read chapter three and take notes.',
      ],
      [
        'Autor obiecywał, że w ostatnim *rozdziale* wszystko się wyjaśni. Nie wyjaśniło się.',
        'Автор обещал, что в последней главе всё прояснится. Не прояснилось.',
        'The author promised it would all become clear in the last chapter. It didn’t.',
      ],
      [
        'Przeprowadzka to nowy *rozdział* w życiu, na razie pełen kartonów.',
        'Переезд – это новая глава в жизни, пока что полная коробок.',
        'Moving house is a new chapter in life, so far full of cardboard boxes.',
      ],
    ],
    [
      ['zamknąć ten *rozdział*', 'перевернуть эту страницу жизни', 'to close that chapter'],
      ['tytuł *rozdziału*', 'название главы', 'the chapter title'],
    ],
    [
      'Глава книги – rozdział, а не głowa. Зато глава государства и глава семьи – głowa państwa, głowa rodziny.',
      'A chapter is a rozdział. Głowa is a head, also in głowa państwa, a head of state.',
    ]
  ),
  zdanie: page(
    [
      'Kilka słów, które razem coś mówią. A „moim zdaniem” to „ja tak myślę”.',
      'Несколько слов, которые вместе что-то сообщают. А moim zdaniem значит «по-моему».',
      'A group of words that says something. And moim zdaniem means “in my opinion”.',
    ],
    [
      ['krótkie *zdanie*', 'короткое предложение', 'a short sentence'],
      ['moim *zdaniem*', 'по-моему', 'in my opinion'],
      ['przetłumaczyć pięć *zdań*', 'перевести пять предложений', 'to translate five sentences'],
      [
        'błąd w drugim *zdaniu*',
        'ошибка во втором предложении',
        'a mistake in the second sentence',
      ],
      ['zmienić *zdanie*', 'передумать', 'to change your mind'],
    ],
    [
      [
        'Proszę przeczytać to *zdanie* jeszcze raz, tylko wolniej.',
        'Прочитайте, пожалуйста, это предложение ещё раз, только помедленнее.',
        'Please read that sentence again, just more slowly.',
      ],
      [
        'Moim *zdaniem* zupie brakuje soli, a kucharzowi komplementu.',
        'По-моему, супу не хватает соли, а повару – комплимента.',
        'In my opinion the soup needs salt and the cook needs a compliment.',
      ],
      [
        'Teodor ma własne *zdanie* na każdy temat i osobny segregator na dowody.',
        'У Теодора есть своё мнение по любому вопросу и отдельная папка с доказательствами.',
        'Teodor has an opinion on everything and a separate binder for the evidence.',
      ],
    ],
    [
      ['ułożyć *zdanie*', 'составить предложение', 'to make up a sentence'],
      ['być innego *zdania*', 'быть другого мнения', 'to think otherwise'],
      ['zapytać kogoś o *zdanie*', 'спросить чьё-то мнение', 'to ask somebody’s opinion'],
    ],
    [
      'Предложение купить или пойти в кино – не zdanie, а oferta или propozycja. Zdanie – это фраза или мнение.',
      'A sentence in grammar is zdanie. A court sentence is wyrok, not zdanie.',
    ]
  ),
  znaczenie: page(
    [
      'To, co słowo albo znak chce powiedzieć. Także to, czy coś jest ważne.',
      'То, что означает слово или знак. А ещё – насколько что-то важно.',
      'What a word or a sign stands for. Also how much something matters.',
    ],
    [
      ['*znaczenie* słowa', 'значение слова', 'the meaning of a word'],
      ['to nie ma *znaczenia*', 'это не имеет значения', 'it doesn’t matter'],
      ['słowo o dwóch *znaczeniach*', 'слово с двумя значениями', 'a word with two meanings'],
      ['to ma duże *znaczenie*', 'это очень важно', 'that matters a lot'],
      ['w tym *znaczeniu*', 'в этом смысле', 'in this sense'],
    ],
    [
      [
        'Kolor teczki nie ma *znaczenia*, ważne, żeby były w niej dokumenty.',
        'Цвет папки не имеет значения, главное – чтобы в ней были документы.',
        'The colour of the folder doesn’t matter, as long as the documents are in it.',
      ],
      [
        'Znasz *znaczenie* tego skrótu, czy mam sprawdzić w internecie?',
        'Ты знаешь, что означает это сокращение, или мне посмотреть в интернете?',
        'Do you know what this abbreviation means, or shall I look it up?',
      ],
      [
        'Dla pana Rudka ogromne *znaczenie* ma to, z której strony łóżka stoi budzik.',
        'Для Рудека крайне важно, с какой стороны кровати стоит будильник.',
        'To Rudek it matters enormously which side of the bed the alarm clock is on.',
      ],
    ],
    [
      ['mieć *znaczenie*', 'иметь значение', 'to matter'],
      ['*znaczenie* przenośne', 'переносное значение', 'a figurative meaning'],
    ]
  ),
  tłumaczenie: page(
    [
      'Ten sam tekst w innym języku. Czasem też wyjaśnianie, dlaczego coś się stało.',
      'Тот же текст на другом языке. Иногда ещё и объяснение, почему так вышло.',
      'The same text in another language. Sometimes also an explanation of why something happened.',
    ],
    [
      ['*tłumaczenie* na polski', 'перевод на польский', 'a translation into Polish'],
      ['biuro *tłumaczeń*', 'бюро переводов', 'a translation agency'],
      [
        'czekam na *tłumaczenie* aktu urodzenia',
        'жду перевода свидетельства о рождении',
        'I’m waiting for the translation of my birth certificate',
      ],
      [
        'w tym *tłumaczeniu* są błędy',
        'в этом переводе есть ошибки',
        'there are mistakes in this translation',
      ],
      [
        'pomóc komuś z *tłumaczeniem*',
        'помочь кому-то с переводом',
        'to help somebody with a translation',
      ],
    ],
    [
      [
        '*Tłumaczenie* przysięgłe będzie gotowe w czwartek po południu.',
        'Присяжный перевод будет готов в четверг после обеда.',
        'The sworn translation will be ready on Thursday afternoon.',
      ],
      [
        'Czytam tę powieść w *tłumaczeniu*, bo oryginał jest po japońsku.',
        'Я читаю этот роман в переводе, потому что оригинал на японском.',
        'I’m reading this novel in translation, as the original is in Japanese.',
      ],
      [
        'Pana Rudka nie przekonały żadne *tłumaczenia*: hałas to hałas.',
        'Никакие объяснения Рудека не убедили: шум есть шум.',
        'No explanation would convince Rudek: noise is noise.',
      ],
    ],
    [
      ['*tłumaczenie* przysięgłe', 'присяжный (заверенный) перевод', 'a sworn translation'],
      ['*tłumaczenie* słowo w słowo', 'дословный перевод', 'a word-for-word translation'],
    ],
    [
      'Tłumaczenie – это ещё и «объяснение, оправдание»: dość tych tłumaczeń – «хватит оправдываться».',
      'Tłumaczenie can also mean an explanation or an excuse: dość tych tłumaczeń, “enough excuses”.',
    ]
  ),
  błąd: page(
    [
      'Coś napisane, policzone albo zrobione nie tak, jak trzeba.',
      'Что-то написано, посчитано или сделано не так, как надо.',
      'Something written, counted or done the wrong way.',
    ],
    [
      ['popełnić *błąd*', 'совершить ошибку', 'to make a mistake'],
      ['tekst bez *błędów*', 'текст без ошибок', 'a text without mistakes'],
      ['uczyć się na *błędach*', 'учиться на ошибках', 'to learn from your mistakes'],
      ['jesteś w *błędzie*', 'ты ошибаешься', 'you’re mistaken'],
      ['z jednym *błędem*', 'с одной ошибкой', 'with one mistake'],
    ],
    [
      [
        'Przed wysłaniem maila sprawdź, czy nie ma w nim *błędów*.',
        'Перед отправкой проверь, нет ли в письме ошибок.',
        'Before you send the email, check it for mistakes.',
      ],
      [
        'Program podkreślił moje nazwisko jako *błąd*. Trochę to zabolało.',
        'Программа подчеркнула мою фамилию как ошибку. Было немного обидно.',
        'The program underlined my surname as a mistake. That stung a little.',
      ],
      [
        'Dzejson przyznał się do *błędu*: grzywka miała być krótsza, ale nie aż tak.',
        'Джейсон признал ошибку: чёлка должна была стать короче, но не настолько.',
        'Dzejson owned up to his mistake: the fringe was meant to be shorter, but not that short.',
      ],
    ],
    [
      ['*błąd* ortograficzny', 'орфографическая ошибка', 'a spelling mistake'],
      ['przez *błąd* w systemie', 'из-за сбоя в системе', 'because of a system error'],
    ],
    [
      'Гласная меняется: błąd, но błędu, błędy, błędów.',
      'The vowel changes: błąd in the nominative, but błędu, błędy, błędów.',
    ]
  ),
  biegle: page(
    [
      'Płynnie i bez trudu, tak że nie trzeba szukać słów.',
      'Гладко и без труда, не подыскивая слова. Так пишут и в резюме.',
      'Smoothly and without effort, without hunting for words. You’ll see it on CVs too.',
    ],
    [
      ['mówić *biegle* po polsku', 'свободно говорить по-польски', 'to speak Polish fluently'],
      ['*biegle* czytać nuty', 'бегло читать ноты', 'to read music fluently'],
      [
        '*biegle* władać hiszpańskim',
        'свободно владеть испанским',
        'to have a fluent command of Spanish',
      ],
      ['pisać *biegle* na klawiaturze', 'быстро печатать на клавиатуре', 'to be a fluent typist'],
    ],
    [
      [
        'W ogłoszeniu napisali, że trzeba *biegle* znać niemiecki.',
        'В объявлении написано, что нужно свободно знать немецкий.',
        'The advert says you need fluent German.',
      ],
      [
        'Chcę za rok mówić *biegle*, żeby kłócić się w urzędzie bez słownika.',
        'Через год хочу говорить свободно, чтобы спорить в учреждении без словаря.',
        'In a year I want to be fluent enough to argue at the office without a dictionary.',
      ],
      [
        'Nasza sąsiadka *biegle* tłumaczy, co chce powiedzieć niemowlę.',
        'Наша соседка свободно переводит с младенческого.',
        'Our neighbour is a fluent translator of baby talk.',
      ],
    ],
    [
      ['*biegle* w mowie i piśmie', 'свободно, устно и письменно', 'fluent in speech and writing'],
      [
        '*biegle* posługiwać się językiem',
        'свободно пользоваться языком',
        'to use a language fluently',
      ],
    ],
    [
      '«Бегло просмотреть», то есть наскоро, – это przejrzeć pobieżnie. Biegle значит только «умело и свободно».',
      'Biegle means with skill and ease. To skim something quickly is przejrzeć pobieżnie.',
    ]
  ),
  poziom: page(
    [
      'To, jak wysoko coś jest albo jak dobrze ktoś coś umie.',
      'Насколько высоко что-то находится или насколько хорошо человек что-то умеет.',
      'How high something is, or how good somebody is at it.',
    ],
    [
      ['*poziom* B2', 'уровень B2', 'level B2'],
      ['test *poziomu*', 'тест на уровень', 'a placement test'],
      ['na średnim *poziomie*', 'на среднем уровне', 'at intermediate level'],
      ['trzy *poziomy* kursu', 'три уровня курса', 'three course levels'],
      ['grupy o różnych *poziomach*', 'группы разных уровней', 'groups of different levels'],
    ],
    [
      [
        'Przed zapisami trzeba zrobić test, żeby sprawdzić swój *poziom*.',
        'Перед записью нужно пройти тест, чтобы узнать свой уровень.',
        'Before signing up you take a test to find out your level.',
      ],
      [
        'Parking jest na *poziomie* minus dwa, obok windy.',
        'Парковка на минус втором этаже, рядом с лифтом.',
        'The car park is on level minus two, next to the lift.',
      ],
      [
        'W tej grze utknęłam na piątym *poziomie* i udaję, że tak miało być.',
        'В этой игре я застряла на пятом уровне и делаю вид, что так и задумано.',
        'I’m stuck on level five of this game and pretending that was the plan.',
      ],
    ],
    [
      ['*poziom* zaawansowany', 'продвинутый уровень', 'advanced level'],
      ['trzymać *poziom*', 'держать планку', 'to keep up the standard'],
    ]
  ),
  postęp: page(
    [
      'To, że coś idzie do przodu i dziś umiesz więcej niż wczoraj.',
      'Когда дело движется вперёд и сегодня получается лучше, чем вчера.',
      'Things moving forward: you can do more today than you could yesterday.',
    ],
    [
      ['robić *postępy*', 'делать успехи', 'to make progress'],
      ['nie ma żadnego *postępu*', 'нет никакого прогресса', 'there’s no progress at all'],
      ['*postęp* prac', 'ход работ', 'the progress of the work'],
      ['cieszyć się z *postępów*', 'радоваться успехам', 'to be pleased with the progress'],
      [
        'za *postępem* trudno nadążyć',
        'за прогрессом трудно угнаться',
        'it’s hard to keep up with progress',
      ],
    ],
    [
      [
        'Lektorka mówi, że robisz *postępy*, zwłaszcza w wymowie.',
        'Преподавательница говорит, что у тебя успехи, особенно в произношении.',
        'The teacher says you’re making progress, especially with pronunciation.',
      ],
      [
        'W aplikacji widać *postęp*: zielony pasek doszedł już do połowy.',
        'В приложении виден прогресс: зелёная полоска дошла уже до середины.',
        'The app shows your progress: the green bar is already halfway.',
      ],
      [
        'Pan Rudek nie wierzy w *postęp*, ale pilota do rolet używa.',
        'В прогресс Рудек не верит, но пультом от жалюзи пользуется.',
        'Rudek doesn’t believe in progress, but he does use the remote for his blinds.',
      ],
    ],
    [
      ['*postęp* techniczny', 'технический прогресс', 'technical progress'],
      ['robić *postępy* w nauce', 'делать успехи в учёбе', 'to get on well with your studies'],
    ],
    [
      'Postęp – не «поступок». Поступок – это czyn или postępek.',
      'Postęp is progress. A deed is czyn or postępek.',
    ]
  ),
  uczelnia: page(
    [
      'Szkoła po maturze: uniwersytet, politechnika albo akademia.',
      'Учебное заведение после школы: университет, технический вуз или академия.',
      'A school you go to after your final exams: a university or a college.',
    ],
    [
      ['państwowa *uczelnia*', 'государственный вуз', 'a state university'],
      ['studiować na dobrej *uczelni*', 'учиться в хорошем вузе', 'to study at a good university'],
      ['wybrać *uczelnię*', 'выбрать вуз', 'to choose a university'],
      ['ranking *uczelni*', 'рейтинг вузов', 'a ranking of universities'],
      ['list z *uczelni*', 'письмо из университета', 'a letter from the university'],
      ['umowa między *uczelniami*', 'соглашение между вузами', 'an agreement between universities'],
    ],
    [
      [
        'Na której *uczelni* studiujesz i na którym roku?',
        'В каком вузе ты учишься и на каком курсе?',
        'Which university are you at, and what year are you in?',
      ],
      [
        'Rekrutacja na *uczelnie* rusza zwykle w czerwcu i odbywa się przez internet.',
        'Приём в вузы обычно начинается в июне и проходит через интернет.',
        'University admissions usually open in June and are done online.',
      ],
      [
        'Po dwudziestu latach wróciłam na *uczelnię* i szukam tablicy z kredą.',
        'Через двадцать лет я вернулась в университет и ищу доску с мелом.',
        'After twenty years I’m back at university, looking for the blackboard and chalk.',
      ],
    ],
    [
      ['*uczelnia* wyższa', 'высшее учебное заведение', 'a higher education institution'],
      ['na *uczelni*', 'в университете', 'at university'],
    ],
    [
      'Uczelnia – не «училище», это именно вуз. И предлог здесь na: na uczelni, na uniwersytecie.',
      'Polish uses na with it: na uczelni means at university.',
    ]
  ),
  stypendium: page(
    [
      'Pieniądze, które dostaje student albo naukowiec, żeby mógł się uczyć.',
      'Деньги, которые платят студенту или учёному, чтобы он мог учиться и работать.',
      'Money paid to a student or a researcher so that they can study.',
    ],
    [
      ['dostać *stypendium*', 'получить стипендию', 'to get a scholarship'],
      ['studentka na *stypendium*', 'студентка-стипендиатка', 'a student on a scholarship'],
      ['wniosek o *stypendium*', 'заявление на стипендию', 'a scholarship application'],
      ['komisja do spraw *stypendiów*', 'стипендиальная комиссия', 'the scholarship committee'],
      ['informacje o *stypendiach*', 'информация о стипендиях', 'information about scholarships'],
      ['dwa różne *stypendia*', 'две разные стипендии', 'two different scholarships'],
    ],
    [
      [
        'Wnioski o *stypendium* można składać do końca października.',
        'Заявления на стипендию принимаются до конца октября.',
        'You can apply for a scholarship until the end of October.',
      ],
      [
        'Syn policzył, że *stypendium* wystarczy mu na bilet miesięczny i dwie zupy.',
        'Сын подсчитал, что стипендии ему хватит на проездной и две тарелки супа.',
        'My son worked out that his scholarship covers a monthly pass and two bowls of soup.',
      ],
      [
        'Koleżanka wyjechała na *stypendium* do Lizbony i przysyła same słoneczne zdjęcia.',
        'Подруга уехала по стипендии в Лиссабон и присылает только солнечные фото.',
        'A friend went to Lisbon on a scholarship and sends nothing but sunny photos.',
      ],
    ],
    [
      ['*stypendium* naukowe', 'стипендия за отличную учёбу', 'a merit scholarship'],
      ['przyznać *stypendium*', 'назначить стипендию', 'to award a scholarship'],
    ],
    [
      'В единственном числе stypendium не склоняется: nie mam stypendium, ze stypendium.',
      'In the singular stypendium never changes. Only the plural takes endings: stypendia, stypendiów.',
    ]
  ),
  przedmiot: page(
    [
      'Matematyka albo historia w szkole. A także po prostu jakaś rzecz.',
      'Математика или история в школе. А ещё просто любая вещь.',
      'Maths or history at school. It also means simply a thing.',
    ],
    [
      ['szkolny *przedmiot*', 'школьный предмет', 'a school subject'],
      ['ocena z tego *przedmiotu*', 'оценка по этому предмету', 'a mark in this subject'],
      ['osiem *przedmiotów* w semestrze', 'восемь предметов в семестре', 'eight subjects a term'],
      ['znaleziony *przedmiot*', 'найденная вещь', 'a found object'],
      [
        'interesować się tym *przedmiotem*',
        'интересоваться этим предметом',
        'to be interested in this subject',
      ],
    ],
    [
      [
        'Jaki *przedmiot* sprawiał ci w szkole najwięcej kłopotów?',
        'Какой предмет в школе давался тебе труднее всего?',
        'Which subject gave you the most trouble at school?',
      ],
      [
        'Ostre *przedmioty* trzeba wyjąć z bagażu podręcznego.',
        'Острые предметы нужно убрать из ручной клади.',
        'Sharp objects have to come out of your hand luggage.',
      ],
      [
        'Profesor wykłada trzy *przedmioty* i czasem zaczyna jeden w sali drugiego.',
        'Профессор читает три предмета и иногда начинает один в аудитории другого.',
        'The professor teaches three subjects and sometimes starts one in another’s classroom.',
      ],
    ],
    [
      ['*przedmiot* obowiązkowy', 'обязательный предмет', 'a compulsory subject'],
      ['*przedmiot* codziennego użytku', 'предмет обихода', 'an everyday object'],
    ]
  ),
  wiedza: page(
    [
      'Wszystko, co ktoś wie, bo się tego nauczył albo to przeżył.',
      'Всё, что человек знает, потому что выучил это или пережил.',
      'Everything somebody knows from study or experience.',
    ],
    [
      ['ogólna *wiedza*', 'общие знания', 'general knowledge'],
      ['brak *wiedzy*', 'нехватка знаний', 'a lack of knowledge'],
      ['zdobywać *wiedzę*', 'получать знания', 'to gain knowledge'],
      ['z taką *wiedzą*', 'с такими знаниями', 'with knowledge like that'],
      ['bez mojej *wiedzy*', 'без моего ведома', 'without my knowledge'],
    ],
    [
      [
        'Do tej pracy potrzebna jest podstawowa *wiedza* o komputerach.',
        'Для этой работы нужны базовые знания о компьютерах.',
        'This job calls for basic computer knowledge.',
      ],
      [
        'Karolina wie wszystko o wszystkich w kamienicy i chętnie dzieli się tą *wiedzą*.',
        'Каролина всё знает обо всех в доме и охотно делится этими знаниями.',
        'Karolina knows all about everyone in the building and is happy to share that knowledge.',
      ],
      [
        'Egzamin sprawdza *wiedzę*, a nie to, jak ładnie ktoś trzyma długopis.',
        'Экзамен проверяет знания, а не то, как красиво человек держит ручку.',
        'The exam tests knowledge, not how nicely you hold your pen.',
      ],
    ],
    [
      ['sprawdzian *wiedzy*', 'проверка знаний', 'a test of knowledge'],
      ['zgodnie z moją *wiedzą*', 'насколько мне известно', 'as far as I know'],
    ],
    [
      'Русские «знания» – по-польски единственное число: duża wiedza, sprawdzić wiedzę.',
      'Like “knowledge” in English, wiedza is normally singular.',
    ]
  ),
  korepetycje: page(
    [
      'Prywatne lekcje po szkole, zwykle tylko dla jednego ucznia.',
      'Частные уроки после школы, обычно один на один.',
      'Private lessons outside school, usually one to one.',
    ],
    [
      ['brać *korepetycje*', 'заниматься с репетитором', 'to have private lessons'],
      ['udzielać *korepetycji*', 'давать частные уроки', 'to give private lessons'],
      ['dzięki *korepetycjom*', 'благодаря занятиям с репетитором', 'thanks to private lessons'],
      ['pieniądze z *korepetycji*', 'заработок репетитора', 'money from tutoring'],
      ['być na *korepetycjach*', 'быть на занятии у репетитора', 'to be at a private lesson'],
    ],
    [
      [
        'Studentka matematyki dorabia *korepetycjami* w weekendy.',
        'Студентка-математик подрабатывает по выходным репетиторством.',
        'A maths student earns extra money by tutoring at weekends.',
      ],
      [
        'Szukam *korepetycji* z polskiego, najlepiej przez internet i wieczorem.',
        'Ищу репетитора по польскому, лучше всего онлайн и вечером.',
        'I’m looking for Polish lessons, ideally online and in the evening.',
      ],
      [
        'Dzejson wziął *korepetycje* z angielskiego, żeby rozmawiać z klientami o przedziałku.',
        'Джейсон стал брать уроки английского, чтобы обсуждать с клиентами пробор.',
        'Dzejson took English lessons so he could discuss partings with his clients.',
      ],
    ],
    [
      ['*korepetycje* z matematyki', 'уроки с репетитором по математике', 'maths tuition'],
      ['dawać *korepetycje*', 'заниматься репетиторством', 'to tutor'],
    ],
    [
      'Korepetycje – не «репетиция». Репетиция в театре или хоре – próba.',
      'Korepetycje are private lessons. A rehearsal is próba.',
    ]
  ),
  ściąga: page(
    [
      'Mała karteczka z podpowiedziami, której na egzaminie mieć nie wolno.',
      'Маленький листок с подсказками, который на экзамене иметь нельзя.',
      'A small slip of paper with answers that you’re not allowed to have in an exam.',
    ],
    [
      ['robić *ściągi*', 'писать шпаргалки', 'to make cheat sheets'],
      ['korzystać ze *ściągi*', 'пользоваться шпаргалкой', 'to use a cheat sheet'],
      [
        'złapać kogoś ze *ściągą*',
        'поймать кого-то со шпаргалкой',
        'to catch somebody with a cheat sheet',
      ],
      ['pełne kieszenie *ściąg*', 'полные карманы шпаргалок', 'pockets full of cheat sheets'],
      [
        'schować *ściągę* do buta',
        'спрятать шпаргалку в ботинок',
        'to hide a cheat sheet in your shoe',
      ],
    ],
    [
      [
        'Za *ściągę* na klasówce można od razu dostać jedynkę.',
        'За шпаргалку на контрольной можно сразу получить единицу, самую низкую оценку.',
        'A cheat sheet in a class test can get you a one, the lowest mark, on the spot.',
      ],
      [
        'Przed rozmową o pracę zrobiłam sobie *ściągę* z najważniejszymi pytaniami.',
        'Перед собеседованием я сделала себе памятку с главными вопросами.',
        'Before the job interview I made myself a crib with the main questions.',
      ],
      [
        'Jego *ściąga* miała dwanaście stron i spis treści.',
        'Его шпаргалка занимала двенадцать страниц и имела оглавление.',
        'His cheat sheet ran to twelve pages and had a table of contents.',
      ],
    ],
    [
      ['*ściąga* z gramatyki', 'шпаргалка по грамматике', 'a grammar crib'],
      ['gotowa *ściąga*', 'готовая шпаргалка', 'a ready-made crib'],
    ],
    [
      'Шпаргалка – ściąga. Польское szpargały – это старые бумажки и прочий хлам.',
      'A crib is ściąga. The similar-looking szpargały means old papers and junk.',
    ]
  ),
  sprawdzian: page(
    [
      'Krótszy egzamin w szkole, po którym dostaje się ocenę.',
      'Письменная проверка в школе на урок или меньше, за неё ставят оценку.',
      'A short written test at school that you get a mark for.',
    ],
    [
      ['pisać *sprawdzian*', 'писать контрольную', 'to sit a test'],
      ['przed *sprawdzianem*', 'перед контрольной', 'before the test'],
      ['wyniki *sprawdzianu*', 'результаты контрольной', 'the test results'],
      ['dwa *sprawdziany* w tygodniu', 'две контрольные в неделю', 'two tests a week'],
      ['na *sprawdzianie*', 'на контрольной', 'in the test'],
    ],
    [
      [
        'Nauczyciel zapowiedział *sprawdzian* z ułamków na piątek.',
        'Учитель объявил, что в пятницу будет контрольная по дробям.',
        'The teacher announced a fractions test for Friday.',
      ],
      [
        'Przed *sprawdzianem* córka uczy się do późna, a rano wszystko powtarza przy śniadaniu.',
        'Перед контрольной дочь занимается допоздна, а утром всё повторяет за завтраком.',
        'Before a test my daughter studies late and goes over it all again at breakfast.',
      ],
      [
        'Śnieg w kwietniu to dobry *sprawdzian* cierpliwości kierowców.',
        'Снег в апреле – хорошая проверка терпения водителей.',
        'Snow in April is a fine test of drivers’ patience.',
      ],
    ],
    [
      ['*sprawdzian* z chemii', 'контрольная по химии', 'a chemistry test'],
      ['zapowiedziany *sprawdzian*', 'объявленная заранее контрольная', 'a scheduled test'],
    ]
  ),
  policzyć: page(
    [
      'Dodać liczby albo sprawdzić, ile czegoś jest.',
      'Сложить числа или узнать, сколько чего-то есть.',
      'To add numbers up or find out how many there are.',
    ],
    [
      ['*policz* do dziesięciu', 'сосчитай до десяти', 'count to ten'],
      ['*liczę* pieniądze', 'пересчитываю деньги', 'I’m counting the money'],
      ['*policzyli* nam za dużo', 'с нас взяли лишнее', 'they overcharged us'],
      ['*liczymy* na ciebie', 'мы на тебя рассчитываем', 'we’re counting on you'],
      ['czy już *policzyłeś*?', 'уже посчитано?', 'have you counted it yet?'],
    ],
    [
      [
        'Kelner *policzył* nam dwie kawy, a wypiliśmy jedną.',
        'Официант посчитал нам два кофе, а выпили мы один.',
        'The waiter charged us for two coffees, and we’d had one.',
      ],
      [
        'Kiedy *policzę* do trzech, wszystkie klocki mają być w pudełku.',
        'Когда досчитаю до трёх, все кубики должны быть в коробке.',
        'By the time I count to three, all the blocks must be in the box.',
      ],
      [
        'Pan Rudek *liczył* barany, ale przy setce zaczął sprawdzać, czy któregoś nie pominął.',
        'Рудек считал овец, но на сотой начал проверять, не пропустил ли какую-нибудь.',
        'Rudek was counting sheep, but at a hundred he started checking he hadn’t missed one.',
      ],
    ],
    [
      ['*liczyć* na pomoc', 'рассчитывать на помощь', 'to count on help'],
      ['*policzyć* w pamięci', 'посчитать в уме', 'to work out in your head'],
    ],
    [
      '«Я считаю, что…» – не liczę, а uważam albo myślę. Liczyć na значит «рассчитывать на».',
      'To “reckon that” is uważać, not liczyć. Liczyć na means to count on.',
    ]
  ),
  opanować: page(
    [
      'Nauczyć się czegoś dobrze. A „opanuj się” to „uspokój się”.',
      'Как следует чему-то научиться. А opanuj się – это «возьми себя в руки».',
      'To learn something properly. And opanuj się means “pull yourself together”.',
    ],
    [
      ['*opanować* język', 'освоить язык', 'to master a language'],
      ['*opanuj* się', 'возьми себя в руки', 'pull yourself together'],
      ['*opanowałem* nowy program', 'я освоил новую программу', 'I’ve mastered the new program'],
      [
        'powoli *opanowuję* czasy',
        'понемногу осваиваю времена',
        'I’m slowly getting the hang of the tenses',
      ],
      [
        'strażacy *opanowali* pożar',
        'пожарные взяли огонь под контроль',
        'firefighters got the fire under control',
      ],
    ],
    [
      [
        'Po miesiącu nowy pracownik *opanował* kasę i przestał się jej bać.',
        'Через месяц новый сотрудник освоил кассу и перестал её бояться.',
        'After a month the new employee had mastered the till and stopped fearing it.',
      ],
      [
        'Bociana z trudem *opanowała* śmiech, kiedy w środku arii zadzwonił czyjś telefon.',
        'Бочана с трудом сдержала смех, когда посреди арии у кого-то зазвонил телефон.',
        'Bociana could barely keep from laughing when a phone rang in the middle of her aria.',
      ],
      [
        'Tej gramatyki nie da się *opanować* w jeden wieczór, ale w dziesięć już tak.',
        'Эту грамматику за один вечер не освоить, а за десять – вполне.',
        'You can’t master this grammar in one evening, but in ten you can.',
      ],
    ],
    [
      ['*opanować* materiał', 'усвоить материал', 'to get on top of the material'],
      ['*opanować* emocje', 'справиться с эмоциями', 'to control your feelings'],
    ],
    [
      '«Овладеть языком» – opanować język, с винительным, а не с творительным.',
      'Opanować takes a plain object in the accusative: opanować język.',
    ]
  ),
  sprawdzić: page(
    [
      'Zobaczyć, czy coś jest dobrze albo czy jest tak, jak myślisz.',
      'Посмотреть, всё ли в порядке и так ли обстоит дело, как кажется.',
      'To have a look and make sure something is right, or is as you think.',
    ],
    [
      ['*sprawdź* w internecie', 'посмотри в интернете', 'look it up online'],
      ['*sprawdzam* pocztę', 'проверяю почту', 'I’m checking my email'],
      [
        'nauczycielka *sprawdza* zeszyty',
        'учительница проверяет тетради',
        'the teacher is marking the exercise books',
      ],
      ['już *sprawdziliśmy*', 'мы уже проверили', 'we’ve already checked'],
      ['czy ktoś to *sprawdził*?', 'это кто-нибудь проверял?', 'has anyone checked this?'],
    ],
    [
      [
        '*Sprawdź*, o której odjeżdża ostatni pociąg do Gdyni.',
        'Посмотри, во сколько уходит последний поезд в Гдыню.',
        'Check what time the last train to Gdynia leaves.',
      ],
      [
        'Kontroler *sprawdzał* bilety, a pan obok nagle bardzo mocno zasnął.',
        'Контролёр проверял билеты, а мужчина рядом внезапно очень крепко уснул.',
        'The inspector was checking tickets, and the man beside me suddenly fell very fast asleep.',
      ],
      [
        'Szarlotka *sprawdza* patyczkiem, czy ciasto jest już upieczone.',
        'Шарлотка проверяет палочкой, пропёкся ли пирог.',
        'Szarlotka checks with a skewer whether the cake is done.',
      ],
    ],
    [
      ['*sprawdzić* bilety', 'проверить билеты', 'to check tickets'],
      ['*sprawdzić* się w praktyce', 'оправдать себя на практике', 'to work well in practice'],
    ],
    [
      'С się смысл другой: ten sposób się sprawdza значит «этот способ работает».',
      'With się it changes: ten sposób się sprawdza means “this method works”.',
    ]
  ),
  podkreślić: page(
    [
      'Narysować kreskę pod słowem. A w rozmowie: mocno coś zaznaczyć.',
      'Провести черту под словом. А в разговоре – особо что-то отметить.',
      'To draw a line under a word. In speech, to stress a point.',
    ],
    [
      ['*podkreśl* nowe słowa', 'подчеркни новые слова', 'underline the new words'],
      ['*podkreślam*, że to ważne', 'подчёркиваю: это важно', 'I must stress that this matters'],
      [
        'dyrektorka *podkreśliła*, że to pilne',
        'директор подчеркнула, что это срочно',
        'the head teacher stressed that it was urgent',
      ],
      [
        'zawsze *podkreślają* swoją rolę',
        'вечно подчёркивают свою роль',
        'they always play up their part',
      ],
    ],
    [
      [
        'Czerwonym długopisem *podkreślam* tylko to, co trzeba jeszcze powtórzyć.',
        'Красной ручкой я подчёркиваю только то, что нужно ещё повторить.',
        'I only underline in red what I still need to revise.',
      ],
      [
        'Teodor *podkreślił* datę dwiema równymi kreskami, oczywiście od linijki.',
        'Теодор подчеркнул дату двумя ровными чертами, разумеется по линейке.',
        'Teodor underlined the date with two neat lines, with a ruler, naturally.',
      ],
      [
        'Właściciel *podkreślił*, że mieszkanie jest ciche, i wtedy przejechał tramwaj.',
        'Хозяин подчеркнул, что квартира тихая, и тут мимо проехал трамвай.',
        'The landlord stressed that the flat was quiet, and just then a tram went by.',
      ],
    ],
    [
      ['*podkreślić* na czerwono', 'подчеркнуть красным', 'to underline in red'],
      ['warto *podkreślić*', 'стоит подчеркнуть', 'it’s worth stressing'],
    ]
  ),
  zeszyt: page(
    [
      'Cienka książka z pustymi kartkami, w której uczeń pisze na lekcji.',
      'Тонкая книжечка с чистыми листами, в которой ученик пишет на уроке.',
      'A thin book of blank pages that pupils write in at school.',
    ],
    [
      ['*zeszyt* w kratkę', 'тетрадь в клетку', 'a squared exercise book'],
      ['kartka z *zeszytu*', 'листок из тетради', 'a page from an exercise book'],
      ['pisać w *zeszycie*', 'писать в тетради', 'to write in an exercise book'],
      ['sprawdzić *zeszyty*', 'проверить тетради', 'to mark exercise books'],
      ['książka leży pod *zeszytem*', 'книга лежит под тетрадью', 'the book is under the notebook'],
    ],
    [
      [
        'Na kurs polskiego wystarczy jeden *zeszyt* i coś do pisania.',
        'Для курса польского хватит одной тетради и чего-нибудь, чем писать.',
        'For the Polish course one notebook and something to write with is enough.',
      ],
      [
        'Nauczycielka nie umiała przeczytać mojego *zeszytu*, więc na wszelki wypadek postawiła czwórkę.',
        'Учительница не смогла разобрать мою тетрадь и на всякий случай поставила четвёрку.',
        'The teacher couldn’t read what was in my exercise book, so she gave me a good mark to be on the safe side.',
      ],
      [
        'Szarlotka trzyma przepisy w starym *zeszycie*, którego najważniejsza strona jest cała w maśle.',
        'Шарлотка хранит рецепты в старой тетради, где самая важная страница вся в масле.',
        'Szarlotka keeps her recipes in an old notebook whose most important page is covered in butter.',
      ],
    ],
    [
      ['*zeszyt* w linie', 'тетрадь в линейку', 'a lined exercise book'],
      ['*zeszyt* do polskiego', 'тетрадь по польскому', 'a Polish exercise book'],
    ],
    [
      'Тетрадь «по математике» – zeszyt do matematyki: предлог do и родительный падеж.',
      'An exercise book for maths is zeszyt do matematyki, with do and the genitive.',
    ]
  ),
  długopis: page(
    [
      'Piszesz nim codziennie. W środku ma cienki wkład z tuszem, zwykle niebieskim.',
      'Ею пишут каждый день. Внутри тонкий стержень с пастой, обычно синей.',
      'The thing you write with every day. Inside there’s a thin refill of ink, usually blue.',
    ],
    [
      ['niebieski *długopis*', 'синяя ручка', 'a blue pen'],
      ['pisać *długopisem*', 'писать ручкой', 'to write with a pen'],
      ['nie mam *długopisu*', 'у меня нет ручки', 'I haven’t got a pen'],
      ['kubek na *długopisy*', 'стакан для ручек', 'a pen pot'],
      ['w *długopisie* skończył się tusz', 'в ручке кончилась паста', 'the pen has run out'],
    ],
    [
      [
        'Przepraszam, czy mogę na chwilę pożyczyć *długopis*?',
        'Извините, можно на минутку взять вашу ручку?',
        'Excuse me, may I borrow your pen for a moment?',
      ],
      [
        'Na egzamin weź dwa *długopisy*, bo jeden zawsze przestaje pisać.',
        'На экзамен возьми две ручки: одна обязательно перестанет писать.',
        'Take two pens to the exam, because one always stops writing.',
      ],
      [
        'Kupuję *długopisy* po dziesięć sztuk, a po tygodniu zostaje mi sama zatyczka.',
        'Я покупаю ручки по десять штук, а через неделю у меня остаётся один колпачок.',
        'I buy pens ten at a time, and a week later all I have left is one cap.',
      ],
    ],
    [
      ['podpisać się *długopisem*', 'расписаться ручкой', 'to sign in pen'],
      ['wkład do *długopisu*', 'стержень для ручки', 'a pen refill'],
    ],
    [
      'Ручка у двери – klamka, у чемодана – rączka. А пишут długopisem: творительный без предлога.',
      'Długopis is a ballpoint, pióro a fountain pen. You write długopisem, in the instrumental and with no preposition.',
    ]
  ),
  ołówek: page(
    [
      'Piszesz lub rysujesz nim na szaro, a błąd możesz wytrzeć gumką.',
      'Им пишут и рисуют серым, а ошибку можно стереть ластиком.',
      'You write or draw with it in grey, and you can rub out your mistakes.',
    ],
    [
      ['rysować *ołówkiem*', 'рисовать карандашом', 'to draw in pencil'],
      ['zatemperować *ołówek*', 'поточить карандаш', 'to sharpen a pencil'],
      ['szukam *ołówka*', 'ищу карандаш', 'I’m looking for a pencil'],
      ['trzy ostre *ołówki*', 'три острых карандаша', 'three sharp pencils'],
      ['pudełko *ołówków*', 'коробка карандашей', 'a box of pencils'],
    ],
    [
      [
        'W pierwszej klasie dzieci uczą się pisać *ołówkiem*.',
        'В первом классе дети учатся писать карандашом.',
        'In the first year of school children learn to write in pencil.',
      ],
      [
        'Masz może *ołówek*? Muszę szybko zapisać numer telefonu.',
        'У тебя нет карандаша? Мне надо быстро записать номер телефона.',
        'Do you happen to have a pencil? I need to write down a phone number quickly.',
      ],
      [
        'Teodor zatemperował wszystkie *ołówki* do tej samej długości i dopiero wtedy odetchnął.',
        'Теодор заточил все карандаши до одинаковой длины и только тогда вздохнул спокойно.',
        'Teodor sharpened all his pencils to the same length, and only then could he relax.',
      ],
    ],
    [
      ['szkic *ołówkiem*', 'набросок карандашом', 'a pencil sketch'],
      ['temperówka do *ołówków*', 'точилка для карандашей', 'a pencil sharpener'],
    ],
    [
      'Ołówek – только простой карандаш, а цветной – kredka. Беглое e: ołówek, но ołówka.',
      'Ołówek is only the grey one. A coloured pencil is kredka. The e drops out: ołówek, but ołówka.',
    ]
  ),
  gumka: page(
    [
      'Miękka kostka, która usuwa ślady ołówka. Także elastyczne kółko do włosów.',
      'Мягкий брусочек, который стирает карандаш. А ещё эластичное колечко для волос.',
      'A soft little block that rubs out pencil marks. Also a stretchy band for your hair.',
    ],
    [
      ['ołówek z *gumką*', 'карандаш с ластиком', 'a pencil with an eraser on the end'],
      ['pożycz mi *gumkę*', 'одолжи мне ластик', 'lend me your eraser'],
      ['dwie *gumki* do włosów', 'две резинки для волос', 'two hair bands'],
      ['*gumka* pękła', 'резинка лопнула', 'the band has snapped'],
      ['pudełko *gumek*', 'коробка резинок', 'a box of rubber bands'],
    ],
    [
      [
        'Zwiąż te papiery *gumką*, żeby się nie pogubiły.',
        'Стяни эти бумаги резинкой, чтобы они не потерялись.',
        'Put a rubber band round these papers so that they don’t get lost.',
      ],
      [
        'Rysuj na początku lekko, wtedy *gumka* łatwo usunie zbędne linie.',
        'Сначала рисуй без нажима, тогда ластик легко уберёт лишние линии.',
        'Draw lightly at first, then the eraser will easily remove the lines you don’t need.',
      ],
      [
        'Karolina zgubiła w tym roku sto *gumek* do włosów. Sto pierwsza była pożyczona.',
        'Каролина потеряла в этом году сто резинок для волос. Сто первую она брала у подруги.',
        'Karolina has lost a hundred hair bands this year. The hundred and first was borrowed.',
      ],
    ],
    [
      ['*gumka* do mazania', 'ластик', 'an eraser'],
      ['*gumka* do włosów', 'резинка для волос', 'a hair band'],
    ],
    [
      'Жвачка – guma do żucia. В аптеке слово gumka поймут как «презерватив», поэтому лучше уточнить: do włosów, do mazania.',
      'Chewing gum is guma do żucia. Informally gumka is also a condom, so say which you mean: do włosów, do mazania.',
    ]
  ),
  linijka: page(
    [
      'Prosty kawałek drewna albo plastiku z centymetrami. Także jeden rząd słów w tekście.',
      'Прямая деревянная или пластиковая планка с сантиметрами. А ещё один ряд слов в тексте.',
      'A straight piece of wood or plastic marked in centimetres. Also one row of words in a text.',
    ],
    [
      ['drewniana *linijka*', 'деревянная линейка', 'a wooden ruler'],
      ['zmierzyć *linijką*', 'измерить линейкой', 'to measure with a ruler'],
      ['przeczytaj pierwszą *linijkę*', 'прочитай первую строчку', 'read the first line'],
      ['wiersz ma osiem *linijek*', 'в стихотворении восемь строк', 'the poem has eight lines'],
      ['błąd w drugiej *linijce*', 'ошибка во второй строке', 'a mistake in the second line'],
    ],
    [
      [
        'Proszę podpisać się w ostatniej *linijce*, pod datą.',
        'Распишитесь, пожалуйста, в последней строке, под датой.',
        'Please sign on the last line, under the date.',
      ],
      [
        'Na jutrzejszą matematykę przynieście *linijkę*, ołówek i cyrkiel.',
        'На завтрашнюю математику принесите линейку, карандаш и циркуль.',
        'Bring a ruler, a pencil and a pair of compasses to tomorrow’s maths lesson.',
      ],
      [
        'Mail od szefa miał dwie *linijki*, a analizowaliśmy go całą przerwę.',
        'В письме шефа было две строчки, а мы анализировали его весь перерыв.',
        'The email from our boss was two lines long, and we analysed it for the whole break.',
      ],
    ],
    [
      ['równo jak od *linijki*', 'ровно, как по линейке', 'as straight as if drawn with a ruler'],
      ['kilka *linijek* tekstu', 'несколько строк текста', 'a few lines of text'],
    ],
    [
      '«Читать между строк» – czytać między wierszami, а не linijkami. Тетрадь «в линейку» – zeszyt w linie.',
      'To read between the lines is czytać między wierszami. Lined paper is papier w linie.',
    ]
  ),
  nożyczki: page(
    [
      'Dwa połączone ostrza, którymi tnie się papier, materiał i włosy.',
      'Два соединённых лезвия, которыми режут бумагу, ткань и волосы.',
      'Two blades joined together, for cutting paper, cloth and hair.',
    ],
    [
      ['ostre *nożyczki*', 'острые ножницы', 'sharp scissors'],
      ['ciąć *nożyczkami*', 'резать ножницами', 'to cut with scissors'],
      ['dwie pary *nożyczek*', 'двое ножниц', 'two pairs of scissors'],
      ['ślad kleju na *nożyczkach*', 'след клея на ножницах', 'a smear of glue on the scissors'],
    ],
    [
      [
        'Pożycz mi *nożyczki*, muszę obciąć metkę.',
        'Одолжи мне ножницы, надо срезать этикетку.',
        'Lend me your scissors, I need to cut off the label.',
      ],
      [
        'Dla dziecka wybierz *nożyczki* z zaokrąglonymi końcami.',
        'Ребёнку возьми ножницы с закруглёнными концами.',
        'For a child, choose scissors with rounded tips.',
      ],
      [
        'Kiedy Dzejson bierze do ręki *nożyczki*, klientki przestają plotkować i wstrzymują oddech.',
        'Когда Джейсон берёт в руки ножницы, клиентки перестают сплетничать и задерживают дыхание.',
        'When Dzejson picks up his scissors, his customers stop gossiping and hold their breath.',
      ],
    ],
    [
      ['*nożyczki* do paznokci', 'маникюрные ножницы', 'nail scissors'],
      ['*nożyczki* fryzjerskie', 'парикмахерские ножницы', 'hairdressing scissors'],
    ],
    [
      'Большие, для сада или металла, – nożyce. Счёт: jedne nożyczki, dwie pary nożyczek.',
      'Always plural: te nożyczki, dwie pary nożyczek. Big ones, for a hedge or metal, are nożyce.',
    ]
  ),
  świadectwo: page(
    [
      'Dokument ze szkoły ze wszystkimi ocenami. Uczniowie dostają go w czerwcu, ostatniego dnia szkoły.',
      'Школьный документ со всеми оценками. Его вручают в июне, в последний день учёбы.',
      'A document from school with all your marks. Pupils get it in June, on the last day of school.',
    ],
    [
      [
        '*świadectwo* z czerwonym paskiem',
        'табель отличника (с красной полосой)',
        'a school report with honours (a red stripe)',
      ],
      ['oceny na *świadectwie*', 'оценки в табеле', 'the marks on your school report'],
      ['kopia *świadectwa*', 'копия аттестата', 'a copy of the certificate'],
      ['wrócić ze *świadectwem*', 'вернуться с табелем', 'to come home with your report'],
      ['rozdanie *świadectw*', 'вручение табелей', 'the giving out of school reports'],
    ],
    [
      [
        'Do podania o pracę proszę dołączyć *świadectwo* ukończenia szkoły.',
        'К заявлению о приёме на работу приложите, пожалуйста, свидетельство об окончании школы.',
        'Please attach your school-leaving certificate to your job application.',
      ],
      [
        'Po odejściu z firmy dostaje się *świadectwo* pracy.',
        'При увольнении работник получает документ о своём стаже в фирме.',
        'When you leave a company, you get a certificate of employment.',
      ],
      [
        'Tata wciąż się chwali, że miał na *świadectwie* szóstkę. Z wuefu.',
        'Папа всё ещё хвастается, что у него в табеле была шестёрка. По физкультуре.',
        'Dad still boasts about the top mark on his school report. It was in PE.',
      ],
    ],
    [
      ['*świadectwo* dojrzałości', 'аттестат зрелости', 'a secondary-school leaving certificate'],
      ['*świadectwo* pracy', 'документ о стаже от работодателя', 'a certificate of employment'],
    ],
    [
      '«Свидетельство о рождении» – akt urodzenia, а справка – zaświadczenie. Świadectwo чаще всего школьное.',
      'A birth certificate is akt urodzenia, and a certificate that you need for some office is a zaświadczenie.',
    ]
  ),
  dyplom: page(
    [
      'Dokument po studiach albo nagroda na papierze, na przykład za pierwsze miejsce w zawodach.',
      'Документ после вуза или бумажная награда, например за первое место в соревнованиях.',
      'The document you get after university, or an award on paper, for example for coming first in a competition.',
    ],
    [
      ['*dyplom* ukończenia studiów', 'диплом о высшем образовании', 'a degree certificate'],
      ['praca bez *dyplomu*', 'работа без диплома', 'a job without a degree'],
      ['lekarka z *dyplomem*', 'врач с дипломом', 'a qualified doctor'],
      ['nazwisko na *dyplomie*', 'фамилия в дипломе', 'the name on the diploma'],
      ['wręczyć *dyplomy*', 'вручить дипломы', 'to hand out the diplomas'],
    ],
    [
      [
        'Pierwszego dnia pracy proszę przynieść oryginał *dyplomu* i dowód osobisty.',
        'В первый рабочий день принесите, пожалуйста, оригинал диплома и удостоверение личности.',
        'On your first day at work please bring your original degree certificate and your ID card.',
      ],
      [
        'Zapytaj na uczelni, czy twój zagraniczny *dyplom* będzie tu uznany.',
        'Спроси в вузе, признают ли здесь твой иностранный диплом.',
        'Ask at the university whether your foreign degree will be recognised here.',
      ],
      [
        'Szarlotka dostała *dyplom* za sernik, a jury dostało przepis, ale bez jednego składnika.',
        'Шарлотка получила диплом за творожный пирог, а жюри – рецепт, но без одного ингредиента.',
        'Szarlotka got a diploma for her cheesecake, and the jury got the recipe, minus one ingredient.',
      ],
    ],
    [
      ['*dyplom* magistra', 'диплом магистра', 'a master’s degree'],
      ['*dyplom* za pierwsze miejsce', 'грамота за первое место', 'a certificate for first place'],
    ],
    [
      'После школы дают świadectwo, а не dyplom. «Диплом с отличием» – dyplom z wyróżnieniem, грамота за победу – тоже dyplom.',
      'After school you get a świadectwo, after university a dyplom. With distinction is z wyróżnieniem.',
    ]
  ),
  matura: page(
    [
      'Duży egzamin po liceum albo technikum. Bez niego nie można iść na studia.',
      'Большой экзамен после лицея или техникума. Без него не поступить в вуз.',
      'The big exams at the end of secondary school. Without them you can’t go to university.',
    ],
    [
      ['zdać *maturę*', 'сдать матуру', 'to pass your school-leaving exams'],
      ['*matura* z polskiego', 'матура по польскому', 'the school-leaving exam in Polish'],
      ['uczyć się do *matury*', 'готовиться к матуре', 'to study for the final exams'],
      ['wakacje po *maturze*', 'каникулы после матуры', 'the holidays after the final exams'],
      ['tuż przed *maturą*', 'перед самой матурой', 'just before the final exams'],
    ],
    [
      [
        '*Matury* zaczynają się na początku maja, zaraz po długim weekendzie.',
        'Матура начинается в начале мая, сразу после майских праздников.',
        'The school-leaving exams start in early May, right after the long holiday weekend.',
      ],
      [
        'Syn napisał *maturę* i śpi, a my wreszcie możemy włączyć telewizor.',
        'Сын написал матуру и спит, а мы наконец-то можем включить телевизор.',
        'Our son has sat his final exams and is asleep, and at last we can turn on the TV.',
      ],
      [
        'Karolinie do dziś śni się, że za godzinę zaczyna się *matura* z fizyki.',
        'Каролине до сих пор снится, что через час начнётся матура по физике.',
        'Karolina still dreams that her physics final starts in an hour.',
      ],
    ],
    [
      ['*matura* próbna', 'пробная матура', 'mock final exams'],
      ['wyniki *matury*', 'результаты матуры', 'final exam results'],
      ['pisać *maturę*', 'писать матуру', 'to sit the final exams'],
    ],
    [
      'Matura – сам экзамен, а аттестат о нём – świadectwo dojrzałości. «Матура по физике» – matura z fizyki, с предлогом z.',
      'Zdawać maturę is to sit it, zdać maturę is to pass it. The subject takes z: matura z fizyki.',
    ]
  ),
};
