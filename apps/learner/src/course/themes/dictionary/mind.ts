import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  opinia: page(
    [
      'To, co ktoś myśli o filmie, człowieku albo hotelu. Każdy ma swoją i każda jest inna.',
      'То, что человек думает о фильме, о ком-то или о гостинице. В интернете opinia – это отзыв.',
      'What somebody thinks of a film, a person or a hotel. On the internet, opinia is a review.',
    ],
    [
      ['moja *opinia* o tym filmie', 'моё мнение об этом фильме', 'my opinion of this film'],
      ['wyrazić *opinię*', 'высказать мнение', 'to give one’s opinion'],
      ['według *opinii* klientów', 'по отзывам клиентов', 'according to customer reviews'],
      ['szkoła z dobrymi *opiniami*', 'школа с хорошими отзывами', 'a school with good reviews'],
      ['mamy różne *opinie*', 'у нас разные мнения', 'we have different opinions'],
    ],
    [
      [
        'Zanim wybierzesz dentystę, przeczytaj *opinie* w internecie.',
        'Прежде чем выбрать стоматолога, почитай отзывы в интернете.',
        'Before you choose a dentist, read the reviews online.',
      ],
      [
        'Szef poprosił o szczere *opinie* i od tej pory już o nic nie prosi.',
        'Начальник попросил честно высказать своё мнение и с тех пор больше ни о чём не просит.',
        'The boss asked for honest opinions and hasn’t asked for anything since.',
      ],
      [
        'W pracy mam *opinię* osoby spokojnej, bo krzyczę tylko w samochodzie.',
        'На работе я слыву спокойным человеком, потому что кричу только в машине.',
        'At work I have a reputation for being calm, because I only shout in the car.',
      ],
    ],
    [
      ['*opinia* publiczna', 'общественное мнение', 'public opinion'],
      ['wystawić *opinię*', 'оставить отзыв', 'to leave a review'],
      [
        'cieszyć się dobrą *opinią*',
        'пользоваться хорошей репутацией',
        'to have a good reputation',
      ],
    ],
    [
      '«По моему мнению» – moim zdaniem, реже w mojej opinii. С предлогом po так не говорят.',
      '“In my opinion” is moim zdaniem, less often w mojej opinii.',
    ]
  ),
  uważać: page(
    [
      'Mieć o czymś swoje zdanie. A samo „uważaj!” znaczy co innego: bądź ostrożny.',
      'Иметь о чём-то своё мнение. А вот uważaj! само по себе значит «осторожно!».',
      'To have an opinion about something. On its own, though, uważaj! means “watch out!”.',
    ],
    [
      ['*uważam*, że to dobry plan', 'я считаю, что это хороший план', 'I think it’s a good plan'],
      ['*uważają* go za eksperta', 'его считают экспертом', 'they consider him an expert'],
      ['zrób, jak *uważasz*', 'поступай, как считаешь нужным', 'do as you see fit'],
      ['zawsze *uważała* inaczej', 'она всегда считала иначе', 'she always thought otherwise'],
      ['*uważaj* na schodach', 'осторожнее на лестнице', 'mind the stairs'],
    ],
    [
      [
        'Lekarz *uważa*, że powinnam więcej spać. Poprosiłam o to na piśmie dla szefa.',
        'Врач считает, что мне надо больше спать. Я попросила у него справку для начальника.',
        'The doctor thinks I should sleep more. I asked for that in writing, for my boss.',
      ],
      [
        'Jak *uważasz*, lepiej jechać pociągiem czy samochodem?',
        'Как считаешь, лучше ехать на поезде или на машине?',
        'What do you think, is it better to go by train or by car?',
      ],
      [
        'Moi rodzice *uważali* telewizor za mebel i stawiali na nim paprotkę.',
        'Мои родители считали телевизор мебелью и ставили на него папоротник.',
        'My parents regarded the TV as a piece of furniture and kept a fern on it.',
      ],
    ],
    [
      ['*uważać* kogoś za przyjaciela', 'считать кого-то другом', 'to consider somebody a friend'],
      ['*uważać* na siebie', 'беречь себя', 'to take care of oneself'],
      ['*uważać* na lekcji', 'слушать внимательно на уроке', 'to pay attention in class'],
    ],
    [
      'Ложный друг: «уважать» – szanować. А «считать кем-то» – uważać za и винительный: uważam go za geniusza.',
      'To consider somebody something is uważać za with the accusative: uważam go za geniusza.',
    ]
  ),
  twierdzić: page(
    [
      'Mówić coś z pełnym przekonaniem, choć inni mogą w to nie wierzyć.',
      'Уверенно говорить, что это так, хотя другие могут и не верить. Часто с оттенком: «это он так говорит».',
      'To say firmly that something is true, though others may not believe it. Often it hints: so he says.',
    ],
    [
      ['*twierdzi*, że to nie on', 'он утверждает, что это не он', 'he claims it wasn’t him'],
      ['jak *twierdzą* eksperci', 'как утверждают эксперты', 'as experts claim'],
      [
        '*twierdziła*, że nic nie wie',
        'она утверждала, что ничего не знает',
        'she claimed she knew nothing',
      ],
      ['nie *twierdzę*, że to łatwe', 'я не утверждаю, что это легко', 'I’m not saying it’s easy'],
    ],
    [
      [
        'Kolega *twierdzi*, że świetnie pływa, ale na basenie widuję go tylko w bufecie.',
        'Приятель утверждает, что отлично плавает, но в бассейне я вижу его только в буфете.',
        'A friend of mine claims he’s a great swimmer, but at the pool I only ever see him in the café.',
      ],
      [
        'Obaj kierowcy *twierdzili*, że mieli zielone światło.',
        'Оба водителя утверждали, что ехали на зелёный.',
        'Both drivers claimed they’d had a green light.',
      ],
      [
        'Lekarze *twierdzą*, że krótki spacer działa lepiej niż trzecia kawa.',
        'Врачи утверждают, что короткая прогулка действует лучше, чем третий кофе.',
        'Doctors say that a short walk works better than a third coffee.',
      ],
    ],
    [
      ['uparcie *twierdzić*', 'упорно утверждать', 'to insist'],
      ['jak sam *twierdzi*', 'как он сам утверждает', 'as he himself claims'],
      ['*twierdzić* co innego', 'утверждать обратное', 'to claim otherwise'],
    ],
    [
      'Похоже на «твердить», но здесь нет повторения: twierdzić можно и один раз. «Твердить одно и то же» – powtarzać w kółko.',
      'Twierdzić keeps a distance: they say so, but it may not be true. For your own opinion, uważam, że… sounds more natural.',
    ]
  ),
  'wydawać się': page(
    [
      'Tak to wygląda na pierwszy rzut oka, ale pewności nie ma.',
      'Так это выглядит на первый взгляд, но уверенности нет.',
      'That’s how it looks at first sight, but you can’t be sure.',
    ],
    [
      ['*wydaje* mi się, że pada', 'мне кажется, идёт дождь', 'I think it’s raining'],
      ['*wydają się* mili', 'они кажутся приятными людьми', 'they seem nice'],
      ['zadanie *wydawało się* łatwe', 'задание казалось лёгким', 'the task seemed easy'],
      [
        'cena *wydała* mi się za wysoka',
        'цена показалась мне слишком высокой',
        'the price struck me as too high',
      ],
      ['to może *się wydawać* dziwne', 'это может показаться странным', 'this may seem strange'],
    ],
    [
      [
        'Przepraszam, *wydaje* mi się, że usiadł pan na moim miejscu.',
        'Извините, мне кажется, вы сели на моё место.',
        'Excuse me, I think you’re sitting in my seat.',
      ],
      [
        'Droga powrotna zawsze *wydaje się* krótsza, zwłaszcza kiedy w domu czeka obiad.',
        'Обратная дорога всегда кажется короче, особенно когда дома ждёт обед.',
        'The way back always seems shorter, especially when lunch is waiting at home.',
      ],
      [
        'Nowa szefowa *wydała* mi się surowa, dopóki nie zaczęła nucić przy ksero.',
        'Новая начальница показалась мне строгой, пока не начала напевать у ксерокса.',
        'The new boss struck me as strict, until she started humming by the photocopier.',
      ],
    ],
    [
      ['*wydaje się*, że', 'похоже, что', 'it seems that'],
      ['tylko ci *się wydaje*', 'тебе просто кажется', 'you’re just imagining it'],
    ],
    [
      'Запомни порядок слов: wydaje mi się, że… А wydać без się – «потратить»: wydałam sto złotych.',
      'Mind the word order: wydaje mi się, że… Without się, wydać is to spend: wydałam sto złotych.',
    ]
  ),
  'zgadzać się': page(
    [
      'Myśleć tak samo jak ktoś albo powiedzieć „tak” na jego prośbę.',
      'Думать так же, как кто-то, или ответить «да» на просьбу.',
      'To think the same as somebody, or to say yes to a request.',
    ],
    [
      ['*zgadzam się* z tobą', 'я с тобой согласна', 'I agree with you'],
      ['nie *zgodzę się* na to', 'я на это не соглашусь', 'I won’t agree to that'],
      ['czy wszyscy *się zgadzają*?', 'все согласны?', 'does everybody agree?'],
      ['*zgodził się* nam pomóc', 'он согласился нам помочь', 'he agreed to help us'],
      ['*zgódź się*, proszę', 'ну соглашайся, пожалуйста', 'say yes, please'],
    ],
    [
      [
        'Dyrektor *zgodził się*, żebym w piątki pracowała z domu.',
        'Директор согласился, чтобы по пятницам я работала из дома.',
        'The director agreed to let me work from home on Fridays.',
      ],
      [
        'W końcu *zgodziliśmy się* na jeden film. Szkoda, że każde z nas na inny.',
        'В конце концов мы согласились на один фильм. Жаль, что каждый на свой.',
        'In the end we agreed on one film. It’s a shame we each agreed on a different one.',
      ],
      [
        'Rachunek *się zgadza*, ale kto z nas zamówił trzy desery?',
        'Счёт верный, но кто из нас заказал три десерта?',
        'The bill is right, but which of us ordered three desserts?',
      ],
    ],
    [
      ['w pełni *się zgadzać*', 'быть полностью согласным', 'to agree completely'],
      ['*zgodzić się* na propozycję', 'согласиться на предложение', 'to accept a proposal'],
      ['*zgadzać się* co do ceny', 'сходиться в цене', 'to agree on the price'],
    ],
    [
      '«Я согласен» по-польски говорят глаголом: zgadzam się. С человеком – z tobą, на условия – na и винительный: zgadzam się na remont.',
      'Two prepositions: zgadzam się z tobą – I share your view; zgadzam się na remont – I give my consent to the renovation.',
    ]
  ),
  pomysł: page(
    [
      'Nowa myśl, co i jak można zrobić. Najlepsze przychodzą pod prysznicem, gdzie nie ma kartki.',
      'Мысль о том, что и как можно сделать. Лучшие приходят в душе, где их нечем записать.',
      'A thought about what to do and how. The best ones come in the shower, with nothing to write on.',
    ],
    [
      ['świetny *pomysł*!', 'отличная идея!', 'great idea!'],
      [
        'nie mam *pomysłu* na prezent',
        'не могу придумать, что подарить',
        'I can’t think of a present',
      ],
      ['zachwycić się *pomysłem*', 'прийти в восторг от идеи', 'to be delighted with an idea'],
      ['głowa pełna *pomysłów*', 'голова, полная идей', 'a head full of ideas'],
      ['masz jakieś *pomysły*?', 'есть идеи?', 'any ideas?'],
    ],
    [
      [
        'To dobry *pomysł*, ale najpierw zapytajmy, ile to będzie kosztować.',
        'Идея хорошая, но давай сначала спросим, сколько это будет стоить.',
        'It’s a good idea, but let’s ask first how much it’ll cost.',
      ],
      [
        'Dzejson ma sto *pomysłów* na fryzurę, a klientka tylko jedną głowę.',
        'У Джейсона сто идей для причёски, а голова у клиентки одна.',
        'Dzejson has a hundred ideas for a hairstyle, and the client has only one head.',
      ],
      [
        'Czyj to był *pomysł*, żeby jechać nad morze w długi weekend?',
        'Чья это была идея – ехать на море в длинные выходные?',
        'Whose idea was it to go to the seaside on a bank holiday weekend?',
      ],
    ],
    [
      ['wpaść na *pomysł*', 'придумать, додуматься', 'to come up with an idea'],
      ['*pomysł* na biznes', 'идея для бизнеса', 'a business idea'],
      ['zwariowany *pomysł*', 'безумная идея', 'a crazy idea'],
    ],
    [
      'Идея для чего-то – pomysł na и винительный: pomysł na obiad. А «понятия не имею» – nie mam pojęcia, другое слово.',
      'An idea for something is pomysł na with the accusative: pomysł na obiad. But “I have no idea” is nie mam pojęcia.',
    ]
  ),
  'zastanowić się': page(
    [
      'Pomyśleć dłużej, zanim się coś zrobi albo odpowie.',
      'Как следует подумать, прежде чем что-то сделать или ответить.',
      'To think properly before you act or answer.',
    ],
    [
      ['muszę *się zastanowić*', 'мне надо подумать', 'I need to think about it'],
      ['*zastanów się* jeszcze raz', 'подумай ещё раз', 'think again'],
      [
        '*zastanawiam się* nad zmianą pracy',
        'подумываю сменить работу',
        'I’m thinking of changing jobs',
      ],
      [
        '*zastanowię się* i oddzwonię',
        'я подумаю и перезвоню',
        'I’ll think about it and call back',
      ],
      ['długo *się zastanawiała*', 'она долго раздумывала', 'she thought about it for a long time'],
    ],
    [
      [
        'Proszę spokojnie *się zastanowić* i dać nam odpowiedź do piątku.',
        'Спокойно подумайте и дайте нам ответ до пятницы.',
        'Please take your time to think and let us know by Friday.',
      ],
      [
        'Zawsze dopiero w tramwaju *zastanawiam się*, czy zamknęłam drzwi.',
        'Я всегда только в трамвае задумываюсь, закрыла ли я дверь.',
        'I only ever wonder whether I’ve locked the door once I’m on the tram.',
      ],
      [
        'Kelner czeka, a Teodor wciąż *się zastanawia* nad wodą: z gazem czy bez?',
        'Официант ждёт, а Теодор всё раздумывает насчёт воды: с газом или без?',
        'The waiter is standing there, and Teodor is still pondering the water: sparkling or still?',
      ],
    ],
    [
      ['*zastanowić się* nad ofertą', 'обдумать предложение', 'to think an offer over'],
      ['dobrze *się zastanowić*', 'хорошенько подумать', 'to think carefully'],
      ['*zastanawiać się*, co dalej', 'думать, что делать дальше', 'to wonder what to do next'],
    ],
    [
      'Думать над чем-то – nad и творительный: nad ofertą. А русское «ли» – это czy в начале: zastanawiam się, czy zdążę.',
      'It takes nad with the instrumental: zastanawiam się nad ofertą. With czy it means “I wonder if”: zastanawiam się, czy zdążę.',
    ]
  ),
  porównać: page(
    [
      'Popatrzeć na dwie rzeczy naraz i znaleźć różnice.',
      'Посмотреть на две вещи рядом и понять, чем они похожи, а чем нет.',
      'To look at two things side by side and see how they are alike and how they differ.',
    ],
    [
      ['*porównaj* te dwa zdjęcia', 'сравни эти две фотографии', 'compare these two photos'],
      [
        'nie *porównuj* mnie z bratem',
        'не сравнивай меня с братом',
        'don’t compare me with my brother',
      ],
      ['*porównała* obie oferty', 'она сравнила оба предложения', 'she compared both offers'],
      ['*porównują* wyniki', 'они сравнивают результаты', 'they’re comparing the results'],
      ['trudno je *porównać*', 'их трудно сравнить', 'it’s hard to compare them'],
    ],
    [
      [
        '*Porównajmy* grafiki, może oboje mamy wolny wtorek.',
        'Давай сравним графики, вдруг у нас обоих свободен вторник.',
        'Let’s compare schedules, maybe we’re both free on Tuesday.',
      ],
      [
        'Babcia *porównuje* każdy obiad w restauracji ze swoim i restauracja zawsze przegrywa.',
        'Бабушка сравнивает каждый обед в ресторане со своим, и ресторан всегда проигрывает.',
        'Grandma compares every restaurant meal with her own, and the restaurant always loses.',
      ],
      [
        'Na tej stronie możesz *porównać* oferty wszystkich banków.',
        'На этом сайте можно сравнить предложения всех банков.',
        'On this website you can compare the offers of all the banks.',
      ],
    ],
    [
      ['*porównać* ceny', 'сравнить цены', 'to compare prices'],
      ['*porównać* z oryginałem', 'сверить с оригиналом', 'to check against the original'],
      ['*porównywać* się z innymi', 'сравнивать себя с другими', 'to compare oneself with others'],
    ],
    [
      '«По сравнению с» – w porównaniu z, с предлогом w: w porównaniu z zeszłym rokiem.',
      '“Compared with” is w porównaniu z: w porównaniu z zeszłym rokiem.',
    ]
  ),
  ocenić: page(
    [
      'Powiedzieć, czy coś jest dobre, czy słabe, albo ile jest warte.',
      'Сказать, хорошо это или плохо и чего это стоит.',
      'To say how good something is or what it’s worth.',
    ],
    [
      ['trudno *ocenić* z daleka', 'издалека трудно судить', 'it’s hard to judge from a distance'],
      [
        '*oceń* w skali od jednego do pięciu',
        'оцени по шкале от одного до пяти',
        'rate it from one to five',
      ],
      [
        '*ocenili* szkody na tysiąc złotych',
        'ущерб оценили в тысячу злотых',
        'they put the damage at a thousand zlotys',
      ],
      [
        'ten nauczyciel *ocenia* surowo',
        'этот учитель строго ставит оценки',
        'this teacher is a strict marker',
      ],
      ['nie *oceniaj* mnie', 'не суди меня', 'don’t judge me'],
    ],
    [
      [
        'Mechanik *ocenił*, że naprawa zajmie dwa dni.',
        'Механик прикинул, что ремонт займёт два дня.',
        'The mechanic reckoned the repair would take two days.',
      ],
      [
        'Goście *ocenili* pensjonat na pięć gwiazdek, z czego dwie były dla psa z recepcji.',
        'Гости поставили пансионату пять звёзд, причём две из них – собаке на ресепшене.',
        'The guests gave the guesthouse five stars, two of them for the dog at reception.',
      ],
      [
        'Nie *oceniaj* książki po okładce ani swetra po zdjęciu w internecie.',
        'Не суди о книге по обложке, а о свитере – по фото в интернете.',
        'Don’t judge a book by its cover, or a jumper by its photo online.',
      ],
    ],
    [
      ['*ocenić* sytuację', 'оценить ситуацию', 'to assess the situation'],
      ['*ocenić* ryzyko', 'оценить риск', 'to assess the risk'],
      ['*ocenić* na piątkę', 'поставить пятёрку', 'to give a five, a very good mark'],
    ],
    [
      '«Оценить» в смысле «быть благодарным» – docenić: doceniam twoją pomoc. Ocenić – только дать оценку.',
      'To appreciate is docenić: doceniam twoją pomoc. Ocenić only gives a mark or a judgement.',
    ]
  ),
  'domyślić się': page(
    [
      'Zrozumieć coś z drobnych znaków, chociaż nikt tego nie powiedział.',
      'Понять что-то по мелким признакам, хотя никто ничего не сказал.',
      'To work something out from small signs, without being told.',
    ],
    [
      ['*domyślam się*, o co chodzi', 'догадываюсь, в чём дело', 'I can guess what it’s about'],
      ['*domyślił się* wszystkiego', 'он обо всём догадался', 'he worked it all out'],
      ['ona chyba *się domyśla*', 'кажется, она догадывается', 'I think she suspects something'],
      ['trudno *się domyślić*', 'трудно догадаться', 'it’s hard to guess'],
      ['*domyśl się*!', 'догадайся!', 'work it out!'],
    ],
    [
      [
        '*Domyślam się*, że jest pani zmęczona, więc powiem krótko.',
        'Догадываюсь, что вы устали, поэтому скажу коротко.',
        'I imagine you’re tired, so I’ll be brief.',
      ],
      [
        'Profesor *domyślił się*, że to nie jego sala, kiedy wszyscy zaczęli tańczyć.',
        'Профессор догадался, что это не его аудитория, когда все начали танцевать.',
        'The professor worked out it wasn’t his room when everybody started dancing.',
      ],
      [
        'Nie mów, kto wygrał. *Domyśliłem się* po krzyku z balkonu.',
        'Не говори, кто выиграл. Я догадался по крику с балкона.',
        'Don’t tell me who won. I worked it out from the shouting on the balcony.',
      ],
    ],
    [
      ['*domyślić się* prawdy', 'догадаться, как всё было на самом деле', 'to guess the truth'],
      ['jak łatwo *się domyślić*', 'как нетрудно догадаться', 'as you can easily guess'],
    ],
    [
      '«Догадаться о чём-то» – без предлога, с родительным: domyślić się prawdy, wszystkiego. А угадать ответ в викторине – zgadnąć.',
      'It takes the genitive and no preposition: domyślić się prawdy. You do it from clues; a guess in a quiz is zgadnąć.',
    ]
  ),
  zgadnąć: page(
    [
      'Podać dobrą odpowiedź, chociaż się jej nie zna. Pomaga szczęście albo podpowiedź.',
      'Назвать правильный ответ, не зная его точно: повезло или помогла подсказка.',
      'To give the right answer without knowing it, by luck or with a hint.',
    ],
    [
      ['*zgadnij*, kto dzwonił', 'угадай, кто звонил', 'guess who called'],
      ['*zgadła* za pierwszym razem', 'она угадала с первого раза', 'she guessed it first time'],
      ['nikt nie *zgadnie*', 'никто не угадает', 'nobody will guess'],
      ['nie *zgaduj*, tylko sprawdź', 'не гадай, а проверь', 'don’t guess, check'],
      ['*zgadywać* na egzaminie', 'отвечать на экзамене наугад', 'to guess in an exam'],
    ],
    [
      [
        'Kto pierwszy *zgadnie*, co to za piosenka, ten wybiera następną.',
        'Кто первым угадает песню, тот выбирает следующую.',
        'Whoever guesses the song first picks the next one.',
      ],
      [
        'Nie znałam odpowiedzi, więc *zgadywałam*. Wyszło lepiej niż po całej nocy nauki.',
        'Я не знала ответов и отвечала наугад. Вышло лучше, чем после целой ночи учёбы.',
        'I didn’t know the answers, so I guessed. It went better than after a whole night of studying.',
      ],
      [
        'Dzieci *zgadły*, co jest w paczce, zanim kurier wszedł na piętro.',
        'Дети угадали, что в посылке, раньше, чем курьер поднялся на этаж.',
        'The children guessed what was in the parcel before the courier got up the stairs.',
      ],
    ],
    [
      ['*zgadnąć* hasło', 'угадать пароль', 'to guess the password'],
      ['*zgaduj*-zgadula', 'угадайка', 'a guessing game'],
    ],
    [
      '«Гадать на картах» – wróżyć z kart, а не zgadywać. И в прошедшем нет -ną-: zgadł, zgadła, zgadli.',
      'In the past tense the -ną- disappears: zgadł, zgadła, zgadli.',
    ]
  ),
  zagadka: page(
    [
      'Pytanie, na które trudno znaleźć odpowiedź, albo sprawa, której nikt nie rozumie.',
      'Вопрос с подвохом или дело, в котором пока ничего не понятно.',
      'A tricky question, or something that nobody can explain yet.',
    ],
    [
      ['trudna *zagadka*', 'трудная загадка', 'a difficult riddle'],
      ['rozwiązanie *zagadki*', 'разгадка', 'the answer to a riddle'],
      ['książka z *zagadkami*', 'книга с загадками', 'a book of riddles'],
      ['nie lubię *zagadek*', 'не люблю загадки', 'I don’t like riddles'],
      ['łamać sobie głowę nad *zagadką*', 'ломать голову над загадкой', 'to puzzle over a riddle'],
    ],
    [
      [
        'Dziadek zadał nam *zagadkę* w poniedziałek i sam nie pamięta odpowiedzi.',
        'Дедушка загадал нам загадку в понедельник и сам не помнит ответа.',
        'Grandpa asked us a riddle on Monday and can’t remember the answer himself.',
      ],
      [
        'Dla mnie to *zagadka*, jak ona zdążyła zrobić to wszystko do południa.',
        'Для меня загадка, как она успела сделать всё это до полудня.',
        'It’s a mystery to me how she got all that done by noon.',
      ],
      [
        'Policja szybko rozwiązała *zagadkę* znikających rowerów.',
        'Полиция быстро разгадала тайну исчезающих велосипедов.',
        'The police quickly solved the mystery of the disappearing bikes.',
      ],
    ],
    [
      ['rozwiązać *zagadkę*', 'разгадать загадку', 'to solve a mystery'],
      ['*zagadka* kryminalna', 'детективная загадка', 'a crime mystery'],
    ],
    [
      'Загадать загадку – zadać zagadkę, а разгадать – rozwiązać: rozwiązać zagadkę.',
      'You ask a riddle with zadać and solve it with rozwiązać: zadać zagadkę, rozwiązać zagadkę.',
    ]
  ),
  'przypomnieć sobie': page(
    [
      'Znaleźć w głowie coś, co już tam było, ale się schowało.',
      'Найти в голове то, что там уже было, но куда-то спряталось.',
      'To find something in your head that was already there but had gone into hiding.',
    ],
    [
      [
        'nie mogę *sobie przypomnieć* hasła',
        'не могу вспомнить пароль',
        'I can’t remember the password',
      ],
      [
        '*przypomnij sobie*, gdzie to było',
        'вспомни, где это было',
        'try to remember where it was',
      ],
      [
        'nagle *przypomniał sobie* o spotkaniu',
        'он вдруг вспомнил о встрече',
        'he suddenly remembered the meeting',
      ],
      [
        'nie *przypominam sobie* takiej rozmowy',
        'не припоминаю такого разговора',
        'I don’t recall any such conversation',
      ],
      ['zaraz *sobie przypomnę*', 'сейчас вспомню', 'it’ll come to me in a second'],
    ],
    [
      [
        'Jak *sobie przypomnisz* nazwę tej restauracji, wyślij mi wiadomość.',
        'Когда вспомнишь название этого ресторана, напиши мне.',
        'When you remember the name of that restaurant, send me a message.',
      ],
      [
        'Na dole *przypomniałem sobie*, po co szedłem na górę, i zacząłem od nowa.',
        'Внизу я вспомнил, зачем шёл наверх, и начал сначала.',
        'Back downstairs, I remembered why I’d gone up, and started all over again.',
      ],
      [
        'Przy kasie *przypomniała sobie*, że portfel został w innej torebce.',
        'У кассы она вспомнила, что кошелёк остался в другой сумке.',
        'At the checkout she remembered that her wallet was in her other bag.',
      ],
    ],
    [
      ['*przypomnieć sobie* nazwisko', 'вспомнить фамилию', 'to remember a surname'],
      ['z trudem *przypominać sobie*', 'с трудом вспоминать', 'to remember with difficulty'],
    ],
    [
      'Без sobie это «напомнить»: przypomnij mi o lekach. С sobie – «вспомнить»: przypomnij sobie.',
      'Without sobie it means to remind: przypomnij mi o lekach. With sobie it’s to remember something yourself.',
    ]
  ),
  wątpić: page(
    [
      'Myśleć, że coś pewnie nie jest prawdą albo się nie uda.',
      'Думать, что это вряд ли правда или вряд ли получится.',
      'To think that something probably isn’t true or won’t work out.',
    ],
    [
      ['*wątpię*, czy zdążymy', 'сомневаюсь, что мы успеем', 'I doubt we’ll make it'],
      [
        'nikt nie *wątpi* w jej talent',
        'никто не сомневается в её таланте',
        'nobody doubts her talent',
      ],
      ['nie *wątp* w siebie', 'не сомневайся в себе', 'don’t doubt yourself'],
      [
        'długo *wątpili* w ten plan',
        'они долго сомневались в этом плане',
        'they had doubts about the plan for a long time',
      ],
      ['*zwątpiła* w sukces', 'она перестала верить в успех', 'she lost faith in success'],
    ],
    [
      [
        '*Wątpię*, żeby ten sklep był otwarty w niedzielę.',
        'Сомневаюсь, что этот магазин открыт в воскресенье.',
        'I doubt that shop is open on Sunday.',
      ],
      [
        'Wszyscy *wątpili* w stary samochód dziadka, a to on odholował nasz nowy.',
        'Все сомневались в старой дедушкиной машине, а она отбуксировала нашу новую.',
        'Everybody had doubts about Grandpa’s old car, and it was the one that towed our new one.',
      ],
      [
        'Po trzech godzinach składania regału *zwątpiłam* najpierw w siebie, później w regał.',
        'После трёх часов сборки стеллажа я засомневалась сначала в себе, а затем и в стеллаже.',
        'After three hours of putting the bookcase together I began to doubt first myself and then the bookcase.',
      ],
    ],
    [
      ['szczerze *wątpię*', 'сильно сомневаюсь', 'I seriously doubt it'],
      ['nie *wątpię*, że', 'не сомневаюсь, что', 'I have no doubt that'],
    ],
    [
      'Сомневаться в чём-то – wątpić w и винительный: wątpię w to. А «сомневаюсь, что» – wątpię, żeby или czy: wątpię, żeby przyszedł.',
      'It takes w with the accusative: wątpię w to. “I doubt that…” is wątpię, żeby or wątpię, czy: wątpię, żeby przyszedł.',
    ]
  ),
  uwierzyć: page(
    [
      'Uznać, że ktoś mówi prawdę albo że coś jest możliwe.',
      'Принять чьи-то слова за правду или решить, что это возможно.',
      'To accept that somebody is telling the truth or that something is possible.',
    ],
    [
      ['*uwierz* mi', 'поверь мне', 'believe me'],
      ['trudno w to *uwierzyć*', 'в это трудно поверить', 'it’s hard to believe'],
      [
        'nie *uwierzyła* w ani jedno słowo',
        'она не поверила ни единому слову',
        'she didn’t believe a word of it',
      ],
      ['*wierzę* ci na słowo', 'верю тебе на слово', 'I’ll take your word for it'],
      ['nikt nam nie *uwierzy*', 'никто нам не поверит', 'nobody will believe us'],
    ],
    [
      [
        'Bank nie *uwierzy* na słowo, trzeba pokazać zaświadczenie o zarobkach.',
        'Банк не поверит на слово, нужно показать справку о доходах.',
        'The bank won’t take your word for it; you have to show proof of income.',
      ],
      [
        'Powiedziałem, że pierogi są domowe, i wszyscy *uwierzyli*. Nawet ja.',
        'Я сказал, что вареники домашние, и все поверили. Даже я сам.',
        'I said the pierogi were home-made, and everybody believed me. Even I did.',
      ],
      [
        '*Uwierz* w siebie, ale ładowarkę też weź.',
        'Поверь в себя, но зарядку всё-таки возьми.',
        'Believe in yourself, but take your charger too.',
      ],
    ],
    [
      ['*uwierzyć* w siebie', 'поверить в себя', 'to believe in oneself'],
      ['*uwierzyć* na słowo', 'поверить на слово', 'to take somebody’s word for it'],
      ['nie *wierzyć* własnym oczom', 'не верить своим глазам', 'not to believe one’s eyes'],
    ],
    [
      'Поверить истории или отговорке – uwierzyć w и винительный: uwierzył w tę historię. Человеку – дательный, как в русском: uwierz mi.',
      'A person takes the dative: wierzę ci. A story, an idea or yourself takes w with the accusative: wierzę w siebie.',
    ]
  ),
  'wyobrazić sobie': page(
    [
      'Zobaczyć coś w myślach, jak film bez ekranu.',
      'Увидеть что-то мысленно, как фильм без экрана.',
      'To see something in your mind, like a film without a screen.',
    ],
    [
      ['*wyobraź sobie* małą wyspę', 'представь себе маленький остров', 'imagine a small island'],
      [
        'nie *wyobrażam sobie* życia bez muzyki',
        'не представляю себе жизни без музыки',
        'I can’t imagine life without music',
      ],
      ['*wyobraził sobie* ich miny', 'он представил себе их лица', 'he pictured their faces'],
      ['trudno to *sobie wyobrazić*', 'это трудно себе представить', 'it’s hard to imagine'],
      [
        'inaczej *sobie wyobrażałam* ten kurs',
        'я иначе представляла себе этот курс',
        'I’d imagined this course differently',
      ],
    ],
    [
      [
        'Nie *wyobrażam sobie*, jak oni mieszkają w piątkę w jednym pokoju.',
        'Не представляю, как они живут впятером в одной комнате.',
        'I can’t imagine how the five of them live in one room.',
      ],
      [
        'Dzejson *wyobraził sobie* salon bez luster i musiał usiąść.',
        'Джейсон представил себе парикмахерскую без зеркал, и ему пришлось присесть.',
        'Dzejson imagined a salon without mirrors and had to sit down.',
      ],
      [
        'Czy możesz *sobie wyobrazić* tę ścianę na zielono?',
        'Можешь представить себе эту стену зелёной?',
        'Can you imagine this wall in green?',
      ],
    ],
    [
      ['*wyobrazić sobie* przyszłość', 'представить себе будущее', 'to imagine the future'],
      ['proszę *sobie wyobrazić*', 'представьте себе', 'just imagine'],
    ],
    [
      'Przedstawić похоже на «представить», но это «познакомить» или «изложить»: przedstawić kolegę, przedstawić plan.',
      'Don’t drop sobie: wyobraź sobie. And przedstawić is another verb: to introduce a person or present a plan.',
    ]
  ),
  wyobraźnia: page(
    [
      'Ta część głowy, która widzi rzeczy, zanim one istnieją.',
      'Способность видеть то, чего нет перед глазами, а иногда нет и вовсе.',
      'The ability to see things that aren’t there, or aren’t there yet.',
    ],
    [
      ['bogata *wyobraźnia*', 'богатое воображение', 'a vivid imagination'],
      ['brak *wyobraźni*', 'отсутствие воображения', 'a lack of imagination'],
      ['pobudzać *wyobraźnię*', 'будить воображение', 'to stir the imagination'],
      ['dziecko z *wyobraźnią*', 'ребёнок с фантазией', 'a child with imagination'],
    ],
    [
      [
        'W tej książce nie ma obrazków, więc *wyobraźnia* ma więcej pracy.',
        'В этой книге нет картинок, так что у воображения больше работы.',
        'There are no pictures in this book, so your imagination has more to do.',
      ],
      [
        'Architekt musi mieć *wyobraźnię* i kogoś, kto policzy koszty.',
        'Архитектору нужны воображение и кто-нибудь, кто посчитает расходы.',
        'An architect needs imagination, and somebody to count the costs.',
      ],
      [
        'Za kierownicą potrzebna jest *wyobraźnia*: ktoś może wybiec zza autobusu.',
        'За рулём нужно воображение: кто-то может выбежать из-за автобуса.',
        'You need some imagination at the wheel: somebody may run out from behind a bus.',
      ],
    ],
    [
      ['wytwór *wyobraźni*', 'плод воображения', 'a figment of the imagination'],
      ['działać na *wyobraźnię*', 'действовать на воображение', 'to capture the imagination'],
    ]
  ),
  pojęcie: page(
    [
      'To, co wiemy o czymś. Najczęściej słychać je w zdaniu „nie mam pojęcia”, czyli „nie wiem”.',
      'То, что мы знаем о чём-то. Чаще всего звучит во фразе nie mam pojęcia – «понятия не имею».',
      'What you know about something. You mostly hear it in nie mam pojęcia, “I have no idea”.',
    ],
    [
      ['nie mam *pojęcia*', 'понятия не имею', 'I have no idea'],
      ['trudne *pojęcie*', 'сложное понятие', 'a difficult concept'],
      ['słownik *pojęć*', 'словарь терминов', 'a glossary of terms'],
      ['posługiwać się *pojęciem*', 'пользоваться понятием', 'to use a concept'],
      ['wykład o *pojęciu* czasu', 'лекция о понятии времени', 'a lecture on the concept of time'],
    ],
    [
      [
        'Masz *pojęcie*, ile kosztuje taki remont?',
        'Ты представляешь, сколько стоит такой ремонт?',
        'Do you have any idea how much a renovation like that costs?',
      ],
      [
        'Nie mam *pojęcia*, jak to działa, ale wystarczy lekko uderzyć z boku.',
        'Понятия не имею, как это работает, но достаточно слегка стукнуть сбоку.',
        'I have no idea how it works, but a gentle thump on the side does the trick.',
      ],
      [
        '„Zaraz” to bardzo szerokie *pojęcie*, zwłaszcza kiedy mówi to fachowiec.',
        '«Сейчас» – очень широкое понятие, особенно когда это говорит мастер.',
        '“In a minute” is a very broad concept, especially when a repairman says it.',
      ],
    ],
    [
      [
        'nie mieć zielonego *pojęcia*',
        'не иметь ни малейшего понятия',
        'not to have the faintest idea',
      ],
      ['*pojęcie* względne', 'понятие относительное', 'a relative concept'],
    ],
    [
      '«Не имею представления» – nie mam pojęcia. Слово przedstawienie похоже, но это спектакль.',
      'Nie mam pojęcia means “I don’t know”. Nie mam pomysłu is something else: “I can’t think of anything”.',
    ]
  ),
  powód: page(
    [
      'Odpowiedź na pytanie „dlaczego?”. Bywa prawdziwa, a bywa wymyślona po drodze.',
      'Ответ на вопрос «почему?». Иногда настоящий, а иногда придуманный по дороге.',
      'The answer to the question “why?”. Sometimes it’s true, sometimes it’s made up on the way.',
    ],
    [
      ['jaki jest *powód*?', 'в чём причина?', 'what’s the reason?'],
      ['wiele *powodów* do radości', 'много поводов для радости', 'many reasons to be happy'],
      ['to było *powodem* kłótni', 'это стало причиной ссоры', 'that was the cause of the quarrel'],
      [
        'mówić o *powodach* odejścia',
        'говорить о причинах ухода',
        'to talk about one’s reasons for leaving',
      ],
    ],
    [
      [
        'Proszę podać *powód* rezygnacji z kursu.',
        'Укажите, пожалуйста, причину отказа от курса.',
        'Please give your reason for leaving the course.',
      ],
      [
        '*Powodem* awarii był ślimak, który wszedł do skrzynki elektrycznej.',
        'Причиной аварии стала улитка, которая заползла в электрощиток.',
        'The cause of the power cut was a snail that had crawled into the fuse box.',
      ],
      [
        'Z kilku *powodów* wolę jechać pociągiem: czytam, śpię i nie szukam parkingu.',
        'Я предпочитаю поезд по нескольким причинам: читаю, сплю и не ищу парковку.',
        'I prefer the train for several reasons: I read, I sleep and I don’t have to look for parking.',
      ],
    ],
    [
      ['główny *powód*', 'главная причина', 'the main reason'],
      ['*powód* do dumy', 'повод для гордости', 'something to be proud of'],
      ['z ważnych *powodów*', 'по важным причинам', 'for important reasons'],
    ],
    [
      'Powód – это причина, а «повод» в смысле отговорки – pretekst. И не спутай: powódź с мягким концом – наводнение.',
      'Powód is a reason, powódź is a flood. The soft sound at the end makes all the difference.',
    ]
  ),
  skutek: page(
    [
      'To, co się dzieje potem, bo wcześniej coś się stało.',
      'То, что происходит потом, потому что раньше что-то случилось.',
      'What happens afterwards because of something that happened before.',
    ],
    [
      ['przyczyna i *skutek*', 'причина и следствие', 'cause and effect'],
      [
        'długotrwałe *skutki* upału',
        'долговременные последствия жары',
        'the lasting effects of the heat',
      ],
      [
        '*skutkiem* był wielki korek',
        'в результате возникла огромная пробка',
        'the result was a huge traffic jam',
      ],
      ['wszystko bez *skutku*', 'всё безрезультатно', 'all to no effect'],
      ['liczyć się ze *skutkami*', 'учитывать последствия', 'to be ready for the consequences'],
    ],
    [
      [
        'Trzy razy prosiłam go, żeby ściszył muzykę, ale bez *skutku*.',
        'Я три раза просила его сделать музыку тише, но безрезультатно.',
        'I asked him three times to turn the music down, but to no effect.',
      ],
      [
        'Karolina przez pomyłkę zapowiedziała w radiu śnieg. *Skutek*: w sklepach zabrakło łopat.',
        'Каролина по ошибке объявила по радио снег. Результат: в магазинах закончились лопаты.',
        'Karolina announced snow on the radio by mistake. The result: the shops ran out of shovels.',
      ],
      [
        'Ulewa była krótka, ale jej *skutki* sprzątaliśmy do wieczora.',
        'Ливень был коротким, но его последствия мы убирали до вечера.',
        'The downpour was short, but we were clearing up after it until evening.',
      ],
    ],
    [
      ['*skutek* uboczny', 'побочный эффект', 'a side effect'],
      ['odnieść *skutek*', 'подействовать, дать результат', 'to have the desired effect'],
      ['dojść do *skutku*', 'состояться', 'to take place'],
    ],
    [
      'Dojść do skutku – не «дойти до последствий», а «состояться»: spotkanie nie doszło do skutku – встреча не состоялась.',
      'Nie doszło do skutku isn’t about effects. It means that something didn’t take place: spotkanie nie doszło do skutku.',
    ]
  ),
  dowód: page(
    [
      'Fakt lub rzecz, po której nikt już nie powie „to nieprawda”.',
      'Факт или вещь, после которой уже никто не скажет «это неправда».',
      'A fact or a thing that shows beyond doubt that something is true.',
    ],
    [
      ['mam na to *dowód*', 'у меня есть доказательство', 'I have proof of it'],
      ['nie ma na to *dowodu*', 'этому нет доказательств', 'there’s no proof of that'],
      ['brak *dowodów*', 'отсутствие доказательств', 'a lack of evidence'],
      ['nagranie jest *dowodem*', 'запись служит доказательством', 'the recording is evidence'],
      ['mocne *dowody*', 'веские доказательства', 'strong evidence'],
    ],
    [
      [
        'Paragon to *dowód* zakupu, więc nie wyrzucaj go razem z torbą.',
        'Чек подтверждает покупку, так что не выбрасывай его вместе с пакетом.',
        'The receipt is your proof of purchase, so don’t throw it out with the bag.',
      ],
      [
        'Stara mapa jest *dowodem* na to, że kiedyś płynęła tędy rzeka.',
        'Старая карта доказывает, что когда-то здесь текла река.',
        'The old map is proof that a river once ran through here.',
      ],
      [
        'Niezbity *dowód*, że ktoś był w nocy w kuchni: łyżka w słoiku z miodem.',
        'Неопровержимое доказательство, что ночью кто-то был на кухне: ложка в банке с мёдом.',
        'Hard evidence that somebody was in the kitchen last night: a spoon in the honey jar.',
      ],
    ],
    [
      ['niezbity *dowód*', 'неопровержимое доказательство', 'irrefutable proof'],
      ['w *dowód* wdzięczności', 'в знак благодарности', 'as a token of gratitude'],
    ],
    [
      'То же слово – удостоверение личности: dowód osobisty, в разговоре просто dowód. Poproszę dowód – это просьба показать документ.',
      'The same word is an ID card: dowód osobisty, or simply dowód. If a clerk says poproszę dowód, they want your ID, not evidence.',
    ]
  ),
  racja: page(
    [
      'Ma ją ten, kto mówi prawdę. Samo „racja!” znaczy: zgadzam się, tak jest.',
      'Живёт в основном в выражении mieć rację – «быть правым». А само по себе racja! – «точно!».',
      'It mostly lives in mieć rację, “to be right”. On its own, racja! means “true!”.',
    ],
    [
      ['on ma *rację*', 'он прав', 'he’s right'],
      ['*racja*, zapomniałam', 'точно, я забыла', 'true, I forgot'],
      ['nie miał *racji*', 'он был неправ', 'he was wrong'],
      ['każdy ma swoje *racje*', 'у каждого своя правда', 'everybody has their reasons'],
    ],
    [
      [
        '*Racja*, mogliśmy zadzwonić wcześniej. Przepraszamy.',
        'Верно, мы могли позвонить раньше. Извините.',
        'True, we could have called earlier. We’re sorry.',
      ],
      [
        'Klient ma zawsze *rację*, ale nie zawsze ma paragon.',
        'Клиент всегда прав, но чек у него есть не всегда.',
        'The customer is always right, but doesn’t always have the receipt.',
      ],
      [
        'Teodor miał *rację* co do korków, więc przez całą drogę uprzejmie milczał.',
        'Теодор был прав насчёт пробок, поэтому всю дорогу вежливо молчал.',
        'Teodor was right about the traffic, so he politely said nothing the whole way.',
      ],
    ],
    [
      ['mieć *rację*', 'быть правым', 'to be right'],
      ['przyznać komuś *rację*', 'признать чью-то правоту', 'to admit that somebody is right'],
    ],
    [
      'Быть правым – mieć rację, с глаголом mieć, а с отрицанием родительный: nie masz racji. Прилагательное prawy – это «правый» или «порядочный».',
      'To be right is mieć rację, with mieć and not być. After nie it takes the genitive: nie masz racji.',
    ]
  ),
  'pomylić się': page(
    [
      'Zrobić albo powiedzieć coś źle, na przykład źle policzyć lub skręcić nie tam, gdzie trzeba.',
      'Сделать или сказать не то: например, неверно посчитать или свернуть не туда.',
      'To get something wrong, for example to miscount or take the wrong turn.',
    ],
    [
      ['*pomyliłem się* o dwa złote', 'я ошибся на два злотых', 'I was two zlotys out'],
      ['każdy może *się pomylić*', 'каждый может ошибиться', 'anybody can make a mistake'],
      ['chyba *się mylisz*', 'кажется, ты ошибаешься', 'I think you’re wrong'],
      [
        '*pomyliła się* w obliczeniach',
        'она ошиблась в расчётах',
        'she made a mistake in her calculations',
      ],
      ['jeśli się nie *mylę*', 'если не ошибаюсь', 'if I’m not mistaken'],
    ],
    [
      [
        'Policz jeszcze raz, bo przy takiej sumie łatwo *się pomylić*.',
        'Пересчитай ещё раз: с такой суммой легко ошибиться.',
        'Count it again, because it’s easy to make a mistake with a sum like that.',
      ],
      [
        'Kelner *pomylił się* na naszą korzyść, więc dostał większy napiwek.',
        'Официант ошибся в нашу пользу и поэтому получил больше чаевых.',
        'The waiter made a mistake in our favour, so he got a bigger tip.',
      ],
      [
        '*Mylisz się*, jeśli myślisz, że pan Rudek śpi. On pilnuje ciszy.',
        'Ты ошибаешься, если думаешь, что Рудек спит. Он охраняет тишину.',
        'You’re wrong if you think Rudek is asleep. He’s guarding the silence.',
      ],
    ],
    [
      ['*pomylić się* w rachunkach', 'обсчитаться', 'to miscalculate'],
      ['grubo *się mylić*', 'глубоко ошибаться', 'to be badly mistaken'],
    ],
    [
      'Pomylić без się – «перепутать»: pomyliłam piętra. С się – «ошибиться»: pomyliłam się.',
      'Without się it means to mix up: pomyliłam piętra. With się it means to be wrong: pomyliłam się.',
    ]
  ),
  'spodziewać się': page(
    [
      'Myśleć, że coś się stanie: przyjdą goście, spadnie deszcz albo rachunek będzie wysoki.',
      'Думать, что что-то произойдёт: придут гости, пойдёт дождь или счёт будет большим.',
      'To think that something is going to happen: guests, rain or a big bill.',
    ],
    [
      ['*spodziewam się* gości', 'я жду гостей', 'I’m expecting guests'],
      ['kto by *się spodziewał*!', 'кто бы мог подумать!', 'who would have thought it!'],
      ['nie *spodziewaj się* cudów', 'не жди чудес', 'don’t expect miracles'],
      ['*spodziewają się* dziecka', 'они ждут ребёнка', 'they’re expecting a baby'],
    ],
    [
      [
        'W weekend *spodziewamy się* dużych korków przy wyjeździe z miasta.',
        'На выходных мы ожидаем больших пробок на выезде из города.',
        'We’re expecting heavy traffic out of the city at the weekend.',
      ],
      [
        'Zupa była lepsza, niż *się spodziewałem*, więc poprosiłem o przepis i o garnek.',
        'Суп оказался лучше, чем я ожидал, так что я попросил рецепт и кастрюлю.',
        'The soup was better than I’d expected, so I asked for the recipe, and the pot.',
      ],
      [
        'Hydraulik nie *spodziewał się* oklasków, ale na ciepłą wodę czekaliśmy tydzień.',
        'Сантехник не ожидал аплодисментов, но мы ждали горячую воду неделю.',
        'The plumber wasn’t expecting applause, but we’d waited a week for hot water.',
      ],
    ],
    [
      ['*spodziewać się* najgorszego', 'ожидать худшего', 'to expect the worst'],
      ['jak należało *się spodziewać*', 'как и следовало ожидать', 'as was to be expected'],
    ],
    [
      'Ждать автобус на остановке – czekać na autobus. Spodziewać się – рассчитывать, что что-то будет, с родительным: spodziewam się deszczu.',
      'To wait for a bus is czekać na autobus. Spodziewać się is to expect, and it takes the genitive: spodziewam się deszczu.',
    ]
  ),
  przewidzieć: page(
    [
      'Wiedzieć wcześniej, co się stanie, bo wskazują na to fakty albo doświadczenie.',
      'Заранее понять, что случится: подсказывают факты или опыт.',
      'To know in advance what will happen, thanks to facts or experience.',
    ],
    [
      [
        'trudno *przewidzieć* wynik',
        'трудно предсказать результат',
        'it’s hard to predict the result',
      ],
      ['nikt tego nie *przewidział*', 'никто этого не предвидел', 'nobody saw it coming'],
      [
        '*przewidują* ochłodzenie',
        'прогнозируют похолодание',
        'they’re forecasting colder weather',
      ],
      ['kto *przewidzi* przyszłość?', 'кто предскажет будущее?', 'who can predict the future?'],
      [
        'regulamin nie *przewiduje* wyjątków',
        'правила не предусматривают исключений',
        'the rules don’t allow for exceptions',
      ],
    ],
    [
      [
        'Synoptycy *przewidują* mroźną zimę, więc sprawdź kaloryfery już teraz.',
        'Синоптики прогнозируют морозную зиму, так что проверь батареи уже сейчас.',
        'Forecasters are predicting a freezing winter, so check your radiators now.',
      ],
      [
        'Wróżka na targu nie *przewidziała*, że zacznie padać, i zmokły jej karty.',
        'Гадалка на рынке не предвидела, что пойдёт дождь, и карты у неё промокли.',
        'The fortune teller at the market didn’t foresee the rain, and her cards got wet.',
      ],
      [
        'Kto mógł *przewidzieć*, że w poniedziałek rano będzie tu tylu ludzi?',
        'Кто мог предвидеть, что в понедельник утром здесь будет столько народу?',
        'Who could have predicted there’d be so many people here on a Monday morning?',
      ],
    ],
    [
      ['łatwo to *przewidzieć*', 'это легко предугадать', 'it’s easy to predict'],
      ['*przewidzieć* skutki', 'предвидеть последствия', 'to foresee the consequences'],
      [
        'program *przewiduje* zwiedzanie',
        'в программе есть экскурсия',
        'the programme includes sightseeing',
      ],
    ]
  ),
  oczywisty: page(
    [
      'Tak jasny, że nie trzeba go tłumaczyć, choć zwykle i tak ktoś to robi.',
      'Настолько ясный, что и объяснять не надо. Хотя кто-нибудь всё равно объяснит.',
      'So clear that nobody needs to explain it. Somebody usually does anyway.',
    ],
    [
      ['*oczywisty* wybór', 'очевидный выбор', 'an obvious choice'],
      ['to chyba *oczywiste*', 'по-моему, это очевидно', 'I think that’s obvious'],
      ['*oczywista* odpowiedź', 'очевидный ответ', 'the obvious answer'],
      ['z *oczywistych* powodów', 'по понятным причинам', 'for obvious reasons'],
    ],
    [
      [
        'To nie jest takie *oczywiste*, jak się wydaje, więc przeczytaj instrukcję.',
        'Это не так очевидно, как кажется, поэтому прочитай инструкцию.',
        'It’s not as obvious as it seems, so read the instructions.',
      ],
      [
        'Popełnił *oczywisty* błąd: zapytał dwie babcie, czyj bigos jest lepszy.',
        'Он совершил очевидную ошибку: спросил двух бабушек, чей бигос вкуснее.',
        'He made an obvious mistake: he asked two grandmothers whose bigos was better.',
      ],
      [
        'Dla Szarlotki jest *oczywiste*, że gość zostaje na deser.',
        'Для Шарлотки очевидно, что гость остаётся на десерт.',
        'To Szarlotka it’s obvious that a guest stays for dessert.',
      ],
    ],
    [
      ['to *oczywiste*, że', 'очевидно, что', 'it’s obvious that'],
      ['*oczywista* sprawa', 'дело ясное', 'a clear matter'],
    ],
    [
      '«Конечно!» – это oczywiście, наречие. А oczywiste – «очевидно»: to oczywiste.',
      'Oczywiście means “of course”. “Obvious” is oczywisty: to oczywiste, że…',
    ]
  ),
  wpływ: page(
    [
      'Siła, która coś zmienia: czyjś nastrój, plany albo zachowanie.',
      'Сила, которая что-то меняет: настроение, планы или поведение.',
      'The power to change something: a mood, a plan or the way people behave.',
    ],
    [
      ['mieć *wpływ* na decyzję', 'влиять на решение', 'to influence a decision'],
      ['nie mam na to *wpływu*', 'от меня это не зависит', 'I have no say in it'],
      ['pod *wpływem* chwili', 'под влиянием момента', 'on the spur of the moment'],
      ['człowiek z *wpływami*', 'влиятельный человек', 'a person with connections'],
      ['*wpływy* na konto', 'поступления на счёт', 'money coming into an account'],
    ],
    [
      [
        'Światło z telefonu ma zły *wpływ* na sen.',
        'Свет от телефона плохо влияет на сон.',
        'The light from your phone has a bad effect on your sleep.',
      ],
      [
        '„Nie mam *wpływu* na korki” – powiedział kierowca i odwinął kanapkę.',
        '«Пробки от меня не зависят», – сказал водитель и развернул бутерброд.',
        '“I have no influence over the traffic,” said the driver, and unwrapped a sandwich.',
      ],
      [
        'Pod *wpływem* Bociany śpiewa już cały blok, a winda nuci.',
        'Под влиянием Бочаны поёт уже весь дом, а лифт напевает.',
        'Under Bociana’s influence the whole building now sings, and the lift hums.',
      ],
    ],
    [
      ['wywierać *wpływ*', 'оказывать влияние', 'to exert influence'],
      ['zły *wpływ* na zdrowie', 'вредное влияние на здоровье', 'a bad effect on one’s health'],
      ['pod *wpływem* emocji', 'под влиянием эмоций', 'in the heat of the moment'],
    ]
  ),
  'wszystko mi jedno': page(
    [
      'Każda opcja mi pasuje, więc ty wybierz. Powiedziane ze złością brzmi chłodno.',
      'Подойдёт любой вариант, выбирай. Но если сказать это с раздражением, прозвучит холодно.',
      'Any option is fine, you choose. Said in an annoyed voice, it sounds cold: “I couldn’t care less”.',
    ],
    [
      [
        '*wszystko mi jedno*, gdzie usiądziemy',
        'мне всё равно, где сидеть',
        'I don’t mind where we sit',
      ],
      ['było mu *wszystko jedno*', 'ему было всё равно', 'he didn’t care'],
      ['naprawdę *wszystko ci jedno*?', 'тебе правда всё равно?', 'do you really not mind?'],
      ['jest nam *wszystko jedno*', 'нам всё равно', 'we don’t mind'],
    ],
    [
      [
        'Herbata czy kawa? *Wszystko mi jedno*, byle gorące.',
        'Чай или кофе? Мне всё равно, лишь бы горячее.',
        'Tea or coffee? I don’t mind, as long as it’s hot.',
      ],
      [
        'Powiedziała, że jest jej *wszystko jedno*, a potem trzy razy zmieniła stolik.',
        'Она сказала, что ей всё равно, а потом трижды сменила столик.',
        'She said she didn’t mind, and then she changed tables three times.',
      ],
      [
        'Panu Rudkowi jest *wszystko jedno*, jaki mecz oglądamy, byle bez dźwięku.',
        'Рудеку всё равно, какой матч мы смотрим, лишь бы без звука.',
        'Rudek doesn’t mind which match we watch, as long as the sound is off.',
      ],
    ],
    [
      ['jest mi *wszystko jedno*', 'мне всё равно', 'it’s all the same to me'],
      ['*wszystko jedno* kto', 'неважно кто', 'no matter who'],
    ],
    [
      '«Всё равно» в смысле «в любом случае» – i tak: i tak pójdę – всё равно пойду. Wszystko jedno здесь не подходит.',
      '“Anyway” is i tak: i tak pójdę. Wszystko mi jedno only says that it makes no difference to you.',
    ]
  ),
};
