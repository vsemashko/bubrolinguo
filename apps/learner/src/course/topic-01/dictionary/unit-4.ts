import type { Entry } from '../../dictionary.ts';

export const entries: Record<string, Entry> = {
  przełożyć: {
    plain: {
      pl: 'Zmienić dzień spotkania: nie w piątek, tylko w sobotę.',
      ru: 'Буквально «переложить»: снимаешь встречу с пятницы и кладёшь на субботу. План жив, просто переехал в календаре.',
      en: 'Picture lifting a meeting off Friday and putting it down on Saturday. The plan’s still alive, it has just moved to another page of the diary.',
    },
    uses: [
      {
        pl: '*Przełożę* to na jutro.',
        ru: 'Перенесу это на завтра.',
        en: 'I’ll move it to tomorrow.',
      },
      {
        pl: '*Przełóż* fryzjera, jedziemy nad morze!',
        ru: 'Перенеси парикмахера, мы едем на море!',
        en: 'Move your haircut, we’re off to the seaside!',
      },
      {
        pl: 'Szefowa *przełożyła* urlop z maja na lipiec.',
        ru: 'Начальница перенесла отпуск с мая на июль.',
        en: 'The boss has moved her holiday from May to July.',
      },
      {
        pl: '*Przełóżmy* to na kiedy indziej.',
        ru: 'Давай перенесём это на другой раз.',
        en: 'Let’s do it some other time.',
      },
      {
        pl: 'Ślub *przekładali* trzy razy. Teraz przełożyli rozwód.',
        ru: 'Свадьбу переносили три раза. Теперь перенесли развод.',
        en: 'They put off the wedding three times. Now they’ve put off the divorce.',
      },
      {
        pl: '*Przełożysz* pierogi na talerz?',
        ru: 'Переложишь вареники на тарелку?',
        en: 'Could you move the pierogi onto a plate?',
      },
    ],
    examples: [
      {
        pl: 'Z powodu burzy *przełożyli* nam lot na jutro rano.',
        ru: 'Из-за грозы наш рейс перенесли на завтрашнее утро.',
        en: 'Because of the storm, they’ve moved our flight to tomorrow morning.',
      },
      {
        pl: 'Teodor *przełożył* parapetówkę. Półka wisi o dwa milimetry za nisko.',
        ru: 'Теодор перенёс новоселье. Полка висит на два миллиметра ниже, чем нужно.',
        en: 'Teodor has put off his housewarming. One shelf is two millimetres too low.',
      },
      {
        pl: 'Jeśli nie zbierze się dziesięć osób, kurs trzeba będzie *przełożyć* na jesień.',
        ru: 'Если не наберётся десять человек, курс придётся перенести на осень.',
        en: 'If we don’t get ten people, the course will have to be moved to the autumn.',
      },
    ],
    together: [
      { pl: '*przełożyć* na później', ru: 'отложить на потом', en: 'to put off till later' },
      {
        pl: '*przełożyć* termin egzaminu',
        ru: 'перенести дату экзамена',
        en: 'to change the date of an exam',
      },
      {
        pl: '*przekładać* z tygodnia na tydzień',
        ru: 'откладывать с недели на неделю',
        en: 'to put off week after week',
      },
    ],
    careful: {
      ru: 'Spotkanie jest przełożone – встречу перенесли. А mój przełożony – это не перенесённый человек, а мой начальник.',
      en: 'Spotkanie jest przełożone: the meeting’s been moved. But mój przełożony isn’t someone who’s been rescheduled, it’s my boss.',
    },
  },
  odwołać: {
    plain: {
      pl: 'Powiedzieć, że koncertu albo lekcji jednak nie będzie.',
      ru: 'Внутри спрятано wołać – «звать»: всех позвали, а потом отозвали. Концерта, рейса или урока не будет совсем, ни завтра, ни потом.',
      en: 'Word for word, “to call off”: od is off, wołać is to call. The concert, the flight or the wedding was in the diary, and now it won’t happen at all.',
    },
    uses: [
      {
        pl: '*Odwołuję* kolację, wszystko się spaliło.',
        ru: 'Отменяю ужин: всё сгорело.',
        en: 'I’m calling off dinner, everything’s burnt.',
      },
      {
        pl: 'Panna młoda *odwołała* ślub SMS-em!',
        ru: 'Невеста отменила свадьбу эсэмэской!',
        en: 'The bride called off the wedding by text!',
      },
      {
        pl: '*Odwołasz* to czy ja mam dzwonić?',
        ru: 'Отменишь или мне позвонить?',
        en: 'Will you cancel it or shall I ring?',
      },
      {
        pl: '*Odwołaj* taksówkę, idziemy pieszo.',
        ru: 'Отмени такси, пойдём пешком.',
        en: 'Cancel the taxi, we’re walking.',
      },
      {
        pl: 'Nie *odwołuj* zebrania, szef już odwołał.',
        ru: 'Не отменяй собрание, начальник уже отменил.',
        en: 'Don’t cancel the meeting, the boss already has.',
      },
    ],
    examples: [
      {
        pl: 'Dzwonili ze szkoły. *Odwołali* dwie pierwsze lekcje, możemy pospać!',
        ru: 'Звонили из школы. Первые два урока отменили, можно поспать!',
        en: 'The school rang. They’ve cancelled the first two lessons, so we can have a lie-in!',
      },
      {
        pl: 'Pan Rudek *odwołał* urodziny. Mówi, że przecież miał już w zeszłym roku.',
        ru: 'Рудек отменил свой день рождения. Говорит, в прошлом году уже был.',
        en: 'Rudek has cancelled his birthday. He had one last year, he says.',
      },
      {
        pl: 'Burmistrz odwołał fajerwerki, a miesiąc później mieszkańcy *odwołali* burmistrza.',
        ru: 'Мэр отменил фейерверк, а через месяц жители отозвали мэра.',
        en: 'The mayor called off the fireworks, and a month later the town voted him out.',
      },
    ],
    together: [
      {
        pl: '*odwołać* w ostatniej chwili',
        ru: 'отменить в последний момент',
        en: 'to cancel at the last minute',
      },
      {
        pl: '*odwołać* wizytę u lekarza',
        ru: 'отменить запись к врачу',
        en: 'to cancel a doctor’s appointment',
      },
      { pl: '*odwołać* rezerwację', ru: 'отменить бронь', en: 'to cancel a booking' },
      { pl: '*odwołać* alarm', ru: 'дать отбой', en: 'to give the all-clear' },
    ],
    careful: {
      ru: 'Заказ в интернете или подписку обычно отменяют словом anulować: anulować zamówienie. Odwołać – о том, куда кто-то собирался прийти или поехать.',
      en: 'For online orders and subscriptions the usual word is anulować: anulować zamówienie. Odwołać is for things people were going to turn up for.',
    },
  },
  przesunąć: {
    plain: {
      pl: 'Zmienić miejsce albo godzinę, zwykle tylko trochę.',
      ru: 'Сдвинуть можно и шкаф, и ужин: чуть левее, чуть позже. Przełożyć – это «на когда?», а przesunąć чаще «на сколько?».',
      en: 'You can do it to a wardrobe and to a dinner: a bit to the left, a bit later. Przełożyć asks “to which day?”, przesunąć more often “by how much?”.',
    },
    uses: [
      {
        pl: 'Premierę *przesunęli* o tydzień.',
        ru: 'Премьеру сдвинули на неделю.',
        en: 'They’ve moved the premiere by a week.',
      },
      {
        pl: '*Przesunę* próbę na ósmą.',
        ru: 'Я сдвину репетицию на восемь.',
        en: 'I’ll move the rehearsal to eight.',
      },
      {
        pl: 'Możesz się trochę *przesunąć*?',
        ru: 'Можешь немного подвинуться?',
        en: 'Could you move over a bit?',
      },
      {
        pl: '*Przesuń* stół pod okno.',
        ru: 'Передвинь стол к окну.',
        en: 'Move the table over to the window.',
      },
      {
        pl: 'Ciągle *przesuwają* otwarcie metra.',
        ru: 'Открытие метро всё время сдвигают.',
        en: 'They keep pushing back the opening of the metro.',
      },
      {
        pl: 'Godzinę *przesuwali* lodówkę. Przesunęli o centymetr.',
        ru: 'Целый час двигали холодильник. Сдвинули на сантиметр.',
        en: 'They pushed the fridge for an hour. It moved one centimetre.',
      },
    ],
    examples: [
      {
        pl: 'Mój pociąg stoi w szczerym polu. *Przesuniemy* kolację na dziewiątą?',
        ru: 'Мой поезд стоит в чистом поле. Сдвинем ужин на девять?',
        en: 'My train’s stuck in the middle of nowhere. Shall we move dinner to nine?',
      },
      {
        pl: 'Dzejson *przesunął* szafę. Razem z panem Rudkiem, który na niej spał.',
        ru: 'Джейсон передвинул шкаф. Вместе с Рудеком, который на нём спал.',
        en: 'Dzejson moved the wardrobe. Along with Rudek, who was asleep on top of it.',
      },
      {
        pl: 'Klient zgodził się *przesunąć* termin o miesiąc. Zapłatę też przesunął.',
        ru: 'Клиент согласился сдвинуть срок на месяц. Оплату он тоже сдвинул.',
        en: 'The client agreed to push the deadline back a month. He pushed the payment back too.',
      },
    ],
    together: [
      {
        pl: '*przesunąć* termin płatności',
        ru: 'отсрочить платёж',
        en: 'to extend a payment deadline',
      },
      { pl: '*przesunąć* palcem w lewo', ru: 'провести пальцем влево', en: 'to swipe left' },
      { pl: '*przesuwać* granice', ru: 'раздвигать границы', en: 'to push the boundaries' },
    ],
    careful: {
      ru: '«На час» бывает двух видов: przesunąć o godzinę – на час раньше или позже, przesunąć na pierwszą – на час дня.',
      en: 'One small word decides: przesunąć o trzy godziny is to move it by three hours, przesunąć na trzecią is to move it to three o’clock.',
    },
  },
  'coś mi wypadło': {
    plain: {
      pl: 'Tak mówisz, kiedy nagle nie możesz przyjść.',
      ru: 'Спасительная фраза, когда планы рухнули: появилось срочное дело. Какое именно, говорить не нужно, а допытываться не принято.',
      en: 'The politest way out of a plan: something has turned up and you can’t make it. You needn’t say what, and it isn’t done to ask.',
    },
    uses: [
      {
        pl: '*Coś mi wypadło* w pracy.',
        ru: 'У меня появилось срочное дело на работе.',
        en: 'Something’s come up at work.',
      },
      {
        pl: '*Coś ci wypadło*? Nie szkodzi.',
        ru: 'Появились дела? Ничего страшного.',
        en: 'Something’s come up? Never mind.',
      },
      {
        pl: 'Szefowej *coś wypadło*. Idziemy do domu!',
        ru: 'У начальницы срочное дело. Идём домой!',
        en: 'Something’s come up for the boss. We’re going home!',
      },
      {
        pl: '*Wypadło mi coś* pilnego, przepraszam.',
        ru: 'У меня срочное дело, извини.',
        en: 'Something urgent’s come up, sorry.',
      },
      {
        pl: 'A jak *coś ci wypadnie*?',
        ru: 'А если у тебя появятся дела?',
        en: 'And what if something comes up?',
      },
      {
        pl: 'Proszę pana, *coś panu wypadło* z kieszeni!',
        ru: 'Мужчина, у вас что-то выпало из кармана!',
        en: 'Excuse me, something’s fallen out of your pocket!',
      },
    ],
    examples: [
      {
        pl: 'Zaczynajcie beze mnie. *Coś mi wypadło*, będę za godzinę.',
        ru: 'Начинайте без меня. У меня срочное дело, буду через час.',
        en: 'Start without me. Something’s come up, I’ll be there in an hour.',
      },
      {
        pl: 'Panu Rudkowi zawsze *coś wypada*, kiedy trzeba nosić meble.',
        ru: 'У Рудека всегда находятся срочные дела, когда надо таскать мебель.',
        en: 'Something always comes up for Rudek when there’s furniture to be moved.',
      },
      {
        pl: 'Gdyby *coś pani wypadło*, proszę zadzwonić najpóźniej dzień wcześniej.',
        ru: 'Если у вас вдруг появятся дела, позвоните, пожалуйста, не позднее чем за день.',
        en: 'Should anything come up, please ring at least a day in advance.',
      },
    ],
    together: [
      {
        pl: '*coś mi wypadło* w ostatniej chwili',
        ru: 'в последний момент у меня появились дела',
        en: 'something came up at the last minute',
      },
      {
        pl: 'jeśli *nic mi nie wypadnie*',
        ru: 'если ничего не помешает',
        en: 'unless something comes up',
      },
    ],
    careful: {
      ru: 'Не coś mi się stało: это звучит как беда, и все испугаются. Если просто появились дела, говори coś mi wypadło.',
      en: 'Don’t say coś mi się stało: it sounds like an accident, and people will worry. If you’re simply busy after all, it’s coś mi wypadło.',
    },
  },
  aktualny: {
    plain: {
      pl: 'Tak było wczoraj i tak jest dziś. Nic się nie zmieniło.',
      ru: 'Тот самый вопрос под объявлением: «Ещё актуально?» По-польски так спрашивают и о встречах, и о ценах, и о расписании: всё ещё в силе?',
      en: 'Is it still on? Is it still for sale? Is that still your number? Polish asks all three the same way: to aktualne?',
    },
    uses: [
      {
        pl: 'Moja propozycja jest nadal *aktualna*.',
        ru: 'Моё предложение всё ещё в силе.',
        en: 'My offer still stands.',
      },
      {
        pl: '– To *aktualny* rozkład? – Aktualnego nie ma.',
        ru: '– Это действующее расписание? – Действующего нет.',
        en: '“Is this the current timetable?” “There isn’t a current one.”',
      },
      {
        pl: 'To zdjęcie jest na pewno *aktualne*?',
        ru: 'Это точно свежая фотография?',
        en: 'Are you sure this photo’s recent?',
      },
      {
        pl: 'Te ceny są *aktualne* do niedzieli.',
        ru: 'Эти цены действуют до воскресенья.',
        en: 'These prices are valid until Sunday.',
      },
      {
        pl: 'Dziś grają *aktualni* mistrzowie Polski.',
        ru: 'Сегодня играют действующие чемпионы Польши.',
        en: 'The reigning Polish champions are playing today.',
      },
      {
        pl: 'To Marek, mój *aktualny* mąż.',
        ru: 'Это Марек, мой нынешний муж.',
        en: 'This is Marek, my current husband.',
      },
    ],
    examples: [
      {
        pl: 'Dzwonię w sprawie kawalerki. Czy ogłoszenie jest jeszcze *aktualne*?',
        ru: 'Звоню насчёт однокомнатной квартиры. Объявление ещё актуально?',
        en: 'I’m ringing about the studio flat. Is it still available?',
      },
      {
        pl: '„Dieta jest dalej *aktualna*” – mówi Dzejson przy trzecim kawałku tortu.',
        ru: '«Диета всё ещё в силе», – говорит Джейсон над третьим куском торта.',
        en: '“The diet’s still on,” says Dzejson over his third slice of cake.',
      },
      {
        pl: 'Ta książka ma sto lat, a jej rady są zadziwiająco *aktualne*.',
        ru: 'Этой книге сто лет, а советы в ней на удивление актуальны.',
        en: 'This book’s a hundred years old, and its advice still holds up surprisingly well.',
      },
    ],
    together: [
      {
        pl: '*aktualny* numer telefonu',
        ru: 'действующий номер телефона',
        en: 'your current phone number',
      },
      { pl: '*aktualny* stan konta', ru: 'текущий баланс', en: 'the current balance' },
      { pl: '*aktualne* informacje', ru: 'свежая информация', en: 'the latest information' },
    ],
    careful: {
      ru: '«Актуально» – это aktualne, с -e на конце. А aktualnie значит «сейчас»: aktualnie mieszkam w Gdańsku – «сейчас я живу в Гданьске».',
      en: 'It isn’t “actual”, and aktualnie isn’t “actually”: aktualnie nie pracuję is “I’m not working at the moment”. The actual reason is prawdziwy powód.',
    },
  },
  'inny termin': {
    plain: {
      pl: 'Nowa data albo godzina, bo pierwsza nie pasuje.',
      ru: 'Об этом просят в регистратуре, когда вторник в 8:15 – это немыслимо. Termin здесь сразу и день, и час.',
      en: 'What you ask the receptionist for when Tuesday at 8.15 is out of the question. Termin covers the day and the time in one go.',
    },
    uses: [
      {
        pl: 'Czy mogę prosić o *inny termin*?',
        ru: 'Можно другое время?',
        en: 'Could I have a different time, please?',
      },
      {
        pl: 'Niestety nie mam *innego terminu*.',
        ru: 'К сожалению, другого времени у меня нет.',
        en: 'I’m afraid I haven’t got another slot.',
      },
      {
        pl: 'Zastanówmy się nad *innym terminem*.',
        ru: 'Давай подумаем о другой дате.',
        en: 'Let’s think about another date.',
      },
      {
        pl: 'Zapraszamy w *innym terminie*.',
        ru: 'Приходите в другой день.',
        en: 'Please come back another day.',
      },
      {
        pl: 'Są jakieś *inne terminy*?',
        ru: 'Есть какие-нибудь другие даты?',
        en: 'Are there any other dates?',
      },
      {
        pl: 'Mamy jeszcze pięć *innych terminów*.',
        ru: 'У нас есть ещё пять других дат.',
        en: 'We’ve still got five other dates.',
      },
    ],
    examples: [
      {
        pl: 'Sala jest już zajęta, więc szukamy *innego terminu* na wesele.',
        ru: 'Зал уже занят, поэтому мы ищем другую дату для свадьбы.',
        en: 'The venue’s already taken, so we’re looking for another date for the wedding.',
      },
      {
        pl: 'Szarlotka zaproponowała dwanaście *innych terminów*. Wszystkie dzisiaj.',
        ru: 'Шарлотка предложила двенадцать других вариантов. Все сегодня.',
        en: 'Szarlotka suggested twelve other times. All of them today.',
      },
      {
        pl: 'Jeśli żadna z tych godzin panu nie odpowiada, proszę wybrać *inny termin* na naszej stronie.',
        ru: 'Если ни один из этих вариантов вам не подходит, выберите другое время на нашем сайте.',
        en: 'If none of these times suits you, please choose another on our website.',
      },
    ],
    together: [
      {
        pl: 'zaproponować *inny termin*',
        ru: 'предложить другое время',
        en: 'to suggest another time',
      },
      {
        pl: 'umówić się na *inny termin*',
        ru: 'договориться на другой день',
        en: 'to arrange another date',
      },
      {
        pl: 'przełożyć na *inny termin*',
        ru: 'перенести на другой день',
        en: 'to move to another date',
      },
    ],
    careful: {
      ru: 'Не inny czas: это другая эпоха или часовой пояс. И не drugi termin: так студенты называют пересдачу. Другой день – inny termin, другой час – inna godzina.',
      en: 'Not inny czas: that sounds like another era or another time zone. For a new date ask for inny termin, for a new time inna godzina.',
    },
  },
  plakat: {
    plain: {
      pl: 'Duża kartka na ścianie. Zaprasza na koncert albo po prostu ładnie wygląda.',
      ru: 'И афиша на улице, и постер над кроватью по-польски – одно слово. В Польше это целое искусство: в Варшаве даже есть музей плаката, самый старый в мире.',
      en: 'At a bus stop, before an election, over a teenager’s bed. Poland takes them seriously: Warsaw has the oldest poster museum in the world.',
    },
    uses: [
      {
        pl: 'Ładny *plakat*! Skąd go masz?',
        ru: 'Красивый плакат! Откуда он у тебя?',
        en: 'Nice poster! Where did you get it?',
      },
      {
        pl: 'Nie ma już *plakatu*, ktoś go zerwał.',
        ru: 'Афиши уже нет, кто-то её сорвал.',
        en: 'The poster’s gone, somebody’s torn it down.',
      },
      {
        pl: 'Godzina jest na *plakacie*.',
        ru: 'Время указано на афише.',
        en: 'The time’s on the poster.',
      },
      {
        pl: 'Zrób mi zdjęcie z *plakatem*!',
        ru: 'Сфотографируй меня с афишей!',
        en: 'Take a photo of me with the poster!',
      },
      {
        pl: 'Powieśmy tu dwa *plakaty*.',
        ru: 'Давай повесим здесь два плаката.',
        en: 'Let’s put up two posters here.',
      },
      {
        pl: 'Sto *plakatów* i na każdym błąd!',
        ru: 'Сто афиш, и на каждой ошибка!',
        en: 'A hundred posters, and a mistake on every one!',
      },
    ],
    examples: [
      {
        pl: 'Na przystanku wisi *plakat*: w sobotę otwierają nowy basen.',
        ru: 'На остановке висит афиша: в субботу открывают новый бассейн.',
        en: 'There’s a poster at the bus stop: a new swimming pool opens on Saturday.',
      },
      {
        pl: 'Bociana zdjęła lustro i powiesiła swój *plakat*. Twierdzi, że lustro kłamie.',
        ru: 'Бочана сняла зеркало и повесила свою афишу. Говорит, зеркало врёт.',
        en: 'Bociana has taken down the mirror and put up her own poster. She says the mirror lies.',
      },
      {
        pl: 'Stare polskie *plakaty* filmowe są dziś warte więcej niż niejeden obraz.',
        ru: 'Старые польские киноплакаты сегодня стоят дороже многих картин.',
        en: 'Old Polish film posters are worth more today than many a painting.',
      },
    ],
    together: [
      { pl: '*plakat* wyborczy', ru: 'предвыборный плакат', en: 'an election poster' },
      { pl: 'rozwieszać *plakaty*', ru: 'расклеивать афиши', en: 'to put up posters' },
    ],
    careful: {
      ru: 'Афиша в смысле «что идёт в кино» – это repertuar: sprawdź repertuar. Plakat – только сам лист бумаги на стене.',
      en: 'The banner people carry at a protest isn’t a plakat but a transparent: ludzie nieśli transparenty. And see-through is przezroczysty.',
    },
  },
  mecz: {
    plain: {
      pl: 'Dwie drużyny grają, a wszyscy inni krzyczą.',
      ru: 'Когда играет сборная, dziś jest mecz – уважительная причина никуда не идти. Слово годится и для футбола, и для волейбола, и для тенниса.',
      en: 'When Poland is playing, dziś jest mecz is a perfectly good reason to stay in. The word works for football, volleyball and tennis alike.',
    },
    uses: [
      { pl: 'O której jest *mecz*?', ru: 'Во сколько матч?', en: 'What time’s the match?' },
      {
        pl: 'Weekend bez *meczu*? Niemożliwe!',
        ru: 'Выходные без матча? Не может быть!',
        en: 'A weekend without a match? Impossible!',
      },
      {
        pl: 'Zjedzmy coś przed *meczem*.',
        ru: 'Давай поедим перед матчем.',
        en: 'Let’s eat something before the match.',
      },
      {
        pl: 'Poznali się na *meczu*.',
        ru: 'Они познакомились на матче.',
        en: 'They met at a match.',
      },
      {
        pl: 'Wygrali dwa *mecze* z rzędu.',
        ru: 'Они выиграли два матча подряд.',
        en: 'They’ve won two matches in a row.',
      },
      {
        pl: 'Pięć *meczów* i ani jednego gola!',
        ru: 'Пять матчей и ни одного гола!',
        en: 'Five matches and not a single goal!',
      },
    ],
    examples: [
      {
        pl: 'Idziemy w sobotę na *mecz*. Kupić ci bilet?',
        ru: 'В субботу мы идём на матч. Купить тебе билет?',
        en: 'We’re going to the match on Saturday. Shall I get you a ticket?',
      },
      {
        pl: 'Na *meczu* profesor Żubrowski kibicował sędziemu, bo nikt inny tego nie robił.',
        ru: 'На матче профессор Жубровский болел за судью: больше никто за него не болел.',
        en: 'At the match Professor Żubrowski cheered for the referee, because nobody else did.',
      },
      {
        pl: 'Zanim znaleźliśmy miejsce do parkowania, było już po *meczu*.',
        ru: 'Пока мы искали, где припарковаться, матч уже закончился.',
        en: 'By the time we’d found a parking space, the match was over.',
      },
    ],
    together: [
      { pl: '*mecz* siatkówki', ru: 'матч по волейболу', en: 'a volleyball match' },
      { pl: '*mecz* towarzyski', ru: 'товарищеский матч', en: 'a friendly' },
      { pl: '*mecz* o wszystko', ru: 'матч, в котором решается всё', en: 'a must-win match' },
      {
        pl: '*mecz* o honor',
        ru: 'матч за честь, когда шансов уже нет',
        en: 'a match for pride, with nothing left to win',
      },
    ],
    careful: {
      ru: '«Болеть за своих» – kibicować, и без всякого «за»: kibicuję Polsce. Choruję говорят врачу, а не на стадионе.',
      en: 'The game on TV is mecz, never gra: oglądamy dziś mecz? Gra is one you play yourself, on a board or on your phone.',
    },
  },
  wyrzucić: {
    plain: {
      pl: 'Włożyć coś do kosza, bo już nie jest potrzebne.',
      ru: 'Главная фраза любой кухни – wyrzuć śmieci, «вынеси мусор». Этим же словом выгоняют людей: из бара, с работы.',
      en: 'What you do with sour milk, old tickets and, if you’re Rudek, other people’s posters. People get thrown out too: of a bar or a job.',
    },
    uses: [
      {
        pl: '*Wyrzuć* to, śmierdzi!',
        ru: 'Выброси это, воняет!',
        en: 'Throw that out, it stinks!',
      },
      {
        pl: 'Rybę wyrzuć, ale sernika nie *wyrzucaj*!',
        ru: 'Рыбу выброси, а чизкейк не выбрасывай!',
        en: 'Throw out the fish, but not the cheesecake!',
      },
      {
        pl: 'Kto *wyrzucił* moje notatki?!',
        ru: 'Кто выбросил мои записи?!',
        en: 'Who threw my notes away?!',
      },
      {
        pl: 'Babcia nic nie *wyrzuca*, nawet dziadka.',
        ru: 'Бабушка ничего не выбрасывает, даже дедушку.',
        en: 'Grandma never throws anything out, not even Grandpa.',
      },
      {
        pl: 'Szkoda *wyrzucić*, jeszcze się przyda.',
        ru: 'Жалко выбрасывать, ещё пригодится.',
        en: 'It’s a shame to throw it out, it might come in handy.',
      },
      {
        pl: 'Jutro to *wyrzucę*, obiecuję.',
        ru: 'Завтра выброшу, обещаю.',
        en: 'I’ll throw it out tomorrow, I promise.',
      },
    ],
    examples: [
      {
        pl: 'Ten jogurt jest jeszcze z wakacji. Mogę go *wyrzucić*?',
        ru: 'Этот йогурт стоит тут ещё с лета. Можно его выбросить?',
        en: 'This yoghurt’s been here since the summer. Can I throw it out?',
      },
      {
        pl: 'Teodor *wyrzucił* trzydzieści projektów, a potem szukał w koszu pierwszego.',
        ru: 'Теодор выбросил тридцать проектов, а потом искал в корзине самый первый.',
        en: 'Teodor threw away thirty designs, then went through the bin looking for the first one.',
      },
      {
        pl: 'O północy *wyrzucili* nas z restauracji, więc skończyliśmy rozmowę na ławce.',
        ru: 'В полночь нас выставили из ресторана, и мы договорили на скамейке.',
        en: 'They threw us out of the restaurant at midnight, so we finished our conversation on a bench.',
      },
    ],
    together: [
      { pl: '*wyrzucić* do kosza', ru: 'выбросить в мусор', en: 'to throw in the bin' },
      { pl: '*wyrzucić* z głowy', ru: 'выбросить из головы', en: 'to put out of your mind' },
      {
        pl: '*wyrzucać* pieniądze w błoto',
        ru: 'выбрасывать деньги на ветер',
        en: 'to throw money down the drain',
      },
    ],
    careful: {
      ru: 'Приставка решает, кто кого бросил: rzuciła pracę – она ушла сама, wyrzucili ją z pracy – её уволили.',
      en: 'The prefix decides who left whom: rzuciła pracę, she quit her job; wyrzucili ją z pracy, they sacked her.',
    },
  },
  zasłaniać: {
    plain: {
      pl: 'Stać przed czymś, co inni chcą zobaczyć.',
      ru: 'Почти «заслонять»: так поступают высокий зритель в зале, палец на объективе и Александр Македонский перед Диогеном. Отсюда и zasłony – шторы.',
      en: 'What the tallest person at every concert does to you, your thumb to your photos and Alexander the Great to Diogenes. Curtains, by the way, are zasłony.',
    },
    uses: [
      {
        pl: '*Zasłaniasz* mi ekran!',
        ru: 'Ты загораживаешь мне экран!',
        en: 'You’re blocking the screen!',
      },
      {
        pl: 'Nie *zasłaniam* pani widoku?',
        ru: 'Я вам не загораживаю?',
        en: 'I’m not blocking your view, am I?',
      },
      {
        pl: 'Nie *zasłaniaj* mi słońca!',
        ru: 'Не заслоняй мне солнце!',
        en: 'Stop blocking my sun!',
      },
      {
        pl: 'Włosy *zasłaniają* ci oczy. Do Dzejsona!',
        ru: 'У тебя волосы закрывают глаза. Марш к Джейсону!',
        en: 'Your hair’s covering your eyes. Off to Dzejson with you!',
      },
      {
        pl: '*Zasłoń* okno, chcę spać.',
        ru: 'Задёрни шторы, я хочу спать.',
        en: 'Draw the curtains, I want to sleep.',
      },
      {
        pl: 'Najpierw *zasłonili* nam morze, teraz zasłaniają niebo.',
        ru: 'Сначала нам загородили море, теперь загораживают небо.',
        en: 'First they blocked our view of the sea, now they’re blocking the sky.',
      },
    ],
    examples: [
      {
        pl: 'Przepraszam, *zasłania* mi pan rozkład. Mogę spojrzeć?',
        ru: 'Извините, вы загораживаете мне расписание. Можно взглянуть?',
        en: 'Excuse me, you’re standing in front of the timetable. Could I have a look?',
      },
      {
        pl: 'W kinie Bociana *zasłania* kapeluszem pół ekranu. Uważa, że kapelusz jest ciekawszy.',
        ru: 'В кино Бочана закрывает шляпой пол-экрана. Она считает, что шляпа интереснее.',
        en: 'At the cinema Bociana blocks half the screen with her hat. She feels the hat is more interesting.',
      },
      {
        pl: 'Reklama *zasłoniła* cały artykuł i nie mogę znaleźć krzyżyka.',
        ru: 'Реклама закрыла всю статью, и я не могу найти крестик.',
        en: 'An advert has covered the whole article and I can’t find the little cross to close it.',
      },
    ],
    together: [
      {
        pl: '*zasłaniać* komuś widok',
        ru: 'загораживать кому-то вид',
        en: 'to block someone’s view',
      },
      {
        pl: '*zasłaniać* usta ręką',
        ru: 'прикрывать рот рукой',
        en: 'to cover your mouth with your hand',
      },
      {
        pl: '*zasłaniać* się brakiem czasu',
        ru: 'прикрываться нехваткой времени',
        en: 'to use lack of time as an excuse',
      },
    ],
    careful: {
      ru: 'По-русски «закрывают» и окно, и вид, а по-польски это два глагола: zamknij okno – чтобы не дуло, zasłoń okno – чтобы не светило.',
      en: 'Zasłaniasz mi: I can’t see. Zasłaniasz mnie: nobody can see me, say in a group photo. One short word, two different complaints.',
    },
  },
  wizyta: {
    plain: {
      pl: 'Idziesz do kogoś na krótko: do lekarza, do fryzjera albo do cioci.',
      ru: 'И «приём», и «запись», и «визит»: к врачу, к парикмахеру, к тёте на пирог. А деловая встреча – это spotkanie.',
      en: 'You book one at the doctor’s or the hairdresser’s, and your aunt pays you one. As soon as there’s an agenda, though, it’s a spotkanie.',
    },
    uses: [
      {
        pl: 'Chciałabym się umówić na *wizytę*.',
        ru: 'Я хотела бы записаться на приём.',
        en: 'I’d like to make an appointment.',
      },
      {
        pl: 'Bez *wizyty* nie ma recepty.',
        ru: 'Без приёма нет рецепта.',
        en: 'No appointment, no prescription.',
      },
      {
        pl: 'Przed *wizytą* nic nie jedz.',
        ru: 'Перед приёмом ничего не ешь.',
        en: 'Don’t eat anything before the appointment.',
      },
      {
        pl: 'Pamiętasz o jutrzejszej *wizycie*?',
        ru: 'Помнишь про завтрашний приём?',
        en: 'You haven’t forgotten tomorrow’s appointment, have you?',
      },
      {
        pl: 'Dwie *wizyty* wnuków i nie mam szklanek.',
        ru: 'Два визита внуков – и ни одного целого стакана.',
        en: 'Two visits from the grandkids, and I’ve no glasses left.',
      },
      {
        pl: 'Ile *wizyt* jeszcze mnie czeka?',
        ru: 'Сколько приёмов у меня ещё впереди?',
        en: 'How many more appointments have I got?',
      },
    ],
    examples: [
      {
        pl: '*Wizyta* u okulisty trwała pięć minut, a czekanie dwie godziny.',
        ru: 'Приём у окулиста занял пять минут, а ожидание – два часа.',
        en: 'The appointment at the eye clinic took five minutes, the wait two hours.',
      },
      {
        pl: 'Na *wizytę* u laryngologa Bociana założyła suknię wieczorową. Przecież miała zaśpiewać „aaa”.',
        ru: 'На приём к лору Бочана надела вечернее платье. Ей же предстояло спеть «а-а-а».',
        en: 'Bociana wore an evening gown to the throat specialist’s. After all, she was going to sing “aaah”.',
      },
      {
        pl: 'Ciocia zapowiedziała krótką *wizytę*, ale walizkę ma jak na pół roku.',
        ru: 'Тётя обещала короткий визит, но чемодан у неё как на полгода.',
        en: 'My aunt announced a short visit, but her suitcase looks packed for six months.',
      },
    ],
    together: [
      { pl: '*wizyta* kontrolna', ru: 'контрольный осмотр', en: 'a check-up' },
      { pl: '*wizyta* domowa', ru: 'вызов врача на дом', en: 'a home visit' },
      { pl: 'złożyć komuś *wizytę*', ru: 'нанести кому-то визит', en: 'to pay someone a visit' },
      { pl: 'dziękujemy za *wizytę*', ru: 'спасибо, что зашли', en: 'thank you for visiting us' },
    ],
    careful: {
      ru: 'Идут do lekarza, но сама wizyta – уже u lekarza, u fryzjera, u cioci. «Визит к» – это по-русски.',
      en: '“With the doctor” is u lekarza: mam wizytę u lekarza. Z lekarzem is how you’d go to the cinema.',
    },
  },
  oferta: {
    plain: {
      pl: 'Firma mówi, co ma dla ciebie i ile to kosztuje.',
      ru: 'По-русски оферта живёт в договорах мелким шрифтом, а по-польски – на каждом шагу: вакансия, смета на ремонт, горящий тур.',
      en: 'An offer with a price on it: a job, a flat, a quote from the builders. In a shop it’s simply everything they sell.',
    },
    uses: [
      {
        pl: 'Dostał *ofertę* pracy w Gdańsku.',
        ru: 'Ему предложили работу в Гданьске.',
        en: 'He’s been offered a job in Gdańsk.',
      },
      {
        pl: 'Lepszej *oferty* nie będzie.',
        ru: 'Лучше предложения не будет.',
        en: 'You won’t get a better offer.',
      },
      {
        pl: 'Nie mamy tego w *ofercie*.',
        ru: 'Мы такого не продаём.',
        en: 'We don’t stock that.',
      },
      {
        pl: 'Zastanowimy się nad państwa *ofertą*.',
        ru: 'Мы подумаем над вашим предложением.',
        en: 'We’ll think about your offer.',
      },
      {
        pl: 'Dwie *oferty*, jedna gorsza od drugiej.',
        ru: 'Два предложения, одно хуже другого.',
        en: 'Two offers, each worse than the other.',
      },
      {
        pl: 'Codziennie dostaję pięć *ofert* kredytu!',
        ru: 'Мне каждый день предлагают пять кредитов!',
        en: 'I get five loan offers a day!',
      },
    ],
    examples: [
      {
        pl: 'Szukamy mieszkania, ale wszystkie *oferty* są za drogie.',
        ru: 'Мы ищем квартиру, но все варианты слишком дорогие.',
        en: 'We’re looking for a flat, but everything on offer is too expensive.',
      },
      {
        pl: 'Dzejson ma nową *ofertę*: drugie strzyżenie gratis, jeśli pierwsze się nie uda.',
        ru: 'У Джейсона новая акция: вторая стрижка бесплатно, если первая не удастся.',
        en: 'Dzejson has a new offer: a second haircut free if the first one goes wrong.',
      },
      {
        pl: 'Poprosiliśmy trzy firmy o *ofertę* na remont łazienki i żadna nie odpisała.',
        ru: 'Мы попросили три фирмы рассчитать ремонт ванной, и ни одна не ответила.',
        en: 'We asked three firms for a quote for the bathroom, and not one wrote back.',
      },
    ],
    together: [
      {
        pl: 'skorzystać z *oferty*',
        ru: 'воспользоваться предложением',
        en: 'to take up an offer',
      },
      { pl: 'szeroka *oferta*', ru: 'широкий выбор', en: 'a wide range' },
      { pl: '*oferta* last minute', ru: 'горящий тур', en: 'a last-minute deal' },
    ],
    careful: {
      ru: 'Позвать в кино – это propozycja: mam propozycję, chodźmy do kina. Oferta – всегда о товаре, услуге или работе.',
      en: 'A friend with an idea for tonight has a propozycja, not an oferta: mam propozycję, chodźmy do kina.',
    },
  },
  'zapisać się': {
    plain: {
      pl: 'Powiedzieć „ja też!” i podać swoje nazwisko.',
      ru: 'Самая лёгкая часть спорта: место в группе уже есть, а вставать в семь ещё не надо. А ещё записываются на курсы, в клуб и к врачу.',
      en: 'The easiest part of getting fit: your name’s on the list and you don’t have to get up yet. You do it for courses, clubs and doctors too.',
    },
    uses: [
      {
        pl: 'Jutro *zapiszę się* na prawo jazdy.',
        ru: 'Завтра запишусь в автошколу.',
        en: 'Tomorrow I’ll sign up for driving lessons.',
      },
      {
        pl: 'Muszę *się zapisać* do okulisty.',
        ru: 'Мне надо записаться к окулисту.',
        en: 'I need an appointment with the eye specialist.',
      },
      {
        pl: 'Dzieci *zapisały się* do chóru.',
        ru: 'Дети записались в хор.',
        en: 'The kids have joined the choir.',
      },
      {
        pl: '*Zapisz się*, są jeszcze miejsca!',
        ru: 'Записывайся, ещё есть места!',
        en: 'Sign up, there are still places left!',
      },
      {
        pl: 'W styczniu zawsze *zapisuję się* na siłownię.',
        ru: 'В январе я всегда записываюсь в спортзал.',
        en: 'Every January I join a gym.',
      },
      {
        pl: 'Raz *się zapisała*, teraz zapisuje się wszędzie.',
        ru: 'Один раз записалась, теперь записывается везде.',
        en: 'She signed up once. Now she signs up for everything.',
      },
    ],
    examples: [
      {
        pl: 'Na kurs tańca można *się zapisać* przez internet do piątku.',
        ru: 'На курс танцев можно записаться через интернет до пятницы.',
        en: 'You can sign up for the dance course online until Friday.',
      },
      {
        pl: 'Zanim *zapiszesz się* na maraton, spróbuj dogonić tramwaj.',
        ru: 'Прежде чем записываться на марафон, попробуй догнать трамвай.',
        en: 'Before you sign up for a marathon, try running for the tram.',
      },
      {
        pl: 'Babcia *zapisała się* do kardiologa w marcu, a wizytę ma dopiero w listopadzie.',
        ru: 'Бабушка записалась к кардиологу в марте, а приём у неё только в ноябре.',
        en: 'Grandma put her name down for the heart specialist in March, and her appointment isn’t until November.',
      },
    ],
    together: [
      { pl: '*zapisać się* na wizytę', ru: 'записаться на приём', en: 'to book an appointment' },
      { pl: '*zapisać się* do klubu', ru: 'вступить в клуб', en: 'to join a club' },
      { pl: '*zapisać się* w historii', ru: 'войти в историю', en: 'to go down in history' },
    ],
    careful: {
      ru: 'На занятия – na, к человеку или в клуб – do: zapisać się na angielski, do dentysty, do chóru.',
      en: 'Drop się and you’re writing something down: zapisz to. On a screen, the Zapisz button means “Save”, not “Sign up”.',
    },
  },
  nieaktualny: {
    plain: {
      pl: 'Tak było wczoraj, ale dziś jest już inaczej.',
      ru: 'Увидишь под объявлением nieaktualne – значит, квартиру уже сдали. То же с планами, ценами и телефонами, которые больше не действуют.',
      en: 'One word under an ad, nieaktualne, and you know the flat has gone. The same goes for plans, prices and phone numbers that are no longer good.',
    },
    uses: [
      {
        pl: 'Mam *nieaktualny* numer z nieaktualnej strony.',
        ru: 'У меня старый номер со старого сайта.',
        en: 'I’ve got an old number off an old website.',
      },
      {
        pl: 'Nasza umowa jest *nieaktualna*.',
        ru: 'Наш уговор больше не в силе.',
        en: 'Our deal’s off.',
      },
      {
        pl: 'Zapomnij, to już *nieaktualne*.',
        ru: 'Забудь, это уже неактуально.',
        en: 'Forget it, it’s off.',
      },
      {
        pl: 'Te ceny są *nieaktualne*, już wzrosły.',
        ru: 'Это старые цены, они уже выросли.',
        en: 'These prices are out of date, they’ve gone up since.',
      },
      {
        pl: 'Weekend *nieaktualny*, wszyscy mamy grypę.',
        ru: 'Выходные отменяются, у нас у всех грипп.',
        en: 'The weekend’s off, we’ve all got flu.',
      },
    ],
    examples: [
      {
        pl: 'Ten kod rabatowy jest już *nieaktualny*, działał tylko do wczoraj.',
        ru: 'Этот промокод уже не действует, он работал только до вчерашнего дня.',
        en: 'This discount code is no longer valid, it only worked until yesterday.',
      },
      {
        pl: 'Karolina przeczytała w radiu wczorajszą prognozę pogody. Nikt nie zauważył, że jest *nieaktualna*.',
        ru: 'Каролина прочитала по радио вчерашний прогноз погоды. Никто не заметил, что он устарел.',
        en: 'Karolina read out yesterday’s weather forecast on the radio. Nobody noticed it was out of date.',
      },
      {
        pl: 'Godziny otwarcia w internecie okazały się *nieaktualne* i pocałowaliśmy klamkę.',
        ru: 'Часы работы в интернете оказались старыми, и мы поцеловали замок.',
        en: 'The opening hours online turned out to be wrong, and we found the door locked.',
      },
    ],
    together: [
      { pl: '*nieaktualne* dane', ru: 'устаревшие данные', en: 'out-of-date details' },
      { pl: '*nieaktualna* wersja', ru: 'старая версия', en: 'an outdated version' },
    ],
    careful: {
      ru: 'Просроченный паспорт – nieważny, просроченный йогурт – przeterminowany. Nieaktualny – о том, что устарело: pod nieaktualnym adresem, по старому адресу.',
      en: 'An expired passport is nieważny, expired yoghurt is przeterminowany. Nieaktualny is for plans and facts: pod nieaktualnym adresem, at an old address.',
    },
  },
  kwadrans: {
    plain: {
      pl: 'Piętnaście minut, czyli czwarta część godziny.',
      ru: 'Пятнадцать минут, но без секундомера: daj mi kwadrans значит «мне нужно ещё чуть-чуть времени».',
      en: 'Fifteen minutes, but nobody’s timing you: daj mi kwadrans just means “I need a little longer”.',
    },
    uses: [
      {
        pl: 'Będę za *kwadrans*, wstaw wodę.',
        ru: 'Буду через пятнадцать минут, ставь чайник.',
        en: 'I’ll be there in fifteen minutes, put the kettle on.',
      },
      {
        pl: 'Jest *kwadrans* po ósmej.',
        ru: 'Сейчас четверть девятого.',
        en: 'It’s quarter past eight.',
      },
      {
        pl: 'Nie wytrzymał nawet *kwadransa* bez telefonu.',
        ru: 'Он и пятнадцати минут не выдержал без телефона.',
        en: 'He couldn’t last fifteen minutes without his phone.',
      },
      {
        pl: 'Wyszła przed *kwadransem*, w jednym bucie.',
        ru: 'Она ушла пятнадцать минут назад, в одной туфле.',
        en: 'She left a quarter of an hour ago, in one shoe.',
      },
      {
        pl: 'Po *kwadransie* wszyscy spali.',
        ru: 'Через пятнадцать минут все уже спали.',
        en: 'After a quarter of an hour everyone was asleep.',
      },
      {
        pl: 'Czekamy już trzy *kwadranse*!',
        ru: 'Мы ждём уже сорок пять минут!',
        en: 'We’ve been waiting for three quarters of an hour!',
      },
    ],
    examples: [
      {
        pl: 'Za *kwadrans* wyjmij ciasto z piekarnika. Ja idę po mleko.',
        ru: 'Через пятнадцать минут вынь пирог из духовки. А я за молоком.',
        en: 'Take the cake out of the oven in fifteen minutes. I’m off to get some milk.',
      },
      {
        pl: 'Bociana będzie gotowa za *kwadrans*. Mówi tak od godziny.',
        ru: 'Бочана будет готова через пятнадцать минут. Она уже час так говорит.',
        en: 'Bociana will be ready in fifteen minutes. She’s been saying so for an hour.',
      },
      {
        pl: 'Stąd na dworzec jest *kwadrans* drogi, chyba że trafisz na same czerwone światła.',
        ru: 'До вокзала отсюда пятнадцать минут, если не соберёшь все красные светофоры.',
        en: 'It’s a quarter of an hour from here to the station, unless you hit every red light.',
      },
    ],
    together: [
      { pl: 'za *kwadrans* piąta', ru: 'без четверти пять', en: 'quarter to five' },
      { pl: 'co *kwadrans*', ru: 'каждые пятнадцать минут', en: 'every quarter of an hour' },
      {
        pl: '*kwadrans* akademicki',
        ru: 'академическая четверть: лекция начинается на 15 минут позже',
        en: 'the academic quarter: lectures start 15 minutes late',
      },
    ],
    careful: {
      ru: 'Четверть девятого – это kwadrans po ósmej: по-польски называют час, который уже пробил.',
      en: 'Quarter to eight is za kwadrans ósma: in a quarter of an hour it will be eight. Kwadrans do ósmej sounds translated.',
    },
  },
  szachy: {
    plain: {
      pl: 'Gra dla dwóch osób. Wygrywa ten, kto złapie króla.',
      ru: 'Редкий спорт, в котором можно три часа молчать вдвоём, и никто не обидится. Слово, как и в русском, только во множественном числе.',
      en: 'The only sport where two people can sit in silence for three hours and nobody minds. The word is plural: szachy są trudne, chess is hard.',
    },
    uses: [
      {
        pl: 'Zagramy w *szachy*? Tylko bez cofania!',
        ru: 'Сыграем в шахматы? Только ходы назад не берём!',
        en: 'Shall we play chess? But no take-backs!',
      },
      {
        pl: 'Nie lubię *szachów*, wolę karty.',
        ru: 'Не люблю шахматы, лучше карты.',
        en: 'I don’t like chess, I prefer cards.',
      },
      {
        pl: 'Zasnął nad *szachami*.',
        ru: 'Он уснул над шахматами.',
        en: 'He fell asleep over the chessboard.',
      },
      {
        pl: 'W *szachach* nie ma przypadków.',
        ru: 'В шахматах нет случайностей.',
        en: 'Nothing in chess happens by chance.',
      },
      {
        pl: 'Dzięki *szachom* nauczyła się czekać.',
        ru: 'Благодаря шахматам она научилась ждать.',
        en: 'Chess taught her to wait.',
      },
    ],
    examples: [
      {
        pl: 'W parku dwóch panów gra w *szachy*, a dziesięciu im podpowiada.',
        ru: 'В парке двое играют в шахматы, а десять человек им подсказывают.',
        en: 'In the park two men are playing chess and ten more are telling them what to do.',
      },
      {
        pl: 'Szarlotka zawsze przegrywa w *szachy*, bo szkoda jej pionków.',
        ru: 'Шарлотка всегда проигрывает в шахматы: ей жалко пешек.',
        en: 'Szarlotka always loses at chess because she feels sorry for the pawns.',
      },
      {
        pl: 'Po czterech godzinach nad *szachami* żaden z nich nie pamiętał, czyj jest ruch.',
        ru: 'После четырёх часов за доской никто из них уже не помнил, чей ход.',
        en: 'After four hours at the chessboard, neither of them could remember whose move it was.',
      },
    ],
    together: [
      { pl: 'grać w *szachy*', ru: 'играть в шахматы', en: 'to play chess' },
      { pl: 'partia *szachów*', ru: 'партия в шахматы', en: 'a game of chess' },
      {
        pl: 'mistrz świata w *szachach*',
        ru: 'чемпион мира по шахматам',
        en: 'the world chess champion',
      },
    ],
    careful: {
      ru: 'Слон в шахматах – goniec, «гонец», а słoń живёт в зоопарке. Ферзь – hetman, ладья – wieża, «башня».',
      en: 'Don’t drop the w: gram w szachy, gram w karty. On the board the bishop is goniec, a messenger, and the queen is officially a man: hetman, a commander.',
    },
  },
  wyschnąć: {
    plain: {
      pl: 'Było mokre, a teraz jest suche.',
      ru: 'С мокрым это случается само: с бельём на верёвке, с краской на скамейке, с волосами на солнце. Если помогает фен, это уже wysuszyć.',
      en: 'It happens all by itself: to washing on the line, to paint on a bench, to you on the beach. Pick up a hairdryer and it becomes wysuszyć.',
    },
    uses: [
      {
        pl: 'Nie potrzebuję ręcznika, zaraz *wyschnę*.',
        ru: 'Полотенце не надо, сейчас высохну.',
        en: 'I don’t need a towel, I’ll be dry in a minute.',
      },
      {
        pl: '*Wyschniesz*, zanim dojdziemy.',
        ru: 'Высохнешь, пока дойдём.',
        en: 'You’ll be dry by the time we get there.',
      },
      {
        pl: 'Poczekaj, aż lakier *wyschnie*.',
        ru: 'Подожди, пока лак высохнет.',
        en: 'Wait till the nail varnish is dry.',
      },
      {
        pl: 'Buty *wyschły* przez noc.',
        ru: 'Ботинки высохли за ночь.',
        en: 'The shoes dried overnight.',
      },
      {
        pl: 'Ręcznik już *wysechł*, koszula jeszcze nie.',
        ru: 'Полотенце уже высохло, а рубашка ещё нет.',
        en: 'The towel’s dry, the shirt isn’t yet.',
      },
      {
        pl: 'Farba ciągle *schnie*. Kiedy ona wreszcie wyschnie?',
        ru: 'Краска всё сохнет. Когда же она наконец высохнет?',
        en: 'The paint’s still drying. When will it finally be dry?',
      },
    ],
    examples: [
      {
        pl: 'Nie dotykaj ściany, farba jeszcze nie *wyschła*.',
        ru: 'Не трогай стену, краска ещё не высохла.',
        en: 'Don’t touch the wall, the paint isn’t dry yet.',
      },
      {
        pl: 'Szarlotka *wyschła* w pięć sekund. Teraz mokrzy są wszyscy inni.',
        ru: 'Шарлотка высохла за пять секунд. Теперь мокрые все остальные.',
        en: 'Szarlotka was dry in five seconds. Now everybody else is wet.',
      },
      {
        pl: 'Koszula nie zdążyła *wyschnąć*, więc na rozmowę o pracę poszedł w swetrze.',
        ru: 'Рубашка не успела высохнуть, и на собеседование он пошёл в свитере.',
        en: 'His shirt hadn’t had time to dry, so he went to the interview in a jumper.',
      },
    ],
    together: [
      { pl: '*wyschnąć* na słońcu', ru: 'высохнуть на солнце', en: 'to dry in the sun' },
      { pl: 'do rana *wyschnie*', ru: 'к утру высохнет', en: 'it’ll be dry by morning' },
    ],
    careful: {
      ru: 'Пока бельё ещё мокрое, о нём обычно говорят schnie: pranie schnie. А wysycha скорее озеро в жару: latem jezioro wysycha.',
      en: 'While it’s still damp, your washing usually schnie: pranie schnie. Wysychać is more for lakes in a hot summer: jezioro wysycha.',
    },
  },
  zauważyć: {
    plain: {
      pl: 'Nie tylko patrzeć, ale naprawdę zobaczyć.',
      ru: 'Новую стрижку – желательно сразу, опечатку – до отправки письма. А ещё так мягко спорят: zauważ, że… – «заметь, что…».',
      en: 'A new haircut: preferably at once. A typo: preferably before you press send. It’s also a polite way to argue: zauważ, że… is “you’ll notice that…”.',
    },
    uses: [
      {
        pl: 'Od razu *zauważę* różnicę.',
        ru: 'Я сразу замечу разницу.',
        en: 'I’ll notice the difference straight away.',
      },
      {
        pl: 'Może szef nie *zauważy*…',
        ru: 'Может, начальник не заметит…',
        en: 'Maybe the boss won’t notice…',
      },
      {
        pl: 'Nikt nie *zauważył* błędu.',
        ru: 'Никто не заметил ошибки.',
        en: 'Nobody noticed the mistake.',
      },
      {
        pl: '*Zauważyła*, że masz nowe buty.',
        ru: 'Она заметила, что у тебя новые ботинки.',
        en: 'She noticed you’ve got new shoes.',
      },
      {
        pl: '*Zauważ*, że nikt nie narzeka.',
        ru: 'Заметь, никто не жалуется.',
        en: 'Nobody’s complaining, you’ll notice.',
      },
      {
        pl: 'Zwykle nic nie *zauważa*, a to zauważył!',
        ru: 'Обычно он ничего не замечает, а это заметил!',
        en: 'He doesn’t usually notice anything, but he noticed that!',
      },
    ],
    examples: [
      {
        pl: 'Kierowca nie *zauważył* znaku i dostał mandat.',
        ru: 'Водитель не заметил знак и получил штраф.',
        en: 'The driver missed the sign and got a fine.',
      },
      {
        pl: 'Karolina ma nową fryzurę. Teodor *zauważył* tylko, że lampa wisi krzywo.',
        ru: 'У Каролины новая причёска. Теодор заметил только, что лампа висит криво.',
        en: 'Karolina has a new haircut. All Teodor noticed was that the lamp was crooked.',
      },
      {
        pl: 'Jak słusznie *zauważył* profesor, najczęściej spóźniają się ci, którzy mieszkają najbliżej.',
        ru: 'Как верно заметил профессор, чаще всего опаздывают те, кто живёт ближе всех.',
        en: 'As the professor rightly pointed out, it’s the people who live closest who are most often late.',
      },
    ],
    together: [
      {
        pl: 'trudno nie *zauważyć*, że…',
        ru: 'трудно не заметить, что…',
        en: 'it’s hard not to notice that…',
      },
      {
        pl: '*zauważyć* kogoś w tłumie',
        ru: 'заметить кого-то в толпе',
        en: 'to spot someone in a crowd',
      },
    ],
    careful: {
      ru: 'Без za- это совсем другой глагол: uważaj! – осторожно!, uważam, że… – я считаю, что…',
      en: 'Take off za- and it’s a different verb: uważaj! is “watch out!”, uważam, że… is “I think that…”.',
    },
  },
  samotny: {
    plain: {
      pl: 'Jest sam i jest mu z tym źle.',
      ru: 'Рядом никого, и от этого грустно. Так говорят о людях, о доме на краю леса и о последнем огурце в холодильнике.',
      en: 'Nobody around, and you mind. It works for people, for a house on the edge of a forest and for the last cucumber in the fridge.',
    },
    uses: [
      {
        pl: 'Nie jestem *samotny*, mam psa.',
        ru: 'Я не одинок, у меня есть собака.',
        en: 'I’m not lonely, I’ve got a dog.',
      },
      {
        pl: 'Bez ciebie czuję się *samotna*.',
        ru: 'Без тебя мне одиноко.',
        en: 'I feel lonely without you.',
      },
      {
        pl: 'Nawet królowie bywają *samotni*.',
        ru: 'Даже королям бывает одиноко.',
        en: 'Even kings get lonely.',
      },
      {
        pl: '*Samotne* wieczory są najdłuższe.',
        ru: 'Одинокие вечера – самые длинные.',
        en: 'Lonely evenings are the longest.',
      },
      {
        pl: '*Samotny* pan pozna samotną panią.',
        ru: 'Одинокий мужчина познакомится с одинокой женщиной.',
        en: 'Lonely gentleman seeks lonely lady.',
      },
      {
        pl: 'To *samotna* matka dwójki dzieci.',
        ru: 'Она одна растит двоих детей.',
        en: 'She’s a single mother of two.',
      },
    ],
    examples: [
      {
        pl: 'Po przeprowadzce była trochę *samotna*, ale szybko poznała sąsiadów.',
        ru: 'После переезда ей было немного одиноко, но она быстро познакомилась с соседями.',
        en: 'She was a bit lonely after the move, but she soon got to know the neighbours.',
      },
      {
        pl: 'Pan Rudek nie jest *samotny*. Jest nareszcie sam.',
        ru: 'Рудек не одинок. Он наконец-то один.',
        en: 'Rudek isn’t lonely. He’s alone at last.',
      },
      {
        pl: 'W Wigilię zostawiamy przy stole jedno wolne miejsce, żeby nikt nie był *samotny*.',
        ru: 'В сочельник мы оставляем за столом одно свободное место, чтобы никто не был одинок.',
        en: 'On Christmas Eve we leave one place at the table empty, so that nobody has to be lonely.',
      },
    ],
    together: [
      { pl: '*samotny* wilk', ru: 'волк-одиночка', en: 'a lone wolf' },
      { pl: '*samotny* spacer', ru: 'прогулка в одиночестве', en: 'a solitary walk' },
    ],
    careful: {
      ru: '«Я дома один» – jestem sam w domu, «одна» – jestem sama. А jestem samotny звучит как «мне одиноко», и тебя начнут утешать.',
      en: 'Simply alone is sam or sama: jestem sama w domu. Say jestem samotna, and your friends will come round to cheer you up.',
    },
  },
};
