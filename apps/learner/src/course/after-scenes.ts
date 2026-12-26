import { bi, type Actor, type Lesson } from '../concert/schema.ts';
import { lesson, type Pair } from './author.ts';

type FollowUp = {
  title: Pair;
  /** The writer can be someone other than the radio host. */
  actor?: Actor;
  prompt: Pair;
  expression: string;
  sample: string;
  goal: string;
  hint: Pair;
  why: Pair;
};

/** The learner tells the story as the character who hosted it. */
const stories: Record<string, FollowUp> = {
  t01u1l2: {
    title: ['Двенадцать минут на репетицию', 'Twelve minutes to rehearse'],
    prompt: [
      'От лица Каролины расскажи, почему репетиция в шесть утра сорвалась и когда ещё можно собраться.',
      'As Karolina, explain why the six o’clock rehearsal fell through and when you could still meet.',
    ],
    expression: 'wcisnąć',
    sample:
      'W sobotę mamy koncert, a Teodor chciał wcisnąć próbę między obiad a zebranie. Dwanaście minut na dwadzieścia piosenek! Umówiliśmy się więc na środę na szóstą rano. Pan Rudek otworzył studio, ja czekałam z kawą, a Teodora nie ma. Dzwonię, a on śpi! Zapomniał wpisać sen do kalendarza. Chyba jednak wezmę te dwanaście minut w czwartek.',
    goal: 'As Karolina, explain that Teodor was still asleep at six and that a short rehearsal on Thursday is an option.',
    hint: [
      'Чего не было в календаре Теодора? Вспомни и про крошечное окно в четверг.',
      'What did Teodor leave out of his diary? Remember the tiny gap on Thursday too.',
    ],
    why: [
      'Wcisnąć próbę значит «втиснуть репетицию». Добавь między obiad a zebranie, чтобы уточнить, между какими делами нашлось окно.',
      'Wcisnąć próbę means to squeeze in a rehearsal. Między obiad a zebranie tells us where the gap is in Teodor’s day.',
    ],
  },
  t01u2l2: {
    title: ['Кому достался суп?', 'Who got the soup?'],
    prompt: [
      'От лица Каролины расскажи, как Теодор опоздал на час и всё равно пришёл первым. Где были остальные?',
      'As Karolina, say what held up your guests and how Teodor managed to arrive an hour late but still be first.',
    ],
    expression: 'jeszcze',
    sample:
      'Zaprosiłam wszystkich na siódmą. Dzejson mówił, że już jedzie, chociaż był jeszcze pod prysznicem, a Szarlotka czekała pod moim dawnym adresem. Teodor specjalnie przyszedł godzinę później, a i tak był pierwszy! Zjadł całą zupę. Dobrze, że kurier z pizzą też pomylił adres. Przynajmniej znalazł Szarlotkę!',
    goal: 'As Karolina, explain why Teodor arrived first despite deliberately coming an hour late. Mention at least one delay, such as Dzejson still being in the shower or Szarlotka going to the old address.',
    hint: [
      'Что на самом деле делал Джейсон, когда уверял, что уже едет? А у чьей двери стояла Шарлотка?',
      'What was Dzejson doing when he said he was already on his way? Whose door was Szarlotka at?',
    ],
    why: [
      'На словах Джейсон уже едет, już jedzie. А на деле всё ещё в душе, jeszcze jest pod prysznicem.',
      'Już jedzie means he’s already on his way. Yet jeszcze jest pod prysznicem means he’s still in the shower.',
    ],
  },
  t01u3l2: {
    title: ['Две пятницы и одна суббота', 'Two Fridays and a Saturday'],
    prompt: [
      'От лица профессора объясни, почему Джейсон дважды ждал у двери зря. Когда лекция всё-таки состоялась?',
      'As the professor, explain why Dzejson found the door shut twice and which day the lecture finally took place.',
    ],
    expression: 'mieć na myśli',
    sample:
      'Zaprosiłem panią Karolinę i pana Dzejsona na wykład w przyszły piątek. Miałem na myśli piątek za tydzień, ale pan Dzejson przyszedł o tydzień za wcześnie. Potem przesunąłem wykład na sobotę i napisałem do obojga list. Zapomniałem go tylko wysłać. W sobotę wreszcie wyjaśniłem gościom, jak unikać nieporozumień.',
    goal: 'As the professor, explain the mix-up between two Fridays and the unsent notice moving the lecture to Saturday.',
    hint: [
      'В первый раз по-разному поняли дату. А во второй раз что случилось с письмом?',
      'The first time they understood the date differently. The second time, what happened to the letter?',
    ],
    why: [
      'После miałem na myśli можно сразу назвать нужный день. Для ясности профессор мог бы добавить число.',
      'Miałem na myśli goes straight before the day you meant. Giving the date would have helped too.',
    ],
  },
  t01u4l2: {
    title: ['Суббота снова в силе', 'Saturday is back on'],
    prompt: [
      'От лица Бочаны расскажи, почему концерт снова в субботу и зачем Теодору печатать новые афиши.',
      'As Bociana, explain why the concert is back on Saturday and why Teodor needs new posters.',
    ],
    expression: 'przełożyć z… na…',
    sample:
      'Musiałam przełożyć koncert z soboty na niedzielę, bo w sobotę miał być mecz. Potem przypomniałam sobie o niedzielnej sesji zdjęciowej, a w poniedziałek opera jest zamknięta. Na szczęście odwołali mecz! Wróciliśmy do soboty. Tylko że pan Rudek wyrzucił już wszystkie sobotnie plakaty. Zasłaniały mu okno!',
    goal: 'As Bociana, explain that the football match was cancelled, so Saturday worked again, but Rudek had thrown away the Saturday posters.',
    hint: [
      'С чего начались переносы? Соедини две даты с помощью przełożyć z… na…',
      'What made you move the concert in the first place? Link two dates with przełożyć z… na…',
    ],
    why: [
      'Z soboty называет старый день, na niedzielę вводит новый. Для матча хватит odwołali mecz.',
      'Z soboty gives the old date and na niedzielę the new one. For the match, odwołali mecz says it all.',
    ],
  },
  t01u5l2: {
    title: ['Как лечить ухо кофе', 'How to treat an ear with coffee'],
    prompt: [
      'Ты Джейсон. Как друзья отказались от купания? Почему пришлось уйти с реки и кто нашёлся в кафе?',
      'As Dzejson, tell us why your friends said no to a swim, why you left the river and who was at the café.',
    ],
    expression: 'mam już plany',
    sample:
      'Zaproponowałem Karolinie i Teodorowi kąpiel w rzece o piątej rano. Ona miała już plany, a on podobno chore ucho. Nad rzeką spotkałem tylko pana Rudka. Tak na mnie spojrzał, że nawet nie zdjąłem czapki. Poszedłem więc do kawiarni, a tam siedzą oboje! I wiecie, czym Teodor leczy ucho? Kawą!',
    goal: 'As Dzejson, recount the friends’ excuses, how Rudek discouraged you from swimming and how you found Karolina and Teodor together at the café.',
    hint: [
      'У Каролины уже были планы. Теодор сослался на ухо. Какой приём ждал Джейсона у реки?',
      'Karolina already had plans. Teodor blamed his ear. What kind of welcome did Dzejson get at the river?',
    ],
    why: [
      'В пересказе mam już plany превращается в miała już plany. Слово podobno передаёт сомнение Джейсона.',
      'Karolina’s mam już plany becomes miała już plany when you retell it. Podobno lets us hear Dzejson’s doubts.',
    ],
  },
  t02u1l2: {
    title: ['Пока Теодор договаривал', 'Before Teodor could finish'],
    prompt: [
      'Расскажи о потопе от лица Шарлотки. С чем она поторопилась? Как удалось перекрыть воду?',
      'As Szarlotka, describe the flood. What did you do too soon? How did you finally stop the water?',
    ],
    expression: 'zanim',
    sample:
      'Chciałam tylko zrobić pranie, a tu nagle odpadła rura! Teodor przez telefon tłumaczył mi, co robić. Zanim zdążył powiedzieć, żebym położyła ręczniki na progu, otworzyłam drzwi i woda popłynęła do kuchni. Dopiero Karolina kazała mi zakręcić zawór. Za późno! Pan Rudek z dołu przyszedł do nas pod parasolem.',
    goal: 'As Szarlotka, describe the washing machine leak, one thing done too early (switching off the power or opening the door) and turning off the valve at Karolina’s suggestion.',
    hint: [
      'Начни с zanim Teodor zdążył… Что Шарлотка успела сделать, пока Теодор ещё говорил?',
      'Try zanim Teodor zdążył… What had Szarlotka already done while Teodor was still talking?',
    ],
    why: [
      'Zanim zdążył powiedzieć значит «прежде чем он успел сказать». Действие, с которым поторопились, можно назвать во второй части.',
      'Zanim zdążył powiedzieć means “before he could say it”. The next part tells us what happened too soon.',
    ],
  },
  t02u2l2: {
    title: ['Кто согрел термостат?', 'Who warmed up the thermostat?'],
    prompt: [
      'От лица Каролины расскажи, почему батарея остыла, что нашлось в подвале и как в дом вернулось тепло.',
      'As Karolina, explain why the radiator went cold, what you found in the cellar and how the heat came back.',
    ],
    expression: 'przestać',
    sample:
      'We wtorek kaloryfer przestał grzać. W piątek było u nas już tylko czternaście stopni, więc zadzwoniłam po fachowca. Odebrał Dzejson! Razem zeszliśmy do piwnicy, a tam pan Rudek spał w fotelu i ogrzewał termostat. Piec się wyłączał, bo w domu było niby ciepło. Wystarczyło, że pan Rudek wstał, i kaloryfer znów zaczął grzać.',
    goal: 'As Karolina, describe the cold radiator and how Rudek warming the thermostat in his sleep turned the heating off until he got up.',
    hint: [
      'Сначала kaloryfer przestał…, в конце znów zaczął… Где в это время спал пан Рудек?',
      'Start with kaloryfer przestał… and finish with znów zaczął… Where was Rudek sleeping?',
    ],
    why: [
      'В обеих фразах grzać остаётся без изменений. Przestał grzać — перестал греть. Zaczął grzać — начал греть.',
      'Keep grzać in both phrases. Przestał grzać means it stopped heating. Zaczął grzać means it started again.',
    ],
  },
  t02u3l2: {
    title: ['Три удара ложкой', 'Three taps with a spoon'],
    prompt: [
      'От лица пана Рудека свяжи в одном рассказе стук ложки, шум соседей и просьбу о колыбельной.',
      'As Rudek, explain how three taps with a spoon set off the noise upstairs and why you asked for a lullaby.',
    ],
    expression: 'ściszyć',
    sample:
      'Poprosiłem panią Karolinę, żeby ściszyła muzykę. Okazało się, że zagłuszała śpiew pani Bociany. Ta z kolei protestowała przeciwko stukaniu butów profesora, który wstawał, bo słyszał pukanie. A kto pukał? Ja, łyżką w kaloryfer. W końcu wszyscy ucichliśmy. Było tak cicho, że sam poprosiłem panią Bocianę o kołysankę.',
    goal: 'As Rudek, connect your banging on the radiator with the neighbours’ noise and explain how the sudden silence made you ask for a lullaby.',
    hint: [
      'У кого стучали ботинки, кто в ответ пел, а кто включал музыку? Свяжи причины с помощью bo.',
      'Whose shoes made a noise, who sang in protest and who played music? Link the reasons with bo.',
    ],
    why: [
      'Poprosiłem panią Karolinę, żeby ściszyła muzykę передаёт просьбу своими словами. После żeby здесь нужна форма ściszyła.',
      'Poprosiłem panią Karolinę, żeby ściszyła muzykę reports the request. Use ściszyła after żeby here.',
    ],
  },
  t02u4l2: {
    title: ['Чья же очередь?', 'Whose turn was it?'],
    prompt: [
      'От лица Каролины объясни, как швабра дошла от Шарлотки до пана Рудека и что ему рассказала мама.',
      'As Karolina, explain how the cleaning duty passed from Szarlotka to Rudek and what your mother told him.',
    ],
    expression: 'zamienić się',
    sample:
      'Mama miała zaraz przyjść, a w łazience leżała góra prania. Była kolej Szarlotki, ale zamieniła się z Dzejsonem, on z Bocianą, a ona z panem Rudkiem. Nagle w drzwiach stanął nasz gospodarz z mopem! Chciałam ukryć przed nim awarię pralki, ale mama pomyliła piętro i przy kawie wszystko mu opowiedziała.',
    goal: 'As Karolina, explain the sequence of cleaning swaps from Szarlotka through Dzejson and Bociana to Rudek, and how your mother revealed the issue with the washing machine.',
    hint: [
      'Начни с Szarlotka zamieniła się z… и проследи, к кому попала швабра. Кому принадлежит стиральная машина?',
      'Start with Szarlotka zamieniła się z… and follow the mop. Who owns the washing machine?',
    ],
    why: [
      'В цепочке обменов глагол достаточно назвать один раз. После zamieniła się z Dzejsonem можно продолжить on z Bocianą.',
      'You can say the verb just once in a chain of swaps. After zamieniła się z Dzejsonem, carry on with on z Bocianą.',
    ],
  },
  t02u5l2: {
    title: ['Прогноз для кухни', 'The kitchen forecast'],
    prompt: [
      'Ты пан Рудек. Как вы делили счёт за ремонт, почему платить не пришлось и что на самом деле в тетради?',
      'As Rudek, tell us how you planned to split the bill, why no one paid and what was in your notebook.',
    ],
    expression: 'po połowie',
    sample:
      'Pani Karolina chciała, żebyśmy za naprawę pralki zapłacili po połowie. Na szczęście profesor najpierw zapytał, co się zepsuło. Nic! Pani Szarlotka odkręciła zawór i pralka ruszyła. A mój zeszyt? Pani Karolina myślała, że liczę w nim szkody. Ja tylko zapisuję pogodę. Na przykład w poniedziałek w mojej kuchni padał deszcz.',
    goal: 'As Rudek, recall the proposal to split the bill, the closed valve that made repairs unnecessary and the weather notes that Karolina mistook for a list of damages.',
    hint: [
      'Как Каролина предлагала поделить счёт? Вспомни про вентиль и самую необычную сводку погоды.',
      'How did Karolina suggest splitting the bill? Think of the valve and a very unusual weather report.',
    ],
    why: [
      'Zapłacić po połowie значит «заплатить пополам». Chciała, żebyśmy zapłacili передаёт предложение, даже если денег никто не отдал.',
      'Zapłacić po połowie means to go halves. Chciała, żebyśmy zapłacili describes a proposal even if no money changed hands.',
    ],
  },
};

/** What a caller, a listener or the people in the studio might write after the broadcast. */
const broadcasts: Record<string, FollowUp> = {
  t01u1l4: {
    title: ['Сообщение парикмахеру', 'A text to the hairdresser'],
    actor: 'bociana',
    prompt: [
      'Напиши Джейсону от лица Бочаны. Объясни, почему полчаса мало, и попроси другое окошко на три часа.',
      'Text Dzejson as Bociana. Explain why half an hour is too short and ask for a three-hour slot another day.',
    ],
    expression: 'mieć okienko',
    sample:
      'Dzejson, w pół godziny zdążę co najwyżej zdjąć kapelusz! Kiedy masz następne okienko na trzy godziny?',
    goal: 'Text Dzejson as Bociana, explaining why half an hour is too little for the hairstyle and asking for a three-hour appointment.',
    hint: [
      'Сколько времени уйдёт только на шляпу? Спроси, когда освободится кресло.',
      'How long would the hat alone take? Ask when the chair will be free.',
    ],
    why: [
      'Okienko na trzy godziny — три свободных часа. А okienko za trzy godziny начнётся через три часа.',
      'Okienko na trzy godziny lasts three hours. Okienko za trzy godziny starts in three hours.',
    ],
  },
  t01u2l4: {
    title: ['Объявление на двери', 'A notice on the door'],
    prompt: [
      'Напиши объявление кондитерской. Куда делись пончики и когда будут новые? Попроси не стучать к соседу.',
      'Write a bakery notice. What happened to the doughnuts? When will there be more? Ask people not to knock next door.',
    ],
    expression: 'dopiero',
    sample:
      'Drodzy Klienci! Dziś sprzedaliśmy już wszystkie pączki. Następna partia będzie gotowa dopiero jutro. Prosimy nie pukać do sąsiada!',
    goal: 'Tell bakery customers all doughnuts are sold, more will be available tomorrow, and ask them not to disturb the neighbour.',
    hint: [
      'Что уже закончилось, а что появится только завтра? Помогут już и dopiero.',
      'What has already sold out and what will only be ready tomorrow? Try już and dopiero.',
    ],
    why: [
      'Dopiero jutro предупреждает, что сегодня ждать бесполезно. Prosimy не требует личного обращения к каждому в очереди.',
      'Dopiero jutro tells people there is no point waiting today. Prosimy lets you address the whole queue politely.',
    ],
  },
  t01u3l4: {
    title: ['Поправка в чате дома', 'A correction in the group chat'],
    actor: 'karolina',
    prompt: [
      'От лица Каролины опровергни в чате слух про Америку. Куда на самом деле шёл пан Рудек и о чём просил соседей?',
      'As Karolina, correct the rumour about America in the group chat. Where was Rudek going? What did he ask neighbours to do?',
    ],
    expression: 'nieporozumienie',
    sample:
      'Kochani, z tą Ameryką to nieporozumienie! Pan Rudek mówił tylko, że w czwartek nie będzie go w domu. Idzie na godzinę do dentysty. Prosił, żeby do niego nie pukać, więc dajmy mu spokój.',
    goal: 'Correct the rumour in a message to the neighbours. Rudek was going to the dentist, not to America, and asked people not to knock.',
    hint: [
      'Отдели то, что сказал сам пан Рудек, от догадки Бочаны. Начать можно с To nieporozumienie.',
      'Separate what Rudek said from Bociana’s guess. You could start with To nieporozumienie.',
    ],
    why: [
      'Z tą Ameryką to nieporozumienie сразу указывает, какой слух опровергает Каролина. Prosił, żeby… возвращает к просьбе соседа.',
      'Z tą Ameryką to nieporozumienie identifies the rumour straight away. Prosił, żeby… brings us back to Rudek’s request.',
    ],
  },
  t01u4l4: {
    title: ['Письмо из дома культуры', 'An email from the community centre'],
    prompt: [
      'Напиши официальное письмо из дома культуры. Извинись за путаницу и уточни время начала курса пунктуальности и йоги.',
      'Write a formal email from the community centre. Apologise for the mix-up and confirm the times for punctuality and yoga.',
    ],
    expression: 'aktualne',
    sample:
      'Szanowni Państwo,\nprzepraszamy za zamieszanie. Pierwotny plan jest znowu aktualny. Kurs punktualności odbędzie się dziś o godzinie 18.00, a po nim, o 19.00, rozpocznie się joga.\nZ poważaniem\nZespół domu kultury',
    goal: 'Write a polite group email apologising for the confusion and confirming the original plan for today, punctuality at 18:00 and yoga at 19:00.',
    hint: [
      'Вернись к расписанию в самом начале эфира. К группе слушателей можно обратиться Szanowni Państwo.',
      'Go back to the schedule at the start of the broadcast. Address the group with Szanowni Państwo.',
    ],
    why: [
      'Plan jest aktualny значит «расписание в силе». После обращения с запятой следующую строку письма начинают со строчной буквы.',
      'Plan jest aktualny means the schedule still stands. After a greeting ending in a comma, start the next line with a lower-case letter.',
    ],
  },
  t01u5l4: {
    title: ['Без фикуса и выдумок', 'No fig tree, no excuses'],
    actor: 'bociana',
    prompt: [
      'Теодор снова зовёт смотреть фото мостов. От лица Бочаны поблагодари, честно откажись и предложи встречу покороче.',
      'Teodor wants to show his bridge photos again. As Bociana, thank him, decline honestly and suggest a shorter visit.',
    ],
    expression: 'chętnie bym…, ale',
    sample:
      'Teodorze, dzięki, że o mnie pomyślałeś! Chętnie bym się z tobą spotkała, ale trzy tysiące mostów to dla mnie za dużo. Może w sobotę wybierzemy się na spacer? Pokażesz mi po drodze trzy ulubione zdjęcia, a ja zaśpiewam tylko jedną piosenkę.',
    goal: 'As Bociana, thank Teodor, politely explain why a long photo session is too much and suggest a shorter way to spend time together.',
    hint: [
      'Покажи, что дело в количестве снимков. Сколько мостов Бочана готова посмотреть за один раз?',
      'Make it clear that the number of pictures is the problem. How many bridges could Bociana handle at once?',
    ],
    why: [
      'Chętnie bym się z tobą spotkała выражает желание увидеться. После ale можно честно объяснить, что именно не подходит.',
      'Chętnie bym się z tobą spotkała shows that you want to meet. After ale, explain which part of the plan puts you off.',
    ],
  },
  t02u1l4: {
    title: ['Ложная тревога', 'A false alarm'],
    actor: 'teodor',
    prompt: [
      'От лица Теодора извинись перед паном Рудеком за ложную тревогу. Объясни, откуда лужи, и попроси снова открыть воду.',
      'As Teodor, apologise to Rudek for the false alarm, explain the puddles and ask him to turn the water back on.',
    ],
    expression: 'zakręcić',
    sample:
      'Panie Rudku, przepraszam za fałszywy alarm! Nie zakręciłem butelki w plecaku i sam rozlałem wodę na schodach. Czy mógłby Pan znowu odkręcić wodę w całym domu? Ja w tym czasie wytrę schody. Od jutra przed wyjściem sprawdzam też korek!',
    goal: 'As Teodor, apologise to Rudek, explain that the water came from the bottle in your backpack and politely ask him to restore the building’s water supply.',
    hint: [
      'Бутылку стоило закрыть, а воду в доме теперь нужно открыть. Какие приставки получатся у kręcić?',
      'You should have closed the bottle, but the water needs turning back on. Which prefixes go with kręcić?',
    ],
    why: [
      'Zakręcić butelkę — закрутить крышку бутылки. Odkręcić wodę — снова пустить воду. В просьбе к соседу уместно Czy mógłby Pan…?',
      'Zakręcić butelkę means to screw the cap on. Odkręcić wodę means to turn the water back on. Czy mógłby Pan…? suits a polite request.',
    ],
  },
  t02u2l4: {
    title: ['Жалоба на приз', 'A complaint about the prize'],
    actor: 'rudek',
    prompt: [
      'Напиши жалобу радиостанции от лица пана Рудека. Что не работало до и после визита Джейсона? Какой помощи он ждёт?',
      'Write Rudek’s complaint to the radio station. Describe the fault before Dzejson’s visit, the result and the help needed.',
    ],
    expression: 'zgłosić usterkę',
    sample:
      'Szanowni Państwo,\nchcę zgłosić usterkę po wizycie fachowca z Państwa audycji. Rano nie działało tylko radio. Po naprawie w całym mieszkaniu zabrakło prądu, więc nie mogę nawet zadzwonić z telefonu stacjonarnego. Proszę o przysłanie elektryka i potwierdzenie terminu wizyty. Tym razem bardzo proszę o kogoś, kto nie jest fryzjerem.\nZ poważaniem\nRudek',
    goal: 'Write a complaint from Rudek to the radio station. Explain that only the radio had failed before the visit, the whole flat then lost power, and request a specific remedy such as an electrician.',
    hint: [
      'Для жалобы важна последовательность. Сравни rano и po naprawie, а затем добавь просьбу с Proszę o…',
      'The order matters in a complaint. Contrast rano with po naprawie, then ask for help with Proszę o…',
    ],
    why: [
      'Zgłosić usterkę называет цель письма. После Proszę o удобно назвать нужное действие одним словом, например przysłanie или potwierdzenie.',
      'Zgłosić usterkę states the purpose of the letter. After Proszę o, use an action noun such as przysłanie or potwierdzenie.',
    ],
  },
  t02u3l4: {
    title: ['Дуэт после полуночи', 'A duet after midnight'],
    prompt: [
      'Дуэт Бочаны и кукушки будит тебя по ночам. Напиши певице на «вы». Поздравь с юбилеем, опиши проблему и предложи компромисс.',
      'Bociana’s duet with the cuckoo wakes you up. Using Pani, congratulate her on her anniversary, explain and suggest a compromise.',
    ],
    expression: 'czy mógłby pan',
    sample:
      'Szanowna Pani,\ngratuluję dwudziestu lat na scenie! W nocy co godzinę budzi mnie Pani duet z kukułką, a o szóstej muszę już wstać do pracy. Czy mogłaby Pani wyłączać kukułkę na noc? W ciągu dnia chętnie posłucham nawet całej opery. Jeśli potrzebuje Pani publiczności, mogę przyjść w sobotę.\nPozdrawiam serdecznie',
    goal: 'Write formally to Bociana using Pani, congratulate her on the anniversary, mention the nightly noise from the duet and propose a workable compromise.',
    hint: [
      'Начни с доброго слова. Когда пение мешает спать? Для просьбы подойдёт Czy mogłaby Pani…?',
      'Start with something kind. When does the singing keep you awake? Try Czy mogłaby Pani…? for your request.',
    ],
    why: [
      'В письме к одной женщине вежливая форма — Czy mogłaby Pani…? Фраза w ciągu dnia оставляет певице время для репетиций.',
      'Czy mogłaby Pani…? is a polite way to address one woman. W ciągu dnia still leaves the singer time to rehearse.',
    ],
  },
  t02u4l4: {
    title: ['Новый график дежурств', 'A new cleaning rota'],
    actor: 'dzejson',
    prompt: [
      'Пан Рудек год не дежурит. Предложи график уборки лестницы для двух соседей. Как поменяться? Чем удобен такой график?',
      'Rudek has a year off. Propose a rota for two neighbours to clean the stairs. How can they swap? Why would it work?',
    ],
    expression: 'na zmianę',
    sample:
      'Drodzy Sąsiedzi! Skoro pan Rudek ma teraz rok wolnego, proponuję, żebyśmy sprzątali schody na zmianę. W tym tygodniu zacznie Teodor, a w przyszłym kolej na Karolinę. Jeśli komuś termin nie pasuje, może zamienić się z inną osobą. Wystarczy wpisać zmianę na kartce przy wejściu. Dzięki temu wszyscy będą wiedzieli, czyja kolej.',
    goal: 'Propose a new rota to the neighbours after Rudek’s exemption. Name two people and their turns, offer a way to swap and explain why it would work. Any practical plan is welcome.',
    hint: [
      'Что случится, если первый дежурный уедет? В конце добавь, чем поможет твой план. Можно начать с Dzięki temu…',
      'What if the first person goes away? Finish by saying how your plan will help. You could start with Dzięki temu…',
    ],
    why: [
      'Sprzątać na zmianę значит «убирать по очереди». Если день не подходит, можно zamienić się z kimś — поменяться с кем-то.',
      'Na zmianę sets up a rotation. Zamienić się z kimś lets two neighbours agree to swap their turns.',
    ],
  },
  t02u5l4: {
    title: ['Можно ли верить объявлениям?', 'Can you trust a rental ad?'],
    actor: 'teodor',
    prompt: [
      'Стоит ли верить объявлениям о жилье? Объясни Каролине своё мнение на примере из эфира. Что проверить до переезда?',
      'Can you trust rental ads? Explain your view to Karolina with an example from the show. What should tenants check first?',
    ],
    expression: 'powinien',
    sample:
      'Karolino, moim zdaniem nie trzeba od razu podejrzewać właściciela o kłamstwo. Dla jednej osoby „przytulne” oznacza małe, a dla innej po prostu wygodne. Z drugiej strony określenie „muzykalni sąsiedzi” może kryć nocne koncerty. Dlatego każdy, kto szuka mieszkania, powinien obejrzeć je wieczorem i porozmawiać z sąsiadami. A zanim zacznie się pakować, niech sprawdzi datę ogłoszenia. Grudniowa gazeta potrafi narobić sporo zamieszania!',
    goal: 'Write a reasoned opinion for Karolina about rental ads. Refer to a detail from the broadcast (e.g. the cosy flat, musical neighbours or old newspaper), justify the view and give practical advice for a tenant. Any position is welcome.',
    hint: [
      'Выбери одно обещание из объявления. Как его поняла Каролина? Свяжи своё мнение с советом через dlatego.',
      'Pick one promise from the ad. How did Karolina understand it? Link your view to a piece of advice with dlatego.',
    ],
    why: [
      'Moim zdaniem вводит мнение, z drugiej strony добавляет другой взгляд. После każdy, kto… совет можно дать через powinien и инфинитив.',
      'Moim zdaniem introduces your view and z drugiej strony considers another angle. After każdy, kto…, give advice with powinien and an infinitive.',
    ],
  },
};

/** A separate exercise keeps the original story and radio scores intact. */
export function afterScene(source: Lesson): Lesson | undefined {
  const spoken = source.kind === 'story';
  const scenes = spoken ? stories : source.kind === 'radio' ? broadcasts : undefined;
  if (!scenes || !Object.hasOwn(scenes, source.id)) return undefined;
  const {
    title,
    actor = source.actor,
    prompt,
    expression,
    sample,
    goal,
    hint,
    why,
  } = scenes[source.id];
  return lesson('after-' + source.id, spoken ? 'speaking' : 'writing', actor, title, prompt, [
    {
      part: 'own',
      kind: spoken ? 'respond' : 'write',
      ...(spoken && { byVoice: true }),
      actor,
      about: [expression],
      prompt: spoken
        ? bi(prompt[0] + ' Хватит 20–40 секунд.', prompt[1] + ' Aim for 20–40 seconds.')
        : bi(...prompt),
      sample,
      goal,
      hint: bi(...hint),
      why: bi(...why),
    },
  ]);
}
