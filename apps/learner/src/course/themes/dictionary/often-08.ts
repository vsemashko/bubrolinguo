import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  choroba: page(
    [
      'Coś, przez co źle się czujesz i często idziesz do lekarza.',
      'Когда здоровье не в порядке и приходится лечиться.',
      'Something wrong with your health that often needs a doctor.',
    ],
    [
      ['ciężka *choroba*', 'тяжёлая болезнь', 'a serious illness'],
      ['objawy *choroby*', 'симптомы болезни', 'the symptoms of the disease'],
      ['mam *chorobę* morską', 'меня укачивает на море', 'I get seasick'],
      [
        'szczepienie chroni przed *chorobami*',
        'прививка защищает от болезней',
        'a vaccine protects against diseases',
      ],
    ],
    [
      [
        'Po długiej *chorobie* nasza nauczycielka wróciła do szkoły.',
        'После долгой болезни наша учительница вернулась в школу.',
        'Our teacher is back at school after a long illness.',
      ],
      [
        'Proszę wymienić wszystkie przebyte *choroby*.',
        'Перечислите, пожалуйста, все перенесённые болезни.',
        'Please list all the illnesses you have had.',
      ],
      [
        'Na *chorobę* lokomocyjną pomaga mi miejsce z przodu i patrzenie w dal.',
        'От укачивания мне помогает сесть впереди и смотреть вдаль.',
        'For travel sickness, it helps me to sit at the front and look into the distance.',
      ],
    ],
    [
      ['*choroba* lokomocyjna', 'укачивание в транспорте', 'travel sickness'],
      ['zwolnienie z powodu *choroby*', 'больничный по болезни', 'sick leave'],
    ],
    [
      '«Я болею» – jestem chory или choruję, не boleję. «Болеть чем-то» – chorować na и винительный: choruje na grypę.',
      '“I’m ill” is jestem chory or choruję. The illness takes na with the accusative: choruje na grypę.',
    ]
  ),
  były: page(
    [
      'Ktoś, kto kiedyś kimś był, a teraz już nie jest.',
      'Тот, кто раньше кем-то был, а теперь уже нет.',
      'Somebody who used to be something and isn’t any more.',
    ],
    [
      ['mój *były* chłopak', 'мой бывший парень', 'my ex-boyfriend'],
      ['*była* dyrektorka szkoły', 'бывшая директриса школы', 'the school’s former head'],
      ['spotkanie *byłych* uczniów', 'встреча бывших учеников', 'a reunion of former pupils'],
      [
        'pracuję z *byłym* nauczycielem',
        'я работаю с бывшим учителем',
        'I work with a former teacher',
      ],
    ],
    [
      [
        'Nasz *były* kierownik hoduje teraz pszczoły i mówi, że wreszcie ktoś go słucha.',
        'Наш бывший начальник теперь разводит пчёл и говорит, что наконец кто-то его слушается.',
        'Our former manager keeps bees now and says somebody listens to him at last.',
      ],
      [
        'W *byłej* fabryce jest dziś centrum handlowe.',
        'В здании бывшей фабрики теперь торговый центр.',
        'The former factory is now a shopping centre.',
      ],
      [
        '*Byli* lokatorzy zostawili w szafie narty i jeden but narciarski.',
        'Бывшие жильцы оставили в шкафу лыжи и один лыжный ботинок.',
        'The former tenants left a pair of skis and one ski boot in the wardrobe.',
      ],
    ],
    [
      ['*były* mąż', 'бывший муж', 'an ex-husband'],
      ['*byli* pracownicy', 'бывшие сотрудники', 'former employees'],
    ],
    [
      'Byli, były – это ещё и глагол «были»: one były w domu. А подержанная вещь, «б/у», – używana, а не była.',
      'Byli and były are also the verb “were”: one były w domu. A second-hand thing is używana, not była.',
    ]
  ),
  nazwa: page(
    [
      'Słowo, którym nazywamy rzecz, ulicę albo firmę. Człowiek ma imię.',
      'Слово, которым называют вещь, улицу или фирму. У человека – имя.',
      'The word a thing, a street or a firm is called by. A person has an imię.',
    ],
    [
      ['*nazwa* firmy', 'название фирмы', 'the name of the company'],
      [
        'nie pamiętam *nazwy* leku',
        'не помню название лекарства',
        'I can’t remember the name of the medicine',
      ],
      [
        'stacja o dziwnej *nazwie*',
        'станция со странным названием',
        'a station with a strange name',
      ],
      ['zmienili *nazwę* sklepu', 'магазин переименовали', 'they’ve renamed the shop'],
      ['nie znam tych *nazw*', 'я не знаю этих названий', 'I don’t know these names'],
    ],
    [
      [
        'Proszę wpisać w formularzu pełną *nazwę* banku.',
        'Впишите в бланк полное название банка.',
        'Please write the full name of the bank on the form.',
      ],
      [
        'Kawiarnia ma nową *nazwę*, ale krzesła chwieją się po staremu.',
        'У кафе новое название, но стулья шатаются по-старому.',
        'The café has a new name, but the chairs wobble as before.',
      ],
      [
        'Teodor zna *nazwy* wszystkich stacji między Warszawą a Gdańskiem.',
        'Теодор знает названия всех станций между Варшавой и Гданьском.',
        'Teodor knows the names of all the stations between Warsaw and Gdańsk.',
      ],
    ],
    [
      ['*nazwa* użytkownika', 'имя пользователя', 'a user name'],
      ['jak sama *nazwa* wskazuje', 'как видно из названия', 'as the name suggests'],
    ],
    [
      'Имя человека – imię, фамилия – nazwisko, а nazwa – только у вещей, мест и организаций.',
      'For a person say imię or nazwisko; nazwa is for things, places and organisations.',
    ]
  ),
  podjąć: page(
    [
      'Zdecydować się i zacząć działać: podejmujemy decyzję, próbę, pracę.',
      'Когда решаются на важное: принимают решение, делают попытку, берутся за работу.',
      'To commit to something: make a decision, make an attempt, take up a job.',
    ],
    [
      ['*podjąć* decyzję', 'принять решение', 'to make a decision'],
      ['*podejmę* próbę', 'сделаю попытку', 'I’ll make an attempt'],
      ['*podjęli* działania', 'они приняли меры', 'they took action'],
      ['*podejmuje* ryzyko', 'он идёт на риск', 'he takes a risk'],
      ['*podjąć* pracę', 'устроиться на работу', 'to take up a job'],
    ],
    [
      [
        'Takich decyzji nie *podejmuję* przed pierwszą kawą.',
        'Такие решения я до первого кофе не принимаю.',
        'I don’t make decisions like that before my first coffee.',
      ],
      [
        'Po studiach Karolina *podjęła* pracę w radiu.',
        'После учёбы Каролина устроилась работать на радио.',
        'After university Karolina took a job at the radio.',
      ],
      [
        'Rada osiedla *podejmie* decyzję o parkingu w przyszłym tygodniu.',
        'Совет микрорайона примет решение о парковке на следующей неделе.',
        'The estate council will decide about the car park next week.',
      ],
    ],
    [
      ['*podjąć* wyzwanie', 'принять вызов', 'to take up a challenge'],
      ['*podjąć* temat', 'подхватить тему', 'to take up a subject'],
    ],
    [
      'Принять решение – podjąć decyzję, а не przyjąć. Przyjąć decyzję – это согласиться с чужой.',
      'You make a decision with podjąć; przyjąć decyzję means to accept somebody else’s.',
    ]
  ),
  dawno: page(
    [
      'Dużo wcześniej niż teraz, a w zdaniu z „nie” także: przez długi czas.',
      'Много времени назад, а с отрицанием – долгое время.',
      'A long time back or, with a negative, for a long time now.',
    ],
    [
      ['to było *dawno* temu', 'это было давно', 'that was long ago'],
      ['*dawno* cię nie widziałem', 'давно тебя не видел', 'I haven’t seen you for ages'],
      ['już *dawno* po obiedzie', 'обед уже давно прошёл', 'lunch is long over'],
      [
        '*dawno* temu, w małej wsi',
        'давным-давно, в одной деревушке',
        'long ago, in a little village',
      ],
      ['jak *dawno* to było?', 'как давно это было?', 'how long ago was that?'],
    ],
    [
      [
        'Ten jogurt *dawno* powinien był opuścić lodówkę.',
        'Этому йогурту давно пора было покинуть холодильник.',
        'That yoghurt should have left the fridge long ago.',
      ],
      [
        'Pociąg do Krakowa już *dawno* odjechał.',
        'Поезд на Краков уже давно ушёл.',
        'The train to Kraków left ages ago.',
      ],
      [
        'Profesor *dawno* skończył wykład, ale jeszcze o tym nie wie.',
        'Профессор давно закончил лекцию, но ещё об этом не знает.',
        'The professor finished his lecture long ago but doesn’t know it yet.',
      ],
    ],
    [
      ['od *dawna*', 'с давних пор, давно', 'for a long time'],
      ['nie tak *dawno*', 'не так давно', 'not so long ago'],
    ],
    [
      'Если действие ещё длится, нужно od dawna: «я давно здесь живу» – mieszkam tu od dawna, а не dawno.',
      'For something still going on say od dawna: mieszkam tu od dawna, “I have lived here for a long time”, not dawno.',
    ]
  ),
  traktować: page(
    [
      'Zachowywać się wobec kogoś albo czegoś w jakiś sposób.',
      'Вести себя с кем-то или с чем-то определённым образом.',
      'To behave towards somebody or something in a certain way.',
    ],
    [
      [
        '*traktuje* mnie jak dziecko',
        'обращается со мной как с ребёнком',
        'treats me like a child',
      ],
      ['*traktuję* to poważnie', 'я отношусь к этому серьёзно', 'I take it seriously'],
      ['źle go *potraktowali*', 'с ним плохо обошлись', 'they treated him badly'],
      ['*potraktuj* to jako żart', 'считай это шуткой', 'take it as a joke'],
    ],
    [
      [
        'W urzędzie *potraktowali* mnie tak miło, że aż się zaniepokoiłem.',
        'В учреждении со мной обошлись так мило, что я даже забеспокоился.',
        'They were so nice to me at the office that I got worried.',
      ],
      [
        'Teodor *traktuje* instrukcję pralki jak dobrą powieść.',
        'Теодор читает инструкцию к стиральной машине как хороший роман.',
        'Teodor treats the washing machine manual like a good novel.',
      ],
      [
        'Proszę *potraktować* ten mail jako przypomnienie o płatności.',
        'Считайте, пожалуйста, это письмо напоминанием об оплате.',
        'Please treat this email as a payment reminder.',
      ],
    ],
    [
      ['*traktować* kogoś z góry', 'смотреть свысока', 'to look down on somebody'],
      ['*traktować* serio', 'принимать всерьёз', 'to take seriously'],
    ],
    [
      '«Относиться к кому-то как к ребёнку» – traktować kogoś jak dziecko: винительный, без «к».',
      'No preposition before the person: traktować kogoś jak dziecko.',
    ]
  ),
  wśród: page(
    [
      'W grupie ludzi albo rzeczy, między nimi.',
      'В окружении многих людей или вещей, в их числе.',
      'Surrounded by many people or things, or one of a group.',
    ],
    [
      ['*wśród* drzew', 'среди деревьев', 'among the trees'],
      ['*wśród* znajomych', 'среди знакомых', 'among friends'],
      ['popularny *wśród* studentów', 'популярный среди студентов', 'popular with students'],
      ['*wśród* nich jest lekarz', 'среди них есть врач', 'one of them is a doctor'],
      ['*wśród* nocnej ciszy', 'в ночной тиши', 'in the still of the night'],
    ],
    [
      [
        'Domek stoi *wśród* pól, a do sklepu jedzie się rowerem.',
        'Домик стоит среди полей, а в магазин ездят на велосипеде.',
        'The cottage stands among fields, and you cycle to the shop.',
      ],
      [
        '*Wśród* zgłoszeń na konkurs był jeden przepis na zupę z samej wody.',
        'Среди заявок на конкурс был один рецепт супа из одной воды.',
        'Among the competition entries was a recipe for soup made of nothing but water.',
      ],
      [
        'Ta aplikacja jest bardzo popularna *wśród* kierowców.',
        'Это приложение очень популярно у водителей.',
        'This app is very popular with drivers.',
      ],
    ],
    [
      ['*wśród* przyjaciół', 'в кругу друзей', 'among friends'],
      ['*wśród* ludzi', 'среди людей', 'among people'],
    ]
  ),
  dzieciak: page(
    [
      'Potocznie o dziecku, ciepło albo z lekkim westchnieniem.',
      'Разговорное слово о ребёнке: с теплом или с лёгким вздохом.',
      'A casual word for a child, said fondly or with a small sigh.',
    ],
    [
      ['fajny *dzieciak*', 'славный мальчишка', 'a nice kid'],
      ['nie bądź *dzieciakiem*', 'не будь ребёнком', 'don’t be childish'],
      [
        'odbieram *dzieciaki* ze szkoły',
        'забираю детей из школы',
        'I pick the kids up from school',
      ],
      ['pełno *dzieciaków*', 'полно ребятни', 'lots of kids'],
      ['kup *dzieciakom* lody', 'купи ребятам мороженое', 'get the kids some ice cream'],
    ],
    [
      [
        'Zabieramy *dzieciaki* na weekend do babci.',
        'Мы везём детей на выходные к бабушке.',
        'We’re taking the kids to their gran’s for the weekend.',
      ],
      [
        'Ten *dzieciak* od sąsiadów umie naprawić mój telefon w minutę.',
        'Соседский пацан чинит мой телефон за минуту.',
        'The neighbours’ kid can fix my phone in a minute.',
      ],
      [
        'Dzejson przy strzyżeniu *dzieciaków* opowiada bajki, żeby się nie wierciły na fotelu.',
        'Когда Джейсон стрижёт детей, он рассказывает сказки, чтобы они не вертелись.',
        'When Dzejson cuts children’s hair, he tells stories so they don’t wriggle.',
      ],
    ],
    [
      ['*dzieciaki* z podwórka', 'дворовая ребятня', 'the kids from the yard'],
      ['zachowywać się jak *dzieciak*', 'вести себя как маленький', 'to act like a child'],
    ]
  ),
  zwierzę: page(
    [
      'Pies, koń, żaba: wszystko, co żyje i się rusza, a nie jest rośliną ani człowiekiem.',
      'Всё живое, что двигается и при этом не растение и не человек.',
      'A living creature that moves and is neither a plant nor a person.',
    ],
    [
      ['dzikie *zwierzę*', 'дикое животное', 'a wild animal'],
      ['karma dla *zwierząt*', 'корм для животных', 'pet food'],
      ['opiekuję się *zwierzętami*', 'я ухаживаю за животными', 'I look after animals'],
      ['boję się tego *zwierzęcia*', 'я боюсь этого животного', 'I’m scared of that animal'],
    ],
    [
      [
        'Czy w tym pensjonacie można mieszkać ze *zwierzętami*?',
        'В этом пансионате можно жить с животными?',
        'Are pets allowed in this guesthouse?',
      ],
      [
        'Uwaga, na tę drogę wieczorem wychodzą z lasu dzikie *zwierzęta*.',
        'Осторожно: вечером на эту дорогу выходят из леса дикие животные.',
        'Careful, wild animals come out of the forest onto this road in the evening.',
      ],
      [
        'Pan Rudek mówi, że nie lubi *zwierząt*, a codziennie karmi wróble na balkonie.',
        'Рудек говорит, что не любит животных, а сам каждый день кормит воробьёв на балконе.',
        'Rudek says he doesn’t like animals, yet he feeds the sparrows on his balcony every day.',
      ],
    ],
    [
      ['*zwierzę* domowe', 'домашнее животное', 'a pet'],
      ['prawa *zwierząt*', 'права животных', 'animal rights'],
    ],
    [
      'Род средний, а основа при склонении растёт: to zwierzę, bez zwierzęcia, dwa zwierzęta, pięć zwierząt.',
      'It is neuter and the stem grows: to zwierzę, bez zwierzęcia, dwa zwierzęta, pięć zwierząt.',
    ]
  ),
  posiadać: page(
    [
      'To samo co „mieć”, ale sztywniej, jak w urzędzie.',
      'То же, что «иметь», только официально, как в документах.',
      'The same as “to have”, only stiffer, as in official papers.',
    ],
    [
      ['*posiadać* prawo jazdy', 'иметь водительские права', 'to hold a driving licence'],
      ['czy *posiada* pani dokument?', 'у вас есть документ?', 'do you have any identification?'],
      ['firma *posiada* trzy magazyny', 'у фирмы три склада', 'the company owns three warehouses'],
      ['nie *posiadali* biletów', 'у них не было билетов', 'they had no tickets'],
      ['nie *posiadam* się z radości', 'я себя не помню от радости', 'I’m beside myself with joy'],
    ],
    [
      [
        'Osoby, które *posiadają* kartę mieszkańca, wchodzą na basen taniej.',
        'Обладатели карты жителя ходят в бассейн дешевле.',
        'People with a resident’s card get into the pool more cheaply.',
      ],
      [
        'Kandydat powinien *posiadać* doświadczenie i cierpliwość do drukarek.',
        'Кандидат должен обладать опытом и терпением в общении с принтерами.',
        'The candidate should have experience and patience with printers.',
      ],
      [
        'Teodor *posiada* osiem identycznych koszul i nazywa to systemem.',
        'У Теодора восемь одинаковых рубашек, и он называет это системой.',
        'Teodor owns eight identical shirts and calls it a system.',
      ],
    ],
    [
      ['*posiadać* majątek', 'владеть имуществом', 'to own property'],
      ['*posiadać* wiedzę', 'обладать знаниями', 'to have knowledge'],
    ],
    [
      'В разговоре говорят mam, не posiadam: posiadam brata звучит смешно, как из протокола.',
      'In everyday talk say mam: posiadam brata sounds like a police report.',
    ]
  ),
  kasa: page(
    [
      'Miejsce w sklepie, gdzie się płaci. A potocznie: pieniądze.',
      'Место в магазине, где платят. А в разговорной речи это ещё и деньги.',
      'The place in a shop where you pay. Informally, also money.',
    ],
    [
      ['kolejka do *kasy*', 'очередь в кассу', 'the queue for the checkout'],
      ['zapłacić w *kasie*', 'заплатить в кассе', 'to pay at the till'],
      ['*kasa* biletowa', 'билетная касса', 'a ticket office'],
      ['nie mam *kasy*', 'у меня нет бабок', 'I’m broke'],
      ['otworzyli drugą *kasę*', 'открыли вторую кассу', 'they’ve opened a second till'],
    ],
    [
      [
        'Zapraszamy do *kasy* numer pięć, obsłużymy państwa bez kolejki.',
        'Приглашаем в кассу номер пять, обслужим без очереди.',
        'Please come to till five, we can serve you without queuing.',
      ],
      [
        '*Kasa* samoobsługowa obraziła się na moje jabłko i wezwała pomoc.',
        'Касса самообслуживания обиделась на моё яблоко и позвала на помощь.',
        'The self-checkout took offence at my apple and called for help.',
      ],
      [
        'Bilety na wieczorny spektakl kupisz w *kasie* teatru.',
        'Билеты на вечерний спектакль можно купить в кассе театра.',
        'You can buy tickets for the evening show at the theatre box office.',
      ],
    ],
    [
      ['*kasa* samoobsługowa', 'касса самообслуживания', 'a self-checkout'],
      ['duża *kasa*', 'большие деньги', 'big money'],
    ],
    [
      'Kasa в смысле денег – разговорное: в банке и в учреждении говорите pieniądze.',
      'Kasa for money is slang; at a bank or an office say pieniądze.',
    ]
  ),
  wersja: page(
    [
      'Jedna z postaci tej samej rzeczy: tekstu, programu, opowieści.',
      'Один из вариантов одной и той же вещи: текста, программы, рассказа.',
      'One of several forms of the same thing: a text, a program, a story.',
    ],
    [
      ['nowa *wersja* aplikacji', 'новая версия приложения', 'a new version of the app'],
      [
        'w tej *wersji* brakuje strony',
        'в этом варианте не хватает страницы',
        'this version is missing a page',
      ],
      ['poproszę *wersję* bez mięsa', 'мне вариант без мяса', 'the meat-free version, please'],
      ['słyszałem różne *wersje*', 'я слышал разные версии', 'I’ve heard different versions'],
    ],
    [
      [
        'Którą *wersję* wypracowania mam oddać: przed poprawkami czy po?',
        'Какой вариант сочинения мне сдать: до исправлений или после?',
        'Which version of the essay should I hand in, before or after the corrections?',
      ],
      [
        'Film oglądaliśmy w *wersji* z napisami.',
        'Мы смотрели фильм с субтитрами.',
        'We watched the subtitled version of the film.',
      ],
      [
        'Mam dwie *wersje* tego, dlaczego się spóźniłem. Proszę wybrać ładniejszą.',
        'У меня две версии, почему я опоздал. Выбирайте ту, что покрасивее.',
        'I have two versions of why I’m late. Please pick the nicer one.',
      ],
    ],
    [
      ['*wersja* robocza', 'черновой вариант', 'a draft'],
      ['pełna *wersja*', 'полная версия', 'the full version'],
    ]
  ),
  podstawa: page(
    [
      'To, na czym coś stoi albo od czego się zaczyna. W liczbie mnogiej: najprostsza wiedza.',
      'То, на чём что-то держится или с чего начинается. А podstawy – это азы.',
      'What something rests on or starts from. In the plural: the basics.',
    ],
    [
      ['*podstawy* gotowania', 'азы готовки', 'cooking basics'],
      ['na *podstawie* umowy', 'на основании договора', 'under the contract'],
      ['*podstawa* lampy', 'подставка лампы', 'the base of the lamp'],
      ['bez żadnej *podstawy*', 'без всякого основания', 'with no grounds at all'],
      ['trzeba zacząć od *podstaw*', 'надо начать с азов', 'we have to start from scratch'],
    ],
    [
      [
        'Film powstał na *podstawie* powieści, której reżyser chyba nie doczytał.',
        'Фильм снят по роману, который режиссёр, похоже, не дочитал.',
        'The film is based on a novel that the director apparently didn’t finish.',
      ],
      [
        'Na kursie poznasz *podstawy* pierwszej pomocy.',
        'На курсе ты освоишь основы первой помощи.',
        'On the course you will learn the basics of first aid.',
      ],
      [
        '*Podstawą* tej zupy jest dobry bulion.',
        'Основа этого супа – хороший бульон.',
        'The basis of this soup is a good stock.',
      ],
    ],
    [
      [
        'mieć *podstawy*, żeby tak myśleć',
        'иметь основания так думать',
        'to have grounds for thinking so',
      ],
      ['*podstawa* prawna', 'правовое основание', 'a legal basis'],
    ],
    [
      '«На основании» и «по мотивам» – na podstawie и родительный: na podstawie umowy, na podstawie książki.',
      '“Based on” is na podstawie plus the genitive: na podstawie książki.',
    ]
  ),
  skarb: page(
    [
      'Coś bardzo cennego, często ukryte. Tak mówi się też czule do bliskiej osoby.',
      'Что-то очень ценное, часто спрятанное. А ещё так ласково зовут близких.',
      'Something very precious, often hidden. Also a loving name for somebody close.',
    ],
    [
      ['szukać *skarbu*', 'искать клад', 'to hunt for treasure'],
      ['taki sąsiad to *skarb*', 'такой сосед – золото', 'a neighbour like that is a gem'],
      ['co się stało, *skarbie*?', 'что случилось, солнышко?', 'what’s the matter, darling?'],
      ['*skarby* w muzeum', 'сокровища в музее', 'the treasures in the museum'],
    ],
    [
      [
        'Nasza pani bibliotekarka to prawdziwy *skarb*, znajdzie każdą książkę.',
        'Наша библиотекарша – настоящее сокровище: найдёт любую книгу.',
        'Our librarian is a real treasure and can find any book.',
      ],
      [
        'Dzieci zakopały w piaskownicy *skarb*, czyli moje klucze.',
        'Дети закопали в песочнице клад, то есть мои ключи.',
        'The children buried treasure in the sandpit, namely my keys.',
      ],
      [
        'Dawniej królewskie *skarby* trzymano na Wawelu.',
        'Когда-то королевские сокровища хранили на Вавеле.',
        'The royal treasures used to be kept at Wawel.',
      ],
    ],
    [
      ['mój ty *skarbie*', 'сокровище ты моё', 'you little treasure'],
      ['ukryty *skarb*', 'спрятанный клад', 'a hidden treasure'],
    ],
    [
      'Налоговая по-польски – urząd skarbowy. Ласковое «солнышко» – skarbie, это звательный падеж.',
      'The tax office is urząd skarbowy; as an endearment you say skarbie.',
    ]
  ),
  publiczny: page(
    [
      'Dostępny dla wszystkich albo opłacany przez państwo lub miasto.',
      'Открытый для всех или существующий на деньги государства и города.',
      'Open to everyone, or paid for by the state or the city.',
    ],
    [
      ['transport *publiczny*', 'общественный транспорт', 'public transport'],
      ['szkoła *publiczna*', 'государственная школа', 'a state school'],
      ['w miejscu *publicznym*', 'в общественном месте', 'in a public place'],
      ['z *publicznych* pieniędzy', 'из бюджетных денег', 'out of public money'],
    ],
    [
      [
        'Do pracy jeżdżę transportem *publicznym* i mam czas na drzemkę.',
        'На работу я езжу общественным транспортом и успеваю подремать.',
        'I go to work by public transport and get time for a nap.',
      ],
      [
        'Nie lubię wystąpień *publicznych*, nawet na zebraniu wspólnoty.',
        'Не люблю выступать на публике, даже на собрании жильцов.',
        'I don’t like public speaking, even at the residents’ meeting.',
      ],
      [
        'Telewizja *publiczna* pokazała ten koncert na żywo.',
        'Общественное телевидение показало этот концерт в прямом эфире.',
        'Public television broadcast the concert live.',
      ],
    ],
    [
      ['sektor *publiczny*', 'государственный сектор', 'the public sector'],
      ['opinia *publiczna*', 'общественное мнение', 'public opinion'],
    ],
    [
      '«Публика» в театре – publiczność или widownia, а publiczny – это прилагательное «общественный».',
      'The audience is publiczność; publiczny is only the adjective.',
    ]
  ),
  angielski: page(
    [
      'Z Anglii albo w języku, którym mówi się w Londynie.',
      'Связанный с Англией или на языке, на котором говорят в Лондоне.',
      'From England, or in the language spoken in London.',
    ],
    [
      ['język *angielski*', 'английский язык', 'the English language'],
      ['uczę się *angielskiego*', 'я учу английский', 'I’m learning English'],
      ['*angielskie* słówka', 'английские слова', 'English words'],
      ['*angielska* herbata z mlekiem', 'английский чай с молоком', 'English tea with milk'],
      ['czy mówisz po *angielsku*?', 'ты говоришь по-английски?', 'do you speak English?'],
    ],
    [
      [
        'W tej pracy potrzebny jest *angielski* na poziomie B2.',
        'Для этой работы нужен английский на уровне B2.',
        'This job needs English at B2 level.',
      ],
      [
        'Czy mają państwo menu w języku *angielskim*?',
        'У вас есть меню на английском?',
        'Do you have a menu in English?',
      ],
      [
        'Dzejson wyszedł po *angielsku*, bez pożegnania. Potem wrócił po kurtkę i pożegnał wszystkich.',
        'Джейсон ушёл по-английски, не прощаясь. Потом вернулся за курткой и попрощался со всеми.',
        'Dzejson took French leave and slipped out without a goodbye. Then he came back for his jacket and said goodbye to everyone.',
      ],
    ],
    [
      ['*angielskie* poczucie humoru', 'английский юмор', 'an English sense of humour'],
      ['*angielska* pogoda', 'английская погода', 'English weather'],
    ],
    [
      '«По-английски» – po angielsku, с u на конце, а не «po angielski». Название языка – с маленькой буквы: angielski.',
      '“In English” is po angielsku, with -u. Languages take a small letter: angielski.',
    ]
  ),
  zabawa: page(
    [
      'Coś, co robi się dla przyjemności. Także wesołe spotkanie z tańcami.',
      'То, что делают ради удовольствия. А ещё это вечеринка с танцами.',
      'Something done just for fun. Also a festive get-together with dancing.',
    ],
    [
      ['*zabawa* w chowanego', 'игра в прятки', 'a game of hide-and-seek'],
      ['plac *zabaw*', 'детская площадка', 'a playground'],
      ['udanej *zabawy*!', 'хорошо повеселиться!', 'have fun!'],
      ['idziemy na *zabawę*', 'мы идём на гулянку', 'we’re going to a dance'],
      ['dla *zabawy*', 'ради забавы', 'for fun'],
    ],
    [
      [
        'W sobotę w remizie jest *zabawa* i nawet pan Rudek prasuje koszulę.',
        'В субботу в пожарном депо танцы, и даже Рудек гладит рубашку.',
        'There’s a dance at the fire station on Saturday, and even Rudek is ironing a shirt.',
      ],
      [
        'Na placu *zabaw* obowiązuje regulamin, którego nie przeczytało żadne dziecko.',
        'На детской площадке действуют правила, которых не читал ни один ребёнок.',
        'The playground has rules that no child has ever read.',
      ],
      [
        'To nie jest *zabawa*, proszę nie dotykać zaworu.',
        'Это не игрушки, не трогайте, пожалуйста, вентиль.',
        'This is not a game, please don’t touch the valve.',
      ],
    ],
    [
      ['*zabawa* sylwestrowa', 'новогодняя вечеринка с танцами', 'a New Year’s Eve party'],
      ['dobra *zabawa*', 'отличное веселье', 'a good time'],
    ],
    [
      '«Игрушка» – zabawka, а zabawa – само занятие. Игра по правилам – gra: gra w szachy.',
      'A toy is zabawka; zabawa is the playing, and a game with rules is gra.',
    ]
  ),
  auto: page(
    [
      'Potocznie o samochodzie.',
      'То же, что samochód, короче и разговорнее.',
      'A shorter, everyday word for a samochód.',
    ],
    [
      ['nowe *auto*', 'новая машина', 'a new car'],
      ['jedziemy *autem*', 'мы едем на машине', 'we’re going by car'],
      ['klucze od *auta*', 'ключи от машины', 'the car keys'],
      ['ktoś siedzi w *aucie*', 'кто-то сидит в машине', 'somebody is sitting in the car'],
      [
        'na parkingu stoi pięć *aut*',
        'на парковке стоят пять машин',
        'there are five cars in the car park',
      ],
    ],
    [
      [
        'Do pracy mam dwa kroki, a i tak czasem biorę *auto*, gdy pada.',
        'До работы два шага, а в дождь я всё равно иногда беру машину.',
        'Work is a stone’s throw away, but I still sometimes take the car when it rains.',
      ],
      [
        'Czyje to *auto* blokuje wjazd do garażu?',
        'Чья машина перегородила въезд в гараж?',
        'Whose car is blocking the garage entrance?',
      ],
      [
        'Teodor myje *auto* w każdą sobotę, nawet gdy w prognozie jest ulewa.',
        'Теодор моет машину каждую субботу, даже когда обещают ливень.',
        'Teodor washes his car every Saturday, even when a downpour is forecast.',
      ],
    ],
    [
      ['wynająć *auto*', 'взять машину напрокат', 'to hire a car'],
      ['*auto* z drugiej ręki', 'подержанная машина', 'a second-hand car'],
    ],
    [
      'По-русски «авто» не склоняется, а по-польски auto склоняется: autem, w aucie, bez auta.',
      'Unlike in Russian, it declines: autem, w aucie, bez auta.',
    ]
  ),
  zaatakować: page(
    [
      'Rzucić się na kogoś, żeby go skrzywdzić. Także w sporcie i w kłótni.',
      'Броситься на кого-то, чтобы причинить вред. Бывает и в спорте, и в споре.',
      'To go for somebody to hurt them. Also used in sport and in arguments.',
    ],
    [
      ['pies nie *atakuje*', 'собака не нападает', 'the dog doesn’t attack'],
      [
        'drużyna *atakuje* od początku',
        'команда атакует с самого начала',
        'the team has been attacking from the start',
      ],
      ['łabędź mnie *zaatakował*', 'на меня напал лебедь', 'a swan attacked me'],
      [
        '*atakują* go w internecie',
        'на него нападают в интернете',
        'people are attacking him online',
      ],
      [
        'nie *atakuj* mnie od progu',
        'не набрасывайся на меня с порога',
        'don’t go for me the moment I walk in',
      ],
    ],
    [
      [
        'Gęś sąsiadów *atakuje* tylko listonoszy i ludzi w kapeluszach.',
        'Соседская гусыня нападает только на почтальонов и людей в шляпах.',
        'The neighbours’ goose only attacks postmen and people in hats.',
      ],
      [
        'Hakerzy *zaatakowali* stronę urzędu i przez dwa dni nie działała.',
        'Хакеры атаковали сайт учреждения, и он два дня не работал.',
        'Hackers attacked the office’s website and it was down for two days.',
      ],
      [
        'Nasi w drugiej połowie wreszcie *zaatakowali*, niestety własną bramkę.',
        'Во втором тайме наши наконец пошли в атаку, увы, на собственные ворота.',
        'In the second half our side finally attacked, sadly their own goal.',
      ],
    ],
    [
      ['*zaatakować* znienacka', 'напасть неожиданно', 'to attack out of the blue'],
      ['*atakować* bramkę', 'атаковать ворота', 'to attack the goal'],
    ],
    [
      'Без «на»: zaatakować kogoś. «На меня напали» – zaatakowano mnie.',
      'No preposition: zaatakować kogoś, not na kogoś.',
    ]
  ),
  'zdarzyć się': page(
    [
      'Stać się, zwykle niespodziewanie. „Zdarza się” mówimy, żeby kogoś pocieszyć.',
      'Что-то происходит, обычно неожиданно. А «zdarza się» говорят в утешение.',
      'Something occurs, usually unexpectedly. “Zdarza się” is said to comfort somebody.',
    ],
    [
      ['*zdarza się*', 'бывает', 'it happens'],
      ['co *się zdarzyło*?', 'что случилось?', 'what happened?'],
      ['*zdarzył się* cud', 'случилось чудо', 'a miracle happened'],
      [
        'czasem *zdarzają się* opóźnienia',
        'иногда случаются задержки',
        'there are sometimes delays',
      ],
      [
        'oby to się więcej nie *zdarzyło*',
        'только бы это не повторилось',
        'let’s hope it won’t happen again',
      ],
    ],
    [
      [
        '*Zdarzyło mi się* zasnąć w autobusie i zwiedzić całą zajezdnię.',
        'Мне случалось заснуть в автобусе и осмотреть весь автопарк.',
        'I once fell asleep on the bus and got a full tour of the depot.',
      ],
      [
        'Jeśli to *się zdarzy* jeszcze raz, proszę od razu do nas dzwonić.',
        'Если это повторится, сразу звоните нам.',
        'If it happens again, please ring us straight away.',
      ],
      [
        'Profesorowi *zdarza się* przyjść na wykład z pilotem zamiast telefonu.',
        'Бывает, что профессор приходит на лекцию с пультом вместо телефона.',
        'The professor has been known to turn up to a lecture with the remote instead of the phone.',
      ],
    ],
    [
      ['rzadko *się zdarza*', 'редко бывает', 'it rarely happens'],
      ['*zdarza się* najlepszym', 'и на старуху бывает проруха', 'it happens to the best of us'],
    ]
  ),
  znak: page(
    [
      'Coś, co o czymś informuje: tablica przy drodze, litera, gest.',
      'То, что о чём-то сообщает: табличка у дороги, буква, жест.',
      'Something that tells you something: a road sign, a letter, a gesture.',
    ],
    [
      ['nie ma żadnych *znaków*', 'нет никаких знаков', 'there are no signs'],
      ['daj mi *znak* ręką', 'подай мне знак рукой', 'give me a sign with your hand'],
      ['zatrzymać się przed *znakiem*', 'остановиться перед знаком', 'to stop at the sign'],
      ['hasło ma osiem *znaków*', 'в пароле восемь символов', 'the password has eight characters'],
      ['nie widzę tego *znaku*', 'не вижу этого знака', 'I can’t see that sign'],
    ],
    [
      [
        'Jak dojedziesz, daj *znak* życia, choćby jedną buźką.',
        'Когда доедешь, дай о себе знать, хоть одним смайликом.',
        'When you get there, let us know you’re alive, even with one smiley.',
      ],
      [
        'Kierowca mówi, że tego *znaku* wczoraj tu nie było.',
        'Водитель уверяет, что вчера этого знака тут не было.',
        'The driver insists this sign wasn’t here yesterday.',
      ],
      [
        'Postawił tyle *znaków* zapytania, że odpisałam dopiero po kawie.',
        'Он поставил столько вопросительных знаков, что я ответила только после кофе.',
        'He used so many question marks that I only replied after a coffee.',
      ],
    ],
    [
      ['*znak* zapytania', 'вопросительный знак', 'a question mark'],
      ['*znak* zodiaku', 'знак зодиака', 'a star sign'],
    ],
    [
      '«Дай знать» – daj znać, это глагол; daj znak – подай знак рукой или глазами.',
      'Daj znać means “let me know”; daj znak is “give a signal”.',
    ]
  ),
  duch: page(
    [
      'Ktoś, kogo nie ma, a niby straszy. Także nastrój albo siła w człowieku.',
      'Привидение из страшных историй. А ещё настрой и внутренняя сила.',
      'A ghost from scary stories. Also a mood or the strength inside a person.',
    ],
    [
      ['nie wierzę w *duchy*', 'я не верю в привидения', 'I don’t believe in ghosts'],
      [
        'nie widziałem tu żadnego *ducha*',
        'никаких привидений я тут не видел',
        'I haven’t seen a single ghost here',
      ],
      ['w *duchu* się śmiałem', 'в душе я смеялся', 'I was laughing inwardly'],
      ['film z *duchami*', 'фильм с привидениями', 'a film with ghosts in it'],
      ['podnieść kogoś na *duchu*', 'подбодрить кого-то', 'to cheer somebody up'],
    ],
    [
      [
        'Wyglądasz, jakbyś zobaczył *ducha*, a to tylko rachunek za ogrzewanie.',
        'У тебя такой вид, будто перед тобой привидение, а это всего лишь счёт за отопление.',
        'You look as if you’ve seen a ghost, and it’s only the heating bill.',
      ],
      [
        'Przed meczem trener próbował podnieść drużynę na *duchu*.',
        'Перед матчем тренер пытался приободрить команду.',
        'Before the match the coach tried to lift the team’s spirits.',
      ],
      [
        'Dzieci przebrały się za *duchy*, czyli w nasze prześcieradła.',
        'Дети нарядились привидениями, то есть в наши простыни.',
        'The children dressed up as ghosts, meaning in our bed sheets.',
      ],
    ],
    [
      ['ani żywego *ducha*', 'ни живой души', 'not a soul'],
      ['*duch* czasu', 'дух времени', 'the spirit of the age'],
    ],
    [
      '«Духи» (парфюм) – perfumy, а duchy – это привидения.',
      'Duchy are ghosts; perfume is perfumy.',
    ]
  ),
  dzisiejszy: page(
    [
      'Z dzisiaj albo z naszych czasów.',
      'Относящийся к сегодняшнему дню или к нашему времени.',
      'Belonging to today, or to our own times.',
    ],
    [
      ['*dzisiejszy* dzień', 'сегодняшний день', 'today'],
      ['*dzisiejsza* młodzież', 'нынешняя молодёжь', 'young people these days'],
      ['po *dzisiejszym* spotkaniu', 'после сегодняшней встречи', 'after today’s meeting'],
      ['do *dzisiejszego* dnia', 'по сей день', 'to this day'],
      ['*dzisiejsze* wiadomości', 'сегодняшние новости', 'today’s news'],
    ],
    [
      [
        'Na *dzisiejsze* zebranie proszę przynieść własne krzesło.',
        'На сегодняшнее собрание приходите, пожалуйста, со своим стулом.',
        'Please bring your own chair to today’s meeting.',
      ],
      [
        'Po *dzisiejszym* treningu wchodzę po schodach bokiem.',
        'После сегодняшней тренировки я поднимаюсь по лестнице боком.',
        'After today’s training I’m going up the stairs sideways.',
      ],
      [
        'W *dzisiejszych* czasach nawet pralka chce mieć hasło do sieci.',
        'В наше время даже стиральной машине нужен пароль от сети.',
        'These days even the washing machine wants the network password.',
      ],
    ],
    [
      ['w *dzisiejszych* czasach', 'в наше время', 'these days'],
      ['*dzisiejszy* wieczór', 'сегодняшний вечер', 'this evening'],
    ]
  ),
  daleki: page(
    [
      'Taki, do którego jest kawał drogi. Także odległy w czasie. Krewny: z bocznej gałęzi.',
      'До него много километров или лет. А о родне – седьмая вода на киселе.',
      'A long way off in space or time. Of a relative: a distant one.',
    ],
    [
      ['*daleka* podróż', 'дальняя поездка', 'a long journey'],
      ['*dalekie* kraje', 'дальние страны', 'faraway countries'],
      ['*daleki* krewny', 'дальний родственник', 'a distant relative'],
      ['*dalszy* ciąg', 'продолжение', 'the next part'],
      ['jestem *daleki* od zachwytu', 'я далеко не в восторге', 'I’m far from delighted'],
    ],
    [
      [
        'Na razie to tylko plany na *daleką* przyszłość, jak generalne sprzątanie.',
        'Пока это только планы на далёкое будущее, вроде генеральной уборки.',
        'For now these are only plans for the distant future, like a spring clean.',
      ],
      [
        '*Dalszy* ciąg serialu obejrzymy jutro, bo wszyscy już śpią, nawet telewizor.',
        'Продолжение сериала посмотрим завтра: все уже спят, даже телевизор.',
        'We’ll watch the rest of the series tomorrow, as everybody is asleep, even the television.',
      ],
      [
        'Z *dalekiej* podróży przywieźli magnes i jeden bardzo długi film.',
        'Из дальней поездки они привезли магнит и один очень длинный ролик.',
        'From their long trip they brought back a fridge magnet and one very long video.',
      ],
    ],
    [
      ['z *daleka*', 'издалека', 'from far away'],
      ['ciąg *dalszy* nastąpi', 'продолжение следует', 'to be continued'],
    ],
    [
      '«Дальше» – dalej, «далеко» – daleko; dalszy – это «дальнейший», о вещи: dalsze plany.',
      'Far as an adverb is daleko, further is dalej; dalszy describes a noun.',
    ]
  ),
  drogi: page(
    [
      'Taki, za który trzeba dużo zapłacić. Także ktoś bliski i kochany.',
      'Тот, за который надо много платить. Или близкий и любимый человек.',
      'Costing a lot of money. Also somebody close and loved.',
    ],
    [
      ['*drogi* telefon', 'дорогой телефон', 'an expensive phone'],
      ['*droga* Szarlotko!', 'дорогая Шарлотка!', 'dear Szarlotka!'],
      ['*drodzy* słuchacze', 'дорогие слушатели', 'dear listeners'],
      ['chleb jest coraz *droższy*', 'хлеб всё дорожает', 'bread keeps getting more expensive'],
      [
        'nie stać mnie na tak *drogie* buty',
        'такие дорогие туфли мне не по карману',
        'I can’t afford such expensive shoes',
      ],
    ],
    [
      [
        'W tym roku masło jest tak *drogie*, że smaruję chleb z szacunkiem.',
        'В этом году масло такое дорогое, что я мажу хлеб с почтением.',
        'Butter is so expensive this year that I spread it with respect.',
      ],
      [
        '*Drodzy* państwo, za chwilę zamykamy, proszę podejść do kasy.',
        'Уважаемые покупатели, мы скоро закрываемся, пройдите, пожалуйста, к кассе.',
        'Ladies and gentlemen, we are about to close, please come to the till.',
      ],
      [
        'Czy jest może rower trochę *droższy*, ale z dwoma kołami?',
        'А нет ли велосипеда чуть подороже, но с двумя колёсами?',
        'Is there maybe a slightly more expensive bike, but with two wheels?',
      ],
    ],
    [
      ['*drogi* kolego', 'дорогой коллега', 'my dear fellow'],
      ['*drogi* w utrzymaniu', 'дорогой в содержании', 'expensive to run'],
    ],
    [
      'Droga – это ещё и «дорога». «Здесь дорого» – tu jest drogo, а «стоит дорого» – dużo kosztuje.',
      'Droga also means “road”. “It’s expensive here” is tu jest drogo; “it costs a lot” is dużo kosztuje.',
    ]
  ),
  pozycja: page(
    [
      'Ułożenie ciała, miejsce na liście albo w rankingu, punkt na rachunku.',
      'Положение тела, место в списке или в таблице, строчка в счёте.',
      'How the body is placed, a place in a list or ranking, or an item on a bill.',
    ],
    [
      ['wygodna *pozycja*', 'удобная поза', 'a comfortable position'],
      [
        'są dwie nowe *pozycje* w menu',
        'в меню две новые позиции',
        'there are two new items on the menu',
      ],
      ['trzecia *pozycja* na liście', 'третья строчка в списке', 'the third item on the list'],
      [
        'na rachunku jest sześć *pozycji*',
        'в счёте шесть строчек',
        'there are six items on the bill',
      ],
      ['firma ma silną *pozycję*', 'у фирмы прочные позиции', 'the company has a strong position'],
    ],
    [
      [
        'Proszę nie zmieniać *pozycji*, robimy zdjęcie rentgenowskie.',
        'Не меняйте положение, делаем рентгеновский снимок.',
        'Please don’t move, we’re taking an X-ray.',
      ],
      [
        'Co to za *pozycja* na paragonie: „różne” za sto złotych?',
        'Что это за строчка в чеке: «разное» на сто злотых?',
        'What’s this item on the receipt: “sundries”, a hundred zlotys?',
      ],
      [
        'Na liście zakupów czekolada awansowała z ostatniej *pozycji* na pierwszą.',
        'В списке покупок шоколад поднялся с последнего места на первое.',
        'On the shopping list, chocolate has been promoted from last place to first.',
      ],
    ],
    [
      ['*pozycja* leżąca', 'положение лёжа', 'a lying position'],
      ['stracić *pozycję* lidera', 'потерять лидерство', 'to lose the lead'],
    ],
    [
      'Должность на работе – stanowisko; pozycja в этом смысле звучит как калька.',
      'A job is stanowisko; pozycja for a post sounds like a calque.',
    ]
  ),
  forma: page(
    [
      'Kształt albo sposób. Także kondycja i naczynie do pieczenia.',
      'Вид или способ. А ещё физическая готовность и посуда для выпечки.',
      'A shape or a way. Also fitness, and a baking tin.',
    ],
    [
      ['być w dobrej *formie*', 'быть в хорошей форме', 'to be on good form'],
      ['*forma* płatności', 'способ оплаты', 'the method of payment'],
      ['*forma* do ciasta', 'форма для пирога', 'a cake tin'],
      ['wróciłem do *formy*', 'я вернулся в форму', 'I’m back in shape'],
      ['czasownik ma wiele *form*', 'у глагола много форм', 'a verb has many forms'],
    ],
    [
      [
        'Szarlotka wylała ciasto do *formy* i dopiero wtedy przypomniała sobie o jajkach.',
        'Шарлотка вылила тесто в форму и только тогда вспомнила про яйца.',
        'Szarlotka poured the batter into the tin and only then remembered the eggs.',
      ],
      [
        'Zaliczenie ma *formę* krótkiej rozmowy po polsku.',
        'Зачёт проходит в форме короткой беседы по-польски.',
        'The assessment takes the form of a short conversation in Polish.',
      ],
      [
        'Bociana jest dziś w świetnej *formie*, słychać ją aż na parkingu.',
        'Бочана сегодня в отличной форме: слышно даже на парковке.',
        'Bociana is on great form today, you can hear her from the car park.',
      ],
    ],
    [
      ['w *formie* pisemnej', 'в письменной форме', 'in writing'],
      ['dla *formy*', 'для проформы', 'for form’s sake'],
    ],
    [
      'Военная или школьная одежда – mundur, mundurek, а не forma.',
      'A uniform is mundur, not forma.',
    ]
  ),
  kwestia: page(
    [
      'Sprawa, o której trzeba pomyśleć albo porozmawiać. Także tekst aktora.',
      'Дело, о котором надо подумать или поговорить. А ещё реплика актёра.',
      'A matter to think or talk about. Also an actor’s line.',
    ],
    [
      ['to *kwestia* gustu', 'это дело вкуса', 'it’s a matter of taste'],
      ['w *kwestii* formalnej', 'по порядку ведения', 'on a point of order'],
      ['poruszyć ważną *kwestię*', 'затронуть важный вопрос', 'to raise an important issue'],
      ['aktor zapomniał *kwestii*', 'актёр забыл реплику', 'the actor forgot his line'],
      [
        'rozmawiamy o *kwestiach* organizacyjnych',
        'мы обсуждаем организационные вопросы',
        'we’re discussing organisational matters',
      ],
    ],
    [
      [
        'Zupa za słona? To *kwestia* gustu, mówi ten, kto gotował.',
        'Суп пересолен? Дело вкуса, говорит тот, кто его варил.',
        'Too much salt in the soup? A matter of taste, says whoever cooked it.',
      ],
      [
        '*Kwestię* parkingu omówimy na następnym zebraniu, jak zwykle.',
        'Вопрос о парковке обсудим на следующем собрании, как обычно.',
        'We’ll discuss the parking issue at the next meeting, as usual.',
      ],
      [
        'Czy mogę zapytać o jedną rzecz w *kwestii* umowy?',
        'Можно задать один вопрос насчёт договора?',
        'May I ask one thing about the contract?',
      ],
    ],
    [
      ['*kwestia* przyzwyczajenia', 'дело привычки', 'a matter of habit'],
      ['nie ulega *kwestii*', 'не подлежит сомнению', 'there is no question'],
    ],
    [
      'Вопрос, который задают, – pytanie: mam pytanie. Kwestia – это проблема, тема.',
      'A question you ask is pytanie; kwestia is an issue.',
    ]
  ),
  para: page(
    [
      'Dwie rzeczy albo dwie osoby razem. Także to, co leci z gorącej wody.',
      'Две вещи или два человека вместе. А ещё то, что поднимается над кипятком.',
      'Two things or two people together. Also what rises from hot water.',
    ],
    [
      ['*para* skarpetek', 'пара носков', 'a pair of socks'],
      ['młoda *para*', 'молодожёны', 'the newlyweds'],
      ['tańczymy w *parach*', 'танцуем парами', 'we dance in pairs'],
      ['ziemniaki na *parze*', 'картошка на пару', 'steamed potatoes'],
      ['za *parę* minut', 'через пару минут', 'in a couple of minutes'],
    ],
    [
      [
        'Ta *para* z trzeciego piętra kłóci się tylko o to, kto wyprowadzi psa.',
        'Пара с четвёртого этажа ссорится только из-за того, кому гулять с собакой.',
        'The couple on the third floor only ever argue about who walks the dog.',
      ],
      [
        'Lustro w łazience zaszło *parą* i wreszcie wyglądam dobrze.',
        'Зеркало в ванной запотело, и я наконец хорошо выгляжу.',
        'The bathroom mirror has steamed up, and at last I look good.',
      ],
      [
        'Dam ci *parę* rad, o które nikt nie prosił.',
        'Дам тебе пару непрошеных советов.',
        'Let me give you a couple of pieces of advice nobody asked for.',
      ],
    ],
    [
      ['*parę* razy', 'пару раз', 'a couple of times'],
      ['nie puścić *pary* z ust', 'не проронить ни слова', 'not to breathe a word'],
    ],
    [
      'Пара занятий в вузе – zajęcia, не para. А «пару» в значении «несколько» – parę, с ę на конце.',
      'A university class is zajęcia, not para. “A couple of” is parę.',
    ]
  ),
  kawa: page(
    [
      'Czarny, gorący napój z ziaren, po którym człowiek się budzi.',
      'Горячий напиток из зёрен, после которого просыпаешься.',
      'A hot drink made from beans that wakes you up.',
    ],
    [
      ['*kawa* z mlekiem', 'кофе с молоком', 'coffee with milk'],
      ['filiżanka *kawy*', 'чашка кофе', 'a cup of coffee'],
      ['poproszę czarną *kawę*', 'мне чёрный кофе, пожалуйста', 'a black coffee, please'],
      ['spotkajmy się na *kawie*', 'давай встретимся за кофе', 'let’s meet for a coffee'],
      ['ciasto do *kawy*', 'пирог к кофе', 'cake to go with the coffee'],
    ],
    [
      [
        'Czy mogę prosić o *kawę* na wynos, bez cukru?',
        'Можно мне кофе с собой, без сахара?',
        'Could I have a takeaway coffee without sugar, please?',
      ],
      [
        'Karolina pije trzecią *kawę* i mówi w radiu dwa razy szybciej.',
        'Каролина пьёт третью чашку и говорит по радио вдвое быстрее.',
        'Karolina is on her third coffee and talking twice as fast on the radio.',
      ],
      [
        'Wpadniesz w niedzielę na *kawę*? Ciasto kupię, nie bój się.',
        'Заглянешь в воскресенье на кофе? Пирог куплю, не бойся.',
        'Will you pop round for coffee on Sunday? I’ll buy the cake, don’t worry.',
      ],
    ],
    [
      ['*kawa* na wynos', 'кофе с собой', 'takeaway coffee'],
      ['*kawa* na ławę', 'без обиняков', 'to put it bluntly'],
    ],
    [
      'Kawa – женского рода и склоняется: jedna czarna kawa, poproszę kawę, nie piję kawy.',
      'Kawa is feminine and declines: jedna czarna kawa, poproszę kawę, nie piję kawy.',
    ]
  ),
  przeprowadzić: page(
    [
      'Zrobić coś od początku do końca: badanie, rozmowę. Albo pomóc komuś przejść.',
      'Сделать от начала до конца: опрос, беседу. Или перевести кого-то через улицу.',
      'To carry something through: a survey, a talk. Or to take somebody across.',
    ],
    [
      ['*przeprowadzić* badanie', 'провести исследование', 'to carry out a study'],
      ['*przeprowadzamy* ankietę', 'мы проводим опрос', 'we’re running a survey'],
      ['*przeprowadził* wywiad', 'он взял интервью', 'he conducted an interview'],
      [
        'lekarz *przeprowadzi* zabieg',
        'врач сделает процедуру',
        'the doctor will perform the procedure',
      ],
      [
        '*przeprowadziła* dziecko przez ulicę',
        'она перевела ребёнка через улицу',
        'she took the child across the street',
      ],
    ],
    [
      [
        'Karolina *przeprowadziła* wywiad z pszczelarzem i wróciła ze słoikiem.',
        'Каролина взяла интервью у пасечника и вернулась с банкой мёда.',
        'Karolina interviewed a beekeeper and came back with a jar.',
      ],
      [
        'Na lekcji chemii *przeprowadzamy* proste doświadczenia z wodą i solą.',
        'На уроке химии мы проводим простые опыты с водой и солью.',
        'In chemistry we do simple experiments with water and salt.',
      ],
      [
        'Gmina *przeprowadzi* remont mostu latem, kiedy wszyscy chcą nad rzekę.',
        'Гмина отремонтирует мост летом, когда всем нужно к реке.',
        'The council will repair the bridge in summer, just when everybody wants to get to the river.',
      ],
    ],
    [
      ['*przeprowadzić* remont', 'провести ремонт', 'to carry out repairs'],
      ['*przeprowadzić* rozmowę', 'провести беседу', 'to have a talk'],
    ],
    [
      'Przeprowadzić się – это «переехать», совсем другое. «Провести время» – spędzić czas.',
      'With się it means “to move house”. To spend time is spędzić czas.',
    ]
  ),
  przyznać: page(
    [
      'Powiedzieć, że tak jest, choć niechętnie. Albo oficjalnie coś komuś dać.',
      'Согласиться, что так и есть, хоть и нехотя. Или официально что-то кому-то дать.',
      'To agree that something is so, often unwillingly. Or to give it officially.',
    ],
    [
      ['*przyznaję*, to mój błąd', 'признаю, это моя ошибка', 'I admit it’s my mistake'],
      ['*przyznał* mi rację', 'он признал, что я прав', 'he admitted I was right'],
      ['*przyznali* jej stypendium', 'ей дали стипендию', 'they awarded her a grant'],
      ['*przyznaj*, że tęsknisz', 'признай, что скучаешь', 'admit you miss it'],
      [
        'sąd *przyzna* mu odszkodowanie',
        'суд присудит ему компенсацию',
        'the court will award him damages',
      ],
    ],
    [
      [
        'Trudno mi to *przyznać*, ale instrukcja jednak się przydała.',
        'Трудно это признать, но инструкция всё-таки пригодилась.',
        'It’s hard to admit, but the instructions did come in useful.',
      ],
      [
        'Uczelnia *przyznaje* miejsca w akademiku w sierpniu.',
        'Вуз распределяет места в общежитии в августе.',
        'The university allocates hall places in August.',
      ],
      [
        'Teodor rzadko *przyznaje*, że się zgubił. Mówi, że zwiedza.',
        'Теодор редко признаётся, что заблудился. Говорит, что осматривает окрестности.',
        'Teodor rarely admits to being lost. He says he’s sightseeing.',
      ],
    ],
    [
      ['*przyznać* rację', 'признать правоту', 'to admit somebody is right'],
      ['*przyznać* nagrodę', 'присудить награду', 'to award a prize'],
    ],
    [
      '«Я признаюсь» о себе – przyznaję się. А przyznać rację komuś – «согласиться, что он прав».',
      'Przyznać się means to own up; przyznać komuś rację is to concede a point.',
    ]
  ),
  obok: page(
    [
      'Z boku, bardzo blisko kogoś albo czegoś.',
      'Сбоку, совсем близко от кого-то или чего-то.',
      'At the side, very close to somebody or something.',
    ],
    [
      ['usiądź *obok* mnie', 'сядь рядом со мной', 'sit next to me'],
      ['mieszkamy *obok* parku', 'мы живём возле парка', 'we live by the park'],
      ['sklep jest *obok*', 'магазин тут рядом', 'the shop is next door'],
      [
        'pani z mieszkania *obok*',
        'женщина из соседней квартиры',
        'the lady from the flat next door',
      ],
      ['przejść *obok*', 'пройти мимо', 'to walk past'],
    ],
    [
      [
        'Postaw walizkę *obok* łóżka, rozpakujemy ją w przyszłym miesiącu.',
        'Поставь чемодан возле кровати, разберём его в следующем месяце.',
        'Put the suitcase by the bed, we’ll unpack it next month.',
      ],
      [
        'Czy to miejsce *obok* pani jest wolne?',
        'Место рядом с вами свободно?',
        'Is the seat next to you free?',
      ],
      [
        'Przeszłam *obok* cukierni trzy razy i za trzecim drzwi same się otworzyły.',
        'Я прошла мимо кондитерской три раза, и на третий дверь открылась сама.',
        'I walked past the cake shop three times, and the third time the door opened by itself.',
      ],
    ],
    [
      ['tuż *obok*', 'совсем рядом', 'right next door'],
      ['*obok* siebie', 'рядом друг с другом', 'side by side'],
    ],
    [
      'После obok – родительный: obok domu, obok mnie. «Рядом со мной» – obok mnie, без z.',
      'It takes the genitive: obok mnie, with no z.',
    ]
  ),
  czysty: page(
    [
      'Bez brudu. Także bez domieszek albo całkowity: czysty przypadek.',
      'Без грязи. А ещё без примесей или полный: чистая случайность.',
      'Without dirt. Also unmixed, or sheer: a sheer accident.',
    ],
    [
      ['*czysta* koszula', 'чистая рубашка', 'a clean shirt'],
      ['*czyste* powietrze', 'чистый воздух', 'clean air'],
      ['to *czysty* przypadek', 'это чистая случайность', 'it’s pure chance'],
      ['mam *czyste* sumienie', 'у меня чистая совесть', 'my conscience is clear'],
      ['spać w *czystej* pościeli', 'спать на чистом белье', 'to sleep in clean sheets'],
    ],
    [
      [
        'Gdzie są *czyste* ręczniki? Te na podłodze się nie liczą.',
        'Где чистые полотенца? Те, что на полу, не считаются.',
        'Where are the clean towels? The ones on the floor don’t count.',
      ],
      [
        'Po deszczu auto jest prawie *czyste*, więc myjnię odkładam na później.',
        'После дождя машина почти чистая, так что мойку откладываю.',
        'After the rain the car is nearly clean, so the car wash can wait.',
      ],
      [
        'Sweter z *czystej* wełny jest ciepły i gryzie jak mały pies.',
        'Свитер из чистой шерсти тёплый и кусается, как маленькая собачка.',
        'A pure wool jumper is warm and bites like a small dog.',
      ],
    ],
    [
      ['*czysta* prawda', 'чистая правда', 'the honest truth'],
      ['*czysta* kartka', 'чистый лист', 'a blank sheet'],
    ]
  ),
  materiał: page(
    [
      'To, z czego coś się robi: tkanina, drewno, także notatki do nauki.',
      'То, из чего что-то делают: ткань, дерево, а ещё записи для учёбы.',
      'What something is made from: cloth, wood, also notes to study from.',
    ],
    [
      ['*materiał* na spodnie', 'ткань на брюки', 'cloth for trousers'],
      ['*materiały* budowlane', 'стройматериалы', 'building materials'],
      ['dużo *materiału* do nauki', 'много материала для учёбы', 'a lot to study'],
      ['plama na *materiale*', 'пятно на ткани', 'a stain on the fabric'],
      ['szafa z *materiałami* biurowymi', 'шкаф с канцтоварами', 'a cupboard of office supplies'],
    ],
    [
      [
        'Profesor przyniósł tyle *materiału*, że skończymy w przyszłym semestrze.',
        'Профессор принёс столько материала, что закончим в следующем семестре.',
        'The professor brought so much material that we’ll finish next semester.',
      ],
      [
        '*Materiały* z kursu są dostępne w aplikacji.',
        'Материалы курса доступны в приложении.',
        'The course materials are available in the app.',
      ],
      [
        'Czy ten *materiał* można prać w pralce?',
        'Эту ткань можно стирать в машинке?',
        'Can this fabric be machine washed?',
      ],
    ],
    [
      ['*materiały* reklamowe', 'рекламные материалы', 'promotional materials'],
      ['dobry *materiał* na męża', 'хорошая кандидатура в мужья', 'good husband material'],
    ],
    [
      'Ткань в быту – чаще всего materiał: ładny materiał na sukienkę. Tkanina звучит более официально.',
      'In daily talk cloth is materiał: ładny materiał na sukienkę. Tkanina sounds more technical.',
    ]
  ),
  okres: page(
    [
      'Kawałek czasu od jakiegoś początku do końca. Potocznie też miesiączka.',
      'Отрезок времени с началом и концом. В быту ещё и месячные.',
      'A stretch of time with a start and an end. Informally also a period in the monthly sense.',
    ],
    [
      ['*okres* próbny', 'испытательный срок', 'a trial period'],
      ['w tym *okresie*', 'в этот период', 'during this time'],
      ['przez dłuższy *okres*', 'на протяжении долгого времени', 'over a longer period'],
      ['w różnych *okresach* życia', 'в разные периоды жизни', 'at different times of life'],
      [
        'niewiele pamiętam z tego *okresu*',
        'я мало что помню из того времени',
        'I don’t remember much from that time',
      ],
    ],
    [
      [
        'W *okresie* świątecznym sklep jest otwarty krócej.',
        'В праздничный период магазин работает меньше.',
        'The shop closes earlier over the holidays.',
      ],
      [
        'Po trzech miesiącach *okresu* próbnego dostałam własny kubek, to chyba dobry znak.',
        'После трёх месяцев испытательного срока мне выдали личную кружку – добрый знак, наверное.',
        'After three months’ probation I was given my own mug, which must be a good sign.',
      ],
      [
        'Gwarancja obejmuje *okres* dwóch lat od zakupu.',
        'Гарантия действует два года со дня покупки.',
        'The warranty covers a period of two years from purchase.',
      ],
    ],
    [
      ['*okres* ważności', 'срок действия', 'the period of validity'],
      ['*okres* wypowiedzenia', 'срок уведомления об увольнении', 'a notice period'],
    ],
    [
      '«Срок» сдачи – termin, а okres – промежуток: okres próbny, okres wypowiedzenia.',
      'A deadline is termin; okres is a stretch of time.',
    ]
  ),
  wprowadzić: page(
    [
      'Zrobić tak, że coś zaczyna obowiązywać. Albo pomóc komuś wejść.',
      'Сделать так, чтобы что-то начало действовать. Или помочь кому-то войти.',
      'To make something come into force. Or to lead somebody in.',
    ],
    [
      ['*wprowadzić* zmiany', 'внести изменения', 'to introduce changes'],
      ['*wprowadzili* zakaz', 'они ввели запрет', 'they brought in a ban'],
      ['*wprowadź* kod', 'введи код', 'enter the code'],
      [
        'szkoła *wprowadza* nowy przedmiot',
        'школа вводит новый предмет',
        'the school is introducing a new subject',
      ],
      ['*wprowadzimy* cię w temat', 'мы введём тебя в курс дела', 'we’ll fill you in'],
    ],
    [
      [
        'Szefowa *wprowadziła* ciche czwartki, więc w piątek wszyscy krzyczą.',
        'Начальница ввела тихие четверги, поэтому в пятницу все кричат.',
        'The boss introduced quiet Thursdays, so on Fridays everybody shouts.',
      ],
      [
        'Aby się zalogować, proszę *wprowadzić* numer telefonu.',
        'Чтобы войти, введите номер телефона.',
        'To log in, please enter your phone number.',
      ],
      [
        'Kelner *wprowadził* nas do sali i od razu zapytał o rezerwację.',
        'Официант провёл нас в зал и тут же спросил про бронь.',
        'The waiter showed us into the room and at once asked about our booking.',
      ],
    ],
    [
      ['*wprowadzić* w błąd', 'ввести в заблуждение', 'to mislead'],
      ['*wprowadzić* w życie', 'претворить в жизнь', 'to put into practice'],
    ],
    [
      'Wprowadzić się – «въехать» в квартиру, это другое: wprowadziliśmy się w maju.',
      'With się it means “to move in”.',
    ]
  ),
  kapitan: page(
    [
      'Ktoś, kto dowodzi statkiem, samolotem albo drużyną.',
      'Тот, кто командует кораблём, самолётом или спортивной командой.',
      'The person in charge of a ship, a plane or a team.',
    ],
    [
      ['*kapitan* drużyny', 'капитан команды', 'the team captain'],
      ['rozmawiam z *kapitanem*', 'я говорю с капитаном', 'I’m talking to the captain'],
      ['opaska *kapitana*', 'капитанская повязка', 'the captain’s armband'],
      ['*kapitanowie* obu drużyn', 'капитаны обеих команд', 'the captains of both teams'],
      ['panie *kapitanie*!', 'господин капитан!', 'captain!'],
    ],
    [
      [
        '*Kapitan* promu przeprosił za opóźnienie i obwinił mgłę.',
        'Капитан парома извинился за задержку и свалил всё на туман.',
        'The ferry captain apologised for the delay and blamed the fog.',
      ],
      [
        'Wybraliśmy Teodora na *kapitana*, bo jako jedyny zna zasady.',
        'Мы выбрали Теодора капитаном, потому что только он знает правила.',
        'We made Teodor captain because he’s the only one who knows the rules.',
      ],
      [
        'Przed meczem *kapitanowie* podali sobie ręce.',
        'Перед матчем капитаны пожали друг другу руки.',
        'The captains shook hands before the match.',
      ],
    ],
    [
      ['*kapitan* statku', 'капитан корабля', 'a ship’s captain'],
      ['*kapitan* samolotu', 'командир самолёта', 'the captain of a plane'],
    ],
    ['Ударение на i: ka-PI-tan, а не капи-ТАН.', 'Stress the middle syllable: ka-PI-tan.']
  ),
  las: page(
    [
      'Dużo drzew rosnących razem, z mchem, grzybami i komarami.',
      'Много деревьев вместе, со мхом, грибами и комарами.',
      'Lots of trees growing together, with moss, mushrooms and mosquitoes.',
    ],
    [
      ['iść do *lasu*', 'идти в лес', 'to go to the woods'],
      ['domek w *lesie*', 'домик в лесу', 'a cottage in the forest'],
      ['za *lasem* jest jezioro', 'за лесом озеро', 'there’s a lake beyond the forest'],
      ['polskie *lasy*', 'польские леса', 'Polish forests'],
      ['pies uciekł w *las*', 'собака убежала в лес', 'the dog ran off into the woods'],
    ],
    [
      [
        'W *lesie* nie ma zasięgu i pan Rudek uważa to za główną atrakcję.',
        'В лесу нет связи, и Рудек считает это главной достопримечательностью.',
        'There’s no signal in the forest, and Rudek considers that its main attraction.',
      ],
      [
        'Pali się! Nie, to tylko mgła nad *lasem*.',
        'Пожар! Нет, это просто туман над лесом.',
        'Fire! No, it’s only mist over the forest.',
      ],
      [
        'W *lasach* wolno palić ogniska tylko w wyznaczonych miejscach.',
        'В лесах можно разводить костры только в специально отведённых местах.',
        'In forests you may only light a campfire in designated places.',
      ],
    ],
    [
      ['*las* iglasty', 'хвойный лес', 'a coniferous forest'],
      ['nie wywołuj wilka z *lasu*', 'не буди лихо, пока оно тихо', 'don’t tempt fate'],
    ],
    [
      '«В лесу» – w lesie, «в лес» – do lasu, «из леса» – z lasu.',
      '“Into the forest” is do lasu; “in the forest” is w lesie.',
    ]
  ),
  zatrzymać: page(
    [
      'Sprawić, że coś przestaje jechać albo iść. Albo czegoś nie oddać.',
      'Сделать так, чтобы что-то перестало двигаться. Или не отдавать, оставить у себя.',
      'To make something stop moving. Or not give it back.',
    ],
    [
      ['*zatrzymać* autobus', 'остановить автобус', 'to stop the bus'],
      ['*zatrzymaj* to dla siebie', 'оставь это при себе', 'keep it to yourself'],
      [
        'policja *zatrzymała* kierowcę',
        'полиция задержала водителя',
        'the police stopped the driver',
      ],
      ['*zatrzymam* paragon', 'я сохраню чек', 'I’ll keep the receipt'],
      ['*zatrzymuje* nas deszcz', 'нас задерживает дождь', 'the rain is holding us up'],
    ],
    [
      [
        'Możesz *zatrzymać* tę książkę, już ją przeczytałam.',
        'Можешь оставить эту книгу себе, я её уже прочла.',
        'You can keep this book, I’ve already read it.',
      ],
      [
        'Motorniczy *zatrzymał* tramwaj i poczekał na starszą panią z wózkiem.',
        'Вагоновожатый остановил трамвай и подождал пожилую даму с тележкой.',
        'The driver stopped the tram and waited for the old lady with the shopping trolley.',
      ],
      [
        'Czasu nie *zatrzymasz*, ale budzik owszem.',
        'Время не остановишь, а будильник – запросто.',
        'You can’t stop time, but you can certainly stop the alarm clock.',
      ],
    ],
    [
      ['*zatrzymać* resztę', 'оставить сдачу себе', 'to keep the change'],
      ['*zatrzymać* oddech', 'задержать дыхание', 'to hold your breath'],
    ],
    [
      'Сам остановился – zatrzymać się: autobus się zatrzymał. Без się – кто-то останавливает что-то.',
      'Something that stops by itself needs się: autobus się zatrzymał.',
    ]
  ),
  podróż: page(
    [
      'Droga z jednego miejsca do drugiego, zwykle daleka.',
      'Дорога из одного места в другое, обычно неблизкая.',
      'Getting from one place to another, usually a long way.',
    ],
    [
      ['szczęśliwej *podróży*!', 'счастливого пути!', 'have a good trip!'],
      ['w *podróży*', 'в дороге', 'on the road'],
      ['przed *podróżą*', 'перед поездкой', 'before the trip'],
      ['lubię dalekie *podróże*', 'я люблю дальние путешествия', 'I like long journeys'],
      ['biuro *podróży*', 'турагентство', 'a travel agency'],
    ],
    [
      [
        'W *podróży* Teodor ma wszystko w osobnych woreczkach, nawet woreczki.',
        'В дороге у Теодора всё разложено по мешочкам, даже мешочки.',
        'On a journey Teodor keeps everything in separate little bags, even the bags.',
      ],
      [
        '*Podróż* pociągiem z Warszawy do Gdańska trwa około trzech godzin.',
        'Поездка на поезде из Варшавы в Гданьск занимает около трёх часов.',
        'The train journey from Warsaw to Gdańsk takes about three hours.',
      ],
      [
        'Na rocznicę jedziemy w *podróż*, o której marzyliśmy od dawna.',
        'На годовщину мы едем в путешествие, о котором давно мечтали.',
        'For our anniversary we’re taking a trip we’ve long dreamed of.',
      ],
    ],
    [
      ['*podróż* poślubna', 'свадебное путешествие', 'a honeymoon'],
      ['*podróż* służbowa', 'командировка', 'a business trip'],
    ],
    [
      'Ta podróż – женского рода, хоть и кончается на ż: długa podróż, в родительном podróży.',
      'It is feminine: ta długa podróż.',
    ]
  ),
  krok: page(
    [
      'Jedno przestawienie nogi przy chodzeniu. Także jeden etap działania.',
      'Одно движение ногой при ходьбе. А ещё один этап в каком-то деле.',
      'One movement of the leg when walking. Also one stage of doing something.',
    ],
    [
      ['pierwszy *krok*', 'первый шаг', 'the first step'],
      ['dwa *kroki* stąd', 'в двух шагах отсюда', 'just round the corner'],
      ['*krok* po kroku', 'шаг за шагом', 'step by step'],
      ['szybkim *krokiem*', 'быстрым шагом', 'at a quick pace'],
      ['dziesięć tysięcy *kroków*', 'десять тысяч шагов', 'ten thousand steps'],
    ],
    [
      [
        'Piekarnia jest dwa *kroki* od nas i to jest problem.',
        'Пекарня в двух шагах от нас, и в этом вся беда.',
        'The bakery is just round the corner, and that is the trouble.',
      ],
      [
        'Instrukcja opisuje *krok* po kroku, jak złożyć szafę, i jeden pomija.',
        'Инструкция шаг за шагом объясняет, как собрать шкаф, и один шаг пропускает.',
        'The instructions explain step by step how to build the wardrobe, and skip one.',
      ],
      [
        'Zmiana pracy to poważny *krok*, przemyśl to dobrze.',
        'Смена работы – серьёзный шаг, обдумай его как следует.',
        'Changing jobs is a big step, think it over.',
      ],
    ],
    [
      ['na każdym *kroku*', 'на каждом шагу', 'at every turn'],
      ['zrobić *krok* naprzód', 'сделать шаг вперёд', 'to take a step forward'],
    ]
  ),
  prywatny: page(
    [
      'Należący do kogoś, nie do państwa. Albo taki, który dotyczy tylko ciebie.',
      'Принадлежащий человеку, а не государству. Или касающийся только тебя.',
      'Belonging to a person, not the state. Or concerning only you.',
    ],
    [
      ['*prywatna* szkoła', 'частная школа', 'a private school'],
      ['*prywatne* sprawy', 'личные дела', 'private matters'],
      ['lekcje *prywatne*', 'частные уроки', 'private lessons'],
      ['u *prywatnego* lekarza', 'у частного врача', 'at a private doctor’s'],
      ['z *prywatnych* pieniędzy', 'из своих денег', 'out of one’s own money'],
    ],
    [
      [
        'Na NFZ trzeba czekać do wiosny, więc idę do *prywatnego* gabinetu.',
        'По страховке ждать до весны, поэтому иду в частный кабинет.',
        'On the public health service it’s a wait till spring, so I’m going to a private practice.',
      ],
      [
        'W godzinach pracy nie prowadzimy *prywatnych* rozmów, mówi szef i dzwoni do mamy.',
        'В рабочее время никаких личных разговоров, говорит начальник и звонит маме.',
        'No private calls in working hours, says the boss, and rings his mum.',
      ],
      [
        'Czy to jest numer służbowy, czy *prywatny*?',
        'Это рабочий номер или личный?',
        'Is this a work number or a personal one?',
      ],
    ],
    [
      ['życie *prywatne*', 'личная жизнь', 'private life'],
      ['*prywatny* gabinet', 'частный кабинет', 'a private practice'],
    ],
    [
      '«Личный» в смысле «не служебный» – prywatny. Osobisty – «свой, принадлежащий человеку»: rzeczy osobiste, dowód osobisty.',
      'Prywatny is “not work or state”; osobisty is “personal”: rzeczy osobiste, dowód osobisty.',
    ]
  ),
  ufać: page(
    [
      'Wierzyć, że ktoś cię nie oszuka i nie zawiedzie.',
      'Верить, что человек не обманет и не подведёт.',
      'To believe that somebody won’t cheat you or let you down.',
    ],
    [
      ['*ufam* ci', 'я тебе доверяю', 'I trust you'],
      ['nie *ufa* bankom', 'он не доверяет банкам', 'he doesn’t trust banks'],
      ['*zaufaj* mi', 'доверься мне', 'trust me'],
      ['długo jej *ufali*', 'они долго ей доверяли', 'they trusted her for a long time'],
      ['*zaufałam* przepisowi', 'я доверилась рецепту', 'I trusted the recipe'],
    ],
    [
      [
        'Nie *ufam* wadze w łazience, na pewno stoi krzywo.',
        'Не доверяю весам в ванной, они наверняка стоят криво.',
        'I don’t trust the bathroom scales, they must be standing crooked.',
      ],
      [
        'Żeby dobrze pracować w zespole, trzeba sobie *ufać*.',
        'Чтобы хорошо работать в команде, надо доверять друг другу.',
        'To work well in a team, you have to trust each other.',
      ],
      [
        '*Zaufałem* mu i pożyczyłem wiertarkę. Wróciła po roku, z pozdrowieniami.',
        'Я ему доверился и одолжил дрель. Она вернулась через год, с приветом.',
        'I trusted him and lent him my drill. It came back a year later, with his regards.',
      ],
    ],
    [
      ['*ufać* bezgranicznie', 'доверять безгранично', 'to trust completely'],
      ['nie *ufać* obcym', 'не доверять незнакомцам', 'not to trust strangers'],
    ],
    [
      'Дательный, без «в»: ufam ci. Совершенный вид – zaufać: zaufaj mi.',
      'It takes the dative: ufam ci, zaufaj mi.',
    ]
  ),
  słońce: page(
    [
      'Świeci w dzień i grzeje. Tak też mówi się czule do dziecka.',
      'Светит и греет днём. А ещё так ласково называют ребёнка.',
      'It shines and warms by day. Also a sweet thing to call a child.',
    ],
    [
      ['świeci *słońce*', 'светит солнце', 'the sun is shining'],
      ['leżeć na *słońcu*', 'лежать на солнце', 'to lie in the sun'],
      ['okulary od *słońca*', 'солнечные очки', 'sunglasses'],
      ['schować się przed *słońcem*', 'спрятаться от солнца', 'to hide from the sun'],
      ['zachód *słońca*', 'закат', 'sunset'],
    ],
    [
      [
        'Pomidory lubią *słońce*, a ja lubię pomidory, więc wszyscy są zadowoleni.',
        'Помидоры любят солнце, а я люблю помидоры, так что все довольны.',
        'Tomatoes love the sun and I love tomatoes, so everybody is happy.',
      ],
      [
        'Posmaruj się kremem, zanim wyjdziesz na *słońce*.',
        'Намажься кремом, прежде чем выйти на солнце.',
        'Put some sun cream on before you go out into the sun.',
      ],
      [
        'Wstaliśmy o świcie na wschód *słońca*, a była mgła.',
        'Мы встали на рассвете ради восхода, а там туман.',
        'We got up at dawn for the sunrise, and there was fog.',
      ],
    ],
    [
      ['wschód *słońca*', 'восход', 'sunrise'],
      ['pełne *słońce*', 'яркое солнце', 'full sun'],
    ],
    [
      '«Лежать на солнце» – na słońcu, а «выйти на солнце» – na słońce. Ł читается как краткое «у».',
      '“In the sun” is na słońcu, but “out into the sun” is na słońce.',
    ]
  ),
  nauczyciel: page(
    [
      'Ktoś, kto uczy w szkole albo na kursie. Kobieta to nauczycielka.',
      'Тот, кто учит в школе или на курсах. Женщина – nauczycielka.',
      'Somebody who teaches at a school or on a course. A woman is a nauczycielka.',
    ],
    [
      ['*nauczyciel* polskiego', 'учитель польского', 'a Polish teacher'],
      ['rozmawiałem z *nauczycielem*', 'я разговаривал с учителем', 'I spoke to the teacher'],
      ['prezent dla *nauczyciela*', 'подарок учителю', 'a present for the teacher'],
      ['Dzień *Nauczyciela*', 'День учителя', 'Teachers’ Day'],
      ['brakuje *nauczycieli*', 'не хватает учителей', 'there’s a shortage of teachers'],
    ],
    [
      [
        '*Nauczyciele* mają teraz zebranie, proszę chwilę poczekać.',
        'У учителей сейчас собрание, подождите, пожалуйста.',
        'The teachers are in a meeting, please wait a moment.',
      ],
      [
        'Dobry *nauczyciel* umie wytłumaczyć to samo na trzy sposoby.',
        'Хороший учитель умеет объяснить одно и то же тремя способами.',
        'A good teacher can explain the same thing in three ways.',
      ],
      [
        'Profesor uważa się za świetnego *nauczyciela*, bo nikt mu nie przerywa. Śpią.',
        'Профессор считает себя отличным преподавателем: его никто не перебивает. Все спят.',
        'The professor thinks he’s a great teacher because nobody interrupts him. They’re asleep.',
      ],
    ],
    [
      ['*nauczyciel* z powołania', 'учитель по призванию', 'a born teacher'],
      ['*nauczyciele* i uczniowie', 'учителя и ученики', 'teachers and pupils'],
    ],
    [
      'Преподаватель в вузе – wykładowca, а не nauczyciel: так говорят о школе и курсах.',
      'A university lecturer is wykładowca.',
    ]
  ),
  dawny: page(
    [
      'Taki, który był kiedyś, dużo wcześniej niż dziś.',
      'Из времени, которое давно прошло.',
      'From a time long before now.',
    ],
    [
      ['*dawny* znajomy', 'давний знакомый', 'an old acquaintance'],
      ['w *dawnej* Polsce', 'в старой Польше', 'in the Poland of the past'],
      ['historie z *dawnych* lat', 'истории о былых годах', 'stories from the old days'],
      ['*dawne* zwyczaje', 'старинные обычаи', 'old customs'],
      ['wrócić do *dawnej* formy', 'вернуться в прежнюю форму', 'to get back to your old form'],
    ],
    [
      [
        'W *dawnym* kinie jest teraz sklep, ale pachnie tam jeszcze popcornem.',
        'В бывшем кинотеатре теперь магазин, но там всё ещё пахнет попкорном.',
        'The old cinema is a shop now, but it still smells of popcorn.',
      ],
      [
        'Na zdjęciach widać *dawny* rynek, bez parkingu i z drzewami.',
        'На снимках – старая рыночная площадь: без парковки и с деревьями.',
        'The photos show the old market square, without a car park and with trees.',
      ],
      [
        'Po urlopie pan Rudek znów narzeka, czyli wrócił do *dawnych* nawyków.',
        'После отпуска Рудек снова ворчит, то есть вернулся к прежним привычкам.',
        'After his holiday Rudek is grumbling again, so he’s back to his old habits.',
      ],
    ],
    [
      ['po *dawnemu*', 'по-старому', 'as before'],
      ['*dawne* czasy', 'былые времена', 'the old days'],
    ],
    [
      'Dawny – это «прежний», а не «старый» о вещи или человеке: stary dom просто старый.',
      'Dawny means former or bygone, not old in age.',
    ]
  ),
  idealny: page(
    [
      'Taki, że nie da się nic poprawić.',
      'Такой, что улучшать нечего.',
      'So good that nothing could be improved.',
    ],
    [
      ['*idealny* moment', 'идеальный момент', 'the perfect moment'],
      ['*idealna* para', 'идеальная пара', 'a perfect couple'],
      ['w *idealnym* stanie', 'в идеальном состоянии', 'in perfect condition'],
      ['panuje *idealny* porządek', 'царит идеальный порядок', 'everything is perfectly tidy'],
      ['nie ma *idealnych* ludzi', 'идеальных людей не бывает', 'nobody is perfect'],
    ],
    [
      [
        'Sprzedam fotel w *idealnym* stanie, kot uważa inaczej.',
        'Продам кресло в идеальном состоянии, кот считает иначе.',
        'Armchair for sale in perfect condition, though the cat disagrees.',
      ],
      [
        'Ta zupa jest *idealna* na zimny dzień.',
        'Этот суп идеально подходит для холодного дня.',
        'This soup is perfect for a cold day.',
      ],
      [
        'Teodor ma *idealny* przedziałek i sprawdza go linijką.',
        'У Теодора идеальный пробор, и он проверяет его линейкой.',
        'Teodor has a perfect parting and checks it with a ruler.',
      ],
    ],
    [
      ['*idealny* pomysł', 'отличная идея', 'a perfect idea'],
      ['*idealne* warunki', 'идеальные условия', 'ideal conditions'],
    ]
  ),
  wrażenie: page(
    [
      'To, co myślisz albo czujesz zaraz po tym, jak coś zobaczysz.',
      'То, что чувствуешь и думаешь сразу после встречи с чем-то новым.',
      'What you think or feel just after meeting or seeing something.',
    ],
    [
      ['pierwsze *wrażenie*', 'первое впечатление', 'the first impression'],
      ['mam *wrażenie*, że', 'мне кажется, что', 'I get the feeling that'],
      ['pod *wrażeniem*', 'под впечатлением', 'impressed'],
      ['pełen *wrażeń*', 'полный впечатлений', 'full of new experiences'],
      ['podzielić się *wrażeniami*', 'поделиться впечатлениями', 'to share your impressions'],
    ],
    [
      [
        'Jestem pod *wrażeniem*: posprzątane i nawet znalazła się podłoga.',
        'Я под впечатлением: везде порядок, и даже пол нашёлся.',
        'I’m impressed: it’s all tidy and even the floor has turned up.',
      ],
      [
        'Po całym dniu *wrażeń* dzieci zasnęły w butach.',
        'После дня, полного впечатлений, дети уснули прямо в обуви.',
        'After a day full of excitement the children fell asleep with their shoes on.',
      ],
      [
        'Mam *wrażenie*, że skądś się znamy.',
        'Мне кажется, мы откуда-то знакомы.',
        'I have a feeling we know each other from somewhere.',
      ],
    ],
    [
      ['sprawiać *wrażenie* zajętego', 'казаться занятым', 'to seem busy'],
      ['zrobić dobre *wrażenie*', 'произвести хорошее впечатление', 'to make a good impression'],
    ],
    [
      '«Произвести впечатление на кого-то» – zrobić na kimś wrażenie: глагол zrobić, а после na – предложный падеж.',
      'You make it with robić, and na takes the locative: zrobić na kimś wrażenie.',
    ]
  ),
  służba: page(
    [
      'Praca dla ludzi albo państwa, na przykład w wojsku, w szpitalu, w straży pożarnej.',
      'Работа на людей или государство: в армии, в больнице, в пожарной охране.',
      'Work done for the public or the state, as in the army or a hospital.',
    ],
    [
      ['*służba* zdrowia', 'здравоохранение', 'the health service'],
      ['jestem na *służbie*', 'я на дежурстве', 'I’m on duty'],
      ['po *służbie*', 'после дежурства', 'off duty'],
      ['odbyć *służbę* wojskową', 'отслужить в армии', 'to do military service'],
      ['*służby* miejskie', 'городские службы', 'the city services'],
    ],
    [
      [
        '*Służby* miejskie od rana odśnieżają główne ulice.',
        'Городские службы с утра чистят снег на главных улицах.',
        'The city services have been clearing snow from the main streets since morning.',
      ],
      [
        'Mój wujek przez wiele lat pracował w *służbie* zdrowia.',
        'Мой дядя много лет работал в здравоохранении.',
        'My uncle worked in the health service for many years.',
      ],
      [
        'Po *służbie* nasz strażak gotuje najlepszą zupę w okolicy.',
        'После дежурства наш пожарный варит лучший суп в округе.',
        'Off duty, our firefighter makes the best soup around.',
      ],
    ],
    [
      ['pełnić *służbę*', 'нести службу, дежурить', 'to be on duty'],
      ['lata *służby*', 'годы службы', 'years of service'],
    ],
    [
      '«Служба» в значении «работа в офисе» – praca; «служба поддержки» – obsługa klienta или infolinia.',
      'An office job is praca; customer service is obsługa klienta.',
    ]
  ),
  mowa: page(
    [
      'To, że człowiek umie mówić, sam sposób mówienia albo przemówienie.',
      'Умение говорить, манера речи или выступление перед людьми.',
      'The ability to speak, the way of speaking, or a speech.',
    ],
    [
      ['*mowa* ojczysta', 'родной язык', 'your mother tongue'],
      ['nie ma *mowy*', 'и речи быть не может', 'no way'],
      ['w *mowie* i piśmie', 'устно и письменно', 'in speech and writing'],
      ['wygłosić *mowę*', 'произнести речь', 'to give a speech'],
      ['piękna polska *mowa*', 'красивая польская речь', 'beautiful Polish speech'],
    ],
    [
      [
        'Jeszcze jeden pies? Nie ma *mowy*!',
        'Ещё одна собака? Об этом не может быть и речи!',
        'Another dog? No way!',
      ],
      [
        'Na lekcji powtarzamy części *mowy*: rzeczownik, czasownik i resztę.',
        'На уроке мы повторяем части речи: существительное, глагол и остальные.',
        'In class we’re revising the parts of speech: noun, verb and the rest.',
      ],
      [
        'Dzejson wygłosił *mowę* o szamponie i wszyscy słuchali z szacunkiem.',
        'Джейсон произнёс речь о шампуне, и все слушали с уважением.',
        'Dzejson gave a speech about shampoo and everybody listened respectfully.',
      ],
    ],
    [
      ['o czym *mowa*?', 'о чём речь?', 'what are we talking about?'],
      ['*mowa* ciała', 'язык тела', 'body language'],
    ],
    [
      '«Речь идёт о том, что…» – обычно chodzi o to, że…, а не дословный перевод с mowa.',
      'For “the thing is” say chodzi o to, że…, not a phrase with mowa.',
    ]
  ),
  normalny: page(
    [
      'Taki jak zawsze, jak u większości. Bilet normalny to ten bez zniżki.',
      'Такой, как обычно и как у всех. Bilet normalny – это без скидки.',
      'As usual, as for most people. A bilet normalny is a full-price ticket.',
    ],
    [
      ['bilet *normalny*', 'полный билет', 'a full-price ticket'],
      ['*normalne* życie', 'нормальная жизнь', 'a normal life'],
      ['to *normalna* rzecz', 'это обычное дело', 'that’s perfectly normal'],
      ['w *normalnych* warunkach', 'в обычных условиях', 'under normal conditions'],
      ['proszę mówić *normalnym* głosem', 'говорите обычным голосом', 'speak in your normal voice'],
    ],
    [
      [
        'Poproszę dwa bilety *normalne* i jeden ulgowy.',
        'Два полных билета и один льготный, пожалуйста.',
        'Two full-price tickets and one concession, please.',
      ],
      [
        'To *normalne*, że przed egzaminem trochę się denerwujesz.',
        'Это нормально, что перед экзаменом ты немного нервничаешь.',
        'It’s normal to be a bit nervous before an exam.',
      ],
      [
        'W *normalnym* domu w salonie nie stoi rower, mówi ktoś, kto nie ma dzieci.',
        'В нормальном доме велосипед в гостиной не стоит, говорит тот, у кого нет детей.',
        'In a normal home there is no bike in the living room, says somebody with no children.',
      ],
    ],
    [
      ['w *normalnym* trybie', 'в обычном порядке', 'in the usual way'],
      ['*normalna* cena', 'обычная цена', 'the regular price'],
    ],
    [
      'В кассе bilet normalny – полный, а ulgowy – со скидкой. «Нормально» на «как дела?» – w porządku или dobrze.',
      'A bilet normalny is full price, ulgowy is reduced.',
    ]
  ),
  ponownie: page(
    [
      'Jeszcze raz. Tak mówi się w urzędach i komunikatach.',
      'Ещё раз. Так пишут в объявлениях и говорят в учреждениях.',
      'Once more. The word you meet in notices and offices.',
    ],
    [
      ['spróbuj *ponownie*', 'попробуй ещё раз', 'try again'],
      ['*ponownie* otwarte', 'снова открыто', 'open again'],
      ['proszę zadzwonić *ponownie*', 'перезвоните, пожалуйста', 'please call again'],
      ['został *ponownie* wybrany', 'он был переизбран', 'he was re-elected'],
      ['uruchom *ponownie*', 'перезапустить', 'restart'],
    ],
    [
      [
        'Po remoncie biblioteka będzie *ponownie* czynna od maja.',
        'После ремонта библиотека снова заработает с мая.',
        'After the repairs the library will reopen in May.',
      ],
      [
        'Numer jest zajęty, proszę spróbować *ponownie* za chwilę.',
        'Номер занят, попробуйте чуть позже.',
        'The number is busy, please try again in a moment.',
      ],
      [
        'Karolina *ponownie* zapowiedziała tę samą piosenkę, bo nikt nie zaprotestował.',
        'Каролина снова объявила ту же песню, ведь никто не возразил.',
        'Karolina announced the same song again, since nobody objected.',
      ],
    ],
    [
      ['*ponownie* przeczytać', 'перечитать', 'to read again'],
      ['*ponownie* otworzyć', 'снова открыть', 'to reopen'],
    ],
    [
      'В разговоре проще: znowu или jeszcze raz. Ponownie звучит официально.',
      'In conversation say znowu or jeszcze raz; ponownie is formal.',
    ]
  ),
  przeżyć: page(
    [
      'Doświadczyć czegoś, często mocno, albo po czymś trudnym dalej żyć.',
      'Испытать что-то, часто сильное, или выдержать и остаться в порядке.',
      'To go through something, often intense, or to come out of it alive.',
    ],
    [
      ['*przeżyć* przygodę', 'пережить приключение', 'to have an adventure'],
      ['*przeżyłam* coś pięknego', 'я пережила нечто прекрасное', 'I had a wonderful experience'],
      ['jakoś to *przeżyjemy*', 'как-нибудь переживём', 'we’ll survive somehow'],
      ['bardzo to *przeżywa*', 'он очень это переживает', 'he is taking it hard'],
      [
        '*przeżyli* razem pół wieku',
        'они прожили вместе полвека',
        'they spent half a century together',
      ],
    ],
    [
      [
        'Bez kawy do południa nie *przeżyję*, mówi Karolina co rano.',
        'Без кофе я не доживу до полудня, говорит Каролина каждое утро.',
        'Without coffee I won’t survive till noon, Karolina says every morning.',
      ],
      [
        'Dziadkowie *przeżyli* w tej kamienicy ponad czterdzieści lat.',
        'Бабушка с дедушкой прожили в этом доме больше сорока лет.',
        'My grandparents lived in this building for over forty years.',
      ],
      [
        'Nie *przeżywaj* tak, to tylko plama na obrusie.',
        'Не переживай так, это всего лишь пятно на скатерти.',
        'Don’t take it so hard, it’s only a stain on the tablecloth.',
      ],
    ],
    [
      ['*przeżyć* szok', 'испытать шок', 'to get a shock'],
      ['*przeżywać* na nowo', 'переживать заново', 'to relive'],
    ],
    [
      '«Я переживаю, что опоздаем» – martwię się. Przeżywać – глубоко проживать событие, всегда что-то.',
      '“I’m worried” is martwię się; przeżywać takes an object or means to take something hard.',
    ]
  ),
  całkowicie: page(
    [
      'Na sto procent, w całości, bez wyjątków.',
      'На все сто, целиком, без исключений.',
      'A hundred per cent, the whole of it, with no exceptions.',
    ],
    [
      ['*całkowicie* się zgadzam', 'полностью согласен', 'I completely agree'],
      ['*całkowicie* nowy', 'совершенно новый', 'completely new'],
      ['*całkowicie* za darmo', 'абсолютно бесплатно', 'completely free'],
      [
        'to *całkowicie* zmienia sprawę',
        'это полностью меняет дело',
        'that changes things completely',
      ],
      ['*całkowicie* zapomniałem', 'я совсем забыл', 'I completely forgot'],
    ],
    [
      [
        'Ulica jest *całkowicie* zamknięta, trzeba jechać objazdem.',
        'Улица полностью закрыта, надо ехать в объезд.',
        'The street is completely closed, you have to take the diversion.',
      ],
      [
        'Ta zmiana grafiku jest *całkowicie* bez sensu, więc na pewno przejdzie.',
        'Это изменение в графике совершенно бессмысленно, значит, точно примут.',
        'This change to the rota makes no sense at all, so it’s bound to go through.',
      ],
      [
        'Proszę *całkowicie* wyłączyć urządzenie przed czyszczeniem.',
        'Перед чисткой полностью выключите прибор.',
        'Please switch the device off completely before cleaning.',
      ],
    ],
    [
      ['*całkowicie* pewny', 'полностью уверен', 'completely sure'],
      ['*całkowicie* inaczej', 'совсем по-другому', 'completely differently'],
    ]
  ),
  armia: page(
    [
      'Wojsko: wielu żołnierzy. Także żartem: bardzo duża grupa.',
      'Войско, множество солдат. А в шутку – просто огромная толпа.',
      'A large body of soldiers. Jokingly, any huge crowd.',
    ],
    [
      ['służyć w *armii*', 'служить в армии', 'to serve in the army'],
      ['cała *armia*', 'целая армия', 'a whole army'],
      ['dowódca *armii*', 'командующий армией', 'the army commander'],
      ['wysłać *armię*', 'отправить армию', 'to send an army'],
      ['dwie *armie*', 'две армии', 'two armies'],
    ],
    [
      [
        'W muzeum jest wystawa o rzymskiej *armii*.',
        'В музее выставка о римской армии.',
        'The museum has an exhibition about the Roman army.',
      ],
      [
        'Na wyprzedaż ruszyła cała *armia* ludzi z wózkami.',
        'На распродажу двинулась целая армия людей с тележками.',
        'A whole army of people with trolleys marched on the sale.',
      ],
      [
        'Według wiadomości *armia* pomaga mieszkańcom po powodzi.',
        'По сообщениям новостей, армия помогает жителям после наводнения.',
        'According to the news, the army is helping residents after the flood.',
      ],
    ],
    [
      ['zawodowa *armia*', 'профессиональная армия', 'a professional army'],
      ['cała *armia* pomocników', 'целая армия помощников', 'a whole army of helpers'],
    ],
    [
      '«Пойти в армию» – обычно iść do wojska: в разговоре wojsko встречается чаще, чем armia.',
      '“To join the army” is usually iść do wojska.',
    ]
  ),
  bądź: page(
    [
      'Rozkaz od „być”. W oficjalnym języku także „albo”.',
      'Повелительное от «быть». А в официальной речи значит «или».',
      'The imperative of “być”. In formal language it also means “or”.',
    ],
    [
      ['*bądź* cicho', 'тише', 'be quiet'],
      ['*bądź* dobrej myśli', 'не вешай нос', 'stay positive'],
      ['*bądź* na czas', 'приходи вовремя', 'be on time'],
      ['*bądź* sobą', 'будь собой', 'be yourself'],
      ['w poniedziałek *bądź* we wtorek', 'в понедельник или во вторник', 'on Monday or Tuesday'],
    ],
    [
      [
        '*Bądź* o ósmej pod kinem, a ja postaram się być o wpół do dziewiątej.',
        'Будь в восемь у кино, а я постараюсь быть в половине девятого.',
        'Be outside the cinema at eight, and I’ll try to be there at half past.',
      ],
      [
        'Proszę przysłać skan *bądź* zdjęcie dokumentu.',
        'Пришлите, пожалуйста, скан или фото документа.',
        'Please send a scan or a photo of the document.',
      ],
      [
        '*Bądź* co bądź, to ja upiekłam ten sernik.',
        'Как-никак, этот чизкейк пекла я.',
        'After all, I’m the one who baked that cheesecake.',
      ],
    ],
    [
      ['*bądź* co bądź', 'как-никак', 'after all'],
      ['nie *bądź* taki', 'ну не вредничай', 'oh, don’t be like that'],
    ],
    [
      '«Будь здоров!» после чихания – na zdrowie! Bądź zdrów – устаревшее «всего хорошего».',
      'After a sneeze say na zdrowie; bądź zdrów is an old-fashioned goodbye.',
    ]
  ),
  test: page(
    [
      'Sprawdzenie, czy coś działa albo czy ktoś coś umie.',
      'Проверка: работает ли вещь или знает ли человек.',
      'A check of whether something works or whether somebody knows something.',
    ],
    [
      ['rozwiązać *test*', 'решить тест', 'to do a test'],
      ['wynik *testu*', 'результат теста', 'the test result'],
      ['pytanie na *teście*', 'вопрос в тесте', 'a question on the test'],
      ['*testy* na prawo jazdy', 'тесты на водительские права', 'the driving theory tests'],
      ['przed *testem*', 'перед тестом', 'before the test'],
    ],
    [
      [
        'Na *teście* można mieć długopis i nadzieję, ściągi nie.',
        'На тесте разрешены ручка и надежда, шпаргалки – нет.',
        'In the test you may have a pen and hope, but no crib sheets.',
      ],
      [
        'Wyniki *testu* wyślemy mailem w ciągu tygodnia.',
        'Результаты теста вышлем по электронной почте в течение недели.',
        'We will email the test results within a week.',
      ],
      [
        'Nowa kanapa musi przejść *test*: czy pan Rudek na niej zaśnie.',
        'Новый диван должен пройти тест: уснёт ли на нём Рудек.',
        'The new sofa has to pass a test: will Rudek fall asleep on it?',
      ],
    ],
    [
      ['zdać *test*', 'сдать тест', 'to pass a test'],
      ['*test* wielokrotnego wyboru', 'тест с вариантами ответов', 'a multiple-choice test'],
    ],
    [
      '«Сдавать» тест в процессе – pisać test; zdać test значит уже успешно сдать.',
      'Pisać test is to sit it; zdać test means to pass it.',
    ]
  ),
  sześć: page(
    [
      'Liczba, która jest po piątce i przed siódemką.',
      'Число после пяти и перед семью.',
      'The number after five and before seven.',
    ],
    [
      ['*sześć* jajek', 'шесть яиц', 'six eggs'],
      ['po *sześciu* latach', 'через шесть лет', 'after six years'],
      ['do *sześciu* osób', 'до шести человек', 'up to six people'],
      ['z *sześcioma* walizkami', 'с шестью чемоданами', 'with six suitcases'],
      ['*sześć* razy', 'шесть раз', 'six times'],
    ],
    [
      [
        'Po *sześciu* godzinach snu mam energię najwyżej na jedną.',
        'После шести часов сна сил мне хватает максимум на один.',
        'After six hours’ sleep I have enough energy for one at most.',
      ],
      [
        'Autobus przyjeżdża za *sześć* minut, czyli zdążysz kupić bilet.',
        'Автобус придёт через шесть минут, так что успеешь купить билет.',
        'The bus comes in six minutes, so you have time to buy a ticket.',
      ],
      [
        'Winda nie działa już *sześć* dni, a mieszkamy na samej górze.',
        'Лифт не работает уже шесть дней, а мы живём на самом верху.',
        'The lift has been out of order for six days, and we live right at the top.',
      ],
    ],
    [
      ['za *sześć* szósta', 'без шести шесть', 'six minutes to six'],
      ['*sześć* sztuk', 'шесть штук', 'six of them'],
    ],
    [
      'После sześć – родительный мн. ч.: sześć jajek. О мужчинах – sześciu: przyszło sześciu panów.',
      'It takes the genitive plural, and men get sześciu: przyszło sześciu panów.',
    ]
  ),
  wstać: page(
    [
      'Podnieść się z łóżka albo z krzesła.',
      'Подняться с кровати или со стула.',
      'To rise from a bed or a chair.',
    ],
    [
      ['*wstać* wcześnie', 'встать рано', 'to get up early'],
      ['*wstanę* o siódmej', 'встану в семь', 'I’ll get up at seven'],
      ['*wstawaj*!', 'вставай!', 'get up!'],
      ['*wstał* od stołu', 'он встал из-за стола', 'he got up from the table'],
      ['codziennie *wstaję* o szóstej', 'каждый день встаю в шесть', 'I get up at six every day'],
    ],
    [
      [
        'W niedzielę nikt u nas nie *wstaje* przed dziesiątą, nawet budzik.',
        'В воскресенье у нас никто не встаёт раньше десяти, даже будильник.',
        'On Sundays nobody here gets up before ten, not even the alarm clock.',
      ],
      [
        'Kiedy weszła pani dyrektor, wszyscy *wstali* z krzeseł.',
        'Когда вошла директриса, все встали со стульев.',
        'When the head came in, everybody stood up.',
      ],
      [
        'Słońce *wstaje* o tej porze roku bardzo późno.',
        'В это время года солнце встаёт очень поздно.',
        'The sun rises very late at this time of year.',
      ],
    ],
    [
      ['*wstać* lewą nogą', 'встать не с той ноги', 'to get out of bed on the wrong side'],
      ['*wstać* o świcie', 'встать на рассвете', 'to get up at dawn'],
    ],
    [
      'Встать не с той ноги – wstać lewą nogą. «Встать в очередь» – stanąć w kolejce, а не wstać.',
      'To join a queue is stanąć w kolejce.',
    ]
  ),
  zapewnić: page(
    [
      'Sprawić, że ktoś coś ma. Albo powiedzieć z pewnością, że tak będzie.',
      'Сделать так, чтобы у кого-то что-то было. Или твёрдо уверить.',
      'To see that somebody gets something. Or to say firmly that it’s so.',
    ],
    [
      ['*zapewniamy* nocleg', 'мы обеспечиваем ночлег', 'we provide accommodation'],
      ['*zapewnił* nas, że zdąży', 'он заверил нас, что успеет', 'he assured us he’d make it'],
      [
        'praca *zapewni* jej spokój',
        'работа даст ей спокойствие',
        'the job will give her peace of mind',
      ],
      ['*zapewniam* cię', 'уверяю тебя', 'I assure you'],
      ['firma *zapewnia* laptop', 'фирма выдаёт ноутбук', 'the company provides a laptop'],
    ],
    [
      [
        'Sprzedawca *zapewniał*, że te spodnie się rozciągną. Czekamy.',
        'Продавец уверял, что эти брюки растянутся. Ждём.',
        'The assistant assured us these trousers would stretch. We’re waiting.',
      ],
      [
        'Szkoła *zapewnia* uczniom darmowe podręczniki.',
        'Школа обеспечивает учеников бесплатными учебниками.',
        'The school provides pupils with free textbooks.',
      ],
      [
        '*Zapewniam* panią, że drukarka jeszcze rano działała.',
        'Уверяю вас, утром принтер ещё работал.',
        'I assure you the printer was working this morning.',
      ],
    ],
    [
      ['*zapewnić* bezpieczeństwo', 'обеспечить безопасность', 'to ensure safety'],
      ['*zapewnić* sobie miejsce', 'обеспечить себе место', 'to secure a place for yourself'],
    ],
    [
      'Сначала кому, потом что: zapewnić gościom nocleg. По-русски наоборот: обеспечить гостей ночлегом.',
      'The person is dative and the thing accusative: zapewnić gościom nocleg.',
    ]
  ),
  polityka: page(
    [
      'Sprawy rządzenia państwem. Także sposób działania firmy albo urzędu.',
      'Всё об управлении государством. А ещё правила, по которым действует фирма.',
      'Matters of governing a country. Also the way a firm or office acts.',
    ],
    [
      ['*polityka* zagraniczna', 'внешняя политика', 'foreign policy'],
      [
        'nie interesuję się *polityką*',
        'я не интересуюсь политикой',
        'I’m not interested in politics',
      ],
      ['program o *polityce*', 'передача о политике', 'a programme about politics'],
      ['*polityka* firmy', 'политика компании', 'company policy'],
      ['świat *polityki*', 'мир политики', 'the world of politics'],
    ],
    [
      [
        'Na studiach Teodor chodził na wykłady o *polityce* europejskiej.',
        'В университете Теодор ходил на лекции о европейской политике.',
        'At university Teodor went to lectures on European policy.',
      ],
      [
        'Zwrot po terminie? Niestety, taka jest *polityka* sklepu.',
        'Возврат после срока? Увы, такие правила магазина.',
        'A late return? I’m afraid that’s the shop’s policy.',
      ],
      [
        'Proszę zaakceptować *politykę* prywatności.',
        'Примите, пожалуйста, политику конфиденциальности.',
        'Please accept the privacy policy.',
      ],
    ],
    [
      ['*polityka* prywatności', 'политика конфиденциальности', 'a privacy policy'],
      ['*polityka* rodzinna', 'семейная политика', 'family policy'],
    ],
    [
      '«Политик» – polityk. Ударение в обоих словах на li: po-LI-tyk, po-LI-ty-ka.',
      'A politician is polityk. Stress li in both words: po-LI-tyk, po-LI-ty-ka.',
    ]
  ),
  zabawny: page(
    [
      'Taki, że chce się śmiać albo przynajmniej uśmiechnąć.',
      'Такой, что хочется смеяться или хотя бы улыбнуться.',
      'Something that makes you laugh, or at least smile.',
    ],
    [
      ['*zabawna* historia', 'забавная история', 'a funny story'],
      ['to nie jest *zabawne*', 'это не смешно', 'that isn’t funny'],
      ['w *zabawny* sposób', 'забавным образом', 'in an amusing way'],
      ['z *zabawną* miną', 'с забавным выражением лица', 'with a funny look on one’s face'],
      ['kilka *zabawnych* pomyłek', 'несколько смешных ошибок', 'a few funny mistakes'],
    ],
    [
      [
        '*Zabawne*, że szukał okularów, które miał na nosie.',
        'Забавно, что он искал очки, которые были у него на носу.',
        'It’s funny that he was looking for the glasses that were on his nose.',
      ],
      [
        'Opowiedz coś *zabawnego*, bo do końca dyżuru jeszcze godzina.',
        'Расскажи что-нибудь смешное, до конца смены ещё час.',
        'Tell me something funny, there’s still an hour left of the shift.',
      ],
      [
        'Mój wujek uważa, że jest *zabawny*, i nikt nie ma serca tego zmieniać.',
        'Мой дядя считает себя остряком, и ни у кого не хватает духу его разубеждать.',
        'My uncle thinks he’s funny, and nobody has the heart to change that.',
      ],
    ],
    [
      ['*zabawny* zbieg okoliczności', 'забавное совпадение', 'a funny coincidence'],
      ['coś *zabawnego*', 'что-то смешное', 'something funny'],
    ]
  ),
  dokument: page(
    [
      'Kartka albo plik z oficjalną treścią. Także dowód, kim jesteś.',
      'Бумага или файл с официальным содержанием. А ещё удостоверение личности.',
      'A paper or file with official content. Also something that shows who you are.',
    ],
    [
      ['ważny *dokument*', 'важный документ', 'an important document'],
      ['komplet *dokumentów*', 'полный пакет документов', 'a full set of documents'],
      ['w tym *dokumencie*', 'в этом документе', 'in this document'],
      ['brak *dokumentu*', 'отсутствие документа', 'a missing document'],
      ['z *dokumentami* w ręku', 'с документами в руках', 'with the documents in hand'],
    ],
    [
      [
        'Do wniosku trzeba dołączyć *dokumenty* potwierdzające pobyt.',
        'К заявлению нужно приложить документы, подтверждающие пребывание.',
        'You must attach documents confirming your stay to the application.',
      ],
      [
        'Zapomniałem *dokumentów*, więc zamiast paczki z poczty mam tylko spacer.',
        'Документы остались дома, так что вместо посылки с почты – только прогулка.',
        'I forgot my documents, so instead of a parcel from the post office I just got a walk.',
      ],
      [
        'Czy mogę zobaczyć pana *dokument* tożsamości?',
        'Можно ваше удостоверение личности?',
        'May I see your ID?',
      ],
    ],
    [
      ['*dokument* tożsamości', 'удостоверение личности', 'an ID document'],
      ['złożyć *dokumenty*', 'подать документы', 'to submit documents'],
    ],
    [
      'Ударение на предпоследний слог: do-KU-ment, а не на конец, как в русском.',
      'Stress the middle syllable: do-KU-ment.',
    ]
  ),
  niesamowity: page(
    [
      'Tak niezwykły, że aż trudno uwierzyć.',
      'Настолько необычный, что трудно поверить.',
      'So unusual that it’s hard to believe.',
    ],
    [
      ['*niesamowita* historia', 'невероятная история', 'an amazing story'],
      ['to *niesamowite*', 'это потрясающе', 'that’s incredible'],
      ['*niesamowity* widok', 'потрясающий вид', 'a stunning view'],
      ['z *niesamowitą* energią', 'с невероятной энергией', 'with incredible energy'],
      [
        'pełen *niesamowitych* przygód',
        'полный невероятных приключений',
        'full of amazing adventures',
      ],
    ],
    [
      [
        'Z naszego pokoju w górach był *niesamowity* widok na dolinę.',
        'Из нашей комнаты в горах открывался потрясающий вид на долину.',
        'From our room in the mountains there was a stunning view of the valley.',
      ],
      [
        'To *niesamowite*, jak szybko rośnie mój stos prania.',
        'Поразительно, как быстро растёт моя гора стирки.',
        'It’s amazing how fast my pile of washing grows.',
      ],
      [
        'Profesor ma *niesamowitą* pamięć do dat i żadnej do okien, które otworzył.',
        'У профессора невероятная память на даты и никакой – на окна, которые он открыл.',
        'The professor has an amazing memory for dates and none for windows left open.',
      ],
    ],
    [
      ['*niesamowite* wrażenie', 'потрясающее впечатление', 'an amazing impression'],
      ['*niesamowita* okazja', 'невероятная возможность', 'an amazing chance'],
    ]
  ),
  suma: page(
    [
      'Wynik dodawania albo jakaś ilość pieniędzy.',
      'Результат сложения или какое-то количество денег.',
      'The result of adding, or an amount of money.',
    ],
    [
      ['duża *suma*', 'крупная сумма', 'a large sum'],
      ['za niewielką *sumę*', 'за небольшую сумму', 'for a small sum'],
      ['w *sumie*', 'в общем, всего', 'all in all'],
      ['różnica tych *sum*', 'разница этих сумм', 'the difference between these sums'],
      ['nie mam takiej *sumy*', 'у меня нет такой суммы', 'I haven’t got that much'],
    ],
    [
      [
        'Proszę wpisać *sumę* słownie, tak jak w banku.',
        'Впишите сумму прописью, как в банке.',
        'Please write the sum in words, as at the bank.',
      ],
      [
        'W *sumie* wyjazd się udał, tylko bez jednej walizki.',
        'В общем, поездка удалась, только без одного чемодана.',
        'All in all the trip went well, just one suitcase short.',
      ],
      [
        'Zebraliśmy na prezent sporą *sumę* i teraz nikt nie wie, co kupić.',
        'Мы собрали на подарок приличную сумму, и теперь никто не знает, что купить.',
        'We collected a good sum for the present, and now nobody knows what to buy.',
      ],
    ],
    [
      ['*suma* ubezpieczenia', 'страховая сумма', 'the sum insured'],
      ['okrągła *suma*', 'круглая сумма', 'a round sum'],
    ],
    [
      '«В сумме, в общем» – w sumie. Количество денег часто kwota: na jaką kwotę?',
      'W sumie also means “on the whole”; for an amount on a bill people say kwota.',
    ]
  ),
  scena: page(
    [
      'Podwyższenie, na którym się występuje. Także fragment filmu albo awantura.',
      'Возвышение, где выступают. А ещё эпизод фильма или скандал.',
      'The raised floor where people perform. Also a part of a film, or a row.',
    ],
    [
      ['wyjść na *scenę*', 'выйти на сцену', 'to go on stage'],
      ['za *sceną*', 'за сценой', 'behind the stage'],
      ['ostatnia *scena* filmu', 'последняя сцена фильма', 'the last scene of the film'],
      ['nie rób *scen*', 'не устраивай сцен', 'don’t make a scene'],
      ['na *scenie*', 'на сцене', 'on stage'],
    ],
    [
      [
        'Pan Rudek zasnął, zanim na *scenie* zapaliło się światło. Obudził go dopiero bis.',
        'Рудек уснул раньше, чем на сцене зажёгся свет. Разбудил его только бис.',
        'Rudek nodded off before the stage lights came up. Only the encore woke him.',
      ],
      [
        'Tę *scenę* z pociągiem nakręcili w naszym mieście.',
        'Эту сцену с поездом сняли в нашем городе.',
        'That scene with the train was filmed in our town.',
      ],
      [
        'Przed sklepem rozegrała się *scena*: mały człowiek i duży dinozaur w pudełku.',
        'У магазина разыгралась сцена: маленький человек и большой динозавр в коробке.',
        'A scene unfolded outside the shop: a small person and a large boxed dinosaur.',
      ],
    ],
    [
      ['główna *scena* festiwalu', 'главная сцена фестиваля', 'the festival’s main stage'],
      ['zejść ze *sceny*', 'уйти со сцены', 'to leave the stage'],
    ],
    [
      '«Зрительный зал» – widownia, а scena – только то место, где играют.',
      'The audience seats are the widownia; the scena is where they act.',
    ]
  ),
};
