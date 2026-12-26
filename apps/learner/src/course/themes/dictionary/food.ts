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
  mąka: page(
    [
      'Biały proszek ze zboża, z którego robi się chleb i pierogi.',
      'Белый порошок из зерна, из него пекут хлеб и лепят вареники.',
      'A white powder made from grain, the start of bread and dumplings.',
    ],
    [
      ['*mąka* pszenna', 'пшеничная мука', 'wheat flour'],
      ['kilo *mąki*', 'килограмм муки', 'a kilo of flour'],
      ['posyp stolnicę *mąką*', 'посыпь доску мукой', 'dust the board with flour'],
      ['cały w *mące*', 'весь в муке', 'covered in flour'],
      ['trzy rodzaje *mąki*', 'три вида муки', 'three kinds of flour'],
    ],
    [
      [
        'Do naleśników wystarczy *mąka*, mleko, jajka i szczypta soli.',
        'Для блинчиков нужны только мука, молоко, яйца и щепотка соли.',
        'For pancakes all you need is flour, milk, eggs and a pinch of salt.',
      ],
      [
        'Profesor wrócił z kuchni cały w *mące*, chociaż miał tylko zaparzyć herbatę.',
        'Профессор вернулся из кухни весь в муке, хотя должен был только заварить чай.',
        'The professor came back from the kitchen covered in flour, though he had only gone to make tea.',
      ],
      [
        'W sklepie zabrakło *mąki*, więc pieczenie przełożyliśmy na jutro.',
        'В магазине кончилась мука, и выпечку мы отложили до завтра.',
        'The shop had run out of flour, so we put the baking off until tomorrow.',
      ],
    ],
    [
      ['*mąka* ziemniaczana', 'картофельный крахмал', 'potato starch'],
      ['przesiać *mąkę*', 'просеять муку', 'to sift flour'],
    ],
    [
      'Мука – mąka, а мучение – męka. Различается одна гласная, а настроение совсем разное.',
      'Mąka is flour, męka is torment. One vowel apart, a whole mood apart.',
    ]
  ),
  ciasto: page(
    [
      'Mąka z wodą lub jajkiem przed pieczeniem, a po upieczeniu słodki wypiek.',
      'И сырое тесто, и готовый сладкий пирог.',
      'Both the raw dough and the sweet cake that comes out of the oven.',
    ],
    [
      ['*ciasto* drożdżowe', 'дрожжевое тесто; дрожжевой пирог', 'yeast dough, a yeast cake'],
      ['kawałek *ciasta*', 'кусок пирога', 'a piece of cake'],
      ['pachnie *ciastem*', 'пахнет пирогом', 'it smells of cake'],
      ['ryba w *cieście*', 'рыба в кляре', 'fish in batter'],
      ['stół pełen *ciast*', 'стол, заставленный пирогами', 'a table full of cakes'],
    ],
    [
      [
        'Upiekłam *ciasto* ze śliwkami, wpadnij na kawę po pracy.',
        'Я испекла пирог со сливами, заходи на кофе после работы.',
        'I’ve baked a plum cake, drop in for a coffee after work.',
      ],
      [
        'Po takim kawałku *ciasta* pan Rudek musi się położyć, a po dwóch nawet nie protestuje przeciwko hałasowi.',
        'После такого куска пирога Рудеку надо прилечь, а после двух он даже не возмущается из-за шума.',
        'After a slice of cake like that Rudek has to lie down, and after two he doesn’t even complain about the noise.',
      ],
      [
        'Zostaw *ciasto* pod ściereczką, aż wyraźnie urośnie.',
        'Оставь тесто под полотенцем, пока оно заметно не поднимется.',
        'Leave the dough under a cloth until it has visibly risen.',
      ],
    ],
    [
      ['zagnieść *ciasto*', 'замесить тесто', 'to knead dough'],
      ['upiec *ciasto*', 'испечь пирог', 'to bake a cake'],
    ],
    [
      'Польское ciasto – и тесто, и пирог. Пирожное или печенье – ciastko, это уже другое слово.',
      'Ciasto is dough or a whole cake. A small pastry or a biscuit is ciastko.',
    ]
  ),
  śmietana: page(
    [
      'Gęsty, biały i lekko kwaśny produkt z mleka, dobry do zup i sosów.',
      'Густая, белая, чуть кислая заправка из молока для супов и соусов.',
      'A thick, white, slightly sour thing made from milk, for soups and sauces.',
    ],
    [
      ['gęsta *śmietana*', 'густая сметана', 'thick sour cream'],
      ['kubek *śmietany*', 'стаканчик сметаны', 'a pot of sour cream'],
      ['ogórki ze *śmietaną*', 'огурцы со сметаной', 'cucumbers in sour cream'],
      ['dodaj *śmietanę* na końcu', 'добавь сметану в конце', 'add the cream at the end'],
    ],
    [
      [
        'Kup po drodze *śmietanę*, najlepiej osiemnastkę.',
        'Купи по дороге сметану, лучше восемнадцатипроцентную.',
        'Pick up some sour cream on the way, ideally the eighteen per cent one.',
      ],
      [
        'Bez *śmietany* ten sos smakuje jak przeprosiny bez kwiatów.',
        'Без сметаны этот соус – как извинения без цветов.',
        'Without the cream this sauce is like an apology without flowers.',
      ],
      [
        'Wlewaj *śmietanę* powoli, bo inaczej zrobią się grudki.',
        'Вливай сметану медленно, иначе появятся комочки.',
        'Pour the cream in slowly, or it will go lumpy.',
      ],
    ],
    [
      ['bita *śmietana*', 'взбитые сливки', 'whipped cream'],
      ['zupa zabielana *śmietaną*', 'суп, забеленный сметаной', 'soup finished with sour cream'],
    ],
    [
      'Сливки – это śmietanka, а взбитые сливки по-польски – bita śmietana, без уменьшительного.',
      'Cream for coffee is śmietanka, but whipped cream is bita śmietana.',
    ]
  ),
  twaróg: page(
    [
      'Biały, kruchy ser ze zsiadłego mleka. Można go jeść na słono i na słodko.',
      'Белый рассыпчатый сыр из кислого молока, его едят и с солью, и с сахаром.',
      'A white crumbly cheese from soured milk, good with salt or with sugar.',
    ],
    [
      ['świeży *twaróg*', 'свежий творог', 'fresh curd cheese'],
      ['kostka *twarogu*', 'брусок творога', 'a block of curd cheese'],
      ['kanapka z *twarogiem*', 'бутерброд с творогом', 'a curd cheese sandwich'],
      ['stoisko z *twarogami*', 'прилавок с разными видами творога', 'a stall of curd cheeses'],
    ],
    [
      [
        'Na śniadanie jem *twaróg* z rzodkiewką i szczypiorkiem.',
        'На завтрак я ем творог с редиской и зелёным луком.',
        'For breakfast I have curd cheese with radishes and chives.',
      ],
      [
        'Dzejson dodaje *twarogu* do wszystkiego i nazywa to kuchnią sportowca.',
        'Джейсон добавляет творог во всё подряд и называет это спортивной кухней.',
        'Dzejson puts curd cheese into everything and calls it an athlete’s cuisine.',
      ],
      [
        'Pani na targu pozwala spróbować *twarogu*, zanim go zapakuje.',
        'Продавщица на рынке даёт попробовать творог, прежде чем его завернуть.',
        'The woman at the market lets you taste the curd cheese before she wraps it.',
      ],
    ],
    [
      ['*twaróg* półtłusty', 'полужирный творог', 'medium-fat curd cheese'],
      ['sernik z *twarogu*', 'чизкейк из творога', 'a cheesecake made with curd cheese'],
    ],
    [
      'Ó остаётся только в начальной форме: twaróg, но twarogu, z twarogiem.',
      'The ó lives only in the basic form: twaróg, but twarogu, z twarogiem.',
    ]
  ),
  czosnek: page(
    [
      'Małe białe ząbki o bardzo mocnym zapachu, dobre do sosów i mięsa.',
      'Маленькие белые зубчики с сильным запахом, хороши для соусов и мяса.',
      'Small white cloves with a strong smell, good in sauces and with meat.',
    ],
    [
      ['ząbek *czosnku*', 'зубчик чеснока', 'a clove of garlic'],
      ['chleb z *czosnkiem*', 'хлеб с чесноком', 'garlic bread'],
      ['dodaj *czosnek*', 'добавь чеснок', 'add the garlic'],
      [
        'dzięki *czosnkowi* sos ma smak',
        'благодаря чесноку у соуса есть вкус',
        'the garlic gives the sauce its flavour',
      ],
    ],
    [
      [
        'Obierz dwa ząbki *czosnku* i drobno je posiekaj.',
        'Почисти два зубчика чеснока и мелко их поруби.',
        'Peel two cloves of garlic and chop them finely.',
      ],
      [
        'Bociana przed koncertem nie je *czosnku*, z szacunku dla tenora.',
        'Перед концертом Бочана не ест чеснок – из уважения к тенору.',
        'Bociana eats no garlic before a concert, out of respect for the tenor.',
      ],
      [
        'Smaż *czosnek* krótko, bo przypalony robi się gorzki.',
        'Обжаривай чеснок недолго: подгоревший становится горьким.',
        'Fry the garlic only briefly, because burnt garlic turns bitter.',
      ],
    ],
    [
      ['główka *czosnku*', 'головка чеснока', 'a head of garlic'],
      ['sos z *czosnkiem*', 'соус с чесноком', 'a sauce with garlic'],
    ]
  ),
  kapusta: page(
    [
      'Duża okrągła głowa z liści. Można ją gotować, dusić albo kisić.',
      'Большой круглый кочан из листьев: его варят, тушат или квасят.',
      'A big round head of leaves that you can boil, stew or pickle.',
    ],
    [
      ['*kapusta* kiszona', 'квашеная капуста', 'sauerkraut'],
      ['surówka z *kapusty*', 'салат из свежей капусты', 'coleslaw'],
      ['pierogi z *kapustą*', 'вареники с капустой', 'cabbage dumplings'],
      ['poszatkuj *kapustę*', 'нашинкуй капусту', 'shred the cabbage'],
    ],
    [
      [
        'Po zimie znów mam ochotę na młodą *kapustę* z koperkiem.',
        'После зимы снова хочется молодой капусты с укропом.',
        'After the winter I’m longing for young cabbage with dill again.',
      ],
      [
        'Teodor policzył, że z jednej główki *kapusty* wychodzi surówka na cały tydzień, i tego się trzyma.',
        'Теодор подсчитал, что из одного кочана капусты выходит салат на всю неделю, и строго этого держится.',
        'Teodor worked out that one head of cabbage makes a week of coleslaw, and he is sticking to it.',
      ],
      [
        'Gołąbki to mięso z ryżem zawinięte w liście *kapusty*.',
        'Голубцы – это мясо с рисом, завёрнутое в капустные листья.',
        'Gołąbki are meat and rice wrapped in cabbage leaves.',
      ],
    ],
    [
      ['*kapusta* pekińska', 'пекинская капуста', 'Chinese cabbage'],
      ['*kapusta* z grochem', 'капуста с горохом', 'cabbage with split peas'],
    ]
  ),
  wędlina: page(
    [
      'Szynka, kiełbasa i inne gotowe wyroby z mięsa, zwykle na kanapki.',
      'Ветчина, колбаса и прочее готовое мясное, обычно на бутерброды.',
      'Ham, sausage and other ready meat products, usually for sandwiches.',
    ],
    [
      ['świeża *wędlina*', 'свежая колбаса или ветчина', 'fresh cold meats'],
      ['stoisko z *wędlinami*', 'колбасный отдел', 'the cold meat counter'],
      ['dwadzieścia deka *wędliny*', 'двести граммов нарезки', 'two hundred grams of cold meat'],
      ['nie jem *wędlin*', 'я не ем колбасных изделий', 'I don’t eat cold meats'],
    ],
    [
      [
        'Przy stoisku z *wędliną* stała kolejka aż do nabiału.',
        'Очередь в колбасный отдел тянулась до самых молочных продуктов.',
        'The queue at the cold meat counter stretched all the way to the dairy section.',
      ],
      [
        'Poproszę tę *wędlinę* w cienkich plasterkach, piętnaście deka.',
        'Мне вот эту ветчину тонкими ломтиками, сто пятьдесят граммов.',
        'A hundred and fifty grams of that one, thinly sliced, please.',
      ],
      [
        'Karolina przestała jeść *wędliny* i teraz opowiada o hummusie na antenie.',
        'Каролина перестала есть колбасу и теперь рассказывает в эфире про хумус.',
        'Karolina has given up cold meats and now talks about hummus on air.',
      ],
    ],
    [
      ['plasterek *wędliny*', 'ломтик колбасы или ветчины', 'a slice of cold meat'],
      ['domowe *wędliny*', 'домашние колбасы и копчёности', 'home-made cured meats'],
    ]
  ),
  wołowina: page(
    [
      'Mięso z krowy lub byka, dobre na rosół, gulasz i tatara.',
      'Мясо коровы или быка: для бульона, гуляша и тартара.',
      'Meat from a cow or a bull, good for broth, stew and tartare.',
    ],
    [
      ['chuda *wołowina*', 'постная говядина', 'lean beef'],
      ['kilo *wołowiny*', 'килограмм говядины', 'a kilo of beef'],
      ['gulasz z *wołowiną*', 'гуляш с говядиной', 'a beef goulash'],
      ['podsmaż *wołowinę*', 'обжарь говядину', 'brown the beef'],
    ],
    [
      [
        'Do rosołu wkładam kurczaka i kawałek *wołowiny*.',
        'В бульон я кладу курицу и кусок говядины.',
        'I put a chicken and a piece of beef into the broth.',
      ],
      [
        '*Wołowina* znów podrożała, więc w tym tygodniu gulasz udają pieczarki.',
        'Говядина опять подорожала, так что на этой неделе гуляш изображают шампиньоны.',
        'Beef has gone up again, so this week mushrooms are playing the part of goulash.',
      ],
      [
        'Teodor gotuje *wołowinę* z termometrem i arkuszem kalkulacyjnym.',
        'Теодор готовит говядину с термометром и таблицей в компьютере.',
        'Teodor cooks beef with a thermometer and a spreadsheet.',
      ],
    ],
    [
      ['*wołowina* na gulasz', 'говядина для гуляша', 'stewing beef'],
      ['mielona *wołowina*', 'говяжий фарш', 'minced beef'],
    ]
  ),
  miód: page(
    [
      'Słodki, gęsty i złoty, robią go pszczoły. Dobry do herbaty i na kanapkę.',
      'Сладкий, густой, золотистый, его делают пчёлы. Хорош и в чай, и на бутерброд.',
      'The sweet, thick, golden stuff that bees make, good in tea and on bread.',
    ],
    [
      ['słoik *miodu*', 'банка мёда', 'a jar of honey'],
      ['herbata z *miodem*', 'чай с мёдом', 'tea with honey'],
      ['ciasteczka na *miodzie*', 'печенье на меду', 'honey biscuits'],
      ['*miód* lipowy', 'липовый мёд', 'lime blossom honey'],
      ['stoisko z *miodami*', 'прилавок с разными сортами мёда', 'a stall selling honeys'],
    ],
    [
      [
        'Szarlotka robi piernik na prawdziwym *miodzie* i zaczyna już w listopadzie.',
        'Шарлотка печёт пряник на настоящем меду и начинает уже в ноябре.',
        'Szarlotka makes her gingerbread with real honey and starts as early as November.',
      ],
      [
        'Kiedy boli mnie gardło, piję ciepłe mleko z *miodem*.',
        'Когда у меня болит горло, я пью тёплое молоко с мёдом.',
        'When my throat hurts, I drink warm milk with honey.',
      ],
      [
        'Ten *miód* stwardniał tak, że zgięła się na nim łyżeczka.',
        'Этот мёд так засахарился, что об него погнулась ложечка.',
        'This honey has set so hard that it bent the teaspoon.',
      ],
    ],
    [
      ['*miód* wielokwiatowy', 'цветочный мёд', 'wildflower honey'],
      ['*miód* pitny', 'медовуха', 'mead'],
    ],
    [
      'Ó есть только в начальной форме: miód, но miodu, z miodem, w miodzie.',
      'The ó is only in the basic form: miód, but miodu, z miodem, w miodzie.',
    ]
  ),
  śliwka: page(
    [
      'Fioletowy lub żółty owoc z pestką. Robi się z niego powidła.',
      'Фиолетовый или жёлтый плод с косточкой, из него варят повидло.',
      'A purple or yellow fruit with a stone, used for making plum butter.',
    ],
    [
      ['dojrzała *śliwka*', 'спелая слива', 'a ripe plum'],
      ['kompot ze *śliwek*', 'компот из слив', 'stewed plum drink'],
      ['ciasto ze *śliwkami*', 'пирог со сливами', 'a plum cake'],
      ['pestka w *śliwce*', 'косточка в сливе', 'the stone in a plum'],
      ['umyj *śliwki*', 'помой сливы', 'wash the plums'],
    ],
    [
      [
        'Przekrój *śliwki* na pół i wyjmij pestki.',
        'Разрежь сливы пополам и вынь косточки.',
        'Cut the plums in half and take out the stones.',
      ],
      [
        'Dzejson zjadł pół kilo *śliwek* i nazwał to lekką przekąską.',
        'Джейсон съел полкило слив и назвал это лёгким перекусом.',
        'Dzejson ate half a kilo of plums and called it a light snack.',
      ],
      [
        'Na targu pani dorzuciła mi jeszcze jedną *śliwkę* do równej wagi.',
        'На рынке продавщица добавила мне ещё одну сливу, чтобы вышло ровно.',
        'At the market the seller threw in one more plum to round up the weight.',
      ],
    ],
    [
      ['suszone *śliwki*', 'чернослив', 'prunes'],
      ['*śliwka* w czekoladzie', 'чернослив в шоколаде', 'a chocolate-covered prune'],
    ],
    [
      'Слива-плод – śliwka, а śliwa – это дерево. На рынке просят śliwki.',
      'The fruit is śliwka; śliwa is the tree. At the market you ask for śliwki.',
    ]
  ),
  obrać: page(
    [
      'Zdjąć nożem skórkę z owocu lub warzywa.',
      'Снять ножом кожуру с фрукта или овоща.',
      'To take the skin off a fruit or vegetable with a knife.',
    ],
    [
      ['*obierz* marchewkę', 'почисти морковку', 'peel the carrot'],
      [
        '*obieram* jabłka na szarlotkę',
        'я чищу яблоки для шарлотки',
        'I’m peeling apples for an apple pie',
      ],
      ['*obrała* wszystkie ziemniaki', 'она почистила всю картошку', 'she peeled all the potatoes'],
      ['łatwo się *obiera*', 'легко чистится', 'it peels easily'],
    ],
    [
      [
        'Ja *obiorę* cebulę, a ty nakryj do stołu i nie patrz, jak płaczę.',
        'Я почищу лук, а ты накрой на стол и не смотри, как я плачу.',
        'I’ll peel the onion, you lay the table and don’t watch me cry.',
      ],
      [
        'Pan Rudek *obiera* jabłko tak, żeby skórka się nie urwała, i nie wolno wtedy mówić.',
        'Рудек чистит яблоко так, чтобы кожура не порвалась, и в это время разговаривать нельзя.',
        'Rudek peels an apple so that the skin never breaks, and no talking is allowed meanwhile.',
      ],
      [
        'Młodych ziemniaków nie trzeba *obierać*, wystarczy je dobrze wyszorować.',
        'Молодую картошку чистить не нужно, достаточно хорошо отмыть.',
        'New potatoes needn’t be peeled, a good scrub is enough.',
      ],
    ],
    [
      ['*obrać* ze skórki', 'снять кожуру', 'to remove the skin'],
      ['*obierać* warzywa', 'чистить овощи', 'to peel vegetables'],
    ],
    [
      'Картошку и фрукты в польском не «чистят», а obierają: obierać ziemniaki. Czyścić – это про обувь или ковёр.',
      'Peeling is obierać. Czyścić is for cleaning things like shoes or a carpet.',
    ]
  ),
  mieszać: page(
    [
      'Ruszać łyżką, żeby wszystko się połączyło i nie przywarło.',
      'Водить ложкой, чтобы всё соединилось и не пристало ко дну.',
      'To move a spoon around so that things combine and don’t stick.',
    ],
    [
      ['*wymieszaj* mąkę z cukrem', 'смешай муку с сахаром', 'mix the flour with the sugar'],
      ['*mieszam* herbatę', 'я размешиваю чай', 'I’m stirring my tea'],
      ['dobrze *wymieszała* sos', 'она хорошо перемешала соус', 'she mixed the sauce well'],
      ['co chwilę *mieszaj*', 'то и дело помешивай', 'give it a stir every now and then'],
    ],
    [
      [
        'Wsyp kaszę do wrzątku i od razu *wymieszaj*.',
        'Всыпь крупу в кипяток и сразу перемешай.',
        'Tip the groats into boiling water and stir straight away.',
      ],
      [
        'Profesor *miesza* herbatę od dziesięciu minut, a cukier wciąż leży obok.',
        'Профессор уже десять минут размешивает чай, а сахар так и лежит рядом.',
        'The professor has been stirring his tea for ten minutes, and the sugar is still lying beside it.',
      ],
      [
        'Sałatkę *wymieszamy* tuż przed podaniem, żeby nie puściła soku.',
        'Салат перемешаем перед самой подачей, чтобы он не пустил сок.',
        'We’ll toss the salad just before serving, so it doesn’t go watery.',
      ],
    ],
    [
      ['*mieszać* łyżką', 'мешать ложкой', 'to stir with a spoon'],
      ['*wymieszać* składniki', 'смешать ингредиенты', 'to mix the ingredients'],
    ],
    [
      'Mieszać – это «мешать» ложкой. «Мешать кому-то» – przeszkadzać: nie przeszkadzaj mi.',
      'Mieszać is to stir. To disturb somebody is przeszkadzać.',
    ]
  ),
  podgrzać: page(
    [
      'Sprawić, żeby coś zimnego znowu było ciepłe, na przykład wczorajsza zupa.',
      'Сделать холодное тёплым, например вчерашний суп.',
      'To make something cold warm again, such as yesterday’s soup.',
    ],
    [
      ['*podgrzej* zupę', 'разогрей суп', 'heat the soup up'],
      ['*podgrzewam* mleko', 'я подогреваю молоко', 'I’m warming the milk'],
      [
        '*podgrzała* pierogi na patelni',
        'она разогрела вареники на сковороде',
        'she warmed up the dumplings in a pan',
      ],
      ['nie trzeba *podgrzewać*', 'разогревать не нужно', 'no need to heat it'],
    ],
    [
      [
        'Czy mogę gdzieś *podgrzać* jedzenie dla dziecka?',
        'Где здесь можно разогреть еду для ребёнка?',
        'Is there somewhere I can warm up food for my child?',
      ],
      [
        'Teodor *podgrzewa* obiad dokładnie dwie minuty i dziesięć sekund.',
        'Теодор разогревает обед ровно две минуты десять секунд.',
        'Teodor heats his dinner for exactly two minutes and ten seconds.',
      ],
      [
        '*Podgrzejemy* gołąbki, kiedy wszyscy wreszcie usiądą.',
        'Голубцы разогреем, когда все наконец сядут.',
        'We’ll heat up the cabbage rolls once everyone has finally sat down.',
      ],
    ],
    [
      ['*podgrzać* w mikrofalówce', 'разогреть в микроволновке', 'to heat in the microwave'],
      ['*podgrzewać* na małym ogniu', 'подогревать на слабом огне', 'to warm over a low heat'],
    ],
    [
      'Разогреть еду – podgrzać. А rozgrzać говорят про сковороду, духовку или замёрзшие руки.',
      'To heat up food is podgrzać. Rozgrzać is for a pan, an oven or frozen hands.',
    ]
  ),
  zamrozić: page(
    [
      'Włożyć jedzenie do zamrażarki, żeby długo się nie zepsuło.',
      'Убрать еду в морозилку, чтобы долго не портилась.',
      'To put food in the freezer so that it keeps for a long time.',
    ],
    [
      ['*zamroź* resztę', 'заморозь остатки', 'freeze the rest'],
      ['*zamrażam* truskawki', 'я замораживаю клубнику', 'I freeze strawberries'],
      ['*zamroziła* pierogi', 'она заморозила вареники', 'she froze the dumplings'],
      [
        'nie wolno *zamrażać* drugi raz',
        'замораживать повторно нельзя',
        'you mustn’t freeze it twice',
      ],
    ],
    [
      [
        'Chleb można *zamrozić* w kromkach i wyjmować po jednej.',
        'Хлеб можно заморозить ломтиками и доставать по одному.',
        'You can freeze bread in slices and take them out one at a time.',
      ],
      [
        'Szarlotka *zamraża* maliny latem, żeby w styczniu udawać lipiec.',
        'Летом Шарлотка замораживает малину, чтобы в январе изображать июль.',
        'Szarlotka freezes raspberries in summer so that she can pretend it’s July in January.',
      ],
      [
        'Pierogi *zamrozimy* na tacy, wtedy się nie skleją.',
        'Вареники заморозим на подносе, тогда они не слипнутся.',
        'We’ll freeze the dumplings on a tray, so they don’t stick together.',
      ],
    ],
    [
      ['*zamrozić* mięso', 'заморозить мясо', 'to freeze meat'],
      ['*zamrażać* na zimę', 'замораживать на зиму', 'to freeze for the winter'],
    ],
    [
      'Гласная меняется: zamrozić, zamrożę, но zamrażać, zamrażam. А морозилка – zamrażarka.',
      'The vowel changes: zamrozić, but zamrażać, and the freezer is zamrażarka.',
    ]
  ),
  posolić: page(
    ['Dodać sól do jedzenia.', 'Добавить в еду соль.', 'To add salt to food.'],
    [
      ['*posól* do smaku', 'посоли по вкусу', 'add salt to taste'],
      [
        'czy ktoś już *solił* ziemniaki?',
        'картошку уже кто-нибудь солил?',
        'has anyone salted the potatoes yet?',
      ],
      ['*posoliła* dwa razy', 'она посолила дважды', 'she salted it twice'],
      ['nie *solę* sałatki', 'салат я не солю', 'I don’t salt the salad'],
    ],
    [
      [
        '*Posól* wodę dopiero wtedy, kiedy zacznie się gotować.',
        'Посоли воду только тогда, когда она закипит.',
        'Don’t salt the water until it starts to boil.',
      ],
      [
        'Pan Rudek *soli* rosół, zanim go spróbuje, a potem jest oburzony.',
        'Рудек солит бульон, ещё не попробовав, а потом возмущается.',
        'Rudek salts his broth before tasting it and is then outraged.',
      ],
      [
        'Sos już *posoliłam*, więc drugi raz nie trzeba.',
        'Соус я уже посолила, так что второй раз не надо.',
        'I’ve already salted the sauce, so there’s no need to do it again.',
      ],
    ],
    [
      ['lekko *posolić*', 'слегка посолить', 'to salt lightly'],
      ['*solić* do smaku', 'солить по вкусу', 'to salt to taste'],
    ],
    [
      'Солёный на вкус – słony: słona zupa. В повелительном появляется ó: sól, posól.',
      'Salty is słony. The order has an ó: posól.',
    ]
  ),
  przypalić: page(
    [
      'Trzymać jedzenie za długo na ogniu, aż zrobi się czarne od spodu.',
      'Передержать еду на огне, так что снизу она почернеет.',
      'To leave food on the heat until it goes black underneath.',
    ],
    [
      ['nie *przypal* cebuli', 'смотри, чтобы лук не сгорел', 'don’t burn the onion'],
      ['*przypaliłam* ryż', 'у меня пригорел рис', 'I’ve burnt the rice'],
      [
        'zawsze *przypalam* naleśniki',
        'у меня вечно подгорают блины',
        'I always burn the pancakes',
      ],
      [
        'znowu *przypalała* kotlety',
        'у неё опять подгорали котлеты',
        'she was burning the cutlets again',
      ],
    ],
    [
      [
        'Mieszaj powidła, bo je *przypalisz* i garnek będzie do wyrzucenia.',
        'Помешивай повидло, а то пригорит, и кастрюлю придётся выбросить.',
        'Stir the plum butter, or you’ll burn it and the pot will be fit only for the bin.',
      ],
      [
        'Dzejson *przypalił* jajecznicę, bo ćwiczył przysiady przy kuchence.',
        'У Джейсона подгорела яичница, потому что он приседал у плиты.',
        'Dzejson burnt the scrambled eggs because he was doing squats by the cooker.',
      ],
      [
        'Ten garnek ma grube dno i nic w nim nie *przypalisz*.',
        'У этой кастрюли толстое дно, в ней ничего не пригорит.',
        'This pot has a thick bottom, so you won’t burn anything in it.',
      ],
    ],
    [
      ['*przypalić* garnek', 'сжечь кастрюлю', 'to scorch a pot'],
      ['*przypalić* obiad', 'спалить обед', 'to burn the dinner'],
    ],
    [
      '«Молоко пригорело» – mleko się przypaliło, а «молоко убежало» – mleko wykipiało.',
      'If milk has caught on the bottom, mleko się przypaliło. If it has boiled over, mleko wykipiało.',
    ]
  ),
  miska: page(
    [
      'Okrągłe naczynie, dużo głębsze niż talerz: na sałatkę, zupę albo ciasto.',
      'Круглая посуда, намного глубже тарелки: для салата, супа или теста.',
      'A round dish, much deeper than a plate, for salad, soup or dough.',
    ],
    [
      ['szklana *miska*', 'стеклянная миска', 'a glass bowl'],
      ['*miska* zupy', 'миска супа', 'a bowl of soup'],
      ['wymieszaj w *misce*', 'смешай в миске', 'mix it in a bowl'],
      ['przykryj *miskę*', 'накрой миску', 'cover the bowl'],
      ['komplet *misek*', 'набор мисок', 'a set of bowls'],
    ],
    [
      [
        'Wsyp mąkę do *miski* i zrób w środku dołek.',
        'Всыпь муку в миску и сделай в середине углубление.',
        'Put the flour in a bowl and make a well in the middle.',
      ],
      [
        'Karolina postawiła na biurku *miskę* orzechów i koledzy od razu polubili jej audycję.',
        'Каролина поставила на стол миску орехов, и коллегам сразу понравилась её передача.',
        'Karolina put a bowl of nuts on her desk, and her colleagues instantly took to her show.',
      ],
      [
        'Umyj tę *miskę*, zaraz będzie mi potrzebna.',
        'Помой эту миску, она мне сейчас понадобится.',
        'Wash that bowl, I’m about to need it.',
      ],
    ],
    [
      ['*miska* na sałatkę', 'салатница', 'a salad bowl'],
      ['głęboka *miska*', 'глубокая миска', 'a deep bowl'],
    ]
  ),
  czajnik: page(
    [
      'Gotuje wodę na herbatę i kawę, na prąd albo na gazie.',
      'В нём кипятят воду для чая и кофе, на электричестве или на газу.',
      'It boils water for tea and coffee, electric or on the gas.',
    ],
    [
      ['elektryczny *czajnik*', 'электрический чайник', 'an electric kettle'],
      ['woda z *czajnika*', 'вода из чайника', 'water from the kettle'],
      ['kamień w *czajniku*', 'накипь в чайнике', 'limescale in the kettle'],
      ['półka z *czajnikami*', 'полка с чайниками', 'a shelf of kettles'],
    ],
    [
      [
        'Wstaw *czajnik*, goście będą za pięć minut.',
        'Поставь чайник, гости придут через пять минут.',
        'Put the kettle on, the guests will be here in five minutes.',
      ],
      [
        'Nasz *czajnik* szumi tak, że nie słychać wiadomości.',
        'Наш чайник так шумит, что не слышно новостей.',
        'Our kettle is so loud that you can’t hear the news.',
      ],
      [
        'Teodor co miesiąc czyści *czajnik* z kamienia i zapisuje to w kalendarzu.',
        'Теодор каждый месяц чистит чайник от накипи и отмечает это в календаре.',
        'Teodor descales the kettle every month and puts it in his calendar.',
      ],
    ],
    [
      ['wstawić *czajnik*', 'поставить чайник', 'to put the kettle on'],
      ['*czajnik* z gwizdkiem', 'чайник со свистком', 'a whistling kettle'],
    ],
    [
      'Чайник для заварки – dzbanek или imbryk. Czajnik нужен, чтобы вскипятить воду.',
      'A teapot for brewing is dzbanek or imbryk; czajnik is what boils the water.',
    ]
  ),
  sztućce: page(
    [
      'Łyżki, widelce i noże do jedzenia, wszystkie razem.',
      'Ложки, вилки и ножи для еды, всё вместе.',
      'Spoons, forks and table knives, all together.',
    ],
    [
      ['czyste *sztućce*', 'чистые приборы', 'clean cutlery'],
      ['komplet *sztućców*', 'набор столовых приборов', 'a cutlery set'],
      ['brzęczeć *sztućcami*', 'звенеть вилками и ложками', 'to clatter the cutlery'],
      ['plamy na *sztućcach*', 'пятна на приборах', 'spots on the cutlery'],
    ],
    [
      [
        'Rozłóż *sztućce*: widelec po lewej, nóż po prawej.',
        'Разложи приборы: вилку слева, нож справа.',
        'Lay the cutlery: fork on the left, knife on the right.',
      ],
      [
        'Pan Rudek prosi, żeby nie brzęczeć *sztućcami*, bo właśnie drzemie po obiedzie.',
        'Рудек просит не звенеть приборами: он как раз дремлет после обеда.',
        'Rudek asks us not to clatter the cutlery, as he is having his after-dinner nap.',
      ],
      [
        'Zamówiłam jedzenie na wynos i zapomniałam poprosić o *sztućce*.',
        'Я заказала еду навынос и забыла попросить приборы.',
        'I ordered a takeaway and forgot to ask for cutlery.',
      ],
    ],
    [
      ['rozłożyć *sztućce*', 'разложить приборы', 'to lay the cutlery'],
      ['jednorazowe *sztućce*', 'одноразовые приборы', 'disposable cutlery'],
    ]
  ),
  surowy: page(
    [
      'Taki, którego jeszcze nie ugotowano ani nie upieczono. O człowieku: bardzo wymagający.',
      'Ещё не варёный и не печёный. А о человеке – строгий.',
      'Not yet cooked. Said of a person, it means strict.',
    ],
    [
      ['*surowy* ziemniak', 'сырая картофелина', 'a raw potato'],
      ['*surowe* mięso', 'сырое мясо', 'raw meat'],
      ['sałatka z *surowych* warzyw', 'салат из сырых овощей', 'a salad of raw vegetables'],
      ['*surowa* nauczycielka', 'строгая учительница', 'a strict teacher'],
    ],
    [
      [
        'Wolę *surową* marchewkę od gotowanej.',
        'Сырую морковку я люблю больше, чем варёную.',
        'I like carrots raw better than boiled.',
      ],
      [
        'Deskę po *surowym* mięsie umyj od razu gorącą wodą.',
        'Доску после сырого мяса сразу вымой горячей водой.',
        'Wash the board with hot water straight after raw meat.',
      ],
      [
        'Jury było tak *surowe*, że sernik Szarlotki dostał tylko dziewięć i pół.',
        'Жюри было таким строгим, что чизкейк Шарлотки получил всего девять с половиной.',
        'The judges were so strict that Szarlotka’s cheesecake got a mere nine and a half.',
      ],
    ],
    [
      ['*surowe* jajko', 'сырое яйцо', 'a raw egg'],
      ['*surowa* zima', 'суровая зима', 'a harsh winter'],
    ],
    [
      'Сырой про еду – surowy, а сырой про бельё или подвал – mokry, wilgotny.',
      'Surowy is uncooked; damp washing or a damp cellar is mokry or wilgotny.',
    ]
  ),
  gorzki: page(
    [
      'Taki smak ma mocna kawa bez cukru albo skórka grejpfruta.',
      'Такой вкус у крепкого кофе без сахара и у кожуры грейпфрута.',
      'The taste of strong coffee without sugar, or of grapefruit peel.',
    ],
    [
      ['*gorzka* czekolada', 'горький шоколад', 'dark chocolate'],
      ['*gorzki* smak', 'горький вкус', 'a bitter taste'],
      ['lekarstwo o *gorzkim* smaku', 'горькое на вкус лекарство', 'a bitter-tasting medicine'],
      ['*gorzkie* ogórki', 'горькие огурцы', 'bitter cucumbers'],
    ],
    [
      [
        'Wolę *gorzką* czekoladę, bo wtedy nikt mi jej nie podjada.',
        'Мне больше по душе горький шоколад: тогда его никто у меня не таскает.',
        'I prefer dark chocolate, because then nobody pinches it.',
      ],
      [
        'Ten ogórek jest *gorzki*, nie dawaj go do sałatki.',
        'Этот огурец горький, не клади его в салат.',
        'This cucumber is bitter, don’t put it in the salad.',
      ],
      [
        'Karolina ogłosiła *gorzką* prawdę: automat z kawą w radiu znów nie działa.',
        'Каролина объявила горькую правду: кофейный автомат на радио опять не работает.',
        'Karolina announced the bitter truth: the coffee machine at the radio station is out of order again.',
      ],
    ],
    [
      ['*gorzka* prawda', 'горькая правда', 'the bitter truth'],
      ['*gorzka* herbata', 'чай без сахара', 'tea without sugar'],
    ],
    [
      'Горький – gorzki, горячий – gorący. А «горькая» про чай по-польски значит просто без сахара.',
      'Gorzki is bitter, gorący is hot. Gorzka herbata simply means tea without sugar.',
    ]
  ),
  marchew: page(
    [
      'Pomarańczowe warzywo, które rośnie pod ziemią. Na co dzień prawie każdy mówi „marchewka”.',
      'Оранжевый овощ, который растёт в земле. В быту почти все говорят marchewka.',
      'An orange vegetable that grows under the ground. In everyday speech nearly everyone says marchewka.',
    ],
    [
      ['kroić *marchew* w kostkę', 'резать морковь кубиками', 'to dice carrots'],
      ['kilogram *marchwi*', 'килограмм моркови', 'a kilo of carrots'],
      [
        'kurczak z *marchwią* i ryżem',
        'курица с морковью и рисом',
        'chicken with carrots and rice',
      ],
      ['trzy duże *marchwie*', 'три крупные морковки', 'three large carrots'],
    ],
    [
      [
        'Zetrzyj *marchew* na tarce i wymieszaj ją z jabłkiem.',
        'Натри морковь на тёрке и смешай её с яблоком.',
        'Grate the carrots and mix them with apple.',
      ],
      [
        'Do tej zupy potrzebne są dwie *marchwie*, pietruszka i kawałek selera.',
        'Для этого супа нужны две морковки, корень петрушки и кусочек сельдерея.',
        'For this soup you need two carrots, a parsley root and a piece of celeriac.',
      ],
      [
        'Profesor całe lato podlewał śliczne zielone listki i dopiero jesienią odkrył pod nimi *marchew*.',
        'Профессор всё лето поливал красивые зелёные листочки и только осенью обнаружил под ними морковь.',
        'All summer the professor watered some pretty green leaves, and only in autumn did he discover the carrots underneath.',
      ],
    ],
    [
      ['tarta *marchew*', 'тёртая морковь', 'grated carrot'],
      ['sok z *marchwi*', 'морковный сок', 'carrot juice'],
    ],
    [
      'Перед окончаниями «e» выпадает: marchew, но marchwi, marchwią. И считать можно тем же словом: dwie marchwie – две морковки.',
      'The e drops out before an ending: marchew, but marchwi, marchwią. You can count them with the same word: dwie marchwie.',
    ]
  ),
  burak: page(
    [
      'Ciemnoczerwone warzywo, z którego robi się barszcz. Brudzi wszystko, czego dotknie.',
      'Тёмно-красный овощ, из которого варят борщ. Пачкает всё, к чему прикоснётся.',
      'The dark red vegetable that barszcz is made from. It stains everything it touches.',
    ],
    [
      ['ugotować *buraki*', 'сварить свёклу', 'to boil beetroot'],
      ['obrać kilo *buraków*', 'почистить килограмм свёклы', 'to peel a kilo of beetroot'],
      ['pół *buraka*', 'половина свёклы', 'half a beetroot'],
      ['sałatka z *burakiem* i serem', 'салат со свёклой и сыром', 'a beetroot and cheese salad'],
    ],
    [
      [
        'Owiń *buraki* w folię i piecz je przez godzinę.',
        'Заверни свёклу в фольгу и запекай её час.',
        'Wrap the beetroot in foil and bake it for an hour.',
      ],
      [
        'Kupiłem gotowane *buraki*, żeby nie pobrudzić kuchni. Pobrudziłem samochód.',
        'Я купил варёную свёклу, чтобы не испачкать кухню. Испачкал машину.',
        'I bought cooked beetroot so as not to make a mess of the kitchen. I made a mess of the car.',
      ],
      [
        'Pomyliłam imię nowej szefowej i zrobiłam się czerwona jak *burak*.',
        'Я перепутала имя новой начальницы и покраснела как рак.',
        'I got my new boss’s name wrong and went as red as a beetroot.',
      ],
    ],
    [
      ['czerwony jak *burak*', 'красный как рак', 'as red as a beetroot'],
      ['tarte *buraki*', 'тёртая свёкла', 'grated beetroot'],
    ],
    [
      'О человеке burak – слово грубое: «хам, невежа». А краснеют поляки не как рак, а как свёкла: czerwony jak burak.',
      'Said of a person, burak is an insult: somebody rude, with no manners.',
    ]
  ),
  sałata: page(
    [
      'Zielone liście, które jesz na surowo: na kanapce albo z oliwą i cytryną.',
      'Зелёные листья, которые едят сырыми: в бутерброде или с маслом и лимоном.',
      'Green leaves that you eat raw, in a sandwich or with oil and lemon.',
    ],
    [
      ['świeża *sałata* z targu', 'свежий салат с рынка', 'fresh lettuce from the market'],
      ['umyć *sałatę*', 'помыть салат', 'to wash the lettuce'],
      [
        'kanapka z *sałatą* i pomidorem',
        'бутерброд с салатом и помидором',
        'a lettuce and tomato sandwich',
      ],
      [
        'kurczak podany na *sałacie*',
        'курица на листьях салата',
        'chicken served on a bed of lettuce',
      ],
    ],
    [
      [
        '*Sałatę* wystarczy opłukać i osuszyć papierowym ręcznikiem.',
        'Салат достаточно ополоснуть и обсушить бумажным полотенцем.',
        'Just rinse the lettuce and pat it dry with kitchen paper.',
      ],
      [
        'Posiałam w ogródku *sałatę*, a ślimaki już przyszły na otwarcie bufetu.',
        'Я посеяла на огороде салат, а улитки уже пришли на открытие буфета.',
        'I sowed some lettuce in the garden, and the snails have already come for the opening of the buffet.',
      ],
      [
        'W lodówce została tylko *sałata*, więc dziś na kolację jest pizza.',
        'В холодильнике остался только салат, поэтому на ужин сегодня пицца.',
        'There’s only lettuce left in the fridge, so tonight we’re having pizza.',
      ],
    ],
    [
      ['główka *sałaty*', 'кочан салата', 'a head of lettuce'],
      ['liść *sałaty*', 'лист салата', 'a lettuce leaf'],
    ],
    [
      'Салат как блюдо – обычно sałatka: sałatka grecka, sałatka z tuńczykiem. А sałata – это сами листья.',
      'The dish in a bowl is usually sałatka, as in sałatka grecka. Sałata is the leaves themselves.',
    ]
  ),
  kasza: page(
    [
      'Ziarna, które gotujesz i jesz na obiad zamiast ziemniaków albo na śniadanie z mlekiem.',
      'Зёрна, которые варят и едят вместо картошки или на завтрак с молоком.',
      'Grains that you boil and eat instead of potatoes, or for breakfast with milk.',
    ],
    [
      ['*kasza* na sypko', 'рассыпчатая каша', 'groats cooked so that they don’t stick'],
      ['ugotować *kaszę*', 'сварить кашу', 'to cook groats'],
      ['torebka *kaszy*', 'пакетик крупы', 'a boil-in bag of groats'],
      ['gulasz z *kaszą*', 'гуляш с кашей', 'goulash with groats'],
      ['różne *kasze*', 'разные крупы', 'different kinds of groats'],
    ],
    [
      [
        'Do mięsa podać ryż, ziemniaki czy *kaszę*?',
        'К мясу подать рис, картошку или кашу?',
        'Would you like rice, potatoes or groats with the meat?',
      ],
      [
        'Zostawiłam *kaszę* na kuchence tylko na chwilę, a garnek moczy się już trzeci dzień.',
        'Я оставила кашу на плите всего на минутку, а кастрюля отмокает уже третий день.',
        'I only left the groats on the stove for a moment, and the pot has been soaking for three days.',
      ],
      [
        'W przedszkolu nikt nie lubił *kaszy* manny, a teraz wszyscy ją wspominamy.',
        'В детском саду манную кашу никто не любил, а теперь мы все её вспоминаем.',
        'Nobody liked semolina at nursery school, and now we all look back on it fondly.',
      ],
    ],
    [
      ['*kasza* gryczana', 'гречка', 'buckwheat'],
      ['*kasza* manna', 'манная каша, манка', 'semolina'],
    ],
    [
      'Овсяная каша – owsianka, а не kasza. А nie dać sobie w kaszę dmuchać значит «не давать себя в обиду».',
      'Porridge made from oats is owsianka. And somebody who nie da sobie w kaszę dmuchać won’t be pushed around.',
    ]
  ),
  truskawka: page(
    [
      'Słodki czerwony owoc z drobnymi pestkami na wierzchu. W Polsce sezon zaczyna się pod koniec maja.',
      'Сладкая красная ягода с крошечными семечками снаружи. Сезон в Польше начинается в конце мая.',
      'A sweet red fruit with tiny seeds on the outside. In Poland the season starts in late May.',
    ],
    [
      [
        'pierwsza *truskawka* w tym roku',
        'первая клубничка в этом году',
        'the first strawberry of the year',
      ],
      ['zbierać *truskawki*', 'собирать клубнику', 'to pick strawberries'],
      ['łubianka *truskawek*', 'корзинка клубники', 'a basket of strawberries'],
      ['koktajl z *truskawkami*', 'коктейль с клубникой', 'a strawberry milkshake'],
    ],
    [
      [
        'Czy te *truskawki* są polskie, czy z importu?',
        'Эта клубника польская или импортная?',
        'Are these strawberries Polish or imported?',
      ],
      [
        'Kilo *truskawek* nie dojechało do domu. Korek był długi.',
        'Килограмм клубники до дома не доехал. Пробка была длинная.',
        'A kilo of strawberries never made it home. It was a long traffic jam.',
      ],
      [
        'Latem Szarlotka podaje makaron z *truskawkami*, a goście z zagranicy myślą, że to pomyłka.',
        'Летом Шарлотка подаёт макароны с клубникой, и гости из-за границы думают, что это ошибка.',
        'In summer Szarlotka serves pasta with strawberries, and guests from abroad think it’s a mistake.',
      ],
    ],
    [
      ['*truskawki* ze śmietaną', 'клубника со сметаной', 'strawberries and cream'],
      ['sezon na *truskawki*', 'сезон клубники', 'strawberry season'],
    ],
    [
      'О ягодах говорят во множественном: lubię truskawki, kilo truskawek. А лесная земляника – это poziomka.',
      'The tiny wild strawberry from the forest has a name of its own: poziomka.',
    ]
  ),
  malina: page(
    [
      'Miękki, różowoczerwony owoc z kolczastego krzaka. Pije się z nim herbatę, kiedy łapie nas przeziębienie.',
      'Мягкая розово-красная ягода с колючего куста. Чай с ней пьют при простуде.',
      'A soft, pinkish-red fruit from a prickly bush. Poles have it in their tea when they’re getting a cold.',
    ],
    [
      ['sok z *malin*', 'малиновый сироп', 'raspberry syrup'],
      ['zerwać *malinę* z krzaka', 'сорвать малину с куста', 'to pick a raspberry off the bush'],
      ['ciasto z *malinami*', 'пирог с малиной', 'a raspberry cake'],
      ['jedna *malina* na torcie', 'одна малинка на торте', 'a single raspberry on the cake'],
    ],
    [
      [
        'Herbata z *malinami* nie leczy kataru, ale choruje się po niej przyjemniej.',
        'Чай с малиной насморк не лечит, но болеть с ним приятнее.',
        'Raspberry tea won’t cure a cold, but it makes being ill nicer.',
      ],
      [
        '*Maliny* szybko się psują, więc lepiej zjeść je dzisiaj.',
        'Малина быстро портится, поэтому лучше съесть её сегодня.',
        'Raspberries go off quickly, so we’d better eat them today.',
      ],
      [
        'Za domem rosną dzikie *maliny*, ale ptaki wstają wcześniej niż my.',
        'За домом растёт дикая малина, но птицы встают раньше нас.',
        'There are wild raspberries growing behind the house, but the birds get up earlier than we do.',
      ],
    ],
    [
      ['herbata z *malinami*', 'чай с малиной', 'tea with raspberries'],
      [
        'wpuścić kogoś w *maliny*',
        'обвести кого-то вокруг пальца',
        'to lead somebody up the garden path',
      ],
    ],
    [
      'Wpuścić kogoś w maliny – дословно «запустить в малинник»: обмануть, направить не туда.',
      'Wpuścić kogoś w maliny is literally “to let somebody into the raspberry bushes”: to mislead them.',
    ]
  ),
  wiśnia: page(
    [
      'Mała, ciemnoczerwona i kwaśna. Najlepsza w cieście, kompocie i dżemie.',
      'Маленькая, тёмно-красная и кислая. Лучше всего в пироге, компоте и варенье.',
      'Small, dark red and sour. At its best in cakes, compote and jam.',
    ],
    [
      ['kilogram *wiśni*', 'килограмм вишни', 'a kilo of sour cherries'],
      ['ciasto z *wiśniami*', 'пирог с вишней', 'a cherry cake'],
      ['wejść na *wiśnię*', 'залезть на вишню', 'to climb a cherry tree'],
      ['kwitnące *wiśnie*', 'цветущие вишни', 'cherry trees in blossom'],
    ],
    [
      [
        'Poproszę kawałek sernika z *wiśniami* i czarną kawę.',
        'Можно мне кусочек чизкейка с вишней и чёрный кофе?',
        'A slice of cherry cheesecake and a black coffee, please.',
      ],
      [
        'Na naszej starej *wiśni* jest co roku mało owoców i dużo szpaków.',
        'На нашей старой вишне каждый год мало ягод и много скворцов.',
        'Every year our old cherry tree has very few cherries and plenty of starlings.',
      ],
      [
        'Do kompotu z *wiśni* trzeba dodać sporo cukru.',
        'В вишнёвый компот нужно добавить побольше сахара.',
        'You need to add quite a lot of sugar to sour cherry compote.',
      ],
    ],
    [
      ['kompot z *wiśni*', 'вишнёвый компот', 'sour cherry compote'],
      ['*wiśnie* w czekoladzie', 'вишня в шоколаде', 'chocolate cherries'],
    ],
    [
      'Кислая – wiśnia, сладкая – czereśnia. Родительный во множественном без «-ей»: kilogram wiśni, bez wiśni.',
      'English has one word, Polish has two: the sour cherry is wiśnia, and the sweet one you eat by the handful is czereśnia.',
    ]
  ),
  czereśnia: page(
    [
      'Słodka siostra wiśni: większa, twardsza i do jedzenia prosto z drzewa.',
      'Сладкая сестра вишни: крупнее, твёрже, её едят прямо с дерева.',
      'The sour cherry’s sweet sister: bigger, firmer and good to eat straight from the tree.',
    ],
    [
      ['miska *czereśni*', 'миска черешни', 'a bowl of cherries'],
      ['jeść *czereśnie* garściami', 'есть черешню горстями', 'to eat cherries by the handful'],
      [
        'ostatnia *czereśnia* w misce',
        'последняя черешенка в миске',
        'the last cherry in the bowl',
      ],
      ['siedzieć pod *czereśnią*', 'сидеть под черешней', 'to sit under the cherry tree'],
    ],
    [
      [
        'Po ile są te żółte *czereśnie*?',
        'Почём эта жёлтая черешня?',
        'How much are these yellow cherries?',
      ],
      [
        'Kupiłem torebkę *czereśni* na później. „Później” nastąpiło na przystanku.',
        'Я купил пакетик черешни на потом. «Потом» наступило на остановке.',
        'I bought a bag of cherries for later. “Later” came at the bus stop.',
      ],
      [
        'Kto najdalej plunie pestką z *czereśni*, ten nie musi zmywać.',
        'Кто дальше всех плюнет косточкой от черешни, тот не моет посуду.',
        'Whoever spits a cherry stone the furthest doesn’t have to wash up.',
      ],
    ],
    [
      ['pestka z *czereśni*', 'косточка от черешни', 'a cherry stone'],
      ['czarne *czereśnie*', 'тёмная черешня', 'dark cherries'],
    ],
    [
      'О ягодах – во множественном: lubię czereśnie. Единственное число – одна ягода или само дерево.',
      'On its own czereśnia is one cherry or the whole tree: pod czereśnią means under the cherry tree.',
    ]
  ),
  winogrono: page(
    [
      'Mały okrągły owoc, zielony albo ciemny. Robi się z niego wino i rodzynki.',
      'Маленькая круглая ягода, зелёная или тёмная. Из неё делают вино и изюм.',
      'A small round fruit, green or dark. Wine and raisins are made from it.',
    ],
    [
      ['kiść *winogron*', 'гроздь винограда', 'a bunch of grapes'],
      ['jedno *winogrono*', 'одна виноградина', 'one grape'],
      ['jasne *winogrona*', 'белый виноград', 'white grapes'],
      ['deska serów z *winogronami*', 'сырная тарелка с виноградом', 'a cheeseboard with grapes'],
    ],
    [
      [
        'Czy te *winogrona* są bez pestek?',
        'Этот виноград без косточек?',
        'Are these grapes seedless?',
      ],
      [
        'Karolina jadła *winogrona* przy włączonym mikrofonie, a słuchacze liczyli razem z nią.',
        'Каролина ела виноград при включённом микрофоне, а слушатели считали вместе с ней.',
        'Karolina was eating grapes with the microphone on, and the listeners counted along with her.',
      ],
      [
        'Dla małego dziecka lepiej przekroić każde *winogrono* na pół.',
        'Для маленького ребёнка каждую виноградину лучше разрезать пополам.',
        'For a small child it’s better to cut every grape in half.',
      ],
    ],
    [
      ['*winogrona* bez pestek', 'виноград без косточек', 'seedless grapes'],
      ['sok z *winogron*', 'виноградный сок', 'grape juice'],
    ],
    [
      'Виноград по-польски почти всегда во множественном: lubię winogrona. А в родительном – просто winogron, без «-ów»: kilo winogron.',
      'The genitive plural has no ending at all: kilo winogron. Even Poles sometimes slip and say winogronów.',
    ]
  ),
  arbuz: page(
    [
      'Wielki, okrągły i zielony, a w środku czerwony i bardzo soczysty. Ratuje w upały.',
      'Большой, круглый, зелёный, а внутри красный и очень сочный. Спасает в жару.',
      'Big, round and green outside, red and very juicy inside. A lifesaver in hot weather.',
    ],
    [
      [
        'zimny *arbuz* z lodówki',
        'холодный арбуз из холодильника',
        'cold watermelon from the fridge',
      ],
      ['pół *arbuza*', 'половина арбуза', 'half a watermelon'],
      ['sałatka z *arbuzem* i fetą', 'салат с арбузом и фетой', 'a watermelon and feta salad'],
      ['słodkie *arbuzy*', 'сладкие арбузы', 'sweet watermelons'],
    ],
    [
      [
        'Proszę mi przekroić tego *arbuza*, całego nie uniosę.',
        'Разрежьте мне, пожалуйста, этот арбуз: целый я не унесу.',
        'Could you cut this watermelon for me, please? I can’t carry a whole one.',
      ],
      [
        'Pan Rudek puka w *arbuzy* i czeka, aż któryś odpowie.',
        'Рудек стучит по арбузам и ждёт, когда какой-нибудь ответит.',
        'Rudek knocks on the watermelons and waits for one of them to answer.',
      ],
      [
        'Pokrojony *arbuz* wytrzyma w lodówce dwa, trzy dni.',
        'Разрезанный арбуз простоит в холодильнике два-три дня.',
        'A cut watermelon will keep in the fridge for two or three days.',
      ],
    ],
    [
      ['kawałek *arbuza*', 'кусок арбуза', 'a slice of watermelon'],
      ['pestki *arbuza*', 'арбузные семечки', 'watermelon seeds'],
    ],
    [
      'Винительный как у живых: kroję arbuza, kupiłam arbuza. И осторожно с соседями: dynia – это тыква, а дыня – melon.',
      'In the accusative it behaves like a living thing: kroję arbuza. And dynia next to it is a pumpkin.',
    ]
  ),
  szynka: page(
    [
      'Różowa wędlina, zwykle w cienkich plasterkach na kanapkę.',
      'Розовая мясная нарезка, обычно тонкими ломтиками на бутерброд.',
      'A pink cold meat, usually in thin slices for a sandwich.',
    ],
    [
      ['dziesięć deka *szynki*', 'сто граммов ветчины', 'a hundred grams of ham'],
      ['kanapka z *szynką*', 'бутерброд с ветчиной', 'a ham sandwich'],
      ['*szynka* z indyka', 'ветчина из индейки', 'turkey ham'],
      ['pokroić *szynkę*', 'нарезать ветчину', 'to slice the ham'],
    ],
    [
      [
        'Poproszę trzydzieści deka gotowanej *szynki* w cienkich plasterkach.',
        'Триста граммов варёной ветчины, пожалуйста, тонкими ломтиками.',
        'Three hundred grams of cooked ham, please, thinly sliced.',
      ],
      [
        'Ta *szynka* ma w składzie więcej wody niż mój kaktus.',
        'В составе этой ветчины больше воды, чем в моём кактусе.',
        'There’s more water in this ham than in my cactus.',
      ],
      [
        'Na Wielkanoc cała rodzina czeka na domową *szynkę* z chrzanem.',
        'На Пасху вся семья ждёт домашнюю ветчину с хреном.',
        'At Easter the whole family looks forward to home-made ham with horseradish.',
      ],
    ],
    [
      ['*szynka* gotowana', 'варёная ветчина', 'cooked ham'],
      ['plasterek *szynki*', 'ломтик ветчины', 'a slice of ham'],
    ],
    [
      'У прилавка просят не граммы, а deka: 100 г – dziesięć deka. Это слово не склоняется.',
      'At the deli counter people ask for deka, not grams: 100 g is dziesięć deka, and deka never changes.',
    ]
  ),
  boczek: page(
    [
      'Tłuste mięso w paskach, często wędzone. Najlepiej smakuje chrupiące, prosto z patelni.',
      'Жирное мясо с прослойками, часто копчёное. Вкуснее всего хрустящее, прямо со сковороды.',
      'Streaky pork, often smoked. At its best crispy, straight from the pan.',
    ],
    [
      ['chrupiący *boczek*', 'хрустящий бекон', 'crispy bacon'],
      ['trzy plastry *boczku*', 'три ломтика бекона', 'three rashers of bacon'],
      ['fasolka z *boczkiem*', 'фасоль с беконом', 'beans with bacon'],
      [
        'dzięki *boczkowi* zupa lepiej smakuje',
        'с грудинкой суп вкуснее',
        'the bacon makes the soup taste better',
      ],
    ],
    [
      [
        'Do żurku dodaję *boczek* i białą kiełbasę.',
        'В журек я добавляю грудинку и белую колбасу.',
        'I put bacon and white sausage in my żurek.',
      ],
      [
        'Owiń suszone śliwki *boczkiem* i wstaw je na kwadrans do piekarnika.',
        'Заверни чернослив в бекон и поставь на пятнадцать минут в духовку.',
        'Wrap the prunes in bacon and put them in the oven for fifteen minutes.',
      ],
      [
        'Zapach smażonego *boczku* budzi moich współlokatorów skuteczniej niż telefon.',
        'Запах жареного бекона будит моих соседей по квартире надёжнее телефона.',
        'The smell of frying bacon wakes my flatmates better than any phone.',
      ],
    ],
    [
      ['wędzony *boczek*', 'копчёная грудинка', 'smoked bacon'],
      ['jajecznica na *boczku*', 'яичница-болтунья на беконе', 'scrambled eggs with bacon'],
    ],
    [
      'Дословно «бочок»: это мясо с бока. Слово bekon тоже есть, но в магазине и в рецептах обычно boczek.',
      'Literally “little side”, because it’s meat from the side. Bekon exists too, but shops and recipes usually say boczek.',
    ]
  ),
  wieprzowina: page(
    [
      'Mięso ze świni. Robi się z niego kotlety schabowe, szynkę i kiełbasę.',
      'Мясо свиньи. Из него делают отбивные, ветчину и колбасу.',
      'Meat from a pig. It’s made into cutlets, ham and sausages.',
    ],
    [
      ['kawałek *wieprzowiny*', 'кусок свинины', 'a piece of pork'],
      ['ryż z *wieprzowiną*', 'рис со свининой', 'rice with pork'],
      ['kupić *wieprzowinę* na gulasz', 'купить свинину на гуляш', 'to buy pork for a goulash'],
      ['mielona *wieprzowina*', 'свиной фарш', 'minced pork'],
    ],
    [
      [
        'Nie jem *wieprzowiny*. Czy mają państwo coś z indyka?',
        'Я не ем свинину. У вас есть что-нибудь из индейки?',
        'I don’t eat pork. Do you have anything with turkey?',
      ],
      [
        '*Wieprzowina* nie może być w środku surowa, trzeba ją dobrze dopiec.',
        'Свинина не должна быть внутри сырой, её нужно хорошо пропечь.',
        'Pork mustn’t be raw in the middle, it has to be cooked through.',
      ],
      [
        'Teodor dusi *wieprzowinę* równo dziewięćdziesiąt minut. Goście są zaproszeni na dziewięćdziesiątą pierwszą.',
        'Теодор тушит свинину ровно девяносто минут. Гости приглашены на девяносто первую.',
        'Teodor stews pork for exactly ninety minutes. The guests are invited for the ninety-first.',
      ],
    ],
    [
      ['pieczona *wieprzowina*', 'запечённая свинина', 'roast pork'],
      ['gulasz z *wieprzowiny*', 'гуляш из свинины', 'pork goulash'],
    ],
    [
      'Животное – świnia, а мясо называется иначе: wieprzowina, от слова wieprz – «боров».',
      'The animal is świnia, but the meat has a name of its own, just like pig and pork.',
    ]
  ),
  łosoś: page(
    [
      'Duża ryba o różowym mięsie. Jemy ją pieczoną, wędzoną albo w sushi.',
      'Крупная рыба с розовым мясом. Её едят запечённой, копчёной или в суши.',
      'A big fish with pink flesh, eaten baked, smoked or in sushi.',
    ],
    [
      ['wędzony *łosoś*', 'копчёный лосось', 'smoked salmon'],
      ['upiec *łososia*', 'запечь лосося', 'to bake salmon'],
      ['makaron z *łososiem*', 'паста с лососем', 'pasta with salmon'],
      ['hodowla *łososi*', 'лососёвая ферма', 'a salmon farm'],
    ],
    [
      [
        'Poproszę dwa kawałki *łososia*, najlepiej bez ości.',
        'Два куска лосося, пожалуйста, лучше без костей.',
        'Two pieces of salmon, please, without bones if possible.',
      ],
      [
        '*Łosoś* potrzebuje tylko cytryny, kwadransa w piekarniku i świętego spokoju.',
        'Лососю нужны только лимон, пятнадцать минут в духовке и полный покой.',
        'All salmon needs is lemon, fifteen minutes in the oven and to be left in peace.',
      ],
      [
        'Na weselu podano *łososia* z głową i nikt nie chciał siedzieć naprzeciwko niego.',
        'На свадьбе подали лосося с головой, и никто не хотел сидеть напротив него.',
        'At the wedding they served a salmon with its head on, and nobody wanted to sit opposite it.',
      ],
    ],
    [
      ['filet z *łososia*', 'филе лосося', 'a salmon fillet'],
      ['kanapka z *łososiem*', 'бутерброд с лососем', 'a salmon sandwich'],
    ],
    [
      'Łosoś плавает, а łoś – это лось. В винительном -a, даже если это еда: jem łososia.',
      'Łosoś swims, but łoś is an elk and lives in the forest. Even on a plate it takes -a in the accusative: jem łososia.',
    ]
  ),
  śledź: page(
    [
      'Nieduża, tłusta ryba, zwykle solona. W Wigilię prawie w każdym domu leży na stole.',
      'Небольшая жирная рыба, обычно солёная. В сочельник она на столе почти в каждом польском доме.',
      'A small oily fish, usually salted. On Christmas Eve it’s on the table in nearly every Polish home.',
    ],
    [
      ['*śledź* w oleju', 'селёдка в масле', 'herring in oil'],
      ['zjeść *śledzia*', 'съесть селёдку', 'to eat a herring'],
      ['sałatka ze *śledziem*', 'салат с селёдкой', 'herring salad'],
      ['słoik *śledzi*', 'банка селёдки', 'a jar of herrings'],
    ],
    [
      [
        'Wolisz *śledzie* w oleju czy w śmietanie?',
        'Тебе больше нравится селёдка в масле или в сметане?',
        'Do you prefer your herring in oil or in cream?',
      ],
      [
        'Zjadłem *śledzia* z cebulą i w tramwaju nagle zrobiło się luźno.',
        'Я съел селёдку с луком, и в трамвае вдруг стало свободно.',
        'I had herring with onions, and suddenly there was plenty of room on the tram.',
      ],
      [
        'Wiatr porwał nam namiot, bo nikt nie wbił *śledzi*.',
        'Ветер унёс нашу палатку, потому что никто не забил колышки.',
        'The wind took our tent because nobody had hammered in the pegs.',
      ],
    ],
    [
      ['*śledź* w śmietanie', 'селёдка в сметане', 'herring in cream'],
      ['jak *śledzie* w beczce', 'как сельди в бочке', 'packed in like sardines'],
    ],
    [
      'Колышек для палатки – тоже śledź. Так что в походе wbić śledzie – не про еду.',
      'A tent peg is śledź too, so when somebody on a campsite is looking for śledzie, it isn’t about lunch.',
    ]
  ),
  rosół: page(
    [
      'Przezroczysta zupa z kury albo wołowiny, podawana z makaronem. Klasyk niedzielnego obiadu.',
      'Прозрачный суп из курицы или говядины с лапшой. Классика воскресного обеда.',
      'A clear chicken or beef soup with noodles, the classic start to a Sunday lunch.',
    ],
    [
      ['gotować *rosół*', 'варить бульон', 'to make broth'],
      ['talerz *rosołu*', 'тарелка бульона', 'a bowl of broth'],
      ['garnek z *rosołem*', 'кастрюля с бульоном', 'a pot of broth'],
      ['kluski w *rosole*', 'клёцки в бульоне', 'dumplings in broth'],
    ],
    [
      [
        'Dobry *rosół* musi się gotować powoli, co najmniej trzy godziny.',
        'Хороший бульон должен вариться медленно, не меньше трёх часов.',
        'A good broth has to simmer slowly, for at least three hours.',
      ],
      [
        'Z wczorajszego *rosołu* robimy dziś pomidorową, tak jak pół Polski.',
        'Из вчерашнего бульона мы сегодня варим томатный суп, как и пол-Польши.',
        'We’re turning yesterday’s broth into tomato soup today, like half of Poland.',
      ],
      [
        'Profesor szukał w *rosole* makaronu, a potem okularów.',
        'Профессор искал в бульоне лапшу, а потом очки.',
        'The professor was looking for noodles in his soup, and then for his glasses.',
      ],
    ],
    [
      ['niedzielny *rosół*', 'воскресный бульон', 'Sunday broth'],
      ['*rosół* z makaronem', 'бульон с лапшой', 'broth with noodles'],
    ],
    [
      'Это не «рассол»! Рассол от огурцов – sok z kiszonych ogórków, а rosół – горячий суп.',
      'Rosół is a dish of its own, eaten as soup with noodles. The stock cube takes its name from it: kostka rosołowa.',
    ]
  ),
  naleśnik: page(
    [
      'Cienki, okrągły placek z patelni, zwykle zwinięty, z twarogiem albo dżemem w środku.',
      'Тонкий круглый блин со сковороды, обычно свёрнутый, с творогом или вареньем внутри.',
      'A thin round pancake, usually rolled up with curd cheese or jam inside.',
    ],
    [
      ['smażyć *naleśniki*', 'жарить блины', 'to fry pancakes'],
      ['ostatni *naleśnik*', 'последний блин', 'the last pancake'],
      ['zjeść *naleśnika* z dżemem', 'съесть блин с вареньем', 'to eat a pancake with jam'],
      ['góra *naleśników*', 'гора блинов', 'a mountain of pancakes'],
    ],
    [
      [
        'Do ciasta na *naleśniki* dodaj trochę wody gazowanej, będą lżejsze.',
        'Добавь в тесто для блинов немного газированной воды, они будут легче.',
        'Add a little sparkling water to the pancake batter, they’ll be lighter.',
      ],
      [
        'Dzieci proszą o *naleśniki* na obiad, na kolację i w ogóle na zawsze.',
        'Дети просят блины на обед, на ужин и вообще навсегда.',
        'The children want pancakes for lunch, for dinner and basically for ever.',
      ],
      [
        'Dzejson podrzucił *naleśnika* tak energicznie, że teraz mamy nową lampę.',
        'Джейсон подбросил блин так энергично, что теперь у нас новая люстра.',
        'Dzejson tossed the pancake with such energy that we now have a new lamp.',
      ],
    ],
    [
      ['*naleśniki* z serem', 'блинчики с творогом', 'pancakes with curd cheese'],
      ['ciasto na *naleśniki*', 'тесто для блинов', 'pancake batter'],
    ],
    [
      'Naleśniki z serem – это с творогом (biały ser), а не с жёлтым сыром.',
      'The ser in naleśniki z serem is white curd cheese, usually sweet, and not yellow cheese.',
    ]
  ),
  bułka: page(
    [
      'Małe pieczywo dla jednej osoby. Najlepsze rano, prosto z piekarni.',
      'Маленький хлебец на одного человека. Лучше всего утром, прямо из пекарни.',
      'A small piece of bread for one person. Best in the morning, straight from the bakery.',
    ],
    [
      ['ciepła *bułka* z masłem', 'тёплая булочка с маслом', 'a warm roll with butter'],
      ['przekroić *bułkę*', 'разрезать булочку', 'to cut a roll in half'],
      ['kotlet w *bułce*', 'котлета в булочке', 'a burger in a bun'],
      ['pięć *bułek*', 'пять булочек', 'five rolls'],
    ],
    [
      [
        'Poproszę sześć *bułek* i jeden krojony chleb.',
        'Шесть булочек и один нарезанный хлеб, пожалуйста.',
        'Six rolls and a sliced loaf, please.',
      ],
      [
        'Rano te *bułki* chrupią, a wieczorem można nimi wbijać gwoździe.',
        'Утром эти булочки хрустят, а вечером ими можно забивать гвозди.',
        'In the morning these rolls are crunchy, and by evening you could hammer nails in with them.',
      ],
      [
        'Obtocz kotlet w jajku i w tartej *bułce*.',
        'Обваляй котлету в яйце и панировочных сухарях.',
        'Coat the cutlet in egg and then in breadcrumbs.',
      ],
    ],
    [
      ['*bułka* tarta', 'панировочные сухари', 'breadcrumbs'],
      ['*bułka* z masłem', 'раз плюнуть, проще простого', 'a piece of cake'],
    ],
    [
      'Bułka tarta – не булка, а сухари для котлет. А о чём-то очень лёгком говорят: to bułka z masłem.',
      'Something very easy is bułka z masłem, a roll with butter, where English has a piece of cake.',
    ]
  ),
  słony: page(
    [
      'Ma smak soli, jak morska woda albo chipsy.',
      'На вкус как морская вода или чипсы.',
      'It tastes of salt, like seawater or crisps.',
    ],
    [
      ['*słone* paluszki', 'солёная соломка', 'salted pretzel sticks'],
      ['*słona* woda', 'солёная вода', 'salt water'],
      ['za *słony* ser', 'слишком солёный сыр', 'cheese that’s too salty'],
      [
        'mam ochotę na coś *słonego*',
        'мне хочется чего-нибудь солёного',
        'I fancy something salty',
      ],
    ],
    [
      [
        'Ten sos jest dla mnie za *słony*, dolejmy trochę śmietany.',
        'Этот соус для меня слишком солёный, давай добавим немного сметаны.',
        'This sauce is too salty for me, let’s add a little cream.',
      ],
      [
        'Rano wolę *słone* śniadania, a słodkie zostawiam na deser.',
        'Утром я люблю завтракать чем-нибудь солёным, а сладкое оставляю на десерт.',
        'In the morning I prefer a savoury breakfast and keep the sweet things for dessert.',
      ],
      [
        'Widok z restauracji był piękny, a rachunek *słony*.',
        'Вид из ресторана был прекрасный, а счёт – кусачий.',
        'The view from the restaurant was lovely, and the bill was steep.',
      ],
    ],
    [
      ['*słony* rachunek', 'счёт на кругленькую сумму', 'a hefty bill'],
      ['*słone* przekąski', 'солёные закуски', 'savoury snacks'],
    ],
    [
      'Солёные огурцы – ogórki kiszone: их квасят. А słony rachunek – это не про вкус, а про очень высокую цену.',
      'Pickled cucumbers are ogórki kiszone, not słone. And a słony rachunek is a bill that hurts.',
    ]
  ),
  dojrzały: page(
    [
      'O owocu: już miękki i słodki. O człowieku: myśli i decyduje jak dorosły.',
      'О фрукте: уже мягкий и сладкий. О человеке: думает и решает по-взрослому.',
      'Of fruit: soft and sweet at last. Of a person: thinking and deciding like an adult.',
    ],
    [
      ['*dojrzałe* pomidory', 'спелые помидоры', 'ripe tomatoes'],
      ['*dojrzały* ser', 'выдержанный сыр', 'mature cheese'],
      ['*dojrzała* decyzja', 'взрослое решение', 'a mature decision'],
      [
        'jest *dojrzalszy* niż koledzy z klasy',
        'он взрослее своих одноклассников',
        'he’s more mature than his classmates',
      ],
    ],
    [
      [
        'Czy to mango jest już *dojrzałe*, czy ma jeszcze poleżeć?',
        'Это манго уже спелое или пусть ещё полежит?',
        'Is this mango ripe yet, or should it be left a bit longer?',
      ],
      [
        'Zachowaliśmy się jak *dojrzali* ludzie: oboje przeprosiliśmy i oboje twierdzimy, że pierwsi.',
        'Мы повели себя как зрелые люди: оба извинились, и каждый говорит, что первым.',
        'We behaved like mature people: we both apologised, and we both say we did it first.',
      ],
      [
        'Jak na swoje piętnaście lat córka jest bardzo *dojrzała*, można jej zaufać.',
        'Для своих пятнадцати дочка очень взрослая, ей можно доверять.',
        'My daughter is very mature for fifteen, you can trust her.',
      ],
    ],
    [
      ['*dojrzały* owoc', 'спелый фрукт', 'ripe fruit'],
      ['*dojrzałe* podejście', 'зрелый подход', 'a mature attitude'],
    ],
    [
      'Взрослый по возрасту – dorosły, а dojrzały – по уму. Поэтому и подросток может быть bardzo dojrzały.',
      'Grown-up by age is dorosły. Dojrzały is about how you think, so a teenager can be dojrzały too.',
    ]
  ),
  zepsuty: page(
    [
      'Jedzenie, którego już nie można jeść, albo rzecz, która przestała działać.',
      'Еда, которую уже нельзя есть, или вещь, которая перестала работать.',
      'Food that you can’t eat any more, or a thing that has stopped working.',
    ],
    [
      ['*zepsute* mięso', 'испорченное мясо', 'meat that’s gone off'],
      ['*zepsuta* winda', 'сломанный лифт', 'a broken lift'],
      ['*zepsuty* zamek w kurtce', 'сломанная молния на куртке', 'a broken zip on a jacket'],
      ['zapach *zepsutych* jajek', 'запах тухлых яиц', 'the smell of rotten eggs'],
    ],
    [
      [
        'Przepraszam, ten automat jest *zepsuty*, połknął mi pięć złotych.',
        'Извините, этот автомат сломан, он проглотил мои пять злотых.',
        'Excuse me, this machine is broken, it’s swallowed my five zlotys.',
      ],
      [
        'Ta szynka ma dziwny kolor, chyba jest *zepsuta*. Lepiej ją wyrzuć.',
        'У этой ветчины странный цвет, похоже, испортилась. Лучше выброси её.',
        'This ham is a funny colour, I think it’s gone off. You’d better throw it away.',
      ],
      [
        'Teodor nie ma *zepsutych* rzeczy, ma tylko takie, których jeszcze nie naprawił.',
        'У Теодора нет сломанных вещей, есть только те, которые он ещё не починил.',
        'Teodor has no broken things, only ones he hasn’t mended yet.',
      ],
    ],
    [
      ['*zepsuty* ząb', 'больной зуб', 'a bad tooth'],
      ['mieć *zepsuty* humor', 'быть в плохом настроении', 'to be in a bad mood'],
    ],
    [
      'Сломанный телефон – zepsuty telefon. А złamany говорят о том, что переломилось: złamana noga, złamany ołówek.',
      'Złamany is for things that have snapped: a leg, a pencil. A phone that doesn’t work is zepsuty.',
    ]
  ),
};
