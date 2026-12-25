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
};
