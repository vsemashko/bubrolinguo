import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  zachowanie: page(
    [
      'To, co ktoś robi i jak się przy tym odnosi do innych.',
      'То, как человек себя ведёт и обращается с другими.',
      'The way somebody acts and treats other people.',
    ],
    [
      ['dobre *zachowanie*', 'хорошее поведение', 'good behaviour'],
      [
        'przepraszam za swoje *zachowanie*',
        'простите за моё поведение',
        'I’m sorry for the way I behaved',
      ],
      [
        'nie rozumiem jego *zachowania*',
        'не понимаю, почему он так себя ведёт',
        'I don’t understand why he’s acting like this',
      ],
      [
        'zaskoczyć kogoś swoim *zachowaniem*',
        'удивить кого-то своим поведением',
        'to surprise somebody by how you act',
      ],
      [
        'porozmawiajmy o twoim *zachowaniu*',
        'давай поговорим о твоём поведении',
        'let’s talk about your behaviour',
      ],
    ],
    [
      [
        'Na zebraniu nauczycielka chwaliła *zachowanie* całej klasy, więc rodzice sprawdzili, czy to dobra sala.',
        'На собрании учительница хвалила поведение всего класса, и родители проверили, туда ли пришли.',
        'At the meeting the teacher praised the whole class’s behaviour, so the parents checked they were in the right room.',
      ],
      [
        'Jego *zachowanie* wobec klientów jest zawsze bardzo miłe.',
        'С клиентами он всегда ведёт себя очень любезно.',
        'He is always very nice with customers.',
      ],
      [
        'Pan Rudek uważa dzwonienie do drzwi przed dziesiątą za niedopuszczalne *zachowanie*.',
        'Рудек считает, что звонить в дверь до десяти утра – недопустимое поведение.',
        'Rudek regards ringing the bell before ten as unacceptable behaviour.',
      ],
    ],
    [
      ['wzorowe *zachowanie*', 'примерное поведение', 'excellent conduct'],
      ['*zachowanie* wobec innych', 'поведение по отношению к другим', 'behaviour towards others'],
    ],
    [
      'Zachować без się – «сохранить»: zachowaj paragon. Поведение – zachowanie się или просто zachowanie.',
      'Without się, zachować means to keep: zachowaj paragon is “keep the receipt”.',
    ]
  ),
  'zachowywać się': page(
    [
      'Robić coś w pewien sposób przy innych ludziach.',
      'Держаться и поступать так или иначе, особенно при людях.',
      'To act in a particular way, especially around others.',
    ],
    [
      ['*zachowuj się*!', 'веди себя прилично!', 'behave yourself!'],
      ['*zachowuje się* jak dziecko', 'он ведёт себя как ребёнок', 'he’s behaving like a child'],
      ['ładnie *się zachowała*', 'она поступила красиво', 'she did a nice thing'],
      ['nie wiem, jak *się zachować*', 'не знаю, как мне быть', 'I don’t know how to act'],
      ['*zachowywali się* dziwnie', 'они странно себя вели', 'they were acting strangely'],
    ],
    [
      [
        'Mój komputer *zachowuje się* dziwnie, kiedy szef patrzy.',
        'Мой компьютер странно себя ведёт, когда смотрит начальник.',
        'My computer behaves oddly when the boss is watching.',
      ],
      [
        'Teodor zawsze wie, jak *się zachować*, bo przeczytał o tym dwie książki.',
        'Теодор всегда знает, как себя вести: он прочитал об этом две книги.',
        'Teodor always knows how to behave, having read two books about it.',
      ],
      [
        'Proszę *się zachowywać* spokojnie i czekać na swoją kolej.',
        'Пожалуйста, ведите себя спокойно и ждите своей очереди.',
        'Please stay calm and wait your turn.',
      ],
    ],
    [
      ['*zachowywać się* grzecznie', 'вести себя вежливо', 'to behave politely'],
      ['*zachować się* w porządku', 'поступить порядочно', 'to do the decent thing'],
    ]
  ),
  grzeczny: page(
    [
      'Dobrze się zachowuje i jest miły dla innych. O dzieciach też: słucha dorosłych.',
      'Ведёт себя хорошо и любезен с людьми. О ребёнке – ещё и слушается.',
      'Behaves well and is nice to people. Of a child, also does as told.',
    ],
    [
      ['*grzeczny* chłopiec', 'воспитанный мальчик', 'a good boy'],
      ['bądźcie *grzeczni*', 'ведите себя хорошо', 'be good'],
      ['*grzeczna* odpowiedź', 'вежливый ответ', 'a polite answer'],
      ['poprosić w *grzeczny* sposób', 'вежливо попросить', 'to ask politely'],
      ['zrobił się *grzeczniejszy*', 'он стал послушнее', 'he’s become better behaved'],
    ],
    [
      [
        'Pies Karoliny jest *grzeczny* tylko wtedy, kiedy widzi kiełbasę.',
        'Собака Каролины послушна, только когда видит колбасу.',
        'Karolina’s dog is only well-behaved when it can see a sausage.',
      ],
      [
        'Odpowiedz mu krótko, ale bądź *grzeczny*, to w końcu klient.',
        'Ответь ему коротко, но вежливо: всё-таки клиент.',
        'Keep your answer short but polite, he is a customer after all.',
      ],
      [
        'Sprzedawczyni była bardzo *grzeczna* i pomogła mi wybrać rozmiar.',
        'Продавщица была очень вежлива и помогла мне выбрать размер.',
        'The shop assistant was very polite and helped me pick a size.',
      ],
    ],
    [
      ['*grzeczne* dziecko', 'послушный ребёнок', 'a well-behaved child'],
      ['*grzeczna* prośba', 'вежливая просьба', 'a polite request'],
    ],
    [
      'Grzeczny – это не «грешный»: грешный будет grzeszny.',
      'Grzeczny means polite. It looks like grzech, a sin, but “sinful” is grzeszny.',
    ]
  ),
  bezczelny: page(
    [
      'Zachowuje się źle i wcale się tego nie wstydzi.',
      'Ведёт себя по-хамски и ни капли не смущается.',
      'Behaves badly and isn’t the least bit ashamed of it.',
    ],
    [
      ['co za *bezczelny* typ', 'какой наглый тип', 'what a cheeky so-and-so'],
      ['*bezczelne* kłamstwo', 'наглая ложь', 'a barefaced lie'],
      ['nie bądź *bezczelna*', 'не наглей', 'don’t be cheeky'],
      ['z *bezczelnym* uśmiechem', 'с наглой ухмылкой', 'with a cheeky grin'],
      [
        'jeszcze *bezczelniejszy* niż przedtem',
        'ещё наглее, чем раньше',
        'even more brazen than before',
      ],
    ],
    [
      [
        'To *bezczelne*: zjadł moje śniadanie i powiedział, że było za słone.',
        'Какая наглость: съел мой завтрак и сказал, что было пересолено.',
        'What a nerve: he ate my breakfast and said it was too salty.',
      ],
      [
        'Nie odpowiadaj w tak *bezczelny* sposób, nawet jeśli masz rację.',
        'Не отвечай дерзко, даже если твоя правда.',
        'Don’t answer back rudely, even if you’re right.',
      ],
      [
        'Komar był tak *bezczelny*, że usiadł na stronie, którą profesor właśnie czytał.',
        'Комар был настолько наглый, что уселся на страницу, которую читал профессор.',
        'The mosquito was so brazen that it sat on the very page the professor was reading.',
      ],
    ],
    [
      ['*bezczelne* pytanie', 'наглый вопрос', 'an impudent question'],
      ['*bezczelne* zachowanie', 'наглое поведение', 'brazen behaviour'],
    ]
  ),
  złośliwy: page(
    [
      'Specjalnie mówi albo robi coś, żeby komuś dokuczyć.',
      'Нарочно говорит или делает так, чтобы задеть или досадить.',
      'Says or does things on purpose to get at somebody.',
    ],
    [
      ['*złośliwy* komentarz', 'ехидный комментарий', 'a snide comment'],
      ['nie bądź *złośliwy*', 'не вредничай', 'don’t be nasty'],
      [
        'powiedziała to ze *złośliwym* uśmiechem',
        'она сказала это с ехидной улыбкой',
        'she said it with a mean little smile',
      ],
      [
        'miał dość *złośliwych* żartów',
        'ему надоели злые шутки',
        'he was tired of the nasty jokes',
      ],
      ['z wiekiem coraz *złośliwszy*', 'с возрастом всё вреднее', 'meaner with every year'],
    ],
    [
      [
        'Pan Rudek potrafi być *złośliwy*, zwłaszcza przed pierwszą kawą.',
        'Рудек умеет быть ехидным, особенно до первой чашки кофе.',
        'Rudek can be mean, especially before his first coffee.',
      ],
      [
        'To nie było *złośliwe* pytanie, naprawdę chciałam wiedzieć.',
        'Это был вопрос без всякого ехидства, мне правда хотелось знать.',
        'It wasn’t a dig, I really did want to know.',
      ],
      [
        '*Złośliwi* mówią, że to rondo projektował ktoś bez prawa jazdy.',
        'Злые языки говорят, что это кольцо проектировал человек без прав.',
        'The unkind say this roundabout was designed by someone with no driving licence.',
      ],
    ],
    [
      ['*złośliwa* uwaga', 'колкое замечание', 'a spiteful remark'],
      ['*złośliwe* plotki', 'злые сплетни', 'malicious gossip'],
    ],
    [
      'Просто «злой» – zły. Złośliwy – тот, кто нарочно колет или пакостит.',
      '“Angry” is zły. Złośliwy is someone who needles others on purpose.',
    ]
  ),
  szanować: page(
    [
      'Uważać kogoś albo coś za ważne i dobrze to traktować.',
      'Считать человека или вещь достойными и обращаться с ними бережно.',
      'To treat somebody or something as worth your care.',
    ],
    [
      ['*szanuj* starszych', 'уважай старших', 'respect your elders'],
      ['wszyscy go *szanują*', 'его все уважают', 'everyone respects him'],
      ['*szanowała* cudzy czas', 'она ценила чужое время', 'she respected other people’s time'],
      ['*szanujemy* wasze decyzje', 'мы уважаем ваши решения', 'we respect your decisions'],
      ['trzeba *szanować* książki', 'книги надо беречь', 'books should be treated with care'],
    ],
    [
      [
        'Sąsiedzi *szanują* ciszę nocną, odkąd poznali pana Rudka.',
        'Соседи соблюдают ночную тишину с тех пор, как познакомились с Рудеком.',
        'The neighbours have respected quiet hours ever since they met Rudek.',
      ],
      [
        'Dzejson *szanuje* każdy włos, nawet ten ostatni.',
        'Джейсон уважает каждый волос, даже последний.',
        'Dzejson respects every hair, even the last one.',
      ],
      [
        'Dobry szef *szanuje* prywatne życie pracowników.',
        'Хороший начальник уважает личную жизнь сотрудников.',
        'A good boss respects the staff’s private lives.',
      ],
    ],
    [
      ['*szanować* czyjeś zdanie', 'уважать чужое мнение', 'to respect somebody’s opinion'],
      ['*szanować* się nawzajem', 'уважать друг друга', 'to respect each other'],
    ]
  ),
  wspierać: page(
    [
      'Pomagać komuś i dodawać mu siły, kiedy ma trudno.',
      'Помогать и подбадривать, когда человеку трудно.',
      'To help somebody and keep their spirits up when things are hard.',
    ],
    [
      ['*wspieram* cię', 'я с тобой, держись', 'I’m behind you'],
      ['*wspieraj* lokalne sklepy', 'поддерживай местные магазины', 'support your local shops'],
      ['zawsze nas *wspierali*', 'они всегда нас поддерживали', 'they always stood by us'],
      [
        '*wesprzyj* go dobrym słowem',
        'поддержи его добрым словом',
        'give him a word of encouragement',
      ],
      ['*wsparła* nas finansowo', 'она помогла нам деньгами', 'she helped us out with money'],
    ],
    [
      [
        'Teodor *wspiera* Bocianę: na każdy koncert przychodzi pierwszy i z zapasowymi nutami.',
        'Теодор поддерживает Бочану: на каждый концерт приходит первым и с запасными нотами.',
        'Teodor supports Bociana: he turns up first to every concert, with spare sheet music.',
      ],
      [
        'W nowej pracy starsi koledzy naprawdę mnie *wspierają*.',
        'На новой работе старшие коллеги меня очень поддерживают.',
        'At my new job the senior people really support me.',
      ],
      [
        'Możesz *wesprzeć* schronisko, przynosząc stare koce.',
        'Помочь приюту можно, принеся старые пледы.',
        'You can support the animal shelter by bringing old blankets.',
      ],
    ],
    [
      ['*wspierać* finansowo', 'помогать деньгами', 'to support financially'],
      ['*wspierać* się nawzajem', 'поддерживать друг друга', 'to support each other'],
    ],
    [
      'Поддержать разговор – podtrzymać rozmowę, а поддержать человека – wesprzeć go.',
      'You wesprzeć a person, but to keep a conversation going is podtrzymać rozmowę.',
    ]
  ),
  oszukać: page(
    [
      'Sprawić, że ktoś uwierzy w nieprawdę, żeby na tym zyskać.',
      'Ввести в заблуждение ради своей выгоды: на деньги, в игре.',
      'To mislead somebody for your own gain, over money or in a game.',
    ],
    [
      ['dać się *oszukać*', 'попасться на обман', 'to let yourself be taken in'],
      [
        '*oszukali* nas na sto złotych',
        'нас обсчитали на сто злотых',
        'they did us out of a hundred zlotys',
      ],
      ['nie *oszukuj* w kartach', 'не жульничай в картах', 'don’t cheat at cards'],
      ['*oszukujesz* samego siebie', 'ты обманываешь себя', 'you’re fooling yourself'],
      ['*oszukał* wielu klientów', 'он обманул многих клиентов', 'he cheated a lot of customers'],
    ],
    [
      [
        'Zdjęcie hotelu nas *oszukało*: morze było, ale na plakacie w holu.',
        'Фото отеля нас обмануло: море было, но на плакате в холле.',
        'The hotel photo fooled us: there was sea all right, on a poster in the lobby.',
      ],
      [
        'Profesor *oszukuje* w szachach tylko przez roztargnienie, tak przynajmniej mówi.',
        'Профессор жульничает в шахматах исключительно по рассеянности, так он утверждает.',
        'The professor only cheats at chess out of absent-mindedness, or so he says.',
      ],
      [
        'Uważaj na SMS-y o dopłacie do paczki, bo ktoś chce cię *oszukać*.',
        'Осторожно с СМС о доплате за посылку: тебя хотят обмануть.',
        'Watch out for texts asking you to pay extra for a parcel, someone is trying to cheat you.',
      ],
    ],
    [
      ['*oszukać* klienta', 'обмануть клиента', 'to cheat a customer'],
      ['*oszukiwać* na egzaminie', 'жульничать на экзамене', 'to cheat in an exam'],
    ]
  ),
  kłamać: page(
    [
      'Specjalnie mówić nieprawdę.',
      'Нарочно говорить неправду.',
      'To say things you know aren’t true.',
    ],
    [
      ['nie *kłam*', 'не ври', 'don’t lie'],
      ['on *kłamie*', 'он врёт', 'he’s lying'],
      ['nigdy nie *skłamała*', 'она ни разу не соврала', 'she never told a lie'],
      ['nie *skłamię*, jeśli powiem', 'не совру, если скажу', 'it’s no lie to say'],
      ['czy *kłamiecie* dzieciom?', 'вы обманываете детей?', 'do you lie to children?'],
    ],
    [
      [
        'Dzejson nie *kłamie* klientom, po prostu długo szuka miłych słów.',
        'Джейсон клиентам не врёт, он просто долго подбирает приятные слова.',
        'Dzejson doesn’t lie to clients, he just takes a long time finding kind words.',
      ],
      [
        '*Skłamałam*, że już wychodzę, a właśnie szukałam drugiej skarpetki.',
        'Я соврала, что уже выхожу, а сама искала второй носок.',
        'I lied that I was on my way out, when I was still hunting for the other sock.',
      ],
      [
        'Lepiej powiedzieć prawdę, niż *kłamać* i potem wszystko pamiętać.',
        'Лучше сказать правду, чем врать, а потом всё это помнить.',
        'It’s better to tell the truth than to lie and then have to remember it all.',
      ],
    ],
    [
      ['*kłamać* jak z nut', 'врать как по писаному', 'to lie through your teeth'],
      ['*kłamać* w żywe oczy', 'врать прямо в глаза', 'to lie to somebody’s face'],
    ],
    [
      '«Обмануть кого-то словами» – okłamać kogoś, с винительным. С kłamać человек стоит в дательном: kłamać komuś.',
      'To lie to somebody is okłamać kogoś with the accusative, while kłamać takes the dative.',
    ]
  ),
  dotrzymać: page(
    [
      'Zrobić to, co się obiecało, na czas i tak, jak trzeba.',
      'Сделать то, что пообещано. Говорят о слове, обещании, сроке, тайне.',
      'To do what you said you would: your word, a promise, a deadline, a secret.',
    ],
    [
      ['*dotrzymać* słowa', 'сдержать слово', 'to keep your word'],
      ['*dotrzymujemy* terminów', 'мы соблюдаем сроки', 'we meet our deadlines'],
      ['*dotrzymała* tajemnicy', 'она сохранила тайну', 'she kept the secret'],
      ['*dotrzymaj* mi towarzystwa', 'составь мне компанию', 'keep me company'],
      ['zawsze *dotrzymuje* obietnic', 'всегда выполняет обещания', 'always keeps promises'],
    ],
    [
      [
        'Teodor *dotrzymuje* słowa nawet wtedy, gdy sam już nie pamięta, po co je dał.',
        'Теодор держит слово, даже когда сам уже не помнит, зачем его давал.',
        'Teodor keeps his word even when he can no longer remember why he gave it.',
      ],
      [
        'Firma nie *dotrzymała* terminu i obniżyła nam cenę.',
        'Фирма не уложилась в срок и снизила нам цену.',
        'The company missed the deadline and gave us a discount.',
      ],
      [
        'Czy umiesz *dotrzymać* tajemnicy, czy lepiej od razu powiedzieć wszystkim?',
        'Ты умеешь хранить тайны или лучше сразу рассказать всем?',
        'Can you keep a secret, or should I just tell everyone now?',
      ],
    ],
    [
      ['*dotrzymać* obietnicy', 'выполнить обещание', 'to keep a promise'],
      ['*dotrzymać* terminu', 'уложиться в срок', 'to meet a deadline'],
      ['*dotrzymać* kroku', 'не отставать', 'to keep pace'],
    ],
    [
      'Dotrzymać требует родительного: dotrzymać słowa, не «słowo».',
      'It takes the genitive: dotrzymać słowa, not “słowo”.',
    ]
  ),
  obiecać: page(
    [
      'Powiedzieć komuś, że na pewno się coś zrobi albo da.',
      'Сказать кому-то, что обязательно что-то сделаешь или дашь.',
      'To tell somebody you will definitely do or give something.',
    ],
    [
      ['*obiecuję*', 'обещаю', 'I promise'],
      ['*obiecaj* mi', 'пообещай мне', 'promise me'],
      ['*obiecała*, że zadzwoni', 'она пообещала позвонить', 'she promised to ring'],
      ['*obiecali* nam podwyżkę', 'нам обещали прибавку', 'they promised us a rise'],
      ['*obiecujesz* za dużo', 'ты слишком много обещаешь', 'you promise too much'],
    ],
    [
      [
        'Hydraulik *obiecał* przyjść we wtorek, a my mu wierzymy, bo co nam pozostaje.',
        'Сантехник пообещал прийти во вторник, и мы ему верим, а что нам остаётся.',
        'The plumber promised to come on Tuesday, and we believe him, what else can we do.',
      ],
      [
        'Szarlotka *obiecuje*, że to ostatnia blacha, i wyjmuje następną.',
        'Шарлотка обещает, что это последний противень, и достаёт следующий.',
        'Szarlotka promises this is the last tray, then takes out another.',
      ],
      [
        '*Obiecaj*, że zadzwonisz, jak dojedziesz.',
        'Пообещай, что позвонишь, когда доберёшься.',
        'Promise you’ll ring when you get there.',
      ],
    ],
    [
      ['*obiecać* poprawę', 'пообещать исправиться', 'to promise to do better'],
      ['*obiecywać* złote góry', 'сулить золотые горы', 'to promise the earth'],
    ]
  ),
  wybaczyć: page(
    [
      'Przestać się gniewać na kogoś za to, co zrobił.',
      'Перестать сердиться на человека за то, что он сделал.',
      'To stop being angry with somebody for what they did.',
    ],
    [
      ['*wybacz* mi', 'прости меня', 'forgive me'],
      ['*wybaczcie* spóźnienie', 'простите за опоздание', 'forgive us for being late'],
      ['już mu *wybaczyłam*', 'я его уже простила', 'I’ve already forgiven him'],
      [
        'nigdy mi tego nie *wybaczy*',
        'он мне этого никогда не простит',
        'he’ll never forgive me for it',
      ],
      ['łatwo *wybacza*', 'легко прощает', 'forgives easily'],
    ],
    [
      [
        'Pan Rudek *wybaczył* sąsiadom wiercenie dopiero po trzecim serniku.',
        'Рудек простил соседям сверление только после третьего чизкейка.',
        'Rudek forgave the neighbours for the drilling only after the third cheesecake.',
      ],
      [
        '*Wybacz*, że nie odpisałem, miałem urwanie głowy.',
        'Прости, что не ответил, у меня был завал.',
        'Sorry I didn’t write back, I was snowed under.',
      ],
      [
        'Przyjaciele *wybaczają* sobie drobne rzeczy i nie prowadzą listy.',
        'Друзья прощают друг другу мелочи и не ведут им счёт.',
        'Friends forgive each other small things and don’t keep a list.',
      ],
    ],
    [
      ['*wybaczyć* błąd', 'простить ошибку', 'to forgive a mistake'],
      ['proszę mi *wybaczyć*', 'прошу меня простить', 'please forgive me'],
    ],
    [
      '«Прости меня» – wybacz mi, с дательным. А «простите, как пройти» – это przepraszam.',
      'Forgive takes the dative: wybacz mi. To stop someone in the street, say przepraszam.',
    ]
  ),
  przesadzać: page(
    [
      'Mówić, że coś jest większe, niż jest, albo robić czegoś za dużo.',
      'Раздувать из мухи слона или делать чего-то сверх меры.',
      'To make something sound bigger than it is, or to do too much of it.',
    ],
    [
      ['nie *przesadzaj*', 'не преувеличивай', 'don’t exaggerate'],
      ['trochę *przesadziłam* z solą', 'я переборщила с солью', 'I overdid the salt'],
      ['on zawsze *przesadza*', 'он вечно преувеличивает', 'he always exaggerates'],
      ['nie chcę *przesadzić*', 'не хочу переборщить', 'I don’t want to overdo it'],
      [
        '*przesadzacie* z tą ostrożnością',
        'вы слишком уж осторожничаете',
        'you’re being far too careful',
      ],
    ],
    [
      [
        'Karolina nie *przesadza*, po prostu opowiada z efektami dźwiękowymi.',
        'Каролина не преувеличивает, она просто рассказывает со звуковыми эффектами.',
        'Karolina isn’t exaggerating, she just tells stories with sound effects.',
      ],
      [
        'Dzejson *przesadził* z żelem i jego klient przez tydzień nie bał się wiatru.',
        'Джейсон переборщил с гелем, и его клиент неделю не боялся ветра.',
        'Dzejson overdid the gel, and for a week his client had no fear of wind.',
      ],
      [
        'Wiosną chcę *przesadzić* kwiaty do większych doniczek.',
        'Весной хочу пересадить цветы в горшки побольше.',
        'In spring I want to repot the plants into bigger pots.',
      ],
    ],
    [
      ['*przesadzić* z przyprawami', 'переборщить со специями', 'to overdo the spices'],
      ['grubo *przesadzać*', 'сильно преувеличивать', 'to exaggerate wildly'],
    ],
    [
      'Przesadzać значит ещё и «пересаживать» растения. «Переборщить с чем-то» – przesadzić z и творительный.',
      'Przesadzać also means to replant. To overdo something is przesadzić z plus the instrumental.',
    ]
  ),
  wina: page(
    [
      'To, że przez kogoś stało się coś złego.',
      'Когда что-то плохое случилось из-за кого-то.',
      'When something bad has happened because of somebody.',
    ],
    [
      ['to moja *wina*', 'это я виноват', 'it’s my fault'],
      ['nie poczuwam się do *winy*', 'не считаю себя виноватым', 'I don’t feel I’m to blame'],
      ['zrzucać *winę* na innych', 'сваливать вину на других', 'to shift the blame onto others'],
      [
        'pociąg spóźniony nie z naszej *winy*',
        'поезд опоздал не по нашей вине',
        'the train was late through no fault of ours',
      ],
      ['obarczać kogoś *winą*', 'взваливать на кого-то вину', 'to lay the blame on somebody'],
    ],
    [
      [
        'Profesor wziął *winę* na siebie, choć tym razem naprawdę nie on zgubił klucze.',
        'Профессор взял вину на себя, хотя на этот раз ключи потерял и правда не он.',
        'The professor took the blame, although for once he really hadn’t lost the keys.',
      ],
      [
        'Czyja to *wina*, że w lodówce jest tylko światło?',
        'Кто виноват, что в холодильнике один только свет?',
        'Whose fault is it that there’s nothing in the fridge but the light?',
      ],
      [
        'Mandat dostałam z własnej *winy*, bo nie spojrzałam na znak.',
        'Штраф я получила по собственной вине: не посмотрела на знак.',
        'The fine was my own fault, I didn’t look at the sign.',
      ],
    ],
    [
      ['poczucie *winy*', 'чувство вины', 'a sense of guilt'],
      ['przyznać się do *winy*', 'признать вину', 'to admit your guilt'],
      ['zwalić *winę* na kogoś', 'свалить вину на кого-то', 'to pin the blame on somebody'],
    ]
  ),
  'przyznać się': page(
    [
      'Powiedzieć, że zrobiło się coś, co wolałoby się ukryć.',
      'Сказать: это моих рук дело, хотя хотелось бы скрыть.',
      'To say you did something you’d rather have kept quiet.',
    ],
    [
      ['*przyznaj się*', 'признавайся', 'own up'],
      ['*przyznała się* do błędu', 'она признала ошибку', 'she admitted her mistake'],
      ['nikt się nie *przyznaje*', 'никто не сознаётся', 'nobody is owning up'],
      ['wstyd *się przyznać*', 'стыдно признаться', 'I’m ashamed to say'],
      ['*przyznali się* po godzinie', 'через час они сознались', 'they owned up after an hour'],
    ],
    [
      [
        'Teodor *przyznał się* do bałaganu w jednej szufladzie i bardzo to przeżył.',
        'Теодор признался, что в одном ящике у него беспорядок, и тяжело это пережил.',
        'Teodor admitted to one messy drawer and took it very hard.',
      ],
      [
        'Lepiej od razu *przyznać się* szefowi, niż czekać, aż sam zauważy.',
        'Лучше сразу признаться начальнику, чем ждать, пока он сам заметит.',
        'It’s better to tell your boss straight away than wait for them to notice.',
      ],
      [
        '*Przyznaję się*, że nie przeczytałam umowy do końca.',
        'Признаюсь, что не дочитала договор до конца.',
        'I admit I didn’t read the contract to the end.',
      ],
    ],
    [
      ['*przyznać się* do winy', 'признать свою вину', 'to plead guilty'],
      ['*przyznać się* do błędu', 'признать ошибку', 'to admit a mistake'],
    ],
    [
      '«Признаться в чём-то» – przyznać się do и родительный, не w: przyznać się do błędu.',
      'Owning up to something is przyznać się do plus the genitive, not w.',
    ]
  ),
  lekceważyć: page(
    [
      'Traktować coś albo kogoś, jakby nie był ważny.',
      'Не принимать всерьёз: ни предупреждение, ни человека.',
      'To treat a warning or a person as if they didn’t matter.',
    ],
    [
      ['nie *lekceważ* tego', 'не отмахивайся от этого', 'don’t brush it off'],
      ['*lekceważy* przepisy', 'он пренебрегает правилами', 'he disregards the rules'],
      [
        '*zlekceważyłam* ostrzeżenie',
        'я не приняла предупреждение всерьёз',
        'I ignored the warning',
      ],
      ['*lekceważyli* nas', 'они нас не принимали всерьёз', 'they didn’t take us seriously'],
      ['jeśli *zlekceważymy* termin', 'если пренебрежём сроком', 'if we ignore the deadline'],
    ],
    [
      [
        '*Zlekceważyłem* kartkę „Świeżo malowane” i teraz mam na spodniach paski z ławki.',
        'Я не обратил внимания на табличку «окрашено», и теперь у меня брюки в полоску.',
        'I ignored the wet paint sign, and now my trousers are striped.',
      ],
      [
        'Nie *lekceważ* przeciwnika tylko dlatego, że ma osiem lat.',
        'Не надо недооценивать соперника только потому, что ему восемь лет.',
        'Don’t underrate your opponent just because they’re eight.',
      ],
      [
        'Kierowca, który *lekceważy* czerwone światło, dostaje mandat.',
        'Водитель, который не считается с красным светом, получает штраф.',
        'A driver who ignores a red light gets a fine.',
      ],
    ],
    [
      ['*lekceważyć* zasady', 'пренебрегать правилами', 'to disregard the rules'],
      ['*zlekceważyć* zagrożenie', 'недооценить угрозу', 'to underrate a danger'],
    ]
  ),
  nawyk: page(
    [
      'Coś, co robisz często i prawie bez zastanowienia.',
      'То, что делаешь постоянно и почти не задумываясь.',
      'Something you do often and hardly think about.',
    ],
    [
      ['dobry *nawyk*', 'хорошая привычка', 'a good habit'],
      ['trudno zmienić *nawyki*', 'привычки трудно изменить', 'habits are hard to change'],
      ['nabrać *nawyku*', 'приобрести привычку', 'to get into the habit'],
      ['walczyć z *nawykiem*', 'бороться с привычкой', 'to fight a habit'],
      [
        'pozbyłam się kilku *nawyków*',
        'я избавилась от нескольких привычек',
        'I’ve got rid of a few habits',
      ],
    ],
    [
      [
        'Bociana ma *nawyk* śpiewania w windzie, więc sąsiedzi chodzą schodami.',
        'У Бочаны привычка петь в лифте, так что соседи ходят по лестнице.',
        'Bociana has a habit of singing in the lift, so the neighbours take the stairs.',
      ],
      [
        'Po roku w Polsce mam nowy *nawyk*: w piątek sprawdzam, czy w niedzielę sklepy będą otwarte.',
        'За год в Польше у меня появилась новая привычка: в пятницу проверять, будут ли в воскресенье открыты магазины.',
        'After a year in Poland I have a new habit: on Friday I check whether the shops will be open on Sunday.',
      ],
      [
        'Warto wyrobić sobie *nawyk* czytania kilku stron przed snem.',
        'Стоит приучить себя читать несколько страниц перед сном.',
        'It’s worth getting into the habit of reading a few pages before bed.',
      ],
    ],
    [
      ['*nawyki* żywieniowe', 'пищевые привычки', 'eating habits'],
      ['wyrobić sobie *nawyk*', 'выработать привычку', 'to form a habit'],
    ],
    [
      'Nawyk – это привычка, а не «навык». Навык по-польски umiejętność.',
      'Nawyk is a habit, good or bad. A skill is umiejętność.',
    ]
  ),
  'przyzwyczaić się': page(
    [
      'Po pewnym czasie przestać uważać coś za dziwne albo trudne.',
      'Со временем перестать замечать, что это странно или трудно.',
      'To stop finding something strange or hard after a while.',
    ],
    [
      ['*przyzwyczaisz się*', 'привыкнешь', 'you’ll get used to it'],
      [
        '*przyzwyczaiłam się* do kawy bez cukru',
        'я привыкла к кофе без сахара',
        'I’ve got used to coffee without sugar',
      ],
      ['powoli *się przyzwyczajamy*', 'мы потихоньку привыкаем', 'we’re slowly getting used to it'],
      ['trudno *się przyzwyczaić*', 'трудно привыкнуть', 'it’s hard to get used to'],
      ['nie *przyzwyczajaj się*', 'не привыкай', 'don’t get used to it'],
    ],
    [
      [
        'Do polskich urzędów też można *się przyzwyczaić*, trzeba tylko brać książkę.',
        'К польским учреждениям тоже можно привыкнуть, надо лишь брать с собой книгу.',
        'You can get used to Polish government offices too, just bring a book.',
      ],
      [
        'Pan Rudek nie *przyzwyczaił się* do nowej ławki i siada tam, gdzie stała stara.',
        'Рудек не привык к новой скамейке и садится там, где стояла старая.',
        'Rudek hasn’t got used to the new bench and sits down where the old one stood.',
      ],
      [
        'Dzieci szybko *przyzwyczajają się* do nowej szkoły.',
        'Дети быстро привыкают к новой школе.',
        'Children quickly get used to a new school.',
      ],
    ],
    [
      ['*przyzwyczaić się* do hałasu', 'привыкнуть к шуму', 'to get used to the noise'],
      ['*przyzwyczaić się* do myśli', 'свыкнуться с мыслью', 'to get used to the idea'],
    ],
    [
      '«Привыкнуть к чему-то» – przyzwyczaić się do и родительный: do pracy, do ciebie.',
      'Getting used to something is przyzwyczaić się do plus the genitive.',
    ]
  ),
  rozsądny: page(
    [
      'Myśli, zanim coś zrobi, i nie robi głupstw. O cenie: nie za wysoka.',
      'Сначала думает, потом делает. О цене: не завышенная.',
      'Thinks before acting. Of a price, it means fair.',
    ],
    [
      ['*rozsądna* decyzja', 'разумное решение', 'a sensible decision'],
      ['w *rozsądnej* cenie', 'по разумной цене', 'at a reasonable price'],
      ['bądźmy *rozsądni*', 'давайте рассуждать здраво', 'let’s be sensible'],
      ['pogadaj z kimś *rozsądnym*', 'поговори с кем-нибудь толковым', 'talk to someone sensible'],
      [
        'wybrać *rozsądniejszy* wariant',
        'выбрать вариант поразумнее',
        'to pick the more sensible option',
      ],
    ],
    [
      [
        'Teodor jest tak *rozsądny*, że parasol nosi nawet w bezchmurny dzień.',
        'Теодор настолько благоразумен, что носит зонт даже в безоблачный день.',
        'Teodor is so sensible that he carries an umbrella on a cloudless day.',
      ],
      [
        'Szukamy mieszkania z *rozsądnym* czynszem blisko metra.',
        'Мы ищем квартиру с разумной платой недалеко от метро.',
        'We’re looking for a flat near the metro at a reasonable rent.',
      ],
      [
        'Pójście spać przed północą byłoby *rozsądne*, więc jeszcze jeden odcinek.',
        'Лечь до полуночи было бы разумно, поэтому ещё одна серия.',
        'Going to bed before midnight would be sensible, so just one more episode.',
      ],
    ],
    [
      ['*rozsądna* cena', 'разумная цена', 'a fair price'],
      ['w *rozsądnych* granicach', 'в разумных пределах', 'within reason'],
    ]
  ),
  ostrożny: page(
    [
      'Uważa, żeby nic złego się nie stało.',
      'Следит, чтобы не случилось беды: не спешит и не рискует.',
      'Takes care that nothing bad happens, and doesn’t rush into risks.',
    ],
    [
      ['*ostrożny* kierowca', 'осторожный водитель', 'a careful driver'],
      ['bądźcie *ostrożni*', 'будьте осторожны', 'be careful'],
      ['*ostrożne* szacunki', 'осторожные оценки', 'cautious estimates'],
      ['z *ostrożnym* optymizmem', 'с осторожным оптимизмом', 'with cautious optimism'],
      ['teraz jest *ostrożniejszy*', 'теперь он осторожнее', 'he’s more careful now'],
    ],
    [
      [
        'Profesor jest na ulicy bardzo *ostrożny*, o ile pamięta, że to ulica.',
        'На улице профессор очень осторожен, если помнит, что это улица.',
        'The professor is very careful in the street, provided he remembers it’s a street.',
      ],
      [
        'Bociana jest *ostrożna* z lodami przed koncertem.',
        'Перед концертом Бочана осторожничает с мороженым.',
        'Bociana goes carefully with ice cream before a concert.',
      ],
      [
        'Potrzebuję *ostrożnego* kuriera, bo w tej paczce są szklanki dla babci.',
        'Мне нужен аккуратный курьер: в этой посылке стаканы для бабушки.',
        'I need a careful courier, this parcel is full of glasses for Grandma.',
      ],
    ],
    [
      ['*ostrożna* jazda', 'аккуратная езда', 'careful driving'],
      [
        'być *ostrożnym* w słowach',
        'быть осторожным в выражениях',
        'to choose your words carefully',
      ],
    ]
  ),
  roztargniony: page(
    [
      'Myśli o czymś innym i zapomina, co właśnie robi.',
      'Думает о своём и не замечает, что делают руки.',
      'Has their mind on something else and loses track of what they’re doing.',
    ],
    [
      ['*roztargniony* student', 'рассеянный студент', 'an absent-minded student'],
      ['ale jesteś *roztargniona*', 'вечно у тебя голова в облаках', 'you’re such a scatterbrain'],
      [
        'odpowiedział z *roztargnionym* uśmiechem',
        'он ответил с рассеянной улыбкой',
        'he answered with a distracted smile',
      ],
      [
        'kurtka dla *roztargnionych* ma dużo kieszeni',
        'у куртки для рассеянных много карманов',
        'a jacket for the absent-minded has lots of pockets',
      ],
    ],
    [
      [
        'Bywam *roztargniona*, ale telefonu szukałam z latarką w telefonie tylko raz.',
        'Бываю рассеянной, но искать телефон, подсвечивая им же, мне случалось всего раз.',
        'I can be scatterbrained, but I’ve only once searched for my phone with my phone’s torch.',
      ],
      [
        'Przepraszam, jestem dziś *roztargniony*, możesz powtórzyć?',
        'Извини, я сегодня рассеянный, можешь повторить?',
        'Sorry, my mind’s elsewhere today, could you say that again?',
      ],
      [
        '*Roztargnieni* pasażerowie zostawiają w pociągach głównie parasole.',
        'Рассеянные пассажиры забывают в поездах в основном зонты.',
        'Absent-minded passengers mostly leave umbrellas on trains.',
      ],
    ],
    [
      ['*roztargniony* wzrok', 'рассеянный взгляд', 'a distracted look'],
      ['*roztargnionym* głosem', 'рассеянным голосом', 'in a distracted voice'],
    ]
  ),
  gaduła: page(
    [
      'Ktoś, kto bardzo dużo mówi i trudno mu przerwać.',
      'Тот, кто говорит без умолку, и перебить его трудно.',
      'Someone who talks a great deal and is hard to interrupt.',
    ],
    [
      ['ale z ciebie *gaduła*', 'ну ты и болтушка', 'what a chatterbox you are'],
      ['usiadłem obok *gaduły*', 'я сел рядом с болтуном', 'I sat down next to a chatterbox'],
      [
        'nie mów nic tej *gadule*',
        'ничего не говори этой болтушке',
        'don’t tell that blabbermouth anything',
      ],
      ['jest straszną *gadułą*', 'она страшная болтушка', 'she’s a dreadful chatterbox'],
      [
        'dwie *gaduły* w jednym pokoju',
        'две болтушки в одной комнате',
        'two chatterboxes in one room',
      ],
    ],
    [
      [
        'Karolina jest *gadułą* z zawodu i jeszcze jej za to płacą.',
        'Каролина – болтушка по профессии, и ей за это ещё и платят.',
        'Karolina is a chatterbox by trade, and they even pay her for it.',
      ],
      [
        'Pan Rudek na widok *gaduły* udaje, że śpi.',
        'Завидев болтуна, Рудек притворяется спящим.',
        'At the sight of a chatterbox, Rudek pretends to be asleep.',
      ],
      [
        'Mój brat to *gaduła*, ale sekretów pilnuje.',
        'Мой брат болтун, но секреты хранить умеет.',
        'My brother is a chatterbox, but he can keep a secret.',
      ],
    ],
    [
      ['straszna *gaduła*', 'страшный болтун', 'a terrible chatterbox'],
      ['trafić na *gadułę*', 'нарваться на болтуна', 'to get stuck with a chatterbox'],
    ],
    [
      'Слово выглядит женским, но так говорят и о мужчине: straszny gaduła или straszna gaduła.',
      'It looks feminine but works for men too: straszny gaduła or straszna gaduła.',
    ]
  ),
  hojny: page(
    [
      'Chętnie daje innym dużo i nie liczy każdej złotówki.',
      'Охотно и много даёт, не считая каждый злотый.',
      'Gives freely and doesn’t count every penny.',
    ],
    [
      ['*hojny* napiwek', 'щедрые чаевые', 'a generous tip'],
      ['*hojne* porcje', 'щедрые порции', 'generous portions'],
      [
        'dziękujemy za *hojną* pomoc',
        'спасибо за щедрую помощь',
        'thank you for your generous help',
      ],
      ['dzięki *hojnym* sąsiadom', 'благодаря щедрым соседям', 'thanks to generous neighbours'],
      ['w tym roku jest *hojniejszy*', 'в этом году он щедрее', 'he’s more generous this year'],
    ],
    [
      [
        'Szarlotka jest *hojna*: daje ciasto na drogę, nawet gdy idziesz tylko do windy.',
        'Шарлотка щедрая: даёт пирог в дорогу, даже если идти всего до лифта.',
        'Szarlotka is generous: she gives you cake for the journey even if you’re only going to the lift.',
      ],
      [
        'Klient był tak *hojny*, że Dzejson sprawdził, czy banknot jest prawdziwy.',
        'Клиент был так щедр, что Джейсон проверил, настоящая ли купюра.',
        'The client was so generous that Dzejson checked the note was real.',
      ],
      [
        'Dziękuję, to bardzo *hojna* propozycja, ale zapłacę za siebie.',
        'Спасибо, это очень щедрое предложение, но я заплачу за себя.',
        'Thank you, that’s a very generous offer, but I’ll pay my own way.',
      ],
    ],
    [
      ['*hojny* prezent', 'щедрый подарок', 'a generous present'],
      ['*hojną* ręką', 'щедрой рукой', 'lavishly'],
    ]
  ),
  skromny: page(
    [
      'Nie chwali się. O rzeczach: prosty i niedrogi.',
      'Не хвастается. О вещах: простой и без роскоши.',
      'Doesn’t show off. Of things, simple and not expensive.',
    ],
    [
      ['*skromny* człowiek', 'скромный человек', 'a modest person'],
      ['*skromna* kolacja', 'скромный ужин', 'a simple supper'],
      ['moim *skromnym* zdaniem', 'по моему скромному мнению', 'in my humble opinion'],
      ['żyć ze *skromnej* pensji', 'жить на скромную зарплату', 'to live on a modest wage'],
      ['nie bądź taki *skromny*', 'не скромничай', 'don’t be so modest'],
    ],
    [
      [
        'Teodor jest *skromny*: o swoich nagrodach mówi dopiero wtedy, gdy ktoś zapyta, ale za to z załącznikami.',
        'Теодор скромный и о своих наградах говорит, только если спросят, зато с приложениями.',
        'Teodor is modest and only mentions his awards when asked, with attachments.',
      ],
      [
        'Mieszkanie jest *skromne*, ale jasne i blisko parku.',
        'Квартира скромная, но светлая и рядом с парком.',
        'The flat is modest but bright and close to the park.',
      ],
      [
        '„Upiekłam coś *skromnego*” – powiedziała i wniosła trzypiętrowy tort.',
        '«Я тут испекла кое-что скромное», – сказала она и внесла трёхъярусный торт.',
        '“I’ve baked a little something,” she said, and carried in a three-tier cake.',
      ],
    ],
    [
      ['*skromne* wymagania', 'скромные запросы', 'modest requirements'],
      ['*skromne* początki', 'скромное начало', 'humble beginnings'],
    ]
  ),
  towarzyski: page(
    [
      'Lubi ludzi, chętnie się z nimi spotyka i rozmawia.',
      'Любит людей, охотно встречается и болтает с ними.',
      'Likes people and enjoys meeting and chatting with them.',
    ],
    [
      ['*towarzyski* chłopak', 'общительный парень', 'a sociable lad'],
      ['jest bardzo *towarzyska*', 'она очень общительная', 'she’s very outgoing'],
      ['życie *towarzyskie*', 'светская жизнь, общение', 'social life'],
      ['mecz *towarzyski*', 'товарищеский матч', 'a friendly match'],
      ['nie jesteśmy zbyt *towarzyscy*', 'мы не очень общительные', 'we aren’t very sociable'],
    ],
    [
      [
        'Dzejson jest tak *towarzyski*, że zaprzyjaźnił się z kontrolerem biletów.',
        'Джейсон такой общительный, что подружился с контролёром.',
        'Dzejson is so sociable that he made friends with the ticket inspector.',
      ],
      [
        'Po przeprowadzce moje życie *towarzyskie* to rozmowy z kurierem.',
        'После переезда всё моё общение – это разговоры с курьером.',
        'Since the move, my social life has been chats with the delivery driver.',
      ],
      [
        'W sobotę gramy mecz *towarzyski* z sąsiednim osiedlem.',
        'В субботу у нас товарищеский матч с соседним микрорайоном.',
        'On Saturday we’re playing a friendly against the next estate.',
      ],
    ],
    [
      ['*towarzyskie* spotkanie', 'дружеская встреча', 'a social get-together'],
      ['*towarzyski* wieczór', 'вечер в компании', 'a sociable evening'],
    ]
  ),
};
