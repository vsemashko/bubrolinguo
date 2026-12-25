import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  bezpieczeństwo: page(
    [
      'Sytuacja, w której nic złego ci się nie stanie.',
      'Когда ничего плохого случиться не должно: ни с людьми, ни с деньгами, ни с данными.',
      'When nothing bad is likely to happen to people, money or data.',
    ],
    [
      ['*bezpieczeństwo* na drodze', 'безопасность на дороге', 'road safety'],
      [
        'dbać o *bezpieczeństwo* dzieci',
        'заботиться о безопасности детей',
        'to look after the children’s safety',
      ],
      ['ze względów *bezpieczeństwa*', 'из соображений безопасности', 'for safety reasons'],
      ['czuwać nad *bezpieczeństwem*', 'следить за безопасностью', 'to watch over safety'],
      [
        'film o *bezpieczeństwie* w domu',
        'фильм о безопасности дома',
        'a film about safety at home',
      ],
    ],
    [
      [
        'Proszę zapiąć pasy, chodzi o państwa *bezpieczeństwo*.',
        'Пристегните, пожалуйста, ремни: это для вашей же безопасности.',
        'Please fasten your seat belts, it’s for your own safety.',
      ],
      [
        'Bank nigdy nie prosi o hasło przez telefon, nawet dla twojego *bezpieczeństwa*.',
        'Банк никогда не просит назвать пароль по телефону, даже ради твоей безопасности.',
        'A bank never asks for your password over the phone, not even for your own safety.',
      ],
      [
        'Pan Rudek w trosce o *bezpieczeństwo* schował klapki, w których się poślizgnął.',
        'Заботясь о безопасности, Рудек спрятал шлёпанцы, в которых поскользнулся.',
        'For safety’s sake, Rudek hid away the flip-flops he had slipped in.',
      ],
    ],
    [
      ['pas *bezpieczeństwa*', 'ремень безопасности', 'a seat belt'],
      ['zasady *bezpieczeństwa*', 'правила безопасности', 'safety rules'],
      ['poczucie *bezpieczeństwa*', 'чувство безопасности', 'a sense of security'],
    ]
  ),
  pożar: page(
    [
      'Duży ogień, który niszczy to, czego nie powinien.',
      'Огонь, который горит там, где не должен, и всё уничтожает. Свечка – это ещё не pożar.',
      'A big fire burning where it shouldn’t. A candle isn’t a pożar yet.',
    ],
    [
      ['wybuchł *pożar*', 'начался пожар', 'a fire broke out'],
      ['gasić *pożar*', 'тушить пожар', 'to put out a fire'],
      [
        'ostrzeżenie przed *pożarami* lasów',
        'предупреждение о лесных пожарах',
        'a forest fire warning',
      ],
      ['w razie *pożaru*', 'в случае пожара', 'in case of fire'],
      ['po *pożarze*', 'после пожара', 'after the fire'],
    ],
    [
      [
        'W razie *pożaru* nie korzystaj z windy, tylko zejdź schodami.',
        'При пожаре не пользуйся лифтом, спускайся по лестнице.',
        'If there’s a fire, don’t use the lift, take the stairs.',
      ],
      [
        'Strażacy przyjechali w pięć minut i ugasili *pożar*, zanim doszedł do strychu.',
        'Пожарные приехали за пять минут и потушили пожар, прежде чем он добрался до чердака.',
        'The firefighters arrived within five minutes and put the fire out before it reached the attic.',
      ],
      [
        'Susza trwa od miesiąca, dlatego w lasach łatwo o *pożar*.',
        'Засуха держится уже месяц, поэтому в лесу легко может начаться пожар.',
        'It has been dry for a month, so a forest fire can start easily.',
      ],
    ],
    [
      ['*pożar* lasu', 'лесной пожар', 'a forest fire'],
      ['wybucha *pożar*', 'начинается пожар', 'a fire breaks out'],
      ['zagrożenie *pożarem*', 'угроза пожара', 'a fire hazard'],
    ],
    [
      '«Пожарный» как человек – strażak, а не pożarny. Прилагательное pożarny живёт в straż pożarna.',
      'A firefighter is strażak; pożarny is only an adjective, as in straż pożarna.',
    ]
  ),
  strażak: page(
    [
      'Gasi pożary, ale przyjeżdża też, gdy coś się zawaliło, zalało piwnicę albo ktoś utknął.',
      'Тушит огонь, а ещё приезжает, когда что-то рухнуло, залило или кто-то застрял.',
      'Puts out fires, and also comes when something has collapsed, flooded or got stuck.',
    ],
    [
      ['zostać *strażakiem*', 'стать пожарным', 'to become a firefighter'],
      ['hełm *strażaka*', 'каска пожарного', 'a firefighter’s helmet'],
      ['*strażacy* są już w drodze', 'пожарные уже едут', 'the firefighters are on their way'],
      ['podziękować *strażakom*', 'поблагодарить пожарных', 'to thank the firefighters'],
      ['czekamy na *strażaków*', 'мы ждём пожарных', 'we’re waiting for the firefighters'],
    ],
    [
      [
        'Po burzy *strażacy* wypompowywali wodę z naszej piwnicy do północy.',
        'После грозы пожарные до полуночи откачивали воду из нашего подвала.',
        'After the storm the firefighters were pumping water out of our cellar until midnight.',
      ],
      [
        'Mój brat jest *strażakiem* i nawet na urlopie sprawdza, gdzie jest wyjście.',
        'Мой брат пожарный и даже в отпуске проверяет, где тут выход.',
        'My brother is a firefighter and checks where the exit is even on holiday.',
      ],
      [
        'W sobotę *strażacy* pokazują dzieciom wóz i pozwalają włączyć syrenę.',
        'В субботу пожарные показывают детям машину и разрешают включить сирену.',
        'On Saturday the firefighters show children the engine and let them sound the siren.',
      ],
    ],
    [
      ['*strażacy* ochotnicy', 'добровольные пожарные', 'volunteer firefighters'],
      ['wezwać *strażaków*', 'вызвать пожарных', 'to call the fire brigade'],
      ['zastęp *strażaków*', 'расчёт пожарных', 'a fire crew'],
    ],
    [
      '«Пожарник» – по-польски strażak. Во множественном числе: strażacy, но для «двух пожарных» – dwóch strażaków или dwaj strażacy.',
      'Plural is strażacy; “two firefighters” is dwaj strażacy or dwóch strażaków.',
    ]
  ),
  gaśnica: page(
    [
      'Czerwona butla z proszkiem albo pianą do gaszenia ognia.',
      'Красный баллон, из которого бьёт струя, тушащая огонь.',
      'A red cylinder that shoots out something to smother flames.',
    ],
    [
      ['*gaśnica* w samochodzie', 'огнетушитель в машине', 'a fire extinguisher in the car'],
      ['użyć *gaśnicy*', 'воспользоваться огнетушителем', 'to use an extinguisher'],
      ['chwycić za *gaśnicę*', 'схватиться за огнетушитель', 'to grab the extinguisher'],
      ['z *gaśnicą* w ręku', 'с огнетушителем в руке', 'with an extinguisher in hand'],
      ['przegląd *gaśnic*', 'проверка огнетушителей', 'an extinguisher inspection'],
    ],
    [
      [
        'W Polsce każdy samochód osobowy musi mieć *gaśnicę*.',
        'В Польше в каждой легковой машине обязательно должен быть огнетушитель.',
        'In Poland every car must carry a fire extinguisher.',
      ],
      [
        'Zanim zaczniesz gasić, musisz wyciągnąć z *gaśnicy* zawleczkę.',
        'Прежде чем что-то тушить, нужно выдернуть из огнетушителя чеку.',
        'Before you can put anything out, you have to pull the pin from the extinguisher.',
      ],
      [
        'Teodor sprawdził datę na *gaśnicy* i wpisał następny przegląd do kalendarza.',
        'Теодор проверил дату на огнетушителе и записал следующую проверку в календарь.',
        'Teodor checked the date on the extinguisher and put the next service in his calendar.',
      ],
    ],
    [
      ['*gaśnica* proszkowa', 'порошковый огнетушитель', 'a powder extinguisher'],
      ['*gaśnica* pianowa', 'пенный огнетушитель', 'a foam extinguisher'],
    ]
  ),
  uratować: page(
    [
      'Pomóc komuś wyjść cało z kłopotów albo coś ocalić.',
      'Вытащить из беды человека, вещь или вечер.',
      'To get somebody or something out of trouble.',
    ],
    [
      ['*uratować* kogoś z wody', 'вытащить кого-то из воды', 'to rescue somebody from the water'],
      ['*uratowałeś* mnie', 'ты меня выручаешь', 'you’ve saved me'],
      ['kto nas *uratuje*?', 'кто нас спасёт?', 'who will save us?'],
      [
        '*ratuj*, nie rozumiem tego formularza',
        'выручай, я не понимаю эту анкету',
        'help, I don’t understand this form',
      ],
      ['lekarze *ratują* ludzi', 'врачи спасают людей', 'doctors save people'],
    ],
    [
      [
        'Zapomniałam hasła, ale koleżanka je zapisała i *uratowała* mi skórę.',
        'Я забыла пароль, но подруга его записала и просто спасла меня.',
        'I’d forgotten the password, but a friend had written it down and saved my skin.',
      ],
      [
        'Strażacy *uratowali* z pożaru starszą panią i jej psa.',
        'Пожарные спасли из огня пожилую женщину и её собаку.',
        'The firefighters rescued an elderly lady and her dog from the fire.',
      ],
      [
        'Zupa jest przesolona, więc Szarlotka *ratuje* ją ziemniakiem.',
        'Суп пересолен, и Шарлотка спасает его картошкой.',
        'The soup is too salty, so Szarlotka is rescuing it with a potato.',
      ],
    ],
    [
      ['*uratować* komuś życie', 'спасти кому-то жизнь', 'to save somebody’s life'],
      ['*ratować* sytuację', 'спасать положение', 'to save the situation'],
      ['*ratuj* się kto może', 'спасайся кто может', 'every man for himself'],
    ],
    [
      '«Спаси меня от скуки» – uratuj mnie przed nudą: przed с творительным. Вытащить из чего-то – uratować z, с родительным.',
      'To save somebody from a threat is uratować przed; out of something is uratować z.',
    ]
  ),
  złodziej: page(
    [
      'Ktoś, kto zabiera cudze rzeczy i nie pyta o zgodę.',
      'Берёт чужое и не спрашивает разрешения.',
      'Somebody who takes what isn’t theirs and doesn’t ask.',
    ],
    [
      ['złapać *złodzieja*', 'поймать вора', 'to catch a thief'],
      ['*złodziej* rowerów', 'вор велосипедов', 'a bicycle thief'],
      [
        '*złodzieje* weszli przez balkon',
        'воры залезли через балкон',
        'the thieves got in from the balcony',
      ],
      ['pościg za *złodziejem*', 'погоня за вором', 'the chase after a thief'],
      ['okazja dla *złodziei*', 'раздолье для воров', 'an open invitation to thieves'],
    ],
    [
      [
        'Policja szuka *złodzieja*, który zabrał ze sklepu trzy ekspresy do kawy.',
        'Полиция ищет вора, который вынес из магазина три кофемашины.',
        'The police are looking for a thief who took three coffee machines from a shop.',
      ],
      [
        'Otwarte okno to dla *złodzieja* prawie zaproszenie.',
        'Открытое окно для вора почти что приглашение.',
        'To a thief an open window is practically an invitation.',
      ],
      [
        'Dzejson wziął kuriera za *złodzieja* i przez godzinę przepraszał go herbatą.',
        'Джейсон принял курьера за вора и потом час извинялся, отпаивая его чаем.',
        'Dzejson took the courier for a thief and spent an hour apologising with cups of tea.',
      ],
    ],
    [
      ['*złodziej* kieszonkowy', 'карманник', 'a pickpocket'],
      ['*złodziej* czasu', 'пожиратель времени', 'a time-waster'],
    ],
    [
      'Родительный множественного – złodziei, без -ев: nie ma tu złodziei.',
      'The genitive plural is złodziei: nie ma tu złodziei.',
    ]
  ),
  ukraść: page(
    [
      'Zabrać cudzą rzecz po cichu i już nie oddać.',
      'Тихо забрать чужое и не вернуть.',
      'To take something that isn’t yours and not give it back.',
    ],
    [
      ['*ukradli* mu rower', 'у него украли велосипед', 'his bike was stolen'],
      ['ktoś *ukradnie* ci torbę', 'у тебя украдут сумку', 'somebody will steal your bag'],
      ['nie *kradnij* mi frytek', 'не таскай у меня картошку', 'stop stealing my chips'],
      ['mewy *kradną* frytki', 'чайки воруют картошку фри', 'seagulls steal chips'],
      [
        '*kradli* jabłka z sadu',
        'они таскали яблоки из сада',
        'they used to steal apples from the orchard',
      ],
    ],
    [
      [
        'Jeśli ktoś *ukradnie* ci kartę, od razu zablokuj ją w aplikacji.',
        'Если у тебя украдут карту, сразу заблокируй её в приложении.',
        'If somebody steals your card, block it in the app at once.',
      ],
      [
        'W nocy ktoś *ukradł* nam z klatki wózek i dwie pary kaloszy.',
        'Ночью у нас из подъезда украли коляску и две пары резиновых сапог.',
        'A pram and two pairs of wellies were stolen from our stairwell overnight.',
      ],
      [
        'Bociana mówi, że nikt nie *kradnie* jej nut, bo nikt nie umie ich czytać.',
        'Бочана говорит, что ноты у неё никто не крадёт, потому что их никто не умеет читать.',
        'Bociana says nobody steals her sheet music because nobody can read it.',
      ],
    ],
    [
      ['*ukraść* komuś portfel', 'украсть у кого-то бумажник', 'to steal somebody’s wallet'],
      ['*ukraść* pomysł', 'украсть идею', 'to steal an idea'],
    ],
    [
      '«Украсть у кого-то» – это дательный без предлога: ukradli mi rower, ukradli koledze portfel.',
      'The person robbed goes in the dative with no preposition: ukradli mi rower.',
    ]
  ),
  włamanie: page(
    [
      'Ktoś siłą wchodzi do cudzego domu, sklepu albo na konto.',
      'Кто-то силой или хитростью проникает в чужой дом, магазин или аккаунт.',
      'Somebody forces or tricks their way into a home, shop or account.',
    ],
    [
      ['*włamanie* do mieszkania', 'квартирная кража со взломом', 'a flat burglary'],
      ['próba *włamania*', 'попытка взлома', 'an attempted break-in'],
      ['po *włamaniu*', 'после взлома', 'after the break-in'],
      ['kilka *włamań* w okolicy', 'несколько краж в округе', 'several burglaries in the area'],
      [
        'ubezpieczenie od kradzieży z *włamaniem*',
        'страховка от кражи со взломом',
        'insurance against burglary',
      ],
    ],
    [
      [
        'Przed urlopem sprawdź, czy twoje ubezpieczenie obejmuje *włamanie*.',
        'Перед отпуском проверь, покрывает ли страховка кражу со взломом.',
        'Before your holiday, check that your insurance covers burglary.',
      ],
      [
        'Bank napisał, że zauważył próbę *włamania* na konto, i kazał zmienić hasło.',
        'Банк написал, что заметил попытку взлома аккаунта, и велел сменить пароль.',
        'The bank wrote that it had spotted an attempt to break into the account and asked for a new password.',
      ],
      [
        'Pan Rudek usłyszał w nocy hałas i pomyślał o *włamaniu*, a to był lód w zamrażarce.',
        'Рудек услышал ночью шум и решил, что это взлом, а это был лёд в морозилке.',
        'Rudek heard a noise at night and thought it was a break-in, but it was ice in the freezer.',
      ],
    ],
    [
      ['*włamanie* do samochodu', 'взлом машины', 'a car break-in'],
      ['*włamanie* na konto', 'взлом аккаунта', 'hacking into an account'],
    ]
  ),
  zgubić: page(
    [
      'Nie wiedzieć, gdzie coś jest, bo wypadło albo zostało gdzieś po drodze.',
      'Вещь выпала или осталась где-то по дороге, и где она, непонятно.',
      'Something has dropped out or been left behind, and you don’t know where.',
    ],
    [
      ['*zgubić* portfel', 'потерять бумажник', 'to lose your wallet'],
      ['*zgubiłem* rękawiczkę', 'я потерял перчатку', 'I’ve lost a glove'],
      ['*gubię* wszystkie długopisy', 'я вечно теряю ручки', 'I keep losing pens'],
      ['nie *zgub* biletu', 'не потеряй билет', 'don’t lose your ticket'],
      ['łatwo *zgubić* wątek', 'легко потерять нить', 'it’s easy to lose the thread'],
    ],
    [
      [
        'Jeśli *zgubisz* dowód, zgłoś to w urzędzie albo przez internet.',
        'Если потеряешь удостоверение личности, сообщи об этом в управу или через интернет.',
        'If you lose your ID card, report it at the office or online.',
      ],
      [
        'Profesor *gubi* jeden parasol tygodniowo i w biurze rzeczy znalezionych witają go po imieniu.',
        'Профессор теряет по зонтику в неделю, и в бюро находок с ним уже здороваются по имени.',
        'The professor loses an umbrella a week, and the lost property office greets him by name.',
      ],
      [
        'W tym tygodniu *zgubiliśmy* pilota, a znaleźliśmy trzy stare paragony.',
        'На этой неделе мы потеряли пульт, зато нашли три старых чека.',
        'This week we lost the remote and found three old receipts.',
      ],
    ],
    [
      ['*zgubić* drogę', 'сбиться с дороги', 'to lose your way'],
      ['*zgubić* pościg', 'оторваться от погони', 'to shake off your pursuers'],
      ['*gubić* się w szczegółach', 'тонуть в деталях', 'to get bogged down in details'],
    ],
    [
      'Zgubić – это про вещи и дорогу. Проиграть матч – przegrać, а потерять работу – stracić pracę.',
      'Zgubić is for things and your way. To lose a match is przegrać, to lose a job is stracić pracę.',
    ]
  ),
  świadek: page(
    [
      'Ktoś, kto coś widział lub słyszał i może o tym powiedzieć.',
      'Тот, кто что-то видел или слышал и может об этом рассказать. А ещё свидетель на свадьбе.',
      'Somebody who saw or heard something and can tell. Also the best man or bridesmaid.',
    ],
    [
      ['*świadek* wypadku', 'свидетель аварии', 'a witness to the accident'],
      ['być *świadkiem*', 'быть свидетелем', 'to be a witness'],
      ['szukamy *świadków*', 'мы ищем свидетелей', 'we’re looking for witnesses'],
      [
        'policjant rozmawia ze *świadkami*',
        'полицейский беседует со свидетелями',
        'the officer is talking to witnesses',
      ],
      ['*świadkowie* na ślubie', 'свидетели на свадьбе', 'the witnesses at a wedding'],
    ],
    [
      [
        'Byłem *świadkiem* kolizji, więc zostawiłem kierowcy swój numer.',
        'Я видел, как столкнулись машины, поэтому оставил водителю свой номер.',
        'I saw the bump, so I left the driver my number.',
      ],
      [
        'Na ślubie mojej siostry *świadek* zapomniał obrączek i pojechał po nie taksówką.',
        'На свадьбе моей сестры свидетель забыл кольца и поехал за ними на такси.',
        'At my sister’s wedding the best man forgot the rings and took a taxi to fetch them.',
      ],
      [
        'Policja prosi *świadków* zdarzenia o kontakt.',
        'Полиция просит свидетелей происшествия выйти на связь.',
        'The police are asking witnesses to get in touch.',
      ],
    ],
    [
      ['naoczny *świadek*', 'очевидец', 'an eyewitness'],
      ['wezwać na *świadka*', 'вызвать в качестве свидетеля', 'to call as a witness'],
      ['zeznania *świadka*', 'показания свидетеля', 'a witness’s testimony'],
    ],
    ['Во множественном – świadkowie, а не świadki.', 'The plural is świadkowie, not świadki.']
  ),
  ofiara: page(
    [
      'Ktoś, komu stało się coś złego: w wypadku, przez oszusta albo przez pogodę.',
      'Тот, с кем случилась беда: авария, обман или стихия.',
      'Somebody harmed by an accident, a fraud or the weather.',
    ],
    [
      ['*ofiara* oszustwa', 'жертва мошенничества', 'a victim of fraud'],
      ['paść *ofiarą*', 'стать жертвой', 'to fall victim'],
      ['pomoc dla *ofiar* powodzi', 'помощь пострадавшим от наводнения', 'help for flood victims'],
      ['udzielić pomocy *ofierze*', 'оказать помощь пострадавшему', 'to give a victim first aid'],
      ['*ofiara* na kościół', 'пожертвование на церковь', 'a donation to the church'],
    ],
    [
      [
        'Po powodzi w całym mieście zbierano koce dla *ofiar*.',
        'После наводнения по всему городу собирали пледы для пострадавших.',
        'After the flood blankets were collected for the victims all over town.',
      ],
      [
        'Nie klikaj w dziwne linki, bo łatwo paść *ofiarą* oszustów.',
        'Не нажимай на странные ссылки: так легко стать жертвой мошенников.',
        'Don’t click odd links, it’s easy to fall victim to fraudsters.',
      ],
      [
        'Dzejson padł *ofiarą* własnej promocji i cały dzień strzygł za darmo.',
        'Джейсон пал жертвой собственной акции и весь день стриг бесплатно.',
        'Dzejson fell victim to his own special offer and cut hair for free all day.',
      ],
    ],
    [
      ['*ofiara* wypadku', 'жертва аварии', 'an accident victim'],
      ['*ofiary* wypadku', 'пострадавшие в аварии', 'accident victims'],
      ['*ofiara* losu', 'горе луковое, вечный неудачник', 'a hopeless case'],
    ]
  ),
  ostrzeżenie: page(
    [
      'Informacja, że zaraz może stać się coś złego, więc uważaj.',
      'Сообщение о том, что может случиться неприятность и нужно быть начеку.',
      'A message that something bad may happen, so watch out.',
    ],
    [
      ['*ostrzeżenie* przed upałem', 'предупреждение о жаре', 'a heat warning'],
      ['nie zlekceważ *ostrzeżenia*', 'не пренебрегай предупреждением', 'don’t ignore the warning'],
      [
        'skończyło się na *ostrzeżeniu*',
        'дело кончилось предупреждением',
        'it ended with just a warning',
      ],
      ['dwa *ostrzeżenia* w tygodniu', 'два предупреждения за неделю', 'two warnings in a week'],
      ['lista *ostrzeżeń*', 'список предупреждений', 'a list of warnings'],
    ],
    [
      [
        'Szef dał mi tylko *ostrzeżenie*, ale następnym razem będzie nagana.',
        'Начальник ограничился предупреждением, но в следующий раз будет выговор.',
        'The boss just gave me a warning, but next time it’ll be a formal reprimand.',
      ],
      [
        'Na etykiecie jest *ostrzeżenie*, żeby nie prać tego w pralce.',
        'На этикетке предупреждение: в машинке не стирать.',
        'The label warns you not to put it in the washing machine.',
      ],
      [
        'Pan Rudek wywiesił na drzwiach *ostrzeżenie*, że po południu śpi.',
        'Рудек повесил на дверь предупреждение, что после обеда он спит.',
        'Rudek has put a warning on his door that he sleeps in the afternoon.',
      ],
    ],
    [
      ['*ostrzeżenie* przed burzą', 'предупреждение о грозе', 'a storm warning'],
      ['wydać *ostrzeżenie*', 'выпустить предупреждение', 'to issue a warning'],
      ['ostatnie *ostrzeżenie*', 'последнее предупреждение', 'a final warning'],
    ],
    [
      'Предупреждение о чём-то – ostrzeżenie przed с творительным: przed mrozem, przed oszustami.',
      'A warning about something takes przed with the instrumental: przed mrozem.',
    ]
  ),
  zagrożenie: page(
    [
      'Coś, co może wyrządzić szkodę ludziom albo rzeczom.',
      'То, что может навредить людям или вещам.',
      'Something that can harm people or property.',
    ],
    [
      ['*zagrożenie* pożarowe', 'пожарная опасность', 'a fire hazard'],
      ['w razie *zagrożenia*', 'в случае опасности', 'in an emergency'],
      ['nie ma *zagrożenia*', 'опасности нет', 'there’s no danger'],
      ['walka z *zagrożeniami* w sieci', 'борьба с угрозами в сети', 'fighting online threats'],
      ['lista *zagrożeń*', 'список опасностей', 'a list of hazards'],
    ],
    [
      [
        'W razie *zagrożenia* życia dzwoń pod numer sto dwanaście.',
        'Если жизнь в опасности, звони по номеру сто двенадцать.',
        'If somebody’s life is in danger, call one one two.',
      ],
      [
        'Straż miejska ostrzega, że cienki lód to duże *zagrożenie* dla dzieci.',
        'Городская охрана порядка предупреждает: тонкий лёд очень опасен для детей.',
        'The city wardens warn that thin ice is a serious danger to children.',
      ],
      [
        'Teodor widzi *zagrożenie* w każdym przedłużaczu i ma listę wszystkich w domu.',
        'Теодор видит угрозу в каждом удлинителе и ведёт список всех, что есть в доме.',
        'Teodor sees a hazard in every extension lead and keeps a list of all of them.',
      ],
    ],
    [
      ['stanowić *zagrożenie*', 'представлять опасность', 'to pose a threat'],
      ['*zagrożenie* dla zdrowia', 'угроза здоровью', 'a health hazard'],
      ['poczucie *zagrożenia*', 'чувство опасности', 'a sense of danger'],
    ],
    [
      '«Угроза» как слова, которыми пугают, – это groźba. Zagrożenie – сама опасность.',
      'A spoken threat is groźba; zagrożenie is the danger itself.',
    ]
  ),
  grozić: page(
    [
      'Straszyć kogoś czymś złym. Grozić może też sytuacja, która może się źle skończyć.',
      'Пугать кого-то бедой. А если грозит не человек, а что-то – значит, это может плохо кончиться.',
      'To threaten somebody with something bad. Also said of a situation that may end badly.',
    ],
    [
      ['*grozić* komuś palcem', 'грозить кому-то пальцем', 'to wag your finger at somebody'],
      ['*grozi* nam mandat', 'нам грозит штраф', 'we could get fined'],
      ['*groziła* nam powódź', 'нам грозило наводнение', 'we were in danger of flooding'],
      ['nic ci nie *grozi*', 'тебе ничего не грозит', 'you’re in no danger'],
      ['nikomu nie *grożę*', 'я никому не угрожаю', 'I’m not threatening anybody'],
    ],
    [
      [
        'Za parkowanie na miejscu dla niepełnosprawnych *grozi* wysoki mandat.',
        'За парковку на месте для инвалидов грозит большой штраф.',
        'Parking in a disabled space can get you a heavy fine.',
      ],
      [
        'Zjedz kanapkę, przecież nic ci z jej strony nie *grozi*.',
        'Съешь бутерброд, он ничем тебе не угрожает.',
        'Eat the sandwich, it poses no threat to you.',
      ],
      [
        'Pan Rudek *groził* budzikowi, że wyrzuci go przez okno.',
        'Рудек грозил будильнику, что выбросит его в окно.',
        'Rudek threatened to throw his alarm clock out of the window.',
      ],
    ],
    [
      ['*grozić* sądem', 'грозить судом', 'to threaten legal action'],
      ['*grozić* zawaleniem', 'грозить обрушением', 'to be in danger of collapse'],
      ['*grozi* mu niebezpieczeństwo', 'ему грозит опасность', 'he’s in danger'],
    ],
    [
      'Кому – дательный (grozi ci), чем – творительный: grozić sądem, grozić zawaleniem. «Грозить сделать» – grozić, że.',
      'The person is in the dative, the threat in the instrumental: grozić komuś sądem.',
    ]
  ),
  uciec: page(
    [
      'Szybko oddalić się, żeby ktoś albo coś cię nie dogoniło.',
      'Быстро скрыться, чтобы не поймали и не догнали.',
      'To get away fast so that nobody catches you.',
    ],
    [
      ['*uciec* z domu', 'сбежать из дома', 'to run away from home'],
      ['*uciekł* mi pociąg', 'поезд ушёл без меня', 'I missed the train'],
      ['*uciekaj*, bo pada', 'беги, а то дождь', 'run, it’s raining'],
      ['*uciekamy* przed burzą', 'мы убегаем от грозы', 'we’re running from the storm'],
      [
        'złodziej *ucieknie* przez okno',
        'вор сбежит через окно',
        'the thief will get out through the window',
      ],
    ],
    [
      [
        'Jeśli ci *ucieknie* ostatni tramwaj, weź nocny autobus spod dworca.',
        'Если последний трамвай уйдёт без тебя, садись на ночной автобус у вокзала.',
        'If you miss the last tram, take the night bus from the station.',
      ],
      [
        'Mleko *uciekło* z garnka, bo Teodor odebrał telefon.',
        'Молоко убежало из кастрюли, потому что Теодор ответил на звонок.',
        'The milk boiled over because Teodor answered the phone.',
      ],
      [
        'Profesor *ucieka* z zebrań tylnymi schodami i nazywa to spacerem.',
        'Профессор сбегает с собраний по чёрной лестнице и называет это прогулкой.',
        'The professor slips out of meetings by the back stairs and calls it a walk.',
      ],
    ],
    [
      ['*uciec* przed policją', 'убежать от полиции', 'to flee the police'],
      ['czas *ucieka*', 'время уходит', 'time is flying'],
      ['*uciekać* wzrokiem', 'отводить взгляд', 'to avoid somebody’s eyes'],
    ],
    [
      'Убежать от опасности – uciec przed: uciec przed psem. А uciec od kogoś – бросить кого-то, уйти от него.',
      'Running from a danger is uciec przed: uciec przed psem. Uciec od kogoś means to leave that person.',
    ]
  ),
  gonić: page(
    [
      'Biec za kimś, żeby go złapać, albo dojść do tego, kto jest z przodu.',
      'Бежать за кем-то, чтобы поймать, или нагнать того, кто впереди.',
      'To run after somebody to catch them, or to draw level with somebody ahead.',
    ],
    [
      ['pies *goni* kota', 'собака гоняется за кошкой', 'the dog is chasing the cat'],
      ['nie *goń* gołębi', 'не гоняй голубей', 'don’t chase the pigeons'],
      ['*dogonię* was na rogu', 'догоню вас на углу', 'I’ll catch you up at the corner'],
      ['nie mogę *dogonić* grupy', 'я не могу догнать группу', 'I can’t catch up with the group'],
      ['*goniliśmy* tramwaj', 'мы гнались за трамваем', 'we were running after the tram'],
    ],
    [
      [
        'Idźcie przodem, a ja zapłacę i was *dogonię*.',
        'Идите вперёд, я расплачусь и вас догоню.',
        'Go on ahead, I’ll pay and catch you up.',
      ],
      [
        '*Gonią* mnie terminy, więc dzisiaj zjem przy biurku.',
        'Сроки поджимают, так что сегодня пообедаю за рабочим столом.',
        'Deadlines are chasing me, so I’ll have lunch at my desk today.',
      ],
      [
        'Dzejson *gonił* kapelusz po rynku, a tłum mu kibicował.',
        'Джейсон гонялся за шляпой по площади, а толпа за него болела.',
        'Dzejson chased his hat across the square while the crowd cheered him on.',
      ],
    ],
    [
      ['*gonić* za modą', 'гнаться за модой', 'to chase fashion'],
      ['*gonić* w piętkę', 'путаться от усталости', 'to be muddled with exhaustion'],
      ['*gonić* resztkami sił', 'держаться из последних сил', 'to be running on empty'],
    ],
    [
      '«Гоняться за кошкой» – gonić kota, без предлога: винительный. Gonić za чем-то – это переносно: за модой, за деньгами.',
      'To chase a cat is gonić kota with no preposition; gonić za is figurative: za modą.',
    ]
  ),
  schować: page(
    [
      'Położyć coś tam, gdzie nikt tego nie zobaczy, albo tam, gdzie jest tego miejsce.',
      'Положить туда, где не увидят, или просто убрать на место.',
      'To put something out of sight, or simply back where it belongs.',
    ],
    [
      [
        '*schować* prezent w szafie',
        'спрятать подарок в шкаф',
        'to hide a present in the wardrobe',
      ],
      [
        '*schowałam* dokumenty do szuflady',
        'я убрала документы в ящик',
        'I put the papers away in a drawer',
      ],
      ['*schowaj* mleko do lodówki', 'убери молоко в холодильник', 'put the milk in the fridge'],
      ['kot *chowa* się pod łóżkiem', 'кот прячется под кроватью', 'the cat hides under the bed'],
      ['gdzie *chowasz* klucze?', 'где у тебя лежат ключи?', 'where do you keep your keys?'],
    ],
    [
      [
        '*Schowaj* telefon, bo w tym tłoku ktoś go jeszcze wyciągnie.',
        'Убери телефон, а то в такой давке его кто-нибудь вытащит.',
        'Put your phone away, or somebody will lift it in this crush.',
      ],
      [
        'Profesor *schował* klucze do lodówki i przez godzinę szukał ich w płaszczu.',
        'Профессор убрал ключи в холодильник и час искал их в пальто.',
        'The professor put his keys in the fridge and spent an hour searching his coat.',
      ],
      [
        'Kiedy zaczęło lać, wszyscy *schowali* się pod daszkiem piekarni.',
        'Когда хлынул дождь, все спрятались под навесом пекарни.',
        'When it started pouring, everyone took cover under the bakery awning.',
      ],
    ],
    [
      ['*schować* do kieszeni', 'положить в карман', 'to put in your pocket'],
      ['*schować* się przed deszczem', 'укрыться от дождя', 'to shelter from the rain'],
      ['*chować* urazę', 'таить обиду', 'to hold a grudge'],
    ]
  ),
  utonąć: page(
    [
      'Zniknąć pod wodą i nie wypłynąć. Można też tonąć w papierach, czyli mieć ich za dużo.',
      'Уходить под воду. А в переносном смысле – утонуть в бумагах или заботах.',
      'To go under water. Figuratively, to be buried in paperwork or worries.',
    ],
    [
      ['statek *tonie*', 'корабль тонет', 'the ship is sinking'],
      ['klucze *utonęły* w stawie', 'ключи утонули в пруду', 'the keys sank in the pond'],
      ['*tonę* w papierach', 'тону в бумагах', 'I’m drowning in paperwork'],
      ['nie pozwól mu *utonąć*', 'не дай ему утонуть', 'don’t let him drown'],
      ['miasto *tonęło* w kwiatach', 'город утопал в цветах', 'the town was awash with flowers'],
    ],
    [
      [
        'Uważaj na wiosło, bo jak *utonie*, będziemy wiosłować rękami.',
        'Береги весло: утонет – будем грести руками.',
        'Mind the oar: if it sinks, we’ll be paddling home with our hands.',
      ],
      [
        'Dzień przed terminem cały urząd *tonie* we wnioskach.',
        'Накануне последнего срока вся управа тонет в заявлениях.',
        'The day before the deadline the whole office is drowning in applications.',
      ],
      [
        'Pierścionek *utonął* w jeziorze i Karolina do dziś pyta o niego płetwonurków.',
        'Кольцо утонуло в озере, и Каролина до сих пор расспрашивает о нём водолазов.',
        'The ring sank in the lake, and Karolina still asks divers about it.',
      ],
    ],
    [
      ['*tonąć* w długach', 'погрязнуть в долгах', 'to be drowning in debt'],
      ['*utonąć* w tłumie', 'затеряться в толпе', 'to be lost in a crowd'],
      ['*tonąć* w bałaganie', 'утопать в беспорядке', 'to be drowning in mess'],
    ],
    [
      'В поговорке по-польски хватаются за бритву: tonący brzytwy się chwyta, а не за соломинку.',
      'The Polish saying has a razor, not a straw: tonący brzytwy się chwyta.',
    ]
  ),
  ogień: page(
    [
      'To, co płonie i parzy: w kuchence, w kominku, przy ognisku.',
      'То, что горит и обжигает: в плите, камине или костре.',
      'What burns and scorches: on a cooker, in a fireplace or a campfire.',
    ],
    [
      ['zdjąć z *ognia*', 'снять с огня', 'to take off the heat'],
      ['gotować na małym *ogniu*', 'готовить на медленном огне', 'to cook on a low heat'],
      ['siedzieć przy *ogniu*', 'сидеть у огня', 'to sit by the fire'],
      ['igrać z *ogniem*', 'играть с огнём', 'to play with fire'],
      ['sztuczne *ognie*', 'фейерверк', 'fireworks'],
    ],
    [
      [
        'Zupę trzymaj na małym *ogniu* jeszcze przez dwadzieścia minut.',
        'Подержи суп на медленном огне ещё двадцать минут.',
        'Keep the soup on a low heat for another twenty minutes.',
      ],
      [
        'Czy masz *ogień*? Świeczki na torcie same się nie zapalą.',
        'Есть чем зажечь? Свечки на торте сами не загорятся.',
        'Got a light? The candles on the cake won’t light themselves.',
      ],
      [
        'W sylwestra nasz pies boi się sztucznych *ogni* i siedzi w wannie.',
        'В новогоднюю ночь наш пёс боится фейерверка и сидит в ванне.',
        'On New Year’s Eve our dog is scared of the fireworks and sits in the bath.',
      ],
    ],
    [
      ['otwarty *ogień*', 'открытый огонь', 'a naked flame'],
      ['podłożyć *ogień*', 'поджечь', 'to set fire to'],
      ['krzyżowy *ogień* pytań', 'град вопросов', 'a barrage of questions'],
    ],
    [
      'Костёр – это ognisko, пожар – pożar, а фейерверк – sztuczne ognie или fajerwerki.',
      'A campfire is ognisko, a fire that destroys things is pożar, and fireworks are sztuczne ognie or fajerwerki.',
    ]
  ),
  zapalić: page(
    [
      'Sprawić, żeby coś zaczęło się palić albo świecić.',
      'Сделать так, чтобы что-то загорелось или засветилось.',
      'To make something burn or shine.',
    ],
    [
      ['*zapalić* światło', 'включить свет', 'to switch the light on'],
      ['*zapal* świeczkę', 'зажги свечку', 'light a candle'],
      ['*zapaliliśmy* ognisko', 'мы разожгли костёр', 'we lit a campfire'],
      ['*zapalam* lampkę przy łóżku', 'я включаю ночник', 'I switch on the bedside lamp'],
      ['silnik nie chce *zapalić*', 'двигатель не заводится', 'the engine won’t start'],
    ],
    [
      [
        'Przed wejściem na klatkę *zapal* latarkę w telefonie, bo żarówka się przepaliła.',
        'Перед входом в подъезд включи фонарик на телефоне: лампочка перегорела.',
        'Switch your phone torch on before you go in, the bulb has blown.',
      ],
      [
        'W Wigilię *zapalamy* na stole świece i czekamy na pierwszą gwiazdkę.',
        'В сочельник мы зажигаем на столе свечи и ждём первую звезду.',
        'On Christmas Eve we light candles on the table and wait for the first star.',
      ],
      [
        'Bociana *zapala* wszystkie lampy, bo twierdzi, że bez świateł nie umie śpiewać.',
        'Бочана включает все лампы: говорит, что без софитов петь не умеет.',
        'Bociana switches on every lamp, claiming she can’t sing without stage lights.',
      ],
    ],
    [
      ['*zapalić* zapałkę', 'зажечь спичку', 'to strike a match'],
      ['*zapalić* gaz', 'зажечь газ', 'to light the gas'],
      ['*zapala* się kontrolka', 'загорается лампочка на панели', 'a warning light comes on'],
    ],
    [
      'Zapalić в разговоре значит и «закурить»: idę zapalić. «Включить телевизор» – włączyć, а не zapalić.',
      'Idę zapalić also means “I’m going for a smoke”; switching on a TV is włączyć, not zapalić.',
    ]
  ),
  zgasić: page(
    [
      'Sprawić, żeby coś przestało się palić albo świecić.',
      'Сделать так, чтобы огонь или свет перестал гореть.',
      'To make a fire or a light stop.',
    ],
    [
      ['*zgasić* światło', 'выключить свет', 'to switch off the light'],
      ['*zgasiłam* świeczki', 'я задула свечи', 'I blew out the candles'],
      ['nie *gaś* jeszcze lampy', 'пока не выключай лампу', 'don’t switch the lamp off yet'],
      [
        'strażacy *gaszą* pożar',
        'пожарные тушат пожар',
        'the firefighters are putting out the fire',
      ],
      ['*zgaszę* silnik', 'я заглушу двигатель', 'I’ll turn the engine off'],
    ],
    [
      [
        'Wychodząc z sali, *zgaście* światło i zamknijcie okna.',
        'Выходя из зала, выключите свет и закройте окна.',
        'When you leave the room, switch off the lights and shut the windows.',
      ],
      [
        'Ognisko trzeba *zgasić* wodą i przysypać piaskiem, zanim pójdziemy.',
        'Перед уходом костёр нужно залить водой и засыпать песком.',
        'We need to douse the campfire and cover it with sand before we go.',
      ],
      [
        'Pan Rudek *gasi* telewizor, a potem go włącza, żeby sprawdzić, czy go zgasił.',
        'Рудек выключает телевизор, а потом включает, чтобы проверить, выключил ли.',
        'Rudek switches the TV off and then on again to check he’s switched it off.',
      ],
    ],
    [
      ['*gasić* pragnienie', 'утолять жажду', 'to quench your thirst'],
      ['*gasić* pożary', 'тушить пожары', 'to put out fires, also to firefight at work'],
      ['*zgasić* silnik', 'заглушить мотор', 'to switch off the engine'],
    ],
    [
      'Повелительное – zgaś, с мягким ś: zgaś światło. А «свет погас» – światło zgasło.',
      'The imperative is zgaś; “the light went out” is światło zgasło.',
    ]
  ),
  ślad: page(
    [
      'To, co zostaje po kimś, kto tędy szedł, albo po czymś, co się stało.',
      'То, что остаётся там, где кто-то прошёл или что-то произошло.',
      'What’s left where somebody has passed or something has happened.',
    ],
    [
      ['*ślady* na śniegu', 'следы на снегу', 'tracks in the snow'],
      ['nie ma ani *śladu*', 'ни следа', 'not a trace'],
      ['iść *śladem* brata', 'идти по стопам брата', 'to follow in your brother’s footsteps'],
      ['po kawie został *ślad*', 'от кофе остался след', 'the coffee left a mark'],
      ['znaleźć dwa *ślady*', 'найти два следа', 'to find two clues'],
    ],
    [
      [
        'Policja znalazła na parapecie *ślad* buta i od razu go sfotografowała.',
        'Полиция нашла на подоконнике отпечаток обуви и сразу сфотографировала его.',
        'The police found a shoe print on the windowsill and photographed it at once.',
      ],
      [
        'Po torcie nie ma ani *śladu*, choć goście mieli przyjść dopiero o piątej.',
        'От торта не осталось и следа, хотя гости должны были прийти только в пять.',
        'There isn’t a trace of the cake left, though the guests weren’t due till five.',
      ],
      [
        'Na obrusie został *ślad* po czerwonym soku i nie chce się sprać.',
        'На скатерти остался след от красного сока и никак не отстирывается.',
        'A stain from the red juice is left on the tablecloth and won’t wash out.',
      ],
    ],
    [
      ['ani *śladu*', 'ни следа', 'not a trace'],
      ['iść w czyjeś *ślady*', 'идти по чьим-то стопам', 'to follow in somebody’s footsteps'],
      ['zatrzeć *ślady*', 'замести следы', 'to cover your tracks'],
    ],
    [
      'След после чего-то – ślad po с предложным: ślad po kawie. Родительный – śladu.',
      'A mark left by something is ślad po: ślad po kawie.',
    ]
  ),
  'zderzyć się': page(
    [
      'Uderzyć w siebie nawzajem w czasie jazdy albo marszu.',
      'Ударить друг в друга на ходу.',
      'To run into each other while moving.',
    ],
    [
      ['*zderzyć się* z tramwajem', 'столкнуться с трамваем', 'to collide with a tram'],
      ['*zderzyły się* dwa samochody', 'столкнулись две машины', 'two cars collided'],
      [
        '*zderzyliśmy się* w drzwiach',
        'мы столкнулись в дверях',
        'we bumped into each other in the doorway',
      ],
      [
        'rowerzyści często *zderzają się* na tym zakręcie',
        'велосипедисты часто сталкиваются на этом повороте',
        'cyclists often collide on this bend',
      ],
      ['uważaj, bo *się zderzycie*', 'осторожно, а то столкнётесь', 'watch out or you’ll collide'],
    ],
    [
      [
        'Przy wjeździe do garażu dwa auta *zderzyły się* bardzo wolno i bardzo głośno.',
        'У въезда в гараж две машины столкнулись очень медленно и очень громко.',
        'At the garage entrance two cars collided very slowly and very loudly.',
      ],
      [
        'Dzejson *zderzył się* z lustrzaną ścianą i przeprosił przystojnego pana.',
        'Джейсон врезался в зеркальную стену и извинился перед симпатичным мужчиной.',
        'Dzejson walked into a mirrored wall and apologised to the handsome man.',
      ],
      [
        'Jeśli *zderzysz się* z kimś na parkingu, spiszcie razem oświadczenie.',
        'Если столкнёшься с кем-то на парковке, оформите вместе европротокол.',
        'If you have a bump in a car park, write up a joint statement together.',
      ],
    ],
    [
      ['*zderzyć się* czołowo', 'столкнуться лоб в лоб', 'to collide head-on'],
      [
        '*zderzyć się* z rzeczywistością',
        'столкнуться с реальностью',
        'to come up against reality',
      ],
      ['*zderzyć się* ze ścianą', 'врезаться в стену', 'to hit a wall'],
    ]
  ),
  'poślizgnąć się': page(
    [
      'Stracić równowagę na czymś śliskim: na lodzie, mokrej podłodze albo błocie.',
      'Нога уезжает на льду, мокром полу или грязи.',
      'Your foot shoots from under you on ice, a wet floor or mud.',
    ],
    [
      ['*poślizgnąłem się* na lodzie', 'я поскользнулся на льду', 'I slipped on the ice'],
      ['uważaj, *poślizgniesz się*', 'смотри, поскользнёшься', 'careful, you’ll slip'],
      [
        'żeby się nie *poślizgnąć* w łazience',
        'чтобы не поскользнуться в ванной',
        'so as not to slip in the bathroom',
      ],
      [
        'koń *poślizgnął się* na błocie',
        'конь поскользнулся в грязи',
        'the horse slipped in the mud',
      ],
      ['babcia *się poślizgnęła*', 'бабушка поскользнулась', 'Grandma slipped'],
    ],
    [
      [
        'Mata w wannie jest po to, żeby nikt się nie *poślizgnął*.',
        'Коврик в ванне нужен, чтобы никто не поскользнулся.',
        'The bath mat is there so that nobody slips.',
      ],
      [
        'Szarlotka *poślizgnęła się* na mące, ale ciasto uratowała, trzymając je nad głową.',
        'Шарлотка поскользнулась на муке, но тесто спасла, подняв над головой.',
        'Szarlotka slipped on the flour but saved the dough by holding it overhead.',
      ],
      [
        'Na mokrych liściach łatwo się *poślizgnąć*, nawet w dobrych butach.',
        'На мокрых листьях легко поскользнуться даже в хорошей обуви.',
        'It’s easy to slip on wet leaves, even in good shoes.',
      ],
    ],
    [
      ['*poślizgnąć się* na lodzie', 'поскользнуться на льду', 'to slip on ice'],
      [
        '*poślizgnąć się* na skórce od banana',
        'поскользнуться на банановой кожуре',
        'to slip on a banana skin',
      ],
      ['*poślizgnąć się* na schodach', 'поскользнуться на лестнице', 'to slip on the stairs'],
    ]
  ),
};
