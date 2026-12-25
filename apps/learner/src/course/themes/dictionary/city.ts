import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  przystanek: page(
    [
      'Tu zatrzymuje się autobus albo tramwaj. Czasem nawet ten, na który czekasz.',
      'Здесь останавливается автобус или трамвай. Иногда даже тот, который нужен. А у метро – stacja.',
      'Where a bus or a tram stops, sometimes even the one you’re waiting for. The metro has a stacja.',
    ],
    [
      ['czekać na *przystanku*', 'ждать на остановке', 'to wait at the stop'],
      ['*przystanek* na żądanie', 'остановка по требованию', 'a request stop'],
      ['dwa *przystanki* dalej', 'через две остановки', 'two stops further on'],
      ['pięć *przystanków* stąd', 'пять остановок отсюда', 'five stops from here'],
      ['kiosk za *przystankiem*', 'киоск за остановкой', 'the kiosk behind the stop'],
    ],
    [
      [
        'Do pracy mam trzy *przystanki*, czyli dokładnie jedną kawę.',
        'До работы три остановки, то есть ровно один кофе.',
        'It’s three stops to work, which is exactly one coffee.',
      ],
      [
        'Na następnym *przystanku* wsiądą kontrolerzy, a profesor dalej szuka biletu między stronami książki.',
        'На следующей остановке войдут контролёры, а профессор всё ищет билет между страницами книги.',
        'The inspectors get on at the next stop, and the professor is still leafing through his book for the ticket.',
      ],
      [
        '*Przystanek* przenieśli za róg i od wczoraj wszyscy czekają w złym miejscu.',
        'Остановку перенесли за угол, и со вчерашнего дня все ждут не там.',
        'They moved the stop round the corner, and since yesterday everyone has been waiting in the wrong place.',
      ],
    ],
    [
      ['*przystanek* autobusowy', 'автобусная остановка', 'a bus stop'],
      ['*przystanek* tramwajowy', 'трамвайная остановка', 'a tram stop'],
      ['*przystanek* końcowy', 'конечная остановка', 'the last stop'],
    ],
    [
      'Przystań – это пристань, туда приходят корабли. А остановка в работе, перерыв, – przerwa.',
      'Przystań looks similar, but boats stop there. And when you stop for a rest at work, it’s przerwa.',
    ]
  ),
  korek: page(
    [
      'Wszyscy jadą w tę samą stronę i dlatego nikt nie jedzie.',
      'Все едут в одну сторону, и поэтому никто не едет. В бутылке пробка – тоже korek.',
      'Everybody is going the same way, so nobody is moving. The cork in a bottle is a korek too.',
    ],
    [
      ['stać w *korku*', 'стоять в пробке', 'to be stuck in traffic'],
      ['ominąć *korek*', 'объехать пробку', 'to get round a traffic jam'],
      ['duże *korki* w centrum', 'большие пробки в центре', 'heavy traffic in the centre'],
      ['miasto bez *korków*', 'город без пробок', 'a city without traffic jams'],
      ['wyjechać przed *korkami*', 'выехать до пробок', 'to leave before the traffic builds up'],
    ],
    [
      [
        'Na Puławskiej był taki *korek*, że wyprzedziła nas pani z wózkiem.',
        'На Пулавской была такая пробка, что нас обогнала женщина с коляской.',
        'The traffic on Puławska was so bad that a woman with a pram overtook us.',
      ],
      [
        'Wyjedźmy o szóstej, to ominą nas *korki* i śniadanie u cioci.',
        'Давай выедем в шесть, тогда минуем и пробки, и завтрак у тёти.',
        'Let’s leave at six, and we’ll miss both the traffic and breakfast at Auntie’s.',
      ],
      [
        'Szef stoi w tym samym *korku*, więc zebranie zacznie się, kiedy ruszymy.',
        'Начальник стоит в той же пробке, так что собрание начнётся, когда мы тронемся.',
        'The boss is stuck in the same jam, so the meeting will start when we get moving.',
      ],
    ],
    [
      ['utknąć w *korku*', 'застрять в пробке', 'to get stuck in traffic'],
      ['*korek* na autostradzie', 'пробка на автостраде', 'a traffic jam on the motorway'],
      ['*korek* od butelki', 'пробка от бутылки', 'a bottle cork'],
    ],
    [
      'Korki бывают не только на дороге. Iść na korki – идти к репетитору, от слова korepetycje. А ещё korki – это бутсы.',
      'Korki aren’t only on the road. Iść na korki means to go to a private lesson, and korki are also football boots.',
    ]
  ),
  skrzyżowanie: page(
    [
      'Tu spotykają się dwie ulice. Bez znaków i świateł pierwszy jedzie ten z prawej.',
      'Здесь встречаются две улицы. Если нет ни знаков, ни светофора, первым едет тот, кто справа.',
      'Where two streets meet. With no signs or lights, whoever comes from the right goes first.',
    ],
    [
      ['na *skrzyżowaniu* w lewo', 'на перекрёстке налево', 'left at the crossroads'],
      ['szkoła za *skrzyżowaniem*', 'школа за перекрёстком', 'the school past the crossroads'],
      ['dojechać do *skrzyżowania*', 'доехать до перекрёстка', 'to drive up to the crossroads'],
      ['kilka *skrzyżowań* dalej', 'через несколько перекрёстков', 'a few junctions further on'],
      ['niebezpieczne *skrzyżowanie*', 'опасный перекрёсток', 'a dangerous junction'],
    ],
    [
      [
        'Samochód zepsuł nam się na środku *skrzyżowania* i poznaliśmy całe miasto.',
        'Машина сломалась у нас посреди перекрёстка, и мы познакомились со всем городом.',
        'Our car broke down in the middle of the crossroads, and we met the whole town.',
      ],
      [
        'Przed każdym *skrzyżowaniem* profesor pyta, czy prawa ręka to ta z zegarkiem.',
        'Перед каждым перекрёстком профессор спрашивает, правда ли, что правая рука – та, что с часами.',
        'Before every crossroads the professor asks whether his right hand is the one with the watch.',
      ],
      [
        'To spokojne *skrzyżowanie*: trzy samochody dziennie i jeden traktor.',
        'Это спокойный перекрёсток: три машины в день и один трактор.',
        'It’s a quiet crossroads: three cars a day and one tractor.',
      ],
    ],
    [
      ['ruchliwe *skrzyżowanie*', 'оживлённый перекрёсток', 'a busy junction'],
      [
        '*skrzyżowanie* ze światłami',
        'перекрёсток со светофором',
        'a junction with traffic lights',
      ],
    ],
    [
      'Перекрёсток двух улиц – skrzyżowanie Puławskiej z Wilanowską или Puławskiej i Wilanowskiej. А угол улиц – róg.',
      'Name both streets: skrzyżowanie Puławskiej z Wilanowską, or Puławskiej i Wilanowskiej. A street corner is róg.',
    ]
  ),
  chodnik: page(
    [
      'Część ulicy dla pieszych. Zimą zwykle odśnieża ją właściciel domu, który stoi tuż przy niej.',
      'Часть улицы для пешеходов. Зимой снег здесь обычно убирает владелец дома, который стоит вплотную к тротуару.',
      'The part of the street for people on foot. In winter it’s usually the owner of the house right beside it who clears the snow.',
    ],
    [
      ['iść *chodnikiem*', 'идти по тротуару', 'to walk along the pavement'],
      ['parkować na *chodniku*', 'парковаться на тротуаре', 'to park on the pavement'],
      ['zejść z *chodnika*', 'сойти с тротуара', 'to step off the pavement'],
      ['wąskie *chodniki*', 'узкие тротуары', 'narrow pavements'],
      ['zamiatać *chodnik*', 'подметать тротуар', 'to sweep the pavement'],
    ],
    [
      [
        'Hulajnoga leży na środku *chodnika*, jakby to ona była zmęczona.',
        'Самокат лежит посреди тротуара, как будто это он устал.',
        'A scooter is lying in the middle of the pavement, as if it were the tired one.',
      ],
      [
        'Nowy *chodnik* kończy się nagle w trawie, bo skończyły się też pieniądze.',
        'Новый тротуар вдруг обрывается в траве, потому что деньги тоже кончились.',
        'The new pavement ends suddenly in the grass, because the money ended too.',
      ],
      [
        'Dzieci narysowały na *chodniku* smoka i teraz wszyscy grzecznie go omijają.',
        'Дети нарисовали на тротуаре дракона, и теперь все вежливо его обходят.',
        'The children drew a dragon on the pavement, and now everyone politely walks round it.',
      ],
    ],
    [
      ['odśnieżyć *chodnik*', 'расчистить тротуар от снега', 'to clear the snow off the pavement'],
      ['ruchomy *chodnik*', 'движущаяся дорожка, траволатор', 'a moving walkway'],
    ],
    [
      'Дома chodnik – это узкий коврик, дорожка в коридоре. Слово trotuar в польском есть, но звучит старомодно.',
      'Indoors a chodnik is a long narrow rug in the hall. So you can sweep one and hoover the other.',
    ]
  ),
  przejście: page(
    [
      'Białe pasy na ulicy. Jeśli nie ma świateł, pieszy, który na nie wchodzi, ma pierwszeństwo przed samochodem.',
      'Белые полосы на дороге. Если нет светофора, машина должна пропустить пешехода, который на них ступает. А трамвай не обязан.',
      'White stripes on the road. If there are no lights, cars must give way to a person stepping onto them. Trams don’t have to.',
    ],
    [
      ['*przejście* jest za rogiem', 'переход за углом', 'the crossing is round the corner'],
      ['na *przejściu* dla pieszych', 'на пешеходном переходе', 'on a pedestrian crossing'],
      ['dojść do *przejścia*', 'дойти до перехода', 'to walk as far as the crossing'],
      [
        'zwolnić przed *przejściem*',
        'притормозить перед переходом',
        'to slow down before a crossing',
      ],
    ],
    [
      [
        'Kaczka z małymi weszła na *przejście* i cała ulica grzecznie czekała.',
        'Утка с утятами вышла на переход, и вся улица вежливо ждала.',
        'A duck and her ducklings walked onto the crossing, and the whole street waited politely.',
      ],
      [
        'Przed *przejściem* Karolina chowa telefon, nawet w połowie najlepszej plotki.',
        'Перед переходом Каролина убирает телефон, даже посреди самой интересной сплетни.',
        'Before a crossing Karolina puts her phone away, even halfway through the best gossip.',
      ],
      [
        'Na dworzec idzie się *przejściem* podziemnym, obok kwiaciarni i sklepu z parasolami.',
        'На вокзал идут по подземному переходу, мимо цветочного и магазина зонтов.',
        'You get to the station through the underpass, past the florist’s and the umbrella shop.',
      ],
    ],
    [
      ['*przejście* dla pieszych', 'пешеходный переход', 'a pedestrian crossing'],
      ['*przejście* podziemne', 'подземный переход', 'an underpass'],
      ['*przejście* graniczne', 'пограничный переход', 'a border crossing'],
    ],
    [
      'Перейти улицу – przejść przez ulicę, с предлогом przez. А człowiek po przejściach – это тот, кто многое пережил.',
      'You cross a street with przez: przejść przez ulicę. And człowiek po przejściach is somebody who’s been through a lot.',
    ]
  ),
  objazd: page(
    [
      'Dłuższa droga, kiedy ta krótka jest zamknięta. Wskazują ją żółte tablice.',
      'Дорога подлиннее, когда короткая закрыта. Путь показывают жёлтые таблички.',
      'The long way round when the short one is closed. Yellow signs show you where to go.',
    ],
    [
      ['jechać *objazdem*', 'ехать в объезд', 'to take a diversion'],
      ['*objazd* przez las', 'объезд через лес', 'a diversion through the forest'],
      ['szukać *objazdu*', 'искать объезд', 'to look for a way round'],
      ['mapa *objazdów*', 'схема объездов', 'a map of the diversions'],
    ],
    [
      [
        '*Objazd* obowiązuje już szósty miesiąc i zdążyliśmy polubić tamtejszą piekarnię.',
        'Объезд действует уже шестой месяц, и мы успели полюбить тамошнюю булочную.',
        'The diversion is in its sixth month, and we’ve grown fond of the bakery there.',
      ],
      [
        'Tramwaje jeżdżą dziś *objazdem*, więc pan Rudek zobaczył dzielnicę, o której tylko czytał.',
        'Трамваи сегодня идут в объезд, и Рудек увидел район, о котором только читал.',
        'The trams are on diversion today, so Rudek saw a part of town he’d only read about.',
      ],
      [
        'Po dziesięciu kilometrach, na końcu *objazdu*, stał znak z napisem „Objazd”.',
        'Через десять километров, в конце объезда, стоял знак с надписью «Объезд».',
        'Ten kilometres later, at the end of the diversion, stood a sign saying “Diversion”.',
      ],
    ],
    [
      ['wyznaczyć *objazd*', 'организовать объезд', 'to set up a diversion'],
      ['pojechać *objazdem*', 'поехать в объезд', 'to go the long way round'],
    ],
    [
      'Объехать пробку – чаще всего ominąć korek. А szef mnie objechał в разговоре значит «начальник меня отругал».',
      'To get round a traffic jam is usually ominąć korek. In casual Polish szef mnie objechał means the boss told me off.',
    ]
  ),
  mandat: page(
    [
      'Kara, którą trzeba zapłacić, na przykład za zbyt szybką jazdę.',
      'Штраф за скорость или парковку. В разговоре так называют и штраф за проезд без билета.',
      'A fine for speeding or bad parking, and in everyday speech for riding without a ticket too.',
    ],
    [
      ['dostać *mandat*', 'получить штраф', 'to get a fine'],
      ['sto złotych *mandatu*', 'сто злотых штрафа', 'a hundred-zloty fine'],
      ['wysokie *mandaty*', 'высокие штрафы', 'heavy fines'],
      ['skończyło się *mandatem*', 'кончилось штрафом', 'it ended in a fine'],
      ['uzbierać pięć *mandatów*', 'собрать пять штрафов', 'to collect five fines'],
    ],
    [
      [
        'Obyło się bez *mandatu*, bo policjant też nie rozumiał tego znaku.',
        'Обошлось без штрафа, потому что полицейский тоже не понимал этого знака.',
        'We got away without a fine, because the police officer didn’t understand the sign either.',
      ],
      [
        'Teodor ma w kalendarzu rubrykę na *mandaty*, od dziesięciu lat pustą.',
        'У Теодора в ежедневнике есть графа для штрафов, и она пустует уже десять лет.',
        'Teodor has a column for fines in his diary, and it has been empty for ten years.',
      ],
      [
        'Za parkowanie na trawniku grozi *mandat* i długa rozmowa z panem Rudkiem.',
        'За парковку на газоне грозит штраф и долгий разговор с Рудеком.',
        'Parking on the grass can get you a fine and a long talk with Rudek.',
      ],
    ],
    [
      ['*mandat* za prędkość', 'штраф за превышение скорости', 'a speeding ticket'],
      ['wystawić *mandat*', 'выписать штраф', 'to issue a fine'],
      ['zapłacić *mandat*', 'заплатить штраф', 'to pay a fine'],
    ],
    [
      'Полномочия депутата – тоже mandat, но в быту это почти всегда штраф. Если штраф назначает суд, это grzywna.',
      'A seat in parliament is a mandat too, but in daily life it’s nearly always a fine. A fine set by a court is grzywna.',
    ]
  ),
  zaparkować: page(
    [
      'Postawić gdzieś samochód i pójść dalej pieszo.',
      'Поставить машину и дальше пойти пешком. Иногда довольно далеко.',
      'To leave the car somewhere and continue on foot, sometimes quite a long way.',
    ],
    [
      ['nie ma gdzie *zaparkować*', 'негде припарковаться', 'there’s nowhere to park'],
      ['*zaparkuj* za rogiem', 'припаркуйся за углом', 'park round the corner'],
      ['*zaparkowała* przed szkołą', 'она припарковалась у школы', 'she parked outside the school'],
      ['*parkuję* na podwórku', 'паркуюсь во дворе', 'I park in the courtyard'],
      ['*parkują* na chodniku', 'они паркуются на тротуаре', 'they park on the pavement'],
    ],
    [
      [
        'Bociana *zaparkowała* na scenie, bo przed operą nie było miejsca.',
        'Бочана припарковалась на сцене, потому что перед оперой не было места.',
        'Bociana parked on the stage, because there was no space outside the opera.',
      ],
      [
        'Zanim *zaparkujemy*, film się skończy i zostanie nam tylko popcorn.',
        'Пока мы припаркуемся, фильм кончится, и нам останется только попкорн.',
        'By the time we park, the film will be over and we’ll only have the popcorn.',
      ],
      [
        'Sąsiad *parkuje* tak równo, że ludzie robią zdjęcia.',
        'Сосед паркуется так ровно, что люди фотографируют.',
        'Our neighbour parks so neatly that people take photos.',
      ],
    ],
    [
      ['*zaparkować* samochód', 'припарковать машину', 'to park a car'],
      ['*zaparkować* równolegle', 'припарковаться параллельно', 'to parallel park'],
    ],
    [
      'По-русски парковаться, а по-польски без się: parkuję na podwórku. Парковка как место – parking.',
      'The place is parking, the action is parkowanie: darmowy parking, but opłata za parkowanie.',
    ]
  ),
  skręcić: page(
    [
      'Nie jechać dalej prosto, tylko w lewo albo w prawo.',
      'Уйти с прямой дороги налево или направо, на машине или пешком.',
      'To stop going straight on and go left or right, by car or on foot.',
    ],
    [
      ['*skręcić* w prawo', 'повернуть направо', 'to turn right'],
      ['*skręć* za apteką', 'поверни за аптекой', 'turn after the chemist’s'],
      [
        'autobus *skręcił* w Długą',
        'автобус свернул на Длугую',
        'the bus turned into Długa Street',
      ],
      ['droga *skręca* do lasu', 'дорога сворачивает к лесу', 'the road turns towards the forest'],
      ['nie *skręcaj* w lewo', 'не поворачивай налево', 'don’t turn left'],
    ],
    [
      [
        'Profesor *skręcił* za kimś w zielonej kurtce i trafił na cudze wesele.',
        'Профессор свернул за кем-то в зелёной куртке и попал на чужую свадьбу.',
        'The professor turned after somebody in a green jacket and ended up at a stranger’s wedding.',
      ],
      [
        'Jeśli teraz *skręcimy*, zdążymy na obiad, a jeśli nie, to tylko na zmywanie.',
        'Если сейчас свернём, успеем на обед, а если нет – только на мытьё посуды.',
        'If we turn now, we’ll be in time for lunch. If not, only for the washing-up.',
      ],
      [
        'Rowerzysta przed nami pokazuje, że *skręca*, i robi to już od kilometra.',
        'Велосипедист перед нами показывает, что поворачивает, и делает это уже целый километр.',
        'The cyclist ahead has been signalling a turn for a whole kilometre.',
      ],
    ],
    [
      ['*skręcić* w lewo', 'повернуть налево', 'to turn left'],
      ['*skręcić* w boczną ulicę', 'свернуть в переулок', 'to turn into a side street'],
      ['*skręcić* kostkę', 'подвернуть ногу', 'to sprain an ankle'],
    ],
    [
      'Развернуться и поехать назад – zawrócić, повернуться к кому-то – odwrócić się. С улицей – w: skręcić w Długą.',
      'To turn back is zawrócić, to turn round and look is odwrócić się. With a street it’s w: skręcić w Długą.',
    ]
  ),
  wysiąść: page(
    [
      'Wyjść z autobusu, pociągu albo samochodu.',
      'Выйти из автобуса, поезда или машины. И даже из лифта: wysiąść z windy.',
      'To get off a bus or a train, or out of a car. Even out of a lift: wysiąść z windy.',
    ],
    [
      ['*wysiąść* z tramwaju', 'выйти из трамвая', 'to get off a tram'],
      ['gdzie *wysiadamy*?', 'где мы выходим?', 'where do we get off?'],
      ['*wysiądź* przy szkole', 'выйди у школы', 'get off at the school'],
      ['wszyscy już *wysiedli*', 'все уже вышли', 'everybody has got off'],
      ['*wysiądę* przy moście', 'я выйду у моста', 'I’ll get off by the bridge'],
    ],
    [
      [
        'Profesor *wysiadł* w Radomiu, choć miał bilet do Krakowa i dobre chęci.',
        'Профессор вышел в Радоме, хотя у него был билет до Кракова и благие намерения.',
        'The professor got off in Radom, though he had a ticket to Kraków and good intentions.',
      ],
      [
        'Zanim *wysiądziesz*, sprawdź, czy masz telefon, klucze i własny parasol.',
        'Прежде чем выходить, проверь, на месте ли телефон, ключи и собственный зонт.',
        'Before you get off, check that you have your phone, your keys and your own umbrella.',
      ],
      [
        'Pan Rudek zawsze *wysiada* pierwszy, bo od dwóch stacji stoi przy drzwiach.',
        'Рудек всегда выходит первым, потому что уже две станции стоит у дверей.',
        'Rudek is always first off, because he’s been standing at the door for two stations.',
      ],
    ],
    [
      ['*wysiąść* na przystanku', 'выйти на остановке', 'to get off at a stop'],
      ['*wysiąść* z samochodu', 'выйти из машины', 'to get out of a car'],
      ['winda *wysiadła*', 'лифт сломался (разговорное)', 'the lift has packed up (casual)'],
    ],
    [
      'Из транспорта – wysiąść, из комнаты – wyjść. «Вы выходите?» в автобусе – Wysiada pan? или Wysiada pani?',
      'You leave a bus with wysiąść and a room with wyjść. To ask on a bus: Wysiada pan? or Wysiada pani?',
    ]
  ),
  'rozkład jazdy': page(
    [
      'Lista godzin, o których odjeżdżają autobusy i pociągi. A przynajmniej powinny.',
      'Список, когда отходят автобусы и поезда, хотя бы в теории. Меняется только первое слово: w rozkładzie jazdy.',
      'A list of when buses and trains leave, at least in theory. Only the first word changes: w rozkładzie jazdy.',
    ],
    [
      ['sprawdzić *rozkład jazdy*', 'посмотреть расписание', 'to check the timetable'],
      ['zmiana *rozkładu jazdy*', 'изменение расписания', 'a change to the timetable'],
      ['zgodnie z *rozkładem jazdy*', 'по расписанию', 'according to the timetable'],
      ['nie ma go w *rozkładzie jazdy*', 'его нет в расписании', 'it isn’t in the timetable'],
      ['nowe *rozkłady jazdy*', 'новые расписания', 'new timetables'],
    ],
    [
      [
        'W niedzielę obowiązuje inny *rozkład jazdy*, o czym zawsze dowiadujemy się na przystanku.',
        'В воскресенье действует другое расписание, и узнаём мы об этом всегда на остановке.',
        'There’s a different timetable on Sundays, and we always find that out at the stop.',
      ],
      [
        'Teodor zna *rozkład jazdy* na pamięć i poprawia panią z informacji.',
        'Теодор знает расписание наизусть и поправляет сотрудницу справочной.',
        'Teodor knows the timetable by heart and corrects the lady at the information desk.',
      ],
      [
        'W grudniu kolej zmienia *rozkład jazdy*, więc sprawdźcie swój pociąg jeszcze raz.',
        'В декабре на железной дороге меняется расписание, так что проверьте свой поезд ещё раз.',
        'The railway timetable changes in December, so check your train again.',
      ],
    ],
    [
      ['*rozkład jazdy* pociągów', 'расписание поездов', 'a train timetable'],
      ['aktualny *rozkład jazdy*', 'действующее расписание', 'the current timetable'],
    ],
    [
      'Расписание уроков – plan lekcji, расписание дежурств – grafik. Rozkład jazdy бывает только у транспорта.',
      'Lessons have a plan lekcji and shifts have a grafik. A rozkład jazdy is only for transport.',
    ]
  ),
  wypadek: page(
    [
      'Coś złego, co dzieje się nagle, na przykład na drodze. Dzwoni się wtedy pod 112.',
      'Несчастный случай, чаще всего на дороге. Помощь вызывают по номеру 112.',
      'Something bad and sudden, most often on the road. The number to call is 112.',
    ],
    [
      ['mieć *wypadek*', 'попасть в аварию', 'to have an accident'],
      ['świadek *wypadku*', 'свидетель аварии', 'a witness to the accident'],
      ['tuż przed *wypadkiem*', 'прямо перед аварией', 'just before the accident'],
      [
        'mniej *wypadków* niż rok temu',
        'меньше аварий, чем год назад',
        'fewer accidents than a year ago',
      ],
    ],
    [
      [
        'Rower wjechał w bałwana. Jedynym świadkiem *wypadku* był gołąb.',
        'Велосипед въехал в снеговика. Единственным свидетелем аварии был голубь.',
        'A bicycle ran into a snowman. The only witness to the accident was a pigeon.',
      ],
      [
        'Na autostradzie był *wypadek*. Nikomu nic się nie stało, ale korek ma osiem kilometrów.',
        'На автостраде была авария. Никто не пострадал, но пробка растянулась на восемь километров.',
        'There’s been an accident on the motorway. Nobody was hurt, but the jam is eight kilometres long.',
      ],
      [
        'To nie był *wypadek*. Ten wazon nigdy mi się nie podobał.',
        'Это не случайность. Эта ваза мне никогда не нравилась.',
        'It was no accident. I never liked that vase.',
      ],
    ],
    [
      ['*wypadek* drogowy', 'дорожная авария, ДТП', 'a road accident'],
      ['na wszelki *wypadek*', 'на всякий случай', 'just in case'],
      ['w takim *wypadku*', 'в таком случае', 'in that case'],
    ],
    [
      'Awaria – это поломка: awaria windy, awaria prądu. Авария на дороге – wypadek, а если помяли только бампер – stłuczka.',
      'Awaria is a breakdown: awaria windy, awaria prądu. A crash is wypadek, and a mere bump is stłuczka.',
    ]
  ),
  kierowca: page(
    [
      'Siedzi za kierownicą i prowadzi samochód albo autobus.',
      'Тот, кто за рулём. Окончание как у женского рода, а слово мужское: dobry kierowca.',
      'The person behind the wheel. The word ends in -a but is masculine: dobry kierowca.',
    ],
    [
      ['dobry *kierowca*', 'хороший водитель', 'a good driver'],
      ['zapytać *kierowcę*', 'спросить водителя', 'to ask the driver'],
      ['miejsce obok *kierowcy*', 'место рядом с водителем', 'the seat next to the driver'],
      ['siedzieć za *kierowcą*', 'сидеть за водителем', 'to sit behind the driver'],
      ['dwóch *kierowców*', 'два водителя', 'two drivers'],
    ],
    [
      [
        'Bilet można kupić u *kierowcy*, ale tylko za odliczoną gotówkę.',
        'Билет можно купить у водителя, но только без сдачи.',
        'You can buy a ticket from the driver, but only with the exact money.',
      ],
      [
        'Młodym *kierowcom* pan Rudek radzi przesiąść się na rower, a rowerzystom na autobus.',
        'Молодым водителям Рудек советует пересесть на велосипед, а велосипедистам – на автобус.',
        'Rudek advises young drivers to switch to a bicycle, and cyclists to switch to the bus.',
      ],
      [
        'Mój tata jest świetnym *kierowcą*, zwłaszcza kiedy siedzi z tyłu.',
        'Мой папа отличный водитель, особенно когда сидит сзади.',
        'My dad is a brilliant driver, especially when he’s sitting in the back.',
      ],
    ],
    [
      ['*kierowca* autobusu', 'водитель автобуса', 'a bus driver'],
      ['zawodowy *kierowca*', 'профессиональный водитель', 'a professional driver'],
      ['niedzielny *kierowca*', 'неопытный водитель', 'a Sunday driver'],
    ],
    [
      'Не путай: kierownik – это начальник, а kierownica – руль. О женщине говорят kierowczyni или тоже kierowca.',
      'Don’t mix it up with kierownik, a manager, or kierownica, a steering wheel. A woman is kierowczyni, or kierowca too.',
    ]
  ),
  'prawo jazdy': page(
    [
      'Dokument, który mówi, że umiesz prowadzić samochód. Dostajesz go po egzaminie.',
      'Документ о том, что человек умеет водить. Меняется только первое слово: bez prawa jazdy.',
      'The document that says you can drive. Only the first word changes: bez prawa jazdy.',
    ],
    [
      ['mam *prawo jazdy*', 'у меня есть права', 'I have a driving licence'],
      ['jeździć bez *prawa jazdy*', 'ездить без прав', 'to drive without a licence'],
      ['zdjęcie w *prawie jazdy*', 'фотография в правах', 'the photo in a driving licence'],
      ['egzamin na *prawo jazdy*', 'экзамен на права', 'a driving test'],
      ['stracić *prawo jazdy*', 'лишиться прав', 'to lose one’s licence'],
    ],
    [
      [
        'Na zdjęciu w *prawie jazdy* wyglądam, jakbym właśnie oblała egzamin.',
        'На фотографии в правах у меня такое лицо, будто экзамен провален.',
        'In my driving licence photo I look as if I’d just failed the test.',
      ],
      [
        'Karolina ma *prawo jazdy* od dziesięciu lat, a samochód od wczoraj.',
        'Права у Каролины уже десять лет, а машина – со вчерашнего дня.',
        'Karolina has had a licence for ten years and a car since yesterday.',
      ],
      [
        '*Prawo jazdy* spoza Unii zwykle trzeba wymienić na polskie w ciągu pół roku od zamieszkania w Polsce.',
        'Права, выданные не в Евросоюзе, обычно надо обменять на польские в течение полугода после переезда в Польшу.',
        'A licence from outside the EU usually has to be exchanged for a Polish one within six months of moving to Poland.',
      ],
    ],
    [
      ['zrobić *prawo jazdy*', 'получить права', 'to get one’s driving licence'],
      ['zdać na *prawo jazdy*', 'сдать на права', 'to pass one’s driving test'],
      ['*prawo jazdy* kategorii B', 'права категории B', 'a category B licence'],
    ],
    [
      'Права здесь в единственном числе: moje prawo jazdy jest nowe. А просто prawo – это закон или право на что-то.',
      'Prawo on its own is law, or a right to something: studiować prawo – to study law, mam prawo – I have the right.',
    ]
  ),
  zatłoczony: page(
    [
      'Pełen ludzi. Nie ma gdzie usiąść, a czasem nawet gdzie stanąć.',
      'Где столько людей, что негде сесть, а иногда и встать негде.',
      'So full of people that there’s nowhere to sit, and sometimes nowhere to stand.',
    ],
    [
      ['*zatłoczony* tramwaj', 'переполненный трамвай', 'a crowded tram'],
      ['*zatłoczona* plaża', 'переполненный пляж', 'a crowded beach'],
      ['*zatłoczone* ulice', 'многолюдные улицы', 'crowded streets'],
      ['w *zatłoczonym* pociągu', 'в переполненном поезде', 'on a crowded train'],
    ],
    [
      [
        'Plaża w Sopocie była tak *zatłoczona*, że opalaliśmy się na stojąco.',
        'Пляж в Сопоте был так переполнен, что мы загорали стоя.',
        'The beach in Sopot was so crowded that we sunbathed standing up.',
      ],
      [
        'Lubię *zatłoczone* sklepy, bo wtedy nikt nie pyta, w czym pomóc.',
        'Люблю магазины, где полно народу: никто не спрашивает, чем помочь.',
        'I like crowded shops, because nobody asks if I need any help.',
      ],
      [
        'W lipcu pociągi nad morze są *zatłoczone*, więc miejsca warto zarezerwować wcześniej.',
        'В июле поезда к морю переполнены, так что места лучше забронировать заранее.',
        'In July the trains to the seaside are crowded, so it’s worth booking seats early.',
      ],
    ],
    [
      ['*zatłoczony* autobus', 'переполненный автобус', 'a crowded bus'],
      ['*zatłoczone* centrum', 'многолюдный центр', 'the crowded city centre'],
    ],
    [
      'Так говорят о месте, а не о людях. Давка – tłok, а «тут тесно от людей» – tu jest tłoczno. И не спутай с zatłuszczony: это «в жирных пятнах».',
      'It describes places, not people. The crush itself is tłok. And mind the similar zatłuszczony: it means “stained with grease”.',
    ]
  ),
  most: page(
    [
      'Łączy dwa brzegi rzeki. Czasem także dwie dzielnice, które się nie lubią.',
      'Соединяет два берега реки. А иногда и два района, которые друг друга недолюбливают.',
      'It joins two banks of a river, and sometimes two districts that don’t like each other.',
    ],
    [
      ['przejść przez *most*', 'перейти мост', 'to walk across the bridge'],
      ['spacer po *moście*', 'прогулка по мосту', 'a walk on the bridge'],
      ['pod *mostem*', 'под мостом', 'under the bridge'],
      ['koniec *mostu*', 'конец моста', 'the end of the bridge'],
      ['*mosty* na Wiśle', 'мосты через Вислу', 'the bridges over the Vistula'],
    ],
    [
      [
        'Pod *mostem* jest takie echo, że Bociana ćwiczy tam za darmo.',
        'Под мостом такое эхо, что Бочана репетирует там бесплатно.',
        'The echo under the bridge is so good that Bociana practises there for free.',
      ],
      [
        'Warszawa ma wiele *mostów*, a my zawsze trafiamy na ten w remoncie.',
        'В Варшаве много мостов, а мы всегда попадаем на тот, который ремонтируют.',
        'Warsaw has plenty of bridges, and we always end up on the one under repair.',
      ],
      [
        'Profesor zatrzymał się na *moście*, żeby popatrzeć na łabędzie, i tak minęła mu konferencja.',
        'Профессор остановился на мосту посмотреть на лебедей, и так прошла вся конференция.',
        'The professor stopped on the bridge to look at the swans, and that was the conference gone.',
      ],
    ],
    [
      ['*most* kolejowy', 'железнодорожный мост', 'a railway bridge'],
      ['*most* wiszący', 'подвесной мост', 'a suspension bridge'],
      ['powiedzieć prosto z *mostu*', 'сказать прямо, без обиняков', 'to say it straight out'],
    ],
    [
      'Окончания не такие, как в русском: конец моста – koniec mostu, на мосту – na moście.',
      'You cross it with przez: przejść przez most. And mind the change in na moście, on the bridge.',
    ]
  ),
};
