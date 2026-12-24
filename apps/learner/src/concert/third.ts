import { bi, type Lesson, type Line } from './schema.ts';

const schedule =
  'Sobota · 75 minut bez przerwy\nBociana może zacząć najwcześniej o 18.30. Pan Rudek prosi o cichszy bas i koniec muzyki do 20.00.';
const concertPlan = 'Sobota · 75 minut muzyki\nProśba sąsiada — ciszej z basem, koniec do 20.00.';
const professorCall =
  'Wysiadłem przy szkole, tak jak w piątek Szarlotka. Dojechałem tramwajem do klubu i stoję przed głównym wejściem. Nad drzwiami wisi kartka. Chwileczkę, muszę znaleźć okulary… „Wejście dla muzyków od strony parku”.';
const route =
  'Do zielonych drzwi od strony parku prowadzą dwie drogi. Można przejść przez podwórko albo minąć piekarnię i iść wzdłuż parku.';
const clubNotice = 'Muzyka ucichnie najpóźniej o 20.00. Zmniejszymy głośność basu.';
const request =
  'Doceniam to. Zależy mi jeszcze na tym, żeby po koncercie nikt nie ciągnął krzeseł po podłodze.';
const ideas: Line[] = [
  [
    'teodor',
    'Opracowałem trzy projekty wózka do przewożenia krzeseł. Pierwszy wymaga przebudowy schodów.',
  ],
  ['szarlotka', 'A gdyby tak podnieść krzesła?'],
];
const libraryNotice =
  'Wiadomość z biblioteki\nSpotkanie autorskie przekładamy ze środy na niedzielę. Godzina bez zmian, 17.00. Z powodu remontu wejście od strony szkoły. Po spotkaniu prosimy o ciszę na korytarzu.';

export const third: Lesson[] = [
  {
    id: '07a',
    kind: 'grammar',
    actor: 'bociana',
    title: bi('При одном условии', 'On one condition'),
    goal: bi(
      'Выбери время, которое подходит и певице, и соседу.',
      'Find a time that works for both the singer and the neighbour.'
    ),
    tasks: [
      {
        id: '07.01',
        kind: 'multi',
        actor: 'rudek',
        lines: [['rudek', 'Musimy skończyć najpóźniej o dwudziestej.']],
        prompt: bi(
          'Отметь все варианты окончания концерта, которые устроят Рудека.',
          'Select all the finish times that work for Rudek.'
        ),
        options: ['19.45', '20.00', '20.15'],
        correct: [0, 1],
        hint: bi(
          'Сравни najwcześniej и najpóźniej. Какое слово задаёт верхнюю границу?',
          'Compare najwcześniej and najpóźniej. Which one sets the upper limit?'
        ),
        why: bi(
          'Najpóźniej o dwudziestej — не позже восьми вечера. Ровно в восемь ещё можно.',
          'Najpóźniej o dwudziestej means by eight in the evening. Eight on the dot is allowed.'
        ),
      },
      {
        id: '07.02',
        kind: 'choice',
        context: 'Gdyby koncert zaczął się o 19.00, ___ o 20.15.',
        prompt: bi(
          'Выбери форму глагола для второй части условия.',
          'Choose the verb form that completes the conditional sentence.'
        ),
        options: ['skończyłaby się', 'skończyłyby się', 'skończyłby się'],
        correct: [2],
        hint: bi(
          'Какое существительное стоит перед zaczął się?',
          'Which noun comes before zaczął się?'
        ),
        why: bi(
          'Koncert — мужской род, единственное число. Сравни koncert skończyłby się и próba skończyłaby się.',
          'Koncert is masculine singular. Compare koncert skończyłby się with próba skończyłaby się.'
        ),
      },
      {
        id: '07.03',
        kind: 'type',
        context: schedule,
        prompt: bi(
          'Во сколько самое позднее можно начать? Введи время цифрами в формате 24 часов.',
          'What is the latest possible start time? Use the 24-hour clock.'
        ),
        answers: ['18.45', '18:45', '18 45', '1845'],
        hint: bi(
          'Отсчитай от конца концерта час с четвертью назад.',
          'Count back one hour and a quarter from the end of the concert.'
        ),
        why: bi(
          'Начав в 18.45, музыканты закончат ровно в 20.00. Певица может начать уже в 18.30.',
          'Starting at 18.45 gives the musicians exactly until 20.00. The singer can start as early as 18.30.'
        ),
      },
      {
        id: '07.04',
        actor: 'rudek',
        kind: 'write',
        context:
          'Pan Rudek zgadza się na koncert, jeśli zespół ściszy bas.\n„Zgadzam się pod warunkiem, że…”',
        prompt: bi(
          'Напиши от лица Рудека всю реплику, начиная с этих слов.',
          'Write Rudek’s full reply, starting with these words.'
        ),
        sample: 'Zgadzam się pod warunkiem, że ściszycie bas.',
        goal: 'As Rudek, use “Zgadzam się pod warunkiem, że…” and make the concert conditional on quieter bass. Accept addressing the band or referring to them in the third person.',
        hint: bi(
          'Рудек может обратиться к музыкантам на wy. Что он просит их сделать с басом?',
          'Rudek can address the musicians as wy. What does he want them to do about the bass?'
        ),
        why: bi(
          'Pod warunkiem, że вводит условие. Можно обратиться к музыкантам напрямую или сказать, что сделает группа.',
          'Pod warunkiem, że introduces a condition. You can address the musicians directly or describe what the band will do.'
        ),
      },
    ],
  },
  {
    id: '07b',
    kind: 'guided',
    actor: 'teodor',
    title: bi('Проверим план', 'Check the plan'),
    goal: bi(
      'Договорись с Теодором. Если нужно, открой начало фразы.',
      'Discuss the plan with Teodor. Reveal a sentence starter if you need one.'
    ),
    tasks: [
      {
        id: '07.05',
        kind: 'talk',
        context: schedule,
        lines: [['teodor', 'Mam wpisać dziewiętnastą?']],
        prompt: bi('Предложи подходящее время начала.', 'Suggest a start time that works.'),
        sample: 'A gdybyśmy zaczęli o wpół do siódmej wieczorem?',
        goal: 'Suggest any start from 18:30 through 18:45 for a 75-minute set ending by 20:00. If the learner accepts 19:00, ask “A o której wtedy skończymy?”',
        hint: bi(
          'Попробуй предложить вариант со слов A gdybyśmy…',
          'Try proposing an alternative with A gdybyśmy…'
        ),
        why: bi(
          'Gdybyśmy zaczęli… — «Если бы мы начали…». Окончание -śmy уже указывает на «мы».',
          'Gdybyśmy zaczęli… means “If we started…” The ending -śmy already tells you the subject is “we”.'
        ),
      },
      {
        id: '07.06',
        kind: 'talk',
        context: schedule,
        lines: [['teodor', 'Dlaczego tak wcześnie?']],
        prompt: bi(
          'Объясни, почему в семь начинать поздно.',
          'Explain why seven is too late to start.'
        ),
        sample: 'Chodzi o to, żeby skończyć do ósmej wieczorem.',
        goal: 'Explain the time limit. Accept either the 20:00 deadline or that a 19:00 start finishes too late at 20:15.',
        hint: bi(
          'Начни с Chodzi o to, żeby… и назови цель.',
          'Try Chodzi o to, żeby… followed by the aim.'
        ),
        why: bi(
          'Do ósmej — «к восьми». Начав в семь, группа опоздает с окончанием на 15 минут.',
          'Do ósmej means “by eight”. Starting at seven would put the band 15 minutes over time.'
        ),
      },
      {
        id: '07.07',
        kind: 'talk',
        context: schedule,
        lines: [['teodor', 'Czy godzina to wszystko, o co prosił Rudek?']],
        prompt: bi(
          'Напомни о второй просьбе соседа.',
          'Remind Teodor of the neighbour’s other request.'
        ),
        sample: 'Nie, trzeba też ściszyć bas.',
        goal: 'Recall the request to turn the bass down. Accept any natural equivalent, even without an explicit “nie”.',
        hint: bi('Пригодятся слова ciszej и ściszyć.', 'Try using ciszej or ściszyć.'),
        why: bi(
          'Ściszyć bas — убавить бас. Też показывает, что у соседа была ещё одна просьба.',
          'Ściszyć bas means “turn the bass down”. Też signals an additional request.'
        ),
      },
    ],
  },
  {
    id: '07c',
    kind: 'call',
    actor: 'bociana',
    title: bi('А если на бис?', 'What about an encore?'),
    goal: bi(
      'Договорись с Бочаной о времени и громкости. Учти возможный бис.',
      'Agree on timing and volume with Bociana. Allow for a possible encore.'
    ),
    tasks: [
      {
        id: '07.08',
        kind: 'talk',
        context: concertPlan,
        lines: [['bociana', 'W sobotę jestem wolna od wpół do siódmej wieczorem. Jak to widzisz?']],
        prompt: bi('Предложи, во сколько начнётся концерт.', 'Suggest when to start the concert.'),
        sample: 'Zacznijmy o 18.40. Zdążymy do dwudziestej.',
        goal: 'As the organiser propose a feasible Saturday start time between 18:30 and 18:45 inclusive for a 75-minute set. Accept natural spoken times. Clarify a genuinely ambiguous time.',
        hint: bi(
          'Wpół do siódmej wieczorem значит 18.30. Сколько времени останется до восьми?',
          'Wpół do siódmej wieczorem means 18.30. How long is that before eight?'
        ),
        why: bi(
          'С 18.30 до 20.00 есть полтора часа. После 75 минут музыки может остаться ещё четверть часа.',
          'There are 90 minutes from 18.30 until 20.00. A 75-minute concert may leave a quarter of an hour to spare.'
        ),
      },
      {
        id: '07.09',
        kind: 'talk',
        context: 'Bociana jest wolna od 18.30. Program trwa 75 minut. Muzyka do 20.00.',
        lines: [['bociana', 'A gdybyśmy zrobili jeszcze piętnastominutowy bis?']],
        prompt: bi(
          'Реши, поместится ли бис, и обсуди время с Бочаной.',
          'Decide whether an encore fits and discuss the timing with Bociana.'
        ),
        sample: 'Jeśli zaczniemy o 18.30, zdążymy z bisem.',
        goal: 'Accept the 15-minute encore with an 18:30 start, move the start to 18:30, or decline the encore to finish by 20:00. If an earlier agreed start was 18:30, a simple yes is enough. Never allow music after 20:00.',
        hint: bi(
          'Сложи продолжительность программы и биса. Можно ли начать раньше?',
          'Add the concert and the encore together. Could the band start earlier?'
        ),
        why: bi(
          'С бисом нужно ровно 90 минут. Он поместится с 18.30 до 20.00. При более позднем старте от биса можно отказаться.',
          'Including the encore takes exactly 90 minutes, from 18.30 to 20.00. If the concert starts later, you can drop the encore.'
        ),
      },
      {
        id: '07.10',
        kind: 'talk',
        context: concertPlan,
        lines: [['bociana', 'Co mam powiedzieć muzykom?']],
        prompt: bi(
          'Подтверди время выступления и напомни о просьбе насчёт звука.',
          'Confirm the performance times and the request about the sound.'
        ),
        sample: 'W sobotę gramy od 18.30 do 20.00, razem z bisem. Bas trochę ciszej, dobrze?',
        goal: 'Confirm a feasible start and end, and ask for quieter bass. Accept 18:30–20:00 with encore, or a start from 18:30 to 18:45 and 75 minutes without encore. Respect any plan already agreed in the conversation.',
        hint: bi(
          'Для промежутка времени пригодится od… do… Вспомни, что мешало Рудеку.',
          'Use od… do… to give a time range. Remember what bothered Rudek.'
        ),
        why: bi(
          'Назови время начала и окончания. Затем напомни про бас. Bas trochę ciszej — короткая разговорная формулировка.',
          'The band needs start and end times and a clear request about the bass. Bas trochę ciszej is a brief, conversational way to put it.'
        ),
      },
    ],
  },
  {
    id: '08a',
    kind: 'listen',
    actor: 'professor',
    title: bi('Другой вход', 'The other entrance'),
    goal: bi(
      'Профессор играет в оркестре. Уточни, где он сейчас и какой вход ему нужен.',
      'The professor is in the orchestra. Find out where he is and which entrance he needs.'
    ),
    tasks: [
      {
        id: '08.01',
        kind: 'choice',
        context: 'Profesor gra dziś w orkiestrze.',
        listen: professorCall,
        prompt: bi(
          'У какого входа профессор сейчас и какой ему нужен?',
          'Which entrance is the professor at and which one does he need?'
        ),
        options: [
          'Jest przy parku. Szuka wejścia głównego.',
          'Jest przy wejściu głównym. Szuka wejścia od strony parku.',
          'Jest przy szkole. Szuka wejścia głównego.',
        ],
        correct: [1],
        hint: bi(
          'Отдели место, где профессор вышел из автобуса, от того, где он стоит сейчас.',
          'Distinguish where he got off the bus from where he is standing now.'
        ),
        why: bi(
          'У школы профессор сделал пересадку. Он уже у главного входа. На табличке музыкантов направляют к входу со стороны парка.',
          'The professor changed at the school and is now at the main entrance. The sign directs musicians to the entrance on the park side.'
        ),
      },
      {
        id: '08.02',
        kind: 'choice',
        lines: [['professor', 'Stoję przed głównym wejściem. Co teraz?']],
        prompt: bi(
          'Вежливо спроси, что профессор видит слева от себя.',
          'Ask the professor politely what he can see on his left.'
        ),
        options: [
          'Którędy pan przyszedł?',
          'Czy park jest otwarty?',
          'Co ma pan po lewej stronie?',
        ],
        correct: [2],
        hint: bi(
          'Вспомни, как сказать «с левой стороны».',
          'Look for the expression meaning “on the left-hand side”.'
        ),
        why: bi(
          'Po lewej stronie значит «слева». Którędy спрашивает о пути, которым профессор сюда пришёл.',
          'Po lewej stronie means “on the left”. Którędy asks which way the professor came.'
        ),
      },
      {
        id: '08.03',
        kind: 'type',
        context: 'Zanim ___ do budynku, proszę do mnie zadzwonić.\n(wejść, pan)',
        prompt: bi(
          'Вставь два слова. Попроси профессора позвонить, прежде чем он войдёт.',
          'Fill in two words. Ask the professor to call before he goes inside.'
        ),
        answers: ['pan wejdzie', 'wejdzie pan'],
        hint: bi(
          'Вежливое pan сочетается с глаголом в третьем лице единственного числа.',
          'The polite pan takes a verb in the third person singular.'
        ),
        why: bi(
          'После zanim здесь подойдут оба порядка слов — pan wejdzie и wejdzie pan. Сначала звонок, потом вход.',
          'Both pan wejdzie and wejdzie pan fit after zanim here. First he calls, then he goes in.'
        ),
      },
    ],
  },
  {
    id: '08b',
    kind: 'voiceAdventure',
    actor: 'professor',
    title: bi('Где мои очки?', 'Where are my glasses?'),
    goal: bi(
      'Проведи профессора к нужной двери. Измени маршрут, если путь закрыт.',
      'Guide the professor to the right door. Change the route if the way is blocked.'
    ),
    tasks: [
      {
        id: '08.04',
        kind: 'choice',
        context: route,
        lines: [
          ['professor', 'Po lewej mam piekarnię, przed sobą bramę na podwórko. Którędy iść?'],
        ],
        prompt: bi(
          'Выбери один из двух путей для профессора.',
          'Choose a route for the professor.'
        ),
        options: ['Proszę przejść przez podwórko.', 'Proszę skręcić w lewo i minąć piekarnię.'],
        correct: [0, 1],
        hint: bi(
          'Przez значит «через», minąć — «пройти мимо». Оба пути ведут к парку.',
          'Przez means “through” and minąć means “go past”. Both routes lead to the park.'
        ),
        why: bi(
          'К двери можно пройти через двор или по дороге мимо пекарни. Профессор идёт по твоей подсказке.',
          'You can reach the door through the courtyard or past the bakery. The professor follows your directions.'
        ),
      },
      {
        id: '08.05',
        kind: 'respond',
        context: route,
        lines: [['professor', 'Brama zamknięta! Co mam teraz zrobić?']],
        prompt: bi(
          'Двор закрыт. Подскажи другой путь к парку.',
          'The courtyard is closed. Give a different route to the park.'
        ),
        sample: 'Proszę ominąć podwórko, minąć piekarnię i iść wzdłuż parku.',
        goal: 'Redirect the professor away from the closed courtyard past the bakery toward the park. Do not send him through the gate.',
        hint: bi(
          'Ominąć — обойти преграду. Minąć — пройти мимо ориентира.',
          'Ominąć means to go around an obstacle. Minąć means to pass a landmark.'
        ),
        why: bi(
          'Ominąć podwórko — обойти двор. Minąć piekarnię — пройти мимо пекарни. Дальше путь идёт вдоль парка.',
          'Ominąć podwórko means to avoid the courtyard. Minąć piekarnię means to pass the bakery. The route then follows the edge of the park.'
        ),
        branch: {
          after: '08.04',
          choice: 1,
          override: {
            lines: [['professor', 'Mijam piekarnię. Dobrze idę?']],
            prompt: bi(
              'Подтверди маршрут и подскажи, как идти дальше.',
              'Confirm the route and tell the professor where to go next.'
            ),
            sample: 'Tak, teraz proszę iść wzdłuż parku.',
            goal: 'Confirm that the professor is on the right route past the bakery and tell him to walk along the park toward the musicians’ entrance.',
            hint: bi(
              'Как сказать «вдоль парка»? Начни с Tak, teraz proszę…',
              'How do you say “along the park”? Start with Tak, teraz proszę…'
            ),
            why: bi(
              'Профессор уже у пекарни. Wzdłuż parku направляет его вдоль парка к нужному входу.',
              'The professor is already at the bakery. Wzdłuż parku directs him along the park towards the right entrance.'
            ),
          },
        },
      },
      {
        id: '08.06',
        kind: 'respond',
        context: 'Profesor dotarł do parku. Wejście dla muzyków — zielone drzwi od strony parku.',
        lines: [['professor', 'Czy mam wrócić do głównego wejścia?']],
        prompt: bi(
          'Останови профессора и назови примету нужной двери.',
          'Stop the professor from turning back and describe the right door.'
        ),
        sample: 'Nie, proszę poszukać zielonych drzwi od strony parku.',
        goal: 'Keep the professor near the park and direct him to the green door. Accept a clear direction without an explicit “nie”.',
        hint: bi(
          'Чтобы попросить поискать нужную дверь, попробуй proszę poszukać…',
          'Try proszę poszukać… to ask him to look for the right door.'
        ),
        why: bi(
          'После poszukać нужен родительный падеж. Zielone drzwi превращается в zielonych drzwi.',
          'Poszukać takes the genitive, so zielone drzwi becomes zielonych drzwi.'
        ),
      },
      {
        id: '08.07',
        kind: 'respond',
        lines: [['professor', 'Znalazłem drzwi. A gdzie były okulary? Na nosie!']],
        prompt: bi(
          'Профессор у цели. Ответь на его шутку.',
          'The professor has arrived. Respond to his joke.'
        ),
        sample: 'Dobrze, że nie trzeba było po nie wracać!',
        goal: 'Accept any friendly, relevant Polish response to the joke about finding his glasses on his nose. The directions are already complete.',
        hint: bi(
          'Можно начать с Całe szczęście… — «Какое счастье…».',
          'You could start with Całe szczęście… meaning “What a relief…”'
        ),
        why: bi(
          'Профессор всё это время носил очки. В форме po nie слово nie заменяет okulary.',
          'The professor was wearing his glasses all along. In po nie, the pronoun nie refers to okulary.'
        ),
      },
    ],
  },
  {
    id: '08c',
    kind: 'writing',
    actor: 'karolina',
    title: bi('Объявление на двери', 'A notice on the door'),
    goal: bi(
      'Напиши объявление для гостей. Передай ту же новость другу голосом.',
      'Write a notice for guests. Give a friend the same news in a voice message.'
    ),
    tasks: [
      {
        id: '08.08',
        kind: 'write',
        picture: 'door',
        context:
          'Godzinę później zamknięto również główne wejście. Goście mogą wejść od strony parku.',
        prompt: bi(
          'Напиши для гостей короткое объявление на дверь. Сообщи, что изменилось и куда идти.',
          'Write a short notice for guests to put on the door. Explain what changed and where to go.'
        ),
        sample: 'Wejście główne zamknięte. Prosimy wejść od strony parku.',
        goal: 'Write a concise public notice that the main entrance is closed and guests should enter from the park side.',
        hint: bi(
          'Для общего объявления пригодится Prosimy…',
          'Prosimy… works well in a public notice.'
        ),
        why: bi(
          'В объявлении можно опустить jest. Wejście główne zamknięte — короткая и понятная надпись.',
          'A notice can omit jest. Wejście główne zamknięte is a concise way to say that the main entrance is closed.'
        ),
      },
      {
        id: '08.09',
        kind: 'respond',
        context: 'Komunikat klubu — wejście główne zamknięte, wejście od strony parku otwarte.',
        prompt: bi(
          'Передай ту же новость другу в голосовом сообщении.',
          'Give a friend the same news in a voice message.'
        ),
        sample: 'Hej, główne wejście już zamknęli. Wejdź od strony parku.',
        goal: 'Tell a friend informally that the main entrance is closed and they should enter on the park side. Keep the facts, change the register.',
        hint: bi(
          'Вместо обращения ко всем гостям обратись к одному другу на ty.',
          'Speak to one friend using ty rather than addressing all the guests.'
        ),
        why: bi(
          'Wejdź — просьба к одному знакомому человеку. В объявлении для всех подходит Prosimy wejść.',
          'Wejdź is an instruction to one person you know. Prosimy wejść works for a public notice.'
        ),
      },
      {
        id: '08.10',
        kind: 'write',
        context: 'Inny budynek. Wejście od strony ulicy, naprzeciwko apteki.',
        prompt: bi(
          'Попроси курьера подождать у входа и объясни, как его найти.',
          'Ask the courier to wait at the entrance and explain how to find it.'
        ),
        sample: 'Proszę zaczekać przy wejściu od strony ulicy, naprzeciwko apteki.',
        goal: 'Politely ask a courier to wait at the street-side entrance opposite the pharmacy. Include both landmarks.',
        hint: bi(
          'Вспомни, как попросить подождать и сказать «напротив».',
          'Recall how to ask someone to wait and say “opposite”.'
        ),
        why: bi(
          'После naprzeciwko нужен родительный падеж. Напротив аптеки — naprzeciwko apteki.',
          'Naprzeciwko takes the genitive. Apteka becomes apteki in naprzeciwko apteki.'
        ),
      },
    ],
  },
  {
    id: '09a',
    kind: 'advanced',
    actor: 'rudek',
    title: bi('После последней песни', 'After the last song'),
    goal: bi(
      'О чём ещё попросил сосед? Сравни два решения.',
      'What else did the neighbour ask for? Compare two solutions.'
    ),
    tasks: [
      {
        id: '09.01',
        kind: 'choice',
        context: 'Ogłoszenie klubu\n' + clubNotice,
        lines: [['rudek', request]],
        prompt: bi(
          'Выбери начало новой просьбы Рудека.',
          'Choose the part that introduces Rudek’s additional request.'
        ),
        options: ['Doceniam to.', 'Zależy mi jeszcze na tym, żeby…', 'Zmniejszymy głośność basu.'],
        correct: [1],
        hint: bi(
          'Найди слова со смыслом «Для меня ещё важно…».',
          'Look for words that mean “It also matters to me…”'
        ),
        why: bi(
          'Zależy mi na tym, żeby… помогает мягко объяснить просьбу. Слово jeszcze добавляет ещё одно условие.',
          'Zależy mi na tym, żeby… explains a request gently. Jeszcze signals something extra.'
        ),
      },
      {
        id: '09.02',
        kind: 'write',
        actor: 'szarlotka',
        lines: [['rudek', request], ...ideas],
        prompt: bi(
          'Объясни по-польски, почему предложение Шарлотки звучит смешно.',
          'Explain in Polish what makes Szarlotka’s suggestion funny.'
        ),
        sample:
          'Teodor projektuje skomplikowany wózek, a ona proponuje po prostu podnieść krzesła.',
        goal: 'Explain why the simple idea of lifting chairs is funny next to Teodor’s elaborate trolley or staircase redesign. Accept paraphrases.',
        hint: bi(
          'Сравни, сколько работы потребуется каждому из героев.',
          'Compare how much work each character’s idea would take.'
        ),
        why: bi(
          'Теодор уже готов перестраивать лестницу. Шарлотке достаточно поднять стулья. Вопрос A gdyby tak… вводит неожиданную идею.',
          'Teodor is ready to rebuild the stairs. Szarlotka would just lift the chairs. A gdyby tak… introduces a fresh suggestion.'
        ),
      },
      {
        id: '09.03',
        kind: 'write',
        lines: [['rudek', request]],
        context: 'Rudek zgodzi się na koncert, o ile…',
        prompt: bi(
          'Закончи предложение с o ile. Учти просьбу о стульях.',
          'Finish the sentence with o ile. Include the request about chairs.'
        ),
        sample:
          'Rudek zgodzi się na koncert, o ile po koncercie nie będziemy przesuwać krzeseł po podłodze.',
        goal: 'Complete the given condition about avoiding dragging chairs on the floor after the show. Accept a full sentence with o ile or just the completion.',
        hint: bi(
          'O ile здесь значит «при условии, что». Что важно сделать при уборке?',
          'O ile means “provided that” here. What matters during clean-up?'
        ),
        why: bi(
          'O ile связывает согласие Рудека с условием. Можно пообещать поднять стулья или вынести их без шума.',
          'O ile makes Rudek’s agreement conditional. You can promise to lift the chairs or carry them out quietly.'
        ),
      },
      {
        id: '09.04',
        kind: 'write',
        actor: 'teodor',
        lines: ideas,
        prompt: bi(
          'Сравни идеи героев в двух предложениях. Используй z kolei.',
          'Compare the two ideas in two sentences. Use z kolei.'
        ),
        sample:
          'Teodor chce zbudować wózek. Szarlotka z kolei proponuje przenieść krzesła w rękach.',
        goal: 'Use z kolei in two sentences contrasting Teodor’s trolley project with Szarlotka’s idea of lifting the chairs. Either order is fine.',
        hint: bi(
          'Начни вторую фразу с имени другого героя и добавь z kolei.',
          'Start the second sentence with the other character’s name and add z kolei.'
        ),
        why: bi(
          'Z kolei — «в свою очередь». Так удобно перейти от одного мнения к другому.',
          'Z kolei means “in turn”. It shifts attention from one person’s idea to the other’s.'
        ),
      },
    ],
  },
  {
    id: '09b',
    kind: 'roleplay',
    actor: 'rudek',
    title: bi('Последняя деталь', 'One last detail'),
    goal: bi(
      'Предложи способ тихо убрать зал. Уточни, что именно закончится к восьми.',
      'Suggest a way to tidy up quietly. Clarify what exactly will be over by eight.'
    ),
    tasks: [
      {
        id: '09.05',
        kind: 'talk',
        context: 'Rudek prosi, żeby nie ciągnąć krzeseł po podłodze.',
        lines: [['rudek', 'No dobrze, a jak zamierzacie posprzątać po koncercie?']],
        prompt: bi(
          'Предложи Рудеку способ тихо убрать стулья.',
          'Tell Rudek how you could put the chairs away quietly.'
        ),
        sample: 'Podniesiemy krzesła i wyniesiemy je bez szurania.',
        goal: 'Propose a practical way to clear chairs quietly without scraping them along the floor. Accept any feasible quiet solution.',
        hint: bi(
          'Пригодятся podnieść — поднять и bez szurania — без скрежета.',
          'Try podnieść for “lift” and bez szurania for “without scraping”.'
        ),
        why: bi(
          'Podniesiemy и wyniesiemy показывают конкретные действия. Сосед теперь знает, как вы избежите шума.',
          'Podniesiemy and wyniesiemy name specific actions. Your neighbour knows how you will avoid the noise.'
        ),
      },
      {
        id: '09.06',
        kind: 'talk',
        context: 'Ogłoszenie klubu\n' + clubNotice,
        lines: [['rudek', 'Czyli o ósmej wszyscy będą już w domu?']],
        prompt: bi(
          'Уточни, что обещал клуб и что ещё предстоит сделать.',
          'Clarify what the club promised and what will still need doing.'
        ),
        sample: 'Niezupełnie. Do ósmej skończymy grać, a potem jeszcze posprzątamy.',
        goal: 'Clarify that the music ends by 20:00 but tidying up is still needed. Do not promise that everyone will be home by then.',
        hint: bi(
          'Можно начать с Niezupełnie — «Не совсем». Когда нужно закончить играть?',
          'You can start with Niezupełnie, “Not quite”. When must the music stop?'
        ),
        why: bi(
          'В объявлении есть срок для музыки. Время ухода гостей в нём не указано.',
          'The notice gives a deadline for the music. It doesn’t say when the guests will leave.'
        ),
      },
      {
        id: '09.07',
        kind: 'write',
        context: 'Ustalenia — muzyka do 20.00, potem ciche sprzątanie bez szurania krzesłami.',
        prompt: bi(
          'Напиши соседям, когда закончится музыка и как вы тихо уберёте зал.',
          'Write a notice to the neighbours saying when the music will stop and how you’ll tidy up quietly.'
        ),
        sample:
          'Drodzy Sąsiedzi, skończymy grać najpóźniej o 20.00. Po koncercie przeniesiemy krzesła bez szurania. Dziękujemy za wyrozumiałość!',
        goal: 'Write a short notice for neighbours promising the music will stop by 20:00 and explaining a concrete quiet clean-up method.',
        hint: bi(
          'Обратись ко всем соседям и укажи, что будет до восьми и после концерта.',
          'Address all the neighbours. Mention what will happen by eight and after the concert.'
        ),
        why: bi(
          'Drodzy Sąsiedzi — обращение ко всему дому. Najpóźniej уточняет предельное время, а po koncercie вводит следующий шаг.',
          'Drodzy Sąsiedzi addresses everyone in the building. Najpóźniej sets the deadline and po koncercie leads into the next step.'
        ),
      },
    ],
  },
  {
    id: '09c',
    kind: 'challenge',
    actor: 'karolina',
    title: bi('Встреча в библиотеке', 'A library event'),
    goal: bi(
      'Прочитай сообщение из библиотеки и объясни другу, что изменилось.',
      'Read the library notice and tell a friend what has changed.'
    ),
    tasks: [
      {
        id: '09.08',
        kind: 'choice',
        context: libraryNotice,
        prompt: bi(
          'В календаре стоит «środa, 17.00». Выбери обновлённую запись.',
          'Your calendar says “środa, 17.00”. Choose the updated entry.'
        ),
        options: ['Niedziela, 18.30', 'Środa, 17.00', 'Niedziela, 17.00'],
        correct: [2],
        hint: bi(
          'Вспомни, какое слово вводит новый день при переносе встречи.',
          'Recall which word introduces the new day when rescheduling.'
        ),
        why: bi(
          'Ze środy na niedzielę значит «со среды на воскресенье». Godzina bez zmian оставляет в силе 17.00.',
          'Ze środy na niedzielę means “from Wednesday to Sunday”. Godzina bez zmian means 17.00 still stands.'
        ),
      },
      {
        id: '09.09',
        kind: 'respond',
        actor: 'dzejson',
        context: libraryNotice,
        listen: 'Czekam od strony parku, tak jak w klubie.',
        prompt: bi(
          'Послушай друга. Поправь его и объясни, почему вход перенесли.',
          'Listen to your friend. Correct him and explain why the entrance has moved.'
        ),
        sample: 'Tym razem wejdź od strony szkoły, bo trwa remont.',
        goal: 'Direct a friend to the entrance on the school side and mention the renovation. Park-side directions are no longer correct.',
        hint: bi(
          'В объявлении ищи ориентир после od strony и причину после z powodu.',
          'Look for the landmark after od strony and the reason after z powodu.'
        ),
        why: bi(
          'В клуб входили со стороны парка. Из-за ремонта в библиотеку сейчас входят со стороны школы.',
          'The club entrance was on the park side. Because of the renovation, the library entrance is on the school side.'
        ),
      },
      {
        id: '09.10',
        kind: 'respond',
        context: 'Po spotkaniu prosimy o ciszę na korytarzu.',
        lines: [['karolina', 'Chodźmy na korytarz, tam sobie pogadamy!']],
        prompt: bi(
          'Предложи друзьям другое место для разговора и объясни почему.',
          'Suggest somewhere else to chat with your friends and explain why.'
        ),
        sample: 'Może wyjdziemy przed budynek? Na korytarzu poproszono nas o ciszę.',
        goal: 'Suggest another suitable location for a chat and explain that people were asked to keep the corridor quiet.',
        hint: bi(
          'Начни с Może… и вспомни просьбу библиотеки.',
          'Start with Może… and remember what the library asked visitors to do.'
        ),
        why: bi(
          'Może wyjdziemy…? — дружеское предложение. Можно предложить любое место, где разговор никому не помешает.',
          'Może wyjdziemy…? is a friendly suggestion. Any place where talking won’t disturb people can work.'
        ),
      },
      {
        id: '09.11',
        kind: 'respond',
        actor: 'dzejson',
        lines: [['dzejson', 'Czyli w środę o siedemnastej, od strony parku?']],
        prompt: bi(
          'Без объявления перед глазами поправь день и вход в библиотеку. В том же сообщении подтверди время.',
          'Without looking at the notice, correct the day and the library entrance. Confirm the time in the same message.'
        ),
        sample:
          'Spotkanie jest w niedzielę, nadal o siedemnastej. Wejdź od strony szkoły, nie od parku.',
        goal: 'Convey all three details in one message: Sunday, 17:00, entrance on the school side. Accept natural spoken times and a clear confirmation that the original hour is unchanged.',
        hint: bi(
          'Вспомни, что изменилось в календаре и какой ориентир заменил парк.',
          'Recall the calendar change and which landmark replaced the park.'
        ),
        why: bi(
          'В воскресенье в 17.00, вход со стороны школы. А вот и отзыв Рудека о концерте! «Tym razem zasnąłem już przy drugiej piosence. To komplement.»',
          'Sunday at 17.00, entrance on the school side. And here’s Rudek’s concert review! “Tym razem zasnąłem już przy drugiej piosence. To komplement.”'
        ),
      },
    ],
  },
];
