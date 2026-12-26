import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  skok: page(
    [
      'Odbijasz się od ziemi i lecisz. Także nagła zmiana, np. cen.',
      'Оттолкнулся и летишь. А ещё так говорят о резкой перемене, например цен.',
      'You push off the ground and fly. Also a sudden change, say in prices.',
    ],
    [
      ['*skok* do wody', 'прыжок в воду', 'a dive into the water'],
      ['*skoki* narciarskie', 'прыжки с трамплина', 'ski jumping'],
      ['nagły *skok* cen', 'резкий скачок цен', 'a sharp jump in prices'],
      ['przed *skokiem* weź oddech', 'перед прыжком вдохни', 'take a breath before the jump'],
      ['nie boję się *skoków*', 'прыжков я не боюсь', 'I’m not afraid of jumps'],
    ],
    [
      [
        'W niedzielę cała rodzina ogląda *skoki* narciarskie i je rosół.',
        'По воскресеньям вся семья смотрит прыжки с трамплина и ест бульон.',
        'On Sunday the whole family watches ski jumping and eats chicken soup.',
      ],
      [
        'Po *skoku* cen prądu Teodor gasi światło nawet u sąsiada.',
        'После скачка цен на электричество Теодор гасит свет даже у соседа.',
        'Since the jump in electricity prices Teodor has been switching off the lights even at his neighbour’s.',
      ],
      [
        'Ten basen jest za płytki na *skoki*.',
        'Этот бассейн слишком мелкий для прыжков.',
        'This pool is too shallow for diving.',
      ],
    ],
    [
      ['*skok* w dal', 'прыжок в длину', 'the long jump'],
      ['*skok* wzwyż', 'прыжок в высоту', 'the high jump'],
    ]
  ),
  wpisać: page(
    [
      'Napisać coś w odpowiednim miejscu: w formularzu, na listę, w telefonie.',
      'Написать что-то там, где положено: в бланке, в списке, в поле на экране.',
      'To write something where it belongs: in a form, on a list, in a box on a screen.',
    ],
    [
      ['*wpisz* kod', 'введи код', 'type in the code'],
      ['*wpisałam* się na listę', 'я записалась в список', 'I’ve put my name on the list'],
      [
        '*wpisuję* adres w nawigację',
        'вбиваю адрес в навигатор',
        'I’m typing the address into the satnav',
      ],
      ['*wpiszemy* to do umowy', 'мы внесём это в договор', 'we’ll put that into the contract'],
      ['nic tu nie *wpisujcie*', 'ничего сюда не вписывайте', 'don’t write anything in here'],
    ],
    [
      [
        'Lekarz *wpisał* mój numer do systemu i system się zawiesił.',
        'Врач ввёл мой номер в систему, и система зависла.',
        'The doctor entered my number into the system and the system froze.',
      ],
      [
        'Proszę *wpisać* nazwisko tak, jak w paszporcie.',
        'Напишите, пожалуйста, фамилию так, как в паспорте.',
        'Please enter your surname as it appears in your passport.',
      ],
      [
        'Karolina *wpisuje* urodziny wszystkich do kalendarza, a potem i tak zapomina.',
        'Каролина заносит все дни рождения в календарь и всё равно потом забывает.',
        'Karolina puts everybody’s birthday in her calendar and then forgets anyway.',
      ],
    ],
    [
      ['*wpisać* kod PIN', 'ввести ПИН-код', 'to enter a PIN'],
      ['*wpisać* na listę', 'внести в список', 'to put on a list'],
    ],
    [
      'Записаться к врачу – это zapisać się, а wpisać się – поставить своё имя в список или в книгу гостей.',
      'Booking a doctor is zapisać się; wpisać się means putting your name on a list or in a guest book.',
    ]
  ),
  panować: page(
    [
      'O ciszy, tłoku albo modzie: być wszędzie w jakimś miejscu. Także: rządzić krajem.',
      'Где-то повсюду тишина, толчея или мода. А ещё так говорят о королях и о власти над собой.',
      'When silence, a crowd or a fashion is everywhere. Also what a king does.',
    ],
    [
      ['*panuje* grypa', 'ходит грипп', 'there’s flu going round'],
      ['król *panował* długo', 'король правил долго', 'the king reigned for a long time'],
      ['*panuj* nad sobą', 'держи себя в руках', 'control yourself'],
      [
        'w szkole *panują* jasne zasady',
        'в школе действуют ясные правила',
        'the school has clear rules',
      ],
      ['*panujemy* nad sytuacją', 'ситуация под контролем', 'we have things under control'],
    ],
    [
      [
        'W bibliotece *panował* taki spokój, że profesor zasnął nad katalogiem.',
        'В библиотеке было так спокойно, что профессор уснул над каталогом.',
        'It was so peaceful in the library that the professor fell asleep over the catalogue.',
      ],
      [
        'W tym roku *panuje* moda na szerokie spodnie.',
        'В этом году в моде широкие брюки.',
        'Wide trousers are in fashion this year.',
      ],
      [
        'Nauczycielka świetnie *panuje* nad klasą, nawet w piątek po obiedzie.',
        'Учительница отлично держит класс, даже в пятницу после обеда.',
        'The teacher has the class well in hand, even on a Friday after lunch.',
      ],
    ],
    [
      ['*panować* nad emocjami', 'владеть своими эмоциями', 'to control one’s emotions'],
      ['*panuje* przekonanie, że…', 'принято считать, что…', 'it is widely believed that…'],
    ],
    [
      'Контролировать что-то – panować nad и творительный: panuję nad sytuacją, nad nerwami.',
      'To be in control of something is panować nad with the instrumental: nad sytuacją, nad nerwami.',
    ]
  ),
  brytyjski: page(
    [
      'Z Wielkiej Brytanii: Anglii, Szkocji albo Walii.',
      'Из Великобритании: из Англии, Шотландии или Уэльса.',
      'From Great Britain: from England, Scotland or Wales.',
    ],
    [
      ['*brytyjski* akcent', 'британский акцент', 'a British accent'],
      ['*brytyjska* telewizja', 'британское телевидение', 'British television'],
      ['*brytyjscy* turyści', 'британские туристы', 'British tourists'],
      [
        'seria *brytyjskich* kryminałów',
        'серия британских детективов',
        'a series of British crime novels',
      ],
      ['w *brytyjskim* filmie', 'в британском фильме', 'in a British film'],
    ],
    [
      [
        'Na *brytyjskich* drogach jeździ się lewą stroną.',
        'На британских дорогах ездят по левой стороне.',
        'On British roads you drive on the left.',
      ],
      [
        'Profesor kupił *brytyjską* gazetę i od rana udaje lorda.',
        'Профессор купил британскую газету и с утра изображает лорда.',
        'The professor bought a British newspaper and has been playing the lord since morning.',
      ],
      [
        'Ta wtyczka jest *brytyjska*, potrzebujesz przejściówki.',
        'Это британская вилка, тебе нужен переходник.',
        'That’s a British plug, you need an adapter.',
      ],
    ],
    [
      ['*brytyjskie* obywatelstwo', 'британское гражданство', 'British citizenship'],
      ['*brytyjska* rodzina królewska', 'британская королевская семья', 'the British royal family'],
    ],
    [
      'С большой буквы – только люди: Brytyjczyk. Прилагательное brytyjski – с маленькой.',
      'The people take a capital, Brytyjczyk, but the adjective brytyjski does not.',
    ]
  ),
  tor: page(
    [
      'Dwie szyny, po których jedzie pociąg, albo droga do wyścigów.',
      'Два рельса, по которым идёт поезд, или дорожка, по которой гоняют и плавают.',
      'The two rails a train runs on, or a course for racing.',
    ],
    [
      ['nie przechodź przez *tory*', 'не переходи через пути', 'don’t cross the tracks'],
      [
        'peron drugi, *tor* czwarty',
        'вторая платформа, четвёртый путь',
        'platform two, track four',
      ],
      ['płynę trzecim *torem*', 'я плыву по третьей дорожке', 'I’m swimming in lane three'],
      ['na *torze* wyścigowym', 'на гоночной трассе', 'on the race track'],
      ['wrócić na dawne *tory*', 'вернуться в прежнюю колею', 'to get back on track'],
    ],
    [
      [
        'Tramwaj stoi, bo ktoś zaparkował na *torach*.',
        'Трамвай стоит, потому что кто-то припарковался на путях.',
        'The tram has stopped because somebody has parked on the tracks.',
      ],
      [
        'Po świętach życie powoli wraca na swoje *tory*, a lodówka wciąż pęka w szwach.',
        'После праздников жизнь потихоньку входит в колею, а холодильник всё ещё ломится от еды.',
        'After the holidays life is slowly getting back on track, though the fridge is still bursting.',
      ],
      [
        'Na basenie wolny *tor* to zawsze ten z zimną wodą.',
        'В бассейне свободна всегда та дорожка, где вода холодная.',
        'At the pool the free lane is always the one with the cold water.',
      ],
    ],
    [
      ['*tor* kolejowy', 'железнодорожный путь', 'a railway track'],
      ['*tor* przeszkód', 'полоса препятствий', 'an obstacle course'],
    ],
    [
      'На вокзале «путь» – это tor, а не droga: pociąg stoi na torze drugim przy peronie pierwszym.',
      'At a station tor is the track and peron the platform: tor drugi przy peronie pierwszym.',
    ]
  ),
  jasno: page(
    [
      'Jest dużo światła albo coś mówisz tak, że nie ma wątpliwości.',
      'Когда много света или когда говорят так, что всё понятно.',
      'There’s plenty of light, or something is said so that there’s no doubt.',
    ],
    [
      ['robi się *jasno*', 'светает', 'it’s getting light'],
      ['mówię *jasno*', 'я говорю прямо', 'I’m saying it clearly'],
      ['*jasno* świeci', 'ярко светит', 'it shines brightly'],
      ['*jasno* z tego wynika, że…', 'из этого ясно следует, что…', 'it clearly follows that…'],
      ['ubierz się na *jasno*', 'оденься в светлое', 'wear light colours'],
    ],
    [
      [
        'W kuchni jest tak *jasno*, że widać każdy okruszek.',
        'На кухне так светло, что видно каждую крошку.',
        'It’s so bright in the kitchen that you can see every crumb.',
      ],
      [
        'Szefowa *jasno* powiedziała, że w piątek kończymy o trzeciej.',
        'Начальница ясно сказала, что в пятницу мы заканчиваем в три.',
        'The boss made it clear that we finish at three on Friday.',
      ],
      [
        'Zimą idę do pracy po ciemku, a kiedy jest *jasno*, siedzę w biurze.',
        'Зимой я иду на работу в темноте, а когда светло, сижу в офисе.',
        'In winter I go to work in the dark, and while it’s light I sit in the office.',
      ],
    ],
    [
      ['*jasno* i wyraźnie', 'ясно и чётко', 'loud and clear'],
      ['postawić sprawę *jasno*', 'прямо поставить вопрос', 'to make things plain'],
    ],
    [
      '«Ясно!» в смысле «понял» – это jasne, не jasno. Jasne отвечают и вместо «конечно».',
      'As an answer, “right!” or “sure!” is jasne, not jasno.',
    ]
  ),
  postępować: page(
    [
      'Zachować się w jakiś sposób w ważnej sprawie.',
      'Вести себя так или иначе в серьёзном деле. А о работе или болезни – идти вперёд.',
      'To behave in a certain way when it matters. Of work: to move forward.',
    ],
    [
      ['dobrze *postąpiłaś*', 'это был правильный поступок', 'you did the right thing'],
      ['tak się nie *postępuje*', 'так не поступают', 'that’s not the way to behave'],
      [
        'budowa szybko *postępuje*',
        'стройка быстро продвигается',
        'the building work is coming on fast',
      ],
      ['*postępuj* według przepisu', 'действуй по рецепту', 'follow the recipe'],
      ['jak mam *postąpić*?', 'как мне поступить?', 'what should I do?'],
    ],
    [
      [
        'Teodor zawsze *postępuje* zgodnie z instrukcją, nawet przy herbacie.',
        'Теодор всегда действует по инструкции, даже когда заваривает чай.',
        'Teodor always goes by the instructions, even when making tea.',
      ],
      [
        'Nie wiem, jak bym *postąpił* na twoim miejscu.',
        'Не знаю, как бы я поступил на твоём месте.',
        'I don’t know what I’d do in your place.',
      ],
      [
        'Remont *postępuje*: wczoraj zniknęła ściana, dziś fachowiec.',
        'Ремонт продвигается: вчера исчезла стена, сегодня мастер.',
        'The renovation is progressing: yesterday a wall vanished, today the builder.',
      ],
    ],
    [
      ['*postępować* zgodnie z przepisami', 'действовать по правилам', 'to follow the regulations'],
      ['*postąpić* uczciwie', 'поступить честно', 'to do the honest thing'],
    ],
    [
      '«Поступить в университет» – не postąpić, а dostać się na studia. И «поступило письмо» – przyszedł list.',
      'It doesn’t mean getting into university (dostać się na studia) or a letter arriving (przyszedł list).',
    ]
  ),
  pułkownik: page(
    [
      'Wysoki stopień w wojsku, tuż przed generałem.',
      'Высокое воинское звание, следующее – уже генерал.',
      'A high army rank, just below a general.',
    ],
    [
      ['pan *pułkownik*', 'господин полковник', 'the colonel'],
      ['rozkaz *pułkownika*', 'приказ полковника', 'the colonel’s order'],
      ['zameldować *pułkownikowi*', 'доложить полковнику', 'to report to the colonel'],
      ['rozmawiał z *pułkownikiem*', 'он разговаривал с полковником', 'he spoke to the colonel'],
      ['dwaj *pułkownicy*', 'два полковника', 'two colonels'],
    ],
    [
      [
        'Ten starszy pan z parku to emerytowany *pułkownik*.',
        'Этот пожилой господин из парка – полковник в отставке.',
        'The elderly gentleman in the park is a retired colonel.',
      ],
      [
        'W serialu *pułkownik* przez dziesięć odcinków szuka swojego psa.',
        'В сериале полковник десять серий ищет свою собаку.',
        'In the series the colonel spends ten episodes looking for his dog.',
      ],
      [
        'Ulica nosi imię *pułkownika*, który bronił miasta.',
        'Улица названа в честь полковника, защищавшего город.',
        'The street is named after a colonel who defended the town.',
      ],
    ],
    [
      ['stopień *pułkownika*', 'звание полковника', 'the rank of colonel'],
      ['awansować na *pułkownika*', 'получить звание полковника', 'to be promoted to colonel'],
    ]
  ),
  przesłać: page(
    [
      'Wysłać komuś coś dalej, najczęściej przez internet lub telefon.',
      'Отправить кому-то, обычно по электронной почте или в мессенджере, часто то, что уже есть у тебя.',
      'To send something on to somebody, usually by email or phone.',
    ],
    [
      ['*prześlij* mi adres', 'скинь мне адрес', 'send me the address'],
      ['*prześlę* ci jutro', 'пришлю тебе завтра', 'I’ll send it to you tomorrow'],
      ['*przesyłam* pozdrowienia', 'передаю привет', 'I send my regards'],
      [
        '*przesłaliśmy* dokumenty do urzędu',
        'мы отправили документы в учреждение',
        'we’ve sent the documents to the office',
      ],
      [
        'proszę nie *przesyłać* tego dalej',
        'пожалуйста, не пересылайте это',
        'please don’t forward this',
      ],
    ],
    [
      [
        '*Przesyłam* w załączniku umowę do podpisu.',
        'Во вложении отправляю договор на подпись.',
        'I’m attaching the contract for signature.',
      ],
      [
        'Bociana *przesłała* mi nagranie z próby, całe cztery godziny.',
        'Бочана прислала мне запись репетиции, все четыре часа.',
        'Bociana sent me the recording of the rehearsal, all four hours of it.',
      ],
      [
        'Kto ci to *przesłał*, ten ma za dużo wolnego czasu.',
        'У того, кто тебе это прислал, слишком много свободного времени.',
        'Whoever sent you that has too much time on their hands.',
      ],
    ],
    [
      ['*przesłać* mailem', 'отправить по электронной почте', 'to send by email'],
      ['*przesłać* kurierem', 'отправить курьером', 'to send by courier'],
    ],
    [
      'Основа меняется: przesłać, но prześlę, prześlesz; приказ – prześlij.',
      'Watch the stem: przesłać, but prześlę, prześlesz, and the command is prześlij.',
    ]
  ),
  elektryczny: page(
    [
      'Działa na prąd albo ma z nim coś wspólnego.',
      'Работает от электричества или связано с ним.',
      'It runs on electricity or has to do with it.',
    ],
    [
      ['*elektryczny* czajnik', 'электрический чайник', 'an electric kettle'],
      ['*elektryczna* hulajnoga', 'электросамокат', 'an electric scooter'],
      ['*elektryczne* ogrzewanie', 'электроотопление', 'electric heating'],
      ['jechać *elektrycznym* samochodem', 'ехать на электромобиле', 'to drive an electric car'],
      ['nie mamy tu instalacji *elektrycznej*', 'здесь нет проводки', 'there’s no wiring here'],
    ],
    [
      [
        'Na *elektrycznej* hulajnodze pan Rudek jedzie wolniej, niż chodzi.',
        'На электросамокате Рудек едет медленнее, чем ходит пешком.',
        'On an electric scooter Rudek goes slower than he walks.',
      ],
      [
        'Zimą rachunki za *elektryczne* ogrzewanie są wysokie.',
        'Зимой счета за электрическое отопление большие.',
        'In winter the bills for electric heating are high.',
      ],
      [
        'Teodor sprawdził gniazdka i całą instalację *elektryczną*.',
        'Теодор проверил розетки и всю проводку.',
        'Teodor checked the sockets and all the wiring.',
      ],
    ],
    [
      ['gitara *elektryczna*', 'электрогитара', 'an electric guitar'],
      ['prąd *elektryczny*', 'электрический ток', 'electric current'],
    ]
  ),
  zakończyć: page(
    [
      'Doprowadzić coś do końca, zwykle oficjalnie: rozmowę, pracę, sezon.',
      'Довести до конца, часто официально: разговор, работу, сезон.',
      'To bring something to an end, often formally: a talk, a job, a season.',
    ],
    [
      ['*zakończmy* na dziś', 'на сегодня всё', 'let’s call it a day'],
      ['*zakończył* studia', 'он окончил учёбу', 'he finished his studies'],
      ['*zakończę* krótko', 'закончу коротко', 'I’ll finish briefly'],
      ['mecz *zakończył* się remisem', 'матч закончился вничью', 'the match ended in a draw'],
      [
        'budowę *zakończą* w maju',
        'стройку завершат в мае',
        'the building work will finish in May',
      ],
    ],
    [
      [
        'Profesor *zakończył* wykład słowami „a teraz wstęp”.',
        'Профессор закончил лекцию словами «а теперь вступление».',
        'The professor ended his lecture with the words “and now the introduction”.',
      ],
      [
        'Proszę *zakończyć* rozmowę, zaraz startujemy.',
        'Пожалуйста, заканчивайте разговор, мы сейчас взлетаем.',
        'Please end your call, we’re about to take off.',
      ],
      [
        'Festiwal *zakończy* się koncertem na rynku.',
        'Фестиваль завершится концертом на площади.',
        'The festival will close with a concert in the square.',
      ],
    ],
    [
      ['*zakończyć* się sukcesem', 'увенчаться успехом', 'to end in success'],
      ['*zakończyć* sezon', 'закрыть сезон', 'to close the season'],
    ]
  ),
  zwycięzca: page(
    [
      'Ktoś, kto wygrał: mecz, konkurs albo wybory.',
      'Тот, кто выиграл: матч, конкурс или выборы.',
      'Somebody who has won a match, a competition or an election.',
    ],
    [
      ['brawa dla *zwycięzcy*', 'аплодисменты победителю', 'a round of applause for the winner'],
      ['wyłonić *zwycięzcę*', 'определить победителя', 'to pick a winner'],
      [
        'być *zwycięzcą* turnieju',
        'быть победителем турнира',
        'to be the winner of the tournament',
      ],
      ['lista *zwycięzców*', 'список победителей', 'the list of winners'],
      ['nagrody dla *zwycięzców*', 'призы победителям', 'prizes for the winners'],
    ],
    [
      [
        '*Zwycięzcę* loterii ogłosimy w piątek o dwunastej.',
        'Победителя лотереи объявим в пятницу в двенадцать.',
        'We’ll announce the winner of the raffle on Friday at noon.',
      ],
      [
        'W domowym turnieju szachowym jedynym *zwycięzcą* był kot, który zjadł skoczka.',
        'В домашнем шахматном турнире единственным победителем оказался кот, съевший коня.',
        'The only winner of our home chess tournament was the cat, which ate a knight.',
      ],
      [
        '*Zwycięzcy* konkursu pojadą na tydzień w góry.',
        'Победители конкурса поедут на неделю в горы.',
        'The competition winners will go to the mountains for a week.',
      ],
    ],
    [
      ['*zwycięzca* konkursu', 'победитель конкурса', 'the winner of a competition'],
      ['czuć się *zwycięzcą*', 'чувствовать себя победителем', 'to feel like a winner'],
    ],
    [
      'Мужское слово, а склоняется как женское: tego zwycięzcy, widzę zwycięzcę. Но во множественном: ci zwycięzcy, tych zwycięzców.',
      'Masculine, but declined like a feminine noun in the singular: widzę zwycięzcę, tego zwycięzcy.',
    ]
  ),
  upadek: page(
    [
      'Ktoś lub coś spada na ziemię. Także koniec państwa albo firmy.',
      'Когда кто-то или что-то падает. А ещё это крах государства или фирмы.',
      'Somebody or something falling down. Also the end of a state or a company.',
    ],
    [
      ['bolesny *upadek*', 'болезненное падение', 'a painful fall'],
      ['*upadek* cesarstwa', 'падение империи', 'the fall of an empire'],
      ['po *upadku* boli łokieć', 'после падения болит локоть', 'the elbow hurts after the fall'],
      ['chronić przed *upadkiem*', 'защищать от падения', 'to protect against falls'],
      ['wzloty i *upadki*', 'взлёты и падения', 'ups and downs'],
    ],
    [
      [
        'Etui chroni telefon przed *upadkami*, ale nie przed herbatą.',
        'Чехол защищает телефон от падений, но не от чая.',
        'The case protects the phone against drops, but not against tea.',
      ],
      [
        'Na lekcji historii mówiliśmy o *upadku* Rzymu.',
        'На уроке истории мы говорили о падении Рима.',
        'In the history lesson we talked about the fall of Rome.',
      ],
      [
        'Firma była na skraju *upadku*, ale uratował ją nowy klient.',
        'Фирма была на грани краха, но её спас новый клиент.',
        'The company was on the verge of collapse, but a new client saved it.',
      ],
    ],
    [
      ['na skraju *upadku*', 'на грани краха', 'on the brink of collapse'],
      ['*upadek* ze schodów', 'падение с лестницы', 'a fall down the stairs'],
    ]
  ),
  japoński: page(
    [
      'Z Japonii. „Po japońsku” to w tym języku.',
      'Из Японии или на этом языке.',
      'From Japan, or in that language.',
    ],
    [
      ['*japoński* samochód', 'японская машина', 'a Japanese car'],
      ['*japońska* kuchnia', 'японская кухня', 'Japanese cooking'],
      ['*japońscy* turyści', 'японские туристы', 'Japanese tourists'],
      ['w *japońskim* pociągu', 'в японском поезде', 'on a Japanese train'],
      [
        'nie znam *japońskiej* gramatyki',
        'японской грамматики я не знаю',
        'I don’t know Japanese grammar',
      ],
    ],
    [
      [
        'Szarlotka upiekła *japoński* sernik i wyszedł lekki jak chmura.',
        'Шарлотка испекла японский чизкейк, и он вышел лёгкий, как облако.',
        'Szarlotka baked a Japanese cheesecake and it came out as light as a cloud.',
      ],
      [
        'Instrukcja jest tylko w *japońskiej* wersji, więc patrzymy na obrazki.',
        'Инструкция есть только в японской версии, поэтому мы смотрим на картинки.',
        'The instructions only come in a Japanese version, so we’re looking at the pictures.',
      ],
      [
        'W parku otworzyli *japoński* ogród z mostkiem i karpiami.',
        'В парке открыли японский сад с мостиком и карпами.',
        'A Japanese garden with a little bridge and carp has opened in the park.',
      ],
    ],
    [
      ['*japońskie* słówka', 'японские слова', 'Japanese vocabulary'],
      ['*japońska* herbata', 'японский чай', 'Japanese tea'],
    ]
  ),
  chłop: page(
    [
      'Dawniej ktoś, kto uprawiał ziemię. Potocznie: po prostu mężczyzna.',
      'Когда-то – тот, кто пахал землю. В разговоре – просто мужчина, «мужик».',
      'In the past, somebody who farmed the land. In everyday speech, simply a man.',
    ],
    [
      ['porządny *chłop*', 'нормальный мужик', 'a decent bloke'],
      ['życie *chłopa*', 'жизнь крестьянина', 'the life of a peasant'],
      ['dać ziemię *chłopom*', 'дать землю крестьянам', 'to give land to the peasants'],
      [
        'z tym *chłopem* można pogadać',
        'с этим мужиком можно поговорить',
        'you can have a chat with this bloke',
      ],
      ['czterech *chłopów*', 'четверо мужиков', 'four blokes'],
    ],
    [
      [
        'Sąsiad to dobry *chłop*, zawsze pożyczy wiertarkę.',
        'Сосед – хороший мужик, всегда одолжит дрель.',
        'Our neighbour is a good bloke, he’ll always lend you a drill.',
      ],
      [
        'W muzeum pokazują, jak mieszkali *chłopi* sto lat temu.',
        'В музее показывают, как жили крестьяне сто лет назад.',
        'The museum shows how peasants lived a hundred years ago.',
      ],
      [
        'Trzech *chłopów* niosło szafę, a czwarty mówił, którędy.',
        'Трое мужиков несли шкаф, а четвёртый показывал дорогу.',
        'Three blokes carried the wardrobe and a fourth told them which way.',
      ],
    ],
    [
      ['*chłop* jak dąb', 'здоровяк', 'a great big fellow'],
      ['swój *chłop*', 'свой в доску', 'one of us'],
    ],
    [
      'Mój chłop – разговорное «мой мужик», о муже или парне. А мальчик – chłopiec или chłopak.',
      'A boy is chłopiec; mój chłop is a colloquial “my man”.',
    ]
  ),
  skład: page(
    [
      'Z czego albo z kogo coś się składa. Także miejsce, gdzie trzyma się towar.',
      'Из чего или из кого что-то состоит: продукт, команда. А ещё место, где хранят товар.',
      'What or who something is made of: a food, a team. Also a place where goods are kept.',
    ],
    [
      ['sprawdź *skład*', 'проверь состав', 'check the ingredients'],
      ['grać w pełnym *składzie*', 'играть в полном составе', 'to play with a full team'],
      [
        'wchodzić w *skład* komisji',
        'входить в состав комиссии',
        'to be a member of the committee',
      ],
      ['zarządzać *składem* węgla', 'управлять угольным складом', 'to run a coal yard'],
      ['zmiana *składu* drużyny', 'изменение состава команды', 'a change to the team'],
    ],
    [
      [
        'Trener ogłosi *skład* godzinę przed meczem.',
        'Тренер объявит состав за час до матча.',
        'The coach will announce the line-up an hour before the match.',
      ],
      [
        'Im krótszy *skład* na słoiku, tym lepiej.',
        'Чем короче состав на банке, тем лучше.',
        'The shorter the list of ingredients on the jar, the better.',
      ],
      [
        'W *skład* zestawu wchodzą dwa talerze i jeden kubek.',
        'В набор входят две тарелки и одна кружка.',
        'The set consists of two plates and one mug.',
      ],
    ],
    [
      ['*skład* chemiczny', 'химический состав', 'the chemical composition'],
      [
        'jak słoń w *składzie* porcelany',
        'как слон в посудной лавке',
        'like a bull in a china shop',
      ],
    ],
    [
      'Склад для товаров сегодня чаще magazyn. «Склад» характера – не skład, а usposobienie.',
      'A warehouse today is usually magazyn; skład most often means ingredients or a line-up.',
    ]
  ),
  przejechać: page(
    [
      'Jechać przez coś, obok czegoś albo jakiś kawałek drogi.',
      'Проехать сколько-то, через что-то или мимо нужного места.',
      'To drive or ride a distance, across something or past a place.',
    ],
    [
      ['*przejechać* przez most', 'проехать по мосту', 'to cross a bridge'],
      ['*przejechałam* swój przystanek', 'я проехала свою остановку', 'I missed my stop'],
      [
        'pociąg *przejeżdża* przez tunel',
        'поезд проезжает через туннель',
        'the train goes through a tunnel',
      ],
      [
        '*przejedziemy* sto kilometrów',
        'мы проедем сто километров',
        'we’ll cover a hundred kilometres',
      ],
      ['proszę *przejechać* kartą', 'проведите картой', 'please swipe your card'],
    ],
    [
      [
        'Tak się zaczytałem, że *przejechałem* trzy przystanki.',
        'Я так зачитался, что проехал три остановки.',
        'I was so deep in my book that I went three stops too far.',
      ],
      [
        'Autobus *przejeżdża* obok szkoły i cukierni.',
        'Автобус проезжает мимо школы и кондитерской.',
        'The bus goes past the school and the cake shop.',
      ],
      [
        'Czy da się tędy *przejechać* wózkiem?',
        'Здесь можно проехать с коляской?',
        'Can you get through this way with a pushchair?',
      ],
    ],
    [
      ['*przejechać* przez skrzyżowanie', 'проехать перекрёсток', 'to drive across a junction'],
      ['*przejechać* się na rowerze', 'прокатиться на велосипеде', 'to go for a bike ride'],
    ],
    [
      'Przejechać się – это прокатиться, а в разговоре ещё и «обжечься, ошибиться в расчётах».',
      'Przejechać się means to go for a ride and, informally, to come unstuck.',
    ]
  ),
  motyw: page(
    [
      'Powód, dla którego ktoś coś robi, albo wzór czy temat, który wraca.',
      'Причина поступка, а ещё узор или тема, которые повторяются.',
      'The reason somebody does something, or a pattern or theme that keeps coming back.',
    ],
    [
      ['*motyw* działania', 'мотив поступка', 'the motive for an action'],
      ['główny *motyw* filmu', 'главная тема фильма', 'the main theme of the film'],
      ['tapeta z *motywem* liści', 'обои с листьями', 'wallpaper with a leaf pattern'],
      ['szukać *motywów*', 'искать мотивы', 'to look for motives'],
      ['książka o *motywie* podróży', 'книга о теме путешествия', 'a book on the journey motif'],
    ],
    [
      [
        'Detektyw z serialu zna *motyw* już w drugiej minucie.',
        'Детектив из сериала знает мотив уже на второй минуте.',
        'The detective in the series knows the motive by the second minute.',
      ],
      [
        '*Motyw* z tej piosenki chodzi mi po głowie od rana.',
        'Мотив из этой песни с утра крутится у меня в голове.',
        'The tune from that song has been going round my head all morning.',
      ],
      [
        'Na maturze trzeba było opisać *motyw* drogi w literaturze.',
        'На выпускном экзамене нужно было описать тему дороги в литературе.',
        'In the school-leaving exam we had to write about the road as a motif in literature.',
      ],
    ],
    [
      ['*motyw* przewodni', 'лейтмотив', 'the leading theme'],
      ['*motyw* muzyczny', 'музыкальная тема', 'a musical theme'],
    ]
  ),
  spory: page(
    [
      'Dość duży, większy, niż można by myśleć.',
      'Довольно большой, больше, чем можно было ожидать.',
      'Quite big, bigger than you might expect.',
    ],
    [
      ['*spory* kawałek', 'порядочный кусок', 'a good-sized piece'],
      ['*spora* odległość', 'приличное расстояние', 'quite a distance'],
      ['*spore* szanse', 'неплохие шансы', 'a fair chance'],
      ['ze *sporym* opóźnieniem', 'с порядочным опозданием', 'with a considerable delay'],
      ['po *sporej* przerwie', 'после изрядного перерыва', 'after quite a long break'],
    ],
    [
      [
        'Do dworca jest jeszcze *spory* kawałek, jedźmy tramwajem.',
        'До вокзала ещё порядочно, давай поедем на трамвае.',
        'It’s still a fair way to the station, let’s take the tram.',
      ],
      [
        'Profesor znalazł w płaszczu *sporą* sumę i okazało się, że to nie jego płaszcz.',
        'Профессор нашёл в плаще приличную сумму, а потом оказалось, что плащ не его.',
        'The professor found a tidy sum in his coat, and then it turned out it wasn’t his coat.',
      ],
      [
        'Kurs cieszy się *sporym* zainteresowaniem.',
        'Курс пользуется немалым интересом.',
        'There’s considerable interest in the course.',
      ],
    ],
    [
      ['*spora* część', 'немалая часть', 'a large part'],
      ['mieć *spore* doświadczenie', 'иметь солидный опыт', 'to have plenty of experience'],
    ],
    [
      'Spory – не «спорный» (тот по-польски sporny): spory kawałek – это порядочный кусок.',
      'As an adjective it means “considerable”; “debatable” is sporny.',
    ]
  ),
  krzywda: page(
    [
      'Zło albo ból, który ktoś komuś robi.',
      'Зло, боль или несправедливость, причинённые кому-то.',
      'Harm, hurt or injustice done to somebody.',
    ],
    [
      ['zrobić komuś *krzywdę*', 'причинить кому-то вред', 'to hurt somebody'],
      ['*krzywda* mu się nie dzieje', 'не так уж ему и плохо', 'he’s doing all right'],
      ['poczucie *krzywdy*', 'чувство обиды', 'a sense of grievance'],
      [
        'cieszyć się cudzą *krzywdą*',
        'радоваться чужой беде',
        'to enjoy other people’s misfortune',
      ],
      ['pamiętać dawne *krzywdy*', 'помнить старые обиды', 'to remember old wrongs'],
    ],
    [
      [
        'Sweter leży na krześle i nikomu nie dzieje się *krzywda*.',
        'Свитер лежит на стуле, и никому от этого не плохо.',
        'The jumper is lying on the chair and nobody is any the worse for it.',
      ],
      [
        'Proszę uważać, żeby dziecko nie zrobiło sobie *krzywdy*.',
        'Следите, чтобы ребёнок не поранился.',
        'Please make sure the child doesn’t hurt itself.',
      ],
      [
        'Mój pies ma poczucie *krzywdy*, bo dostał tylko dwa śniadania.',
        'Моя собака чувствует себя обиженной: ей дали всего два завтрака.',
        'My dog feels hard done by, having been given only two breakfasts.',
      ],
    ],
    [
      ['wyrządzić *krzywdę*', 'нанести вред', 'to do harm'],
      ['naprawić *krzywdę*', 'исправить причинённое зло', 'to right a wrong'],
    ],
    [
      'Krzywda – не «кривда» из сказок и шире, чем «обида»: zrobić sobie krzywdę – пораниться. Обидеться – obrazić się.',
      'It covers injury too: zrobić sobie krzywdę is to hurt yourself. To take offence is obrazić się.',
    ]
  ),
  ostatecznie: page(
    [
      'Tak, że już się nic nie zmieni, albo po wszystkich rozmowach i próbach.',
      'Так, что больше не меняется, или после всех раздумий.',
      'So that nothing more will change, or after all the discussion.',
    ],
    [
      ['*ostatecznie* zdecydowałem', 'я окончательно решил', 'I’ve made up my mind'],
      [
        '*ostatecznie* wygrała nasza drużyna',
        'в итоге победила наша команда',
        'in the end our team won',
      ],
      [
        'nic nie jest *ostatecznie* ustalone',
        'ничего пока окончательно не решено',
        'nothing has been finally agreed',
      ],
      [
        '*ostatecznie* możemy iść pieszo',
        'на худой конец пойдём пешком',
        'if it comes to it, we can walk',
      ],
      [
        '*ostatecznie* to tylko herbata',
        'в конце концов, это всего лишь чай',
        'after all, it’s only tea',
      ],
    ],
    [
      [
        'Termin spotkania potwierdzimy *ostatecznie* w czwartek.',
        'Окончательно время встречи мы подтвердим в четверг.',
        'We’ll give final confirmation of the meeting time on Thursday.',
      ],
      [
        'Teodor porównał osiem odkurzaczy i *ostatecznie* kupił miotłę.',
        'Теодор сравнил восемь пылесосов и в итоге купил метлу.',
        'Teodor compared eight vacuum cleaners and finally bought a broom.',
      ],
      [
        'Jeśli nie będzie pociągu, *ostatecznie* weźmiemy taksówkę.',
        'Если поезда не будет, на крайний случай возьмём такси.',
        'If there’s no train, we can always take a taxi.',
      ],
    ],
    [
      ['*ostatecznie* i nieodwołalnie', 'окончательно и бесповоротно', 'finally and for good'],
      ['jeszcze nie *ostatecznie*', 'пока не окончательно', 'not finally yet'],
    ]
  ),
  poparcie: page(
    [
      'Kiedy ktoś jest „za” i pomaga, żeby tak się stało.',
      'Когда кто-то «за» и помогает, чтобы так и было. Часто о выборах и проектах.',
      'Being in favour of something and helping it happen.',
    ],
    [
      ['mieć *poparcie*', 'пользоваться поддержкой', 'to have support'],
      ['szukać *poparcia*', 'искать поддержки', 'to look for backing'],
      ['list z *poparciem*', 'письмо в поддержку', 'a letter of support'],
      ['rosnące *poparcie* społeczne', 'растущая поддержка общества', 'growing public support'],
      [
        'dzięki *poparciu* sąsiadów',
        'благодаря поддержке соседей',
        'thanks to the neighbours’ backing',
      ],
    ],
    [
      [
        'Sondaż pokazał, że *poparcie* dla nowej ustawy spadło.',
        'Опрос показал, что поддержка нового закона упала.',
        'The poll showed that support for the new law has fallen.',
      ],
      [
        'Bez *poparcia* szefowej nie dostaniemy nowego ekspresu do kawy.',
        'Без поддержки начальницы нам не видать новой кофемашины.',
        'Without the boss’s backing we won’t get a new coffee machine.',
      ],
      [
        'Zbieramy podpisy z *poparciem* dla nowego placu zabaw.',
        'Мы собираем подписи в поддержку новой детской площадки.',
        'We’re collecting signatures in support of a new playground.',
      ],
    ],
    [
      ['udzielić *poparcia*', 'оказать поддержку', 'to give one’s support'],
      ['*poparcie* dla projektu', 'поддержка проекта', 'support for a project'],
    ],
    [
      'Поддержать друга в беде – это wsparcie. Poparcie – согласие с идеей, кандидатом, проектом.',
      'Comforting a friend is wsparcie; poparcie is backing for an idea or a candidate.',
    ]
  ),
  kręcić: page(
    [
      'Obracać coś w kółko. Także: robić film albo mówić nieprawdę, unikać odpowiedzi.',
      'Крутить что-то по кругу. А ещё снимать фильм или юлить, увиливать от ответа.',
      'To turn something round. Also to shoot a film, or to dodge an honest answer.',
    ],
    [
      ['*kręcę* kierownicą', 'кручу руль', 'I’m turning the wheel'],
      ['*kręcili* film w Krakowie', 'фильм снимали в Кракове', 'they shot the film in Kraków'],
      ['*kręci* mi się w głowie', 'у меня кружится голова', 'I feel dizzy'],
      ['nie *kręć*, powiedz prawdę', 'не юли, скажи правду', 'stop wriggling and tell the truth'],
      ['*kręcić* nosem', 'воротить нос', 'to turn up one’s nose'],
    ],
    [
      [
        'Dzejson *kręci* klientce loki i opowiada o siłowni.',
        'Джейсон накручивает клиентке локоны и рассказывает про спортзал.',
        'Dzejson is curling a client’s hair and telling her about the gym.',
      ],
      [
        'Dziecko długo *kręciło* nosem na zupę, a potem zjadło dwie.',
        'Ребёнок долго воротил нос от супа, а потом съел две тарелки.',
        'The child turned up its nose at the soup for ages and then ate two bowls.',
      ],
      [
        'Po karuzeli *kręci* mi się w głowie.',
        'После карусели у меня кружится голова.',
        'I’m dizzy after the merry-go-round.',
      ],
    ],
    [
      ['*kręcić* głową', 'качать головой', 'to shake one’s head'],
      ['*kręcić* film', 'снимать фильм', 'to shoot a film'],
    ],
    [
      'Kręcić głową – это «нет», а «кивать» в знак согласия – kiwać głową.',
      'Kręcić głową means shaking your head for “no”; nodding is kiwać głową.',
    ]
  ),
  gorąco: page(
    [
      'Bardzo ciepło. Także: serdecznie, z zapałem.',
      'Очень тепло. А ещё «горячо» и «от всего сердца»: благодарить, приветствовать.',
      'Very warm. Also warmly and with feeling: thanking, greeting.',
    ],
    [
      ['*gorąco* mi', 'мне жарко', 'I’m hot'],
      ['jest dziś *gorąco*', 'сегодня жарко', 'it’s hot today'],
      ['*gorąco* polecam', 'горячо рекомендую', 'I warmly recommend it'],
      ['*gorąco* dziękuję', 'сердечно благодарю', 'thank you so much'],
      ['uwaga, *gorąco*', 'осторожно, горячо', 'careful, it’s hot'],
    ],
    [
      [
        '*Gorąco* pozdrawiam z Chorwacji i proszę za bardzo nie zazdrościć.',
        'Горячий привет из Хорватии, не очень-то завидуйте.',
        'Warm greetings from Croatia, and don’t be too jealous.',
      ],
      [
        'W kuchni jest *gorąco*, bo piekarnik działa od rana.',
        'На кухне жарко, потому что духовка работает с утра.',
        'It’s hot in the kitchen because the oven has been on all morning.',
      ],
      [
        '*Gorąco* zachęcamy do udziału w zbiórce.',
        'Горячо призываем принять участие в сборе помощи.',
        'We warmly encourage you to take part in the collection.',
      ],
    ],
    [
      ['*gorąco* jak w piekarniku', 'жарко, как в духовке', 'as hot as an oven'],
      ['*gorąco* powitać', 'тепло встретить', 'to give a warm welcome'],
    ],
    [
      '«Мне жарко» – gorąco mi или jest mi gorąco. А горячий чай – gorąca herbata: тут уже прилагательное.',
      '“I’m hot” is jest mi gorąco or gorąco mi, never jestem gorący.',
    ]
  ),
  basen: page(
    [
      'Duży zbiornik z wodą, w którym się pływa.',
      'Большая ёмкость с водой, где плавают. Поляки говорят не «в», а «на»: na basen.',
      'A big tank of water to swim in.',
    ],
    [
      ['idę na *basen*', 'я иду в бассейн', 'I’m going to the pool'],
      ['pływać w *basenie*', 'плавать в бассейне', 'to swim in the pool'],
      ['karnet na *basen*', 'абонемент в бассейн', 'a pool pass'],
      ['skakać z brzegu *basenu*', 'прыгать с бортика бассейна', 'to jump from the poolside'],
      ['*baseny* są już czynne', 'бассейны уже работают', 'the pools are open now'],
    ],
    [
      [
        'Na *basenie* trzeba mieć czepek, nawet jeśli nie ma się włosów.',
        'В бассейне нужна шапочка, даже если волос нет.',
        'At the pool you need a cap, even if you have no hair.',
      ],
      [
        'Hotel ma *basen* i saunę na parterze.',
        'В гостинице есть бассейн и сауна на первом этаже.',
        'The hotel has a pool and a sauna on the ground floor.',
      ],
      [
        'Dzieci nie chcą wyjść z *basenu*, choć mają już sine usta.',
        'Дети не хотят вылезать из бассейна, хотя губы уже синие.',
        'The children won’t get out of the pool although their lips are blue already.',
      ],
    ],
    [
      ['*basen* kryty', 'крытый бассейн', 'an indoor pool'],
      ['chodzić na *basen*', 'ходить в бассейн', 'to go swimming'],
    ],
    [
      'Ходить в бассейн – chodzić na basen, не do basenu. А do basenu – это прыгнуть в воду.',
      'You go na basen as an activity; do basenu means into the water.',
    ]
  ),
  pilnować: page(
    [
      'Patrzeć, żeby nic się nie stało, nic nie zginęło albo żeby coś było zrobione.',
      'Следить, чтобы ничего не случилось, не пропало или было сделано.',
      'To see that nothing goes wrong or missing, or that something gets done.',
    ],
    [
      ['*pilnuj* torby', 'следи за сумкой', 'keep an eye on your bag'],
      ['*pilnujemy* terminów', 'мы следим за сроками', 'we watch the deadlines'],
      [
        'kto *pilnował* dzieci?',
        'кто присматривал за детьми?',
        'who was looking after the children?',
      ],
      [
        '*pilnuję* się, żeby się nie spóźnić',
        'я слежу за собой, чтобы не опоздать',
        'I make sure I’m not late',
      ],
      ['*pilnuj* swojego nosa', 'не суй нос не в своё дело', 'mind your own business'],
    ],
    [
      [
        'Pies *pilnuje* domu, ale najchętniej przez sen.',
        'Пёс стережёт дом, но охотнее всего во сне.',
        'The dog guards the house, preferably in its sleep.',
      ],
      [
        'Teodor *pilnuje*, żeby wszyscy płacili składkę do piątego.',
        'Теодор следит, чтобы все платили взнос до пятого числа.',
        'Teodor makes sure everybody pays their share by the fifth.',
      ],
      [
        'Proszę *pilnować* bagażu na dworcu.',
        'Следите, пожалуйста, за багажом на вокзале.',
        'Please keep an eye on your luggage at the station.',
      ],
    ],
    [
      ['*pilnować* dzieci', 'присматривать за детьми', 'to mind the children'],
      ['*pilnować* porządku', 'следить за порядком', 'to keep order'],
    ],
    [
      'Следить за – pilnować и родительный без za: pilnuję torby, а не pilnuję za torbą.',
      'It takes the plain genitive: pilnuję torby, with no preposition.',
    ]
  ),
  ocean: page(
    [
      'Ogromna słona woda między kontynentami.',
      'Огромная солёная вода между материками.',
      'A vast body of salt water between continents.',
    ],
    [
      ['za *oceanem*', 'за океаном', 'across the ocean'],
      ['na środku *oceanu*', 'посреди океана', 'in the middle of the ocean'],
      ['*Ocean* Atlantycki', 'Атлантический океан', 'the Atlantic Ocean'],
      ['ryby żyją w *oceanach*', 'рыбы живут в океанах', 'fish live in the oceans'],
      ['lecieć nad *oceanem*', 'лететь над океаном', 'to fly over the ocean'],
    ],
    [
      [
        'Kuzyn mieszka za *oceanem* i dzwoni zawsze o trzeciej w nocy.',
        'Двоюродный брат живёт за океаном и всегда звонит в три часа ночи.',
        'My cousin lives across the ocean and always calls at three in the morning.',
      ],
      [
        'W *oceanie* pływa coraz więcej plastiku.',
        'В океане плавает всё больше пластика.',
        'There’s more and more plastic floating in the ocean.',
      ],
      [
        'Kiedy pierwszy raz zobaczyłam *ocean*, przez godzinę nic nie mówiłam.',
        'Когда я впервые увидела океан, я целый час молчала.',
        'When I first saw the ocean, I didn’t say a word for an hour.',
      ],
    ],
    [
      ['*Ocean* Spokojny', 'Тихий океан', 'the Pacific Ocean'],
      ['*ocean* możliwości', 'море возможностей', 'a sea of possibilities'],
    ]
  ),
  włoski: page(
    [
      'Z Włoch albo w języku włoskim.',
      'Из Италии или на итальянском языке.',
      'From Italy, or in Italian.',
    ],
    [
      ['*włoska* kuchnia', 'итальянская кухня', 'Italian cooking'],
      ['*włoski* makaron', 'итальянская паста', 'Italian pasta'],
      ['*włoscy* kibice', 'итальянские болельщики', 'Italian fans'],
      ['na *włoskich* drogach', 'на итальянских дорогах', 'on Italian roads'],
      [
        'uczyć się z *włoskim* lektorem',
        'заниматься с преподавателем-итальянцем',
        'to study with an Italian teacher',
      ],
    ],
    [
      [
        'W piątki gotujemy coś *włoskiego*, czyli makaron z tym, co zostało.',
        'По пятницам мы готовим что-нибудь итальянское, то есть макароны с тем, что осталось.',
        'On Fridays we cook something Italian, meaning pasta with whatever is left.',
      ],
      [
        'Szukam *włoskiej* restauracji blisko teatru.',
        'Ищу итальянский ресторан рядом с театром.',
        'I’m looking for an Italian restaurant near the theatre.',
      ],
      [
        'Orzechy *włoskie* dodaję do ciasta na końcu.',
        'Грецкие орехи я кладу в тесто в конце.',
        'I add the walnuts to the dough at the end.',
      ],
    ],
    [
      ['kapusta *włoska*', 'савойская капуста', 'savoy cabbage'],
      ['orzech *włoski*', 'грецкий орех', 'a walnut'],
    ],
    [
      'Orzech włoski – это грецкий орех, а kapusta włoska – савойская. А włosy – это волосы.',
      'Orzech włoski is a walnut, literally an “Italian nut”.',
    ]
  ),
  równy: page(
    [
      'Taki sam pod względem ilości albo gładki, bez dołów i górek.',
      'Одинаковый по величине или гладкий, без ям и бугров.',
      'The same in amount, or flat, without bumps.',
    ],
    [
      ['*równy* rok', 'ровно год', 'exactly a year'],
      ['*równa* droga', 'ровная дорога', 'an even road'],
      ['dzielić na *równe* części', 'делить на равные части', 'to divide into equal parts'],
      ['wszyscy są *równi*', 'все равны', 'everybody is equal'],
      ['z *równą* uwagą', 'с одинаковым вниманием', 'with the same attention'],
    ],
    [
      [
        'Półka musi być *równa*, inaczej kubki zjadą na jedną stronę.',
        'Полка должна быть ровной, иначе кружки съедут в одну сторону.',
        'The shelf has to be level, or the mugs will slide to one side.',
      ],
      [
        'Jestem *równy* gość, pożyczę ci nawet rower.',
        'Я свой парень, даже велосипед тебе одолжу.',
        'I’m a decent sort, I’ll even lend you my bike.',
      ],
      [
        'Spotkanie trwało *równą* godzinę, ani minuty więcej.',
        'Встреча длилась ровно час, ни минутой больше.',
        'The meeting lasted exactly an hour, not a minute more.',
      ],
    ],
    [
      ['*równe* prawa', 'равные права', 'equal rights'],
      ['nie mieć sobie *równych*', 'не иметь себе равных', 'to be second to none'],
    ],
    [
      '«Равно» в счёте – równa się: dwa plus dwa równa się cztery. А «ровно в пять» – punktualnie o piątej или równo o piątej.',
      'In sums “equals” is równa się: dwa plus dwa równa się cztery.',
    ]
  ),
  dziewięć: page(
    [
      'Liczba po ośmiu, przed dziesięcioma.',
      'Число между восемью и десятью. После него вещи стоят в родительном множественного.',
      'The number after eight. What is counted goes in the genitive plural.',
    ],
    [
      ['*dziewięć* złotych', 'девять злотых', 'nine zlotys'],
      ['od *dziewięciu* lat', 'уже девять лет', 'for nine years now'],
      ['po *dziewięciu* godzinach snu', 'после девяти часов сна', 'after nine hours’ sleep'],
      ['z *dziewięcioma* walizkami', 'с девятью чемоданами', 'with nine suitcases'],
      ['było nas *dziewięć*', 'нас было девять (женщин)', 'there were nine of us'],
    ],
    [
      [
        'W bloku jest *dziewięć* pięter, a winda jeździ do ósmego.',
        'В доме девять этажей, а лифт ходит до восьмого.',
        'The block has nine floors and the lift goes up to the eighth.',
      ],
      [
        'Potrzebujemy *dziewięciu* krzeseł, a mamy trzy i pufę.',
        'Нам нужно девять стульев, а у нас три и пуфик.',
        'We need nine chairs and we have three and a pouffe.',
      ],
      [
        'Umówmy się za *dziewięć* dni, w przyszły czwartek.',
        'Давайте встретимся через девять дней, в следующий четверг.',
        'Let’s meet in nine days, next Thursday.',
      ],
    ],
    [
      ['*dziewięć* na dziesięć', 'девять из десяти', 'nine out of ten'],
      ['mieć *dziewięć* żyć', 'иметь девять жизней', 'to have nine lives'],
    ],
    [
      'У мужчин – dziewięciu: dziewięciu panów przyszło (глагол в среднем роде). Не dziewięć panów.',
      'With men: przyszło dziewięciu panów, with a neuter singular verb.',
    ]
  ),
  konflikt: page(
    [
      'Spór, w którym dwie strony chcą czegoś przeciwnego.',
      'Спор, где две стороны хотят противоположного.',
      'A dispute where two sides want opposite things.',
    ],
    [
      ['rozwiązać *konflikt*', 'разрешить конфликт', 'to settle a conflict'],
      ['w *konflikcie* z szefem', 'в конфликте с начальником', 'in conflict with the boss'],
      ['unikać *konfliktów*', 'избегать конфликтов', 'to avoid conflicts'],
      ['przyczyna *konfliktu*', 'причина конфликта', 'the cause of the conflict'],
      [
        'co zrobić z tym *konfliktem*?',
        'что делать с этим конфликтом?',
        'what can we do about this conflict?',
      ],
    ],
    [
      [
        'Karolina umie zażegnać *konflikt* jednym pudełkiem ciastek.',
        'Каролина умеет погасить конфликт одной коробкой печенья.',
        'Karolina can defuse a conflict with a single box of biscuits.',
      ],
      [
        'Nie chcę *konfliktu* z sąsiadami, więc gram na perkusji tylko w południe.',
        'Я не хочу конфликта с соседями, поэтому играю на барабанах только в полдень.',
        'I don’t want a conflict with the neighbours, so I only play the drums at noon.',
      ],
      [
        'Na lekcji mówiliśmy o *konflikcie* dwóch królestw.',
        'На уроке мы говорили о конфликте двух королевств.',
        'In class we talked about a conflict between two kingdoms.',
      ],
    ],
    [
      ['*konflikt* interesów', 'конфликт интересов', 'a conflict of interest'],
      ['popaść w *konflikt*', 'вступить в конфликт', 'to come into conflict'],
    ]
  ),
  ledwo: page(
    [
      'Z wielkim trudem albo dopiero przed chwilą.',
      'С большим трудом или только-только.',
      'With great difficulty, or only just a moment ago.',
    ],
    [
      ['*ledwo* żyję', 'еле жив', 'I’m half dead'],
      ['*ledwo* zdążyliśmy', 'мы едва успели', 'we only just made it'],
      ['*ledwo* słychać', 'еле слышно', 'you can barely hear'],
      [
        '*ledwo* wyszła, a zaczęło padać',
        'едва она вышла, пошёл дождь',
        'no sooner had she left than it started to rain',
      ],
      ['*ledwo* wystarczy', 'еле хватит', 'it will barely be enough'],
    ],
    [
      [
        'Autobus *ledwo* się mieści na tej uliczce.',
        'Автобус еле помещается на этой улочке.',
        'The bus barely fits in this little street.',
      ],
      [
        '*Ledwo* kupiliśmy nową pralkę, a zepsuła się lodówka.',
        'Не успели мы купить новую стиральную машину, как сломался холодильник.',
        'We had only just bought a new washing machine when the fridge broke.',
      ],
      [
        'Proszę mówić głośniej, *ledwo* pana słyszę.',
        'Говорите, пожалуйста, громче, я вас еле слышу.',
        'Please speak up, I can barely hear you.',
      ],
    ],
    [
      ['*ledwo* co', 'едва, только что', 'only just'],
      ['*ledwo* dyszeć', 'еле дышать', 'to be gasping'],
    ]
  ),
  honor: page(
    [
      'Poczucie, że trzeba dotrzymać słowa i nie robić nic wstydliwego. Też zaszczyt.',
      'Чувство, что слово нужно держать и не делать постыдного. А ещё почёт.',
      'The sense that one keeps one’s word and does nothing shameful. Also a privilege.',
    ],
    [
      ['słowo *honoru*', 'честное слово', 'word of honour'],
      ['to dla mnie *honor*', 'это для меня честь', 'it’s an honour for me'],
      ['ratować *honor*', 'спасать честь', 'to save face'],
      ['człowiek z *honorem*', 'человек чести', 'a person of honour'],
      ['nie zapominaj o *honorze*', 'не забывай о чести', 'don’t forget about honour'],
    ],
    [
      [
        'Słowo *honoru*, to nie ja przypaliłem garnek.',
        'Честное слово, это не я спалил кастрюлю.',
        'Word of honour, I’m not the one who burnt the pot.',
      ],
      [
        'To dla nas wielki *honor*, że pan dyrektor przyszedł do nas na herbatę.',
        'Для нас большая честь, что директор пришёл к нам на чай.',
        'It’s a great honour for us that the director has come to our tea.',
      ],
      [
        'Teodor oddał dług co do grosza, bo ma swój *honor*.',
        'Теодор вернул долг до копейки, потому что у него своя честь.',
        'Teodor paid the debt back to the last penny because he has his pride.',
      ],
    ],
    [
      ['punkt *honoru*', 'дело чести', 'a point of honour'],
      ['pełnić *honory* domu', 'принимать гостей на правах хозяина', 'to do the honours as host'],
    ],
    [
      'Honor – о достоинстве и слове. «В честь кого-то» – na cześć, а не na honor.',
      '“In somebody’s honour” is na czyjąś cześć, not na honor.',
    ]
  ),
  szaleć: page(
    [
      'Zachowywać się tak, jakby się straciło rozum: z radości albo ze złości. Mówimy tak też o wichurze i o cenach.',
      'Вести себя без удержу: от радости или злости. Так говорят и о буре, и о ценах.',
      'To behave wildly, out of joy or rage. Also said of storms and prices.',
    ],
    [
      ['*szaleję* za tobą', 'я без ума от тебя', 'I’m crazy about you'],
      ['burza *szalała* całą noc', 'буря бушевала всю ночь', 'the storm raged all night'],
      ['ceny *szaleją*', 'цены взбесились', 'prices are going wild'],
      ['nie *szalej* z zakupami', 'не увлекайся покупками', 'don’t go mad at the shops'],
      ['*oszalałeś*?', 'ты в своём уме?', 'are you out of your mind?'],
    ],
    [
      [
        'Szarlotka *szaleje* w kuchni od rana, bo mają przyjść goście.',
        'Шарлотка с утра носится по кухне, потому что ждут гостей.',
        'Szarlotka has been in a whirl in the kitchen since morning because guests are coming.',
      ],
      [
        'Na wyprzedaży ludzie *szaleją* i kupują po trzy patelnie.',
        'На распродаже люди сходят с ума и берут по три сковородки.',
        'People go wild at the sales and buy three frying pans each.',
      ],
      [
        'Wichura *szaleje* nad morzem, lepiej zostańmy w domu.',
        'На побережье бушует шторм, лучше останемся дома.',
        'A gale is raging on the coast, we’d better stay in.',
      ],
    ],
    [
      ['*szaleć* z radości', 'сходить с ума от радости', 'to be wild with joy'],
      ['*szaleć* za kimś', 'быть без ума от кого-то', 'to be crazy about somebody'],
    ],
    [
      '«Без ума от» – szaleć za, с творительным: szaleję za lodami.',
      'To be mad about something is szaleć za with the instrumental.',
    ]
  ),
  lider: page(
    [
      'Ktoś, kto prowadzi grupę albo jest na pierwszym miejscu.',
      'Тот, кто ведёт группу или занимает первое место.',
      'Somebody who leads a group or is in first place.',
    ],
    [
      ['*lider* drużyny', 'лидер команды', 'the team leader'],
      ['firma jest *liderem* branży', 'фирма – лидер отрасли', 'the company leads its field'],
      ['wybrać *lidera*', 'выбрать лидера', 'to choose a leader'],
      ['rozmowa z *liderem*', 'разговор с лидером', 'a talk with the leader'],
      ['spotkanie *liderów*', 'встреча лидеров', 'a meeting of leaders'],
    ],
    [
      [
        'W grupie na wycieczce *liderem* zostaje ten, kto ma mapę.',
        'В туристической группе лидером становится тот, у кого карта.',
        'On a hike the leader is whoever has the map.',
      ],
      [
        '*Liderzy* dwóch partii spotkali się wczoraj w parlamencie.',
        'Лидеры двух партий встретились вчера в парламенте.',
        'The leaders of two parties met in parliament yesterday.',
      ],
      [
        'Po dwudziestu kilometrach *liderem* biegu jest zawodnik w czerwonej koszulce.',
        'После двадцати километров лидирует бегун в красной майке.',
        'After twenty kilometres the runner in the red shirt is in the lead.',
      ],
    ],
    [
      ['*lider* rankingu', 'лидер рейтинга', 'top of the ranking'],
      ['być urodzonym *liderem*', 'быть прирождённым лидером', 'to be a born leader'],
    ]
  ),
  przedstawiciel: page(
    [
      'Ktoś, kto mówi i działa w imieniu innych albo firmy.',
      'Тот, кто говорит и действует от имени других или фирмы.',
      'Somebody who speaks and acts for others or for a firm.',
    ],
    [
      ['*przedstawiciel* rodziców', 'представитель родителей', 'the parents’ representative'],
      [
        'list od *przedstawiciela* banku',
        'письмо от представителя банка',
        'a letter from a bank representative',
      ],
      [
        'wybrać *przedstawiciela* klasy',
        'выбрать представителя класса',
        'to choose a class representative',
      ],
      [
        'rozmowa z *przedstawicielem* firmy',
        'разговор с представителем фирмы',
        'a talk with a company representative',
      ],
      ['*przedstawiciele* władz', 'представители властей', 'representatives of the authorities'],
    ],
    [
      [
        'Na otwarcie mostu przyjechali *przedstawiciele* urzędu i orkiestra.',
        'На открытие моста приехали представители мэрии и оркестр.',
        'Officials from the town hall and a band came to the opening of the bridge.',
      ],
      [
        '*Przedstawiciele* mieszkańców spotkali się z dyrektorem szkoły.',
        'Представители жильцов встретились с директором школы.',
        'Representatives of the residents met the head of the school.',
      ],
      [
        'Proszę zadzwonić, *przedstawiciel* firmy umówi się z panem na montaż.',
        'Позвоните, пожалуйста: представитель фирмы договорится с вами об установке.',
        'Please call, and a company representative will arrange the installation with you.',
      ],
    ],
    [
      ['*przedstawiciel* handlowy', 'торговый представитель', 'a sales rep'],
      ['Izba *Przedstawicieli*', 'Палата представителей', 'the House of Representatives'],
    ]
  ),
  przeznaczenie: page(
    [
      'Coś, co musi się zdarzyć. Także to, do czego jakaś rzecz służy.',
      'То, что непременно случится. А ещё то, для чего предназначена вещь или деньги.',
      'Something that is bound to happen. Also what a thing or money is meant for.',
    ],
    [
      ['wierzyć w *przeznaczenie*', 'верить в судьбу', 'to believe in fate'],
      ['film o *przeznaczeniu*', 'фильм о судьбе', 'a film about destiny'],
      ['pieniądze z *przeznaczeniem* na remont', 'деньги на ремонт', 'money earmarked for repairs'],
      ['zgodnie z *przeznaczeniem*', 'по назначению', 'as intended'],
      ['nie uciekniesz od *przeznaczenia*', 'от судьбы не уйдёшь', 'you can’t escape fate'],
    ],
    [
      [
        'Krzesła używaj zgodnie z *przeznaczeniem*, czyli nie jako drabiny.',
        'Используй стул по назначению, то есть не как стремянку.',
        'Use the chair as intended, which means not as a ladder.',
      ],
      [
        'Nie wierzę w *przeznaczenie*, wierzę w budzik.',
        'Я не верю в судьбу, я верю в будильник.',
        'I don’t believe in fate, I believe in alarm clocks.',
      ],
      [
        'Walizka dotarła na miejsce *przeznaczenia* dzień przed nami.',
        'Чемодан прибыл в место назначения на день раньше нас.',
        'The suitcase reached its destination a day before we did.',
      ],
    ],
    [
      [
        'zmienić *przeznaczenie* budynku',
        'изменить назначение здания',
        'to change what a building is used for',
      ],
      ['miejsce *przeznaczenia*', 'место назначения', 'the destination'],
    ]
  ),
  atmosfera: page(
    [
      'Nastrój w jakimś miejscu lub grupie. Też powietrze wokół Ziemi.',
      'Настроение в каком-то месте или компании. А ещё воздух вокруг Земли.',
      'The mood of a place or group. Also the air round the Earth.',
    ],
    [
      ['miła *atmosfera*', 'приятная атмосфера', 'a pleasant atmosphere'],
      ['zepsuć *atmosferę*', 'испортить атмосферу', 'to spoil the mood'],
      ['w przyjaznej *atmosferze*', 'в дружеской обстановке', 'in a friendly atmosphere'],
      ['brak domowej *atmosfery*', 'отсутствие домашней атмосферы', 'the lack of a homely feel'],
      ['gazy w *atmosferze*', 'газы в атмосфере', 'gases in the atmosphere'],
    ],
    [
      [
        'Jeden żart szefa i *atmosfera* na zebraniu od razu się rozluźniła.',
        'Одна шутка начальника, и атмосфера на собрании разрядилась.',
        'One joke from the boss and the mood at the meeting lightened.',
      ],
      [
        'W tej kawiarni podoba mi się *atmosfera* i sernik.',
        'В этом кафе мне нравятся атмосфера и чизкейк.',
        'I like the atmosphere and the cheesecake in this café.',
      ],
      [
        'Spotkanie minęło w miłej *atmosferze*, nikt nie mówił o rachunkach.',
        'Встреча прошла в приятной обстановке: о счетах никто не говорил.',
        'The meeting passed in a pleasant atmosphere: nobody mentioned bills.',
      ],
    ],
    [
      ['gęsta *atmosfera*', 'напряжённая обстановка', 'a tense atmosphere'],
      ['rozładować *atmosferę*', 'разрядить обстановку', 'to lighten the mood'],
    ]
  ),
  kategoria: page(
    [
      'Grupa rzeczy lub ludzi o wspólnych cechach.',
      'Группа вещей или людей с общими признаками.',
      'A group of things or people with something in common.',
    ],
    [
      ['*kategoria* wiekowa', 'возрастная категория', 'an age group'],
      ['prawo jazdy *kategorii* B', 'права категории B', 'a category B licence'],
      ['wygrać w swojej *kategorii*', 'победить в своей категории', 'to win your class'],
      ['podzielić na *kategorie*', 'разделить на категории', 'to sort into categories'],
      ['być osobną *kategorią*', 'быть отдельной категорией', 'to be in a category of its own'],
    ],
    [
      [
        'Sklep internetowy ma *kategorię* „inne”, w której jest wszystko.',
        'В интернет-магазине есть категория «прочее», где есть всё.',
        'The online shop has a category called “other” that contains everything.',
      ],
      [
        'Dzieci do lat siedmiu to osobna *kategoria* i płacą mniej.',
        'Дети до семи лет – отдельная категория, они платят меньше.',
        'Children under seven are a separate category and pay less.',
      ],
      [
        'Filmy podzielono na trzy *kategorie* wiekowe.',
        'Фильмы разделили на три возрастные категории.',
        'The films were divided into three age categories.',
      ],
    ],
    [
      ['*kategoria* cenowa', 'ценовая категория', 'a price bracket'],
      ['*kategoria* wagowa', 'весовая категория', 'a weight class'],
    ]
  ),
  kurczak: page(
    [
      'Młoda kura, a najczęściej jej mięso na talerzu.',
      'Молодая курица, а чаще всего её мясо на тарелке.',
      'A young hen, but mostly its meat on a plate.',
    ],
    [
      ['pierś z *kurczaka*', 'куриная грудка', 'chicken breast'],
      ['zupa z *kurczakiem*', 'суп с курицей', 'chicken soup'],
      ['piec *kurczaka*', 'запекать курицу', 'to roast a chicken'],
      ['trzy *kurczaki*', 'три цыплёнка', 'three chickens'],
      ['świeży *kurczak*', 'свежая курица', 'fresh chicken'],
    ],
    [
      [
        'Poproszę pół kilo *kurczaka* i trochę wędliny.',
        'Полкило курицы и немного колбасы, пожалуйста.',
        'Half a kilo of chicken and some cold meat, please.',
      ],
      [
        'Dzejson po treningu zjada *kurczaka* z brokułem i mówi o tym wszystkim.',
        'После тренировки Джейсон ест курицу с брокколи и всем об этом рассказывает.',
        'After training Dzejson eats chicken with broccoli and tells everybody about it.',
      ],
      [
        'W sklepie zabrakło piersi z *kurczaka*, więc będą naleśniki.',
        'В магазине закончилась куриная грудка, так что будут блинчики.',
        'The shop has run out of chicken breast, so it’s pancakes.',
      ],
    ],
    [
      ['*kurczak* pieczony', 'запечённая курица', 'roast chicken'],
      ['udko z *kurczaka*', 'куриная ножка', 'a chicken leg'],
    ],
    [
      'Для еды – kurczak и pierś z kurczaka. Kura – это живая курица, несушка (или суповая).',
      'On the menu it’s kurczak; kura is the laying hen.',
    ]
  ),
  lekko: page(
    [
      'Delikatnie, bez siły albo trochę. Także: bez trudu.',
      'Осторожно, без силы или чуть-чуть. А ещё – без труда.',
      'Gently, without force, or a little. Also without difficulty.',
    ],
    [
      ['*lekko* się uśmiechnął', 'он слегка улыбнулся', 'he gave a slight smile'],
      ['*lekko* ubrany', 'легко одетый', 'lightly dressed'],
      ['*lekko* nie było', 'было нелегко', 'it wasn’t easy'],
      ['*lekko* boli', 'слегка болит', 'it hurts a little'],
      ['*lekko* spóźniony', 'слегка опоздавший', 'slightly late'],
    ],
    [
      [
        'Proszę *lekko* nacisnąć guzik i poczekać.',
        'Слегка нажмите кнопку и подождите.',
        'Press the button gently and wait.',
      ],
      [
        'Po urlopie czuję się *lekko*, a mój portfel jeszcze lżej.',
        'После отпуска мне легко, а моему кошельку ещё легче.',
        'I feel light after the holiday, and my wallet feels even lighter.',
      ],
      [
        'Jest *lekko* po dziewiątej, a profesor mówi, że to prawie ósma.',
        'Чуть больше девяти, а профессор говорит, что почти восемь.',
        'It’s just past nine and the professor says it’s nearly eight.',
      ],
    ],
    [
      ['*lekko* przypalony', 'слегка подгоревший', 'slightly burnt'],
      ['*lekko* licząc', 'по самым скромным подсчётам', 'at a conservative estimate'],
    ],
    [
      '«Легко» в смысле «не трудно» – по-польски łatwo: łatwo powiedzieć. Lekko – без веса и силы, чуть-чуть.',
      '“Easy” is łatwo; lekko is about weight, force and degree.',
    ]
  ),
  żal: page(
    [
      'Smutno ci, że coś się stało lub minęło. Także lekka pretensja.',
      'Грустно, что что-то случилось или прошло. А ещё так говорят об обиде.',
      'Sorry that something has happened or passed. Also a grievance.',
    ],
    [
      ['*żal* mi ciebie', 'мне тебя жаль', 'I feel sorry for you'],
      ['z *żalem*', 'с сожалением', 'with regret'],
      ['mieć do kogoś *żal*', 'держать обиду на кого-то', 'to hold a grudge against somebody'],
      ['wylewać *żale*', 'изливать обиды', 'to pour out your grievances'],
      ['pełen *żalu*', 'полный сожаления', 'full of regret'],
    ],
    [
      [
        '*Żal* mi listonosza, znów idzie na piąte piętro bez windy.',
        'Мне жаль почтальона: он опять идёт на шестой этаж без лифта.',
        'I feel sorry for the postman, climbing to the fifth floor without a lift again.',
      ],
      [
        'Babcia ma do nas *żal*, że nie dzwonimy.',
        'Бабушка на нас обижена, что мы не звоним.',
        'Gran is upset with us for not calling.',
      ],
      [
        'Z *żalem* muszę odmówić, mam dziś dentystę.',
        'К сожалению, вынужден отказаться: у меня сегодня дантист.',
        'I’m sorry to decline, I’ve got the dentist today.',
      ],
    ],
    [
      ['bez *żalu*', 'без сожаления', 'without regret'],
      ['aż *żal* patrzeć', 'смотреть жалко', 'it’s painful to watch'],
    ],
    [
      '«Мне жаль его» – żal mi go. А «мне жаль» в ответ на плохую новость обычно przykro mi.',
      'On hearing bad news Poles say przykro mi rather than żal mi.',
    ]
  ),
  prowadzenie: page(
    [
      'Kierowanie czymś albo pierwsze miejsce w grze.',
      'Когда чем-то управляют или что-то ведут. А ещё первое место в игре.',
      'Running or leading something. Also being first in a game.',
    ],
    [
      ['*prowadzenie* samochodu', 'вождение автомобиля', 'driving a car'],
      ['kurs *prowadzenia* firmy', 'курс по ведению бизнеса', 'a course on running a business'],
      ['objąć *prowadzenie*', 'выйти вперёд', 'to take the lead'],
      ['być na *prowadzeniu*', 'быть впереди', 'to be in the lead'],
      ['zajmować się *prowadzeniem* domu', 'заниматься хозяйством', 'to run the household'],
    ],
    [
      [
        '*Prowadzenie* własnej cukierni to wstawanie o czwartej.',
        'Держать свою кондитерскую – значит вставать в четыре.',
        'Running your own cake shop means getting up at four.',
      ],
      [
        'Po pierwszej połowie *prowadzenie* mają gospodarze.',
        'После первого тайма впереди хозяева поля.',
        'The home side are ahead at half-time.',
      ],
      [
        'Podczas *prowadzenia* auta nie pisz wiadomości.',
        'За рулём не пиши сообщений.',
        'Don’t text while driving.',
      ],
    ],
    [
      ['*prowadzenie* działalności', 'ведение деятельности', 'running a business'],
      ['wyjść na *prowadzenie*', 'выйти в лидеры', 'to go into the lead'],
    ]
  ),
  zajrzeć: page(
    [
      'Spojrzeć do środka albo wpaść do kogoś na chwilę.',
      'Посмотреть внутрь или заскочить к кому-то ненадолго.',
      'To look inside, or to drop in on somebody briefly.',
    ],
    [
      ['*zajrzyj* do torby', 'загляни в сумку', 'look in your bag'],
      ['*zajrzę* wieczorem', 'загляну вечером', 'I’ll drop by in the evening'],
      ['*zaglądam* do słownika', 'я заглядываю в словарь', 'I look it up in the dictionary'],
      ['kto tu *zaglądał*?', 'кто сюда заглядывал?', 'who’s been looking in here?'],
      [
        'nie *zaglądaj* mi przez ramię',
        'не заглядывай мне через плечо',
        'don’t look over my shoulder',
      ],
    ],
    [
      [
        'Hydraulik obiecał *zajrzeć* w piątek, ale nie powiedział, w który.',
        'Сантехник обещал заглянуть в пятницу, но не сказал, в какую.',
        'The plumber promised to look in on Friday but didn’t say which one.',
      ],
      [
        'Sąsiadka *zagląda* do nas, kiedy pachnie ciastem.',
        'Соседка заглядывает к нам, когда пахнет пирогом.',
        'Our neighbour looks in whenever there’s a smell of cake.',
      ],
      [
        '*Zajrzałem* do portfela i zamknąłem go z powrotem.',
        'Я заглянул в кошелёк и снова его закрыл.',
        'I peeped into my wallet and closed it again.',
      ],
    ],
    [
      ['*zajrzeć* do środka', 'заглянуть внутрь', 'to look inside'],
      ['*zajrzeć* komuś w oczy', 'заглянуть кому-то в глаза', 'to look into somebody’s eyes'],
    ],
    [
      'Заглянуть в шкаф или к другу – zajrzeć do и родительный: do szafy, do babci.',
      'Both a cupboard and a friend take do with the genitive: zajrzeć do szafy, do babci.',
    ]
  ),
  plemię: page(
    [
      'Duża grupa ludzi o wspólnym języku i zwyczajach, dawniej przed powstaniem państw.',
      'Большая группа людей с общим языком и обычаями, ещё до государств.',
      'A large group of people sharing a language and customs, before there were states.',
    ],
    [
      ['małe *plemię*', 'маленькое племя', 'a small tribe'],
      ['wódz *plemienia*', 'вождь племени', 'the chief of the tribe'],
      ['*plemiona* słowiańskie', 'славянские племена', 'Slavic tribes'],
      [
        'dawne wojny między *plemionami*',
        'давние войны между племенами',
        'old wars between tribes',
      ],
      ['należeć do *plemienia*', 'принадлежать к племени', 'to belong to a tribe'],
    ],
    [
      [
        'Na lekcji mówiliśmy o *plemionach*, które mieszkały nad Wisłą.',
        'На уроке мы говорили о племенах, живших на Висле.',
        'In class we talked about the tribes that lived on the Vistula.',
      ],
      [
        'Film opowiada o *plemieniu*, które żyje w dżungli i nie zna telefonów.',
        'Фильм о племени, которое живёт в джунглях и не знает телефонов.',
        'The film is about a tribe in the jungle that has never heard of telephones.',
      ],
      [
        'Kibice z szalikami na dworcu wyglądają jak osobne *plemię*.',
        'Болельщики в шарфах на вокзале выглядят как отдельное племя.',
        'The fans in scarves at the station look like a tribe of their own.',
      ],
    ],
    [
      ['członek *plemienia*', 'член племени', 'a member of the tribe'],
      ['*plemiona* indiańskie', 'индейские племена', 'Native American tribes'],
    ],
    [
      'Склоняется с -ni-: plemienia, plemiona, plemion – как imię, imienia.',
      'It declines like imię: plemienia, plemiona, plemion.',
    ]
  ),
  brzuch: page(
    [
      'Przód ciała między klatką piersiową a nogami.',
      'Передняя часть тела между грудью и ногами.',
      'The front of the body between the chest and the legs.',
    ],
    [
      ['boli mnie *brzuch*', 'у меня болит живот', 'I’ve got a stomach ache'],
      ['leżeć na *brzuchu*', 'лежать на животе', 'to lie on your front'],
      ['z pełnym *brzuchem*', 'с полным животом', 'on a full stomach'],
      ['ćwiczenia na mięśnie *brzucha*', 'упражнения на пресс', 'stomach exercises'],
      ['pogłaskać psa po *brzuchu*', 'почесать собаке животик', 'to rub a dog’s belly'],
    ],
    [
      [
        'Od śmiechu rozbolał mnie *brzuch*.',
        'От смеха у меня разболелся живот.',
        'I laughed so much that my stomach hurt.',
      ],
      [
        'Pies położył się na plecach i pokazał *brzuch*, czyli prosi o głaskanie.',
        'Пёс лёг на спину и показал живот: значит, просит, чтобы погладили.',
        'The dog rolled onto its back and showed its belly, so it wants a rub.',
      ],
      [
        'Dzejson twierdzi, że ma *brzuch* jak kaloryfer, tylko pod swetrem.',
        'Джейсон уверяет, что у него пресс кубиками, только под свитером.',
        'Dzejson claims he has a six-pack, only it’s under his jumper.',
      ],
    ],
    [
      ['burczy w *brzuchu*', 'урчит в животе', 'your stomach is rumbling'],
      [
        'mieć motyle w *brzuchu*',
        'чувствовать бабочек в животе',
        'to have butterflies in your stomach',
      ],
    ],
    [
      '«Пресс кубиками» по-польски – kaloryfer na brzuchu, то есть «батарея» на животе.',
      'A six-pack is jokingly a kaloryfer, a radiator, on your stomach.',
    ]
  ),
  terapia: page(
    [
      'Leczenie, często spotkania ze specjalistą przez dłuższy czas.',
      'Лечение, часто это курс встреч со специалистом.',
      'Treatment, often a course of sessions with a specialist.',
    ],
    [
      ['chodzić na *terapię*', 'ходить на терапию', 'to go to therapy'],
      ['sesja *terapii*', 'сеанс терапии', 'a therapy session'],
      [
        'po *terapii* czuję się lepiej',
        'после лечения мне лучше',
        'I feel better after the treatment',
      ],
      ['to skuteczna *terapia*', 'это эффективное лечение', 'it’s an effective treatment'],
      ['nowe *terapie*', 'новые методы лечения', 'new treatments'],
    ],
    [
      [
        'Fizjoterapeuta zaproponował *terapię*: dziesięć spotkań i ćwiczenia w domu.',
        'Физиотерапевт предложил курс: десять встреч и упражнения дома.',
        'The physiotherapist suggested a course of ten sessions and exercises at home.',
      ],
      [
        'NFZ finansuje tę *terapię*, ale trzeba poczekać w kolejce.',
        'Это лечение оплачивает фонд здоровья, но придётся подождать в очереди.',
        'The national health fund pays for this treatment, but you have to wait your turn.',
      ],
      [
        'Spacer z psem to moja najtańsza *terapia*.',
        'Прогулка с собакой – моя самая дешёвая терапия.',
        'Walking the dog is my cheapest therapy.',
      ],
    ],
    [
      ['poddać się *terapii*', 'пройти лечение', 'to undergo treatment'],
      ['*terapia* zajęciowa', 'трудотерапия', 'occupational therapy'],
    ]
  ),
  pogrzeb: page(
    [
      'Uroczyste pożegnanie zmarłej osoby przed pochowaniem.',
      'Церемония прощания с умершим перед захоронением.',
      'A ceremony to say goodbye to somebody who has died.',
    ],
    [
      ['iść na *pogrzeb*', 'идти на похороны', 'to go to a funeral'],
      ['dzień *pogrzebu*', 'день похорон', 'the day of the funeral'],
      ['po *pogrzebie*', 'после похорон', 'after the funeral'],
      ['przed *pogrzebem*', 'перед похоронами', 'before the funeral'],
    ],
    [
      [
        'Muszę wziąć wolne, bo w piątek mam *pogrzeb* w rodzinie.',
        'Мне нужно взять выходной: в пятницу у нас в семье похороны.',
        'I need a day off, there’s a family funeral on Friday.',
      ],
      [
        'Na *pogrzebie* wszyscy byli ubrani na czarno.',
        'На похоронах все были в чёрном.',
        'Everybody at the funeral was dressed in black.',
      ],
      [
        'Składam kondolencje, nie mogłem być na *pogrzebie*.',
        'Примите соболезнования, я не смог быть на похоронах.',
        'My condolences, I couldn’t be at the funeral.',
      ],
    ],
    [
      ['być na *pogrzebie*', 'быть на похоронах', 'to attend a funeral'],
      ['koszty *pogrzebu*', 'расходы на похороны', 'funeral costs'],
    ],
    [
      'По-русски «похороны» – только множественное, а pogrzeb – единственное: ten pogrzeb, byłem na pogrzebie.',
      'It goes with na: iść na pogrzeb, być na pogrzebie.',
    ]
  ),
  federalny: page(
    [
      'Dotyczy całego państwa złożonego z mniejszych części, np. stanów czy landów.',
      'Относится ко всему государству из частей, например штатов или земель.',
      'Of the whole country when it is made up of states or regions.',
    ],
    [
      ['rząd *federalny*', 'федеральное правительство', 'the federal government'],
      ['sąd *federalny*', 'федеральный суд', 'a federal court'],
      ['republika *federalna*', 'федеративная республика', 'a federal republic'],
      ['na poziomie *federalnym*', 'на федеральном уровне', 'at federal level'],
      ['z budżetu *federalnego*', 'из федерального бюджета', 'from the federal budget'],
    ],
    [
      [
        'Niemcy to państwo *federalne* złożone z szesnastu landów.',
        'Германия – федеративное государство из шестнадцати земель.',
        'Germany is a federal state of sixteen Länder.',
      ],
      [
        'Sprawę przejął sąd *federalny*, mówili w wiadomościach.',
        'Дело передали в федеральный суд, сказали в новостях.',
        'The news said a federal court has taken over the case.',
      ],
      [
        'W filmie agent *federalny* przesłuchuje nawet papugę.',
        'В фильме федеральный агент допрашивает даже попугая.',
        'In the film a federal agent even questions the parrot.',
      ],
    ],
    [
      ['policja *federalna*', 'федеральная полиция', 'the federal police'],
      ['władze *federalne*', 'федеральные власти', 'the federal authorities'],
    ],
    [
      '«Федеративная республика» по-польски тоже federalna: Republika Federalna Niemiec.',
      'Germany’s official name is Republika Federalna Niemiec.',
    ]
  ),
  techniczny: page(
    [
      'Związany z techniką, urządzeniami albo sposobem robienia czegoś.',
      'Связанный с техникой, устройствами или способом что-то делать.',
      'To do with technology, equipment or how something is done.',
    ],
    [
      ['przegląd *techniczny*', 'техосмотр', 'a vehicle inspection'],
      ['obsługa *techniczna*', 'техническое обслуживание', 'maintenance'],
      ['uczelnia *techniczna*', 'технический вуз', 'a technical university'],
      ['z przyczyn *technicznych*', 'по техническим причинам', 'for technical reasons'],
      [
        'zadzwonić do pomocy *technicznej*',
        'позвонить в техподдержку',
        'to call technical support',
      ],
    ],
    [
      [
        'Winda nie działa z powodów *technicznych*, czyli nie wiadomo dlaczego.',
        'Лифт не работает по техническим причинам, то есть неизвестно почему.',
        'The lift is out for technical reasons, meaning nobody knows why.',
      ],
      [
        'Starszy samochód musi co roku przejść przegląd *techniczny*.',
        'Машина постарше должна каждый год проходить техосмотр.',
        'An older car has to pass an inspection every year.',
      ],
      [
        'Teodor czyta dane *techniczne* czajnika jak powieść.',
        'Теодор читает технические характеристики чайника, как роман.',
        'Teodor reads the technical specifications of a kettle like a novel.',
      ],
    ],
    [
      ['dane *techniczne*', 'технические характеристики', 'technical specifications'],
      ['przerwa *techniczna*', 'технический перерыв', 'a break for maintenance'],
    ]
  ),
  uczestniczyć: page(
    [
      'Brać udział w czymś razem z innymi.',
      'Принимать участие в чём-то вместе с другими.',
      'To take part in something with others.',
    ],
    [
      ['*uczestniczę* w kursie', 'я прохожу курс', 'I’m taking a course'],
      ['*uczestniczyliśmy* w akcji', 'мы участвовали в акции', 'we took part in the campaign'],
      [
        'nie muszą państwo *uczestniczyć*',
        'участвовать вам не обязательно',
        'you don’t have to take part',
      ],
      ['kto *uczestniczy* w kosztach?', 'кто участвует в расходах?', 'who’s sharing the costs?'],
      ['chętnie *uczestniczyłabym*', 'я бы с удовольствием участвовала', 'I’d love to take part'],
    ],
    [
      [
        'W biegu *uczestniczyło* pięciuset zawodników i jeden pies.',
        'В забеге участвовали пятьсот спортсменов и один пёс.',
        'Five hundred runners and one dog took part in the race.',
      ],
      [
        'Karolina *uczestniczy* w próbach chóru, choć śpiewa tylko w łazience.',
        'Каролина ходит на репетиции хора, хотя поёт только в ванной.',
        'Karolina takes part in choir practice, although she only sings in the bathroom.',
      ],
      [
        'Dzieci *uczestniczą* w zajęciach dwa razy w tygodniu.',
        'Дети участвуют в занятиях два раза в неделю.',
        'The children take part in the classes twice a week.',
      ],
    ],
    [
      ['*uczestniczyć* w spotkaniu', 'участвовать во встрече', 'to attend a meeting'],
      ['*uczestniczyć* w projekcie', 'участвовать в проекте', 'to take part in a project'],
    ],
    [
      'Участвовать в чём-то – uczestniczyć w и местный: w konkursie. Разговорно чаще brać udział.',
      'It takes w with the locative: uczestniczyć w konkursie. In speech brać udział is more common.',
    ]
  ),
  wieża: page(
    [
      'Wysoka, wąska budowla. Także figura w szachach.',
      'Высокое узкое сооружение. А ещё так называют ладью в шахматах.',
      'A tall narrow building. Also the rook in chess.',
    ],
    [
      ['*wieża* kościoła', 'колокольня церкви', 'a church tower'],
      ['widok z *wieży*', 'вид с башни', 'the view from the tower'],
      ['wejść na *wieżę*', 'подняться на башню', 'to go up the tower'],
      ['zegar na *wieży*', 'часы на башне', 'the clock on the tower'],
      ['dwie *wieże*', 'две башни', 'two towers'],
    ],
    [
      [
        'Profesor przegrał, bo pomylił *wieżę* z cukierniczką.',
        'Профессор проиграл, потому что перепутал ладью с сахарницей.',
        'The professor lost because he mistook the sugar bowl for a rook.',
      ],
      [
        '*Wieża* jest zamknięta, ponieważ trwa remont.',
        'Башня закрыта, потому что идёт ремонт.',
        'The tower is closed for renovation.',
      ],
      [
        'Zegar na *wieży* spóźnia się o pięć minut, więc całe miasto też.',
        'Часы на башне опаздывают на пять минут, а значит, и весь город.',
        'The tower clock is five minutes slow, and so is the whole town.',
      ],
    ],
    [
      ['*wieża* kontrolna', 'диспетчерская вышка', 'a control tower'],
      ['*wieża* widokowa', 'смотровая башня', 'an observation tower'],
    ],
    [
      'Музыкальный центр в разговоре – тоже wieża: włącz wieżę.',
      'Colloquially, wieża is also a hi-fi system: włącz wieżę.',
    ]
  ),
  łeb: page(
    [
      'Głowa zwierzęcia. O człowieku – potocznie i niegrzecznie.',
      'Голова животного. О человеке – грубовато: «башка».',
      'An animal’s head. Of a person it is rude or slangy.',
    ],
    [
      ['psi *łeb*', 'собачья морда', 'a dog’s head'],
      ['z dużym *łbem*', 'с большой головой', 'with a big head'],
      ['kot o rudym *łbie*', 'кот с рыжей головой', 'a ginger-headed cat'],
      ['mieć *łeb* do interesów', 'иметь деловую хватку', 'to have a head for business'],
      ['ryby bez *łbów*', 'рыбы без голов', 'fish with their heads off'],
    ],
    [
      [
        'Na zdjęciu widać *łeb* żubra, który zagląda do samochodu.',
        'На фото голова зубра, заглядывающего в машину.',
        'The photo shows a bison’s head peering into a car.',
      ],
      [
        'Mój sąsiad ma *łeb* na karku i naprawił mi piec w pięć minut.',
        'У соседа голова на плечах: он за пять минут починил мне котёл.',
        'My neighbour has a good head on him: he fixed my boiler in five minutes.',
      ],
      [
        'Gospodarz złapał kozę za *łeb* i odciągnął od sałaty.',
        'Хозяин схватил козу за голову и оттащил от салата.',
        'The farmer grabbed the goat by the head and pulled it away from the lettuce.',
      ],
    ],
    [
      ['mieć *łeb* na karku', 'иметь голову на плечах', 'to have your head screwed on'],
      ['na *łeb* na szyję', 'сломя голову', 'headlong'],
    ],
    [
      'Гласная выпадает: łeb, łba, łbem. Сказать человеку «твой łeb» – грубо.',
      'The vowel drops out: łeb, łba. Calling somebody’s head łeb is rude.',
    ]
  ),
  lud: page(
    [
      'Zwykli ludzie, dawniej głównie wieś. Także naród albo plemię.',
      'Простые люди, в старину больше деревня. А ещё народ, народность.',
      'Ordinary people, once chiefly in the country. Also a people.',
    ],
    [
      ['prosty *lud*', 'простой народ', 'the common people'],
      ['głos *ludu*', 'глас народа', 'the voice of the people'],
      ['z woli *ludu*', 'по воле народа', 'by the will of the people'],
      ['dawne *ludy*', 'древние народы', 'ancient peoples'],
      ['zwyczaje *ludów* Północy', 'обычаи народов Севера', 'the customs of northern peoples'],
    ],
    [
      [
        'W muzeum jest wystawa o *ludach* Północy i ich łodziach.',
        'В музее выставка о народах Севера и их лодках.',
        'The museum has an exhibition about the peoples of the north and their boats.',
      ],
      [
        'Na bazarze *lud* mówi, że pomidory są za drogie.',
        'На рынке народ говорит, что помидоры слишком дорогие.',
        'At the market the people say tomatoes cost too much.',
      ],
      [
        'Historia tego *ludu* zaczyna się w górach.',
        'История этого народа начинается в горах.',
        'The history of this people begins in the mountains.',
      ],
    ],
    [
      ['*lud* pracujący', 'трудовой народ', 'the working people'],
      ['*lud* wiejski', 'сельский люд', 'country folk'],
    ],
    [
      '«Люди» – это ludzie, а lud – народ как масса; и «народ» в смысле нации – naród.',
      '“People” in general is ludzie; a nation is naród.',
    ]
  ),
  przygotowanie: page(
    [
      'Wszystko, co robisz wcześniej, żeby coś się udało.',
      'Всё, что делаешь заранее, чтобы получилось.',
      'Everything you do beforehand so that something goes well.',
    ],
    [
      ['czas *przygotowania*', 'время приготовления', 'preparation time'],
      ['trwają *przygotowania*', 'идут приготовления', 'preparations are under way'],
      ['bez *przygotowania*', 'без подготовки', 'without preparation'],
      ['pomóc w *przygotowaniu*', 'помочь в подготовке', 'to help with the preparations'],
      [
        'zmęczona *przygotowaniami* do świąt',
        'уставшая от предпраздничных хлопот',
        'tired out by the holiday preparations',
      ],
      [
        'tyle *przygotowań*, a goście się spóźniają',
        'столько приготовлений, а гости опаздывают',
        'all that preparation and the guests are late',
      ],
    ],
    [
      [
        'Czas *przygotowania* to dwadzieścia minut, tak przynajmniej twierdzi przepis.',
        'Время приготовления – двадцать минут, по крайней мере, так утверждает рецепт.',
        'Preparation time is twenty minutes, or so the recipe claims.',
      ],
      [
        'W domu trwają *przygotowania* do wesela i nikt nie może znaleźć krawata.',
        'В доме идёт подготовка к свадьбе, и никто не может найти галстук.',
        'The house is busy with wedding preparations and nobody can find a tie.',
      ],
      [
        'Po tygodniu *przygotowań* Bociana zaśpiewała bez żadnej pomyłki.',
        'После недели подготовки Бочана спела без единой ошибки.',
        'After a week of preparation Bociana sang without a single mistake.',
      ],
    ],
    [
      ['*przygotowanie* do egzaminu', 'подготовка к экзамену', 'exam preparation'],
      ['*przygotowanie* zawodowe', 'профессиональная подготовка', 'professional training'],
    ],
    [
      'Подготовка к – przygotowanie do и родительный: przygotowanie do egzaminu.',
      'It takes do with the genitive: przygotowanie do egzaminu.',
    ]
  ),
  uruchomić: page(
    [
      'Sprawić, że coś zaczyna działać: silnik, program, nową usługę.',
      'Сделать так, чтобы заработало: мотор, программу, новую услугу.',
      'To make something start working: an engine, a program, a new service.',
    ],
    [
      ['*uruchom* silnik', 'заведи мотор', 'start the engine'],
      ['*uruchomiłam* pralkę', 'я запустила стиральную машину', 'I’ve started the washing machine'],
      ['*uruchamiam* aplikację', 'я запускаю приложение', 'I’m opening the app'],
      [
        'miasto *uruchomi* nową linię',
        'город запустит новую линию',
        'the city will open a new line',
      ],
      [
        'proszę nie *uruchamiać* bez wody',
        'не включайте без воды',
        'don’t switch it on without water',
      ],
    ],
    [
      [
        'Jak *uruchomić* to urządzenie? Nie ma żadnego guzika.',
        'Как запустить это устройство? Тут нет ни одной кнопки.',
        'How do you start this thing? It hasn’t got a single button.',
      ],
      [
        'Teodor *uruchamia* odkurzacz w sobotę o ósmej i wszyscy wstają.',
        'Теодор включает пылесос в субботу в восемь, и все встают.',
        'Teodor starts the vacuum cleaner at eight on Saturday and everybody gets up.',
      ],
      [
        'Zanim *uruchomisz* grę, naładuj pada.',
        'Прежде чем запустить игру, заряди геймпад.',
        'Charge your controller before you start the game.',
      ],
    ],
    [
      ['*uruchomić* silnik', 'завести двигатель', 'to start an engine'],
      ['*uruchomić* wyobraźnię', 'включить воображение', 'to use your imagination'],
    ],
    [
      'Завести машину – uruchomić или zapalić samochód. А запустить ракету или спутник – wystrzelić.',
      'Launching a rocket is wystrzelić; uruchomić is making something run.',
    ]
  ),
  cecha: page(
    [
      'Coś, po czym poznajemy człowieka albo rzecz: hojność, kolor, kształt.',
      'Что отличает человека или вещь: щедрость, цвет, форма.',
      'What marks out a person or a thing: generosity, colour, shape.',
    ],
    [
      ['dobra *cecha*', 'хорошая черта', 'a good quality'],
      ['brak tej *cechy*', 'отсутствие этой черты', 'the lack of this trait'],
      ['wymień trzy *cechy*', 'назови три черты', 'name three qualities'],
      ['cenię tę *cechę*', 'я ценю эту черту', 'I value that quality'],
      [
        'człowiek o takich *cechach*',
        'человек с такими качествами',
        'a person with such qualities',
      ],
    ],
    [
      [
        'Punktualność to jego najrzadsza *cecha*.',
        'Пунктуальность – его самое редкое качество.',
        'Punctuality is his rarest quality.',
      ],
      [
        'W ogłoszeniu szukają osoby z *cechami* lidera i z prawem jazdy.',
        'В объявлении ищут человека с чертами лидера и с правами.',
        'The advert wants somebody with leadership qualities and a driving licence.',
      ],
      [
        'Najważniejszą *cechą* tej walizki są kółka, które działają.',
        'Главное свойство этого чемодана – работающие колёса.',
        'The most important feature of this suitcase is wheels that work.',
      ],
    ],
    [
      ['*cecha* charakteru', 'черта характера', 'a character trait'],
      ['*cecha* szczególna', 'отличительная черта', 'a distinguishing feature'],
    ]
  ),
  morski: page(
    [
      'Związany z morzem. „Choroba morska” to mdłości od kołysania.',
      'Связанный с морем. «Морская болезнь» – когда укачивает.',
      'To do with the sea. Choroba morska is seasickness.',
    ],
    [
      ['*morska* woda', 'морская вода', 'sea water'],
      ['*morski* brzeg', 'морской берег', 'the seashore'],
      ['*morskie* powietrze', 'морской воздух', 'sea air'],
      ['świnka *morska*', 'морская свинка', 'a guinea pig'],
      ['praca w gospodarce *morskiej*', 'работа в морской отрасли', 'work in the maritime sector'],
    ],
    [
      [
        '*Morskie* powietrze robi dobrze na gardło, mówi Bociana.',
        'Морской воздух полезен для горла, говорит Бочана.',
        'Sea air is good for the throat, says Bociana.',
      ],
      [
        'Nasza świnka *morska* boi się wody i nigdy nie widziała morza.',
        'Наша морская свинка боится воды и никогда не видела моря.',
        'Our guinea pig is afraid of water and has never seen the sea.',
      ],
      [
        'Na obiad w porcie zjedliśmy rybę *morską* z frytkami.',
        'В порту мы пообедали морской рыбой с картошкой фри.',
        'For lunch at the port we had sea fish and chips.',
      ],
    ],
    [
      ['choroba *morska*', 'морская болезнь', 'seasickness'],
      ['port *morski*', 'морской порт', 'a seaport'],
    ]
  ),
  pałac: page(
    [
      'Wielki, piękny budynek, w którym mieszkał król lub bogata rodzina.',
      'Большое красивое здание, где жил король или богатая семья.',
      'A large, beautiful building where a king or a rich family lived.',
    ],
    [
      ['zwiedzać *pałac*', 'осматривать дворец', 'to visit a palace'],
      ['park obok *pałacu*', 'парк возле дворца', 'the park by the palace'],
      ['koncert w *pałacu*', 'концерт во дворце', 'a concert in the palace'],
      ['przed *pałacem*', 'перед дворцом', 'in front of the palace'],
      ['stare *pałace*', 'старые дворцы', 'old palaces'],
    ],
    [
      [
        '*Pałac* Kultury widać w Warszawie prawie z każdego miejsca.',
        'Дворец культуры в Варшаве виден почти отовсюду.',
        'You can see the Palace of Culture from almost anywhere in Warsaw.',
      ],
      [
        'W *pałacu* trzeba chodzić w filcowych kapciach, żeby nie porysować podłogi.',
        'Во дворце нужно ходить в войлочных тапках, чтобы не поцарапать пол.',
        'In the palace you have to wear felt slippers so as not to scratch the floor.',
      ],
      [
        'Szarlotka marzy o *pałacu* z dwiema kuchniami.',
        'Шарлотка мечтает о дворце с двумя кухнями.',
        'Szarlotka dreams of a palace with two kitchens.',
      ],
    ],
    [
      ['*pałac* królewski', 'королевский дворец', 'a royal palace'],
      ['*pałac* ślubów', 'дворец бракосочетаний', 'a wedding registry hall'],
    ],
    [
      'Замок с рвом и стенами – zamek; pałac – нарядная резиденция без обороны.',
      'A zamek is fortified; a pałac is a grand residence.',
    ]
  ),
  poczta: page(
    [
      'Urząd, gdzie wysyła się listy i paczki. Także same listy, np. e-maile.',
      'Отделение, откуда шлют письма и посылки. А ещё сами письма, в том числе электронные.',
      'The place for sending letters and parcels. Also the mail itself, including email.',
    ],
    [
      ['stać w kolejce na *poczcie*', 'стоять в очереди на почте', 'to queue at the post office'],
      ['wysłać *pocztą*', 'отправить почтой', 'to send by post'],
      ['pracownik *poczty*', 'сотрудник почты', 'a postal worker'],
      ['sprawdzić *pocztę*', 'проверить почту', 'to check your mail'],
      ['*poczta* głosowa', 'голосовая почта', 'voicemail'],
    ],
    [
      [
        'Na *poczcie* wzięłam numerek sto dwanaście, a obsługują dopiero czternasty.',
        'На почте мне достался номерок сто двенадцать, а обслуживают только четырнадцатый.',
        'At the post office I got ticket a hundred and twelve, and they’re only serving number fourteen.',
      ],
      [
        'Proszę wysłać CV *pocztą* elektroniczną.',
        'Отправьте, пожалуйста, резюме по электронной почте.',
        'Please send your CV by email.',
      ],
      [
        'Rano sprawdzam *pocztę* i od razu żałuję.',
        'По утрам проверяю почту и сразу жалею.',
        'In the morning I check my mail and regret it at once.',
      ],
    ],
    [
      ['*Poczta* Polska', 'Польская почта', 'the Polish Post'],
      ['*poczta* elektroniczna', 'электронная почта', 'email'],
    ],
    ['На почту – na pocztę и na poczcie, а не w.', 'It is na poczcie and na pocztę, not w.']
  ),
  smak: page(
    [
      'To, co czujesz językiem: słodki, słony, kwaśny. Także gust.',
      'То, что чувствуешь языком: сладкое, солёное, кислое. А ещё вкус как чутьё.',
      'What you sense with your tongue: sweet, salty, sour. Also good taste.',
    ],
    [
      ['słodki *smak*', 'сладкий вкус', 'a sweet taste'],
      ['jogurt o *smaku* wiśni', 'вишнёвый йогурт', 'cherry-flavoured yoghurt'],
      [
        'ze *smakiem* urządzone mieszkanie',
        'со вкусом обставленная квартира',
        'a tastefully furnished flat',
      ],
      ['lody w trzech *smakach*', 'мороженое трёх вкусов', 'ice cream in three flavours'],
      ['mieć *smak* na śledzia', 'хотеть селёдки', 'to fancy some herring'],
    ],
    [
      [
        'Przy katarze straciłam *smak* i zjadłam brukselkę bez protestów.',
        'При насморке у меня пропал вкус, и я без возражений съела брюссельскую капусту.',
        'With my cold I lost my sense of taste and ate the sprouts without complaint.',
      ],
      [
        'Jakie *smaki* lodów dziś macie?',
        'Какие сорта мороженого у вас сегодня?',
        'What ice cream flavours have you got today?',
      ],
      [
        'Ten placek ma *smak* dzieciństwa.',
        'У этого пирога вкус детства.',
        'This cake tastes of childhood.',
      ],
    ],
    [
      ['zjeść ze *smakiem*', 'съесть с аппетитом', 'to eat with relish'],
      ['narobić komuś *smaku*', 'раздразнить аппетит', 'to whet somebody’s appetite'],
    ],
    [
      '«Приятного аппетита» – smacznego. «На твой вкус» как предпочтение – gust: to kwestia gustu.',
      'A matter of taste is kwestia gustu.',
    ]
  ),
  baba: page(
    [
      'Potocznie i niegrzecznie o kobiecie. Także wysokie ciasto na Wielkanoc.',
      'Грубовато о женщине. А ещё высокий пасхальный кекс.',
      'A rude or slangy word for a woman. Also a tall Easter cake.',
    ],
    [
      ['piaskowa *baba*', 'песочный кекс', 'a sand cake'],
      ['upiec *babę*', 'испечь бабу', 'to bake a baba'],
      ['kawałek *baby*', 'кусок бабы', 'a piece of the cake'],
      ['stawiać *baby* z piasku', 'лепить куличики', 'to make sand pies'],
      ['z *babą* nie wygrasz', 'с бабой не поспоришь', 'you can’t win against that woman'],
    ],
    [
      [
        'Dzieci stawiają *baby* z piasku i żądają zapłaty.',
        'Дети лепят куличики и требуют за них деньги.',
        'The children are making sand pies and demanding payment.',
      ],
      [
        '*Baba* wyrosła tak wysoko, że Szarlotka zrobiła jej zdjęcie.',
        'Баба так поднялась, что Шарлотка её сфотографировала.',
        'The cake rose so high that Szarlotka photographed it.',
      ],
      [
        'Kolega mówi o szefowej „ta *baba*”, dopóki ona nie wejdzie do pokoju.',
        'Коллега называет начальницу «эта баба», пока она не войдёт в комнату.',
        'My colleague calls the boss “that woman” until she walks into the room.',
      ],
    ],
    [
      ['*baba* drożdżowa', 'дрожжевая баба', 'a yeast cake'],
      ['*baba* wielkanocna', 'пасхальный кекс', 'an Easter cake'],
    ],
    [
      'О женщине «baba» – грубо, лучше kobieta или pani. Зато babcia – это просто бабушка.',
      'Calling a woman baba is rude; say kobieta or pani.',
    ]
  ),
  cichy: page(
    [
      'Taki, który prawie nie robi hałasu.',
      'Тот, кто или что почти не шумит.',
      'Making hardly any noise.',
    ],
    [
      ['*cichy* głos', 'тихий голос', 'a quiet voice'],
      ['w *cichej* dzielnicy', 'в тихом районе', 'in a quiet district'],
      ['*cisi* lokatorzy', 'тихие жильцы', 'quiet tenants'],
      ['*cichszy* odkurzacz', 'пылесос потише', 'a quieter vacuum cleaner'],
      ['mówić *cichym* głosem', 'говорить тихим голосом', 'to speak in a low voice'],
    ],
    [
      [
        'Szukamy *cichego* pokoju do nauki, najlepiej bez telewizora.',
        'Ищем тихую комнату для учёбы, лучше без телевизора.',
        'We’re looking for a quiet room to study in, ideally without a television.',
      ],
      [
        'Kiedy dzieci są zbyt *ciche*, biegnę sprawdzić, co robią.',
        'Когда дети слишком тихие, я бегу проверять, что они делают.',
        'When the children are too quiet, I run to see what they’re up to.',
      ],
      [
        'Po dziesiątej proszę być *cichym* lokatorem.',
        'После десяти будьте, пожалуйста, тихим жильцом.',
        'After ten please be a quiet tenant.',
      ],
    ],
    [
      ['*ciche* dni', 'дни молчанки', 'days of not speaking to each other'],
      ['*cicha* woda', 'тихоня, в тихом омуте', 'a dark horse'],
    ],
    [
      '«Тихо!» – cicho! А «тихо» в смысле «медленно» – powoli, не cicho.',
      'Cicho! means “be quiet”; going slowly is powoli.',
    ]
  ),
  ulec: page(
    [
      'Przestać się opierać. Albo: coś komuś się zdarza, np. zmiana czy wypadek.',
      'Перестать сопротивляться. Или с чем-то случается перемена, поломка, авария.',
      'To stop resisting. Or something happens to a thing: a change, damage.',
    ],
    [
      ['*ulec* pokusie', 'поддаться искушению', 'to give in to temptation'],
      ['*uległ* prośbom', 'он уступил просьбам', 'he gave in to the pleas'],
      ['plany *uległy* zmianie', 'планы изменились', 'the plans have changed'],
      ['*ulegam* każdej promocji', 'я ведусь на любую акцию', 'I fall for every special offer'],
      [
        'co, jeśli bagaż *ulegnie* uszkodzeniu?',
        'а если багаж повредят?',
        'what if the luggage gets damaged?',
      ],
    ],
    [
      [
        'Rozkład jazdy może *ulec* zmianie bez uprzedzenia.',
        'Расписание может измениться без предупреждения.',
        'The timetable is subject to change without notice.',
      ],
      [
        'Profesor *ulega* każdemu, kto poda mu herbatę.',
        'Профессор уступает любому, кто нальёт ему чаю.',
        'The professor gives in to anybody who brings him tea.',
      ],
      [
        'Jeśli sprzęt *ulegnie* awarii, proszę dzwonić do serwisu.',
        'Если техника сломается, звоните в сервис.',
        'If the equipment breaks down, please call the service centre.',
      ],
    ],
    [
      ['*ulec* zmianie', 'измениться', 'to undergo a change'],
      ['*ulec* wypadkowi', 'попасть в аварию', 'to have an accident'],
    ],
    [
      'Поддаться чему-то – дательный без предлога: ulec pokusie, ulec namowom.',
      'It takes the dative: ulec pokusie.',
    ]
  ),
  filmowy: page(
    [
      'Związany z filmem i kinem albo taki jak w filmie.',
      'Связанный с кино или такой, как в фильме.',
      'To do with films, or like something in a film.',
    ],
    [
      ['*filmowa* scena', 'сцена как в кино', 'a scene out of a film'],
      ['festiwal *filmowy*', 'кинофестиваль', 'a film festival'],
      ['gwiazdy *filmowe*', 'кинозвёзды', 'film stars'],
      ['o *filmowym* bohaterze', 'о герое фильма', 'about a film hero'],
      ['adaptacja *filmowa*', 'экранизация', 'a film adaptation'],
    ],
    [
      [
        'Lubię muzykę *filmową*, bo przy niej nawet zmywam jak bohater.',
        'Я люблю музыку из кино: под неё я даже посуду мою как герой.',
        'I like film music: with it on, I even wash up like a hero.',
      ],
      [
        'To była *filmowa* ucieczka, tylko że pies nie uciekał daleko.',
        'Это был побег как в кино, только пёс далеко не убежал.',
        'It was an escape straight out of a film, only the dog didn’t get far.',
      ],
      [
        'Karolina prowadzi w radiu kącik *filmowy*.',
        'Каролина ведёт на радио киноуголок.',
        'Karolina runs a film slot on the radio.',
      ],
    ],
    [
      ['plakat *filmowy*', 'киноплакат', 'a film poster'],
      ['recenzja *filmowa*', 'кинорецензия', 'a film review'],
    ]
  ),
  festiwal: page(
    [
      'Kilka dni koncertów, filmów albo innych występów w jednym miejscu.',
      'Несколько дней концертов, фильмов или выступлений в одном месте.',
      'A few days of concerts, films or other shows in one place.',
    ],
    [
      ['*festiwal* jazzowy', 'джазовый фестиваль', 'a jazz festival'],
      ['bilety na *festiwal*', 'билеты на фестиваль', 'tickets for the festival'],
      ['na *festiwalu*', 'на фестивале', 'at the festival'],
      ['jeździć po *festiwalach*', 'ездить по фестивалям', 'to go round the festivals'],
      ['przed *festiwalem*', 'перед фестивалем', 'before the festival'],
    ],
    [
      [
        'Bociana śpiewa w tym roku na *festiwalu* w Krakowie.',
        'Бочана в этом году поёт на фестивале в Кракове.',
        'Bociana is singing at a festival in Kraków this year.',
      ],
      [
        'Na *festiwal* jedziemy z namiotem i nadzieją na suchą trawę.',
        'На фестиваль мы едем с палаткой и надеждой на сухую траву.',
        'We’re going to the festival with a tent and hopes of dry grass.',
      ],
      [
        '*Festiwal* potrwa trzy dni, a wstęp jest wolny.',
        'Фестиваль продлится три дня, вход свободный.',
        'The festival lasts three days and entry is free.',
      ],
    ],
    [
      ['*festiwal* filmowy', 'кинофестиваль', 'a film festival'],
      ['otworzyć *festiwal*', 'открыть фестиваль', 'to open a festival'],
    ]
  ),
  późny: page(
    [
      'Taki, który jest pod koniec dnia, roku albo po zwykłym czasie.',
      'Тот, что под конец дня или года, или позже обычного.',
      'Near the end of a day or year, or later than usual.',
    ],
    [
      ['*późna* godzina', 'поздний час', 'a late hour'],
      ['*późne* śniadanie', 'поздний завтрак', 'a late breakfast'],
      ['*późną* jesienią', 'поздней осенью', 'in late autumn'],
      ['do *późnej* nocy', 'до поздней ночи', 'far into the night'],
      ['jedź *późniejszym* pociągiem', 'поезжай поездом попозже', 'take a later train'],
    ],
    [
      [
        'W niedzielę jemy *późne* śniadanie, które udaje obiad.',
        'В воскресенье у нас поздний завтрак, который притворяется обедом.',
        'On Sundays we have a late breakfast that pretends to be lunch.',
      ],
      [
        '*Późną* wiosną w parku pachną bzy.',
        'Поздней весной в парке пахнет сиренью.',
        'In late spring the park smells of lilac.',
      ],
      [
        'O tak *późnej* porze działa już tylko automat z batonami.',
        'В такой поздний час работает только автомат с батончиками.',
        'At this late hour only the vending machine with chocolate bars is working.',
      ],
    ],
    [
      ['*późnym* popołudniem', 'ближе к вечеру', 'in the late afternoon'],
      ['*późna* starość', 'глубокая старость', 'a ripe old age'],
    ]
  ),
  wyraz: page(
    [
      'To samo co słowo, a także to, co widać na twarzy.',
      'То же, что слово, а ещё то, что видно на лице.',
      'The same as a word, and also what a face shows.',
    ],
    [
      ['trudny *wyraz*', 'трудное слово', 'a difficult word'],
      ['*wyraz* twarzy', 'выражение лица', 'a facial expression'],
      ['z *wyrazami* szacunku', 'с уважением', 'yours faithfully'],
      ['w tym *wyrazie* jest błąd', 'в этом слове ошибка', 'there’s a mistake in this word'],
      ['słownik *wyrazów* obcych', 'словарь иностранных слов', 'a dictionary of foreign words'],
    ],
    [
      [
        'Nauczycielka prosi, żeby ułożyć zdanie z trzech nowych *wyrazów*.',
        'Учительница просит составить предложение из трёх новых слов.',
        'The teacher asks us to make a sentence with three new words.',
      ],
      [
        'Pan Rudek słuchał arii z *wyrazem* cierpienia na twarzy.',
        'Рудек слушал арию со страдальческим выражением лица.',
        'Rudek listened to the aria with a look of suffering.',
      ],
      [
        'Na końcu listu napisałam „z *wyrazami* szacunku”.',
        'В конце письма я написала «с уважением».',
        'At the end of the letter I wrote “yours faithfully”.',
      ],
    ],
    [
      ['bez *wyrazu*', 'невыразительный', 'bland, expressionless'],
      ['dać *wyraz* radości', 'выразить радость', 'to express one’s joy'],
    ],
    [
      'Wyraz – прежде всего «слово». Выражение (фраза) – wyrażenie, а выражение лица – wyraz twarzy.',
      'A phrase is wyrażenie; the look on a face is wyraz twarzy.',
    ]
  ),
  port: page(
    [
      'Miejsce nad wodą, gdzie stają statki. „Port lotniczy” to lotnisko.',
      'Место у воды, где стоят корабли. А port lotniczy – это аэропорт.',
      'A place on the water where ships tie up. A “port lotniczy” is an airport.',
    ],
    [
      ['statek w *porcie*', 'корабль в порту', 'a ship in port'],
      ['wpłynąć do *portu*', 'войти в порт', 'to sail into harbour'],
      ['spacer po *porcie*', 'прогулка по порту', 'a walk round the harbour'],
      ['*port* lotniczy', 'аэропорт', 'an airport'],
      ['nad *portami* latają mewy', 'над портами кружат чайки', 'gulls fly over harbours'],
    ],
    [
      [
        'Po obiedzie idziemy do *portu* patrzeć na kutry.',
        'После обеда мы идём в порт смотреть на рыбацкие суда.',
        'After lunch we go to the harbour to watch the fishing boats.',
      ],
      [
        'Wtyczka USB wchodzi do *portu* dopiero za trzecim razem.',
        'USB-штекер входит в порт только с третьего раза.',
        'A USB plug only goes into the port on the third try.',
      ],
      [
        '*Port* w tym mieście działa od kilkuset lat.',
        'Порт в этом городе работает несколько сотен лет.',
        'The port in this town has been working for several hundred years.',
      ],
    ],
    [
      ['*port* jachtowy', 'яхтенная гавань', 'a marina'],
      ['*port* rybacki', 'рыбацкая гавань', 'a fishing harbour'],
    ]
  ),
  dziki: page(
    [
      'Żyje w naturze, nieoswojony. Potocznie: szalony, bardzo dziwny.',
      'Живёт в природе, не приручён. В разговоре – буйный, странный.',
      'Living in nature, untamed. Informally, mad or very odd.',
    ],
    [
      ['*dzikie* zwierzęta', 'дикие животные', 'wild animals'],
      ['*dzika* plaża', 'дикий пляж', 'an unspoilt beach'],
      ['w *dzikim* lesie', 'в диком лесу', 'in a wild forest'],
      ['*dzicy* lokatorzy', 'незаконные жильцы', 'squatters'],
      ['*dziki* ogród', 'заросший сад', 'an overgrown garden'],
    ],
    [
      [
        'Wolę *dzikie* plaże, gdzie nikt nie puszcza muzyki.',
        'Я предпочитаю дикие пляжи, где никто не включает музыку.',
        'I prefer unspoilt beaches where nobody plays music.',
      ],
      [
        'Na wyprzedaży był *dziki* tłum, ledwo wyszłam, i to bez zakupów.',
        'На распродаже была дикая толпа, я еле выбралась, и то без покупок.',
        'There was a wild crush at the sale; I barely got out, and empty-handed.',
      ],
      [
        'Na drodze uważaj na *dzikie* zwierzęta.',
        'На дороге осторожно с дикими животными.',
        'Watch out for wild animals on the road.',
      ],
    ],
    [
      ['*dzika* przyroda', 'дикая природа', 'the wild'],
      ['*dzikie* wino', 'девичий виноград', 'Virginia creeper'],
    ],
    [
      'Дикий кабан – dzik, это уже существительное. А dziki – прилагательное.',
      'A wild boar is dzik, a noun; dziki is the adjective.',
    ]
  ),
  przemyśleć: page(
    [
      'Dokładnie pomyśleć o czymś od początku do końca.',
      'Как следует обдумать что-то со всех сторон.',
      'To think about something carefully from start to finish.',
    ],
    [
      ['*przemyśl* to', 'обдумай это', 'think it over'],
      ['*przemyślałam* sprawę', 'я всё обдумала', 'I’ve thought it through'],
      ['*przemyślimy* ofertę', 'мы обдумаем предложение', 'we’ll think the offer over'],
      [
        'długo to *przemyśleli*',
        'они долго это обдумывали',
        'they thought it through for a long time',
      ],
      ['musicie to *przemyśleć*', 'вам нужно это обдумать', 'you need to think it through'],
    ],
    [
      [
        'Teodor *przemyślał* urlop tak dokładnie, że nie zostało miejsca na urlop.',
        'Теодор так тщательно продумал отпуск, что на отдых не осталось места.',
        'Teodor planned his holiday so thoroughly that there was no room left for a holiday.',
      ],
      [
        'Daj mi czas do jutra, spokojnie to *przemyślę* i zadzwonię.',
        'Дай мне время до завтра: я спокойно всё обдумаю и позвоню.',
        'Give me until tomorrow: I’ll think it over calmly and call you.',
      ],
      [
        'Czy *przemyśleliście*, kto będzie wyprowadzał psa o szóstej?',
        'Вы подумали, кто будет выгуливать собаку в шесть?',
        'Have you thought about who’s going to walk the dog at six?',
      ],
    ],
    [
      ['*przemyśleć* sprawę', 'обдумать вопрос', 'to think a matter over'],
      ['*przemyśleć* jeszcze raz', 'подумать ещё раз', 'to think again'],
    ],
    [
      'С przemyśleć объект – просто в винительном: przemyślę ofertę. Zastanowić się требует nad.',
      'Przemyśleć takes a plain object; zastanowić się needs nad.',
    ]
  ),
  zegarek: page(
    [
      'Mały zegar, który nosisz na ręce albo w kieszeni.',
      'Маленькие часы, которые носят на руке или в кармане.',
      'A small clock you wear on your wrist or keep in a pocket.',
    ],
    [
      ['nowy *zegarek*', 'новые часы', 'a new watch'],
      ['pasek do *zegarka*', 'ремешок для часов', 'a watch strap'],
      ['według mojego *zegarka*', 'по моим часам', 'by my watch'],
      ['na *zegarku* jest piąta', 'на часах пять', 'my watch says five'],
      ['z *zegarkiem* w ręku', 'минута в минуту', 'to the very minute'],
    ],
    [
      [
        'Mój *zegarek* śpieszy się, więc nigdzie się nie spóźniam, tylko przychodzę za wcześnie.',
        'Мои часы спешат, поэтому я не опаздываю, а прихожу слишком рано.',
        'My watch is fast, so I’m never late, only too early.',
      ],
      [
        'Na urodziny dostała *zegarek* od babci.',
        'На день рождения ей подарили часы от бабушки.',
        'She got a watch from her gran for her birthday.',
      ],
      [
        'Proszę zdjąć *zegarek* przed badaniem.',
        'Снимите, пожалуйста, часы перед обследованием.',
        'Please take your watch off before the examination.',
      ],
    ],
    [
      ['nastawić *zegarek*', 'поставить время', 'to set your watch'],
      ['jak w szwajcarskim *zegarku*', 'как часы', 'like clockwork'],
    ],
    [
      '«Часы» – мн. число, а zegarek и zegar – единственное. Настенные часы – zegar.',
      'Zegarek is singular; a clock on the wall is zegar.',
    ]
  ),
  muzyczny: page(
    ['Związany z muzyką.', 'Связанный с музыкой.', 'To do with music.'],
    [
      ['program *muzyczny*', 'музыкальная программа', 'a music programme'],
      ['szkoła *muzyczna*', 'музыкальная школа', 'a music school'],
      ['*muzyczne* talenty', 'музыкальные таланты', 'musical talents'],
      ['w sklepie *muzycznym*', 'в музыкальном магазине', 'in a music shop'],
      [
        'gra na instrumencie *muzycznym*',
        'играет на музыкальном инструменте',
        'plays a musical instrument',
      ],
    ],
    [
      [
        'Karolina prowadzi w radiu audycję *muzyczną* o piątej rano.',
        'Каролина ведёт на радио музыкальную передачу в пять утра.',
        'Karolina presents a music programme on the radio at five in the morning.',
      ],
      [
        'Szukam sklepu *muzycznego*, bo w gitarze pękła mi struna.',
        'Ищу музыкальный магазин: у меня на гитаре лопнула струна.',
        'I’m looking for a music shop because a string on my guitar has snapped.',
      ],
      [
        'Festiwal *muzyczny* przenieśli do sali, bo padało.',
        'Музыкальный фестиваль перенесли в зал из-за дождя.',
        'The music festival was moved indoors because of the rain.',
      ],
    ],
    [
      ['instrument *muzyczny*', 'музыкальный инструмент', 'a musical instrument'],
      ['słuch *muzyczny*', 'музыкальный слух', 'an ear for music'],
    ]
  ),
  niedaleko: page(
    [
      'W małej odległości od czegoś.',
      'Совсем близко от чего-то.',
      'Only a short distance from something.',
    ],
    [
      ['*niedaleko* stąd', 'недалеко отсюда', 'not far from here'],
      ['mieszkam *niedaleko* parku', 'я живу недалеко от парка', 'I live near the park'],
      ['apteka jest *niedaleko*', 'аптека рядом', 'the chemist’s is nearby'],
      ['*niedaleko* dworca', 'недалеко от вокзала', 'near the station'],
      ['to *niedaleko*', 'это недалеко', 'it’s not far'],
    ],
    [
      [
        '*Niedaleko* nas otworzyli nową bibliotekę.',
        'Неподалёку от нас открыли новую библиотеку.',
        'A new library has opened near us.',
      ],
      [
        'Do morza mieliśmy *niedaleko*, a i tak szliśmy godzinę z parawanem.',
        'До моря было недалеко, но с пляжной ширмой мы всё равно шли час.',
        'It wasn’t far to the sea, yet with the windbreak it took us an hour.',
      ],
      [
        '*Niedaleko* pada jabłko od jabłoni: córka też śpi do południa.',
        'Яблоко от яблони недалеко падает: дочь тоже спит до полудня.',
        'The apple doesn’t fall far from the tree: the daughter sleeps till noon too.',
      ],
    ],
    [
      ['*niedaleko* od', 'неподалёку от', 'not far from'],
      ['całkiem *niedaleko*', 'совсем недалеко', 'quite near'],
    ],
    [
      'После niedaleko – родительный без предлога или od: niedaleko parku, niedaleko od parku.',
      'It takes the genitive, with or without od.',
    ]
  ),
};
