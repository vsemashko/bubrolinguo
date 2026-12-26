import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'dodaj mnie do grupy': page(
    [
      'Prosisz kogoś, kto już jest w grupie, żeby dał ci dostęp do rozmowy.',
      'Так просят участника группы добавить вас в общий чат.',
      'You’re asking someone in a group to let you join the chat.',
    ],
    [
      [
        '*dodaj mnie do grupy* na czacie',
        'добавь меня в групповой чат',
        'add me to the group chat',
      ],
      [
        '*dodaj mnie do grupy* sąsiedzkiej',
        'добавь меня в соседскую группу',
        'add me to the neighbourhood group',
      ],
      ['*dodaj mnie do grupy* z pracy', 'добавь меня в рабочий чат', 'add me to the work chat'],
      [
        '*dodajcie mnie do grupy* biegowej',
        'добавьте меня в группу бегунов',
        'add me to the running group',
      ],
    ],
    [
      [
        '– Tam ustalacie termin? – Tak. – To *dodaj mnie do grupy*, proszę.',
        '– Вы там обсуждаете дату? – Да. – Тогда добавь меня в группу, пожалуйста.',
        '– Is that where you’re choosing a date? – Yes. – Could you add me to the group, then?',
      ],
      [
        'Kuba, mam nowy numer. *Dodaj mnie do grupy* jeszcze raz, proszę.',
        'Куба, у меня новый номер. Добавь меня в группу ещё раз, пожалуйста.',
        'Kuba, I’ve got a new number. Could you add me to the group again?',
      ],
      [
        '*Dodajcie mnie do grupy* organizatorów. Mogę zająć się muzyką.',
        'Добавьте меня в чат организаторов. Я могу заняться музыкой.',
        'Add me to the organisers’ group. I can sort out the music.',
      ],
    ],
    [
      [
        '*dodaj mnie do grupy*, jak możesz',
        'добавь меня в группу, если можешь',
        'add me to the group if you can',
      ],
      [
        'możesz *dodać mnie do grupy*?',
        'можешь добавить меня в группу?',
        'could you add me to the group?',
      ],
    ],
    [
      'Знакомому можно написать Dodaj mnie do grupy. С незнакомым администратором вежливее начать с Dzień dobry, czy mogę prosić o dodanie do grupy?',
      'Use this with a friend. A polite message to an admin you don’t know is Dzień dobry, czy mogę prosić o dodanie do grupy?',
    ]
  ),
  'ktoś wie, czy': page(
    [
      'Zadajesz całej grupie pytanie, na które można odpowiedzieć „tak” albo „nie”.',
      'Так обращаются ко всей группе с вопросом, на который можно ответить «да» или «нет».',
      'You’re asking the whole group a yes or no question.',
    ],
    [
      [
        '*ktoś wie, czy* to dziś?',
        'кто-нибудь знает, это сегодня?',
        'does anyone know if it’s today?',
      ],
      [
        '*ktoś wie, czy* są jeszcze miejsca?',
        'кто-нибудь знает, есть ли ещё места?',
        'does anyone know if there are any places left?',
      ],
      [
        '*ktoś może wie, czy* już otwarte?',
        'может, кто-нибудь знает, уже открыто?',
        'does anyone happen to know if it’s open yet?',
      ],
      [
        '*wie ktoś, czy* trzeba się zapisać?',
        'кто знает, нужно ли записываться?',
        'anyone know if we need to sign up?',
      ],
    ],
    [
      [
        '– *Ktoś wie, czy* dzisiaj odbierają szkło? – Nie, dopiero jutro.',
        '– Кто-нибудь знает, стекло сегодня вывозят? – Нет, только завтра.',
        '– Does anyone know if they’re collecting glass today? – No, not until tomorrow.',
      ],
      [
        'Hej, *ktoś wie, czy* w tej kawiarni można płacić kartą?',
        'Привет! Кто-нибудь знает, в этом кафе можно платить картой?',
        'Hi, does anyone know if this café takes cards?',
      ],
      [
        '*Ktoś wie, czy* na basenie nadal trzeba mieć czepek?',
        'Кто-нибудь знает, в бассейне всё ещё нужна шапочка?',
        'Does anyone know if you still need a swimming cap at the pool?',
      ],
    ],
    [
      [
        'słuchajcie, *ktoś wie, czy*…?',
        'слушайте, кто-нибудь знает…?',
        'hey, does anyone know if…?',
      ],
      ['*czy ktoś wie, czy*…?', 'кто-нибудь знает, … ли…?', 'does anyone know whether…?'],
    ],
    [
      'В чате часто сразу пишут Ktoś wie, czy…? В полном вопросе Czy ktoś wie, czy…? два czy уместны. Первое вводит вопрос, второе соответствует «ли».',
      'Chats often skip the first czy. In Czy ktoś wie, czy…? the first czy introduces the question and the second means “whether”.',
    ]
  ),
  'możecie kogoś polecić': page(
    [
      'Pytasz kilka osób, czy znają kogoś sprawdzonego do konkretnego zadania.',
      'Так просят участников чата посоветовать проверенного специалиста.',
      'You ask a group if they know someone reliable for a particular job.',
    ],
    [
      [
        '*możecie kogoś polecić* do przeprowadzki?',
        'можете кого-нибудь посоветовать для переезда?',
        'can you recommend someone to help with a move?',
      ],
      [
        '*możecie kogoś polecić* z okolicy?',
        'можете посоветовать кого-нибудь поблизости?',
        'can you recommend anyone local?',
      ],
      [
        '*polecicie kogoś* do malowania ścian?',
        'посоветуете кого-нибудь для покраски стен?',
        'can you recommend someone to paint the walls?',
      ],
      [
        '*możecie mi kogoś polecić* na jutro?',
        'можете мне кого-нибудь порекомендовать на завтра?',
        'can you recommend anyone for tomorrow?',
      ],
    ],
    [
      [
        '– Potrzebuję fotografa na ślub. *Możecie kogoś polecić*? – Zaraz podeślę ci dwa profile.',
        '– Нужен фотограф на свадьбу. Можете кого-нибудь посоветовать? – Сейчас пришлю два профиля.',
        '– I need a wedding photographer. Can you recommend anyone? – I’ll send you two profiles in a minute.',
      ],
      [
        'Kto u was naprawiał pralkę? *Możecie kogoś polecić*?',
        'Кто у вас чинил стиральную машину? Можете кого-нибудь порекомендовать?',
        'Who fixed your washing machine? Can you recommend anyone?',
      ],
      [
        'Szukamy opiekunki do kota na lipiec. *Polecicie kogoś*?',
        'Ищем того, кто присмотрит за котом в июле. Кого-нибудь посоветуете?',
        'We’re looking for a cat sitter for July. Any recommendations?',
      ],
    ],
    [
      [
        '*możecie kogoś polecić* z własnego doświadczenia?',
        'можете посоветовать кого-нибудь по личному опыту?',
        'can you recommend someone you’ve used yourself?',
      ],
      [
        '*kogo polecacie* w Krakowie?',
        'кого посоветуете в Кракове?',
        'who would you recommend in Kraków?',
      ],
    ],
    [
      'Możecie обращено к нескольким людям на «ты». В районной группе с незнакомыми людьми нейтрально звучит Czy ktoś może polecić dobrego elektryka?',
      'Możecie addresses several people informally. In a neighbourhood group, try Czy ktoś może polecić dobrego elektryka? to ask for a good electrician.',
    ]
  ),
  'wrzuć na grupę': page(
    [
      'Prosisz o wysłanie czegoś na wspólny czat, żeby wszyscy w grupie mogli to zobaczyć.',
      'Так просят отправить что-то в общий чат, чтобы это увидели все участники.',
      'You ask someone to post something in the group chat so everyone can see it.',
    ],
    [
      [
        '*wrzuć na grupę* plan zajęć',
        'скинь в общий чат расписание занятий',
        'post the timetable in the group chat',
      ],
      [
        '*wrzuć na grupę* zdjęcie',
        'скинь в чат группы фотографию',
        'share the photo in the group chat',
      ],
      [
        '*wrzuć to na grupę* rodziców',
        'скинь это в родительский чат',
        'put it in the parents’ chat',
      ],
      [
        '*wrzućcie na grupę* swoje pomysły',
        'скиньте свои идеи в общий чат',
        'share your ideas in the group chat',
      ],
    ],
    [
      [
        '– Mam listę rzeczy na biwak. – *Wrzuć na grupę*, każdy coś weźmie.',
        '– У меня есть список вещей для похода. – Скинь в общий чат, каждый что-нибудь возьмёт.',
        '– I’ve got a packing list for the camping trip. – Post it in the chat and we’ll each bring something.',
      ],
      [
        '*Wrzuć na grupę* numer sali, bo połowa roku stoi pod złą.',
        'Скинь в общий чат номер аудитории, а то полкурса стоит не у той двери.',
        'Post the room number in the group chat. Half the year is waiting outside the wrong room.',
      ],
      [
        'Daj spokój, po co dzwonić do każdego? *Wrzuć to na grupę*.',
        'Да ладно, зачем звонить каждому? Скинь это в общий чат.',
        'Oh, why ring everyone individually? Just put it in the group chat.',
      ],
    ],
    [
      [
        '*wrzuć na grupę*, jak znajdziesz',
        'как найдёшь, скинь в общий чат',
        'post it in the group chat when you find it',
      ],
      [
        '*wrzucę na grupę* po pracy',
        'скину в общий чат после работы',
        'I’ll post it in the group chat after work',
      ],
    ],
    [
      'Na grupę часто пишут в неформальной переписке. В рабочем сообщении подойдёт Proszę przesłać to wszystkim — «Перешлите это всем, пожалуйста».',
      'Na grupę is common in casual messages. For a more formal request, use Proszę przesłać to wszystkim, “Please forward it to everyone”.',
    ]
  ),
  'kto jest za': page(
    [
      'Pytasz, komu podoba się propozycja i kto chce ją poprzeć.',
      'Так спрашивают, кто поддерживает предложение.',
      'You’re asking who supports a suggestion.',
    ],
    [
      ['no to *kto jest za*?', 'ну так кто за?', 'so who’s in favour?'],
      [
        '*kto jest za* zmianą godziny?',
        'кто за то, чтобы изменить время?',
        'who’s in favour of changing the time?',
      ],
      ['*kto z was jest za*?', 'кто из вас за?', 'which of you are in favour?'],
      ['*kto za* pizzą?', 'кто за пиццу?', 'who’s up for pizza?'],
    ],
    [
      [
        '– Może złożymy się na bilet na koncert dla Oli? *Kto jest za*? – Ja!',
        '– Может, скинемся Оле на билет на концерт? Кто за? – Я!',
        '– Shall we chip in for a concert ticket for Ola? Who’s in favour? – I am!',
      ],
      [
        '*Kto jest za* tym, żeby w piątek skończyć wcześniej?',
        'Кто за то, чтобы в пятницу закончить пораньше?',
        'Who’s in favour of finishing early on Friday?',
      ],
      [
        'Robimy zakupy razem? *Kto jest za*, niech da znać do wieczora.',
        'Покупаем всё вместе? Кто за, отпишитесь до вечера.',
        'Shall we do the shopping together? Let me know by this evening if you’re in favour.',
      ],
    ],
    [
      ['*kto jest za*, a kto przeciw?', 'кто за, а кто против?', 'who’s for it and who’s against?'],
      ['*kto jest za*, ręka w górę!', 'кто за, поднимите руку!', 'hands up if you’re in favour!'],
    ],
    [
      'Короткие ответы в чате — Ja! или Jestem za! Если сказать, за что именно, после za нужен творительный падеж. Jestem za sobotą — «Я за субботу».',
      'Reply with Ja! or Jestem za! To name your choice, use the instrumental after za. Jestem za sobotą means “I vote for Saturday”.',
    ]
  ),
  'zróbmy ankietę': page(
    [
      'Proponujesz, żeby zamiast czytać dziesiątki odpowiedzi, dać grupie kilka opcji do wyboru.',
      'Так предлагают устроить голосование в чате и собрать ответы в одном месте.',
      'You suggest giving the group a few options to vote on so all the replies are in one place.',
    ],
    [
      [
        '*zróbmy ankietę* na czacie',
        'давайте проведём опрос в чате',
        'let’s run a poll in the chat',
      ],
      ['*zróbmy ankietę* wśród rodziców', 'давайте опросим родителей', 'let’s poll the parents'],
      ['*zróbmy krótką ankietę*', 'давайте устроим короткий опрос', 'let’s run a quick poll'],
      [
        '*zróbmy ankietę* z dwiema opcjami',
        'давайте устроим опрос с двумя вариантами',
        'let’s make it a poll with two options',
      ],
    ],
    [
      [
        '– Morze czy góry? – *Zróbmy ankietę*. Ja już wiem, na co głosuję.',
        '– Море или горы? – Давайте устроим опрос. Я уже знаю, за что проголосую.',
        '– The seaside or the mountains? – Let’s have a poll. I already know which I’m voting for.',
      ],
      [
        '*Zróbmy ankietę* i zamówmy tyle koszulek, ile osób się zgłosi.',
        'Давайте проведём опрос и закажем столько футболок, сколько будет желающих.',
        'Let’s run a poll and order a T-shirt for everyone who signs up.',
      ],
      [
        '– Kto chce grać w niedzielę? – Może *zrobimy ankietę* z godzinami?',
        '– Кто хочет играть в воскресенье? – Может, устроим голосование по времени?',
        '– Who wants to play on Sunday? – Shall we run a poll with different times?',
      ],
    ],
    [
      [
        '*zróbmy ankietę* i zagłosujmy',
        'давайте создадим опрос и проголосуем',
        'let’s set up a poll and vote',
      ],
      [
        '*zrobisz ankietę* na jutro?',
        'создашь опрос на завтра?',
        'can you put together a poll for tomorrow?',
      ],
    ],
    [
      'Zróbmy — «давайте сделаем вместе». Если хочется попросить кого-то одного создать опрос, напишите Zrobisz ankietę?',
      'Zróbmy means “let’s do it”. To ask one person to set up the poll, try Zrobisz ankietę?',
    ]
  ),
  'przypnij wiadomość': page(
    [
      'Prosisz, żeby ważna wiadomość była zawsze pod ręką, nawet gdy pojawią się kolejne wpisy.',
      'Так просят закрепить сообщение в чате, чтобы потом его легко было найти.',
      'You ask someone to keep a message easy to find even when more messages come in.',
    ],
    [
      [
        '*przypnij wiadomość* z kodem',
        'закрепи сообщение с кодом',
        'pin the message with the code',
      ],
      [
        '*przypnij tę wiadomość* na górze',
        'закрепи это сообщение вверху',
        'pin this message at the top',
      ],
      [
        '*przypnij wiadomość* o zmianie sali',
        'закрепи сообщение о смене аудитории',
        'pin the message about the room change',
      ],
      [
        '*przypnijcie wiadomość* z planem',
        'закрепите сообщение с планом',
        'pin the message with the plan',
      ],
    ],
    [
      [
        '– Znowu ktoś pyta, o której zbiórka. – To *przypnij wiadomość* od trenerki.',
        '– Опять кто-то спрашивает, во сколько сбор. – Так закрепи сообщение от тренера.',
        '– Someone’s asking about the meeting time again. – Pin the coach’s message, then.',
      ],
      [
        '*Przypnij wiadomość* z listą zakupów, bo ciągle jej szukam.',
        'Закрепи сообщение со списком покупок, я его постоянно ищу.',
        'Pin the shopping list message. I keep having to look for it.',
      ],
      [
        '– Mogę *przypiąć tę wiadomość*? – Tak, niech nowi też ją zobaczą.',
        '– Можно закрепить это сообщение? – Да, пусть и новенькие его увидят.',
        '– Can I pin this message? – Yes, then the new members will see it too.',
      ],
    ],
    [
      ['możesz *przypiąć wiadomość*?', 'можешь закрепить сообщение?', 'could you pin the message?'],
      [
        '*przypnij wiadomość* na czas wyjazdu',
        'закрепи сообщение на время поездки',
        'pin the message for the duration of the trip',
      ],
    ],
    [
      'В чате przypiąć значит «закрепить». Обратное действие — odpiąć wiadomość. Само сообщение при этом остаётся в переписке.',
      'In a chat przypiąć means “pin”. Odpiąć wiadomość means “unpin the message”. It stays in the conversation.',
    ]
  ),
  'podeślijcie zdjęcia': page(
    [
      'Prosisz znajomych z grupy, żeby przesłali zdjęcia, które mają u siebie.',
      'Неформальная просьба к нескольким людям прислать фотографии.',
      'A casual request to several people to send over their photos.',
    ],
    [
      [
        '*podeślijcie zdjęcia* z grilla',
        'скиньте фотографии с пикника',
        'send over the photos from the barbecue',
      ],
      [
        '*podeślijcie mi zdjęcia* notatek',
        'скиньте мне фото конспектов',
        'send me pictures of your notes',
      ],
      [
        '*podeślijcie zdjęcia* w dobrej jakości',
        'пришлите фотографии в хорошем качестве',
        'send the photos in high quality',
      ],
      ['*podeślijcie fotki* na czat', 'скиньте фотки в чат', 'send the pics to the chat'],
    ],
    [
      [
        '– *Podeślijcie zdjęcia* z wycieczki. – Mam tylko jedno, reszta jest rozmazana.',
        '– Скиньте фотографии с экскурсии. – У меня только одна, остальные смазаны.',
        '– Send over the photos from the trip. – I’ve only got one. The rest are blurry.',
      ],
      [
        'Robię album dla babci. *Podeślijcie zdjęcia*, na których jest z wnukami.',
        'Делаю альбом для бабушки. Пришлите фотографии, где она с внуками.',
        'I’m making an album for Gran. Send me photos of her with the grandchildren.',
      ],
      [
        '– Mamy film i kilka fotek. – Na razie *podeślijcie zdjęcia*, film obejrzę w domu.',
        '– У нас есть видео и несколько фоток. – Пока скиньте фото, видео посмотрю дома.',
        '– We’ve got a video and a few pics. – Send the photos for now. I’ll watch the video at home.',
      ],
    ],
    [
      [
        '*podeślijcie zdjęcia*, jak będziecie mieli chwilę',
        'скиньте фотографии, когда будет минутка',
        'send over the photos when you have a moment',
      ],
      ['*podeślij zdjęcie* na maila', 'пришли фото на почту', 'email me the photo'],
    ],
    [
      'Podeślij — к одному человеку на «ты», podeślijcie — к нескольким знакомым. В деловом письме подойдёт Proszę o przesłanie zdjęć.',
      'Use podeślij for one friend and podeślijcie for several. A more formal email could say Proszę o przesłanie zdjęć.',
    ]
  ),
  'bez spamu, proszę': page(
    [
      'Prosisz, żeby nikt nie wysyłał niechcianych reklam ani wielu takich samych wiadomości.',
      'Так просят не засорять чат рекламой или повторяющимися сообщениями.',
      'You ask people to keep unwanted adverts and repeated messages out of the chat.',
    ],
    [
      [
        '*bez spamu, proszę*, to ważne',
        'без спама, пожалуйста, это важно',
        'no spam, please, it’s important',
      ],
      ['tylko ogłoszenia, *bez spamu*', 'только объявления, без спама', 'notices only, no spam'],
      [
        '*proszę bez spamu* w komentarzach',
        'просьба не спамить в комментариях',
        'please keep the comments free of spam',
      ],
      ['*bez spamu* i reklam', 'без спама и рекламы', 'no spam or adverts'],
    ],
    [
      [
        '– Mogę tu codziennie wrzucać ofertę? – *Bez spamu, proszę*. Raz wystarczy.',
        '– Можно каждый день выкладывать сюда предложение? – Без спама, пожалуйста. Одного раза хватит.',
        '– Can I post my offer here every day? – No spam, please. Once is enough.',
      ],
      [
        'Hej, *bez spamu, proszę*. Przez te linki nie widzę, o której jest trening.',
        'Ребята, без спама, пожалуйста. Из-за этих ссылок не вижу, во сколько тренировка.',
        'Hi everyone, no spam, please. I can’t find the training time among all those links.',
      ],
      [
        'Czytam zasady grupy. Pierwszy punkt to „*Bez spamu, proszę*”.',
        'Читаю правила группы. Первый пункт — «Без спама, пожалуйста».',
        'I’m reading the group rules. The first one is “No spam, please”.',
      ],
    ],
    [
      [
        '*bez spamu, proszę*, i bez łańcuszków',
        'пожалуйста, без спама и писем счастья',
        'no spam or chain messages, please',
      ],
      ['w tej grupie *bez spamu*', 'в этой группе без спама', 'no spam in this group'],
    ],
    [
      'Короткое Bez spamu! звучит как замечание модератора. Если проблема в рекламе, мягче написать Proszę nie wrzucać tu reklam.',
      'A bare Bez spamu! sounds like a warning from a moderator. If it’s about adverts, a gentler option is Proszę nie wrzucać tu reklam.',
    ]
  ),
  'wyciszam czat': page(
    [
      'Wyłączasz powiadomienia z rozmowy, ale nadal możesz czytać wiadomości.',
      'Вы отключаете уведомления и остаётесь в чате. Новые сообщения можно прочитать позже.',
      'You’re turning off notifications for a conversation. You can still read new messages later.',
    ],
    [
      [
        '*wyciszam czat* na noc',
        'отключаю уведомления в чате на ночь',
        'I’m muting the chat for the night',
      ],
      [
        '*wyciszam czat* do poniedziałku',
        'отключаю уведомления в чате до понедельника',
        'I’m muting the chat until Monday',
      ],
      [
        'na chwilę *wyciszam czat*',
        'ненадолго отключаю уведомления в чате',
        'I’m muting the chat for a bit',
      ],
      [
        '*wyciszam grupę* na czas zajęć',
        'отключаю уведомления группы на время занятия',
        'I’m muting the group during class',
      ],
    ],
    [
      [
        '– Czemu nie odpisujesz? – Na czas spotkań *wyciszam czat*.',
        '– Почему не отвечаешь? – Я отключаю уведомления в чате на время встреч.',
        '– Why aren’t you replying? – I mute the chat during meetings.',
      ],
      [
        '*Wyciszam czat* na weekend. W pilnych sprawach dzwońcie.',
        'Отключаю уведомления в чате на выходные. По срочным вопросам звоните.',
        'I’m muting the chat for the weekend. Ring me if it’s urgent.',
      ],
      [
        'Po setnym zdjęciu tego samego kota postanowiłem *wyciszyć czat*.',
        'После сотой фотографии одного и того же кота я решил отключить уведомления в чате.',
        'After the hundredth photo of the same cat, I decided to mute the chat.',
      ],
    ],
    [
      [
        '*wyciszam ten czat* i wracam do pracy',
        'отключаю уведомления этого чата и возвращаюсь к работе',
        'I’m muting this chat and getting back to work',
      ],
      ['jak *wyciszyć czat*?', 'как отключить уведомления в чате?', 'how do I mute the chat?'],
    ],
    [
      'Wyciszam czat значит, что вы всё ещё в группе. Если хотите сказать, что покидаете её, напишите Wychodzę z grupy.',
      'Wyciszam czat means you’re staying in the group. To tell people you’re leaving it, say Wychodzę z grupy.',
    ]
  ),
  podbijam: page(
    [
      'Dodajesz krótki komentarz pod starszym wpisem, żeby inni znów go zauważyli.',
      'Так пишут под старым сообщением, чтобы снова привлечь к нему внимание.',
      'You leave a short comment on an older post to draw attention to it again.',
    ],
    [
      ['*podbijam* temat', 'поднимаю тему', 'bumping the topic'],
      ['*podbijam* pytanie', 'поднимаю вопрос ещё раз', 'bumping the question'],
      [
        '*podbijam* dla zasięgu',
        'подниму, чтобы больше людей увидели',
        'bumping this so more people see it',
      ],
      ['*podbijam* wątek', 'поднимаю ветку обсуждения', 'bumping the thread'],
    ],
    [
      [
        '– *Podbijam*. Nadal szukasz kluczy? – Już się znalazły, dzięki!',
        '– Подниму тему. Ещё ищешь ключи? – Уже нашлись, спасибо!',
        '– Bumping this. Still looking for your keys? – Found them, thanks!',
      ],
      [
        '*Podbijam* pytanie o zajęcia w ferie. Ktoś już coś wie?',
        'Поднимаю вопрос о занятиях на каникулах. Кто-нибудь уже что-нибудь знает?',
        'Bumping the question about classes over the winter break. Any news yet?',
      ],
      [
        '*Podbijam*, bo do końca zbiórki zostały dwa dni.',
        'Подниму пост, до конца сбора осталось два дня.',
        'Bumping this as the fundraiser ends in two days.',
      ],
    ],
    [
      ['*podbijam*, też szukam', 'подниму тему, тоже ищу', 'bumping this, I’m looking too'],
      ['jeszcze raz *podbijam*', 'подниму ещё раз', 'bumping this again'],
    ],
    [
      'Под старым постом Podbijam значит «поднимаю тему». В ответ на чьё-то мнение может означать «поддерживаю». В письме коллеге лучше написать Wracam do pytania o…',
      'Under an old post it means “bumping this”. As a reaction to an opinion it can mean “I agree”. In a work email try Wracam do pytania o…',
    ]
  ),
  'oznacz mnie': page(
    [
      'Prosisz, żeby ktoś dodał do zdjęcia lub wpisu odnośnik do twojego profilu.',
      'Так просят отметить свой профиль на фотографии или в публикации.',
      'You ask someone to link your profile to a photo or post by tagging you.',
    ],
    [
      ['*oznacz mnie* na zdjęciu', 'отметь меня на фото', 'tag me in the photo'],
      ['*oznacz mnie* w komentarzu', 'отметь меня в комментарии', 'tag me in a comment'],
      ['*oznacz mnie* w relacji', 'отметь меня в сторис', 'tag me in your story'],
      ['*oznacz mnie* pod postem', 'отметь меня под постом', 'tag me under the post'],
    ],
    [
      [
        '– Gdzie jesteś na tym zdjęciu? – Stoję obok Ani, w czerwonej kurtce. *Oznacz mnie*, proszę.',
        '– Где ты на этом фото? – Стою рядом с Аней, в красной куртке. Отметь меня, пожалуйста.',
        '– Where are you in this photo? – I’m next to Ania, wearing a red jacket. Please tag me.',
      ],
      [
        'Jeśli zobaczysz ogłoszenie o wolnym pokoju, *oznacz mnie* w komentarzu.',
        'Если увидишь объявление о свободной комнате, отметь меня в комментарии.',
        'If you see an advert for a room, tag me in a comment.',
      ],
      [
        '– Podoba mi się to zdjęcie, ale proszę, *nie oznaczaj mnie*. – Jasne.',
        '– Мне нравится это фото, только, пожалуйста, не отмечай меня. – Конечно.',
        '– I like this photo, but please don’t tag me. – Of course.',
      ],
    ],
    [
      ['tylko *oznacz mnie* też', 'только меня тоже отметь', 'just make sure you tag me too'],
      ['możesz *mnie oznaczyć*?', 'можешь меня отметить?', 'can you tag me?'],
    ],
    [
      'Об отметке на фото говорят na zdjęciu, а в публикации — w poście. Чтобы вежливо отказаться от отметки, скажите Proszę mnie nie oznaczać.',
      'Use na zdjęciu for a photo and w poście for a post. Proszę mnie nie oznaczać politely asks people not to tag you.',
    ]
  ),
  'daj lajka': page(
    [
      'Prosisz kogoś, żeby kliknął „Lubię to” pod zdjęciem, filmem lub wpisem.',
      'Так просят поставить лайк фотографии, ролику или публикации.',
      'You’re asking someone to click “Like” on a photo, video or post.',
    ],
    [
      ['*daj lajka* pod filmem', 'поставь лайк под видео', 'give the video a like'],
      ['*daj lajka* pod postem', 'лайкни пост', 'give the post a like'],
      ['*daj mi lajka*', 'поставь мне лайк', 'give me a like'],
      ['*dajcie lajka* naszej ekipie', 'поставьте лайк нашей команде', 'give our team a like'],
    ],
    [
      [
        '– Jak zagłosować na twoje zdjęcie? – Po prostu *daj lajka*.',
        '– Как проголосовать за твоё фото? – Просто поставь лайк.',
        '– How do I vote for your photo? – Just give it a like.',
      ],
      [
        'Jeśli przepis się sprawdził, *daj lajka* i pochwal się zdjęciem ciasta.',
        'Если пирог получился, поставь лайк и похвастайся фотографией.',
        'If the recipe worked for you, give it a like and show us your cake.',
      ],
      [
        '– Ja już *dałam lajka*. – To dlatego mamy aż dwa!',
        '– Я уже поставила лайк. – Вот почему у нас их целых два!',
        '– I’ve already given it a like. – So that’s why we’ve got two!',
      ],
    ],
    [
      [
        '*daj lajka*, jeśli się zgadzasz',
        'поставь лайк в знак согласия',
        'give it a like if you agree',
      ],
      [
        '*zostaw lajka* i komentarz',
        'поставь лайк и оставь комментарий',
        'leave a like and a comment',
      ],
    ],
    [
      'В разговорной речи английское like стало польским lajk. После daj обычно пишут lajka. Нейтральная просьба — Polub ten post.',
      'The Polish spelling is lajk. After daj you’ll usually see lajka. Polub ten post is a more neutral way to ask someone to like a post.',
    ]
  ),
  'link w komentarzu': page(
    [
      'Dajesz znać, że adres strony jest pod wpisem, w jednej z odpowiedzi.',
      'Так подсказывают, что ссылку нужно искать среди комментариев к посту.',
      'You’re telling people that the web address is in a comment below the post.',
    ],
    [
      [
        '*link w komentarzu* pod zdjęciem',
        'ссылка в комментарии под фото',
        'link in the comments under the photo',
      ],
      ['*link w pierwszym komentarzu*', 'ссылка в первом комментарии', 'link in the first comment'],
      [
        '*link w przypiętym komentarzu*',
        'ссылка в закреплённом комментарии',
        'link in the pinned comment',
      ],
      ['*link w komentarzach*', 'ссылка в комментариях', 'link in the comments'],
    ],
    [
      [
        '– Gdzie kupię bilety? – *Link w komentarzu*, tuż pod plakatem.',
        '– Где купить билеты? – Ссылка в комментарии прямо под афишей.',
        '– Where can I buy tickets? – There’s a link in the comments just under the poster.',
      ],
      [
        'Cały wywiad już na naszym kanale. *Link w komentarzu*.',
        'Полное интервью уже на нашем канале. Ссылка в комментарии.',
        'The full interview is up on our channel. Link in the comments.',
      ],
      [
        '– Nie widzę adresu strony. – Zostawiłam *link w komentarzu* pod twoim pytaniem.',
        '– Не вижу адреса сайта. – Я оставила ссылку в комментарии под твоим вопросом.',
        '– I can’t see the website address. – I left a link in a comment under your question.',
      ],
    ],
    [
      ['*link w komentarzu* poniżej', 'ссылка в комментарии ниже', 'link in the comment below'],
      [
        '*link do zapisów w komentarzu*',
        'ссылка для записи в комментарии',
        'sign-up link in the comments',
      ],
    ],
    [
      'В подписи к посту часто опускают jest. Полная фраза Link jest w komentarzu. Вариант w komentarzach означает «в комментариях».',
      'Post captions often leave out jest. The full sentence is Link jest w komentarzu. W komentarzach is the plural, “in the comments”.',
    ]
  ),
  'wrzucę to na relację': page(
    [
      'Zapowiadasz, że pokażesz zdjęcie lub krótki film w swojej relacji w mediach społecznościowych.',
      'Так говорят о планах выложить фото или короткое видео в сторис.',
      'You’re saying you plan to put a photo or video on your social media story.',
    ],
    [
      [
        'zaraz *wrzucę to na relację*',
        'сейчас выложу это в сторис',
        'I’ll put this on my story in a moment',
      ],
      [
        '*wrzucę to na relację* wieczorem',
        'вечером выложу это в сторис',
        'I’ll put this on my story tonight',
      ],
      ['może *wrzucę to na relację*', 'может, выложу это в сторис', 'I might put this on my story'],
      [
        '*wrzucę to do relacji* po meczu',
        'выложу это в сторис после матча',
        'I’ll add this to my story after the match',
      ],
    ],
    [
      [
        '– Nagrałaś, jak pies tańczy? – Tak, *wrzucę to na relację*!',
        '– Удалось снять, как танцует пёс? – Да, выложу это в сторис!',
        '– Did you film the dog dancing? – Yes, I’ll put it on my story!',
      ],
      [
        'Najpierw zapytam ekipę, czy mogę. Potem *wrzucę to na relację*.',
        'Сначала спрошу у ребят, можно ли. Потом выложу это в сторис.',
        'I’ll ask everyone first. Then I’ll put it on my story.',
      ],
      [
        '– *Wrzucę to na relację*, ale bez dźwięku. – Dzięki, strasznie tam fałszuję.',
        '– Выложу это в сторис, но без звука. – Спасибо, я там жутко фальшивлю.',
        '– I’ll put it on my story, but without sound. – Thanks, I’m singing terribly out of tune.',
      ],
    ],
    [
      [
        '*wrzucę to na relację* i cię oznaczę',
        'выложу это в сторис и отмечу тебя',
        'I’ll put this on my story and tag you',
      ],
      [
        'mogę *wrzucić to na relację*?',
        'можно я выложу это в сторис?',
        'can I put this on my story?',
      ],
    ],
    [
      'В соцсетях relacja — это сторис. Среди друзей пишут wrzucę na relację, а нейтральнее звучит dodam do relacji.',
      'On social media relacja means “story”. Wrzucę na relację is casual. Dodam do relacji is a more neutral alternative.',
    ]
  ),
  'zostaw komentarz': page(
    [
      'Zapraszasz kogoś do napisania kilku słów pod wpisem, zdjęciem albo filmem.',
      'Так предлагают откликнуться на пост, фото или видео в комментариях.',
      'You invite someone to write a few words below a post, photo or video.',
    ],
    [
      [
        '*zostaw komentarz* pod wpisem',
        'оставь комментарий под постом',
        'leave a comment on the post',
      ],
      [
        '*zostaw komentarz* z pytaniem',
        'задай вопрос в комментарии',
        'leave a comment with your question',
      ],
      ['*zostaw krótki komentarz*', 'оставь короткий комментарий', 'leave a short comment'],
      [
        '*zostawcie komentarz* pod zdjęciem',
        'оставьте комментарий под фото',
        'leave a comment below the photo',
      ],
    ],
    [
      [
        '– Mam inne zdanie. – To *zostaw komentarz*, chętnie o tym pogadam.',
        '– У меня другое мнение. – Тогда оставь комментарий, с удовольствием это обсужу.',
        '– I see it differently. – Leave a comment, I’d love to discuss it.',
      ],
      [
        'Jeśli poznajesz tę ulicę w Gdańsku, *zostaw komentarz* z jej nazwą.',
        'Если узнаёшь эту улицу в Гданьске, напиши её название в комментарии.',
        'If you recognise this street in Gdańsk, leave a comment with its name.',
      ],
      [
        '– Gdzie mogę *zostawić komentarz*? – Przewiń stronę do końca.',
        '– Где можно оставить комментарий? – Прокрути страницу до конца.',
        '– Where can I leave a comment? – Scroll to the bottom of the page.',
      ],
    ],
    [
      [
        '*zostaw komentarz* i daj znać, co myślisz',
        'оставь комментарий и поделись своим мнением',
        'leave a comment and tell us what you think',
      ],
      ['*dodaj komentarz* do zdjęcia', 'добавь комментарий к фото', 'add a comment to the photo'],
    ],
    [
      'Zostaw komentarz часто звучит в конце ролика. Написать ответ в комментариях просят и короче — Napisz w komentarzu.',
      'You’ll often hear this at the end of a video. Napisz w komentarzu is another way to ask for a reply in the comments.',
    ]
  ),
  'trzymajmy się tematu': page(
    [
      'Proponujesz, żeby wrócić do głównej sprawy, bo rozmowa zeszła na coś innego.',
      'Так просят участников обсуждения вернуться к главному вопросу.',
      'You ask everyone to stay on the main subject because the conversation has drifted.',
    ],
    [
      [
        '*trzymajmy się tematu*, proszę',
        'давайте придерживаться темы, пожалуйста',
        'let’s stay on topic, please',
      ],
      ['może *trzymajmy się tematu*?', 'может, вернёмся к теме?', 'shall we stick to the topic?'],
      [
        '*trzymajmy się tematu* spotkania',
        'давайте придерживаться темы встречи',
        'let’s stick to the subject of the meeting',
      ],
      [
        '*trzymajmy się jednego tematu*',
        'давайте обсуждать что-то одно',
        'let’s stick to one topic',
      ],
    ],
    [
      [
        '– A kto znowu zajął moje miejsce parkingowe? – *Trzymajmy się tematu*, rozmawiamy o windzie.',
        '– А кто опять занял моё парковочное место? – Давайте не отклоняться от темы, мы обсуждаем лифт.',
        '– Who took my parking space again? – Let’s stay on topic. We’re talking about the lift.',
      ],
      [
        '*Trzymajmy się tematu*. Na ogłoszenia mamy osobny czat.',
        'Давайте придерживаться темы. Для объявлений у нас отдельный чат.',
        'Let’s stay on topic. We’ve got a separate chat for announcements.',
      ],
      [
        '– Pogadamy też o wakacjach? – Jasne, ale teraz *trzymajmy się tematu*.',
        '– Про каникулы тоже поговорим? – Конечно, но сейчас давайте придерживаться темы.',
        '– Can we talk about the holidays too? – Sure, but let’s stay on topic for now.',
      ],
    ],
    [
      [
        '*trzymajmy się tematu* w komentarzach',
        'давайте писать комментарии по теме',
        'let’s keep the comments on topic',
      ],
      [
        'proszę, *trzymajmy się tematu* dyskusji',
        'прошу не отходить от темы обсуждения',
        'please, let’s stick to the point of the discussion',
      ],
    ],
    [
      'Окончание -my включает в просьбу и самого автора. Trzymajcie się tematu, обращённое только к остальным, звучит строже.',
      'The ending -my includes the writer in the request. Trzymajcie się tematu addresses the others directly and sounds firmer.',
    ]
  ),
  'podaj dalej': page(
    [
      'Prosisz kogoś, żeby przekazał innym informację, którą właśnie dostał.',
      'Так просят передать полученную новость другим людям.',
      'You’re asking someone to pass the news on to others.',
    ],
    [
      ['*podaj dalej* tę wiadomość', 'передай это сообщение дальше', 'pass this message on'],
      ['*podaj dalej*, jeśli możesz', 'если можешь, передай дальше', 'pass it on if you can'],
      [
        '*podajcie dalej* w klasie',
        'передайте остальным в классе',
        'pass it on to the rest of the class',
      ],
      ['proszę, *podaj to dalej*', 'пожалуйста, передай это дальше', 'please pass it on'],
    ],
    [
      [
        '– Lekcje jutro od dziewiątej. *Podaj dalej*! – Dobra, napiszę do reszty.',
        '– Завтра уроки с девяти. Передай дальше! – Ладно, напишу остальным.',
        '– Lessons start at nine tomorrow. Pass it on! – OK, I’ll message the others.',
      ],
      [
        'Znaleźliśmy obrączkę przy placu zabaw. *Podajcie dalej*, może ktoś jej szuka.',
        'Мы нашли обручальное кольцо у детской площадки. Передайте дальше, может, кто-то его ищет.',
        'We found a wedding ring by the playground. Please spread the word in case someone’s looking for it.',
      ],
      [
        '– Czy mogę to *podać dalej*? – Tak, tylko bez mojego numeru.',
        '– Можно переслать это дальше? – Да, только без моего номера.',
        '– Can I pass this on? – Yes, just leave out my number.',
      ],
    ],
    [
      ['przeczytaj i *podaj dalej*', 'прочитай и передай дальше', 'read it and pass it on'],
      ['*przekaż dalej* znajomym', 'передай друзьям', 'pass it on to friends'],
    ],
    [
      'Подходит и для устной просьбы, и для чата. Если нужно именно переслать сообщение, можно уточнить Prześlij im tę wiadomość.',
      'This works in speech and in a chat. To ask for the actual message to be forwarded, say Prześlij im tę wiadomość.',
    ]
  ),
  'zostaw serduszko': page(
    [
      'Prosisz kogoś, żeby zareagował na wpis lub wiadomość symbolem serca.',
      'Так просят поставить реакцию в виде сердечка под постом или сообщением.',
      'You’re asking someone to react to a post or message with a heart.',
    ],
    [
      [
        '*zostaw serduszko* pod zdjęciem',
        'поставь сердечко под фотографией',
        'leave a heart under the photo',
      ],
      [
        '*zostaw serduszko* przy wiadomości',
        'поставь сердечко на сообщение',
        'react to the message with a heart',
      ],
      ['*zostaw czerwone serduszko*', 'поставь красное сердечко', 'leave a red heart'],
      [
        '*zostawcie serduszko* na znak zgody',
        'поставьте сердечко в знак согласия',
        'leave a heart if you agree',
      ],
    ],
    [
      [
        '– Mam napisać, że będę? – Wystarczy, że *zostawisz serduszko* pod zaproszeniem.',
        '– Написать, что приду? – Просто поставь сердечко под приглашением.',
        '– Shall I write that I’m coming? – Just leave a heart on the invitation.',
      ],
      [
        '*Zostaw serduszko* pod projektem koszulki, który podoba ci się najbardziej.',
        'Поставь сердечко под самым удачным, на твой взгляд, дизайном футболки.',
        'Leave a heart on the T-shirt design you like best.',
      ],
      [
        'Jeśli ten film poprawił ci humor, *zostaw serduszko*!',
        'Если это видео подняло тебе настроение, поставь сердечко!',
        'If this video cheered you up, leave a heart!',
      ],
    ],
    [
      ['*daj serduszko* pod filmem', 'поставь сердечко под роликом', 'leave a heart on the video'],
      ['*zareaguj serduszkiem*', 'поставь реакцию в виде сердца', 'react with a heart'],
    ],
    [
      'В чате сердечко может быть просто голосом за предложенный вариант. Другая фраза Wyślij mi serduszko означает «Пришли мне сердечко» отдельным сообщением.',
      'A heart can simply be a vote in a chat. Wyślij mi serduszko asks you to send a heart in a separate message.',
    ]
  ),
  'udostępnij post': page(
    [
      'Prosisz kogoś, żeby pokazał opublikowany wpis także swoim znajomym lub innej grupie.',
      'Так просят поделиться уже опубликованным постом с друзьями или в другой группе.',
      'You ask someone to share an existing post with their friends or with another group.',
    ],
    [
      [
        '*udostępnij post* na swoim profilu',
        'поделись постом у себя в профиле',
        'share the post on your profile',
      ],
      ['*udostępnij post* w grupie', 'поделись постом в группе', 'share the post in the group'],
      [
        '*udostępnij ten post* znajomym',
        'поделись этим постом с друзьями',
        'share this post with your friends',
      ],
      [
        '*udostępnijcie post* schroniska',
        'поделитесь публикацией приюта',
        'share the animal shelter’s post',
      ],
    ],
    [
      [
        '– Nie mogę wziąć psa do siebie. – To może *udostępnij post* o adopcji?',
        '– Я не могу взять собаку к себе. – Может, тогда поделишься постом о том, что ей ищут дом?',
        '– I can’t take the dog in. – Could you share the post about finding it a home?',
      ],
      [
        '*Udostępnij post* biblioteki, żeby więcej osób przyszło na wymianę książek.',
        'Поделись постом библиотеки, чтобы на обмен книгами пришло больше людей.',
        'Share the library’s post so more people come to the book swap.',
      ],
      [
        '– Chcę *udostępnić twój post*, mogę? – Jasne, dzięki za pomoc!',
        '– Хочу поделиться твоим постом, можно? – Конечно, спасибо за помощь!',
        '– Can I share your post? – Of course, thanks for helping!',
      ],
    ],
    [
      ['*udostępnij post* dalej', 'распространи публикацию дальше', 'share the post more widely'],
      [
        '*udostępnij wpis* na swojej stronie',
        'поделись записью на своей странице',
        'share the post on your page',
      ],
    ],
    [
      'Udostępnij — обычная надпись на кнопке «Поделиться». Если просите об одолжении, мягче звучит Możesz udostępnić ten post?',
      'Udostępnij is a common label for “Share”. A softer way to ask someone for a favour is Możesz udostępnić ten post?',
    ]
  ),
};
