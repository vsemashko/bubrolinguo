import { bi, type Label, type LessonKind } from '../concert/schema.ts';

/** A unit that is planned. Polish words in the grammar stand between asterisks. */
export type PlannedUnit = {
  goal: Label;
  /** What it teaches on the way. */
  grammar: Label;
  example: string;
  /** The grammar is explained here for the first time. */
  fresh?: true;
};
export type PlannedTopic = {
  title: Label;
  /** Its units, or only its situation, when the units are written later. */
  units?: PlannedUnit[];
  about?: Label;
  example?: string;
  /** The state exam asks about it. */
  exam?: true;
};
export type PlannedPart = {
  title: Label;
  level: Label;
  /** What the learner does in it. */
  doing: Label;
  topics: PlannedTopic[];
};

/** Every unit has six lessons, with so many exercises in them. New grammar takes the first one. */
export const SIX: { kind: LessonKind; tasks: number }[] = [
  { kind: 'words', tasks: 10 },
  { kind: 'story', tasks: 6 },
  { kind: 'mixed', tasks: 10 },
  { kind: 'radio', tasks: 8 },
  { kind: 'review', tasks: 10 },
  { kind: 'review', tasks: 10 },
];
export const UNITS = 5;

const unit = (goal: Label, grammar: Label, example: string, fresh?: true): PlannedUnit => ({
  ...{ goal, grammar, example },
  ...(fresh && { fresh }),
});

/**
 * The whole course: four parts, twenty topics in each, five units in a topic. The first topics are
 * ready, and the others are built from this. The reasons are in the course plan of 24 December 2026.
 */
export const plan: PlannedPart[] = [
  {
    title: bi('Что-то пошло не так', 'Something went wrong'),
    level: bi('уверенный B1', 'solid B1'),
    doing: bi(
      'Перенести, объяснить, пожаловаться, попросить.',
      'Rearrange, explain, complain, ask.'
    ),
    topics: [
      {
        title: bi('Встречи и планы', 'Meetings and plans'),
        units: [
          unit(
            bi(
              'Предложить время, даже если все заняты',
              'Suggest a time even when everybody is busy'
            ),
            bi('*pasuje mi, dam radę, najwcześniej*', '*pasuje mi, dam radę, najwcześniej*'),
            'Mogę cię wcisnąć między dwa spotkania.'
          ),
          unit(
            bi('Объяснить, почему время не подходит', 'Explain why a time doesn’t work'),
            bi('*dopiero, jeszcze, już* со временем', '*dopiero, jeszcze, już* with times'),
            'O szesnastej jeszcze pracuję, więc pasuje mi dopiero po osiemnastej.',
            true
          ),
          unit(
            bi('Переспросить, если не понял', 'Ask again when something isn’t clear'),
            bi('*mieć na myśli, chodzi o*', '*mieć na myśli, chodzi o*'),
            'Masz na myśli ten wtorek czy następny?'
          ),
          unit(
            bi('Перенести встречу', 'Move a meeting'),
            bi('*z… na…*', '*z… na…*'),
            'Przełóżmy to ze środy na piątek.'
          ),
          unit(
            bi(
              'Отказаться от приглашения и не обидеть',
              'Turn down an invitation without hurting anybody'
            ),
            bi('условное наклонение для вежливости', 'the conditional, to be polite'),
            'Chętnie bym przyszedł, ale obiecałem pomóc siostrze.',
            true
          ),
        ],
      },
      {
        title: bi('Дом и соседи', 'Home and neighbours'),
        units: [
          unit(
            bi(
              'Объяснить по телефону, что делать, пока льётся вода',
              'Explain on the phone what to do while the water is pouring'
            ),
            bi('*zanim* + совершенный вид', '*zanim* + perfective'),
            'Zakręć zawór, zanim zalejemy sąsiadów.',
            true
          ),
          unit(
            bi('Вызвать мастера', 'Call a repairman'),
            bi('*przestać, zacząć* + инфинитив', '*przestać, zacząć* + infinitive'),
            'Kaloryfer przestał grzać. Kiedy mógłby pan przyjść?'
          ),
          unit(
            bi('Попросить соседа вести себя тише', 'Ask a neighbour to be quieter'),
            bi('вежливая просьба: *mógłby, mogłaby*', 'polite requests: *mógłby, mogłaby*'),
            'Czy mogłaby pani trochę ściszyć muzykę?'
          ),
          unit(
            bi('Выяснить, чья очередь убирать', 'Find out whose turn it is to clean'),
            bi('*na zmianę, czyja kolej*', '*na zmianę, czyja kolej*'),
            'Umawialiśmy się, że sprzątamy łazienkę na zmianę. Czyja teraz kolej?'
          ),
          unit(
            bi(
              'Решить с хозяином квартиры, кто платит за ремонт',
              'Settle with the landlord who pays for the repair'
            ),
            bi('*skoro…, to…*', '*skoro…, to…*'),
            'Skoro pralka jest pana, to chyba pan powinien zapłacić za naprawę.',
            true
          ),
        ],
      },
      {
        title: bi('Погода и природа', 'Weather and nature'),
        units: [
          unit(
            bi('Решить, идти ли на прогулку', 'Decide whether to go for a walk'),
            bi('*zanosi się na, ma padać*', '*zanosi się na, ma padać*'),
            'Zanosi się na deszcz, weźmy parasol.'
          ),
          unit(
            bi('Собрать друга в поход', 'Help a friend pack for a hike'),
            bi('*przydać się* + дательный', '*przydać się* + dative'),
            'Przydadzą ci się ciepłe skarpety.'
          ),
          unit(
            bi('Описать место, которое поразило', 'Describe a place that amazed you'),
            bi('*tak…, że…*', '*tak…, że…*'),
            'Było tak cicho, że słyszeliśmy własne kroki.'
          ),
          unit(
            bi('Предупредить об опасности', 'Warn of a danger'),
            bi('«не делай»: несовершенный вид', '“don’t do it”: imperfective'),
            'Nie wchodź na lód, jest za cienki!',
            true
          ),
          unit(
            bi('Рассказать, как погода сорвала планы', 'Tell how the weather ruined your plans'),
            bi('причина: *przez* + винительный', 'cause: *przez* + accusative'),
            'Przez burzę musieliśmy wrócić wcześniej.',
            true
          ),
        ],
      },
      {
        title: bi('Дорога и поездки', 'Roads and trips'),
        units: [
          unit(
            bi('Вывести того, кто заблудился', 'Guide somebody who is lost'),
            bi('глаголы движения с приставками', 'verbs of motion with prefixes'),
            'Cofnij się do ronda i przejdź na drugą stronę.',
            true
          ),
          unit(
            bi('Разобраться с отменённым поездом', 'Deal with a cancelled train'),
            bi('готовая фраза с *został*', 'a ready phrase with *został*'),
            'Pociąg został odwołany z powodu awarii.'
          ),
          unit(
            bi('Предложить другой маршрут', 'Suggest another route'),
            bi('*zamiast* + инфинитив', '*zamiast* + infinitive'),
            'Zamiast czekać, przesiądźmy się do tramwaju.',
            true
          ),
          unit(
            bi('Рассказать, как поездка пошла не по плану', 'Tell how a trip went wrong'),
            bi('вид глагола: фон и событие', 'aspect: background and event'),
            'Zwiedzaliśmy zamek, kiedy zaczęła się burza.'
          ),
          unit(
            bi('Пожаловаться на гостиницу', 'Complain about a hotel'),
            bi('*inaczej niż, taki sam jak*', '*inaczej niż, taki sam jak*'),
            'Pokój wyglądał zupełnie inaczej niż na zdjęciach.'
          ),
        ],
      },
      {
        title: bi('Животные', 'Animals'),
        units: [
          unit(
            bi('Рассказать о характере питомца', 'Describe what a pet is like'),
            bi('*nie znosić, uwielbiać, kiedy*', '*nie znosić, uwielbiać, kiedy*'),
            'Mój kot nie znosi, kiedy ktoś go budzi.'
          ),
          unit(
            bi('Попросить присмотреть за собакой', 'Ask somebody to look after a dog'),
            bi(
              '*zająć się, opiekować się* + творительный',
              '*zająć się, opiekować się* + instrumental'
            ),
            'Czy możesz zająć się moim psem w weekend?',
            true
          ),
          unit(
            bi('Описать пропавшую собаку', 'Describe a lost dog'),
            bi('прилагательные в падежах', 'adjectives in the cases'),
            'Ma białą łatę na uchu i czerwoną obrożę.'
          ),
          unit(
            bi('Объяснить ветеринару, что случилось', 'Tell the vet what happened'),
            bi('*odkąd, od kiedy*', '*odkąd, od kiedy*'),
            'Nic nie je, odkąd wróciliśmy z działki.',
            true
          ),
          unit(
            bi('Отговорить заводить питомца сгоряча', 'Talk somebody out of a rash pet'),
            bi('*zastanów się, kto / czy*', '*zastanów się, kto / czy*'),
            'Zastanów się, kto będzie z nim wychodził.'
          ),
        ],
      },
      {
        title: bi('Еда и гости', 'Food and guests'),
        units: [
          unit(
            bi('Заказать с оговорками', 'Order with special wishes'),
            bi('*bez* + родительный множественного', '*bez* + genitive plural'),
            'Czy można zamówić to danie bez orzechów?'
          ),
          unit(
            bi('Объяснить рецепт', 'Explain a recipe'),
            bi('вид в повелительном, *aż*', 'aspect in the imperative, *aż*'),
            'Pokrój cebulę i smaż ją, aż będzie złota.',
            true
          ),
          unit(
            bi(
              'Поспорить с доставкой: привезли не то',
              'Argue with a delivery that brought the wrong thing'
            ),
            bi('*zamiast* + родительный', '*zamiast* + genitive'),
            'Zamiast pierogów z kapustą przywieźli państwo te z mięsem.'
          ),
          unit(
            bi('Принять гостей', 'Look after guests'),
            bi('«немного чего-то»: родительный', '“a little of something”: genitive'),
            'Może nałożę ci jeszcze sałatki?'
          ),
          unit(
            bi('Поспорить о вкусах', 'Argue about taste'),
            bi('*im…, tym…*', '*im…, tym…*'),
            'Im ostrzejsze, tym lepsze!',
            true
          ),
        ],
      },
      {
        title: bi('Работа', 'Work'),
        units: [
          unit(
            bi('Объяснить новичку, кто за что отвечает', 'Tell a newcomer who does what'),
            bi('*zajmować się, odpowiadać za*', '*zajmować się, odpowiadać za*'),
            'Umowami zajmuje się Marta, a za faktury odpowiada Piotr.',
            true
          ),
          unit(
            bi('Распределить дела', 'Share out the work'),
            bi('повелительное и будущее совершенного вида', 'imperative and perfective future'),
            'Ty przygotuj slajdy, a ja zadzwonię do klienta.'
          ),
          unit(
            bi('Объяснить, почему не готово', 'Explain why it isn’t ready'),
            bi('отрицание + родительный', 'negation + genitive'),
            'Nie skończyłem raportu, bo czekałem na dane.'
          ),
          unit(
            bi('Отпроситься и найти замену', 'Ask for time off and find a stand-in'),
            bi('*zgodzić się* + инфинитив', '*zgodzić się* + infinitive'),
            'Czy mogę wyjść o drugiej? Marta zgodziła się mnie zastąpić.'
          ),
          unit(
            bi('Передать чужую просьбу', 'Pass on somebody’s request'),
            bi('*prosić, żeby*', '*prosić, żeby*'),
            'Szefowa prosi, żebyśmy przyszli wcześniej.',
            true
          ),
        ],
      },
      {
        title: bi('Спорт и хобби', 'Sports and hobbies'),
        units: [
          unit(
            bi('Прийти на пробное занятие', 'Come to a trial class'),
            bi('*nigdy wcześniej nie…*', '*nigdy wcześniej nie…*'),
            'Nigdy wcześniej tego nie robiłem. Od czego najlepiej zacząć?'
          ),
          unit(
            bi(
              'Договориться заниматься вместе и не бросить',
              'Agree to train together and not to give up'
            ),
            bi('*kto…, ten…*', '*kto…, ten…*'),
            'Kto opuści trening, ten stawia kawę.',
            true
          ),
          unit(
            bi('Сказать, что больше не можешь', 'Say that you can’t go on'),
            bi('*nie dać rady, ani* + родительный', '*nie dać rady, ani* + genitive'),
            'Nie dam rady przebiec ani kilometra więcej.'
          ),
          unit(
            bi('Подбодрить', 'Cheer somebody on'),
            bi('*nie poddawaj się*, *został, zostało*', '*nie poddawaj się*, *został, zostało*'),
            'Nie poddawaj się, został ostatni kilometr!'
          ),
          unit(
            bi('Похвастаться результатом', 'Boast about a result'),
            bi('*udało mi się* + инфинитив', '*udało mi się* + infinitive'),
            'Udało mi się przebiec pięć kilometrów.',
            true
          ),
        ],
      },
      {
        title: bi('Здоровье', 'Health'),
        units: [
          unit(
            bi('Записаться к врачу', 'Make a doctor’s appointment'),
            bi('*najbliższy, jak najszybciej*', '*najbliższy, jak najszybciej*'),
            'Chciałabym się zapisać do internisty na najbliższy wolny termin.'
          ),
          unit(
            bi(
              'Описать боль, которая то проходит, то возвращается',
              'Describe a pain that comes and goes'
            ),
            bi('*raz…, raz…*, *zwłaszcza*', '*raz…, raz…*, *zwłaszcza*'),
            'Ból raz przechodzi, raz wraca, zwłaszcza w nocy.'
          ),
          unit(
            bi(
              'Уточнить в аптеке, с чем нельзя сочетать лекарство',
              'Ask at the chemist’s what a medicine doesn’t go with'
            ),
            bi(
              'вопрос с предлогом: *z czym, na co*',
              'questions with a preposition: *z czym, na co*'
            ),
            'Z czym nie można łączyć tego leku?',
            true
          ),
          unit(
            bi('Дать совет', 'Give advice'),
            bi('*na twoim miejscu* + условное', '*na twoim miejscu* + conditional'),
            'Na twoim miejscu poszłabym do lekarza.',
            true
          ),
          unit(
            bi('Рассказать о травме', 'Tell how you got hurt'),
            bi('прошедшее время с *się*', 'past tense with *się*'),
            'Poślizgnęłam się na schodach i skręciłam kostkę.'
          ),
        ],
      },
      {
        title: bi('Одежда и внешность', 'Clothes and looks'),
        units: [
          unit(
            bi('Договориться, как узнать друг друга', 'Agree how to recognise each other'),
            bi('*mieć na sobie, ubrany w*', '*mieć na sobie, ubrany w*'),
            'Będę miała na sobie zielony płaszcz.'
          ),
          unit(
            bi(
              'Сказать правду о наряде и не обидеть',
              'Tell the truth about an outfit without hurting anybody'
            ),
            bi('*pasować do, jest ci w… lepiej*', '*pasować do, jest ci w… lepiej*'),
            'W niebieskim jest ci lepiej.'
          ),
          unit(
            bi('Объяснить парикмахеру, чего хочешь', 'Tell the hairdresser what you want'),
            bi('*tylko, nie za* + наречие', '*tylko, nie za* + adverb'),
            'Proszę tylko podciąć końcówki, nie za krótko.'
          ),
          unit(
            bi('Отдать вещь в ремонт', 'Take something to be altered'),
            bi('*do* + существительное от глагола', '*do* + a noun made of a verb'),
            'Chciałabym oddać spodnie do skrócenia.',
            true
          ),
          unit(
            bi('Подобрать одежду к случаю', 'Choose clothes for an occasion'),
            bi('*wypada, nie wypada*', '*wypada, nie wypada*'),
            'Na ślub nie wypada iść w dżinsach.',
            true
          ),
        ],
      },
      {
        title: bi('Покупки и услуги', 'Shopping and services'),
        units: [
          unit(
            bi('Выбрать и сравнить', 'Compare and choose'),
            bi('сравнение наречий', 'comparing adverbs'),
            'Ta kurtka jest cieplejsza, ale tamta lepiej leży.'
          ),
          unit(
            bi('Вернуть товар', 'Return a purchase'),
            bi('*który* в разных падежах', '*który* in different cases'),
            'Chciałbym zwrócić buty, które kupiłem w zeszłym tygodniu.',
            true
          ),
          unit(
            bi('Найти посылку на почте', 'Track down a parcel at the post office'),
            bi(
              '*miał* + инфинитив, *nie ma* + родительный',
              '*miał* + infinitive, *nie ma* + genitive'
            ),
            'Paczka miała przyjść wczoraj, a nadal jej nie ma.'
          ),
          unit(
            bi('Выяснить, за что штраф в библиотеке', 'Find out what the library fine is for'),
            bi(
              'вопрос внутри фразы: *za co, do kiedy*',
              'a question inside a sentence: *za co, do kiedy*'
            ),
            'Nie rozumiem, za co mam zapłacić, przecież oddałam książki w terminie.'
          ),
          unit(
            bi('Поторговаться', 'Haggle'),
            bi('*gdyby* + условное', '*gdyby* + conditional'),
            'Gdyby pan zszedł z ceny, wziąłbym od razu.',
            true
          ),
        ],
      },
      {
        title: bi('Праздники и традиции', 'Holidays and traditions'),
        units: [
          unit(
            bi('Объяснить обычай', 'Explain a custom'),
            bi('безличное *się*', 'impersonal *się*'),
            'W Wigilię zostawia się jedno wolne miejsce przy stole.',
            true
          ),
          unit(
            bi('Выбрать подарок', 'Choose a present'),
            bi('*coś, co*; *ktoś, kto*', '*coś, co*; *ktoś, kto*'),
            'Kupmy jej coś, co naprawdę się przyda.'
          ),
          unit(
            bi('Распределить, кто что принесёт', 'Agree who brings what'),
            bi('*każdy, wszyscy, nikt*', '*każdy, wszyscy, nikt*'),
            'Każdy coś przynosi: ja zrobię sałatkę, a ty upiecz ciasto.'
          ),
          unit(
            bi('Отказаться от добавки', 'Refuse a second helping'),
            bi('двойное отрицание', 'double negation'),
            'Było pyszne, ale naprawdę nic już nie zmieszczę.'
          ),
          unit(
            bi('Сказать тост', 'Make a toast'),
            bi('пожелание: *oby, niech*', 'wishes: *oby, niech*'),
            'Oby nam się dobrze działo!',
            true
          ),
        ],
      },
      {
        title: bi('Семья и отношения', 'Family and relationships'),
        units: [
          unit(
            bi('Объяснить запутанное родство', 'Explain who is related to whom'),
            bi('цепочка родительных, обращение', 'a chain of genitives, forms of address'),
            'To córka siostry mojej babci, ale mówię do niej „ciociu”.'
          ),
          unit(
            bi('Описать непростой характер', 'Describe a difficult character'),
            bi('*polegać na, ufać, wierzyć w*', '*polegać na, ufać, wierzyć w*'),
            'Bywa uparty, ale zawsze można na nim polegać.',
            true
          ),
          unit(
            bi('Вспомнить детство', 'Remember your childhood'),
            bi('привычка в прошлом, *jako*', 'habits in the past, *jako*'),
            'Jako dziecko spędzałam u babci każde wakacje.'
          ),
          unit(
            bi('Помириться', 'Make peace'),
            bi('местоимения *cię, ciebie, ci, tobie*', 'the pronouns *cię, ciebie, ci, tobie*'),
            'Przepraszam, nie chciałem cię urazić.'
          ),
          unit(
            bi('Поздравить и пожелать', 'Congratulate somebody and wish them well'),
            bi('*życzyć* + два падежа, звательный', '*życzyć* + two cases, vocative'),
            'Kochana Aniu, życzę ci dużo szczęścia i cierpliwości!',
            true
          ),
        ],
      },
      {
        title: bi('Машина', 'The car'),
        units: [
          unit(
            bi('Объяснить механику, что не так', 'Tell a mechanic what is wrong'),
            bi('*coś, ktoś, gdzieś*', '*coś, ktoś, gdzieś*'),
            'Coś stuka, kiedy skręcam w prawo.'
          ),
          unit(
            bi('Оправдаться за неправильную парковку', 'Talk your way out of bad parking'),
            bi('порядок слов: важное в конце', 'word order: what matters comes last'),
            'Nie zauważyłam znaku, bo zasłaniało go drzewo.',
            true
          ),
          unit(
            bi('Подсказать водителю', 'Give a driver directions'),
            bi('*zaraz za, tuż przed* + творительный', '*zaraz za, tuż przed* + instrumental'),
            'Skręć w prawo zaraz za stacją benzynową.'
          ),
          unit(
            bi('Рассказать о мелкой аварии', 'Tell about a small accident'),
            bi('«мне в машину»: дательный', '“into my car”: dative'),
            'Ktoś wjechał mi w tył na światłach.',
            true
          ),
          unit(
            bi('Предложить подвезти', 'Offer a lift'),
            bi('*podwieźć, odebrać*; *i tak*', '*podwieźć, odebrać*; *i tak*'),
            'Mogę cię podwieźć, i tak jadę w tamtą stronę.'
          ),
        ],
      },
      {
        title: bi('Документы и учреждения', 'Papers and offices'),
        units: [
          unit(
            bi('Узнать, что принести', 'Find out what to bring'),
            bi('*trzeba, należy, wystarczy*', '*trzeba, należy, wystarczy*'),
            'Do wniosku trzeba dołączyć dwa zdjęcia.'
          ),
          unit(
            bi('Заполнить бланк', 'Fill in a form'),
            bi(
              '*proszę* + инфинитив, творительный способа',
              '*proszę* + infinitive, instrumental of means'
            ),
            'Proszę wpisać nazwisko drukowanymi literami.'
          ),
          unit(
            bi(
              'Срок прошёл: узнать, что ещё можно сделать',
              'Miss a deadline and ask what can still be done'
            ),
            bi('*da się, nie da się*', '*da się, nie da się*'),
            'Termin minął wczoraj. Czy da się jeszcze coś zrobić?',
            true
          ),
          unit(
            bi('Спросить о своём деле', 'Ask how your case is going'),
            bi('косвенный вопрос с *czy*', 'indirect questions with *czy*'),
            'Chciałbym się dowiedzieć, czy moja sprawa jest już załatwiona.',
            true
          ),
          unit(
            bi('Написать официальную просьбу', 'Write a formal request'),
            bi('готовая фраза для письма', 'a ready phrase for a letter'),
            'Zwracam się z prośbą o przesunięcie terminu.'
          ),
        ],
      },
      {
        title: bi('Новости и происшествия', 'News and incidents'),
        units: [
          unit(
            bi('Пересказать новость', 'Pass on a piece of news'),
            bi('*podobno, słyszałam, że*', '*podobno, słyszałam, że*'),
            'Podobno zamknęli most.'
          ),
          unit(
            bi('Рассказать, что видел', 'Tell what you saw'),
            bi('*widziałam, jak*; *biec* с приставками', '*widziałam, jak*; *biec* with prefixes'),
            'Widziałam, jak ktoś wybiegł ze sklepu.',
            true
          ),
          unit(
            bi('Заявить о краже', 'Report a theft'),
            bi('готовая фраза на *-no*', 'a ready phrase in *-no*'),
            'Ukradziono mi rower sprzed bloku.'
          ),
          unit(
            bi('Предположить, что случилось', 'Guess what happened'),
            bi('*może…, a może…*', '*może…, a może…*'),
            'Może zapomniał zamknąć okno, a może ktoś miał klucz.'
          ),
          unit(
            bi('Усомниться', 'Doubt it'),
            bi('*nie wierzę, żeby*', '*nie wierzę, żeby*'),
            'Nie wierzę, żeby on to zrobił.',
            true
          ),
        ],
      },
      {
        title: bi('Страхи и сны', 'Fears and dreams'),
        units: [
          unit(
            bi('Рассказать странный сон', 'Tell a strange dream'),
            bi('*śniło mi się, że*', '*śniło mi się, że*'),
            'Śniło mi się, że spóźniłam się na własny ślub.',
            true
          ),
          unit(
            bi('Признаться, чего боишься', 'Admit what you are afraid of'),
            bi('*bać się*, *chociaż*', '*bać się*, *chociaż*'),
            'Boję się latać, chociaż wiem, że to bezpieczne.'
          ),
          unit(
            bi('Успокоить', 'Calm somebody down'),
            bi('*nie ma się czego* + инфинитив', '*nie ma się czego* + infinitive'),
            'Spokojnie, nie ma się czego bać.',
            true
          ),
          unit(
            bi('Объяснить, почему не выспался', 'Explain why you didn’t sleep'),
            bi('как долго: *przez całą noc*', 'how long: *przez całą noc*'),
            'Przez całą noc nie mogłem zasnąć.'
          ),
          unit(
            bi('Рассказать, как перестал бояться', 'Tell how you stopped being afraid'),
            bi('*przyzwyczaić się do*', '*przyzwyczaić się do*'),
            'Powoli przyzwyczaiłem się do wysokości.'
          ),
        ],
      },
      {
        title: bi('Культура и отдых', 'Culture and free time'),
        units: [
          unit(
            bi(
              'Посоветовать фильм и не раскрыть концовку',
              'Recommend a film without giving the end away'
            ),
            bi('*którzy* и *które*', '*którzy* and *które*'),
            'Polecam ci film o ludziach, którzy szukają skarbu. Końca nie zdradzę!'
          ),
          unit(
            bi(
              'Выйти из положения, когда билетов не хватило',
              'Find a way out when there aren’t enough tickets'
            ),
            bi('сколько нас: *było nas pięciu*', 'how many of us: *było nas pięciu*'),
            'Było nas pięciu, a zostały tylko cztery bilety, więc poszliśmy na późniejszy seans.',
            true
          ),
          unit(
            bi('Сказать, что разочарован', 'Say that you are disappointed'),
            bi(
              'глаголы с родительным: *spodziewać się*',
              'verbs with the genitive: *spodziewać się*'
            ),
            'Spodziewałem się czegoś więcej.',
            true
          ),
          unit(
            bi('Объяснить правила игры', 'Explain the rules of a game'),
            bi('*pozbyć się* + родительный, *kto…, ten…*', '*pozbyć się* + genitive, *kto…, ten…*'),
            'Kto pierwszy pozbędzie się kart, ten wygrywa.'
          ),
          unit(
            bi('Пересказать матч', 'Retell a match'),
            bi('вид глагола: процесс и итог', 'aspect: what went on and how it ended'),
            'Przegrywaliśmy, ale w ostatniej minucie strzeliliśmy gola.'
          ),
        ],
      },
      {
        title: bi('Плохой день', 'A bad day'),
        units: [
          unit(
            bi(
              'Предупредить, что опоздаешь, и назвать причину',
              'Warn that you’ll be late and say why'
            ),
            bi('«от меня уехал»: *uciekł mi*', '“the bus left without me”: *uciekł mi*'),
            'Spóźnię się, bo uciekł mi autobus.'
          ),
          unit(
            bi('Извиниться так, чтобы поверили', 'Apologise so that they believe you'),
            bi('живые обороты', 'everyday phrases'),
            'To moja wina, zupełnie wyleciało mi to z głowy.'
          ),
          unit(
            bi('Оправдаться', 'Explain yourself'),
            bi('*myślałem, że* + настоящее время', '*myślałem, że* + present tense'),
            'Myślałem, że spotkanie jest jutro.',
            true
          ),
          unit(
            bi('Посочувствовать', 'Show sympathy'),
            bi('*szkoda, że*, вывод в условном', '*szkoda, że*, then the conditional'),
            'Strasznie mi przykro. Szkoda, że nie zadzwoniłeś, pomogłabym ci.',
            true
          ),
          unit(
            bi('Попросить об одолжении', 'Ask a favour'),
            bi('мягкая просьба: *miałbym*', 'a gentle request: *miałbym*'),
            'Miałbym do ciebie prośbę.'
          ),
        ],
      },
      {
        title: bi('Учёба и техника', 'Studying and gadgets'),
        units: [
          unit(
            bi('Рассказать, что не даётся', 'Say what you still find hard'),
            bi('*wciąż, już nie, jeszcze nie*', '*wciąż, już nie, jeszcze nie*'),
            'Rozumiem prawie wszystko, ale wciąż mylę końcówki.'
          ),
          unit(
            bi(
              'Выяснить, надо ли сдавать экзамен ещё раз',
              'Find out whether you must take the exam again'
            ),
            bi('*skoro* в вопросе', '*skoro* in a question'),
            'Czy muszę jeszcze raz zdawać ten egzamin, skoro mam już certyfikat?'
          ),
          unit(
            bi('Описать неполадку', 'Describe a fault'),
            bi('*za każdym razem, gdy*', '*za każdym razem, gdy*'),
            'Aplikacja zawiesza się za każdym razem, gdy próbuję dodać zdjęcie.',
            true
          ),
          unit(
            bi('Объяснить по шагам', 'Explain step by step'),
            bi(
              'порядок действий: *najpierw, dopiero potem*',
              'the order of steps: *najpierw, dopiero potem*'
            ),
            'Najpierw sprawdź, czy jest papier, a dopiero potem włącz drukarkę.'
          ),
          unit(
            bi('Поспорить о телефонах', 'Argue about phones'),
            bi('*bardziej…, niż…*', '*bardziej…, niż…*'),
            'Telefony bardziej przeszkadzają, niż pomagają.',
            true
          ),
        ],
      },
    ],
  },
  {
    title: bi('Довести дело до конца', 'Seeing it through'),
    level: bi('верхний B1', 'upper B1'),
    doing: bi('Каждая тема – одно дело из пяти шагов.', 'Every topic is one matter in five steps.'),
    topics: [
      {
        title: bi('Дом и соседи', 'Home and neighbours'),
        about: bi(
          'Ремонт: смета, сроки, переделка',
          'A renovation: the estimate, the deadlines, doing it again'
        ),
        example: 'Ściany zostały pomalowane, ale podłoga nie jest jeszcze skończona.',
      },
      {
        title: bi('Аэропорт и багаж', 'Airport and luggage'),
        about: bi(
          'Чемодан не прилетел, а завтра свадьба',
          'The suitcase hasn’t arrived, and the wedding is tomorrow'
        ),
        example: 'Walizka nie doleciała, a w środku jest garnitur na jutrzejszy ślub.',
      },
      {
        title: bi('Еда и гости', 'Food and guests'),
        about: bi(
          'Семейный обед: рецепты, диеты, споры за столом',
          'A family dinner: recipes, diets, arguments at the table'
        ),
        example: 'Po dodaniu mąki mieszaj przez pięć minut.',
      },
      {
        title: bi('Парк аттракционов', 'Amusement park'),
        about: bi(
          'Два часа в очереди, и аттракцион закрыли',
          'Two hours in the queue, and the ride is closed'
        ),
        example:
          'Staliśmy w kolejce dwie godziny tylko po to, żeby usłyszeć, że rollercoaster jest nieczynny.',
      },
      {
        title: bi('Здоровье', 'Health'),
        about: bi(
          'Обследование: понять врача, сменить привычки',
          'Check-ups: understand the doctor, change your habits'
        ),
        example: 'Po badaniach lekarz zalecił mi więcej ruchu i zmianę diety.',
      },
      {
        title: bi('Продажа в интернете', 'Selling online'),
        about: bi(
          '«Последняя цена?»: торг, странные покупатели, обман',
          '“Best price?”: haggling, odd buyers, a scam'
        ),
        example: 'Mogę zejść z ceny, ale na pewno nie o połowę.',
      },
      {
        title: bi('Сад и дача', 'Garden and allotment'),
        about: bi(
          'Заброшенный участок: что сажать, кто поливает, спор о заборе',
          'An overgrown plot: what to plant, who waters it, a row about the fence'
        ),
        example: 'Pomidory trzeba podlewać rano, zanim zrobi się gorąco.',
      },
      {
        title: bi('Школа и родители', 'School and parents'),
        about: bi(
          'Родительское собрание: оценки, кружки, поездка класса',
          'Parents’ evening: marks, clubs, the class trip'
        ),
        example: 'Syn twierdzi, że nic nie było zadane.',
        exam: true,
      },
      {
        title: bi('Культура и отдых', 'Culture and free time'),
        about: bi('Сериал: тайны, мотивы, отзыв', 'A series: secrets, motives, a review'),
        example: 'To ta kobieta, o której wszyscy mówią.',
      },
      {
        title: bi('Матч и болельщики', 'Match day'),
        about: bi(
          'Финал в большой компании: прогнозы, правила, спор о судье',
          'The final with friends: predictions, rules, a row about the referee'
        ),
        example: 'Gdyby sędzia to zauważył, byłby rzut karny.',
      },
      {
        title: bi('Покупки и услуги', 'Shopping and services'),
        about: bi(
          'Спорный возврат: от разговора до письменной жалобы',
          'A disputed return: from a chat to a written complaint'
        ),
        example: 'Mimo że mam paragon, nie chcą przyjąć zwrotu.',
      },
      {
        title: bi('Гадания и костюмы', 'Fortune-telling and costumes'),
        about: bi(
          'Анджейки и Хэллоуин: воск, костюм в последнюю минуту, спор о чужих праздниках',
          'St Andrew’s Eve and Halloween: wax, a last-minute costume, a row about other people’s holidays'
        ),
        example: 'Przebrałam się za ducha, bo nie miałam czasu wymyślić nic lepszego.',
      },
      {
        title: bi('Дорога и поездки', 'Roads and trips'),
        about: bi(
          'Поход в горы: маршрут, погода, заблудились',
          'A mountain hike: the route, the weather, getting lost'
        ),
        example: 'Zanim dotarliśmy do schroniska, zdążyło się ściemnić.',
      },
      {
        title: bi('Деньги', 'Money'),
        about: bi(
          'Общий бюджет: расходы, долг, крупная покупка',
          'A shared budget: expenses, a debt, a big purchase'
        ),
        example: 'Odkładamy po dwieście złotych miesięcznie.',
      },
      {
        title: bi('Необитаемый остров', 'Desert island'),
        about: bi(
          'Выжить вместе: распределить роли, спорить, решать',
          'Survive together: share the jobs, argue, decide'
        ),
        example: 'Gdybyśmy mieli nóż, moglibyśmy zbudować szałas.',
      },
      {
        title: bi('Новости и происшествия', 'News and incidents'),
        about: bi(
          'Детектив во дворе: улики, вопросы, версии',
          'A detective story in the yard: clues, questions, theories'
        ),
        example: 'Ktoś musiał mieć klucz, bo zamek jest cały.',
      },
      {
        title: bi('Сплетни и тайны', 'Gossip and secrets'),
        about: bi(
          'Слух о соседе: услышать, усомниться, не разнести',
          'A rumour about a neighbour: hear it, doubt it, don’t spread it'
        ),
        example: 'Nie wiem, czy to prawda, więc lepiej nikomu o tym nie mówmy.',
      },
      {
        title: bi('Отпуск', 'Holidays'),
        about: bi(
          'Турфирма или домик в деревне: выбрать, забронировать, разочароваться',
          'A travel agency or a cottage: choose, book, be disappointed'
        ),
        example: 'W ofercie była mowa o widoku na morze, a nie na parking.',
        exam: true,
      },
      {
        title: bi('Музыка', 'Music'),
        about: bi(
          'Группа перед концертом: репетиции, вкусы, отзывы',
          'A band before its concert: rehearsals, tastes, reviews'
        ),
        example: 'Na próbie wszystko brzmiało dobrze, problemy zaczęły się dopiero na scenie.',
      },
      {
        title: bi('Мечты и цели', 'Dreams and goals'),
        about: bi(
          'Сменить профессию: план, сомнения, поддержка',
          'A new profession: a plan, doubts, support'
        ),
        example: 'Zapiszę się na ten kurs, nawet jeśli będzie trwał rok.',
      },
    ],
  },
  {
    title: bi('Убедить и разобраться', 'Winning them over'),
    level: bi('B2', 'B2'),
    doing: bi(
      'Спорить, писать официально, сравнивать источники.',
      'Argue, write formally, compare sources.'
    ),
    topics: [
      {
        title: bi('Дом и соседи', 'Home and neighbours'),
        about: bi(
          'Собрание жильцов: предложить, возразить, проголосовать',
          'A residents’ meeting: propose, object, vote'
        ),
        example: 'Jestem przeciwko temu pomysłowi, choć rozumiem jego cel.',
      },
      {
        title: bi('Хорошие манеры', 'Good manners'),
        about: bi(
          'Официальный приём: представиться, поддержать беседу, вовремя уйти',
          'A formal reception: introduce yourself, keep a conversation going, leave in time'
        ),
        example: 'Pozwolą państwo, że się przedstawię.',
      },
      {
        title: bi('Рынок жилья', 'The housing market'),
        about: bi(
          'Снять или купить: объявления, договор, кредит',
          'Rent or buy: ads, a contract, a loan'
        ),
        example: 'Zanim podpiszemy umowę, wolelibyśmy pokazać ją prawnikowi.',
        exam: true,
      },
      {
        title: bi('Супергерой двора', 'The superhero next door'),
        about: bi(
          'Кто-то ночами чинит лифты: слухи, интервью, разоблачение',
          'Somebody repairs lifts at night: rumours, an interview, the truth'
        ),
        example: 'Podobno naprawił windę, zanim ktokolwiek zadzwonił po serwis.',
      },
      {
        title: bi('Работа', 'Work'),
        about: bi('Собеседование и новая роль', 'A job interview and a new role'),
        example: 'Szukamy osoby znającej dwa języki.',
      },
      {
        title: bi('Кабаны под окнами', 'Boars under the window'),
        about: bi(
          'Дикие звери в городе: жители, власти, защитники',
          'Wild animals in the city: residents, officials, defenders'
        ),
        example: 'Dziki będą wracać, dopóki ktoś będzie je dokarmiał.',
      },
      {
        title: bi('Экология', 'Ecology'),
        about: bi(
          'Спор о климате: доводы, уступки, цена решений',
          'A debate about the climate: arguments, concessions, the price of decisions'
        ),
        example: 'Wprawdzie to rozwiązanie jest drogie, ale z czasem się opłaci.',
      },
      {
        title: bi('Театр и музей', 'Theatre and museum'),
        about: bi(
          'Ночь музеев: очередь, странная выставка, спор об искусстве',
          'Museum night: a queue, a strange exhibition, a debate about art'
        ),
        example: 'Nie przepadam za sztuką współczesną, ale ta wystawa dała mi do myślenia.',
        exam: true,
      },
      {
        title: bi('Документы и учреждения', 'Papers and offices'),
        about: bi(
          'Отказ: понять решение и оспорить его',
          'A refusal: understand the decision and appeal'
        ),
        example: 'Wniosek odrzucono z powodu braku podpisu.',
      },
      {
        title: bi('Студнювка', 'The studniówka'),
        about: bi(
          'Польский выпускной бал: полонез, наряды, родители и взрослые дети',
          'The Polish prom: the polonaise, the outfits, parents and grown-up children'
        ),
        example: 'Poloneza ćwiczono od listopada, a i tak wszyscy się pomylili.',
      },
      {
        title: bi('Вуз и диплом', 'University and degree'),
        about: bi(
          'Выбрать специальность, договориться в деканате, защититься',
          'Choose a subject, sort things out at the office, defend a thesis'
        ),
        example: 'Gdybym miała wybierać jeszcze raz, poszłabym na te same studia.',
      },
      {
        title: bi('Олимпиада и рекорды', 'The Olympics and records'),
        about: bi(
          'Прыжки с трамплина на диване: прогнозы, допинг, деньги в спорте',
          'Ski jumping from the sofa: predictions, doping, money in sport'
        ),
        example: 'Nikt się nie spodziewał, że skoczy dalej niż obrońca tytułu.',
      },
      {
        title: bi('Семья и отношения', 'Family and relationships'),
        about: bi(
          'Свадьба: обычаи, тосты, спор поколений',
          'A wedding: customs, toasts, a clash of generations'
        ),
        example: 'Przyszło kilkunastu gości i pięcioro dzieci.',
      },
      {
        title: bi('Бюджет района', 'The district budget'),
        about: bi(
          'Парк или парковка: придумать проект и собрать голоса',
          'A park or a car park: think up a project and win votes'
        ),
        example: 'Zamiast kolejnego parkingu przydałby się tu park.',
        exam: true,
      },
      {
        title: bi('История города', 'History of a city'),
        about: bi(
          'Город тогда и сейчас: рассказ старожила',
          'The city then and now: an old resident tells'
        ),
        example: 'Tam, gdzie dziś stoi galeria handlowa, kiedyś była fabryka.',
      },
      {
        title: bi('Новости и происшествия', 'News and incidents'),
        about: bi(
          'Правда или фейк: сравнить два сообщения об одном событии',
          'True or fake: compare two reports of one event'
        ),
        example: 'Według świadków nikt nie został ranny, choć media podały co innego.',
      },
      {
        title: bi('Волонтёрство', 'Volunteering'),
        about: bi(
          'Сбор денег, приют для животных, помощь соседям',
          'Raising money, an animal shelter, helping neighbours'
        ),
        example: 'Każdy pomaga, jak może: jedni dają pieniądze, inni swój czas.',
        exam: true,
      },
      {
        title: bi('Сказки и легенды', 'Tales and legends'),
        about: bi(
          'Польские легенды: пересказать, сменить рассказчика, придумать конец',
          'Polish legends: retell them, change the narrator, invent an ending'
        ),
        example: 'Smok, którego wszyscy się bali, okazał się wegetarianinem.',
      },
      {
        title: bi('Без работы', 'Out of work'),
        about: bi(
          'Увольнение, пособие, переобучение, новый старт',
          'A dismissal, benefits, retraining, a new start'
        ),
        example: 'Zwolniono mnie w maju i od tamtej pory szukam czegoś nowego.',
        exam: true,
      },
      {
        title: bi('Учёба и техника', 'Studying and gadgets'),
        about: bi(
          'Мошенники в сети: распознать, предупредить, заявить',
          'Online fraud: spot it, warn others, report it'
        ),
        example: 'Logując się, zawsze sprawdzaj adres strony.',
      },
    ],
  },
  {
    title: bi('Тон, намёк, стиль', 'Tone, hints and style'),
    level: bi('верх B2', 'upper B2'),
    doing: bi(
      'Ирония, пересказ, разный стиль, трудные темы.',
      'Irony, retelling, different styles, difficult subjects.'
    ),
    topics: [
      {
        title: bi('Встречи и планы', 'Meetings and plans'),
        about: bi(
          'Неловкое положение: намекнуть, сгладить, помирить',
          'An awkward moment: hint, smooth it over, make peace'
        ),
        example: 'Gdybyś uprzedził mnie wcześniej, przełożylibyśmy spotkanie.',
      },
      {
        title: bi('Выборы', 'Elections'),
        about: bi(
          'Дебаты кандидатов: обещания, вопросы, уход от ответа',
          'A candidates’ debate: promises, questions, dodging the answer'
        ),
        example: 'Nie odpowiedział pan na pytanie, skąd pan weźmie na to pieniądze.',
      },
      {
        title: bi('Еда и гости', 'Food and guests'),
        about: bi(
          'Ресторанный критик: рецензия с иронией',
          'A restaurant critic: a review with irony'
        ),
        example: 'Zupa była tak słona, jakby kucharz się zakochał.',
      },
      {
        title: bi('Фокусы и кабаре', 'Magic and cabaret'),
        about: bi(
          'Иллюзионист в доме культуры: разоблачить, пошутить, не обидеть',
          'An illusionist at the community centre: expose, joke, don’t offend'
        ),
        example: 'Choć patrzyłam mu na ręce, nie mam pojęcia, jak to zrobił.',
      },
      {
        title: bi('Работа', 'Work'),
        about: bi(
          'Переговоры: мягко не согласиться, подвести итог письмом',
          'Negotiations: disagree gently, sum up in an email'
        ),
        example: 'Po przeanalizowaniu oferty proponujemy inny termin.',
      },
      {
        title: bi('Уехать или остаться', 'Leave or stay'),
        about: bi(
          'Эмиграция: сравнить жизнь, скучать, решать, возвращаться ли',
          'Emigration: compare lives, miss home, decide whether to go back'
        ),
        example: 'Mieszkając za granicą, najbardziej tęskniłam za zwykłym chlebem.',
        exam: true,
      },
      {
        title: bi('Здоровье', 'Health'),
        about: bi(
          'Усталость: поддержать, поставить границы',
          'Tiredness: support somebody, set limits'
        ),
        example: 'Nie dość, że pracuję w weekendy, to jeszcze odbieram telefony w nocy.',
      },
      {
        title: bi('Реклама', 'Advertising'),
        about: bi('Заметить уловку, продать самому', 'Notice the trick, sell something yourself'),
        example: 'Bezprzewodowe, bezpieczne, bezkonkurencyjne!',
      },
      {
        title: bi('Зависимости и привычки', 'Addictions and habits'),
        about: bi(
          'Спор на месяц: без телефона, сигарет и сладкого',
          'A bet for a month: no phone, no cigarettes, no sweets'
        ),
        example: 'Rzucanie palenia szło mi świetnie, dopóki w pracy nie zrobiło się nerwowo.',
        exam: true,
      },
      {
        title: bi('Суд', 'In court'),
        about: bi(
          'Дело о пропавшем торте: обвинение, алиби, приговор',
          'The case of the missing cake: a charge, an alibi, a verdict'
        ),
        example: 'Oskarżony utrzymuje, że w tym czasie spał.',
      },
      {
        title: bi('Семья и отношения', 'Family and relationships'),
        about: bi(
          'Семейная история: письма, происхождение, поколения',
          'A family story: letters, origins, generations'
        ),
        example: 'Dopóki nie znalazłam listów, nic o tym nie wiedziałam.',
      },
      {
        title: bi('Память о войне', 'Memory of the war'),
        about: bi(
          'Минута молчания 1 августа, семейные рассказы, музей',
          'The minute of silence on 1 August, family stories, a museum'
        ),
        example: 'O siedemnastej zawyły syreny i całe miasto stanęło.',
        exam: true,
      },
      {
        title: bi('Вера и обычаи', 'Faith and customs'),
        about: bi(
          'Визит священника, свечи на кладбище, праздники без веры',
          'The priest’s visit, candles on the graves, holidays without faith'
        ),
        example: 'Nie jestem wierzący, ale na groby jeżdżę co roku.',
        exam: true,
      },
      {
        title: bi('Бизнес', 'Business'),
        about: bi(
          'Маленькое кафе: идея, цифры, кризис',
          'A small café: an idea, the figures, a crisis'
        ),
        example: 'Sprzedaż wzrosła o dziesięć procent w porównaniu z zeszłym rokiem.',
      },
      {
        title: bi('Культура и отдых', 'Culture and free time'),
        about: bi(
          'Страшные истории у костра: напряжение, намёк, развязка',
          'Scary stories by the fire: suspense, a hint, the end'
        ),
        example: 'Nikt się nie odezwał, jakby wszyscy wstrzymali oddech.',
      },
      {
        title: bi('Пенсия и поколения', 'Pensions and generations'),
        about: bi(
          'Кто кому помогает: пенсионеры, взрослые дети, деньги',
          'Who helps whom: pensioners, grown-up children, money'
        ),
        example: 'Za naszych czasów nikt nie pytał, czy praca daje szczęście.',
        exam: true,
      },
      {
        title: bi('Наука и открытия', 'Science and discoveries'),
        about: bi(
          'Пирамиды, НЛО и изобретения: версии, доказательства, сомнения',
          'Pyramids, UFOs and inventions: theories, evidence, doubts'
        ),
        example: 'Nie ma dowodów na to, że ktoś tam był.',
      },
      {
        title: bi('Ностальгия', 'Nostalgia'),
        about: bi(
          'Встреча одноклассников: воспоминания, шутки, кто как изменился',
          'A class reunion: memories, jokes, who has changed'
        ),
        example: 'Gdyby nie tamten wyjazd, pewnie nigdy byśmy się nie zaprzyjaźnili.',
      },
      {
        title: bi('О чём не говорят за столом', 'Not at the dinner table'),
        about: bi(
          'Спорные вопросы: возразить и не поссориться',
          'Touchy subjects: object without falling out'
        ),
        example: 'Możemy się nie zgadzać, byle bez podnoszenia głosu.',
        exam: true,
      },
      {
        title: bi('Учёба и техника', 'Studying and gadgets'),
        about: bi(
          'Искусственный интеллект: пересказать статью, выступить',
          'Artificial intelligence: retell an article, give a talk'
        ),
        example: 'Autor zwraca uwagę na to, że dane bywają niepełne.',
      },
    ],
  },
];
