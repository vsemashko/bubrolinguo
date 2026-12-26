import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'kto wpada': page(
    [
      'Pytasz na grupie, kto przyjdzie na spotkanie, często u kogoś w domu.',
      'Так спрашивают в общем чате, кто заглянет на встречу или в гости.',
      'A casual way to ask a group who’s coming along, often to someone’s home.',
    ],
    [
      [
        '*kto wpada* dziś wieczorem?',
        'кто заглянет сегодня вечером?',
        'who’s coming over tonight?',
      ],
      ['*kto wpada* do mnie?', 'кто зайдёт ко мне?', 'who’s coming round to mine?'],
      ['*kto wpada* na pizzę?', 'кто заглянет на пиццу?', 'who’s coming over for pizza?'],
      ['*kto jeszcze wpada*?', 'кто ещё заглянет?', 'who else is coming over?'],
    ],
    [
      [
        '– *Kto wpada* na mecz? – Ja! Przyniosę chipsy.',
        '– Кто заглянет посмотреть матч? – Я! Принесу чипсы.',
        '– Who’s coming over to watch the match? – Me! I’ll bring crisps.',
      ],
      [
        'Piekę gofry. *Kto wpada* z bitą śmietaną?',
        'Пеку вафли. Кто заглянет со взбитыми сливками?',
        'I’m making waffles. Who’s coming round with whipped cream?',
      ],
      [
        '– *Kto wpada* po zajęciach? – Będziemy z Hanią koło piątej.',
        '– Кто зайдёт после занятий? – Мы с Ханей будем около пяти.',
        '– Who’s popping round after class? – Hania and I will be there around five.',
      ],
    ],
    [
      ['to *kto wpada*?', 'так кто заглянет?', 'so who’s coming over?'],
      ['dajcie znać, *kto wpada*', 'напишите, кто придёт', 'let me know who’s coming'],
    ],
    [
      'Wpaść можно и на полчаса. В приглашении для коллег подойдёт Kto będzie na spotkaniu? — «Кто будет на встрече?»',
      'Wpaść can mean popping in for just half an hour. For a work invitation, Kto będzie na spotkaniu? is more neutral.',
    ]
  ),
  'wchodzisz w to': page(
    [
      'Proponujesz coś konkretnego i pytasz, czy druga osoba chce się przyłączyć.',
      'Так предлагают присоединиться к конкретной затее и ждут решения.',
      'You’ve got a particular plan and want to know if the other person is in.',
    ],
    [
      ['to *wchodzisz w to*?', 'ну что, ты в деле?', 'so, are you in?'],
      [
        '*wchodzisz w to* ze mną?',
        'впишешься в это со мной?',
        'are you up for doing this with me?',
      ],
      ['*wchodzicie w to*?', 'вы в деле?', 'are you all in?'],
      ['*wchodzisz w to* czy nie?', 'ты в деле или нет?', 'are you in or not?'],
    ],
    [
      [
        '– Robimy niespodziankę na urodziny mamy. *Wchodzisz w to*? – Jasne, zamówię tort.',
        '– Готовим сюрприз маме на день рождения. Ты в деле? – Конечно, закажу торт.',
        '– We’re planning a surprise for Mum’s birthday. Are you in? – Sure, I’ll order the cake.',
      ],
      [
        'Załatwię rowery, ty wybierasz trasę. *Wchodzisz w to*?',
        'Я раздобуду велосипеды, а ты выбираешь маршрут. Ты в деле?',
        'I’ll sort out the bikes, you pick the route. Are you in?',
      ],
      [
        '– *Wchodzisz w to*? – Najpierw powiedz, ile to kosztuje.',
        '– Ты в деле? – Сначала скажи, сколько это стоит.',
        '– Are you in? – Tell me how much it costs first.',
      ],
    ],
    [
      ['no dobra, *wchodzę w to*', 'ну ладно, я в деле', 'all right then, I’m in'],
      ['tym razem *nie wchodzę w to*', 'в этот раз я пас', 'I’m sitting this one out'],
    ],
    [
      'Разговорная реплика среди своих. Добавка czy nie? может звучать нетерпеливо. Мягче спросить Masz ochotę dołączyć? — «Хочешь присоединиться?»',
      'Casual, for people you know. Adding czy nie? can sound impatient. Masz ochotę dołączyć? is a softer invitation.',
    ]
  ),
  'piszę się na to': page(
    [
      'Odpowiadasz na propozycję i dajesz znać, że chcesz wziąć udział.',
      'Так принимают предложение и просят включить себя в число участников.',
      'A way to say yes to a suggestion and ask to be included.',
    ],
    [
      ['ja też *się na to piszę*', 'я тоже за', 'count me in too'],
      ['chętnie *się na to piszę*', 'с удовольствием поучаствую', 'I’d love to join in'],
      ['*piszę się* na wyjazd', 'я за поездку', 'count me in for the trip'],
      ['*piszemy się na to* oboje', 'мы оба за', 'count us both in'],
    ],
    [
      [
        '– Mam dwa wolne bilety na koncert. – *Piszę się na to*! Jeden dla mnie.',
        '– У меня два свободных билета на концерт. – Я за! Один мне.',
        '– I’ve got two spare concert tickets. – Count me in! I’ll take one.',
      ],
      [
        'Jeśli nadal szukacie kogoś do pary, *piszę się na to*.',
        'Если вам всё ещё нужен кто-то в пару, я за.',
        'If you still need a partner, count me in.',
      ],
      [
        '– Poranny spacer z psami? – *Piszę się na to*, ale dopiero po kawie.',
        '– Утренняя прогулка с собаками? – Я за, только сначала кофе.',
        '– Morning walk with the dogs? – Count me in, but I need coffee first.',
      ],
    ],
    [
      ['*kto się na to pisze*?', 'кто хочет поучаствовать?', 'who’s up for it?'],
      ['na to *się nie piszę*', 'на такое я не подписываюсь', 'I’m not signing up for that'],
    ],
    [
      'Piszę się na to в чате означает согласие участвовать. Чтобы сообщить о записи на курс, скажите Zapisuję się na kurs.',
      'Piszę się na to means you’re in. For actually enrolling on a course, use Zapisuję się na kurs.',
    ]
  ),
  'pasuje ci jutro': page(
    [
      'Sprawdzasz, czy drugiej osobie odpowiada spotkanie następnego dnia.',
      'Так уточняют, удобно ли человеку встретиться на следующий день.',
      'You’re checking whether tomorrow is a good day for the other person to meet.',
    ],
    [
      [
        '*pasuje ci jutro* rano?',
        'тебе удобно завтра утром?',
        'does tomorrow morning work for you?',
      ],
      [
        '*pasuje ci jutro* po południu?',
        'тебе удобно завтра после обеда?',
        'does tomorrow afternoon suit you?',
      ],
      ['a *jutro ci pasuje*?', 'а завтра тебе удобно?', 'how about tomorrow?'],
      ['*pasuje wam jutro*?', 'вам удобно завтра?', 'does tomorrow work for you all?'],
    ],
    [
      [
        '– Mogę oddać ci książki. *Pasuje ci jutro*? – Tak, będę w bibliotece.',
        '– Могу вернуть тебе книги. Тебе удобно завтра? – Да, я буду в библиотеке.',
        '– I can give you your books back. Does tomorrow work? – Yes, I’ll be at the library.',
      ],
      [
        'Dziś mam gości. A *jutro ci pasuje*?',
        'У меня сегодня гости. А завтра тебе удобно?',
        'I’ve got visitors today. Would tomorrow work for you?',
      ],
      [
        '– *Pasuje ci jutro* o dziewiątej? – Zależy, rano czy wieczorem?',
        '– Тебе завтра в девять удобно? – Смотря когда, утром или вечером?',
        '– Does nine tomorrow work for you? – Depends, morning or evening?',
      ],
    ],
    [
      [
        '*pasuje ci jutro* czy w piątek?',
        'тебе удобнее завтра или в пятницу?',
        'would tomorrow or Friday suit you?',
      ],
      ['jeśli *pasuje ci jutro*', 'если тебе удобно завтра', 'if tomorrow works for you'],
    ],
    [
      'В личном чате обычно пишут ci. Для вежливого обращения к одному человеку подойдут Czy jutro panu pasuje? и Czy jutro pani pasuje?',
      'Use ci with someone you call ty. To address one person politely, use Czy jutro panu pasuje? or Czy jutro pani pasuje?',
    ]
  ),
  'o której się widzimy': page(
    [
      'Wiesz już, że się spotkacie. Teraz pytasz o godzinę.',
      'О встрече уже договорились. Осталось уточнить время.',
      'You’ve agreed to meet and now you want to confirm the time.',
    ],
    [
      [
        '*o której się widzimy* jutro?',
        'во сколько встречаемся завтра?',
        'what time are we meeting tomorrow?',
      ],
      [
        '*o której się widzimy* na rynku?',
        'во сколько встречаемся на рыночной площади?',
        'what time are we meeting in the market square?',
      ],
      ['to *o której się widzimy*?', 'так во сколько встречаемся?', 'so what time are we meeting?'],
      [
        '*o której godzinie się widzimy*?',
        'в котором часу встречаемся?',
        'at what time are we meeting?',
      ],
    ],
    [
      [
        '– *O której się widzimy* przed teatrem? – O osiemnastej. Mam już bilety.',
        '– Во сколько встречаемся у театра? – В шесть вечера. Билеты уже у меня.',
        '– What time are we meeting outside the theatre? – Six this evening. I’ve got the tickets.',
      ],
      [
        'Pogubiłam się w tych wiadomościach. *O której się widzimy*?',
        'Я запуталась в этих сообщениях. Во сколько встречаемся?',
        'I’ve lost track of all these messages. What time are we meeting?',
      ],
      [
        '– W niedzielę idziemy na spacer. – Super! *O której się widzimy* i gdzie?',
        '– В воскресенье идём гулять. – Отлично! Во сколько и где встречаемся?',
        '– We’re going for a walk on Sunday. – Great! What time are we meeting and where?',
      ],
    ],
    [
      [
        'przypomnij mi, *o której się widzimy*',
        'напомни, во сколько встречаемся',
        'remind me what time we’re meeting',
      ],
      [
        'wiecie już, *o której się widzimy*?',
        'вы уже знаете, во сколько встречаемся?',
        'do you know what time we’re meeting yet?',
      ],
    ],
    [
      'На O której? отвечают временем по часам, например O szóstej. Если нужно узнать, сколько ещё ждать, спросите Za ile będziesz?',
      'O której? asks for a clock time such as O szóstej, “at six”. To ask how much longer someone will be, use Za ile będziesz?',
    ]
  ),
  'gdzie dokładnie': page(
    [
      'Znasz już okolicę, ale chcesz ustalić konkretny punkt spotkania.',
      'Район уже известен, осталось уточнить конкретное место встречи.',
      'You know the general area and want a precise meeting point.',
    ],
    [
      ['a *gdzie dokładnie*?', 'а где именно?', 'and where exactly?'],
      ['*gdzie dokładnie* stoisz?', 'где именно ты стоишь?', 'where exactly are you standing?'],
      ['*gdzie dokładnie* w centrum?', 'где именно в центре?', 'where exactly in the centre?'],
      ['*gdzie dokładnie* mamy czekać?', 'где именно нам ждать?', 'where exactly should we wait?'],
    ],
    [
      [
        '– Jestem przy wejściu. – Ale *gdzie dokładnie*? Tu są cztery wejścia.',
        '– Я у входа. – А где именно? Тут четыре входа.',
        '– I’m by the entrance. – But where exactly? There are four entrances here.',
      ],
      [
        '*Gdzie dokładnie* jest ta piekarnia? Widzę tylko aptekę.',
        'Где именно эта пекарня? Я вижу только аптеку.',
        'Where exactly is that bakery? All I can see is a pharmacy.',
      ],
      [
        '– Jesteśmy już na plaży. – *Gdzie dokładnie*? – Pod żółtym parasolem, obok ratownika.',
        '– Мы уже на пляже. – Где именно? – Под жёлтым зонтом, рядом со спасателем.',
        '– We’re on the beach. – Where exactly? – Under the yellow parasol, next to the lifeguard.',
      ],
    ],
    [
      ['napisz, *gdzie dokładnie*', 'напиши, где именно', 'text me the exact spot'],
      ['pokaż mi, *gdzie dokładnie*', 'покажи мне, где именно', 'show me exactly where'],
    ],
    [
      'В чате достаточно двух слов. С незнакомым человеком можно развернуть вопрос в Gdzie dokładnie mamy się spotkać? — «Где именно нам встретиться?»',
      'Two words are enough in a chat. With someone you don’t know, try the full question Gdzie dokładnie mamy się spotkać?',
    ]
  ),
  'wyślij pinezkę': page(
    [
      'Prosisz o zaznaczenie konkretnego miejsca na mapie i przesłanie go w wiadomości.',
      'Так просят отметить место на карте и прислать эту точку в сообщении.',
      'You’re asking someone to mark a spot on a map and send it in a message.',
    ],
    [
      ['*wyślij mi pinezkę*', 'пришли мне точку на карте', 'send me a map pin'],
      ['*wyślij pinezkę* na czacie', 'сбрось точку в чат', 'send a pin in the chat'],
      ['*wyślij pinezkę* z lokalizacją', 'пришли метку с местоположением', 'send a location pin'],
      ['*wyślij nam pinezkę*', 'пришли нам точку на карте', 'send us a pin'],
    ],
    [
      [
        '– Podjadę po ciebie. *Wyślij pinezkę*. – Już wysyłam, stoję obok kiosku.',
        '– Заеду за тобой. Пришли точку на карте. – Уже отправляю, стою у киоска.',
        '– I’ll come and pick you up. Send me a pin. – Sending it now, I’m beside the kiosk.',
      ],
      [
        'Tam nie ma numeru domu, więc *wyślij mi pinezkę*.',
        'Там нет номера дома, так что пришли мне точку на карте.',
        'There’s no house number there, so send me a map pin.',
      ],
      [
        '– Pamiętasz, gdzie zostawiłeś auto? – Tak. – To *wyślij pinezkę*, odbiorę je wieczorem.',
        '– Помнишь, где машина? – Да. – Тогда скинь точку, я заберу её вечером.',
        '– Remember where you left the car? – Yes. – Send me a pin then, I’ll collect it this evening.',
      ],
    ],
    [
      ['proszę, *wyślij pinezkę*', 'пришли, пожалуйста, точку на карте', 'please send a pin'],
      ['możesz *wysłać pinezkę*?', 'можешь скинуть точку на карте?', 'could you send a map pin?'],
    ],
    [
      'Pinezka и pineska — два правильных написания. В чате оба слова могут означать метку на карте. Вежливый вариант просьбы — Czy możesz wysłać lokalizację?',
      'Both pinezka and pineska are correct spellings. In a chat, either can mean a map pin. A polite alternative is Czy możesz wysłać lokalizację?',
    ]
  ),
  'za ile będziesz': page(
    [
      'Chcesz wiedzieć, ile czasu zostało do czyjegoś przyjazdu lub przyjścia.',
      'Так спрашивают, сколько времени осталось до прихода или приезда человека.',
      'You’re asking how much longer it’ll be before someone arrives.',
    ],
    [
      [
        '*za ile będziesz* u mnie?',
        'через сколько будешь у меня?',
        'how long till you get to mine?',
      ],
      [
        '*za ile będziesz* na miejscu?',
        'через сколько будешь на месте?',
        'how long till you get there?',
      ],
      [
        'mniej więcej *za ile będziesz*?',
        'примерно через сколько будешь?',
        'roughly how long will you be?',
      ],
      ['*za ile będziecie*?', 'через сколько вы будете?', 'how long till you all get here?'],
    ],
    [
      [
        '– *Za ile będziesz* pod biurem? – Za kwadrans, właśnie wsiadam do tramwaju.',
        '– Через сколько будешь у офиса? – Минут через пятнадцать, как раз сажусь в трамвай.',
        '– How long till you get to the office? – A quarter of an hour, I’m just getting on the tram.',
      ],
      [
        '*Za ile będziesz*? Nie wiem, czy mam już schodzić.',
        'Через сколько будешь? Не знаю, пора ли уже спускаться.',
        'How long will you be? I don’t know whether to come downstairs yet.',
      ],
      [
        '– *Za ile będziesz*? – Odwróć się. Stoję za tobą.',
        '– Ты через сколько будешь? – Обернись. Я у тебя за спиной.',
        '– How long till you get here? – Turn round. I’m right behind you.',
      ],
    ],
    [
      ['napisz, *za ile będziesz*', 'напиши, через сколько будешь', 'text me how long you’ll be'],
      [
        'wiesz już, *za ile będziesz*?',
        'уже знаешь, через сколько будешь?',
        'do you know how long you’ll be yet?',
      ],
    ],
    [
      'Вопрос о времени, хотя Za ile? в магазине может значить «за сколько денег?». В переписке о встрече можно уточнить Za ile minut będziesz?',
      'In a shop Za ile? may ask about the price. Here it asks about time. You can make that explicit with Za ile minut będziesz?',
    ]
  ),
  'jestem na miejscu': page(
    [
      'Piszesz, że po podróży lub spacerze jesteś już tam, gdzie trzeba.',
      'Так сообщают, что добрались до нужного места.',
      'A quick message to say you’ve reached your destination.',
    ],
    [
      ['już *jestem na miejscu*', 'я уже на месте', 'I’m here now'],
      ['*jestem na miejscu* od rana', 'я на месте с утра', 'I’ve been here since this morning'],
      ['*jestem na miejscu*, a ty?', 'я на месте, а ты?', 'I’m here, are you?'],
      ['*jesteśmy na miejscu*', 'мы на месте', 'we’ve arrived'],
    ],
    [
      [
        '– Daj znać, jak dojedziesz. – *Jestem na miejscu*, wszystko w porządku.',
        '– Дай знать, когда доедешь. – Я на месте, всё хорошо.',
        '– Let me know when you get there. – I’ve arrived, everything’s fine.',
      ],
      [
        '*Jestem na miejscu*, ale nie widzę naszego autobusu.',
        'Я на месте, но не вижу наш автобус.',
        'I’m here, but I can’t see our bus.',
      ],
      [
        '– *Jesteśmy na miejscu*. Gdzie was szukać? – Na końcu peronu.',
        '– Мы на месте. Где вас искать? – В конце платформы.',
        '– We’re here. Where can we find you? – At the far end of the platform.',
      ],
    ],
    [
      ['*jestem na miejscu* i czekam', 'я на месте и жду', 'I’m here and waiting'],
      [
        'napiszę, kiedy *będę na miejscu*',
        'напишу, когда буду на месте',
        'I’ll text when I get there',
      ],
    ],
    [
      'Jestem na miejscu подходит всем. Чтобы подчеркнуть поездку, мужчина может написать Dojechałem, женщина — Dojechałam.',
      'Anyone can use Jestem na miejscu. To stress the journey, a man may write Dojechałem and a woman Dojechałam.',
    ]
  ),
  'daj znać, jak dojedziesz': page(
    [
      'Prosisz o krótką wiadomość albo telefon po dotarciu do celu.',
      'Так просят написать или позвонить, когда человек доберётся до места.',
      'You’re asking someone to text or call once they reach their destination.',
    ],
    [
      [
        '*daj znać, jak dojedziesz* do domu',
        'дай знать, когда доедешь домой',
        'let me know when you get home',
      ],
      [
        '*daj znać, jak dojedziesz* na miejsce',
        'дай знать, когда доберёшься',
        'let me know when you get there',
      ],
      ['*daj mi znać, jak dojedziesz*', 'сообщи мне, когда доедешь', 'let me know once you arrive'],
      [
        '*dajcie znać, jak dojedziecie*',
        'дайте знать, когда доедете',
        'let me know when you all get there',
      ],
    ],
    [
      [
        '– *Daj znać, jak dojedziesz*. – Jasne, napiszę z dworca.',
        '– Дай знать, когда доедешь. – Конечно, напишу с вокзала.',
        '– Let me know when you arrive. – Sure, I’ll text from the station.',
      ],
      [
        'Odebrałam klucze z recepcji. *Daj znać, jak dojedziesz*, to zejdę na dół.',
        'Я забрала ключи на стойке регистрации. Дай знать, когда доедешь, я спущусь.',
        'I’ve picked up the keys from reception. Let me know when you get here and I’ll come down.',
      ],
      [
        '– Będziecie jeszcze długo w trasie? – Jakąś godzinę. – To *dajcie znać, jak dojedziecie*.',
        '– Вам ещё долго ехать? – Около часа. – Тогда дайте знать, когда доедете.',
        '– Have you still got far to go? – About an hour. – Let me know when you get there.',
      ],
    ],
    [
      ['*jak dojedziesz, daj znać*', 'как доедешь, дай знать', 'when you get there, let me know'],
      ['*daj znać, jak dotrzesz*', 'сообщи, когда доберёшься', 'let me know when you arrive'],
    ],
    [
      'Здесь jak означает «когда». О поездке говорят dojedziesz, а если человек идёт пешком, можно написать Daj znać, jak dojdziesz.',
      'Here jak means “when”. Dojedziesz suggests travel by vehicle. For someone walking, try Daj znać, jak dojdziesz.',
    ]
  ),
  'wbijaj do nas': page(
    [
      'Zapraszasz kogoś do siebie albo do grupy, która już się gdzieś zebrała.',
      'Так по-дружески зовут зайти к себе или присоединиться к компании.',
      'An informal invitation to come round or join the group where you are.',
    ],
    [
      ['*wbijaj do nas* na chwilę', 'залетай к нам ненадолго', 'pop round to ours for a bit'],
      ['*wbijaj do nas* na kolację', 'заходи к нам на ужин', 'come round to ours for dinner'],
      ['*wbijaj do nas* po pracy', 'заходи к нам после работы', 'come over after work'],
      [
        '*wbijajcie do nas* wieczorem',
        'заглядывайте к нам вечером',
        'come round to ours this evening',
      ],
    ],
    [
      [
        '– Siedzisz sam w domu? *Wbijaj do nas*! – Dobra, tylko wyjdę z psem.',
        '– Сидишь дома один? Залетай к нам! – Ладно, только выгуляю собаку.',
        '– Home on your own? Come on over! – All right, I’ll just walk the dog first.',
      ],
      [
        'Jesteśmy już nad Wisłą. *Wbijaj do nas*, mamy drugi koc.',
        'Мы уже на берегу Вислы. Подтягивайся к нам, у нас есть ещё один плед.',
        'We’re down by the Vistula. Come and join us, we’ve got a spare blanket.',
      ],
      [
        '– Możemy wpaść z dziećmi? – Pewnie, *wbijajcie do nas* całą ekipą!',
        '– Можно зайти с детьми? – Конечно, приходите к нам всей компанией!',
        '– Can we bring the kids? – Of course, bring the whole gang over!',
      ],
    ],
    [
      ['jak chcesz, *wbijaj do nas*', 'если хочешь, залетай к нам', 'come over if you fancy it'],
      [
        '*wbijaj do nas*, mamy miejsce',
        'подтягивайся к нам, есть место',
        'come and join us, there’s room',
      ],
    ],
    [
      'Молодёжное приглашение в своей компании. Более нейтрально друзьям можно написать Wpadnij do nas, а вежливое приглашение звучит Zapraszamy do nas.',
      'Very casual, especially among younger friends. Wpadnij do nas is more neutral with friends. Zapraszamy do nas is a polite invitation.',
    ]
  ),
  'plan aktualny': page(
    [
      'Sprawdzasz przed spotkaniem, czy obowiązuje to, co ustaliliście wcześniej.',
      'Так перед встречей уточняют, осталась ли договорённость в силе.',
      'You’re checking that an earlier arrangement still stands.',
    ],
    [
      ['*plan aktualny* na jutro?', 'на завтра всё в силе?', 'are we still on for tomorrow?'],
      ['*plan nadal aktualny*?', 'план по-прежнему в силе?', 'is the plan still on?'],
      [
        '*plan aktualny* mimo deszczu?',
        'даже с дождём всё в силе?',
        'are we still on despite the rain?',
      ],
      ['nasz *plan jest aktualny*', 'наш план остаётся в силе', 'our plan still stands'],
    ],
    [
      [
        '– Hej, *plan aktualny*? – Jasne, widzimy się przy fontannie.',
        '– Привет, план в силе? – Конечно, встречаемся у фонтана.',
        '– Hi, are we still on? – Sure, see you by the fountain.',
      ],
      [
        '*Plan aktualny* czy mam odwołać rezerwację w restauracji?',
        'Всё в силе или мне отменить бронь в ресторане?',
        'Are we still on or should I cancel the restaurant booking?',
      ],
      [
        '– Skrócili godziny otwarcia. – Czyli co, *plan aktualny*? – Tak, tylko zaczniemy wcześniej.',
        '– Сократили часы работы. – И как, план в силе? – Да, только начнём пораньше.',
        '– They’ve cut their opening hours. – So are we still on? – Yes, we’ll just start earlier.',
      ],
    ],
    [
      ['czy *plan jest nadal aktualny*?', 'наш план всё ещё в силе?', 'is the plan still on?'],
      ['*plan aktualny*, bez zmian', 'всё в силе, без изменений', 'we’re still on, no changes'],
    ],
    [
      'В чате часто пропускают jest. С вопросительным знаком ждут подтверждения. Без него Plan aktualny может быть ответом «Всё в силе».',
      'Jest often drops out in a text. With a question mark you’re checking. Without it, Plan aktualny can confirm that you’re still on.',
    ]
  ),
  'może być o szóstej': page(
    [
      'Proponujesz godzinę spotkania i pytasz, czy drugiej osobie to odpowiada.',
      'Так предлагают встретиться в шесть и уточняют, подходит ли это время.',
      'You’re suggesting six as a meeting time and checking whether it suits the other person.',
    ],
    [
      ['*może być o szóstej* rano?', 'в шесть утра подойдёт?', 'would six in the morning work?'],
      [
        '*może być o szóstej* wieczorem?',
        'в шесть вечера подойдёт?',
        'would six in the evening work?',
      ],
      ['jutro *może być o szóstej*?', 'завтра в шесть подойдёт?', 'would six tomorrow work?'],
      ['*o szóstej może być*?', 'в шесть можно?', 'is six all right?'],
    ],
    [
      [
        '– *Może być o szóstej*? – Rano?! – Nie, wieczorem, po pracy.',
        '– В шесть подойдёт? – Утра?! – Нет, вечера, после работы.',
        '– Would six work? – In the morning?! – No, in the evening, after work.',
      ],
      [
        'Kończę trening o wpół do szóstej. *Może być o szóstej* pod halą?',
        'Тренировка заканчивается в половине шестого. В шесть у спортзала подойдёт?',
        'Training finishes at half past five. Would six outside the sports hall work?',
      ],
      [
        '– O której mam przyjść? – *Może być o szóstej*, wtedy wszyscy będą już w domu.',
        '– Во сколько мне прийти? – Можно в шесть, тогда все уже будут дома.',
        '– What time shall I come? – Six is fine, everyone will be home by then.',
      ],
    ],
    [
      [
        '*może być o szóstej* czy za wcześnie?',
        'в шесть подойдёт или слишком рано?',
        'would six work or is that too early?',
      ],
      ['dla mnie *może być o szóstej*', 'мне в шесть подходит', 'six is fine by me'],
    ],
    [
      'Если из контекста неясно, утро это или вечер, проще написать Może być o 18? Вслух время после o звучит o osiemnastej.',
      'If it’s unclear whether you mean morning or evening, write Może być o 18? Read o 18 aloud as o osiemnastej.',
    ]
  ),
  'zgarnąć cię po drodze': page(
    [
      'Jedziesz dokądś i proponujesz, że po drodze zabierzesz znajomą osobę.',
      'Так предлагают заехать за знакомым человеком по пути и подвезти его.',
      'You’re driving somewhere and offer to pick up someone you know along the way.',
    ],
    [
      [
        '*zgarnąć cię po drodze* z domu?',
        'забрать тебя из дома по пути?',
        'shall I pick you up from home on the way?',
      ],
      [
        '*zgarnąć cię po drodze* spod biura?',
        'подхватить тебя у офиса по дороге?',
        'shall I pick you up outside the office on the way?',
      ],
      [
        '*zgarnąć was po drodze*?',
        'подхватить вас по дороге?',
        'shall I pick you all up on the way?',
      ],
      ['*zgarnę cię po drodze*', 'подхвачу тебя по дороге', 'I’ll pick you up on the way'],
    ],
    [
      [
        '– *Zgarnąć cię po drodze*? – Tak, będę czekać przed pocztą.',
        '– Подхватить тебя по дороге? – Да, буду ждать у почты.',
        '– Shall I pick you up on the way? – Yes, I’ll wait outside the post office.',
      ],
      [
        'Mam jeszcze miejsce w aucie. *Zgarnąć cię po drodze* na próbę?',
        'У меня в машине ещё есть место. Подхватить тебя по пути на репетицию?',
        'I’ve still got room in the car. Shall I pick you up on the way to rehearsal?',
      ],
      [
        '– Autobus mi uciekł. – Podeślij adres, *zgarnę cię po drodze*.',
        '– Автобус ушёл без меня. – Скинь адрес, подхвачу тебя по пути.',
        '– I missed my bus. – Send me the address, I’ll pick you up on the way.',
      ],
    ],
    [
      [
        'mam *zgarnąć cię po drodze*?',
        'мне заехать за тобой по пути?',
        'do you want me to pick you up on the way?',
      ],
      [
        'mogę *cię zgarnąć po drodze*',
        'могу подхватить тебя по дороге',
        'I can pick you up on the way',
      ],
    ],
    [
      'Zgarnąć в этом смысле звучит по-приятельски. Нейтрально — Zabrać cię po drodze? С незнакомым человеком уместнее Czy mogę pana podwieźć? или Czy mogę panią podwieźć?',
      'Zgarnąć is casual here. Zabrać cię po drodze? is more neutral. To offer a stranger a lift, use Czy mogę pana podwieźć? or Czy mogę panią podwieźć?',
    ]
  ),
  'będę za pięć minut': page(
    [
      'Informujesz, że dotrzesz do celu za pięć minut od teraz.',
      'Так сообщают, что до прибытия осталось пять минут.',
      'You’re telling someone you’ll arrive five minutes from now.',
    ],
    [
      [
        '*będę za pięć minut* u ciebie',
        'буду у тебя через пять минут',
        'I’ll be at yours in five minutes',
      ],
      [
        '*będę za pięć minut* pod szkołą',
        'через пять минут буду у школы',
        'I’ll be outside the school in five minutes',
      ],
      [
        '*za pięć minut będę* na miejscu',
        'через пять минут буду на месте',
        'I’ll be there in five minutes',
      ],
      ['*będziemy za pięć minut*', 'мы будем через пять минут', 'we’ll be there in five minutes'],
    ],
    [
      [
        '– Zamawiać już jedzenie? – Tak, *będę za pięć minut*.',
        '– Уже заказывать еду? – Да, я буду через пять минут.',
        '– Shall I order the food now? – Yes, I’ll be there in five minutes.',
      ],
      [
        'Wysiadam z metra. *Za pięć minut będę* przy kasach.',
        'Выхожу из метро. Через пять минут буду у касс.',
        'I’m getting off the metro. I’ll be by the ticket office in five minutes.',
      ],
      [
        '– Przecież pisałeś „*będę za pięć minut*”! – Wiem, ale tramwaj stanął.',
        '– В сообщении же было «буду через пять минут»! – Знаю, но трамвай встал.',
        '– You texted “I’ll be there in five minutes”! – I know, but the tram’s stopped.',
      ],
    ],
    [
      [
        '*będę za jakieś pięć minut*',
        'буду минут через пять',
        'I’ll be there in about five minutes',
      ],
      ['*będę za 5 min*', 'буду через 5 мин', 'I’ll be there in 5 mins'],
    ],
    [
      'В сообщениях часто пишут za 5 min. Для «через пять минут» нужен предлог za. А w pięć minut означает «за пять минут», например в рассказе о том, как быстро что-то сделали.',
      'Za 5 min is common in texts. Za pięć minut means “in five minutes from now”. W pięć minut says how long it took to do something.',
    ]
  ),
  'mam obsuwę': page(
    [
      'Coś trwa dłużej, niż miało trwać. Dajesz znać, że nie trzymasz się już planu.',
      'Дела затянулись, и вы предупреждаете, что отстаёте от графика.',
      'Something’s taking longer than planned, so you’re letting someone know you’re running late.',
    ],
    [
      ['*mam małą obsuwę*', 'я немного задерживаюсь', 'I’m running a bit late'],
      ['*mam obsuwę* w pracy', 'я задерживаюсь на работе', 'I’m running behind at work'],
      [
        '*mam pół godziny obsuwy*',
        'я отстаю от графика на полчаса',
        'I’m half an hour behind schedule',
      ],
      [
        '*mamy obsuwę* z remontem',
        'у нас ремонт затягивается',
        'we’re behind schedule with the renovation',
      ],
    ],
    [
      [
        '– Gdzie jesteś? – *Mam obsuwę*, kolejka do lekarza prawie się nie rusza.',
        '– Ты где? – Я задерживаюсь, очередь к врачу почти не двигается.',
        '– Where are you? – I’m running late. The queue at the doctor’s is barely moving.',
      ],
      [
        '*Mam małą obsuwę* z obiadem. Możesz kupić chleb po drodze?',
        'У меня обед немного задерживается. Можешь купить по дороге хлеб?',
        'I’m running a bit behind with lunch. Can you pick up some bread on the way?',
      ],
      [
        '– O której kończycie? – *Mamy godzinę obsuwy*, więc dopiero o dziewiątej.',
        '– Во сколько заканчиваете? – Мы отстаём от графика на час, так что только в девять.',
        '– When do you finish? – We’re an hour behind, so not until nine.',
      ],
    ],
    [
      ['sorki, *mam obsuwę*', 'извини, я задерживаюсь', 'sorry, I’m running late'],
      ['znowu *mam obsuwę*', 'я опять отстаю от графика', 'I’m behind schedule again'],
    ],
    [
      'Разговорная obsuwa подходит для чата с друзьями. Клиенту лучше сообщить, на сколько вы задержитесь, например Przepraszam, spóźnię się o dziesięć minut.',
      'Obsuwa suits an informal chat. With a client, apologise and give a time, for example Przepraszam, spóźnię się o dziesięć minut.',
    ]
  ),
  'nie czekaj na mnie': page(
    [
      'Pozwalasz komuś ruszyć albo zacząć coś bez ciebie, bo dotrzesz później.',
      'Так предлагают другому человеку идти или начинать без вас, если вы задерживаетесь.',
      'You’re telling someone to go ahead or get started without you because you’ll be late.',
    ],
    [
      ['*nie czekaj na mnie* z obiadem', 'обедай без меня', 'go ahead and have lunch without me'],
      [
        '*nie czekaj na mnie* na dworcu',
        'не жди меня на вокзале',
        'don’t wait for me at the station',
      ],
      ['już *nie czekaj na mnie*', 'больше меня не жди', 'don’t wait for me any longer'],
      ['*nie czekajcie na mnie*', 'не ждите меня', 'don’t wait for me, everyone'],
    ],
    [
      [
        '– Poczekać z kolacją? – *Nie czekaj na mnie*, zjem później.',
        '– Подождать с ужином? – Не жди меня, я поем позже.',
        '– Shall I wait for you before I have dinner? – Don’t wait for me, I’ll eat later.',
      ],
      [
        '*Nie czekaj na mnie* na przystanku. Spotkamy się w kinie.',
        'Не жди меня на остановке. Встретимся в кино.',
        'Don’t wait for me at the stop. I’ll see you at the cinema.',
      ],
      [
        '– Zaczynamy bez ciebie? – Tak, *nie czekajcie na mnie*. Mam jeszcze jedno spotkanie.',
        '– Начинаем без тебя? – Да, не ждите меня. У меня ещё одна встреча.',
        '– Shall we start without you? – Yes, don’t wait for me. I’ve got another meeting.',
      ],
    ],
    [
      ['*nie czekaj na mnie*, idź już', 'не жди меня, иди уже', 'don’t wait for me, go ahead'],
      ['proszę, *nie czekaj na mnie*', 'пожалуйста, не жди меня', 'please don’t wait for me'],
    ],
    [
      'Czekać требует na, даже если в русском предлога нет. Для мягкой просьбы подойдёт Nie musisz na mnie czekać — «Можешь меня не ждать».',
      'Czekać takes na where English uses “for”. A softer version is Nie musisz na mnie czekać, “You don’t have to wait for me”.',
    ]
  ),
  'jestem pod blokiem': page(
    [
      'Dajesz znać, że czekasz na zewnątrz przy budynku, w którym ktoś mieszka.',
      'Так сообщают, что уже стоят на улице возле многоквартирного дома.',
      'You’re letting someone know you’re outside their block of flats.',
    ],
    [
      ['już *jestem pod blokiem*', 'я уже у дома', 'I’m outside the block now'],
      ['*jestem pod twoim blokiem*', 'я у твоего дома', 'I’m outside your block'],
      ['*jestem pod blokiem* przy wejściu', 'я у дома, возле входа', 'I’m outside by the entrance'],
      ['*jesteśmy pod blokiem*', 'мы у дома', 'we’re outside the block'],
    ],
    [
      [
        '– *Jestem pod blokiem*. Który numer wybrać na domofonie? – Dwanaście.',
        '– Я у дома. Какой номер набрать на домофоне? – Двенадцать.',
        '– I’m outside the block. Which number do I dial on the intercom? – Twelve.',
      ],
      [
        '*Jestem pod blokiem*, od strony podwórka. Widzisz mnie z okna?',
        'Я у дома со стороны двора. Видно меня из окна?',
        'I’m outside the block on the courtyard side. Can you see me from the window?',
      ],
      [
        '– Mam wyjść z psem? – Tak, *jesteśmy pod blokiem*. Idziemy razem do parku.',
        '– Выходить с собакой? – Да, мы у дома. Идём вместе в парк.',
        '– Shall I come down with the dog? – Yes, we’re outside. We’re all going to the park together.',
      ],
    ],
    [
      ['*jestem pod blokiem*, zejdź', 'я у дома, спускайся', 'I’m outside, come down'],
      ['za chwilę *będę pod blokiem*', 'скоро буду у дома', 'I’ll be outside the block shortly'],
    ],
    [
      'Pod blokiem значит «у многоквартирного дома». Уточнить нужный подъезд можно вопросом Przy której klatce? Для частного дома подойдёт Jestem pod domem.',
      'Pod blokiem means outside a block of flats. Ask Przy której klatce? to check which entrance. For a house, say Jestem pod domem.',
    ]
  ),
  'czekam na ciebie': page(
    [
      'Piszesz, że jesteś już w umówionym miejscu i zostajesz tam do czyjegoś przyjścia.',
      'Так говорят, когда уже пришли на встречу и ждут другого человека.',
      'You’re at the meeting point and you’ll stay there until the other person arrives.',
    ],
    [
      ['*czekam na ciebie* w środku', 'я жду тебя внутри', 'I’m waiting for you inside'],
      [
        '*czekam na ciebie* przed kinem',
        'жду тебя у кинотеатра',
        'I’m waiting for you outside the cinema',
      ],
      ['tu *na ciebie czekam*', 'я здесь тебя жду', 'I’m waiting for you here'],
      ['*czekamy na was*', 'мы вас ждём', 'we’re waiting for you all'],
    ],
    [
      [
        '– W której kawiarni jesteś? – *Czekam na ciebie* tam, gdzie ostatnio.',
        '– Ты в какой кофейне? – Жду тебя там же, где в прошлый раз.',
        '– Which café are you in? – I’m waiting for you at the same place as last time.',
      ],
      [
        '*Czekam na ciebie* pod zegarem. Mam na sobie zieloną kurtkę.',
        'Жду тебя под часами. На мне зелёная куртка.',
        'I’m waiting for you under the clock. I’m wearing a green jacket.',
      ],
      [
        '– Trochę się spóźnimy. – Bez pośpiechu, *czekamy na was* przy stole.',
        '– Мы немного опоздаем. – Не спешите, мы вас ждём за столом.',
        '– We’ll be a little late. – No rush, we’re waiting for you at the table.',
      ],
    ],
    [
      [
        '*czekam na ciebie* od kwadransa',
        'жду тебя уже четверть часа',
        'I’ve been waiting for you for a quarter of an hour',
      ],
      ['nadal *czekam na ciebie*', 'я всё ещё тебя жду', 'I’m still waiting for you'],
    ],
    [
      'Czekam na ciebie без пояснений может прозвучать как напоминание об опоздании. Чтобы помочь найти вас, добавьте ориентир, например przy kasach — «у касс».',
      'On its own, Czekam na ciebie can sound like a reminder that someone is late. Add a landmark such as przy kasach, “by the tills”, to help them find you.',
    ]
  ),
  'widzimy się jutro': page(
    [
      'Potwierdzasz jutrzejsze spotkanie na koniec rozmowy albo żegnasz się z kimś do jutra.',
      'Так в конце переписки подтверждают встречу на завтра или прощаются до завтра.',
      'You’re confirming tomorrow’s plans or signing off when you know you’ll see each other the next day.',
    ],
    [
      ['*widzimy się jutro* rano', 'увидимся завтра утром', 'see you tomorrow morning'],
      ['*widzimy się jutro* w biurze', 'увидимся завтра в офисе', 'see you at the office tomorrow'],
      ['to *widzimy się jutro*', 'тогда до завтра', 'see you tomorrow then'],
      [
        '*jutro się widzimy* na treningu',
        'завтра увидимся на тренировке',
        'see you at training tomorrow',
      ],
    ],
    [
      [
        '– Wszystko ustalone? – Tak, *widzimy się jutro* o dziesiątej.',
        '– Всё решили? – Да, увидимся завтра в десять.',
        '– All sorted? – Yes, see you tomorrow at ten.',
      ],
      [
        'Idę spać. *Widzimy się jutro* na pierwszych zajęciach!',
        'Я спать. Увидимся завтра на первой паре!',
        'I’m off to bed. See you in our first class tomorrow!',
      ],
      [
        '– *Widzimy się jutro*? – Tak, zarezerwowałam już stolik.',
        '– Завтра увидимся? – Да, я уже забронировала столик.',
        '– Are we still meeting tomorrow? – Yes, I’ve already booked a table.',
      ],
    ],
    [
      ['*widzimy się jutro*, do zobaczenia!', 'увидимся завтра, пока!', 'see you tomorrow, bye!'],
      ['czyli *widzimy się jutro*?', 'значит, завтра увидимся?', 'so we’re meeting tomorrow?'],
    ],
    [
      'В сообщении точка подтверждает договорённость, а вопросительный знак просит её подтвердить. Короткое прощание с тем же смыслом — Do jutra!',
      'A full stop confirms the plan. A question mark asks for confirmation. A shorter way to say goodbye is Do jutra!',
    ]
  ),
};
