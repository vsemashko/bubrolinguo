import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  chociaż: page(
    [
      'Mówisz tak, kiedy jedno do drugiego nie pasuje: jest mróz, a ktoś je lody.',
      'Соединяет то, что вроде бы не сочетается: на улице мороз, а человек ест мороженое.',
      'It joins two facts that don’t seem to go together: it’s freezing, and somebody is eating ice cream.',
    ],
    [
      [
        '*chociaż* pada, idę na spacer',
        'хотя идёт дождь, я иду гулять',
        'although it’s raining, I’m going for a walk',
      ],
      [
        'kupię to, *chociaż* jest drogie',
        'куплю, хотя это и дорого',
        'I’ll buy it even though it’s expensive',
      ],
      ['zjedz *chociaż* zupę', 'съешь хотя бы суп', 'at least eat your soup'],
      ['powiedz *chociaż* dzień dobry', 'хотя бы поздоровайся', 'at least say hello'],
    ],
    [
      [
        '*Chociaż* mieszkamy obok siebie, spotykamy się tylko na lotnisku.',
        'Хотя мы живём рядом, встречаемся только в аэропорту.',
        'Although we live next door to each other, we only ever meet at the airport.',
      ],
      [
        'Pociąg się spóźnił, *chociaż* pogoda była idealna.',
        'Поезд опоздал, хотя погода была идеальная.',
        'The train was late even though the weather was perfect.',
      ],
      [
        'Profesor mówił przez godzinę, *chociaż* sala była pusta. Wykład był dzień wcześniej.',
        'Профессор говорил целый час, хотя аудитория была пустая. Лекция была днём раньше.',
        'The professor talked for an hour although the room was empty. The lecture had been the day before.',
      ],
    ],
    [
      ['*chociaż* raz', 'хотя бы раз', 'at least once'],
      ['*chociaż* trochę', 'хоть немного', 'at least a little'],
    ]
  ),
  'mimo to': page(
    [
      'Coś powinno przeszkodzić, a nie przeszkodziło.',
      'Что-то должно было помешать, но не помешало.',
      'Something should have got in the way, but it didn’t.',
    ],
    [
      [
        'padało, a *mimo to* poszliśmy',
        'шёл дождь, но мы всё равно пошли',
        'it was raining, but we went anyway',
      ],
      ['*mimo to* dziękuję', 'всё равно спасибо', 'thank you all the same'],
      [
        '*mimo to* spróbuję jeszcze raz',
        'и всё-таки попробую ещё раз',
        'I’ll still give it another try',
      ],
      [
        'był zmęczony, *mimo to* nie zasnął',
        'он устал, но всё равно не уснул',
        'he was tired, but he still didn’t fall asleep',
      ],
    ],
    [
      [
        'Winda znowu nie działa. *Mimo to* Dzejson wniósł nam lodówkę i jeszcze gwizdał.',
        'Лифт опять не работает. Джейсон всё равно занёс нам холодильник, да ещё и насвистывал.',
        'The lift is out of order again. Dzejson still carried our fridge up, and he was whistling.',
      ],
      [
        'Uczę się polskiego codziennie, a *mimo to* robię błędy. To normalne.',
        'Я учу польский каждый день и всё равно делаю ошибки. Это нормально.',
        'I study Polish every day and still make mistakes. That’s normal.',
      ],
      [
        'Na ławce wisiała kartka „świeżo malowane”. *Mimo to* każdy sprawdził palcem.',
        'На скамейке висела табличка «Окрашено». И всё равно каждый проверил пальцем.',
        'There was a “wet paint” sign on the bench. Everybody still checked with a finger.',
      ],
    ],
    [
      ['a *mimo to*', 'и всё же', 'and yet'],
      ['ale *mimo to*', 'но несмотря на это', 'but even so'],
    ],
    [
      'Mimo – не «мимо», а «несмотря на»: mimo deszczu. «Пройти мимо» – przejść obok. И не путай: mimo to – «несмотря на это», mimo że – «хотя».',
      'Mimo to refers back to what you’ve just said. To join a whole clause you need mimo że: mimo że pada, idę na spacer.',
    ]
  ),
  jednak: page(
    [
      'Trochę poważniejsze „ale”. Mówi też, że wyszło inaczej, niż myśleliśmy.',
      'То же «но», только посерьёзнее. А ещё показывает, что вышло не так, как мы думали.',
      'A more serious “but”. It can also show that things turned out differently from what we expected.',
    ],
    [
      ['*jednak* przyjdę', 'я всё-таки приду', 'I’ll come after all'],
      ['a *jednak* się udało!', 'а всё-таки получилось!', 'it worked after all!'],
      ['to *jednak* nie tutaj', 'всё-таки это не здесь', 'it isn’t here after all'],
      [
        'jest drogo, *jednak* warto',
        'дорого, однако оно того стоит',
        'it’s expensive, but worth it',
      ],
    ],
    [
      [
        'Zapowiadali deszcz, *jednak* przez cały tydzień świeciło słońce. Parasol miał urlop.',
        'Обещали дождь, однако всю неделю светило солнце. У зонта был отпуск.',
        'They forecast rain, but the sun shone all week. The umbrella had a holiday.',
      ],
      [
        'Wezmę *jednak* większy rozmiar, w tym nie mogę usiąść.',
        'Я всё-таки возьму размер побольше, в этом мне не сесть.',
        'I’ll take the bigger size after all, I can’t sit down in this one.',
      ],
      [
        'Karolina miała mówić pięć minut, *jednak* nikt nie odważył się jej przerwać.',
        'Каролина должна была говорить пять минут, однако никто не решился её перебить.',
        'Karolina was supposed to speak for five minutes, but nobody dared to interrupt her.',
      ],
    ],
    [
      ['a *jednak*', 'а всё-таки', 'and yet'],
      ['może *jednak*', 'может, всё-таки', 'maybe after all'],
    ]
  ),
  natomiast: page(
    [
      'Porównuje dwie osoby albo rzeczy: ta jest taka, a tamta inna.',
      'Сравнивает двоих: один такой, а другой совсем другой. Звучит чуть официальнее, чем простое a.',
      'It compares two people or things: one is like this, the other is different. It’s a little more formal than a.',
    ],
    [
      [
        'on gotuje, *natomiast* ja zmywam',
        'он готовит, а я мою посуду',
        'he cooks, whereas I wash up',
      ],
      [
        'kino jest zamknięte, muzeum *natomiast* nie',
        'кино закрыто, а вот музей нет',
        'the cinema is closed, but the museum isn’t',
      ],
      [
        'mail już wysłałam, *natomiast* list jeszcze nie',
        'имейл я уже отправила, а вот письмо ещё нет',
        'I’ve sent the email, but not the letter yet',
      ],
      [
        'brat jest wysoki, ja *natomiast* nie',
        'брат высокий, а я нет',
        'my brother is tall, whereas I’m not',
      ],
    ],
    [
      [
        'Pani w okienku numer dwa ma kolejkę, *natomiast* pani w okienku numer trzy ma krzyżówkę.',
        'У сотрудницы во втором окошке очередь, а у сотрудницы в третьем – кроссворд.',
        'The lady at window two has a queue, whereas the lady at window three has a crossword.',
      ],
      [
        'Do Krakowa jedziemy pociągiem, wracamy *natomiast* samochodem, z moim bratem.',
        'В Краков едем на поезде, а обратно – на машине с моим братом.',
        'We’re taking the train to Kraków, but coming back by car with my brother.',
      ],
      [
        'Rano jestem miły i spokojny. Po zebraniu *natomiast* proszę do mnie nie podchodzić.',
        'Утром я милый и спокойный. А вот после собрания ко мне лучше не подходить.',
        'In the morning I’m nice and calm. After a meeting, however, please keep your distance.',
      ],
    ],
    [
      ['*natomiast* jeśli chodzi o cenę', 'а что касается цены', 'as for the price'],
      ['ja *natomiast*', 'я же, а вот я', 'I, on the other hand'],
    ],
    [
      'Не путай с natychmiast – «немедленно»: proszę natychmiast wyjść – «выйдите сейчас же».',
      'Don’t mix it up with natychmiast, which means “immediately”.',
    ]
  ),
  żeby: page(
    [
      'Mówi, po co coś robisz albo czego chcesz.',
      'Объясняет, зачем ты что-то делаешь или чего хочешь.',
      'It tells people what you’re doing something for, or what you want to happen.',
    ],
    [
      ['uczę się, *żeby* zdać', 'учусь, чтобы сдать', 'I’m studying in order to pass'],
      ['chcę, *żebyście* przyszli', 'хочу, чтобы вы пришли', 'I want you all to come'],
      ['prosił, *żebym* zadzwoniła', 'он просил, чтобы я позвонила', 'he asked me to call'],
      ['powiedz mu, *żeby* poczekał', 'скажи ему, чтобы подождал', 'tell him to wait'],
      ['*żebyśmy* się nie spóźnili', 'чтобы мы не опоздали', 'so that we’re not late'],
    ],
    [
      [
        'Dzwonię, *żeby* przełożyć wizytę na przyszły tydzień.',
        'Я звоню, чтобы перенести визит на следующую неделю.',
        'I’m calling to move my appointment to next week.',
      ],
      [
        'Pan Rudek zgasił światło, *żeby* goście pomyśleli, że śpi. Siedzieli z nim przy stole.',
        'Рудек погасил свет, чтобы гости подумали, что он спит. Они сидели с ним за одним столом.',
        'Rudek turned off the light so that his guests would think he was asleep. They were sitting at the table with him.',
      ],
      [
        'Babcia prosi, *żebyśmy* nic nie przywozili, a potem pyta, gdzie ciasto.',
        'Бабушка просит ничего не привозить, а потом спрашивает, где торт.',
        'Grandma asks us not to bring anything, and then wants to know where the cake is.',
      ],
    ],
    [
      ['po to, *żeby*', 'для того, чтобы', 'in order to'],
      ['*żeby* tylko nie padało', 'лишь бы не было дождя', 'I just hope it doesn’t rain'],
    ],
    [
      'Окончание переходит на żeby: żebym, żebyś, żebyśmy. Не «żeby ja zadzwonił», а żebym zadzwonił.',
      'The personal ending moves to żeby: żebym, żebyś, żebyśmy. So “for me to call” is żebym zadzwonił, not żeby ja zadzwonił.',
    ]
  ),
  gdyby: page(
    [
      'Mówisz tak o czymś, czego nie ma, ale można to sobie wyobrazić.',
      'Так говорят о том, чего нет, но что можно себе представить.',
      'It’s for things that aren’t so, but that you can imagine.',
    ],
    [
      ['*gdybym* miał czas', 'если бы у меня было время', 'if I had the time'],
      [
        '*gdyby* to było takie proste',
        'если бы это было так просто',
        'if only it were that simple',
      ],
      ['*gdybyśmy* wyszli wcześniej', 'если бы мы вышли раньше', 'if we had left earlier'],
      [
        '*gdybyście* czegoś potrzebowali',
        'если вам что-нибудь понадобится',
        'if you need anything',
      ],
      [
        '*gdyby* ktoś pytał, nie ma mnie',
        'если кто спросит, меня нет',
        'if anybody asks, I’m not here',
      ],
    ],
    [
      [
        '*Gdybym* wiedziała, że przyjdziecie, zabrałabym pranie z krzeseł.',
        'Если бы я знала, что вы придёте, я бы убрала бельё со стульев.',
        'If I’d known you were coming, I’d have taken the washing off the chairs.',
      ],
      [
        'Zadzwoń do mnie, *gdyby* coś się zmieniło.',
        'Позвони мне, если что-то изменится.',
        'Call me if anything changes.',
      ],
      [
        '*Gdybym* miał na nosie okulary, szybciej bym je znalazł.',
        'Будь у меня очки на носу, я бы нашёл их быстрее.',
        'If I had my glasses on, I’d find them faster.',
      ],
    ],
    [
      ['co by było, *gdyby*', 'что было бы, если бы', 'what would happen if'],
      ['jak *gdyby* nigdy nic', 'как ни в чём не бывало', 'as if nothing had happened'],
    ]
  ),
  'chyba że': page(
    [
      'Plan jest gotowy, ale jedna rzecz może go zmienić.',
      'План есть, но одно обстоятельство может его отменить.',
      'There’s a plan, but one thing could change it.',
    ],
    [
      [
        'przyjdę, *chyba że* zachoruję',
        'приду, если только не заболею',
        'I’ll come unless I fall ill',
      ],
      [
        'jedziemy rowerami, *chyba że* będzie lało',
        'едем на велосипедах, если только не будет ливня',
        'we’re cycling unless it pours',
      ],
      [
        'zostanę, *chyba że* przeszkadzam',
        'я останусь, если только не мешаю',
        'I’ll stay, unless I’m in the way',
      ],
      [
        '*chyba że* masz lepszy pomysł',
        'если только у тебя нет идеи получше',
        'unless you have a better idea',
      ],
    ],
    [
      [
        'Sklep jest czynny do dziewiątej, *chyba że* to niedziela niehandlowa.',
        'Магазин работает до девяти, если только это не неторговое воскресенье.',
        'The shop is open until nine, unless it’s one of the Sundays when shops are closed.',
      ],
      [
        'Nie otwieram drzwi bez zapowiedzi, *chyba że* pachnie jabłecznikiem.',
        'Без предупреждения дверь не открываю, разве что за ней пахнет яблочным пирогом.',
        'I don’t open the door to unexpected visitors, unless I can smell apple pie.',
      ],
      [
        'Karolina mówi bez przerwy, *chyba że* akurat pije herbatę.',
        'Каролина говорит без остановки, если только не пьёт в этот момент чай.',
        'Karolina never stops talking, unless she happens to be drinking tea.',
      ],
    ],
    [
      ['*chyba że* się mylę', 'если только я не ошибаюсь', 'unless I’m mistaken'],
      ['*chyba że* tak', 'ну, разве что так', 'well, in that case'],
    ],
    [
      'В русском здесь есть «не», а в польском его нет: chyba że będzie padać – «если только не пойдёт дождь». Запятая стоит перед chyba.',
      'It already means “if not”, so don’t add nie: chyba że będzie padać is “unless it rains”. The comma goes before chyba.',
    ]
  ),
  'pod warunkiem, że': page(
    [
      'Mówisz „tak”, ale najpierw ktoś musi coś zrobić.',
      '«Да», но с оговоркой: сначала нужно кое-что выполнить.',
      'A yes with a string attached: somebody has to do something first.',
    ],
    [
      [
        'przyjdę *pod warunkiem, że* będzie cicho',
        'приду при условии, что будет тихо',
        'I’ll come on condition that it’s quiet',
      ],
      [
        'zgoda, ale *pod warunkiem, że* płacimy po połowie',
        'хорошо, но при условии, что платим пополам',
        'all right, but on condition that we split the bill',
      ],
      ['*pod warunkiem, że* zdążymy', 'при условии, что мы успеем', 'provided we make it in time'],
      [
        '*pod warunkiem, że* nikt się nie dowie',
        'при условии, что никто не узнает',
        'on condition that nobody finds out',
      ],
    ],
    [
      [
        'Sklep przyjmie zwrot *pod warunkiem, że* mamy paragon.',
        'Магазин примет возврат при условии, что у нас есть чек.',
        'The shop will take it back on condition that we have the receipt.',
      ],
      [
        'Teściowa zostanie do jutra *pod warunkiem, że* nikt nie będzie jej pomagał w kuchni.',
        'Тёща останется до завтра при условии, что никто не будет помогать ей на кухне.',
        'My mother-in-law will stay until tomorrow on condition that nobody helps her in the kitchen.',
      ],
      [
        'Pan Rudek lubi dzieci *pod warunkiem, że* śpią.',
        'Рудек любит детей при условии, что они спят.',
        'Rudek likes children, provided they’re asleep.',
      ],
    ],
    [
      ['tylko *pod warunkiem, że*', 'только при условии, что', 'only on condition that'],
      ['ale *pod warunkiem, że*', 'но при условии, что', 'but on condition that'],
    ],
    [
      '«При условии» – pod warunkiem, «при одном условии» – pod jednym warunkiem. Предлог przy здесь не подходит.',
      '“On one condition” is pod jednym warunkiem, so it’s pod where English has on.',
    ]
  ),
  dopóki: page(
    [
      'Jedna rzecz trwa tak długo jak druga. „Dopóki nie” znaczy: aż do tej chwili.',
      'Одно длится столько же, сколько другое. А dopóki nie – это «пока не»: до того самого момента.',
      'One thing lasts exactly as long as another. With nie it means “until”.',
    ],
    [
      [
        '*dopóki* pada, siedzimy tutaj',
        'пока идёт дождь, сидим здесь',
        'as long as it’s raining, we’re staying here',
      ],
      [
        'nie wychodź, *dopóki* nie zadzwonię',
        'не выходи, пока я не позвоню',
        'don’t leave until I call',
      ],
      ['*dopóki* mam siłę', 'пока у меня есть силы', 'as long as I have the strength'],
      ['jedz, *dopóki* ciepłe', 'ешь, пока не остыло', 'eat it while it’s warm'],
    ],
    [
      [
        'Proszę nie wstawać, *dopóki* autobus się nie zatrzyma.',
        'Пожалуйста, не вставайте, пока автобус не остановится.',
        'Please stay in your seat until the bus stops.',
      ],
      [
        '*Dopóki* Bociana ćwiczy za ścianą, radio jest nam niepotrzebne.',
        'Пока Бочана репетирует за стеной, радио нам ни к чему.',
        'As long as Bociana is practising next door, we don’t need a radio.',
      ],
      [
        'Syn nie zaśnie, *dopóki* nie usłyszy całej bajki. Ja zasypiam w połowie.',
        'Сын не уснёт, пока не услышит сказку целиком. Я засыпаю на середине.',
        'My son won’t go to sleep until he’s heard the whole story. I nod off halfway through.',
      ],
    ],
    [
      ['*dopóki* nie', 'пока не', 'until'],
      ['*dopóki* można', 'пока можно', 'while you still can'],
    ]
  ),
  odkąd: page(
    [
      'Od tego momentu i dalej, aż do dziś.',
      'С какого-то момента и до сих пор.',
      'From a certain moment right up to now.',
    ],
    [
      ['*odkąd* tu mieszkam', 'с тех пор как я здесь живу', 'since I’ve lived here'],
      [
        '*odkąd* wyjechała, jest cicho',
        'с тех пор как она уехала, здесь тихо',
        'it’s been quiet since she left',
      ],
      [
        '*odkąd* nie piję kawy, lepiej śpię',
        'с тех пор как я не пью кофе, я лучше сплю',
        'I’ve been sleeping better since I gave up coffee',
      ],
      [
        '*odkąd* pan tu pracuje?',
        'с какого времени вы здесь работаете?',
        'how long have you been working here?',
      ],
    ],
    [
      [
        '*Odkąd* zapisałem się na siłownię, mam bardzo ładną torbę sportową.',
        'С тех пор как я записался в спортзал, у меня очень красивая спортивная сумка.',
        'Ever since I joined the gym, I’ve had a very nice sports bag.',
      ],
      [
        '*Odkąd* biorę te tabletki, nie boli mnie głowa.',
        'С тех пор как я принимаю эти таблетки, голова не болит.',
        'Since I started taking these tablets, I haven’t had any headaches.',
      ],
      [
        'Pogoda jest piękna, *odkąd* wróciliśmy z urlopu.',
        'Погода прекрасная – с тех самых пор, как мы вернулись из отпуска.',
        'The weather has been beautiful ever since we got back from our holiday.',
      ],
    ],
    [
      ['*odkąd* pamiętam', 'сколько себя помню', 'for as long as I can remember'],
      ['*odkąd* się urodził', 'с самого рождения', 'ever since he was born'],
    ],
    [
      'Похоже на «откуда», но «откуда ты?» – skąd jesteś? А odkąd в вопросе – «с каких пор?».',
      'In a question it means “since when”. “Where from” is a different word: skąd jesteś?',
    ]
  ),
  'poza tym': page(
    [
      'Dodaje jeszcze jeden powód albo jeszcze jedną informację.',
      'Добавляет ещё один довод или ещё одну подробность.',
      'It adds one more reason or one more detail.',
    ],
    [
      ['*poza tym* jest już późno', 'к тому же уже поздно', 'besides, it’s late'],
      ['a co *poza tym*?', 'а в остальном как дела?', 'and how are things otherwise?'],
      [
        '*poza tym* wszystko w porządku',
        'в остальном всё в порядке',
        'apart from that, everything’s fine',
      ],
      [
        'boli mnie noga, *poza tym* czuję się dobrze',
        'болит нога, а в остальном я чувствую себя хорошо',
        'my leg hurts, but otherwise I feel fine',
      ],
    ],
    [
      [
        'Kaloryfer jest zimny, okno się nie zamyka, ale *poza tym* pokój jest bardzo przytulny.',
        'Батарея холодная, окно не закрывается, но в остальном комната очень уютная.',
        'The radiator’s cold and the window won’t shut, but apart from that the room is very cosy.',
      ],
      [
        'Nie kupujmy tej kanapy. Jest droga, a *poza tym* nie przejdzie przez drzwi.',
        'Давай не будем покупать этот диван. Он дорогой, а кроме того, не пройдёт в дверь.',
        'Let’s not buy that sofa. It’s expensive, and besides, it won’t fit through the door.',
      ],
      [
        'W weekend sprzątam piwnicę. *Poza tym* nie mam żadnych planów, więc proszę dzwonić.',
        'В выходные я навожу порядок в подвале. Других планов у меня нет, так что звоните.',
        'This weekend I’m clearing out the cellar. Apart from that I have no plans, so please do call.',
      ],
    ],
    [
      ['a *poza tym*', 'а кроме того', 'and besides'],
      ['*poza tym* nic nowego', 'а так ничего нового', 'otherwise nothing new'],
    ],
    [
      'После poza – творительный: poza tym. А oprócz требует родительного: oprócz tego.',
      'Poza takes the instrumental: poza tym. Oprócz can mean the same, but it takes the genitive: oprócz tego.',
    ]
  ),
  oprócz: page(
    [
      'Wszystko albo wszyscy, tylko nie to jedno. Czasem odwrotnie: to i jeszcze coś.',
      'Все, за исключением кого-то одного. А иногда наоборот: и это, и ещё кое-что.',
      'Everyone or everything but one. Sometimes the opposite: this and something more.',
    ],
    [
      ['wszyscy *oprócz* mnie', 'все, кроме меня', 'everyone except me'],
      ['codziennie *oprócz* niedziel', 'ежедневно, кроме воскресений', 'every day except Sundays'],
      ['nic *oprócz* kurzu', 'ничего, кроме пыли', 'nothing but dust'],
      [
        '*oprócz* chleba kup też mleko',
        'кроме хлеба, купи ещё молока',
        'buy some milk as well as the bread',
      ],
    ],
    [
      [
        'Zabrałem na wakacje wszystko *oprócz* biletów.',
        'Я взял в отпуск всё, кроме билетов.',
        'I took everything on holiday except the tickets.',
      ],
      [
        '*Oprócz* dowodu osobistego proszę przynieść dwa zdjęcia.',
        'Кроме удостоверения личности, принесите, пожалуйста, две фотографии.',
        'Apart from your ID card, please bring two photos.',
      ],
      [
        'Na weselu tańczyli wszyscy *oprócz* pana młodego. Pilnował tortu.',
        'На свадьбе танцевали все, кроме жениха. Он охранял торт.',
        'Everybody danced at the wedding except the groom. He was guarding the cake.',
      ],
    ],
    [
      ['nikt *oprócz* ciebie', 'никто, кроме тебя', 'nobody but you'],
      ['wszystko *oprócz* tego', 'всё, кроме этого', 'everything but this'],
    ]
  ),
  zamiast: page(
    [
      'Miało być jedno, a jest drugie.',
      'Должно было быть одно, а получилось другое.',
      'You were going to have or do one thing, and it’s another.',
    ],
    [
      [
        '*zamiast* kawy poproszę herbatę',
        'вместо кофе мне, пожалуйста, чай',
        'tea instead of coffee, please',
      ],
      [
        '*zamiast* spać, czytam',
        'вместо того чтобы спать, я читаю',
        'I’m reading instead of sleeping',
      ],
      [
        '*zamiast* mnie przyjdzie siostra',
        'вместо меня придёт сестра',
        'my sister will come instead of me',
      ],
      ['*zamiast* pisać, zadzwoń', 'чем писать, лучше позвони', 'don’t write, just call'],
    ],
    [
      [
        '*Zamiast* stać w kolejce, złożyłam wniosek przez internet.',
        'Вместо того чтобы стоять в очереди, я подала заявление через интернет.',
        'Instead of standing in the queue, I submitted the application online.',
      ],
      [
        'Dzejson *zamiast* kwiatów przyniósł jubilatce hantle. Przynajmniej różowe.',
        'Вместо цветов Джейсон принёс имениннице гантели. Хорошо хоть розовые.',
        'Instead of flowers, Dzejson brought the birthday girl dumbbells. At least they were pink.',
      ],
      [
        'W parku *zamiast* ławek postawili leżaki i teraz nikt nie wraca do biura.',
        'В парке вместо скамеек поставили шезлонги, и теперь никто не возвращается в офис.',
        'They’ve put deckchairs in the park instead of benches, and now nobody goes back to the office.',
      ],
    ],
    [
      ['*zamiast* tego', 'вместо этого', 'instead'],
      ['*zamiast* się cieszyć', 'вместо того чтобы радоваться', 'instead of being glad'],
    ],
    [
      '«Вместо того чтобы ждать» – просто zamiast czekać, без żeby.',
      'After zamiast put a plain infinitive, zamiast czekać, “instead of waiting”, or a noun in the genitive: zamiast kawy.',
    ]
  ),
  'z powodu': page(
    [
      'Po tych słowach jest przyczyna, zwykle niezbyt wesoła.',
      'После этих слов называют причину, чаще всего неприятную.',
      'What follows is the reason, and it’s usually not a happy one.',
    ],
    [
      ['*z powodu* remontu', 'из-за ремонта', 'because of building work'],
      ['*z powodu* przeziębienia', 'из-за простуды', 'because of a cold'],
      ['*z powodu* złej pogody', 'из-за плохой погоды', 'because of bad weather'],
      ['płakać *z powodu* filmu', 'плакать из-за фильма', 'to cry over a film'],
      ['*z jakiego powodu*?', 'по какой причине?', 'for what reason?'],
    ],
    [
      [
        '*Z powodu* śniegu pociąg do Zakopanego ma godzinę opóźnienia.',
        'Из-за снега поезд в Закопане опаздывает на час.',
        'Because of the snow, the train to Zakopane is running an hour late.',
      ],
      [
        'Operę przerwano *z powodu* telefonu na scenie. Do Bociany dzwoniła mama.',
        'Оперу прервали из-за телефона на сцене. Бочане звонила мама.',
        'The opera was stopped because of a phone ringing on stage. It was Bociana’s mum.',
      ],
      [
        'Spóźniłam się na zebranie *z powodu* kolejki w piekarni. Dla was też coś mam.',
        'Я опоздала на собрание из-за очереди в булочной. Вам я тоже кое-что принесла.',
        'I was late for the meeting because of the queue at the baker’s. I’ve got something for you too.',
      ],
    ],
    [
      ['*z powodu* braku miejsc', 'из-за отсутствия мест', 'because there are no places left'],
      ['*z tego powodu*', 'по этой причине', 'for this reason'],
    ],
    [
      'Это не «по поводу»: «звоню по поводу работы» – dzwonię w sprawie pracy. А z powodu pracy – «из-за работы».',
      'When the reason is a good one, use dzięki: dzięki tobie, “thanks to you”. Z powodu usually brings snow, repairs and other trouble.',
    ]
  ),
  wbrew: page(
    [
      'Ktoś radził albo obiecywał jedno, a stało się coś innego.',
      'Советовали или обещали одно, а вышло наоборот.',
      'People advised or promised one thing, and the opposite happened.',
    ],
    [
      ['*wbrew* radom lekarza', 'вопреки советам врача', 'against the doctor’s advice'],
      ['*wbrew* przepisom', 'в нарушение правил', 'against the rules'],
      ['*wbrew* mojej woli', 'против моей воли', 'against my will'],
      ['*wbrew* temu, co mówią', 'вопреки тому, что говорят', 'contrary to what people say'],
      ['*wbrew* wszystkiemu', 'вопреки всему', 'in spite of everything'],
    ],
    [
      [
        '*Wbrew* obietnicom właściciel nie naprawił pieca, więc napisałam do niego jeszcze raz.',
        'Вопреки обещаниям, хозяин квартиры не починил котёл, так что я написала ему ещё раз.',
        'Contrary to his promises, the landlord hasn’t repaired the boiler, so I’ve written to him again.',
      ],
      [
        'Profesor *wbrew* zwyczajowi przyszedł wcześniej. Niestety do teatru, a nie na wykład.',
        'Профессор, вопреки обыкновению, пришёл заранее. Жаль, что в театр, а не на лекцию.',
        'Contrary to his habit, the professor arrived early. Unfortunately, at the theatre and not at his lecture.',
      ],
      [
        'Ten ser *wbrew* nazwie nie jest ani górski, ani wędzony. Nie jest nawet serem.',
        'Этот сыр, вопреки названию, не горный и не копчёный. Это даже не сыр.',
        'Contrary to its name, this cheese is neither smoked nor from the mountains. It isn’t even cheese.',
      ],
    ],
    [
      ['*wbrew* pozorom', 'вопреки первому впечатлению', 'contrary to appearances'],
      ['*wbrew* rozsądkowi', 'вопреки здравому смыслу', 'against common sense'],
    ]
  ),
  według: page(
    [
      'Po tym słowie mówisz, kto tak uważa albo gdzie tak napisano.',
      'Указывает, кто так считает или где так написано.',
      'It says whose opinion it is, or where it’s written.',
    ],
    [
      ['*według* mnie', 'по-моему', 'in my opinion'],
      ['*według* przepisu babci', 'по бабушкиному рецепту', 'following Grandma’s recipe'],
      [
        '*według* lekarza to nic groźnego',
        'врач считает, что ничего страшного',
        'according to the doctor, it’s nothing serious',
      ],
      ['ułożyć *według* daty', 'разложить по датам', 'to arrange by date'],
      [
        '*według* najnowszych badań',
        'по данным последних исследований',
        'according to the latest research',
      ],
    ],
    [
      [
        '*Według* umowy czynsz płacimy do dziesiątego dnia miesiąca.',
        'По договору мы платим за квартиру до десятого числа.',
        'Under the contract, we pay the rent by the tenth of the month.',
      ],
      [
        '*Według* Dzejsona ta fryzura odejmuje mi dziesięć lat. Mam dwadzieścia cztery.',
        'По словам Джейсона, эта стрижка молодит меня на десять лет. Мне двадцать четыре.',
        'According to Dzejson, this haircut takes ten years off me. I’m twenty-four.',
      ],
      [
        'Upiekłam chleb dokładnie *według* przepisu, ale zdjęcie było chyba z innego.',
        'Я испекла хлеб точно по рецепту, но фотография, кажется, была от другого.',
        'I baked the bread exactly by the recipe, but I think the photo came from a different one.',
      ],
    ],
    [
      ['*według* planu', 'по плану', 'according to plan'],
      ['*według* prognozy', 'по прогнозу', 'according to the forecast'],
    ]
  ),
  'między innymi': page(
    [
      'Wymieniasz tylko kilka rzeczy, ale jest ich więcej. Na piśmie często skrót: m.in.',
      'Называют только часть списка, а он длиннее. На письме часто сокращают: m.in.',
      'You name just a few things out of a longer list. In writing it’s often shortened to m.in.',
    ],
    [
      [
        'kupiłam *między innymi* ser',
        'я купила, среди прочего, сыр',
        'I bought cheese, among other things',
      ],
      [
        'był *między innymi* w Japonii',
        'он побывал в том числе и в Японии',
        'he’s been to Japan, among other places',
      ],
      [
        'mówiliśmy *między innymi* o tobie',
        'мы говорили в том числе и о тебе',
        'we talked about you, among other things',
      ],
      ['*między innymi* dzięki niej', 'в том числе благодаря ей', 'partly thanks to her'],
    ],
    [
      [
        'Na tym kursie uczymy się *między innymi* gramatyki, wymowy i cierpliwości.',
        'На этом курсе мы учимся, среди прочего, грамматике, произношению и терпению.',
        'On this course we learn grammar, pronunciation and patience, among other things.',
      ],
      [
        'Do wniosku trzeba dołączyć *między innymi* zdjęcie i kopię umowy.',
        'К заявлению нужно приложить, среди прочего, фотографию и копию договора.',
        'Among other things, you need to attach a photo and a copy of your contract.',
      ],
      [
        'Teodor ma *między innymi* listę swoich list. Alfabetyczną.',
        'У Теодора есть, среди прочего, список его списков. По алфавиту.',
        'Among other things, Teodor has a list of his lists. In alphabetical order.',
      ],
    ],
    [
      ['*między innymi* dlatego', 'в том числе и поэтому', 'that’s one of the reasons'],
      ['*między innymi* po to, żeby', 'в том числе для того, чтобы', 'partly in order to'],
    ]
  ),
  'przede wszystkim': page(
    [
      'To jest najważniejsze, dopiero potem cała reszta.',
      'Это самое главное, а всё остальное потом.',
      'This matters most, and everything else comes after it.',
    ],
    [
      ['*przede wszystkim* dziękuję', 'прежде всего – спасибо', 'first of all, thank you'],
      ['*przede wszystkim* spokojnie', 'главное – спокойно', 'above all, stay calm'],
      [
        'potrzebuję *przede wszystkim* czasu',
        'прежде всего мне нужно время',
        'what I need most is time',
      ],
      [
        'to *przede wszystkim* twoja zasługa',
        'это прежде всего твоя заслуга',
        'it’s mostly thanks to you',
      ],
    ],
    [
      [
        'Szefowa ceni *przede wszystkim* punktualność, dlatego zebranie zaczęło się bez niej.',
        'Начальница ценит прежде всего пунктуальность, поэтому собрание началось без неё.',
        'Our boss values punctuality above all, so the meeting started without her.',
      ],
      [
        'Przy wysokiej gorączce trzeba *przede wszystkim* dużo pić.',
        'При высокой температуре нужно прежде всего много пить.',
        'With a high temperature, the most important thing is to drink plenty.',
      ],
      [
        'W tej restauracji płaci się *przede wszystkim* za widok, bo ryby prawie nie widać.',
        'В этом ресторане платят прежде всего за вид, потому что рыбу почти не видно.',
        'In this restaurant you pay above all for the view, because you can hardly see the fish.',
      ],
    ],
    [
      ['ale *przede wszystkim*', 'но прежде всего', 'but above all'],
      [
        'chodzi *przede wszystkim* o pieniądze',
        'дело прежде всего в деньгах',
        'it’s mainly about money',
      ],
    ]
  ),
  zwłaszcza: page(
    [
      'Mówisz o wielu rzeczach, ale jedną pokazujesz palcem, bo pasuje najlepiej.',
      'Речь о многом, но одно хочется выделить: к нему это подходит больше всего.',
      'It’s true of many things, but of this one most of all.',
    ],
    [
      ['*zwłaszcza* wieczorem', 'особенно вечером', 'especially in the evening'],
      ['*zwłaszcza* ty', 'особенно ты', 'especially you'],
      ['*zwłaszcza* za granicą', 'особенно за границей', 'especially abroad'],
      [
        '*zwłaszcza* kiedy nikt nie patrzy',
        'особенно когда никто не смотрит',
        'especially when nobody’s looking',
      ],
    ],
    [
      [
        'Uważaj na schodach, *zwłaszcza* na ostatnim stopniu, bo go nie ma.',
        'Осторожнее на лестнице, особенно на последней ступеньке, потому что её нет.',
        'Be careful on the stairs, especially on the last step, because it’s missing.',
      ],
      [
        'W centrum trudno zaparkować, *zwłaszcza* w piątek po południu.',
        'В центре трудно припарковаться, особенно в пятницу после обеда.',
        'It’s hard to park in the centre, especially on Friday afternoons.',
      ],
      [
        'Pan Rudek nie lubi hałasu, *zwłaszcza* wesołego.',
        'Рудек не любит шума, особенно весёлого.',
        'Rudek dislikes noise, especially the cheerful kind.',
      ],
    ],
    [
      ['*zwłaszcza* że', 'тем более что', 'especially since'],
      ['*zwłaszcza* teraz', 'особенно сейчас', 'especially now'],
    ],
    [
      'Zwłaszcza выделяет одно из многих. «Особенно вкусный» – wyjątkowo smaczny, а «не особенно» – nieszczególnie или niezbyt.',
      'Zwłaszcza picks one out of many. “Especially tasty” is wyjątkowo smaczny, and “not especially” is nieszczególnie.',
    ]
  ),
  raczej: page(
    [
      'Nie na sto procent, ale tak mi się wydaje. Albo wybór: bardziej to niż tamto.',
      'Не на сто процентов, но похоже, что так. Или при выборе: больше это, чем то.',
      'Not a hundred per cent, but it looks that way. Or, when choosing: more this than that.',
    ],
    [
      ['*raczej* tak', 'скорее да', 'probably, yes'],
      ['*raczej* dziś niż jutro', 'скорее сегодня, чем завтра', 'today rather than tomorrow'],
      ['jest *raczej* nieśmiały', 'он довольно застенчивый', 'he’s rather shy'],
      ['*raczej* nie zdążymy', 'вряд ли мы успеем', 'we probably won’t make it'],
    ],
    [
      [
        '*Raczej* nie zadzwonię dziś do dentysty. On też zasłużył na spokojny dzień.',
        'Сегодня я, пожалуй, не буду звонить стоматологу. Он тоже заслужил спокойный день.',
        'I don’t think I’ll call the dentist today. He deserves a quiet day too.',
      ],
      [
        'Te jabłka są *raczej* kwaśne, ale do ciasta idealne.',
        'Эти яблоки скорее кислые, но для пирога в самый раз.',
        'These apples are on the sour side, but they’re perfect for baking.',
      ],
      [
        'Dzejson jest *raczej* spokojny, dopóki ktoś nie powie, że ostrzyże się sam.',
        'Джейсон, в общем, человек спокойный, пока кто-нибудь не скажет, что подстрижётся сам.',
        'Dzejson is a fairly calm person, until somebody says they’ll cut their own hair.',
      ],
    ],
    [
      ['*raczej* nie', 'скорее нет, вряд ли', 'probably not'],
      ['*raczej* rzadko', 'довольно редко', 'not very often'],
    ],
    [
      'Raczej – «скорее» только при выборе или догадке. Поторопить – szybciej! А raczej nie – вежливый способ сказать «нет».',
      'Raczej nie sounds open, but it usually means no: raczej nie przyjdę is “I don’t think I’ll come”.',
    ]
  ),
  chyba: page(
    [
      'Tak myślę, ale głowy za to nie dam.',
      'Мне так кажется, но ручаться не стану.',
      'I think so, but I wouldn’t bet on it.',
    ],
    [
      ['*chyba* tak', 'наверное, да', 'I think so'],
      ['*chyba* nie', 'наверное, нет', 'I don’t think so'],
      ['*chyba* pada', 'кажется, идёт дождь', 'I think it’s raining'],
      ['*chyba* się zgubiliśmy', 'кажется, мы заблудились', 'I think we’re lost'],
      ['*chyba* żartujesz!', 'ты, наверное, шутишь!', 'you must be joking!'],
    ],
    [
      [
        'Ten mail to *chyba* oszustwo, bank nie prosi o hasło.',
        'Это письмо, похоже, от мошенников: банк не спрашивает пароль.',
        'I think this email is a scam, a bank doesn’t ask for your password.',
      ],
      [
        '„*Chyba* zostawiłem telefon w domu” – powiedział profesor do telefonu.',
        '«Кажется, я забыл телефон дома», – сказал профессор в телефон.',
        '“I think I’ve left my phone at home,” the professor said into his phone.',
      ],
      [
        'Robi się późno, *chyba* zamówię taksówkę.',
        'Уже поздно, я, наверное, закажу такси.',
        'It’s getting late, I think I’ll get a taxi.',
      ],
    ],
    [
      ['*chyba* pierwszy raz', 'кажется, впервые', 'for the first time, I think'],
      ['*chyba* coś jest nie tak', 'кажется, что-то не так', 'I think something’s wrong'],
    ],
    [
      'Na pewno похоже на «наверное», но значит «точно, наверняка». «Наверное, приду» – chyba przyjdę.',
      'Chyba is a guess, na pewno is certain: chyba przyjdę, “I think I’ll come”, na pewno przyjdę, “I’ll definitely come”.',
    ]
  ),
  prawdopodobnie: page(
    [
      'To samo co „chyba”, tylko poważniej, jak w wiadomościach.',
      'То же, что chyba, только серьёзнее: так говорят в новостях и пишут в письмах.',
      'The same as chyba, only more serious, the way they say it on the news.',
    ],
    [
      ['*prawdopodobnie* jutro', 'вероятно, завтра', 'probably tomorrow'],
      ['*prawdopodobnie* zapomniał', 'он, вероятно, забыл', 'he’s probably forgotten'],
      ['jest *prawdopodobnie* w drodze', 'он, вероятно, уже в пути', 'he’s probably on his way'],
      ['to *prawdopodobnie* pomyłka', 'это, вероятно, ошибка', 'it’s probably a mistake'],
    ],
    [
      [
        'Paczka *prawdopodobnie* przyjdzie w czwartek, ale kurier nic nie obiecuje.',
        'Посылка, вероятно, придёт в четверг, но курьер ничего не обещает.',
        'The parcel will probably come on Thursday, but the courier isn’t promising anything.',
      ],
      [
        'To *prawdopodobnie* najstarszy dom w mieście, a na pewno najzimniejszy.',
        'Это, вероятно, самый старый дом в городе и уж точно самый холодный.',
        'This is probably the oldest house in town, and definitely the coldest.',
      ],
      [
        'Teodor obliczył, że *prawdopodobnie* się spóźnimy. Liczył tak dokładnie, że miał rację.',
        'Теодор подсчитал, что мы, вероятно, опоздаем. Считал он так тщательно, что оказался прав.',
        'Teodor worked out that we’d probably be late. He did it so carefully that he was right.',
      ],
    ],
    [
      ['*prawdopodobnie* nie', 'вероятно, нет', 'probably not'],
      ['*prawdopodobnie* dlatego', 'вероятно, поэтому', 'that’s probably why'],
    ],
    [
      'Это не «правдоподобно»: правдоподобная история – wiarygodna historia. А prawdopodobnie – просто «вероятно».',
      'It’s a long word, so mind the stress: prawdopoDOBnie, the last syllable but one. In everyday talk people more often say chyba.',
    ]
  ),
  'w każdym razie': page(
    [
      'Nieważne, jak było z resztą. To jedno jest pewne.',
      'Как бы там ни было, а вот это точно.',
      'Whatever the rest may be, this much is certain.',
    ],
    [
      ['*w każdym razie* dziękuję', 'в любом случае спасибо', 'thank you anyway'],
      ['*w każdym razie* zadzwoń', 'в любом случае позвони', 'call me in any case'],
      [
        '*w każdym razie* już po wszystkim',
        'как бы там ни было, всё позади',
        'at any rate, it’s over now',
      ],
      [
        'nie dziś, *w każdym razie* nie teraz',
        'не сегодня, во всяком случае не сейчас',
        'not today, at any rate not now',
      ],
    ],
    [
      [
        'Nie pamiętam tytułu filmu. *W każdym razie* na końcu wszyscy tańczą.',
        'Не помню, как называется фильм. В общем, в конце все танцуют.',
        'I can’t remember the title of the film. Anyway, at the end everybody dances.',
      ],
      [
        'Może się spóźnię, ale *w każdym razie* będę.',
        'Может, я и опоздаю, но в любом случае буду.',
        'I may be late, but I’ll be there in any case.',
      ],
      [
        'Dzejson mówi, że to modna fryzura. *W każdym razie* uszy mam teraz na widoku.',
        'Джейсон говорит, что это модная стрижка. Во всяком случае, уши у меня теперь на виду.',
        'Dzejson says it’s a fashionable haircut. At any rate, my ears are on show now.',
      ],
    ],
    [
      ['ale *w każdym razie*', 'но в любом случае', 'but in any case'],
      ['no, *w każdym razie*', 'ну, в общем', 'well, anyway'],
    ],
    [
      '«На всякий случай» – это na wszelki wypadek. А w każdym razie – «в любом случае, как бы там ни было».',
      'Don’t mix it up with na wszelki wypadek, “just in case”: biorę parasol na wszelki wypadek.',
    ]
  ),
  'z drugiej strony': page(
    [
      'Patrzysz na tę samą sprawę jeszcze raz i widzisz inny argument.',
      'Тот же вопрос, но теперь на ум приходит и другой довод.',
      'You look at the same matter again and see another argument.',
    ],
    [
      [
        'z jednej strony tak, *z drugiej strony* nie',
        'с одной стороны, да, с другой – нет',
        'on the one hand yes, on the other no',
      ],
      [
        '*z drugiej strony* rozumiem go',
        'с другой стороны, я его понимаю',
        'on the other hand, I understand him',
      ],
      [
        '*z drugiej strony* mamy czas',
        'с другой стороны, время у нас есть',
        'on the other hand, we do have time',
      ],
      [
        '*z drugiej strony* czemu nie?',
        'с другой стороны, почему бы и нет?',
        'on the other hand, why not?',
      ],
    ],
    [
      [
        'Mieszkanie jest małe, ale *z drugiej strony* sprzątam je w kwadrans.',
        'Квартира маленькая, но, с другой стороны, уборка занимает четверть часа.',
        'The flat is small, but on the other hand I can clean it in fifteen minutes.',
      ],
      [
        'Ta praca jest dobrze płatna. *Z drugiej strony* dojazd zajmuje dwie godziny.',
        'Эта работа хорошо оплачивается. С другой стороны, дорога занимает два часа.',
        'The job is well paid. On the other hand, it takes two hours to get there.',
      ],
      [
        'Pan Rudek narzeka na gości, ale *z drugiej strony* kupił szóste krzesło.',
        'Рудек ворчит на гостей, но, с другой стороны, купил шестой стул.',
        'Rudek grumbles about visitors, but on the other hand he’s bought a sixth chair.',
      ],
    ],
    [
      ['ale *z drugiej strony*', 'но с другой стороны', 'but on the other hand'],
      [
        'spojrzeć na coś *z drugiej strony*',
        'взглянуть на что-то с другой стороны',
        'to look at something from the other side',
      ],
    ],
    [
      'О месте говорят иначе: «на другой стороне улицы» – po drugiej stronie ulicy.',
      'It’s for arguments. When you mean a place, use po: po drugiej stronie ulicy, “on the other side of the street”.',
    ]
  ),
  coraz: page(
    [
      'Stoi przed „lepszy”, „gorszy”, „więcej” i mówi, że to się ciągle zmienia.',
      'Стоит перед словами вроде «лучше» и «больше»: с каждым днём это заметнее.',
      'It stands before words like “better” or “bigger” and says that the change goes on and on.',
    ],
    [
      ['*coraz* lepiej', 'всё лучше', 'better and better'],
      ['*coraz* drożej', 'всё дороже', 'more and more expensive'],
      ['*coraz* więcej ludzi', 'всё больше людей', 'more and more people'],
      ['jest *coraz* zimniej', 'становится всё холоднее', 'it’s getting colder and colder'],
      ['*coraz* krótsze wakacje', 'отпуск всё короче', 'holidays that get shorter and shorter'],
    ],
    [
      [
        'Robi się *coraz* ciemniej, wracajmy do domu.',
        'Становится всё темнее, пойдём домой.',
        'It’s getting darker and darker, let’s go home.',
      ],
      [
        'Moje notatki są *coraz* krótsze. Dziś zapisałem tylko datę, i to wczorajszą.',
        'Мои конспекты становятся всё короче. Сегодня я записал только дату, да и то вчерашнюю.',
        'My notes are getting shorter and shorter. Today I only wrote the date, and it was yesterday’s.',
      ],
      [
        'Szarlotka piecze *coraz* większe torty. Ostatni wnosiliśmy przez okno.',
        'Шарлотка печёт торты всё больше и больше. Последний мы заносили через окно.',
        'Szarlotka’s cakes are getting bigger and bigger. We had to bring the last one in through the window.',
      ],
    ],
    [
      ['*coraz* częściej', 'всё чаще', 'more and more often'],
      ['*coraz* bardziej', 'всё больше, всё сильнее', 'more and more'],
      ['*coraz* mniej czasu', 'всё меньше времени', 'less and less time'],
    ],
    [
      '«Всё лучше и лучше» – просто coraz lepiej: без wszystko и без повтора.',
      'Don’t repeat the word as in English: “better and better” is coraz lepiej, “more and more expensive” is coraz droższy.',
    ]
  ),
  przynajmniej: page(
    [
      'Nie wszystko się udało, ale chociaż to jedno. Z liczbą: nie mniej niż tyle.',
      'Не всё вышло, но хоть что-то хорошее есть. А с числом – «не меньше чем».',
      'Not everything went well, but there’s one good thing. With a number: no fewer than that.',
    ],
    [
      ['*przynajmniej* spróbuj', 'хотя бы попробуй', 'at least try'],
      ['*przynajmniej* raz w tygodniu', 'хотя бы раз в неделю', 'at least once a week'],
      ['*przynajmniej* nie pada', 'хорошо хоть дождя нет', 'at least it isn’t raining'],
      [
        'jest ich *przynajmniej* dziesięć',
        'их как минимум десять',
        'there are at least ten of them',
      ],
    ],
    [
      [
        'Na lotnisku bądź *przynajmniej* dwie godziny przed odlotem.',
        'В аэропорту будь как минимум за два часа до вылета.',
        'Be at the airport at least two hours before departure.',
      ],
      [
        'Grzybów nie było, ale *przynajmniej* znaleźliśmy samochód.',
        'Грибов не было, но мы хотя бы нашли машину.',
        'There were no mushrooms, but at least we found the car.',
      ],
      [
        'Bociana zapomniała słów, ale *przynajmniej* zrobiła to bardzo głośno.',
        'Бочана забыла слова, но, по крайней мере, сделала это очень громко.',
        'Bociana forgot the words, but at least she did it very loudly.',
      ],
    ],
    [
      ['*przynajmniej* tyle', 'и на том спасибо', 'that’s something, at least'],
      ['*przynajmniej* na razie', 'по крайней мере пока', 'at least for now'],
    ],
    [
      'Не путай с bynajmniej, это «вовсе не»: bynajmniej nie jestem zły. Их путают даже поляки.',
      'Don’t mix it up with bynajmniej, “not at all”: bynajmniej nie jestem zły. Even Poles confuse them.',
    ]
  ),
  nawet: page(
    [
      'Pokazuje coś, czego nikt się nie spodziewał.',
      'Выделяет то, чего никто не ожидал.',
      'It points to something nobody expected.',
    ],
    [
      ['*nawet* nie pytaj', 'даже не спрашивай', 'don’t even ask'],
      ['*nawet* ja to rozumiem', 'даже я это понимаю', 'even I understand that'],
      ['*nawet* w niedzielę', 'даже в воскресенье', 'even on Sunday'],
      ['*nawet* jeśli przegramy', 'даже если мы проиграем', 'even if we lose'],
      ['*nawet* nie zadzwonił', 'он даже не позвонил', 'he didn’t even call'],
    ],
    [
      [
        'Ten hotel jest tani *nawet* w sierpniu, tylko trzeba zabrać własne drzwi.',
        'Этот отель недорогой даже в августе, только дверь нужно привезти свою.',
        'This hotel is cheap even in August, you just have to bring your own door.',
      ],
      [
        'Pan Rudek tak się rozgadał, że *nawet* Karolina nie zdążyła nic powiedzieć.',
        'Рудек так разговорился, что даже Каролина не успела ничего сказать.',
        'Rudek got so talkative that even Karolina couldn’t get a word in.',
      ],
      [
        'Bilety sprzedały się tak szybko, że *nawet* nie zdążyłem otworzyć strony.',
        'Билеты раскупили так быстро, что я даже не успел открыть сайт.',
        'The tickets sold out so fast that I didn’t even have time to open the website.',
      ],
    ],
    [
      ['*nawet* nie', 'даже не', 'not even'],
      ['*nawet* gdyby', 'даже если бы', 'even if'],
    ]
  ),
  wcale: page(
    [
      'Mocne „nie”: jest zupełnie inaczej, niż ktoś myśli.',
      'Усиливает nie: всё совсем не так, как кажется.',
      'It makes nie stronger: things aren’t at all the way somebody thinks.',
    ],
    [
      ['to *wcale* nie jest śmieszne', 'это совсем не смешно', 'it isn’t funny at all'],
      ['*wcale* się nie boję', 'я совсем не боюсь', 'I’m not scared at all'],
      ['*wcale* nie tak daleko', 'совсем не так далеко', 'not that far at all'],
      [
        '*wcale* mnie to nie dziwi',
        'меня это ничуть не удивляет',
        'that doesn’t surprise me at all',
      ],
    ],
    [
      [
        'Ten bilet *wcale* nie był drogi, kupiłam go miesiąc wcześniej.',
        'Билет был совсем не дорогой, я купила его за месяц.',
        'The ticket wasn’t expensive at all, I bought it a month in advance.',
      ],
      [
        'To *wcale* nie jest bałagan. Wiem dokładnie, pod czym leży każda rzecz.',
        'Это вовсе не беспорядок. Я точно знаю, что под чем лежит.',
        'It isn’t a mess at all. I know exactly what’s lying under what.',
      ],
      [
        'Profesor *wcale* się nie zgubił. Po prostu zwiedza nasz parking.',
        'Профессор вовсе не заблудился. Он просто осматривает нашу парковку.',
        'The professor isn’t lost at all. He’s just sightseeing in our car park.',
      ],
    ],
    [
      ['*wcale* nie', 'вовсе нет', 'not at all'],
      ['*wcale* nie trzeba', 'вовсе не обязательно', 'there’s no need at all'],
    ]
  ),
  zresztą: page(
    [
      'Dodajesz coś na koniec i pierwszy powód przestaje być ważny.',
      'Добавляют под конец, и первая причина уже не так важна.',
      'You add it at the end, and your first reason stops mattering.',
    ],
    [
      ['*zresztą* nieważne', 'впрочем, неважно', 'anyway, never mind'],
      ['*zresztą* jak chcesz', 'впрочем, как хочешь', 'anyway, it’s up to you'],
      [
        'jest zimno, a *zresztą* już późno',
        'холодно, да и поздно уже',
        'it’s cold, and it’s late anyway',
      ],
      ['ja *zresztą* też', 'впрочем, я тоже', 'me too, for that matter'],
    ],
    [
      [
        'Nie chce mi się gotować. *Zresztą* w domu jest tylko ryż.',
        'Неохота готовить. Да и дома только рис.',
        'I don’t feel like cooking. There’s only rice at home anyway.',
      ],
      [
        'Możemy iść pieszo, to *zresztą* tylko dwa przystanki.',
        'Можем пойти пешком, тут всего-то две остановки.',
        'We can walk, it’s only two stops anyway.',
      ],
      [
        'Pan Rudek nie zgadza się z prognozą. Z wczorajszą *zresztą* też się nie zgadzał.',
        'Рудек не согласен с прогнозом. Впрочем, со вчерашним он тоже не был согласен.',
        'Rudek disagrees with the forecast. He disagreed with yesterday’s too, for that matter.',
      ],
    ],
    [
      ['a *zresztą*', 'а впрочем', 'oh well, anyway'],
      ['jak *zresztą* zawsze', 'как, впрочем, и всегда', 'as always, for that matter'],
    ],
    [
      'Пишется слитно. А z resztą в два слова – «с остальным»: z resztą pieniędzy – «с остальными деньгами».',
      'It’s one word. Z resztą in two words is “with the rest”: z resztą pieniędzy, “with the rest of the money”.',
    ]
  ),
  inaczej: page(
    [
      'Nie w ten sposób, tylko w inny. Albo ostrzeżenie: zrób to, bo będzie źle.',
      'Не так, а по-другому. Или предупреждение: сделай, а то будет хуже.',
      'In another way. Or a warning: do it, or there’ll be trouble.',
    ],
    [
      ['zrób to *inaczej*', 'сделай это по-другому', 'do it differently'],
      ['*inaczej* niż wczoraj', 'не так, как вчера', 'not the same way as yesterday'],
      [
        'pospiesz się, *inaczej* nie zdążymy',
        'поторопись, иначе не успеем',
        'hurry up, or we won’t make it',
      ],
      ['*inaczej* nie umiem', 'по-другому я не умею', 'it’s the only way I know'],
      ['wyglądasz dziś *inaczej*', 'ты сегодня выглядишь иначе', 'you look different today'],
    ],
    [
      [
        'To słowo pisze się *inaczej*, niż się wymawia.',
        'Это слово пишется не так, как произносится.',
        'This word isn’t spelt the way it’s pronounced.',
      ],
      [
        'Zapisz sobie ten numer, *inaczej* zapomnisz.',
        'Запиши этот номер, иначе забудешь.',
        'Write that number down, or you’ll forget it.',
      ],
      [
        'Teodor składa koszulki w równe kwadraty. *Inaczej* podobno źle śpi.',
        'Теодор складывает футболки ровными квадратами. Иначе он, говорят, плохо спит.',
        'Teodor folds his T-shirts into neat squares. Otherwise, I hear, he sleeps badly.',
      ],
    ],
    [
      ['*inaczej* mówiąc', 'иначе говоря', 'in other words'],
      ['tak czy *inaczej*', 'так или иначе', 'one way or another'],
    ]
  ),
  właściwie: page(
    [
      'Mówisz tak, kiedy się zastanawiasz, jak jest naprawdę.',
      'Так говорят, когда задумываются, как всё на самом деле.',
      'You say it when you stop to think how things really are.',
    ],
    [
      ['a *właściwie* dlaczego?', 'а почему, собственно?', 'why, actually?'],
      ['*właściwie* to prawda', 'вообще-то это правда', 'it’s true, actually'],
      ['o co *właściwie* chodzi?', 'а в чём, собственно, дело?', 'what’s this actually about?'],
      ['*właściwie* już skończyłam', 'в общем-то, я уже закончила', 'I’m pretty much done'],
      [
        '*właściwie* nic się nie stało',
        'в сущности, ничего не случилось',
        'nothing really happened',
      ],
    ],
    [
      [
        '*Właściwie* nie jestem głodny, ale chętnie popatrzę na menu.',
        'Вообще-то я не голоден, но меню посмотрю с удовольствием.',
        'I’m not actually hungry, but I’d be happy to look at the menu.',
      ],
      [
        'Kiedy *właściwie* kończy się nasza umowa najmu?',
        'А когда, собственно, заканчивается наш договор аренды?',
        'When does our lease actually end?',
      ],
      [
        'Po godzinie wywiadu Karolina zapytała gościa, kim on *właściwie* jest.',
        'Спустя час после начала интервью Каролина спросила гостя, кто он, собственно, такой.',
        'An hour into the interview, Karolina asked her guest who he actually was.',
      ],
    ],
    [
      ['a *właściwie*', 'а точнее, а вообще-то', 'or rather'],
      ['*właściwie* tak', 'в общем-то, да', 'well, yes, actually'],
    ]
  ),
  'w razie czego': page(
    [
      'Mówisz tak o kłopotach, których pewnie nie będzie, ale lepiej się przygotować.',
      'Так говорят о проблемах, которых, скорее всего, не будет, но лучше подготовиться.',
      'You say it about trouble that probably won’t come, but it’s better to be ready.',
    ],
    [
      ['*w razie czego* dzwoń', 'если что, звони', 'call me if anything comes up'],
      ['*w razie czego* pomogę', 'если что, я помогу', 'I’ll help if need be'],
      [
        'mam *w razie czego* drugi klucz',
        'если что, у меня есть второй ключ',
        'I’ve got a spare key, just in case',
      ],
      [
        'co robimy *w razie czego*?',
        'что делаем, если что?',
        'what do we do if something goes wrong?',
      ],
      [
        '*w razie czego* nic nie wiesz',
        'если что, ты ничего не знаешь',
        'if anyone asks, you know nothing',
      ],
    ],
    [
      [
        'Zapisałam numer lekarza na lodówce, żeby *w razie czego* był pod ręką.',
        'Я записала номер врача на холодильнике, чтобы, если что, был под рукой.',
        'I’ve put the doctor’s number on the fridge so that it’s handy if need be.',
      ],
      [
        '*W razie czego* wrócimy taksówką, bo ostatni tramwaj jest przed północą.',
        'Если что, вернёмся на такси: последний трамвай ходит до полуночи.',
        'If need be we’ll take a taxi back, because the last tram is before midnight.',
      ],
      [
        'Teodor zabrał *w razie czego* śrubokręt, linę i instrukcję namiotu. Jechał do hotelu.',
        'На всякий случай Теодор взял отвёртку, верёвку и инструкцию к палатке. Он ехал в отель.',
        'Just in case, Teodor took a screwdriver, a rope and the instructions for a tent. He was going to a hotel.',
      ],
    ],
    [
      ['a *w razie czego*', 'а если что', 'and if anything happens'],
      ['tak *w razie czego*', 'так, на всякий случай', 'just in case, you know'],
    ],
    [
      'Разговорное, форма не меняется: czego, а не coś. В официальном письме – w razie potrzeby, w razie pytań.',
      'It’s for everyday talk. In a formal letter write w razie potrzeby or w razie pytań.',
    ]
  ),
  'od czasu do czasu': page(
    [
      'Nie codziennie, ale też nie raz w życiu: co jakiś czas.',
      'Не каждый день, но и не раз в жизни: иногда, с перерывами.',
      'Not every day, but not once in a lifetime either: now and again.',
    ],
    [
      [
        'widujemy się *od czasu do czasu*',
        'мы видимся время от времени',
        'we see each other from time to time',
      ],
      [
        '*od czasu do czasu* mieszaj zupę',
        'время от времени помешивай суп',
        'stir the soup now and then',
      ],
      ['pada tylko *od czasu do czasu*', 'дождь идёт лишь временами', 'it only rains now and then'],
      ['pomagam jej *od czasu do czasu*', 'я ей иногда помогаю', 'I help her now and then'],
      [
        'warto *od czasu do czasu* odpocząć',
        'иногда стоит отдохнуть',
        'it’s good to have a rest from time to time',
      ],
    ],
    [
      [
        '*Od czasu do czasu* trzeba zmieniać hasło do banku.',
        'Время от времени нужно менять пароль от банка.',
        'You need to change your bank password from time to time.',
      ],
      [
        'Babcia dzwoni *od czasu do czasu*, żeby sprawdzić, czy jem i czy smacznie.',
        'Бабушка время от времени звонит узнать, ем ли я и вкусно ли.',
        'Grandma calls now and then to check whether I’m eating, and whether it’s any good.',
      ],
      [
        'Pan Rudek *od czasu do czasu* otwiera jedno oko, żeby nikt nie mówił, że śpi.',
        'Рудек время от времени открывает один глаз, чтобы никто не говорил, что он спит.',
        'Every now and then Rudek opens one eye, so that nobody can say he’s asleep.',
      ],
    ],
    [
      ['tylko *od czasu do czasu*', 'лишь время от времени', 'only now and then'],
      [
        '*od czasu do czasu* zaglądać do rodziców',
        'время от времени заглядывать к родителям',
        'to drop in on your parents now and then',
      ],
    ],
    [
      'Здесь не один предлог, как в русском, а два: od и do, и после обоих родительный – czasu.',
      'Two prepositions, and both take the genitive: od czasu, do czasu.',
    ]
  ),
};
