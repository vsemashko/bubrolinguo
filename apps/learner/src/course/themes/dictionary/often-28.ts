import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  inżynier: page(
    [
      'Ktoś po studiach technicznych, kto projektuje maszyny, budynki albo drogi.',
      'Специалист с техническим образованием: придумывает машины, дома, дороги.',
      'A person with a technical degree who designs machines, buildings or roads.',
    ],
    [
      ['nasz *inżynier*', 'наш инженер', 'our engineer'],
      ['zapytać *inżyniera*', 'спросить инженера', 'to ask the engineer'],
      ['rozmawiać z *inżynierem*', 'разговаривать с инженером', 'to talk to the engineer'],
      ['młodzi *inżynierowie*', 'молодые инженеры', 'young engineers'],
      ['firma szuka *inżynierów*', 'фирма ищет инженеров', 'the company is looking for engineers'],
    ],
    [
      [
        'Mój brat pracuje jako *inżynier* na budowie i wstaje o piątej.',
        'Мой брат работает инженером на стройке и встаёт в пять.',
        'My brother works as an engineer on a building site and gets up at five.',
      ],
      [
        'Trzech *inżynierów* oglądało zepsutą windę, a potem poszło schodami.',
        'Три инженера осмотрели сломанный лифт и пошли по лестнице.',
        'Three engineers inspected the broken lift and then took the stairs.',
      ],
      [
        'Panie *inżynierze*, czy ten balkon wytrzyma jeszcze jedną donicę?',
        'Пан инженер, этот балкон выдержит ещё один цветочный горшок?',
        'Tell me, engineer, will this balcony take one more flowerpot?',
      ],
    ],
    [
      ['*inżynier* budownictwa', 'инженер-строитель', 'a civil engineer'],
      ['pracować jako *inżynier*', 'работать инженером', 'to work as an engineer'],
    ]
  ),
  naturalnie: page(
    [
      'Bez udawania, tak jak zwykle. Albo po prostu: tak, jasne.',
      'Без притворства, как в обычной жизни. А ещё так отвечают: да, конечно.',
      'Without pretending, the way you normally are. It can also just mean “yes, of course”.',
    ],
    [
      ['*naturalnie*, proszę wejść', 'разумеется, входите', 'of course, do come in'],
      ['zachowywać się *naturalnie*', 'вести себя естественно', 'to behave naturally'],
      ['włosy układają się *naturalnie*', 'волосы лежат естественно', 'the hair falls naturally'],
      [
        'mów *naturalnie*, nie czytaj z kartki',
        'говори естественно, не читай по бумажке',
        'speak naturally, don’t read from your notes',
      ],
      ['*naturalnie*, że pomogę', 'конечно же, я помогу', 'of course I’ll help'],
    ],
    [
      [
        'Czy mogę zapłacić kartą? *Naturalnie*, terminal stoi obok kasy.',
        'Можно заплатить картой? Разумеется, терминал рядом с кассой.',
        'May I pay by card? Of course, the terminal is next to the till.',
      ],
      [
        'Dzejson tak układa włosy, żeby wyglądały *naturalnie*. Trwa to godzinę.',
        'Джейсон укладывает волосы так, чтобы они выглядели естественно. На это уходит час.',
        'Dzejson styles hair so that it looks natural. It takes an hour.',
      ],
      [
        'Jedliśmy pierogi, a potem, *naturalnie*, nikt nie chciał zmywać.',
        'Мы поели вареников, а потом, естественно, никто не хотел мыть посуду.',
        'We ate pierogi, and then, naturally, nobody wanted to wash up.',
      ],
    ],
    [
      ['całkiem *naturalnie*', 'совершенно естественно', 'quite naturally'],
      ['ależ *naturalnie*', 'ну разумеется', 'but of course'],
    ]
  ),
  powyżej: page(
    [
      'Wyżej niż coś albo więcej niż jakaś liczba.',
      'Выше какой-то черты или больше какого-то числа. В тексте: то, что написано раньше.',
      'Higher than something or more than a number. In a text: what was written earlier.',
    ],
    [
      ['*powyżej* normy', 'выше нормы', 'above normal'],
      ['*powyżej* kolan', 'выше колен', 'above the knees'],
      [
        'zakupy *powyżej* stu złotych',
        'покупки свыше ста злотых',
        'purchases over a hundred zlotys',
      ],
      ['jak napisano *powyżej*', 'как написано выше', 'as stated above'],
      ['mam tego *powyżej* uszu', 'я сыт этим по горло', 'I’m fed up to the back teeth with it'],
    ],
    [
      [
        'Jutro temperatura wzrośnie *powyżej* dwudziestu stopni.',
        'Завтра температура поднимется выше двадцати градусов.',
        'Tomorrow the temperature will rise above twenty degrees.',
      ],
      [
        'Przy zamówieniu *powyżej* pięćdziesięciu złotych dostawa jest za darmo.',
        'При заказе свыше пятидесяти злотых доставка бесплатная.',
        'Delivery is free for orders over fifty zlotys.',
      ],
      [
        'Karolina ma *powyżej* uszu piosenki, którą radio gra co godzinę.',
        'Каролине до смерти надоела песня, которую радио крутит каждый час.',
        'Karolina is sick to death of the song the radio plays every hour.',
      ],
    ],
    [
      ['*powyżej* średniej', 'выше среднего', 'above average'],
      ['trzy piętra *powyżej*', 'тремя этажами выше', 'three floors up'],
    ]
  ),
  uznanie: page(
    [
      'Dobra opinia o kimś, kto coś zrobił naprawdę dobrze.',
      'Когда ценят чью-то работу и говорят об этом. А według uznania значит «на своё усмотрение».',
      'Praise and respect for work well done. Według uznania means “at your discretion”.',
    ],
    [
      ['wyrazy *uznania*', 'слова признания', 'words of praise'],
      ['zdobyć *uznanie*', 'заслужить признание', 'to win recognition'],
      ['cieszyć się *uznaniem*', 'пользоваться уважением', 'to be highly regarded'],
      [
        'zostawiam to twojemu *uznaniu*',
        'оставляю это на твоё усмотрение',
        'I leave it to your discretion',
      ],
      [
        'mówić o kimś z *uznaniem*',
        'отзываться о ком-то с уважением',
        'to speak highly of somebody',
      ],
    ],
    [
      [
        'Szefowa mówiła o twoim raporcie z dużym *uznaniem*.',
        'Начальница очень хорошо отозвалась о твоём отчёте.',
        'The boss spoke very highly of your report.',
      ],
      [
        'Napiwek nie jest obowiązkowy, zostawiamy to *uznaniu* gości.',
        'Чаевые не обязательны, это на усмотрение гостей.',
        'Tipping is not compulsory; we leave it to our guests.',
      ],
      [
        'Czekałem na słowa *uznania* za umyte okna, ale nikt ich nie zauważył.',
        'Я ждал похвалы за вымытые окна, но никто их не заметил.',
        'I waited for some praise for washing the windows, but nobody noticed them.',
      ],
    ],
    [
      ['w *uznaniu* zasług', 'в знак признания заслуг', 'in recognition of service'],
      ['zasługiwać na *uznanie*', 'заслуживать признания', 'to deserve recognition'],
    ]
  ),
  szeroko: page(
    [
      'Tak, że między jednym brzegiem a drugim jest dużo miejsca. „Szeroko znany” to znany wielu ludziom.',
      'Раздвинув как можно больше. А szeroko znany значит известный очень многим.',
      'Stretched far apart. Szeroko znany means known to a great many people.',
    ],
    [
      ['*szeroko* otwarte okno', 'широко открытое окно', 'a wide open window'],
      ['uśmiechać się *szeroko*', 'широко улыбаться', 'to smile broadly'],
      ['*szeroko* znany', 'широко известный', 'widely known'],
      ['*szeroko* rozstawić nogi', 'широко расставить ноги', 'to stand with your legs wide apart'],
      ['temat *szeroko* omawiany', 'широко обсуждаемый вопрос', 'a widely discussed subject'],
    ],
    [
      [
        'Nie otwieraj *szeroko* drzwi, bo kot wyjdzie na klatkę.',
        'Не открывай дверь настежь, а то кот выйдет на лестницу.',
        'Don’t open the door wide or the cat will get out onto the stairs.',
      ],
      [
        'O remoncie rynku pisano *szeroko* w lokalnej gazecie.',
        'О ремонте на главной площади много писали в местной газете.',
        'The renovation of the main square was widely covered in the local paper.',
      ],
      [
        'Teodor rozłożył mapę tak *szeroko*, że zajął cały stół w pociągu.',
        'Теодор так разложил карту, что занял весь столик в поезде.',
        'Teodor spread his map out so far that it took up the whole table on the train.',
      ],
    ],
    [
      ['*szeroko* pojęty', 'в широком смысле слова', 'broadly understood'],
      ['*szeroko* się rozpisywać', 'подробно расписывать', 'to write at length'],
    ]
  ),
  skuteczny: page(
    [
      'Taki, który daje to, czego chcesz. Działa.',
      'Такой, что даёт нужный результат: помогает, срабатывает.',
      'Something that gets the result you want: it works.',
    ],
    [
      ['*skuteczny* sposób', 'действенный способ', 'an effective method'],
      ['*skuteczna* metoda nauki', 'эффективный метод учёбы', 'an effective way of learning'],
      [
        'szukam czegoś *skutecznego* na komary',
        'ищу что-нибудь действенное от комаров',
        'I’m looking for something that works against mosquitoes',
      ],
      ['*skuteczne* leczenie', 'эффективное лечение', 'effective treatment'],
      [
        'ten sposób jest *skuteczniejszy*',
        'этот способ эффективнее',
        'this method is more effective',
      ],
    ],
    [
      [
        'Nie ma *skuteczniejszej* reklamy niż zapach świeżego chleba na ulicy.',
        'Нет рекламы действеннее, чем запах свежего хлеба на улице.',
        'There’s no more effective advertisement than the smell of fresh bread in the street.',
      ],
      [
        'Czy ta maść jest *skuteczna* na siniaki?',
        'Эта мазь помогает от синяков?',
        'Does this ointment work on bruises?',
      ],
      [
        'Pan Rudek ma *skuteczną* metodę na gości: otwiera drzwi w piżamie.',
        'У Рудека есть безотказный метод против гостей: он открывает дверь в пижаме.',
        'Rudek has an effective way of dealing with visitors: he answers the door in his pyjamas.',
      ],
    ],
    [
      ['*skuteczny* środek', 'эффективное средство', 'an effective remedy'],
      ['mało *skuteczny*', 'малоэффективный', 'not very effective'],
    ]
  ),
  słabość: page(
    [
      'Brak sił albo wada. Kiedy masz do czegoś słabość, bardzo to lubisz.',
      'Нехватка сил или недостаток. Mieć słabość do чего-то – питать к этому слабость.',
      'A lack of strength or a fault. If you have a słabość for something, you have a soft spot for it.',
    ],
    [
      [
        'mieć *słabość* do słodyczy',
        'питать слабость к сладкому',
        'to have a soft spot for sweets',
      ],
      ['czuć *słabość* w nogach', 'чувствовать слабость в ногах', 'to feel weak in the legs'],
      ['walczyć ze *słabością*', 'бороться со слабостью', 'to fight a weakness'],
      [
        'każdy ma swoje *słabości*',
        'у каждого есть свои слабости',
        'everyone has their weak points',
      ],
      ['nie okazywać *słabości*', 'не показывать слабости', 'not to show weakness'],
    ],
    [
      [
        'Po całym dniu na rowerze czułam taką *słabość*, że kolację zjadłam na leżąco.',
        'После целого дня на велосипеде я так ослабла, что ужинала лёжа.',
        'After a whole day on the bike I felt so weak that I ate my supper lying down.',
      ],
      [
        'Kierownik zna moje *słabości* i dlatego przynosi na zebrania pączki.',
        'Начальник знает мои слабости и поэтому приносит на собрания пончики.',
        'The manager knows my weak spots, which is why he brings doughnuts to meetings.',
      ],
      [
        'Prośba o pomoc to żadna *słabość*.',
        'Просить о помощи – не слабость.',
        'Asking for help is not a weakness.',
      ],
    ],
    [
      ['chwila *słabości*', 'минута слабости', 'a moment of weakness'],
      ['*słabość* charakteru', 'слабость характера', 'weakness of character'],
    ],
    [
      '«Слабость к чему-то» – słabość do и родительный: do czekolady, а не k + дательный.',
      'A soft spot for something is słabość do with the genitive.',
    ]
  ),
  pragnienie: page(
    [
      'Kiedy chce ci się pić. Albo coś, czego bardzo chcesz.',
      'Когда хочется пить. А в книжной речи – ещё и горячее желание.',
      'The feeling of wanting to drink. In a more literary sense, a deep wish.',
    ],
    [
      ['ugasić *pragnienie*', 'утолить жажду', 'to quench your thirst'],
      ['umierać z *pragnienia*', 'умирать от жажды', 'to be dying of thirst'],
      [
        'na *pragnienie* najlepsza jest woda',
        'от жажды лучше всего помогает вода',
        'water is best for thirst',
      ],
      [
        'moim jedynym *pragnieniem* jest spokój',
        'моё единственное желание – покой',
        'all I want is some peace',
      ],
      ['lista moich *pragnień*', 'список моих желаний', 'the list of things I long for'],
    ],
    [
      [
        'Nic tak nie gasi *pragnienia* jak woda z cytryną.',
        'Ничто так не утоляет жажду, как вода с лимоном.',
        'Nothing quenches your thirst like water with lemon.',
      ],
      [
        'Po dwóch godzinach zwiedzania *pragnienie* wygrało z zabytkami.',
        'Через два часа экскурсии жажда победила интерес к достопримечательностям.',
        'After two hours of sightseeing, thirst won out over the monuments.',
      ],
      [
        'Jedynym *pragnieniem* pana Rudka jest drzemka bez dzwonka do drzwi.',
        'Единственное желание Рудека – вздремнуть без звонка в дверь.',
        'Rudek’s one desire is a nap without the doorbell going.',
      ],
    ],
    [
      ['mieć *pragnienie*', 'испытывать жажду', 'to be thirsty'],
      ['wielkie *pragnienie*', 'огромное желание', 'a great longing'],
    ],
    [
      '«Мне хочется пить» по-польски обычно chce mi się pić, а mam pragnienie звучит книжно.',
      '“I’m thirsty” is normally chce mi się pić; mam pragnienie sounds more bookish.',
    ]
  ),
  olej: page(
    [
      'Tłusty płyn do smażenia albo do silnika. Masło z mleka to już inna rzecz.',
      'Жидкое масло: для жарки или для мотора. Сливочное масло по-польски – masło.',
      'A fatty liquid for frying or for engines. Butter is a different thing: masło.',
    ],
    [
      ['*olej* rzepakowy', 'рапсовое масло', 'rapeseed oil'],
      ['butelka *oleju*', 'бутылка масла', 'a bottle of oil'],
      ['smażyć na *oleju*', 'жарить на масле', 'to fry in oil'],
      ['sałatka z *olejem*', 'салат с маслом', 'salad with oil'],
      ['*oleje* silnikowe', 'моторные масла', 'engine oils'],
    ],
    [
      [
        'Dolej *oleju* do silnika, bo lampka znowu się świeci.',
        'Долей масла в мотор, а то лампочка опять горит.',
        'Top up the engine oil, the light is on again.',
      ],
      [
        'Skończył się *olej*, więc placki będą jutro.',
        'Масло кончилось, так что оладьи будут завтра.',
        'We’ve run out of oil, so the pancakes will be tomorrow.',
      ],
      [
        'Teodor przechowuje *olej* w ciemnej szafce i sprawdza datę na butelce.',
        'Теодор держит масло в тёмном шкафчике и проверяет дату на бутылке.',
        'Teodor keeps his oil in a dark cupboard and checks the date on the bottle.',
      ],
    ],
    [
      ['mieć *olej* w głowie', 'иметь голову на плечах', 'to have your head screwed on'],
      ['*olej* słonecznikowy', 'подсолнечное масло', 'sunflower oil'],
    ],
    [
      'Растительное масло – olej, сливочное – masło. А oliwa – это оливковое.',
      'Olej is vegetable or engine oil, masło is butter, and oliwa is olive oil.',
    ]
  ),
  realny: page(
    [
      'Taki, który naprawdę może się zdarzyć albo naprawdę istnieje.',
      'Тот, что и правда может получиться или существует на самом деле.',
      'Something that can actually happen, or that really exists.',
    ],
    [
      ['*realny* plan', 'реальный план', 'a realistic plan'],
      ['*realna* szansa', 'реальный шанс', 'a real chance'],
      ['*realne* zagrożenie', 'реальная угроза', 'a real threat'],
      [
        'trzymać się *realnych* terminów',
        'придерживаться реальных сроков',
        'to stick to realistic deadlines',
      ],
      ['w *realnym* świecie', 'в реальном мире', 'in the real world'],
    ],
    [
      [
        'Czy to *realne*, żebyśmy wyjechali już w czwartek?',
        'Реально ли нам выехать уже в четверг?',
        'Is it realistic for us to leave as early as Thursday?',
      ],
      [
        'Mamy *realną* szansę na awans, jeśli nikt się nie rozchoruje.',
        'У нас есть реальный шанс выйти в высшую лигу, если никто не заболеет.',
        'We have a real chance of promotion if nobody falls ill.',
      ],
      [
        'Profesor zna wiele planet, ale w *realnym* świecie nie może znaleźć przystanku.',
        'Профессор знает много планет, но в реальном мире не может найти остановку.',
        'The professor knows many planets, but in the real world he can’t find a bus stop.',
      ],
    ],
    [
      ['*realne* szanse', 'реальные шансы', 'real chances'],
      ['*realna* cena', 'реальная цена', 'a realistic price'],
    ],
    [
      'Разговорное «реально» в смысле «правда, очень» – naprawdę: naprawdę dobry film, а не realnie.',
      '“Really” is naprawdę, not realnie: naprawdę dobry film.',
    ]
  ),
  ostrożnie: page(
    [
      'Powoli i z uwagą, żeby nic się nie stało.',
      'Не торопясь и внимательно, чтобы ничего не случилось.',
      'Slowly and with attention, so that nothing goes wrong.',
    ],
    [
      ['*ostrożnie*, gorące!', 'осторожно, горячо!', 'careful, it’s hot!'],
      ['jechać *ostrożnie*', 'ехать осторожно', 'to drive carefully'],
      ['*ostrożnie* ze szkłem', 'осторожнее со стеклом', 'careful with the glass'],
      ['wypowiadać się *ostrożnie*', 'высказываться осторожно', 'to choose your words carefully'],
      ['*ostrożnie* z tym nożem', 'аккуратнее с этим ножом', 'watch out with that knife'],
    ],
    [
      [
        'Kierowca jechał *ostrożnie*, bo na drodze leżał śnieg.',
        'Водитель ехал осторожно, потому что на дороге лежал снег.',
        'The driver went carefully because there was snow on the road.',
      ],
      [
        '*Ostrożnie* z tym pudłem, w środku jest cała zastawa po babci.',
        'Осторожнее с этой коробкой, там весь бабушкин сервиз.',
        'Careful with that box, Grandma’s whole dinner service is in it.',
      ],
      [
        'Dzejson *ostrożnie* zapytał klientkę, czy na pewno chce zieloną grzywkę.',
        'Джейсон осторожно спросил клиентку, точно ли она хочет зелёную чёлку.',
        'Dzejson cautiously asked the client whether she was sure about a green fringe.',
      ],
    ],
    [
      ['obchodzić się *ostrożnie*', 'обращаться бережно', 'to handle with care'],
      ['*ostrożnie* dobierać słowa', 'осторожно подбирать слова', 'to pick your words with care'],
    ]
  ),
  oczyścić: page(
    [
      'Usunąć brud albo coś niepotrzebnego, żeby było czyste.',
      'Убрать грязь или всё лишнее, чтобы стало чисто.',
      'To remove the dirt or anything unwanted so that it’s clean.',
    ],
    [
      ['*oczyścić* skórę', 'очистить кожу', 'to cleanse the skin'],
      ['*oczyszczę* buty z błota', 'я очищу ботинки от грязи', 'I’ll clean the mud off my boots'],
      [
        '*oczyść* stół przed pracą',
        'расчисти стол перед работой',
        'clear the table before you start',
      ],
      ['burza *oczyściła* atmosferę', 'гроза разрядила обстановку', 'the storm cleared the air'],
      [
        'sąd go *oczyścił* z zarzutów',
        'суд снял с него обвинения',
        'the court cleared him of the charges',
      ],
    ],
    [
      [
        'Przed malowaniem *oczyść* ścianę ze starej farby.',
        'Перед покраской очисти стену от старой краски.',
        'Before painting, clean the old paint off the wall.',
      ],
      [
        'Szczera rozmowa *oczyściła* atmosferę w biurze lepiej niż wietrzenie.',
        'Откровенный разговор разрядил обстановку в офисе лучше проветривания.',
        'A frank talk cleared the air in the office better than opening the windows.',
      ],
      [
        'Panowie ze spółdzielni *oczyścili* chodnik ze śniegu, zanim spadł następny.',
        'Рабочие из кооператива очистили тротуар от снега, пока не выпал новый.',
        'The men from the housing co-op cleared the snow off the pavement before the next lot fell.',
      ],
    ],
    [
      ['*oczyścić* z zarzutów', 'снять обвинения', 'to clear of charges'],
      ['*oczyścić* wodę', 'очистить воду', 'to purify water'],
    ],
    [
      'Очистить картошку или апельсин – obrać, а не oczyścić.',
      'To peel a potato or an orange is obrać, not oczyścić.',
    ]
  ),
  populacja: page(
    [
      'Wszyscy ludzie albo zwierzęta jednego gatunku na jakimś obszarze.',
      'Все люди или все животные одного вида на какой-то территории.',
      'All the people, or all the animals of one species, in a given area.',
    ],
    [
      ['*populacja* wilków', 'популяция волков', 'the wolf population'],
      ['wzrost *populacji*', 'рост численности', 'population growth'],
      [
        'badać *populację* dzików',
        'изучать популяцию кабанов',
        'to study the wild boar population',
      ],
      ['w całej *populacji*', 'среди всего населения', 'across the whole population'],
      ['dwie *populacje* rysi', 'две популяции рысей', 'two populations of lynx'],
    ],
    [
      [
        '*Populacja* dzików w mieście ma się świetnie i zwiedza śmietniki.',
        'Городская популяция кабанов процветает и обследует помойки.',
        'The town’s wild boar population is doing very well and is touring the bins.',
      ],
      [
        'Ta choroba dotyczy około pięciu procent *populacji*.',
        'Эта болезнь затрагивает около пяти процентов населения.',
        'This condition affects about five percent of the population.',
      ],
      [
        'Ekolodzy chcą chronić małe *populacje* żab przy stawach.',
        'Экологи хотят охранять небольшие популяции лягушек у прудов.',
        'The ecologists want to protect the small frog populations by the ponds.',
      ],
    ],
    [
      ['liczebność *populacji*', 'численность популяции', 'population size'],
      ['*populacja* świata', 'население мира', 'the world’s population'],
    ]
  ),
  nota: page(
    [
      'Punkty od sędziów w sporcie albo oficjalne pismo, na przykład dyplomatyczne.',
      'Оценка судей в спорте или официальная бумага: дипломатическая нота, справка.',
      'A judge’s score in sport, or an official written note, for instance a diplomatic one.',
    ],
    [
      ['wysoka *nota* za styl', 'высокая оценка за стиль', 'a high mark for style'],
      ['sędziowskie *noty*', 'судейские оценки', 'the judges’ scores'],
      ['wysłać *notę* protestacyjną', 'направить ноту протеста', 'to send a note of protest'],
      ['nie zgadzać się z *notami*', 'не соглашаться с оценками', 'to disagree with the scores'],
      [
        'przeczytać *notę* o autorze',
        'прочитать справку об авторе',
        'to read the note about the author',
      ],
    ],
    [
      [
        'Ambasador przekazał *notę* ministrowi spraw zagranicznych.',
        'Посол передал ноту министру иностранных дел.',
        'The ambassador handed a note to the foreign minister.',
      ],
      [
        'Na okładce jest krótka *nota* o autorze i jego zdjęcie z psem.',
        'На обложке есть короткая справка об авторе и его фото с собакой.',
        'On the cover there is a short note about the author and a photo of him with his dog.',
      ],
      [
        'Bociana dałaby sernikowi najwyższą *notę*, ale chce jeszcze jeden kawałek.',
        'Бочана поставила бы чизкейку высший балл, но хочет ещё кусочек.',
        'Bociana would give the cheesecake top marks, but first she wants another slice.',
      ],
    ],
    [
      ['*nota* dyplomatyczna', 'дипломатическая нота', 'a diplomatic note'],
      ['*nota* biograficzna', 'биографическая справка', 'a biographical note'],
    ],
    [
      'Музыкальная нота по-польски – nuta. Nota – это официальная бумага или оценка.',
      'A musical note is nuta. Nota is an official document or a score.',
    ]
  ),
  otoczenie: page(
    [
      'To, co jest dookoła: miejsca, rzeczy i ludzie blisko ciebie.',
      'Всё, что вокруг: место, вещи и люди рядом с тобой.',
      'Everything around you: the place, the things and the people close by.',
    ],
    [
      ['miłe *otoczenie*', 'приятная обстановка', 'pleasant surroundings'],
      ['zmiana *otoczenia*', 'смена обстановки', 'a change of scene'],
      [
        'czuć się dobrze w nowym *otoczeniu*',
        'хорошо чувствовать себя на новом месте',
        'to feel at home in new surroundings',
      ],
      ['ktoś z mojego *otoczenia*', 'кто-то из моего окружения', 'somebody I know well'],
      [
        'żyć w zgodzie z *otoczeniem*',
        'ладить с окружающими',
        'to get along with those around you',
      ],
    ],
    [
      [
        'Po tygodniu przy biurku potrzebuję zmiany *otoczenia*, choćby na balkonie.',
        'После недели за столом мне нужна смена обстановки, хотя бы на балконе.',
        'After a week at my desk I need a change of scene, if only on the balcony.',
      ],
      [
        'Szklany biurowiec między starymi kamienicami zupełnie nie pasuje do *otoczenia*.',
        'Стеклянный офисный центр среди старых домов совсем не вписывается в окружение.',
        'The glass office block among the old tenements doesn’t fit in with its surroundings at all.',
      ],
      [
        'Profesor tak się zamyśla, że nie zwraca uwagi na *otoczenie*.',
        'Профессор так задумывается, что не замечает ничего вокруг.',
        'The professor gets so lost in thought that he pays no attention to his surroundings.',
      ],
    ],
    [
      ['w *otoczeniu* zieleni', 'в окружении зелени', 'surrounded by greenery'],
      ['najbliższe *otoczenie*', 'ближайшее окружение', 'immediate surroundings'],
    ]
  ),
  prawdopodobny: page(
    [
      'Taki, który pewnie się zdarzy albo pewnie jest prawdą.',
      'То, что скорее всего случится или окажется правдой.',
      'Something that will probably happen or is probably true.',
    ],
    [
      ['*prawdopodobny* termin', 'вероятный срок', 'the likely date'],
      ['*prawdopodobna* przyczyna', 'вероятная причина', 'the probable cause'],
      ['to mało *prawdopodobne*', 'это маловероятно', 'that’s unlikely'],
      ['najbardziej *prawdopodobna* wersja', 'самая вероятная версия', 'the most likely version'],
      [
        'kilka *prawdopodobnych* wyjaśnień',
        'несколько вероятных объяснений',
        'several likely explanations',
      ],
    ],
    [
      [
        'Jest bardzo *prawdopodobne*, że pociąg się spóźni.',
        'Очень вероятно, что поезд опоздает.',
        'It’s very likely that the train will be late.',
      ],
      [
        'Historia o punktualnym hydrauliku nie wydaje się panu Rudkowi zbyt *prawdopodobna*.',
        'История о пунктуальном сантехнике не кажется Рудеку слишком правдоподобной.',
        'Rudek doesn’t find the story about a punctual plumber very plausible.',
      ],
      [
        'Lekarz wymienił dwie *prawdopodobne* przyczyny kaszlu i zlecił badanie.',
        'Врач назвал две вероятные причины кашля и назначил анализ.',
        'The doctor named two likely causes of the cough and ordered a test.',
      ],
    ],
    [
      ['wysoce *prawdopodobny*', 'весьма вероятный', 'highly likely'],
      ['*prawdopodobny* scenariusz', 'вероятный сценарий', 'a likely scenario'],
    ]
  ),
  łańcuch: page(
    [
      'Rząd kółek z metalu połączonych jedno z drugim. Także ciąg rzeczy, które następują po sobie.',
      'Металлические звенья, сцепленные друг с другом. А ещё цепочка чего-то по порядку.',
      'Metal rings linked one into another. Also a series of connected things.',
    ],
    [
      ['*łańcuch* od roweru', 'велосипедная цепь', 'a bicycle chain'],
      ['nasmarować *łańcuch*', 'смазать цепь', 'to oil the chain'],
      ['pies na *łańcuchu*', 'пёс на цепи', 'a dog on a chain'],
      ['*łańcuchy* na koła', 'цепи на колёса', 'snow chains'],
      ['przypiąć *łańcuchem*', 'пристегнуть цепью', 'to fasten with a chain'],
    ],
    [
      [
        'Na choinkę dzieci zrobiły długi *łańcuch* z kolorowego papieru.',
        'На ёлку дети сделали длинную цепь из цветной бумаги.',
        'The children made a long paper chain for the Christmas tree.',
      ],
      [
        'Zimą w górach kierowcy czasem muszą zakładać *łańcuchy*.',
        'Зимой в горах водителям иногда приходится надевать цепи.',
        'In winter drivers in the mountains sometimes have to put on snow chains.',
      ],
      [
        'Teodor co niedzielę smaruje *łańcuch*, nawet gdy rower stał cały tydzień.',
        'Теодор каждое воскресенье смазывает цепь, даже если велосипед всю неделю стоял.',
        'Teodor oils his chain every Sunday, even if the bike hasn’t moved all week.',
      ],
    ],
    [
      ['*łańcuch* dostaw', 'цепочка поставок', 'a supply chain'],
      ['*łańcuch* górski', 'горная цепь', 'a mountain range'],
    ],
    [
      'Тонкая цепочка на шею – łańcuszek. Łańcuch – это толстая, тяжёлая цепь.',
      'A necklace chain is łańcuszek; łańcuch is a big heavy chain.',
    ]
  ),
  trawa: page(
    [
      'Niskie zielone rośliny, które rosną w parku, na łące i w ogródku.',
      'Низкая зелёная растительность на лужайке, в парке, на лугу.',
      'The short green plants that cover lawns, parks and meadows.',
    ],
    [
      ['skosić *trawę*', 'подстричь газон', 'to mow the lawn'],
      ['leżeć na *trawie*', 'лежать на траве', 'to lie on the grass'],
      ['zapach świeżej *trawy*', 'запах свежей травы', 'the smell of fresh grass'],
      ['wysokie *trawy*', 'высокие травы', 'tall grasses'],
      ['pokryty *trawą*', 'поросший травой', 'covered in grass'],
    ],
    [
      [
        'Usiądźmy na *trawie*, wszystkie ławki w parku są zajęte.',
        'Давай сядем на траву, все лавочки в парке заняты.',
        'Let’s sit on the grass, all the park benches are taken.',
      ],
      [
        'Pies wytarzał się w mokrej *trawie* i wrócił zielony.',
        'Пёс повалялся в мокрой траве и вернулся зелёным.',
        'The dog rolled in the wet grass and came home green.',
      ],
      [
        'Sąsiad kosi *trawę* zawsze wtedy, gdy pan Rudek zasypia.',
        'Сосед косит траву всегда именно тогда, когда Рудек засыпает.',
        'The neighbour always mows the grass just as Rudek is dropping off.',
      ],
    ],
    [
      ['źdźbło *trawy*', 'травинка', 'a blade of grass'],
      [
        'wiedzieć, co w *trawie* piszczy',
        'быть в курсе того, что происходит',
        'to know what’s going on behind the scenes',
      ],
    ]
  ),
  publicznie: page(
    [
      'Przy wszystkich, tak że inni to widzą albo słyszą.',
      'На людях, так что все это видят или слышат.',
      'In front of everybody, so that others see or hear it.',
    ],
    [
      ['przemawiać *publicznie*', 'выступать публично', 'to speak in public'],
      ['*publicznie* przeprosić', 'публично извиниться', 'to apologise publicly'],
      ['nie płakać *publicznie*', 'не плакать на людях', 'not to cry in public'],
      [
        'ogłosić coś *publicznie*',
        'объявить что-то во всеуслышание',
        'to announce something publicly',
      ],
      ['*publicznie* dostępny', 'общедоступный', 'publicly available'],
    ],
    [
      [
        'Trochę się boję mówić *publicznie*, więc ćwiczę przed lustrem.',
        'Я немного боюсь выступать перед людьми, поэтому репетирую перед зеркалом.',
        'I’m a bit afraid of public speaking, so I practise in front of the mirror.',
      ],
      [
        'Minister obiecał to *publicznie*, przed kamerami.',
        'Министр пообещал это публично, перед камерами.',
        'The minister promised it publicly, in front of the cameras.',
      ],
      [
        'Nie chwal mnie tak *publicznie*, bo robię się czerwony jak burak.',
        'Не хвали меня так при всех, а то я краснею как рак.',
        'Don’t praise me like that in front of people, I go as red as a beetroot.',
      ],
    ],
    [
      ['występować *publicznie*', 'выступать перед публикой', 'to appear in public'],
      ['*publicznie* skrytykować', 'публично раскритиковать', 'to criticise publicly'],
    ]
  ),
  pocałunek: page(
    [
      'Dotknięcie kogoś ustami na znak, że się go kocha albo bardzo lubi.',
      'Когда касаются кого-то губами в знак любви или нежности.',
      'Touching someone with your lips to show love or affection.',
    ],
    [
      ['czuły *pocałunek*', 'нежный поцелуй', 'a tender kiss'],
      ['posłać *pocałunek*', 'послать поцелуй', 'to blow a kiss'],
      ['bez *pocałunku* nie zasnę', 'без поцелуя я не усну', 'I can’t go to sleep without a kiss'],
      ['pożegnać *pocałunkiem*', 'поцеловать на прощание', 'to kiss goodbye'],
      ['tysiąc *pocałunków*', 'тысяча поцелуев', 'a thousand kisses'],
    ],
    [
      [
        'Na kartce z wakacji babcia przesłała wnukom mnóstwo *pocałunków*.',
        'На открытке из отпуска бабушка передала внукам кучу поцелуев.',
        'On her holiday postcard Grandma sent the grandchildren lots of kisses.',
      ],
      [
        'Przez długi *pocałunek* na peronie prawie spóźnili się na pociąg.',
        'Из-за долгого поцелуя на перроне они чуть не опоздали на поезд.',
        'Because of a long kiss on the platform they almost missed their train.',
      ],
      [
        'Ten aktor mówi, że sceny z *pocałunkiem* powtarza się po kilkanaście razy.',
        'Этот актёр говорит, что сцены с поцелуем переснимают по десять с лишним раз.',
        'The actor says that kissing scenes are reshot a dozen times or more.',
      ],
    ],
    [
      ['*pocałunek* w policzek', 'поцелуй в щёку', 'a kiss on the cheek'],
      ['*pocałunek* na dobranoc', 'поцелуй на ночь', 'a goodnight kiss'],
    ]
  ),
  tkwić: page(
    [
      'Być gdzieś długo i nie móc się ruszyć. O problemie: mieć gdzieś przyczynę.',
      'Долго находиться где-то без движения. А про проблему – в чём она кроется.',
      'To stay somewhere for ages without moving. Of a problem: to lie in something.',
    ],
    [
      ['*tkwić* w korku', 'стоять в пробке', 'to be stuck in traffic'],
      ['klucz *tkwi* w zamku', 'ключ торчит в замке', 'the key is in the lock'],
      ['w tym *tkwi* problem', 'вот в чём проблема', 'that’s where the problem lies'],
      ['*tkwiliśmy* tam do nocy', 'мы проторчали там до ночи', 'we were stuck there till night'],
      [
        'gwoździe *tkwią* w ścianie',
        'гвозди торчат в стене',
        'the nails are still stuck in the wall',
      ],
    ],
    [
      [
        'Diabeł *tkwi* w szczegółach, więc przeczytaj umowę do końca.',
        'Дьявол кроется в деталях, так что дочитай договор до конца.',
        'The devil is in the detail, so read the contract to the end.',
      ],
      [
        'Profesor od rana *tkwi* nad jednym przypisem i nie chce obiadu.',
        'Профессор с утра сидит над одной сноской и отказывается обедать.',
        'The professor has been stuck on one footnote all morning and won’t have any lunch.',
      ],
      [
        'Nie *tkwij* tak w drzwiach, tylko wejdź i zamknij, bo wieje.',
        'Не торчи в дверях, заходи и закрывай, а то дует.',
        'Don’t hover in the doorway, come in and shut it, there’s a draught.',
      ],
    ],
    [
      ['*tkwić* w błędzie', 'заблуждаться', 'to be mistaken'],
      ['*tkwić* w miejscu', 'топтаться на месте', 'to be stuck in one place'],
    ]
  ),
  wyjątkowo: page(
    [
      'Inaczej niż zwykle, tylko tym razem. Albo: bardzo, bardziej niż inne.',
      'Не так, как обычно, только сейчас. А ещё «на редкость»: очень, сильнее обычного.',
      'Not as usual, just this once. It can also mean “unusually”, “remarkably”.',
    ],
    [
      ['*wyjątkowo* dzisiaj', 'сегодня в виде исключения', 'just for today'],
      ['*wyjątkowo* ciepły maj', 'на редкость тёплый май', 'an unusually warm May'],
      ['*wyjątkowo* dobra zupa', 'на редкость вкусный суп', 'remarkably good soup'],
      [
        'możemy to zrobić *wyjątkowo*',
        'мы можем сделать это в порядке исключения',
        'we can make an exception',
      ],
      ['*wyjątkowo* trudny dzień', 'на редкость тяжёлый день', 'an exceptionally hard day'],
    ],
    [
      [
        'W piątek biuro *wyjątkowo* będzie czynne tylko do dwunastej.',
        'В пятницу офис в виде исключения работает только до двенадцати.',
        'On Friday the office will, exceptionally, be open only until twelve.',
      ],
      [
        'Autobus przyjechał *wyjątkowo* punktualnie i nikt na niego nie zdążył.',
        'Автобус пришёл на редкость вовремя, и никто на него не успел.',
        'The bus was unusually punctual, and nobody was in time for it.',
      ],
      [
        'Szarlotka *wyjątkowo* kupiła ciasto w sklepie i prosi o dyskrecję.',
        'Шарлотка в кои-то веки купила пирог в магазине и просит никому не говорить.',
        'For once Szarlotka has bought a cake from a shop, and she asks you not to tell.',
      ],
    ],
    [
      ['*wyjątkowo* dobrze', 'на редкость хорошо', 'remarkably well'],
      ['tym razem *wyjątkowo*', 'на этот раз в порядке исключения', 'just this once'],
    ]
  ),
  odmiana: page(
    [
      'Inny rodzaj czegoś albo zmiana. W gramatyce: formy jednego słowa.',
      'Сорт или разновидность, а ещё перемена. В грамматике – как изменяется слово.',
      'A kind or variety of something, or a change. In grammar, the forms of a word.',
    ],
    [
      ['nowa *odmiana* pomidorów', 'новый сорт помидоров', 'a new variety of tomato'],
      ['dla *odmiany*', 'для разнообразия', 'for a change'],
      [
        'hodować różne *odmiany* róż',
        'выращивать разные сорта роз',
        'to grow different varieties of rose',
      ],
      ['tabela z *odmianą* czasownika', 'таблица спряжения глагола', 'a verb conjugation table'],
      ['mylić się przy *odmianie*', 'ошибаться при склонении', 'to make mistakes when declining'],
    ],
    [
      [
        'Zróbmy dla *odmiany* kolację bez ziemniaków.',
        'Давай для разнообразия поужинаем без картошки.',
        'Let’s have supper without potatoes for a change.',
      ],
      [
        '*Odmiany* liczebników boją się nawet Polacy.',
        'Склонения числительных боятся даже поляки.',
        'Even Poles are afraid of declining numerals.',
      ],
      [
        'Ta *odmiana* śliwek dojrzewa dopiero we wrześniu.',
        'Этот сорт слив созревает только в сентябре.',
        'This variety of plum doesn’t ripen until September.',
      ],
    ],
    [
      ['*odmiana* przez przypadki', 'склонение по падежам', 'declension'],
      ['miła *odmiana*', 'приятное разнообразие', 'a welcome change'],
    ],
    [
      '«Отмена» по-польски – odwołanie. Odmiana – это сорт, перемена или склонение.',
      'It looks like the Russian for “cancellation”, but that is odwołanie.',
    ]
  ),
  ludność: page(
    [
      'Wszyscy ludzie, którzy mieszkają w danym miejscu. Słowo tylko w liczbie pojedynczej.',
      'Все люди, живущие в каком-то месте: население города или страны.',
      'All the people who live in a particular place.',
    ],
    [
      ['*ludność* miasta', 'население города', 'the population of the town'],
      ['spis *ludności*', 'перепись населения', 'a census'],
      ['ostrzec *ludność*', 'предупредить население', 'to warn the population'],
      ['pomoc dla *ludności*', 'помощь населению', 'help for the population'],
      ['kontakt z miejscową *ludnością*', 'контакт с местными жителями', 'contact with the locals'],
    ],
    [
      [
        '*Ludność* wiejska coraz częściej dojeżdża do pracy w mieście.',
        'Сельское население всё чаще ездит на работу в город.',
        'People in the countryside more and more often commute to town.',
      ],
      [
        'Po burzy straż prosiła *ludność* o pozostanie w domach.',
        'После грозы спасатели просили население оставаться дома.',
        'After the storm the fire service asked residents to stay indoors.',
      ],
      [
        'Profesor wie, ile *ludności* miało to miasto w średniowieczu, ale nie wie, ile ma mleka.',
        'Профессор знает, сколько жителей было в этом городе в средние века, но не знает, сколько у него молока.',
        'The professor knows how many people lived here in the Middle Ages, but not how much milk he has.',
      ],
    ],
    [
      ['*ludność* cywilna', 'мирное население', 'the civilian population'],
      ['liczba *ludności*', 'численность населения', 'the number of inhabitants'],
    ]
  ),
  inicjatywa: page(
    [
      'Pomysł i pierwszy krok: ktoś sam zaczyna coś robić, bez polecenia.',
      'Когда кто-то сам, без приказа, что-то придумывает и начинает.',
      'When somebody comes up with something and starts it without being told to.',
    ],
    [
      ['ciekawa *inicjatywa*', 'интересное начинание', 'an interesting initiative'],
      ['z własnej *inicjatywy*', 'по собственной инициативе', 'on your own initiative'],
      ['wykazać się *inicjatywą*', 'проявить инициативу', 'to show initiative'],
      ['przejąć *inicjatywę*', 'перехватить инициативу', 'to take the initiative'],
      ['lokalne *inicjatywy*', 'местные инициативы', 'local initiatives'],
    ],
    [
      [
        'Dzejson z własnej *inicjatywy* strzyże za darmo dzieci przed pierwszym września.',
        'Джейсон по собственной инициативе бесплатно стрижёт детей перед первым сентября.',
        'On his own initiative Dzejson cuts children’s hair for free before the first of September.',
      ],
      [
        'Szefowa lubi ludzi z *inicjatywą*, byle nie w piątek o szesnastej.',
        'Начальница любит инициативных людей, только не в пятницу в четыре часа.',
        'The boss likes people with initiative, just not at four on a Friday.',
      ],
      [
        'Dzięki tej *inicjatywie* dzielnica ma nowe ławki i kosze.',
        'Благодаря этой инициативе в районе появились новые лавочки и урны.',
        'Thanks to this initiative the district has new benches and bins.',
      ],
    ],
    [
      ['*inicjatywa* obywatelska', 'гражданская инициатива', 'a citizens’ initiative'],
      ['wyjść z *inicjatywą*', 'выступить с инициативой', 'to put forward an initiative'],
    ]
  ),
  zamknięcie: page(
    [
      'Chwila, kiedy coś przestaje być otwarte albo kończy działać. Także to, czym coś się zamyka.',
      'Момент, когда что-то закрывают или оно перестаёт работать. А ещё запор, замок.',
      'The moment something shuts or stops operating. Also a fastening.',
    ],
    [
      ['*zamknięcie* drzwi', 'закрытие дверей', 'the closing of the doors'],
      ['godziny *zamknięcia*', 'часы закрытия', 'closing times'],
      ['tuż przed *zamknięciem*', 'перед самым закрытием', 'just before closing'],
      ['po *zamknięciu* urzędu', 'после закрытия учреждения', 'after the office has shut'],
      ['torba bez *zamknięcia*', 'сумка без застёжки', 'a bag with no fastening'],
    ],
    [
      [
        'Z powodu *zamknięcia* mostu autobus jedzie objazdem.',
        'Из-за закрытия моста автобус идёт в объезд.',
        'Because the bridge is closed the bus is taking a detour.',
      ],
      [
        '*Zamknięcie* biblioteki na remont potrwa do końca lata.',
        'Библиотека закрыта на ремонт до конца лета.',
        'The library will be shut for repairs until the end of summer.',
      ],
      [
        'Karolina wpada do apteki pięć minut przed *zamknięciem* i jest z siebie dumna.',
        'Каролина влетает в аптеку за пять минут до закрытия и гордится собой.',
        'Karolina dashes into the chemist’s five minutes before closing and is proud of herself.',
      ],
    ],
    [
      ['*zamknięcie* roku', 'закрытие года, подведение итогов', 'the year-end closing'],
      ['w *zamknięciu*', 'взаперти', 'locked up'],
    ]
  ),
  kapelusz: page(
    [
      'Nakrycie głowy z rondem dookoła. Tak samo nazywa się górę grzyba.',
      'Головной убор с полями. Так же называют и шляпку гриба.',
      'A head covering with a brim all round. The cap of a mushroom is called the same.',
    ],
    [
      ['słomkowy *kapelusz*', 'соломенная шляпа', 'a straw hat'],
      ['rondo *kapelusza*', 'поля шляпы', 'the brim of a hat'],
      ['pani w *kapeluszu*', 'дама в шляпе', 'a lady in a hat'],
      ['zdjąć *kapelusze*', 'снять шляпы', 'to take off your hats'],
      ['sklep z *kapeluszami*', 'шляпный магазин', 'a hat shop'],
    ],
    [
      [
        'Wiatr porwał mi *kapelusz* i potoczył go prosto do fontanny.',
        'Ветер сорвал с меня шляпу и покатил прямо в фонтан.',
        'The wind snatched my hat and rolled it straight into the fountain.',
      ],
      [
        'Ten borowik ma *kapelusz* wielki jak spodek.',
        'У этого белого гриба шляпка величиной с блюдце.',
        'This porcini has a cap as big as a saucer.',
      ],
      [
        'W teatrze proszę zdjąć *kapelusz*, bo pan z tyłu widzi tylko pióro.',
        'В театре снимите, пожалуйста, шляпу: мужчине сзади видно только перо.',
        'Please take your hat off in the theatre: the man behind can see nothing but the feather.',
      ],
    ],
    [
      ['*kapelusz* przeciwsłoneczny', 'шляпа от солнца', 'a sun hat'],
      ['uchylić *kapelusza*', 'приподнять шляпу', 'to tip your hat'],
    ]
  ),
  przeprosiny: page(
    [
      'Słowa, którymi mówisz, że ci przykro z powodu tego, co się stało.',
      'Слова о том, что тебе жаль и ты просишь прощения.',
      'The words with which you say you are sorry for what happened.',
    ],
    [
      ['szczere *przeprosiny*', 'искренние извинения', 'a sincere apology'],
      ['przyjąć *przeprosiny*', 'принять извинения', 'to accept an apology'],
      ['nie doczekać się *przeprosin*', 'не дождаться извинений', 'to get no apology'],
      ['zapomnieć o *przeprosinach*', 'забыть извиниться', 'to forget to apologise'],
      ['kwiaty z *przeprosinami*', 'цветы с извинениями', 'flowers with an apology'],
      ['zacząć od *przeprosin*', 'начать с извинений', 'to begin with an apology'],
    ],
    [
      [
        'Na *przeprosiny* upiekłam sąsiadom szarlotkę.',
        'В знак извинения я испекла соседям шарлотку.',
        'By way of apology I baked the neighbours an apple cake.',
      ],
      [
        'Proszę przyjąć nasze *przeprosiny* za opóźnienie dostawy.',
        'Приносим извинения за задержку доставки.',
        'Please accept our apologies for the delay in delivery.',
      ],
      [
        'Pan Rudek czeka na *przeprosiny* od kosiarki, a ta milczy.',
        'Рудек ждёт извинений от газонокосилки, а она молчит.',
        'Rudek is waiting for an apology from the lawnmower, and it isn’t saying a word.',
      ],
    ],
    [
      ['należą się *przeprosiny*', 'следует извиниться', 'an apology is due'],
      ['list z *przeprosinami*', 'письмо с извинениями', 'a letter of apology'],
    ],
    [
      'Это слово только во множественном числе: te przeprosiny, szczere przeprosiny.',
      'The word exists only in the plural: te przeprosiny, szczere przeprosiny.',
    ]
  ),
  dopasować: page(
    [
      'Zrobić albo wybrać coś tak, żeby pasowało do czegoś innego.',
      'Сделать или выбрать так, чтобы одно подходило к другому.',
      'To make or choose something so that it goes with something else.',
    ],
    [
      ['*dopasować* buty do stroju', 'подобрать обувь к наряду', 'to match shoes to an outfit'],
      ['*dopasuję* się do was', 'я подстроюсь под вас', 'I’ll fit in with you'],
      [
        '*dopasował* godziny do szkoły',
        'он подстроил часы под школу',
        'he fitted his hours round school',
      ],
      [
        '*dopasuj* zdjęcie do podpisu',
        'подбери к подписи фотографию',
        'match the photo to the caption',
      ],
      [
        '*dopasujemy* plan do pogody',
        'подстроим план под погоду',
        'we’ll fit the plan to the weather',
      ],
    ],
    [
      [
        'Musimy *dopasować* termin wyjazdu do twojego urlopu.',
        'Нам нужно подстроить дату отъезда под твой отпуск.',
        'We need to fit the date of the trip round your leave.',
      ],
      [
        'W tym zadaniu trzeba *dopasować* słowa do obrazków.',
        'В этом задании нужно соотнести слова с картинками.',
        'In this exercise you have to match the words to the pictures.',
      ],
      [
        'Teodor tak *dopasował* półkę do wnęki, że nie da się jej już wyjąć.',
        'Теодор так подогнал полку под нишу, что теперь её не вытащить.',
        'Teodor fitted the shelf to the alcove so well that now it won’t come out.',
      ],
    ],
    [
      ['*dopasować* się do grupy', 'влиться в коллектив', 'to fit into a group'],
      ['*dopasować* do potrzeb', 'подстроить под нужды', 'to tailor to needs'],
    ]
  ),
  literatura: page(
    [
      'Książki, wiersze i sztuki jako całość. Także teksty na jakiś temat.',
      'Всё написанное как искусство: романы, стихи, пьесы. А ещё книги по теме.',
      'Novels, poems and plays taken together. Also the writing on a particular subject.',
    ],
    [
      ['współczesna *literatura*', 'современная литература', 'contemporary literature'],
      ['nagroda w dziedzinie *literatury*', 'премия по литературе', 'a prize for literature'],
      ['rozmawiać o *literaturze*', 'говорить о литературе', 'to talk about literature'],
      [
        'interesować się *literaturą*',
        'интересоваться литературой',
        'to be interested in literature',
      ],
      ['*literatura* dla młodzieży', 'литература для подростков', 'young adult fiction'],
    ],
    [
      [
        'W bibliotece *literatura* dla dzieci stoi na dole, żeby łatwo sięgnąć.',
        'В библиотеке детская литература стоит внизу, чтобы было легко достать.',
        'In the library the children’s literature is on the bottom shelves, within easy reach.',
      ],
      [
        'Do egzaminu muszę przeczytać całą *literaturę* z listy, a mam tydzień.',
        'К экзамену мне надо прочитать всю литературу из списка, а у меня неделя.',
        'I have to read everything on the reading list for the exam, and I have a week.',
      ],
      [
        'Na lekcji *literatury* mówiliśmy o tym wierszu całą godzinę.',
        'На уроке литературы мы целый час говорили об этом стихотворении.',
        'In the literature lesson we spent a whole hour on that poem.',
      ],
    ],
    [
      ['*literatura* piękna', 'художественная литература', 'fiction'],
      ['*literatura* faktu', 'документальная проза', 'non-fiction'],
    ]
  ),
  pasja: page(
    [
      'Coś, co bardzo lubisz robić i czemu chętnie poświęcasz czas.',
      'Дело, которое очень любишь и которому с радостью отдаёшь время.',
      'Something you love doing and gladly give your time to.',
    ],
    [
      ['moja *pasja*', 'моё увлечение', 'my passion'],
      ['człowiek z *pasją*', 'увлечённый человек', 'a person with a passion'],
      ['gotować z *pasją*', 'готовить с душой', 'to cook with passion'],
      ['mieć jakąś *pasję*', 'чем-то увлекаться', 'to have a passion for something'],
      ['oddać się swojej *pasji*', 'отдаться любимому делу', 'to devote yourself to your passion'],
      ['dzielić z kimś *pasje*', 'разделять чьи-то увлечения', 'to share somebody’s interests'],
    ],
    [
      [
        'Na emeryturze dziadek odkrył nową *pasję* i teraz hoduje pomidory.',
        'На пенсии дедушка открыл новое увлечение и теперь выращивает помидоры.',
        'In retirement Grandad discovered a new passion and now grows tomatoes.',
      ],
      [
        'Karolina opowiada o radiu z taką *pasją*, że herbata zdąży wystygnąć.',
        'Каролина рассказывает о радио с такой страстью, что чай успевает остыть.',
        'Karolina talks about radio with such passion that the tea goes cold.',
      ],
      [
        'Czy masz jakąś *pasję* poza pracą?',
        'У тебя есть какое-то увлечение помимо работы?',
        'Do you have a passion outside work?',
      ],
    ],
    [
      ['z prawdziwą *pasją*', 'с настоящей страстью', 'with real passion'],
      ['*pasja* do gotowania', 'страсть к готовке', 'a passion for cooking'],
    ],
    [
      'Увлечение чем-то – pasja do и родительный: pasja do podróży.',
      'A passion for something is pasja do with the genitive.',
    ]
  ),
  fizyka: page(
    [
      'Nauka o tym, jak działa świat: ruch, światło, ciepło, prąd.',
      'Наука о том, как устроен мир: движение, свет, тепло, электричество.',
      'The science of how the world works: motion, light, heat, electricity.',
    ],
    [
      ['*fizyka* jądrowa', 'ядерная физика', 'nuclear physics'],
      ['lekcja *fizyki*', 'урок физики', 'a physics lesson'],
      ['dobry z *fizyki*', 'силён в физике', 'good at physics'],
      ['zdawać *fizykę*', 'сдавать физику', 'to take a physics exam'],
      ['zajmować się *fizyką*', 'заниматься физикой', 'to work in physics'],
    ],
    [
      [
        'Jutro mam sprawdzian z *fizyki*, a umiem tylko to, że prąd kopie.',
        'Завтра у меня контрольная по физике, а я знаю только, что ток бьётся.',
        'I have a physics test tomorrow, and all I know is that electricity gives you a shock.',
      ],
      [
        'Nasza nauczycielka *fizyki* wszystko pokazywała na doświadczeniach.',
        'Наша учительница физики всё показывала на опытах.',
        'Our physics teacher demonstrated everything with experiments.',
      ],
      [
        'Profesor tłumaczył w kuchni prawa *fizyki*, aż wykipiało mu mleko.',
        'Профессор объяснял на кухне законы физики, пока у него не убежало молоко.',
        'The professor was explaining the laws of physics in the kitchen until his milk boiled over.',
      ],
    ],
    [
      ['prawa *fizyki*', 'законы физики', 'the laws of physics'],
      ['korepetycje z *fizyki*', 'частные уроки физики', 'private lessons in physics'],
    ]
  ),
  cierpliwość: page(
    [
      'Umiesz spokojnie czekać albo znosić coś bez złości.',
      'Умение спокойно ждать и не злиться.',
      'The ability to wait or put up with things calmly.',
    ],
    [
      ['anielska *cierpliwość*', 'ангельское терпение', 'the patience of a saint'],
      ['brak *cierpliwości*', 'нехватка терпения', 'lack of patience'],
      ['z *cierpliwością*', 'с терпением', 'with patience'],
      ['dziękuję za *cierpliwość*', 'спасибо за терпение', 'thank you for your patience'],
      ['uczyć się *cierpliwości*', 'учиться терпению', 'to learn patience'],
    ],
    [
      [
        'Wędkowanie uczy *cierpliwości*, zwłaszcza gdy ryby mają inne plany.',
        'Рыбалка учит терпению, особенно когда у рыб другие планы.',
        'Fishing teaches patience, especially when the fish have other plans.',
      ],
      [
        'Nauczycielka tłumaczyła to piąty raz z tą samą *cierpliwością*.',
        'Учительница объясняла это в пятый раз с тем же терпением.',
        'The teacher explained it for the fifth time with the same patience.',
      ],
      [
        'Pan Rudek ma *cierpliwość* tylko do jednego: do poduszki.',
        'Терпения Рудеку хватает только на одно: на подушку.',
        'Rudek has patience for one thing only: his pillow.',
      ],
    ],
    [
      ['stracić *cierpliwość*', 'потерять терпение', 'to lose patience'],
      ['uzbroić się w *cierpliwość*', 'набраться терпения', 'to summon up your patience'],
    ]
  ),
  wyczuwać: page(
    [
      'Zauważać coś węchem, dotykiem albo intuicją, choć tego nie widać.',
      'Замечать что-то нюхом, на ощупь или чутьём, хотя этого не видно.',
      'To notice something by smell, touch or instinct although it can’t be seen.',
    ],
    [
      ['*wyczuwam* kłopoty', 'чую неприятности', 'I sense trouble'],
      ['*wyczuwa* się napięcie', 'чувствуется напряжение', 'you can feel the tension'],
      ['*wyczuł* zapach gazu', 'он почуял запах газа', 'he smelled gas'],
      ['*wyczujesz* to palcami', 'ты это нащупаешь пальцами', 'you’ll feel it with your fingers'],
      [
        'trudno *wyczuć*, co myśli',
        'трудно понять, что он думает',
        'it’s hard to tell what he thinks',
      ],
    ],
    [
      [
        'W tej zupie *wyczuwam* imbir i chyba trochę pomarańczy.',
        'В этом супе я чувствую имбирь и, кажется, немного апельсина.',
        'I can detect ginger in this soup, and a bit of orange, I think.',
      ],
      [
        'Lekarz delikatnie nacisnął brzuch, ale niczego niepokojącego nie *wyczuł*.',
        'Врач осторожно ощупал живот, но ничего тревожного не нашёл.',
        'The doctor pressed gently on the stomach but felt nothing worrying.',
      ],
      [
        'Dzieci od razu *wyczuwają*, gdy dorosły chowa czekoladę.',
        'Дети сразу чуют, когда взрослый прячет шоколад.',
        'Children sense at once when a grown-up is hiding chocolate.',
      ],
    ],
    [
      ['*wyczuć* dobry moment', 'поймать подходящий момент', 'to sense the right moment'],
      ['dać się *wyczuć*', 'чувствоваться', 'to be noticeable'],
    ]
  ),
  ujrzeć: page(
    [
      'Zobaczyć coś nagle. Słowo bardziej z książek niż z rozmowy.',
      'Увидеть, часто неожиданно. Слово книжное, в разговоре обычно говорят zobaczyć.',
      'To see, often suddenly. A bookish word; in conversation people say zobaczyć.',
    ],
    [
      ['*ujrzeć* światło dzienne', 'увидеть свет', 'to see the light of day'],
      ['*ujrzę* znów morze', 'я снова увижу море', 'I shall see the sea again'],
      ['nagle *ujrzał* dom', 'вдруг он увидел дом', 'suddenly he caught sight of a house'],
      ['*ujrzała* go w tłumie', 'она увидела его в толпе', 'she spotted him in the crowd'],
      ['jeszcze *ujrzysz*', 'ты ещё увидишь', 'you’ll see one day'],
    ],
    [
      [
        'Turyści *ujrzeli* zamek dopiero wtedy, gdy opadła mgła.',
        'Туристы увидели замок только тогда, когда рассеялся туман.',
        'The tourists didn’t catch sight of the castle until the fog lifted.',
      ],
      [
        'Ta powieść *ujrzała* światło dzienne dopiero po wielu latach.',
        'Этот роман увидел свет лишь спустя много лет.',
        'The novel didn’t see the light of day until many years later.',
      ],
      [
        'Otworzyłam lodówkę i *ujrzałam* jeden smutny ogórek.',
        'Я открыла холодильник и узрела один печальный огурец.',
        'I opened the fridge and beheld one sorry cucumber.',
      ],
    ],
    [
      ['*ujrzeć* na własne oczy', 'увидеть своими глазами', 'to see with your own eyes'],
      ['*ujrzeć* w nowym świetle', 'увидеть в новом свете', 'to see in a new light'],
    ]
  ),
  substancja: page(
    [
      'To, z czego coś jest zrobione: płyn, proszek albo gaz.',
      'То, из чего что-то состоит: жидкость, порошок или газ.',
      'What something is made of: a liquid, a powder or a gas.',
    ],
    [
      ['szkodliwe *substancje*', 'вредные вещества', 'harmful substances'],
      ['skład *substancji*', 'состав вещества', 'the composition of a substance'],
      [
        'zbadać nieznaną *substancję*',
        'исследовать неизвестное вещество',
        'to analyse an unknown substance',
      ],
      [
        'płyn ze żrącą *substancją*',
        'жидкость с едким веществом',
        'a liquid containing a corrosive substance',
      ],
      ['brak *substancji* odżywczych', 'нехватка питательных веществ', 'a lack of nutrients'],
    ],
    [
      [
        'Na butelce napisano, że zawiera *substancje* niebezpieczne dla ryb.',
        'На бутылке написано, что в ней есть вещества, опасные для рыб.',
        'The bottle says it contains substances that are dangerous to fish.',
      ],
      [
        'Na dnie kubka po wakacjach żyła nowa, nieznana nauce *substancja*.',
        'На дне кружки после отпуска обитало новое, неизвестное науке вещество.',
        'After the holidays a new substance unknown to science was living in the bottom of the mug.',
      ],
      [
        'Filtr zatrzymuje *substancje*, które zmieniają smak wody.',
        'Фильтр задерживает вещества, которые меняют вкус воды.',
        'The filter traps substances that change the taste of water.',
      ],
    ],
    [
      ['*substancje* odżywcze', 'питательные вещества', 'nutrients'],
      ['*substancja* chemiczna', 'химическое вещество', 'a chemical'],
    ]
  ),
  muzyk: page(
    [
      'Ktoś, kto gra na instrumencie albo tworzy muzykę, często zawodowo.',
      'Человек, который играет на инструменте или сочиняет музыку.',
      'Somebody who plays an instrument or makes music, often for a living.',
    ],
    [
      ['uliczny *muzyk*', 'уличный музыкант', 'a street musician'],
      [
        'koncert znanego *muzyka*',
        'концерт известного музыканта',
        'a concert by a well-known musician',
      ],
      ['wywiad z *muzykiem*', 'интервью с музыкантом', 'an interview with a musician'],
      [
        '*muzycy* stroją instrumenty',
        'музыканты настраивают инструменты',
        'the musicians are tuning up',
      ],
      ['zespół czterech *muzyków*', 'группа из четырёх музыкантов', 'a band of four musicians'],
    ],
    [
      [
        'Uliczny *muzyk* gra pod ratuszem tę samą piosenkę od rana.',
        'Уличный музыкант с утра играет у ратуши одну и ту же песню.',
        'A busker has been playing the same song outside the town hall since morning.',
      ],
      [
        'Bociana mówi, że z *muzykami* trzeba cierpliwie, zwłaszcza z perkusistą.',
        'Бочана говорит, что с музыкантами нужно терпение, особенно с ударником.',
        'Bociana says you need patience with musicians, especially the drummer.',
      ],
      [
        'Po koncercie publiczność długo nie chciała puścić *muzyków* do domu.',
        'После концерта публика долго не хотела отпускать музыкантов домой.',
        'After the concert the audience wouldn’t let the musicians go home for ages.',
      ],
    ],
    [
      ['*muzyk* jazzowy', 'джазовый музыкант', 'a jazz musician'],
      ['zawodowy *muzyk*', 'профессиональный музыкант', 'a professional musician'],
    ],
    [
      'Музыкант – muzyk. Слово muzykant тоже есть, но это скорее любитель из деревенского оркестра.',
      'The usual word is muzyk; muzykant is more of an amateur in a village band.',
    ]
  ),
  sierżant: page(
    [
      'Stopień w wojsku i w policji, niższy niż stopnie oficerskie.',
      'Звание в армии и полиции ниже офицерского.',
      'A rank in the army and the police, below an officer.',
    ],
    [
      ['młodszy *sierżant*', 'младший сержант', 'a junior sergeant'],
      ['rozkaz *sierżanta*', 'приказ сержанта', 'the sergeant’s order'],
      ['zameldować się *sierżantowi*', 'доложиться сержанту', 'to report to the sergeant'],
      ['rozmawiać z *sierżantem*', 'разговаривать с сержантом', 'to talk to the sergeant'],
      ['dwaj *sierżanci*', 'два сержанта', 'two sergeants'],
    ],
    [
      [
        '*Sierżant* zapisał numer roweru i obiecał zadzwonić.',
        'Сержант записал номер велосипеда и пообещал позвонить.',
        'The sergeant wrote down the bike’s number and promised to ring.',
      ],
      [
        'W tym filmie surowy *sierżant* okazuje się najmilszym człowiekiem w koszarach.',
        'В этом фильме суровый сержант оказывается самым добрым человеком в казарме.',
        'In the film the stern sergeant turns out to be the kindest man in the barracks.',
      ],
      [
        'Dziadek skończył służbę w wojsku jako *sierżant* i nadal równo składa koce.',
        'Дедушка отслужил в армии сержантом и до сих пор ровно складывает одеяла.',
        'Grandad left the army a sergeant and still folds blankets with perfect edges.',
      ],
    ],
    [
      ['*sierżant* policji', 'сержант полиции', 'a police sergeant'],
      ['awansować na *sierżanta*', 'получить звание сержанта', 'to be promoted to sergeant'],
    ]
  ),
  przybycie: page(
    [
      'To, że ktoś albo coś dociera na miejsce. Słowo dość oficjalne.',
      'Когда кто-то или что-то оказывается на месте. Слово довольно официальное.',
      'The fact of somebody or something getting to a place. A fairly formal word.',
    ],
    [
      ['*przybycie* pociągu', 'прибытие поезда', 'the arrival of the train'],
      ['godzina *przybycia*', 'время прибытия', 'the time of arrival'],
      [
        'dziękujemy za tak liczne *przybycie*',
        'спасибо, что пришли в таком количестве',
        'thank you for coming in such numbers',
      ],
      ['przed *przybyciem* karetki', 'до приезда скорой', 'before the ambulance arrives'],
      ['po *przybyciu* na miejsce', 'по прибытии на место', 'on arriving'],
    ],
    [
      [
        'Po *przybyciu* na lotnisko proszę zgłosić się do odprawy.',
        'По прибытии в аэропорт пройдите, пожалуйста, на регистрацию.',
        'On arriving at the airport, please go to check-in.',
      ],
      [
        'Orkiestra zagrała na *przybycie* burmistrza, choć przyszedł tylko po bułki.',
        'Оркестр заиграл к приходу мэра, хотя тот пришёл всего лишь за булочками.',
        'The band struck up for the mayor’s arrival, although he had only come for bread rolls.',
      ],
      [
        '*Przybycie* cioci zawsze oznacza słoiki i pytania o ślub.',
        'Приезд тёти всегда означает банки с заготовками и вопросы о свадьбе.',
        'My aunt’s arrival always means jars of preserves and questions about weddings.',
      ],
    ],
    [
      ['planowane *przybycie*', 'ожидаемое прибытие', 'estimated arrival'],
      ['potwierdzić *przybycie*', 'подтвердить, что придёшь', 'to confirm attendance'],
    ]
  ),
  grunt: page(
    [
      'Ziemia, na której się stoi, buduje albo sieje. Potocznie też: rzecz najważniejsza.',
      'Земля, на которой стоят, строят или сеют. А в разговоре grunt to... значит «главное...».',
      'Land you stand, build or sow on. Colloquially grunt to... means “the main thing is...”.',
    ],
    [
      ['kupić *grunt*', 'купить участок', 'to buy land'],
      ['stanąć na twardym *gruncie*', 'встать на твёрдую почву', 'to stand on firm ground'],
      ['podatek od *gruntów*', 'налог на землю', 'land tax'],
      [
        'szukać *gruntu* pod nogami',
        'нащупывать дно ногами',
        'to feel for the bottom with your feet',
      ],
      ['*grunt* to zdrowie', 'главное – здоровье', 'health is what matters'],
    ],
    [
      [
        '*Grunt* to się wyspać, reszta jakoś się ułoży.',
        'Главное – выспаться, остальное как-нибудь уладится.',
        'The main thing is to get some sleep; the rest will sort itself out.',
      ],
      [
        'Po deszczu *grunt* jest tak miękki, że buty zostają w ogrodzie.',
        'После дождя земля такая мягкая, что ботинки остаются в огороде.',
        'After rain the ground is so soft that your shoes stay behind in the garden.',
      ],
      [
        'Teodor sprawdził *grunt* przed rozstawieniem namiotu i znalazł tylko jeden kamień.',
        'Теодор проверил землю, прежде чем ставить палатку, и нашёл всего один камень.',
        'Teodor checked the ground before pitching the tent and found just one stone.',
      ],
    ],
    [
      ['*grunt* rolny', 'сельскохозяйственная земля', 'farmland'],
      ['w *gruncie* rzeczy', 'в сущности', 'basically'],
    ]
  ),
  chemia: page(
    [
      'Nauka o tym, z czego są rzeczy i jak się łączą. Potocznie też środki czystości.',
      'Наука о веществах и реакциях. А в магазине chemia – это бытовая химия.',
      'The science of substances and reactions. In a shop chemia also means cleaning products.',
    ],
    [
      ['*chemia* organiczna', 'органическая химия', 'organic chemistry'],
      ['nauczyciel *chemii*', 'учитель химии', 'a chemistry teacher'],
      ['iść na *chemię*', 'пойти на химфак', 'to study chemistry'],
      ['jedzenie z *chemią*', 'еда с химией', 'food full of additives'],
      ['między nimi jest *chemia*', 'между ними искра', 'there’s chemistry between them'],
    ],
    [
      [
        'Po *chemię* do łazienki jadę raz w miesiącu do dużego sklepu.',
        'За бытовой химией для ванной я раз в месяц езжу в большой магазин.',
        'Once a month I go to a big shop for bathroom cleaning products.',
      ],
      [
        'W tym serniku nie ma żadnej *chemii*, tylko twaróg, jajka i cierpliwość.',
        'В этом чизкейке никакой химии, только творог, яйца и терпение.',
        'There are no additives in this cheesecake, just curd cheese, eggs and patience.',
      ],
      [
        'Czy umiesz mi wytłumaczyć to zadanie z *chemii*?',
        'Можешь объяснить мне эту задачу по химии?',
        'Can you explain this chemistry problem to me?',
      ],
    ],
    [
      ['*chemia* gospodarcza', 'бытовая химия', 'household chemicals'],
      ['matura z *chemii*', 'выпускной экзамен по химии', 'the school-leaving exam in chemistry'],
    ]
  ),
  atrakcyjny: page(
    [
      'Taki, który przyciąga: ładny albo po prostu korzystny.',
      'Такой, что притягивает: красивый или просто выгодный.',
      'Something that draws you in: good-looking, or simply a good deal.',
    ],
    [
      ['*atrakcyjna* oferta', 'выгодное предложение', 'an attractive offer'],
      ['*atrakcyjny* wygląd', 'привлекательная внешность', 'an attractive appearance'],
      ['w *atrakcyjnej* cenie', 'по выгодной цене', 'at an attractive price'],
      [
        'miejsce *atrakcyjne* dla turystów',
        'место, привлекательное для туристов',
        'a place that attracts tourists',
      ],
      ['szukać *atrakcyjnych* wycieczek', 'искать интересные туры', 'to look for appealing trips'],
    ],
    [
      [
        'Ta praca nie jest dla mnie *atrakcyjna*, bo dojazd trwa dwie godziny.',
        'Эта работа меня не привлекает, потому что дорога занимает два часа.',
        'The job doesn’t appeal to me, as the commute takes two hours.',
      ],
      [
        'Kamienica w centrum wydaje się *atrakcyjna*, ale piec w niej pamięta czasy królów.',
        'Дом в центре кажется заманчивым, но печка в нём помнит времена королей.',
        'The old building in the centre seems tempting, but its stove goes back to the days of kings.',
      ],
      [
        'Dzejson uważa, że wąsy czynią każdego bardziej *atrakcyjnym*.',
        'Джейсон считает, что усы делают любого привлекательнее.',
        'Dzejson thinks a moustache makes anyone more attractive.',
      ],
    ],
    [
      ['*atrakcyjna* lokalizacja', 'выгодное расположение', 'a desirable location'],
      ['*atrakcyjne* warunki', 'выгодные условия', 'attractive terms'],
    ]
  ),
  zainwestować: page(
    [
      'Włożyć pieniądze, czas albo wysiłek, żeby potem coś z tego mieć.',
      'Вложить деньги, время или силы, чтобы потом получить отдачу.',
      'To put money, time or effort into something so as to get a return later.',
    ],
    [
      ['*zainwestować* w naukę', 'вложиться в учёбу', 'to invest in learning'],
      ['*zainwestuję* w lepsze buty', 'я вложусь в ботинки получше', 'I’ll invest in better shoes'],
      ['firma *zainwestowała* miliony', 'фирма вложила миллионы', 'the company invested millions'],
      [
        'od lat *inwestuje* w akcje',
        'он много лет вкладывает в акции',
        'he has been investing in shares for years',
      ],
      ['*zainwestujmy* w czajnik', 'давай разоримся на чайник', 'let’s invest in a kettle'],
    ],
    [
      [
        'Teodor *zainwestował* w dobre narzędzia i teraz pożycza je cała klatka.',
        'Теодор вложился в хорошие инструменты, и теперь их одалживает весь подъезд.',
        'Teodor invested in good tools, and now the whole stairwell borrows them.',
      ],
      [
        'Zanim *zainwestujesz* pieniądze, przeczytaj dokładnie warunki.',
        'Прежде чем вкладывать деньги, внимательно прочитай условия.',
        'Before you invest your money, read the terms carefully.',
      ],
      [
        'Gmina chce *zainwestować* w nowe ścieżki rowerowe.',
        'Гмина хочет вложить деньги в новые велодорожки.',
        'The council wants to invest in new cycle paths.',
      ],
    ],
    [
      ['*zainwestować* w siebie', 'вкладываться в себя', 'to invest in yourself'],
      ['dobrze *zainwestować* pieniądze', 'удачно вложить деньги', 'to invest money wisely'],
    ]
  ),
  presja: page(
    [
      'Kiedy ktoś lub coś zmusza cię do pośpiechu albo do decyzji.',
      'Когда на тебя давят: торопят или вынуждают что-то решить.',
      'When somebody or something pushes you to hurry or to decide.',
    ],
    [
      ['*presja* czasu', 'нехватка времени, спешка', 'time pressure'],
      ['pracować pod *presją*', 'работать под давлением', 'to work under pressure'],
      ['nie ulegać *presji*', 'не поддаваться нажиму', 'not to give in to pressure'],
      ['wywierać *presję* na kimś', 'давить на кого-то', 'to put pressure on somebody'],
      ['radzić sobie z *presją*', 'справляться с давлением', 'to cope with pressure'],
    ],
    [
      [
        'Sprzedawca nie wywierał na nas żadnej *presji*, po prostu parzył kawę.',
        'Продавец никак на нас не давил, он просто варил кофе.',
        'The salesman didn’t put any pressure on us; he simply made coffee.',
      ],
      [
        'Pod *presją* mieszkańców gmina wreszcie naprawiła chodnik.',
        'Под давлением жителей гмина наконец починила тротуар.',
        'Under pressure from residents the council finally mended the pavement.',
      ],
      [
        'Karolina dobrze pracuje pod *presją*, bo w radiu nie da się powiedzieć „za chwilę”.',
        'Каролина хорошо работает под давлением: на радио не скажешь «сейчас, минутку».',
        'Karolina works well under pressure, since on the radio you can’t say “just a moment”.',
      ],
    ],
    [
      ['*presja* otoczenia', 'давление окружающих', 'peer pressure'],
      ['czuć *presję*', 'чувствовать давление', 'to feel the pressure'],
    ],
    [
      'Артериальное давление и давление в шинах – ciśnienie. Presja – только психологический нажим.',
      'Blood and tyre pressure is ciśnienie; presja is the pressure you feel from people or deadlines.',
    ]
  ),
  przekaz: page(
    [
      'To, co ktoś chce powiedzieć filmem lub reklamą. Na poczcie: wysłane pieniądze.',
      'Идея, которую хотят донести фильмом или рекламой. А на почте – денежный перевод.',
      'The idea a film or advert is meant to get across. At the post office, money sent to somebody.',
    ],
    [
      ['jasny *przekaz*', 'ясный посыл', 'a clear message'],
      ['nie rozumieć *przekazu*', 'не понимать посыла', 'to miss the message'],
      [
        'wysłać pieniądze *przekazem*',
        'отправить деньги переводом',
        'to send money by postal order',
      ],
      [
        'mówić o *przekazie* reklamy',
        'говорить о посыле рекламы',
        'to talk about what an advert is saying',
      ],
      [
        'sprzeczne *przekazy* w mediach',
        'противоречивые сообщения в СМИ',
        'conflicting messages in the media',
      ],
    ],
    [
      [
        'Na poczcie wypełniłem *przekaz* i dwa razy pomyliłem kod.',
        'На почте я заполнил бланк перевода и дважды ошибся в индексе.',
        'At the post office I filled in a money order and got the postcode wrong twice.',
      ],
      [
        'Plakat jest piękny, ale jego *przekaz* rozumie tylko autor.',
        'Плакат красивый, но его смысл понятен только автору.',
        'The poster is beautiful, but only its maker understands what it’s saying.',
      ],
      [
        'Ta bajka ma ważny *przekaz* o przyjaźni.',
        'В этой сказке есть важная мысль о дружбе.',
        'This children’s story has an important message about friendship.',
      ],
    ],
    [
      ['*przekaz* pocztowy', 'почтовый перевод', 'a postal order'],
      ['*przekaz* na żywo', 'прямая трансляция', 'a live broadcast'],
    ]
  ),
  niewłaściwy: page(
    [
      'Nie ten, który powinien być, albo taki, który nie pasuje do sytuacji.',
      'Не тот, что нужен, или неуместный в этой ситуации.',
      'Not the one it should be, or out of place in the situation.',
    ],
    [
      ['*niewłaściwy* numer', 'не тот номер', 'the wrong number'],
      ['*niewłaściwe* zachowanie', 'неподобающее поведение', 'improper behaviour'],
      ['w *niewłaściwym* czasie', 'не вовремя', 'at the wrong time'],
      ['wsiąść do *niewłaściwego* pociągu', 'сесть не на тот поезд', 'to get on the wrong train'],
      ['trafić w *niewłaściwe* ręce', 'попасть не в те руки', 'to fall into the wrong hands'],
    ],
    [
      [
        'Paczka trafiła pod *niewłaściwy* adres i sąsiedzi mają teraz moje kapcie.',
        'Посылка попала не по тому адресу, и теперь мои тапочки у соседей.',
        'The parcel went to the wrong address, so the neighbours now have my slippers.',
      ],
      [
        'Profesor przez kwadrans wykładał w *niewłaściwej* sali i nikt nie wyszedł.',
        'Профессор пятнадцать минут читал лекцию не в той аудитории, и никто не ушёл.',
        'The professor lectured in the wrong room for a quarter of an hour and nobody left.',
      ],
      [
        '*Niewłaściwa* dieta może zaszkodzić zdrowiu.',
        'Неправильное питание может навредить здоровью.',
        'A poor diet can damage your health.',
      ],
    ],
    [
      ['*niewłaściwy* adres', 'не тот адрес', 'the wrong address'],
      ['*niewłaściwe* podejście', 'неправильный подход', 'the wrong approach'],
    ]
  ),
  uchodźca: page(
    [
      'Ktoś, kto musiał uciec ze swojego kraju, bo tam nie był bezpieczny.',
      'Человек, вынужденный бежать из своей страны, потому что там опасно.',
      'Somebody forced to leave their country because it wasn’t safe there.',
    ],
    [
      ['status *uchodźcy*', 'статус беженца', 'refugee status'],
      ['pomagać *uchodźcom*', 'помогать беженцам', 'to help refugees'],
      ['ośrodek dla *uchodźców*', 'центр для беженцев', 'a refugee centre'],
      ['rozmawiać z *uchodźcą*', 'разговаривать с беженцем', 'to talk to a refugee'],
      ['przyjąć *uchodźców*', 'принять беженцев', 'to take in refugees'],
    ],
    [
      [
        '*Uchodźcy* mogą się u nas uczyć polskiego za darmo.',
        'Беженцы могут у нас бесплатно учить польский.',
        'Refugees can learn Polish here for free.',
      ],
      [
        'Wolontariusze pomagają *uchodźcom* wypełniać dokumenty w urzędzie.',
        'Волонтёры помогают беженцам заполнять документы в учреждении.',
        'Volunteers help refugees fill in forms at the office.',
      ],
      [
        'Ten pisarz sam był kiedyś *uchodźcą* i opisał to w powieści.',
        'Этот писатель сам когда-то был беженцем и описал это в романе.',
        'The writer was once a refugee himself and described it in a novel.',
      ],
    ],
    [
      ['*uchodźca* wojenny', 'беженец от войны', 'a war refugee'],
      ['obóz dla *uchodźców*', 'лагерь беженцев', 'a refugee camp'],
    ]
  ),
  zerwać: page(
    [
      'Mocnym ruchem coś oderwać. Także nagle skończyć umowę albo związek.',
      'Оторвать резким движением: цветок, объявление. А ещё разорвать договор или отношения.',
      'To pull something off sharply. Also to break off an agreement or a relationship.',
    ],
    [
      ['*zerwać* jabłko', 'сорвать яблоко', 'to pick an apple'],
      ['*zerwę* starą tapetę', 'я сдеру старые обои', 'I’ll strip the old wallpaper'],
      ['*zerwała* z chłopakiem', 'она порвала с парнем', 'she broke up with her boyfriend'],
      ['*zerwali* umowę', 'они расторгли договор', 'they terminated the contract'],
      [
        'co rano *zrywa* się o szóstej',
        'каждое утро он вскакивает в шесть',
        'he jumps up at six every morning',
      ],
    ],
    [
      [
        'Nie *zrywaj* kwiatów w parku, są dla wszystkich.',
        'Не рви цветы в парке, они для всех.',
        'Don’t pick the flowers in the park; they’re there for everyone.',
      ],
      [
        'Burza *zerwała* dach ze starej stodoły i położyła go w polu.',
        'Буря сорвала крышу со старого сарая и уложила её в поле.',
        'The storm tore the roof off the old barn and laid it in a field.',
      ],
      [
        '*Zerwałem* się z łóżka o świcie, zanim przypomniałem sobie, że jest sobota.',
        'Я вскочил с кровати на рассвете и только потом вспомнил, что сегодня суббота.',
        'I leapt out of bed at dawn before remembering that it was Saturday.',
      ],
    ],
    [
      ['*zerwać* z nawykiem', 'покончить с привычкой', 'to break a habit'],
      ['*zerwać* się na równe nogi', 'вскочить на ноги', 'to spring to your feet'],
    ]
  ),
  zwyczajny: page(
    [
      'Taki jak wiele innych, bez niczego szczególnego.',
      'Такой, как все: ничего особенного.',
      'Like many others, with nothing special about it.',
    ],
    [
      ['*zwyczajny* dzień', 'обычный день', 'an ordinary day'],
      ['*zwyczajna* kanapka', 'простой бутерброд', 'a plain sandwich'],
      ['*zwyczajni* ludzie', 'обычные люди', 'ordinary people'],
      [
        'nie ma w nim nic *zwyczajnego*',
        'в нём нет ничего обыкновенного',
        'there’s nothing ordinary about him',
      ],
      ['to *zwyczajne* lenistwo', 'это самая обыкновенная лень', 'it’s plain laziness'],
    ],
    [
      [
        'Bociana chciałaby spędzić *zwyczajny* wieczór, bez braw i kwiatów.',
        'Бочане хочется провести обычный вечер, без аплодисментов и цветов.',
        'Bociana would like an ordinary evening, without applause or flowers.',
      ],
      [
        'Myślałam, że to coś poważnego, a to *zwyczajne* przeziębienie.',
        'Я думала, это что-то серьёзное, а это обычная простуда.',
        'I thought it was something serious, but it’s an ordinary cold.',
      ],
      [
        '*Zwyczajne* mydło nie pomogło na tę plamę, spróbuj płynu do naczyń.',
        'Обычное мыло это пятно не взяло, попробуй средство для посуды.',
        'Ordinary soap didn’t shift this stain; try washing-up liquid.',
      ],
    ],
    [
      ['*zwyczajna* rzecz', 'обычное дело', 'a perfectly normal thing'],
      ['w *zwyczajny* dzień', 'в обычный день, в будни', 'on an ordinary day'],
    ]
  ),
  statystyka: page(
    [
      'Liczby o tym, jak często coś się zdarza, i nauka o ich liczeniu.',
      'Цифры о том, как часто что-то случается, и наука, которая их считает.',
      'Figures on how often things happen, and the science of working them out.',
    ],
    [
      ['*statystyka* wypadków', 'статистика аварий', 'accident statistics'],
      ['według *statystyk*', 'по статистике', 'according to the statistics'],
      ['egzamin ze *statystyki*', 'экзамен по статистике', 'a statistics exam'],
      ['poprawić *statystykę*', 'улучшить показатели', 'to improve the figures'],
      [
        'interesować się *statystyką*',
        'интересоваться статистикой',
        'to be interested in statistics',
      ],
    ],
    [
      [
        '*Statystyki* pokazują, że coraz więcej osób płaci telefonem.',
        'Статистика показывает, что всё больше людей платят телефоном.',
        'The statistics show that more and more people pay by phone.',
      ],
      [
        'Teodor prowadzi *statystykę* spóźnień swojego autobusu i ma już wykres.',
        'Теодор ведёт статистику опозданий своего автобуса, и у него уже есть график.',
        'Teodor keeps statistics on how late his bus is, and already has a graph.',
      ],
      [
        'Po meczu trener długo oglądał *statystyki* i nic nie powiedział.',
        'После матча тренер долго изучал статистику и ничего не сказал.',
        'After the match the coach studied the figures for a long time and said nothing.',
      ],
    ],
    [
      ['*statystyka* nie kłamie', 'статистика не врёт', 'statistics don’t lie'],
      ['czysta *statystyka*', 'чистая статистика', 'pure statistics'],
    ]
  ),
  mokry: page(
    [
      'Taki, na którym albo w którym jest woda.',
      'Пропитанный водой или покрытый ею: не сухой.',
      'Covered or soaked in water: not dry.',
    ],
    [
      ['*mokry* ręcznik', 'мокрое полотенце', 'a wet towel'],
      ['*mokra* podłoga', 'мокрый пол', 'a wet floor'],
      ['w *mokrych* butach', 'в мокрых ботинках', 'in wet shoes'],
      ['wytrzeć *mokrą* szmatką', 'протереть влажной тряпкой', 'to wipe with a damp cloth'],
      ['*mokrzy* od deszczu', 'мокрые от дождя', 'wet from the rain'],
    ],
    [
      [
        'Uwaga, *mokra* podłoga, proszę iść pod ścianą.',
        'Осторожно, мокрый пол, идите, пожалуйста, вдоль стены.',
        'Careful, wet floor, please walk along the wall.',
      ],
      [
        'Turyści wrócili do schroniska *mokrzy*, ale zadowoleni.',
        'Туристы вернулись на турбазу мокрые, но довольные.',
        'The hikers got back to the hostel wet but happy.',
      ],
      [
        'Nie siadaj na tej ławce, bo jest jeszcze *mokra* po nocnym deszczu.',
        'Не садись на эту лавочку, она ещё мокрая после ночного дождя.',
        'Don’t sit on that bench, it’s still wet from last night’s rain.',
      ],
    ],
    [
      ['cały *mokry*', 'весь мокрый', 'wet through'],
      ['*mokra* plama', 'мокрое пятно', 'a wet patch'],
    ]
  ),
  urodzenie: page(
    [
      'Przyjście na świat. W urzędzie to słowo słychać przy datach i dokumentach.',
      'Появление на свет. Чаще всего звучит в документах: дата и место рождения.',
      'Coming into the world. You mostly meet it on forms: date and place of birth.',
    ],
    [
      ['data *urodzenia*', 'дата рождения', 'date of birth'],
      ['po *urodzeniu* dziecka', 'после рождения ребёнка', 'after the birth of the child'],
      [
        'dodatek z tytułu *urodzenia* dziecka',
        'пособие по случаю рождения ребёнка',
        'a childbirth allowance',
      ],
      ['przed *urodzeniem* dziecka', 'до рождения ребёнка', 'before the child was born'],
      ['liczba *urodzeń*', 'число рождений', 'the number of births'],
    ],
    [
      [
        'Mieszkam w Łodzi od *urodzenia* i nadal gubię się na tym rondzie.',
        'Я живу в Лодзи с рождения и всё равно путаюсь на этом кольце.',
        'I’ve lived in Łódź since birth and I still get lost on that roundabout.',
      ],
      [
        'Odpis aktu *urodzenia* można zamówić w urzędzie stanu cywilnego.',
        'Копию свидетельства о рождении можно заказать в загсе.',
        'You can order a copy of a birth certificate at the registry office.',
      ],
      [
        'Babcia jest krakowianką z *urodzenia*, ale od lat mieszka nad morzem.',
        'Бабушка родом из Кракова, но уже много лет живёт у моря.',
        'Grandma is from Kraków by birth, but she has lived by the sea for years.',
      ],
    ],
    [
      ['akt *urodzenia*', 'свидетельство о рождении', 'a birth certificate'],
      ['od *urodzenia*', 'с рождения', 'from birth'],
    ],
    [
      'День рождения – urodziny (только множественное число). Urodzenie – это само появление на свет.',
      'A birthday is urodziny, always plural. Urodzenie is the birth itself.',
    ]
  ),
  parlament: page(
    [
      'Ludzie wybrani w wyborach, którzy uchwalają prawo. W Polsce Sejm i Senat.',
      'Выборный орган, который принимает законы. В Польше это Сейм и Сенат.',
      'The elected body that makes the laws. In Poland it is the Sejm and the Senate.',
    ],
    [
      ['polski *parlament*', 'польский парламент', 'the Polish parliament'],
      ['wybory do *parlamentu*', 'выборы в парламент', 'parliamentary elections'],
      ['zasiadać w *parlamencie*', 'заседать в парламенте', 'to sit in parliament'],
      ['przed *parlamentem*', 'перед парламентом', 'in front of the parliament building'],
      [
        '*parlamenty* innych państw',
        'парламенты других стран',
        'the parliaments of other countries',
      ],
    ],
    [
      [
        'Ten projekt ustawy trafił do *parlamentu* jesienią.',
        'Этот законопроект поступил в парламент осенью.',
        'The bill reached parliament in the autumn.',
      ],
      [
        'Na lekcji o *parlamencie* uczniowie sami głosowali nad długością przerwy.',
        'На уроке о парламенте ученики сами голосовали за длину перемены.',
        'In the lesson on parliament the pupils voted on the length of break themselves.',
      ],
      [
        'Telewizja pokazywała obrady *parlamentu* na żywo.',
        'По телевизору показывали заседание парламента в прямом эфире.',
        'Television was showing the parliamentary sitting live.',
      ],
    ],
    [
      ['*Parlament* Europejski', 'Европейский парламент', 'the European Parliament'],
      [
        'ustawa przyjęta przez *parlament*',
        'закон, принятый парламентом',
        'a law passed by parliament',
      ],
    ]
  ),
  okrutny: page(
    [
      'Taki, który zadaje innym ból i nie ma dla nich litości. Też: bardzo przykry.',
      'Тот, кто причиняет боль без жалости. Иногда просто «суровый, безжалостный».',
      'Somebody who causes pain without pity. Also simply harsh or merciless.',
    ],
    [
      ['*okrutny* władca', 'жестокий правитель', 'a cruel ruler'],
      ['*okrutna* prawda', 'жестокая правда', 'the cruel truth'],
      ['*okrutny* los', 'жестокая судьба', 'a cruel fate'],
      ['być *okrutnym* wobec kogoś', 'быть жестоким с кем-то', 'to be cruel to somebody'],
      [
        'historia pełna *okrutnych* scen',
        'история, полная жестоких сцен',
        'a story full of cruel scenes',
      ],
    ],
    [
      [
        'Ten film jest zbyt *okrutny* dla małych dzieci.',
        'Этот фильм слишком жестокий для маленьких детей.',
        'This film is too cruel for small children.',
      ],
      [
        'Profesor opowiadał o *okrutnych* czasach, więc na sali zrobiło się cicho.',
        'Профессор рассказывал о жестоких временах, и в аудитории стало тихо.',
        'The professor was speaking of cruel times, and the room went quiet.',
      ],
      [
        'Budzik o piątej w sobotę to *okrutny* żart.',
        'Будильник в пять утра в субботу – жестокая шутка.',
        'An alarm at five on a Saturday is a cruel joke.',
      ],
    ],
    [
      ['*okrutny* żart', 'жестокая шутка', 'a cruel joke'],
      ['*okrutna* zima', 'суровая зима', 'a harsh winter'],
    ]
  ),
  śmiertelny: page(
    [
      'Taki, od którego można umrzeć. Potocznie też: ogromny, bardzo poważny.',
      'Такой, что может убить. А ещё о человеке: не вечный.',
      'Capable of causing death. Of a person: not immortal.',
    ],
    [
      ['*śmiertelny* wypadek', 'авария со смертельным исходом', 'a fatal accident'],
      ['*śmiertelne* niebezpieczeństwo', 'смертельная опасность', 'mortal danger'],
      ['*śmiertelna* dawka', 'смертельная доза', 'a lethal dose'],
      ['ze *śmiertelną* powagą', 'с убийственной серьёзностью', 'with deadly seriousness'],
      ['wszyscy jesteśmy *śmiertelni*', 'все мы смертны', 'we are all mortal'],
    ],
    [
      [
        'W starym micie bogowie żyją wiecznie, a bohater jest *śmiertelny*.',
        'В древнем мифе боги живут вечно, а герой смертен.',
        'In the old myth the gods live for ever, but the hero is mortal.',
      ],
      [
        'Napis na słupie ostrzega przed *śmiertelnym* niebezpieczeństwem.',
        'Надпись на столбе предупреждает о смертельной опасности.',
        'The sign on the pylon warns of mortal danger.',
      ],
      [
        'Teodor ze *śmiertelną* powagą układa przyprawy według alfabetu.',
        'Теодор с убийственной серьёзностью расставляет приправы по алфавиту.',
        'With deadly seriousness Teodor arranges his spices in alphabetical order.',
      ],
    ],
    [
      ['*śmiertelna* choroba', 'смертельная болезнь', 'a fatal illness'],
      ['*śmiertelny* wróg', 'смертельный враг', 'a mortal enemy'],
    ]
  ),
  niesamowicie: page(
    [
      'Bardzo, tak że aż trudno uwierzyć. Częste w mowie.',
      'Очень, аж не верится. Часто звучит в разговоре.',
      'Very, so much that it’s hard to believe. Common in speech.',
    ],
    [
      ['*niesamowicie* ciekawy', 'невероятно интересный', 'incredibly interesting'],
      ['*niesamowicie* szybko', 'невероятно быстро', 'amazingly fast'],
      ['cieszyć się *niesamowicie*', 'страшно радоваться', 'to be incredibly glad'],
      ['wyglądać *niesamowicie*', 'выглядеть потрясающе', 'to look amazing'],
      ['*niesamowicie* dużo pracy', 'невероятно много работы', 'an incredible amount of work'],
    ],
    [
      [
        'Jestem *niesamowicie* głodny, zjadłbym nawet brukselkę.',
        'Я зверски голоден, даже брюссельскую капусту съел бы.',
        'I’m incredibly hungry, I’d even eat Brussels sprouts.',
      ],
      [
        'Ten fryzjer strzyże *niesamowicie* szybko, ledwo zdążysz usiąść.',
        'Этот парикмахер стрижёт невероятно быстро, не успеешь сесть.',
        'That barber cuts incredibly fast, you’ve hardly sat down.',
      ],
      [
        'Dziękuję, że jesteś, to dla mnie *niesamowicie* ważne.',
        'Спасибо, что ты здесь, для меня это очень-очень важно.',
        'Thank you for being here, it means an incredible amount to me.',
      ],
    ],
    [
      ['*niesamowicie* miło', 'ужасно приятно', 'really lovely'],
      ['*niesamowicie* trudny', 'невероятно трудный', 'incredibly difficult'],
    ]
  ),
  zbiornik: page(
    [
      'Duże naczynie albo miejsce, w którym zbiera się płyn lub gaz.',
      'Большая ёмкость или место, где накапливается жидкость или газ.',
      'A large container or place where liquid or gas collects.',
    ],
    [
      ['*zbiornik* paliwa', 'топливный бак', 'a fuel tank'],
      ['pojemność *zbiornika*', 'объём бака', 'the capacity of the tank'],
      ['nalać wody do *zbiornika*', 'налить воды в бак', 'to pour water into the tank'],
      ['pływać w *zbiorniku*', 'плавать в водохранилище', 'to swim in the reservoir'],
      ['*zbiorniki* z gazem', 'газовые резервуары', 'gas tanks'],
    ],
    [
      [
        'Ten *zbiornik* w górach daje wodę całemu miastu.',
        'Это водохранилище в горах снабжает водой весь город.',
        'This reservoir in the mountains supplies the whole town with water.',
      ],
      [
        'W żelazku jest mały *zbiornik*, do którego leje się wodę.',
        'В утюге есть маленький резервуар, куда наливают воду.',
        'There’s a little tank in the iron that you pour water into.',
      ],
      [
        'Nad *zbiornikiem* za miastem latem jest więcej koców niż trawy.',
        'Летом у водохранилища за городом покрывал больше, чем травы.',
        'In summer there are more blankets than grass by the reservoir outside town.',
      ],
    ],
    [
      ['*zbiornik* wodny', 'водоём', 'a body of water'],
      ['*zbiornik* na wodę', 'бак для воды', 'a water tank'],
    ]
  ),
  posterunek: page(
    [
      'Mały komisariat policji. Także miejsce, w którym ktoś pełni służbę.',
      'Небольшое отделение полиции. А ещё место, где кто-то несёт службу.',
      'A small police station. Also the place where somebody is on duty.',
    ],
    [
      ['*posterunek* policji', 'полицейский участок', 'a police station'],
      ['wezwać na *posterunek*', 'вызвать в участок', 'to call somebody to the station'],
      ['czekać na *posterunku*', 'ждать в участке', 'to wait at the station'],
      [
        'spotkajmy się przed *posterunkiem*',
        'встретимся перед участком',
        'let’s meet outside the police station',
      ],
      ['*posterunki* w gminach', 'участки в гминах', 'the police posts in rural districts'],
    ],
    [
      [
        'W naszej wsi *posterunek* jest czynny tylko do szesnastej.',
        'В нашей деревне участок работает только до четырёх.',
        'The police station in our village is open only until four.',
      ],
      [
        'Zgubiony portfel czekał na *posterunku*, razem z całą gotówką.',
        'Потерянный бумажник ждал в участке вместе со всеми наличными.',
        'The lost wallet was waiting at the police station with all the cash still in it.',
      ],
      [
        'Kot siedzi na *posterunku* przy misce już od szóstej rano.',
        'Кот стоит на посту у миски с шести утра.',
        'The cat has been at his post by the bowl since six in the morning.',
      ],
    ],
    [
      ['na *posterunku*', 'на посту', 'on duty'],
      ['zgłosić się na *posterunek*', 'явиться в участок', 'to report to the police station'],
    ]
  ),
  czekolada: page(
    [
      'Słodka brązowa rzecz z kakao, w tabliczce albo do picia.',
      'Сладость из какао: плиткой или горячим напитком.',
      'A sweet brown treat made from cocoa, eaten as a bar or drunk hot.',
    ],
    [
      ['gorzka *czekolada*', 'горький шоколад', 'dark chocolate'],
      ['tabliczka *czekolady*', 'плитка шоколада', 'a bar of chocolate'],
      ['gorąca *czekolada*', 'горячий шоколад', 'hot chocolate'],
      ['poproszę *czekoladę*', 'шоколад, пожалуйста', 'a hot chocolate, please'],
      ['ciasto z *czekoladą*', 'пирог с шоколадом', 'a chocolate cake'],
    ],
    [
      [
        'Poproszę gorącą *czekoladę* z bitą śmietaną, na miejscu.',
        'Горячий шоколад со взбитыми сливками, здесь, пожалуйста.',
        'A hot chocolate with whipped cream, to drink here, please.',
      ],
      [
        'W Dzień Nauczyciela pani dostała kwiaty i trzy duże *czekolady*.',
        'В День учителя учительнице подарили цветы и три большие шоколадки.',
        'On Teachers’ Day the teacher was given flowers and three big bars of chocolate.',
      ],
      [
        'Po *czekoladzie* świat wygląda lepiej, choć spodnie mówią co innego.',
        'После шоколада мир выглядит лучше, хотя брюки другого мнения.',
        'The world looks better after chocolate, though the trousers disagree.',
      ],
    ],
    [
      ['*czekolada* mleczna', 'молочный шоколад', 'milk chocolate'],
      ['rozpuścić *czekoladę*', 'растопить шоколад', 'to melt chocolate'],
    ]
  ),
  nadzór: page(
    [
      'Pilnowanie, czy wszystko dzieje się tak, jak trzeba.',
      'Когда кто-то следит, чтобы всё шло как положено.',
      'Watching over something to make sure it goes as it should.',
    ],
    [
      ['ścisły *nadzór*', 'строгий надзор', 'strict supervision'],
      ['brak *nadzoru*', 'отсутствие контроля', 'a lack of supervision'],
      ['pod *nadzorem* lekarza', 'под наблюдением врача', 'under a doctor’s supervision'],
      ['objąć *nadzorem*', 'взять под контроль', 'to place under supervision'],
      [
        'pracować w *nadzorze* budowlanym',
        'работать в строительном надзоре',
        'to work in building control',
      ],
    ],
    [
      [
        'Lek należy brać tylko pod *nadzorem* lekarza.',
        'Это лекарство нужно принимать только под наблюдением врача.',
        'This medicine should only be taken under a doctor’s supervision.',
      ],
      [
        'Kierownik sprawuje *nadzór* nad pracą całego zespołu.',
        'Руководитель контролирует работу всей команды.',
        'The manager supervises the work of the whole team.',
      ],
      [
        'Sernik bez *nadzoru* przetrwał w biurowej kuchni cztery minuty.',
        'Чизкейк без присмотра продержался на офисной кухне четыре минуты.',
        'An unsupervised cheesecake lasted four minutes in the office kitchen.',
      ],
    ],
    [
      ['sprawować *nadzór*', 'осуществлять надзор', 'to supervise'],
      ['bez *nadzoru*', 'без присмотра', 'unattended'],
    ],
    [
      'Над чем-то – nadzór nad и творительный: nadzór nad budową.',
      'Supervision of something is nadzór nad with the instrumental.',
    ]
  ),
  narodzenie: page(
    [
      'Przyjście na świat, słowo uroczyste. Znane głównie z nazwy świąt w grudniu.',
      'Появление на свет, слово торжественное. Знакомо по Boże Narodzenie – Рождество.',
      'A solemn word for birth, known above all from Boże Narodzenie, Christmas.',
    ],
    [
      ['Boże *Narodzenie*', 'Рождество', 'Christmas'],
      ['przed Bożym *Narodzeniem*', 'перед Рождеством', 'before Christmas'],
      ['tydzień po Bożym *Narodzeniu*', 'неделя после Рождества', 'the week after Christmas'],
      [
        'przygotowania do Bożego *Narodzenia*',
        'подготовка к Рождеству',
        'getting ready for Christmas',
      ],
      [
        'drugi dzień Bożego *Narodzenia*',
        'второй день Рождества, 26 декабря',
        'the day after Christmas Day',
      ],
    ],
    [
      [
        'Na Boże *Narodzenie* jedziemy do rodziców i wracamy o dwa rozmiary więksi.',
        'На Рождество мы едем к родителям и возвращаемся на два размера больше.',
        'We go to our parents’ for Christmas and come back two sizes bigger.',
      ],
      [
        'Wesołych Świąt Bożego *Narodzenia* i szczęśliwego Nowego Roku!',
        'Счастливого Рождества и с Новым годом!',
        'Merry Christmas and a Happy New Year!',
      ],
      [
        'W Boże *Narodzenie* sklepy są zamknięte, więc zróbmy zakupy wcześniej.',
        'На Рождество магазины закрыты, так что давай закупимся заранее.',
        'The shops are shut on Christmas Day, so let’s do the shopping in advance.',
      ],
    ],
    [
      ['święta Bożego *Narodzenia*', 'рождественские праздники', 'the Christmas holidays'],
      ['wigilia Bożego *Narodzenia*', 'сочельник, канун Рождества', 'Christmas Eve'],
    ],
    [
      'Свидетельство о рождении – akt urodzenia, а не narodzenia. День рождения – urodziny.',
      'A birth certificate is akt urodzenia, not narodzenia, and a birthday is urodziny.',
    ]
  ),
  łącznie: page(
    [
      'Gdy się wszystko doda. Czasem też: razem z czymś, włącznie.',
      'Если всё сложить. Łącznie z значит «включая».',
      'When everything is added together. Łącznie z means “including”.',
    ],
    [
      ['*łącznie* sto złotych', 'всего сто злотых', 'a hundred zlotys in all'],
      ['*łącznie* z podatkiem', 'включая налог', 'including tax'],
      [
        'było nas *łącznie* dziesięć osób',
        'всего нас было десять человек',
        'there were ten of us in all',
      ],
      ['*łącznie* z niedzielą', 'включая воскресенье', 'Sunday included'],
      [
        'pracować *łącznie* osiem lat',
        'проработать в общей сложности восемь лет',
        'to work eight years in total',
      ],
    ],
    [
      [
        'Ile to będzie *łącznie* z dostawą?',
        'Сколько это будет вместе с доставкой?',
        'How much is that including delivery?',
      ],
      [
        'Na wycieczkę zapisało się *łącznie* czterdzieści osób i jeden pies.',
        'На экскурсию записалось всего сорок человек и одна собака.',
        'Forty people in all, and one dog, signed up for the trip.',
      ],
      [
        'Pan Rudek spał w sobotę *łącznie* czternaście godzin i jest trochę zmęczony.',
        'Рудек проспал в субботу в общей сложности четырнадцать часов и немного устал.',
        'Rudek slept fourteen hours in total on Saturday and is feeling a bit tired.',
      ],
    ],
    [
      ['*łącznie* z napiwkiem', 'включая чаевые', 'including the tip'],
      ['zapłacić *łącznie*', 'заплатить в общей сложности', 'to pay in total'],
    ],
    [
      'Łącznie z берёт творительный: łącznie z dostawą – «включая доставку».',
      'Łącznie z takes the instrumental: łącznie z dostawą.',
    ]
  ),
  telefoniczny: page(
    [
      'Związany z telefonem: rozmowa, numer, zamówienie przez telefon.',
      'Связанный с телефоном: разговор, номер, заказ по телефону.',
      'To do with the telephone: a call, a number, an order made by phone.',
    ],
    [
      ['rozmowa *telefoniczna*', 'телефонный разговор', 'a phone conversation'],
      ['numer *telefoniczny*', 'телефонный номер', 'a phone number'],
      ['zamówienie *telefoniczne*', 'заказ по телефону', 'a phone order'],
      ['po kontakcie *telefonicznym*', 'после звонка', 'after getting in touch by phone'],
      ['książka *telefoniczna*', 'телефонный справочник', 'a phone book'],
    ],
    [
      [
        'Przed rozmową *telefoniczną* z urzędem robię sobie herbatę i kanapki.',
        'Перед телефонным разговором с учреждением я делаю себе чай и бутерброды.',
        'Before phoning an office I make myself tea and sandwiches.',
      ],
      [
        'Wizyty umawiamy tylko drogą *telefoniczną*, od ósmej do dziesiątej.',
        'Запись на приём только по телефону, с восьми до десяти.',
        'Appointments can only be made by phone, from eight to ten.',
      ],
      [
        'Karolina nie lubi ankiet *telefonicznych*, ale odpowiada, bo sama pracuje w radiu.',
        'Каролина не любит телефонные опросы, но отвечает, потому что сама работает на радио.',
        'Karolina doesn’t like telephone surveys, but she answers them, as she works in radio herself.',
      ],
    ],
    [
      ['budka *telefoniczna*', 'телефонная будка', 'a phone box'],
      ['połączenie *telefoniczne*', 'телефонный звонок, соединение', 'a phone call'],
    ]
  ),
  przeżycie: page(
    [
      'Coś, co mocno czujesz i pamiętasz. Także to, że ktoś przeżył.',
      'То, что сильно прочувствовано и запомнилось. А ещё выживание.',
      'Something you feel strongly and remember. It also means survival.',
    ],
    [
      ['niezwykłe *przeżycie*', 'необыкновенное впечатление', 'an extraordinary experience'],
      ['szansa na *przeżycie*', 'шанс выжить', 'a chance of survival'],
      [
        'opowiadać o swoich *przeżyciach*',
        'рассказывать о пережитом',
        'to talk about your experiences',
      ],
      ['tyle *przeżyć* naraz!', 'столько впечатлений сразу!', 'so many experiences at once!'],
      ['podzielić się *przeżyciami*', 'поделиться впечатлениями', 'to share your experiences'],
    ],
    [
      [
        'Skok na bungee był dla mnie *przeżyciem*, którego nie muszę powtarzać.',
        'Прыжок с тарзанки стал для меня впечатлением, которое повторять не обязательно.',
        'The bungee jump was an experience I don’t need to repeat.',
      ],
      [
        'Do *przeżycia* człowiek potrzebuje wody, snu i kogoś, do kogo można zadzwonić.',
        'Чтобы выжить, человеку нужны вода, сон и кто-то, кому можно позвонить.',
        'To survive, a person needs water, sleep and somebody to call.',
      ],
      [
        'Dziadek opisał swoje *przeżycia* z dzieciństwa w grubym zeszycie.',
        'Дедушка описал свои детские впечатления в толстой тетради.',
        'Grandad wrote down his childhood experiences in a thick notebook.',
      ],
    ],
    [
      ['silne *przeżycie*', 'сильное переживание', 'a powerful experience'],
      ['walka o *przeżycie*', 'борьба за выживание', 'a fight for survival'],
    ]
  ),
  kawał: page(
    [
      'Śmieszna historyjka albo żart, który się komuś robi. Także duży kawałek.',
      'Анекдот или розыгрыш. А ещё большой кусок чего-нибудь.',
      'A funny story or a practical joke. Also a big piece of something.',
    ],
    [
      ['opowiadać *kawały*', 'рассказывать анекдоты', 'to tell jokes'],
      ['śmiać się z *kawałów*', 'смеяться над анекдотами', 'to laugh at jokes'],
      ['*kawał* ciasta', 'здоровый кусок пирога', 'a big chunk of cake'],
      ['to *kawał* drogi', 'это неблизкий путь', 'that’s quite a way'],
      ['nie znam tego *kawału*', 'я не знаю этого анекдота', 'I don’t know that joke'],
    ],
    [
      [
        'Na prima aprilis zrobiliśmy szefowej *kawał* z gumowym pająkiem.',
        'На первое апреля мы разыграли начальницу с резиновым пауком.',
        'On April Fools’ Day we played a trick on the boss with a rubber spider.',
      ],
      [
        'Do schroniska został jeszcze *kawał* drogi, a kanapki już się skończyły.',
        'До турбазы ещё порядочно идти, а бутерброды уже кончились.',
        'It’s still a long way to the hostel, and the sandwiches have run out.',
      ],
      [
        'Teodor słucha *kawałów* bardzo uważnie, a potem prosi o wyjaśnienie.',
        'Теодор очень внимательно слушает анекдоты, а потом просит объяснить.',
        'Teodor listens to jokes very carefully and then asks to have them explained.',
      ],
    ],
    [
      ['głupi *kawał*', 'глупая шутка', 'a silly prank'],
      ['*kawał* czasu', 'порядочно времени', 'quite a while'],
    ],
    [
      'Маленький кусок – kawałek. Kawał – это здоровый кусок или анекдот, а anegdota – забавный случай из жизни.',
      'A small piece is kawałek. Kawał is a big one, or a joke; anegdota is a true anecdote.',
    ]
  ),
  prowincja: page(
    [
      'Małe miejscowości z dala od dużych miast. Czasem też część państwa.',
      'Небольшие города и посёлки вдали от центра. А ещё часть государства.',
      'Small towns far from the big cities. Also a region of a country.',
    ],
    [
      ['mieszkać na *prowincji*', 'жить в провинции', 'to live in the provinces'],
      ['cicha *prowincja*', 'тихая глубинка', 'the quiet provinces'],
      ['przyjechać z *prowincji*', 'приехать из провинции', 'to come from the provinces'],
      ['rzymskie *prowincje*', 'римские провинции', 'the Roman provinces'],
      ['tęsknić za *prowincją*', 'скучать по глубинке', 'to miss small-town life'],
    ],
    [
      [
        'Na *prowincji* mieszkanie jest tańsze, ale do kina jedzie się godzinę.',
        'В провинции жильё дешевле, но до кино ехать час.',
        'Out in the provinces housing is cheaper, but it’s an hour to the cinema.',
      ],
      [
        'Profesor wyjechał na *prowincję* pisać książkę i tam wreszcie się wyspał.',
        'Профессор уехал в глубинку писать книгу и там наконец выспался.',
        'The professor went off to the provinces to write a book and finally caught up on sleep.',
      ],
      [
        'Kanada dzieli się na *prowincje* i terytoria.',
        'Канада делится на провинции и территории.',
        'Canada is divided into provinces and territories.',
      ],
    ],
    [
      ['głęboka *prowincja*', 'глухая провинция', 'the back of beyond'],
      ['urok *prowincji*', 'прелесть провинции', 'the charm of the provinces'],
    ]
  ),
  przeciwnie: page(
    [
      'Zupełnie odwrotnie, niż ktoś mówi albo myśli.',
      'Совсем не так, а как раз наоборот.',
      'Quite the opposite of what somebody says or thinks.',
    ],
    [
      ['wcale nie, *przeciwnie*', 'вовсе нет, наоборот', 'not at all, quite the opposite'],
      ['*przeciwnie* do ruchu wskazówek zegara', 'против часовой стрелки', 'anticlockwise'],
      [
        'nie nudzę się, *przeciwnie*!',
        'мне не скучно, наоборот!',
        'I’m not bored, on the contrary!',
      ],
      [
        'ja, *przeciwnie*, lubię deszcz',
        'а я, наоборот, люблю дождь',
        'I, on the other hand, like rain',
      ],
    ],
    [
      [
        'Czy przeszkadzam? Wręcz *przeciwnie*, właśnie szukałem kogoś do noszenia szafy.',
        'Я не мешаю? Совсем наоборот, я как раз искал, кто поможет тащить шкаф.',
        'Am I in the way? Far from it, I was just looking for someone to help carry the wardrobe.',
      ],
      [
        'Śrubę odkręca się *przeciwnie* do ruchu wskazówek zegara.',
        'Винт откручивают против часовой стрелки.',
        'You unscrew a screw anticlockwise.',
      ],
      [
        'Pan Rudek nie obraził się, *przeciwnie*, ucieszył się, że próbę chóru odwołano.',
        'Рудек не обиделся, напротив, обрадовался, что репетицию хора отменили.',
        'Rudek wasn’t offended; on the contrary, he was delighted that choir practice was off.',
      ],
    ],
    [
      ['wręcz *przeciwnie*', 'как раз наоборот', 'quite the opposite'],
      ['*przeciwnie* niż rok temu', 'не так, как год назад, а наоборот', 'unlike last year'],
    ]
  ),
  przedsiębiorstwo: page(
    [
      'Firma, która coś produkuje albo sprzedaje usługi. Słowo oficjalne.',
      'Фирма или завод: что-то производит или оказывает услуги. Слово официальное.',
      'A business that makes things or provides services. A formal word.',
    ],
    [
      ['duże *przedsiębiorstwo*', 'крупное предприятие', 'a large company'],
      ['dyrektor *przedsiębiorstwa*', 'директор предприятия', 'the director of the company'],
      ['praca w *przedsiębiorstwie*', 'работа на предприятии', 'work at a company'],
      ['zarządzać *przedsiębiorstwem*', 'управлять предприятием', 'to run a company'],
      ['małe *przedsiębiorstwa*', 'малые предприятия', 'small businesses'],
    ],
    [
      [
        '*Przedsiębiorstwo* komunikacyjne przeprasza za opóźnienia.',
        'Транспортное предприятие приносит извинения за задержки.',
        'The transport company apologises for the delays.',
      ],
      [
        'To *przedsiębiorstwo* od trzech pokoleń należy do jednej rodziny.',
        'Это предприятие принадлежит одной семье уже три поколения.',
        'The firm has been in the same family for three generations.',
      ],
      [
        'Po studiach Teodor trafił do *przedsiębiorstwa*, które buduje mosty.',
        'После учёбы Теодор попал на предприятие, которое строит мосты.',
        'After university Teodor ended up at a company that builds bridges.',
      ],
    ],
    [
      ['*przedsiębiorstwo* państwowe', 'государственное предприятие', 'a state-owned company'],
      ['prowadzić *przedsiębiorstwo*', 'вести дело, руководить фирмой', 'to run a business'],
    ]
  ),
  tryb: page(
    [
      'Sposób, w jaki coś działa albo jak ktoś żyje. W gramatyce: rozkazujący i inne.',
      'Способ работы устройства или уклад жизни. В грамматике – наклонение.',
      'The way a device works or somebody lives. In grammar it is the mood of a verb.',
    ],
    [
      ['*tryb* samolotowy', 'авиарежим', 'flight mode'],
      ['zmiana *trybu* życia', 'смена образа жизни', 'a change of lifestyle'],
      ['pracować w *trybie* zdalnym', 'работать удалённо', 'to work remotely'],
      ['ekran z *trybem* nocnym', 'экран с ночным режимом', 'a screen with a night mode'],
      [
        'czasownik w *trybie* rozkazującym',
        'глагол в повелительном наклонении',
        'a verb in the imperative',
      ],
    ],
    [
      [
        'Na wakacjach włączam w laptopie *tryb* oszczędzania, a w sobie też.',
        'В отпуске я включаю энергосбережение и в ноутбуке, и в себе.',
        'On holiday I switch on power saving, in the laptop and in myself.',
      ],
      [
        'Lekarz mówi, że mój siedzący *tryb* życia nie służy plecom.',
        'Врач говорит, что мой сидячий образ жизни вреден для спины.',
        'The doctor says my sedentary lifestyle is doing my back no good.',
      ],
      [
        'Sprawa poszła w *trybie* pilnym, więc czekaliśmy tylko miesiąc.',
        'Дело пошло в срочном порядке, так что мы ждали всего месяц.',
        'The case was fast-tracked, so we only waited a month.',
      ],
    ],
    [
      ['*tryb* życia', 'образ жизни', 'a lifestyle'],
      ['*tryb* cichy', 'беззвучный режим', 'silent mode'],
    ]
  ),
  delikatnie: page(
    [
      'Lekko i z wyczuciem, żeby nie zepsuć i nie urazić.',
      'Легко и бережно, чтобы не повредить и не обидеть.',
      'Lightly and with care, so as not to damage or offend.',
    ],
    [
      ['*delikatnie* pogłaskać', 'нежно погладить', 'to stroke gently'],
      ['*delikatnie* powiedziane', 'мягко говоря', 'to put it mildly'],
      ['*delikatnie* zapytać', 'деликатно спросить', 'to ask tactfully'],
      ['*delikatnie* wymieszać', 'аккуратно перемешать', 'to stir gently'],
      ['*delikatnie* pachnieć', 'тонко пахнуть', 'to have a delicate scent'],
    ],
    [
      [
        '*Delikatnie* zapukałam, żeby nie obudzić dziecka.',
        'Я тихонько постучала, чтобы не разбудить ребёнка.',
        'I knocked softly so as not to wake the baby.',
      ],
      [
        'Dodaj białka i *delikatnie* wymieszaj ciasto łyżką.',
        'Добавь белки и аккуратно перемешай тесто ложкой.',
        'Add the egg whites and fold the batter gently with a spoon.',
      ],
      [
        'Ten remont, *delikatnie* mówiąc, trochę się przeciąga.',
        'Этот ремонт, мягко говоря, немного затянулся.',
        'The renovation is, to put it mildly, dragging on a bit.',
      ],
    ],
    [
      ['*delikatnie* mówiąc', 'мягко говоря', 'to put it mildly'],
      ['obchodzić się *delikatnie*', 'обращаться бережно', 'to treat gently'],
    ]
  ),
  turysta: page(
    [
      'Ktoś, kto podróżuje dla przyjemności i zwiedza nowe miejsca.',
      'Человек, который путешествует ради удовольствия и осматривает новые места.',
      'Somebody who travels for pleasure and visits new places.',
    ],
    [
      ['zagraniczny *turysta*', 'иностранный турист', 'a foreign tourist'],
      ['zdjęcie *turysty*', 'фото туриста', 'a photo of a tourist'],
      ['*turyści* z całego świata', 'туристы со всего мира', 'tourists from all over the world'],
      ['pełno *turystów*', 'полно туристов', 'crowds of tourists'],
      ['pokazać miasto *turystom*', 'показать город туристам', 'to show tourists round the town'],
    ],
    [
      [
        'W sierpniu w Zakopanem *turystów* jest więcej niż owiec.',
        'В августе в Закопане туристов больше, чем овец.',
        'In August there are more tourists than sheep in Zakopane.',
      ],
      [
        'Czuję się jak *turysta* we własnym mieście, odkąd zmienili trasy tramwajów.',
        'С тех пор как поменяли трамвайные маршруты, я чувствую себя туристом в родном городе.',
        'I’ve felt like a tourist in my own town ever since they changed the tram routes.',
      ],
      [
        'Przewodnik czeka na *turystę*, który poszedł tylko kupić magnes.',
        'Экскурсовод ждёт туриста, который отошёл только за магнитиком.',
        'The guide is waiting for a tourist who only popped off to buy a fridge magnet.',
      ],
    ],
    [
      ['*turysta* pieszy', 'пеший турист', 'a hiker'],
      ['szlak dla *turystów*', 'маршрут для туристов', 'a tourist trail'],
    ],
    [
      'Это мужской род с окончанием -a: ten turysta, miły turysta, a we mnogim – ci turyści.',
      'A masculine noun ending in -a: ten turysta, plural ci turyści.',
    ]
  ),
  kraina: page(
    [
      'Obszar o własnym charakterze. Często w bajkach i folderach dla turystów.',
      'Местность со своим характером: часто в сказках и туристических буклетах.',
      'An area with a character of its own, common in fairy tales and tourist brochures.',
    ],
    [
      ['*kraina* snów', 'страна снов', 'the land of dreams'],
      ['mieszkańcy *krainy*', 'жители края', 'the people of the land'],
      [
        'podróż po *krainie* jezior',
        'путешествие по озёрному краю',
        'a trip round the lake district',
      ],
      ['zwiedzać tę *krainę*', 'осматривать этот край', 'to tour this region'],
      ['bajkowe *krainy*', 'сказочные страны', 'fairy-tale lands'],
    ],
    [
      [
        'Dawno temu za siedmioma górami była *kraina*, w której nikt nie znał budzika.',
        'Давным-давно за семью горами была страна, где никто не знал будильника.',
        'Long ago, beyond seven mountains, lay a land where nobody had heard of an alarm clock.',
      ],
      [
        'Pan Rudek odpłynął do *krainy* snów w połowie wiadomości.',
        'Рудек отбыл в страну снов на середине новостей.',
        'Rudek drifted off to the land of nod halfway through the news.',
      ],
      [
        'Te doliny to wymarzona *kraina* dla rowerzystów, tylko ciągle jest pod górę.',
        'Эти долины – рай для велосипедистов, только всё время в гору.',
        'These valleys are a paradise for cyclists, except that it’s uphill all the way.',
      ],
    ],
    [
      [
        '*kraina* mlekiem i miodem płynąca',
        'молочные реки, кисельные берега',
        'a land of milk and honey',
      ],
      ['*kraina* geograficzna', 'географическая область', 'a geographical region'],
    ],
    [
      'Страна как государство – kraj или państwo. Kraina – это край из сказки или местность.',
      'A country as a state is kraj or państwo. Kraina is a fairy-tale or scenic land.',
    ]
  ),
  lokal: page(
    [
      'Pomieszczenie dla sklepu lub biura. Także kawiarnia, bar albo restauracja.',
      'Помещение под магазин или офис. А ещё так называют кафе, бар или ресторан.',
      'A space for a shop or office. Also a café, bar or restaurant.',
    ],
    [
      ['*lokal* do wynajęcia', 'помещение в аренду', 'premises to let'],
      ['właściciel *lokalu*', 'владелец помещения', 'the owner of the premises'],
      ['kolacja w dobrym *lokalu*', 'ужин в хорошем заведении', 'dinner at a good place'],
      [
        'za *lokalem* jest parking',
        'за заведением есть парковка',
        'there’s parking behind the venue',
      ],
      ['*lokale* wyborcze', 'избирательные участки', 'polling stations'],
    ],
    [
      [
        'Ten *lokal* stał pusty rok, a teraz są w nim dwie kawiarnie obok siebie.',
        'Это помещение год пустовало, а теперь там рядом два кафе.',
        'The premises stood empty for a year, and now there are two cafés side by side in them.',
      ],
      [
        'Do naszego *lokalu* nie wolno wnosić własnego jedzenia.',
        'В наше заведение нельзя приносить свою еду.',
        'You may not bring your own food into our establishment.',
      ],
      [
        'Dzejson szuka większego *lokalu*, bo klienci czekają już na schodach.',
        'Джейсон ищет помещение побольше, потому что клиенты уже ждут на лестнице.',
        'Dzejson is looking for bigger premises, as his clients are now waiting on the stairs.',
      ],
    ],
    [
      ['*lokal* użytkowy', 'нежилое помещение', 'commercial premises'],
      ['*lokal* gastronomiczny', 'заведение общепита', 'a food and drink establishment'],
    ]
  ),
  wstawić: page(
    [
      'Postawić coś do środka. Także włączyć pranie albo nastawić wodę na herbatę.',
      'Поставить что-то внутрь. А ещё поставить стирку или чайник, вставить стекло.',
      'To stand something inside. Also to put a wash on or the kettle on, to fit a pane.',
    ],
    [
      ['*wstaw* mleko do lodówki', 'поставь молоко в холодильник', 'put the milk in the fridge'],
      ['*wstawię* wodę na herbatę', 'я поставлю воду для чая', 'I’ll put the water on for tea'],
      ['*wstawił* nową szybę', 'он вставил новое стекло', 'he put in a new pane'],
      [
        'codziennie *wstawiamy* pranie',
        'мы каждый день ставим стирку',
        'we put a wash on every day',
      ],
      ['*wstawiła* zdjęcie do sieci', 'она выложила фото в сеть', 'she posted a photo online'],
    ],
    [
      [
        '*Wstaw* auto do garażu, bo zapowiadają grad.',
        'Поставь машину в гараж, а то обещают град.',
        'Put the car in the garage, they’re forecasting hail.',
      ],
      [
        '*Wstawiam* rosół w niedzielę rano i pachnie nim cała klatka.',
        'В воскресенье утром я ставлю бульон, и им пахнет весь подъезд.',
        'On Sunday morning I put the broth on, and the whole stairwell smells of it.',
      ],
      [
        'Profesor *wstawił* czajnik i przypomniał sobie o nim po wykładzie.',
        'Профессор поставил чайник и вспомнил о нём после лекции.',
        'The professor put the kettle on and remembered it after his lecture.',
      ],
    ],
    [
      ['*wstawić* pranie', 'поставить стирку', 'to put a wash on'],
      ['*wstawić* ciasto do piekarnika', 'поставить пирог в духовку', 'to put a cake in the oven'],
    ],
    [
      'Вставить ключ или карту – włożyć. Wstawić – поставить внутрь: kwiaty do wazonu, ciasto do piekarnika.',
      'Inserting a key or card is włożyć; wstawić is for standing something inside.',
    ]
  ),
  farma: page(
    [
      'Duże gospodarstwo, gdzie hoduje się zwierzęta. Także pole wiatraków.',
      'Крупное хозяйство, где разводят животных. А ещё поле ветряков или панелей.',
      'A large holding where animals are bred. Also a field of wind turbines or solar panels.',
    ],
    [
      ['rodzinna *farma*', 'семейная ферма', 'a family farm'],
      ['właściciel *farmy*', 'владелец фермы', 'the owner of the farm'],
      ['praca na *farmie*', 'работа на ферме', 'work on a farm'],
      ['prowadzić *farmę*', 'держать ферму', 'to run a farm'],
      ['*farmy* wiatrowe', 'ветряные электростанции', 'wind farms'],
    ],
    [
      [
        'Latem pracowałam na *farmie* i już wiem, o której wstaje kogut.',
        'Летом я работала на ферме и теперь знаю, во сколько встаёт петух.',
        'Last summer I worked on a farm, so now I know what time a cockerel gets up.',
      ],
      [
        'Za naszą wsią buduje się *farma* paneli słonecznych.',
        'За нашей деревней строят солнечную электростанцию.',
        'A solar farm is being built beyond our village.',
      ],
      [
        'Jajka bierzemy prosto z *farmy*, raz w tygodniu.',
        'Яйца мы берём прямо с фермы, раз в неделю.',
        'We get our eggs straight from the farm once a week.',
      ],
    ],
    [
      ['*farma* alpak', 'ферма альпак', 'an alpaca farm'],
      ['*farma* fotowoltaiczna', 'солнечная электростанция', 'a solar farm'],
    ],
    [
      'Обычное крестьянское хозяйство в Польше – gospodarstwo, а птицеферма или свиноферма – ferma.',
      'An ordinary family farm in Poland is usually gospodarstwo; an industrial poultry or pig farm is ferma.',
    ]
  ),
  deska: page(
    [
      'Płaski, długi kawałek drewna. Na kuchennej się kroi, na innej prasuje.',
      'Плоский длинный кусок дерева. Бывает и разделочная, и гладильная.',
      'A long flat piece of wood. There are chopping boards and ironing boards too.',
    ],
    [
      ['*deska* do krojenia', 'разделочная доска', 'a chopping board'],
      ['kroić na *desce*', 'резать на доске', 'to cut on a board'],
      ['podłoga z *desek*', 'дощатый пол', 'a plank floor'],
      [
        'rozłożyć *deskę* do prasowania',
        'разложить гладильную доску',
        'to put up the ironing board',
      ],
      ['*deski* sosnowe', 'сосновые доски', 'pine boards'],
    ],
    [
      [
        'Czosnek pokrój na osobnej *desce*, bo potem sernik pachnie obiadem.',
        'Чеснок режь на отдельной доске, а то потом чизкейк пахнет обедом.',
        'Chop the garlic on a separate board, or the cheesecake will smell of dinner.',
      ],
      [
        'W starym mieszkaniu pod dywanem znaleźliśmy piękne *deski*.',
        'В старой квартире под ковром мы нашли отличные дощатые полы.',
        'In the old flat we found lovely floorboards under the carpet.',
      ],
      [
        'Bociana mówi, że *deski* sceny skrzypią tylko tym, którzy zapomnieli tekstu.',
        'Бочана говорит, что доски сцены скрипят только под теми, кто забыл слова.',
        'Bociana says the boards of a stage creak only for those who have forgotten their words.',
      ],
    ],
    [
      ['od *deski* do deski', 'от корки до корки', 'from cover to cover'],
      ['ostatnia *deska* ratunku', 'последняя надежда', 'the last resort'],
    ],
    [
      'Школьная доска, на которой пишут, – tablica. Deska – деревянная доска для пола, кухни или стройки.',
      'The board you write on at school is tablica; deska is a plank.',
    ]
  ),
  filmik: page(
    [
      'Krótki film, zwykle z telefonu albo z internetu.',
      'Короткое видео, обычно снятое на телефон или из интернета.',
      'A short video, usually shot on a phone or found online.',
    ],
    [
      ['śmieszny *filmik*', 'смешной ролик', 'a funny clip'],
      ['nagrać *filmik*', 'снять ролик', 'to shoot a clip'],
      ['koniec *filmiku*', 'конец ролика', 'the end of the video'],
      ['komentarze pod *filmikiem*', 'комментарии под роликом', 'comments under the video'],
      ['oglądać *filmiki* z kotami', 'смотреть видео с котами', 'to watch cat videos'],
    ],
    [
      [
        'Wyślij mi ten *filmik* z wesela, ale bez mojego tańca.',
        'Пришли мне тот ролик со свадьбы, только без моего танца.',
        'Send me that clip from the wedding, but without my dancing.',
      ],
      [
        'Miałam obejrzeć jeden *filmik* przed snem, a zrobiła się druga w nocy.',
        'Я собиралась посмотреть один ролик перед сном, а уже два часа ночи.',
        'I meant to watch one clip before bed, and suddenly it was two in the morning.',
      ],
      [
        'Dzejson pokazuje w *filmikach*, jak układać włosy w domu.',
        'Джейсон показывает в роликах, как укладывать волосы дома.',
        'Dzejson shows in his videos how to style your hair at home.',
      ],
    ],
    [
      ['wrzucić *filmik*', 'выложить ролик', 'to upload a clip'],
      ['*filmik* instruktażowy', 'обучающий ролик', 'a how-to video'],
    ]
  ),
  pustynia: page(
    [
      'Ogromny suchy teren, gdzie prawie nic nie rośnie i rzadko pada.',
      'Огромная сухая местность, где почти ничего не растёт и редко идут дожди.',
      'A huge dry area where hardly anything grows and it seldom rains.',
    ],
    [
      ['gorąca *pustynia*', 'жаркая пустыня', 'a hot desert'],
      ['piasek *pustyni*', 'песок пустыни', 'the sand of the desert'],
      ['wędrować po *pustyni*', 'брести по пустыне', 'to wander in the desert'],
      ['jechać przez *pustynię*', 'ехать через пустыню', 'to drive across the desert'],
      ['*pustynie* świata', 'пустыни мира', 'the deserts of the world'],
    ],
    [
      [
        'Wielbłąd wytrzymuje na *pustyni* wiele dni bez picia.',
        'Верблюд много дней выдерживает в пустыне без питья.',
        'A camel can last many days in the desert without drinking.',
      ],
      [
        'Nocą na *pustyni* bywa naprawdę zimno.',
        'Ночью в пустыне бывает по-настоящему холодно.',
        'It can get really cold in the desert at night.',
      ],
      [
        'Po wyprzedaży sklep wyglądał jak *pustynia*, został tylko jeden lewy but.',
        'После распродажи магазин выглядел как пустыня, остался только один левый ботинок.',
        'After the sale the shop looked like a desert, with just one left shoe remaining.',
      ],
    ],
    [
      ['na środku *pustyni*', 'посреди пустыни', 'in the middle of the desert'],
      ['*pustynia* piaszczysta', 'песчаная пустыня', 'a sandy desert'],
    ]
  ),
  ambasador: page(
    [
      'Najwyższy przedstawiciel państwa w innym kraju. Także twarz jakiejś akcji.',
      'Главный представитель государства в другой стране. Ещё – «лицо» проекта.',
      'A state’s highest representative in another country. Also the public face of a campaign.',
    ],
    [
      ['nowy *ambasador*', 'новый посол', 'the new ambassador'],
      ['rezydencja *ambasadora*', 'резиденция посла', 'the ambassador’s residence'],
      ['spotkanie z *ambasadorem*', 'встреча с послом', 'a meeting with the ambassador'],
      ['*ambasadorowie* wielu państw', 'послы многих государств', 'ambassadors of many countries'],
      ['przyjęcie dla *ambasadorów*', 'приём для послов', 'a reception for ambassadors'],
    ],
    [
      [
        '*Ambasador* złożył prezydentowi oficjalną wizytę.',
        'Посол нанёс президенту официальный визит.',
        'The ambassador paid an official call on the president.',
      ],
      [
        'Znany sportowiec został *ambasadorem* akcji sadzenia drzew.',
        'Известный спортсмен стал лицом акции по посадке деревьев.',
        'A well-known athlete became the ambassador for a tree-planting campaign.',
      ],
      [
        'Na uroczystość przyjechał *ambasador* z żoną i tłumaczem.',
        'На торжество приехал посол с женой и переводчиком.',
        'The ambassador came to the ceremony with his wife and an interpreter.',
      ],
    ],
    [
      ['*ambasador* marki', 'лицо бренда', 'a brand ambassador'],
      ['*ambasador* dobrej woli', 'посол доброй воли', 'a goodwill ambassador'],
    ],
    [
      'Посол по-польски – ambasador. Poseł – это депутат Сейма, ложный друг переводчика.',
      'An ambassador is ambasador. Poseł looks like the Russian word but means an MP.',
    ]
  ),
  tlen: page(
    [
      'Gaz w powietrzu, bez którego ludzie i zwierzęta nie mogą żyć.',
      'Газ в воздухе, без которого люди и животные не могут жить.',
      'The gas in the air that people and animals can’t live without.',
    ],
    [
      ['wdychać *tlen*', 'вдыхать кислород', 'to breathe in oxygen'],
      ['brak *tlenu*', 'нехватка кислорода', 'a lack of oxygen'],
      ['butla z *tlenem*', 'кислородный баллон', 'an oxygen cylinder'],
      ['rozpuszczony w wodzie *tlen*', 'растворённый в воде кислород', 'oxygen dissolved in water'],
      [
        'w czystym *tlenie* wszystko pali się szybciej',
        'в чистом кислороде всё горит быстрее',
        'everything burns faster in pure oxygen',
      ],
    ],
    [
      [
        'Rybom w małym akwarium może zabraknąć *tlenu*.',
        'Рыбкам в маленьком аквариуме может не хватить кислорода.',
        'Fish in a small tank can run short of oxygen.',
      ],
      [
        'Na dużej wysokości *tlenu* jest mniej i szybciej się męczysz.',
        'На большой высоте кислорода меньше, и быстрее устаёшь.',
        'At high altitude there is less oxygen and you tire faster.',
      ],
      [
        'Profesor wyszedł na balkon po trochę *tlenu* i tam zasnął.',
        'Профессор вышел на балкон глотнуть кислорода и там уснул.',
        'The professor stepped out onto the balcony for some oxygen and dozed off there.',
      ],
    ],
    [
      ['dopływ *tlenu*', 'приток кислорода', 'the supply of oxygen'],
      ['czysty *tlen*', 'чистый кислород', 'pure oxygen'],
    ]
  ),
};
