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
  dzielnica: page(
    [
      'Część miasta z własną nazwą, sklepami, szkołami i charakterem.',
      'Часть города со своим названием, магазинами, школами и характером.',
      'A part of a town with its own name, shops, schools and character.',
    ],
    [
      ['stara *dzielnica*', 'старый район', 'an old district'],
      [
        'mieszkać w tej samej *dzielnicy*',
        'жить в одном районе',
        'to live in the same neighbourhood',
      ],
      ['park w naszej *dzielnicy*', 'парк в нашем районе', 'the park in our district'],
      ['poznać nową *dzielnicę*', 'освоиться в новом районе', 'to get to know a new neighbourhood'],
      [
        'nowe *dzielnice* na obrzeżach',
        'новые районы на окраине',
        'new districts on the outskirts',
      ],
    ],
    [
      [
        'W której *dzielnicy* najlepiej szukać mieszkania?',
        'В каком районе лучше искать квартиру?',
        'Which district is best for flat hunting?',
      ],
      [
        'Dzejson zna w *dzielnicy* wszystkich, bo prędzej czy później każdy musi się ostrzyc.',
        'Джейсон знает в районе всех: рано или поздно каждому нужно подстричься.',
        'Dzejson knows everyone in the neighbourhood, because sooner or later everybody needs a haircut.',
      ],
      [
        'To spokojna *dzielnica*: ostatnią sensacją była nowa ławka przed pocztą.',
        'Это спокойный район: последней сенсацией стала новая скамейка у почты.',
        'It’s a quiet district: the last big event was a new bench outside the post office.',
      ],
    ],
    [
      ['*dzielnica* willowa', 'район особняков', 'a smart residential area'],
      ['centralna *dzielnica*', 'центральный район', 'a central district'],
    ],
    [
      'Район города – dzielnica. Польское rejon – это скорее участок или зона обслуживания.',
      'A city district is dzielnica. Rejon is more of a service area or zone.',
    ]
  ),
  światła: page(
    [
      'Czerwone, żółte i zielone lampy, które mówią, kto ma stać, a kto iść.',
      'Красный, жёлтый и зелёный: кому стоять, а кому идти.',
      'Red, amber and green lamps that tell you who waits and who goes.',
    ],
    [
      [
        'nowe *światła* na skrzyżowaniu',
        'новый светофор на перекрёстке',
        'new traffic lights at the junction',
      ],
      ['stać na *światłach*', 'стоять на светофоре', 'to wait at the lights'],
      ['skręcić za *światłami*', 'повернуть за светофором', 'to turn after the lights'],
      [
        'w tym mieście nie ma *świateł*',
        'в этом городе нет светофоров',
        'there are no traffic lights in this town',
      ],
    ],
    [
      [
        'Na *światłach* skręć w prawo i jedź prosto do końca.',
        'На светофоре поверни направо и езжай прямо до конца.',
        'Turn right at the lights and go straight to the end.',
      ],
      [
        'Pan Rudek nawet w nocy czeka na *światłach* przed pustą ulicą i jeszcze się rozgląda.',
        'Рудек даже ночью ждёт на светофоре перед пустой улицей, да ещё и смотрит по сторонам.',
        'Even at night Rudek waits at the lights by an empty street, and still looks both ways.',
      ],
      [
        'Te *światła* zmieniają się tak szybko, że przez jezdnię trzeba biec.',
        'Этот светофор переключается так быстро, что дорогу приходится перебегать.',
        'These lights change so fast that you have to run across.',
      ],
    ],
    [
      ['*światła* dla pieszych', 'светофор для пешеходов', 'pedestrian lights'],
      ['zmiana *świateł*', 'переключение светофора', 'the change of the lights'],
    ],
    [
      'Светофор – światła, всегда во множественном числе: na światłach. Один сигнал – это światło: na czerwonym świetle.',
      'Traffic lights are światła, plural. A single signal is światło: na czerwonym świetle.',
    ]
  ),
  pas: page(
    [
      'Długi, wąski kawałek jezdni dla jednego rzędu aut. Także to, czym się zapinasz.',
      'Узкая часть дороги для одного ряда машин. А ещё то, чем пристёгиваются.',
      'A narrow strip of road for one line of cars. Also the thing you buckle up with.',
    ],
    [
      ['lewy *pas*', 'левая полоса', 'the left lane'],
      ['zmiana *pasa*', 'перестроение', 'changing lanes'],
      ['jechać prawym *pasem*', 'ехать по правой полосе', 'to drive in the right lane'],
      ['zapnij *pasy*', 'пристегнись', 'fasten your seat belt'],
      ['przejść po *pasach*', 'перейти по «зебре»', 'to cross at the zebra crossing'],
    ],
    [
      [
        'Ten *pas* jest tylko dla autobusów i rowerów.',
        'Эта полоса только для автобусов и велосипедов.',
        'This lane is for buses and bikes only.',
      ],
      [
        'Teodor włącza kierunkowskaz tak wcześnie, że inni kierowcy zapominają, który *pas* chciał zająć.',
        'Теодор включает поворотник так рано, что другие водители забывают, куда он собрался.',
        'Teodor signals so early that other drivers forget which lane he wanted.',
      ],
      [
        'Bez zapiętych *pasów* nie ruszam, nawet do sklepu za rogiem.',
        'Без пристёгнутых ремней я не тронусь, даже если ехать в магазин за углом.',
        'I don’t set off without seat belts, not even to the shop round the corner.',
      ],
    ],
    [
      ['*pas* bezpieczeństwa', 'ремень безопасности', 'a seat belt'],
      ['*pas* ruchu', 'полоса движения', 'a traffic lane'],
    ],
    [
      'Na pasach – это обычно не «на ремнях», а «на пешеходном переходе».',
      'Na pasach usually means “on the zebra crossing”.',
    ]
  ),
  zakręt: page(
    [
      'Miejsce, w którym droga mocno skręca w bok.',
      'Место, где дорога резко уходит в сторону.',
      'A place where the road turns sharply.',
    ],
    [
      ['niebezpieczny *zakręt*', 'опасный поворот', 'a dangerous bend'],
      ['tuż za *zakrętem*', 'сразу за поворотом', 'just round the bend'],
      ['wyjechać zza *zakrętu*', 'выехать из-за поворота', 'to come round a bend'],
      ['hamować na *zakręcie*', 'тормозить на повороте', 'to brake on a bend'],
      ['droga pełna *zakrętów*', 'извилистая дорога', 'a winding road'],
    ],
    [
      [
        'Sklep jest zaraz za *zakrętem*, po lewej stronie.',
        'Магазин сразу за поворотом, по левой стороне.',
        'The shop is just round the bend, on the left.',
      ],
      [
        'Na *zakrętach* zupa w garnku na kolanach Szarlotki falowała jak Bałtyk.',
        'На поворотах суп в кастрюле на коленях у Шарлотки волновался, как Балтика.',
        'On the bends the soup in the pot on Szarlotka’s lap rolled like the Baltic.',
      ],
      [
        'Nie wyprzedzaj przed *zakrętem*, bo nic tam nie widać.',
        'Не обгоняй перед поворотом: там ничего не видно.',
        'Don’t overtake before a bend, you can’t see a thing.',
      ],
    ],
    [
      ['wziąć *zakręt*', 'пройти поворот', 'to take a bend'],
      ['ostry *zakręt*', 'крутой поворот', 'a sharp bend'],
    ],
    [
      'Zakręt – изгиб самой дороги. «Поверни» – skręć, а сам манёвр – skręt: skręt w lewo.',
      'Zakręt is a bend in the road. The act of turning is skręt.',
    ]
  ),
  tłok: page(
    [
      'Tak dużo ludzi w jednym miejscu, że trudno się ruszyć.',
      'Столько людей в одном месте, что трудно пошевелиться.',
      'So many people in one place that it’s hard to move.',
    ],
    [
      ['straszny *tłok*', 'страшная давка', 'a terrible crush'],
      [
        'wymienić *tłoki* w silniku',
        'заменить поршни в двигателе',
        'to replace the engine pistons',
      ],
      [
        'w *tłoku* łatwo coś zgubić',
        'в толчее легко что-нибудь потерять',
        'it’s easy to lose things in a crush',
      ],
      [
        'przed *tłokiem* uciekamy na wieś',
        'от толпы мы сбегаем в деревню',
        'we escape the crowds by going to the country',
      ],
    ],
    [
      [
        'W soboty jest tu *tłok*, lepiej przyjdź w tygodniu.',
        'По субботам здесь не протолкнуться, лучше приходи в будни.',
        'It’s packed on Saturdays, better come during the week.',
      ],
      [
        'W *tłoku* profesor przez trzy przystanki trzymał się cudzego parasola.',
        'В давке профессор три остановки держался за чужой зонт.',
        'In the crush the professor held on to someone else’s umbrella for three stops.',
      ],
      [
        'Jedźmy wcześniej, zanim zrobi się *tłok*.',
        'Поехали пораньше, пока не стало тесно.',
        'Let’s go earlier, before it gets crowded.',
      ],
    ],
    [
      ['*tłok* w sklepie', 'толчея в магазине', 'a crowded shop'],
      ['nie ma *tłoku*', 'свободно, народу мало', 'it isn’t crowded'],
    ],
    [
      'Толпа как группа людей – tłum. Tłok – это давка и теснота, а ещё поршень в двигателе.',
      'A crowd of people is tłum. Tłok is the crush itself, and also an engine piston.',
    ]
  ),
  skasować: page(
    [
      'Włożyć bilet do kasownika, który wybije na nim godzinę.',
      'Вставить билет в компостер, чтобы на нём отпечаталось время.',
      'To put your ticket in the machine that stamps the time on it.',
    ],
    [
      ['*skasuj* bilet', 'пробей билет', 'validate your ticket'],
      ['zapomniałem *skasować*', 'я забыл прокомпостировать', 'I forgot to validate it'],
      [
        '*kasuję* zawsze przy drzwiach',
        'я всегда компостирую у дверей',
        'I always validate by the door',
      ],
      ['czy już *skasowałaś*?', 'билет уже пробит?', 'have you validated it yet?'],
      ['*skasowałem* wszystkie zdjęcia', 'я удалил все фотографии', 'I deleted all the photos'],
    ],
    [
      [
        'Bilet kupiony w telefonie też czasem trzeba *skasować*, skanując kod w pojeździe.',
        'Билет в телефоне тоже иногда нужно активировать, отсканировав код в салоне.',
        'A ticket on your phone sometimes has to be validated too, by scanning a code on board.',
      ],
      [
        'Pan Rudek *kasuje* bilet, sprawdza godzinę i poprawia zegarek według kasownika.',
        'Рудек компостирует билет, смотрит на время и подводит часы по компостеру.',
        'Rudek validates his ticket, checks the time and sets his watch by the machine.',
      ],
      [
        'Kontroler wsiadł akurat wtedy, kiedy szukałam biletu, żeby go *skasować*.',
        'Контролёр вошёл как раз тогда, когда я искала билет, чтобы его прокомпостировать.',
        'The inspector got on just as I was looking for my ticket to validate it.',
      ],
    ],
    [
      ['*skasować* bilet', 'прокомпостировать билет', 'to validate a ticket'],
      ['*skasować* plik', 'удалить файл', 'to delete a file'],
    ],
    [
      'В разговоре skasować значит ещё «удалить» и даже «разбить всмятку»: skasował auto.',
      'In speech skasować also means to delete, and even to write off a car.',
    ]
  ),
  wsiąść: page(
    [
      'Wejść do autobusu, pociągu czy auta albo usiąść na rowerze, żeby jechać.',
      'Зайти в автобус, поезд или машину либо сесть на велосипед, чтобы ехать.',
      'To get into a bus, train or car, or onto a bike, in order to travel.',
    ],
    [
      ['*wsiądź* do tramwaju', 'садись в трамвай', 'get on the tram'],
      ['*wsiadam* na tym przystanku', 'я сажусь на этой остановке', 'I get on at this stop'],
      ['*wsiedli* do taksówki', 'они сели в такси', 'they got into a taxi'],
      ['nie mogłam *wsiąść*', 'я не смогла зайти в салон', 'I couldn’t get on'],
      [
        'kto nie *wsiadł*, ten idzie pieszo',
        'кто не сел, идёт пешком',
        'whoever didn’t get on is walking',
      ],
    ],
    [
      [
        'Najpierw przepuść wysiadających, a potem *wsiadaj*.',
        'Сначала пропусти выходящих, а потом заходи.',
        'Let people off first, then get on.',
      ],
      [
        'Dzejson *wsiadł* na rower pierwszy raz od lat i od razu pojechał, tylko nie tam, gdzie chciał.',
        'Джейсон впервые за много лет сел на велосипед и сразу поехал, только не туда, куда хотел.',
        'Dzejson got on a bike for the first time in years and rode off straight away, just not where he wanted to.',
      ],
      [
        '*Wsiądziemy* z tyłu, tam zwykle jest luźniej.',
        'Сядем с задней площадки, там обычно посвободнее.',
        'We’ll get on at the back, it’s usually less crowded there.',
      ],
    ],
    [
      ['*wsiąść* do autobusu', 'сесть в автобус', 'to get on a bus'],
      ['*wsiąść* na rower', 'сесть на велосипед', 'to get on a bike'],
    ],
    [
      'Сесть в транспорт – wsiąść do, на велосипед или корабль – na. А usiąść – это просто присесть.',
      'You get into a bus or car with do, and onto a bike or ship with na. Usiąść is just to sit down.',
    ]
  ),
  dojechać: page(
    [
      'Dotrzeć gdzieś pojazdem. Dojeżdżać to też jeździć codziennie z daleka do pracy lub szkoły.',
      'Добраться на транспорте. Dojeżdżać – ещё и ездить каждый день издалека на работу или учёбу.',
      'To reach a place by vehicle. Dojeżdżać also means to commute.',
    ],
    [
      ['jak tam *dojechać*?', 'как туда доехать?', 'how do I get there?'],
      ['*dojedziemy* przed ósmą', 'доедем до восьми', 'we’ll get there before eight'],
      ['*dojechałam* bez przesiadek', 'я добралась без пересадок', 'I got there without changing'],
      [
        '*dojeżdża* do szkoły z innego miasta',
        'ездит в школу из другого города',
        'travels to school from another town',
      ],
      [
        'ten autobus nie *dojeżdża* do centrum',
        'этот автобус не доходит до центра',
        'this bus doesn’t go as far as the centre',
      ],
    ],
    [
      [
        'Daj znać, jak *dojedziesz* do domu.',
        'Дай знать, когда доберёшься домой.',
        'Let me know when you get home.',
      ],
      [
        'Teodor *dojechał* przed czasem i pół godziny krążył wokół bloku, żeby zadzwonić punktualnie.',
        'Теодор приехал раньше и полчаса кружил вокруг дома, чтобы позвонить в дверь минута в минуту.',
        'Teodor arrived early and circled the block for half an hour so as to ring on the dot.',
      ],
      [
        'Ze wsi *dojeżdżam* pociągiem, bo to szybciej niż autem.',
        'Из деревни я езжу на поезде: так быстрее, чем на машине.',
        'I commute from my village by train, because it’s quicker than driving.',
      ],
    ],
    [
      ['*dojechać* na miejsce', 'доехать до места', 'to get to the destination'],
      ['*dojeżdżać* do pracy', 'ездить на работу', 'to commute to work'],
    ],
    [
      'Доехать – dojechać do: do Krakowa, do centrum. Но на вокзал и в аэропорт – na dworzec, na lotnisko.',
      'Dojechać do Krakowa, but dojechać na dworzec and na lotnisko.',
    ]
  ),
  wyprzedzić: page(
    [
      'Przejechać obok kogoś, kto jedzie w tę samą stronę, i znaleźć się przed nim.',
      'Объехать того, кто движется туда же, и оказаться впереди.',
      'To pass someone going the same way and end up in front of them.',
    ],
    [
      ['tu nie wolno *wyprzedzać*', 'здесь обгон запрещён', 'no overtaking here'],
      ['*wyprzedził* nas autobus', 'нас обогнал автобус', 'a bus overtook us'],
      ['nie *wyprzedzaj* na pasach', 'не обгоняй на переходе', 'don’t overtake at a crossing'],
      [
        '*wyprzedzimy* tę ciężarówkę później',
        'обгоним этот грузовик потом',
        'we’ll overtake that lorry later',
      ],
      ['ona *wyprzedza* swoją epokę', 'она опережает своё время', 'she’s always ahead of her time'],
    ],
    [
      [
        'Poczekaj na prostą drogę i dopiero wtedy *wyprzedzaj*.',
        'Дождись прямого участка и только тогда обгоняй.',
        'Wait for a straight stretch and only then overtake.',
      ],
      [
        'Karolina *wyprzedziła* kolegów o minutę i pierwsza podała wiadomość na antenie.',
        'Каролина опередила коллег на минуту и первой сообщила новость в эфире.',
        'Karolina beat her colleagues by a minute and was first with the news on air.',
      ],
      [
        'Trzy razy *wyprzedził* nas ten sam kierowca, bo ciągle stawał po kawę.',
        'Нас трижды обогнал один и тот же водитель: он всё время останавливался за кофе.',
        'The same driver overtook us three times, because he kept stopping for coffee.',
      ],
    ],
    [
      ['*wyprzedzić* konkurencję', 'обойти конкурентов', 'to get ahead of the competition'],
      [
        '*wyprzedzać* na trzeciego',
        'идти на обгон при встречной машине',
        'to overtake into oncoming traffic',
      ],
    ],
    [
      'Обогнать – wyprzedzić. Разъехаться со встречной – wyminąć, объехать стоящую машину – ominąć.',
      'Wyprzedzić is to overtake, wyminąć to pass oncoming traffic, ominąć to go round something still.',
    ]
  ),
  'zatrzymać się': page(
    [
      'Przestać jechać albo iść. Można się też zatrzymać u kogoś na parę dni.',
      'Перестать ехать или идти. Ещё так говорят, когда на несколько дней останавливаются у кого-то.',
      'To stop moving. You can also stay at someone’s place for a few days.',
    ],
    [
      ['*zatrzymaj się* tutaj', 'остановись здесь', 'stop here'],
      [
        'pociąg *zatrzymał się* w polu',
        'поезд встал в поле',
        'the train stopped in the middle of nowhere',
      ],
      ['gdzie *się zatrzymacie*?', 'где вы остановитесь?', 'where will you be staying?'],
      [
        'nie *zatrzymujmy się*, szkoda czasu',
        'не будем останавливаться, жалко времени',
        'let’s not stop, there’s no time to waste',
      ],
      [
        'nie wolno *się zatrzymywać* na moście',
        'на мосту останавливаться нельзя',
        'you mustn’t stop on the bridge',
      ],
    ],
    [
      [
        'Czy ten pociąg *zatrzymuje się* w Toruniu?',
        'Этот поезд останавливается в Торуни?',
        'Does this train stop in Toruń?',
      ],
      [
        'Pan Rudek *zatrzymał się* na środku chodnika, żeby ponarzekać, że ludzie stają na środku.',
        'Рудек встал посреди тротуара, чтобы поворчать, что люди встают посреди тротуара.',
        'Rudek stopped in the middle of the pavement to complain that people stop in the middle of it.',
      ],
      [
        'W Warszawie *zatrzymam się* u siostry, hotel jest mi niepotrzebny.',
        'В Варшаве я остановлюсь у сестры, гостиница мне не нужна.',
        'In Warsaw I’ll stay with my sister, I don’t need a hotel.',
      ],
    ],
    [
      ['*zatrzymać się* na światłach', 'остановиться на светофоре', 'to stop at the lights'],
      ['*zatrzymać się* u znajomych', 'остановиться у друзей', 'to stay with friends'],
    ],
    [
      '«Задержаться» где-то подольше – zostać dłużej, а zatrzymać się – именно остановиться.',
      'To stay longer is zostać dłużej. Zatrzymać się is to stop, or to put up somewhere.',
    ]
  ),
  hamować: page(
    [
      'Naciskać hamulec, żeby jechać wolniej albo stanąć. Można też hamować śmiech.',
      'Жать на тормоз, чтобы сбавить ход или встать. А ещё можно сдерживать смех.',
      'To use the brake to slow down or stop. You can also hold back laughter.',
    ],
    [
      ['rower słabo *hamuje*', 'велосипед плохо тормозит', 'the bike doesn’t brake well'],
      ['nie *hamuj* tak gwałtownie', 'не тормози так резко', 'don’t brake so sharply'],
      [
        '*zahamowałem* w ostatniej chwili',
        'я затормозил в последний момент',
        'I braked at the last moment',
      ],
      ['tramwaje *hamują* z piskiem', 'трамваи тормозят с визгом', 'trams brake with a squeal'],
      ['ledwo *hamowałam* śmiech', 'я едва сдерживала смех', 'I could hardly stop myself laughing'],
    ],
    [
      [
        'Nie zdążyłem *zahamować* i wózek z zakupami wjechał w regał z makaronem.',
        'Я не успел затормозить, и тележка с покупками въехала в стеллаж с макаронами.',
        'I couldn’t brake in time, and my trolley drove into the pasta shelf.',
      ],
      [
        'Jeśli samochód przed tobą *hamuje*, zwolnij od razu.',
        'Если машина впереди тормозит, сразу сбавляй скорость.',
        'If the car in front brakes, slow down at once.',
      ],
      [
        'Bociana tak gwałtownie *zahamowała* na hulajnodze, że kapelusz pojechał dalej sam.',
        'Бочана так резко затормозила на самокате, что шляпа поехала дальше одна.',
        'Bociana braked so hard on her scooter that her hat carried on without her.',
      ],
    ],
    [
      ['*zahamować* z piskiem opon', 'затормозить с визгом шин', 'to screech to a halt'],
      ['*hamować* rozwój', 'тормозить развитие', 'to hold back development'],
    ]
  ),
  zatankować: page(
    [
      'Nalać paliwa do samochodu, motocykla albo samolotu.',
      'Залить топливо в машину, мотоцикл или самолёт.',
      'To put fuel into a car, a motorbike or a plane.',
    ],
    [
      ['*zatankuj* przed wyjazdem', 'заправься перед выездом', 'fill up before you leave'],
      ['*tankuję* zawsze w piątek', 'я всегда заправляюсь в пятницу', 'I always fill up on Friday'],
      [
        '*zatankowałam* za sto złotych',
        'я заправилась на сто злотых',
        'I put in a hundred złoty’s worth',
      ],
      [
        '*tankuje* za każdym razem tyle samo',
        'каждый раз заливает одно и то же количество',
        'always puts in the same amount',
      ],
    ],
    [
      [
        'Gdzie tu można *zatankować*?',
        'Где здесь можно заправиться?',
        'Where can I fill up round here?',
      ],
      [
        'Teodor *tankuje*, kiedy wskazówka jest na połowie, i nazywa to sytuacją awaryjną.',
        'Теодор заправляется, когда стрелка на середине, и называет это чрезвычайной ситуацией.',
        'Teodor fills up when the needle is at half and calls it an emergency.',
      ],
      [
        'Profesor *zatankował*, zapłacił i odszedł pieszo, zamyślony. Auto czekało.',
        'Профессор заправился, расплатился и в задумчивости ушёл пешком. Машина ждала.',
        'The professor filled up, paid and wandered off on foot, deep in thought. The car waited.',
      ],
    ],
    [
      ['*zatankować* do pełna', 'залить полный бак', 'to fill up the tank'],
      ['*tankować* benzynę', 'заправляться бензином', 'to fill up with petrol'],
    ],
    [
      'Заправить машину – zatankować. А zaprawić по-польски – например, заправить суп сметаной.',
      'Fuel is zatankować. Zaprawić is what you do to soup with cream.',
    ]
  ),
  opona: page(
    [
      'Gumowa obręcz na kole, napełniona powietrzem.',
      'Резиновое кольцо на колесе, наполненное воздухом.',
      'The rubber ring round a wheel, filled with air.',
    ],
    [
      ['zimowa *opona*', 'зимняя шина', 'a winter tyre'],
      ['złapać gumę, czyli przebić *oponę*', 'проколоть колесо', 'to get a flat tyre'],
      ['komplet *opon*', 'комплект шин', 'a set of tyres'],
      ['kłopot z *oponą*', 'проблема с колесом', 'a problem with a tyre'],
      ['gwóźdź w *oponie*', 'гвоздь в шине', 'a nail in the tyre'],
    ],
    [
      [
        'Kiedy wymieniasz *opony* na zimowe?',
        'Когда ты переходишь на зимнюю резину?',
        'When do you switch to winter tyres?',
      ],
      [
        'Dzejson zmienił *oponę* bez podnośnika i teraz czeka, aż ktoś o to zapyta.',
        'Джейсон поменял колесо без домкрата и теперь ждёт, когда кто-нибудь об этом спросит.',
        'Dzejson changed a tyre without a jack and is now waiting for somebody to ask about it.',
      ],
      [
        'Sprawdź ciśnienie w *oponach* przed długą drogą.',
        'Проверь давление в шинах перед дальней дорогой.',
        'Check your tyre pressure before a long drive.',
      ],
    ],
    [
      ['wymiana *opon*', 'замена шин', 'changing tyres'],
      ['pęknięta *opona*', 'лопнувшая шина', 'a burst tyre'],
    ],
    [
      'Шина – opona. Польская szyna – это рельс или медицинская шина на руку.',
      'A tyre is opona. Szyna is a rail or a splint.',
    ]
  ),
  hulajnoga: page(
    [
      'Deska na dwóch kółkach z kierownicą. Jedzie się na stojąco, a elektryczna jedzie sama.',
      'Доска на двух колёсиках с рулём. Едут стоя, а электрический везёт сам.',
      'A board on two small wheels with handlebars. You ride standing, and an electric one does the work.',
    ],
    [
      ['elektryczna *hulajnoga*', 'электросамокат', 'an electric scooter'],
      ['jeździć na *hulajnodze*', 'кататься на самокате', 'to ride a scooter'],
      ['wypożyczyć *hulajnogę*', 'взять самокат напрокат', 'to hire a scooter'],
      [
        'porzucone *hulajnogi* na chodniku',
        'брошенные самокаты на тротуаре',
        'scooters dumped on the pavement',
      ],
      ['parking dla *hulajnóg*', 'парковка для самокатов', 'a scooter parking spot'],
    ],
    [
      [
        'Na *hulajnodze* trzeba jechać po drodze dla rowerów, jeśli taka jest.',
        'На самокате нужно ехать по велодорожке, если она есть.',
        'On a scooter you have to use the cycle path if there is one.',
      ],
      [
        'Profesor na *hulajnodze* kłania się wszystkim po drodze, więc jedzie zygzakiem.',
        'Профессор на самокате раскланивается со всеми по пути, поэтому едет зигзагом.',
        'On his scooter the professor bows to everyone he passes, so he rides in zigzags.',
      ],
      [
        'Kto zostawił *hulajnogę* w poprzek wejścia?',
        'Кто оставил самокат поперёк входа?',
        'Who left a scooter across the doorway?',
      ],
    ],
    [
      ['*hulajnoga* na minuty', 'самокат с поминутной оплатой', 'a pay-by-the-minute scooter'],
      ['jazda na *hulajnodze*', 'езда на самокате', 'riding a scooter'],
    ]
  ),
  stłuczka: page(
    [
      'Lekkie zderzenie aut: blacha porysowana albo wgnieciona, ludzie cali.',
      'Лёгкое столкновение машин: помято или поцарапано, а люди целы.',
      'A light collision: scratched or dented metal, and nobody hurt.',
    ],
    [
      ['drobna *stłuczka*', 'мелкое столкновение', 'a minor bump'],
      ['sprawca *stłuczki*', 'виновник аварии', 'the driver at fault'],
      ['mieć *stłuczkę*', 'попасть в мелкую аварию', 'to have a bump'],
      [
        'korek przez dwie *stłuczki*',
        'пробка из-за двух столкновений',
        'a jam caused by two bumps',
      ],
      ['po tej *stłuczce*', 'после этой аварии', 'after that bump'],
    ],
    [
      [
        'Po *stłuczce* zróbcie zdjęcia i spiszcie oświadczenie.',
        'После мелкой аварии сделайте фотографии и оформите всё письменно.',
        'After a bump, take photos and write down a statement for the insurer.',
      ],
      [
        'Karolina miała *stłuczkę* z bramą własnego garażu i brama nie przyznaje się do winy.',
        'У Каролины мелкая авария с воротами собственного гаража, и ворота вину не признают.',
        'Karolina had a bump with her own garage gate, and the gate won’t admit fault.',
      ],
      [
        'Spóźnię się, bo przede mną jest *stłuczka* i wszystko stoi.',
        'Я опоздаю: впереди авария, и всё стоит.',
        'I’ll be late, there’s been a bump ahead and nothing is moving.',
      ],
    ],
    [
      ['spowodować *stłuczkę*', 'стать виновником аварии', 'to cause a bump'],
      [
        'zgłosić *stłuczkę* ubezpieczycielowi',
        'сообщить об аварии страховой',
        'to report a bump to your insurer',
      ],
    ],
    [
      'Stłuczka – только помятые машины. Если есть пострадавшие, это wypadek.',
      'Stłuczka is damage to cars only. If someone is hurt, it’s wypadek.',
    ]
  ),
  prędkość: page(
    [
      'To, jak szybko coś się porusza, na przykład w kilometrach na godzinę.',
      'То, как быстро что-то движется, например в километрах в час.',
      'How fast something moves, for example in kilometres an hour.',
    ],
    [
      ['duża *prędkość*', 'высокая скорость', 'high speed'],
      ['ograniczenie *prędkości*', 'ограничение скорости', 'a speed limit'],
      [
        'jechać z *prędkością* stu kilometrów',
        'ехать со скоростью сто километров',
        'to travel at a hundred kilometres an hour',
      ],
      ['przy różnych *prędkościach*', 'на разных скоростях', 'at various speeds'],
    ],
    [
      [
        'W mieście dozwolona *prędkość* to zwykle pięćdziesiąt na godzinę.',
        'В городе разрешённая скорость обычно пятьдесят в час.',
        'In town the speed limit is usually fifty.',
      ],
      [
        'Przed szkołą zmniejsz *prędkość*, choćby się paliło.',
        'Перед школой сбавь скорость, как бы ни было некогда.',
        'Slow down outside a school, however much of a hurry you’re in.',
      ],
      [
        'Szarlotka z tortem w bagażniku jedzie z *prędkością* żółwia, który ma czas.',
        'С тортом в багажнике Шарлотка едет со скоростью черепахи, которой некуда спешить.',
        'With a cake in the boot Szarlotka drives at the speed of a tortoise with time to spare.',
      ],
    ],
    [
      ['ograniczyć *prędkość*', 'снизить скорость', 'to reduce speed'],
      ['nadmierna *prędkość*', 'превышение скорости', 'excessive speed'],
    ],
    [
      'Скорость в коробке передач – bieg, а не prędkość: trzeci bieg.',
      'A gear in a car is bieg, not prędkość: trzeci bieg is third gear.',
    ]
  ),
  ratusz: page(
    [
      'Siedziba władz miasta, często ładny stary budynek z wieżą i zegarem.',
      'Здание городских властей, часто красивое старое, с башней и часами.',
      'The building where the town is run from, often a fine old one with a clock tower.',
    ],
    [
      ['stary *ratusz*', 'старая ратуша', 'the old town hall'],
      ['wieża *ratusza*', 'башня ратуши', 'the town hall tower'],
      ['ślub w *ratuszu*', 'регистрация брака в ратуше', 'a wedding at the town hall'],
      ['kwiaciarnia za *ratuszem*', 'цветочный за ратушей', 'a florist’s behind the town hall'],
    ],
    [
      [
        'Zegar na *ratuszu* spieszy się o pięć minut i całe miasto o tym wie.',
        'Часы на ратуше спешат на пять минут, и весь город это знает.',
        'The town hall clock is five minutes fast, and the whole town knows it.',
      ],
      [
        'Informacja turystyczna jest w *ratuszu*, na parterze.',
        'Туристический центр в ратуше, на первом этаже.',
        'The tourist information office is in the town hall, on the ground floor.',
      ],
      [
        'Bociana śpiewała na schodach *ratusza*, aż urzędnicy otworzyli okna, a potem je zamknęli.',
        'Бочана пела на ступенях ратуши, так что чиновники открыли окна, а потом закрыли.',
        'Bociana sang on the town hall steps until the clerks opened their windows, and then shut them.',
      ],
    ],
    [
      [
        'spotkać się przed *ratuszem*',
        'встретиться перед ратушей',
        'to meet in front of the town hall',
      ],
      ['zwiedzić *ratusz*', 'осмотреть ратушу', 'to look round the town hall'],
    ],
    [
      'По-русски ратуша женского рода, а ratusz – мужского: stary ratusz.',
      'Ratusz is masculine: stary ratusz.',
    ]
  ),
  ławka: page(
    [
      'Długie siedzenie dla kilku osób, w parku, na przystanku albo w szkole.',
      'Длинное сиденье на несколько человек: в парке, на остановке или парта в школе.',
      'A long seat for several people, in a park, at a stop or a desk at school.',
    ],
    [
      ['drewniana *ławka*', 'деревянная скамейка', 'a wooden bench'],
      ['siedzieć na *ławce*', 'сидеть на лавочке', 'to sit on a bench'],
      ['wszystkie *ławki* są zajęte', 'все скамейки заняты', 'all the benches are taken'],
      ['nie ma wolnych *ławek*', 'свободных скамеек нет', 'there are no free benches'],
      ['chłopak z pierwszej *ławki*', 'мальчик с первой парты', 'the boy in the front row'],
    ],
    [
      [
        'Usiądźmy na chwilę na *ławce*, muszę poprawić but.',
        'Присядем на скамейку на минутку, мне надо поправить ботинок.',
        'Let’s sit on a bench for a moment, I need to fix my shoe.',
      ],
      [
        'Na *ławce* przed blokiem zapadają wszystkie ważne decyzje o życiu mieszkańców.',
        'На лавочке у подъезда принимаются все важные решения о жизни жильцов.',
        'All the big decisions about the residents’ lives are taken on the bench outside.',
      ],
      [
        'Pan Rudek zdrzemnął się na *ławce*, a obudził się w środku festynu.',
        'Рудек задремал на скамейке, а проснулся посреди народного гулянья.',
        'Rudek dozed off on a bench and woke up in the middle of a street fair.',
      ],
    ],
    [
      ['*ławka* w parku', 'скамейка в парке', 'a park bench'],
      ['*ławka* rezerwowych', 'скамейка запасных', 'the substitutes’ bench'],
    ],
    [
      'Ławka – это скамейка или школьная парта. Лавка-магазинчик – sklepik.',
      'Ławka is a bench or a school desk. A little shop is sklepik.',
    ]
  ),
  bagażnik: page(
    [
      'Miejsce z tyłu auta na rzeczy. Jest też bagażnik na rowerze i na dachu.',
      'Место сзади в машине для вещей. Бывает ещё багажник у велосипеда и на крыше.',
      'The space at the back of a car for your things. Bikes and roofs have racks too.',
    ],
    [
      ['pojemny *bagażnik*', 'вместительный багажник', 'a roomy boot'],
      ['klapa *bagażnika*', 'крышка багажника', 'the boot lid'],
      ['schować w *bagażniku*', 'убрать в багажник', 'to put away in the boot'],
      ['rower na *bagażniku*', 'велосипед на багажнике', 'a bike on the rack'],
      ['auta z dużymi *bagażnikami*', 'машины с большими багажниками', 'cars with big boots'],
    ],
    [
      [
        'Otwórz *bagażnik*, to włożę zakupy.',
        'Открой багажник, я положу покупки.',
        'Open the boot and I’ll put the shopping in.',
      ],
      [
        'Dzejson zapakował do *bagażnika* kanapę i zapytał, czy zostało coś większego.',
        'Джейсон засунул в багажник диван и спросил, не осталось ли чего покрупнее.',
        'Dzejson got a sofa into the boot and asked if there was anything bigger left.',
      ],
      [
        'Teodor ma w *bagażniku* skrzynkę na wszystko, a w skrzynce spis tego wszystkiego.',
        'У Теодора в багажнике есть ящик на все случаи, а в ящике – опись содержимого.',
        'Teodor keeps a box for every occasion in his boot, and in the box a list of what’s in it.',
      ],
    ],
    [
      ['*bagażnik* dachowy', 'багажник на крышу', 'a roof rack'],
      ['zapakować *bagażnik*', 'загрузить багажник', 'to pack the boot'],
    ]
  ),
  kasownik: page(
    [
      'Małe urządzenie w autobusie i tramwaju. Wkładasz bilet, a ono drukuje na nim datę i godzinę.',
      'Небольшой аппарат в автобусе и трамвае: вставляешь билет, и на нём печатаются дата и время.',
      'The little machine on a bus or tram that prints the date and time on your ticket.',
    ],
    [
      [
        'włożyć bilet do *kasownika*',
        'вставить билет в компостер',
        'to put your ticket in the validator',
      ],
      ['ten *kasownik* nie działa', 'этот компостер не работает', 'this validator isn’t working'],
      ['stoję przy *kasowniku*', 'я стою у компостера', 'I’m standing by the validator'],
      [
        '*kasowniki* są przy drzwiach',
        'компостеры находятся у дверей',
        'the validators are by the doors',
      ],
    ],
    [
      [
        'Czy może mi pani skasować bilet? Stoję daleko od *kasownika*.',
        'Вы не могли бы пробить мне билет? Я стою далеко от компостера.',
        'Could you validate my ticket for me? I’m a long way from the machine.',
      ],
      [
        '*Kasownik* połknął bilet i oddał go dopiero na ostatnim przystanku.',
        'Компостер проглотил билет и вернул его только на конечной.',
        'The validator swallowed my ticket and only gave it back at the last stop.',
      ],
      [
        'Profesor przez trzy przystanki wkładał do *kasownika* zakładkę z książki.',
        'Профессор три остановки подряд засовывал в компостер книжную закладку.',
        'For three stops the professor kept trying to validate his bookmark.',
      ],
    ],
    [
      [
        'skasować bilet w *kasowniku*',
        'пробить билет в компостере',
        'to validate your ticket in the machine',
      ],
      ['zepsuty *kasownik*', 'сломанный компостер', 'a broken validator'],
    ],
    [
      '«Пробить билет» – skasować bilet. А похожий на «компостер» kompostownik стоит в саду: это ящик для компоста.',
      'What you do there is skasować bilet. Kasjer is not the machine but the person who sells you the ticket.',
    ]
  ),
  kanar: page(
    [
      'Tak potocznie mówi się o kontrolerze, który sprawdza bilety w autobusie i tramwaju.',
      'Так в разговоре называют контролёра, который проверяет билеты в автобусе и трамвае.',
      'What people informally call the person who checks tickets on buses and trams.',
    ],
    [
      ['*kanar* w autobusie', 'контролёр в автобусе', 'an inspector on the bus'],
      ['uciekać przed *kanarem*', 'убегать от контролёра', 'to run away from an inspector'],
      ['nie widzę żadnego *kanara*', 'не вижу ни одного контролёра', 'I can’t see any inspectors'],
      ['*kanarzy* w cywilu', 'контролёры в штатском', 'plain-clothes inspectors'],
      [
        'dwóch *kanarów* na przystanku',
        'двое контролёров на остановке',
        'two inspectors at the stop',
      ],
    ],
    [
      [
        'Raz w życiu zapomniałam biletu i akurat wtedy przyszedł *kanar*.',
        'Один раз в жизни я забыла билет, и именно тогда пришёл контролёр.',
        'Once in my life I forgot my ticket, and that was the day the inspector came.',
      ],
      [
        'Na tej linii *kanarzy* wsiadają zwykle przy dworcu.',
        'На этой линии контролёры обычно садятся у вокзала.',
        'On this line the inspectors usually get on at the railway station.',
      ],
      [
        'Pan Rudek poprosił *kanarów*, żeby sprawdzali bilety trochę ciszej.',
        'Рудек попросил контролёров проверять билеты чуть потише.',
        'Rudek asked the inspectors to check the tickets a bit more quietly.',
      ],
    ],
    [
      [
        '*kanar* sprawdza bilety',
        'контролёр проверяет билеты',
        'the inspector is checking tickets',
      ],
      [
        'dostać mandat od *kanara*',
        'получить штраф от контролёра',
        'to get a fine from an inspector',
      ],
    ],
    [
      'Слово разговорное и грубоватое. В лицо и в письме говорят kontroler. А птица канарейка – kanarek.',
      'It’s informal and a bit rude. To their face, or in writing, it’s kontroler. The bird, a canary, is kanarek.',
    ]
  ),
  rondo: page(
    [
      'Okrągłe skrzyżowanie. Wszyscy jadą dookoła w jedną stronę i zjeżdżają tam, gdzie chcą.',
      'Круглый перекрёсток: все едут по кругу в одну сторону и съезжают, где нужно.',
      'A round junction. Everybody drives round it in one direction and leaves where they need to.',
    ],
    [
      ['na *rondzie* w prawo', 'на кольце направо', 'right at the roundabout'],
      ['zjechać z *ronda*', 'съехать с кольца', 'to leave the roundabout'],
      ['wjechać na *rondo*', 'въехать на кольцо', 'to enter the roundabout'],
      [
        'zaraz za *rondem* jest szkoła',
        'сразу за кольцом школа',
        'there’s a school just past the roundabout',
      ],
      [
        'miasto pełne *rond*',
        'город, где круговое движение на каждом шагу',
        'a town full of roundabouts',
      ],
    ],
    [
      [
        'Na *rondzie* proszę jechać prosto, a potem skręcić w drugą ulicę po lewej.',
        'На кольце поезжайте прямо, а потом сверните на вторую улицу налево.',
        'Go straight on at the roundabout, then take the second street on the left.',
      ],
      [
        'Na środku *ronda* stoi ogromna truskawka, żeby nikt nie miał wątpliwości, z czego słynie gmina.',
        'В центре кольца стоит огромная клубничина, чтобы никто не сомневался, чем славится гмина.',
        'There’s a giant strawberry in the middle of the roundabout, so that nobody doubts what the area is famous for.',
      ],
      [
        'Umówiliśmy się przy *rondzie*, a w tym mieście jest ich czternaście.',
        'Мы договорились встретиться у кольца, а в этом городе их четырнадцать.',
        'We agreed to meet by the roundabout, and this town has fourteen of them.',
      ],
    ],
    [
      ['drugi zjazd na *rondzie*', 'второй съезд на кольце', 'the second exit at the roundabout'],
      [
        'objechać *rondo* dookoła',
        'проехать полный круг по кольцу',
        'to go all the way round the roundabout',
      ],
    ],
    [
      'Rondo – это ещё и поля шляпы: kapelusz z szerokim rondem. Поворачивают «на кольце» – na rondzie, едут «по кольцу» – po rondzie.',
      'Rondo is also the brim of a hat: kapelusz z szerokim rondem. “At the roundabout” is na rondzie.',
    ]
  ),
  hamulec: page(
    [
      'Część roweru albo samochodu, dzięki której można zwolnić i się zatrzymać.',
      'Деталь велосипеда или машины, которая помогает сбросить скорость и остановиться.',
      'The part of a bike or a car that slows it down and stops it.',
    ],
    [
      ['nacisnąć *hamulec*', 'нажать на тормоз', 'to press the brake'],
      ['sprawdzić *hamulce*', 'проверить тормоза', 'to check the brakes'],
      ['rower bez *hamulców*', 'велосипед без тормозов', 'a bike with no brakes'],
      ['trzymać nogę na *hamulcu*', 'держать ногу на тормозе', 'to keep your foot on the brake'],
      ['jechać z zaciągniętym *hamulcem*', 'ехать на ручнике', 'to drive with the handbrake on'],
    ],
    [
      [
        'Przed zimą mechanik wymienił mi opony i *hamulce*.',
        'Перед зимой механик поменял мне шины и тормоза.',
        'Before the winter the mechanic changed my tyres and brakes.',
      ],
      [
        'Dziadek uczył mnie jeździć i cały czas naciskał *hamulec*, którego po jego stronie nie było.',
        'Дедушка учил меня водить и всё время жал на тормоз, которого с его стороны не было.',
        'Grandad taught me to drive and kept pressing a brake that wasn’t there on his side.',
      ],
      [
        'Za *hamulec* bezpieczeństwa wolno pociągnąć tylko w razie prawdziwego zagrożenia.',
        'Стоп-кран можно дёргать только при настоящей опасности.',
        'You may pull the emergency brake only when there is real danger.',
      ],
    ],
    [
      ['*hamulec* ręczny', 'ручной тормоз', 'the handbrake'],
      ['pedał *hamulca*', 'педаль тормоза', 'the brake pedal'],
      ['*hamulec* bezpieczeństwa', 'стоп-кран', 'the emergency brake'],
    ],
    [
      'Беглое e: hamulec, но hamulca, hamulce. Про человека nie ma hamulców – «без тормозов», а медлительный «тормоз» – не hamulec.',
      'The e drops out: hamulec, but hamulca, hamulce. About a person: nie ma hamulców means he or she knows no limits.',
    ]
  ),
  kierownica: page(
    [
      'Kółko w samochodzie: kręcisz nim i auto skręca. W rowerze to ta rurka, za którą się trzymasz.',
      'Круг в машине: крутишь его, и она поворачивает. У велосипеда – то, за что держатся руками.',
      'The wheel you turn to steer a car. On a bike it’s the bar you hold on to.',
    ],
    [
      ['siedzieć za *kierownicą*', 'сидеть за рулём', 'to be at the wheel'],
      ['trzymać *kierownicę*', 'держать руль', 'to hold the wheel'],
      ['nie puszczaj *kierownicy*', 'не отпускай руль', 'don’t let go of the wheel'],
      ['*kierownica* jest krzywa', 'руль кривой', 'the handlebars are crooked'],
      ['rowery z niskimi *kierownicami*', 'велосипеды с низким рулём', 'bikes with low handlebars'],
    ],
    [
      [
        'Po trzech godzinach za *kierownicą* zatrzymaj się i odpocznij.',
        'После трёх часов за рулём остановись и отдохни.',
        'After three hours at the wheel, stop and have a rest.',
      ],
      [
        'W Londynie *kierownica* jest po prawej stronie, więc Dzejson dwa razy usiadł na miejscu pasażera.',
        'В Лондоне руль справа, поэтому Джейсон дважды сел на место пассажира.',
        'In London the steering wheel is on the right, so Dzejson got in on the passenger side twice.',
      ],
      [
        'Rower jest w dobrym stanie, trzeba tylko podnieść *kierownicę*.',
        'Велосипед в хорошем состоянии, нужно только поднять руль.',
        'The bike is in good condition, you just need to raise the handlebars.',
      ],
    ],
    [
      ['usiąść za *kierownicą*', 'сесть за руль', 'to get behind the wheel'],
      ['skręcić *kierownicę* w prawo', 'повернуть руль вправо', 'to turn the wheel to the right'],
    ],
    [
      'Начальница – kierowniczka, а kierownica – только руль. «Сесть за руль» – usiąść za kierownicą, с творительным падежом.',
      'Kierownica is a thing. The woman in charge is kierowniczka. “To get behind the wheel” is usiąść za kierownicą.',
    ]
  ),
  kask: page(
    [
      'Twarda ochrona na głowę: na rower, na narty, na budowę.',
      'Твёрдая защита для головы: для велосипеда, лыж или стройки.',
      'Hard protection for your head: for cycling, skiing or a building site.',
    ],
    [
      ['*kask* na narty', 'горнолыжный шлем', 'a ski helmet'],
      ['jeździć w *kasku*', 'ездить в шлеме', 'to ride with a helmet on'],
      ['nie wsiadaj bez *kasku*', 'не садись без шлема', 'don’t get on without a helmet'],
      ['robotnicy w *kaskach*', 'рабочие в касках', 'workers in hard hats'],
      ['wypożyczalnia nart i *kasków*', 'прокат лыж и шлемов', 'ski and helmet hire'],
    ],
    [
      [
        'Na stoku dzieci do szesnastego roku życia muszą jeździć w *kasku*.',
        'На склоне дети до шестнадцати лет обязаны кататься в шлеме.',
        'On the slopes children under sixteen have to wear a helmet.',
      ],
      [
        '*Kask* musi dobrze leżeć, inaczej w ogóle nie chroni głowy.',
        'Шлем должен хорошо сидеть, иначе он совсем не защищает голову.',
        'A helmet has to fit well, otherwise it doesn’t protect your head at all.',
      ],
      [
        'Po zdjęciu *kasku* Karolina ma fryzurę, której Dzejson nie widział nawet w podręczniku.',
        'Когда Каролина снимает шлем, у неё такая причёска, какой Джейсон не видел даже в учебнике.',
        'When Karolina takes off her helmet, she has a hairstyle Dzejson hasn’t seen even in a textbook.',
      ],
    ],
    [
      ['*kask* rowerowy', 'велосипедный шлем', 'a bike helmet'],
      ['założyć *kask*', 'надеть шлем', 'to put a helmet on'],
      ['zdjąć *kask*', 'снять шлем', 'to take a helmet off'],
    ],
    [
      'Kask – это и велосипедный шлем, и строительная каска. А у солдата или рыцаря – hełm.',
      'For cycling, skiing and building sites it’s kask. A soldier or a knight wears a hełm.',
    ]
  ),
  biletomat: page(
    [
      'Automat na przystanku, na dworcu albo w tramwaju: wybierasz bilet, płacisz i jedziesz.',
      'Аппарат на остановке, на вокзале или в трамвае: выбираешь билет, платишь и едешь.',
      'A machine at a stop, at a station or on a tram: you choose a ticket, pay and go.',
    ],
    [
      ['kupić bilet w *biletomacie*', 'купить билет в автомате', 'to buy a ticket from a machine'],
      ['kolejka do *biletomatu*', 'очередь к билетному автомату', 'a queue for the ticket machine'],
      ['*biletomat* nie wydaje reszty', 'автомат не даёт сдачи', 'the machine doesn’t give change'],
      [
        '*biletomaty* stoją przy wejściu',
        'билетные автоматы стоят у входа',
        'the ticket machines are by the entrance',
      ],
      [
        'czekam przed *biletomatem*',
        'жду перед билетным автоматом',
        'I’m waiting in front of the ticket machine',
      ],
    ],
    [
      [
        'Przepraszam, czy w tym tramwaju jest *biletomat*?',
        'Извините, в этом трамвае есть билетный автомат?',
        'Excuse me, is there a ticket machine on this tram?',
      ],
      [
        'Ten *biletomat* przyjmuje tylko karty, gotówki nie bierze.',
        'Этот автомат принимает только карты, наличные не берёт.',
        'This ticket machine only takes cards, not cash.',
      ],
      [
        'Profesor długo rozmawiał z *biletomatem* i na koniec grzecznie mu podziękował.',
        'Профессор долго беседовал с билетным автоматом и в конце вежливо его поблагодарил.',
        'The professor had a long talk with the ticket machine and thanked it politely at the end.',
      ],
    ],
    [
      ['bilet z *biletomatu*', 'билет из автомата', 'a ticket from the machine'],
      [
        '*biletomat* na przystanku',
        'билетный автомат на остановке',
        'a ticket machine at the stop',
      ],
    ],
    [
      'Не путать соседей: biletomat продаёт билет, kasownik его компостирует, а paczkomat выдаёт посылки.',
      'Mind the neighbours: a biletomat sells you the ticket, a kasownik validates it, and a paczkomat hands out parcels.',
    ]
  ),
  ulgowy: page(
    [
      'Tańszy, bo ktoś ma do tego prawo: uczeń, student, senior.',
      'Дешевле обычного, потому что человеку положена скидка: школьнику, студенту, пенсионеру.',
      'Cheaper, because the person has a right to it: pupils, students, older people.',
    ],
    [
      ['bilet *ulgowy*', 'льготный билет', 'a reduced-fare ticket'],
      ['opłata *ulgowa*', 'льготная плата', 'a reduced fee'],
      [
        'dwa *ulgowe* i jeden normalny',
        'два льготных и один обычный',
        'two concessions and one full fare',
      ],
      ['cena biletu *ulgowego*', 'цена льготного билета', 'the price of a reduced-fare ticket'],
    ],
    [
      [
        'Poproszę dwa bilety do Gdańska: normalny i *ulgowy* dla studenta.',
        'Два билета до Гданьска, пожалуйста: обычный и льготный студенческий.',
        'Two tickets to Gdańsk, please: one full fare and one student concession.',
      ],
      [
        'Do biletu *ulgowego* trzeba mieć przy sobie legitymację.',
        'К льготному билету нужно иметь при себе удостоверение.',
        'If you travel on a reduced fare, you need to have your student or pensioner card with you.',
      ],
      [
        'Babcia ma prawo do biletu *ulgowego*, ale obraża się, kiedy kasjerka sama go proponuje.',
        'У бабушки есть право на льготный билет, но она обижается, когда кассирша сама его предлагает.',
        'Grandma is entitled to a reduced fare, but takes offence when the cashier offers it without being asked.',
      ],
    ],
    [
      ['taryfa *ulgowa*', 'льготный тариф', 'a reduced rate'],
      [
        'jechać na bilecie *ulgowym*',
        'ехать по льготному билету',
        'to travel on a reduced-fare ticket',
      ],
    ],
    [
      '«Полный» билет – bilet normalny. А «студенческий билет» как документ – legitymacja studencka.',
      'The full-price ticket is bilet normalny. Ulgowy comes from ulga, which means both a reduction and relief.',
    ]
  ),
};
