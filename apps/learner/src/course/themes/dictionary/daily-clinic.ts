import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'umówić się na wizytę': page(
    [
      'Ustalić z przychodnią, którego dnia i o której godzinie przyjmie nas lekarz.',
      'Договориться в поликлинике, в какой день и в какое время тебя примет врач.',
      'To arrange a date and time to see a doctor.',
    ],
    [
      [
        'chcę *umówić się na wizytę*',
        'хочу записаться на приём',
        'I’d like to book an appointment',
      ],
      [
        '*umówiłam się na wizytę* u okulisty',
        'я записалась к окулисту',
        'I booked an appointment with the eye doctor',
      ],
      [
        '*umówię się na wizytę* przez internet',
        'запишусь на приём онлайн',
        'I’ll book an appointment online',
      ],
      [
        'gdzie można *umówić się na wizytę*?',
        'где можно записаться на приём?',
        'where can I make an appointment?',
      ],
      [
        '*umawiam się na wizytę* co pół roku',
        'записываюсь на приём раз в полгода',
        'I make an appointment every six months',
      ],
    ],
    [
      [
        'Czy mogę *umówić się na wizytę* po pracy?',
        'Можно мне записаться на приём после работы?',
        'Can I book an appointment for after work?',
      ],
      [
        'Na kiedy *umówiłeś się na wizytę* u dentysty?',
        'На какое число у тебя запись к стоматологу?',
        'When did you book your dental appointment for?',
      ],
      [
        '*Umówiłam się na wizytę* na środę, a w kalendarzu zapisałam czwartek.',
        'Я записалась на среду, а в календаре отметила четверг.',
        'I booked a Wednesday appointment and put Thursday in my calendar.',
      ],
    ],
    [
      [
        '*umówić się na wizytę* kontrolną',
        'записаться на повторный осмотр',
        'to book a follow-up appointment',
      ],
      [
        '*umówić się na wizytę* na jutro',
        'записаться на завтра',
        'to make an appointment for tomorrow',
      ],
    ],
    [
      'Себя записывают со словом się. Чтобы записать ребёнка, скажи umówić dziecko na wizytę.',
      'Use się when booking for yourself. To make an appointment for a child, say umówić dziecko na wizytę.',
    ]
  ),
  'jaki jest najbliższy wolny termin': page(
    [
      'Pytasz o pierwszą datę i godzinę, na którą nikt się jeszcze nie zapisał.',
      'Так спрашивают, на какое самое раннее время ещё можно записаться.',
      'You’re asking for the earliest date and time that’s still available.',
    ],
    [
      [
        '*jaki jest najbliższy wolny termin*?',
        'когда можно попасть на приём раньше всего?',
        'what’s the earliest available appointment?',
      ],
      [
        '*jaki jest najbliższy wolny termin* u dentysty?',
        'когда у стоматолога ближайшее свободное время?',
        'when’s the next available dental appointment?',
      ],
      [
        '*jaki jest najbliższy wolny termin* po południu?',
        'какое ближайшее время есть после обеда?',
        'when’s the next available afternoon slot?',
      ],
      [
        '*jaki jest najbliższy wolny termin* na badanie?',
        'когда ближайшая запись на обследование?',
        'what’s the earliest time available for the test?',
      ],
    ],
    [
      [
        'Dzień dobry, *jaki jest najbliższy wolny termin* u pani doktor?',
        'Здравствуйте, когда можно попасть к доктору раньше всего?',
        'Hello, when is the doctor’s next available appointment?',
      ],
      [
        '*Jaki jest najbliższy wolny termin*, jeśli mogę przyjść tylko w sobotę?',
        'Когда ближайшее свободное время, если я могу прийти только в субботу?',
        'What’s the earliest available date if I can only come on a Saturday?',
      ],
      [
        'Zapytałam, *jaki jest najbliższy wolny termin*, a pani zapytała, czy jestem już pod drzwiami.',
        'Я спросила, когда есть ближайшее свободное время, а меня спросили, не стою ли я уже у двери.',
        'I asked about the next available appointment and the receptionist asked if I was already outside.',
      ],
    ],
    [
      [
        '*najbliższy wolny termin* wizyty',
        'ближайшее свободное время приёма',
        'the next available appointment',
      ],
      [
        '*najbliższy wolny termin* w sobotę',
        'ближайшее свободное время в субботу',
        'the earliest free slot on Saturday',
      ],
    ],
    [
      'Здесь termin означает дату или время приёма. Wolny значит, что на это время ещё можно записаться.',
      'Here termin means an appointment slot. Wolny means that the slot is still open.',
    ]
  ),
  'lekarz rodzinny': page(
    [
      'Lekarz, do którego ludzie z jednej rodziny mogą chodzić z różnymi problemami ze zdrowiem.',
      'Врач, к которому разные члены семьи могут обращаться с вопросами о здоровье.',
      'A doctor who sees people of different ages in the same family for a range of health concerns.',
    ],
    [
      ['mój *lekarz rodzinny*', 'мой семейный врач', 'my family doctor'],
      [
        'wizyta u *lekarza rodzinnego*',
        'приём у семейного врача',
        'an appointment with a family doctor',
      ],
      [
        'pokazać *lekarzowi rodzinnemu* wyniki',
        'показать семейному врачу результаты',
        'to show the results to the family doctor',
      ],
      [
        'porozmawiać z *lekarzem rodzinnym*',
        'поговорить с семейным врачом',
        'to talk to a family doctor',
      ],
      [
        'w przychodni są *lekarze rodzinni*',
        'в поликлинике есть семейные врачи',
        'there are family doctors at the clinic',
      ],
    ],
    [
      [
        'Czy przyjmuje dziś mój *lekarz rodzinny*?',
        'Мой семейный врач сегодня принимает?',
        'Is my family doctor seeing patients today?',
      ],
      [
        'Po przeprowadzce szukamy *lekarza rodzinnego* bliżej domu.',
        'После переезда мы ищем семейного врача поближе к дому.',
        'After moving, we’re looking for a family doctor closer to home.',
      ],
      [
        'Nasz *lekarz rodzinny* zna trzy pokolenia Kowalskich i dwa pokolenia ich psów.',
        'Наш семейный врач знает три поколения Ковальских и два поколения их собак.',
        'Our family doctor knows three generations of the Kowalski family and two generations of their dogs.',
      ],
    ],
    [
      ['gabinet *lekarza rodzinnego*', 'кабинет семейного врача', 'the family doctor’s office'],
      ['zmienić *lekarza rodzinnego*', 'сменить семейного врача', 'to change your family doctor'],
    ],
    [
      'Можно сказать moja lekarka rodzinna, если врач — женщина. При записи к ней говорят do lekarki rodzinnej.',
      'For a woman you can say moja lekarka rodzinna. Use do lekarki rodzinnej when asking to see her.',
    ]
  ),
  teleporada: page(
    [
      'Rozmowa z lekarzem na odległość, na przykład przez telefon.',
      'Консультация врача на расстоянии, например по телефону.',
      'A consultation with a doctor from a distance, for example by phone.',
    ],
    [
      [
        'dzisiejsza *teleporada*',
        'сегодняшняя консультация по телефону',
        'today’s phone consultation',
      ],
      [
        'godzina *teleporady*',
        'время телефонной консультации',
        'the time of the phone consultation',
      ],
      [
        'umówić się na *teleporadę*',
        'записаться на телефонную консультацию',
        'to book a phone consultation',
      ],
      ['przed *teleporadą*', 'перед консультацией по телефону', 'before the phone appointment'],
      ['po *teleporadzie*', 'после консультации по телефону', 'after the phone appointment'],
    ],
    [
      [
        'Wolę *teleporadę*, bo jestem teraz w innym mieście.',
        'Я предпочитаю консультацию по телефону, потому что сейчас в другом городе.',
        'I’d prefer a phone consultation because I’m in another city.',
      ],
      [
        'Czy to będzie *teleporada*, czy mam przyjść do przychodni?',
        'Это будет консультация по телефону или мне прийти в поликлинику?',
        'Will this be a phone consultation or should I come to the clinic?',
      ],
      [
        'Na czas *teleporady* tata wyłączył telewizor, radio i przez pomyłkę telefon.',
        'На время консультации папа выключил телевизор, радио и по ошибке телефон.',
        'For his phone consultation Dad turned off the TV, the radio and, by mistake, his phone.',
      ],
    ],
    [
      [
        '*teleporada* u lekarza rodzinnego',
        'телефонная консультация семейного врача',
        'a phone consultation with a family doctor',
      ],
      [
        'termin *teleporady*',
        'дата и время телефонной консультации',
        'the date and time of a phone appointment',
      ],
    ],
    [
      'Rejestracja telefoniczna — запись по телефону. Teleporada — уже сам разговор с врачом.',
      'Rejestracja telefoniczna means booking by phone. Teleporada is the consultation itself.',
    ]
  ),
  'przełożyć wizytę': page(
    [
      'Zmienić dzień lub godzinę umówionego spotkania z lekarzem.',
      'Изменить уже назначенную дату или время приёма.',
      'To change the date or time of an appointment you’ve already made.',
    ],
    [
      [
        'muszę *przełożyć wizytę*',
        'мне нужно перенести приём',
        'I need to reschedule my appointment',
      ],
      [
        '*przełożyłam wizytę* na jutro',
        'я перенесла приём на завтра',
        'I moved my appointment to tomorrow',
      ],
      [
        'czy *przełożymy wizytę* na inny dzień?',
        'перенесём приём на другой день?',
        'can we move the appointment to another day?',
      ],
      [
        'nie chcę znowu *przekładać wizyty*',
        'я не хочу снова переносить приём',
        'I don’t want to reschedule again',
      ],
      ['*przełożono mi wizytę*', 'мне перенесли приём', 'my appointment was rescheduled'],
    ],
    [
      [
        'Czy mogę *przełożyć wizytę* ze środy na piątek?',
        'Можно мне перенести приём со среды на пятницу?',
        'Can I move my appointment from Wednesday to Friday?',
      ],
      [
        'Pani z rejestracji *przełożyła wizytę* na wcześniejszą godzinę.',
        'Сотрудница регистратуры перенесла приём на более раннее время.',
        'The receptionist moved the appointment to an earlier time.',
      ],
      [
        'Już trzeci raz *przekładam wizytę* u dentysty. Tym razem naprawdę mam zebranie.',
        'Я уже в третий раз переношу визит к стоматологу. На этот раз у меня правда собрание.',
        'This is the third time I’ve moved my dental appointment. This time I really do have a meeting.',
      ],
    ],
    [
      [
        '*przełożyć wizytę* o tydzień',
        'перенести приём на неделю',
        'to move an appointment back a week',
      ],
      [
        '*przełożyć wizytę* na rano',
        'перенести приём на утро',
        'to move an appointment to the morning',
      ],
    ],
    [
      'Откуда переносим — z или ze, на какое время — na. Например, z jutra na piątek или ze środy na piątek.',
      'Use z or ze for the original date and na for the new one. For example, ze środy na piątek means from Wednesday to Friday.',
    ]
  ),
  'odwołać wizytę': page(
    [
      'Powiedzieć przychodni, że umówione spotkanie z lekarzem się nie odbędzie.',
      'Сообщить в поликлинику, что назначенный приём не состоится.',
      'To let the clinic know that a scheduled appointment won’t take place.',
    ],
    [
      ['chcę *odwołać wizytę*', 'хочу отменить запись', 'I’d like to cancel my appointment'],
      [
        '*odwołałem wizytę* u dentysty',
        'я отменил визит к стоматологу',
        'I cancelled my dental appointment',
      ],
      [
        '*odwołamy wizytę* w piątek',
        'в пятницу мы отменим запись',
        'we’ll cancel the appointment on Friday',
      ],
      ['*odwołali mi wizytę*', 'мне отменили приём', 'my appointment was cancelled'],
      ['nie *odwołuj wizyty*', 'не отменяй запись', 'don’t cancel your appointment'],
    ],
    [
      [
        'Dzwonię, żeby *odwołać wizytę* na jutro rano.',
        'Звоню, чтобы отменить завтрашний утренний приём.',
        'I’m calling to cancel my appointment for tomorrow morning.',
      ],
      [
        'Czy przychodnia *odwołała wizytę*, czy tylko zmieniła godzinę?',
        'Поликлиника отменила приём или только изменила время?',
        'Did the clinic cancel the appointment or just change the time?',
      ],
      [
        'Po tym, jak *odwołałam wizytę*, dostałam trzy przypomnienia, żeby na nią przyjść.',
        'Я отменила запись, а потом получила три напоминания прийти на приём.',
        'After I cancelled my appointment, I got three reminders to turn up.',
      ],
    ],
    [
      [
        '*odwołać wizytę* telefonicznie',
        'отменить запись по телефону',
        'to cancel an appointment by phone',
      ],
      [
        '*odwołać wizytę* w ostatniej chwili',
        'отменить запись в последний момент',
        'to cancel an appointment at the last minute',
      ],
    ],
    [
      'Odwołać wizytę — отменить приём. Если хочешь прийти в другой день, подойдёт przełożyć wizytę.',
      'Odwołać wizytę cancels the appointment. To ask for a different date, say przełożyć wizytę.',
    ]
  ),
  'czy potrzebuję skierowania': page(
    [
      'Pytasz, czy przed wizytą lub badaniem lekarz musi ci wystawić skierowanie.',
      'Так уточняют, нужно ли получить у врача направление на приём или обследование.',
      'You’re asking whether you need a referral from a doctor for an appointment or a test.',
    ],
    [
      [
        '*czy potrzebuję skierowania* do okulisty?',
        'мне нужно направление к окулисту?',
        'do I need a referral to see an eye doctor?',
      ],
      [
        '*czy potrzebuję skierowania* na badanie?',
        'мне нужно направление на обследование?',
        'do I need a referral for the test?',
      ],
      [
        '*czy potrzebuję skierowania* od lekarza?',
        'мне нужно направление от врача?',
        'do I need a doctor’s referral?',
      ],
      [
        '*czy potrzebuję nowego skierowania*?',
        'мне нужно новое направление?',
        'do I need a new referral?',
      ],
    ],
    [
      [
        'Przepraszam, *czy potrzebuję skierowania* do tej poradni?',
        'Извините, мне нужно направление в это отделение?',
        'Excuse me, do I need a referral for this clinic?',
      ],
      [
        '*Czy potrzebuję skierowania*, jeśli byłam tu już w zeszłym roku?',
        'Мне нужно направление, если я уже была здесь в прошлом году?',
        'Do I need a referral if I was here last year?',
      ],
      [
        'Proszę mi jeszcze powiedzieć, *czy potrzebuję skierowania* na kolejną wizytę.',
        'Подскажите ещё, пожалуйста, нужно ли мне направление на следующий приём.',
        'Could you also tell me if I need a referral for the next appointment?',
      ],
    ],
    [
      [
        '*potrzebuję skierowania* do specjalisty',
        'мне нужно направление к специалисту',
        'I need a referral to see a specialist',
      ],
      [
        '*potrzebuję skierowania* na rehabilitację',
        'мне нужно направление на реабилитацию',
        'I need a referral for rehabilitation',
      ],
    ],
    [
      'После potrzebuję нужен родительный падеж. Сравни potrzebuję skierowania и mam skierowanie.',
      'Potrzebuję takes the genitive. Compare potrzebuję skierowania with mam skierowanie.',
    ]
  ),
  'czy mają państwo ten lek': page(
    [
      'W aptece pytasz uprzejmie, czy można tu teraz kupić konkretne lekarstwo.',
      'Вежливый вопрос в аптеке о том, есть ли нужное лекарство в наличии.',
      'A polite way to ask a pharmacy if they have a particular medicine in stock.',
    ],
    [
      ['*czy mają państwo ten lek*?', 'у вас есть это лекарство?', 'do you have this medicine?'],
      [
        '*czy mają państwo ten lek* w kroplach?',
        'у вас есть это лекарство в каплях?',
        'do you have this medicine as drops?',
      ],
      [
        '*czy mają państwo ten lek* w tabletkach?',
        'у вас есть это лекарство в таблетках?',
        'do you have this medicine in tablet form?',
      ],
      [
        '*czy mają państwo ten lek* na miejscu?',
        'это лекарство есть у вас в наличии?',
        'do you have this medicine in stock here?',
      ],
    ],
    [
      [
        'Dzień dobry, *czy mają państwo ten lek* w mniejszym opakowaniu?',
        'Здравствуйте, у вас есть это лекарство в упаковке поменьше?',
        'Hello, do you have this medicine in a smaller pack?',
      ],
      [
        '*Czy mają państwo ten lek*, czy trzeba go zamówić?',
        'Это лекарство у вас есть или его нужно заказывать?',
        'Do you have this medicine in stock or does it need to be ordered?',
      ],
      [
        'Dzwonię z pytaniem, *czy mają państwo ten lek* w obu aptekach.',
        'Звоню узнать, есть ли у вас это лекарство в обеих аптеках.',
        'I’m calling to ask whether you have this medicine at both pharmacies.',
      ],
    ],
    [
      [
        '*czy mają państwo ten lek* od ręki?',
        'можно у вас сразу купить это лекарство?',
        'can I buy this medicine straight away?',
      ],
      [
        '*czy mają państwo ten lek* w syropie?',
        'у вас есть это лекарство в виде сиропа?',
        'do you have this medicine as a syrup?',
      ],
    ],
    [
      'Państwo здесь вежливое «вы», обращённое к сотрудникам аптеки. Даже у одного окошка можно спросить о наличии в аптеке в целом.',
      'Państwo is a polite way to address the pharmacy staff as a group, even when you’re speaking to one person at the counter.',
    ]
  ),
  'zrealizować receptę': page(
    [
      'Dostać w aptece leki, które lekarz wypisał na recepcie.',
      'Получить в аптеке лекарства, которые выписал врач.',
      'To get the medicines a doctor prescribed from a pharmacy.',
    ],
    [
      [
        'gdzie mogę *zrealizować receptę*?',
        'где можно получить лекарство по рецепту?',
        'where can I get my prescription filled?',
      ],
      [
        '*zrealizowałam receptę* wczoraj',
        'я вчера выкупила лекарства по рецепту',
        'I got my prescription filled yesterday',
      ],
      [
        'tu *zrealizuję receptę*',
        'здесь я получу лекарство по рецепту',
        'I’ll get my prescription filled here',
      ],
      [
        'nie mogę *zrealizować recepty*',
        'не могу получить лекарство по рецепту',
        'I can’t get my prescription filled',
      ],
      ['*realizujemy recepty*', 'мы отпускаем лекарства по рецептам', 'we fill prescriptions'],
    ],
    [
      [
        'Czy mogę u państwa *zrealizować receptę* od dentysty?',
        'Могу я получить у вас лекарство по рецепту стоматолога?',
        'Can I get my dentist’s prescription filled here?',
      ],
      [
        'Mama *zrealizowała receptę* w aptece obok przychodni.',
        'Мама выкупила лекарства по рецепту в аптеке рядом с поликлиникой.',
        'Mum got her prescription filled at the pharmacy next to the clinic.',
      ],
      [
        'Chciałem *zrealizować receptę* po pracy, ale apteka była już zamknięta.',
        'Я хотел получить лекарство по рецепту после работы, но аптека уже закрылась.',
        'I wanted to get my prescription filled after work, but the pharmacy had already closed.',
      ],
    ],
    [
      [
        '*zrealizować e-receptę*',
        'получить лекарство по электронному рецепту',
        'to get an electronic prescription filled',
      ],
      [
        '*zrealizować receptę* w innej aptece',
        'выкупить лекарство в другой аптеке',
        'to get a prescription filled at another pharmacy',
      ],
    ],
    [
      'Врач выписывает рецепт — wystawić receptę. В аптеке по нему получают лекарство — zrealizować receptę.',
      'The doctor issues the prescription (wystawić receptę). The pharmacy fills it (zrealizować receptę).',
    ]
  ),
  zamiennik: page(
    [
      'Inny produkt, który może zastąpić ten, o który pytasz.',
      'Другой товар, который может заменить тот, о котором ты спрашиваешь.',
      'Another product that can take the place of the one you’re asking about.',
    ],
    [
      ['tańszy *zamiennik*', 'более дешёвый аналог', 'a cheaper alternative'],
      ['nazwa *zamiennika*', 'название аналога', 'the name of the alternative'],
      ['pytanie o *zamienniki*', 'вопрос об аналогах', 'a question about alternatives'],
      [
        'różnica między lekiem a *zamiennikiem*',
        'разница между лекарством и его аналогом',
        'the difference between a medicine and its alternative',
      ],
      ['informacja o *zamienniku*', 'информация об аналоге', 'information about the alternative'],
    ],
    [
      [
        'Czy ten lek ma tańszy *zamiennik*?',
        'У этого лекарства есть аналог подешевле?',
        'Is there a cheaper alternative to this medicine?',
      ],
      [
        'Chciałabym zapytać farmaceutę o cenę *zamiennika*.',
        'Я хотела бы узнать у фармацевта цену аналога.',
        'I’d like to ask the pharmacist how much the alternative costs.',
      ],
      [
        'Szukałem *zamiennika* tuszu do drukarki, a wyszukiwarka pokazała mi apteki.',
        'Я искал аналог картриджа для принтера, а поисковик показал мне аптеки.',
        'I was looking for a compatible printer cartridge and the search engine showed me pharmacies.',
      ],
    ],
    [
      ['*zamiennik* leku', 'аналог лекарства', 'an alternative brand of a medicine'],
      ['dostępne *zamienniki*', 'имеющиеся в наличии аналоги', 'available alternatives'],
    ],
    [
      'В аптеке можно также услышать odpowiednik. В других магазинах zamiennik может означать, например, неоригинальную запчасть.',
      'In a pharmacy you might also hear odpowiednik. In other shops zamiennik can mean a compatible spare part.',
    ]
  ),
  poradnia: page(
    [
      'Miejsce, gdzie lekarze lub inni specjaliści przyjmują pacjentów na konsultacje.',
      'Отделение, куда приходят на консультацию к врачу или другому специалисту.',
      'A clinic where patients see doctors or other specialists for consultations.',
    ],
    [
      ['*poradnia* dla dzieci', 'детская консультация', 'a children’s clinic'],
      ['telefon do *poradni*', 'телефон отделения', 'the clinic’s phone number'],
      ['znaleźć *poradnię*', 'найти отделение', 'to find the clinic'],
      ['przed *poradnią*', 'перед входом в отделение', 'outside the clinic'],
      [
        'dwie *poradnie* w jednym budynku',
        'два отделения в одном здании',
        'two clinics in one building',
      ],
    ],
    [
      [
        'Czy to jest wejście do *poradni* dla dzieci?',
        'Это вход в детскую консультацию?',
        'Is this the entrance to the children’s clinic?',
      ],
      [
        'Do *poradni* można się dodzwonić dopiero po ósmej.',
        'В отделение можно дозвониться только после восьми.',
        'You can only reach the clinic by phone after eight.',
      ],
      [
        'W naszej przychodni *poradnia* okulistyczna ma najmniejszy napis na drzwiach.',
        'В нашей поликлинике самая мелкая надпись на двери отделения офтальмологии.',
        'At our health centre, the eye clinic has the smallest sign on its door.',
      ],
    ],
    [
      [
        '*poradnia* specjalistyczna',
        'специализированное амбулаторное отделение',
        'a specialist outpatient clinic',
      ],
      [
        '*poradnia* kardiologiczna',
        'кардиологическое отделение поликлиники',
        'a cardiology outpatient clinic',
      ],
    ],
    [
      'Przychodnia часто означает всю поликлинику. Внутри неё могут быть разные poradnie, например детская и кардиологическая.',
      'Przychodnia often refers to the whole health centre. It may house several poradnie, such as a children’s clinic and a cardiology clinic.',
    ]
  ),
  'rejestracja telefoniczna': page(
    [
      'Zapisy na wizytę przez telefon.',
      'Запись на приём по телефону.',
      'Making an appointment over the phone.',
    ],
    [
      [
        '*rejestracja telefoniczna* od ósmej',
        'запись по телефону с восьми',
        'phone booking from eight',
      ],
      ['godziny *rejestracji telefonicznej*', 'часы записи по телефону', 'phone booking hours'],
      [
        'uruchomić *rejestrację telefoniczną*',
        'открыть запись по телефону',
        'to start taking bookings by phone',
      ],
      [
        'problem z *rejestracją telefoniczną*',
        'проблема с записью по телефону',
        'a problem with phone booking',
      ],
    ],
    [
      [
        'Od której godziny działa *rejestracja telefoniczna*?',
        'Со скольких можно записаться по телефону?',
        'What time do you start taking bookings by phone?',
      ],
      [
        'Pani w okienku podała mi numer do *rejestracji telefonicznej*.',
        'Сотрудница в окошке дала мне номер телефона для записи.',
        'The receptionist gave me the number to call for appointments.',
      ],
      [
        'Tak często dzwonię do *rejestracji telefonicznej*, że znam już melodię na pamięć.',
        'Я так часто звоню в регистратуру, что уже знаю мелодию наизусть.',
        'I call the appointment line so often that I know the hold music by heart.',
      ],
    ],
    [
      [
        '*rejestracja telefoniczna* i osobista',
        'запись по телефону и лично',
        'phone and in-person booking',
      ],
      [
        'numer do *rejestracji telefonicznej*',
        'номер телефона для записи',
        'the appointment line number',
      ],
    ],
    [
      'На вывеске встречается rejestracja telefoniczna. В разговоре часто спрашивают проще — Czy mogę się zapisać przez telefon?',
      'You might see rejestracja telefoniczna on a sign. In conversation try Czy mogę się zapisać przez telefon? Can I book by phone?',
    ]
  ),
  'mam wizytę na dziesiątą': page(
    [
      'Przy okienku mówisz, że masz już umówione spotkanie z lekarzem o godzinie dziesiątej.',
      'Так в регистратуре сообщают, что приём уже назначен на десять.',
      'You’re telling the receptionist that your appointment is booked for ten.',
    ],
    [
      [
        '*mam wizytę na dziesiątą* rano',
        'у меня запись на десять утра',
        'I have an appointment at ten in the morning',
      ],
      [
        '*mam wizytę na dziesiątą* u dentysty',
        'у меня приём у стоматолога в десять',
        'I have a dental appointment at ten',
      ],
      [
        '*mam wizytę na dziesiątą* w środę',
        'у меня запись на среду на десять',
        'I have an appointment on Wednesday at ten',
      ],
      [
        '*mam dziś wizytę na dziesiątą*',
        'сегодня у меня запись на десять',
        'I have an appointment at ten today',
      ],
    ],
    [
      [
        'Dzień dobry, *mam wizytę na dziesiątą*. Nazywam się Nowak.',
        'Здравствуйте, у меня запись на десять. Моя фамилия Новак.',
        'Hello, I have a ten o’clock appointment. My name’s Nowak.',
      ],
      [
        '*Mam wizytę na dziesiątą*, ale tramwaj stoi od kwadransa.',
        'У меня запись на десять, а трамвай уже четверть часа стоит на месте.',
        'My appointment is at ten, but the tram hasn’t moved for fifteen minutes.',
      ],
      [
        '*Mam wizytę na dziesiątą*. Czy muszę jeszcze podejść do okienka?',
        'У меня приём в десять. Мне ещё нужно подойти к окошку?',
        'I have an appointment at ten. Do I still need to go to reception?',
      ],
    ],
    [
      ['*mam wizytę na ósmą*', 'у меня запись на восемь', 'I have an appointment at eight'],
      [
        '*mam wizytę na dziesiątą trzydzieści*',
        'у меня запись на половину одиннадцатого',
        'I have an appointment at ten thirty',
      ],
    ],
    [
      'С na говорят na dziesiątą, а с o — o dziesiątej. Обе конструкции подходят, когда речь о времени приёма.',
      'Say na dziesiątą with na and o dziesiątej with o. Both work when giving the time of an appointment.',
    ]
  ),
  poczekalnia: page(
    [
      'Sala, w której czeka się na swoją kolej lub na odjazd pociągu czy autobusu.',
      'Помещение, где ждут своей очереди или отправления поезда либо автобуса.',
      'A room where you wait for your turn or for a train or bus to leave.',
    ],
    [
      ['pełna *poczekalnia*', 'полный зал ожидания', 'a full waiting room'],
      ['wejście do *poczekalni*', 'вход в зал ожидания', 'the entrance to the waiting room'],
      ['znaleźć *poczekalnię*', 'найти зал ожидания', 'to find the waiting room'],
      [
        'między *poczekalnią* a gabinetem',
        'между залом ожидания и кабинетом',
        'between the waiting room and the consulting room',
      ],
      ['puste *poczekalnie*', 'пустые залы ожидания', 'empty waiting rooms'],
    ],
    [
      [
        'Proszę usiąść w *poczekalni*. Lekarka zaraz panią poprosi.',
        'Присаживайтесь в зале ожидания. Врач вас скоро пригласит.',
        'Please take a seat in the waiting room. The doctor will call you in shortly.',
      ],
      [
        'Na dworcu otwarto nową *poczekalnię* dla podróżnych.',
        'На вокзале открылся новый зал ожидания для пассажиров.',
        'A new waiting room for passengers has opened at the station.',
      ],
      [
        'W *poczekalni* u dentysty leżało czasopismo z zeszłego wieku.',
        'В приёмной у стоматолога лежал журнал прошлого века.',
        'There was a magazine from the last century in the dentist’s waiting room.',
      ],
    ],
    [
      [
        '*poczekalnia* przy gabinecie',
        'зал ожидания у кабинета',
        'a waiting room outside a consulting room',
      ],
      ['usiąść w *poczekalni*', 'присесть в зале ожидания', 'to take a seat in the waiting room'],
    ]
  ),
  'do którego gabinetu mam iść': page(
    [
      'Pytasz, za którymi drzwiami przyjmie cię lekarz.',
      'Так спрашивают, в какой кабинет направиться на приём.',
      'You’re asking which room to go to for your appointment.',
    ],
    [
      ['*do którego gabinetu mam iść*?', 'в какой кабинет мне идти?', 'which room should I go to?'],
      [
        '*do którego gabinetu mam teraz iść*?',
        'в какой кабинет мне теперь идти?',
        'which room do I go to now?',
      ],
      [
        '*do którego gabinetu mam iść* z dzieckiem?',
        'в какой кабинет идти с ребёнком?',
        'which room should I take my child to?',
      ],
      [
        '*do którego gabinetu mamy iść*?',
        'в какой кабинет нам идти?',
        'which room should we go to?',
      ],
    ],
    [
      [
        '*Do którego gabinetu mam iść* na badanie wzroku?',
        'В какой кабинет мне идти на проверку зрения?',
        'Which room should I go to for my eye test?',
      ],
      [
        'Przepraszam, *do którego gabinetu mam iść* z tym skierowaniem?',
        'Извините, в какой кабинет мне идти с этим направлением?',
        'Excuse me, which room should I go to with this referral?',
      ],
      [
        'Na kartce jest piętro, ale nie ma numeru. *Do którego gabinetu mam iść*?',
        'На листке указан этаж, но нет номера. В какой кабинет мне идти?',
        'The slip gives the floor but no room number. Which room should I go to?',
      ],
    ],
    [
      ['*do którego gabinetu*?', 'в какой кабинет?', 'which room should I go to?'],
      ['*w którym gabinecie*?', 'в каком кабинете?', 'in which room?'],
    ],
    [
      'Когда идёшь в кабинет, говори do gabinetu. Когда уже там, говори w gabinecie.',
      'Use do gabinetu for movement towards the room and w gabinecie for being in it.',
    ]
  ),
  'odebrać wyniki badań': page(
    [
      'Dostać z laboratorium informację o tym, co wykazały badania.',
      'Получить в лаборатории информацию о том, что показали анализы.',
      'To get the results of your tests from the laboratory.',
    ],
    [
      [
        'kiedy mogę *odebrać wyniki badań*?',
        'когда я могу забрать результаты анализов?',
        'when can I collect my test results?',
      ],
      [
        '*odebrałam wyniki badań* rano',
        'я забрала результаты анализов утром',
        'I collected my test results this morning',
      ],
      [
        '*odbiorę wyniki badań* po pracy',
        'заберу результаты анализов после работы',
        'I’ll pick up my test results after work',
      ],
      [
        'gdzie się *odbiera wyniki badań*?',
        'где получают результаты анализов?',
        'where do I collect my test results?',
      ],
      [
        'jeszcze nie *odebrałem wyników badań*',
        'я ещё не забрал результаты анализов',
        'I haven’t collected my test results yet',
      ],
    ],
    [
      [
        'Czy mogę *odebrać wyniki badań* w sobotę?',
        'Можно мне забрать результаты анализов в субботу?',
        'Can I collect my test results on Saturday?',
      ],
      [
        'Przyszliśmy do laboratorium, żeby *odebrać wyniki badań* syna.',
        'Мы пришли в лабораторию за результатами анализов сына.',
        'We came to the lab to collect our son’s test results.',
      ],
      [
        '*Odebrałam wyniki badań*, ale na biurku lekarza już leżała druga kopia.',
        'Я забрала результаты анализов, а у врача на столе уже лежал второй экземпляр.',
        'I picked up my test results, but the doctor already had another copy on his desk.',
      ],
    ],
    [
      [
        '*odebrać wyniki badań* osobiście',
        'забрать результаты анализов лично',
        'to collect test results in person',
      ],
      [
        '*odebrać wyniki badań* przez internet',
        'получить результаты анализов онлайн',
        'to get test results online',
      ],
    ],
    [
      'Wynik — один результат. Wyniki badań — результаты обследований или анализов. В форме badań нет окончания -ów.',
      'Wynik is a single result. In wyniki badań, the word badań is the genitive plural of badanie.',
    ]
  ),
  farmaceuta: page(
    [
      'Osoba, która w aptece wydaje leki i odpowiada na pytania o nie.',
      'Специалист, который в аптеке отпускает лекарства и отвечает на вопросы о них.',
      'A professional who dispenses medicines at a pharmacy and answers questions about them.',
    ],
    [
      ['dyżurny *farmaceuta*', 'дежурный фармацевт', 'the pharmacist on duty'],
      ['rada *farmaceuty*', 'совет фармацевта', 'a pharmacist’s advice'],
      [
        'pokazać *farmaceucie* opakowanie',
        'показать фармацевту упаковку',
        'to show the pharmacist the package',
      ],
      ['zapytać *farmaceutę*', 'спросить фармацевта', 'to ask the pharmacist'],
      ['porozmawiać z *farmaceutą*', 'поговорить с фармацевтом', 'to speak to a pharmacist'],
    ],
    [
      [
        'Chciałabym porozmawiać z *farmaceutą* o tym leku.',
        'Я хотела бы поговорить с фармацевтом об этом лекарстве.',
        'I’d like to speak to a pharmacist about this medicine.',
      ],
      [
        '*Farmaceuta* sprawdził, czy w drugiej aptece jest jeszcze jedno opakowanie.',
        'Фармацевт проверил, осталась ли ещё одна упаковка в другой аптеке.',
        'The pharmacist checked whether the other pharmacy had another pack.',
      ],
      [
        'Obaj *farmaceuci* noszą okulary i mają na imię Adam.',
        'Оба фармацевта носят очки, и обоих зовут Адам.',
        'Both pharmacists wear glasses and both are called Adam.',
      ],
    ],
    [
      ['pytanie do *farmaceuty*', 'вопрос фармацевту', 'a question for the pharmacist'],
      ['*farmaceuta* w aptece', 'фармацевт в аптеке', 'a pharmacist at a pharmacy'],
    ],
    [
      'Farmaceuta оканчивается на -a, но это мужской род. О женщине говорят farmaceutka.',
      'Farmaceuta ends in -a but is masculine. A female pharmacist is a farmaceutka.',
    ]
  ),
  'kod e-recepty': page(
    [
      'Ciąg cyfr, po którym w aptece można odnaleźć elektroniczną receptę.',
      'Цифровой код, по которому в аптеке находят электронный рецепт.',
      'A number that helps a pharmacy find an electronic prescription.',
    ],
    [
      [
        'mam *kod e-recepty*',
        'у меня есть код электронного рецепта',
        'I have my e-prescription code',
      ],
      [
        'nie widzę *kodu e-recepty*',
        'не вижу кода электронного рецепта',
        'I can’t see the e-prescription code',
      ],
      [
        'wiadomość z *kodem e-recepty*',
        'сообщение с кодом электронного рецепта',
        'a message with an e-prescription code',
      ],
      [
        'gdzie jest *kod e-recepty*?',
        'где код электронного рецепта?',
        'where’s the e-prescription code?',
      ],
    ],
    [
      [
        'Czy mogę pokazać *kod e-recepty* na ekranie telefonu?',
        'Можно показать код электронного рецепта на экране телефона?',
        'Can I show you the e-prescription code on my phone?',
      ],
      [
        'Na który numer wysłali państwo *kod e-recepty*?',
        'На какой номер вы отправили код электронного рецепта?',
        'Which number did you send the e-prescription code to?',
      ],
      [
        'Szukam *kodu e-recepty* w telefonie, a mam go na kartce w portfelu.',
        'Ищу код электронного рецепта в телефоне, а он у меня на бумажке в кошельке.',
        'I’m looking for my e-prescription code on my phone and it’s on a slip of paper in my wallet.',
      ],
    ],
    [
      [
        'podać *kod e-recepty*',
        'назвать код электронного рецепта',
        'to give the e-prescription code',
      ],
      [
        'zapisać *kod e-recepty*',
        'записать код электронного рецепта',
        'to write down an e-prescription code',
      ],
    ],
    [
      'В слове e-recepta ставят дефис. Падежное окончание меняется у второй части — e-recepta, e-recepty, e-receptę.',
      'Keep the hyphen in e-recepta. Only the second part changes its ending, as in e-recepty and e-receptę.',
    ]
  ),
  'bez recepty': page(
    [
      'Tak opisuje się leki, które można kupić bez dokumentu od lekarza.',
      'Так говорят о лекарствах, которые можно купить без рецепта от врача.',
      'Used for medicines that can be bought without a doctor’s prescription.',
    ],
    [
      ['lek *bez recepty*', 'безрецептурное лекарство', 'an over-the-counter medicine'],
      [
        'czy to jest *bez recepty*?',
        'это продаётся без рецепта?',
        'is this available over the counter?',
      ],
      ['kupić *bez recepty*', 'купить без рецепта', 'to buy without a prescription'],
      ['dostępne *bez recepty*', 'в продаже без рецепта', 'available over the counter'],
    ],
    [
      [
        'Czy ten syrop można dostać *bez recepty*?',
        'Можно купить этот сироп без рецепта?',
        'Can I get this syrup without a prescription?',
      ],
      [
        'Gdzie jest półka z lekami *bez recepty*?',
        'Где полка с безрецептурными лекарствами?',
        'Where’s the shelf with over-the-counter medicines?',
      ],
      [
        'Babcia twierdzi, że dobry humor też można dostać *bez recepty*.',
        'Бабушка уверяет, что хорошее настроение тоже можно получить без рецепта.',
        'Grandma says you can get a good mood without a prescription too.',
      ],
    ],
    [
      ['sprzedaż *bez recepty*', 'продажа без рецепта', 'over-the-counter sales'],
      ['wydawany *bez recepty*', 'отпускаемый без рецепта', 'dispensed without a prescription'],
    ],
    [
      'После bez нужен родительный падеж — bez recepty. Обратная надпись — na receptę, по рецепту.',
      'Bez takes the genitive in bez recepty. The opposite is na receptę, meaning prescription only.',
    ]
  ),
  'apteka dyżurna': page(
    [
      'Apteka, która pełni dyżur, na przykład nocą lub w święto.',
      'Аптека, которая дежурит, например ночью или в праздничный день.',
      'A pharmacy that is on duty, for example at night or on a public holiday.',
    ],
    [
      ['najbliższa *apteka dyżurna*', 'ближайшая дежурная аптека', 'the nearest pharmacy on duty'],
      ['adres *apteki dyżurnej*', 'адрес дежурной аптеки', 'the address of the pharmacy on duty'],
      ['znaleźć *aptekę dyżurną*', 'найти дежурную аптеку', 'to find a pharmacy on duty'],
      ['w *aptece dyżurnej*', 'в дежурной аптеке', 'at the pharmacy on duty'],
      ['lista *aptek dyżurnych*', 'список дежурных аптек', 'a list of pharmacies on duty'],
    ],
    [
      [
        'Która *apteka dyżurna* jest dziś najbliżej naszego hotelu?',
        'Какая дежурная аптека сегодня ближе всего к нашей гостинице?',
        'Which pharmacy on duty today is closest to our hotel?',
      ],
      [
        'Zadzwoniliśmy do *apteki dyżurnej*, żeby zapytać o godziny otwarcia.',
        'Мы позвонили в дежурную аптеку узнать часы работы.',
        'We called the pharmacy on duty to ask about its opening hours.',
      ],
      [
        'Całą drogę do *apteki dyżurnej* tata opowiadał, jak dobrze zna miasto. Trzy razy zabłądziliśmy.',
        'Всю дорогу до дежурной аптеки папа рассказывал, как хорошо знает город. Мы трижды заблудились.',
        'Dad spent the whole journey to the pharmacy on duty telling us how well he knew the city. We got lost three times.',
      ],
    ],
    [
      ['szukać *apteki dyżurnej*', 'искать дежурную аптеку', 'to look for a pharmacy on duty'],
      [
        'zadzwonić do *apteki dyżurnej*',
        'позвонить в дежурную аптеку',
        'to call the pharmacy on duty',
      ],
    ],
    [
      'Dyżurna означает «дежурная». Если речь о круглосуточной аптеке, ищи слово całodobowa.',
      'Dyżurna means on duty. The word for a pharmacy open around the clock is całodobowa.',
    ]
  ),
};
