import { bi, type Lesson, type Line } from './schema.ts';

const question: Line[] = [
  ['karolina', 'Pasuje ci środa o szóstej?'],
  ['teodor', 'O szóstej? Wtedy jeszcze śpię!'],
];
const clarification: Line[] = [
  ['karolina', 'Chodzi mi o osiemnastą.'],
  ['teodor', 'A, to co innego. Tylko że pracuję do osiemnastej.'],
];
const agreement: Line[] = [
  ['karolina', 'To może o osiemnastej trzydzieści?'],
  ['teodor', 'Pół godziny wystarczy. Będę na czas.'],
];
const interview: Line[] = [
  ['karolina', 'Szarlotko, masz już bilet?'],
  ['szarlotka', 'Tak. Autobus odjeżdża o osiemnastej dziesięć. Jadę piętnaście minut.'],
  ['karolina', 'A od przystanku?'],
  ['szarlotka', 'Dwie minuty pieszo. Z plecakiem trzy.'],
];

export const first: Lesson[] = [
  {
    id: '01a',
    glossary: {
      'pasuje mi': bi('мне подходит', 'works for me'),
      środa: bi('среда', 'Wednesday'),
      'mam czas': bi('у меня есть время', 'I’m free'),
      dopiero: bi('только, не раньше', 'not until'),
      'od osiemnastej': bi('с шести вечера', 'from 6 pm'),
      'umówmy się': bi('давай договоримся о встрече', 'let’s arrange to meet'),
      środę: bi('среду', 'Wednesday'),
    },
    kind: 'mixed',
    title: bi('Подходит среда?', 'Does Wednesday work?'),
    actor: 'karolina',
    goal: bi(
      'Выбери удобное время и собери фразу.',
      'Pick a time that works and build the sentence.'
    ),
    tasks: [
      {
        id: '01.01',
        noGloss: ['pasuje mi'],
        kind: 'choice',
        prompt: bi('Что говорит Каролина?', 'What does Karolina mean?'),
        lines: [['karolina', 'Pasuje mi środa.']],
        options: [
          bi('В среду я занята.', 'I’m busy on Wednesday.'),
          bi('Мне подходит среда.', 'Wednesday works for me.'),
          bi('Я перепутала день.', 'I mixed up the days.'),
        ],
        correct: [1],
        hint: bi(
          'Каролине предложили день для репетиции.',
          'Someone suggested a day for rehearsal.'
        ),
        why: bi(
          'Pasuje mi значит «мне подходит». Чтобы отказаться, добавь nie перед pasuje.',
          'Pasuje mi means “works for me”. Add nie before pasuje to turn the invitation down.'
        ),
      },
      {
        id: '01.02',
        kind: 'pairs',
        prompt: bi(
          'Соедини польские слова с переводом.',
          'Match each Polish word with its meaning.'
        ),
        pairs: [
          ['próba', bi('репетиция', 'rehearsal')],
          ['termin', bi('назначенное время', 'scheduled time')],
          ['dopiero', bi('только (не раньше)', 'only (no earlier than)')],
        ],
        hint: bi(
          'Одно слово обозначает мероприятие, другое — время его проведения.',
          'One word names the event and another refers to its scheduled time.'
        ),
        why: bi(
          'Termin próby — время репетиции. Dopiero w środę — только в среду.',
          'Termin próby is the rehearsal time. Dopiero w środę means “not until Wednesday”.'
        ),
      },
      {
        id: '01.03',
        actor: 'teodor',
        kind: 'order',
        prompt: bi('Собери перевод из слов.', 'Build the Polish translation.'),
        context: bi('Могу только после шести.', 'I can only make it after six.'),
        words: ['szóstej', 'Mogę', 'od', 'dopiero', 'po', 'szósta'],
        answers: ['Mogę dopiero po szóstej', 'Dopiero po szóstej mogę', 'Mogę po szóstej dopiero'],
        hint: bi(
          'Сначала скажи «могу». Затем уточни, с какого момента.',
          'Start with “I can”, then say how early you can make it.'
        ),
        why: bi(
          'Dopiero po szóstej — только после шести. Ровно в шесть ещё рано.',
          'Dopiero po szóstej means “only after six”. Six on the dot is still too early.'
        ),
      },
      {
        id: '01.04',
        noGloss: ['dopiero', 'od osiemnastej'],
        actor: 'teodor',
        kind: 'choice',
        prompt: bi('Есть ли у Теодора время в 17:00?', 'Is Teodor free at 17:00?'),
        lines: [['teodor', 'Mam czas dopiero od osiemnastej.']],
        options: ['Tak', 'Nie'],
        correct: [1],
        hint: bi('Сравни siedemnasta и osiemnasta.', 'Compare siedemnasta and osiemnasta.'),
        why: bi(
          'Dopiero od osiemnastej — не раньше 18:00. В пять Теодор ещё занят.',
          'Dopiero od osiemnastej means “not until 18:00”. Teodor is still busy at five.'
        ),
      },
      {
        id: '01.05',
        kind: 'type',
        prompt: bi(
          'Сегодня вторник. Назначим встречу на среду. Впиши пропущенный предлог.',
          'It’s Tuesday. Let’s set the meeting for Wednesday. Type the missing preposition.'
        ),
        context: 'Umówmy się ___ środę.',
        answers: ['na'],
        hint: bi(
          'Мы выбираем дату будущей встречи.',
          'We’re setting the date of a future meeting.'
        ),
        why: bi(
          'Назначаем встречу на среду — umówmy się na środę. Про день самой встречи говорим spotykamy się w środę.',
          'Use umówmy się na środę to set the date. Use spotykamy się w środę to say when you are meeting.'
        ),
      },
    ],
  },
  {
    id: '01b',
    glossary: {
      'pasuje ci': bi('тебе подходит', 'works for you'),
      środa: bi('среда', 'Wednesday'),
      'o szóstej': bi('в шесть', 'at six'),
      wtedy: bi('тогда', 'then'),
      jeszcze: bi('ещё', 'still'),
      śpię: bi('я сплю', 'I’m asleep'),
      'chodzi mi o': bi('я имею в виду', 'I mean'),
      osiemnastą: bi('шесть вечера', '6 pm'),
      'to co innego': bi('это другое дело', 'that’s different'),
      'tylko że': bi('вот только', 'except that'),
      pracuję: bi('я работаю', 'I work'),
      'do osiemnastej': bi('до шести вечера', 'until 6 pm'),
      'to może': bi('тогда, может', 'how about'),
      'o osiemnastej trzydzieści': bi('в полседьмого вечера', 'at 6:30 pm'),
      'pół godziny': bi('полчаса', 'half an hour'),
      wystarczy: bi('хватит', 'is enough'),
      'będę na czas': bi('я буду вовремя', 'I’ll be on time'),
    },
    kind: 'story',
    title: bi('Шесть или восемнадцать?', 'Six or eighteen?'),
    actor: 'karolina',
    goal: bi(
      'Послушай разговор. Из-за чего герои не поняли друг друга?',
      'Listen to the conversation. What caused the misunderstanding?'
    ),
    tasks: [
      {
        id: '01.06',
        noGloss: ['o szóstej'],
        kind: 'choice',
        prompt: bi('Что Каролине стоит уточнить?', 'What should Karolina clarify?'),
        lines: question,
        options: ['Ile osób przyjdzie.', 'Jak dojechać.', 'O którą szóstą chodzi.'],
        correct: [2],
        hint: bi(
          'Теодор в это время обычно спит. Какое время суток он имеет в виду?',
          'Teodor is usually asleep at that time. Which part of the day does he mean?'
        ),
        why: bi(
          'O szóstej может означать шесть утра или вечера. Уточнить можно словами rano или wieczorem.',
          'O szóstej can mean six in the morning or evening. Add rano or wieczorem to clarify.'
        ),
      },
      {
        id: '01.07',
        noGloss: ['do osiemnastej', 'osiemnastą', 'pół godziny'],
        kind: 'choice',
        prompt: bi(
          'Какое время предложила Каролина перед последней репликой Теодора?',
          'What time did Karolina suggest just before Teodor’s last line?'
        ),
        lines: [...clarification, agreement[1]],
        options: [
          'To może o osiemnastej trzydzieści?',
          'To może rano o szóstej?',
          'W takim razie zacznijmy kwadrans wcześniej.',
        ],
        correct: [0],
        hint: bi('Теодору нужно полчаса после работы.', 'Teodor needs half an hour after work.'),
        why: bi(
          'Теодор заканчивает в 18:00. Pół godziny — полчаса. К 18:30 он успеет.',
          'Teodor finishes at 18:00. Pół godziny is half an hour, so he can get there by 18:30.'
        ),
      },
      {
        id: '01.08',
        noGloss: ['pracuję', 'do osiemnastej'],
        actor: 'teodor',
        kind: 'write',
        prompt: bi(
          'Почему Теодору не подошло время даже после уточнения? Ответь по-польски.',
          'Why didn’t the time work for Teodor even after the clarification? Answer in Polish.'
        ),
        lines: clarification,
        sample: 'O osiemnastej dopiero kończy pracę.',
        goal: 'Wyjaśnij, że Teodor pracuje do 18.00 lub że potrzebuje czasu, żeby po pracy dotrzeć na próbę. Sama pomyłka z porankiem nie wyjaśnia drugiej trudności.',
        hint: bi('Обрати внимание на pracuję do…', 'Notice the phrase pracuję do…'),
        why: bi(
          'Ключ к ответу — do osiemnastej, до шести вечера. К этому часу Теодор только освобождается.',
          'Do osiemnastej means “until six in the evening”. That’s when Teodor gets off work.'
        ),
      },
      {
        id: '01.09',
        noGloss: ['środa', 'o szóstej', 'osiemnastą', 'o osiemnastej trzydzieści'],
        actor: 'szarlotka',
        kind: 'write',
        prompt: bi(
          'Напиши Шарлотке по-польски, когда будет репетиция и в чём была путаница.',
          'Write to Szarlotka in Polish. Tell her when the rehearsal is and explain the mix-up.'
        ),
        lines: [...question, ...clarification, ...agreement],
        sample: 'Próba będzie w środę o 18.30. Teodor myślał, że chodzi o szóstą rano.',
        goal: 'Podaj w wiadomości, że próba jest w środę o 18.30, i wyjaśnij, że Teodor początkowo zrozumiał „o szóstej” jako szóstą rano. Akceptuj różne sposoby podania godziny.',
        hint: bi(
          'В одном предложении укажи день и время, во втором объясни, что подумал Теодор.',
          'Give the day and time in one sentence, then say what Teodor thought.'
        ),
        why: bi(
          'Сначала друзья перепутали утро и вечер. Потом сдвинули встречу ещё на полчаса из-за работы.',
          'First they mixed up morning and evening. Then they moved the meeting back half an hour because of work.'
        ),
      },
    ],
  },
  {
    id: '01c',
    glossary: {
      'w środę': bi('в среду', 'on Wednesday'),
      'wpół do siódmej': bi('половина седьмого', 'half past six'),
      wieczorem: bi('вечером', 'in the evening'),
      'o szóstej': bi('в шесть', 'at six'),
      rano: bi('утром', 'in the morning'),
      nie: bi('нет', 'no'),
      kalendarz: bi('календарь', 'calendar'),
      kiedy: bi('когда', 'when'),
      'w końcu': bi('всё-таки', 'after all'),
      próba: bi('репетиция', 'rehearsal'),
    },
    kind: 'speaking',
    title: bi('Подтверди время', 'Confirm the time'),
    actor: 'karolina',
    goal: bi('Подтверди день и время вслух.', 'Confirm the day and time out loud.'),
    tasks: [
      {
        id: '01.10',
        kind: 'speak',
        prompt: bi('Повтори за Каролиной.', 'Repeat after Karolina.'),
        lines: [['karolina', 'W środę o wpół do siódmej wieczorem.']],
        answers: ['W środę o wpół do siódmej wieczorem', 'W środę o wpół do 7 wieczorem'],
        hint: bi(
          'Попробуй сначала отдельно произнести wpół do siódmej.',
          'Try saying wpół do siódmej on its own first.'
        ),
        why: bi(
          'Wpół do siódmej — половина седьмого. До семи осталось полчаса.',
          'Wpół do siódmej means “half past six”. There’s half an hour left until seven.'
        ),
      },
      {
        id: '01.11',
        actor: 'teodor',
        kind: 'speak',
        prompt: bi(
          'Вернись к началу разговора и прочитай ответ Каролины.',
          'Go back to the start of the conversation and read Karolina’s reply.'
        ),
        lines: [
          ['teodor', 'O szóstej rano?'],
          ['karolina', 'Nie, o szóstej wieczorem.'],
        ],
        answers: [
          'Nie, o szóstej wieczorem',
          'Nie o szóstej wieczorem',
          'Nie o 6 wieczorem',
          'Nie, o 6 wieczorem',
        ],
        hint: bi('Произнеси только вторую реплику.', 'Say just the second line.'),
        why: bi(
          'Каролина уточняет, что предложила встретиться вечером. Окончательное время они согласуют позже.',
          'Karolina clarifies that she meant the evening. They agree on the final time later.'
        ),
      },
      {
        id: '01.12',
        kind: 'respond',
        prompt: bi('Переведи вслух на польский.', 'Translate into Polish out loud.'),
        context: bi(
          'Мне подходит половина седьмого вечера.',
          'Half past six in the evening works for me.'
        ),
        sample: 'Pasuje mi osiemnasta trzydzieści.',
        goal: 'Potwierdź, że godzina 18.30 pasuje mówiącej osobie. Przyjmij też „Pasuje mi wpół do siódmej wieczorem”, cyfry i inne naturalne tłumaczenia.',
        hint: bi('Начни с Pasuje mi…', 'Start with Pasuje mi…'),
        why: bi(
          'Время можно назвать двумя способами — osiemnasta trzydzieści и wpół do siódmej wieczorem.',
          'You can say osiemnasta trzydzieści or wpół do siódmej wieczorem. Both mean 18:30.'
        ),
      },
      {
        id: '01.13',
        kind: 'respond',
        prompt: bi(
          'Ответь Каролине вслух. Назови день и время.',
          'Answer Karolina out loud. Include the day and time.'
        ),
        context: 'Kalendarz · śr., 18.30',
        lines: [['karolina', 'Kiedy w końcu ta próba?']],
        sample: 'W środę o osiemnastej trzydzieści.',
        goal: 'Odpowiedz po polsku, że próba odbędzie się w środę o 18.30. Wystarczy sam dzień z godziną. Akceptuj zapis cyfrowy i naturalne określenia tej samej pory.',
        hint: bi(
          'Для дня встречи используй w, для времени — o.',
          'Use w for the day of the meeting and o for the time.'
        ),
        why: bi(
          'В календаре śr. означает środa. На вопрос kiedy? отвечаем w środę.',
          'In a calendar śr. stands for środa. To answer kiedy?, use w środę.'
        ),
      },
    ],
  },
  {
    id: '02a',
    kind: 'words',
    actor: 'szarlotka',
    title: bi('Успеешь на автобус?', 'Will you catch the bus?'),
    goal: bi(
      'Вспомни слово. Назови предмет или напечатай ответ.',
      'Recall the word. Name the object or type your answer.'
    ),
    tasks: [
      {
        id: '02.01',
        kind: 'choice',
        prompt: bi('Что значит это слово?', 'What does this word mean?'),
        context: 'Autobus',
        noGloss: ['autobus'],
        options: [bi('Поезд', 'Train'), bi('Автобус', 'Bus'), bi('Велосипед', 'Bicycle')],
        correct: [1],
        hint: bi(
          'Этот транспорт ходит по дорогам и возит много пассажиров.',
          'It travels by road and carries lots of passengers.'
        ),
        why: bi(
          'Autobus — автобус, pociąg — поезд, rower — велосипед.',
          'Autobus is a bus, pociąg is a train and rower is a bicycle.'
        ),
      },
      {
        id: '02.02',
        kind: 'speak',
        picture: 'bag',
        prompt: bi(
          'Что Шарлотка возьмёт с собой? Назови предмет по-польски.',
          'What will Szarlotka take with her? Name the object in Polish.'
        ),
        answers: ['Plecak', 'To jest plecak', 'To plecak'],
        hint: bi(
          'Его носят за спиной. Первая буква — p.',
          'You carry it on your back. It starts with p.'
        ),
        why: bi(
          'Plecak — рюкзак. Сравни со словом plecy — спина.',
          'Plecak means backpack. Compare it with plecy, the word for your back.'
        ),
      },
      {
        id: '02.03',
        kind: 'type',
        prompt: bi('Напиши одно польское слово.', 'Type one Polish word.'),
        context: bi('Остановка общественного транспорта', 'A public transport stop'),
        answers: ['przystanek'],
        hint: bi('Начало слова — przy…', 'The word starts with przy…'),
        why: bi(
          'Przystanek — остановка. Przystanek autobusowy — автобусная остановка.',
          'Przystanek means a stop. A bus stop is a przystanek autobusowy.'
        ),
      },
      {
        id: '02.04',
        kind: 'flash',
        prompt: bi('Вспомни выражение по-польски.', 'Recall the phrase in Polish.'),
        context: bi('Успеть на автобус', 'To catch the bus in time'),
        answers: ['zdążyć na autobus'],
        hint: bi('Начни с глагола zdążyć.', 'Start with the verb zdążyć.'),
        why: bi(
          'Zdążyć na autobus — успеть на автобус. Важно, успеешь ли до отправления.',
          'Zdążyć na autobus means to catch the bus in time. The focus is getting there before it leaves.'
        ),
      },
      {
        id: '02.05',
        kind: 'type',
        prompt: bi(
          'Выбери na или do и поставь przystanek в нужную форму. Напиши оба пропуска через пробел.',
          'Choose na or do and use the right form of przystanek. Type both missing words separated by a space.'
        ),
        context: 'Wysiadam ___ następnym ___.',
        answers: ['na przystanku', 'na następnym przystanku', 'Wysiadam na następnym przystanku'],
        hint: bi(
          'Где ты выходишь? Вспомни окончание местного падежа.',
          'Where are you getting off? Use the locative ending.'
        ),
        why: bi(
          'Wysiadam na następnym przystanku — я выхожу на следующей остановке. В словаре найдёшь przystanek.',
          'Wysiadam na następnym przystanku means “I get off at the next stop”. Przystanku is the locative of przystanek.'
        ),
      },
    ],
  },
  {
    id: '02b',
    kind: 'sounds',
    actor: 'karolina',
    title: bi('Звуки на вокзале', 'Sounds at the station'),
    goal: bi(
      'Сравни два звука, затем произнеси их в предложении.',
      'Compare the sounds, then say them in a sentence.'
    ),
    tasks: [
      {
        id: '02.06',
        kind: 'choice',
        prompt: bi('Какое слово прозвучало?', 'Which word did you hear?'),
        listen: 'Kasza.',
        options: ['kasa', 'kasza'],
        correct: [1],
        hint: bi('Прислушайся к звуку между двумя a.', 'Listen for the sound between the two a’s.'),
        why: bi(
          'В слове kasa («касса») слышно s. В слове kasza («каша») — sz.',
          'Kasa means a ticket office or till. Kasza means groats or porridge. Listen for s versus sz.'
        ),
      },
      {
        id: '02.07',
        actor: 'szarlotka',
        kind: 'choice',
        prompt: bi('Ты слышишь одно и то же слово дважды?', 'Do you hear the same word twice?'),
        listen: 'Kasa. Kasa.',
        options: ['Tak', 'Nie'],
        correct: [0],
        hint: bi(
          'Сравни согласный во втором слоге.',
          'Compare the consonant in the second syllable.'
        ),
        why: bi(
          'Оба раза звучит kasa. В середине слова короткое s.',
          'Both times you hear kasa, with an s in the middle.'
        ),
      },
      {
        id: '02.08',
        kind: 'pairs',
        prompt: bi(
          'Соедини каждую запись с написанием слова.',
          'Match each recording with its spelling.'
        ),
        pairs: [
          [{ audio: 'Proszę.' }, 'proszę'],
          [{ audio: 'Prosię.' }, 'prosię'],
        ],
        hint: bi(
          'Сравни твёрдый sz с мягким ś, который здесь пишется как si.',
          'Listen for sz and the softer ś sound written here as si.'
        ),
        why: bi(
          'Proszę значит «пожалуйста». Prosię — поросёнок. На вокзале пригодится фраза Poproszę bilet.',
          'Proszę means “please”. Prosię is a piglet. At the station, try Poproszę bilet.'
        ),
      },
      {
        id: '02.09',
        kind: 'speak',
        prompt: bi(
          'Повтори обе фразы подряд. Следи за s и sz.',
          'Repeat both sentences together. Listen for s and sz.'
        ),
        lines: [['karolina', 'Kasa jest obok baru. Kasza jest w menu.']],
        answers: [
          'Kasa jest obok baru. Kasza jest w menu.',
          'Kasa jest obok baru kasza jest w menu',
        ],
        hint: bi('Сначала скажи отдельно kasa и kasza.', 'First say kasa and kasza on their own.'),
        why: bi(
          'Касса рядом с баром, а каша в меню. Прослушай образец ещё раз и сравни со своим произношением.',
          'The till is by the bar, and porridge is on the menu. Replay the example and compare the sounds with your own.'
        ),
      },
    ],
  },
  {
    id: '02c',
    kind: 'radio',
    actor: 'karolina',
    title: bi('Радио «Вовремя»', 'On time radio'),
    goal: bi(
      'Послушай эфир и выясни, успеет ли Шарлотка.',
      'Listen to the show. Will Szarlotka get there in time?'
    ),
    tasks: [
      {
        id: '02.10',
        kind: 'multi',
        prompt: bi(
          'Отметь три слова, которые прозвучали в разговоре.',
          'Select the three words you hear in the conversation.'
        ),
        lines: interview,
        options: ['plecakiem', 'dworcu', 'bilet', 'przystanku', 'tramwaj'],
        correct: [0, 2, 3],
        hint: bi(
          'Слушай и вопросы Каролины, и ответы Шарлотки.',
          'Listen to Karolina’s questions as well as Szarlotka’s answers.'
        ),
        why: bi(
          'Каролина спрашивает о билете и остановке. Шарлотка упоминает рюкзак в выражении z plecakiem.',
          'Karolina asks about a ticket and a stop. Szarlotka mentions her backpack when she says z plecakiem.'
        ),
      },
      {
        id: '02.11',
        kind: 'choice',
        prompt: bi('Верно ли это утверждение?', 'Is this statement true?'),
        context: 'Z plecakiem Szarlotka dotrze do klubu przed 18.30.',
        lines: interview,
        options: ['Prawda', 'Fałsz'],
        correct: [0],
        hint: bi(
          'Сложи время в автобусе и пеший путь с рюкзаком.',
          'Add the bus ride and the walk with the backpack.'
        ),
        why: bi(
          'Автобус отправляется в 18:10. Через 15 минут — остановка, ещё через три — клуб. В 18:28 Шарлотка уже на месте.',
          'The bus leaves at 18:10. After a 15-minute ride and a three-minute walk, Szarlotka arrives at 18:28.'
        ),
      },
      {
        id: '02.12',
        actor: 'szarlotka',
        kind: 'choice',
        prompt: bi('На чём Шарлотка поедет домой?', 'How will Szarlotka get home?'),
        listen: 'Wrócę na dwóch kółkach. Rower czeka w klubie.',
        options: [bi('На велосипеде', 'By bike'), bi('На автобусе', 'By bus')],
        correct: [0],
        hint: bi(
          'Вопрос про обратную дорогу. О скольких колёсах говорит Шарлотка?',
          'This is about the return trip. How many wheels did she mention?'
        ),
        why: bi(
          'Na dwóch kółkach значит «на двух колёсах». В клубе Шарлотку ждёт велосипед.',
          'Na dwóch kółkach means “on two wheels”. Szarlotka’s bicycle is waiting at the club.'
        ),
      },
      {
        id: '02.13',
        kind: 'type',
        prompt: bi(
          'Послушай вопрос и ответь по-польски. Укажи число и единицу времени.',
          'Listen and answer in Polish. Include the number and the unit of time.'
        ),
        context: 'Próba · 18.30',
        listen: 'Ile czasu zostanie ci do próby, jeśli dotrzesz o osiemnastej dwadzieścia osiem?',
        answers: [
          'Dwie minuty',
          '2 minuty',
          'Zostaną mi dwie minuty',
          'Zostaną mi 2 minuty',
          'Zostaną dwie minuty',
          'Zostaną 2 minuty',
        ],
        hint: bi(
          'Вычти время прибытия из времени начала репетиции.',
          'Subtract the arrival time from the rehearsal start time.'
        ),
        why: bi(
          'От 18:28 до 18:30 две минуты. У слова minuta женский род, поэтому dwie minuty.',
          'There are two minutes between 18:28 and 18:30. Minuta is feminine, so say dwie minuty.'
        ),
      },
    ],
  },
  {
    id: '03a',
    kind: 'grammar',
    actor: 'teodor',
    title: bi('Какой зал?', 'Which room?'),
    goal: bi(
      'Посмотри, как меняется окончание после предлога.',
      'Notice how the word ending changes after the preposition.'
    ),
    tasks: [
      {
        id: '03.01',
        kind: 'choice',
        prompt: bi('Выбери форму слова kasa.', 'Choose the right form of kasa.'),
        context: 'Wejście jest obok ___.',
        options: ['kasa', 'kasy', 'kasę'],
        correct: [1],
        hint: bi(
          'Мысленно подставь «около чего?».',
          'Obok takes the genitive. Think of the ending for a feminine noun.'
        ),
        why: bi(
          'Вход рядом с кассой. После obok нужен родительный падеж, как в русском «около кассы».',
          'The entrance is next to the ticket office. After obok, use the genitive, so kasa becomes kasy.'
        ),
      },
      {
        id: '03.02',
        kind: 'type',
        prompt: bi('Впиши подходящую форму слова szatnia.', 'Fill in the right form of szatnia.'),
        context: 'Sala jest naprzeciwko ___.',
        answers: ['szatni'],
        hint: bi(
          'После naprzeciwko нужен тот же падеж, что и после obok.',
          'Naprzeciwko takes the same case as obok.'
        ),
        why: bi(
          'Naprzeciwko szatni — напротив гардероба. В родительном падеже szatnia превращается в szatni.',
          'Naprzeciwko szatni means “opposite the cloakroom”. The genitive of szatnia is szatni.'
        ),
      },
      {
        id: '03.03',
        kind: 'order',
        prompt: bi(
          'Расположи слова в порядке пропусков.',
          'Put the words in the order of the gaps.'
        ),
        context: 'Widzę ___. Stoję obok ___.',
        words: ['szatni', 'szatnię'],
        answers: ['szatnię szatni'],
        hint: bi(
          'Сначала ответь на вопрос «вижу что?». Затем — «стою около чего?».',
          'The first gap is a direct object. The second follows obok.'
        ),
        why: bi(
          'Widzę szatnię — вижу гардероб. Stoję obok szatni — стою рядом с гардеробом.',
          'Widzę szatnię means “I see the cloakroom”. Stoję obok szatni means “I’m standing next to the cloakroom”.'
        ),
      },
      {
        id: '03.04',
        kind: 'order',
        prompt: bi(
          'Собери предложение, начав с Wejście.',
          'Build the sentence starting with Wejście.'
        ),
        context: bi('Вход находится рядом с кассой.', 'The entrance is next to the ticket office.'),
        words: ['kasy', 'znajduje się', 'Wejście', 'obok'],
        answers: ['Wejście znajduje się obok kasy'],
        hint: bi(
          'Найди выражение «находится», затем укажи место.',
          'Find the phrase for “is located”, then give the location.'
        ),
        why: bi(
          'Znajduje się означает «находится». Слова obok kasy вместе указывают место.',
          'Znajduje się means “is located”. Obok kasy goes together to describe the location.'
        ),
      },
      {
        id: '03.05',
        kind: 'type',
        prompt: bi(
          'Что стоит рядом со столом? Впиши название предмета.',
          'What’s beside the table? Fill in the name of the object.'
        ),
        picture: 'chair',
        context: 'Obok stołu stoi ___.',
        answers: ['krzesło'],
        hint: bi('На этом можно сидеть. Первая буква — k.', 'You can sit on it. It starts with k.'),
        why: bi(
          'Obok stołu stoi krzesło — рядом со столом стоит стул. После obok изменилось слово stół.',
          'Obok stołu stoi krzesło means “There is a chair beside the table”. Stół becomes stołu after obok.'
        ),
      },
    ],
  },
  {
    id: '03b',
    kind: 'adventure',
    actor: 'teodor',
    title: bi('Идеальный план', 'The perfect plan'),
    goal: bi(
      'Найди зал и помоги включить микрофон.',
      'Find the room and help get the microphone working.'
    ),
    tasks: [
      {
        id: '03.06',
        kind: 'choice',
        prompt: bi(
          'Гардероба не видно. Как спросишь, где он?',
          'You can’t see the cloakroom. How do you ask where it is?'
        ),
        lines: [['teodor', 'Próba jest naprzeciwko szatni.']],
        options: ['Do której trwa próba?', 'Ile kosztuje bilet?', 'Gdzie jest szatnia?'],
        correct: [2],
        hint: bi(
          'Начни с вопросительного слова «где».',
          'Start with the question word for “where”.'
        ),
        why: bi(
          'Gdzie jest szatnia? — «Где гардероб?» Теодор показывает его на плане.',
          'Gdzie jest szatnia? means “Where is the cloakroom?” Teodor points it out on the map.'
        ),
      },
      {
        id: '03.07',
        kind: 'action',
        prompt: bi('Выбери дверь в зал для репетиции.', 'Choose the rehearsal room door.'),
        context: 'Plan klubu\nKasa ↔ Sala A\nSzatnia ↔ Sala B',
        lines: [['teodor', 'Wejdź do sali naprzeciwko szatni.']],
        options: ['Sala A', 'Sala B'],
        correct: [1],
        hint: bi(
          'На плане стрелка соединяет то, что находится друг напротив друга.',
          'Each arrow connects two places opposite each other.'
        ),
        why: bi(
          'Зал B напротив гардероба. Напротив кассы в зале A идут танцы.',
          'Room B is opposite the cloakroom. A dance class is taking place in room A opposite the ticket office.'
        ),
      },
      {
        id: '03.08',
        actor: 'szarlotka',
        kind: 'action',
        prompt: bi(
          'Из рюкзака нужно достать один предмет. Что и кому передашь?',
          'Take one item out of the backpack. What will you hand over, and to whom?'
        ),
        lines: [['szarlotka', 'Podaj mi kabel z plecaka.']],
        options: ['Książka → Szarlotka', 'Kabel → Teodor', 'Kabel → Szarlotka', 'Książka → Teodor'],
        correct: [2],
        hint: bi('Слово mi указывает на того, кто говорит.', 'Mi means “to me”. Who is speaking?'),
        why: bi(
          'Шарлотка попросила кабель. Теперь микрофон подключён!',
          'Szarlotka asked you for the cable. Now the microphone is connected!'
        ),
      },
      {
        id: '03.09',
        actor: 'szarlotka',
        kind: 'speak',
        prompt: bi(
          'Выбери и произнеси ответ, который означает, что всё отлично слышно.',
          'Choose and say the reply that means you can hear her perfectly.'
        ),
        lines: [['szarlotka', 'Słychać mnie?']],
        context: 'Nic nie słyszę.\nTak, głośno i wyraźnie.\nTrochę za cicho.',
        answers: ['Tak, głośno i wyraźnie', 'Tak głośno i wyraźnie', 'Głośno i wyraźnie'],
        hint: bi(
          'Ищи два слова со значениями «громко» и «отчётливо».',
          'Look for words that mean “loud” and “clear”.'
        ),
        why: bi(
          'Głośno i wyraźnie значит «громко и отчётливо». Trochę za cicho — «немного тиховато».',
          'Głośno i wyraźnie means “loud and clear”. Trochę za cicho means “a little too quiet”.'
        ),
      },
    ],
  },
  {
    id: '03c',
    kind: 'review',
    actor: 'szarlotka',
    title: bi('Встретимся у кассы', 'Meet by the ticket office'),
    goal: bi(
      'Вспомни время, место и нужные слова без подсказки.',
      'Recall the time, the place and the words without a hint.'
    ),
    tasks: [
      {
        id: '03.10',
        kind: 'pairs',
        prompt: bi(
          'Соедини каждую запись с её переводом.',
          'Match each recording with its translation.'
        ),
        pairs: [
          [{ audio: 'Na czas.' }, bi('вовремя', 'on time')],
          [{ audio: 'Po lewej.' }, bi('слева', 'on the left')],
        ],
        hint: bi(
          'Одно выражение говорит о времени, второе — о месте.',
          'One phrase tells you when, the other tells you where.'
        ),
        why: bi(
          'Na czas — вовремя. Po lewej — слева. Сравни po prawej — справа.',
          'Na czas means “on time”. Po lewej means “on the left”. Compare po prawej, “on the right”.'
        ),
      },
      {
        id: '03.11',
        kind: 'type',
        prompt: bi('Впиши последнее слово из записи.', 'Type the last word you hear.'),
        listen: 'Wysiądź na drugim przystanku.',
        context: 'Wysiądź na drugim ___.',
        answers: ['przystanku'],
        hint: bi('Вспомни, как сказать «на остановке».', 'Recall how to say “at the stop”.'),
        why: bi(
          'Wysiądź na drugim przystanku — выйди на второй остановке. Слово drugim уточняет, на какой именно.',
          'Wysiądź na drugim przystanku means “Get off at the second stop”. Drugim tells you which one.'
        ),
      },
      {
        id: '03.12',
        actor: 'teodor',
        kind: 'write',
        prompt: bi('Напиши по-польски.', 'Write this in Polish.'),
        context: bi(
          'Встречаемся в среду около кассы.',
          'We’re meeting by the ticket office on Wednesday.'
        ),
        sample: 'Spotykamy się w środę obok kasy.',
        goal: 'Przekaż po polsku, że spotykamy się w środę przy kasie. Akceptuj obok kasy, przy kasie, koło kasy, zmianę kolejności, a także inne naturalne warianty zachowujące dzień i miejsce.',
        hint: bi(
          'Вспомни, как назвать день после w и место после obok.',
          'Think about the form of the day after w and the place after obok.'
        ),
        why: bi(
          'Около кассы можно сказать obok kasy или przy kasie. В обоих случаях день встречи — w środę.',
          'Both obok kasy and przy kasie work for “by the ticket office”. Use w środę for the day.'
        ),
      },
      {
        id: '03.13',
        kind: 'type',
        prompt: bi(
          'Вспомни три слова. Впиши их по порядку через пробел.',
          'Recall three words. Type them in order, separated by spaces.'
        ),
        context: bi(
          'Гардероб в клубе · остановка транспорта · репетиция',
          'Cloakroom at a club · public transport stop · rehearsal'
        ),
        answers: ['szatnia przystanek próba', 'szatnia, przystanek, próba'],
        hint: bi(
          'Место для пальто, место для посадки в автобус и подготовка к концерту.',
          'Where you leave your coat, where you board the bus and what happens before the concert.'
        ),
        why: bi(
          'Вспомни формы в предложениях — naprzeciwko szatni, na przystanku, przed próbą.',
          'Compare the forms in context — naprzeciwko szatni, na przystanku, przed próbą.'
        ),
      },
    ],
  },
];
