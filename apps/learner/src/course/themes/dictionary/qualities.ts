import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  prawdziwy: page(
    [
      'Taki, jaki naprawdę jest, a nie udawany ani zrobiony na niby.',
      'Не подделка и не притворство: настоящий мёд, настоящий друг, правдивая история.',
      'Not fake and not pretend: real honey, a real friend, a true story.',
    ],
    [
      ['*prawdziwy* przyjaciel', 'настоящий друг', 'a true friend'],
      ['*prawdziwa* historia', 'правдивая история', 'a true story'],
      [
        'miód od *prawdziwego* pszczelarza',
        'мёд от настоящего пасечника',
        'honey from a real beekeeper',
      ],
      [
        'dzieci lubią *prawdziwych* strażaków',
        'дети обожают настоящих пожарных',
        'children love real firefighters',
      ],
    ],
    [
      ['Czy to *prawdziwa* skóra?', 'Это натуральная кожа?', 'Is this real leather?'],
      [
        'Dzejson mówi, że jego mięśnie są *prawdziwe*, a kto nie wierzy, może nosić z nim meble.',
        'Джейсон говорит, что мышцы у него настоящие, а кто не верит, может носить с ним мебель.',
        'Dzejson says his muscles are real, and anyone who doubts it can help him carry furniture.',
      ],
      [
        '*Prawdziwa* wiosna zaczyna się, kiedy chowam zimowe buty.',
        'Настоящая весна начинается, когда я убираю зимние ботинки.',
        'Real spring starts when I put my winter boots away.',
      ],
    ],
    [
      ['*prawdziwy* skarb', 'настоящее сокровище', 'a real treasure'],
      ['z *prawdziwego* zdarzenia', 'настоящий, каким он должен быть', 'a proper one'],
    ],
    [
      '«Настоящее время» в грамматике – czas teraźniejszy, а «в настоящее время» – obecnie.',
      'Real is prawdziwy, but the present tense is czas teraźniejszy.',
    ]
  ),
  sztuczny: page(
    [
      'Zrobiony przez człowieka tak, żeby wyglądał jak naturalny.',
      'Сделанный человеком вместо природного. А улыбка бывает натянутой.',
      'Made by people to stand in for the natural thing. A smile can be forced too.',
    ],
    [
      ['*sztuczny* lód', 'искусственный лёд', 'artificial ice'],
      ['*sztuczne* kwiaty', 'искусственные цветы', 'artificial flowers'],
      ['miał *sztuczny* uśmiech', 'у него была натянутая улыбка', 'he had a forced smile'],
      ['nie lubię *sztucznych* tkanin', 'я не люблю синтетику', 'I don’t like synthetic fabrics'],
      [
        'rozmowa ze *sztuczną* inteligencją',
        'разговор с искусственным интеллектом',
        'a chat with artificial intelligence',
      ],
    ],
    [
      [
        'Profesor przez miesiąc podlewał *sztuczną* paprotkę i był z niej bardzo zadowolony.',
        'Профессор месяц поливал искусственный папоротник и был им очень доволен.',
        'The professor watered an artificial fern for a month and was very pleased with it.',
      ],
      [
        'Zimą na rynku działa *sztuczne* lodowisko.',
        'Зимой на площади работает искусственный каток.',
        'In winter there’s an artificial ice rink on the square.',
      ],
      [
        'Na koniec festynu będą *sztuczne* ognie.',
        'В конце праздника будет фейерверк.',
        'There’ll be fireworks at the end of the festival.',
      ],
    ],
    [
      ['*sztuczna* inteligencja', 'искусственный интеллект', 'artificial intelligence'],
      ['*sztuczne* ognie', 'фейерверк', 'fireworks'],
    ],
    [
      'Фейерверк по-польски – sztuczne ognie или fajerwerki: «искусственные огни» здесь звучат совершенно нормально.',
      'Fireworks are sztuczne ognie, literally “artificial fires”.',
    ]
  ),
  zwykły: page(
    [
      'Taki jak większość, bez niczego specjalnego.',
      'Как у всех, без особенностей и украшений.',
      'Like most others, with nothing special about it.',
    ],
    [
      ['*zwykły* dzień', 'обычный день', 'an ordinary day'],
      ['*zwykła* woda', 'простая вода', 'plain water'],
      ['w *zwykłych* butach', 'в обычной обуви', 'in ordinary shoes'],
      ['wysłać listem *zwykłym*', 'отправить простым письмом', 'to send by ordinary post'],
      ['szukam *zwykłego* długopisu', 'ищу самую обычную ручку', 'I’m looking for a plain old pen'],
    ],
    [
      [
        'Na bolące gardło babcia poleca *zwykłą* herbatę z miodem.',
        'От больного горла бабушка советует обычный чай с мёдом.',
        'For a sore throat grandma recommends ordinary tea with honey.',
      ],
      [
        'To była *zwykła* pomyłka, już ją poprawiliśmy.',
        'Это была простая ошибка, мы её уже исправили.',
        'It was a simple mistake, we’ve already put it right.',
      ],
      [
        'Karolina opowiada o *zwykłej* kolejce do kasy tak, że słuchacze wstrzymują oddech.',
        'Каролина рассказывает про обычную очередь в кассу так, что слушатели затаивают дыхание.',
        'Karolina can describe an ordinary checkout queue so that listeners hold their breath.',
      ],
    ],
    [
      ['*zwykły* człowiek', 'обычный человек', 'an ordinary person'],
      ['*zwykła* sprawa', 'обычное дело', 'a routine matter'],
    ]
  ),
  niezwykły: page(
    [
      'Inny niż wszystkie, taki, który się zapamiętuje.',
      'Не такой, как всегда, и в хорошем смысле: о таком потом рассказывают.',
      'Not like the rest, usually in a good way: something you tell people about.',
    ],
    [
      ['*niezwykły* człowiek', 'необыкновенный человек', 'a remarkable person'],
      ['*niezwykła* cisza', 'необычайная тишина', 'an unusual silence'],
      ['z *niezwykłą* łatwością', 'с необыкновенной лёгкостью', 'with remarkable ease'],
      [
        'film o *niezwykłym* psie',
        'фильм о необыкновенной собаке',
        'a film about an extraordinary dog',
      ],
    ],
    [
      [
        'Z wieży widać *niezwykłe* kolory jesiennego lasu.',
        'С башни видны удивительные краски осеннего леса.',
        'From the tower you can see the amazing colours of the autumn woods.',
      ],
      [
        'Bociana ma *niezwykły* głos, słychać go nawet wtedy, kiedy szepcze.',
        'У Бочаны необыкновенный голос: его слышно, даже когда она шепчет.',
        'Bociana has an extraordinary voice: you can hear it even when she whispers.',
      ],
      [
        'Dziękujemy za ten *niezwykły* wieczór.',
        'Спасибо за этот удивительный вечер.',
        'Thank you for this wonderful evening.',
      ],
    ],
    [
      ['*niezwykła* przygoda', 'необыкновенное приключение', 'an amazing adventure'],
      ['nic *niezwykłego*', 'ничего необычного', 'nothing unusual'],
    ]
  ),
  dziwny: page(
    [
      'Inny, niż się spodziewasz, i trudno powiedzieć dlaczego.',
      'Не такой, как ждёшь, и непонятно почему.',
      'Not what you expect, and it’s hard to say why.',
    ],
    [
      ['*dziwny* zapach', 'странный запах', 'a strange smell'],
      ['*dziwna* sprawa', 'странное дело', 'a strange business'],
      ['to *dziwne*, że milczy', 'странно, что он молчит', 'it’s odd that he says nothing'],
      [
        'rozmawiać z *dziwnymi* ludźmi',
        'разговаривать со странными людьми',
        'to talk to strange people',
      ],
      ['nic *dziwnego*', 'ничего удивительного', 'no wonder'],
    ],
    [
      [
        'Pan Rudek uważa, że *dziwni* są wszyscy, którzy wstają przed dziesiątą.',
        'Рудек считает, что странные все, кто встаёт раньше десяти.',
        'Rudek thinks that everyone who gets up before ten is strange.',
      ],
      [
        'Dostałem *dziwny* SMS o paczce, więc nie klikam w żaden link.',
        'Мне пришла странная эсэмэска про посылку, так что по ссылкам не перехожу.',
        'I got a strange text about a parcel, so I’m not clicking any links.',
      ],
      [
        'Od rana mam *dziwne* wrażenie, że o czymś zapomniałam.',
        'С утра у меня странное чувство, что я о чём-то забыла.',
        'I’ve had an odd feeling all morning that I’ve forgotten something.',
      ],
    ],
    [
      ['*dziwnym* trafem', 'по странной случайности', 'by a strange coincidence'],
      ['*dziwne* uczucie', 'странное чувство', 'a strange feeling'],
    ]
  ),
  własny: page(
    [
      'Twój i niczyj inny.',
      'Свой, принадлежащий только тебе, а не взятый у кого-то.',
      'Belonging to you and to nobody else.',
    ],
    [
      ['*własny* kąt', 'свой уголок', 'a place of your own'],
      ['*własna* firma', 'своя фирма', 'your own business'],
      ['na *własne* oczy', 'своими глазами', 'with your own eyes'],
      [
        'proszę przyjść z *własnym* kubkiem',
        'приходите со своей кружкой',
        'please bring your own mug',
      ],
      [
        'każdy pilnuje *własnych* spraw',
        'каждый занят своими делами',
        'everyone minds their own business',
      ],
    ],
    [
      [
        'Teodor ma *własny* klucz do piwnicy i nikomu go nie pożycza.',
        'У Теодора свой ключ от подвала, и он никому его не даёт.',
        'Teodor has his own key to the cellar and lends it to nobody.',
      ],
      [
        'Robisz to na *własną* odpowiedzialność.',
        'Ты делаешь это на свой страх и риск.',
        'You do this at your own risk.',
      ],
      [
        'Pomidory z *własnego* balkonu smakują najlepiej, nawet te dwa.',
        'Помидоры с собственного балкона самые вкусные, даже если их всего два.',
        'Tomatoes from your own balcony taste best, even if there are only two.',
      ],
    ],
    [
      ['we *własnej* osobie', 'собственной персоной', 'in person'],
      ['na *własną* rękę', 'на свой страх и риск, сам', 'on your own'],
    ]
  ),
  cudzy: page(
    [
      'Należący do kogoś innego, nie do ciebie.',
      'Принадлежащий кому-то другому.',
      'Belonging to somebody else.',
    ],
    [
      ['*cudzy* telefon', 'чужой телефон', 'someone else’s phone'],
      ['*cudza* własność', 'чужая собственность', 'other people’s property'],
      ['nie ruszaj *cudzych* rzeczy', 'не трогай чужие вещи', 'don’t touch other people’s things'],
      ['na *cudzym* miejscu', 'на чужом месте', 'in somebody else’s seat'],
      [
        'łatwo wydawać *cudze* pieniądze',
        'легко тратить чужие деньги',
        'it’s easy to spend other people’s money',
      ],
    ],
    [
      [
        'Przez pomyłkę wzięłam *cudzą* walizkę z taśmy.',
        'Я по ошибке взяла с ленты чужой чемодан.',
        'I took somebody else’s suitcase off the belt by mistake.',
      ],
      [
        'Pan Rudek nie wtrąca się w *cudze* sprawy, on je tylko komentuje.',
        'Рудек не лезет в чужие дела, он их только комментирует.',
        'Rudek doesn’t meddle in other people’s business, he just comments on it.',
      ],
      [
        'Najprzyjemniej uczyć się na *cudzych* błędach.',
        'На чужих ошибках учиться приятнее всего.',
        'Other people’s mistakes are the nicest ones to learn from.',
      ],
    ],
    [
      ['w *cudzym* imieniu', 'от чужого имени', 'on someone else’s behalf'],
      [
        '*cudze* chwalicie, swego nie znacie',
        'чужое хвалите, а своего не знаете',
        'you praise what others have and don’t know your own',
      ],
    ],
    [
      'Cudzy – это «чужой», а не «чудесный»: чудесный – cudowny.',
      'Cudzy has nothing to do with cud, a miracle: wonderful is cudowny.',
    ]
  ),
  wspólny: page(
    [
      'Należy do kilku osób naraz albo robimy to razem.',
      'Принадлежит сразу нескольким или делается вместе.',
      'Belonging to several people at once, or done together.',
    ],
    [
      ['*wspólny* znajomy', 'общий знакомый', 'a mutual friend'],
      ['*wspólna* kuchnia', 'общая кухня', 'a shared kitchen'],
      ['mamy *wspólne* plany', 'у нас общие планы', 'we have plans together'],
      ['przy *wspólnym* stole', 'за общим столом', 'at the same table'],
      ['nie mamy ze sobą nic *wspólnego*', 'у нас нет ничего общего', 'we have nothing in common'],
    ],
    [
      [
        'Karolina i Teodor mają *wspólną* pasję: potrafią tak zagadać człowieka, że obiad mu wystygnie.',
        'У Каролины и Теодора общая страсть: заболтать человека так, что у него остынет обед.',
        'Karolina and Teodor share a passion: chatting at you until your lunch goes cold.',
      ],
      [
        'Robimy *wspólne* zakupy, a potem dzielimy rachunek.',
        'Мы покупаем продукты вместе, а потом делим счёт.',
        'We do the shopping together and then split the bill.',
      ],
      [
        'W końcu znaleźliśmy *wspólny* język.',
        'В конце концов мы нашли общий язык.',
        'In the end we found some common ground.',
      ],
    ],
    [
      ['*wspólne* konto w banku', 'общий счёт в банке', 'a joint bank account'],
      ['*wspólnymi* siłami', 'общими усилиями', 'by joining forces'],
    ],
    [
      '«Общий» в смысле «в общих чертах» – ogólny. Wspólny – только то, что делят между собой.',
      'Wspólny means shared. A general idea or plan is ogólny.',
    ]
  ),
  prosty: page(
    [
      'Łatwy do zrozumienia i zrobienia, a o linii: bez zakrętów.',
      'Лёгкий для понимания или выполнения. А о линии или спине – прямой.',
      'Easy to understand or do. Of a line or your back: straight.',
    ],
    [
      ['*prosty* sposób', 'простой способ', 'a simple way'],
      ['*prosta* odpowiedź', 'простой ответ', 'a simple answer'],
      ['siedzieć z *prostymi* plecami', 'сидеть с прямой спиной', 'to sit with a straight back'],
      ['to *proste*', 'это просто', 'it’s simple'],
      [
        'nie ma w tym nic *prostego*',
        'в этом нет ничего простого',
        'there’s nothing simple about it',
      ],
    ],
    [
      [
        'Szarlotka twierdzi, że strudel to *prosta* rzecz, i sięga po trzecią miskę.',
        'Шарлотка уверяет, что штрудель – дело простое, и берёт третью миску.',
        'Szarlotka says strudel is a simple thing and reaches for her third bowl.',
      ],
      [
        'Czy mogę to powiedzieć *prostymi* słowami?',
        'Можно я скажу это простыми словами?',
        'May I put it in plain words?',
      ],
      [
        'Półka jest nareszcie *prosta*, tylko ściana wygląda teraz na krzywą.',
        'Полка наконец-то висит ровно, зато кривой теперь выглядит стена.',
        'The shelf is straight at last, only now the wall looks crooked.',
      ],
    ],
    [
      ['*prosta* droga', 'прямая дорога', 'a straight road'],
      ['*prosty* człowiek', 'простой человек', 'a plain, ordinary person'],
    ],
    [
      'Идти прямо – iść prosto. А сказать прямо, без обиняков – powiedzieć wprost.',
      'To go straight on is iść prosto. To say something straight out is powiedzieć wprost.',
    ]
  ),
  skomplikowany: page(
    [
      'Ma dużo części i trudno to zrozumieć.',
      'Из многих частей, так что сразу не разберёшься.',
      'Made of many parts and hard to work out.',
    ],
    [
      ['*skomplikowany* przypadek', 'сложный случай', 'a complicated case'],
      ['*skomplikowana* historia', 'запутанная история', 'a complicated story'],
      [
        'wypełniać *skomplikowane* formularze',
        'заполнять запутанные анкеты',
        'to fill in complicated forms',
      ],
      ['po *skomplikowanej* operacji', 'после сложной операции', 'after a complex operation'],
    ],
    [
      [
        'Nasze drzewo rodzinne jest *skomplikowane*, zwłaszcza od strony cioci z trzema mężami.',
        'Наше семейное древо запутанное, особенно по линии тёти с тремя мужьями.',
        'Our family tree is complicated, especially on the side of the aunt with three husbands.',
      ],
      [
        'Obsługa nowej zmywarki wcale nie jest *skomplikowana*.',
        'Пользоваться новой посудомойкой совсем несложно.',
        'Using the new dishwasher isn’t complicated at all.',
      ],
      [
        'Profesor tłumaczy proste rzeczy w tak *skomplikowany* sposób, że studenci proszą o przerwę.',
        'Профессор объясняет простые вещи так сложно, что студенты просят перерыв.',
        'The professor explains simple things in such a complicated way that the students ask for a break.',
      ],
    ],
    [
      ['*skomplikowana* sytuacja', 'сложная ситуация', 'a complicated situation'],
      ['*skomplikowany* system', 'запутанная система', 'a complicated system'],
    ]
  ),
  dokładny: page(
    [
      'Ze wszystkimi szczegółami i bez błędu. O człowieku: robi wszystko porządnie.',
      'Со всеми подробностями и без ошибки. О человеке – всё делает тщательно.',
      'With every detail and no mistake. Of a person: does things properly.',
    ],
    [
      ['*dokładny* czas', 'точное время', 'the exact time'],
      ['*dokładna* data', 'точная дата', 'the exact date'],
      [
        'po *dokładnym* umyciu rąk',
        'после тщательного мытья рук',
        'after washing your hands thoroughly',
      ],
      ['nie znam *dokładnych* cen', 'точных цен я не знаю', 'I don’t know the exact prices'],
      [
        '*dokładną* mapę mam w telefonie',
        'подробная карта у меня в телефоне',
        'I’ve got a detailed map on my phone',
      ],
    ],
    [
      [
        'Nasza księgowa jest bardzo *dokładna* i liczy każdy grosz dwa razy.',
        'Наш бухгалтер очень дотошный и каждый грош пересчитывает дважды.',
        'Our accountant is very thorough and counts every penny twice.',
      ],
      [
        'Czy może pan podać *dokładny* termin dostawy?',
        'Не могли бы вы назвать точный срок доставки?',
        'Could you give me the exact delivery date?',
      ],
      [
        'Po *dokładnym* przeszukaniu mieszkania okulary znalazły się na głowie.',
        'После тщательных поисков по всей квартире очки нашлись на голове.',
        'After a thorough search of the flat, the glasses turned up on top of my head.',
      ],
    ],
    [
      ['*dokładne* informacje', 'точные сведения', 'precise information'],
      ['*dokładne* sprzątanie', 'тщательная уборка', 'a thorough clean'],
    ],
    [
      'Dokładny о человеке – это «дотошный, делает на совесть», а не просто «точный».',
      'Said of a person, dokładny means careful and thorough.',
    ]
  ),
  główny: page(
    [
      'Najważniejszy albo największy ze wszystkich.',
      'Самый важный или самый большой из всех.',
      'The most important or the biggest of all.',
    ],
    [
      ['*główny* dworzec', 'главный вокзал', 'the main station'],
      ['*główna* rola', 'главная роль', 'the leading role'],
      ['*główne* danie', 'основное блюдо', 'the main course'],
      ['przy *głównej* ulicy', 'на главной улице', 'on the main street'],
      [
        '*głównym* powodem jest brak czasu',
        'главная причина – нехватка времени',
        'the main reason is lack of time',
      ],
    ],
    [
      [
        'Dzejson gra w amatorskim teatrze *główną* rolę: drzewo, ale na środku sceny.',
        'У Джейсона в любительском театре главная роль: дерево, зато посреди сцены.',
        'Dzejson has the leading role in the amateur theatre: a tree, but in the middle of the stage.',
      ],
      [
        'Pociąg do Gdańska odjeżdża z dworca *głównego*.',
        'Поезд на Гданьск отправляется с главного вокзала.',
        'The train to Gdansk leaves from the main station.',
      ],
      [
        'Co bierzesz na *główne* danie?',
        'Что возьмёшь на горячее?',
        'What are you having for your main course?',
      ],
    ],
    [
      ['*główna* wygrana', 'главный выигрыш', 'the jackpot'],
      ['strona *główna*', 'главная страница', 'the home page'],
    ]
  ),
  dodatkowy: page(
    [
      'Taki, który dochodzi do tego, co już jest.',
      'Сверх того, что уже есть.',
      'On top of what there already is.',
    ],
    [
      ['*dodatkowy* dzień urlopu', 'дополнительный день отпуска', 'an extra day off'],
      ['*dodatkowa* praca', 'подработка', 'a second job'],
      ['bez *dodatkowych* kosztów', 'без дополнительных расходов', 'at no extra cost'],
      [
        'zarabia na *dodatkowych* lekcjach',
        'он подрабатывает частными уроками',
        'he earns extra by giving private lessons',
      ],
    ],
    [
      [
        'Czy mogę prosić o *dodatkowy* ręcznik do pokoju?',
        'Можно мне в номер ещё одно полотенце?',
        'Could I have an extra towel in my room?',
      ],
      [
        'Karolina wzięła *dodatkowy* dyżur w radiu i teraz mówi przez sen.',
        'Каролина взяла лишнюю смену на радио и теперь разговаривает во сне.',
        'Karolina took an extra shift at the radio station and now talks in her sleep.',
      ],
      [
        'Od poniedziałku w sprzedaży będą *dodatkowe* bilety.',
        'С понедельника в продаже будут дополнительные билеты.',
        'Extra tickets will be on sale from Monday.',
      ],
    ],
    [
      ['*dodatkowa* opłata', 'доплата', 'an extra charge'],
      ['*dodatkowe* informacje', 'дополнительная информация', 'further information'],
    ]
  ),
  zbędny: page(
    [
      'Niepotrzebny: bez niego byłoby tak samo albo lepiej.',
      'Без него было бы так же, а то и лучше.',
      'Not needed: you’d be just as well off, or better, without it.',
    ],
    [
      ['*zbędny* bagaż', 'лишний багаж', 'unnecessary luggage'],
      ['pytanie jest *zbędne*', 'вопрос излишен', 'the question is unnecessary'],
      ['bez *zbędnych* słów', 'без лишних слов', 'without wasting words'],
      ['unikaj *zbędnego* stresu', 'избегай лишних волнений', 'avoid needless stress'],
    ],
    [
      [
        'W tej walizce połowa rzeczy jest *zbędna*, na przykład łyżwy.',
        'В этом чемодане половина вещей лишняя, например коньки.',
        'Half the things in this suitcase are unnecessary, the ice skates, for instance.',
      ],
      [
        'Załatwiliśmy to szybko i bez *zbędnych* formalności.',
        'Мы уладили это быстро и без лишних формальностей.',
        'We sorted it out quickly, without unnecessary red tape.',
      ],
      [
        'Teodor uważa, że przecinek w liście zakupów jest *zbędny*, a jednak go stawia.',
        'Теодор считает, что запятая в списке покупок лишняя, и всё равно её ставит.',
        'Teodor thinks a comma in a shopping list is unnecessary and still puts it in.',
      ],
    ],
    [
      ['bez *zbędnej* zwłoki', 'без лишнего промедления', 'without undue delay'],
      ['*zbędne* kilogramy', 'лишние килограммы', 'extra kilos'],
    ]
  ),
  przydatny: page(
    [
      'Taki, który może się przydać i w czymś pomaga.',
      'То, что пригодится и поможет в деле.',
      'Something that comes in handy and helps with a job.',
    ],
    [
      ['*przydatny* gadżet', 'полезная штуковина', 'a handy gadget'],
      ['*przydatna* rada', 'дельный совет', 'useful advice'],
      ['lista *przydatnych* numerów', 'список нужных телефонов', 'a list of useful numbers'],
      [
        'szukam czegoś *przydatnego*',
        'ищу что-нибудь полезное',
        'I’m looking for something useful',
      ],
      ['*przydatni* ludzie', 'полезные люди', 'useful people to know'],
    ],
    [
      [
        'Kurs pierwszej pomocy to bardzo *przydatna* rzecz.',
        'Курсы первой помощи – очень полезная вещь.',
        'A first aid course is a very useful thing.',
      ],
      [
        'Profesor zna wiele *przydatnych* słów po łacinie, ale żadnego dla hydraulika.',
        'Профессор знает много полезных латинских слов, но ни одного для сантехника.',
        'The professor knows many useful words in Latin, none of them for a plumber.',
      ],
      [
        'Zapisz sobie ten adres, może być *przydatny*.',
        'Запиши себе этот адрес, может пригодиться.',
        'Write that address down, it may come in handy.',
      ],
    ],
    [
      ['*przydatne* informacje', 'полезные сведения', 'useful information'],
      ['*przydatny* w kuchni', 'полезный на кухне', 'handy in the kitchen'],
    ],
    [
      'Полезный для здоровья – zdrowy: zdrowe jedzenie. Przydatny – это «пригодится в деле».',
      'Food that’s good for you is zdrowe. Przydatny means handy.',
    ]
  ),
  odpowiedni: page(
    [
      'Taki, jaki pasuje w tej sytuacji.',
      'Тот, что годится именно сейчас и для этого.',
      'The kind that fits this situation.',
    ],
    [
      ['*odpowiedni* strój', 'подходящая одежда', 'suitable clothes'],
      ['*odpowiednia* chwila', 'подходящая минута', 'the right moment'],
      [
        'szukamy *odpowiedniej* osoby',
        'мы ищем подходящего человека',
        'we’re looking for the right person',
      ],
      ['w *odpowiednim* czasie', 'в нужное время', 'at the right time'],
      ['podjąć *odpowiednie* kroki', 'принять нужные меры', 'to take appropriate steps'],
    ],
    [
      [
        'Kalosze to *odpowiednie* buty na grzyby, szpilki już mniej.',
        'Резиновые сапоги – подходящая обувь для похода за грибами, шпильки – не очень.',
        'Wellingtons are suitable footwear for mushroom picking, stilettos less so.',
      ],
      [
        'Proszę przechowywać leki w *odpowiedniej* temperaturze.',
        'Храните лекарства при нужной температуре.',
        'Keep medicines at the right temperature.',
      ],
      [
        'Bociana długo szukała *odpowiedniej* sukni i wzięła wszystkie trzy.',
        'Бочана долго искала подходящее платье и взяла все три.',
        'Bociana spent ages looking for the right gown and took all three.',
      ],
    ],
    [
      ['*odpowiedni* rozmiar', 'подходящий размер', 'the right size'],
      ['w *odpowiednim* momencie', 'в подходящий момент', 'at the right moment'],
    ],
    [
      'Не путай с odpowiedzialny – «ответственный».',
      'Don’t confuse it with odpowiedzialny, which means responsible.',
    ]
  ),
  nagły: page(
    [
      'Taki, który zdarza się niespodziewanie, bez ostrzeżenia.',
      'Случается разом, без предупреждения.',
      'Happening all at once, with no warning.',
    ],
    [
      ['*nagły* hałas', 'внезапный шум', 'a sudden noise'],
      ['*nagła* zmiana planów', 'неожиданная смена планов', 'a sudden change of plan'],
      ['w *nagłych* przypadkach', 'в экстренных случаях', 'in emergencies'],
      [
        'poczuł *nagłą* ochotę na śledzia',
        'ему вдруг захотелось селёдки',
        'he had a sudden craving for herring',
      ],
    ],
    [
      [
        'Po *nagłym* ociepleniu z dachów leje się woda.',
        'После резкого потепления с крыш льётся вода.',
        'After the sudden thaw, water is pouring off the roofs.',
      ],
      [
        'W *nagłym* wypadku dzwoń pod sto dwanaście.',
        'В экстренном случае звони по номеру сто двенадцать.',
        'In an emergency, call one one two.',
      ],
      [
        'Pan Rudek dostał *nagłego* przypływu energii i przestawił fotel o metr.',
        'У Рудека случился внезапный прилив энергии, и он передвинул кресло на метр.',
        'Rudek had a sudden burst of energy and moved his armchair a metre.',
      ],
    ],
    [
      ['*nagła* sprawa', 'срочное дело', 'an urgent matter'],
      ['*nagły* atak kaszlu', 'внезапный приступ кашля', 'a sudden coughing fit'],
    ],
    [
      '«Наглый» по-польски bezczelny. Nagły – это только «внезапный».',
      'It looks like Russian for “cheeky”, but that is bezczelny. Nagły only means sudden.',
    ]
  ),
  trwały: page(
    [
      'Nie psuje się i nie znika przez długi czas.',
      'Долго не портится, не рвётся и никуда не девается.',
      'Doesn’t wear out or disappear for a long time.',
    ],
    [
      ['*trwały* materiał', 'прочный материал', 'a hard-wearing material'],
      ['*trwała* farba', 'стойкая краска', 'a permanent dye'],
      [
        'szukamy *trwałego* rozwiązania',
        'мы ищем долгосрочное решение',
        'we’re looking for a lasting solution',
      ],
      ['*trwałe* meble', 'прочная мебель', 'sturdy furniture'],
    ],
    [
      [
        'Dzejson poleca *trwałą* farbę i od razu pokazuje ją na własnych brwiach.',
        'Джейсон советует стойкую краску и тут же показывает её на собственных бровях.',
        'Dzejson recommends a permanent dye and shows it off on his own eyebrows.',
      ],
      [
        'Ten stół okazał się *trwały*: przeżył już trzy przeprowadzki.',
        'Этот стол оказался прочным: он пережил уже три переезда.',
        'This table has turned out to be sturdy: it has survived three moves so far.',
      ],
      [
        'Obie strony chcą *trwałego* porozumienia w sprawie pralni.',
        'Обе стороны хотят прочной договорённости насчёт прачечной.',
        'Both sides want a lasting agreement about the laundry room.',
      ],
    ],
    [
      ['*trwały* ślad', 'неизгладимый след', 'a lasting mark'],
      ['*trwała* ondulacja', 'химическая завивка', 'a perm'],
    ],
    [
      'Существительное trwała – это ещё и химическая завивка: zrobić sobie trwałą.',
      'As a noun, trwała means a perm: zrobić sobie trwałą.',
    ]
  ),
  kruchy: page(
    [
      'Łatwo pęka albo się łamie. O cieście: rozsypuje się w ustach.',
      'Легко бьётся и ломается. О тесте – рассыпчатое, о мясе – нежное.',
      'Breaks easily. Of pastry: crumbly; of meat: tender.',
    ],
    [
      ['*kruche* ciasto', 'песочное тесто', 'shortcrust pastry'],
      ['*krucha* porcelana', 'хрупкий фарфор', 'delicate china'],
      ['*kruche* mięso', 'нежное мясо', 'tender meat'],
      ['nie wchodź na *kruchy* lód', 'не выходи на хрупкий лёд', 'don’t step onto thin ice'],
    ],
    [
      [
        'Szarlotka robi *kruche* rogaliki i liczy je, zanim wyjdzie z kuchni.',
        'Шарлотка печёт рассыпчатые рогалики и пересчитывает их, прежде чем выйти из кухни.',
        'Szarlotka bakes crumbly crescents and counts them before she leaves the kitchen.',
      ],
      [
        'Zaufanie bywa *kruche*, zwłaszcza kiedy chodzi o ostatni kawałek ciasta.',
        'Доверие бывает хрупким, особенно когда речь о последнем куске пирога.',
        'Trust can be fragile, especially where the last slice of cake is concerned.',
      ],
      [
        'Paczka z napisem „*kruche*” dojechała do góry dnem.',
        'Посылка с надписью «хрупкое» приехала вверх дном.',
        'The parcel marked “fragile” arrived upside down.',
      ],
    ],
    [
      ['*kruche* ciasteczka', 'песочное печенье', 'shortbread biscuits'],
      ['*kruchy* rozejm', 'хрупкое перемирие', 'a shaky truce'],
    ]
  ),
  ogromny: page(
    ['Bardzo, bardzo duży.', 'Очень-очень большой.', 'Very, very big.'],
    [
      ['*ogromny* dom', 'огромный дом', 'a huge house'],
      ['*ogromna* kolejka', 'огромная очередь', 'an enormous queue'],
      ['z *ogromnym* plecakiem', 'с огромным рюкзаком', 'with an enormous rucksack'],
      [
        'sprawiło mi to *ogromną* radość',
        'это меня страшно обрадовало',
        'it made me enormously happy',
      ],
      ['z *ogromnym* trudem', 'с огромным трудом', 'with enormous difficulty'],
    ],
    [
      [
        'Po koncercie Bociana dostała *ogromny* bukiet i nie było jej zza niego widać.',
        'После концерта Бочане вручили огромный букет, из-за которого её не было видно.',
        'After the concert Bociana was handed a huge bouquet and disappeared behind it.',
      ],
      [
        'Remont kosztował nas *ogromne* pieniądze.',
        'Ремонт обошёлся нам в огромные деньги.',
        'The renovation cost us a fortune.',
      ],
      [
        'To dla mnie *ogromna* różnica, czy zaczynamy o ósmej, czy o dziesiątej.',
        'Для меня это огромная разница, начинаем мы в восемь или в десять.',
        'It makes a huge difference to me whether we start at eight or ten.',
      ],
    ],
    [
      ['*ogromny* sukces', 'огромный успех', 'a huge success'],
      ['*ogromna* większość', 'подавляющее большинство', 'the vast majority'],
    ]
  ),
  gruby: page(
    [
      'Duży od jednej strony do drugiej: książka, ściana, sweter.',
      'С большим расстоянием от одной стороны до другой: книга, стена, свитер.',
      'With a lot of width from one side to the other: a book, a wall, a sweater.',
    ],
    [
      ['*gruby* koc', 'толстое одеяло', 'a thick blanket'],
      ['*gruba* książka', 'толстая книга', 'a thick book'],
      ['pod *grubą* warstwą śniegu', 'под толстым слоем снега', 'under a thick layer of snow'],
      ['mury są *grube* na metr', 'стены толщиной в метр', 'the walls are a metre thick'],
      ['*grubymi* literami', 'жирными буквами', 'in big bold letters'],
    ],
    [
      [
        'Profesor nosi pod pachą *grubą* teczkę, w której jest jedna kartka i banan.',
        'Профессор носит под мышкой толстую папку, в которой один листок и банан.',
        'The professor carries a thick folder under his arm with one sheet of paper and a banana in it.',
      ],
      [
        'Ściany nie są tu zbyt *grube*, słychać każde kichnięcie.',
        'Стены тут не слишком толстые, слышен каждый чих.',
        'The walls here aren’t very thick, you can hear every sneeze.',
      ],
      [
        'Ser pokrój w *grube* plastry.',
        'Сыр нарежь толстыми ломтиками.',
        'Cut the cheese into thick slices.',
      ],
    ],
    [
      ['*gruba* warstwa', 'толстый слой', 'a thick layer'],
      ['*gruby* błąd', 'грубая ошибка', 'a glaring mistake'],
    ],
    [
      '«Грубый» о человеке – niegrzeczny или opryskliwy. Gruby – это «толстый», и о людях звучит обидно.',
      'A rude person is niegrzeczny. Gruby means thick or fat, and it hurts when said of people.',
    ]
  ),
  cienki: page(
    [
      'Mały od jednej strony do drugiej: kartka, plasterek, kurtka.',
      'С малым расстоянием от одной стороны до другой: листок, ломтик, куртка.',
      'With very little width from one side to the other: a sheet, a slice, a jacket.',
    ],
    [
      ['*cienki* lód', 'тонкий лёд', 'thin ice'],
      ['*cienka* kurtka', 'тонкая куртка', 'a thin jacket'],
      ['kroić w *cienkie* plasterki', 'резать тонкими ломтиками', 'to cut into thin slices'],
      ['pisać *cienkim* flamastrem', 'писать тонким фломастером', 'to write with a fine felt pen'],
      ['*cieńszy* od zeszytu', 'тоньше тетради', 'thinner than an exercise book'],
    ],
    [
      [
        'W tej *cienkiej* kurtce zmarzniesz już na przystanku.',
        'В этой тонкой куртке ты замёрзнешь уже на остановке.',
        'You’ll be frozen by the bus stop in that thin jacket.',
      ],
      [
        'Teodor kroi sernik w tak *cienkie* kawałki, że goście biorą po pięć.',
        'Теодор режет чизкейк так тонко, что гости берут по пять кусков.',
        'Teodor cuts the cheesecake so thin that guests take five pieces each.',
      ],
      [
        'Nowy laptop jest *cieńszy* niż deska do krojenia.',
        'Новый ноутбук тоньше разделочной доски.',
        'The new laptop is thinner than a chopping board.',
      ],
    ],
    [
      ['*cienki* plasterek', 'тонкий ломтик', 'a thin slice'],
      ['*cienki* w uszach', 'слабоват в чём-то', 'not much good at it'],
    ]
  ),
  pilny: page(
    [
      'Trzeba to zrobić szybko. O uczniu: pracowity.',
      'То, что нельзя откладывать. Об ученике – прилежный.',
      'It can’t wait. Of a pupil: hard-working.',
    ],
    [
      ['*pilny* telefon', 'срочный звонок', 'an urgent call'],
      ['*pilna* wiadomość', 'срочное сообщение', 'an urgent message'],
      ['nie mam nic *pilnego*', 'у меня ничего срочного', 'I have nothing urgent'],
      ['*pilni* uczniowie', 'прилежные ученики', 'hard-working pupils'],
      [
        'w *pilnych* sprawach proszę dzwonić',
        'по срочным вопросам звоните',
        'for urgent matters, please ring',
      ],
    ],
    [
      [
        'Jeśli to nic *pilnego*, zadzwonię po południu.',
        'Если это не срочно, я позвоню после обеда.',
        'If it isn’t urgent, I’ll ring this afternoon.',
      ],
      [
        'Karolina oznaczyła jako *pilne* pytanie, kto zjadł jej jogurt.',
        'Каролина пометила как срочный вопрос о том, кто съел её йогурт.',
        'Karolina marked as urgent the question of who ate her yoghurt.',
      ],
      [
        'Zrobię ten przelew od razu, bo jest *pilny*.',
        'Я сделаю этот перевод сразу, он срочный.',
        'I’ll make this transfer right away, it’s urgent.',
      ],
    ],
    [
      ['*pilna* potrzeba', 'острая необходимость', 'an urgent need'],
      ['*pilny* uczeń', 'прилежный ученик', 'a diligent pupil'],
    ],
    [
      'Pilny о человеке значит не «срочный», а «прилежный»: pilna studentka.',
      'Said of a person, pilny means hard-working, not urgent.',
    ]
  ),
  gotowy: page(
    [
      'Można zaczynać albo brać: wszystko zrobione.',
      'Всё сделано: можно начинать или брать.',
      'Everything is done: you can start or take it.',
    ],
    [
      ['*gotowy* projekt', 'готовый проект', 'a finished design'],
      ['zupa jest *gotowa*', 'суп готов', 'the soup is ready'],
      ['kupować *gotowe* pierogi', 'покупать готовые вареники', 'to buy ready-made dumplings'],
      ['jesteście *gotowi*?', 'вы готовы?', 'are you ready?'],
      ['*gotowy* na wszystko', 'готовый на всё', 'ready for anything'],
    ],
    [
      [
        'Bociana jest *gotowa* śpiewać, zanim ktokolwiek ją o to poprosi.',
        'Бочана готова петь ещё до того, как кто-нибудь её об этом попросит.',
        'Bociana is ready to sing before anyone has asked her.',
      ],
      [
        'Pana dokumenty będą *gotowe* w przyszły wtorek.',
        'Ваши документы будут готовы в следующий вторник.',
        'Your documents will be ready next Tuesday.',
      ],
      ['Do startu, *gotowi*, start!', 'На старт, внимание, марш!', 'Ready, steady, go!'],
    ],
    [
      ['*gotowy* do wyjścia', 'готовый выйти', 'ready to go out'],
      ['*gotowe* danie', 'готовое блюдо', 'a ready meal'],
    ]
  ),
  pewny: page(
    [
      'Wie i nie ma wątpliwości. Można też na kimś takim polegać.',
      'Не сомневается. А ещё так говорят о том, на что можно положиться.',
      'Has no doubts. Also said of something you can rely on.',
    ],
    [
      ['*pewny* siebie', 'уверенный в себе', 'self-confident'],
      ['jesteś *pewna*?', 'это точно?', 'are you sure?'],
      ['*pewne* źródło', 'надёжный источник', 'a reliable source'],
      ['mówił *pewnym* głosem', 'он говорил уверенным голосом', 'he spoke in a confident voice'],
      [
        '*pewien* pan pytał o ciebie',
        'один человек о тебе спрашивал',
        'a certain gentleman was asking about you',
      ],
    ],
    [
      [
        'Dzejson jest tak *pewny* siebie, że strzyże bez lusterka.',
        'Джейсон так уверен в себе, что стрижёт без зеркала.',
        'Dzejson is so sure of himself that he cuts hair without a mirror.',
      ],
      [
        'Jedno jest *pewne*: w piątek po południu będą korki.',
        'Одно ясно: в пятницу после обеда будут пробки.',
        'One thing is certain: there’ll be traffic jams on Friday afternoon.',
      ],
      [
        'Nie byliśmy *pewni*, na którym peronie stanąć.',
        'Мы точно не знали, на какой платформе встать.',
        'We weren’t sure which platform to wait on.',
      ],
    ],
    [
      ['*pewny* siebie', 'самоуверенный, уверенный в себе', 'self-confident'],
      ['*pewna* ręka', 'твёрдая рука', 'a steady hand'],
    ],
    [
      'Pewien перед существительным значит «некий, один»: pewien lekarz. «Уверен» – jestem pewien или pewny.',
      'Before a noun, pewien means “a certain”: pewien lekarz. After jestem it means sure.',
    ]
  ),
  doskonały: page(
    [
      'Tak dobry, że nie ma co poprawiać.',
      'Так хорош, что улучшать нечего.',
      'So good that there is nothing to improve.',
    ],
    [
      ['*doskonały* pomysł', 'отличная мысль', 'an excellent idea'],
      ['*doskonała* pamięć', 'превосходная память', 'an excellent memory'],
      ['w *doskonałym* humorze', 'в прекрасном настроении', 'in excellent spirits'],
      [
        'mówią *doskonałą* polszczyzną',
        'они прекрасно говорят по-польски',
        'they speak excellent Polish',
      ],
    ],
    [
      [
        'Szarlotka upiekła *doskonały* makowiec i udawała, że wyszedł tak sobie.',
        'Шарлотка испекла превосходный маковый рулет и делала вид, что он так себе.',
        'Szarlotka baked a superb poppy seed cake and pretended it was so-so.',
      ],
      [
        'To *doskonała* okazja, żeby poćwiczyć polski.',
        'Это отличная возможность потренировать польский.',
        'This is a great chance to practise your Polish.',
      ],
      [
        'Pogoda na spacer była *doskonała*, więc zostaliśmy w domu i graliśmy w karty.',
        'Погода для прогулки была прекрасная, так что мы остались дома играть в карты.',
        'The weather was perfect for a walk, so we stayed in and played cards.',
      ],
    ],
    [
      ['*doskonały* słuch', 'отличный слух', 'excellent hearing'],
      ['w *doskonałej* formie', 'в отличной форме', 'in great shape'],
    ]
  ),
  okropny: page(
    ['Bardzo zły albo nieprzyjemny.', 'Очень плохой или неприятный.', 'Very bad or unpleasant.'],
    [
      ['*okropny* bałagan', 'жуткий беспорядок', 'an awful mess'],
      ['*okropna* wiadomość', 'ужасная новость', 'terrible news'],
      [
        'nie mów takich *okropnych* rzeczy',
        'не говори таких ужасных вещей',
        'don’t say such awful things',
      ],
      ['z *okropnym* katarem', 'с жутким насморком', 'with a dreadful cold'],
      ['*okropni* kierowcy', 'ужасные водители', 'dreadful drivers'],
    ],
    [
      [
        'Pan Rudek uważa, że śpiew ptaków o piątej jest po prostu *okropny*.',
        'Рудек считает, что птичье пение в пять утра просто ужасно.',
        'Rudek finds birdsong at five in the morning simply dreadful.',
      ],
      [
        'W przychodni był dziś *okropny* tłok.',
        'В поликлинике сегодня была жуткая толкучка.',
        'The clinic was horribly crowded today.',
      ],
      [
        'Przepraszam, zrobiłem *okropny* błąd w dacie.',
        'Извините, я сделал ужасную ошибку в дате.',
        'Sorry, I’ve made a dreadful mistake in the date.',
      ],
    ],
    [
      ['*okropny* ból', 'жуткая боль', 'a terrible pain'],
      ['*okropna* nuda', 'жуткая скука', 'dreadfully dull'],
    ]
  ),
  wygodny: page(
    [
      'Taki, z którym jest ci dobrze i nic nie przeszkadza.',
      'С ним приятно и ничто не мешает: кресло, обувь, расписание.',
      'Pleasant to use, with nothing in your way: a chair, shoes, a timetable.',
    ],
    [
      ['*wygodny* fotel', 'удобное кресло', 'a comfortable armchair'],
      ['*wygodna* kanapa', 'удобный диван', 'a comfortable sofa'],
      ['w *wygodnym* ubraniu', 'в удобной одежде', 'in comfortable clothes'],
      [
        'nie ma tu *wygodnych* miejsc',
        'удобных мест здесь нет',
        'there are no comfortable seats here',
      ],
      [
        'płatność telefonem jest *wygodna*',
        'платить телефоном удобно',
        'paying by phone is convenient',
      ],
    ],
    [
      [
        'Profesor tak się rozsiadł na *wygodnej* ławce, że przepuścił trzy autobusy.',
        'Профессор так уютно устроился на скамейке, что пропустил три автобуса.',
        'The professor got so comfortable on the bench that he let three buses go by.',
      ],
      [
        'To bardzo *wygodne* połączenie, bez przesiadek.',
        'Это очень удобный маршрут, без пересадок.',
        'It’s a very convenient connection, with no changes.',
      ],
      [
        'Proszę usiąść, to krzesło jest całkiem *wygodne*.',
        'Садитесь, этот стул вполне удобный.',
        'Do sit down, this chair is quite comfortable.',
      ],
    ],
    [
      ['*wygodne* buty', 'удобная обувь', 'comfortable shoes'],
      ['*wygodne* życie', 'безбедная, спокойная жизнь', 'an easy life'],
    ],
    [
      '«Удобное вам время» лучше сказать dogodny termin. А wygodny о человеке – это любитель не напрягаться.',
      'A convenient date is best called dogodny termin. Said of a person, wygodny means someone who likes to take it easy.',
    ]
  ),
  nowoczesny: page(
    [
      'Zrobiony według nowych pomysłów i nowej techniki.',
      'Сделанный по новым идеям и с новой техникой.',
      'Made with new ideas and new technology.',
    ],
    [
      ['*nowoczesny* blok', 'современный дом', 'a modern block of flats'],
      ['*nowoczesna* medycyna', 'современная медицина', 'modern medicine'],
      ['w *nowoczesnym* stylu', 'в современном стиле', 'in a modern style'],
      ['*nowocześni* dziadkowie', 'продвинутые бабушка с дедушкой', 'up-to-date grandparents'],
      [
        'coraz więcej *nowoczesnych* pociągów',
        'всё больше современных поездов',
        'more and more modern trains',
      ],
    ],
    [
      [
        'Dworzec jest teraz *nowoczesny*, tylko ławek jakoś mniej.',
        'Вокзал теперь современный, только скамеек почему-то меньше.',
        'The station is modern now, only there seem to be fewer benches.',
      ],
      [
        'Teodor projektuje *nowoczesne* windy, a sam chodzi schodami dla zdrowia.',
        'Теодор проектирует современные лифты, а сам для здоровья ходит по лестнице.',
        'Teodor designs modern lifts and takes the stairs for his health.',
      ],
      [
        'To *nowoczesne* urządzenie zużywa bardzo mało prądu.',
        'Этот современный прибор потребляет очень мало электричества.',
        'This modern appliance uses very little electricity.',
      ],
    ],
    [
      ['*nowoczesna* technika', 'современная техника', 'modern technology'],
      ['*nowoczesny* sprzęt', 'современное оборудование', 'modern equipment'],
    ],
    [
      '«Современный» в смысле «наших дней» – współczesny: literatura współczesna. Nowoczesny – это с новой техникой или в новом стиле.',
      'Współczesny is of our time; nowoczesny is up to date in design.',
    ]
  ),
  rzadki: page(
    [
      'Taki, którego jest mało albo który zdarza się nieczęsto. O zupie: wodnista.',
      'Которого мало или который случается нечасто. О супе – жидкий.',
      'There isn’t much of it, or it doesn’t happen often. Of soup: thin.',
    ],
    [
      ['*rzadki* okaz', 'редкий экземпляр', 'a rare specimen'],
      ['*rzadka* okazja', 'редкий случай', 'a rare chance'],
      ['za *rzadka* zupa', 'слишком жидкий суп', 'soup that’s too thin'],
      [
        'należy do *rzadkich* wyjątków',
        'это одно из редких исключений',
        'it’s one of the rare exceptions',
      ],
      ['zbierać *rzadkie* znaczki', 'собирать редкие марки', 'to collect rare stamps'],
    ],
    [
      [
        'Taki upał w maju to u nas *rzadka* rzecz.',
        'Такая жара в мае у нас редкость.',
        'Heat like this in May is rare here.',
      ],
      [
        'Karolina ma *rzadki* talent: potrafi mówić i jednocześnie słuchać.',
        'У Каролины редкий талант: она умеет говорить и одновременно слушать.',
        'Karolina has a rare talent: she can talk and listen at the same time.',
      ],
      [
        'Jeśli sos jest zbyt *rzadki*, pogotuj go jeszcze kilka minut.',
        'Если соус слишком жидкий, повари его ещё пару минут.',
        'If the sauce is too thin, cook it for a few more minutes.',
      ],
    ],
    [
      ['*rzadki* gość', 'редкий гость', 'a rare visitor'],
      ['*rzadki* przypadek', 'редкий случай', 'a rare case'],
    ],
    [
      'Rzadki – не только «редкий», но и «жидкий»: rzadka śmietana.',
      'Rzadki also means runny: rzadka śmietana is thin cream.',
    ]
  ),
  pełny: page(
    [
      'Nie ma w nim wolnego miejsca. Albo: cały, bez braków.',
      'В нём не осталось места. А ещё – весь целиком.',
      'No room left inside. Also: whole, with nothing missing.',
    ],
    [
      ['*pełny* bak', 'полный бак', 'a full tank'],
      ['*pełne* imię i nazwisko', 'имя и фамилия полностью', 'your full name'],
      ['autobus *pełen* ludzi', 'автобус, битком набитый людьми', 'a bus full of people'],
      ['pracować na *pełny* etat', 'работать на полную ставку', 'to work full time'],
      ['z *pełną* buzią', 'с набитым ртом', 'with your mouth full'],
    ],
    [
      [
        'Po świętach lodówka jest *pełna*, a i tak wszyscy chcą pizzy.',
        'После праздников холодильник полный, а все всё равно хотят пиццу.',
        'After the holidays the fridge is full, and everyone still wants pizza.',
      ],
      [
        'Proszę podać *pełny* adres zamieszkania.',
        'Укажите, пожалуйста, полный адрес проживания.',
        'Please give your full home address.',
      ],
      [
        'Dzejson wrócił z targu *pełen* energii i z pustym portfelem.',
        'Джейсон вернулся с рынка полный энергии и с пустым кошельком.',
        'Dzejson came back from the market full of energy and with an empty wallet.',
      ],
    ],
    [
      ['*pełny* etat', 'полная ставка', 'a full-time job'],
      ['*pełna* zgoda', 'полное согласие', 'complete agreement'],
    ],
    [
      'Полный чего – с родительным: pełen ludzi, pełna wody. Короткая форма pełen бывает только в мужском роде.',
      'Full of takes the genitive: pełen ludzi, pełna wody. The short form pełen is masculine only.',
    ]
  ),
  fioletowy: page(
    [
      'Taki jak lawenda, śliwka albo bakłażan.',
      'Такого цвета, как лаванда, слива или баклажан.',
      'The colour of lavender, plums and aubergines.',
    ],
    [
      ['*fioletowy* sweter', 'фиолетовый свитер', 'a purple jumper'],
      ['*fioletowa* sukienka', 'фиолетовое платье', 'a purple dress'],
      ['*fioletowe* włosy', 'фиолетовые волосы', 'purple hair'],
      ['pisać *fioletowym* długopisem', 'писать фиолетовой ручкой', 'to write with a purple pen'],
      ['bukiet *fioletowych* kwiatów', 'букет фиолетовых цветов', 'a bunch of purple flowers'],
    ],
    [
      [
        'W lipcu pole lawendy jest całe *fioletowe* i pełne pszczół.',
        'В июле лавандовое поле всё фиолетовое, и на нём полно пчёл.',
        'In July the lavender field is all purple and full of bees.',
      ],
      [
        'Klientka poprosiła Dzejsona o lekki połysk, a wyszła z *fioletową* głową. Zachwycona.',
        'Клиентка попросила у Джейсона лёгкий блеск, а вышла с фиолетовой головой. В восторге.',
        'The client asked Dzejson for a touch of shine and left with a purple head. She was delighted.',
      ],
      [
        'To *fioletowe* krzesło kupiłem przez internet, na zdjęciu było szare.',
        'Этот фиолетовый стул я купил через интернет, на фото он был серый.',
        'I bought this purple chair online. In the photo it was grey.',
      ],
    ],
    [
      ['kolor *fioletowy*', 'фиолетовый цвет', 'the colour purple'],
      ['*fioletowy* atrament', 'фиолетовые чернила', 'purple ink'],
    ],
    [
      '«Покрасить в фиолетовый» – pomalować na fioletowo: предлог na и окончание -o. Так со всеми цветами: na zielono, na czarno.',
      '“To paint it purple” is pomalować na fioletowo: na and a form in -o, as with every colour: na zielono, na czarno.',
    ]
  ),
  pomarańczowy: page(
    [
      'Taki jak marchewka albo dynia. Także: z pomarańczy.',
      'Такого цвета, как морковь или тыква. А ещё – сделанный из апельсинов.',
      'The colour of carrots and pumpkins. Also: made from oranges.',
    ],
    [
      ['sok *pomarańczowy*', 'апельсиновый сок', 'orange juice'],
      ['*pomarańczowa* kamizelka', 'оранжевый жилет', 'an orange vest'],
      ['*pomarańczowe* światło', 'жёлтый свет светофора', 'an amber light'],
      ['w *pomarańczowym* kasku', 'в оранжевой каске', 'in an orange helmet'],
      ['szklanka soku *pomarańczowego*', 'стакан апельсинового сока', 'a glass of orange juice'],
    ],
    [
      [
        'Poproszę sok *pomarańczowy*, najlepiej świeżo wyciskany.',
        'Апельсиновый сок, пожалуйста, лучше свежевыжатый.',
        'An orange juice, please, preferably freshly squeezed.',
      ],
      [
        'Na jesiennych zdjęciach drzewa są *pomarańczowe*, a my mamy czerwone nosy.',
        'На осенних фотографиях деревья оранжевые, а носы у нас красные.',
        'In the autumn photos the trees are orange and our noses are red.',
      ],
      [
        'Na *pomarańczowym* świetle trzeba się zatrzymać, a nie przyspieszać.',
        'На жёлтый свет нужно останавливаться, а не прибавлять газу.',
        'At an amber light you’re supposed to stop, not speed up.',
      ],
    ],
    [
      ['dżem *pomarańczowy*', 'апельсиновый джем', 'orange marmalade'],
      ['skórka *pomarańczowa*', 'апельсиновая цедра', 'orange peel'],
    ],
    [
      'Одно слово на «оранжевый» и «апельсиновый». Сам апельсин – pomarańcza, женского рода: jedna pomarańcza.',
      'Pomarańczowy is only an adjective: the colour, or made from oranges. The fruit is pomarańcza: jedna pomarańcza.',
    ]
  ),
  granatowy: page(
    [
      'Bardzo ciemny niebieski, jak niebo późnym wieczorem.',
      'Очень тёмный синий, как небо поздним вечером.',
      'A very dark blue, like the sky late in the evening.',
    ],
    [
      ['*granatowy* płaszcz', 'тёмно-синее пальто', 'a navy coat'],
      ['*granatowa* marynarka', 'тёмно-синий пиджак', 'a navy jacket'],
      ['*granatowe* spodnie', 'тёмно-синие брюки', 'navy trousers'],
      ['w *granatowym* mundurze', 'в тёмно-синей форме', 'in a navy uniform'],
      ['szukam *granatowej* spódnicy', 'ищу тёмно-синюю юбку', 'I’m looking for a navy skirt'],
    ],
    [
      [
        'Na rozmowę o pracę załóż *granatową* koszulę, wygląda poważnie.',
        'На собеседование надень тёмно-синюю рубашку, она смотрится солидно.',
        'Wear a navy shirt to the interview, it looks professional.',
      ],
      [
        'Niebo było już *granatowe*, kiedy zeszliśmy ze szlaku.',
        'Небо было уже тёмно-синим, когда мы спустились с маршрута.',
        'The sky was already dark blue when we came down from the trail.',
      ],
      [
        'Teodor ma krawat na każdy dzień tygodnia, wszystkie *granatowe*.',
        'У Теодора галстук на каждый день недели, все тёмно-синие.',
        'Teodor has a tie for every day of the week, all of them navy.',
      ],
    ],
    [
      ['*granatowe* dżinsy', 'тёмно-синие джинсы', 'dark blue jeans'],
      ['*granatowe* niebo', 'тёмно-синее небо', 'a deep blue sky'],
    ],
    [
      'Это не «гранатовый»! Тёмно-красный – bordowy, гранатовый сок – sok z granatów, а granatowy всегда синий.',
      'Granat is a pomegranate, but granatowy isn’t red at all: it’s always navy blue. Dark red is bordowy.',
    ]
  ),
  beżowy: page(
    [
      'Taki jak piasek albo kawa, w której jest więcej mleka niż kawy.',
      'Цвета песка или кофе, в котором молока больше, чем кофе.',
      'The colour of sand, or of coffee that is mostly milk.',
    ],
    [
      ['*beżowy* dywan', 'бежевый ковёр', 'a beige carpet'],
      ['*beżowa* kanapa', 'бежевый диван', 'a beige sofa'],
      ['*beżowe* buty', 'бежевые туфли', 'beige shoes'],
      ['szukam *beżowej* torebki', 'ищу бежевую сумочку', 'I’m looking for a beige handbag'],
      ['ściany w kolorze *beżowym*', 'стены бежевого цвета', 'beige walls'],
    ],
    [
      [
        'Czy ten sweter jest też w kolorze *beżowym*, czy tylko w szarym?',
        'Этот свитер есть и в бежевом цвете или только в сером?',
        'Does this jumper come in beige too, or only in grey?',
      ],
      [
        'Na *beżowej* kanapie widać każdą kawę, jaką kiedykolwiek wypiliśmy.',
        'На бежевом диване видна каждая чашка кофе, которую мы когда-либо выпили.',
        'On a beige sofa you can see every coffee we’ve ever had.',
      ],
      [
        'Właściciel zgodził się na malowanie ścian, ale tylko na kolor *beżowy*.',
        'Хозяин разрешил покрасить стены, но только в бежевый цвет.',
        'The landlord agreed to let us paint the walls, but only beige.',
      ],
    ],
    [
      ['*beżowe* spodnie', 'бежевые брюки', 'beige trousers'],
      ['w odcieniu *beżowym*', 'бежевого оттенка', 'in a shade of beige'],
    ],
    [
      'Одна точка, и цвет превращается в десерт: beżowy – бежевый, а bezowy – из безе: tort bezowy.',
      'One dot turns the colour into a dessert: beżowy is beige, but tort bezowy is a meringue cake.',
    ]
  ),
  okrągły: page(
    [
      'Taki jak piłka, moneta albo księżyc w pełni.',
      'Такой формы, как мяч, монета или полная луна.',
      'Shaped like a ball, a coin or a full moon.',
    ],
    [
      ['*okrągły* stół', 'круглый стол', 'a round table'],
      ['*okrągła* twarz', 'круглое лицо', 'a round face'],
      ['*okrągłe* okulary', 'круглые очки', 'round glasses'],
      [
        'siedzimy przy *okrągłym* stole',
        'мы сидим за круглым столом',
        'we’re sitting at a round table',
      ],
      ['*okrągłe* urodziny', 'юбилей, круглая дата', 'a big birthday'],
    ],
    [
      [
        'W przyszłym roku mam *okrągłe* urodziny i już teraz nie chcę o tym mówić.',
        'В следующем году у меня круглая дата, и я уже сейчас не хочу о ней говорить.',
        'I have a big birthday next year, and I already don’t want to talk about it.',
      ],
      [
        'Do małej kuchni lepiej kupić *okrągły* stolik, łatwiej go obejść.',
        'Для маленькой кухни лучше купить круглый столик, его легче обойти.',
        'For a small kitchen a round table is better, it’s easier to get around.',
      ],
      [
        'Ten basen jest czynny przez *okrągły* rok.',
        'Этот бассейн работает круглый год.',
        'This pool is open all year round.',
      ],
    ],
    [
      ['*okrągła* rocznica', 'круглая годовщина', 'a milestone anniversary'],
      ['*okrągła* sumka', 'кругленькая сумма', 'a tidy sum'],
    ],
    [
      'Круглые сутки – całą dobę: sklep jest czynny całą dobę. «Круглосуточный» – całodobowy.',
      '“All year round” is przez okrągły rok, but “round the clock” is całą dobę, and a 24-hour shop is całodobowy.',
    ]
  ),
  kwadratowy: page(
    [
      'Taki, który ma cztery równe boki i cztery kąty proste.',
      'С четырьмя равными сторонами, как клетка на шахматной доске.',
      'With four equal sides, like each space on a chessboard.',
    ],
    [
      ['*kwadratowy* stolik', 'квадратный столик', 'a small square table'],
      ['*kwadratowa* serwetka', 'квадратная салфетка', 'a square napkin'],
      ['*kwadratowe* okno', 'квадратное окно', 'a square window'],
      ['40 metrów *kwadratowych*', '40 квадратных метров', '40 square metres'],
      ['cena metra *kwadratowego*', 'цена квадратного метра', 'the price per square metre'],
    ],
    [
      [
        'Ile kosztuje metr *kwadratowy* w tej dzielnicy?',
        'Сколько стоит квадратный метр в этом районе?',
        'How much is a square metre in this part of town?',
      ],
      [
        'Mieszkanie ma trzydzieści metrów *kwadratowych*, z czego dziesięć zajmuje fortepian Bociany.',
        'В квартире тридцать квадратных метров, и десять из них занимает рояль Бочаны.',
        'The flat is thirty square metres, and ten of them are taken up by Bociana’s grand piano.',
      ],
      [
        'Potrzebuję *kwadratowej* ramki, bo to zdjęcie ma równe boki.',
        'Мне нужна квадратная рамка, потому что у этого фото стороны одинаковые.',
        'I need a square frame, because all the sides of this photo are equal.',
      ],
    ],
    [
      ['nawias *kwadratowy*', 'квадратная скобка', 'a square bracket'],
      ['kilometr *kwadratowy*', 'квадратный километр', 'a square kilometre'],
    ],
    [
      'В терминах прилагательное стоит вторым: metr kwadratowy, nawias kwadratowy. А просто форма – первым: kwadratowy stolik.',
      'In fixed terms the adjective comes second: metr kwadratowy, nawias kwadratowy. A plain shape comes first: kwadratowy stolik.',
    ]
  ),
  tępy: page(
    [
      'Tępy nóż źle kroi, a tępy ból nie jest ostry, ale ciągle go czujesz. O człowieku to brzydkie słowo.',
      'О ноже: плохо режет. О боли: не острая, но постоянная. О человеке – грубо: глупый.',
      'Of a knife: it won’t cut. Of a pain: constant but not sharp. Of a person it’s an insult: stupid.',
    ],
    [
      ['*tępy* nóż', 'тупой нож', 'a blunt knife'],
      ['*tępe* nożyczki', 'тупые ножницы', 'blunt scissors'],
      ['*tępy* ból pleców', 'тупая боль в спине', 'a dull backache'],
      ['pisać *tępym* ołówkiem', 'писать тупым карандашом', 'to write with a blunt pencil'],
      ['golić się *tępą* maszynką', 'бриться тупой бритвой', 'to shave with a blunt razor'],
    ],
    [
      [
        'Czuję *tępy* ból w kolanie, zwłaszcza kiedy schodzę po schodach.',
        'Я чувствую тупую боль в колене, особенно когда спускаюсь по лестнице.',
        'I’ve got a dull ache in my knee, especially when I go down the stairs.',
      ],
      [
        'Te nożyczki nie są *tępe*, tylko ktoś ciął nimi taśmę klejącą.',
        'Эти ножницы не тупые, просто кто-то резал ими скотч.',
        'These scissors aren’t blunt, somebody has just been cutting sticky tape with them.',
      ],
      [
        'Po trzeciej godzinie szkolenia wszyscy patrzyli na ekran *tępym* wzrokiem.',
        'На третьем часу обучения все смотрели в экран пустым взглядом.',
        'By the third hour of the training session everyone was staring blankly at the screen.',
      ],
    ],
    [
      ['*tępy* wzrok', 'пустой, бессмысленный взгляд', 'a blank stare'],
      ['*tępa* piła', 'тупая пила', 'a blunt saw'],
    ],
    [
      'Сказать так о человеке – обидеть его, как и по-русски. А «тупик» – ślepa uliczka.',
      'Calling a person tępy is an insult. The opposite of a blunt knife is ostry nóż.',
    ]
  ),
  zarozumiały: page(
    [
      'Taki, który myśli, że jest lepszy od innych, i nie umie tego ukryć.',
      'Считает себя лучше других и не скрывает этого.',
      'Somebody who thinks they’re better than everyone else and lets it show.',
    ],
    [
      ['*zarozumiały* aktor', 'заносчивый актёр', 'a conceited actor'],
      ['nie bądź taka *zarozumiała*', 'не зазнавайся', 'don’t be so full of yourself'],
      ['*zarozumiali* ludzie', 'высокомерные люди', 'conceited people'],
      [
        'pracować z *zarozumiałym* szefem',
        'работать с высокомерным начальником',
        'to work for a conceited boss',
      ],
      ['mieć *zarozumiałą* minę', 'сидеть с высокомерным видом', 'to look smug'],
    ],
    [
      [
        'Po pierwszej nagrodzie zrobił się *zarozumiały* i przestał mówić cześć.',
        'После первой премии он зазнался и перестал здороваться.',
        'After his first award he got big-headed and stopped saying hello.',
      ],
      [
        'Wydaje się *zarozumiała*, ale tak naprawdę jest po prostu nieśmiała.',
        'Она кажется высокомерной, а на самом деле просто стесняется.',
        'She comes across as conceited, but really she’s just shy.',
      ],
      [
        'Bociana nie jest *zarozumiała*: autografy daje także tym, którzy nie prosili.',
        'Бочана не зазнаётся: автографы она даёт и тем, кто не просил.',
        'Bociana isn’t big-headed: she gives autographs even to people who haven’t asked.',
      ],
    ],
    [
      ['strasznie *zarozumiały*', 'ужасно высокомерный', 'terribly conceited'],
      ['*zarozumiały* ton', 'высокомерный тон', 'a superior tone'],
    ],
    [
      'Не путай: zarozumiały – заносчивый, а zrozumiały – понятный: zrozumiały tekst.',
      'Mind the beginning: zarozumiały is conceited, zrozumiały is easy to understand: zrozumiały tekst.',
    ]
  ),
};
