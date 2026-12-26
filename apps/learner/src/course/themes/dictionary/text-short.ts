import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  nwm: page(
    [
      'Krótki zapis „nie wiem”. Piszesz tak, gdy nie znasz odpowiedzi albo jeszcze nie masz planu.',
      'Короткое «не знаю» в переписке. Так отвечают на вопрос, когда нет информации или ещё нет решения.',
      'A short way of writing nie wiem when you don’t know the answer or haven’t decided yet.',
    ],
    [
      ['jeszcze *nwm*', 'пока не знаю', 'I don’t know yet'],
      ['*nwm*, co robić', 'не знаю, что делать', 'I don’t know what to do'],
      ['*nwm*, czy zdążę', 'не знаю, успею ли', 'I’m not sure I’ll make it'],
      ['sam *nwm*', 'сам не знаю', 'I’m not sure myself'],
    ],
    [
      [
        '– Kto ma klucz do sali? – *nwm*, zapytaj Olę.',
        '– У кого ключ от аудитории? – Не знаю, спроси Олю.',
        '– Who has the key to the classroom? – Dunno, ask Ola.',
      ],
      [
        '– Wpadasz jutro? – Jeszcze *nwm*, wieczorem dostanę grafik.',
        '– Заглянешь завтра? – Пока не знаю, вечером получу график.',
        '– Coming over tomorrow? – Not sure yet, I’ll get my rota this evening.',
      ],
      [
        '*nwm*, gdzie dokładnie jesteś. Podeślij pinezkę.',
        'Не знаю, где ты конкретно. Пришли точку на карте.',
        'I’m not sure exactly where you are. Send me a pin.',
      ],
    ],
    [
      ['*nwm*, sprawdzę', 'не знаю, проверю', 'not sure, I’ll check'],
      [
        '*nwm* jak ty, ale ja idę',
        'не знаю, как ты, а я иду',
        'I don’t know about you, but I’m going',
      ],
    ],
    [
      'У друзей встречается и nw. Полный вариант пишут раздельно, nie wiem. Одно nwm без пояснения может прозвучать сухо.',
      'Friends also use nw. Write the full form as two words, nie wiem. A bare nwm can sound a bit abrupt.',
    ]
  ),
  dzk: page(
    [
      'Skrócone „dzięki”. W krótkiej wiadomości dziękujesz komuś za pomoc lub informację.',
      'Сокращение от dzięki. Быстрый способ поблагодарить за помощь или информацию.',
      'Short for dzięki, a quick thank-you for help or information.',
    ],
    [
      ['*dzk* za link', 'спасибо за ссылку', 'thanks for the link'],
      ['*dzk* za info', 'спасибо за информацию', 'thanks for the heads-up'],
      ['wielkie *dzk*', 'большое спасибо', 'thanks a lot'],
      ['*dzk* wszystkim', 'всем спасибо', 'thanks, everyone'],
    ],
    [
      [
        '– Wrzuciłam zdjęcia na grupę. – *dzk*, już widzę!',
        '– Скинула фотографии в группу. – Спасибо, уже вижу!',
        '– I posted the photos in the group. – Thanks, I can see them now!',
      ],
      [
        '– Autobus dziś jedzie objazdem. – *dzk* za ostrzeżenie, wyjdę wcześniej.',
        '– Автобус сегодня идёт в объезд. – Спасибо за предупреждение, выйду пораньше.',
        '– The bus is on a diversion today. – Thanks for the warning, I’ll leave early.',
      ],
      [
        '*dzk* za wczoraj, dawno się tak nie śmiałam.',
        'Спасибо за вчерашний вечер, давно я так не смеялась.',
        'Thanks for yesterday, I haven’t laughed like that in ages.',
      ],
    ],
    [
      ['*dzk* za szybką odpowiedź', 'спасибо за быстрый ответ', 'thanks for the quick reply'],
      ['jeszcze raz *dzk*', 'ещё раз спасибо', 'thanks again'],
    ],
    [
      'Оставьте dzk для своих. В переписке с преподавателем уместнее полное Dziękuję za odpowiedź. Вариант thx пришёл из английского.',
      'Save dzk for friends. With a teacher, write Dziękuję za odpowiedź in full. You may also see thx, from English.',
    ]
  ),
  wgl: page(
    [
      'Skrót od „w ogóle”. W pytaniu podkreśla zdziwienie, a przy przeczeniu może znaczyć „ani trochę”.',
      'Сокращение от w ogóle. В вопросе может передавать удивление, а с отрицанием означает «совсем, вообще».',
      'Short for w ogóle. It can add surprise to a question or mean “at all” in a negative sentence.',
    ],
    [
      ['ty *wgl* śpisz?', 'ты вообще спишь?', 'do you ever sleep?'],
      ['*wgl* nie pamiętam', 'совсем не помню', 'I don’t remember at all'],
      ['a *wgl* to…', 'а вообще-то…', 'and by the way…'],
      ['po co *wgl*?', 'а зачем вообще?', 'what’s the point anyway?'],
    ],
    [
      [
        '– Ty *wgl* czytasz grupę? – Tak, ale mam wyciszone powiadomienia.',
        '– Ты вообще читаешь чат группы? – Да, но у меня выключены уведомления.',
        '– Do you even read the group chat? – Yes, but I’ve muted notifications.',
      ],
      [
        'Nie znam go *wgl*. Chyba pomylił numer.',
        'Я его вообще не знаю. Похоже, он ошибся номером.',
        'I don’t know him at all. I think he’s got the wrong number.',
      ],
      [
        '– A *wgl* skąd masz mój numer? – Z grupy rodziców.',
        '– А вообще, откуда у тебя мой номер? – Из родительского чата.',
        '– How did you get my number anyway? – From the parents’ group chat.',
      ],
    ],
    [
      ['*wgl* nie działa', 'вообще не работает', 'it doesn’t work at all'],
      ['czy to *wgl* możliwe?', 'это вообще возможно?', 'is that even possible?'],
    ],
    [
      'Полностью пишется в два слова, w ogóle. Вопрос Ty wgl czytasz? может прозвучать как упрёк. Мягче спросить Udało ci się przeczytać?',
      'The full form w ogóle is two words. Ty wgl czytasz? can sound reproachful. Udało ci się przeczytać? is gentler.',
    ]
  ),
  spk: page(
    [
      'Zapis słowa „spoko” w wiadomości. Wyrażasz zgodę albo pokazujesz, że coś ci nie przeszkadza.',
      'Короткая запись spoko. Так соглашаются или дают понять, что всё нормально.',
      'A chat spelling of spoko. You agree to something or say it’s no problem.',
    ],
    [
      ['*spk*, pasuje mi', 'окей, мне подходит', 'OK, that works for me'],
      ['*spk*, poczekam', 'ладно, подожду', 'no worries, I’ll wait'],
      ['wszystko *spk*?', 'всё норм?', 'all good?'],
      ['dla mnie *spk*', 'я не против', 'fine by me'],
    ],
    [
      [
        '– Spóźnię się dziesięć minut. – *spk*, zamówię nam herbatę.',
        '– Опоздаю на десять минут. – Ничего, закажу нам чай.',
        '– I’ll be ten minutes late. – No worries, I’ll order us some tea.',
      ],
      [
        '– Pizza zamiast sushi? – *spk*, tylko bez oliwek.',
        '– Пицца вместо суши? – Окей, только без оливок.',
        '– Pizza instead of sushi? – Sure, just no olives.',
      ],
      [
        '– Przepraszam za wczoraj. Wszystko *spk*? – Jasne, już o tym zapomniałem.',
        '– Извини за вчерашнее. Всё норм? – Конечно, я уже об этом забыл.',
        '– Sorry about yesterday. Are we good? – Of course, I’ve already forgotten about it.',
      ],
    ],
    [
      ['*spk*, nie ma sprawy', 'окей, без проблем', 'sure, no problem'],
      ['jest *spk*', 'всё нормально', 'it’s fine'],
    ],
    [
      'Приятелю можно ответить spk. С незнакомым человеком яснее будет W porządku. После серьёзного извинения одно spk может показаться холодным.',
      'With a friend, spk is fine. W porządku is clearer with a stranger. A bare spk can seem cold after a serious apology.',
    ]
  ),
  zw: page(
    [
      'Pierwsze litery słów „zaraz wracam”. Na krótko odchodzisz od rozmowy i chcesz do niej wrócić.',
      'Первые буквы zaraz wracam. Так предупреждают, что ненадолго отходят и скоро вернутся в чат.',
      'The initials of zaraz wracam. You’re stepping away from a conversation and expect to be back shortly.',
    ],
    [
      ['*zw*, ktoś dzwoni', 'скоро вернусь, кто-то звонит', 'be right back, someone’s calling'],
      ['*zw*, idę po wodę', 'скоро вернусь, схожу за водой', 'be right back, getting water'],
      ['dobra, *zw*', 'ладно, я на минутку', 'OK, be right back'],
      ['*zw*, minuta', 'сейчас вернусь, минутку', 'back in a minute'],
    ],
    [
      [
        '– Możemy zaczynać? – *zw*, muszę tylko podłączyć słuchawki.',
        '– Можем начинать? – Я на минутку, надо подключить наушники.',
        '– Can we start? – Be right back, just plugging in my headphones.',
      ],
      [
        '– Gdzie jest Bartek? – Napisał „*zw*” i zniknął na godzinę.',
        '– Где Бартек? – Написал «сейчас вернусь» и исчез на час.',
        '– Where’s Bartek? – He wrote “brb” and disappeared for an hour.',
      ],
      [
        '*zw*, kot znowu zamknął się w łazience.',
        'Сейчас вернусь, кот опять заперся в ванной.',
        'Be right back, the cat’s locked himself in the bathroom again.',
      ],
    ],
    [
      [
        '*zw*, nie zaczynajcie beze mnie',
        'скоро вернусь, без меня не начинайте',
        'be right back, don’t start without me',
      ],
      ['piszę tylko „*zw*”', 'просто пишу «скоро вернусь»', 'I just type “brb”'],
    ],
    [
      'Удобно в игре или активном чате. Если пропадёте надолго, лучше написать Wrócę za godzinę — «Вернусь через час».',
      'Handy in a game or a live chat. If you’ll be away for a while, give a time, such as Wrócę za godzinę, “I’ll be back in an hour”.',
    ]
  ),
  jbc: page(
    [
      'Zapis „jakby co”. Dajesz komuś znać, co może zrobić, jeśli czegoś potrzebuje albo zmienią się plany.',
      'Сокращение от jakby co. Так подсказывают, что делать, если возникнет вопрос или изменятся планы.',
      'Short for jakby co. You’re letting someone know what to do if they need anything or plans change.',
    ],
    [
      ['*jbc*, dzwoń', 'если что, звони', 'call if you need anything'],
      ['*jbc*, mam czas', 'если что, у меня есть время', 'I’m free if you need me'],
      ['jestem obok, *jbc*', 'я рядом, если что', 'I’m nearby if you need me'],
      ['*jbc*, pisz śmiało', 'если что, смело пиши', 'feel free to text if anything comes up'],
    ],
    [
      [
        '– A jeśli nie zdążę na tramwaj? – *jbc*, mogę cię podwieźć.',
        '– А если я не успею на трамвай? – Если что, могу тебя подвезти.',
        '– What if I miss the tram? – I can give you a lift if you need one.',
      ],
      [
        '*jbc*, zapasowy klucz jest u sąsiadki z dołu.',
        'Если что, запасной ключ у соседки снизу.',
        'Just so you know, the neighbour downstairs has a spare key.',
      ],
      [
        '– Będę na rowerze. – *jbc*, w garażu jest pompka.',
        '– Я буду на велосипеде. – Если что, в гараже есть насос.',
        '– I’ll be coming by bike. – There’s a pump in the garage if you need it.',
      ],
    ],
    [
      ['*jbc*, dam znać', 'если что, сообщу', 'I’ll let you know if anything comes up'],
      ['weź parasol *jbc*', 'возьми на всякий случай зонт', 'take an umbrella just in case'],
    ],
    [
      'В полном варианте jakby пишется слитно, а co отдельно. Для рабочей переписки подойдёт W razie potrzeby proszę zadzwonić.',
      'Write the full phrase as jakby co, two words. At work, W razie potrzeby proszę zadzwonić is a polite option.',
    ]
  ),
  pw: page(
    [
      'PW oznacza prywatną wiadomość. Czyta ją osoba, do której piszesz, a nie cała grupa.',
      'PW означает prywatna wiadomość, личное сообщение. Его отправляют собеседнику отдельно от общего чата.',
      'PW stands for prywatna wiadomość. It’s a message to another person outside the group conversation.',
    ],
    [
      ['wyślę ci *PW*', 'напишу тебе в личку', 'I’ll send you a private message'],
      ['sprawdź *PW*', 'проверь личку', 'check your DMs'],
      ['masz *PW* ode mnie', 'у тебя личное сообщение от меня', 'I’ve sent you a DM'],
      ['czeka na ciebie *PW*', 'тебе пришло личное сообщение', 'there’s a DM waiting for you'],
    ],
    [
      [
        '– Gdzie mam wysłać numer telefonu? – Napisz do mnie na *PW*.',
        '– Куда отправить номер телефона? – Напиши мне в личку.',
        '– Where should I send my phone number? – Send me a DM.',
      ],
      [
        '– Nie widzę twojego komentarza. – Bo wysłałam ci *PW*.',
        '– Не вижу твоего комментария. – Так я написала тебе в личку.',
        '– I can’t see your comment. – That’s because I sent you a DM.',
      ],
      [
        'W sprawie roweru proszę o *PW*.',
        'По поводу велосипеда пишите, пожалуйста, в личку.',
        'Please message me privately about the bike.',
      ],
    ],
    [
      ['odpowiedź na *PW*', 'ответ в личке', 'a reply by DM'],
      ['proszę o *PW*', 'напишите, пожалуйста, в личку', 'please send a private message'],
    ],
    [
      'В группе можно встретить и na priv или на письме ещё короче, na pv. Если непонятно, куда писать, спросите Mogę napisać prywatnie? Вне чата у букв PW бывают другие значения.',
      'Na priv and na pv are two other informal options. To check, ask Mogę napisać prywatnie? Outside chat, PW can have other meanings.',
    ]
  ),
  pzdr: page(
    [
      'Skrót od „pozdrawiam”, „pozdro” lub „pozdrowienia”. Można nim skończyć wiadomość albo kogoś pozdrowić.',
      'В конце сообщения это pozdrawiam или pozdro. В pzdr dla babci подразумевают pozdrowienia dla babci — «привет бабушке».',
      'Short for pozdrawiam or pozdro when signing off. Pzdr dla babci means pozdrowienia dla babci, “say hello to Gran”.',
    ],
    [
      ['*pzdr* z pracy', 'привет с работы', 'hello from work'],
      ['*pzdr* dla ekipy', 'передавай привет ребятам', 'say hi to the crew'],
      ['dzięki i *pzdr*', 'спасибо и всего хорошего', 'thanks and all the best'],
      ['*pzdr* ze szlaku', 'привет с маршрута', 'hello from the trail'],
    ],
    [
      [
        '– Jak tam urlop? – Wreszcie słońce! *pzdr* z Gdyni.',
        '– Как отпуск? – Наконец-то солнце! Привет из Гдыни.',
        '– How’s your holiday? – Sunshine at last! Greetings from Gdynia.',
      ],
      [
        'Wszystko załatwione. Dzięki za szybką odpowiedź i *pzdr*!',
        'Всё решено. Спасибо за быстрый ответ и всего хорошего!',
        'All sorted. Thanks for getting back to me so quickly. Cheers!',
      ],
      [
        '– Jutro będę u babci. – To *pzdr* dla babci!',
        '– Завтра буду у бабушки. – Тогда передавай бабушке привет!',
        '– I’m seeing Gran tomorrow. – Say hi to her for me!',
      ],
    ],
    [
      ['*pzdr* dla wszystkich', 'всем привет', 'regards to everyone'],
      ['wielkie *pzdr*', 'большой привет', 'a big hello'],
    ],
    [
      'В первом письме незнакомому человеку pzdr может показаться небрежным. Напишите Pozdrawiam или завершите официальное письмо словами Z poważaniem.',
      'Pzdr may look careless in a first message to a stranger. Use Pozdrawiam or, in a formal letter, Z poważaniem.',
    ]
  ),
  kc: page(
    [
      'Skrót od „kocham cię”. W prywatnym czacie wyrażasz miłość, a wśród przyjaciół czasem wielką wdzięczność.',
      'Сокращение от kocham cię — «люблю тебя». Между близкими друзьями бывает и шутливой благодарностью.',
      'Short for kocham cię, “I love you”. Close friends may also use it playfully to show how grateful they are.',
    ],
    [
      ['dobranoc, *kc*', 'спокойной ночи, люблю тебя', 'goodnight, love you'],
      ['ja też *kc*', 'и я тебя люблю', 'love you too'],
      ['*kc*, mamo', 'люблю тебя, мам', 'love you, Mum'],
      ['*kc* za to', 'за это я тебя и люблю', 'love you for that'],
    ],
    [
      [
        '– Dojechałam, wszystko dobrze. – Dzięki, że piszesz. *kc*!',
        '– Я доехала, всё хорошо. – Спасибо, что написала. Люблю тебя!',
        '– I’ve arrived, all good. – Thanks for letting me know. Love you!',
      ],
      [
        '– Mam dla ciebie ostatni bilet! – *KC*, serio!',
        '– У меня для тебя последний билет! – Обожаю тебя, серьёзно!',
        '– I got you the last ticket! – I love you, seriously!',
      ],
      [
        'Tata zawsze kończy wiadomości tym samym „*kc*”.',
        'Папа всегда заканчивает сообщения одним и тем же «люблю тебя».',
        'Dad always ends his texts with the same “love you”.',
      ],
    ],
    [
      ['śpij dobrze, *kc*', 'спи спокойно, люблю тебя', 'sleep well, love you'],
      ['*kc* i tęsknię', 'люблю тебя и скучаю', 'I love you and miss you'],
    ],
    [
      'Смысл зависит от отношений. Другу, который достал билеты, это может быть шутливым «обожаю!». В переписке с новым знакомым лучше не спешить с kc.',
      'The relationship matters. To a friend who found tickets it may be a playful “love you!”. With a new acquaintance, kc can feel too intimate.',
    ]
  ),
  xd: page(
    [
      'Emotikon przedstawiający roześmianą twarz. Może też wyrażać ironię albo zakłopotanie.',
      'Смеющееся лицо из букв X и D. В переписке передаёт смех, иронию или неловкую улыбку.',
      'A laughing face made from X and D. It can express laughter, irony or an awkward smile in a chat.',
    ],
    [
      ['serio? *XD*', 'серьёзно? ахаха', 'seriously? haha'],
      ['to cały ja *xd*', 'это же вылитый я, ахаха', 'that’s so me, haha'],
      ['no pięknie *xD*', 'ну прекрасно, ха-ха', 'oh, brilliant, haha'],
      ['nie mogę *XD*', 'не могу, как смешно', 'I can’t stop laughing'],
    ],
    [
      [
        '– Zgadnij, kto wziął pilota zamiast telefonu. – Ty? – No *XD*',
        '– Угадай, кто взял пульт вместо телефона. – Ты? – Ага, ахаха.',
        '– Guess who took the remote instead of their phone. – You? – Yep, haha.',
      ],
      [
        'Zapisałam się na kurs organizacji czasu i zapomniałam o pierwszych zajęciach *xd*',
        'Записалась на курс управления временем и забыла про первое занятие, ха-ха.',
        'I signed up for a time management course and forgot the first class, haha.',
      ],
      [
        '– Twój pies właśnie dołączył do rozmowy? – Tak, łapą *xD*',
        '– Твоя собака сейчас подключилась к звонку? – Да, лапой, ахаха.',
        '– Did your dog just join the call? – Yes, with his paw, haha.',
      ],
    ],
    [
      ['ale timing *XD*', 'вот это вовремя, ахаха', 'great timing, haha'],
      ['o nie, znowu *xd*', 'о нет, опять, ха-ха', 'oh no, not again, haha'],
    ],
    [
      'XD, xD и xd — варианты одной рожицы. Дополнительные D усиливают смех. В ответ на серьёзное сообщение может показаться, что вы насмехаетесь.',
      'XD, xD and xd are versions of the same face. Extra Ds suggest more laughter. In reply to something serious it can come across as mockery.',
    ]
  ),
  cb: page(
    [
      'Skrócony zapis „ciebie”. Widzisz go w luźnych wiadomościach po słowach takich jak „dla”, „u” czy „do”.',
      'В переписке cb часто заменяет ciebie, форму местоимения ty. Можно встретить после dla, u или do.',
      'A way to shorten ciebie, a form of “you”, especially after words such as dla, u or do.',
    ],
    [
      ['to dla *cb*', 'это для тебя', 'this is for you'],
      ['co u *cb*?', 'как у тебя дела?', 'how are you?'],
      ['jadę do *cb*', 'еду к тебе', 'I’m on my way to yours'],
      ['czekam na *cb*', 'жду тебя', 'I’m waiting for you'],
    ],
    [
      [
        '– Oglądamy film u mnie czy u *cb*? – U mnie, mam duży ekran.',
        '– Смотрим кино у меня или у тебя? – Давай у меня, экран большой.',
        '– Shall we watch the film at mine or yours? – Mine, I’ve got a big screen.',
      ],
      [
        'Mam dla *cb* dwa bilety do teatru.',
        'У меня для тебя два билета в театр.',
        'I’ve got two theatre tickets for you.',
      ],
      [
        '– Kiedy mogę do *cb* wpaść? – Po szóstej pasuje mi najbardziej.',
        '– Когда можно к тебе заглянуть? – После шести мне удобнее всего.',
        '– When can I pop over to yours? – After six works best for me.',
      ],
    ],
    [
      ['bez *cb* nie idę', 'без тебя не пойду', 'I’m not going without you'],
      ['mam pytanie do *cb*', 'у меня к тебе вопрос', 'I’ve got a question for you'],
    ],
    [
      'Для «у тебя» можно увидеть u cb, полностью u ciebie. В сообщении незнакомому человеку лучше писать слова целиком и выбрать подходящее обращение.',
      'U cb stands for u ciebie. In a message to a stranger, spell words out and choose a suitable form of address.',
    ]
  ),
  sb: page(
    [
      '„Sb” oznacza tu „sobie”. W „kup sb kawę” chodzi o coś dla siebie, a w „oglądam sb serial” słowo „sobie” nadaje wypowiedzi swobodny ton.',
      'Здесь sb заменяет sobie. В kup sb kawę это «себе», а oglądam sb serial значит «сижу смотрю сериал».',
      'Here sb stands for sobie. In kup sb kawę it means “for yourself”. In oglądam sb serial it adds a casual “just”.',
    ],
    [
      ['kupię *sb* kawę', 'куплю себе кофе', 'I’ll get myself a coffee'],
      ['daj *sb* czas', 'дай себе время', 'give yourself time'],
      ['zapisz *sb* adres', 'запиши себе адрес', 'make a note of the address'],
      ['weź *sb* kawałek', 'возьми себе кусочек', 'help yourself to a piece'],
    ],
    [
      [
        '– Co robisz? – Oglądam *sb* serial i jem popcorn.',
        '– Что делаешь? – Смотрю себе сериал и ем попкорн.',
        '– What are you up to? – Just watching a series and having popcorn.',
      ],
      [
        '– Masz już mój numer? – Tak, zapisałem *sb* wczoraj.',
        '– У тебя уже есть мой номер? – Да, я вчера себе записал.',
        '– Have you got my number yet? – Yes, I saved it yesterday.',
      ],
      [
        'Kup *sb* coś na drogę, w pociągu nie ma wagonu restauracyjnego.',
        'Купи себе что-нибудь в дорогу, в поезде нет вагона-ресторана.',
        'Get yourself something for the journey, there’s no dining car on the train.',
      ],
    ],
    [
      ['usiądź *sb* tutaj', 'садись вот здесь', 'take a seat here'],
      ['zrób *sb* przerwę', 'устрой себе перерыв', 'take a break'],
    ],
    [
      'Значение зависит от фразы. В kup sb kawę это sobie. В do sb могут сокращать и siebie. При сомнении лучше написать слово целиком.',
      'In kup sb kawę, sb means sobie. In do sb it can also mean siebie. The full word is clearer if there’s any doubt.',
    ]
  ),
  bd: page(
    [
      'W wiadomości o planach „bd” często oznacza „będę”. Piszesz, że gdzieś się pojawisz albo coś zrobisz.',
      'В сообщении о планах bd часто означает będę, «буду». Так пишут, что придут или что-то сделают.',
      'In a message about plans, bd often stands for będę. You’re saying you’ll turn up or do something.',
    ],
    [
      ['*bd* za chwilę', 'скоро буду', 'I’ll be there shortly'],
      ['jutro *bd* w biurze', 'завтра буду в офисе', 'I’ll be in the office tomorrow'],
      ['*bd* na pewno', 'точно буду', 'I’ll definitely be there'],
      ['nie *bd* przeszkadzać', 'не буду мешать', 'I won’t disturb you'],
    ],
    [
      [
        '– Zostawić ci miejsce? – Tak, *bd* za dziesięć minut.',
        '– Занять тебе место? – Да, буду через десять минут.',
        '– Shall I save you a seat? – Yes, I’ll be there in ten minutes.',
      ],
      [
        '– Kto jutro otwiera sklep? – Ja *bd* od siódmej.',
        '– Кто завтра открывает магазин? – Я буду с семи.',
        '– Who’s opening the shop tomorrow? – I’ll be there from seven.',
      ],
      [
        'Nie *bd* dziś długo siedzieć, rano mam pociąg.',
        'Сегодня не буду засиживаться, у меня утром поезд.',
        'I won’t stay late today, I’ve got a train in the morning.',
      ],
    ],
    [
      ['*bd* czekać przy wejściu', 'буду ждать у входа', 'I’ll wait by the entrance'],
      ['też *bd*', 'я тоже буду', 'I’ll be there too'],
    ],
    [
      'В коротком сообщении о встрече Ja bd — «Я буду». В расписании или письме лучше написать полное będę, с двумя буквами ę.',
      'In plans with friends, Ja bd means “I’ll be there”. In a schedule or email, use the full spelling będę, with two ę characters.',
    ]
  ),
  ocb: page(
    [
      'Skrót od potocznego pytania „o co biega?”. Chcesz wiedzieć, co się stało albo o czym wszyscy piszą.',
      'Сокращение от разговорного o co biega? Спрашивают, что происходит или о чём все говорят.',
      'Short for the colloquial o co biega? You’re asking what’s going on or what everyone’s talking about.',
    ],
    [
      ['ej, *ocb*?', 'эй, в чём дело?', 'hey, what’s going on?'],
      ['kto wie, *ocb*?', 'кто знает, в чём дело?', 'does anyone know what’s going on?'],
      ['nie kumam, *ocb*', 'не въезжаю, в чём дело', 'I don’t get what’s going on'],
      ['*ocb* z tym zdjęciem?', 'что за история с этим фото?', 'what’s the deal with that photo?'],
    ],
    [
      [
        '– Cała grupa nagle zmieniła zdjęcia profilowe. – *ocb*?',
        '– Вся группа вдруг поменяла аватарки. – А что происходит?',
        '– Everyone in the group just changed their profile pictures. – What’s going on?',
      ],
      [
        '– Nie mam dziś dostępu do plików. Wiesz, *ocb*? – Zmienili hasło.',
        '– У меня сегодня нет доступа к файлам. Знаешь, в чём дело? – Сменили пароль.',
        '– I can’t access the files today. Any idea why? – They changed the password.',
      ],
      [
        'Wysłałem bratu samo „*ocb*?”, a on zadzwonił i wszystko wyjaśnił.',
        'Я отправил брату короткое «Что происходит?», а он позвонил и всё объяснил.',
        'I just texted my brother “what’s up?” and he rang and explained everything.',
      ],
    ],
    [
      ['powiesz mi, *ocb*?', 'скажешь, в чём дело?', 'will you tell me what’s going on?'],
      ['*ocb* z tą zmianą?', 'что это за изменение?', 'what’s with this change?'],
    ],
    [
      'Это фамильярный вопрос, иногда с оттенком раздражения. Нейтральнее O co chodzi? На работе подойдёт Czy możesz wyjaśnić, co się stało?',
      'This is very informal and can sound annoyed. O co chodzi? is more neutral. At work, try Czy możesz wyjaśnić, co się stało?',
    ]
  ),
  nmzc: page(
    [
      'Skrót od „nie ma za co”. To krótka odpowiedź, gdy ktoś ci za coś dziękuje.',
      'Сокращение от nie ma za co. Так коротко отвечают на благодарность.',
      'Short for nie ma za co. It’s a brief reply when someone thanks you.',
    ],
    [
      ['*nmzc*, serio', 'правда, не за что', 'really, it was nothing'],
      ['*nmzc*, luz', 'да не за что, всё нормально', 'no worries, it’s fine'],
      ['*nmzc*, polecam się', 'не за что, обращайся', 'you’re welcome, happy to help again'],
      ['*nmzc*, miłego dnia', 'не за что, хорошего дня', 'you’re welcome, have a good day'],
    ],
    [
      [
        '– Dziękuję za link! – *nmzc*, też długo tego szukałam.',
        '– Спасибо за ссылку! – Не за что, я тоже долго это искала.',
        '– Thanks for the link! – You’re welcome, it took me ages to find it too.',
      ],
      [
        '– Dzięki, że przypomniałeś mi o zebraniu. – *nmzc*!',
        '– Спасибо, что напомнил о собрании. – Не за что!',
        '– Thanks for reminding me about the meeting. – You’re welcome!',
      ],
      [
        '– Dzięki za kawę. – *nmzc*, następnym razem ty stawiasz.',
        '– Спасибо за кофе. – Не за что, в следующий раз ты угощаешь.',
        '– Thanks for the coffee. – You’re welcome, it’s your turn next time.',
      ],
    ],
    [
      ['*nmzc*, do jutra', 'не за что, до завтра', 'you’re welcome, see you tomorrow'],
      [
        '*nmzc*, pisz w razie czego',
        'не за что, пиши, если что',
        'you’re welcome, text if you need anything',
      ],
    ],
    [
      'Каждая буква взята из начала слова в nie ma za co. Не все пользуются этим сокращением. Если собеседнику оно незнакомо, напишите полную фразу.',
      'Each letter starts one of the four words in nie ma za co. Not everyone uses this shortcut. Spell it out if the other person may not know it.',
    ]
  ),
  imo: page(
    [
      'Skrót z angielskiego „in my opinion”. Po polsku znaczy „moim zdaniem” i zapowiada własną opinię.',
      'Английское in my opinion. В польском сообщении заменяет moim zdaniem — «по-моему».',
      'From the English “in my opinion”. It signals a personal view, just like moim zdaniem in Polish.',
    ],
    [
      ['*imo* warto', 'по-моему, стоит', 'worth it in my opinion'],
      ['*imo* za drogo', 'по-моему, дороговато', 'too expensive if you ask me'],
      ['*imo* masz rację', 'по-моему, твоя правда', 'I think you’ve got a point'],
      ['najlepsza opcja *imo*', 'по-моему, лучший вариант', 'the best option in my opinion'],
    ],
    [
      [
        '– Który kolor wybrać? – *IMO* zielony bardziej ci pasuje.',
        '– Какой цвет выбрать? – По-моему, зелёный тебе больше идёт.',
        '– Which colour should I choose? – I think green suits you better.',
      ],
      [
        'Ten serial jest *imo* lepszy od książki.',
        'По-моему, этот сериал лучше книги.',
        'That series is better than the book in my opinion.',
      ],
      [
        '– Autobus czy tramwaj? – Tramwaj, *imo* będzie szybciej.',
        '– Автобус или трамвай? – Трамвай, по-моему, так быстрее.',
        '– Bus or tram? – Tram. It’ll be quicker, I reckon.',
      ],
    ],
    [
      ['*imo* dobry pomysł', 'по-моему, хорошая идея', 'sounds like a good idea to me'],
      ['*imo* lepiej poczekać', 'по-моему, лучше подождать', 'I think we’d better wait'],
    ],
    [
      'В польском чате IMO ставят и в начале, и в конце реплики. В деловом письме проще написать Moim zdaniem. Не путайте с BTW, которое меняет тему.',
      'You’ll see IMO at either end of a Polish message. In a work email, use Moim zdaniem. BTW introduces an aside.',
    ]
  ),
  btw: page(
    [
      'Z angielskiego „by the way”. Tak przechodzisz do innej sprawy, która właśnie przyszła ci do głowy.',
      'Английское by the way. Так добавляют что-то к слову или ненадолго меняют тему. По-польски — swoją drogą.',
      'From the English “by the way”. It introduces an aside or a change of topic, much like swoją drogą in Polish.',
    ],
    [
      ['*btw*, masz chwilę?', 'кстати, есть минутка?', 'by the way, got a minute?'],
      ['a *btw*, co u ciebie?', 'а кстати, как у тебя дела?', 'by the way, how are you?'],
      ['*btw*, świetne zdjęcie', 'кстати, классное фото', 'great photo, by the way'],
      ['*btw*, jeszcze jedno', 'кстати, ещё кое-что', 'by the way, one more thing'],
    ],
    [
      [
        '– Widzimy się o ósmej. – Jasne. *BTW*, kto ma klucze?',
        '– Встречаемся в восемь. – Да. Кстати, у кого ключи?',
        '– See you at eight. – Sure. By the way, who’s got the keys?',
      ],
      [
        'Dzięki za książkę! *BTW*, twoja zakładka została w środku.',
        'Спасибо за книгу! Кстати, внутри осталась твоя закладка.',
        'Thanks for the book! By the way, you left your bookmark in it.',
      ],
      [
        '– Dobrej podróży! – Dzięki. *BTW*, przywieźć ci coś z Gdańska?',
        '– Хорошей поездки! – Спасибо. Кстати, привезти тебе что-нибудь из Гданьска?',
        '– Have a good trip! – Thanks. By the way, shall I bring you something from Gdańsk?',
      ],
    ],
    [
      ['*btw*, zapomniałam zapytać', 'кстати, я забыла спросить', 'by the way, I forgot to ask'],
      ['*btw*, pamiętasz o…?', 'кстати, ты помнишь о…?', 'by the way, do you remember…?'],
    ],
    [
      'Подходит для дружеской переписки. Если не хочется использовать английское сокращение, можно написать A tak przy okazji… или Swoją drogą…',
      'Common in friendly chats. A tak przy okazji… and Swoją drogą… are two natural Polish alternatives.',
    ]
  ),
  pls: page(
    [
      'Skrót angielskiego „please”. W luźnej rozmowie dodajesz go do prośby zamiast polskiego „proszę”.',
      'Сокращение английского please. В неформальном сообщении заменяет польское proszę — «пожалуйста».',
      'An abbreviation of “please”. In a casual Polish chat it can take the place of proszę in a request.',
    ],
    [
      ['wyślij mi to, *pls*', 'пришли мне это, пожалуйста', 'send it to me, please'],
      ['*pls*, poczekaj', 'подожди, пожалуйста', 'please wait'],
      ['jeszcze raz, *pls*', 'ещё раз, пожалуйста', 'one more time, please'],
      ['*pls*, bez spoilerów', 'пожалуйста, без спойлеров', 'no spoilers, please'],
    ],
    [
      [
        '– Którą kawę chcesz? – Małą z mlekiem, *pls*.',
        '– Тебе какой кофе? – Маленький с молоком, пожалуйста.',
        '– What coffee would you like? – A small one with milk, please.',
      ],
      [
        '*pls*, nie wrzucaj tego zdjęcia na grupę.',
        'Пожалуйста, не выкладывай это фото в группу.',
        'Please don’t post that photo in the group chat.',
      ],
      [
        '– Zostawić ci kawałek ciasta? – Tak, *plz*!',
        '– Оставить тебе кусочек пирога? – Да, пожалуйста!',
        '– Shall I save you some cake? – Yes, please!',
      ],
    ],
    [
      ['link, *pls*', 'ссылку, пожалуйста', 'link, please'],
      ['*pls*, daj mi znać', 'пожалуйста, дай мне знать', 'please let me know'],
    ],
    [
      'Вариант plz тоже встречается. Незнакомому человеку вместо Link, pls лучше написать Czy mogę prosić o link? — «Можно ссылку, пожалуйста?»',
      'Plz is another spelling. When writing to a stranger, Czy mogę prosić o link? sounds more courteous than Link, pls.',
    ]
  ),
  tbh: page(
    [
      'Skrót z angielskiego „to be honest”. Po polsku znaczy „szczerze mówiąc”. Zapowiadasz, że napiszesz, co naprawdę myślisz.',
      'Английское to be honest. Соответствует польскому szczerze mówiąc — «честно говоря».',
      'From the English “to be honest”. Like szczerze mówiąc, it introduces a frank comment.',
    ],
    [
      ['*tbh*, nie wiem', 'честно говоря, не знаю', 'honestly, I don’t know'],
      [
        '*tbh*, wolę drugą opcję',
        'честно говоря, я за второй вариант',
        'to be honest, I prefer the second option',
      ],
      [
        '*tbh*, trochę się boję',
        'если честно, мне немного страшно',
        'I’m a bit scared, to be honest',
      ],
      ['tak średnio *tbh*', 'так себе, если честно', 'not great, to be honest'],
    ],
    [
      [
        '– Jak pierwszy dzień w pracy? – *TBH*, pamiętam tylko imię psa z recepcji.',
        '– Как первый день на работе? – Честно говоря, помню только кличку собаки на ресепшене.',
        '– How was your first day at work? – Honestly, I only remember the name of the dog at reception.',
      ],
      [
        'Lubię tę kawiarnię, ale *tbh* chodzę tam głównie dla sernika.',
        'Люблю эту кофейню, но, если честно, хожу туда в основном ради чизкейка.',
        'I like that café, but to be honest I mostly go there for the cheesecake.',
      ],
      [
        '– Dasz radę jeszcze dziś to skończyć? – *TBH*, potrzebuję jeszcze jednego dnia.',
        '– Сможешь закончить сегодня? – Если честно, мне нужен ещё день.',
        '– Can you finish it today? – To be honest, I need another day.',
      ],
    ],
    [
      ['*tbh*, mam dość', 'если честно, с меня хватит', 'honestly, I’ve had enough'],
      ['*tbh*, też tak myślę', 'честно говоря, я тоже так думаю', 'to be honest, I think so too'],
    ],
    [
      'TBH подчёркивает откровенность, IMO — личное мнение. При критике одно tbh не смягчит резкие слова. Нейтрально начать с Szczerze mówiąc…',
      'TBH emphasises honesty and IMO signals an opinion. Adding tbh won’t soften harsh criticism. Szczerze mówiąc… works in a more neutral message.',
    ]
  ),
  omg: page(
    [
      'Angielskie „oh my God”, czyli po polsku „o mój Boże”. Reakcja na zaskoczenie, zachwyt lub przerażenie.',
      'Английское oh my God, по-польски o mój Boże. Реакция на удивление, восторг или испуг.',
      'From the English “oh my God”. A Polish equivalent is o mój Boże. It can express surprise, delight or alarm.',
    ],
    [
      ['*omg*, serio?', 'о боже, серьёзно?', 'oh my goodness, really?'],
      ['*omg*, ale słodki', 'боже, какой милый', 'oh my goodness, how cute'],
      ['*omg*, udało się', 'о боже, получилось', 'oh wow, it worked'],
      ['*omg*, tylko nie to', 'о нет, только не это', 'oh no, anything but that'],
    ],
    [
      [
        '– Wygrałam dwa bilety do kina! – *OMG*, na jaki film?',
        '– Я выиграла два билета в кино! – Ого, на какой фильм?',
        '– I won two cinema tickets! – Oh wow, what film?',
      ],
      [
        '*OMG*, wysłałam mamie listę prezentów, a miała być niespodzianka.',
        'О боже, я отправила маме список подарков, а ведь это должен был быть сюрприз.',
        'Oh no, I sent Mum the list of presents. It was meant to be a surprise.',
      ],
      [
        '– Poznajesz mnie na tym zdjęciu? – *OMG*, to ty z tym wąsem?',
        '– Узнаёшь меня на этом фото? – Ого, это ты с этими усами?',
        '– Do you recognise me in this photo? – Oh my goodness, is that you with the moustache?',
      ],
    ],
    [
      ['*omg*, ale widok', 'ух ты, какой вид', 'oh wow, what a view'],
      [
        '*omg*, jak to możliwe?',
        'боже, как это возможно?',
        'oh my goodness, how is that possible?',
      ],
    ],
    [
      'OMG само по себе не говорит, хорошая новость или плохая. Смотрите на продолжение. Для более сдержанной реакции подойдёт Naprawdę? — «Правда?»',
      'You need the rest of the message to tell whether the news was good or bad. Naprawdę? (“Really?”) is a more restrained response.',
    ]
  ),
};
