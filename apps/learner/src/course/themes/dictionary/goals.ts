import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  cel: page(
    [
      'To, do czego idziesz albo co chcesz zrobić.',
      'То, к чему идёшь или чего хочешь добиться: на прогулке, в учёбе, в жизни.',
      'What you are heading for or want to get done, on a walk or in life.',
    ],
    [
      ['mam jasny *cel*', 'у меня есть ясная цель', 'I have a clear aim'],
      ['być blisko *celu*', 'быть близко к цели', 'to be close to the goal'],
      ['dojść do *celu*', 'добраться до цели', 'to reach your destination'],
      ['to nie jest moim *celem*', 'это не моя цель', 'that’s not what I’m after'],
      [
        'stawiać sobie ambitne *cele*',
        'ставить перед собой амбициозные цели',
        'to set yourself ambitious goals',
      ],
    ],
    [
      [
        'Zanim pójdziesz na zakupy, ustal *cel*, bo wrócisz z trzecim czajnikiem.',
        'Прежде чем идти за покупками, определись с целью, а то вернёшься с третьим чайником.',
        'Decide what you’re after before you go shopping, or you’ll come home with a third kettle.',
      ],
      [
        '*Celem* tego spotkania jest ustalenie terminu następnego spotkania.',
        'Цель этой встречи – назначить дату следующей встречи.',
        'The aim of this meeting is to fix a date for the next meeting.',
      ],
      [
        'Po dwóch przesiadkach wreszcie dojechaliśmy do *celu*.',
        'После двух пересадок мы наконец добрались до места.',
        'After two changes we finally got to where we were going.',
      ],
    ],
    [
      ['osiągnąć *cel*', 'достичь цели', 'to reach a goal'],
      ['*cel* podróży', 'цель поездки', 'the destination of a trip'],
      ['postawić sobie *cel*', 'поставить себе цель', 'to set yourself a goal'],
    ],
    [
      '«С целью» – w celu, а «в целом» – не w celu, а ogólnie или w sumie.',
      'W celu means “in order to”. “On the whole” is ogólnie or w sumie.',
    ]
  ),
  osiągnąć: page(
    [
      'Dzięki pracy i wysiłkowi zdobyć to, czego się chciało.',
      'Получить то, чего хотелось, приложив для этого труд.',
      'To get what you wanted by working for it.',
    ],
    [
      ['chcę coś *osiągnąć*', 'хочу чего-то добиться', 'I want to achieve something'],
      ['*osiągnęliśmy* porozumienie', 'мы достигли договорённости', 'we’ve reached an agreement'],
      ['dużo *osiągniesz*', 'ты многого добьёшься', 'you’ll achieve a lot'],
      [
        'pociąg *osiąga* dużą prędkość',
        'поезд развивает большую скорость',
        'the train reaches a high speed',
      ],
      [
        'ceny *osiągnęły* rekordowy poziom',
        'цены достигли рекордного уровня',
        'prices have hit a record high',
      ],
    ],
    [
      [
        'Bez planu trudno cokolwiek *osiągnąć*, nawet porządek w szafie.',
        'Без плана трудно чего-то добиться, даже порядка в шкафу.',
        'It’s hard to achieve anything without a plan, even a tidy wardrobe.',
      ],
      [
        'Profesor *osiągnął* wszystko oprócz umiejętności parkowania tyłem.',
        'Профессор добился всего, кроме умения парковаться задним ходом.',
        'The professor has achieved everything except the art of reverse parking.',
      ],
      [
        'W tym roku nasz zespół *osiągnął* bardzo dobre wyniki.',
        'В этом году наша команда добилась очень хороших результатов.',
        'This year our team got very good results.',
      ],
    ],
    [
      ['*osiągnąć* sukces', 'добиться успеха', 'to achieve success'],
      ['*osiągnąć* kompromis', 'достичь компромисса', 'to reach a compromise'],
    ],
    [
      'По-русски «достичь цели» с родительным, а в польском винительный: osiągnąć cel, osiągnąć sukces.',
      'Osiągnąć takes the accusative: osiągnąć cel. Russian uses the genitive here.',
    ]
  ),
  sukces: page(
    [
      'Coś się udało, i to bardzo dobrze.',
      'Когда что-то получилось, да ещё и очень хорошо.',
      'When something has gone well, really well.',
    ],
    [
      ['to duży *sukces*', 'это большой успех', 'that’s a great success'],
      ['życzę *sukcesów*', 'желаю успехов', 'I wish you every success'],
      ['droga do *sukcesu*', 'путь к успеху', 'the road to success'],
      ['skończyć się *sukcesem*', 'закончиться успехом', 'to end in success'],
      [
        'opowiadać o swoich *sukcesach*',
        'рассказывать о своих успехах',
        'to talk about your successes',
      ],
    ],
    [
      [
        'Naprawa kranu zakończyła się *sukcesem* i tylko małą powodzią.',
        'Ремонт крана увенчался успехом и всего лишь небольшим потопом.',
        'Fixing the tap was a success, with only a small flood.',
      ],
      [
        'Teodor zapisuje swoje *sukcesy* w tabeli, z datą i godziną.',
        'Теодор записывает свои успехи в таблицу, с датой и временем.',
        'Teodor logs his successes in a spreadsheet, with the date and time.',
      ],
      [
        'Gratuluję *sukcesu*, należało ci się po tylu miesiącach pracy.',
        'Поздравляю, после стольких месяцев работы это заслуженный успех.',
        'Congratulations, you earned it after all those months of work.',
      ],
    ],
    [
      ['odnieść *sukces*', 'добиться успеха', 'to be a success'],
      ['wielki *sukces*', 'огромный успех', 'a huge success'],
    ],
    [
      '«Успехов!» на прощание чаще звучит как powodzenia, а sukcesów желают в открытках и поздравлениях.',
      'For “good luck” before an exam say powodzenia. Życzę sukcesów is for cards and formal wishes.',
    ]
  ),
  porażka: page(
    [
      'Przegrana albo coś, co zupełnie się nie udało.',
      'Проигрыш или дело, которое совсем не получилось.',
      'Losing, or something that went completely wrong.',
    ],
    [
      ['ponieść *porażkę*', 'потерпеть поражение', 'to suffer a defeat'],
      ['po tej *porażce*', 'после этого поражения', 'after that defeat'],
      ['seria *porażek*', 'череда неудач', 'a run of failures'],
      ['nie boję się *porażki*', 'я не боюсь неудачи', 'I’m not afraid of failing'],
      ['pogodzić się z *porażką*', 'смириться с поражением', 'to accept defeat'],
    ],
    [
      [
        'Każda *porażka* czegoś uczy, na przykład czytania instrukcji.',
        'Каждая неудача чему-то учит, например читать инструкцию.',
        'Every failure teaches you something, such as reading the instructions.',
      ],
      [
        'Dzejson przyjął *porażkę* z godnością i od razu poprosił o rewanż.',
        'Джейсон принял поражение с достоинством и тут же попросил реванша.',
        'Dzejson took the defeat with dignity and asked for a rematch at once.',
      ],
      [
        'Po dwóch *porażkach* drużyna w końcu wygrała mecz.',
        'После двух поражений команда наконец выиграла матч.',
        'After two defeats the team finally won a match.',
      ],
    ],
    [
      ['bolesna *porażka*', 'болезненное поражение', 'a painful defeat'],
      ['całkowita *porażka*', 'полный провал', 'a total failure'],
    ],
    [
      'Поражение – porażka. А похожее porażenie – это удар током или паралич.',
      'A defeat is porażka. Porażenie looks similar but means an electric shock or paralysis.',
    ]
  ),
  marzenie: page(
    [
      'Coś, czego bardzo chcesz i o czym często myślisz.',
      'То, чего очень хочется и о чём часто думаешь. Это не сон: сон во сне – sen.',
      'Something you long for and often think about. A dream you have at night is sen.',
    ],
    [
      ['spełniło się moje *marzenie*', 'моя мечта сбылась', 'my dream has come true'],
      ['praca *marzeń*', 'работа мечты', 'a dream job'],
      ['mieć wielkie *marzenia*', 'мечтать о великом', 'to have big dreams'],
      ['myśleć o swoim *marzeniu*', 'думать о своей мечте', 'to think about your dream'],
      ['to przestało być *marzeniem*', 'это перестало быть мечтой', 'it’s no longer just a dream'],
    ],
    [
      [
        'Spełniło się *marzenie* pana Rudka: wszyscy na klatce naraz wyjechali na urlop.',
        'Мечта Рудека сбылась: весь подъезд разом уехал в отпуск.',
        'Rudek’s dream came true: the whole stairwell went on holiday at once.',
      ],
      [
        'Każdy ma jakieś *marzenia*, ja na przykład chcę nauczyć się pływać.',
        'У каждого есть какие-то мечты, я, например, хочу научиться плавать.',
        'Everyone has some dreams; I want to learn to swim, for instance.',
      ],
      [
        'Dom z ogrodem to na razie tylko *marzenie*.',
        'Дом с садом – пока что только мечта.',
        'A house with a garden is just a dream for now.',
      ],
    ],
    [
      ['spełnić *marzenie*', 'осуществить мечту', 'to make a dream come true'],
      ['*marzenie* z dzieciństwa', 'детская мечта', 'a childhood dream'],
    ]
  ),
  marzyć: page(
    [
      'Myśleć o czymś miłym, czego bardzo się chce.',
      'С удовольствием думать о том, чего очень хочется.',
      'To think fondly about something you badly want.',
    ],
    [
      ['*marzę* o urlopie', 'мечтаю об отпуске', 'I’m longing for a holiday'],
      ['o czym *marzysz*?', 'о чём ты мечтаешь?', 'what do you dream of?'],
      [
        'zawsze *marzyła* o scenie',
        'она всегда мечтала о сцене',
        'she always dreamed of the stage',
      ],
      ['*marzymy*, żeby tam pojechać', 'мы мечтаем туда поехать', 'we’d love to go there'],
      ['przestań *marzyć* i pisz', 'хватит мечтать, пиши', 'stop daydreaming and write'],
    ],
    [
      [
        'W styczniu wszyscy *marzą* o lecie, a w lipcu o klimatyzacji.',
        'В январе все мечтают о лете, а в июле о кондиционере.',
        'In January everyone dreams of summer, and in July of air conditioning.',
      ],
      [
        'Karolina od dawna *marzy* o własnej audycji w sobotę rano.',
        'Каролина давно мечтает о собственной передаче по субботам утром.',
        'Karolina has long dreamed of her own Saturday morning show.',
      ],
      [
        'Po tylu godzinach w pociągu *marzę* tylko o prysznicu.',
        'После стольких часов в поезде я мечтаю только о душе.',
        'After all those hours on the train, all I want is a shower.',
      ],
    ],
    [
      ['*marzyć* o podróży', 'мечтать о путешествии', 'to dream of travelling'],
      ['można tylko *marzyć*', 'можно только мечтать', 'one can only dream'],
    ],
    [
      'В marzyć буквы rz читаются как «ж», а в marznąć, «мёрзнуть», – раздельно, «р» и «з».',
      'In marzyć the rz sounds like zh. In marznąć, to freeze, r and z are said separately.',
    ]
  ),
  zaplanować: page(
    [
      'Ustalić wcześniej, co, kiedy i jak się zrobi.',
      'Заранее решить, что, когда и как делать.',
      'To work out in advance what you’ll do, when and how.',
    ],
    [
      ['*planuję* remont', 'планирую ремонт', 'I’m planning a renovation'],
      ['*zaplanuj* sobie weekend', 'распланируй выходные', 'plan your weekend'],
      ['*zaplanowaliśmy* to na maj', 'мы запланировали это на май', 'we’ve planned it for May'],
      ['wszystko *zaplanujemy* razem', 'мы всё спланируем вместе', 'we’ll plan it all together'],
      [
        'co *planujesz* na jutro?',
        'какие у тебя планы на завтра?',
        'what are you planning for tomorrow?',
      ],
    ],
    [
      [
        '*Planowałam* pobiegać, ale najpierw usiadłam na chwilę.',
        'Я собиралась побегать, но сначала присела на минутку.',
        'I was planning to go for a run, but first I sat down for a moment.',
      ],
      [
        'Zebranie *zaplanowali* na piątek na szesnastą, żeby nikt nie zadawał zbędnych pytań.',
        'Собрание назначили на пятницу на четыре часа, чтобы никто не задавал лишних вопросов.',
        'They planned the meeting for four on Friday, so that nobody would ask unnecessary questions.',
      ],
      [
        'Dobrze *zaplanuj* dojazd, bo w centrum trwa remont.',
        'Хорошо продумай дорогу, потому что в центре идёт ремонт.',
        'Plan your journey carefully, there are roadworks in the centre.',
      ],
    ],
    [
      ['*zaplanować* wydatki', 'спланировать расходы', 'to budget your spending'],
      [
        '*zaplanować* coś na jutro',
        'запланировать что-то на завтра',
        'to plan something for tomorrow',
      ],
    ]
  ),
  'starać się': page(
    [
      'Robić, co można, żeby coś wyszło dobrze.',
      'Делать всё, что можешь, чтобы вышло хорошо.',
      'To do your best to get something right.',
    ],
    [
      ['*staram się* nie spóźniać', 'стараюсь не опаздывать', 'I try not to be late'],
      ['*staraj się* mówić po polsku', 'старайся говорить по-польски', 'try to speak Polish'],
      ['bardzo *się starała*', 'она очень старалась', 'she tried very hard'],
      ['*postaram się* przyjść', 'постараюсь прийти', 'I’ll try to come'],
      ['*starają się* o kredyt', 'они пытаются получить кредит', 'they’re applying for a loan'],
    ],
    [
      [
        'Dzejson tak *się starał*, że umył włosy nawet klientowi, który czekał na kolegę.',
        'Джейсон так старался, что вымыл голову даже клиенту, который ждал друга.',
        'Dzejson was so keen that he washed the hair of a man who was only waiting for a friend.',
      ],
      [
        '*Postaram się* wysłać ci te dokumenty jeszcze dzisiaj.',
        'Постараюсь отправить тебе эти документы ещё сегодня.',
        'I’ll try to send you the documents today.',
      ],
      [
        'Ona od miesiąca *stara się* o pracę w bibliotece.',
        'Она уже месяц пытается устроиться в библиотеку.',
        'She’s been trying to get a job at the library for a month.',
      ],
    ],
    [
      ['*starać się* o pracę', 'пытаться устроиться на работу', 'to try to get a job'],
      ['*starać się* ze wszystkich sił', 'стараться изо всех сил', 'to try your very hardest'],
    ],
    [
      'Starać się o coś – это добиваться, хлопотать: o wizę, o kredyt. Предлог o с винительным.',
      'Starać się o something means trying to get it: o wizę, o kredyt. Use o with the accusative.',
    ]
  ),
  'udać się': page(
    [
      'Coś wyszło tak, jak chcieliśmy.',
      'Что-то вышло так, как хотелось. Говорят udało mi się, когда «мне удалось».',
      'Something came out the way we wanted. Udało mi się means “I managed it”.',
    ],
    [
      ['*uda ci się*', 'у тебя получится', 'you’ll manage it'],
      ['nie *udało mi się* zasnąć', 'мне не удалось уснуть', 'I didn’t manage to fall asleep'],
      ['ciasto *się udało*', 'пирог удался', 'the cake turned out well'],
      ['nie zawsze *się udaje*', 'не всегда получается', 'it doesn’t always work'],
      ['*udały nam się* wakacje', 'отпуск у нас удался', 'our holiday was a success'],
    ],
    [
      [
        'Szarlotce *udał się* tort, chociaż piekarnik miał inne zdanie.',
        'У Шарлотки получился торт, хотя духовка была другого мнения.',
        'Szarlotka’s cake came out well, although the oven had other ideas.',
      ],
      [
        'Jeśli *uda nam się* wyjść o piątej, zdążymy na pociąg.',
        'Если получится выйти в пять, мы успеем на поезд.',
        'If we manage to leave at five, we’ll catch the train.',
      ],
      [
        'Nie *udało mi się* dodzwonić do urzędu, więc poszedłem tam osobiście.',
        'Дозвониться в это учреждение мне не удалось, и я пошёл туда лично.',
        'I couldn’t get through to the office, so I went there in person.',
      ],
    ],
    [
      ['*udało się*!', 'получилось!', 'we did it!'],
      ['*udać się* na urlop', 'отправиться в отпуск', 'to go on leave'],
    ],
    [
      'Без się глагол udawać значит «притворяться»: udaje, że śpi. А udać się do – ещё и «отправиться», это официально.',
      'Without się, udawać means to pretend: udaje, że śpi. Udać się do is also a formal “to go to”.',
    ]
  ),
  rozwiązanie: page(
    [
      'Sposób na problem albo odpowiedź na zadanie.',
      'Способ справиться с проблемой или ответ к задаче.',
      'A way out of a problem, or the answer to a puzzle.',
    ],
    [
      ['proste *rozwiązanie*', 'простое решение', 'a simple solution'],
      ['szukać *rozwiązania*', 'искать выход', 'to look for a solution'],
      ['nie ma dobrych *rozwiązań*', 'хороших вариантов нет', 'there are no good solutions'],
      ['zadowolony z *rozwiązania*', 'доволен решением', 'happy with the solution'],
      [
        'pomyślimy o innym *rozwiązaniu*',
        'подумаем о другом варианте',
        'we’ll think of another way',
      ],
    ],
    [
      [
        '*Rozwiązanie* krzyżówki wydrukują w następnym numerze.',
        'Ответ на кроссворд напечатают в следующем номере.',
        'The answer to the crossword will be in the next issue.',
      ],
      [
        'Najlepsze *rozwiązania* przychodzą mi do głowy pod prysznicem, bez długopisu.',
        'Лучшие решения приходят мне в голову в душе, где нет ручки.',
        'My best solutions come to me in the shower, with no pen to hand.',
      ],
      [
        'Na razie to jedyne *rozwiązanie*, jakie mamy.',
        'Пока это единственный выход, который у нас есть.',
        'For now it’s the only solution we have.',
      ],
    ],
    [
      ['znaleźć *rozwiązanie*', 'найти решение', 'to find a solution'],
      ['*rozwiązanie* problemu', 'решение проблемы', 'a solution to a problem'],
    ]
  ),
  rozwiązać: page(
    [
      'Znaleźć odpowiedź albo sposób na kłopot.',
      'Найти ответ на задачу или способ убрать проблему.',
      'To find the answer to a puzzle or a way out of trouble.',
    ],
    [
      ['*rozwiązać* problem', 'решить проблему', 'to solve a problem'],
      ['*rozwiązuję* krzyżówkę', 'разгадываю кроссворд', 'I’m doing a crossword'],
      ['jakoś to *rozwiążemy*', 'как-нибудь это решим', 'we’ll sort it out somehow'],
      ['*rozwiązała* test w godzinę', 'она решила тест за час', 'she did the test in an hour'],
      ['*rozwiąż* mi buty', 'развяжи мне ботинки', 'untie my shoes'],
    ],
    [
      [
        'Teodor *rozwiązuje* każdy problem za pomocą tabeli, nawet wybór lodów.',
        'Теодор любую проблему решает с помощью таблицы, даже выбор мороженого.',
        'Teodor solves every problem with a spreadsheet, even the choice of ice cream.',
      ],
      [
        'Sama rozmowa niczego nie *rozwiąże*, ale od czegoś trzeba zacząć.',
        'Один разговор ничего не решит, но с чего-то надо начать.',
        'Talking alone won’t solve anything, but you have to start somewhere.',
      ],
      [
        'Chcę *rozwiązać* umowę na internet z końcem miesiąca.',
        'Я хочу расторгнуть договор на интернет в конце месяца.',
        'I want to end my internet contract at the end of the month.',
      ],
    ],
    [
      ['*rozwiązać* zadanie', 'решить задачу', 'to solve an exercise'],
      ['*rozwiązać* umowę', 'расторгнуть договор', 'to terminate a contract'],
    ],
    [
      '«Решить задачу» – rozwiązać, а «решить уехать» – postanowić. Rozwiązać – ещё «развязать» и «расторгнуть».',
      'To decide is postanowić. Rozwiązać is to solve, and also to untie or to terminate a contract.',
    ]
  ),
  'poradzić sobie': page(
    [
      'Dać radę samemu z czymś trudnym.',
      'Самому осилить что-то трудное.',
      'To get through something difficult by yourself.',
    ],
    [
      ['*poradzę sobie*', 'я справлюсь', 'I’ll manage'],
      ['jak sobie *radzisz*?', 'как ты справляешься?', 'how are you getting on?'],
      ['*poradził sobie* świetnie', 'он отлично справился', 'he did really well'],
      [
        'nie *radzimy sobie* z kurzem',
        'мы не справляемся с пылью',
        'we can’t keep up with the dust',
      ],
      ['*poradzicie sobie* beze mnie?', 'вы справитесь без меня?', 'can you manage without me?'],
    ],
    [
      [
        'Pan Rudek świetnie *radzi sobie* z hałasem: ma trzy rodzaje zatyczek do uszu.',
        'Рудек отлично справляется с шумом: у него три вида берушей.',
        'Rudek copes with noise very well: he has three kinds of earplugs.',
      ],
      [
        'Na początku było trudno, ale już *sobie radzę* z nową pracą.',
        'Сначала было трудно, но с новой работой я уже справляюсь.',
        'It was hard at first, but I’m coping with the new job now.',
      ],
      [
        'Dzieci *poradziły sobie* z telefonem babci w trzy minuty.',
        'Дети разобрались с бабушкиным телефоном за три минуты.',
        'The children sorted out Grandma’s phone in three minutes.',
      ],
    ],
    [
      ['*poradzić sobie* ze stresem', 'справиться со стрессом', 'to deal with stress'],
      ['świetnie sobie *radzić*', 'отлично справляться', 'to do very well'],
    ],
    [
      'Без sobie poradzić – это «посоветовать»: poradź mi coś. «Справиться с чем-то» – poradzić sobie z и творительный.',
      'Without sobie, poradzić means to advise. To cope with something is poradzić sobie z plus the instrumental.',
    ]
  ),
  'poddać się': page(
    [
      'Przestać walczyć albo próbować, bo nie ma się już siły.',
      'Перестать бороться или пытаться, потому что больше нет сил.',
      'To stop fighting or trying because you’ve had enough.',
    ],
    [
      ['nie *poddam się*', 'я не сдамся', 'I won’t give up'],
      ['nie *poddawaj się*', 'не сдавайся', 'don’t give up'],
      ['*poddała się* po tygodniu', 'она сдалась через неделю', 'she gave up after a week'],
      ['łatwo *się poddajesz*', 'ты легко сдаёшься', 'you give up easily'],
      [
        '*poddaliśmy się* i wzięliśmy taksówkę',
        'мы плюнули и взяли такси',
        'we gave up and took a taxi',
      ],
    ],
    [
      [
        'Bociana nigdy *się nie poddaje*, nawet gdy mikrofon nie działa. Wtedy tym bardziej.',
        'Бочана никогда не сдаётся, даже когда микрофон не работает. Тогда тем более.',
        'Bociana never gives up, even when the microphone is dead. Especially then.',
      ],
      [
        'Polski jest trudny, ale nie ma powodu *się poddawać*.',
        'Польский трудный, но это не повод сдаваться.',
        'Polish is hard, but that’s no reason to give up.',
      ],
      [
        'Musiał *poddać się* operacji kolana jeszcze przed wakacjami.',
        'Ему пришлось сделать операцию на колене ещё до отпуска.',
        'He had to have a knee operation before the holidays.',
      ],
    ],
    [
      ['*poddać się* bez walki', 'сдаться без боя', 'to give up without a fight'],
      ['*poddać się* badaniu', 'пройти обследование', 'to have a medical examination'],
    ],
    [
      'С дательным это «пройти процедуру»: poddać się badaniu, operacji. Без него – просто «сдаться».',
      'With a dative it means to undergo something: poddać się badaniu. On its own it means to give up.',
    ]
  ),
  wysiłek: page(
    [
      'Siła i energia, które wkładasz w coś trudnego.',
      'Силы, которые тратишь на трудное дело, телом или головой.',
      'The strength you put into something hard, with your body or your head.',
    ],
    [
      [
        'kosztowało mnie to dużo *wysiłku*',
        'это стоило мне больших усилий',
        'it cost me a lot of effort',
      ],
      ['z wielkim *wysiłkiem*', 'с большим трудом', 'with a great effort'],
      ['dziękujemy za wasz *wysiłek*', 'спасибо за ваши старания', 'thank you for your efforts'],
      ['mimo naszych *wysiłków*', 'несмотря на наши усилия', 'despite our efforts'],
      ['spocony po *wysiłku*', 'вспотевший после нагрузки', 'sweaty after exercise'],
    ],
    [
      [
        'Po dużym *wysiłku* należy się duży obiad, tak przynajmniej twierdzę.',
        'После большой нагрузки положен большой обед, во всяком случае я так считаю.',
        'A big effort calls for a big dinner, or so I maintain.',
      ],
      [
        'Profesor z *wysiłkiem* przypomniał sobie, gdzie zaparkował.',
        'Профессор с трудом вспомнил, где припарковался.',
        'With an effort, the professor remembered where he’d parked.',
      ],
      [
        'Nauka języka wymaga czasu i regularnego *wysiłku*.',
        'Изучение языка требует времени и регулярных усилий.',
        'Learning a language takes time and regular effort.',
      ],
    ],
    [
      [
        'włożyć w coś dużo *wysiłku*',
        'вложить во что-то много сил',
        'to put a lot of effort into something',
      ],
      ['*wysiłek* fizyczny', 'физическая нагрузка', 'physical exertion'],
      ['szkoda *wysiłku*', 'не стоит стараться', 'it’s not worth the effort'],
    ]
  ),
  wyzwanie: page(
    [
      'Trudne zadanie, przy którym można pokazać, co się umie.',
      'Трудное дело, на котором можно проверить себя.',
      'A hard task that lets you show what you can do.',
    ],
    [
      ['to dla mnie *wyzwanie*', 'это для меня вызов', 'it’s a challenge for me'],
      ['nie boi się *wyzwań*', 'не боится трудных задач', 'isn’t afraid of a challenge'],
      ['gotowy na nowe *wyzwania*', 'готов к новым задачам', 'ready for new challenges'],
      ['przed tym *wyzwaniem*', 'перед этой трудной задачей', 'faced with this challenge'],
      ['potrzebuję jakiegoś *wyzwania*', 'мне нужно что-нибудь посложнее', 'I need a challenge'],
    ],
    [
      [
        'W ogłoszeniu o pracę obiecują *wyzwania*, czyli dwa telefony naraz.',
        'В вакансии обещают интересные задачи, то есть два телефона разом.',
        'The job advert promises challenges, meaning two phones at once.',
      ],
      [
        'Karolina przyjęła *wyzwanie* i przez cały dzień nie zajrzała do telefonu.',
        'Каролина приняла вызов и за весь день ни разу не заглянула в телефон.',
        'Karolina accepted the challenge and didn’t look at her phone all day.',
      ],
      [
        'Największym *wyzwaniem* w tej pracy są poranne zmiany.',
        'Самое трудное в этой работе – утренние смены.',
        'The biggest challenge in this job is the early shift.',
      ],
    ],
    [
      ['podjąć *wyzwanie*', 'принять вызов', 'to take up a challenge'],
      ['rzucić komuś *wyzwanie*', 'бросить кому-то вызов', 'to challenge somebody'],
    ],
    [
      'Wyzwanie – только испытание. Вызов врача на дом – wizyta domowa, вызов по телефону – połączenie.',
      'Wyzwanie is only a challenge. A doctor’s home call is wizyta domowa, a phone call połączenie.',
    ]
  ),
  szansa: page(
    [
      'To, że coś dobrego może się udać.',
      'Когда что-то хорошее ещё может получиться.',
      'The possibility that something good may still happen.',
    ],
    [
      ['to twoja *szansa*', 'это твой шанс', 'this is your chance'],
      ['daj mi *szansę*', 'дай мне шанс', 'give me a chance'],
      ['nie ma *szans*', 'без шансов', 'no chance'],
      ['skorzystać z *szansy*', 'воспользоваться шансом', 'to take the chance'],
      [
        'drużyna z dużą *szansą* na medal',
        'команда с хорошими шансами на медаль',
        'a team with a good chance of a medal',
      ],
    ],
    [
      [
        'Mamy duże *szanse* na wygraną, jeśli przeciwnicy nie przyjdą.',
        'У нас отличные шансы на победу, если соперники не придут.',
        'We have a great chance of winning, if the other side don’t turn up.',
      ],
      [
        'Szarlotka daje każdemu przepisowi drugą *szansę*, a trzecią już nie.',
        'Шарлотка даёт каждому рецепту второй шанс, а третьего уже нет.',
        'Szarlotka gives every recipe a second chance, but never a third.',
      ],
      [
        'Są *szanse*, że przesyłka dojdzie przed weekendem.',
        'Есть шансы, что посылка придёт до выходных.',
        'There’s a chance the parcel will arrive before the weekend.',
      ],
    ],
    [
      ['dać komuś *szansę*', 'дать кому-то шанс', 'to give somebody a chance'],
      ['*szansa* na sukces', 'шанс на успех', 'a chance of success'],
      ['stracić *szansę*', 'упустить шанс', 'to lose your chance'],
    ]
  ),
  możliwość: page(
    [
      'Coś, co można zrobić, jeśli się chce.',
      'То, что можно сделать, если захочется.',
      'Something you are able to do if you want to.',
    ],
    [
      [
        'jest *możliwość* dopłaty kartą',
        'можно доплатить картой',
        'you can pay the difference by card',
      ],
      ['nie mam takiej *możliwości*', 'у меня нет такой возможности', 'I’m not able to do that'],
      ['sprawdzić wszystkie *możliwości*', 'проверить все варианты', 'to check all the options'],
      [
        'praca z *możliwością* awansu',
        'работа с возможностью повышения',
        'a job with a chance of promotion',
      ],
      [
        'o takich *możliwościach* nie wiedziałam',
        'о таких возможностях я не знала',
        'I didn’t know about those options',
      ],
    ],
    [
      [
        'Są dwie *możliwości*: albo sprzątamy, albo nie zapraszamy gości.',
        'Есть два варианта: или убираемся, или не зовём гостей.',
        'There are two options: either we clean up or we don’t invite anyone.',
      ],
      [
        'Czy jest *możliwość* zmiany terminu wizyty?',
        'Можно ли перенести приём на другое время?',
        'Is it possible to change the appointment?',
      ],
      [
        'Teodor rozważył wszystkie *możliwości* i wybrał to, co zwykle.',
        'Теодор взвесил все варианты и выбрал то же, что всегда.',
        'Teodor weighed up every option and went for the usual.',
      ],
    ],
    [
      ['mieć *możliwość* wyboru', 'иметь возможность выбора', 'to have a choice'],
      ['w miarę *możliwości*', 'по возможности', 'as far as possible'],
    ],
    [
      'После możliwość не инфинитив, а существительное в родительном: «возможность заплатить картой» – możliwość zapłacenia kartą.',
      'After możliwość use a noun in the genitive, not an infinitive: możliwość zapłacenia kartą.',
    ]
  ),
  przygotować: page(
    [
      'Zrobić coś tak, żeby było gotowe na czas.',
      'Сделать так, чтобы к нужному моменту всё было готово.',
      'To get something ready for when it’s needed.',
    ],
    [
      ['*przygotuj* dokumenty', 'подготовь документы', 'get the documents ready'],
      ['*przygotowuję* obiad', 'готовлю обед', 'I’m making lunch'],
      ['*przygotowała* niespodziankę', 'она приготовила сюрприз', 'she’s prepared a surprise'],
      [
        '*przygotowują* się do egzaminu',
        'они готовятся к экзамену',
        'they’re preparing for an exam',
      ],
      ['dobrze nas *przygotowali*', 'нас хорошо подготовили', 'they prepared us well'],
    ],
    [
      [
        'Bociana *przygotowuje* się do występu, więc od rana pije tylko ciepłą wodę.',
        'Бочана готовится к выступлению, поэтому с утра пьёт только тёплую воду.',
        'Bociana is getting ready to perform, so she’s had nothing but warm water all day.',
      ],
      [
        'Proszę *przygotować* dowód osobisty i numer wniosku.',
        'Приготовьте, пожалуйста, удостоверение личности и номер заявления.',
        'Please have your ID card and application number ready.',
      ],
      [
        '*Przygotowaliśmy* się na deszcz, więc oczywiście świeciło słońce.',
        'Мы подготовились к дождю, так что, разумеется, светило солнце.',
        'We came prepared for rain, so naturally the sun shone.',
      ],
    ],
    [
      ['*przygotować* się na najgorsze', 'приготовиться к худшему', 'to prepare for the worst'],
      ['*przygotować* posiłek', 'приготовить еду', 'to prepare a meal'],
    ],
    [
      '«Готовиться к экзамену» – przygotowywać się do egzaminu. Gotować się значит «кипеть, вариться».',
      'To get ready for an exam is przygotować się do egzaminu. Gotować się means to boil or cook.',
    ]
  ),
  pokonać: page(
    [
      'Wygrać z kimś albo poradzić sobie z czymś trudnym.',
      'Одержать верх над соперником или справиться с трудностью.',
      'To win against somebody, or to get the better of something hard.',
    ],
    [
      ['*pokonać* rywala', 'победить соперника', 'to beat a rival'],
      ['*pokonali* nas w karty', 'они обыграли нас в карты', 'they beat us at cards'],
      [
        '*pokonuję* tę trasę codziennie',
        'я каждый день проезжаю этот путь',
        'I cover this route every day',
      ],
      [
        'jakoś *pokonamy* trudności',
        'как-нибудь преодолеем трудности',
        'we’ll get over the difficulties somehow',
      ],
      ['*pokonała* strach', 'она преодолела страх', 'she overcame her fear'],
    ],
    [
      [
        'Pan Rudek *pokonał* wnuka w szachy i przez tydzień był miły.',
        'Рудек обыграл внука в шахматы и целую неделю был любезен.',
        'Rudek beat his grandson at chess and was pleasant for a week.',
      ],
      [
        'Rowerem *pokonujemy* tę drogę w pół godziny.',
        'На велосипеде мы проезжаем эту дорогу за полчаса.',
        'We do this stretch in half an hour by bike.',
      ],
      [
        'Strach przed lataniem można *pokonać*, ale najlepiej jeszcze na ziemi.',
        'Страх перед полётами можно победить, но лучше ещё на земле.',
        'You can overcome a fear of flying, ideally while still on the ground.',
      ],
    ],
    [
      ['*pokonać* przeszkodę', 'преодолеть препятствие', 'to get over an obstacle'],
      ['*pokonać* dystans', 'пройти дистанцию', 'to cover a distance'],
    ],
    [
      'Pokonać требует, кого или что: pokonać rywala. «Победить в конкурсе» – wygrać konkurs.',
      'Pokonać needs an object, a rival or a difficulty. To win a competition is wygrać konkurs.',
    ]
  ),
  zasłużyć: page(
    [
      'Tak się postarać albo tak się zachować, że coś ci się należy.',
      'Сделать столько или вести себя так, что тебе что-то положено.',
      'To do enough, or behave so, that something is rightly yours.',
    ],
    [
      ['*zasłużyła* na urlop', 'она заслужила отпуск', 'she’s earned a holiday'],
      ['*zasługujesz* na więcej', 'ты заслуживаешь большего', 'you deserve better'],
      [
        'czym sobie na to *zasłużyłem*?',
        'чем я это заслужил?',
        'what have I done to deserve this?',
      ],
      ['*zasługują* na pochwałę', 'они заслуживают похвалы', 'they deserve praise'],
      ['trzeba sobie na to *zasłużyć*', 'это надо заслужить', 'you have to earn it'],
    ],
    [
      [
        'Dzejson uważa, że *zasłużył* na pomnik, bo umył po sobie kubek.',
        'Джейсон считает, что заслужил памятник, раз помыл за собой кружку.',
        'Dzejson thinks he deserves a statue for washing his own mug.',
      ],
      [
        'Ta książka *zasługuje* na lepszą okładkę.',
        'Эта книга заслуживает лучшей обложки.',
        'This book deserves a better cover.',
      ],
      [
        'Wszyscy ciężko pracowali i *zasłużyli* na wolny piątek.',
        'Все много работали и заслужили свободную пятницу.',
        'Everyone worked hard and earned a Friday off.',
      ],
    ],
    [
      ['*zasłużyć* na nagrodę', 'заслужить награду', 'to earn a reward'],
      ['*zasługiwać* na uwagę', 'заслуживать внимания', 'to be worth noticing'],
    ],
    [
      'По-русски «заслужить что-то», по-польски обязательно с na и винительным: zasłużyć na nagrodę.',
      'It takes na plus the accusative: zasłużyć na nagrodę, never just zasłużyć nagrodę.',
    ]
  ),
  przeszkoda: page(
    [
      'Coś, co nie pozwala iść dalej albo czegoś zrobić.',
      'То, что мешает пройти дальше или что-то сделать.',
      'Something that stops you getting through or getting something done.',
    ],
    [
      ['to żadna *przeszkoda*', 'это не помеха', 'that’s no obstacle'],
      ['nie widzę *przeszkód*', 'не вижу препятствий', 'I see no reason why not'],
      ['ominąć *przeszkodę*', 'обойти препятствие', 'to get round an obstacle'],
      ['bieg z *przeszkodami*', 'бег с препятствиями', 'an obstacle race'],
      ['coś stoi na *przeszkodzie*', 'что-то мешает', 'something is in the way'],
    ],
    [
      [
        'Deszcz to nie *przeszkoda*, mamy jeden parasol na pięć osób.',
        'Дождь не помеха: у нас один зонт на пятерых.',
        'Rain is no problem, we have one umbrella between five.',
      ],
      [
        'Profesor pokonuje w domu tor *przeszkód*, czyli stosy książek na podłodze.',
        'Дома профессор проходит полосу препятствий, то есть стопки книг на полу.',
        'At home the professor runs an obstacle course of book piles on the floor.',
      ],
      [
        'Jeśli nic nie stanie na *przeszkodzie*, skończymy remont w czerwcu.',
        'Если ничего не помешает, мы закончим ремонт в июне.',
        'If nothing gets in the way, we’ll finish the work in June.',
      ],
    ],
    [
      ['stać na *przeszkodzie*', 'стоять на пути, мешать', 'to stand in the way'],
      ['pokonać *przeszkodę*', 'преодолеть препятствие', 'to overcome an obstacle'],
    ]
  ),
  zdolny: page(
    [
      'Szybko się uczy i dużo umie.',
      'Быстро схватывает и многое умеет.',
      'Picks things up quickly and can do a lot.',
    ],
    [
      ['*zdolny* uczeń', 'способный ученик', 'a gifted pupil'],
      ['*zdolne* dziecko', 'способный ребёнок', 'a bright child'],
      [
        'klasa pełna *zdolnych* ludzi',
        'класс, полный способных людей',
        'a class full of talented people',
      ],
      ['*zdolna* do wszystkiego', 'способная на всё', 'capable of anything'],
      [
        'jeszcze *zdolniejszy* od brata',
        'ещё способнее брата',
        'even more gifted than his brother',
      ],
    ],
    [
      [
        'Dzieci sąsiadów są *zdolne*, zwłaszcza w znajdowaniu schowanych słodyczy.',
        'Соседские дети способные, особенно по части поиска спрятанных сладостей.',
        'The neighbours’ children are talented, especially at finding hidden sweets.',
      ],
      [
        'Jest *zdolny*, tylko nie chce mu się ćwiczyć.',
        'Он способный, только заниматься ему лень.',
        'He’s gifted, he just can’t be bothered to practise.',
      ],
      [
        'Po nocnej zmianie nie jestem *zdolna* do żadnej poważnej rozmowy.',
        'После ночной смены я не способна ни на какой серьёзный разговор.',
        'After a night shift I’m not capable of any serious conversation.',
      ],
    ],
    [
      ['*zdolny* do pracy', 'трудоспособный', 'fit for work'],
      ['*zdolny* do poświęceń', 'способный на жертвы', 'ready to make sacrifices'],
    ],
    [
      '«Способный на что-то» – zdolny do и родительный: zdolny do wszystkiego.',
      'Capable of is zdolny do plus the genitive: zdolny do wszystkiego, not na.',
    ]
  ),
  spełnić: page(
    [
      'Zrobić to, o czym ktoś marzy, co się obiecało albo czego się od nas wymaga.',
      'Сделать то, о чём кто-то мечтает, что было обещано или чего от нас требуют.',
      'To do what somebody wished for, what you promised or what is required of you.',
    ],
    [
      ['*spełnić* obietnicę', 'выполнить обещание', 'to keep a promise'],
      [
        '*spełniam* wszystkie warunki',
        'я соответствую всем требованиям',
        'I meet all the conditions',
      ],
      ['*spełniło* się moje marzenie', 'моя мечта сбылась', 'my dream came true'],
      ['*spełnimy* państwa prośbę', 'мы выполним вашу просьбу', 'we’ll grant your request'],
      [
        'ona *spełnia* się w tej pracy',
        'она нашла себя в этой работе',
        'she finds this job fulfilling',
      ],
    ],
    [
      [
        'Karolina *spełniła* prośbę słuchacza i puściła tę samą piosenkę trzeci raz.',
        'Каролина выполнила просьбу слушателя и поставила ту же песню в третий раз.',
        'Karolina granted a listener’s request and played the same song a third time.',
      ],
      [
        'Ten pokój *spełnia* wszystkie nasze wymagania oprócz ceny.',
        'Эта комната отвечает всем нашим требованиям, кроме цены.',
        'This room meets all our requirements except the price.',
      ],
      [
        'Nie obiecuj, jeśli nie możesz *spełnić* obietnicy.',
        'Не обещай, если не можешь выполнить обещание.',
        'Don’t promise if you can’t keep your word.',
      ],
    ],
    [
      ['*spełnić* warunki', 'выполнить условия', 'to meet the conditions'],
      ['*spełnić* oczekiwania', 'оправдать ожидания', 'to live up to expectations'],
    ],
    [
      'Исполнить желание – spełnić życzenie, а исполнить песню – wykonać или zaśpiewać.',
      'You spełnić a wish or a promise, but a song you wykonać or zaśpiewać.',
    ]
  ),
  'odważyć się': page(
    [
      'Zrobić coś, chociaż trochę się boisz.',
      'Сделать что-то, хотя и страшновато.',
      'To do something even though it scares you a little.',
    ],
    [
      ['nie *odważę się*', 'я не решусь', 'I won’t dare'],
      ['*odważył się* zaprotestować', 'он осмелился возразить', 'he dared to object'],
      ['*odważ się* wreszcie', 'решись наконец', 'be brave for once'],
      [
        'rzadko *odważa się* na zmiany',
        'редко решается на перемены',
        'rarely dares to change anything',
      ],
      ['kto *się odważy*?', 'кто рискнёт?', 'who’ll dare?'],
    ],
    [
      [
        'Pan Rudek drzemie i nikt nie *odważy się* włączyć odkurzacza.',
        'Рудек дремлет, и никто не осмелится включить пылесос.',
        'Rudek is having a nap, and nobody will dare to switch on the hoover.',
      ],
      [
        'Po trzech lekcjach *odważyłem się* zamówić kawę po polsku.',
        'После трёх уроков я решился заказать кофе по-польски.',
        'After three lessons I plucked up the courage to order a coffee in Polish.',
      ],
      [
        'Dzejson rzadko spotyka klienta, który *odważa się* powiedzieć, że za krótko.',
        'Джейсону редко попадается клиент, который решается сказать, что вышло слишком коротко.',
        'Dzejson rarely meets a client who dares to say it’s too short.',
      ],
    ],
    [
      [
        '*odważyć się* na pierwszy krok',
        'решиться на первый шаг',
        'to dare to take the first step',
      ],
      ['nie *odważyć się* odmówić', 'не посметь отказать', 'not to dare refuse'],
    ],
    [
      'Без się odważyć – это «отвесить»: odważyć kilo cukru.',
      'Without się, odważyć means to weigh out: odważyć kilo cukru.',
    ]
  ),
  postanowić: page(
    [
      'Zdecydować, że coś się zrobi.',
      'Твёрдо сказать себе или другим: так и сделаю.',
      'To make up your mind that you’re going to do something.',
    ],
    [
      ['*postanowiłam* to zmienić', 'я решила это изменить', 'I’ve decided to change it'],
      ['co *postanowiliście*?', 'что вы решили?', 'what have you decided?'],
      ['*postanów* coś wreszcie', 'реши уже что-нибудь', 'make up your mind'],
      [
        'co roku *postanawiam* to samo',
        'каждый год я принимаю одно и то же решение',
        'every year I make the same resolution',
      ],
      ['jak *postanowi* sąd', 'как решит суд', 'as the court decides'],
    ],
    [
      [
        'Teodor *postanowił* być spontaniczny i zapisał to w kalendarzu na czwartek.',
        'Теодор решил стать спонтанным и записал это в календарь на четверг.',
        'Teodor decided to be spontaneous and put it in his diary for Thursday.',
      ],
      [
        '*Postanowili*, że w tym roku nie kupują sobie prezentów, i oboje kupili.',
        'Они решили в этом году не дарить друг другу подарки, и оба подарили.',
        'They decided not to buy each other presents this year, and both did.',
      ],
      [
        '*Postanowiłam*, że od nowego roku będę chodzić do pracy pieszo.',
        'Я решила, что с нового года буду ходить на работу пешком.',
        'I’ve decided that from the new year I’ll walk to work.',
      ],
    ],
    [
      ['mocno *postanowić*', 'твёрдо решить', 'to make a firm decision'],
      ['*postanowić* inaczej', 'решить иначе', 'to decide otherwise'],
    ],
    [
      'Postanowić – принять решение. «Решить задачу или проблему» – rozwiązać.',
      'Postanowić is to make a decision. To solve a problem or a sum is rozwiązać.',
    ]
  ),
};
