import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  społeczeństwo: page(
    [
      'Wszyscy ludzie, którzy żyją razem w jednym kraju i od siebie zależą.',
      'Все люди, которые живут в одной стране и зависят друг от друга.',
      'All the people who live together in one country and depend on one another.',
    ],
    [
      ['polskie *społeczeństwo*', 'польское общество', 'Polish society'],
      ['dla dobra *społeczeństwa*', 'на благо общества', 'for the good of society'],
      ['służyć *społeczeństwu*', 'служить обществу', 'to serve society'],
      ['żyć w *społeczeństwie*', 'жить в обществе', 'to live in society'],
      ['nowoczesne *społeczeństwo*', 'современное общество', 'a modern society'],
    ],
    [
      [
        'Na lekcji mówiliśmy o tym, jak internet zmienia *społeczeństwo*.',
        'На уроке мы говорили о том, как интернет меняет общество.',
        'In class we talked about how the internet is changing society.',
      ],
      [
        'W *społeczeństwie* są ludzie, którzy czytają instrukcje. Znam jednego.',
        'В обществе есть люди, которые читают инструкции. Одного я знаю.',
        'There are people in society who read instructions. I know one.',
      ],
      [
        'Wolontariusze robią dla *społeczeństwa* więcej, niż widać na pierwszy rzut oka.',
        'Волонтёры делают для общества больше, чем видно на первый взгляд.',
        'Volunteers do more for society than meets the eye.',
      ],
    ],
    [
      ['starzejące się *społeczeństwo*', 'стареющее общество', 'an ageing society'],
      ['część *społeczeństwa*', 'часть общества', 'a part of society'],
    ],
    [
      'Общество как организация или кружок – stowarzyszenie или towarzystwo. «В обществе друзей» – w towarzystwie.',
      'Społeczeństwo is society as a whole. A club or association is stowarzyszenie or towarzystwo.',
    ]
  ),
  państwo: page(
    [
      'Kraj z własnym rządem, prawem i granicami.',
      'Страна как организация: со своим правительством, законами и границами.',
      'A country as an organisation, with its own government, law and borders.',
    ],
    [
      ['sąsiednie *państwo*', 'соседнее государство', 'a neighbouring state'],
      ['głowa *państwa*', 'глава государства', 'the head of state'],
      ['płaci *państwo*', 'платит государство', 'the state pays'],
      ['w każdym *państwie*', 'в каждом государстве', 'in every state'],
      ['kierować *państwem*', 'управлять государством', 'to run a state'],
      [
        '*państwa* Unii Europejskiej',
        'государства Евросоюза',
        'the member states of the European Union',
      ],
    ],
    [
      [
        'W Polsce głową *państwa* jest prezydent.',
        'В Польше глава государства – президент.',
        'In Poland the head of state is the president.',
      ],
      [
        'Do niektórych leków dopłaca *państwo*, więc w aptece płacimy mniej.',
        'Часть цены некоторых лекарств оплачивает государство, поэтому в аптеке мы платим меньше.',
        'The state subsidises some medicines, so we pay less at the chemist’s.',
      ],
      [
        'Profesor zna granice *państw* sprzed wieków, a swojego przystanku szuka codziennie.',
        'Профессор знает границы государств прошлых веков, а свою остановку ищет каждый день.',
        'The professor knows the borders of states centuries ago, but hunts for his bus stop daily.',
      ],
    ],
    [
      ['*państwo* prawa', 'правовое государство', 'a state governed by law'],
      ['granica *państwa*', 'государственная граница', 'the national border'],
    ],
    [
      'То же слово państwo – вежливое «вы» к компании или «господа»: Czy państwo czekają? Тогда глагол во множественном.',
      'Państwo also means “you” or “Mr and Mrs”, and then takes a plural verb: Czy państwo czekają?',
    ]
  ),
  rząd: page(
    [
      'Premier i ministrowie, którzy kierują sprawami kraju.',
      'Премьер и министры, которые ведут дела страны.',
      'The prime minister and the ministers who run the country.',
    ],
    [
      ['polski *rząd*', 'польское правительство', 'the Polish government'],
      ['rzecznik *rządu*', 'пресс-секретарь правительства', 'a government spokesperson'],
      ['stać na czele *rządu*', 'возглавлять правительство', 'to head the government'],
      ['mówili o *rządzie*', 'говорили о правительстве', 'they talked about the government'],
      ['spotkanie dwóch *rządów*', 'встреча двух правительств', 'a meeting of two governments'],
    ],
    [
      [
        '*Rząd* przyjął projekt i wysłał go do Sejmu.',
        'Правительство одобрило проект и отправило его в Сейм.',
        'The government approved the bill and sent it to the Sejm.',
      ],
      [
        'W wiadomościach powiedzieli, że *rząd* zmieni przepisy od stycznia.',
        'В новостях сказали, что правительство изменит правила с января.',
        'The news said the government will change the rules from January.',
      ],
      [
        'Karolina pytała o *rząd* tak długo, aż minister zaczął zerkać na drzwi.',
        'Каролина расспрашивала о правительстве так долго, что министр начал поглядывать на дверь.',
        'Karolina asked about the government for so long that the minister started eyeing the door.',
      ],
    ],
    [
      ['utworzyć *rząd*', 'сформировать правительство', 'to form a government'],
      [
        '*rząd* przyjmuje projekt',
        'правительство одобряет проект',
        'the government approves a bill',
      ],
    ],
    [
      'Rząd – ещё и «ряд» в театре, но формы другие: w rządzie – в правительстве, w rzędzie – в ряду.',
      'Rząd is also a row of seats, with other forms: w rządzie is in the government, w rzędzie in a row.',
    ]
  ),
  ustawa: page(
    [
      'Prawo zapisane i przyjęte przez parlament.',
      'Конкретный закон как документ, принятый парламентом.',
      'A particular law, written down and passed by parliament.',
    ],
    [
      ['nowa *ustawa*', 'новый закон', 'a new act'],
      ['projekt *ustawy*', 'законопроект', 'a bill'],
      ['przyjąć *ustawę*', 'принять закон', 'to pass an act'],
      ['zgodnie z *ustawą*', 'в соответствии с законом', 'in accordance with the act'],
      ['zmiany w *ustawie*', 'поправки к закону', 'changes to the act'],
    ],
    [
      [
        'Zanim *ustawa* zacznie obowiązywać, musi ją podpisać prezydent.',
        'Прежде чем закон вступит в силу, его должен подписать президент.',
        'Before an act comes into force, the president has to sign it.',
      ],
      [
        'Księgowa mówi, że od nowej *ustawy* przybyło jej tylko formularzy.',
        'Бухгалтер говорит, что от нового закона у неё прибавилось только бланков.',
        'The accountant says the new act has brought her nothing but more forms.',
      ],
      [
        'Te zasady wynikają z dwóch różnych *ustaw*.',
        'Эти правила следуют из двух разных законов.',
        'These rules come from two different acts.',
      ],
    ],
    [
      ['uchwalić *ustawę*', 'принять закон', 'to pass an act'],
      ['*ustawa* o ochronie zwierząt', 'закон о защите животных', 'the animal protection act'],
    ],
    [
      'Это не «устав»: устав организации – statut, а в армии – regulamin.',
      'Ustawa is an act of parliament; the rules of a club are its statut.',
    ]
  ),
  prawo: page(
    [
      'To, co ci się należy, albo wszystkie przepisy w kraju razem.',
      'То, что тебе положено, или все законы страны вместе.',
      'Something you are entitled to, or all the laws of a country taken together.',
    ],
    [
      ['studiować *prawo*', 'изучать право', 'to study law'],
      ['znać swoje *prawa*', 'знать свои права', 'to know your rights'],
      ['to niezgodne z *prawem*', 'это незаконно', 'that’s against the law'],
      ['łamać *prawo*', 'нарушать закон', 'to break the law'],
      ['wbrew *prawu*', 'вопреки закону', 'contrary to the law'],
    ],
    [
      [
        'Rzecz kupioną przez internet zwykle masz *prawo* zwrócić w ciągu czternastu dni.',
        'Купленное через интернет ты обычно имеешь право вернуть в течение четырнадцати дней.',
        'You usually have the right to return something bought online within fourteen days.',
      ],
      [
        '*Prawo* pozwala tu parkować, ale betonowy słupek jest innego zdania.',
        'Закон разрешает здесь парковаться, но бетонный столбик другого мнения.',
        'The law lets you park here, but the concrete bollard disagrees.',
      ],
      [
        'Teodor przeczytał o *prawach* pasażera, zanim kupił bilet.',
        'Теодор прочитал о правах пассажира раньше, чем купил билет.',
        'Teodor read up on passenger rights before buying the ticket.',
      ],
    ],
    [
      ['*prawo* jazdy', 'водительские права', 'a driving licence'],
      ['*prawa* człowieka', 'права человека', 'human rights'],
    ],
    [
      'Право на что-то – prawo do и родительный: do urlopu. А prawie – это чаще всего «почти».',
      'A right to something is prawo do with the genitive. And prawie usually means “almost”.',
    ]
  ),
  obywatel: page(
    [
      'Człowiek, który należy do państwa i ma w nim prawa i obowiązki.',
      'Человек с гражданством: у него есть права и обязанности в этом государстве.',
      'A person who belongs to a state, with rights and duties there.',
    ],
    [
      ['polski *obywatel*', 'польский гражданин', 'a Polish citizen'],
      ['prawa *obywatela*', 'права гражданина', 'a citizen’s rights'],
      ['pomagać *obywatelom*', 'помогать гражданам', 'to help citizens'],
      ['informacje dla *obywateli*', 'информация для граждан', 'information for citizens'],
      ['jest *obywatelem* Kanady', 'он гражданин Канады', 'he is a Canadian citizen'],
    ],
    [
      [
        '*Obywatele* Unii mogą pracować w Polsce bez zezwolenia.',
        'Граждане Евросоюза могут работать в Польше без разрешения.',
        'EU citizens can work in Poland without a permit.',
      ],
      [
        'Wniosek o dowód może złożyć każdy dorosły *obywatel*.',
        'Заявление на удостоверение личности может подать любой взрослый гражданин.',
        'Any adult citizen can apply for an identity card.',
      ],
      [
        'Pan Rudek uważa się za spokojnego *obywatela*, dopóki nikt nie wierci.',
        'Рудек считает себя мирным гражданином, пока никто не сверлит.',
        'Rudek considers himself a peaceful citizen, as long as nobody is drilling.',
      ],
    ],
    [
      ['*obywatel* Unii Europejskiej', 'гражданин Евросоюза', 'an EU citizen'],
      ['obowiązek *obywatela*', 'долг гражданина', 'a citizen’s duty'],
    ],
    [
      'Множественное – obywatele, не obywateli: это родительный. Гражданка – obywatelka.',
      'The plural is obywatele; a woman is obywatelka, and citizenship is obywatelstwo.',
    ]
  ),
  mieszkaniec: page(
    [
      'Ktoś, kto mieszka w danym mieście, wsi albo domu.',
      'Тот, кто живёт в определённом городе, деревне или доме.',
      'Somebody who lives in a particular town, village or building.',
    ],
    [
      ['*mieszkaniec* Gdańska', 'житель Гданьска', 'a resident of Gdańsk'],
      ['parking dla *mieszkańców*', 'парковка для жильцов', 'residents’ parking'],
      ['zapytać *mieszkańca*', 'спросить местного жителя', 'to ask a local'],
      ['miasto i jego *mieszkańcy*', 'город и его жители', 'the city and its people'],
      ['rozmowa z *mieszkańcami*', 'разговор с жителями', 'a talk with the residents'],
    ],
    [
      [
        '*Mieszkańcy* ulicy chcą progu zwalniającego przed szkołą.',
        'Жители улицы хотят лежачего полицейского перед школой.',
        'The people in the street want a speed bump outside the school.',
      ],
      [
        'Dzejson zna wszystkich *mieszkańców* osiedla, przynajmniej od tyłu.',
        'Джейсон знает всех жителей микрорайона, по крайней мере с затылка.',
        'Dzejson knows everyone on the estate, at least from the back of the head.',
      ],
      [
        'Ilu *mieszkańców* ma twoje miasto?',
        'Сколько жителей в твоём городе?',
        'How many people live in your town?',
      ],
    ],
    [
      ['stały *mieszkaniec*', 'постоянный житель', 'a permanent resident'],
      ['liczba *mieszkańców*', 'численность населения', 'the number of inhabitants'],
    ],
    [
      'В косвенных падежах e пропадает: mieszkaniec, но mieszkańca, mieszkańcy. «Жилец» квартиры по найму – lokator.',
      'The e drops out: mieszkaniec, but mieszkańca, mieszkańcy. A tenant is lokator.',
    ]
  ),
  wybory: page(
    [
      'Dzień, w którym ludzie głosują na tych, którzy mają rządzić.',
      'День, когда люди голосованием решают, кто будет править или представлять их.',
      'The day people vote for those who will govern or speak for them.',
    ],
    [
      ['iść na *wybory*', 'идти на выборы', 'to go and vote'],
      ['wyniki *wyborów*', 'результаты выборов', 'the election results'],
      ['sondaże przed *wyborami*', 'опросы перед выборами', 'pre-election polls'],
      ['termin *wyborów*', 'дата выборов', 'the election date'],
      ['mówią o *wyborach*', 'говорят о выборах', 'they’re talking about the election'],
    ],
    [
      [
        'W Polsce *wybory* są w dzień wolny od pracy.',
        'В Польше выборы проходят в нерабочий день.',
        'In Poland elections are held on a day off work.',
      ],
      [
        'Na *wybory* weź dowód osobisty albo inny dokument ze zdjęciem.',
        'На выборы возьми удостоверение личности или другой документ с фотографией.',
        'Take your identity card or another photo document to vote.',
      ],
      [
        'Po *wyborach* plakaty wiszą jeszcze kilka tygodni i z każdym deszczem smutnieją.',
        'После выборов плакаты висят ещё несколько недель и с каждым дождём грустнеют.',
        'After an election the posters stay up for a few more weeks, looking sadder with every shower.',
      ],
    ],
    [
      ['*wybory* do Sejmu', 'выборы в Сейм', 'elections to the Sejm'],
      ['wygrać *wybory*', 'победить на выборах', 'to win an election'],
    ],
    [
      'Только множественное: te wybory, były wybory. Единственное wybór – это «выбор». Победить на выборах – wygrać wybory, без предлога.',
      'Always plural in this sense: te wybory były. The singular wybór means a choice.',
    ]
  ),
  głosować: page(
    [
      'Wybierać kogoś albo coś, oddając swój głos.',
      'Отдавать свой голос за кого-то или за что-то.',
      'To choose somebody or something by casting your vote.',
    ],
    [
      ['idę *zagłosować*', 'иду голосовать', 'I’m going to vote'],
      ['*głosujemy* za przerwą', 'голосуем за перерыв', 'we’re voting for a break'],
      ['na kogo *głosujesz*?', 'за кого ты голосуешь?', 'who are you voting for?'],
      ['nie *zagłosowała*', 'она не проголосовала', 'she didn’t vote'],
      ['*zagłosuj* w aplikacji', 'проголосуй в приложении', 'vote in the app'],
    ],
    [
      [
        'W Polsce można *głosować*, kiedy skończy się osiemnaście lat.',
        'В Польше голосовать можно с восемнадцати лет.',
        'In Poland you can vote from the age of eighteen.',
      ],
      [
        'Za windą *zagłosowali* wszyscy oprócz mieszkańca parteru.',
        'За лифт проголосовали все, кроме жильца с первого этажа.',
        'Everybody voted for the lift except the man on the ground floor.',
      ],
      [
        'Jeśli chcesz *zagłosować* poza swoim miastem, załatw to przed wyborami.',
        'Если хочешь проголосовать не в своём городе, оформи это до выборов.',
        'If you want to vote away from your home town, sort it out before the election.',
      ],
    ],
    [
      ['*głosować* na kandydata', 'голосовать за кандидата', 'to vote for a candidate'],
      ['*głosować* przeciw', 'голосовать против', 'to vote against'],
    ],
    [
      'За человека – na: głosować na kogoś. За или против предложения – za projektem, przeciw projektowi.',
      'For a person it’s na: głosować na kogoś. For or against a proposal it’s za or przeciw.',
    ]
  ),
  władza: page(
    [
      'Możliwość decydowania o innych. „Władze” to ludzie, którzy rządzą.',
      'Возможность решать за других. Во множественном – те, кто руководит.',
      'The power to decide for others. In the plural, the people in charge.',
    ],
    [
      ['dojść do *władzy*', 'прийти к власти', 'to come to power'],
      ['mieć *władzę*', 'обладать властью', 'to have power'],
      ['trzy rodzaje *władzy*', 'три ветви власти', 'three branches of power'],
      ['*władze* miasta', 'городские власти', 'the city authorities'],
      [
        'list do *władz* uczelni',
        'письмо руководству вуза',
        'a letter to the university authorities',
      ],
    ],
    [
      [
        '*Władze* miasta zamknęły most na czas remontu.',
        'Городские власти закрыли мост на время ремонта.',
        'The city authorities have closed the bridge for repairs.',
      ],
      [
        'Grafik to jedyna *władza*, jaką ma nasz kierownik, ale korzysta z niej chętnie.',
        'График – единственная власть нашего начальника, зато пользуется он ею охотно.',
        'The rota is our manager’s only power, but he does enjoy using it.',
      ],
      [
        '*Władza* w Polsce dzieli się na ustawodawczą, wykonawczą i sądowniczą.',
        'Власть в Польше делится на законодательную, исполнительную и судебную.',
        'Power in Poland is divided into legislative, executive and judicial.',
      ],
    ],
    [
      ['*władze* lokalne', 'местные власти', 'the local authorities'],
      ['objąć *władzę*', 'взять власть', 'to take power'],
    ]
  ),
  wolność: page(
    [
      'Stan, w którym możesz sam decydować, co robisz i mówisz.',
      'Когда сам решаешь, что делать и говорить, и никто не стоит над душой.',
      'Being able to decide for yourself what you do and say.',
    ],
    [
      ['*wolność* słowa', 'свобода слова', 'freedom of speech'],
      ['walczyć o *wolność*', 'бороться за свободу', 'to fight for freedom'],
      ['poczucie *wolności*', 'чувство свободы', 'a sense of freedom'],
      ['cieszyć się *wolnością*', 'наслаждаться свободой', 'to enjoy your freedom'],
      ['prawa i *wolności*', 'права и свободы', 'rights and freedoms'],
    ],
    [
      [
        'Konstytucja daje każdemu *wolność* wyboru miejsca zamieszkania.',
        'Конституция даёт каждому свободу выбора места жительства.',
        'The constitution gives everyone the freedom to choose where to live.',
      ],
      [
        'Na rowerze czuję *wolność*, przynajmniej do pierwszej górki.',
        'На велосипеде я чувствую свободу, по крайней мере до первой горки.',
        'On a bike I feel free, at least until the first hill.',
      ],
      [
        'Twoja *wolność* kończy się tam, gdzie zaczyna się moja cisza nocna.',
        'Твоя свобода кончается там, где начинается мой ночной покой.',
        'Your freedom ends where my quiet hours begin.',
      ],
    ],
    [
      ['*wolność* wyboru', 'свобода выбора', 'freedom of choice'],
      ['odzyskać *wolność*', 'снова обрести свободу', 'to regain your freedom'],
    ],
    [
      'Wolny – «свободный», но ещё и «медленный»: wolny pociąg идёт не спеша. Выходной – dzień wolny.',
      'Wolny means free, but also slow: wolny pociąg is a slow train.',
    ]
  ),
  sprawiedliwy: page(
    [
      'Taki, który każdego traktuje równo i daje każdemu to, co mu się należy.',
      'Такой, что никого не обделяет и даёт каждому то, что он заслужил.',
      'Treating everyone equally and giving each what they deserve.',
    ],
    [
      ['*sprawiedliwy* sędzia', 'справедливый судья', 'a fair judge'],
      ['*sprawiedliwa* ocena', 'справедливая оценка', 'a fair mark'],
      ['to nie jest *sprawiedliwe*', 'это несправедливо', 'that isn’t fair'],
      [
        'walczyć o *sprawiedliwą* płacę',
        'бороться за справедливую оплату',
        'to fight for fair pay',
      ],
      [
        'szukać *sprawiedliwego* rozwiązania',
        'искать справедливое решение',
        'to look for a fair solution',
      ],
    ],
    [
      [
        'Profesor stawia *sprawiedliwe* oceny, tylko czasem nie tym studentom.',
        'Профессор ставит справедливые оценки, только иногда не тем студентам.',
        'The professor gives fair marks, just sometimes to the wrong students.',
      ],
      [
        'Czy to *sprawiedliwe*, że zawsze ja wynoszę śmieci?',
        'Разве это справедливо, что мусор всегда выношу я?',
        'Is it fair that I’m always the one taking the rubbish out?',
      ],
      [
        'Mecz sędziował bardzo *sprawiedliwy* człowiek i obie drużyny miały do niego pretensje.',
        'Матч судил очень справедливый человек, и обе команды были им недовольны.',
        'The match had a very fair referee, and both teams complained about him.',
      ],
    ],
    [
      ['*sprawiedliwy* wyrok', 'справедливый приговор', 'a just verdict'],
      ['*sprawiedliwy* podział', 'справедливый раздел', 'a fair share-out'],
    ]
  ),
  sąd: page(
    [
      'Miejsce i ludzie, którzy rozstrzygają spory i oceniają, kto złamał prawo.',
      'Здесь разрешают споры и решают, кто нарушил закон.',
      'Where disputes are settled and it is decided who has broken the law.',
    ],
    [
      ['*sąd* rejonowy', 'районный суд', 'a district court'],
      ['iść do *sądu*', 'обратиться в суд', 'to go to court'],
      ['zeznawać w *sądzie*', 'давать показания в суде', 'to testify in court'],
      ['stanąć przed *sądem*', 'предстать перед судом', 'to appear in court'],
      ['wyroki *sądów*', 'решения судов', 'court rulings'],
    ],
    [
      [
        '*Sąd* odroczył rozprawę, bo świadek utknął w korku.',
        'Суд отложил заседание, потому что свидетель застрял в пробке.',
        'The court adjourned because the witness was stuck in traffic.',
      ],
      [
        'Sprawa o płot leży w *sądzie* tak długo, że płot się przewrócił.',
        'Дело о заборе лежит в суде так долго, что забор упал.',
        'The case about the fence has been in court so long that the fence has fallen down.',
      ],
      [
        'Przepraszam, gdzie jest *sąd*? Za kwadrans mam rozprawę.',
        'Простите, где здесь суд? У меня через пятнадцать минут заседание.',
        'Excuse me, where’s the court? My hearing is in fifteen minutes.',
      ],
    ],
    [
      ['podać do *sądu*', 'подать в суд на кого-то', 'to take somebody to court'],
      ['orzeczenie *sądu*', 'решение суда', 'a court ruling'],
    ],
    [
      '«Подать в суд на соседа» – podać sąsiada do sądu: человек в винительном, без «на».',
      'To sue somebody is podać kogoś do sądu, with the person as a direct object.',
    ]
  ),
  wyrok: page(
    [
      'Decyzja sądu na koniec sprawy.',
      'То, что суд постановил в конце дела.',
      'What the court decides at the end of a case.',
    ],
    [
      ['ogłosić *wyrok*', 'огласить приговор', 'to announce the verdict'],
      ['czekać na *wyrok*', 'ждать решения суда', 'to await the ruling'],
      ['odwołać się od *wyroku*', 'обжаловать приговор', 'to appeal against a verdict'],
      ['zgodnie z *wyrokiem*', 'согласно решению суда', 'according to the ruling'],
      ['*wyroki* w podobnych sprawach', 'решения по похожим делам', 'rulings in similar cases'],
    ],
    [
      [
        'Od tego *wyroku* można się jeszcze odwołać.',
        'Это решение суда ещё можно обжаловать.',
        'This ruling can still be appealed.',
      ],
      [
        'Sędzia przeczytał *wyrok* i od razu spojrzał na zegarek.',
        'Судья зачитал приговор и сразу посмотрел на часы.',
        'The judge read out the verdict and immediately looked at his watch.',
      ],
      [
        'W gazecie opisali kilka ciekawych *wyroków* w sprawach konsumentów.',
        'В газете описали несколько интересных решений по делам потребителей.',
        'The paper described some interesting rulings in consumer cases.',
      ],
    ],
    [
      ['wydać *wyrok*', 'вынести приговор', 'to pass a verdict'],
      ['prawomocny *wyrok*', 'вступивший в силу приговор', 'a final ruling'],
    ],
    [
      'Wyrok – не только приговор, но и решение по гражданскому делу. Обжаловать – odwołać się od wyroku.',
      'Wyrok covers civil cases too, not only criminal ones. You appeal od wyroku, with od and the genitive.',
    ]
  ),
  przestępstwo: page(
    [
      'Poważne złamanie prawa, za które grozi kara.',
      'Серьёзное нарушение закона, за которое грозит наказание.',
      'A serious breaking of the law that carries a punishment.',
    ],
    [
      ['popełnić *przestępstwo*', 'совершить преступление', 'to commit a crime'],
      ['ofiara *przestępstwa*', 'жертва преступления', 'a victim of crime'],
      ['oskarżony o *przestępstwo*', 'обвиняемый в преступлении', 'charged with a crime'],
      [
        'walka z *przestępstwami* w sieci',
        'борьба с преступлениями в интернете',
        'the fight against online crime',
      ],
      ['liczba *przestępstw*', 'число преступлений', 'the number of crimes'],
    ],
    [
      [
        'Kradzież hasła i pieniędzy z konta to *przestępstwo*.',
        'Украсть пароль и деньги со счёта – это преступление.',
        'Stealing a password and money from an account is a crime.',
      ],
      [
        'Jeśli widzisz *przestępstwo*, dzwoń pod numer sto dwanaście.',
        'Если видишь преступление, звони по номеру сто двенадцать.',
        'If you see a crime, ring one one two.',
      ],
      [
        'Pan Rudek czyta kryminały i podejrzewa o *przestępstwo* każdego kuriera.',
        'Рудек читает детективы и подозревает в преступлении каждого курьера.',
        'Rudek reads detective novels and suspects every courier of a crime.',
      ],
    ],
    [
      ['drobne *przestępstwo*', 'мелкое преступление', 'a petty crime'],
      ['zgłosić *przestępstwo*', 'заявить о преступлении', 'to report a crime'],
    ],
    [
      'Мелкое нарушение вроде перехода на красный – не przestępstwo, а wykroczenie.',
      'A minor offence such as jaywalking is wykroczenie, not przestępstwo.',
    ]
  ),
  więzienie: page(
    [
      'Zamknięte miejsce, gdzie przebywają ludzie skazani przez sąd.',
      'Закрытое учреждение, где отбывают срок по приговору суда.',
      'A locked place where people sentenced by a court are kept.',
    ],
    [
      ['siedzieć w *więzieniu*', 'сидеть в тюрьме', 'to be in prison'],
      ['wyjść z *więzienia*', 'выйти из тюрьмы', 'to get out of prison'],
      ['za to grozi *więzienie*', 'за это грозит тюрьма', 'you can go to prison for that'],
      ['mury *więzienia*', 'стены тюрьмы', 'the prison walls'],
      ['jedno z najstarszych *więzień*', 'одна из старейших тюрем', 'one of the oldest prisons'],
    ],
    [
      [
        'Sąd skazał oszusta na trzy lata *więzienia*.',
        'Суд приговорил мошенника к трём годам тюрьмы.',
        'The court sentenced the fraudster to three years in prison.',
      ],
      [
        'W dawnym *więzieniu* jest teraz muzeum i kawiarnia.',
        'В бывшей тюрьме теперь музей и кафе.',
        'The old prison is now a museum and a café.',
      ],
      [
        'Mój pokój to nie *więzienie*, chociaż w czasie sesji trudno zauważyć różnicę.',
        'Моя комната – не тюрьма, хотя в сессию разницу заметить трудно.',
        'My room isn’t a prison, though at exam time it’s hard to tell the difference.',
      ],
    ],
    [
      ['kara *więzienia*', 'лишение свободы', 'a prison sentence'],
      ['trafić do *więzienia*', 'попасть в тюрьму', 'to end up in prison'],
    ],
    [
      'Więzień – это заключённый, а więzienie – тюрьма. Но więzień – ещё и родительный множественного «тюрем».',
      'Więzień is a prisoner, więzienie a prison – though więzień is also the genitive plural of prison.',
    ]
  ),
  kara: page(
    [
      'Coś niemiłego, co spotyka kogoś za złamanie zasady. Często pieniądze.',
      'То неприятное, что получают за нарушение. Часто это деньги.',
      'Something unpleasant you get for breaking a rule. Often it is money.',
    ],
    [
      ['surowa *kara*', 'суровое наказание', 'a harsh punishment'],
      ['pod *karą* grzywny', 'под угрозой штрафа', 'on pain of a fine'],
      ['za *karę*', 'в наказание', 'as a punishment'],
      ['zapłacić *karę*', 'заплатить штраф', 'to pay a penalty'],
      ['lista *kar*', 'список штрафов', 'a list of penalties'],
    ],
    [
      [
        'Za jazdę bez biletu grozi *kara*, i to większa niż cena biletu.',
        'За проезд без билета грозит штраф, причём побольше цены билета.',
        'Travelling without a ticket carries a penalty, and a bigger one than the fare.',
      ],
      [
        'W umowie są *kary* za jej wcześniejsze zerwanie.',
        'В договоре есть неустойки за досрочное расторжение.',
        'The contract has penalties for ending it early.',
      ],
      [
        'Za *karę* Dzejson musi przez tydzień słuchać własnych rad o porannym bieganiu.',
        'В наказание Джейсон неделю должен слушать собственные советы об утренних пробежках.',
        'As a punishment, Dzejson has to listen to his own advice on morning runs for a week.',
      ],
    ],
    [
      ['*kara* pieniężna', 'денежный штраф', 'a fine'],
      ['ponieść *karę*', 'понести наказание', 'to be punished'],
    ],
    [
      'Штраф от полиции на дороге – mandat, от суда – grzywna. За просрочку в библиотеке или по договору – kara.',
      'A police ticket is mandat, a court fine grzywna; a late fee or contract penalty is kara.',
    ]
  ),
  zakaz: page(
    [
      'Przepis albo znak, który mówi, czego nie wolno robić.',
      'Правило или знак: вот этого делать нельзя.',
      'A rule or a sign telling you what you must not do.',
    ],
    [
      ['*zakaz* palenia', 'курить запрещено', 'no smoking'],
      ['złamać *zakaz*', 'нарушить запрет', 'to break a ban'],
      ['mimo *zakazu*', 'несмотря на запрет', 'despite the ban'],
      ['tablica z *zakazem* kąpieli', 'табличка «купаться запрещено»', 'a “no swimming” sign'],
      ['pełno *zakazów*', 'полно запретов', 'bans everywhere'],
    ],
    [
      [
        'Tu jest *zakaz* wjazdu, zawróć przy sklepie.',
        'Здесь въезд запрещён, развернись у магазина.',
        'No entry here, turn round by the shop.',
      ],
      [
        'Brat dostał od lekarza *zakaz* dźwigania i od razu oddał mi walizkę.',
        'Брату врач запретил поднимать тяжести, и он тут же отдал мне чемодан.',
        'The doctor banned my brother from lifting, and he handed me his suitcase at once.',
      ],
      [
        'Na klatce schodowej obowiązują dwa *zakazy* i nikt nie pamięta drugiego.',
        'В подъезде действуют два запрета, и второй никто не помнит.',
        'There are two bans on the stairwell, and nobody remembers the second.',
      ],
    ],
    [
      ['*zakaz* wstępu', 'вход воспрещён', 'no admittance'],
      ['wprowadzić *zakaz*', 'ввести запрет', 'to introduce a ban'],
    ],
    [
      'Zakaz – «запрет», а не «заказ»: заказ – это zamówienie.',
      'Zakaz is a ban. An order in a shop or restaurant is zamówienie.',
    ]
  ),
  pozwolić: page(
    [
      'Powiedzieć „tak, możesz” albo dać możliwość.',
      'Сказать «можно» или дать возможность что-то сделать.',
      'To say “yes, you may”, or to make something possible.',
    ],
    [
      ['*pozwól* mi skończyć', 'дай мне договорить', 'let me finish'],
      ['*pozwoli* pani, że usiądę', 'с вашего позволения я присяду', 'do you mind if I sit down?'],
      ['nie mogę sobie na to *pozwolić*', 'не могу себе этого позволить', 'I can’t afford it'],
      ['szef nie *pozwala*', 'шеф не разрешает', 'the boss won’t allow it'],
      ['przepisy na to *pozwalają*', 'правила это допускают', 'the rules permit it'],
    ],
    [
      [
        'Jeśli pogoda *pozwoli*, zjemy obiad na balkonie.',
        'Если погода позволит, пообедаем на балконе.',
        'Weather permitting, we’ll have lunch on the balcony.',
      ],
      [
        'Czy właściciel *pozwolił* ci pomalować ściany?',
        'Хозяин квартиры разрешил тебе покрасить стены?',
        'Has the landlord let you paint the walls?',
      ],
      [
        'Aplikacja nie *pozwala* usunąć konta, za to chętnie pozwala kupić abonament.',
        'Приложение не даёт удалить аккаунт, зато охотно даёт купить подписку.',
        'The app won’t let you delete your account, but happily lets you buy a subscription.',
      ],
    ],
    [
      ['*pozwolić* sobie na urlop', 'позволить себе отпуск', 'to treat yourself to a holiday'],
      [
        '*pozwolić* dzieciom na lody',
        'разрешить детям мороженое',
        'to let the children have ice cream',
      ],
    ],
    [
      'Кому – дательный: pozwól mi, pozwolili dzieciom. Дальше инфинитив без предлога: pozwól mi iść.',
      'The person takes the dative: pozwól mi iść, not “pozwól mnie”.',
    ]
  ),
  przestrzegać: page(
    [
      'Robić tak, jak każą zasady.',
      'Делать так, как велят правила.',
      'To do what the rules tell you to.',
    ],
    [
      ['*przestrzegaj* przepisów', 'соблюдай правила', 'follow the rules'],
      ['*przestrzegamy* terminów', 'мы соблюдаем сроки', 'we keep to deadlines'],
      ['nikt tego nie *przestrzega*', 'этого никто не соблюдает', 'nobody observes that'],
      [
        'zawsze *przestrzegała* diety',
        'она всегда соблюдала диету',
        'she always stuck to her diet',
      ],
      ['proszę *przestrzegać* ciszy', 'просьба соблюдать тишину', 'please keep quiet'],
    ],
    [
      [
        'Kierowca autobusu musi *przestrzegać* przerw na odpoczynek.',
        'Водитель автобуса обязан соблюдать перерывы на отдых.',
        'A bus driver has to take the required rest breaks.',
      ],
      [
        'Teodor *przestrzega* terminów ważności, nawet na soli.',
        'Теодор соблюдает сроки годности, даже на соли.',
        'Teodor observes best-before dates, even on salt.',
      ],
      [
        'Jeśli wszyscy *przestrzegają* grafiku, pralka jest wolna w sobotę.',
        'Если все соблюдают график, в субботу стиральная машина свободна.',
        'If everyone sticks to the rota, the washing machine is free on Saturday.',
      ],
    ],
    [
      ['*przestrzegać* prawa', 'соблюдать закон', 'to obey the law'],
      ['ściśle *przestrzegać*', 'строго соблюдать', 'to observe strictly'],
    ],
    [
      'Соблюдать что – родительный: przestrzegać zasad. А przestrzegać kogoś przed czymś значит «предостерегать».',
      'It takes the genitive: przestrzegać zasad. Przestrzegać kogoś przed czymś means to warn.',
    ]
  ),
  wolontariusz: page(
    [
      'Ktoś, kto pomaga z własnej woli i bez zapłaty.',
      'Тот, кто помогает по своему желанию и бесплатно.',
      'Somebody who helps of their own free will, without pay.',
    ],
    [
      ['szukamy *wolontariusza*', 'ищем волонтёра', 'we’re looking for a volunteer'],
      ['zostać *wolontariuszem*', 'стать волонтёром', 'to become a volunteer'],
      ['praca dla *wolontariuszy*', 'работа для волонтёров', 'work for volunteers'],
      ['dziękujemy *wolontariuszom*', 'спасибо волонтёрам', 'thank you to our volunteers'],
      ['biegacze i *wolontariusze*', 'бегуны и волонтёры', 'runners and volunteers'],
    ],
    [
      [
        'Na trasie biegu *wolontariusze* rozdawali wodę i banany.',
        'На трассе забега волонтёры раздавали воду и бананы.',
        'Volunteers along the race route handed out water and bananas.',
      ],
      [
        'Zanim zostaniesz *wolontariuszem*, sprawdź, ile naprawdę masz wolnych sobót.',
        'Прежде чем стать волонтёром, проверь, сколько у тебя на самом деле свободных суббот.',
        'Before becoming a volunteer, check how many free Saturdays you really have.',
      ],
      [
        'Czy *wolontariusz* dostaje zaświadczenie, które można dołączyć do CV?',
        'Выдают ли волонтёру справку, которую можно приложить к резюме?',
        'Does a volunteer get a certificate to attach to a CV?',
      ],
    ],
    [
      ['*wolontariusz* w hospicjum', 'волонтёр в хосписе', 'a hospice volunteer'],
      ['zgłosić się na *wolontariusza*', 'вызваться в волонтёры', 'to sign up as a volunteer'],
    ],
    [
      'Доброволец в армии – ochotnik. Само волонтёрство – wolontariat.',
      'The work itself is wolontariat. A volunteer for the army or a task is ochotnik.',
    ]
  ),
  bieda: page(
    [
      'Kiedy nie starcza pieniędzy nawet na najważniejsze rzeczy.',
      'Когда денег не хватает даже на самое нужное.',
      'When there isn’t enough money even for the essentials.',
    ],
    [
      ['żyć w *biedzie*', 'жить в бедности', 'to live in poverty'],
      ['wyjść z *biedy*', 'выбиться из бедности', 'to get out of poverty'],
      ['walczyć z *biedą*', 'бороться с бедностью', 'to fight poverty'],
      ['klepać *biedę*', 'еле сводить концы с концами', 'to scrape by'],
      ['od *biedy*', 'на худой конец', 'at a pinch'],
    ],
    [
      [
        'Fundacja pomaga rodzinom, które żyją w *biedzie*.',
        'Фонд помогает семьям, которые живут в бедности.',
        'The foundation helps families living in poverty.',
      ],
      [
        'Od *biedy* ten sweter nada się jeszcze na jedną zimę.',
        'На худой конец этот свитер послужит ещё одну зиму.',
        'At a pinch this jumper will do for one more winter.',
      ],
      [
        'Do końca miesiąca klepiemy *biedę*, bo kupiliśmy bardzo mądry odkurzacz.',
        'До конца месяца сидим на мели, потому что купили очень умный пылесос.',
        'We’re scraping by till the end of the month, having bought a very clever vacuum cleaner.',
      ],
    ],
    [
      ['skrajna *bieda*', 'крайняя нищета', 'extreme poverty'],
      ['*bieda* z nędzą', 'сплошная нищета', 'utter misery'],
    ],
    [
      'Польская bieda – это прежде всего «бедность». Русская «беда» – nieszczęście или kłopot.',
      'Bieda is mainly poverty. The Russian “beda”, a misfortune, is nieszczęście.',
    ]
  ),
  zbiórka: page(
    [
      'Zbieranie pieniędzy lub rzeczy na jakiś cel. Albo spotkanie grupy w jednym miejscu.',
      'Когда собирают деньги или вещи на какое-то дело. Или когда группа собирается в одном месте.',
      'Gathering money or things for a cause, or a group meeting up in one spot.',
    ],
    [
      ['*zbiórka* odzieży', 'сбор одежды', 'a clothes collection'],
      ['wpłacić na *zbiórkę*', 'перевести деньги на сбор', 'to donate to a collection'],
      ['cel *zbiórki*', 'цель сбора', 'the aim of the collection'],
      ['być na *zbiórce* punktualnie', 'прийти на сбор вовремя', 'to be at the meet-up on time'],
      ['dwie *zbiórki* w miesiącu', 'два сбора в месяц', 'two collections a month'],
    ],
    [
      [
        '*Zbiórka* przed muzeum o dziewiątej, proszę się nie spóźnić.',
        'Сбор у музея в девять, просьба не опаздывать.',
        'We meet outside the museum at nine, please don’t be late.',
      ],
      [
        'Wpłaciłam BLIK-iem na *zbiórkę* dla schroniska.',
        'Я перевела деньги через BLIK на сбор для приюта.',
        'I sent money by BLIK to the collection for the shelter.',
      ],
      [
        'Na *zbiórce* Bociana zebrała pieniądze dwa razy: za śpiew i za to, że wreszcie skończyła.',
        'На сборе денег Бочана собрала дважды: за пение и за то, что наконец замолчала.',
        'At the fundraiser Bociana collected twice: for singing and for finally stopping.',
      ],
    ],
    [
      ['ogłosić *zbiórkę*', 'объявить сбор', 'to launch a collection'],
      ['*zbiórka* krwi', 'сбор донорской крови', 'a blood drive'],
    ]
  ),
};
