import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  drużyna: page(
    [
      'Ludzie, którzy grają razem przeciwko innym.',
      'Люди, которые играют вместе против других, в одинаковых футболках и с общим счётом.',
      'People who play on the same side and share the score, whether it’s good or bad.',
    ],
    [
      ['nasza *drużyna*', 'наша команда', 'our team'],
      ['kapitan *drużyny*', 'капитан команды', 'the team captain'],
      ['grać w *drużynie*', 'играть в команде', 'to play in a team'],
      ['zebrać *drużynę*', 'собрать команду', 'to put a team together'],
      ['mecz dwóch *drużyn*', 'матч двух команд', 'a match between two teams'],
    ],
    [
      [
        'Do naszej *drużyny* brakuje jeszcze jednej osoby, przyjdziesz w sobotę?',
        'В нашей команде не хватает одного человека, придёшь в субботу?',
        'Our team is one person short, will you come on Saturday?',
      ],
      [
        'Teodor rozpisał *drużynie* plan treningów co do minuty, razem z piciem wody.',
        'Теодор расписал команде план тренировок по минутам, вместе с питьём воды.',
        'Teodor planned the team’s training to the minute, water breaks included.',
      ],
      [
        'Obie *drużyny* zeszły z boiska tak brudne, że nie dało się ich odróżnić.',
        'Обе команды ушли с поля такие грязные, что их было не различить.',
        'Both teams came off the pitch so muddy that you couldn’t tell them apart.',
      ],
    ],
    [
      ['*drużyna* harcerska', 'отряд скаутов', 'a scout troop'],
      ['*drużyna* siatkarska', 'волейбольная команда', 'a volleyball team'],
    ],
    [
      'Польская drużyna – обычная спортивная команда, не «дружина». А komenda – это приказ или управление полиции, не команда игроков.',
      'A team is drużyna. Komenda is an order or a police headquarters.',
    ]
  ),
  zawodnik: page(
    [
      'Ktoś, kto sam startuje w zawodach albo gra w drużynie.',
      'Тот, кто сам бежит, плывёт или играет, а не смотрит с трибуны.',
      'The person who actually runs, swims or plays, not the one watching.',
    ],
    [
      ['najlepszy *zawodnik* sezonu', 'лучший игрок сезона', 'the best player of the season'],
      ['numer *zawodnika*', 'номер участника', 'a competitor’s number'],
      ['podać rękę *zawodnikowi*', 'пожать руку участнику', 'to shake a competitor’s hand'],
      ['młodzi *zawodnicy*', 'молодые спортсмены', 'young competitors'],
      ['szatnia dla *zawodników*', 'раздевалка для спортсменов', 'the players’ changing room'],
    ],
    [
      [
        'Każdy *zawodnik* musi się zgłosić w biurze zawodów najpóźniej pół godziny przed startem.',
        'Каждый участник должен отметиться у организаторов не позднее чем за полчаса до старта.',
        'Every competitor has to check in at the race office at least half an hour before the start.',
      ],
      [
        'Trener mówi, że ma w drużynie świetnych *zawodników*, tylko jeszcze o tym nie wiedzą.',
        'Тренер говорит, что у него в команде отличные игроки, просто они об этом ещё не знают.',
        'The coach says he has great players, they just don’t know it yet.',
      ],
      [
        'Ostatni *zawodnik* dobiegł do mety, kiedy organizatorzy zwijali już baner.',
        'Последний участник добежал до финиша, когда организаторы уже сворачивали баннер.',
        'The last runner crossed the line as the organisers were rolling up the banner.',
      ],
    ],
    [
      ['zmienić *zawodnika*', 'заменить игрока', 'to substitute a player'],
      ['*zawodnik* rezerwowy', 'запасной игрок', 'a substitute'],
    ],
    [
      'Zawód – профессия (или разочарование), а zawodnik – не специалист, а участник соревнований. Во множественном числе – zawodnicy.',
      'Zawód is a job (or a letdown), but a zawodnik is someone who competes. The plural is zawodnicy.',
    ]
  ),
  trening: page(
    [
      'Zajęcia, na których się ćwiczy, żeby za miesiąc było łatwiej.',
      'Занятие спортом по расписанию: сегодня тяжело, чтобы через месяц стало легче.',
      'A practice session: hard today so that it’s easier next month.',
    ],
    [
      ['iść na *trening*', 'идти на тренировку', 'to go to training'],
      ['po *treningu*', 'после тренировки', 'after training'],
      ['przed *treningiem*', 'перед тренировкой', 'before training'],
      ['trzy *treningi* w tygodniu', 'три тренировки в неделю', 'three sessions a week'],
      ['nie mam dziś *treningu*', 'у меня сегодня нет тренировки', 'I don’t have training today'],
    ],
    [
      [
        'Nie mogę w środę, mam *trening* do ósmej wieczorem.',
        'В среду не могу, у меня тренировка до восьми вечера.',
        'I can’t on Wednesday, I’ve got training until eight.',
      ],
      [
        'Dzejson po *treningu* zjada obiad, a potem drugi, na wszelki wypadek.',
        'После тренировки Джейсон съедает обед, а потом ещё один, на всякий случай.',
        'After training Dzejson eats lunch, and then another one, just in case.',
      ],
      [
        'Trener odwołał *trening*, a my i tak przyszliśmy, żeby o tym ponarzekać.',
        'Тренер отменил тренировку, а мы всё равно пришли, чтобы на это пожаловаться.',
        'The coach cancelled training, and we turned up anyway to complain about it.',
      ],
    ],
    [
      ['opuścić *trening*', 'пропустить тренировку', 'to miss a session'],
      ['*trening* siłowy', 'силовая тренировка', 'strength training'],
    ],
    [
      'Русский «тренинг» на работе по-польски – szkolenie. Польский trening – прежде всего спортивная тренировка.',
      'A training course at work is szkolenie. Trening is mainly the sporting kind.',
    ]
  ),
  siłownia: page(
    [
      'Sala z ciężarami i maszynami, gdzie ćwiczy się mięśnie.',
      'Зал с железом и тренажёрами. От слова siła: сюда приходят именно за ней.',
      'A room full of weights and machines. The name comes from siła, strength.',
    ],
    [
      ['nowa *siłownia*', 'новый тренажёрный зал', 'a new gym'],
      ['karnet na *siłownię*', 'абонемент в тренажёрный зал', 'a gym membership'],
      ['ćwiczyć na *siłowni*', 'заниматься в тренажёрном зале', 'to work out at the gym'],
      ['dwie *siłownie* na osiedlu', 'два тренажёрных зала в районе', 'two gyms on the estate'],
      ['naprzeciwko *siłowni*', 'напротив тренажёрного зала', 'opposite the gym'],
    ],
    [
      [
        'Na naszą *siłownię* można wejść od szóstej rano do północy.',
        'В наш тренажёрный зал можно прийти с шести утра до полуночи.',
        'Our gym is open from six in the morning until midnight.',
      ],
      [
        'Chodzę na *siłownię* dwa razy w tygodniu i raz w myślach.',
        'Я хожу в зал два раза в неделю и ещё один раз мысленно.',
        'I go to the gym twice a week, and once more in my head.',
      ],
      [
        'Obok *siłowni* otworzyli cukiernię i obie firmy mają teraz stałych klientów.',
        'Рядом с тренажёрным залом открыли кондитерскую, и у обоих теперь постоянные клиенты.',
        'A cake shop has opened next to the gym, and both now have regulars.',
      ],
    ],
    [
      ['chodzić na *siłownię*', 'ходить в тренажёрный зал', 'to go to the gym'],
      ['*siłownia* plenerowa', 'уличные тренажёры', 'an outdoor gym'],
    ],
    [
      'В зал ходят с предлогом na: idę na siłownię, ćwiczę na siłowni.',
      'The usual preposition is na: idę na siłownię, ćwiczę na siłowni.',
    ]
  ),
  boisko: page(
    [
      'Równy plac z liniami, na którym się gra.',
      'Размеченная площадка для игры: и футбольное поле, и баскетбольная коробка во дворе.',
      'A marked-out place for games, from a football pitch to a court behind a school.',
    ],
    [
      ['szkolne *boisko*', 'школьная спортплощадка', 'the school pitch'],
      ['biegać po *boisku*', 'бегать по полю', 'to run around the pitch'],
      ['wejść na *boisko*', 'выйти на поле', 'to come onto the pitch'],
      ['zejść z *boiska*', 'уйти с поля', 'to leave the pitch'],
      ['za *boiskiem*', 'за площадкой', 'behind the pitch'],
    ],
    [
      [
        'Spotkajmy się na *boisku* za szkołą o piątej.',
        'Давай встретимся на площадке за школой в пять.',
        'Let’s meet on the pitch behind the school at five.',
      ],
      [
        'Zawodnicy zeszli z *boiska*, a na środek wszedł gołąb i przejął mecz.',
        'Игроки ушли с поля, а в центр вышел голубь и взял матч на себя.',
        'The players left the pitch, and a pigeon walked to the middle and took over.',
      ],
      [
        'Latem *boiska* są puste w południe, bo na asfalcie można smażyć jajka.',
        'Летом в полдень площадки пустуют: на асфальте можно жарить яичницу.',
        'In summer the courts are empty at noon, you could fry eggs on them.',
      ],
    ],
    [
      ['*boisko* do koszykówki', 'баскетбольная площадка', 'a basketball court'],
      ['na własnym *boisku*', 'на своём поле', 'on home ground'],
    ],
    [
      'Спортивное поле – boisko, говорят na boisku. А pole – это поле в деревне или графа в анкете.',
      'A sports pitch is boisko, and you say na boisku. Pole is a farmer’s field or a box on a form.',
    ]
  ),
  bramka: page(
    [
      'Dwa słupki i siatka. Tam ma trafić piłka. Tak samo nazywa się gol.',
      'Ворота, куда надо попасть мячом. Этим же словом называют и сам гол.',
      'The posts and net you aim at. The same word also means a goal that’s scored.',
    ],
    [
      ['pusta *bramka*', 'пустые ворота', 'an empty goal'],
      ['stać w *bramce*', 'стоять на воротах', 'to be in goal'],
      ['strzelić na *bramkę*', 'ударить по воротам', 'to take a shot at goal'],
      ['tuż przed *bramką*', 'прямо перед воротами', 'right in front of goal'],
      ['wygrać dwiema *bramkami*', 'выиграть с разницей в два гола', 'to win by two goals'],
    ],
    [
      [
        'Kto dziś stoi w *bramce*? Ja stałem ostatnim razem.',
        'Кто сегодня на воротах? Я уже стоял в прошлый раз.',
        'Who’s in goal today? I did it last time.',
      ],
      [
        'W ostatniej minucie padła *bramka* i sąsiednie bloki dowiedziały się o tym natychmiast.',
        'На последней минуте забили гол, и соседние дома узнали об этом немедленно.',
        'A goal went in in the last minute, and the neighbouring blocks knew at once.',
      ],
      [
        'Z dwóch plecaków robimy *bramki* i cały park jest nasz.',
        'Из двух рюкзаков делаем ворота, и весь парк наш.',
        'Two backpacks make the goals, and the whole park is ours.',
      ],
    ],
    [
      ['strzelić *bramkę*', 'забить гол', 'to score a goal'],
      ['*bramka* na lotnisku', 'рамка металлоискателя в аэропорту', 'the airport security gate'],
    ],
    [
      'Забить гол – strzelić bramkę или gola. А въездные ворота во двор – это brama, не bramka.',
      'To score is strzelić bramkę or gola. A big gate into a yard is brama, not bramka.',
    ]
  ),
  strzelić: page(
    [
      'Mocno posłać piłkę do bramki. Można też strzelać z łuku.',
      'Сильно послать мяч в ворота. Этим же словом стреляют из лука.',
      'To send the ball hard at the goal. It’s also what you do with a bow.',
    ],
    [
      ['*strzelić* gola', 'забить гол', 'to score a goal'],
      ['*strzelaj*, na co czekasz?', 'бей, чего ты ждёшь?', 'shoot, what are you waiting for?'],
      ['*strzeliła* dwie bramki', 'она забила два гола', 'she scored two goals'],
      ['kto *strzeli* karnego', 'кто пробьёт пенальти', 'who’ll take the penalty'],
      ['*strzelamy* z łuku', 'мы стреляем из лука', 'we’re doing archery'],
    ],
    [
      [
        'Jeśli dziś *strzelisz* gola, stawiam ci lody.',
        'Если сегодня забьёшь гол, с меня мороженое.',
        'If you score today, the ice cream’s on me.',
      ],
      [
        'Profesor wreszcie *strzelił* bramkę, niestety własnej drużynie.',
        'Профессор наконец забил гол, к сожалению, в свои ворота.',
        'The professor finally scored, unfortunately against his own team.',
      ],
      [
        'Przez cały mecz *strzelaliśmy* obok, a oni trafili raz i poszli do domu.',
        'Весь матч мы били мимо, а они попали один раз и ушли домой.',
        'We shot wide all match, and they hit it once and went home.',
      ],
    ],
    [
      ['*strzelić* karnego', 'пробить пенальти', 'to take a penalty'],
      ['*strzelić* sobie fotkę', 'сфоткаться', 'to snap a selfie'],
    ],
    [
      'Забить гол – strzelić gola или bramkę. Zabić по-польски значит «убить», с мячом его не используют.',
      'To score is strzelić gola. The verb zabić means “to kill” and has nothing to do with goals.',
    ]
  ),
  piłka: page(
    [
      'Okrągła rzecz, którą się kopie, rzuca albo odbija.',
      'То, что пинают, бросают и отбивают. Ещё так коротко называют футбол.',
      'The round thing you kick, throw or hit. It’s also short for football.',
    ],
    [
      ['skórzana *piłka*', 'кожаный мяч', 'a leather ball'],
      ['podaj *piłkę*', 'передай мяч', 'pass the ball'],
      ['biegać za *piłką*', 'бегать за мячом', 'to run after the ball'],
      ['worek *piłek*', 'мешок мячей', 'a sack of balls'],
      ['rozmowa o *piłce*', 'разговор о футболе', 'a chat about football'],
    ],
    [
      [
        'Po pracy gramy w *piłkę* na boisku za blokiem.',
        'После работы мы играем в футбол на площадке за домом.',
        'After work we play football on the pitch behind the block.',
      ],
      [
        'Pies uważa, że każda *piłka* w parku należy do niego.',
        'Пёс считает, что любой мяч в парке принадлежит ему.',
        'The dog believes every ball in the park is his.',
      ],
      [
        'Na lekcji było dwadzieścia osób i dwie *piłki*, więc głównie czekaliśmy.',
        'На уроке было двадцать человек и два мяча, так что мы в основном ждали.',
        'There were twenty of us and two balls, so we mostly waited.',
      ],
    ],
    [
      ['*piłka* nożna', 'футбол', 'football'],
      ['grać w *piłkę*', 'играть в футбол, в мяч', 'to play ball'],
    ],
    [
      'Это не «пилка»: пилка для ногтей – pilnik. А играть в мяч – grać w piłkę, в винительном.',
      'It’s grać w piłkę, in the accusative. A nail file, by the way, is pilnik.',
    ]
  ),
  sędzia: page(
    [
      'Pilnuje zasad i decyduje, kto ma rację. Na boisku i w sądzie.',
      'Следит за правилами и решает, кто прав: и на поле, и в суде.',
      'Watches the rules and decides who is right, on the pitch or in court.',
    ],
    [
      ['główny *sędzia*', 'главный судья', 'the chief referee'],
      ['decyzja *sędziego*', 'решение судьи', 'the referee’s decision'],
      ['powiedz to *sędziemu*', 'скажи это судье', 'tell that to the referee'],
      ['kłócić się z *sędzią*', 'спорить с судьёй', 'to argue with the referee'],
      ['trzej *sędziowie*', 'трое судей', 'three judges'],
    ],
    [
      [
        'Z *sędzią* nie ma sensu dyskutować, i tak nie zmieni zdania.',
        'С судьёй спорить бесполезно, решения всё равно не изменит.',
        'There’s no point arguing with the referee, the call won’t change.',
      ],
      [
        '*Sędziemu* wypadł gwizdek i przez minutę mecz toczył się bez zasad.',
        'Судья выронил свисток, и целую минуту матч шёл без правил.',
        'The referee dropped the whistle, and for a minute the match had no rules.',
      ],
      [
        '*Sędziowie* trzy razy oglądali powtórkę, a my w tym czasie zjedliśmy kolację.',
        'Судьи трижды смотрели повтор, а мы за это время успели поужинать.',
        'The referees watched the replay three times, and in the meantime we had dinner.',
      ],
    ],
    [
      ['*sędzia* liniowy', 'боковой судья', 'a linesman'],
      ['gwizdek *sędziego*', 'свисток судьи', 'the referee’s whistle'],
    ],
    [
      'Sędzia склоняется как прилагательное: sędziego, sędziemu, но с sędzią.',
      'Sędzia partly declines like an adjective: sędziego, sędziemu, but z sędzią.',
    ]
  ),
  kibic: page(
    [
      'Ktoś, kto nie gra, ale bardzo przeżywa, jak grają inni.',
      'Сам не играет, зато переживает за игроков так, будто от него всё зависит.',
      'Doesn’t play, but suffers through every minute as if it all depended on them.',
    ],
    [
      ['wierny *kibic*', 'преданный болельщик', 'a loyal fan'],
      ['szalik *kibica*', 'шарф болельщика', 'a fan’s scarf'],
      ['tysiące *kibiców*', 'тысячи болельщиков', 'thousands of fans'],
      ['podziękować *kibicom*', 'поблагодарить болельщиков', 'to thank the fans'],
      ['autobus pełen *kibiców*', 'автобус, полный болельщиков', 'a bus full of fans'],
    ],
    [
      [
        '*Kibice* śpiewali całą drogę na stadion, a potem całą drogę z powrotem.',
        'Болельщики пели всю дорогу на стадион, а потом всю дорогу обратно.',
        'The fans sang all the way to the stadium and all the way back.',
      ],
      [
        'Jestem słabym *kibicem*, zawsze pytam, która drużyna jest nasza.',
        'Из меня плохой болельщик: я всегда спрашиваю, которая команда наша.',
        'I’m a poor fan, I always ask which team is ours.',
      ],
      [
        'W dniu meczu tramwaje są pełne *kibiców*, więc wyjdź wcześniej.',
        'В день матча трамваи забиты болельщиками, так что выходи пораньше.',
        'On match days the trams are packed with fans, so leave early.',
      ],
    ],
    [
      ['zagorzały *kibic*', 'ярый болельщик', 'a die-hard fan'],
      ['*kibice* gości', 'болельщики гостей', 'the away fans'],
    ],
    [
      'Болеть за команду – kibicować drużynie, с дательным падежом. Chorować – это болеть гриппом, а не за клуб.',
      'To support a team is kibicować drużynie, with the dative and no preposition.',
    ]
  ),
  wygrać: page(
    [
      'Być lepszym od innych w grze albo dostać coś w losowaniu.',
      'Обойти соперников в игре или получить приз в лотерее.',
      'To beat the others at a game, or to get a prize in a draw.',
    ],
    [
      ['*wygrać* mecz', 'выиграть матч', 'to win a match'],
      ['*wygraliśmy* trzy do jednego', 'мы выиграли три – один', 'we won three–one'],
      ['kto *wygra* finał', 'кто выиграет финал', 'who will win the final'],
      ['ona zawsze *wygrywa*', 'она всегда выигрывает', 'she always wins'],
      ['*wygrałem* zakład', 'я выиграл спор', 'I’ve won the bet'],
    ],
    [
      [
        'Trener obiecał, że jeśli dziś *wygramy*, to zatańczy.',
        'Тренер обещал станцевать, если сегодня выиграем.',
        'If we win today, the coach has promised to dance.',
      ],
      [
        'Babcia *wygrywa* w karty i mówi, że to czysty przypadek, już dwudziesty z rzędu.',
        'Бабушка выигрывает в карты и говорит, что это чистая случайность, уже двадцатая подряд.',
        'Grandma wins at cards and calls it pure luck, the twentieth in a row.',
      ],
      [
        'Kto *wygrał* wczorajszy mecz? Poszłam spać w przerwie.',
        'Кто выиграл вчерашний матч? Я пошла спать в перерыве.',
        'Who won yesterday’s match? I went to bed at half-time.',
      ],
    ],
    [
      ['*wygrać* z przeciwnikiem', 'выиграть у соперника', 'to beat an opponent'],
      ['*wygrać* na loterii', 'выиграть в лотерею', 'to win the lottery'],
    ],
    [
      '«Выиграть у кого-то» – wygrać z kimś: wygrałem z bratem, а не u brata.',
      'To beat somebody is wygrać z kimś: wygrałem z bratem.',
    ]
  ),
  przegrać: page(
    [
      'Zagrać i okazać się słabszym od przeciwnika.',
      'Оказаться слабее соперника: в матче, в споре или в настольной игре.',
      'To come off worse than the other side, in a match, an argument or a board game.',
    ],
    [
      ['*przegrać* mecz', 'проиграть матч', 'to lose a match'],
      ['*przegraliśmy* finał', 'мы проиграли финал', 'we lost the final'],
      ['nie lubię *przegrywać*', 'не люблю проигрывать', 'I don’t like losing'],
      ['jak *przegrasz*, zmywasz', 'проиграешь – моешь посуду', 'if you lose, you wash up'],
      [
        '*przegrywają* od sierpnia',
        'они проигрывают с августа',
        'they’ve been losing since August',
      ],
    ],
    [
      [
        '*Przegraliśmy*, ale mieliśmy ładniejsze koszulki.',
        'Мы проиграли, зато футболки у нас были красивее.',
        'We lost, but our shirts were nicer.',
      ],
      [
        'Pan Rudek nie umie *przegrywać*, więc po każdej partii dokładnie liczy karty.',
        'Рудек не умеет проигрывать, поэтому после каждой партии тщательно пересчитывает карты.',
        'Rudek is a bad loser, so after every game he carefully counts the cards.',
      ],
      [
        'Jeśli *przegrają* w niedzielę, spadną do niższej ligi.',
        'Если они проиграют в воскресенье, то вылетят в низшую лигу.',
        'If they lose on Sunday, they’ll go down a division.',
      ],
    ],
    [
      ['*przegrać* z kretesem', 'проиграть вчистую', 'to be thoroughly beaten'],
      ['*przegrać* zakład', 'проиграть спор', 'to lose a bet'],
    ],
    [
      '«Проиграть кому-то» – przegrać z kimś: przegrałam z siostrą. Дательный падеж тут звучит по-русски.',
      'To lose to somebody is przegrać z kimś: przegrałam z siostrą.',
    ]
  ),
  remis: page(
    [
      'Obie strony mają tyle samo punktów, więc nikt nie wygrał.',
      'У обеих сторон поровну, никто не победил и никто не проиграл.',
      'Both sides end level, so nobody wins and nobody loses.',
    ],
    [
      ['bezbramkowy *remis*', 'нулевая ничья', 'a goalless draw'],
      ['skończyć się *remisem*', 'закончиться вничью', 'to end in a draw'],
      ['nie chcemy *remisu*', 'нам не нужна ничья', 'we don’t want a draw'],
      ['dwa *remisy* z rzędu', 'две ничьи подряд', 'two draws in a row'],
      ['mówić o *remisie*', 'говорить о ничьей', 'to talk about the draw'],
    ],
    [
      [
        'Mecz skończył się *remisem*, więc nikt nie musi stawiać pizzy.',
        'Матч закончился вничью, так что проставляться пиццей никому не надо.',
        'The match ended in a draw, so nobody has to buy the pizza.',
      ],
      [
        'W sporze o pilota ogłaszam *remis* i włączam radio.',
        'В споре за пульт объявляю ничью и включаю радио.',
        'In the fight over the remote I declare a draw and put the radio on.',
      ],
      [
        'Do awansu wystarczy nam *remis*, ale lepiej o tym głośno nie mówić.',
        'Для выхода дальше нам хватит ничьей, но лучше вслух об этом не говорить.',
        'A draw is enough to take us through, but better not say so out loud.',
      ],
    ],
    [
      [
        '*remis* ze wskazaniem',
        'ничья с перевесом одной стороны',
        'a draw with a slight edge to one side',
      ],
      ['wywalczyć *remis*', 'вырвать ничью', 'to fight back for a draw'],
    ]
  ),
  zawody: page(
    [
      'Impreza sportowa, na której sprawdza się, kto jest najlepszy.',
      'Спортивное состязание с участниками, судьями и наградами.',
      'A sporting event where you find out who is best.',
    ],
    [
      ['szkolne *zawody*', 'школьные соревнования', 'a school competition'],
      ['organizator *zawodów*', 'организатор соревнований', 'the organiser of the event'],
      ['przed *zawodami*', 'перед соревнованиями', 'before the competition'],
      ['startować w *zawodach*', 'участвовать в соревнованиях', 'to compete'],
      ['kibicować na *zawodach*', 'болеть на соревнованиях', 'to cheer at a meet'],
    ],
    [
      [
        'Moja córka startuje w *zawodach* pierwszy raz i nie śpi od czwartku.',
        'Дочка впервые участвует в соревнованиях и с четверга не спит.',
        'My daughter is competing for the first time and hasn’t slept since Thursday.',
      ],
      [
        '*Zawody* odwołano z powodu wiatru, który i tak wygrałby wszystkie biegi.',
        'Соревнования отменили из-за ветра: он бы всё равно выиграл все забеги.',
        'The meet was called off because of the wind, which would have won every race anyway.',
      ],
      [
        'Na *zawodach* wędkarskich wygrał ten, kto złapał cokolwiek.',
        'На соревнованиях по рыбалке победил тот, кто поймал хоть что-то.',
        'At the fishing contest the winner was whoever caught anything at all.',
      ],
    ],
    [
      ['*zawody* pływackie', 'соревнования по плаванию', 'a swimming gala'],
      [
        'wziąć udział w *zawodach*',
        'принять участие в соревнованиях',
        'to take part in a competition',
      ],
    ],
    [
      'Zawody – только во множественном числе: te zawody były udane. Оно же – множественное от zawód, «профессия».',
      'As a competition, zawody is always plural. The same form is also the plural of zawód, a profession.',
    ]
  ),
  narty: page(
    [
      'Dwie długie deski przypięte do butów, żeby zjeżdżać po śniegu.',
      'Две длинные доски на ногах, чтобы катиться по снегу.',
      'Two long boards fixed to your boots for sliding over snow.',
    ],
    [
      ['*narty* biegowe', 'беговые лыжи', 'cross-country skis'],
      ['jedna para *nart*', 'одна пара лыж', 'one pair of skis'],
      ['jeździć na *nartach*', 'кататься на лыжах', 'to ski'],
      ['zjechać na *nartach*', 'съехать на лыжах', 'to ski down'],
      ['stać z *nartami* w kolejce', 'стоять с лыжами в очереди', 'to queue with your skis'],
    ],
    [
      [
        'W ferie jedziemy na *narty*, a dziadek jedzie pilnować herbaty.',
        'На зимних каникулах мы едем кататься на лыжах, а дедушка – присматривать за чаем.',
        'We’re going skiing over the winter break, and Grandad is going to look after the tea.',
      ],
      [
        '*Narty* można wypożyczyć na miejscu, nie musisz ich wieźć pociągiem.',
        'Лыжи можно взять напрокат на месте, не надо тащить их в поезде.',
        'You can hire skis there, you don’t have to take them on the train.',
      ],
      [
        'Po trzech dniach na *nartach* umiem już hamować, głównie na siatce.',
        'После трёх дней на лыжах я уже умею тормозить, в основном о сетку.',
        'After three days of skiing I can stop, mostly by using the netting.',
      ],
    ],
    [
      ['iść na *narty*', 'пойти кататься на лыжах', 'to go skiing'],
      ['*narty* wodne', 'водные лыжи', 'water skis'],
    ],
    [
      'Кататься на лыжах – jeździć na nartach, а ехать кататься – jechać na narty.',
      'To ski is jeździć na nartach, and to go on a skiing trip is jechać na narty.',
    ]
  ),
  łyżwy: page(
    [
      'Buty z metalowym ostrzem do jazdy po lodzie.',
      'Ботинки с лезвием, чтобы скользить по льду.',
      'Boots with a metal blade for gliding over ice.',
    ],
    [
      ['nowe *łyżwy*', 'новые коньки', 'new skates'],
      ['para *łyżew*', 'пара коньков', 'a pair of skates'],
      ['jeździć na *łyżwach*', 'кататься на коньках', 'to skate'],
      ['iść na *łyżwy*', 'пойти на каток', 'to go skating'],
      ['torba z *łyżwami*', 'сумка с коньками', 'a bag with skates in it'],
    ],
    [
      [
        'Chodźmy w niedzielę na *łyżwy*, lodowisko na rynku działa do dziesiątej.',
        'Пойдём в воскресенье на коньках покатаемся: каток на площади работает до десяти.',
        'Let’s go skating on Sunday, the rink in the square is open till ten.',
      ],
      [
        'Teodor ostrzy *łyżwy* przed każdym wyjściem, a potem sprawdza kąt.',
        'Теодор точит коньки перед каждым выходом, а потом проверяет угол заточки.',
        'Teodor sharpens his skates before every outing and then checks the angle.',
      ],
      [
        'Na *łyżwach* wyglądam jak żyrafa, która uczy się chodzić.',
        'На коньках я выгляжу как жираф, который учится ходить.',
        'On skates I look like a giraffe learning to walk.',
      ],
    ],
    [
      ['jazda na *łyżwach*', 'катание на коньках', 'ice skating'],
      ['ostrzyć *łyżwy*', 'точить коньки', 'to sharpen skates'],
    ],
    [
      '«Лыжи» – narty, а łyżwy, хоть и похожи на слух, это коньки.',
      'Don’t mix them up: łyżwy are skates, and skis are narty.',
    ]
  ),
  'wspinać się': page(
    [
      'Iść w górę, pomagając sobie rękami.',
      'Лезть вверх, помогая себе руками: по скале, по дереву, по шторе.',
      'To go upwards using your hands too: up a rock, a tree or a curtain.',
    ],
    [
      ['*wspinać się* po skałach', 'лазить по скалам', 'to climb rocks'],
      ['*wspiął się* na drzewo', 'он залез на дерево', 'he climbed a tree'],
      ['*wspięła się* na palce', 'она встала на цыпочки', 'she stood on tiptoe'],
      ['*wspinamy się* od rana', 'мы поднимаемся с утра', 'we’ve been climbing since morning'],
      ['nie *wspinaj się* na szafę', 'не лезь на шкаф', 'don’t climb on the wardrobe'],
    ],
    [
      [
        'Karolina *wspina się* na ściance dwa razy w tygodniu i opowiada o tym codziennie.',
        'Каролина лазает на скалодроме дважды в неделю, а рассказывает об этом каждый день.',
        'Karolina goes to the climbing wall twice a week and talks about it daily.',
      ],
      [
        'Autobus powoli *wspinał się* pod górę i wszyscy mu w myślach pomagali.',
        'Автобус медленно полз в гору, и все мысленно ему помогали.',
        'The bus crept up the hill, and everyone was helping it in their heads.',
      ],
      [
        'Żeby zobaczyć jezioro, musimy *się wspiąć* jeszcze kawałek.',
        'Чтобы увидеть озеро, нам надо подняться ещё немного.',
        'To see the lake we have to climb a bit further.',
      ],
    ],
    [
      ['*wspinać się* na palce', 'вставать на цыпочки', 'to stand on tiptoe'],
      ['*wspinać się* po drabinie', 'подниматься по стремянке', 'to climb a ladder'],
    ],
    [
      'У wspiąć się будущее время особое: wespnę się, wespniesz się.',
      'The future of wspiąć się is unusual: wespnę się, wespniesz się.',
    ]
  ),
  skakać: page(
    [
      'Odbić się nogami i przez chwilę być w powietrzu.',
      'Оттолкнуться ногами и на миг повиснуть в воздухе.',
      'To push off with your feet and be in the air for a moment.',
    ],
    [
      ['*skakać* na skakance', 'прыгать через скакалку', 'to skip'],
      ['*skoczyć* do wody', 'прыгнуть в воду', 'to jump into the water'],
      ['pies *skacze* z radości', 'пёс прыгает от радости', 'the dog is jumping for joy'],
      ['*skoczył* najdalej', 'он прыгнул дальше всех', 'he jumped the furthest'],
      ['*skocz* po chleb', 'сбегай за хлебом', 'pop out for some bread'],
    ],
    [
      [
        'Ceny masła *skaczą* tak, że warto je śledzić jak mecz.',
        'Цены на масло так скачут, что за ними стоит следить, как за матчем.',
        'Butter prices jump around so much they’re worth following like a match.',
      ],
      [
        'Po strzelonym golu cała ławka rezerwowych *skoczyła* na równe nogi.',
        'После гола вся скамейка запасных вскочила на ноги.',
        'After the goal the whole bench jumped to their feet.',
      ],
      [
        'Nie *skacz* do basenu z tej strony, tu jest płytko.',
        'Не прыгай в бассейн с этой стороны, тут мелко.',
        'Don’t jump into the pool from this side, it’s shallow here.',
      ],
    ],
    [
      ['*skakać* ze spadochronem', 'прыгать с парашютом', 'to go skydiving'],
      ['*skoczyć* do sklepu', 'сбегать в магазин', 'to pop to the shop'],
    ],
    [
      'Разговорное skoczyć po coś значит «сбегать за чем-то»: прыгать при этом не нужно.',
      'In everyday speech skoczyć po coś means to nip out and get something.',
    ]
  ),
  rzucić: page(
    [
      'Wypuścić coś z ręki tak, żeby poleciało. Można też rzucić pracę.',
      'Выпустить из руки так, чтобы полетело. А ещё так бросают работу или привычку.',
      'To send something flying from your hand. You can also throw in a job or a habit.',
    ],
    [
      ['*rzucić* piłkę', 'бросить мяч', 'to throw the ball'],
      ['*rzuć* mi ręcznik', 'кинь мне полотенце', 'throw me a towel'],
      ['*rzuciła* pracę w banku', 'она бросила работу в банке', 'she quit her job at the bank'],
      ['*rzucamy* monetą', 'мы бросаем монетку', 'we toss a coin'],
      ['nie *rzucaj* butami', 'не швыряйся ботинками', 'don’t throw your shoes about'],
    ],
    [
      [
        'Pies patrzy tak długo, aż ktoś mu w końcu *rzuci* patyk.',
        'Пёс смотрит до тех пор, пока кто-нибудь не бросит ему палку.',
        'The dog stares until somebody finally throws him a stick.',
      ],
      [
        '*Rzućmy* monetą, kto dziś wynosi śmieci.',
        'Давай бросим монетку, кто сегодня выносит мусор.',
        'Let’s toss a coin for who takes the rubbish out today.',
      ],
      [
        'Czy możesz *rzucić* okiem na mój list, zanim go wyślę?',
        'Можешь взглянуть на моё письмо, пока я его не отправила?',
        'Could you have a quick look at my letter before I send it?',
      ],
    ],
    [
      ['*rzucić* okiem', 'взглянуть мельком', 'to have a quick look'],
      ['*rzucić* palenie', 'бросить курить', 'to give up smoking'],
    ],
    [
      'С предметом бывает и винительный, и творительный: rzuć piłkę (передай), rzucać piłką (кидаться мячом).',
      'Rzuć piłkę means throw the ball over, while rzucać piłką is to throw a ball about.',
    ]
  ),
  złapać: page(
    [
      'Chwycić coś, co leci, spada albo ucieka.',
      'Схватить то, что летит, падает или убегает: мяч, кружку, автобус.',
      'To get hold of something that is flying, falling or getting away: a ball, a mug, a bus.',
    ],
    [
      ['*złapać* piłkę', 'поймать мяч', 'to catch the ball'],
      ['*łap* klucze', 'лови ключи', 'catch the keys'],
      ['*złapała* mnie za rękaw', 'она схватила меня за рукав', 'she grabbed my sleeve'],
      ['nie mogę *złapać* oddechu', 'не могу отдышаться', 'I can’t catch my breath'],
      ['policja go *złapie*', 'полиция его поймает', 'the police will catch him'],
    ],
    [
      [
        'Bramkarz *złapał* wszystko oprócz tej jednej piłki, o której wszyscy będą mówić.',
        'Вратарь поймал всё, кроме того самого мяча, о котором все будут говорить.',
        'The keeper caught everything except the one ball people will talk about.',
      ],
      [
        'Jeśli się pospieszymy, *złapiemy* jeszcze ostatni tramwaj.',
        'Если поторопимся, ещё успеем на последний трамвай.',
        'If we hurry, we can still catch the last tram.',
      ],
      [
        'Tu słabo *łapie* zasięg, podejdź bliżej okna.',
        'Здесь плохо ловит, подойди поближе к окну.',
        'The signal is poor here, go nearer the window.',
      ],
    ],
    [
      ['*złapać* gumę', 'проколоть колесо', 'to get a flat tyre'],
      ['*łapać* kogoś za słowa', 'придираться к чьим-то словам', 'to pick on somebody’s wording'],
    ]
  ),
  rozgrzewka: page(
    [
      'Lekkie ćwiczenia przed wysiłkiem, żeby mięśnie się obudziły.',
      'Лёгкие упражнения перед нагрузкой, чтобы разбудить мышцы.',
      'Gentle exercises that wake your muscles up before the hard part.',
    ],
    [
      ['krótka *rozgrzewka*', 'короткая разминка', 'a short warm-up'],
      ['bez *rozgrzewki*', 'без разминки', 'without warming up'],
      ['zacząć od *rozgrzewki*', 'начать с разминки', 'to start with a warm-up'],
      ['po *rozgrzewce*', 'после разминки', 'after the warm-up'],
      ['przed *rozgrzewką*', 'перед разминкой', 'before the warm-up'],
    ],
    [
      [
        'Zawsze zaczynamy od *rozgrzewki*: pięć minut biegu i krążenia ramion.',
        'Мы всегда начинаем с разминки: пять минут бега и круги руками.',
        'We always start with a warm-up: five minutes of jogging and arm circles.',
      ],
      [
        'Dla mnie *rozgrzewka* to już cały trening, potem mogę iść do domu.',
        'Для меня разминка – это уже вся тренировка, после неё можно домой.',
        'For me the warm-up is the whole session, and I could go home after it.',
      ],
      [
        'Bociana przed koncertem też robi *rozgrzewkę* i słychać ją trzy ulice dalej.',
        'Перед концертом Бочана тоже разминается, и слышно её за три улицы.',
        'Bociana warms up before a concert too, and you can hear her three streets away.',
      ],
    ],
    [
      ['zrobić *rozgrzewkę*', 'сделать разминку', 'to do a warm-up'],
      ['na *rozgrzewkę*', 'для разминки', 'as a warm-up'],
    ]
  ),
  kondycja: page(
    [
      'To, jak długo możesz biec albo iść, zanim zabraknie ci sił.',
      'Насколько тебя хватает на лестнице, на пробежке и в походе.',
      'How long you can keep going on the stairs, on a run or on a hike.',
    ],
    [
      ['dobra *kondycja*', 'хорошая физическая форма', 'good fitness'],
      ['brak *kondycji*', 'плохая физическая форма', 'being unfit'],
      ['dbać o *kondycję*', 'следить за формой', 'to keep fit'],
      ['być w świetnej *kondycji*', 'быть в отличной форме', 'to be in great shape'],
      ['kłopoty z *kondycją*', 'проблемы с выносливостью', 'trouble with stamina'],
    ],
    [
      [
        'Chcę poprawić *kondycję* przed latem, więc wysiadam przystanek wcześniej.',
        'Хочу подтянуть форму к лету, поэтому выхожу на остановку раньше.',
        'I want to get fitter by summer, so I get off a stop early.',
      ],
      [
        'Babcia ma lepszą *kondycję* niż ja i nie ukrywa, że ją to bawi.',
        'У бабушки форма лучше, чем у меня, и она не скрывает, что её это забавляет.',
        'Grandma is fitter than I am and doesn’t hide that it amuses her.',
      ],
      [
        'Na ten szlak trzeba mieć dobrą *kondycję* i porządne buty.',
        'Для этого маршрута нужны хорошая физическая форма и крепкая обувь.',
        'That trail needs a decent level of fitness and proper boots.',
      ],
    ],
    [
      ['poprawić *kondycję*', 'подтянуть форму', 'to get fitter'],
      ['nie mieć *kondycji*', 'быть не в форме', 'to be out of shape'],
    ],
    [
      'Kondycja у человека – это выносливость, а не «кондиция товара». Условия договора – warunki, не kondycje.',
      'A person’s kondycja is fitness. The conditions of a contract are warunki, not kondycje.',
    ]
  ),
  kontuzja: page(
    [
      'Uraz, przez który sportowiec musi na jakiś czas przestać ćwiczyć.',
      'Повреждение, из-за которого спортсмен на время выбывает из строя.',
      'An injury that keeps an athlete out of action for a while.',
    ],
    [
      ['poważna *kontuzja*', 'серьёзная травма', 'a serious injury'],
      ['wrócić po *kontuzji*', 'вернуться после травмы', 'to come back from injury'],
      ['doznać *kontuzji*', 'получить травму', 'to get injured'],
      ['mieć *kontuzję* barku', 'иметь травму плеча', 'to have a shoulder injury'],
      ['częste *kontuzje*', 'частые травмы', 'frequent injuries'],
    ],
    [
      [
        'Po *kontuzji* wracaj do biegania powoli, najpierw same spacery.',
        'После травмы возвращайся к бегу постепенно, сначала только прогулки.',
        'Go back to running slowly after an injury, start with walks.',
      ],
      [
        'Dzejson mówi, że to *kontuzja* od ciężarów, choć widzieliśmy, jak potknął się o mop.',
        'Джейсон говорит, что это травма от штанги, хотя мы видели, как он споткнулся о швабру.',
        'Dzejson says he got the injury lifting, though we saw him trip over a mop.',
      ],
      [
        'Rozgrzewka trwa dziesięć minut, a *kontuzja* potrafi trwać pół roku.',
        'Разминка занимает десять минут, а травма может тянуться полгода.',
        'A warm-up takes ten minutes, an injury can last six months.',
      ],
    ],
    [
      ['nabawić się *kontuzji*', 'заработать травму', 'to pick up an injury'],
      ['wyleczyć *kontuzję*', 'залечить травму', 'to recover from an injury'],
    ],
    [
      'Это не «контузия» от взрыва: польская kontuzja – обычная травма в спорте, растяжение или ушиб.',
      'It looks like “contusion”, but kontuzja is any sports injury, a sprain included.',
    ]
  ),
  zakwasy: page(
    [
      'Ból mięśni, który przychodzi dzień albo dwa po ćwiczeniach.',
      'То, что в народе зовут крепатурой: мышцы ноют на следующий день после нагрузки.',
      'The ache that turns up in your muscles a day or two after exercise.',
    ],
    [
      ['straszne *zakwasy*', 'жуткая крепатура', 'terribly sore muscles'],
      ['nie mam *zakwasów*', 'у меня ничего не болит после тренировки', 'I’m not sore at all'],
      ['chodzić z *zakwasami*', 'ходить с ноющими мышцами', 'to walk around aching'],
      ['sposób na *zakwasy*', 'средство от боли в мышцах', 'a remedy for sore muscles'],
      ['mówić o *zakwasach*', 'говорить о крепатуре', 'to talk about sore muscles'],
    ],
    [
      [
        'Po wczorajszym meczu mam *zakwasy* w łydkach, więc dziś tylko lekkie rozciąganie.',
        'После вчерашнего матча у меня болят икры, так что сегодня только лёгкая растяжка.',
        'My calves are sore after yesterday’s match, so it’s just light stretching today.',
      ],
      [
        'Na *zakwasy* najlepszy jest spacer i trochę cierpliwości.',
        'От крепатуры лучше всего помогают прогулка и немного терпения.',
        'For sore muscles the best cure is a walk and a bit of patience.',
      ],
      [
        'Po wczorajszym kabarecie mam *zakwasy* na brzuchu od śmiechu.',
        'После вчерашнего юмористического концерта у меня болит пресс от смеха.',
        'After last night’s comedy show my stomach muscles ache from laughing.',
      ],
    ],
    [
      ['mieć *zakwasy*', 'мучиться крепатурой', 'to have sore muscles'],
      ['rozchodzić *zakwasy*', 'расходить ноющие мышцы', 'to walk off the soreness'],
    ],
    [
      'Zakwas в единственном числе – это закваска для хлеба или свекольный настой для борща. С мышцами – только zakwasy.',
      'In the singular zakwas is a sourdough starter. Aching muscles are always zakwasy.',
    ]
  ),
  przeciwnik: page(
    [
      'Ten, przeciwko komu grasz. Albo ktoś, komu pomysł się nie podoba.',
      'Тот, против кого играешь. Или тот, кто против самой идеи.',
      'The person you play against, or someone who is against an idea.',
    ],
    [
      ['groźny *przeciwnik*', 'грозный соперник', 'a dangerous opponent'],
      [
        'nie lekceważ *przeciwnika*',
        'не стоит недооценивать соперника',
        'don’t underestimate your opponent',
      ],
      ['grać z silnym *przeciwnikiem*', 'играть с сильным соперником', 'to play a strong opponent'],
      ['nasi *przeciwnicy*', 'наши соперники', 'our opponents'],
      ['*przeciwnicy* remontu', 'противники ремонта', 'those against the renovation'],
    ],
    [
      [
        'Po meczu podaj *przeciwnikowi* rękę, nawet jeśli wygrał.',
        'После матча пожми сопернику руку, даже если победа за ним.',
        'Shake your opponent’s hand after the match, even if they won.',
      ],
      [
        'Nasi *przeciwnicy* przyjechali własnym autokarem, a my dwoma tramwajami.',
        'Соперники приехали на собственном автобусе, а мы – на двух трамваях.',
        'Our opponents arrived in their own coach, and we came by two trams.',
      ],
      [
        'Profesor jest zdecydowanym *przeciwnikiem* budzików i ma na to trzy argumenty.',
        'Профессор – убеждённый противник будильников, и у него на это три довода.',
        'The professor is firmly against alarm clocks and has three arguments why.',
      ],
    ],
    [
      ['godny *przeciwnik*', 'достойный соперник', 'a worthy opponent'],
      ['zdecydowany *przeciwnik*', 'убеждённый противник', 'a firm opponent'],
    ]
  ),
};
