import { bi, type Lesson } from '../../concert/schema.ts';
import type { Words } from '../../concert/words.ts';
import { lesson, talk, type Pair } from '../author.ts';

/** A sentence to finish is in Polish, so it reads the same in both languages. */
const begin = (pl: string): Pair => [pl, pl];

/**
 * One call after every unit, by the unit's id. A reaction to the answer comes before the next line,
 * so every line has to work whatever the learner has said. Without the tutor, as on every phone,
 * the reaction is one of the replies after the line: the first whose words were heard. A reply asks
 * nothing, because the next line follows at once, and the last one fits any answer. What the learner
 * was told to ask or to suggest is settled by the next line itself.
 */
export const calls: Record<string, Lesson> = {
  t01u1: lesson(
    't01u1v',
    'call',
    'karolina',
    ['Каролина звонит', 'Karolina is calling'],
    [
      'У Каролины свежая сплетня. Договорись о встрече на этой неделе.',
      'Karolina has some fresh gossip. Agree on a time to meet this week.',
    ],
    [
      talk(
        [
          'Поздоровайся и скажи, когда у тебя есть время.',
          'Say hello and tell her when you’re free.',
        ],
        'Cześć, Karolino! Pasuje mi czwartek po pracy.',
        'Name a time this week that works for the learner, or say that this week is full. Any day or hour is fine, and a greeting is welcome but not needed. Background: Karolina keeps the gossip secret until they meet.',
        ['Pasuje mi… или mam okienko…', 'Pasuje mi… or mam okienko…'],
        [
          'Говорят pasuje mi czwartek, но mam czas w czwartek: после mam czas нужен предлог.',
          'It’s pasuje mi czwartek but mam czas w czwartek: mam czas needs a preposition.',
        ],
        [
          [
            'karolina',
            'No nareszcie! Mam plotkę, ale to nie rozmowa na telefon. Kiedy masz czas w tym tygodniu?',
          ],
        ],
        [
          ['@day', '{}? To brzmi jak przeznaczenie!'],
          ['jutro|dziś|dzisiaj', 'Tak szybko? Uwielbiam cię!'],
          ['nie mam|zajęt*|peł*', 'No to trzeba coś wykombinować!'],
          ['', 'Dobra, zaraz to ogarnę!'],
        ]
      ),
      talk(
        ['Это слишком поздно. Предложи другое время.', 'That’s too late. Suggest another time.'],
        'W nocy nie dam rady. Możesz mnie wcisnąć w sobotę o czwartej?',
        'Turn down Sunday at eleven at night and suggest another time. Agreeing to it is fine too.',
        begin('W nocy nie dam… A może…?'),
        [
          'Możesz mnie wcisnąć? – «Найдёшь для меня минутку?» Так просят того, у кого всё расписано.',
          'Możesz mnie wcisnąć? asks someone with a full diary to squeeze you in.',
        ],
        [
          [
            'karolina',
            'Czekaj, patrzę w kalendarz… Mam okienko tylko w niedzielę o jedenastej w nocy. Dasz radę?',
          ],
        ],
        [
          ['@day', '{}? Zobaczę, co da się zrobić.'],
          ['@yes', 'O, nocna sowa! Podziwiam.'],
          ['', 'No dobra, noc jest od spania.'],
        ]
      ),
      talk(
        [
          'Скажи, до которого часа у тебя есть время и почему.',
          'Tell her how late you can stay and why.',
        ],
        'Do szóstej, bo potem idę do kina. Trzecia część musi poczekać!',
        'Say until what time the learner is free, with a reason if possible. Any hour is fine, and so is “all day” or “three hours is too long”.',
        begin('Mam czas do…, bo potem…'),
        [
          'После do час стоит в родительном падеже: do szóstej, do dziesiątej.',
          'After do the hour is in the genitive: do szóstej, do dziesiątej.',
        ],
        [
          [
            'karolina',
            'Jakoś cię wcisnę! Ale uprzedzam: plotka ma trzy części, każda po godzinie. Do której masz czas?',
          ],
        ],
        [
          ['@hour', '{}? Zdążymy, będę mówić szybciej!'],
          ['za dług*|godzin*|krót*', 'Dobra, skrócę do dwóch i pół!'],
          ['cał*|dług*', 'Idealnie! Dorzucę plotkę o Rudku.'],
          ['', 'Dobra, opowiem w skrócie. Prawie.'],
        ]
      ),
      talk(
        ['Предложи место, где нет этого официанта.', 'Suggest a place without that waiter.'],
        'Może w parku, przy fontannie? Tam nie ma kelnerów!',
        'Suggest a place to meet. Anywhere is fine except the café next to the radio station. Background: the waiter from the gossip works there.',
        begin('Może w… albo przy…'),
        [
          'Где встречаемся: w parku, przy fontannie. Куда идём: do parku, do kina.',
          'Where you meet: w parku, przy fontannie. Where you’re going: do parku, do kina.',
        ],
        [
          [
            'karolina',
            'A gdzie się spotkamy? Tylko nie w kawiarni obok radia, bo to plotka o ich kelnerze!',
          ],
        ],
        [
          ['park*|fontann*|jezior*|rzek*', 'Idealnie! Tam podsłuchują tylko kaczki.'],
          ['kin*|teatr*', 'Cudownie! Będę szeptać.'],
          ['u mnie|do mnie|w domu', 'Świetnie! Przyniosę ciasto.'],
          ['kawiarni*|restauracj*|bar|barze|pizz*', 'Byle bez tego kelnera!'],
          ['', 'Byle nikt nas nie podsłuchał!'],
        ]
      ),
      talk(
        ['Повтори день, время и место.', 'Repeat the day, the time and the place.'],
        'W sobotę o czwartej w parku, przy fontannie. Zmieści się na ręce?',
        'Give the day, the time and the place of the meeting, roughly as the learner named them earlier in the call. What was never settled may be made up now.',
        begin('Widzimy się w… o…'),
        [
          'У дня, часа и места свои предлоги: w sobotę, o czwartej, w parku или przy fontannie.',
          'Day, hour and place take different prepositions: w sobotę, o czwartej, przy fontannie.',
        ],
        [
          [
            'karolina',
            'To jeszcze raz: dzień, godzina, miejsce. Piszę na ręce, bo kalendarz mam pełny!',
          ],
        ],
        [
          ['@day', '{}… Ojej, długopis łaskocze!'],
          ['', 'Moment… Ojej, długopis łaskocze!'],
        ]
      ),
    ],
    {
      bye: 'Zapisane! Do spotkania nie myję rąk. A kelnerowi ani słowa! Pa!',
      glossary: {
        miejsce: bi('место', 'the place'),
        pełny: bi('заполнен', 'full'),
        ręce: bi('руке', 'my hand'),
        'w nocy': bi('ночи', 'at night'),
        'jak przeznaczenie': bi('как судьба', 'like destiny'),
        'co da się zrobić': bi('что можно сделать', 'what can be done'),
        'o rudku': bi('о Рудеке', 'about Rudek'),
      },
    }
  ),
  t01u2: lesson(
    't01u2v',
    'call',
    'rudek',
    ['Рудек звонит', 'Rudek is calling'],
    [
      'Рудек не может открыть банку огурцов. Объясни, когда тебе рано, а когда поздно.',
      'Rudek can’t open a jar of gherkins. Explain why his times don’t suit you.',
    ],
    [
      talk(
        ['Объясни, что семь утра – это рано.', 'Explain that seven in the morning is too early.'],
        'Dzień dobry, panie Rudku! O siódmej dopiero wstaję.',
        'Say that seven in the morning is too early, with a reason if possible. Agreeing to help is fine too.',
        ['O siódmej dopiero… или jeszcze…', 'O siódmej dopiero… or jeszcze…'],
        [
          'Dopiero wstaję – только встаю, jeszcze śpię – ещё сплю. А обращаться к Рудеку лучше так: panie Rudku.',
          'Dopiero wstaję: I’m only just getting up. Jeszcze śpię: I’m still asleep. And it’s panie Rudku to you.',
        ],
        [
          [
            'rudek',
            'Tu Rudek. Od wtorku otwieram słoik ogórków. Pomożesz mi jutro o siódmej rano?',
          ],
        ],
        [
          ['@hour', '{}? To dla mnie środek nocy.'],
          ['prac*|biur*|szef*', 'Praca. Współczuję.'],
          ['śpi*|spać|wstaj*|łóż*', 'Sen to poważna sprawa. Rozumiem.'],
          ['@yes', 'Miło z twojej strony. Ale się rozmyśliłem.'],
          ['', 'Siódma. Sam bym nie przyszedł.'],
        ]
      ),
      talk(
        ['Объясни, почему полночь – это поздно.', 'Explain why midnight is too late.'],
        'O północy już śpię. Rano muszę iść do pracy.',
        'Say that midnight is too late and why. Agreeing to come is fine too.',
        begin('O północy już…'),
        [
          'Już śpię – значит, поздно. Jeszcze śpię – значит, рано.',
          'Już śpię means it’s too late. Jeszcze śpię means it’s too early.',
        ],
        [['rudek', 'Zresztą rano i tak nie lubię gości. Może o północy? Wtedy wstaję coś zjeść.']],
        [
          ['@yes', 'Naprawdę? Nikt się jeszcze nie zgodził.'],
          ['śpi*|spać|sen|łóż*', 'Śpisz, kiedy lodówka jest najciekawsza.'],
          ['prac*', 'Znowu ta praca.'],
          ['', 'Szkoda. Pokazałbym ci lodówkę.'],
        ]
      ),
      talk(
        ['Расскажи, когда ты встаёшь и ложишься спать.', 'Tell him when you get up and go to bed.'],
        'Wstaję o siódmej, a spać chodzę dopiero po jedenastej. W niedzielę o dziesiątej jeszcze śpię!',
        'Say when the learner gets up and when they go to bed. Any hours are fine.',
        begin('Wstaję o…, a spać chodzę…'),
        [
          'Chodzę spać – каждый день, idę spać – прямо сейчас.',
          'Chodzę spać is every day, idę spać is right now.',
        ],
        [
          [
            'rudek',
            'Ludzie dziwnie żyją. O której ty właściwie wstajesz, a o której chodzisz spać?',
          ],
        ],
        [
          ['drzem*', 'Drzemka! Nareszcie rozsądne słowo.'],
          ['', 'I ani jednej drzemki. Smutne życie.'],
        ]
      ),
      talk(
        [
          'Откажись, объясни почему и предложи время попозже.',
          'Say no, explain why and suggest a later time.',
        ],
        'O trzeciej będę jeszcze u rodziców. Wrócę dopiero około szóstej.',
        'Say why Sunday at three does not work and name a later time. Agreeing to three is fine too.',
        begin('O trzeciej jeszcze… Wrócę dopiero…'),
        [
          'Jeszcze u rodziców – визит ещё не окончен. Dopiero około szóstej – раньше не получится.',
          'Jeszcze u rodziców: the visit isn’t over yet. Dopiero około szóstej: not until about six.',
        ],
        [['rudek', 'W niedzielę o trzeciej mam przerwę między drzemkami. Pasuje?']],
        [
          ['@hour', '{}? Wtedy mam następną drzemkę.'],
          ['@day', '{}… Muszę zapytać poduszkę.'],
          ['rodzic*|rodzin*|babci*|mamy', 'Rodzinny obiad. Zazdroszczę.'],
          ['@yes', 'Dobrze. Nastawię budzik.'],
          ['', 'Trudno. Nigdzie mi się nie spieszy.'],
        ]
      ),
      talk(
        ['Назови время и объясни, почему не раньше.', 'Name a time and say why not sooner.'],
        'Chętnie, ale dopiero jutro po szóstej, bo wcześniej jeszcze pracuję. Kupić chleb?',
        'Name a time to come round for gherkins and say why not sooner. Politely turning the gherkins down is fine too.',
        begin('Chętnie, ale dopiero…, bo…'),
        [
          'Przyjść można na kawę, na obiad и даже na ogórki: после na называют угощение.',
          'You can come na kawę, na obiad and even na ogórki: na names the treat.',
        ],
        [
          [
            'rudek',
            'Chwileczkę… Słoik się otworzył. Trzeba było kręcić w drugą stronę. Przyjdziesz na ogórki?',
          ],
        ],
        [
          ['chleb*', 'Chleb się przyda. Ogórki już są.'],
          ['nie lubię|nie jem|nie przyjdę|nie dziękuję', 'Więcej dla mnie.'],
          ['@hour', '{}. Zostawię ci jednego.'],
          ['@day', '{}. Zostawię ci jednego.'],
          ['', 'Dobrze. Zostawię ci jednego.'],
        ]
      ),
    ],
    {
      bye: 'Do zobaczenia. Jak nie otworzę drzwi, to jeszcze śpię. Jak otworzę, to już nie śpię. I jestem zły.',
      glossary: {
        'sam bym': bi('я бы и сам', 'I myself would'),
        szkoda: bi('жаль', 'a pity'),
        trudno: bi('ну что ж, ладно', 'never mind'),
      },
    }
  ),
  t01u3: lesson(
    't01u3v',
    'call',
    'professor',
    ['Профессор звонит', 'The professor is calling'],
    [
      'Профессор не так понял твоё сообщение про замок. Объясни, в чём дело.',
      'The professor has misread your message about a lock. Put him right.',
    ],
    [
      talk(
        [
          'Сломался замок в двери, а не крепость. Объясни.',
          'It’s your door lock, not a castle. Explain.',
        ],
        'Dzień dobry, panie profesorze! Nie chodzi mi o Malbork, tylko o zamek w drzwiach.',
        'Explain that a door lock is broken, not the castle in Malbork. Background: the professor mixed them up because zamek means both.',
        begin('Nie chodzi mi o…, tylko o…'),
        [
          'Zamek, как и «замок», бывает и на горе, и в двери. А ещё это молния на куртке.',
          'Zamek is both a castle and a lock. The zip on your jacket is a zamek too.',
        ],
        [
          [
            'professor',
            'Dzień dobry, tu Żubrowski. Jak to zamek się zepsuł? Przecież Malbork stoi już ponad siedemset lat!',
          ],
        ],
        [
          ['drzwi*', 'W drzwiach! A ja już dzwoniłem do muzeum.'],
          ['', 'Ach tak! A ja już dzwoniłem do muzeum.'],
        ]
      ),
      talk(
        ['Переспроси: специалисту правда шесть лет?', 'Check that you heard that right. He’s six?'],
        'Dobrze rozumiem, że ten specjalista ma sześć lat? Czyli to dziecko?',
        'Check whether the specialist is really six years old. Any surprised question will do.',
        begin('Dobrze rozumiem, że…?'),
        [
          'Dobrze rozumiem, że…? – вежливо даже тогда, когда поверить трудно.',
          'Dobrze rozumiem, że…? stays polite even when you can’t believe your ears.',
        ],
        [['professor', 'Przyślę świetnego specjalistę od zamków. Ma sześć lat.']],
        [['', 'Precyzyjnie mówiąc, sześć i pół.']]
      ),
      talk(
        [
          '12:01 – это рано. Скажи, что для тебя значит po południu.',
          '12:01 is too early. Say what po południu means to you.',
        ],
        'Kiedy mówię „po południu”, mam na myśli raczej czwartą. O dwunastej jeszcze pracuję.',
        'Say that 12:01 is too early and what time “po południu” means for the learner. Any later hour is fine, and so is agreeing to 12:01.',
        begin('Kiedy mówię „po południu”, mam na myśli…'),
        [
          'Południe – ровно двенадцать, но po południu обычно говорят о времени с двух до шести.',
          'Południe is twelve sharp, but po południu usually means somewhere between two and six.',
        ],
        [
          [
            'professor',
            'To mój wnuk, otwiera nawet mój sejf! Przyjdzie jutro po południu, czyli o dwunastej zero jeden.',
          ],
        ],
        [
          ['@hour', '{}? Wybornie, wnuk zdąży zjeść obiad.'],
          ['@yes', 'Wybornie! Wnuk jest jak szwajcarski zegarek.'],
          ['', 'Słusznie! Wnuk zdąży zjeść obiad.'],
        ]
      ),
      talk(
        [
          'Выясни, зачем лестница и какое нужно мороженое.',
          'Ask what the ladder is for and which ice cream the boy likes.',
        ],
        'A po co drabina? I o jakie lody chodzi: waniliowe czy czekoladowe?',
        'Ask what the ladder is for or which ice cream the boy likes. One good question is enough. Background: he is too small to reach the lock.',
        begin('Po co…? I o jakie lody…?'),
        [
          'Po co? спрашивает о цели, dlaczego? – о причине.',
          'Po co? asks what it’s for, dlaczego? asks for the reason.',
        ],
        [
          [
            'professor',
            'Proszę tylko przygotować drabinę i kilogram lodów. Bez lodów wnuk nie pracuje.',
          ],
        ],
        [
          ['drabin*+lod*|drabin*+smak*', 'Drabina, bo jest mały. A lody czekoladowe!'],
          ['drabin*', 'Bez drabiny nie sięga do zamka.'],
          ['lod*|smak*|wanili*|czekolad*', 'Czekoladowe! Po waniliowych zasypia.'],
          ['', 'Wszystko ma swój powód.'],
        ]
      ),
      talk(
        ['Подскажи, как всё объяснить студентам.', 'Help him explain it all to the students.'],
        'Proszę im powiedzieć, że doszło do nieporozumienia: chodziło o zamek w drzwiach. Ale Malbork i tak warto zwiedzić!',
        'Suggest what the professor should tell the students: it was a misunderstanding about a door lock. Any sensible or funny message is fine.',
        begin('Proszę im powiedzieć, że…'),
        [
          'Doszło do nieporozumienia не говорит, кто виноват. В извинениях это очень удобно.',
          'Doszło do nieporozumienia doesn’t say whose fault it was. Very handy in an apology.',
        ],
        [
          [
            'professor',
            'Wnuk wie, co robi. A do Malborka jedzie cały autobus studentów z młotkami! Co mam im powiedzieć?',
          ],
        ],
        [
          ['nieporozumieni*', 'Nieporozumienie! Piękne, długie słowo.'],
          ['przepr*', 'Przeprosiny i ciasto. Zawsze działa!'],
          ['', 'Znakomicie! Powiem to dużymi literami.'],
        ]
      ),
    ],
    {
      bye: 'Czyli wszystko jasne. Do zobaczenia w Malborku!',
      glossary: {
        zamek: bi('замок: в двери или на горе', 'castle; lock'),
        'jak szwajcarski zegarek': bi('как швейцарские часы', 'like a Swiss watch'),
      },
    }
  ),
  t01u4: lesson(
    't01u4v',
    'call',
    'bociana',
    ['Бочана звонит', 'Bociana is calling'],
    [
      'Бочана улетает в Африку. Помоги ей перенести и отменить встречи.',
      'Bociana is off to Africa. Help her move and cancel her plans.',
    ],
    [
      talk(
        ['Предложи новый день для вашего ужина.', 'Suggest a new date for your dinner.'],
        'Przełóżmy ją na kwiecień. Wtedy wracają bociany!',
        'Suggest a new date for the dinner with Bociana. Any later date is fine. Background: she is a stork and comes back from Africa in spring.',
        begin('Przełóżmy ją na…'),
        [
          'Przełożyć na kwiecień, na wiosnę, na przyszły tydzień: после na винительный падеж.',
          'Przełożyć na kwiecień, na wiosnę, na przyszły tydzień: na takes the accusative.',
        ],
        [
          [
            'bociana',
            'Skarbie, marznę! Jutro lecę do Afryki, jak każdy porządny bocian. Na kiedy przełożymy naszą kolację?',
          ],
        ],
        [
          ['kwieci*|wiosn*|marzec|marcu|marca|maj|maju|maja', 'Wiosna! Wrócę cała w kwiatach!'],
          ['tydzień|tygodni*|jutro|dziś|dzisiaj', 'Tak szybko? Ledwo rozpakuję walizki!'],
          ['@day', '{}? Ledwo rozpakuję walizki!'],
          ['', 'Och! Już liczę dni!'],
        ]
      ),
      talk(
        ['Придумай отговорку для Джейсона.', 'Think of an excuse to give Dzejson.'],
        'Napisz, że coś ci wypadło, i poproś o inny termin.',
        'Tell Bociana what to write to her hairdresser Dzejson. An excuse or the truth is fine, and so is a request for another date.',
        begin('Napisz, że coś ci…'),
        [
          'У меня – coś mi wypadło, у тебя – coś ci wypadło. Про Африку можно промолчать.',
          'For me it’s coś mi wypadło, for you coś ci wypadło. No need to mention Africa.',
        ],
        [['bociana', 'A w piątek czeka na mnie Dzejson z nożyczkami! Co mam mu napisać?']],
        [
          ['wypad*', 'Coś mi wypadło… na przykład pióro!'],
          ['chor*|gryp*|gardł*|głos*', 'Chora diwa? Zagram to po mistrzowsku!'],
          ['prawd*|afryk*', 'Prawdę? Cóż za odwaga!'],
          ['', 'Genialne! I dodam jedną łzę.'],
        ]
      ),
      talk(
        ['Посоветуй, что лучше, и объясни почему.', 'Tell her which is better and why.'],
        'Lepiej przesuń wyjazd o tydzień. Ludzie mają już bilety na koncert!',
        'Advise whether to cancel or move the concert or to put off the trip, and say why. Any choice is fine.',
        begin('Lepiej…, bo…'),
        [
          'Дружеский совет – lepiej и повелительное наклонение: lepiej przesuń, lepiej zadzwoń.',
          'For friendly advice, use lepiej and an imperative: lepiej przesuń, lepiej zadzwoń.',
        ],
        [
          [
            'bociana',
            'A w niedzielę śpiewam w operze! Odwołać koncert czy przesunąć Afrykę o tydzień?',
          ],
        ],
        [
          ['odwołaj koncert|odwołać koncert', 'Odwołać koncert? Tłumy będą płakać!'],
          [
            'przesuń wyjazd|przesuń afrykę|przesuń lot|przesuń podróż|przełóż wyjazd|przełóż afrykę|przełóż lot|przełóż podróż',
            'Słusznie! Afryka poczeka, publiczność nie.',
          ],
          ['', 'Masz rację! Serce mówi mi to samo.'],
        ]
      ),
      talk(
        ['Успокой её. Она же аист!', 'Calm her down. She’s a stork, after all!'],
        'Spokojnie, przecież masz skrzydła! Dolecisz bez samolotu.',
        'Calm Bociana down and say how she can still get to Africa. Any way to travel is fine. Background: she is a stork, and the best answer is that she has wings.',
        begin('Spokojnie, przecież masz…'),
        [
          'Przecież напоминает об очевидном: przecież masz skrzydła – у тебя же крылья.',
          'Przecież points out the obvious: przecież masz skrzydła, “but you’ve got wings”.',
        ],
        [['bociana', 'Tragedia! Właśnie odwołali mój lot! Jak ja się teraz dostanę do Afryki?']],
        [
          ['skrzyd*|latać|bocian*|bez samolotu', 'Skrzydła! Zupełnie o nich zapomniałam!'],
          ['pociąg*|statk*|autobus*|samoch*|rower*', 'Z moimi walizkami? Wykluczone!'],
          ['', 'Och, od razu mi lepiej!'],
        ]
      ),
      talk(
        ['Придумай сообщение для её автоответчика.', 'Make up a message for her voicemail.'],
        'Tu Bociana. Jestem w Afryce, więc wszystkie spotkania przekładam na wiosnę. Proszę nie płakać!',
        'Make up a short voicemail greeting for Bociana: she is away, or her plans are moved or cancelled. It may be in her voice or as advice to her.',
        begin('Tu Bociana. Jestem w…, więc…'),
        [
          'По телефону представляются без глагола: tu Bociana, tu Rudek.',
          'On the phone you need no verb to say who it is: tu Bociana, tu Rudek.',
        ],
        [
          [
            'bociana',
            'Jakoś dolecę! A co mam nagrać na swojej poczcie głosowej? Krótko, ale dramatycznie!',
          ],
        ],
        [
          ['płaka*|płacz*|łz*', 'Nie płakać? Ja już płaczę!'],
          ['', 'Cudowne! Już słyszę te oklaski!'],
        ]
      ),
    ],
    {
      bye: 'Skarbie, co ja bym bez ciebie zrobiła? No to lecę. Dosłownie!',
      glossary: {
        naszą: bi('наш', 'our'),
        śpiewam: bi('пою', 'I’m singing'),
        'w operze': bi('в опере', 'at the opera'),
        // She means both.
        'coś mi wypadło': bi(
          'появились дела; что-то выпало',
          'something came up; something fell out'
        ),
      },
    }
  ),
  t01u5: lesson(
    't01u5v',
    'call',
    'dzejson',
    ['Джейсон звонит', 'Dzejson is calling'],
    [
      'Джейсону нужна твоя голова. Откажись, но не обидь его.',
      'Dzejson needs your head. Say no without hurting his feelings.',
    ],
    [
      talk(
        [
          'Откажись: у твоей головы завтра другие планы.',
          'Say no: your head has other plans tomorrow.',
        ],
        'Niestety moja głowa ma już plany na jutro. Ale dzięki, że o niej pomyślałeś!',
        'Politely decline to be Dzejson’s model at tomorrow’s hairdressing contest. A thank-you or a funny reason is welcome. Agreeing is fine too.',
        begin('Niestety moja głowa…'),
        [
          'Спасибо, что вспомнил обо мне: dzięki, że o mnie pomyślałeś. О голове: że o niej pomyślałeś.',
          'Thanks for thinking of me: dzięki, że o mnie pomyślałeś. Of my head: że o niej pomyślałeś.',
        ],
        [
          [
            'dzejson',
            'Siema! Jutro mam konkurs fryzjerski i potrzebuję twojej głowy. Wchodzisz w to?',
          ],
        ],
        [
          ['@yes', 'Wiedziałem! Tylko nie patrz w lustro.'],
          ['głow*', 'Zajęta głowa? To się ceni!'],
          ['', 'Luz, nie naciskam. No, może trochę.'],
        ]
      ),
      talk(
        [
          'Объясни, почему зелёный ирокез сейчас некстати.',
          'Explain why now’s a bad time for a green mohican.',
        ],
        'Może innym razem. W poniedziałek robię zdjęcie do paszportu!',
        'Say why the learner does not want a green mohican now. Any reason is fine, serious or funny, and so is agreeing.',
        begin('Chętnie bym…, ale…'),
        [
          'Może innym razem оставляет надежду. Если её нет, скажи to nie dla mnie.',
          'Może innym razem leaves some hope. If there’s none, say to nie dla mnie.',
        ],
        [['dzejson', 'Spokojnie, to tylko zielony irokez! Za pół roku wszystko odrośnie. To jak?']],
        [
          ['paszport*|zdjęci*', 'Irokez w paszporcie? Szacun na granicy!'],
          ['prac*|szef*|biur*', 'Szef też by chciał, tylko się wstydzi!'],
          ['@yes', 'Serio? Zaraz się wzruszę!'],
          ['', 'Kumam. Zielony nie jest dla każdego.'],
        ]
      ),
      talk(
        ['Предложи кого-нибудь другого и объясни почему.', 'Suggest someone else and say why.'],
        'Zapytaj profesora! On ma najwięcej włosów z nas wszystkich.',
        'Suggest a model for Dzejson and say why. It can be a friend of theirs, anyone else or even the learner.',
        begin('Zapytaj…, bo…'),
        [
          'Zapytać kogo? – profesora, Karolinę, pana Rudka. Предлог не нужен.',
          'Zapytać takes the accusative and no preposition: profesora, Karolinę, pana Rudka.',
        ],
        [
          [
            'dzejson',
            'Potrzebuję jeszcze jednej głowy, a Teodor schował się pod stołem! Kogo mam zapytać?',
          ],
        ],
        [
          ['profesor*', 'Profesor! Z tej grzywy zrobię dżunglę!'],
          ['karolin*', 'Karolina? Ona nie zdejmie chustki!'],
          ['rud*', 'Rudek? Prześpi cały konkurs!'],
          ['bocian*', 'Bociana? Ona będzie przy tym śpiewać!'],
          ['szarlot*', 'Szarlotka? Nie usiedzi ani minuty!'],
          ['', 'Dobry pomysł! Zaraz dzwonię.'],
        ]
      ),
      talk(
        ['Ответь честно, но не обидь его.', 'Be honest, but don’t hurt his feelings.'],
        'Podobają mi się, zwłaszcza na innych głowach! Po prostu nie lubię zielonego.',
        'Answer honestly but kindly whether the learner likes Dzejson’s haircuts. A joke is fine.',
        begin('Podobają mi się, tylko…'),
        [
          'Одна причёска podoba mi się, две podobają mi się: глагол согласуется с причёской.',
          'One haircut podoba mi się, two haircuts podobają mi się: the verb agrees with the hair, not with you.',
        ],
        [['dzejson', 'Tylko powiedz szczerze: podobają ci się moje fryzury?']],
        [
          ['zielon*', 'Zielony to stan umysłu!'],
          ['@yes', 'O rany, chyba się rumienię!'],
          ['', 'Szczerze i z klasą. Szanuję!'],
        ]
      ),
      talk(
        ['Подбодри Джейсона перед конкурсом.', 'Encourage Dzejson before the contest.'],
        'Dasz radę, masz złote ręce! Trzymam kciuki za zielonego irokeza.',
        'Encourage Dzejson before the contest. Any warm or funny words are fine.',
        begin('Dasz… A ja trzymam…'),
        [
          'Trzymam kciuki – держу кулачки. Поляки прячут в кулак большой палец, kciuk.',
          'Trzymam kciuki means “fingers crossed”, but Poles tuck in their thumbs instead.',
        ],
        [['dzejson', 'Wiesz co? Ja się trochę boję tego konkursu. Powiedz mi coś miłego!']],
        [
          ['kciuk*', 'Kciuki? To już nie mogę przegrać!'],
          ['', 'Ej, bo się rozpłaczę!'],
        ]
      ),
    ],
    {
      bye: 'Jesteś super! A zielona farba czeka, jakby co. Na razie!',
      glossary: { 'przy tym': bi('при этом', 'all the while') },
    }
  ),
};

/** Translations of what the characters say, as far as words.ts does not have them yet. */
export const words: Words = {
  'ach tak': ['ах вот как', 'oh, I see'],
  afryka: ['Африка', 'Africa'],
  afrykę: ['Африку', 'Africa'],
  'ani jednej drzemki': ['ни одного дневного сна', 'not a single nap'],
  'ani minuty': ['ни минуты', 'for a minute'],
  'ani słowa': ['ни слова', 'not a word'],
  brzmi: ['звучит', 'sounds'],
  budzik: ['будильник', 'the alarm'],
  'by chciał': ['хотел бы', 'would like one'],
  byle: ['лишь бы', 'as long as'],
  bym: ['бы', 'would'],
  'cała w kwiatach': ['вся в цветах', 'covered in flowers'],
  'cały autobus': ['целый автобус', 'a whole busload of'],
  chleb: ['хлеб', 'bread'],
  'chodzisz spać': ['ложишься спать', 'do you go to bed'],
  'chora diwa': ['больная дива', 'a sick diva'],
  chustki: ['косынку', 'her headscarf'],
  'co mam im powiedzieć': ['что мне им сказать', 'what should I tell them'],
  'co mam mu napisać': ['что мне ему написать', 'what should I write to him'],
  'co mam nagrać': ['что мне записать', 'what should I record'],
  'coś miłego': ['что-нибудь приятное', 'something nice'],
  'cóż za odwaga': ['какая смелость', 'what courage'],
  cudowne: ['чудесно', 'wonderful'],
  'czeka na mnie': ['ждёт меня', 'is waiting for me'],
  czekaj: ['подожди', 'wait'],
  czekoladowe: ['шоколадное', 'chocolate'],
  części: ['части', 'parts'],
  czternasta: ['два часа дня', 'two p.m.'],
  czwarta: ['четыре часа', 'four o’clock'],
  'dla każdego': ['для каждого', 'for everyone'],
  długie: ['длинное', 'long'],
  długopis: ['ручка', 'the pen'],
  'do afryki': ['в Африку', 'to Africa'],
  'do malborka': ['в Мальборк', 'to Malbork'],
  'do muzeum': ['в музей', 'the museum'],
  'do spotkania': ['до встречи', 'until we meet'],
  'do zamka': ['до замка', 'the lock'],
  'do zobaczenia': ['до встречи', 'see you'],
  dobra: ['ладно', 'okay'],
  'dobry pomysł': ['хорошая идея', 'good idea'],
  dodam: ['добавлю', 'I’ll add'],
  dolecę: ['долечу', 'I’ll get there'],
  dorzucę: ['подкину', 'I’ll throw in'],
  dosłownie: ['буквально', 'literally'],
  drabina: ['лестница', 'the ladder'],
  drabinę: ['лестницу', 'a ladder'],
  drabiny: ['лестницы', 'a ladder'],
  dramatycznie: ['драматично', 'dramatically'],
  drzemka: ['дневной сон', 'a nap'],
  drzemkami: ['дневными снами', 'naps'],
  drzemkę: ['дневной сон', 'nap'],
  'dwóch i pół': ['двух с половиной', 'two and a half'],
  dwudziesta: ['восемь вечера', 'eight p.m.'],
  dwunasta: ['двенадцать часов', 'twelve o’clock'],
  'dwunastej zero jeden': ['12:01', '12:01'],
  dzień: ['день', 'the day'],
  dziewiąta: ['девять часов', 'nine o’clock'],
  dziwnie: ['странно', 'strangely'],
  dzwoniłem: ['я звонил', 'I’ve rung'],
  dżunglę: ['джунгли', 'a jungle'],
  ej: ['эй', 'hey'],
  fryzjerski: ['парикмахерский', 'hairdressing'],
  genialne: ['гениально', 'brilliant'],
  głowy: ['голова', 'head'],
  gości: ['гостей', 'visitors'],
  'i tak': ['всё равно', 'anyway'],
  irokez: ['ирокез', 'mohican'],
  'jak każdy porządny bocian': ['как всякий приличный аист', 'like any decent stork'],
  'jak nie otworzę': ['если не открою', 'if I don’t open'],
  'jak otworzę': ['если открою', 'if I do open'],
  'jakby co': ['если что', 'just in case'],
  jakoś: ['как-нибудь', 'somehow'],
  'jedną łzę': ['одну слезу', 'one tear'],
  jednego: ['один', 'one'],
  'jeszcze jednej': ['ещё одна', 'one more'],
  'jeszcze raz': ['ещё раз', 'once more'],
  kaczki: ['утки', 'ducks'],
  kalendarz: ['календарь', 'my diary'],
  kawiarni: ['кофейне', 'the café'],
  'każda po godzinie': ['каждая по часу', 'an hour each'],
  kciuki: ['кулачки', 'fingers crossed'],
  kelnera: ['официанта', 'waiter'],
  kelnerowi: ['официанту', 'to the waiter'],
  kelnerze: ['официанте', 'waiter'],
  kilogram: ['килограмм', 'a kilo of'],
  'kogo mam zapytać': ['кого мне спросить', 'who should I ask'],
  konkurs: ['конкурс', 'a contest'],
  konkursu: ['конкурса', 'contest'],
  krótko: ['коротко', 'keep it short'],
  kumam: ['понимаю (разг.)', 'got it (informal)'],
  lecę: ['лечу', 'I’m flying'],
  ledwo: ['едва', 'barely'],
  'liczę dni': ['считаю дни', 'counting the days'],
  lodów: ['мороженого', 'ice cream'],
  lodówka: ['холодильник', 'the fridge'],
  lodówkę: ['холодильник', 'my fridge'],
  lody: ['мороженое', 'the ice cream'],
  ludzie: ['люди', 'people'],
  luz: ['без проблем (разг.)', 'no stress (informal)'],
  łaskocze: ['щекочется', 'tickles'],
  'ma sześć lat': ['ему шесть лет', 'he’s six'],
  malbork: ['Мальборк, город с огромным замком', 'Malbork, a town with a huge castle'],
  malborku: ['Мальборке', 'Malbork'],
  mały: ['маленький', 'small'],
  marznę: ['мёрзну', 'I’m freezing'],
  'masz rację': ['верно говоришь', 'you’re right'],
  'mi lepiej': ['мне лучше', 'I feel better'],
  'mi się nie spieszy': ['я не спешу', 'I’m in no hurry'],
  'miło z twojej strony': ['мило с твоей стороны', 'nice of you'],
  młotkami: ['молотками', 'hammers'],
  moimi: ['моими', 'my'],
  'moje fryzury': ['мои причёски', 'my haircuts'],
  moment: ['минутку', 'one moment'],
  'na granicy': ['на границе', 'at the border'],
  'na kiedy': ['на какой день', 'to what day'],
  'na razie': ['пока', 'see you'],
  naciskam: ['давлю', 'I’m pushing'],
  najciekawsza: ['интереснее всего', 'at its most interesting'],
  nas: ['нас', 'us'],
  nastawię: ['поставлю', 'I’ll set'],
  następną: ['следующий', 'next'],
  'nie myję': ['не мою', 'I won’t wash'],
  'no, może trochę': ['ну, может, немного', 'well, maybe a bit'],
  'no dobra': ['ну ладно', 'all right then'],
  'no nareszcie': ['ну наконец-то', 'finally'],
  'no to': ['ну тогда', 'well then'],
  'no to lecę': ['ну, я полетела', 'right, must fly'],
  nożyczkami: ['ножницами', 'scissors'],
  'o, nocna sowa': ['о, ночная сова', 'oh, a night owl'],
  'o nich': ['о них', 'about them'],
  'o rany': ['ой', 'oh my'],
  och: ['ох', 'oh'],
  'od spania': ['для сна', 'for sleeping'],
  'od wtorku otwieram': ['со вторника открываю', 'since Tuesday I’ve been opening'],
  odrośnie: ['отрастёт', 'will grow back'],
  ogarnę: ['улажу (разг.)', 'I’ll sort out (informal)'],
  ogórki: ['огурцы', 'gherkins'],
  ogórków: ['огурцов', 'of gherkins'],
  opowiem: ['расскажу', 'I’ll tell you'],
  otwiera: ['открывает', 'opens'],
  pa: ['пока', 'bye'],
  paszporcie: ['паспорте', 'a passport'],
  patrz: ['смотри', 'look'],
  patrzę: ['смотрю', 'I’m looking'],
  pełny: ['полный', 'full'],
  pierwsza: ['час', 'one o’clock'],
  piętnasta: ['три часа дня', 'three p.m.'],
  pióro: ['перо', 'a feather'],
  piszę: ['пишу', 'I’m writing'],
  plotka: ['сплетня', 'gossip'],
  plotkę: ['сплетня', 'some gossip'],
  płaczę: ['плачу', 'I’m crying'],
  płakać: ['плакать', 'weep'],
  'po mistrzowsku': ['мастерски', 'masterfully'],
  'po południu': ['днём, после полудня', 'in the afternoon'],
  'poczcie głosowej': ['автоответчике', 'voicemail'],
  poczeka: ['подождёт', 'can wait'],
  'podobają ci się': ['тебе нравятся', 'do you like'],
  podsłuchał: ['подслушал', 'overhears'],
  podsłuchują: ['подслушивают', 'eavesdrop'],
  podziwiam: ['восхищаюсь', 'I’m impressed'],
  pokazałbym: ['я показал бы', 'I’d have shown'],
  pomożesz: ['поможешь', 'will you help'],
  'ponad siedemset lat': ['больше семисот лет', 'for over seven hundred years'],
  poważna: ['серьёзное', 'serious'],
  powiedz: ['скажи', 'tell me'],
  'powiedz mi': ['скажи мне', 'tell me'],
  powiem: ['скажу', 'I’ll say'],
  prawie: ['почти', 'almost'],
  'precyzyjnie mówiąc': ['точнее говоря', 'to be precise'],
  przegrać: ['проиграть', 'lose'],
  przeprosiny: ['извинения', 'an apology'],
  przerwę: ['перерыв', 'a break'],
  prześpi: ['проспит', 'he’ll sleep through'],
  przygotować: ['приготовить', 'to get ready'],
  przyjdziesz: ['придёшь', 'will you come'],
  przyniosę: ['принесу', 'I’ll bring'],
  przyślę: ['пришлю', 'I’ll send'],
  radia: ['радио', 'the radio station'],
  rąk: ['рук', 'my hands'],
  rodzinny: ['семейный', 'family'],
  'rozmowa na telefon': ['телефонный разговор', 'something for the phone'],
  rozpakuję: ['распакую', 'I’ll have unpacked'],
  rozsądne: ['разумное', 'sensible'],
  'schował się': ['спрятался', 'is hiding'],
  sejf: ['сейф', 'safe'],
  sen: ['сон', 'sleep'],
  serio: ['серьёзно', 'seriously'],
  siedemnasta: ['пять вечера', 'five p.m.'],
  siema: ['привет', 'hiya'],
  'się przyda': ['пригодится', 'will come in handy'],
  'się rozmyśliłem': ['я передумал', 'I’ve changed my mind'],
  'się rozpłaczę': ['расплачусь', 'I’ll cry'],
  'się rumienię': ['краснею', 'I’m blushing'],
  'się spotkamy': ['встретимся', 'shall we meet'],
  'się teraz dostanę': ['теперь доберусь', 'will get now'],
  'się trochę boję': ['немного боюсь', 'am a bit scared of'],
  'się wstydzi': ['стесняется', 'is shy'],
  'się wzruszę': ['расчувствуюсь', 'I’ll get emotional'],
  'się zepsuł': ['сломался', 'is broken'],
  sięga: ['достаёт', 'reaches'],
  skarbie: ['сокровище моё', 'darling'],
  skrócę: ['сокращу', 'I’ll cut it down'],
  skrzydła: ['крылья', 'wings'],
  słoik: ['банку', 'a jar'],
  'słoik się otworzył': ['банка открылась', 'the jar has opened'],
  słusznie: ['верно', 'quite right'],
  smutne: ['грустная', 'sad'],
  'specjalistę od zamków': ['специалиста по замкам', 'lock expert'],
  'stan umysłu': ['состояние души', 'a state of mind'],
  stołem: ['столом', 'the table'],
  studentów: ['студентов', 'students'],
  swojej: ['своём', 'my'],
  'swój powód': ['своя причина', 'its reason'],
  szacun: ['респект (разг.)', 'respect (informal)'],
  szanuję: ['уважаю', 'respect'],
  szczerze: ['честно', 'honestly'],
  szeptać: ['шептать', 'whisper'],
  'sześć i pół': ['шесть с половиной', 'six and a half'],
  'środek nocy': ['середина ночи', 'the middle of the night'],
  świetnego: ['отличного', 'a brilliant'],
  świetnie: ['отлично', 'great'],
  'te oklaski': ['эти аплодисменты', 'the applause'],
  tłumy: ['толпы', 'crowds'],
  'to jak': ['ну так как', 'so, how about it'],
  'to się ceni': ['это я уважаю', 'I respect that'],
  tragedia: ['трагедия', 'disaster'],
  'trzeba było kręcić': ['надо было крутить', 'I should have been turning it'],
  trzecia: ['три часа', 'three o’clock'],
  trzy: ['три', 'three'],
  trzynasta: ['час дня', 'one p.m.'],
  twojej: ['твоя', 'your'],
  uprzedzam: ['предупреждаю', 'be warned'],
  usiedzi: ['усидит', 'sit still'],
  uwielbiam: ['обожаю', 'I adore'],
  'w drugą stronę': ['в другую сторону', 'the other way'],
  'w nocy': ['ночью', 'at night'],
  'w skrócie': ['вкратце', 'in short'],
  walizkami: ['чемоданами', 'suitcases'],
  walizki: ['чемоданы', 'my suitcases'],
  waniliowych: ['ванильного', 'vanilla'],
  'wchodzisz w to': ['ты в деле', 'are you in'],
  wie: ['знает', 'knows'],
  wiedziałem: ['я так и знал', 'I knew it'],
  'wiesz co': ['знаешь что', 'you know what'],
  wiosna: ['весна', 'spring'],
  'właśnie odwołali': ['только что отменили', 'they’ve just cancelled'],
  wnuk: ['внук', 'grandson'],
  współczuję: ['сочувствую', 'my sympathies'],
  wstajesz: ['встаёшь', 'do you get up'],
  'wszystko jasne': ['всё ясно', 'all clear'],
  wybornie: ['превосходно', 'splendid'],
  wykluczone: ['исключено', 'out of the question'],
  wykombinować: ['придумать (разг.)', 'to wangle (informal)'],
  'z klasą': ['со вкусом', 'with class'],
  'z tej grzywy': ['из этой гривы', 'out of that mane'],
  'za pół roku': ['через полгода', 'in six months'],
  zagram: ['сыграю', 'I’ll play'],
  zamek: ['замок', 'castle; lock'],
  zapisane: ['записано', 'got that down'],
  zapomniałam: ['я забыла', 'I forgot'],
  zasypia: ['засыпает', 'he falls asleep'],
  zazdroszczę: ['завидую', 'I envy you'],
  zdąży: ['успеет', 'will have time'],
  zdążymy: ['успеем', 'we’ll make it'],
  zdejmie: ['снимет', 'take off'],
  zgodził: ['согласился', 'has agreed'],
  'zielona farba': ['зелёная краска', 'the green dye'],
  zielony: ['зелёный', 'green'],
  zjeść: ['поесть', 'to eat'],
  zły: ['сердит', 'cross'],
  znakomicie: ['великолепно', 'excellent'],
  znowu: ['опять', 'again'],
  zobaczę: ['посмотрю', 'I’ll see'],
  zostawię: ['оставлю', 'I’ll leave'],
  zresztą: ['впрочем', 'besides'],
  zrobię: ['сделаю', 'I’ll make'],
  zrobiła: ['сделала', 'do'],
  zupełnie: ['совсем', 'completely'],
  żubrowski: ['Жубровский', 'Żubrowski'],
  życie: ['жизнь', 'life'],
  żyją: ['живут', 'live'],
};
