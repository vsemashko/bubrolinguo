import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'wiesz co': page(
    [
      'Tak zwracasz uwagę drugiej osoby, gdy nagle coś ci przychodzi do głowy.',
      'Так привлекают внимание собеседника, когда вдруг появляется идея или хочется что-то предложить.',
      'You say this to get someone’s attention when an idea strikes you or you have a suggestion.',
    ],
    [
      ['*wiesz co*? Mam pomysł', 'а знаешь что? У меня идея', 'you know what? I’ve got an idea'],
      ['a *wiesz co*? Zostanę', 'а знаешь что? Я останусь', 'you know what? I’ll stay'],
      [
        '*wiesz co*, jednak nie',
        'знаешь, пожалуй, всё-таки нет',
        'you know what, on second thoughts, no',
      ],
      [
        '*wiecie co*? Chodźmy stąd',
        'знаете что? Пойдёмте отсюда',
        'you know what, everyone? Let’s get out of here',
      ],
    ],
    [
      [
        '– Czekamy na autobus? – *Wiesz co*? Przejdźmy się.',
        '– Ждём автобус? – А знаешь что? Давай прогуляемся.',
        '– Shall we wait for the bus? – You know what? Let’s walk.',
      ],
      [
        '*Wiesz co*? Oddam ci pieniądze od razu, póki pamiętam.',
        'Знаешь что? Верну тебе деньги сразу, пока помню.',
        'You know what? I’ll pay you back now, while I remember.',
      ],
      [
        '*Wiecie co*? Zróbmy sobie zdjęcie, zanim wszyscy się rozejdą.',
        'Знаете что? Давайте сфотографируемся, пока все не разошлись.',
        'You know what? Let’s take a photo before everyone leaves.',
      ],
    ],
    [
      ['albo *wiesz co*?', 'или знаешь что?', 'or, you know what?'],
      ['*wie pani co*?', 'знаете что? (к женщине на «вы»)', 'you know what? (polite, to a woman)'],
    ],
    [
      'После Wiesz co? обычно сразу говорят, что пришло в голову. Отвечать «знаю» или «не знаю» здесь не нужно.',
      'People usually go straight on to share their idea. There’s no need to reply “I know” or “I don’t know”.',
    ]
  ),
  'słuchaj, mam pytanie': page(
    [
      'Prosisz kogoś znajomego o chwilę uwagi, bo chcesz o coś zapytać.',
      'Так просят знакомого на минутку отвлечься, чтобы задать вопрос.',
      'You get a friend’s attention because you’d like to ask them something.',
    ],
    [
      [
        '*słuchaj, mam pytanie* o jutro',
        'слушай, у меня вопрос насчёт завтра',
        'listen, I’ve got a question about tomorrow',
      ],
      [
        '*słuchaj, mam pytanie* do ciebie',
        'слушай, у меня к тебе вопрос',
        'hey, can I ask you something?',
      ],
      [
        '*słuchaj, mam pytanie* w sprawie umowy',
        'слушай, у меня вопрос по договору',
        'listen, I’ve got a question about the contract',
      ],
      [
        '*słuchajcie, mam pytanie* do was obu',
        'слушайте, у меня вопрос к вам обоим',
        'hey, I’ve got a question for you both',
      ],
    ],
    [
      [
        '– *Słuchaj, mam pytanie*. – Jasne, pytaj.',
        '– Слушай, у меня вопрос. – Конечно, спрашивай.',
        '– Hey, can I ask you something? – Of course, go ahead.',
      ],
      [
        '*Słuchaj, mam pytanie*. Czy dla psa też trzeba kupić bilet?',
        'Слушай, у меня вопрос. На собаку тоже надо покупать билет?',
        'Hey, quick question. Do I need to buy a ticket for the dog too?',
      ],
      [
        '*Słuchajcie, mam pytanie*. Kto wczoraj zamykał sklep?',
        'Слушайте, у меня вопрос. Кто вчера закрывал магазин?',
        'Can I ask you all something? Who closed the shop yesterday?',
      ],
    ],
    [
      ['*słuchaj, mam jedno pytanie*', 'слушай, у меня один вопрос', 'hey, just one question'],
      [
        '*słuchaj, mam jeszcze pytanie*',
        'слушай, у меня ещё вопрос',
        'listen, I’ve got one more question',
      ],
    ],
    [
      'Słuchaj подходит для разговора на «ты». К незнакомому человеку можно обратиться мягче — Przepraszam, mam pytanie.',
      'Use Słuchaj with someone you call ty. With a stranger, try Przepraszam, mam pytanie (“Excuse me, I have a question”).',
    ]
  ),
  'o co chodzi': page(
    [
      'Pytasz, co się stało albo na czym polega problem.',
      'Так спрашивают, что случилось или в чём суть проблемы.',
      'You’re asking what’s happened or what the problem is.',
    ],
    [
      ['ale *o co chodzi*?', 'а в чём дело?', 'but what’s the matter?'],
      ['*o co tu chodzi*?', 'что тут происходит?', 'what’s going on here?'],
      ['nie rozumiem, *o co chodzi*', 'не понимаю, в чём дело', 'I don’t get what’s going on'],
      ['już wiem, *o co chodzi*', 'теперь я понимаю, в чём дело', 'now I see what this is about'],
    ],
    [
      [
        '– Możemy porozmawiać? – Jasne. *O co chodzi*?',
        '– Можем поговорить? – Конечно. В чём дело?',
        '– Can we talk? – Sure. What’s up?',
      ],
      [
        'Wszyscy się śmieją, a ja nie wiem, *o co chodzi*.',
        'Все смеются, а я не пойму, в чём дело.',
        'Everyone’s laughing and I’ve no idea what’s going on.',
      ],
      [
        'Przepraszam, czy może mi pan wyjaśnić, *o co chodzi* z tą opłatą?',
        'Извините, не могли бы вы объяснить, что это за платёж?',
        'Excuse me, could you explain what this charge is for?',
      ],
    ],
    [
      ['powiedz mi, *o co chodzi*', 'скажи мне, в чём дело', 'tell me what’s going on'],
      [
        '*o co chodzi* z tym biletem?',
        'что там с этим билетом?',
        'what’s the story with this ticket?',
      ],
    ],
    [
      'Короткое O co chodzi? может прозвучать резко. Вежливый вариант в учреждении — Czy może mi pani wyjaśnić, o co chodzi?',
      'A bare O co chodzi? can sound abrupt. At a public office you could ask Czy może mi pani wyjaśnić, o co chodzi?',
    ]
  ),
  'w sensie': page(
    [
      'Tak prosisz o wyjaśnienie. Możesz też od razu podać swoją wersję i sprawdzić, czy dobrze rozumiesz.',
      'Так переспрашивают. Можно сразу предложить своё толкование и проверить, верно ли ты понимаешь собеседника.',
      'You ask for clarification, sometimes suggesting a possible meaning to check you’ve understood.',
    ],
    [
      ['*w sensie* teraz?', 'в смысле, прямо сейчас?', 'you mean now?'],
      ['*w sensie* na stałe?', 'то есть насовсем?', 'you mean for good?'],
      ['*w sensie* ty i ja?', 'в смысле, мы с тобой?', 'as in, you and me?'],
      ['*w jakim sensie*?', 'в каком смысле?', 'in what sense?'],
    ],
    [
      [
        '– Od jutra pracuję z domu. – *W sensie*? – Zamknęli nam biuro.',
        '– С завтрашнего дня работаю из дома. – В смысле? – У нас офис закрыли.',
        '– I’m working from home as of tomorrow. – What do you mean? – They’ve closed our office.',
      ],
      [
        '– Bierzemy duży stół. – *W sensie* ten na osiem osób?',
        '– Берём большой стол. – В смысле, тот на восемь человек?',
        '– We’ll take the big table. – You mean the one that seats eight?',
      ],
      [
        '– Jestem wolna. – *W sensie* dziś wieczorem czy w ogóle?',
        '– Я свободна. – В смысле, сегодня вечером или вообще?',
        '– I’m free. – As in, free tonight or single?',
      ],
    ],
    [
      ['ale *w sensie* co?', 'а что конкретно ты имеешь в виду?', 'but what exactly do you mean?'],
      [
        '*w sensie* razem czy osobno?',
        'то есть вместе или по отдельности?',
        'you mean together or separately?',
      ],
    ],
    [
      'Короткое W sensie? подходит для непринуждённого разговора. Полный вопрос W jakim sensie? звучит нейтральнее.',
      'The short question W sensie? is casual. W jakim sensie? works in a wider range of situations.',
    ]
  ),
  'co masz na myśli': page(
    [
      'Prosisz rozmówcę, żeby wyjaśnił, co znaczą jego słowa.',
      'Просьба пояснить, что именно собеседник хочет сказать.',
      'You’re asking someone to explain exactly what they mean by what they’ve said.',
    ],
    [
      [
        '*co masz na myśli*, mówiąc „tanio”?',
        'что для тебя значит «дёшево»?',
        'what do you mean by “cheap”?',
      ],
      [
        '*co dokładnie masz na myśli*?',
        'что конкретно ты имеешь в виду?',
        'what exactly do you mean?',
      ],
      [
        'już rozumiem, *co masz na myśli*',
        'теперь понимаю, что ты имеешь в виду',
        'now I see what you mean',
      ],
      [
        '*co ma pan na myśli*?',
        'что вы имеете в виду? (к мужчине)',
        'what do you mean? (polite, to a man)',
      ],
    ],
    [
      [
        '– Przyszedł czas na zmiany. – *Co masz na myśli*? – Szukam nowej pracy.',
        '– Пора что-то менять. – Что ты имеешь в виду? – Я ищу новую работу.',
        '– It’s time for a change. – What do you mean? – I’m looking for a new job.',
      ],
      [
        '*Co masz na myśli*, kiedy mówisz, że mieszkanie jest „przytulne”?',
        'Что ты имеешь в виду, когда говоришь, что квартира «уютная»?',
        'What do you mean when you say the flat is “cosy”?',
      ],
      [
        'Pokaż mi to na mapie, bo nie wiem, *co masz na myśli*.',
        'Покажи мне на карте, а то я не понимаю, что ты имеешь в виду.',
        'Show me on the map because I’m not sure what you mean.',
      ],
    ],
    [
      ['powiedz, *co masz na myśli*', 'поясни, что ты имеешь в виду', 'tell me what you mean'],
      [
        '*co ma pani na myśli*?',
        'что вы имеете в виду? (к женщине)',
        'what do you mean? (polite, to a woman)',
      ],
    ],
    [
      'Так удобно переспросить о конкретном слове. Добавь mówiąc и повтори его — Co masz na myśli, mówiąc „później”?',
      'To ask about a particular word, add mówiąc and repeat it. Co masz na myśli, mówiąc „później”? means “What do you mean by later?”',
    ]
  ),
  'chodzi o to, że': page(
    [
      'Po tych słowach wyjaśniasz, co jest ważne albo gdzie leży problem.',
      'Так вводят пояснение и называют главное или уточняют, в чём проблема.',
      'You use this to explain the main point or say what the problem is.',
    ],
    [
      [
        '*chodzi o to, że* nie zdążymy',
        'дело в том, что мы не успеем',
        'the thing is, we won’t make it in time',
      ],
      [
        '*chodzi o to, że* pracuję w nocy',
        'дело в том, что я работаю по ночам',
        'the thing is, I work nights',
      ],
      [
        'tu *chodzi o to, że* brakuje miejsca',
        'дело тут в том, что мало места',
        'the issue here is that there isn’t enough room',
      ],
      [
        '*chodziło o to, że* było za drogo',
        'дело было в том, что вышло слишком дорого',
        'the problem was that it cost too much',
      ],
    ],
    [
      [
        '– Nie smakuje ci? – *Chodzi o to, że* nie jem mięsa.',
        '– Тебе не нравится? – Дело в том, что я не ем мясо.',
        '– Don’t you like it? – The thing is, I don’t eat meat.',
      ],
      [
        '*Chodzi o to, że* pod tym adresem są dwa wejścia.',
        'Дело в том, что по этому адресу два входа.',
        'The thing is, there are two entrances at this address.',
      ],
      [
        'Nie mam nic przeciwko psom. *Chodzi o to, że* ten pies szczeka całą noc.',
        'Я ничего не имею против собак. Дело в том, что этот пёс лает всю ночь.',
        'I’ve got nothing against dogs. The trouble is, this one barks all night.',
      ],
    ],
    [
      [
        '*właśnie o to chodzi, że* nie wiemy',
        'в том-то и дело, что мы не знаем',
        'that’s just it, we don’t know',
      ],
      [
        '*chodzi mi o to, że* to za późno',
        'я хочу сказать, что это слишком поздно',
        'what I mean is, that’s too late',
      ],
    ],
    [
      'После że поясняют факт. Чтобы сказать о цели, пригодится żeby — Chodzi o to, żeby zdążyć означает «главное — успеть».',
      'Use że for a fact and żeby for an aim. Chodzi o to, żeby zdążyć means “the point is to get there in time”.',
    ]
  ),
  'no tak': page(
    [
      'Coś ci się przypomina albo nagle rozumiesz, dlaczego tak jest.',
      'Так реагируют, когда что-то вспомнили или вдруг поняли, в чём дело.',
      'You say this when you remember something or suddenly see why things are the way they are.',
    ],
    [
      ['*no tak*, teraz pamiętam', 'а, ну да, теперь помню', 'oh yes, now I remember'],
      ['*no tak*, przecież to jutro', 'а, точно, это же завтра', 'oh right, that’s tomorrow'],
      ['*no tak*, wszystko jasne', 'ну да, теперь всё ясно', 'oh, that explains it'],
      ['*no tak*, znowu to samo', 'ну да, опять то же самое', 'oh, here we go again'],
    ],
    [
      [
        '– Winda dziś nie działa. – *No tak*, widziałam kartkę na dole.',
        '– Лифт сегодня не работает. – А, ну да, я видела объявление внизу.',
        '– The lift’s out of order today. – Oh yes, I saw the notice downstairs.',
      ],
      [
        '*No tak*, okulary mam na głowie, a szukam ich po całym domu.',
        'А, ну да, очки у меня на голове, а я их по всему дому ищу.',
        'Oh, of course, my glasses are on my head and I’ve been looking all over the house.',
      ],
      [
        '– Już jest ciemno? – *No tak*, wczoraj zmieniliśmy czas.',
        '– Уже темно? – Ну да, вчера же часы перевели.',
        '– Is it dark already? – Well, yes, the clocks changed yesterday.',
      ],
    ],
    [
      ['a, *no tak*!', 'а, точно!', 'oh, right!'],
      ['*no tak*, ale…', 'ну да, но…', 'well, yes, but…'],
    ],
    [
      'Тон меняет смысл. Быстрое No tak! часто означает «а, точно!», а протяжное No taaak… может выдать сомнение или досаду.',
      'Listen for the tone. A quick No tak! often means “oh, right!” Drawing out the vowel can suggest doubt or exasperation.',
    ]
  ),
  'w sumie': page(
    [
      'Po chwili namysłu coś wydaje ci się rozsądne albo masz już zdanie na ten temat.',
      'Так высказывают мнение после короткого раздумья или соглашаются с предложением.',
      'You’ve given something a little thought and want to share your view or agree to a suggestion.',
    ],
    [
      ['*w sumie* tak', 'в принципе, да', 'actually, yes'],
      ['*w sumie* nie wiem', 'если подумать, я и не знаю', 'come to think of it, I’m not sure'],
      ['*w sumie* niezły pomysł', 'а ведь неплохая идея', 'not a bad idea, actually'],
      ['*w sumie* masz rację', 'а ведь и правда', 'you’ve got a point, actually'],
    ],
    [
      [
        '– Skoczymy na kawę? – *W sumie* mogę, mam jeszcze pół godziny.',
        '– Сходим на кофе? – В принципе, могу, у меня ещё полчаса.',
        '– Fancy a coffee? – Actually, I could. I’ve still got half an hour.',
      ],
      [
        '*W sumie* to dobrze, że nie kupiliśmy tych biletów.',
        'Если подумать, хорошо, что мы не купили эти билеты.',
        'Come to think of it, it’s a good thing we didn’t buy those tickets.',
      ],
      [
        'Początek był nudny, ale *w sumie* film mi się podobał.',
        'Начало было скучное, но в целом фильм мне понравился.',
        'The beginning was dull, but on the whole I enjoyed the film.',
      ],
    ],
    [
      ['*w sumie* czemu nie?', 'а почему бы и нет?', 'actually, why not?'],
      ['*w sumie* to zależy', 'вообще-то смотря по обстоятельствам', 'well, it depends, really'],
    ],
    [
      'При подсчёте w sumie означает «всего». Фраза W sumie jest nas czworo значит «Всего нас четверо».',
      'When counting, w sumie means “in total”. W sumie jest nas czworo means “there are four of us altogether”.',
    ]
  ),
  'swoją drogą': page(
    [
      'To, o czym mówicie, podsuwa ci inną, luźno związaną z tym myśl.',
      'Тема разговора напомнила тебе о чём-то ещё, и хочется попутно об этом сказать.',
      'Something in the conversation brings a related thought to mind and you want to mention it.',
    ],
    [
      [
        '*swoją drogą*, kto to wymyślił?',
        'кстати, кто это придумал?',
        'by the way, whose idea was it?',
      ],
      [
        '*swoją drogą*, ciekawe, ile to kosztuje',
        'кстати, интересно, сколько это стоит',
        'I wonder how much that costs, by the way',
      ],
      [
        'a *swoją drogą*, co u niej?',
        'а кстати, как она поживает?',
        'and how’s she doing, by the way?',
      ],
      [
        '*swoją drogą*, masz rację',
        'кстати, тут я с тобой соглашусь',
        'you’ve got a point, by the way',
      ],
    ],
    [
      [
        '– Basia wraca w maju. – *Swoją drogą*, ma już gdzie mieszkać?',
        '– Бася возвращается в мае. – Кстати, ей уже есть где жить?',
        '– Basia’s coming back in May. – Has she got somewhere to live, by the way?',
      ],
      [
        'Pięknie tu nad Wisłą. *Swoją drogą*, kiedy otworzyli ten most?',
        'Как красиво здесь, на Висле. Кстати, когда открыли этот мост?',
        'It’s lovely here by the Vistula. By the way, when did they open this bridge?',
      ],
      [
        'Oddałam rower do naprawy. A *swoją drogą*, twój już działa?',
        'Я отдала велосипед в ремонт. А кстати, твой уже на ходу?',
        'I took my bike in for repairs. By the way, is yours working again?',
      ],
    ],
    [
      ['a *swoją drogą*…', 'а ещё, кстати…', 'and by the way…'],
      [
        '*swoją drogą*, dobrze, że pytasz',
        'кстати, хорошо, что ты спрашиваешь',
        'by the way, I’m glad you asked',
      ],
    ],
    [
      'В начале реплики это «кстати». В выражении iść swoją drogą у дороги уже другой смысл — «идти своим путём».',
      'At the start of a remark it means “by the way”. In iść swoją drogą it’s about going your own way.',
    ]
  ),
  'tak w ogóle': page(
    [
      'Tak przechodzisz do innej sprawy, czasem takiej, od której trzeba było zacząć.',
      'Так переходят к другому вопросу. Иногда это то, с чего стоило начать разговор.',
      'You turn to another subject, sometimes something you should have mentioned in the first place.',
    ],
    [
      [
        'a *tak w ogóle* to skąd jesteś?',
        'а ты вообще откуда?',
        'so where are you from, by the way?',
      ],
      ['*tak w ogóle* to lubię zimę', 'вообще-то я люблю зиму', 'I actually like winter'],
      ['a *tak w ogóle* jak się masz?', 'а вообще как у тебя дела?', 'how are you doing, anyway?'],
      [
        '*tak w ogóle* to mój pierwszy raz',
        'вообще-то у меня это впервые',
        'this is actually my first time',
      ],
    ],
    [
      [
        '– A *tak w ogóle* to jak masz na imię? – Michał. A ty?',
        '– А как тебя, кстати, зовут? – Михал. А тебя?',
        '– By the way, what’s your name? – Michał. And yours?',
      ],
      [
        'A *tak w ogóle* to wszystkiego najlepszego! Prawie zapomniałem.',
        'А вообще-то с днём рождения! Чуть не забыл.',
        'Oh, and happy birthday, by the way! I nearly forgot.',
      ],
      [
        'My tu o kolorze ścian, a *tak w ogóle* to mieszkanie jest jeszcze wolne?',
        'Мы тут о цвете стен, а квартира вообще ещё свободна?',
        'Here we are discussing wall colours, but is the flat even still available?',
      ],
    ],
    [
      ['a *tak w ogóle* to…', 'а вообще-то…', 'oh, and by the way…'],
      ['*tak w ogóle* to dzięki', 'кстати, спасибо', 'thanks, by the way'],
    ],
    [
      'В чате часто пишут A tak w ogóle to… Обрати внимание на раздельное w ogóle и букву ó.',
      'A tak w ogóle to… is a common way of switching topics in a chat. Write w ogóle as two words, with ó.',
    ]
  ),
  'wracając do tematu': page(
    [
      'Po krótkiej rozmowie o czymś innym znowu mówisz o głównej sprawie.',
      'Так возвращаются к главной теме, если разговор на время ушёл в сторону.',
      'You pick up the main thread of the conversation after a digression.',
    ],
    [
      [
        '*wracając do tematu*, mam pytanie',
        'возвращаясь к теме, хочу задать вопрос',
        'back to the point, I have a question',
      ],
      [
        '*wracając do tematu* mieszkania',
        'возвращаясь к вопросу о квартире',
        'getting back to the flat',
      ],
      ['*wracając do tematu* urlopów', 'возвращаясь к теме отпусков', 'getting back to holidays'],
      [
        '*wracając do tematu*, podam przykład',
        'возвращаясь к теме, приведу пример',
        'getting back to the point, let me give an example',
      ],
    ],
    [
      [
        '– *Wracając do tematu*, możemy już wybrać datę? – Tak, pasuje mi sobota.',
        '– Вернёмся к теме. Можем уже выбрать дату? – Да, мне подходит суббота.',
        '– Getting back to the point, can we pick a date now? – Yes, Saturday suits me.',
      ],
      [
        'A *wracając do tematu* wyjazdu, znalazłem nam tani nocleg.',
        'А возвращаясь к нашей поездке, я нашёл нам недорогое жильё.',
        'Getting back to our trip, I’ve found us somewhere cheap to stay.',
      ],
      [
        '*Wracając do tematu*, chcę jeszcze zapytać o koszty dostawy.',
        'Возвращаясь к теме, хочу ещё спросить о стоимости доставки.',
        'Back to the point, I’d also like to ask about delivery costs.',
      ],
    ],
    [
      ['ale *wracając do tematu*…', 'но вернёмся к теме…', 'but back to the point…'],
      [
        '*wróćmy do tematu*, proszę',
        'давайте вернёмся к теме, пожалуйста',
        'let’s get back to the point, please',
      ],
    ],
    [
      'Уточнить тему можно словом в родительном падеже — wracając do tematu czego? Например, wyjazdu или remontu.',
      'To name the topic, use the genitive after do tematu. Try wracając do tematu wyjazdu, “getting back to the trip”.',
    ]
  ),
  'daj mi dokończyć': page(
    [
      'Ktoś ci przerywa, a ty chcesz jeszcze powiedzieć resztę.',
      'Так просят дать договорить, когда собеседник перебивает.',
      'Someone has interrupted you and you’d like to finish what you were saying.',
    ],
    [
      ['*daj mi dokończyć* zdanie', 'дай мне закончить фразу', 'let me finish my sentence'],
      ['*daj mi dokończyć* myśl', 'дай мне закончить мысль', 'let me finish my thought'],
      ['*dajcie mi dokończyć*', 'дайте мне договорить', 'let me finish, everyone'],
      ['*dasz mi dokończyć*?', 'дашь мне договорить?', 'will you let me finish?'],
    ],
    [
      [
        '– Przecież już to wiem! – *Daj mi dokończyć*, będzie niespodzianka.',
        '– Да я это уже знаю! – Дай мне договорить, дальше будет сюрприз.',
        '– I know that already! – Let me finish, there’s a surprise coming.',
      ],
      [
        'Mamo, *daj mi dokończyć* zdanie, potem wszystko ci pokażę.',
        'Мам, дай мне закончить фразу, потом я тебе всё покажу.',
        'Mum, let me finish my sentence and then I’ll show you everything.',
      ],
      [
        'Proszę, *dajcie mi dokończyć*. Za chwilę odpowiem na wszystkie pytania.',
        'Пожалуйста, дайте мне договорить. Сейчас я отвечу на все вопросы.',
        'Please let me finish. I’ll answer all your questions in a moment.',
      ],
    ],
    [
      ['tylko *daj mi dokończyć*', 'только дай мне договорить', 'just let me finish'],
      [
        '*proszę mi dać dokończyć*',
        'пожалуйста, дайте мне договорить',
        'please let me finish (formal)',
      ],
    ],
    [
      'Daj звучит требовательно. На встрече с коллегами мягче спросить Czy mogę dokończyć? — «Можно я договорю?»',
      'Daj is quite direct. In a meeting you might prefer Czy mogę dokończyć? (“May I finish?”).',
    ]
  ),
  'szczerze mówiąc': page(
    [
      'Chcesz powiedzieć, co naprawdę myślisz, choć komuś może się to nie spodobać.',
      'Так предваряют откровенное мнение, особенно если оно может кому-то не понравиться.',
      'You’re about to say what you really think, even if somebody might not like it.',
    ],
    [
      ['*szczerze mówiąc*, nie wiem', 'честно говоря, не знаю', 'to be honest, I don’t know'],
      [
        '*szczerze mówiąc*, wolę zostać',
        'честно говоря, я лучше останусь',
        'honestly, I’d rather stay',
      ],
      ['*mówiąc szczerze*, mam dość', 'если честно, с меня хватит', 'to be frank, I’ve had enough'],
      [
        '*szczerze mówiąc*, trochę się boję',
        'честно говоря, мне немного страшно',
        'to be honest, I’m a bit scared',
      ],
    ],
    [
      [
        '– Podoba ci się ta lampa? – *Szczerze mówiąc*, wolałem starą.',
        '– Тебе нравится эта лампа? – Честно говоря, старая мне нравилась больше.',
        '– Do you like this lamp? – To be honest, I preferred the old one.',
      ],
      [
        'Ja, *szczerze mówiąc*, też nie rozumiem tego żartu.',
        'Я, честно говоря, тоже не понимаю этой шутки.',
        'To be honest, I don’t get the joke either.',
      ],
      [
        '*Szczerze mówiąc*, bez twojej pomocy nie dałabym rady.',
        'Честно говоря, без твоей помощи я бы не справилась.',
        'Honestly, I couldn’t have managed without your help.',
      ],
    ],
    [
      ['tak *szczerze mówiąc*…', 'если уж совсем честно…', 'if I’m being really honest…'],
      [
        '*szczerze powiedziawszy*, nie pamiętam',
        'по правде говоря, я не помню',
        'to tell the truth, I don’t remember',
      ],
    ],
    [
      'В середине фразы этот оборот выделяют с двух сторон запятыми. В короткой реплике хватит и одного Szczerze? — «Честно?»',
      'Use a comma on each side when the phrase comes in the middle of a sentence. In conversation you can shorten it to Szczerze? (“Honestly?”).',
    ]
  ),
  'jak by to powiedzieć': page(
    [
      'Robisz krótką przerwę, żeby znaleźć odpowiednie słowa, zwłaszcza gdy nie chcesz kogoś urazić.',
      'Так заполняют паузу, пока подбирают слова, особенно когда боятся кого-то задеть.',
      'You pause to find the right words, especially when you’d rather not hurt someone’s feelings.',
    ],
    [
      ['no, *jak by to powiedzieć*…', 'ну, как бы это сказать…', 'well, how shall I put it…'],
      ['*jak by ci to powiedzieć*…', 'как бы тебе это сказать…', 'how can I put this to you…'],
      [
        '*jak by to delikatnie powiedzieć*…',
        'как бы это помягче сказать…',
        'how can I put this gently…',
      ],
      ['*jak by to ująć*…', 'как бы это выразить…', 'how can I put it…'],
    ],
    [
      [
        '– I jak nowy szef? – *Jak by to powiedzieć*… Lubi mówić.',
        '– Ну как новый начальник? – Как бы это сказать… Любит поговорить.',
        '– What’s the new boss like? – How shall I put it… He likes to talk.',
      ],
      [
        'Pokój był, *jak by to powiedzieć*, trochę mniejszy niż na zdjęciu.',
        'Комната была, как бы это сказать, чуть меньше, чем на фотографии.',
        'The room was, how shall I put it, a little smaller than in the photo.',
      ],
      [
        '*Jak by ci to powiedzieć*… Twój kot właśnie zjadł naszą kolację.',
        'Как бы тебе это сказать… Твой кот только что съел наш ужин.',
        'How do I put this… Your cat’s just eaten our dinner.',
      ],
    ],
    [
      [
        '*jak by to najlepiej powiedzieć*?',
        'как бы лучше это сказать?',
        'what’s the best way to put this?',
      ],
      [
        'czekaj, *jak by to powiedzieć*…',
        'погоди, как бы это сказать…',
        'hang on, how shall I put it…',
      ],
    ],
    [
      'Здесь jak и by пишутся отдельно. Спрашиваем, каким способом это сказать. А в выражении jakby co («если что») первое слово пишется слитно.',
      'Write jak and by separately here. You’re asking how best to say something. In jakby co (“if need be”), jakby is one word.',
    ]
  ),
  'coś w tym jest': page(
    [
      'Przyznajesz, że w tym, co ktoś powiedział, może być trochę prawdy.',
      'Ты допускаешь, что в словах собеседника есть доля правды.',
      'You admit that there may be some truth in what someone’s just said.',
    ],
    [
      ['chyba *coś w tym jest*', 'пожалуй, что-то в этом есть', 'there might be something in that'],
      [
        'faktycznie, *coś w tym jest*',
        'и правда, в этом что-то есть',
        'actually, you’ve got a point',
      ],
      [
        'jednak *coś w tym jest*',
        'а ведь в этом всё-таки что-то есть',
        'there’s something in it after all',
      ],
      [
        'może i *coś w tym jest*',
        'может, в этом и есть доля правды',
        'perhaps there is something in that',
      ],
    ],
    [
      [
        '– Rano lepiej mi się uczy. – *Coś w tym jest*. Wtedy nikt nie dzwoni.',
        '– Мне проще заниматься по утрам. – Что-то в этом есть. В это время никто не звонит.',
        '– I find it easier to study in the morning. – You’ve got a point. Nobody rings then.',
      ],
      [
        'Mówią, że po spacerze lepiej się myśli. Chyba *coś w tym jest*.',
        'Говорят, после прогулки лучше думается. Пожалуй, что-то в этом есть.',
        'They say you think more clearly after a walk. There might be something in that.',
      ],
      [
        '– To chyba przez ten stary kabel. – *Coś w tym jest*, z innym działa.',
        '– Наверное, дело в старом кабеле. – Похоже на то, с другим работает.',
        '– It might be that old cable. – You could be right. It works with a different one.',
      ],
    ],
    [
      ['no, *coś w tym jest*', 'ну, в этом что-то есть', 'well, there’s something in that'],
      ['*coś w tym jest*, ale…', 'что-то в этом есть, но…', 'you have a point, but…'],
    ],
    [
      'Удобный способ согласиться отчасти. Если сомнений совсем нет, подойдёт Masz rację — «И правда, так и есть».',
      'A handy way to agree up to a point. For full agreement, say Masz rację (“You’re right”).',
    ]
  ),
  'tak czy siak': page(
    [
      'Nieważne, którą z możliwości wybierzemy, skutek będzie taki sam.',
      'Какой вариант ни выберем, результат будет один и тот же.',
      'Whichever option we choose, the result will be the same.',
    ],
    [
      ['*tak czy siak* przyjdę', 'я в любом случае приду', 'I’ll come either way'],
      ['*tak czy siak* jest za późno', 'так или иначе, уже поздно', 'it’s too late either way'],
      [
        '*tak czy siak* trzeba zapłacić',
        'платить всё равно придётся',
        'we’ll have to pay either way',
      ],
      ['*tak czy siak* dzięki', 'в любом случае спасибо', 'thanks anyway'],
    ],
    [
      [
        '– Pojedziemy dziś czy jutro? – *Tak czy siak* musimy zatankować.',
        '– Поедем сегодня или завтра? – Заправиться придётся в любом случае.',
        '– Shall we go today or tomorrow? – We’ll need to get petrol either way.',
      ],
      [
        'Nie wiem, czy dostanę wolne. *Tak czy siak* dam ci znać wieczorem.',
        'Не знаю, дадут ли мне выходной. В любом случае напишу вечером.',
        'I don’t know if I’ll get the day off. Either way, I’ll let you know tonight.',
      ],
      [
        'Z cukrem czy bez, *tak czy siak* nie lubię kawy.',
        'С сахаром или без, я всё равно не люблю кофе.',
        'With or without sugar, I still don’t like coffee.',
      ],
    ],
    [
      ['ale *tak czy siak*…', 'но в любом случае…', 'but either way…'],
      [
        '*tak czy inaczej* trzeba zacząć',
        'так или иначе, надо начинать',
        'either way, we need to get started',
      ],
    ],
    [
      'Siak здесь составляет пару с tak. В деловом письме ту же мысль можно передать нейтральным tak czy inaczej.',
      'Siak goes with tak in this informal expression. In a business email, tak czy inaczej is a more neutral choice.',
    ]
  ),
  'i co z tego': page(
    [
      'Dajesz do zrozumienia, że czyjś argument niczego nie zmienia.',
      'Так отвечают, когда довод собеседника ничего не меняет.',
      'You’re saying that the other person’s point makes no difference.',
    ],
    [
      ['no *i co z tego*?', 'ну и что с того?', 'well, so what?'],
      ['*i co z tego*, że pada?', 'и что с того, что идёт дождь?', 'so what if it’s raining?'],
      ['*co z tego*, że to modne?', 'ну и что, что это модно?', 'so what if it’s fashionable?'],
      [
        '*i co z tego*, że jestem tu nowa?',
        'и что с того, что я здесь новенькая?',
        'so what if I’m new here?',
      ],
    ],
    [
      [
        '– Przecież wszyscy już to mają. – *I co z tego*? Ja tego nie potrzebuję.',
        '– Да это уже у всех есть. – И что с того? Мне это не нужно.',
        '– But everyone’s got one already. – So what? I don’t need one.',
      ],
      [
        '*I co z tego*, że mam pięćdziesiąt lat? Zapisuję się na taniec.',
        'И что с того, что мне пятьдесят? Запишусь на танцы.',
        'So what if I’m fifty? I’m signing up for dance classes.',
      ],
      [
        '– Nie umiem śpiewać. – *I co z tego*? Tu chodzi o zabawę!',
        '– Я не умею петь. – Ну и что? Тут главное повеселиться!',
        '– I can’t sing. – So what? It’s all about having fun!',
      ],
    ],
    [
      ['a *co z tego*?', 'а что с того?', 'and so what?'],
      [
        '*i co z tego*, że nie wyszło?',
        'и что с того, что не получилось?',
        'so what if it didn’t work out?',
      ],
    ],
    [
      'С улыбкой так можно подбодрить друга. В споре тот же вопрос часто звучит пренебрежительно. Мягче сказать Dla mnie to nie problem.',
      'With a smile this can reassure a friend. In an argument it can sound dismissive. Dla mnie to nie problem (“That’s fine by me”) is gentler.',
    ]
  ),
  'jakby co': page(
    [
      'Mówisz, co zrobić albo gdzie cię znaleźć, gdyby pojawił się problem.',
      'Так подсказывают, что делать или где искать помощь, если что-то пойдёт не так.',
      'You say what to do or where to find you if a problem comes up.',
    ],
    [
      ['*jakby co*, pisz', 'если что, пиши', 'message me if you need anything'],
      ['*jakby co*, jestem obok', 'если что, я рядом', 'I’m close by if you need me'],
      [
        '*jakby co*, mam drugi klucz',
        'если что, у меня есть второй ключ',
        'I’ve got a spare key if we need it',
      ],
      [
        'masz mój numer, *jakby co*',
        'мой номер у тебя есть, если что',
        'you’ve got my number if you need me',
      ],
    ],
    [
      [
        '– A jeśli nie zdążę na pociąg? – *Jakby co*, możesz u nas przenocować.',
        '– А если я не успею на поезд? – Если что, можешь у нас переночевать.',
        '– What if I miss my train? – You can stay the night at ours if need be.',
      ],
      [
        '*Jakby co*, apteka przy dworcu jest jeszcze otwarta.',
        'Если что, аптека у вокзала ещё открыта.',
        'The chemist’s by the station is still open if you need anything.',
      ],
      [
        'Zostawiłem ci trochę gotówki w szufladzie, *jakby co*.',
        'Я оставил тебе немного наличных в ящике, если что.',
        'I’ve left you some cash in the drawer, just in case.',
      ],
    ],
    [
      ['*jakby co*, to dzwoń', 'если что, звони', 'give me a ring if anything comes up'],
      ['*jakby co*, damy radę', 'если что, справимся', 'if it comes to it, we’ll manage'],
    ],
    [
      'Короткая разговорная замена w razie czego. В переписке пишут jakby слитно и co отдельно. Уместно и в конце сообщения.',
      'A short, casual alternative to w razie czego. Write jakby as one word, then co. You can also put it at the end of a message.',
    ]
  ),
  'tak się składa, że': page(
    [
      'Mówisz o czymś, co akurat pasuje do rozmowy i może kogoś zaskoczyć.',
      'Так сообщают о совпадении или неожиданном обстоятельстве, которое пришлось к слову.',
      'You mention a coincidence or a surprising fact that happens to be relevant.',
    ],
    [
      [
        '*tak się składa, że* mam wolne',
        'так уж вышло, что у меня выходной',
        'I happen to have the day off',
      ],
      [
        '*tak się składa, że* znam jej brata',
        'так уж вышло, что я знаю её брата',
        'I happen to know her brother',
      ],
      [
        '*tak się składa, że* tam mieszkam',
        'так получилось, что я там живу',
        'I happen to live there',
      ],
      [
        '*tak się złożyło, że* byliśmy sami',
        'так вышло, что мы остались одни',
        'as it happened, we were on our own',
      ],
    ],
    [
      [
        '– Potrzebuję tłumacza. – *Tak się składa, że* moja siostra jest tłumaczką.',
        '– Мне нужен переводчик. – А у меня как раз сестра переводчица.',
        '– I need a translator. – My sister happens to be one.',
      ],
      [
        '*Tak się składa, że* oboje urodziliśmy się w tym samym szpitalu.',
        'Так уж вышло, что мы оба родились в одной и той же больнице.',
        'It just so happens that we were both born in the same hospital.',
      ],
      [
        '– A kto tu decyduje? – *Tak się składa, że* ja.',
        '– А кто тут решает? – Так уж вышло, что я.',
        '– And who decides that? – As it happens, I do.',
      ],
    ],
    [
      ['akurat *tak się składa, że* mam dwa', 'у меня как раз есть два', 'I happen to have two'],
      [
        '*tak się złożyło, że* się spotkaliśmy',
        'так получилось, что мы встретились',
        'we happened to meet',
      ],
    ],
    [
      'О прошлом часто говорят tak się złożyło, że. Короткий ответ Tak się składa, że ja может звучать иронично, особенно с ударением на ja.',
      'For a past coincidence try tak się złożyło, że. The reply Tak się składa, że ja can sound ironic, especially if you stress ja.',
    ]
  ),
  'wiesz, jak jest': page(
    [
      'Liczysz na to, że druga osoba zna podobną sytuację i zrozumie cię bez długiego tłumaczenia.',
      'Так намекают, что собеседнику ситуация знакома и он поймёт всё без долгих объяснений.',
      'You expect the other person to know the situation and understand without a long explanation.',
    ],
    [
      [
        '*wiesz, jak jest* w piątki',
        'знаешь, как бывает по пятницам',
        'you know what Fridays are like',
      ],
      [
        '*wiesz, jak jest* u nas w pracy',
        'знаешь, как у нас на работе',
        'you know what it’s like at our work',
      ],
      [
        '*wiesz, jak jest* z parkowaniem',
        'знаешь, как бывает с парковкой',
        'you know what parking’s like',
      ],
      [
        'przecież *wiesz, jak jest*',
        'ну ты же знаешь, как оно бывает',
        'you know how it is, after all',
      ],
    ],
    [
      [
        '– Długo czekaliście? – *Wiesz, jak jest* na poczcie przed świętami.',
        '– Долго ждали? – Знаешь, как бывает на почте перед праздниками.',
        '– Did you wait long? – You know what the post office is like before Christmas.',
      ],
      [
        'Miałem wpaść do babci na chwilę, ale *wiesz, jak jest*. Zostałem na obiad.',
        'Я хотел заскочить к бабушке на минутку, но знаешь, как бывает. Остался на обед.',
        'I was only going to pop in and see Gran, but you know how it is. I stayed for lunch.',
      ],
      [
        '*Wiecie, jak jest* w górach. Rano słońce, a za godzinę śnieg.',
        'Знаете, как бывает в горах. Утром солнце, а через час снег.',
        'You know what it’s like in the mountains. Sunshine in the morning and snow an hour later.',
      ],
    ],
    [
      ['no *wiesz, jak jest*…', 'ну, знаешь, как оно бывает…', 'well, you know how it is…'],
      [
        '*wiesz, jak to jest* z dziećmi',
        'знаешь, каково это с детьми',
        'you know what it’s like with children',
      ],
    ],
    [
      'Эта фраза опирается на общий опыт. Вместо объяснения опоздания она может прозвучать как отговорка. На письме перед jak нужна запятая.',
      'This appeals to shared experience. As an explanation for being late it can sound like an excuse. Put a comma before jak in writing.',
    ]
  ),
};
