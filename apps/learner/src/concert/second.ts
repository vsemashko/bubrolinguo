import { bi, type Lesson, type Line } from './schema.ts';

const schedule =
  'W środę sala B jest zajęta. Przekładamy próbę ze środy na piątek. Nadal w sali B. Godzina bez zmian. Do zobaczenia o 18.30!';
const calendar = 'Karolina • piątek, 18.30, sala B naprzeciwko szatni';
const story: Line[] = [
  ['dzejson', 'Gotowe! Zmieniłem środę na piątek.'],
  ['karolina', 'A godzinę?'],
  [
    'dzejson',
    'Też zmieniłem. Z osiemnastej trzydzieści na siedemnastą. Piątek, piąta. Łatwiej zapamiętać.',
  ],
  ['karolina', 'A ja napisałam „godzina bez zmian”.'],
  ['dzejson', 'Wiem. Dlatego nie ruszałem zegara na ścianie.'],
];
const radio: Line[] = [
  [
    'karolina',
    'Uwaga, pasażerowie linii osiem! Z powodu remontu autobus kończy trasę przy szkole, trzy przystanki przed klubem.',
  ],
  [
    'professor',
    'Można się tam przesiąść do tramwaju numer dwa. Zajmie to razem z dojściem do klubu dwanaście minut. Pieszo ze szkoły idzie się dwadzieścia pięć.',
  ],
];
const club =
  'Wpis klubu • Próba zakończyła się punktualnie o 20.00. Dziękujemy sąsiadom za cierpliwość.';
const review: Line = [
  'rudek',
  'Pięć gwiazdek. Znam już cały repertuar, mimo że ani razu nie wyszedłem z domu. Czekam na płytę. Będę mógł ją wreszcie wyłączyć.',
];
const afterRehearsal: Line[] = [
  review,
  [
    'bociana',
    'Próbę skończyliśmy o ósmej. Potem do dziewiątej sprawdzaliśmy tylko bas, żeby nie przeszkadzać mieszkańcom.',
  ],
];

export const second: Lesson[] = [
  {
    id: '04a',
    kind: 'mixed',
    actor: 'karolina',
    title: bi('Время прежнее', 'Same time'),
    goal: bi(
      'Определи, с какого дня на какой перенесли встречу.',
      'Find the old and new meeting dates.'
    ),
    tasks: [
      {
        id: '04.01',
        kind: 'choice',
        prompt: bi('Когда состоится вторая репетиция?', 'When is the second rehearsal?'),
        lines: [['karolina', schedule]],
        options: ['W środę o 18.30.', 'W piątek o 18.30.', 'W piątek o 17.00.'],
        correct: [1],
        hint: bi('Проверь, какой день стоит после «na».', 'Look for the day that follows “na”.'),
        why: bi(
          '«Ze środy» — со среды, «na piątek» — на пятницу. Время осталось прежним.',
          '“Ze środy” gives the old day, Wednesday. “Na piątek” gives the new day, Friday. The time stays the same.'
        ),
      },
      {
        id: '04.02',
        kind: 'choice',
        prompt: bi(
          'Выбери запись, которая указывает прежний день.',
          'Choose the recording that gives the original day.'
        ),
        context: 'Inny zespół planował próbę na środę.\nPrzełóżmy próbę ___ na czwartek.',
        options: [{ audio: 'w środę' }, { audio: 'na środę' }, { audio: 'ze środy' }],
        correct: [2],
        hint: bi(
          'Нужен ответ на вопрос «Z jakiego dnia?»',
          'Listen for an answer to “From which day?”'
        ),
        why: bi(
          'У этой группы репетиция была запланирована на среду. «Ze środy na czwartek» — со среды на четверг.',
          'This group had planned to meet on Wednesday. “Ze środy na czwartek” means from Wednesday to Thursday.'
        ),
      },
      {
        id: '04.03',
        kind: 'order',
        prompt: bi('Собери услышанную фразу.', 'Put the words you hear in order.'),
        listen: 'Godzina pozostaje bez zmian.',
        words: ['termin', 'bez', 'pozostaje', 'zmiany', 'Godzina', 'zmian'],
        answers: ['Godzina pozostaje bez zmian'],
        hint: bi(
          'Прислушайся к окончанию последнего слова.',
          'Listen closely to the end of the last word.'
        ),
        why: bi(
          '«Bez zmian» значит «без изменений». Здесь «zmian» — родительный падеж множественного числа.',
          '“Bez zmian” means “unchanged”. The form “zmian” is genitive plural.'
        ),
      },
      {
        id: '04.04',
        kind: 'type',
        prompt: bi(
          'Запиши сообщение о другой встрече.',
          'Type what you hear about a different meeting.'
        ),
        listen: 'Przenosimy spotkanie z wtorku na środę.',
        answers: ['Przenosimy spotkanie z wtorku na środę.'],
        hint: bi(
          'Сначала называют прежний день, затем новый.',
          'The old day comes first, then the new one.'
        ),
        why: bi(
          'Во фразе «z wtorku na środę» среда стала новым днём. Сравни с «ze środy» — со среды.',
          'In “z wtorku na środę”, Wednesday is the new day. Compare “ze środy”, from Wednesday.'
        ),
      },
    ],
  },
  {
    id: '04b',
    kind: 'story',
    actor: 'dzejson',
    title: bi('В пятницу в пять', 'Friday at five'),
    goal: bi(
      'Проверь запись в календаре и объясни шутку.',
      'Check the calendar entry and explain the joke.'
    ),
    tasks: [
      {
        id: '04.05',
        kind: 'choice',
        prompt: bi(
          'Какие слова Каролины означают, что час встречи остался прежним?',
          'Which words tell you the meeting time stayed the same?'
        ),
        lines: [['karolina', schedule]],
        options: ['Nadal w sali B', 'Godzina bez zmian', 'Ze środy na piątek'],
        correct: [1],
        hint: bi(
          'Одно выражение говорит о месте, другое — о времени.',
          'One phrase refers to the room, another to the time.'
        ),
        why: bi(
          '«Godzina bez zmian» сохраняет время. «Nadal w sali B» сохраняет место.',
          '“Godzina bez zmian” keeps the same time. “Nadal w sali B” keeps the same room.'
        ),
      },
      {
        id: '04.06',
        kind: 'action',
        prompt: bi(
          'Исправь только ошибочное поле своего календаря.',
          'Correct just the wrong field in your calendar.'
        ),
        context: 'Twój kalendarz • piątek, 17.00, sala B',
        lines: story.slice(0, 4),
        options: ['Piątek → środa', 'Sala B → sala A', '17.00 → 18.30'],
        correct: [2],
        hint: bi(
          'Что в календаре друг изменил по собственной инициативе?',
          'Which change did Dzejson make on his own?'
        ),
        why: bi(
          'Теперь всё верно — пятница, 18.30, зал B. Друг поменял время, чтобы было легче запомнить.',
          'The entry now reads Friday, 18.30, room B. Dzejson changed the time to make it easier to remember.'
        ),
      },
      {
        id: '04.07',
        kind: 'write',
        prompt: bi(
          'Одним предложением объясни по-польски, в чём шутка.',
          'Explain the joke in one Polish sentence.'
        ),
        lines: story,
        sample: 'Dzejson udaje, że Karolinie chodziło o zegar, a nie o porę próby.',
        goal: 'Wyjaśnij po polsku, że Karolina miała na myśli godzinę próby, a Dzejson żartuje o zegarze na ścianie. Wystarczy parafraza.',
        hint: bi(
          'Что можно поменять в календаре, а что висит на стене?',
          'What can you change in a calendar, and what hangs on a wall?'
        ),
        why: bi(
          'Каролина говорит о времени репетиции. Её друг притворяется, что речь шла о настенных часах.',
          'Karolina meant the rehearsal time. Dzejson pretends she meant the clock on the wall.'
        ),
      },
    ],
  },
  {
    id: '04c',
    kind: 'roleplay',
    actor: 'dzejson',
    title: bi('Общий календарь', 'The shared calendar'),
    goal: bi(
      'Помоги другу исправить общую запись и сообщить об этом группе.',
      'Help your friend correct the shared entry and tell the group.'
    ),
    tasks: [
      {
        id: '04.08',
        kind: 'talk',
        prompt: bi(
          'Скажи, что оставить и что исправить. Укажи точное время.',
          'Say what to keep and what to change. Give the exact time.'
        ),
        context: calendar + '\nKalendarz grupy • piątek, 17.00, sala B',
        lines: [['dzejson', 'To mam zmienić dzień czy godzinę?']],
        sample: 'Zostaw piątek, zmień tylko godzinę na 18.30.',
        goal: 'W kalendarzu grupy jest piątek o 17.00. Należy zachować piątek i zmienić godzinę na 18.30. Jeśli brakuje pory, zapytaj „Na którą?”. Za poprawne uznaj też „o wpół do siódmej wieczorem”.',
        hint: bi(
          'Начни с «Zostaw…» или «Zmień tylko…».',
          'Try starting with “Zostaw…” or “Zmień tylko…”.'
        ),
        why: bi(
          '«Zostaw» означает «оставь», а «zmień» — «измени». Так другу сразу понятно, какое поле исправить.',
          '“Zostaw” means “keep” and “zmień” means “change”. Together they make the edit clear.'
        ),
      },
      {
        id: '04.09',
        kind: 'talk',
        prompt: bi(
          'Уточни, какой нужен зал и как его найти.',
          'Tell him which room it is and how to find it.'
        ),
        context: 'Plan klubu • kasa ↔ sala A · szatnia ↔ sala B\nPróba • sala B',
        lines: [['dzejson', 'A gdzie? W sali obok kasy?']],
        sample: 'W sali B, naprzeciwko szatni.',
        goal: 'Wskaż salę B naprzeciwko szatni. Przyjmij też „naprzeciw szatni”. Jeśli brakuje punktu orientacyjnego, dopytaj, co jest naprzeciwko.',
        hint: bi(
          'Стрелки на плане означают «напротив».',
          'The arrows on the plan mean “opposite”.'
        ),
        why: bi(
          'После «naprzeciwko» слово «szatnia» принимает форму «szatni».',
          'After “naprzeciwko”, “szatnia” takes the genitive form “szatni”.'
        ),
      },
      {
        id: '04.10',
        kind: 'talk',
        prompt: bi(
          'Сверь запись с сообщением Каролины. Подтверди детали и попроси оповестить остальных.',
          'Check the entry against Karolina’s message. Confirm the details and ask him to notify the others.'
        ),
        context: calendar,
        lines: [
          ['dzejson', 'Piątek, osiemnasta trzydzieści, sala B naprzeciwko szatni. Zgadza się?'],
        ],
        sample: 'Teraz się zgadza. Daj znać reszcie.',
        goal: 'Potwierdź zgodność wpisu (piątek o 18.30 w sali B naprzeciwko szatni) i poproś o powiadomienie grupy. Nie trzeba powtarzać szczegółów. Wystarczy krótkie potwierdzenie i prośba.',
        hint: bi(
          'Можно начать с короткого «Tak». Как попросить передать новость?',
          'A simple “Tak” can confirm the details. How would you ask him to pass the news on?'
        ),
        why: bi(
          '«Daj znać reszcie» — дружеская просьба сообщить остальным.',
          '“Daj znać reszcie” is a friendly way to ask someone to let the others know.'
        ),
      },
    ],
  },
  {
    id: '05a',
    kind: 'radio',
    actor: 'karolina',
    title: bi('Три остановки', 'Three stops'),
    goal: bi(
      'Послушай эфир и выбери маршрут, чтобы успеть в клуб.',
      'Listen to the show and pick a route to get to the club on time.'
    ),
    tasks: [
      {
        id: '05.01',
        kind: 'choice',
        prompt: bi(
          'Почему автобус не доезжает до клуба?',
          'Why is the bus stopping short of the club?'
        ),
        lines: radio.slice(0, 1),
        options: ['Z powodu awarii.', 'Z powodu koncertu.', 'Z powodu remontu.'],
        correct: [2],
        hint: bi(
          'Прислушайся к словам после «z powodu».',
          'Listen for the words after “z powodu”.'
        ),
        why: bi(
          '«Z powodu remontu» — из-за ремонта. «Awaria» означала бы поломку.',
          '“Z powodu remontu” means “because of repairs”. “Awaria” would mean a breakdown.'
        ),
      },
      {
        id: '05.02',
        kind: 'multi',
        actor: 'professor',
        lines: radio,
        prompt: bi(
          'Выбери, где выйти и на что пересесть.',
          'Choose where to get off and what to take next.'
        ),
        options: ['Przy szkole', 'Przy klubie', 'Do autobusu numer dwa', 'Do tramwaju numer dwa'],
        correct: [0, 3],
        hint: bi(
          'Каролина называет конечную остановку, профессор — следующий транспорт.',
          'Karolina names the last stop. The professor tells you what to take next.'
        ),
        why: bi(
          'Автобус доезжает до школы. Там можно пересесть на трамвай № 2.',
          'The bus stops at the school. You can change to tram number two there.'
        ),
      },
      {
        id: '05.03',
        kind: 'choice',
        lines: radio,
        context: 'Przy szkole • 18.12\nPoczątek próby • 18.30',
        prompt: bi('Как успеть на репетицию?', 'How can you make it to rehearsal on time?'),
        options: ['Tylko pieszo.', 'Tylko tramwajem.', 'Obie trasy są dobre.'],
        correct: [1],
        hint: bi(
          'Сравни оставшиеся 18 минут с длительностью каждого маршрута.',
          'Compare the 18 minutes you have with the duration of each route.'
        ),
        why: bi(
          'На трамвае дорога займёт 12 минут, прибытие в 18.24. Пешком — 25 минут, прибытие в 18.37.',
          'The tram route takes 12 minutes, so you arrive at 18.24. Walking takes 25 minutes, so you arrive at 18.37.'
        ),
      },
    ],
  },
  {
    id: '05b',
    kind: 'speaking',
    actor: 'szarlotka',
    title: bi('Вместо автобуса', 'Instead of the bus'),
    goal: bi(
      'Объясни вслух, как добраться до клуба после изменения маршрута.',
      'Explain out loud how to get to the club after a route change.'
    ),
    tasks: [
      {
        id: '05.04',
        kind: 'pairs',
        prompt: bi(
          'Подбери форму слова «autobus» к каждой фразе.',
          'Match each sentence with the right form of “autobus”.'
        ),
        pairs: [
          ['Jadę ___.', 'autobusem'],
          ['Zamiast ___ wybieram tramwaj.', 'autobusu'],
        ],
        hint: bi(
          'Сравни вопросы «Czym jadę?» и «Zamiast czego?».',
          'Compare “What am I travelling by?” and “Instead of what?”'
        ),
        why: bi(
          '«Jadę autobusem» требует творительного падежа, а «zamiast autobusu» — родительного.',
          'Use the instrumental for transport in “jadę autobusem” and the genitive after “zamiast” in “zamiast autobusu”.'
        ),
      },
      {
        id: '05.05',
        kind: 'speak',
        prompt: bi(
          'Поставь слова в нужную форму и произнеси всё предложение.',
          'Use the correct forms and say the whole sentence.'
        ),
        context: 'Z powodu ___ (remont) muszę się przesiąść do ___ (tramwaj).',
        answers: ['Z powodu remontu muszę się przesiąść do tramwaju.'],
        hint: bi(
          'И «z powodu», и «do» требуют родительного падежа.',
          'Both “z powodu” and “do” take the genitive.'
        ),
        why: bi(
          '«Z powodu remontu» — из-за ремонта. «Przesiąść się do tramwaju» — пересесть на трамвай.',
          '“Z powodu remontu” gives the reason. “Przesiąść się do tramwaju” means to change to a tram.'
        ),
      },
      {
        id: '05.06',
        kind: 'speak',
        prompt: bi(
          'Собери фразу вслух. Начни с «Przy». Одно слово лишнее.',
          'Build the sentence out loud. Start with “Przy”. One word is extra.'
        ),
        context: 'tramwaju · do · Przy · szkole · w · przesiądź się',
        answers: ['Przy szkole przesiądź się do tramwaju.'],
        hint: bi(
          'Сначала укажи место, затем дай указание о пересадке.',
          'Give the location first, then tell your friend how to change.'
        ),
        why: bi(
          '«Przy szkole» значит «у школы». Перед названием транспорта здесь достаточно «do».',
          '“Przy szkole” means “by the school”. Here “do” connects the verb to the new means of transport.'
        ),
      },
      {
        id: '05.07',
        kind: 'respond',
        prompt: bi(
          'Ответь Шарлотке и предложи способ успеть.',
          'Answer Szarlotka and suggest how to get there on time.'
        ),
        context: 'Do próby • 18 minut\nPieszo • 25 minut\nTramwajem • 12 minut',
        lines: [['szarlotka', 'Czy zdążę, jeśli pójdę pieszo?']],
        sample: 'Nie zdążysz. Jedź tramwajem.',
        goal: 'Powiedz Szarlotce, że pieszo nie zdąży, i poleć tramwaj. Ma 18 minut. Piesza trasa zajmuje 25 minut, tramwajem 12. Przyjmij też naturalną odpowiedź łączącą obie informacje.',
        hint: bi(
          'Обратись к ней на «ты». Сравни «zdążę» и «zdążysz».',
          'Address her directly. Compare “zdążę” (I’ll make it) and “zdążysz” (you’ll make it).'
        ),
        why: bi(
          '«Nie zdążysz» отвечает на вопрос, «jedź tramwajem» предлагает выход.',
          '“Nie zdążysz” answers the question. “Jedź tramwajem” gives her a solution.'
        ),
      },
    ],
  },
  {
    id: '05c',
    kind: 'review',
    actor: 'teodor',
    title: bi('Знакомые слова в новом месте', 'Familiar words, new places'),
    goal: bi(
      'Перенеси знакомое выражение в новую ситуацию.',
      'Use a familiar expression in a new situation.'
    ),
    tasks: [
      {
        id: '05.08',
        kind: 'type',
        prompt: bi(
          'Дополни фразу о переносе визита. Начни с «ze».',
          'Complete the sentence about rescheduling an appointment. Start with “ze”.'
        ),
        context:
          'Wizyta miała się odbyć w środę, ale odbędzie się w sobotę.\nPrzekładam wizytę ___.',
        answers: ['ze środy na sobotę', 'Przekładam wizytę ze środy na sobotę.'],
        hint: bi(
          'Вспомни, как Каролина переносила репетицию. Новый день идёт после «na».',
          'Remember how Karolina rescheduled rehearsal. The new day follows “na”.'
        ),
        why: bi(
          '«Ze środy» — со среды. В окончании слова «sobotę» виден винительный падеж после «na».',
          '“Ze środy” is the old date. The new day takes the accusative after “na”, giving “na sobotę”.'
        ),
      },
      {
        id: '05.09',
        kind: 'type',
        prompt: bi(
          'Впиши два слова в нужной форме через пробел.',
          'Enter both words in the correct form, separated by a space.'
        ),
        context: 'Biblioteka jest naprzeciwko ___ (szkoła), obok ___ (sklep).',
        answers: [
          'szkoły sklepu',
          'szkoły, sklepu',
          'Biblioteka jest naprzeciwko szkoły, obok sklepu.',
        ],
        hint: bi(
          'После обоих предлогов задай вопрос «czego?».',
          'Both prepositions take the genitive. Think “czego?”.'
        ),
        why: bi(
          'Библиотека напротив школы и рядом с магазином. Оба ориентира стоят в родительном падеже.',
          'The library is opposite the school and next to the shop. Both landmarks take the genitive.'
        ),
      },
      {
        id: '05.10',
        kind: 'type',
        actor: 'karolina',
        prompt: bi(
          'Во сколько отправится ближайший поезд? Введи время цифрами.',
          'What time is the next train? Enter the time in digits.'
        ),
        listen:
          'Pociąg o siedemnastej czterdzieści jest odwołany. Najbliższy odjedzie za kwadrans, o siedemnastej pięćdziesiąt pięć.',
        answers: ['17.55', '17:55', '17 55', '1755', 'o 17.55', 'o 17:55'],
        hint: bi(
          'Сначала объявляют об отмене. Дослушай до конца.',
          'The announcement starts with a cancellation. Listen to the end.'
        ),
        why: bi(
          '«Odwołany» — отменён. Поезд в 17.40 отменили, следующий отправится в 17.55.',
          '“Odwołany” means cancelled. The 17.40 train is cancelled and the next one leaves at 17.55.'
        ),
      },
      {
        id: '05.11',
        kind: 'write',
        prompt: bi(
          'Придумай свой пример с одним из этих выражений.',
          'Write your own example using one of these expressions.'
        ),
        context: 'ze środy na…  ·  naprzeciwko…  ·  za kwadrans',
        sample: 'Autobus odjedzie za kwadrans.',
        goal: 'Ułóż własne polskie zdanie z „ze środy na…”, „naprzeciwko…” lub „za kwadrans”. Wystarczy jeden z trzech zwrotów użyty naturalnie. Temat dowolny.',
        hint: bi(
          'Можно перенести встречу на другой день, назвать ориентир или сказать, когда придёт гость.',
          'Reschedule a meeting, give a landmark or say when a guest will arrive.'
        ),
        why: bi(
          '«Ze środy na…» переносит событие на новый день, «naprzeciwko» задаёт ориентир, «za kwadrans» означает «через 15 минут».',
          '“Ze środy na…” moves an event to a new day, “naprzeciwko” gives a landmark and “za kwadrans” means in 15 minutes.'
        ),
      },
    ],
  },
  {
    id: '06a',
    kind: 'advanced',
    actor: 'rudek',
    title: bi('Пять звёзд', 'Five stars'),
    goal: bi(
      'Сравни три сообщения. Отдели факты от догадок.',
      'Compare three messages. Separate facts from inferences.'
    ),
    tasks: [
      {
        id: '06.01',
        kind: 'write',
        prompt: bi(
          'Могла ли в 20.40 звучать музыка, если верить клубу? Обоснуй по-польски.',
          'Could there have been music at 20.40 according to the club’s post? Explain in Polish.'
        ),
        context: club,
        lines: afterRehearsal,
        sample: 'Tak. Próba się skończyła, ale do dziewiątej sprawdzali bas.',
        goal: 'Wyjaśnij, że muzyka mogła być słyszalna o 20.40, bo chociaż próba skończyła się o 20.00, sprawdzano jeszcze bas do 21.00. Nie wymagaj słowa „tak”, jeżeli sens jest jasny.',
        hint: bi(
          'В объявлении клуба и сообщении Бочаны заканчиваются разные события.',
          'The club and Bociana refer to two different things ending.'
        ),
        why: bi(
          'Репетицию закончили к восьми. Затем до девяти проверяли бас, так что звук мог быть слышен и в 20.40.',
          'Rehearsal ended at eight. The bass test continued until nine, so there may still have been music at 20.40.'
        ),
      },
      {
        id: '06.02',
        kind: 'choice',
        prompt: bi(
          'Какая фраза яснее всего выдаёт иронию в отзыве?',
          'Which line most clearly reveals the irony in the review?'
        ),
        lines: [review],
        options: ['Pięć gwiazdek.', 'Czekam na płytę.', 'Będę mógł ją wreszcie wyłączyć.'],
        correct: [2],
        hint: bi(
          'Зачем Рудеку нужна запись концерта?',
          'Why would Rudek want a recording of the concert?'
        ),
        why: bi(
          'Рудек мечтает о записи, потому что её можно выключить. Вот что скрывается за пятью звёздами.',
          'Rudek wants the recording because he can turn it off. That is the twist behind his five stars.'
        ),
      },
      {
        id: '06.03',
        kind: 'choice',
        prompt: bi('Что мы точно знаем из отзыва?', 'What do we know for sure from the review?'),
        lines: [review],
        options: [
          'Rudek nie znosi muzyki.',
          'Rudek słyszał próbę u siebie.',
          'Rudek był w pierwszym rzędzie.',
        ],
        correct: [1],
        hint: bi(
          'Обрати внимание на «ani razu nie wyszedłem».',
          'Notice “ani razu nie wyszedłem”.'
        ),
        why: bi(
          'Рудек выучил весь репертуар, хотя даже не выходил из дома. О его музыкальных вкусах можно только догадываться.',
          'Rudek learnt the whole set without leaving his home. His taste in music is still a matter of guesswork.'
        ),
      },
      {
        id: '06.04',
        kind: 'write',
        actor: 'teodor',
        prompt: bi(
          'Напиши Теодору два предложения. Что произошло и как ты понимаешь реакцию соседа?',
          'Write two sentences to Teodor. What happened and how do you interpret the neighbour’s reaction?'
        ),
        context: club,
        lines: afterRehearsal,
        sample:
          'Po próbie do dziewiątej sprawdzali bas. Myślę, że Rudek chciał nam delikatnie zwrócić uwagę.',
        goal: 'W dwóch zdaniach odróżnij fakt z ogłoszenia lub wypowiedzi Bociany od własnej interpretacji recenzji Rudka. Dopuszczaj różne wiarygodne opinie i sposoby zaznaczania przypuszczeń.',
        hint: bi(
          'Сначала назови факт. Своё предположение можно начать с «Myślę, że…».',
          'Start with a fact. You can introduce your interpretation with “Myślę, że…”.'
        ),
        why: bi(
          'Время проверки баса назвала Бочана. Слова «myślę, że» показывают, где начинается твоё мнение.',
          'Bociana states when they tested the bass. “Myślę, że” signals that you are giving an opinion.'
        ),
      },
    ],
  },
  {
    id: '06b',
    kind: 'grammar',
    actor: 'professor',
    title: bi('Хотя и несмотря на', 'Although and despite'),
    goal: bi('Передай одну мысль двумя способами.', 'Express the same idea in two different ways.'),
    tasks: [
      {
        id: '06.05',
        kind: 'choice',
        prompt: bi('Как начать предложение?', 'How would you start the sentence?'),
        context: '___ zamknęliśmy okna, nadal było głośno.',
        options: ['Mimo że', 'Pomimo', 'Z powodu'],
        correct: [0],
        hint: bi(
          '«Zamknęliśmy» — глагол. Нужна связка для двух частей предложения.',
          '“Zamknęliśmy” is a verb. You need a connector that introduces a clause.'
        ),
        why: bi(
          '«Mimo że zamknęliśmy okna» — хотя мы закрыли окна. За «mimo że» идёт целое предложение с глаголом.',
          '“Mimo że zamknęliśmy okna” means “although we closed the windows”. “Mimo że” introduces a clause with a verb.'
        ),
      },
      {
        id: '06.06',
        kind: 'write',
        prompt: bi(
          'Начни с «Pomimo zamknięcia…» и сохрани смысл.',
          'Start with “Pomimo zamknięcia…” and keep the meaning.'
        ),
        context: 'Mimo że zamknęliśmy okna, nadal było głośno.',
        sample: 'Pomimo zamknięcia okien nadal było głośno.',
        goal: 'Przekształć zdanie, zaczynając od „Pomimo zamknięcia”. Zachowaj informację o oknach i utrzymującym się hałasie. Przyjmij też „wciąż było głośno” i inne naturalne wersje.',
        hint: bi(
          '«Zamknięcie» — существительное. Задай вопрос «zamknięcia czego?».',
          '“Zamknięcie” is a noun. Ask “zamknięcia czego?” to find the form of “okna”.'
        ),
        why: bi(
          '«Pomimo zamknięcia okien» — несмотря на закрытие окон. Слово «okien» стоит в родительном падеже множественного числа.',
          '“Pomimo zamknięcia okien” means “despite closing the windows”. “Okien” is genitive plural.'
        ),
      },
      {
        id: '06.07',
        kind: 'choice',
        actor: 'rudek',
        prompt: bi('Что в первую очередь стоит изменить?', 'What should the band adjust first?'),
        lines: [['rudek', 'Wcale nie chodzi mi o godzinę. Chodzi o bas.']],
        options: ['Godzinę próby.', 'Liczbę piosenek.', 'Głośność basu.'],
        correct: [2],
        hint: bi(
          'В первой фразе Рудек отвергает одно предположение. А что его беспокоит?',
          'Rudek rules out one explanation in the first sentence. What is his concern?'
        ),
        why: bi(
          '«Wcale nie chodzi mi o godzinę» — дело вовсе не во времени. Рудека беспокоит бас.',
          '“Wcale nie chodzi mi o godzinę” means the time is not the issue at all. Rudek is concerned about the bass.'
        ),
      },
    ],
  },
  {
    id: '06c',
    kind: 'writing',
    actor: 'bociana',
    title: bi('Письмо соседям', 'A note to the neighbours'),
    goal: bi(
      'Опиши картинку и напиши два сообщения разным адресатам.',
      'Describe the picture and write to two different audiences.'
    ),
    tasks: [
      {
        id: '06.08',
        kind: 'write',
        picture: 'window',
        prompt: bi(
          'Назови предмет по-польски. Что с ним можно сделать перед репетицией?',
          'Name the object in Polish. What could you do with it before rehearsal?'
        ),
        sample: 'To okno. Przed próbą można je zamknąć.',
        goal: 'Na obrazku jest okno. Nazwij je po polsku i zaproponuj, co można z nim zrobić przed próbą. Przyjmij różne rozsądne działania.',
        hint: bi(
          'Начни с «To…». Затем предложи действие со словами «Można je…».',
          'Start with “To…”. Then suggest an action with “Można je…”.'
        ),
        why: bi(
          '«Okno» — слово среднего рода. В ответе «można je zamknąć» местоимение «je» заменяет «okno».',
          '“Okno” is neuter. In “można je zamknąć”, the pronoun “je” stands for the window.'
        ),
      },
      {
        id: '06.09',
        kind: 'write',
        actor: 'rudek',
        prompt: bi(
          'Ответь Рудеку. Что было слышно даже с закрытыми окнами? Предложи решение.',
          'Reply to Rudek. What could he still hear with the windows closed? Offer a solution.'
        ),
        context: 'Okna były zamknięte.',
        lines: [['rudek', 'Ten bas słychać u mnie w całym mieszkaniu!']],
        sample: 'Mimo że zamknęliśmy okna, nadal było słychać bas. Następnym razem go ściszymy.',
        goal: 'Napisz Rudkowi, że mimo zamkniętych okien nadal było słychać bas, i zaproponuj jedno konkretne rozwiązanie problemu. Dopuszczaj różne sposoby ograniczenia hałasu.',
        hint: bi(
          '«Mimo że…» поможет описать проблему. «Następnym razem…» — предложить решение.',
          'Try “Mimo że…” to describe the issue and “Następnym razem…” to offer a solution.'
        ),
        why: bi(
          'Сначала покажи, что понял соседа. Затем пообещай конкретное действие, например «ściszymy bas».',
          'First show that you understand the neighbour’s concern. Then promise a specific action, such as “ściszymy bas”.'
        ),
      },
      {
        id: '06.10',
        kind: 'write',
        prompt: bi(
          'Теперь напиши всем жильцам от имени клуба. Вежливо сообщи, как вы уменьшите шум.',
          'Now write to all residents on behalf of the club. Politely explain how you will reduce the noise.'
        ),
        context: 'Dom Kultury • Wiadomość do mieszkańców\nTemat • Głośny bas podczas prób',
        sample:
          'Szanowni Państwo, podczas kolejnej próby zmniejszymy głośność basu. Przepraszamy za niedogodności.',
        goal: 'Napisz krótką oficjalną wiadomość w imieniu klubu do ogółu mieszkańców. Zapowiedz konkretne działanie zmniejszające hałas podczas prób. Oceń adekwatność tonu i treści, nie wymagaj jednej formuły powitalnej ani przeprosin.',
        hint: bi(
          'Для официального обращения к группе подходит «Szanowni Państwo».',
          '“Szanowni Państwo” is a formal way to address a group.'
        ),
        why: bi(
          'В обращении ко всем жильцам уместны вежливое приветствие и ясное обещание от имени клуба.',
          'A polite greeting and a clear commitment from the club suit a notice addressed to all residents.'
        ),
      },
    ],
  },
];
