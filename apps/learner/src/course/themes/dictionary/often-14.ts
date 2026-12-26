import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  halo: page(
    [
      'Tak zaczyna się rozmowę przez telefon albo woła kogoś, kto nie słucha.',
      'Так отвечают по телефону или окликают того, кто не слушает.',
      'What you say on the phone, or call out to get somebody’s attention.',
    ],
    [
      ['*halo*, słucham', 'алло, слушаю', 'hello, yes?'],
      ['*halo*, jest tam kto?', 'эй, есть кто-нибудь?', 'hello, is anybody there?'],
      ['*halo*, proszę pana!', 'эй, мужчина, постойте!', 'excuse me, sir!'],
      ['*halo*, tu Ziemia!', 'приём, Земля вызывает!', 'Earth calling!'],
    ],
    [
      [
        '*Halo*, proszę pani, zostawiła pani kartę w bankomacie!',
        'Женщина, постойте, вы забыли карту в банкомате!',
        'Excuse me, you’ve left your card in the cash machine!',
      ],
      [
        '*Halo*? Słabo cię słyszę, oddzwonię za minutę.',
        'Алло? Плохо тебя слышно, перезвоню через минуту.',
        'Hello? I can hardly hear you, I’ll call back in a minute.',
      ],
      [
        '*Halo*, tu jestem! Macham do ciebie od pięciu minut.',
        'Эй, я здесь! Уже пять минут тебе машу.',
        'Hey, over here! I’ve been waving at you for five minutes.',
      ],
    ],
    [
      ['*halo*, kto mówi?', 'алло, кто говорит?', 'hello, who’s calling?'],
      ['no *halo*!', 'ну эй, так не пойдёт!', 'oh, come on!'],
    ]
  ),
  towarzystwo: page(
    [
      'Ludzie, z którymi jesteś, albo organizacja ludzi o wspólnym celu.',
      'Люди, которые сейчас рядом с тобой, а ещё объединение с общей целью.',
      'The people you are with, or an organisation of people with a shared aim.',
    ],
    [
      ['miłe *towarzystwo*', 'приятная компания', 'pleasant company'],
      ['dotrzymać komuś *towarzystwa*', 'составить кому-то компанию', 'to keep somebody company'],
      ['w *towarzystwie* kolegów', 'в компании коллег', 'in the company of colleagues'],
      [
        'cieszyć się czyimś *towarzystwem*',
        'наслаждаться чьим-то обществом',
        'to enjoy somebody’s company',
      ],
      ['*towarzystwa* ubezpieczeniowe', 'страховые компании', 'insurance companies'],
    ],
    [
      [
        'Lubię jeść w *towarzystwie*, byle nikt nie zaglądał mi do talerza.',
        'Люблю есть в компании, лишь бы никто не заглядывал ко мне в тарелку.',
        'I like eating in company, as long as nobody peers into my plate.',
      ],
      [
        'Dziękuję za miłe *towarzystwo*, muszę już lecieć.',
        'Спасибо за приятную компанию, мне уже пора бежать.',
        'Thanks for the lovely company, I must be off.',
      ],
      [
        'Do *towarzystwa* miłośników kaktusów należy siedem osób i jeden bardzo stary kaktus.',
        'В обществе любителей кактусов семь человек и один очень старый кактус.',
        'The cactus lovers’ society has seven members and one very old cactus.',
      ],
    ],
    [
      ['w dobrym *towarzystwie*', 'в хорошей компании', 'in good company'],
      ['dla *towarzystwa*', 'за компанию', 'to keep somebody company'],
    ],
    [
      '«Компания» друзей – towarzystwo или paczka. Kompania по-польски – это прежде всего военная рота.',
      'A group of friends is towarzystwo or paczka. Polish kompania mostly means an army company.',
    ]
  ),
  generał: page(
    [
      'Bardzo wysoki stopień w wojsku. Wyżej jest już tylko marszałek.',
      'Очень высокое воинское звание, выше только маршал.',
      'A very high military rank, with only a marshal above it.',
    ],
    [
      ['*generał* armii', 'генерал армии', 'a four-star general'],
      ['rozkaz *generała*', 'приказ генерала', 'the general’s order'],
      ['meldować *generałowi*', 'докладывать генералу', 'to report to the general'],
      ['panie *generale*!', 'товарищ генерал!', 'General, sir!'],
      ['narada *generałów*', 'совещание генералов', 'a meeting of generals'],
    ],
    [
      [
        'Na lekcji historii uczyliśmy się o *generale*, który ma dziś swoją ulicę w każdym mieście.',
        'На уроке истории мы проходили генерала, чья улица теперь есть в каждом городе.',
        'In history class we learnt about a general who now has a street in every town.',
      ],
      [
        'Pomnik *generała* to najlepsze miejsce na spotkanie, bo nie da się go przegapić.',
        'Памятник генералу – лучшее место встречи: мимо него не пройдёшь.',
        'The general’s statue is the best place to meet, because you can’t miss it.',
      ],
      [
        '*Generał* wydał rozkaz i wszyscy w filmie zaczęli biegać.',
        'Генерал отдал приказ, и все в фильме забегали.',
        'The general gave an order, and everybody in the film started running.',
      ],
    ],
    [
      ['*generał* brygady', 'бригадный генерал', 'a brigadier general'],
      ['emerytowany *generał*', 'генерал в отставке', 'a retired general'],
    ]
  ),
  biec: page(
    [
      'Poruszać się na nogach dużo szybciej, niż kiedy się idzie.',
      'Двигаться на ногах гораздо быстрее, чем шагом. Так говорят и когда очень спешат.',
      'To move on foot much faster than walking. Also said when you’re in a great hurry.',
    ],
    [
      ['*biegnę* na autobus', 'бегу на автобус', 'I’m running for the bus'],
      ['dokąd tak *biegniesz*?', 'куда ты так бежишь?', 'where are you running to?'],
      ['pies *biegł* obok roweru', 'пёс бежал рядом с велосипедом', 'the dog ran beside the bike'],
      ['*pobiegnij* po chleb', 'сбегай за хлебом', 'run and get some bread'],
      ['dzieci *pobiegły* do ogrodu', 'дети побежали в сад', 'the children ran into the garden'],
    ],
    [
      [
        '*Biegnę*, bo za kwadrans mam wizytę u dentysty.',
        'Я побежала: через пятнадцать минут мне к зубному.',
        'Must dash, I’ve got the dentist in a quarter of an hour.',
      ],
      [
        'Teodor nigdy nie *biegnie* na pociąg, bo na dworcu jest godzinę wcześniej.',
        'Теодору никогда не приходится бежать на поезд: он на вокзале за час.',
        'Teodor never has to run for a train, as he gets to the station an hour early.',
      ],
      [
        '*Pobiegniemy* na skróty przez park, tak będzie szybciej.',
        'Побежим напрямик через парк, так будет быстрее.',
        'We’ll run through the park, it’s quicker that way.',
      ],
    ],
    [
      ['*biec* na przystanek', 'бежать на остановку', 'to run to the stop'],
      ['*biec* co sił w nogach', 'бежать со всех ног', 'to run as fast as one can'],
    ]
  ),
  teza: page(
    [
      'Zdanie, które ktoś uważa za prawdziwe i chce udowodnić.',
      'Утверждение, которое кто-то считает верным и хочет доказать.',
      'A statement somebody believes is true and wants to prove.',
    ],
    [
      ['postawić *tezę*', 'выдвинуть тезис', 'to put forward a thesis'],
      ['dowód na tę *tezę*', 'доказательство этого тезиса', 'proof of this claim'],
      ['zgadzać się z *tezą*', 'соглашаться с тезисом', 'to agree with a claim'],
      ['główne *tezy* wykładu', 'основные тезисы лекции', 'the main points of the lecture'],
      [
        'w tej *tezie* coś się nie zgadza',
        'в этом тезисе что-то не сходится',
        'something in this claim doesn’t add up',
      ],
    ],
    [
      [
        'W wypracowaniu najpierw napisz *tezę*, a potem podaj argumenty.',
        'В сочинении сначала напиши тезис, а потом приведи аргументы.',
        'In an essay, state your thesis first and then give your arguments.',
      ],
      [
        'Ta *teza* brzmi mądrze, dopóki ktoś nie zapyta o przykład.',
        'Этот тезис звучит умно, пока кто-нибудь не попросит пример.',
        'The claim sounds clever until somebody asks for an example.',
      ],
      [
        'Badania nie potwierdziły *tezy*, że kawa zastępuje sen.',
        'Исследования не подтвердили тезис, что кофе заменяет сон.',
        'Research has not confirmed the claim that coffee replaces sleep.',
      ],
    ],
    [
      ['obalić *tezę*', 'опровергнуть тезис', 'to disprove a thesis'],
      ['bronić *tezy*', 'отстаивать тезис', 'to defend a thesis'],
    ]
  ),
  ładnie: page(
    [
      'Tak, że miło na to patrzeć albo tego słuchać. Także: grzecznie.',
      'Так, что приятно смотреть или слушать. Ещё так говорят о вежливом поведении.',
      'In a way that is pleasant to see or hear. Also about polite behaviour.',
    ],
    [
      ['*ładnie* wyglądasz', 'ты хорошо выглядишь', 'you look nice'],
      ['*ładnie* tu pachnie', 'как тут вкусно пахнет', 'it smells lovely in here'],
      ['*ładnie* poprosić', 'вежливо попросить', 'to ask nicely'],
      ['to *ładnie* z twojej strony', 'это мило с твоей стороны', 'that’s nice of you'],
      ['*ładnie* to tak?', 'и не стыдно?', 'is that any way to behave?'],
    ],
    [
      [
        'Jak *ładnie* poprosisz, to pożyczę ci wiertarkę.',
        'Если хорошенько попросишь, одолжу тебе дрель.',
        'If you ask nicely, I’ll lend you my drill.',
      ],
      [
        'Ta zielona kurtka bardzo *ładnie* na tobie leży.',
        'Эта зелёная куртка очень хорошо на тебе сидит.',
        'That green jacket really suits you.',
      ],
      [
        'Bociana śpiewa tak *ładnie*, że nawet pan Rudek zamknął okno dopiero po chwili.',
        'Бочана поёт так красиво, что даже Рудек закрыл окно не сразу.',
        'Bociana sings so beautifully that even Rudek waited a moment before closing the window.',
      ],
    ],
    [
      ['*ładnie* pachnieć', 'приятно пахнуть', 'to smell nice'],
      ['*ładnie* się zachować', 'красиво поступить', 'to behave decently'],
    ]
  ),
  piątek: page(
    [
      'Piąty dzień tygodnia, ostatni dzień pracy dla wielu ludzi.',
      'Пятый день недели, для многих последний рабочий.',
      'The fifth day of the week, the last working day for many people.',
    ],
    [
      ['w *piątek* wieczorem', 'в пятницу вечером', 'on Friday evening'],
      ['od poniedziałku do *piątku*', 'с понедельника по пятницу', 'from Monday to Friday'],
      ['zajęcia mam w *piątki*', 'занятия у меня по пятницам', 'my classes are on Fridays'],
      ['przed *piątkiem* nie zdążę', 'до пятницы не успею', 'I won’t manage it before Friday'],
      [
        'mówimy o przyszłym *piątku*',
        'речь о следующей пятнице',
        'we’re talking about next Friday',
      ],
    ],
    [
      [
        'Przelew wysłany w *piątek* wieczorem zwykle dochodzi w poniedziałek.',
        'Перевод, отправленный в пятницу вечером, обычно приходит в понедельник.',
        'A transfer sent on Friday evening usually arrives on Monday.',
      ],
      [
        'W *piątek* kończę wcześniej, możemy iść do kina.',
        'В пятницу я заканчиваю раньше, можем пойти в кино.',
        'I finish early on Friday, we could go to the cinema.',
      ],
      [
        'Dla Dzejsona *piątek* zaczyna się w sobotę, bo do nocy strzyże.',
        'У Джейсона пятница начинается в субботу: он стрижёт до ночи.',
        'Dzejson’s Friday starts on Saturday, as he cuts hair late into the night.',
      ],
    ],
    [
      ['w każdy *piątek*', 'каждую пятницу', 'every Friday'],
      ['*piątek* trzynastego', 'пятница, тринадцатое', 'Friday the thirteenth'],
    ]
  ),
  wzrost: page(
    [
      'To, jak wysoki jest człowiek, albo to, że czegoś jest coraz więcej.',
      'То, насколько человек высокий, а также увеличение чего-нибудь.',
      'How tall a person is, or an increase in something.',
    ],
    [
      ['*wzrost* cen', 'рост цен', 'a rise in prices'],
      ['średniego *wzrostu*', 'среднего роста', 'of medium height'],
      ['cieszyć się ze *wzrostu* pensji', 'радоваться росту зарплаты', 'to be glad of a pay rise'],
      ['przy moim *wzroście*', 'при моём росте', 'at my height'],
      ['nie grzeszyć *wzrostem*', 'не отличаться ростом', 'to be on the short side'],
      ['chłopak słusznego *wzrostu*', 'парень немалого роста', 'a tall lad'],
    ],
    [
      [
        'W formularzu trzeba wpisać *wzrost* w centymetrach i kolor oczu.',
        'В анкете нужно указать рост в сантиметрах и цвет глаз.',
        'You have to put your height in centimetres and your eye colour on the form.',
      ],
      [
        'Gazety piszą o *wzroście* cen, a ja widzę go w koszyku.',
        'Газеты пишут о росте цен, а я вижу его в своей корзине.',
        'The papers write about rising prices, and I can see it in my basket.',
      ],
      [
        'Jesteśmy z siostrą tego samego *wzrostu*, więc pożycza mi spodnie bez pytania.',
        'Мы с сестрой одного роста, поэтому она берёт мои брюки без спроса.',
        'My sister and I are the same height, so she borrows my trousers without asking.',
      ],
    ],
    [
      ['niskiego *wzrostu*', 'невысокого роста', 'short'],
      ['*wzrost* temperatury', 'повышение температуры', 'a rise in temperature'],
    ],
    [
      'Wzrost – это рост, а не «возраст»: возраст – wiek. О росте человека спрашивают так: ile masz wzrostu?',
      'Ile masz wzrostu? means “how tall are you?” For a building or a mountain say wysokość.',
    ]
  ),
  przód: page(
    [
      'Ta strona czegoś, którą widać jako pierwszą. Przeciwieństwo tyłu.',
      'Та сторона, что смотрит вперёд или видна первой.',
      'The side of something that faces forward or is seen first.',
    ],
    [
      ['*przód* sukienki', 'перёд платья', 'the front of a dress'],
      ['iść do *przodu*', 'идти вперёд', 'to move forward'],
      ['usiąść z *przodu*', 'сесть впереди', 'to sit at the front'],
      ['*przodem* do kierunku jazdy', 'лицом по ходу движения', 'facing the direction of travel'],
      [
        'przewodnik idzie na *przodzie*',
        'экскурсовод идёт впереди',
        'the guide walks at the front',
      ],
    ],
    [
      [
        'Wolę siedzieć z *przodu*, bo z tyłu autobusu robi mi się niedobrze.',
        'Я лучше сяду впереди: сзади в автобусе меня укачивает.',
        'I’d rather sit at the front, as the back of the bus makes me feel sick.',
      ],
      [
        'Praca idzie do *przodu*, mamy już tytuł i ładną okładkę.',
        'Работа движется вперёд: у нас уже есть название и красивая обложка.',
        'The work is moving forward: we already have a title and a nice cover.',
      ],
      [
        'Ten sweter ma z *przodu* plamę, ale z tyłu wygląda elegancko.',
        'У этого свитера спереди пятно, зато сзади он выглядит элегантно.',
        'This jumper has a stain on the front, but from behind it looks smart.',
      ],
    ],
    [
      ['tyłem na *przód*', 'задом наперёд', 'back to front'],
      ['ruszyć do *przodu*', 'двинуться вперёд', 'to start moving forward'],
    ]
  ),
  akurat: page(
    [
      'Dokładnie w tej chwili albo dokładnie tyle, ile trzeba.',
      'Именно в этот момент или ровно столько, сколько нужно.',
      'Exactly at that moment, or exactly as much as needed.',
    ],
    [
      ['*akurat* teraz nie mogę', 'как раз сейчас не могу', 'I can’t just now'],
      ['spodnie są *akurat*', 'брюки в самый раз', 'the trousers are just right'],
      ['*akurat* o tym myślałem', 'я как раз об этом думал', 'I was just thinking about that'],
      ['dlaczego *akurat* ja?', 'почему именно я?', 'why me of all people?'],
      ['*akurat* ci uwierzę!', 'ага, так я тебе и поверю!', 'as if I’d believe you!'],
    ],
    [
      [
        'Mam *akurat* tyle drobnych, ile kosztuje bilet.',
        'У меня мелочи ровно столько, сколько стоит билет.',
        'I’ve got just enough change for the ticket.',
      ],
      [
        'Nie mogę teraz rozmawiać, *akurat* wsiadam do pociągu.',
        'Сейчас не могу говорить, как раз сажусь в поезд.',
        'I can’t talk now, I’m just getting on the train.',
      ],
      [
        'Profesor szukał długopisu, który *akurat* trzymał w zębach.',
        'Профессор искал ручку, которую как раз держал в зубах.',
        'The professor was looking for the pen he happened to be holding in his teeth.',
      ],
    ],
    [
      ['*akurat* wtedy', 'как раз тогда', 'just then'],
      ['*akurat* na czas', 'как раз вовремя', 'just in time'],
    ],
    [
      'Akurat – не «аккуратно». Аккуратный по-польски – staranny или porządny.',
      'Akurat doesn’t mean “accurate” or “neat”: careful and tidy are staranny and porządny.',
    ]
  ),
  tyłek: page(
    [
      'To, na czym się siada. Słowo potoczne, ale niewulgarne.',
      'То, на чём сидят. Слово разговорное, но не грубое.',
      'What you sit on. Informal, but not vulgar.',
    ],
    [
      ['boli mnie *tyłek*', 'у меня болит попа', 'my bum hurts'],
      ['rusz *tyłek*!', 'а ну поднимайся!', 'get off your backside!'],
      ['dostać po *tyłku*', 'получить по мягкому месту', 'to get a smack on the bottom'],
      ['kurtka za *tyłek*', 'куртка, прикрывающая попу', 'a jacket that covers your bottom'],
      [
        'piasek przykleił się do *tyłków*',
        'песок прилип к попам',
        'the sand stuck to their bottoms',
      ],
      ['usiąść *tyłkiem* na torcie', 'сесть попой на торт', 'to sit on the cake'],
    ],
    [
      [
        'Weź poduszkę, bo te krzesła są bezlitosne dla *tyłka*.',
        'Возьми подушку: эти стулья к попе беспощадны.',
        'Take a cushion, these chairs show your backside no mercy.',
      ],
      [
        'Rusz *tyłek* z kanapy, idziemy na spacer.',
        'Отрывай попу от дивана, идём гулять.',
        'Get your backside off the sofa, we’re going for a walk.',
      ],
      [
        'Zimą noszę płaszcz, który zakrywa *tyłek* i pół nóg.',
        'Зимой я хожу в пальто, которое прикрывает попу и ноги до колен.',
        'In winter I wear a coat that covers my bottom and half my legs.',
      ],
    ],
    [
      ['ruszyć *tyłek*', 'оторвать пятую точку', 'to get off one’s backside'],
      ['siedzieć na *tyłku*', 'сидеть на месте, не рыпаться', 'to stay put'],
    ],
    [
      'Это разговорное слово. Ребёнку и при чужих мягче – pupa, а dupa уже грубо.',
      'It’s casual. With children say pupa; dupa is crude.',
    ]
  ),
  produkcja: page(
    [
      'Robienie rzeczy w dużej ilości, zwykle w fabryce. Także film albo serial.',
      'Изготовление чего-то в больших количествах. Ещё так называют фильм или сериал.',
      'Making things in large numbers. Also a film or series.',
    ],
    [
      ['*produkcja* samochodów', 'производство автомобилей', 'car production'],
      ['wstrzymać *produkcję*', 'остановить производство', 'to halt production'],
      ['koszty *produkcji*', 'производственные расходы', 'production costs'],
      ['dyrektor do spraw *produkcji*', 'директор по производству', 'a production director'],
      ['nowe polskie *produkcje*', 'новые польские фильмы', 'new Polish productions'],
    ],
    [
      [
        'Mój brat pracuje przy *produkcji* mebli, a w domu ma chwiejący się stół.',
        'Мой брат работает на производстве мебели, а дома у него шатается стол.',
        'My brother works in furniture production, and at home his table wobbles.',
      ],
      [
        'Ta *produkcja* ma osiem odcinków, obejrzeliśmy wszystkie w jeden weekend.',
        'В этом сериале восемь серий, мы посмотрели всё за одни выходные.',
        'The series has eight episodes; we watched them all in one weekend.',
      ],
      [
        'Firma zwiększa *produkcję* przed świętami i szuka ludzi na nocną zmianę.',
        'Перед праздниками фирма наращивает производство и ищет людей в ночную смену.',
        'The company is stepping up production before the holidays and needs night staff.',
      ],
    ],
    [
      ['masowa *produkcja*', 'массовое производство', 'mass production'],
      ['*produkcja* krajowa', 'отечественное производство', 'domestic production'],
    ]
  ),
  rozpocząć: page(
    [
      'To samo co zacząć, tylko bardziej oficjalnie.',
      'То же, что «начать», только звучит официальнее.',
      'The same as to start, only more formal.',
    ],
    [
      ['*rozpocząć* pracę', 'приступить к работе', 'to start work'],
      ['sezon *rozpoczął* się w maju', 'сезон начался в мае', 'the season began in May'],
      ['*rozpoczynamy* od rozgrzewki', 'начинаем с разминки', 'we begin with a warm-up'],
      [
        'film *rozpoczyna* się sceną w windzie',
        'фильм начинается сценой в лифте',
        'the film opens with a scene in a lift',
      ],
      ['proszę *rozpocząć* egzamin', 'начинайте экзамен', 'please begin the exam'],
    ],
    [
      [
        'Za chwilę *rozpoczniemy* lądowanie, proszę zapiąć pasy.',
        'Мы начинаем посадку, пристегните, пожалуйста, ремни.',
        'We are about to begin landing, please fasten your seat belts.',
      ],
      [
        'Remont ulicy *rozpoczął* się w marcu i chyba mu się tam spodobało.',
        'Ремонт улицы начался в марте, и ему, кажется, там понравилось.',
        'The roadworks started in March and seem to like it there.',
      ],
      [
        'Profesor *rozpoczyna* każdy wykład od szukania okularów.',
        'Каждую лекцию профессор начинает с поисков очков.',
        'The professor begins every lecture by looking for his glasses.',
      ],
    ],
    [
      ['*rozpocząć* naukę', 'начать учиться', 'to begin studying'],
      ['*rozpocząć* współpracę', 'начать сотрудничество', 'to start working together'],
    ]
  ),
  oficer: page(
    [
      'Ktoś z wyższym stopniem w wojsku lub w innych służbach mundurowych.',
      'Человек в форме с офицерским званием: в армии или другой службе.',
      'Somebody of officer rank in the army or another uniformed service.',
    ],
    [
      ['młody *oficer*', 'молодой офицер', 'a young officer'],
      ['mundur *oficera*', 'офицерская форма', 'an officer’s uniform'],
      ['rozmawiałem z *oficerem*', 'я разговаривал с офицером', 'I spoke to an officer'],
      ['kurs dla *oficerów*', 'курсы для офицеров', 'a course for officers'],
      ['dwaj *oficerowie*', 'два офицера', 'two officers'],
    ],
    [
      [
        'Mój dziadek był *oficerem* marynarki i do dziś składa ręczniki w idealne kostki.',
        'Мой дед был морским офицером и до сих пор складывает полотенца идеальными квадратиками.',
        'My grandad was a naval officer and still folds towels into perfect squares.',
      ],
      [
        '*Oficer* dyżurny zapisał zgłoszenie i podał numer sprawy.',
        'Дежурный офицер записал заявление и сообщил номер дела.',
        'The duty officer took down the report and gave a case number.',
      ],
      [
        'W tym serialu *oficerowie* piją kawę częściej, niż dowodzą.',
        'В этом сериале офицеры чаще пьют кофе, чем командуют.',
        'In this series the officers drink coffee more often than they give commands.',
      ],
    ],
    [
      ['*oficer* dyżurny', 'дежурный офицер', 'a duty officer'],
      ['awansować na *oficera*', 'получить офицерское звание', 'to be promoted to officer'],
    ],
    [
      'Oficer – только офицерское звание. Любой сотрудник такой службы, например на границе, – funkcjonariusz.',
      'Oficer is a rank. An ordinary police officer is policjant or policjantka.',
    ]
  ),
  szalony: page(
    [
      'Bardzo dziwny i nierozsądny, czasem w dobry, wesoły sposób.',
      'Очень странный и неразумный, иногда в хорошем, весёлом смысле.',
      'Very odd and unwise, sometimes in a good, fun way.',
    ],
    [
      ['*szalony* pomysł', 'безумная идея', 'a crazy idea'],
      ['*szalona* jazda', 'бешеная езда', 'a wild ride'],
      ['w *szalonym* tempie', 'в бешеном темпе', 'at a crazy pace'],
      ['nasze *szalone* wakacje', 'наши сумасшедшие каникулы', 'our mad holidays'],
      ['zakochać się jak *szalony*', 'влюбиться без памяти', 'to fall madly in love'],
    ],
    [
      [
        'Karolina ma *szaloną* ochotę na lody, chociaż za oknem śnieg.',
        'Каролине безумно хочется мороженого, хотя за окном снег.',
        'Karolina is mad keen on an ice cream, although it’s snowing outside.',
      ],
      [
        'Przed świętami w sklepach jest *szalony* tłok.',
        'Перед праздниками в магазинах безумная толкучка.',
        'The shops are insanely crowded before the holidays.',
      ],
      [
        'Ceny są tak *szalone*, że bilet kosztuje więcej niż rower.',
        'Цены настолько безумные, что билет стоит дороже велосипеда.',
        'Prices are so mad that a ticket costs more than a bike.',
      ],
    ],
    [
      ['*szalone* tempo', 'бешеный темп', 'a frantic pace'],
      ['biegać jak *szalony*', 'носиться как угорелый', 'to run around like mad'],
    ]
  ),
  wpłynąć: page(
    [
      'Sprawić, że ktoś lub coś się zmienia. Także o pieniądzach, które dotarły na konto.',
      'Заставить кого-то или что-то измениться. А ещё о деньгах, пришедших на счёт.',
      'To make somebody or something change. Also said of money reaching an account.',
    ],
    [
      ['*wpłynąć* na decyzję', 'повлиять на решение', 'to influence a decision'],
      ['pieniądze już *wpłynęły*', 'деньги уже пришли', 'the money has come in'],
      ['sen *wpływa* na pamięć', 'сон влияет на память', 'sleep affects memory'],
      ['to nie *wpłynie* na cenę', 'на цену это не повлияет', 'this won’t affect the price'],
      ['statek *wpłynął* do portu', 'корабль вошёл в порт', 'the ship sailed into port'],
    ],
    [
      [
        'Hałas za ścianą źle *wpływa* na moją cierpliwość i ortografię.',
        'Шум за стеной плохо влияет на моё терпение и орфографию.',
        'The noise next door is bad for my patience and my spelling.',
      ],
      [
        'Czynsz pobiorą dopiero wtedy, kiedy wypłata *wpłynie* na konto.',
        'Квартплату спишут только после того, как на счёт придёт зарплата.',
        'The rent will only be taken once the salary reaches the account.',
      ],
      [
        'Teodor próbował *wpłynąć* na kota rozsądnymi argumentami.',
        'Теодор пытался повлиять на кота разумными доводами.',
        'Teodor tried to influence the cat with sensible arguments.',
      ],
    ],
    [
      ['*wpłynąć* na wynik', 'повлиять на результат', 'to affect the result'],
      ['skarga *wpłynęła*', 'поступила жалоба', 'a complaint has come in'],
    ]
  ),
  kontynuować: page(
    [
      'Robić dalej to, co się już zaczęło. Słowo trochę oficjalne.',
      'Делать дальше то, что уже начато. Слово чуть официальное.',
      'To go on with what has already been started. A slightly formal word.',
    ],
    [
      ['*kontynuować* naukę', 'продолжать учёбу', 'to continue studying'],
      ['*kontynuuję* rozmowę', 'продолжаю разговор', 'I continue the conversation'],
      ['proszę *kontynuować*', 'продолжайте, пожалуйста', 'please go on'],
      ['*kontynuowali* spacer', 'они продолжили прогулку', 'they carried on with their walk'],
      ['*kontynuuj*, słucham', 'продолжай, я слушаю', 'go on, I’m listening'],
    ],
    [
      [
        'Po urlopie chcę *kontynuować* kurs polskiego w tej samej grupie.',
        'После отпуска я хочу продолжить курс польского в той же группе.',
        'After my holiday I want to carry on with the Polish course in the same group.',
      ],
      [
        'Teodor *kontynuuje* porządki, choć nie ma już czego układać.',
        'Теодор продолжает уборку, хотя раскладывать уже нечего.',
        'Teodor is still tidying up, although there’s nothing left to put away.',
      ],
      [
        '*Kontynuujemy* audycję po krótkiej prognozie pogody.',
        'Продолжаем передачу после короткого прогноза погоды.',
        'We’ll continue the programme after a short weather forecast.',
      ],
    ],
    [
      ['*kontynuować* pracę', 'продолжать работу', 'to carry on working'],
      ['*kontynuować* tradycję', 'продолжать традицию', 'to keep up a tradition'],
    ],
    [
      '«Продолжать работать» – dalej pracować. После kontynuować идёт только существительное: kontynuować pracę.',
      'Kontynuować takes a noun, never an infinitive: “to go on working” is dalej pracować.',
    ]
  ),
  zwycięstwo: page(
    [
      'Kiedy ktoś wygrywa walkę, mecz albo trudną sprawę.',
      'Когда выигрывают бой, матч или трудное дело.',
      'When somebody wins a fight, a match or a hard struggle.',
    ],
    [
      ['wielkie *zwycięstwo*', 'большая победа', 'a great victory'],
      ['smak *zwycięstwa*', 'вкус победы', 'the taste of victory'],
      ['cieszyć się ze *zwycięstwa*', 'радоваться победе', 'to be glad of a victory'],
      ['myśleć tylko o *zwycięstwie*', 'думать только о победе', 'to think only of winning'],
      ['zakończyć się *zwycięstwem*', 'закончиться победой', 'to end in victory'],
      ['trzy *zwycięstwa* z rzędu', 'три победы подряд', 'three wins in a row'],
    ],
    [
      [
        'To było pierwsze *zwycięstwo* naszej drużyny od września.',
        'Это была первая победа нашей команды с сентября.',
        'It was our team’s first win since September.',
      ],
      [
        'Otwarcie słoika bez pomocy uważam za osobiste *zwycięstwo*.',
        'Открыть банку без посторонней помощи – моя личная победа.',
        'Opening a jar without help counts as a personal victory.',
      ],
      [
        'Trener mówił o *zwycięstwie*, a zawodnicy myśleli o kolacji.',
        'Тренер говорил о победе, а спортсмены думали об ужине.',
        'The coach talked about victory, and the players thought about supper.',
      ],
    ],
    [
      ['odnieść *zwycięstwo*', 'одержать победу', 'to win a victory'],
      ['łatwe *zwycięstwo*', 'лёгкая победа', 'an easy win'],
    ]
  ),
  trener: page(
    [
      'Ktoś, kto uczy sportu i prowadzi treningi.',
      'Тот, кто учит спорту и ведёт тренировки.',
      'Somebody who teaches a sport and runs training sessions.',
    ],
    [
      ['*trener* drużyny', 'тренер команды', 'the team coach'],
      ['plan od *trenera*', 'план от тренера', 'a plan from the coach'],
      ['dzwonię do *trenera*', 'звоню тренеру', 'I’m ringing the coach'],
      ['ćwiczyć z *trenerem*', 'заниматься с тренером', 'to work out with a trainer'],
      ['*trenerzy* się naradzają', 'тренеры совещаются', 'the coaches are conferring'],
    ],
    [
      [
        'Mój *trener* mówi „ostatni raz” co najmniej cztery razy.',
        'Мой тренер говорит «последний раз» минимум четыре раза.',
        'My coach says “last one” at least four times.',
      ],
      [
        'Na siłowni można na początek umówić się z *trenerem*.',
        'В тренажёрном зале для начала можно записаться к тренеру.',
        'At the gym you can book a session with a trainer to start with.',
      ],
      [
        'Kibice mają za złe *trenerowi*, że nie wystawił bramkarza w ataku.',
        'Болельщики в обиде на тренера: почему вратарь не играл в нападении?',
        'The fans hold it against the coach that he didn’t play the goalkeeper up front.',
      ],
    ],
    [
      ['*trener* personalny', 'персональный тренер', 'a personal trainer'],
      ['nowy *trener* kadry', 'новый тренер сборной', 'the new national team coach'],
    ]
  ),
  rzeczywiście: page(
    [
      'Zgadzasz się, że coś jest prawdą, często po sprawdzeniu.',
      'Подтверждаешь, что так и есть, обычно убедившись самому.',
      'You confirm that something is true, often after seeing for yourself.',
    ],
    [
      ['*rzeczywiście*, masz rację', 'а ведь верно', 'you’re right, actually'],
      [
        'czy *rzeczywiście* tak było?',
        'так ли это было на самом деле?',
        'did it really happen like that?',
      ],
      ['to *rzeczywiście* dziwne', 'это и правда странно', 'that really is strange'],
      ['*rzeczywiście* nie jest tak źle', 'и правда не так уж плохо', 'it really isn’t that bad'],
      ['*rzeczywiście*, zapomniałem', 'и правда, я забыл', 'so I did, I forgot'],
    ],
    [
      [
        'Ta kawiarnia *rzeczywiście* ma najlepszy sernik w okolicy.',
        'В этом кафе и правда лучший чизкейк в округе.',
        'This café really does have the best cheesecake around.',
      ],
      [
        'Sprawdziłam rachunek i *rzeczywiście* policzyli nam dwie zupy za dużo.',
        'Я проверила счёт: нам действительно посчитали два лишних супа.',
        'I checked the bill, and they had indeed charged us for two extra soups.',
      ],
      [
        'Czy pan Rudek *rzeczywiście* śpi, czy tylko unika zebrania?',
        'Рудек и правда спит или просто увиливает от собрания?',
        'Is Rudek really asleep, or just avoiding the meeting?',
      ],
    ],
    [
      ['tak, *rzeczywiście*', 'да, действительно', 'yes, indeed'],
      ['jeśli *rzeczywiście* tak jest', 'если это действительно так', 'if that is really the case'],
    ]
  ),
  finansowy: page(
    [
      'Związany z pieniędzmi: zarobkami, wydatkami, długami.',
      'Связанный с деньгами: доходами, расходами, долгами.',
      'To do with money: earnings, spending, debts.',
    ],
    [
      ['kłopoty *finansowe*', 'финансовые трудности', 'money trouble'],
      ['sytuacja *finansowa*', 'финансовое положение', 'a financial situation'],
      ['doradca *finansowy*', 'финансовый консультант', 'a financial adviser'],
      ['wsparcie *finansowe*', 'финансовая поддержка', 'financial support'],
      ['ze względów *finansowych*', 'по финансовым причинам', 'for financial reasons'],
    ],
    [
      [
        'Bank prosi o dokumenty dotyczące twojej sytuacji *finansowej* z ostatnich trzech miesięcy.',
        'Банк просит документы о твоём финансовом положении за последние три месяца.',
        'The bank wants documents on your finances for the last three months.',
      ],
      [
        'Teodor prowadzi kalendarz *finansowy* i wpisuje tam nawet lody.',
        'Теодор ведёт финансовый календарь и записывает туда даже мороженое.',
        'Teodor keeps a money diary and even writes down his ice creams.',
      ],
      [
        'Rok *finansowy* w naszej firmie kończy się w marcu.',
        'Финансовый год в нашей фирме заканчивается в марте.',
        'Our company’s financial year ends in March.',
      ],
    ],
    [
      ['pomoc *finansowa*', 'финансовая помощь', 'financial help'],
      ['rynek *finansowy*', 'финансовый рынок', 'the financial market'],
    ]
  ),
  zaakceptować: page(
    [
      'Zgodzić się na coś albo uznać, że tak już jest.',
      'Согласиться на что-то или смириться с тем, что это так.',
      'To agree to something, or to come to terms with it.',
    ],
    [
      ['*zaakceptować* regulamin', 'принять правила', 'to accept the terms'],
      ['szefowa *zaakceptowała* plan', 'начальница одобрила план', 'the boss approved the plan'],
      ['*akceptujemy* karty', 'принимаем карты', 'we accept cards'],
      ['nie *zaakceptuję* tej ceny', 'на такую цену я не соглашусь', 'I won’t accept this price'],
      ['*zaakceptuj* to', 'смирись с этим', 'accept it'],
    ],
    [
      [
        'Żeby wysłać formularz, trzeba najpierw *zaakceptować* regulamin.',
        'Чтобы отправить форму, нужно сначала принять правила.',
        'To send the form you have to accept the terms first.',
      ],
      [
        'Rodzina *zaakceptowała* wszystko oprócz żółtej kanapy.',
        'Семья смирилась со всем, кроме жёлтого дивана.',
        'The family accepted everything except the yellow sofa.',
      ],
      [
        'W tym sklepie nie *akceptują* banknotów po kąpieli w pralce.',
        'В этом магазине не принимают купюры, побывавшие в стиральной машине.',
        'This shop doesn’t accept banknotes that have been through the wash.',
      ],
    ],
    [
      ['*zaakceptować* ofertę', 'принять предложение', 'to accept an offer'],
      ['w pełni *akceptować*', 'полностью принимать', 'to fully accept'],
    ]
  ),
  artysta: page(
    [
      'Ktoś, kto tworzy sztukę albo występuje. Także pochwała dla mistrza w swoim fachu.',
      'Тот, кто создаёт искусство или выступает. Ещё похвала мастеру своего дела.',
      'Somebody who makes art or performs. Also praise for a master of a trade.',
    ],
    [
      ['młody *artysta*', 'молодой художник', 'a young artist'],
      ['prace *artysty*', 'работы художника', 'the artist’s works'],
      ['spotkanie z *artystą*', 'встреча с артистом', 'meeting the artist'],
      ['wystawa trzech *artystów*', 'выставка трёх художников', 'a show by three artists'],
      ['*artyści* kłaniają się', 'артисты кланяются', 'the performers take a bow'],
    ],
    [
      [
        'Dzejson to *artysta* nożyczek i nie lubi, kiedy ktoś mówi „tylko podciąć”.',
        'Джейсон – художник ножниц и не любит, когда говорят «только кончики».',
        'Dzejson is an artist with the scissors and hates hearing “just a trim”.',
      ],
      [
        'Po koncercie można porozmawiać z *artystami* przy wejściu.',
        'После концерта можно поговорить с артистами у входа.',
        'After the concert you can talk to the performers at the entrance.',
      ],
      [
        'Bociana uważa, że o wielkim *artyście* trzeba mówić szeptem, nawet przy zsypie.',
        'Бочана считает, что о великом артисте надо говорить шёпотом, даже у мусоропровода.',
        'Bociana believes a great artist should be spoken of in whispers, even by the rubbish chute.',
      ],
    ],
    [
      ['*artysta* malarz', 'художник-живописец', 'a painter'],
      ['wolny *artysta*', 'свободный художник', 'a free spirit'],
    ],
    [
      'Artysta шире русского «артист»: художник или скульптор – тоже artysta. А актёр – aktor.',
      'Artysta covers painters and sculptors too, not only performers.',
    ]
  ),
  któryś: page(
    [
      'Jedna osoba lub rzecz z pewnej grupy, ale nie wiadomo która.',
      'Один из известной группы, но неизвестно, какой именно.',
      'One out of a known group, but we don’t know which.',
    ],
    [
      ['*któryś* z chłopców', 'кто-то из мальчиков', 'one of the boys'],
      ['*któregoś* dnia', 'как-то раз, в один прекрасный день', 'one of these days'],
      ['w *którejś* szufladzie', 'в одном из ящиков', 'in one of the drawers'],
      ['zapytaj *którąś* z koleżanek', 'спроси кого-нибудь из подруг', 'ask one of the girls'],
      ['*któreś* z dzieci płacze', 'кто-то из детей плачет', 'one of the children is crying'],
    ],
    [
      [
        '*Któregoś* dnia posprzątam piwnicę, tylko jeszcze nie wiem którego.',
        'Как-нибудь я уберу в подвале, только пока не знаю когда.',
        'One of these days I’ll clear out the cellar, I just don’t know which.',
      ],
      [
        'Klucze są w *którejś* kieszeni, a płaszczy mam pięć.',
        'Ключи в каком-то из карманов, а пальто у меня пять.',
        'The keys are in one of my pockets, and I have five coats.',
      ],
      [
        'Czy *któraś* z pań zostawiła tu rękawiczki?',
        'Кто-нибудь из вас забыл здесь перчатки?',
        'Has one of you ladies left her gloves here?',
      ],
    ],
    [
      ['*któryś* raz z rzędu', 'уже который раз подряд', 'for the umpteenth time running'],
      ['*któryś* z nich', 'кто-то из них', 'one of them'],
    ]
  ),
  bok: page(
    [
      'Strona ciała albo rzeczy: nie przód i nie tył.',
      'Боковая сторона тела или предмета: не перёд и не зад.',
      'The side of a body or thing: neither front nor back.',
    ],
    [
      ['leżeć na *boku*', 'лежать на боку', 'to lie on one’s side'],
      ['stanąć *bokiem*', 'встать боком', 'to turn sideways'],
      ['kłuje mnie w *boku*', 'у меня колет в боку', 'I’ve got a stitch'],
      ['wejście jest z *boku*', 'вход сбоку', 'the entrance is at the side'],
      ['odsunąć się na *bok*', 'отойти в сторону', 'to step aside'],
      ['wziąć się pod *boki*', 'упереть руки в бока', 'to put your hands on your hips'],
    ],
    [
      [
        'Dorabiam na *boku* tłumaczeniami, głównie instrukcji do czajników.',
        'Подрабатываю переводами, в основном инструкций к чайникам.',
        'I earn a bit on the side translating, mostly kettle manuals.',
      ],
      [
        'Odłóż na *bok* telefon i posłuchaj mnie przez chwilę.',
        'Отложи телефон в сторону и послушай меня минутку.',
        'Put your phone aside and listen to me for a moment.',
      ],
      [
        'Na lewym *boku* szafy jest rysa, której w sklepie nie było.',
        'На левом боку шкафа царапина, которой в магазине не было.',
        'There’s a scratch down the left side of the wardrobe that wasn’t there in the shop.',
      ],
    ],
    [
      ['z *boku* na bok', 'с боку на бок', 'from side to side'],
      ['zrywać *boki* ze śmiechu', 'надрывать животы от смеха', 'to split your sides laughing'],
    ],
    [
      '«Подрабатывать на стороне» – dorabiać na boku. А «на другой стороне улицы» – po drugiej stronie, не na boku.',
      'Na boku means “on the side” (extra earnings); across the street is po drugiej stronie.',
    ]
  ),
  model: page(
    [
      'Rodzaj produktu, mała kopia czegoś albo ktoś, kto pozuje.',
      'Вариант изделия, уменьшенная копия или тот, кто позирует.',
      'A version of a product, a small copy of something, or somebody who poses.',
    ],
    [
      ['nowy *model* samochodu', 'новая модель машины', 'a new car model'],
      ['kłopoty z tym *modelem*', 'проблемы с этой моделью', 'trouble with this model'],
      ['kolor tego *modelu*', 'цвет этой модели', 'the colour of this model'],
      ['sklejać *modele* samolotów', 'клеить модели самолётов', 'to build model aircraft'],
      [
        'jesteś zadowolony z tego *modelu*?',
        'тебе нравится эта модель?',
        'are you happy with this model?',
      ],
      ['pracuje jako *model*', 'он работает манекенщиком', 'he works as a model'],
    ],
    [
      [
        'Proszę podać *model* drukarki, wtedy dobierzemy tusz.',
        'Назовите модель принтера, и мы подберём чернила.',
        'Tell us the printer model and we’ll find the right ink.',
      ],
      [
        'Teodor skleja *model* statku i od tygodnia nie oddycha w jego stronę.',
        'Теодор клеит модель корабля и уже неделю не дышит в его сторону.',
        'Teodor is building a model ship and hasn’t dared breathe near it for a week.',
      ],
      [
        'Dzejson był kiedyś *modelem* i do dziś stoi bokiem na zdjęciach.',
        'Джейсон когда-то был моделью и до сих пор встаёт на фото боком.',
        'Dzejson used to be a model and still stands side-on in photos.',
      ],
    ],
    [
      ['starszy *model*', 'старая модель', 'an older model'],
      ['tradycyjny *model* rodziny', 'традиционная модель семьи', 'the traditional family model'],
    ],
    [
      'Мужчина-модель – тоже model: znam tego modela. Женщина – modelka. А у вещи в родительном -u: cena tego modelu.',
      'A man who models is model: znam tego modela; a woman is modelka. For a thing the genitive ends in -u: cena tego modelu.',
    ]
  ),
  'wydarzyć się': page(
    [
      'Stać się: mowa o tym, co zaszło, zwykle o czymś ważnym.',
      'Случиться: так говорят о том, что имело место, обычно о чём-то заметном.',
      'To take place: said of something that occurred, usually something notable.',
    ],
    [
      ['co się *wydarzyło*?', 'что произошло?', 'what happened?'],
      ['*wydarzyła się* dziwna rzecz', 'произошла странная вещь', 'a strange thing happened'],
      ['wszystko może *się wydarzyć*', 'всё может случиться', 'anything can happen'],
      ['to się więcej nie *wydarzy*', 'такого больше не повторится', 'it won’t happen again'],
      ['*wydarzyły się* ważne rzeczy', 'произошли важные вещи', 'important things have happened'],
    ],
    [
      [
        'Proszę dokładnie opisać, co *się wydarzyło* na skrzyżowaniu.',
        'Опишите, пожалуйста, подробно, что произошло на перекрёстке.',
        'Please describe exactly what happened at the junction.',
      ],
      [
        'Od rana nic się nie *wydarzyło* i bardzo mi z tym dobrze.',
        'С утра ничего не произошло, и меня это вполне устраивает.',
        'Nothing has happened since this morning, and that suits me fine.',
      ],
      [
        'Nie mów mi, co *się wydarzy* w ostatnim odcinku, jeszcze go nie widziałam.',
        'Не рассказывай, что произойдёт в последней серии, я её ещё не видела.',
        'Don’t tell me what happens in the last episode, I haven’t seen it yet.',
      ],
    ],
    [
      ['cokolwiek *się wydarzy*', 'что бы ни случилось', 'whatever happens'],
      [
        '*wydarzyło się* coś niezwykłego',
        'случилось нечто необычное',
        'something extraordinary happened',
      ],
    ],
    [
      '«Что бы ни случилось» – cokolwiek się wydarzy, без nie.',
      '“Whatever happens” is cokolwiek się wydarzy, with the future tense in Polish.',
    ]
  ),
  rodzice: page(
    ['Mama i tata razem.', 'Мама и папа вместе.', 'Your mum and dad together.'],
    [
      ['moi *rodzice*', 'мои родители', 'my parents'],
      ['dom *rodziców*', 'дом родителей', 'my parents’ house'],
      ['dzwonię do *rodziców*', 'звоню родителям', 'I’m ringing my parents'],
      ['zawdzięczam to *rodzicom*', 'этим я обязан родителям', 'I owe it to my parents'],
      ['mieszkać z *rodzicami*', 'жить с родителями', 'to live with one’s parents'],
    ],
    [
      [
        'W niedzielę jem obiad u *rodziców* i wracam z pięcioma słoikami.',
        'В воскресенье я обедаю у родителей и возвращаюсь с пятью банками.',
        'On Sundays I have lunch at my parents’ and come home with five jars.',
      ],
      [
        '*Rodzice* uczniów są proszeni na zebranie we wtorek o siedemnastej.',
        'Родителей учеников просят прийти на собрание во вторник в пять вечера.',
        'Parents are asked to come to a meeting on Tuesday at five.',
      ],
      [
        'Nasi *rodzice* właśnie nauczyli się wysyłać naklejki i nie mogą przestać.',
        'Наши родители только что научились слать стикеры и не могут остановиться.',
        'Our parents have just learnt to send stickers and can’t stop.',
      ],
    ],
    [
      ['*rodzice* chrzestni', 'крёстные родители', 'godparents'],
      ['troskliwi *rodzice*', 'заботливые родители', 'caring parents'],
    ]
  ),
  rak: page(
    [
      'Poważna choroba. Tak samo nazywa się zwierzę wodne ze szczypcami.',
      'Тяжёлая болезнь. Тем же словом называют и речное животное с клешнями.',
      'A serious illness. The same word also names a freshwater animal with claws.',
    ],
    [
      ['walka z *rakiem*', 'борьба с раком', 'the fight against cancer'],
      ['*rak* rzeczny', 'речной рак', 'a river crayfish'],
      ['szczypce *raka*', 'клешни рака', 'a crayfish’s claws'],
      ['czerwony jak *rak*', 'красный как рак', 'as red as a lobster'],
      ['łowić *raki*', 'ловить раков', 'to catch crayfish'],
      ['badania w kierunku *raka*', 'обследование на рак', 'screening for cancer'],
    ],
    [
      [
        '*Raki* żyją tam, gdzie woda jest naprawdę czysta.',
        'Раки живут там, где вода действительно чистая.',
        'Crayfish live where the water is really clean.',
      ],
      [
        'Lekarz przypomina, że regularne badania pomagają wcześnie wykryć *raka*.',
        'Врач напоминает: регулярные обследования помогают вовремя обнаружить рак.',
        'The doctor reminds us that regular check-ups help to catch cancer early.',
      ],
      [
        'Teodor wysłał życzenia do złej osoby i spiekł *raka*.',
        'Теодор отправил поздравление не тому человеку и покраснел до ушей.',
        'Teodor sent his good wishes to the wrong person and went bright red.',
      ],
    ],
    [
      ['spiec *raka*', 'покраснеть как рак', 'to go bright red'],
      ['wycofać się *rakiem*', 'пойти на попятный', 'to back out sheepishly'],
    ]
  ),
  wyrazić: page(
    [
      'Pokazać słowami albo inaczej, co się myśli i czuje.',
      'Показать словами или как-то иначе, что думаешь и чувствуешь.',
      'To show in words or otherwise what you think or feel.',
    ],
    [
      ['*wyrazić* zgodę', 'дать согласие', 'to give consent'],
      ['*wyrażam* swoją opinię', 'выражаю своё мнение', 'I express my opinion'],
      ['jeśli mogę się tak *wyrazić*', 'если можно так выразиться', 'if I may put it like that'],
      ['jej twarz *wyrażała* zdziwienie', 'её лицо выражало удивление', 'her face showed surprise'],
      ['*wyraził* to jasno', 'он сказал это ясно', 'he put it clearly'],
    ],
    [
      [
        'Na formularzu trzeba *wyrazić* zgodę na przetwarzanie danych.',
        'В анкете нужно дать согласие на обработку данных.',
        'On the form you have to consent to your data being processed.',
      ],
      [
        'Kot *wyraził* swoją opinię o nowej karmie, próbując zakopać miskę.',
        'Кот выразил мнение о новом корме: попытался закопать миску.',
        'The cat expressed its view of the new food by trying to bury the bowl.',
      ],
      [
        'Proszę się *wyrażać* grzecznie, to jest poczekalnia.',
        'Выбирайте выражения, это всё-таки приёмная.',
        'Mind your language, this is a waiting room.',
      ],
    ],
    [
      ['*wyrazić* uznanie', 'выразить признательность', 'to express appreciation'],
      ['*wyrazić* się jasno', 'выразиться ясно', 'to make oneself clear'],
    ]
  ),
  opcja: page(
    [
      'Jedna z rzeczy, które można wybrać.',
      'Один из вариантов, из которых можно выбирать.',
      'One of the things you can choose.',
    ],
    [
      ['najlepsza *opcja*', 'лучший вариант', 'the best option'],
      ['nie ma takiej *opcji*', 'даже не обсуждается', 'no way'],
      ['wybrać tańszą *opcję*', 'выбрать вариант подешевле', 'to pick the cheaper option'],
      ['z *opcją* zwrotu', 'с возможностью возврата', 'with the option to return'],
      ['tyle *opcji*!', 'сколько вариантов!', 'so many options!'],
    ],
    [
      [
        'W aplikacji jest *opcja* płatności przy odbiorze.',
        'В приложении есть вариант оплаты при получении.',
        'The app has an option to pay on delivery.',
      ],
      [
        'Żebym wstał o piątej w sobotę? Nie ma takiej *opcji*.',
        'Чтобы я встал в пять утра в субботу? Исключено.',
        'Me, get up at five on a Saturday? No chance.',
      ],
      [
        'Przy tylu *opcjach* w menu Karolina jak zawsze bierze pierogi.',
        'При таком выборе в меню Каролина, как всегда, берёт вареники.',
        'With so many options on the menu, Karolina orders dumplings as usual.',
      ],
    ],
    [
      ['w grę wchodzą dwie *opcje*', 'возможны два варианта', 'there are two options'],
      ['domyślna *opcja*', 'опция по умолчанию', 'the default option'],
    ]
  ),
  niedziela: page(
    [
      'Ostatni dzień tygodnia, dla większości ludzi wolny od pracy.',
      'Последний день недели, для большинства выходной.',
      'The last day of the week, a day off for most people.',
    ],
    [
      ['w *niedzielę* rano', 'в воскресенье утром', 'on Sunday morning'],
      ['do *niedzieli*', 'до воскресенья', 'until Sunday'],
      ['handlowe *niedziele*', 'торговые воскресенья', 'Sundays when shops open'],
      ['przed *niedzielą*', 'до воскресенья, перед ним', 'before Sunday'],
      ['w każdą wolną *niedzielę*', 'в каждое свободное воскресенье', 'every free Sunday'],
    ],
    [
      [
        'W *niedziele* niehandlowe małe sklepiki bywają otwarte, jeśli sprzedaje właściciel.',
        'В неторговые воскресенья маленькие лавки порой открыты, если торгует сам хозяин.',
        'On non-trading Sundays small shops may open if the owner is at the till.',
      ],
      [
        'W *niedzielę* idziemy na długi spacer, chyba że będzie lało.',
        'В воскресенье идём на долгую прогулку, если не будет ливня.',
        'On Sunday we’re going for a long walk, unless it pours.',
      ],
      [
        'Po *niedzieli* oddzwonię w sprawie terminu.',
        'После выходных перезвоню насчёт даты.',
        'I’ll call you back about the date after the weekend.',
      ],
    ],
    [
      ['co druga *niedziela*', 'каждое второе воскресенье', 'every other Sunday'],
      ['po *niedzieli*', 'в начале следующей недели', 'early next week'],
    ],
    [
      'Niedziela – это «воскресенье», а русская «неделя» – tydzień.',
      'Niedziela is Sunday; a week is tydzień.',
    ]
  ),
  królowa: page(
    [
      'Kobieta, która panuje w kraju, albo żona króla.',
      'Женщина на троне или жена короля. А ещё шахматный ферзь.',
      'A woman who rules a country, or a king’s wife. Also the queen in chess.',
    ],
    [
      ['*królowa* balu', 'королева бала', 'the belle of the ball'],
      ['korona *królowej*', 'корона королевы', 'the queen’s crown'],
      ['poznać *królową*', 'познакомиться с королевой', 'to meet the queen'],
      ['dwie *królowe*', 'две королевы', 'two queens'],
      ['bajka o *królowych*', 'сказка о королевах', 'a tale about queens'],
    ],
    [
      [
        '*Królowa* w szachach może iść w każdą stronę, a król ledwo się rusza.',
        'Ферзь в шахматах ходит в любую сторону, а король еле двигается.',
        'The chess queen can go in any direction, while the king barely moves.',
      ],
      [
        'Na balu w przedszkolu były trzy *królowe* i jeden bardzo zajęty rycerz.',
        'На утреннике в садике было три королевы и один очень занятой рыцарь.',
        'There were three queens and one very busy knight at the nursery ball.',
      ],
      [
        'Czytaliśmy o *królowej*, która oddała swoje klejnoty na uniwersytet.',
        'Мы читали о королеве, которая отдала свои драгоценности университету.',
        'We read about a queen who gave her jewels to a university.',
      ],
    ],
    [
      ['*królowa* śniegu', 'снежная королева', 'the snow queen'],
      ['matka *królowa*', 'королева-мать', 'the queen mother'],
    ],
    [
      'Склоняется как прилагательное: nie ma królowej, widzę królową (не królowę).',
      'It declines like an adjective: królowej, and the accusative is królową, not królowę.',
    ]
  ),
  odpowiedzialność: page(
    [
      'To, że masz o coś dbać i odpowiadasz za skutki.',
      'Когда нужно о чём-то заботиться и отвечать за последствия.',
      'Having to look after something and answer for what happens.',
    ],
    [
      ['brać *odpowiedzialność* za coś', 'брать на себя ответственность', 'to take responsibility'],
      ['poczucie *odpowiedzialności*', 'чувство ответственности', 'a sense of responsibility'],
      ['pociągnąć do *odpowiedzialności*', 'привлечь к ответственности', 'to hold to account'],
      [
        'wiązać się z *odpowiedzialnością*',
        'быть связанным с ответственностью',
        'to come with responsibility',
      ],
      [
        'mówić o *odpowiedzialności*',
        'говорить об ответственности',
        'to talk about responsibility',
      ],
    ],
    [
      [
        'Za rzeczy zostawione w szatni nie bierzemy *odpowiedzialności*.',
        'За вещи, оставленные в гардеробе, мы не отвечаем.',
        'We accept no responsibility for items left in the cloakroom.',
      ],
      [
        'Nowa praca to więcej pieniędzy i więcej *odpowiedzialności*.',
        'Новая работа – это больше денег и больше ответственности.',
        'The new job means more money and more responsibility.',
      ],
      [
        'Zjadłem ostatni kawałek i biorę za to pełną *odpowiedzialność*.',
        'Я доел последний кусок и беру на себя всю ответственность.',
        'I ate the last piece and I take full responsibility.',
      ],
    ],
    [
      [
        'ubezpieczenie od *odpowiedzialności* cywilnej',
        'страхование гражданской ответственности',
        'third-party insurance',
      ],
      ['ponosić *odpowiedzialność*', 'нести ответственность', 'to bear responsibility'],
    ]
  ),
  sąsiad: page(
    [
      'Ktoś, kto mieszka obok albo siedzi tuż obok.',
      'Тот, кто живёт рядом или сидит по соседству.',
      'Somebody who lives or sits next to you.',
    ],
    [
      ['nasz *sąsiad* z góry', 'наш сосед сверху', 'our upstairs neighbour'],
      ['pies *sąsiada*', 'соседская собака', 'the neighbour’s dog'],
      ['pożyczyć coś *sąsiadowi*', 'одолжить что-то соседу', 'to lend a neighbour something'],
      ['kłótnia z *sąsiadem*', 'ссора с соседом', 'a row with a neighbour'],
      ['dobrzy *sąsiedzi*', 'хорошие соседи', 'good neighbours'],
    ],
    [
      [
        '*Sąsiedzi* z parteru wyjechali i zostawili nam żółwia.',
        'Соседи с первого этажа уехали и оставили нам черепаху.',
        'The ground floor neighbours have gone away and left us their tortoise.',
      ],
      [
        'Zostaw paczkę u *sąsiada* spod piątki, będzie w domu.',
        'Оставь посылку у соседа из пятой квартиры, он будет дома.',
        'Leave the parcel with the neighbour in flat five, he’ll be in.',
      ],
      [
        'O *sąsiedzie* z trzeciego piętra wiemy tylko tyle, że wierci w soboty.',
        'О соседе с четвёртого этажа мы знаем только, что по субботам он сверлит.',
        'All we know about the man on the third floor is that he drills on Saturdays.',
      ],
    ],
    [
      ['*sąsiad* zza ściany', 'сосед за стенкой', 'the next-door neighbour'],
      ['nasi wschodni *sąsiedzi*', 'наши восточные соседи', 'our eastern neighbours'],
    ],
    [
      'Во множественном числе – sąsiedzi, а родительный – sąsiadów: гласная меняется.',
      'The plural changes the vowel: sąsiedzi, but sąsiadów.',
    ]
  ),
  popularny: page(
    [
      'Taki, który wielu ludzi zna, lubi albo wybiera.',
      'Такой, который многие знают, любят или выбирают.',
      'Known, liked or chosen by a lot of people.',
    ],
    [
      ['*popularny* serial', 'популярный сериал', 'a popular series'],
      ['*popularna* trasa', 'популярный маршрут', 'a popular route'],
      [
        'coraz *popularniejszy* kierunek',
        'всё более популярное направление',
        'an increasingly popular destination',
      ],
      ['stać się *popularnym*', 'стать популярным', 'to become popular'],
      ['w *popularnych* kurortach', 'на популярных курортах', 'in popular resorts'],
    ],
    [
      [
        'Rower miejski robi się coraz *popularniejszy*, zwłaszcza w maju.',
        'Городской велосипед становится всё популярнее, особенно в мае.',
        'City bikes are getting more and more popular, especially in May.',
      ],
      [
        'W *popularnych* miejscach lepiej zarezerwować nocleg wcześniej.',
        'В популярных местах жильё лучше бронировать заранее.',
        'In popular places it’s best to book a room early.',
      ],
      [
        'Dzejson jest *popularny* w dzielnicy, bo strzyże i słucha jednocześnie.',
        'Джейсона в районе любят: он стрижёт и слушает одновременно.',
        'Dzejson is popular locally because he cuts and listens at once.',
      ],
    ],
    [
      ['*popularny* wśród młodzieży', 'популярный у молодёжи', 'popular with young people'],
      ['bardzo *popularny*', 'очень популярный', 'very popular'],
    ]
  ),
  powrócić: page(
    [
      'To samo co wrócić, tylko bardziej uroczyście albo książkowo.',
      'То же, что «вернуться», но звучит книжнее или торжественнее.',
      'The same as to come back, but more formal or bookish.',
    ],
    [
      ['*powrócić* do tematu', 'вернуться к теме', 'to return to the subject'],
      ['wiosna *powróciła*', 'весна вернулась', 'spring is back'],
      ['*powracamy* po przerwie', 'вернёмся после перерыва', 'we’ll be back after the break'],
      ['moda na to *powróci*', 'мода на это вернётся', 'that will come back into fashion'],
      [
        'myślami *powracam* do tamtego lata',
        'мысленно возвращаюсь в то лето',
        'in my mind I go back to that summer',
      ],
    ],
    [
      [
        'Chcę *powrócić* do pytania o kaucję, bo nie dostałem odpowiedzi.',
        'Я хочу вернуться к вопросу о залоге: ответа я так и не получил.',
        'I’d like to return to the question of the deposit, as I never got an answer.',
      ],
      [
        'Po latach dzwony *powróciły* na wieżę ratusza.',
        'Спустя годы колокола вернулись на башню ратуши.',
        'Years later the bells returned to the town hall tower.',
      ],
      [
        'Profesor wyszedł na chwilę i *powrócił* wieczorem z cudzym płaszczem.',
        'Профессор вышел на минутку и вернулся вечером в чужом пальто.',
        'The professor popped out for a moment and returned in the evening in somebody else’s coat.',
      ],
    ],
    [
      ['*powrócić* do zdrowia', 'поправиться', 'to recover one’s health'],
      ['temat *powraca*', 'тема всплывает снова', 'the subject keeps coming back'],
    ]
  ),
  średni: page(
    [
      'W środku: ani duży, ani mały, ani dobry, ani zły.',
      'Посередине: не большой и не маленький, не хороший и не плохой.',
      'In the middle: neither big nor small, neither good nor bad.',
    ],
    [
      ['*średni* rozmiar', 'средний размер', 'a medium size'],
      ['*średnia* temperatura', 'средняя температура', 'the average temperature'],
      ['w *średnim* wieku', 'средних лет', 'middle-aged'],
      ['szkoła *średnia*', 'лицей или техникум', 'secondary school'],
      ['ze *średnimi* wynikami', 'со средними результатами', 'with average results'],
    ],
    [
      [
        'Film był *średni*, ale popcorn naprawdę udany.',
        'Фильм был так себе, а вот попкорн действительно удался.',
        'The film was so-so, but the popcorn was a real success.',
      ],
      [
        '*Średnie* zużycie prądu widać na rachunku obok wykresu.',
        'Средний расход электричества указан в счёте рядом с графиком.',
        'The average electricity use is shown on the bill next to the chart.',
      ],
      [
        'Smaż na *średnim* ogniu, inaczej cebula się przypali.',
        'Жарь на среднем огне, иначе лук подгорит.',
        'Fry over a medium heat or the onion will burn.',
      ],
    ],
    [
      ['*średnia* krajowa', 'средняя зарплата по стране', 'the national average wage'],
      ['*średnia* ocen', 'средний балл', 'the average mark'],
    ],
    [
      '«Так себе» по-польски часто średnio: – Jak film? – Średnio.',
      'Średnio also means “not great”: how was the film? Średnio.',
    ]
  ),
  popierać: page(
    [
      'Być za czymś lub za kimś i to pokazywać, na przykład głosem.',
      'Быть за что-то или за кого-то и показывать это, например голосом.',
      'To be in favour of something or somebody and show it, for example with your vote.',
    ],
    [
      ['*popieram* ten plan', 'поддерживаю этот план', 'I support this plan'],
      ['kto *popiera* wniosek?', 'кто за это предложение?', 'who is in favour of the motion?'],
      ['*poparli* ją wszyscy', 'её поддержали все', 'everyone backed her'],
      ['*poprzyj* mnie na zebraniu', 'поддержи меня на собрании', 'back me up at the meeting'],
      ['*popierać* coś przykładami', 'подкреплять примерами', 'to back something up with examples'],
    ],
    [
      [
        'Sąsiedzi *poparli* stojak na rowery, bo nikt nie chciał już potykać się o rowery w bramie.',
        'Соседи поддержали стойку для велосипедов: всем надоело спотыкаться в подъезде.',
        'The neighbours backed the bike rack, as everyone was tired of tripping in the doorway.',
      ],
      [
        'Jeśli *poprzesz* mój pomysł, ja poprę twój.',
        'Если поддержишь мою идею, я поддержу твою.',
        'If you back my idea, I’ll back yours.',
      ],
      [
        'Teodor *popiera* segregowanie śmieci i segreguje nawet paragony.',
        'Теодор за раздельный сбор мусора и сортирует даже чеки.',
        'Teodor supports recycling and even sorts his receipts.',
      ],
    ],
    [
      ['*poprzeć* słowa czynami', 'подкрепить слова делами', 'to back up words with deeds'],
      ['*poprzeć* kandydata', 'поддержать кандидата', 'to back a candidate'],
    ],
    [
      'Popierać – быть за идею или кандидата. Помочь и подбодрить человека – wspierać.',
      'Popierać is to be in favour of; to give somebody moral or practical support is wspierać.',
    ]
  ),
  propozycja: page(
    [
      'To, co proponujesz: pomysł, na który ktoś może się zgodzić lub nie.',
      'То, что предлагают: идея, с которой можно согласиться или нет.',
      'What you put forward: an idea somebody may accept or not.',
    ],
    [
      ['ciekawa *propozycja*', 'интересное предложение', 'an interesting proposal'],
      [
        'nie mam innej *propozycji*',
        'другого предложения у меня нет',
        'I have no other suggestion',
      ],
      ['zgodzić się na *propozycję*', 'согласиться на предложение', 'to agree to a proposal'],
      ['wyjść z *propozycją*', 'выступить с предложением', 'to come forward with a proposal'],
      ['czekamy na *propozycje*', 'ждём предложений', 'we await your suggestions'],
    ],
    [
      [
        'Dostałam *propozycję* pracy w radiu w innym mieście.',
        'Мне предложили работу на радио в другом городе.',
        'I’ve been offered a radio job in another town.',
      ],
      [
        'Twoja *propozycja* brzmi dobrze, daj mi czas do jutra.',
        'Твоё предложение звучит неплохо, дай мне время до завтра.',
        'Your suggestion sounds good, give me until tomorrow.',
      ],
      [
        'Na zebraniu padło dziesięć *propozycji*, a wygrała przerwa na kawę.',
        'На собрании прозвучало десять предложений, победил перерыв на кофе.',
        'Ten proposals were made at the meeting, and the coffee break won.',
      ],
    ],
    [
      ['złożyć *propozycję*', 'сделать предложение', 'to make a proposal'],
      ['odrzucić *propozycję*', 'отклонить предложение', 'to turn a proposal down'],
    ],
    [
      '«Предложение» как идея – propozycja, а грамматическое предложение – zdanie.',
      'A suggestion is propozycja; a sentence in grammar is zdanie.',
    ]
  ),
  sugerować: page(
    [
      'Mówić coś nie wprost albo delikatnie radzić.',
      'Говорить не прямо, а намёком, или мягко советовать.',
      'To say something indirectly, or to give gentle advice.',
    ],
    [
      ['co pan *sugeruje*?', 'на что вы намекаете?', 'what are you suggesting?'],
      ['nic nie *sugeruję*', 'я ни на что не намекаю', 'I’m not implying anything'],
      ['lekarz *sugerował* dietę', 'врач советовал диету', 'the doctor suggested a diet'],
      [
        '*sugerujemy* wcześniejszy przyjazd',
        'советуем приехать пораньше',
        'we suggest arriving early',
      ],
      ['nie *sugeruj* się ceną', 'не ориентируйся на цену', 'don’t be swayed by the price'],
    ],
    [
      [
        'Nazwa *sugeruje* kuchnię włoską, a w karcie są głównie pierogi.',
        'Название намекает на итальянскую кухню, а в меню в основном вареники.',
        'The name suggests Italian food, but the menu is mostly dumplings.',
      ],
      [
        'Karolina ziewa i patrzy na zegarek, czym delikatnie *sugeruje* koniec wizyty.',
        'Каролина зевает и смотрит на часы, мягко намекая, что пора по домам.',
        'Karolina yawns and looks at her watch, gently hinting that the visit is over.',
      ],
      [
        'Wyniki *sugerują*, że warto więcej spać i mniej scrollować.',
        'Результаты говорят о том, что стоит больше спать и меньше листать ленту.',
        'The results suggest it’s worth sleeping more and scrolling less.',
      ],
    ],
    [
      ['*sugerować* rozwiązanie', 'подсказывать решение', 'to suggest a solution'],
      ['jak sama nazwa *sugeruje*', 'как подсказывает само название', 'as the name suggests'],
    ]
  ),
  wujek: page(
    [
      'Brat mamy albo taty. Dzieci mówią tak też do dorosłych znajomych.',
      'Брат мамы или папы. Дети так называют и взрослых друзей семьи.',
      'Your mum’s or dad’s brother. Children also use it for adult family friends.',
    ],
    [
      ['mój *wujek* z Gdańska', 'мой дядя из Гданьска', 'my uncle from Gdańsk'],
      ['samochód *wujka*', 'машина дяди', 'my uncle’s car'],
      ['zadzwonić do *wujka*', 'позвонить дяде', 'to phone one’s uncle'],
      ['rozmawiam z *wujkiem*', 'разговариваю с дядей', 'I’m talking to my uncle'],
      ['obaj *wujkowie*', 'оба дяди', 'both uncles'],
    ],
    [
      [
        'Na weselu *wujek* tańczył tak długo, że zdjął buty.',
        'На свадьбе дядя танцевал так долго, что разулся.',
        'My uncle danced so long at the wedding that he took his shoes off.',
      ],
      [
        'Pojedziemy do *wujka* na wieś, ma wolny pokój.',
        'Поедем к дяде в деревню, у него есть свободная комната.',
        'We’ll go to my uncle’s in the country, he has a spare room.',
      ],
      [
        'Powiedz *wujkowi*, że obiad stygnie.',
        'Скажи дяде, что обед остывает.',
        'Tell your uncle that lunch is getting cold.',
      ],
    ],
    [
      ['*wujek* dobra rada', 'советчик, которого не просили', 'a know-all full of advice'],
      ['*wujek* od strony mamy', 'дядя по маминой линии', 'an uncle on mum’s side'],
    ],
    [
      'Дядя по маме – wuj, wujek. Брат отца официально stryj, но в разговоре часто тоже wujek.',
      'A mother’s brother is wujek; a father’s is formally stryj, though many say wujek too.',
    ]
  ),
  autor: page(
    [
      'Ktoś, kto coś napisał, ułożył albo stworzył.',
      'Тот, кто что-то написал, сочинил или создал.',
      'Somebody who wrote, composed or created something.',
    ],
    [
      ['*autor* powieści', 'автор романа', 'the author of a novel'],
      ['spotkanie z *autorem*', 'встреча с автором', 'meeting the author'],
      ['podziękować *autorowi*', 'поблагодарить автора', 'to thank the author'],
      ['listy od *autorów*', 'письма от авторов', 'letters from authors'],
      ['*autorzy* podręcznika', 'авторы учебника', 'the textbook’s authors'],
    ],
    [
      [
        '*Autor* tego przepisu nie wspomniał, że potrzebne są trzy godziny.',
        'Автор рецепта не упомянул, что понадобится три часа.',
        'The author of the recipe didn’t mention that it takes three hours.',
      ],
      [
        'Po spotkaniu można poprosić *autora* o podpis.',
        'После встречи можно попросить у автора автограф.',
        'After the talk you can ask the author to sign your book.',
      ],
      [
        'W artykule *autorzy* radzą spać osiem godzin.',
        'В статье авторы советуют спать восемь часов.',
        'The authors of the article advise eight hours’ sleep.',
      ],
    ],
    [
      ['zgoda *autora*', 'согласие автора', 'the author’s permission'],
      ['*autor* pomysłu', 'автор идеи', 'the one whose idea it was'],
    ]
  ),
  internetowy: page(
    [
      'Taki, który działa w internecie albo jest z nim związany.',
      'Такой, что работает в интернете или связан с ним.',
      'Working on the internet or to do with it.',
    ],
    [
      ['sklep *internetowy*', 'интернет-магазин', 'an online shop'],
      ['strona *internetowa*', 'веб-сайт', 'a website'],
      ['przez bankowość *internetową*', 'через интернет-банк', 'through online banking'],
      [
        'korzystać z *internetowej* rejestracji',
        'пользоваться онлайн-записью',
        'to use online booking',
      ],
      [
        'znajomi z forów *internetowych*',
        'знакомые с интернет-форумов',
        'friends from online forums',
      ],
    ],
    [
      [
        'Godziny otwarcia sprawdź na stronie *internetowej* przychodni.',
        'Часы работы посмотри на сайте поликлиники.',
        'Check the opening hours on the clinic’s website.',
      ],
      [
        'Na kurs *internetowy* wystarczy słaby laptop i mocna herbata.',
        'Для онлайн-курса хватит слабого ноутбука и крепкого чая.',
        'For an online course, a weak laptop and strong tea will do.',
      ],
      [
        'Według *internetowego* poradnika kran naprawia się w pięć minut. Minęły dwie godziny.',
        'Судя по совету из интернета, кран чинится за пять минут. Прошло два часа.',
        'According to an online guide, fixing a tap takes five minutes. That was two hours ago.',
      ],
    ],
    [
      ['łącze *internetowe*', 'интернет-соединение', 'an internet connection'],
      ['zakupy *internetowe*', 'покупки в интернете', 'online shopping'],
    ]
  ),
  obecność: page(
    [
      'To, że ktoś lub coś gdzieś jest.',
      'То, что кто-то или что-то где-то есть.',
      'The fact that somebody or something is there.',
    ],
    [
      ['lista *obecności*', 'список присутствующих', 'an attendance sheet'],
      ['*obecność* obowiązkowa', 'явка обязательна', 'attendance is compulsory'],
      ['w mojej *obecności*', 'в моём присутствии', 'in my presence'],
      [
        'cieszyć się twoją *obecnością*',
        'радоваться тому, что ты рядом',
        'to be glad you’re there',
      ],
      ['sprawdzić *obecność*', 'отметить присутствующих', 'to take the register'],
    ],
    [
      [
        'Proszę podpisać listę *obecności* przed wyjściem na kawę.',
        'Распишитесь, пожалуйста, в листе присутствия до того, как пойдёте за кофе.',
        'Please sign the attendance sheet before going for coffee.',
      ],
      [
        'Twoja *obecność* na zebraniu jest mile widziana.',
        'Будем рады видеть тебя на собрании.',
        'You’d be very welcome at the meeting.',
      ],
      [
        'Badanie wykazało *obecność* cukru w pączkach, co nikogo nie zdziwiło.',
        'Анализ показал наличие сахара в пончиках, что никого не удивило.',
        'The test showed the presence of sugar in the doughnuts, which surprised nobody.',
      ],
    ],
    [
      ['w czyjejś *obecności*', 'в чьём-то присутствии', 'in somebody’s presence'],
      ['zaznaczyć swoją *obecność*', 'дать о себе знать', 'to make one’s presence felt'],
    ]
  ),
  kampania: page(
    [
      'Wiele działań przez pewien czas, żeby coś osiągnąć, np. reklamować.',
      'Ряд действий за какое-то время ради цели: например, ради рекламы.',
      'A series of actions over a period with one aim, such as advertising.',
    ],
    [
      ['*kampania* reklamowa', 'рекламная кампания', 'an advertising campaign'],
      ['hasło *kampanii*', 'слоган кампании', 'the campaign slogan'],
      ['rozpocząć *kampanię*', 'начать кампанию', 'to launch a campaign'],
      ['przed *kampanią* i po niej', 'до кампании и после неё', 'before and after the campaign'],
      ['dwie *kampanie* naraz', 'две кампании сразу', 'two campaigns at once'],
    ],
    [
      [
        '*Kampania* wyborcza kończy się przed dniem głosowania, potem jest cisza.',
        'Предвыборная кампания заканчивается перед голосованием, потом агитация запрещена.',
        'The election campaign ends before polling day, and then comes a silence period.',
      ],
      [
        'Nasza firma szykuje *kampanię* nowej herbaty i szuka pomysłów.',
        'Наша фирма готовит рекламную кампанию нового чая и ищет идеи.',
        'Our company is preparing a campaign for a new tea and is looking for ideas.',
      ],
      [
        'Po tej *kampanii* wszyscy nucą piosenkę o paście do zębów.',
        'После этой кампании все напевают песенку про зубную пасту.',
        'After that campaign everybody is humming the toothpaste song.',
      ],
    ],
    [
      ['prowadzić *kampanię*', 'вести кампанию', 'to run a campaign'],
      ['*kampania* społeczna', 'социальная кампания', 'a public awareness campaign'],
    ],
    [
      'Кампания (акция) и компания друзей – разные слова: kampania и towarzystwo, paczka.',
      'Kampania is a campaign; a group of friends is paczka or towarzystwo.',
    ]
  ),
  powiedzenie: page(
    [
      'Krótkie, znane zdanie, które ludzie często powtarzają.',
      'Короткая известная фраза, которую часто повторяют.',
      'A short well-known phrase that people often repeat.',
    ],
    [
      ['stare *powiedzenie*', 'старая поговорка', 'an old saying'],
      ['sens tego *powiedzenia*', 'смысл этой поговорки', 'the meaning of the saying'],
      [
        'to mi się kojarzy z *powiedzeniem*',
        'это напоминает мне поговорку',
        'it reminds me of a saying',
      ],
      ['jej ulubione *powiedzenia*', 'её любимые присловья', 'her favourite sayings'],
      [
        'książka o polskich *powiedzeniach*',
        'книга о польских поговорках',
        'a book of Polish sayings',
      ],
    ],
    [
      [
        'Teodor zapisuje *powiedzenia* babci w osobnym zeszycie.',
        'Теодор записывает бабушкины присловья в отдельную тетрадь.',
        'Teodor writes his gran’s sayings down in a special notebook.',
      ],
      [
        'Znasz *powiedzenie* „co dwie głowy, to nie jedna”?',
        'Знаешь поговорку «одна голова хорошо, а две лучше»?',
        'Do you know the saying “two heads are better than one”?',
      ],
      [
        'O tym *powiedzeniu* przypominam sobie zawsze po fakcie.',
        'Эту поговорку я всегда вспоминаю, когда уже поздно.',
        'I always remember that saying after the event.',
      ],
    ],
    [
      ['ludowe *powiedzenie*', 'народная поговорка', 'a folk saying'],
      ['modne *powiedzenie*', 'модное словечко', 'a catchphrase'],
    ]
  ),
  obiekt: page(
    [
      'Rzecz albo miejsce czy budynek o jakimś przeznaczeniu.',
      'Предмет или место, здание с определённым назначением.',
      'A thing, or a place or building with a purpose.',
    ],
    [
      ['*obiekt* sportowy', 'спортивный объект', 'a sports facility'],
      ['właściciel *obiektu*', 'владелец объекта', 'the owner of the facility'],
      ['być *obiektem* żartów', 'быть предметом шуток', 'to be the butt of jokes'],
      ['na terenie *obiektu*', 'на территории объекта', 'on the premises'],
      ['stare *obiekty*', 'старые сооружения', 'old structures'],
    ],
    [
      [
        'Na terenie *obiektu* nie wolno jeździć na hulajnodze.',
        'На территории объекта запрещено кататься на самокате.',
        'Scooters are not allowed on the premises.',
      ],
      [
        'Nowy kapelusz pana Rudka stał się *obiektem* rozmów całego podwórka.',
        'Новую шляпу Рудека обсуждает весь двор.',
        'Rudek’s new hat has become the talk of the whole courtyard.',
      ],
      [
        'Teleskop pozwala zobaczyć *obiekty*, których gołym okiem nie widać.',
        'Телескоп позволяет увидеть объекты, невидимые невооружённым глазом.',
        'A telescope lets you see objects invisible to the naked eye.',
      ],
    ],
    [
      ['*obiekt* westchnień', 'предмет воздыханий', 'the object of one’s affections'],
      ['*obiekt* zabytkowy', 'памятник архитектуры', 'a historic building'],
    ]
  ),
  obejmować: page(
    [
      'Otaczać kogoś rękami albo mieć coś w swoim zakresie.',
      'Обхватывать руками или включать в себя что-то.',
      'To put your arms round somebody, or to cover something.',
    ],
    [
      ['cena *obejmuje* śniadanie', 'в цену входит завтрак', 'the price includes breakfast'],
      ['*obejmij* mnie', 'обними меня', 'put your arms round me'],
      [
        'ubezpieczenie nie *obejmuje* roweru',
        'страховка не покрывает велосипед',
        'the insurance doesn’t cover the bike',
      ],
      [
        '*objął* stanowisko kierownika',
        'он занял пост руководителя',
        'he took up the post of manager',
      ],
      [
        '*obejmują* się na peronie',
        'они обнимаются на перроне',
        'they are hugging on the platform',
      ],
    ],
    [
      [
        'Gwarancja *obejmuje* silnik, ale nie ten dziwny dźwięk.',
        'Гарантия распространяется на мотор, но не на этот странный звук.',
        'The guarantee covers the motor but not that strange noise.',
      ],
      [
        'Nowa dyrektorka *obejmie* stanowisko pierwszego marca.',
        'Новый директор вступит в должность первого марта.',
        'The new director takes up her post on the first of March.',
      ],
      [
        'Karolina *objęła* mamę i obie się popłakały, choć rozstawały się na godzinę.',
        'Каролина обняла маму, и обе расплакались, хотя расставались на час.',
        'Karolina hugged her mum and they both cried, though it was only for an hour.',
      ],
    ],
    [
      ['*objąć* kogoś ramieniem', 'приобнять кого-то', 'to put an arm round somebody'],
      ['*objąć* władzę', 'прийти к власти', 'to take power'],
    ]
  ),
  docenić: page(
    [
      'Zauważyć, że coś lub ktoś jest wart więcej, niż się zdawało.',
      'Понять, насколько ценен кто-то или что-то.',
      'To realise how much something or somebody is worth.',
    ],
    [
      ['*doceniam* twoją pomoc', 'ценю твою помощь', 'I appreciate your help'],
      ['szef tego nie *doceni*', 'начальник этого не оценит', 'the boss won’t appreciate it'],
      ['*doceniła* gest', 'она оценила этот жест', 'she appreciated the gesture'],
      ['wreszcie go *docenili*', 'его наконец оценили', 'they finally recognised him'],
      ['*doceń* to', 'оцени это', 'do appreciate it'],
    ],
    [
      [
        '*Doceniam* ciszę dopiero po wizycie trójki siostrzeńców.',
        'Тишину я начинаю ценить только после визита трёх племянников.',
        'I only appreciate silence after a visit from my three nephews.',
      ],
      [
        'Po roku na nowym osiedlu *doceniliśmy* stary sklepik za rogiem.',
        'Прожив год в новом районе, мы оценили старую лавочку за углом.',
        'After a year on the new estate we came to value the old corner shop.',
      ],
      [
        'Nikt nie *docenia* drukarki, dopóki działa.',
        'Никто не ценит принтер, пока он работает.',
        'Nobody appreciates a printer while it works.',
      ],
    ],
    [
      ['*docenić* starania', 'оценить старания', 'to appreciate the effort'],
      ['nie *docenić* przeciwnika', 'недооценить соперника', 'to underrate an opponent'],
    ],
    [
      'Doceniać – признавать ценность. Ставить отметку – oceniać.',
      'Doceniać is to appreciate; to mark or judge is oceniać.',
    ]
  ),
  'przejmować się': page(
    [
      'Bardzo się czymś martwić albo za dużo o tym myśleć.',
      'Сильно из-за чего-то волноваться, много об этом думать.',
      'To worry a lot about something or take it too much to heart.',
    ],
    [
      ['nie *przejmuj się*', 'не переживай', 'don’t worry about it'],
      ['*przejmuję się* egzaminem', 'я переживаю из-за экзамена', 'I’m worried about the exam'],
      ['za bardzo *się przejmujesz*', 'ты слишком близко это принимаешь', 'you take it too hard'],
      ['nikt się tym nie *przejmował*', 'никого это не волновало', 'nobody cared'],
      [
        'nie *przejmujmy się* drobiazgami',
        'не будем переживать из-за мелочей',
        'let’s not fret over trifles',
      ],
    ],
    [
      [
        'Teodor *przejmuje się* każdą rysą na rowerze, a jeździ po krzakach.',
        'Теодор переживает из-за каждой царапины на велосипеде, а катается по кустам.',
        'Teodor frets over every scratch on his bike, yet rides through bushes.',
      ],
      [
        'Kot *przejmował się* odkurzaczem przez całe trzy sekundy.',
        'Кота пылесос волновал целых три секунды.',
        'The cat was concerned about the hoover for a whole three seconds.',
      ],
      [
        'Nie *przejmuj się*, zdążymy na następny pociąg.',
        'Не переживай, успеем на следующий поезд.',
        'Don’t worry, we’ll catch the next train.',
      ],
    ],
    [
      ['nie ma co *się przejmować*', 'незачем переживать', 'there’s no point worrying'],
      [
        '*przejmować się* opinią innych',
        'оглядываться на чужое мнение',
        'to care what others think',
      ],
    ],
    [
      '«Переживать из-за» – przejmować się с творительным: przejmuję się pracą, без z powodu.',
      'Take the instrumental directly: przejmuję się pracą, no preposition.',
    ]
  ),
  wakacje: page(
    [
      'Długa letnia przerwa w szkole albo urlop z wyjazdem.',
      'Длинные летние каникулы, а в разговоре и отпуск с поездкой.',
      'The long summer break from school, or a holiday away.',
    ],
    [
      ['jechać na *wakacje*', 'ехать на отдых', 'to go on holiday'],
      ['w czasie *wakacji*', 'во время каникул', 'during the holidays'],
      ['po *wakacjach*', 'после каникул', 'after the holidays'],
      ['przed *wakacjami*', 'перед каникулами', 'before the holidays'],
      ['myśleć o *wakacjach*', 'думать о каникулах', 'to think about the holidays'],
    ],
    [
      [
        'Na *wakacje* jedziemy nad jezioro, bo tam nie ma zasięgu.',
        'В отпуск едем на озеро: там нет связи.',
        'We’re going to a lake for the holidays because there’s no signal there.',
      ],
      [
        'Kurs zacznie się po *wakacjach*, we wrześniu.',
        'Курс начнётся после каникул, в сентябре.',
        'The course will start after the summer, in September.',
      ],
      [
        'Po takich *wakacjach* z dziećmi trzeba odpocząć w pracy.',
        'После такого отдыха с детьми приходится отдыхать на работе.',
        'After a holiday like that with the children, you need to rest at work.',
      ],
    ],
    [
      ['udanych *wakacji*!', 'хорошего отдыха!', 'have a good holiday!'],
      ['*wakacje* kredytowe', 'кредитные каникулы', 'a payment holiday on a loan'],
    ],
    [
      'Только множественное: te wakacje. Зимние школьные каникулы – ferie.',
      'It is plural only: te wakacje. The winter school break is ferie.',
    ]
  ),
  element: page(
    [
      'Jedna z części, z których coś się składa.',
      'Одна из частей, из которых что-то состоит.',
      'One of the parts something is made of.',
    ],
    [
      ['ważny *element* planu', 'важная часть плана', 'an important part of the plan'],
      ['bez tego *elementu*', 'без этой детали', 'without this part'],
      ['wszystkie *elementy*', 'все детали', 'all the parts'],
      ['puzzle z dużymi *elementami*', 'пазл с крупными деталями', 'a jigsaw with big pieces'],
      ['przyjrzeć się każdemu *elementowi*', 'рассмотреть каждую деталь', 'to examine each part'],
    ],
    [
      [
        'W zestawie jest sto *elementów* i jedna śrubka na zapas.',
        'В наборе сто деталей и один запасной винтик.',
        'The set has a hundred pieces and one spare screw.',
      ],
      [
        'Zielony szalik to ciekawy *element* stroju Bociany.',
        'Зелёный шарф – любопытная деталь наряда Бочаны.',
        'The green scarf is an interesting part of Bociana’s outfit.',
      ],
      [
        'Stały *element* zebrania to pytanie o windę.',
        'Неизменная часть собрания – вопрос о лифте.',
        'A fixed feature of the meeting is the question about the lift.',
      ],
    ],
    [
      ['*element* układanki', 'кусочек пазла', 'a jigsaw piece'],
      ['stały *element*', 'неотъемлемая часть', 'a regular feature'],
    ]
  ),
  sto: page(
    [
      'Liczba 100. Mówi się tak też o czymś bardzo licznym.',
      'Число 100. Так говорят и просто о большом количестве.',
      'The number 100. Also used loosely for “lots”.',
    ],
    [
      ['*sto* złotych', 'сто злотых', 'a hundred zlotys'],
      ['*sto* razy ci mówiłem', 'я тебе сто раз говорил', 'I’ve told you a hundred times'],
      ['na *sto* procent', 'на все сто', 'a hundred percent'],
      ['w *stu* miejscach', 'в ста местах', 'in a hundred places'],
      ['prawie *stu* uczniów', 'почти сто учеников', 'nearly a hundred pupils'],
    ],
    [
      [
        'Mam *sto* spraw na głowie i jedną godzinę.',
        'У меня сто дел и один час.',
        'I have a hundred things to do and one hour.',
      ],
      [
        'Bilet miesięczny kosztuje ponad *sto* złotych.',
        'Месячный проездной стоит больше ста злотых.',
        'A monthly ticket costs over a hundred zlotys.',
      ],
      [
        'Na festyn przyszło *stu* sąsiadów i każdy z własnym krzesłem.',
        'На праздник пришло сто соседей, и каждый со своим стулом.',
        'A hundred neighbours came to the fair, each with their own chair.',
      ],
    ],
    [
      ['*sto* lat!', 'с днём рождения, долгих лет!', 'many happy returns!'],
      ['*sto* pociech', 'много радости и смеха', 'no end of fun'],
    ],
    [
      'С мужчинами и смешанными группами – stu: stu studentów przyszło. С остальными – sto: sto kobiet.',
      'With men or mixed groups say stu: stu studentów; otherwise sto: sto kobiet.',
    ]
  ),
  nóż: page(
    [
      'Narzędzie z ostrzem do krojenia.',
      'Инструмент с лезвием, которым режут.',
      'A tool with a blade for cutting.',
    ],
    [
      ['ostry *nóż*', 'острый нож', 'a sharp knife'],
      ['ostrze *noża*', 'лезвие ножа', 'the blade of a knife'],
      ['kroić *nożem*', 'резать ножом', 'to cut with a knife'],
      ['trzy *noże* w szufladzie', 'три ножа в ящике', 'three knives in the drawer'],
      ['zestaw *noży*', 'набор ножей', 'a set of knives'],
    ],
    [
      [
        'Uważaj, ten *nóż* jest świeżo naostrzony.',
        'Осторожно, этот нож только что наточен.',
        'Careful, that knife has just been sharpened.',
      ],
      [
        'Masło prosto z lodówki nie poddaje się żadnemu *nożowi*.',
        'Масло прямо из холодильника не сдаётся ни одному ножу.',
        'Butter straight from the fridge yields to no knife.',
      ],
      [
        'Teodor ostrzy *noże* co niedzielę i pyta, czy ktoś ma coś do pokrojenia.',
        'Теодор точит ножи каждое воскресенье и спрашивает, не нужно ли что-нибудь порезать.',
        'Teodor sharpens the knives every Sunday and asks if anyone needs anything chopped.',
      ],
    ],
    [
      ['*nóż* kuchenny', 'кухонный нож', 'a kitchen knife'],
      ['mieć *nóż* na gardle', 'быть в безвыходном положении', 'to have one’s back to the wall'],
    ]
  ),
  morderca: page(
    ['Ktoś, kto zabił człowieka.', 'Тот, кто убил человека.', 'Somebody who has killed a person.'],
    [
      ['szukać *mordercy*', 'искать убийцу', 'to look for the murderer'],
      ['złapać *mordercę*', 'поймать убийцу', 'to catch the murderer'],
      ['okazał się *mordercą*', 'он оказался убийцей', 'he turned out to be the murderer'],
      ['dowód przeciwko *mordercy*', 'улика против убийцы', 'evidence against the murderer'],
      ['film o *mordercach*', 'фильм об убийцах', 'a film about murderers'],
      ['dwaj *mordercy*', 'двое убийц', 'two murderers'],
    ],
    [
      [
        'Detektyw od początku filmu wie, kto jest *mordercą*.',
        'Сыщик с самого начала фильма знает, кто убийца.',
        'The detective knows from the start of the film who the murderer is.',
      ],
      [
        'Sąd skazał *mordercę* na wiele lat więzienia.',
        'Суд приговорил убийцу к многим годам тюрьмы.',
        'The court sentenced the murderer to many years in prison.',
      ],
      [
        'W tej powieści o *mordercy* prawie nic nie wiadomo do samego końca.',
        'В этом романе об убийце почти ничего не известно до самого конца.',
        'In this novel almost nothing is known about the murderer until the very end.',
      ],
    ],
    [
      ['seryjny *morderca*', 'серийный убийца', 'a serial killer'],
      ['wytropić *mordercę*', 'выследить убийцу', 'to track down the murderer'],
    ],
    [
      'Мужской род, а склоняется как женский: ten morderca, widzę mordercę.',
      'It is masculine but declines like a feminine noun: ten morderca, widzę mordercę.',
    ]
  ),
  herbata: page(
    [
      'Gorący napój z liści, pije się go z cytryną, mlekiem albo bez niczego.',
      'Горячий напиток из листьев, пьют с лимоном, молоком или без ничего.',
      'A hot drink made from leaves, taken with lemon, milk or nothing.',
    ],
    [
      ['gorąca *herbata*', 'горячий чай', 'hot tea'],
      ['kubek *herbaty*', 'кружка чая', 'a mug of tea'],
      ['nalać *herbatę*', 'налить чай', 'to pour the tea'],
      ['ciasto do *herbaty*', 'пирог к чаю', 'cake with tea'],
      ['porozmawiać przy *herbacie*', 'поговорить за чаем', 'to chat over tea'],
    ],
    [
      [
        'Napijesz się *herbaty* czy wolisz kawę?',
        'Чаю выпьешь или лучше кофе?',
        'Would you like some tea, or do you prefer coffee?',
      ],
      [
        'W niektórych pociągach można zamówić *herbatę* prosto do przedziału.',
        'В некоторых поездах чай можно заказать прямо в купе.',
        'On some trains you can order tea straight to your compartment.',
      ],
      [
        'Szarlotka mówi, że każdy kłopot maleje po drugiej *herbacie*.',
        'Шарлотка говорит, что после второй чашки чая любая беда уменьшается.',
        'Szarlotka says any trouble shrinks after the second cup of tea.',
      ],
    ],
    [
      ['parzyć *herbatę*', 'заваривать чай', 'to brew tea'],
      ['czarna *herbata*', 'чёрный чай', 'black tea'],
    ],
    [
      '«Чайку» – herbatka, а «выпить чаю» – napić się herbaty, родительный.',
      'To have some tea is napić się herbaty, with the genitive.',
    ]
  ),
  kula: page(
    [
      'Coś okrągłego ze wszystkich stron. Też pocisk, a kule to także podpory do chodzenia.',
      'Круглое тело, шар. А ещё пуля, а во множественном числе и костыли.',
      'Something perfectly round. Also a bullet, and in the plural crutches.',
    ],
    [
      ['szklana *kula*', 'стеклянный шар', 'a glass ball'],
      ['w kształcie *kuli*', 'в форме шара', 'ball-shaped'],
      ['pchnięcie *kulą*', 'толкание ядра', 'the shot put'],
      ['chodzić o *kulach*', 'ходить на костылях', 'to walk on crutches'],
      ['ulepić dwie *kule*', 'слепить два шара', 'to make two balls'],
    ],
    [
      [
        'Ziemia ma kształt *kuli*, choć z balkonu tego nie widać.',
        'Земля имеет форму шара, хотя с балкона этого не заметно.',
        'The Earth is a sphere, though you can’t tell from the balcony.',
      ],
      [
        'Po skręceniu kostki przez tydzień chodziłam o *kulach*.',
        'Я подвернула ногу и неделю ходила на костылях.',
        'After spraining my ankle I was on crutches for a week.',
      ],
      [
        'Wróżka patrzy w szklaną *kulę* i widzi głównie odcisk palca.',
        'Гадалка смотрит в хрустальный шар и видит в основном отпечаток пальца.',
        'The fortune teller looks into the crystal ball and sees mostly a fingerprint.',
      ],
    ],
    [
      ['*kula* śniegowa', 'снежный ком', 'a big snowball'],
      ['jak *kulą* w płot', 'пальцем в небо', 'wide of the mark'],
    ],
    [
      '«Ходить на костылях» – chodzić o kulach: предлог o, а не na.',
      '“On crutches” is o kulach, with the preposition o: chodzę o kulach.',
    ]
  ),
  stały: page(
    [
      'Taki, który się nie zmienia albo jest ciągle obecny.',
      'Такой, что не меняется или есть всё время.',
      'Not changing, or always there.',
    ],
    [
      ['*stały* klient', 'постоянный клиент', 'a regular customer'],
      ['*stała* praca', 'постоянная работа', 'a permanent job'],
      ['*stałe* opłaty', 'постоянные платежи', 'fixed charges'],
      ['wyjechać na *stałe*', 'уехать насовсем', 'to move away for good'],
      ['o *stałej* porze', 'в одно и то же время', 'at a set time'],
    ],
    [
      [
        'Mam *stałą* umowę, więc bank wreszcie się uśmiechnął.',
        'У меня бессрочный договор, так что банк наконец заулыбался.',
        'I’ve got a permanent contract, so the bank has finally smiled.',
      ],
      [
        'Dla *stałych* klientów kawa z mlekiem roślinnym kosztuje tyle samo co zwykła.',
        'Для постоянных клиентов кофе на растительном молоке стоит столько же, сколько обычный.',
        'For regulars, coffee with plant milk costs no extra.',
      ],
      [
        'Karolina ma audycję o *stałej* porze, w poniedziałki o ósmej.',
        'Передача Каролины выходит всегда в одно время, по понедельникам в восемь.',
        'Karolina’s programme is on at a set time, Mondays at eight.',
      ],
    ],
    [
      ['*stały* pobyt', 'постоянное проживание', 'permanent residence'],
      ['*stała* opłata', 'фиксированная плата', 'a fixed fee'],
    ]
  ),
  wypuścić: page(
    [
      'Pozwolić komuś wyjść albo przestać coś trzymać.',
      'Дать кому-то выйти или перестать что-то держать.',
      'To let somebody out or stop holding something.',
    ],
    [
      ['*wypuścić* z rąk', 'выпустить из рук', 'to drop, to let slip'],
      [
        'nie *wypuszczę* cię bez obiadu',
        'не отпущу тебя без обеда',
        'you’re not leaving without lunch',
      ],
      [
        'firma *wypuściła* nowy model',
        'фирма выпустила новую модель',
        'the company released a new model',
      ],
      ['*wypuśćcie* mnie!', 'выпустите меня!', 'let me out!'],
      [
        '*wypuszczać* psa do ogrodu',
        'выпускать собаку в сад',
        'to let the dog out into the garden',
      ],
    ],
    [
      [
        'Babcia nikogo nie *wypuszcza* z domu bez słoika ogórków.',
        'Бабушка никого не отпускает без банки огурцов.',
        'Gran lets nobody leave without a jar of pickles.',
      ],
      [
        'Czajnik *wypuścił* kłąb pary i wszystkie okna zaparowały.',
        'Чайник выпустил клуб пара, и все окна запотели.',
        'The kettle let out a cloud of steam and all the windows fogged up.',
      ],
      [
        'Drzewa *wypuszczają* już pierwsze liście.',
        'Деревья уже выпускают первые листья.',
        'The trees are putting out their first leaves.',
      ],
    ],
    [
      ['*wypuścić* powietrze', 'выпустить воздух', 'to let the air out'],
      ['*wypuścić* na wolność', 'выпустить на волю', 'to set free'],
    ]
  ),
  letni: page(
    [
      'Z lata albo na lato. O wodzie: ledwo ciepła.',
      'Связанный с летом или для лета. О воде и напитках – чуть тёплый.',
      'To do with summer. Of water or drinks: barely warm.',
    ],
    [
      ['*letnie* wakacje', 'летние каникулы', 'the summer holidays'],
      ['*letni* wieczór', 'летний вечер', 'a summer evening'],
      ['w *letniej* wodzie', 'в тёплой воде', 'in lukewarm water'],
      ['przed *letnim* sezonem', 'перед летним сезоном', 'before the summer season'],
      ['czas *letni*', 'летнее время', 'summer time'],
    ],
    [
      [
        'Drożdże rozpuść w *letnim* mleku, nie w gorącym.',
        'Разведи дрожжи в тёплом молоке, не в горячем.',
        'Dissolve the yeast in lukewarm milk, not hot.',
      ],
      [
        'W *letnie* wieczory całe podwórko siedzi na ławkach.',
        'Летними вечерами весь двор сидит на лавочках.',
        'On summer evenings the whole courtyard sits on the benches.',
      ],
      [
        'Zupa była *letnia*, ale kelner zapewniał, że to nowy styl.',
        'Суп был еле тёплый, но официант уверял, что это новый стиль.',
        'The soup was barely warm, but the waiter insisted it was a new style.',
      ],
    ],
    [
      ['*letnia* przerwa', 'летний перерыв', 'the summer break'],
      ['*letnie* opony', 'летние шины', 'summer tyres'],
    ],
    [
      'Letnia woda – не «летняя», а чуть тёплая.',
      'Letnia woda is lukewarm water, not “summer water”.',
    ]
  ),
  szkolny: page(
    ['Związany ze szkołą.', 'Связанный со школой.', 'To do with school.'],
    [
      ['rok *szkolny*', 'учебный год', 'the school year'],
      ['stołówka *szkolna*', 'школьная столовая', 'the school canteen'],
      ['w *szkolnym* sklepiku', 'в школьном буфете', 'in the school tuck shop'],
      ['przed *szkolną* bramą', 'у школьных ворот', 'at the school gates'],
      ['koledzy ze *szkolnych* lat', 'друзья школьных лет', 'friends from school days'],
    ],
    [
      [
        'Rok *szkolny* zaczyna się we wrześniu i kończy w czerwcu.',
        'Учебный год начинается в сентябре и заканчивается в июне.',
        'The school year starts in September and ends in June.',
      ],
      [
        'Na wycieczkę *szkolną* trzeba zebrać zgody rodziców.',
        'Для школьной экскурсии нужно собрать согласия родителей.',
        'You need to collect parents’ consent for the school trip.',
      ],
      [
        'Profesor wciąż nosi *szkolną* linijkę w kieszeni marynarki.',
        'Профессор до сих пор носит школьную линейку в кармане пиджака.',
        'The professor still carries his school ruler in his jacket pocket.',
      ],
    ],
    [
      ['kolega *szkolny*', 'школьный товарищ', 'a school friend'],
      ['przybory *szkolne*', 'школьные принадлежности', 'school supplies'],
    ]
  ),
  media: page(
    [
      'Gazety, radio, telewizja i portale. Także prąd, woda i gaz w mieszkaniu.',
      'Газеты, радио, телевидение и сайты. А ещё свет, вода и газ в квартире.',
      'The press, radio, TV and news sites. Also electricity, water and gas in a flat.',
    ],
    [
      ['*media* społecznościowe', 'социальные сети', 'social media'],
      ['opłaty za *media*', 'плата за коммунальные услуги', 'utility charges'],
      ['rzecznik dla *mediów*', 'пресс-секретарь', 'a media spokesperson'],
      ['udzielić wywiadu *mediom*', 'дать интервью СМИ', 'to give the media an interview'],
      ['pisały o tym *media*', 'об этом писали СМИ', 'the media reported it'],
      ['mówić o tym w *mediach*', 'говорить об этом в СМИ', 'to talk about it in the media'],
    ],
    [
      [
        'Ile płacicie za *media* w tym mieszkaniu?',
        'Сколько вы платите за коммуналку в этой квартире?',
        'How much are the bills in this flat?',
      ],
      [
        'Karolina pracuje w *mediach*, czyli głównie przy ekspresie do kawy.',
        'Каролина работает в СМИ, то есть в основном у кофемашины.',
        'Karolina works in the media, which mostly means by the coffee machine.',
      ],
      [
        'Ograniczam *media* społecznościowe do godziny dziennie, przynajmniej w planach.',
        'Ограничиваю соцсети часом в день, по крайней мере в планах.',
        'I limit social media to an hour a day, at least in theory.',
      ],
    ],
    [
      ['*media* elektroniczne', 'электронные СМИ', 'the electronic media'],
      ['czynsz plus *media*', 'аренда плюс коммуналка', 'rent plus bills'],
    ],
    [
      'В объявлении о квартире media – это коммунальные услуги, а не журналисты.',
      'In a flat advert media means utility bills, not journalists.',
    ]
  ),
  zero: page(
    [
      'Liczba oznaczająca nic. O temperaturze: granica mrozu.',
      'Число, означающее «ничего». На термометре – граница мороза.',
      'The number meaning nothing. On a thermometer, freezing point.',
    ],
    [
      ['poniżej *zera*', 'ниже нуля', 'below zero'],
      ['zacząć od *zera*', 'начать с нуля', 'to start from scratch'],
      ['równać się *zeru*', 'равняться нулю', 'to equal zero'],
      ['liczba z trzema *zerami*', 'число с тремя нулями', 'a number with three noughts'],
      ['*zero* stresu', 'никакого стресса', 'no stress at all'],
    ],
    [
      [
        'W nocy temperatura spadnie poniżej *zera*.',
        'Ночью температура опустится ниже нуля.',
        'The temperature will drop below zero tonight.',
      ],
      [
        'Po przeprowadzce zaczynaliśmy od *zera*, czyli od czajnika.',
        'После переезда мы начинали с нуля, то есть с чайника.',
        'After the move we started from scratch, meaning with a kettle.',
      ],
      [
        'Dopisałem jedno *zero* za dużo i przelałem sto złotych zamiast dziesięciu.',
        'Я приписал лишний ноль и перевёл сто злотых вместо десяти.',
        'I added one nought too many and sent a hundred zlotys instead of ten.',
      ],
    ],
    [
      ['*zero* pojęcia', 'ни малейшего понятия', 'not a clue'],
      ['wygrać dwa do *zera*', 'выиграть со счётом два – ноль', 'to win two nil'],
    ]
  ),
  ranny: page(
    [
      'Ktoś, kto został zraniony, albo coś, co dzieje się rano.',
      'Тот, кто получил рану, или то, что бывает утром.',
      'Somebody who has been hurt, or something that happens in the morning.',
    ],
    [
      ['*ranny* ptaszek', 'ранняя пташка', 'an early bird'],
      ['w *rannych* godzinach', 'в утренние часы', 'in the morning hours'],
      ['*ranna* zmiana', 'утренняя смена', 'the morning shift'],
      ['pomóc *rannemu*', 'помочь раненому', 'to help an injured person'],
      ['karetka z *rannymi*', 'скорая с ранеными', 'an ambulance with the injured'],
    ],
    [
      [
        'Ratownicy zabrali *rannego* do szpitala.',
        'Медики увезли раненого в больницу.',
        'The paramedics took the injured man to hospital.',
      ],
      [
        'Od poniedziałku mam *ranną* zmianę, więc budzik dzwoni o piątej.',
        'С понедельника я в утреннюю смену, так что будильник звонит в пять.',
        'From Monday I’m on the morning shift, so the alarm goes off at five.',
      ],
      [
        'W *rannych* godzinach autobusy jeżdżą częściej.',
        'Утром автобусы ходят чаще.',
        'Buses run more often in the morning hours.',
      ],
    ],
    [
      ['ciężko *ranny*', 'тяжело раненный', 'seriously injured'],
      ['*ranna* rosa', 'утренняя роса', 'morning dew'],
    ],
    [
      '«Ранний» – wczesny. Ranny – это «раненый» или «утренний»: ranne godziny.',
      '“Early” is usually wczesny; ranny means wounded or of the morning.',
    ]
  ),
  naukowy: page(
    [
      'Związany z nauką i badaniami.',
      'Связанный с наукой и исследованиями.',
      'To do with science and research.',
    ],
    [
      ['artykuł *naukowy*', 'научная статья', 'a scholarly article'],
      ['praca *naukowa*', 'научная работа', 'research work'],
      ['na konferencji *naukowej*', 'на научной конференции', 'at an academic conference'],
      ['tytuł *naukowy*', 'учёное звание', 'an academic title'],
      ['z *naukowym* zacięciem', 'с научной жилкой', 'with a scholarly streak'],
    ],
    [
      [
        'Profesor prowadzi badania *naukowe* nad tym, gdzie znikają długopisy.',
        'Профессор ведёт научное исследование о том, куда исчезают ручки.',
        'The professor is doing scientific research into where pens disappear to.',
      ],
      [
        'Ta teoria nie ma żadnych *naukowych* dowodów.',
        'У этой теории нет никаких научных доказательств.',
        'There is no scientific evidence for that theory.',
      ],
      [
        'W bibliotece uczelni można czytać czasopisma *naukowe* za darmo.',
        'В университетской библиотеке научные журналы можно читать бесплатно.',
        'At the university library you can read academic journals for free.',
      ],
    ],
    [
      ['dorobek *naukowy*', 'научные труды', 'academic achievements'],
      ['koło *naukowe*', 'студенческий научный кружок', 'a student research club'],
    ]
  ),
  masa: page(
    [
      'Coś gęstego, ciężar rzeczy albo po prostu bardzo dużo.',
      'Густая смесь, вес тела или просто очень много.',
      'A thick mixture, the weight of a thing, or just a great deal.',
    ],
    [
      ['*masa* ludzi', 'масса народу', 'loads of people'],
      ['*masa* na sernik', 'начинка для чизкейка', 'cheesecake filling'],
      ['jednostka *masy*', 'единица массы', 'a unit of mass'],
      ['wymieszać z *masą*', 'смешать с массой', 'to mix into the mixture'],
      ['budować *masę*', 'набирать мышечную массу', 'to build muscle mass'],
    ],
    [
      [
        'Mamy *masę* czasu, pociąg odjeżdża dopiero za godzinę.',
        'У нас уйма времени, поезд только через час.',
        'We’ve got loads of time, the train isn’t for another hour.',
      ],
      [
        'Do *masy* makowej dodaj miód i rodzynki.',
        'В маковую начинку добавь мёд и изюм.',
        'Add honey and raisins to the poppy seed filling.',
      ],
      [
        'Dzejson buduje *masę* od rana, na razie owsianką.',
        'Джейсон с утра набирает массу, пока овсянкой.',
        'Dzejson has been building muscle since morning, so far with porridge.',
      ],
    ],
    [
      ['*masa* roboty', 'куча работы', 'a heap of work'],
      ['*masa* krytyczna', 'критическая масса', 'critical mass'],
    ]
  ),
  tańczyć: page(
    ['Poruszać się w rytm muzyki.', 'Двигаться под музыку.', 'To move in time to music.'],
    [
      ['*tańczę* tango', 'танцую танго', 'I dance the tango'],
      ['świetnie *tańczysz*', 'ты здорово танцуешь', 'you’re a great dancer'],
      ['*tańczyli* do rana', 'они танцевали до утра', 'they danced till morning'],
      ['*tańcz* ze mną', 'танцуй со мной', 'dance with me'],
      [
        'liście *tańczą* na wietrze',
        'листья кружатся на ветру',
        'the leaves are dancing in the wind',
      ],
    ],
    [
      [
        'Nie umiem *tańczyć*, ale na weselach bardzo się staram.',
        'Танцевать я не умею, но на свадьбах очень стараюсь.',
        'I can’t dance, but at weddings I try very hard.',
      ],
      [
        'Bociana *tańczyła* sama w kuchni i śpiewała do chochli.',
        'Бочана танцевала одна на кухне и пела в половник.',
        'Bociana was dancing alone in the kitchen, singing into a ladle.',
      ],
      [
        'We wtorki *tańczymy* salsę w domu kultury.',
        'По вторникам мы танцуем сальсу в доме культуры.',
        'On Tuesdays we dance salsa at the community centre.',
      ],
    ],
    [
      ['*tańczyć* w parze', 'танцевать в паре', 'to dance with a partner'],
      ['*tańczyć* przy muzyce', 'танцевать под музыку', 'to dance to music'],
    ],
    [
      'У танцев мужского рода в винительном окончание -a: tańczę walca, poloneza. Но: tańczę tango, salsę.',
      'Masculine dances take -a in the accusative: tańczę walca, poloneza. But: tańczę tango, salsę.',
    ]
  ),
};
