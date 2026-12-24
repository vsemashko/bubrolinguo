import { bi } from '../../concert/schema.ts';
import {
  card,
  gap,
  group,
  lesson,
  meaning,
  scene,
  sort,
  tiles,
  translate,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';

const id = 't01u1';

const words = lesson(
  id + 'l1',
  'mixed',
  'karolina',
  ['Есть окошко?', 'Got a free slot?'],
  ['Предложи время и скажи, когда не получится.', 'Suggest a time and say when you can’t.'],
  [
    meaning(
      'Co znaczy „mam okienko”?',
      { context: 'W środę mam okienko między drugą a trzecią.' },
      'mam okienko',
      ['Siedzę wtedy przy oknie.', 'Mam wtedy wolną chwilę.', 'Mam wtedy ważne spotkanie.'],
      1,
      ['Okienko между двумя делами.', 'Okienko sits between two other things to do.'],
      [
        'Okienko – свободное время между занятиями. Так говорят о работе, учёбе и записи к врачу.',
        'Okienko is a free slot between things you have to do: at work, at school or at the doctor’s.',
      ]
    ),
    tiles(
      ['Мне подходит четверг.', 'Thursday works for me.'],
      'Pasuje mi czwartek.',
      'mnie czwartku ja',
      ['Кому подходит? Нужна короткая форма.', 'Works for whom? Use the short form.'],
      [
        'Pasuje komu? – mi. Mnie стоит в начале фразы или когда на нём ударение.',
        'Pasuje takes “to whom”: mi. Mnie is for the start of a sentence or for emphasis.',
      ]
    ),
    meaning(
      'Co znaczy „nie dam rady”?',
      { context: 'Przepraszam, dziś nie dam rady przyjść.' },
      'nie dam rady',
      ['Nie mogę tego zrobić.', 'Nie mam dla ciebie rady.', 'Nie wiem, dokąd iść.'],
      0,
      ['Человек извиняется. За что?', 'Someone is apologising. What for?'],
      [
        'Dać radę – справиться, суметь. Nie dam rady przyjść значит «не смогу прийти».',
        'Dać radę means to manage. Nie dam rady przyjść is “I can’t make it”.',
      ]
    ),
    tiles(
      ['Сегодня я не смогу прийти.', 'I can’t make it today.'],
      'Dziś nie dam rady przyjść.',
      'radę przyjdę dzisiaj',
      ['После nie меняется форма слова rada.', 'Rada changes its form after nie.'],
      [
        'Dam radę, но nie dam rady: после отрицания нужен родительный падеж.',
        'Dam radę, but nie dam rady: a negated verb takes the genitive.',
      ]
    ),
    tiles(
      ['У меня окно между двумя и тремя.', 'I’ve got a gap between two and three.'],
      'Mam okienko między drugą a trzecią.',
      'druga trzecia okienka',
      ['Między чем? Часы здесь меняют окончание.', 'Both hours change their endings after między.'],
      [
        'Między drugą a trzecią: творительный падеж, а между часами стоит a.',
        'Między drugą a trzecią: both hours are in the instrumental, joined by a.',
      ]
    ),
    scene(
      ['Ты работаешь до шести. Что ответишь?', 'You work until six. What do you say?'],
      { lines: [['karolina', 'Pasuje ci poniedziałek o piątej?']] },
      ['Tak, mam wtedy okienko.', 'Tak, kończę o piątej.', 'Nie, kończę najwcześniej o szóstej.'],
      2,
      ['В пять ты ещё на работе.', 'You’re still at work at five.'],
      [
        'В пять рабочий день не закончился. Najwcześniej o szóstej значит «самое раннее в шесть».',
        'You’re still working at five. Najwcześniej o szóstej means “at six at the earliest”.',
      ]
    ),
    meaning(
      'Co znaczy „najwcześniej o piątej”?',
      { context: 'Będę w domu najwcześniej o piątej.' },
      'najwcześniej o piątej',
      ['Przed piątą.', 'O piątej rano.', 'O piątej albo później.'],
      2,
      ['Раньше этого времени не получится.', 'It can’t happen before that time.'],
      [
        'Najwcześniej ставит нижнюю границу: в пять или позже. Наоборот – najpóźniej.',
        'Najwcześniej sets the lower limit: at five or later. The opposite is najpóźniej.',
      ]
    ),
    tiles(
      ['Я буду самое раннее в шесть.', 'I’ll be there at six at the earliest.'],
      ['Będę najwcześniej o szóstej.', 'Będę o szóstej najwcześniej.'],
      'wcześnie szósta w',
      ['Со временем нужен предлог o.', 'Use o with clock time.'],
      [
        'O szóstej, а не w szóstej. Najwcześniej обычно стоит прямо перед временем.',
        'It’s o szóstej, never w szóstej. Najwcześniej usually goes right before the time.',
      ]
    ),
    gap(
      'W środę ___ nie pasuje. Może w piątek?',
      ['mnie', 'mi', 'ja'],
      1,
      ['Слово без ударения, внутри фразы.', 'It’s unstressed and inside the sentence.'],
      [
        'Внутри фразы без ударения нужна короткая форма mi: w środę mi nie pasuje.',
        'Inside a sentence and without stress, use the short form: w środę mi nie pasuje.',
      ]
    ),
    meaning(
      'Co mówi Dzejson?',
      { lines: [['dzejson', 'Mogę cię wcisnąć między dwa spotkania.']] },
      'wcisnąć',
      ['Znajdzie dla ciebie chwilę.', 'Przełoży cię na inny dzień.', 'Nie ma dla ciebie czasu.'],
      0,
      ['Он очень занят, но…', 'He’s busy, but…'],
      [
        'Wcisnąć буквально «втиснуть». О времени: найти место в плотном расписании.',
        'Wcisnąć is literally “to squeeze in”, and it works the same way for a busy schedule.',
      ]
    ),
    tiles(
      ['Рудек занят до двенадцати.', 'Rudek is busy until twelve.'],
      ['Rudek jest zajęty do dwunastej.', 'Rudek do dwunastej jest zajęty.'],
      'dwunasta zajęta od',
      ['До какого времени? После do нужен родительный падеж.', 'Do takes the genitive.'],
      [
        'Zajęty do dwunastej – занят до двенадцати. Od dwunastej значило бы «с двенадцати».',
        'Zajęty do dwunastej is “busy until twelve”. Od dwunastej would be “from twelve”.',
      ]
    ),
    tiles(
      ['Могу втиснуть тебя между двумя встречами.', 'I can squeeze you in between two meetings.'],
      ['Mogę cię wcisnąć między dwa spotkania.', 'Mogę wcisnąć cię między dwa spotkania.'],
      'tobie dwóch spotkaniach',
      ['Втиснуть куда? Это движение.', 'Squeeze in where to? It’s a movement.'],
      [
        'Wcisnąć między co? – dwa spotkania. Здесь движение внутрь, поэтому винительный падеж.',
        'You squeeze something into a place, so między takes the accusative: dwa spotkania.',
      ]
    ),
    scene(
      'Kiedy Bociana ma czas?',
      {
        listen:
          'W tym tygodniu jestem zajęta do czwartku, ale w piątek mogę cię wcisnąć o dwunastej.',
        actor: 'bociana',
      },
      ['W piątek w południe.', 'W czwartek rano.', 'W środę o dwunastej.'],
      0,
      ['Послушай, что будет после ale.', 'Listen to what comes after ale.'],
      [
        'До четверга она занята, а в пятницу в двенадцать найдёт время. Dwunasta – это południe.',
        'She’s busy until Thursday but can fit you in on Friday at twelve, which is południe.',
      ]
    ),
    tiles(
      ['Тебе подходит пятница вечером?', 'Does Friday evening work for you?'],
      'Pasuje ci piątek wieczorem?',
      'cię piątku wieczoru',
      ['Подходит кому? Ci или cię?', 'Works for whom? Ci or cię?'],
      [
        'Pasuje komu? – ci. Cię отвечает на вопрос «кого?»: widzę cię.',
        'Pasuje takes ci, “to you”. Cię is a direct object: widzę cię.',
      ]
    ),
    gap(
      'Skończę ___ o ósmej, bo mam jeszcze zebranie.',
      ['wcześnie', 'wcześniejszy', 'najwcześniej'],
      2,
      ['Раньше восьми не получится.', 'It won’t be before eight.'],
      [
        'Из-за собрания раньше восьми не закончить: najwcześniej o ósmej.',
        'The meeting makes it impossible to finish before eight: najwcześniej o ósmej.',
      ]
    ),
  ],
  {
    glossary: {
      środę: bi('среду', 'Wednesday'),
      'między drugą a trzecią': bi('между двумя и тремя', 'between two and three'),
      dziś: bi('сегодня', 'today'),
      przyjść: bi('прийти', 'to come'),
      'w domu': bi('дома', 'at home'),
      'pasuje ci': bi('тебе подходит', 'works for you'),
      'między dwa spotkania': bi('между двумя встречами', 'between two meetings'),
      'w tym tygodniu': bi('на этой неделе', 'this week'),
      zajęta: bi('занята', 'busy'),
      zebranie: bi('собрание', 'a meeting'),
    },
  }
);

const story = lesson(
  id + 'l2',
  'story',
  'karolina',
  ['Когда репетиция?', 'When do we rehearse?'],
  ['Найди время, которое подходит всем.', 'Find a time that works for everyone.'],
  [
    scene(
      'Dlaczego Teodorowi nie pasuje szesnasta?',
      {
        lines: [
          ['karolina', 'Słuchajcie, szukam terminu na próbę. Może w środę o szesnastej?'],
          ['teodor', 'O szesnastej jeszcze pracuję. Kończę dopiero o osiemnastej.'],
          ['karolina', 'To o osiemnastej?'],
          ['dzejson', 'O osiemnastej już jestem na siłowni. Mięśnie nie mogą czekać.'],
          ['karolina', 'A o której kończysz?'],
          ['dzejson', 'Najwcześniej o dwudziestej pierwszej. W środę robię nogi.'],
        ],
      },
      ['Ćwiczy wtedy na siłowni.', 'Jest wtedy w pracy.', 'Ma wtedy inną próbę.'],
      1,
      ['Что Теодор делает в четыре?', 'What is Teodor doing at four?'],
      [
        'Jeszcze pracuję – ещё работаю. В спортзале в это время не он, а Джейсон.',
        'Jeszcze pracuję means he’s still working. The one at the gym is Dzejson.',
      ]
    ),
    scene(
      'Co robi Bociana o dziesiątej rano?',
      {
        lines: [
          ['bociana', 'Po dwudziestej pierwszej już nie śpiewam. Głos musi odpocząć.'],
          ['karolina', 'To może rano? O dziesiątej?'],
          ['bociana', 'O dziesiątej? Kochana, o dziesiątej ja dopiero wstaję.'],
          ['szarlotka', 'A ja o dziesiątej mam okienko! Całe piętnaście minut!'],
          ['karolina', 'Szarlotko, w piętnaście minut to my nawet mikrofonu nie podłączymy.'],
        ],
      },
      ['Śpiewa w operze.', 'Podłącza mikrofon.', 'Wstaje z łóżka.'],
      2,
      ['Dopiero wstaję: раньше она ещё спит.', 'Dopiero wstaję: until then she’s asleep.'],
      [
        'Dopiero подчёркивает, что это поздно: в десять она только встаёт.',
        'Dopiero shows that it’s late for that: at ten she’s only just getting up.',
      ]
    ),
    scene(
      'Czym jest zajęty pan Rudek przed dwunastą?',
      {
        lines: [
          ['rudek', 'Ja jestem zajęty do dwunastej.'],
          ['karolina', 'A co pan robi do dwunastej?'],
          ['rudek', 'Nic. I nie lubię, kiedy ktoś mi przeszkadza.'],
          [
            'teodor',
            'Mogę wcisnąć próbę między obiad a zebranie. Mam dokładnie dwadzieścia minut.',
          ],
          ['karolina', 'Teodorze, to jest próba, a nie wizyta u dentysty.'],
        ],
      },
      ['Niczym, chce mieć spokój.', 'Je obiad z Teodorem.', 'Ma wizytę u dentysty.'],
      0,
      ['Что отвечает Рудек Каролине?', 'What does Rudek tell Karolina?'],
      [
        'Рудек честно говорит nic, «ничего». Просто не любит, когда ему мешают.',
        'Rudek admits he does nothing. He just doesn’t like being disturbed.',
      ]
    ),
    scene(
      'Kiedy Dzejson może w sobotę?',
      {
        lines: [
          ['karolina', 'Dobrze. A sobota?'],
          ['dzejson', 'W sobotę dam radę, ale dopiero po siódmej wieczorem.'],
          ['szarlotka', 'O siódmej wieczorem siedzę już w pociągu do babci!'],
          ['bociana', 'A w niedzielę mam koncert.'],
          ['karolina', 'Czyli nigdy i nikomu nie pasuje. Cudownie.'],
        ],
      },
      ['Rano, przed siódmą.', 'Późnym wieczorem, po siódmej.', 'Cały dzień oprócz wieczora.'],
      1,
      ['Dopiero po siódmej: раньше нельзя.', 'Dopiero po siódmej: not before that.'],
      [
        'Dopiero po siódmej – не раньше семи. Но Шарлотка в это время уже едет к бабушке.',
        'Dopiero po siódmej means not until after seven. By then Szarlotka is on her train.',
      ]
    ),
    scene(
      'Dlaczego Teodor proponuje szóstą rano?',
      {
        lines: [
          ['teodor', 'Chwileczkę… A szósta rano?'],
          ['karolina', 'Szósta rano? Przecież wtedy wszyscy jeszcze śpią!'],
          ['teodor', 'No właśnie. Nikt jeszcze nie pracuje, nie ćwiczy i nie śpiewa.'],
          ['bociana', 'Dam radę. Po prostu nie pójdę spać.'],
          ['karolina', 'Dobrze. Środa, szósta rano. Panie Rudku, przyniesie pan kawę?'],
          ['rudek', 'Nie dam rady. Mówiłem przecież: jestem zajęty do dwunastej.'],
        ],
      },
      [
        'Bo wszyscy lubią wcześnie wstawać.',
        'Bo tylko wtedy sala jest wolna.',
        'Bo nikt nie ma wtedy planów.',
      ],
      2,
      ['Чем заняты друзья в шесть утра?', 'What is everyone doing at six in the morning?'],
      [
        'В шесть утра ещё никто не работает и не тренируется. Кроме Рудека: он занят ничегонеделанием.',
        'At six nobody is working or training yet. Except Rudek, who is busy doing nothing.',
      ]
    ),
  ],
  {
    once: true,
    glossary: {
      'szukam terminu': bi('ищу время', 'I’m looking for a date'),
      próbę: bi('репетицию', 'rehearsal'),
      kończę: bi('заканчиваю', 'I finish'),
      'na siłowni': bi('в спортзале', 'at the gym'),
      mięśnie: bi('мышцы', 'muscles'),
      'robię nogi': bi('качаю ноги', 'it’s leg day'),
      głos: bi('голос', 'voice'),
      odpocząć: bi('отдохнуть', 'to rest'),
      'nie podłączymy': bi('не подключим', 'we won’t connect'),
      przeszkadza: bi('мешает', 'disturbs'),
      dokładnie: bi('ровно', 'exactly'),
      'wizyta u dentysty': bi('приём у зубного', 'a dentist’s appointment'),
      'w pociągu': bi('в поезде', 'on the train'),
      cudownie: bi('чудесно', 'wonderful'),
      chwileczkę: bi('минуточку', 'just a moment'),
      przecież: bi('ведь', 'after all'),
      'no właśnie': bi('вот именно', 'exactly'),
      'po prostu': bi('просто', 'simply'),
    },
  }
);

const already = lesson(
  id + 'l3',
  'grammar',
  'teodor',
  ['Уже, ещё и только', 'Already, still and not until'],
  [
    'Объясни, почему время не подходит: dopiero, jeszcze, już.',
    'Explain why a time doesn’t work: dopiero, jeszcze, już.',
  ],
  [
    meaning(
      'Co mówi Teodor?',
      { lines: [['teodor', 'Wracam dopiero o siódmej.']] },
      'dopiero',
      [
        'Wcześniej mnie nie będzie.',
        'O siódmej już mnie nie będzie.',
        'Wracam wcześniej niż zwykle.',
      ],
      0,
      ['Dopiero: позже, чем хотелось бы.', 'Dopiero: later than you’d like.'],
      [
        'Dopiero o siódmej – не раньше семи. До этого времени его дома нет.',
        'Dopiero o siódmej means not until seven. He won’t be back before that.',
      ]
    ),
    gap(
      'Jest ósma, więc sklep jest ___ zamknięty. Otwierają o dziewiątej.',
      ['już', 'dopiero', 'jeszcze'],
      2,
      ['Магазин откроется позже.', 'The shop opens later.'],
      [
        'Состояние продолжается: jeszcze zamknięty – ещё закрыт. Już zamknięty говорят вечером.',
        'It hasn’t changed yet: jeszcze zamknięty. You’d say już zamknięty in the evening.',
      ]
    ),
    tiles(
      ['В восемь я ещё сплю.', 'I’m still asleep at eight.'],
      'O ósmej jeszcze śpię.',
      'już ósma śpi',
      ['Сон продолжается.', 'You haven’t woken up yet.'],
      [
        'Jeszcze śpię – ещё сплю. Już śpię значило бы «уже сплю», то есть лёг рано.',
        'Jeszcze śpię is “still asleep”. Już śpię would mean you’ve already gone to bed.',
      ]
    ),
    meaning(
      'Co robi Dzejson o dziewiątej?',
      { lines: [['dzejson', 'Nie dzwoń o dziewiątej. Wtedy jeszcze ćwiczę.']] },
      'jeszcze',
      ['Dopiero zaczyna trening.', 'Kończy trening przed dziewiątą.', 'Trenuje, zaczął wcześniej.'],
      2,
      ['Jeszcze: началось раньше и не закончилось.', 'Jeszcze: it started before and goes on.'],
      [
        'Jeszcze ćwiczę: тренировка началась раньше и в девять продолжается.',
        'Jeszcze ćwiczę: the workout started earlier and is still going on at nine.',
      ]
    ),
    gap(
      'Pociąg odjechał o piątej, a jest szósta. Na ten pociąg ___ nie zdążysz.',
      ['już', 'jeszcze', 'dopiero'],
      0,
      ['Поздно.', 'It’s too late.'],
      [
        'Już nie – больше нет, момент прошёл. Jeszcze nie значит «пока нет».',
        'Już nie means “not any more”. Jeszcze nie would mean “not yet”.',
      ]
    ),
    tiles(
      ['Я заканчиваю только после семи.', 'I don’t finish until after seven.'],
      'Kończę dopiero po siódmej.',
      'tylko siódma siódmą',
      ['«Только» о времени – это не tylko.', '“Not until” is a single word here.'],
      [
        'О времени «только после семи» – dopiero po siódmej. Tylko значит «и больше ничего».',
        'For time, “not until” is dopiero. Tylko means “only” in the sense of nothing else.',
      ]
    ),
    tiles(
      ['В десять я уже на работе.', 'I’m already at work by ten.'],
      ['O dziesiątej już jestem w pracy.', 'O dziesiątej jestem już w pracy.'],
      'jeszcze praca dziesiąta',
      ['На работе: w + какая форма?', 'At work: w plus which form?'],
      [
        'Już jestem w pracy – уже на работе. После w нужен местный падеж: w pracy.',
        'Już jestem w pracy: already at work. W takes the locative here: w pracy.',
      ]
    ),
    gap(
      'O czwartej nie mogę. Kończę ___ o piątej.',
      ['jeszcze', 'dopiero', 'już'],
      1,
      ['Пять – это позже, чем нужно.', 'Five is later than needed.'],
      [
        'Предлагают четыре, а конец в пять, то есть позже: dopiero o piątej.',
        'Four was suggested, and you finish later than that: dopiero o piątej.',
      ]
    ),
    meaning(
      'Co mówi Bociana?',
      { lines: [['bociana', 'Po dziewiątej już nie śpiewam.']] },
      'już nie',
      [
        'Zaczynam śpiewać o dziewiątej.',
        'Kończę śpiewać najpóźniej o dziewiątej.',
        'Śpiewam tylko w nocy.',
      ],
      1,
      ['Już nie: было и прекратилось.', 'Już nie: it was going on, and it stopped.'],
      [
        'Już nie śpiewam – больше не пою. До девяти поёт, потом перестаёт.',
        'Już nie śpiewam: she sings until nine, and then no more.',
      ]
    ),
    tiles(
      ['В пятницу после обеда я уже не работаю.', 'On Friday afternoon I’m not working any more.'],
      'W piątek po południu już nie pracuję.',
      'jeszcze piątku południe',
      ['Как сказать «больше не», если действие закончилось?', 'How do you say “not any more”?'],
      [
        'Już nie pracuję – уже не работаю. Jeszcze nie pracuję значит «пока не работаю».',
        'Już nie pracuję: not any more. Jeszcze nie pracuję would mean “not yet”.',
      ]
    ),
    gap(
      'Spokojnie, mamy dużo czasu. Jest ___ druga!',
      ['już', 'jeszcze', 'dopiero'],
      2,
      ['Времени много, значит, ещё рано.', 'There’s plenty of time, so it’s early.'],
      [
        'Jest dopiero druga – только два часа, рано. Jest już druga – уже два, пора спешить.',
        'Jest dopiero druga: it’s only two. Jest już druga: it’s two already, so hurry.',
      ]
    ),
    scene(
      ['Теодор заканчивает в шесть. Что он ответит?', 'Teodor finishes at six. What does he say?'],
      { lines: [['karolina', 'Teodor, spotkamy się o piątej?']] },
      ['O piątej już nie pracuję.', 'O piątej jeszcze pracuję.', 'Pracuję dopiero od szóstej.'],
      1,
      ['В пять он на работе.', 'He’s at work at five.'],
      [
        'В пять работа продолжается: jeszcze pracuję.',
        'His work is still going on at five: jeszcze pracuję.',
      ]
    ),
    sort(
      'Wrócę dopiero w przyszłym tygodniu.',
      ['Dopiero стоит перед временем.', 'Dopiero goes right before the time.'],
      [
        'Dopiero ставим прямо перед тем, что оно подчёркивает: dopiero w przyszłym tygodniu.',
        'Dopiero goes right before what it stresses: dopiero w przyszłym tygodniu.',
      ]
    ),
    tiles(
      ['Сейчас только три часа!', 'It’s only three o’clock!'],
      'Jest dopiero trzecia!',
      'trzeciej tylko jeszcze',
      ['Рано: до встречи ещё далеко.', 'It’s early, there’s plenty of time left.'],
      [
        'Jest dopiero trzecia: кажется, что рано. Час стоит в именительном падеже.',
        'Jest dopiero trzecia: it feels early. The hour stays in the nominative.',
      ]
    ),
    scene(
      'Kiedy profesor ma czas?',
      {
        listen:
          'W poniedziałek mam wykład do dwunastej, a w czwartek jestem wolny dopiero od trzeciej.',
        actor: 'professor',
      },
      ['W poniedziałek o jedenastej.', 'W czwartek o drugiej.', 'W poniedziałek po południu.'],
      2,
      ['Проверь каждый вариант по его словам.', 'Check every option against what he says.'],
      [
        'В понедельник лекция до двенадцати, потом он свободен. В четверг – не раньше трёх.',
        'On Monday his lecture ends at twelve. On Thursday he isn’t free until three.',
      ]
    ),
  ],
  {
    glossary: {
      wracam: bi('возвращаюсь', 'I come back'),
      więc: bi('поэтому', 'so'),
      zamknięty: bi('закрыт', 'closed'),
      otwierają: bi('открывают', 'they open'),
      'nie dzwoń': bi('не звони', 'don’t call'),
      ćwiczę: bi('тренируюсь', 'I’m working out'),
      odjechał: bi('отправился', 'left'),
      'nie zdążysz': bi('не успеешь', 'you won’t make it'),
      śpiewam: bi('пою', 'I sing'),
      spokojnie: bi('спокойно', 'relax'),
      wykład: bi('лекция', 'a lecture'),
    },
  }
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Кто к парикмахеру?', 'Who needs a haircut?'],
  ['Слушатели записываются к одному парикмахеру.', 'Listeners try to book the same hairdresser.'],
  [
    scene(
      'O czym jest ta audycja?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina. Dziś gościem jest Dzejson, fryzjer z naszej ulicy.',
          ],
          ['dzejson', 'Najlepszy fryzjer z naszej ulicy.'],
          ['karolina', 'Jest też jedyny. Kto chce się dziś wcisnąć do Dzejsona? Dzwońcie!'],
        ],
      },
      [
        'Dzejson szuka nowej pracy.',
        'Słuchacze umawiają się do fryzjera.',
        'Karolina otwiera salon fryzjerski.',
      ],
      1,
      ['Зачем просят звонить?', 'Why should listeners call?'],
      [
        'Каролина приглашает звонить тех, кто хочет попасть к Джейсону.',
        'Karolina invites calls from people who want to get in to see Dzejson.',
      ]
    ),
    scene(
      'Kiedy Teodor idzie do fryzjera?',
      {
        lines: [
          ['teodor', 'Dzień dobry, tu Teodor. Czy jutro o czternastej jest miejsce?'],
          ['dzejson', 'O czternastej strzygę. Mam okienko dopiero o szesnastej trzydzieści.'],
          ['teodor', 'Wtedy jestem jeszcze na budowie. A w czwartek?'],
          ['dzejson', 'W czwartek o ósmej rano.'],
          ['teodor', 'Pasuje mi. Pracę zaczynam dopiero o dziesiątej.'],
        ],
      },
      ['W czwartek rano.', 'Jutro o czternastej.', 'Jutro po szesnastej.'],
      0,
      ['Дождись слов pasuje mi.', 'Wait for the words pasuje mi.'],
      [
        'Завтра не подошло ни одно время, а в четверг в восемь – pasuje mi.',
        'Neither time worked tomorrow, but Thursday at eight did: pasuje mi.',
      ]
    ),
    scene(
      'O której Bociana powinna przyjść?',
      {
        lines: [
          [
            'bociana',
            'Tu Bociana. Potrzebuję fryzury na premierę! O siedemnastej muszę już być w teatrze.',
          ],
          ['dzejson', 'To może o piętnastej?'],
          ['bociana', 'Kochany, moje włosy potrzebują trzech godzin.'],
          ['dzejson', 'Trzech godzin? To już nie fryzura, to remont.'],
        ],
      },
      ['O piętnastej.', 'O siedemnastej.', 'O trzynastej.'],
      2,
      ['Посчитай: когда ей в театр и сколько нужно времени?', 'Count back from the theatre.'],
      [
        'В пять она должна быть в театре, а причёска займёт три часа. Из трёх вариантов подходит час дня.',
        'She has to be at the theatre at five and needs three hours, so only one o’clock works.',
      ]
    ),
    scene(
      'Co nie podoba się panu Rudkowi?',
      {
        lines: [
          ['rudek', 'Rudek. Ile to trwa?'],
          ['dzejson', 'Dziesięć minut.'],
          ['rudek', 'Za długo. W dziesięć minut to ja już dawno śpię.'],
        ],
      },
      ['Cena.', 'Czas wizyty.', 'Nowa fryzura.'],
      1,
      ['На что он отвечает za długo?', 'What is he calling za długo?'],
      [
        'Десять минут для Рудека za długo, слишком долго. За это время он успеет заснуть.',
        'Ten minutes is za długo for Rudek. He could be fast asleep by then.',
      ]
    ),
    scene(
      'Dlaczego trudno umówić Szarlotkę?',
      {
        lines: [
          ['szarlotka', 'Tu Szarlotka! Dasz radę mnie wcisnąć jutro przed pracą?'],
          ['dzejson', 'O której zaczynasz?'],
          ['szarlotka', 'O dziewiątej! Ale o siódmej mam jeszcze basen, a o ósmej norweski!'],
          ['dzejson', 'To kiedy mam cię strzyc?'],
          ['szarlotka', 'W tramwaju! Mam tam okienko!'],
        ],
      },
      ['Nie ma rano wolnej chwili.', 'Boi się fryzjera.', 'Zapomniała o basenie.'],
      0,
      ['Что у неё в семь и в восемь?', 'What does she do at seven and at eight?'],
      [
        'Бассейн, норвежский, работа. Окошко есть только в трамвае.',
        'A swim, Norwegian and work. Her only free slot is on the tram.',
      ]
    ),
    scene(
      'Co robi Dzejson po dwudziestej?',
      {
        lines: [
          ['karolina', 'Dzejson, a kiedy masz czas dla siebie?'],
          ['dzejson', 'Dopiero po dwudziestej. Wtedy sam się strzygę.'],
          ['karolina', 'I kto ci mówi, że ładnie?'],
          ['dzejson', 'Lustro. Ono zawsze ma okienko.'],
        ],
      },
      ['Myje lustra w salonie.', 'Przyjmuje ostatnich klientów.', 'Obcina sobie włosy.'],
      2,
      ['Sam się strzygę: кто кого?', 'Sam się strzygę: who does it to whom?'],
      [
        'Sam się strzygę – стригу себя сам. Obcinać włosy значит то же, что strzyc.',
        'Sam się strzygę means he cuts his own hair. Obcinać włosy is another way to say strzyc.',
      ]
    ),
  ],
  {
    once: true,
    glossary: {
      gościem: bi('гостем', 'a guest'),
      fryzjer: bi('парикмахер', 'a hairdresser'),
      jedyny: bi('единственный', 'the only one'),
      strzygę: bi('стригу', 'I’m cutting hair'),
      'na budowie': bi('на стройке', 'at the building site'),
      premierę: bi('премьеру', 'the opening night'),
      remont: bi('ремонт', 'a renovation'),
      'ile to trwa': bi('сколько это длится', 'how long does it take'),
      'za długo': bi('слишком долго', 'too long'),
      dawno: bi('давно', 'long since'),
      basen: bi('бассейн', 'a swim'),
      'dla siebie': bi('для себя', 'for yourself'),
      lustro: bi('зеркало', 'the mirror'),
    },
  }
);

/** The first review has nothing to look back on. It shows whether the course starts at the right place. */
const warmup = lesson(
  id + 'l5',
  'review',
  'professor',
  ['Что ты уже знаешь', 'What you already know'],
  [
    'Разные темы. По ответам видно, подходит ли тебе уровень.',
    'Mixed topics that show whether the level suits you.',
  ],
  [
    tiles(
      ['Вчера мы долго искали ключи.', 'We spent ages looking for the keys yesterday.'],
      'Wczoraj długo szukaliśmy kluczy.',
      'klucze szukamy długie',
      ['Szukać чего?', 'Szukać takes the genitive.'],
      ['Szukać kogo? czego? – kluczy.', 'Szukać takes the genitive: kluczy.']
    ),
    gap(
      'Zwykle ___ obiad w domu, ale wczoraj poszliśmy do restauracji.',
      ['ugotujemy', 'gotujemy', 'ugotowaliśmy'],
      1,
      ['Zwykle – это привычка.', 'Zwykle points to a habit.'],
      [
        'Привычка – несовершенный вид и настоящее время: zwykle gotujemy.',
        'A habit takes the imperfective in the present tense: zwykle gotujemy.',
      ]
    ),
    translate(
      ['Я не знаю, когда он вернётся.', 'I don’t know when he’ll be back.'],
      ['Nie wiem, kiedy wróci', 'Nie wiem, kiedy on wróci', 'Nie wiem, kiedy przyjdzie z powrotem'],
      ['Когда – kiedy. Действие один раз в будущем.', 'Kiedy, and a single future action.'],
      [
        'Wróci – одно действие в будущем, совершенный вид. On можно не говорить.',
        'Wróci is a single future action, so it’s perfective. On can be left out.',
      ]
    ),
    tiles(
      ['Это фильм, о котором все говорят.', 'It’s the film everyone is talking about.'],
      'To film, o którym wszyscy mówią.',
      'który wszystkich mówi',
      ['Говорят о чём? После o нужен местный падеж.', 'O takes the locative here.'],
      ['Mówić o czym? – o filmie, o którym.', 'Mówić o takes the locative: o którym.']
    ),
    scene(
      'Co się stanie w poniedziałek?',
      {
        context:
          'Uprzejmie informujemy, że w poniedziałek winda będzie nieczynna z powodu naprawy. Za utrudnienia przepraszamy.',
      },
      ['Trzeba będzie chodzić po schodach.', 'Zamkną cały budynek.', 'Zamontują nową windę.'],
      0,
      ['Nieczynna: работает или нет?', 'Nieczynna: is it working or not?'],
      [
        'Winda nieczynna – лифт не работает, его чинят. Остаётся лестница.',
        'Winda nieczynna: the lift is out of order for repairs, so it’s the stairs.',
      ]
    ),
    translate(
      ['Я живу здесь уже три года.', 'I’ve been living here for three years.'],
      [
        'Mieszkam tu już trzy lata',
        'Mieszkam tutaj już trzy lata',
        'Już trzy lata tu mieszkam',
        'Już trzy lata tutaj mieszkam',
        'Mieszkam tu od trzech lat',
        'Mieszkam tutaj od trzech lat',
        'Mieszkam tu już od trzech lat',
        'Mieszkam tutaj już od trzech lat',
        'Od trzech lat tu mieszkam',
        'Od trzech lat mieszkam tutaj',
      ],
      ['Действие продолжается, время настоящее.', 'It’s still true, so use the present tense.'],
      [
        'Mieszkam już trzy lata или mieszkam od trzech lat. Верно и то и другое.',
        'Mieszkam już trzy lata and mieszkam od trzech lat are both right.',
      ]
    ),
    tiles(
      ['Этот суп вкуснее вчерашнего.', 'This soup is tastier than yesterday’s.'],
      'Ta zupa jest smaczniejsza niż wczorajsza.',
      'smaczna wczoraj bardziej',
      ['Вкуснее, чем вчерашний.', 'Tastier than yesterday’s one.'],
      [
        'Smaczniejsza niż wczorajsza. Bardziej здесь лишнее: степень уже есть в слове.',
        'Smaczniejsza niż wczorajsza. The ending already says “more”, so no bardziej.',
      ]
    ),
    gap(
      'Marta ma gorączkę, ___ dziś nie przyjdzie.',
      ['chociaż', 'ponieważ', 'więc'],
      2,
      ['Сначала причина, потом следствие.', 'The cause comes first, then the result.'],
      [
        'Więc вводит следствие: у неё температура, поэтому она не придёт.',
        'Więc introduces the result: she has a fever, so she isn’t coming.',
      ]
    ),
    tiles(
      ['Попроси его, чтобы он перезвонил.', 'Ask him to call back.'],
      'Poproś go, żeby oddzwonił.',
      'oddzwoni jego że',
      ['После просьбы – żeby.', 'A request is followed by żeby.'],
      [
        'Poprosić, żeby + форма прошедшего времени: żeby oddzwonił.',
        'Poprosić, żeby takes a past-tense form: żeby oddzwonił.',
      ]
    ),
    write(
      [
        'Друг спрашивает, как прошли выходные. Ответь двумя фразами.',
        'A friend asks about your weekend. Answer in two sentences.',
      ],
      'Było super. W sobotę byliśmy w górach, a niedzielę spędziliśmy w domu.',
      'Say in about two sentences what the learner did at the weekend. Any activities are fine.',
      ['Прошедшее время: byłem или byłam.', 'Use the past tense: byłem or byłam.'],
      [
        'Подойдут любые занятия. В прошедшем времени форма зависит от того, кто говорит.',
        'Any activities are fine. Past-tense forms depend on who is speaking.',
      ]
    ),
    scene(
      'Czego chce sprzedawca?',
      {
        lines: [
          ['karolina', 'Dzień dobry. Kupiłam wczoraj ten telefon i już się nie włącza.'],
          ['dzejson', 'A ma pani paragon?'],
        ],
      },
      ['Pieniędzy za naprawę.', 'Dowodu zakupu.', 'Starego telefonu.'],
      1,
      ['Что дают в магазине после оплаты?', 'What do you get when you pay in a shop?'],
      [
        'Paragon – чек, то есть подтверждение покупки, dowód zakupu.',
        'Paragon is a receipt, in other words a proof of purchase, dowód zakupu.',
      ]
    ),
    tiles(
      ['Мне нужны две новые подушки.', 'I need two new pillows.'],
      'Potrzebuję dwóch nowych poduszek.',
      'dwie nowe poduszki',
      ['Potrzebować чего?', 'Potrzebować takes the genitive.'],
      [
        'Potrzebować kogo? czego? – dwóch nowych poduszek.',
        'Potrzebować takes the genitive, and all three words follow it.',
      ]
    ),
    write(
      [
        'Почему ты учишь польский? Ответь одной-двумя фразами.',
        'Why are you learning Polish? Answer in a sentence or two.',
      ],
      'Mieszkam w Polsce i chcę swobodnie rozmawiać z ludźmi.',
      'Give any reason for learning Polish in one or two sentences.',
      ['Начни с bo или żeby.', 'You can start with bo or żeby.'],
      [
        'Причину вводит bo, цель – żeby: uczę się, żeby zdać egzamin.',
        'Bo gives a reason, żeby gives a purpose: uczę się, żeby zdać egzamin.',
      ]
    ),
    scene(
      'Czym podróżował Teodor?',
      {
        listen: 'Miałem lecieć w piątek, ale przez mgłę odwołali lot, więc pojechałem pociągiem.',
        actor: 'teodor',
      },
      ['Samolotem.', 'Nigdzie nie pojechał.', 'Pociągiem.'],
      2,
      ['Miałem lecieć: план или факт?', 'Miałem lecieć: a plan or a fact?'],
      [
        'Miałem lecieć – собирался лететь, но рейс отменили из-за тумана. Поехал поездом.',
        'Miałem lecieć: he was going to fly, but fog cancelled the flight, so he took a train.',
      ]
    ),
    tiles(
      ['Если бы у нас было время, мы бы поехали с тобой.', 'If we had time, we’d go with you.'],
      'Gdybyśmy mieli czas, pojechalibyśmy z tobą.',
      'mamy jeśli ty',
      ['Нереальное условие: gdyby.', 'An unreal condition: gdyby.'],
      [
        'Gdybyśmy mieli…, pojechalibyśmy…: окончание -śmy присоединяется в обеих частях.',
        'Gdybyśmy mieli…, pojechalibyśmy…: -śmy appears in both parts.',
      ]
    ),
  ],
  {
    glossary: {
      'uprzejmie informujemy': bi('вежливо сообщаем', 'we would like to inform you'),
      winda: bi('лифт', 'the lift'),
      'z powodu naprawy': bi('из-за ремонта', 'due to repairs'),
      utrudnienia: bi('неудобства', 'the inconvenience'),
      gorączkę: bi('температуру', 'a fever'),
      'nie włącza': bi('не включает', 'won’t switch on'),
      mgłę: bi('туман', 'fog'),
      odwołali: bi('отменили', 'they cancelled'),
    },
  }
);

const final = lesson(
  id + 'l6',
  'review',
  'karolina',
  ['Договорились!', 'It’s a date!'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      ['Среда мне не подходит, может, четверг?', 'Wednesday doesn’t work for me, maybe Thursday?'],
      ['Środa mi nie pasuje, może czwartek?', 'Środa nie pasuje mi, może czwartek?'],
      'środę czwartku mnie',
      ['Что подходит? Именительный падеж.', 'What works? Use the nominative.'],
      [
        'Подходит środa, именительный падеж. А w środę – это «в среду».',
        'Środa is the subject here, so it’s nominative. W środę means “on Wednesday”.',
      ]
    ),
    gap(
      'Jestem zajęta ___ trzeciej, a potem mam czas.',
      ['do', 'od', 'po'],
      0,
      ['Занята, а потом свободна.', 'Busy first, free later.'],
      [
        'Занятость заканчивается в три: do trzeciej. Od trzeciej значило бы, что она начинается.',
        'She’s busy until three: do trzeciej. Od trzeciej would mean it starts at three.',
      ]
    ),
    tiles(
      ['В пять я ещё на работе.', 'I’m still at work at five.'],
      ['O piątej jestem jeszcze w pracy.', 'O piątej jeszcze jestem w pracy.'],
      'już piąta praca',
      ['Работа продолжается.', 'You haven’t finished yet.'],
      [
        'Jeszcze w pracy – ещё на работе. Już w pracy значит «уже на работе».',
        'Jeszcze w pracy: still at work. Już w pracy: already at work.',
      ]
    ),
    scene(
      'O której chce się spotkać Szarlotka?',
      {
        lines: [
          ['szarlotka', 'Spotkajmy się o ósmej!'],
          ['dzejson', 'Rano czy wieczorem?'],
          ['szarlotka', 'Rano! O ósmej wieczorem już śpię!'],
        ],
      },
      ['O ósmej wieczorem.', 'O ósmej rano.', 'Dopiero po ósmej.'],
      1,
      ['Когда она уже спит?', 'When is she already asleep?'],
      [
        'Вечером в восемь она уже спит, поэтому встречаемся утром.',
        'By eight in the evening she’s asleep, so she means the morning.',
      ]
    ),
    tiles(
      ['Сможешь прийти к семи?', 'Can you make it by seven?'],
      'Dasz radę przyjść na siódmą?',
      'rady siódmej przyjdziesz',
      ['Прийти к какому времени? Na + винительный.', 'By what time? Na plus the accusative.'],
      [
        'Przyjść na siódmą – прийти к семи. Без отрицания dać radę, а не rady.',
        'Przyjść na siódmą: to come for seven. Without nie, it’s radę, not rady.',
      ]
    ),
    translate(
      ['В пять я ещё работаю.', 'I’m still working at five.'],
      [
        'O piątej jeszcze pracuję',
        'O piątej pracuję jeszcze',
        'O siedemnastej jeszcze pracuję',
        'Jeszcze pracuję o piątej',
        'O piątej jeszcze jestem w pracy',
        'O piątej jestem jeszcze w pracy',
      ],
      ['Ещё – jeszcze.', 'Still is jeszcze.'],
      [
        'O piątej jeszcze pracuję. Сразу понятно, почему пять не подходит.',
        'O piątej jeszcze pracuję. It explains right away why five won’t work.',
      ]
    ),
    tiles(
      ['Окно у меня будет не раньше пятницы.', 'I won’t have a gap until Friday.'],
      'Okienko mam dopiero w piątek.',
      'już piątku okienka',
      ['Не раньше: одно слово.', 'Not until: one word.'],
      ['Dopiero w piątek – не раньше пятницы.', 'Dopiero w piątek: not until Friday.']
    ),
    tiles(
      ['Встретимся самое раннее в девять.', 'We’ll meet at nine at the earliest.'],
      ['Spotkamy się najwcześniej o dziewiątej.', 'Spotkamy się o dziewiątej najwcześniej.'],
      'spotykamy dziewiąta wcześnie',
      ['Одна встреча в будущем.', 'One meeting in the future.'],
      [
        'Spotkamy się – встретимся один раз. Spotykamy się говорят о регулярных встречах.',
        'Spotkamy się is one future meeting. Spotykamy się is for regular ones.',
      ]
    ),
    gap(
      'Wcisnę pana między ___ a obiad.',
      ['zebraniem', 'zebranie', 'zebraniu'],
      1,
      ['Obiad стоит в той же форме.', 'Obiad is in the same form.'],
      [
        'Wcisnąć między co a co? – zebranie a obiad, винительный падеж.',
        'You squeeze him in between two things: zebranie a obiad, both accusative.',
      ]
    ),
    scene(
      'Kiedy w środę Teodor ma okienko?',
      {
        context:
          'Cześć! W środę jestem zajęty do piątej, a o siódmej mam już bilet do kina. Może w czwartek? Teodor',
      },
      ['Między piątą a siódmą.', 'Przed piątą.', 'Po siódmej.'],
      0,
      [
        'Найди два времени: когда освободится и когда уйдёт.',
        'Find when he’s free and when he goes out.',
      ],
      [
        'До пяти он занят, в семь кино. Свободно время между ними.',
        'He’s busy until five and has a film at seven. The time in between is free.',
      ]
    ),
    tiles(
      ['Врач втиснет вас в понедельник.', 'The doctor will squeeze you in on Monday.'],
      ['Lekarz wciśnie panią w poniedziałek.', 'Lekarz w poniedziałek wciśnie panią.'],
      'pani wcisnąć poniedziałku',
      ['«Вас» к женщине: винительный падеж.', '“You” to a woman, in the accusative.'],
      [
        'Wcisnąć kogo? – panią. К мужчине: wciśnie pana.',
        'Wcisnąć takes the accusative: panią. To a man it would be pana.',
      ]
    ),
    sort(
      [
        'Dlaczego sobota ci nie pasuje?',
        'Dlaczego nie pasuje ci sobota?',
        'Dlaczego ci nie pasuje sobota?',
        'Dlaczego ci sobota nie pasuje?',
        'Dlaczego sobota nie pasuje ci?',
      ],
      ['Начни с вопросительного слова.', 'Start with the question word.'],
      [
        'Короткое ci не стоит в самом начале фразы, а в остальном порядок свободный.',
        'Short ci never starts a sentence. Otherwise the order is flexible.',
      ]
    ),
    scene(
      'Do której pan Rudek ma czas?',
      {
        listen: 'Może być w piątek. Ale dopiero po trzeciej i najwyżej na godzinę.',
        actor: 'rudek',
      },
      ['Do trzeciej.', 'Do późnego wieczora.', 'Mniej więcej do czwartej.'],
      2,
      ['Najwyżej na godzinę: сколько это?', 'Najwyżej na godzinę: how long is that?'],
      [
        'После трёх и не больше часа, значит, примерно до четырёх.',
        'After three and for an hour at most, so until about four.',
      ]
    ),
    write(
      [
        'Теодор предлагает встретиться в четыре. Ты работаешь до шести. Объясни это и предложи другое время.',
        'Teodor suggests four o’clock. You work until six. Explain that and suggest another time.',
      ],
      'O czwartej jeszcze pracuję. Pasuje mi dopiero po szóstej.',
      'Explain that four o’clock does not work because of work, and suggest a time at six or later.',
      ['Пригодятся jeszcze и dopiero.', 'Jeszcze and dopiero will help.'],
      [
        'Причина и новое предложение: jeszcze pracuję, pasuje mi dopiero po szóstej.',
        'A reason and a new offer: jeszcze pracuję, pasuje mi dopiero po szóstej.',
      ]
    ),
    tiles(
      ['После девяти Бочана уже не поёт.', 'After nine Bociana doesn’t sing any more.'],
      ['Po dziewiątej Bociana już nie śpiewa.', 'Po dziewiątej już nie śpiewa Bociana.'],
      'jeszcze dziewiąta śpiewam',
      ['Больше не поёт.', 'Not any more.'],
      [
        'Już nie śpiewa – больше не поёт. Jeszcze nie śpiewa значит «пока не поёт».',
        'Już nie śpiewa: not any more. Jeszcze nie śpiewa would be “not yet”.',
      ]
    ),
  ],
  {
    glossary: {
      zajęta: bi('занята', 'busy'),
      potem: bi('потом', 'afterwards'),
      'spotkajmy się': bi('давай встретимся', 'let’s meet'),
      wieczorem: bi('вечером', 'in the evening'),
      'do piątej': bi('до пяти', 'until five'),
      'bilet do kina': bi('билет в кино', 'a cinema ticket'),
      'może być': bi('можно', 'that’s fine'),
      'najwyżej na godzinę': bi('максимум на час', 'for an hour at most'),
    },
  }
);

export const unit1: Unit = {
  id,
  title: bi('Подходит ли время?', 'Does the time work?'),
  goal: bi(
    'Предложи время и объясни, почему другое не подходит.',
    'Suggest a time and explain why another one doesn’t work.'
  ),
  lessons: [words, story, already, radio, warmup, final],
  reserve: group(id + 'r', [
    tiles(
      ['Мне подходит любой день, кроме среды.', 'Any day but Wednesday works for me.'],
      'Pasuje mi każdy dzień oprócz środy.',
      'środę mnie każda',
      ['Oprócz + родительный падеж.', 'Oprócz takes the genitive.'],
      ['Oprócz kogo? czego? – środy.', 'Oprócz takes the genitive: środy.']
    ),
    gap(
      'O północy ___ nie ma autobusów. Weź taksówkę.',
      ['już', 'dopiero', 'jeszcze'],
      0,
      ['Последний автобус ушёл.', 'The last bus has gone.'],
      [
        'Już nie ma – больше нет. Jeszcze nie ma значило бы «пока нет».',
        'Już nie ma: there are none any more. Jeszcze nie ma would be “not yet”.',
      ]
    ),
    tiles(
      ['Парикмахер занят до пяти.', 'The hairdresser is busy until five.'],
      ['Fryzjer jest zajęty do piątej.', 'Fryzjer do piątej jest zajęty.'],
      'piąta zajęta od',
      ['До какого часа?', 'Until what time?'],
      ['Do piątej – до пяти, родительный падеж.', 'Do piątej: until five, in the genitive.']
    ),
    tiles(
      ['Магазин ещё закрыт.', 'The shop is still closed.'],
      ['Sklep jest jeszcze zamknięty.', 'Sklep jeszcze jest zamknięty.'],
      'już zamknięta sklepu',
      ['Он скоро откроется.', 'It’ll open soon.'],
      [
        'Jeszcze zamknięty: откроется позже. Sklep мужского рода, поэтому zamknięty.',
        'Jeszcze zamknięty: it opens later. Sklep is masculine, hence zamknięty.',
      ]
    ),
    tiles(
      ['Мы справимся без профессора.', 'We’ll manage without the professor.'],
      'Damy radę bez profesora.',
      'rady profesor dajemy',
      ['Справиться – dać radę.', 'To manage is dać radę.'],
      [
        'Damy radę: одно действие в будущем. Bez kogo? – profesora.',
        'Damy radę is a single future action. Bez takes the genitive: profesora.',
      ]
    ),
    gap(
      'Nie idź teraz do sklepu. Otwierają ___ za godzinę.',
      ['jeszcze', 'dopiero', 'już'],
      1,
      ['Откроют не так скоро, как хочется.', 'It’s later than you’d like.'],
      [
        'Dopiero za godzinę – только через час, раньше идти незачем.',
        'Dopiero za godzinę: not for another hour, so there’s no point going now.',
      ]
    ),
    translate(
      ['Тебе подходит вторник?', 'Does Tuesday work for you?'],
      [
        'Pasuje ci wtorek?',
        'Czy pasuje ci wtorek?',
        'Wtorek ci pasuje?',
        'Czy wtorek ci pasuje?',
        'Pasuje ci we wtorek?',
        'Czy pasuje ci we wtorek?',
      ],
      ['Подходит кому? – ci.', 'Works for whom? Ci.'],
      [
        'Pasuje ci wtorek? Можно начать с czy, смысл тот же.',
        'Pasuje ci wtorek? You can start with czy, and the meaning stays the same.',
      ]
    ),
    translate(
      ['Я заканчиваю только в девять вечера.', 'I don’t finish until nine in the evening.'],
      [
        'Kończę dopiero o dziewiątej wieczorem',
        'Kończę dopiero o dwudziestej pierwszej',
        'Kończę pracę dopiero o dziewiątej wieczorem',
        'Kończę pracę dopiero o dwudziestej pierwszej',
        'Dopiero o dziewiątej wieczorem kończę',
        'Dopiero o dziewiątej wieczorem kończę pracę',
      ],
      ['О времени – dopiero, а не tylko.', 'For time it’s dopiero, not tylko.'],
      [
        'Dopiero o dziewiątej wieczorem или dopiero o dwudziestej pierwszej.',
        'Dopiero o dziewiątej wieczorem, or dopiero o dwudziestej pierwszej.',
      ]
    ),
    translate(
      ['Завтра я не смогу.', 'I can’t make it tomorrow.'],
      [
        'Jutro nie dam rady',
        'Nie dam jutro rady',
        'Nie dam rady jutro',
        'Jutro nie mogę',
        'Nie mogę jutro',
        'Jutro nie będę mógł',
        'Jutro nie będę mogła',
      ],
      ['Не справлюсь: nie dam…', 'I won’t manage: nie dam…'],
      [
        'Jutro nie dam rady: коротко и вежливо. Можно и проще: jutro nie mogę.',
        'Jutro nie dam rady is short and polite. Jutro nie mogę works too.',
      ]
    ),
    translate(
      ['У меня окно между часом и двумя.', 'I’ve got a gap between one and two.'],
      [
        'Mam okienko między pierwszą a drugą',
        'Między pierwszą a drugą mam okienko',
        'Mam okienko między pierwszą i drugą',
        'Mam okienko między trzynastą a czternastą',
        'Mam przerwę między pierwszą a drugą',
        'Mam wolne między pierwszą a drugą',
      ],
      ['Час дня – pierwsza или trzynasta.', 'One o’clock is pierwsza or trzynasta.'],
      [
        'Między pierwszą a drugą: оба часа в творительном падеже.',
        'Między pierwszą a drugą: both hours are in the instrumental.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'words',
    'szarlotka',
    ['Карточки', 'Word cards'],
    ['Вспомни двенадцать выражений раздела.', 'Recall twelve expressions from the unit.'],
    [
      card(
        ['Мне подходит', 'Works for me'],
        ['pasuje mi', 'mi pasuje'],
        ['Pasuje…', 'Pasuje…'],
        ['Pasuje mi środa.', 'Pasuje mi środa.']
      ),
      card(
        ['Свободное время между делами', 'A free slot between things to do'],
        ['okienko'],
        ['Маленькое okno.', 'A little okno.'],
        ['Mam okienko o drugiej.', 'Mam okienko o drugiej.']
      ),
      card(
        ['Я не смогу, не справлюсь', 'I can’t make it'],
        ['nie dam rady'],
        ['Nie dam…', 'Nie dam…'],
        ['Dziś nie dam rady.', 'Dziś nie dam rady.']
      ),
      card(
        ['Самое раннее', 'At the earliest'],
        ['najwcześniej'],
        ['Превосходная степень от wcześnie.', 'The superlative of wcześnie.'],
        ['Będę najwcześniej o szóstej.', 'Będę najwcześniej o szóstej.']
      ),
      card(
        ['Только в семь, не раньше', 'Not until seven'],
        ['dopiero o siódmej'],
        ['Не tylko.', 'Not tylko.'],
        ['Kończę dopiero o siódmej.', 'Kończę dopiero o siódmej.']
      ),
      card(
        ['Я ещё работаю', 'I’m still working'],
        ['jeszcze pracuję', 'pracuję jeszcze', 'ja jeszcze pracuję'],
        ['Jeszcze…', 'Jeszcze…'],
        ['O piątej jeszcze pracuję.', 'O piątej jeszcze pracuję.']
      ),
      card(
        ['Я уже не работаю', 'I’m not working any more'],
        ['już nie pracuję', 'nie pracuję już', 'ja już nie pracuję'],
        ['Już nie…', 'Już nie…'],
        ['W piątek po południu już nie pracuję.', 'W piątek po południu już nie pracuję.']
      ),
      card(
        ['Втиснуть (в расписание)', 'To squeeze in'],
        ['wcisnąć'],
        ['W + cisnąć.', 'W + cisnąć.'],
        ['Mogę cię wcisnąć o dwunastej.', 'Mogę cię wcisnąć o dwunastej.']
      ),
      card(
        ['Занят или занята до пяти', 'Busy until five'],
        ['zajęty do piątej', 'zajęta do piątej'],
        ['Do + родительный падеж.', 'Do plus the genitive.'],
        ['Jestem zajęty do piątej. Jestem zajęta do piątej.', 'Use zajęty or zajęta.']
      ),
      card(
        ['Сможешь? Справишься?', 'Can you manage?'],
        ['dasz radę', 'czy dasz radę'],
        ['Без отрицания: radę.', 'Without nie it’s radę.'],
        ['Dasz radę przyjść na siódmą?', 'Dasz radę przyjść na siódmą?']
      ),
      card(
        ['После обеда, днём', 'In the afternoon'],
        ['po południu'],
        ['Po + południe.', 'Po + południe.'],
        ['Spotkajmy się po południu.', 'Spotkajmy się po południu.']
      ),
      card(
        ['Между двумя и тремя', 'Between two and three'],
        ['między drugą a trzecią', 'między drugą i trzecią', 'między czternastą a piętnastą'],
        ['Między…, a…', 'Między…, a…'],
        ['Mam okienko między drugą a trzecią.', 'Mam okienko między drugą a trzecią.']
      ),
    ]
  ),
};
