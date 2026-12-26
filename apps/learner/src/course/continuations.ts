import { bi, type Actor, type Label, type Lesson } from '../concert/schema.ts';

type Scene = {
  /** The expression the new situation brings back from the original ending. */
  aim: string;
  actor: Actor;
  title: Label;
  /** A surprise at the end of the unit calls for a spoken reply. */
  twist?: string;
  glossary?: Lesson['glossary'];
  prompt: Label;
  sample: string;
  goal: string;
  hint: Label;
  why: Label;
};

/** A change of audience or circumstances. Details from the learner’s own answer take precedence. */
const scenes: Record<string, Scene> = {
  t01u1l1: {
    aim: 'dać radę',
    actor: 'karolina',
    title: bi('Сообщение в клинику', 'A message to the clinic'),
    prompt: bi(
      'Напиши в клинику. Вежливо попроси перенести визит с семи утра на то время, о котором вы говорили с Каролиной.',
      'Now write to the clinic. Politely turn down seven in the morning and ask for the time you suggested to Karolina.'
    ),
    sample:
      'Dzień dobry! Jutro o siódmej nie dam rady przyjść. Czy mogę umówić się na wizytę w czwartek o szesnastej?',
    goal: 'Politely declines the seven o’clock appointment and asks for a new time consistent with the earlier suggestion, if given.',
    hint: bi(
      'Начни с Dzień dobry! Когда тебе удобно прийти?',
      'Start with Dzień dobry! When can you come?'
    ),
    why: bi(
      'В регистратуре важны день и час. Czy mogę umówić się…? подходит для первой просьбы.',
      'The receptionist needs a day and a time. Czy mogę umówić się…? is a polite way to ask.'
    ),
  },
  t01u1l3: {
    aim: 'wcisnąć',
    actor: 'bociana',
    title: bi('Минута за кулисами', 'One minute backstage'),
    prompt: bi(
      'К Бочане пускают только по записи. Напиши её помощнице, зачем тебе в гримёрку, и попроси найти минуту в расписании.',
      'Bociana only sees visitors by appointment. Tell her assistant why you need the dressing room and ask her to squeeze you in.'
    ),
    sample:
      'Dzień dobry! W garderobie został mój płaszcz. Czy mogłaby mnie Pani wcisnąć na minutę przed koncertem?',
    goal: 'Politely explains to the assistant that the coat is in the dressing room and asks for a brief slot to collect it.',
    hint: bi(
      'Бочане можно сказать możesz. А незнакомой помощнице?',
      'You can say możesz to Bociana. What about an assistant you have never met?'
    ),
    why: bi(
      'Czy mogłaby Pani…? смягчает просьбу. Na minutę показывает, сколько времени тебе нужно.',
      'Czy mogłaby Pani…? softens the request. Na minutę tells her how long you need.'
    ),
  },
  t01u1l6: {
    aim: 'najwcześniej',
    actor: 'szarlotka',
    title: bi('Шкаф на тротуаре', 'A wardrobe on the pavement'),
    twist: 'Kierowca będzie godzinę wcześniej! Mówi, że szafa może na nas poczekać na chodniku.',
    glossary: { 'na chodniku': bi('на тротуаре', 'on the pavement') },
    prompt: bi(
      'Скажи Шарлотке, во сколько сможешь прийти самое раннее, и предложи, как уберечь шкаф от дождя.',
      'Tell Szarlotka the earliest you can get there and suggest how to keep the wardrobe out of the rain.'
    ),
    sample:
      'Będę na miejscu najwcześniej o piątej. Poproś kierowcę, żeby zostawił szafę w samochodzie, aż przyjdę.',
    goal: 'Gives the earliest possible arrival time and suggests a way to keep the wardrobe dry until then.',
    hint: bi(
      'Będę najwcześniej… Где шкаф может подождать?',
      'Będę najwcześniej… Where could the wardrobe wait?'
    ),
    why: bi(
      'Najwcześniej o piątej значит, что до пяти тебя точно не будет. Водителю нужен план до этого часа.',
      'Najwcześniej o piątej rules out an earlier arrival. The driver needs a plan until then.'
    ),
  },
  t01u2l1: {
    aim: 'dopiero',
    actor: 'dzejson',
    title: bi('Запись после работы', 'An appointment after work'),
    prompt: bi(
      'В салоне просят прислать удобное время. Напиши, почему предложенные часы не подходят и когда ты сможешь прийти.',
      'The salon wants your availability in writing. Explain why the offered hours do not work and when you can come.'
    ),
    sample:
      'Dzień dobry, do szesnastej jestem w pracy. Mogę przyjść dopiero o osiemnastej. Czy jest jeszcze wolne miejsce?',
    goal: 'Explains to the salon why the proposed time does not work and gives a later time or another day consistent with the previous answer.',
    hint: bi(
      'Сначала напиши, когда закончишь дела, а затем добавь dopiero.',
      'Say when you finish, then use dopiero for the earliest time you can come.'
    ),
    why: bi(
      'Dopiero o osiemnastej предупреждает, что даже без пяти шесть будет рано.',
      'Dopiero o osiemnastej makes it clear that even five to six is too early.'
    ),
  },
  t01u2l3: {
    aim: 'jeszcze',
    actor: 'karolina',
    title: bi('Стрижка отменяется?', 'Is the trim off?'),
    prompt: bi(
      'Каролина ждёт Джейсона у твоей двери. Напиши ей, что с ёлкой, и объясни, стоит ли ещё ждать парикмахера.',
      'Karolina is waiting for Dzejson at your door. Tell her what is happening with the tree and whether she should keep waiting for the hairdresser.'
    ),
    sample: 'Karolino, nie czekaj na Dzejsona. Jeszcze nie mam choinki! Wpadnij za to na herbatę.',
    goal: 'Messages Karolina about the state of the tree and tells her whether to keep waiting, in line with the learner’s own story.',
    hint: bi(
      'Jeszcze nie или już nie? Что происходит с твоей ёлкой?',
      'Jeszcze nie or już nie? What is happening with your tree?'
    ),
    why: bi(
      'Jeszcze nie mam choinki означает, что ёлки пока нет. Już nie mam — что её больше нет.',
      'Jeszcze nie mam choinki means you have no tree yet. Już nie mam means you no longer have one.'
    ),
  },
  t01u2l6: {
    aim: 'jeszcze',
    actor: 'rudek',
    title: bi('Шампанское у двери', 'Champagne at the door'),
    twist: 'Ale ja już stoję pod drzwiami! Położyć szampana na wycieraczce?',
    glossary: {
      położyć: bi('положить', 'put down'),
      'na wycieraczce': bi('на коврике у двери', 'on the doormat'),
    },
    prompt: bi(
      'Ответь пану Рудеку. Объясни, почему ещё рано, и скажи, что делать с бутылкой до праздника.',
      'Reply to Pan Rudek. Explain why it is still too early and say what to do with the bottle until your celebration.'
    ),
    sample:
      'Panie Rudku, jest jeszcze za wcześnie, wszyscy śpią. Proszę włożyć szampana do lodówki i wrócić po południu.',
    goal: 'Politely tells Rudek why it is still too early and suggests what to do with the champagne until the agreed visit.',
    hint: bi(
      'Jeszcze za wcześnie… Где бутылка не нагреется?',
      'Jeszcze za wcześnie… Where will the bottle stay cool?'
    ),
    why: bi(
      'Сосед уже пришёл, но для гостей ещё рано. В одном разговоре уживаются już и jeszcze.',
      'The neighbour is already here, but it is still too early. There is room for both już and jeszcze in this conversation.'
    ),
  },
  t01u3l1: {
    aim: 'czyli',
    actor: 'szarlotka',
    title: bi('Сверим часы', 'Let’s check the time'),
    prompt: bi(
      'Шарлотка тоже идёт на встречу. Напиши ей, где и когда, по-твоему, вы встречаетесь. Попроси подтвердить.',
      'Szarlotka is coming too. Write down where and when you think you are meeting and ask her to confirm.'
    ),
    sample:
      'Szarlotko, czyli widzimy się o piątej w kawiarni obok biura? Daj znać, czy dobrze pamiętam.',
    goal: 'Checks a plausible place and time with Szarlotka, keeping the learner’s earlier guess when available. A single clear question is enough.',
    hint: bi(
      'Начни с Czyli widzimy się…? Добавь место и время.',
      'Try Czyli widzimy się…? Include a place and a time.'
    ),
    why: bi(
      'С вопросом на Czyli…? удобно проверить, одинаково ли вы поняли договорённость.',
      'A question starting with Czyli…? checks that you both understood the plan the same way.'
    ),
  },
  t01u3l3: {
    aim: 'chodzi mi o',
    actor: 'rudek',
    title: bi('Заявка на ремонт', 'A repair request'),
    prompt: bi(
      'В мастерской решили, что тебе нужен новый ключ. Напиши, что именно нужно починить после поисков броши и почему.',
      'The repair shop thinks you need a new key. Explain in writing what needs fixing after the search for the brooch and why.'
    ),
    sample:
      'Dzień dobry, chodzi mi o naprawę drzwi. Ktoś je wyważył, szukając broszki. Nowy klucz nie będzie potrzebny.',
    goal: 'Politely clarifies that the door was forced open and needs repair, rather than a new key.',
    hint: bi(
      'Chodzi mi o… Что лежит на полу после визита Джейсона?',
      'Chodzi mi o… What is lying on the floor after Dzejson’s visit?'
    ),
    why: bi(
      'После chodzi mi o нужен винительный падеж. Naprawa превращается в naprawę.',
      'Chodzi mi o takes the accusative. Naprawa becomes naprawę.'
    ),
  },
  t01u3l6: {
    aim: 'nieporozumienie',
    actor: 'rudek',
    title: bi('Завтрашняя газета', 'Tomorrow’s paper'),
    twist:
      'Dziękuję, ale to dzisiejsza gazeta! Potrzebuję jutrzejszej. Chcę sprawdzić, czy wygram na loterii.',
    glossary: {
      'dzisiejsza gazeta': bi('сегодняшняя газета', 'today’s paper'),
      'potrzebuję jutrzejszej': bi('мне нужна завтрашняя', 'I need tomorrow’s'),
      'na loterii': bi('в лотерею', 'in the lottery'),
    },
    prompt: bi(
      'Объясни пану Рудеку, в чём новое недоразумение, и пообещай принести нужный номер, когда он выйдет.',
      'Explain the new misunderstanding to Pan Rudek and offer to bring him the right issue once it comes out.'
    ),
    sample:
      'Panie Rudku, to chyba kolejne nieporozumienie. Jutrzejszej gazety jeszcze nie ma. Przyniosę ją panu rano.',
    goal: 'Politely explains that tomorrow’s paper is not out yet and offers to bring it later.',
    hint: bi(
      'Начни с To chyba… Когда появится нужный номер?',
      'Start with To chyba… When will the right issue be available?'
    ),
    why: bi(
      'Chyba смягчает возражение. Kolejne nieporozumienie вежливо напоминает, что это уже не первый раз.',
      'Chyba softens the objection. Kolejne nieporozumienie politely hints that this has happened before.'
    ),
  },
  t01u4l1: {
    aim: 'coś mi wypadło',
    actor: 'teodor',
    title: bi('Теодор уже в пути', 'Teodor is on his way'),
    prompt: bi(
      'Теодор идёт встречать тебя после приёма. Предупреди его в сообщении, что планы изменились, и скажи, когда напишешь снова.',
      'Teodor is on his way to meet you after the appointment. Text him about the change of plan and say when he will hear from you again.'
    ),
    sample:
      'Teodorze, coś mi wypadło i dziś nie idę do dentysty. Nie czekaj na mnie. Napiszę, gdy ustalę nowy termin.',
    goal: 'Tells Teodor that the appointment will not happen as planned and says when to expect another message.',
    hint: bi(
      'Если не хочется объяснять причину, хватит трёх слов с wypadło.',
      'If you would rather not explain, three words with wypadło will do.'
    ),
    why: bi(
      'Coś mi wypadło даёт понять, что помешали непредвиденные дела. Gdy ustalę… уточняет, когда ты снова напишешь.',
      'Coś mi wypadło means something came up. Gdy ustalę… tells him when you will write again.'
    ),
  },
  t01u4l3: {
    aim: 'przełożyć z… na…',
    actor: 'professor',
    title: bi('Объявление для читателей', 'A notice for readers'),
    prompt: bi(
      'Профессор согласился с твоим предложением. Напиши читателям, на когда перенесли встречу и зачем понадобилось больше времени.',
      'The professor agrees with your suggestion. Tell the readers in a notice when the meeting will now take place and why you need more time.'
    ),
    sample:
      'Drodzy Czytelnicy! Przekładamy spotkanie z profesorem na przyszły miesiąc, żeby wszyscy zdążyli przeczytać książkę. Zostało nam tylko osiemset stron!',
    goal: 'Announces a new date or period for the meeting and explains why readers need the extra time. Respect the earlier proposal if available.',
    hint: bi(
      'Przekładamy spotkanie na… Какую возможность это даст читателям?',
      'Przekładamy spotkanie na… What does this give readers a chance to do?'
    ),
    why: bi(
      'Przekładamy означает, что встреча состоится в другое время. Odwołujemy означало бы отмену встречи.',
      'Przekładamy tells readers to expect a different date. Odwołujemy would mean the meeting is cancelled.'
    ),
  },
  t01u4l6: {
    aim: 'inny termin',
    actor: 'karolina',
    title: bi('Мастер прочитал письмо', 'The technician read the letter'),
    twist:
      'Technik przeczytał list i już jest pod drzwiami! A my przecież siedzimy w pociągu. Zadzwonisz do niego?',
    glossary: {
      przeczytał: bi('прочитал', 'read'),
      siedzimy: bi('сидим', 'we are sitting'),
      'zadzwonisz do niego': bi('позвонишь ему', 'will you call him'),
    },
    prompt: bi(
      'Позвони мастеру. Извинись, объясни, где вы сейчас, и предложи подходящее время для визита.',
      'Phone the technician. Apologise, explain where you are and suggest a suitable time for the visit.'
    ),
    sample:
      'Dzień dobry, przepraszam, jesteśmy teraz w pociągu. Czy możemy ustalić inny termin? Jutro po południu będziemy w domu.',
    goal: 'Addresses the technician politely, explains the absence and suggests another time for a visit.',
    hint: bi(
      'Czy możemy ustalić…? Когда кто-нибудь будет дома?',
      'Czy możemy ustalić…? When will someone be home?'
    ),
    why: bi(
      'Inny termin — это другая дата или другой час. Чтобы мастер опять не приехал зря, назови удобное время.',
      'Inny termin means a different day or time. An explicit suggestion saves the technician another wasted trip.'
    ),
  },
  t01u5l1: {
    aim: 'chętnie bym…, ale',
    actor: 'teodor',
    title: bi('Один туннель из двух тысяч', 'One tunnel out of two thousand'),
    prompt: bi(
      'Теодор расстроился из-за отказа. Напиши, как хотелось бы посмотреть фотографии, и попроси прислать одну вместо встречи.',
      'Teodor is disappointed. Say in a message that you would love to see the photos and ask him to send one instead of meeting up.'
    ),
    sample:
      'Teodorze, chętnie byśmy obejrzeli zdjęcia, ale weekend już mamy zajęty. Wyślesz nam chociaż jedno? Najlepiej to z najdłuższym tunelem!',
    goal: 'Softens the refusal by expressing interest and asking Teodor to send a photo instead.',
    hint: bi(
      'Chętnie bym… подойдёт для одного человека. А если вас двое?',
      'Chętnie bym… works for one person. What if there are two of you?'
    ),
    why: bi(
      'Chętnie byśmy… звучит от лица нескольких человек. Просьба прислать снимок показывает интерес к увлечению Теодора.',
      'Chętnie byśmy… speaks for more than one person. Asking for a photo shows interest in Teodor’s hobby.'
    ),
  },
  t01u5l3: {
    aim: 'dzięki, że',
    actor: 'karolina',
    title: bi('Помощь на расстоянии', 'Helping from afar'),
    prompt: bi(
      'Каролина поняла, что утром ты не придёшь. Поблагодари её в сообщении и предложи, чем можешь помочь с ремонтом из дома.',
      'Karolina understands that you cannot come in the morning. Thank her in a message and offer a way to help with the renovation from home.'
    ),
    sample:
      'Karolino, dzięki, że rozumiesz. Mogę zamówić farbę z dostawą do domu. Jaki kolor wybierasz?',
    goal: 'Thanks Karolina for understanding and offers a practical way to help remotely with the painting.',
    hint: bi(
      'Dzięki, że… Что для ремонта можно заказать онлайн?',
      'Dzięki, że… What could you order online for the renovation?'
    ),
    why: bi(
      'Dzięki, że rozumiesz — дружеская благодарность. После неё особенно хорошо звучит конкретное предложение помощи.',
      'Dzięki, że rozumiesz is a friendly thank-you. It works well with a specific offer of help.'
    ),
  },
  t01u5l6: {
    aim: 'dzięki, że',
    actor: 'dzejson',
    title: bi('Барабанщик под окном', 'A drummer under the window'),
    twist: 'Orkiestra może poczekać, ale perkusista już stoi pod twoim oknem. Może zagrać solo?',
    glossary: {
      perkusista: bi('барабанщик', 'drummer'),
      'zagrać solo': bi('сыграть соло', 'play a solo'),
    },
    prompt: bi(
      'Поблагодари Джейсона за вопрос. Объясни, почему соло в шесть утра тоже не подходит, и предложи, когда играть.',
      'Thank Dzejson for asking. Explain why a solo at six in the morning is no better and suggest when to play.'
    ),
    sample:
      'Dzięki, że pytasz. Sąsiedzi jeszcze śpią, więc niech poczeka do południa i zagra z resztą orkiestry.',
    goal: 'Politely declines the early solo, explains why and offers a later time. Use the learner’s proposed time where available.',
    hint: bi(
      'Dzięki, że pytasz. Кто ещё спит за соседним окном?',
      'Dzięki, że pytasz. Who is still asleep next door?'
    ),
    why: bi(
      'Dzięki, że pytasz помогает начать отказ по-дружески. Niech poczeka означает «пусть подождёт».',
      'Dzięki, że pytasz starts a refusal on friendly terms. Niech poczeka means “let him wait”.'
    ),
  },
  t02u1l1: {
    aim: 'zanim',
    actor: 'szarlotka',
    title: bi('Записка на зеркале', 'A note on the mirror'),
    prompt: bi(
      'Шарлотка оставила зеркало у двери. Напиши для её помощников короткую инструкцию. Что проверить перед тем, как вешать зеркало, и почему?',
      'Szarlotka has left the mirror by the door. Write a short instruction for her helpers. What should they check before hanging the mirror, and why?'
    ),
    sample:
      'Zanim powiesicie lustro, sprawdźcie, czy ściana jest wystarczająco mocna. Lustro waży więcej niż ja!',
    goal: 'Gives the helpers a practical check to carry out before hanging the mirror and a reason. Any sensible precaution works.',
    hint: bi(
      'Теперь помощников несколько. Как изменится zanim powiesisz?',
      'There is more than one helper now. How does zanim powiesisz change?'
    ),
    why: bi(
      'Одному человеку скажи zanim powiesisz, а нескольким — zanim powiesicie. Та же разница между sprawdź и sprawdźcie.',
      'Say zanim powiesisz to one person and zanim powiesicie to a group. The same change turns sprawdź into sprawdźcie.'
    ),
  },
  t02u1l3: {
    aim: 'na wszelki wypadek',
    actor: 'dzejson',
    title: bi('Пока салон закрыт', 'While the salon is closed'),
    prompt: bi(
      'Джейсон уехал. Напиши соседке, что ему нужно было сделать перед отъездом, и на всякий случай попроси её всё проверить.',
      'Dzejson has left. Write to a neighbour about what he was supposed to do before leaving and ask her to check just in case.'
    ),
    sample:
      'Dzień dobry! Przed wyjazdem Dzejson miał zakręcić wodę. Czy mogłaby Pani na wszelki wypadek zajrzeć wieczorem do salonu?',
    goal: 'Mentions a precaution from the advice to Dzejson, if known, and politely asks a neighbour to check it.',
    hint: bi(
      'Dzejson miał… Чего ты ждёшь от соседки на всякий случай?',
      'Dzejson miał… What would you like the neighbour to do just in case?'
    ),
    why: bi(
      'Miał zakręcić значит, что он должен был закрыть кран. Поэтому и пригодится проверка na wszelki wypadek.',
      'Miał zakręcić means he was supposed to turn the tap off. That leaves a reason to check na wszelki wypadek.'
    ),
  },
  t02u1l6: {
    aim: 'zakręcić',
    actor: 'szarlotka',
    title: bi('Кран закрыт, вода течёт', 'The tap is off but the water keeps coming'),
    twist: 'Kran jest zakręcony, a woda dalej leci! Tylko że teraz z sufitu. Co robić?',
    glossary: { 'z sufitu': bi('с потолка', 'from the ceiling') },
    prompt: bi(
      'Дай Шарлотке новые инструкции. Скажи, кого предупредить первым и что попросить сделать.',
      'Give Szarlotka new instructions. Tell her whom to alert first and what to ask them to do.'
    ),
    sample:
      'Najpierw zadzwoń do sąsiada z góry i poproś, żeby zakręcił wodę. Potem powiadom administrację.',
    goal: 'Responds to water coming from the ceiling by naming someone to contact and an action to request. Other sensible plans are welcome.',
    hint: bi(
      'Откуда течёт вода? К кому обратиться со словами Proszę zakręcić…?',
      'Where is the water coming from? Who might need to hear Proszę zakręcić…?'
    ),
    why: bi(
      'В прямой просьбе к соседу скажи Proszę zakręcić wodę. Через Шарлотку та же просьба звучит как poproś, żeby zakręcił wodę.',
      'Ask the neighbour directly with Proszę zakręcić wodę. Ask through Szarlotka with poproś, żeby zakręcił wodę.'
    ),
  },
  t02u2l1: {
    aim: 'zepsuł mi się',
    actor: 'teodor',
    title: bi('Заявка в сервис', 'A service request'),
    prompt: bi(
      'Опиши ту же вещь в заявке на ремонт. Напиши, что с ней случилось, и спроси, можно ли её починить.',
      'Describe the same object in a repair request. Explain what went wrong and ask if it can be fixed.'
    ),
    sample:
      'Dzień dobry! Zepsuł mi się czajnik. Zamiast gotować wodę, świeci jak lampka. Czy można go naprawić?',
    goal: 'Names the object from the learner’s earlier answer when available, describes the fault and asks about repair.',
    hint: bi(
      'Сравни род слов czajnik и pralka. Zepsuł или zepsuła?',
      'Compare the gender of czajnik and pralka. Zepsuł or zepsuła?'
    ),
    why: bi(
      'Форма зависит от сломанной вещи. О чайнике скажи zepsuł mi się czajnik, о стиральной машине — zepsuła mi się pralka.',
      'The broken object determines the form. It is zepsuł mi się czajnik for a kettle and zepsuła mi się pralka for a washing machine.'
    ),
  },
  t02u2l3: {
    aim: 'przestać',
    actor: 'szarlotka',
    title: bi('Спасти мороженое', 'Save the ice cream'),
    prompt: bi(
      'Шарлотка несёт профессору мороженое. Предупреди её в сообщении, что случилось с холодильником, и предложи, где оставить десерт до ремонта.',
      'Szarlotka is bringing the professor ice cream. Text her about the fridge and suggest where to keep dessert until it is fixed.'
    ),
    sample:
      'Szarlotko, u profesora lodówka przestała chłodzić. Zostaw lody w mojej zamrażarce, dopóki nie przyjdzie fachowiec.',
    goal: 'Warns Szarlotka that the fridge is not cooling and suggests a sensible place for the ice cream.',
    hint: bi(
      'Lodówka przestała… Что должно происходить с продуктами внутри?',
      'Lodówka przestała… What should the appliance do to the food inside?'
    ),
    why: bi(
      'После przestała нужен инфинитив. Так получается przestała chłodzić — «перестала охлаждать».',
      'Przestała takes an infinitive. Przestała chłodzić means “stopped cooling”.'
    ),
  },
  t02u2l6: {
    aim: 'zgłosić usterkę',
    actor: 'rudek',
    title: bi('Темно или слишком светло?', 'Too dark or too bright?'),
    twist: 'Elektryk pyta, od kiedy na schodach jest ciemno. Co mam mu powiedzieć?',
    glossary: {
      'od kiedy': bi('с каких пор', 'since when'),
      'co mam mu powiedzieć': bi('что мне ему сказать', 'what should I tell him'),
    },
    prompt: bi(
      'Поправь пана Рудека. Повтори, о какой неисправности идёт речь в заявке, и уточни, сколько ночей это длится.',
      'Correct Pan Rudek. Explain which fault you reported and how many nights it has lasted.'
    ),
    sample:
      'Panie Rudku, na schodach jest za jasno! Zgłaszam, że światło nie gaśnie już trzecią noc.',
    goal: 'Clarifies that the light stays on rather than staying off and mentions the third night or three nights.',
    hint: bi(
      'Электрик перепутал świecić и gasnąć. Что именно перестала делать лампа?',
      'The electrician mixed up świecić and gasnąć. What exactly did the light stop doing?'
    ),
    why: bi(
      'Zgłaszam usterkę называет саму проблему. После zgłaszam, że… можно сразу описать, что происходит.',
      'Zgłaszam usterkę reports a fault. Zgłaszam, że… lets you describe exactly what is happening.'
    ),
  },
  t02u3l1: {
    aim: 'słychać',
    actor: 'dzejson',
    title: bi('Вопрос в домовом чате', 'A question for the building chat'),
    prompt: bi(
      'Напиши в общий чат, что слышно в пять утра и о чём ты предлагаешь договориться. Имя соседа не упоминай.',
      'Tell the building chat what you hear at five in the morning and suggest a shared rule. Leave the neighbour’s name out.'
    ),
    sample:
      'Dzień dobry! O piątej rano w całym domu słychać blender. Czy możemy się umówić, że z takimi hałasami poczekamy do ósmej?',
    goal: 'Describes the early blender noise without naming the neighbour and proposes a constructive arrangement.',
    hint: bi(
      'С чего начать, если важен звук, а не его хозяин? Попробуй Słychać…',
      'How could you start with the sound itself? Try Słychać…'
    ),
    why: bi(
      'Słychać blender описывает то, что слышат соседи. Так в чате проще обсудить время и обойтись без обвинений.',
      'Słychać blender describes what the neighbours hear. It invites a discussion about timing without blaming anyone.'
    ),
  },
  t02u3l3: {
    aim: 'czy mógłby pan',
    actor: 'rudek',
    title: bi('Записка у микрофона', 'A note by the microphone'),
    prompt: bi(
      'Пан Рудек снова задремал. Оставь ему записку с вежливой просьбой и объясни, когда можно вернуться к микрофону.',
      'Pan Rudek has dozed off again. Leave him a polite note and say when he can come back to the microphone.'
    ),
    sample:
      'Panie Rudku, czy mógłby Pan odpocząć w pokoju obok? Mikrofon łapie każdy dźwięk. Zapraszamy po nagraniu!',
    goal: 'Leaves a courteous note asking Rudek to move or stay quiet and explaining when he may return.',
    hint: bi(
      'Начни с Panie Rudku. Как в записке обратиться к нему на «вы»?',
      'Begin with Panie Rudku. How would you address him politely in a note?'
    ),
    why: bi(
      'В личной записке уважительное Pan пишут с большой буквы. Форма просьбы остаётся той же — czy mógłby Pan…?',
      'In a personal note, capitalise Pan as a sign of respect. The request keeps the same form, czy mógłby Pan…?'
    ),
  },
  t02u3l6: {
    aim: 'ciszej',
    actor: 'teodor',
    title: bi('Всего один гвоздь', 'Just one nail'),
    twist: 'Już odkładam dziurkacz. Teraz tylko wbiję w ścianę gwóźdź. Jeden!',
    glossary: {
      dziurkacz: bi('дырокол', 'hole punch'),
      wbiję: bi('забью', 'I’ll hammer in'),
      gwóźdź: bi('гвоздь', 'nail'),
    },
    prompt: bi(
      'Ответь Теодору. Объясни, почему даже один удар помешает, и предложи более тихое решение.',
      'Reply to Teodor. Explain why even one hammer blow will disturb you and suggest a quieter solution.'
    ),
    sample:
      'Teodorze, jeden głośny stuk obudzi dziecko. Da się to zrobić ciszej? Może na razie przykleisz kartkę taśmą?',
    goal: 'Explains why the hammer would still be disruptive and suggests a quieter alternative or a better time.',
    hint: bi(
      'Da się to zrobić…? Подумай, чем можно заменить гвоздь.',
      'Da się to zrobić…? Think of something to use instead of a nail.'
    ),
    why: bi(
      'Da się to zrobić ciszej? приглашает вместе поискать решение. Вопрос звучит мягче, чем приказ Ciszej!',
      'Da się to zrobić ciszej? invites the other person to find a solution with you. It sounds gentler than the command Ciszej!'
    ),
  },
  t02u4l1: {
    aim: 'czyja kolej',
    actor: 'szarlotka',
    title: bi('Эстафета в очереди', 'A relay in the queue'),
    prompt: bi(
      'Шарлотка вызвалась помочь. Напиши ей, кто сейчас стоит в очереди вместо пана Рудека и когда настанет её очередь.',
      'Szarlotka has offered to help. Text her who is holding Pan Rudek’s place and when her turn starts.'
    ),
    sample:
      'Szarlotko, teraz stoję za pana Rudka, a o wpół do szóstej twoja kolej. Potem znów przyjdzie pan Rudek.',
    goal: 'Names someone holding Rudek’s place and tells Szarlotka when to take over. Allow a plan consistent with an earlier refusal.',
    hint: bi(
      'Добавь к twoja kolej конкретный час или момент смены.',
      'Add a specific handover time or event to twoja kolej.'
    ),
    why: bi(
      'Стоять вместо кого-то — stać za kogoś. Za panem Rudkiem означало бы, что ты стоишь за ним в очереди.',
      'Stać za kogoś means standing in for someone. Za panem Rudkiem would place you behind him in the queue.'
    ),
  },
  t02u4l3: {
    aim: 'zamienić się',
    actor: 'dzejson',
    title: bi('Обмен в календаре', 'A swap in the diary'),
    prompt: bi(
      'Чтобы Джейсон ничего не перепутал, запиши в чат условия вашего обмена. Уточни, кто что сделает и к какому сроку.',
      'Put the terms of your swap in the chat so Dzejson does not get confused. Say who will do what and by when.'
    ),
    sample:
      'Dzejson, zamieńmy się na jeden dzień. Ja ostrzygę trzy osoby za ciebie, a ty do wieczora posprzątasz za mnie kuchnię. Zgoda?',
    goal: 'Puts a proposed exchange in writing, identifying both jobs and a deadline. Use the learner’s earlier swap if available.',
    hint: bi(
      'Начни с Zamieńmy się. Возьми по одному глаголу для ja и для ty.',
      'Start with Zamieńmy się. Choose one verb for ja and another for ty.'
    ),
    why: bi(
      'В обещании Ja zrobię…, a ty zrobisz… сразу видно, как распределились дела. Do wieczora задаёт срок.',
      'Ja zrobię…, a ty zrobisz… makes each person’s job clear. Do wieczora sets a deadline.'
    ),
  },
  t02u4l6: {
    aim: 'na zmianę',
    actor: 'professor',
    title: bi('Дежурство вдвоём', 'A watch for two'),
    twist:
      'Pan Rudek już zasnął i nie odbiera telefonu. Musimy sobie poradzić bez niego. Jak teraz podzielimy noc?',
    glossary: {
      'nie odbiera telefonu': bi('не берёт трубку', 'is not answering the phone'),
      'musimy sobie poradzić': bi('нам придётся справиться', 'we’ll have to manage'),
      podzielimy: bi('разделим', 'we’ll divide'),
    },
    prompt: bi(
      'Измени свой план. Скажи профессору, как будете дежурить вдвоём и что делать тому, кто увидит комету.',
      'Revise your plan. Tell the professor how the two of you will share the watch and what the person who spots the comet should do.'
    ),
    sample:
      'Panie profesorze, obserwujmy niebo na zmianę, po godzinie. Zacznę ja. Kto zobaczy kometę, ten obudzi resztę!',
    goal: 'Adapts the watch to two people, assigning turns and saying what to do when the comet appears.',
    hint: bi(
      'Na zmianę задаёт порядок. А как сказать, сколько длится каждая смена?',
      'Na zmianę sets up the turns. How can you say how long each turn lasts?'
    ),
    why: bi(
      'Po godzinie означает «по часу каждому». А kto…, ten… поручает дело тому, кто первым заметит комету.',
      'Po godzinie means an hour each. Kto…, ten… gives the job to whoever spots the comet first.'
    ),
  },
  t02u5l1: {
    aim: 'skoro…, to…',
    actor: 'rudek',
    title: bi('Письмо в прокат', 'Writing to the rental shop'),
    prompt: bi(
      'Напиши в прокат. Объясни, почему вы с паном Рудеком хотите вернуть байдарку, и спроси, как получить залог обратно.',
      'Write to the rental shop. Explain why you and Pan Rudek want to return the kayak and ask how to get the deposit back.'
    ),
    sample:
      'Dzień dobry! Skoro kajak należy do Państwa, to chcemy go oddać. Gdzie możemy go zostawić i jak odzyskać kaucję?',
    goal: 'Explains the reason for returning the kayak to the rental shop and asks about recovering the deposit.',
    hint: bi(
      'После skoro напиши, кому принадлежит байдарка. Какой вывод из этого следует?',
      'After skoro, name the owner of the kayak. What follows from that?'
    ),
    why: bi(
      'Skoro вводит известный факт, а to — вывод из него. Со стороны клиента вернуть себе залог — odzyskać kaucję.',
      'Skoro introduces an accepted fact and to signals the conclusion. A customer gets the deposit back with odzyskać kaucję.'
    ),
  },
  t02u5l3: {
    aim: 'powinien',
    actor: 'dzejson',
    title: bi('Правило для общего счёта', 'A rule for the shared bill'),
    prompt: bi(
      'Изложи в домовом чате своё мнение о расходах салона. Обоснуй его и предложи правило оплаты на следующий месяц.',
      'Write to the building chat about the salon’s electricity costs. Explain your view and propose a rule for next month’s bill.'
    ),
    sample:
      'Moim zdaniem nie powinniśmy dzielić całego rachunku po połowie. Skoro salon zużywa więcej prądu, to powinien za to dopłacić. Od przyszłego miesiąca proponuję osobny licznik.',
    goal: 'Writes a reasoned opinion about the salon’s share of the electricity bill and proposes a concrete rule for next month. Other fair solutions are valid.',
    hint: bi(
      'Начни с Moim zdaniem. Кто должен платить больше и по какой причине?',
      'Start with Moim zdaniem. Who should pay more, and why?'
    ),
    why: bi(
      'О салоне скажи salon powinien, а о своей группе — powinniśmy или powinnyśmy. Так видно, кто отвечает за решение.',
      'Use powinien for salon and powinniśmy or powinnyśmy for the group. The form tells readers who should act.'
    ),
  },
  t02u5l6: {
    aim: 'powinien',
    actor: 'rudek',
    title: bi('Тишина за полцены', 'Silence at half price'),
    twist:
      'Studio zmieniło zdanie. Zapłaci połowę, ale za to pozwoli nam mówić szeptem. Zgadzamy się?',
    glossary: {
      'zmieniło zdanie': bi('передумала', 'changed its mind'),
      'pozwoli nam': bi('позволит нам', 'will let us'),
      'zgadzamy się': bi('мы согласны', 'do we agree'),
    },
    prompt: bi(
      'Ответь пану Рудеку от лица соседей. Согласись или возрази, объясни почему и назови одно условие для студии.',
      'Answer Pan Rudek on behalf of the neighbours. Accept or object, give a reason and set one condition for the studio.'
    ),
    sample:
      'Panie Rudku, skoro mamy dostać tylko tysiąc, to studio powinno też skrócić zdjęcia o połowę. Wtedy się zgodzimy.',
    goal: 'Responds to the reduced offer, gives a reason and sets a practical condition for the film crew. Either accepting or rejecting is fine.',
    hint: bi(
      'Skoro studio płaci mniej, to… Чего теперь можно требовать взамен?',
      'Skoro studio płaci mniej, to… What could you ask for in return?'
    ),
    why: bi(
      'Studio среднего рода, поэтому studio powinno. O połowę говорит, на сколько сократят время, а po połowie делит что-то поровну.',
      'Studio is neuter, so it takes powinno. O połowę says by how much to cut the time, while po połowie divides something into two equal shares.'
    ),
  },
};

/** Main expression for each original finale, keyed by its lesson ID. */
export const aims: Record<string, string> = Object.fromEntries(
  Object.entries(scenes).map(([id, scene]) => [id, scene.aim])
);

/** Only the regular lessons have these endings. A replay may no longer carry its debut. */
export function continuation(lesson: Lesson): Lesson | undefined {
  if (!Object.hasOwn(scenes, lesson.id)) return;
  const { aim, actor, title, twist, glossary, prompt, sample, goal, hint, why } = scenes[lesson.id];
  const id = 'after-' + lesson.id;
  return {
    id,
    actor,
    title,
    kind: twist ? 'speaking' : 'writing',
    ...(glossary && { glossary }),
    goal: prompt,
    tasks: [
      {
        id: id + '.01',
        kind: twist ? 'respond' : 'write',
        actor,
        part: 'own',
        about: [aim],
        ...(twist && { byVoice: true, lines: [[actor, twist]] }),
        prompt,
        sample,
        goal,
        hint,
        why,
      },
    ],
  };
}
