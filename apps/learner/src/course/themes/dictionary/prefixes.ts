import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  przepisać: page(
    [
      'Napisać to samo jeszcze raz w innym miejscu. Lekarz też przepisuje: lek na receptę.',
      'Написать то же самое ещё раз в другом месте. А врач так «выписывает» лекарство.',
      'To write the same thing again somewhere else. It’s also what a doctor does with medicine.',
    ],
    [
      [
        '*przepisać* notatki od koleżanki',
        'переписать конспект у однокурсницы',
        'to copy out a classmate’s notes',
      ],
      ['*przepisz* mi ten adres', 'перепиши мне этот адрес', 'write that address out for me'],
      [
        'lekarz *przepisał* antybiotyk',
        'врач выписал антибиотик',
        'the doctor prescribed an antibiotic',
      ],
      [
        '*przepisuję* numer z wizytówki',
        'переписываю номер с визитки',
        'I’m copying the number from the card',
      ],
      [
        '*przepiszę* to po południu',
        'перепишу это после обеда',
        'I’ll write it out again this afternoon',
      ],
    ],
    [
      [
        'Poproszę lek, który pani doktor *przepisała* mi w zeszłym tygodniu.',
        'Дайте, пожалуйста, лекарство, которое врач выписала мне на прошлой неделе.',
        'I’d like the medicine the doctor prescribed for me last week, please.',
      ],
      [
        'Uczeń *przepisał* wypracowanie z internetu razem z reklamą butów.',
        'Ученик списал сочинение из интернета вместе с рекламой обуви.',
        'The pupil copied an essay off the internet, shoe advert included.',
      ],
      [
        'Babcia *przepisała* na wnuka działkę razem z altaną i długą listą zasad.',
        'Бабушка переписала на внука дачу вместе с беседкой и длинным списком правил.',
        'Grandma signed her garden plot over to her grandson, along with the summer house and a long list of rules.',
      ],
    ],
    [
      ['*przepisać* na czysto', 'переписать начисто', 'to make a clean copy'],
      ['*przepisać* lek', 'выписать лекарство', 'to prescribe a medicine'],
    ],
    [
      '«Выписать лекарство» – przepisać lek, хотя слово похоже на «переписать». Wypisać можно сам рецепт, а ещё пациента из больницы.',
      'For a medicine it’s przepisać lek. Wypisać is for the prescription itself, or for a patient who is going home from hospital.',
    ]
  ),
  dopisać: page(
    [
      'Dodać kilka słów albo cyfr do tego, co już jest napisane.',
      'Добавить к уже написанному ещё пару слов или цифр.',
      'To put a few more words or figures under something already written.',
    ],
    [
      ['*dopisz* mnie do listy', 'впиши меня в список', 'add me to the list'],
      ['*dopisała* jedno zdanie', 'она дописала одно предложение', 'she added one sentence'],
      ['*dopiszę* swój numer', 'я припишу свой номер', 'I’ll add my number'],
      [
        '*dopisywać* uwagi na marginesie',
        'приписывать замечания на полях',
        'to add notes in the margin',
      ],
      ['*dopisali* nas do umowy', 'нас вписали в договор', 'they added us to the contract'],
    ],
    [
      [
        'Czy może mnie pani *dopisać* do listy oczekujących?',
        'Вы можете внести меня в лист ожидания?',
        'Could you add me to the waiting list, please?',
      ],
      [
        'Na dole przepisu Szarlotka *dopisała*: „Masła nigdy za dużo”.',
        'В конце рецепта Шарлотка приписала: «Масла много не бывает».',
        'At the bottom of the recipe Szarlotka added: “There’s no such thing as too much butter.”',
      ],
      [
        'Pogoda nam *dopisała*, więc cały tydzień siedzieliśmy na plaży.',
        'С погодой нам повезло, и мы всю неделю просидели на пляже.',
        'We were lucky with the weather, so we spent the whole week on the beach.',
      ],
    ],
    [
      ['*dopisać* coś ręcznie', 'дописать что-то от руки', 'to add something by hand'],
      ['humor mu *dopisuje*', 'он в хорошем настроении', 'he’s in good spirits'],
    ],
    [
      'Pogoda dopisała – не про письмо: это значит «с погодой повезло». Так же говорят про здоровье и настроение.',
      'Pogoda dopisała has nothing to do with writing: the weather was kind to us. The same goes for health and mood.',
    ]
  ),
  wypisać: page(
    [
      'Pozwolić choremu wrócić ze szpitala do domu albo wybrać coś z tekstu i zapisać osobno. Z „się”: odejść z kursu lub klubu.',
      'Отпустить пациента домой или выбрать что-то из текста и записать отдельно. А с się – уйти с курсов, из клуба.',
      'To send a patient home, or to pick things out of a text and write them down. With się: to leave a course or a club.',
    ],
    [
      ['*wypisać* pacjenta do domu', 'выписать пациента домой', 'to discharge a patient'],
      ['*wypisuję* się z kursu', 'я ухожу с курсов', 'I’m dropping out of the course'],
      ['lekarz *wypisał* receptę', 'врач выписал рецепт', 'the doctor wrote out a prescription'],
      ['*wypisałam* nowe słowa', 'я выписала новые слова', 'I’ve written out the new words'],
      ['długopis się *wypisał*', 'ручка больше не пишет', 'the pen has run out'],
    ],
    [
      [
        'Kiedy mnie *wypiszą*? Nie mam już co czytać.',
        'Когда меня выпишут? Мне уже нечего читать.',
        'When will they discharge me? I’ve run out of things to read.',
      ],
      [
        'Chciałabym *wypisać* dziecko z zajęć dodatkowych od przyszłego miesiąca.',
        'Я хочу забрать ребёнка из кружка со следующего месяца.',
        'I’d like to take my child out of the after-school activities from next month.',
      ],
      [
        'Teodor *wypisał* wszystkie wady i zalety przeprowadzki, a potem rzucił monetą.',
        'Теодор выписал все плюсы и минусы переезда, а потом бросил монетку.',
        'Teodor listed all the pros and cons of moving, and then tossed a coin.',
      ],
    ],
    [
      ['*wypisać* ze szpitala', 'выписать из больницы', 'to discharge from hospital'],
      ['*wypisać* cytaty z książki', 'выписать цитаты из книги', 'to copy quotes out of a book'],
      [
        '*wypisać* się z siłowni',
        'отказаться от абонемента в спортзал',
        'to cancel one’s gym membership',
      ],
    ],
    [
      '«Выписать лекарство» – przepisać lek, а «выписать рецепт» – wypisać receptę. Уйти с курсов или из клуба – wypisać się.',
      'The prescription itself is wypisać receptę, but the medicine is przepisać lek. To leave a course or a club is wypisać się.',
    ]
  ),
  wyrobić: page(
    [
      'Załatwić sobie dokument w urzędzie. Z „się”: skończyć coś na czas.',
      'Получить документ в учреждении. А с się – успеть всё сделать вовремя.',
      'To have an official document made for you. With się it means to finish on time.',
    ],
    [
      ['*wyrobić* sobie paszport', 'оформить себе паспорт', 'to get a passport'],
      ['*wyrobiłam* kartę do biblioteki', 'я оформила читательский билет', 'I got a library card'],
      ['nie *wyrobię* się do piątku', 'я не успею до пятницы', 'I won’t be done by Friday'],
      ['*wyrabiamy* się na czas', 'мы успеваем вовремя', 'we’re on schedule'],
      ['*wyrób* sobie własne zdanie', 'составь собственное мнение', 'form your own opinion'],
    ],
    [
      [
        'Gdzie mogę *wyrobić* dowód dla dziecka i jakie dokumenty są potrzebne?',
        'Где можно оформить удостоверение личности ребёнку и какие нужны документы?',
        'Where can I get an ID card for my child, and what documents do I need?',
      ],
      [
        'Zebranie trwało trzy godziny, a nie *wyrobiliśmy* się nawet z pierwszym punktem.',
        'Собрание шло три часа, а мы не успели разобрать даже первый пункт.',
        'The meeting lasted three hours, and we didn’t even get through the first item.',
      ],
      [
        'Szarlotka *wyrabia* ciasto ręcznie i w tym czasie lepiej jej nie krytykować.',
        'Шарлотка месит тесто руками, и в это время её лучше не критиковать.',
        'Szarlotka kneads the dough by hand, and it’s best not to criticise her while she’s at it.',
      ],
    ],
    [
      ['*wyrobić* dowód osobisty', 'оформить удостоверение личности', 'to get an ID card'],
      ['*wyrobić* się w terminie', 'уложиться в срок', 'to finish by the deadline'],
      ['*wyrobić* sobie opinię', 'составить мнение', 'to form an opinion'],
    ],
    [
      'Без się – про документ, с się – про время: nie wyrobię się значит «не успею». Так говорят в обычном разговоре.',
      'Without się it’s about documents, with się about time: nie wyrobię się means “I won’t manage in time”, and it’s informal.',
    ]
  ),
  dorobić: page(
    [
      'Zarobić trochę więcej obok zwykłej pracy. Albo zrobić jeszcze jedną sztukę, na przykład klucz.',
      'Заработать немного сверх основной работы. Или сделать ещё одну штуку, например запасной ключ.',
      'To earn a bit on top of your normal job, or to make one more of something, such as a spare key.',
    ],
    [
      ['*dorabiać* po godzinach', 'подрабатывать после работы', 'to earn extra after hours'],
      [
        '*dorobił* sobie na wakacje',
        'он подзаработал себе на отпуск',
        'he earned some extra money for his holiday',
      ],
      [
        '*dorabiała* lekcjami angielskiego',
        'она подрабатывала уроками английского',
        'she made extra money teaching English',
      ],
      [
        'jutro *dorobimy* drugi klucz',
        'завтра сделаем второй ключ',
        'we’ll get a second key made tomorrow',
      ],
      ['*dorabiam* jako tłumaczka', 'я подрабатываю переводчицей', 'I do translations on the side'],
    ],
    [
      [
        'Gdzie tu można *dorobić* klucz do skrzynki na listy?',
        'Где здесь можно сделать дубликат ключа от почтового ящика?',
        'Where can I get a letterbox key copied around here?',
      ],
      [
        'Na studiach *dorabiałam* w kinie i do dziś znam na pamięć trzy filmy o pingwinach.',
        'В студенческие годы я подрабатывала в кинотеатре и до сих пор знаю наизусть три фильма про пингвинов.',
        'As a student I had a side job at a cinema, and I still know three films about penguins by heart.',
      ],
      [
        'Dzejson *dorobił* się własnego salonu, a zaczynał od strzyżenia kolegów w kuchni.',
        'Джейсон обзавёлся собственным салоном, а начинал со стрижки приятелей на кухне.',
        'Dzejson has worked his way up to his own salon, and he started out cutting friends’ hair in the kitchen.',
      ],
    ],
    [
      ['*dorobić* klucz', 'сделать дубликат ключа', 'to have a key copied'],
      ['*dorabiać* do pensji', 'подрабатывать в дополнение к зарплате', 'to top up your salary'],
      ['*dorobić* się majątku', 'сколотить состояние', 'to make a fortune'],
    ],
    [
      'Zarobić – просто «заработать», dorobić – немного сверх основного. А dorobić się czegoś – нажить что-то своим трудом.',
      'Zarobić is simply to earn, dorobić is to earn a little on top. Dorobić się czegoś is to gain something through years of work.',
    ]
  ),
  przerobić: page(
    [
      'Zmienić jedną rzecz w drugą. W szkole: przejść jakiś temat na lekcjach.',
      'Сделать из одной вещи другую. А в школе – пройти тему.',
      'To turn one thing into another. At school: to cover a topic.',
    ],
    [
      [
        '*przerobić* garaż na biuro',
        'переделать гараж в офис',
        'to convert a garage into an office',
      ],
      [
        'krawcowa *przerobiła* sukienkę',
        'портниха перешила платье',
        'the dressmaker altered the dress',
      ],
      ['*przerabiamy* teraz ułamki', 'мы сейчас проходим дроби', 'we’re doing fractions now'],
      ['*przerobię* ten tekst', 'я переделаю этот текст', 'I’ll rework this text'],
    ],
    [
      [
        'Do egzaminu musimy *przerobić* jeszcze cztery rozdziały.',
        'До экзамена нам надо пройти ещё четыре главы.',
        'We still have four chapters to cover before the exam.',
      ],
      [
        'Ta marynarka jest po dziadku. Czy da się ją *przerobić* na mnie?',
        'Этот пиджак достался мне от дедушки. Можно перешить его на меня?',
        'This jacket was my grandfather’s. Can it be altered to fit me?',
      ],
      [
        '„Od jutra dieta”? To już *przerabialiśmy*, i to w każdy poniedziałek.',
        '«С завтрашнего дня – диета»? Это мы уже проходили, причём каждый понедельник.',
        '“The diet starts tomorrow”? We’ve been through that before, every Monday in fact.',
      ],
    ],
    [
      ['*przerobić* materiał', 'пройти материал', 'to cover the material'],
      [
        '*przerobić* strych na mieszkanie',
        'переделать чердак в квартиру',
        'to convert an attic into a flat',
      ],
    ],
    [
      '«Переделать в офис» – przerobić na biuro: na и винительный. А «проходить тему» в школе – przerabiać temat, не przechodzić.',
      'The result takes na with the accusative: przerobić garaż na biuro. At school przerabiać temat means to cover a topic.',
    ]
  ),
  odrobić: page(
    [
      'Zrobić zadanie domowe. Albo zrobić później to, czego nie udało się zrobić na czas.',
      'Сделать домашнее задание. Или сделать потом то, что не получилось вовремя.',
      'To do your homework, or to do later what you didn’t manage to do on time.',
    ],
    [
      ['*odrobić* lekcje', 'сделать уроки', 'to do your homework'],
      ['*odrabiam* zaległości', 'навёрстываю упущенное', 'I’m catching up'],
      ['*odrobimy* to w sobotę', 'отработаем это в субботу', 'we’ll make it up on Saturday'],
      ['drużyna *odrobiła* straty', 'команда отыгралась', 'the team came back from behind'],
      ['najpierw *odrób* matematykę', 'сначала сделай математику', 'do your maths first'],
    ],
    [
      [
        'Jeden wolny piątek *odrabiamy* w dwie soboty, więc nie wiem, kto tu wygrał.',
        'Одну свободную пятницу мы отрабатываем в две субботы, так что непонятно, кто тут выиграл.',
        'We’re working two Saturdays to make up for one free Friday, so I’m not sure who won.',
      ],
      [
        'Byłam tydzień na zwolnieniu i teraz *odrabiam* zaległości.',
        'Я неделю была на больничном и теперь разбираю накопившееся.',
        'I was off sick for a week and now I’m catching up.',
      ],
      [
        'Tata pomógł mi *odrobić* lekcje i razem dostaliśmy trójkę.',
        'Папа помог мне с уроками, и мы вместе получили тройку.',
        'Dad helped me with my homework, and together we got a C.',
      ],
    ],
    [
      ['*odrobić* zadanie domowe', 'сделать домашнее задание', 'to do one’s homework'],
      ['*odrobić* zajęcia', 'отработать пропущенное занятие', 'to make up a missed class'],
    ],
    [
      '«Делать уроки» дома – обычно odrabiać lekcje. А mieć lekcje – это «иметь уроки» в школе.',
      'Lekcje here means homework: odrabiać lekcje is to do it, while mieć lekcje is to have classes.',
    ]
  ),
  podrobić: page(
    [
      'Zrobić fałszywą rzecz, która wygląda jak prawdziwa: banknot, podpis, torebkę znanej marki.',
      'Сделать фальшивку, которая выглядит как настоящая вещь: купюру, подпись, сумку известной марки.',
      'To make a false thing that looks like the real one: a banknote, a signature, a designer bag.',
    ],
    [
      ['*podrobić* dokument', 'подделать документ', 'to forge a document'],
      ['ktoś *podrobił* bilety', 'кто-то подделал билеты', 'somebody forged the tickets'],
      ['*podrabiają* znane marki', 'они подделывают известные марки', 'they fake famous brands'],
      ['tego nie *podrobisz*', 'такое не подделаешь', 'you can’t fake that'],
    ],
    [
      [
        'Nowe banknoty trudniej *podrobić*, bo mają więcej zabezpieczeń.',
        'Новые банкноты труднее подделать: у них больше степеней защиты.',
        'The new banknotes are harder to forge because they have more security features.',
      ],
      [
        'W wiadomościach mówili o firmie, która *podrabiała* perfumy.',
        'В новостях говорили о фирме, которая подделывала духи.',
        'There was a story on the news about a company that was making fake perfume.',
      ],
      [
        'Smaku babcinego rosołu nie da się *podrobić*. Próbowały już trzy synowe.',
        'Вкус бабушкиного бульона не подделаешь. Три невестки уже пробовали.',
        'You can’t fake the taste of Grandma’s broth. Three daughters-in-law have tried.',
      ],
    ],
    [
      ['*podrobić* czyjś podpis', 'подделать чью-то подпись', 'to forge somebody’s signature'],
      ['*podrabiać* pieniądze', 'подделывать деньги', 'to counterfeit money'],
    ],
    [
      '«Подработать» – это dorobić, а не podrobić. Подделка – podróbka, фальшивые деньги – fałszywe pieniądze.',
      'Don’t mix it up with dorobić, to earn something on the side. The fake itself is a podróbka.',
    ]
  ),
  nastawić: page(
    [
      'Ustawić urządzenie tak, jak trzeba, albo postawić garnek na kuchence i włączyć gaz.',
      'Выставить на приборе нужное время или громкость, а ещё – поставить вариться суп или чайник.',
      'To set a device the way you want it, or to put a pot on the stove to cook.',
    ],
    [
      ['*nastawić* budzik na siódmą', 'поставить будильник на семь', 'to set the alarm for seven'],
      ['*nastaw* wodę na herbatę', 'поставь чайник', 'put the kettle on'],
      ['*nastawiłem* pranie', 'я поставил стирку', 'I’ve put a wash on'],
      [
        '*nastawia* radio na cały głos',
        'он включает радио на полную громкость',
        'he puts the radio on at full volume',
      ],
      ['*nastawiam* się na najgorsze', 'готовлюсь к худшему', 'I’m preparing for the worst'],
    ],
    [
      [
        'Zanim wyjdziesz, *nastaw* zmywarkę, bo nie mamy już czystych kubków.',
        'Перед уходом включи посудомойку, а то у нас не осталось чистых кружек.',
        'Put the dishwasher on before you go, we’ve run out of clean mugs.',
      ],
      [
        'Nie *nastawiaj* się na duży prezent. Na mały też jeszcze nie.',
        'Не рассчитывай на большой подарок. На маленький пока тоже.',
        'Don’t count on a big present. Or on a small one, for now.',
      ],
      [
        'Profesor *nastawił* zegarek według zegara na dworcu, który stoi od maja.',
        'Профессор поставил часы по вокзальным, которые стоят с мая.',
        'The professor set his watch by the station clock, which stopped in May.',
      ],
    ],
    [
      ['*nastawić* pranie', 'поставить стирку', 'to put a wash on'],
      [
        '*nastawić* się na coś',
        'настроиться на что-то',
        'to expect something, to be set on something',
      ],
    ],
    [
      '«Поставить будильник» – nastawić, а не postawić: postawić budzik – это просто поставить его на полку.',
      'Nastawić budzik is to set the alarm. Postawić budzik only means to stand the clock somewhere.',
    ]
  ),
  odstawić: page(
    [
      'Postawić coś z boku, żeby nie przeszkadzało, albo przestać coś jeść, pić czy brać.',
      'Поставить что-то в сторону, чтобы не мешало, или перестать что-то есть, пить, принимать.',
      'To move something out of the way, or to stop eating, drinking or taking it.',
    ],
    [
      ['*odstaw* talerz do zlewu', 'поставь тарелку в раковину', 'put your plate in the sink'],
      ['*odstawiła* słodycze', 'она отказалась от сладкого', 'she has given up sweets'],
      ['*odstawić* garnek z ognia', 'снять кастрюлю с огня', 'to take the pot off the heat'],
      [
        '*odstawię* rower do piwnicy',
        'поставлю велосипед обратно в подвал',
        'I’ll put the bike back in the cellar',
      ],
      [
        'nie *odstawiaj* tego leku',
        'не бросай принимать это лекарство',
        'don’t stop taking this medicine',
      ],
    ],
    [
      [
        'Nie wolno *odstawiać* antybiotyku tylko dlatego, że czujemy się lepiej.',
        'Нельзя бросать антибиотик только потому, что стало лучше.',
        'You mustn’t stop taking an antibiotic just because you feel better.',
      ],
      [
        'Proszę *odstawić* wózek na miejsce, moneta sama wyskoczy.',
        'Поставьте тележку на место, монетка выскочит сама.',
        'Please put the trolley back, and the coin will pop out by itself.',
      ],
      [
        'Teodor *odstawił* cukier i teraz patrzy na sernik jak na byłą dziewczynę.',
        'Теодор отказался от сахара и теперь смотрит на чизкейк как на бывшую.',
        'Teodor has given up sugar, and now he looks at cheesecake as if it were an ex-girlfriend.',
      ],
    ],
    [
      ['*odstawić* lek', 'прекратить приём лекарства', 'to come off a drug'],
      ['*odstawić* na bok', 'отставить в сторону', 'to put aside'],
    ],
    [
      'Odstawić – то, что стоит: чашку, велосипед. То, что лежит, например книгу или телефон, – odłożyć.',
      'Odstawić is for things that stand, like a cup or a bike. For things that lie flat, like a book or a phone, it’s odłożyć.',
    ]
  ),
  donieść: page(
    [
      'Przynieść jeszcze trochę, bo jest za mało. Albo powiedzieć szefowi czy policji, co robią inni.',
      'Принести ещё, потому что не хватает. Или сообщить начальству, что делают другие.',
      'To fetch some more because there isn’t enough. Or to tell the boss what other people are up to.',
    ],
    [
      ['*donieś* jeszcze dwa talerze', 'принеси ещё две тарелки', 'bring two more plates'],
      [
        '*doniosę* zaświadczenie jutro',
        'донесу справку завтра',
        'I’ll bring the certificate tomorrow',
      ],
      [
        'ktoś *doniósł* na nas szefowi',
        'кто-то донёс на нас начальнику',
        'somebody told the boss on us',
      ],
      ['gazety *donoszą* o strajku', 'газеты сообщают о забастовке', 'the papers report a strike'],
      [
        '*donieść* brakujące zdjęcie',
        'донести недостающую фотографию',
        'to bring in the missing photo',
      ],
    ],
    [
      [
        'Wniosek przyjmę dzisiaj, a zdjęcie może pani *donieść* w przyszłym tygodniu.',
        'Заявление я приму сегодня, а фотографию можете донести на следующей неделе.',
        'I’ll take the application today, and you can bring in the photo next week.',
      ],
      [
        'Młodszy brat *doniósł* mamie, że zjadłem tort. O swoim kawałku nie wspomniał.',
        'Младший брат донёс маме, что я съел торт. О своём куске он умолчал.',
        'My little brother told Mum I’d eaten the cake. He didn’t mention his own slice.',
      ],
      [
        'Media *donoszą*, że jutro w całym kraju będzie padał śnieg.',
        'СМИ сообщают, что завтра по всей стране пойдёт снег.',
        'The media report that it will snow all over the country tomorrow.',
      ],
    ],
    [
      ['*donieść* dokumenty', 'донести документы', 'to hand in documents later'],
      ['*donieść* na kogoś', 'донести на кого-то', 'to inform on somebody'],
      ['jak *donosi* prasa', 'как сообщает пресса', 'according to the press'],
    ],
    [
      'На кого – na и винительный: donieść na kolegę. А в новостях media donoszą звучит нейтрально: просто «сообщают».',
      'Donieść na kolegę is to tell on a colleague, but media donoszą in the news is neutral: the media report.',
    ]
  ),
  unieść: page(
    [
      'Podnieść coś trochę do góry i trzymać. Nie unieść: nie mieć dość siły, bo coś jest za ciężkie.',
      'Приподнять и держать на весу. А с nie – когда не хватает сил: слишком тяжело.',
      'To raise something a little and hold it there. With nie: you’re not strong enough to carry it.',
    ],
    [
      ['nie *uniosę* tej walizki', 'мне не поднять этот чемодан', 'I can’t lift this suitcase'],
      ['*uniósł* rękę', 'он поднял руку', 'he raised his hand'],
      ['z trudem *unieść* karton', 'с трудом приподнять коробку', 'to lift a box with difficulty'],
      [
        'balon *unosi* się nad miastem',
        'воздушный шар парит над городом',
        'a balloon is floating above the city',
      ],
      ['*unieś* głowę', 'подними голову', 'lift your head'],
    ],
    [
      [
        'Ile kilogramów *uniesie* ta półka?',
        'Сколько килограммов выдержит эта полка?',
        'How many kilos will this shelf hold?',
      ],
      [
        'Nie *unoś* się tak, to tylko gra planszowa.',
        'Не кипятись, это всего лишь настольная игра.',
        'Don’t get so worked up, it’s only a board game.',
      ],
      [
        'Kiedy podano rachunek, tata *uniósł* brwi, a mama sięgnęła po torebkę.',
        'Когда принесли счёт, папа поднял брови, а мама потянулась за сумочкой.',
        'When the bill came, Dad raised his eyebrows and Mum reached for her handbag.',
      ],
    ],
    [
      ['*unieść* ciężar', 'поднять тяжесть', 'to lift a weight'],
      ['*unosić* się w powietrzu', 'висеть в воздухе', 'to hang in the air'],
    ],
    [
      'Unieść – не «унести»: это движение вверх, а не прочь. «Унести» – zabrać или wynieść.',
      'Unieść goes upwards, not away: to carry something off is zabrać or wynieść.',
    ]
  ),
  dołożyć: page(
    [
      'Położyć jeszcze trochę tam, gdzie już coś jest: na talerz, do ognia, do wspólnego prezentu.',
      'Положить ещё немного туда, где уже что-то есть: на тарелку, в огонь, в общую сумму на подарок.',
      'To put a bit more where there’s some already: on a plate, on the fire, into the money for a present.',
    ],
    [
      ['*dołożyć* drewna do ognia', 'подложить дров в огонь', 'to put more wood on the fire'],
      ['*dołożę* ci ziemniaków', 'положу тебе ещё картошки', 'I’ll give you some more potatoes'],
      [
        'rodzice *dołożyli* nam do mieszkania',
        'родители добавили нам на квартиру',
        'our parents chipped in for our flat',
      ],
      ['*dołóż* pięć złotych', 'добавь пять злотых', 'add five zlotys'],
      [
        'szef *dokłada* mi obowiązków',
        'начальник добавляет мне обязанностей',
        'my boss keeps giving me more to do',
      ],
    ],
    [
      [
        'Jeśli *dołożymy* po dwadzieścia złotych, starczy na lepszy ekspres do kawy.',
        'Если добавим по двадцать злотых, хватит на кофемашину получше.',
        'If we each put in another twenty zlotys, we’ll have enough for a better coffee machine.',
      ],
      [
        'U babci mówisz „dziękuję, już nie mogę”, a ona *dokłada* dwa kotlety.',
        'У бабушки говоришь «спасибо, больше не могу», а она подкладывает ещё две котлеты.',
        'At Grandma’s you say “thanks, I’m full”, and she gives you two more cutlets.',
      ],
      [
        'Koleżanka odeszła, więc *dołożyli* mi jej klientów. O podwyżce cisza.',
        'Коллега уволилась, и мне добавили её клиентов. О прибавке – ни слова.',
        'A colleague left, so they gave me her clients on top of mine. Not a word about a raise.',
      ],
    ],
    [
      ['*dołożyć* starań', 'приложить старания', 'to make an effort'],
      ['*dołożyć* się do prezentu', 'скинуться на подарок', 'to chip in for a present'],
    ],
    [
      '«Ещё немного» – в родительном: dołożyć drewna, ziemniaków. В официальных письмах пишут: dołożymy wszelkich starań – «приложим все усилия».',
      '“Some more” goes in the genitive: dołożyć drewna. In formal letters you’ll see dołożymy wszelkich starań, “we’ll make every effort”.',
    ]
  ),
  nałożyć: page(
    [
      'Położyć coś na wierzch: ziemniaki na talerz, krem na twarz, farbę na ścianę.',
      'Положить или нанести сверху: картошку на тарелку, крем на лицо, краску на стену.',
      'To put something on top of something: potatoes on a plate, cream on your face, paint on a wall.',
    ],
    [
      ['*nałożyć* krem na twarz', 'нанести крем на лицо', 'to put cream on your face'],
      ['*nałóż* sobie sałatki', 'положи себе салата', 'help yourself to salad'],
      ['*nałożę* ci kawałek ciasta', 'положу тебе кусок пирога', 'I’ll give you a piece of cake'],
      [
        '*nakładam* drugą warstwę farby',
        'наношу второй слой краски',
        'I’m putting on a second coat of paint',
      ],
      [
        '*nakładała* makijaż w tramwaju',
        'она красилась в трамвае',
        'she was doing her make-up on the tram',
      ],
    ],
    [
      [
        'Częstujcie się, każdy *nakłada* sobie sam.',
        'Угощайтесь, каждый кладёт себе сам.',
        'Help yourselves, everyone serves themselves.',
      ],
      [
        'Siostra *nałożyła* maseczkę z ogórka i musiała jej bronić przed psem.',
        'Сестра сделала маску из огурца, и ей пришлось защищать её от собаки.',
        'My sister put on a cucumber face mask and had to defend it from the dog.',
      ],
      [
        'Najpierw umyj i wysusz łańcuch roweru, potem *nałóż* cienką warstwę oleju.',
        'Сначала вымой и высуши велосипедную цепь, потом нанеси тонкий слой масла.',
        'First wash and dry the bike chain, then put on a thin layer of oil.',
      ],
    ],
    [
      ['*nałożyć* obiad na talerze', 'разложить обед по тарелкам', 'to dish up lunch'],
      ['*nałożyć* karę', 'наложить штраф', 'to impose a fine'],
    ],
    [
      'Об одежде чаще говорят założyć или włożyć: założyć kurtkę. Nałożyć – прежде всего про крем, краску и еду на тарелке.',
      'For clothes the usual verbs are założyć and włożyć: założyć kurtkę. Nałożyć is mostly for cream, paint and food on a plate.',
    ]
  ),
  dopytać: page(
    [
      'Zadać jeszcze jedno pytanie, bo coś nie jest do końca jasne.',
      'Задать ещё один вопрос, когда что-то осталось неясным.',
      'To put one more question because something isn’t quite clear yet.',
    ],
    [
      ['muszę *dopytać* w banku', 'мне надо уточнить в банке', 'I need to check with the bank'],
      ['*dopytam* i oddzwonię', 'уточню и перезвоню', 'I’ll ask and call you back'],
      ['*dopytaj* o cenę', 'уточни цену', 'ask about the price'],
      ['dzieci ciągle *dopytują*', 'дети всё время задают вопросы', 'the children keep asking'],
      [
        '*dopytywała* się o szczegóły',
        'она всё выспрашивала подробности',
        'she kept asking for details',
      ],
    ],
    [
      [
        'Chciałbym jeszcze *dopytać*, czy śniadanie jest w cenie.',
        'Хочу ещё уточнить, входит ли завтрак в стоимость.',
        'I’d just like to check whether breakfast is included.',
      ],
      [
        'Syn *dopytuje*, skąd się biorą dzieci, więc włączyłem mu film o kosmosie.',
        'Сын всё допытывается, откуда берутся дети, так что я включил ему фильм о космосе.',
        'My son keeps asking where babies come from, so I put on a film about space for him.',
      ],
      [
        'Nie wstydź się *dopytać*, jeśli czegoś nie rozumiesz.',
        'Не стесняйся переспросить, если что-то непонятно.',
        'Don’t be shy about asking if there’s something you don’t understand.',
      ],
    ],
    [
      ['*dopytać* o szczegóły', 'уточнить детали', 'to ask about the details'],
      ['*dopytać* lekarza', 'уточнить у врача', 'to check with the doctor'],
    ],
    [
      '«Уточнить у кого» – без предлога, в винительном: dopytać lekarza. О чём – o и тоже винительный: o cenę, а не o cenie.',
      'Nothing stands before the person: dopytać lekarza. What you ask about takes o with the accusative: o cenę, not o cenie.',
    ]
  ),
  wypytać: page(
    [
      'Zadać komuś dużo pytań, żeby dowiedzieć się wszystkiego, czasem aż za dużo.',
      'Задать кучу вопросов, чтобы узнать всё до мелочей, иногда даже лишнее.',
      'To put a lot of questions to somebody until you know everything, sometimes a bit too much.',
    ],
    [
      [
        '*wypytać* kogoś o plany',
        'расспросить кого-то о планах',
        'to ask somebody all about their plans',
      ],
      ['*wypytała* mnie o pracę', 'она расспросила меня о работе', 'she asked me all about my job'],
      [
        'nie *wypytuj* jej o rozwód',
        'не расспрашивай её о разводе',
        'don’t question her about the divorce',
      ],
      ['*wypytam* go jutro', 'завтра я его расспрошу', 'I’ll ask him all about it tomorrow'],
      [
        'policja *wypytywała* mieszkańców',
        'полиция расспрашивала жильцов',
        'the police were questioning the residents',
      ],
    ],
    [
      [
        'Przed zakupem auta warto *wypytać* sprzedawcę o wszystkie naprawy.',
        'Перед покупкой машины стоит расспросить продавца обо всех ремонтах.',
        'Before buying a car, it’s worth asking the seller about every repair.',
      ],
      [
        'Wróciłam z randki, a mama *wypytywała* mnie dłużej, niż ta randka trwała.',
        'Я вернулась со свидания, и мама расспрашивала меня дольше, чем оно длилось.',
        'I came back from a date, and Mum questioned me for longer than the date had lasted.',
      ],
      [
        'Właściciel *wypytał* nas o pracę i zwierzęta, ale o cieknącym dachu powiedział dopiero po podpisaniu umowy.',
        'Хозяин расспросил нас о работе и животных, а про протекающую крышу сказал только после подписания договора.',
        'The landlord asked us all about our jobs and pets, but only mentioned the leaking roof after we’d signed.',
      ],
    ],
    [
      ['*wypytać* o szczegóły', 'расспросить о подробностях', 'to ask for all the details'],
      [
        '*wypytywać* kogoś o rodzinę',
        'расспрашивать кого-то о семье',
        'to question somebody about their family',
      ],
    ],
    [
      'Кого – сразу в винительном: wypytać kolegę, без u. О чём – o и тоже винительный: o pracę, а не o pracy.',
      'The person stands in the accusative with no preposition, and the topic takes o with the accusative: wypytać kolegę o pracę.',
    ]
  ),
  'rozmyślić się': page(
    [
      'Zmienić zdanie i nie zrobić tego, co się planowało.',
      'Изменить решение и не делать того, что было в планах.',
      'To decide not to do what you had planned after all.',
    ],
    [
      ['można jeszcze *się rozmyślić*', 'ещё можно передумать', 'you can still change your mind'],
      [
        '*rozmyśliłam się*, nie jadę',
        'я передумала, не еду',
        'I’ve changed my mind, I’m not going',
      ],
      ['a jeśli on *się rozmyśli*?', 'а если он передумает?', 'what if he changes his mind?'],
      ['klienci *się rozmyślili*', 'клиенты передумали', 'the customers changed their minds'],
    ],
    [
      [
        'Mieliśmy kupić to mieszkanie, ale właściciel *się rozmyślił*.',
        'Мы собирались купить эту квартиру, но хозяин передумал.',
        'We were going to buy that flat, but the owner changed his mind.',
      ],
      [
        'Weź ten ostatni kawałek pizzy, zanim *się rozmyślę*.',
        'Бери последний кусок пиццы, пока я не передумаю.',
        'Take the last slice of pizza before I change my mind.',
      ],
      [
        'Bociana trzy razy żegnała się ze sceną i trzy razy *się rozmyśliła*.',
        'Бочана трижды прощалась со сценой и трижды передумывала.',
        'Bociana has said farewell to the stage three times and changed her mind three times.',
      ],
    ],
    [
      [
        '*rozmyślić się* w ostatniej chwili',
        'передумать в последнюю минуту',
        'to change one’s mind at the last minute',
      ],
      [
        '*rozmyślić się* co do wyjazdu',
        'передумать насчёт поездки',
        'to change one’s mind about the trip',
      ],
    ],
    [
      'Rozmyślać без się – «размышлять», przemyśleć – «обдумать». И только rozmyślić się – «передумать».',
      'Rozmyślać without się is to ponder, przemyśleć is to think something through. Only rozmyślić się is to change your mind.',
    ]
  ),
  'zamyślić się': page(
    [
      'Myśleć o czymś tak mocno, że nie widzi się i nie słyszy, co się dzieje dookoła.',
      'Думать о чём-то так, что уже не замечаешь, что происходит вокруг.',
      'To be so deep in your own head that you don’t notice what’s going on around you.',
    ],
    [
      ['*zamyśliłem się* na chwilę', 'я на минуту задумался', 'I was lost in thought for a moment'],
      [
        '*zamyśliła się* przy oknie',
        'она задумалась у окна',
        'she was lost in thought by the window',
      ],
      [
        'łatwo *się zamyślić* w pociągu',
        'в поезде легко задуматься',
        'it’s easy to get lost in thought on a train',
      ],
      ['oboje *się zamyślili*', 'оба задумались', 'they were both lost in thought'],
      [
        'jeśli *się zamyślę*, zawołaj mnie',
        'если я задумаюсь, окликни меня',
        'if I drift off, call me',
      ],
    ],
    [
      [
        '*Zamyśliłam się* i wysiadłam o dwa przystanki za daleko.',
        'Я задумалась и проехала лишние две остановки.',
        'I was lost in thought and got off two stops too late.',
      ],
      [
        'Profesor *zamyślił się* przed przejściem i przepuścił już trzy zielone światła.',
        'Профессор задумался перед переходом и пропустил уже три зелёных.',
        'The professor got lost in thought at the crossing and has already missed three green lights.',
      ],
      [
        'Po jej pytaniu wszyscy *się zamyślili* i w sali zrobiło się cicho.',
        'После её вопроса все задумались, и в зале стало тихо.',
        'After her question everyone was deep in thought and the room went quiet.',
      ],
    ],
    [
      ['*zamyślić się* nad życiem', 'задуматься о жизни', 'to fall to thinking about life'],
      ['głęboko *się zamyślić*', 'глубоко задуматься', 'to be deep in thought'],
    ],
    [
      '«Задуматься над предложением» – zastanowić się nad ofertą. Zamyślić się – это уйти в мысли и ничего вокруг не замечать.',
      'To consider an offer is zastanowić się. Zamyślić się is to drift away in your thoughts.',
    ]
  ),
  przeczekać: page(
    [
      'Poczekać w spokojnym miejscu, aż coś złego się skończy: burza, upał, kłótnia.',
      'Побыть в укрытии, пока не кончится что-то неприятное: гроза, жара, ссора.',
      'To stay somewhere safe until something bad is over: a storm, the heat, a quarrel.',
    ],
    [
      [
        '*przeczekać* burzę w schronisku',
        'переждать грозу в горном приюте',
        'to wait out the storm in a mountain hut',
      ],
      [
        '*przeczekamy* największy upał',
        'переждём самую жару',
        'we’ll wait until the worst heat is over',
      ],
      ['*przeczekał* trudne czasy', 'он переждал трудные времена', 'he sat out the hard times'],
      [
        '*przeczekaj* korki w biurze',
        'пережди пробки в офисе',
        'sit out the rush hour at the office',
      ],
    ],
    [
      [
        'Nie jedź teraz, *przeczekaj* tę mgłę u nas.',
        'Не езжай сейчас, пережди туман у нас.',
        'Don’t drive now, stay with us until the fog clears.',
      ],
      [
        '*Przeczekaliśmy* remont u teściów. Następny zrobimy dużo szybciej.',
        'Мы переждали ремонт у тёщи с тестем. Следующий сделаем гораздо быстрее.',
        'We sat out the renovation at my in-laws’. We’ll do the next one much faster.',
      ],
      [
        'Kiedy szef krzyczy, Teodor liczy do stu i próbuje to *przeczekać*.',
        'Когда начальник кричит, Теодор считает до ста и старается это переждать.',
        'When the boss shouts, Teodor counts to a hundred and tries to wait it out.',
      ],
    ],
    [
      ['*przeczekać* deszcz', 'переждать дождь', 'to wait for the rain to stop'],
      ['*przeczekać* kryzys', 'переждать кризис', 'to sit out a crisis'],
    ],
    [
      'Przeczekać – что-то плохое и без na: przeczekać burzę. А того, что должно прийти, ждут с na: czekać na wiosnę.',
      'It takes the accusative without na: przeczekać burzę. What you want to come takes na: czekać na wiosnę.',
    ]
  ),
  odczekać: page(
    [
      'Poczekać dokładnie tyle, ile trzeba, zanim zrobi się następny krok.',
      'Подождать ровно столько, сколько нужно, прежде чем делать следующий шаг.',
      'To let exactly as much time pass as needed before the next step.',
    ],
    [
      ['*odczekać* pięć minut', 'выждать пять минут', 'to wait five minutes'],
      [
        '*odczekaj* chwilę i spróbuj znowu',
        'подожди немного и попробуй снова',
        'wait a moment and try again',
      ],
      ['*odczekał* swoje w kolejce', 'он своё в очереди отстоял', 'he did his time in the queue'],
      [
        '*odczekamy*, aż klej wyschnie',
        'подождём, пока клей высохнет',
        'we’ll wait for the glue to dry',
      ],
    ],
    [
      [
        'Po obiedzie *odczekaj* godzinę, zanim pójdziesz biegać.',
        'После обеда подожди час, прежде чем идти на пробежку.',
        'Wait an hour after lunch before you go for a run.',
      ],
      [
        'Ciasto jest gotowe, ale trzeba *odczekać* kwadrans, zanim się je pokroi. To najdłuższy kwadrans tygodnia.',
        'Пирог готов, но надо выждать четверть часа, прежде чем его резать. Это самые длинные четверть часа за неделю.',
        'The cake is ready, but you have to wait a quarter of an hour before cutting it. It’s the longest quarter of an hour of the week.',
      ],
      [
        '*Odczekałem* z odpowiedzią trzy godziny, żeby wyglądać na zajętego człowieka.',
        'Я выждал с ответом три часа, чтобы сойти за занятого человека.',
        'I waited three hours before replying so as to look like a busy man.',
      ],
    ],
    [
      ['*odczekać* chwilę', 'немного выждать', 'to wait a moment'],
      ['*odczekać* kilka dni', 'выждать несколько дней', 'to wait a few days'],
    ],
    [
      'После odczekać стоит время, а не то, чего ждут: odczekać godzinę, но czekać na autobus.',
      'What follows is a length of time, not the thing you’re waiting for: odczekać godzinę, but czekać na autobus.',
    ]
  ),
  'wygadać się': page(
    [
      'Powiedzieć sekret przez przypadek. Albo opowiedzieć komuś o swoich kłopotach i poczuć ulgę.',
      'Случайно выдать секрет. Или рассказать кому-то о своих бедах, чтобы стало легче.',
      'To give away a secret by accident, or to tell somebody all your troubles and feel better.',
    ],
    [
      ['nie *wygadaj się* przed mamą', 'не проболтайся маме', 'don’t let it slip in front of Mum'],
      ['on zawsze *się wygada*', 'он вечно проболтается', 'he always lets it slip'],
      [
        '*wygadałam się* przed szefem',
        'я проболталась начальнику',
        'I let it slip in front of the boss',
      ],
      ['muszę *się wygadać*', 'мне надо выговориться', 'I need to talk to somebody'],
      [
        '*wygadał się* i od razu mu lepiej',
        'он выговорился, и ему сразу легче',
        'he got it off his chest and feels better already',
      ],
    ],
    [
      [
        'Jeśli chcesz *się wygadać*, zadzwoń, nawet późno w nocy.',
        'Если захочется выговориться, звони, хоть поздно ночью.',
        'If you need somebody to talk to, call me, even late at night.',
      ],
      [
        'Kto *się wygadał*, że w piątek kończymy o trzynastej? Wie już nawet szef.',
        'Кто проболтался, что в пятницу мы заканчиваем в час? Знает уже даже начальник.',
        'Who let slip that we finish at one on Friday? Even the boss knows now.',
      ],
      [
        'Dzieci *się wygadały*, że tata płakał na bajce o słoniu.',
        'Дети проболтались, что папа плакал над мультиком про слона.',
        'The children let slip that Dad had cried at a cartoon about an elephant.',
      ],
    ],
    [
      ['*wygadać się* przed kimś', 'проболтаться кому-то', 'to let it slip to somebody'],
      ['*wygadać się* przyjaciółce', 'излить душу подруге', 'to pour your heart out to a friend'],
    ],
    [
      'Проболтаться маме – przed mamą. Слово разговорное: в сочинении или письме лучше zdradzić tajemnicę.',
      'To let it slip to Mum is wygadać się przed mamą. It’s informal: in an essay or a letter write zdradzić tajemnicę.',
    ]
  ),
  zagadać: page(
    [
      'Zacząć rozmowę z kimś, kogo się nie zna albo zna słabo.',
      'Начать разговор с незнакомым или малознакомым человеком.',
      'To strike up a conversation with somebody you don’t know, or hardly know.',
    ],
    [
      [
        '*zagadać* do kogoś w pociągu',
        'заговорить с кем-то в поезде',
        'to start talking to somebody on a train',
      ],
      [
        '*zagadał* do mnie po polsku',
        'он заговорил со мной по-польски',
        'he started talking to me in Polish',
      ],
      [
        '*zagadaj* do niego na przerwie',
        'заговори с ним на перемене',
        'start a chat with him at break',
      ],
      [
        'ona chętnie *zagaduje* klientów',
        'она охотно заговаривает с клиентами',
        'she likes chatting to customers',
      ],
      [
        'ja go *zagadam*, a ty uciekaj',
        'я его заболтаю, а ты беги',
        'I’ll keep him talking, and you run',
      ],
    ],
    [
      [
        'Jak *zagadać* do ludzi na imprezie, na której nikogo nie znam?',
        'Как заговорить с людьми на вечеринке, где никого не знаешь?',
        'How do I start talking to people at a party where I don’t know anyone?',
      ],
      [
        'Starsza pani *zagadała* do mnie na przystanku i teraz znam historię całej dzielnicy.',
        'Пожилая дама заговорила со мной на остановке, и теперь я знаю историю всего района.',
        'An elderly lady got talking to me at the bus stop, and now I know the history of the whole neighbourhood.',
      ],
      [
        'Dzejson tak *zagadał* klienta, że obciął mu o pięć centymetrów za dużo.',
        'Джейсон так заболтал клиента, что состриг ему на пять сантиметров больше, чем надо.',
        'Dzejson kept the customer talking so well that he cut off five centimetres too much.',
      ],
    ],
    [
      ['*zagadać* do kogoś', 'заговорить с кем-то', 'to start talking to somebody'],
      [
        '*zagadać* się przy kawie',
        'заболтаться за кофе',
        'to lose track of time chatting over coffee',
      ],
    ],
    [
      'Заговорить с кем-то – zagadać do kogoś: do и родительный. А zagadać kogoś – заболтать, отвлечь. Оба слова разговорные.',
      'Zagadać do kogoś is to start a chat with somebody, zagadać kogoś is to distract them with talk. Both are informal.',
    ]
  ),
  'przespać się': page(
    [
      'Pospać trochę, żeby odpocząć. „Prześpij się z tym” znaczy: daj sobie czas do jutra.',
      'Немного отдохнуть во сне. А prześpij się z tym – совет не спешить с решением: утро вечера мудренее.',
      'To rest for a while with your eyes shut. “Prześpij się z tym” is advice: sleep on it and decide tomorrow.',
    ],
    [
      ['muszę *się przespać*', 'мне надо поспать', 'I need some sleep'],
      ['*prześpij się* godzinkę', 'поспи часок', 'have an hour’s sleep'],
      ['*prześpię się* z tą decyzją', 'отложу решение до утра', 'I’ll sleep on this decision'],
      ['*przespał się* w autobusie', 'он поспал в автобусе', 'he had a nap on the bus'],
      ['*przespali się* po podróży', 'они поспали с дороги', 'they had a sleep after the journey'],
    ],
    [
      [
        '*Przespałam się* godzinę po pracy i jestem nowym człowiekiem. Na razie bardzo głodnym.',
        'Я поспала часок после работы и стала новым человеком. Пока что очень голодным.',
        'I had an hour’s sleep after work and I’m a new person. A very hungry one so far.',
      ],
      [
        'Nie siadaj za kierownicą po nocnej zmianie, najpierw *się prześpij*.',
        'Не садись за руль после ночной смены, сначала поспи.',
        'Don’t drive after a night shift, get some sleep first.',
      ],
      [
        'To duży wydatek. Proszę *się przespać* z tą decyzją i wrócić jutro.',
        'Это большая трата. Отложите решение до утра и приходите завтра.',
        'It’s a big expense. Please sleep on it and come back tomorrow.',
      ],
    ],
    [
      ['*przespać się* z decyzją', 'отложить решение до утра', 'to sleep on a decision'],
      ['*przespać się* chwilę', 'немного поспать', 'to get a bit of sleep'],
    ],
    [
      'С решением – «отложить до утра». Но przespać się z kimś – «переспать с кем-то», поэтому следите, что стоит после z.',
      'With a decision it means to sleep on it. With a person, przespać się z kimś, it means to sleep with them, so mind what follows z.',
    ]
  ),
  zaspać: page(
    [
      'Obudzić się za późno i przez to gdzieś nie zdążyć.',
      'Проснуться слишком поздно и из-за этого куда-то не успеть.',
      'To wake up too late and so be late for something.',
    ],
    [
      ['znowu *zaspał*', 'он опять проспал', 'he has overslept again'],
      [
        '*zaspaliśmy* na śniadanie w hotelu',
        'мы проспали завтрак в отеле',
        'we overslept and missed the hotel breakfast',
      ],
      ['nie *zaśpij* jutro', 'не проспи завтра', 'don’t oversleep tomorrow'],
      ['boję się, że *zaśpię*', 'боюсь проспать', 'I’m afraid I’ll oversleep'],
      ['*zaspać* na samolot', 'проспать самолёт', 'to oversleep and miss a flight'],
    ],
    [
      [
        'Przepraszam za spóźnienie, *zaspałem*.',
        'Извините за опоздание, я проспал.',
        'Sorry I’m late, I overslept.',
      ],
      [
        'Jeśli do ósmej nie przyjdę, to znaczy, że *zaspałam* i trzeba dzwonić.',
        'Если к восьми меня не будет, значит, я проспала и надо звонить.',
        'If I’m not there by eight, it means I’ve overslept and you need to ring me.',
      ],
      [
        'Teodor *zaspał* raz w życiu i ma to zapisane w kalendarzu.',
        'Теодор проспал один раз в жизни, и это записано у него в календаре.',
        'Teodor has overslept once in his life, and he has it noted in his calendar.',
      ],
    ],
    [
      ['*zaspać* do pracy', 'проспать и опоздать на работу', 'to oversleep and be late for work'],
      ['*zaspać* na lekcję', 'проспать урок', 'to oversleep and miss a class'],
    ],
    [
      'Zaspać – встать слишком поздно: zaspać do pracy. А проспать весь фильм – przespać cały film. «Засыпать» – zasypiać.',
      'Zaspać is to get up too late: zaspać do pracy. To sleep through a whole film is przespać cały film. To fall asleep is zasnąć.',
    ]
  ),
  'wyspać się': page(
    [
      'Spać tak długo, jak trzeba, i wstać z nową energią.',
      'Спать столько, сколько нужно, и проснуться с новыми силами.',
      'To stay in bed as long as you need and wake up rested.',
    ],
    [
      [
        'muszę wreszcie *się wyspać*',
        'мне наконец надо выспаться',
        'I really need a good night’s sleep',
      ],
      ['nareszcie *się wyspał*', 'он наконец-то выспался', 'he has finally had enough sleep'],
      [
        'nie *wysypiam się* przez hałas',
        'я не высыпаюсь из-за шума',
        'I don’t get enough sleep because of the noise',
      ],
      ['w sobotę *się wyśpię*', 'в субботу высплюсь', 'I’ll have a good sleep on Saturday'],
      [
        '*wyśpij się* przed egzaminem',
        'выспись перед экзаменом',
        'get a good night’s sleep before the exam',
      ],
    ],
    [
      [
        'Od kiedy mamy nowy materac, wreszcie *się wysypiam*.',
        'С тех пор как у нас новый матрас, я наконец высыпаюсь.',
        'Since we got the new mattress, I’ve finally been getting enough sleep.',
      ],
      [
        'Lekarz zapytał, czy *się wysypiam*. Pokazałem mu zdjęcie bliźniaków.',
        'Врач спросил, высыпаюсь ли я. Я показал ему фото близнецов.',
        'The doctor asked whether I was getting enough sleep. I showed him a photo of the twins.',
      ],
      [
        '*Wyśpij się* porządnie, bo jutro czeka nas długa droga.',
        'Выспись как следует, завтра нас ждёт долгая дорога.',
        'Get a proper night’s sleep, we’ve got a long journey tomorrow.',
      ],
    ],
    [
      ['dobrze *się wyspać*', 'хорошо выспаться', 'to get a good night’s sleep'],
      [
        '*wyspać się* za wszystkie czasy',
        'отоспаться за всё время сразу',
        'to catch up on all the sleep you’ve ever missed',
      ],
    ],
    [
      'Не путайте с wysypywać («высыпать»): wysypiam się – про сон, а wysypuję – про сахар или мусор.',
      'Wysypiam się is about sleep. Wysypuję, from wysypywać, is to tip something out, like sugar.',
    ]
  ),
  odespać: page(
    [
      'Spać dłużej niż zwykle, bo wcześniej spało się za mało.',
      'Спать дольше обычного, потому что раньше сна было слишком мало.',
      'To stay in bed longer than usual because you had too little rest before.',
    ],
    [
      ['*odespać* podróż', 'отоспаться после дороги', 'to sleep off a journey'],
      ['*odsypiam* cały tydzień', 'отсыпаюсь за всю неделю', 'I’m catching up on a week’s sleep'],
      [
        '*odespała* nocną zmianę',
        'она отоспалась после ночной смены',
        'she slept off her night shift',
      ],
      [
        '*odeśpię* to w weekend',
        'отосплюсь за это в выходные',
        'I’ll catch up on sleep at the weekend',
      ],
      [
        'w dzień *odsypiał* nocny lot',
        'днём он отсыпался после ночного перелёта',
        'during the day he slept off the night flight',
      ],
    ],
    [
      [
        'Nie dzwoń przed południem, bo Bociana *odsypia* wczorajszą premierę.',
        'Не звони до полудня: Бочана отсыпается после вчерашней премьеры.',
        'Don’t ring before noon, Bociana is sleeping off last night’s premiere.',
      ],
      [
        'Wzięłam wolny poniedziałek, żeby *odespać* wesele.',
        'Я взяла выходной в понедельник, чтобы отоспаться после свадьбы.',
        'I took Monday off to catch up on sleep after the wedding.',
      ],
      [
        'Młodzi rodzice *odeśpią* te noce, kiedy syn pójdzie na studia.',
        'Молодые родители отоспятся за эти ночи, когда сын поступит в университет.',
        'The young parents will catch up on those nights when their son goes to university.',
      ],
    ],
    [
      [
        '*odespać* nieprzespaną noc',
        'отоспаться после бессонной ночи',
        'to catch up after a sleepless night',
      ],
      ['*odsypiać* zaległości', 'добирать недостающий сон', 'to catch up on missed sleep'],
    ],
    [
      'По-русски «отоспаться после дороги», а по-польски – без предлога, с винительным: odespać podróż, odespać noc.',
      'No preposition here: what cost you the sleep stands in the accusative: odespać podróż, odespać noc.',
    ]
  ),
  'obejść się': page(
    [
      'Poradzić sobie, chociaż czegoś nie ma. „Obchodzić się z kimś” to traktować go dobrze albo źle.',
      'Справиться, хотя чего-то нет. А obchodzić się z кем-то или чем-то – «обращаться».',
      'To cope although something is missing. Obchodzić się z means to treat or to handle.',
    ],
    [
      ['*obejdę się* bez samochodu', 'обойдусь без машины', 'I can do without a car'],
      [
        'nie *obejdzie się* bez lekarza',
        'без врача не обойтись',
        'we’ll have to see a doctor after all',
      ],
      ['*obeszło się* bez kłótni', 'обошлось без ссоры', 'there was no quarrel in the end'],
      [
        'musimy *się obejść* bez windy',
        'придётся обойтись без лифта',
        'we’ll have to manage without a lift',
      ],
      ['*obchodź się* z tym ostrożnie', 'обращайся с этим осторожно', 'handle it with care'],
    ],
    [
      [
        'Przez tydzień będziemy musieli *obejść się* bez ciepłej wody.',
        'Неделю нам придётся обходиться без горячей воды.',
        'We’ll have to do without hot water for a week.',
      ],
      [
        'Żadna rodzinna kolacja nie *obejdzie się* bez zdjęć, na których mam trzy lata.',
        'Ни один семейный ужин не обходится без фотографий, где мне три года.',
        'No family dinner is complete without photos of me aged three.',
      ],
      [
        'Pan Rudek *obchodzi się* ze swoim fotelem jak z członkiem rodziny.',
        'Рудек обращается со своим креслом как с членом семьи.',
        'Rudek treats his armchair like a member of the family.',
      ],
    ],
    [
      ['*obejść się* bez pomocy', 'обойтись без помощи', 'to manage without help'],
      ['*obejść się* smakiem', 'остаться ни с чем', 'to go away empty-handed'],
    ],
    [
      '«Всё обошлось» – wszystko dobrze się skończyło. А obeszło się всегда требует bez: obeszło się bez kłótni.',
      'Obeszło się always needs bez: obeszło się bez kłótni, “it didn’t come to a quarrel”.',
    ]
  ),
  'przejść się': page(
    [
      'Pójść gdzieś pieszo, nie za daleko i bez pośpiechu, często dla przyjemności.',
      'Пойти куда-то пешком, недалеко и без спешки, часто просто для удовольствия.',
      'To go somewhere on foot, not too far and in no hurry, often just for pleasure.',
    ],
    [
      ['chodź, *przejdziemy się*', 'пойдём пройдёмся', 'come on, let’s go for a walk'],
      ['*przeszłam się* po mieście', 'я прошлась по городу', 'I had a walk around town'],
      ['muszę *się przejść*', 'мне надо пройтись', 'I need a walk'],
      ['*przejdź się* do apteki', 'сходи в аптеку', 'pop over to the chemist’s'],
      ['*przeszedł się* nad rzekę', 'он прогулялся к реке', 'he took a stroll to the river'],
    ],
    [
      [
        'Autobus jest dopiero za pół godziny, może *się przejdziemy*?',
        'Автобус только через полчаса, может, пройдёмся?',
        'The bus isn’t for another half an hour, shall we walk?',
      ],
      [
        'Boli mnie głowa, *przejdę się* po okolicy i wrócę na kolację.',
        'У меня болит голова, пройдусь по району и вернусь к ужину.',
        'I’ve got a headache. I’ll take a walk round the neighbourhood and be back for dinner.',
      ],
      [
        'Według telefonu *przeszłam się* dziś tylko do lodówki. Siedem razy.',
        'Судя по телефону, сегодня я прогулялась только до холодильника. Семь раз.',
        'According to my phone, the only walk I’ve had today was to the fridge. Seven times.',
      ],
    ],
    [
      ['*przejść się* brzegiem morza', 'пройтись по берегу моря', 'to stroll along the beach'],
      ['*przejść się* po sklepach', 'пройтись по магазинам', 'to look round the shops'],
    ],
    [
      'Przejść przez ulicę – «перейти улицу», а przejść się – «прогуляться». Вся разница в się.',
      'Przejść przez ulicę is to cross the street, przejść się is to go for a walk. Only się tells them apart.',
    ]
  ),
  'rozejść się': page(
    [
      'O parze: przestać być razem. O grupie: pójść każdy w swoją stronę.',
      'О паре: больше не быть вместе. О компании: пойти кто куда.',
      'Of a couple: to stop being together. Of a group: to leave, each in a different direction.',
    ],
    [
      ['nasze drogi *się rozeszły*', 'наши пути разошлись', 'we went our separate ways'],
      [
        'goście *rozeszli się* o północy',
        'гости разошлись в полночь',
        'the guests left at midnight',
      ],
      ['proszę *się rozejść*', 'расходитесь, пожалуйста', 'please move along'],
      ['plotki szybko *się rozchodzą*', 'слухи быстро расходятся', 'gossip travels fast'],
      ['*rozejdźmy się* w zgodzie', 'разойдёмся мирно', 'let’s part on good terms'],
    ],
    [
      [
        'Moi rodzice *się rozeszli*, ale na święta siadamy przy jednym stole.',
        'Мои родители разошлись, но на праздники мы садимся за один стол.',
        'My parents split up, but for the holidays we all sit at one table.',
      ],
      [
        'Bilety na koncert *rozeszły się* w kwadrans, a ja szukałam karty.',
        'Билеты на концерт разошлись за четверть часа, а я искала карту.',
        'The concert tickets sold out in a quarter of an hour, while I was looking for my card.',
      ],
      [
        'Zebranie skończone, ale nikt nie chce *się rozejść*, bo zostały jeszcze kanapki.',
        'Собрание закончилось, но никто не хочет расходиться: остались бутерброды.',
        'The meeting is over, but nobody wants to leave because there are sandwiches left.',
      ],
    ],
    [
      ['*rozejść się* do domów', 'разойтись по домам', 'to go home, each to their own'],
      ['*rozejść się* po kościach', 'рассосаться само собой', 'to blow over'],
    ],
    [
      '«Разойтись по домам» – do domów, а не po domach. О паре это просто «расстаться», а развестись официально – rozwieść się.',
      'To go home, each to their own, is rozejść się do domów, not po domach. For a couple it’s to split up; to get a legal divorce is rozwieść się.',
    ]
  ),
  'dosiąść się': page(
    [
      'Usiąść obok kogoś, kto już siedzi, zwykle przy jego stoliku.',
      'Занять место рядом с тем, кто уже сидит, обычно за его столиком.',
      'To sit down with somebody who’s already sitting there.',
    ],
    [
      ['czy można *się dosiąść*?', 'можно к вам подсесть?', 'may I join you?'],
      ['*dosiądź się* do nas', 'подсаживайся к нам', 'come and sit with us'],
      [
        'we Wrocławiu *dosiadła się* rodzina z dziećmi',
        'во Вроцлаве к нам подсела семья с детьми',
        'a family with children joined us in Wrocław',
      ],
      ['zaraz *się dosiądę*', 'сейчас я к вам подсяду', 'I’ll join you in a moment'],
      [
        'obcy rzadko *się dosiadają*',
        'незнакомые редко подсаживаются',
        'strangers rarely sit down with you',
      ],
    ],
    [
      [
        'Proszę *się dosiąść*, to miejsce jest wolne.',
        'Подсаживайтесь, пожалуйста, это место свободно.',
        'Please join us, this seat is free.',
      ],
      [
        'Do naszego przedziału *dosiadł się* muzyk z tubą. Tuba ma miejsce przy oknie.',
        'В наше купе подсел музыкант с тубой. У тубы место у окна.',
        'A musician with a tuba has joined us in our compartment. The tuba has the window seat.',
      ],
      [
        'Pan Rudek jada sam, a jeśli ktoś *się dosiada*, otwiera szeroko gazetę.',
        'Рудек ест один, а если кто-то подсаживается, широко раскрывает газету.',
        'Rudek eats alone, and if anybody sits down with him, he opens his newspaper wide.',
      ],
    ],
    [
      ['*dosiąść się* do stolika', 'подсесть за столик', 'to join somebody’s table'],
      ['*dosiąść się* do kogoś', 'подсесть к кому-то', 'to sit down with somebody'],
    ],
    [
      'К кому, к чему – всегда do и родительный: do nas, do stolika. А dosiąść без się говорят о коне: сесть верхом.',
      'It takes do with the genitive: do nas, do stolika. Without się, dosiąść konia is to mount a horse.',
    ]
  ),
  'przesiąść się': page(
    [
      'Zmienić autobus albo pociąg w czasie drogi. Także: zmienić miejsce i usiąść gdzie indziej.',
      'Сменить по дороге автобус или поезд. Или просто занять другое место.',
      'To get off one bus or train and onto another, or to go and sit somewhere else.',
    ],
    [
      [
        'muszę *się przesiąść* w Poznaniu',
        'мне надо сделать пересадку в Познани',
        'I have to change in Poznań',
      ],
      ['*przesiadam się* w metro', 'пересаживаюсь на метро', 'I change to the underground'],
      [
        '*przesiądźmy się* bliżej okna',
        'пересядем поближе к окну',
        'let’s move closer to the window',
      ],
      ['*przesiadła się* na rower', 'она пересела на велосипед', 'she has switched to cycling'],
      ['gdzie *się przesiadamy*?', 'где у нас пересадка?', 'where do we change?'],
    ],
    [
      [
        'Czy do Zakopanego jedzie coś bezpośrednio, czy trzeba *się przesiadać*?',
        'До Закопане есть что-нибудь прямое или нужна пересадка?',
        'Is there anything direct to Zakopane, or do I have to change?',
      ],
      [
        'Nic stąd nie widzę, *przesiądę się* do pierwszego rzędu.',
        'Мне отсюда ничего не видно, пересяду в первый ряд.',
        'I can’t see anything from here, I’ll move to the front row.',
      ],
      [
        'Profesor *przesiadał się* trzy razy, chociaż pociąg był bezpośredni.',
        'Профессор сделал три пересадки, хотя поезд был прямой.',
        'The professor changed three times, although it was a direct train.',
      ],
    ],
    [
      [
        '*przesiąść się* z autobusu do tramwaju',
        'пересесть с автобуса на трамвай',
        'to change from a bus to a tram',
      ],
      ['*przesiąść się* na inne miejsce', 'пересесть на другое место', 'to move to another seat'],
    ],
    [
      '«Пересесть на трамвай» – можно w tramwaj, do tramwaju и na tramwaj. А przesiąść się na rower – обычно «начать ездить на велосипеде».',
      'You can change w tramwaj, do tramwaju or na tramwaj. But przesiąść się na rower usually means to take up cycling instead of driving.',
    ]
  ),
  'zasiedzieć się': page(
    [
      'Zostać gdzieś o wiele dłużej, niż się planowało, bo czas szybko minął.',
      'Остаться где-то гораздо дольше, чем планировалось: время пролетело незаметно.',
      'To be somewhere much longer than you meant to because time flew.',
    ],
    [
      [
        '*zasiedzieliśmy się* u znajomych',
        'мы засиделись у знакомых',
        'we stayed at our friends’ longer than planned',
      ],
      ['nie chcę *się zasiedzieć*', 'не хочу засиживаться', 'I don’t want to stay too long'],
      [
        'znowu *zasiedział się* w biurze',
        'он опять засиделся в офисе',
        'he stayed late at the office again',
      ],
      [
        'jeśli *się zasiedzę*, zadzwonię',
        'если засижусь, позвоню',
        'I’ll ring if I’m staying late',
      ],
      ['*zasiedziała się* przy kawie', 'она засиделась за кофе', 'she lingered over coffee'],
    ],
    [
      [
        'Miło było, ale już *się zasiedzieliśmy*, a jutro wszyscy wstają do pracy.',
        'Было очень приятно, но мы засиделись, а завтра всем на работу.',
        'It’s been lovely, but we’ve stayed too long and everyone has work tomorrow.',
      ],
      [
        '*Zasiedziałam się* nad raportem i uciekł mi ostatni tramwaj.',
        'Я засиделась над отчётом и упустила последний трамвай.',
        'I stayed late over a report and missed the last tram.',
      ],
      [
        'Goście *się zasiedzieli*, więc pan Rudek wyszedł do nich w piżamie i ziewnął.',
        'Гости засиделись, так что Рудек вышел к ним в пижаме и зевнул.',
        'The guests stayed too long, so Rudek came out to them in his pyjamas and yawned.',
      ],
    ],
    [
      ['*zasiedzieć się* do późna', 'засидеться допоздна', 'to stay till late'],
      ['*zasiedzieć się* u kogoś', 'засидеться у кого-то', 'to stay too long at somebody’s place'],
    ],
    [
      'Удобная фраза, чтобы начать прощаться: ale się zasiedzieliśmy! Но гостям её не говорят: это намёк, что пора домой.',
      'A handy way to start leaving: ale się zasiedzieliśmy! Don’t say it about your guests, though: it hints that they should go home.',
    ]
  ),
  dosypać: page(
    [
      'Dodać jeszcze trochę czegoś sypkiego: soli, cukru, mąki.',
      'Добавить ещё немного чего-то сыпучего: соли, сахара, муки.',
      'To put in a little more of something dry and loose: salt, sugar, flour.',
    ],
    [
      ['*dosyp* trochę mąki', 'добавь немного муки', 'add a little flour'],
      ['*dosypałam* za dużo soli', 'я всыпала слишком много соли', 'I put in too much salt'],
      ['*dosypię* karmy do miski', 'подсыплю корма в миску', 'I’ll put some more food in the bowl'],
      [
        '*dosypuje* pieprzu do wszystkiego',
        'он подсыпает перец во всё',
        'he adds pepper to everything',
      ],
      ['nie *dosypuj* już cukru', 'не добавляй больше сахара', 'don’t add any more sugar'],
    ],
    [
      [
        'Jeśli ciasto klei się do rąk, *dosyp* dwie łyżki mąki.',
        'Если тесто липнет к рукам, добавь две ложки муки.',
        'If the dough sticks to your hands, add two spoonfuls of flour.',
      ],
      [
        'Szarlotka próbuje, kiwa głową i *dosypuje* cynamonu. Przepisu nikt nie zna, ona też nie.',
        'Шарлотка пробует, кивает и досыпает корицы. Рецепта не знает никто, она тоже.',
        'Szarlotka tastes it, nods and adds some cinnamon. Nobody knows the recipe, and neither does she.',
      ],
      [
        'Znowu spadł śnieg, trzeba *dosypać* ptakom ziarna do karmnika.',
        'Опять выпал снег, надо подсыпать птицам зерна в кормушку.',
        'It has snowed again, we need to put some more seed in the bird feeder.',
      ],
    ],
    [
      ['*dosypać* soli do zupy', 'подсыпать соли в суп', 'to add salt to the soup'],
      [
        '*dosypać* proszku do pralki',
        'досыпать порошка в стиральную машину',
        'to put more powder in the washing machine',
      ],
    ],
    [
      'Сыпучее – dosypać, жидкое – dolać, кусками – dołożyć. «Ещё немного» – в родительном: soli, cukru, mąki.',
      'Dry and loose: dosypać. Liquid: dolać. In pieces: dołożyć. “Some more” goes in the genitive: dosypać soli.',
    ]
  ),
  rozsypać: page(
    [
      'Upuścić coś drobnego tak, że leży wszędzie, albo celowo rzucić to w różne miejsca.',
      'Уронить что-то мелкое так, что оно лежит повсюду, или нарочно разбросать.',
      'To drop something fine so that it ends up everywhere, or to throw it about on purpose.',
    ],
    [
      ['*rozsypać* cukier na stole', 'рассыпать сахар на столе', 'to spill sugar on the table'],
      [
        '*rozsypałam* puder w łazience',
        'я рассыпала пудру в ванной',
        'I spilt powder in the bathroom',
      ],
      [
        'uważaj, bo *rozsypiesz* mąkę',
        'осторожно, рассыплешь муку',
        'careful, you’ll spill the flour',
      ],
      [
        'drogowcy *rozsypują* sól',
        'дорожники посыпают дороги солью',
        'road workers are gritting the roads',
      ],
      ['cały plan się *rozsypał*', 'весь план развалился', 'the whole plan fell apart'],
    ],
    [
      [
        'Ta torebka jest otwarta, nieś ją prosto, bo *rozsypiesz* kawę.',
        'Этот пакет открыт, неси его ровно, а то рассыплешь кофе.',
        'This packet is open, so carry it upright or you’ll spill the coffee.',
      ],
      [
        'Wnuk *rozsypał* na podłodze pudełko guzików i powiedział, że to morze.',
        'Внук рассыпал на полу коробку пуговиц и сказал, что это море.',
        'My grandson tipped a box of buttons out on the floor and said it was the sea.',
      ],
      [
        'W nocy był mróz, więc dozorca *rozsypał* piasek na chodniku.',
        'Ночью был мороз, и дворник посыпал тротуар песком.',
        'There was a frost overnight, so the caretaker put sand down on the pavement.',
      ],
    ],
    [
      ['*rozsypać* na podłogę', 'рассыпать на пол', 'to spill on the floor'],
      ['*rozsypać* się na kawałki', 'рассыпаться на куски', 'to fall to pieces'],
    ],
    [
      'Rozsypać się говорят и о планах, и о старой мебели: «развалиться».',
      'English spills both, Polish doesn’t: rozsypać is for sugar and sand, rozlać for water and soup.',
    ]
  ),
  przelać: page(
    [
      'Wysłać pieniądze z konta na konto. Albo: wlać płyn z jednego naczynia do drugiego.',
      'Отправить деньги со счёта на счёт. Или налить жидкость из одной посуды в другую.',
      'To send money from one account to another, or to pour a liquid from one container into another.',
    ],
    [
      [
        '*przelać* pieniądze na konto',
        'перевести деньги на счёт',
        'to transfer money to an account',
      ],
      [
        'firma *przelewa* pensję dziesiątego',
        'фирма переводит зарплату десятого',
        'the company pays salaries on the tenth',
      ],
      ['*przelej* zupę do słoika', 'перелей суп в банку', 'pour the soup into a jar'],
      ['jutro *przeleję* resztę', 'завтра переведу остальное', 'I’ll transfer the rest tomorrow'],
      ['już wszystko *przelałem*', 'я уже всё перевёл', 'I’ve already transferred everything'],
    ],
    [
      [
        'Podaj mi numer konta, wieczorem *przeleję* ci za bilety.',
        'Дай мне номер счёта, вечером переведу тебе за билеты.',
        'Give me your account number and I’ll transfer the money for the tickets tonight.',
      ],
      [
        'Kolega *przelał* mi złotówkę z dopiskiem „pierwsza rata”. Został jeszcze tysiąc.',
        'Приятель перевёл мне один злотый с пометкой «первый взнос». Осталась ещё тысяча.',
        'A friend transferred me one zloty marked “first instalment”. Only a thousand to go.',
      ],
      [
        'Kiedy sok ostygnie, *przelej* go przez sitko do butelek.',
        'Когда сок остынет, перелей его через сито в бутылки.',
        'When the juice has cooled, pour it through a sieve into bottles.',
      ],
    ],
    [
      ['*przelać* zaliczkę', 'перевести аванс', 'to transfer a deposit'],
      ['*przelać* na papier', 'изложить на бумаге', 'to put down on paper'],
      ['kropla, która *przelała* czarę', 'капля, переполнившая чашу', 'the last straw'],
    ],
    [
      '«Перевести деньги» – przelać, а сам перевод – przelew. Перевести текст – przetłumaczyć.',
      'The noun is przelew, a bank transfer. For cash paid into an account the verb is wpłacić.',
    ]
  ),
  rozlać: page(
    [
      'Wylać płyn przez przypadek, tak że wszędzie jest mokro. Rzadziej: nalać po trochu do kilku naczyń.',
      'Случайно опрокинуть жидкость так, что вокруг мокро. Реже – налить понемногу в несколько чашек или тарелок.',
      'To let a liquid run out by accident. Less often: to pour it out into several cups or bowls.',
    ],
    [
      ['*rozlać* mleko', 'пролить молоко', 'to spill milk'],
      ['kto *rozlał* wodę?', 'кто разлил воду?', 'who spilt the water?'],
      ['uważaj, bo *rozlejesz*', 'осторожно, прольёшь', 'careful, you’ll spill it'],
      ['*rozlewam* zupę do talerzy', 'разливаю суп по тарелкам', 'I’m ladling out the soup'],
      [
        'rzeka *rozlała* się po łąkach',
        'река разлилась по лугам',
        'the river has flooded the meadows',
      ],
    ],
    [
      [
        'Przepraszam, *rozlałam* kawę, czy ma pani jakąś ścierkę?',
        'Извините, я пролила кофе, у вас есть какая-нибудь тряпка?',
        'I’m sorry, I’ve spilt my coffee. Do you have a cloth?',
      ],
      [
        'Nie nalewaj do pełna, bo *rozlejesz* wszystko w drodze na balkon.',
        'Не наливай доверху: прольёшь всё по дороге на балкон.',
        'Don’t fill it right up or you’ll spill it all on the way to the balcony.',
      ],
      [
        'Dzejson *rozlał* odżywkę i teraz w całym salonie najbardziej błyszczy podłoga.',
        'Джейсон разлил кондиционер для волос, и теперь во всём салоне ярче всего блестит пол.',
        'Dzejson spilt the conditioner, and now the shiniest thing in the whole salon is the floor.',
      ],
    ],
    [
      ['*rozlać* na podłogę', 'пролить на пол', 'to spill on the floor'],
      ['*rozlać* herbatę do filiżanek', 'разлить чай по чашкам', 'to pour tea into cups'],
    ],
    [
      'Разлить чай по чашкам – rozlać do filiżanek, с предлогом do. Сухое – сахар, крупу – не rozlać, а rozsypać.',
      'It’s for liquids only: with sugar or rice you say rozsypać. To pour tea out into cups is do filiżanek.',
    ]
  ),
  dolać: page(
    [
      'Wlać jeszcze trochę płynu tam, gdzie już jakiś jest.',
      'Добавить ещё немного жидкости туда, где уже что-то налито.',
      'To add a little more liquid where there’s some already.',
    ],
    [
      ['*dolać* mleka do kawy', 'подлить молока в кофе', 'to add some milk to coffee'],
      ['*doleję* ci herbaty', 'подолью тебе чаю', 'I’ll top up your tea'],
      ['*dolej* wody do wazonu', 'долей воды в вазу', 'put some more water in the vase'],
      ['*dolewał* nam soku', 'он подливал нам сок', 'he kept topping up our juice'],
      ['komu *dolać*?', 'кому подлить?', 'who’d like a top-up?'],
    ],
    [
      [
        'Świeci się kontrolka, trzeba *dolać* oleju do silnika.',
        'Горит лампочка, надо долить масла в двигатель.',
        'The warning light is on, we need to top up the oil.',
      ],
      [
        'Może *dolać* pani kompotu? Jest jeszcze cały garnek.',
        'Налить вам ещё компота? Там целая кастрюля.',
        'Shall I give you some more compote? There’s a whole pot of it.',
      ],
      [
        'Kelner *dolewał* wody po każdym łyku, więc piłem szybciej, żeby sprawdzić, kto wygra.',
        'Официант подливал воду после каждого глотка, и я пил быстрее, чтобы проверить, кто кого.',
        'The waiter topped up my water after every sip, so I drank faster to see who’d win.',
      ],
    ],
    [
      ['*dolać* wody', 'долить воды', 'to add some water'],
      ['*dolać* oliwy do ognia', 'подлить масла в огонь', 'to add fuel to the fire'],
    ],
    [
      '«Ещё немного» – в родительном: dolać mleka, wody. А масло в огонь по-польски – oliwa: dolać oliwy do ognia.',
      '“Some more” goes in the genitive: dolać mleka, dolać wody. What Poles pour on the fire is olive oil: dolać oliwy do ognia.',
    ]
  ),
  dobiec: page(
    [
      'Biec i dotrzeć do celu. O dźwięku: być słyszanym z daleka. O czasie: zbliżać się do końca.',
      'Бегом добраться до цели. О звуке – слышаться издалека, о времени – подходить к концу.',
      'To get somewhere at a run. Of a sound: to be heard from afar. Of time: to come to an end.',
    ],
    [
      ['*dobiec* do mety', 'добежать до финиша', 'to reach the finish line'],
      [
        'nie *dobiegnę*, jedź beze mnie',
        'я не добегу, езжай без меня',
        'I won’t make it, go without me',
      ],
      ['*dobiegł* do przystanku', 'он добежал до остановки', 'he ran as far as the bus stop'],
      [
        'z kuchni *dobiega* śmiech',
        'из кухни доносится смех',
        'there’s laughter coming from the kitchen',
      ],
      ['rok *dobiega* końca', 'год подходит к концу', 'the year is coming to an end'],
    ],
    [
      [
        'Urlop *dobiega* końca, a walizka jeszcze nie jest rozpakowana.',
        'Отпуск подходит к концу, а чемодан всё ещё не разобран.',
        'The holiday is coming to an end and the suitcase still isn’t unpacked.',
      ],
      [
        'Jeśli *dobiegniemy* do stacji w pięć minut, złapiemy ten pociąg.',
        'Если добежим до станции за пять минут, успеем на этот поезд.',
        'If we can run to the station in five minutes, we’ll catch that train.',
      ],
      [
        'Z góry *dobiegały* dziwne dźwięki: to Bociana ćwiczyła nową arię.',
        'Сверху доносились странные звуки: это Бочана разучивала новую арию.',
        'Strange sounds were coming from upstairs: it was Bociana practising a new aria.',
      ],
    ],
    [
      ['*dobiegać* końca', 'подходить к концу', 'to draw to a close'],
      ['*dobiegać* z oddali', 'доноситься издалека', 'to come from afar'],
      ['*dobiegać* czterdziestki', 'приближаться к сорока годам', 'to be getting on for forty'],
    ],
    [
      'До цели – с предлогом do: dobiec do mety. А dobiegać końca – сразу с родительным, без do.',
      'With a place you need do: dobiec do mety. But dobiegać końca, to come to an end, has no do.',
    ]
  ),
  wybiec: page(
    [
      'Wyjść skądś biegiem, bardzo szybko.',
      'Очень быстро, бегом покинуть дом, комнату или двор.',
      'To leave a place at top speed.',
    ],
    [
      ['*wybiec* z domu', 'выбежать из дома', 'to rush out of the house'],
      ['*wybiegł* na ulicę', 'он выбежал на улицу', 'he ran out into the street'],
      [
        'pies *wybiega* mi na spotkanie',
        'собака выбегает мне навстречу',
        'the dog runs out to meet me',
      ],
      ['nie *wybiegaj* na jezdnię', 'не выбегай на дорогу', 'don’t run out into the road'],
      [
        'piłkarze *wybiegli* na boisko',
        'футболисты выбежали на поле',
        'the players ran out onto the pitch',
      ],
    ],
    [
      [
        'Kiedy włączył się alarm, wszyscy *wybiegli* na parking.',
        'Когда сработала сигнализация, все выбежали на парковку.',
        'When the alarm went off, everyone ran out into the car park.',
      ],
      [
        'Zwolnij przy szkole, bo dziecko może nagle *wybiec* na ulicę.',
        'Сбавь скорость у школы: ребёнок может внезапно выбежать на дорогу.',
        'Slow down near the school, a child could suddenly run out into the road.',
      ],
      [
        'Karolina *wybiega* z domu o siódmej i wraca minutę później, po klucze.',
        'Каролина выбегает из дома в семь и через минуту возвращается за ключами.',
        'Karolina rushes out of the house at seven and is back a minute later for her keys.',
      ],
    ],
    [
      ['*wybiec* z pokoju', 'выбежать из комнаты', 'to run out of the room'],
      [
        '*wybiegać* myślami w przyszłość',
        'мысленно забегать в будущее',
        'to think ahead to the future',
      ],
    ]
  ),
  przecenić: page(
    [
      'Obniżyć cenę towaru. Albo ocenić kogoś lub coś lepiej, niż na to zasługuje.',
      'Снизить цену на товар. Или думать о ком-то или о чём-то лучше, чем есть на самом деле.',
      'To lower the price of something, or to think it’s better than it really is.',
    ],
    [
      ['*przecenić* zimowe buty', 'уценить зимнюю обувь', 'to mark down winter boots'],
      ['*przeceniłem* swoje siły', 'я переоценил свои силы', 'I overestimated my strength'],
      [
        'wszystko *przecenili* o połowę',
        'на всё снизили цену вдвое',
        'they’ve marked everything down by half',
      ],
      ['nie *przeceniaj* go', 'не переоценивай его', 'don’t overestimate him'],
      [
        'w styczniu *przeceniają* kurtki',
        'в январе снижают цены на куртки',
        'they mark down jackets in January',
      ],
    ],
    [
      [
        'Poczekaj do lipca, wtedy sklepy *przeceniają* letnie ubrania.',
        'Подожди до июля, тогда магазины снижают цены на летнюю одежду.',
        'Wait until July, that’s when shops mark down their summer clothes.',
      ],
      [
        '*Przeceniliśmy* swoje możliwości i szafa została na schodach. Mieszkamy na piątym piętrze.',
        'Мы переоценили свои возможности, и шкаф остался на лестнице. Живём мы на шестом этаже.',
        'We overestimated ourselves, and the wardrobe is still on the stairs. We live on the fifth floor.',
      ],
      [
        'Nie można *przecenić* roli snu przed ważnym egzaminem.',
        'Роль сна перед важным экзаменом трудно переоценить.',
        'You can’t overestimate the importance of sleep before an important exam.',
      ],
    ],
    [
      ['*przecenić* towar', 'уценить товар', 'to mark down goods'],
      ['*przeceniać* czyjąś rolę', 'переоценивать чью-то роль', 'to overestimate somebody’s role'],
    ],
    [
      'В магазине это хорошая новость: цену снизили, а не завысили. Распродажа по сниженным ценам – przecena.',
      'In a shop it’s good news: the price has gone down, not up. The sale itself is przecena.',
    ]
  ),
  'przejeść się': page(
    [
      'Zjeść tak dużo, że jest niedobrze. A jeśli coś się komuś przejadło, ma tego dość.',
      'Съесть столько, что становится плохо. А coś mi się przejadło – значит надоело.',
      'To eat so much that you feel unwell. If something “ci się przejadło”, you’re fed up with it.',
    ],
    [
      [
        'łatwo *się przejeść* w święta',
        'в праздники легко объесться',
        'it’s easy to overeat at Christmas',
      ],
      ['*przejadłem się* pierogami', 'я объелся варениками', 'I ate too many pierogi'],
      [
        'nie *przejedz się* przed kolacją',
        'не объешься перед ужином',
        'don’t stuff yourself before dinner',
      ],
      ['ta piosenka mi *się przejadła*', 'эта песня мне приелась', 'I’m sick of this song'],
      [
        'dzieci znowu *się przejedzą*',
        'дети опять объедятся',
        'the children will eat too much again',
      ],
    ],
    [
      [
        'Zostaw trochę na jutro, bo *się przejesz*.',
        'Оставь немного на завтра, а то объешься.',
        'Leave some for tomorrow or you’ll eat too much.',
      ],
      [
        'Bigos mi *się przejadł*, bo drugi tydzień jemy to, co zostało po świętach.',
        'Бигос мне приелся: мы уже вторую неделю доедаем то, что осталось после праздников.',
        'I’m sick of bigos: this is our second week of Christmas leftovers.',
      ],
      [
        '*Przejedliśmy się* i teraz nikt nie ma siły umyć naczyń.',
        'Мы объелись, и теперь ни у кого нет сил мыть посуду.',
        'We’ve eaten too much, and now nobody has the energy to do the dishes.',
      ],
    ],
    [
      ['*przejeść się* słodyczami', 'объесться сладким', 'to eat too many sweets'],
      ['temat *się przejadł*', 'тема всем надоела', 'everyone is fed up with the subject'],
    ],
    [
      'Najeść się – приятно: поесть досыта. Przejeść się – уже слишком. Чем – творительный: tortem, pierogami.',
      'Najeść się is pleasant: to eat your fill. Przejeść się is too much. What you overate goes in the instrumental: tortem, pierogami.',
    ]
  ),
  zjechać: page(
    [
      'Jadąc, znaleźć się niżej albo opuścić drogę, którą się jechało.',
      'Спуститься на чём-то вниз или свернуть с дороги.',
      'To ride or drive down, or to leave the road you were on.',
    ],
    [
      [
        '*zjechać* windą na parter',
        'спуститься на лифте на первый этаж',
        'to take the lift down to the ground floor',
      ],
      ['*zjeżdżamy* na nartach', 'мы спускаемся на лыжах', 'we’re skiing down'],
      ['*zjedź* na prawy pas', 'перестройся в правый ряд', 'move to the right-hand lane'],
      [
        'dzieci *zjeżdżały* na sankach',
        'дети катались с горки на санках',
        'the children were sledging downhill',
      ],
      [
        'rodzina *zjechała* się na święta',
        'семья съехалась на праздники',
        'the family gathered for the holidays',
      ],
    ],
    [
      [
        'Proszę *zjechać* na pobocze i przygotować dokumenty.',
        'Съезжайте на обочину и приготовьте документы.',
        'Please pull over and have your documents ready.',
      ],
      [
        'Jeśli *zjedziemy* z głównej drogi, ominiemy korek.',
        'Если съедем с главной дороги, объедем пробку.',
        'If we turn off the main road, we’ll avoid the traffic jam.',
      ],
      [
        'Winda nie działa, więc wnuczka *zjechała* po poręczy. Dziadek się zastanawia.',
        'Лифт не работает, и внучка съехала по перилам. Дедушка пока думает.',
        'The lift is out of order, so my granddaughter slid down the banister. Grandpa is thinking about it.',
      ],
    ],
    [
      ['*zjechać* z autostrady', 'съехать с автострады', 'to leave the motorway'],
      ['*zjechać* na dół', 'съехать вниз', 'to go down'],
    ],
    [
      '«Съехать с квартиры» – wyprowadzić się. А zjeżdżaj! – грубое «проваливай!»: такое говорят разве что другу в шутку.',
      'Zjeżdżaj! on its own is a rude “get lost!”. To move out of a flat is wyprowadzić się.',
    ]
  ),
  podjechać: page(
    [
      'Przyjechać blisko czegoś i zwykle się tam zatrzymać. Także: pojechać gdzieś na chwilę.',
      'Оказаться на машине или автобусе совсем рядом. Ещё – ненадолго куда-то заехать.',
      'To come right up to something in a vehicle and usually stop. Also: to drop by somewhere by car.',
    ],
    [
      ['*podjechać* pod dom', 'подъехать к дому', 'to pull up outside the house'],
      ['*podjadę* po ciebie o ósmej', 'заеду за тобой в восемь', 'I’ll pick you up at eight'],
      ['*podjedź* bliżej', 'подъезжай поближе', 'pull up closer'],
      [
        'właśnie *podjeżdża* nasz tramwaj',
        'как раз подъезжает наш трамвай',
        'our tram is just pulling in',
      ],
      [
        'karetka *podjechała* pod blok',
        'скорая подъехала к дому',
        'an ambulance pulled up outside the block',
      ],
    ],
    [
      [
        '*Podjedziesz* ze mną do sklepu? Potrzebuję kogoś z dużym bagażnikiem.',
        'Съездишь со мной в магазин? Мне нужен кто-нибудь с большим багажником.',
        'Will you drive to the shop with me? I need somebody with a big boot.',
      ],
      [
        'Proszę *podjechać* do drugiego okienka, tam wydajemy zamówienia.',
        'Подъезжайте ко второму окошку, там выдают заказы.',
        'Please drive up to the second window, that’s where you collect your order.',
      ],
      [
        'Dzejson *podjeżdża* pod siłownię samochodem, chociaż mieszka dwieście metrów dalej.',
        'Джейсон подъезжает к тренажёрному залу на машине, хотя живёт в двухстах метрах.',
        'Dzejson drives up to the gym, although he lives two hundred metres away.',
      ],
    ],
    [
      ['*podjechać* po kogoś', 'заехать за кем-то', 'to pick somebody up'],
      ['*podjechać* na stację', 'заехать на заправку', 'to drop in at the petrol station'],
    ],
    [
      'Подъехать к зданию – pod и винительный: pod dom, pod szkołę. А podjechać do domu – скорее «заехать домой».',
      'Right up to a building is pod with the accusative: pod dom. Podjechać do domu is rather to pop home by car.',
    ]
  ),
};
