import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  wzrok: page(
    [
      'To, dzięki czemu widzisz. Także spojrzenie.',
      'То, чем мы видим. А ещё так называют взгляд.',
      'The sense you see with. It can also mean a look or a gaze.',
    ],
    [
      ['dobry *wzrok*', 'хорошее зрение', 'good eyesight'],
      ['badanie *wzroku*', 'проверка зрения', 'an eye test'],
      ['spotkać się *wzrokiem*', 'встретиться взглядом', 'to meet somebody’s eye'],
      ['nie ufam swojemu *wzrokowi*', 'я не доверяю своим глазам', 'I don’t trust my eyes'],
    ],
    [
      [
        'Przed wyrobieniem prawa jazdy trzeba zbadać *wzrok*.',
        'Перед получением прав нужно проверить зрение.',
        'You have to have your eyes tested before getting a driving licence.',
      ],
      [
        'Karolina szukała okularów *wzrokiem*, choć miała je na głowie.',
        'Каролина искала глазами очки, хотя они были у неё на голове.',
        'Karolina looked around for her glasses, though they were on top of her head.',
      ],
      [
        'Kierowca autobusu spuścił *wzrok* i udawał, że mnie nie widzi.',
        'Водитель автобуса опустил глаза и сделал вид, что меня не видит.',
        'The bus driver looked down and pretended not to see me.',
      ],
    ],
    [
      ['utkwić w kimś *wzrok*', 'уставиться на кого-то', 'to fix one’s eyes on somebody'],
      ['przyciągać *wzrok*', 'притягивать взгляд', 'to catch the eye'],
    ]
  ),
  słuch: page(
    [
      'To, dzięki czemu słyszysz. Dobry muzyk ma wyjątkowo dobry słuch.',
      'То, чем мы слышим. У музыканта он особенно тонкий.',
      'The sense you hear with. Musicians need a very good one.',
    ],
    [
      ['dobry *słuch*', 'хороший слух', 'good hearing'],
      ['badanie *słuchu*', 'проверка слуха', 'a hearing test'],
      [
        'nie ufać własnemu *słuchowi*',
        'не доверять собственному слуху',
        'not to trust one’s own hearing',
      ],
      ['zamieniam się w *słuch*', 'я весь внимание', 'I’m all ears'],
      ['grać ze *słuchu*', 'играть на слух', 'to play by ear'],
      [
        'cieszyć się świetnym *słuchem*',
        'отличаться прекрасным слухом',
        'to have excellent hearing',
      ],
    ],
    [
      [
        'Dzejson śpiewa głośno i z przekonaniem, ale *słuchu* nie ma wcale.',
        'Джейсон поёт громко и с чувством, но слуха у него нет совсем.',
        'Dzejson sings loudly and with conviction, but has no ear at all.',
      ],
      [
        'Po koncercie przez godzinę miałam przytępiony *słuch*.',
        'После концерта я целый час плохо слышала.',
        'For an hour after the concert my hearing was dulled.',
      ],
      [
        'Ten kolega przeprowadził się i wszelki *słuch* po nim zaginął.',
        'Этот приятель переехал, и с тех пор о нём ни слуху ни духу.',
        'That friend moved away and hasn’t been heard of since.',
      ],
    ],
    [
      ['*słuch* muzyczny', 'музыкальный слух', 'an ear for music'],
      ['*słuch* absolutny', 'абсолютный слух', 'perfect pitch'],
    ],
    [
      '«Ходят слухи» – chodzą słuchy, но один слух, то есть сплетня, – это plotka или pogłoska.',
      '“Rumour has it” can be chodzą słuchy, but a single rumour is plotka or pogłoska, never słuch.',
    ]
  ),
  zapach: page(
    [
      'To, co czujesz nosem.',
      'То, что мы чувствуем носом, приятное или не очень.',
      'What your nose picks up, pleasant or not.',
    ],
    [
      ['przyjemny *zapach*', 'приятный запах', 'a pleasant smell'],
      ['nie znoszę tego *zapachu*', 'не выношу этот запах', 'I can’t stand that smell'],
      ['iść za *zapachem*', 'идти на запах', 'to follow one’s nose'],
      ['płyn o *zapachu* cytryny', 'средство с запахом лимона', 'lemon-scented liquid'],
      ['mieszanka *zapachów*', 'смесь запахов', 'a mix of smells'],
    ],
    [
      [
        'W windzie został po kimś bardzo mocny *zapach* perfum.',
        'В лифте после кого-то остался сильный запах духов.',
        'Somebody had left a strong smell of perfume in the lift.',
      ],
      [
        'Po tym *zapachu* poznaję, że Szarlotka piecze drożdżówki.',
        'По этому запаху я понимаю, что Шарлотка печёт булочки.',
        'I can tell by that smell that Szarlotka is baking buns.',
      ],
      [
        'Otwórz okno, bo *zapach* ryby nie chce wyjść z kuchni.',
        'Открой окно, а то запах рыбы не хочет уходить из кухни.',
        'Open the window, the smell of fish refuses to leave the kitchen.',
      ],
    ],
    [
      ['brzydki *zapach*', 'неприятный запах', 'a nasty smell'],
      ['wydzielać *zapach*', 'издавать запах', 'to give off a smell'],
    ],
    [
      'Запах – zapach, а духи – perfumy. Польское duchy – это привидения.',
      'A smell is zapach. Perfume is perfumy, always plural.',
    ]
  ),
  pachnieć: page(
    [
      'Mieć zapach, najczęściej miły.',
      'Иметь запах, обычно приятный.',
      'To have a smell, usually a nice one.',
    ],
    [
      ['ładnie *pachniesz*', 'от тебя приятно пахнет', 'you smell nice'],
      ['*pachnie* kawą', 'пахнет кофе', 'it smells of coffee'],
      [
        'bzy *pachną* po deszczu',
        'сирень благоухает после дождя',
        'the lilacs smell sweet after rain',
      ],
      [
        'w domu *pachniało* świętami',
        'в доме пахло праздником',
        'the house smelled of the holidays',
      ],
      ['to *pachnie* kłopotami', 'это пахнет неприятностями', 'that smells like trouble'],
    ],
    [
      [
        'Świeże pranie *pachniało* wiatrem, dopóki ktoś nie zaczął smażyć cebuli.',
        'Свежее бельё пахло ветром, пока кто-то не начал жарить лук.',
        'The fresh washing smelled of wind until somebody started frying onions.',
      ],
      [
        'Te truskawki ładnie *pachną*, weźmy pół kilo.',
        'Эта клубника хорошо пахнет, давай возьмём полкило.',
        'These strawberries smell good, let’s get half a kilo.',
      ],
      [
        'Dzejson *pachnie* tak mocno, że czuć go już piętro niżej.',
        'Джейсон так благоухает, что чувствуется уже этажом ниже.',
        'Dzejson wears so much cologne that you can smell him from the floor below.',
      ],
    ],
    [
      ['*pachnieć* czymś', 'пахнуть чем-то', 'to smell of something'],
      ['ładnie *pachnieć*', 'приятно пахнуть', 'to smell nice'],
    ],
    [
      'Пахнуть чем-то – творительный, как в русском. А о неприятном запахе говорят śmierdzieć.',
      'Pachnieć is for pleasant or neutral smells. A bad smell is śmierdzieć.',
    ]
  ),
  powąchać: page(
    [
      'Wciągnąć nosem powietrze, żeby sprawdzić zapach.',
      'Втянуть носом воздух, чтобы проверить, как пахнет.',
      'To draw air in through your nose to check a smell.',
    ],
    [
      ['*powąchaj* te róże', 'понюхай эти розы', 'smell these roses'],
      ['pies wszystko *wącha*', 'собака всё нюхает', 'the dog sniffs everything'],
      ['*powąchałam* i odstawiłam', 'я понюхала и отставила', 'I smelled it and put it back'],
      ['daj *powąchać*', 'дай понюхать', 'let me smell'],
    ],
    [
      [
        'Zawsze *wącham* melona przed zakupem, choć nie wiem, czego szukam.',
        'Я всегда нюхаю дыню перед покупкой, хотя не знаю, что ищу.',
        'I always sniff a melon before buying it, though I don’t know what I’m looking for.',
      ],
      [
        'Szarlotka *powąchała* sos i bez słowa dosypała bazylii.',
        'Шарлотка понюхала соус и молча подсыпала базилика.',
        'Szarlotka sniffed the sauce and, without a word, added some basil.',
      ],
      [
        'W perfumerii można *powąchać* wszystko i wyjść z bólem głowy.',
        'В парфюмерном можно всё перенюхать и выйти с головной болью.',
        'At the perfume shop you can sniff everything and leave with a headache.',
      ],
    ],
    [
      ['*powąchać* kwiaty', 'понюхать цветы', 'to smell the flowers'],
      ['*wąchać* perfumy', 'нюхать духи', 'to smell perfumes'],
    ]
  ),
  poczuć: page(
    [
      'Zauważyć coś nosem, skórą albo sercem.',
      'Уловить что-то носом, кожей или душой.',
      'To notice something with your nose, your skin or your heart.',
    ],
    [
      ['*poczuć* ulgę', 'почувствовать облегчение', 'to feel relief'],
      ['*czuję* zapach dymu', 'чувствую запах дыма', 'I can smell smoke'],
      ['*poczułem* zimno', 'я почувствовал холод', 'I felt the cold'],
      ['jak się *czujesz*?', 'как ты себя чувствуешь?', 'how are you feeling?'],
      ['*poczujesz* różnicę', 'почувствуешь разницу', 'you’ll feel the difference'],
    ],
    [
      [
        '*Czuć* tu farbą, ktoś chyba maluje klatkę.',
        'Здесь пахнет краской, кажется, кто-то красит подъезд.',
        'It smells of paint here, somebody must be painting the stairwell.',
      ],
      [
        'Dopiero w Polsce *poczułam*, co to znaczy porządny mróz.',
        'Только в Польше я почувствовала, что такое настоящий мороз.',
        'Only in Poland did I feel what a real frost is.',
      ],
      [
        'Teodor *czuje*, że coś jest nie tak, kiedy kubek stoi obok podstawki.',
        'Теодор чует неладное, когда кружка стоит мимо подставки.',
        'Teodor senses that something is wrong when a mug is beside its coaster.',
      ],
    ],
    [
      ['*czuć* się dobrze', 'чувствовать себя хорошо', 'to feel well'],
      ['*poczuć* głód', 'почувствовать голод', 'to get hungry'],
    ],
    [
      '«Чувствовать себя» – czuć się, а не «czuć siebie»: czuję się świetnie.',
      '“To feel” about yourself is czuć się: czuję się świetnie.',
    ]
  ),
  spojrzeć: page(
    [
      'Skierować na chwilę oczy w jakąś stronę.',
      'Ненадолго направить глаза на что-то.',
      'To turn your eyes on something for a moment.',
    ],
    [
      ['*spójrz* na to', 'взгляни на это', 'have a look at this'],
      ['*spojrzała* mu w oczy', 'она посмотрела ему в глаза', 'she looked him in the eye'],
      ['zaraz na to *spojrzę*', 'сейчас взгляну', 'I’ll have a look in a moment'],
      ['*spoglądał* na drzwi', 'он поглядывал на дверь', 'he kept glancing at the door'],
    ],
    [
      [
        'Czy mogłaby pani *spojrzeć* na mój wniosek?',
        'Не могли бы вы взглянуть на моё заявление?',
        'Could you have a look at my application?',
      ],
      [
        'Bociana co chwilę *spogląda* w lustro, żeby sprawdzić, czy publiczność jest zadowolona.',
        'Бочана то и дело поглядывает в зеркало, проверяя, довольна ли публика.',
        'Bociana keeps glancing in the mirror to check that her audience is pleased.',
      ],
      [
        '*Spojrzeliśmy* na siebie i od razu wiedzieliśmy, że nikt nie zamknął drzwi.',
        'Мы переглянулись и сразу поняли, что дверь никто не запер.',
        'We exchanged a look and knew at once that nobody had locked the door.',
      ],
    ],
    [
      ['*spojrzeć* na zegarek', 'взглянуть на часы', 'to look at one’s watch'],
      ['*spojrzeć* prawdzie w oczy', 'посмотреть правде в глаза', 'to face the facts'],
    ],
    [
      'Повелительное spójrz пишется через ó, хотя в spojrzeć – o. И предлог: spojrzeć na.',
      'The imperative is spójrz with ó, though the infinitive spojrzeć has o.',
    ]
  ),
  'gapić się': page(
    [
      'Długo i bez sensu na coś patrzeć. Mówi się tak potocznie.',
      'Долго и бессмысленно на что-то смотреть. Слово разговорное и не очень вежливое.',
      'To look at something long and blankly. Informal, and not very polite.',
    ],
    [
      ['*gapić się* w telefon', 'пялиться в телефон', 'to stare at one’s phone'],
      ['co się tak *gapisz*?', 'чего ты так пялишься?', 'what are you staring at?'],
      ['*gapił się* przez okno', 'он глазел в окно', 'he was gazing out of the window'],
      ['wszyscy *się gapią*', 'все пялятся', 'everybody is staring'],
    ],
    [
      [
        'Nieładnie *gapić się* ludziom w talerze.',
        'Некрасиво заглядывать людям в тарелки.',
        'It’s rude to stare at other people’s plates.',
      ],
      [
        'Siedzę i *gapię się* na formularz, a on się sam nie wypełnia.',
        'Сижу и пялюсь на анкету, а она сама не заполняется.',
        'I sit staring at the form, and it won’t fill itself in.',
      ],
      [
        'Przechodnie *gapili się*, kiedy Dzejson niósł przez rynek różową kanapę.',
        'Прохожие глазели, как Джейсон тащил через площадь розовый диван.',
        'Passers-by stared as Dzejson carried a pink sofa across the square.',
      ],
    ],
    [
      ['*gapić się* na kogoś', 'пялиться на кого-то', 'to stare at somebody'],
      ['*gapić się* w ścianę', 'уставиться в стену', 'to stare at the wall'],
    ],
    [
      'Родственное слово gapa – это растяпа, а jechać na gapę – ехать зайцем, без билета.',
      'A related phrase, jechać na gapę, means to travel without a ticket.',
    ]
  ),
  'przyjrzeć się': page(
    [
      'Popatrzeć długo i uważnie, żeby zobaczyć szczegóły.',
      'Посмотреть подольше и повнимательнее, чтобы разглядеть детали.',
      'To look long and carefully so as to see the details.',
    ],
    [
      ['*przyjrzeć się* z bliska', 'рассмотреть вблизи', 'to look at close up'],
      ['*przyjrzę się* tej sprawie', 'я разберусь с этим делом', 'I’ll look into the matter'],
      ['*przyjrzeli się* mapie', 'они изучили карту', 'they studied the map'],
      [
        '*przygląda się* sobie w lustrze',
        'разглядывает себя в зеркале',
        'he’s studying himself in the mirror',
      ],
    ],
    [
      [
        'Jak *się przyjrzysz*, to zobaczysz, że to nie guzik, tylko moneta.',
        'Если приглядишься, увидишь, что это не пуговица, а монета.',
        'If you look closely, you’ll see it isn’t a button but a coin.',
      ],
      [
        'Dzieci *przyglądały się*, jak fachowiec rozbiera pralkę na części.',
        'Дети наблюдали, как мастер разбирает стиральную машину на части.',
        'The children watched as the repairman took the washing machine to pieces.',
      ],
      [
        'Profesor długo *przyglądał się* kluczom i nadal nie wiedział, czyje są.',
        'Профессор долго разглядывал ключи и всё равно не понял, чьи они.',
        'The professor examined the keys for ages and still didn’t know whose they were.',
      ],
    ],
    [
      ['*przyjrzeć się* uważnie', 'внимательно присмотреться', 'to take a careful look'],
      ['*przyglądać się* z ciekawością', 'с любопытством разглядывать', 'to watch with curiosity'],
    ],
    [
      'После przyjrzeć się – дательный без предлога: przyjrzeć się zdjęciu, а не «na zdjęcie».',
      'No preposition: przyjrzeć się takes the dative, przyjrzeć się zdjęciu.',
    ]
  ),
  obserwować: page(
    [
      'Patrzeć na coś przez dłuższy czas, żeby wiedzieć, co się dzieje. W sieci także śledzić czyjś profil.',
      'Долго следить за чем-то. В соцсетях ещё и подписаться.',
      'To watch something over a period. Online it also means to follow.',
    ],
    [
      ['*obserwować* ptaki', 'наблюдать за птицами', 'to watch birds'],
      ['*obserwuję* ten profil', 'я подписана на этот профиль', 'I follow that account'],
      ['ktoś nas *obserwuje*', 'за нами кто-то следит', 'somebody is watching us'],
      ['*obserwowała* niebo', 'она наблюдала за небом', 'she was watching the sky'],
      ['nie *zaobserwowali* zmian', 'они не заметили изменений', 'they observed no changes'],
    ],
    [
      [
        'Lubię siedzieć na ławce i *obserwować*, jak inni się spieszą.',
        'Люблю сидеть на скамейке и наблюдать, как другие спешат.',
        'I like sitting on a bench and watching other people rush.',
      ],
      [
        'Lekarz kazał *obserwować* kolano i wrócić, jeśli znowu spuchnie.',
        'Врач велел следить за коленом и прийти снова, если опять распухнет.',
        'The doctor said to keep an eye on the knee and come back if it swells again.',
      ],
      [
        'Sto osób *obserwuje* mój profil, z czego połowa to rodzina.',
        'На мой профиль подписаны сто человек, половина из них – родня.',
        'A hundred people follow my account, and half of them are family.',
      ],
    ],
    [
      ['*obserwować* uważnie', 'внимательно наблюдать', 'to watch closely'],
      ['*obserwować* z okna', 'наблюдать из окна', 'to watch from the window'],
    ],
    [
      'Наблюдать за кем-то – obserwować и винительный, без za: obserwuję ptaki.',
      'No za here: obserwować takes a direct object, obserwuję ptaki.',
    ]
  ),
  widać: page(
    [
      'Można to zobaczyć albo łatwo się domyślić.',
      'Это можно увидеть или нетрудно догадаться.',
      'It can be seen, or it is easy to guess.',
    ],
    [
      ['nic nie *widać*', 'ничего не видно', 'you can’t see a thing'],
      ['*widać*, że to lubisz', 'видно, что тебе это нравится', 'you can tell you like it'],
      ['*widać* po nim zmęczenie', 'по нему видно, что он устал', 'he looks tired'],
      ['jak *widać* na zdjęciu', 'как видно на фото', 'as you can see in the photo'],
    ],
    [
      [
        'Stąd nie *widać*, co jest napisane na tablicy.',
        'Отсюда не видно, что написано на доске.',
        'You can’t see from here what’s written on the board.',
      ],
      [
        '*Widać*, że Teodor sprzątał, bo nie mogę niczego znaleźć.',
        'Видно, что убирался Теодор: ничего не могу найти.',
        'You can tell Teodor has tidied up, because I can’t find anything.',
      ],
      [
        'Końca kolejki nie *widać*, więc przyjdę jutro.',
        'Конца очереди не видно, так что приду завтра.',
        'There’s no end to the queue in sight, so I’ll come tomorrow.',
      ],
    ],
    [
      ['na pierwszy rzut oka *widać*', 'с первого взгляда видно', 'it’s clear at a glance'],
      ['*widać* gołym okiem', 'видно невооружённым глазом', 'visible to the naked eye'],
    ],
    [
      'Widać не изменяется, и предмет стоит в винительном: widać wieżę. При отрицании – родительный: nie widać wieży.',
      'Widać never changes. Its object is accusative, widać wieżę, and genitive after nie.',
    ]
  ),
  głuchy: page(
    [
      'Ktoś, kto nie słyszy. Także dźwięk, który jest niski i stłumiony.',
      'Тот, кто не слышит. А ещё глухой, приглушённый звук.',
      'Someone who cannot hear. It also describes a low, muffled sound.',
    ],
    [
      ['*głuchy* na jedno ucho', 'глухой на одно ухо', 'deaf in one ear'],
      ['*głucha* cisza', 'мёртвая тишина', 'dead silence'],
      ['*głuchy* telefon', 'испорченный телефон', 'the whispering game, Telephone'],
      ['*głusi* na prośby', 'глухие к просьбам', 'deaf to requests'],
      ['rozmawiać z *głuchym*', 'говорить с глухим', 'to talk to a deaf person'],
    ],
    [
      [
        'Ta aktorka miga, bo gra *głuchą* dziewczynę.',
        'Эта актриса говорит жестами, потому что играет глухую девушку.',
        'The actress uses sign language, since she is playing a deaf girl.',
      ],
      [
        'Coś spadło w piwnicy i rozległ się *głuchy* huk.',
        'Что-то упало в подвале, и раздался глухой удар.',
        'Something fell in the cellar with a dull thud.',
      ],
      [
        'Administracja pozostaje *głucha* na nasze prośby o nową żarówkę.',
        'Управляющая компания остаётся глуха к нашим просьбам о новой лампочке.',
        'The building management turns a deaf ear to our pleas for a new bulb.',
      ],
    ],
    [
      ['*głuchy* jak pień', 'глухой как тетерев', 'as deaf as a post'],
      ['*głucha* noc', 'глухая ночь', 'the dead of night'],
    ]
  ),
  dźwięk: page(
    [
      'Wszystko, co słyszysz.',
      'Всё, что мы слышим: звон, скрип, стук.',
      'Anything you hear: a ring, a creak, a knock.',
    ],
    [
      ['cichy *dźwięk*', 'тихий звук', 'a quiet sound'],
      ['nie wydać *dźwięku*', 'не издать ни звука', 'not to make a sound'],
      [
        'mam problem z *dźwiękiem*',
        'у меня проблема со звуком',
        'I’ve got a problem with the sound',
      ],
      ['film bez *dźwięku*', 'фильм без звука', 'a film with no sound'],
      [
        'tańczyć przy *dźwiękach* walca',
        'танцевать под звуки вальса',
        'to dance to the strains of a waltz',
      ],
    ],
    [
      [
        'W laptopie nie działa *dźwięk*, więc oglądamy film z napisami.',
        'На ноутбуке не работает звук, поэтому смотрим фильм с субтитрами.',
        'The sound on the laptop isn’t working, so we’re watching with subtitles.',
      ],
      [
        'Teodor rozpoznaje po *dźwięku*, który kran w domu cieknie.',
        'Теодор по звуку определяет, какой кран в доме течёт.',
        'Teodor can tell by the sound which tap in the house is dripping.',
      ],
      [
        'Ten *dźwięk* to tylko nowa suszarka, nie trzeba się ewakuować.',
        'Этот звук – всего лишь новая сушилка, эвакуироваться не нужно.',
        'That noise is only the new dryer, there’s no need to evacuate.',
      ],
    ],
    [
      ['wydawać *dźwięk*', 'издавать звук', 'to make a sound'],
      ['włączyć *dźwięk*', 'включить звук', 'to turn the sound on'],
    ]
  ),
  brzmieć: page(
    [
      'Być słyszanym w jakiś sposób.',
      'Каким что-то кажется на слух.',
      'How something comes across to your ears.',
    ],
    [
      ['to *brzmi* dobrze', 'звучит хорошо', 'that sounds good'],
      ['jak *brzmi* pytanie?', 'как звучит вопрос?', 'what is the question exactly?'],
      [
        'te dwa słowa *brzmią* podobnie',
        'эти два слова звучат похоже',
        'these two words sound alike',
      ],
      [
        'żeby to nie *zabrzmiało* niegrzecznie',
        'чтобы это не прозвучало грубо',
        'so that it doesn’t sound rude',
      ],
      ['odpowiedź *zabrzmiała* dziwnie', 'ответ прозвучал странно', 'the answer sounded odd'],
    ],
    [
      [
        'W pustym pokoju gitara *brzmi* zupełnie inaczej niż wśród mebli.',
        'В пустой комнате гитара звучит совсем иначе, чем среди мебели.',
        'A guitar sounds quite different in an empty room than among furniture.',
      ],
      [
        'Po polsku „chrząszcz” *brzmi* jak szelest papieru.',
        'Польское слово chrząszcz звучит как шуршание бумаги.',
        'The Polish word “chrząszcz” sounds like rustling paper.',
      ],
      [
        'W ustach Bociany nawet rozkład jazdy *brzmi* jak aria.',
        'В устах Бочаны даже расписание звучит как ария.',
        'When Bociana reads a timetable, it sounds like an aria.',
      ],
    ],
    [
      ['*brzmieć* znajomo', 'звучать знакомо', 'to sound familiar'],
      ['*brzmieć* jak żart', 'звучать как шутка', 'to sound like a joke'],
    ]
  ),
  skrzypieć: page(
    [
      'Wydawać wysoki, przykry dźwięk, jak stare drzwi.',
      'Издавать тонкий неприятный звук, как старая дверь.',
      'To make a high, grating noise, like an old door.',
    ],
    [
      ['łóżko *skrzypi*', 'кровать скрипит', 'the bed creaks'],
      ['śnieg *skrzypiał* pod butami', 'снег скрипел под ногами', 'the snow crunched underfoot'],
      ['podłoga *zaskrzypiała*', 'пол скрипнул', 'a floorboard creaked'],
      [
        'zawiasy przestały *skrzypieć*',
        'петли перестали скрипеть',
        'the hinges have stopped squeaking',
      ],
    ],
    [
      [
        'Trzeba naoliwić furtkę, bo *skrzypi* przy każdym wejściu.',
        'Надо смазать калитку, а то скрипит каждый раз.',
        'The gate needs oiling, it squeaks every time.',
      ],
      [
        'Pan Rudek tak długo siedział bez ruchu, że *zaskrzypiał* przy wstawaniu.',
        'Рудек так долго сидел не шевелясь, что заскрипел, вставая.',
        'Rudek sat still for so long that he creaked as he got up.',
      ],
      [
        'Krzesła w tej sali *skrzypią*, więc na wykładzie nikt nie śmie się ruszyć.',
        'Стулья в этой аудитории скрипят, так что на лекции никто не смеет шевельнуться.',
        'The chairs in this hall creak, so nobody dares move during a lecture.',
      ],
    ],
    [
      ['zacząć *skrzypieć*', 'заскрипеть', 'to start creaking'],
      ['*skrzypieć* na mrozie', 'скрипеть на морозе', 'to creak in the frost'],
    ]
  ),
  usłyszeć: page(
    ['Zauważyć dźwięk uszami.', 'Уловить что-то ушами.', 'To take something in with your ears.'],
    [
      ['*słyszysz* mnie?', 'ты меня слышишь?', 'can you hear me?'],
      ['*usłyszeć* dzwonek', 'услышать звонок', 'to hear the bell'],
      ['*słyszałam* o tym', 'я об этом слышала', 'I’ve heard about it'],
      ['jeszcze o nim *usłyszymy*', 'мы о нём ещё услышим', 'we’ll hear more of him'],
    ],
    [
      [
        'Nie *usłyszałem* budzika i spóźniłem się na pociąg.',
        'Я не услышал будильник и опоздал на поезд.',
        'I didn’t hear the alarm and missed my train.',
      ],
      [
        'Cieszę się, że cię *słyszę*, tyle czasu minęło.',
        'Как я рада тебя слышать, столько времени прошло.',
        'It’s so good to hear your voice after all this time.',
      ],
      [
        'Karolina *usłyszała* plotkę rano i do południa znała już trzy jej wersje.',
        'Каролина услышала сплетню утром, а к обеду знала уже три версии.',
        'Karolina heard a rumour in the morning and knew three versions of it by noon.',
      ],
    ],
    [
      ['*słyszeć* o czymś', 'слышать о чём-то', 'to hear about something'],
      ['pierwsze *słyszę*', 'впервые слышу', 'that’s news to me'],
    ],
    [
      'Слушать – słuchać и родительный: słucham radia. Słyszeć – слышать, это получается само.',
      'Słyszeć is to hear; to listen is słuchać, with the genitive: słucham radia.',
    ]
  ),
  światło: page(
    [
      'To, dzięki czemu widać. Także sygnalizacja na ulicy.',
      'То, благодаря чему всё видно. Во множественном числе ещё и светофор.',
      'What lets you see. In the plural it also means traffic lights.',
    ],
    [
      ['zgasić *światło*', 'выключить свет', 'to turn off the light'],
      ['czytać przy słabym *świetle*', 'читать при слабом свете', 'to read in poor light'],
      ['czekać na *światłach*', 'стоять на светофоре', 'to wait at the lights'],
      [
        'jechać ze zgaszonymi *światłami*',
        'ехать с выключенными фарами',
        'to drive with no lights on',
      ],
      ['pokój pełen *światła*', 'комната, полная света', 'a room full of light'],
    ],
    [
      [
        'Na klatce *światło* gaśnie, zanim zdążę znaleźć klucz.',
        'В подъезде свет гаснет раньше, чем я успеваю найти ключ.',
        'The stairwell light goes out before I can find my key.',
      ],
      [
        'Skręć w lewo za drugimi *światłami*.',
        'Поверни налево после второго светофора.',
        'Turn left after the second set of lights.',
      ],
      [
        'W tym *świetle* ta kurtka wygląda na zieloną, a jest szara.',
        'При таком освещении куртка кажется зелёной, а она серая.',
        'In this light the jacket looks green, but it’s grey.',
      ],
    ],
    [
      ['zapalić *światło*', 'включить свет', 'to switch on the light'],
      ['czerwone *światło*', 'красный свет', 'a red light'],
    ],
    [
      'Свет как «мир» – это świat. Światło – только то, что светит.',
      'Światło is light. The world is świat.',
    ]
  ),
  ciemność: page(
    [
      'Sytuacja, kiedy nie ma światła.',
      'Когда света нет совсем.',
      'When there is no light at all.',
    ],
    [
      ['egipskie *ciemności*', 'тьма кромешная', 'pitch darkness'],
      ['świeczka walczy z *ciemnością*', 'свечка разгоняет темноту', 'a candle fighting the dark'],
      ['bać się *ciemności*', 'бояться темноты', 'to be afraid of the dark'],
      ['siedzieć w *ciemnościach*', 'сидеть в темноте', 'to sit in the dark'],
      ['wpatrywać się w *ciemność*', 'всматриваться в темноту', 'to peer into the darkness'],
      ['pod osłoną *ciemności*', 'под покровом темноты', 'under cover of darkness'],
    ],
    [
      [
        'Moje oczy długo przyzwyczajały się do *ciemności* w kinie.',
        'Глаза долго привыкали к темноте в кинозале.',
        'My eyes took ages to get used to the dark in the cinema.',
      ],
      [
        'Po awarii całe osiedle siedziało w *ciemnościach* i wreszcie rozmawiało ze sobą.',
        'После аварии весь район сидел в темноте и наконец-то разговаривал друг с другом.',
        'After the power cut the whole estate sat in the dark and, for once, talked.',
      ],
      [
        'Z *ciemności* wyłonił się ktoś z wielkim workiem: to tylko Teodor z praniem.',
        'Из темноты появился кто-то с огромным мешком: всего лишь Теодор с бельём.',
        'Out of the darkness came a figure with a huge sack: just Teodor with the washing.',
      ],
    ],
    [
      ['zapadają *ciemności*', 'опускается темнота', 'darkness falls'],
      ['po omacku w *ciemnościach*', 'на ощупь в темноте', 'groping about in the dark'],
    ]
  ),
  błyszczeć: page(
    [
      'Odbijać światło, świecić jak nowa moneta.',
      'Отражать свет, сиять, как новенькая монета.',
      'To catch the light and gleam like a new coin.',
    ],
    [
      ['oczy jej *błyszczą*', 'у неё блестят глаза', 'her eyes are shining'],
      ['podłoga aż *błyszczy*', 'пол так и блестит', 'the floor is gleaming'],
      ['gwiazdy *błyszczały*', 'звёзды сверкали', 'the stars were sparkling'],
      [
        'lubię *błyszczeć* w towarzystwie',
        'люблю блистать в обществе',
        'I like to shine in company',
      ],
    ],
    [
      [
        'Nie wszystko złoto, co *błyszczy*.',
        'Не всё то золото, что блестит.',
        'All that glitters is not gold.',
      ],
      [
        'Buty *błyszczały* tylko do pierwszej kałuży.',
        'Туфли блестели только до первой лужи.',
        'The shoes stayed shiny only until the first puddle.',
      ],
      [
        'Na egzaminie nie trzeba *błyszczeć*, wystarczy zdać.',
        'На экзамене не нужно блистать, достаточно сдать.',
        'You don’t need to shine in an exam, you just need to pass.',
      ],
    ],
    [
      ['*błyszczeć* w słońcu', 'блестеть на солнце', 'to gleam in the sun'],
      ['*błyszczeć* czystością', 'сиять чистотой', 'to be sparkling clean'],
    ]
  ),
  przezroczysty: page(
    [
      'Taki, przez który wszystko widać, jak czyste szkło.',
      'Такой, сквозь который всё видно, как через чистое стекло.',
      'Something you can see straight through, like clean glass.',
    ],
    [
      ['*przezroczysta* szyba', 'прозрачное стекло', 'a clear pane'],
      ['*przezroczysty* worek', 'прозрачный пакет', 'a clear bag'],
      ['woda była *przezroczysta*', 'вода была прозрачная', 'the water was clear'],
      ['w *przezroczystych* butelkach', 'в прозрачных бутылках', 'in clear bottles'],
    ],
    [
      [
        'Na niektórych lotniskach płyny w bagażu podręcznym nadal trzeba mieć w *przezroczystej* torebce.',
        'В некоторых аэропортах жидкости в ручной клади по-прежнему нужно держать в прозрачном пакете.',
        'At some airports liquids in hand luggage still have to go in a clear bag.',
      ],
      [
        'Woda w jeziorze jest tak *przezroczysta*, że widać ryby, a one widzą nas.',
        'Вода в озере такая прозрачная, что видно рыб, а им видно нас.',
        'The lake is so clear that you can see the fish, and they can see you.',
      ],
      [
        'Nie kupuj *przezroczystego* parasola, jeśli chcesz się za nim ukryć.',
        'Не покупай прозрачный зонт, если хочешь за ним прятаться.',
        'Don’t buy a clear umbrella if you plan to hide behind it.',
      ],
    ],
    [
      ['*przezroczysta* folia', 'прозрачная плёнка', 'clear film'],
      ['zupełnie *przezroczysty*', 'совершенно прозрачный', 'completely see-through'],
    ],
    [
      'Прозрачный в переносном смысле, о правилах или фирме, – обычно przejrzysty: przejrzyste zasady.',
      'For clear rules or open dealings Poles say przejrzysty rather than przezroczysty.',
    ]
  ),
  gładki: page(
    [
      'Bez nierówności, miły pod palcami.',
      'Без неровностей, ладонь скользит и ни за что не цепляется.',
      'With no bumps at all, so your hand glides over it.',
    ],
    [
      ['*gładka* skóra', 'гладкая кожа', 'smooth skin'],
      ['mieć *gładką* cerę', 'иметь гладкую кожу', 'to have smooth skin'],
      ['*gładkie* włosy', 'гладкие волосы', 'sleek hair'],
      ['*gładka* jak szkło', 'гладкая как стекло', 'as smooth as glass'],
      ['chodzić w *gładkim* swetrze', 'ходить в однотонном свитере', 'to wear a plain jumper'],
    ],
    [
      [
        'Kamień z plaży jest tak *gładki*, że noszę go w kieszeni i głaszczę na zebraniach.',
        'Камешек с пляжа такой гладкий, что я ношу его в кармане и глажу на собраниях.',
        'The pebble from the beach is so smooth that I keep it in my pocket and stroke it in meetings.',
      ],
      [
        'Ciasto ma być *gładkie* i bez grudek.',
        'Тесто должно быть однородным, без комочков.',
        'The batter should be smooth, with no lumps.',
      ],
      [
        'Nowa droga jest *gładka* jak stół, aż dziwnie się po niej jedzie.',
        'Новая дорога гладкая как стол, даже непривычно по ней ехать.',
        'The new road is as smooth as a tabletop, it feels almost strange to drive on.',
      ],
    ],
    [
      ['*gładka* powierzchnia', 'гладкая поверхность', 'a smooth surface'],
      ['*gładki* materiał', 'однотонная ткань', 'a plain fabric'],
    ],
    [
      'В магазине gładki про ткань значит ещё «однотонный, без узора»: gładka sukienka.',
      'About clothes, gładki often means plain, with no pattern.',
    ]
  ),
  szorstki: page(
    [
      'Nierówny i nieprzyjemny w dotyku. O człowieku: niemiły.',
      'Неровный и неприятный на ощупь. О человеке – резкий, неласковый.',
      'Uneven and unpleasant to touch. About a person: curt.',
    ],
    [
      ['*szorstkie* dłonie', 'шершавые руки', 'rough hands'],
      ['*szorstki* materiał', 'грубая ткань', 'coarse fabric'],
      ['*szorstka* odpowiedź', 'резкий ответ', 'a curt answer'],
      ['mówić *szorstkim* tonem', 'говорить резким тоном', 'to speak gruffly'],
    ],
    [
      [
        'Kot ma *szorstki* język i uważa, że mycie mojej ręki to przysługa.',
        'У кота шершавый язык, и он считает, что умыть мне руку – это услуга.',
        'The cat has a rough tongue and thinks washing my hand is a favour.',
      ],
      [
        'Po zimie mam *szorstką* skórę na łokciach.',
        'После зимы у меня шершавая кожа на локтях.',
        'After the winter the skin on my elbows is rough.',
      ],
      [
        'Portier bywa *szorstki*, ale paczki przechowuje jak skarby.',
        'Вахтёр бывает резок, зато посылки хранит как сокровища.',
        'The porter can be gruff, but guards parcels like treasure.',
      ],
    ],
    [
      ['*szorstka* gąbka', 'жёсткая губка', 'a scouring sponge'],
      ['*szorstki* w obejściu', 'резковатый в общении', 'gruff in manner'],
    ]
  ),
  miękki: page(
    [
      'Łatwo się ugina, kiedy go naciskasz.',
      'Легко проминается под рукой, как подушка или тёплая булка.',
      'It gives when you press it, like a pillow or a warm roll.',
    ],
    [
      ['*miękki* koc', 'мягкий плед', 'a soft blanket'],
      ['*miękka* bułka', 'мягкая булка', 'a soft roll'],
      ['w *miękkim* świetle', 'в мягком свете', 'in soft light'],
      ['*miękkie* lądowanie', 'мягкая посадка', 'a soft landing'],
      ['*miększy* niż wczoraj', 'мягче, чем вчера', 'softer than yesterday'],
    ],
    [
      [
        'Gotuj marchewkę, aż będzie *miękka*.',
        'Вари морковку, пока не станет мягкой.',
        'Boil the carrot until it’s soft.',
      ],
      [
        'Teodor wybrał *miękkie* buty, bo czeka go długie zwiedzanie.',
        'Теодор выбрал мягкую обувь: впереди долгая экскурсия.',
        'Teodor chose soft shoes, with a long day of sightseeing ahead.',
      ],
      [
        'Mam *miękkie* serce i znowu kupiłam bilety na koncert kolegi.',
        'У меня доброе сердце, и я опять купила билеты на концерт приятеля.',
        'I’m a soft touch and bought tickets for my friend’s concert again.',
      ],
    ],
    [
      ['*miękki* dywan', 'мягкий ковёр', 'a soft carpet'],
      ['*miękkie* serce', 'доброе сердце', 'a soft heart'],
    ],
    [
      'Мягкий о погоде или о характере – чаще łagodny: łagodna zima, łagodny człowiek.',
      'A mild winter or a gentle person is usually łagodny, not miękki.',
    ]
  ),
  twardy: page(
    [
      'Taki, którego nie da się łatwo zgnieść.',
      'Такой, что не промять и не сломать без усилия.',
      'Difficult to press, bend or break.',
    ],
    [
      ['*twardy* ser', 'твёрдый сыр', 'hard cheese'],
      ['*twarde* łóżko', 'жёсткая кровать', 'a hard bed'],
      ['*twardy* dysk', 'жёсткий диск', 'a hard drive'],
      ['mieć *twardy* sen', 'крепко спать', 'to be a heavy sleeper'],
      ['książka w *twardej* okładce', 'книга в твёрдой обложке', 'a hardback book'],
    ],
    [
      [
        'Gruszki są jeszcze *twarde*, niech poleżą dwa dni na parapecie.',
        'Груши ещё твёрдые, пусть полежат пару дней на подоконнике.',
        'The pears are still hard, let them sit on the windowsill for a couple of days.',
      ],
      [
        'Profesor ma tak *twardy* sen, że przespał próbny alarm i oklaski po nim.',
        'Профессор спит так крепко, что проспал и учебную тревогу, и аплодисменты после неё.',
        'The professor sleeps so soundly that he slept through a fire drill and the applause afterwards.',
      ],
      [
        'W rozmowie o czynszu bądź *twardy*, ale uprzejmy.',
        'В разговоре об арендной плате держись твёрдо, но вежливо.',
        'When negotiating the rent, be firm but polite.',
      ],
    ],
    [
      ['*twardy* jak kamień', 'твёрдый как камень', 'as hard as rock'],
      ['*twardy* orzech do zgryzienia', 'крепкий орешек', 'a hard nut to crack'],
    ]
  ),
  lepki: page(
    [
      'Taki, który przykleja się do palców, jak miód.',
      'Такой, что пристаёт к пальцам, как мёд.',
      'Clinging to your fingers, like honey.',
    ],
    [
      ['*lepki* od miodu', 'липкий от мёда', 'sticky with honey'],
      ['*lepkie* ręce', 'липкие руки', 'sticky hands'],
      ['*lepka* podłoga', 'липкий пол', 'a sticky floor'],
      ['z *lepkimi* palcami', 'с липкими пальцами', 'with sticky fingers'],
    ],
    [
      [
        'Ciasto drożdżowe jest *lepkie*, więc posyp blat mąką.',
        'Дрожжевое тесто липнет, поэтому посыпь стол мукой.',
        'Yeast dough is sticky, so flour the worktop.',
      ],
      [
        'Nie dotykaj pilota, bo jest *lepki* po dzieciach.',
        'Не трогай пульт, он липкий после детей.',
        'Don’t touch the remote, it’s sticky from the children.',
      ],
      [
        'Profesor poprawiał prace przy śniadaniu i teraz wszystkie są *lepkie* od dżemu.',
        'Профессор проверял работы за завтраком, и теперь они все липкие от варенья.',
        'The professor marked the essays over breakfast, and now they are all sticky with jam.',
      ],
    ],
    [
      ['*lepki* syrop', 'липкий сироп', 'sticky syrup'],
      ['mieć *lepkie* ręce', 'быть нечистым на руку', 'to have sticky fingers, to steal'],
    ]
  ),
  śliski: page(
    [
      'Taki, na którym łatwo się poślizgnąć albo który wypada z rąk.',
      'Такой, что легко поскользнуться или выронить из рук.',
      'Easy to slip on, or to drop from your hands.',
    ],
    [
      ['*śliska* droga', 'скользкая дорога', 'a slippery road'],
      ['*śliski* chodnik', 'скользкий тротуар', 'a slippery pavement'],
      ['*śliskie* podeszwy', 'скользкие подошвы', 'slippery soles'],
      ['wkroczyć na *śliski* grunt', 'ступить на скользкую почву', 'to tread on dangerous ground'],
    ],
    [
      [
        'Po deszczu liście na chodniku są *śliskie* jak lód.',
        'После дождя листья на тротуаре скользкие как лёд.',
        'After rain the leaves on the pavement are as slippery as ice.',
      ],
      [
        'Ryba była *śliska* i wróciła do jeziora bez pożegnania.',
        'Рыба была скользкая и вернулась в озеро не прощаясь.',
        'The fish was slippery and went back into the lake without saying goodbye.',
      ],
      [
        'Jedź wolniej, bo jezdnia jest *śliska*.',
        'Поезжай медленнее, дорога скользкая.',
        'Slow down, the road is slippery.',
      ],
    ],
    [
      ['*śliska* nawierzchnia', 'скользкое покрытие', 'a slippery surface'],
      ['*śliski* temat', 'щекотливая тема', 'a delicate subject'],
    ],
    [
      '«На улице скользко» – na dworze jest ślisko: в таких фразах наречие ślisko, а не śliski.',
      '“It’s slippery out” is jest ślisko, with the adverb.',
    ]
  ),
  rozpoznać: page(
    [
      'Zobaczyć albo usłyszeć i już wiedzieć, kto to albo co to.',
      'Увидеть или услышать и сразу понять, кто это или что это.',
      'To see or hear something and know who or what it is.',
    ],
    [
      ['*rozpoznać* po głosie', 'узнать по голосу', 'to recognise by the voice'],
      ['nie *rozpoznałam* cię', 'я тебя не узнала', 'I didn’t recognise you'],
      ['*rozpoznasz* to drzewo?', 'определишь, что это за дерево?', 'can you identify this tree?'],
      ['lekarz szybko to *rozpoznaje*', 'врач быстро это распознаёт', 'a doctor spots it quickly'],
    ],
    [
      [
        'Aplikacja *rozpoznaje* rośliny, a mój kaktus nazwała ogórkiem.',
        'Приложение распознаёт растения, а мой кактус назвало огурцом.',
        'The app identifies plants, and it called my cactus a cucumber.',
      ],
      [
        'Po dwóch nutach *rozpoznaliśmy*, że to kołysanka.',
        'По двум нотам мы поняли, что это колыбельная.',
        'Two notes were enough for us to know it was a lullaby.',
      ],
      [
        'Czy potrafi pan *rozpoznać* swój bagaż?',
        'Вы сможете опознать свой багаж?',
        'Can you identify your luggage?',
      ],
    ],
    [
      ['*rozpoznać* na zdjęciu', 'узнать на фотографии', 'to recognise in a photo'],
      ['*rozpoznawać* głosy', 'узнавать голоса', 'to recognise voices'],
    ],
    [
      'Узнать новость – dowiedzieć się, а не rozpoznać. Rozpoznać – это опознать.',
      'Finding out news is dowiedzieć się. Rozpoznać is to recognise.',
    ]
  ),
  odróżnić: page(
    [
      'Widzieć różnicę i wiedzieć, co jest czym.',
      'Видеть разницу и понимать, где что.',
      'To see the difference and know which is which.',
    ],
    [
      ['*odróżnić* prawdę od plotki', 'отличить правду от сплетни', 'to tell truth from gossip'],
      [
        'nie *odróżniam* tych dwóch słów',
        'я путаю эти два слова',
        'I can’t tell those two words apart',
      ],
      [
        'czy *odróżnisz* masło od margaryny?',
        'отличишь масло от маргарина?',
        'can you tell butter from margarine?',
      ],
      [
        '*odróżniał* ptaki po śpiewie',
        'он различал птиц по пению',
        'he could tell birds apart by their song',
      ],
    ],
    [
      [
        'Po ciemku nie *odróżnisz* czarnych skarpetek od granatowych.',
        'В темноте не отличишь чёрные носки от тёмно-синих.',
        'In the dark you can’t tell black socks from navy ones.',
      ],
      [
        'Cudzoziemcom trudno *odróżnić* „ś” od „sz”, ale to przychodzi z czasem.',
        'Иностранцам трудно различать «ś» и «sz», но это приходит со временем.',
        'Foreigners find it hard to tell “ś” from “sz”, but it comes with time.',
      ],
      [
        'Teodor *odróżnia* dwanaście odcieni szarości i wszystkie ma w szafie.',
        'Теодор различает двенадцать оттенков серого, и все они есть у него в шкафу.',
        'Teodor can distinguish twelve shades of grey and owns them all.',
      ],
    ],
    [
      ['*odróżniać* dobro od zła', 'отличать добро от зла', 'to know right from wrong'],
      ['nie sposób *odróżnić*', 'невозможно отличить', 'impossible to tell apart'],
    ],
    [
      'Отличить одно от другого – odróżnić od и родительный. А «отличаться от» – różnić się od.',
      'Odróżnić coś od czegoś is to tell apart; to differ from is różnić się od.',
    ]
  ),
};
