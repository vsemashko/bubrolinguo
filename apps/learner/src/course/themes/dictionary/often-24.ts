import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  budżet: page(
    [
      'Plan, ile pieniędzy przyjdzie i na co je wydamy.',
      'Расчёт, сколько денег будет и на что они уйдут.',
      'A plan of how much money comes in and what it will be spent on.',
    ],
    [
      ['domowy *budżet*', 'семейный бюджет', 'the household budget'],
      ['nie mieścić się w *budżecie*', 'не укладываться в бюджет', 'to be over budget'],
      ['dziura w *budżecie*', 'дыра в бюджете', 'a hole in the budget'],
      [
        'pieniądze z *budżetu* miasta',
        'деньги из городского бюджета',
        'money from the city budget',
      ],
      ['zarządzać *budżetem*', 'распоряжаться бюджетом', 'to manage a budget'],
    ],
    [
      [
        'Teodor prowadzi *budżet* w arkuszu i wpisuje nawet bułkę z makiem.',
        'Теодор ведёт бюджет в таблице и записывает даже булочку с маком.',
        'Teodor keeps a budget in a spreadsheet and enters even a poppy-seed roll.',
      ],
      [
        'Ten remont nie mieści się w naszym *budżecie*.',
        'Этот ремонт не укладывается в наш бюджет.',
        'This renovation is beyond our budget.',
      ],
      [
        'Gmina ma w *budżecie* pieniądze na nową ławkę, jedną na trzy przystanki.',
        'У гмины в бюджете есть деньги на новую лавочку, одну на три остановки.',
        'The council has money in its budget for a new bench, one for three stops.',
      ],
    ],
    [
      ['planować *budżet*', 'планировать бюджет', 'to plan a budget'],
      ['*budżet* na remont', 'бюджет на ремонт', 'a renovation budget'],
    ],
    [
      '«В бюджете» – w budżecie, а «уложиться в бюджет» – zmieścić się w budżecie, с тем же местным падежом.',
      'To stay within budget is zmieścić się w budżecie, with the locative, not the accusative.',
    ]
  ),
  rejon: page(
    [
      'Kawałek miasta albo kraju wokół jakiegoś miejsca.',
      'Часть города или страны вокруг какого-то места.',
      'A part of a town or a country around some place.',
    ],
    [
      ['w *rejonie* dworca', 'в районе вокзала', 'around the station'],
      ['mieszkać w tym *rejonie*', 'жить в этих местах', 'to live in this area'],
      ['górskie *rejony*', 'горные районы', 'mountain areas'],
      ['mieszkańcy *rejonu*', 'жители района', 'people who live in the area'],
      ['szkoły w naszych *rejonach*', 'школы в наших краях', 'schools in our parts'],
    ],
    [
      [
        'W *rejonie* rynku trudno dziś zaparkować, bo trwa jarmark.',
        'В районе рынка сегодня трудно припарковаться: идёт ярмарка.',
        'Parking near the market square is hard today because there’s a fair on.',
      ],
      [
        'Meteorolodzy ostrzegają przed mgłą w *rejonach* podgórskich.',
        'Синоптики предупреждают о тумане в предгорных районах.',
        'Forecasters are warning of fog in the foothill areas.',
      ],
      [
        'Dzejson zna każdą piekarnię w swoim *rejonie* i każdą ocenia bardzo surowo.',
        'Джейсон знает каждую пекарню в своём районе и каждую оценивает очень строго.',
        'Dzejson knows every bakery in his area and rates each one very strictly.',
      ],
    ],
    [
      ['w *rejonie* centrum', 'в районе центра', 'in the city centre area'],
      ['przygraniczny *rejon*', 'приграничный район', 'a border area'],
    ],
    [
      'Район города по-польски – dzielnica. Rejon – местность вокруг чего-то или участок врача, почтальона.',
      'A district of a city is dzielnica; rejon is the area around something, or a postman’s round.',
    ]
  ),
  prezentować: page(
    [
      'Pokazywać coś ludziom, żeby to poznali. „Dobrze się prezentować” to dobrze wyglądać.',
      'Показывать что-то людям, чтобы они познакомились.',
      'To show something to people so that they get to know it.',
    ],
    [
      [
        '*prezentować* wyniki badań',
        'представлять результаты исследования',
        'to present research results',
      ],
      [
        '*zaprezentuję* wam swój pomysł',
        'я представлю вам свою идею',
        'I’ll present my idea to you',
      ],
      ['świetnie się *prezentujesz*', 'ты отлично выглядишь', 'you look great'],
      [
        'autor *zaprezentował* nową książkę',
        'автор представил новую книгу',
        'the author presented a new book',
      ],
      [
        'sklepy *prezentują* nowe kolekcje',
        'магазины показывают новые коллекции',
        'the shops are showing their new collections',
      ],
    ],
    [
      [
        'Teodor *zaprezentował* plan przeprowadzki na czternastu slajdach. Mamy jedną szafę.',
        'Теодор представил план переезда на четырнадцати слайдах. У нас один шкаф.',
        'Teodor presented his moving plan on fourteen slides. We have one wardrobe.',
      ],
      [
        'Muzeum *prezentuje* teraz wystawę starych rowerów.',
        'Музей сейчас показывает выставку старых велосипедов.',
        'The museum is currently showing an exhibition of old bicycles.',
      ],
      [
        'W tym garniturze naprawdę dobrze się *prezentujesz*.',
        'В этом костюме ты и правда отлично смотришься.',
        'You really look good in that suit.',
      ],
    ],
    [
      ['*prezentować* się elegancko', 'выглядеть элегантно', 'to look elegant'],
      ['*zaprezentować* ofertę', 'представить предложение', 'to present an offer'],
    ],
    [
      'Prezentować – это показывать, а не «дарить»: подарить по-польски podarować или dać w prezencie.',
      'Prezentować means to show, not to give as a present: that is dać w prezencie.',
    ]
  ),
  utworzyć: page(
    [
      'Sprawić, że powstaje coś nowego, na przykład grupa, firma albo folder.',
      'Сделать так, что появляется что-то новое: группа, фирма, папка.',
      'To bring something new into being: a group, a company, a folder.',
    ],
    [
      ['*utworzyć* nowy folder', 'создать новую папку', 'to create a new folder'],
      ['*utworzę* dla nas grupę', 'я создам для нас группу', 'I’ll set up a group for us'],
      ['dzieci *utworzyły* koło', 'дети образовали круг', 'the children formed a circle'],
      ['*utwórz* nowe hasło', 'создай новый пароль', 'create a new password'],
      ['razem *utworzymy* zespół', 'вместе мы составим команду', 'together we’ll make a team'],
    ],
    [
      [
        'Karolina *utworzyła* czat rodzinny i już po godzinie go wyciszyła.',
        'Каролина создала семейный чат и уже через час отключила в нём звук.',
        'Karolina set up a family chat and muted it within the hour.',
      ],
      [
        'Żeby złożyć wniosek przez internet, trzeba najpierw *utworzyć* konto.',
        'Чтобы подать заявление через интернет, сначала нужно создать учётную запись.',
        'To apply online you first have to create an account.',
      ],
      [
        'W naszym bloku *utworzyli* klub miłośników ciszy. Spotkania są bardzo głośne.',
        'В нашем доме создали клуб любителей тишины. Собрания у них очень шумные.',
        'They’ve formed a silence lovers’ club in our block. Its meetings are very loud.',
      ],
    ],
    [
      ['*utworzyć* rząd', 'сформировать правительство', 'to form a government'],
      ['*utworzyć* konto', 'создать аккаунт', 'to create an account'],
    ]
  ),
  geniusz: page(
    [
      'Ktoś wyjątkowo mądry albo zdolny, a także sam ten wielki talent.',
      'Человек исключительного ума или таланта, а также сам этот талант.',
      'A person of exceptional mind or talent, and that talent itself.',
    ],
    [
      ['to prawdziwy *geniusz*', 'это настоящий гений', 'a real genius'],
      ['z niego żaden *geniusz*', 'звёзд с неба не хватает', 'he’s no genius'],
      ['mieć za męża *geniusza*', 'быть замужем за гением', 'to be married to a genius'],
      ['nie trzeba być *geniuszem*', 'не нужно быть гением', 'you don’t need to be a genius'],
      ['książka o *geniuszach*', 'книга о гениях', 'a book about geniuses'],
    ],
    [
      [
        'Nie trzeba być *geniuszem*, żeby wiedzieć, że lód na chodniku jest śliski.',
        'Не нужно быть гением, чтобы понимать, что лёд на тротуаре скользкий.',
        'You don’t need to be a genius to know that ice on the pavement is slippery.',
      ],
      [
        'Profesor to *geniusz* matematyki, ale drzwi z napisem „ciągnąć” pcha.',
        'Профессор – гений математики, но дверь с надписью «на себя» он толкает.',
        'The professor is a mathematical genius, but he pushes the door marked “pull”.',
      ],
      [
        'W szkole uważali ją za *geniusza*, więc bała się dostać czwórkę.',
        'В школе её считали гением, и она боялась получить четвёрку.',
        'At school they thought she was a genius, so she was afraid of getting a B.',
      ],
    ],
    [
      ['matematyczny *geniusz*', 'математический гений', 'a mathematical genius'],
      ['mieć przebłysk *geniuszu*', 'испытать проблеск гениальности', 'to have a flash of genius'],
    ]
  ),
  lotniczy: page(
    [
      'Związany z samolotami i lataniem.',
      'Связанный с самолётами и полётами.',
      'To do with planes and flying.',
    ],
    [
      ['bilet *lotniczy*', 'авиабилет', 'a plane ticket'],
      ['linie *lotnicze*', 'авиакомпания', 'an airline'],
      ['katastrofa *lotnicza*', 'авиакатастрофа', 'a plane crash'],
      ['przesyłka pocztą *lotniczą*', 'отправление авиапочтой', 'an airmail parcel'],
      ['pokazy *lotnicze*', 'авиашоу', 'an air show'],
    ],
    [
      [
        'Linie *lotnicze* zgubiły mi walizkę, ale przysłały bardzo miłą wiadomość.',
        'Авиакомпания потеряла мой чемодан, зато прислала очень милое сообщение.',
        'The airline lost my suitcase but sent me a very nice message.',
      ],
      [
        'Przesyłkę *lotniczą* wysłali w piątek, powinna już być na miejscu.',
        'Авиапосылку отправили в пятницу, она уже должна быть на месте.',
        'The airmail parcel was sent on Friday, so it should be there by now.',
      ],
      [
        'W sobotę jedziemy na pokazy *lotnicze*, Teodor wziął lornetkę i drabinkę.',
        'В субботу мы едем на авиашоу, Теодор взял бинокль и стремянку.',
        'On Saturday we’re going to an air show, and Teodor has packed binoculars and a stepladder.',
      ],
    ],
    [
      ['komunikacja *lotnicza*', 'воздушное сообщение', 'air transport'],
      ['port *lotniczy*', 'аэропорт', 'an airport'],
    ]
  ),
  zapis: page(
    [
      'To, co ktoś zapisał albo nagrał. „Zapisy” to też przyjmowanie chętnych na kurs.',
      'То, что записано. А zapisy – это ещё и запись на курсы.',
      'Something written or recorded. In the plural also signing up for a course.',
    ],
    [
      ['*zapis* rozmowy', 'запись разговора', 'a transcript of a conversation'],
      ['trwają *zapisy* na kurs', 'идёт запись на курс', 'enrolment for the course is open'],
      [
        'zgodnie z *zapisem* w umowie',
        'согласно пункту договора',
        'in line with a clause in the contract',
      ],
      ['w tym *zapisie* jest błąd', 'в этой записи ошибка', 'there’s a mistake in this entry'],
      ['koniec *zapisów* w piątek', 'запись закрывается в пятницу', 'sign-up closes on Friday'],
    ],
    [
      [
        '*Zapisy* na basen ruszają w poniedziałek o ósmej, czyli w praktyce o szóstej.',
        'Запись в бассейн открывается в понедельник в восемь, то есть на деле в шесть.',
        'Swimming sign-up opens on Monday at eight, which in practice means six.',
      ],
      [
        'Proszę dokładnie przeczytać *zapis* o kaucji.',
        'Внимательно прочтите пункт о залоге.',
        'Please read the clause about the deposit carefully.',
      ],
      [
        'Profesor wymyślił własny *zapis* nutowy i teraz sam nie umie go odczytać.',
        'Профессор придумал собственную нотную запись и теперь сам не может её прочитать.',
        'The professor invented his own musical notation and now can’t read it himself.',
      ],
    ],
    [
      ['*zapisy* na zajęcia', 'запись на занятия', 'sign-up for classes'],
      ['*zapis* w umowie', 'пункт договора', 'a clause in a contract'],
    ]
  ),
  standard: page(
    [
      'To, jak coś powinno wyglądać albo jak jest zwykle.',
      'Принятый уровень или то, как обычно бывает.',
      'The accepted level, or how things usually are.',
    ],
    [
      ['wysoki *standard*', 'высокий уровень', 'a high standard'],
      ['pokój o podwyższonym *standardzie*', 'номер повышенной комфортности', 'a superior room'],
      ['nowe *standardy* obsługi', 'новые стандарты обслуживания', 'new service standards'],
      ['odbiegać od *standardu*', 'отклоняться от нормы', 'to fall outside the norm'],
      ['zgodnie ze *standardami*', 'в соответствии со стандартами', 'in line with standards'],
    ],
    [
      [
        'Klimatyzacja to już w nowych autobusach *standard*.',
        'Кондиционер в новых автобусах – уже норма.',
        'Air conditioning is standard on new buses by now.',
      ],
      [
        'Korek na tej ulicy to *standard*, dziwny jest dzień bez korka.',
        'Пробка на этой улице – обычное дело, странно, когда её нет.',
        'A jam on this street is standard; a day without one is what’s odd.',
      ],
      [
        'Szarlotka ma swoje *standardy*: do herbaty musi być ciasto.',
        'У Шарлотки свои стандарты: к чаю должен быть пирог.',
        'Szarlotka has standards: tea must come with cake.',
      ],
    ],
    [
      ['*standard* życia', 'уровень жизни', 'standard of living'],
      ['spełniać *standardy*', 'соответствовать стандартам', 'to meet standards'],
    ],
    [
      '«Стандартный» по-польски standardowy, а «уровень жизни» чаще говорят standard życia или poziom życia.',
      'The adjective is standardowy: standardowy pokój, a standard room.',
    ]
  ),
  pominąć: page(
    [
      'Nie zrobić, nie powiedzieć albo nie wziąć pod uwagę jakiejś części.',
      'Что-то не сделать, не сказать или не учесть.',
      'Not to do, say or count some part of something.',
    ],
    [
      ['*pomiń* reklamę', 'пропусти рекламу', 'skip the ad'],
      ['*pominęli* mnie na liście', 'меня пропустили в списке', 'they left me off the list'],
      ['nikogo nie *pominę*', 'я никого не пропущу', 'I won’t leave anybody out'],
      [
        '*pomijamy* drobne wyjątki',
        'мелкие исключения мы не считаем',
        'we’ll leave aside a few exceptions',
      ],
      [
        'często *pomijasz* śniadanie?',
        'ты часто пропускаешь завтрак?',
        'do you often skip breakfast?',
      ],
    ],
    [
      [
        'Nie *pomijaj* żadnego pola w formularzu, bo urząd go odeśle.',
        'Не пропускай в бланке ни одного поля, иначе бланк вернут.',
        'Don’t skip any box on the form, or the office will send it back.',
      ],
      [
        'W przepisie *pominęłam* cukier i teraz nazywam to ciastem wytrawnym.',
        'В рецепте я пропустила сахар и теперь называю это несладким пирогом.',
        'I left the sugar out of the recipe, and now I call it a savoury cake.',
      ],
      [
        'Teodor wysłał zaproszenia i *pominął* tylko jedną osobę: siebie.',
        'Теодор разослал приглашения и пропустил только одного человека – себя.',
        'Teodor sent out the invitations and left out just one person: himself.',
      ],
    ],
    [
      ['*pominąć* milczeniem', 'обойти молчанием', 'to pass over in silence'],
      ['*pominąć* szczegóły', 'опустить подробности', 'to leave out the details'],
    ],
    [
      'Pominąć – это «пропустить, не учесть». «Пропустить автобус» – spóźnić się na autobus, а «пропустить вперёд» – przepuścić.',
      'To miss a bus is spóźnić się na autobus, not pominąć.',
    ]
  ),
  liczny: page(
    [
      'Złożony z wielu osób. W liczbie mnogiej: tacy, których jest dużo.',
      'Состоящий из большого числа людей или вещей.',
      'Made up of a lot of people or things.',
    ],
    [
      ['*liczna* rodzina', 'большая семья', 'a large family'],
      ['po *licznych* prośbach', 'после многочисленных просьб', 'after numerous requests'],
      ['coraz *liczniejszy* tłum', 'всё более многочисленная толпа', 'an ever larger crowd'],
      ['z *licznymi* błędami', 'с многочисленными ошибками', 'with numerous mistakes'],
      ['w *licznym* gronie', 'большой компанией', 'in a large group'],
    ],
    [
      [
        'Mimo *licznych* ostrzeżeń pan Rudek usiadł na świeżo pomalowanej ławce.',
        'Несмотря на многочисленные предупреждения, Рудек сел на свежевыкрашенную лавочку.',
        'Despite numerous warnings, Rudek sat down on the freshly painted bench.',
      ],
      [
        '*Liczne* skargi mieszkańców pomogły: ulicę wreszcie oświetlono.',
        'Многочисленные жалобы жителей помогли: улицу наконец осветили.',
        'The residents’ numerous complaints worked: the street has lights at last.',
      ],
      [
        'Stary dom ma *liczne* zalety i jeszcze liczniejsze dziury.',
        'У старого дома многочисленные достоинства и ещё более многочисленные дыры.',
        'The old house has numerous virtues and even more numerous holes.',
      ],
    ],
    [
      ['*liczne* grono', 'многочисленный круг', 'a large circle of people'],
      ['*liczne* przykłady', 'многочисленные примеры', 'numerous examples'],
    ]
  ),
  pomieszczenie: page(
    [
      'Pokój albo inne miejsce w budynku, otoczone ścianami.',
      'Комната или другое пространство внутри здания, со стенами.',
      'A room or another enclosed space inside a building.',
    ],
    [
      ['małe *pomieszczenie*', 'маленькое помещение', 'a small room'],
      ['zakaz palenia w *pomieszczeniach*', 'курить в помещениях запрещено', 'no smoking indoors'],
      ['klucz do *pomieszczenia*', 'ключ от помещения', 'the key to the room'],
      ['biuro ma pięć *pomieszczeń*', 'в офисе пять помещений', 'the office has five rooms'],
      ['między *pomieszczeniami*', 'между помещениями', 'between the rooms'],
    ],
    [
      [
        'Proszę przewietrzyć *pomieszczenie* po malowaniu.',
        'Проветрите, пожалуйста, помещение после покраски.',
        'Please air the room after painting.',
      ],
      [
        'W piwnicy jest *pomieszczenie* na rowery, a w nim głównie stare kanapy.',
        'В подвале есть помещение для велосипедов, а в нём в основном старые диваны.',
        'There’s a bike room in the cellar, and it mostly holds old sofas.',
      ],
      [
        'Profesor szukał wyjścia i zwiedził wszystkie *pomieszczenia* gospodarcze.',
        'Профессор искал выход и обошёл все подсобные помещения.',
        'Looking for the way out, the professor toured all the utility rooms.',
      ],
    ],
    [
      ['*pomieszczenie* gospodarcze', 'подсобное помещение', 'a utility room'],
      ['w zamkniętych *pomieszczeniach*', 'в закрытых помещениях', 'indoors'],
    ]
  ),
  choćby: page(
    [
      'Mówisz tak o czymś małym albo o warunku, który niczego nie zmienia.',
      'О самом малом («хотя бы») или об условии, которое ничего не изменит («даже если бы»).',
      'For the bare minimum, or for a condition that would change nothing.',
    ],
    [
      ['wpadnij *choćby* na herbatę', 'загляни хоть на чай', 'drop in, if only for tea'],
      ['*choćby* dzisiaj', 'хоть сегодня', 'today, for that matter'],
      [
        'nie wyjdę, *choćby* się paliło',
        'не выйду, хоть пожар',
        'I’m not going out, not even if there’s a fire',
      ],
      [
        'weź *choćby* ten przykład',
        'возьмём хотя бы этот пример',
        'take this example, for instance',
      ],
    ],
    [
      [
        '*Choćby* padało przez cały tydzień, i tak pojedziemy pod namiot.',
        'Даже если всю неделю будет лить, мы всё равно поедем с палаткой.',
        'Even if it rains all week, we’re still going camping.',
      ],
      [
        'Czy możesz mi pomóc *choćby* przez godzinę?',
        'Ты можешь мне помочь хотя бы часок?',
        'Can you help me, even for just an hour?',
      ],
      [
        'Pan Rudek nie wstanie z fotela, *choćby* przyjechała orkiestra dęta.',
        'Рудек не встанет с кресла, даже если приедет духовой оркестр.',
        'Rudek won’t get out of his armchair even if a brass band turns up.',
      ],
    ],
    [
      ['*choćby* nie wiem co', 'что бы ни случилось', 'no matter what'],
      ['*choćby* na chwilę', 'хоть на минутку', 'if only for a moment'],
    ]
  ),
  towarzysz: page(
    [
      'Ktoś, kto razem z tobą idzie, jedzie albo coś przeżywa.',
      'Тот, кто вместе с тобой идёт, едет или что-то переживает.',
      'Somebody who travels or goes through something with you.',
    ],
    [
      ['*towarzysz* podróży', 'попутчик', 'a travelling companion'],
      [
        'szukać *towarzysza* na wyprawę',
        'искать спутника для похода',
        'to look for a companion for a trip',
      ],
      ['być dobrym *towarzyszem*', 'быть хорошим компаньоном', 'to make good company'],
      ['pożegnać *towarzyszy*', 'попрощаться с товарищами', 'to say goodbye to your companions'],
      [
        'z *towarzyszami* wyprawy',
        'с товарищами по экспедиции',
        'with the others from the expedition',
      ],
    ],
    [
      [
        'Mój *towarzysz* z przedziału spał od Warszawy i obudził się za Gdańskiem.',
        'Мой сосед по купе спал от Варшавы и проснулся уже за Гданьском.',
        'My companion in the compartment slept from Warsaw and woke up past Gdańsk.',
      ],
      [
        'Karolina szuka *towarzyszy* na weekendowy wyjazd w góry.',
        'Каролина ищет попутчиков для поездки в горы на выходные.',
        'Karolina is looking for companions for a weekend in the mountains.',
      ],
      [
        'W starym filmie wszyscy mówią do siebie „*towarzyszu*”, nawet do kelnera.',
        'В старом фильме все обращаются друг к другу «товарищ», даже к официанту.',
        'In the old film everybody calls everybody “comrade”, even the waiter.',
      ],
    ],
    [
      ['*towarzysz* niedoli', 'товарищ по несчастью', 'a companion in misfortune'],
      ['*towarzysz* zabaw', 'товарищ по играм', 'a playmate'],
    ],
    [
      'Обычный «товарищ» по-польски kolega или przyjaciel. Towarzysz – это спутник или партийное обращение из прошлого.',
      'An ordinary mate is kolega; towarzysz is a companion, or the old party form of address.',
    ]
  ),
  'doczekać się': page(
    [
      'Czekać tak długo, aż to, na co czekasz, w końcu przyjdzie.',
      'Ждать так долго, что ожидаемое наконец случается.',
      'To wait until the thing you were waiting for finally comes.',
    ],
    [
      ['nie mogę *się doczekać*', 'жду не дождусь', 'I can’t wait'],
      ['*doczekasz się* kary', 'ты дождёшься наказания', 'you’ll be punished if you go on'],
      ['*doczekali się* wnuków', 'они дождались внуков', 'they have lived to see grandchildren'],
      ['nie *doczekała się* odpowiedzi', 'она так и не получила ответа', 'she never got an answer'],
      [
        'film *doczeka się* drugiej części',
        'у фильма будет продолжение',
        'the film is to get a sequel',
      ],
    ],
    [
      [
        'Nie mogę *się doczekać* urlopu, już spakowałam klapki.',
        'Жду не дождусь отпуска, уже упаковала шлёпки.',
        'I can’t wait for my holiday, I’ve already packed my flip-flops.',
      ],
      [
        'Czekaliśmy na kelnera tak długo, że *doczekaliśmy się* nowej karty.',
        'Мы ждали официанта так долго, что дождались нового меню.',
        'We waited so long for the waiter that the new menu arrived.',
      ],
      [
        'Nasza ulica w końcu *doczekała się* chodnika.',
        'Наша улица наконец дождалась тротуара.',
        'Our street has finally got a pavement.',
      ],
    ],
    [
      ['nie móc *się doczekać*', 'не мочь дождаться', 'to be unable to wait'],
      ['*doczekać się* odpowiedzi', 'дождаться ответа', 'to get an answer at last'],
    ],
    [
      'Того, чего дождались, стоит в родительном: doczekać się odpowiedzi. Без się doczekać значит «дожить»: doczekać wiosny.',
      'What you have waited for takes the genitive: doczekać się odpowiedzi.',
    ]
  ),
  pełnić: page(
    [
      'Mieć jakąś rolę, funkcję albo obowiązek i go wykonywać.',
      'Иметь какую-то должность или обязанность и выполнять её.',
      'To have a role or a duty and carry it out.',
    ],
    [
      ['*pełnić* funkcję dyrektora', 'исполнять обязанности директора', 'to act as director'],
      ['apteka *pełni* dyżur', 'аптека дежурит', 'the chemist’s is on night duty'],
      ['stół *pełnił* rolę biurka', 'стол служил письменным', 'the table served as a desk'],
      ['*pełnimy* dyżury na zmianę', 'мы дежурим по очереди', 'we take turns on duty'],
      ['*pełnili* straż', 'они несли караул', 'they stood guard'],
    ],
    [
      [
        'Która apteka *pełni* dziś nocny dyżur?',
        'Какая аптека сегодня дежурит ночью?',
        'Which chemist’s is open all night today?',
      ],
      [
        'Teodor *pełni* rolę przewodnika, choć sam jest tu pierwszy raz.',
        'Теодор выступает в роли гида, хотя сам здесь впервые.',
        'Teodor is acting as guide although it’s his first time here.',
      ],
      [
        'Karton po telewizorze od miesiąca *pełni* u nas funkcję stolika.',
        'Коробка из-под телевизора уже месяц служит у нас столиком.',
        'A television box has been serving as our coffee table for a month.',
      ],
    ],
    [
      ['*pełnić* dyżur', 'дежурить', 'to be on duty'],
      ['*pełnić* funkcję', 'исполнять функцию', 'to serve a function'],
    ],
    [
      'Исполнять роль в спектакле – grać rolę. Pełnić rolę – быть кем-то по обязанности или служить чем-то.',
      'A part in a play is grać rolę; pełnić rolę is to serve as something.',
    ]
  ),
  zaliczyć: page(
    [
      'Zdać coś w szkole albo na studiach. Też uznać, że coś należy do jakiejś grupy.',
      'Получить зачёт по предмету. А ещё отнести к какой-то группе.',
      'To pass a course. Also to count something as part of a group.',
    ],
    [
      ['*zaliczyć* sesję', 'закрыть сессию', 'to get through the exams'],
      ['*zaliczam* go do przyjaciół', 'я причисляю его к друзьям', 'I count him as a friend'],
      ['*zaliczyliśmy* trzy muzea', 'мы отметились в трёх музеях', 'we ticked off three museums'],
      ['sędzia nie *zaliczył* gola', 'судья не засчитал гол', 'the referee disallowed the goal'],
      [
        '*zaliczy* mi pan ćwiczenia?',
        'вы поставите мне зачёт?',
        'will you give me a pass for the classes?',
      ],
    ],
    [
      [
        'Profesor *zaliczył* wszystkim, bo zgubił listę z ocenami.',
        'Профессор поставил зачёт всем, потому что потерял ведомость.',
        'The professor passed everyone because he had lost the list of marks.',
      ],
      [
        'Pomidora *zaliczamy* do owoców czy do warzyw?',
        'Помидор мы относим к фруктам или к овощам?',
        'Do we count a tomato as a fruit or a vegetable?',
      ],
      [
        'Dzejson *zaliczył* dziś dwie siłownie, bo w pierwszej nie było lustra.',
        'Джейсон сегодня отметился в двух спортзалах: в первом не было зеркала.',
        'Dzejson fitted in two gyms today because the first had no mirror.',
      ],
    ],
    [
      ['*zaliczyć* przedmiot', 'сдать предмет', 'to pass a subject'],
      ['*zaliczyć* wpadkę', 'оплошать', 'to make a blunder'],
    ],
    [
      'Зачёт по-польски zaliczenie, а «причислить к» – zaliczyć do с родительным: do przyjaciół.',
      'A course credit is zaliczenie; to count among is zaliczyć do with the genitive.',
    ]
  ),
  stawka: page(
    [
      'Ile płaci się za godzinę, sztukę albo usługę. Też to, o co się gra.',
      'Сколько платят за час или услугу. Ещё – то, что стоит на кону.',
      'The price per hour or per service. Also what is at stake.',
    ],
    [
      ['*stawka* godzinowa', 'почасовая ставка', 'an hourly rate'],
      ['pracować za niską *stawkę*', 'работать по низкой ставке', 'to work for a low rate'],
      ['nowe *stawki* podatku', 'новые налоговые ставки', 'new tax rates'],
      [
        'zmiana *stawek* za śmieci',
        'изменение тарифов на вывоз мусора',
        'a change in refuse charges',
      ],
      ['gra o wysoką *stawkę*', 'игра по-крупному', 'a game for high stakes'],
    ],
    [
      [
        'Jaką ma pan *stawkę* za pomalowanie jednego pokoju?',
        'Сколько вы берёте за покраску одной комнаты?',
        'What do you charge for painting one room?',
      ],
      [
        'Od nowego roku gmina podnosi *stawki* za wywóz śmieci.',
        'С нового года гмина повышает тарифы на вывоз мусора.',
        'From the new year the council is putting up refuse charges.',
      ],
      [
        '*Stawką* w tej grze jest ostatni kawałek sernika, więc nikt nie żartuje.',
        'На кону в этой игре последний кусок чизкейка, так что всем не до шуток.',
        'The stake in this game is the last slice of cheesecake, so nobody is joking.',
      ],
    ],
    [
      ['*stawka* podatku', 'налоговая ставка', 'a tax rate'],
      ['*stawka* za godzinę', 'ставка за час', 'the rate per hour'],
    ],
    [
      '«Сделать ставку» на кого-то – postawić na kogoś. А процентная ставка – stopa procentowa, не stawka.',
      'To bet on somebody is postawić na kogoś. An interest rate is stopa procentowa, not stawka.',
    ]
  ),
  utrzymanie: page(
    [
      'Pieniądze na życie albo na to, żeby coś dalej działało.',
      'Деньги на жизнь или на то, чтобы что-то оставалось в порядке.',
      'The money it takes to live, or to keep something going.',
    ],
    [
      ['zarabiać na *utrzymanie*', 'зарабатывать на жизнь', 'to earn a living'],
      ['koszty *utrzymania*', 'расходы на содержание', 'upkeep costs'],
      ['być na czyimś *utrzymaniu*', 'быть на чьём-то содержании', 'to be supported by somebody'],
      [
        'mieć kłopot z *utrzymaniem* rodziny',
        'с трудом содержать семью',
        'to struggle to support a family',
      ],
      [
        'walka o *utrzymanie* w lidze',
        'борьба за то, чтобы остаться в лиге',
        'the fight to stay in the league',
      ],
    ],
    [
      [
        'Po studiach muszę sama zarabiać na *utrzymanie*.',
        'После учёбы мне придётся самой зарабатывать на жизнь.',
        'After university I’ll have to earn my own living.',
      ],
      [
        'Koszty *utrzymania* w dużym mieście rosną szybciej niż pensje.',
        'Стоимость жизни в большом городе растёт быстрее зарплат.',
        'The cost of living in a big city is rising faster than wages.',
      ],
      [
        'Dorosły syn wrócił na nasze *utrzymanie* i na naszą kanapę.',
        'Взрослый сын вернулся к нам на содержание и на наш диван.',
        'Our grown-up son is living off us again, and on our sofa.',
      ],
    ],
    [
      ['*utrzymanie* porządku', 'поддержание порядка', 'keeping order'],
      ['środki na *utrzymanie*', 'средства к существованию', 'means of support'],
    ],
    [
      'Не «содержание» книги: это treść. А alimenty – деньги на содержание ребёнка.',
      'The contents of a book are treść, not utrzymanie.',
    ]
  ),
  tunel: page(
    [
      'Długie przejście albo droga pod ziemią, pod górą lub pod wodą.',
      'Длинный проезд под землёй, под горой или под водой.',
      'A long passage under the ground, a mountain or water.',
    ],
    [
      ['nowy *tunel*', 'новый тоннель', 'a new tunnel'],
      ['jechać przez *tunel*', 'ехать через тоннель', 'to drive through a tunnel'],
      ['za *tunelem*', 'за тоннелем', 'past the tunnel'],
      ['budowa *tunelu*', 'строительство тоннеля', 'tunnel construction'],
      [
        'pomidory w *tunelach* foliowych',
        'помидоры в плёночных теплицах',
        'tomatoes in polytunnels',
      ],
    ],
    [
      [
        'Żeby dojść na peron trzeci, trzeba przejść *tunelem*.',
        'Чтобы попасть на третью платформу, надо пройти по тоннелю.',
        'To get to platform three you have to go through the underpass.',
      ],
      [
        '*Tunel* pod rzeką miał być gotowy dwa lata temu.',
        'Тоннель под рекой должны были сдать ещё два года назад.',
        'The tunnel under the river was meant to be ready two years ago.',
      ],
      [
        'Profesor widzi już światełko w *tunelu*: zostało mu tylko sto prac do sprawdzenia.',
        'Профессор уже видит свет в конце тоннеля: осталось проверить всего сто работ.',
        'The professor can see light at the end of the tunnel: only a hundred papers left to mark.',
      ],
    ],
    [
      ['światełko w *tunelu*', 'свет в конце тоннеля', 'light at the end of the tunnel'],
      ['*tunel* foliowy', 'плёночная теплица', 'a polytunnel'],
    ]
  ),
  tylny: page(
    ['Taki, który jest z tyłu.', 'Находящийся сзади.', 'Being at the back.'],
    [
      ['*tylne* koło', 'заднее колесо', 'the back wheel'],
      ['na *tylnym* siedzeniu', 'на заднем сиденье', 'on the back seat'],
      ['wyjść *tylnym* wyjściem', 'выйти через чёрный ход', 'to leave by the back exit'],
      ['w *tylnej* kieszeni', 'в заднем кармане', 'in the back pocket'],
      [
        'kot stoi na *tylnych* łapach',
        'кот стоит на задних лапах',
        'the cat is standing on its hind legs',
      ],
    ],
    [
      [
        'Telefon masz w *tylnej* kieszeni, a szukasz go od kwadransa.',
        'Телефон у тебя в заднем кармане, а ищешь ты его уже четверть часа.',
        'Your phone is in your back pocket, and you’ve been looking for it for fifteen minutes.',
      ],
      [
        'W moim rowerze nie działa *tylne* światło.',
        'У моего велосипеда не горит задний фонарь.',
        'The rear light on my bike doesn’t work.',
      ],
      [
        'Dzieci usiadły na *tylnym* siedzeniu i od razu zapytały, czy daleko jeszcze.',
        'Дети сели на заднее сиденье и сразу спросили, долго ли ещё.',
        'The children got into the back seat and at once asked if it was much further.',
      ],
    ],
    [
      ['*tylne* siedzenie', 'заднее сиденье', 'the back seat'],
      ['*tylne* wejście', 'задний вход', 'the back entrance'],
    ]
  ),
  wszechświat: page(
    [
      'Wszystko, co istnieje: cała przestrzeń z gwiazdami i planetami.',
      'Всё, что существует: всё пространство со звёздами и планетами.',
      'Everything that exists: all of space with its stars and planets.',
    ],
    [
      ['powstanie *wszechświata*', 'возникновение вселенной', 'the origin of the universe'],
      ['we *wszechświecie*', 'во вселенной', 'in the universe'],
      ['*wszechświat* się rozszerza', 'вселенная расширяется', 'the universe is expanding'],
      ['rządzić *wszechświatem*', 'править вселенной', 'to rule the universe'],
      ['równoległe *wszechświaty*', 'параллельные вселенные', 'parallel universes'],
    ],
    [
      [
        'Profesor tłumaczył, jak powstał *wszechświat*, i zapomniał o zupie na gazie.',
        'Профессор объяснял, как возникла вселенная, и забыл про суп на плите.',
        'The professor was explaining how the universe began and forgot the soup on the stove.',
      ],
      [
        'Czy we *wszechświecie* jest ktoś jeszcze oprócz nas?',
        'Есть ли во вселенной кто-то ещё, кроме нас?',
        'Is there anybody else in the universe besides us?',
      ],
      [
        'Mam wrażenie, że cały *wszechświat* wie, kiedy myję okna, i zaraz wysyła deszcz.',
        'Такое чувство, что вся вселенная знает, когда я мою окна, и сразу посылает дождь.',
        'I have a feeling the whole universe knows when I clean the windows and sends rain at once.',
      ],
    ],
    [
      ['tajemnice *wszechświata*', 'тайны вселенной', 'the mysteries of the universe'],
      ['centrum *wszechświata*', 'центр вселенной', 'the centre of the universe'],
    ]
  ),
  przypuszczać: page(
    [
      'Myśleć, że coś jest prawdopodobne, choć nie ma się pewności.',
      'Считать что-то вероятным, не зная наверняка.',
      'To think something likely without being sure.',
    ],
    [
      ['tak *przypuszczam*', 'я так полагаю', 'I suppose so'],
      ['można *przypuszczać*, że', 'можно предположить, что', 'one may assume that'],
      ['nikt nie *przypuszczał*', 'никто не предполагал', 'nobody had guessed'],
      ['*przypuszczamy*, że wróci', 'мы думаем, что он вернётся', 'we expect he’ll be back'],
      [
        'nie *przypuszczałam*, że to takie proste',
        'я и не думала, что это так просто',
        'I never imagined it was so easy',
      ],
    ],
    [
      [
        'Nigdy bym nie *przypuszczała*, że polubię wstawanie o szóstej. I słusznie.',
        'Никогда бы не подумала, что полюблю вставать в шесть. И правильно не подумала.',
        'I’d never have guessed I’d come to like getting up at six. And I was right.',
      ],
      [
        '*Przypuszczam*, że paczka dotrze dopiero w przyszłym tygodniu.',
        'Думаю, посылка придёт только на следующей неделе.',
        'I suppose the parcel won’t arrive until next week.',
      ],
      [
        'Teodor *przypuszczał*, że będzie padać, więc wziął dwie pary kaloszy.',
        'Теодор предположил, что пойдёт дождь, и взял две пары резиновых сапог.',
        'Teodor suspected it would rain, so he took two pairs of wellingtons.',
      ],
    ],
    [
      ['słusznie *przypuszczać*', 'справедливо полагать', 'to be right in supposing'],
      ['należy *przypuszczać*', 'надо полагать', 'presumably'],
    ],
    [
      '«Предположим, что…» – przypuśćmy, że… А «пропускать» кого-то вперёд – przepuszczać.',
      '“Let’s suppose” is przypuśćmy, że. To let somebody through is przepuszczać.',
    ]
  ),
  litera: page(
    [
      'Jeden znak alfabetu, na przykład a, b albo ż.',
      'Один знак алфавита: a, b или ż.',
      'A single sign of the alphabet, such as a, b or ż.',
    ],
    [
      ['duża *litera*', 'заглавная буква', 'a capital letter'],
      ['pisać małą *literą*', 'писать со строчной буквы', 'to write in lower case'],
      ['słowo na sześć *liter*', 'слово из шести букв', 'a six-letter word'],
      ['drukowanymi *literami*', 'печатными буквами', 'in block capitals'],
      ['wpisać *literę* w kratkę', 'вписать букву в клетку', 'to write a letter in the box'],
    ],
    [
      [
        'Proszę wypełnić formularz drukowanymi *literami*.',
        'Заполните, пожалуйста, бланк печатными буквами.',
        'Please fill in the form in block capitals.',
      ],
      [
        'W krzyżówce brakuje mi słowa na pięć *liter* i cierpliwości.',
        'В кроссворде мне не хватает слова из пяти букв и терпения.',
        'I’m missing a five-letter word in the crossword, and some patience.',
      ],
      [
        'Córka poznała już *literę* „k” i teraz widzi ją na każdym szyldzie.',
        'Дочка выучила букву «k» и теперь видит её на каждой вывеске.',
        'My daughter has learnt the letter “k” and now spots it on every shop sign.',
      ],
    ],
    [
      ['wielka *litera*', 'прописная буква', 'a capital letter'],
      ['*litera* po literze', 'буква за буквой', 'letter by letter'],
    ],
    [
      '«Письмо» по-польски list, а litera – только буква.',
      'A letter you post is list; litera is a letter of the alphabet.',
    ]
  ),
  faza: page(
    [
      'Jeden z etapów czegoś, co trwa i się zmienia.',
      'Один из этапов того, что длится и меняется.',
      'One of the stages of something that goes on and changes.',
    ],
    [
      ['*faza* księżyca', 'фаза луны', 'a phase of the moon'],
      ['wejść w nową *fazę*', 'вступить в новую фазу', 'to enter a new phase'],
      ['w końcowej *fazie*', 'на заключительном этапе', 'in the final stage'],
      ['podział na trzy *fazy*', 'деление на три этапа', 'a division into three stages'],
      ['po *fazie* grupowej', 'после группового этапа', 'after the group stage'],
    ],
    [
      [
        'Prace nad mostem weszły w ostatnią *fazę*.',
        'Работы над мостом вошли в завершающую стадию.',
        'Work on the bridge has entered its final phase.',
      ],
      [
        'Nasza drużyna odpadła już w *fazie* grupowej, ale stroje miała piękne.',
        'Наша команда вылетела ещё на групповом этапе, зато форма была красивая.',
        'Our team went out at the group stage, but their kit was lovely.',
      ],
      [
        'Dziecko przechodzi *fazę* pytań „dlaczego” i nie bierze urlopu.',
        'У ребёнка сейчас этап «почему», и отпуск он не берёт.',
        'The child is going through the “why” phase and takes no days off.',
      ],
    ],
    [
      ['*faza* przejściowa', 'переходный этап', 'a transitional stage'],
      ['*faza* snu', 'фаза сна', 'a phase of sleep'],
    ]
  ),
  tradycyjny: page(
    [
      'Taki jak od dawna, zgodny ze zwyczajem.',
      'Такой, как заведено издавна, по обычаю.',
      'Done the way it has long been done, according to custom.',
    ],
    [
      ['*tradycyjna* kuchnia', 'традиционная кухня', 'traditional cooking'],
      ['*tradycyjnym* sposobem', 'традиционным способом', 'the traditional way'],
      ['w *tradycyjnej* formie', 'в традиционной форме', 'in the traditional form'],
      ['*tradycyjne* stroje', 'традиционные костюмы', 'traditional costumes'],
      [
        'zwolennik *tradycyjnych* metod',
        'сторонник традиционных методов',
        'a believer in traditional methods',
      ],
    ],
    [
      [
        'Wolę *tradycyjną* książkę, bo nie muszę jej ładować.',
        'Я предпочитаю обычную книгу: её не надо заряжать.',
        'I prefer a traditional book because I don’t have to charge it.',
      ],
      [
        'Szarlotka piecze *tradycyjny* sernik bez rodzynek i nie przyjmuje uwag.',
        'Шарлотка печёт традиционный чизкейк без изюма и замечаний не принимает.',
        'Szarlotka bakes a traditional cheesecake without raisins and takes no comments.',
      ],
      [
        'Po *tradycyjnym* obiedzie u babci wszyscy potrzebują tradycyjnej drzemki.',
        'После традиционного обеда у бабушки всем нужен традиционный дневной сон.',
        'After a traditional dinner at grandma’s everyone needs the traditional nap.',
      ],
    ],
    [
      ['*tradycyjna* rodzina', 'традиционная семья', 'a traditional family'],
      ['*tradycyjna* poczta', 'обычная почта', 'snail mail'],
    ]
  ),
  powiat: page(
    [
      'Część województwa: kilka gmin razem. Na czele powiatu stoi starosta.',
      'Часть воеводства из нескольких гмин. Польский аналог района.',
      'A part of a province made up of several communes, run by a starosta.',
    ],
    [
      ['mieszkać w *powiecie*', 'жить в повяте', 'to live in the county'],
      ['dwa sąsiednie *powiaty*', 'два соседних повята', 'two neighbouring counties'],
      ['autobus do sąsiedniego *powiatu*', 'автобус в соседний повят', 'a bus to the next county'],
      ['w wielu *powiatach*', 'во многих повятах', 'in many counties'],
      ['szkoły z całego *powiatu*', 'школы со всего повята', 'schools from all over the county'],
    ],
    [
      [
        'Samochód rejestruje się w wydziale komunikacji swojego *powiatu*.',
        'Машину регистрируют в транспортном отделе своего повята.',
        'You register a car at the transport department of your county.',
      ],
      [
        'W naszym *powiecie* ostrzegają dziś przed silnym wiatrem.',
        'В нашем повяте сегодня предупреждают о сильном ветре.',
        'There’s a warning of strong wind in our county today.',
      ],
      [
        'Bociana jest najsłynniejszą śpiewaczką w *powiecie*, bo drugiej nie ma.',
        'Бочана – самая знаменитая певица в повяте, потому что другой там нет.',
        'Bociana is the most famous singer in the county, there being no other.',
      ],
    ],
    [
      ['miasto na prawach *powiatu*', 'город на правах повята', 'a city with county status'],
      ['mistrzostwa *powiatu*', 'чемпионат повята', 'the county championships'],
    ]
  ),
  szereg: page(
    [
      'Osoby albo rzeczy stojące jedna obok drugiej. „Szereg czegoś” to dużo.',
      'Люди или вещи в ряд. А szereg czegoś – это «целый ряд», много.',
      'People or things side by side. Szereg of something means quite a number.',
    ],
    [
      ['cały *szereg* problemów', 'целый ряд проблем', 'a whole series of problems'],
      ['stanąć w *szeregu*', 'встать в шеренгу', 'to line up'],
      ['wystąpić z *szeregu*', 'выйти из строя', 'to step out of the line'],
      ['z *szeregiem* pytań', 'с рядом вопросов', 'with a number of questions'],
      ['w pierwszych *szeregach*', 'в первых рядах', 'in the front ranks'],
    ],
    [
      [
        'Trener kazał dzieciom stanąć w *szeregu* i od razu powstały dwa koła.',
        'Тренер велел детям построиться в шеренгу, и тут же получились два круга.',
        'The coach told the children to line up, and two circles appeared at once.',
      ],
      [
        'Po remoncie wyszedł na jaw cały *szereg* usterek.',
        'После ремонта всплыл целый ряд недоделок.',
        'A whole series of faults came to light after the renovation.',
      ],
      [
        'Pan Rudek ma *szereg* zastrzeżeń do porannego śpiewania Bociany.',
        'У Рудека есть ряд возражений против утреннего пения Бочаны.',
        'Rudek has a number of objections to Bociana’s morning singing.',
      ],
    ],
    [
      ['*szereg* zmian', 'ряд изменений', 'a series of changes'],
      ['wyjść przed *szereg*', 'высунуться вперёд', 'to step out of line'],
    ],
    [
      '«Ряд» в зале или кинотеатре – rząd: miejsce w trzecim rzędzie. Szereg – шеренга или «много».',
      'A row of seats is rząd, not szereg.',
    ]
  ),
  przyciągnąć: page(
    [
      'Ciągnąc, przybliżyć coś do siebie. Też sprawić, że ludzie przychodzą zainteresowani.',
      'Подтянуть к себе. А ещё – вызвать интерес, так что люди приходят.',
      'To draw something closer. Also to make people come out of interest.',
    ],
    [
      ['*przyciągać* uwagę', 'привлекать внимание', 'to catch the eye'],
      ['*przyciągnij* krzesło', 'придвинь стул', 'pull up a chair'],
      ['wystawa *przyciągnęła* tłumy', 'выставка привлекла толпы', 'the exhibition drew crowds'],
      [
        '*przyciągamy* nowych klientów',
        'мы привлекаем новых клиентов',
        'we’re attracting new customers',
      ],
      ['przeciwieństwa się *przyciągają*', 'противоположности притягиваются', 'opposites attract'],
    ],
    [
      [
        'Darmowe próbki sera zawsze *przyciągają* kolejkę.',
        'Бесплатная дегустация сыра всегда собирает очередь.',
        'Free cheese samples always draw a queue.',
      ],
      [
        '*Przyciągnij* sobie taboret i siadaj z nami.',
        'Придвинь себе табуретку и садись с нами.',
        'Pull up a stool and sit with us.',
      ],
      [
        'Czerwona kurtka Dzejsona *przyciąga* spojrzenia, i o to mu chodzi.',
        'Красная куртка Джейсона притягивает взгляды, чего он и добивается.',
        'Dzejson’s red jacket turns heads, which is the whole idea.',
      ],
    ],
    [
      ['*przyciągać* wzrok', 'притягивать взгляд', 'to draw the eye'],
      ['*przyciągnąć* turystów', 'привлечь туристов', 'to attract tourists'],
    ]
  ),
  zapas: page(
    [
      'To, co masz odłożone na później, na wypadek gdyby czegoś zabrakło.',
      'То, что припасено на потом.',
      'What you keep for later, for when the usual lot runs out.',
    ],
    [
      ['*zapas* kawy', 'запас кофе', 'a supply of coffee'],
      ['mieć coś w *zapasie*', 'иметь что-то в запасе', 'to have something in reserve'],
      ['kupić na *zapas*', 'купить впрок', 'to buy in advance'],
      ['z dużym *zapasem* czasu', 'с большим запасом времени', 'with plenty of time to spare'],
      ['robić *zapasy*', 'делать запасы', 'to stock up'],
    ],
    [
      [
        'Wyjdźmy wcześniej, żeby mieć godzinę *zapasu*.',
        'Давайте выйдем пораньше, чтобы был час в запасе.',
        'Let’s leave earlier so that we have an hour to spare.',
      ],
      [
        'W *zapasie* mam jeszcze jedną żarówkę, tylko nie pamiętam gdzie.',
        'У меня есть ещё одна лампочка про запас, только не помню где.',
        'I’ve got one more spare bulb, I just don’t remember where.',
      ],
      [
        'Pan Rudek robi *zapasy* zatyczek do uszu przed festiwalem na osiedlu.',
        'Рудек запасается берушами перед фестивалем во дворе.',
        'Rudek is stocking up on earplugs before the festival on the estate.',
      ],
    ],
    [
      ['na *zapas*', 'впрок', 'in advance'],
      ['martwić się na *zapas*', 'волноваться заранее', 'to worry before there’s any need'],
    ]
  ),
  pozdrawiać: page(
    [
      'Przesyłać komuś miłe słowa albo witać go z daleka.',
      'Передавать кому-то привет или здороваться издалека.',
      'To send somebody your regards or greet them from a distance.',
    ],
    [
      ['*pozdrawiam* serdecznie', 'с сердечным приветом', 'kind regards'],
      ['*pozdrów* mamę', 'передай привет маме', 'say hello to your mum'],
      [
        'ciocia *pozdrawia* z Zakopanego',
        'тётя шлёт привет из Закопане',
        'auntie sends greetings from Zakopane',
      ],
      ['*pozdrowię* go od ciebie', 'я передам ему от тебя привет', 'I’ll give him your regards'],
      [
        'kierowcy *pozdrawiają* się ręką',
        'водители машут друг другу',
        'drivers wave to each other',
      ],
    ],
    [
      [
        '*Pozdrawiam* znad morza, gdzie pada równie pięknie jak w domu.',
        'Привет с моря, где дождь идёт так же прекрасно, как дома.',
        'Greetings from the seaside, where it rains just as beautifully as at home.',
      ],
      [
        'Proszę *pozdrowić* panią doktor i jeszcze raz podziękować.',
        'Передайте, пожалуйста, привет доктору и ещё раз поблагодарите.',
        'Please give my regards to the doctor and thank her again.',
      ],
      [
        'Karolina *pozdrowiła* na antenie mamę, a mama nie słuchała radia.',
        'Каролина передала в эфире привет маме, а мама радио не слушала.',
        'Karolina said hello to her mum on air, and her mum wasn’t listening.',
      ],
    ],
    [
      ['serdecznie *pozdrawiać*', 'передавать сердечный привет', 'to send warm regards'],
      ['kazać *pozdrowić*', 'велеть кланяться', 'to ask to be remembered to'],
    ],
    [
      'Pozdrawiać – не «поздравлять»: поздравить с днём рождения – złożyć życzenia, с успехом – pogratulować.',
      'Pozdrawiać is to greet, not to congratulate: that is gratulować.',
    ]
  ),
  dookoła: page(
    [
      'Ze wszystkich stron albo po okręgu.',
      'Со всех сторон или по кругу.',
      'On every side, or in a circle.',
    ],
    [
      ['*dookoła* domu', 'вокруг дома', 'around the house'],
      ['podróż *dookoła* świata', 'путешествие вокруг света', 'a trip round the world'],
      ['rozejrzeć się *dookoła*', 'оглядеться по сторонам', 'to look around'],
      ['wszystko *dookoła*', 'всё вокруг', 'everything around'],
      ['płot *dookoła* ogrodu', 'забор вокруг сада', 'a fence round the garden'],
    ],
    [
      [
        'Rozejrzyj się *dookoła*, może klucze leżą gdzieś na widoku.',
        'Посмотри вокруг, может, ключи лежат где-то на виду.',
        'Have a look around, maybe the keys are lying somewhere in sight.',
      ],
      [
        '*Dookoła* stały kartony, a pośrodku spał kot.',
        'Кругом стояли коробки, а посередине спал кот.',
        'There were boxes all around, and a cat asleep in the middle.',
      ],
      [
        'Teodor chce objechać jezioro *dookoła* i już policzył postoje.',
        'Теодор хочет объехать озеро кругом и уже посчитал остановки.',
        'Teodor wants to cycle right round the lake and has already counted the stops.',
      ],
    ],
    [
      ['obejść coś *dookoła*', 'обойти что-то кругом', 'to walk right round something'],
      [
        'mieć oczy *dookoła* głowy',
        'всё замечать, иметь глаза на затылке',
        'to have eyes in the back of your head',
      ],
    ]
  ),
  tworzenie: page(
    [
      'Robienie czegoś, czego wcześniej nie było.',
      'Процесс, когда делают то, чего раньше не было.',
      'The act of making something that did not exist before.',
    ],
    [
      ['*tworzenie* nowych miejsc pracy', 'создание новых рабочих мест', 'job creation'],
      ['w trakcie *tworzenia*', 'в процессе создания', 'in the making'],
      ['pomagać przy *tworzeniu* gry', 'помогать в создании игры', 'to help create a game'],
      [
        'zajmować się *tworzeniem* stron',
        'заниматься созданием сайтов',
        'to make websites for a living',
      ],
      [
        'narzędzie do *tworzenia* filmów',
        'инструмент для создания фильмов',
        'a tool for making films',
      ],
    ],
    [
      [
        '*Tworzenie* budżetu domowego zaczęliśmy od kłótni o kawę.',
        'Составление семейного бюджета мы начали со ссоры из-за кофе.',
        'We started drawing up the household budget with a row about coffee.',
      ],
      [
        'Karolina zajmuje się *tworzeniem* audycji dla dzieci.',
        'Каролина занимается созданием передач для детей.',
        'Karolina makes programmes for children.',
      ],
      [
        'Przy *tworzeniu* konta trzeba podać adres mailowy.',
        'При создании учётной записи нужно указать адрес электронной почты.',
        'You have to give an email address when creating an account.',
      ],
    ],
    [
      ['*tworzenie* treści', 'создание контента', 'content creation'],
      ['proces *tworzenia*', 'процесс создания', 'the creative process'],
    ]
  ),
  kanapka: page(
    [
      'Kromka chleba albo bułka z czymś w środku lub na wierzchu.',
      'Хлеб или булка с начинкой.',
      'Bread or a roll with something on it or in it.',
    ],
    [
      ['*kanapka* z serem', 'бутерброд с сыром', 'a cheese sandwich'],
      ['zrobić sobie *kanapkę*', 'сделать себе бутерброд', 'to make yourself a sandwich'],
      ['talerz *kanapek*', 'тарелка бутербродов', 'a plate of sandwiches'],
      [
        'wyjść z domu z *kanapką* w ręce',
        'выйти из дома с бутербродом в руке',
        'to leave home with a sandwich in your hand',
      ],
      ['pudełko na *kanapki*', 'коробка для бутербродов', 'a lunch box'],
    ],
    [
      [
        'Zapakowałem ci dwie *kanapki* i jabłko do plecaka.',
        'Я положил тебе в рюкзак два бутерброда и яблоко.',
        'I’ve put two sandwiches and an apple in your rucksack.',
      ],
      [
        'Na imieninach w biurze były *kanapki* z jajkiem i ani słowa o pracy.',
        'На именинах в офисе были бутерброды с яйцом и ни слова о работе.',
        'The office name day had egg sandwiches and not a word about work.',
      ],
      [
        'Profesor zawinął *kanapkę* w ważny rachunek i teraz czyta go z masłem.',
        'Профессор завернул бутерброд в важный счёт и теперь читает его с маслом.',
        'The professor wrapped his sandwich in an important bill and is now reading it with butter.',
      ],
    ],
    [
      ['*kanapka* z szynką', 'бутерброд с ветчиной', 'a ham sandwich'],
      ['*kanapki* do szkoły', 'бутерброды в школу', 'sandwiches for school'],
    ],
    [
      'Kanapka – бутерброд, а не маленький диван. Диван по-польски kanapa.',
      'Kanapka is a sandwich; a sofa is kanapa.',
    ]
  ),
  czyżby: page(
    [
      'Pytasz tak, kiedy coś cię dziwi i sam w to nie do końca wierzysz.',
      'Удивлённый вопрос-догадка, в который не совсем веришь.',
      'A surprised question about something you only half believe.',
    ],
    [
      ['*czyżby* to już wiosna?', 'неужели уже весна?', 'can it be spring already?'],
      ['*czyżby* znowu padało?', 'неужто опять дождь?', 'don’t tell me it’s raining again?'],
      [
        'nie ma go, *czyżby* zapomniał?',
        'его нет, неужели забыл?',
        'he isn’t here, can he have forgotten?',
      ],
      ['*czyżbym* się mylił?', 'неужели я ошибаюсь?', 'could I be wrong?'],
      ['*czyżby*?', 'да неужели?', 'oh, really?'],
    ],
    [
      [
        '*Czyżby* sąsiedzi się wyprowadzili? Od godziny nic nie spada.',
        'Неужели соседи съехали? Уже час ничего не падает.',
        'Have the neighbours moved out? Nothing has fallen for an hour.',
      ],
      [
        'Karolina jest w pracy przed czasem. *Czyżby* przestawiła zegarek?',
        'Каролина на работе раньше времени. Неужто перевела часы?',
        'Karolina is at work early. Has she put her watch forward, I wonder?',
      ],
      [
        'Mówisz, że umiesz piec. *Czyżby*? To skąd ten dym?',
        'Говоришь, умеешь печь? Да неужели? А дым тогда откуда?',
        'You say you can bake? Oh, really? Then where’s the smoke from?',
      ],
    ],
    [
      ['*czyżby* znowu', 'неужели опять', 'not again, surely'],
      ['*czyżby* naprawdę?', 'неужели правда', 'can it really be'],
    ],
    [
      'После czyżby глагол стоит в прошедшем времени: czyżby padało? – неужели идёт дождь?',
      'After czyżby the verb takes its past form: czyżby padało? means “can it be raining?”',
    ]
  ),
  treść: page(
    [
      'To, o czym jest tekst, film albo rozmowa.',
      'То, о чём говорится в тексте, фильме или разговоре.',
      'What a text, film or conversation says.',
    ],
    [
      ['*treść* wiadomości', 'текст сообщения', 'the body of a message'],
      ['spis *treści*', 'оглавление', 'table of contents'],
      [
        'list o następującej *treści*',
        'письмо следующего содержания',
        'a letter that reads as follows',
      ],
      ['zapoznać się z *treścią*', 'ознакомиться с содержанием', 'to read what something says'],
      [
        'tworzyć *treści* w internecie',
        'создавать контент в интернете',
        'to create content online',
      ],
    ],
    [
      [
        'Spis *treści* jest na końcu książki.',
        'Оглавление находится в конце книги.',
        'The table of contents is at the back of the book.',
      ],
      [
        'Karolina zapomniała *treści* dowcipu, ale sam koniec opowiedziała świetnie.',
        'Каролина забыла содержание анекдота, зато концовку рассказала отлично.',
        'Karolina forgot what the joke was about, but she told the ending beautifully.',
      ],
      [
        'Nie zgadzam się z *treścią* tego pisma i będę się odwoływać.',
        'Я не согласна с содержанием этого письма и буду его обжаловать.',
        'I don’t agree with what this letter says and I’m going to appeal.',
      ],
    ],
    [
      ['*treść* zadania', 'условие задачи', 'the wording of a problem'],
      ['*treść* umowy', 'содержание договора', 'the terms of a contract'],
    ],
    [
      '«Содержание» ребёнка или дома – utrzymanie; treść – только то, что написано или сказано.',
      'Treść is what a text says; upkeep is utrzymanie.',
    ]
  ),
  dwór: page(
    [
      'Duży stary dom na wsi albo król i jego otoczenie. „Na dworze” to poza domem.',
      'Старая усадьба или королевский двор. Na dworze – на улице.',
      'An old country house, or a royal court. Na dworze means outdoors.',
    ],
    [
      ['wyjść na *dwór*', 'выйти на улицу', 'to go outside'],
      ['na *dworze* leje', 'на улице льёт', 'it’s pouring outside'],
      ['wrócić z *dworu*', 'вернуться с улицы', 'to come in from outside'],
      ['stary *dwór* za wsią', 'старая усадьба за деревней', 'an old manor beyond the village'],
      ['szlacheckie *dwory*', 'шляхетские усадьбы', 'noblemen’s manor houses'],
    ],
    [
      [
        'Załóż czapkę, bo na *dworze* wieje.',
        'Надень шапку, на улице ветер.',
        'Put your hat on, it’s windy outside.',
      ],
      [
        'W niedzielę zwiedziliśmy drewniany *dwór* z pięknym ogrodem.',
        'В воскресенье мы осмотрели деревянную усадьбу с красивым садом.',
        'On Sunday we visited a wooden manor house with a lovely garden.',
      ],
      [
        'Profesor wyszedł na *dwór* bez kurtki i mówi, że to eksperyment.',
        'Профессор вышел на улицу без куртки и говорит, что это эксперимент.',
        'The professor went outside without a jacket and says it’s an experiment.',
      ],
    ],
    [
      ['bawić się na *dworze*', 'играть на улице', 'to play outside'],
      ['*dwór* królewski', 'королевский двор', 'a royal court'],
    ],
    [
      '«Двор» у дома – podwórko. А na dworze значит «на улице, не в помещении»; в Кракове говорят na polu.',
      'The yard by a house is podwórko; na dworze means outdoors, and in Kraków people say na polu.',
    ]
  ),
  specjalista: page(
    [
      'Ktoś, kto dobrze zna się na jednej dziedzinie. Także lekarz, na przykład kardiolog.',
      'Тот, кто глубоко разбирается в одной области. В медицине – узкий врач.',
      'Somebody who knows one field well. In medicine, a consultant.',
    ],
    [
      ['dobry *specjalista*', 'хороший специалист', 'a good specialist'],
      ['kolejka do *specjalisty*', 'очередь к узкому специалисту', 'the wait to see a specialist'],
      ['*specjalista* od reklamy', 'специалист по рекламе', 'an advertising specialist'],
      ['zapytać *specjalistów*', 'спросить специалистов', 'to ask the experts'],
      ['*specjaliści* radzą', 'специалисты советуют', 'experts advise'],
    ],
    [
      [
        'Na wizytę u *specjalisty* z NFZ czekam od wiosny.',
        'Бесплатного приёма у специалиста (через NFZ) я жду с весны.',
        'I’ve been waiting since spring to see a specialist on the NFZ.',
      ],
      [
        'Teodor jest *specjalistą* od pakowania walizek i nie znosi konkurencji.',
        'Теодор – специалист по упаковке чемоданов и конкуренции не терпит.',
        'Teodor is a specialist in packing suitcases and can’t stand competition.',
      ],
      [
        '*Specjaliści* od pogody zapowiadali słońce, więc wzięliśmy parasol.',
        'Специалисты по погоде обещали солнце, так что мы взяли зонт.',
        'The weather experts promised sunshine, so we took an umbrella.',
      ],
    ],
    [
      ['*specjalista* od marketingu', 'специалист по маркетингу', 'a marketing specialist'],
      ['lekarz *specjalista*', 'врач узкой специальности', 'a medical specialist'],
    ],
    [
      '«Специалист по чему-то» – specjalista od czegoś (или do spraw), не po.',
      'A specialist in something is specjalista od, not po.',
    ]
  ),
  instytucja: page(
    [
      'Organizacja albo urząd, który działa dla ludzi: bank, szkoła, muzeum.',
      'Организация или ведомство: банк, школа, музей.',
      'An organisation or office such as a bank, a school or a museum.',
    ],
    [
      ['*instytucja* kultury', 'учреждение культуры', 'a cultural institution'],
      ['pracować w *instytucji*', 'работать в учреждении', 'to work at an institution'],
      ['*instytucja* małżeństwa', 'институт брака', 'the institution of marriage'],
      [
        'współpraca między *instytucjami*',
        'сотрудничество между учреждениями',
        'cooperation between institutions',
      ],
      ['założyć nową *instytucję*', 'основать новое учреждение', 'to found a new institution'],
    ],
    [
      [
        'Zanim zadzwonisz, sprawdź, która *instytucja* się tym zajmuje.',
        'Прежде чем звонить, выясни, какое учреждение этим занимается.',
        'Before you ring, check which institution deals with it.',
      ],
      [
        'Obiad u babci to *instytucja* z własnym regulaminem.',
        'Обед у бабушки – это целое учреждение со своим уставом.',
        'Lunch at grandma’s is an institution with rules of its own.',
      ],
      [
        'Wiele *instytucji* przyjmuje dziś wnioski przez internet.',
        'Многие учреждения сегодня принимают заявления через интернет.',
        'Many institutions accept applications online these days.',
      ],
    ],
    [
      ['*instytucje* państwowe', 'государственные учреждения', 'state institutions'],
      ['*instytucja* finansowa', 'финансовое учреждение', 'a financial institution'],
    ]
  ),
  wnętrze: page(
    [
      'To, co jest w środku budynku, rzeczy albo człowieka.',
      'То, что внутри здания, вещи или человека.',
      'What is inside a building, a thing or a person.',
    ],
    [
      ['eleganckie *wnętrze*', 'изящный интерьер', 'an elegant interior'],
      ['we *wnętrzu* auta', 'в салоне машины', 'inside the car'],
      ['projektant *wnętrz*', 'дизайнер интерьеров', 'an interior designer'],
      ['z *wnętrza* domu', 'изнутри дома', 'from inside the house'],
      [
        'zdjęcia zabytkowych *wnętrz*',
        'фотографии старинных интерьеров',
        'photos of historic interiors',
      ],
    ],
    [
      [
        'Karolina ogląda w internecie piękne *wnętrza*, siedząc na starym taborecie.',
        'Каролина смотрит в интернете красивые интерьеры, сидя на старой табуретке.',
        'Karolina browses beautiful interiors online while sitting on an old stool.',
      ],
      [
        'We *wnętrzu* szafy panuje porządek, ale tylko na zdjęciu z katalogu.',
        'Внутри шкафа порядок, но только на картинке в каталоге.',
        'The inside of the wardrobe is tidy, though only in the catalogue picture.',
      ],
      [
        'Proszę nie zostawiać bagażu na noc we *wnętrzu* autokaru.',
        'Не оставляйте на ночь багаж в салоне автобуса.',
        'Please don’t leave your luggage inside the coach overnight.',
      ],
    ],
    [
      ['architekt *wnętrz*', 'архитектор интерьеров', 'an interior architect'],
      ['wystrój *wnętrza*', 'отделка интерьера', 'interior decor'],
    ]
  ),
  ni: page(
    [
      'Krótsze „ani”. Dziś głównie w stałych zwrotach, na przykład „ni stąd, ni zowąd”.',
      'Краткое ani. Сегодня живёт почти только в устойчивых выражениях.',
      'A short form of ani, alive today mainly in set phrases.',
    ],
    [
      ['*ni* stąd, ni zowąd', 'ни с того ни с сего', 'out of the blue'],
      ['*ni* z tego, ni z owego', 'ни с того ни с сего', 'for no reason at all'],
      [
        '*ni* to śmiech, ni to płacz',
        'то ли смех, то ли плач',
        'something between laughing and crying',
      ],
      ['*ni* w pięć, ni w dziewięć', 'ни к селу ни к городу', 'completely beside the point'],
      ['*ni* mniej, ni więcej, tylko', 'ни много ни мало, а', 'no less than'],
    ],
    [
      [
        'Nagle, *ni* stąd, ni zowąd, zgasło światło w całym bloku.',
        'Ни с того ни с сего во всём доме погас свет.',
        'Out of the blue, the lights went out in the whole block.',
      ],
      [
        'Zupa wyszła *ni* to pomidorowa, ni to ogórkowa.',
        'Суп получился то ли томатный, то ли огуречный.',
        'The soup came out neither quite tomato nor quite pickle.',
      ],
      [
        'Profesor wtrącił *ni* w pięć, ni w dziewięć coś o pingwinach.',
        'Профессор ни к селу ни к городу вставил что-то про пингвинов.',
        'The professor threw in something about penguins, completely beside the point.',
      ],
    ],
    [
      ['*ni* pies, ni wydra', 'ни рыба ни мясо', 'neither fish nor fowl'],
      ['*ni* to, ni sio', 'ни то ни сё', 'neither one thing nor the other'],
    ],
    [
      'Обычное «ни… ни» – ani… ani: ani kawy, ani herbaty. Ni – только в готовых выражениях и стихах.',
      'Ordinary “neither… nor” is ani… ani; ni lives in fixed phrases.',
    ]
  ),
  sprzed: page(
    [
      'Skąd coś zabrano (z miejsca przed czymś) albo z jakiego dawnego czasu to jest.',
      'Откуда (с места перед чем-то) или какой давности.',
      'From the space in front of something, or from a time before something.',
    ],
    [
      ['zdjęcie *sprzed* roku', 'фото годичной давности', 'a photo from a year ago'],
      [
        'auto zniknęło *sprzed* domu',
        'машина пропала от дома',
        'the car vanished from outside the house',
      ],
      ['moda *sprzed* lat', 'мода прошлых лет', 'the fashion of years ago'],
      ['czasy *sprzed* internetu', 'времена до интернета', 'the days before the internet'],
      ['zabierz to *sprzed* oczu', 'убери это с глаз', 'take it out of my sight'],
    ],
    [
      [
        'Ktoś zabrał rower *sprzed* sklepu, ale zostawił dzwonek.',
        'Кто-то увёл велосипед от магазина, но звонок оставил.',
        'Somebody took the bike from outside the shop but left the bell.',
      ],
      [
        'Ten rachunek *sprzed* miesiąca wciąż czeka na zapłatę.',
        'Этот счёт месячной давности всё ещё ждёт оплаты.',
        'This bill from a month ago is still waiting to be paid.',
      ],
      [
        'Autobus uciekł mi *sprzed* nosa.',
        'Автобус ушёл у меня из-под носа.',
        'The bus left right under my nose.',
      ],
    ],
    [
      ['*sprzed* nosa', 'из-под носа', 'from under one’s nose'],
      ['*sprzed* lat', 'многолетней давности', 'from years ago'],
    ],
    [
      'Sprzed + родительный: sprzed domu, sprzed roku. «Перед домом» (где?) – przed domem.',
      'Sprzed takes the genitive and answers “from where”; “in front of” is przed with the instrumental.',
    ]
  ),
  oczekiwanie: page(
    [
      'Czekanie. „Oczekiwania” to też to, czego ktoś się po czymś spodziewa.',
      'Время, когда ждёшь. Oczekiwania – то, на что человек рассчитывает.',
      'Waiting. In the plural also what somebody hopes to get.',
    ],
    [
      ['czas *oczekiwania*', 'время ожидания', 'waiting time'],
      ['w *oczekiwaniu* na odpowiedź', 'в ожидании ответа', 'awaiting a reply'],
      ['spełnić *oczekiwania*', 'оправдать ожидания', 'to meet expectations'],
      ['wbrew *oczekiwaniom*', 'вопреки ожиданиям', 'contrary to expectations'],
      ['zgodnie z naszymi *oczekiwaniami*', 'в соответствии с нашими ожиданиями', 'as we expected'],
    ],
    [
      [
        'Film był dobry, choć nie spełnił moich *oczekiwań*.',
        'Фильм был хороший, хотя моих ожиданий не оправдал.',
        'The film was good, although it didn’t live up to my expectations.',
      ],
      [
        'Czas *oczekiwania* na pizzę wynosi godzinę, więc jemy już chleb.',
        'Пиццу ждать целый час, так что мы уже едим хлеб.',
        'The wait for the pizza is an hour, so we’re already eating bread.',
      ],
      [
        'Dzieci siedzą przy oknie w *oczekiwaniu* na pierwszy śnieg.',
        'Дети сидят у окна в ожидании первого снега.',
        'The children are sitting by the window waiting for the first snow.',
      ],
    ],
    [
      ['*oczekiwania* klientów', 'ожидания клиентов', 'customers’ expectations'],
      ['wygórowane *oczekiwania*', 'завышенные ожидания', 'unrealistic expectations'],
    ]
  ),
  cukier: page(
    [
      'Słodkie białe kryształki do herbaty i ciasta.',
      'Сладкий продукт для чая и выпечки.',
      'The sweet stuff that goes into tea and cakes.',
    ],
    [
      ['łyżeczka *cukru*', 'ложечка сахара', 'a teaspoon of sugar'],
      ['herbata z *cukrem*', 'чай с сахаром', 'tea with sugar'],
      ['*cukier* puder', 'сахарная пудра', 'icing sugar'],
      ['zmierzyć sobie *cukier*', 'измерить себе сахар', 'to check your blood sugar'],
      ['*cukry* proste', 'простые сахара', 'simple sugars'],
    ],
    [
      [
        'Czy możesz mi pożyczyć szklankę *cukru*?',
        'Можешь одолжить мне стакан сахара?',
        'Could you lend me a cup of sugar?',
      ],
      [
        'Szarlotka wsypała do zupy *cukier* zamiast soli i nazwała to nowością.',
        'Шарлотка всыпала в суп сахар вместо соли и назвала это новинкой.',
        'Szarlotka put sugar in the soup instead of salt and called it a new dish.',
      ],
      [
        'W sklepie zabrakło *cukru* pudru, więc pączki zostały gołe.',
        'В магазине кончилась сахарная пудра, и пончики остались голыми.',
        'The shop ran out of icing sugar, so the doughnuts went bare.',
      ],
    ],
    [
      ['kostka *cukru*', 'кусочек сахара', 'a sugar cube'],
      ['*cukier* waniliowy', 'ванильный сахар', 'vanilla sugar'],
    ],
    [
      '«Без сахара» – bez cukru, с окончанием -u, а не cukra.',
      'Without sugar is bez cukru, not cukra.',
    ]
  ),
  metal: page(
    [
      'Twardy błyszczący materiał, na przykład żelazo, miedź albo złoto.',
      'Твёрдый блестящий материал: железо, медь, золото.',
      'A hard shiny material such as iron, copper or gold.',
    ],
    [
      ['z *metalu*', 'из металла', 'made of metal'],
      ['*metale* szlachetne', 'драгоценные металлы', 'precious metals'],
      ['kosz na *metale*', 'контейнер для металла', 'the bin for metals'],
      ['błyszczy jak *metal*', 'блестит как металл', 'shines like metal'],
      ['praca z *metalem*', 'работа с металлом', 'metalwork'],
    ],
    [
      [
        'Puszki i nakrętki wrzucamy do żółtego pojemnika na *metale* i plastik.',
        'Банки и крышки бросаем в жёлтый контейнер для металла и пластика.',
        'Cans and lids go into the yellow bin for metals and plastic.',
      ],
      [
        'Ta klamka jest z *metalu* i zimą parzy zimnem.',
        'Эта ручка металлическая и зимой обжигает холодом.',
        'This handle is metal, and in winter it’s freezing to the touch.',
      ],
      [
        'Dzejson słucha *metalu* przy goleniu klientów i nikt nie śmie się ruszyć.',
        'Джейсон бреет клиентов под метал, и никто не смеет шевельнуться.',
        'Dzejson plays metal while shaving customers, and nobody dares move.',
      ],
    ],
    [
      ['*metale* ciężkie', 'тяжёлые металлы', 'heavy metals'],
      ['wykrywacz *metalu*', 'металлоискатель', 'a metal detector'],
    ]
  ),
  kij: page(
    [
      'Długi, cienki i twardy kawałek drewna albo metalu.',
      'Длинный тонкий твёрдый предмет из дерева или металла.',
      'A long, thin, hard piece of wood or metal.',
    ],
    [
      ['suchy *kij*', 'сухая палка', 'a dry stick'],
      ['podpierać się *kijem*', 'опираться на палку', 'to lean on a stick'],
      ['*kije* do chodzenia', 'палки для ходьбы', 'walking poles'],
      ['*kij* od szczotki', 'черенок щётки', 'a broom handle'],
      ['dwa końce *kija*', 'два конца палки', 'both ends of the stick'],
    ],
    [
      [
        'Babcia chodzi z *kijami* po parku szybciej, niż ja jeżdżę rowerem.',
        'Бабушка ходит с палками по парку быстрее, чем я езжу на велосипеде.',
        'Grandma goes round the park with walking poles faster than I cycle.',
      ],
      [
        'Rzuć psu *kij*, a on sam zdecyduje, czy go odda.',
        'Брось собаке палку, а она сама решит, отдавать ли.',
        'Throw the dog a stick and it will decide for itself whether to give it back.',
      ],
      [
        'Pan Rudek stuka *kijem* od szczotki w sufit, gdy Bociana śpiewa.',
        'Рудек стучит черенком щётки в потолок, когда Бочана поёт.',
        'Rudek bangs the ceiling with a broom handle when Bociana sings.',
      ],
    ],
    [
      ['*kij* ma dwa końce', 'палка о двух концах', 'it cuts both ways'],
      ['*kij* i marchewka', 'кнут и пряник', 'carrot and stick'],
    ],
    [
      '«Палка колбасы» – laska или po prostu kawałek kiełbasy, не kij.',
      'A stick of sausage is not a kij.',
    ]
  ),
  odważny: page(
    [
      'Taki, który robi coś mimo strachu.',
      'Тот, кто действует, несмотря на страх.',
      'Somebody who acts in spite of being afraid.',
    ],
    [
      ['*odważny* krok', 'смелый шаг', 'a bold step'],
      ['bądź *odważna*', 'будь смелой', 'be brave'],
      ['*odważniejszy* z braci', 'тот из братьев, что посмелее', 'the braver of the brothers'],
      ['z *odważną* miną', 'с храбрым видом', 'with a brave face'],
      ['dla *odważnych*', 'для смельчаков', 'for the brave'],
    ],
    [
      [
        'Twój pomysł z zieloną kuchnią jest bardzo *odważny*.',
        'Твоя идея с зелёной кухней очень смелая.',
        'Your idea of a green kitchen is very bold.',
      ],
      [
        'Tylko *odważni* otwierają stary słoik z piwnicy.',
        'Только смельчаки открывают старую банку из подвала.',
        'Only the brave open an old jar from the cellar.',
      ],
      [
        'Profesor jest tak *odważny*, że poprosił w urzędzie o otwarcie drugiego okienka.',
        'Профессор настолько смел, что попросил в учреждении открыть второе окошко.',
        'The professor is so brave that he asked the office to open a second counter.',
      ],
    ],
    [
      ['*odważna* decyzja', 'смелое решение', 'a bold decision'],
      ['*odważny* strój', 'смелый наряд', 'a daring outfit'],
    ],
    [
      '«Отважный» и «смелый» – odważny; а «смелый» в смысле «дерзкий» – śmiały. «Важный» – ważny.',
      'Odważny is brave; ważny means important.',
    ]
  ),
  kompletny: page(
    [
      'Taki, w którym niczego nie brakuje. Też mocne „zupełny”: kompletna bzdura.',
      'Такой, где всё на месте. А ещё усиление: «полный, совершенный».',
      'With nothing missing. Also an intensifier: utter.',
    ],
    [
      ['*kompletny* zestaw', 'полный набор', 'a complete set'],
      ['*kompletna* bzdura', 'полная чепуха', 'complete nonsense'],
      ['w *kompletnej* ciszy', 'в полной тишине', 'in complete silence'],
      ['*kompletne* dokumenty', 'полный комплект документов', 'a full set of documents'],
      ['jestem *kompletnym* laikiem', 'я полный профан', 'I’m a complete novice'],
    ],
    [
      [
        'Wniosek rozpatrzymy, kiedy będzie *kompletny*.',
        'Заявление мы рассмотрим, когда будут все документы.',
        'We will consider the application once it is complete.',
      ],
      [
        'Po trzech godzinach zakupów mam w głowie *kompletną* pustkę.',
        'После трёх часов покупок в голове у меня абсолютная пустота.',
        'After three hours of shopping my head is completely empty.',
      ],
      [
        'W domu panowała *kompletna* cisza, a to przy dzieciach bardzo podejrzane.',
        'В доме стояла полная тишина, а при детях это крайне подозрительно.',
        'The house was completely silent, which with children about is highly suspicious.',
      ],
    ],
    [
      ['*kompletny* brak', 'полное отсутствие', 'a complete lack'],
      ['*kompletna* klapa', 'полный провал', 'a total flop'],
    ]
  ),
  zidentyfikować: page(
    [
      'Ustalić, kto to jest albo co to jest.',
      'Установить, кто это или что это.',
      'To establish who or what something is.',
    ],
    [
      ['*zidentyfikować* sprawcę', 'установить виновного', 'to identify the culprit'],
      ['*zidentyfikowaliśmy* problem', 'мы выявили проблему', 'we’ve identified the problem'],
      ['*zidentyfikuję* ten zapach', 'я определю этот запах', 'I’ll work out what that smell is'],
      [
        'policja *zidentyfikowała* kierowcę',
        'полиция установила водителя',
        'the police identified the driver',
      ],
      ['*zidentyfikuj* przyczynę', 'определи причину', 'identify the cause'],
    ],
    [
      [
        'Informatyk szybko *zidentyfikował* błąd w programie.',
        'Программист быстро нашёл ошибку в программе.',
        'The IT man quickly identified the fault in the program.',
      ],
      [
        'Teodor *zidentyfikował* dziwny dźwięk w aucie: to butelka pod siedzeniem.',
        'Теодор опознал странный звук в машине: это бутылка под сиденьем.',
        'Teodor identified the strange noise in the car: a bottle under the seat.',
      ],
      [
        'Nie mogę *zidentyfikować* tego numeru, więc nie odbieram.',
        'Не могу понять, чей это номер, поэтому не отвечаю.',
        'I can’t tell whose number this is, so I’m not picking up.',
      ],
    ],
    [
      ['*zidentyfikować* problem', 'выявить проблему', 'to identify a problem'],
      [
        '*zidentyfikować* przyczynę awarii',
        'установить причину поломки',
        'to identify the cause of the fault',
      ],
    ]
  ),
  finał: page(
    [
      'Ostatnia część czegoś: turnieju, konkursu, filmu.',
      'Последняя, решающая часть матча, конкурса или фильма.',
      'The last and deciding part of a match, a contest or a film.',
    ],
    [
      ['wielki *finał*', 'большой финал', 'the grand finale'],
      ['awans do *finału*', 'выход в финал', 'getting into the final'],
      ['grać w *finale*', 'играть в финале', 'to play in the final'],
      ['przed *finałem*', 'перед финалом', 'before the final'],
      ['oba *finały*', 'оба финала', 'both finals'],
    ],
    [
      [
        'Kto wygra *finał*, ten nie zmywa.',
        'Кто выиграет финал, тот не моет посуду.',
        'Whoever wins the final doesn’t wash up.',
      ],
      [
        'Historia z zaginioną paczką miała szczęśliwy *finał*.',
        'История с пропавшей посылкой кончилась хорошо.',
        'The story of the missing parcel had a happy ending.',
      ],
      [
        'Bociana śpiewa w *finale* opery i długo nie chce zejść ze sceny.',
        'Бочана поёт в финале оперы и долго не хочет уходить со сцены.',
        'Bociana sings in the finale of the opera and takes a long time to leave the stage.',
      ],
    ],
    [
      ['szczęśliwy *finał*', 'счастливый конец', 'a happy ending'],
      ['*finał* konkursu', 'финал конкурса', 'the final of a contest'],
    ]
  ),
  demokracja: page(
    [
      'Ustrój, w którym władzę wybierają obywatele.',
      'Строй, при котором власть выбирают граждане.',
      'A system in which citizens choose who governs.',
    ],
    [
      ['*demokracja* parlamentarna', 'парламентская демократия', 'parliamentary democracy'],
      ['zasady *demokracji*', 'принципы демократии', 'the principles of democracy'],
      ['bronić *demokracji*', 'защищать демократию', 'to defend democracy'],
      ['wprowadzić *demokrację*', 'установить демократию', 'to introduce democracy'],
      ['młode *demokracje*', 'молодые демократии', 'young democracies'],
    ],
    [
      [
        'Na wykładzie profesor mówił o *demokracji* w starożytnej Grecji.',
        'На лекции профессор говорил о демократии в Древней Греции.',
        'In the lecture the professor talked about democracy in ancient Greece.',
      ],
      [
        'Wolne wybory to podstawa *demokracji*.',
        'Свободные выборы – основа демократии.',
        'Free elections are the foundation of democracy.',
      ],
      [
        'W naszym domu jest *demokracja*, ale pilota i tak ma babcia.',
        'У нас дома демократия, но пульт всё равно у бабушки.',
        'We have a democracy at home, but grandma still holds the remote.',
      ],
    ],
    [
      ['żyć w *demokracji*', 'жить при демократии', 'to live in a democracy'],
      ['*demokracja* bezpośrednia', 'прямая демократия', 'direct democracy'],
    ]
  ),
  pocisk: page(
    [
      'To, co wylatuje z broni: kula, rakieta albo kamień z procy.',
      'То, что выпускают из оружия: пуля или снаряд.',
      'Whatever is fired from a weapon: a bullet or a shell.',
    ],
    [
      ['*pocisk* armatni', 'пушечное ядро', 'a cannonball'],
      ['trafienie *pociskiem*', 'попадание снаряда', 'a hit by a shell'],
      ['lot *pocisku*', 'полёт снаряда', 'the flight of a projectile'],
      ['ślady po *pociskach*', 'следы от пуль', 'bullet marks'],
      [
        'saperzy wywieźli *pociski*',
        'сапёры вывезли снаряды',
        'the bomb squad took the shells away',
      ],
    ],
    [
      [
        'W zamku pokazują kamienne *pociski* do katapulty.',
        'В замке показывают каменные ядра для катапульты.',
        'The castle displays stone shot for a catapult.',
      ],
      [
        'Saperzy zabrali *pocisk* i mieszkańcy mogli wrócić do domów.',
        'Сапёры увезли снаряд, и жители смогли вернуться домой.',
        'The bomb squad removed the shell and residents could go home.',
      ],
      [
        'Na starym murze do dziś widać ślady po *pociskach*.',
        'На старой стене до сих пор видны следы от пуль.',
        'Bullet marks can still be seen on the old wall.',
      ],
    ],
    [
      ['*pocisk* rakietowy', 'ракета', 'a missile'],
      ['pędzić jak *pocisk*', 'нестись как пуля', 'to shoot along like a bullet'],
    ]
  ),
  przyjemny: page(
    [
      'Taki, który daje radość albo dobre samopoczucie.',
      'Такой, от которого хорошо и радостно.',
      'Something that makes you feel good.',
    ],
    [
      ['*przyjemny* wieczór', 'приятный вечер', 'a pleasant evening'],
      ['*przyjemna* w dotyku', 'приятная на ощупь', 'soft to the touch'],
      [
        'porozmawiać z kimś *przyjemnym*',
        'поговорить с кем-то приятным',
        'to talk to somebody pleasant',
      ],
      ['*przyjemnej* podróży!', 'приятного путешествия!', 'have a nice journey!'],
      ['*przyjemniejszy* temat', 'тема поприятнее', 'a nicer subject'],
    ],
    [
      [
        'Mam dla ciebie dwie wiadomości: jedną *przyjemną* i jedną o rachunku.',
        'У меня для тебя две новости: одна приятная, а вторая про счёт.',
        'I’ve got two pieces of news for you: a nice one and one about the bill.',
      ],
      [
        'Ten sweter jest bardzo *przyjemny* w dotyku.',
        'Этот свитер очень приятный на ощупь.',
        'This jumper is lovely to the touch.',
      ],
      [
        'Dzejson ma *przyjemny* głos, dopóki nie zacznie śpiewać przy suszarce.',
        'У Джейсона приятный голос, пока он не начинает петь под фен.',
        'Dzejson has a pleasant voice until he starts singing over the hairdryer.',
      ],
    ],
    [
      [
        'łączyć *przyjemne* z pożytecznym',
        'совмещать приятное с полезным',
        'to mix business with pleasure',
      ],
      ['*przyjemnej* zabawy', 'желаю хорошо провести время', 'have fun'],
    ]
  ),
  współczesny: page(
    [
      'Z naszych czasów albo z tych samych czasów co ktoś inny.',
      'Относящийся к нашему времени или к тому же, что и кто-то другой.',
      'Belonging to our own time, or to the same time as somebody else.',
    ],
    [
      ['*współczesny* świat', 'современный мир', 'the modern world'],
      ['literatura *współczesna*', 'современная литература', 'contemporary literature'],
      [
        'muzeum sztuki *współczesnej*',
        'музей современного искусства',
        'a museum of contemporary art',
      ],
      ['*współcześni* rodzice', 'нынешние родители', 'parents today'],
      ['we *współczesnym* mieście', 'в современном городе', 'in a modern city'],
    ],
    [
      [
        'Na egzaminie wylosowałem pytanie o *współczesną* poezję.',
        'На экзамене мне достался вопрос о современной поэзии.',
        'In the exam I drew a question about contemporary poetry.',
      ],
      [
        '*Współczesne* telefony potrafią wszystko, tylko bateria ma inne plany.',
        'Нынешние телефоны умеют всё, только у батареи другие планы.',
        'Today’s phones can do everything, but the battery has other plans.',
      ],
      [
        'Teatr wystawił starą komedię we *współczesnych* strojach.',
        'Театр поставил старую комедию в современных костюмах.',
        'The theatre staged an old comedy in modern dress.',
      ],
    ],
    [
      ['sztuka *współczesna*', 'современное искусство', 'contemporary art'],
      ['historia *współczesna*', 'новейшая история', 'contemporary history'],
    ],
    [
      'Współczesny – про наше время или эпоху; «современный» в смысле «по последнему слову» – nowoczesny.',
      'Współczesny is of our time; up-to-date in design or technology is nowoczesny.',
    ]
  ),
  uszkodzić: page(
    [
      'Zepsuć coś trochę, tak że nie jest już całe albo sprawne.',
      'Испортить частично, так что вещь уже не цела или плохо работает.',
      'To harm something so that it is no longer whole or working properly.',
    ],
    [
      ['*uszkodzić* samochód', 'повредить машину', 'to damage a car'],
      ['*uszkodziła* sobie kolano', 'она повредила колено', 'she hurt her knee'],
      ['nie *uszkodź* opakowania', 'не повреди упаковку', 'don’t damage the packaging'],
      ['burza *uszkodziła* dach', 'буря повредила крышу', 'the storm damaged the roof'],
      [
        'boję się, że coś *uszkodzę*',
        'боюсь что-нибудь повредить',
        'I’m afraid I’ll damage something',
      ],
    ],
    [
      [
        'Wichura *uszkodziła* linię i cała wieś siedzi przy świecach.',
        'Ураган повредил линию, и вся деревня сидит при свечах.',
        'The gale damaged the power line and the whole village is sitting by candlelight.',
      ],
      [
        'Teodor wiercił w ścianie i prawie *uszkodził* rurę, choć miał plan na trzy strony.',
        'Теодор сверлил стену и чуть не повредил трубу, хотя у него был план на три страницы.',
        'Teodor was drilling the wall and nearly damaged a pipe, despite a three-page plan.',
      ],
      [
        'Czy przesyłka mogła się *uszkodzić* po drodze?',
        'Могла ли посылка повредиться по дороге?',
        'Could the parcel have been damaged on the way?',
      ],
    ],
    [
      ['*uszkodzić* sprzęt', 'повредить технику', 'to damage equipment'],
      ['poważnie *uszkodzić*', 'серьёзно повредить', 'to damage badly'],
    ]
  ),
  sprawca: page(
    [
      'Ten, kto coś zrobił, zwykle coś złego.',
      'Тот, кто это сделал, обычно что-то плохое.',
      'The one who did it, usually something bad.',
    ],
    [
      ['*sprawca* wypadku', 'виновник аварии', 'the person who caused the accident'],
      ['szukać *sprawcy*', 'искать виновного', 'to look for the culprit'],
      ['ubezpieczenie *sprawcy*', 'страховка виновника', 'the at-fault driver’s insurance'],
      ['złapali *sprawców*', 'поймали преступников', 'they caught the offenders'],
      ['porozmawiać ze *sprawcą*', 'поговорить с виновником', 'to speak to the culprit'],
    ],
    [
      [
        '*Sprawca* kolizji zostawił za wycieraczką karteczkę z numerem telefonu.',
        'Виновник аварии оставил под дворником записку с номером телефона.',
        'The driver who caused the bump left a note with a phone number under the wiper.',
      ],
      [
        'Policja szuka *sprawców* włamania do piwnic.',
        'Полиция ищет тех, кто взломал подвалы.',
        'The police are looking for whoever broke into the cellars.',
      ],
      [
        'Teodor szukał *sprawcy* bałaganu i znalazł w kalendarzu swój dyżur.',
        'Теодор искал виновника беспорядка и нашёл в календаре своё дежурство.',
        'Teodor searched for whoever made the mess and found his own turn in the calendar.',
      ],
    ],
    [
      ['wykryć *sprawcę*', 'установить виновного', 'to trace the culprit'],
      ['nieznani *sprawcy*', 'неизвестные лица', 'persons unknown'],
    ],
    [
      'Это мужской род на -a: ten sprawca, znaleźli sprawcę. «Справка» – zaświadczenie.',
      'It is masculine despite the -a: ten sprawca.',
    ]
  ),
  sos: page(
    [
      'Płynny dodatek do jedzenia, który daje mu smak.',
      'Жидкая добавка к еде, которая придаёт ей вкус.',
      'A liquid added to food to give it flavour.',
    ],
    [
      ['*sos* pomidorowy', 'томатный соус', 'tomato sauce'],
      ['mięso w *sosie*', 'мясо в соусе', 'meat in sauce'],
      ['makaron z *sosem*', 'макароны с соусом', 'pasta with sauce'],
      ['bez *sosu*', 'без соуса', 'without the sauce'],
      ['*sosy* do wyboru', 'соусы на выбор', 'a choice of sauces'],
    ],
    [
      [
        '*Sos* podajcie osobno, bo nie wszyscy lubią ostre.',
        'Соус подайте отдельно: не все любят острое.',
        'Serve the sauce separately, not everyone likes it hot.',
      ],
      [
        'Na białej koszuli *sos* pomidorowy widać nawet z drugiego końca sali.',
        'На белой рубашке томатный соус видно с другого конца зала.',
        'Tomato sauce on a white shirt can be seen from the far end of the room.',
      ],
      [
        'Babcia robi *sos* grzybowy, po którym talerze nie wymagają mycia.',
        'Бабушка делает грибной соус, после которого тарелки можно не мыть.',
        'Grandma makes a mushroom sauce after which the plates hardly need washing.',
      ],
    ],
    [
      ['*sos* czosnkowy', 'чесночный соус', 'garlic sauce'],
      ['nie w *sosie*', 'не в духе', 'out of sorts'],
    ]
  ),
  bal: page(
    [
      'Duże, uroczyste przyjęcie z tańcami.',
      'Большой торжественный праздник с танцами.',
      'A large formal party with dancing.',
    ],
    [
      ['*bal* przebierańców', 'костюмированный бал', 'a fancy-dress ball'],
      ['iść na *bal*', 'идти на бал', 'to go to a ball'],
      ['przed wielkim *balem*', 'перед большим балом', 'before the big ball'],
      ['królowa *balu*', 'королева бала', 'the belle of the ball'],
      ['tańczyć na wielu *balach*', 'танцевать на многих балах', 'to dance at many balls'],
    ],
    [
      [
        'Studniówka, czyli *bal* maturzystów, zaczyna się polonezem, a kończy w skarpetkach.',
        'Студнювка, бал старшеклассников перед выпускными экзаменами, начинается полонезом, а кончается танцами в носках.',
        'The studniówka, a ball for final-year pupils, starts with a polonaise and ends in stockinged feet.',
      ],
      [
        'Karnawał to czas *balów* i pączków.',
        'Карнавал – время балов и пончиков.',
        'Carnival is the season of balls and doughnuts.',
      ],
      [
        'Dzejson na *balu* tańczył tak długo, że orkiestra poprosiła o przerwę.',
        'Джейсон танцевал на балу так долго, что оркестр попросил перерыв.',
        'Dzejson danced at the ball so long that the band asked for a break.',
      ],
    ],
    [
      ['*bal* karnawałowy', 'карнавальный бал', 'a carnival ball'],
      ['*bal* maskowy', 'бал-маскарад', 'a masked ball'],
    ]
  ),
  funkcjonariusz: page(
    [
      'Ktoś w służbie państwowej, na przykład w policji albo straży granicznej.',
      'Служащий государственной службы: полиции, пограничной стражи.',
      'A member of a uniformed state service such as the police or border guard.',
    ],
    [
      ['*funkcjonariusz* policji', 'сотрудник полиции', 'a police officer'],
      ['zawiadomić *funkcjonariuszy*', 'уведомить сотрудников', 'to inform the officers'],
      ['rozmowa z *funkcjonariuszem*', 'разговор с сотрудником', 'a talk with an officer'],
      ['mundur *funkcjonariusza*', 'форма сотрудника', 'an officer’s uniform'],
      [
        '*funkcjonariusze* przyjechali szybko',
        'наряд приехал быстро',
        'the officers arrived quickly',
      ],
    ],
    [
      [
        '*Funkcjonariusz* poprosił o prawo jazdy i dowód rejestracyjny.',
        'Полицейский попросил водительские права и свидетельство о регистрации.',
        'The officer asked for my driving licence and registration document.',
      ],
      [
        'Dzięki *funkcjonariuszom* straży miejskiej łabędź wrócił nad rzekę.',
        'Благодаря сотрудникам городской стражи лебедь вернулся на реку.',
        'Thanks to the city guard officers the swan got back to the river.',
      ],
      [
        'Dwaj *funkcjonariusze* pomogli profesorowi znaleźć jego własny samochód.',
        'Двое полицейских помогли профессору найти его собственную машину.',
        'Two officers helped the professor to find his own car.',
      ],
    ],
    [
      ['*funkcjonariusz* straży granicznej', 'пограничник', 'a border guard officer'],
      ['*funkcjonariusz* publiczny', 'должностное лицо', 'a public official'],
    ]
  ),
  obserwacja: page(
    [
      'Uważne patrzenie na coś przez pewien czas albo to, co się przy tym zauważa.',
      'Внимательное слежение за чем-то или то, что при этом замечаешь.',
      'Watching something closely over time, or what you notice while doing it.',
    ],
    [
      ['*obserwacja* ptaków', 'наблюдение за птицами', 'bird watching'],
      ['zostać na *obserwacji*', 'остаться под наблюдением', 'to be kept in for observation'],
      ['ciekawa *obserwacja*', 'интересное наблюдение', 'an interesting observation'],
      ['prowadzić *obserwację*', 'вести наблюдение', 'to carry out observation'],
      ['dzielić się *obserwacjami*', 'делиться наблюдениями', 'to share observations'],
    ],
    [
      [
        'Pacjent musi zostać dobę na *obserwacji*, ale czuje się dobrze.',
        'Пациент должен сутки побыть под наблюдением, но чувствует себя хорошо.',
        'The patient has to stay under observation for a day but feels fine.',
      ],
      [
        'Po tygodniu *obserwacji* dzieci wiedzą, gdzie mama chowa czekoladę.',
        'После недели наблюдений дети знают, где мама прячет шоколад.',
        'After a week of observation the children know where mum hides the chocolate.',
      ],
      [
        'Profesor zapisuje *obserwacje* o gołębiach na parapecie i uważa to za pracę.',
        'Профессор записывает наблюдения за голубями на подоконнике и считает это работой.',
        'The professor notes down his observations of the pigeons on the sill and calls it work.',
      ],
    ],
    [
      ['*obserwacja* przyrody', 'наблюдение за природой', 'nature watching'],
      ['pod *obserwacją*', 'под наблюдением', 'under observation'],
    ],
    [
      '«Наблюдение за кем-то» – obserwacja и родительный без za: obserwacja ptaków.',
      'It takes a plain genitive: obserwacja ptaków, no preposition.',
    ]
  ),
  próbka: page(
    [
      'Mała ilość czegoś, żeby to sprawdzić albo wypróbować.',
      'Немного чего-то, чтобы проверить или попробовать.',
      'A small amount of something for testing or trying out.',
    ],
    [
      ['darmowa *próbka*', 'бесплатный пробник', 'a free sample'],
      ['pobrać *próbkę* krwi', 'взять образец крови', 'to take a blood sample'],
      ['badanie *próbek* wody', 'анализ проб воды', 'testing water samples'],
      ['z *próbką* tkaniny', 'с образцом ткани', 'with a fabric swatch'],
      ['błąd w *próbce*', 'ошибка в выборке', 'an error in the sample'],
    ],
    [
      [
        'W laboratorium pobrali *próbkę* i kazali czekać trzy dni.',
        'В лаборатории взяли образец и велели ждать три дня.',
        'The lab took a sample and told me to wait three days.',
      ],
      [
        'Czy mogłabym dostać *próbkę* tych perfum?',
        'Можно мне пробник этих духов?',
        'Could I have a sample of this perfume?',
      ],
      [
        'Szarlotka rozdaje *próbki* nowego ciasta wielkości całego śniadania.',
        'Шарлотка раздаёт на пробу новый пирог порциями величиной с целый завтрак.',
        'Szarlotka hands out samples of her new cake the size of a whole breakfast.',
      ],
    ],
    [
      ['*próbka* farby', 'пробник краски', 'a paint sample'],
      ['*próbka* głosu', 'образец голоса', 'a voice sample'],
    ],
    [
      '«Репетиция» – próba, «образец» – próbka. «Выкройка» или «узор» – wzór.',
      'A rehearsal is próba; próbka is a sample.',
    ]
  ),
  ogólnie: page(
    [
      'Mówiąc o całości, bez szczegółów.',
      'Если говорить о целом, без подробностей.',
      'Speaking of the whole, leaving details aside.',
    ],
    [
      ['*ogólnie* rzecz biorąc', 'вообще говоря', 'broadly speaking'],
      ['*ogólnie* dobrze', 'в целом хорошо', 'fine on the whole'],
      ['jak było? *ogólnie* spoko', 'как было? в общем нормально', 'how was it? fine, really'],
      ['*ogólnie* dostępny', 'общедоступный', 'available to everybody'],
      ['fakt *ogólnie* znany', 'общеизвестный факт', 'a widely known fact'],
    ],
    [
      [
        '*Ogólnie* lubię sąsiadów, szczególnie kiedy wyjeżdżają.',
        'В целом соседей я люблю, особенно когда они уезжают.',
        'On the whole I like my neighbours, especially when they’re away.',
      ],
      [
        'Czuję się już *ogólnie* lepiej, tylko jeszcze trochę kaszlę.',
        'В целом мне уже лучше, только ещё немного кашляю.',
        'I feel better on the whole, I’m just still coughing a bit.',
      ],
      [
        'Teodor nie znosi mówić *ogólnie* i od razu otwiera tabelkę.',
        'Теодор терпеть не может говорить в общих чертах и сразу открывает таблицу.',
        'Teodor can’t bear speaking in general terms and opens a spreadsheet at once.',
      ],
    ],
    [
      ['*ogólnie* mówiąc', 'вообще говоря', 'generally speaking'],
      ['*ogólnie* przyjęty', 'общепринятый', 'generally accepted'],
    ],
    [
      '«Вообще-то» – właściwie, «вообще не» – wcale nie. Ogólnie – только «в целом».',
      'Ogólnie means on the whole; “not at all” is wcale nie.',
    ]
  ),
  front: page(
    [
      'Miejsce walk w czasie wojny albo przednia strona domu czy mebla.',
      'Линия боёв на войне либо передняя сторона дома или мебели.',
      'The fighting line in a war, or the face of a building or piece of furniture.',
    ],
    [
      ['na *froncie*', 'на фронте', 'at the front'],
      ['wrócić z *frontu*', 'вернуться с фронта', 'to return from the front'],
      ['*fronty* szafek kuchennych', 'фасады кухонных шкафчиков', 'kitchen cabinet doors'],
      ['od *frontu*', 'с фасада', 'from the front'],
      ['*front* atmosferyczny', 'атмосферный фронт', 'a weather front'],
    ],
    [
      [
        'W muzeum wiszą listy żołnierzy z *frontu*.',
        'В музее висят солдатские письма с фронта.',
        'Soldiers’ letters from the front hang in the museum.',
      ],
      [
        'Wejście do sklepu jest od *frontu*, a do biura od podwórka.',
        'Вход в магазин с фасада, а в офис со двора.',
        'The shop entrance is at the front, the office one is round the back.',
      ],
      [
        'Nadchodzi chłodny *front*, więc Teodor wyjął już cztery szaliki.',
        'Идёт холодный фронт, и Теодор уже достал четыре шарфа.',
        'A cold front is coming, so Teodor has already got out four scarves.',
      ],
    ],
    [
      ['chłodny *front*', 'холодный фронт', 'a cold front'],
      ['zmienić *front*', 'сменить позицию', 'to change one’s stance'],
    ]
  ),
  'zaangażować się': page(
    [
      'Włożyć w coś czas, siły i serce.',
      'Вложить в дело время, силы и душу.',
      'To put time, energy and heart into something.',
    ],
    [
      ['*zaangażować się* w projekt', 'включиться в проект', 'to get involved in a project'],
      ['*zaangażuj się* trochę', 'прояви хоть немного участия', 'make a bit of an effort'],
      ['bardzo *się zaangażowała*', 'она всерьёз включилась', 'she really threw herself into it'],
      ['nie *angażuję się* w kłótnie', 'я не ввязываюсь в ссоры', 'I stay out of rows'],
      ['rodzice *angażują się*', 'родители активно участвуют', 'the parents get involved'],
    ],
    [
      [
        'Dzejson *zaangażował się* w festyn i teraz strzyże za darmo pod balonami.',
        'Джейсон включился в праздник двора и теперь бесплатно стрижёт под шариками.',
        'Dzejson threw himself into the street fair and is now giving free haircuts under the balloons.',
      ],
      [
        'Warto *się zaangażować* w życie osiedla, poznaje się ludzi.',
        'Стоит участвовать в жизни своего района: знакомишься с людьми.',
        'It’s worth getting involved in the life of your estate, you meet people.',
      ],
      [
        'Nie *angażuj się*, to ich sprawa.',
        'Не вмешивайся, это их дело.',
        'Don’t get involved, it’s their business.',
      ],
    ],
    [
      ['*zaangażować się* w wolontariat', 'заняться волонтёрством', 'to take up volunteering'],
      ['*angażować się* w związek', 'вкладываться в отношения', 'to commit to a relationship'],
    ],
    [
      'Участие в чём-то – w и винительный: zaangażować się w akcję. А zaangażować kogoś – это ещё и «нанять».',
      'It takes w with the accusative: w akcję. Zaangażować kogoś can also mean to hire.',
    ]
  ),
  ukochany: page(
    [
      'Taki, którego bardzo się kocha. „Ukochany” to też chłopak albo mąż.',
      'Тот, кого очень любят. Ukochany – это ещё и «возлюбленный».',
      'Dearly loved. As a noun, a sweetheart.',
    ],
    [
      ['*ukochany* pies', 'обожаемый пёс', 'a beloved dog'],
      ['*ukochana* babcia', 'любимая бабушка', 'a dear grandmother'],
      ['z *ukochaną* osobą', 'с любимым человеком', 'with a loved one'],
      ['moje *ukochane* miasto', 'мой самый любимый город', 'my favourite city of all'],
      ['czekać na *ukochanego*', 'ждать любимого', 'to wait for your sweetheart'],
    ],
    [
      [
        'Bociana zgubiła *ukochaną* chustkę i cała opera szuka jej do dziś.',
        'Бочана потеряла любимый платок, и вся опера ищет его до сих пор.',
        'Bociana lost her beloved scarf, and the whole opera house is still looking for it.',
      ],
      [
        'Na wakacje zawsze wracamy nad nasze *ukochane* jezioro.',
        'На каникулы мы всегда возвращаемся на наше любимое озеро.',
        'For the holidays we always go back to our beloved lake.',
      ],
      [
        'Zadzwoń do swojej *ukochanej* cioci, bo czeka od niedzieli.',
        'Позвони своей любимой тёте, она ждёт с воскресенья.',
        'Ring your dear aunt, she’s been waiting since Sunday.',
      ],
    ],
    [
      ['*ukochana* osoba', 'любимый человек', 'a loved one'],
      ['*ukochane* dziecko', 'любимое дитя', 'a beloved child'],
    ]
  ),
  instytut: page(
    [
      'Miejsce, gdzie prowadzi się badania z jednej dziedziny, często część uczelni.',
      'Научное учреждение или подразделение университета.',
      'A research body or a university department.',
    ],
    [
      ['pracować w *instytucie*', 'работать в институте', 'to work at an institute'],
      ['dyrektor *instytutu*', 'директор института', 'the director of the institute'],
      ['przed *instytutem*', 'перед институтом', 'outside the institute'],
      ['*instytuty* badawcze', 'исследовательские институты', 'research institutes'],
      ['ranking *instytutów*', 'рейтинг институтов', 'a ranking of institutes'],
    ],
    [
      [
        '*Instytut* Meteorologii ostrzega przed silnym mrozem.',
        'Институт метеорологии предупреждает о сильном морозе.',
        'The meteorological institute is warning of a hard frost.',
      ],
      [
        'Spotkajmy się przed *instytutem* po wykładzie.',
        'Давай встретимся у института после лекции.',
        'Let’s meet outside the institute after the lecture.',
      ],
      [
        'Profesor spał w *instytucie* na fotelu i nazwał to nocnym badaniem.',
        'Профессор спал в институте в кресле и назвал это ночным исследованием.',
        'The professor slept in an armchair at the institute and called it night-time research.',
      ],
    ],
    [
      ['*instytut* badawczy', 'научно-исследовательский институт', 'a research institute'],
      ['*instytut* językoznawstwa', 'институт языкознания', 'an institute of linguistics'],
    ],
    [
      '«Учиться в институте» (в вузе) – studiować na uczelni. Instytut – это часть университета или научный центр.',
      'To be at university is studiować na uczelni, not w instytucie.',
    ]
  ),
  banda: page(
    [
      'Grupa ludzi, często taka, która broi. W hokeju to też ściana wokół lodu.',
      'Компания, часто шумная, или преступная шайка. Ещё – борт хоккейной площадки.',
      'A crowd of people, often up to no good. Also the boards round a rink.',
    ],
    [
      ['*banda* dzieciaków', 'орава детей', 'a bunch of kids'],
      ['cała nasza *banda*', 'вся наша компания', 'our whole gang'],
      ['członek *bandy*', 'член банды', 'a gang member'],
      ['krążek uderzył w *bandę*', 'шайба ударилась о борт', 'the puck hit the boards'],
      ['w filmie o dwóch *bandach*', 'в фильме о двух бандах', 'in a film about two gangs'],
    ],
    [
      [
        'W niedzielę wpada do nas cała *banda* kuzynów.',
        'В воскресенье к нам заявится вся орава двоюродных.',
        'The whole gang of cousins is descending on us on Sunday.',
      ],
      [
        'Film opowiada o *bandzie*, która obrabowała bank.',
        'Фильм рассказывает о банде, ограбившей банк.',
        'The film is about a gang that robbed a bank.',
      ],
      [
        'Ta *banda* urwisów ulepiła bałwana przed samymi drzwiami pana Rudka.',
        'Эта ватага сорванцов слепила снеговика прямо перед дверью Рудека.',
        'That band of little rascals built a snowman right in front of Rudek’s door.',
      ],
    ],
    [
      ['*banda* złodziei', 'воровская шайка', 'a gang of thieves'],
      ['*banda* łobuzów', 'ватага хулиганов', 'a bunch of rascals'],
    ]
  ),
  działo: page(
    [
      'Duża broń, która strzela ciężkimi pociskami, inaczej armata.',
      'Большое орудие, стреляющее тяжёлыми снарядами. Пушка.',
      'A large gun that fires heavy shells; a cannon.',
    ],
    [
      ['stare *działo*', 'старая пушка', 'an old cannon'],
      ['strzał z *działa*', 'выстрел из пушки', 'a cannon shot'],
      ['żołnierze przy *dziale*', 'солдаты у орудия', 'soldiers at the gun'],
      ['*działa* na murach', 'пушки на стенах', 'cannons on the walls'],
      ['huk *dział*', 'грохот орудий', 'the roar of guns'],
    ],
    [
      [
        'Przed wejściem do muzeum stoją dwa *działa*.',
        'Перед входом в музей стоят две пушки.',
        'Two cannons stand in front of the museum entrance.',
      ],
      [
        'Przewodnik opowiedział nam, jak ładowano to *działo*.',
        'Экскурсовод рассказал нам, как заряжали эту пушку.',
        'The guide told us how this cannon used to be loaded.',
      ],
      [
        'Na filmie słychać *działa*, więc dziadek ściszył telewizor.',
        'В фильме гремят пушки, и дедушка убавил звук.',
        'There are guns booming in the film, so grandpa turned the television down.',
      ],
    ],
    [
      ['*działo* przeciwlotnicze', 'зенитное орудие', 'an anti-aircraft gun'],
      ['*działo* śnieżne', 'снежная пушка', 'a snow cannon'],
    ],
    [
      'Działo – это «пушка», а не «дело»: дело – sprawa. Не путать с działa – «работает».',
      'Działo is a cannon; a matter or affair is sprawa.',
    ]
  ),
  lekarstwo: page(
    [
      'To, co się bierze, żeby wyzdrowieć. Też sposób na kłopot.',
      'То, что принимают, чтобы выздороветь. А ещё средство от беды.',
      'What you take to get well. Also a remedy for a problem.',
    ],
    [
      ['*lekarstwo* na kaszel', 'лекарство от кашля', 'cough medicine'],
      ['brać *lekarstwa*', 'принимать лекарства', 'to take medicine'],
      ['apteczka pełna *lekarstw*', 'аптечка, полная лекарств', 'a full medicine cabinet'],
      ['nie ma na to *lekarstwa*', 'от этого нет лекарства', 'there’s no cure for that'],
      ['sen jest *lekarstwem*', 'сон лечит', 'sleep is a cure'],
    ],
    [
      [
        'Czy to *lekarstwo* trzeba brać przed jedzeniem, czy po?',
        'Это лекарство надо принимать до еды или после?',
        'Should this medicine be taken before or after meals?',
      ],
      [
        'Babcia ma na wszystko jedno *lekarstwo*, czyli rosół.',
        'У бабушки от всего одно лекарство – бульон.',
        'Grandma has one remedy for everything: chicken broth.',
      ],
      [
        'W apteczce nie ma nic oprócz starych *lekarstw* i jednego guzika.',
        'В аптечке нет ничего, кроме старых лекарств и одной пуговицы.',
        'There’s nothing in the medicine box but old medicines and one button.',
      ],
    ],
    [
      ['*lekarstwo* na ból głowy', 'лекарство от головной боли', 'a headache remedy'],
      ['jak na *lekarstwo*', 'кот наплакал', 'hardly any at all'],
    ],
    [
      '«Лекарство от» – lekarstwo na и винительный: na kaszel, не od kaszlu.',
      'A medicine for a cough is lekarstwo na kaszel, not od kaszlu.',
    ]
  ),
  wyruszyć: page(
    [
      'Zacząć drogę, zwykle dłuższą: wycieczkę, podróż, wyprawę.',
      'Начать путь, обычно неблизкий: поход, поездку, экспедицию.',
      'To start out on a journey, usually a long one.',
    ],
    [
      ['*wyruszyć* w drogę', 'отправиться в путь', 'to set off'],
      ['*wyruszamy* o szóstej', 'мы выдвигаемся в шесть', 'we’re setting off at six'],
      ['*wyruszyła* na poszukiwania', 'она отправилась на поиски', 'she set out to look'],
      ['*wyrusz* wcześnie', 'выезжай пораньше', 'set off early'],
      ['statek *wyruszył* z portu', 'корабль вышел из порта', 'the ship sailed from the harbour'],
    ],
    [
      [
        'Jeśli *wyruszymy* po śniadaniu, ominiemy korki.',
        'Если выедем после завтрака, объедем пробки.',
        'If we set off after breakfast, we’ll miss the jams.',
      ],
      [
        'Profesor *wyruszył* na konferencję punktualnie, tylko do innego miasta.',
        'Профессор выехал на конференцию вовремя, только в другой город.',
        'The professor set off for the conference on time, just to the wrong city.',
      ],
      [
        'Turyści *wyruszają* na szlak, gdy miasto jeszcze śpi.',
        'Туристы выходят на маршрут, когда город ещё спит.',
        'The hikers set out on the trail while the town is still asleep.',
      ],
    ],
    [
      ['*wyruszyć* w podróż', 'отправиться в путешествие', 'to set off on a trip'],
      ['*wyruszyć* na wyprawę', 'отправиться в экспедицию', 'to set out on an expedition'],
    ],
    [
      'Wyruszyć – «тронуться в путь», а wzruszyć – «растрогать».',
      'Wyruszyć is to set off; wzruszyć is to move somebody to emotion.',
    ]
  ),
  szafa: page(
    [
      'Duży mebel z drzwiami na ubrania albo inne rzeczy.',
      'Большой предмет мебели с дверцами, для одежды и других вещей.',
      'A tall piece of furniture with doors, for clothes or other things.',
    ],
    [
      ['wisieć w *szafie*', 'висеть в шкафу', 'to hang in the wardrobe'],
      ['otworzyć *szafę*', 'открыть шкаф', 'to open the wardrobe'],
      ['za *szafą*', 'за шкафом', 'behind the wardrobe'],
      ['wyjąć z *szafy*', 'достать из шкафа', 'to take out of the wardrobe'],
      ['pokój z dwiema *szafami*', 'комната с двумя шкафами', 'a room with two wardrobes'],
    ],
    [
      [
        'Zimowe kurtki leżą na dnie *szafy*, pod walizką.',
        'Зимние куртки лежат на дне шкафа, под чемоданом.',
        'The winter jackets are at the bottom of the wardrobe, under the suitcase.',
      ],
      [
        'Teodor ma w *szafie* koszule ułożone według dni tygodnia.',
        'У Теодора рубашки в шкафу разложены по дням недели.',
        'Teodor’s shirts are arranged in his wardrobe by days of the week.',
      ],
      [
        'Czy ta *szafa* przejdzie przez drzwi, czy będziemy mieszkać na klatce?',
        'Пройдёт этот шкаф в дверь или будем жить на лестнице?',
        'Will this wardrobe get through the door, or are we going to live on the stairs?',
      ],
    ],
    [
      ['*szafa* wnękowa', 'встроенный шкаф', 'a built-in wardrobe'],
      ['*szafa* grająca', 'музыкальный автомат', 'a jukebox'],
    ],
    [
      'Szafa – большой шкаф, обычно для одежды. Кухонный или низкий шкафчик – szafka.',
      'Szafa is a tall wardrobe; a kitchen cupboard is szafka.',
    ]
  ),
  ciocia: page(
    [
      'Siostra mamy albo taty, ciepło i po domowemu. Dzieci mówią tak też o znajomych.',
      'Тётя по-домашнему. Дети так называют и знакомых женщин.',
      'An aunt, said warmly. Children also use it for family friends.',
    ],
    [
      ['moja *ciocia*', 'моя тётя', 'my auntie'],
      ['u *cioci* na imieninach', 'у тёти на именинах', 'at auntie’s name day'],
      ['zadzwoń do *cioci*', 'позвони тёте', 'ring your auntie'],
      ['odwiedzić *ciocię*', 'навестить тётю', 'to visit your aunt'],
      ['pojechać z *ciocią*', 'поехать с тётей', 'to go with your aunt'],
    ],
    [
      [
        '*Ciocia* przysłała mi rękawiczki własnej roboty: trzy, bo jedna jest na zapas.',
        'Тётя прислала мне перчатки собственной вязки: три, потому что одна запасная.',
        'Auntie sent me hand-knitted gloves: three of them, one being a spare.',
      ],
      [
        'Latem jedziemy do *cioci* na wieś.',
        'Летом мы едем к тёте в деревню.',
        'In summer we’re going to our aunt’s in the country.',
      ],
      [
        'Od *cioci* nie da się wyjść bez słoika i pytania o ślub.',
        'От тёти невозможно уйти без банки варенья и вопроса о свадьбе.',
        'You can’t leave auntie’s without a jar and a question about your wedding.',
      ],
    ],
    [
      ['*ciocia* i wujek', 'тётя и дядя', 'aunt and uncle'],
      ['kochana *ciocia*', 'любимая тётя', 'dear auntie'],
    ],
    ['Звательный – ciociu: «Dziękuję, ciociu!».', 'When you speak to her, say ciociu.']
  ),
  kosmos: page(
    [
      'Przestrzeń poza Ziemią. Potocznie też coś niesamowitego.',
      'Пространство за пределами Земли. Разговорно – нечто невероятное.',
      'The space beyond the Earth. Colloquially, something unbelievable.',
    ],
    [
      ['lot w *kosmos*', 'полёт в космос', 'a flight into space'],
      ['życie w *kosmosie*', 'жизнь в космосе', 'life in space'],
      ['podbój *kosmosu*', 'освоение космоса', 'the conquest of space'],
      ['te ceny to *kosmos*', 'цены – это что-то запредельное', 'these prices are unreal'],
      ['interesować się *kosmosem*', 'интересоваться космосом', 'to be interested in space'],
    ],
    [
      [
        'Syn chce polecieć w *kosmos*, ale jeszcze boi się ciemnego korytarza.',
        'Сын хочет полететь в космос, но пока боится тёмного коридора.',
        'My son wants to fly into space but is still afraid of the dark hallway.',
      ],
      [
        'Czy w *kosmosie* naprawdę nic nie słychać? Pan Rudek pyta, ile kosztuje bilet.',
        'В космосе и правда ничего не слышно? Рудек спрашивает, почём билет.',
        'Is it true you can’t hear a thing in space? Rudek is asking what a ticket costs.',
      ],
      [
        'Czynsz w centrum to teraz istny *kosmos*.',
        'Аренда в центре сейчас – просто космос.',
        'Rent in the centre is simply astronomical these days.',
      ],
    ],
    [
      ['tajemnice *kosmosu*', 'тайны космоса', 'the mysteries of space'],
      ['istny *kosmos*', 'что-то невероятное', 'something out of this world'],
    ]
  ),
  nawiązać: page(
    [
      'Zacząć z kimś kontakt albo przyjaźń. „Nawiązać do” to wrócić do tematu.',
      'Установить связь или знакомство. Nawiązać do – сослаться на что-то.',
      'To start a contact or friendship. With do, to refer back to something.',
    ],
    [
      ['*nawiązać* kontakt', 'установить контакт', 'to get in touch'],
      [
        '*nawiązuję* do pana listu',
        'отвечаю на ваше письмо',
        'I am writing with reference to your letter',
      ],
      ['*nawiązali* współpracę', 'они наладили сотрудничество', 'they started working together'],
      ['*nawiązała* do wykładu', 'она сослалась на лекцию', 'she referred to the lecture'],
      ['łatwo *nawiązuję* znajomości', 'я легко завожу знакомства', 'I make friends easily'],
    ],
    [
      [
        'Nasza szkoła *nawiązała* współpracę z biblioteką.',
        'Наша школа наладила сотрудничество с библиотекой.',
        'Our school has started working with the library.',
      ],
      [
        '*Nawiążę* jeszcze do tego, co Teodor powiedział o parkingu.',
        'Ещё вернусь к тому, что Теодор сказал о парковке.',
        'Let me just come back to what Teodor said about the car park.',
      ],
      [
        'Dzejson *nawiązuje* rozmowę z każdym, nawet z manekinem w witrynie.',
        'Джейсон заводит разговор с кем угодно, даже с манекеном в витрине.',
        'Dzejson strikes up a conversation with anyone, even a shop-window dummy.',
      ],
    ],
    [
      ['*nawiązać* rozmowę', 'завязать разговор', 'to strike up a conversation'],
      ['*nawiązać* do tematu', 'вернуться к теме', 'to refer back to a subject'],
    ],
    [
      '«Навязать» кому-то своё мнение – narzucić. Nawiązać – только «завязать» или «сослаться».',
      'To force something on somebody is narzucić, not nawiązać.',
    ]
  ),
  generalny: page(
    [
      'Obejmujący całość albo najważniejszy w swoim rodzaju.',
      'Охватывающий всё целиком или главный.',
      'Covering the whole thing, or the chief one.',
    ],
    [
      ['*generalne* porządki', 'генеральная уборка', 'a big clean'],
      ['*generalny* remont', 'капитальный ремонт', 'a major renovation'],
      ['próba *generalna*', 'генеральная репетиция', 'the dress rehearsal'],
      ['dyrektor *generalny*', 'генеральный директор', 'the director general'],
      ['po *generalnym* remoncie', 'после капитального ремонта', 'after a major renovation'],
    ],
    [
      [
        'Łazienka wymaga *generalnego* remontu, nie tylko nowej zasłonki.',
        'Ванной нужен капитальный ремонт, а не просто новая занавеска.',
        'The bathroom needs a complete overhaul, not just a new curtain.',
      ],
      [
        'Na próbie *generalnej* Bociana zaśpiewała pięknie, tylko że w kapciach.',
        'На генеральной репетиции Бочана спела прекрасно, только в тапках.',
        'At the dress rehearsal Bociana sang beautifully, albeit in slippers.',
      ],
      [
        'Mamy jedną *generalną* zasadę: kto wychodzi ostatni, gasi światło.',
        'У нас одно общее правило: кто уходит последним, гасит свет.',
        'We have one general rule: the last one out turns off the light.',
      ],
    ],
    [
      ['sekretarz *generalny*', 'генеральный секретарь', 'a secretary-general'],
      ['*generalna* zasada', 'общее правило', 'a general rule'],
    ],
    [
      '«Капитальный ремонт» – generalny remont; kapitalny по-польски значит «великолепный».',
      'A major repair is generalny remont; kapitalny means splendid.',
    ]
  ),
  porozumienie: page(
    [
      'To, na co obie strony się zgadzają po rozmowach.',
      'То, о чём стороны договорились.',
      'What both sides agree on after talking.',
    ],
    [
      ['dojść do *porozumienia*', 'прийти к соглашению', 'to reach an agreement'],
      ['podpisać *porozumienie*', 'подписать соглашение', 'to sign an agreement'],
      ['za *porozumieniem* stron', 'по соглашению сторон', 'by mutual agreement'],
      ['w *porozumieniu* z szefem', 'по согласованию с начальником', 'in agreement with the boss'],
      ['seria *porozumień*', 'ряд соглашений', 'a series of agreements'],
    ],
    [
      [
        'Umowę rozwiązaliśmy za *porozumieniem* stron.',
        'Договор мы расторгли по соглашению сторон.',
        'We ended the contract by mutual agreement.',
      ],
      [
        'Rodzina doszła do *porozumienia*: w tym roku nikt nie lepi trzystu pierogów.',
        'Семья пришла к соглашению: в этом году никто не лепит триста вареников.',
        'The family has reached an agreement: nobody is making three hundred pierogi this year.',
      ],
      [
        'Między działami panuje pełne *porozumienie*, przynajmniej w sprawie kawy.',
        'Между отделами царит полное взаимопонимание, по крайней мере насчёт кофе.',
        'The departments understand each other perfectly, at least where coffee is concerned.',
      ],
    ],
    [
      ['osiągnąć *porozumienie*', 'достичь соглашения', 'to come to an agreement'],
      ['*porozumienie* płacowe', 'соглашение об оплате труда', 'a pay deal'],
    ],
    [
      'Porozumienie – «соглашение», а «недоразумение» – nieporozumienie.',
      'Porozumienie is an agreement; a misunderstanding is nieporozumienie.',
    ]
  ),
  kopać: page(
    [
      'Robić dół w ziemi albo uderzać coś nogą.',
      'Делать яму в земле или бить ногой.',
      'To make a hole in the ground, or to strike with the foot.',
    ],
    [
      ['*kopać* piłkę', 'гонять мяч', 'to kick a ball about'],
      ['*kopię* grządkę', 'я копаю грядку', 'I’m digging a flower bed'],
      ['nie *kop* pod stołem', 'не пинайся под столом', 'don’t kick under the table'],
      ['*kopali* tunel', 'они копали тоннель', 'they were digging a tunnel'],
      ['prąd mnie *kopie*', 'меня бьёт током', 'I keep getting shocks'],
    ],
    [
      [
        'Dziadek *kopie* ziemniaki, a ja dzielnie pilnuję kosza.',
        'Дедушка копает картошку, а я доблестно стерегу корзину.',
        'Grandpa digs the potatoes while I bravely guard the basket.',
      ],
      [
        'Chłopcy *kopali* piłkę na boisku do samego zmroku.',
        'Мальчишки гоняли мяч на поле до самой темноты.',
        'The boys kicked a ball about on the pitch until dusk.',
      ],
      [
        'Uważaj, ta stara lampa potrafi *kopać* prądem.',
        'Осторожно, эта старая лампа бьётся током.',
        'Careful, that old lamp can give you a shock.',
      ],
    ],
    [
      ['*kopać* dół', 'копать яму', 'to dig a hole'],
      ['*kopać* pod kimś dołki', 'подсиживать кого-то', 'to scheme against somebody'],
    ],
    [
      '«Копить» деньги – oszczędzać или odkładać. Kopać – только «копать» и «пинать».',
      'To save up money is oszczędzać; kopać is to dig or kick.',
    ]
  ),
  terytorium: page(
    [
      'Obszar, który do kogoś należy: państwa albo zwierzęcia.',
      'Область, принадлежащая государству или животному.',
      'An area that belongs to a state or an animal.',
    ],
    [
      ['na *terytorium* Polski', 'на территории Польши', 'on Polish territory'],
      ['bronić swojego *terytorium*', 'защищать свою территорию', 'to defend your territory'],
      ['nowe *terytoria*', 'новые территории', 'new territories'],
      ['utrata *terytoriów*', 'потеря территорий', 'loss of territory'],
      ['na obcych *terytoriach*', 'на чужих территориях', 'on foreign territory'],
    ],
    [
      [
        'Wilki pilnują swojego *terytorium* i nie lubią gości.',
        'Волки охраняют свою территорию и не любят гостей.',
        'Wolves guard their territory and don’t care for visitors.',
      ],
      [
        'To prawo obowiązuje na całym *terytorium* kraju.',
        'Этот закон действует на всей территории страны.',
        'This law applies throughout the country.',
      ],
      [
        'Kuchnia to *terytorium* babci, wchodzisz na własną odpowiedzialność.',
        'Кухня – бабушкина территория, входишь на свой страх и риск.',
        'The kitchen is grandma’s territory, you enter at your own risk.',
      ],
    ],
    [
      ['*terytorium* kraju', 'территория страны', 'a country’s territory'],
      ['oznaczać *terytorium*', 'метить территорию', 'to mark territory'],
    ],
    [
      '«Территория» школы или парка – teren: na terenie szkoły. Terytorium – о государствах и животных.',
      'The grounds of a school are teren; terytorium is for states and animals.',
    ]
  ),
  zachorować: page(
    [
      'Stać się chorym. „Chorować” to być chorym przez jakiś czas.',
      'Стать больным. Chorować – болеть какое-то время.',
      'To become ill. Chorować is to be ill for a while.',
    ],
    [
      ['*zachorować* na grypę', 'заболеть гриппом', 'to catch the flu'],
      ['dziecko *zachorowało*', 'ребёнок заболел', 'the child has fallen ill'],
      ['często *choruję* zimą', 'зимой я часто болею', 'I’m often ill in winter'],
      ['długo *chorował*', 'он долго болел', 'he was ill for a long time'],
      [
        'nie *zachoruj* przed egzaminem',
        'не заболей перед экзаменом',
        'don’t go falling ill before the exam',
      ],
    ],
    [
      [
        'Kolega *zachorował*, więc biorę jego dyżur.',
        'Коллега заболел, так что я выхожу вместо него.',
        'A colleague has fallen ill, so I’m taking his shift.',
      ],
      [
        'Po dzieciach w przedszkolu *chorują* zwykle rodzice.',
        'После детсадовцев обычно болеют родители.',
        'After the nursery children it is usually the parents who get ill.',
      ],
      [
        'Jeśli *zachorujesz*, zadzwoń do przychodni przed ósmą.',
        'Если заболеешь, позвони в поликлинику до восьми.',
        'If you fall ill, ring the clinic before eight.',
      ],
    ],
    [
      ['*zachorować* na anginę', 'заболеть ангиной', 'to come down with tonsillitis'],
      ['*chorować* na serce', 'страдать болезнью сердца', 'to have heart trouble'],
    ],
    [
      '«Болеть чем-то» – chorować na и винительный: na grypę. А «болеть за команду» – kibicować, «у меня болит» – boli mnie.',
      'It takes na with the accusative: chorować na grypę. My head hurts is boli mnie głowa.',
    ]
  ),
  świątynia: page(
    [
      'Budynek, w którym ludzie się modlą, na przykład kościół, meczet, synagoga.',
      'Здание для молитвы: церковь, мечеть, синагога.',
      'A building for worship: a church, mosque or synagogue.',
    ],
    [
      ['stara *świątynia*', 'старинный храм', 'an ancient temple'],
      ['ruiny *świątyni*', 'развалины храма', 'temple ruins'],
      ['wejść do *świątyni*', 'войти в храм', 'to enter a temple'],
      ['przed *świątynią*', 'перед храмом', 'in front of the temple'],
      ['zwiedzać *świątynie*', 'осматривать храмы', 'to visit temples'],
    ],
    [
      [
        'Przewodnik mówi, że ta *świątynia* ma ponad tysiąc lat.',
        'Экскурсовод говорит, что этому храму больше тысячи лет.',
        'The guide says this temple is over a thousand years old.',
      ],
      [
        'W *świątyni* prosimy o ciszę i zakryte ramiona.',
        'В храме просим соблюдать тишину и прикрыть плечи.',
        'Inside the temple please keep quiet and cover your shoulders.',
      ],
      [
        'Dzejson nazywa swój salon *świątynią* fryzury i wymaga ciszy przy grzywce.',
        'Джейсон называет свой салон храмом причёски и требует тишины, когда стрижёт чёлку.',
        'Dzejson calls his salon a temple of hair and demands silence while he does a fringe.',
      ],
    ],
    [
      ['budowa *świątyni*', 'строительство храма', 'the building of a temple'],
      ['*świątynia* buddyjska', 'буддийский храм', 'a Buddhist temple'],
    ]
  ),
  podziwiać: page(
    [
      'Patrzeć z zachwytem albo bardzo kogoś za coś cenić.',
      'Смотреть с восхищением или очень ценить кого-то за что-то.',
      'To look at something with delight, or to think highly of somebody.',
    ],
    [
      ['*podziwiać* widoki', 'любоваться видами', 'to enjoy the view'],
      ['*podziwiam* cię za cierpliwość', 'восхищаюсь твоим терпением', 'I admire your patience'],
      ['wszyscy *podziwiali* tort', 'все любовались тортом', 'everybody was admiring the cake'],
      ['*podziwiajcie*, póki gorące', 'любуйтесь, пока не остыло', 'admire it while it’s hot'],
      ['*podziwiamy* zachód słońca', 'мы любуемся закатом', 'we’re watching the sunset'],
    ],
    [
      [
        'Turyści *podziwiają* rynek, a gołębie podziwiają ich bułki.',
        'Туристы любуются площадью, а голуби любуются их булками.',
        'The tourists admire the square while the pigeons admire their rolls.',
      ],
      [
        'Zawsze *podziwiałam* babcię za to, że niczego nie wyrzuca i wszystko znajduje.',
        'Меня всегда восхищало, что бабушка ничего не выбрасывает и всё находит.',
        'I have always admired grandma for throwing nothing away and finding everything.',
      ],
      [
        '*Podziwiam* twój spokój, ja już dawno bym wyszła.',
        'Восхищаюсь твоим спокойствием: я бы давно уже ушла.',
        'I admire your calm; I’d have walked out long ago.',
      ],
    ],
    [
      ['*podziwiać* widok', 'любоваться видом', 'to admire the view'],
      [
        '*podziwiać* kogoś za odwagę',
        'восхищаться чьей-то смелостью',
        'to admire somebody’s courage',
      ],
    ],
    [
      'Восхищаться кем – podziwiać kogo, без предлога; «за что» – za: podziwiam ją za upór.',
      'No preposition for the person: podziwiam ją za upór.',
    ]
  ),
  torebka: page(
    [
      'Mała torba, którą się nosi w ręce albo na ramieniu, lub mały woreczek.',
      'Дамская сумка или маленький пакетик.',
      'A handbag, or a small packet.',
    ],
    [
      ['skórzana *torebka*', 'кожаная сумочка', 'a leather handbag'],
      ['w *torebce*', 'в сумочке', 'in the handbag'],
      ['*torebka* herbaty', 'пакетик чая', 'a tea bag'],
      ['z *torebką* na ramieniu', 'с сумкой на плече', 'with a bag on your shoulder'],
      ['dwie *torebki* drożdży', 'два пакетика дрожжей', 'two sachets of yeast'],
    ],
    [
      [
        'Gdzie jest moja *torebka*? Przecież przed chwilą ją miałam.',
        'Где моя сумочка? Только что же была.',
        'Where’s my handbag? I had it a moment ago.',
      ],
      [
        'Bociana ma *torebkę* tak małą, że mieści się w niej tylko bilet i nadzieja.',
        'У Бочаны такая маленькая сумочка, что в неё помещаются только билет и надежда.',
        'Bociana’s handbag is so small that it holds only a ticket and hope.',
      ],
      [
        'Do ciasta dodaj *torebkę* cukru waniliowego.',
        'Добавь в тесто пакетик ванильного сахара.',
        'Add a sachet of vanilla sugar to the mixture.',
      ],
    ],
    [
      ['*torebka* papierowa', 'бумажный пакет', 'a paper bag'],
      ['herbata w *torebkach*', 'чай в пакетиках', 'tea in bags'],
    ],
    [
      'Torebka – дамская сумочка или пакетик. Большая сумка – torba, а пакет из магазина часто reklamówka.',
      'A large bag is torba; a shop carrier bag is often reklamówka.',
    ]
  ),
};
