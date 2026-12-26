import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'lepiej późno niż wcale': page(
    [
      'Mówisz tak, kiedy coś się spóźniło, ale na szczęście w ogóle jest.',
      'Так говорят, когда что-то сделано с опозданием, но всё-таки сделано.',
      'You say it when something comes late, but at least it comes.',
    ],
    [
      [
        'urodziny miałeś w maju, ale *lepiej późno niż wcale*',
        'день рождения у тебя был в мае, но лучше поздно, чем никогда',
        'your birthday was in May, but better late than never',
      ],
      [
        'w końcu odpisali, *lepiej późno niż wcale*',
        'они наконец ответили: лучше поздно, чем никогда',
        'they’ve finally written back, better late than never',
      ],
      [
        'prawo jazdy po sześćdziesiątce? *lepiej późno niż wcale*',
        'права после шестидесяти? лучше поздно, чем никогда',
        'a driving licence after sixty? better late than never',
      ],
      [
        'przepraszam za zwłokę, ale *lepiej późno niż wcale*',
        'извините за задержку, но лучше поздно, чем никогда',
        'sorry for the delay, but better late than never',
      ],
    ],
    [
      [
        'Zapisałem się na kurs polskiego dopiero po roku, ale *lepiej późno niż wcale*.',
        'Я записался на курсы польского только через год, но лучше поздно, чем никогда.',
        'I only signed up for a Polish course after a year, but better late than never.',
      ],
      [
        'Kartka świąteczna doszła w marcu. *Lepiej późno niż wcale*, a na następne święta będzie jak znalazł.',
        'Рождественская открытка дошла в марте. Лучше поздно, чем никогда, а к следующему Рождеству будет в самый раз.',
        'The Christmas card arrived in March. Better late than never, and it’ll be just right for next Christmas.',
      ],
      [
        'Hydraulik przyszedł w poniedziałek, zgodnie z umową, tylko miesiąc później. *Lepiej późno niż wcale*.',
        'Сантехник пришёл в понедельник, как и договаривались, только месяцем позже. Лучше поздно, чем никогда.',
        'The plumber came on Monday, as agreed, only a month later. Better late than never.',
      ],
    ],
    [
      [
        'jak to mówią, *lepiej późno niż wcale*',
        'как говорится, лучше поздно, чем никогда',
        'as they say, better late than never',
      ],
      [
        '*lepiej późno niż wcale*, prawda?',
        'лучше поздно, чем никогда, правда?',
        'better late than never, right?',
      ],
    ],
    [
      'Дословно «лучше поздно, чем вовсе»: wcale – это «вовсе, совсем». Запятая перед niż здесь не нужна.',
      'Literally “better late than not at all”: wcale means “at all”. And there’s no comma before niż here.',
    ]
  ),
  'bez pracy nie ma kołaczy': page(
    [
      'Kto chce coś osiągnąć, musi się najpierw postarać.',
      'Чтобы что-то получить, надо сначала потрудиться.',
      'If you want something good, you have to work for it first.',
    ],
    [
      [
        'jeszcze dziesięć zadań, *bez pracy nie ma kołaczy*',
        'ещё десять заданий: без труда не вытащишь и рыбку из пруда',
        'ten more exercises: no pain, no gain',
      ],
      [
        'wszystko mnie boli po treningu, ale *bez pracy nie ma kołaczy*',
        'после тренировки всё болит, но без труда не вытащишь и рыбку из пруда',
        'I ache all over after training, but no pain, no gain',
      ],
      [
        'dziadek zawsze powtarzał: *bez pracy nie ma kołaczy*',
        'дедушка всегда повторял: без труда не вытащишь и рыбку из пруда',
        'Grandad always used to say: no pain, no gain',
      ],
      [
        'nie marudź, tylko kop, *bez pracy nie ma kołaczy*',
        'не ной, а копай: без труда не вытащишь и рыбку из пруда',
        'stop moaning and dig: no pain, no gain',
      ],
    ],
    [
      [
        'Uczyła się całe wakacje i zdała poprawkę na piątkę. *Bez pracy nie ma kołaczy*.',
        'Она занималась всё лето и пересдала экзамен на пятёрку. Без труда не вытащишь и рыбку из пруда.',
        'She studied all summer and got top marks in her resit. No pain, no gain.',
      ],
      [
        'Szarlotka wstaje o czwartej i miesi ciasto. *Bez pracy nie ma kołaczy*, u niej nawet dosłownie.',
        'Шарлотка встаёт в четыре и месит тесто. Без труда нет и калачей – у неё даже буквально.',
        'Szarlotka gets up at four to knead the dough. No work, no cakes – in her case, literally.',
      ],
      [
        'Podlewałem truskawki całą wiosnę. *Bez pracy nie ma kołaczy*, chociaż w sklepie były po osiem złotych.',
        'Я всю весну поливал клубнику. Без труда не вытащишь и рыбку из пруда, хотя в магазине она была по восемь злотых.',
        'I watered the strawberries all spring. No pain, no gain, although the shop had them for eight zlotys.',
      ],
    ],
    [
      [
        'stara prawda: *bez pracy nie ma kołaczy*',
        'старая истина: без труда не вытащишь и рыбку из пруда',
        'an old truth: no pain, no gain',
      ],
      [
        '*bez pracy nie ma kołaczy*, więc do roboty',
        'без труда не вытащишь и рыбку из пруда, так что за дело',
        'no pain, no gain, so let’s get to work',
      ],
    ],
    [
      'Дословно «без работы не бывает калачей». Kołacz – круглый праздничный пирог, раньше его пекли на свадьбу.',
      'Literally “without work there are no kołacze”. A kołacz is a round festive cake, once baked for weddings.',
    ]
  ),
  'gdzie kucharek sześć, tam nie ma co jeść': page(
    [
      'Kiedy jedną rzecz robi zbyt wiele osób, nikt nie robi jej dobrze.',
      'Когда за одно дело берутся слишком многие, хорошо его не делает никто.',
      'When too many people do one job, nobody does it properly.',
    ],
    [
      [
        'zróbmy to we dwoje, bo *gdzie kucharek sześć, tam nie ma co jeść*',
        'давай сделаем это вдвоём, а то у семи нянек дитя без глазу',
        'let’s do it just the two of us: too many cooks spoil the broth',
      ],
      [
        'nie wtrącaj się, *gdzie kucharek sześć, tam nie ma co jeść*',
        'не вмешивайся: у семи нянек дитя без глазу',
        'stay out of it: too many cooks spoil the broth',
      ],
      [
        'ośmiu szefów i ani jednej decyzji, *gdzie kucharek sześć, tam nie ma co jeść*',
        'восемь начальников и ни одного решения: у семи нянек дитя без глазу',
        'eight bosses and no decision: too many cooks spoil the broth',
      ],
      ['no tak, *gdzie kucharek sześć*…', 'ну да, у семи нянек…', 'well yes, too many cooks…'],
    ],
    [
      [
        'Niech jedna osoba odpowiada za całość, bo *gdzie kucharek sześć, tam nie ma co jeść*.',
        'Пусть за всё отвечает один человек, а то у семи нянек дитя без глазу.',
        'Let one person be in charge of the whole thing, because too many cooks spoil the broth.',
      ],
      [
        'Szafę składało czterech kolegów, a drzwi są w środku. *Gdzie kucharek sześć, tam nie ma co jeść*.',
        'Шкаф собирали четыре приятеля, и дверцы теперь внутри. У семи нянек дитя без глазу.',
        'Four friends put the wardrobe together, and the doors are on the inside. Too many cooks spoil the broth.',
      ],
      [
        'Zebranie trwało trzy godziny, bo każdy zmieniał jedno słowo. *Gdzie kucharek sześć, tam nie ma co jeść*.',
        'Собрание длилось три часа, потому что каждый менял по одному слову. У семи нянек дитя без глазу.',
        'The meeting took three hours because everybody changed one word. Too many cooks spoil the broth.',
      ],
    ],
    [
      [
        'klasyka: *gdzie kucharek sześć, tam nie ma co jeść*',
        'классика: у семи нянек дитя без глазу',
        'a classic case of too many cooks',
      ],
      [
        'no właśnie, *gdzie kucharek sześć*…',
        'вот именно, у семи нянек…',
        'exactly, too many cooks…',
      ],
    ],
    [
      'Дословно «где шесть кухарок, там нечего есть». Часто хватает первой половины, остальное все знают.',
      'Literally “where there are six cooks, there’s nothing to eat”. The first half is often enough, everybody knows the rest.',
    ]
  ),
  'nie chwal dnia przed zachodem słońca': page(
    [
      'Nie ciesz się za wcześnie, bo wszystko może się jeszcze zmienić.',
      'Не радуйся раньше времени: всё ещё может измениться.',
      'Don’t celebrate too early, because things can still change.',
    ],
    [
      [
        'na razie idzie dobrze, ale *nie chwal dnia przed zachodem słońca*',
        'пока всё идёт хорошо, но не говори гоп, пока не перепрыгнешь',
        'it’s going well so far, but don’t count your chickens before they hatch',
      ],
      [
        'wyniki będą jutro, więc *nie chwal dnia przed zachodem słońca*',
        'результаты будут завтра, так что не говори гоп, пока не перепрыгнешь',
        'the results are out tomorrow, so don’t count your chickens before they hatch',
      ],
      [
        'ciasto jest jeszcze w piekarniku, *nie chwal dnia przed zachodem słońca*',
        'пирог ещё в духовке: не говори гоп, пока не перепрыгнешь',
        'the cake is still in the oven, so don’t count your chickens before they hatch',
      ],
      [
        'to jeszcze nie koniec, *nie chwal dnia*',
        'это ещё не конец, не говори гоп',
        'it isn’t over yet, so don’t count your chickens',
      ],
    ],
    [
      [
        'Bank prawie się zgodził, ale *nie chwal dnia przed zachodem słońca*.',
        'Банк почти согласился, но не говори гоп, пока не перепрыгнешь.',
        'The bank has almost said yes, but don’t count your chickens before they hatch.',
      ],
      [
        'Suflet pięknie urósł, ale *nie chwal dnia przed zachodem słońca*. Na stole był już płaski.',
        'Суфле прекрасно поднялось, но не говори гоп, пока не перепрыгнешь. На столе оно было уже плоским.',
        'The soufflé rose beautifully, but don’t count your chickens before they hatch. By the time it reached the table it was flat.',
      ],
      [
        'Teodor skończył remont przed terminem, ale *nie chwal dnia przed zachodem słońca*. Rano zaczął kapać kran.',
        'Теодор закончил ремонт раньше срока, но не говори гоп, пока не перепрыгнешь. Утром закапал кран.',
        'Teodor finished the renovation ahead of time, but don’t count your chickens before they hatch. In the morning a tap began to drip.',
      ],
    ],
    [
      [
        'lepiej *nie chwal dnia przed zachodem słońca*',
        'лучше не говори гоп, пока не перепрыгнешь',
        'better not count your chickens before they hatch',
      ],
      [
        'spokojnie, *nie chwal dnia przed zachodem słońca*',
        'спокойно, не говори гоп, пока не перепрыгнешь',
        'easy now, don’t count your chickens before they hatch',
      ],
    ],
    [
      'Дословно «не хвали день до захода солнца». Про «гоп» поляки тоже говорят: nie mów hop, póki nie przeskoczysz.',
      'Literally “don’t praise the day before sunset”. Poles also say nie mów hop, póki nie przeskoczysz: don’t say “hop” before you’ve jumped.',
    ]
  ),
  'nie wszystko złoto, co się świeci': page(
    [
      'Coś może pięknie wyglądać i wcale nie być dobre.',
      'Красивый вид ещё не значит, что вещь хорошая.',
      'Something may look lovely and still not be any good.',
    ],
    [
      [
        'ładna strona, ale *nie wszystko złoto, co się świeci*',
        'сайт красивый, но не всё то золото, что блестит',
        'it’s a pretty website, but all that glitters is not gold',
      ],
      [
        'najpierw przeczytaj opinie, *nie wszystko złoto, co się świeci*',
        'сначала почитай отзывы: не всё то золото, что блестит',
        'read the reviews first: all that glitters is not gold',
      ],
      [
        'uważaj na takie okazje, *nie wszystko złoto, co się świeci*',
        'осторожнее с такими предложениями: не всё то золото, что блестит',
        'be careful with bargains like that: all that glitters is not gold',
      ],
      [
        'markowa torebka za dychę? *nie wszystko złoto, co się świeci*',
        'фирменная сумка за десятку? не всё то золото, что блестит',
        'a designer bag for a tenner? all that glitters is not gold',
      ],
    ],
    [
      [
        'Zanim kupisz to mieszkanie, obejrzyj piwnicę, bo *nie wszystko złoto, co się świeci*.',
        'Прежде чем покупать эту квартиру, осмотри подвал: не всё то золото, что блестит.',
        'Before you buy that flat, have a look at the cellar, because all that glitters is not gold.',
      ],
      [
        'Restauracja miała kryształowe żyrandole i zimne ziemniaki. *Nie wszystko złoto, co się świeci*.',
        'В ресторане были хрустальные люстры и холодная картошка. Не всё то золото, что блестит.',
        'The restaurant had crystal chandeliers and cold potatoes. All that glitters is not gold.',
      ],
      [
        'Karolina dostała ofertę pracy z pięknym biurem i bez pensji. *Nie wszystko złoto, co się świeci*.',
        'Каролине предложили работу с красивым офисом и без зарплаты. Не всё то золото, что блестит.',
        'Karolina was offered a job with a beautiful office and no salary. All that glitters is not gold.',
      ],
    ],
    [
      [
        'pamiętaj, że *nie wszystko złoto, co się świeci*',
        'помни: не всё то золото, что блестит',
        'remember that all that glitters is not gold',
      ],
      [
        'jak to w reklamie, *nie wszystko złoto, co się świeci*',
        'как всегда в рекламе, не всё то золото, что блестит',
        'that’s advertising for you: all that glitters is not gold',
      ],
    ],
    [
      'Дословно «не всё золото, что светится»: świecić się – это и «блестеть», и «гореть» о лампе.',
      'Literally “not everything that shines is gold”. Świecić się is what gold does, and what a lamp does when it’s on.',
    ]
  ),
  'kto pyta, nie błądzi': page(
    [
      'Lepiej zapytać, niż zgadywać i się pomylić.',
      'Лучше спросить, чем действовать наугад.',
      'It’s better to ask than to guess and get it wrong.',
    ],
    [
      [
        'śmiało, *kto pyta, nie błądzi*',
        'смелее: язык до Киева доведёт',
        'go ahead, it never hurts to ask',
      ],
      [
        'zapytaj konduktora, *kto pyta, nie błądzi*',
        'спроси у проводника: язык до Киева доведёт',
        'ask the conductor, it never hurts to ask',
      ],
      [
        'wolę zadzwonić do urzędu, *kto pyta, nie błądzi*',
        'лучше позвоню в ведомство: язык до Киева доведёт',
        'I’d rather ring the office, it never hurts to ask',
      ],
      [
        'nie wstydź się, *kto pyta, nie błądzi*',
        'не стесняйся: язык до Киева доведёт',
        'don’t be shy, it never hurts to ask',
      ],
    ],
    [
      [
        'Jeśli czegoś nie rozumiesz, podnieś rękę. *Kto pyta, nie błądzi*.',
        'Если что-то непонятно, подними руку. За спрос денег не берут.',
        'If you don’t understand something, put your hand up. It never hurts to ask.',
      ],
      [
        'Turysta zapytał babcię o muzeum i został u niej na obiad. *Kto pyta, nie błądzi*.',
        'Турист спросил у бабушки, где музей, и остался у неё на обед. Язык до Киева доведёт.',
        'A tourist asked my grandma the way to the museum and stayed for lunch. It never hurts to ask.',
      ],
      [
        'Pan profesor zapytał o drogę do własnego gabinetu. *Kto pyta, nie błądzi*.',
        'Профессор спросил дорогу к собственному кабинету. Язык до Киева доведёт.',
        'The professor asked the way to his own office. It never hurts to ask.',
      ],
    ],
    [
      [
        'w myśl zasady „*kto pyta, nie błądzi*”',
        'по принципу «язык до Киева доведёт»',
        'on the principle that it never hurts to ask',
      ],
      [
        'podobno *kto pyta, nie błądzi*',
        'говорят, язык до Киева доведёт',
        'they say it never hurts to ask',
      ],
    ],
    [
      'Дословно «кто спрашивает, тот не плутает». Błądzić – ещё и «ошибаться», поэтому говорят так не только о дороге.',
      'Literally “whoever asks doesn’t go astray”. Błądzić is to lose your way and also to be wrong, so it isn’t only about directions.',
    ]
  ),
  'apetyt rośnie w miarę jedzenia': page(
    [
      'Im więcej mamy, tym więcej chcemy.',
      'Чем больше получаешь, тем больше хочется.',
      'Once you get something, you start wanting more.',
    ],
    [
      [
        'miał być jeden odcinek, ale *apetyt rośnie w miarę jedzenia*',
        'собирались посмотреть одну серию, но аппетит приходит во время еды',
        'it was going to be one episode, but the more you have, the more you want',
      ],
      [
        'wygrali raz i już chcą puchar, *apetyt rośnie w miarę jedzenia*',
        'разок выиграли и уже хотят кубок: аппетит приходит во время еды',
        'they’ve won once and now they want the cup: the more you have, the more you want',
      ],
      [
        'najpierw rower, potem drugi rower, *apetyt rośnie w miarę jedzenia*',
        'сначала велосипед, потом второй: аппетит приходит во время еды',
        'first one bike, then another: the more you have, the more you want',
      ],
      [
        'po pierwszej podwyżce chce drugiej, *apetyt rośnie w miarę jedzenia*',
        'после первой прибавки он хочет вторую: аппетит приходит во время еды',
        'after one pay rise he wants a second: the more you have, the more you want',
      ],
    ],
    [
      [
        'Najpierw chciałam tylko zdać egzamin, teraz chcę mówić bez błędów. *Apetyt rośnie w miarę jedzenia*.',
        'Сначала я хотела только сдать экзамен, теперь хочу говорить без ошибок. Аппетит приходит во время еды.',
        'At first I only wanted to pass the exam, now I want to speak without mistakes. The more you have, the more you want.',
      ],
      [
        'Dzejson kupił do salonu jedno lustro, potem jeszcze sześć. *Apetyt rośnie w miarę jedzenia*.',
        'Джейсон купил в салон одно зеркало, потом ещё шесть. Аппетит приходит во время еды.',
        'Dzejson bought one mirror for the salon, then six more. The more you have, the more you want.',
      ],
      [
        'Firma otworzyła jeden sklep, a za rok planuje dziesięć. *Apetyt rośnie w miarę jedzenia*.',
        'Фирма открыла один магазин, а через год планирует десять. Аппетит приходит во время еды.',
        'The company opened one shop and is planning ten within a year. The more you have, the more you want.',
      ],
    ],
    [
      [
        'no i *apetyt rośnie w miarę jedzenia*',
        'ну вот, аппетит приходит во время еды',
        'and of course, the more you have, the more you want',
      ],
      [
        '*apetyt rośnie w miarę jedzenia*, także na sukces',
        'аппетит приходит во время еды, и на успех тоже',
        'the more you have, the more you want, success included',
      ],
    ],
    [
      'Дословно «аппетит растёт по мере еды». Обычно это о том, кому хочется всё больше, а не о деле, которое понравилось не сразу.',
      'Literally “appetite grows as you eat”. It’s about wanting more and more, and seldom about food.',
    ]
  ),
  'co nagle, to po diable': page(
    [
      'Kiedy robisz coś w pośpiechu, łatwo to zepsuć.',
      'Сделанное в спешке обычно выходит плохо.',
      'Things done in a hurry usually go wrong.',
    ],
    [
      [
        'nie spiesz się z podpisem, *co nagle, to po diable*',
        'не торопись подписывать: поспешишь – людей насмешишь',
        'don’t rush to sign: haste makes waste',
      ],
      [
        'zdecyduj jutro, *co nagle, to po diable*',
        'реши завтра: поспешишь – людей насмешишь',
        'decide tomorrow: haste makes waste',
      ],
      [
        'powoli, *co nagle, to po diable*',
        'не спеши: поспешишь – людей насмешишь',
        'slow down: haste makes waste',
      ],
      [
        'malowali w deszczu, no i *co nagle, to po diable*',
        'красили под дождём, вот и вышло: поспешишь – людей насмешишь',
        'they painted it in the rain, and there you are: haste makes waste',
      ],
    ],
    [
      [
        'Przeczytaj umowę jeszcze raz, zanim ją podpiszesz. *Co nagle, to po diable*.',
        'Прочитай договор ещё раз, прежде чем подписывать. Поспешишь – людей насмешишь.',
        'Read the contract again before you sign it. Haste makes waste.',
      ],
      [
        'Skróciłem zasłony bez mierzenia i teraz pasują do domku dla lalek. *Co nagle, to po diable*.',
        'Я укоротил шторы, не измерив, и теперь они подходят для кукольного домика. Поспешишь – людей насмешишь.',
        'I shortened the curtains without measuring, and now they fit a doll’s house. Haste makes waste.',
      ],
      [
        'Goście mieli być o szóstej, więc tort robiłam w godzinę. *Co nagle, to po diable*: jedliśmy go łyżkami.',
        'Гости должны были прийти в шесть, и торт я делала за час. Поспешишь – людей насмешишь: ели мы его ложками.',
        'The guests were due at six, so I made the cake in an hour. Haste makes waste: we ate it with spoons.',
      ],
    ],
    [
      [
        'po co ten pośpiech, *co nagle, to po diable*',
        'к чему эта спешка: поспешишь – людей насмешишь',
        'why the rush, haste makes waste',
      ],
      [
        'babcia mówi, że *co nagle, to po diable*',
        'бабушка говорит: поспешишь – людей насмешишь',
        'Grandma says haste makes waste',
      ],
    ],
    [
      'Дословно «что внезапно, то от чёрта». Nagle – «внезапно, вдруг», а не «нагло»: «нагло» – это bezczelnie.',
      'Literally “what is sudden is the devil’s work”. On its own nagle means “suddenly”: nagle zgasło światło, suddenly the light went out.',
    ]
  ),
  'prawdziwych przyjaciół poznaje się w biedzie': page(
    [
      'Kiedy masz kłopoty, widzisz, kto ci naprawdę pomoże.',
      'Когда становится трудно, видно, кто друг на самом деле.',
      'When times are hard, you see who your friends really are.',
    ],
    [
      [
        'pożyczyła mi na czynsz, *prawdziwych przyjaciół poznaje się w biedzie*',
        'она одолжила мне на оплату квартиры: друзья познаются в беде',
        'she lent me the rent money: a friend in need is a friend indeed',
      ],
      [
        'nikt nie oddzwonił, *prawdziwych przyjaciół poznaje się w biedzie*',
        'никто не перезвонил: друзья познаются в беде',
        'nobody rang back: that’s when you see who your friends are',
      ],
      [
        'dziękuję, że jesteś, *prawdziwych przyjaciół poznaje się w biedzie*',
        'спасибо, что ты рядом: друзья познаются в беде',
        'thank you for being here: a friend in need is a friend indeed',
      ],
      [
        'po przeprowadzce wiem, że *prawdziwych przyjaciół poznaje się w biedzie*',
        'после переезда я знаю: друзья познаются в беде',
        'after moving house I know that a friend in need is a friend indeed',
      ],
    ],
    [
      [
        'Kiedy leżałam w szpitalu, odwiedzała mnie codziennie. *Prawdziwych przyjaciół poznaje się w biedzie*.',
        'Когда я лежала в больнице, она навещала меня каждый день. Друзья познаются в беде.',
        'When I was in hospital, she visited me every day. A friend in need is a friend indeed.',
      ],
      [
        'Dzejson odwiózł mnie na lotnisko o czwartej rano, i to w szlafroku. *Prawdziwych przyjaciół poznaje się w biedzie*.',
        'Джейсон отвёз меня в аэропорт в четыре утра, причём в халате. Друзья познаются в беде.',
        'Dzejson drove me to the airport at four in the morning, in his dressing gown. A friend in need is a friend indeed.',
      ],
      [
        'W poniedziałek koleżanka oddała mi ostatnią kawę w biurze. *Prawdziwych przyjaciół poznaje się w biedzie*.',
        'В понедельник коллега отдала мне последний кофе в офисе. Друзья познаются в беде.',
        'On Monday a colleague gave me the last coffee in the office. A friend in need is a friend indeed.',
      ],
    ],
    [
      [
        'mówi się, że *prawdziwych przyjaciół poznaje się w biedzie*',
        'говорят, друзья познаются в беде',
        'they say a friend in need is a friend indeed',
      ],
      [
        'teraz widzę, że *prawdziwych przyjaciół poznaje się w biedzie*',
        'теперь я вижу: друзья познаются в беде',
        'now I can see that a friend in need is a friend indeed',
      ],
    ],
    [
      'Дословно «настоящих друзей узнают в беде». Само по себе слово bieda – чаще «бедность, нужда».',
      'Literally “you get to know true friends in hard times”. On its own bieda usually means poverty.',
    ]
  ),
  'wszędzie dobrze, ale w domu najlepiej': page(
    [
      'Podróże są miłe, ale najlepiej czujemy się u siebie.',
      'Путешествовать приятно, но у себя лучше всего.',
      'Travelling is nice, but home is where you feel best.',
    ],
    [
      [
        'nareszcie własne łóżko, *wszędzie dobrze, ale w domu najlepiej*',
        'наконец-то своя кровать: в гостях хорошо, а дома лучше',
        'my own bed at last: there’s no place like home',
      ],
      [
        'wracamy dzień wcześniej, *wszędzie dobrze, ale w domu najlepiej*',
        'возвращаемся на день раньше: в гостях хорошо, а дома лучше',
        'we’re coming back a day early: there’s no place like home',
      ],
      [
        'po delegacji wiem jedno: *wszędzie dobrze, ale w domu najlepiej*',
        'после командировки я знаю одно: в гостях хорошо, а дома лучше',
        'after a business trip I know one thing: there’s no place like home',
      ],
      [
        '*wszędzie dobrze, ale w domu najlepiej*, nawet w czasie remontu',
        'в гостях хорошо, а дома лучше, даже во время ремонта',
        'there’s no place like home, even in the middle of a renovation',
      ],
    ],
    [
      [
        'Miło było was odwiedzić, ale czas wracać. *Wszędzie dobrze, ale w domu najlepiej*.',
        'Приятно было вас навестить, но пора возвращаться. В гостях хорошо, а дома лучше.',
        'It was lovely to visit you, but it’s time to go back. There’s no place like home.',
      ],
      [
        'Pan Rudek wytrzymał nad morzem jeden dzień, bo mewy krzyczały. *Wszędzie dobrze, ale w domu najlepiej*.',
        'Рудек выдержал на море один день: чайки кричали. В гостях хорошо, а дома лучше.',
        'Rudek lasted one day at the seaside, because the gulls were screaming. There’s no place like home.',
      ],
      [
        'Po tygodniu pod namiotem przywitałem prysznic jak przyjaciela. *Wszędzie dobrze, ale w domu najlepiej*.',
        'После недели в палатке я встретил душ как старого друга. В гостях хорошо, а дома лучше.',
        'After a week in a tent I greeted the shower like an old friend. There’s no place like home.',
      ],
    ],
    [
      [
        'co tu dużo mówić, *wszędzie dobrze, ale w domu najlepiej*',
        'что тут говорить, в гостях хорошо, а дома лучше',
        'what can I say, there’s no place like home',
      ],
      [
        'znowu u siebie, *wszędzie dobrze, ale w domu najlepiej*',
        'снова у себя: в гостях хорошо, а дома лучше',
        'home again: there’s no place like it',
      ],
    ],
    [
      'Дословно «везде хорошо, но дома лучше всего». «Дома» – w domu, а «домой» – do domu: wracam do domu.',
      'Literally “it’s good everywhere, but best at home”. W domu is “at home”, do domu is “home” with a verb of going: wracam do domu.',
    ]
  ),
  'jak sobie pościelesz, tak się wyśpisz': page(
    [
      'Jaką decyzję podejmiesz, takie będą jej skutki, dobre albo złe.',
      'Какое решение примешь, такие будут и последствия, хорошие или плохие.',
      'Whatever you choose, you’re the one who will live with it, for better or worse.',
    ],
    [
      [
        'trzeba było rezerwować wcześniej, *jak sobie pościelesz, tak się wyśpisz*',
        'надо было бронировать раньше: как постелешь, так и поспишь',
        'you should have booked earlier: you’ve made your bed, now lie in it',
      ],
      [
        'to twój wybór, *jak sobie pościelesz, tak się wyśpisz*',
        'это твой выбор: как постелешь, так и поспишь',
        'it’s your choice, and you’ll have to live with it',
      ],
      [
        'nikt ich nie zmuszał, *jak sobie pościelesz, tak się wyśpisz*',
        'никто их не заставлял: как постелешь, так и поспишь',
        'nobody forced them: they’ve made their bed, now they must lie in it',
      ],
      [
        'na początku ustal zasady, bo *jak sobie pościelesz, tak się wyśpisz*',
        'сразу договорись о правилах: как постелешь, так и поспишь',
        'set the rules from the start, because as you make your bed, so you must lie in it',
      ],
    ],
    [
      [
        'Nie zrobił kopii i stracił wszystkie zdjęcia. *Jak sobie pościelesz, tak się wyśpisz*.',
        'Он не сделал копию и потерял все фотографии. Как постелешь, так и поспишь.',
        'He didn’t make a backup and lost all his photos. You’ve made your bed, now lie in it.',
      ],
      [
        'Kolega sam zapisał się na siłownię na szóstą rano. *Jak sobie pościelesz, tak się wyśpisz*, czyli krótko.',
        'Приятель сам записался в спортзал на шесть утра. Как постелешь, так и поспишь, то есть недолго.',
        'My friend signed himself up for the gym at six in the morning. As you make your bed, so you must lie in it, and not for long.',
      ],
      [
        'Zostawiliśmy wszystko na ostatni dzień, więc pakujemy się do rana. *Jak sobie pościelesz, tak się wyśpisz*.',
        'Мы оставили всё на последний день и теперь собираемся до утра. Как постелешь, так и поспишь.',
        'We left everything until the last day, so we’ll be packing till morning. We’ve made our bed, now we must lie in it.',
      ],
    ],
    [
      [
        'niestety, *jak sobie pościelesz, tak się wyśpisz*',
        'увы, как постелешь, так и поспишь',
        'I’m afraid you’ve made your bed, now lie in it',
      ],
      [
        'cóż, *jak sobie pościelesz, tak się wyśpisz*',
        'что ж, как постелешь, так и поспишь',
        'well, you’ve made your bed, now lie in it',
      ],
    ],
    [
      'Дословно «как себе постелешь, так и выспишься». Обычно это упрёк или предупреждение, утешить так не получится.',
      'Literally “the way you make your bed is the way you’ll sleep”. It’s mostly a reproach or a warning, so don’t say it to comfort anybody.',
    ]
  ),
  'co kraj, to obyczaj': page(
    [
      'W różnych krajach ludzie robią to samo inaczej.',
      'В разных странах живут по-разному, и удивляться этому не стоит.',
      'People do things differently in different places, so don’t be surprised.',
    ],
    [
      [
        'obiad o trzeciej? *co kraj, to obyczaj*',
        'обед в три часа? в каждой стране свои обычаи',
        'lunch at three? every country has its own customs',
      ],
      [
        'nie dziw się, *co kraj, to obyczaj*',
        'не удивляйся: в каждой стране свои обычаи',
        'don’t be surprised, every country has its own customs',
      ],
      [
        'u nas prezenty są w Wigilię, u was w Nowy Rok, *co kraj, to obyczaj*',
        'у нас подарки дарят в сочельник, у вас на Новый год: в каждой стране свои обычаи',
        'we get our presents on Christmas Eve, you get yours at New Year: every country has its own customs',
      ],
      [
        'tu imieniny są ważne, *co kraj, to obyczaj*',
        'здесь важны именины: в каждой стране свои обычаи',
        'name days matter here: every country has its own customs',
      ],
    ],
    [
      [
        'Tutaj w niedzielę większość sklepów jest zamknięta. *Co kraj, to obyczaj*.',
        'Здесь по воскресеньям большинство магазинов закрыто. В каждой стране свои обычаи.',
        'Most shops here are closed on Sundays. Every country has its own customs.',
      ],
      [
        'Podziękowałem za dokładkę i dostałem dwie. *Co kraj, to obyczaj*.',
        'Я отказался от добавки и получил две. В каждой стране свои обычаи.',
        'I said no to a second helping and got two. Every country has its own customs.',
      ],
      [
        'Na wyjeździe Karolina witała się trzema całusami, w domu podaje rękę. *Co kraj, to obyczaj*.',
        'В поездке Каролина здоровалась тремя поцелуями, а дома подаёт руку. В каждой стране свои обычаи.',
        'On her trip Karolina greeted people with three kisses, at home she shakes hands. Every country has its own customs.',
      ],
    ],
    [
      [
        'no cóż, *co kraj, to obyczaj*',
        'ну что ж, в каждой стране свои обычаи',
        'oh well, every country has its own customs',
      ],
      [
        'jak widać, *co kraj, to obyczaj*',
        'как видно, в каждой стране свои обычаи',
        'as you can see, every country has its own customs',
      ],
    ],
    [
      'Дословно «что ни страна, то обычай»: построено так же, как «что ни город, то норов».',
      'Literally “every country, its custom”. The pattern co …, to … works elsewhere too: co rok, to nowe przepisy, every year new rules.',
    ]
  ),
  'pierwsze koty za płoty': page(
    [
      'Pierwsza próba rzadko się udaje. Ważne, że mamy ją za sobą.',
      'Первая попытка редко удаётся. Главное, что она уже позади.',
      'The first attempt seldom goes well. What matters is that it’s behind you.',
    ],
    [
      [
        'nie przejmuj się, *pierwsze koty za płoty*',
        'не переживай: первый блин комом',
        'don’t worry, the first go is always the hardest',
      ],
      [
        'zupa trochę słona, ale *pierwsze koty za płoty*',
        'суп немного солёный, но первый блин комом',
        'the soup is a bit salty, but the first go is always the hardest',
      ],
      [
        'pierwszy dzień w pracy za mną, *pierwsze koty za płoty*',
        'первый день на работе позади, дальше будет легче',
        'my first day at work is over, and that’s the hardest part done',
      ],
      [
        'strona zawiesiła się dwa razy, *pierwsze koty za płoty*',
        'сайт завис дважды: первый блин комом',
        'the website crashed twice, but the first go is always the hardest',
      ],
    ],
    [
      [
        'Na pierwszej rozmowie kwalifikacyjnej bardzo się denerwowałem. *Pierwsze koty za płoty*, następna będzie lepsza.',
        'На первом собеседовании я очень волновался. Первый блин комом, следующее пройдёт лучше.',
        'I was very nervous at my first job interview. The first go is always the hardest, the next one will be better.',
      ],
      [
        'Bociana nagrała pierwszy film i zapomniała włączyć dźwięk. *Pierwsze koty za płoty*.',
        'Бочана записала первое видео и забыла включить звук. Первый блин комом.',
        'Bociana recorded her first video and forgot to turn the sound on. The first go is always the hardest.',
      ],
      [
        'Pierwszy mecz przegraliśmy zero do dziewięciu. *Pierwsze koty za płoty*, w drugim było już tylko osiem.',
        'Первый матч мы проиграли со счётом ноль – девять. Первый блин комом, во втором было уже только восемь.',
        'We lost our first match nine nil. The first go is always the hardest: in the second it was only eight.',
      ],
    ],
    [
      [
        'uff, *pierwsze koty za płoty*',
        'уф, начало положено',
        'phew, that’s the first one out of the way',
      ],
      [
        'no i *pierwsze koty za płoty*',
        'ну вот, первый блин комом',
        'there, the first go is always the hardest',
      ],
    ],
    [
      'Дословно «первые коты за заборы»: płot – это «забор», а не «плот». Часто с облегчением: худшее уже позади.',
      'Literally “the first cats over the fences”. Poles say it with relief: the start was weak, but it’s behind us.',
    ]
  ),
  'do trzech razy sztuka': page(
    [
      'Dwa razy się nie udało, więc próbujemy trzeci raz.',
      'Дважды не вышло, значит, пробуем в третий раз.',
      'It failed twice, so you try a third time and hope.',
    ],
    [
      [
        'spróbuj jeszcze raz, *do trzech razy sztuka*',
        'попробуй ещё раз: бог троицу любит',
        'try once more, third time lucky',
      ],
      [
        'znowu oblałem, ale *do trzech razy sztuka*',
        'я опять завалил экзамен, но бог троицу любит',
        'I failed again, but third time lucky',
      ],
      [
        'dzwonię trzeci raz, *do trzech razy sztuka*',
        'звоню в третий раз: бог троицу любит',
        'I’m ringing for the third time, third time lucky',
      ],
      [
        'dwa kluby mnie nie chciały, *do trzech razy sztuka*',
        'два клуба меня не взяли, но бог троицу любит',
        'two clubs turned me down, but third time lucky',
      ],
    ],
    [
      [
        'Dwa razy brakowało mi jednego dokumentu, ale *do trzech razy sztuka*.',
        'Два раза мне не хватало одного документа, но бог троицу любит.',
        'Twice I was one document short, but third time lucky.',
      ],
      [
        'Teodor dwa razy zmierzył ścianę i wyszły dwa wyniki. *Do trzech razy sztuka*.',
        'Теодор дважды измерил стену, и вышло два результата. Бог троицу любит.',
        'Teodor measured the wall twice and got two results. Third time lucky.',
      ],
      [
        'Dwa razy przekładaliśmy tę kolację. *Do trzech razy sztuka*, w sobotę gotuję choćby bez prądu.',
        'Мы дважды переносили этот ужин. Бог троицу любит: в субботу готовлю хоть без электричества.',
        'We’ve put this dinner off twice. Third time lucky: on Saturday I’m cooking, even in a power cut.',
      ],
    ],
    [
      [
        'trzymam kciuki, *do trzech razy sztuka*',
        'держу кулаки: бог троицу любит',
        'fingers crossed, third time lucky',
      ],
      [
        'no to jeszcze raz, *do trzech razy sztuka*',
        'ну, ещё раз: бог троицу любит',
        'right, once more, third time lucky',
      ],
    ],
    [
      'Дословно «до трёх раз – искусство»: sztuka – и «искусство», и «штука». А вот бога в польской пословице нет.',
      'Literally “up to three times it’s an art”: sztuka is art or skill, and also a single item. Said before the third try, not after it.',
    ]
  ),
  'nie ma dymu bez ognia': page(
    [
      'W każdej plotce jest trochę prawdy.',
      'Если о чём-то говорят, значит, что-то такое было.',
      'If people are talking about it, there’s probably some truth in it.',
    ],
    [
      [
        'coś w tym jest, *nie ma dymu bez ognia*',
        'что-то в этом есть: нет дыма без огня',
        'there’s something in it: there’s no smoke without fire',
      ],
      [
        'zaprzeczają, ale *nie ma dymu bez ognia*',
        'они отрицают, но нет дыма без огня',
        'they deny it, but there’s no smoke without fire',
      ],
      [
        'ciągle widuje się ich razem, *nie ma dymu bez ognia*',
        'их всё время видят вместе: нет дыма без огня',
        'they’re always seen together: there’s no smoke without fire',
      ],
      [
        'tyle złych opinii? *nie ma dymu bez ognia*',
        'столько плохих отзывов? нет дыма без огня',
        'so many bad reviews? there’s no smoke without fire',
      ],
    ],
    [
      [
        'Nie wierzę w każdą plotkę, ale *nie ma dymu bez ognia*.',
        'Я не верю каждой сплетне, но нет дыма без огня.',
        'I don’t believe every rumour, but there’s no smoke without fire.',
      ],
      [
        'Podobno pan Rudek się uśmiechnął. *Nie ma dymu bez ognia*, widziały to dwie osoby.',
        'Говорят, Рудек улыбнулся. Нет дыма без огня: это видели два человека.',
        'Rumour has it that Rudek smiled. There’s no smoke without fire: two people saw it.',
      ],
      [
        'O nowym dyrektorze mówiło się od wiosny. *Nie ma dymu bez ognia*: dziś się przedstawił.',
        'О новом директоре говорили с весны. Нет дыма без огня: сегодня он представился.',
        'People had been talking about a new director since spring. There’s no smoke without fire: today he introduced himself.',
      ],
    ],
    [
      [
        'przecież *nie ma dymu bez ognia*',
        'ведь нет дыма без огня',
        'after all, there’s no smoke without fire',
      ],
      [
        'ludzie mówią, że *nie ma dymu bez ognia*',
        'люди говорят, что нет дыма без огня',
        'people say there’s no smoke without fire',
      ],
    ],
    [
      'Почти как по-русски, только окончания другие: dym – dymu, ogień – ognia. Говорят о слухах, а не о пожаре.',
      'Word for word as in English. After nie ma and bez comes the genitive: dym – dymu, ogień – ognia. It’s about rumours, not fires.',
    ]
  ),
  'cicha woda brzegi rwie': page(
    [
      'Spokojna i cicha osoba potrafi bardzo zaskoczyć.',
      'Тихий и скромный с виду человек может сильно удивить.',
      'A quiet person can really surprise you.',
    ],
    [
      [
        'niby nieśmiała, a *cicha woda brzegi rwie*',
        'вроде бы скромная, но в тихом омуте черти водятся',
        'she seems shy, but still waters run deep',
      ],
      [
        'uważaj na niego, *cicha woda brzegi rwie*',
        'осторожнее с ним: в тихом омуте черти водятся',
        'watch out for him, still waters run deep',
      ],
      [
        'kto by pomyślał, *cicha woda brzegi rwie*',
        'кто бы мог подумать: в тихом омуте черти водятся',
        'who would have thought it, still waters run deep',
      ],
      [
        'ten twój brat to *cicha woda*',
        'этот твой брат – тот ещё тихоня',
        'that brother of yours is a dark horse',
      ],
    ],
    [
      [
        'Na zebraniach milczy, a potem ma najlepsze pomysły. *Cicha woda brzegi rwie*.',
        'На собраниях он молчит, а потом предлагает лучшие идеи. В тихом омуте черти водятся.',
        'He says nothing at meetings and then comes up with the best ideas. Still waters run deep.',
      ],
      [
        'Spokojny bibliotekarz jeździ w weekendy na motocyklu i gra na perkusji. *Cicha woda brzegi rwie*.',
        'Спокойный библиотекарь по выходным ездит на мотоцикле и играет на барабанах. В тихом омуте черти водятся.',
        'The quiet librarian rides a motorbike and plays the drums at weekends. Still waters run deep.',
      ],
      [
        'Małomówna kuzynka ograła nas wszystkich w karty. *Cicha woda brzegi rwie*.',
        'Молчаливая кузина обыграла нас всех в карты. В тихом омуте черти водятся.',
        'My cousin, who hardly says a word, beat us all at cards. Still waters run deep.',
      ],
    ],
    [
      [
        'mówią o niej: *cicha woda brzegi rwie*',
        'о ней говорят: в тихом омуте черти водятся',
        'they say of her that still waters run deep',
      ],
      ['typowa *cicha woda*', 'типичный тихоня, от которого жди сюрпризов', 'a real dark horse'],
    ],
    [
      'Дословно «тихая вода рвёт берега». О человеке говорят и коротко: to cicha woda, с удивлением или с лёгким подозрением.',
      'Literally “quiet water tears its banks”. Of a person you can say just to cicha woda, with surprise or slight suspicion.',
    ]
  ),
  'darowanemu koniowi w zęby się nie zagląda': page(
    [
      'Prezentu się nie krytykuje, nawet jeśli nie jest idealny.',
      'Подарок не критикуют, даже если он не идеален.',
      'You don’t criticise a present, even if it isn’t perfect.',
    ],
    [
      [
        'prezent to prezent, *darowanemu koniowi w zęby się nie zagląda*',
        'подарок есть подарок: дарёному коню в зубы не смотрят',
        'a present is a present: don’t look a gift horse in the mouth',
      ],
      [
        'za darmo i jeszcze marudzisz? *darowanemu koniowi w zęby się nie zagląda*',
        'бесплатно, а ты ещё ворчишь? дарёному коню в зубы не смотрят',
        'it’s free and you’re still moaning? don’t look a gift horse in the mouth',
      ],
      [
        'kanapa trochę wytarta, ale *darowanemu koniowi w zęby się nie zagląda*',
        'диван немного потёртый, но дарёному коню в зубы не смотрят',
        'the sofa is a bit worn, but don’t look a gift horse in the mouth',
      ],
      [
        'nie pytaj, ile kosztował, *darowanemu koniowi w zęby się nie zagląda*',
        'не спрашивай, сколько он стоил: дарёному коню в зубы не смотрят',
        'don’t ask how much it cost: you don’t look a gift horse in the mouth',
      ],
    ],
    [
      [
        'Telefon po bracie jest trochę porysowany, ale *darowanemu koniowi w zęby się nie zagląda*.',
        'Телефон мне достался от брата и немного поцарапан, но дарёному коню в зубы не смотрят.',
        'My brother’s old phone is a bit scratched, but don’t look a gift horse in the mouth.',
      ],
      [
        'Szarlotka dostała używany mikser, który umie tylko szybko. *Darowanemu koniowi w zęby się nie zagląda*.',
        'Шарлотке подарили подержанный миксер, который умеет только быстро. Дарёному коню в зубы не смотрят.',
        'Szarlotka was given a second-hand mixer that only knows how to go fast. Don’t look a gift horse in the mouth.',
      ],
      [
        'Wygrałam na loterii roczny zapas karmy dla papug. *Darowanemu koniowi w zęby się nie zagląda*.',
        'Я выиграла в лотерею годовой запас корма для попугаев. Дарёному коню в зубы не смотрят.',
        'I won a year’s supply of parrot food in a raffle. Don’t look a gift horse in the mouth.',
      ],
    ],
    [
      [
        'wypada podziękować, *darowanemu koniowi w zęby się nie zagląda*',
        'надо сказать спасибо: дарёному коню в зубы не смотрят',
        'say thank you: you don’t look a gift horse in the mouth',
      ],
      [
        'jak mówi przysłowie, *darowanemu koniowi w zęby się nie zagląda*',
        'как говорит пословица, дарёному коню в зубы не смотрят',
        'as the proverb says, don’t look a gift horse in the mouth',
      ],
    ],
    [
      'Дословно «дарёному коню в зубы не заглядывают»: по зубам узнавали возраст лошади. Тому, кто дарит, так не говорят – обидится.',
      'People used to tell a horse’s age by its teeth. Don’t say it to the person giving the present: it sounds as if you don’t like it.',
    ]
  ),
};
