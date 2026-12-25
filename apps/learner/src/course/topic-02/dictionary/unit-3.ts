import type { Entry } from '../../dictionary.ts';

/** Pages for the words of unit 3: noise in the house, and how to ask politely for less of it. */
export const entries: Record<string, Entry> = {
  'czy mógłby pan': {
    plain: {
      pl: 'Tak mówisz, kiedy grzecznie prosisz o coś mężczyznę, z którym nie jesteś na „ty”.',
      ru: 'Скажи так, и тебе откроют окно, убавят звук и даже уступят нижнюю полку. Женщине говорят mogłaby pani, нескольким людям – mogliby państwo.',
      en: 'These words open windows, turn down radios and get suitcases onto racks. To a woman you say mogłaby pani, to several people mogliby państwo.',
    },
    uses: [
      {
        pl: '*Czy mógłby pan* zrobić nam zdjęcie?',
        ru: 'Вы не могли бы нас сфотографировать?',
        en: 'Could you take a photo of us, please?',
      },
      {
        pl: '*Czy mogłaby pani* to zapisać?',
        ru: 'Не могли бы вы это записать?',
        en: 'Could you write that down, please?',
      },
      {
        pl: '*Czy mogliby państwo* chwilę zaczekać?',
        ru: 'Не могли бы вы немного подождать?',
        en: 'Could you all wait a moment, please?',
      },
      {
        pl: '*Mógłby mi pan* podać sól?',
        ru: 'Вы не передадите мне соль?',
        en: 'Could you pass me the salt?',
      },
      {
        pl: '*Czy pan mógłby* tu nie palić?',
        ru: 'Вы не могли бы тут не курить?',
        en: 'Would you mind not smoking here?',
      },
      {
        pl: '*Mógłbyś* wreszcie przestać?',
        ru: 'Ты не мог бы наконец прекратить?',
        en: 'Could you please just stop?',
      },
    ],
    examples: [
      {
        pl: '*Czy mógłby mnie pan* obudzić przed Poznaniem? Ostatnim razem obudziłem się w Berlinie.',
        ru: 'Вы не могли бы разбудить меня перед Познанью? В прошлый раз я проснулся в Берлине.',
        en: 'Could you wake me up before Poznań, please? Last time I woke up in Berlin.',
      },
      {
        pl: '„*Czy mógłby pan* zamknąć oczy?” – prosi Dzejson, zanim pokaże klientowi lustro.',
        ru: '«Не могли бы вы закрыть глаза?» – просит Джейсон, прежде чем показать клиенту зеркало.',
        en: '“Could you close your eyes, please?” asks Dzejson before he shows the client the mirror.',
      },
      {
        pl: '*Czy mogliby państwo* przesłać mi umowę wcześniej, żebym zdążyła ją przeczytać?',
        ru: 'Не могли бы вы прислать мне договор заранее, чтобы я успела его прочитать?',
        en: 'Could you send me the contract in advance, so that I have time to read it?',
      },
    ],
    together: [
      {
        pl: '*czy mógłby pan* powtórzyć?',
        ru: 'не могли бы вы повторить?',
        en: 'could you say that again, please?',
      },
      {
        pl: '*czy mógłby pan* zadzwonić później?',
        ru: 'не могли бы вы перезвонить позже?',
        en: 'could you ring back later?',
      },
      {
        pl: '*czy mógłby pan* to przeliterować?',
        ru: 'не могли бы вы продиктовать это по буквам?',
        en: 'could you spell that, please?',
      },
    ],
    careful: {
      ru: 'Слово pan не выбрасывай: czy mógłby powtórzyć? – это «не мог бы он повторить?» И не говори moglibyście одному человеку: это «вы» для нескольких друзей сразу.',
      en: 'It’s polite enough without proszę at the end: the pan does the work. With friends, drop him: mógłbyś to a man, mogłabyś to a woman.',
    },
  },

  ściszyć: {
    plain: {
      pl: 'Zrobić tak, żeby muzyka albo telewizor nie grały tak głośno.',
      ru: 'Из-за этого глагола в семьях прячут пульт. Убавить можно радио, музыку и телевизор, и лучше до того, как постучат в стену.',
      en: 'The verb that makes families hide the remote. You do it to a radio, a TV or a phone, ideally before somebody bangs on the wall.',
    },
    uses: [
      {
        pl: '*Ścisz* to, błagam!',
        ru: 'Сделай потише, умоляю!',
        en: 'Turn that down, I’m begging you!',
      },
      {
        pl: 'Nie *ściszaj*, zaraz będzie gol!',
        ru: 'Не убавляй, сейчас будет гол!',
        en: 'Don’t turn it down, they’re about to score!',
      },
      {
        pl: '*Ściszysz* trochę czy mam wyjść?',
        ru: 'Сделаешь потише или мне уйти?',
        en: 'Will you turn it down a bit, or shall I leave?',
      },
      {
        pl: '*Ściszyła* głos: „Tylko nikomu nie mów”.',
        ru: 'Она понизила голос: «Только никому не говори».',
        en: 'She lowered her voice: “Just don’t tell anyone.”',
      },
      {
        pl: 'Żona *ścisza*, ja pogłaśniam. Cały wieczór.',
        ru: 'Жена убавляет, я прибавляю. И так весь вечер.',
        en: 'My wife turns it down, I turn it up. All evening.',
      },
      {
        pl: 'Trzy razy ściszałam, czwarty raz nie *ściszę*!',
        ru: 'Три раза убавляла, в четвёртый не стану!',
        en: 'I’ve turned it down three times. I’m not doing it a fourth!',
      },
    ],
    examples: [
      {
        pl: '*Ściszcie* muzykę, sąsiedzi mają małe dziecko.',
        ru: 'Сделайте музыку потише, у соседей маленький ребёнок.',
        en: 'Turn the music down, the neighbours have got a baby.',
      },
      {
        pl: 'Teodor zawsze *ścisza* radio, kiedy szuka numeru domu. Mówi, że wtedy lepiej widzi.',
        ru: 'Теодор всегда убавляет радио, когда ищет номер дома. Говорит, так лучше видно.',
        en: 'Teodor always turns the radio down when he’s looking for a house number. He says he can see better that way.',
      },
      {
        pl: 'W czasie reklam *ściszam* telewizor, bo są dwa razy głośniejsze od filmu.',
        ru: 'Во время рекламы я убавляю звук: она вдвое громче самого фильма.',
        en: 'I turn the TV down during the adverts, because they’re twice as loud as the film.',
      },
    ],
    together: [
      { pl: '*ściszyć* do minimum', ru: 'убавить до минимума', en: 'to turn it right down' },
      {
        pl: '*ściszyć* dzwonek',
        ru: 'убавить громкость звонка',
        en: 'to turn your ringtone down',
      },
    ],
    careful: {
      ru: 'Не путай тройняшек: ściszyć – убавить звук, wyciszyć telefon – отключить звук совсем, uciszyć dzieci – угомонить детей.',
      en: 'Meet the triplets: ściszyć is to turn down, wyciszyć telefon is to put your phone on silent, uciszyć dzieci is to get the kids to be quiet.',
    },
  },

  ciszej: {
    plain: {
      pl: 'Nie tak głośno jak teraz.',
      ru: 'Одно ciszej! через плечо – и ссора готова. Добавь trochę, «чуть-чуть», и это уже просьба: trochę ciszej, proszę.',
      en: 'Thrown over your shoulder, ciszej! can start a row. Add trochę, “a bit”, and it turns into a request: trochę ciszej, proszę.',
    },
    uses: [
      {
        pl: '*Ciszej*, bo obudzisz dziadka!',
        ru: 'Тише, дедушку разбудишь!',
        en: 'Quiet, you’ll wake Grandad!',
      },
      {
        pl: 'Mów *ciszej*, on tu idzie.',
        ru: 'Говори тише, он идёт сюда.',
        en: 'Keep your voice down, he’s coming.',
      },
      {
        pl: 'Nowa lodówka szumi *ciszej* niż stara.',
        ru: 'Новый холодильник гудит тише старого.',
        en: 'The new fridge hums more quietly than the old one.',
      },
      {
        pl: 'Zrobiło się jakoś *ciszej*.',
        ru: 'Стало как-то тише.',
        en: 'It’s got quieter somehow.',
      },
      {
        pl: 'Dzieci bawią się coraz *ciszej*. Idę sprawdzić!',
        ru: 'Дети играют всё тише и тише. Пойду проверю!',
        en: 'The kids are playing more and more quietly. I’d better go and check!',
      },
      {
        pl: '– Możesz *ciszej*? – Ciszej już się nie da.',
        ru: '– Можешь потише? – Тише уже некуда.',
        en: '“Can you keep it down?” “This is as quiet as it gets.”',
      },
    ],
    examples: [
      {
        pl: 'Od kiedy wymienili nam okna, w mieszkaniu jest dużo *ciszej*.',
        ru: 'С тех пор как нам поменяли окна, в квартире намного тише.',
        en: 'It’s been much quieter in the flat since they replaced our windows.',
      },
      {
        pl: 'Bociana umie śpiewać *ciszej*, ale nikt tego jeszcze nie słyszał.',
        ru: 'Бочана умеет петь тише, но этого ещё никто не слышал.',
        en: 'Bociana can sing more quietly, but nobody’s ever heard her do it.',
      },
      {
        pl: 'Im *ciszej* mówiła szefowa, tym uważniej wszyscy słuchali.',
        ru: 'Чем тише говорила начальница, тем внимательнее все слушали.',
        en: 'The more quietly the boss spoke, the harder everyone listened.',
      },
    ],
    together: [
      { pl: 'jeszcze *ciszej*', ru: 'ещё тише', en: 'even more quietly' },
      { pl: '*ciszej* tam!', ru: 'эй, потише там!', en: 'keep it down over there!' },
      {
        pl: '*cicho* jak makiem zasiał',
        ru: 'ни звука, буквально «будто мак посеяли»',
        en: 'not a sound, “as if someone had sown poppies”',
      },
    ],
    careful: {
      ru: 'Ciszej – только про звук. «Тише едешь – дальше будешь» – про скорость, и таксисту-лихачу говорят иначе: proszę jechać wolniej.',
      en: 'Cicho! switches people off, ciszej! only turns them down. And if it’s a place or a thing, it’s cichszy: cichszy hotel, “a quieter hotel”.',
    },
  },

  słychać: {
    plain: {
      pl: 'Można to usłyszeć, nawet jeśli nikt nie chce.',
      ru: 'Слово без виноватых: не «ты топаешь», а «слышны шаги». Поэтому вежливая жалоба начинается с u mnie słychać. А co słychać? – просто «как дела?».',
      en: 'A word that blames nobody: not “you’re stomping about” but “I can hear footsteps”. So a polite complaint starts with u mnie słychać. And co słychać? is just “how are things?”.',
    },
    uses: [
      {
        pl: 'Dobrze mnie *słychać*?',
        ru: 'Меня хорошо слышно?',
        en: 'Can you hear me all right?',
      },
      {
        pl: 'Nie *słychać* cię, włącz mikrofon!',
        ru: 'Тебя не слышно, включи микрофон!',
        en: 'We can’t hear you, turn your mic on!',
      },
      {
        pl: '*Słychać* muzykę, ale nie słychać słów.',
        ru: 'Музыку слышно, а слов не слышно.',
        en: 'You can hear the music but not the words.',
      },
      {
        pl: 'Z daleka było *słychać* burzę.',
        ru: 'Издалека была слышна гроза.',
        en: 'You could hear a storm in the distance.',
      },
      {
        pl: '*Słychać*, że się uśmiechasz.',
        ru: 'Слышно, что ты улыбаешься.',
        en: 'I can hear you’re smiling.',
      },
      {
        pl: 'Co *słychać* u rodziców?',
        ru: 'Как дела у родителей?',
        en: 'How are your parents?',
      },
    ],
    examples: [
      {
        pl: 'Mieszkamy obok lotniska, ale samolotów prawie nie *słychać*.',
        ru: 'Мы живём рядом с аэропортом, но самолётов почти не слышно.',
        en: 'We live next to the airport, but you can hardly hear the planes.',
      },
      {
        pl: 'W radiu było *słychać*, jak Karolina je pączka. Powiedziała, że to wywiad.',
        ru: 'По радио было слышно, как Каролина ест пончик. Она сказала, что это интервью.',
        en: 'On the radio you could hear Karolina eating a doughnut. She said it was an interview.',
      },
      {
        pl: 'Po jej głosie *słychać* było, że dawno z nikim nie rozmawiała.',
        ru: 'По её голосу было слышно, что она давно ни с кем не разговаривала.',
        en: 'You could hear from her voice that she hadn’t talked to anyone for a long time.',
      },
    ],
    together: [
      { pl: 'ledwo *słychać*', ru: 'еле слышно', en: 'you can barely hear it' },
      { pl: 'co nowego *słychać*?', ru: 'что новенького?', en: 'what’s new?' },
      {
        pl: 'widać, *słychać* i czuć',
        ru: 'видно, слышно и чувствуется: сомнений нет',
        en: 'you can see it, hear it and smell it: there’s no doubt',
      },
    ],
    careful: {
      ru: 'По-русски «слышна музыка», а по-польски – słychać muzykę, как «слышу музыку». С nie окончание уже другое: nie słychać muzyki.',
      en: 'One letter apart: słuchać is to listen, słychać is “you can hear”. It never changes, so yesterday and tomorrow need a helper: było słychać, będzie słychać.',
    },
  },

  'przepraszam, że': {
    plain: {
      pl: 'Mówisz, że ci przykro, i od razu wyjaśniasz dlaczego.',
      ru: 'Извинение сразу с чистосердечным признанием. Кто виноват, видно по глаголу: że dzwonię – «что звоню», że pies pogryzł ci buty – «что собака погрызла твои ботинки».',
      en: 'An apology and a confession in one. The verb shows who’s to blame: że dzwonię, “that I’m calling”, że pies pogryzł ci buty, “that the dog’s chewed your shoes”.',
    },
    uses: [
      {
        pl: '*Przepraszam, że* panią obudziłem.',
        ru: 'Извините, что я вас разбудил.',
        en: 'I’m sorry I woke you up.',
      },
      {
        pl: '*Przepraszam, że* musiałaś czekać.',
        ru: 'Извини, что тебе пришлось ждать.',
        en: 'Sorry you had to wait.',
      },
      {
        pl: '*Przepraszam, że* zapomniałem o twoich urodzinach.',
        ru: 'Прости, что забыл про твой день рождения.',
        en: 'I’m sorry I forgot your birthday.',
      },
      {
        pl: '*Przepraszam, że* pytam, ale ile masz lat?',
        ru: 'Извини за вопрос, но сколько тебе лет?',
        en: 'Sorry to ask, but how old are you?',
      },
      {
        pl: '*Przepraszamy, że* tak bez zapowiedzi!',
        ru: 'Простите, что мы без предупреждения!',
        en: 'Sorry to turn up unannounced!',
      },
      {
        pl: 'Nawet nie *przeprosił, że* się spóźnił.',
        ru: 'Он даже не извинился за опоздание.',
        en: 'He didn’t even apologise for being late.',
      },
    ],
    examples: [
      {
        pl: '*Przepraszam, że* odpisuję dopiero teraz, w górach nie było zasięgu.',
        ru: 'Извини, что отвечаю только сейчас, в горах не было связи.',
        en: 'Sorry I’m only replying now, there was no signal in the mountains.',
      },
      {
        pl: '„*Przepraszam, że* przerywam” – powiedziała Szarlotka i przerywała jeszcze przez godzinę.',
        ru: '«Извините, что перебиваю», – сказала Шарлотка и перебивала ещё час.',
        en: '“Sorry to interrupt,” said Szarlotka, and went on interrupting for another hour.',
      },
      {
        pl: '*Przepraszam, że* się wtrącam, ale ten pociąg nie jedzie do Gdańska.',
        ru: 'Извините, что вмешиваюсь, но этот поезд идёт не в Гданьск.',
        en: 'Sorry to butt in, but this train isn’t going to Gdańsk.',
      },
    ],
    together: [
      {
        pl: '*przepraszam, że* zawracam ci głowę',
        ru: 'извини, что морочу тебе голову',
        en: 'sorry to be a nuisance',
      },
      {
        pl: '*przepraszam, że* zajmuję pani czas',
        ru: 'извините, что отнимаю у вас время',
        en: 'sorry to take up your time',
      },
      {
        pl: '*przepraszam, że* żyję!',
        ru: 'ну извините, что дышу!',
        en: 'well, pardon me for breathing!',
      },
    ],
    careful: {
      ru: 'По-русски «извини меня», по-польски наоборот: przepraszam cię. А przeproś mnie! – уже требование: «извинись!» И никакого «перед»: przeprosiłam sąsiada.',
      en: 'There’s no “to” in it: in Polish you “apologise somebody”, przeprosiłam sąsiada. And before a noun it’s za: przepraszam za spóźnienie, “sorry I’m late”.',
    },
  },

  'cisza nocna': {
    plain: {
      pl: 'Czas, kiedy nie wolno hałasować: od dziesiątej wieczorem do szóstej rano.',
      ru: 'В десять вечера польский дом официально ложится спать. Часы записаны не в законе, а в правилах дома, но полиция по звонку всё равно приедет.',
      en: 'At ten at night a Polish block of flats officially goes to bed until six. The hours come from the house rules, not the law, but ring the police and they’ll still come.',
    },
    uses: [
      {
        pl: 'Ciszej, jest już *cisza nocna*!',
        ru: 'Потише, после десяти шуметь нельзя!',
        en: 'Keep it down, quiet hours have started!',
      },
      {
        pl: 'W sylwestra nie ma *ciszy nocnej*.',
        ru: 'В новогоднюю ночь шуметь можно.',
        en: 'There are no quiet hours on New Year’s Eve.',
      },
      {
        pl: 'Zdążymy przed *ciszą nocną*?',
        ru: 'Успеем до десяти, пока можно шуметь?',
        en: 'Will we be done before quiet hours start?',
      },
      {
        pl: 'Ktoś znowu zakłóca *ciszę nocną*.',
        ru: 'Опять кто-то шумит среди ночи.',
        en: 'Someone’s making a noise during quiet hours again.',
      },
      {
        pl: 'Nasz pies nie słyszał o *ciszy nocnej*.',
        ru: 'Наш пёс про ночную тишину не слышал.',
        en: 'Our dog hasn’t heard about quiet hours.',
      },
      {
        pl: 'Kto odkurza w czasie *ciszy nocnej*?!',
        ru: 'Кто пылесосит посреди ночи?!',
        en: 'Who’s hoovering during quiet hours?!',
      },
    ],
    examples: [
      {
        pl: 'Za zakłócanie *ciszy nocnej* można dostać mandat, nawet jeśli gra się bardzo ładnie.',
        ru: 'За нарушение ночной тишины можно получить штраф, даже если играешь очень красиво.',
        en: 'You can be fined for making a noise during quiet hours, even if you play beautifully.',
      },
      {
        pl: 'Pan Rudek uwielbia *ciszę nocną*. Czeka, aż wprowadzą też dzienną.',
        ru: 'Рудек обожает ночную тишину. Ждёт, когда введут и дневную.',
        en: 'Rudek adores quiet hours at night. He’s waiting for someone to introduce them in the daytime too.',
      },
      {
        pl: 'Na koloniach *cisza nocna* zaczynała się o dziesiątej, a prawdziwe życie – pół godziny później.',
        ru: 'В лагере отбой был в десять, а настоящая жизнь начиналась через полчаса.',
        en: 'At summer camp, lights out was at ten. Real life began half an hour later.',
      },
    ],
    together: [
      {
        pl: '*cisza nocna* obowiązuje do szóstej',
        ru: 'до шести утра шуметь нельзя: так пишут в правилах',
        en: 'quiet hours last until 6 a.m., as the rules put it',
      },
      {
        pl: 'przestrzegać *ciszy nocnej*',
        ru: 'соблюдать тишину по ночам',
        en: 'to observe quiet hours',
      },
    ],
    careful: {
      ru: 'Переставь слова – и правило станет стихами. Cisza nocna висит на доске объявлений, а nocna cisza – это луна, сверчок и ни души.',
      en: 'Swap the words and a rule turns into poetry. Cisza nocna is pinned up on the notice board. Nocna cisza is the moon, a cricket and not a soul about.',
    },
  },

  hałas: {
    plain: {
      pl: 'Głośne dźwięki, których nikt nie chce słuchać.',
      ru: 'Всё, от чего хочется закрыть окно: мотоцикл, стройка, чужой праздник. За свой hałas извиняются, на чужой жалуются.',
      en: 'Whatever makes you shut the window: motorbikes, building work, other people’s parties. You apologise for your own and complain about everybody else’s.',
    },
    uses: [
      { pl: 'Co to za *hałas*?', ru: 'Что это за шум?', en: 'What’s that noise?' },
      {
        pl: 'Rób, co chcesz, ale bez *hałasu*.',
        ru: 'Делай что хочешь, но без шума.',
        en: 'Do what you like, but no noise.',
      },
      {
        pl: 'W tym *hałasie* nie da się myśleć.',
        ru: 'В таком шуме невозможно думать.',
        en: 'You can’t hear yourself think in here.',
      },
      {
        pl: 'Z *hałasem* odsunął krzesło i wyszedł.',
        ru: 'Он с шумом отодвинул стул и вышел.',
        en: 'He scraped his chair back and walked out.',
      },
      {
        pl: 'Słyszę *hałasy* na strychu. Idź pierwszy!',
        ru: 'На чердаке какой-то шум. Иди первым!',
        en: 'I can hear noises in the attic. You go first!',
      },
      {
        pl: 'Tyle *hałasu* o jedną plamę?',
        ru: 'Столько шума из-за одного пятна?',
        en: 'All this fuss over one little stain?',
      },
    ],
    examples: [
      {
        pl: 'Biuro jest ładne, ale z ulicy dochodzi straszny *hałas*.',
        ru: 'Офис красивый, но с улицы доносится ужасный шум.',
        en: 'The office is nice, but there’s a terrible noise from the street.',
      },
      {
        pl: 'Profesor narobił tyle *hałasu*, szukając zatyczek do uszu, że obudził całą ulicę.',
        ru: 'Профессор так шумел, пока искал беруши, что разбудил всю улицу.',
        en: 'The professor made so much noise looking for his earplugs that he woke the whole street.',
      },
      {
        pl: 'Mieszkańcy skarżą się na *hałas* z klubu, a właściciel twierdzi, że to jazz.',
        ru: 'Жители жалуются на шум из клуба, а владелец уверяет, что это джаз.',
        en: 'Residents are complaining about the noise from the club, but the owner insists it’s jazz.',
      },
    ],
    together: [
      {
        pl: 'robić *hałas*',
        ru: 'шуметь, одним словом – hałasować',
        en: 'to make a noise, or in one word: hałasować',
      },
      {
        pl: '*hałas* nie do zniesienia',
        ru: 'невыносимый шум',
        en: 'an unbearable noise',
      },
      { pl: 'wiele *hałasu* o nic', ru: 'много шума из ничего', en: 'much ado about nothing' },
    ],
    careful: {
      ru: 'Шум моря, дождя и листвы – это szum. Проверить просто: под szum засыпают, от hałasu просыпаются.',
      en: 'The sound of the sea or the rain is szum. An easy test: szum sends you to sleep, hałas wakes you up.',
    },
  },

  'wstydzić się': {
    plain: {
      pl: 'Czuć się głupio i chcieć schować się pod stół.',
      ru: 'Щёки горят, хочется под стол. Годится и для «стесняюсь спросить», и для «стыдно вспомнить вчерашнее». А просто «мне стыдно» – wstyd mi.',
      en: 'Red cheeks and a sudden wish to be under the table. It covers both “too shy to ask” and “ashamed of last night”. And wstydź się! is “shame on you!”.',
    },
    uses: [
      {
        pl: '*Wstydzę się* mówić po polsku.',
        ru: 'Я стесняюсь говорить по-польски.',
        en: 'I’m too shy to speak Polish.',
      },
      {
        pl: 'Nie *wstydź się* swojego akcentu!',
        ru: 'Не стесняйся своего акцента!',
        en: 'Don’t be embarrassed about your accent!',
      },
      {
        pl: 'Czego *się wstydzisz*? Wszyscy fałszują.',
        ru: 'Чего ты стесняешься? Все фальшивят.',
        en: 'What are you embarrassed about? Everyone’s out of tune.',
      },
      {
        pl: '*Wstydziła się* zapytać o cenę.',
        ru: 'Она постеснялась спросить цену.',
        en: 'She was too embarrassed to ask the price.',
      },
      {
        pl: 'Syn *wstydzi się* moich skarpetek.',
        ru: 'Сыну стыдно за мои носки.',
        en: 'My son’s embarrassed by my socks.',
      },
      {
        pl: '*Wstydziłby się* pan!',
        ru: 'Постыдились бы!',
        en: 'You should be ashamed of yourself!',
      },
    ],
    examples: [
      {
        pl: 'Jeśli czegoś nie rozumiesz, nie *wstydź się* zapytać.',
        ru: 'Если что-то непонятно, не стесняйся спросить.',
        en: 'If there’s something you don’t understand, don’t be shy, just ask.',
      },
      {
        pl: 'Dzejson *wstydzi się* płakać na filmach, więc mówi, że kroi cebulę. W kinie.',
        ru: 'Джейсон стесняется плакать на фильмах и уверяет, что режет лук. В кинотеатре.',
        en: 'Dzejson’s embarrassed about crying at films, so he says he’s chopping onions. At the cinema.',
      },
      {
        pl: 'Dopiero po latach przestał *się wstydzić* tego, że pochodzi z małej wsi.',
        ru: 'Лишь спустя годы он перестал стыдиться того, что родом из маленькой деревни.',
        en: 'It took him years to stop being ashamed of coming from a small village.',
      },
    ],
    together: [
      {
        pl: 'nie ma się czego *wstydzić*',
        ru: 'стыдиться тут нечего',
        en: 'it’s nothing to be ashamed of',
      },
      {
        pl: '*wstydzić się* za kogoś',
        ru: 'краснеть за кого-то',
        en: 'to be embarrassed for someone',
      },
    ],
    careful: {
      ru: 'За столом взрослому гостю говорят nie krępuj się, bierz jeszcze! А nie wstydź się, weź ciasteczko – это малышу, который прячется за маму.',
      en: 'At the table, “don’t be shy, have some more” is nie krępuj się. Say nie wstydź się, and you’re talking to a toddler hiding behind his mum.',
    },
  },

  wiertarka: {
    plain: {
      pl: 'Robi dziury w ścianie i hałas w całym domu.',
      ru: 'Держит её один, а слышит весь дом. Просыпается в субботу в восемь и замолкает ровно тогда, когда идёшь жаловаться.',
      en: 'One person holds it, the whole building hears it. It wakes up at eight on a Saturday and goes quiet the moment you’re at the door to complain.',
    },
    uses: [
      {
        pl: 'To nie *wiertarka*, to mój żołądek.',
        ru: 'Это не дрель, это у меня в животе урчит.',
        en: 'That’s not a drill, it’s my stomach.',
      },
      {
        pl: 'Pożyczę ci *wiertarkę*, ale nie w niedzielę.',
        ru: 'Одолжу тебе дрель, но не в воскресенье.',
        en: 'I’ll lend you my drill, but not on a Sunday.',
      },
      {
        pl: 'Bez *wiertarki* tego nie powiesimy.',
        ru: 'Без дрели мы это не повесим.',
        en: 'We won’t get this up without a drill.',
      },
      {
        pl: 'Kto normalny przychodzi na randkę z *wiertarką*?',
        ru: 'Кто в здравом уме приходит на свидание с дрелью?',
        en: 'Who in their right mind brings a drill on a date?',
      },
      {
        pl: 'Dwie *wiertarki*, dwóch sąsiadów, jedna ściana.',
        ru: 'Две дрели, два соседа, одна стена.',
        en: 'Two drills, two neighbours, one wall.',
      },
      {
        pl: 'Po co ci pięć *wiertarek*?',
        ru: 'Зачем тебе пять дрелей?',
        en: 'What do you need five drills for?',
      },
    ],
    examples: [
      {
        pl: 'Ta *wiertarka* jest za słaba na beton.',
        ru: 'Для бетона эта дрель слабовата.',
        en: 'This drill isn’t powerful enough for concrete.',
      },
      {
        pl: 'Pan Rudek pożyczył od sąsiada *wiertarkę*. Nie zamierza wiercić. Oddać też nie.',
        ru: 'Рудек одолжил у соседа дрель. Сверлить он не собирается. Возвращать тоже.',
        en: 'Rudek has borrowed the neighbour’s drill. He has no plans to use it. Or to give it back.',
      },
      {
        pl: 'Zanim weźmiesz do ręki *wiertarkę*, sprawdź, czy w ścianie nie ma kabli.',
        ru: 'Прежде чем браться за дрель, проверь, нет ли в стене проводов.',
        en: 'Before you pick up a drill, check there are no cables in the wall.',
      },
    ],
    together: [
      { pl: '*wiertarka* udarowa', ru: 'ударная дрель', en: 'a hammer drill' },
      { pl: '*wiertarka* akumulatorowa', ru: 'аккумуляторная дрель', en: 'a cordless drill' },
    ],
    careful: {
      ru: 'Dryl в польском есть, но это муштра: wojskowy dryl. А сверло для дрели – wiertło: poproszę wiertło do betonu.',
      en: 'Dryl does exist, but it’s what sergeants do: wojskowy dryl. The bit you put in your drill is a wiertło: poproszę wiertło do betonu, “a masonry bit, please”.',
    },
  },

  słuchawki: {
    plain: {
      pl: 'Zakładasz je i muzykę słyszysz tylko ty.',
      ru: 'Надеваешь, и сосед за стеной снова тебя любит. А в трамвае это табличка «не беспокоить», понятная на любом языке.',
      en: 'Put them on, and the man next door likes you again. On a tram they’re a “do not disturb” sign that works in any language.',
    },
    uses: [
      {
        pl: 'Zdejmij *słuchawki*, mówię do ciebie!',
        ru: 'Сними наушники, я с тобой говорю!',
        en: 'Take your headphones off, I’m talking to you!',
      },
      {
        pl: 'Bez *słuchawek* nie wychodzę z domu.',
        ru: 'Без наушников я из дома не выхожу.',
        en: 'I never leave home without my headphones.',
      },
      {
        pl: 'Nie słyszy cię, jest w *słuchawkach*.',
        ru: 'Он тебя не слышит, он в наушниках.',
        en: 'He can’t hear you, he’s got his headphones on.',
      },
      {
        pl: 'Zasnęłam ze *słuchawkami* na uszach.',
        ru: 'Я уснула в наушниках.',
        en: 'I fell asleep with my headphones on.',
      },
      {
        pl: 'Dzięki *słuchawkom* przeżyłam ten lot.',
        ru: 'Благодаря наушникам я пережила этот перелёт.',
        en: 'My headphones got me through that flight.',
      },
      {
        pl: 'Dwie pary *słuchawek*, jeden film.',
        ru: 'Две пары наушников, один фильм.',
        en: 'Two pairs of headphones, one film.',
      },
    ],
    examples: [
      {
        pl: 'Zapomniałem *słuchawek* i całą drogę słuchałem cudzych rozmów.',
        ru: 'Я забыл наушники и всю дорогу слушал чужие разговоры.',
        en: 'I forgot my headphones and had to listen to other people’s conversations the whole way.',
      },
      {
        pl: 'Profesor założył *słuchawki*, ale nie włączył muzyki. Mówi, że koncert był piękny.',
        ru: 'Профессор надел наушники, но музыку не включил. Говорит, концерт был прекрасный.',
        en: 'The professor put his headphones on but never started the music. He says it was a beautiful concert.',
      },
      {
        pl: 'Kupiłam *słuchawki*, które tłumią hałas, i odkryłam, że najgłośniejsze są moje myśli.',
        ru: 'Я купила наушники с шумоподавлением и обнаружила, что громче всего мои собственные мысли.',
        en: 'I bought noise-cancelling headphones and discovered that my own thoughts are the loudest thing around.',
      },
    ],
    together: [
      {
        pl: '*słuchawki* bezprzewodowe',
        ru: 'беспроводные наушники',
        en: 'wireless headphones',
      },
      { pl: '*słuchawki* z mikrofonem', ru: 'гарнитура', en: 'a headset' },
      {
        pl: 'siedzieć w *słuchawkach*',
        ru: 'сидеть в наушниках',
        en: 'to sit there with your headphones on',
      },
    ],
    careful: {
      ru: 'Одна słuchawka – это ещё и телефонная трубка, и лейка душа. Odłożyć słuchawkę – «положить трубку», а не вынуть наушник.',
      en: 'A single słuchawka can be an earbud, a shower head or a telephone receiver. Odłożyć słuchawkę is simply “to hang up”.',
    },
  },

  kapcie: {
    plain: {
      pl: 'Miękkie buty, które nosisz tylko w domu.',
      ru: 'Первое, что дают гостю у польской бабушки, ещё до супа. Размер один на всех, и это размер дедушки. А «поймать тапок», złapać kapcia, – это пробить колесо.',
      en: 'The first thing you get at a Polish grandma’s, even before the soup. One size fits all, and it’s Grandad’s. On the road, “catching a slipper”, złapać kapcia, means a flat tyre.',
    },
    uses: [
      {
        pl: 'Załóż *kapcie*, podłoga jest zimna.',
        ru: 'Надень тапки, пол холодный.',
        en: 'Put your slippers on, the floor’s cold.',
      },
      {
        pl: 'W domu chodzę bez *kapci*.',
        ru: 'Дома я хожу без тапок.',
        en: 'I don’t wear slippers at home.',
      },
      {
        pl: 'Wyszła po chleb w *kapciach*.',
        ru: 'Она вышла за хлебом в тапках.',
        en: 'She went out for bread in her slippers.',
      },
      {
        pl: 'Pies uciekł z moimi *kapciami*.',
        ru: 'Пёс убежал с моими тапками.',
        en: 'The dog’s run off with my slippers.',
      },
      {
        pl: 'Dwa lewe *kapcie* i ani jednego prawego!',
        ru: 'Два левых тапка и ни одного правого!',
        en: 'Two left slippers and not a single right one!',
      },
      {
        pl: 'Mamy dziesięć par *kapci* dla gości.',
        ru: 'У нас десять пар тапок для гостей.',
        en: 'We’ve got ten pairs of slippers for guests.',
      },
    ],
    examples: [
      {
        pl: 'Proszę nie zdejmować butów, i tak nie mam *kapci* w pana rozmiarze.',
        ru: 'Не разувайтесь, всё равно у меня нет тапок вашего размера.',
        en: 'Please keep your shoes on. I haven’t got slippers in your size anyway.',
      },
      {
        pl: 'Szarlotka przynosi gościom *kapcie*. Pogryzione tylko trochę.',
        ru: 'Шарлотка приносит гостям тапки. Погрызенные совсем чуть-чуть.',
        en: 'Szarlotka brings her guests slippers. They’re only slightly chewed.',
      },
      {
        pl: 'Odkąd pracuję z domu, na ważne spotkania zakładam koszulę, krawat i *kapcie*.',
        ru: 'С тех пор как я работаю из дома, на важные встречи я надеваю рубашку, галстук и тапки.',
        en: 'Since I started working from home, I’ve been wearing a shirt, a tie and slippers to important meetings.',
      },
    ],
    together: [
      { pl: 'w piżamie i *kapciach*', ru: 'в пижаме и тапках', en: 'in pyjamas and slippers' },
      {
        pl: 'ciepłe *kapcie*',
        ru: 'тёплые тапки, а ещё тихая домашняя жизнь',
        en: 'warm slippers, and the quiet life they stand for',
      },
    ],
    careful: {
      ru: 'Kapcie из дома не выходят. Для бассейна нужны klapki, а наши вьетнамки по-польски – «японки», japonki.',
      en: 'Kapcie stay indoors. For the pool you need klapki, and flip-flops are japonki, literally “Japanese women”.',
    },
  },

  puszczać: {
    plain: {
      pl: 'O muzyce i filmie: włączać. O czyjejś ręce: już nie trzymać.',
      ru: 'Вообще-то это «отпускать»: руку, шарик, собаку с поводка. Вот и песню отпускают на волю, пусть себе играет: puść coś! А лампа и чайник не играют, им хватит włącz.',
      en: 'Deep down it’s “to let go”: of a hand, a balloon, a dog in the park. You let a song go too, and off it plays: puść coś! Lamps and kettles don’t play, so they take włącz.',
    },
    uses: [
      {
        pl: '*Puść* coś do tańca!',
        ru: 'Поставь что-нибудь танцевальное!',
        en: 'Put on something we can dance to!',
      },
      {
        pl: 'Zaraz *puszczę* ci coś pięknego.',
        ru: 'Сейчас поставлю тебе кое-что прекрасное.',
        en: 'I’m going to play you something beautiful.',
      },
      {
        pl: 'W tym barze *puszczają* dobrą muzykę.',
        ru: 'В этом баре ставят хорошую музыку.',
        en: 'They play good music in this bar.',
      },
      {
        pl: 'Zawsze puszczał disco, a dziś *puścił* Chopina.',
        ru: 'Он всегда ставил диско, а сегодня поставил Шопена.',
        en: 'He always used to play disco, but today he put on Chopin.',
      },
      {
        pl: 'Nie *puszczaj* mojej ręki!',
        ru: 'Не отпускай мою руку!',
        en: 'Don’t let go of my hand!',
      },
      {
        pl: 'Mama nie *puściła* mnie na koncert.',
        ru: 'Мама не пустила меня на концерт.',
        en: 'Mum wouldn’t let me go to the concert.',
      },
    ],
    examples: [
      {
        pl: 'Na lekcji nauczycielka *puściła* nam stary polski film bez napisów.',
        ru: 'На уроке учительница поставила нам старый польский фильм без субтитров.',
        en: 'In class our teacher put on an old Polish film with no subtitles.',
      },
      {
        pl: 'Bociana *puszcza* gościom swoje nagrania. Najpierw zamyka drzwi na klucz.',
        ru: 'Бочана ставит гостям свои записи. Сначала она запирает дверь на ключ.',
        en: 'Bociana plays her guests her recordings. She locks the door first.',
      },
      {
        pl: 'Po trzech godzinach w korku wszystkim *puściły* nerwy.',
        ru: 'После трёх часов в пробке у всех сдали нервы.',
        en: 'After three hours in a traffic jam, everyone lost their temper.',
      },
    ],
    together: [
      { pl: '*puścić* do kogoś oko', ru: 'подмигнуть кому-то', en: 'to wink at someone' },
      { pl: '*puścić* plotkę', ru: 'пустить слух', en: 'to spread a rumour' },
      {
        pl: '*puścić* kogoś przodem',
        ru: 'пропустить кого-то вперёд',
        en: 'to let someone go first',
      },
      { pl: '*puszczać* latawca', ru: 'запускать воздушного змея', en: 'to fly a kite' },
    ],
    careful: {
      ru: 'Puść mnie! кричат тому, кто держит за руку: «отпусти!» А если стоишь под дверью и просишься внутрь, нужно wpuść mnie!',
      en: 'Puść mnie! is “let go of me!”. If you’re standing outside and want to come in, you need one more letter: wpuść mnie!',
    },
  },

  kołysanka: {
    plain: {
      pl: 'Spokojna piosenka, którą śpiewasz dziecku przed snem.',
      ru: 'Самая знаменитая польская колыбельная – про двух котов, которые ничего не делают, только тебя развлекают: Aaa, kotki dwa. А внутри слова прячется kołysać, «качать».',
      en: 'The lullaby every Pole knows, Aaa, kotki dwa, is about two cats who won’t do a thing except keep you amused. Hiding inside the word is kołysać, “to rock”.',
    },
    uses: [
      {
        pl: 'Tata zna tylko jedną *kołysankę*: hymn.',
        ru: 'Папа знает только одну колыбельную: гимн.',
        en: 'Dad only knows one lullaby: the national anthem.',
      },
      {
        pl: 'Bez *kołysanki* nie zaśnie.',
        ru: 'Без колыбельной не уснёт.',
        en: 'She won’t go to sleep without a lullaby.',
      },
      {
        pl: 'Dziadek uśpił wszystkich swoją *kołysanką*.',
        ru: 'Дедушка усыпил всех своей колыбельной.',
        en: 'Grandad sent everyone to sleep with his lullaby.',
      },
      {
        pl: 'W tej *kołysance* są dwa koty.',
        ru: 'В этой колыбельной два кота.',
        en: 'There are two cats in this lullaby.',
      },
      {
        pl: 'Zaśpiewaj jeszcze dwie *kołysanki*, proszę!',
        ru: 'Спой ещё две колыбельные, ну пожалуйста!',
        en: 'Sing two more lullabies, please!',
      },
      {
        pl: 'Dziesięć *kołysanek*, a mała się śmieje!',
        ru: 'Десять колыбельных, а малышка смеётся!',
        en: 'Ten lullabies, and she’s still giggling!',
      },
    ],
    examples: [
      {
        pl: 'Babcia śpiewała nam tę samą *kołysankę* co kiedyś mamie.',
        ru: 'Бабушка пела нам ту же колыбельную, что когда-то маме.',
        en: 'Grandma sang us the same lullaby she once sang to Mum.',
      },
      {
        pl: 'Po *kołysance* Bociany dziecko wstało i zaczęło bić brawo.',
        ru: 'После колыбельной Бочаны малыш встал и зааплодировал.',
        en: 'After Bociana’s lullaby the baby stood up and started clapping.',
      },
      {
        pl: 'Szum zmywarki usypia go lepiej niż jakakolwiek *kołysanka*.',
        ru: 'Шум посудомойки усыпляет его лучше любой колыбельной.',
        en: 'The hum of the dishwasher sends him to sleep better than any lullaby.',
      },
    ],
    together: [
      {
        pl: 'śpiewać komuś *kołysankę*',
        ru: 'петь кому-то колыбельную',
        en: 'to sing someone a lullaby',
      },
      { pl: '*kołysanka* na dobranoc', ru: 'колыбельная перед сном', en: 'a bedtime lullaby' },
    ],
    careful: {
      ru: 'Под колыбельную засыпают не pod, а przy: zasnął przy kołysance. С музыкой то же самое: przy muzyce.',
      en: 'You fall asleep “to” a lullaby, but in Polish it’s przy, “by”: zasnął przy kołysance. It’s the same with music: przy muzyce.',
    },
  },

  prośba: {
    plain: {
      pl: 'Mówisz, czego potrzebujesz, i czekasz na „dobrze”.',
      ru: 'Скажи mam do ciebie prośbę, и собеседник насторожится: деньги? переезд? кот на две недели? После этого любая мелочь – уже облегчение.',
      en: 'Say mam do ciebie prośbę, “I’ve a favour to ask”, and watch your friend tense up: money? a sofa to carry? a cat for two weeks? After that, anything small is a relief.',
    },
    uses: [
      {
        pl: 'Mam do pani małą *prośbę*.',
        ru: 'У меня к вам небольшая просьба.',
        en: 'I’ve got a small favour to ask you.',
      },
      {
        pl: 'To nie *prośba*, to rozkaz!',
        ru: 'Это не просьба, а приказ!',
        en: 'That’s not a request, it’s an order!',
      },
      {
        pl: 'Zadzwonił z dziwną *prośbą*.',
        ru: 'Он позвонил со странной просьбой.',
        en: 'He rang with a strange request.',
      },
      {
        pl: 'Na *prośbę* żony zgolił wąsy.',
        ru: 'По просьбе жены он сбрил усы.',
        en: 'He shaved off his moustache at his wife’s request.',
      },
      {
        pl: 'Trzy *prośby* w jednym mailu?',
        ru: 'Три просьбы в одном письме?',
        en: 'Three requests in one email?',
      },
      {
        pl: 'Dostaję sto *próśb* dziennie.',
        ru: 'Я получаю по сто просьб в день.',
        en: 'I get a hundred requests a day.',
      },
    ],
    examples: [
      {
        pl: 'Mam *prośbę*: odbierz mnie z dworca, bo mam trzy walizki.',
        ru: 'У меня просьба: встреть меня на вокзале, а то у меня три чемодана.',
        en: 'Could you do me a favour and pick me up from the station? I’ve got three suitcases.',
      },
      {
        pl: 'Szarlotka ma jedną małą *prośbę*. Zapisała ją na czterech stronach.',
        ru: 'У Шарлотки одна маленькая просьба. На четырёх страницах.',
        en: 'Szarlotka has one small request. It’s four pages long.',
      },
      {
        pl: 'Mimo wielu *próśb* mieszkańców nikt nie naprawił latarni przed szkołą.',
        ru: 'Несмотря на многочисленные просьбы жителей, фонарь перед школой так никто и не починил.',
        en: 'Despite many requests from residents, nobody has fixed the street lamp outside the school.',
      },
    ],
    together: [
      { pl: '*prośba* o pomoc', ru: 'просьба о помощи', en: 'a request for help' },
      {
        pl: 'spełnić czyjąś *prośbę*',
        ru: 'выполнить чью-то просьбу',
        en: 'to do what someone has asked',
      },
      {
        pl: 'na własną *prośbę*',
        ru: 'по собственному желанию',
        en: 'at your own request',
      },
    ],
    careful: {
      ru: 'По-русски просьба о чём, по-польски – o co: prośba o ciszę, o pomoc, o radę. Дословно выходит «просьба о совет».',
      en: '“Ask” is two verbs. For a favour, poprosić: poproś o pomoc. For information, zapytać: zapytaj o godzinę. Prośba goes with the first, pytanie with the second.',
    },
  },

  zasnąć: {
    plain: {
      pl: 'Zamykasz oczy i po chwili już śpisz.',
      ru: 'Момент, который ещё никто не запомнил: вот думаешь о завтрашнем дне, а вот уже звонит будильник. Zasypiać – это дорога, zasnąć – прибытие.',
      en: 'The one moment nobody’s ever managed to remember: you’re thinking about tomorrow, and suddenly it’s the alarm. Zasypiać is the journey, zasnąć is the arrival.',
    },
    uses: [
      {
        pl: 'Po tej kawie nie *zasnę*.',
        ru: 'После этого кофе я не усну.',
        en: 'I’ll never get to sleep after that coffee.',
      },
      {
        pl: 'Tylko nie *zaśnij* na filmie!',
        ru: 'Только не усни на фильме!',
        en: 'Just don’t fall asleep during the film!',
      },
      {
        pl: '*Zasnęła*, zanim zgasiłem światło.',
        ru: 'Она уснула раньше, чем я погасил свет.',
        en: 'She was asleep before I’d turned off the light.',
      },
      {
        pl: 'Znowu *zasnęłam* w okularach.',
        ru: 'Я опять уснула в очках.',
        en: 'I’ve fallen asleep with my glasses on again.',
      },
      {
        pl: 'Najszybciej *zasypiam* w autobusie.',
        ru: 'Быстрее всего я засыпаю в автобусе.',
        en: 'I fall asleep fastest on the bus.',
      },
      {
        pl: 'Syn jeszcze zasypia, a tata już *zasnął*.',
        ru: 'Сын ещё засыпает, а папа уже уснул.',
        en: 'Our son’s still nodding off, but Dad’s already asleep.',
      },
    ],
    examples: [
      {
        pl: 'Wypij coś ciepłego, szybciej *zaśniesz*.',
        ru: 'Выпей чего-нибудь тёплого, быстрее уснёшь.',
        en: 'Have something warm to drink, it’ll help you get to sleep.',
      },
      {
        pl: 'Pan Rudek potrafi *zasnąć* w połowie zdania. Najchętniej cudzego.',
        ru: 'Рудек может уснуть на середине фразы. Лучше всего – чужой.',
        en: 'Rudek can fall asleep halfway through a sentence. Preferably somebody else’s.',
      },
      {
        pl: 'Nie mogła *zasnąć*, bo wciąż wracała myślami do porannej kłótni.',
        ru: 'Она не могла уснуть: мысли всё возвращались к утренней ссоре.',
        en: 'She couldn’t get to sleep, because her mind kept going back to that morning’s row.',
      },
    ],
    together: [
      { pl: '*zasnąć* za kierownicą', ru: 'уснуть за рулём', en: 'to fall asleep at the wheel' },
      {
        pl: '*zasnąć* kamiennym snem',
        ru: 'уснуть мёртвым сном',
        en: 'to fall into a deep sleep',
      },
    ],
    careful: {
      ru: 'За опоздание отвечает глагол zaspać: zaspałam – «я проспала». А zasnęłam – «я уснула», и начальник спросит, где именно.',
      en: 'Late for work? The word is zaspałam, “I overslept”. Say zasnęłam, “I fell asleep”, and your boss will want to know where.',
    },
  },

  szeptać: {
    plain: {
      pl: 'Mówić tak cicho, żeby słyszała tylko jedna osoba.',
      ru: 'Лучший способ добиться, чтобы весь вагон замолчал и прислушался. Szeptać – шептаться долго, szepnąć – одно словечко на ухо.',
      en: 'The surest way to make a whole train carriage go quiet and listen. Szeptać goes on for a while, szepnąć is one quick word in somebody’s ear.',
    },
    uses: [
      {
        pl: '*Szepczę*, bo boli mnie gardło.',
        ru: 'Я говорю шёпотом, потому что болит горло.',
        en: 'I’m whispering because I’ve got a sore throat.',
      },
      {
        pl: 'O czym wy tam *szepczecie*?',
        ru: 'О чём вы там шепчетесь?',
        en: 'What are you lot whispering about?',
      },
      {
        pl: 'Nie *szepcz*, mów normalnie!',
        ru: 'Не шепчи, говори нормально!',
        en: 'Don’t whisper, talk normally!',
      },
      {
        pl: '*Szeptała* coś do kota po włosku.',
        ru: 'Она шептала что-то коту по-итальянски.',
        en: 'She was whispering something to the cat in Italian.',
      },
      {
        pl: '*Szepnij* mi na ucho, kto wygrał.',
        ru: 'Шепни мне на ухо, кто выиграл.',
        en: 'Whisper in my ear who won.',
      },
      {
        pl: 'Szeptali, szeptali, aż ktoś *szepnął* za głośno.',
        ru: 'Шептались, шептались, пока кто-то не шепнул слишком громко.',
        en: 'They whispered and whispered, until someone whispered too loudly.',
      },
    ],
    examples: [
      {
        pl: 'Ktoś za nami przez cały film *szeptał*, co zaraz się stanie.',
        ru: 'Кто-то сзади весь фильм шептал, что сейчас произойдёт.',
        en: 'Someone behind us spent the whole film whispering what was about to happen.',
      },
      {
        pl: 'Dzejson *szepnął* mi na ucho sekret. Teraz zna go cały tramwaj.',
        ru: 'Джейсон шепнул мне на ухо секрет. Теперь его знает весь трамвай.',
        en: 'Dzejson whispered a secret in my ear. Now the whole tram knows it.',
      },
      {
        pl: 'W firmie wszyscy *szepczą*, że dyrektor odchodzi, choć oficjalnie nikt nic nie wie.',
        ru: 'На работе все шепчутся, что директор уходит, хотя официально никто ничего не знает.',
        en: 'Everyone at work is whispering that the director’s leaving, though officially nobody knows a thing.',
      },
    ],
    together: [
      { pl: '*szeptać* po kątach', ru: 'шептаться по углам', en: 'to whisper in corners' },
      {
        pl: '*szepnąć* za kimś słówko',
        ru: 'замолвить за кого-то словечко',
        en: 'to put in a good word for someone',
      },
    ],
    careful: {
      ru: 'По-русски шепчутся, а по-польски обходятся без się: oni szepczą. А «шёпотом» – это szeptem: powiedziała to szeptem.',
      en: 'Even the t starts to whisper: szeptać, but szepczę, szepczesz, szepczą. And “in a whisper” is a single word, szeptem: powiedziała to szeptem.',
    },
  },

  wiercić: {
    plain: {
      pl: 'Robić okrągłą dziurę: w ścianie, w desce, w zębie.',
      ru: 'Сосед сверлит стену, дантист – зуб, а ребёнок за столом – сам себя: wiercić się значит «вертеться», «ёрзать».',
      en: 'Your neighbour does it to a wall, your dentist to a tooth. And a bored child does it to the chair: wiercić się is to fidget.',
    },
    uses: [
      {
        pl: 'Kto tam *wierci* od rana?!',
        ru: 'Кто там сверлит с самого утра?!',
        en: 'Who’s been drilling since first thing this morning?!',
      },
      {
        pl: '*Wiercę* ostatnią dziurę, obiecuję!',
        ru: 'Сверлю последнюю дырку, обещаю!',
        en: 'This is the last hole, I promise!',
      },
      {
        pl: 'Nie *wierć*, jest niedziela!',
        ru: 'Не сверли, сегодня воскресенье!',
        en: 'No drilling, it’s Sunday!',
      },
      {
        pl: '*Wiercił* godzinę, wywiercił jedną dziurę.',
        ru: 'Сверлил целый час, просверлил одну дырку.',
        en: 'He drilled for an hour and made one hole.',
      },
      {
        pl: 'Nie *wierć* się, bo krzywo obetnę!',
        ru: 'Не вертись, а то криво подстригу!',
        en: 'Sit still, or I’ll cut it crooked!',
      },
      {
        pl: 'Całą noc się *wierciłam*.',
        ru: 'Я всю ночь ворочалась.',
        en: 'I tossed and turned all night.',
      },
    ],
    examples: [
      {
        pl: 'Jutro od dziewiątej będziemy *wiercić* w kuchni. Przepraszamy za kłopot!',
        ru: 'Завтра с девяти мы будем сверлить на кухне. Извините за неудобства!',
        en: 'We’ll be drilling in the kitchen from nine tomorrow. Sorry for the trouble!',
      },
      {
        pl: 'Teodor mierzył trzy dni, a *wiercił* trzy sekundy. Nie tam.',
        ru: 'Теодор три дня измерял, а сверлил три секунды. Не там.',
        en: 'Teodor measured for three days and drilled for three seconds. In the wrong place.',
      },
      {
        pl: 'Geolodzy *wiercili* w poszukiwaniu gazu, a znaleźli gorącą wodę i teraz jest tam basen.',
        ru: 'Геологи бурили в поисках газа, а нашли горячую воду, и теперь там бассейн.',
        en: 'The geologists were drilling for gas but found hot water, and now there’s a swimming pool there.',
      },
    ],
    together: [
      {
        pl: '*wiercić* komuś dziurę w brzuchu',
        ru: 'не давать кому-то покоя просьбами',
        en: 'to pester someone, “to drill a hole in their belly”',
      },
      { pl: '*wiercić* się na krześle', ru: 'ёрзать на стуле', en: 'to fidget on your chair' },
    ],
    careful: {
      ru: 'Похоже на «вертеть», но руль и ручку вертят иначе: kręcić kierownicą. А от wiercić без się остаются дырки.',
      en: 'You can’t drill vocabulary in Polish: words get crammed, wkuwać słówka. Wiercić always leaves a hole.',
    },
  },

  pukać: {
    plain: {
      pl: 'Uderzać ręką w drzwi, żeby ktoś otworzył.',
      ru: 'Делается до того, как открыть дверь, а не одновременно. От сглаза тоже стучат, но только по некрашеному дереву: odpukać w niemalowane!',
      en: 'Done before you open the door, not while you’re opening it. Poles knock on wood for luck as well, but it has to be unpainted: odpukać w niemalowane!',
    },
    uses: [
      {
        pl: 'Ktoś *puka*, otwórz!',
        ru: 'Кто-то стучит, открой!',
        en: 'Someone’s knocking, get the door!',
      },
      {
        pl: '*Pukam* i pukam, a nikt nie otwiera.',
        ru: 'Стучу, стучу, а никто не открывает.',
        en: 'I keep knocking, but nobody’s answering.',
      },
      {
        pl: '*Zapukałam* do złych drzwi.',
        ru: 'Я постучала не в ту дверь.',
        en: 'I knocked at the wrong door.',
      },
      {
        pl: 'Nie *pukaj*, dziecko śpi. Napisz SMS-a.',
        ru: 'Не стучи, ребёнок спит. Напиши сообщение.',
        en: 'Don’t knock, the baby’s asleep. Text me.',
      },
      {
        pl: '*Zapukaj*, zanim wejdziesz.',
        ru: 'Постучи, прежде чем войти.',
        en: 'Knock before you come in.',
      },
      {
        pl: 'Zapukał i wszedł. To po co *pukał*?',
        ru: 'Постучал и вошёл. Зачем тогда стучал?',
        en: 'He knocked and walked straight in. So why knock at all?',
      },
    ],
    examples: [
      {
        pl: 'Dzwonek nie działa, proszę głośno *pukać*.',
        ru: 'Звонок не работает, стучите громче.',
        en: 'The doorbell doesn’t work, please knock loudly.',
      },
      {
        pl: 'Dzejson *zapukał* delikatnie, tak jak prosiła mama. Drzwi są już w naprawie.',
        ru: 'Джейсон постучал тихонько, как просила мама. Дверь уже в ремонте.',
        en: 'Dzejson knocked gently, just as his mum had asked. The door is now being repaired.',
      },
      {
        pl: 'Kiedy kryzys *zapukał* do naszych drzwi, sprzedaliśmy samochód i nauczyliśmy się gotować.',
        ru: 'Когда кризис постучался в нашу дверь, мы продали машину и научились готовить.',
        en: 'When the crisis came knocking at our door, we sold the car and learned to cook.',
      },
    ],
    together: [
      {
        pl: '*pukać* się w czoło',
        ru: 'крутить пальцем у виска',
        en: 'to tap your forehead, “are you mad?”',
      },
      { pl: '*pukać* w okno', ru: 'стучать в окно', en: 'to knock on the window' },
    ],
    careful: {
      ru: 'Смешно только тем, кто думает по-русски: ktoś puka – обычный стук в дверь. Стучат do: do drzwi, do sąsiada. А в стену – всё-таки w ścianę.',
      en: 'In Polish you knock do: pukam do drzwi, pukam do sąsiada. Drop that little do before a person, and it turns rude, much as “bang” does in English.',
    },
  },

  'zwrócić uwagę': {
    plain: {
      pl: 'Powiedzieć komuś, że robi coś nie tak. Albo, z „na”, coś zauważyć.',
      ru: 'Кто-то в трамвае положил ноги на сиденье, и нашёлся смельчак, который не промолчал. А с na это уже другое: «обратить внимание».',
      en: 'Someone on the tram has their feet on the seat, and one brave soul says something. Add na and it changes: now you’re just noticing something.',
    },
    uses: [
      {
        pl: '*Zwróć mu uwagę*, ja się wstydzę.',
        ru: 'Скажи ему ты, я стесняюсь.',
        en: 'You tell him, I’m too shy.',
      },
      {
        pl: 'Bibliotekarka *zwróciła nam uwagę*.',
        ru: 'Библиотекарь сделала нам замечание.',
        en: 'The librarian had a word with us.',
      },
      {
        pl: 'Zwracał uwagę wszystkim, aż *zwrócił uwagę* szefowi.',
        ru: 'Он всем делал замечания, пока не сделал замечание шефу.',
        en: 'He told everyone off, until the day he told off the boss.',
      },
      {
        pl: '*Zwróć uwagę* na jego buty!',
        ru: 'Обрати внимание на его ботинки!',
        en: 'Just look at his shoes!',
      },
      {
        pl: 'Nie *zwracaj uwagi* na mojego brata.',
        ru: 'Не обращай внимания на моего брата.',
        en: 'Take no notice of my brother.',
      },
      {
        pl: 'Nikt nie *zwrócił na nas uwagi*.',
        ru: 'Никто не обратил на нас внимания.',
        en: 'Nobody took any notice of us.',
      },
    ],
    examples: [
      {
        pl: 'Konduktor *zwrócił nam uwagę*, że siedzimy w złym wagonie.',
        ru: 'Кондуктор сделал нам замечание, что мы сидим не в том вагоне.',
        en: 'The conductor pointed out that we were sitting in the wrong carriage.',
      },
      {
        pl: 'Teodor *zwrócił uwagę* gołębiowi, że krzywo siedzi.',
        ru: 'Теодор сделал замечание голубю: тот криво сидит.',
        en: 'Teodor told a pigeon off for sitting crooked.',
      },
      {
        pl: 'Autorka *zwraca uwagę* na to, że coraz mniej ludzi zna swoich sąsiadów.',
        ru: 'Автор обращает внимание на то, что всё меньше людей знает своих соседей.',
        en: 'The author points out that fewer and fewer people know their neighbours.',
      },
    ],
    together: [
      {
        pl: '*zwracać na siebie uwagę*',
        ru: 'привлекать к себе внимание',
        en: 'to attract attention',
      },
      {
        pl: 'proszę *zwrócić uwagę* na…',
        ru: 'обратите внимание на…',
        en: 'please note…',
      },
    ],
    careful: {
      ru: 'Всё решает маленькое na. Zwróciłam mu uwagę – сделала ему замечание, и он обиделся. Zwróciłam na niego uwagę – обратила на него внимание, и теперь мы женаты.',
      en: 'It’s all in the little na. Zwróciłam mu uwagę: I told him to stop. Zwróciłam na niego uwagę: he caught my eye.',
    },
  },

  uprzejmy: {
    plain: {
      pl: 'Miły i kulturalny: mówi „proszę”, „dziękuję” i „przepraszam”.',
      ru: 'Придержит дверь, пропустит вперёд, не забудет в письме «с уважением». Слово чуть нарядное: о сотруднике банка – да, о лучшем друге – вряд ли.',
      en: 'Holds the door, lets you go first, never forgets “kind regards”. It’s a slightly dressed-up word: right for a bank clerk, odd for your best friend.',
    },
    uses: [
      {
        pl: 'Dziękuję, jest pan bardzo *uprzejmy*.',
        ru: 'Спасибо, вы очень любезны.',
        en: 'Thank you, that’s very kind of you.',
      },
      {
        pl: 'Kasjerka była zmęczona, ale *uprzejma*.',
        ru: 'Кассирша была уставшей, но вежливой.',
        en: 'The cashier was tired but polite.',
      },
      {
        pl: 'Bądźmy *uprzejmi* dla sąsiadów.',
        ru: 'Давайте будем вежливы с соседями.',
        en: 'Let’s be polite to the neighbours.',
      },
      {
        pl: 'Usłyszałam *uprzejme* „nie”.',
        ru: 'Мне вежливо сказали «нет».',
        en: 'I got a polite no.',
      },
      {
        pl: 'Nigdy nie spotkałam tak *uprzejmego* kierowcy.',
        ru: 'Никогда не встречала такого вежливого водителя.',
        en: 'I’ve never met such a polite driver.',
      },
      {
        pl: 'Ten kot jest *uprzejmiejszy* od swojego pana.',
        ru: 'Этот кот вежливее своего хозяина.',
        en: 'That cat’s more polite than his owner.',
      },
    ],
    examples: [
      {
        pl: 'Pan w informacji był tak *uprzejmy*, że narysował nam mapę.',
        ru: 'Сотрудник справочной был так любезен, что нарисовал нам карту.',
        en: 'The man at the information desk was kind enough to draw us a map.',
      },
      {
        pl: 'Pan Rudek jest *uprzejmy* dla wszystkich, którzy już wychodzą.',
        ru: 'Рудек любезен со всеми, кто уже уходит.',
        en: 'Rudek is very polite to anyone who’s just leaving.',
      },
      {
        pl: 'Odpowiedź banku była długa, *uprzejma* i nie wyjaśniała absolutnie niczego.',
        ru: 'Ответ банка был длинным, вежливым и не объяснял совершенно ничего.',
        en: 'The bank’s reply was long, polite and explained absolutely nothing.',
      },
    ],
    together: [
      {
        pl: 'czy byłaby pani tak *uprzejma*…?',
        ru: 'не будете ли вы так любезны…?',
        en: 'would you be so kind as to…?',
      },
      { pl: '*uprzejmy* uśmiech', ru: 'вежливая улыбка', en: 'a polite smile' },
    ],
    careful: {
      ru: 'Вежлив с кем-то – uprzejmy dla kogoś: jest uprzejmy dla klientów. А ребёнку перед гостями говорят bądź grzeczny, «веди себя хорошо».',
      en: 'Polite “to” someone is uprzejmy dla: uprzejmy dla klientów. Children are told bądź grzeczny, “be good”: uprzejmy won’t stop anyone climbing the curtains.',
    },
  },
};
