import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  ujawnić: page(
    [
      'Powiedzieć wszystkim coś, co dotąd było ukryte.',
      'Рассказать всем то, что раньше держали в тайне.',
      'To make public something that was kept hidden until now.',
    ],
    [
      ['firma *ujawniła* dane', 'компания обнародовала данные', 'the company disclosed the data'],
      ['nie *ujawnię* przepisu', 'я не раскрою рецепт', 'I won’t give the recipe away'],
      ['nikt nie *ujawnia* ceny', 'цену никто не называет', 'nobody is revealing the price'],
      ['*ujawnijcie* wyniki', 'обнародуйте результаты', 'make the results public'],
      [
        'śledztwo *ujawni* prawdę',
        'следствие раскроет правду',
        'the investigation will bring out the truth',
      ],
    ],
    [
      [
        'Urząd *ujawnił*, ile kosztowała nowa ławka, i ludzie zaczęli na niej siadać ostrożniej.',
        'Власти обнародовали, сколько стоила новая скамейка, и люди стали садиться на неё осторожнее.',
        'The council revealed what the new bench had cost, and people started sitting on it more carefully.',
      ],
      [
        'Sklep musi *ujawnić* klientowi wszystkie opłaty przed zakupem.',
        'Магазин обязан сообщить клиенту обо всех платежах до покупки.',
        'The shop has to tell the customer about all charges before the purchase.',
      ],
      [
        'Teodor nie *ujawnia*, gdzie trzyma najlepszy śrubokręt.',
        'Теодор не выдаёт, где держит свою лучшую отвёртку.',
        'Teodor won’t disclose where he keeps his best screwdriver.',
      ],
    ],
    [
      ['*ujawnić* prawdę', 'раскрыть правду', 'to reveal the truth'],
      ['*ujawnić* szczegóły', 'раскрыть подробности', 'to disclose the details'],
    ]
  ),
  medium: page(
    [
      'Liczba mnoga to prasa, radio i telewizja. W ogłoszeniu o mieszkaniu to prąd, woda i gaz.',
      'Во множественном числе это СМИ, а в объявлении о квартире – коммуналка.',
      'The plural means the press and TV; in a flat advert it means the utilities.',
    ],
    [
      ['nowe *medium*', 'новое средство информации', 'a new medium'],
      ['rola *mediów*', 'роль СМИ', 'the role of the media'],
      ['mówić w *mediach*', 'говорить в СМИ', 'to talk about it in the media'],
      ['*media* społecznościowe', 'социальные сети', 'social media'],
      ['opłaty za *media*', 'плата за коммунальные услуги', 'utility charges'],
    ],
    [
      [
        'Karolina pracuje w *mediach*, więc nowiny zna przed śniadaniem.',
        'Каролина работает в СМИ, так что новости знает ещё до завтрака.',
        'Karolina works in the media, so she knows the news before breakfast.',
      ],
      [
        'Ile wynoszą *media* w tym mieszkaniu?',
        'Сколько выходит коммуналка в этой квартире?',
        'How much are the utilities in this flat?',
      ],
      [
        'Radio to stare *medium*, ale w kuchni wciąż nie ma sobie równych.',
        'Радио – старое средство информации, но на кухне ему всё ещё нет равных.',
        'Radio is an old medium, but in the kitchen it still has no rival.',
      ],
    ],
    [
      ['*media* lokalne', 'местные СМИ', 'local media'],
      ['czynsz plus *media*', 'аренда плюс коммуналка', 'rent plus bills'],
    ],
    [
      '«Коммуналка» в объявлениях – media: czynsz plus media. А СМИ тоже media, обычно во множественном числе.',
      'In Polish flat adverts media means utilities, not the press: czynsz plus media is rent plus bills.',
    ]
  ),
  doświadczyć: page(
    [
      'Przeżyć coś samemu, a nie tylko o tym słyszeć.',
      'Узнать что-то на собственном опыте, а не понаслышке.',
      'To go through something yourself, not just hear about it.',
    ],
    [
      [
        '*doświadczyć* czegoś na sobie',
        'испытать что-то на себе',
        'to experience something first-hand',
      ],
      [
        'nigdy tego nie *doświadczyłam*',
        'мне такого не доводилось переживать',
        'I have never experienced that',
      ],
      [
        'wielu ludzi *doświadcza* samotności',
        'многие люди испытывают одиночество',
        'many people experience loneliness',
      ],
      [
        '*doświadczysz* tu ciszy',
        'здесь ты узнаешь, что такое тишина',
        'you’ll experience real silence here',
      ],
      ['*doświadczyli* dużej pomocy', 'им очень помогли', 'they received a lot of help'],
    ],
    [
      [
        'Na tym osiedlu *doświadczyliśmy* wielkiej życzliwości sąsiadów.',
        'В этом районе мы встретили большую доброту соседей.',
        'On this estate we have met with great kindness from the neighbours.',
      ],
      [
        'Profesor chciał *doświadczyć* życia bez telefonu i przez dwa dni szukała go cała rodzina.',
        'Профессор хотел пожить без телефона, и два дня его искала вся семья.',
        'The professor wanted to experience life without a phone, and his whole family spent two days looking for him.',
      ],
      [
        'Po przeprowadzce *doświadczyłam* na sobie, jak trudno znaleźć dobrego hydraulika.',
        'После переезда я на себе узнала, как трудно найти хорошего сантехника.',
        'After moving I found out first-hand how hard it is to find a good plumber.',
      ],
    ],
    [
      ['*doświadczyć* na własnej skórze', 'испытать на собственной шкуре', 'to learn the hard way'],
      ['*doświadczać* trudności', 'испытывать трудности', 'to have difficulties'],
    ],
    [
      'Дальше родительный: doświadczyć biedy, pomocy. А «опытный» – это doświadczony.',
      'It takes the genitive: doświadczyć pomocy. The adjective doświadczony means experienced.',
    ]
  ),
  sekret: page(
    [
      'Coś, o czym wie mało osób i nie powinno wiedzieć więcej.',
      'То, что знают немногие и остальным знать не положено.',
      'Something few people know and others are not supposed to.',
    ],
    [
      ['to nasz *sekret*', 'это наш секрет', 'it’s our secret'],
      [
        'nie mam przed tobą *sekretów*',
        'у меня нет от тебя секретов',
        'I have no secrets from you',
      ],
      ['powiedzieć w *sekrecie*', 'сказать по секрету', 'to tell in confidence'],
      ['dzielić się *sekretami*', 'делиться секретами', 'to share secrets'],
      ['trzymać coś w *sekrecie*', 'держать что-то в секрете', 'to keep something secret'],
    ],
    [
      [
        '*Sekret* udanego ciasta to zimne masło, twierdzi Szarlotka.',
        'Секрет удачного теста – холодное масло, уверяет Шарлотка.',
        'The secret of good pastry is cold butter, says Szarlotka.',
      ],
      [
        'Dzejson zna *sekrety* całej ulicy, bo ludzie mówią więcej, kiedy mają mokre włosy.',
        'Джейсон знает секреты всей улицы: с мокрой головой люди говорят больше.',
        'Dzejson knows the secrets of the whole street, because people talk more with wet hair.',
      ],
      [
        'Trzymamy to w *sekrecie* do urodzin mamy.',
        'Держим это в секрете до маминого дня рождения.',
        'We’re keeping it a secret until Mum’s birthday.',
      ],
    ],
    [
      ['zdradzić *sekret*', 'выдать секрет', 'to give away a secret'],
      ['wielki *sekret*', 'большой секрет', 'a big secret'],
    ]
  ),
  tablica: page(
    [
      'Płaska rzecz, na której się pisze albo na której coś ogłoszono.',
      'Доска, на которой пишут, или щит и табло с информацией.',
      'A flat surface you write on, or a board or sign with information.',
    ],
    [
      ['napisz to na *tablicy*', 'напиши это на доске', 'write it on the board'],
      ['*tablica* ogłoszeń', 'доска объявлений', 'a notice board'],
      ['iść do *tablicy*', 'выходить к доске', 'to go up to the board'],
      ['*tablice* rejestracyjne', 'номерные знаки', 'number plates'],
      ['zetrzeć *tablicę*', 'стереть с доски', 'to clean the board'],
    ],
    [
      [
        'Na *tablicy* w klatce wisi kartka, że w środę nie będzie wody.',
        'На доске в подъезде висит листок: в среду не будет воды.',
        'There’s a note on the board in the stairwell saying the water will be off on Wednesday.',
      ],
      [
        'Za *tablicą* z nazwą wsi kończy się zasięg.',
        'За указателем с названием деревни пропадает связь.',
        'Past the village sign the signal disappears.',
      ],
      [
        'Teodor kupił do kuchni *tablicę* i teraz mamy plan nawet na parzenie herbaty.',
        'Теодор купил на кухню доску, и теперь у нас есть план даже на заварку чая.',
        'Teodor bought a board for the kitchen, and now we have a plan even for making tea.',
      ],
    ],
    [
      ['*tablica* informacyjna', 'информационный щит', 'an information board'],
      ['*tablica* odjazdów', 'табло отправления', 'a departures board'],
    ],
    [
      'Доска как деревяшка – deska. Tablica – та, на которой пишут или вывешивают объявления.',
      'A wooden plank is deska; tablica is the board you write on or read notices from.',
    ]
  ),
  organ: page(
    [
      'Część ciała, która ma swoje zadanie, albo urząd, który ma władzę w jakiejś sprawie.',
      'Часть тела со своей задачей или государственное учреждение с полномочиями.',
      'A part of the body with its own job, or a public body with official powers.',
    ],
    [
      ['ważny *organ*', 'важный орган', 'a vital organ'],
      ['praca tego *organu*', 'работа этого органа', 'how this organ works'],
      ['ludzkie *organy*', 'человеческие органы', 'human organs'],
      ['dawca *organów*', 'донор органов', 'an organ donor'],
      ['właściwy *organ*', 'компетентный орган', 'the competent authority'],
    ],
    [
      [
        'Serce i płuca to *organy*, o których warto pamiętać nie tylko u lekarza.',
        'Сердце и лёгкие – органы, о которых стоит помнить не только у врача.',
        'The heart and lungs are organs worth remembering, and not only at the doctor’s.',
      ],
      [
        'Odwołanie składa się do *organu*, który wydał decyzję.',
        'Апелляцию подают в орган, который вынес решение.',
        'The appeal is lodged with the authority that issued the decision.',
      ],
      [
        'Rada osiedla to *organ*, który od maja dyskutuje o kolorze ławek.',
        'Совет микрорайона – это орган, который с мая обсуждает цвет скамеек.',
        'The estate council is a body that has been discussing the colour of the benches since May.',
      ],
    ],
    [
      ['*organy* ścigania', 'правоохранительные органы', 'law enforcement bodies'],
      ['przeszczep *organu*', 'пересадка органа', 'an organ transplant'],
    ],
    [
      'Орга́н, на котором играют, – organy, только во множественном числе. А organ – часть тела или учреждение.',
      'The instrument, an organ in a church, is organy, always plural.',
    ]
  ),
  wybuchnąć: page(
    [
      'Zacząć się nagle i mocno: ogień, śmiech, kłótnia albo bomba.',
      'Начаться внезапно и бурно: пожар, смех, ссора или взрыв.',
      'To start suddenly and violently: a fire, laughter, a quarrel or a blast.',
    ],
    [
      ['*wybuchła* wojna', 'началась война', 'a war broke out'],
      ['zaraz *wybuchnę* płaczem', 'я сейчас разревусь', 'I’m going to burst into tears'],
      ['*wybuchli* śmiechem', 'они расхохотались', 'they burst out laughing'],
      ['gaz może *wybuchnąć*', 'газ может взорваться', 'the gas may explode'],
      [
        'awantura *wybucha* co sobotę',
        'скандал вспыхивает каждую субботу',
        'a row breaks out every Saturday',
      ],
    ],
    [
      [
        'Druga wojna światowa *wybuchła* w 1939 roku.',
        'Вторая мировая война началась в 1939 году.',
        'The Second World War broke out in 1939.',
      ],
      [
        'Kłótnia *wybuchła* o to, kto zjadł ostatni kawałek makowca.',
        'Ссора вспыхнула из-за того, кто съел последний кусок макового рулета.',
        'A quarrel broke out over who had eaten the last slice of poppy-seed cake.',
      ],
      [
        'Profesor sam opowiada dowcip i *wybucha* śmiechem przed końcem.',
        'Профессор сам рассказывает анекдот и начинает хохотать раньше, чем дойдёт до конца.',
        'The professor tells a joke and bursts out laughing before he gets to the end.',
      ],
    ],
    [
      ['*wybuchnąć* śmiechem', 'расхохотаться', 'to burst out laughing'],
      ['*wybuchnąć* płaczem', 'расплакаться', 'to burst into tears'],
    ],
    [
      '«Расхохотаться, расплакаться» – творительный без предлога: wybuchnąć śmiechem, płaczem.',
      'Bursting into laughter or tears takes the instrumental with no preposition: wybuchnąć śmiechem.',
    ]
  ),
  kiepski: page(
    [
      'Słaby, niezbyt dobry. Mówi się tak na co dzień.',
      'Не очень хороший, слабенький. Разговорное слово.',
      'Not very good, weak. An everyday, informal word.',
    ],
    [
      ['*kiepski* pomysł', 'так себе идея', 'a poor idea'],
      ['*kiepska* pogoda', 'паршивая погода', 'lousy weather'],
      ['w *kiepskim* humorze', 'в плохом настроении', 'in a bad mood'],
      ['*kiepskie* żarty', 'неудачные шутки', 'bad jokes'],
      ['jestem *kiepską* kucharką', 'кухарка из меня неважная', 'I’m a poor cook'],
    ],
    [
      [
        'To był *kiepski* dzień na mycie okien: lało od rana.',
        'Это был неудачный день для мытья окон: с утра лило.',
        'It was a bad day for washing windows: it poured from early morning.',
      ],
      [
        'Pan Rudek śpi w *kiepskim* fotelu i nie pozwala go wyrzucić.',
        'Рудек спит в продавленном кресле и не даёт его выбросить.',
        'Rudek sleeps in a wretched armchair and won’t let anyone throw it out.',
      ],
      [
        'Przepraszam, ale mam *kiepski* zasięg, oddzwonię za chwilę.',
        'Извините, здесь плохая связь, я перезвоню через минуту.',
        'Sorry, my signal is bad, I’ll call back in a moment.',
      ],
    ],
    [
      ['*kiepski* żart', 'неудачная шутка', 'a feeble joke'],
      ['nie taki *kiepski*', 'не так уж и плох', 'not so bad after all'],
    ]
  ),
  gabinet: page(
    [
      'Pokój, w którym przyjmuje lekarz albo pracuje ktoś ważny.',
      'Комната, где принимает врач или работает начальник.',
      'A room where a doctor sees patients or someone important works.',
    ],
    [
      ['*gabinet* lekarski', 'врачебный кабинет', 'a doctor’s consulting room'],
      ['proszę wejść do *gabinetu*', 'заходите в кабинет', 'please come into the office'],
      ['czekać przed *gabinetem*', 'ждать у кабинета', 'to wait outside the office'],
      ['szef siedzi w *gabinecie*', 'начальник у себя в кабинете', 'the boss is in his office'],
      ['dwa *gabinety*', 'два кабинета', 'two consulting rooms'],
    ],
    [
      [
        'W przychodni przed *gabinetem* wszyscy pytają, kto jest ostatni.',
        'В поликлинике у кабинета все спрашивают, кто последний.',
        'At the clinic everybody waiting outside the room asks who is last.',
      ],
      [
        '*Gabinet* profesora poznasz po tym, że nie widać biurka.',
        'Кабинет профессора узнаётся по тому, что не видно стола.',
        'You can tell the professor’s study by the fact that the desk is invisible.',
      ],
      [
        'Dzejson otworzył własny *gabinet* masażu obok salonu.',
        'Джейсон открыл рядом с салоном собственный массажный кабинет.',
        'Dzejson has opened his own massage room next to the salon.',
      ],
    ],
    [
      ['*gabinet* dentystyczny', 'стоматологический кабинет', 'a dental surgery'],
      ['*gabinet* zabiegowy', 'процедурный кабинет', 'a treatment room'],
    ]
  ),
  wykonanie: page(
    [
      'To, jak coś zostało zrobione albo zagrane.',
      'То, как что-то сделано, сыграно или спето.',
      'The way something has been made, played or sung.',
    ],
    [
      ['*wykonanie* planu', 'выполнение плана', 'carrying out a plan'],
      ['trudny do *wykonania*', 'трудновыполнимый', 'hard to carry out'],
      ['piosenka w jej *wykonaniu*', 'песня в её исполнении', 'the song as sung by her'],
      [
        'błąd przy *wykonaniu* zadania',
        'ошибка при выполнении задания',
        'a mistake made while doing the task',
      ],
      [
        'zdjęcie przed *wykonaniem* prac',
        'снимок до начала работ',
        'a photo taken before the work was done',
      ],
    ],
    [
      [
        'W *wykonaniu* Bociany nawet „Sto lat” trwa kwadrans.',
        'В исполнении Бочаны даже «Многие лета» длятся пятнадцать минут.',
        'As performed by Bociana, even “Happy birthday” lasts a quarter of an hour.',
      ],
      [
        'Na *wykonanie* naprawy mamy czternaście dni.',
        'На выполнение ремонта у нас четырнадцать дней.',
        'We have fourteen days to carry out the repair.',
      ],
      [
        'Przepis jest prosty w *wykonaniu*, pod warunkiem, że ma się drugą kuchnię.',
        'Рецепт прост в исполнении при условии, что есть вторая кухня.',
        'The recipe is easy to make, provided you have a second kitchen.',
      ],
    ],
    [
      ['łatwy w *wykonaniu*', 'простой в исполнении', 'easy to make'],
      ['staranne *wykonanie*', 'аккуратная работа', 'careful workmanship'],
    ]
  ),
  żałosny: page(
    [
      'Taki słaby albo biedny, że aż przykro patrzeć.',
      'Такой слабый или убогий, что смотреть жалко.',
      'So weak or poor that it is painful or embarrassing to look at.',
    ],
    [
      ['*żałosny* widok', 'жалкое зрелище', 'a sorry sight'],
      ['*żałosna* wymówka', 'жалкая отговорка', 'a pathetic excuse'],
      ['z *żałosnym* skutkiem', 'с плачевным результатом', 'with pitiful results'],
      ['*żałosne* miauczenie', 'жалобное мяуканье', 'pitiful miaowing'],
      ['*żałośni* amatorzy', 'жалкие любители', 'hopeless amateurs'],
    ],
    [
      [
        'Próbowaliśmy rozpalić ognisko, ale efekt był *żałosny*: dużo dymu i jedna kiełbaska.',
        'Мы пытались развести костёр, но вышло жалко: много дыма и одна колбаска.',
        'We tried to light a campfire, but the result was pathetic: lots of smoke and one sausage.',
      ],
      [
        'Zza drzwi dobiegał *żałosny* głos psa, który chciał na spacer.',
        'Из-за двери доносился жалобный голос пса, который хотел гулять.',
        'From behind the door came the pitiful voice of a dog that wanted a walk.',
      ],
      [
        'To nie jest powód, tylko *żałosna* wymówka.',
        'Это не причина, а жалкая отговорка.',
        'That isn’t a reason, just a feeble excuse.',
      ],
    ],
    [
      ['*żałosny* wynik', 'жалкий результат', 'a miserable result'],
      ['*żałosny* głos', 'жалобный голос', 'a plaintive voice'],
    ]
  ),
  aparat: page(
    [
      'Urządzenie, najczęściej do robienia zdjęć. Na zębach to metalowe druciki.',
      'Прибор, чаще всего фотоаппарат. А на зубах это брекеты.',
      'A device, most often a camera. On the teeth it means braces.',
    ],
    [
      ['*aparat* w telefonie', 'камера в телефоне', 'the camera on a phone'],
      ['zdjęcie z *aparatu*', 'снимок с фотоаппарата', 'a photo from the camera'],
      ['pozować przed *aparatem*', 'позировать перед камерой', 'to pose for the camera'],
      ['nosić *aparat* na zęby', 'носить брекеты', 'to wear braces'],
      ['dwa *aparaty* słuchowe', 'два слуховых аппарата', 'two hearing aids'],
    ],
    [
      [
        'Czy mogłaby pani zrobić nam zdjęcie tym *aparatem*?',
        'Вы не могли бы сфотографировать нас на этот фотоаппарат?',
        'Could you take a picture of us with this camera?',
      ],
      [
        'Teodor czyści *aparat* częściej niż okulary.',
        'Теодор протирает фотоаппарат чаще, чем очки.',
        'Teodor cleans his camera more often than his glasses.',
      ],
      [
        'Córka dostała *aparat* na zęby i teraz uśmiecha się tylko wargami.',
        'Дочке поставили брекеты, и теперь она улыбается одними губами.',
        'My daughter has got braces and now smiles with her lips only.',
      ],
    ],
    [
      ['*aparat* fotograficzny', 'фотоаппарат', 'a camera'],
      ['*aparat* słuchowy', 'слуховой аппарат', 'a hearing aid'],
    ]
  ),
  wręcz: page(
    [
      'Wzmacnia: nie tylko tak, ale jeszcze mocniej.',
      'Усиливает: не просто так, а даже сильнее того.',
      'It strengthens what you say: not just that, but even more so.',
    ],
    [
      ['to *wręcz* niemożliwe', 'это прямо-таки невозможно', 'that is downright impossible'],
      ['ciepło, *wręcz* gorąco', 'тепло, даже жарко', 'warm, hot even'],
      ['jest *wręcz* idealnie', 'всё прямо идеально', 'it’s absolutely perfect'],
      ['prosić, *wręcz* błagać', 'просить, прямо-таки умолять', 'to ask, even to beg'],
    ],
    [
      [
        '– Nudziłeś się? – *Wręcz* przeciwnie, nie chciałem wracać.',
        '– Тебе было скучно? – Наоборот, уходить не хотелось.',
        '“Were you bored?” “Quite the opposite, I didn’t want to leave.”',
      ],
      [
        'W biurze było tak cicho, że *wręcz* słyszałam własne myśli.',
        'В офисе стояла такая тишина, что я прямо слышала свои мысли.',
        'The office was so quiet that I could practically hear my own thoughts.',
      ],
      [
        'Ten sernik jest dobry, *wręcz* niebezpiecznie dobry.',
        'Этот чизкейк хорош, даже опасно хорош.',
        'This cheesecake is good, dangerously good, in fact.',
      ],
    ],
    [
      ['*wręcz* przeciwnie', 'как раз наоборот', 'on the contrary'],
      ['*wręcz* idealny', 'прямо идеальный', 'downright ideal'],
    ],
    [
      '«Вручить» – wręczyć, а wręcz – частица «прямо-таки, даже».',
      'The verb wręczyć means to hand over; wręcz on its own means downright or even.',
    ]
  ),
  uderzenie: page(
    [
      'Chwila, w której coś w coś mocno trafia.',
      'Момент, когда что-то с силой попадает во что-то.',
      'The moment when one thing hits another hard.',
    ],
    [
      ['mocne *uderzenie*', 'сильный удар', 'a hard blow'],
      ['siła *uderzenia*', 'сила удара', 'the force of the impact'],
      ['jednym *uderzeniem*', 'одним ударом', 'with a single blow'],
      ['*uderzenia* serca', 'удары сердца', 'heartbeats'],
      ['po kilku *uderzeniach*', 'после нескольких ударов', 'after a few strikes'],
    ],
    [
      [
        'Po *uderzeniu* piłką w okno na podwórku zapadła cisza.',
        'После удара мяча в окно во дворе наступила тишина.',
        'After the ball hit the window, silence fell over the yard.',
      ],
      [
        'Lekarz liczy *uderzenia* serca i każe nie rozmawiać.',
        'Врач считает удары сердца и просит не разговаривать.',
        'The doctor counts the heartbeats and asks you not to talk.',
      ],
      [
        'Kierowca poczuł lekkie *uderzenie* w tylny zderzak.',
        'Водитель почувствовал лёгкий толчок в задний бампер.',
        'The driver felt a light bump on the rear bumper.',
      ],
    ],
    [
      ['*uderzenie* pioruna', 'удар молнии', 'a lightning strike'],
      ['*uderzenie* w stół', 'удар по столу', 'a bang on the table'],
    ]
  ),
  żądać: page(
    [
      'Mówić stanowczo, że coś ci się należy i chcesz to dostać.',
      'Твёрдо заявлять, что тебе это положено и ты хочешь это получить.',
      'To say firmly that something is due to you and you want it.',
    ],
    [
      ['*żądać* wyjaśnień', 'требовать объяснений', 'to demand an explanation'],
      ['*żądam* zwrotu pieniędzy', 'требую вернуть деньги', 'I demand a refund'],
      ['*zażądali* podwyżki', 'они потребовали повышения', 'they demanded a rise'],
      ['za dużo *żądasz*', 'ты слишком многого требуешь', 'you’re asking too much'],
      ['proszę nie *żądać* cudów', 'не требуйте чудес', 'please don’t expect miracles'],
    ],
    [
      [
        'Pan Rudek *zażądał* ciszy, po czym sam głośno zachrapał.',
        'Рудек потребовал тишины, после чего сам громко захрапел.',
        'Rudek demanded silence and then snored loudly himself.',
      ],
      [
        'Właściciel nie może nagle *żądać* drugiej kaucji w trakcie umowy.',
        'Хозяин не может вдруг потребовать второй залог, когда договор уже действует.',
        'The landlord can’t suddenly demand a second deposit halfway through the contract.',
      ],
      [
        'Dzieci *żądają* bajki, a potem jeszcze jednej.',
        'Дети требуют сказку, а потом ещё одну.',
        'The children demand a story and then another one.',
      ],
    ],
    [
      ['*żądać* odszkodowania', 'требовать компенсацию', 'to claim compensation'],
      ['stanowczo *żądać*', 'решительно требовать', 'to demand firmly'],
    ],
    [
      'Требуют по-польски в родительном: żądam wyjaśnień, żądać zwrotu.',
      'The thing demanded goes in the genitive: żądać wyjaśnień.',
    ]
  ),
  modlitwa: page(
    [
      'Słowa, którymi człowiek wierzący zwraca się do Boga.',
      'Слова, с которыми верующий обращается к Богу.',
      'The words a believer addresses to God.',
    ],
    [
      ['poranna *modlitwa*', 'утренняя молитва', 'a morning prayer'],
      ['słowa *modlitwy*', 'слова молитвы', 'the words of a prayer'],
      ['zacząć dzień *modlitwą*', 'начать день с молитвы', 'to start the day with a prayer'],
      ['*modlitwy* za zmarłych', 'молитвы за усопших', 'prayers for the dead'],
      ['książka z *modlitwami*', 'книга с молитвами', 'a book of prayers'],
    ],
    [
      [
        'Babcia zna tę *modlitwę* na pamięć od dzieciństwa.',
        'Бабушка с детства знает эту молитву наизусть.',
        'Grandma has known this prayer by heart since childhood.',
      ],
      [
        'Przed kolacją wigilijną w wielu domach odmawia się krótką *modlitwę*.',
        'Перед ужином в сочельник во многих домах читают короткую молитву.',
        'In many homes a short prayer is said before Christmas Eve supper.',
      ],
      [
        'Przewodnik prosi o ciszę, bo w bocznej kaplicy trwa *modlitwa*.',
        'Экскурсовод просит тишины: в боковой капелле идёт молитва.',
        'The guide asks for quiet, as prayers are going on in the side chapel.',
      ],
    ],
    [
      ['odmawiać *modlitwę*', 'читать молитву', 'to say a prayer'],
      ['cicha *modlitwa*', 'тихая молитва', 'a silent prayer'],
    ]
  ),
  poszukiwać: page(
    [
      'Szukać długo i poważnie. Często w ogłoszeniach i komunikatach.',
      'Искать всерьёз и долго. Часто в объявлениях.',
      'To look for something seriously and for a long time. Common in adverts and notices.',
    ],
    [
      ['*poszukuję* mieszkania', 'ищу квартиру', 'I am looking for a flat'],
      ['*poszukujemy* świadków', 'разыскиваются свидетели', 'we are looking for witnesses'],
      [
        'firma *poszukuje* pracowników',
        'фирме требуются сотрудники',
        'the company is seeking staff',
      ],
      [
        'długo *poszukiwali* psa',
        'они долго искали пса',
        'they searched for the dog for a long time',
      ],
      ['*poszukiwać* rozwiązania', 'искать решение', 'to seek a solution'],
    ],
    [
      [
        '*Poszukujemy* opiekunki do dziecka na dwa popołudnia w tygodniu.',
        'Ищем няню на два дня в неделю, после обеда.',
        'We are looking for a babysitter for two afternoons a week.',
      ],
      [
        'Profesor od rana *poszukuje* notesu, w którym zapisał, gdzie co leży.',
        'Профессор с утра разыскивает блокнот, в котором записал, где что лежит.',
        'The professor has been hunting since morning for the notebook where he wrote down where everything is.',
      ],
      [
        'Ratownicy całą noc *poszukiwali* turysty w górach.',
        'Спасатели всю ночь искали туриста в горах.',
        'The rescuers searched all night for the hiker in the mountains.',
      ],
    ],
    [
      ['*poszukiwać* pracy', 'искать работу', 'to seek work'],
      ['pilnie *poszukiwać*', 'срочно искать', 'to search urgently'],
    ],
    [
      'Дальше родительный без предлога: poszukuję pracy, а не „za pracą”.',
      'It takes the genitive with no preposition: poszukuję pracy.',
    ]
  ),
  brawo: page(
    [
      'Okrzyk pochwały, a w liczbie mnogiej także oklaski.',
      'Возглас похвалы, а во множественном числе – аплодисменты.',
      'A shout of praise; in the plural it also means applause.',
    ],
    [
      ['*brawo*, udało ci się!', 'молодец, у тебя получилось!', 'well done, you did it!'],
      ['burza *braw*', 'буря аплодисментов', 'a storm of applause'],
      ['wielkie *brawa* dla kucharza', 'аплодисменты повару', 'a big hand for the cook'],
      ['wśród gromkich *braw*', 'под бурные аплодисменты', 'to loud applause'],
      ['żegnali ją *brawami*', 'её провожали аплодисментами', 'they saw her off with applause'],
    ],
    [
      [
        '*Brawa* były tak głośne, że pan Rudek się obudził i też zaczął klaskać.',
        'Аплодисменты были такие громкие, что Рудек проснулся и тоже захлопал.',
        'The applause was so loud that Rudek woke up and started clapping too.',
      ],
      [
        '*Brawo*, zdałaś egzamin za pierwszym razem!',
        'Браво, экзамен сдан с первого раза!',
        'Well done, you passed the exam first time!',
      ],
      [
        'Po lądowaniu pasażerowie bili *brawa*, a pilot pewnie się dziwił.',
        'После посадки пассажиры хлопали, а пилот, наверное, удивлялся.',
        'After landing the passengers clapped, and the pilot was probably puzzled.',
      ],
    ],
    [
      ['bić *brawa*', 'аплодировать', 'to applaud'],
      ['gromkie *brawa*', 'бурные аплодисменты', 'loud applause'],
    ],
    [
      '«Аплодировать» – bić brawo или bić brawa, дословно «бить браво».',
      'To clap is bić brawo, literally to beat bravo.',
    ]
  ),
  stolica: page(
    [
      'Najważniejsze miasto państwa, w którym pracuje rząd.',
      'Главный город страны, где работает правительство.',
      'The main city of a country, where the government sits.',
    ],
    [
      ['*stolica* Polski', 'столица Польши', 'the capital of Poland'],
      ['jechać do *stolicy*', 'ехать в столицу', 'to go to the capital'],
      ['mieszkać w *stolicy*', 'жить в столице', 'to live in the capital'],
      ['europejskie *stolice*', 'европейские столицы', 'European capitals'],
      ['zwiedzić pięć *stolic*', 'посмотреть пять столиц', 'to visit five capitals'],
    ],
    [
      [
        'Kuzynka wyjechała do *stolicy* i teraz mówi, że u nas jest za cicho.',
        'Двоюродная сестра уехала в столицу и теперь говорит, что у нас слишком тихо.',
        'My cousin moved to the capital and now says it’s too quiet here.',
      ],
      [
        'Z naszego miasta do *stolicy* pociąg jedzie trzy godziny.',
        'От нашего города до столицы поезд идёт три часа.',
        'The train from our town to the capital takes three hours.',
      ],
      [
        'Ta wieś to *stolica* truskawek, przynajmniej według tablicy przy drodze.',
        'Эта деревня – клубничная столица, по крайней мере судя по щиту у дороги.',
        'This village is the strawberry capital, at least according to the roadside sign.',
      ],
    ],
    [
      ['*stolica* kraju', 'столица страны', 'the capital of the country'],
      ['w samej *stolicy*', 'в самой столице', 'right in the capital'],
    ]
  ),
  żółty: page(
    [
      'Kolor słońca na dziecięcym rysunku i cytryny.',
      'Цвет лимона и солнца на детском рисунке.',
      'The colour of a lemon and of the sun in a child’s drawing.',
    ],
    [
      ['*żółty* ser', 'твёрдый сыр', 'hard cheese'],
      ['na *żółtym* świetle', 'на жёлтый свет', 'on an amber light'],
      ['*żółte* liście', 'жёлтые листья', 'yellow leaves'],
      ['dziewczynka w *żółtej* kurtce', 'девочка в жёлтой куртке', 'a girl in a yellow jacket'],
    ],
    [
      [
        'Na *żółtym* świetle kierowca powinien się zatrzymać, jeśli może to zrobić bezpiecznie.',
        'На жёлтый водитель должен остановиться, если может сделать это безопасно.',
        'On amber a driver should stop if it can be done safely.',
      ],
      [
        'Karolina kupiła *żółty* płaszcz, żeby koleżanki widziały ją z drugiego końca ulicy.',
        'Каролина купила жёлтое пальто, чтобы подруги видели её с другого конца улицы.',
        'Karolina bought a yellow coat so that her friends could spot her from the far end of the street.',
      ],
      [
        'Poproszę dwadzieścia deka *żółtego* sera w plasterkach.',
        'Мне двести граммов сыра ломтиками, пожалуйста.',
        'Two hundred grams of sliced cheese, please.',
      ],
    ],
    [
      ['*żółta* kartka', 'жёлтая карточка', 'a yellow card'],
      ['*żółty* jak cytryna', 'жёлтый, как лимон', 'as yellow as a lemon'],
    ],
    [
      'Żółty ser – это любой твёрдый сыр вроде гауды, а не просто сыр жёлтого цвета.',
      'Żółty ser means hard cheese in general, as opposed to biały ser, curd cheese.',
    ]
  ),
  obietnica: page(
    [
      'Słowa, że na pewno coś zrobisz albo komuś dasz.',
      'Слова о том, что ты точно что-то сделаешь или дашь.',
      'Words saying that you will definitely do or give something.',
    ],
    [
      ['złamać *obietnicę*', 'нарушить обещание', 'to break a promise'],
      ['puste *obietnice*', 'пустые обещания', 'empty promises'],
      [
        'skończyło się na *obietnicach*',
        'дальше обещаний дело не пошло',
        'it went no further than promises',
      ],
      ['związany *obietnicą*', 'связанный обещанием', 'bound by a promise'],
    ],
    [
      [
        'Teodor zapisuje każdą *obietnicę* w kalendarzu, także cudzą.',
        'Теодор записывает в календарь каждое обещание, чужие тоже.',
        'Teodor writes every promise in his calendar, other people’s included.',
      ],
      [
        'Właściciel dotrzymał *obietnicy* i w piątek przyszedł hydraulik.',
        'Хозяин сдержал обещание, и в пятницу пришёл сантехник.',
        'The landlord kept his promise and a plumber came on Friday.',
      ],
      [
        'Przed wyborami słychać dużo *obietnic*, warto je sprawdzać.',
        'Перед выборами звучит много обещаний, их стоит проверять.',
        'Before elections you hear many promises, and they are worth checking.',
      ],
    ],
    [
      ['złożyć *obietnicę*', 'дать обещание', 'to make a promise'],
      ['dotrzymać *obietnicy*', 'сдержать слово', 'to keep one’s word'],
    ],
    [
      'Сдержать обещание – dotrzymać obietnicy, с приставкой do и родительным. «Дать обещание» – złożyć obietnicę или dać słowo.',
      'To keep a promise is dotrzymać obietnicy, with the genitive; to make one is złożyć obietnicę or dać słowo.',
    ]
  ),
  wóz: page(
    [
      'Pojazd na kołach ciągnięty przez konie. Potocznie też samochód.',
      'Повозка на колёсах, которую тянут лошади. В разговоре так называют и машину.',
      'A wheeled vehicle pulled by horses. Informally also a car.',
    ],
    [
      ['*wóz* drabiniasty', 'телега с решётчатыми бортами', 'a hay wagon'],
      ['załadować na *wóz*', 'погрузить на телегу', 'to load onto a cart'],
      ['jechać *wozem*', 'ехать на повозке', 'to ride in a cart'],
      ['*wozy* strażackie', 'пожарные машины', 'fire engines'],
      ['koło od *wozu*', 'колесо от телеги', 'a cart wheel'],
    ],
    [
      [
        'Pod blok podjechały dwa *wozy* strażackie, a to tylko przypalony garnek.',
        'К дому подъехали две пожарные машины, а это всего лишь подгоревшая кастрюля.',
        'Two fire engines pulled up at the block, and it was only a burnt pot.',
      ],
      [
        'Dziadek pamięta czasy, kiedy mleko wożono *wozem*.',
        'Дедушка помнит времена, когда молоко возили на телеге.',
        'Grandad remembers when milk was delivered by cart.',
      ],
      [
        'Pan Rudek nazywa swój kilkunastoletni samochód „nowym *wozem*”.',
        'Рудек называет свою машину, которой лет пятнадцать, «новой тачкой».',
        'Rudek calls his teenage car “the new motor”.',
      ],
    ],
    [
      ['*wóz* strażacki', 'пожарная машина', 'a fire engine'],
      ['albo *wóz*, albo przewóz', 'или пан, или пропал', 'make or break'],
    ]
  ),
  ostateczny: page(
    [
      'Ostatni i taki, którego już się nie zmienia.',
      'Последний, который больше не будут менять.',
      'The last one, which will not be changed any more.',
    ],
    [
      ['*ostateczna* wersja', 'окончательная версия', 'the final version'],
      ['*ostateczny* termin', 'крайний срок', 'the final deadline'],
      [
        'czekamy na *ostateczne* wyniki',
        'ждём окончательных результатов',
        'we are waiting for the final results',
      ],
      ['w *ostatecznym* rozrachunku', 'в конечном счёте', 'in the final analysis'],
      ['przed *ostateczną* decyzją', 'перед окончательным решением', 'before the final decision'],
    ],
    [
      [
        '*Ostateczny* termin składania wniosków mija w piątek o północy.',
        'Крайний срок подачи заявлений – пятница, полночь.',
        'The final deadline for applications is midnight on Friday.',
      ],
      [
        'To jest *ostateczna* wersja planu, już trzecia w tym tygodniu.',
        'Это окончательная версия плана, уже третья за неделю.',
        'This is the final version of the plan, the third one this week.',
      ],
      [
        'Teodor nie kupi lodówki, zanim nie zrobi *ostatecznego* porównania dwunastu modeli.',
        'Теодор не купит холодильник, пока не проведёт окончательное сравнение двенадцати моделей.',
        'Teodor won’t buy a fridge until he has made a final comparison of twelve models.',
      ],
    ],
    [
      ['*ostateczna* cena', 'окончательная цена', 'the final price'],
      ['w *ostatecznej* wersji', 'в окончательном варианте', 'in the final version'],
    ]
  ),
  zdarzenie: page(
    [
      'Coś, co się stało. Tak mówią policja i ubezpieczyciel.',
      'То, что произошло. Так пишут полиция и страховщики.',
      'Something that happened. The word police and insurers use.',
    ],
    [
      ['dziwne *zdarzenie*', 'странный случай', 'a strange incident'],
      ['opis *zdarzenia*', 'описание происшествия', 'a description of the incident'],
      ['świadkowie *zdarzeń*', 'свидетели происшествий', 'witnesses of the events'],
      ['przed tym *zdarzeniem*', 'до этого случая', 'before that incident'],
      ['ciąg *zdarzeń*', 'цепочка событий', 'a chain of events'],
    ],
    [
      [
        'Proszę opisać *zdarzenie* własnymi słowami i podać godzinę.',
        'Опишите происшествие своими словами и укажите время.',
        'Please describe the incident in your own words and give the time.',
      ],
      [
        'Profesor nie pamięta tego *zdarzenia*, chociaż sam je opisał w liście.',
        'Профессор не помнит этого случая, хотя сам описал его в письме.',
        'The professor doesn’t remember the incident, although he described it in a letter himself.',
      ],
      [
        'Po tym *zdarzeniu* zawsze sprawdzam, czy balkon jest zamknięty.',
        'После того случая я всегда проверяю, закрыт ли балкон.',
        'Since that incident I always check that the balcony door is shut.',
      ],
    ],
    [
      ['miejsce *zdarzenia*', 'место происшествия', 'the scene of the incident'],
      ['szczęśliwe *zdarzenie*', 'счастливое событие', 'a happy event'],
    ]
  ),
  pistolet: page(
    [
      'Mała broń, którą trzyma się w jednej ręce. Bywa też zabawką albo narzędziem.',
      'Небольшое оружие для одной руки. Бывает игрушкой или инструментом.',
      'A small weapon held in one hand. It can also be a toy or a tool.',
    ],
    [
      ['zabawkowy *pistolet*', 'игрушечный пистолет', 'a toy pistol'],
      ['strzał z *pistoletu*', 'выстрел из пистолета', 'a pistol shot'],
      ['malować *pistoletem*', 'красить краскопультом', 'to spray-paint'],
      ['*pistolety* na wodę', 'водяные пистолеты', 'water pistols'],
      ['klej w *pistolecie*', 'клей в клеевом пистолете', 'glue in a glue gun'],
    ],
    [
      [
        'W muzeum leży *pistolet* sprzed dwustu lat.',
        'В музее лежит пистолет, которому двести лет.',
        'There is a two-hundred-year-old pistol in the museum.',
      ],
      [
        'Teodor kupił *pistolet* do kleju i przykleja teraz wszystko, co się nie rusza.',
        'Теодор купил клеевой пистолет и теперь приклеивает всё, что не двигается.',
        'Teodor has bought a glue gun and now sticks down everything that doesn’t move.',
      ],
      [
        'Na stacji odłożyłem *pistolet* na miejsce i poszedłem zapłacić.',
        'На заправке я повесил пистолет на место и пошёл платить.',
        'At the petrol station I put the nozzle back and went to pay.',
      ],
    ],
    [
      ['*pistolet* na wodę', 'водяной пистолет', 'a water pistol'],
      ['*pistolet* do kleju', 'клеевой пистолет', 'a glue gun'],
    ]
  ),
  senator: page(
    [
      'Członek Senatu, wyższej izby parlamentu.',
      'Член Сената, верхней палаты парламента.',
      'A member of the Senate, the upper house of parliament.',
    ],
    [
      ['nowy *senator*', 'новый сенатор', 'a new senator'],
      ['biuro *senatora*', 'приёмная сенатора', 'the senator’s office'],
      ['napisać do *senatora*', 'написать сенатору', 'to write to a senator'],
      ['stu *senatorów*', 'сто сенаторов', 'a hundred senators'],
      ['*senatorowie* głosują', 'сенаторы голосуют', 'the senators are voting'],
    ],
    [
      [
        'W Polsce jest stu *senatorów*.',
        'В Польше сто сенаторов.',
        'There are a hundred senators in Poland.',
      ],
      [
        '*Senator* otworzył w naszym mieście biuro dla mieszkańców.',
        'Сенатор открыл в нашем городе приёмную для жителей.',
        'The senator has opened an office for residents in our town.',
      ],
      [
        'Na lekcji historii czytaliśmy o rzymskich *senatorach* i ich długich mowach.',
        'На уроке истории мы читали о римских сенаторах и их длинных речах.',
        'In history class we read about Roman senators and their long speeches.',
      ],
    ],
    [
      ['*senator* z naszego okręgu', 'сенатор от нашего округа', 'the senator for our district'],
      ['wybrać *senatora*', 'избрать сенатора', 'to elect a senator'],
    ]
  ),
  interesujący: page(
    [
      'Taki, że chce się słuchać albo wiedzieć więcej.',
      'Такой, что хочется слушать дальше и узнать больше.',
      'Something that makes you want to listen or find out more.',
    ],
    [
      ['*interesująca* książka', 'интересная книга', 'an interesting book'],
      ['*interesujący* pomysł', 'любопытная идея', 'an interesting idea'],
      ['nic *interesującego*', 'ничего интересного', 'nothing interesting'],
      [
        'rozmawiać z *interesującymi* ludźmi',
        'общаться с интересными людьми',
        'to talk with interesting people',
      ],
      [
        'mówił o *interesujących* sprawach',
        'он говорил об интересных вещах',
        'he talked about interesting things',
      ],
    ],
    [
      [
        'W telewizji nie ma dziś nic *interesującego*, więc posprzątam szafę.',
        'По телевизору сегодня ничего интересного, так что разберу шкаф.',
        'There’s nothing interesting on TV tonight, so I’ll tidy the wardrobe.',
      ],
      [
        'Dziękuję za *interesującą* propozycję, odpowiem w przyszłym tygodniu.',
        'Спасибо за интересное предложение, отвечу на следующей неделе.',
        'Thank you for the interesting offer, I’ll reply next week.',
      ],
      [
        'Dzejson uważa, że najbardziej *interesujące* historie słyszy się przy strzyżeniu.',
        'Джейсон считает, что самые интересные истории слышишь во время стрижки.',
        'Dzejson thinks you hear the most interesting stories while cutting hair.',
      ],
    ],
    [
      ['bardzo *interesująca* oferta', 'очень интересное предложение', 'a very attractive offer'],
      ['to *interesujące* pytanie', 'это интересный вопрос', 'that’s an interesting question'],
    ],
    [
      '«Мне интересно» – это interesuje mnie to или jestem ciekaw (женщина – ciekawa), а не „mi interesująco”.',
      '“I’m interested in it” is interesuje mnie to; “I’m curious” is jestem ciekaw, for a woman ciekawa.',
    ]
  ),
  zmarły: page(
    [
      'Człowiek, który już nie żyje. Słowo oficjalne i delikatne.',
      'Человек, которого уже нет в живых. Слово официальное и деликатное.',
      'A person who has died. A formal and tactful word.',
    ],
    [
      ['oddać cześć *zmarłemu*', 'почтить покойного', 'to pay respect to the deceased'],
      ['modlić się za *zmarłych*', 'молиться за усопших', 'to pray for the dead'],
      ['bliscy *zmarłego*', 'близкие покойного', 'those close to the deceased'],
      ['opowiadać o *zmarłym*', 'рассказывать о покойном', 'to speak about the deceased'],
    ],
    [
      [
        'Pierwszego listopada ludzie zapalają znicze na grobach *zmarłych*.',
        'Первого ноября люди зажигают лампады на могилах умерших.',
        'On the first of November people light candles on the graves of the dead.',
      ],
      [
        '*Zmarły* był przez trzydzieści lat nauczycielem w naszej szkole.',
        'Покойный тридцать лет проработал учителем в нашей школе.',
        'The deceased had been a teacher at our school for thirty years.',
      ],
      [
        'Zgodnie z wolą *zmarłego* dom przypadł wnuczce.',
        'По воле покойного дом достался внучке.',
        'In accordance with the wishes of the deceased, the house went to his granddaughter.',
      ],
    ],
    [
      ['rodzina *zmarłego*', 'семья покойного', 'the bereaved family'],
      ['uczcić pamięć *zmarłych*', 'почтить память умерших', 'to honour the memory of the dead'],
    ]
  ),
  schody: page(
    [
      'Stopnie, po których idzie się w górę albo w dół. Tylko w liczbie mnogiej.',
      'Ступеньки, по которым идут вверх или вниз. Только множественное число.',
      'Steps you go up or down. The word is only plural.',
    ],
    [
      ['strome *schody*', 'крутая лестница', 'steep stairs'],
      ['spaść ze *schodów*', 'упасть с лестницы', 'to fall down the stairs'],
      ['iść po *schodach*', 'идти по лестнице', 'to go up or down the stairs'],
      ['spotkać się pod *schodami*', 'встретиться под лестницей', 'to meet under the stairs'],
    ],
    [
      [
        'Na *schodach* pachnie ciastem, więc Szarlotka już wstała.',
        'На лестнице пахнет выпечкой – значит, Шарлотка уже встала.',
        'The stairwell smells of baking, so Szarlotka is up.',
      ],
      [
        'Uważaj, te *schody* są po deszczu bardzo śliskie.',
        'Осторожно, после дождя эти ступеньки очень скользкие.',
        'Careful, these steps are very slippery after rain.',
      ],
      [
        'Myślałem, że to koniec papierów, ale dopiero zaczęły się *schody*.',
        'Я думал, что с бумагами покончено, но тут-то и начались сложности.',
        'I thought the paperwork was over, but that was where the trouble began.',
      ],
    ],
    [
      ['ruchome *schody*', 'эскалатор', 'an escalator'],
      ['zaczynają się *schody*', 'начинаются сложности', 'that’s where it gets tricky'],
    ],
    [
      'Только множественное число: te schody, strome schody. Обычная приставная лестница – drabina.',
      'Always plural: te schody. A ladder is drabina.',
    ]
  ),
  pogląd: page(
    [
      'To, co ktoś myśli o jakiejś sprawie, zwykle od dawna.',
      'То, что человек думает о чём-то, обычно уже давно и твёрдо.',
      'What somebody thinks about a matter, usually a settled opinion.',
    ],
    [
      ['mój *pogląd* na tę sprawę', 'мой взгляд на этот вопрос', 'my view of the matter'],
      ['zmiana *poglądów*', 'смена взглядов', 'a change of views'],
      ['wymiana *poglądów*', 'обмен мнениями', 'an exchange of views'],
      ['zgadzać się z tym *poglądem*', 'соглашаться с этим мнением', 'to agree with that view'],
      ['ludzie o różnych *poglądach*', 'люди разных взглядов', 'people with different views'],
    ],
    [
      [
        'Profesor zmienił *pogląd* na telefony, odkąd telefon przypomina mu o obiedzie.',
        'Профессор изменил мнение о телефонах с тех пор, как телефон напоминает ему про обед.',
        'The professor has changed his view of phones since his phone started reminding him about lunch.',
      ],
      [
        'Każdy ma prawo do własnych *poglądów*.',
        'Каждый имеет право на собственные взгляды.',
        'Everyone has a right to their own views.',
      ],
      [
        'Przy stole doszło do spokojnej wymiany *poglądów* o tym, jak kroić sernik.',
        'За столом состоялся мирный обмен мнениями о том, как резать чизкейк.',
        'There was a calm exchange of views at the table on how to cut a cheesecake.',
      ],
    ],
    [
      ['*pogląd* na świat', 'взгляд на мир', 'an outlook on life'],
      ['mieć inny *pogląd*', 'придерживаться другого мнения', 'to hold a different view'],
    ],
    [
      'Взгляд глазами – wzrok или spojrzenie. Pogląd – только мнение, и дальше na: pogląd na tę sprawę.',
      'A look with the eyes is spojrzenie; pogląd is only an opinion, followed by na.',
    ]
  ),
  wielkość: page(
    [
      'To, jak coś jest duże. Czasem też to, że ktoś jest wielki i wybitny.',
      'Насколько что-то большое. Иногда – величие выдающегося человека.',
      'How big something is. Sometimes also the greatness of a person.',
    ],
    [
      ['ziemniaki różnej *wielkości*', 'картошка разного размера', 'potatoes of different sizes'],
      ['dziura *wielkości* orzecha', 'дырка величиной с орех', 'a hole the size of a nut'],
      [
        'liczy się smak, a nie *wielkość*',
        'важен вкус, а не размер',
        'it’s the taste that counts, not the size',
      ],
      ['zaskoczyć *wielkością*', 'удивить размерами', 'to surprise with its size'],
      ['różne *wielkości* opakowań', 'разные объёмы упаковок', 'different pack sizes'],
    ],
    [
      [
        'Proszę wybrać *wielkość* pizzy: małą, średnią czy dużą?',
        'Выберите размер пиццы: маленькую, среднюю или большую?',
        'Please choose your pizza size: small, medium or large.',
      ],
      [
        'Komar był *wielkości* małego ptaka, przynajmniej o trzeciej w nocy.',
        'Комар был величиной с небольшую птицу, по крайней мере в три часа ночи.',
        'The mosquito was the size of a small bird, at least at three in the morning.',
      ],
      [
        'O *wielkości* tego poety uczy się już w szkole.',
        'О величии этого поэта рассказывают ещё в школе.',
        'Pupils learn about the greatness of this poet at school.',
      ],
    ],
    [
      ['tej samej *wielkości*', 'того же размера', 'of the same size'],
      ['średniej *wielkości*', 'среднего размера', 'medium-sized'],
    ],
    [
      '«Величиной с яблоко» – wielkości jabłka, просто родительный, без предлога „z”.',
      '“The size of an apple” is wielkości jabłka, a plain genitive.',
    ]
  ),
  zeznanie: page(
    [
      'To, co świadek mówi policji albo sądowi. Jest też zeznanie podatkowe.',
      'То, что свидетель рассказывает полиции или суду. А ещё налоговая декларация.',
      'What a witness tells the police or a court. There is also a tax return.',
    ],
    [
      ['złożyć *zeznanie* podatkowe', 'подать налоговую декларацию', 'to file a tax return'],
      ['treść *zeznania*', 'содержание показаний', 'the content of the testimony'],
      ['*zeznania* świadków', 'показания свидетелей', 'witness statements'],
      ['różnice w *zeznaniach*', 'расхождения в показаниях', 'differences between the statements'],
      ['błąd w *zeznaniu*', 'ошибка в декларации', 'a mistake in the return'],
    ],
    [
      [
        '*Zeznanie* podatkowe za zeszły rok składa się do końca kwietnia.',
        'Декларацию за прошлый год подают до конца апреля.',
        'The tax return for last year has to be filed by the end of April.',
      ],
      [
        'Sędzia uważnie wysłuchał *zeznań* wszystkich świadków.',
        'Судья внимательно выслушал показания всех свидетелей.',
        'The judge listened carefully to the testimony of all the witnesses.',
      ],
      [
        'W serialu dwa *zeznania* się nie zgadzają i od razu wiadomo, że będzie drugi odcinek.',
        'В сериале два показания не сходятся, и сразу ясно, что будет вторая серия.',
        'In the series two statements don’t match, and you know at once there will be a second episode.',
      ],
    ],
    [
      [
        'złożyć *zeznanie*',
        'дать показания; подать декларацию',
        'to give evidence; to file a return',
      ],
      ['*zeznanie* podatkowe', 'налоговая декларация', 'a tax return'],
    ]
  ),
  brudny: page(
    [
      'Taki, który trzeba umyć albo wyprać.',
      'Такой, что пора помыть или постирать.',
      'Something that needs washing.',
    ],
    [
      ['*brudne* naczynia', 'грязная посуда', 'dirty dishes'],
      ['*brudna* woda', 'грязная вода', 'dirty water'],
      ['kosz na *brudną* bieliznę', 'корзина для грязного белья', 'a laundry basket'],
      ['masz *brudny* nos', 'у тебя нос в чём-то испачкан', 'you’ve got a smudge on your nose'],
      ['chodzić w *brudnych* butach', 'ходить в грязной обуви', 'to walk around in dirty shoes'],
    ],
    [
      [
        'Teodor nie znosi *brudnych* szklanek na biurku.',
        'Теодор терпеть не может грязные стаканы на столе.',
        'Teodor can’t bear dirty glasses on the desk.',
      ],
      [
        'Ręcznik jest już *brudny*, wrzuć go do pralki.',
        'Полотенце уже грязное, брось его в стиральную машину.',
        'The towel is dirty now, throw it in the washing machine.',
      ],
      [
        'Dzieci wróciły z podwórka tak *brudne*, że najpierw pytaliśmy je o imiona.',
        'Дети вернулись со двора такие грязные, что мы сначала спросили, как их зовут.',
        'The children came in from the yard so dirty that we asked their names first.',
      ],
    ],
    [
      ['*brudne* ręce', 'грязные руки', 'dirty hands'],
      ['*brudna* robota', 'грязная работа', 'dirty work'],
    ]
  ),
  procedura: page(
    [
      'Ustalone kroki, które trzeba zrobić po kolei, zwykle w urzędzie albo w firmie.',
      'Установленные шаги по порядку, обычно в учреждении или фирме.',
      'Set steps to be taken in order, usually at an office or company.',
    ],
    [
      ['długa *procedura*', 'долгая процедура', 'a long procedure'],
      ['zgodnie z *procedurą*', 'по установленному порядку', 'according to procedure'],
      ['uprościć *procedury*', 'упростить процедуры', 'to simplify procedures'],
      ['być w trakcie *procedury*', 'проходить процедуру', 'to be going through a procedure'],
      ['tyle tych *procedur*', 'столько этих процедур', 'so many procedures'],
    ],
    [
      [
        'Pani w okienku wyjaśniła mi całą *procedurę* od początku.',
        'Женщина в окошке объяснила мне весь порядок с самого начала.',
        'The woman at the counter explained the whole procedure to me from the start.',
      ],
      [
        '*Procedura* reklamacji zajmuje do dwóch tygodni.',
        'Рассмотрение претензии занимает до двух недель.',
        'The complaints procedure takes up to two weeks.',
      ],
      [
        'Teodor ma w domu *procedurę* podlewania kwiatów, na dwie strony.',
        'У Теодора дома есть регламент полива цветов на двух страницах.',
        'Teodor has a two-page procedure at home for watering the plants.',
      ],
    ],
    [
      ['*procedura* odwoławcza', 'порядок обжалования', 'an appeals procedure'],
      ['standardowa *procedura*', 'стандартная процедура', 'standard procedure'],
    ],
    [
      'Медицинская «процедура» (укол, перевязка) – это zabieg. Procedura – порядок оформления.',
      'A medical treatment is zabieg; procedura is the way things are officially done.',
    ]
  ),
  świętować: page(
    [
      'Radośnie obchodzić święto albo coś ważnego.',
      'Радостно отмечать праздник или важное событие.',
      'To mark a happy occasion or a holiday.',
    ],
    [
      ['*świętować* sukces', 'отмечать успех', 'to celebrate a success'],
      ['*świętujemy* rocznicę', 'мы отмечаем годовщину', 'we are celebrating an anniversary'],
      ['kto dziś *świętuje*?', 'у кого сегодня праздник?', 'who’s celebrating today?'],
      ['*świętowali* do rana', 'они праздновали до утра', 'they celebrated till morning'],
      ['nie ma czego *świętować*', 'праздновать нечего', 'there is nothing to celebrate'],
    ],
    [
      [
        'W sobotę *świętujemy* nową pracę Karoliny, przynieś coś słodkiego.',
        'В субботу отмечаем новую работу Каролины, принеси чего-нибудь сладкого.',
        'On Saturday we’re celebrating Karolina’s new job, so bring something sweet.',
      ],
      [
        'Niektórzy *świętują* imieniny bardziej niż urodziny.',
        'Некоторые отмечают именины пышнее, чем день рождения.',
        'Some people make more of their name day than of their birthday.',
      ],
      [
        'Kibice *świętowali* wygraną tak, że rano nikt nie mógł mówić.',
        'Болельщики так праздновали победу, что утром никто не мог говорить.',
        'The fans celebrated the win so hard that by morning none of them could speak.',
      ],
    ],
    [
      ['*świętować* urodziny', 'праздновать день рождения', 'to celebrate a birthday'],
      ['hucznie *świętować*', 'шумно праздновать', 'to celebrate in style'],
    ]
  ),
  prędko: page(
    [
      'To samo co „szybko”. Razem z „nie” często znaczy „jeszcze długo nie”.',
      'То же, что «быстро». С «не» часто значит «нескоро».',
      'The same as quickly. With nie it often means not any time soon.',
    ],
    [
      ['chodź *prędko*', 'иди скорее', 'come quickly'],
      ['*prędko* się nie zobaczymy', 'увидимся нескоро', 'we won’t meet for a long while'],
      ['*prędko* mu się to znudzi', 'ему это быстро надоест', 'he’ll soon get bored of it'],
      ['lato *prędko* minęło', 'лето быстро прошло', 'summer went by quickly'],
    ],
    [
      [
        'Takich pierogów jak u babci *prędko* nie zapomnę.',
        'Бабушкиных вареников я ещё долго не забуду.',
        'I won’t forget Grandma’s dumplings in a hurry.',
      ],
      [
        'Dzieci *prędko* się nauczyły, gdzie stoi słoik z ciastkami.',
        'Дети быстро усвоили, где стоит банка с печеньем.',
        'The children soon learnt where the biscuit jar is.',
      ],
      [
        'Proszę *prędko* zamknąć okno, bo pada na dokumenty.',
        'Закройте скорее окно, дождь заливает документы.',
        'Please shut the window quickly, the rain is getting on the documents.',
      ],
    ],
    [
      ['nie tak *prędko*', 'не так быстро', 'not so fast'],
      ['*prędko* wrócić', 'скоро вернуться', 'to be back soon'],
    ]
  ),
  dar: page(
    [
      'Coś, co ktoś dostaje za darmo, często talent od urodzenia.',
      'То, что дано просто так, чаще всего врождённый талант.',
      'Something given freely, often a talent one is born with.',
    ],
    [
      ['*dar* od losu', 'подарок судьбы', 'a godsend'],
      ['nie mam tego *daru*', 'у меня нет такого дара', 'I don’t have that gift'],
      ['przyjąć coś w *darze*', 'принять что-то в дар', 'to accept something as a gift'],
      [
        'zbierać *dary* dla schroniska',
        'собирать пожертвования для приюта',
        'to collect donations for a shelter',
      ],
      ['dziękować za *dary*', 'благодарить за пожертвования', 'to give thanks for the donations'],
    ],
    [
      [
        'Dzejson ma *dar* słuchania, dlatego klienci siedzą u niego jeszcze długo po strzyżeniu.',
        'У Джейсона дар слушать, поэтому клиенты сидят у него ещё долго после стрижки.',
        'Dzejson has a gift for listening, so his customers stay long after their haircut is done.',
      ],
      [
        'Muzeum dostało ten obraz w *darze* od rodziny malarza.',
        'Музей получил эту картину в дар от семьи художника.',
        'The museum received this painting as a gift from the painter’s family.',
      ],
      [
        'Przed szkołą zbieramy *dary* dla ludzi po powodzi.',
        'У школы мы собираем вещи для пострадавших от наводнения.',
        'Outside the school we are collecting things for people hit by the flood.',
      ],
    ],
    [
      ['mieć *dar* przekonywania', 'уметь убеждать', 'to have a gift of persuasion'],
      ['*dar* przekonywania', 'дар убеждения', 'the gift of persuasion'],
    ],
    [
      'Обычный подарок на праздник – prezent. Dar – торжественнее: талант или пожертвование.',
      'A birthday present is prezent; dar is more solemn, a talent or a donation.',
    ]
  ),
  cenny: page(
    [
      'Wart dużo pieniędzy albo bardzo ważny dla kogoś.',
      'Дорогой по деньгам или очень важный для человека.',
      'Worth a lot of money or very important to somebody.',
    ],
    [
      ['*cenny* czas', 'драгоценное время', 'precious time'],
      ['*cenna* rada', 'ценный совет', 'a valuable piece of advice'],
      ['*cenne* przedmioty', 'ценные вещи', 'valuables'],
      [
        'dzięki za *cenne* uwagi',
        'спасибо за ценные замечания',
        'thanks for your helpful comments',
      ],
      ['nie mam nic *cennego*', 'у меня нет ничего ценного', 'I have nothing valuable'],
    ],
    [
      [
        '*Cenne* rzeczy proszę zostawić w recepcji.',
        'Ценные вещи сдайте, пожалуйста, на стойку регистрации.',
        'Please leave your valuables at reception.',
      ],
      [
        'Profesor traci *cenny* czas na szukanie kluczy, które trzyma w ręce.',
        'Профессор тратит драгоценное время на поиски ключей, которые держит в руке.',
        'The professor is wasting precious time looking for the keys he is holding.',
      ],
      [
        'To była dla mnie bardzo *cenna* lekcja: nie pastować podłogi przed gośćmi.',
        'Это был очень ценный урок: не натирать полы перед приходом гостей.',
        'It was a very valuable lesson for me: never polish the floor before guests arrive.',
      ],
    ],
    [
      ['*cenna* wskazówka', 'ценная подсказка', 'a useful tip'],
      ['*cenne* doświadczenie', 'ценный опыт', 'valuable experience'],
    ]
  ),
  krzesło: page(
    [
      'Mebel z oparciem do siedzenia dla jednej osoby.',
      'Мебель со спинкой, на которой сидит один человек.',
      'A seat with a back for one person.',
    ],
    [
      ['usiąść na *krześle*', 'сесть на стул', 'to sit down on a chair'],
      ['odsunąć *krzesło*', 'отодвинуть стул', 'to pull out a chair'],
      ['brakuje jednego *krzesła*', 'не хватает одного стула', 'we’re one chair short'],
      ['pod *krzesłem*', 'под стулом', 'under the chair'],
      ['komplet *krzeseł*', 'комплект стульев', 'a set of chairs'],
    ],
    [
      ['Czy to *krzesło* jest wolne?', 'Этот стул свободен?', 'Is this chair free?'],
      [
        'Pan Rudek śpi na *krześle* wyprostowany jak struna i twierdzi, że myśli.',
        'Рудек спит на стуле, прямой как струна, и уверяет, что думает.',
        'Rudek sleeps on a chair bolt upright and claims he is thinking.',
      ],
      [
        'Teodor przykręcił nogę i *krzesło* wreszcie się nie kiwa.',
        'Теодор привинтил ножку, и стул наконец не шатается.',
        'Teodor has screwed the leg back on and the chair no longer wobbles.',
      ],
    ],
    [
      ['wygodne *krzesło*', 'удобный стул', 'a comfortable chair'],
      ['*krzesło* biurowe', 'офисный стул', 'an office chair'],
    ],
    [
      'Стул – krzesło, а stół – это уже стол. Кресло – fotel.',
      'Stół is a table, not a chair, and an armchair is fotel.',
    ]
  ),
  legenda: page(
    [
      'Stara opowieść, w której prawda miesza się z bajką. Także objaśnienia pod mapą.',
      'Старинное предание, где правда смешана с вымыслом. А ещё пояснения к карте.',
      'An old story mixing truth and invention. Also the key to a map.',
    ],
    [
      ['stara *legenda*', 'старинная легенда', 'an old legend'],
      ['opowiadać *legendę*', 'рассказывать легенду', 'to tell a legend'],
      ['bohater *legend*', 'герой легенд', 'a hero of legends'],
      [
        'o jego spóźnieniach krążą *legendy*',
        'о его опозданиях ходят легенды',
        'his lateness is legendary',
      ],
      ['sprawdź w *legendzie* mapy', 'посмотри в условных обозначениях', 'check the map key'],
    ],
    [
      [
        'Przewodnik opowiedział nam *legendę* o rycerzach śpiących w Tatrach.',
        'Экскурсовод рассказал нам легенду о рыцарях, спящих в Татрах.',
        'The guide told us the legend of the knights asleep in the Tatra mountains.',
      ],
      [
        'O sernikach Szarlotki krążą w okolicy *legendy*.',
        'О чизкейках Шарлотки в округе ходят легенды.',
        'Szarlotka’s cheesecakes are a local legend.',
      ],
      [
        'W *legendzie* pod mapą niebieska linia oznacza rzekę, a nie nasz szlak.',
        'В условных обозначениях синяя линия значит реку, а не наш маршрут.',
        'In the map key the blue line stands for a river, not our trail.',
      ],
    ],
    [
      ['żywa *legenda*', 'живая легенда', 'a living legend'],
      ['według *legendy*', 'согласно легенде', 'according to legend'],
    ]
  ),
  dowodzić: page(
    [
      'Pokazywać, że coś jest prawdą. Albo kierować ludźmi jako dowódca.',
      'Показывать, что это правда. Или руководить людьми как командир.',
      'To show that something is true. Or to lead people as their commander.',
    ],
    [
      [
        'to *dowodzi*, że miałam rację',
        'это доказывает, что я была права',
        'that proves I was right',
      ],
      ['badania *dowodzą*', 'исследования доказывают', 'studies show'],
      [
        '*dowodził* całą akcją',
        'он руководил всей операцией',
        'he was in charge of the whole operation',
      ],
      ['kto tu *dowodzi*?', 'кто тут командует?', 'who’s in charge here?'],
      ['*dowodziła* drużyną', 'она командовала отрядом', 'she led the team'],
    ],
    [
      [
        'Brak śladów na dachu *dowodzi*, że Mikołaj wszedł drzwiami.',
        'Отсутствие следов на крыше доказывает, что Дед Мороз вошёл через дверь.',
        'The lack of footprints on the roof proves that Santa came in through the door.',
      ],
      [
        'W kuchni *dowodzi* babcia i nikt nie dyskutuje.',
        'На кухне командует бабушка, и никто не спорит.',
        'Grandma is in command in the kitchen, and nobody argues.',
      ],
      [
        'Generał *dowodził* armią przez dwa lata wojny.',
        'Генерал командовал армией два года войны.',
        'The general commanded the army for two years of the war.',
      ],
    ],
    [
      ['*dowodzić* swojej niewinności', 'доказывать свою невиновность', 'to prove one’s innocence'],
      ['*dowodzić* oddziałem', 'командовать отрядом', 'to command a unit'],
    ],
    [
      'Два управления: «доказывать» – родительный (dowodzić prawdy), «командовать» – творительный (dowodzić armią).',
      'Genitive when it means prove, instrumental when it means command.',
    ]
  ),
  osiągnięcie: page(
    [
      'Coś trudnego, co ci się udało i z czego możesz być dumny.',
      'Что-то трудное, что удалось и чем можно гордиться.',
      'Something difficult you have managed and can be proud of.',
    ],
    [
      ['wielkie *osiągnięcie*', 'большое достижение', 'a great achievement'],
      [
        'gratuluję *osiągnięcia*',
        'поздравляю с достижением',
        'congratulations on your achievement',
      ],
      ['*osiągnięcia* nauki', 'достижения науки', 'the achievements of science'],
      ['lista *osiągnięć*', 'список достижений', 'a list of achievements'],
      ['chwalić się *osiągnięciami*', 'хвастаться достижениями', 'to boast of one’s achievements'],
    ],
    [
      [
        'W życiorysie warto wpisać najważniejsze *osiągnięcia* z poprzedniej pracy.',
        'В резюме стоит указать главные достижения с прошлой работы.',
        'It’s worth listing your main achievements from your last job on your CV.',
      ],
      [
        'Dla pana Rudka przejście dwóch pięter bez windy to duże *osiągnięcie*.',
        'Для Рудека подняться на два этажа без лифта – большое достижение.',
        'For Rudek, two floors without the lift is quite an achievement.',
      ],
      [
        'Profesor mówi o swoich *osiągnięciach* skromnie, ale długo.',
        'Профессор говорит о своих достижениях скромно, но долго.',
        'The professor speaks of his achievements modestly, but at length.',
      ],
    ],
    [
      ['szczytowe *osiągnięcie*', 'вершина достижений', 'a crowning achievement'],
      ['życiowe *osiągnięcie*', 'достижение всей жизни', 'the achievement of a lifetime'],
    ]
  ),
  kosmiczny: page(
    [
      'Związany z kosmosem. Potocznie: ogromny, niewiarygodny.',
      'Связанный с космосом. В разговоре – огромный, невероятный.',
      'To do with space. Informally: enormous, unbelievable.',
    ],
    [
      ['stacja *kosmiczna*', 'космическая станция', 'a space station'],
      ['*kosmiczne* ceny', 'заоблачные цены', 'sky-high prices'],
      [
        'lot w przestrzeń *kosmiczną*',
        'полёт в космическое пространство',
        'a flight into outer space',
      ],
      ['z *kosmiczną* prędkością', 'с космической скоростью', 'at lightning speed'],
    ],
    [
      [
        'Dzieci zbudowały statek *kosmiczny* z pudła po lodówce.',
        'Дети построили космический корабль из коробки от холодильника.',
        'The children built a spaceship out of a fridge box.',
      ],
      [
        'Ceny mieszkań w centrum są teraz *kosmiczne*.',
        'Цены на квартиры в центре сейчас заоблачные.',
        'Flat prices in the centre are sky-high at the moment.',
      ],
      [
        'Teodor je śniadanie z *kosmiczną* prędkością, a potem pół godziny układa talerze.',
        'Теодор завтракает с космической скоростью, а потом полчаса расставляет тарелки.',
        'Teodor eats breakfast at lightning speed and then spends half an hour arranging plates.',
      ],
    ],
    [
      ['*kosmiczna* cena', 'бешеная цена', 'an astronomical price'],
      ['statek *kosmiczny*', 'космический корабль', 'a spacecraft'],
    ]
  ),
  nawzajem: page(
    [
      'Odpowiedź na życzenia: tobie też. Albo jeden drugiemu i na odwrót.',
      'Ответ на пожелание: и вам того же. Или друг другу.',
      'The reply to a good wish: the same to you. Or one another.',
    ],
    [
      ['dziękuję, *nawzajem*', 'спасибо, и вас тоже', 'thanks, you too'],
      ['pomagamy sobie *nawzajem*', 'мы помогаем друг другу', 'we help each other'],
      ['szanować się *nawzajem*', 'уважать друг друга', 'to respect one another'],
      ['przeszkadzają sobie *nawzajem*', 'они мешают друг другу', 'they get in each other’s way'],
      ['i panu *nawzajem*', 'и вам того же', 'and the same to you, sir'],
    ],
    [
      [
        '– Wesołych świąt! – *Nawzajem*, i dużo pierogów!',
        '– С праздником! – И вас также, и побольше вареников!',
        '“Happy holidays!” “And to you, and lots of dumplings!”',
      ],
      [
        'Teodor i Dzejson uczą się od siebie *nawzajem*: jeden porządku, drugi fryzur.',
        'Теодор и Джейсон учатся друг у друга: один порядку, другой причёскам.',
        'Teodor and Dzejson learn from each other: one tidiness, the other hairstyles.',
      ],
      [
        'Na klatce sąsiedzi przypominają sobie *nawzajem* o wywozie śmieci.',
        'В подъезде соседи напоминают друг другу о вывозе мусора.',
        'On the staircase the neighbours remind each other about bin day.',
      ],
    ],
    [
      ['sobie *nawzajem*', 'друг другу', 'to each other'],
      ['siebie *nawzajem*', 'друг друга', 'one another'],
    ],
    [
      'Это ответ на пожелание: Miłego dnia! – Nawzajem! А на простое «спасибо» отвечают proszę или nie ma za co.',
      'It answers a good wish: Miłego dnia! – Nawzajem! After a plain thank you say proszę or nie ma za co.',
    ]
  ),
  kartka: page(
    [
      'Kawałek papieru. Także pocztówka z życzeniami.',
      'Листок бумаги. А ещё открытка с поздравлением.',
      'A piece of paper. Also a greetings card.',
    ],
    [
      ['pusta *kartka*', 'чистый листок', 'a blank sheet'],
      [
        'wyrwać *kartkę* z zeszytu',
        'вырвать лист из тетради',
        'to tear a page out of an exercise book',
      ],
      ['wysłać *kartkę* z wakacji', 'послать открытку из отпуска', 'to send a holiday postcard'],
      [
        'pisać coś na *kartkach*',
        'писать что-то на листочках',
        'to write things on slips of paper',
      ],
      ['brakuje dwóch *kartek*', 'не хватает двух листов', 'two pages are missing'],
    ],
    [
      [
        'Na drzwiach windy wisi *kartka*: „Awaria”, a pod spodem ktoś dopisał: „znowu”.',
        'На двери лифта висит листок «Не работает», а внизу кто-то приписал: «опять».',
        'There is a note on the lift door saying “Out of order”, and underneath somebody has added “again”.',
      ],
      [
        'Babcia do dziś wysyła *kartki* na święta i czeka na odpowiedź.',
        'Бабушка до сих пор шлёт открытки к праздникам и ждёт ответа.',
        'Grandma still sends holiday cards and waits for a reply.',
      ],
      [
        'Proszę podpisać każdą *kartkę* w prawym dolnym rogu.',
        'Подпишите, пожалуйста, каждый лист в правом нижнем углу.',
        'Please sign every page in the bottom right corner.',
      ],
    ],
    [
      ['żółta *kartka*', 'жёлтая карточка', 'a yellow card'],
      ['*kartka* świąteczna', 'праздничная открытка', 'a holiday card'],
    ]
  ),
  historyczny: page(
    [
      'Związany z historią albo tak ważny, że przejdzie do historii.',
      'Связанный с историей или такой важный, что в неё войдёт.',
      'To do with history, or important enough to go down in it.',
    ],
    [
      ['film *historyczny*', 'исторический фильм', 'a historical film'],
      ['*historyczna* chwila', 'исторический момент', 'a historic moment'],
      ['*historyczne* centrum miasta', 'исторический центр города', 'the historic town centre'],
      [
        'interesować się książkami *historycznymi*',
        'увлекаться историческими книгами',
        'to be keen on history books',
      ],
      ['postać *historyczna*', 'историческая личность', 'a historical figure'],
    ],
    [
      [
        'Zwiedzaliśmy *historyczną* część miasta i szukaliśmy lodów.',
        'Мы осматривали историческую часть города и искали мороженое.',
        'We toured the historic part of town looking for ice cream.',
      ],
      [
        'Profesor nie ogląda filmów *historycznych*, bo przez cały seans poprawia daty.',
        'Профессор не смотрит исторические фильмы: весь сеанс он поправляет даты.',
        'The professor doesn’t watch historical films, as he spends the whole showing correcting dates.',
      ],
      [
        'Wygraliśmy pierwszy mecz od dwóch lat, to wynik *historyczny*.',
        'Мы выиграли первый матч за два года, это исторический результат.',
        'We have won our first match in two years, a historic result.',
      ],
    ],
    [
      ['wydarzenie *historyczne*', 'историческое событие', 'a historical event'],
      ['*historyczny* moment', 'исторический момент', 'a historic moment'],
    ]
  ),
  wiosna: page(
    [
      'Pora roku po zimie, kiedy wszystko zaczyna rosnąć.',
      'Время года после зимы, когда всё начинает расти.',
      'The season after winter, when everything starts to grow.',
    ],
    [
      ['przyszła *wiosna*', 'пришла весна', 'spring has come'],
      ['pierwszy dzień *wiosny*', 'первый день весны', 'the first day of spring'],
      ['*wiosną* sadzimy kwiaty', 'весной мы сажаем цветы', 'we plant flowers in spring'],
      ['czekać na *wiosnę*', 'ждать весны', 'to wait for spring'],
      ['myśleć o *wiośnie*', 'думать о весне', 'to think about spring'],
    ],
    [
      [
        '*Wiosną* park pachnie bzem i mokrym psem.',
        'Весной в парке пахнет сиренью и мокрой собакой.',
        'In spring the park smells of lilac and wet dog.',
      ],
      [
        'Remont planujemy na *wiosnę*, o ile do tego czasu wybierzemy farbę.',
        'Ремонт намечен на весну, если мы к тому времени выберем краску.',
        'We’re planning the renovation for spring, provided we’ve chosen a paint by then.',
      ],
      [
        'W tym roku *wiosna* przyszła w kwietniu i trwała chyba tydzień.',
        'В этом году весна пришла в апреле и длилась, кажется, неделю.',
        'This year spring came in April and lasted about a week.',
      ],
    ],
    [
      ['wczesna *wiosna*', 'ранняя весна', 'early spring'],
      ['na *wiosnę*', 'весной, к весне', 'in the spring'],
    ],
    [
      '«Весной» – wiosną или na wiosnę, без „w”.',
      '“In spring” is wiosną or na wiosnę, never with w.',
    ]
  ),
  oświadczenie: page(
    [
      'Oficjalne słowa albo pismo, w którym ktoś stwierdza, że jest tak a tak.',
      'То, что кто-то официально сообщает или подтверждает письменно.',
      'Something officially said or written to state that such and such is the case.',
    ],
    [
      ['*oświadczenie* o dochodach', 'декларация о доходах', 'a declaration of income'],
      ['złożyć *oświadczenie*', 'сделать заявление', 'to make a statement'],
      ['podpis pod *oświadczeniem*', 'подпись под заявлением', 'a signature on a declaration'],
      ['wzór *oświadczenia*', 'образец заявления', 'a sample declaration'],
      ['napisać w *oświadczeniu*', 'написать в заявлении', 'to write in the declaration'],
    ],
    [
      [
        'Po stłuczce spisaliśmy *oświadczenie* i wymieniliśmy numery telefonów.',
        'После мелкой аварии мы составили европротокол и обменялись телефонами.',
        'After the bump we wrote a joint statement and exchanged phone numbers.',
      ],
      [
        'Do wniosku trzeba dołączyć *oświadczenie*, że wszystkie dane są prawdziwe.',
        'К заявлению нужно приложить подтверждение, что все данные верны.',
        'You have to attach a declaration that all the details are true.',
      ],
      [
        'Pan Rudek wydał *oświadczenie* na klatce: po dwudziestej drugiej śpi.',
        'Рудек сделал заявление в подъезде: после десяти вечера он спит.',
        'Rudek has issued a statement on the staircase: after ten at night he is asleep.',
      ],
    ],
    [
      ['wydać *oświadczenie*', 'выступить с заявлением', 'to issue a statement'],
      ['pisemne *oświadczenie*', 'письменное заявление', 'a written statement'],
    ],
    [
      '«Заявление» с просьбой в учреждение – wniosek или podanie. Oświadczenie – то, что ты утверждаешь.',
      'An application is wniosek or podanie; oświadczenie is something you declare.',
    ]
  ),
  koleżanka: page(
    [
      'Kobieta, którą znasz z pracy albo ze szkoły i zwykle lubisz, ale to nie musi być wielka przyjaźń.',
      'Женщина, с которой вы вместе работаете, учитесь или просто знакомы. Ещё не подруга на всю жизнь.',
      'A woman you know from work or school or get on with, not necessarily a close friend.',
    ],
    [
      ['*koleżanka* z klasy', 'одноклассница', 'a girl from my class'],
      ['urodziny *koleżanki*', 'день рождения знакомой', 'a friend’s birthday'],
      ['zaprosić *koleżankę*', 'пригласить подругу', 'to invite a friend over'],
      [
        'iść do kina z *koleżankami*',
        'идти в кино с подругами',
        'to go to the cinema with friends',
      ],
      ['powiedzieć *koleżance*', 'сказать коллеге', 'to tell a colleague'],
    ],
    [
      [
        'Bociana dzwoni do *koleżanki* na chwilę, a kończą, kiedy zupa wystygnie.',
        'Бочана звонит подруге на минутку, а заканчивают они, когда суп уже остыл.',
        'Bociana rings a friend for a minute, and they finish when the soup has gone cold.',
      ],
      [
        '*Koleżanka* mnie zastąpi, bo w piątek mam wizytę u lekarza.',
        'Коллега меня заменит, потому что в пятницу у меня приём у врача.',
        'A colleague will cover for me because I have a doctor’s appointment on Friday.',
      ],
      [
        'To nie jest moja przyjaciółka, tylko *koleżanka* z kursu.',
        'Это не моя близкая подруга, а просто знакомая с курсов.',
        'She isn’t a close friend, just someone from my course.',
      ],
    ],
    [
      ['*koleżanka* po fachu', 'коллега по профессии', 'a fellow professional'],
      ['stara *koleżanka*', 'давняя знакомая', 'an old friend'],
    ],
    [
      'Близкая подруга – przyjaciółka. Koleżanka ближе к «знакомой» или «коллеге».',
      'A close friend is przyjaciółka; koleżanka is more of a mate or colleague.',
    ]
  ),
  chleb: page(
    [
      'Podstawowe pieczywo z mąki, które kroi się w kromki.',
      'Основная выпечка из муки, которую режут на куски.',
      'The basic baked food made of flour, cut into slices.',
    ],
    [
      ['kromka *chleba*', 'ломоть хлеба', 'a slice of bread'],
      ['ciemny *chleb*', 'чёрный хлеб', 'dark bread'],
      [
        'sklep pachnie świeżym *chlebem*',
        'в магазине пахнет свежим хлебом',
        'the shop smells of fresh bread',
      ],
      ['masło na *chlebie*', 'масло на хлебе', 'butter on bread'],
      ['poproszę dwa *chleby*', 'две буханки хлеба, пожалуйста', 'two loaves of bread, please'],
    ],
    [
      [
        'Kup *chleb*, a jeśli będą jajka, to weź dziesięć.',
        'Купи хлеба, а если будут яйца, возьми десяток.',
        'Get a loaf, and if they have eggs, take ten.',
      ],
      [
        'Szarlotka piecze *chleb* w soboty i cała klatka nagle ją odwiedza.',
        'Шарлотка по субботам печёт хлеб, и весь подъезд вдруг заходит в гости.',
        'Szarlotka bakes bread on Saturdays, and the whole staircase suddenly drops in.',
      ],
      [
        'Czy ten *chleb* można pokroić?',
        'Этот хлеб можно нарезать?',
        'Could you slice this loaf, please?',
      ],
    ],
    [
      ['*chleb* z masłem', 'хлеб с маслом', 'bread and butter'],
      [
        'to dla mnie *chleb* powszedni',
        'для меня это обычное дело',
        'it’s all in a day’s work for me',
      ],
    ],
    [
      '«Купи хлеба» – по-польски обычно kup chleb. А chleba услышишь после отрицания и слов количества.',
      'As an object it is usually kup chleb; chleba follows a negative or a quantity.',
    ]
  ),
  dzieje: page(
    [
      'To, co się działo przez długi czas: historia kraju, miasta albo rodziny. Tylko liczba mnoga.',
      'То, что происходило долгое время: история страны, города, семьи. Только множественное число.',
      'What happened over a long time: the history of a country, town or family. Plural only.',
    ],
    [
      ['*dzieje* Polski', 'история Польши', 'the history of Poland'],
      [
        'książka o *dziejach* miasta',
        'книга по истории города',
        'a book on the history of the town',
      ],
      ['od początku *dziejów*', 'с начала времён', 'since the dawn of time'],
      [
        'interesować się *dziejami* rodziny',
        'интересоваться историей семьи',
        'to be interested in family history',
      ],
      ['na przestrzeni *dziejów*', 'на протяжении истории', 'throughout history'],
    ],
    [
      [
        'Profesor napisał o *dziejach* uniwersytetu książkę, której sam nie może unieść.',
        'Профессор написал об истории университета книгу, которую сам не может поднять.',
        'The professor has written a book on the history of the university that he can’t lift himself.',
      ],
      [
        'W muzeum można poznać *dzieje* naszej okolicy.',
        'В музее можно узнать историю наших мест.',
        'At the museum you can learn the history of our area.',
      ],
      [
        'To był najdłuższy korek w *dziejach* naszego osiedla: aż trzy samochody.',
        'Это была самая длинная пробка в истории нашего района: целых три машины.',
        'It was the longest traffic jam in the history of our estate: three whole cars.',
      ],
    ],
    [
      ['stare *dzieje*', 'дело прошлое', 'that’s ancient history'],
      ['w *dziejach* świata', 'в мировой истории', 'in world history'],
    ],
    [
      'Только множественное число: te dzieje były ciekawe. «Что здесь происходит?» – co tu się dzieje, это уже глагол.',
      'As a noun it is plural only; co się dzieje is the verb “what’s going on”.',
    ]
  ),
  perspektywa: page(
    [
      'To, co może być w przyszłości, albo to, skąd na coś patrzysz.',
      'То, что ждёт впереди, или то, с какой стороны на это смотришь.',
      'What may lie ahead, or the point from which you look at something.',
    ],
    [
      ['dobre *perspektywy*', 'хорошие перспективы', 'good prospects'],
      ['z mojej *perspektywy*', 'с моей точки зрения', 'from my point of view'],
      ['praca z *perspektywami*', 'работа с перспективой', 'a job with prospects'],
      [
        'cieszyć się *perspektywą* urlopu',
        'радоваться предстоящему отпуску',
        'to look forward to the prospect of a holiday',
      ],
      ['brak *perspektyw*', 'отсутствие перспектив', 'a lack of prospects'],
    ],
    [
      [
        'Z *perspektywy* kota sobota jest dniem odkurzacza, czyli najgorszym.',
        'С точки зрения кота суббота – день пылесоса, то есть худший.',
        'From the cat’s point of view Saturday is hoover day, that is, the worst.',
      ],
      [
        'W tej firmie mam dobre *perspektywy* na awans.',
        'В этой фирме у меня хорошие шансы на повышение.',
        'I have good prospects of promotion at this company.',
      ],
      [
        '*Perspektywa* darmowej pizzy sprawiła, że na zebranie przyszli wszyscy.',
        'Перспектива бесплатной пиццы привела на собрание всех.',
        'The prospect of free pizza brought everyone to the meeting.',
      ],
    ],
    [
      ['z *perspektywy* czasu', 'по прошествии времени', 'with hindsight'],
      ['*perspektywy* na przyszłość', 'виды на будущее', 'prospects for the future'],
    ]
  ),
  łza: page(
    [
      'Kropla, która leci z oka, gdy ktoś płacze.',
      'Капля из глаза, когда человек плачет.',
      'A drop that falls from the eye when somebody cries.',
    ],
    [
      ['otrzeć *łzę*', 'смахнуть слезу', 'to wipe away a tear'],
      ['morze *łez*', 'море слёз', 'a sea of tears'],
      ['śmiać się do *łez*', 'смеяться до слёз', 'to laugh till you cry'],
      ['zalać się *łzami*', 'залиться слезами', 'to burst into tears'],
      ['śmiać się przez *łzy*', 'смеяться сквозь слёзы', 'to laugh through one’s tears'],
    ],
    [
      [
        'Śmialiśmy się do *łez*, kiedy tata próbował złożyć namiot.',
        'Мы смеялись до слёз, когда папа пытался сложить палатку.',
        'We laughed till we cried as Dad tried to fold up the tent.',
      ],
      [
        'Na końcu filmu poleciała mi jedna *łza*, góra dwie.',
        'В конце фильма у меня скатилась одна слеза, от силы две.',
        'At the end of the film I shed one tear, two at most.',
      ],
      [
        'Dziecko otarło *łzy*, gdy tylko zobaczyło lody.',
        'Ребёнок вытер слёзы, как только увидел мороженое.',
        'The child dried its tears as soon as it saw the ice cream.',
      ],
    ],
    [
      ['*łzy* w oczach', 'слёзы на глазах', 'tears in one’s eyes'],
      ['*łzy* szczęścia', 'слёзы счастья', 'tears of joy'],
    ]
  ),
  rezultat: page(
    [
      'To, co wyszło z pracy albo z prób.',
      'То, что получилось после работы или попыток.',
      'What comes out of work or attempts.',
    ],
    [
      ['dobry *rezultat*', 'хороший результат', 'a good result'],
      ['bez *rezultatu*', 'безрезультатно', 'with no result'],
      ['w *rezultacie*', 'в итоге', 'as a result'],
      ['czekać na *rezultaty*', 'ждать результатов', 'to wait for the results'],
      ['zachwycony *rezultatem*', 'в восторге от результата', 'delighted with the result'],
    ],
    [
      [
        'Szukaliśmy pilota pół godziny, w *rezultacie* obejrzeliśmy prognozę na telefonie.',
        'Мы полчаса искали пульт и в итоге посмотрели прогноз на телефоне.',
        'We searched for the remote for half an hour and ended up watching the forecast on a phone.',
      ],
      [
        'Ćwiczę codziennie i pierwsze *rezultaty* już widać.',
        'Я занимаюсь каждый день, и первые результаты уже видны.',
        'I practise every day and the first results are already showing.',
      ],
      [
        'Dzwoniłam do urzędu trzy razy, bez *rezultatu*.',
        'Я трижды звонила в учреждение, всё без толку.',
        'I phoned the office three times, with no result.',
      ],
    ],
    [
      ['*rezultat* pracy', 'результат работы', 'the result of the work'],
      ['przynieść *rezultaty*', 'дать результаты', 'to bring results'],
    ]
  ),
  okręt: page(
    [
      'Duży statek, zwykle wojskowy.',
      'Большое судно, обычно военное.',
      'A large ship, usually a naval one.',
    ],
    [
      ['*okręt* wojenny', 'военный корабль', 'a warship'],
      ['pokład *okrętu*', 'палуба корабля', 'the deck of a ship'],
      ['służyć na *okręcie*', 'служить на корабле', 'to serve on a ship'],
      ['*okręty* w porcie', 'корабли в порту', 'ships in harbour'],
      ['załogi *okrętów*', 'экипажи кораблей', 'ships’ crews'],
    ],
    [
      [
        'W Gdyni można zwiedzić stary *okręt*, który dziś jest muzeum.',
        'В Гдыне можно осмотреть старый военный корабль, ставший музеем.',
        'In Gdynia you can visit an old warship which is now a museum.',
      ],
      [
        'Dziadek służył na *okręcie* i do dziś śpi przy otwartym oknie.',
        'Дедушка служил на корабле и до сих пор спит с открытым окном.',
        'Grandad served on a ship and still sleeps with the window open.',
      ],
      [
        '*Okręt* podwodny wraca do portu w przyszłym tygodniu.',
        'Подводная лодка возвращается в порт на следующей неделе.',
        'The submarine returns to port next week.',
      ],
    ],
    [
      ['*okręt* podwodny', 'подводная лодка', 'a submarine'],
      ['*okręt* flagowy', 'флагман', 'a flagship'],
    ],
    [
      'Пассажирский или торговый корабль – statek. Okręt – в первую очередь военный.',
      'A passenger or cargo ship is statek; okręt is mainly naval.',
    ]
  ),
  odciąć: page(
    [
      'Oddzielić coś nożem albo przerwać dostęp do prądu, wody czy świata.',
      'Отделить ножом или лишить доступа к свету, воде, внешнему миру.',
      'To separate with a blade, or to stop the supply of power or water.',
    ],
    [
      ['*odciąć* kawałek', 'отрезать кусок', 'to cut off a piece'],
      ['*odetnij* ten sznurek', 'отрежь эту верёвочку', 'cut that string off'],
      ['*odcięli* nam wodę', 'нам отключили воду', 'they’ve cut off our water'],
      ['śnieg *odciął* wieś od świata', 'снег отрезал деревню от мира', 'snow cut the village off'],
      ['*odetnę* tylko brzegi', 'я срежу только края', 'I’ll only trim the edges'],
    ],
    [
      [
        '*Odetnij* nożyczkami róg torebki i wsyp budyń do mleka.',
        'Отрежь ножницами уголок пакетика и всыпь пудинг в молоко.',
        'Snip off the corner of the packet and pour the pudding powder into the milk.',
      ],
      [
        'Na czas naprawy *odetną* gaz w całym bloku.',
        'На время ремонта отключат газ во всём доме.',
        'The gas will be cut off in the whole block during the repairs.',
      ],
      [
        'Śnieg *odciął* nam drogę do sklepu, więc na obiad były naleśniki, na kolację też.',
        'Снег отрезал нам дорогу в магазин, так что на обед были блины, и на ужин тоже.',
        'Snow cut off our way to the shop, so it was pancakes for lunch and pancakes for supper.',
      ],
    ],
    [
      ['*odciąć* prąd', 'отключить электричество', 'to cut off the power'],
      ['*odciąć* się od świata', 'отгородиться от мира', 'to shut oneself off from the world'],
    ],
    [
      'Отрезать хлеба – ukroić chleba, постричь чёлку – obciąć grzywkę. Odciąć – отделить часть целого или перекрыть подачу.',
      'For a slice of bread use ukroić, for hair obciąć. Odciąć is to sever a part or to shut off a supply.',
    ]
  ),
  wspólnie: page(
    [
      'Razem z innymi, łącząc siły albo decydując razem.',
      'Вместе с другими, объединив силы или решая сообща.',
      'Together with others, joining forces or deciding as a group.',
    ],
    [
      ['mieszkamy i *wspólnie* gotujemy', 'мы вместе живём и готовим', 'we live and cook together'],
      ['*wspólnie* podjęta decyzja', 'совместно принятое решение', 'a joint decision'],
      ['zróbmy to *wspólnie*', 'давайте сделаем это вместе', 'let’s do it together'],
      ['*wspólnie* z sąsiadami', 'вместе с соседями', 'together with the neighbours'],
      ['*wspólnie* kupiony prezent', 'подарок, купленный вскладчину', 'a present bought jointly'],
    ],
    [
      [
        '*Wspólnie* z Teodorem pomalowaliśmy kuchnię w jedno popołudnie.',
        'Мы с Теодором за один вечер покрасили кухню.',
        'Teodor and I painted the kitchen together in one afternoon.',
      ],
      [
        'Zastanówmy się *wspólnie*, jak rozwiązać ten problem.',
        'Давайте вместе подумаем, как решить эту проблему.',
        'Let’s think together about how to solve this problem.',
      ],
      [
        'Sąsiedzi *wspólnie* posprzątali podwórko i zjedli potem wszystkie kiełbaski.',
        'Соседи сообща убрали двор, а потом съели все колбаски.',
        'The neighbours tidied the yard together and then ate all the sausages.',
      ],
    ],
    [
      ['*wspólnie* z rodziną', 'вместе с семьёй', 'together with the family'],
      ['*wspólnie* ustalić', 'договориться сообща', 'to agree jointly'],
    ]
  ),
  niezbyt: page(
    [
      'Trochę za mało, raczej nie. Łagodny sposób na krytykę.',
      'Не особенно, скорее нет. Мягкий способ покритиковать.',
      'Not really, rather not. A gentle way to criticise.',
    ],
    [
      ['*niezbyt* dobry pomysł', 'не самая удачная идея', 'not a very good idea'],
      ['*niezbyt* często', 'не слишком часто', 'not very often'],
      ['czuję się *niezbyt* dobrze', 'я неважно себя чувствую', 'I don’t feel very well'],
      ['*niezbyt* mi się to podoba', 'мне это не очень нравится', 'I don’t much like it'],
      ['– Smaczne? – *Niezbyt*.', '– Вкусно? – Не особенно.', '“Tasty?” “Not really.”'],
    ],
    [
      [
        'Mieszkanie jest ładne, ale *niezbyt* duże jak na cztery osoby i fortepian.',
        'Квартира красивая, но не слишком большая для четверых и рояля.',
        'The flat is nice but not very big for four people and a grand piano.',
      ],
      [
        'Pan Rudek *niezbyt* lubi gości, zwłaszcza tych, którzy dzwonią dzwonkiem.',
        'Рудек не очень любит гостей, особенно тех, что звонят в дверь.',
        'Rudek isn’t very fond of visitors, especially those who ring the bell.',
      ],
      [
        'Przyszłam *niezbyt* punktualnie, ale za to z ciastem.',
        'Я пришла не слишком вовремя, зато с пирогом.',
        'I wasn’t very punctual, but I did bring a cake.',
      ],
    ],
    [
      ['*niezbyt* wiele', 'не так уж много', 'not very much'],
      ['*niezbyt* udany', 'не очень удачный', 'not very successful'],
    ],
    [
      'Пишется слитно: niezbyt. А само zbyt значит «слишком».',
      'It is written as one word, and zbyt alone means too.',
    ]
  ),
  szok: page(
    [
      'Bardzo silne i nagłe zdziwienie albo przerażenie.',
      'Очень сильное и внезапное удивление или испуг.',
      'A very strong, sudden surprise or fright.',
    ],
    [
      ['być w *szoku*', 'быть в шоке', 'to be in shock'],
      ['ta wiadomość była *szokiem*', 'эта новость стала потрясением', 'the news came as a shock'],
      ['*szoki* cenowe', 'резкие скачки цен', 'price shocks'],
      ['co za *szok*!', 'вот это шок!', 'what a shock!'],
      ['po pierwszym *szoku*', 'после первого потрясения', 'after the first shock'],
    ],
    [
      [
        'Jestem w *szoku*: Dzejson ściął włosy sam sobie i wygląda dobrze.',
        'Я в шоке: Джейсон сам себя постриг и выглядит хорошо.',
        'I’m stunned: Dzejson cut his own hair and it looks good.',
      ],
      [
        'Po zimnym prysznicu organizm przeżywa mały *szok*.',
        'После холодного душа организм испытывает небольшой шок.',
        'After a cold shower the body gets a little shock.',
      ],
      [
        'Dla profesora to *szok*, że sklepy zamykają wieczorem.',
        'Для профессора потрясение, что магазины вечером закрываются.',
        'It comes as a shock to the professor that shops close in the evening.',
      ],
    ],
    [
      ['przeżyć *szok*', 'испытать шок', 'to get a shock'],
      ['*szok* kulturowy', 'культурный шок', 'culture shock'],
    ]
  ),
  startować: page(
    [
      'Zaczynać lot albo wyścig. Także brać udział w zawodach czy wyborach.',
      'Взлетать или начинать гонку. А ещё участвовать в соревнованиях и выборах.',
      'To take off or begin a race. Also to compete or stand as a candidate.',
    ],
    [
      ['samolot *startuje*', 'самолёт взлетает', 'the plane is taking off'],
      ['rakieta *wystartowała*', 'ракета стартовала', 'the rocket has lifted off'],
      ['*startuję* w zawodach', 'я участвую в соревнованиях', 'I’m taking part in the competition'],
      ['*startować* w wyborach', 'баллотироваться', 'to stand for election'],
      [
        'projekt *wystartuje* w maju',
        'проект запустят в мае',
        'the project will be launched in May',
      ],
    ],
    [
      [
        'Za chwilę *wystartujemy*, proszę zapiąć pasy.',
        'Мы скоро взлетаем, пристегните ремни.',
        'We are about to take off, please fasten your seat belts.',
      ],
      [
        'Bociana *wystartowała* w konkursie na najlepszy sernik i zaśpiewała jury, żeby pomóc szczęściu.',
        'Бочана участвовала в конкурсе на лучший чизкейк и спела жюри, чтобы помочь удаче.',
        'Bociana entered the cheesecake contest and sang to the jury to give luck a hand.',
      ],
      [
        'Kurs polskiego *startuje* po wakacjach.',
        'Курс польского начинается после каникул.',
        'The Polish course starts after the summer.',
      ],
    ],
    [
      ['*startować* w wyścigu', 'участвовать в гонке', 'to run in a race'],
      ['*startować* z lotniska', 'взлетать из аэропорта', 'to take off from the airport'],
    ],
    [
      '«Участвовать в соревнованиях» – startować w zawodach; о человеке это не только «брать старт».',
      'Of a person, startować w zawodach means to compete, not merely to set off.',
    ]
  ),
  zmęczony: page(
    [
      'Bez sił po pracy, ruchu albo niespaniu.',
      'Без сил после работы, нагрузки или бессонной ночи.',
      'Without energy after work, effort or lack of sleep.',
    ],
    [
      ['wyglądasz na *zmęczoną*', 'у тебя усталый вид', 'you look tired'],
      ['*zmęczone* oczy', 'усталые глаза', 'tired eyes'],
      ['być *zmęczonym* po pracy', 'быть уставшим после работы', 'to be tired after work'],
      ['jesteśmy *zmęczeni*', 'мы устали', 'we are tired'],
      ['jestem *zmęczona* tym hałasem', 'я устала от этого шума', 'I’m tired of this noise'],
    ],
    [
      [
        '*Zmęczony* kierowca powinien zrobić przerwę.',
        'Уставшему водителю нужно сделать перерыв.',
        'A tired driver should take a break.',
      ],
      [
        'Po próbie chóru Bociana jest *zmęczona* i mówi tylko szeptem, bardzo głośnym.',
        'После репетиции хора Бочана устала и говорит только шёпотом, очень громким.',
        'After choir practice Bociana is tired and speaks only in a whisper, a very loud one.',
      ],
      [
        'Dzieci są *zmęczone*, ale same o tym jeszcze nie wiedzą.',
        'Дети устали, просто сами ещё об этом не знают.',
        'The children are tired; they just don’t know it yet.',
      ],
    ],
    [
      ['śmiertelnie *zmęczony*', 'смертельно уставший', 'dead tired'],
      ['*zmęczony* życiem w mieście', 'уставший от городской жизни', 'weary of city life'],
    ],
    [
      '«Устал от чего-то» – zmęczony и творительный: jestem zmęczony pracą, без предлога „od”.',
      '“Tired of work” is zmęczony pracą, instrumental with no preposition.',
    ]
  ),
  stamtąd: page(
    [
      'Z tamtego miejsca, o którym już była mowa.',
      'Из того места, о котором уже шла речь.',
      'From that place already mentioned.',
    ],
    [
      ['wracam *stamtąd*', 'я возвращаюсь оттуда', 'I’m coming back from there'],
      ['zabierz mnie *stamtąd*', 'забери меня оттуда', 'get me out of there'],
      ['*stamtąd* widać morze', 'оттуда видно море', 'you can see the sea from there'],
      ['pochodzę *stamtąd*', 'я родом оттуда', 'I come from there'],
      ['*stamtąd* już blisko', 'оттуда уже близко', 'it’s not far from there'],
    ],
    [
      [
        'Byliśmy w Gdańsku i przywieźliśmy *stamtąd* śledzie oraz katar.',
        'Мы были в Гданьске и привезли оттуда селёдку и насморк.',
        'We went to Gdańsk and brought back herring and a cold.',
      ],
      [
        'Nie dzwoń z piwnicy, *stamtąd* nic nie słychać.',
        'Не звони из подвала, оттуда ничего не слышно.',
        'Don’t phone from the cellar, you can’t hear a thing from there.',
      ],
      [
        'Lotnisko jest za miastem, a *stamtąd* do centrum jedzie autobus.',
        'Аэропорт за городом, а оттуда до центра ходит автобус.',
        'The airport is outside town, and from there a bus goes to the centre.',
      ],
    ],
    [
      ['akurat *stamtąd*', 'как раз оттуда', 'from that very place'],
      ['prosto *stamtąd*', 'прямо оттуда', 'straight from there'],
    ]
  ),
  wodny: page(
    [
      'Związany z wodą: taki, który na niej pływa, żyje w niej albo z niej korzysta.',
      'Связанный с водой: плавает по ней, живёт в ней или работает на ней.',
      'To do with water: moving on it, living in it or using it.',
    ],
    [
      ['sporty *wodne*', 'водные виды спорта', 'water sports'],
      ['tramwaj *wodny*', 'речной трамвайчик', 'a water bus'],
      ['rośliny *wodne*', 'водные растения', 'water plants'],
      ['energia *wodna*', 'гидроэнергия', 'water power'],
    ],
    [
      [
        'W sobotę idziemy z dziećmi do parku *wodnego*.',
        'В субботу идём с детьми в аквапарк.',
        'On Saturday we’re taking the children to the water park.',
      ],
      [
        'Pan Rudek śpi na materacu *wodnym* i twierdzi, że uprawia sport.',
        'Рудек спит на водяном матрасе и уверяет, что занимается спортом.',
        'Rudek sleeps on a water bed and claims he is doing sport.',
      ],
      [
        'Latem tramwajem *wodnym* dopłyniemy na wyspę w kwadrans.',
        'Летом на речном трамвайчике доберёмся до острова за пятнадцать минут.',
        'In summer the water bus gets us to the island in a quarter of an hour.',
      ],
    ],
    [
      ['park *wodny*', 'аквапарк', 'a water park'],
      ['znak *wodny*', 'водяной знак', 'a watermark'],
    ]
  ),
  opór: page(
    [
      'To, że ktoś lub coś nie chce ustąpić i działa w przeciwną stronę.',
      'Когда кто-то или что-то не уступает и действует против.',
      'When someone or something does not give way and pushes back.',
    ],
    [
      ['ruch *oporu*', 'движение сопротивления', 'a resistance movement'],
      ['bez *oporów*', 'без колебаний', 'without hesitation'],
      [
        'nowy pomysł spotkał się z *oporem*',
        'новую идею встретили в штыки',
        'the new idea met with resistance',
      ],
      ['mam pewne *opory*', 'меня кое-что смущает', 'I have some reservations'],
    ],
    [
      [
        'Drzwi od szafy stawiają *opór*, bo ktoś tam upchnął choinkę.',
        'Дверца шкафа не поддаётся, потому что кто-то запихнул туда ёлку.',
        'The wardrobe door is putting up a fight because someone has stuffed the Christmas tree in there.',
      ],
      [
        'Dzieci poszły spać bez *oporu*, więc na wszelki wypadek zmierzyliśmy im temperaturę.',
        'Дети пошли спать без сопротивления, так что на всякий случай мы измерили им температуру.',
        'The children went to bed without a fight, so we took their temperature just in case.',
      ],
      [
        'Na lekcji historii mówiliśmy o ruchu *oporu* podczas wojny.',
        'На уроке истории мы говорили о движении сопротивления во время войны.',
        'In history class we talked about the resistance movement during the war.',
      ],
    ],
    [
      ['stawiać *opór*', 'оказывать сопротивление', 'to resist'],
      [
        'iść po linii najmniejszego *oporu*',
        'идти по пути наименьшего сопротивления',
        'to take the line of least resistance',
      ],
    ]
  ),
  użytkownik: page(
    [
      'Ktoś, kto z czegoś korzysta, najczęściej z programu, strony albo telefonu.',
      'Тот, кто чем-то пользуется, чаще всего программой, сайтом или телефоном.',
      'Someone who uses something, mostly a program, website or phone.',
    ],
    [
      ['nowy *użytkownik*', 'новый пользователь', 'a new user'],
      ['wysłać *użytkownikowi* kod', 'отправить пользователю код', 'to send the user a code'],
      ['*użytkownicy* narzekają', 'пользователи жалуются', 'users are complaining'],
      ['milion *użytkowników*', 'миллион пользователей', 'a million users'],
    ],
    [
      [
        'Ta drukarka ma dziesięciu *użytkowników*, ale papier kupuje tylko jeden.',
        'У этого принтера десять пользователей, а бумагу покупает только один.',
        'This printer has ten users, but only one of them buys the paper.',
      ],
      [
        '*Użytkownicy* dróg powinni uważać: rano będzie ślisko.',
        'Участникам движения стоит быть осторожными: утром будет скользко.',
        'Road users should take care, as it will be icy in the morning.',
      ],
      [
        'Profesor to jedyny *użytkownik*, który dzwoni do pomocy technicznej, żeby im podziękować.',
        'Профессор – единственный пользователь, который звонит в техподдержку, чтобы их поблагодарить.',
        'The professor is the only user who rings technical support to thank them.',
      ],
    ],
    [
      ['nazwa *użytkownika*', 'имя пользователя, логин', 'a user name'],
      ['zarejestrowany *użytkownik*', 'зарегистрированный пользователь', 'a registered user'],
    ]
  ),
  tło: page(
    [
      'To, co jest z tyłu, za głównym obrazem albo sprawą.',
      'То, что находится позади главного на картинке или в истории.',
      'What lies behind the main thing in a picture or a matter.',
    ],
    [
      ['w *tle* gra muzyka', 'на заднем плане играет музыка', 'music is playing in the background'],
      ['na białym *tle*', 'на белом фоне', 'on a white background'],
      [
        'zmienić *tło* w telefonie',
        'поменять обои в телефоне',
        'to change the wallpaper on a phone',
      ],
      ['wybrać kolor *tła*', 'выбрать цвет фона', 'to choose a background colour'],
      ['z zielonym *tłem*', 'с зелёным фоном', 'with a green background'],
    ],
    [
      [
        'Do dowodu potrzebne jest zdjęcie na jasnym *tle*.',
        'Для удостоверения нужна фотография на светлом фоне.',
        'For an ID card you need a photo against a light background.',
      ],
      [
        'Karolina nagrywa audycję w domu, a w *tle* słychać czajnik.',
        'Каролина записывает передачу дома, а на заднем плане слышен чайник.',
        'Karolina is recording her programme at home, and you can hear the kettle in the background.',
      ],
      [
        'Czarne litery na żółtym *tle* widać z daleka.',
        'Чёрные буквы на жёлтом фоне видны издалека.',
        'Black letters on a yellow background can be seen from far off.',
      ],
    ],
    [
      ['*tło* historyczne', 'исторический фон', 'historical background'],
      ['na *tle* innych', 'на фоне других', 'compared with the rest'],
    ]
  ),
  duma: page(
    [
      'Radość z tego, co zrobiłeś ty albo ktoś bliski. Czasem też pycha.',
      'Радость за себя или близкого человека. Иногда и гордыня.',
      'Pleasure in what you or someone close has done. Sometimes also haughtiness.',
    ],
    [
      ['powód do *dumy*', 'повод для гордости', 'a reason for pride'],
      ['z *dumą* pokazać', 'с гордостью показать', 'to show proudly'],
      ['urażona *duma*', 'задетое самолюбие', 'wounded pride'],
      ['schować *dumę* do kieszeni', 'наступить на горло своей гордости', 'to swallow one’s pride'],
      ['nie pozwala mi na to *duma*', 'гордость мне не позволяет', 'my pride won’t let me'],
    ],
    [
      [
        'Szarlotka z *dumą* postawiła tort na stole, a my z szacunkiem zjedliśmy go w cztery minuty.',
        'Шарлотка с гордостью поставила торт на стол, а мы с уважением съели его за четыре минуты.',
        'Szarlotka proudly put the cake on the table, and we respectfully ate it in four minutes.',
      ],
      [
        'Nasza szkolna drużyna to *duma* całej wsi.',
        'Наша школьная команда – гордость всей деревни.',
        'Our school team is the pride of the whole village.',
      ],
      [
        'Schowałem *dumę* do kieszeni i zapytałem o drogę.',
        'Я переступил через гордость и спросил дорогу.',
        'I swallowed my pride and asked the way.',
      ],
    ],
    [
      ['pękać z *dumy*', 'лопаться от гордости', 'to be bursting with pride'],
      ['*duma* rodziny', 'гордость семьи', 'the pride of the family'],
    ],
    ['Duma – это «гордость», а «дума» (мысль) по-польски myśl.', 'Duma means pride, not a thought.']
  ),
  picie: page(
    [
      'To, że ktoś pije, albo potocznie napój.',
      'Само действие «пить», а в разговоре и напиток.',
      'The act of drinking, or informally a drink.',
    ],
    [
      ['coś do *picia*', 'что-нибудь попить', 'something to drink'],
      ['chcesz *picie*?', 'хочешь попить?', 'do you want a drink?'],
      [
        'po *piciu* kawy nie mogę zasnąć',
        'после кофе я не могу уснуть',
        'I can’t fall asleep after drinking coffee',
      ],
      [
        'przed *piciem* ostudź herbatę',
        'дай чаю остыть, прежде чем пить',
        'let the tea cool before you drink it',
      ],
    ],
    [
      [
        'Czy podać państwu coś do *picia*?',
        'Принести вам что-нибудь попить?',
        'May I get you something to drink?',
      ],
      [
        'Ta woda nie nadaje się do *picia*.',
        'Эта вода не пригодна для питья.',
        'This water isn’t fit to drink.',
      ],
      [
        'Przy *piciu* gorącej herbaty okulary Teodora za każdym razem parują.',
        'Когда Теодор пьёт горячий чай, у него каждый раз запотевают очки.',
        'Teodor’s glasses steam up every time he drinks hot tea.',
      ],
    ],
    [
      ['woda do *picia*', 'питьевая вода', 'drinking water'],
      ['jedzenie i *picie*', 'еда и питьё', 'food and drink'],
    ]
  ),
  'ukazać się': page(
    [
      'Pokazać się oczom albo wyjść drukiem.',
      'Показаться перед глазами или выйти из печати.',
      'To come into view, or to be published.',
    ],
    [
      ['*ukazała się* nowa płyta', 'вышел новый альбом', 'a new album is out'],
      ['artykuł *ukaże się* jutro', 'статья выйдет завтра', 'the article will appear tomorrow'],
      [
        'co miesiąc *ukazuje się* nowy numer',
        'каждый месяц выходит новый номер',
        'a new issue comes out every month',
      ],
      [
        'naszym oczom *ukazały się* góry',
        'нашему взору открылись горы',
        'the mountains came into view',
      ],
      ['słownik nigdy się nie *ukazał*', 'словарь так и не вышел', 'the dictionary never came out'],
    ],
    [
      [
        'Ogłoszenie o pracy *ukazało się* w sobotę, a w poniedziałek było nieaktualne.',
        'Объявление о работе вышло в субботу, а в понедельник уже устарело.',
        'The job advert appeared on Saturday and was out of date by Monday.',
      ],
      [
        'Za zakrętem *ukazał się* stary zamek nad jeziorem.',
        'За поворотом показался старый замок над озером.',
        'Round the bend an old castle above the lake came into view.',
      ],
      [
        'Ta gazeta *ukazuje się* od ponad stu lat.',
        'Эта газета выходит уже больше ста лет.',
        'This newspaper has been published for over a hundred years.',
      ],
    ],
    [
      ['*ukazać się* drukiem', 'выйти из печати', 'to appear in print'],
      ['*ukazać się* w księgarniach', 'поступить в книжные магазины', 'to hit the bookshops'],
    ]
  ),
  wisieć: page(
    [
      'Być przymocowanym u góry i nie dotykać ziemi.',
      'Быть закреплённым сверху и не касаться пола.',
      'To be fixed from above without touching the ground.',
    ],
    [
      ['płaszcz *wisi* na wieszaku', 'пальто висит на вешалке', 'the coat is hanging on the hook'],
      ['klucze *wisiały* przy drzwiach', 'ключи висели у двери', 'the keys hung by the door'],
      ['firanki *wiszą* w oknach', 'на окнах висят занавески', 'curtains hang at the windows'],
      ['*wisisz* mi dwie dychy', 'с тебя двадцатка', 'you owe me twenty'],
      ['coś *wisi* w powietrzu', 'что-то витает в воздухе', 'something is in the air'],
    ],
    [
      [
        'Pranie *wisi* na balkonie, a właśnie zaczyna padać.',
        'Бельё висит на балконе, а как раз начинается дождь.',
        'The washing is hanging on the balcony, and it’s just started to rain.',
      ],
      [
        'Na lodówce *wisi* grafik zmywania, którego nikt nie czyta.',
        'На холодильнике висит график мытья посуды, который никто не читает.',
        'A washing-up rota hangs on the fridge and nobody reads it.',
      ],
      [
        'Profesor mówi, że *wisi* mi kawę, i pamięta o tym tylko w niedziele.',
        'Профессор говорит, что с него кофе, и вспоминает об этом только по воскресеньям.',
        'The professor says he owes me a coffee and only remembers it on Sundays.',
      ],
    ],
    [
      ['*wisieć* na ścianie', 'висеть на стене', 'to hang on the wall'],
      ['*wisieć* na telefonie', 'висеть на телефоне', 'to be always on the phone'],
    ],
    [
      'Вешать – powiesić или wieszać, висеть – wisieć. Прошедшее: wisiał, но wisieli.',
      'Wisieć is to be hanging; to hang something up is powiesić or wieszać.',
    ]
  ),
  'napić się': page(
    [
      'Wypić trochę, żeby ugasić pragnienie albo dla przyjemności.',
      'Выпить немного, чтобы утолить жажду или для удовольствия.',
      'To drink a little, to quench thirst or for pleasure.',
    ],
    [
      ['*napijesz się* herbaty?', 'выпьешь чаю?', 'would you like some tea?'],
      ['*napiłbym się* kawy', 'я бы выпил кофе', 'I could do with a coffee'],
      ['chodźmy czegoś *się napić*', 'пойдём чего-нибудь попьём', 'let’s go for a drink'],
      ['*napij się* wody', 'попей воды', 'have some water'],
      ['*napiliśmy się* soku', 'мы попили сока', 'we had some juice'],
    ],
    [
      [
        'Proszę usiąść i *napić się* herbaty, hydraulik zaraz wróci.',
        'Присядьте и выпейте чаю, сантехник сейчас вернётся.',
        'Sit down and have some tea, the plumber will be back in a moment.',
      ],
      [
        '*Napiłabym się* czegoś zimnego, choćby z lodówki sąsiadów.',
        'Я бы выпила чего-нибудь холодного, хоть из соседского холодильника.',
        'I’d love a cold drink, even out of the neighbours’ fridge.',
      ],
      [
        'Po biegu *napijemy się* lemoniady na ławce.',
        'После пробежки попьём лимонада на лавочке.',
        'After the run we’ll have some lemonade on the bench.',
      ],
    ],
    [
      [
        '*napić się* czegoś zimnego',
        'выпить чего-нибудь холодного',
        'to have something cold to drink',
      ],
      ['*napić się* przed drogą', 'попить перед дорогой', 'to have a drink before setting off'],
    ],
    [
      'Напиток в родительном: napiję się kawy, а не „kawę”.',
      'What you drink goes in the genitive: napiję się kawy.',
    ]
  ),
  odnieść: page(
    [
      'Zanieść coś na miejsce albo do właściciela. Albo: odnieść sukces, czyli coś osiągnąć.',
      'Отнести на место или хозяину. А odnieść sukces – добиться успеха.',
      'To carry something back. Odnieść sukces means to achieve success.',
    ],
    [
      [
        '*odnieść* książki do biblioteki',
        'отнести книги в библиотеку',
        'to take books back to the library',
      ],
      ['*odnieś* talerz do kuchni', 'отнеси тарелку на кухню', 'take your plate to the kitchen'],
      ['*odnieśli* wielki sukces', 'они добились большого успеха', 'they had a great success'],
      ['płyta *odniosła* sukces', 'альбом имел успех', 'the album was a success'],
      ['*odniosę* krzesło na miejsce', 'я отнесу стул на место', 'I’ll put the chair back'],
    ],
    [
      [
        'Po obiedzie każdy *odnosi* swój talerz do zlewu, goście też.',
        'После обеда каждый относит свою тарелку в раковину, гости тоже.',
        'After dinner everyone takes their plate to the sink, guests included.',
      ],
      [
        'Dzejson *odniósł* sukces: pan Rudek dał się ostrzyc i nawet nie narzekał.',
        'Джейсон добился успеха: Рудек дал себя постричь и даже не ворчал.',
        'Dzejson has had a triumph: Rudek let him cut his hair and didn’t even grumble.',
      ],
      [
        'Czy może pan *odnieść* ten fotel z powrotem do salonu?',
        'Вы не могли бы отнести это кресло обратно в гостиную?',
        'Could you carry this armchair back into the living room?',
      ],
    ],
    [
      ['*odnieść* sukces', 'добиться успеха', 'to be successful'],
      ['*odnieść* wrażenie', 'получить впечатление', 'to get the impression'],
    ],
    [
      '«Относиться к кому-то» – это odnosić się do, с się и другим смыслом.',
      'Odnosić się do means to treat or relate to, a different meaning.',
    ]
  ),
  tragedia: page(
    [
      'Bardzo smutne i straszne zdarzenie. Także sztuka teatralna bez szczęśliwego końca.',
      'Очень горестное событие. А ещё пьеса с печальным концом.',
      'A very sad and terrible event. Also a play with an unhappy ending.',
    ],
    [
      ['to żadna *tragedia*', 'это не трагедия', 'it’s no tragedy'],
      ['robić *tragedię*', 'делать из этого трагедию', 'to make a drama of it'],
      ['aktor grający w *tragediach*', 'актёр, играющий в трагедиях', 'an actor in tragedies'],
      ['po tej *tragedii*', 'после этой трагедии', 'after that tragedy'],
      ['uniknąć *tragedii*', 'избежать трагедии', 'to avert a tragedy'],
    ],
    [
      [
        'Wczoraj byliśmy w teatrze na starej greckiej *tragedii*.',
        'Вчера мы были в театре на древнегреческой трагедии.',
        'Last night we went to see an ancient Greek tragedy.',
      ],
      [
        'Spóźniłam się na autobus, ale to nie *tragedia*, następny jest za kwadrans.',
        'Я опоздала на автобус, но это не беда, следующий через пятнадцать минут.',
        'I missed the bus, but it’s no disaster, the next one is in fifteen minutes.',
      ],
      [
        'Pan Rudek z pustej cukiernicy potrafi zrobić *tragedię* w trzech aktach.',
        'Рудек из пустой сахарницы способен сделать трагедию в трёх актах.',
        'Rudek can turn an empty sugar bowl into a tragedy in three acts.',
      ],
    ],
    [
      [
        'robić *tragedię* z niczego',
        'делать трагедию из пустяка',
        'to make a drama out of nothing',
      ],
      ['rozegrała się *tragedia*', 'разыгралась трагедия', 'a tragedy unfolded'],
    ]
  ),
  wnieść: page(
    [
      'Niosąc, zabrać coś do środka albo na górę. Także wnieść opłatę czy skargę.',
      'Неся, доставить внутрь или наверх. А ещё внести плату или подать жалобу.',
      'To carry something inside or upstairs. Also to pay a fee or lodge a complaint.',
    ],
    [
      ['*wnieść* walizki', 'занести чемоданы', 'to carry the suitcases in'],
      ['*wnieś* zakupy', 'занеси покупки', 'bring the shopping in'],
      ['*wniosę* to na górę', 'я отнесу это наверх', 'I’ll take it upstairs'],
      ['*wnieśli* opłatę', 'они внесли плату', 'they paid the fee'],
      ['nie wolno *wnosić* jedzenia', 'с едой входить нельзя', 'no food allowed inside'],
    ],
    [
      [
        'Teodor *wniósł* pralkę sam i teraz od tygodnia leży.',
        'Теодор сам занёс стиральную машину и теперь неделю лежит.',
        'Teodor carried the washing machine in by himself and has been lying down for a week.',
      ],
      [
        'Do tego kina nie można *wnosić* własnych napojów.',
        'В этот кинотеатр нельзя проносить свои напитки.',
        'You can’t take your own drinks into this cinema.',
      ],
      [
        'Nowa koleżanka *wniosła* do zespołu dużo energii i ciasto drożdżowe.',
        'Новая коллега привнесла в команду много энергии и дрожжевой пирог.',
        'The new colleague has brought plenty of energy to the team, and a yeast cake.',
      ],
    ],
    [
      ['*wnieść* skargę', 'подать жалобу', 'to lodge a complaint'],
      ['*wnieść* opłatę', 'внести плату', 'to pay a fee'],
    ]
  ),
  wzrosnąć: page(
    [
      'Stać się większym: ceny, liczba, temperatura.',
      'Стать больше: о ценах, числе, температуре.',
      'To become greater: prices, numbers, temperature.',
    ],
    [
      ['ceny *wzrosły*', 'цены выросли', 'prices have risen'],
      ['temperatura *wzrośnie*', 'температура поднимется', 'the temperature will rise'],
      ['liczba turystów *wzrasta*', 'число туристов растёт', 'the number of tourists is rising'],
      [
        'czynsz *wzrósł* o sto złotych',
        'квартплата выросла на сто злотых',
        'the rent went up by a hundred zlotys',
      ],
      ['koszty mogą *wzrosnąć*', 'расходы могут вырасти', 'costs may go up'],
    ],
    [
      [
        'W przyszłym roku *wzrośnie* cena biletu miesięcznego.',
        'В следующем году подорожает проездной на месяц.',
        'The price of a monthly ticket will go up next year.',
      ],
      [
        'Odkąd Szarlotka piecze przy otwartym oknie, *wzrosła* liczba gości.',
        'С тех пор как Шарлотка печёт с открытым окном, гостей стало больше.',
        'Since Szarlotka started baking with the window open, the number of visitors has risen.',
      ],
      [
        'Po południu temperatura *wzrośnie* do dwudziestu stopni.',
        'Днём температура поднимется до двадцати градусов.',
        'In the afternoon the temperature will rise to twenty degrees.',
      ],
    ],
    [
      ['*wzrosnąć* dwukrotnie', 'вырасти вдвое', 'to double'],
      ['znacznie *wzrosnąć*', 'значительно вырасти', 'to rise considerably'],
    ],
    [
      '«На десять процентов» – o dziesięć procent, а „na” здесь не годится.',
      '“By ten percent” is o dziesięć procent.',
    ]
  ),
  czwartek: page(
    [
      'Czwarty dzień tygodnia, po środzie.',
      'Четвёртый день недели, после среды.',
      'The fourth day of the week, after Wednesday.',
    ],
    [
      ['w *czwartek*', 'в четверг', 'on Thursday'],
      ['od *czwartku*', 'с четверга', 'from Thursday'],
      ['przed *czwartkiem*', 'до четверга', 'before Thursday'],
      ['w *czwartki*', 'по четвергам', 'on Thursdays'],
    ],
    [
      [
        'W *czwartki* Dzejson pracuje do dwudziestej.',
        'По четвергам Джейсон работает до восьми вечера.',
        'On Thursdays Dzejson works until eight.',
      ],
      [
        'W tłusty *czwartek* kolejka po pączki zaczyna się za rogiem.',
        'В жирный четверг очередь за пончиками начинается за углом.',
        'On Fat Thursday the doughnut queue starts round the corner.',
      ],
      [
        'Czy możemy się umówić na *czwartek* po pracy?',
        'Можем договориться на четверг после работы?',
        'Can we meet on Thursday after work?',
      ],
    ],
    [
      ['tłusty *czwartek*', 'жирный четверг', 'Fat Thursday'],
      ['w przyszły *czwartek*', 'в следующий четверг', 'next Thursday'],
    ],
    [
      '«По четвергам» – w czwartki, без „po”. «Назначить на четверг» – na czwartek.',
      '“On Thursdays” is w czwartki.',
    ]
  ),
};
