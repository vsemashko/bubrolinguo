import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  podobnie: page(
    [
      'Prawie tak samo jak ktoś inny albo coś innego.',
      'Почти так же, как кто-то другой или что-то другое.',
      'In almost the same way as somebody or something else.',
    ],
    [
      ['*podobnie* jak ty', 'так же, как ты', 'just like you'],
      ['myślę *podobnie*', 'я думаю примерно так же', 'I think much the same'],
      ['mam *podobnie*', 'у меня так же', 'I’m the same'],
      [
        '*podobnie* było w zeszłym roku',
        'в прошлом году было примерно так же',
        'it was much the same last year',
      ],
      ['wyglądać *podobnie*', 'выглядеть похоже', 'to look similar'],
    ],
    [
      [
        'W poniedziałek przychodnia jest czynna do osiemnastej, *podobnie* w środę.',
        'В понедельник поликлиника открыта до шести вечера, в среду так же.',
        'On Monday the clinic is open until six, and it’s the same on Wednesday.',
      ],
      [
        'Teodor ułożył przyprawy alfabetycznie i *podobnie* postąpił z herbatami.',
        'Теодор расставил приправы по алфавиту и так же поступил с чаями.',
        'Teodor put his spices in alphabetical order and did the same with his teas.',
      ],
      [
        'Oba formularze wyglądają *podobnie*, dlatego ciągle wypełniam ten zły.',
        'Оба бланка выглядят похоже, поэтому я всё время заполняю не тот.',
        'The two forms look alike, which is why I keep filling in the wrong one.',
      ],
    ],
    [
      ['*podobnie* jak', 'так же как, подобно', 'just like'],
      ['brzmieć *podobnie*', 'звучать похоже', 'to sound alike'],
    ],
    [
      'Podobnie – «так же, похоже», а podobno – «говорят, что»: podobno wyjechał – «говорят, он уехал».',
      'Don’t mix it up with podobno, “reportedly”: podobno wyjechał means “I hear he has left”.',
    ]
  ),
  wewnętrzny: page(
    [
      'Taki, który jest w środku czegoś, a nie na zewnątrz.',
      'Тот, что находится внутри чего-то, а не снаружи.',
      'Being inside something, not on the outside.',
    ],
    [
      ['*wewnętrzna* kieszeń', 'внутренний карман', 'an inside pocket'],
      ['numer *wewnętrzny*', 'внутренний добавочный номер', 'an extension number'],
      ['w sprawach *wewnętrznych*', 'по внутренним делам', 'on internal affairs'],
      ['z *wewnętrznym* spokojem', 'с внутренним спокойствием', 'with inner peace'],
      ['regulamin *wewnętrzny*', 'внутренний распорядок', 'internal rules'],
    ],
    [
      [
        'Proszę wybrać numer *wewnętrzny* dwanaście.',
        'Наберите, пожалуйста, добавочный двенадцать.',
        'Please dial extension twelve.',
      ],
      [
        'To tylko mail *wewnętrzny*, więc klienci go nie zobaczą.',
        'Это всего лишь внутреннее письмо, клиенты его не увидят.',
        'It’s only an internal email, so the clients won’t see it.',
      ],
      [
        '*Wewnętrzny* głos mówił mi, żeby wziąć parasol, ale odezwał się dopiero w tramwaju.',
        'Внутренний голос велел мне взять зонт, но подал голос только в трамвае.',
        'My inner voice told me to take an umbrella, but it only spoke up on the tram.',
      ],
    ],
    [
      ['*wewnętrzny* głos', 'внутренний голос', 'an inner voice'],
      [
        'Ministerstwo Spraw *Wewnętrznych*',
        'Министерство внутренних дел',
        'the Ministry of the Interior',
      ],
    ]
  ),
  komisja: page(
    [
      'Grupa ludzi, która ma coś sprawdzić, ocenić albo postanowić.',
      'Несколько человек, которым поручено что-то проверить, оценить или решить.',
      'A group of people whose job is to check, judge or decide something.',
    ],
    [
      ['*komisja* egzaminacyjna', 'экзаменационная комиссия', 'an examining board'],
      ['decyzja *komisji*', 'решение комиссии', 'the committee’s decision'],
      ['stanąć przed *komisją*', 'предстать перед комиссией', 'to appear before a committee'],
      ['powołać *komisję*', 'создать комиссию', 'to set up a committee'],
      ['praca w *komisjach*', 'работа в комиссиях', 'work on committees'],
    ],
    [
      [
        '*Komisja* ogłosi wyniki konkursu w piątek po południu.',
        'Комиссия объявит результаты конкурса в пятницу во второй половине дня.',
        'The committee will announce the results of the competition on Friday afternoon.',
      ],
      [
        'Szarlotka poczęstowała *komisję* sernikiem, a potem już nikt nie pamiętał, po co przyszedł.',
        'Шарлотка угостила комиссию чизкейком, и после этого никто уже не помнил, зачем пришёл.',
        'Szarlotka treated the committee to cheesecake, and after that nobody remembered why they had come.',
      ],
      [
        'W dniu wyborów pracowałam w *komisji* od rana do nocy.',
        'В день выборов я с утра до ночи работала в комиссии.',
        'On election day I worked on the commission from morning till night.',
      ],
    ],
    [
      ['*komisja* wyborcza', 'избирательная комиссия', 'an electoral commission'],
      ['zasiadać w *komisji*', 'заседать в комиссии', 'to sit on a committee'],
    ]
  ),
  polegać: page(
    [
      'Mówisz, o co w czymś chodzi. A „polegać na kimś” to mu ufać.',
      'О том, в чём суть дела. А polegać na kimś – значит, что на человека можно положиться.',
      'What something is all about. Polegać na kimś means that you can rely on somebody.',
    ],
    [
      ['na czym to *polega*?', 'в чём это заключается?', 'what does it involve?'],
      [
        'moja praca *polega* na rozmowach',
        'моя работа состоит из разговоров',
        'my job consists of talking to people',
      ],
      ['*polegam* na tobie', 'я на тебя полагаюсь', 'I’m relying on you'],
      [
        'nie *polegaj* na prognozie pogody',
        'не полагайся на прогноз погоды',
        'don’t rely on the weather forecast',
      ],
      [
        'różnica *polegała* tylko na cenie',
        'разница была только в цене',
        'the only difference was the price',
      ],
    ],
    [
      [
        'Na czym *polega* problem z tym formularzem?',
        'В чём проблема с этим бланком?',
        'What’s the problem with this form?',
      ],
      [
        'Na Teodorze można *polegać*, ma zapasowy klucz i zapasowy do zapasowego.',
        'На Теодора можно положиться: у него есть запасной ключ и запасной к запасному.',
        'You can rely on Teodor: he has a spare key and a spare for the spare.',
      ],
      [
        'Gra *polega* na tym, żeby nie obudzić pana Rudka. Jeszcze nikt nie wygrał.',
        'Суть игры в том, чтобы не разбудить Рудека. Пока никто не выиграл.',
        'The aim of the game is not to wake Rudek. Nobody has won yet.',
      ],
    ],
    [
      ['*polegać* na tym, że', 'заключаться в том, что', 'to consist in the fact that'],
      ['*polegać* na kimś', 'полагаться на кого-то', 'to rely on somebody'],
    ],
    [
      'И «заключаться в», и «полагаться на» – всегда na и предложный падеж: polega na rozmowach, polegam na tobie.',
      'Both senses take na with the locative: polega na rozmowach, polegam na tobie.',
    ]
  ),
  fan: page(
    [
      'Ktoś, kto coś albo kogoś bardzo lubi i dużo o tym wie.',
      'Человек, который что-то или кого-то очень любит и много об этом знает.',
      'Somebody who loves something or someone and knows a lot about it.',
    ],
    [
      ['wielki *fan* seriali', 'большой любитель сериалов', 'a big fan of series'],
      ['koszulka dla *fana*', 'футболка для фаната', 'a T-shirt for a fan'],
      ['zdjęcie z *fanem*', 'фото с поклонником', 'a photo with a fan'],
      [
        '*fani* czekali przed salą',
        'поклонники ждали перед залом',
        'the fans waited outside the hall',
      ],
      ['podziękować *fanom*', 'поблагодарить поклонников', 'to thank the fans'],
    ],
    [
      [
        'Po koncercie Bociana rozdawała autografy *fanom* przez całą godzinę.',
        'После концерта Бочана целый час раздавала поклонникам автографы.',
        'After the concert Bociana signed autographs for her fans for a whole hour.',
      ],
      [
        'Nie jestem *fanem* zakupów w sobotę.',
        'Я не любитель ходить по магазинам в субботу.',
        'I’m not a fan of shopping on Saturdays.',
      ],
      [
        'Dzejson ma jednego wiernego *fana*: psa, który czeka pod salonem.',
        'У Джейсона есть один верный поклонник: пёс, который ждёт возле салона.',
        'Dzejson has one loyal fan: a dog that waits outside the salon.',
      ],
    ],
    [
      ['wierny *fan*', 'верный поклонник', 'a loyal fan'],
      ['klub *fanów*', 'фан-клуб', 'a fan club'],
    ]
  ),
  północny: page(
    [
      'Taki, który jest na północy albo stamtąd przychodzi.',
      'Тот, что на севере или идёт с севера.',
      'Lying in the north or coming from there.',
    ],
    [
      ['*północny* wiatr', 'северный ветер', 'a north wind'],
      ['wyjście *północne*', 'северный выход', 'the north exit'],
      ['na *północnym* wschodzie', 'на северо-востоке', 'in the north-east'],
      ['*północna* strona domu', 'северная сторона дома', 'the north side of the house'],
      ['z *północnej* Europy', 'из северной Европы', 'from northern Europe'],
    ],
    [
      [
        'Autobusy odjeżdżają z *północnej* strony dworca.',
        'Автобусы отправляются с северной стороны вокзала.',
        'The buses leave from the north side of the station.',
      ],
      [
        'Mój balkon jest *północny*, więc pomidory czerwienieją dopiero na parapecie w kuchni.',
        'Балкон у меня выходит на север, так что помидоры краснеют только на кухонном подоконнике.',
        'My balcony faces north, so the tomatoes only turn red on the kitchen windowsill.',
      ],
      [
        'Profesor czekał przy wejściu *północnym*, a my przy południowym. Obie strony były z siebie zadowolone.',
        'Профессор ждал у северного входа, а мы у южного. Обе стороны были очень собой довольны.',
        'The professor waited at the north entrance and we at the south one. Both sides were very pleased with themselves.',
      ],
    ],
    [
      ['biegun *północny*', 'Северный полюс', 'the North Pole'],
      ['Ameryka *Północna*', 'Северная Америка', 'North America'],
    ]
  ),
  jajo: page(
    [
      'To, z czego wychodzi ptak. O tym w kuchni zwykle mówi się „jajko”, a „jaja” to często coś bardzo śmiesznego.',
      'Птичье яйцо; на кухне чаще говорят jajko. А jaja – разговорное «умора».',
      'What a bird hatches from; in the kitchen people usually say jajko. Jaja can also mean a real laugh.',
    ],
    [
      ['ogromne *jajo*', 'огромное яйцо', 'a huge egg'],
      ['kura siedzi na *jajach*', 'курица сидит на яйцах', 'the hen is sitting on her eggs'],
      ['dziesięć *jaj*', 'десяток яиц', 'ten eggs'],
      ['ale *jaja*!', 'вот умора!', 'what a laugh!'],
      ['reklama z *jajem*', 'остроумная реклама (разг.)', 'a witty advert (colloquial)'],
    ],
    [
      [
        'Do tego ciasta Szarlotka wbija sześć *jaj* i nie przyznaje się do masła.',
        'В этот пирог Шарлотка вбивает шесть яиц, а про масло помалкивает.',
        'Szarlotka cracks six eggs into this cake and keeps quiet about the butter.',
      ],
      [
        'Na opakowaniu jest napisane: *jaja* z wolnego wybiegu.',
        'На упаковке написано: яйца от кур свободного выгула.',
        'The packet says: free-range eggs.',
      ],
      [
        'Ale *jaja*, szef przyszedł do pracy w dwóch różnych butach!',
        'Вот умора: начальник пришёл на работу в разных ботинках!',
        'What a laugh, the boss has come to work in two different shoes!',
      ],
    ],
    [
      ['*jaja* od szczęśliwych kur', 'яйца от счастливых кур', 'eggs from happy hens'],
      ['robić sobie *jaja*', 'прикалываться (разг.)', 'to be having a laugh (colloquial)'],
    ],
    [
      'Robić sobie jaja – «прикалываться», выражение очень разговорное: с начальством так не говорят.',
      'Robić sobie jaja, “to mess about”, is very colloquial: not for your boss.',
    ]
  ),
  międzynarodowy: page(
    [
      'Taki, który dotyczy wielu krajów naraz.',
      'Когда в чём-то участвует сразу много стран.',
      'Involving many countries at once.',
    ],
    [
      ['lotnisko *międzynarodowe*', 'международный аэропорт', 'an international airport'],
      ['*międzynarodowa* konferencja', 'международная конференция', 'an international conference'],
      ['w ruchu *międzynarodowym*', 'в международном сообщении', 'in international traffic'],
      [
        'certyfikat *międzynarodowy*',
        'сертификат международного образца',
        'an internationally recognised certificate',
      ],
      ['w *międzynarodowym* towarzystwie', 'в международной компании', 'in international company'],
    ],
    [
      [
        'Ósmego marca obchodzimy *Międzynarodowy* Dzień Kobiet.',
        'Восьмого марта мы отмечаем Международный женский день.',
        'On the eighth of March we celebrate International Women’s Day.',
      ],
      [
        'Na *międzynarodowe* rozmowy w biurze mamy jedną cichą salkę.',
        'Для международных звонков в офисе есть одна тихая комнатка.',
        'We have one quiet little room in the office for international calls.',
      ],
      [
        'Dzejson wygrał *międzynarodowy* konkurs fryzjerów i teraz strzyże z akcentem.',
        'Джейсон выиграл международный конкурс парикмахеров и теперь стрижёт с акцентом.',
        'Dzejson has won an international hairdressing contest and now cuts hair with an accent.',
      ],
    ],
    [
      ['*międzynarodowe* prawo jazdy', 'международные права', 'an international driving permit'],
      ['na arenie *międzynarodowej*', 'на международной арене', 'on the international stage'],
    ]
  ),
  'w trakcie': page(
    [
      'Wtedy, kiedy coś jeszcze trwa. Potem stoi dopełniacz.',
      'Пока что-то ещё идёт. После него – родительный падеж.',
      'While something is still going on. It is followed by the genitive.',
    ],
    [
      ['*w trakcie* rozmowy', 'во время разговора', 'during the conversation'],
      [
        '*w trakcie* remontu',
        'в разгар ремонта, во время ремонта',
        'while the renovation is going on',
      ],
      ['jestem *w trakcie*', 'я как раз этим занимаюсь', 'I’m in the middle of it'],
      ['*w trakcie* obrad', 'в ходе заседания', 'during the session'],
      [
        'umowa jest *w trakcie* przygotowywania',
        'договор сейчас готовится',
        'the contract is being prepared',
      ],
    ],
    [
      [
        '*W trakcie* filmu ktoś trzy razy pytał, kto to jest ten z wąsami.',
        'Во время фильма кто-то трижды спрашивал, кто этот с усами.',
        'During the film somebody asked three times who the man with the moustache was.',
      ],
      [
        'Nie mogę teraz podejść, jestem *w trakcie* mycia włosów.',
        'Я не могу сейчас подойти, я как раз мою голову.',
        'I can’t come right now, I’m in the middle of washing my hair.',
      ],
      [
        '*W trakcie* przeprowadzki znalazłem trzy ładowarki i jedną rękawiczkę.',
        'Во время переезда нашлись три зарядки и одна перчатка.',
        'During the move I found three chargers and one glove.',
      ],
    ],
    [
      ['być *w trakcie*', 'быть в процессе', 'to be in the middle of it'],
      ['*w trakcie* pracy', 'во время работы', 'while working'],
    ]
  ),
  zakład: page(
    [
      'Firma, gdzie coś się produkuje albo naprawia. A także umowa: kto się myli, ten płaci.',
      'Мастерская или завод. А ещё спор на что-нибудь: кто неправ, тот платит.',
      'A works or a workshop. Also a bet: whoever is wrong pays.',
    ],
    [
      ['*zakład* fryzjerski', 'парикмахерская', 'a hairdresser’s'],
      ['dyrektor *zakładu*', 'директор предприятия', 'the director of the plant'],
      ['kierować *zakładem*', 'руководить предприятием', 'to run a plant'],
      [
        'praca w *zakładach* chemicznych',
        'работа на химическом комбинате',
        'a job at a chemical works',
      ],
      [
        '*Zakład* Ubezpieczeń Społecznych',
        'Управление социального страхования (ZUS)',
        'the Social Insurance Institution (ZUS)',
      ],
    ],
    [
      [
        'Buty zaniosłam do *zakładu* szewskiego na rogu.',
        'Я отнесла туфли в сапожную мастерскую на углу.',
        'I took my shoes to the cobbler’s on the corner.',
      ],
      [
        '*Zakład*, że Teodor przyjdzie dziesięć minut za wcześnie?',
        'Спорим, что Теодор придёт на десять минут раньше?',
        'I bet you Teodor turns up ten minutes early.',
      ],
      [
        'Fabrykę przenieśli, a przystanek nadal nazywa się „*Zakłady* Mięsne”.',
        'Фабрику перенесли, а остановка до сих пор называется «Мясокомбинат».',
        'The factory has moved, but the stop is still called the Meat Works.',
      ],
    ],
    [
      ['*zakład* pracy', 'место работы, предприятие', 'a workplace, an employer'],
      ['wygrać *zakład*', 'выиграть пари', 'to win a bet'],
    ],
    [
      '«Заклад» в ломбарде – это zastaw, а zakład – предприятие или пари.',
      'Zakład is a works or a bet; a pledge left as security is zastaw.',
    ]
  ),
  wysoko: page(
    [
      'Daleko od ziemi. Także o cenie, wyniku albo stanowisku.',
      'Далеко от земли. Ещё так говорят о ценах, счёте и должности.',
      'Far above the ground. Also said of prices, scores and positions.',
    ],
    [
      ['*wysoko* w górach', 'высоко в горах', 'high up in the mountains'],
      ['za *wysoko*', 'слишком высоко', 'too high'],
      ['wygrać *wysoko*', 'выиграть с крупным счётом', 'to win by a wide margin'],
      ['*wysoko* cenić', 'высоко ценить', 'to value highly'],
      ['mierzyć *wysoko*', 'метить высоко', 'to aim high'],
    ],
    [
      [
        'Mieszkamy *wysoko*, na dziewiątym piętrze, i winda o tym pamięta.',
        'Мы живём высоко, на десятом этаже, и лифт об этом помнит.',
        'We live high up, on the ninth floor, and the lift doesn’t forget it.',
      ],
      [
        'Proszę nie stawiać ciężkich walizek tak *wysoko*.',
        'Пожалуйста, не ставьте тяжёлые чемоданы так высоко.',
        'Please don’t put heavy suitcases up so high.',
      ],
      [
        'Nasi wygrali tak *wysoko*, że kibice przeciwników wyszli przed końcem.',
        'Наши выиграли с таким разгромом, что болельщики соперника ушли до конца.',
        'Our side won by so much that the other team’s fans left before the end.',
      ],
    ],
    [
      ['*wysoko* postawiona poprzeczka', 'высоко поднятая планка', 'a high bar'],
      ['*wysoko* nad ziemią', 'высоко над землёй', 'high above the ground'],
    ]
  ),
  zachować: page(
    [
      'Nie stracić czegoś, nie wyrzucić. „Zachować się” to postąpić w jakiś sposób.',
      'Не выбросить и не потерять. А zachować się – это повести себя как-то.',
      'Not to lose or throw away something. Zachować się means to behave in a certain way.',
    ],
    [
      ['*zachować* spokój', 'сохранять спокойствие', 'to stay calm'],
      [
        '*zachowaj* bilet do końca podróży',
        'сохраняй билет до конца поездки',
        'keep your ticket until the end of the journey',
      ],
      ['*zachowywał* się jak dziecko', 'он вёл себя как ребёнок', 'he behaved like a child'],
      ['*zachowam* to dla siebie', 'я оставлю это при себе', 'I’ll keep that to myself'],
      [
        '*zachowała* się bardzo ładnie',
        'она поступила очень красиво',
        'that was very decent of her',
      ],
    ],
    [
      [
        'W razie pożaru należy *zachować* spokój i nie wsiadać do windy.',
        'При пожаре следует сохранять спокойствие и не пользоваться лифтом.',
        'In case of fire, keep calm and do not use the lift.',
      ],
      [
        'Pan Rudek *zachował* kartony po wszystkich sprzętach, także po czajniku, którego już nie ma.',
        'Рудек сохранил коробки от всей техники, даже от чайника, которого давно нет.',
        'Rudek has kept the boxes from all his appliances, even from a kettle that is long gone.',
      ],
      [
        'Dzieci *zachowywały* się idealnie, czyli gdzieś coś zostało pomalowane.',
        'Дети вели себя идеально, значит, где-то что-то разрисовано.',
        'The children behaved perfectly, which means something somewhere has been painted on.',
      ],
    ],
    [
      ['*zachować* ostrożność', 'соблюдать осторожность', 'to take care'],
      ['*zachować* dystans', 'держать дистанцию', 'to keep one’s distance'],
    ],
    [
      '«Вести себя» – zachowywać się, а не «вести się». «Сохранить файл» в программе – zapisać.',
      'To behave is zachowywać się. Saving a file is zapisać, not zachować, in everyday talk.',
    ]
  ),
  poczucie: page(
    [
      'To, że coś czujesz albo tak ci się wydaje.',
      'Когда ты что-то в себе ощущаешь: вину, долг, юмор.',
      'The inner sense of something: guilt, duty, humour.',
    ],
    [
      ['*poczucie* humoru', 'чувство юмора', 'a sense of humour'],
      ['nie mam *poczucia* czasu', 'у меня нет чувства времени', 'I have no sense of time'],
      ['żyć w *poczuciu* krzywdy', 'жить с чувством обиды', 'to live with a sense of grievance'],
      ['z *poczuciem* winy', 'с чувством вины', 'with a feeling of guilt'],
      [
        'człowiek z dużym *poczuciem* obowiązku',
        'человек с большим чувством долга',
        'a very dutiful person',
      ],
    ],
    [
      [
        'Mam *poczucie*, że ta kolejka stoi w miejscu od rana.',
        'У меня такое ощущение, что эта очередь с утра не двигается.',
        'I have the feeling that this queue hasn’t moved since the morning.',
      ],
      [
        'Z *poczucia* obowiązku zjadłem sałatę przed pizzą.',
        'Из чувства долга я съел салат перед пиццей.',
        'Out of a sense of duty I ate the salad before the pizza.',
      ],
      [
        'Dobrze oświetlona ulica daje *poczucie* bezpieczeństwa.',
        'Хорошо освещённая улица даёт ощущение безопасности.',
        'A well-lit street gives a sense of security.',
      ],
    ],
    [
      ['*poczucie* własnej wartości', 'самоуважение, самооценка', 'self-esteem'],
      ['mieć *poczucie*, że', 'иметь ощущение, что', 'to have the feeling that'],
    ]
  ),
  koncert: page(
    [
      'Muzycy albo śpiewacy występują, a ludzie przychodzą słuchać.',
      'Когда музыканты или певцы выступают, а публика слушает.',
      'Musicians or singers perform and people come to listen.',
    ],
    [
      ['iść na *koncert*', 'пойти на концерт', 'to go to a concert'],
      ['bilety na *koncerty*', 'билеты на концерты', 'concert tickets'],
      ['po *koncercie*', 'после концерта', 'after the concert'],
      ['program *koncertu*', 'программа концерта', 'the concert programme'],
      ['przed *koncertem*', 'перед концертом', 'before the concert'],
    ],
    [
      [
        '*Koncert* zaczyna się o dziewiętnastej, wejście od osiemnastej.',
        'Концерт начинается в семь, вход с шести.',
        'The concert starts at seven, doors open at six.',
      ],
      [
        'Sąsiad z góry daje *koncert* na odkurzaczu w każdą niedzielę o siódmej rano.',
        'Сосед сверху каждое воскресенье в семь утра даёт концерт на пылесосе.',
        'The man upstairs gives a vacuum-cleaner concert every Sunday at seven in the morning.',
      ],
      [
        'Przed *koncertem* Bociana nie mówi ani słowa i wszyscy odpoczywają.',
        'Перед концертом Бочана не говорит ни слова, и все отдыхают.',
        'Before a concert Bociana doesn’t say a word, and everybody has a rest.',
      ],
    ],
    [
      ['*koncert* życzeń', 'концерт по заявкам; список хотелок', 'a request show; a wish list'],
      ['*koncert* na świeżym powietrzu', 'концерт под открытым небом', 'an open-air concert'],
    ]
  ),
  zazwyczaj: page(
    [
      'Tak jest najczęściej, choć nie zawsze.',
      'Так бывает чаще всего, хотя и не всегда.',
      'That is how it mostly is, though not always.',
    ],
    [
      ['*zazwyczaj* jem w domu', 'обычно я ем дома', 'I usually eat at home'],
      ['to *zazwyczaj* pomaga', 'обычно это помогает', 'that usually helps'],
      [
        '*zazwyczaj* nie czekamy długo',
        'как правило, мы долго не ждём',
        'we don’t usually wait long',
      ],
      ['w soboty *zazwyczaj* śpi', 'по субботам он обычно спит', 'on Saturdays he usually sleeps'],
    ],
    [
      [
        'Paczki przychodzą *zazwyczaj* po dwóch dniach.',
        'Посылки, как правило, приходят через два дня.',
        'Parcels usually arrive after two days.',
      ],
      [
        '*Zazwyczaj* to Karolina budzi miasto, a dziś miasto musiało obudzić Karolinę.',
        'Обычно город будит Каролина, а сегодня городу пришлось будить Каролину.',
        'It’s usually Karolina who wakes the city, but today the city had to wake Karolina.',
      ],
      [
        'Lekarz *zazwyczaj* przyjmuje po południu, ale lepiej zadzwonić i sprawdzić.',
        'Врач обычно принимает во второй половине дня, но лучше позвонить и проверить.',
        'The doctor usually sees patients in the afternoon, but better ring and check.',
      ],
    ],
    [
      ['*zazwyczaj* rano', 'обычно по утрам', 'usually in the morning'],
      ['*zazwyczaj* tak jest', 'обычно так и есть', 'that’s how it usually is'],
    ],
    [
      '«Как обычно» – jak zwykle; zazwyczaj в этом обороте почти не встречается.',
      '“As usual” is jak zwykle; zazwyczaj is hardly ever used in that phrase.',
    ]
  ),
  mapa: page(
    [
      'Rysunek kraju, miasta albo gór widzianych z góry.',
      'Рисунок местности, как будто смотришь на неё сверху.',
      'A drawing of a country, a town or mountains seen from above.',
    ],
    [
      ['*mapa* Polski', 'карта Польши', 'a map of Poland'],
      ['pokaż na *mapie*', 'покажи на карте', 'show me on the map'],
      ['bez *mapy*', 'без карты', 'without a map'],
      ['kupić dwie *mapy* szlaków', 'купить две карты маршрутов', 'to buy two trail maps'],
      ['posługiwać się *mapą*', 'пользоваться картой', 'to use a map'],
    ],
    [
      [
        '*Mapa* w telefonie mówi, że do kawiarni mamy trzy minuty przez ścianę.',
        'Карта в телефоне говорит, что до кафе три минуты сквозь стену.',
        'The map on the phone says the café is three minutes away through a wall.',
      ],
      [
        'Czy może mi pani zaznaczyć ten hotel na *mapie*?',
        'Вы не могли бы отметить мне эту гостиницу на карте?',
        'Could you mark the hotel on the map for me?',
      ],
      [
        'Teodor składa *mapy* dokładnie tak, jak były złożone, i ludzie przychodzą to oglądać.',
        'Теодор складывает карты точно так, как они были сложены, и люди приходят на это посмотреть.',
        'Teodor folds maps exactly the way they were folded, and people come to watch.',
      ],
    ],
    [
      ['*mapa* pogody', 'карта погоды', 'a weather map'],
      ['biała plama na *mapie*', 'белое пятно на карте', 'a blank spot on the map'],
    ],
    [
      'Банковская карта и игральные карты – karta, а географическая – mapa.',
      'A bank card or a playing card is karta; a map is mapa.',
    ]
  ),
  dziesięć: page(
    [
      'Liczba po dziewięciu. Po niej rzeczownik stoi w dopełniaczu: dziesięć złotych.',
      'Число после девяти. Существительное после него – в родительном падеже.',
      'The number after nine. The noun after it goes in the genitive.',
    ],
    [
      ['*dziesięć* złotych', 'десять злотых', 'ten zlotys'],
      ['za *dziesięć* dziewiąta', 'без десяти девять', 'ten to nine'],
      ['w ciągu *dziesięciu* dni', 'в течение десяти дней', 'within ten days'],
      ['z *dziesięcioma* jajkami', 'с десятью яйцами', 'with ten eggs'],
      ['po *dziesięciu* latach', 'через десять лет', 'after ten years'],
    ],
    [
      [
        'Pan Rudek twierdzi, że *dziesięć* drzemek dziennie to jeszcze nie przesada.',
        'Рудек утверждает, что десять раз вздремнуть за день – это ещё не перебор.',
        'Rudek maintains that ten naps a day is not yet excessive.',
      ],
      [
        'Do dworca idzie się stąd *dziesięć* minut.',
        'До вокзала отсюда десять минут пешком.',
        'It’s a ten-minute walk to the station from here.',
      ],
      [
        'Teodor policzył do *dziesięciu*, zanim odpowiedział na maila od szefa.',
        'Теодор досчитал до десяти, прежде чем ответить на письмо начальника.',
        'Teodor counted to ten before answering the boss’s email.',
      ],
    ],
    [
      ['co *dziesięć* minut', 'каждые десять минут', 'every ten minutes'],
      ['dać *dziesięć* punktów', 'поставить десять баллов', 'to give ten points'],
    ]
  ),
  nastąpić: page(
    [
      'Coś się dzieje po czymś innym. To słowo urzędowe, z wiadomości i pism.',
      'Что-то происходит вслед за чем-то. Слово книжное, из новостей и бумаг.',
      'Something happens after something else. A formal word, from news and official letters.',
    ],
    [
      [
        'zmiana *nastąpi* w maju',
        'изменение произойдёт в мае',
        'the change will take place in May',
      ],
      ['*nastąpiła* poprawa', 'наступило улучшение', 'there has been an improvement'],
      [
        'wypłata *następuje* przelewem',
        'выплата производится переводом',
        'payment is made by bank transfer',
      ],
      [
        '*nastąpiły* zmiany w rozkładzie',
        'в расписании произошли изменения',
        'there have been changes to the timetable',
      ],
      ['potem *następują* reklamy', 'затем идёт реклама', 'then come the adverts'],
    ],
    [
      [
        'Zwrot pieniędzy *nastąpi* w ciągu czternastu dni.',
        'Возврат денег будет произведён в течение четырнадцати дней.',
        'The refund will be made within fourteen days.',
      ],
      [
        'Po wysokiej nucie Bociany *nastąpiła* długa cisza, a potem włączyły się alarmy w samochodach.',
        'После высокой ноты Бочаны наступила долгая тишина, а потом сработали сигнализации в машинах.',
        'Bociana’s high note was followed by a long silence, and then the car alarms went off.',
      ],
      [
        'Proszę zostać z nami, zaraz *nastąpi* dalszy ciąg programu.',
        'Оставайтесь с нами, сейчас последует продолжение программы.',
        'Stay with us, the programme will continue shortly.',
      ],
    ],
    [
      ['dalszy ciąg *nastąpi*', 'продолжение следует', 'to be continued'],
      ['*następować* po sobie', 'следовать друг за другом', 'to follow one another'],
    ],
    [
      '«Наступить на ногу» – чаще nadepnąć. «Наступила зима» – nadeszła или przyszła zima.',
      'Winter “comes” with przyszła or nadeszła zima; nastąpić sounds official.',
    ]
  ),
  uzyskać: page(
    [
      'Dostać coś po staraniach: zgodę, informację, wynik. Słowo dość urzędowe.',
      'Добиться своего: получить разрешение, сведения, результат. Слово довольно официальное.',
      'To get something after making an effort: consent, information, a result. Fairly formal.',
    ],
    [
      ['*uzyskać* zgodę', 'получить согласие', 'to obtain consent'],
      ['*uzyskałem* dobry wynik', 'я добился хорошего результата', 'I got a good result'],
      ['*uzyskamy* zniżkę', 'мы получим скидку', 'we’ll get a discount'],
      ['jak *uzyskać* dopłatę?', 'как получить доплату?', 'how can one get the subsidy?'],
      ['*uzyskali* połączenie', 'им удалось дозвониться', 'they got through'],
    ],
    [
      [
        'Więcej informacji można *uzyskać* w okienku numer trzy.',
        'Подробную информацию можно получить в окне номер три.',
        'Further information is available at window three.',
      ],
      [
        'Karolina *uzyskała* od pana Rudka wywiad: trzy słowa i jedno westchnienie.',
        'Каролина добилась от Рудека интервью: три слова и один вздох.',
        'Karolina got an interview out of Rudek: three words and one sigh.',
      ],
      [
        'Po roku prób profesor *uzyskał* tyle, że drukarka słucha go raz w tygodniu.',
        'За год попыток профессор добился того, что принтер слушается его раз в неделю.',
        'After a year of trying the professor has got the printer to obey him once a week.',
      ],
    ],
    [
      ['*uzyskać* dostęp', 'получить доступ', 'to gain access'],
      ['*uzyskać* tytuł', 'получить звание', 'to earn a title'],
    ]
  ),
  przestrzeń: page(
    [
      'Miejsce, które jest puste albo w którym coś może się zmieścić.',
      'Свободное место, где можно что-то разместить или просто дышать.',
      'Room that is empty or where something can fit.',
    ],
    [
      ['brak *przestrzeni*', 'нехватка пространства', 'a lack of space'],
      ['otwarta *przestrzeń*', 'открытое пространство', 'an open space'],
      ['w *przestrzeni* publicznej', 'в общественном пространстве', 'in public space'],
      ['na *przestrzeni* lat', 'на протяжении многих лет', 'over the years'],
      [
        'kuchnia z dużą *przestrzenią* do pracy',
        'кухня с просторной рабочей зоной',
        'a kitchen with plenty of work space',
      ],
    ],
    [
      [
        'Na balkonie mam tak mało *przestrzeni*, że kwiaty opalają się na zmianę.',
        'На балконе у меня так мало места, что цветы загорают по очереди.',
        'There’s so little space on my balcony that the plants have to take turns sunbathing.',
      ],
      [
        'W naszym bloku nie wolno trzymać rowerów na klatce, bo to wspólna *przestrzeń*.',
        'В нашем доме нельзя держать велосипеды на лестнице: это общее пространство.',
        'In our building you can’t keep bikes on the stairs, because it’s shared space.',
      ],
      [
        'Dzieci potrzebują *przestrzeni* do biegania, a rodzice krzesła.',
        'Детям нужен простор, чтобы бегать, а родителям – стул.',
        'Children need space to run in, and parents need a chair.',
      ],
    ],
    [
      ['*przestrzeń* kosmiczna', 'космическое пространство', 'outer space'],
      ['wolna *przestrzeń*', 'свободное место', 'free space'],
    ]
  ),
  strefa: page(
    [
      'Kawałek miejsca, gdzie obowiązują jakieś zasady.',
      'Участок, где действуют особые правила.',
      'A part of a place where particular rules apply.',
    ],
    [
      ['*strefa* kibica', 'фан-зона', 'a fan zone'],
      ['w *strefie* bezcłowej', 'в зоне беспошлинной торговли', 'in the duty-free area'],
      ['bilet na trzy *strefy*', 'билет на три зоны', 'a three-zone ticket'],
      ['wyznaczyć *strefę*', 'обозначить зону', 'to mark out a zone'],
      ['inne *strefy* czasowe', 'другие часовые пояса', 'other time zones'],
    ],
    [
      [
        'Na lotnisku po kontroli jest *strefa* bezcłowa i bardzo droga woda.',
        'В аэропорту после досмотра начинается зона беспошлинной торговли с очень дорогой водой.',
        'Past security at the airport there is the duty-free area and very expensive water.',
      ],
      [
        'W tym wagonie jest *strefa* ciszy, więc proszę nie rozmawiać przez telefon.',
        'В этом вагоне тихая зона, поэтому, пожалуйста, не разговаривайте по телефону.',
        'This carriage is a quiet zone, so please don’t talk on your phone.',
      ],
      [
        'Wyjście ze *strefy* komfortu Teodor zaplanował na czwartek od czternastej do czternastej piętnaście.',
        'Выход из зоны комфорта Теодор запланировал на четверг с двух до четверти третьего.',
        'Teodor has scheduled leaving his comfort zone for Thursday from two to a quarter past.',
      ],
    ],
    [
      ['*strefa* komfortu', 'зона комфорта', 'a comfort zone'],
      ['*strefa* czasowa', 'часовой пояс', 'a time zone'],
    ],
    [
      'Часовой пояс – strefa czasowa, а «пояс» на штанах – pasek.',
      'A time zone is strefa czasowa; a belt is pasek.',
    ]
  ),
  płyta: page(
    [
      'Płaski, twardy kawałek czegoś: w kuchni, na chodniku. A także krążek z muzyką.',
      'Что-то плоское и твёрдое: варочная панель, тротуарная плитка. И пластинка с музыкой.',
      'A flat hard piece of something: a hob, a paving slab. Also a record or disc.',
    ],
    [
      ['*płyta* indukcyjna', 'индукционная панель', 'an induction hob'],
      ['wymienić *płytę*', 'заменить панель', 'to replace the hob'],
      ['nowa *płyta* zespołu', 'новый альбом группы', 'the band’s new album'],
      [
        'nie stawiaj garnka na *płycie*',
        'не ставь кастрюлю на плиту',
        'don’t put the pot on the hob',
      ],
      ['chodnik z betonowych *płyt*', 'тротуар из бетонных плит', 'a pavement of concrete slabs'],
    ],
    [
      [
        'Uważaj, *płyta* jest jeszcze gorąca, chociaż już nie świeci.',
        'Осторожно, панель ещё горячая, хоть и не светится.',
        'Careful, the hob is still hot even though it’s no longer glowing.',
      ],
      [
        'Bociana nagrała nową *płytę* i pierwsze sto sztuk kupiła jej mama.',
        'Бочана записала новый диск, и первые сто штук купила её мама.',
        'Bociana has recorded a new album, and her mum bought the first hundred copies.',
      ],
      [
        'Na osiedlu wymieniają *płyty* na chodniku, więc wszyscy chodzą po trawie.',
        'Во дворе меняют плитку на тротуаре, так что все ходят по траве.',
        'They’re replacing the paving slabs on the estate, so everybody walks on the grass.',
      ],
    ],
    [
      ['*płyta* główna', 'материнская плата', 'a motherboard'],
      ['zdarta *płyta*', 'заезженная пластинка', 'a broken record'],
    ],
    [
      'Плита, на которой готовят, – чаще kuchenka, а płyta – только верхняя панель.',
      'A whole cooker is kuchenka; płyta is just the hob on top.',
    ]
  ),
  data: page(
    [
      'Który to dzień, miesiąc i rok.',
      'Число, месяц и год, когда что-то было или будет.',
      'The day, month and year of something.',
    ],
    [
      ['*data* urodzenia', 'дата рождения', 'date of birth'],
      ['bez *daty*', 'без даты', 'undated'],
      ['z dzisiejszą *datą*', 'сегодняшним числом', 'dated today'],
      ['ustalić *daty* urlopu', 'согласовать даты отпуска', 'to agree the dates of the holiday'],
      ['zapomnieć o *dacie*', 'забыть о дате', 'to forget the date'],
    ],
    [
      [
        'Przed zakupem sprawdź *datę* ważności, zwłaszcza na jogurcie z promocji.',
        'Перед покупкой проверь срок годности, особенно на йогурте по акции.',
        'Check the use-by date before buying, especially on a yoghurt that’s on offer.',
      ],
      [
        'Czy możemy zmienić *datę* wyjazdu na piętnastego?',
        'Можно перенести дату отъезда на пятнадцатое?',
        'Can we move our departure date to the fifteenth?',
      ],
      [
        'Na tym zdjęciu z tyłu jest *data*, a z przodu moja fryzura, której się wypieram.',
        'На обороте этой фотографии стоит дата, а на лицевой стороне – моя причёска, от которой я отрекаюсь.',
        'On the back of this photo there’s a date, and on the front a hairstyle I deny all knowledge of.',
      ],
    ],
    [
      ['*data* ważności', 'срок годности', 'a use-by date'],
      ['do tej *daty*', 'до этой даты', 'up to that date'],
    ],
    [
      '«Свидание» – randka, а data – только число в календаре.',
      'A date with somebody is randka; data is only the calendar date.',
    ]
  ),
  chętnie: page(
    [
      'Z przyjemnością, bo chcesz, a nie dlatego, że musisz.',
      'Когда что-то делаешь с удовольствием, а не из-под палки.',
      'With pleasure, because you want to and not because you have to.',
    ],
    [
      ['*chętnie* pomogę', 'охотно помогу', 'I’ll be glad to help'],
      ['bardzo *chętnie*!', 'с удовольствием!', 'I’d love to!'],
      [
        '*chętnie* bym coś zjadła',
        'я бы не отказалась перекусить',
        'I wouldn’t mind a bite to eat',
      ],
      [
        'dzieci *chętnie* tu przychodzą',
        'дети сюда ходят с удовольствием',
        'the children like coming here',
      ],
      ['*chętnie* zostałbym w domu', 'я бы с радостью остался дома', 'I’d happily stay at home'],
    ],
    [
      [
        '– Napijesz się herbaty? – *Chętnie*, byle nie miętowej.',
        'Чаю выпьешь? – С удовольствием, только не мятного.',
        'Will you have some tea? – I’d love some, as long as it isn’t mint.',
      ],
      [
        'Karolina *chętnie* rozmawia z każdym, kto nie zdąży uciec.',
        'Каролина охотно беседует с каждым, кто не успел убежать.',
        'Karolina is happy to chat with anybody who doesn’t get away in time.',
      ],
      [
        'Jeśli ma pan jakieś pytania, *chętnie* na nie odpowiem.',
        'Если у вас есть вопросы, я с удовольствием на них отвечу.',
        'If you have any questions, I’ll be happy to answer them.',
      ],
    ],
    [
      ['*chętnie* bym, ale', 'я бы с радостью, но', 'I’d love to, but'],
      ['mniej *chętnie*', 'не так охотно', 'less willingly'],
    ]
  ),
  metoda: page(
    [
      'Sposób, w jaki coś się robi krok po kroku.',
      'То, как именно что-то делают, шаг за шагом.',
      'The way in which something is done, step by step.',
    ],
    [
      ['nowa *metoda* nauki', 'новый метод обучения', 'a new method of learning'],
      ['*metodą* prób i błędów', 'методом проб и ошибок', 'by trial and error'],
      ['nie ma na to *metody*', 'против этого нет средства', 'there’s no way of dealing with it'],
      ['stosować różne *metody*', 'применять разные методы', 'to use various methods'],
      ['słyszałem o tej *metodzie*', 'я слышал об этом способе', 'I’ve heard of this method'],
    ],
    [
      [
        'Najlepsza *metoda* na poranne wstawanie to budzik w drugim pokoju.',
        'Лучший способ вставать по утрам – будильник в соседней комнате.',
        'The best way to get up in the morning is an alarm clock in the other room.',
      ],
      [
        'Lekarka wyjaśniła mi, na czym polega ta *metoda* rehabilitacji.',
        'Врач объяснила мне, в чём состоит этот метод реабилитации.',
        'The doctor explained to me what this method of rehabilitation involves.',
      ],
      [
        'Profesor szuka kluczy *metodą* naukową i na razie obalił trzy hipotezy.',
        'Профессор ищет ключи научным методом и пока опроверг три гипотезы.',
        'The professor is looking for his keys by the scientific method and has so far disproved three hypotheses.',
      ],
    ],
    [
      ['skuteczna *metoda*', 'действенный способ', 'an effective method'],
      ['*metoda* małych kroków', 'метод маленьких шагов', 'taking it in small steps'],
    ]
  ),
  mocny: page(
    [
      'Taki, który ma dużo siły albo działa wyraźnie. Także o kawie i herbacie.',
      'Обладающий силой или действующий заметно. Так говорят и о кофе, и о чае.',
      'Having a lot of force or a marked effect. Also said of coffee and tea.',
    ],
    [
      ['*mocna* kawa', 'крепкий кофе', 'strong coffee'],
      ['*mocny* sen', 'крепкий сон', 'sound sleep'],
      ['*mocne* argumenty', 'веские доводы', 'strong arguments'],
      ['w *mocnym* świetle', 'при ярком свете', 'in a strong light'],
      ['to jego *mocna* strona', 'это его сильная сторона', 'that’s his strong point'],
    ],
    [
      [
        'Potrzebuję *mocnego* sznurka, bo ta paczka jest ciężka.',
        'Мне нужна крепкая верёвка, посылка тяжёлая.',
        'I need some strong string, this parcel is heavy.',
      ],
      [
        'Gotowanie to nie jest moja *mocna* strona, ale kanapki wychodzą mi proste.',
        'Готовка – не моя сильная сторона, но бутерброды у меня получаются ровные.',
        'Cooking isn’t my strong point, but my sandwiches come out straight.',
      ],
      [
        'Dzejson ma tak *mocny* uścisk dłoni, że po przywitaniu nie da się podpisać paragonu.',
        'У Джейсона такое крепкое рукопожатие, что после приветствия чек не подписать.',
        'Dzejson’s handshake is so firm that after saying hello you can’t sign the receipt.',
      ],
    ],
    [
      ['*mocne* słowa', 'крепкие выражения, резкие слова', 'strong words'],
      ['mieć *mocne* nerwy', 'иметь крепкие нервы', 'to have strong nerves'],
    ],
    [
      '«Сильный человек» – чаще silny; кофе, чай и сон – mocny: mocna kawa.',
      'A strong person is usually silny; for coffee, tea and sleep say mocny: mocna kawa, mocny sen.',
    ]
  ),
  osobiście: page(
    [
      'Ty sam, nie przez kogoś innego. Albo: moim zdaniem.',
      'Самому, а не через кого-то. А ещё так говорят о своём мнении: «лично я».',
      'Yourself, not through somebody else. Also used to mean “as for me”.',
    ],
    [
      ['*osobiście* wolę herbatę', 'лично я предпочитаю чай', 'personally I prefer tea'],
      ['proszę przyjść *osobiście*', 'придите, пожалуйста, лично', 'please come in person'],
      ['znam ją *osobiście*', 'я знаю её лично', 'I know her personally'],
      ['przekazać coś *osobiście*', 'передать что-то лично', 'to hand something over in person'],
      ['*osobiście* dopilnuję', 'я лично прослежу', 'I’ll see to it myself'],
    ],
    [
      [
        'Wniosek o nowy dowód dorośli składają *osobiście* w urzędzie, bo pobiera się tam odciski palców.',
        'Заявление на новое удостоверение взрослые подают лично: в ведомстве снимают отпечатки пальцев.',
        'Adults apply for a new ID card in person at the office, because their fingerprints are taken there.',
      ],
      [
        'Ja *osobiście* nie mam nic przeciwko karaoke, byle w innym budynku.',
        'Лично я ничего не имею против караоке, лишь бы в другом доме.',
        'Personally I’ve nothing against karaoke, as long as it’s in another building.',
      ],
      [
        'Pan Rudek przyszedł *osobiście* poprosić o ciszę, i to bardzo głośno.',
        'Рудек лично пришёл попросить тишины, причём очень громко.',
        'Rudek came in person to ask for quiet, and very loudly.',
      ],
    ],
    [
      ['ja *osobiście*', 'лично я', 'I for one'],
      ['odebrać *osobiście*', 'забрать лично', 'to collect in person'],
    ],
    [
      '«Не принимай на свой счёт» – nie bierz tego do siebie.',
      '“Don’t take it personally” is nie bierz tego do siebie.',
    ]
  ),
  przetrwać: page(
    [
      'Wytrzymać coś trudnego i nadal istnieć.',
      'Пройти через что-то трудное и остаться целым.',
      'To get through something hard and still be there.',
    ],
    [
      ['*przetrwać* zimę', 'пережить зиму', 'to get through the winter'],
      ['jakoś *przetrwamy*', 'как-нибудь продержимся', 'we’ll get through somehow'],
      [
        'zwyczaj *przetrwał* do dziś',
        'обычай сохранился до наших дней',
        'the custom survives to this day',
      ],
      ['*przetrwały* tylko dwie filiżanki', 'уцелели только две чашки', 'only two cups survived'],
      [
        'nie wiem, czy *przetrwam* to zebranie',
        'не знаю, переживу ли я это собрание',
        'I’m not sure I’ll survive this meeting',
      ],
    ],
    [
      [
        'Ta firma *przetrwała* kryzys, bo miała niskie koszty i cierpliwych klientów.',
        'Эта фирма пережила кризис, потому что расходы были небольшие, а клиенты терпеливые.',
        'The company survived the crisis because it had low costs and patient customers.',
      ],
      [
        'Żeby *przetrwać* remont, śpię u siostry i myję się u kolegi.',
        'Чтобы пережить ремонт, я сплю у сестры, а моюсь у приятеля.',
        'To survive the renovation I sleep at my sister’s and wash at a friend’s.',
      ],
      [
        'Fikus profesora *przetrwał* rok bez wody i nie chce o tym rozmawiać.',
        'Фикус профессора выдержал год без воды и не хочет об этом говорить.',
        'The professor’s rubber plant survived a year without water and doesn’t want to talk about it.',
      ],
    ],
    [
      ['*przetrwać* próbę czasu', 'выдержать проверку временем', 'to stand the test of time'],
      ['jakoś to *przetrwać*', 'как-нибудь это пережить', 'to get through it somehow'],
    ]
  ),
  udowodnić: page(
    [
      'Pokazać tak, żeby nikt nie mógł zaprzeczyć.',
      'Показать так, что спорить уже не получится.',
      'To show something so clearly that nobody can deny it.',
    ],
    [
      ['*udowodnić* winę', 'доказать вину', 'to prove guilt'],
      [
        '*udowodnię* ci, że mam rację',
        'я докажу тебе, что это так',
        'I’ll prove to you that I’m right',
      ],
      [
        'nikt mi tego nie *udowodni*',
        'никто мне этого не докажет',
        'nobody can prove that against me',
      ],
      ['*udowodniła*, że potrafi', 'она доказала, что умеет', 'she proved she could do it'],
      ['*udowodnij* to', 'докажи это', 'prove it'],
    ],
    [
      [
        'Zachowaj umowę, bo bez niej niczego nie *udowodnisz*.',
        'Сохрани договор: без него ты ничего не докажешь.',
        'Keep the contract, because you can’t prove anything without it.',
      ],
      [
        'Pan Rudek chciał *udowodnić*, że nie chrapie, więc się nagrał. Teraz unika tematu.',
        'Рудек хотел доказать, что не храпит, и записал себя. Теперь он избегает этой темы.',
        'Rudek wanted to prove he doesn’t snore, so he recorded himself. Now he avoids the subject.',
      ],
      [
        'Szarlotka *udowodniła* całej rodzinie, że z buraków da się zrobić ciasto.',
        'Шарлотка доказала всей семье, что из свёклы можно испечь пирог.',
        'Szarlotka has proved to the whole family that you can make a cake out of beetroot.',
      ],
    ],
    [
      ['*udowodnić* czarno na białym', 'доказать как дважды два', 'to prove in black and white'],
      ['*udowodnić* komuś błąd', 'доказать кому-то его ошибку', 'to prove somebody wrong'],
    ]
  ),
  sprzedaż: page(
    [
      'Kiedy ktoś coś sprzedaje: towar idzie, pieniądze przychodzą.',
      'Когда что-то отдают за деньги.',
      'Giving goods in exchange for money.',
    ],
    [
      ['dom na *sprzedaż*', 'дом на продажу', 'a house for sale'],
      ['*sprzedaż* przez internet', 'продажа через интернет', 'online sales'],
      ['dział *sprzedaży*', 'отдел продаж', 'the sales department'],
      ['przed *sprzedażą*', 'перед продажей', 'before the sale'],
      ['bilety są już w *sprzedaży*', 'билеты уже в продаже', 'tickets are now on sale'],
    ],
    [
      [
        '*Sprzedaż* biletów na koncert rusza w poniedziałek o dziesiątej.',
        'Продажа билетов на концерт открывается в понедельник в десять.',
        'Tickets for the concert go on sale on Monday at ten.',
      ],
      [
        'Mój brat pracuje w dziale *sprzedaży* i nawet w domu negocjuje godzinę kolacji.',
        'Мой брат работает в отделе продаж и даже дома торгуется насчёт времени ужина.',
        'My brother works in sales and even at home he negotiates what time supper is.',
      ],
      [
        'Kanapa nie jest na *sprzedaż*, chociaż pies ma w tej sprawie inne plany.',
        'Диван не продаётся, хотя у собаки на этот счёт другие планы.',
        'The sofa isn’t for sale, although the dog has other plans for it.',
      ],
    ],
    [
      ['na *sprzedaż*', 'на продажу', 'for sale'],
      ['umowa *sprzedaży*', 'договор купли-продажи', 'a contract of sale'],
    ],
    [
      'Распродажа со скидками – wyprzedaż, а sprzedaż – любая продажа. «Продаётся» на табличке – na sprzedaż или sprzedam.',
      'A sale with reductions is wyprzedaż; sprzedaż is selling in general.',
    ]
  ),
  stół: page(
    [
      'Mebel z blatem i nogami, przy którym się je i pracuje.',
      'Мебель с крышкой на ножках, за которой едят и работают.',
      'A piece of furniture with a top and legs where you eat or work.',
    ],
    [
      ['siedzieć przy *stole*', 'сидеть за столом', 'to sit at the table'],
      ['nakryć do *stołu*', 'накрыть на стол', 'to lay the table'],
      ['połóż na *stół*', 'положи на стол', 'put it on the table'],
      ['pod *stołem*', 'под столом', 'under the table'],
      ['dwa duże *stoły*', 'два больших стола', 'two large tables'],
    ],
    [
      [
        'Klucze leżą na *stole* w kuchni, pod gazetką z promocjami.',
        'Ключи лежат на столе на кухне, под листовкой с акциями.',
        'The keys are on the kitchen table, under the leaflet of special offers.',
      ],
      [
        'Czy możemy usiąść przy tamtym *stole* pod oknem?',
        'Можно нам сесть за тот стол у окна?',
        'Can we sit at that table by the window?',
      ],
      [
        'Profesor tak się zamyślił, że nakrył do *stołu* dla czterech osób, a mieszka z żółwiem.',
        'Профессор так задумался, что накрыл на четверых, хотя живёт с черепахой.',
        'The professor was so lost in thought that he laid the table for four, and he lives with a tortoise.',
      ],
    ],
    [
      [
        '*stół* z powyłamywanymi nogami',
        'стол с выломанными ножками (скороговорка)',
        'a table with broken-off legs (a tongue twister)',
      ],
      ['usiąść do *stołu*', 'сесть за стол', 'to sit down to eat'],
    ],
    [
      '«За столом» – przy stole, а не za stołem: za stołem значит позади стола.',
      'At the table is przy stole; za stołem means behind the table.',
    ]
  ),
  zachodni: page(
    [
      'Taki, który jest na zachodzie albo stamtąd przychodzi.',
      'Тот, что на западе или идёт с запада.',
      'Lying in the west or coming from there.',
    ],
    [
      ['wiatr *zachodni*', 'западный ветер', 'a west wind'],
      ['*zachodnia* Polska', 'западная Польша', 'western Poland'],
      ['w krajach *zachodnich*', 'в западных странах', 'in western countries'],
      ['na *zachodnim* wybrzeżu', 'на западном побережье', 'on the west coast'],
      ['kierunek *zachodni*', 'западное направление', 'a westerly direction'],
    ],
    [
      [
        'Pociągi w kierunku *zachodnim* odjeżdżają z peronu drugiego.',
        'Поезда в западном направлении отправляются со второй платформы.',
        'Westbound trains leave from platform two.',
      ],
      [
        'Nad *zachodnią* częścią kraju będą dziś burze.',
        'Над западной частью страны сегодня пройдут грозы.',
        'There will be storms over the western part of the country today.',
      ],
      [
        'Teodor sprawdził kompasem, że jego balkon jest *zachodni* z odchyleniem o trzy stopnie.',
        'Теодор проверил по компасу, что его балкон смотрит на запад с отклонением в три градуса.',
        'Teodor checked with a compass that his balcony faces west, give or take three degrees.',
      ],
    ],
    [
      ['Europa *Zachodnia*', 'Западная Европа', 'Western Europe'],
      ['Dworzec *Zachodni*', 'Западный вокзал', 'the West Station'],
    ]
  ),
  'pozbyć się': page(
    [
      'Zrobić tak, żeby czegoś albo kogoś już przy tobie nie było.',
      'Сделать так, чтобы чего-то или кого-то рядом больше не было.',
      'To make something or somebody no longer be around you.',
    ],
    [
      ['*pozbyć się* kataru', 'избавиться от насморка', 'to get rid of a cold'],
      ['*pozbyliśmy się* mrówek', 'мы избавились от муравьёв', 'we got rid of the ants'],
      ['jak *się pozbyć* plamy?', 'как вывести пятно?', 'how do you get rid of a stain?'],
      ['*pozbędę się* tego jutro', 'завтра я от этого избавлюсь', 'I’ll get rid of it tomorrow'],
      ['*pozbądź się* złudzeń', 'не строй иллюзий', 'don’t kid yourself'],
    ],
    [
      [
        'Żeby *się pozbyć* zapachu ryby, otworzyłem wszystkie okna.',
        'Чтобы избавиться от запаха рыбы, я открыл все окна.',
        'To get rid of the smell of fish I opened all the windows.',
      ],
      [
        'Karolina *pozbyła się* starego budzika i teraz nie ma kto jej budzić.',
        'Каролина избавилась от старого будильника, и теперь будить её некому.',
        'Karolina got rid of her old alarm clock, and now there’s nobody to wake her.',
      ],
      [
        'Lekarz radzi *pozbyć się* dywanu, jeśli dziecko ma alergię.',
        'Врач советует избавиться от ковра, если у ребёнка аллергия.',
        'The doctor advises getting rid of the carpet if a child has an allergy.',
      ],
    ],
    [
      ['*pozbyć się* problemu', 'избавиться от проблемы', 'to get rid of a problem'],
      [
        'nie mogę *się pozbyć* wrażenia, że',
        'не могу отделаться от впечатления, что',
        'I can’t shake the feeling that',
      ],
    ],
    [
      'Без предлога: pozbyć się czegoś, в родительном. «От» здесь не нужно: pozbyć się kataru.',
      'No preposition: the thing goes straight into the genitive, pozbyć się kataru.',
    ]
  ),
  plecy: page(
    [
      'Tył ciała od szyi do pasa. Po polsku to zawsze liczba mnoga.',
      'Задняя сторона тела от шеи до пояса. По-польски слово только во множественном числе.',
      'The rear of your body from neck to waist. In Polish it is always plural.',
    ],
    [
      ['bolą mnie *plecy*', 'у меня болит спина', 'my back hurts'],
      ['ból *pleców*', 'боль в спине', 'backache'],
      ['spać na *plecach*', 'спать на спине', 'to sleep on your back'],
      ['za moimi *plecami*', 'за моей спиной', 'behind my back'],
      ['poklepać po *plecach*', 'похлопать по спине', 'to pat on the back'],
    ],
    [
      [
        'Mógłbyś mi posmarować *plecy* kremem?',
        'Не намажешь мне спину кремом?',
        'Could you put some cream on my back?',
      ],
      [
        'Koledzy z biura obgadują szefa za jego *plecami*, a on siedzi tuż za nimi.',
        'Коллеги обсуждают начальника за его спиной, а он сидит прямо у них за спиной.',
        'The people in the office talk about the boss behind his back, and he’s sitting right behind theirs.',
      ],
      [
        'Kot śpi panu Rudkowi na *plecach*, więc pan Rudek nie może wstać. Obaj są zadowoleni.',
        'Кот спит у Рудека на спине, так что Рудек не может встать. Оба довольны.',
        'The cat sleeps on Rudek’s back, so Rudek can’t get up. Both are content.',
      ],
    ],
    [
      ['mieć *plecy*', 'иметь связи, «крышу»', 'to have friends in high places'],
      ['odwrócić się *plecami*', 'повернуться спиной', 'to turn your back'],
    ],
    [
      '«Спина болит» – bolą mnie plecy: по-польски спина всегда во множественном числе.',
      'It is always plural in Polish: plecy bolą, never boli.',
    ]
  ),
  bomba: page(
    [
      'Coś, co wybucha. W rozmowie „bomba!” to znaczy „świetnie!”.',
      'То, что взрывается. А в разговоре «bomba!» – это «класс!».',
      'Something that explodes. In talk, “bomba!” means “great!”.',
    ],
    [
      ['wybuch *bomby*', 'взрыв бомбы', 'a bomb explosion'],
      ['alarm o *bombie*', 'сообщение о бомбе', 'a bomb alert'],
      ['rozbroić *bombę*', 'обезвредить бомбу', 'to defuse a bomb'],
      ['ale *bomba*!', 'вот это класс!', 'brilliant!'],
      ['*bomba* kaloryczna', 'калорийная бомба', 'a calorie bomb'],
    ],
    [
      [
        'W czasie wojny *bomby* zniszczyły miasto, a potem odbudowano je prawie od zera.',
        'Во время войны бомбы разрушили город, а потом его отстроили почти с нуля.',
        'Bombs destroyed the city during the war, and afterwards it was rebuilt almost from scratch.',
      ],
      [
        'Jedziesz z nami w góry? *Bomba*, weź tylko mapę!',
        'Едешь с нами в горы? Класс, только возьми карту!',
        'You’re coming to the mountains with us? Great, just bring a map!',
      ],
      [
        'Ten tort z kremem to prawdziwa *bomba* kaloryczna, poproszę dwa kawałki.',
        'Этот торт с кремом – настоящая калорийная бомба, мне, пожалуйста, два куска.',
        'That cream cake is a real calorie bomb, two slices, please.',
      ],
    ],
    [
      ['*bomba* zegarowa', 'бомба с часовым механизмом', 'a time bomb'],
      ['tykająca *bomba*', 'мина замедленного действия', 'a ticking time bomb'],
    ]
  ),
  kanał: page(
    [
      'Sztuczna rzeka. A także jeden z programów w telewizji albo w internecie.',
      'Искусственная река. А ещё телеканал или канал в интернете.',
      'A man-made waterway. Also a television or internet channel.',
    ],
    [
      ['przełączyć *kanał*', 'переключить канал', 'to change the channel'],
      ['prowadzić *kanał* o ogrodach', 'вести канал о садах', 'to run a channel about gardening'],
      ['subskrybować *kanały*', 'подписываться на каналы', 'to subscribe to channels'],
      ['płynąć *kanałem*', 'плыть по каналу', 'to travel along a canal'],
      ['spacer wzdłuż *kanału*', 'прогулка вдоль канала', 'a walk along the canal'],
    ],
    [
      [
        'W tym mieście zamiast ulic są *kanały*, więc po chleb płynie się łódką.',
        'В этом городе вместо улиц каналы, так что за хлебом плывут на лодке.',
        'This town has canals instead of streets, so you go for bread by boat.',
      ],
      [
        'Dzejson prowadzi *kanał* o fryzurach i ma już dwunastu widzów, w tym mamę dwa razy.',
        'Джейсон ведёт канал о причёсках, и у него уже двенадцать зрителей, причём мама посчитана дважды.',
        'Dzejson runs a channel about hairstyles and already has twelve viewers, counting his mum twice.',
      ],
      [
        'Na którym *kanale* leci dziś mecz?',
        'На каком канале сегодня матч?',
        'Which channel is the match on tonight?',
      ],
    ],
    [
      ['*kanał* telewizyjny', 'телеканал', 'a TV channel'],
      ['*kanał* sprzedaży', 'канал сбыта', 'a sales channel'],
    ],
    [
      '«Ale kanał!» в разговоре – «вот это облом», а не похвала.',
      'Ale kanał! is slang for “what a mess”, not praise.',
    ]
  ),
  akt: page(
    [
      'Urzędowy dokument. A także jedna z dużych części sztuki albo czyjś czyn.',
      'Официальный документ. А ещё действие в спектакле или поступок.',
      'An official document. Also one of the main parts of a play, or a deed.',
    ],
    [
      ['*akt* urodzenia', 'свидетельство о рождении', 'a birth certificate'],
      ['*akt* notarialny', 'нотариальный акт', 'a notarial deed'],
      ['w trzecim *akcie*', 'в третьем действии', 'in the third act'],
      ['sztuka w dwóch *aktach*', 'пьеса в двух действиях', 'a play in two acts'],
      [
        'odpis *aktu* małżeństwa',
        'копия свидетельства о браке',
        'a copy of a marriage certificate',
      ],
    ],
    [
      [
        'Do wniosku o paszport dla dziecka czasem trzeba dołączyć odpis *aktu* urodzenia.',
        'К заявлению на загранпаспорт ребёнка иногда нужно приложить копию свидетельства о рождении.',
        'A child’s passport application sometimes has to include a copy of the birth certificate.',
      ],
      [
        'Mieszkanie będzie nasze po podpisaniu *aktu* notarialnego.',
        'Квартира станет нашей после подписания нотариального акта.',
        'The flat will be ours once the notarial deed is signed.',
      ],
      [
        'Bociana śpiewa dopiero w czwartym *akcie*, więc przez trzy pierwsze je kanapki w garderobie.',
        'Бочана поёт только в четвёртом действии, поэтому первые три ест в гримёрке бутерброды.',
        'Bociana doesn’t sing until the fourth act, so she spends the first three eating sandwiches in her dressing room.',
      ],
    ],
    [
      ['*akt* zgonu', 'свидетельство о смерти', 'a death certificate'],
      ['*akt* prawny', 'правовой акт', 'a legal act'],
    ],
    [
      'Свидетельство о рождении, браке – akt urodzenia, małżeństwa, а не świadectwo: świadectwo – школьное или о работе.',
      'A birth or marriage certificate is akt; świadectwo is from school or an employer.',
    ]
  ),
  ząb: page(
    [
      'Twarda biała rzecz w buzi, którą się gryzie.',
      'То твёрдое и белое во рту, чем кусают и жуют.',
      'The hard white thing in your mouth that you bite with.',
    ],
    [
      ['myć *zęby*', 'чистить зубы', 'to brush your teeth'],
      ['ból *zęba*', 'зубная боль', 'toothache'],
      ['pasta do *zębów*', 'зубная паста', 'toothpaste'],
      ['wyrwać *ząb*', 'вырвать зуб', 'to pull out a tooth'],
      ['trzymać coś w *zębach*', 'держать что-то в зубах', 'to hold something in your teeth'],
    ],
    [
      [
        'Od rana boli mnie *ząb*, muszę zapisać się do dentysty.',
        'С утра болит зуб, надо записаться к стоматологу.',
        'My tooth has been aching all morning, I must book a dentist.',
      ],
      [
        'Dziecko umyło *zęby* w trzy sekundy i jest z tego bardzo dumne.',
        'Ребёнок почистил зубы за три секунды и очень этим гордится.',
        'The child brushed their teeth in three seconds and is very proud of it.',
      ],
      [
        'Pan Rudek coś mruknął przez *zęby*, prawdopodobnie „dzień dobry”.',
        'Рудек процедил что-то сквозь зубы, вероятно «здравствуйте».',
        'Rudek muttered something through his teeth, probably “good morning”.',
      ],
    ],
    [
      ['zacisnąć *zęby*', 'стиснуть зубы', 'to grit your teeth'],
      ['coś na *ząb*', 'что-нибудь перекусить', 'a little something to eat'],
    ],
    ['«Чистить зубы» – обычно myć zęby, дословно «мыть».', 'Poles “wash” their teeth: myć zęby.']
  ),
  ksiądz: page(
    [
      'Duchowny w Kościele katolickim.',
      'Католический священнослужитель; обращаются к нему «proszę księdza».',
      'A Catholic clergyman; you address him as “proszę księdza”.',
    ],
    [
      ['rozmawiać z *księdzem*', 'разговаривать со священником', 'to talk to the priest'],
      ['proszę *księdza*', 'отец (обращение)', 'Father (as an address)'],
      ['dwóch *księży*', 'два священника', 'two priests'],
      ['*księża* z naszej parafii', 'священники нашего прихода', 'the priests of our parish'],
      ['powiedzieć *księdzu*', 'сказать священнику', 'to tell the priest'],
    ],
    [
      [
        '*Ksiądz* proboszcz prowadzi też parafialny klub seniora.',
        'Настоятель ведёт ещё и приходской клуб пожилых людей.',
        'The parish priest also runs the parish seniors’ club.',
      ],
      [
        'Kancelaria parafialna jest otwarta we wtorki, wtedy można porozmawiać z *księdzem*.',
        'Приходская канцелярия открыта по вторникам, тогда можно поговорить со священником.',
        'The parish office is open on Tuesdays, when you can talk to the priest.',
      ],
      [
        'W styczniu *ksiądz* chodzi po kolędzie, więc Karolina szuka obrusa.',
        'В январе священник обходит дома прихожан, и Каролина ищет скатерть.',
        'In January the priest makes his round of parish visits, so Karolina is looking for a tablecloth.',
      ],
    ],
    [
      ['*ksiądz* proboszcz', 'настоятель прихода', 'the parish priest'],
      [
        'wizyta *księdza* po kolędzie',
        'рождественский визит священника',
        'the priest’s Christmas visit',
      ],
    ],
    [
      'К священнику обращаются proszę księdza, а не proszę pana.',
      'To address him say proszę księdza, not proszę pana.',
    ]
  ),
  wrzesień: page(
    [
      'Dziewiąty miesiąc roku.',
      'Девятый месяц года, начало учёбы.',
      'The ninth month of the year, when school starts.',
    ],
    [
      ['we *wrześniu*', 'в сентябре', 'in September'],
      ['pierwszego *września*', 'первого сентября', 'on the first of September'],
      ['do końca *września*', 'до конца сентября', 'until the end of September'],
      ['ciepły *wrzesień*', 'тёплый сентябрь', 'a warm September'],
      ['przed *wrześniem*', 'до сентября', 'before September'],
    ],
    [
      [
        'Urlop biorę we *wrześniu*, bo wtedy nad morzem jest pusto i taniej.',
        'Отпуск я возьму в сентябре: на море тогда пусто и дешевле.',
        'I’m taking my holiday in September, when the seaside is empty and cheaper.',
      ],
      [
        'Opłatę za kurs trzeba wnieść do piętnastego *września*.',
        'Курс нужно оплатить до пятнадцатого сентября.',
        'The course fee must be paid by the fifteenth of September.',
      ],
      [
        'Profesor przyszedł na wykład we *wrześniu* i godzinę czekał na studentów. Oni wracają w październiku.',
        'Профессор пришёл на лекцию в сентябре и час ждал студентов. А они возвращаются в октябре.',
        'The professor turned up for his lecture in September and waited an hour for the students. They come back in October.',
      ],
    ],
    [
      ['pierwszy *września*', 'первое сентября', 'the first of September'],
      ['babie lato we *wrześniu*', 'бабье лето в сентябре', 'an Indian summer in September'],
    ],
    [
      '«В сентябре» – we wrześniu: перед wrz предлог получает «e». А число – в родительном: trzeciego września.',
      'It is we wrześniu, with an extra e. A date takes the genitive: trzeciego września.',
    ]
  ),
  sygnał: page(
    [
      'Dźwięk, światło albo gest, który coś ci mówi.',
      'Звук, свет или жест, который что-то сообщает.',
      'A sound, light or gesture that tells you something.',
    ],
    [
      ['dać *sygnał*', 'подать сигнал', 'to give a signal'],
      ['nie ma *sygnału*', 'нет сигнала', 'there’s no signal'],
      ['po *sygnale*', 'после сигнала', 'after the tone'],
      ['wysyłać *sygnały*', 'подавать сигналы', 'to send out signals'],
      ['usłyszeć *sygnał* karetki', 'услышать сирену скорой', 'to hear an ambulance siren'],
    ],
    [
      [
        'W górach co chwilę gubimy *sygnał*, więc zdjęcia wyślę wieczorem.',
        'В горах связь то и дело пропадает, так что фото я отправлю вечером.',
        'In the mountains we keep losing the signal, so I’ll send the photos this evening.',
      ],
      [
        'Jak będziesz gotowy, daj mi *sygnał*, zejdę do auta.',
        'Как соберёшься, дай знать, и я спущусь к машине.',
        'Give me a shout when you’re ready and I’ll come down to the car.',
      ],
      [
        'Burczenie w brzuchu profesora to *sygnał*, że minęła pora obiadu, i to wczorajszego.',
        'Урчание в животе у профессора – сигнал, что время обеда прошло, причём вчерашнего.',
        'The professor’s rumbling stomach is a signal that he has missed lunch, and yesterday’s at that.',
      ],
    ],
    [
      ['*sygnał* alarmowy', 'сигнал тревоги', 'an alarm signal'],
      ['puścić *sygnał*', 'позвонить и сбросить', 'to give somebody a missed call'],
    ]
  ),
  'mieć ochotę': page(
    [
      'Chcieć czegoś w tej chwili, dla przyjemności.',
      'Когда чего-то хочется прямо сейчас, просто для удовольствия.',
      'To want something right now, just for the pleasure of it.',
    ],
    [
      ['*mam ochotę* na kawę', 'мне хочется кофе', 'I fancy a coffee'],
      ['nie *mam ochoty* wychodzić', 'мне не хочется выходить', 'I don’t feel like going out'],
      ['masz *ochotę* na spacer?', 'не хочешь прогуляться?', 'do you fancy a walk?'],
      [
        'miał wielką *ochotę* się zdrzemnąć',
        'ему очень хотелось вздремнуть',
        'he badly wanted a nap',
      ],
      ['jeśli będziecie *mieli ochotę*', 'если у вас будет желание', 'if you feel like it'],
    ],
    [
      [
        '*Masz ochotę* wpaść w sobotę na planszówki?',
        'Не хочешь заглянуть в субботу поиграть в настолки?',
        'Do you feel like dropping in for board games on Saturday?',
      ],
      [
        'Po zebraniu *mam ochotę* tylko na ciszę i kanapkę.',
        'После собрания мне хочется только тишины и бутерброд.',
        'After a meeting all I want is quiet and a sandwich.',
      ],
      [
        'Szarlotka *ma ochotę* upiec coś nowego, więc sąsiedzi mają ochotę ją odwiedzić.',
        'Шарлотке хочется испечь что-нибудь новенькое, поэтому соседям хочется её навестить.',
        'Szarlotka feels like baking something new, so the neighbours feel like calling on her.',
      ],
    ],
    [
      ['*mieć ochotę* na coś', 'хотеть чего-то', 'to fancy something'],
      ['nabrać *ochoty*', 'захотеть, войти во вкус', 'to start to feel like it'],
    ],
    [
      'С существительным – na и винительный: mam ochotę na kawę. С глаголом – без na: mam ochotę potańczyć.',
      'With a thing: na and the accusative. With a verb: just the infinitive, mam ochotę potańczyć.',
    ]
  ),
  technologia: page(
    [
      'Sposób robienia czegoś z pomocą nauki i maszyn.',
      'То, как что-то делают с помощью науки и машин.',
      'A way of doing things with the help of science and machines.',
    ],
    [
      ['nowe *technologie*', 'новые технологии', 'new technology'],
      ['rozwój *technologii*', 'развитие технологий', 'the development of technology'],
      ['budować w tej *technologii*', 'строить по этой технологии', 'to build using this method'],
      ['pracować nad *technologią*', 'работать над технологией', 'to work on a technology'],
      ['wdrożyć nową *technologię*', 'внедрить новую технологию', 'to introduce a new technology'],
    ],
    [
      [
        'Dzieci tłumaczą babci nowe *technologie*, a babcia piąty raz pyta, gdzie jest internet.',
        'Дети объясняют бабушке новые технологии, а бабушка в пятый раз спрашивает, где интернет.',
        'The children are explaining new technology to their grandma, and grandma asks for the fifth time where the internet is.',
      ],
      [
        'Studiuję *technologię* żywności i wszyscy w domu pytają mnie o jogurt.',
        'Я изучаю технологию пищевых продуктов, и дома все спрашивают меня про йогурт.',
        'I study food technology, and everybody at home asks me about yoghurt.',
      ],
      [
        'Teodor czyta o każdej nowej *technologii*, zanim kupi czajnik.',
        'Теодор читает обо всех новых технологиях, прежде чем купить чайник.',
        'Teodor reads up on every new technology before buying a kettle.',
      ],
    ],
    [
      ['nowoczesna *technologia*', 'современная технология', 'modern technology'],
      ['*technologie* informacyjne', 'информационные технологии', 'information technology'],
    ],
    [
      'Бытовая техника – sprzęt AGD, а не technologia.',
      'Household appliances are sprzęt AGD, not technologia.',
    ]
  ),
  biznes: page(
    [
      'Działalność, na której chce się zarobić.',
      'Дело, которым хотят заработать деньги.',
      'An activity you run to make money.',
    ],
    [
      ['rozkręcić *biznes*', 'раскрутить дело', 'to get a business going'],
      ['w świecie *biznesu*', 'в мире бизнеса', 'in the business world'],
      ['zająć się *biznesem*', 'заняться бизнесом', 'to go into business'],
      ['znać się na *biznesie*', 'разбираться в бизнесе', 'to know about business'],
      ['rodzinne *biznesy*', 'семейные предприятия', 'family businesses'],
    ],
    [
      [
        'Dzejson chce przy salonie rozkręcić mały *biznes*: olejki do brody.',
        'Джейсон хочет открыть при салоне небольшое дело: масла для бороды.',
        'Dzejson wants to start a little beard-oil business alongside his salon.',
      ],
      [
        'To się nie opłaca, to żaden *biznes*.',
        'Это невыгодно, никакого это не бизнес.',
        'It doesn’t pay, that’s no way to make money.',
      ],
      [
        'Szarlotka prowadzi *biznes* z tortami i sama jest swoją najlepszą klientką.',
        'У Шарлотки бизнес по тортам, и лучшая клиентка в нём – она сама.',
        'Szarlotka runs a cake business and is her own best customer.',
      ],
    ],
    [
      ['zrobić na tym *biznes*', 'сделать на этом бизнес', 'to make a business out of it'],
      ['pomysł na *biznes*', 'бизнес-идея', 'a business idea'],
    ],
    [
      '«Бизнес-класс» – klasa biznes. А «это не твоё дело» чаще to nie twoja sprawa.',
      '“None of your business” is usually to nie twoja sprawa.',
    ]
  ),
  restauracja: page(
    [
      'Lokal, gdzie siada się przy stoliku i zamawia jedzenie.',
      'Заведение, где садятся за столик и заказывают еду.',
      'A place where you sit at a table and order a meal.',
    ],
    [
      ['iść do *restauracji*', 'пойти в ресторан', 'to go to a restaurant'],
      ['włoska *restauracja*', 'итальянский ресторан', 'an Italian restaurant'],
      ['otworzyć *restaurację*', 'открыть ресторан', 'to open a restaurant'],
      ['przed *restauracją*', 'перед рестораном', 'outside the restaurant'],
      [
        'w centrum są trzy dobre *restauracje*',
        'в центре три хороших ресторана',
        'there are three good restaurants in the centre',
      ],
    ],
    [
      [
        'Czy może pan polecić jakąś *restaurację* w pobliżu?',
        'Вы не посоветуете ресторан поблизости?',
        'Can you recommend a restaurant nearby?',
      ],
      [
        'W *restauracji* Teodor czyta kartę od początku do końca, łącznie z alergenami.',
        'В ресторане Теодор читает меню от начала до конца, включая аллергены.',
        'In a restaurant Teodor reads the menu from start to finish, allergens included.',
      ],
      [
        '*Restauracja* jest nieczynna w poniedziałki. Tego dowiedzieliśmy się już pod drzwiami.',
        'Ресторан по понедельникам не работает. Об этом мы узнали уже под дверью.',
        'The restaurant is closed on Mondays. We found that out at the door.',
      ],
    ],
    [
      ['stolik w *restauracji*', 'столик в ресторане', 'a table at a restaurant'],
      ['*restauracja* hotelowa', 'ресторан при гостинице', 'a hotel restaurant'],
    ],
    [
      'Реставрация здания – чаще renowacja или konserwacja; restauracja – это прежде всего ресторан.',
      'Restoring a building is usually renowacja; restauracja is first of all a restaurant.',
    ]
  ),
  niebieski: page(
    [
      'Kolor bezchmurnego nieba.',
      'Цвет чистого неба: и синий, и голубой.',
      'The colour of a cloudless sky.',
    ],
    [
      ['*niebieski* długopis', 'синяя ручка', 'a blue pen'],
      ['*niebieskie* oczy', 'голубые глаза', 'blue eyes'],
      ['w *niebieskiej* koszuli', 'в голубой рубашке', 'in a blue shirt'],
      ['z *niebieskim* paskiem', 'с синей полосой', 'with a blue stripe'],
      ['teczka koloru *niebieskiego*', 'папка синего цвета', 'a blue folder'],
    ],
    [
      [
        'Proszę wypełnić formularz *niebieskim* albo czarnym długopisem.',
        'Заполните, пожалуйста, бланк синей или чёрной ручкой.',
        'Please fill in the form in blue or black ink.',
      ],
      [
        'Kup te *niebieskie* kubki, pasują do czajnika.',
        'Купи эти синие кружки, они подходят к чайнику.',
        'Buy those blue mugs, they go with the kettle.',
      ],
      [
        'Profesor wyprał białe koszule z dżinsami i teraz wszystkie są *niebieskie*. Mówi, że tak miało być.',
        'Профессор постирал белые рубашки с джинсами, и теперь они все голубые. Говорит, так и было задумано.',
        'The professor washed his white shirts with his jeans, and now they’re all blue. He says that was the plan.',
      ],
    ],
    [
      ['*niebieski* ptak', 'бездельник, живущий за чужой счёт', 'a drifter who lives off others'],
      ['myśleć o *niebieskich* migdałach', 'витать в облаках', 'to daydream'],
    ],
    [
      'И «синий», и «голубой» – niebieski. Отдельно: granatowy – тёмно-синий, błękitny – небесно-голубой.',
      'Polish has one word for both Russian blues; granatowy is navy and błękitny is sky blue.',
    ]
  ),
  kolacja: page(
    [
      'Ostatni posiłek w ciągu dnia.',
      'Последняя еда за день, вечером.',
      'The last meal of the day, in the evening.',
    ],
    [
      ['zjeść *kolację*', 'поужинать', 'to have supper'],
      ['co na *kolację*?', 'что на ужин?', 'what’s for supper?'],
      ['lekka *kolacja*', 'лёгкий ужин', 'a light supper'],
      ['przed *kolacją*', 'перед ужином', 'before supper'],
      ['po *kolacji*', 'после ужина', 'after supper'],
    ],
    [
      [
        'Przyjdź o siódmej, zrobię *kolację* dla nas obojga.',
        'Приходи в семь, я приготовлю ужин на двоих.',
        'Come at seven, I’ll make supper for the two of us.',
      ],
      [
        'W hotelu śniadania są w cenie, a *kolacje* za dopłatą.',
        'В гостинице завтраки включены в цену, а ужины за доплату.',
        'At the hotel breakfast is included, but supper costs extra.',
      ],
      [
        'Teodor je *kolację* o osiemnastej, a lodówka już wie, że potem nie warto się otwierać.',
        'Теодор ужинает в шесть, и холодильник уже знает, что потом открываться незачем.',
        'Teodor has supper at six, and the fridge knows there’s no point in opening after that.',
      ],
    ],
    [
      ['romantyczna *kolacja*', 'романтический ужин', 'a romantic dinner'],
      ['*kolacja* wigilijna', 'рождественский ужин в сочельник', 'the Christmas Eve supper'],
    ],
    [
      'Ужин – kolacja, а obiad – это обед, главная еда днём, часто после двух.',
      'Kolacja is the evening meal; obiad is the main meal, eaten in the afternoon.',
    ]
  ),
  magazyn: page(
    [
      'Duże pomieszczenie, gdzie trzyma się towary. A także kolorowe pismo.',
      'Помещение, где хранят товар. А ещё так называют журнал или тематическую передачу.',
      'A large room where goods are stored. Also a magazine or a magazine programme.',
    ],
    [
      ['pracować w *magazynie*', 'работать на складе', 'to work in a warehouse'],
      ['zapasy w *magazynach*', 'запасы на складах', 'stocks in the warehouses'],
      ['kierownik *magazynu*', 'заведующий складом', 'the warehouse manager'],
      ['kolorowe *magazyny*', 'глянцевые журналы', 'glossy magazines'],
      [
        'przed *magazynem* stoi ciężarówka',
        'перед складом стоит грузовик',
        'there’s a lorry outside the warehouse',
      ],
    ],
    [
      [
        'Pana zamówienie wyjechało już z *magazynu* i jutro będzie u kuriera.',
        'Ваш заказ уже выехал со склада и завтра будет у курьера.',
        'Your order has left the warehouse and will be with the courier tomorrow.',
      ],
      [
        'Karolina prowadzi w radiu *magazyn* o kulturze, który zaczyna się, gdy wszyscy śpią.',
        'Каролина ведёт на радио передачу о культуре, которая начинается, когда все спят.',
        'Karolina presents a culture magazine on the radio that starts when everybody is asleep.',
      ],
      [
        'W poczekalni leżą *magazyny* z czasów, gdy w modzie były wielkie kołnierze.',
        'В приёмной лежат журналы времён, когда в моде были огромные воротники.',
        'In the waiting room there are magazines from when huge collars were in fashion.',
      ],
    ],
    [
      ['prosto z *magazynu*', 'прямо со склада', 'straight from the warehouse'],
      ['*magazyn* mód', 'модный журнал', 'a fashion magazine'],
    ],
    [
      '«Магазин» по-польски sklep, а magazyn – склад или журнал.',
      'Magazyn is not a shop: that is sklep.',
    ]
  ),
  'w pobliżu': page(
    [
      'Niedaleko stąd albo od czegoś.',
      'Недалеко отсюда или от чего-то.',
      'Not far from here or from something.',
    ],
    [
      ['sklep *w pobliżu*', 'магазин поблизости', 'a shop nearby'],
      ['*w pobliżu* dworca', 'недалеко от вокзала', 'near the station'],
      ['ktoś kręci się *w pobliżu*', 'кто-то крутится поблизости', 'somebody is hanging around'],
      ['nie ma nikogo *w pobliżu*', 'поблизости никого нет', 'there’s nobody about'],
      ['mieszkam *w pobliżu*', 'я живу неподалёку', 'I live close by'],
    ],
    [
      [
        'Mieszkamy *w pobliżu* parku, więc rano budzą nas ptaki i biegacze.',
        'Мы живём рядом с парком, так что по утрам нас будят птицы и бегуны.',
        'We live near the park, so we’re woken in the mornings by birds and joggers.',
      ],
      [
        'Proszę zaparkować gdzieś *w pobliżu* i wejść bramą od podwórka.',
        'Припаркуйтесь где-нибудь рядом и войдите через ворота со двора.',
        'Please park somewhere nearby and come in by the gate from the courtyard.',
      ],
      [
        'Gdy Szarlotka piecze, dziwnym trafem zawsze jestem *w pobliżu*.',
        'Когда Шарлотка печёт, я по странному совпадению всегда оказываюсь поблизости.',
        'When Szarlotka is baking, by a strange coincidence I always happen to be around.',
      ],
    ],
    [
      ['gdzieś *w pobliżu*', 'где-то рядом', 'somewhere nearby'],
      ['*w pobliżu* domu', 'неподалёку от дома', 'close to home'],
    ],
    [
      'После w pobliżu – родительный без «от»: w pobliżu szkoły.',
      'It takes the genitive directly: w pobliżu szkoły.',
    ]
  ),
  przenieść: page(
    [
      'Wziąć z jednego miejsca i dać w inne. Można też przenieść spotkanie albo pracownika.',
      'Взять в одном месте и переместить в другое. Так говорят и о встрече, и о сотруднике.',
      'To take from one place to another. A meeting or an employee can be moved too.',
    ],
    [
      ['*przenieść* stół', 'перенести стол', 'to move the table'],
      [
        '*przenieśli* mnie do innego działu',
        'меня перевели в другой отдел',
        'I’ve been moved to another department',
      ],
      [
        '*przeniosę* numer do innej sieci',
        'я перенесу номер к другому оператору',
        'I’ll move my number to another network',
      ],
      ['*przenosimy* się na wieś', 'мы переезжаем в деревню', 'we’re moving to the country'],
      [
        '*przenieś* pliki na pendrive',
        'перенеси файлы на флешку',
        'move the files onto a memory stick',
      ],
    ],
    [
      [
        'Zebranie *przenieśli* na czwartek, ale sala nadal o tym nie wie.',
        'Собрание перенесли на четверг, но зал об этом пока не знает.',
        'The meeting has been moved to Thursday, but the room doesn’t know yet.',
      ],
      [
        'W maju *przenosimy* biuro do nowego budynku, adres podamy mailem.',
        'В мае мы переносим офис в новое здание, адрес сообщим по почте.',
        'We’re moving the office to a new building in May and will email you the address.',
      ],
      [
        'Czy mogę *przenieść* wizytę na przyszły tydzień?',
        'Можно перенести приём на следующую неделю?',
        'Could I move my appointment to next week?',
      ],
    ],
    [
      ['*przenieść* się w czasie', 'перенестись во времени', 'to travel in time'],
      ['*przenieść* na emeryturę', 'отправить на пенсию', 'to retire somebody'],
    ]
  ),
  wschodni: page(
    [
      'Taki, który jest na wschodzie albo stamtąd przychodzi.',
      'Тот, что на востоке или идёт с востока.',
      'Lying in the east or coming from there.',
    ],
    [
      ['*wschodnia* granica', 'восточная граница', 'the eastern border'],
      ['wiatr *wschodni*', 'восточный ветер', 'an east wind'],
      ['kuchnia *wschodnia*', 'восточная кухня', 'eastern cuisine'],
      ['na *wschodnim* brzegu', 'на восточном берегу', 'on the eastern bank'],
      ['pociąg w kierunku *wschodnim*', 'поезд в восточном направлении', 'an eastbound train'],
    ],
    [
      [
        'Dworzec *Wschodni* jest po drugiej stronie rzeki, proszę nie pomylić z Centralnym.',
        'Восточный вокзал на другом берегу, не перепутайте с Центральным.',
        'The East Station is across the river, don’t confuse it with the Central one.',
      ],
      [
        'Ze *wschodniego* balkonu widać wschód słońca i sąsiada w piżamie.',
        'С восточного балкона виден восход солнца и сосед в пижаме.',
        'From the east-facing balcony you can see the sunrise and a neighbour in pyjamas.',
      ],
      [
        'W Europie *Wschodniej* zima bywa długa i śnieżna.',
        'В Восточной Европе зима бывает долгой и снежной.',
        'In Eastern Europe winter can be long and snowy.',
      ],
    ],
    [
      ['Europa *Wschodnia*', 'Восточная Европа', 'Eastern Europe'],
      ['*wschodnia* część miasta', 'восточная часть города', 'the eastern part of the city'],
    ]
  ),
  powoli: page(
    ['Bez pośpiechu, po trochu.', 'Не спеша, потихоньку.', 'Without hurrying, little by little.'],
    [
      ['*powoli*, nie pali się', 'не торопись, не горит', 'take your time, there’s no fire'],
      ['*powoli* się przyzwyczajam', 'я потихоньку привыкаю', 'I’m slowly getting used to it'],
      ['*powoli* kończymy', 'мы постепенно заканчиваем', 'we’re gradually wrapping up'],
      ['jedź *powoli*', 'езжай медленно', 'drive slowly'],
      ['kawa *powoli* stygnie', 'кофе потихоньку остывает', 'the coffee is slowly getting cold'],
    ],
    [
      [
        'Po chorobie *powoli* wracam do biegania, na razie z kanapy do lodówki.',
        'После болезни я потихоньку возвращаюсь к бегу, пока от дивана до холодильника.',
        'After being ill I’m slowly getting back to running, so far from the sofa to the fridge.',
      ],
      [
        'Sklep *powoli* się zamyka, proszę podejść do kasy.',
        'Магазин скоро закрывается, подойдите, пожалуйста, к кассе.',
        'The shop is closing soon, please make your way to the till.',
      ],
      [
        'Teodor kroi cebulę *powoli* i równo, dlatego obiad jest w porze kolacji.',
        'Теодор режет лук медленно и ровно, поэтому обед готов к ужину.',
        'Teodor chops onions slowly and evenly, which is why lunch is ready at supper time.',
      ],
    ],
    [
      ['*powoli*, ale do przodu', 'потихоньку, но вперёд', 'slowly but surely'],
      ['*powoli* się zbierać', 'потихоньку собираться', 'to start getting ready to leave'],
    ]
  ),
  podstawowy: page(
    [
      'Najważniejszy i najprostszy, od którego się zaczyna.',
      'Самый главный и простой, с которого всё начинается.',
      'The most important and simple one, where you start.',
    ],
    [
      ['szkoła *podstawowa*', 'начальная школа', 'primary school'],
      ['*podstawowe* słowa', 'основные слова', 'basic words'],
      ['brak *podstawowych* narzędzi', 'нет самых простых инструментов', 'no basic tools'],
      ['w *podstawowym* zakresie', 'в базовом объёме', 'to a basic extent'],
      ['płaca *podstawowa*', 'основная зарплата', 'basic pay'],
    ],
    [
      [
        'Moja córka chodzi do trzeciej klasy szkoły *podstawowej*.',
        'Моя дочь ходит в третий класс начальной школы.',
        'My daughter is in the third year of primary school.',
      ],
      [
        'Cena *podstawowa* nie obejmuje bagażu, miejsca ani uśmiechu.',
        'Базовая цена не включает ни багаж, ни место, ни улыбку.',
        'The basic price doesn’t include luggage, a seat or a smile.',
      ],
      [
        '*Podstawowe* pytanie brzmi: kto ma klucze?',
        'Главный вопрос: у кого ключи?',
        'The basic question is: who has the keys?',
      ],
    ],
    [
      ['*podstawowe* prawa', 'основные права', 'basic rights'],
      ['*podstawowa* opieka zdrowotna', 'первичная медицинская помощь', 'primary health care'],
    ],
    [
      'Szkoła podstawowa – это восемь классов, а не четыре, как русская начальная школа.',
      'Szkoła podstawowa lasts eight years, up to the age of about fifteen.',
    ]
  ),
  śledzić: page(
    [
      'Uważnie patrzeć, co się z kimś albo czymś dzieje.',
      'Внимательно наблюдать, что с кем-то или с чем-то происходит.',
      'To watch closely what is happening to somebody or something.',
    ],
    [
      ['*śledzić* przesyłkę', 'отслеживать посылку', 'to track a parcel'],
      ['*śledzę* jej profil', 'я подписан на её профиль', 'I follow her profile'],
      ['ktoś nas *śledzi*', 'за нами кто-то следит', 'somebody is following us'],
      [
        '*śledzą* rozwój wydarzeń',
        'они следят за развитием событий',
        'they are following how things develop',
      ],
      [
        '*śledził* wynik na telefonie',
        'он следил за счётом в телефоне',
        'he kept an eye on the score on his phone',
      ],
    ],
    [
      [
        'Numer przesyłki pozwala *śledzić* paczkę aż do drzwi.',
        'По номеру отправления можно отслеживать посылку до самой двери.',
        'The tracking number lets you follow the parcel right to your door.',
      ],
      [
        'Karolina *śledzi* prognozę tak pilnie, że nigdy nie wychodzi bez trzech warstw.',
        'Каролина так усердно следит за прогнозом, что не выходит без трёх слоёв одежды.',
        'Karolina follows the forecast so closely that she never goes out in fewer than three layers.',
      ],
      [
        '*Śledź* nas w internecie, ogłaszamy tam promocje.',
        'Следи за нами в интернете, там мы объявляем об акциях.',
        'Follow us online, we announce our special offers there.',
      ],
    ],
    [
      ['*śledzić* wzrokiem', 'провожать глазами', 'to follow with your eyes'],
      ['*śledzić* na bieżąco', 'следить в режиме реального времени', 'to keep up to date with'],
    ],
    [
      '«Следить за новостями» – śledzić wiadomości, без za. А «следить за ребёнком» – pilnować dziecka.',
      'It takes a direct object, with no za: śledzić wiadomości. To keep an eye on a child is pilnować dziecka.',
    ]
  ),
  konkurs: page(
    [
      'Zawody, w których ktoś jest najlepszy i coś dostaje.',
      'Соревнование, где выбирают лучшего и дают приз.',
      'A contest in which the best one is chosen and gets a prize.',
    ],
    [
      ['brać udział w *konkursie*', 'участвовать в конкурсе', 'to take part in a competition'],
      ['ogłosić *konkurs*', 'объявить конкурс', 'to announce a competition'],
      [
        'wygrać kilka *konkursów*',
        'победить в нескольких конкурсах',
        'to win several competitions',
      ],
      ['jury *konkursu*', 'жюри конкурса', 'the competition jury'],
      [
        '*konkurs* na stanowisko dyrektora',
        'конкурс на должность директора',
        'an open competition for the post of director',
      ],
    ],
    [
      [
        'Termin nadsyłania prac na *konkurs* mija w piątek o północy.',
        'Срок подачи работ на конкурс истекает в пятницу в полночь.',
        'The deadline for competition entries is midnight on Friday.',
      ],
      [
        'Dzejson startuje w *konkursie* na najszybsze strzyżenie, więc klienci siadają z obawą.',
        'Джейсон участвует в конкурсе на самую быструю стрижку, поэтому клиенты садятся с опаской.',
        'Dzejson is entering a speed-haircut competition, so clients sit down with some misgivings.',
      ],
      [
        'W *konkursie* wiedzy o mieście wygrał turysta. Mieszkańcy milczą.',
        'В конкурсе на знание города победил турист. Горожане помалкивают.',
        'A tourist won the quiz about the town. The residents are keeping quiet.',
      ],
    ],
    [
      ['wygrać *konkurs*', 'выиграть конкурс', 'to win a competition'],
      ['*konkurs* piękności', 'конкурс красоты', 'a beauty contest'],
    ]
  ),
  natura: page(
    [
      'Lasy, góry i zwierzęta, które istnieją bez ludzi. Także charakter człowieka.',
      'То, что существует без человека. А ещё чей-то характер: «по натуре».',
      'Forests, hills and animals that exist without people. Also a person’s character.',
    ],
    [
      ['kochać *naturę*', 'любить природу', 'to love nature'],
      ['bliżej *natury*', 'ближе к природе', 'closer to nature'],
      ['z *natury* spokojny', 'спокойный по натуре', 'calm by nature'],
      ['żyć w zgodzie z *naturą*', 'жить в согласии с природой', 'to live in harmony with nature'],
      ['taka jest *natura* rzeczy', 'такова природа вещей', 'that is the nature of things'],
    ],
    [
      [
        'Teodor jest z *natury* ostrożny i zabiera parasol nawet w lipcu.',
        'Теодор по натуре осторожен и берёт зонт даже в июле.',
        'Teodor is cautious by nature and takes an umbrella even in July.',
      ],
      [
        'Po tygodniu w biurze potrzebuję *natury*, choćby to był balkon z jedną paprotką.',
        'После недели в офисе мне нужна природа, пусть даже это балкон с одним папоротником.',
        'After a week in the office I need nature, even if it’s a balcony with a single fern.',
      ],
      [
        '*Natura* sama sobie poradzi, mówi pan Rudek o swoim trawniku.',
        'Природа сама разберётся, говорит Рудек о своём газоне.',
        'Nature will sort itself out, says Rudek about his lawn.',
      ],
    ],
    [
      ['na łonie *natury*', 'на лоне природы', 'in the great outdoors'],
      ['druga *natura*', 'вторая натура', 'second nature'],
    ],
    [
      '«Природа» в разговоре – чаще przyroda; natura – и природа, и чей-то характер.',
      'For wildlife Poles often say przyroda; natura also means someone’s character.',
    ]
  ),
  kontrolować: page(
    [
      'Sprawdzać, czy wszystko jest jak trzeba, albo mieć nad czymś władzę.',
      'Проверять, всё ли в порядке, или держать что-то в своих руках.',
      'To check that all is as it should be, or to have power over something.',
    ],
    [
      ['*kontrolować* sytuację', 'контролировать ситуацию', 'to be in control of the situation'],
      ['*kontroluję* się', 'я себя сдерживаю', 'I’m keeping myself in check'],
      [
        'policja *kontroluje* prędkość',
        'полиция проверяет скорость',
        'the police are checking speeds',
      ],
      [
        'szefowa *kontrolowała* każdy szczegół',
        'начальница проверяла каждую мелочь',
        'the boss checked every detail',
      ],
      [
        'rodzice *kontrolują* czas przed ekranem',
        'родители следят за временем у экрана',
        'parents keep an eye on screen time',
      ],
    ],
    [
      [
        'Proszę regularnie *kontrolować* ciśnienie i zapisywać wyniki.',
        'Регулярно проверяйте давление и записывайте результаты.',
        'Please check your blood pressure regularly and write down the readings.',
      ],
      [
        'Teodor *kontroluje* rachunki co miesiąc i raz znalazł błąd na trzy grosze.',
        'Теодор каждый месяц проверяет счета и однажды нашёл ошибку на три гроша.',
        'Teodor checks the bills every month and once found an error of three groszy.',
      ],
      [
        'Nie potrafię *kontrolować* śmiechu na zebraniach.',
        'Я не умею сдерживать смех на собраниях.',
        'I can’t control my laughing in meetings.',
      ],
    ],
    [
      ['*kontrolować* emocje', 'держать эмоции под контролем', 'to keep your emotions in check'],
      ['*kontrolować* jakość', 'контролировать качество', 'to check quality'],
    ]
  ),
  dosyć: page(
    [
      'Tyle, ile trzeba. Albo: trochę więcej niż średnio.',
      'Столько, сколько нужно; или «довольно-таки». А mam dosyć – «с меня хватит».',
      'As much as needed; or “fairly”. Mam dosyć means “I’ve had enough”.',
    ],
    [
      ['*dosyć* dobry', 'довольно хороший', 'fairly good'],
      ['mam *dosyć*', 'с меня хватит', 'I’ve had enough'],
      ['*dosyć* tego!', 'хватит!', 'that’s enough!'],
      ['*dosyć* pieniędzy', 'достаточно денег', 'enough money'],
      ['*dosyć* często', 'довольно часто', 'quite often'],
    ],
    [
      [
        'To mieszkanie jest *dosyć* małe, ale bardzo widne.',
        'Эта квартира довольно маленькая, зато очень светлая.',
        'The flat is rather small but very bright.',
      ],
      [
        'Dziecko ma *dosyć* zakupów już przy drugim sklepie.',
        'Ребёнку надоедают покупки уже на втором магазине.',
        'The child has had enough of shopping by the second shop.',
      ],
      [
        'Zjedliśmy *dosyć*, żeby nie tańczyć, i za mało, żeby iść spać.',
        'Мы съели достаточно, чтобы не танцевать, и слишком мало, чтобы лечь спать.',
        'We ate enough not to dance and too little to go to bed.',
      ],
    ],
    [
      ['mieć *dosyć* czegoś', 'быть сытым чем-то по горло', 'to be fed up with something'],
      ['*dosyć* dużo', 'довольно много', 'quite a lot'],
    ],
    [
      '«Досыта» – do syta, а dosyć значит «довольно»: mam dosyć – «надоело», а не «наелся».',
      'Mam dosyć means “I’m fed up”, not “I’m full”: that is najadłem się.',
    ]
  ),
  osiem: page(
    [
      'Liczba po siedmiu. Po niej dopełniacz: osiem złotych.',
      'Число после семи. Существительное после него – в родительном падеже.',
      'The number after seven. The noun after it goes in the genitive.',
    ],
    [
      ['*osiem* godzin', 'восемь часов', 'eight hours'],
      ['około *ośmiu*', 'около восьми', 'about eight'],
      ['z *ośmioma* osobami', 'с восемью людьми', 'with eight people'],
      ['po *ośmiu* latach', 'через восемь лет', 'after eight years'],
      ['stolik dla *ośmiu* osób', 'столик на восемь человек', 'a table for eight'],
    ],
    [
      [
        'Pracuję *osiem* godzin dziennie, z czego jedną szukam myszki.',
        'Я работаю восемь часов в день, из них один ищу мышку.',
        'I work eight hours a day, one of which I spend looking for the mouse.',
      ],
      [
        'Ważne: autobus numer *osiem* dziś nie jeździ.',
        'Внимание: восьмой автобус сегодня не ходит.',
        'Note: the number eight bus isn’t running today.',
      ],
      [
        'Profesor zaprosił *osiem* osób na herbatę i ma dwa kubki.',
        'Профессор пригласил на чай восемь человек, а кружек у него две.',
        'The professor has invited eight people to tea and has two mugs.',
      ],
    ],
    [
      ['*osiem* godzin snu', 'восемь часов сна', 'eight hours’ sleep'],
      ['co *osiem* godzin', 'каждые восемь часов', 'every eight hours'],
    ]
  ),
  relacja: page(
    [
      'To, jak ludzie są ze sobą związani. Albo opowieść o tym, co się właśnie dzieje.',
      'Связь между людьми. А ещё рассказ о том, что происходит, например по телевизору.',
      'How people are connected. Also an account of something that is happening.',
    ],
    [
      [
        'dobre *relacje* z sąsiadami',
        'хорошие отношения с соседями',
        'good relations with the neighbours',
      ],
      ['*relacja* z podróży', 'рассказ о поездке', 'an account of a journey'],
      ['według *relacji* świadka', 'по рассказу свидетеля', 'according to a witness’s account'],
      ['zepsuć *relację*', 'испортить отношения', 'to spoil a relationship'],
      ['wrzucić *relację*', 'выложить сторис', 'to post a story'],
    ],
    [
      [
        'Mam z szefową dobre *relacje*, odkąd nie dzwonię do niej po siedemnastej.',
        'У меня хорошие отношения с начальницей с тех пор, как я не звоню ей после пяти.',
        'I get on well with my boss now that I don’t ring her after five.',
      ],
      [
        'Karolina przygotowała *relację* z festiwalu i powiedziała „pierogi” dwadzieścia razy.',
        'Каролина сделала репортаж с фестиваля и двадцать раз сказала «вареники».',
        'Karolina filed a report from the festival and said “pierogi” twenty times.',
      ],
      [
        'Z *relacji* kolegi wynika, że zebranie można było zastąpić mailem.',
        'Из рассказа коллеги следует, что собрание можно было заменить письмом.',
        'From what a colleague says, the meeting could have been an email.',
      ],
    ],
    [
      ['*relacja* na żywo', 'прямая трансляция', 'live coverage'],
      ['nawiązać *relacje*', 'наладить отношения', 'to establish relations'],
    ]
  ),
  gaz: page(
    [
      'Coś jak powietrze: można nim gotować i grzać. Także pedał gazu w aucie.',
      'То, на чём готовят и греются. А ещё педаль газа в машине.',
      'An airlike substance you cook and heat with. Also the accelerator in a car.',
    ],
    [
      ['trzymać nogę na *gazie*', 'держать ногу на газу', 'to keep your foot on the accelerator'],
      ['kuchenka na *gaz*', 'газовая плита', 'a gas cooker'],
      ['zużycie *gazu*', 'расход газа', 'gas consumption'],
      ['woda z *gazem*', 'вода с газом', 'sparkling water'],
      ['wyciek *gazu*', 'утечка газа', 'a gas leak'],
    ],
    [
      [
        'Jeśli czuć *gaz*, otwórz okno i zadzwoń po pogotowie gazowe.',
        'Если пахнет газом, открой окно и вызови аварийную газовую службу.',
        'If you smell gas, open a window and call the gas emergency service.',
      ],
      [
        'Dla mnie woda bez *gazu*, a dla syna gazowana, bo lubi, jak szczypie w nos.',
        'Мне воду без газа, а сыну газированную: он любит, когда щиплет в носу.',
        'Still water for me and sparkling for my son, he likes it when it tickles his nose.',
      ],
      [
        'Noga z *gazu*, przed nami szkoła!',
        'Убери ногу с газа, впереди школа!',
        'Ease off the accelerator, there’s a school ahead!',
      ],
    ],
    [
      ['na pełnym *gazie*', 'на полной скорости', 'at full speed'],
      ['*gaz* ziemny', 'природный газ', 'natural gas'],
    ],
    [
      '«Прибавить газу» – dodać gazu. А «выключить газ» на плите – zakręcić или wyłączyć gaz.',
      'To turn off the gas at the cooker is zakręcić or wyłączyć gaz.',
    ]
  ),
  odzyskać: page(
    [
      'Dostać z powrotem coś, co się straciło albo oddało.',
      'Снова получить то, что у тебя было и пропало.',
      'To get back something you lost or gave away.',
    ],
    [
      ['*odzyskać* pieniądze', 'вернуть деньги', 'to get your money back'],
      ['*odzyskam* siły', 'я восстановлю силы', 'I’ll get my strength back'],
      ['*odzyskał* humor', 'к нему вернулось настроение', 'he’s cheered up again'],
      ['nie *odzyskamy* tego czasu', 'это время мы не вернём', 'we’ll never get that time back'],
      [
        'udało mi się *odzyskać* hasło',
        'мне удалось восстановить пароль',
        'I managed to recover my password',
      ],
    ],
    [
      [
        'Czy da się *odzyskać* usunięte zdjęcia z telefonu?',
        'Можно ли восстановить удалённые из телефона фото?',
        'Is there a way to recover deleted photos from a phone?',
      ],
      [
        'Bociana *odzyskała* głos tuż przed premierą i od razu zażądała herbaty.',
        'К Бочане вернулся голос прямо перед премьерой, и она тут же потребовала чаю.',
        'Bociana got her voice back just before the premiere and demanded tea at once.',
      ],
      [
        'Po urlopie *odzyskaliśmy* spokój, ale tylko do poniedziałku.',
        'После отпуска мы вновь обрели спокойствие, но только до понедельника.',
        'After the holiday we got our peace of mind back, but only until Monday.',
      ],
    ],
    [
      ['*odzyskać* przytomność', 'прийти в сознание', 'to regain consciousness'],
      [
        '*odzyskać* należne pieniądze',
        'вернуть причитающиеся деньги',
        'to recover money you are owed',
      ],
    ]
  ),
  silnik: page(
    [
      'Maszyna, która wprawia w ruch samochód albo pralkę.',
      'То, что заставляет машину ехать, а технику крутиться.',
      'The machine that makes a car or an appliance move.',
    ],
    [
      ['zgasić *silnik*', 'заглушить двигатель', 'to switch off the engine'],
      ['hałas *silnika*', 'шум мотора', 'the noise of the engine'],
      ['z elektrycznym *silnikiem*', 'с электрическим мотором', 'with an electric motor'],
      ['olej w *silniku*', 'масло в двигателе', 'oil in the engine'],
      ['warsztat naprawia *silniki*', 'мастерская чинит двигатели', 'the garage repairs engines'],
    ],
    [
      [
        'Czekając pod szkołą, proszę wyłączyć *silnik*.',
        'Пока ждёте у школы, пожалуйста, глушите двигатель.',
        'Please switch off your engine while you wait outside the school.',
      ],
      [
        '*Silnik* w pralce wyje tak, że sąsiedzi pytają, dokąd lecimy.',
        'Мотор в стиральной машине воет так, что соседи спрашивают, куда мы летим.',
        'The washing machine motor howls so loudly that the neighbours ask where we’re flying to.',
      ],
      [
        'Kierowca nie mógł uruchomić *silnika*, więc wszyscy pchali autobus i śpiewali.',
        'Водитель не мог завести мотор, так что все толкали автобус и пели.',
        'The driver couldn’t start the engine, so everybody pushed the bus and sang.',
      ],
    ],
    [
      ['zapalić *silnik*', 'завести двигатель', 'to start the engine'],
      ['łódź z *silnikiem*', 'лодка с мотором', 'a motorboat'],
    ]
  ),
  reakcja: page(
    [
      'To, co ktoś robi albo mówi w odpowiedzi na coś.',
      'Что человек делает или говорит в ответ на что-то.',
      'What somebody does or says in response to something.',
    ],
    [
      ['szybka *reakcja*', 'быстрая реакция', 'a quick response'],
      ['bez *reakcji*', 'без реакции', 'with no response'],
      ['czekać na *reakcję*', 'ждать реакции', 'to wait for a response'],
      [
        'zaskoczyć kogoś *reakcją*',
        'удивить кого-то реакцией',
        'to surprise someone with your reaction',
      ],
      ['różne *reakcje* widzów', 'разные отклики зрителей', 'mixed reactions from the audience'],
    ],
    [
      [
        'Lekarz pytał, czy po leku była jakaś *reakcja* alergiczna.',
        'Врач спросил, не было ли после лекарства аллергической реакции.',
        'The doctor asked whether the medicine had caused an allergic reaction.',
      ],
      [
        'Szarlotka czekała na *reakcję* gości, a oni po prostu jedli. To była najlepsza recenzja.',
        'Шарлотка ждала реакции гостей, а они просто ели. Это был лучший отзыв.',
        'Szarlotka waited for her guests’ reaction, and they simply ate. It was the best review.',
      ],
      [
        'Dzwoniłem do administracji trzy razy i żadnej *reakcji*.',
        'Я трижды звонил в управляющую компанию – никакой реакции.',
        'I’ve rung the building office three times and got no response.',
      ],
    ],
    [
      ['*reakcja* łańcuchowa', 'цепная реакция', 'a chain reaction'],
      ['*reakcja* na stres', 'реакция на стресс', 'a response to stress'],
    ]
  ),
  pusty: page(
    [
      'Taki, w którym nic nie ma albo nikogo nie ma.',
      'В котором ничего или никого нет.',
      'With nothing or nobody in it.',
    ],
    [
      ['*pusta* szklanka', 'пустой стакан', 'an empty glass'],
      ['*puste* miejsce', 'свободное, пустое место', 'an empty seat'],
      ['z *pustym* żołądkiem', 'на пустой желудок', 'on an empty stomach'],
      ['z *pustymi* rękami', 'с пустыми руками', 'empty-handed'],
      ['na *pustej* drodze', 'на пустой дороге', 'on an empty road'],
    ],
    [
      [
        'W niedzielę rano ulice są *puste*, więc rower jest królem.',
        'В воскресенье утром улицы пустые, и велосипед там король.',
        'On Sunday mornings the streets are empty, so the bicycle is king.',
      ],
      [
        'Proszę nie zostawiać *pustych* kartonów na klatce schodowej.',
        'Пожалуйста, не оставляйте пустые коробки на лестнице.',
        'Please don’t leave empty boxes on the stairs.',
      ],
      [
        'Profesor wrócił ze sklepu z *pustą* torbą i pełną głową pomysłów.',
        'Профессор вернулся из магазина с пустой сумкой и полной идей головой.',
        'The professor came back from the shop with an empty bag and a head full of ideas.',
      ],
    ],
    [
      ['*puste* słowa', 'пустые слова', 'empty words'],
      ['*pusta* strona', 'пустая страница', 'a blank page'],
    ],
    [
      '«Пустой человек» по-польски тоже pusty, а вот «пустяк» – drobiazg.',
      'A trifle is drobiazg, not anything made from pusty.',
    ]
  ),
  student: page(
    [
      'Ktoś, kto się uczy na uczelni, nie w szkole.',
      'Тот, кто учится в вузе, а не в школе.',
      'Somebody who studies at a university, not at school.',
    ],
    [
      ['*student* medycyny', 'студент-медик', 'a medical student'],
      ['zniżka dla *studentów*', 'скидка студентам', 'a student discount'],
      ['życie *studenta*', 'жизнь студента', 'student life'],
      ['wynająć pokój *studentowi*', 'сдать комнату студенту', 'to rent a room to a student'],
      ['*studenci* mają sesję', 'у студентов сессия', 'the students have exams'],
    ],
    [
      [
        '*Studenci* z mieszkania obok jedzą makaron i marzą o czymś do niego.',
        'Студенты из соседней квартиры едят макароны и мечтают, чем бы их сдобрить.',
        'The students next door eat pasta and dream of something to go with it.',
      ],
      [
        'Jestem *studentem* ostatniego roku i piszę pracę magisterską.',
        'Я студент последнего курса и пишу магистерскую работу.',
        'I’m a final-year student writing my master’s thesis.',
      ],
      [
        'Profesor spytał *studentów*, czy są pytania. Padło jedno: o której koniec.',
        'Профессор спросил студентов, есть ли вопросы. Прозвучал один: во сколько конец.',
        'The professor asked the students if there were any questions. There was one: what time do we finish.',
      ],
    ],
    [
      ['*student* studiów dziennych', 'студент очного отделения', 'a full-time student'],
      ['wieczny *student*', 'вечный студент', 'an eternal student'],
    ],
    [
      'Школьник – uczeń, а student – только в вузе. Студентка – studentka.',
      'A school pupil is uczeń; student means university only.',
    ]
  ),
  serial: page(
    ['Film w wielu odcinkach.', 'Фильм, разделённый на серии.', 'A film told in many episodes.'],
    [
      ['oglądać *seriale*', 'смотреть сериалы', 'to watch series'],
      ['włączyć *serial*', 'включить сериал', 'to put a series on'],
      ['nowy odcinek *serialu*', 'новая серия сериала', 'a new episode of the series'],
      ['w tym *serialu*', 'в этом сериале', 'in this series'],
      ['żyć *serialem*', 'жить сериалом', 'to be hooked on a series'],
      ['ani jednego dobrego *serialu*', 'ни одного хорошего сериала', 'not one good series'],
    ],
    [
      [
        'Szarlotka ogląda *serial* o piekarni i poprawia aktorów, jak źle zagniatają ciasto.',
        'Шарлотка смотрит сериал о пекарне и поправляет актёров, когда они неправильно месят тесто.',
        'Szarlotka watches a series about a bakery and corrects the actors when they knead the dough wrongly.',
      ],
      [
        'Nie mów mi, jak się kończy ten *serial*!',
        'Не говори мне, чем кончается этот сериал!',
        'Don’t tell me how the series ends!',
      ],
      [
        'O jakim *serialu* wszyscy teraz mówią w pracy?',
        'О каком сериале все сейчас говорят на работе?',
        'What series is everybody talking about at work now?',
      ],
    ],
    [
      ['*serial* kryminalny', 'детективный сериал', 'a crime series'],
      ['maraton *seriali*', 'марафон по сериалам', 'a series binge'],
    ],
    ['«Серия» сериала – odcinek, а «сезон» – sezon.', 'An episode is odcinek; a season is sezon.']
  ),
  tuż: page(
    [
      'Bardzo blisko w miejscu albo w czasie.',
      'Очень близко – по расстоянию или по времени.',
      'Very close in space or in time.',
    ],
    [
      ['*tuż* obok', 'совсем рядом', 'right next door'],
      ['*tuż* przed świętami', 'прямо перед праздниками', 'just before the holidays'],
      ['*tuż* po obiedzie', 'сразу после обеда', 'straight after lunch'],
      ['*tuż* nad głową', 'прямо над головой', 'just above your head'],
      ['wiosna już *tuż*-tuż', 'весна уже на пороге', 'spring is just round the corner'],
    ],
    [
      [
        'Przyjechałam na dworzec *tuż* przed odjazdem, z walizką i bez tchu.',
        'Я приехала на вокзал прямо перед отправлением, с чемоданом и запыхавшись.',
        'I got to the station just before departure, with my suitcase and out of breath.',
      ],
      [
        'Apteka jest *tuż* przy wyjściu z metra.',
        'Аптека прямо у выхода из метро.',
        'The chemist’s is right by the metro exit.',
      ],
      [
        'Pan Rudek zasnął *tuż* przed zakończeniem meczu i pyta o wynik od rana.',
        'Рудек уснул прямо перед концом матча и с утра спрашивает счёт.',
        'Rudek dozed off just before the end of the match and has been asking the score since morning.',
      ],
    ],
    [
      ['*tuż* przed snem', 'прямо перед сном', 'right before bed'],
      ['*tuż* obok siebie', 'совсем рядом друг с другом', 'right next to each other'],
    ]
  ),
  bar: page(
    [
      'Mały, tani lokal z jedzeniem albo lada z napojami.',
      'Небольшое недорогое заведение или стойка с напитками.',
      'A small cheap eatery, or a counter serving drinks.',
    ],
    [
      ['*bar* mleczny', 'молочный бар (дешёвая столовая)', 'a milk bar (a cheap canteen)'],
      ['za *barem*', 'за стойкой', 'behind the counter'],
      ['jeść w *barze*', 'есть в баре', 'to eat at a snack bar'],
      ['otworzyli dwa nowe *bary*', 'открыли два новых бара', 'two new bars have opened'],
      ['przed *barem*', 'перед баром', 'outside the bar'],
    ],
    [
      [
        'W *barze* na dworcu można zjeść zupę i zdążyć na pociąg.',
        'В вокзальном баре можно съесть суп и успеть на поезд.',
        'At the station bar you can have soup and still catch your train.',
      ],
      [
        'Proszę usiąść, obsługa podchodzi do stolików, a nie do *baru*.',
        'Присаживайтесь, официанты подходят к столикам, а не к стойке.',
        'Please sit down, the staff come to the tables, not the counter.',
      ],
      [
        'Dzejson zamówił w *barze* sałatkę i poprosił, żeby zamiast sałaty dać mu kurczaka.',
        'Джейсон заказал в баре салат и попросил вместо листьев положить ему курицу.',
        'Dzejson ordered a salad at the snack bar and asked for chicken instead of the lettuce.',
      ],
    ],
    [
      ['*bar* szybkiej obsługi', 'закусочная быстрого обслуживания', 'a fast-food bar'],
      ['*bar* sałatkowy', 'салат-бар', 'a salad bar'],
    ],
    [
      'Bar mleczny – не молочный коктейль-бар, а дешёвая столовая с варениками и супами.',
      'A bar mleczny is a cheap canteen with pierogi and soup, not a milkshake place.',
    ]
  ),
  premier: page(
    ['Szef rządu.', 'Глава правительства, не президент.', 'The head of the government.'],
    [
      ['nowy *premier*', 'новый премьер', 'a new prime minister'],
      ['wywiad z *premierem*', 'интервью с премьером', 'an interview with the prime minister'],
      ['przemówienie *premiera*', 'речь премьера', 'the prime minister’s speech'],
      ['list do *premiera*', 'письмо премьеру', 'a letter to the prime minister'],
      ['spotkanie *premierów*', 'встреча премьеров', 'a meeting of prime ministers'],
    ],
    [
      [
        'Wieczorem w wiadomościach pokazali *premiera* na spotkaniu w sprawie dróg.',
        'Вечером в новостях показали премьера на совещании о дорогах.',
        'The evening news showed the prime minister at a meeting about roads.',
      ],
      [
        'Karolina przez tydzień przygotowywała pytania do *premiera*, a dostała trzy minuty.',
        'Каролина неделю готовила вопросы премьеру, а получила три минуты.',
        'Karolina spent a week preparing questions for the prime minister and was given three minutes.',
      ],
      [
        '*Premier* odwiedził dziś szkołę w naszym mieście.',
        'Премьер-министр сегодня посетил школу в нашем городе.',
        'The prime minister visited a school in our town today.',
      ],
    ],
    [
      ['kancelaria *premiera*', 'канцелярия премьера', 'the Prime Minister’s office'],
      ['były *premier*', 'бывший премьер', 'a former prime minister'],
    ],
    [
      'Premier – это человек, а «премьера» спектакля – premiera, женского рода.',
      'A premiere of a play is premiera, feminine; premier is the prime minister.',
    ]
  ),
};
