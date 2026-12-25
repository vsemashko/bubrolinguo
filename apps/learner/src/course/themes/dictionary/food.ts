import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  przepis: page(
    [
      'Mówi, co kupić i co z tym zrobić, żeby wyszło jak na zdjęciu.',
      'Подсказывает, что купить и что с этим сделать, чтобы вышло как на картинке. Второе значение – правило, норма закона.',
      'It tells you what to buy and what to do with it, so that it looks like the photo. The word also means a regulation.',
    ],
    [
      ['*przepis* na pierogi', 'рецепт вареников', 'a recipe for pierogi'],
      ['gotować bez *przepisu*', 'готовить без рецепта', 'to cook without a recipe'],
      ['zgodnie z *przepisem*', 'по рецепту', 'according to the recipe'],
      ['co jest w *przepisie*?', 'что сказано в рецепте?', 'what does the recipe say?'],
      ['książka z *przepisami*', 'книга рецептов', 'a recipe book'],
    ],
    [
      [
        'Zrobiłem wszystko według *przepisu*, tylko zamiast masła dałem oliwę, a zamiast piekarnika mikrofalówkę.',
        'Всё сделано по рецепту, только вместо сливочного масла – оливковое, а вместо духовки – микроволновка.',
        'I did everything by the recipe, only with olive oil instead of butter and a microwave instead of an oven.',
      ],
      [
        'Ten *przepis* jest prosty: obierasz, kroisz i zamawiasz pizzę.',
        'Рецепт простой: чистишь, режешь и заказываешь пиццу.',
        'The recipe is simple: you peel, you chop and you order a pizza.',
      ],
      [
        'Nowe *przepisy* weszły w życie w styczniu, a wyjaśnienia do nich obiecują na jesień.',
        'Новые правила вступили в силу в январе, а разъяснения к ним обещают к осени.',
        'The new regulations came into force in January, and the explanations are promised for the autumn.',
      ],
    ],
    [
      ['sprawdzony *przepis*', 'проверенный рецепт', 'a tried and tested recipe'],
      ['*przepis* na ciasto', 'рецепт пирога', 'a cake recipe'],
      ['*przepisy* ruchu drogowego', 'правила дорожного движения', 'traffic regulations'],
    ],
    [
      'Рецепт от врача – recepta, рецепт для кухни – przepis. И не «przepis pierogów», а przepis na pierogi.',
      'A doctor writes a recepta, a cook follows a przepis. A recipe for something is przepis na coś: przepis na pierogi.',
    ]
  ),
  składnik: page(
    [
      'To, co wrzucasz do miski, zanim zrobi się z tego ciasto.',
      'То, что кладут в миску, прежде чем получится тесто. Бывает не только в еде, но и в креме, и в лекарстве.',
      'What goes into the bowl before it turns into a cake. Creams and medicines have them too.',
    ],
    [
      ['główny *składnik* zupy', 'главный ингредиент супа', 'the main ingredient of the soup'],
      ['lista *składników*', 'список ингредиентов', 'a list of ingredients'],
      ['wymieszać *składniki*', 'смешать ингредиенты', 'to mix the ingredients'],
      ['brakuje jednego *składnika*', 'не хватает одного ингредиента', 'one ingredient is missing'],
    ],
    [
      [
        'Według etykiety głównym *składnikiem* tego soku truskawkowego jest jabłko.',
        'Судя по этикетке, главный ингредиент этого клубничного сока – яблоко.',
        'According to the label, the main ingredient of this strawberry juice is apple.',
      ],
      [
        'Karolina kupiła wszystkie *składniki* na sushi, a potem poszła na sushi.',
        'Каролина купила все ингредиенты для суши, а потом пошла есть суши в ресторан.',
        'Karolina bought all the ingredients for sushi and then went out for sushi.',
      ],
      [
        'Jeśli *składników* jest więcej niż dziesięć, pan Rudek robi sobie kanapkę.',
        'Если ингредиентов больше десяти, Рудек делает себе бутерброд.',
        'If there are more than ten ingredients, Rudek makes himself a sandwich.',
      ],
    ],
    [
      ['świeże *składniki*', 'свежие продукты', 'fresh ingredients'],
      ['*składniki* odżywcze', 'питательные вещества', 'nutrients'],
      ['*składnik* wynagrodzenia', 'составляющая зарплаты', 'a component of one’s pay'],
    ],
    [
      'Ингредиенты для пирога – składniki na ciasto, а не «dla ciasta». Состав целиком – это skład: skład kremu.',
      'Ingredients for something take na: składniki na ciasto. The whole list of what a thing is made of is its skład.',
    ]
  ),
  przyprawa: page(
    [
      'Sól, pieprz, papryka i trzy torebki, o których nikt nic nie wie.',
      'Соль, перец, паприка и три пакетика, о которых никто ничего не знает.',
      'Salt, pepper, paprika and three packets nobody knows anything about.',
    ],
    [
      ['ostra *przyprawa*', 'острая приправа', 'a hot spice'],
      ['dodać więcej *przypraw*', 'добавить побольше специй', 'to add more spices'],
      ['wsypać *przyprawę* do zupy', 'всыпать приправу в суп', 'to put a spice in the soup'],
      ['ryba z *przyprawami*', 'рыба со специями', 'fish with spices'],
      ['półka na *przyprawy*', 'полка для специй', 'a spice shelf'],
    ],
    [
      [
        'Teodor ustawił *przyprawy* alfabetycznie i od tej pory nikt nie może znaleźć soli.',
        'Теодор расставил специи по алфавиту, и с тех пор никто не может найти соль.',
        'Teodor put the spices in alphabetical order, and nobody has been able to find the salt since.',
      ],
      [
        'Cynamon to jedyna *przyprawa*, którą Szarlotka kupuje na kilogramy.',
        'Корица – единственная пряность, которую Шарлотка покупает килограммами.',
        'Cinnamon is the only spice Szarlotka buys by the kilo.',
      ],
      [
        'Bez *przypraw* ten ryż smakuje jak instrukcja obsługi.',
        'Без приправ у этого риса вкус инструкции по эксплуатации.',
        'Without spices this rice tastes like an instruction manual.',
      ],
    ],
    [
      ['*przyprawa* do kurczaka', 'приправа для курицы', 'chicken seasoning'],
      ['mieszanka *przypraw*', 'смесь специй', 'a spice mix'],
      ['szczypta *przyprawy*', 'щепотка приправы', 'a pinch of a spice'],
    ],
    [
      'Приправа для рыбы – przyprawa do ryby, а не «dla ryby»: dla ryby – это подарок самой рыбе.',
      'A spice for something takes do: przyprawa do ryby. Dla ryby would be a present for the fish.',
    ]
  ),
  kroić: page(
    [
      'Ciąć nożem na kawałki: chleb, cebulę, tort. Palców raczej nie.',
      'Резать ножом на куски: хлеб, лук, торт. Пальцы лучше не надо.',
      'To cut into pieces with a knife: bread, an onion, a cake. Preferably not your fingers.',
    ],
    [
      ['*kroić* chleb', 'резать хлеб', 'to slice bread'],
      ['*kroję* pomidory', 'режу помидоры', 'I’m cutting tomatoes'],
      ['kto *kroi* tort?', 'кто режет торт?', 'who’s cutting the cake?'],
      ['*pokrój* ser w plasterki', 'нарежь сыр ломтиками', 'slice the cheese'],
      [
        '*pokroiła* jabłko na ćwiartki',
        'порезала яблоко на четвертинки',
        'she cut the apple into quarters',
      ],
    ],
    [
      [
        'Dzejson *kroi* marchewkę tak, jakby chciał ją uczesać.',
        'Джейсон режет морковку так, будто хочет её причесать.',
        'Dzejson cuts a carrot as if he wanted to comb it.',
      ],
      [
        'Nie *krój* mi takiego dużego kawałka, sama sobie ukroję większy.',
        'Не отрезай мне такой большой кусок, я сама отрежу себе побольше.',
        'Don’t cut me such a big slice, I’ll cut myself a bigger one.',
      ],
      [
        '*Pokroiłam* tort na dwanaście równych części i jedną bardzo równą dla siebie.',
        'Я разрезала торт на двенадцать равных частей и одну очень равную – для себя.',
        'I cut the cake into twelve equal parts, and one very equal part for myself.',
      ],
    ],
    [
      ['*kroić* w kostkę', 'резать кубиками', 'to dice'],
      ['*kroić* na kawałki', 'резать на куски', 'to cut into pieces'],
      ['*kroić* w plasterki', 'резать ломтиками', 'to cut into thin slices'],
    ],
    [
      'Русское «кроить» – про ткань, а kroić – прежде всего про еду. Кубиками – w kostkę. А волосы стригут: strzyc włosy.',
      'Kroić is for food and a knife. Paper and string you cut with ciąć, and hair with strzyc. Into cubes is w kostkę.',
    ]
  ),
  smażyć: page(
    [
      'Przygotowywać jedzenie na gorącym oleju, aż cały dom zacznie pachnieć kotletami.',
      'Готовить на раскалённом масле, пока весь дом не пропахнет котлетами.',
      'To cook something in hot oil until the whole house smells of cutlets.',
    ],
    [
      ['*smażyć* na maśle', 'жарить на сливочном масле', 'to fry in butter'],
      ['*smażę* naleśniki', 'жарю блины', 'I’m making pancakes'],
      ['mama *smaży* kotlety', 'мама жарит котлеты', 'Mum is frying cutlets'],
      ['*usmaż* mi jajko', 'пожарь мне яйцо', 'fry me an egg'],
      ['*usmażyliśmy* rybę', 'мы пожарили рыбу', 'we’ve fried the fish'],
    ],
    [
      [
        'Pierwszy naleśnik zawsze *smażę* dla psa, bo pies nie ocenia.',
        'Первый блин всегда жарю для собаки: собака не критикует.',
        'I always make the first pancake for the dog, because the dog doesn’t judge.',
      ],
      [
        'Kto *smażył* śledzie i dlaczego pachnie nimi moja poduszka?',
        'Кто жарил селёдку и почему ею пахнет моя подушка?',
        'Who’s been frying herrings, and why does my pillow smell of them?',
      ],
      [
        '*Usmaż* cebulę na złoto, a nie na czarno jak ostatnio.',
        'Пожарь лук до золотистого цвета, а не до чёрного, как в прошлый раз.',
        'Fry the onion until it’s golden, not black like last time.',
      ],
    ],
    [
      ['*smażyć* na oleju', 'жарить на растительном масле', 'to fry in oil'],
      ['*smażyć* na patelni', 'жарить на сковороде', 'to fry in a pan'],
      ['*smażyć* na małym ogniu', 'жарить на слабом огне', 'to fry over a low heat'],
    ],
    [
      'На сковороде – smażyć, в духовке – piec, на решётке – grillować. Курица из духовки – kurczak pieczony, а не smażony.',
      'In a pan it’s smażyć, in the oven piec, on the grill grillować. A roast chicken is kurczak pieczony, not smażony.',
    ]
  ),
  spróbować: page(
    [
      'Zjeść mały kawałek i sprawdzić, czy chcesz duży. Albo zrobić coś i zobaczyć, czy się uda.',
      'Съесть маленький кусочек и понять, хочется ли большой. А ещё – сделать что-то и посмотреть, получится ли.',
      'To take a small bite and see whether you want a big one. Or to do something and see whether it works.',
    ],
    [
      ['*spróbować* zupy', 'попробовать суп', 'to taste the soup'],
      ['*spróbuj* jeszcze raz', 'попробуй ещё раз', 'try again'],
      ['*spróbuję* zadzwonić', 'попробую позвонить', 'I’ll try to call'],
      ['*spróbowałam* pierogów', 'я попробовала вареники', 'I’ve tried the pierogi'],
      ['ciągle *próbuję* zasnąć', 'всё пытаюсь заснуть', 'I keep trying to fall asleep'],
    ],
    [
      [
        'Profesor *spróbował* otworzyć drzwi kluczykiem od roweru i prawie mu się udało.',
        'Профессор попробовал открыть дверь ключом от велосипеда, и у него почти получилось.',
        'The professor tried to open the door with his bicycle key and very nearly managed it.',
      ],
      [
        '*Spróbuj* mojej kawy, bo chyba posłodziłem ją solą.',
        'Попробуй мой кофе: кажется, вместо сахара там соль.',
        'Try my coffee, I think I’ve put salt in it instead of sugar.',
      ],
      [
        'Na targu można *spróbować* każdego sera, więc Dzejson chodzi tam zamiast na obiad.',
        'На рынке можно попробовать любой сыр, поэтому Джейсон ходит туда вместо обеда.',
        'At the market you can taste every cheese, so Dzejson goes there instead of having lunch.',
      ],
    ],
    [
      ['*spróbować* czegoś nowego', 'попробовать что-то новое', 'to try something new'],
      ['*spróbować* szczęścia', 'попытать счастья', 'to try one’s luck'],
      ['*spróbować* swoich sił', 'попробовать свои силы', 'to try one’s hand at something'],
    ],
    [
      'О еде – родительный падеж: spróbuj zupy, spróbuj ryby, а не «spróbuj rybę». Одежду не пробуют, а меряют: przymierzyć.',
      'Food stands in the genitive: spróbuj zupy, spróbuj ryby. And to try on clothes is another verb: przymierzyć.',
    ]
  ),
  smakować: page(
    [
      'Zupa jest pyszna? To znaczy, że ci smakuje. Dokładka mówi to samo bez słów.',
      'Когда еда нравится, говорят smakuje mi – «мне вкусно». Добавка говорит то же самое без слов.',
      'When you like the food, you say smakuje mi. A second helping says the same without words.',
    ],
    [
      ['*smakuje* ci?', 'вкусно?', 'do you like it?'],
      ['nie *smakowały* mi grzyby', 'грибы мне не понравились', 'I didn’t like the mushrooms'],
      ['zupa *smakowała* wszystkim', 'суп всем понравился', 'everybody liked the soup'],
      ['to musi *smakować*', 'это должно быть вкусно', 'it must taste good'],
      ['lody *smakują* każdemu', 'мороженое нравится всем', 'everybody likes ice cream'],
    ],
    [
      [
        'Gościom wszystko *smakowało*, nawet świeczka z tortu.',
        'Гостям всё понравилось, даже свечка с торта.',
        'The guests liked everything, even the candle from the cake.',
      ],
      [
        'Zdrowe jedzenie też może *smakować*, jeśli położysz na nim dużo sera.',
        'Здоровая еда тоже бывает вкусной, если положить сверху побольше сыра.',
        'Healthy food can taste good too, if you put a lot of cheese on it.',
      ],
      [
        'Kawa z automatu *smakuje* jak zupa, a zupa z automatu jak kawa.',
        'Кофе из автомата на вкус как суп, а суп из автомата – как кофе.',
        'The coffee from the machine tastes like soup, and the soup tastes like coffee.',
      ],
    ],
    [
      ['bardzo mi *smakuje*', 'мне очень вкусно', 'I really like it'],
      ['*smakować* jak u mamy', 'быть вкусным, как у мамы', 'to taste like Mum’s cooking'],
      ['*smakować* wyśmienicie', 'быть восхитительным на вкус', 'to taste delicious'],
    ],
    [
      'О вкусе еды не говорят «podoba mi się»: суп понравился – zupa mi smakowała. А «смаковать» – это чаще delektować się.',
      'The food is the subject and the eater stands in the dative: zupa mi smakuje. To take a first bite is spróbować.',
    ]
  ),
  'najeść się': page(
    [
      'Zjeść tyle, że więcej się nie zmieści. No, może deser.',
      'Съесть столько, что больше не влезет. Ну разве что десерт.',
      'To eat until there’s no room left. Well, maybe for dessert.',
    ],
    [
      ['*najeść się* do syta', 'наесться досыта', 'to eat one’s fill'],
      ['*najadłem się*, dziękuję', 'я наелся, спасибо', 'I’m full, thank you'],
      ['dzieci już *się najadły*', 'дети уже наелись', 'the children are full'],
      [
        'czy *najemy się* jedną pizzą?',
        'хватит ли нам одной пиццы?',
        'will one pizza be enough for us?',
      ],
      [
        '*najedz się* przed podróżą',
        'поешь как следует перед дорогой',
        'eat properly before the journey',
      ],
    ],
    [
      [
        'Przed zakupami trzeba *się najeść*, inaczej kupujesz pół sklepu.',
        'Перед походом в магазин надо наесться, иначе скупаешь всё подряд.',
        'Eat before you go shopping, or else you’ll buy half the shop.',
      ],
      [
        'Kot *najadł się* u nas, u sąsiadki i u pana Rudka, a teraz znów prosi o kolację.',
        'Кот наелся у нас, у соседки и у Рудека, а теперь опять просит ужин.',
        'The cat has eaten his fill at our place, at the neighbour’s and at Rudek’s, and now he wants dinner again.',
      ],
      [
        'Zapomniałam biletu i *najadłam się* strachu, kiedy wszedł kontroler.',
        'Билет остался дома, и я натерпелась страху, когда вошёл контролёр.',
        'I’d forgotten my ticket and got a real fright when the inspector walked in.',
      ],
    ],
    [
      ['*najeść się* na zapas', 'наесться впрок', 'to eat enough for later'],
      ['*najeść się* strachu', 'натерпеться страху', 'to get a real fright'],
      ['*najeść się* wstydu', 'сгореть со стыда', 'to be terribly embarrassed'],
    ],
    [
      'Гласная в прошедшем времени меняется: on się najadł, one się najadły, но oni się najedli.',
      'Mind the vowel in the past: on się najadł, one się najadły, but oni się najedli.',
    ]
  ),
  świeży: page(
    [
      'Dopiero co upieczony, zerwany albo złowiony. Jutro będzie już wczorajszy.',
      'Только что испечённый, сорванный или пойманный. Завтра он будет уже вчерашним.',
      'Just baked, just picked or just caught. By tomorrow it’ll be yesterday’s.',
    ],
    [
      ['*świeży* chleb', 'свежий хлеб', 'fresh bread'],
      ['*świeża* ryba', 'свежая рыба', 'fresh fish'],
      ['*świeże* bułki', 'свежие булочки', 'fresh rolls'],
      ['kawa ze *świeżym* mlekiem', 'кофе со свежим молоком', 'coffee with fresh milk'],
      ['wczoraj był *świeższy*', 'вчера он был свежее', 'it was fresher yesterday'],
    ],
    [
      [
        'Pachnie *świeżą* farbą, a profesor właśnie oparł się o ścianę.',
        'Пахнет свежей краской, а профессор как раз прислонился к стене.',
        'It smells of fresh paint, and the professor has just leaned against the wall.',
      ],
      [
        'Sprzedawca mówi, że ryba jest *świeża*, ale ona sama nie wygląda na przekonaną.',
        'Продавец говорит, что рыба свежая, но сама она, похоже, в этом не уверена.',
        'The shop assistant says the fish is fresh, but the fish itself doesn’t look convinced.',
      ],
      [
        'Otwórz okno, potrzebujemy *świeżego* powietrza i nowych pomysłów.',
        'Открой окно, нам нужны свежий воздух и новые идеи.',
        'Open the window, we need fresh air and new ideas.',
      ],
    ],
    [
      ['*świeże* powietrze', 'свежий воздух', 'fresh air'],
      ['*świeże* warzywa', 'свежие овощи', 'fresh vegetables'],
      ['*świeże* wiadomości', 'свежие новости', 'the latest news'],
    ],
    [
      'О погоде так не говорят: «сегодня свежо» – dziś jest chłodno или rześko, а не «świeżo».',
      'Fresh air is świeże powietrze, but a fresh morning is a chłodny or rześki one, not a świeży one.',
    ]
  ),
  ostry: page(
    [
      'Nóż, papryczka chili albo zakręt. Z każdym trzeba uważać.',
      'Таким бывает нож, перец чили и поворот. С каждым лучше поосторожнее.',
      'A knife, a chilli pepper or a bend in the road. Be careful with all three.',
    ],
    [
      ['*ostry* nóż', 'острый нож', 'a sharp knife'],
      ['*ostra* papryka', 'острый перец', 'hot pepper'],
      ['*ostre* sosy', 'острые соусы', 'hot sauces'],
      ['bez *ostrych* przypraw', 'без острых специй', 'without hot spices'],
      ['*ostry* zakręt', 'крутой поворот', 'a sharp bend'],
    ],
    [
      [
        'Po *ostrym* curry Dzejson płakał i mówił, że to ze wzruszenia.',
        'После острого карри Джейсон плакал и говорил, что это от избытка чувств.',
        'After a hot curry Dzejson was in tears and said he was simply moved.',
      ],
      [
        'Weź *ostrzejszy* nóż, bo tym można najwyżej pogłaskać pomidora.',
        'Возьми нож поострее: этим можно разве что погладить помидор.',
        'Take a sharper knife, because all you can do with this one is stroke the tomato.',
      ],
      [
        'Zapowiadają *ostrą* zimę, więc pan Rudek już w sierpniu kupił trzeci koc.',
        'Обещают суровую зиму, так что Рудек ещё в августе купил третий плед.',
        'They’re forecasting a harsh winter, so Rudek bought a third blanket back in August.',
      ],
    ],
    [
      ['*ostry* ból', 'острая боль', 'a sharp pain'],
      ['*ostre* światło', 'резкий свет', 'harsh light'],
      ['*ostry* dyżur', 'дежурство больницы для экстренных случаев', 'A&E, the emergency room'],
    ],
    [
      'Где в русском «крутой», «суровый» или «резкий», в польском часто ostry: ostry zakręt, ostra zima, ostre światło.',
      'Hot has two words here: ostra zupa burns because of the chilli, gorąca zupa because it’s just off the stove.',
    ]
  ),
  kwaśny: page(
    [
      'Taki jest smak cytryny i taka jest mina po przegranym meczu.',
      'Такой вкус у лимона и такое лицо после проигранного матча.',
      'The taste of a lemon, and the look on your face after a lost match.',
    ],
    [
      ['*kwaśne* jabłko', 'кислое яблоко', 'a sour apple'],
      ['*kwaśny* sok', 'кислый сок', 'sour juice'],
      ['*kwaśna* śmietana', 'сметана', 'sour cream'],
      ['nie lubię *kwaśnych* cukierków', 'не люблю кислые конфеты', 'I don’t like sour sweets'],
      ['mleko zrobiło się *kwaśne*', 'молоко скисло', 'the milk has gone sour'],
    ],
    [
      [
        'Zupa ogórkowa musi być *kwaśna*, a kucharz niekoniecznie.',
        'Огуречный суп должен быть кислым, а повар – не обязательно.',
        'Pickled cucumber soup has to be sour, but the cook doesn’t.',
      ],
      [
        'Do szarlotki najlepsze są *kwaśne* jabłka, a Szarlotka sprawdza każde osobiście.',
        'Для шарлотки лучше всего кислые яблоки, и Шарлотка проверяет каждое лично.',
        'Sour apples are best for an apple pie, and Szarlotka checks every one in person.',
      ],
      [
        'Wszyscy wyszli z zebrania z *kwaśnymi* minami, tylko szef był z siebie zadowolony.',
        'Все вышли с собрания с кислыми лицами, только начальник был собой доволен.',
        'Everybody left the meeting with a sour face, only the boss was pleased with himself.',
      ],
    ],
    [
      ['*kwaśna* mina', 'кислая мина', 'a sour face'],
      ['*kwaśne* mleko', 'простокваша, кислое молоко', 'sour milk'],
      ['*kwaśny* deszcz', 'кислотный дождь', 'acid rain'],
    ],
    [
      'Квашеная капуста – kiszona kapusta, солёные огурцы – ogórki kiszone, хотя на вкус они и kwaśne.',
      'Cucumbers pickled in brine are ogórki kiszone and sauerkraut is kiszona kapusta, though the taste of both is kwaśny.',
    ]
  ),
  przekąska: page(
    [
      'Coś małego między śniadaniem a obiadem. I między obiadem a kolacją.',
      'Что-то небольшое между завтраком и обедом. И между обедом и ужином.',
      'Something small between breakfast and lunch. And between lunch and dinner.',
    ],
    [
      ['zdrowa *przekąska*', 'полезный перекус', 'a healthy snack'],
      ['mam ochotę na *przekąskę*', 'хочется перекусить', 'I feel like a snack'],
      ['słone *przekąski*', 'солёные закуски', 'savoury snacks'],
      ['kilka *przekąsek* na drogę', 'немного еды в дорогу', 'a few snacks for the journey'],
      ['talerz z *przekąskami*', 'тарелка с закусками', 'a plate of snacks'],
    ],
    [
      [
        'Wzięliśmy *przekąski* na całą podróż i zjedliśmy je, zanim pociąg ruszył.',
        'Мы взяли еды на всю дорогу и съели её, пока поезд ещё стоял.',
        'We took snacks for the whole journey and ate them before the train left.',
      ],
      [
        'Marchewka to zdrowa *przekąska*, dlatego tak długo leży w lodówce.',
        'Морковка – полезный перекус, поэтому она так долго лежит в холодильнике.',
        'A carrot is a healthy snack, which is why it’s been in the fridge for so long.',
      ],
      [
        'Po trzeciej *przekąsce* goście zauważyli, że jedzą dekorację stołu.',
        'После третьей закуски гости заметили, что едят украшение стола.',
        'After the third snack the guests noticed that they were eating the table decorations.',
      ],
    ],
    [
      ['drobna *przekąska*', 'лёгкий перекус', 'a light snack'],
      ['zimne *przekąski*', 'холодные закуски', 'cold snacks'],
      ['*przekąska* na ciepło', 'горячая закуска', 'a hot snack'],
    ],
    [
      'Закуска перед главным блюдом в меню – przystawka. Przekąska – это перекус на ходу или закуски на вечеринке.',
      'On a restaurant menu a starter is a przystawka. A przekąska is a snack, or something to nibble at a party.',
    ]
  ),
  posiłek: page(
    [
      'Śniadanie, obiad albo kolacja. Lodówka o północy się nie liczy.',
      'Завтрак, обед или ужин. Холодильник в полночь не считается.',
      'Breakfast, lunch or dinner. The fridge at midnight doesn’t count.',
    ],
    [
      ['ciepły *posiłek*', 'горячая еда', 'a hot meal'],
      ['trzy *posiłki* dziennie', 'еда три раза в день', 'three meals a day'],
      [
        'umyć ręce przed *posiłkiem*',
        'вымыть руки перед едой',
        'to wash one’s hands before a meal',
      ],
      ['po każdym *posiłku*', 'после каждого приёма пищи', 'after every meal'],
      ['pora *posiłków*', 'время еды', 'mealtimes'],
    ],
    [
      [
        'Hotel zapewnia dwa *posiłki* dziennie, a trzeci trzeba wynieść ze śniadania.',
        'Отель кормит два раза в день, а еду на третий надо унести с завтрака.',
        'The hotel provides two meals a day, and the third you have to smuggle out of breakfast.',
      ],
      [
        'Syrop proszę pić przed *posiłkiem*, bo potem nie ma już na niego miejsca.',
        'Сироп надо пить перед едой, потому что потом для него уже нет места.',
        'Please take the syrup before meals, because afterwards there’s no room for it.',
      ],
      [
        'Pierwszy ciepły *posiłek* zjadłam dziś o dwudziestej i była to herbata.',
        'Первая горячая еда за день была у меня в восемь вечера, и это был чай.',
        'I had my first hot meal today at eight in the evening, and it was tea.',
      ],
    ],
    [
      ['przygotować *posiłek*', 'приготовить еду', 'to prepare a meal'],
      ['wspólny *posiłek*', 'еда за общим столом', 'a meal together'],
      ['lekki *posiłek*', 'лёгкая еда', 'a light meal'],
    ],
    [
      'Слово немного официальное, дома скажут obiad, kolacja или coś do jedzenia. А posiłki – ещё и подкрепление: wezwać posiłki.',
      'It’s a slightly formal word, at home people say obiad or coś do jedzenia. And posiłki can also be reinforcements.',
    ]
  ),
  napiwek: page(
    [
      'Pieniądze dla kelnera ponad rachunek. Zwykle około dziesięciu procent i uśmiech.',
      'Деньги официанту сверх счёта. Обычно около десяти процентов и улыбка.',
      'Money for the waiter on top of the bill. Usually about ten per cent and a smile.',
    ],
    [
      ['zostawić *napiwek*', 'оставить чаевые', 'to leave a tip'],
      ['nie zostawić *napiwku*', 'не оставить чаевых', 'to leave no tip'],
      ['rachunek z *napiwkiem*', 'счёт вместе с чаевыми', 'the bill with the tip'],
      ['słoik na *napiwki*', 'банка для чаевых', 'a tip jar'],
      ['żyć z *napiwków*', 'жить на чаевые', 'to live on tips'],
    ],
    [
      [
        'Dziesięć procent *napiwku* to norma, ale za takie pierogi można dać więcej.',
        'Десять процентов чаевых – это норма, но за такие вареники можно дать и больше.',
        'Ten per cent is the usual tip, but pierogi like these deserve more.',
      ],
      [
        'Taksówkarz dostał *napiwek* za to, że przez całą drogę milczał.',
        'Таксист получил чаевые за то, что всю дорогу молчал.',
        'The taxi driver got a tip for saying nothing all the way.',
      ],
      [
        'Płacę kartą, więc *napiwek* zbieram po wszystkich kieszeniach.',
        'Плачу картой, поэтому чаевые собираю по всем карманам.',
        'I’m paying by card, so I’m hunting for the tip in all my pockets.',
      ],
    ],
    [
      ['dać *napiwek* kelnerowi', 'дать чаевые официанту', 'to tip the waiter'],
      ['hojny *napiwek*', 'щедрые чаевые', 'a generous tip'],
      [
        '*napiwek* wliczony w rachunek',
        'чаевые включены в счёт',
        'the tip is included in the bill',
      ],
    ],
    [
      'Чаевые – множественное число, а по-польски это один napiwek. И осторожно: dziękuję при оплате могут понять как «сдачи не надо».',
      'Careful: if you say dziękuję as you hand over the money, the waiter may take it as “keep the change”.',
    ]
  ),
  patelnia: page(
    [
      'Płaska, z długą rączką, do jajek i naleśników. W filmach także do obrony.',
      'Плоская, с длинной ручкой, для яиц и блинов. В фильмах – ещё и для самообороны.',
      'Flat, with a long handle, for eggs and pancakes. In films also for self-defence.',
    ],
    [
      ['duża *patelnia*', 'большая сковорода', 'a big frying pan'],
      ['jajka na *patelni*', 'яйца на сковороде', 'eggs in a frying pan'],
      ['umyć *patelnię*', 'помыть сковороду', 'to wash the frying pan'],
      ['ogień pod *patelnią*', 'огонь под сковородой', 'the flame under the pan'],
      ['dwie *patelnie*', 'две сковороды', 'two frying pans'],
    ],
    [
      [
        'Teodor ma osobną *patelnię* do naleśników i nikomu nie wolno smażyć na niej ryby.',
        'У Теодора отдельная сковорода для блинов, и никому нельзя жарить на ней рыбу.',
        'Teodor has a separate pan for pancakes, and nobody is allowed to fry fish in it.',
      ],
      [
        'Przypaloną *patelnię* zostawiłem w zlewie, żeby odmokła. To było w poniedziałek.',
        'Пригоревшая сковорода осталась в раковине отмокать. Это было в понедельник.',
        'I left the burnt pan in the sink to soak. That was on Monday.',
      ],
      [
        'W lipcu rynek jest gorący jak *patelnia*, a kelnerzy noszą już tylko wodę.',
        'В июле площадь раскалена как сковорода, а официанты разносят одну воду.',
        'In July the market square is as hot as a frying pan, and the waiters carry nothing but water.',
      ],
    ],
    [
      ['rozgrzać *patelnię*', 'разогреть сковороду', 'to heat up the pan'],
      ['*patelnia* z pokrywką', 'сковорода с крышкой', 'a frying pan with a lid'],
      ['żeliwna *patelnia*', 'чугунная сковорода', 'a cast-iron pan'],
    ],
    [
      'Пять сковородок – pięć patelni: форма та же, что в na patelni. А в чём варят суп – это уже garnek.',
      'You fry in a pan, but in Polish on it: na patelni. And five pans are pięć patelni.',
    ]
  ),
  garnek: page(
    [
      'Głęboki, z dwoma uszami i pokrywką. Zupa mieszka w nim do środy.',
      'Глубокая, с двумя ручками и крышкой. Суп живёт в ней до среды.',
      'Deep, with two handles and a lid. The soup lives in it until Wednesday.',
    ],
    [
      ['duży *garnek*', 'большая кастрюля', 'a big pot'],
      ['wlać wodę do *garnka*', 'налить воду в кастрюлю', 'to pour water into the pot'],
      [
        'zostało coś w *garnku*?',
        'в кастрюле что-нибудь осталось?',
        'is there anything left in the pot?',
      ],
      ['myć *garnki*', 'мыть кастрюли', 'to wash the pots'],
      ['stać nad *garnkami*', 'стоять у плиты', 'to stand over the stove'],
    ],
    [
      [
        'Rosół gotuje się w *garnku* od rana, a cała rodzina udaje, że wpadła przypadkiem.',
        'Бульон с утра варится в кастрюле, а вся семья делает вид, что зашла случайно.',
        'The broth has been simmering in the pot since morning, and the whole family pretends they just happened to drop in.',
      ],
      [
        'Syn sąsiadów gra na *garnkach* i niestety robi postępy.',
        'Соседский сын играет на кастрюлях и, к сожалению, делает успехи.',
        'The neighbours’ son plays the saucepans and, unfortunately, he’s getting better.',
      ],
      [
        'Kto zjadł zupę i wstawił pusty *garnek* z powrotem do lodówki?',
        'Кто съел суп и поставил пустую кастрюлю обратно в холодильник?',
        'Who ate the soup and put the empty pot back in the fridge?',
      ],
    ],
    [
      ['*garnek* zupy', 'кастрюля супа', 'a pot of soup'],
      ['*garnek* z pokrywką', 'кастрюля с крышкой', 'a pot with a lid'],
      ['zestaw *garnków*', 'набор кастрюль', 'a set of pots'],
    ],
    [
      'Похоже на «горшок», но цветы в garnku не растут: для них есть doniczka. А горшок для малыша – nocnik.',
      'It’s only a pot for cooking. A plant pot is a doniczka, and a teapot is a czajniczek.',
    ]
  ),
};
