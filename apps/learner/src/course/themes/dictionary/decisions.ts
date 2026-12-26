import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'podjąć decyzję': page(
    [
      'Pomyśleć i wybrać jedno z kilku wyjść.',
      'Всё взвесить и выбрать что-то одно.',
      'To weigh things up and choose one option.',
    ],
    [
      ['muszę *podjąć decyzję*', 'мне нужно принять решение', 'I have to make a decision'],
      ['*podjęli decyzję* o ślubie', 'они решили пожениться', 'they’ve decided to get married'],
      [
        'kto tu *podejmuje decyzje*?',
        'кто здесь принимает решения?',
        'who makes the decisions here?',
      ],
      ['jutro *podejmiemy decyzję*', 'завтра мы примем решение', 'we’ll decide tomorrow'],
      ['*podjęłam trudną decyzję*', 'я приняла трудное решение', 'I’ve made a hard decision'],
    ],
    [
      [
        'Zanim *podejmiesz decyzję*, przeczytaj umowę do końca, także to, co napisano drobnym drukiem.',
        'Прежде чем принять решение, дочитай договор до конца, и мелкий шрифт тоже.',
        'Before you decide, read the contract to the end, small print included.',
      ],
      [
        'Komisja *podejmie decyzję* w ciągu czternastu dni i powiadomi panią listownie.',
        'Комиссия примет решение в течение четырнадцати дней и сообщит вам письмом.',
        'The board will make a decision within fourteen days and inform you by letter.',
      ],
      [
        'Dzieci *podjęły decyzję*, że będziemy mieć psa. Nam zostały spacery.',
        'Дети приняли решение: у нас будет собака. Нам остались прогулки.',
        'The children decided we’re getting a dog. The walks are left to us.',
      ],
    ],
    [
      ['*podjąć decyzję* o przeprowadzce', 'принять решение о переезде', 'to decide to move house'],
      ['*podjąć szybką decyzję*', 'принять быстрое решение', 'to make a quick decision'],
    ],
    [
      '«Принять решение» – podjąć, а не przyjąć. О чём – o и предложный: decyzja o wyjeździe.',
      '“To make a decision” is podjąć, not robić. What it’s about takes o with the locative: decyzja o wyjeździe.',
    ]
  ),
  'popełnić błąd': page(
    [
      'Zrobić coś źle, chociaż wcale się tego nie chciało.',
      'Сделать что-то не так, хотя и не нарочно.',
      'To get something wrong without meaning to.',
    ],
    [
      ['każdy *popełnia błędy*', 'все ошибаются', 'everybody makes mistakes'],
      ['chyba *popełniłam błąd*', 'кажется, я совершила ошибку', 'I think I’ve made a mistake'],
      [
        '*popełnił błąd* w obliczeniach',
        'он ошибся в расчётах',
        'he made a mistake in the calculations',
      ],
      ['łatwo tu *popełnić błąd*', 'здесь легко ошибиться', 'it’s easy to go wrong here'],
      ['nie *popełniaj moich błędów*', 'не повторяй моих ошибок', 'don’t make the mistakes I made'],
    ],
    [
      [
        'Jeśli *popełniłem błąd* w formularzu, to czy mogę go jeszcze poprawić?',
        'Если я допустил ошибку в бланке, её ещё можно исправить?',
        'If I’ve made a mistake on the form, can I still correct it?',
      ],
      [
        '*Popełniliśmy błąd* i zapytaliśmy profesora, jak mu minął dzień. Autobus już odjechał.',
        'Мы допустили ошибку и спросили профессора, как прошёл его день. Автобус уже ушёл.',
        'We made the mistake of asking the professor how his day had been. The bus has gone.',
      ],
      [
        'Kto nic nie robi, ten nie *popełnia błędów*. Dlatego leżę na kanapie.',
        'Кто ничего не делает, тот не ошибается. Поэтому я лежу на диване.',
        'People who do nothing make no mistakes. That’s why I’m lying on the sofa.',
      ],
    ],
    [
      ['*popełnić poważny błąd*', 'совершить серьёзную ошибку', 'to make a serious mistake'],
      [
        '*popełnić błąd* ortograficzny',
        'сделать орфографическую ошибку',
        'to make a spelling mistake',
      ],
    ],
    [
      'Zrobić błąd тоже говорят, но в сочинении и на экзамене лучше popełnić błąd. С nie – родительный: nie popełnij błędu.',
      'People do say zrobić błąd, but in an essay popełnić błąd is better. After nie comes the genitive: nie popełnij błędu.',
    ]
  ),
  'ponieść porażkę': page(
    [
      'Przegrać albo nie dostać tego, o co się walczyło.',
      'Проиграть или не добиться того, за что боролись.',
      'To lose, or not to get what you were fighting for.',
    ],
    [
      [
        'tym razem *ponieśliśmy porażkę*',
        'на этот раз мы потерпели неудачу',
        'this time we failed',
      ],
      ['*poniósł porażkę* w wyborach', 'он проиграл выборы', 'he lost the election'],
      ['boję się *ponieść porażkę*', 'я боюсь неудачи', 'I’m afraid of failing'],
      [
        '*poniosła porażkę*, ale walczy dalej',
        'она потерпела неудачу, но не сдаётся',
        'she failed, but she’s fighting on',
      ],
      ['nikt nie lubi *ponosić porażek*', 'никто не любит проигрывать', 'nobody likes to fail'],
    ],
    [
      [
        'Nasza drużyna *poniosła porażkę* na własnym boisku, dwa do trzech.',
        'Наша команда проиграла на своём поле со счётом два – три.',
        'Our team lost on its home ground, two to three.',
      ],
      [
        'Firma *poniosła porażkę* na polskim rynku i po roku zamknęła ostatni sklep.',
        'Фирма потерпела неудачу на польском рынке и через год закрыла последний магазин.',
        'The company failed on the Polish market and closed its last shop after a year.',
      ],
      [
        'Próbowałem złożyć prześcieradło z gumką i *poniosłem porażkę*. Teraz to jest kula.',
        'Я попытался сложить простыню на резинке и потерпел поражение. Теперь это шар.',
        'I tried to fold a fitted sheet and was defeated. Now it’s a ball.',
      ],
    ],
    [
      ['*ponieść porażkę* w finale', 'проиграть в финале', 'to lose in the final'],
      ['*ponieść porażkę* na całej linii', 'потерпеть полный провал', 'to fail completely'],
    ],
    [
      'Porażka идёт с глаголом ponieść, а sukces – с odnieść: они похожи, разница только в приставке.',
      'Porażka goes with ponieść and sukces with odnieść: the verbs look alike, only the prefix is different.',
    ]
  ),
  'ponieść konsekwencje': page(
    [
      'Zrobić coś, a potem samemu za to zapłacić.',
      'Что-то натворить, а потом самому за это расплачиваться.',
      'To do something and then have to pay for it yourself.',
    ],
    [
      [
        'ktoś musi *ponieść konsekwencje*',
        'кто-то должен за это ответить',
        'somebody has to face the consequences',
      ],
      [
        '*poniosą konsekwencje* swoich decyzji',
        'они ответят за свои решения',
        'they’ll bear the consequences of their decisions',
      ],
      [
        'ja *ponoszę konsekwencje*, a ty się śmiejesz',
        'расплачиваюсь я, а ты смеёшься',
        'I pay for it and you laugh',
      ],
      ['nie *poniósł żadnych konsekwencji*', 'ему это сошло с рук', 'he got away with it'],
    ],
    [
      [
        'Jeśli zerwie pani umowę przed terminem, *poniesie pani konsekwencje* finansowe.',
        'Если вы расторгнете договор досрочно, вас ждут финансовые последствия.',
        'If you break the contract early, there will be financial consequences.',
      ],
      [
        'Powiedziałam Karolinie, że lubię jej radiowe żarty, i *ponoszę konsekwencje*: dzwoni z każdym nowym.',
        'Я сказала Каролине, что мне нравятся её шутки на радио, и теперь расплачиваюсь: она звонит с каждой новой.',
        'I told Karolina I liked her radio jokes, and I’m facing the consequences: she rings me with every new one.',
      ],
      [
        'Dorosły człowiek sam *ponosi konsekwencje* swoich wyborów.',
        'Взрослый человек сам отвечает за последствия своего выбора.',
        'Adults bear the consequences of their own choices.',
      ],
    ],
    [
      ['*ponieść konsekwencje* błędu', 'расплатиться за ошибку', 'to pay for a mistake'],
      [
        '*ponieść konsekwencje* prawne',
        'понести ответственность по закону',
        'to face legal consequences',
      ],
    ],
    [
      'Wyciągnąć konsekwencje – это наказать кого-то другого, а ponieść konsekwencje – ответить самому.',
      'Wyciągnąć konsekwencje means to punish somebody else. Ponieść konsekwencje is to face them yourself.',
    ]
  ),
  'odnieść sukces': page(
    [
      'Zrobić coś tak dobrze, że inni to widzą i podziwiają.',
      'Сделать что-то так хорошо, что это видят и ценят другие.',
      'To do something so well that others notice and admire it.',
    ],
    [
      ['chcę *odnieść sukces*', 'я хочу добиться успеха', 'I want to succeed'],
      [
        '*odnieśliśmy sukces* dzięki wam',
        'мы добились успеха благодаря вам',
        'we succeeded thanks to you',
      ],
      [
        'ona *odnosi sukcesy* w sporcie',
        'она добивается успехов в спорте',
        'she is successful in sport',
      ],
      [
        'ten film *odniósł ogromny sukces*',
        'этот фильм имел огромный успех',
        'this film was a huge success',
      ],
    ],
    [
      [
        'Książka *odniosła sukces* i przetłumaczono ją na dwanaście języków.',
        'Книга имела успех, её перевели на двенадцать языков.',
        'The book was a success and was translated into twelve languages.',
      ],
      [
        'Szarlotka *odniosła sukces* na kiermaszu: po kwadransie sprzedawała już tylko serwetki.',
        'Шарлотка имела успех на ярмарке: через четверть часа продавала уже одни салфетки.',
        'Szarlotka was a success at the fair: after a quarter of an hour she had only napkins left to sell.',
      ],
      [
        'Żeby *odnieść sukces* w tej branży, trzeba znać ludzi i odbierać telefon.',
        'Чтобы добиться успеха в этой отрасли, надо знать людей и брать трубку.',
        'To succeed in this business you have to know people and answer your phone.',
      ],
    ],
    [
      [
        '*odnieść sukces* zawodowy',
        'добиться успеха в профессии',
        'to be successful in your career',
      ],
      ['szansa, żeby *odnieść sukces*', 'шанс добиться успеха', 'a chance to succeed'],
    ],
    [
      '«Иметь успех» – odnieść sukces, а не mieć sukces. О популярном фильме или товаре говорят и cieszyć się powodzeniem.',
      'Don’t say mieć sukces: it’s odnieść sukces. A popular film or product can also cieszyć się powodzeniem.',
    ]
  ),
  'osiągnąć cel': page(
    [
      'Dostać albo zrobić to, co się zaplanowało.',
      'Получить или сделать то, что было задумано.',
      'To get or do what you set out to.',
    ],
    [
      ['jak *osiągnąć cel*?', 'как достичь цели?', 'how do you reach your goal?'],
      ['wreszcie *osiągnęliśmy cel*', 'мы наконец достигли цели', 'we’ve finally reached our goal'],
      [
        '*osiągnę cel* do końca roku',
        'я достигну цели до конца года',
        'I’ll reach my goal by the end of the year',
      ],
      ['nie *osiągnęli celu*', 'они не достигли цели', 'they didn’t reach their goal'],
      [
        'ona *osiąga każdy cel*',
        'она добивается любой цели',
        'she achieves every goal she sets herself',
      ],
    ],
    [
      [
        'Żeby *osiągnąć cel*, podziel go na małe kroki.',
        'Чтобы достичь цели, раздели её на маленькие шаги.',
        'To reach your goal, break it down into small steps.',
      ],
      [
        'Zbiórka *osiągnęła cel*: w tydzień zebraliśmy pieniądze na nowy plac zabaw.',
        'Сбор достиг цели: за неделю мы собрали деньги на новую детскую площадку.',
        'The fundraiser reached its goal: in a week we raised the money for a new playground.',
      ],
      [
        'Reklama *osiągnęła cel*: nie mam ogrodu, ale mam już kosiarkę.',
        'Реклама достигла цели: сада у меня нет, зато газонокосилка уже есть.',
        'The advert achieved its goal: I have no garden, but I do have a lawnmower.',
      ],
    ],
    [
      ['*osiągnąć zamierzony cel*', 'достичь намеченной цели', 'to achieve the intended goal'],
      [
        '*osiągnąć cel* za wszelką cenę',
        'добиться цели любой ценой',
        'to reach a goal at any cost',
      ],
    ],
    [
      '«Достичь» требует родительного, а osiągnąć – винительного: osiągnąć cel. Родительный только с nie: nie osiągnąłem celu.',
      'Osiągnąć takes the accusative: osiągnąć cel. After nie it turns into the genitive: nie osiągnąłem celu.',
    ]
  ),
  'rozwiązać problem': page(
    [
      'Zrobić tak, żeby kłopotu już nie było.',
      'Сделать так, чтобы трудности больше не было.',
      'To make the trouble go away.',
    ],
    [
      ['*rozwiązaliśmy problem*', 'мы решили проблему', 'we’ve solved the problem'],
      [
        'trzeba *rozwiązać ten problem*',
        'эту проблему надо решить',
        'this problem has to be solved',
      ],
      ['to nie *rozwiązuje problemu*', 'это не решает проблемы', 'that doesn’t solve the problem'],
      [
        'płacz nie *rozwiąże problemu*',
        'слезами делу не поможешь',
        'crying won’t solve the problem',
      ],
      [
        '*rozwiąż problem*, zanim urośnie',
        'реши проблему, пока она не разрослась',
        'solve the problem before it grows',
      ],
    ],
    [
      [
        'Proszę wyłączyć i włączyć router, to zwykle *rozwiązuje problem*.',
        'Выключите и снова включите роутер, обычно это решает проблему.',
        'Please switch the router off and on again, that usually solves the problem.',
      ],
      [
        'Wspólnota mieszkaniowa *rozwiązała problem* z parkowaniem: każde miejsce ma teraz numer.',
        'Жильцы решили проблему с парковкой: у каждого места теперь есть номер.',
        'The residents’ association has solved the parking problem: every space now has a number.',
      ],
      [
        'Dzieci kłóciły się o ostatnie ciastko, więc tata *rozwiązał problem*. Było pyszne.',
        'Дети ссорились из-за последнего пирожного, и папа решил проблему. Было очень вкусно.',
        'The children were fighting over the last cake, so Dad solved the problem. It was delicious.',
      ],
    ],
    [
      [
        '*rozwiązać problem* raz na zawsze',
        'решить проблему раз и навсегда',
        'to solve a problem once and for all',
      ],
      ['wspólnie *rozwiązać problem*', 'решить проблему вместе', 'to solve a problem together'],
    ],
    [
      'Проблему и задачу решают – rozwiązać. А «решить что-то сделать» – zdecydować, postanowić.',
      '“To solve” a problem or a task is rozwiązać. “To decide” to do something is zdecydować or postanowić.',
    ]
  ),
  'wyciągnąć wnioski': page(
    [
      'Pomyśleć, co poszło nie tak, i nauczyć się czegoś na przyszłość.',
      'Подумать, что пошло не так, и чему-то на этом научиться.',
      'To think about what happened and learn something for next time.',
    ],
    [
      ['trzeba *wyciągnąć wnioski*', 'надо сделать выводы', 'we need to learn from this'],
      ['*wyciągnęliśmy wnioski*', 'мы сделали выводы', 'we’ve learnt our lesson'],
      [
        '*wyciągnij wnioski* z tej rozmowy',
        'сделай выводы из этого разговора',
        'learn something from this conversation',
      ],
      ['on nigdy nie *wyciąga wniosków*', 'он никогда не делает выводов', 'he never learns'],
      [
        'nie *wyciągaj pochopnych wniosków*',
        'не делай поспешных выводов',
        'don’t jump to conclusions',
      ],
    ],
    [
      [
        'Po nieudanej rozmowie kwalifikacyjnej *wyciągnęłam wnioski* i do następnej lepiej się przygotowałam.',
        'После неудачного собеседования я сделала выводы и к следующему подготовилась лучше.',
        'After a job interview that went badly I drew my conclusions and prepared better for the next one.',
      ],
      [
        'Z tak małej ankiety nie można *wyciągać wniosków* o całym kraju.',
        'По такому маленькому опросу нельзя делать выводы обо всей стране.',
        'You can’t draw conclusions about the whole country from such a small survey.',
      ],
      [
        'Profesor dwa razy wszedł w szklane drzwi i *wyciągnął wnioski*: teraz puka.',
        'Профессор дважды врезался в стеклянную дверь и сделал выводы: теперь он стучит.',
        'The professor walked into a glass door twice and learnt his lesson: now he knocks.',
      ],
    ],
    [
      ['*wyciągnąć wnioski* z błędów', 'сделать выводы из ошибок', 'to learn from your mistakes'],
      [
        '*wyciągnąć właściwe wnioski*',
        'сделать правильные выводы',
        'to draw the right conclusions',
      ],
    ],
    [
      'Выводы по-польски не «делают», а вытягивают: wyciągnąć, а не zrobić. Złożyć wniosek – это уже подать заявление.',
      'Conclusions are pulled out: wyciągnąć, not zrobić. Złożyć wniosek is something else: to submit an application.',
    ]
  ),
  'dojść do wniosku': page(
    [
      'Długo myśleć i w końcu coś zrozumieć albo postanowić.',
      'Долго думать и в конце концов что-то понять или решить.',
      'To think for a while and in the end understand or decide something.',
    ],
    [
      [
        '*doszliśmy do wniosku*, że warto',
        'мы пришли к выводу, что оно того стоит',
        'we came to the conclusion that it’s worth it',
      ],
      [
        '*doszedł do wniosku*, że woli wieś',
        'он пришёл к выводу, что в деревне ему лучше',
        'he came to the conclusion that he prefers the country',
      ],
      [
        'powoli *dochodzę do wniosku*, że to zły pomysł',
        'я понемногу прихожу к выводу, что это плохая идея',
        'I’m slowly coming to the conclusion that it’s a bad idea',
      ],
      [
        'naukowcy *doszli do innych wniosków*',
        'учёные пришли к другим выводам',
        'the scientists reached different conclusions',
      ],
      [
        'jeszcze *dojdziesz do tego wniosku*',
        'ты ещё придёшь к этому выводу',
        'you’ll come to that conclusion yet',
      ],
    ],
    [
      [
        'Autor artykułu *dochodzi do wniosku*, że miasta potrzebują więcej zieleni.',
        'Автор статьи приходит к выводу, что городам нужно больше зелени.',
        'The author of the article concludes that cities need more greenery.',
      ],
      [
        'Po tygodniu na diecie Dzejson *doszedł do wniosku*, że sałata to ozdoba.',
        'После недели на диете Джейсон пришёл к выводу, что салат – это украшение.',
        'After a week on a diet Dzejson came to the conclusion that lettuce is a decoration.',
      ],
      [
        'Porównaliśmy ceny i *doszliśmy do wniosku*, że taniej będzie pojechać pociągiem.',
        'Мы сравнили цены и пришли к выводу, что дешевле поехать на поезде.',
        'We compared prices and came to the conclusion that it’s cheaper to go by train.',
      ],
    ],
    [
      [
        '*dojść do tego samego wniosku*',
        'прийти к тому же выводу',
        'to come to the same conclusion',
      ],
      [
        'po namyśle *dojść do wniosku*',
        'поразмыслив, прийти к выводу',
        'to come to a conclusion after some thought',
      ],
    ],
    [
      '«Прийти к выводу» – dojść, а не przyjść, и после него do с родительным: do wniosku.',
      'It’s dojść, not przyjść, and it takes do with the genitive: dojść do wniosku.',
    ]
  ),
  'wziąć pod uwagę': page(
    [
      'Pamiętać o czymś, kiedy się planuje albo wybiera.',
      'Помнить о чём-то, когда планируешь или выбираешь.',
      'To bear something in mind while you plan or choose.',
    ],
    [
      ['*wezmę to pod uwagę*', 'я это учту', 'I’ll bear that in mind'],
      ['*weź pod uwagę* pogodę', 'учти погоду', 'take the weather into account'],
      [
        'nie *wzięli pod uwagę* kosztów',
        'они не учли расходы',
        'they didn’t take the costs into account',
      ],
      [
        '*bierzemy pod uwagę* dwa terminy',
        'мы рассматриваем две даты',
        'we’re considering two dates',
      ],
      ['*biorąc pod uwagę* jego wiek', 'учитывая его возраст', 'considering his age'],
    ],
    [
      [
        'Przy wyborze mieszkania *wzięliśmy pod uwagę* szkołę, dojazd i hałas.',
        'Выбирая квартиру, мы учли школу, дорогу и шум.',
        'When we were choosing a flat, we took the school, the commute and the noise into account.',
      ],
      [
        'Proszę *wziąć pod uwagę*, że w święta urząd jest nieczynny.',
        'Примите во внимание, что в праздники учреждение не работает.',
        'Please bear in mind that the office is closed on public holidays.',
      ],
      [
        'Teodor zaplanował piknik co do minuty, ale nie *wziął pod uwagę* mrówek.',
        'Теодор расписал пикник по минутам, но не учёл муравьёв.',
        'Teodor planned the picnic to the minute but didn’t take the ants into account.',
      ],
    ],
    [
      [
        '*wziąć pod uwagę* wszystkie za i przeciw',
        'учесть все за и против',
        'to consider all the pros and cons',
      ],
      [
        '*wziąć pod uwagę* sytuację rodzinną',
        'учесть семейную ситуацию',
        'to take the family situation into account',
      ],
    ],
    [
      '«Принять во внимание» – wziąć, а не przyjąć. С nie – родительный: nie wziąłem pod uwagę korków.',
      'What you consider stands in the accusative: pogodę, koszty. After nie it’s the genitive: nie wziąłem pod uwagę kosztów.',
    ]
  ),
  'wziąć udział': page(
    [
      'Być jednym z tych, którzy robią coś razem: grają, biegną, dyskutują.',
      'Быть среди тех, кто что-то делает вместе: играет, бежит, спорит.',
      'To be one of the people doing something together: playing, running, debating.',
    ],
    [
      [
        'chętnie *wezmę udział* w warsztatach',
        'я с удовольствием приму участие в мастер-классе',
        'I’d be glad to take part in the workshop',
      ],
      ['*wziął udział* w maratonie', 'он принял участие в марафоне', 'he took part in a marathon'],
      [
        '*brała udział* w dyskusji',
        'она участвовала в дискуссии',
        'she took part in the discussion',
      ],
      [
        'kto *bierze udział* w zebraniu?',
        'кто участвует в собрании?',
        'who is taking part in the meeting?',
      ],
      ['*weźcie udział* w zbiórce', 'примите участие в сборе', 'take part in the collection'],
    ],
    [
      [
        'W spotkaniu z autorką *wzięło udział* ponad sto osób.',
        'Во встрече с писательницей приняли участие больше ста человек.',
        'More than a hundred people took part in the meeting with the author.',
      ],
      [
        'Pan Rudek *wziął udział* w próbie chóru wbrew własnej woli: mieszka za ścianą.',
        'Рудек принял участие в репетиции хора против своей воли: он живёт за стеной.',
        'Rudek took part in the choir rehearsal against his will: he lives next door.',
      ],
      [
        'Czy mogę *wziąć udział* w kursie, jeśli nie będzie mnie na pierwszych zajęciach?',
        'Можно ли участвовать в курсе, если на первом занятии меня не будет?',
        'Can I take part in the course if I miss the first class?',
      ],
    ],
    [
      ['*wziąć udział* w głosowaniu', 'принять участие в голосовании', 'to take part in a vote'],
      [
        '*wziąć udział* w szkoleniu',
        'принять участие в тренинге',
        'to take part in a training course',
      ],
    ],
    [
      '«Принять участие» – wziąć udział, а не przyjąć. Где – w и предложный: w konkursie, w zebraniu.',
      'The verb is wziąć, and it takes w with the locative: wziąć udział w konkursie, w zebraniu.',
    ]
  ),
  'złożyć wniosek': page(
    [
      'Oddać w urzędzie pismo, w którym o coś prosisz.',
      'Отдать в учреждение бумагу с официальной просьбой.',
      'To hand in a form asking an office for something.',
    ],
    [
      [
        'gdzie mogę *złożyć wniosek*?',
        'где можно подать заявление?',
        'where can I submit an application?',
      ],
      [
        '*złożyłem wniosek* o paszport',
        'я подал заявление на паспорт',
        'I’ve applied for a passport',
      ],
      [
        '*złożymy wniosek* w poniedziałek',
        'мы подадим заявление в понедельник',
        'we’ll submit the application on Monday',
      ],
      ['*składała wniosek* dwa razy', 'она подавала заявление дважды', 'she applied twice'],
      [
        '*wnioski składa się* online',
        'заявления подают онлайн',
        'applications are submitted online',
      ],
    ],
    [
      [
        'Żeby *złożyć wniosek* o zasiłek, nie trzeba iść do urzędu.',
        'Чтобы подать заявление на пособие, не надо никуда идти.',
        'You don’t have to go to the office to apply for the benefit.',
      ],
      [
        'Rodzice *złożyli wniosek* o przyjęcie dziecka do przedszkola i czekają na wyniki.',
        'Родители подали заявление в детский сад и ждут результатов.',
        'The parents have applied for a place at the nursery and are waiting for the results.',
      ],
      [
        'Zanim Teodor *złożył wniosek* o urlop, przygotował do niego trzy wykresy.',
        'Прежде чем подать заявление на отпуск, Теодор приготовил к нему три графика.',
        'Before Teodor applied for leave, he prepared three charts to go with it.',
      ],
    ],
    [
      [
        '*złożyć wniosek* o obywatelstwo',
        'подать заявление на гражданство',
        'to apply for citizenship',
      ],
      [
        '*złożyć wniosek* osobiście',
        'подать заявление лично',
        'to submit an application in person',
      ],
    ],
    [
      '«Подать» – złożyć, а не podać. После wniosek стоит o с винительным: wniosek o paszport, o kredyt.',
      'It’s złożyć, not podać, and what you ask for takes o with the accusative: wniosek o paszport, o kredyt.',
    ]
  ),
  'zawrzeć umowę': page(
    [
      'Oficjalnie się z kimś umówić, zwykle na papierze i z podpisem.',
      'Официально договориться, обычно на бумаге и с подписью.',
      'To agree on something officially, usually on paper and signed.',
    ],
    [
      ['*zawrzeć umowę* najmu', 'заключить договор аренды', 'to sign a tenancy agreement'],
      [
        '*zawarliśmy umowę* na dwa lata',
        'мы заключили договор на два года',
        'we signed a two-year contract',
      ],
      [
        'firma *zawiera umowy* z dostawcami',
        'фирма заключает договоры с поставщиками',
        'the company enters into contracts with suppliers',
      ],
      ['jutro *zawrą umowę*', 'завтра они заключат договор', 'they’ll sign the contract tomorrow'],
      [
        '*umowa zawarta* na czas określony',
        'договор, заключённый на определённый срок',
        'a fixed-term contract',
      ],
    ],
    [
      [
        '*Zawarłem umowę* przez telefon i mam czternaście dni, żeby od niej odstąpić.',
        'Я заключил договор по телефону, и у меня есть четырнадцать дней, чтобы от него отказаться.',
        'I entered into the contract by phone and have fourteen days to withdraw from it.',
      ],
      [
        'Pan Rudek i dzieci z podwórka *zawarli umowę*: od trzynastej do piętnastej piłka też śpi.',
        'Рудек и дети со двора заключили договор: с часу до трёх мяч тоже спит.',
        'Rudek and the children from the yard have a deal: between one and three the ball sleeps too.',
      ],
      [
        'Zanim *zawrzesz umowę* z biurem podróży, sprawdź, co obejmuje cena.',
        'Прежде чем заключить договор с турфирмой, проверь, что входит в цену.',
        'Before you sign a contract with a travel agency, check what the price includes.',
      ],
    ],
    [
      ['*zawrzeć umowę* o pracę', 'заключить трудовой договор', 'to sign an employment contract'],
      [
        '*zawrzeć umowę* na czas nieokreślony',
        'заключить бессрочный договор',
        'to sign a permanent contract',
      ],
    ],
    [
      'Будущее – zawrę, zawrze, прошедшее – zawarł. А zawiera ещё значит «содержит»: ser zawiera sól.',
      'The future is zawrę, zawrze, the past zawarł. Zawiera also means “contains”: ser zawiera sól.',
    ]
  ),
  'wyrazić zgodę': page(
    [
      'Oficjalnie powiedzieć albo napisać: tak, zgadzam się.',
      'Официально сказать или написать, что ты не против.',
      'To say or write officially: yes, I agree.',
    ],
    [
      ['*wyrażam zgodę* na zabieg', 'даю согласие на процедуру', 'I consent to the procedure'],
      [
        'rodzice muszą *wyrazić zgodę*',
        'родители должны дать согласие',
        'the parents have to give their consent',
      ],
      [
        'właścicielka *wyraziła zgodę* na remont',
        'хозяйка дала согласие на ремонт',
        'the landlady agreed to the renovation',
      ],
      ['nie *wyrazili zgody*', 'они не дали согласия', 'they didn’t give their consent'],
      ['czy *wyraża pan zgodę*?', 'вы даёте согласие?', 'do you give your consent?'],
    ],
    [
      [
        '*Wyrażam zgodę* na przetwarzanie moich danych osobowych w celu rekrutacji.',
        'Даю согласие на обработку моих персональных данных при подборе персонала.',
        'I consent to the processing of my personal data for recruitment purposes.',
      ],
      [
        'Dyrektorka *wyraziła zgodę* na wycieczkę całej szkoły, ale sama woli zostać.',
        'Директор дала согласие на поездку всей школы, но сама предпочитает остаться.',
        'The head teacher has agreed to a trip for the whole school, but would rather stay behind.',
      ],
      [
        'Szef *wyraził zgodę* na pracę zdalną, pod warunkiem że będę odbierać telefon.',
        'Начальник дал согласие на удалёнку при условии, что я буду брать трубку.',
        'My boss has agreed to remote work on condition that I answer my phone.',
      ],
    ],
    [
      ['*wyrazić pisemną zgodę*', 'дать письменное согласие', 'to give written consent'],
      ['*wyrazić zgodę* na operację', 'дать согласие на операцию', 'to consent to an operation'],
    ],
    [
      'Это язык бланков и писем, дальше – na с винительным: na zabieg. В разговоре говорят просто zgadzam się.',
      'This is the language of forms and letters, with na and the accusative: na zabieg. When talking, people just say zgadzam się.',
    ]
  ),
  'stawić czoła': page(
    [
      'Nie uciekać przed czymś trudnym, tylko odważnie z tym walczyć.',
      'Не убегать от трудного, а смело выйти ему навстречу.',
      'Not to run away from something hard, but to meet it bravely.',
    ],
    [
      ['*stawić czoła* problemom', 'не спасовать перед проблемами', 'to face up to problems'],
      ['*stawiamy czoła* kryzysowi', 'мы противостоим кризису', 'we’re facing up to the crisis'],
      ['*staw czoła* swoim obawom', 'посмотри в лицо своим страхам', 'face your fears'],
      [
        '*stawili czoła* silniejszej drużynie',
        'они дали отпор более сильной команде',
        'they stood up to a stronger team',
      ],
      [
        'mały sklep *stawia czoła* konkurencji',
        'маленький магазин не сдаётся конкурентам',
        'the little shop is standing up to the competition',
      ],
    ],
    [
      [
        'Miasto musi *stawić czoła* suszy, dlatego szuka nowych źródeł wody.',
        'Городу приходится бороться с засухой, поэтому он ищет новые источники воды.',
        'The city has to face up to the drought, so it is looking for new sources of water.',
      ],
      [
        'Karolina ma tremę, ale co rano *stawia czoła* mikrofonowi.',
        'Каролина волнуется, но каждое утро смело садится к микрофону.',
        'Karolina gets nervous, but every morning she faces the microphone.',
      ],
      [
        'Młodzi ludzie muszą dziś *stawić czoła* wysokim cenom mieszkań.',
        'Молодым людям сегодня приходится бороться с высокими ценами на жильё.',
        'Young people today have to face high housing prices.',
      ],
    ],
    [
      ['*stawić czoła* wyzwaniu', 'принять вызов', 'to rise to a challenge'],
      ['*stawić czoła* przeciwnikowi', 'дать отпор противнику', 'to stand up to an opponent'],
      ['*stawić czoła* rzeczywistości', 'посмотреть правде в глаза', 'to face reality'],
    ],
    [
      'Кому? чему? – дательный без предлога: stawić czoła trudnościom. Можно и stawić czoło. Слово книжное: для статьи, сочинения, речи.',
      'It takes the dative, with no preposition: stawić czoła trudnościom. Stawić czoło is right too. Both belong to articles, essays and speeches.',
    ]
  ),
  'zdać sobie sprawę': page(
    [
      'Coś zrozumieć, nagle albo powoli, i już o tym wiedzieć.',
      'Вдруг или постепенно что-то понять и уже помнить об этом.',
      'To understand something, suddenly or bit by bit.',
    ],
    [
      [
        '*zdaję sobie sprawę*, że to trudne',
        'я понимаю, что это трудно',
        'I’m aware that it’s difficult',
      ],
      ['*zdał sobie sprawę* z pomyłki', 'он осознал свою ошибку', 'he realised his mistake'],
      ['czy *zdajesz sobie sprawę* z ryzyka?', 'ты осознаёшь риск?', 'are you aware of the risk?'],
      [
        'nie *zdawaliśmy sobie sprawy*',
        'мы не отдавали себе в этом отчёта',
        'we weren’t aware of it',
      ],
      ['kiedy *zdała sobie z tego sprawę*?', 'когда она это поняла?', 'when did she realise it?'],
    ],
    [
      [
        'Nie *zdawałem sobie sprawy*, że ten egzamin trwa prawie cztery godziny.',
        'Я и не знал, что этот экзамен длится почти четыре часа.',
        'I didn’t realise this exam lasts almost four hours.',
      ],
      [
        'Bociana śpiewała już drugą zwrotkę, gdy *zdała sobie sprawę*, że to nie jej koncert.',
        'Бочана пела уже второй куплет, когда осознала, что это не её концерт.',
        'Bociana was already on the second verse when she realised it wasn’t her concert.',
      ],
      [
        '*Zdajemy sobie sprawę* z opóźnienia i przepraszamy pasażerów.',
        'Мы знаем о задержке и приносим извинения пассажирам.',
        'We are aware of the delay and apologise to our passengers.',
      ],
    ],
    [
      ['w pełni *zdawać sobie sprawę*', 'полностью осознавать', 'to be fully aware'],
      [
        '*zdać sobie sprawę* z powagi sytuacji',
        'осознать всю серьёзность ситуации',
        'to realise how serious the situation is',
      ],
    ],
    [
      'О чём – z и родительный: zdawać sobie sprawę z ryzyka. Без sobie смысл другой: zdać komuś sprawę – отчитаться.',
      'It takes z with the genitive: zdawać sobie sprawę z ryzyka. Without sobie the sense changes: zdać komuś sprawę is to report to somebody.',
    ]
  ),
  'mieć wpływ na': page(
    [
      'Zmieniać coś albo kogoś, chociaż trochę.',
      'Хоть немного менять что-то или кого-то.',
      'To change something or somebody, if only a little.',
    ],
    [
      [
        'pogoda *ma wpływ na* nastrój',
        'погода влияет на настроение',
        'the weather affects your mood',
      ],
      [
        '*mieliśmy wpływ na* decyzję',
        'мы повлияли на решение',
        'we had an influence on the decision',
      ],
      ['to *będzie miało wpływ na* cenę', 'это повлияет на цену', 'this will affect the price'],
      ['kto *miał na ciebie wpływ*?', 'кто на тебя повлиял?', 'who influenced you?'],
      ['nie *mamy na to wpływu*', 'мы на это повлиять не можем', 'we have no influence over that'],
    ],
    [
      [
        'Reklamy *mają wpływ na* to, co kupujemy, nawet jeśli wszyscy mówimy, że nie.',
        'Реклама влияет на то, что мы покупаем, даже если все мы это отрицаем.',
        'Adverts affect what we buy, even if we all say they don’t.',
      ],
      [
        'Czy wynik testu *ma wpływ na* ocenę końcową?',
        'Результат теста влияет на итоговую оценку?',
        'Does the test result affect the final grade?',
      ],
      [
        'Praca w radiu *miała wpływ na* Karolinę: nawet w windzie zapowiada piętra.',
        'Работа на радио повлияла на Каролину: даже в лифте она объявляет этажи.',
        'Working in radio has had an effect on Karolina: she even announces the floors in the lift.',
      ],
    ],
    [
      [
        '*mieć duży wpływ na* młodzież',
        'сильно влиять на молодёжь',
        'to have a big influence on young people',
      ],
      ['*mieć zły wpływ na* zdrowie', 'плохо влиять на здоровье', 'to be bad for your health'],
    ],
    [
      'С nie – родительный: nie mam na to wpływu. А «под влиянием» – pod wpływem.',
      'After nie it’s the genitive: nie mam na to wpływu. “Under the influence of” is pod wpływem.',
    ]
  ),
  'odegrać rolę': page(
    [
      'Być dla czegoś ważnym, wpływać na wynik.',
      'Быть важным для чего-то, влиять на итог.',
      'To be important and affect how something turns out.',
    ],
    [
      ['szczęście też *odegrało rolę*', 'везение тоже сыграло роль', 'luck played a part too'],
      ['cena nie *odgrywa roli*', 'цена не играет роли', 'the price doesn’t matter'],
      [
        '*odegrali rolę* pośredników',
        'они сыграли роль посредников',
        'they played the role of go-betweens',
      ],
      [
        '*odegrał ważną rolę* w negocjacjach',
        'он сыграл важную роль в переговорах',
        'he played an important part in the negotiations',
      ],
      [
        'jaką *rolę odgrywa* internet?',
        'какую роль играет интернет?',
        'what role does the internet play?',
      ],
    ],
    [
      [
        'Rodzina *odgrywa główną rolę* w wychowaniu dziecka, ale szkoła też jest ważna.',
        'Главную роль в воспитании ребёнка играет семья, но и школа важна.',
        'The family plays the main role in bringing up a child, but school is important too.',
      ],
      [
        'Doświadczenie *odegrało rolę*, ale pracę dostałam dzięki językowi polskiemu.',
        'Опыт сыграл свою роль, но работу я получила благодаря польскому.',
        'Experience played a part, but it was my Polish that got me the job.',
      ],
      [
        'W sprawie zaginionego sernika pan Rudek *odegrał rolę* świadka. Miał okruszki na swetrze.',
        'В деле о пропавшем чизкейке Рудек сыграл роль свидетеля. На свитере у него были крошки.',
        'In the case of the missing cheesecake Rudek played the role of a witness. There were crumbs on his jumper.',
      ],
    ],
    [
      ['*odegrać kluczową rolę*', 'сыграть ключевую роль', 'to play a key role'],
      ['*odgrywać rolę* gospodarza', 'исполнять роль хозяина', 'to act as the host'],
    ],
    [
      'Об актёре обычно говорят grać или zagrać rolę, а когда что-то важно – odgrywać, odegrać rolę. С nie – родительный: nie odgrywa roli.',
      'For an actor it’s usually grać, zagrać rolę. When something matters, it’s odgrywać, odegrać rolę. After nie comes the genitive: nie odgrywa roli.',
    ]
  ),
  'spełnić oczekiwania': page(
    [
      'Być tak dobrym, jak inni na to liczyli.',
      'Оказаться таким хорошим, как все и надеялись.',
      'To turn out as good as people hoped.',
    ],
    [
      [
        'film *spełnił oczekiwania*',
        'фильм оправдал ожидания',
        'the film lived up to expectations',
      ],
      [
        '*spełniam oczekiwania* szefa',
        'я оправдываю ожидания начальника',
        'I meet my boss’s expectations',
      ],
      [
        'mam nadzieję, że *spełnię oczekiwania*',
        'надеюсь, я оправдаю ожидания',
        'I hope I’ll live up to expectations',
      ],
      [
        'nie *spełnili oczekiwań* klienta',
        'они не оправдали ожиданий клиента',
        'they didn’t meet the client’s expectations',
      ],
      [
        'trudno *spełnić wszystkie oczekiwania*',
        'трудно оправдать все ожидания',
        'it’s hard to meet every expectation',
      ],
    ],
    [
      [
        'Kurs *spełnił moje oczekiwania*, szczególnie zajęcia z wymowy.',
        'Курс оправдал мои ожидания, особенно занятия по произношению.',
        'The course met my expectations, especially the pronunciation classes.',
      ],
      [
        'Jeśli produkt nie *spełni pani oczekiwań*, można go zwrócić w ciągu trzydziestu dni.',
        'Если товар не оправдает ваших ожиданий, его можно вернуть в течение тридцати дней.',
        'If the product doesn’t meet your expectations, you can return it within thirty days.',
      ],
      [
        'Dzejson pyta po strzyżeniu, czy *spełnił oczekiwania*, i wciąż trzyma nożyczki w ręku.',
        'После стрижки Джейсон спрашивает, оправдал ли он ожидания, и всё ещё держит в руке ножницы.',
        'After the haircut Dzejson asks whether he has lived up to expectations, still holding the scissors.',
      ],
    ],
    [
      [
        'w pełni *spełnić oczekiwania*',
        'полностью оправдать ожидания',
        'to meet expectations fully',
      ],
      [
        '*spełnić oczekiwania* rodziców',
        'оправдать ожидания родителей',
        'to live up to your parents’ expectations',
      ],
    ],
    [
      '«Оправдать ожидания» – spełnić, а не usprawiedliwić. А «не оправдать, обмануть» – zawieść oczekiwania.',
      'Expectations are fulfilled: spełnić. The opposite, to disappoint people, is zawieść oczekiwania.',
    ]
  ),
  'zrobić postępy': page(
    [
      'Umieć więcej albo robić coś lepiej niż kiedyś.',
      'Уметь больше или делать что-то лучше, чем раньше.',
      'To know more, or do something better, than before.',
    ],
    [
      ['*robisz postępy*!', 'ты делаешь успехи!', 'you’re making progress!'],
      [
        '*robimy postępy*, ale powoli',
        'мы продвигаемся, но медленно',
        'we’re making progress, but slowly',
      ],
      [
        'syn *zrobił postępy* w czytaniu',
        'сын стал лучше читать',
        'my son has made progress with his reading',
      ],
      [
        'chcę szybciej *robić postępy*',
        'я хочу продвигаться быстрее',
        'I want to make faster progress',
      ],
      [
        '*zrobiła duże postępy* w nauce',
        'она сделала большие успехи в учёбе',
        'she has made great progress in her studies',
      ],
    ],
    [
      [
        'Nauczycielka mówi, że *robię postępy*, tylko muszę więcej mówić.',
        'Учительница говорит, что я делаю успехи, только надо больше говорить.',
        'My teacher says I’m making progress, I just need to speak more.',
      ],
      [
        'Ekipa remontowa *robi postępy*: łazienka ma już ściany, a od wtorku nawet drzwi.',
        'Ремонтная бригада продвигается: в ванной уже есть стены, а со вторника даже дверь.',
        'The builders are making progress: the bathroom has walls now, and since Tuesday even a door.',
      ],
      [
        'Profesor *robi postępy* w obsłudze telefonu: wczoraj zadzwonił do siebie i odebrał.',
        'Профессор делает успехи в обращении с телефоном: вчера позвонил сам себе и ответил.',
        'The professor is making progress with his phone: yesterday he rang himself and answered.',
      ],
    ],
    [
      ['*robić szybkie postępy*', 'быстро продвигаться', 'to make rapid progress'],
      [
        '*zrobić postępy* w negocjacjach',
        'продвинуться в переговорах',
        'to make progress in the talks',
      ],
    ],
    [
      'Обычно во множественном, дальше w и предложный: postępy w nauce. А «поступок» – это czyn, не postęp.',
      'It’s usually plural and takes w with the locative: postępy w nauce, progress in your studies.',
    ]
  ),
  'podjąć ryzyko': page(
    [
      'Zrobić coś, chociaż może się to źle skończyć.',
      'Сделать что-то, хотя всё может кончиться плохо.',
      'To do something although it may end badly.',
    ],
    [
      ['muszę *podjąć ryzyko*', 'придётся рискнуть', 'I have to take the risk'],
      ['*podjęli ryzyko* i wygrali', 'они рискнули и выиграли', 'they took a risk and won'],
      ['on lubi *podejmować ryzyko*', 'он любит рисковать', 'he likes taking risks'],
      [
        '*podejmuję ryzyko*, że nie zdążę',
        'я иду на риск не успеть',
        'I’m taking the risk of not making it',
      ],
      ['nie *podejmuj takiego ryzyka*', 'не рискуй так', 'don’t take such a risk'],
    ],
    [
      [
        'Bank *podejmie ryzyko* tylko wtedy, gdy mamy stałe dochody.',
        'Банк пойдёт на риск, только если у нас есть постоянный доход.',
        'The bank will take the risk only if we have a regular income.',
      ],
      [
        'Szarlotka *podjęła ryzyko* i zostawiła ciasto pod opieką Dzejsona. Został talerz.',
        'Шарлотка рискнула и оставила пирог под присмотром Джейсона. Осталась тарелка.',
        'Szarlotka took a risk and left the cake in Dzejson’s care. The plate survived.',
      ],
      [
        'Zmieniłem pracę po czterdziestce i nie żałuję, że *podjąłem to ryzyko*.',
        'Я сменил работу после сорока и не жалею, что рискнул.',
        'I changed jobs after forty and I don’t regret taking the risk.',
      ],
    ],
    [
      ['*podjąć świadome ryzyko*', 'пойти на осознанный риск', 'to take a calculated risk'],
      ['nie bać się *podjąć ryzyko*', 'не бояться рискнуть', 'not to be afraid to take a risk'],
    ],
    [
      'Слово ryzyko среднего рода: duże ryzyko. С nie – родительный: nie podejmuję ryzyka.',
      'Ryzyko is neuter: duże ryzyko. After nie it’s the genitive: nie podejmuję ryzyka.',
    ]
  ),
  'dać z siebie wszystko': page(
    [
      'Starać się tak bardzo, że potem nie ma się już na nic siły.',
      'Стараться изо всех сил, ничего не оставляя про запас.',
      'To try so hard that you have nothing left.',
    ],
    [
      ['*daj z siebie wszystko*!', 'выложись по полной!', 'give it your all!'],
      [
        '*dam z siebie wszystko*',
        'я сделаю всё, что в моих силах',
        'I’ll give it everything I’ve got',
      ],
      [
        'aktorzy *dali z siebie wszystko*',
        'актёры выложились до конца',
        'the actors gave it their all',
      ],
      [
        'ona zawsze *daje z siebie wszystko*',
        'она всегда выкладывается полностью',
        'she always gives it her all',
      ],
    ],
    [
      [
        'Nie musisz wygrać, wystarczy, że *dasz z siebie wszystko*.',
        'Выигрывать не обязательно, главное – выложиться полностью.',
        'You don’t have to win, just give it your all.',
      ],
      [
        'Stary odkurzacz *dał z siebie wszystko* i teraz pachnie spalenizną.',
        'Старый пылесос отдал всё, что мог, и теперь пахнет гарью.',
        'The old vacuum cleaner gave it its all, and now it smells of burning.',
      ],
      [
        'W ostatnim tygodniu przed premierą cały teatr *daje z siebie wszystko*.',
        'В последнюю неделю перед премьерой весь театр выкладывается полностью.',
        'In the last week before the opening night the whole theatre gives it everything.',
      ],
    ],
    [
      [
        '*dać z siebie wszystko* na egzaminie',
        'выложиться на экзамене',
        'to give it your all in an exam',
      ],
      ['*dawać z siebie wszystko* w pracy', 'выкладываться на работе', 'to give your all at work'],
    ],
    [
      'Siebie одно для всех лиц: daję z siebie, dajemy z siebie. Дословно «дать из себя всё».',
      'Siebie stays the same for every person: daję z siebie, dajemy z siebie. Literally “to give everything out of oneself”.',
    ]
  ),
  'wprowadzić zmiany': page(
    [
      'Zrobić coś inaczej, niż było do tej pory.',
      'Сделать что-то не так, как было до сих пор.',
      'To make something different from how it was before.',
    ],
    [
      [
        'chcemy *wprowadzić zmiany* w umowie',
        'мы хотим внести изменения в договор',
        'we want to make changes to the contract',
      ],
      [
        'szefowa *wprowadziła zmiany* w grafiku',
        'начальница внесла изменения в график',
        'the boss has made changes to the rota',
      ],
      [
        'od maja *wprowadzamy zmiany*',
        'с мая мы вводим изменения',
        'we’re introducing changes from May',
      ],
      [
        'nie *wprowadzaj zmian* bez pytania',
        'ничего не меняй без спроса',
        'don’t change anything without asking',
      ],
      ['*wprowadzili kilka zmian*', 'они внесли несколько изменений', 'they made a few changes'],
    ],
    [
      [
        'Proszę *wprowadzić zmiany* i odesłać tekst do środy.',
        'Внесите изменения и пришлите текст до среды.',
        'Please make the changes and send the text back by Wednesday.',
      ],
      [
        'Nowy dyrektor *wprowadził zmiany* w biurze: zniknęły ściany, a razem z nimi cisza.',
        'Новый директор внёс в офисе изменения: исчезли стены, а вместе с ними и тишина.',
        'The new director made changes in the office: the walls have gone, and the quiet with them.',
      ],
      [
        'Po rozmowie z wydawcą autorka *wprowadziła zmiany* w pierwszym rozdziale.',
        'После разговора с издателем писательница внесла изменения в первую главу.',
        'After talking to the publisher the author made changes to the first chapter.',
      ],
    ],
    [
      ['*wprowadzić drobne zmiany*', 'внести небольшие изменения', 'to make small changes'],
      [
        '*wprowadzić zmiany* w życiu',
        'изменить что-то в своей жизни',
        'to make changes in your life',
      ],
    ],
    [
      '«Внести изменения» – обычно wprowadzić, а не wnieść. И не «в договор», а w umowie, предложный.',
      'It takes w with the locative: zmiany w umowie, changes to the contract.',
    ]
  ),
  'wejść w życie': page(
    [
      'Od tego dnia działa nowa zasada, umowa albo cena.',
      'С этого дня начинает действовать новое правило, договор или цена.',
      'From that day on the new rule, contract or price applies.',
    ],
    [
      ['ustawa *weszła w życie*', 'закон вступил в силу', 'the act has come into force'],
      [
        'zmiany *wchodzą w życie* jutro',
        'изменения вступают в силу завтра',
        'the changes take effect tomorrow',
      ],
      [
        'umowa *wejdzie w życie* po podpisaniu',
        'договор вступит в силу после подписания',
        'the agreement will come into force once it’s signed',
      ],
      [
        'kiedy *wchodzi w życie* zakaz?',
        'когда вступает в силу запрет?',
        'when does the ban come into force?',
      ],
      [
        'przepis nigdy nie *wszedł w życie*',
        'правило так и не вступило в силу',
        'the rule never came into force',
      ],
    ],
    [
      [
        'Nowe ceny biletów *wejdą w życie* pierwszego marca.',
        'Новые цены на билеты вступят в силу первого марта.',
        'The new ticket prices will take effect on the first of March.',
      ],
      [
        'Regulamin kuchni *wszedł w życie* rano, a do południa ktoś zjadł cudzy jogurt.',
        'Правила кухни вступили в силу утром, а к полудню кто-то съел чужой йогурт.',
        'The kitchen rules came into force in the morning, and by noon somebody had eaten a yoghurt that wasn’t theirs.',
      ],
      [
        'Rozporządzenie *wchodzi w życie* po czternastu dniach od ogłoszenia.',
        'Постановление вступает в силу через четырнадцать дней после опубликования.',
        'The regulation comes into force fourteen days after its publication.',
      ],
    ],
    [
      [
        '*wejść w życie* z dniem pierwszego stycznia',
        'вступить в силу с первого января',
        'to come into force on the first of January',
      ],
      ['*wejść w życie* natychmiast', 'вступить в силу немедленно', 'to take effect immediately'],
    ],
    [
      '«Вступить в силу» – wejść w życie, а не «w siłę». Так говорят о законах, правилах, договорах и ценах.',
      'Literally “to enter into life”. It’s said of laws, rules, contracts and prices.',
    ]
  ),
  'dojść do skutku': page(
    [
      'Naprawdę się odbyć, a nie zostać tylko w planach.',
      'Произойти на самом деле, а не остаться в планах.',
      'To really happen, not just stay a plan.',
    ],
    [
      ['spotkanie *doszło do skutku*', 'встреча состоялась', 'the meeting took place'],
      [
        'rozmowy jednak *doszły do skutku*',
        'переговоры всё-таки состоялись',
        'the talks went ahead after all',
      ],
      [
        'mam nadzieję, że wyjazd *dojdzie do skutku*',
        'надеюсь, поездка состоится',
        'I hope the trip goes ahead',
      ],
      ['transakcja nie *doszła do skutku*', 'сделка не состоялась', 'the deal fell through'],
      ['ślub nie *doszedł do skutku*', 'свадьба не состоялась', 'the wedding never took place'],
    ],
    [
      [
        'Jeśli kurs nie *dojdzie do skutku*, zwrócimy całą wpłatę.',
        'Если курс не состоится, мы вернём всю сумму.',
        'If the course doesn’t go ahead, we’ll refund the full amount.',
      ],
      [
        'Sprzedaż mieszkania nie *doszła do skutku*, bo kupujący nie dostał kredytu.',
        'Продажа квартиры не состоялась: покупателю не дали кредит.',
        'The sale of the flat fell through because the buyer didn’t get a loan.',
      ],
      [
        'Drzemka pana Rudka nie *doszła do skutku*: pod oknem ćwiczyła orkiestra dęta.',
        'Послеобеденный сон Рудека не состоялся: под окном репетировал духовой оркестр.',
        'Rudek’s nap never took place: a brass band was practising under the window.',
      ],
    ],
    [
      ['umowa nie *doszła do skutku*', 'сделка сорвалась', 'the contract fell through'],
      ['wreszcie *dojść do skutku*', 'наконец состояться', 'to go ahead at last'],
    ],
    [
      'Do skutku без глагола dojść – «до победного»: dzwonić do skutku – звонить, пока не ответят.',
      'Without dojść, do skutku means “until it works”: dzwonić do skutku is to keep ringing until somebody answers.',
    ]
  ),
  'mieć do czynienia z': page(
    [
      'Spotkać kogoś albo coś i musieć się tym zająć.',
      'Столкнуться с кем-то или чем-то, с чем надо разбираться.',
      'To come across somebody or something and have to handle it.',
    ],
    [
      ['z kim *mam do czynienia*?', 'с кем я имею дело?', 'who am I dealing with?'],
      ['*mamy do czynienia z* oszustwem', 'мы имеем дело с обманом', 'we’re dealing with a fraud'],
      [
        'nigdy nie *miałam do czynienia z* końmi',
        'я никогда не имела дела с лошадьми',
        'I’ve never had anything to do with horses',
      ],
      [
        '*miał do czynienia z* trudnym klientem',
        'ему попался трудный клиент',
        'he had to deal with a difficult client',
      ],
      [
        'będziesz *mieć do czynienia z* dziećmi',
        'тебе придётся иметь дело с детьми',
        'you’ll be dealing with children',
      ],
    ],
    [
      [
        'W tej pracy codziennie *mam do czynienia z* ludźmi z całego świata.',
        'На этой работе я каждый день имею дело с людьми со всего мира.',
        'In this job I deal with people from all over the world every day.',
      ],
      [
        'Lekarz od razu wiedział, że *ma do czynienia z* alergią, a nie z przeziębieniem.',
        'Врач сразу понял, что имеет дело с аллергией, а не с простудой.',
        'The doctor knew at once that it was an allergy and not a cold.',
      ],
      [
        'Kto budzi pana Rudka przed piętnastą, *ma do czynienia z* niedźwiedziem.',
        'Кто будит Рудека до трёх часов дня, имеет дело с медведем.',
        'Anybody who wakes Rudek before three in the afternoon is dealing with a bear.',
      ],
    ],
    [
      [
        '*mieć do czynienia z* poważnym problemem',
        'иметь дело с серьёзной проблемой',
        'to be faced with a serious problem',
      ],
      [
        '*mieć do czynienia z* fachowcem',
        'иметь дело со специалистом',
        'to be dealing with a professional',
      ],
    ],
    [
      'После z – творительный: z robotem. А mam sprawę – это «у меня к тебе дело», а не «имею дело».',
      'Z takes the instrumental here: z robotem. And mam sprawę is something else: “there’s something I need to ask you”.',
    ]
  ),
  'wziąć się w garść': page(
    [
      'Uspokoić się, przestać narzekać i zacząć działać.',
      'Успокоиться, перестать жаловаться и начать действовать.',
      'To calm down, stop complaining and start doing something.',
    ],
    [
      ['muszę *wziąć się w garść*', 'мне надо взять себя в руки', 'I have to pull myself together'],
      ['*wziął się w garść*', 'он взял себя в руки', 'he pulled himself together'],
      ['*weźcie się w garść*!', 'возьмите себя в руки!', 'pull yourselves together!'],
      [
        'od jutra *wezmę się w garść*',
        'с завтрашнего дня возьму себя в руки',
        'I’ll pull myself together from tomorrow',
      ],
      [
        'w końcu *wzięłam się w garść*',
        'я наконец взяла себя в руки',
        'I finally pulled myself together',
      ],
    ],
    [
      [
        'Po rozstaniu trudno jej było *wziąć się w garść*, ale przyjaciele pomogli.',
        'После расставания ей трудно было взять себя в руки, но друзья помогли.',
        'After the break-up it was hard for her to pull herself together, but her friends helped.',
      ],
      [
        'Do przerwy przegrywaliśmy, potem *wzięliśmy się w garść* i zremisowaliśmy.',
        'К перерыву мы проигрывали, потом взяли себя в руки и сыграли вничью.',
        'At half-time we were losing, then we pulled ourselves together and drew.',
      ],
      [
        'Zobaczyłem rachunek za gaz, usiadłem, *wziąłem się w garść* i włożyłem drugi sweter.',
        'Я увидел счёт за газ, сел, взял себя в руки и надел второй свитер.',
        'I saw the gas bill, sat down, pulled myself together and put on a second jumper.',
      ],
    ],
    [
      [
        '*wziąć się w garść* po porażce',
        'взять себя в руки после неудачи',
        'to pull oneself together after a failure',
      ],
      [
        'spróbować *wziąć się w garść*',
        'попробовать взять себя в руки',
        'to try to pull oneself together',
      ],
    ],
    [
      'Garść – это «горсть», а не «руки». Человеку в настоящей беде weź się w garść звучит жестоко.',
      'Garść is a handful, so literally you gather yourself into one. To somebody in real trouble weź się w garść sounds harsh.',
    ]
  ),
  'wziąć się do pracy': page(
    [
      'Skończyć z gadaniem i zacząć naprawdę coś robić.',
      'Закончить разговоры и начать что-то делать всерьёз.',
      'To stop talking and start working in earnest.',
    ],
    [
      ['*weź się do pracy*!', 'берись за работу!', 'get to work!'],
      ['pora *wziąć się do pracy*', 'пора браться за работу', 'it’s time to get down to work'],
      [
        'od razu *wzięli się do pracy*',
        'они сразу взялись за работу',
        'they got down to work straight away',
      ],
      [
        '*bierzemy się do pracy* o ósmej',
        'в восемь берёмся за работу',
        'we get down to work at eight',
      ],
      [
        'nie lubię *brać się do pracy* po obiedzie',
        'не люблю браться за работу после обеда',
        'I don’t like getting down to work after lunch',
      ],
    ],
    [
      [
        'Pijemy kawę i *bierzemy się do pracy*, bo klient czeka na projekt.',
        'Пьём кофе и берёмся за работу: клиент ждёт проект.',
        'Let’s have our coffee and get down to work, the client is waiting for the design.',
      ],
      [
        'Nowy właściciel *wziął się do pracy* i w miesiąc odnowił całą kawiarnię.',
        'Новый владелец взялся за работу и за месяц обновил всё кафе.',
        'The new owner got down to work and did up the whole café in a month.',
      ],
      [
        'Gdy wszedł szef, wszyscy nagle *wzięli się do pracy*, nawet ci na urlopie.',
        'Когда вошёл начальник, все вдруг взялись за работу, даже те, кто в отпуске.',
        'When the boss walked in, everybody suddenly got down to work, even the people on leave.',
      ],
    ],
    [
      ['wreszcie *wziąć się do pracy*', 'наконец взяться за работу', 'to get down to work at last'],
      [
        'z zapałem *wziąć się do pracy*',
        'с энтузиазмом взяться за работу',
        'to get down to work with enthusiasm',
      ],
    ],
    [
      '«Взяться за» – wziąć się do с родительным: do pracy, do nauki. Wziąć się za pracę тоже услышишь, но это разговорное.',
      'It takes do with the genitive: do pracy, do nauki. You’ll hear wziąć się za pracę too, but that is colloquial.',
    ]
  ),
  'mieć na celu': page(
    [
      'Tak się mówi o ustawie, akcji albo projekcie: po co to jest.',
      'Так объясняют, зачем нужен закон, акция или проект.',
      'It says what a law, a campaign or a project is for.',
    ],
    [
      [
        'projekt *ma na celu* pomoc seniorom',
        'проект направлен на помощь пожилым',
        'the project is aimed at helping older people',
      ],
      [
        'zmiany *mają na celu* poprawę bezpieczeństwa',
        'цель изменений – повысить безопасность',
        'the changes are intended to improve safety',
      ],
      [
        'akcja *miała na celu* zbiórkę książek',
        'целью акции был сбор книг',
        'the campaign was meant to collect books',
      ],
      ['co to *ma na celu*?', 'какая у этого цель?', 'what’s the purpose of this?'],
    ],
    [
      [
        'Nowe przepisy *mają na celu* ochronę pieszych.',
        'Новые правила направлены на защиту пешеходов.',
        'The new regulations are aimed at protecting pedestrians.',
      ],
      [
        'Zebranie *miało na celu* skrócenie zebrań. Skończyło się po dwudziestej.',
        'Целью собрания было сократить собрания. Закончилось оно после восьми вечера.',
        'The aim of the meeting was to make meetings shorter. It ended after eight in the evening.',
      ],
      [
        'Ten list *ma na celu* wyjaśnienie sytuacji, a nie szukanie winnych.',
        'Цель этого письма – объяснить ситуацию, а не искать виноватых.',
        'The purpose of this letter is to explain the situation, not to look for somebody to blame.',
      ],
    ],
    [
      [
        '*mieć na celu* poprawę jakości',
        'быть направленным на повышение качества',
        'to be aimed at improving quality',
      ],
      [
        'działania, które *mają na celu* pomoc',
        'меры, направленные на помощь',
        'measures intended to help',
      ],
    ],
    [
      'Дальше обычно существительное в винительном, а не глагол: ma na celu poprawę. Звучит официально, в разговоре – chodzi o to, żeby.',
      'A noun in the accusative usually follows, not a verb: ma na celu poprawę. It’s formal. When talking, people say chodzi o to, żeby.',
    ]
  ),
  'pójść na kompromis': page(
    [
      'Każdy trochę ustępuje, żeby się dogadać.',
      'Каждый немного уступает, чтобы договориться.',
      'Everybody gives way a little in order to agree.',
    ],
    [
      ['*pójdźmy na kompromis*', 'давай пойдём на компромисс', 'let’s compromise'],
      [
        'musieliśmy *pójść na kompromis*',
        'нам пришлось пойти на компромисс',
        'we had to compromise',
      ],
      [
        'ona nigdy nie *idzie na kompromis*',
        'она никогда не идёт на компромисс',
        'she never compromises',
      ],
      [
        'obie strony *poszły na kompromis*',
        'обе стороны пошли на компромисс',
        'both sides compromised',
      ],
      [
        'nie chce *iść na żaden kompromis*',
        'он не хочет идти ни на какой компромисс',
        'he won’t accept any compromise',
      ],
    ],
    [
      [
        'Związek zawodowy i firma *poszły na kompromis*: podwyżka będzie, ale dopiero od marca.',
        'Профсоюз и фирма пошли на компромисс: повышение будет, но только с марта.',
        'The union and the company compromised: there will be a pay rise, but only from March.',
      ],
      [
        'Właściciel *poszedł na kompromis* i obniżył czynsz o sto złotych.',
        'Хозяин пошёл на компромисс и снизил аренду на сто злотых.',
        'The landlord compromised and lowered the rent by a hundred zlotys.',
      ],
      [
        'Dzieci chciały spać w namiocie, a ja w łóżku. *Poszliśmy na kompromis*: namiot stoi w salonie.',
        'Дети хотели спать в палатке, а я – в кровати. Мы пошли на компромисс: палатка стоит в гостиной.',
        'The children wanted to sleep in a tent and I wanted a bed. We compromised: the tent is in the living room.',
      ],
    ],
    [
      [
        '*pójść na kompromis* z szefem',
        'пойти на компромисс с начальником',
        'to compromise with your boss',
      ],
      ['gotowy *pójść na kompromis*', 'готовый пойти на компромисс', 'willing to compromise'],
    ],
    [
      'Ударение на втором слоге: komPROmis, а не на последнем, как в русском. И s в конце одна.',
      'The stress falls on the middle syllable: komPROmis. And you “go for” it: pójść na kompromis.',
    ]
  ),
  'wziąć na siebie': page(
    [
      'Powiedzieć: ja to zrobię i ja za to odpowiadam.',
      'Сказать: сделаю я, и отвечать тоже буду я.',
      'To say: I’ll do it, and I’ll answer for it.',
    ],
    [
      ['*wezmę to na siebie*', 'я возьму это на себя', 'I’ll take care of it'],
      ['*wziął na siebie* całą winę', 'он взял всю вину на себя', 'he took all the blame'],
      [
        'kto *weźmie na siebie* transport?',
        'кто возьмёт на себя перевозку?',
        'who’ll take care of the transport?',
      ],
      ['nie *bierz na siebie* za dużo', 'не бери на себя слишком много', 'don’t take on too much'],
      [
        '*wzięliśmy na siebie* koszty naprawy',
        'мы взяли на себя расходы на ремонт',
        'we covered the cost of the repair',
      ],
    ],
    [
      [
        'Kierowniczka *wzięła na siebie* odpowiedzialność za opóźnienie.',
        'Начальница взяла на себя ответственность за задержку.',
        'The manager took responsibility for the delay.',
      ],
      [
        'Skoro ty gotujesz, ja *biorę na siebie* zmywanie i wynoszenie śmieci.',
        'Раз ты готовишь, я беру на себя посуду и мусор.',
        'Since you’re cooking, I’ll take care of the dishes and the rubbish.',
      ],
      [
        'Bociana *wzięła na siebie* muzykę na sylwestra, a my zakup zatyczek do uszu.',
        'Бочана взяла на себя музыку на Новый год, а мы – покупку берушей.',
        'Bociana took on the music for New Year’s Eve, and we took on buying the earplugs.',
      ],
    ],
    [
      ['*wziąć na siebie* obowiązki', 'взять на себя обязанности', 'to take on duties'],
      ['*wziąć na siebie* ryzyko', 'взять риск на себя', 'to take on the risk'],
    ],
    [
      'Не путать с wziąć do siebie – это принять что-то на свой счёт и обидеться.',
      'Don’t mix it up with wziąć do siebie, which means to take something personally.',
    ]
  ),
  'być w stanie': page(
    [
      'Mieć dość siły, czasu albo pieniędzy, żeby coś zrobić.',
      'Иметь достаточно сил, времени или денег, чтобы что-то сделать.',
      'To have enough strength, time or money to do something.',
    ],
    [
      ['nie *jestem w stanie* odpowiedzieć', 'я не в состоянии ответить', 'I’m unable to answer'],
      ['czy *jesteś w stanie* mi pomóc?', 'ты можешь мне помочь?', 'are you able to help me?'],
      [
        '*są w stanie* zapłacić z góry',
        'они могут заплатить вперёд',
        'they are able to pay in advance',
      ],
      [
        'nie *była w stanie* mówić ze śmiechu',
        'от смеха она не могла говорить',
        'she couldn’t speak for laughing',
      ],
      ['*będziemy w stanie* to naprawić', 'мы сможем это починить', 'we’ll be able to repair it'],
    ],
    [
      [
        'Niestety nie *jesteśmy w stanie* zrealizować zamówienia przed piątkiem.',
        'К сожалению, мы не сможем выполнить заказ до пятницы.',
        'Unfortunately we are unable to complete the order before Friday.',
      ],
      [
        'Kto *jest w stanie* przyjść w sobotę i pomóc przy przeprowadzce?',
        'Кто сможет прийти в субботу и помочь с переездом?',
        'Who is able to come on Saturday and help with the move?',
      ],
      [
        'Dzejson podniesie szafę, ale nie *jest w stanie* otworzyć słoika z ogórkami.',
        'Джейсон поднимет шкаф, но открыть банку огурцов не в состоянии.',
        'Dzejson can lift a wardrobe, but he isn’t able to open a jar of gherkins.',
      ],
    ],
    [
      ['nie *być w stanie* zrozumieć', 'быть не в состоянии понять', 'to be unable to understand'],
      ['*być w stanie* to udowodnić', 'быть в состоянии это доказать', 'to be able to prove it'],
    ],
    [
      'Это про силы и возможности. Про умение говорят umieć: umiem pływać, а не jestem w stanie pływać.',
      'It’s about strength and means. For a skill use umieć: umiem pływać, not jestem w stanie pływać.',
    ]
  ),
  'mieć okazję': page(
    [
      'Akurat trafia się dobra chwila, żeby coś zrobić.',
      'Как раз подворачивается удачный момент, чтобы что-то сделать.',
      'The right moment happens to come along to do something.',
    ],
    [
      [
        '*mam okazję* poćwiczyć polski',
        'у меня есть случай попрактиковать польский',
        'I have a chance to practise my Polish',
      ],
      [
        '*mieli okazję* do rozmowy',
        'у них была возможность поговорить',
        'they had a chance to talk',
      ],
      [
        'rzadko *mamy okazję* porozmawiać',
        'нам редко удаётся поговорить',
        'we rarely get the chance to talk',
      ],
      [
        'nie *miałam okazji* zapytać',
        'у меня не было случая спросить',
        'I didn’t get the chance to ask',
      ],
      [
        'zadzwoń, jak *będziesz mieć okazję*',
        'позвони, когда будет возможность',
        'ring me when you get the chance',
      ],
    ],
    [
      [
        'Chyba nie *mieliśmy okazji* się poznać, jestem tu nowy.',
        'Кажется, мы ещё не знакомы, я здесь новенький.',
        'I don’t think we’ve had the chance to meet, I’m new here.',
      ],
      [
        'Na targach pracy *miałam okazję* porozmawiać z przyszłym szefem.',
        'На ярмарке вакансий у меня была возможность поговорить с будущим начальником.',
        'At the job fair I had the opportunity to talk to my future boss.',
      ],
      [
        'Profesor *miał okazję* zobaczyć zorzę polarną, ale akurat czytał o niej artykuł.',
        'Профессору выпал случай увидеть северное сияние, но он как раз читал о нём статью.',
        'The professor had a chance to see the northern lights, but just then he was reading an article about them.',
      ],
    ],
    [
      [
        '*mieć niepowtarzalną okazję*',
        'иметь уникальную возможность',
        'to have a unique opportunity',
      ],
      [
        '*mieć okazję* się wykazać',
        'получить шанс показать себя',
        'to have a chance to prove yourself',
      ],
    ],
    [
      'Okazja – это удобный случай, а в магазине – выгодная покупка. С nie – родительный: nie miałem okazji.',
      'Okazja is a lucky moment, and in a shop it’s a bargain. After nie it’s the genitive: nie miałem okazji.',
    ]
  ),
  'nabrać wprawy': page(
    [
      'Robić coś tyle razy, że wychodzi szybko i bez myślenia.',
      'Повторить столько раз, что получается быстро и само собой.',
      'To do something so often that it comes quickly and by itself.',
    ],
    [
      [
        'z czasem *nabierzesz wprawy*',
        'со временем набьёшь руку',
        'you’ll get the hang of it with time',
      ],
      ['*nabrałam wprawy* w szyciu', 'я наловчилась шить', 'I’ve become good at sewing'],
      [
        'powoli *nabieramy wprawy*',
        'мы понемногу набиваем руку',
        'we’re slowly getting the hang of it',
      ],
      ['szybko *nabrali wprawy*', 'они быстро наловчились', 'they soon got the hang of it'],
      [
        'żeby *nabrać wprawy*, trzeba ćwiczyć',
        'чтобы набить руку, надо упражняться',
        'you need practice to get the hang of it',
      ],
    ],
    [
      [
        'Na początku jeden mail po polsku zajmował mi godzinę, ale *nabrałam wprawy*.',
        'Поначалу одно письмо на польском отнимало у меня целый час, но я наловчилась.',
        'At first a single email in Polish took me an hour, but I’ve got the hang of it.',
      ],
      [
        'Młody kierowca *nabierze wprawy*, jeśli będzie jeździł codziennie.',
        'Начинающий водитель набьёт руку, если будет ездить каждый день.',
        'A new driver will become skilled by driving every day.',
      ],
      [
        'Trzeci raz skręcam to samo biurko i *nabieram wprawy*. Zwłaszcza w rozkręcaniu.',
        'Я в третий раз собираю один и тот же письменный стол и набиваю руку. Особенно в разборке.',
        'I’m putting the same desk together for the third time and getting good at it. Especially at taking it apart.',
      ],
    ],
    [
      ['*nabrać wprawy* w gotowaniu', 'наловчиться готовить', 'to become good at cooking'],
      [
        '*nabrać wprawy* dzięki ćwiczeniom',
        'набить руку благодаря упражнениям',
        'to get good with practice',
      ],
    ],
    [
      'Nabrać здесь с родительным: wprawy, odwagi, sił. А nabrać kogoś, с винительным, – обмануть, разыграть.',
      'Nabrać takes the genitive here: wprawy, odwagi, sił. Nabrać kogoś, with the accusative, means to fool somebody.',
    ]
  ),
  'dotrzymać terminu': page(
    [
      'Zrobić coś na czas, do umówionego dnia.',
      'Сделать что-то к тому дню, о котором договорились.',
      'To get something done by the agreed day.',
    ],
    [
      ['*dotrzymamy terminu*', 'мы уложимся в срок', 'we’ll meet the deadline'],
      ['nie *dotrzymali terminu*', 'они не уложились в срок', 'they missed the deadline'],
      [
        'trudno będzie *dotrzymać terminu*',
        'уложиться в срок будет трудно',
        'it will be hard to meet the deadline',
      ],
      [
        'zawsze *dotrzymuję terminów*',
        'я всегда укладываюсь в сроки',
        'I always meet my deadlines',
      ],
      ['*dotrzymał terminu* płatności', 'он заплатил в срок', 'he paid by the due date'],
    ],
    [
      [
        'Jeśli nie *dotrzymamy terminu*, zapłacimy karę za każdy dzień opóźnienia.',
        'Если мы не уложимся в срок, то заплатим штраф за каждый день просрочки.',
        'If we don’t meet the deadline, we’ll pay a penalty for every day of delay.',
      ],
      [
        'Dzięki pracy w weekend zespół *dotrzymał terminu*.',
        'Благодаря работе в выходные команда уложилась в срок.',
        'By working over the weekend the team met the deadline.',
      ],
      [
        'Teodor nie tylko *dotrzymuje terminów*, on je potem zaznacza na zielono.',
        'Теодор не просто укладывается в сроки, он потом отмечает их зелёным.',
        'Teodor doesn’t just meet deadlines, he then marks them in green.',
      ],
    ],
    [
      [
        '*dotrzymać ustalonego terminu*',
        'уложиться в оговорённый срок',
        'to meet the agreed deadline',
      ],
      ['*dotrzymać terminu* dostawy', 'доставить в срок', 'to deliver on time'],
    ],
    [
      'Dotrzymać требует родительного и без nie: terminu, słowa, obietnicy. Termin здесь – срок, дата.',
      'Dotrzymać takes the genitive even without nie: terminu, słowa, obietnicy. Termin here is a date, a deadline.',
    ]
  ),
  'mieć na głowie': page(
    [
      'Musieć się czymś zająć, chociaż spraw i tak jest za dużo.',
      'Отвечать за какие-то дела, которых и так слишком много.',
      'To have things to take care of, usually too many.',
    ],
    [
      ['*mam na głowie* cały dom', 'на мне весь дом', 'I’ve got the whole house to look after'],
      [
        '*masz na głowie* ważniejsze sprawy',
        'у тебя есть дела поважнее',
        'you have more important things to deal with',
      ],
      [
        '*miała na głowie* pięciu klientów',
        'на ней было пять клиентов',
        'she had five clients to deal with',
      ],
      ['za dużo *mamy na głowie*', 'у нас дел невпроворот', 'we’ve got too much on our plate'],
      [
        'nie chcę *mieć tego na głowie*',
        'не хочу, чтобы это висело на мне',
        'I don’t want to have that to worry about',
      ],
    ],
    [
      [
        'Przepraszam, że nie oddzwoniłem, *miałem na głowie* przeprowadzkę.',
        'Прости, что не перезвонил: на мне был переезд.',
        'Sorry I didn’t ring back, I had a move on my hands.',
      ],
      [
        'W grudniu księgowa *ma na głowie* całą firmę, lepiej mówić do niej szeptem.',
        'В декабре на бухгалтере вся фирма, лучше говорить с ней шёпотом.',
        'In December the accountant has the whole company on her plate, so it’s better to speak to her in a whisper.',
      ],
      [
        '„Co pani *ma na głowie*?”, pyta Dzejson, a klientka opowiada mu o kredycie.',
        '«Что у вас на голове?» – спрашивает Джейсон, а клиентка рассказывает ему о кредите.',
        '“What have you got on your head?” asks Dzejson, and the customer tells him about her mortgage.',
      ],
    ],
    [
      ['*mieć dużo na głowie*', 'иметь много забот', 'to have a lot on your plate'],
      [
        '*mieć na głowie* dzieci i dom',
        'тащить на себе детей и дом',
        'to have the children and the house to look after',
      ],
    ],
    [
      'Дословно «иметь на голове». Не путать с mieć z głowy – разделаться с чем-то: mam to z głowy.',
      'Literally “to have on your head”. Mieć coś z głowy is the opposite, to be done with it: mam to z głowy.',
    ]
  ),
  'przejąć inicjatywę': page(
    [
      'Zacząć kierować, kiedy inni tylko czekają.',
      'Начать действовать и вести за собой, пока другие ждут.',
      'To start leading while the others just wait.',
    ],
    [
      [
        'ktoś musi *przejąć inicjatywę*',
        'кто-то должен взять инициативу на себя',
        'somebody has to take the initiative',
      ],
      ['*przejmij inicjatywę*', 'возьми инициативу в свои руки', 'take the initiative'],
      [
        '*przejęła inicjatywę* w rozmowie',
        'она взяла инициативу в разговоре на себя',
        'she took the lead in the conversation',
      ],
      [
        'goście *przejęli inicjatywę*',
        'гости перехватили инициативу',
        'the visitors seized the initiative',
      ],
      [
        'rzadko *przejmuję inicjatywę*',
        'я редко беру инициативу на себя',
        'I rarely take the initiative',
      ],
    ],
    [
      [
        'Kiedy rozmowa utknęła, *przejęłam inicjatywę* i zaproponowałam przerwę na kawę.',
        'Когда разговор зашёл в тупик, я взяла инициативу в свои руки и предложила перерыв на кофе.',
        'When the conversation got stuck, I took the initiative and suggested a coffee break.',
      ],
      [
        'Dobry kierownik wie, kiedy *przejąć inicjatywę*, a kiedy słuchać zespołu.',
        'Хороший руководитель знает, когда брать инициативу на себя, а когда слушать команду.',
        'A good manager knows when to take the initiative and when to listen to the team.',
      ],
      [
        'Nawigacja milczała, więc ciocia *przejęła inicjatywę*. Jesteśmy w Czechach.',
        'Навигатор молчал, и тётя взяла инициативу в свои руки. Мы в Чехии.',
        'The satnav went quiet, so my aunt took the initiative. We’re in the Czech Republic.',
      ],
    ],
    [
      [
        '*przejąć inicjatywę* w zespole',
        'взять на себя инициативу в команде',
        'to take the initiative in a team',
      ],
      [
        '*przejąć inicjatywę* na boisku',
        'перехватить инициативу на поле',
        'to take control on the pitch',
      ],
    ],
    [
      'Przejąć – забрать инициативу, часто у другого. А wyjść z inicjatywą – первым что-то предложить.',
      'Przejąć is to take it over, often from somebody else. Wyjść z inicjatywą is to be the first to propose something.',
    ]
  ),
};
