import type { Entry } from '../../dictionary.ts';

/** Pages for the words of unit 3: asking what somebody means and clearing it up. */
export const entries: Record<string, Entry> = {
  'mieć na myśli': {
    plain: {
      pl: 'Chcieć powiedzieć właśnie to, a nie coś innego.',
      ru: 'То же «иметь в виду», только держат не в виду, а «на мысли». Выручает, когда понять можно по-разному: какая Анна, какая пятница и когда наступит «скоро».',
      en: 'Handy when something can be taken two ways: which Anna, which Friday, and how soon is “soon”?',
    },
    uses: [
      { pl: 'Kogo *masz na myśli*?', ru: 'Кого ты имеешь в виду?', en: 'Who do you mean?' },
      {
        pl: '*Mam na myśli* twoją siostrę.',
        ru: 'Я имею в виду твою сестру.',
        en: 'I mean your sister.',
      },
      {
        pl: 'Nie *miałem na myśli* twojej siostry.',
        ru: 'Я не имел в виду твою сестру.',
        en: 'I didn’t mean your sister.',
      },
      {
        pl: 'Co pan *ma na myśli*?',
        ru: 'Что вы имеете в виду?',
        en: 'What do you mean?',
      },
      { pl: 'Wiem, co *masz na myśli*.', ru: 'Я понимаю, о чём ты.', en: 'I know what you mean.' },
      {
        pl: 'Ona *miała na myśli* coś zupełnie innego.',
        ru: 'Она имела в виду совсем другое.',
        en: 'She meant something completely different.',
      },
    ],
    examples: [
      {
        pl: 'Szef powiedział „niedługo” i nikt nie wie, co *miał na myśli*.',
        ru: 'Шеф сказал «скоро», и никто не знает, что он имел в виду.',
        en: 'The boss said “soon”, and nobody knows what he meant.',
      },
      {
        pl: 'Kiedy Teodor mówi „drobna poprawka”, *ma na myśli* całkiem nowy dom.',
        ru: 'Когда Теодор говорит «чуть-чуть подправить», он имеет в виду построить дом заново.',
        en: 'When Teodor says “a little tweak”, he means a brand-new house.',
      },
      {
        pl: 'Dopiero po latach zrozumiałam, co mama *miała na myśli*, mówiąc: „Jeszcze mi podziękujesz”.',
        ru: 'Только через годы до меня дошло, что имела в виду мама, когда говорила: «Ты мне ещё спасибо скажешь».',
        en: 'It took me years to understand what Mum meant by “You’ll thank me one day”.',
      },
    ],
    together: [
      {
        pl: 'właśnie to *mam na myśli*',
        ru: 'именно это я и имею в виду',
        en: 'that’s exactly what I mean',
      },
      {
        pl: '*mam na myśli* to, że…',
        ru: 'я имею в виду, что…',
        en: 'what I mean is that…',
      },
      {
        pl: 'nie *miałem na myśli* nic złego',
        ru: 'я не хотел сказать ничего плохого',
        en: 'I didn’t mean any harm',
      },
      {
        pl: 'co autor *miał na myśli*',
        ru: 'что хотел сказать автор',
        en: 'what the author was trying to say',
      },
    ],
    careful: {
      ru: '«Имей в виду, завтра закрыто» – это другой глагол: pamiętaj, że jutro jest zamknięte. А в «я имею в виду, что…» не забудь to: mam na myśli to, że…',
      en: 'Only people can do it. Words and signs take znaczyć: co to znaczy?, “what does it mean?”. And “I mean it!” is something else again: mówię poważnie!',
    },
  },

  'chodzi mi o': {
    plain: {
      pl: 'Właśnie o tym mówię albo właśnie tego chcę.',
      ru: 'Никто никуда не идёт, хотя chodzić – «ходить». Так возвращают разговор к сути: я вот про что, дело вот в чём, а нужно мне вот что.',
      en: 'Nobody’s walking anywhere, even though chodzić means “to walk”. It brings a conversation back to the point: what this is about, what you really want.',
    },
    uses: [
      {
        pl: '*Chodzi mi o* tę czerwoną.',
        ru: 'Я имею в виду вон ту, красную.',
        en: 'I mean the red one.',
      },
      {
        pl: '*Chodziło mi o* jutro, nie o dziś.',
        ru: 'Я имел в виду завтра, а не сегодня.',
        en: 'I meant tomorrow, not today.',
      },
      { pl: 'O co mu *chodzi*?', ru: 'О чём это он?', en: 'What’s he on about?' },
      {
        pl: 'Panu Rudkowi *chodzi* tylko o święty spokój.',
        ru: 'Рудеку нужно одно: чтобы его не трогали.',
        en: 'All Rudek wants is a bit of peace and quiet.',
      },
      {
        pl: '*Chodzi o* to, że nie mam czasu.',
        ru: 'Дело в том, что у меня нет времени.',
        en: 'The thing is, I haven’t got time.',
      },
      {
        pl: '*Chodzi o* to, żeby nikt nie wiedział.',
        ru: 'Главное, чтобы никто не знал.',
        en: 'The whole point is for nobody to know.',
      },
    ],
    examples: [
      {
        pl: 'Dzwonię w sprawie ogłoszenia, *chodzi mi o* ten niebieski rower.',
        ru: 'Я звоню по объявлению, меня интересует синий велосипед.',
        en: 'I’m calling about your ad, the one for the blue bike.',
      },
      {
        pl: 'Bociana i Dzejson nie rozmawiają ze sobą od tygodnia. Podobno *chodzi o* ostatniego pączka.',
        ru: 'Бочана и Джейсон не разговаривают уже неделю. Говорят, всё из-за последнего пончика.',
        en: 'Bociana and Dzejson haven’t spoken for a week. Apparently it’s about the last doughnut.',
      },
      {
        pl: 'Nie znasz tej zasady? Jeśli nie wiadomo, o co chodzi, to *chodzi o* pieniądze.',
        ru: 'Не знаешь этого правила? Если непонятно, в чём дело, значит, дело в деньгах.',
        en: 'Don’t you know the rule? When nobody can say what it’s about, it’s about money.',
      },
    ],
    together: [
      { pl: 'jeśli *chodzi o* cenę', ru: 'что касается цены', en: 'as for the price' },
      { pl: 'nie o to *chodzi*', ru: 'не в этом дело', en: 'that’s not the point' },
      { pl: 'o co tu *chodzi*?', ru: 'что здесь происходит?', en: 'what’s going on here?' },
    ],
    careful: {
      ru: 'Русское «речь о сестре» подсказывает chodzi o siostrze, а нужно chodzi o siostrę, как «вижу сестру». O siostrze – после mówić: mówię o siostrze.',
      en: 'The “I” hides in mi, so it’s never chodzę. Chodzę o kulach is a real sentence, but it means “I’m on crutches”.',
    },
  },

  czyli: {
    plain: {
      pl: 'To samo innymi słowami. Czasem po prostu „więc”.',
      ru: 'Самый короткий способ проверить себя: скажи czyli и продолжи своими словами. Оно же «значит», когда вывод напрашивается сам.',
      en: 'The shortest way to check you’ve got it: say czyli, then put it in your own words. It’s also “so”, when the conclusion is obvious.',
    },
    uses: [
      {
        pl: 'Za tydzień, *czyli* piątego maja.',
        ru: 'Через неделю, то есть пятого мая.',
        en: 'In a week, that is, on the fifth of May.',
      },
      {
        pl: 'Idę do szefowej, *czyli* do mamy.',
        ru: 'Иду к начальнице, то есть к маме.',
        en: 'I’m off to see the boss. My mum, that is.',
      },
      {
        pl: 'Nie odbiera, *czyli* jeszcze śpi.',
        ru: 'Не берёт трубку, значит, ещё спит.',
        en: 'She isn’t answering, so she’s still asleep.',
      },
      {
        pl: '*Czyli* mam przyjść sam?',
        ru: 'То есть мне прийти одному?',
        en: 'So I should come on my own?',
      },
      {
        pl: '*Czyli* co teraz robimy?',
        ru: 'Так что мы теперь делаем?',
        en: 'So what do we do now?',
      },
      {
        pl: '– Zobaczymy. – *Czyli*?',
        ru: '– Посмотрим. – То есть?',
        en: '“We’ll see.” “Meaning?”',
      },
    ],
    examples: [
      {
        pl: 'Sklep jest czynny do dwudziestej, *czyli* mamy jeszcze pół godziny.',
        ru: 'Магазин открыт до восьми, значит, у нас ещё полчаса.',
        en: 'The shop is open until eight, so we’ve still got half an hour.',
      },
      {
        pl: 'Pan Rudek był dziś bardzo aktywny, *czyli* dwa razy wstał z fotela.',
        ru: 'Рудек сегодня был на редкость активен, то есть два раза встал с кресла.',
        en: 'Rudek had a very active day. In other words, he got out of his armchair twice.',
      },
      {
        pl: 'W ogłoszeniu napisali „mieszkanie z duszą”, *czyli* od pół wieku nikt go nie remontował.',
        ru: 'В объявлении написали «квартира с душой», то есть ремонта там не было полвека.',
        en: 'The ad said “a flat with character”, in other words nobody’s touched it for fifty years.',
      },
    ],
    together: [
      { pl: '*czyli* jednak!', ru: 'значит, всё-таки правда!', en: 'so it’s true after all!' },
      {
        pl: '*czyli* jesteśmy umówieni?',
        ru: 'значит, договорились?',
        en: 'so that’s settled, then?',
      },
      { pl: '*czyli* nic nowego', ru: 'то есть ничего нового', en: 'so nothing new, then' },
    ],
    careful: {
      ru: 'Если поправляешь себя, скажи to znaczy: o piątej, to znaczy o szóstej. А czyli – об одном и том же: o siedemnastej, czyli o piątej.',
      en: 'To correct yourself, say to znaczy: o piątej, to znaczy o szóstej. Czyli says the same thing another way: o siedemnastej, czyli o piątej.',
    },
  },

  'dobrze rozumiem, że': {
    plain: {
      pl: 'Mówię to swoimi słowami i pytam, czy tak jest.',
      ru: 'Вежливая страховка от сюрпризов: в банке, у врача, на работе. Спроси так один раз, и потом не придётся спорить.',
      en: 'Polite insurance against surprises at the bank, at the doctor’s and at work. Ask once like this, and nobody has to argue later.',
    },
    uses: [
      {
        pl: '*Dobrze rozumiem, że* to za darmo?',
        ru: 'Я правильно понимаю, что это бесплатно?',
        en: 'Am I right in thinking it’s free?',
      },
      {
        pl: 'Czy *dobrze rozumiem, że* płacę dwa razy?',
        ru: 'Правильно ли я понимаю, что плачу дважды?',
        en: 'So I’m paying twice, have I got that right?',
      },
      {
        pl: '*Dobrze zrozumiałam, że* jutro jest zamknięte?',
        ru: 'Я правильно поняла, что завтра закрыто?',
        en: 'Did I get that right, you’re closed tomorrow?',
      },
      {
        pl: 'Jeśli *dobrze rozumiem*, nic nie muszę robić.',
        ru: 'Если я правильно понимаю, мне ничего не нужно делать.',
        en: 'If I’ve got this right, I don’t have to do anything.',
      },
      {
        pl: 'Nie wiem, czy *dobrze rozumiem*.',
        ru: 'Не знаю, правильно ли я понимаю.',
        en: 'I’m not sure I’ve got this right.',
      },
      {
        pl: 'Tak, *dobrze pan rozumie*.',
        ru: 'Да, вы всё правильно понимаете.',
        en: 'Yes, you’ve got it right.',
      },
    ],
    examples: [
      {
        pl: '*Dobrze rozumiem, że* mam brać te tabletki rano i wieczorem?',
        ru: 'Я правильно понимаю, что эти таблетки нужно принимать утром и вечером?',
        en: 'Am I right that I should take these tablets morning and evening?',
      },
      {
        pl: 'Bociano, *dobrze rozumiem, że* mam klaskać po każdej arii, nawet w kuchni?',
        ru: 'Бочана, я правильно понимаю, что хлопать нужно после каждой арии, даже на кухне?',
        en: 'Bociana, am I right that I should clap after every aria, even in the kitchen?',
      },
      {
        pl: 'Czy *dobrze rozumiem, że* jeśli zrezygnuję do piątku, to nie zapłacę za kolejny miesiąc?',
        ru: 'Правильно ли я понимаю, что если отказаться до пятницы, то за следующий месяц платить не придётся?',
        en: 'Am I right that if I cancel by Friday, I won’t have to pay for another month?',
      },
    ],
    together: [
      {
        pl: 'chwila, czy ja *dobrze rozumiem*?',
        ru: 'погоди, я правильно понимаю?',
        en: 'hang on, let me get this straight',
      },
      {
        pl: 'o ile *dobrze rozumiem*',
        ru: 'насколько я понимаю',
        en: 'if I understand correctly',
      },
      {
        pl: 'mam nadzieję, że *dobrze zrozumiałem*',
        ru: 'надеюсь, я правильно понял',
        en: 'I hope I’ve got that right',
      },
    ],
    careful: {
      ru: '«Правильно» тянет сказать prawidłowo, но поляки говорят просто dobrze. И «что» здесь – że, а не co: rozumiem, że to koniec.',
      en: 'English happily drops “that”, Polish never drops że. And without dobrze it’s a statement: rozumiem, że to koniec, “I take it that’s the end”.',
    },
  },

  'przesłyszeć się': {
    plain: {
      pl: 'Usłyszeć coś innego, niż ktoś powiedział.',
      ru: 'Сказали piętnaście, а послышалось pięćdziesiąt. А ещё так возмущаются, когда слышно отлично, но верить не хочется.',
      en: 'They said piętnaście, you heard pięćdziesiąt. It’s also what people say when their ears work fine but they can’t believe them.',
    },
    uses: [
      {
        pl: 'Musiałem *się przesłyszeć*.',
        ru: 'Наверное, я ослышался.',
        en: 'I must have misheard.',
      },
      {
        pl: 'Czy ja *się przesłyszałam*?',
        ru: 'Я не ослышалась?',
        en: 'Did I hear that right?',
      },
      {
        pl: 'Nie, nie *przesłyszałeś się*.',
        ru: 'Нет, тебе не послышалось.',
        en: 'No, you heard right.',
      },
      {
        pl: 'Może babcia *się przesłyszała*?',
        ru: 'Может, бабушка ослышалась?',
        en: 'Maybe Grandma misheard?',
      },
      { pl: 'Oboje *się przesłyszeliśmy*.', ru: 'Мы оба ослышались.', en: 'We both misheard.' },
      {
        pl: 'Przez telefon łatwo *się przesłyszeć*.',
        ru: 'По телефону легко ослышаться.',
        en: 'It’s easy to mishear things on the phone.',
      },
    ],
    examples: [
      {
        pl: 'Kelner *się przesłyszał* i zamiast dwóch piw przyniósł dwanaście. Nikt nie protestował.',
        ru: 'Официант ослышался и вместо двух кружек пива принёс двенадцать. Никто не возражал.',
        en: 'The waiter misheard and brought twelve beers instead of two. Nobody complained.',
      },
      {
        pl: 'Szarlotka *się przesłyszała*: Dzejson kupił hantle, a nie hotel. Goście już jadą.',
        ru: 'Шарлотка ослышалась: Джейсон купил гантели, а не отель. Гости уже едут.',
        en: 'Szarlotka misheard: Dzejson bought hantle (dumbbells), not a hotel. The guests are already on their way.',
      },
      {
        pl: '*Przesłyszałam się* czy w radiu naprawdę mówili, że w maju spadnie śnieg?',
        ru: 'Я ослышалась или по радио и правда сказали, что в мае выпадет снег?',
        en: 'Did I mishear, or did they really say on the radio that it’ll snow in May?',
      },
    ],
    together: [
      { pl: 'chyba *się przesłyszałem*', ru: 'кажется, я ослышался', en: 'I think I misheard' },
      {
        pl: 'coś ci *się przesłyszało*',
        ru: 'тебе, видно, послышалось',
        en: 'you must be hearing things',
      },
    ],
    careful: {
      ru: 'Если просто не расслышать, это другое слово: nie dosłyszałem, możesz powtórzyć? Przesłyszeć się – услышать, но не то.',
      en: 'If you didn’t catch it at all, that’s nie dosłyszałam. Przesłyszeć się means you did hear something, just the wrong thing.',
    },
  },

  nieporozumienie: {
    plain: {
      pl: 'Jedna osoba mówi jedno, a druga rozumie coś innego.',
      ru: 'Никто не врал, просто каждый понял по-своему. С этого слова удобно начинать мириться.',
      en: 'Nobody lied, they each just heard something different. A good word to start making peace with.',
    },
    uses: [
      {
        pl: 'To tylko *nieporozumienie*.',
        ru: 'Это просто недоразумение.',
        en: 'It’s just a misunderstanding.',
      },
      {
        pl: 'Kłótnia zaczęła się od *nieporozumienia*.',
        ru: 'Ссора началась с недоразумения.',
        en: 'The row started with a misunderstanding.',
      },
      {
        pl: 'Zapomnijmy o tym *nieporozumieniu*.',
        ru: 'Давай забудем об этом недоразумении.',
        en: 'Let’s forget about this misunderstanding.',
      },
      {
        pl: 'Wszystko okazało się *nieporozumieniem*.',
        ru: 'Всё оказалось недоразумением.',
        en: 'It all turned out to be a misunderstanding.',
      },
      {
        pl: 'Jedna rozmowa, dwa *nieporozumienia*.',
        ru: 'Один разговор, два недоразумения.',
        en: 'One conversation, two misunderstandings.',
      },
      {
        pl: 'Tym razem obyło się bez *nieporozumień*.',
        ru: 'На этот раз обошлось без недоразумений.',
        en: 'There were no misunderstandings this time.',
      },
    ],
    examples: [
      {
        pl: 'Przepraszamy za *nieporozumienie*, pani pokój jest już gotowy.',
        ru: 'Извините за недоразумение, ваш номер уже готов.',
        en: 'We’re sorry about the misunderstanding, your room is ready now.',
      },
      {
        pl: 'Wesele było nad jeziorem i przez *nieporozumienie* Dzejson przyszedł w kąpielówkach.',
        ru: 'Свадьба была у озера, и по недоразумению Джейсон пришёл в плавках.',
        en: 'The wedding was by a lake, and because of a misunderstanding Dzejson turned up in his swimming trunks.',
      },
      {
        pl: 'Połowy *nieporozumień* w tej firmie można by uniknąć, gdyby ludzie czytali maile do końca.',
        ru: 'Половины недоразумений в этой фирме можно было бы избежать, если бы люди дочитывали письма до конца.',
        en: 'Half the misunderstandings in this company could be avoided if people read their emails to the end.',
      },
    ],
    together: [
      {
        pl: 'zaszło *nieporozumienie*',
        ru: 'произошло недоразумение',
        en: 'there’s been a misunderstanding',
      },
      {
        pl: 'drobne *nieporozumienie*',
        ru: 'маленькое недоразумение',
        en: 'a minor misunderstanding',
      },
      {
        pl: 'wyjaśnić *nieporozumienie*',
        ru: 'уладить недоразумение',
        en: 'to clear up a misunderstanding',
      },
    ],
    careful: {
      ru: 'О вещи это звучит как приговор: ten film to jakieś nieporozumienie – «этот фильм никуда не годится».',
      en: 'Said about a thing, it’s a verdict: ten film to jakieś nieporozumienie means the film is a complete disaster.',
    },
  },

  wykład: {
    plain: {
      pl: 'Na uniwersytecie jedna osoba mówi, a inni słuchają.',
      ru: 'Один «выкладывает» всё, что знает, остальные слушают: в университете, в музее. Или на кухне, если спросить не того человека, как заваривать чай.',
      en: 'One person talks, the rest listen: at a university, in a museum, or in the kitchen if you ask the wrong person how to make tea.',
    },
    uses: [
      {
        pl: 'Idę na *wykład* o kosmosie.',
        ru: 'Иду на лекцию о космосе.',
        en: 'I’m going to a lecture about space.',
      },
      {
        pl: 'Nie ma *wykładu*, profesor zachorował.',
        ru: 'Лекции не будет, профессор заболел.',
        en: 'There’s no lecture, the professor’s ill.',
      },
      { pl: 'Kawa przed *wykładem*?', ru: 'Кофе перед лекцией?', en: 'Coffee before the lecture?' },
      {
        pl: 'Zasnęłam na *wykładzie*. W pierwszym rzędzie.',
        ru: 'Я заснула на лекции. В первом ряду.',
        en: 'I fell asleep in the lecture. In the front row.',
      },
      {
        pl: 'Dwa *wykłady* i żadnej przerwy!',
        ru: 'Две лекции и ни одного перерыва!',
        en: 'Two lectures and no break!',
      },
      {
        pl: 'Opuścił już pięć *wykładów*.',
        ru: 'Он пропустил уже пять лекций.',
        en: 'He’s already missed five lectures.',
      },
    ],
    examples: [
      {
        pl: 'Po *wykładzie* będzie czas na pytania.',
        ru: 'После лекции будет время для вопросов.',
        en: 'There’ll be time for questions after the lecture.',
      },
      {
        pl: 'Zapytałam profesora o toaletę, a on zrobił mi *wykład* o higienie w starożytnym Rzymie.',
        ru: 'Я спросила профессора, где туалет, а он прочитал мне лекцию о гигиене в Древнем Риме.',
        en: 'I asked the professor where the toilet was, and he gave me a lecture on hygiene in ancient Rome.',
      },
      {
        pl: 'Na jego *wykładach* zawsze brakuje miejsc, więc studenci siedzą nawet na schodach.',
        ru: 'На его лекциях всегда не хватает мест, студенты сидят даже на ступеньках.',
        en: 'There are never enough seats at his lectures, so students even sit on the steps.',
      },
    ],
    together: [
      { pl: 'wygłosić *wykład*', ru: 'прочитать лекцию', en: 'to give a lecture' },
      { pl: 'chodzić na *wykłady*', ru: 'ходить на лекции', en: 'to go to lectures' },
      { pl: 'notatki z *wykładu*', ru: 'конспект лекции', en: 'lecture notes' },
    ],
    careful: {
      ru: 'Lekcja – это урок, а не лекция: mam lekcję polskiego. И лекцию здесь не «читают», а «ведут»: profesor prowadzi wykład.',
      en: 'Lektura looks like “lecture”, but it’s a book you have to read for school. A lesson is lekcja: lekcja polskiego.',
    },
  },

  wiadomość: {
    plain: {
      pl: 'Kilka słów od kogoś albo coś, czego jeszcze nie wiesz.',
      ru: 'Две галочки в телефоне, записка на холодильнике, новость от врача – всё это wiadomość. А wiadomości по телевизору – выпуск новостей.',
      en: 'A text on your phone, a note on the fridge, news from the doctor: they’re all wiadomość. And wiadomości on TV are the news.',
    },
    uses: [
      {
        pl: 'Mam dla ciebie *wiadomość*.',
        ru: 'У меня для тебя новость.',
        en: 'I’ve got news for you.',
      },
      {
        pl: 'Od rana żadnej *wiadomości*.',
        ru: 'С утра ни одного сообщения.',
        en: 'Not a single message since this morning.',
      },
      {
        pl: 'Zadzwonił z dobrą *wiadomością*.',
        ru: 'Он позвонил с хорошей новостью.',
        en: 'He rang with good news.',
      },
      {
        pl: 'Dwie nieprzeczytane *wiadomości*.',
        ru: 'Два непрочитанных сообщения.',
        en: 'Two unread messages.',
      },
      {
        pl: 'Sto *wiadomości* na grupie rodzinnej!',
        ru: 'Сто сообщений в семейном чате!',
        en: 'A hundred messages in the family chat!',
      },
      {
        pl: 'Mówili o tym w *wiadomościach*.',
        ru: 'Об этом говорили в новостях.',
        en: 'It was on the news.',
      },
    ],
    examples: [
      {
        pl: 'Zostaw mi *wiadomość*, oddzwonię po pracy.',
        ru: 'Оставь мне сообщение, перезвоню после работы.',
        en: 'Leave me a message, I’ll call you back after work.',
      },
      {
        pl: 'Bociana wysyła *wiadomości* głosowe dłuższe niż jej koncerty.',
        ru: 'Бочана шлёт голосовые длиннее своих концертов.',
        en: 'Bociana sends voice messages that are longer than her concerts.',
      },
      {
        pl: 'Dobra *wiadomość* jest taka, że samochód da się naprawić, a zła taka, że to potrwa miesiąc.',
        ru: 'Хорошая новость: машину можно починить. Плохая: это займёт месяц.',
        en: 'The good news is that the car can be fixed. The bad news is that it’ll take a month.',
      },
    ],
    together: [
      { pl: 'wysłać *wiadomość*', ru: 'отправить сообщение', en: 'to send a message' },
      { pl: 'oglądać *wiadomości*', ru: 'смотреть новости', en: 'to watch the news' },
      { pl: '*wiadomość* z ostatniej chwili', ru: 'срочная новость', en: 'breaking news' },
    ],
    careful: {
      ru: 'Nowość – не новость, а новинка: nowość w menu. Новость – это wiadomość, родня газеты «Ведомости»: mam złą wiadomość.',
      en: 'English can’t count news, Polish can: jedna wiadomość, dwie wiadomości. Nowość on a packet isn’t news, only a new product.',
    },
  },

  pojutrze: {
    plain: {
      pl: 'Za dwa dni: nie jutro, tylko dzień później.',
      ru: 'Собрано точно как по-русски: po jutrze, «после завтра». Лучший день для дел, которые делать не хочется.',
      en: 'One word where English needs four. English did once have overmorrow, but Polish takes better care of its words.',
    },
    uses: [
      {
        pl: '*Pojutrze* mam wolne.',
        ru: 'Послезавтра у меня выходной.',
        en: 'I’m off the day after tomorrow.',
      },
      {
        pl: 'Może *pojutrze* rano?',
        ru: 'Может, послезавтра утром?',
        en: 'Maybe the day after tomorrow, in the morning?',
      },
      {
        pl: 'Nie jutro, tylko *pojutrze*!',
        ru: 'Не завтра, а послезавтра!',
        en: 'Not tomorrow, the day after!',
      },
      {
        pl: 'Zamówiłem stolik na *pojutrze*.',
        ru: 'Я заказал столик на послезавтра.',
        en: 'I’ve booked a table for the day after tomorrow.',
      },
      { pl: 'Do *pojutrza*!', ru: 'До послезавтра!', en: 'See you the day after tomorrow!' },
      {
        pl: 'Od *pojutrza* jestem na diecie.',
        ru: 'С послезавтрашнего дня я на диете.',
        en: 'My diet starts the day after tomorrow.',
      },
    ],
    examples: [
      {
        pl: 'Paczka ma przyjść jutro albo *pojutrze*.',
        ru: 'Посылка должна прийти завтра или послезавтра.',
        en: 'The parcel should arrive tomorrow or the day after.',
      },
      {
        pl: 'Pan Rudek mawia: co masz zrobić dziś, zrób *pojutrze*, a będziesz mieć dwa dni wolnego.',
        ru: 'Рудек любит повторять: что надо сделать сегодня, сделай послезавтра, и получишь два выходных.',
        en: 'As Rudek likes to say, do today’s work the day after tomorrow and you’ll get two days off.',
      },
      {
        pl: '*Pojutrze* mija termin, a my wciąż nie wiemy, kto ma podpisać te dokumenty.',
        ru: 'Послезавтра истекает срок, а мы всё ещё не знаем, кто должен подписать эти документы.',
        en: 'The deadline is the day after tomorrow, and we still don’t know who’s supposed to sign these documents.',
      },
    ],
    together: [
      {
        pl: 'dopiero *pojutrze*',
        ru: 'только послезавтра',
        en: 'not until the day after tomorrow',
      },
      {
        pl: 'najpóźniej *pojutrze*',
        ru: 'самое позднее послезавтра',
        en: 'the day after tomorrow at the latest',
      },
    ],
    careful: {
      ru: 'Русское «послезавтра» не меняется, а pojutrze ведёт себя как jutro: do jutra, do pojutrza, od pojutrza. И только после na всё просто: na pojutrze.',
      en: 'After do and od the ending changes, just as with jutro: do jutra, do pojutrza, od pojutrza. After na it doesn’t: na jutro, na pojutrze.',
    },
  },

  najbliższy: {
    plain: {
      pl: 'Pierwszy, jeśli liczysz od teraz albo od tego miejsca.',
      ru: 'Ближе некуда: по времени, по расстоянию и по родству. Ближайший поезд, ближайшая аптека и самые близкие люди.',
      en: 'As near as it gets, in time, in distance or in your heart: the next train, the nearest chemist’s, the people closest to you.',
    },
    uses: [
      {
        pl: 'Gdzie jest *najbliższa* apteka?',
        ru: 'Где ближайшая аптека?',
        en: 'Where’s the nearest chemist’s?',
      },
      {
        pl: '*Najbliższe* miasto? Godzina drogi.',
        ru: 'Ближайший город? Час езды.',
        en: 'The nearest town? An hour away.',
      },
      {
        pl: 'Mam czas w *najbliższy* wtorek.',
        ru: 'У меня есть время в ближайший вторник.',
        en: 'I’m free this coming Tuesday.',
      },
      {
        pl: '– *Najbliższy* termin? – W najbliższą sobotę.',
        ru: '– Ближайшая дата? – В ближайшую субботу.',
        en: '“The next free date?” “This coming Saturday.”',
      },
      {
        pl: '*Najbliższe* dni będą zimne.',
        ru: 'Ближайшие дни будут холодными.',
        en: 'The next few days will be cold.',
      },
      {
        pl: 'Przyszli tylko *najbliżsi*.',
        ru: 'Пришли только самые близкие.',
        en: 'Only close family and friends came.',
      },
    ],
    examples: [
      {
        pl: '*Najbliższy* pociąg do Krakowa odjeżdża za dwanaście minut.',
        ru: 'Ближайший поезд в Краков отправляется через двенадцать минут.',
        en: 'The next train to Kraków leaves in twelve minutes.',
      },
      {
        pl: '*Najbliższa* siłownia jest sto metrów od domu. Dzejson jeździ tam samochodem.',
        ru: 'Ближайший спортзал в ста метрах от дома. Джейсон ездит туда на машине.',
        en: 'The nearest gym is a hundred metres from home. Dzejson drives there.',
      },
      {
        pl: '*Najbliższe* miesiące pokażą, czy przeprowadzka na wieś była dobrym pomysłem.',
        ru: 'Ближайшие месяцы покажут, был ли переезд в деревню хорошей идеей.',
        en: 'The next few months will show whether moving to the country was a good idea.',
      },
    ],
    together: [
      { pl: 'w *najbliższy* weekend', ru: 'в ближайшие выходные', en: 'this coming weekend' },
      { pl: 'przez *najbliższy* tydzień', ru: 'всю ближайшую неделю', en: 'for the next week' },
      { pl: '*najbliższe* plany', ru: 'ближайшие планы', en: 'plans for the near future' },
      { pl: '*najbliższa* rodzina', ru: 'ближайшие родственники', en: 'close family' },
    ],
    careful: {
      ru: 'Przyszły piątek – эта пятница или следующая? Спорят даже поляки. С najbliższy спора нет: w najbliższy piątek. А «в ближайшее время» – w najbliższym czasie.',
      en: 'Even Poles argue about przyszły piątek: this Friday or the one after? Najbliższy settles it: w najbliższy piątek, w najbliższą sobotę, w najbliższym tygodniu.',
    },
  },

  walizka: {
    plain: {
      pl: 'Duża, twarda torba na ubrania, z którą jedziesz w podróż.',
      ru: 'Перед отъездом поляки тоже «сидят на чемоданах»: siedzą na walizkach. Всё собрано, дело за поездом.',
      en: 'When everything’s packed and you’re just waiting to go, Poles say you’re sitting on your suitcases: siedzisz na walizkach.',
    },
    uses: [
      {
        pl: 'Spakowałaś już *walizkę*?',
        ru: 'Чемодан уже собран?',
        en: 'Have you packed your suitcase yet?',
      },
      { pl: 'Lecę bez *walizki*.', ru: 'Лечу без чемодана.', en: 'I’m flying without a suitcase.' },
      {
        pl: 'Stoję na peronie z *walizką*.',
        ru: 'Стою на перроне с чемоданом.',
        en: 'I’m standing on the platform with my suitcase.',
      },
      {
        pl: 'Co masz w tej *walizce*? Cegły?',
        ru: 'Что у тебя в этом чемодане? Кирпичи?',
        en: 'What have you got in that suitcase? Bricks?',
      },
      {
        pl: 'Dwie *walizki* na jeden weekend?!',
        ru: 'Два чемодана на одни выходные?!',
        en: 'Two suitcases for one weekend?!',
      },
      {
        pl: 'Na taśmie pięć *walizek*, mojej nie ma.',
        ru: 'На ленте пять чемоданов, моего нет.',
        en: 'Five suitcases on the belt, none of them mine.',
      },
    ],
    examples: [
      {
        pl: 'Na lotnisku wszystkie *walizki* są czarne, więc na swojej zawiązałam czerwoną wstążkę.',
        ru: 'В аэропорту все чемоданы чёрные, поэтому на свой я повязала красную ленту.',
        en: 'Every suitcase at the airport is black, so I’ve tied a red ribbon to mine.',
      },
      {
        pl: 'Drewniana *walizka* Teodora waży dwadzieścia trzy kilo. Pusta.',
        ru: 'Деревянный чемодан Теодора весит двадцать три кило. Пустой.',
        en: 'Teodor’s wooden suitcase weighs twenty-three kilos. Empty.',
      },
      {
        pl: 'W *walizce* mam ubrania na każdą pogodę oprócz tej, która jest.',
        ru: 'В чемодане у меня одежда на любую погоду, кроме той, что сейчас.',
        en: 'My suitcase has clothes for every kind of weather except the one we’ve got.',
      },
    ],
    together: [
      { pl: '*walizka* na kółkach', ru: 'чемодан на колёсиках', en: 'a suitcase on wheels' },
      { pl: 'rozpakować *walizkę*', ru: 'разобрать чемодан', en: 'to unpack a suitcase' },
      { pl: 'życie na *walizkach*', ru: 'жизнь на чемоданах', en: 'living out of a suitcase' },
    ],
    careful: {
      ru: 'Чемодан по-польски не «собирают», а пакуют: pakować walizkę. Zbierać можно грибы или марки.',
      en: 'To check in a suitcase is nadać walizkę. Sprawdzić walizkę is what customs officers do, and they want to look inside.',
    },
  },

  powtórzyć: {
    plain: {
      pl: 'Powiedzieć albo zrobić coś jeszcze raz.',
      ru: 'Сказать ещё раз, пройти ещё раз перед экзаменом или разболтать чужой секрет. Поэтому nie powtarzaj часто значит «только никому».',
      en: 'To say it again, to revise for an exam, or to pass on somebody’s secret. So nie powtarzaj often means “don’t tell anyone”.',
    },
    uses: [
      {
        pl: 'Może pani to *powtórzyć*?',
        ru: 'Вы можете это повторить?',
        en: 'Could you say that again, please?',
      },
      { pl: '*Powtórz* za mną.', ru: 'Повтори за мной.', en: 'Repeat after me.' },
      {
        pl: 'Tata *powtórzył* to trzy razy.',
        ru: 'Папа повторил это три раза.',
        en: 'Dad said it three times.',
      },
      {
        pl: 'Uważaj, dzieci wszystko *powtarzają*.',
        ru: 'Осторожно, дети всё повторяют.',
        en: 'Careful, children repeat everything.',
      },
      {
        pl: 'Więcej nie *powtórzę*. Powtarzam to od rana.',
        ru: 'Больше не повторю. Я это с утра повторяю.',
        en: 'I won’t say it again. I’ve been saying it since this morning.',
      },
      {
        pl: 'Nikomu tego nie *powtarzaj*.',
        ru: 'Никому этого не рассказывай.',
        en: 'Don’t tell anyone about this.',
      },
    ],
    examples: [
      {
        pl: 'Proszę *powtórzyć* numer, bo jedzie tramwaj i nic nie słyszę.',
        ru: 'Повторите, пожалуйста, номер, а то трамвай едет и ничего не слышно.',
        en: 'Could you repeat the number? There’s a tram going past and I can’t hear a thing.',
      },
      {
        pl: 'Szarlotka obiecała, że nikomu tego nie *powtórzy*, i od razu zadzwoniła do Bociany.',
        ru: 'Шарлотка обещала никому не рассказывать и тут же позвонила Бочане.',
        en: 'Szarlotka promised not to tell a soul and rang Bociana straight away.',
      },
      {
        pl: 'Całą noc *powtarzała* materiał, a na egzaminie zapomniała, jak się nazywa.',
        ru: 'Она всю ночь повторяла материал, а на экзамене забыла, как её зовут.',
        en: 'She spent all night revising and then forgot her own name in the exam.',
      },
    ],
    together: [
      { pl: '*powtarzać* w kółko', ru: 'твердить одно и то же', en: 'to say over and over again' },
      { pl: '*powtarzać* klasę', ru: 'остаться на второй год', en: 'to repeat a year at school' },
      {
        pl: 'historia lubi się *powtarzać*',
        ru: 'история любит повторяться',
        en: 'history repeats itself',
      },
    ],
    careful: {
      ru: 'И повтор по телевизору, и повторение перед экзаменом – это powtórka: robię powtórkę z gramatyki. А powtórka z rozrywki – «опять двадцать пять».',
      en: 'Revision for an exam is powtórka. Rewizja is what the police do when they search your flat.',
    },
  },

  'wyprowadzać się': {
    plain: {
      pl: 'Zabierać swoje rzeczy, bo już nie będziesz tu mieszkać.',
      ru: 'Коробки, скотч и «прощай, старая квартира». Убери одну букву, и ты уже въезжаешь: wprowadzać się, а весь переезд целиком – przeprowadzać się.',
      en: 'Boxes, tape and goodbye to the old flat. Drop one letter and you’re moving in: wprowadzać się. The whole move is przeprowadzać się.',
    },
    uses: [
      { pl: 'W maju *się wyprowadzam*.', ru: 'В мае я съезжаю.', en: 'I’m moving out in May.' },
      {
        pl: '*Wyprowadzasz się* od rodziców?',
        ru: 'Ты съезжаешь от родителей?',
        en: 'Are you moving out of your parents’ place?',
      },
      {
        pl: '*Wyprowadziła się* z Warszawy.',
        ru: 'Она уехала из Варшавы.',
        en: 'She’s moved away from Warsaw.',
      },
      {
        pl: 'Sąsiedzi *wyprowadzili się* w nocy.',
        ru: 'Соседи съехали ночью.',
        en: 'The neighbours moved out in the night.',
      },
      {
        pl: 'Nie *wyprowadzaj się*, proszę!',
        ru: 'Не съезжай, пожалуйста!',
        en: 'Please don’t move out!',
      },
      {
        pl: 'Rok *się wyprowadzał* i się nie wyprowadził.',
        ru: 'Целый год съезжал, да так и не съехал.',
        en: 'He spent a year moving out and never left.',
      },
    ],
    examples: [
      {
        pl: '*Wyprowadzam się* pod koniec miesiąca, więc szukam kartonów.',
        ru: 'В конце месяца я съезжаю, так что ищу коробки.',
        en: 'I’m moving out at the end of the month, so I’m looking for boxes.',
      },
      {
        pl: 'Dzejson *wyprowadził się* od mamy, ale na obiad przychodzi codziennie.',
        ru: 'Джейсон съехал от мамы, но обедать приходит каждый день.',
        en: 'Dzejson has moved out of his mum’s, but he’s back for lunch every day.',
      },
      {
        pl: 'Właściciel sprzedaje mieszkanie, więc chcąc nie chcąc musimy *się wyprowadzić* do końca czerwca.',
        ru: 'Хозяин продаёт квартиру, поэтому волей-неволей нам придётся съехать до конца июня.',
        en: 'The landlord is selling the flat, so like it or not, we have to move out by the end of June.',
      },
    ],
    together: [
      { pl: '*wyprowadzić się* z domu', ru: 'начать жить отдельно', en: 'to leave home' },
      { pl: '*wyprowadzić się* na wieś', ru: 'переехать в деревню', en: 'to move to the country' },
    ],
    careful: {
      ru: 'Без się выводят кого-то другого: wyprowadzam psa – «выгуливаю собаку». Съезжают только с się: wyprowadzam się.',
      en: 'Keep się: wyprowadzam psa is “I’m taking the dog out”. Only wyprowadzam się means you’re going for good.',
    },
  },

  'żegnać się': {
    plain: {
      pl: 'Mówić „cześć” albo „do widzenia”, kiedy wychodzisz.',
      ru: 'Дело небыстрое: в комнате, в прихожей, у лифта. А кто исчез молча, тот ушёл по-английски: wyszedł po angielsku.',
      en: 'In Poland this can take half an hour: in the room, in the hall, by the lift. Slip out quietly, and they’ll say you left po angielsku, the English way.',
    },
    uses: [
      { pl: 'Czas *się pożegnać*.', ru: 'Пора прощаться.', en: 'It’s time to say goodbye.' },
      {
        pl: '*Pożegnaj się* z babcią.',
        ru: 'Попрощайся с бабушкой.',
        en: 'Say goodbye to Grandma.',
      },
      {
        pl: 'Wyszła i nawet się nie *pożegnała*.',
        ru: 'Она ушла и даже не попрощалась.',
        en: 'She left without even saying goodbye.',
      },
      {
        pl: 'Nie *żegnam się*, zaraz wracam.',
        ru: 'Не прощаюсь, сейчас вернусь.',
        en: 'I’m not saying goodbye, I’ll be right back.',
      },
      {
        pl: 'Goście od godziny *żegnają się* w przedpokoju.',
        ru: 'Гости уже час прощаются в прихожей.',
        en: 'The guests have been saying goodbye in the hall for an hour.',
      },
      {
        pl: 'Już *się pożegnałem*, żona jeszcze się żegna.',
        ru: 'Я уже попрощался, жена ещё прощается.',
        en: 'I’ve said goodbye, my wife is still saying it.',
      },
    ],
    examples: [
      {
        pl: 'Ostatniego dnia wakacji *pożegnaliśmy się* z morzem.',
        ru: 'В последний день отпуска мы попрощались с морем.',
        en: 'On the last day of our holiday we said goodbye to the sea.',
      },
      {
        pl: 'Bociana *żegna się* z publicznością już trzeci raz i nadal stoi na scenie.',
        ru: 'Бочана прощается с публикой уже в третий раз и всё ещё стоит на сцене.',
        en: 'Bociana is saying goodbye to the audience for the third time, and she’s still on stage.',
      },
      {
        pl: 'Po dwudziestu latach w jednej firmie najtrudniej *pożegnać się* z ludźmi.',
        ru: 'После двадцати лет в одной фирме труднее всего проститься с людьми.',
        en: 'After twenty years at one company, the people are the hardest to say goodbye to.',
      },
    ],
    together: [
      { pl: '*żegnać się* na zawsze', ru: 'прощаться навсегда', en: 'to say goodbye for good' },
      {
        pl: '*pożegnać się* z pieniędzmi',
        ru: 'попрощаться с деньгами',
        en: 'to kiss your money goodbye',
      },
    ],
    careful: {
      ru: 'Babcia żegna się przed kościołem: она никуда не уходит, она крестится. Слово то же самое.',
      en: 'Babcia żegna się przed kościołem doesn’t mean Grandma is leaving. She’s crossing herself, and the word is the same.',
    },
  },

  unikać: {
    plain: {
      pl: 'Starać się kogoś nie spotkać albo czegoś nie robić.',
      ru: 'Избегают бывших коллег, неудобных тем, сладкого после шести. А uniknąć – увернуться один раз и успешно: uniknął mandatu, «избежал штрафа».',
      en: 'People avoid exes, awkward topics and sugar. Whatever it is, it takes the same ending as after nie ma: nie ma cukru, unikam cukru.',
    },
    uses: [
      {
        pl: '*Unikam* kawy po osiemnastej.',
        ru: 'Я избегаю кофе после шести вечера.',
        en: 'I avoid coffee after six in the evening.',
      },
      {
        pl: 'Czemu mnie *unikasz*?',
        ru: 'Почему ты меня избегаешь?',
        en: 'Why are you avoiding me?',
      },
      {
        pl: 'Zawsze *unikała* tego tematu.',
        ru: 'Она всегда избегала этой темы.',
        en: 'She always avoided the subject.',
      },
      {
        pl: '*Unikaj* tej ulicy, trwa remont.',
        ru: 'Объезжай эту улицу, там ремонт.',
        en: 'Avoid that street, there are roadworks.',
      },
      {
        pl: 'Cudem *uniknęli* wypadku.',
        ru: 'Они чудом избежали аварии.',
        en: 'They narrowly avoided an accident.',
      },
      {
        pl: 'Długo *unikał* dentysty, ale go nie uniknął.',
        ru: 'Он долго избегал зубного, но так и не избежал.',
        en: 'He avoided the dentist for ages, but not for ever.',
      },
    ],
    examples: [
      {
        pl: 'Lekarz mówi, że mam *unikać* soli i stresu.',
        ru: 'Врач говорит, что мне надо избегать соли и стресса.',
        en: 'The doctor says I should avoid salt and stress.',
      },
      {
        pl: 'Teodor *unika* windy, którą sam zaprojektował.',
        ru: 'Теодор избегает лифта, который сам же и спроектировал.',
        en: 'Teodor avoids the lift he designed himself.',
      },
      {
        pl: 'Żeby *uniknąć* kolejki, kupiłam bilety przez internet i stanęłam w kolejce dla tych, którzy zrobili to samo.',
        ru: 'Чтобы избежать очереди, я купила билеты через интернет и встала в очередь для тех, кто сделал то же самое.',
        en: 'To avoid the queue, I bought my tickets online and joined the queue for people who’d done the same.',
      },
    ],
    together: [
      { pl: '*unikać* jak ognia', ru: 'избегать как огня', en: 'to avoid like the plague' },
      {
        pl: '*unikać* kontaktu wzrokowego',
        ru: 'избегать зрительного контакта',
        en: 'to avoid eye contact',
      },
      { pl: 'tego nie da się *uniknąć*', ru: 'этого не избежать', en: 'there’s no avoiding it' },
    ],
    careful: {
      ru: 'С глаголом не сочетается. «Избегаю ездить ночью» – unikam jazdy nocą или staram się nie jeździć nocą.',
      en: 'You can’t put a verb after it: “I avoid driving at night” is unikam jazdy nocą. Uniknąć is escaping just once: uniknął mandatu, “he got away without a fine”.',
    },
  },

  żartować: {
    plain: {
      pl: 'Mówić coś, żeby inni się śmiali.',
      ru: 'Настроение может быть любым: тем же словом возмущаются при виде счёта за ремонт. А если шутка не удалась, выручит żartowałem или żartowałam: «да я шучу!»',
      en: 'You needn’t be in a good mood: Poles say it at the sight of a repair bill too. And when a joke falls flat, there’s żartowałem, or żartowałam from a woman: “only joking!”',
    },
    uses: [
      { pl: 'Chyba *żartujesz*!', ru: 'Да ты шутишь!', en: 'You must be joking!' },
      {
        pl: '*Żartuję*, nic się nie stało.',
        ru: 'Шучу, ничего не случилось.',
        en: 'I’m joking, nothing’s happened.',
      },
      {
        pl: 'Tata *żartował*, nie płacz.',
        ru: 'Папа шутил, не плачь.',
        en: 'Dad was joking, don’t cry.',
      },
      { pl: 'Nie *żartuj* z niej.', ru: 'Не смейся над ней.', en: 'Don’t make fun of her.' },
      {
        pl: 'Ona *żartuje* nawet z siebie.',
        ru: 'Она шутит даже над собой.',
        en: 'She even makes fun of herself.',
      },
      {
        pl: 'Żartował cały wieczór, aż *zażartował* z szefa.',
        ru: 'Он шутил весь вечер, пока не пошутил над шефом.',
        en: 'He joked all evening, until he made a joke about the boss.',
      },
    ],
    examples: [
      {
        pl: 'Dwieście złotych za parkowanie? Pan chyba *żartuje*!',
        ru: 'Двести злотых за парковку? Вы, наверное, шутите!',
        en: 'Two hundred zlotys for parking? You can’t be serious!',
      },
      {
        pl: 'Kiedy profesor *żartuje*, zawsze potem wyjaśnia, co było śmieszne.',
        ru: 'Когда профессор шутит, он потом обязательно объясняет, что было смешно.',
        en: 'When the professor makes a joke, he always explains afterwards what was funny.',
      },
      {
        pl: 'Na lotnisku lepiej nie *żartować* na temat tego, co się ma w walizce.',
        ru: 'В аэропорту лучше не шутить о том, что у тебя в чемодане.',
        en: 'At the airport it’s best not to joke about what’s in your suitcase.',
      },
    ],
    together: [
      { pl: 'nie *żartuj*!', ru: 'да ладно!', en: 'you’re kidding!' },
      { pl: '*żartujesz* sobie?', ru: 'ты издеваешься?', en: 'are you having a laugh?' },
      { pl: 'z tego się nie *żartuje*', ru: 'с этим не шутят', en: 'that’s no laughing matter' },
    ],
    careful: {
      ru: 'Кому смешно, решает окончание: żartuję z sąsiadem – шучу вместе с соседом, żartuję z sąsiada – над соседом.',
      en: 'The ending decides who’s laughing: żartuję z sąsiadem is joking with your neighbour, żartuję z sąsiada is joking about him.',
    },
  },

  poważny: {
    plain: {
      pl: 'O człowieku: rzadko się śmieje. O problemie: duży i trudny.',
      ru: 'Серьёзным бывает человек, разговор, перелом. А если не верится, спроси: mówisz poważnie? – «ты серьёзно?»',
      en: 'For people, conversations and broken legs. And when you can’t believe it: mówisz poważnie?, “are you serious?”',
    },
    uses: [
      {
        pl: 'Czemu on jest taki *poważny*?',
        ru: 'Чего он такой серьёзный?',
        en: 'Why is he so serious?',
      },
      { pl: 'To *poważna* sprawa.', ru: 'Дело серьёзное.', en: 'This is serious.' },
      {
        pl: 'To *poważne*? Nie, nic poważnego.',
        ru: 'Это серьёзно? Нет, ничего серьёзного.',
        en: 'Is it serious? No, nothing serious.',
      },
      {
        pl: 'W rachunku są dwa *poważne* błędy.',
        ru: 'В счёте две серьёзные ошибки.',
        en: 'There are two serious mistakes in the bill.',
      },
      {
        pl: 'Oni zawsze są tacy *poważni*?',
        ru: 'Они всегда такие серьёзные?',
        en: 'Are they always this serious?',
      },
      {
        pl: 'Jest *poważniejszy* problem: nie ma kawy.',
        ru: 'Есть проблема посерьёзнее: кончился кофе.',
        en: 'There’s a more serious problem: we’re out of coffee.',
      },
    ],
    examples: [
      {
        pl: 'To nie jest *poważna* kontuzja, ale przez tydzień nie mogę biegać.',
        ru: 'Травма несерьёзная, но неделю мне нельзя бегать.',
        en: 'It’s not a serious injury, but I can’t run for a week.',
      },
      {
        pl: 'Pan Rudek jest *poważny* tylko wtedy, kiedy żartuje.',
        ru: 'Рудек серьёзен, только когда шутит.',
        en: 'Rudek is only serious when he’s joking.',
      },
      {
        pl: 'Firma ma *poważne* kłopoty finansowe, choć na zebraniach nikt o tym nie mówi.',
        ru: 'У фирмы серьёзные финансовые трудности, хотя на собраниях об этом никто не говорит.',
        en: 'The company is in serious financial trouble, though nobody mentions it at meetings.',
      },
    ],
    together: [
      { pl: 'muzyka *poważna*', ru: 'классическая музыка', en: 'classical music' },
      { pl: '*poważny* związek', ru: 'серьёзные отношения', en: 'a serious relationship' },
      { pl: '*poważny* wypadek', ru: 'серьёзная авария', en: 'a serious accident' },
    ],
    careful: {
      ru: 'Ważna rozmowa – важный разговор. Poważna rozmowa – серьёзный, перед ним обычно просят сесть.',
      en: 'Two letters change the mood: ważna rozmowa is an important talk, but before a poważna rozmowa they ask you to sit down.',
    },
  },

  zasada: {
    plain: {
      pl: 'Mówi, co zawsze trzeba robić, a czego nigdy nie wolno.',
      ru: 'Принцип, если он твой, и правило, если о нём договорились все. Кто от своих принципов не отступает, тот człowiek z zasadami.',
      en: 'A principle if it’s your own, a rule if everyone has agreed on it. Someone who sticks to theirs is człowiek z zasadami.',
    },
    uses: [
      {
        pl: 'Mam jedną *zasadę*: nikomu nie pożyczam pieniędzy.',
        ru: 'У меня одно правило: никому не даю денег в долг.',
        en: 'I have one rule: I never lend anyone money.',
      },
      { pl: 'Nie ma takiej *zasady*!', ru: 'Нет такого правила!', en: 'There’s no such rule!' },
      {
        pl: 'Dwie *zasady*: cisza i spokój.',
        ru: 'Два правила: тишина и покой.',
        en: 'Two rules: peace and quiet.',
      },
      {
        pl: 'Pięć *zasad* dobrego snu.',
        ru: 'Пять правил хорошего сна.',
        en: 'Five rules for a good night’s sleep.',
      },
      {
        pl: 'To wbrew moim *zasadom*.',
        ru: 'Это против моих принципов.',
        en: 'It’s against my principles.',
      },
      {
        pl: 'Gramy na tych samych *zasadach*.',
        ru: 'Играем по тем же правилам.',
        en: 'We play by the same rules.',
      },
    ],
    examples: [
      {
        pl: '*Zasada* jest prosta: kto ostatni, ten gasi światło.',
        ru: 'Правило простое: кто последний, тот гасит свет.',
        en: 'The rule is simple: last one out turns off the light.',
      },
      {
        pl: 'Karolina ma *zasadę*: żartuje z przyjaciół tylko wtedy, kiedy to słyszą.',
        ru: 'У Каролины правило: шутить над друзьями можно, только когда они это слышат.',
        en: 'Karolina has a rule: she only makes fun of her friends when they can hear it.',
      },
      {
        pl: 'W *zasadzie* się zgadzam, ale najpierw chciałbym zobaczyć umowę.',
        ru: 'В принципе я согласен, но сначала хотел бы увидеть договор.',
        en: 'Basically I agree, but I’d like to see the contract first.',
      },
    ],
    together: [
      { pl: '*zasady* gry', ru: 'правила игры', en: 'the rules of the game' },
      { pl: 'trzymać się *zasad*', ru: 'придерживаться правил', en: 'to stick to the rules' },
      { pl: 'łamać *zasady*', ru: 'нарушать правила', en: 'to break the rules' },
      { pl: 'dla *zasady*', ru: 'из принципа', en: 'on principle' },
    ],
    careful: {
      ru: 'Засады тут нет: та по-польски zasadzka. А zasada – обычное правило: to moja zasada.',
      en: 'W zasadzie looks like “in principle”, but it’s closer to “basically”. W zasadzie skończyłem usually means there’s still a bit left.',
    },
  },

  'upewnić się': {
    plain: {
      pl: 'Sprawdzić jeszcze raz i wiedzieć na pewno.',
      ru: 'Внутри сидит pewny, «уверенный». Дверь закрыта, поезд тот, паспорт на месте: проверяешь ещё раз, и можно выдохнуть.',
      en: 'There’s pewny, “certain”, hiding inside. The door’s locked, it’s the right train, the passport’s in your bag: you check once more, and now you can relax.',
    },
    uses: [
      { pl: 'Tylko *się upewniam*.', ru: 'Просто уточняю.', en: 'Just checking.' },
      { pl: 'Zadzwonię i *się upewnię*.', ru: 'Позвоню и уточню.', en: 'I’ll ring and make sure.' },
      {
        pl: '*Upewnij się*, zanim wyślesz.',
        ru: 'Прежде чем отправлять, проверь.',
        en: 'Make sure before you send it.',
      },
      {
        pl: 'Proszę *się upewnić*, że to właściwy peron.',
        ru: 'Убедитесь, что это нужная платформа.',
        en: 'Please make sure it’s the right platform.',
      },
      {
        pl: 'Mama *upewniła się*, czy mam czapkę.',
        ru: 'Мама проверила, есть ли у меня шапка.',
        en: 'Mum checked that I had my hat.',
      },
      {
        pl: 'Już *się upewnił*, ale dalej się upewnia.',
        ru: 'Он уже убедился, но всё проверяет и проверяет.',
        en: 'He’s made sure, but he keeps on checking.',
      },
    ],
    examples: [
      {
        pl: 'Przed wyjściem *upewnij się*, że żelazko jest wyłączone.',
        ru: 'Перед выходом проверь, выключен ли утюг.',
        en: 'Before you leave, make sure the iron is off.',
      },
      {
        pl: 'Teodor zadzwonił do mnie w nocy, żeby *się upewnić*, czy już śpię.',
        ru: 'Теодор позвонил мне ночью, чтобы убедиться, что я уже сплю.',
        en: 'Teodor rang me in the middle of the night to make sure I was asleep.',
      },
      {
        pl: 'Lekarz zlecił dodatkowe badania, bo chciał *się upewnić*, że to nic poważnego.',
        ru: 'Врач назначил дополнительные обследования: хотел убедиться, что нет ничего серьёзного.',
        en: 'The doctor ordered more tests because he wanted to make sure it was nothing serious.',
      },
    ],
    together: [
      { pl: 'wolę *się upewnić*', ru: 'лучше перепроверю', en: 'I’d rather make sure' },
      {
        pl: 'pytam tylko, żeby *się upewnić*',
        ru: 'спрашиваю, просто чтобы убедиться',
        en: 'I’m only asking to make sure',
      },
    ],
    careful: {
      ru: 'Upewnić się – специально проверить. Если же убедит сама жизнь, это przekonać się: przekonasz się, że mam rację.',
      en: 'It only means checking. “Make sure you call her” is a different thing: koniecznie do niej zadzwoń.',
    },
  },
};
