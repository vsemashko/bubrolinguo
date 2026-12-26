import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  przekazać: page(
    [
      'Dać albo powiedzieć coś komuś, kto na to czeka, często w czyimś imieniu.',
      'Отдать или сообщить кому-то дальше, часто от чужого имени: привет, ключи, новость.',
      'To give or tell something further on, often on somebody’s behalf: regards, keys, news.',
    ],
    [
      ['*przekaż* mamie pozdrowienia', 'передай маме привет', 'say hello to your mum from me'],
      ['*przekażę* mu klucze', 'я передам ему ключи', 'I’ll hand him the keys'],
      [
        '*przekazała* nam dobrą wiadomość',
        'она сообщила нам хорошую новость',
        'she passed us some good news',
      ],
      [
        '*przekazujemy* pieniądze na schronisko',
        'мы перечисляем деньги приюту',
        'we donate money to the shelter',
      ],
      ['*przekazywać* wiedzę', 'передавать знания', 'to pass on knowledge'],
    ],
    [
      [
        'Czy może pani *przekazać* panu Rudkowi, że koncert zacznie się o siódmej?',
        'Вы не могли бы передать Рудеку, что концерт начнётся в семь?',
        'Could you tell Rudek that the concert starts at seven?',
      ],
      [
        'Sprawę *przekazaliśmy* do innego urzędu, odpowiedź przyjdzie pocztą.',
        'Дело мы передали в другое учреждение, ответ придёт по почте.',
        'We have passed the case on to another office, the reply will come by post.',
      ],
      [
        'Babcia *przekazuje* przepis na pierogi szeptem, żeby sąsiadka nie usłyszała.',
        'Бабушка передаёт рецепт вареников шёпотом, чтобы соседка не услышала.',
        'Grandma passes on her pierogi recipe in a whisper so that the woman next door won’t hear.',
      ],
    ],
    [
      ['*przekazać* pozdrowienia', 'передать привет', 'to send one’s regards'],
      ['*przekazać* informację', 'передать информацию', 'to pass on information'],
    ],
    [
      '«Передай соль» за столом – podaj sól, а не przekaż. Przekazać – это дальше по цепочке: новость, дела, деньги.',
      'At the table “pass the salt” is podaj sól. Przekazać is for news, duties or money going further on.',
    ]
  ),
  ciężko: page(
    [
      'Z dużym wysiłkiem albo tak, że coś dużo waży lub jest trudne do zniesienia.',
      'С большим усилием, трудно. Так говорят и про работу, и про болезнь, и про то, что на душе.',
      'With a great effort, with difficulty. Said about work, illness and a heavy heart.',
    ],
    [
      ['*ciężko* pracować', 'много и тяжело работать', 'to work hard'],
      [
        '*ciężko* mi wstać rano',
        'мне трудно вставать утром',
        'I find it hard to get up in the morning',
      ],
      ['*ciężko* powiedzieć', 'трудно сказать', 'it’s hard to say'],
      ['*ciężko* chory', 'тяжело больной', 'seriously ill'],
      ['jest mi *ciężko* na sercu', 'у меня тяжело на душе', 'my heart is heavy'],
    ],
    [
      [
        '*Ciężko* dziś znaleźć wolne miejsce przed przychodnią.',
        'Сегодня трудно найти свободное место перед поликлиникой.',
        'It’s hard to find a space outside the clinic today.',
      ],
      [
        'Profesorowi *ciężko* się rozstać z książkami, nawet z instrukcją do starej pralki.',
        'Профессору тяжело расставаться с книгами, даже с инструкцией от старой стиральной машины.',
        'The professor finds it hard to part with books, even with the manual of an old washing machine.',
      ],
      [
        'Usiadł *ciężko* w fotelu i od razu zapytał, co na obiad.',
        'Он тяжело опустился в кресло и сразу спросил, что на обед.',
        'He sat down heavily in the armchair and at once asked what was for dinner.',
      ],
    ],
    [
      [
        '*ciężko* zapracować na coś',
        'заработать что-то тяжёлым трудом',
        'to work hard for something',
      ],
      ['*ciężko* przejść grypę', 'тяжело перенести грипп', 'to have a bad case of flu'],
    ]
  ),
  potrzebny: page(
    [
      'Taki, bez którego trudno coś zrobić.',
      'Тот, без которого не обойтись: ключ, документ, чья-то помощь.',
      'Something you can’t do without: a key, a document, somebody’s help.',
    ],
    [
      ['*potrzebny* mi długopis', 'мне нужна ручка', 'I need a pen'],
      ['czy jest *potrzebna* pomoc?', 'нужна помощь?', 'is any help needed?'],
      ['do tego są *potrzebne* dwie osoby', 'для этого нужны два человека', 'it takes two people'],
      ['lista *potrzebnych* rzeczy', 'список нужных вещей', 'a list of the things we need'],
      ['czuć się *potrzebnym*', 'чувствовать себя нужным', 'to feel needed'],
    ],
    [
      [
        'Do założenia konta *potrzebny* będzie dowód albo paszport.',
        'Чтобы открыть счёт, понадобится удостоверение личности или паспорт.',
        'To open an account you will need an ID card or a passport.',
      ],
      [
        'Szarlotce *potrzebne* są trzy jajka i sąsiadka, która je ma.',
        'Шарлотке нужны три яйца и соседка, у которой они есть.',
        'Szarlotka needs three eggs and a neighbour who has them.',
      ],
      [
        'Urlop jest mi *potrzebny*, odkąd zacząłem mówić „dzień dobry” do ekspresu.',
        'Мне нужен отпуск с тех пор, как я начал здороваться с кофеваркой.',
        'I’ve needed a holiday ever since I started saying good morning to the coffee machine.',
      ],
    ],
    [
      ['*potrzebny* do czegoś', 'нужный для чего-то', 'needed for something'],
      ['pilnie *potrzebny*', 'срочно нужен', 'urgently needed'],
    ],
    [
      '«Мне нужен ключ» – potrzebny mi klucz или potrzebuję klucza (родительный). «Нужно идти» – trzeba iść, не potrzebne.',
      '“I need a key” is potrzebny mi klucz or potrzebuję klucza. “One has to go” is trzeba iść.',
    ]
  ),
  pochodzić: page(
    [
      'Mówisz, skąd ktoś albo coś jest, gdzie się zaczęło.',
      'Откуда кто-то или что-то родом, где или когда всё началось.',
      'Where somebody or something comes from, where or when it started.',
    ],
    [
      ['skąd *pochodzisz*?', 'откуда ты родом?', 'where are you from?'],
      ['*pochodzę* z Gdańska', 'я родом из Гданьска', 'I come from Gdańsk'],
      ['te jabłka *pochodzą* z Polski', 'эти яблоки из Польши', 'these apples come from Poland'],
      [
        'dom *pochodzi* z dziewiętnastego wieku',
        'дом построен в девятнадцатом веке',
        'the house dates from the nineteenth century',
      ],
      [
        '*pochodziła* z rodziny muzyków',
        'она была из семьи музыкантов',
        'she came from a family of musicians',
      ],
    ],
    [
      [
        'Dziadkowie *pochodzą* z małej wsi i do dziś mówią, że w mieście nie ma czym oddychać.',
        'Дедушка с бабушкой родом из маленькой деревни и до сих пор говорят, что в городе нечем дышать.',
        'My grandparents come from a small village and still say there’s no air to breathe in the city.',
      ],
      [
        'Wszystkie informacje w artykule *pochodzą* ze strony urzędu.',
        'Все сведения в статье взяты с сайта учреждения.',
        'All the information in the article comes from the office’s website.',
      ],
      [
        'Bociana mówi, że jej kapelusz *pochodzi* z Wenecji. Metka mówi co innego.',
        'Бочана говорит, что её шляпа из Венеции. Этикетка говорит другое.',
        'Bociana says her hat is from Venice. The label says otherwise.',
      ],
    ],
    [
      ['*pochodzić* ze wsi', 'быть родом из деревни', 'to come from the country'],
      ['*pochodzić* z dobrego źródła', 'быть из надёжного источника', 'to come from a good source'],
    ],
    [
      'Откуда – только z и родительный: pochodzę z Mińska. А pochodzić po sklepach – это уже «походить по магазинам».',
      'It takes z with the genitive. Pochodzić po sklepach is another verb: to walk round the shops for a while.',
    ]
  ),
  cena: page(
    [
      'Tyle pieniędzy trzeba za coś zapłacić.',
      'Сколько денег нужно за что-то заплатить.',
      'How much money you have to pay for something.',
    ],
    [
      ['*ceny* rosną', 'цены растут', 'prices are rising'],
      ['kupić po niskiej *cenie*', 'купить по низкой цене', 'to buy at a low price'],
      ['za wszelką *cenę*', 'любой ценой', 'at all costs'],
      ['porównywarka *cen*', 'сервис сравнения цен', 'a price comparison site'],
      ['różnica w *cenie*', 'разница в цене', 'a difference in price'],
    ],
    [
      [
        'Czy *cena* obejmuje śniadanie?',
        'Завтрак входит в цену?',
        'Does the price include breakfast?',
      ],
      [
        'Na targu można czasem zbić *cenę*, jeśli człowiek umie udawać, że odchodzi.',
        'На рынке иногда можно сбить цену, если уметь делать вид, что уходишь.',
        'At the market you can sometimes get the price down if you know how to pretend to walk away.',
      ],
      [
        'Teodor zapisuje *ceny* kawy w tabeli i wie, gdzie drożeje najszybciej.',
        'Теодор записывает цены на кофе в таблицу и знает, где он дорожает быстрее всего.',
        'Teodor keeps coffee prices in a spreadsheet and knows where coffee goes up fastest.',
      ],
    ],
    [
      ['w przystępnej *cenie*', 'по доступной цене', 'at an affordable price'],
      ['obniżyć *ceny*', 'снизить цены', 'to lower prices'],
    ],
    [
      '«Цена на молоко» – cena mleka, без предлога. «По цене» – w cenie: dwa w cenie jednego.',
      'The price of milk is cena mleka, with no preposition. Two for the price of one: dwa w cenie jednego.',
    ]
  ),
  styl: page(
    [
      'Sposób, w jaki ktoś się ubiera, pisze, pływa albo urządza dom.',
      'Манера: как человек одевается, пишет, плавает или обставляет дом.',
      'The way somebody dresses, writes, swims or furnishes a home.',
    ],
    [
      ['w dobrym *stylu*', 'со вкусом, достойно', 'in good style'],
      ['ona ma swój *styl*', 'у неё свой стиль', 'she has a style of her own'],
      ['popracować nad *stylem*', 'поработать над слогом', 'to work on one’s writing style'],
      ['pływać różnymi *stylami*', 'плавать разными стилями', 'to swim different strokes'],
      ['to nie w moim *stylu*', 'это не в моём духе', 'that’s not like me'],
    ],
    [
      [
        'W tym liście do urzędu trzeba pilnować *stylu*, żadnych „hej”.',
        'В письме в учреждение надо следить за стилем, никаких «приветиков».',
        'In this letter to the office mind your style, no “hiya”.',
      ],
      [
        'Zapomnieć o własnym wykładzie? To bardzo w *stylu* profesora.',
        'Забыть о собственной лекции? Это очень в духе профессора.',
        'Forgetting his own lecture? That’s just like the professor.',
      ],
      [
        'Ten fotel nie pasuje *stylem* do reszty, ale tylko na nim wygodnie się siedzi.',
        'Это кресло по стилю не подходит ко всему остальному, зато только в нём удобно сидеть.',
        'This armchair doesn’t match the rest in style, but it’s the only comfortable one.',
      ],
    ],
    [
      ['*styl* życia', 'образ жизни', 'a way of life'],
      ['w wielkim *stylu*', 'с блеском, эффектно', 'in grand style'],
    ],
    [
      '«Образ жизни» по-польски styl życia или tryb życia, а не obraz życia.',
      'A way of life is styl życia or tryb życia; obraz means a picture.',
    ]
  ),
  włosy: page(
    [
      'To, co rośnie na głowie i co obcina fryzjer.',
      'То, что растёт на голове и что стрижёт парикмахер.',
      'What grows on your head and what the hairdresser cuts.',
    ],
    [
      ['umyć *włosy*', 'вымыть голову', 'to wash your hair'],
      [
        'nie mam czasu na suszenie *włosów*',
        'мне некогда сушить волосы',
        'I have no time to dry my hair',
      ],
      ['guma do żucia we *włosach*', 'жвачка в волосах', 'chewing gum in your hair'],
      ['dziewczyna z rudymi *włosami*', 'девушка с рыжими волосами', 'a girl with red hair'],
      ['suszarka szkodzi *włosom*', 'фен вредит волосам', 'a hairdryer is bad for your hair'],
    ],
    [
      [
        'Dzejson obciął panu Rudkowi *włosy* tak szybko, że pan Rudek nie zdążył zaprotestować.',
        'Джейсон подстриг Рудека так быстро, что тот не успел возразить.',
        'Dzejson cut Rudek’s hair so fast that Rudek had no time to object.',
      ],
      [
        'W zupie był *włos*, więc kelner przyniósł nową i przeprosił.',
        'В супе был волос, поэтому официант принёс новый и извинился.',
        'There was a hair in the soup, so the waiter brought a fresh one and apologised.',
      ],
      [
        'Chcę zapuścić *włosy*, ale po miesiącu zawsze tracę cierpliwość.',
        'Я хочу отрастить волосы, но через месяц всегда теряю терпение.',
        'I want to grow my hair, but after a month I always lose patience.',
      ],
    ],
    [
      ['farbować *włosy*', 'красить волосы', 'to dye your hair'],
      ['o *włos*', 'чуть не, на волосок', 'by a hair’s breadth'],
    ],
    [
      '«Много волос» – dużo włosów, с окончанием -ów. А шерсть у кота или собаки – sierść, а не włosy.',
      'English hair is singular, Polish włosy is plural: moje włosy są mokre, “my hair is wet”.',
    ]
  ),
  kochanie: page(
    [
      'Tak mówisz do kogoś, kogo kochasz: do męża, żony albo dziecka.',
      'Так ласково обращаются к тому, кого любят: к мужу, жене, ребёнку.',
      'A tender way to address somebody you love: a husband, a wife, a child.',
    ],
    [
      ['cześć, *kochanie*', 'привет, милый', 'hi, darling'],
      ['zadzwoń do swojego *kochania*', 'позвони своей любви', 'ring your sweetheart'],
      [
        'jedziemy z moim *kochaniem* nad morze',
        'мы с моим солнышком едем на море',
        'my darling and I are off to the sea',
      ],
      [
        'kup kwiaty swojemu *kochaniu*',
        'купи цветы своей половинке',
        'buy your sweetheart some flowers',
      ],
    ],
    [
      [
        '*Kochanie*, kupiłam dywan, ale najpierw usiądź.',
        'Милый, я купила ковёр, но сначала присядь.',
        'Darling, I’ve bought a carpet, but sit down first.',
      ],
      [
        'Nie płacz, *kochanie*, misia zaraz znajdziemy pod łóżkiem.',
        'Не плачь, солнышко, мишку мы сейчас найдём под кроватью.',
        'Don’t cry, sweetheart, we’ll find teddy under the bed in a moment.',
      ],
      [
        'Kiedy słyszę „*kochanie*” takim słodkim głosem, wiem, że chodzi o zmywanie.',
        'Когда я слышу «милый» таким сладким голоском, я знаю, что речь о посуде.',
        'When I hear “darling” in that sweet voice, I know it’s about the washing-up.',
      ],
    ],
    [
      ['moje *kochanie*', 'моё сокровище', 'my darling'],
      ['tak, *kochanie*', 'да, дорогой', 'yes, dear'],
    ],
    [
      'Kochanie – среднего рода, но обращаются так и к мужчине, и к женщине, и форма не меняется.',
      'Kochanie is a neuter noun, yet it addresses a man or a woman alike.',
    ]
  ),
  uczucie: page(
    [
      'To, co masz w sercu albo co czuje twoje ciało: radość, żal, głód, zimno.',
      'То, что чувствует сердце или тело: радость, обида, голод, холод.',
      'What your heart or your body feels: joy, regret, hunger, cold.',
    ],
    [
      ['dziwne *uczucie*', 'странное чувство', 'a strange feeling'],
      ['mieć mieszane *uczucia*', 'испытывать смешанные чувства', 'to have mixed feelings'],
      ['nie mówić o *uczuciach*', 'не говорить о чувствах', 'not to talk about one’s feelings'],
      ['zranić czyjeś *uczucia*', 'задеть чьи-то чувства', 'to hurt somebody’s feelings'],
      ['darzyć kogoś *uczuciem*', 'питать к кому-то нежные чувства', 'to be fond of somebody'],
    ],
    [
      [
        'Mam dziwne *uczucie*, że o czymś zapomnieliśmy. Gdzie jest dziecko?',
        'У меня странное чувство, что мы что-то забыли. Где ребёнок?',
        'I have a strange feeling we’ve forgotten something. Where’s the child?',
      ],
      [
        'Bociana śpiewa z takim *uczuciem*, że w kuchni drżą szklanki.',
        'Бочана поёт с таким чувством, что на кухне дрожат стаканы.',
        'Bociana sings with such feeling that the glasses in the kitchen tremble.',
      ],
      [
        'Po całym dniu na nogach miałam w stopach *uczucie* ciężkości.',
        'После целого дня на ногах в ступнях была тяжесть.',
        'After a whole day on my feet they felt heavy.',
      ],
    ],
    [
      ['*uczucie* głodu', 'чувство голода', 'a feeling of hunger'],
      ['ukrywać *uczucia*', 'скрывать свои чувства', 'to hide your feelings'],
    ]
  ),
  centrum: page(
    [
      'Środek miasta albo miejsce, gdzie skupia się jakaś działalność.',
      'Середина города или место, где собрано что-то одно: торговля, спорт, помощь клиентам.',
      'The middle of a town, or a place devoted to one thing: shopping, sport, customer help.',
    ],
    [
      ['w *centrum* miasta', 'в центре города', 'in the city centre'],
      ['*centrum* handlowe', 'торговый центр', 'a shopping centre'],
      ['być w *centrum* uwagi', 'быть в центре внимания', 'to be the centre of attention'],
      ['dwa nowe *centra* sportowe', 'два новых спортивных центра', 'two new sports centres'],
      [
        'w Polsce przybywa *centrów* handlowych',
        'в Польше всё больше торговых центров',
        'Poland has more and more shopping centres',
      ],
    ],
    [
      [
        'W *centrum* trudno zaparkować, więc Teodor jeździ metrem.',
        'В центре трудно припарковаться, поэтому Теодор ездит на метро.',
        'It’s hard to park in the centre, so Teodor takes the metro.',
      ],
      [
        'Spotkajmy się w *centrum*, pod zegarem przy dworcu.',
        'Давай встретимся в центре, под часами у вокзала.',
        'Let’s meet in the centre, under the clock by the station.',
      ],
      [
        'Nowe *centrum* handlowe ma dwieście sklepów i ani jednej wolnej ławki.',
        'В новом торговом центре двести магазинов и ни одной свободной скамейки.',
        'The new shopping centre has two hundred shops and not one free bench.',
      ],
    ],
    [
      ['*centrum* obsługi klienta', 'центр обслуживания клиентов', 'a customer service centre'],
      ['ścisłe *centrum*', 'самый центр', 'the very centre'],
    ],
    [
      'Centrum в единственном числе не склоняется: w centrum, do centrum, przed centrum. Во множественном – centra, w centrach.',
      'In the singular centrum never changes: w centrum, do centrum. The plural does: centra, w centrach.',
    ]
  ),
  karta: page(
    [
      'Mały prostokąt z plastiku albo papieru: do płacenia, do grania, z informacjami.',
      'Прямоугольник из пластика или картона: чтобы платить, играть или хранить сведения о человеке.',
      'A small rectangle of plastic or card: for paying, playing or keeping somebody’s details.',
    ],
    [
      ['płacić *kartą*', 'платить картой', 'to pay by card'],
      [
        'włóż *kartę* do bankomatu',
        'вставь карту в банкомат',
        'put your card into the cash machine',
      ],
      ['grać w *karty*', 'играть в карты', 'to play cards'],
      ['zapisane w *karcie* pacjenta', 'записано в карте пациента', 'noted in the patient’s file'],
      ['zapomniałem *karty*', 'я забыл карту', 'I forgot my card'],
    ],
    [
      [
        'Terminal nie przyjął mojej *karty*, a za mną stało już pół sklepu.',
        'Терминал не принял мою карту, а за мной уже стояло полмагазина.',
        'The reader rejected my card with half the shop queuing behind me.',
      ],
      [
        'Babcia gra w *karty* tak, że cała rodzina płaci jej guzikami.',
        'Бабушка играет в карты так, что вся семья проигрывает ей пуговицы.',
        'Grandma plays cards so well that the whole family pays her in buttons.',
      ],
      [
        'Cudzoziemiec z *kartą* pobytu może legalnie mieszkać w Polsce.',
        'Иностранец с картой побыту может легально жить в Польше.',
        'A foreigner with a residence card may live in Poland legally.',
      ],
    ],
    [
      ['*karta* płatnicza', 'платёжная карта', 'a payment card'],
      ['*karta* pobytu', 'карта побыту (вид на жительство)', 'a residence card'],
      ['zagrać w otwarte *karty*', 'играть в открытую', 'to put your cards on the table'],
    ],
    [
      'Меню в ресторане – karta или menu: poproszę kartę. А географическая карта – mapa.',
      'In a restaurant karta is the menu: poproszę kartę. A map is mapa.',
    ]
  ),
  samolot: page(
    [
      'Maszyna ze skrzydłami, która lata i przewozi ludzi.',
      'Крылатая машина, на которой летают люди.',
      'A machine with wings that flies and carries people.',
    ],
    [
      ['lecieć *samolotem*', 'лететь самолётом', 'to fly'],
      ['bilet na *samolot*', 'билет на самолёт', 'a plane ticket'],
      ['czytać w *samolocie*', 'читать в самолёте', 'to read on the plane'],
      ['hałas *samolotów*', 'шум самолётов', 'the noise of planes'],
      ['nad domem lecą *samoloty*', 'над домом летят самолёты', 'planes are flying over the house'],
    ],
    [
      [
        'Teodor jest na lotnisku trzy godziny przed *samolotem*, na wszelki wypadek.',
        'Теодор приезжает в аэропорт за три часа до самолёта, на всякий случай.',
        'Teodor gets to the airport three hours before his flight, just in case.',
      ],
      [
        'Z dużym bagażem nie wpuszczą nas do *samolotu* bez dopłaty.',
        'С большим багажом нас не пустят в самолёт без доплаты.',
        'With large luggage we won’t be let on the plane without paying extra.',
      ],
      [
        'Dziecko puściło papierowy *samolot*, który wylądował prosto w zupie dyrektora.',
        'Ребёнок запустил бумажный самолётик, и тот приземлился прямо в суп директора.',
        'The child launched a paper plane that landed straight in the director’s soup.',
      ],
    ],
    [
      ['spóźnić się na *samolot*', 'опоздать на самолёт', 'to miss your flight'],
      ['wsiąść do *samolotu*', 'сесть в самолёт', 'to board the plane'],
    ],
    [
      '«На самолёте» – samolotem, без предлога. Na samolot – это «на самолёт»: bilet na samolot.',
      '“By plane” is samolotem with no preposition. Na samolot means “for the plane”.',
    ]
  ),
  pewność: page(
    [
      'Stan, kiedy wiesz coś na sto procent i nie wątpisz.',
      'Когда знаешь что-то точно и не сомневаешься.',
      'When you know something for sure and have no doubts.',
    ],
    [
      ['mieć *pewność*', 'быть уверенным', 'to be certain'],
      ['nie ma *pewności*', 'нет уверенности', 'there’s no certainty'],
      ['z *pewnością*', 'наверняка', 'certainly'],
      ['dla *pewności*', 'для верности', 'to be on the safe side'],
    ],
    [
      [
        'Dla *pewności* zapisz sobie numer rezerwacji także na kartce.',
        'На всякий случай запиши номер брони ещё и на бумажке.',
        'To be on the safe side, write the booking number down on paper too.',
      ],
      [
        'Pan Rudek z niezachwianą *pewnością* twierdzi, że nie spał, tylko słuchał z zamkniętymi oczami.',
        'Рудек с непоколебимой уверенностью утверждает, что не спал, а слушал с закрытыми глазами.',
        'Rudek states with unshakeable certainty that he wasn’t asleep, just listening with his eyes closed.',
      ],
      [
        'Nie odpowiem od razu, najpierw muszę nabrać *pewności*.',
        'Сразу не отвечу, сначала мне надо убедиться.',
        'I won’t answer straight away, first I need to be sure.',
      ],
    ],
    [
      ['*pewność* siebie', 'уверенность в себе', 'self-confidence'],
      ['z całą *pewnością*', 'со всей уверенностью', 'without any doubt'],
    ],
    [
      '«Наверное» – pewnie или chyba, а z pewnością – «наверняка».',
      'Z pewnością means “certainly”, not “probably”; for “probably” say chyba or pewnie.',
    ]
  ),
  klub: page(
    [
      'Grupa ludzi o wspólnym zainteresowaniu albo miejsce, gdzie się spotykają, grają czy tańczą.',
      'Объединение по интересам или место, где встречаются, играют, танцуют.',
      'A group of people with a shared interest, or the place where they meet, play or dance.',
    ],
    [
      ['należeć do *klubu*', 'состоять в клубе', 'to belong to a club'],
      ['zapisać się do *klubu*', 'записаться в клуб', 'to join a club'],
      ['trenować w *klubie*', 'тренироваться в клубе', 'to train at a club'],
      ['nocne *kluby*', 'ночные клубы', 'night clubs'],
      ['kibice obu *klubów*', 'болельщики обоих клубов', 'the fans of both clubs'],
    ],
    [
      [
        'Dzejson chodzi do *klubu* sportowego, gdzie lustra są większe niż okna.',
        'Джейсон ходит в спортклуб, где зеркала больше окон.',
        'Dzejson goes to a sports club where the mirrors are bigger than the windows.',
      ],
      [
        'W naszym *klubie* książki omawiamy głównie ciasto, czasem też rozdział pierwszy.',
        'В нашем книжном клубе мы обсуждаем в основном пирог, иногда и первую главу.',
        'At our book club we mostly discuss the cake, occasionally chapter one.',
      ],
      [
        '*Klub* jest otwarty codziennie oprócz poniedziałków.',
        'Клуб открыт каждый день, кроме понедельников.',
        'The club is open every day except Mondays.',
      ],
    ],
    [
      ['*klub* sportowy', 'спортивный клуб', 'a sports club'],
      ['*klub* seniora', 'клуб для пожилых', 'a seniors’ club'],
    ]
  ),
  trudno: page(
    [
      'Kiedy coś wymaga wysiłku. A samo „trudno!” mówisz, gdy godzisz się z losem.',
      'Когда что-то даётся с усилием. А отдельное «trudno!» – это «ну и ладно», «что поделаешь».',
      'When something takes effort. On its own, “trudno!” means “never mind, can’t be helped”.',
    ],
    [
      ['*trudno* powiedzieć', 'трудно сказать', 'hard to say'],
      ['*trudno* mi uwierzyć', 'мне трудно поверить', 'I find it hard to believe'],
      ['coraz *trudniej* wstać', 'вставать всё труднее', 'getting up is getting harder'],
      ['*trudno*, idziemy pieszo', 'что ж, идём пешком', 'oh well, we’ll walk'],
      ['no to *trudno*', 'ну что поделать', 'well, too bad'],
    ],
    [
      [
        '*Trudno* o dobrego hydraulika w sobotę wieczorem.',
        'Трудно найти хорошего сантехника в субботу вечером.',
        'It’s hard to find a good plumber on a Saturday evening.',
      ],
      [
        'Profesorowi *trudno* wytłumaczyć, że wykład skończył się kwadrans temu.',
        'Профессору трудно объяснить, что лекция кончилась четверть часа назад.',
        'It’s hard to make the professor see that the lecture ended a quarter of an hour ago.',
      ],
      [
        'Autobus uciekł. *Trudno*, będzie spacer, którego sobie nie zaplanowałam.',
        'Автобус ушёл. Ничего не поделаешь, будет прогулка, которой в моих планах не было.',
        'The bus has gone. Oh well, I’ll have a walk I hadn’t planned.',
      ],
    ],
    [
      ['*trudno* się dziwić', 'неудивительно', 'it’s hardly surprising'],
      ['*trudno* się mówi', 'ничего не попишешь', 'that’s life'],
    ]
  ),
  specjalny: page(
    [
      'Inny niż zwykły, zrobiony dla jednego celu albo jednej osoby.',
      'Не обычный, а предназначенный для чего-то одного или для кого-то.',
      'Not the ordinary kind: made for one purpose or one person.',
    ],
    [
      ['*specjalna* oferta', 'специальное предложение', 'a special offer'],
      ['nic *specjalnego*', 'ничего особенного', 'nothing special'],
      ['*specjalne* okazje', 'особые случаи', 'special occasions'],
      ['na *specjalnych* warunkach', 'на особых условиях', 'on special terms'],
      ['ze *specjalną* dedykacją', 'с особым посвящением', 'with a special dedication'],
    ],
    [
      [
        'Sweter na *specjalne* okazje czeka w szafie już szóstą zimę.',
        'Свитер для особых случаев ждёт в шкафу уже шестую зиму.',
        'The sweater for special occasions has been waiting in the wardrobe for its sixth winter.',
      ],
      [
        'Dla rodzin z dziećmi jest *specjalne* wejście, bez kolejki.',
        'Для семей с детьми есть отдельный вход, без очереди.',
        'There’s a special entrance for families with children, with no queue.',
      ],
      [
        'Jak było na zebraniu? – Nic *specjalnego*, tylko pół godziny o wycieraczkach.',
        'Как прошло собрание? – Ничего особенного, всего полчаса про коврики у дверей.',
        'How was the meeting? – Nothing special, just half an hour about doormats.',
      ],
    ],
    [
      ['efekty *specjalne*', 'спецэффекты', 'special effects'],
      ['*specjalny* gość', 'специальный гость', 'a special guest'],
    ],
    [
      'Niespecjalnie часто значит «не особенно, так себе»: niespecjalnie mi się podobało.',
      'Niespecjalnie often means “not really, not much”: niespecjalnie mi się podobało.',
    ]
  ),
  zdrowie: page(
    [
      'Stan, kiedy ciało i głowa dobrze działają i nic nie boli.',
      'Когда тело и голова работают как надо и ничего не болит.',
      'When your body and mind work properly and nothing hurts.',
    ],
    [
      ['na *zdrowie*!', 'будь здоров! на здоровье!', 'bless you! cheers!'],
      ['dbać o *zdrowie*', 'следить за здоровьем', 'to look after your health'],
      ['szkoda *zdrowia* na kłótnie', 'ссоры не стоят нервов', 'arguing isn’t worth your health'],
      ['cieszyć się dobrym *zdrowiem*', 'отличаться хорошим здоровьем', 'to enjoy good health'],
      ['to nie służy *zdrowiu*', 'это вредит здоровью', 'that’s not good for your health'],
    ],
    [
      [
        'Na imieninach wszyscy życzą *zdrowia*, a potem podają trzeci kawałek tortu.',
        'На именинах все желают здоровья, а потом подкладывают третий кусок торта.',
        'At a name day everybody wishes you good health and then serves you a third slice of cake.',
      ],
      [
        'Teodor dba o *zdrowie*: ma aplikację, która przypomina mu o wodzie.',
        'Теодор следит за здоровьем: у него есть приложение, которое напоминает ему пить воду.',
        'Teodor looks after his health: he has an app that reminds him to drink water.',
      ],
      [
        'Jak tam *zdrowie*, panie profesorze?',
        'Как здоровье, профессор?',
        'How are you keeping, Professor?',
      ],
    ],
    [
      ['ośrodek *zdrowia*', 'поликлиника, медпункт', 'a health centre'],
      ['wrócić do *zdrowia*', 'выздороветь', 'to recover'],
    ],
    [
      'Na zdrowie! говорят и тому, кто чихнул, и поднимая бокал. А перед едой желают: smacznego!',
      'Na zdrowie! is both “bless you” and “cheers”. Before a meal people say smacznego!',
    ]
  ),
  uznać: page(
    [
      'Zdecydować, że coś jest takie a nie inne, albo przyjąć coś jako ważne: reklamację, bramkę, dyplom.',
      'Решить, что что-то является таким-то, или признать: претензию, гол, диплом.',
      'To decide that something counts as this or that, or to accept it as valid: a claim, a goal, a degree.',
    ],
    [
      ['*uznać* reklamację', 'удовлетворить претензию', 'to uphold a complaint'],
      ['*uznałem*, że wystarczy', 'я решил, что хватит', 'I decided that was enough'],
      ['*uznali* go za winnego', 'его признали виновным', 'they found him guilty'],
      ['ona *uzna* to za żart', 'она примет это за шутку', 'she’ll take it as a joke'],
      ['*uznajemy* to za sukces', 'мы считаем это успехом', 'we regard it as a success'],
    ],
    [
      [
        'Szarlotka *uznała*, że przepis to tylko sugestia, i dodała drugi słoik powideł.',
        'Шарлотка сочла, что рецепт – это лишь пожелание, и добавила вторую банку повидла.',
        'Szarlotka decided the recipe was only a suggestion and added a second jar of plum butter.',
      ],
      [
        'Urząd *uznał* wniosek za kompletny i wyznaczył termin.',
        'Учреждение признало заявление полным и назначило срок.',
        'The office found the application complete and set a date.',
      ],
      [
        'Kot *uznaje* każde otwarte pudełko za swoją własność.',
        'Кот считает любую открытую коробку своей собственностью.',
        'The cat regards every open box as its property.',
      ],
    ],
    [
      ['*uznać* za stosowne', 'счесть нужным', 'to see fit'],
      [
        '*uznać* zagraniczny dyplom',
        'признать иностранный диплом',
        'to recognise a foreign degree',
      ],
    ],
    [
      '«Считать кого-то кем-то» – uznać kogoś za + винительный: za eksperta. «Узнать» по-русски – dowiedzieć się или poznać.',
      'Uznać is not “to find out” (dowiedzieć się) or “to recognise a face” (poznać). It takes za: uznać za eksperta.',
    ]
  ),
  kontrola: page(
    [
      'Sprawdzanie, czy wszystko jest tak, jak powinno, albo panowanie nad czymś.',
      'Проверка, всё ли в порядке, а ещё умение держать что-то в руках.',
      'Checking that everything is as it should be, or having a grip on something.',
    ],
    [
      ['*kontrola* biletów', 'проверка билетов', 'a ticket inspection'],
      [
        'mieć coś pod *kontrolą*',
        'держать что-то под контролем',
        'to have something under control',
      ],
      ['stracić *kontrolę*', 'потерять контроль', 'to lose control'],
      [
        'iść na *kontrolę* do dentysty',
        'пойти на осмотр к стоматологу',
        'to go to the dentist for a check-up',
      ],
      ['trzy *kontrole* w jednym roku', 'три проверки за год', 'three inspections in one year'],
    ],
    [
      [
        'Spokojnie, wszystko mam pod *kontrolą*, tylko nie otwieraj jeszcze piekarnika.',
        'Спокойно, у меня всё под контролем, только пока не открывай духовку.',
        'Relax, I have everything under control, just don’t open the oven yet.',
      ],
      [
        'Lekarz kazał przyjść na *kontrolę* za dwa tygodnie.',
        'Врач велел прийти на повторный осмотр через две недели.',
        'The doctor told me to come back for a check-up in two weeks.',
      ],
      [
        'Przed *kontrolą* z sanepidu w kuchni lśniło nawet pod lodówką.',
        'Перед проверкой санэпиднадзора на кухне блестело даже под холодильником.',
        'Before the health inspection the kitchen shone even under the fridge.',
      ],
    ],
    [
      ['poza *kontrolą*', 'вне контроля', 'out of control'],
      ['*kontrola* jakości', 'контроль качества', 'quality control'],
    ]
  ),
  jakoś: page(
    [
      'W jakiś sposób, choć nie wiadomo w jaki. Albo: z niewiadomego powodu.',
      'Каким-то образом, неизвестно каким. А ещё «что-то», когда причина неясна.',
      'In some way, though it isn’t clear how. Or for no clear reason.',
    ],
    [
      ['*jakoś* to będzie', 'как-нибудь да будет', 'it will work out somehow'],
      ['*jakoś* mi smutno', 'что-то мне грустно', 'I feel a bit sad somehow'],
      ['*jakoś* sobie poradzę', 'как-нибудь справлюсь', 'I’ll manage somehow'],
      ['*jakoś* tak wyszło', 'так уж получилось', 'it just turned out that way'],
      ['*jakoś* w maju', 'где-то в мае', 'some time in May'],
    ],
    [
      [
        'Nie wiem, jak to zrobił, ale Teodor *jakoś* zmieścił kanapę w windzie.',
        'Не знаю как, но Теодор как-то уместил диван в лифте.',
        'I don’t know how, but Teodor somehow fitted the sofa into the lift.',
      ],
      [
        'Jak leci? – A *jakoś* leci, byle do piątku.',
        'Как дела? – Да так, помаленьку, лишь бы до пятницы дожить.',
        'How’s it going? – Oh, it’s going, just need to make it to Friday.',
      ],
      [
        '*Jakoś* nie mam ochoty na basen, odkąd woda ma osiemnaście stopni.',
        'Что-то мне не хочется в бассейн, с тех пор как вода там восемнадцать градусов.',
        'Somehow I don’t fancy the pool since the water went down to eighteen degrees.',
      ],
    ],
    [
      ['*jakoś* leci', 'живём помаленьку', 'getting by'],
      ['*jakoś* inaczej', 'как-то по-другому', 'somehow differently'],
    ],
    [
      'Jakość – это «качество», а jakoś – «как-то»: разница в одной мягкой букве.',
      'Jakoś means “somehow”; jakość is “quality”.',
    ]
  ),
  ciąg: page(
    [
      'Rzeczy jedna za drugą. „W ciągu godziny” to „zanim minie godzina”, „ciąg dalszy” to kontynuacja.',
      'Всё, что идёт одно за другим. «W ciągu» – в течение, «ciąg dalszy» – продолжение.',
      'Things one after another. “W ciągu” means within, “ciąg dalszy” means to be continued.',
    ],
    [
      ['w *ciągu* dnia', 'в течение дня', 'during the day'],
      ['w dalszym *ciągu* pada', 'дождь всё ещё идёт', 'it’s still raining'],
      ['*ciąg* dalszy nastąpi', 'продолжение следует', 'to be continued'],
      ['dwa *ciągi* liczb', 'два ряда чисел', 'two sequences of numbers'],
      ['jednym *ciągiem*', 'одним махом, без перерыва', 'at one go'],
    ],
    [
      [
        '*Ciąg* dalszy kłótni o pilota nastąpił po kolacji.',
        'Продолжение ссоры из-за пульта состоялось после ужина.',
        'The row over the remote was resumed after supper.',
      ],
      [
        'Na maila z reklamacją odpowiadamy w *ciągu* czternastu dni.',
        'На письмо с рекламацией мы отвечаем в течение четырнадцати дней.',
        'We reply to complaint e-mails within fourteen days.',
      ],
      [
        'Profesor w dalszym *ciągu* czeka na windę, choć jest nieczynna od wtorku.',
        'Профессор всё ещё ждёт лифт, хотя тот не работает со вторника.',
        'The professor is still waiting for the lift, although it has been out of order since Tuesday.',
      ],
    ],
    [
      ['w *ciągu* tygodnia', 'в течение недели', 'within a week'],
      ['*ciąg* wydarzeń', 'цепь событий', 'a chain of events'],
    ],
    [
      'В течение часа – w ciągu godziny. «W przeciągu» говорят, но это считается ошибкой, а przeciąg – сквозняк.',
      '“Within an hour” is w ciągu godziny; przeciąg is a draught of air.',
    ]
  ),
  wino: page(
    [
      'Napój z winogron, który pije się z kieliszka.',
      'Напиток из винограда, который пьют из бокала.',
      'A drink made from grapes and drunk from a wine glass.',
    ],
    [
      ['kieliszek *wina*', 'бокал вина', 'a glass of wine'],
      ['kaczka w *winie*', 'утка в вине', 'duck in wine'],
      ['nie przepadam za *winem*', 'я не очень люблю вино', 'I’m not keen on wine'],
      ['karta *win*', 'винная карта', 'a wine list'],
      ['polskie *wina*', 'польские вина', 'Polish wines'],
    ],
    [
      [
        'Czy do tego dania poleci pan jakieś *wino*?',
        'Посоветуете какое-нибудь вино к этому блюду?',
        'Could you recommend a wine to go with this dish?',
      ],
      [
        'Gość przyniósł *wino*, choć prosiliśmy tylko o krzesło.',
        'Гость принёс вино, хотя мы просили только стул.',
        'The guest brought wine, although all we had asked for was a chair.',
      ],
      [
        'Teodor czyta etykiety na *winie* tak uważnie jak umowę najmu.',
        'Теодор читает этикетки на вине так же внимательно, как договор аренды.',
        'Teodor reads wine labels as carefully as a tenancy agreement.',
      ],
    ],
    [
      ['białe *wino*', 'белое вино', 'white wine'],
      ['grzane *wino*', 'глинтвейн', 'mulled wine'],
    ]
  ),
  piosenka: page(
    [
      'Krótki utwór z melodią i słowami, który się śpiewa.',
      'Короткое произведение с мелодией и словами, которое поют.',
      'A short piece with a tune and words that you sing.',
    ],
    [
      ['śpiewać *piosenkę*', 'петь песню', 'to sing a song'],
      ['słowa *piosenki*', 'слова песни', 'the lyrics of a song'],
      ['nie znam tej *piosenki*', 'я не знаю этой песни', 'I don’t know this song'],
      ['płyta z *piosenkami* dla dzieci', 'диск с детскими песнями', 'a CD of children’s songs'],
      ['konkurs *piosenek*', 'конкурс песни', 'a song contest'],
    ],
    [
      [
        'Karolina puszcza w radiu *piosenkę* na życzenie słuchacza z Radomia.',
        'Каролина ставит на радио песню по заявке слушателя из Радома.',
        'On the radio Karolina plays a song requested by a listener from Radom.',
      ],
      [
        'Dzejson śpiewa przy strzyżeniu tę samą *piosenkę*, tylko coraz głośniej.',
        'Джейсон поёт во время стрижки одну и ту же песню, только всё громче.',
        'Dzejson sings the same song while cutting hair, only louder and louder.',
      ],
      [
        'Znasz tytuł tej *piosenki*? Zaraz sprawdzę w telefonie.',
        'Знаешь название этой песни? Сейчас посмотрю в телефоне.',
        'Do you know the name of this song? I’ll check on my phone.',
      ],
    ],
    [
      ['*piosenka* o miłości', 'песня о любви', 'a love song'],
      ['nucić *piosenkę*', 'напевать песенку', 'to hum a song'],
    ],
    [
      'Обычная песня – piosenka. Pieśń – что-то торжественное или старинное.',
      'An ordinary song is piosenka; pieśń is something solemn or old.',
    ]
  ),
  doktor: page(
    [
      'Tak mówi się do lekarza. To też stopień naukowy.',
      'Так обращаются к врачу. А ещё это учёная степень.',
      'How people address a physician. It is also an academic title.',
    ],
    [
      ['panie *doktorze*', 'доктор (обращение)', 'Doctor'],
      ['iść do *doktora*', 'пойти к доктору', 'to go to the doctor'],
      [
        'pani *doktor* przyjmuje do trzeciej',
        'доктор принимает до трёх',
        'the doctor sees patients until three',
      ],
      [
        'dać *doktorowi* wyniki',
        'отдать доктору результаты анализов',
        'to give the doctor your results',
      ],
      ['zostać *doktorem* fizyki', 'защитить диссертацию по физике', 'to get a PhD in physics'],
    ],
    [
      [
        'Pani *doktor* zapytała, ile piję wody, i długo milczałam.',
        'Доктор спросила, сколько я пью воды, и я долго молчала.',
        'The doctor asked how much water I drink, and I was silent for a long time.',
      ],
      [
        'Pan profesor jest *doktorem* od dawna, ale termometru w domu nie ma.',
        'У профессора давным-давно есть учёная степень, а градусника дома нет.',
        'The professor has been a doctor for ages, yet has no thermometer at home.',
      ],
      [
        'Panie *doktorze*, czy po tych tabletkach można prowadzić samochód?',
        'Доктор, после этих таблеток можно водить машину?',
        'Doctor, can I drive after taking these pills?',
      ],
    ],
    [
      ['*doktor* nauk medycznych', 'кандидат медицинских наук (примерно)', 'a PhD in medicine'],
      ['pan *doktor*', 'доктор (о враче или учёном)', 'the doctor'],
    ],
    [
      'О женщине doktor не склоняется: idę do pani doktor. А doktor nauk – это примерно наш кандидат наук.',
      'For a woman doktor doesn’t change: idę do pani doktor. As a degree, doktor is a PhD.',
    ]
  ),
  bliski: page(
    [
      'Taki, który jest niedaleko, albo ktoś, z kim dużo cię łączy.',
      'Тот, что недалеко, или тот, с кем тебя многое связывает.',
      'Near in place or time, or somebody you care about a lot.',
    ],
    [
      ['*bliski* przyjaciel', 'близкий друг', 'a close friend'],
      ['w *bliskiej* przyszłości', 'в ближайшем будущем', 'in the near future'],
      ['moi *bliscy*', 'мои близкие', 'my loved ones'],
      ['święta z *bliskimi*', 'праздники с близкими', 'the holidays with your family'],
      ['z *bliską* osobą', 'с близким человеком', 'with somebody close to you'],
      ['*bliższy* przystanek', 'ближняя остановка', 'the nearer stop'],
    ],
    [
      [
        'Święta spędzam w gronie *bliskich*, czyli przy stole i na dmuchanym materacu.',
        'Праздники я провожу в кругу близких, то есть за столом и на надувном матрасе.',
        'I spend the holidays with my family, which means at the table and on an air mattress.',
      ],
      [
        'Byłam *bliska* płaczu, kiedy drukarka znowu połknęła mój wniosek.',
        'Я чуть не плакала, когда принтер опять проглотил моё заявление.',
        'I was close to tears when the printer swallowed my application again.',
      ],
      [
        'Z dwóch sklepów *bliższy* jest ten za rogiem, ale w dalszym mają lepszy chleb.',
        'Из двух магазинов ближе тот, что за углом, зато в дальнем хлеб вкуснее.',
        'The nearer of the two shops is round the corner, but the farther one has better bread.',
      ],
    ],
    [
      ['*bliska* rodzina', 'близкие родственники', 'close family'],
      ['z *bliska*', 'вблизи', 'from close up'],
    ]
  ),
  umieć: page(
    [
      'Wiedzieć, jak się coś robi, bo ktoś się tego nauczył.',
      'Знать, как что-то делается, потому что этому научился.',
      'To know how to do something because you have learned it.',
    ],
    [
      ['*umiem* gotować', 'я умею готовить', 'I can cook'],
      ['czy *umiesz* jeździć na nartach?', 'ты умеешь кататься на лыжах?', 'can you ski?'],
      [
        'nic nie *umiem* na jutro',
        'я ничего не знаю к завтрашнему дню',
        'I haven’t learned anything for tomorrow',
      ],
      ['*umiała* to na pamięć', 'она знала это наизусть', 'she knew it by heart'],
      ['oni *umieją* się bawić', 'они умеют веселиться', 'they know how to have fun'],
    ],
    [
      [
        'Teodor *umie* złożyć szafę bez instrukcji, ale czyta ją dla przyjemności.',
        'Теодор умеет собрать шкаф без инструкции, но читает её для удовольствия.',
        'Teodor can put a wardrobe together without the instructions but reads them for pleasure.',
      ],
      [
        'Trzeba *umieć* powiedzieć „nie”, zwłaszcza przy czwartym kawałku ciasta.',
        'Надо уметь говорить «нет», особенно после третьего куска пирога.',
        'You have to know how to say no, especially at the fourth piece of cake.',
      ],
      [
        'Czy ktoś z was *umie* obsłużyć ten ekspres?',
        'Кто-нибудь из вас умеет обращаться с этой кофемашиной?',
        'Do any of you know how to work this coffee machine?',
      ],
    ],
    [
      ['*umieć* na pamięć', 'знать наизусть', 'to know by heart'],
      ['dobrze *umieć*', 'хорошо уметь', 'to know something well'],
    ],
    [
      'Умею – это umiem. «Могу» (есть возможность) – mogę. А «я умею по-польски» – umiem mówić po polsku.',
      'Umiem is a learned skill; mogę is being free or allowed to. Say umiem mówić po polsku.',
    ]
  ),
  pół: page(
    [
      'Jedna z dwóch równych części. Po „pół” stoi dopełniacz.',
      'Одна из двух равных частей. После pół – родительный: pół chleba, pół godziny.',
      'One of two equal parts. It is followed by the genitive: pół chleba, half a loaf.',
    ],
    [
      ['*pół* chleba', 'полбуханки хлеба', 'half a loaf'],
      ['za *pół* godziny', 'через полчаса', 'in half an hour'],
      ['dwa i *pół* roku', 'два с половиной года', 'two and a half years'],
      ['na *pół* etatu', 'на полставки', 'part-time, half-time'],
      ['pół na *pół*', 'пополам, поровну', 'fifty-fifty'],
    ],
    [
      [
        'Przez *pół* wakacji lało, więc znamy wszystkie muzea w okolicy.',
        'Пол-отпуска лил дождь, так что мы знаем все музеи в округе.',
        'It poured for half the holiday, so we know every museum in the area.',
      ],
      [
        'Karolina pracuje na *pół* etatu, a gada za dwa.',
        'Каролина работает на полставки, а говорит за двоих.',
        'Karolina works half-time and talks for two.',
      ],
      [
        'Spotkajmy się o *pół* do ósmej przed kinem.',
        'Давай встретимся в половине восьмого у кинотеатра.',
        'Let’s meet at half past seven outside the cinema.',
      ],
    ],
    [
      ['*pół* do ósmej', 'половина восьмого', 'half past seven'],
      ['podzielić na *pół*', 'разделить пополам', 'to cut in half'],
    ],
    [
      'Pół do ósmej – это 7:30, а не 8:30. А «полтора» – półtora: półtorej godziny, полтора часа.',
      'Pół do ósmej is 7:30, half past seven. One and a half is półtora: półtorej godziny.',
    ]
  ),
  mocno: page(
    [
      'Z dużą siłą albo w dużym stopniu.',
      'С большой силой или в большой степени: крепко держать, сильно удивиться.',
      'With a lot of force, or to a great degree: hold tight, be very surprised.',
    ],
    [
      ['*mocno* trzymać', 'крепко держать', 'to hold tight'],
      ['*mocno* spać', 'крепко спать', 'to sleep soundly'],
      ['*mocno* padać', 'сильно лить', 'to rain hard'],
      ['*mocno* spóźniony', 'сильно опоздавший', 'very late'],
      ['*mocno* przesadzić', 'сильно переборщить', 'to go much too far'],
    ],
    [
      [
        'Pan Rudek śpi tak *mocno*, że nie budzi go nawet próba chóru.',
        'Рудек спит так крепко, что его не будит даже репетиция хора.',
        'Rudek sleeps so soundly that not even choir practice wakes him.',
      ],
      [
        'Pocałuj ode mnie dzieci i *mocno* je uściskaj.',
        'Поцелуй от меня детей и крепко их обними.',
        'Give the children a kiss from me and a big hug.',
      ],
      [
        'Ceny mieszkań *mocno* wzrosły w tym roku.',
        'Цены на квартиры сильно выросли в этом году.',
        'Flat prices have risen sharply this year.',
      ],
    ],
    [
      ['*mocno* wierzyć', 'твёрдо верить', 'to believe firmly'],
      ['ściskam *mocno*', 'крепко обнимаю', 'big hugs'],
    ]
  ),
  interes: page(
    [
      'Coś, na czym można zarobić, albo to, co jest dla kogoś korzystne.',
      'То, на чём можно заработать, или то, что кому-то выгодно.',
      'Something you can earn money on, or what is to somebody’s advantage.',
    ],
    [
      ['robić *interesy*', 'вести дела', 'to do business'],
      ['to nie leży w moim *interesie*', 'это не в моих интересах', 'it’s not in my interest'],
      ['mam do ciebie *interes*', 'у меня к тебе дело', 'I have a favour to ask'],
      ['właściciel *interesu*', 'хозяин дела', 'the owner of the business'],
      ['nie mieć w tym *interesu*', 'не иметь в этом выгоды', 'to gain nothing from it'],
    ],
    [
      [
        'Teodor policzył, że ten *interes* zwróci się za dwadzieścia siedem lat.',
        'Теодор подсчитал, что это дело окупится через двадцать семь лет.',
        'Teodor worked out that the business would pay for itself in twenty-seven years.',
      ],
      [
        'Szarlotka kupiła sto foremek za grosze i mówi, że zrobiła świetny *interes*.',
        'Шарлотка купила сто формочек за копейки и говорит, что провернула отличную сделку.',
        'Szarlotka bought a hundred baking tins for next to nothing and says she got a great deal.',
      ],
      [
        'Cześć, mam do ciebie *interes*, pożyczysz mi drabinę?',
        'Привет, у меня к тебе дело: одолжишь стремянку?',
        'Hi, I have a favour to ask: can you lend me a ladder?',
      ],
    ],
    [
      ['ubić *interes*', 'заключить сделку', 'to strike a deal'],
      ['konflikt *interesów*', 'конфликт интересов', 'a conflict of interest'],
    ],
    [
      '«Мне интересно что-то» – не interes, а interesuję się или ciekawi mnie. Interes – про выгоду и дела.',
      'Interes is about business and advantage; “I’m interested in” is interesuję się.',
    ]
  ),
  miło: page(
    [
      'Kiedy coś sprawia przyjemność albo ktoś zachowuje się sympatycznie.',
      'Когда что-то радует или кто-то ведёт себя дружелюбно.',
      'When something gives pleasure or somebody behaves kindly.',
    ],
    [
      ['*miło* mi', 'очень приятно', 'pleased to meet you'],
      ['*miło* cię widzieć', 'рад тебя видеть', 'it’s nice to see you'],
      ['*miło* z twojej strony', 'очень мило с твоей стороны', 'that’s kind of you'],
      ['*miło* spędzić czas', 'приятно провести время', 'to have a nice time'],
      ['*miło* wspominać', 'тепло вспоминать', 'to have fond memories of'],
    ],
    [
      [
        '*Miło* było, ale muszę lecieć, bo zostawiłam zupę na gazie.',
        'Было приятно, но мне пора бежать: у меня суп на плите.',
        'It’s been lovely, but I must dash, I’ve left soup on the stove.',
      ],
      [
        'Pani w okienku uśmiechnęła się *miło* i poprosiła o trzeci formularz.',
        'Женщина в окошке мило улыбнулась и попросила третий бланк.',
        'The woman at the counter smiled nicely and asked for a third form.',
      ],
      [
        '*Miło* wspominamy te wakacje, choć namiot przeciekał.',
        'Мы тепло вспоминаем тот отпуск, хотя палатка протекала.',
        'We remember that holiday fondly, even though the tent leaked.',
      ],
    ],
    [
      ['bardzo mi *miło*', 'очень приятно', 'very nice to meet you'],
      ['*miło* słyszeć', 'приятно слышать', 'nice to hear'],
    ]
  ),
  rola: page(
    [
      'Postać, którą gra aktor, albo to, co ktoś lub coś ma do zrobienia w jakiejś sprawie.',
      'Персонаж, которого играет актёр, или то, какое значение кто-то имеет в деле.',
      'The character an actor plays, or the part somebody or something plays in a matter.',
    ],
    [
      ['grać główną *rolę*', 'играть главную роль', 'to play the lead'],
      ['w *roli* gospodarza', 'в роли хозяина', 'in the role of host'],
      ['to nie odgrywa żadnej *roli*', 'это не играет никакой роли', 'it makes no difference'],
      ['podział *ról* w domu', 'распределение обязанностей дома', 'the division of roles at home'],
      ['*role* są już rozdane', 'роли уже распределены', 'the parts have been handed out'],
    ],
    [
      [
        'Bociana dostała *rolę* królowej i od tego czasu prosi o herbatę śpiewem.',
        'Бочана получила роль королевы и с тех пор просит чай пением.',
        'Bociana got the part of the queen and has been asking for tea in song ever since.',
      ],
      [
        'Cena gra dużą *rolę*, ale dojazd do pracy też.',
        'Цена играет большую роль, но и дорога до работы тоже.',
        'The price matters a lot, but so does the commute.',
      ],
      [
        'Profesor dobrze wypada w *roli* dziadka, gorzej w roli kucharza.',
        'Профессору хорошо даётся роль дедушки, а вот роль повара – хуже.',
        'The professor does well as a grandfather, less well as a cook.',
      ],
    ],
    [
      ['odgrywać *rolę*', 'играть роль', 'to play a part'],
      ['główna *rola*', 'главная роль', 'the leading role'],
    ],
    [
      'Во множественном родительном – ról, с ó: podział ról.',
      'The genitive plural is ról: podział ról. Odgrywać rolę and grać rolę are both used.',
    ]
  ),
  ukryć: page(
    [
      'Położyć tam, gdzie nikt nie znajdzie, albo nie pokazać, co się wie lub czuje.',
      'Положить туда, где никто не найдёт, или не показать, что знаешь и чувствуешь.',
      'To put where nobody will find it, or not to show what you know or feel.',
    ],
    [
      ['*ukryć* prezent w szafie', 'спрятать подарок в шкафу', 'to hide a present in the wardrobe'],
      ['*ukryj* to przed nim', 'спрячь это от него', 'hide this from him'],
      ['*ukryła* twarz w dłoniach', 'она закрыла лицо руками', 'she buried her face in her hands'],
      ['nie *ukrywam*, że jestem zmęczony', 'не скрою, я устал', 'I won’t deny that I’m tired'],
      ['*ukrywali* się przed deszczem', 'они прятались от дождя', 'they were hiding from the rain'],
    ],
    [
      [
        'Nie potrafię *ukryć* radości, kiedy odwołują poniedziałkowe zebranie.',
        'Не могу скрыть радости, когда отменяют собрание в понедельник.',
        'I can’t hide my joy when the Monday meeting is cancelled.',
      ],
      [
        'Kot *ukrywa* się pod wanną od chwili, gdy zobaczył transporter.',
        'Кот прячется под ванной с тех пор, как увидел переноску.',
        'The cat has been hiding under the bath since it saw the carrier.',
      ],
      [
        'Teodor *ukrył* klucz tak dobrze, że teraz dzwoni po ślusarza.',
        'Теодор спрятал ключ так хорошо, что теперь вызывает слесаря.',
        'Teodor hid the key so well that he is now calling a locksmith.',
      ],
    ],
    [
      ['nie da się *ukryć*', 'чего уж скрывать', 'there’s no denying it'],
      ['*ukryć* przed światem', 'скрыть от всех', 'to hide from the world'],
    ],
    [
      'Прятать от кого-то – przed и творительный: ukryć przed mamą.',
      'Hiding something from somebody takes przed with the instrumental: ukryć przed mamą.',
    ]
  ),
  pracownik: page(
    [
      'Człowiek, który gdzieś pracuje i dostaje za to pensję.',
      'Человек, который где-то работает и получает за это зарплату.',
      'A person who works somewhere and is paid for it.',
    ],
    [
      ['*pracownik* biurowy', 'офисный сотрудник', 'an office worker'],
      ['przyjąć nowego *pracownika*', 'принять нового сотрудника', 'to take on a new employee'],
      [
        'powiedzieć coś *pracownikowi*',
        'сказать что-то сотруднику',
        'to tell an employee something',
      ],
      ['*pracownicy* urzędu', 'сотрудники учреждения', 'the office staff'],
      ['parking dla *pracowników*', 'парковка для сотрудников', 'staff parking'],
    ],
    [
      [
        '*Pracownik* infolinii był tak miły, że zapomniałam, po co dzwonię.',
        'Сотрудник горячей линии был так любезен, что у меня вылетело из головы, зачем я звоню.',
        'The person on the helpline was so nice that I forgot why I was calling.',
      ],
      [
        'Każdy *pracownik* ma prawo do przerwy.',
        'Каждый работник имеет право на перерыв.',
        'Every employee is entitled to a break.',
      ],
      [
        'Teodor jako *pracownik* miesiąca dostał kubek i dodatkowy projekt.',
        'Теодору как сотруднику месяца вручили кружку и ещё один проект.',
        'As employee of the month, Teodor got a mug and an extra project.',
      ],
    ],
    [
      ['*pracownik* fizyczny', 'разнорабочий, работник физического труда', 'a manual worker'],
      ['*pracownik* naukowy', 'научный сотрудник', 'a member of academic staff'],
    ]
  ),
  chory: page(
    [
      'Taki, któremu coś dolega i nie jest zdrowy. Jako rzeczownik to też pacjent.',
      'Тот, кто нездоров. Как существительное – ещё и пациент.',
      'Somebody who is not well. As a noun it also means a patient.',
    ],
    [
      ['być *chory* na grypę', 'болеть гриппом', 'to have the flu'],
      ['*chora* noga', 'больная нога', 'a bad leg'],
      ['odwiedzić *chorego*', 'навестить больного', 'to visit a sick person'],
      ['lekarz bada *chorych*', 'врач осматривает больных', 'the doctor examines the sick'],
      ['być *chorym* z zazdrości', 'умирать от зависти', 'to be sick with envy'],
    ],
    [
      [
        'Jestem *chora*, więc na próbę chóru przyślę tylko kaszel w nagraniu.',
        'Я болею, поэтому на репетицию хора пришлю только кашель в записи.',
        'I’m ill, so I’ll only be sending a recording of my cough to choir practice.',
      ],
      [
        'Dziecko jest *chore*, biorę dwa dni zwolnienia.',
        'Ребёнок болеет, я беру два дня больничного.',
        'My child is ill, I’m taking two days’ sick leave.',
      ],
      [
        'W poczekalni siedzieli sami *chorzy* i jeden pan, który przyszedł pogadać.',
        'В очереди сидели одни больные и один мужчина, который пришёл поболтать.',
        'The waiting room was full of patients, plus one man who had come for a chat.',
      ],
    ],
    [
      ['ciężko *chory*', 'тяжело больной', 'seriously ill'],
      ['udawać *chorego*', 'притворяться больным', 'to pretend to be ill'],
    ],
    [
      'Болеть чем-то – być chorym na и винительный: na grypę. «Больной вопрос» – drażliwy temat.',
      'To be ill with something is być chorym na with the accusative: na grypę.',
    ]
  ),
  dolar: page(
    [
      'Pieniądz używany w Stanach Zjednoczonych i kilku innych krajach.',
      'Деньги США и ещё нескольких стран.',
      'The money used in the United States and a few other countries.',
    ],
    [
      ['jeden *dolar*', 'один доллар', 'one dollar'],
      ['pięć *dolarów*', 'пять долларов', 'five dollars'],
      ['kurs *dolara*', 'курс доллара', 'the dollar exchange rate'],
      ['płacić *dolarami*', 'платить долларами', 'to pay in dollars'],
      [
        'trzymać oszczędności w *dolarach*',
        'хранить сбережения в долларах',
        'to keep your savings in dollars',
      ],
    ],
    [
      [
        'Ile dziś kosztuje *dolar* w kantorze na rynku?',
        'Почём сегодня доллар в обменнике на площади?',
        'What’s the dollar going for today at the exchange office on the square?',
      ],
      [
        'Teodor sprawdza kurs *dolara* codziennie, choć ma w portfelu tylko bilet.',
        'Теодор каждый день проверяет курс доллара, хотя в кошельке у него только проездной.',
        'Teodor checks the dollar rate daily, though all he has in his wallet is a ticket.',
      ],
      [
        'Ciocia przysłała kartkę i dwadzieścia *dolarów* na lody.',
        'Тётя прислала открытку и двадцать долларов на мороженое.',
        'My aunt sent a card and twenty dollars for ice cream.',
      ],
    ],
    [
      ['w przeliczeniu na *dolary*', 'в пересчёте на доллары', 'converted into dollars'],
      ['kupić *dolary*', 'купить доллары', 'to buy dollars'],
    ]
  ),
  klient: page(
    [
      'Ktoś, kto coś kupuje albo korzysta z usług.',
      'Тот, кто покупает или пользуется услугой.',
      'Somebody who buys something or uses a service.',
    ],
    [
      ['stały *klient*', 'постоянный клиент', 'a regular customer'],
      ['obsłużyć *klienta*', 'обслужить клиента', 'to serve a customer'],
      [
        '*klienci* czekają w kolejce',
        'клиенты ждут в очереди',
        'customers are waiting in the queue',
      ],
      ['zniżka dla *klientów*', 'скидка для клиентов', 'a discount for customers'],
      ['rozmowa z *klientem*', 'разговор с клиентом', 'a conversation with a client'],
    ],
    [
      [
        'U Dzejsona każdy stały *klient* dostaje kawę i dużo rad, o które nie prosił.',
        'У Джейсона каждый постоянный клиент получает кофе и много непрошеных советов.',
        'At Dzejson’s every regular gets a coffee and lots of advice they didn’t ask for.',
      ],
      [
        'Toaleta jest tylko dla *klientów* restauracji.',
        'Туалет только для посетителей ресторана.',
        'The toilet is for restaurant customers only.',
      ],
      [
        'Ostatni *klient* przyszedł minutę przed zamknięciem i chciał przymierzyć wszystko.',
        'Последний покупатель пришёл за минуту до закрытия и захотел перемерить всё.',
        'The last customer arrived a minute before closing and wanted to try everything on.',
      ],
    ],
    [
      ['obsługa *klienta*', 'обслуживание клиентов', 'customer service'],
      ['być *klientem* banku', 'быть клиентом банка', 'to be a bank customer'],
    ]
  ),
  proces: page(
    [
      'Coś, co trwa i zmienia się krok po kroku, albo sprawa w sądzie.',
      'То, что идёт и меняется шаг за шагом, или дело в суде.',
      'Something that goes on step by step, or a case in court.',
    ],
    [
      ['*proces* rekrutacji', 'процесс отбора кандидатов', 'the recruitment process'],
      ['na tym etapie *procesu*', 'на этом этапе процесса', 'at this stage of the process'],
      ['*proces* sądowy', 'судебный процесс', 'a court case'],
      ['zeznawać w *procesie*', 'давать показания на процессе', 'to testify at a trial'],
      [
        'kierować *procesem* produkcji',
        'управлять производственным процессом',
        'to run the production process',
      ],
    ],
    [
      [
        'Nauka języka to *proces*, więc dziś wystarczy dziesięć słów.',
        'Изучение языка – это процесс, так что на сегодня хватит десяти слов.',
        'Learning a language is a process, so ten words will do for today.',
      ],
      [
        '*Proces* w tej sprawie trwał ponad dwa lata.',
        'Судебный процесс по этому делу шёл больше двух лет.',
        'The trial in this case lasted over two years.',
      ],
      [
        'Teodor rozpisał *proces* parzenia herbaty na siedem etapów.',
        'Теодор расписал процесс заваривания чая на семь этапов.',
        'Teodor has broken the process of making tea down into seven stages.',
      ],
    ],
    [
      ['wytoczyć komuś *proces*', 'подать на кого-то в суд', 'to take somebody to court'],
      ['*proces* uczenia się', 'процесс обучения', 'the learning process'],
    ]
  ),
  kontakt: page(
    [
      'Łączność z ludźmi, a w domu potocznie gniazdko albo włącznik w ścianie.',
      'Связь с людьми. А дома так в разговоре называют розетку или выключатель.',
      'Being in touch with people. At home it is also the everyday word for a socket or a switch.',
    ],
    [
      ['być w *kontakcie*', 'быть на связи', 'to be in touch'],
      ['nawiązać *kontakt*', 'установить контакт', 'to make contact'],
      ['podaj mi swój *kontakt*', 'оставь мне свои контакты', 'give me your contact details'],
      [
        'mam w telefonie trzysta *kontaktów*',
        'у меня в телефоне триста контактов',
        'I have three hundred contacts in my phone',
      ],
      ['brak *kontaktu*', 'нет связи', 'no contact'],
    ],
    [
      [
        'Zostańmy w *kontakcie*, choćby przez jeden mem w miesiącu.',
        'Давай не теряться, хотя бы по одному мему в месяц.',
        'Let’s keep in touch, even if it’s only one meme a month.',
      ],
      [
        'W tym pokoju jest jeden *kontakt* i właśnie walczą o niego dwie ładowarki.',
        'В этой комнате одна розетка, и за неё сейчас борются две зарядки.',
        'There’s one socket in this room and two chargers are fighting for it right now.',
      ],
      [
        'Proszę o *kontakt* telefoniczny do piątku.',
        'Пожалуйста, свяжитесь с нами по телефону до пятницы.',
        'Please get in touch by phone before Friday.',
      ],
    ],
    [
      ['utrzymywać *kontakt*', 'поддерживать связь', 'to stay in touch'],
      ['*kontakt* wzrokowy', 'зрительный контакт', 'eye contact'],
    ]
  ),
  nauka: page(
    [
      'Badanie świata i to, co o nim wiemy, albo po prostu uczenie się.',
      'Изучение мира и то, что о нём известно, или просто учёба.',
      'The study of the world and what we know about it, or simply learning.',
    ],
    [
      ['*nauka* języków', 'изучение языков', 'language learning'],
      ['nie mam głowy do *nauki*', 'мне сейчас не до учёбы', 'I’m in no mood for studying'],
      ['poświęcić się *nauce*', 'посвятить себя науке', 'to devote oneself to science'],
      ['przerwać *naukę*', 'бросить учёбу', 'to break off your studies'],
      ['*nauki* przyrodnicze', 'естественные науки', 'the natural sciences'],
    ],
    [
      [
        '*Nauka* gry na skrzypcach idzie mi dobrze, sąsiedzi są innego zdania.',
        'Осваиваю скрипку, и дело идёт хорошо, но соседи другого мнения.',
        'My violin lessons are going well; the neighbours see it differently.',
      ],
      [
        'Profesor zna się na *nauce*, ale pralkę włącza z instrukcją.',
        'Профессор разбирается в науке, а стиральную машину включает по инструкции.',
        'The professor knows his science but needs the manual to start the washing machine.',
      ],
      [
        'Życzymy powodzenia w *nauce* i dużo cierpliwości.',
        'Желаем успехов в учёбе и много терпения.',
        'We wish you success in your studies and plenty of patience.',
      ],
    ],
    [
      ['*nauka* jazdy', 'обучение вождению', 'driving lessons'],
      ['to dla mnie *nauka* na przyszłość', 'это мне урок на будущее', 'that’s a lesson for me'],
    ],
    [
      'Nauka – это и «наука», и «учёба», и «урок жизни»: nauka na przyszłość.',
      'Nauka covers science, studying and a lesson learned.',
    ]
  ),
  leżeć: page(
    [
      'Być w pozycji poziomej albo po prostu gdzieś się znajdować.',
      'Находиться в горизонтальном положении или просто где-то быть.',
      'To be in a flat position, or simply to be somewhere.',
    ],
    [
      ['*leżę* w łóżku', 'я лежу в постели', 'I’m in bed'],
      ['list *leży* na stole', 'письмо лежит на столе', 'the letter is on the table'],
      ['miasto *leży* nad rzeką', 'город стоит на реке', 'the town is on a river'],
      ['*leżeli* na trawie', 'они лежали на траве', 'they were lying on the grass'],
      ['*leż* spokojnie', 'лежи спокойно', 'lie still'],
      ['ta marynarka dobrze *leży*', 'этот пиджак хорошо сидит', 'that jacket fits well'],
    ],
    [
      [
        'Pan Rudek *leży* i mówi, że to jego sposób na myślenie.',
        'Рудек лежит и говорит, что так он думает.',
        'Rudek is lying down and says it’s his way of thinking.',
      ],
      [
        'Twoja kurtka *leży* na krześle od wtorku.',
        'Твоя куртка лежит на стуле со вторника.',
        'Your jacket has been lying on the chair since Tuesday.',
      ],
      [
        'Miałam *leżeć* tylko chwilę, a obudziłam się w innym dniu tygodnia.',
        'Я собиралась полежать всего минутку, а проснулась уже в другой день недели.',
        'I only meant to lie down for a minute and woke up on a different day of the week.',
      ],
    ],
    [
      ['*leżeć* do góry brzuchem', 'бить баклуши', 'to laze about'],
      ['*leżeć* na sercu', 'заботить, быть дорогим', 'to matter to somebody'],
    ],
    [
      'Одежда, которая хорошо «сидит», по-польски leży: dobrze na tobie leży.',
      'Clothes that fit well “lie” in Polish: dobrze na tobie leży.',
    ]
  ),
  zupełnie: page(
    [
      'Całkiem, do końca, bez wyjątków. Z „nie” znaczy „wcale”.',
      'Полностью, до конца. С отрицанием – «вовсе, совсем не».',
      'Totally, all the way. With “nie” it means “not at all”.',
    ],
    [
      ['*zupełnie* inny', 'совсем другой', 'completely different'],
      ['*zupełnie* nowy', 'совершенно новый', 'brand new'],
      ['*zupełnie* zapomniałem', 'я совсем забыл', 'I completely forgot'],
      ['*zupełnie* nie rozumiem', 'совершенно не понимаю', 'I don’t understand at all'],
      ['*zupełnie* jak w domu', 'совсем как дома', 'just like at home'],
    ],
    [
      [
        'Po wizycie u fryzjera wyglądasz *zupełnie* inaczej.',
        'После парикмахера ты выглядишь совсем иначе.',
        'You look completely different after the hairdresser.',
      ],
      [
        'Teodor jest *zupełnie* spokojny, tylko szósty raz przelicza bilety.',
        'Теодор совершенно спокоен, только в шестой раз пересчитывает билеты.',
        'Teodor is perfectly calm, he’s just counting the tickets for the sixth time.',
      ],
      [
        'To *zupełnie* wystarczy, nie trzeba drugiego garnka bigosu.',
        'Этого вполне достаточно, второй кастрюли бигоса не нужно.',
        'That’s quite enough, there’s no need for a second pot of bigos.',
      ],
    ],
    [
      ['*zupełnie* nic', 'ровным счётом ничего', 'nothing at all'],
      ['*zupełnie* słusznie', 'совершенно верно', 'quite rightly'],
    ]
  ),
  ładny: page(
    [
      'Taki, że miło na niego patrzeć. Potocznie też: spory.',
      'Такой, что приятно смотреть. В разговоре ещё и «изрядный»: ładna suma.',
      'Pleasant to look at. In everyday speech it can also mean sizeable: ładna suma.',
    ],
    [
      ['*ładna* pogoda', 'хорошая погода', 'nice weather'],
      ['*ładne* mieszkanie', 'симпатичная квартира', 'a nice flat'],
      ['*ładny* kawał drogi', 'изрядное расстояние', 'quite a long way'],
      ['w *ładnym* opakowaniu', 'в красивой упаковке', 'in pretty wrapping'],
      ['*ładniejszy* od poprzedniego', 'красивее прежнего', 'nicer than the last one'],
    ],
    [
      [
        'Jeśli jutro będzie *ładny* dzień, pojedziemy nad jezioro.',
        'Если завтра будет хороший денёк, поедем на озеро.',
        'If it’s a nice day tomorrow, we’ll go to the lake.',
      ],
      [
        'Zapłacili za ten remont *ładną* sumkę i nadal mają krzywe drzwi.',
        'За этот ремонт они выложили кругленькую сумму, а дверь всё такая же кривая.',
        'They paid a tidy sum for the renovation and the door is still crooked.',
      ],
      [
        '*Ładne* rzeczy! Zostawiłem was na godzinę, a kanapa jest cała w paski od flamastra.',
        'Хорошенькое дело! Оставил вас на час, а диван уже в полоску от фломастера.',
        'A fine thing! I left you for an hour and the sofa has felt-tip stripes.',
      ],
    ],
    [
      ['*ładne* rzeczy!', 'вот так дела!', 'a fine thing!'],
      ['z *ładnym* widokiem', 'с красивым видом', 'with a nice view'],
    ],
    [
      'Ładny – не «ладный» и не «ладно». «Ладно» по-польски dobrze, no dobra.',
      'Ładny means “pretty”. The Russian “ладно” is dobrze or no dobra.',
    ]
  ),
  święty: page(
    [
      'Związany z Bogiem i religią; w przenośni coś, czego nie wolno ruszać.',
      'Связанный с Богом и верой. В переносном смысле – то, что трогать нельзя.',
      'Connected with God and religion; figuratively, something that must not be touched.',
    ],
    [
      ['*święty* Mikołaj', 'святой Николай, Дед Мороз', 'Saint Nicholas, Santa Claus'],
      ['kościół pod wezwaniem *świętej* Anny', 'церковь святой Анны', 'Saint Anne’s church'],
      ['Wszystkich *Świętych*', 'День всех святых', 'All Saints’ Day'],
      ['mieć *święty* spokój', 'пожить спокойно', 'to have some peace and quiet'],
      ['*święte* obrazy', 'иконы, образа', 'holy pictures'],
    ],
    [
      [
        'Na *świętego* Mikołaja dzieci czyszczą buty jak nigdy w roku.',
        'Ко дню святого Николая дети чистят обувь, как никогда в году.',
        'For Saint Nicholas Day the children clean their shoes as at no other time of year.',
      ],
      [
        'Daj mi *święty* spokój do końca meczu.',
        'Дай мне спокойно досмотреть матч.',
        'Leave me in peace until the match is over.',
      ],
      [
        'Pierwszego listopada, we Wszystkich *Świętych*, tramwaje jeżdżą inaczej.',
        'Первого ноября, в День всех святых, трамваи ходят по-другому.',
        'On the first of November, All Saints’ Day, the trams run differently.',
      ],
    ],
    [
      ['*święty* spokój', 'покой, чтоб никто не трогал', 'peace and quiet'],
      ['*święta* racja', 'золотые слова', 'you’re absolutely right'],
    ],
    [
      'Święta (мн. ч.) – это праздники: Wesołych Świąt! Сокращение перед именем – św.',
      'Święta as a plural noun means the holidays: Wesołych Świąt! Before a name it is shortened to św.',
    ]
  ),
  spotkać: page(
    [
      'Zobaczyć kogoś i być z nim w jednym miejscu, przypadkiem albo po umówieniu.',
      'Увидеться с кем-то, случайно или договорившись. А ещё о том, что с кем-то что-то случилось.',
      'To come across somebody or arrange to see them. Also said of what happens to you.',
    ],
    [
      ['*spotkać* znajomego', 'встретить знакомого', 'to run into an acquaintance'],
      ['*spotykamy* się w piątek', 'встречаемся в пятницу', 'we’re meeting on Friday'],
      [
        '*spotkało* mnie coś miłego',
        'со мной случилось кое-что приятное',
        'something nice happened to me',
      ],
      [
        '*spotkajmy* się przed kinem',
        'давай встретимся у кинотеатра',
        'let’s meet outside the cinema',
      ],
      [
        'rzadko kogoś takiego *spotykam*',
        'я редко встречаю таких людей',
        'I rarely meet anybody like that',
      ],
    ],
    [
      [
        'Czy moglibyśmy *spotkać* się w przyszłym tygodniu?',
        'Мы могли бы встретиться на следующей неделе?',
        'Could we meet next week?',
      ],
      [
        'Bociana *spotyka* sąsiadów na schodach i od razu próbuje na nich nową arię.',
        'Бочана встречает соседей на лестнице и сразу пробует на них новую арию.',
        'Bociana meets the neighbours on the stairs and promptly tries a new aria on them.',
      ],
      [
        'Nawet na końcu świata *spotkasz* kogoś z własnej dzielnicy.',
        'Даже на краю света встретишь кого-нибудь из своего района.',
        'Even at the end of the world you’ll meet somebody from your own part of town.',
      ],
    ],
    [
      ['*spotkać* się z kimś', 'встретиться с кем-то', 'to meet up with somebody'],
      ['*spotkać* się z krytyką', 'столкнуться с критикой', 'to meet with criticism'],
    ],
    [
      '«Встретить на вокзале» (кого ждёшь) – odebrać или wyjść po kogoś. «Встретить Новый год» – powitać Nowy Rok.',
      'To meet somebody off a train is odebrać kogoś or wyjść po kogoś.',
    ]
  ),
  zamierzać: page(
    ['Mieć plan, żeby coś zrobić.', 'Иметь намерение что-то сделать.', 'To plan to do something.'],
    [
      ['co *zamierzasz* zrobić?', 'что ты думаешь делать?', 'what are you going to do?'],
      ['nie *zamierzam* czekać', 'я не собираюсь ждать', 'I’m not going to wait'],
      ['*zamierzamy* się przeprowadzić', 'мы собираемся переехать', 'we intend to move'],
      [
        '*zamierzała* studiować medycynę',
        'она собиралась изучать медицину',
        'she meant to study medicine',
      ],
      ['długo *zamierzacie* zostać?', 'вы надолго?', 'are you planning to stay long?'],
    ],
    [
      [
        'Dzejson *zamierza* przebiec maraton, na razie kupił bardzo ładne buty.',
        'Джейсон намерен пробежать марафон, пока что он купил очень красивые кроссовки.',
        'Dzejson intends to run a marathon; so far he has bought some very nice shoes.',
      ],
      [
        'Czy *zamierza* pan przedłużyć umowę na kolejny rok?',
        'Вы намерены продлить договор ещё на год?',
        'Do you intend to extend the contract for another year?',
      ],
      [
        'Nie *zamierzamy* się kłócić o termostat, po prostu chodzimy w czapkach.',
        'Мы не собираемся ссориться из-за термостата, просто ходим в шапках.',
        'We have no intention of arguing about the thermostat, we just wear hats.',
      ],
    ],
    [
      ['nie *zamierzam* przepraszać', 'не собираюсь извиняться', 'I’m not going to apologise'],
      ['jak *zamierzałem*', 'как я и собирался', 'as I intended'],
    ],
    [
      '«Собираюсь» – zamierzam или mam zamiar. Zbieram się значит «я уже выхожу, пора идти».',
      'Zamierzam expresses a plan; zbieram się means “I’m about to leave”.',
    ]
  ),
  but: page(
    [
      'To, co nosi się na nogach, kiedy się chodzi po dworze.',
      'То, что надевают на ноги, выходя на улицу.',
      'What you wear on your feet out of doors.',
    ],
    [
      ['włożyć *buty*', 'надеть обувь', 'to put your shoes on'],
      ['para *butów*', 'пара обуви', 'a pair of shoes'],
      ['w jednym *bucie*', 'в одном ботинке', 'wearing one shoe'],
      ['podeszwa *buta*', 'подошва ботинка', 'the sole of a shoe'],
      ['chodzić w sportowych *butach*', 'ходить в кроссовках', 'to wear trainers'],
    ],
    [
      [
        'Te *buty* są śliczne, ale po godzinie wolałabym iść na rękach.',
        'Туфли прелесть, но через час я предпочла бы идти на руках.',
        'These shoes are lovely, but after an hour I’d rather walk on my hands.',
      ],
      [
        'Czy mają państwo te *buty* w rozmiarze czterdzieści?',
        'У вас есть эта модель сорокового размера?',
        'Do you have these shoes in size forty?',
      ],
      [
        'Jeden *but* mi przemaka, więc omijam kałuże tylko lewą nogą.',
        'Один ботинок промокает, так что лужи я обхожу только левой ногой.',
        'One of my shoes leaks, so only my left foot avoids puddles.',
      ],
    ],
    [
      ['wiązać *buty*', 'завязывать шнурки', 'to tie your shoelaces'],
      ['zdjąć *buty*', 'снять обувь', 'to take your shoes off'],
    ],
    [
      'But – это любой ботинок или туфля. «Бутсы» – korki, а «обувь» в целом – obuwie или buty.',
      'But is any shoe or boot; footwear in general is obuwie or simply buty.',
    ]
  ),
  kazać: page(
    [
      'Powiedzieć komuś, że ma coś zrobić.',
      'Сказать кому-то, что он должен что-то сделать.',
      'To tell somebody that they must do something.',
    ],
    [
      ['szef *każe* czekać', 'начальник велит ждать', 'the boss says to wait'],
      ['nie *każ* mi tego powtarzać', 'не заставляй меня это повторять', 'don’t make me repeat it'],
      ['*kazali* nam przyjść jutro', 'нам велели прийти завтра', 'we were told to come tomorrow'],
      ['rób, co ci *każą*', 'делай, что тебе велят', 'do as you’re told'],
      ['*kazała* na siebie czekać', 'она заставила себя ждать', 'she kept people waiting'],
    ],
    [
      [
        'Pani w urzędzie *kazała* mi wypełnić wniosek jeszcze raz, niebieskim długopisem.',
        'Сотрудница учреждения велела мне заполнить заявление заново, синей ручкой.',
        'The woman at the office told me to fill the form in again, with a blue pen.',
      ],
      [
        'Przepis *każe* czekać godzinę, a ciasto pachnie już teraz.',
        'Рецепт велит ждать час, а пирогом пахнет уже сейчас.',
        'The recipe says to wait an hour, but the cake smells good already.',
      ],
      [
        'Nikt ci nie *każe* tam iść, jeśli nie masz ochoty.',
        'Никто тебя не заставляет туда идти, если не хочется.',
        'Nobody’s making you go if you don’t feel like it.',
      ],
    ],
    [
      ['*kazać* komuś czekać', 'заставить кого-то ждать', 'to keep somebody waiting'],
      ['serce mi tak *każe*', 'так велит мне сердце', 'my heart tells me to'],
    ],
    [
      'Кому – дательный: kazał mi przyjść. Kazać – не «казаться»: «мне кажется» – wydaje mi się.',
      'It takes the dative: kazał mi przyjść. “It seems to me” is wydaje mi się, not kazać.',
    ]
  ),
  dół: page(
    [
      'Niższa część czegoś albo głęboka dziura w ziemi.',
      'Нижняя часть чего-то или глубокая дыра в земле.',
      'The lower part of something, or a deep hole in the ground.',
    ],
    [
      ['na *dole*', 'внизу', 'downstairs'],
      ['zejść na *dół*', 'спуститься вниз', 'to go downstairs'],
      ['patrzeć z *dołu*', 'смотреть снизу', 'to look from below'],
      ['wykopać *dół*', 'выкопать яму', 'to dig a pit'],
      ['wykopać dwa *doły*', 'выкопать две ямы', 'to dig two holes'],
    ],
    [
      [
        'Czy może pan zejść na *dół*? Kurier czeka z pralką.',
        'Вы не могли бы спуститься? Курьер ждёт со стиральной машиной.',
        'Could you come down? The courier is waiting with a washing machine.',
      ],
      [
        'Pies wykopał w ogródku *dół* i wygląda na bardzo z siebie dumnego.',
        'Пёс вырыл в садике яму и выглядит очень гордым собой.',
        'The dog has dug a hole in the garden and looks very proud of himself.',
      ],
      [
        'Tylko *dół* kurtki jest mokry, reszta sucha, więc parasol się sprawdził.',
        'Мокрый только низ куртки, остальное сухое – значит, зонт не подвёл.',
        'Only the bottom of my jacket is wet and the rest is dry, so the umbrella did its job.',
      ],
    ],
    [
      ['z góry na *dół*', 'сверху вниз', 'from top to bottom'],
      ['góra i *dół*', 'верх и низ', 'top and bottom'],
    ],
    ['«Вниз» – na dół, «внизу» – na dole.', 'Na dół is movement downwards, na dole is position.']
  ),
  linia: page(
    [
      'Kreska, trasa autobusu czy tramwaju, przewoźnik lotniczy albo sylwetka.',
      'Черта, маршрут автобуса или трамвая, авиакомпания, а ещё фигура.',
      'A stroke on paper, a bus or tram route, an airline, or your figure.',
    ],
    [
      ['prosta *linia*', 'прямая линия', 'a straight line'],
      ['autobus *linii* numer dwa', 'автобус второго маршрута', 'a number two bus'],
      ['tanie *linie* lotnicze', 'дешёвые авиакомпании', 'budget airlines'],
      ['dbać o *linię*', 'следить за фигурой', 'to watch your figure'],
      ['zeszyt w *linie*', 'тетрадь в линейку', 'a lined exercise book'],
    ],
    [
      [
        'Nasza *linia* tramwajowa jest w remoncie, więc jeździmy autobusem zastępczym.',
        'Нашу трамвайную линию ремонтируют, так что вместо трамвая ездим на автобусе.',
        'Our tram line is being repaired, so we take a replacement bus.',
      ],
      [
        'Proszę podpisać się na *linii* pod datą.',
        'Распишитесь, пожалуйста, на черте под датой.',
        'Please sign on the line below the date.',
      ],
      [
        'Te *linie* lotnicze każą płacić nawet za plecak.',
        'Эта авиакомпания берёт деньги даже за рюкзак.',
        'This airline charges even for a backpack.',
      ],
    ],
    [
      ['*linie* lotnicze', 'авиакомпания', 'an airline'],
      ['w prostej *linii*', 'по прямой', 'as the crow flies'],
    ],
    [
      '«Авиакомпания» – linie lotnicze, обычно во множественном: tanie linie lotnicze.',
      'An airline is usually linie lotnicze, in the plural.',
    ]
  ),
  serio: page(
    [
      'Potoczne „naprawdę”, bez żartów. Używa się go w rozmowie ze znajomymi.',
      'Разговорное «серьёзно, без шуток». Так говорят со своими.',
      'A casual “for real”, no joking. Used among friends.',
    ],
    [
      ['*serio*?', 'серьёзно?', 'really?'],
      ['mówię *serio*', 'я серьёзно', 'I’m serious'],
      ['na *serio*', 'всерьёз', 'in earnest'],
      ['nie bierz tego na *serio*', 'не принимай это всерьёз', 'don’t take it seriously'],
      ['*serio* mi się nie chce', 'мне правда неохота', 'I honestly can’t be bothered'],
    ],
    [
      [
        'Nie śmiej się, ja *serio* chcę zapisać się na balet.',
        'Не смейся, я правда хочу записаться на балет.',
        'Don’t laugh, I really do want to sign up for ballet.',
      ],
      [
        'Karolina pyta na antenie, czy ktoś *serio* lubi poniedziałki.',
        'Каролина спрашивает в эфире, неужели кто-то правда любит понедельники.',
        'Karolina asks on air whether anybody seriously likes Mondays.',
      ],
      [
        'Czas na *serio* pomyśleć o urlopie, zanim wszystkie terminy znikną.',
        'Пора всерьёз подумать об отпуске, пока не разобрали все даты.',
        'Time to think seriously about a holiday before all the dates are gone.',
      ],
    ],
    [
      ['brać na *serio*', 'принимать всерьёз', 'to take seriously'],
      ['tak na *serio*', 'а если серьёзно', 'but seriously'],
    ],
    [
      'В официальном письме serio не к месту: пиши poważnie или naprawdę.',
      'Serio is colloquial; in formal writing use poważnie.',
    ]
  ),
  fajny: page(
    [
      'Potoczne słowo na coś, co się podoba: miłe, ciekawe, dobre.',
      'Разговорное слово для всего, что нравится: приятного, интересного, хорошего.',
      'A casual word for anything you like: pleasant, fun, good.',
    ],
    [
      ['*fajny* pomysł', 'классная идея', 'a cool idea'],
      ['*fajna* dziewczyna', 'славная девушка', 'a nice girl'],
      ['ale *fajni* ludzie', 'какие приятные люди', 'what nice people'],
      ['*fajne* miejsce', 'классное место', 'a cool place'],
      ['*fajniejszy* niż myślałem', 'лучше, чем я ожидал', 'better than I expected'],
    ],
    [
      [
        'W nowej pracy mam *fajny* zespół i ekspres, który działa.',
        'На новой работе у меня классная команда и кофемашина, которая работает.',
        'At my new job I have a great team and a coffee machine that works.',
      ],
      [
        'Poleć mi jakiś *fajny* serial na wieczór.',
        'Посоветуй какой-нибудь хороший сериал на вечер.',
        'Recommend me a good series for this evening.',
      ],
      [
        'Dzieci mówią, że muzeum było *fajne*, bo można było zjeść frytki.',
        'Дети говорят, что музей был отличный, потому что там можно было поесть картошки фри.',
        'The children say the museum was great because you could have chips there.',
      ],
    ],
    [
      ['*fajna* sprawa', 'классная штука', 'a great thing'],
      ['*fajny* klimat', 'приятная атмосфера', 'a nice atmosphere'],
    ]
  ),
  nagroda: page(
    [
      'To, co dostajesz za wygraną albo za coś dobrego.',
      'То, что получаешь за победу или хороший поступок.',
      'What you get for winning or for doing something well.',
    ],
    [
      ['dostać *nagrodę*', 'получить приз', 'to get a prize'],
      [
        'pierwsza *nagroda* w konkursie',
        'первый приз на конкурсе',
        'first prize in the competition',
      ],
      ['w *nagrodę*', 'в награду', 'as a reward'],
      ['rozdanie *nagród*', 'вручение наград', 'the prize-giving'],
      ['cieszyć się z *nagrody*', 'радоваться награде', 'to be pleased with a prize'],
    ],
    [
      [
        'W *nagrodę* za cierpliwość w przychodni kupiłam sobie lody.',
        'В награду за терпение в поликлинике я купила себе мороженое.',
        'As a reward for my patience at the clinic I bought myself an ice cream.',
      ],
      [
        'Sernik Szarlotki dostał *nagrodę* publiczności, bo publiczność zjadła go całego.',
        'Чизкейк Шарлотки получил приз зрительских симпатий: зрители съели его целиком.',
        'Szarlotka’s cheesecake won the audience prize, since the audience ate all of it.',
      ],
      [
        'Znalazcę psa czeka *nagroda* pieniężna.',
        'Нашедшего собаку ждёт денежное вознаграждение.',
        'There is a cash reward for whoever finds the dog.',
      ],
    ],
    [
      ['wręczyć *nagrodę*', 'вручить приз', 'to present a prize'],
      ['*nagroda* pocieszenia', 'утешительный приз', 'a consolation prize'],
    ],
    [
      'Премия литературная или Нобелевская – nagroda, а премия к зарплате – обычно premia.',
      'A bonus at work is usually premia; nagroda is a prize or a reward.',
    ]
  ),
  łóżko: page(
    [
      'Mebel, na którym się śpi.',
      'Мебель, на которой спят.',
      'The piece of furniture you sleep on.',
    ],
    [
      ['iść do *łóżka*', 'лечь спать', 'to go to bed'],
      ['leżeć w *łóżku*', 'лежать в постели', 'to lie in bed'],
      ['pościelić *łóżko*', 'застелить кровать', 'to make the bed'],
      ['pod *łóżkiem*', 'под кроватью', 'under the bed'],
      ['pokój z dwoma *łóżkami*', 'комната с двумя кроватями', 'a room with two beds'],
    ],
    [
      [
        'Kot śpi na środku *łóżka*, a ja na samym brzeżku.',
        'Кот спит посередине кровати, а я на самом краешке.',
        'The cat sleeps in the middle of the bed and I on the very edge.',
      ],
      [
        'Czy w pokoju można dostawić *łóżko* dla dziecka?',
        'Можно ли поставить в номере дополнительную кровать для ребёнка?',
        'Can an extra bed for a child be put in the room?',
      ],
      [
        'Pan Rudek w sobotę wstaje z *łóżka* tylko po to, żeby zmienić je na kanapę.',
        'В субботу Рудек встаёт с кровати лишь затем, чтобы сменить её на диван.',
        'On Saturday Rudek gets out of bed only to swap it for the sofa.',
      ],
    ],
    [
      ['*łóżko* piętrowe', 'двухъярусная кровать', 'a bunk bed'],
      ['*łóżko* małżeńskie', 'двуспальная кровать', 'a double bed'],
    ]
  ),
  żołnierz: page(
    [
      'Człowiek, który służy w wojsku.',
      'Человек, который служит в армии.',
      'A person who serves in the army.',
    ],
    [
      ['być *żołnierzem*', 'быть солдатом', 'to be a soldier'],
      [
        'grób nieznanego *żołnierza*',
        'могила неизвестного солдата',
        'the tomb of the unknown soldier',
      ],
      ['*żołnierze* na paradzie', 'солдаты на параде', 'soldiers on parade'],
      ['list do *żołnierza*', 'письмо солдату', 'a letter to a soldier'],
      ['mundury *żołnierzy*', 'форма солдат', 'the soldiers’ uniforms'],
    ],
    [
      [
        'Mój dziadek był *żołnierzem* i do końca życia ścielił łóżko w kant.',
        'Мой дед был солдатом и до конца жизни заправлял кровать по линеечке.',
        'My grandfather was a soldier and made his bed with sharp corners all his life.',
      ],
      [
        '*Żołnierze* pomagali mieszkańcom podczas powodzi.',
        'Солдаты помогали жителям во время наводнения.',
        'Soldiers helped the residents during the flood.',
      ],
      [
        'Dzieci ustawiły ołowianych *żołnierzy* na parapecie.',
        'Дети расставили оловянных солдатиков на подоконнике.',
        'The children lined up tin soldiers on the windowsill.',
      ],
    ],
    [
      ['*żołnierz* zawodowy', 'профессиональный военный', 'a career soldier'],
      ['ołowiany *żołnierz*', 'оловянный солдатик', 'a tin soldier'],
    ],
    [
      '«Пять солдат» – pięciu żołnierzy. Рядовой по званию – szeregowy, а sołdat – пренебрежительное слово.',
      'A private is szeregowy. “Five soldiers” is pięciu żołnierzy.',
    ]
  ),
  amerykański: page(
    [
      'Taki, który pochodzi z Ameryki, najczęściej ze Stanów Zjednoczonych.',
      'Из Америки, чаще всего из США.',
      'From America, usually meaning the United States.',
    ],
    [
      ['*amerykański* film', 'американский фильм', 'an American film'],
      ['*amerykańska* wiza', 'американская виза', 'an American visa'],
      ['*amerykańskie* seriale', 'американские сериалы', 'American TV series'],
      ['na *amerykańskim* lotnisku', 'в американском аэропорту', 'at an American airport'],
      [
        'studenci z *amerykańskich* uczelni',
        'студенты из американских вузов',
        'students from American universities',
      ],
    ],
    [
      [
        'W *amerykańskich* filmach każdy znajduje miejsce do parkowania pod samymi drzwiami.',
        'В американских фильмах каждый находит место для парковки прямо у дверей.',
        'In American films everybody finds a parking space right by the door.',
      ],
      [
        'Czy to wtyczka *amerykańska*? Nie pasuje do naszego gniazdka.',
        'Это американская вилка? Она не подходит к нашей розетке.',
        'Is this an American plug? It doesn’t fit our socket.',
      ],
      [
        'Profesor prowadził wykłady na *amerykańskim* uniwersytecie i do dziś tęskni za kubkiem.',
        'Профессор читал лекции в американском университете и до сих пор скучает по той кружке.',
        'The professor lectured at an American university and still misses the mug.',
      ],
    ],
    [
      ['*amerykański* sen', 'американская мечта', 'the American dream'],
      ['*amerykańskie* obywatelstwo', 'американское гражданство', 'American citizenship'],
    ],
    [
      'Американец по-польски с большой буквы: Amerykanin. А прилагательное с маленькой: amerykański film.',
      'The adjective has a small letter: amerykański film. The noun Amerykanin has a capital.',
    ]
  ),
  bank: page(
    [
      'Firma, która przechowuje pieniądze, daje konta, karty i kredyty.',
      'Учреждение, которое хранит деньги, выдаёт карты, открывает счета и даёт кредиты.',
      'A business that keeps money and offers accounts, cards and loans.',
    ],
    [
      ['iść do *banku*', 'пойти в банк', 'to go to the bank'],
      ['konto w *banku*', 'счёт в банке', 'a bank account'],
      ['pożyczyć z *banku*', 'взять в долг у банка', 'to borrow from a bank'],
      ['porównać *banki*', 'сравнить банки', 'to compare banks'],
      ['parking za *bankiem*', 'парковка за банком', 'the car park behind the bank'],
      ['oferty *banków*', 'предложения банков', 'what the banks offer'],
    ],
    [
      [
        'Jeśli ktoś z *banku* prosi przez telefon o hasło, to nie jest ktoś z banku.',
        'Если «из банка» по телефону просят пароль, это не из банка.',
        'If somebody from the bank asks for your password on the phone, they aren’t from the bank.',
      ],
      [
        '*Bank* zablokował mi kartę akurat przy kasie z pełnym wózkiem.',
        'Банк заблокировал мне карту прямо на кассе, при полной тележке.',
        'The bank blocked my card right at the till with a full trolley.',
      ],
      [
        'Teodor ma konta w trzech *bankach* i jedną tabelę, żeby je ogarnąć.',
        'У Теодора счета в трёх банках и одна таблица, чтобы в них не запутаться.',
        'Teodor has accounts in three banks and one spreadsheet to keep track of them.',
      ],
    ],
    [
      ['*bank* internetowy', 'интернет-банк', 'an online bank'],
      ['mam to jak w *banku*', 'это железно, будь уверен', 'you can bank on it'],
    ]
  ),
  sen: page(
    [
      'Odpoczynek z zamkniętymi oczami albo to, co wtedy widzisz.',
      'Отдых с закрытыми глазами или то, что в это время видишь.',
      'Rest with your eyes closed, or what you see while having it.',
    ],
    [
      ['mieć dziwny *sen*', 'видеть странный сон', 'to have a strange dream'],
      ['za mało *snu*', 'мало сна', 'too little sleep'],
      ['we *śnie*', 'во сне', 'in your sleep'],
      ['kłaść się przed *snem* z książką', 'ложиться перед сном с книгой', 'to take a book to bed'],
      ['opowiadać swoje *sny*', 'пересказывать свои сны', 'to tell your dreams'],
    ],
    [
      [
        'Pan Rudek mówi przez *sen*, najczęściej prosi o ciszę.',
        'Рудек разговаривает во сне, чаще всего просит тишины.',
        'Rudek talks in his sleep, mostly asking for quiet.',
      ],
      [
        'Lekarz radzi nie patrzeć w telefon przed *snem*.',
        'Врач советует не смотреть в телефон перед сном.',
        'The doctor advises against looking at your phone before sleep.',
      ],
      [
        'Po tygodniu z niemowlakiem marzę tylko o ośmiu godzinach *snu*.',
        'После недели с младенцем я мечтаю лишь о восьми часах сна.',
        'After a week with a baby all I dream of is eight hours’ sleep.',
      ],
    ],
    [
      ['kolorowych *snów*!', 'сладких снов!', 'sweet dreams!'],
      ['zapaść w *sen*', 'погрузиться в сон', 'to fall asleep'],
    ],
    [
      '«Мне приснилось» – śniło mi się или miałem sen. Мечта – marzenie, а не sen.',
      'A wish for the future is marzenie; sen is what you see asleep.',
    ]
  ),
  bezpieczny: page(
    [
      'Taki, przy którym nic złego się nie stanie, albo ktoś, komu nic nie grozi.',
      'Тот, что не причинит вреда, или тот, кому ничего не угрожает.',
      'Something that won’t hurt you, or somebody who is in no danger.',
    ],
    [
      ['*bezpieczne* miejsce', 'безопасное место', 'a safe place'],
      ['czuć się *bezpiecznym*', 'чувствовать себя в безопасности', 'to feel safe'],
      ['*bezpieczna* odległość', 'безопасное расстояние', 'a safe distance'],
      ['*bezpieczniejszy* wariant', 'более безопасный вариант', 'a safer option'],
      [
        'trzymać w *bezpiecznej* kryjówce',
        'держать в надёжном тайнике',
        'to keep in a safe hiding place',
      ],
    ],
    [
      [
        'Schowałem paszporty w tak *bezpiecznym* miejscu, że teraz sam ich nie znajdę.',
        'Я спрятал паспорта в такое надёжное место, что теперь и мне их не найти.',
        'I put the passports somewhere so safe that now even I can’t find them.',
      ],
      [
        'Czy to jest *bezpieczne* dla małych dzieci?',
        'Это безопасно для маленьких детей?',
        'Is this safe for small children?',
      ],
      [
        'Teodor uważa, że *bezpieczny* jest tylko ten kabel, który sam podłączył.',
        'Теодор считает, что безопасен только тот кабель, который он подключил сам.',
        'Teodor reckons only a cable he has connected himself is safe.',
      ],
    ],
    [
      ['*bezpieczny* dla zdrowia', 'безвредный для здоровья', 'not harmful to health'],
      ['w *bezpiecznej* odległości', 'на безопасном расстоянии', 'at a safe distance'],
    ],
    [
      'Наречие – bezpiecznie: jedź bezpiecznie. А «в безопасности» о человеке – bezpieczny: tu jesteś bezpieczny.',
      'The adverb is bezpiecznie: jedź bezpiecznie means “drive safely”.',
    ]
  ),
  ciężki: page(
    [
      'Taki, co dużo waży, albo taki, z którym trudno sobie poradzić.',
      'Тот, что много весит, или тот, с которым непросто справиться.',
      'Something that weighs a lot, or is difficult to cope with.',
    ],
    [
      ['*ciężki* plecak', 'тяжёлый рюкзак', 'a heavy backpack'],
      ['*ciężka* praca', 'тяжёлая работа', 'hard work'],
      ['po *ciężkim* dniu', 'после тяжёлого дня', 'after a hard day'],
      ['w *ciężkich* czasach', 'в трудные времена', 'in hard times'],
      ['*cięższy* niż wczoraj', 'тяжелее, чем вчера', 'heavier than yesterday'],
    ],
    [
      [
        'Po *ciężkim* tygodniu należy mi się kąpiel i zero pytań.',
        'После тяжёлой недели мне положены ванна и никаких вопросов.',
        'After a hard week I’m owed a bath and no questions.',
      ],
      [
        '*Ciężkie* zakupy zaniesiemy na górę razem.',
        'Тяжёлые сумки мы занесём наверх вместе.',
        'We’ll carry the heavy shopping upstairs together.',
      ],
      [
        'Bociana taszczy *ciężki* kufer z kostiumami i twierdzi, że to same drobiazgi.',
        'Бочана тащит тяжёлый сундук с костюмами и утверждает, что там одни мелочи.',
        'Bociana is lugging a heavy trunk of costumes and insists it’s only a few odds and ends.',
      ],
    ],
    [
      ['*ciężki* orzech do zgryzienia', 'крепкий орешек', 'a hard nut to crack'],
      ['*ciężka* choroba', 'тяжёлая болезнь', 'a serious illness'],
    ]
  ),
  statek: page(
    [
      'Duży pojazd, który pływa po morzu albo rzece.',
      'Большое судно, которое ходит по морю или реке.',
      'A large vessel that sails the sea or a river.',
    ],
    [
      ['płynąć *statkiem*', 'плыть на корабле', 'to go by ship'],
      ['wsiąść na *statek*', 'сесть на теплоход', 'to board a ship'],
      ['kapitan *statku*', 'капитан корабля', 'the ship’s captain'],
      ['na *statku*', 'на борту', 'on board'],
      ['*statki* w porcie', 'корабли в порту', 'ships in the harbour'],
    ],
    [
      [
        'Na *statku* tak bujało, że podziękowałam za obiad.',
        'На корабле так качало, что от обеда я отказалась.',
        'The ship rocked so much that I said no thank you to lunch.',
      ],
      [
        'Czy jutro popłyniemy *statkiem* na Hel?',
        'Поплывём завтра на теплоходе на Хель?',
        'Shall we take the boat to Hel tomorrow?',
      ],
      [
        'Profesor zbudował model *statku* i nie pozwala nikomu na niego chuchnąć.',
        'Профессор собрал модель корабля и никому не даёт на неё даже дохнуть.',
        'The professor has built a model ship and won’t let anyone so much as breathe on it.',
      ],
    ],
    [
      ['*statek* pasażerski', 'пассажирское судно', 'a passenger ship'],
      ['*statek* kosmiczny', 'космический корабль', 'a spaceship'],
    ],
    [
      'Военный корабль – okręt, а гражданский – statek. Игра «морской бой» – gra w statki.',
      'A warship is okręt; statek is a civilian ship. The game of battleships is gra w statki.',
    ]
  ),
  ludzki: page(
    [
      'Związany z człowiekiem, a o kimś: życzliwy i wyrozumiały.',
      'Относящийся к человеку, а про кого-то – добрый и понимающий.',
      'Belonging to people; of a person, kind and understanding.',
    ],
    [
      ['*ludzkie* ciało', 'человеческое тело', 'the human body'],
      ['*ludzka* natura', 'человеческая природа', 'human nature'],
      ['mówić *ludzkim* głosem', 'говорить человеческим голосом', 'to talk in a human voice'],
      [
        '*ludzkie* podejście do klienta',
        'человеческое отношение к клиенту',
        'treating a customer like a person',
      ],
      ['to przekracza *ludzkie* siły', 'это выше человеческих сил', 'that’s beyond human strength'],
    ],
    [
      [
        'Nasz szef ma *ludzkie* podejście i pozwala mi wyjść wcześniej po dziecko.',
        'Наш начальник относится по-человечески и отпускает меня пораньше забрать ребёнка.',
        'Our boss is humane and lets me leave early to pick up my child.',
      ],
      [
        'Każdy popełnia błędy, to całkiem *ludzka* rzecz.',
        'Все ошибаются, это вполне по-человечески.',
        'Everybody makes mistakes, it’s only human.',
      ],
      [
        'Profesor bada *ludzką* pamięć i nie pamięta, gdzie zostawił notatki.',
        'Профессор изучает человеческую память и не помнит, где оставил заметки.',
        'The professor studies human memory and can’t remember where he left his notes.',
      ],
    ],
    [
      ['*ludzka* twarz', 'человеческое лицо', 'a human face'],
      ['istota *ludzka*', 'человеческое существо', 'a human being'],
    ],
    [
      '«Поговорить по-человечески» – porozmawiać po ludzku, раздельно и без дефиса.',
      '“To talk like decent people” is porozmawiać po ludzku, two words.',
    ]
  ),
};
