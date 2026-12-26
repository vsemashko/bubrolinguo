import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  kolor: page(
    [
      'To, dzięki czemu trawa jest zielona, a niebo niebieskie.',
      'То, чем красная вещь отличается от синей.',
      'What makes a red thing different from a blue one.',
    ],
    [
      [
        'jakiego *koloru* jest twój rower?',
        'какого цвета у тебя велосипед?',
        'what colour is your bike?',
      ],
      ['w tym *kolorze* ci do twarzy', 'этот цвет тебе к лицу', 'that colour suits you'],
      ['jasne i ciemne *kolory*', 'светлые и тёмные цвета', 'light and dark colours'],
      ['skarpetki w różnych *kolorach*', 'носки разных цветов', 'socks in different colours'],
      ['za dużo tu *kolorów*', 'здесь слишком много цветов', 'there are too many colours here'],
    ],
    [
      [
        'Czy ta bluza jest też w innym *kolorze*?',
        'Эта толстовка есть в другом цвете?',
        'Does this sweatshirt come in another colour?',
      ],
      [
        'Malarz pokazał nam dwadzieścia odcieni jednego *koloru* i kazał wybierać.',
        'Маляр показал нам двадцать оттенков одного цвета и велел выбирать.',
        'The painter showed us twenty shades of one colour and told us to choose.',
      ],
      [
        'Dzejson zmienia *kolor* włosów częściej niż pościel.',
        'Джейсон меняет цвет волос чаще, чем постельное бельё.',
        'Dzejson changes his hair colour more often than his bed sheets.',
      ],
    ],
    [
      ['*kolor* oczu', 'цвет глаз', 'eye colour'],
      ['*kolory* tęczy', 'цвета радуги', 'the colours of the rainbow'],
    ],
    [
      '«Цвет» – это kolor, а kwiat – «цветок»: kolor róży и czerwony kwiat.',
      'A colour is kolor; kwiat is a flower, although it looks like the Russian word for colour.',
    ]
  ),
  kiedykolwiek: page(
    [
      'W jakimkolwiek czasie, choćby raz. Często w pytaniach i porównaniach.',
      'Хоть раз за всё время. Часто в вопросах и сравнениях.',
      'At any time at all, even once. Common in questions and comparisons.',
    ],
    [
      ['czy *kiedykolwiek* tam byłeś?', 'ты когда-нибудь там бывал?', 'have you ever been there?'],
      ['lepiej niż *kiedykolwiek*', 'лучше, чем когда-либо', 'better than ever'],
      [
        'jeśli *kiedykolwiek* będziesz w Gdańsku',
        'если когда-нибудь окажешься в Гданьске',
        'if you’re ever in Gdańsk',
      ],
      [
        'najdłuższa kolejka, jaką *kiedykolwiek* widziałam',
        'самая длинная очередь, какую я только видела',
        'the longest queue I have ever seen',
      ],
    ],
    [
      [
        'Czy *kiedykolwiek* czytałeś instrukcję do końca?',
        'Ты хоть раз дочитывал инструкцию до конца?',
        'Have you ever read an instruction manual to the end?',
      ],
      [
        'Pan Rudek śpi dziś spokojniej niż *kiedykolwiek*, bo chór wyjechał na tydzień.',
        'Рудек сегодня спит спокойнее, чем когда-либо: хор уехал на неделю.',
        'Rudek is sleeping more peacefully than ever because the choir is away for a week.',
      ],
      [
        'Jeśli *kiedykolwiek* będziesz potrzebować pomocy, po prostu zadzwoń.',
        'Если когда-нибудь понадобится помощь, просто позвони.',
        'If you ever need help, just ring me.',
      ],
    ],
    [
      ['bardziej niż *kiedykolwiek*', 'как никогда', 'more than ever'],
      ['czy *kiedykolwiek*', 'хоть когда-нибудь', 'ever at all'],
    ],
    [
      '«Когда-нибудь в будущем» – обычно kiedyś: kiedyś cię odwiedzę, а не kiedykolwiek.',
      'For “some day” say kiedyś: kiedyś cię odwiedzę. Kiedykolwiek is “ever” or “at any time”.',
    ]
  ),
  stanowić: page(
    [
      'Być czymś albo być częścią całości. Słowo trochę urzędowe.',
      'Быть чем-то или составлять часть целого. Слово скорее книжное.',
      'To be something, or to make up part of a whole. A rather formal word.',
    ],
    [
      ['to *stanowi* problem', 'это представляет проблему', 'this is a problem'],
      [
        'turyści *stanowią* większość gości',
        'туристы составляют большинство гостей',
        'tourists make up most of the guests',
      ],
      [
        'studenci *stanowili* połowę widowni',
        'студенты составляли половину зала',
        'students made up half of the audience',
      ],
      [
        'umowa i załącznik *stanowią* całość',
        'договор и приложение составляют одно целое',
        'the contract and the annex form a single whole',
      ],
      [
        'nie powinno to *stanowić* przeszkody',
        'это не должно быть помехой',
        'that shouldn’t be an obstacle',
      ],
    ],
    [
      [
        'Odległość nie *stanowi* problemu, pracuję zdalnie.',
        'Расстояние не проблема, я работаю удалённо.',
        'Distance isn’t a problem, I work remotely.',
      ],
      [
        'Oblodzone schody *stanowią* zagrożenie, proszę je posypać piaskiem.',
        'Обледенелая лестница опасна, посыпьте её, пожалуйста, песком.',
        'Icy steps are a hazard, please put some sand on them.',
      ],
      [
        'Kable Teodora *stanowią* osobną kolekcję, ułożoną według długości.',
        'Провода Теодора составляют отдельную коллекцию, разложенную по длине.',
        'Teodor’s cables form a collection of their own, sorted by length.',
      ],
    ],
    [
      ['*stanowić* zagrożenie', 'представлять угрозу', 'to pose a threat'],
      ['*stanowić* wyjątek', 'являться исключением', 'to be an exception'],
    ]
  ),
  pacjent: page(
    [
      'Osoba, która przychodzi do lekarza albo leży w szpitalu.',
      'Человек, который пришёл к врачу или лежит в больнице.',
      'Somebody who has come to see a doctor or is in hospital.',
    ],
    [
      ['nowy *pacjent*', 'новый пациент', 'a new patient'],
      [
        'proszę zawołać następnego *pacjenta*',
        'позовите следующего пациента',
        'please call the next patient',
      ],
      [
        'lekarka tłumaczy coś *pacjentowi*',
        'врач что-то объясняет пациенту',
        'the doctor is explaining something to the patient',
      ],
      [
        '*pacjenci* czekają na korytarzu',
        'пациенты ждут в коридоре',
        'the patients are waiting in the corridor',
      ],
      ['informacja dla *pacjentów*', 'информация для пациентов', 'information for patients'],
    ],
    [
      [
        'Jestem tu nowym *pacjentem*, gdzie mam się zarejestrować?',
        'Я у вас впервые, где мне записаться?',
        'I’m a new patient here, where do I register?',
      ],
      [
        '*Pacjent* z numerem pięć poszedł po kawę i stracił kolejkę.',
        'Пациент с пятым номером пошёл за кофе и пропустил очередь.',
        'Patient number five went for a coffee and lost his turn.',
      ],
      [
        'Recepty *pacjentów* są zapisane w systemie, papier nie jest potrzebny.',
        'Рецепты пациентов хранятся в системе, бумага не нужна.',
        'Patients’ prescriptions are stored in the system, no paper is needed.',
      ],
    ],
    [
      ['prawa *pacjenta*', 'права пациента', 'patient’s rights'],
      ['przyjmować *pacjentów*', 'принимать пациентов', 'to see patients'],
    ],
    [
      'Женщина – pacjentka. Во множественном числе: ci pacjenci, два пациента – dwóch pacjentów.',
      'A woman is a pacjentka. Note the plural: ci pacjenci, and two of them: dwóch pacjentów.',
    ]
  ),
  zielony: page(
    [
      'Taki jak trawa albo liście wiosną.',
      'Такого цвета, как трава или листья весной.',
      'The colour of grass or of leaves in spring.',
    ],
    [
      ['*zielona* herbata', 'зелёный чай', 'green tea'],
      ['szukam *zielonej* kurtki', 'я ищу зелёную куртку', 'I’m looking for a green jacket'],
      ['kup *zielone* jabłka', 'купи зелёные яблоки', 'buy some green apples'],
      ['w *zielonym* swetrze', 'в зелёном свитере', 'in a green jumper'],
      ['nie mam *zielonego* pojęcia', 'понятия не имею', 'I haven’t got a clue'],
    ],
    [
      [
        'Te banany są jeszcze *zielone*, kup inne.',
        'Эти бананы ещё зелёные, купи другие.',
        'These bananas are still green, buy some others.',
      ],
      [
        'Po tygodniu deszczu trawnik zrobił się *zielony* jak z reklamy.',
        'После недели дождей газон стал зелёным, как в рекламе.',
        'After a week of rain the lawn turned as green as in an advert.',
      ],
      [
        'Profesor nie ma *zielonego* pojęcia, gdzie zaparkował, więc wraca tramwajem.',
        'Профессор понятия не имеет, где припарковался, поэтому едет домой на трамвае.',
        'The professor has no idea where he parked, so he’s going home by tram.',
      ],
    ],
    [
      ['*zielone* światło', 'зелёный свет, разрешение', 'the green light'],
      [
        '*zielona* szkoła',
        'выездные занятия на природе',
        'a school trip with lessons in the countryside',
      ],
    ],
    [
      '«Понятия не имею» – nie mam zielonego pojęcia, буквально «зелёного понятия».',
      'Nie mam zielonego pojęcia, literally “no green idea”, means “I haven’t got a clue”.',
    ]
  ),
  zamiar: page(
    [
      'To, co chcesz i planujesz zrobić.',
      'То, что ты хочешь и собираешься сделать.',
      'What you want and plan to do.',
    ],
    [
      ['mam *zamiar* to skończyć', 'я собираюсь это закончить', 'I intend to finish it'],
      ['nie mam *zamiaru* czekać', 'я не намерен ждать', 'I’m not going to wait'],
      ['z *zamiarem* powrotu', 'с намерением вернуться', 'meaning to come back'],
      ['miał dobre *zamiary*', 'у него были добрые намерения', 'he meant well'],
      ['nie znam jego *zamiarów*', 'я не знаю его намерений', 'I don’t know what he intends'],
    ],
    [
      [
        'Nie mam *zamiaru* płacić dwa razy za to samo.',
        'Я не собираюсь платить дважды за одно и то же.',
        'I have no intention of paying twice for the same thing.',
      ],
      [
        'Szarlotka miała *zamiar* upiec jedno ciasto, a wyszły cztery.',
        'Шарлотка собиралась испечь один пирог, а получилось четыре.',
        'Szarlotka meant to bake one cake and ended up with four.',
      ],
      [
        'Jeśli masz *zamiar* wziąć urlop w lipcu, powiedz o tym już teraz.',
        'Если собираешься взять отпуск в июле, скажи об этом уже сейчас.',
        'If you’re going to take time off in July, say so now.',
      ],
    ],
    [
      ['dobre *zamiary*', 'добрые намерения', 'good intentions'],
      ['nosić się z *zamiarem*', 'подумывать о чём-то', 'to be thinking of doing something'],
    ],
    [
      '«Я собираюсь это сделать» – mam zamiar to zrobić. А zbieram się значит «мне пора идти». После отрицания родительный: nie mam zamiaru.',
      '“I’m going to do it” is mam zamiar to zrobić, while zbieram się means “I’m off”. After nie mam it becomes zamiaru.',
    ]
  ),
  szacunek: page(
    [
      'Kiedy kogoś cenisz i traktujesz poważnie.',
      'Когда человека ценят и относятся к нему серьёзно.',
      'When you think highly of somebody and treat them accordingly.',
    ],
    [
      ['z całym *szacunkiem*', 'при всём уважении', 'with all due respect'],
      ['brak *szacunku*', 'неуважение', 'a lack of respect'],
      ['zasłużyć na *szacunek*', 'заслужить уважение', 'to earn respect'],
      ['odnosić się z *szacunkiem*', 'относиться уважительно', 'to treat with respect'],
      ['według moich *szacunków*', 'по моим подсчётам', 'by my estimate'],
    ],
    [
      [
        'Do starszych sąsiadów trzeba się odnosić z *szacunkiem*.',
        'К пожилым соседям нужно относиться с уважением.',
        'Older neighbours should be treated with respect.',
      ],
      [
        'Teodor cieszy się w bloku *szacunkiem*, bo jako jedyny rozumie domofon.',
        'Теодора в доме уважают: он один разбирается в домофоне.',
        'Teodor is respected in the building because only he understands the intercom.',
      ],
      [
        'Z całym *szacunkiem*, ale to jest moje krzesło.',
        'При всём уважении, это мой стул.',
        'With all due respect, that is my chair.',
      ],
    ],
    [
      ['*szacunek* dla pracy', 'уважение к труду', 'respect for work'],
      ['mieć *szacunek* do kogoś', 'уважать кого-то', 'to respect somebody'],
    ],
    [
      'Уважение к кому-то – szacunek dla или do и родительный. А szacunki во множественном – это «подсчёты, оценки».',
      'Respect for somebody is szacunek dla or do plus genitive. In the plural, szacunki are estimates.',
    ]
  ),
  martwy: page(
    [
      'Taki, który już nie żyje albo przestał działać.',
      'Тот, что уже не живёт или перестал работать.',
      'No longer alive, or no longer working.',
    ],
    [
      ['*martwy* sezon', 'мёртвый сезон', 'the off season'],
      ['*martwa* natura', 'натюрморт', 'a still life'],
      ['utknąć w *martwym* punkcie', 'зайти в тупик', 'to reach a deadlock'],
      ['*martwe* drzewo', 'мёртвое дерево', 'a dead tree'],
      ['w *martwej* ciszy', 'в мёртвой тишине', 'in dead silence'],
    ],
    [
      [
        'W listopadzie nad morzem jest *martwy* sezon i łatwo o tani pokój.',
        'В ноябре на море мёртвый сезон, и дешёвую комнату найти легко.',
        'November is the off season at the seaside and it’s easy to get a cheap room.',
      ],
      [
        'Na wystawie najbardziej podobała mi się *martwa* natura z jabłkami.',
        'На выставке мне больше всего понравился натюрморт с яблоками.',
        'At the exhibition I liked the still life with apples best.',
      ],
      [
        'Obejrzyj się przez ramię, bo lusterko ma *martwy* punkt.',
        'Обернись через плечо: у зеркала есть слепая зона.',
        'Look over your shoulder, the mirror has a blind spot.',
      ],
    ],
    [
      ['*martwy* punkt', 'мёртвая точка, слепая зона', 'a deadlock, a blind spot'],
      ['*martwy* język', 'мёртвый язык', 'a dead language'],
    ],
    [
      'Похожий глагол martwić się – это «волноваться»: nie martw się значит «не переживай».',
      'The similar verb martwić się means “to worry”: nie martw się is “don’t worry”.',
    ]
  ),
  narodowy: page(
    [
      'Należący do całego kraju i jego ludzi.',
      'Относящийся ко всей стране и её народу.',
      'Belonging to a whole country and its people.',
    ],
    [
      ['święto *narodowe*', 'национальный праздник', 'a national holiday'],
      ['park *narodowy*', 'национальный парк', 'a national park'],
      ['w Muzeum *Narodowym*', 'в Национальном музее', 'at the National Museum'],
      [
        'po parkach *narodowych* chodzi się szlakami',
        'по национальным паркам ходят по маршрутам',
        'in national parks you stick to the trails',
      ],
      [
        'tradycyjna potrawa *narodowa*',
        'традиционное национальное блюдо',
        'a traditional national dish',
      ],
    ],
    [
      [
        'W niedzielę idziemy do Biblioteki *Narodowej* na wystawę starych map.',
        'В воскресенье идём в Национальную библиотеку на выставку старых карт.',
        'On Sunday we’re going to the National Library to see an exhibition of old maps.',
      ],
      [
        'W parku *narodowym* nie wolno zbierać kwiatów ani schodzić ze szlaku.',
        'В национальном парке нельзя рвать цветы и сходить с тропы.',
        'In a national park you mustn’t pick flowers or leave the trail.',
      ],
      [
        'Profesor zwiedzał Muzeum *Narodowe* tak długo, że zamknęli go w środku.',
        'Профессор так долго осматривал Национальный музей, что его там заперли.',
        'The professor spent so long in the National Museum that he got locked in.',
      ],
    ],
    [
      ['hymn *narodowy*', 'государственный гимн', 'the national anthem'],
      [
        '*Narodowy* Fundusz Zdrowia',
        'Национальный фонд здоровья (NFZ)',
        'the National Health Fund, NFZ',
      ],
    ]
  ),
  doprowadzić: page(
    [
      'Sprawić, że coś się dzieje albo ktoś gdzieś dochodzi.',
      'Сделать так, что что-то случается или кто-то куда-то добирается.',
      'To make something happen, or to get somebody somewhere.',
    ],
    [
      ['to *doprowadzi* do kłopotów', 'это приведёт к неприятностям', 'this will lead to trouble'],
      ['*doprowadził* sprawę do końca', 'он довёл дело до конца', 'he saw the matter through'],
      ['*doprowadzasz* mnie do szału', 'ты меня доводишь до бешенства', 'you drive me mad'],
      [
        'proszę *doprowadzić* kuchnię do porządku',
        'приведите кухню в порядок, пожалуйста',
        'please get the kitchen back into order',
      ],
      ['co *doprowadziło* do awarii?', 'что привело к аварии?', 'what caused the breakdown?'],
    ],
    [
      [
        'Długie rozmowy *doprowadziły* wreszcie do porozumienia.',
        'Долгие переговоры наконец привели к соглашению.',
        'The long talks finally led to an agreement.',
      ],
      [
        'Kapiący kran *doprowadza* pana Rudka do rozpaczy, bo przeszkadza w drzemce.',
        'Капающий кран доводит Рудека до отчаяния: мешает дремать.',
        'The dripping tap drives Rudek to despair because it disturbs his nap.',
      ],
      [
        'Przed wyjściem muszę się *doprowadzić* do porządku.',
        'Перед выходом мне нужно привести себя в порядок.',
        'I need to make myself presentable before I go out.',
      ],
    ],
    [
      ['*doprowadzić* do porządku', 'привести в порядок', 'to put in order'],
      ['*doprowadzić* do końca', 'довести до конца', 'to see through'],
    ],
    [
      'Привести человека за руку – przyprowadzić. Doprowadzić чаще о результате: doprowadzić do czegoś.',
      'To bring a person along is przyprowadzić. Doprowadzić is mostly about results: doprowadzić do czegoś.',
    ]
  ),
  koń: page(
    [
      'Duże zwierzę, na którym się jeździ. Ma grzywę i kopyta.',
      'Крупное животное с гривой и копытами, на нём ездят верхом.',
      'A large animal with a mane and hooves that people ride.',
    ],
    [
      ['jeździć na *koniu*', 'ездить верхом', 'to ride a horse'],
      ['boję się *koni*', 'я боюсь лошадей', 'I’m afraid of horses'],
      [
        'wóz zaprzężony w dwa *konie*',
        'повозка, запряжённая парой лошадей',
        'a cart drawn by two horses',
      ],
      ['przyjechali *końmi*', 'они приехали на лошадях', 'they came on horseback'],
      ['opiekować się *koniem*', 'ухаживать за лошадью', 'to look after a horse'],
    ],
    [
      [
        'Na wsi mój wujek hoduje *konie* i wstaje razem z nimi.',
        'В деревне мой дядя разводит лошадей и встаёт вместе с ними.',
        'My uncle breeds horses in the country and gets up when they do.',
      ],
      [
        'Dzieci mogą pojeździć na *koniu* za dziesięć złotych.',
        'Дети могут покататься на лошади за десять злотых.',
        'Children can have a horse ride for ten zlotys.',
      ],
      [
        'Teodor policzył, że silnik jego auta ma sto *koni*, a w korku nie pomaga żaden.',
        'Теодор посчитал, что в моторе сто лошадей, а в пробке не помогает ни одна.',
        'Teodor worked out that his engine has a hundred horses and not one of them helps in a traffic jam.',
      ],
    ],
    [
      ['*koń* mechaniczny', 'лошадиная сила', 'horsepower'],
      ['zrobić kogoś w *konia*', 'надуть, одурачить кого-то', 'to take somebody for a ride'],
    ],
    [
      'Творительный множественного – końmi, не koniami.',
      'The instrumental plural is końmi, not koniami.',
    ]
  ),
  bogaty: page(
    [
      'Ma dużo pieniędzy albo dużo czegoś dobrego.',
      'Когда у человека много денег или много чего-то хорошего.',
      'Having a lot of money, or a lot of something good.',
    ],
    [
      ['*bogaty* człowiek', 'богатый человек', 'a rich man'],
      ['owoce *bogate* w witaminy', 'фрукты, богатые витаминами', 'fruit rich in vitamins'],
      ['z *bogatym* doświadczeniem', 'с богатым опытом', 'with a wealth of experience'],
      [
        'jest *bogatszy* niż rok temu',
        'он стал богаче, чем год назад',
        'he is richer than a year ago',
      ],
      ['nie każdy z nich jest *bogaty*', 'не все они богаты', 'not all of them are rich'],
    ],
    [
      [
        'Ten sklep ma bardzo *bogaty* wybór herbat.',
        'В этом магазине очень большой выбор чаёв.',
        'This shop has a very wide choice of teas.',
      ],
      [
        'Po wyjeździe w Tatry wrócił *bogatszy* o nowe doświadczenia i lżejszy o całą pensję.',
        'Из поездки в Татры он вернулся богаче опытом и беднее на целую зарплату.',
        'He came back from the Tatras richer in experience and a whole salary lighter.',
      ],
      [
        'Gdybym była *bogata*, płaciłabym komuś za mycie okien.',
        'Будь я богатой, платила бы кому-нибудь за мытьё окон.',
        'If I were rich, I’d pay somebody to wash my windows.',
      ],
    ],
    [
      ['*bogaty* w', 'богатый чем-то', 'rich in'],
      ['*bogata* oferta', 'широкий выбор', 'a wide range'],
    ],
    [
      'Богатый чем-то – bogaty w и винительный: bogaty w witaminy, без творительного.',
      'Rich in something is bogaty w plus accusative: bogaty w witaminy.',
    ]
  ),
  'interesować się': page(
    [
      'Chcieć o czymś wiedzieć więcej i lubić się tym zajmować.',
      'Хотеть узнать о чём-то побольше и охотно этим заниматься.',
      'To want to know more about something and enjoy spending time on it.',
    ],
    [
      ['*interesuję się* historią', 'я интересуюсь историей', 'I’m interested in history'],
      ['czym *się interesujesz*?', 'чем ты увлекаешься?', 'what are you into?'],
      [
        'nikt się tym nie *interesował*',
        'этим никто не интересовался',
        'nobody took any interest in it',
      ],
      [
        'nagle *zainteresował się* kuchnią',
        'он вдруг заинтересовался кухней',
        'he suddenly took an interest in cooking',
      ],
      [
        '*zainteresuj się* tym kursem',
        'обрати внимание на этот курс',
        'have a look at that course',
      ],
    ],
    [
      [
        'Mój brat *interesuje się* samochodami, ale jeździ tramwajem.',
        'Мой брат увлекается машинами, а ездит на трамвае.',
        'My brother is into cars but travels by tram.',
      ],
      [
        'Dawno nikt się tak nie *zainteresował* moim raportem. Szkoda, że z powodu błędu.',
        'Давно никто так не интересовался моим отчётом. Жаль, что из-за ошибки.',
        'It’s ages since anybody took such an interest in my report. A pity it’s because of a mistake.',
      ],
      [
        'Profesor *interesuje się* wszystkim oprócz tego, która jest godzina.',
        'Профессора интересует всё, кроме того, который час.',
        'The professor is interested in everything except what time it is.',
      ],
    ],
    [
      ['*interesować się* sportem', 'увлекаться спортом', 'to follow sport'],
      [
        '*interesować się* czyimś zdrowiem',
        'справляться о чьём-то здоровье',
        'to ask after somebody’s health',
      ],
    ],
    [
      'Без się фраза строится иначе: interesuje mnie muzyka – «меня интересует музыка». А с się – творительный: interesuję się muzyką.',
      'Without się the thing is the subject: interesuje mnie muzyka. With się it takes the instrumental.',
    ]
  ),
  usiąść: page(
    [
      'Zmienić pozycję tak, żeby siedzieć.',
      'Опуститься на стул, диван или хоть на траву.',
      'To move so that you end up sitting.',
    ],
    [
      ['proszę *usiąść*', 'садитесь, пожалуйста', 'please take a seat'],
      ['*usiądź* obok mnie', 'сядь рядом со мной', 'sit next to me'],
      ['*usiedliśmy* przy stole', 'мы сели за стол', 'we sat down at the table'],
      ['zawsze *siada* przy oknie', 'он всегда садится у окна', 'he always sits by the window'],
      ['*usiądę* z tyłu', 'я сяду сзади', 'I’ll sit at the back'],
    ],
    [
      [
        'Proszę *usiąść* i chwilę poczekać, zaraz ktoś panią przyjmie.',
        'Присядьте и подождите минутку, сейчас вас примут.',
        'Please take a seat and wait a moment, somebody will see you shortly.',
      ],
      [
        'Gdy tylko *siadam* z herbatą, dzwoni domofon.',
        'Стоит мне сесть с чаем, как звонит домофон.',
        'The moment I sit down with a cup of tea, the intercom rings.',
      ],
      [
        'Pan Rudek *usiadł* na ławce tylko na minutę i obudził się o zmierzchu.',
        'Рудек присел на лавочку всего на минуту и проснулся в сумерках.',
        'Rudek sat down on the bench for just a minute and woke up at dusk.',
      ],
    ],
    [
      ['*usiąść* do stołu', 'сесть за стол', 'to sit down to a meal'],
      ['*usiąść* do nauki', 'сесть за уроки', 'to get down to studying'],
    ],
    [
      '«Сесть в автобус» – wsiąść do autobusu, а не usiąść. Usiąść – это занять сиденье.',
      'To get on a bus is wsiąść do autobusu. Usiąść is only taking a seat.',
    ]
  ),
  polityczny: page(
    [
      'Związany z polityką: z władzą, partiami, wyborami.',
      'Связанный с политикой: властью, партиями, выборами.',
      'To do with politics: government, parties, elections.',
    ],
    [
      ['system *polityczny*', 'политическая система', 'a political system'],
      ['partia *polityczna*', 'политическая партия', 'a political party'],
      ['życie *polityczne*', 'политическая жизнь', 'political life'],
      [
        'rozmawiać na tematy *polityczne*',
        'говорить на политические темы',
        'to talk about politics',
      ],
      ['scena *polityczna*', 'политическая арена', 'the political scene'],
    ],
    [
      [
        'Profesor tłumaczy studentom, jak wyglądał ustrój *polityczny* dawnej Polski.',
        'Профессор объясняет студентам политический строй старой Польши.',
        'The professor explains to students the political system of old Poland.',
      ],
      [
        'W wiadomościach najpierw były sprawy *polityczne*, a potem pogoda.',
        'В новостях сначала шла политика, а потом погода.',
        'The news opened with politics and then came the weather.',
      ],
      [
        'To jest podręcznik o historii *politycznej* Europy.',
        'Это учебник по политической истории Европы.',
        'This is a textbook on the political history of Europe.',
      ],
    ],
    [
      ['nauki *polityczne*', 'политология', 'political science'],
      ['poprawność *polityczna*', 'политкорректность', 'political correctness'],
    ]
  ),
  dusza: page(
    [
      'To, co w człowieku czuje i nie jest ciałem.',
      'То, что в человеке чувствует и не является телом.',
      'The part of a person that feels and is not the body.',
    ],
    [
      ['*dusza* towarzystwa', 'душа компании', 'the life and soul of the party'],
      ['w głębi *duszy*', 'в глубине души', 'deep down'],
      ['ma *duszę* artysty', 'у него душа художника', 'he has the soul of an artist'],
      ['z całej *duszy*', 'от всей души', 'with all one’s heart'],
      ['mieszkanie z *duszą*', 'квартира с душой', 'a flat with character'],
    ],
    [
      [
        'W głębi *duszy* wiem, że ten rower w piwnicy już nigdzie nie pojedzie.',
        'В глубине души я знаю, что велосипед в подвале уже никуда не поедет.',
        'Deep down I know that the bike in the cellar is never going anywhere again.',
      ],
      [
        'Szukamy starego mieszkania z *duszą* i z windą.',
        'Мы ищем старую квартиру с душой и с лифтом.',
        'We’re looking for an old flat with character and a lift.',
      ],
      [
        'Karolina jest *duszą* naszego zespołu i pierwsza przynosi ciasto.',
        'Каролина – душа нашего коллектива и первой приносит пирог.',
        'Karolina is the soul of our team and the first to bring a cake.',
      ],
    ],
    [
      ['bratnia *dusza*', 'родственная душа', 'a kindred spirit'],
      ['nie ma żywej *duszy*', 'нет ни души', 'there isn’t a soul about'],
    ]
  ),
  agent: page(
    [
      'Osoba, która załatwia sprawy w imieniu firmy albo służb.',
      'Человек, который ведёт дела от имени фирмы или спецслужбы.',
      'Somebody who acts for a firm or for a secret service.',
    ],
    [
      ['*agent* nieruchomości', 'агент по недвижимости', 'an estate agent'],
      ['porozmawiać z *agentem*', 'поговорить с агентом', 'to talk to an agent'],
      ['tajni *agenci*', 'тайные агенты', 'secret agents'],
      ['film o dwóch *agentach*', 'фильм о двух агентах', 'a film about two agents'],
      [
        'nie wpuszczam żadnych *agentów*',
        'никаких агентов я не впускаю',
        'I don’t let any agents in',
      ],
    ],
    [
      [
        'Nasz *agent* przyśle umowę mailem jeszcze dzisiaj.',
        'Наш агент пришлёт договор по почте уже сегодня.',
        'Our agent will email the contract today.',
      ],
      [
        'W tym filmie tajny *agent* biega po dachach i nigdy nie gubi okularów.',
        'В этом фильме тайный агент бегает по крышам и ни разу не теряет очки.',
        'In this film the secret agent runs across rooftops and never loses his glasses.',
      ],
      [
        'Powiedziałam *agentowi*, że szukam mieszkania z balkonem, więc pokazał mi parapet.',
        'Я сказала агенту, что ищу квартиру с балконом, и он показал мне подоконник.',
        'I told the agent I wanted a flat with a balcony, so he showed me a windowsill.',
      ],
    ],
    [
      ['*agent* ubezpieczeniowy', 'страховой агент', 'an insurance agent'],
      ['*agent* celny', 'таможенный агент', 'a customs agent'],
    ]
  ),
  aresztować: page(
    [
      'Zamknąć kogoś w areszcie, zwykle decyzją sądu.',
      'Взять человека под стражу, обычно по решению суда.',
      'To take somebody into custody, usually by order of a court.',
    ],
    [
      ['*aresztować* podejrzanego', 'арестовать подозреваемого', 'to arrest a suspect'],
      ['chcieli go *aresztować*', 'его хотели арестовать', 'they wanted to arrest him'],
      [
        'sąd *aresztował* dwie osoby',
        'суд арестовал двоих',
        'the court remanded two people in custody',
      ],
      ['nikogo nie *aresztowali*', 'никого не арестовали', 'nobody was arrested'],
      [
        'w serialu co tydzień kogoś *aresztują*',
        'в сериале каждую неделю кого-то арестовывают',
        'in the series somebody gets arrested every week',
      ],
    ],
    [
      [
        'W ostatnim odcinku wreszcie *aresztują* prawdziwego sprawcę.',
        'В последней серии наконец арестуют настоящего виновника.',
        'In the last episode the real culprit is finally arrested.',
      ],
      [
        'W wiadomościach podali, że sąd *aresztował* podejrzanego na miesiąc.',
        'В новостях сообщили, что суд арестовал подозреваемого на месяц.',
        'They said on the news that the court had remanded the suspect in custody for a month.',
      ],
      [
        'Na lekcji historii czytaliśmy, że władze *aresztowały* wielu studentów.',
        'На уроке истории мы читали, что власти арестовали многих студентов.',
        'In history class we read that the authorities arrested many students.',
      ],
    ],
    [
      [
        '*aresztować* na trzy miesiące',
        'взять под стражу на три месяца',
        'to remand for three months',
      ],
      [
        '*aresztować* pod zarzutem kradzieży',
        'арестовать по обвинению в краже',
        'to arrest on a charge of theft',
      ],
    ],
    [
      'По закону полиция человека задерживает (zatrzymuje), а об аресте решает суд. Но в обычной речи часто слышно и policja aresztowała.',
      'By law the police detain a person (zatrzymać) and a court decides on custody. In everyday speech people still say policja aresztowała.',
    ]
  ),
  słaby: page(
    [
      'Ma mało siły albo nie jest zbyt dobry.',
      'Когда в чём-то мало силы или это не очень хорошо.',
      'Having little strength, or not very good.',
    ],
    [
      ['*słaby* sygnał', 'слабый сигнал', 'a weak signal'],
      ['nalej mi *słabej* herbaty', 'налей мне некрепкого чаю', 'pour me some weak tea'],
      ['jestem *słaby* z matematyki', 'я слаб в математике', 'I’m weak at maths'],
      ['moja *słaba* strona', 'моя слабая сторона', 'my weak point'],
      ['mam *słabe* oceny', 'у меня плохие оценки', 'my marks are poor'],
    ],
    [
      [
        'W tej kawiarni internet jest tak *słaby*, że ludzie rozmawiają ze sobą.',
        'В этой кофейне такой слабый интернет, что люди разговаривают друг с другом.',
        'The internet in this café is so weak that people talk to each other.',
      ],
      [
        'Jestem po grypie i jeszcze czuję się *słaba*.',
        'Я после гриппа и всё ещё чувствую слабость.',
        'I’ve had the flu and still feel weak.',
      ],
      [
        'Film miał *słabe* recenzje, a sala była pełna.',
        'У фильма были плохие отзывы, а зал был полон.',
        'The film had poor reviews, but the cinema was full.',
      ],
    ],
    [
      ['*słabe* światło', 'тусклый свет', 'dim light'],
      ['*słabe* punkty', 'слабые места', 'weak points'],
    ],
    [
      '«Слабый чай» – słaba herbata. А «слабый в математике» – słaby z matematyki.',
      'Weak tea is słaba herbata. Weak at maths is słaby z matematyki.',
    ]
  ),
  warto: page(
    [
      'Mówisz tak, gdy coś się opłaca albo jest dobrym pomysłem.',
      'Так говорят, когда что-то имеет смысл сделать.',
      'What you say when something is a good idea to do.',
    ],
    [
      ['*warto* spróbować', 'стоит попробовать', 'it’s worth a try'],
      ['nie *warto* czekać', 'не стоит ждать', 'there’s no point waiting'],
      ['czy *warto* tam jechać?', 'стоит ли туда ехать?', 'is it worth going there?'],
      ['*warto* było', 'оно того стоило', 'it was worth it'],
      [
        '*warto* wiedzieć, że muzeum w poniedziałki jest zamknięte',
        'полезно знать, что музей по понедельникам закрыт',
        'it’s worth knowing that the museum is closed on Mondays',
      ],
    ],
    [
      [
        '*Warto* sprawdzić rozkład jazdy przed wyjściem z domu.',
        'Перед выходом из дома стоит проверить расписание.',
        'It’s worth checking the timetable before leaving home.',
      ],
      [
        'Stałam godzinę po te pączki i powiem szczerze: *warto* było.',
        'Я час стояла за этими пончиками и честно скажу: оно того стоило.',
        'I queued an hour for those doughnuts and I’ll be honest: it was worth it.',
      ],
      [
        'Nie *warto* budzić pana Rudka, żeby zapytać, czy śpi.',
        'Не стоит будить Рудека, чтобы спросить, спит ли он.',
        'It isn’t worth waking Rudek to ask if he’s asleep.',
      ],
    ],
    [
      ['*warto* dodać', 'стоит добавить', 'it’s worth adding'],
      ['nie *warto* się przejmować', 'не стоит переживать', 'it isn’t worth worrying about'],
    ],
    [
      '«Сколько это стоит?» – ile to kosztuje, а не warto. Warto – только «имеет смысл», с инфинитивом.',
      'For price use kosztować: ile to kosztuje? Warto only means “worth doing” and takes an infinitive.',
    ]
  ),
  osobisty: page(
    [
      'Dotyczy tylko ciebie, twojego życia i twoich rzeczy.',
      'Касающийся только тебя, твоей жизни и твоих вещей.',
      'To do with you alone, your life and your things.',
    ],
    [
      ['dowód *osobisty*', 'удостоверение личности', 'an identity card'],
      ['rzeczy *osobiste*', 'личные вещи', 'personal belongings'],
      ['higiena *osobista*', 'личная гигиена', 'personal hygiene'],
      ['sprawa bardzo *osobista*', 'очень личное дело', 'a very personal matter'],
      [
        'nie odpowiadam na *osobiste* pytania',
        'на личные вопросы не отвечаю',
        'I don’t answer personal questions',
      ],
    ],
    [
      [
        'Prosimy nie zostawiać rzeczy *osobistych* w szatni.',
        'Просим не оставлять личные вещи в раздевалке.',
        'Please don’t leave personal belongings in the changing room.',
      ],
      [
        'Zgubiłem dowód *osobisty* i muszę to zgłosić w urzędzie gminy.',
        'Я потерял удостоверение личности и должен заявить об этом в администрации.',
        'I’ve lost my ID card and have to report it at the council office.',
      ],
      [
        'Teodor ma w biurze *osobisty* kubek z podpisem, a i tak ktoś z niego pije.',
        'У Теодора на работе личная кружка с подписью, и всё равно из неё кто-то пьёт.',
        'Teodor has his own labelled mug at the office and somebody still drinks from it.',
      ],
    ],
    [
      ['z powodów *osobistych*', 'по личным причинам', 'for personal reasons'],
      ['urok *osobisty*', 'личное обаяние', 'personal charm'],
    ],
    [
      '«Персональные данные» – dane osobowe, а не osobiste. А личные вещи – rzeczy osobiste.',
      '“Personal data” is dane osobowe, not osobiste. But personal belongings are rzeczy osobiste.',
    ]
  ),
  koleś: page(
    [
      'Potoczne słowo na kolegę albo jakiegoś faceta.',
      'Разговорное слово: приятель или просто какой-то мужчина.',
      'A slang word for a mate or for some man.',
    ],
    [
      ['jakiś *koleś*', 'какой-то тип', 'some bloke'],
      ['to mój *koleś* z liceum', 'это мой приятель по лицею', 'he’s my mate from school'],
      [
        'widziałam tego *kolesia* wczoraj',
        'я видела этого парня вчера',
        'I saw that guy yesterday',
      ],
      ['idę z *kolesiami* na mecz', 'иду с корешами на матч', 'I’m off to the match with my mates'],
      ['posady dla *kolesi*', 'тёплые места для своих', 'jobs for the boys'],
    ],
    [
      [
        'Jakiś *koleś* w żółtej czapce pytał o ciebie na klatce.',
        'Какой-то парень в жёлтой шапке спрашивал о тебе в подъезде.',
        'Some guy in a yellow hat was asking about you on the stairs.',
      ],
      [
        'Pożyczyłem wiertarkę *kolesiowi* z trzeciego piętra i od tego czasu słyszę ją codziennie.',
        'Я одолжил дрель парню с четвёртого этажа и с тех пор слышу её каждый день.',
        'I lent my drill to the bloke on the third floor and I’ve heard it every day since.',
      ],
      [
        'To mili *kolesie*, tylko nigdy nie zmywają po sobie.',
        'Они милые парни, только никогда не моют за собой посуду.',
        'They’re nice lads, they just never wash up after themselves.',
      ],
    ],
    [
      ['równy *koleś*', 'свой парень', 'a good sort'],
      ['*koleś* z pracy', 'приятель с работы', 'a mate from work'],
    ],
    [
      'Слово разговорное и чуть грубоватое: в письме в учреждение или начальнику его не пишут.',
      'It’s slang and a bit rough, so never use it in a letter to an office or a boss.',
    ]
  ),
  pozostały: page(
    [
      'Ten, który jest jeszcze oprócz wymienionych.',
      'Всё то, что есть кроме уже названного.',
      'Whatever is left apart from what has been mentioned.',
    ],
    [
      ['*pozostałe* pieniądze', 'оставшиеся деньги', 'the remaining money'],
      ['a co z *pozostałymi*?', 'а что с остальными?', 'and what about the others?'],
      ['dla *pozostałych* gości', 'для остальных гостей', 'for the other guests'],
      ['w *pozostałe* dni', 'в остальные дни', 'on the other days'],
      ['*pozostała* część tekstu', 'остальная часть текста', 'the rest of the text'],
    ],
    [
      [
        'W soboty sklep zamyka się o piętnastej, w *pozostałe* dni o dwudziestej.',
        'По субботам магазин закрывается в три, в остальные дни в восемь.',
        'On Saturdays the shop shuts at three, on the other days at eight.',
      ],
      [
        'Zupę zjedzcie dzisiaj, a *pozostałe* dania można zamrozić.',
        'Суп съешьте сегодня, а остальные блюда можно заморозить.',
        'Eat the soup today; the other dishes can be frozen.',
      ],
      [
        'Karolina przyszła punktualnie, *pozostali* uczestnicy zebrania jeszcze szukają sali.',
        'Каролина пришла вовремя, остальные участники собрания всё ещё ищут зал.',
        'Karolina arrived on time; the others at the meeting are still looking for the room.',
      ],
    ],
    [
      ['*pozostała* część', 'остальная часть', 'the rest'],
      ['*pozostali* uczestnicy', 'остальные участники', 'the other participants'],
    ]
  ),
  napis: page(
    [
      'Słowa napisane na ścianie, drzwiach czy koszulce.',
      'Слова, написанные на стене, двери или футболке.',
      'Words written on a wall, a door or a T-shirt.',
    ],
    [
      ['*napis* na murze', 'надпись на стене', 'writing on a wall'],
      ['film z *napisami*', 'фильм с субтитрами', 'a film with subtitles'],
      ['koszulka z *napisem*', 'футболка с надписью', 'a T-shirt with a slogan'],
      ['nie widzę tego *napisu*', 'я не вижу этой надписи', 'I can’t see that sign'],
      [
        'czekamy na *napisy* końcowe',
        'ждём финальных титров',
        'we’re waiting for the closing credits',
      ],
    ],
    [
      [
        'Oglądam polskie filmy z polskimi *napisami*, żeby nic nie zgubić.',
        'Я смотрю польские фильмы с польскими субтитрами, чтобы ничего не упустить.',
        'I watch Polish films with Polish subtitles so as not to miss anything.',
      ],
      [
        '*Napis* na drzwiach mówi, że winda działa. Winda ma inne plany.',
        'Надпись на двери гласит, что лифт работает. У лифта другие планы.',
        'The sign on the door says the lift is working. The lift has other plans.',
      ],
      [
        'Dzejson kupił koszulkę z *napisem* po japońsku i nie wie, co na niej jest.',
        'Джейсон купил футболку с японской надписью и не знает, что там написано.',
        'Dzejson bought a T-shirt with Japanese writing and has no idea what it says.',
      ],
    ],
    [
      ['*napisy* końcowe', 'финальные титры', 'the closing credits'],
      ['świecący *napis*', 'светящаяся вывеска', 'a lit-up sign'],
    ],
    [
      'Субтитры по-польски – napisy. А «подпись» – это podpis.',
      'Subtitles are napisy. A signature is podpis.',
    ]
  ),
  bić: page(
    [
      'Uderzać. Mówi się też o sercu, zegarze i rekordach.',
      'Ударять. Так говорят и о сердце, часах и рекордах.',
      'To hit. Also said of hearts, clocks and records.',
    ],
    [
      ['serce *bije* szybko', 'сердце бьётся быстро', 'the heart is beating fast'],
      ['*bić* brawo', 'аплодировать', 'to applaud'],
      ['*pobiła* rekord', 'она побила рекорд', 'she broke the record'],
      ['dzwony *biły* w południe', 'колокола звонили в полдень', 'the bells rang at noon'],
      ['nie wolno *bić* zwierząt', 'нельзя бить животных', 'you mustn’t hit animals'],
    ],
    [
      [
        'Po przedstawieniu widzowie długo *bili* brawo na stojąco.',
        'После спектакля зрители долго аплодировали стоя.',
        'After the show the audience gave a long standing ovation.',
      ],
      [
        'Nasz zawodnik *pobił* rekord Polski o dwie setne sekundy.',
        'Наш спортсмен побил рекорд Польши на две сотых секунды.',
        'Our athlete broke the Polish record by two hundredths of a second.',
      ],
      [
        'Profesorowi serce *bije* mocniej, kiedy widzi starą mapę.',
        'У профессора сердце бьётся сильнее при виде старой карты.',
        'The professor’s heart beats faster at the sight of an old map.',
      ],
    ],
    [
      ['*bić* rekordy popularności', 'бить рекорды популярности', 'to break popularity records'],
      ['*bić* na alarm', 'бить тревогу', 'to sound the alarm'],
    ],
    [
      '«Бить посуду» – tłuc, stłuc: stłukłem talerz, а не pobiłem.',
      'To break crockery is stłuc: stłukłem talerz, not pobiłem.',
    ]
  ),
  dyrektor: page(
    [
      'Osoba, która kieruje szkołą, firmą albo jej działem.',
      'Человек, который руководит школой, фирмой или отделом.',
      'The person who runs a school, a firm or a department.',
    ],
    [
      ['nowy *dyrektor* szkoły', 'новый директор школы', 'the new head teacher'],
      ['gabinet *dyrektora*', 'кабинет директора', 'the director’s office'],
      ['rozmawiałam z *dyrektorem*', 'я говорила с директором', 'I spoke to the director'],
      ['*dyrektorzy* mają spotkanie', 'у директоров встреча', 'the directors are in a meeting'],
      [
        'list do *dyrektorów* działów',
        'письмо директорам отделов',
        'a letter to the department heads',
      ],
    ],
    [
      [
        '*Dyrektor* przyjmuje rodziców we wtorki od czwartej.',
        'Директор принимает родителей по вторникам с четырёх.',
        'The head sees parents on Tuesdays from four.',
      ],
      [
        'Pan *dyrektor* obiecał klimatyzację w maju, nie powiedział tylko, w którym.',
        'Директор обещал кондиционер в мае, только не сказал, в каком.',
        'The director promised air conditioning in May, but didn’t say which May.',
      ],
      [
        'Mama jest *dyrektorem* przedszkola i w domu też robi zebrania.',
        'Мама – директор детского сада и дома тоже проводит собрания.',
        'Mum is the head of a nursery school and holds meetings at home as well.',
      ],
    ],
    [
      ['*dyrektor* generalny', 'генеральный директор', 'a chief executive'],
      ['zastępca *dyrektora*', 'заместитель директора', 'a deputy director'],
    ],
    [
      'Женщина – pani dyrektor, слово тогда не склоняется: rozmawiam z panią dyrektor.',
      'A woman is pani dyrektor, and then dyrektor doesn’t decline: rozmawiam z panią dyrektor.',
    ]
  ),
  biedny: page(
    [
      'Ma mało pieniędzy albo trzeba mu współczuć.',
      'Когда у человека мало денег или его жалко.',
      'Having little money, or somebody to feel sorry for.',
    ],
    [
      ['*biedny* student', 'бедный студент', 'a poor student'],
      ['pomagać *biednym* rodzinom', 'помогать бедным семьям', 'to help poor families'],
      ['*biedna* dziewczynka!', 'бедняжка!', 'poor girl!'],
      ['jest *biedniejszy* niż kiedyś', 'он беднее, чем раньше', 'he is poorer than he used to be'],
      ['nie rób z siebie *biednego*', 'не прикидывайся бедненьким', 'don’t play the poor thing'],
    ],
    [
      [
        'Wychował się w *biednej* rodzinie, ale zawsze miał co czytać.',
        'Он вырос в бедной семье, но читать у него всегда было что.',
        'He grew up in a poor family but always had something to read.',
      ],
      [
        '*Biedny* profesor szukał okularów po całym domu, mając je na nosie.',
        'Бедный профессор искал по всему дому очки, которые были у него на носу.',
        'The poor professor searched the whole house for the glasses on his nose.',
      ],
      [
        'W *biednych* dzielnicach często brakuje przedszkoli i sklepów.',
        'В бедных районах часто не хватает детских садов и магазинов.',
        'Poor districts are often short of nursery schools and shops.',
      ],
    ],
    [
      ['*biedny* jak mysz kościelna', 'бедный как церковная мышь', 'as poor as a church mouse'],
      ['o ja *biedny*!', 'ох я бедняга!', 'poor me!'],
    ]
  ),
  ulubiony: page(
    [
      'Ten, który lubisz najbardziej.',
      'Тот, который нравится больше всех остальных.',
      'The one you like best of all.',
    ],
    [
      ['mój *ulubiony* film', 'мой любимый фильм', 'my favourite film'],
      ['*ulubiona* piosenka', 'любимая песня', 'a favourite song'],
      ['w *ulubionej* kawiarni', 'в любимой кофейне', 'in my favourite café'],
      [
        'dodaj stronę do *ulubionych*',
        'добавь сайт в избранное',
        'add the page to your favourites',
      ],
      [
        'jedzą swoje *ulubione* lody',
        'они едят своё любимое мороженое',
        'they’re eating their favourite ice cream',
      ],
    ],
    [
      [
        'Jaki jest twój *ulubiony* sposób na deszczową niedzielę?',
        'Как ты больше всего любишь проводить дождливое воскресенье?',
        'What’s your favourite way to spend a rainy Sunday?',
      ],
      [
        'Dzejson strzyże stałych klientów przy swojej *ulubionej* płycie.',
        'Джейсон стрижёт постоянных клиентов под свою любимую пластинку.',
        'Dzejson cuts his regulars’ hair to his favourite record.',
      ],
      [
        'Ktoś zjadł mój *ulubiony* jogurt, choć był podpisany.',
        'Кто-то съел мой любимый йогурт, хотя он был подписан.',
        'Somebody ate my favourite yoghurt, name on it and all.',
      ],
    ],
    [
      ['*ulubiony* zespół', 'любимая группа', 'a favourite band'],
      ['moje *ulubione* miejsce', 'моё любимое место', 'my favourite spot'],
    ],
    [
      'Любимый человек – ukochany; ulubiony – о том, что нравится больше прочего: ulubiona zupa.',
      'A beloved person is ukochany; ulubiony is for favourites, such as ulubiona zupa.',
    ]
  ),
  niski: page(
    [
      'Jest małego wzrostu albo blisko ziemi. O cenach: mały.',
      'Невысокий или близкий к земле. О ценах: небольшой.',
      'Not tall, or close to the ground. Of prices: small.',
    ],
    [
      ['jest *niski* i szybki', 'он невысокий и быстрый', 'he is short and quick'],
      ['*niska* temperatura', 'низкая температура', 'a low temperature'],
      ['mówić *niskim* głosem', 'говорить низким голосом', 'to speak in a deep voice'],
      ['po *niskiej* cenie', 'по низкой цене', 'at a low price'],
      ['buty na *niskim* obcasie', 'туфли на низком каблуке', 'low-heeled shoes'],
    ],
    [
      [
        'Przy tak *niskich* temperaturach rura może pęknąć.',
        'При таких низких температурах труба может лопнуть.',
        'A pipe can burst at temperatures this low.',
      ],
      [
        'Profesor jest *niższy* od żony, ale mówi, że to ona urosła.',
        'Профессор ниже жены, но говорит, что это она выросла.',
        'The professor is shorter than his wife but says she’s the one who grew.',
      ],
      [
        'Szukamy mieszkania na *niskim* piętrze, bo nie ma windy.',
        'Ищем квартиру на нижних этажах, потому что лифта нет.',
        'We’re looking for a flat on a low floor as there’s no lift.',
      ],
    ],
    [
      ['*niskie* ciśnienie', 'низкое давление', 'low blood pressure'],
      ['*niski* wzrost', 'невысокий рост', 'short stature'],
    ],
    [
      'О росте человека так и говорят: niski chłopak – «невысокий парень», ничего обидного. Мн. число о мужчинах – niscy.',
      'Of people niski simply means short, there is nothing rude in it. The plural for men is niscy.',
    ]
  ),
  tył: page(
    [
      'Ta strona, która jest za tobą, przeciwna do przodu.',
      'Сторона, противоположная передней.',
      'The side opposite to the front.',
    ],
    [
      ['z *tyłu* budynku', 'позади здания', 'behind the building'],
      ['*tył* autobusu jest pusty', 'задняя часть автобуса пуста', 'the back of the bus is empty'],
      ['do *tyłu*', 'назад', 'backwards'],
      ['*tyłem* do okna', 'спиной к окну', 'with your back to the window'],
      [
        'włożył sweter *tyłem* na przód',
        'он надел свитер задом наперёд',
        'he put his jumper on back to front',
      ],
      [
        'magazyn jest na *tyłach* sklepu',
        'склад в задней части магазина',
        'the storeroom is at the back of the shop',
      ],
    ],
    [
      [
        'Proszę przesunąć się do *tyłu*, przy drzwiach nie ma miejsca.',
        'Пройдите, пожалуйста, назад, у дверей нет места.',
        'Please move to the back, there’s no room by the doors.',
      ],
      [
        'Parking jest z *tyłu* sklepu, za śmietnikiem.',
        'Парковка позади магазина, за мусорными баками.',
        'The car park is behind the shop, past the bins.',
      ],
      [
        'Teodor parkuje tylko *tyłem*, nawet wózek w markecie.',
        'Теодор паркуется только задом, даже тележку в супермаркете.',
        'Teodor only ever parks in reverse, even a supermarket trolley.',
      ],
    ],
    [
      ['*tył* na przód', 'задом наперёд', 'back to front'],
      ['być do *tyłu* z pracą', 'отставать с работой', 'to be behind with work'],
    ],
    [
      '«Сзади» – z tyłu, «назад» (движение) – do tyłu.',
      '“At the back” is z tyłu, “backwards” is do tyłu.',
    ]
  ),
  układ: page(
    [
      'Umowa między ludźmi albo sposób, w jaki coś jest ułożone.',
      'Договорённость между людьми или то, как что-то устроено.',
      'A deal between people, or the way something is arranged.',
    ],
    [
      ['*układ* mieszkania', 'планировка квартиры', 'the layout of a flat'],
      ['*układ* nerwowy', 'нервная система', 'the nervous system'],
      ['iść na taki *układ*', 'согласиться на такой уговор', 'to agree to a deal like that'],
      ['w obecnym *układzie*', 'при нынешнем раскладе', 'as things stand'],
      ['choroby *układu* krążenia', 'болезни системы кровообращения', 'circulatory diseases'],
      [
        'nie mam z nim żadnych *układów*',
        'у меня с ним никаких договорённостей',
        'I have no deals with him',
      ],
    ],
    [
      [
        'Ten *układ* klawiatury jest inny niż w moim telefonie.',
        'Эта раскладка клавиатуры не такая, как в моём телефоне.',
        'This keyboard layout is different from the one on my phone.',
      ],
      [
        'Mamy z sąsiadką *układ*: ona podlewa nasze kwiaty, a my karmimy jej rybki.',
        'У нас с соседкой уговор: она поливает наши цветы, а мы кормим её рыбок.',
        'We have a deal with our neighbour: she waters our plants and we feed her fish.',
      ],
      [
        'Profesor od roku rysuje *układ* planet na ścianie w kuchni.',
        'Профессор уже год рисует схему планет на стене кухни.',
        'The professor has spent a year drawing the planets on his kitchen wall.',
      ],
    ],
    [
      ['*układ* słoneczny', 'солнечная система', 'the solar system'],
      ['mieć *układy*', 'иметь связи, блат', 'to have connections'],
    ]
  ),
  iż: page(
    [
      'To samo co „że”, tylko w pismach i oficjalnych tekstach.',
      'То же, что „że”, но в письмах и официальных текстах.',
      'The same as że, but in letters and official texts.',
    ],
    [
      [
        'informujemy, *iż* biuro będzie zamknięte',
        'сообщаем, что офис будет закрыт',
        'we wish to inform you that the office will be closed',
      ],
      [
        'oświadczam, *iż* dane są prawdziwe',
        'заявляю, что данные верны',
        'I declare that the information is true',
      ],
      ['z uwagi na to, *iż*', 'ввиду того, что', 'in view of the fact that'],
      ['mimo *iż* padało', 'несмотря на то что шёл дождь', 'even though it was raining'],
      [
        'uważamy, *iż* sprawa jest ważna',
        'мы считаем, что дело важное',
        'we consider the matter important',
      ],
    ],
    [
      [
        'Uprzejmie informujemy, *iż* od maja zmieniają się opłaty.',
        'Сообщаем вам, что с мая меняется размер платежей.',
        'We wish to inform you that the charges change from May.',
      ],
      [
        'Sąsiad napisał na kartce, *iż* prosi o ciszę, i przykleił ją w windzie.',
        'Сосед написал на листке, что просит тишины, и приклеил листок в лифте.',
        'A neighbour wrote on a sheet that he requests silence and stuck it up in the lift.',
      ],
      [
        'Świadek twierdzi, *iż* widział czerwony samochód.',
        'Свидетель утверждает, что видел красную машину.',
        'The witness states that he saw a red car.',
      ],
    ],
    [
      ['mimo *iż*', 'хотя, несмотря на то что', 'even though'],
      ['tym bardziej *iż*', 'тем более что', 'all the more so as'],
    ],
    [
      'В разговоре говорят że: iż в обычной речи звучит как письмо из налоговой.',
      'In conversation say że: iż sounds like a letter from the tax office.',
    ]
  ),
  usta: page(
    [
      'Część twarzy, którą się je i mówi.',
      'Часть лица, которой едят и говорят.',
      'The part of the face you eat and talk with.',
    ],
    [
      ['otworzyć *usta*', 'открыть рот', 'to open your mouth'],
      ['czerwona szminka na *ustach*', 'красная помада на губах', 'red lipstick on the lips'],
      ['nie bierz tego do *ust*', 'не бери это в рот', 'don’t put that in your mouth'],
      ['nie mów z pełnymi *ustami*', 'не говори с набитым ртом', 'don’t talk with your mouth full'],
      ['przyjrzał się jej *ustom*', 'он присмотрелся к её губам', 'he looked closely at her lips'],
    ],
    [
      [
        'Proszę szeroko otworzyć *usta* i powiedzieć „a”.',
        'Широко откройте рот и скажите «а».',
        'Open your mouth wide and say “ah”.',
      ],
      [
        'Od rana nie miałam nic w *ustach*, więc ten obiad to ratunek.',
        'С утра у меня и крошки во рту не было, так что этот обед – спасение.',
        'I haven’t had a thing to eat all day, so this lunch is a lifesaver.',
      ],
      [
        'Bociana maluje *usta* przed każdym występem, nawet w radiu.',
        'Бочана красит губы перед каждым выступлением, даже на радио.',
        'Bociana puts on lipstick before every performance, even on the radio.',
      ],
    ],
    [
      ['nie schodzić z *ust*', 'быть у всех на устах', 'to be on everyone’s lips'],
      ['wyjąłeś mi to z *ust*', 'прямо с языка снято', 'you took the words out of my mouth'],
    ],
    [
      'Usta – только множественное число: moje usta są suche.',
      'Usta is plural only: moje usta są suche.',
    ]
  ),
  panna: page(
    [
      'Kobieta, która jeszcze nigdy nie miała męża. Słowo trochę dawne.',
      'Женщина без мужа. Слово немного старомодное.',
      'A woman without a husband. A slightly old-fashioned word.',
    ],
    [
      ['*panna* młoda', 'невеста', 'a bride'],
      ['suknia *panny* młodej', 'платье невесты', 'the bride’s dress'],
      ['horoskop dla *Panien*', 'гороскоп для Дев', 'the horoscope for Virgos'],
      ['jest jeszcze *panną*', 'она ещё не замужем', 'she is still single'],
      [
        'stara *panna* to brzydkie określenie',
        '«старая дева» – обидное выражение',
        '“old maid” is an unkind expression',
      ],
    ],
    [
      [
        '*Panna* młoda wyglądała pięknie i przez cały wieczór tańczyła boso.',
        'Невеста выглядела прекрасно и весь вечер танцевала босиком.',
        'The bride looked beautiful and danced barefoot all evening.',
      ],
      [
        'W formularzu zaznaczyłam „*panna*” i poszłam do następnego okienka.',
        'В анкете я отметила «не замужем» и пошла к следующему окошку.',
        'I ticked “single” on the form and moved on to the next window.',
      ],
      [
        'Jestem spod znaku *Panny*, więc muszę poukładać te książki według wysokości.',
        'Я Дева по гороскопу, поэтому просто обязана расставить эти книги по высоте.',
        'I’m a Virgo, so I simply have to arrange these books by height.',
      ],
    ],
    [
      ['*panna* i kawaler', 'незамужняя и холостой', 'a single woman and a single man'],
      ['przyszła *panna* młoda', 'будущая невеста', 'the bride-to-be'],
    ],
    [
      'Невеста на свадьбе – panna młoda. А до свадьбы невеста – narzeczona.',
      'A bride on the day is panna młoda; a fiancée is narzeczona.',
    ]
  ),
  sala: page(
    [
      'Duże pomieszczenie, w którym spotyka się wiele osób.',
      'Большое помещение, где собирается много людей.',
      'A large room where many people gather.',
    ],
    [
      ['*sala* numer osiem', 'аудитория номер восемь', 'room number eight'],
      ['w *sali* konferencyjnej', 'в конференц-зале', 'in the conference room'],
      ['wejść na *salę*', 'войти в зал', 'to walk into the hall'],
      ['wszystkie *sale* są zajęte', 'все аудитории заняты', 'all the rooms are taken'],
      ['w szpitalnych *salach* jest cicho', 'в палатах тихо', 'it’s quiet on the wards'],
    ],
    [
      [
        'Zajęcia z polskiego są w *sali* na drugim piętrze.',
        'Занятия по польскому в аудитории на третьем этаже.',
        'The Polish class is in a room on the second floor.',
      ],
      [
        'Cała *sala* śmiała się z żartu, a ja zrozumiałam go dopiero w domu.',
        'Весь зал смеялся над шуткой, а я поняла её только дома.',
        'The whole hall laughed at the joke, and I only got it at home.',
      ],
      [
        'Pacjent leży w *sali* numer trzy, odwiedziny są do ósmej.',
        'Пациент лежит в третьей палате, посещения до восьми.',
        'The patient is in room three, visiting hours end at eight.',
      ],
    ],
    [
      ['*sala* gimnastyczna', 'спортзал', 'a gym'],
      ['*sala* weselna', 'банкетный зал для свадеб', 'a wedding venue'],
    ],
    ['«Зал» по-польски женского рода: ta sala.', 'The word is feminine: ta sala.']
  ),
  umieścić: page(
    [
      'Dać coś w określone miejsce. Słowo dość oficjalne.',
      'Дать чему-то определённое место. Слово довольно официальное.',
      'To give something a particular place. A fairly formal word.',
    ],
    [
      [
        '*umieścić* ogłoszenie w internecie',
        'разместить объявление в интернете',
        'to post a notice online',
      ],
      [
        '*umieścimy* zdjęcie na stronie',
        'мы разместим фото на сайте',
        'we’ll put the photo on the website',
      ],
      [
        'proszę *umieścić* bagaż pod siedzeniem',
        'поместите багаж под сиденье',
        'please place your luggage under the seat',
      ],
      [
        'autor *umieszcza* akcję w Krakowie',
        'автор переносит действие в Краков',
        'the author sets the story in Kraków',
      ],
      [
        '*umieściła* nas w małym pokoju',
        'она поселила нас в маленькой комнате',
        'she put us in a small room',
      ],
    ],
    [
      [
        'Proszę *umieścić* kartę w czytniku i wpisać kod.',
        'Вставьте карту в считыватель и введите код.',
        'Please insert your card in the reader and enter the code.',
      ],
      [
        'Administracja *umieszcza* ogłoszenia w windzie, gdzie czytamy je z nudów.',
        'Администрация вешает объявления в лифте, где мы читаем их от скуки.',
        'The management puts notices in the lift, where we read them out of boredom.',
      ],
      [
        'Teodor *umieścił* klucz w pudełku, pudełko w szufladzie, a szufladę opisał.',
        'Теодор положил ключ в коробку, коробку в ящик, а ящик подписал.',
        'Teodor put the key in a box, the box in a drawer, and labelled the drawer.',
      ],
    ],
    [
      ['*umieścić* na liście', 'внести в список', 'to put on a list'],
      ['*umieścić* w sieci', 'выложить в сеть', 'to put online'],
    ],
    [
      '«Помещается ли?» – czy się zmieści. Umieścić – это «поместить» кого-то или что-то куда-то.',
      '“Does it fit?” is czy się zmieści. Umieścić means to put something somewhere.',
    ]
  ),
  złoty: page(
    [
      'Zrobiony ze złota, w jego kolorze albo bardzo dobry.',
      'Из золота, золотого цвета или просто замечательный.',
      'Made of gold, gold-coloured, or simply excellent.',
    ],
    [
      ['*złoty* pierścionek', 'золотое кольцо', 'a gold ring'],
      ['*złota* rączka', 'мастер на все руки', 'a handyman'],
      ['*złoty* medal', 'золотая медаль', 'a gold medal'],
      ['masz *złote* serce', 'у тебя золотое сердце', 'you have a heart of gold'],
      ['w *złotym* kolorze', 'золотистого цвета', 'gold in colour'],
    ],
    [
      [
        'Nasz sąsiad to *złota* rączka, naprawił nawet toster, który sam zepsuł.',
        'Наш сосед – мастер на все руки: починил даже тостер, который сам и сломал.',
        'Our neighbour is a great handyman: he even fixed the toaster he broke himself.',
      ],
      [
        'Polska jesień bywa *złota*, a bywa też mokra.',
        'Польская осень бывает золотой, а бывает и мокрой.',
        'A Polish autumn can be golden, and it can also be wet.',
      ],
      [
        'Nasza zawodniczka zdobyła *złoty* medal w skoku wzwyż.',
        'Наша спортсменка взяла золото в прыжках в высоту.',
        'Our athlete won gold in the high jump.',
      ],
    ],
    [
      ['*złota* rada', 'ценный совет', 'a golden piece of advice'],
      ['*złota* polska jesień', 'золотая польская осень', 'a golden Polish autumn'],
    ],
    [
      'Złoty – это и деньги: dwa złote, pięć złotych.',
      'Złoty is also the currency: dwa złote, pięć złotych.',
    ]
  ),
  szczególnie: page(
    [
      'Bardziej niż inne rzeczy albo bardziej niż zwykle.',
      'Больше остального или сильнее обычного.',
      'More than other things, or more than usual.',
    ],
    [
      ['*szczególnie* zimą', 'особенно зимой', 'especially in winter'],
      ['nic *szczególnie* trudnego', 'ничего особенно трудного', 'nothing particularly difficult'],
      ['*szczególnie* ważne', 'особенно важно', 'especially important'],
      [
        'wszyscy, a *szczególnie* dzieci',
        'все, а особенно дети',
        'everyone, and the children above all',
      ],
      [
        '*szczególnie* lubię soboty',
        'больше всего я люблю субботы',
        'I’m especially fond of Saturdays',
      ],
    ],
    [
      [
        'Na drogach jest ślisko, *szczególnie* na mostach.',
        'На дорогах скользко, особенно на мостах.',
        'The roads are slippery, especially on bridges.',
      ],
      [
        'Pan Rudek nie znosi hałasu, *szczególnie* cudzego.',
        'Рудек не выносит шума, особенно чужого.',
        'Rudek can’t stand noise, especially other people’s.',
      ],
      [
        'Nie jestem *szczególnie* głodna, ale sernik to co innego.',
        'Я не особенно голодна, но чизкейк – другое дело.',
        'I’m not particularly hungry, but cheesecake is another matter.',
      ],
    ],
    [
      ['*szczególnie* dzisiaj', 'особенно сегодня', 'today of all days'],
      ['*szczególnie* polecam', 'особенно советую', 'I particularly recommend'],
    ]
  ),
  wartość: page(
    [
      'To, ile coś jest warte: w pieniądzach albo dla kogoś.',
      'То, сколько вещь стоит – в деньгах или для кого-то.',
      'How much something is worth, in money or to somebody.',
    ],
    [
      ['*wartość* mieszkania', 'стоимость квартиры', 'the value of a flat'],
      [
        'paczka o *wartości* stu złotych',
        'посылка стоимостью сто злотых',
        'a parcel worth a hundred zlotys',
      ],
      ['to ma dużą *wartość*', 'это очень ценно', 'that is very valuable'],
      ['rodzinne *wartości*', 'семейные ценности', 'family values'],
      [
        'kierować się *wartościami*',
        'руководствоваться своими ценностями',
        'to be guided by one’s values',
      ],
    ],
    [
      [
        'Proszę podać *wartość* przesyłki w formularzu.',
        'Укажите в бланке стоимость отправления.',
        'Please state the value of the parcel on the form.',
      ],
      [
        '*Wartość* odżywcza tej zupki jest skromniejsza niż jej opakowanie.',
        'Пищевая ценность этого супчика скромнее его упаковки.',
        'The nutritional value of this instant soup is humbler than its packaging.',
      ],
      [
        'Te zdjęcia mają dla mnie ogromną *wartość*.',
        'Эти фотографии для меня бесценны.',
        'These photos mean a great deal to me.',
      ],
    ],
    [
      ['*wartość* odżywcza', 'пищевая ценность', 'nutritional value'],
      ['poczucie własnej *wartości*', 'самооценка', 'self-esteem'],
    ],
    [
      '«Стоить» – kosztować или być wartym; а wartość – существительное «стоимость, ценность».',
      'Wartość is the noun “value”; “it costs” is kosztuje.',
    ]
  ),
  słodki: page(
    [
      'Smakuje jak cukier albo miód. O dziecku: miły i uroczy.',
      'По вкусу как сахар или мёд. О ребёнке – милый.',
      'Tasting like sugar or honey. Of a child: charming.',
    ],
    [
      ['*słodka* bułka', 'сладкая булочка', 'a sweet roll'],
      ['nie jem *słodkich* rzeczy', 'я не ем сладкого', 'I don’t eat sweet things'],
      ['mam ochotę na coś *słodkiego*', 'хочется чего-нибудь сладкого', 'I fancy something sweet'],
      ['*słodkie* kotki', 'милые котята', 'cute kittens'],
      ['spać *słodkim* snem', 'спать сладким сном', 'to sleep soundly'],
    ],
    [
      [
        'Ta papryka jest *słodka*, a ta obok bardzo ostra.',
        'Этот перец сладкий, а тот рядом очень острый.',
        'This pepper is sweet and the one beside it is very hot.',
      ],
      [
        'Szarlotka mówi, że nie ma za *słodkich* ciast, są tylko za małe kawy.',
        'Шарлотка говорит, что не бывает слишком сладких пирогов, бывает слишком мало кофе.',
        'Szarlotka says there’s no such thing as too sweet a cake, only too small a coffee.',
      ],
      [
        'Jaki *słodki* maluch, ile ma miesięcy?',
        'Какой милый малыш, сколько ему месяцев?',
        'What a sweet baby, how many months old?',
      ],
    ],
    [
      ['*słodka* tajemnica', 'маленький секрет', 'a sweet secret'],
      ['*słodka* woda', 'пресная вода', 'fresh water'],
    ],
    [
      'Słodka woda – это пресная вода, в реке или озере. Сладкая, с сахаром – woda z cukrem.',
      'Słodka woda is fresh water, as in a river or a lake, not water with sugar in it.',
    ]
  ),
  oddział: page(
    [
      'Część większej całości: banku, szpitala, wojska.',
      'Часть чего-то большего: банка, больницы, армии.',
      'A part of something bigger: a bank, a hospital, an army.',
    ],
    [
      ['*oddział* banku', 'отделение банка', 'a bank branch'],
      [
        'szukam najbliższego *oddziału*',
        'я ищу ближайшее отделение',
        'I’m looking for the nearest branch',
      ],
      [
        'leży na *oddziale* dziecięcym',
        'он лежит в детском отделении',
        'he is on the children’s ward',
      ],
      ['firma ma trzy *oddziały*', 'у фирмы три филиала', 'the firm has three branches'],
      ['godziny otwarcia *oddziałów*', 'часы работы отделений', 'branch opening hours'],
    ],
    [
      [
        'Na *oddziale* odwiedziny są od czternastej do dziewiętnastej.',
        'В отделении посещения с двух до семи.',
        'Visiting hours on the ward are from two to seven.',
      ],
      [
        'W naszym *oddziale* w Łodzi jest lepszy ekspres do kawy, więc wszyscy tam jeżdżą.',
        'В нашем лодзинском филиале кофемашина лучше, поэтому все туда ездят.',
        'Our Łódź branch has a better coffee machine, so everybody goes there.',
      ],
      [
        'Przed ratuszem maszerował *oddział* żołnierzy w strojach z dawnych czasów.',
        'Перед ратушей маршировал отряд солдат в старинной форме.',
        'A troop of soldiers in old-time uniforms was marching outside the town hall.',
      ],
    ],
    [
      ['*oddział* ratunkowy', 'приёмное отделение скорой помощи', 'the emergency department'],
      ['kierownik *oddziału*', 'управляющий отделением', 'a branch manager'],
    ],
    [
      'Приёмный покой в Польше – SOR, szpitalny oddział ratunkowy.',
      'The Polish emergency department is the SOR, szpitalny oddział ratunkowy.',
    ]
  ),
  obcy: page(
    [
      'Taki, którego nie znasz, albo z innego kraju.',
      'Незнакомый тебе или из другой страны.',
      'Unknown to you, or from another country.',
    ],
    [
      ['język *obcy*', 'иностранный язык', 'a foreign language'],
      ['*obcy* człowiek', 'незнакомый человек', 'a stranger'],
      ['nie otwieraj drzwi *obcym*', 'не открывай дверь чужим', 'don’t open the door to strangers'],
      ['w *obcym* mieście', 'в чужом городе', 'in a strange town'],
      ['znam dwa języki *obce*', 'я знаю два иностранных языка', 'I know two foreign languages'],
    ],
    [
      [
        'Ile języków *obcych* mam wpisać do życiorysu: trzy czy te prawdziwe?',
        'Сколько иностранных языков вписать в резюме: три или настоящие?',
        'How many foreign languages should I put on my CV: three, or the real ones?',
      ],
      [
        'W *obcym* mieście zawsze najpierw szukam piekarni.',
        'В чужом городе я всегда первым делом ищу пекарню.',
        'In a strange town the first thing I look for is a bakery.',
      ],
      [
        'Kot Bociany boi się *obcych* i chowa się do walizki.',
        'Кот Бочаны боится чужих и прячется в чемодан.',
        'Bociana’s cat is shy of strangers and hides in a suitcase.',
      ],
    ],
    [
      ['*obce* słowo', 'иностранное слово', 'a foreign word'],
      ['ciało *obce*', 'инородное тело', 'a foreign body'],
    ],
    [
      '«Чужая вещь» – cudza: cudzy telefon. Obcy – незнакомый или иностранный.',
      'Somebody else’s thing is cudzy; obcy means unknown or foreign.',
    ]
  ),
  wymyślić: page(
    [
      'Stworzyć w głowie coś, czego jeszcze nie było.',
      'Создать в голове то, чего раньше не было.',
      'To create in your head something that wasn’t there before.',
    ],
    [
      ['*wymyślić* plan', 'придумать план', 'to come up with a plan'],
      ['*wymyśl* coś', 'придумай что-нибудь', 'think of something'],
      ['kto to *wymyślił*?', 'кто это придумал?', 'whose idea was that?'],
      [
        '*wymyślała* bajki dla dzieci',
        'она придумывала сказки для детей',
        'she made up stories for the children',
      ],
      [
        'ciągle *wymyślasz* wymówki',
        'ты вечно выдумываешь отговорки',
        'you keep making up excuses',
      ],
    ],
    [
      [
        'Musimy *wymyślić* nazwę dla zespołu przed sobotą.',
        'До субботы нам надо придумать название группы.',
        'We have to come up with a name for the band before Saturday.',
      ],
      [
        'Szarlotka *wymyśliła* ciasto z ogórkiem i nikt nie chce być pierwszy.',
        'Шарлотка придумала пирог с огурцом, и никто не хочет пробовать первым.',
        'Szarlotka has invented a cucumber cake and nobody wants to go first.',
      ],
      [
        'Teodor co tydzień *wymyśla* nowy system układania skarpetek.',
        'Теодор каждую неделю придумывает новую систему раскладки носков.',
        'Teodor devises a new sock-sorting system every week.',
      ],
    ],
    [
      ['*wymyślić* rozwiązanie', 'придумать решение', 'to find a solution'],
      ['*wymyślać* komuś', 'ругать кого-то', 'to call somebody names'],
    ]
  ),
  zgodnie: page(
    [
      'Tak jak coś każe albo mówi. Też: bez kłótni.',
      'Так, как велит правило или документ. Ещё – без ссор.',
      'As a rule or a document says. Also: without quarrelling.',
    ],
    [
      ['*zgodnie* z prawem', 'по закону', 'in accordance with the law'],
      ['*zgodnie* z planem', 'по плану', 'according to plan'],
      ['*zgodnie* z obietnicą', 'как обещано', 'as promised'],
      ['żyją *zgodnie*', 'они живут дружно', 'they live in harmony'],
      ['wszyscy *zgodnie* twierdzą', 'все в один голос утверждают', 'everyone agrees'],
    ],
    [
      [
        'Pociąg przyjechał *zgodnie* z rozkładem, aż ludzie bili brawo.',
        'Поезд пришёл по расписанию, и люди даже зааплодировали.',
        'The train arrived on time and people actually applauded.',
      ],
      [
        '*Zgodnie* z przepisem ciasto rośnie godzinę w ciepłym miejscu.',
        'По рецепту тесто подходит час в тёплом месте.',
        'According to the recipe the dough rises for an hour somewhere warm.',
      ],
      [
        'Rodzeństwo *zgodnie* powiedziało, że wazon stłukł się sam.',
        'Брат с сестрой дружно заявили, что ваза разбилась сама.',
        'The brother and sister agreed that the vase had broken by itself.',
      ],
    ],
    [
      ['*zgodnie* z przepisami', 'по правилам', 'according to the regulations'],
      ['*zgodnie* z prawdą', 'правдиво', 'truthfully'],
    ],
    [
      '«Согласно чему-то» – zgodnie z и творительный: zgodnie z umową.',
      '“According to” here is zgodnie z plus instrumental: zgodnie z umową.',
    ]
  ),
  wyraźnie: page(
    [
      'Tak, że łatwo usłyszeć, zobaczyć albo zrozumieć.',
      'Так, что легко услышать, увидеть или понять.',
      'So that it is easy to hear, see or understand.',
    ],
    [
      ['mówić *wyraźnie*', 'говорить чётко', 'to speak clearly'],
      ['pisz *wyraźnie*', 'пиши разборчиво', 'write legibly'],
      ['*wyraźnie* widać', 'ясно видно', 'it’s plain to see'],
      ['jest *wyraźnie* zmęczony', 'он явно устал', 'he is visibly tired'],
      [
        '*wyraźnie* mówiłam: bez cebuli',
        'я же ясно сказала: без лука',
        'I distinctly said no onion',
      ],
    ],
    [
      [
        'Proszę *wyraźnie* wpisać nazwisko w formularzu.',
        'Разборчиво впишите фамилию в бланк.',
        'Please write your surname clearly on the form.',
      ],
      [
        'Kot *wyraźnie* czeka na kolację, choć jadł przed chwilą.',
        'Кот явно ждёт ужина, хотя только что ел.',
        'The cat is clearly waiting for supper although it has just eaten.',
      ],
      [
        'Bez okularów nie widzę *wyraźnie* numeru autobusu.',
        'Без очков я не различаю номер автобуса.',
        'Without my glasses I can’t make out the bus number.',
      ],
    ],
    [
      ['*wyraźnie* lepiej', 'заметно лучше', 'noticeably better'],
      ['*wyraźnie* powiedzieć', 'прямо сказать', 'to say in so many words'],
    ]
  ),
  morderstwo: page(
    [
      'Celowe zabicie człowieka. Częste słowo w kryminałach.',
      'Умышленное убийство человека. Частое слово в детективах.',
      'The deliberate killing of a person. A common word in crime novels.',
    ],
    [
      ['popełnić *morderstwo*', 'совершить убийство', 'to commit murder'],
      [
        'śledztwo w sprawie *morderstwa*',
        'следствие по делу об убийстве',
        'a murder investigation',
      ],
      ['film o *morderstwie*', 'фильм об убийстве', 'a film about a murder'],
      ['seria *morderstw*', 'серия убийств', 'a series of murders'],
      ['oskarżony o *morderstwo*', 'обвиняемый в убийстве', 'charged with murder'],
    ],
    [
      [
        'Detektyw przez cały film bada *morderstwo* w starym hotelu.',
        'Весь фильм детектив расследует убийство в старой гостинице.',
        'The detective spends the whole film investigating a murder in an old hotel.',
      ],
      [
        'To powieść o *morderstwie* w małym mieście.',
        'Это роман об убийстве в маленьком городе.',
        'It’s a novel about a murder in a small town.',
      ],
      [
        'Sąd rozpatruje sprawę o *morderstwo* od dwóch lat.',
        'Суд уже два года рассматривает дело об убийстве.',
        'The court has been hearing the murder case for two years.',
      ],
    ],
    [
      ['narzędzie *morderstwa*', 'орудие убийства', 'a murder weapon'],
      ['miejsce *morderstwa*', 'место убийства', 'a murder scene'],
    ]
  ),
  wezwać: page(
    [
      'Poprosić kogoś, żeby przyszedł, zwłaszcza w pilnej sprawie.',
      'Попросить кого-то прийти, особенно по срочному делу.',
      'To ask somebody to come, especially urgently.',
    ],
    [
      ['*wezwać* pogotowie', 'вызвать скорую', 'to call an ambulance'],
      ['*wezwij* pomoc', 'позови на помощь', 'call for help'],
      ['urząd *wzywa* do zapłaty', 'ведомство требует оплаты', 'the office demands payment'],
      ['szef *wezwał* mnie do siebie', 'шеф вызвал меня к себе', 'the boss called me in'],
      [
        '*wzywali* windę trzy razy',
        'они вызывали лифт три раза',
        'they called the lift three times',
      ],
    ],
    [
      [
        'Proszę *wezwać* karetkę i podać dokładny adres.',
        'Вызовите скорую и назовите точный адрес.',
        'Call an ambulance and give the exact address.',
      ],
      [
        'Urząd *wzywa* mnie w poniedziałek w sprawie, o której dawno zapomniałam.',
        'Ведомство вызывает меня в понедельник по делу, о котором я давно забыла.',
        'The office has summoned me on Monday about something I forgot long ago.',
      ],
      [
        'Kiedy w domu pojawia się pająk, *wzywamy* babcię.',
        'Когда в доме появляется паук, мы зовём бабушку.',
        'When a spider appears in the house, we call for Grandma.',
      ],
    ],
    [
      ['*wezwać* na świadka', 'вызвать свидетелем', 'to call as a witness'],
      ['*wzywać* do ciszy', 'призывать к тишине', 'to call for silence'],
    ],
    [
      'Чувства и последствия «вызывают» иначе: to budzi wątpliwości, lek wywołał wysypkę. А wezwać – позвать: wezwać lekarza.',
      'To raise doubts is budzić wątpliwości, to cause a rash is wywołać wysypkę. Wezwać is to call somebody out: wezwać lekarza.',
    ]
  ),
  wsparcie: page(
    [
      'Pomoc i dobre słowo, kiedy komuś jest trudno.',
      'Помощь и доброе слово, когда человеку трудно.',
      'Help and kind words when somebody is having a hard time.',
    ],
    [
      ['dać komuś *wsparcie*', 'оказать поддержку', 'to give support'],
      ['szukać *wsparcia*', 'искать поддержки', 'to look for support'],
      ['dzięki *wsparciu* rodziny', 'благодаря поддержке семьи', 'thanks to the family’s support'],
      ['ze *wsparciem* przyjaciół', 'при поддержке друзей', 'with friends’ support'],
      ['liczyć na *wsparcie*', 'рассчитывать на поддержку', 'to count on support'],
    ],
    [
      [
        'Dzięki za *wsparcie*, bez ciebie nie dałbym rady z tą przeprowadzką.',
        'Спасибо за поддержку, без тебя я бы не справился с переездом.',
        'Thanks for your support, I couldn’t have managed the move without you.',
      ],
      [
        'Pomoc techniczna obiecała *wsparcie* i włączyła mi melodię na czterdzieści minut.',
        'Техподдержка обещала помочь и включила мне музыку на сорок минут.',
        'Tech support promised help and played me a tune for forty minutes.',
      ],
      [
        'Mam duże *wsparcie* od szefowej, zwłaszcza w piątki.',
        'Начальница меня очень поддерживает, особенно по пятницам.',
        'My boss is very supportive, especially on Fridays.',
      ],
    ],
    [
      ['*wsparcie* finansowe', 'финансовая поддержка', 'financial support'],
      ['*wsparcie* techniczne', 'техническая поддержка', 'technical support'],
    ]
  ),
  jakikolwiek: page(
    [
      'Obojętnie który, wszystko jedno jaki.',
      'Всё равно какой, любой из возможных.',
      'No matter which one, any at all.',
    ],
    [
      ['weź *jakikolwiek* kubek', 'возьми любую кружку', 'take any mug'],
      ['bez *jakiegokolwiek* powodu', 'без всякой причины', 'for no reason whatsoever'],
      [
        'czy są *jakiekolwiek* bilety na dziś?',
        'есть ли хоть какие-нибудь билеты на сегодня?',
        'are there any tickets at all for today?',
      ],
      ['w *jakiejkolwiek* sprawie', 'по любому вопросу', 'about anything at all'],
      [
        'porozmawiać z *jakimkolwiek* lekarzem',
        'поговорить с любым врачом',
        'to talk to any doctor',
      ],
    ],
    [
      [
        'Proszę dzwonić w *jakiejkolwiek* sprawie, nawet w niedzielę.',
        'Звоните по любому вопросу, даже в воскресенье.',
        'Please ring about anything at all, even on a Sunday.',
      ],
      [
        'Teodor przed zakupem *jakiegokolwiek* sprzętu czyta trzydzieści opinii.',
        'Перед покупкой любой техники Теодор читает тридцать отзывов.',
        'Before buying any piece of kit Teodor reads thirty reviews.',
      ],
      [
        'Daj mi *jakąkolwiek* gazetę, muszę wytrzeć okna.',
        'Дай мне любую газету, надо протереть окна.',
        'Give me any old newspaper, I need to wipe the windows.',
      ],
    ],
    [
      ['w *jakikolwiek* sposób', 'каким бы то ни было способом', 'in any way at all'],
      ['bez *jakichkolwiek* wątpliwości', 'без всяких сомнений', 'without any doubt'],
    ],
    [
      'С отрицанием обычно żaden: «нет никакой идеи» – nie mam żadnego pomysłu. Jakikolwiek – «любой», «хоть какой-нибудь».',
      'After a negative Poles usually say żaden: nie mam żadnego pomysłu. Jakikolwiek is “any at all”.',
    ]
  ),
  niebezpieczny: page(
    [
      'Taki, który może zrobić komuś krzywdę.',
      'Такой, что может причинить вред.',
      'Able to do somebody harm.',
    ],
    [
      ['*niebezpieczny* zakręt', 'опасный поворот', 'a dangerous bend'],
      ['*niebezpieczna* sytuacja', 'опасная ситуация', 'a dangerous situation'],
      [
        'bawić się *niebezpiecznymi* przedmiotami',
        'играть с опасными предметами',
        'to play with dangerous objects',
      ],
      [
        'nie ma tu nic *niebezpiecznego*',
        'здесь нет ничего опасного',
        'there’s nothing dangerous here',
      ],
      ['unikać *niebezpiecznych* miejsc', 'избегать опасных мест', 'to avoid dangerous places'],
    ],
    [
      [
        'Uwaga, to *niebezpieczne* skrzyżowanie, kierowcy rzadko patrzą w prawo.',
        'Осторожно, это опасный перекрёсток: водители редко смотрят направо.',
        'Careful, this is a dangerous junction; drivers rarely look right.',
      ],
      [
        'Gotowanie nie jest *niebezpieczne*, chyba że robi to mój brat.',
        'Готовить не опасно, если только этим не занят мой брат.',
        'Cooking isn’t dangerous, unless my brother is doing it.',
      ],
      [
        'Ładowarka, która się mocno grzeje, może być *niebezpieczna*.',
        'Зарядка, которая сильно греется, может быть опасной.',
        'A charger that gets very hot can be dangerous.',
      ],
    ],
    [
      ['*niebezpieczny* dla zdrowia', 'опасный для здоровья', 'dangerous to health'],
      ['bardzo *niebezpieczny*', 'очень опасный', 'very dangerous'],
    ]
  ),
  powodzenie: page(
    [
      'Kiedy coś się udaje. „Powodzenia!” to życzenie szczęścia.',
      'Когда что-то удаётся. „Powodzenia!” – это пожелание удачи.',
      'When something works out. Powodzenia! means good luck.',
    ],
    [
      ['*powodzenia*!', 'удачи!', 'good luck!'],
      ['z *powodzeniem*', 'успешно', 'successfully'],
      ['*powodzenie* całej akcji', 'успех всего дела', 'the success of the whole campaign'],
      [
        'dzięki *powodzeniu* pierwszej książki',
        'благодаря успеху первой книги',
        'thanks to the success of the first book',
      ],
      ['szanse na *powodzenie*', 'шансы на успех', 'chances of success'],
      ['życzyć komuś *powodzenia*', 'желать удачи', 'to wish somebody luck'],
    ],
    [
      [
        'Ten stół z *powodzeniem* pomieści osiem osób.',
        'За этим столом свободно поместятся восемь человек.',
        'This table will easily seat eight.',
      ],
      [
        'Film cieszył się takim *powodzeniem*, że zabrakło biletów.',
        'Фильм имел такой успех, что билетов не хватило.',
        'The film was such a success that tickets ran out.',
      ],
      [
        'Karolina życzy słuchaczom *powodzenia*, a potem sama szuka kluczy do studia.',
        'Каролина желает слушателям удачи, а потом сама ищет ключи от студии.',
        'Karolina wishes the listeners luck and then hunts for the studio keys herself.',
      ],
    ],
    [
      ['cieszyć się *powodzeniem*', 'пользоваться успехом', 'to be popular'],
      ['ma *powodzenie* u kobiet', 'он пользуется успехом у женщин', 'he is popular with women'],
    ],
    [
      '«Удачи!» – powodzenia, в родительном: так сокращают życzę powodzenia.',
      '“Good luck” is powodzenia, in the genitive, short for życzę powodzenia.',
    ]
  ),
  szczerze: page(
    [
      'Tak, jak naprawdę myślisz i czujesz.',
      'Так, как на самом деле думаешь и чувствуешь.',
      'Saying what you really think and feel.',
    ],
    [
      ['*szczerze* mówiąc', 'честно говоря', 'to be honest'],
      ['powiedz *szczerze*', 'скажи честно', 'tell me honestly'],
      ['*szczerze* się cieszę', 'я искренне рад', 'I’m really glad'],
      ['*szczerze* współczuję', 'искренне сочувствую', 'I really feel for you'],
      ['*szczerze* polecam', 'от души советую', 'I warmly recommend it'],
    ],
    [
      [
        '*Szczerze* mówiąc, wolałbym zostać dziś w domu.',
        'Честно говоря, я бы лучше остался сегодня дома.',
        'To be honest, I’d rather stay in today.',
      ],
      [
        '*Szczerze* dziękuję za pomoc przy wniosku.',
        'Искренне благодарю за помощь с заявлением.',
        'Thank you sincerely for your help with the application.',
      ],
      [
        'Zapytała, jak mi smakuje, a ja odpowiedziałem *szczerze*. Teraz gotuję sam.',
        'Она спросила, вкусно ли, а я ответил честно. Теперь готовлю сам.',
        'She asked how I liked it and I answered honestly. Now I cook for myself.',
      ],
    ],
    [
      ['*szczerze* powiedziawszy', 'по правде говоря', 'truth be told'],
      ['śmiać się *szczerze*', 'смеяться от души', 'to laugh heartily'],
    ]
  ),
  przyjaciółka: page(
    [
      'Bliska koleżanka, której ufasz i mówisz prawie wszystko.',
      'Близкая подруга, которой доверяешь почти всё.',
      'A close friend you trust with almost everything.',
    ],
    [
      ['najlepsza *przyjaciółka*', 'лучшая подруга', 'a best friend'],
      ['mieszkam u *przyjaciółki*', 'я живу у подруги', 'I’m staying with a friend'],
      [
        'moje *przyjaciółki* ze studiów',
        'мои подруги по университету',
        'my friends from university',
      ],
      [
        'byłam w kinie z *przyjaciółką*',
        'я была в кино с подругой',
        'I went to the cinema with a friend',
      ],
      ['kupiłam *przyjaciółce* kubek', 'я купила подруге кружку', 'I bought my friend a mug'],
    ],
    [
      [
        '*Przyjaciółka* przyszła z lodami, zanim zdążyłam skończyć zdanie.',
        'Подруга примчалась с мороженым раньше, чем я договорила фразу.',
        'My friend turned up with ice cream before I had finished the sentence.',
      ],
      [
        'Z *przyjaciółkami* spotykamy się w każdy pierwszy czwartek miesiąca.',
        'С подругами мы встречаемся в первый четверг каждого месяца.',
        'My friends and I meet on the first Thursday of every month.',
      ],
      [
        'Bociana ma *przyjaciółkę*, która potrafi słuchać jej prób z uśmiechem.',
        'У Бочаны есть подруга, способная слушать её репетиции с улыбкой.',
        'Bociana has a friend who can listen to her rehearsals with a smile.',
      ],
    ],
    [
      ['serdeczna *przyjaciółka*', 'задушевная подруга', 'a dear friend'],
      ['*przyjaciółka* z dzieciństwa', 'подруга детства', 'a childhood friend'],
    ],
    [
      'Просто знакомая, коллега – koleżanka; przyjaciółka – только по-настоящему близкая.',
      'An ordinary friend or colleague is koleżanka; przyjaciółka is a close one.',
    ]
  ),
  śmieszny: page(
    [
      'Taki, że chce się śmiać.',
      'Такой, что хочется смеяться.',
      'Such that it makes you want to laugh.',
    ],
    [
      ['*śmieszna* historia', 'смешная история', 'a funny story'],
      [
        'opowiadać o *śmiesznych* sytuacjach',
        'рассказывать о смешных случаях',
        'to talk about funny situations',
      ],
      ['za *śmieszną* cenę', 'за смешную цену', 'at a ridiculously low price'],
      ['to nie jest *śmieszne*', 'это не смешно', 'that isn’t funny'],
      ['nie bądź *śmieszny*', 'не смеши меня', 'don’t be ridiculous'],
    ],
    [
      [
        'Opowiedz coś *śmiesznego*, bo ta kolejka się nie rusza.',
        'Расскажи что-нибудь смешное, а то очередь не двигается.',
        'Tell me something funny, this queue isn’t moving.',
      ],
      [
        'Profesor nosi *śmieszną* czapkę z pomponem i przynajmniej jest mu ciepło.',
        'Профессор носит смешную шапку с помпоном, и ему хотя бы тепло.',
        'The professor wears a funny bobble hat and at least he’s warm.',
      ],
      [
        'Kupiłam ten stół za *śmieszne* pieniądze na targu.',
        'Я купила этот стол на рынке за копейки.',
        'I bought this table at the market for next to nothing.',
      ],
    ],
    [
      ['*śmieszne* pieniądze', 'смешные деньги, копейки', 'next to no money'],
      ['*śmieszna* sprawa', 'забавное дело', 'a funny thing'],
    ]
  ),
  fajnie: page(
    [
      'Potocznie: dobrze, miło, przyjemnie.',
      'Разговорное: хорошо, мило, приятно.',
      'Colloquial: good, nice, pleasant.',
    ],
    [
      ['*fajnie*, że dzwonisz', 'здорово, что ты звонишь', 'great that you called'],
      ['było *fajnie*', 'было классно', 'it was great'],
      ['*fajnie* wyglądasz', 'отлично выглядишь', 'you look nice'],
      [
        '*fajnie* by było pojechać nad morze',
        'было бы здорово съездить на море',
        'it would be lovely to go to the seaside',
      ],
      ['u was jest *fajnie*', 'у вас классно', 'it’s nice at your place'],
    ],
    [
      [
        '*Fajnie* się z tobą gada, ale mój autobus właśnie odjeżdża.',
        'С тобой здорово болтать, но мой автобус уже отходит.',
        'It’s great chatting with you, but my bus is just leaving.',
      ],
      [
        '*Fajnie*, że naprawiłeś kran, teraz kapie tylko z sufitu.',
        'Здорово, что кран починен: теперь капает только с потолка.',
        'Great that you’ve fixed the tap, now it only drips from the ceiling.',
      ],
      [
        'Na działce jest *fajnie*, dopóki nie trzeba kosić.',
        'На даче здорово, пока не надо косить.',
        'The allotment is lovely until the grass needs cutting.',
      ],
    ],
    [
      ['*fajnie* jest', 'здорово', 'it’s nice'],
      ['byłoby *fajnie*', 'было бы здорово', 'it would be great'],
    ],
    [
      'Слово разговорное: в официальном письме пишут miło или dobrze.',
      'It’s colloquial; in a formal letter write miło or dobrze.',
    ]
  ),
  kłopot: page(
    [
      'Coś, co utrudnia życie i co trzeba rozwiązać.',
      'То, что осложняет жизнь и требует решения.',
      'Something that makes life harder and has to be sorted out.',
    ],
    [
      ['nie ma *kłopotu*', 'нет проблем', 'no trouble'],
      ['sprawiać *kłopot*', 'доставлять хлопоты', 'to cause trouble'],
      ['wpaść w *kłopoty*', 'попасть в неприятности', 'to get into trouble'],
      ['być w *kłopocie*', 'быть в затруднении', 'to be in a fix'],
      ['mam dość tych *kłopotów*', 'надоели мне эти проблемы', 'I’ve had enough of these problems'],
    ],
    [
      [
        'Przepraszam za *kłopot*, czy mogę zostawić u pani paczkę?',
        'Извините за беспокойство, можно оставить у вас посылку?',
        'Sorry to bother you, may I leave a parcel with you?',
      ],
      [
        'Mam *kłopoty* z zasypianiem, więc czytam instrukcję pralki.',
        'У меня проблемы с засыпанием, поэтому я читаю инструкцию к стиралке.',
        'I have trouble falling asleep, so I read the washing machine manual.',
      ],
      [
        'Szczeniak to sama radość i sto drobnych *kłopotów*.',
        'Щенок – это сплошная радость и сотня мелких хлопот.',
        'A puppy is pure joy and a hundred small problems.',
      ],
    ],
    [
      ['*kłopoty* z pamięcią', 'проблемы с памятью', 'memory trouble'],
      ['narobić komuś *kłopotu*', 'доставить кому-то хлопот', 'to put somebody to trouble'],
    ]
  ),
  dbać: page(
    [
      'Robić tak, żeby komuś albo czemuś było dobrze.',
      'Делать так, чтобы кому-то или чему-то было хорошо.',
      'To act so that somebody or something stays well.',
    ],
    [
      ['*dbać* o zdrowie', 'заботиться о здоровье', 'to look after your health'],
      ['*dbaj* o siebie', 'береги себя', 'take care of yourself'],
      ['nie *dbała* o porządek', 'она не следила за порядком', 'she didn’t care about tidiness'],
      ['*zadbamy* o wszystko', 'мы обо всём позаботимся', 'we’ll see to everything'],
      ['bardzo *dba* o dłonie', 'он очень следит за руками', 'he takes great care of his hands'],
    ],
    [
      [
        'Proszę *zadbać* o bilet wcześniej, bo w kasie bywają kolejki.',
        'Позаботьтесь о билете заранее, в кассе бывают очереди.',
        'Get your ticket in advance, there can be queues at the counter.',
      ],
      [
        'Dzejson *dba* o brodę bardziej niż o rośliny, i to widać po roślinach.',
        'Джейсон заботится о бороде больше, чем о цветах, и это видно по цветам.',
        'Dzejson takes more care of his beard than of his plants, and the plants show it.',
      ],
      [
        'Administracja *dba* o podwórko, więc ławki są zawsze pomalowane.',
        'Управляющая компания следит за двором, поэтому лавочки всегда покрашены.',
        'The management looks after the yard, so the benches are always painted.',
      ],
    ],
    [
      ['*dbać* o linię', 'следить за фигурой', 'to watch your figure'],
      ['*dbać* o środowisko', 'заботиться об окружающей среде', 'to care for the environment'],
    ],
    [
      'Заботиться о ком-то – dbać o и винительный: o dzieci, o zdrowie.',
      'To care for is dbać o plus accusative: o dzieci, o zdrowie.',
    ]
  ),
  maj: page(
    [
      'Piąty miesiąc roku, po kwietniu, przed czerwcem.',
      'Пятый месяц года, после апреля и перед июнем.',
      'The fifth month of the year, between April and June.',
    ],
    [
      ['w *maju*', 'в мае', 'in May'],
      ['trzeci *maja*', 'третье мая', 'the third of May'],
      ['od *maja* do września', 'с мая по сентябрь', 'from May to September'],
      [
        'przed długim weekendem w *maju*',
        'перед майскими выходными',
        'before the May long weekend',
      ],
      ['żegnamy się z *majem*', 'прощаемся с маем', 'we say goodbye to May'],
      ['ten *maj* był zimny', 'этот май был холодным', 'this May was cold'],
    ],
    [
      [
        'Trzeciego *maja* obchodzimy rocznicę pierwszej polskiej konstytucji.',
        'Третьего мая отмечают годовщину первой польской конституции.',
        'On the third of May Poland marks the anniversary of its first constitution.',
      ],
      [
        'W majówkę, czyli na początku *maja*, cała Polska wyjeżdża naraz.',
        'На майские, то есть в начале мая, вся Польша уезжает разом.',
        'For the majówka, at the start of May, the whole of Poland leaves town at once.',
      ],
      [
        'Ślub mamy w *maju*, a sukienka jeszcze się szyje.',
        'Свадьба у нас в мае, а платье ещё шьётся.',
        'Our wedding is in May and the dress is still being made.',
      ],
    ],
    [
      ['pierwszy *maja*', 'первое мая', 'the first of May'],
      ['święto trzeciego *maja*', 'праздник Третьего мая', 'the Third of May holiday'],
    ]
  ),
  obóz: page(
    [
      'Wyjazd, na którym mieszka się w namiotach albo domkach.',
      'Выезд, где живут в палатках или домиках.',
      'A trip where people live in tents or cabins.',
    ],
    [
      ['*obóz* harcerski', 'скаутский лагерь', 'a scout camp'],
      ['jechać na *obóz*', 'ехать в лагерь', 'to go to camp'],
      ['na *obozie* sportowym', 'в спортивном лагере', 'at a sports camp'],
      ['wróciła z *obozu*', 'она вернулась из лагеря', 'she is back from camp'],
      [
        'przed *obozem* trzeba iść do lekarza',
        'перед лагерем нужно сходить к врачу',
        'you need to see a doctor before camp',
      ],
    ],
    [
      [
        'Po *obozie* wszystkie ubrania pachną dymem przez miesiąc.',
        'После лагеря вся одежда месяц пахнет дымом.',
        'After camp all the clothes smell of smoke for a month.',
      ],
      [
        'Nasz klub organizuje *obóz* narciarski w Zakopanem.',
        'Наш клуб организует лыжный лагерь в Закопане.',
        'Our club is organising a ski camp in Zakopane.',
      ],
      [
        'Zwiedziliśmy muzeum na terenie dawnego *obozu* i długo milczeliśmy.',
        'Мы посетили музей на месте бывшего лагеря и долго молчали.',
        'We visited the museum on the site of a former camp and were silent for a long time.',
      ],
    ],
    [
      ['*obóz* językowy', 'языковой лагерь', 'a language camp'],
      ['rozbić *obóz*', 'разбить лагерь', 'to pitch camp'],
    ]
  ),
  prawy: page(
    [
      'Po tej stronie, co ręka, którą większość ludzi pisze.',
      'С той стороны, где рука, которой пишет большинство.',
      'On the side of the hand most people write with.',
    ],
    [
      ['*prawa* ręka', 'правая рука', 'the right hand'],
      ['po *prawej* stronie', 'справа', 'on the right-hand side'],
      ['skręć w *prawą* uliczkę', 'сверни в улочку направо', 'turn into the street on the right'],
      ['boli mnie *prawe* kolano', 'у меня болит правое колено', 'my right knee hurts'],
      ['na *prawym* brzegu Wisły', 'на правом берегу Вислы', 'on the right bank of the Vistula'],
    ],
    [
      [
        'Toaleta jest po *prawej* stronie, za schodami.',
        'Туалет справа, за лестницей.',
        'The toilet is on the right, past the stairs.',
      ],
      [
        'Jestem *prawą* ręką szefowej, zwłaszcza gdy trzeba zanieść paczkę.',
        'Я правая рука начальницы, особенно когда надо отнести посылку.',
        'I’m the boss’s right hand, especially when a parcel needs carrying.',
      ],
      [
        'Włożyłam lewy but na *prawą* nogę i przeszłam tak pół osiedla.',
        'Я надела левый ботинок на правую ногу и прошла так полрайона.',
        'I put my left shoe on my right foot and walked half the estate like that.',
      ],
    ],
    [
      ['*prawa* ręka szefa', 'правая рука начальника', 'the boss’s right hand'],
      ['*prawy* pas', 'правая полоса', 'the right-hand lane'],
    ],
    [
      '«Направо» – w prawo, «справа» – po prawej.',
      '“To the right” is w prawo, “on the right” is po prawej.',
    ]
  ),
  jazda: page(
    [
      'Poruszanie się autem, rowerem albo konno.',
      'Движение на машине, велосипеде или верхом.',
      'Moving by car, by bike or on horseback.',
    ],
    [
      ['nauka *jazdy*', 'обучение вождению', 'driving lessons'],
      [
        'zakochać się w *jeździe* konnej',
        'влюбиться в верховую езду',
        'to fall in love with horse riding',
      ],
      ['*jazda* na rowerze', 'езда на велосипеде', 'cycling'],
      ['po godzinie *jazdy*', 'после часа езды', 'after an hour’s ride'],
      [
        'za szybką *jazdę* dostał mandat',
        'за быструю езду его оштрафовали',
        'he was fined for speeding',
      ],
      ['rozkład *jazdy*', 'расписание', 'a timetable'],
    ],
    [
      [
        'Mam dziś pierwszą lekcję *jazdy*, więc proszę uważać na ulicach.',
        'У меня сегодня первый урок вождения, так что будьте осторожны на улицах.',
        'I have my first driving lesson today, so watch out on the streets.',
      ],
      [
        '*Jazda* na łyżwach wygląda łatwo z kawiarni przy lodowisku.',
        'Катание на коньках выглядит простым из кафе у катка.',
        'Skating looks easy from the café by the rink.',
      ],
      [
        'W czasie *jazdy* nie wolno rozmawiać z kierowcą.',
        'Во время движения нельзя разговаривать с водителем.',
        'Don’t talk to the driver while the bus is moving.',
      ],
    ],
    [
      ['prawo *jazdy*', 'водительские права', 'a driving licence'],
      ['*jazda* na gapę', 'езда зайцем', 'travelling without a ticket'],
    ],
    [
      '«Поездка» в другой город – podróż или wycieczka; jazda – сама езда.',
      'A trip is podróż or wycieczka; jazda is the act of riding or driving.',
    ]
  ),
  klucz: page(
    [
      'Mały kawałek metalu, którym otwiera się zamek.',
      'Маленькая металлическая вещь, которой открывают замок.',
      'A small piece of metal that opens a lock.',
    ],
    [
      ['*klucz* do piwnicy', 'ключ от подвала', 'the cellar key'],
      ['nie mam *klucza*', 'у меня нет ключа', 'I haven’t got the key'],
      ['zamknąć na *klucz*', 'запереть на ключ', 'to lock'],
      ['pęk *kluczy*', 'связка ключей', 'a bunch of keys'],
      [
        'odkręcić śrubę *kluczem*',
        'открутить болт гаечным ключом',
        'to undo a bolt with a spanner',
      ],
    ],
    [
      [
        'Zostawiam *klucze* u sąsiadki, żeby podlała kwiaty.',
        'Я оставляю ключи соседке, чтобы она полила цветы.',
        'I’m leaving the keys with my neighbour so she can water the plants.',
      ],
      [
        'Teodor ma zapasowy *klucz* do zapasowego pudełka z zapasowymi kluczami.',
        'У Теодора есть запасной ключ от запасной коробки с запасными ключами.',
        'Teodor has a spare key to the spare box of spare keys.',
      ],
      [
        'Proszę oddać *klucz* w recepcji przed jedenastą.',
        'Сдайте, пожалуйста, ключ на ресепшен до одиннадцати.',
        'Please hand the key in at reception before eleven.',
      ],
    ],
    [
      ['*klucz* francuski', 'разводной ключ', 'an adjustable spanner'],
      ['*klucz* do sukcesu', 'ключ к успеху', 'the key to success'],
    ],
    [
      'Ключ от чего-то – обычно klucz do: klucz do mieszkania.',
      'A key to something is usually klucz do: klucz do mieszkania.',
    ]
  ),
  opieka: page(
    [
      'Kiedy pilnujesz kogoś i pomagasz mu, bo sam nie da rady.',
      'Когда за кем-то присматривают и помогают, потому что сам не справится.',
      'Looking after somebody who can’t manage alone.',
    ],
    [
      ['*opieka* zdrowotna', 'здравоохранение', 'health care'],
      ['potrzebować *opieki*', 'нуждаться в уходе', 'to need care'],
      ['pod *opieką* lekarza', 'под наблюдением врача', 'under a doctor’s care'],
      ['otoczyć kogoś *opieką*', 'окружить заботой', 'to take good care of somebody'],
      ['dziękujemy za *opiekę*', 'спасибо за заботу', 'thank you for looking after us'],
    ],
    [
      [
        'Małe dziecko może wyjść na ulicę tylko pod *opieką* kogoś starszego.',
        'Маленький ребёнок может выходить на улицу только под присмотром кого-то старше.',
        'A small child may only go out on the street with somebody older looking after them.',
      ],
      [
        'Babcia potrzebuje *opieki*, więc w weekendy jeździmy do niej na zmianę.',
        'Бабушке нужен уход, поэтому по выходным мы ездим к ней по очереди.',
        'Grandma needs looking after, so we take turns visiting her at weekends.',
      ],
      [
        'Wziąłem *opiekę* na dziecko i od rana budujemy zamek z koców.',
        'Я взял день по уходу за ребёнком, и мы с утра строим замок из одеял.',
        'I took a day off to look after my child, and we’ve been building a blanket castle all morning.',
      ],
    ],
    [
      ['*opieka* nad dzieckiem', 'уход за ребёнком', 'childcare'],
      ['podstawowa *opieka* zdrowotna', 'первичная медицинская помощь', 'primary health care'],
    ],
    [
      'Уход за кем-то – opieka nad и творительный: opieka nad babcią.',
      'Care of somebody is opieka nad plus instrumental: opieka nad babcią.',
    ]
  ),
  babcia: page(
    ['Mama taty albo mamy.', 'Мать отца или матери.', 'Your father’s or mother’s mother.'],
    [
      ['moja *babcia*', 'моя бабушка', 'my grandma'],
      ['jadę do *babci*', 'еду к бабушке', 'I’m going to Grandma’s'],
      ['długo gadam z *babcią*', 'я долго болтаю с бабушкой', 'I have long chats with Grandma'],
      ['Dzień *Babci*', 'День бабушки', 'Grandmother’s Day'],
      ['pomagać obu *babciom*', 'помогать обеим бабушкам', 'to help both grandmas'],
    ],
    [
      [
        '*Babcia* robi pierogi, a my udajemy, że pomagamy.',
        'Бабушка лепит вареники, а мы делаем вид, что помогаем.',
        'Grandma makes pierogi and we pretend to help.',
      ],
      [
        'Kupiłem *babci* telefon i teraz dzwoni do mnie pięć razy dziennie.',
        'Я купил бабушке телефон, и теперь она звонит мне по пять раз в день.',
        'I bought Grandma a phone and now she rings me five times a day.',
      ],
      [
        'Dwudziestego pierwszego stycznia w Polsce jest Dzień *Babci*.',
        'Двадцать первого января в Польше День бабушки.',
        'The twenty-first of January is Grandmother’s Day in Poland.',
      ],
    ],
    [
      ['*babcia* i dziadek', 'бабушка и дедушка', 'grandparents'],
      ['u *babci* na wsi', 'у бабушки в деревне', 'at Grandma’s in the country'],
    ]
  ),
  znany: page(
    [
      'Taki, o którym wielu ludzi słyszało.',
      'Такой, о котором слышали многие.',
      'One that many people have heard of.',
    ],
    [
      ['*znany* pisarz', 'известный писатель', 'a well-known writer'],
      ['*znana* piosenka', 'известная песня', 'a familiar song'],
      [
        'rozmawiać ze *znanymi* ludźmi',
        'общаться с известными людьми',
        'to talk to well-known people',
      ],
      ['miasto *znane* z pierników', 'город, известный пряниками', 'a town famous for gingerbread'],
      ['to fakt ogólnie *znany*', 'это общеизвестный факт', 'that is common knowledge'],
    ],
    [
      [
        'Toruń jest *znany* z pierników i z Kopernika.',
        'Торунь известен пряниками и Коперником.',
        'Toruń is famous for gingerbread and Copernicus.',
      ],
      [
        'W kawiarni siedział *znany* aktor i jadł sernik jak zwykły człowiek.',
        'В кофейне сидел известный актёр и ел чизкейк, как простой человек.',
        'A well-known actor was sitting in the café eating cheesecake like an ordinary person.',
      ],
      [
        'Karolina robi wywiady z mniej *znanymi* zespołami z okolicy.',
        'Каролина берёт интервью у менее известных местных групп.',
        'Karolina interviews lesser-known local bands.',
      ],
    ],
    [
      ['dobrze *znany*', 'хорошо известный', 'well known'],
      ['*znany* z czegoś', 'известный чем-то', 'known for something'],
    ],
    [
      'Известный чем-то – znany z и родительный: znany z pierników.',
      'Famous for something is znany z plus genitive: znany z pierników.',
    ]
  ),
  bronić: page(
    [
      'Nie pozwolić, żeby komuś stało się coś złego. Także: zdać przed komisją egzamin z pracy dyplomowej.',
      'Не давать в обиду. Ещё – защищать диплом перед комиссией.',
      'To keep from harm. Also to defend a thesis before a panel.',
    ],
    [
      ['*bronić* słabszych', 'защищать слабых', 'to stand up for the weak'],
      ['pies *broni* domu', 'собака охраняет дом', 'the dog guards the house'],
      [
        '*obroniła* pracę na piątkę',
        'она защитила диплом на отлично',
        'she defended her thesis with top marks',
      ],
      ['nie *broń* go', 'не защищай его', 'don’t stick up for him'],
      [
        'bramkarz *obronił* rzut karny',
        'вратарь отбил пенальти',
        'the goalkeeper saved the penalty',
      ],
    ],
    [
      [
        'Po czterech latach wreszcie *obroniłem* licencjat.',
        'Спустя четыре года я наконец защитил бакалаврскую.',
        'After four years I’ve finally defended my bachelor’s thesis.',
      ],
      [
        'Starszy brat zawsze mnie *bronił*, a potem zjadał mój deser.',
        'Старший брат всегда меня защищал, а потом съедал мой десерт.',
        'My big brother always stood up for me and then ate my pudding.',
      ],
      [
        'Adwokat *broni* klienta przed sądem.',
        'Адвокат защищает клиента в суде.',
        'The lawyer defends the client in court.',
      ],
    ],
    [
      ['*bronić* swojego zdania', 'отстаивать своё мнение', 'to stick to your view'],
      ['*bronić* dostępu', 'не давать доступа', 'to block access'],
    ],
    [
      '«Защищать от» – bronić przed и творительный: bronić przed atakiem. А кого и что защищают – родительный: bronić domu.',
      '“Defend from” is bronić przed plus instrumental: bronić przed atakiem; what you defend is in the genitive.',
    ]
  ),
  telewizja: page(
    [
      'Programy, które ogląda się w telewizorze.',
      'Передачи, которые смотрят по телевизору.',
      'The programmes you watch on a TV set.',
    ],
    [
      ['oglądać *telewizję*', 'смотреть телевизор', 'to watch television'],
      ['mówili o tym w *telewizji*', 'об этом говорили по телевизору', 'they said so on TV'],
      ['nie mam *telewizji*', 'у меня нет телевидения', 'I don’t have TV'],
      [
        'dwie *telewizje* pokazują mecz',
        'два телеканала показывают матч',
        'two TV stations are showing the match',
      ],
      ['pracuje w *telewizji*', 'он работает на телевидении', 'he works for television'],
      [
        'radio konkuruje z *telewizją*',
        'радио конкурирует с телевидением',
        'radio competes with television',
      ],
    ],
    [
      [
        'Wieczorem oglądamy *telewizję*, to znaczy szukamy pilota.',
        'Вечером мы смотрим телевизор, то есть ищем пульт.',
        'In the evening we watch television, that is, we look for the remote.',
      ],
      [
        'Nasz chór pokazali w *telewizji* przez całe osiem sekund.',
        'Наш хор показали по телевизору целых восемь секунд.',
        'Our choir was on television for a whole eight seconds.',
      ],
      [
        'Mecz będzie w *telewizji* o dwudziestej.',
        'Матч покажут по телевизору в восемь вечера.',
        'The match is on TV at eight.',
      ],
    ],
    [
      ['*telewizja* kablowa', 'кабельное телевидение', 'cable TV'],
      ['w *telewizji* na żywo', 'в прямом эфире по телевизору', 'live on TV'],
    ],
    [
      '«По телевизору» – w telewizji. Аппарат – telewizor, а смотрят oglądać telewizję.',
      '“On TV” is w telewizji; the set is a telewizor.',
    ]
  ),
  przybyć: page(
    [
      'Przyjść lub przyjechać. Także: czegoś jest coraz więcej.',
      'Прийти или приехать. Ещё – когда чего-то становится больше.',
      'To arrive. Also to become more numerous.',
    ],
    [
      ['*przybyć* na czas', 'прибыть вовремя', 'to arrive on time'],
      ['*przybyła* delegacja', 'прибыла делегация', 'a delegation has arrived'],
      ['dni *przybywa*', 'дни становятся длиннее', 'the days are getting longer'],
      ['*przybyło* mi pięć kilo', 'я набрал пять кило', 'I’ve put on five kilos'],
      ['ciągle *przybywa* pracy', 'работы всё прибавляется', 'the work keeps piling up'],
    ],
    [
      [
        'Uprzejmie prosimy *przybyć* dziesięć minut przed rozpoczęciem.',
        'Просим прибыть за десять минут до начала.',
        'Please arrive ten minutes before the start.',
      ],
      [
        'Po świętach *przybyło* mi w pasie, a ubyło w portfelu.',
        'После праздников у меня прибавилось в талии и убавилось в кошельке.',
        'After the holidays my waist has grown and my wallet has shrunk.',
      ],
      [
        'W styczniu widać, że dnia powoli *przybywa*.',
        'В январе заметно, что день потихоньку прибавляется.',
        'In January you can see the days slowly drawing out.',
      ],
    ],
    [
      ['*przybyć* na miejsce', 'прибыть на место', 'to arrive at the scene'],
      ['*przybywa* lat', 'годы идут', 'one is getting older'],
    ],
    [
      'Przybyć – книжное; в разговоре przyjść или przyjechać.',
      'Przybyć is formal; in speech say przyjść or przyjechać.',
    ]
  ),
  uczeń: page(
    [
      'Osoba, która chodzi do szkoły albo uczy się od mistrza.',
      'Тот, кто ходит в школу или учится у мастера.',
      'Somebody who goes to school or learns from a master.',
    ],
    [
      ['*uczeń* czwartej klasy', 'ученик четвёртого класса', 'a fourth-year pupil'],
      ['zeszyt *ucznia*', 'тетрадь ученика', 'a pupil’s exercise book'],
      ['*uczniowie* mają przerwę', 'у учеников перемена', 'the pupils have a break'],
      [
        'zebranie dla rodziców *uczniów*',
        'собрание для родителей учеников',
        'a meeting for pupils’ parents',
      ],
      [
        'nauczyciel rozmawia z *uczniem*',
        'учитель разговаривает с учеником',
        'the teacher is talking to a pupil',
      ],
    ],
    [
      [
        '*Uczniowie* szkół średnich kupują tańsze bilety na legitymację szkolną.',
        'Старшеклассники покупают билеты со скидкой по ученическому билету.',
        'Secondary school pupils buy cheaper tickets with their school card.',
      ],
      [
        'Jako *uczeń* byłem cichy, bo najczęściej spałem.',
        'Учеником я вёл себя тихо, потому что в основном спал.',
        'As a pupil I was quiet because I was mostly asleep.',
      ],
      [
        'Dzejson ma nowego *ucznia*, który na razie zamiata włosy.',
        'У Джейсона новый ученик, который пока подметает волосы.',
        'Dzejson has a new apprentice who so far sweeps up hair.',
      ],
    ],
    [
      ['dobry *uczeń*', 'хороший ученик', 'a good pupil'],
      ['*uczeń* mistrza', 'ученик мастера', 'a master’s apprentice'],
    ],
    [
      'Ученик – это uczeń, а студент вуза – только student. Ученица – uczennica.',
      'A university student is student, not uczeń. A girl pupil is uczennica.',
    ]
  ),
  zbrodnia: page(
    [
      'Bardzo ciężkie przestępstwo, zwykle związane ze śmiercią.',
      'Очень тяжкое преступление, обычно связанное с гибелью людей.',
      'A very grave crime, usually involving death.',
    ],
    [
      ['popełnić *zbrodnię*', 'совершить преступление', 'to commit a grave crime'],
      ['miejsce *zbrodni*', 'место преступления', 'the scene of the crime'],
      ['*zbrodnie* wojenne', 'военные преступления', 'war crimes'],
      ['świadek *zbrodni*', 'свидетель преступления', 'a witness to the crime'],
      ['książka o dawnych *zbrodniach*', 'книга о давних преступлениях', 'a book about old crimes'],
    ],
    [
      [
        'Na lekcji historii rozmawialiśmy o *zbrodniach* wojennych.',
        'На уроке истории мы говорили о военных преступлениях.',
        'In history class we talked about war crimes.',
      ],
      [
        '„*Zbrodnia* i kara” to powieść, którą czyta się w liceum.',
        '«Преступление и наказание» читают в лицее.',
        'Crime and Punishment is a novel read in secondary school.',
      ],
      [
        'Policja bada miejsce *zbrodni* i prosi, żeby nie wchodzić.',
        'Полиция осматривает место преступления и просит не входить.',
        'The police are examining the crime scene and ask people to stay out.',
      ],
    ],
    [
      ['*zbrodnia* i kara', 'преступление и наказание', 'crime and punishment'],
      [
        '*zbrodnia* przeciw ludzkości',
        'преступление против человечности',
        'a crime against humanity',
      ],
    ],
    [
      'Обычное преступление – przestępstwo; zbrodnia – самое тяжкое.',
      'An ordinary offence is przestępstwo; zbrodnia is the gravest kind.',
    ]
  ),
  płakać: page(
    [
      'Mieć łzy w oczach ze smutku, bólu albo radości.',
      'Лить слёзы от грусти, боли или радости.',
      'To shed tears from sadness, pain or joy.',
    ],
    [
      ['nie *płacz*', 'не плачь', 'don’t cry'],
      ['dziecko *płacze*', 'ребёнок плачет', 'the baby is crying'],
      ['*płakaliśmy* ze śmiechu', 'мы смеялись до слёз', 'we cried with laughter'],
      ['na weselu zawsze *płaczę*', 'на свадьбах я всегда плачу', 'I always cry at weddings'],
      [
        'długo *płakała* po tym filmie',
        'она долго плакала после этого фильма',
        'she cried for ages after that film',
      ],
    ],
    [
      [
        'Mama *płakała* z radości, kiedy zdałem egzamin za czwartym razem.',
        'Мама плакала от радости, когда я сдал экзамен с четвёртого раза.',
        'Mum wept with joy when I passed the exam at the fourth attempt.',
      ],
      [
        'Nad rozlanym mlekiem nie ma co *płakać*, trzeba je wytrzeć.',
        'Над пролитым молоком что плакать, надо вытереть.',
        'No use crying over spilt milk, just wipe it up.',
      ],
      [
        'Dzieci *płaczą*, bo plac zabaw jest dzisiaj zamknięty.',
        'Дети плачут, потому что площадка сегодня закрыта.',
        'The children are crying because the playground is shut today.',
      ],
    ],
    [
      ['*płakać* ze szczęścia', 'плакать от счастья', 'to cry with happiness'],
      ['chce mi się *płakać*', 'мне хочется плакать', 'I feel like crying'],
    ],
    [
      '«Плакать от радости» – płakać z radości: предлог z, а не od.',
      '“To cry with joy” is płakać z radości, with z.',
    ]
  ),
};
