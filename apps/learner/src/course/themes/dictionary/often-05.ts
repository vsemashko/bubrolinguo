import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  głupi: page(
    [
      'Taki, który robi coś bez sensu. Albo coś bez sensu, co nas złości: błąd, pytanie, film.',
      'Тот, кто делает что-то, не подумав. Или сама вещь: дурацкая и досадная.',
      'Somebody who acts without thinking, or something that makes no sense and is annoying too.',
    ],
    [
      ['*głupi* błąd', 'дурацкая ошибка', 'a silly mistake'],
      ['co za *głupia* sytuacja', 'какая дурацкая ситуация', 'what an awkward situation'],
      ['nie jestem taki *głupi*', 'не такой уж я дурак', 'I’m not that stupid'],
      ['robić *głupie* miny', 'корчить рожи', 'to pull silly faces'],
      [
        'mam dość tej *głupiej* gry',
        'мне надоела эта дурацкая игра',
        'I’m fed up with this stupid game',
      ],
    ],
    [
      [
        'Przez *głupi* błąd w adresie paczka pojechała nad morze beze mnie.',
        'Из-за дурацкой ошибки в адресе посылка уехала на море без меня.',
        'Because of a silly mistake in the address, my parcel went to the seaside without me.',
      ],
      [
        'Przepraszam za *głupie* pytanie, ale gdzie tu się płaci?',
        'Простите за глупый вопрос, а где тут платить?',
        'Sorry for the silly question, but where do you pay here?',
      ],
      [
        'Pan Rudek nie jest *głupszy* od innych: znika, zanim zaczną nosić meble.',
        'Рудек не глупее других: он исчезает раньше, чем начинают таскать мебель.',
        'Rudek is no more stupid than the rest: he vanishes before the furniture gets carried.',
      ],
    ],
    [
      ['nie bądź *głupi*', 'не глупи', 'don’t be silly'],
      ['*głupia* sprawa', 'неловкое дело', 'an awkward business'],
    ],
    [
      'Głupio mi – это не «мне глупо», а «мне неловко, стыдно»: głupio mi, że zapomniałam.',
      'Głupio mi does not mean you feel stupid: it means you feel awkward or ashamed about something.',
    ]
  ),
  córka: page(
    [
      'Dziewczynka albo kobieta, która dla rodziców zawsze jest ich dzieckiem.',
      'Девочка или взрослая женщина по отношению к маме и папе.',
      'A girl or a woman, seen as the child of her parents.',
    ],
    [
      ['moja *córka* studiuje', 'моя дочь учится в вузе', 'my daughter is at university'],
      ['imię *córki*', 'имя дочери', 'the daughter’s name'],
      ['kupiłam *córce* rower', 'я купила дочке велосипед', 'I bought my daughter a bike'],
      ['idę po *córkę*', 'иду за дочкой', 'I’m going to pick up my daughter'],
      ['mają trzy *córki*', 'у них три дочери', 'they have three daughters'],
    ],
    [
      [
        'Muszę wyjść wcześniej, bo odbieram *córkę* z przedszkola.',
        'Мне надо уйти пораньше: забираю дочку из садика.',
        'I have to leave early, I’m picking my daughter up from nursery school.',
      ],
      [
        '*Córka* sąsiadów ćwiczy na skrzypcach. Na razie brzmi to jak stare drzwi.',
        'Соседская дочка учится играть на скрипке. Пока что это звучит как старая дверь.',
        'The neighbours’ daughter is practising the violin. So far it sounds like an old door.',
      ],
      [
        'Zadzwoniłem do *córki* po radę, a dostałem instrukcję, jak włączyć kamerę.',
        'Я позвонил дочери за советом, а получил инструкцию, как включить камеру.',
        'I rang my daughter for advice and got instructions on how to switch my camera on.',
      ],
    ],
    [
      ['starsza *córka*', 'старшая дочь', 'the elder daughter'],
      ['jedyna *córka*', 'единственная дочь', 'an only daughter'],
    ]
  ),
  różny: page(
    [
      'Nie taki sam. W liczbie mnogiej często po prostu: wiele rodzajów.',
      'Не такой же, другой. Во множественном числе часто значит просто «всякие».',
      'Not the same. In the plural it often just means all sorts of.',
    ],
    [
      ['mamy *różne* gusty', 'у нас разные вкусы', 'we have different tastes'],
      ['z *różnych* powodów', 'по разным причинам', 'for various reasons'],
      ['w *różnym* wieku', 'разного возраста', 'of different ages'],
      [
        '*różni* ludzie tu przychodzą',
        'сюда ходят самые разные люди',
        'all sorts of people come here',
      ],
      ['to są dwie *różne* rzeczy', 'это две разные вещи', 'those are two different things'],
    ],
    [
      [
        'Mieszkamy razem, ale wstajemy o zupełnie *różnych* godzinach.',
        'Мы живём вместе, но встаём в совершенно разное время.',
        'We live together but get up at completely different times.',
      ],
      [
        'Lody są w *różnych* smakach, oprócz tego, na który masz ochotę.',
        'Мороженое есть с разными вкусами, кроме того, которого хочется тебе.',
        'The ice cream comes in various flavours, except the one you fancy.',
      ],
      [
        'Dzejson próbował już *różnych* diet, ale każda kończyła się przy lodówce.',
        'Джейсон перепробовал разные диеты, но каждая заканчивалась у холодильника.',
        'Dzejson has tried various diets, but each one ended at the fridge.',
      ],
    ],
    [
      ['*różnego* rodzaju', 'всякого рода', 'of all kinds'],
      ['*różne* rzeczy', 'всякая всячина', 'all sorts of things'],
    ]
  ),
  krew: page(
    [
      'Czerwony płyn, który krąży w ciele. Lekarz bada go, żeby sprawdzić stan zdrowia.',
      'Красная жидкость в теле. Её берут на анализ, чтобы проверить здоровье.',
      'The red liquid in your body. Doctors test it to check your health.',
    ],
    [
      ['badanie *krwi*', 'анализ крови', 'a blood test'],
      ['*krew* z nosa', 'кровь из носа', 'a nosebleed'],
      ['plama po *krwi*', 'пятно от крови', 'a bloodstain'],
      ['oddać *krew*', 'сдать кровь', 'to give blood'],
      ['ręcznik poplamiony *krwią*', 'полотенце, испачканное кровью', 'a towel stained with blood'],
    ],
    [
      [
        'Teodor co pół roku oddaje *krew* i ma to wpisane w kalendarz.',
        'Теодор раз в полгода сдаёт кровь, и это записано у него в календаре.',
        'Teodor gives blood every six months and has it written in his calendar.',
      ],
      [
        'Czy mogę dostać skierowanie na badanie *krwi*?',
        'Можно мне направление на анализ крови?',
        'Could I have a referral for a blood test?',
      ],
      [
        'Zachowaj zimną *krew*: to tylko drukarka, nawet jeśli miga na czerwono.',
        'Сохраняй хладнокровие: это всего лишь принтер, даже если он мигает красным.',
        'Keep a cool head: it’s only a printer, even if it is flashing red.',
      ],
    ],
    [
      ['grupa *krwi*', 'группа крови', 'a blood group'],
      ['mieć coś we *krwi*', 'что-то у кого-то в крови', 'to have something in your blood'],
    ],
    [
      'Гласная выпадает: krwi, krwią, we krwi. Остаётся она только в именительном и винительном: oddać krew.',
      'The e drops out: krwi, krwią, we krwi. Only the nominative and accusative keep it: oddać krew.',
    ]
  ),
  'nazywać się': page(
    [
      'Tak mówisz o imieniu i nazwisku osoby albo o nazwie rzeczy.',
      'Так говорят, как зовут человека, какая у него фамилия или как называется вещь.',
      'Used to say what a person’s name is or what a thing is called.',
    ],
    [
      ['jak *się nazywał* ten film?', 'как назывался тот фильм?', 'what was that film called?'],
      ['*nazywam się* Nowak', 'моя фамилия Новак', 'my name is Nowak'],
      ['jak to *się nazywa*?', 'как это называется?', 'what is this called?'],
      [
        'te ciastka *nazywają się* kremówki',
        'эти пирожные называются кремувки',
        'these cakes are called kremówki',
      ],
      [
        'wtedy *nazywała się* inaczej',
        'тогда у неё была другая фамилия',
        'she had a different name then',
      ],
    ],
    [
      [
        'Jak *się nazywa* to urządzenie do wyciskania czosnku?',
        'Как называется эта штука, которой давят чеснок?',
        'What is that gadget for crushing garlic called?',
      ],
      [
        'Mój szef *nazywa się* Cichy. To jedyne, co jest w nim ciche.',
        'Фамилия моего начальника Тихий. Это единственное, что в нём тихое.',
        'My boss’s surname is Cichy, meaning quiet. It’s the only quiet thing about him.',
      ],
      [
        'Ulica *nazywała się* kiedyś Polna, a teraz stoją tam same bloki.',
        'Улица когда-то называлась Полевой, а теперь там одни многоэтажки.',
        'The street was once called Field Street, and now it’s all blocks of flats.',
      ],
    ],
    [
      ['jak się pani *nazywa*?', 'как ваша фамилия?', 'what’s your name, madam?'],
      ['to *się nazywa* szczęście!', 'вот это везение!', 'now that’s what I call luck!'],
    ],
    [
      'Nazywam się – это обычно про фамилию или имя с фамилией. Только имя называют так: mam na imię Ola.',
      'Nazywam się goes with a surname or full name. For a first name alone say mam na imię.',
    ]
  ),
  'uczyć się': page(
    [
      'Zdobywać wiedzę albo umiejętność. Nauczyć się to już umieć.',
      'Набираться знаний или умений. Nauczyć się значит, что уже умеешь.',
      'To get knowledge or a skill. Nauczyć się means you have got there.',
    ],
    [
      ['*uczę się* polskiego', 'я учу польский', 'I’m learning Polish'],
      ['*uczył się* do egzaminu', 'он готовился к экзамену', 'he was studying for an exam'],
      ['*naucz się* tego na pamięć', 'выучи это наизусть', 'learn it by heart'],
      ['*nauczyłam się* gotować', 'я научилась готовить', 'I’ve learnt to cook'],
      ['dzieci szybko *się uczą*', 'дети быстро учатся', 'children learn quickly'],
    ],
    [
      [
        'W tym roku chcę *nauczyć się* pływać na plecach bez paniki.',
        'В этом году хочу научиться плавать на спине без паники.',
        'This year I want to learn to swim on my back without panicking.',
      ],
      [
        'Karolina *uczy się* włoskiego z piosenek, więc umie tylko mówić o miłości.',
        'Каролина учит итальянский по песням, поэтому говорить умеет только о любви.',
        'Karolina is learning Italian from songs, so she can only talk about love.',
      ],
      [
        'Człowiek *uczy się* na błędach, najchętniej na cudzych.',
        'Человек учится на ошибках, охотнее всего на чужих.',
        'People learn from mistakes, preferably other people’s.',
      ],
    ],
    [
      ['*uczyć się* na pamięć', 'учить наизусть', 'to learn by heart'],
      ['*uczyć się* do sprawdzianu', 'готовиться к контрольной', 'to revise for a test'],
    ],
    [
      'То, что учишь, – в родительном: uczę się polskiego, matematyki, не «uczę polski». Без się uczyć значит преподавать.',
      'What you learn goes in the genitive: uczę się polskiego. Without się, uczyć means to teach.',
    ]
  ),
  punkt: page(
    [
      'Jeden element listy, wynik w grze albo miejsce, gdzie się coś załatwia.',
      'Строчка в списке, очко в игре или место, где оказывают услугу.',
      'An item on a list, a score in a game, or a place where a service is offered.',
    ],
    [
      ['zdobyć dwa *punkty*', 'набрать два очка', 'to score two points'],
      ['trzeci *punkt* umowy', 'третий пункт договора', 'the third point of the contract'],
      [
        'w tym *punkcie* się nie zgadzam',
        'в этом пункте я не согласен',
        'I disagree on this point',
      ],
      ['sto *punktów* na sto', 'сто баллов из ста', 'a hundred out of a hundred'],
      [
        'z *punktu* widzenia pasażera',
        'с точки зрения пассажира',
        'from a passenger’s point of view',
      ],
    ],
    [
      [
        'Paczkę można odebrać w *punkcie* obok apteki, do dwudziestej.',
        'Посылку можно забрать в пункте выдачи возле аптеки, до восьми вечера.',
        'You can collect the parcel from the pickup point next to the chemist’s until eight.',
      ],
      [
        'Zebranie ma osiem *punktów*, a po godzinie omawiamy pierwszy: kawę.',
        'В повестке собрания восемь пунктов, а мы уже час обсуждаем первый: кофе.',
        'The meeting has eight items, and an hour in we’re on the first one: coffee.',
      ],
      [
        'Przyjdź *punkt* siódma, bo o siódmej pięć nie będzie już pierogów.',
        'Приходи ровно в семь: в пять минут восьмого вареников уже не будет.',
        'Come at seven sharp: by five past there will be no pierogi left.',
      ],
    ],
    [
      ['*punkt* wyjścia', 'отправная точка', 'a starting point'],
      ['mocny *punkt*', 'сильная сторона', 'a strong point'],
    ],
    [
      '«Точка зрения» по-польски punkt widzenia, а сама точка в конце предложения – kropka, не punkt.',
      'The full stop at the end of a sentence is kropka, not punkt.',
    ]
  ),
  oznaczać: page(
    [
      'Mówić coś swoim wyglądem lub treścią: znak, słowo, sygnał.',
      'Когда знак, слово или сигнал что-то сообщает.',
      'What a sign, a word or a signal tells you.',
    ],
    [
      [
        'co *oznacza* ten skrót?',
        'что означает это сокращение?',
        'what does this abbreviation mean?',
      ],
      [
        'te gwiazdki *oznaczają* ostrość',
        'эти звёздочки означают остроту блюда',
        'these stars show how hot it is',
      ],
      [
        'brak odpowiedzi *oznaczał* zgodę',
        'отсутствие ответа означало согласие',
        'no answer meant yes',
      ],
      ['to *oznaczałoby* kłopoty', 'это значило бы неприятности', 'that would mean trouble'],
    ],
    [
      [
        'Trzy krótkie sygnały *oznaczają*, że pralka skończyła i czeka na oklaski.',
        'Три коротких сигнала означают, что машинка достирала и ждёт аплодисментов.',
        'Three short beeps mean the washing machine has finished and is waiting for applause.',
      ],
      [
        'Nowa praca *oznacza* dla mnie wstawanie o szóstej.',
        'Новая работа означает для меня подъём в шесть.',
        'The new job means getting up at six for me.',
      ],
      [
        'Czy to *oznacza*, że muszę złożyć wniosek jeszcze raz?',
        'Это значит, что мне надо подать заявление заново?',
        'Does that mean I have to submit the application again?',
      ],
    ],
    [
      ['co to *oznacza*?', 'что это значит?', 'what does that mean?'],
      ['to nie *oznacza*, że', 'это не значит, что', 'that doesn’t mean that'],
    ]
  ),
  czarny: page(
    [
      'Kolor węgla, sadzy i nocy bez lamp.',
      'Цвет угля, сажи и ночи без фонарей.',
      'The colour of coal, soot and a night without streetlights.',
    ],
    [
      ['*czarny* chleb', 'чёрный хлеб', 'dark bread'],
      ['chłopak w *czarnej* czapce', 'парень в чёрной шапке', 'a lad in a black cap'],
      ['lubię *czarny* humor', 'я люблю чёрный юмор', 'I like black humour'],
      ['*czarna* porzeczka', 'чёрная смородина', 'a blackcurrant'],
      ['sukienka z *czarnym* paskiem', 'платье с чёрным поясом', 'a dress with a black belt'],
      [
        'widzieć wszystko w *czarnych* kolorach',
        'видеть всё в мрачных тонах',
        'to see the dark side of everything',
      ],
    ],
    [
      [
        'Na *czarnym* swetrze widać każdy włos po białym kocie.',
        'На чёрном свитере виден каждый волосок от белой кошки.',
        'Every hair from the white cat shows on a black jumper.',
      ],
      [
        'Wolę *czarny* długopis, niebieski ciągle mi gdzieś ginie.',
        'Я предпочитаю чёрную ручку, синяя вечно куда-то пропадает.',
        'I prefer a black pen, my blue one keeps disappearing.',
      ],
      [
        'Teodor odkłada pieniądze na *czarną* godzinę i na drugą, zapasową.',
        'Теодор откладывает деньги на чёрный день и ещё на один, запасной.',
        'Teodor saves for a rainy day, and for a spare rainy day too.',
      ],
    ],
    [
      ['*czarna* godzina', 'чёрный день', 'a rainy day'],
      ['*czarna* magia', 'тёмный лес, ничего не понятно', 'all Greek to me'],
    ]
  ),
  brak: page(
    [
      'Czegoś nie ma albo jest za mało.',
      'Когда чего-то нет или этого слишком мало.',
      'When something is missing or there is too little of it.',
    ],
    [
      ['z *braku* czasu', 'за нехваткой времени', 'for lack of time'],
      ['*brak* doświadczenia', 'отсутствие опыта', 'a lack of experience'],
      ['mam *braki* z matematyki', 'у меня пробелы по математике', 'I have gaps in maths'],
      [
        'zmęczenie spowodowane *brakiem* snu',
        'усталость от недосыпа',
        'tiredness caused by lack of sleep',
      ],
      ['nie narzekam na *brak* pracy', 'на нехватку работы не жалуюсь', 'I’m not short of work'],
    ],
    [
      [
        '*Brak* prądu to jedyna okazja, żeby cała rodzina usiadła razem.',
        'Отключение света – единственный повод для всей семьи посидеть вместе.',
        'A power cut is the only occasion when the whole family sits down together.',
      ],
      [
        'Zwrócili mi wniosek z powodu *braku* podpisu.',
        'Мне вернули заявление из-за отсутствия подписи.',
        'They sent my application back because the signature was missing.',
      ],
      [
        'Profesorowi nie przeszkadza *brak* krzesła, tylko brak kawy.',
        'Профессору мешает не отсутствие стула, а отсутствие кофе.',
        'The professor isn’t bothered by the lack of a chair, only by the lack of coffee.',
      ],
    ],
    [
      ['*brak* mi słów', 'у меня нет слов', 'I’m lost for words'],
      ['*brak* miejsc', 'мест нет', 'no vacancies'],
    ],
    [
      'Brak – не «брак»: супружество по-польски małżeństwo, а бракованная вещь – wadliwa или bubel.',
      'On signs and in messages “there is no …” is often just brak with the genitive: brak miejsc, brak zasięgu.',
    ]
  ),
  chłopiec: page(
    [
      'Dziecko płci męskiej, jeszcze nie mężczyzna.',
      'Ребёнок мужского пола, ещё не взрослый.',
      'A male child, not yet a man.',
    ],
    [
      ['grzeczny *chłopiec*', 'послушный мальчик', 'a good boy'],
      ['kurtka dla *chłopca*', 'куртка для мальчика', 'a jacket for a boy'],
      ['daj *chłopcu* wodę', 'дай мальчику воды', 'give the boy some water'],
      ['*chłopcy* grają w piłkę', 'мальчишки играют в футбол', 'the boys are playing football'],
      ['trzech *chłopców* na podwórku', 'трое мальчишек во дворе', 'three boys in the yard'],
    ],
    [
      [
        'Gdy byłem *chłopcem*, każdą kałużę traktowałem jak wyzwanie.',
        'Мальчишкой я воспринимал каждую лужу как вызов.',
        'When I was a boy, I treated every puddle as a challenge.',
      ],
      [
        'Przepraszam, czy ten *chłopiec* w czerwonej czapce to pana syn?',
        'Извините, это ваш сын, тот мальчик в красной шапке?',
        'Excuse me, is that boy in the red cap your son?',
      ],
      [
        '*Chłopcy* obiecali posprzątać pokój i wepchnęli cały bałagan pod łóżko.',
        'Мальчики обещали убрать комнату и запихнули весь бардак под кровать.',
        'The boys promised to tidy the room and shoved the whole mess under the bed.',
      ],
    ],
    [
      ['*chłopiec* z sąsiedztwa', 'соседский мальчик', 'the boy next door'],
      ['bawić się z *chłopcami*', 'играть с мальчишками', 'to play with the boys'],
    ]
  ),
  polski: page(
    [
      'Związany z Polską, z Polakami albo z ich językiem.',
      'Всё, что связано с Польшей, поляками или их языком.',
      'Anything to do with Poland, Poles or their language.',
    ],
    [
      ['złota *polska* jesień', 'золотая польская осень', 'the golden Polish autumn'],
      ['*polski* paszport', 'польский паспорт', 'a Polish passport'],
      ['lekcja *polskiego*', 'урок польского', 'a Polish lesson'],
      ['w *polskich* górach', 'в польских горах', 'in the Polish mountains'],
      ['za *polską* granicą', 'за польской границей', 'beyond the Polish border'],
    ],
    [
      [
        'Czy ktoś w tym urzędzie zna *polski* dla normalnych ludzi?',
        'Кто-нибудь в этом учреждении знает польский для обычных людей?',
        'Does anyone in this office know Polish for normal people?',
      ],
      [
        'Na święta chcę spróbować prawdziwych *polskich* pierogów z kapustą.',
        'На праздники хочу попробовать настоящие польские вареники с капустой.',
        'For the holidays I want to try real Polish pierogi with cabbage.',
      ],
      [
        'Bociana śpiewa *polskie* piosenki pod prysznicem i nawet rura bije brawo.',
        'Бочана поёт польские песни в душе, и даже труба ей аплодирует.',
        'Bociana sings Polish songs in the shower and even the pipe applauds.',
      ],
    ],
    [
      ['język *polski*', 'польский язык', 'the Polish language'],
      ['nauczyciel *polskiego*', 'учитель польского', 'a Polish teacher'],
    ],
    [
      '«По-польски» – po polsku, с -u на конце и без дефиса. А язык – język polski, прилагательное после существительного.',
      'It is po polsku, with -u. The language is język polski, with the adjective after the noun.',
    ]
  ),
  szef: page(
    [
      'Osoba, która kieruje innymi w pracy i mówi, co trzeba zrobić.',
      'Человек, который руководит на работе и говорит, что делать.',
      'The person in charge at work, who tells you what to do.',
    ],
    [
      ['nowy *szef* działu', 'новый начальник отдела', 'the new head of department'],
      ['gabinet *szefa*', 'кабинет начальника', 'the boss’s office'],
      ['powiedz to *szefowi*', 'скажи это шефу', 'tell the boss'],
      ['rozmawiałem z *szefem*', 'я поговорил с начальником', 'I spoke to the boss'],
      ['nasi *szefowie* się spotykają', 'наши начальники встречаются', 'our bosses are meeting'],
    ],
    [
      [
        '*Szef* prosi o raport na jutro, chociaż sam jest na urlopie.',
        'Начальник просит отчёт к завтрашнему дню, хотя сам в отпуске.',
        'The boss wants the report by tomorrow, although he’s on holiday himself.',
      ],
      [
        'Dzejson jest sam sobie *szefem*, więc urlop dostaje po długich negocjacjach.',
        'Джейсон сам себе начальник, поэтому отпуск получает после долгих переговоров.',
        'Dzejson is his own boss, so he gets leave after long negotiations.',
      ],
      [
        '*Szefie*, czy mogę dziś wyjść o trzeciej?',
        'Шеф, можно я сегодня уйду в три?',
        'Boss, may I leave at three today?',
      ],
    ],
    [
      ['*szef* kuchni', 'шеф-повар', 'a head chef'],
      ['być sam sobie *szefem*', 'быть самому себе начальником', 'to be your own boss'],
    ]
  ),
  cztery: page(
    [
      'Liczba po trzech, a przed pięcioma.',
      'Число после трёх и перед пятью.',
      'The number after three and before five.',
    ],
    [
      ['*cztery* jajka', 'четыре яйца', 'four eggs'],
      ['wróciliśmy we *czterech*', 'мы вернулись вчетвером', 'the four of us came back'],
      ['z *czterema* torbami', 'с четырьмя сумками', 'with four bags'],
      ['siedzieć w *czterech* ścianach', 'сидеть в четырёх стенах', 'to be stuck indoors'],
      ['pomogłem *czterem* osobom', 'я помог четырём людям', 'I helped four people'],
    ],
    [
      [
        'Nasz pies ma *cztery* lata i zachowuje się, jakby miał dwa miesiące.',
        'Нашей собаке четыре года, а ведёт она себя так, будто ей два месяца.',
        'Our dog is four and behaves as if he were two months old.',
      ],
      [
        'Mieszkanie ma *cztery* pokoje i ani jednej porządnej szafy.',
        'В квартире четыре комнаты и ни одного приличного шкафа.',
        'The flat has four rooms and not one decent wardrobe.',
      ],
      [
        'Porozmawiajmy o tym w *cztery* oczy, bez widowni z kuchni.',
        'Давай обсудим это с глазу на глаз, без зрителей из кухни.',
        'Let’s talk about it face to face, without an audience from the kitchen.',
      ],
    ],
    [
      ['w *cztery* oczy', 'с глазу на глаз', 'in private'],
      ['zamknąć na *cztery* spusty', 'запереть на все замки', 'to lock up tight'],
    ],
    [
      'После 2, 3 и 4 – именительный множественного: cztery domy, cztery koty; с 5 – pięć domów. О мужчинах: czterech panów.',
      'After 2–4 the noun is in the nominative plural: cztery koty. For men it is czterech panów.',
    ]
  ),
  numer: page(
    [
      'Liczba, która oznacza telefon, dom, autobus albo miejsce w kolejce.',
      'Число, по которому узнают телефон, дом, автобус или место в очереди.',
      'The number that identifies a phone, a house, a bus or a place in a queue.',
    ],
    [
      ['*numer* telefonu', 'номер телефона', 'a phone number'],
      ['autobus *numer* sto', 'автобус номер сто', 'bus number one hundred'],
      ['pod *numerem* siedem', 'под номером семь', 'at number seven'],
      ['pomyliłem *numery*', 'я перепутал номера', 'I mixed up the numbers'],
      ['w ostatnim *numerze*', 'в последнем номере журнала', 'in the latest issue'],
    ],
    [
      [
        'W urzędzie trzeba wziąć *numer* z automatu i długo patrzeć na ekran.',
        'В учреждении надо взять талончик в автомате и долго смотреть на экран.',
        'At the office you take a number from the machine and then stare at the screen for ages.',
      ],
      [
        'Pod jakim *numerem* mieszka pani Karolina?',
        'В какой квартире живёт Каролина?',
        'What number does Karolina live at?',
      ],
      [
        'Teodor zna *numery* wszystkich tramwajów, ale nie własny PIN.',
        'Теодор знает номера всех трамваев, но не свой ПИН-код.',
        'Teodor knows every tram number, but not his own PIN.',
      ],
    ],
    [
      ['*numer* konta', 'номер счёта', 'an account number'],
      ['wykręcić *numer*', 'набрать номер', 'to dial a number'],
    ],
    ['Гостиничный номер по-польски – pokój, не numer.', 'A hotel room is pokój, not numer.']
  ),
  prezydent: page(
    [
      'Głowa państwa. W dużym mieście to też szef władz miasta.',
      'Глава государства. В крупном городе так называют и мэра.',
      'A head of state. In a large city also the mayor.',
    ],
    [
      ['*prezydent* miasta', 'мэр города', 'the city mayor'],
      ['wybory *prezydenta*', 'выборы президента', 'the presidential election'],
      ['list do *prezydenta*', 'письмо президенту', 'a letter to the president'],
      ['spotkać się z *prezydentem*', 'встретиться с президентом', 'to meet the president'],
      ['*prezydenci* obu państw', 'президенты обеих стран', 'the presidents of both countries'],
    ],
    [
      [
        '*Prezydent* wygłosił orędzie noworoczne.',
        'Президент выступил с новогодним обращением.',
        'The president gave his New Year address.',
      ],
      [
        '*Prezydent* miasta odpowiada na pytania mieszkańców w każdy pierwszy poniedziałek miesiąca.',
        'Мэр отвечает на вопросы жителей каждый первый понедельник месяца.',
        'The mayor answers residents’ questions on the first Monday of every month.',
      ],
      [
        'W filmie *prezydent* sam ratuje planetę przed asteroidą.',
        'В фильме президент лично спасает планету от астероида.',
        'In the film the president saves the planet from an asteroid himself.',
      ],
    ],
    [
      ['urząd *prezydenta*', 'должность президента', 'the office of president'],
      ['*prezydent* kraju', 'президент страны', 'the president of the country'],
    ],
    [
      'Мэр большого города – prezydent miasta, города поменьше – burmistrz.',
      'The mayor of a big city is prezydent miasta, the mayor of a smaller town burmistrz.',
    ]
  ),
  świetny: page(
    [
      'Bardzo dobry, taki, że chce się go chwalić.',
      'Очень хороший, такой, что хочется похвалить.',
      'Very good, the kind you want to praise.',
    ],
    [
      ['*świetny* kucharz', 'отличный повар', 'an excellent cook'],
      ['*świetna* wiadomość', 'отличная новость', 'great news'],
      ['w *świetnym* humorze', 'в прекрасном настроении', 'in a great mood'],
      ['mamy *świetnych* sąsiadów', 'у нас замечательные соседи', 'we have great neighbours'],
      ['to był *świetny* koncert', 'это был отличный концерт', 'it was a great concert'],
    ],
    [
      [
        'Kupiłem za pół ceny *świetne* buty, niestety oba na lewą nogę.',
        'Я купил за полцены отличные ботинки, правда, оба на левую ногу.',
        'I got a great pair of shoes at half price, sadly both for the left foot.',
      ],
      [
        'Karolina jest *świetna* w gadaniu o niczym i właśnie za to jej płacą.',
        'Каролина мастерски говорит ни о чём, и именно за это ей платят.',
        'Karolina is brilliant at talking about nothing, and that’s what she’s paid for.',
      ],
      [
        'Znam *świetną* knajpkę niedaleko stąd, idziemy?',
        'Я знаю отличное кафе неподалёку, идём?',
        'I know a great little place near here, shall we go?',
      ],
    ],
    [
      ['*świetny* pomysł', 'отличная идея', 'a great idea'],
      ['w *świetnej* formie', 'в отличной форме', 'in great shape'],
    ]
  ),
  lekarz: page(
    [
      'Osoba, która bada i leczy ludzi.',
      'Тот, кто осматривает и лечит людей.',
      'Somebody who examines and treats people.',
    ],
    [
      ['iść do *lekarza*', 'идти к врачу', 'to go to the doctor'],
      ['*lekarz* rodzinny', 'семейный врач', 'a family doctor'],
      ['powiedz to *lekarzowi*', 'скажи это врачу', 'tell the doctor that'],
      ['porozmawiam z *lekarzem*', 'поговорю с врачом', 'I’ll talk to the doctor'],
      [
        'w tej przychodni brakuje *lekarzy*',
        'в этой поликлинике не хватает врачей',
        'this clinic is short of doctors',
      ],
    ],
    [
      [
        'Przed wizytą u *lekarza* zapisuję wszystkie pytania, a potem zostawiam kartkę w domu.',
        'Перед приёмом у врача я записываю все вопросы, а потом забываю листок дома.',
        'Before seeing the doctor I write down all my questions, and then I leave the list at home.',
      ],
      [
        'Czy *lekarz* może wystawić mi zwolnienie przez internet?',
        'Может ли врач выписать мне больничный через интернет?',
        'Can a doctor give me a sick note online?',
      ],
      [
        'Dzejson chodzi do *lekarza* rzadziej niż do siłowni, i to widać po karcie.',
        'Джейсон ходит к врачу реже, чем в спортзал, и это видно по его карте.',
        'Dzejson sees the doctor less often than the gym, and his file shows it.',
      ],
    ],
    [
      ['*lekarz* pierwszego kontaktu', 'участковый врач', 'a GP'],
      ['wizyta u *lekarza*', 'визит к врачу', 'a doctor’s appointment'],
    ],
    [
      '«К врачу» – do lekarza, «у врача» – u lekarza, «от врача» – od lekarza.',
      'To the doctor is do lekarza, at the doctor’s is u lekarza.',
    ]
  ),
  spać: page(
    [
      'Leżeć z zamkniętymi oczami i odpoczywać, nic nie wiedząc o świecie.',
      'Отдыхать с закрытыми глазами, не замечая ничего вокруг.',
      'To rest with your eyes closed, unaware of the world.',
    ],
    [
      ['idę *spać*', 'иду спать', 'I’m going to bed'],
      ['*śpij* dobrze', 'сладких снов', 'sleep well'],
      ['*spałam* jak kamień', 'я спала как убитая', 'I slept like a log'],
      ['*śpicie* jeszcze?', 'вы ещё спите?', 'are you still asleep?'],
      ['nie *spali* całą noc', 'они не спали всю ночь', 'they were up all night'],
    ],
    [
      [
        'W weekend *śpię* do dziesiątej i nikomu się z tego nie tłumaczę.',
        'В выходные я сплю до десяти и ни перед кем за это не оправдываюсь.',
        'At weekends I sleep till ten and explain myself to nobody.',
      ],
      [
        'Dobrze *spałeś* w nowym łóżku?',
        'Хорошо спалось на новой кровати?',
        'Did you sleep well in the new bed?',
      ],
      [
        'Kot *śpi* na klawiaturze i właśnie wysłał szefowi trzy litery „j”.',
        'Кот спит на клавиатуре и только что отправил начальнику три буквы «j».',
        'The cat is asleep on the keyboard and has just sent the boss three letter j’s.',
      ],
    ],
    [
      ['chce mi się *spać*', 'мне хочется спать', 'I’m sleepy'],
      ['*spać* jak suseł', 'спать как сурок', 'to sleep like a log'],
    ],
    [
      '«Мне не спится» по-польски – nie mogę spać. «Лечь спать» – iść spać или położyć się spać.',
      '“I can’t sleep” is nie mogę spać; “to go to bed” is iść spać.',
    ]
  ),
  broń: page(
    [
      'Coś, czym się walczy albo broni, na przykład w wojsku.',
      'То, чем воюют или защищаются, например в армии.',
      'Something used for fighting or defence, for instance in the army.',
    ],
    [
      ['nosić *broń*', 'носить оружие', 'to carry a weapon'],
      ['handel *bronią*', 'торговля оружием', 'the arms trade'],
      ['pozwolenie na *broń*', 'разрешение на оружие', 'a gun licence'],
      ['skład *broni*', 'склад оружия', 'an arms depot'],
      ['stare rodzaje *broni*', 'старинные виды оружия', 'old kinds of weapons'],
    ],
    [
      [
        'W wiadomościach mówili, że policja znalazła *broń* w piwnicy.',
        'В новостях сказали, что полиция нашла оружие в подвале.',
        'The news said the police had found a weapon in a cellar.',
      ],
      [
        'Na lekcji historii oglądaliśmy *broń* sprzed kilkuset lat.',
        'На уроке истории мы рассматривали оружие, которому несколько сотен лет.',
        'In the history lesson we looked at weapons from centuries ago.',
      ],
      [
        'Przed wejściem do samolotu pytają, czy ktoś wiezie *broń*.',
        'Перед посадкой в самолёт спрашивают, не везёт ли кто-нибудь оружие.',
        'Before boarding they ask whether anyone is carrying a weapon.',
      ],
    ],
    [
      ['*broń* palna', 'огнестрельное оружие', 'firearms'],
      ['chwycić za *broń*', 'взяться за оружие', 'to take up arms'],
    ],
    [
      'Broń по-польски женского рода: stara broń, bez broni.',
      'Broń is feminine: stara broń, bez broni.',
    ]
  ),
  ciekawy: page(
    [
      'Taki, że chce się wiedzieć więcej. Albo ktoś, kto sam chce wiedzieć.',
      'Такой, что хочется узнать больше. Или человек, которому всё интересно.',
      'Something that makes you want to know more, or a person who wants to know.',
    ],
    [
      ['*ciekawa* książka', 'интересная книга', 'an interesting book'],
      ['jestem *ciekawa*, co powie', 'мне интересно, что он скажет', 'I wonder what he’ll say'],
      [
        'ona jest bardzo *ciekawa* świata',
        'она очень любознательна',
        'she is very curious about the world',
      ],
      ['nic *ciekawego*', 'ничего интересного', 'nothing special'],
      [
        'poznałam *ciekawych* ludzi',
        'я познакомилась с интересными людьми',
        'I met some interesting people',
      ],
    ],
    [
      [
        'Moja sąsiadka jest *ciekawa* wszystkiego: zna mój plan dnia lepiej niż ja.',
        'Моей соседке всё любопытно: она знает мой распорядок лучше меня.',
        'My neighbour is curious about everything: she knows my timetable better than I do.',
      ],
      [
        'Słyszałem w radiu *ciekawą* audycję o pszczołach w mieście.',
        'Я слышал по радио интересную передачу о городских пчёлах.',
        'I heard an interesting radio programme about bees in the city.',
      ],
      [
        'Profesor opowiada *ciekawe* rzeczy, tylko nie zawsze na właściwych zajęciach.',
        'Профессор рассказывает интересные вещи, правда, не всегда на нужной паре.',
        'The professor says interesting things, just not always in the right class.',
      ],
    ],
    [
      ['*ciekawe*, czy zdąży', 'интересно, успеет ли он', 'I wonder if he’ll make it'],
      ['*ciekawy* świata', 'любознательный', 'curious about the world'],
    ]
  ),
  sprawić: page(
    [
      'Być powodem czegoś: radości, kłopotu, zmiany.',
      'Стать причиной чего-то: радости, хлопот, перемен.',
      'To be the cause of something: joy, trouble, change.',
    ],
    [
      [
        '*sprawić* komuś przyjemność',
        'доставить кому-то удовольствие',
        'to give somebody pleasure',
      ],
      ['to *sprawiło*, że zostałem', 'это привело к тому, что я остался', 'that made me stay'],
      ['nie chcę *sprawiać* kłopotu', 'не хочу доставлять хлопот', 'I don’t want to be a bother'],
      [
        '*sprawiłem* sobie nowe buty',
        'я купил себе новые ботинки',
        'I treated myself to new shoes',
      ],
      [
        'upał *sprawia*, że nic mi się nie chce',
        'из-за жары ничего не хочется',
        'the heat makes me want to do nothing',
      ],
    ],
    [
      [
        'Nowe zasłony *sprawiły*, że pokój wygląda jak hotel.',
        'С новыми шторами комната похожа на номер в гостинице.',
        'The new curtains make the room look like a hotel.',
      ],
      [
        'Sprzątanie *sprawia* Teodorowi prawdziwą przyjemność i to niepokoi domowników.',
        'Уборка доставляет Теодору настоящее удовольствие, и домашних это беспокоит.',
        'Cleaning gives Teodor real pleasure, and that worries the household.',
      ],
      [
        'Czy gramatyka *sprawia* ci jeszcze trudności?',
        'Грамматика тебе всё ещё даётся с трудом?',
        'Does grammar still give you trouble?',
      ],
    ],
    [
      ['*sprawiać* wrażenie', 'производить впечатление', 'to give an impression'],
      ['*sprawić* niespodziankę', 'сделать сюрприз', 'to give a surprise'],
    ]
  ),
  możliwy: page(
    [
      'Taki, który może się zdarzyć albo da się zrobić.',
      'То, что может случиться или получиться.',
      'Something that can happen or can be done.',
    ],
    [
      ['jak to *możliwe*?', 'как такое возможно?', 'how is that possible?'],
      ['wszystko jest *możliwe*', 'всё возможно', 'anything is possible'],
      ['najbliższy *możliwy* termin', 'ближайший возможный срок', 'the earliest possible date'],
      ['jeden z *możliwych* powodów', 'одна из возможных причин', 'one of the possible reasons'],
      ['na każdą *możliwą* okazję', 'на все случаи жизни', 'for every possible occasion'],
    ],
    [
      [
        'Czy *możliwa* jest płatność na raty?',
        'Возможна ли оплата в рассрочку?',
        'Is it possible to pay in instalments?',
      ],
      [
        'To *możliwe*, że klucze są w lodówce, bo profesor robił zakupy.',
        'Возможно, ключи в холодильнике: профессор ходил за покупками.',
        'The keys may well be in the fridge, since the professor did the shopping.',
      ],
      [
        'Zrobimy wszystko, co *możliwe*, żeby paczka dotarła przed świętami.',
        'Мы сделаем всё возможное, чтобы посылка дошла до праздников.',
        'We’ll do everything we can to get the parcel there before the holidays.',
      ],
    ],
    [
      ['o ile to *możliwe*', 'если это возможно', 'if at all possible'],
      ['wszelkie *możliwe* sposoby', 'все возможные способы', 'every possible way'],
    ]
  ),
  siostra: page(
    [
      'Dziewczyna albo kobieta, która ma tych samych rodziców co ty.',
      'Девочка или женщина, у которой с тобой общие родители.',
      'A girl or woman who has the same parents as you.',
    ],
    [
      ['starsza *siostra*', 'старшая сестра', 'an older sister'],
      ['urodziny *siostry*', 'день рождения сестры', 'my sister’s birthday'],
      ['zadzwonię do *siostry*', 'позвоню сестре', 'I’ll ring my sister'],
      ['daję *siostrze* prezent', 'дарю сестре подарок', 'I give my sister a present'],
      [
        'mam pięć *sióstr* ciotecznych',
        'у меня пять двоюродных сестёр',
        'I have five girl cousins',
      ],
    ],
    [
      [
        'Jadę na weekend do *siostry*, bo ma ogródek i robi najlepsze kanapki.',
        'Еду на выходные к сестре: у неё сад и самые вкусные бутерброды.',
        'I’m going to my sister’s for the weekend: she has a garden and makes the best sandwiches.',
      ],
      [
        '*Siostra* zna wszystkie moje sekrety, więc traktuję ją bardzo uprzejmie.',
        'Сестра знает все мои секреты, поэтому я обхожусь с ней очень вежливо.',
        'My sister knows all my secrets, so I treat her very politely.',
      ],
      [
        'Czy twoja *siostra* też mieszka w Gdańsku?',
        'Твоя сестра тоже живёт в Гданьске?',
        'Does your sister live in Gdańsk too?',
      ],
    ],
    [
      ['*siostra* bliźniaczka', 'сестра-близнец', 'a twin sister'],
      ['brat i *siostra*', 'брат и сестра', 'brother and sister'],
    ]
  ),
  przypominać: page(
    [
      'Sprawić, żeby ktoś o czymś pamiętał. Albo być do czegoś podobnym.',
      'Сделать так, чтобы кто-то не забыл. Ещё значит быть похожим на что-то.',
      'To make somebody remember. It also means to look like something.',
    ],
    [
      ['*przypomnij* mi jutro', 'напомни мне завтра', 'remind me tomorrow'],
      ['to mi coś *przypomina*', 'это мне что-то напоминает', 'that reminds me of something'],
      ['ten dom *przypomina* pałac', 'этот дом похож на дворец', 'this house looks like a palace'],
      [
        '*przypominamy* o opłacie',
        'напоминаем об оплате',
        'we’d like to remind you about the payment',
      ],
      ['sam mu *przypomnę*', 'я сам ему напомню', 'I’ll remind him myself'],
    ],
    [
      [
        'Czy może mi pan *przypomnieć* swoje nazwisko?',
        'Напомните, пожалуйста, вашу фамилию.',
        'Could you remind me of your surname, please?',
      ],
      [
        'Aplikacja co godzinę *przypomina* mi, żeby pić wodę, i działa mi tym na nerwy.',
        'Приложение каждый час напоминает пить воду и этим действует мне на нервы.',
        'Every hour the app reminds me to drink water, and it gets on my nerves.',
      ],
      [
        'Kanapa po praniu *przypomina* wielbłąda, ale da się na niej siedzieć.',
        'Диван после стирки напоминает верблюда, но сидеть на нём можно.',
        'After washing, the sofa resembles a camel, but you can still sit on it.',
      ],
    ],
    [
      ['*przypomnieć* o spotkaniu', 'напомнить о встрече', 'to remind about a meeting'],
      ['*przypominać* kogoś z wyglądu', 'быть внешне похожим на кого-то', 'to look like somebody'],
    ],
    [
      'Напомнить о чём-то – o и предложный: o spotkaniu. А przypomnieć sobie значит «вспомнить».',
      'It is przypomnieć komuś o czymś. With sobie it means “to remember, to recall”.',
    ]
  ),
  ruch: page(
    [
      'Kiedy coś się porusza. Na drodze to samochody, a dla zdrowia ćwiczenia.',
      'Когда что-то движется. На дороге это транспорт, а для здоровья – физическая активность.',
      'Something moving. On the road it is traffic, for health it is exercise.',
    ],
    [
      ['duży *ruch*', 'оживлённое движение', 'heavy traffic'],
      ['brakuje mi *ruchu*', 'мне не хватает движения', 'I don’t get enough exercise'],
      ['jednym *ruchem* ręki', 'одним движением руки', 'with one movement of the hand'],
      ['to był dobry *ruch*', 'это был удачный ход', 'that was a good move'],
      ['wolne, spokojne *ruchy*', 'медленные, спокойные движения', 'slow, calm movements'],
    ],
    [
      [
        'Lekarz mówi, że potrzebuję *ruchu*, więc przestawiłem fotel dalej od lodówki.',
        'Врач говорит, что мне нужно движение, и я отодвинул кресло подальше от холодильника.',
        'The doctor says I need exercise, so I moved my armchair further from the fridge.',
      ],
      [
        'Na tej ulicy obowiązuje *ruch* jednokierunkowy.',
        'На этой улице одностороннее движение.',
        'This is a one-way street.',
      ],
      [
        'Teraz twój *ruch*, a ty od kwadransa patrzysz tylko na herbatę.',
        'Твой ход, а ты уже четверть часа смотришь только на чай.',
        'It’s your move, and you’ve been staring at your tea for a quarter of an hour.',
      ],
    ],
    [
      ['*ruch* uliczny', 'уличное движение', 'street traffic'],
      ['być w *ruchu*', 'быть в движении', 'to be on the move'],
    ]
  ),
  drzwi: page(
    [
      'To, co się otwiera, żeby wejść do pokoju, domu albo autobusu.',
      'То, что открывают, чтобы войти в комнату, дом или автобус.',
      'What you open to get into a room, a house or a bus.',
    ],
    [
      ['otworzyć *drzwi*', 'открыть дверь', 'to open the door'],
      ['ktoś puka do *drzwi*', 'кто-то стучит в дверь', 'somebody is knocking at the door'],
      ['za *drzwiami*', 'за дверью', 'behind the door'],
      ['przyjrzyj się tym *drzwiom*', 'присмотрись к этой двери', 'take a close look at this door'],
      ['kartka na *drzwiach*', 'записка на двери', 'a note on the door'],
    ],
    [
      [
        'Proszę odsunąć się od *drzwi*, pociąg za chwilę odjedzie.',
        'Отойдите, пожалуйста, от дверей, поезд сейчас отправится.',
        'Please stand clear of the doors, the train is about to leave.',
      ],
      [
        'Te *drzwi* skrzypią tak głośno, że nikt nie wraca tu po cichu.',
        'Эта дверь так скрипит, что тихо вернуться домой никому не удаётся.',
        'That door squeaks so loudly that nobody gets home quietly.',
      ],
      [
        'Na *drzwiach* windy wisi ogłoszenie o zebraniu lokatorów.',
        'На двери лифта висит объявление о собрании жильцов.',
        'There’s a notice about the residents’ meeting on the lift door.',
      ],
    ],
    [
      ['*drzwi* wejściowe', 'входная дверь', 'the front door'],
      ['od drzwi do *drzwi*', 'от двери до двери', 'door to door'],
    ],
    [
      'Drzwi бывает только во множественном числе: te drzwi są otwarte, даже если дверь одна. Две двери – dwoje drzwi.',
      'Drzwi is always plural: te drzwi są otwarte, even for one door.',
    ]
  ),
  mąż: page(
    [
      'Mężczyzna, z którym kobieta wzięła ślub.',
      'Мужчина, за которым женщина замужем.',
      'The man a woman is married to.',
    ],
    [
      ['mój *mąż*', 'мой муж', 'my husband'],
      ['rodzina *męża*', 'семья мужа', 'the husband’s family'],
      ['powiem *mężowi*', 'скажу мужу', 'I’ll tell my husband'],
      ['pojechała z *mężem*', 'она поехала с мужем', 'she went with her husband'],
      ['nasi *mężowie* się znają', 'наши мужья знакомы', 'our husbands know each other'],
    ],
    [
      [
        'Mój *mąż* gotuje, a ja chwalę, żeby nie przestał.',
        'Мой муж готовит, а я хвалю, чтобы он не бросил это дело.',
        'My husband cooks and I praise him so that he won’t stop.',
      ],
      [
        'Proszę wpisać imię i nazwisko *męża* w drugiej rubryce.',
        'Впишите, пожалуйста, имя и фамилию мужа во вторую графу.',
        'Please write your husband’s name in the second box.',
      ],
      [
        'Koleżanka zadzwoniła do *męża*, żeby wyłączył żelazko, którego nie włączyła.',
        'Коллега позвонила мужу, чтобы он выключил утюг, который она не включала.',
        'My colleague rang her husband to switch off the iron she had never switched on.',
      ],
    ],
    [
      ['wyjść za *mąż*', 'выйти замуж', 'to get married (of a woman)'],
      ['były *mąż*', 'бывший муж', 'an ex-husband'],
    ],
    [
      'Выйти замуж – wyjść za mąż (за кого: za Jana), а «замужем» – być mężatką. Жениться – ożenić się.',
      'A woman wychodzi za mąż, a man żeni się; a married woman is mężatka.',
    ]
  ),
  ulica: page(
    [
      'Droga w mieście, z domami po bokach.',
      'Дорога в городе, по бокам которой стоят дома.',
      'A road in a town with buildings along it.',
    ],
    [
      ['mieszkam przy *ulicy* Długiej', 'я живу на улице Длугой', 'I live in Długa Street'],
      ['przejść przez *ulicę*', 'перейти улицу', 'to cross the street'],
      ['za tą *ulicą*', 'за этой улицей', 'beyond this street'],
      ['boczne *ulice*', 'боковые улочки', 'side streets'],
      ['spacer po *ulicach*', 'прогулка по улицам', 'a walk through the streets'],
    ],
    [
      [
        'Przepraszam, jak dojść do *ulicy* Ogrodowej?',
        'Извините, как пройти на улицу Огродову?',
        'Excuse me, how do I get to Ogrodowa Street?',
      ],
      [
        'Na naszej *ulicy* od maja naprawiają jedną dziurę, a obok rosną dwie nowe.',
        'На нашей улице с мая чинят одну яму, а рядом растут две новые.',
        'They’ve been mending one hole in our street since May, and two new ones are growing next to it.',
      ],
      [
        'Dzejson otworzył salon przy głównej *ulicy* i czesze nawet listonoszy.',
        'Джейсон открыл салон на главной улице и причёсывает даже почтальонов.',
        'Dzejson has opened a salon on the main street and styles even the postmen.',
      ],
    ],
    [
      ['na *ulicy*', 'на улице', 'in the street'],
      ['*ulica* jednokierunkowa', 'улица с односторонним движением', 'a one-way street'],
    ],
    [
      '«На улице холодно» – это не про ulica: na dworze jest zimno (в Кракове – na polu). Na ulicy – только про саму улицу.',
      '“Outside” is na dworze (na polu in Kraków); na ulicy means literally in the street.',
    ]
  ),
  pies: page(
    [
      'Zwierzę, które szczeka, macha ogonem i pilnuje domu.',
      'Животное, которое лает, машет хвостом и стережёт дом.',
      'The animal that barks, wags its tail and guards the house.',
    ],
    [
      ['wyprowadzać *psa*', 'выгуливать собаку', 'to walk the dog'],
      ['daj *psu* wodę', 'дай собаке воды', 'give the dog some water'],
      ['idę z *psem*', 'иду с собакой', 'I’m going with the dog'],
      ['*psy* szczekają', 'собаки лают', 'dogs are barking'],
      ['karma dla *psów*', 'корм для собак', 'dog food'],
    ],
    [
      [
        'Czy *pies* może wejść do tej kawiarni?',
        'С собакой в это кафе можно?',
        'Are dogs allowed in this café?',
      ],
      [
        '*Pies* sąsiadki przynosi mi kapeć i patrzy, jakby czekał na napiwek.',
        'Соседкина собака приносит мне тапок и смотрит так, будто ждёт чаевых.',
        'My neighbour’s dog brings me a slipper and looks as if it expects a tip.',
      ],
      [
        'Na spacerze z *psem* poznałam więcej ludzi niż przez rok w pracy.',
        'Гуляя с собакой, я познакомилась с большим числом людей, чем за год на работе.',
        'Walking the dog, I’ve met more people than in a year at work.',
      ],
    ],
    [
      ['*pies* na słodycze', 'страшный сладкоежка', 'somebody with a very sweet tooth'],
      ['zły *pies*', 'злая собака', 'beware of the dog'],
    ],
    [
      'Pies по-польски мужского рода и склоняется с выпадающим ie: psa, psu, psem.',
      'Pies loses its ie in other forms: psa, psu, psem.',
    ]
  ),
  biały: page(
    [
      'Kolor śniegu, mleka i czystej kartki.',
      'Цвет снега, молока и чистого листа.',
      'The colour of snow, milk and a clean sheet of paper.',
    ],
    [
      ['*biała* koszula', 'белая рубашка', 'a white shirt'],
      ['*białe* wino', 'белое вино', 'white wine'],
      ['w *białym* fartuchu', 'в белом халате', 'in a white coat'],
      ['w *biały* dzień', 'средь бела дня', 'in broad daylight'],
      ['nie mam *białych* skarpet', 'у меня нет белых носков', 'I have no white socks'],
    ],
    [
      [
        'Na egzamin trzeba przyjść w *białej* bluzce albo koszuli.',
        'На экзамен надо прийти в белой блузке или рубашке.',
        'You have to come to the exam in a white blouse or shirt.',
      ],
      [
        'Po przeczytaniu rachunku za prąd Teodor zrobił się *biały* jak ściana.',
        'Прочитав счёт за свет, Теодор побледнел как полотно.',
        'After reading the electricity bill, Teodor went as white as a sheet.',
      ],
      [
        'Znów wrzuciłem czerwony ręcznik do *białego* prania i mam różowy tydzień.',
        'Я опять закинул красное полотенце в белую стирку, и неделя будет розовой.',
        'I’ve put a red towel in the white wash again, so it’s going to be a pink week.',
      ],
    ],
    [
      ['*biała* kiełbasa', 'белая колбаса', 'white sausage'],
      ['czarno na *białym*', 'чёрным по белому', 'in black and white'],
    ]
  ),
  wykonać: page(
    [
      'Zrobić zadanie, pracę albo utwór. Słowo trochę oficjalne.',
      'Сделать задание, работу или исполнить песню. Слово довольно официальное.',
      'To get a task or a job done, or to perform a piece. A rather formal word.',
    ],
    [
      ['*wykonać* plan', 'выполнить план', 'to carry out a plan'],
      ['*wykonamy* to do piątku', 'мы выполним это до пятницы', 'we’ll do it by Friday'],
      ['robot *wykonuje* polecenia', 'робот выполняет команды', 'the robot follows orders'],
      ['piosenkę *wykonał* chór', 'песню исполнил хор', 'the choir performed the song'],
      [
        'ten stół *wykonał* mój dziadek',
        'этот стол сделал мой дед',
        'my grandfather made this table',
      ],
    ],
    [
      [
        'Proszę *wykonać* przelew przed końcem miesiąca.',
        'Сделайте, пожалуйста, перевод до конца месяца.',
        'Please make the transfer before the end of the month.',
      ],
      [
        'Teodor *wykonuje* wszystkie zadania z listy, nawet te, które sam dopisał dla przyjemności.',
        'Теодор выполняет все пункты списка, даже те, что сам вписал для удовольствия.',
        'Teodor carries out every task on the list, even those he added for the fun of it.',
      ],
      [
        'Robotnicy świetnie *wykonali* swoją pracę, tylko klamkę dali od strony zawiasów.',
        'Рабочие отлично справились, только ручку поставили со стороны петель.',
        'The workmen did a great job, except that the handle is on the hinge side.',
      ],
    ],
    [
      ['*wykonać* zadanie', 'выполнить задание', 'to carry out a task'],
      ['*wykonać* badanie', 'провести обследование', 'to carry out a test'],
    ]
  ),
  przyjąć: page(
    [
      'Wziąć coś, co ktoś daje, zgodzić się na to albo wpuścić gościa czy pacjenta.',
      'Взять то, что дают, согласиться или принять гостя, пациента.',
      'To take what is offered, agree to it, or receive a guest or a patient.',
    ],
    [
      ['*przyjąć* zaproszenie', 'принять приглашение', 'to accept an invitation'],
      ['*przyjmę* tę ofertę', 'я приму это предложение', 'I’ll take the offer'],
      [
        'lekarz dziś nie *przyjmuje*',
        'врач сегодня не принимает',
        'the doctor isn’t seeing patients today',
      ],
      ['*przyjęli* mnie do pracy', 'меня взяли на работу', 'they’ve hired me'],
      ['proszę *przyjąć* moje przeprosiny', 'примите мои извинения', 'please accept my apologies'],
    ],
    [
      [
        'Czy *przyjmujecie* zwroty bez paragonu?',
        'Вы принимаете возврат без чека?',
        'Do you accept returns without a receipt?',
      ],
      [
        'Szarlotka *przyjęła* komplement i od razu podała drugi kawałek ciasta.',
        'Шарлотка приняла комплимент и тут же подала второй кусок пирога.',
        'Szarlotka accepted the compliment and served a second slice of cake at once.',
      ],
      [
        'Po trzech rozmowach *przyjęli* mnie na okres próbny.',
        'После трёх собеседований меня взяли на испытательный срок.',
        'After three interviews they took me on for a trial period.',
      ],
    ],
    [
      ['*przyjąć* do wiadomości', 'принять к сведению', 'to take note of'],
      ['*przyjąć* gości', 'принять гостей', 'to receive guests'],
    ],
    [
      '«Принять душ» – wziąć prysznic, «принять решение» – podjąć decyzję: przyjąć тут не подходит.',
      'A shower is wziąć prysznic, and a decision is podjąć decyzję.',
    ]
  ),
  dojść: page(
    [
      'Idąc, znaleźć się w jakimś miejscu. Też o paczce i o wniosku.',
      'Оказаться где-то, придя пешком. Так говорят и о посылке, и о письме.',
      'To arrive somewhere on foot. Also used of a parcel or a letter.',
    ],
    [
      ['jak *dojść* na dworzec?', 'как дойти до вокзала?', 'how do I get to the station?'],
      ['*doszliśmy* do mostu', 'мы дошли до моста', 'we got as far as the bridge'],
      ['paczka jeszcze nie *doszła*', 'посылка ещё не дошла', 'the parcel hasn’t arrived yet'],
      ['*dochodzi* północ', 'скоро полночь', 'it’s nearly midnight'],
      ['*dojdziemy* do porozumienia', 'мы придём к соглашению', 'we’ll come to an agreement'],
    ],
    [
      [
        '*Doszłam* do wniosku, że te buty są ładne tylko na siedząco.',
        'Я пришла к выводу, что эти туфли хороши только сидя.',
        'I’ve concluded that these shoes are only nice when you’re sitting down.',
      ],
      [
        'Czy mój mail *doszedł*? Wysłałem go rano.',
        'Моё письмо дошло? Я отправил его утром.',
        'Did my email arrive? I sent it this morning.',
      ],
      [
        'Tą drogą nie *dojdziemy* do jeziora, tylko na parking przed sklepem.',
        'По этой дороге мы дойдём не до озера, а до стоянки у магазина.',
        'This path won’t take us to the lake, only to the car park by the shop.',
      ],
    ],
    [
      ['*dojść* do wniosku', 'прийти к выводу', 'to come to a conclusion'],
      ['*dojść* do siebie', 'прийти в себя', 'to recover'],
    ],
    [
      'Где по-русски «к», тут do и родительный: прийти к выводу – dojść do wniosku.',
      'To reach a conclusion is dojść do wniosku.',
    ]
  ),
  miły: page(
    [
      'Taki, z którym dobrze się rozmawia i przebywa. Albo przyjemny.',
      'Тот, с кем приятно говорить и быть рядом. Или просто приятное.',
      'Somebody who is pleasant to be with, or something enjoyable.',
    ],
    [
      ['*miły* człowiek', 'приятный человек', 'a nice man'],
      ['*miłego* dnia!', 'хорошего дня!', 'have a nice day!'],
      ['to bardzo *miłe* z twojej strony', 'очень мило с твоей стороны', 'that’s very kind of you'],
      [
        'to była bardzo *miła* rozmowa',
        'это был очень приятный разговор',
        'it was a very pleasant conversation',
      ],
      [
        'spędziliśmy czas w *miłym* towarzystwie',
        'мы провели время в приятной компании',
        'we spent the time in pleasant company',
      ],
    ],
    [
      [
        'Dziękuję za *miłe* słowa, przydały się po takim tygodniu.',
        'Спасибо за добрые слова, после такой недели они очень кстати.',
        'Thank you for your kind words, they were welcome after a week like that.',
      ],
      [
        'Kontroler był *miły*, ale bilet i tak chciał zobaczyć.',
        'Контролёр был любезен, но билет всё равно захотел увидеть.',
        'The ticket inspector was nice, but he still wanted to see my ticket.',
      ],
      [
        'Profesor to bardzo *miły* człowiek, tylko trzeci raz się przedstawia.',
        'Профессор очень приятный человек, только представляется уже в третий раз.',
        'The professor is a very nice man, he’s just introducing himself for the third time.',
      ],
    ],
    [
      ['*miłego* weekendu!', 'хороших выходных!', 'have a nice weekend!'],
      ['*miła* niespodzianka', 'приятный сюрприз', 'a nice surprise'],
    ]
  ),
  wspaniały: page(
    [
      'Tak dobry albo piękny, że aż robi wrażenie.',
      'Настолько хороший или красивый, что производит сильное впечатление.',
      'So good or beautiful that it really impresses you.',
    ],
    [
      ['*wspaniały* widok', 'великолепный вид', 'a magnificent view'],
      ['*wspaniała* kolacja', 'чудесный ужин', 'a splendid dinner'],
      ['we *wspaniałej* atmosferze', 'в прекрасной атмосфере', 'in a wonderful atmosphere'],
      [
        'poznałam *wspaniałych* ludzi',
        'я познакомилась с замечательными людьми',
        'I met wonderful people',
      ],
      ['to *wspaniałe* uczucie', 'это чудесное чувство', 'it’s a wonderful feeling'],
    ],
    [
      [
        'Szarlotka upiekła *wspaniały* tort i przez godzinę nikt nic nie mówił.',
        'Шарлотка испекла великолепный торт, и целый час никто не проронил ни слова.',
        'Szarlotka baked a splendid cake and nobody said a word for an hour.',
      ],
      [
        'Jesteście *wspaniali*, dziękuję za pomoc przy przeprowadzce!',
        'Вы замечательные, спасибо за помощь с переездом!',
        'You’re wonderful, thank you for helping with the move!',
      ],
      [
        'To *wspaniała* okazja, żeby wreszcie nic nie robić.',
        'Это чудесный повод наконец-то ничего не делать.',
        'It’s a wonderful chance to do nothing at last.',
      ],
    ],
    [
      ['*wspaniała* wiadomość', 'чудесная новость', 'wonderful news'],
      ['*wspaniały* pomysł', 'блестящая идея', 'a splendid idea'],
    ]
  ),
  milion: page(
    [
      'Liczba z sześcioma zerami. W mowie też po prostu bardzo dużo.',
      'Число с шестью нулями. В разговоре это ещё и просто «очень много».',
      'A number with six zeros. In speech it also just means a great many.',
    ],
    [
      ['*milion* złotych', 'миллион злотых', 'a million zlotys'],
      ['pół *miliona* mieszkańców', 'полмиллиона жителей', 'half a million inhabitants'],
      ['kilka *milionów*', 'несколько миллионов', 'a few million'],
      [
        'mieszka tu ponad *milion* ludzi',
        'здесь живёт больше миллиона человек',
        'over a million people live here',
      ],
      ['straty idą w *miliony*', 'убытки исчисляются миллионами', 'the losses run into millions'],
    ],
    [
      [
        'Warszawa ma prawie dwa *miliony* mieszkańców i wszyscy jadą tą linią metra.',
        'В Варшаве почти два миллиона жителей, и все едут по этой ветке метро.',
        'Warsaw has nearly two million people, and they all take this metro line.',
      ],
      [
        'Mam *milion* spraw na głowie i jedną kartkę, której nie mogę znaleźć.',
        'У меня миллион дел и один листок, который я не могу найти.',
        'I have a million things on my plate and one piece of paper I can’t find.',
      ],
      [
        'Gdybym wygrała *milion*, kupiłabym dom i zmywarkę, niekoniecznie w tej kolejności.',
        'Если бы я выиграла миллион, я купила бы дом и посудомойку, не обязательно в таком порядке.',
        'If I won a million, I’d buy a house and a dishwasher, not necessarily in that order.',
      ],
    ],
    [
      ['*milion* razy', 'миллион раз', 'a million times'],
      ['wart *miliony*', 'стоит миллионы', 'worth millions'],
    ]
  ),
  długi: page(
    [
      'Coś, co ma dużą długość albo trwa dużo czasu.',
      'То, что имеет большую длину или тянется много времени.',
      'Something with a great length, or lasting a long time.',
    ],
    [
      ['*długa* droga', 'долгий путь', 'a long way'],
      ['*długie* włosy', 'длинные волосы', 'long hair'],
      ['od *długiego* czasu', 'уже давно', 'for a long time'],
      ['czytać *długimi* wieczorami', 'читать долгими вечерами', 'to read through long evenings'],
      ['*dłuższy* urlop', 'отпуск подлиннее', 'a longer holiday'],
    ],
    [
      [
        'Po *długim* dniu nie chcę nawet wybierać serialu.',
        'После долгого дня не хочется даже выбирать сериал.',
        'After a long day I don’t even want to choose a series.',
      ],
      [
        'Pan Rudek napisał *długi* list do administracji o krótkiej przerwie w dostawie wody.',
        'Рудек написал длинное письмо в управление домом о коротком отключении воды.',
        'Rudek wrote a long letter to the building managers about a short water cut.',
      ],
      [
        'Czy może pani skrócić te spodnie? Są o wiele za *długie*.',
        'Не могли бы вы укоротить эти брюки? Они мне слишком длинные.',
        'Could you shorten these trousers? They’re far too long.',
      ],
    ],
    [
      ['*długi* weekend', 'длинные выходные', 'a long weekend'],
      ['przez *długie* lata', 'долгие годы', 'for many years'],
    ],
    [
      'Długi без существительного – это ещё и «долги» (dług). «Долго» – długo.',
      'As a noun, długi means “debts”. The adverb “for a long time” is długo.',
    ]
  ),
  fakt: page(
    [
      'Coś, co naprawdę jest albo było, i można to sprawdzić.',
      'То, что действительно есть или было и что можно проверить.',
      'Something that really is or was true and can be checked.',
    ],
    [
      ['to jest *fakt*', 'это факт', 'that’s a fact'],
      ['nie zmienia to *faktu*', 'это не меняет дела', 'that doesn’t change the fact'],
      ['to niezgodne z *faktami*', 'это не соответствует фактам', 'that doesn’t match the facts'],
      ['to *fakty*, nie opinie', 'это факты, а не мнения', 'these are facts, not opinions'],
      ['mówić o *faktach*', 'говорить о фактах', 'to talk about facts'],
    ],
    [
      [
        '*Fakt*, sam wybrałem ten kolor, ale w sklepie był inny.',
        'Да, цвет выбирал я сам, но в магазине он был другой.',
        'True, I chose the colour myself, but in the shop it looked different.',
      ],
      [
        'Profesor zna mnóstwo ciekawych *faktów* o mrówkach, a nie zna swojego adresu.',
        'Профессор знает уйму интересных фактов о муравьях, а своего адреса не знает.',
        'The professor knows lots of fascinating facts about ants, but not his own address.',
      ],
      [
        'Postawili mnie przed *faktem* dokonanym: w sobotę przyjeżdża cała rodzina.',
        'Меня поставили перед фактом: в субботу приезжает вся семья.',
        'I was presented with a fait accompli: the whole family is coming on Saturday.',
      ],
    ],
    [
      ['*fakt* faktem', 'что правда, то правда', 'that’s true enough'],
      ['po *fakcie*', 'задним числом', 'after the fact'],
    ]
  ),
  odpowiedź: page(
    [
      'To, co mówisz albo piszesz, kiedy ktoś o coś pyta.',
      'То, что говорят или пишут на вопрос.',
      'What you say or write when somebody asks you something.',
    ],
    [
      ['dobra *odpowiedź*', 'правильный ответ', 'the right answer'],
      ['czekam na *odpowiedź*', 'жду ответа', 'I’m waiting for an answer'],
      ['w *odpowiedzi* na list', 'в ответ на письмо', 'in reply to the letter'],
      [
        'zaskoczył mnie swoją *odpowiedzią*',
        'он удивил меня своим ответом',
        'his answer surprised me',
      ],
      ['znam wszystkie *odpowiedzi*', 'я знаю все ответы', 'I know all the answers'],
    ],
    [
      [
        '*Odpowiedź* brzmi: nie, nie możemy wziąć trzeciego psa.',
        'Ответ такой: нет, третью собаку мы взять не можем.',
        'The answer is no, we can’t get a third dog.',
      ],
      [
        'Z góry dziękuję za szybką *odpowiedź*.',
        'Заранее благодарю за быстрый ответ.',
        'Thank you in advance for your prompt reply.',
      ],
      [
        '*Odpowiedzią* na pytanie, kto zjadł ciasto, była cisza i okruchy na brodzie.',
        'Ответом на вопрос, кто съел пирог, была тишина и крошки на подбородке.',
        'The answer to who had eaten the cake was silence and crumbs on a chin.',
      ],
    ],
    [
      ['*odpowiedź* na pytanie', 'ответ на вопрос', 'an answer to a question'],
      ['bez *odpowiedzi*', 'без ответа', 'without an answer'],
    ],
    [
      'Ответ на что-то – odpowiedź na и винительный: na pytanie. Odpowiedź женского рода.',
      'An answer to something is odpowiedź na; the noun is feminine.',
    ]
  ),
  rozmowa: page(
    [
      'Kiedy dwie osoby albo więcej mówią do siebie i słuchają.',
      'Когда двое или несколько людей говорят друг с другом и слушают.',
      'When two or more people talk and listen to each other.',
    ],
    [
      ['miła *rozmowa*', 'приятная беседа', 'a pleasant chat'],
      ['temat *rozmowy*', 'тема разговора', 'the topic of conversation'],
      ['przygotować się do *rozmowy*', 'подготовиться к разговору', 'to prepare for a talk'],
      ['po *rozmowie* z szefem', 'после разговора с начальником', 'after talking to the boss'],
      ['koszty *rozmów*', 'стоимость разговоров', 'the cost of calls'],
    ],
    [
      [
        'Jutro mam *rozmowę* o pracę i szukam koszuli bez plamy.',
        'Завтра у меня собеседование, и я ищу рубашку без пятна.',
        'I have a job interview tomorrow and I’m looking for a shirt without a stain.',
      ],
      [
        '*Rozmowy* w windzie są o pogodzie i kończą się na drugim piętrze.',
        'Разговоры в лифте идут о погоде и заканчиваются на третьем этаже.',
        'Lift conversations are about the weather and end on the second floor.',
      ],
      [
        'Ta *rozmowa* może być nagrywana w celu poprawy jakości usług.',
        'Разговор может быть записан в целях повышения качества обслуживания.',
        'This call may be recorded to improve our service.',
      ],
    ],
    [
      ['*rozmowa* kwalifikacyjna', 'собеседование', 'a job interview'],
      ['prowadzić *rozmowę*', 'вести беседу', 'to hold a conversation'],
    ],
    [
      'Собеседование – rozmowa o pracę или rozmowa kwalifikacyjna, отдельного слова нет.',
      'A job interview is rozmowa o pracę or rozmowa kwalifikacyjna.',
    ]
  ),
  zająć: page(
    [
      'Wziąć dla siebie miejsce albo potrzebować czasu. Zajmować się to robić coś.',
      'Взять себе место или потребовать времени. Zajmować się значит чем-то заниматься.',
      'To take a place for yourself or to take time. Zajmować się means to be busy with.',
    ],
    [
      ['*zajmij* mi miejsce', 'займи мне место', 'save me a seat'],
      ['to *zajmie* chwilę', 'это займёт минутку', 'it’ll take a moment'],
      [
        'szafa *zajmuje* pół pokoju',
        'шкаф занимает полкомнаты',
        'the wardrobe takes up half the room',
      ],
      ['*zajęliśmy* trzecie miejsce', 'мы заняли третье место', 'we came third'],
      ['*zajmuję* się dziećmi', 'я присматриваю за детьми', 'I look after the children'],
    ],
    [
      [
        'Ile czasu *zajmuje* dojazd na lotnisko?',
        'Сколько времени занимает дорога до аэропорта?',
        'How long does it take to get to the airport?',
      ],
      [
        'Kot *zajął* moje krzesło i patrzy, jakbym to ja był gościem.',
        'Кот занял мой стул и смотрит так, будто гость тут я.',
        'The cat has taken my chair and looks at me as if I were the guest.',
      ],
      [
        'Proszę się nie martwić, ja się tym *zajmę*.',
        'Не волнуйтесь, я этим займусь.',
        'Don’t worry, I’ll take care of it.',
      ],
    ],
    [
      ['*zająć* miejsce', 'занять место', 'to take a seat'],
      ['*zajmować* się domem', 'заниматься домом', 'to look after the house'],
    ],
    [
      'Заниматься чем-то – zajmować się czymś. Но «заниматься спортом» – uprawiać sport, а «учиться» – uczyć się.',
      'To do a sport is uprawiać sport; zajmować się means to deal with or look after.',
    ]
  ),
  tysiąc: page(
    [
      'Liczba z trzema zerami. Też: bardzo dużo.',
      'Число с тремя нулями. А ещё «очень много».',
      'A number with three zeros. Also, a great many.',
    ],
    [
      ['*tysiąc* złotych', 'тысяча злотых', 'a thousand zlotys'],
      ['pół *tysiąca* złotych', 'пятьсот злотых', 'five hundred zlotys'],
      ['dwa *tysiące* dwudziesty szósty rok', 'две тысячи двадцать шестой год', 'the year 2026'],
      ['pięć *tysięcy* kroków', 'пять тысяч шагов', 'five thousand steps'],
      ['liczyć w *tysiącach*', 'исчислять тысячами', 'to count in thousands'],
    ],
    [
      [
        'Telefon mówi, że zrobiłem dziś dwa *tysiące* kroków, głównie do kuchni.',
        'Телефон говорит, что сегодня я сделал две тысячи шагов, в основном на кухню.',
        'My phone says I’ve done two thousand steps today, mostly to the kitchen.',
      ],
      [
        'Czynsz wynosi ponad dwa *tysiące* miesięcznie.',
        'Аренда стоит больше двух тысяч в месяц.',
        'The rent is over two thousand a month.',
      ],
      [
        'Teodor podał *tysiąc* powodów, żeby nie kupować quada, i kupił rower.',
        'Теодор привёл тысячу причин не покупать квадроцикл и купил велосипед.',
        'Teodor gave a thousand reasons not to buy a quad bike, and bought a bicycle.',
      ],
    ],
    [
      ['*tysiące* ludzi', 'тысячи людей', 'thousands of people'],
      ['*tysiąc* razy', 'тысячу раз', 'a thousand times'],
    ],
    [
      'По-польски tysiąc мужского рода: jeden tysiąc, dwa tysiące, pięć tysięcy.',
      'Unlike the Russian word, tysiąc is masculine: jeden tysiąc.',
    ]
  ),
  zginąć: page(
    [
      'Stracić życie w wypadku albo na wojnie. O rzeczach: przepaść gdzieś.',
      'Потерять жизнь в аварии или на войне. О вещах: куда-то деться.',
      'To lose your life in an accident or a war. Of things: to disappear.',
    ],
    [
      ['*zginął* w czasie wojny', 'он погиб во время войны', 'he was killed in the war'],
      ['*zginęła* mi parasolka', 'у меня пропал зонтик', 'my umbrella has gone missing'],
      ['tu nic nie *ginie*', 'здесь ничего не пропадает', 'nothing gets lost here'],
      ['bez mapy tu *zginiemy*', 'без карты мы тут пропадём', 'we’ll be lost here without a map'],
      ['*giną* całe gatunki', 'исчезают целые виды', 'whole species are dying out'],
    ],
    [
      [
        'W tej bitwie *zginęło* wielu żołnierzy.',
        'В этой битве погибло много солдат.',
        'Many soldiers were killed in that battle.',
      ],
      [
        'W praniu *ginie* zawsze jedna skarpetka, nigdy cała para.',
        'В стирке всегда пропадает один носок и никогда целая пара.',
        'One sock always goes missing in the wash, never the whole pair.',
      ],
      [
        'Spokojnie, bez telewizora nie *zginiesz*, najwyżej porozmawiasz z rodziną.',
        'Спокойно, без телевизора не пропадёшь, в крайнем случае поговоришь с семьёй.',
        'Relax, you won’t perish without the telly; at worst you’ll talk to your family.',
      ],
    ],
    [
      ['*zginąć* w wypadku', 'погибнуть в аварии', 'to die in an accident'],
      ['*zginąć* bez śladu', 'пропасть без следа', 'to vanish without a trace'],
    ],
    [
      'О людях zginąć – это погибнуть: в аварии, на войне. Умереть от болезни или старости – umrzeć.',
      'For people zginąć means a violent death; illness or old age is umrzeć.',
    ]
  ),
  ostatnio: page(
    [
      'Mówisz tak o tym, co się dzieje od niedawna albo co było poprzednim razem.',
      'Про то, что происходит в последнее время или случилось в прошлый раз.',
      'About what has been happening recently, or what happened last time.',
    ],
    [
      [
        '*ostatnio* dużo pracuję',
        'в последнее время я много работаю',
        'I’ve been working a lot lately',
      ],
      [
        'kiedy *ostatnio* byłeś w kinie?',
        'когда последний раз удалось сходить в кино?',
        'when did you last go to the cinema?',
      ],
      [
        '*ostatnio* wszystko drożeje',
        'в последнее время всё дорожает',
        'everything has been getting dearer lately',
      ],
      ['tak jak *ostatnio*', 'как в прошлый раз', 'like last time'],
    ],
    [
      [
        '*Ostatnio* słabo śpię, chyba przez remont za ścianą.',
        'В последнее время я плохо сплю, наверное из-за ремонта за стеной.',
        'I’ve been sleeping badly lately, probably because of the building work next door.',
      ],
      [
        'Dawno się nie widzieliśmy: *ostatnio* miałeś jeszcze brodę.',
        'Давно не виделись: в прошлый раз у тебя ещё была борода.',
        'We haven’t met for ages: last time you still had a beard.',
      ],
      [
        'Karolina *ostatnio* czyta wiadomości tak wesoło, że słuchacze się niepokoją.',
        'Каролина в последнее время читает новости так весело, что слушатели тревожатся.',
        'Lately Karolina has been reading the news so cheerfully that the listeners are worried.',
      ],
    ],
    [
      ['jeszcze *ostatnio*', 'ещё совсем недавно', 'only recently'],
      ['*ostatnio* coraz częściej', 'в последнее время всё чаще', 'more and more often lately'],
    ],
    [
      '«Наконец-то, в конце» – это w końcu или na końcu, а ostatnio значит «недавно, в прошлый раз».',
      'Ostatnio does not mean “lastly”: that is na koniec.',
    ]
  ),
  powrót: page(
    [
      'Kiedy ktoś wraca tam, skąd przyszedł albo wyjechał.',
      'Когда возвращаются туда, откуда уехали или ушли.',
      'Coming back to where you left from.',
    ],
    [
      ['*powrót* do domu', 'возвращение домой', 'the return home'],
      ['data *powrotu*', 'дата возвращения', 'the return date'],
      ['po *powrocie* zadzwonię', 'позвоню, когда вернусь', 'I’ll ring when I get back'],
      ['przed *powrotem* szefa', 'до возвращения начальника', 'before the boss gets back'],
      [
        'wieczorne *powroty* z pracy',
        'вечерняя дорога с работы домой',
        'coming home from work in the evening',
      ],
    ],
    [
      [
        'Przed *powrotem* do domu kupimy chleb i coś na kolację.',
        'Перед тем как вернуться домой, купим хлеба и что-нибудь на ужин.',
        'Before heading home we’ll buy bread and something for supper.',
      ],
      [
        'Po *powrocie* z gór Dzejson przez tydzień schodził po schodach bokiem.',
        'Вернувшись с гор, Джейсон неделю спускался по лестнице боком.',
        'After getting back from the mountains, Dzejson went down stairs sideways for a week.',
      ],
      [
        '*Powrót* z wycieczki planujemy na szóstą, czyli realnie na siódmą.',
        'Вернуться с экскурсии планируем в шесть, то есть на деле в семь.',
        'We plan to be back from the trip at six, so realistically at seven.',
      ],
    ],
    [
      ['z *powrotem*', 'обратно', 'back again'],
      ['*powrót* do zdrowia', 'выздоровление', 'recovery'],
    ],
    [
      'Z powrotem значит «обратно» и пишется раздельно: oddaj to z powrotem. «Возвращаться» – wracać.',
      'Z powrotem simply means “back”.',
    ]
  ),
  lecieć: page(
    [
      'Poruszać się w powietrzu. Potocznie też szybko gdzieś iść albo spadać.',
      'Двигаться по воздуху. В разговоре ещё «бежать» куда-то или падать.',
      'To move through the air. Colloquially also to dash off or to fall.',
    ],
    [
      ['*lecimy* do Włoch', 'мы летим в Италию', 'we’re flying to Italy'],
      ['muszę *lecieć*, pa!', 'мне пора бежать, пока!', 'got to dash, bye!'],
      ['liść *leciał* z drzewa', 'лист падал с дерева', 'a leaf was falling from a tree'],
      ['woda *leci* z kranu', 'вода течёт из крана', 'water is running from the tap'],
      ['jak *leci*?', 'как дела?', 'how’s it going?'],
    ],
    [
      [
        'Samolot *leci* do Krakowa godzinę, a walizka trzy dni.',
        'Самолёт летит до Кракова час, а чемодан – три дня.',
        'The plane takes an hour to Kraków, the suitcase three days.',
      ],
      [
        'Z nosa mi *leci*, chyba się przeziębiłem.',
        'У меня течёт из носа, кажется, я простудился.',
        'My nose is running, I think I’ve caught a cold.',
      ],
      [
        '*Polecę* po mleko, zanim zamkną sklep.',
        'Сбегаю за молоком, пока магазин не закрыли.',
        'I’ll nip out for milk before the shop shuts.',
      ],
    ],
    [
      ['czas *leci*', 'время летит', 'time flies'],
      ['co w kinie *leci*?', 'что идёт в кино?', 'what’s on at the cinema?'],
    ],
    [
      '«Мы летали» (много раз) – lataliśmy, а lecieliśmy – один раз, в один конец, в процессе.',
      'Repeated flying is latać; lecieć is one particular flight.',
    ]
  ),
  gadać: page(
    [
      'Mówić dużo i swobodnie. Słowo potoczne, czasem lekko niegrzeczne.',
      'Много и свободно говорить. Слово разговорное, иногда грубоватое.',
      'To talk a lot and freely. A colloquial word, sometimes a bit rude.',
    ],
    [
      ['nie *gadaj*!', 'да ладно!', 'you don’t say!'],
      ['*gadaliśmy* do północy', 'мы болтали до полуночи', 'we chatted till midnight'],
      ['co ty *gadasz*?', 'что ты несёшь?', 'what are you on about?'],
      ['musimy *pogadać*', 'надо поговорить', 'we need to have a talk'],
      ['oni tylko *gadają*', 'они только болтают', 'they’re all talk'],
    ],
    [
      [
        'Wpadnij w sobotę, *pogadamy* przy herbacie.',
        'Заходи в субботу, поболтаем за чаем.',
        'Drop in on Saturday and we’ll have a chat over tea.',
      ],
      [
        'Dzejson tyle *gada* przy strzyżeniu, że klientka zapomniała, jaką chciała fryzurę.',
        'Джейсон так много болтает за стрижкой, что клиентка забыла, какую хотела причёску.',
        'Dzejson talks so much while cutting hair that his client forgot what style she wanted.',
      ],
      [
        'Nie *gadaj*, tylko trzymaj drabinę.',
        'Хватит болтать, держи стремянку.',
        'Stop chattering and hold the ladder.',
      ],
    ],
    [
      ['*gadać* o niczym', 'болтать ни о чём', 'to chat about nothing'],
      ['*gadać* bzdury', 'нести чушь', 'to talk rubbish'],
    ],
    [
      'Gadać звучит грубее, чем rozmawiać: с начальником лучше так не говорить.',
      'Gadać is informal; with your boss use rozmawiać.',
    ]
  ),
  język: page(
    [
      'System słów, którym ludzie mówią. A także to, co masz w ustach.',
      'То, на чём говорит народ. А ещё то, что у тебя во рту.',
      'The words a people speaks. Also the thing in your mouth.',
    ],
    [
      ['*język* obcy', 'иностранный язык', 'a foreign language'],
      ['nauka *języka*', 'изучение языка', 'language learning'],
      ['ugryźć się w *język*', 'прикусить язык', 'to bite your tongue'],
      ['mówi trzema *językami*', 'он говорит на трёх языках', 'he speaks three languages'],
      ['w wielu *językach*', 'на многих языках', 'in many languages'],
    ],
    [
      [
        'W jakim *języku* mówicie w domu?',
        'На каком языке вы говорите дома?',
        'What language do you speak at home?',
      ],
      [
        'Mam to słowo na końcu *języka*, od wtorku.',
        'Это слово вертится у меня на языке с самого вторника.',
        'I’ve had that word on the tip of my tongue since Tuesday.',
      ],
      [
        'Teodor pisze maile takim urzędowym *językiem*, że nawet urząd prosi o wyjaśnienie.',
        'Теодор пишет письма таким канцелярским языком, что даже ведомство просит разъяснений.',
        'Teodor writes emails in such official language that even the office asks him to explain.',
      ],
    ],
    [
      ['*język* polski', 'польский язык', 'the Polish language'],
      ['trzymać *język* za zębami', 'держать язык за зубами', 'to keep your mouth shut'],
    ],
    [
      '«Говорить на языке» – mówić w języku или просто po polsku. Не «na języku»: это значит «на языке во рту».',
      '“In a language” is w języku, not na języku.',
    ]
  ),
  klasa: page(
    [
      'Grupa uczniów, sala w szkole albo poziom: pierwsza czy druga.',
      'Группа учеников, комната в школе или уровень: первый или второй класс.',
      'A group of pupils, a room at school, or a level such as first class.',
    ],
    [
      [
        'cała *klasa* jedzie na wycieczkę',
        'весь класс едет на экскурсию',
        'the whole class is going on a trip',
      ],
      ['chodzę do ósmej *klasy*', 'я учусь в восьмом классе', 'I’m in the eighth year at school'],
      ['bilet w drugiej *klasie*', 'билет во втором классе', 'a second-class ticket'],
      [
        'pani weszła do *klasy*',
        'учительница вошла в класс',
        'the teacher came into the classroom',
      ],
      ['pokazać *klasę*', 'показать класс', 'to show real class'],
    ],
    [
      [
        'Poproszę bilet do Poznania, druga *klasa*.',
        'Билет до Познани, второй класс, пожалуйста.',
        'A second-class ticket to Poznań, please.',
      ],
      [
        'W naszej *klasie* zawsze ktoś miał chipsy i nigdy się nie dzielił.',
        'У нас в классе всегда у кого-то были чипсы, и он ни с кем не делился.',
        'Somebody in our class always had crisps and never shared.',
      ],
      [
        'Karolina przeprosiła tak elegancko, że od razu widać *klasę*.',
        'Каролина извинилась так изящно, что сразу видно: человек с классом.',
        'Karolina apologised so gracefully that you could see her class at once.',
      ],
    ],
    [
      ['pierwsza *klasa*', 'первый класс', 'first class'],
      ['kolega z *klasy*', 'одноклассник', 'a classmate'],
    ]
  ),
  rodzaj: page(
    [
      'Grupa rzeczy, które mają coś wspólnego. W gramatyce: męski, żeński, nijaki.',
      'Группа вещей с общим признаком. В грамматике это род.',
      'A group of things with something in common. In grammar, gender.',
    ],
    [
      ['różnego *rodzaju* sprzęt', 'разного рода техника', 'equipment of various kinds'],
      ['nowy *rodzaj* sera', 'новый сорт сыра', 'a new kind of cheese'],
      ['z tym *rodzajem* skóry', 'с таким типом кожи', 'with this type of skin'],
      ['trzy *rodzaje* mąki', 'три вида муки', 'three kinds of flour'],
      ['*rodzaj* męski', 'мужской род', 'masculine gender'],
    ],
    [
      [
        'Jaki *rodzaj* muzyki lubisz najbardziej?',
        'Какую музыку ты любишь больше всего?',
        'What kind of music do you like best?',
      ],
      [
        'Profesor wymyślił nowy *rodzaj* porządku: wszystko leży na podłodze alfabetycznie.',
        'Профессор придумал новый вид порядка: всё лежит на полу по алфавиту.',
        'The professor has invented a new kind of tidiness: everything lies on the floor alphabetically.',
      ],
      [
        'To był *rodzaj* przeprosin: przyniósł ciasto i nic nie powiedział.',
        'Это было что-то вроде извинения: он принёс пирог и ничего не сказал.',
        'It was a sort of apology: he brought a cake and said nothing.',
      ],
    ],
    [
      ['coś w tym *rodzaju*', 'что-то вроде этого', 'something like that'],
      ['jedyny w swoim *rodzaju*', 'единственный в своём роде', 'one of a kind'],
    ]
  ),
  pięć: page(
    [
      'Liczba po czterech, a przed sześcioma.',
      'Число после четырёх и перед шестью.',
      'The number after four and before six.',
    ],
    [
      ['*pięć* złotych', 'пять злотых', 'five zlotys'],
      [
        'o *pięciu* minutach nie ma mowy',
        'о пяти минутах и речи нет',
        'five minutes is out of the question',
      ],
      ['z *pięcioma* kluczami', 'с пятью ключами', 'with five keys'],
      ['nie ma *pięciu* stopni', 'нет и пяти градусов', 'it’s not even five degrees'],
      ['było nas *pięciu*', 'нас было пятеро', 'there were five of us'],
    ],
    [
      [
        'Autobus przyjedzie za *pięć* minut, tak przynajmniej twierdzi tablica.',
        'Автобус придёт через пять минут, по крайней мере так уверяет табло.',
        'The bus is due in five minutes, or so the board claims.',
      ],
      [
        'Wstaję *pięć* po siódmej, a wychodzę za pięć ósma.',
        'Я встаю в пять минут восьмого и выхожу без пяти восемь.',
        'I get up at five past seven and leave at five to eight.',
      ],
      [
        'Stąd do przystanku jest tylko *pięć* minut piechotą.',
        'Отсюда до остановки всего пять минут пешком.',
        'It’s only five minutes’ walk from here to the stop.',
      ],
    ],
    [
      ['za *pięć* dwunasta', 'без пяти двенадцать', 'five to twelve'],
      ['*pięć* po szóstej', 'пять минут седьмого', 'five past six'],
    ],
    [
      'После pięć – родительный множественного и глагол в среднем роде: pięć osób przyszło.',
      'After pięć comes the genitive plural and a neuter verb: pięć osób przyszło.',
    ]
  ),
  wczoraj: page(
    ['W dniu przed dzisiejszym.', 'В день перед сегодняшним.', 'On the day before today.'],
    [
      ['*wczoraj* wieczorem', 'вчера вечером', 'last night'],
      ['od *wczoraj*', 'со вчерашнего дня', 'since yesterday'],
      ['nie urodziłem się *wczoraj*', 'я не вчера родился', 'I wasn’t born yesterday'],
      ['*wczoraj* było zimno', 'вчера было холодно', 'it was cold yesterday'],
      ['to chleb z *wczoraj*', 'это вчерашний хлеб', 'it’s yesterday’s bread'],
    ],
    [
      [
        'Czy *wczoraj* padało? Nie wychodziłam z domu.',
        'Вчера шёл дождь? Я не выходила из дома.',
        'Did it rain yesterday? I didn’t go out.',
      ],
      [
        'Profesor wygłosił *wczoraj* wykład, który miał być dopiero w przyszłym tygodniu.',
        'Вчера профессор прочитал лекцию, которая стояла только на следующую неделю.',
        'Yesterday the professor gave a lecture that wasn’t due until next week.',
      ],
      [
        'Zamówiłem to *wczoraj*, więc dziś już nerwowo patrzę przez okno.',
        'Я заказал это вчера, поэтому сегодня уже нервно смотрю в окно.',
        'I ordered it yesterday, so today I’m already watching the window nervously.',
      ],
    ],
    [
      ['*wczoraj* rano', 'вчера утром', 'yesterday morning'],
      ['jeszcze *wczoraj*', 'ещё вчера', 'only yesterday'],
    ]
  ),
  świetnie: page(
    [
      'Bardzo dobrze. Też okrzyk: kiedy coś cieszy albo, ironicznie, kiedy coś się nie uda.',
      'Очень хорошо. Это и радостное восклицание, и горькое «ну отлично».',
      'Very well. Also an exclamation of joy, or a sarcastic “great”.',
    ],
    [
      ['*świetnie* gotujesz', 'ты отлично готовишь', 'you cook brilliantly'],
      ['czuję się *świetnie*', 'чувствую себя прекрасно', 'I feel great'],
      ['*świetnie*, do zobaczenia', 'отлично, до встречи', 'great, see you then'],
      ['*świetnie* się bawiliśmy', 'мы прекрасно повеселились', 'we had a great time'],
      ['no *świetnie*, znowu pada', 'ну отлично, опять дождь', 'oh great, it’s raining again'],
    ],
    [
      [
        'W tej sukience wyglądasz *świetnie*, nawet z metką na plecach.',
        'В этом платье ты выглядишь отлично, даже с биркой на спине.',
        'You look great in that dress, even with the label on your back.',
      ],
      [
        'Pan Rudek *świetnie* słyszy, zwłaszcza to, co nie jest do niego.',
        'Рудек прекрасно слышит, особенно то, что сказано не ему.',
        'Rudek hears perfectly well, especially what isn’t meant for him.',
      ],
      [
        'Znam to miejsce *świetnie*, możemy iść na skróty.',
        'Я отлично знаю это место, можем срезать.',
        'I know this place really well, we can take a short cut.',
      ],
    ],
    [
      ['*świetnie* się składa', 'очень кстати', 'that works out nicely'],
      ['radzisz sobie *świetnie*', 'ты отлично справляешься', 'you’re doing great'],
    ]
  ),
  przeciwko: page(
    [
      'Mówisz, że ktoś czegoś nie chce, walczy z czymś albo gra w drugiej drużynie.',
      'Когда кто-то не согласен, борется с чем-то или играет за другую команду.',
      'Used for being opposed to something, fighting it or playing for the other team.',
    ],
    [
      ['być *przeciwko* czemuś', 'быть против чего-то', 'to be against something'],
      ['nie mam nic *przeciwko*', 'я не возражаю', 'I don’t mind'],
      [
        'gramy *przeciwko* sąsiadom',
        'играем против соседей',
        'we’re playing against the neighbours',
      ],
      ['szczepionka *przeciwko* grypie', 'прививка от гриппа', 'a flu vaccine'],
      [
        'protest *przeciwko* podwyżkom',
        'протест против повышения цен',
        'a protest against price rises',
      ],
    ],
    [
      [
        'Czy ma pan coś *przeciwko* temu, że otworzę okno?',
        'Вы не против, если я открою окно?',
        'Do you mind if I open the window?',
      ],
      [
        'W sobotę nasza drużyna gra *przeciwko* szkole z sąsiedniej wsi.',
        'В субботу наша команда играет против школы из соседней деревни.',
        'On Saturday our team is playing against the school from the next village.',
      ],
      [
        'Dzieci były zgodnie *przeciwko* kąpieli, a potem nie chciały wyjść z wanny.',
        'Дети дружно были против купания, а потом не хотели вылезать из ванны.',
        'The children were united against bath time and then refused to get out of the tub.',
      ],
    ],
    [
      ['*przeciwko* sobie', 'друг против друга', 'against each other'],
      ['nic *przeciwko* temu', 'ничего против этого', 'nothing against it'],
    ],
    [
      'Przeciwko берёт дательный: przeciwko nowym przepisom. «Прививка от гриппа» – przeciw grypie или na grypę, не «od».',
      'Przeciwko takes the dative; a flu vaccine is szczepionka przeciw grypie or na grypę.',
    ]
  ),
};
