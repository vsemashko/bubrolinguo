import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  telefon: page(
    [
      'Urządzenie do rozmów na odległość. Tak mówimy też o samej rozmowie: miałam dziś trzy telefony.',
      'Устройство, по которому звонят. А ещё так называют сам звонок: miałam dziś trzy telefony.',
      'The device you call with, and also the call itself: miałam dziś trzy telefony, I had three calls today.',
    ],
    [
      ['numer *telefonu*', 'номер телефона', 'a phone number'],
      ['rozmawiać przez *telefon*', 'говорить по телефону', 'to talk on the phone'],
      ['robić zdjęcia *telefonem*', 'фотографировать на телефон', 'to take photos with your phone'],
      [
        'mam to zapisane w *telefonie*',
        'это записано у меня в телефоне',
        'I’ve got it saved on my phone',
      ],
      [
        'odbierać *telefony* od klientów',
        'отвечать на звонки клиентов',
        'to take calls from customers',
      ],
    ],
    [
      [
        'Proszę wyłączyć *telefony*, zaraz zaczynamy egzamin.',
        'Пожалуйста, выключите телефоны, сейчас начнётся экзамен.',
        'Please switch off your phones, the exam is about to start.',
      ],
      [
        'Karolina ma w *telefonie* osiem budzików i żadnego nie słyszy.',
        'У Каролины в телефоне восемь будильников, и ни одного она не слышит.',
        'Karolina has eight alarms on her phone and hears none of them.',
      ],
      [
        'Czekam na *telefon* z przychodni w sprawie wyników.',
        'Жду звонка из поликлиники насчёт результатов.',
        'I’m waiting for a call from the clinic about my results.',
      ],
    ],
    [
      ['odebrać *telefon*', 'взять трубку', 'to answer the phone'],
      ['*telefon* komórkowy', 'мобильный телефон', 'a mobile phone'],
    ],
    [
      'По телефону – przez telefon: rozmawiam przez telefon. А то, что делают самим телефоном, – в творительном: zdjęcie telefonem.',
      'On the phone is przez telefon: rozmawiam przez telefon. The instrumental is for what you do with the device: zdjęcie telefonem.',
    ]
  ),
  pokój: page(
    [
      'Część mieszkania z oknem i drzwiami. A także czas, kiedy nie ma wojny.',
      'Часть квартиры, где живут или спят. То же слово – это мир, когда нет войны.',
      'A part of a home where you live or sleep. The same word also means peace, when there is no war.',
    ],
    [
      ['*pokój* dwuosobowy', 'двухместный номер', 'a double room'],
      ['mieszkanie ma trzy *pokoje*', 'в квартире три комнаты', 'the flat has three rooms'],
      ['posprzątaj w swoim *pokoju*', 'уберись у себя в комнате', 'tidy your room'],
      [
        'ile *pokoi* ma to mieszkanie?',
        'сколько комнат в этой квартире?',
        'how many rooms does the flat have?',
      ],
      ['rozmowy o *pokoju*', 'переговоры о мире', 'peace talks'],
    ],
    [
      [
        'Szukam *pokoju* do wynajęcia blisko uczelni.',
        'Ищу комнату рядом с университетом.',
        'I’m looking for a room to rent near the university.',
      ],
      [
        'W *pokoju* nastolatka wszystko leży na swoim miejscu, czyli na podłodze.',
        'В комнате подростка всё лежит на своём месте, то есть на полу.',
        'In a teenager’s room everything is in its place, that is, on the floor.',
      ],
      [
        'Po pięciu latach wojny oba kraje podpisały *pokój*.',
        'После пяти лет войны обе страны заключили мир.',
        'After five years of war the two countries signed a peace treaty.',
      ],
    ],
    [
      ['*pokój* dzienny', 'гостиная', 'a living room'],
      ['*pokój* na świecie', 'мир во всём мире', 'world peace'],
    ],
    [
      'Pokój – не «покой»: покой – это spokój. А мир вокруг нас, планета, – świat.',
      'Pokój is peace as the opposite of war. Peace and quiet is spokój: daj mi spokój, leave me alone.',
    ]
  ),
  wojna: page(
    [
      'Zbrojna walka między państwami. Przeciwieństwo pokoju.',
      'Вооружённая борьба между странами. Противоположность – pokój.',
      'Armed fighting between countries. The opposite is pokój.',
    ],
    [
      ['przed *wojną*', 'до войны', 'before the war'],
      ['w czasie *wojny*', 'во время войны', 'during the war'],
      [
        'książka o drugiej *wojnie* światowej',
        'книга о Второй мировой войне',
        'a book about the Second World War',
      ],
      ['wypowiedzieć *wojnę*', 'объявить войну', 'to declare war'],
    ],
    [
      [
        'Ta kamienica przetrwała *wojnę* i stoi do dziś.',
        'Этот дом пережил войну и стоит до сих пор.',
        'This building survived the war and is still standing.',
      ],
      [
        'Na historii mówiliśmy dziś o pierwszej *wojnie* światowej.',
        'На истории мы сегодня говорили о Первой мировой войне.',
        'In history today we talked about the First World War.',
      ],
      [
        'Babcia urodziła się tuż po *wojnie*, w małej wsi pod Lublinem.',
        'Бабушка родилась сразу после войны, в маленькой деревне под Люблином.',
        'My grandmother was born just after the war, in a small village near Lublin.',
      ],
    ],
    [
      ['*wojna* domowa', 'гражданская война', 'a civil war'],
      ['wybuch *wojny*', 'начало войны', 'the outbreak of war'],
    ],
    [
      'Гражданская война – wojna domowa, дословно «домашняя». А «до войны» – przed wojną: przed и творительный.',
      'A civil war is wojna domowa, literally a “home war”. Before the war is przed wojną, with the instrumental.',
    ]
  ),
  razem: page(
    [
      'Nie osobno, tylko z kimś. Także wtedy, gdy wszystko jest już policzone.',
      'Не по отдельности, а с кем-то. А ещё «итого», когда всё сложили.',
      'Not separately but with somebody. Also “in total”, when everything is added up.',
    ],
    [
      ['mieszkamy *razem*', 'мы живём вместе', 'we live together'],
      ['*razem* z bratem', 'вместе с братом', 'together with my brother'],
      ['ile to będzie *razem*?', 'сколько всего получается?', 'how much is that altogether?'],
      ['trzymajmy się *razem*', 'давайте держаться вместе', 'let’s stick together'],
    ],
    [
      [
        'Płacimy *razem* czy osobno?',
        'Платим вместе или отдельно?',
        'Are we paying together or separately?',
      ],
      [
        '*Razem* z szafą przyszła instrukcja na czterdzieści stron, niestety do biurka.',
        'Вместе со шкафом пришла инструкция на сорок страниц – к сожалению, от письменного стола.',
        'Along with the wardrobe came forty pages of instructions, unfortunately for a desk.',
      ],
      [
        'Uczmy się *razem* do egzaminu, będzie nam raźniej.',
        'Давай готовиться к экзамену вместе, так веселее.',
        'Let’s study for the exam together, it’ll be more fun.',
      ],
    ],
    [
      ['być *razem*', 'быть вместе, быть парой', 'to be together, to be a couple'],
      ['wszyscy *razem*', 'все вместе', 'all together'],
    ]
  ),
  wciąż: page(
    [
      'Coś się nie zmieniło i trwa, często dłużej, niż powinno.',
      'Когда что-то не изменилось и продолжается, часто дольше, чем хотелось бы.',
      'Something hasn’t changed and is going on, often longer than it should.',
    ],
    [
      ['*wciąż* pada', 'дождь всё идёт', 'it’s still raining'],
      ['*wciąż* nie wiem', 'я всё ещё не знаю', 'I still don’t know'],
      ['*wciąż* tu mieszkam', 'я по-прежнему живу здесь', 'I still live here'],
      ['*wciąż* o tym myślę', 'я всё время об этом думаю', 'I keep thinking about it'],
    ],
    [
      [
        'Ruchome schody *wciąż* nie działają, proszę iść drugą stroną.',
        'Эскалатор всё ещё не работает, идите с другой стороны.',
        'The escalator is still out of order, please use the other side.',
      ],
      [
        'Babcia ma osiemdziesiąt lat i *wciąż* ogrywa całą rodzinę w karty.',
        'Бабушке восемьдесят, а она по-прежнему обыгрывает в карты всю семью.',
        'Grandma is eighty and still beats the whole family at cards.',
      ],
      [
        '*Wciąż* szukam pracy, ale w piątek mam rozmowę.',
        'Я всё ещё ищу работу, но в пятницу у меня собеседование.',
        'I’m still looking for a job, but I’ve got an interview on Friday.',
      ],
    ],
    [
      ['*wciąż* jeszcze', 'всё ещё', 'still, even now'],
      ['*wciąż* to samo', 'всё одно и то же', 'the same thing over and over'],
    ]
  ),
  plan: page(
    [
      'To, co zamierzasz zrobić, krok po kroku. Także mapa miasta albo rysunek mieszkania.',
      'Что и в каком порядке собираешься сделать. А ещё карта города или чертёж квартиры.',
      'What you are going to do, step by step. Also a map of a town or a drawing of a flat.',
    ],
    [
      ['to dobry *plan*', 'это хороший план', 'that’s a good plan'],
      ['zmiana *planów*', 'изменение планов', 'a change of plans'],
      ['wszystko idzie zgodnie z *planem*', 'всё идёт по плану', 'everything is going to plan'],
      [
        'jakie masz *plany* na sobotę?',
        'какие у тебя планы на субботу?',
        'what are your plans for Saturday?',
      ],
      [
        'w *planie* mamy zwiedzanie zamku',
        'по плану у нас осмотр замка',
        'we’re planning to visit the castle',
      ],
    ],
    [
      [
        'Nie mam jeszcze *planów* na święta.',
        'У меня пока нет планов на праздники.',
        'I don’t have any plans for the holidays yet.',
      ],
      [
        '*Plan* był prosty: pięć minut w sklepie i tylko po chleb. Wróciliśmy z telewizorem.',
        'План был простой: пять минут в магазине и только за хлебом. Вернулись мы с телевизором.',
        'The plan was simple: five minutes in the shop, just for bread. We came home with a television.',
      ],
      [
        'Na *planie* miasta zaznaczyłam przystanek i nasz hotel.',
        'На плане города я отметила остановку и нашу гостиницу.',
        'I marked the bus stop and our hotel on the city map.',
      ],
    ],
    [
      ['*plan* dnia', 'распорядок дня', 'a daily schedule'],
      ['mieć *plan* awaryjny', 'иметь запасной план', 'to have a backup plan'],
    ],
    [
      'Расписание уроков – plan lekcji, а расписание поездов – rozkład jazdy.',
      'A school timetable is plan lekcji, but a train timetable is rozkład jazdy.',
    ]
  ),
  informacja: page(
    [
      'To, czego chcesz się dowiedzieć. Także okienko, w którym o to pytasz.',
      'То, что хочешь узнать. А ещё окошко или стойка, где об этом спрашивают.',
      'Something you want to know. Also the desk where you go to ask.',
    ],
    [
      ['to ważna *informacja*', 'это важная информация', 'that’s important information'],
      [
        'szukam *informacji* o kursie',
        'ищу информацию о курсе',
        'I’m looking for information about the course',
      ],
      [
        'dostałam *informację* z banku',
        'мне пришло сообщение из банка',
        'I’ve had a message from the bank',
      ],
      [
        'gdzie znajdę te *informacje*?',
        'где мне найти эту информацию?',
        'where can I find this information?',
      ],
    ],
    [
      [
        'Dziękuję za *informację*, w takim razie przyjdę jutro.',
        'Спасибо за информацию, тогда я приду завтра.',
        'Thanks for letting me know, I’ll come tomorrow then.',
      ],
      [
        'Więcej *informacji* znajdą państwo na naszej stronie internetowej.',
        'Больше информации вы найдёте на нашем сайте.',
        'You’ll find more information on our website.',
      ],
      [
        'Karolina podała w radiu *informację*, że pada. Potem otworzyła okno i przeprosiła.',
        'Каролина сообщила по радио, что идёт дождь. Потом открыла окно и извинилась.',
        'Karolina announced on the radio that it was raining. Then she opened the window and apologised.',
      ],
    ],
    [
      ['*informacja* turystyczna', 'туристическая информация', 'tourist information'],
      ['udzielić *informacji*', 'дать информацию', 'to give information'],
    ],
    [
      'В отличие от русского, здесь есть обычное множественное число: te informacje, dwie ważne informacje.',
      'Unlike in English, you can count it: jedna informacja, dwie informacje.',
    ]
  ),
  ciało: page(
    [
      'Głowa, ręce, nogi i cała reszta człowieka albo zwierzęcia.',
      'Голова, руки, ноги и всё остальное у человека или животного.',
      'The head, arms, legs and all the rest of a person or an animal.',
    ],
    [
      ['części *ciała*', 'части тела', 'parts of the body'],
      ['czuję ból w całym *ciele*', 'у меня болит всё тело', 'my whole body aches'],
      ['pracować całym *ciałem*', 'работать всем телом', 'to use your whole body'],
      ['dbać o *ciało* i głowę', 'заботиться о теле и о голове', 'to take care of body and mind'],
    ],
    [
      [
        'Normalna temperatura *ciała* to niecałe trzydzieści siedem stopni.',
        'Нормальная температура тела – чуть меньше тридцати семи градусов.',
        'Normal body temperature is just under thirty-seven degrees.',
      ],
      [
        'Po saunie całe *ciało* odpoczywa, a głowa planuje kolację.',
        'После сауны всё тело отдыхает, а голова планирует ужин.',
        'After the sauna the whole body rests while the head plans dinner.',
      ],
      [
        'Dzejson zna nazwy wszystkich mięśni *ciała*, ale myli dni tygodnia.',
        'Джейсон знает названия всех мышц тела, но путает дни недели.',
        'Dzejson knows the name of every muscle in the body but mixes up the days of the week.',
      ],
    ],
    [
      ['język *ciała*', 'язык тела', 'body language'],
      ['balsam do *ciała*', 'лосьон для тела', 'body lotion'],
    ],
    [
      'Гласная меняется: ciało, но w ciele, o ciele. А cielę, с хвостиком на конце, – это телёнок.',
      'The vowel changes: ciało, but w ciele, o ciele. With a tail on the last letter, cielę is a calf.',
    ]
  ),
  jeżeli: page(
    [
      'Mówi, od czego coś zależy. To samo co „jeśli”.',
      'Называет условие. То же, что jeśli, только чуть более книжное.',
      'It names a condition. The same as jeśli, just a little more formal.',
    ],
    [
      ['*jeżeli* chcesz, możemy wyjść', 'если хочешь, можем уйти', 'if you like, we can go'],
      ['*jeżeli* nie, to trudno', 'если нет, то ничего страшного', 'if not, never mind'],
      [
        'zadzwoń, *jeżeli* coś się zmieni',
        'позвони, если что-то изменится',
        'call me if anything changes',
      ],
      ['*jeżeli* dobrze pamiętam', 'если я правильно помню', 'if I remember correctly'],
    ],
    [
      [
        '*Jeżeli* jutro będzie ładnie, pojedziemy nad jezioro.',
        'Если завтра будет хорошая погода, поедем на озеро.',
        'If it’s nice tomorrow, we’ll go to the lake.',
      ],
      [
        '*Jeżeli* zgubisz kartę, od razu zadzwoń do banku.',
        'Если потеряешь карту, сразу звони в банк.',
        'If you lose your card, call the bank at once.',
      ],
      [
        '*Jeżeli* w przepisie Szarlotki jest „szczypta cukru”, chodzi o szklankę.',
        'Если в рецепте Шарлотки написано «щепотка сахара», речь о стакане.',
        'If Szarlotka’s recipe says “a pinch of sugar”, she means a glass.',
      ],
    ],
    [
      ['*jeżeli* chodzi o pracę', 'что касается работы', 'as far as work is concerned'],
      ['*jeżeli* to możliwe', 'если это возможно', 'if possible'],
    ],
    [
      '«Не знаю, придёт ли он» – это czy, а не jeżeli: nie wiem, czy przyjdzie.',
      'In “I don’t know if he’s coming” use czy, not jeżeli: nie wiem, czy przyjdzie.',
    ]
  ),
  zaraz: page(
    [
      'Nie w tej sekundzie, ale bardzo szybko: za minutę, za pięć.',
      'Не сию секунду, но очень скоро: через минуту, через пять.',
      'Not this very second, but very soon: in a minute or in five.',
    ],
    [
      ['*zaraz* przyjdę', 'сейчас приду', 'I’ll be right there'],
      ['*zaraz* po pracy', 'сразу после работы', 'right after work'],
      ['*zaraz* za rogiem', 'сразу за углом', 'just around the corner'],
      ['film *zaraz* się zacznie', 'фильм сейчас начнётся', 'the film is about to start'],
    ],
    [
      [
        'Proszę chwilę zaczekać, lekarz *zaraz* panią przyjmie.',
        'Подождите минутку, врач вас сейчас примет.',
        'Please wait a moment, the doctor will see you shortly.',
      ],
      [
        'Apteka jest *zaraz* obok poczty.',
        'Аптека сразу рядом с почтой.',
        'The pharmacy is right next to the post office.',
      ],
      [
        'Syn woła z pokoju: „*Zaraz*!”, czyli naczynia zmywam ja.',
        'Сын кричит из комнаты: «Сейчас!» – значит, посуду мою я.',
        'My son shouts “In a minute!” from his room, which means I’m doing the dishes.',
      ],
    ],
    [
      ['*zaraz* wracam', 'сейчас вернусь', 'I’ll be right back'],
      ['*zaraz* potem', 'сразу после этого', 'right after that'],
    ],
    [
      '«Сейчас» как «в эту минуту» – teraz: teraz pracuję. Zaraz – это то, что будет вот-вот: zaraz skończę.',
      'For “now, at this moment” use teraz: teraz pracuję. Zaraz is for what is just about to happen: zaraz skończę.',
    ]
  ),
  mało: page(
    [
      'Mniej, niż potrzeba albo niż zwykle. Przeciwieństwo „dużo”.',
      'Меньше, чем нужно или чем обычно. Противоположность – dużo.',
      'Less than you need or than usual. The opposite is dużo.',
    ],
    [
      ['mamy *mało* czasu', 'у нас мало времени', 'we don’t have much time'],
      ['za *mało* soli', 'слишком мало соли', 'too little salt'],
      ['*mało* kto o tym wie', 'мало кто об этом знает', 'hardly anybody knows about it'],
      ['*mało* znany aktor', 'малоизвестный актёр', 'a little-known actor'],
      ['*mało* zarabiać', 'мало зарабатывать', 'not to earn much'],
    ],
    [
      [
        'We wtorki rano na basenie jest *mało* ludzi.',
        'По вторникам утром в бассейне мало людей.',
        'There aren’t many people at the pool on Tuesday mornings.',
      ],
      [
        'Piję za *mało* wody i za dużo kawy.',
        'Я пью слишком мало воды и слишком много кофе.',
        'I drink too little water and too much coffee.',
      ],
      [
        'W szafie jest *mało* miejsca, a ja nie mam się w co ubrać.',
        'В шкафу мало места, а надеть мне нечего.',
        'There’s hardly any room in my wardrobe, and I have nothing to wear.',
      ],
    ],
    [
      ['*mało* tego', 'мало того', 'and that’s not all'],
      ['o *mało* nie zaspałam', 'я чуть не проспала', 'I nearly overslept'],
    ]
  ),
  dokładnie: page(
    [
      'Co do minuty, co do grama. Także uważnie, bez pomijania niczego.',
      'Минута в минуту, грамм в грамм. А ещё внимательно, ничего не пропуская.',
      'To the minute, to the gram. Also with care, leaving nothing out.',
    ],
    [
      ['*dokładnie* o ósmej', 'ровно в восемь', 'at eight on the dot'],
      ['*dokładnie* tak', 'именно так', 'exactly'],
      [
        '*dokładnie* przeczytaj umowę',
        'внимательно прочитай договор',
        'read the contract carefully',
      ],
      ['nie wiem *dokładnie*', 'точно не знаю', 'I don’t know exactly'],
      ['*dokładnie* taki sam', 'точно такой же', 'exactly the same'],
    ],
    [
      ['Gdzie *dokładnie* pana boli?', 'Где именно у вас болит?', 'Where exactly does it hurt?'],
      [
        'Zęby trzeba myć *dokładnie*, przez dwie minuty.',
        'Зубы надо чистить тщательно, две минуты.',
        'You should brush your teeth thoroughly, for two minutes.',
      ],
      [
        'Karolina ma *dokładnie* jedną piosenkę na zjedzenie kanapki.',
        'У Каролины ровно одна песня на то, чтобы съесть бутерброд.',
        'Karolina has exactly the length of one song to eat her sandwich.',
      ],
    ],
    [
      ['*dokładnie* w tym momencie', 'именно в этот момент', 'at that very moment'],
      ['*dokładnie* odwrotnie', 'ровно наоборот', 'quite the opposite'],
    ]
  ),
  żona: page(
    [
      'Kobieta, z którą ktoś wziął ślub.',
      'Женщина, на которой кто-то женат.',
      'The woman somebody is married to.',
    ],
    [
      ['moja *żona*', 'моя жена', 'my wife'],
      ['był z *żoną* w teatrze', 'он был с женой в театре', 'he was at the theatre with his wife'],
      [
        'przedstawił nam swoją *żonę*',
        'он познакомил нас со своей женой',
        'he introduced his wife to us',
      ],
      [
        'powiedz *żonie*, że się spóźnisz',
        'скажи жене, что опоздаешь',
        'tell your wife you’ll be late',
      ],
      ['prezent dla *żony*', 'подарок жене', 'a present for one’s wife'],
    ],
    [
      [
        'Przyjdę na wesele z *żoną* i dwójką dzieci.',
        'Я приду на свадьбу с женой и двумя детьми.',
        'I’m coming to the wedding with my wife and two children.',
      ],
      [
        '*Żona* jest w delegacji, więc dzieci trzeci dzień jedzą naleśniki.',
        'Жена в командировке, поэтому дети третий день едят блинчики.',
        'My wife is away on business, so the children are on their third day of pancakes.',
      ],
      [
        'Swoją *żonę* poznał w kolejce po paszport. Stali tam trzy godziny.',
        'Свою жену он встретил в очереди за паспортом. Они простояли там три часа.',
        'He met his wife in the queue for a passport. They stood there for three hours.',
      ],
    ],
    [
      ['była *żona*', 'бывшая жена', 'an ex-wife'],
      ['mąż i *żona*', 'муж и жена', 'husband and wife'],
    ],
    [
      'Жениться на ком-то – ożenić się z и творительный: ożenił się z koleżanką z pracy.',
      'In Polish a man marries “with” somebody: ożenił się z koleżanką z pracy.',
    ]
  ),
  umrzeć: page(
    [
      'Przestać żyć. W gazetach i w urzędach częściej przeczytasz „zmarł”.',
      'Перестать жить. В газетах и документах чаще пишут zmarł, а о погибших в аварии – zginął.',
      'To stop living. Newspapers and documents prefer zmarł, and zginął is for people killed in an accident.',
    ],
    [
      ['*umrzeć* ze starości', 'умереть от старости', 'to die of old age'],
      ['*umarł* w szpitalu', 'он умер в больнице', 'he died in hospital'],
      [
        '*umarła* w wieku stu lat',
        'она умерла в возрасте ста лет',
        'she died at the age of a hundred',
      ],
      [
        'bohater *umiera* w ostatniej scenie',
        'герой умирает в последней сцене',
        'the hero dies in the last scene',
      ],
      ['*umieram* z głodu', 'умираю с голоду', 'I’m starving'],
    ],
    [
      [
        'Jej dziadek *umarł* w zeszłym roku i bardzo jej go brakuje.',
        'Её дедушка умер в прошлом году, и ей его очень не хватает.',
        'Her grandfather died last year and she misses him very much.',
      ],
      [
        'W tej powieści król *umiera* już w pierwszym rozdziale.',
        'В этом романе король умирает уже в первой главе.',
        'In this novel the king dies in the very first chapter.',
      ],
      [
        'Na lekcji biologii dzieci zapytały, dlaczego ludzie *umierają*.',
        'На уроке биологии дети спросили, почему люди умирают.',
        'In the biology lesson the children asked why people die.',
      ],
    ],
    [
      ['*umierać* ze strachu', 'умирать от страха', 'to be scared to death'],
      ['*umierać* z nudów', 'умирать от скуки', 'to be bored to death'],
    ],
    [
      'От болезни – umrzeć na и винительный: umarł na zapalenie płuc. От голода или старости – z и родительный: z głodu.',
      'With an illness it’s na and the accusative: umarł na zapalenie płuc. With hunger or old age it’s z and the genitive: z głodu.',
    ]
  ),
  źle: page(
    [
      'Nie tak, jak trzeba. Przeciwieństwo „dobrze”.',
      'Не так, как надо. Противоположность – dobrze, а «хуже» будет gorzej.',
      'Not the way it should be. The opposite is dobrze, and “worse” is gorzej.',
    ],
    [
      ['*źle* się czuję', 'я плохо себя чувствую', 'I don’t feel well'],
      ['*źle* mnie zrozumieli', 'меня неправильно поняли', 'they got me wrong'],
      ['*źle* skręciliśmy', 'мы не туда свернули', 'we took a wrong turn'],
      [
        'to *źle*, że nie dzwoni',
        'плохо, что он не звонит',
        'it’s a bad sign that he isn’t calling',
      ],
    ],
    [
      [
        'Od rana *źle* się czuję, więc dziś zostaję w domu.',
        'Мне с утра нехорошо, поэтому сегодня я остаюсь дома.',
        'I’ve been feeling unwell since this morning, so I’m staying at home today.',
      ],
      [
        'Trzy razy *źle* wpisałam hasło i teraz komputer mnie nie zna.',
        'Я трижды неправильно ввела пароль, и теперь компьютер меня знать не хочет.',
        'I typed the password wrong three times and now the computer doesn’t know me.',
      ],
      [
        'Pan Rudek mówi, że „nie jest *źle*”. W jego ustach to komplement.',
        'Рудек говорит, что «неплохо». В его устах это комплимент.',
        'Rudek says it’s “not bad”. Coming from him, that’s a compliment.',
      ],
    ],
    [
      ['*źle* wychowany', 'невоспитанный', 'bad-mannered'],
      ['*źle* się skończyć', 'плохо кончиться', 'to end badly'],
    ]
  ),
  'dowiedzieć się': page(
    [
      'Zdobyć informację, której wcześniej się nie miało.',
      'Получить информацию, которой раньше не было: спросить, прочитать, услышать.',
      'To get a piece of information you didn’t have before, by asking, reading or hearing it.',
    ],
    [
      ['*dowiedziałam się* z gazety', 'я узнала из газеты', 'I learned it from the newspaper'],
      ['*dowiem się* jutro', 'я узнаю завтра', 'I’ll find out tomorrow'],
      ['*dowiedz się*, ile to kosztuje', 'узнай, сколько это стоит', 'find out how much it costs'],
      [
        '*dowiadujemy się* wszystkiego ostatni',
        'мы всё узнаём последними',
        'we’re always the last to know',
      ],
      ['chcę *się dowiedzieć* prawdy', 'я хочу узнать правду', 'I want to find out the truth'],
    ],
    [
      [
        'Gdzie mogę *się dowiedzieć*, czy paszport jest gotowy?',
        'Где можно узнать, готов ли паспорт?',
        'Where can I find out if my passport is ready?',
      ],
      [
        'Cały blok *dowiedział się* o moim egzaminie, bo tata zadzwonił tylko do cioci.',
        'Весь дом узнал о моём экзамене, потому что папа позвонил только тёте.',
        'The whole building found out about my exam because Dad rang only my aunt.',
      ],
      [
        'O zmianie peronu *dowiadujemy się* zwykle minutę przed odjazdem.',
        'О смене платформы мы обычно узнаём за минуту до отправления.',
        'We usually find out about a platform change a minute before departure.',
      ],
    ],
    [
      ['*dowiedzieć się* czegoś nowego', 'узнать что-то новое', 'to learn something new'],
      ['*dowiedzieć się* od znajomych', 'узнать от знакомых', 'to hear from friends'],
    ],
    [
      'Узнать новость – dowiedzieć się, а узнать человека на улице – poznać или rozpoznać.',
      'You learn a fact in the genitive or with o: dowiedziałam się prawdy, dowiedziałam się o zmianie. “They’ll find out” is dowiedzą się.',
    ]
  ),
  'zajmować się': page(
    [
      'Poświęcać czemuś czas: pracy, domowi, dziecku.',
      'Уделять чему-то время: работе, дому, делу. О ребёнке – присматривать.',
      'To give your time to something: a job, a home, a problem. With a child, to look after.',
    ],
    [
      ['czym pan *się zajmuje*?', 'чем вы занимаетесь?', 'what do you do for a living?'],
      ['*zajmuję się* domem', 'я занимаюсь домом', 'I look after the house'],
      ['*zajmę się* tym jutro', 'я займусь этим завтра', 'I’ll deal with it tomorrow'],
      ['*zajmij się* sobą', 'займись собой', 'mind your own business'],
      ['*zajęła się* gośćmi', 'она занялась гостями', 'she looked after the guests'],
    ],
    [
      [
        'Proszę się nie martwić, *zajmę się* pani sprawą jeszcze dziś.',
        'Не волнуйтесь, я займусь вашим делом сегодня же.',
        'Don’t worry, I’ll deal with your case today.',
      ],
      [
        'Nasza fundacja *zajmuje się* ochroną przyrody.',
        'Наш фонд занимается охраной природы.',
        'Our foundation works in nature conservation.',
      ],
      [
        'Kiedy Szarlotka piecze, Teodor *zajmuje się* próbowaniem i chwaleniem.',
        'Когда Шарлотка печёт, Теодор отвечает за дегустацию и похвалы.',
        'When Szarlotka bakes, Teodor is in charge of tasting and praise.',
      ],
    ],
    [
      ['*zająć się* czymś innym', 'заняться чем-нибудь другим', 'to do something else'],
      ['*zajmować się* dziećmi', 'сидеть с детьми', 'to look after the children'],
    ],
    [
      'Заниматься спортом – uprawiać sport, а польским языком – uczyć się polskiego. Zajmować się – о работе, деле, заботе.',
      'The thing you deal with goes in the instrumental, with no preposition: zajmuję się domem.',
    ]
  ),
  sytuacja: page(
    [
      'Wszystko, co się teraz dzieje: kto, gdzie i z jakim kłopotem.',
      'То, что сейчас происходит, и то, как всё складывается.',
      'What is happening at the moment and how things stand.',
    ],
    [
      ['trudna *sytuacja*', 'трудная ситуация', 'a difficult situation'],
      ['w tej *sytuacji*', 'в этой ситуации', 'in this situation'],
      ['wyjaśnić *sytuację*', 'объяснить, что случилось', 'to explain what happened'],
      ['panować nad *sytuacją*', 'владеть ситуацией', 'to have things under control'],
      ['zabawne *sytuacje* w pracy', 'забавные случаи на работе', 'funny situations at work'],
    ],
    [
      [
        'W takiej *sytuacji* najlepiej zadzwonić pod sto dwanaście.',
        'В такой ситуации лучше всего звонить по номеру 112.',
        'In a situation like this it’s best to call 112.',
      ],
      [
        'Rozumiem pani *sytuację*, ale potrzebuję jeszcze jednego zaświadczenia.',
        'Я понимаю вашу ситуацию, но мне нужна ещё одна справка.',
        'I understand your situation, but I need one more certificate.',
      ],
      [
        'Ciasto się przypaliło, więc Szarlotka uratowała *sytuację* czekoladą.',
        'Пирог подгорел, и Шарлотка спасла положение шоколадом.',
        'The cake got burnt, so Szarlotka saved the day with chocolate.',
      ],
    ],
    [
      ['*sytuacja* finansowa', 'финансовое положение', 'a financial situation'],
      ['wyjście z *sytuacji*', 'выход из положения', 'a way out'],
    ]
  ),
  dzwonić: page(
    [
      'Łączyć się z kimś przez telefon. Tak samo robi budzik i dzwonek do drzwi.',
      'Набирать чей-то номер. Так же говорят о будильнике и о звонке в дверь.',
      'To phone somebody. An alarm clock and a doorbell do it too.',
    ],
    [
      ['*zadzwonię* do ciebie wieczorem', 'я позвоню тебе вечером', 'I’ll call you in the evening'],
      ['*zadzwoń* do mamy', 'позвони маме', 'call your mum'],
      ['budzik *dzwoni* o szóstej', 'будильник звонит в шесть', 'the alarm goes off at six'],
      ['ktoś *dzwonił* do drzwi', 'кто-то звонил в дверь', 'somebody rang the doorbell'],
      ['nie *dzwoń* po dziesiątej', 'не звони после десяти', 'don’t call after ten'],
    ],
    [
      [
        '*Dzwonię* w sprawie ogłoszenia o mieszkaniu.',
        'Я звоню по объявлению о квартире.',
        'I’m calling about the flat you advertised.',
      ],
      [
        'Nie mogę teraz rozmawiać, *zadzwonię* za pół godziny.',
        'Сейчас не могу говорить, перезвоню через полчаса.',
        'I can’t talk now, I’ll call you in half an hour.',
      ],
      [
        'Kurier *zadzwonił*, że jest pod domem. Ja też jestem, tylko pod innym.',
        'Курьер позвонил и сказал, что он у дома. Я тоже у дома, только у другого.',
        'The courier rang to say he was outside the house. So am I, only it’s a different one.',
      ],
    ],
    [
      ['*dzwonić* do lekarza', 'звонить врачу', 'to call the doctor'],
      ['*zadzwonić* pod numer', 'позвонить по номеру', 'to call a number'],
    ],
    [
      'Позвонить кому-то – zadzwonić do и родительный: zadzwoń do mnie, а не „zadzwoń mi”.',
      'In Polish you call “to” somebody, do with the genitive: zadzwoń do mnie, call me.',
    ]
  ),
  między: page(
    [
      'Kiedy coś jest z obu stron. Tak mówimy o miejscu, o czasie i o ludziach.',
      'Когда что-то есть с обеих сторон. Так говорят о месте, о времени и об отношениях.',
      'With something on both sides. It works for places, times and people.',
    ],
    [
      ['*między* domem a pracą', 'между домом и работой', 'between home and work'],
      ['*między* ósmą a dziewiątą', 'между восемью и девятью', 'between eight and nine'],
      ['*między* nami', 'между нами', 'between you and me'],
      ['różnica *między* nimi', 'разница между ними', 'the difference between them'],
      ['przerwa *między* lekcjami', 'перемена между уроками', 'a break between lessons'],
    ],
    [
      [
        'Lekarz przyjmuje *między* dziesiątą a czternastą.',
        'Врач принимает с десяти до двух.',
        'The doctor sees patients between ten and two.',
      ],
      [
        'Pociąg *między* Warszawą a Krakowem jedzie około dwóch i pół godziny.',
        'Поезд между Варшавой и Краковом идёт около двух с половиной часов.',
        'The train between Warsaw and Kraków takes about two and a half hours.',
      ],
      [
        'W samolocie siedziałam *między* panem, który chrapał, a dzieckiem, które to komentowało.',
        'В самолёте я сидела между мужчиной, который храпел, и ребёнком, который это комментировал.',
        'On the plane I sat between a man who was snoring and a child who was commenting on it.',
      ],
    ],
    [
      ['*między* innymi', 'в том числе, среди прочего', 'among other things'],
      ['czytać *między* wierszami', 'читать между строк', 'to read between the lines'],
    ],
    [
      '«Между А и Б» – między A a B: второе слово обычно присоединяют через a, а не i: między domem a pracą.',
      '“Between A and B” is usually między A a B, with a rather than i: między domem a pracą.',
    ]
  ),
  facet: page(
    [
      'Mężczyzna, ale na luzie, w rozmowie. W urzędzie powiedz „pan” albo „mężczyzna”.',
      'Мужчина, но по-простому, в разговоре. В официальной речи – mężczyzna или pan.',
      'A man, in casual conversation. In formal speech say mężczyzna or pan.',
    ],
    [
      ['fajny *facet*', 'классный парень', 'a nice guy'],
      ['znam tego *faceta*', 'я знаю этого мужика', 'I know that guy'],
      [
        'rozmawiała z jakimś *facetem*',
        'она говорила с каким-то мужчиной',
        'she was talking to some guy',
      ],
      ['dwóch *facetów* w garniturach', 'двое мужчин в костюмах', 'two guys in suits'],
      ['*faceci* też płaczą', 'мужчины тоже плачут', 'guys cry too'],
    ],
    [
      [
        'Ten *facet* w czapce stał przed nami w kolejce.',
        'Этот мужик в кепке стоял в очереди перед нами.',
        'The guy in the cap was ahead of us in the queue.',
      ],
      [
        'Dwaj *faceci* niosą lodówkę, a trzeci mówi im, gdzie są schody.',
        'Двое мужиков несут холодильник, а третий рассказывает им, где лестница.',
        'Two guys are carrying a fridge while a third tells them where the stairs are.',
      ],
      [
        'Dzejson to *facet*, który podnosi sto kilo i wzrusza się na reklamach.',
        'Джейсон – парень, который поднимает сто кило и плачет над рекламой.',
        'Dzejson is the kind of guy who lifts a hundred kilos and gets emotional over adverts.',
      ],
    ],
    [
      ['równy *facet*', 'свой парень', 'a decent guy'],
      ['jakiś *facet*', 'какой-то мужик', 'some guy'],
    ]
  ),
  potrafić: page(
    [
      'Wiesz, jak coś zrobić, i to ci wychodzi.',
      'Знать, как что-то сделать, и справляться с этим. Почти то же, что umieć.',
      'To know how to do something and manage it. Nearly the same as umieć.',
    ],
    [
      ['*potrafię* pływać', 'я умею плавать', 'I can swim'],
      ['nie *potrafiła* odpowiedzieć', 'она не смогла ответить', 'she couldn’t answer'],
      ['*potrafisz* to naprawić?', 'ты сможешь это починить?', 'can you fix it?'],
      [
        '*potrafią* śmiać się z siebie',
        'они умеют смеяться над собой',
        'they can laugh at themselves',
      ],
      ['nikt tego nie *potrafi*', 'никто этого не умеет', 'nobody can do it'],
    ],
    [
      [
        'Nie *potrafię* wytłumaczyć tego po polsku, ale mogę pokazać.',
        'Не могу объяснить это по-польски, но могу показать.',
        'I can’t explain it in Polish, but I can show you.',
      ],
      [
        'Mój syn *potrafi* już sam przygotować śniadanie.',
        'Мой сын уже умеет сам готовить завтрак.',
        'My son can already make his own breakfast.',
      ],
      [
        'Profesor *potrafi* zgubić się w windzie.',
        'Профессор способен заблудиться в лифте.',
        'The professor is capable of getting lost in a lift.',
      ],
    ],
    [
      ['*potrafić* słuchać', 'уметь слушать', 'to be a good listener'],
      ['najlepiej, jak *potrafię*', 'как только могу', 'as best I can'],
    ],
    [
      'Это про умение, а не про возможность. «Можешь прийти в пятницу?» – możesz przyjść w piątek?',
      'It’s about skill, not about time or permission. “Can you come on Friday?” is możesz przyjść w piątek?',
    ]
  ),
  książka: page(
    [
      'Kartki z tekstem w okładce, do czytania.',
      'Страницы с текстом под обложкой. Так говорят и об электронной, и об аудиокниге.',
      'Pages of text inside a cover. An e-book or an audiobook is one too.',
    ],
    [
      ['ciekawa *książka*', 'интересная книга', 'an interesting book'],
      ['czytać *książkę*', 'читать книгу', 'to read a book'],
      ['iść spać z *książką*', 'ложиться спать с книгой', 'to go to bed with a book'],
      ['półka na *książki*', 'полка для книг', 'a bookshelf'],
      ['scena w *książce*', 'сцена в книге', 'a scene in the book'],
    ],
    [
      [
        'Oddaj *książki* do biblioteki, termin mija w piątek.',
        'Верни книги в библиотеку, срок истекает в пятницу.',
        'Take the books back to the library, they’re due on Friday.',
      ],
      [
        '*Książka* była lepsza niż film, bo sam decydowałem, jak wygląda smok.',
        'Книга была лучше фильма: я сам решал, как выглядит дракон.',
        'The book was better than the film because I got to decide what the dragon looked like.',
      ],
      [
        'W wakacje przeczytałam pięć *książek*, w tym jedną kucharską.',
        'За каникулы я прочитала пять книг, в том числе одну кулинарную.',
        'I read five books over the holidays, including a cookbook.',
      ],
    ],
    [
      ['*książka* kucharska', 'кулинарная книга', 'a cookbook'],
      ['*książka* dla dzieci', 'детская книга', 'a children’s book'],
    ]
  ),
  zmiana: page(
    [
      'Coś jest teraz inne niż przedtem. Także część dnia pracy w fabryce albo w szpitalu.',
      'Что-то стало не таким, как раньше. А ещё рабочая смена, например ночная.',
      'Something is different from before. Also a shift at work, for example a night shift.',
    ],
    [
      ['*zmiana* pracy', 'смена работы', 'a change of job'],
      ['nie lubię *zmian*', 'я не люблю перемен', 'I don’t like change'],
      ['potrzebujemy *zmiany*', 'нам нужны перемены', 'we need a change'],
      ['pracuję na nocną *zmianę*', 'я работаю в ночную смену', 'I work the night shift'],
      ['po *zmianie* adresu', 'после смены адреса', 'after a change of address'],
    ],
    [
      [
        'Proszę zgłosić w banku *zmianę* numeru telefonu.',
        'Сообщите, пожалуйста, в банк о смене номера телефона.',
        'Please tell the bank about your change of phone number.',
      ],
      [
        'Mam dziś ranną *zmianę*, kończę o czternastej.',
        'У меня сегодня утренняя смена, заканчиваю в два.',
        'I’m on the morning shift today, I finish at two.',
      ],
      [
        'Karolina przesunęła kanapę o metr i ogłosiła *zmianę* w życiu.',
        'Каролина передвинула диван на метр и объявила о переменах в жизни.',
        'Karolina moved the sofa by a metre and announced a change in her life.',
      ],
    ],
    [
      ['*zmiana* planów', 'изменение планов', 'a change of plans'],
      ['*zmiana* na lepsze', 'перемена к лучшему', 'a change for the better'],
    ],
    [
      'Измена в любви – zdrada, а zmiana – просто «изменение» или «смена».',
      'Na zmianę on its own is “in turns”: gotujemy na zmianę. With an adjective it’s a shift: pracuję na nocną zmianę.',
    ]
  ),
  firma: page(
    [
      'Ludzie, którzy razem coś produkują albo sprzedają, żeby zarobić.',
      'Организация, которая что-то производит или продаёт. По-русски чаще «компания».',
      'An organisation that makes or sells something to earn money.',
    ],
    [
      ['prowadzić *firmę*', 'вести бизнес', 'to run a company'],
      ['pracować w dużej *firmie*', 'работать в большой компании', 'to work for a big company'],
      ['właściciel *firmy*', 'владелец фирмы', 'the owner of a company'],
      ['współpracuję z tą *firmą*', 'я сотрудничаю с этой фирмой', 'I work with this company'],
      ['kilka małych *firm*', 'несколько небольших компаний', 'several small companies'],
    ],
    [
      [
        'W naszej *firmie* dwa dni w tygodniu można pracować z domu.',
        'В нашей компании можно два дня в неделю работать из дома.',
        'In our company you can work from home two days a week.',
      ],
      [
        'Teść założył *firmę* w garażu i dlatego auto moknie na ulicy.',
        'Тесть открыл фирму в гараже, поэтому машина мокнет на улице.',
        'My father-in-law set up a company in the garage, so now the car gets rained on in the street.',
      ],
      [
        'Ta kawa jest na koszt *firmy*, bo długo pani czekała.',
        'Этот кофе за счёт заведения: вы долго ждали.',
        'This coffee is on the house, since you’ve had a long wait.',
      ],
    ],
    [
      ['*firma* rodzinna', 'семейная фирма', 'a family business'],
      ['*firma* sprzątająca', 'клининговая компания', 'a cleaning company'],
    ],
    [
      'Компания друзей – towarzystwo или paczka znajomych. А kompania – это обычно рота в армии.',
      'You work “in” a company: pracuję w firmie. And kompania is usually a company of soldiers, not a business.',
    ]
  ),
  jakby: page(
    [
      'Coś tak wygląda, ale nie wiadomo, czy tak jest.',
      'Похоже на правду, но это не так. В разговоре ещё и «вроде», «типа».',
      'It looks that way, but it isn’t so. In casual speech also “sort of”.',
    ],
    [
      ['wygląda, *jakby* spał', 'он выглядит так, будто спит', 'he looks as if he were asleep'],
      [
        'to *jakby* inny człowiek',
        'он словно другой человек',
        'it’s as if he were a different person',
      ],
      [
        'mówi, *jakby* wszystko wiedział',
        'он говорит так, будто всё знает',
        'he talks as if he knew everything',
      ],
      ['*jakby* co, dzwoń', 'если что, звони', 'if anything comes up, call me'],
      [
        '*jakby* ktoś pytał, nie ma mnie',
        'если кто спросит, меня нет',
        'if anybody asks, I’m not here',
      ],
    ],
    [
      [
        'Pachnie, *jakby* coś się przypalało, sprawdź piekarnik.',
        'Пахнет, как будто что-то горит, проверь духовку.',
        'It smells as if something’s burning, check the oven.',
      ],
      [
        'Na dworze jest tak ciepło, *jakby* to był maj.',
        'На улице так тепло, словно уже май.',
        'It’s as warm outside as if it were May.',
      ],
      [
        'Profesor wita się ze mną, *jakby* widział mnie pierwszy raz. Czwarty raz dzisiaj.',
        'Профессор здоровается со мной, будто видит меня впервые. Сегодня уже в четвёртый раз.',
        'The professor greets me as if he had never seen me before. For the fourth time today.',
      ],
    ],
    [
      ['*jakby* nigdy nic', 'как ни в чём не бывало', 'as if nothing had happened'],
      ['tak *jakby*', 'вроде как', 'sort of'],
    ],
    [
      'Личное окончание приклеивается к этому слову, а глагол остаётся в прошедшем: jakbym wiedział, jakbyś wiedział.',
      'The personal ending sticks to this word and the verb stays in the past: jakbym wiedział, jakbyś wiedział.',
    ]
  ),
  cześć: page(
    [
      'Słowo na powitanie i na pożegnanie, do osób, z którymi jesteś na „ty”.',
      'Говорят и при встрече, и при прощании, но только тем, с кем на «ты».',
      'You say it both when you meet and when you part, but only to people you’re on first-name terms with.',
    ],
    [
      ['*cześć*, co słychać?', 'привет, как дела?', 'hi, how are things?'],
      ['*cześć*, do jutra!', 'пока, до завтра!', 'bye, see you tomorrow!'],
      [
        'pomnik ku *czci* powstańców',
        'памятник в честь повстанцев',
        'a monument in honour of the insurgents',
      ],
      [
        'mówić o kimś z *czcią*',
        'говорить о ком-то с благоговением',
        'to speak of somebody with reverence',
      ],
      ['powiedz babci *cześć*', 'поздоровайся с бабушкой', 'say hi to Grandma'],
    ],
    [
      [
        '*Cześć*, jestem nowa, czy to miejsce jest wolne?',
        'Привет, я новенькая, здесь свободно?',
        'Hi, I’m new here, is this seat free?',
      ],
      [
        'Muszę lecieć, *cześć*, zobaczymy się w czwartek!',
        'Мне пора бежать, пока, увидимся в четверг!',
        'I’ve got to run, bye, see you on Thursday!',
      ],
      [
        'Na rynku jest tablica ku *czci* założyciela miasta.',
        'На рыночной площади есть доска в честь основателя города.',
        'There’s a plaque in the market square in honour of the founder of the city.',
      ],
    ],
    [
      ['*cześć* wszystkim', 'всем привет', 'hi everybody'],
      ['no to *cześć*', 'ну, пока', 'right, bye then'],
    ],
    [
      'Начальнику, врачу и незнакомым говорят не cześć, а dzień dobry. «Честь» как достоинство – это honor.',
      'To a boss, a doctor or a stranger say dzień dobry instead. In set phrases cześć still means honour: ku czci.',
    ]
  ),
  następny: page(
    [
      'Ten, który jest zaraz po tym.',
      'Тот, что идёт сразу после этого.',
      'The one that comes right after this one.',
    ],
    [
      ['*następny* przystanek', 'следующая остановка', 'the next stop'],
      ['*następna* osoba, proszę', 'следующий, пожалуйста', 'next, please'],
      ['*następne* pytanie', 'следующий вопрос', 'the next question'],
      ['w *następnym* tygodniu', 'на следующей неделе', 'next week'],
      ['do *następnego* razu', 'до следующего раза', 'until next time'],
    ],
    [
      [
        'Wysiadamy na *następnym* przystanku.',
        'Выходим на следующей остановке.',
        'We’re getting off at the next stop.',
      ],
      [
        'W *następną* sobotę nie pracujemy, sklep będzie zamknięty.',
        'В следующую субботу мы не работаем, магазин будет закрыт.',
        'We’re not open next Saturday, the shop will be closed.',
      ],
      [
        'Dzejson skończył strzyc i krzyczy „*następny*!”, choć w salonie został tylko listonosz.',
        'Джейсон закончил стрижку и кричит «следующий!», хотя в салоне остался только почтальон.',
        'Dzejson finishes a haircut and shouts “Next!”, although the only person left in the salon is the postman.',
      ],
    ],
    [
      ['*następnym* razem', 'в следующий раз', 'next time'],
      ['*następnego* dnia', 'на следующий день', 'the next day'],
    ],
    [
      'По-русски «на неделе», по-польски w: w następnym tygodniu или w przyszłym tygodniu.',
      'English drops the preposition, Polish needs w: next week is w następnym tygodniu or w przyszłym tygodniu.',
    ]
  ),
  dobro: page(
    [
      'To, co jest dobre i uczciwe. Także czyjaś korzyść: mówię to dla twojego dobra.',
      'То, что хорошо и правильно. А ещё чья-то польза: dla twojego dobra – ради твоего блага.',
      'What is good and right. Also somebody’s benefit: dla twojego dobra, for your own good.',
    ],
    [
      ['*dobro* i zło', 'добро и зло', 'good and evil'],
      ['dla *dobra* dziecka', 'ради блага ребёнка', 'for the good of the child'],
      ['odpłacić *dobrem* za zło', 'отплатить добром за зло', 'to repay evil with good'],
      ['opowieść o *dobru* i złu', 'рассказ о добре и зле', 'a story about good and evil'],
      [
        'produkcja *dóbr* i usług',
        'производство товаров и услуг',
        'the production of goods and services',
      ],
    ],
    [
      [
        'Mówię ci to dla twojego *dobra*: nie jedz tej zupy, gotował Teodor.',
        'Говорю это для твоего же блага: не ешь этот суп, его варил Теодор.',
        'I’m telling you this for your own good: don’t eat that soup, Teodor made it.',
      ],
      [
        'Sąd bierze pod uwagę przede wszystkim *dobro* dziecka.',
        'Суд прежде всего учитывает интересы ребёнка.',
        'The court considers the good of the child above all.',
      ],
      [
        'Razem zrobiliśmy dużo *dobra*: zebraliśmy pieniądze na nową karetkę.',
        'Вместе мы сделали много добра: собрали деньги на новую скорую.',
        'Together we did a lot of good: we raised the money for a new ambulance.',
      ],
    ],
    [
      ['*dobro* wspólne', 'общее благо', 'the common good'],
      ['czynić *dobro*', 'творить добро', 'to do good'],
    ]
  ),
  miłość: page(
    [
      'Bardzo silne, ciepłe uczucie do kogoś albo do czegoś.',
      'Очень сильное тёплое чувство к кому-то или к чему-то.',
      'A very strong, warm feeling for somebody or something.',
    ],
    [
      ['*miłość* do muzyki', 'любовь к музыке', 'a love of music'],
      ['piosenka o *miłości*', 'песня о любви', 'a song about love'],
      ['gotować z *miłością*', 'готовить с любовью', 'to cook with love'],
      ['wyznać komuś *miłość*', 'признаться кому-то в любви', 'to tell somebody you love them'],
    ],
    [
      [
        'Przeprowadził się do Gdańska z *miłości*, a został z powodu morza.',
        'Он переехал в Гданьск из-за любви, а остался из-за моря.',
        'He moved to Gdańsk for love and stayed for the sea.',
      ],
      [
        'To film o *miłości* dwojga nauczycieli z małego miasta.',
        'Это фильм о любви двух учителей из маленького города.',
        'It’s a film about the love between two teachers from a small town.',
      ],
      [
        'Jej wielką *miłością* jest kolej, ma nawet czapkę konduktora.',
        'Её большая любовь – железная дорога, у неё даже есть фуражка кондуктора.',
        'Railways are her great love, she even has a conductor’s cap.',
      ],
    ],
    [
      ['pierwsza *miłość*', 'первая любовь', 'first love'],
      ['*miłość* od pierwszego wejrzenia', 'любовь с первого взгляда', 'love at first sight'],
    ],
    [
      'Любовь к кому-то – miłość do и родительный: miłość do dzieci. А miło – это просто «приятно».',
      'Love of or for something is miłość do with the genitive: miłość do muzyki. And miło just means “nice, pleasant”.',
    ]
  ),
  przypadek: page(
    [
      'Coś, czego nikt nie planował. Także forma słowa w gramatyce, na przykład dopełniacz.',
      'То, чего никто не планировал. А ещё падеж в грамматике.',
      'Something nobody planned. Also a case in grammar, such as the genitive.',
    ],
    [
      ['przez *przypadek*', 'случайно', 'by accident'],
      ['w *przypadku* choroby', 'в случае болезни', 'in case of illness'],
      ['*przypadkiem* usłyszałam', 'я случайно услышала', 'I happened to hear it'],
      ['polski ma siedem *przypadków*', 'в польском семь падежей', 'Polish has seven cases'],
      ['bywają takie *przypadki*', 'такие случаи бывают', 'such cases do happen'],
    ],
    [
      [
        'W *przypadku* awarii proszę dzwonić na ten numer.',
        'В случае аварии звоните по этому номеру.',
        'In case of a breakdown please call this number.',
      ],
      [
        'Nie masz *przypadkiem* ładowarki do tego laptopa?',
        'У тебя случайно нет зарядки для этого ноутбука?',
        'Do you happen to have a charger for this laptop?',
      ],
      [
        'Dzejson mówi, że moje włosy to trudny *przypadek*, i prosi o drugie nożyczki.',
        'Джейсон говорит, что мои волосы – тяжёлый случай, и просит вторые ножницы.',
        'Dzejson says my hair is a difficult case and asks for a second pair of scissors.',
      ],
    ],
    [
      ['w większości *przypadków*', 'в большинстве случаев', 'in most cases'],
      ['w najgorszym *przypadku*', 'в худшем случае', 'in the worst case'],
    ],
    [
      '«На всякий случай» – na wszelki wypadek, а удобный случай, шанс – okazja.',
      '“Just in case” is na wszelki wypadek. A case that a court or an office deals with is sprawa.',
    ]
  ),
  poznać: page(
    [
      'Zobaczyć kogoś pierwszy raz i z nim porozmawiać. Albo wiedzieć, kto to jest, bo już go znasz.',
      'Познакомиться с кем-то или с чем-то. А ещё узнать того, кого уже знаешь.',
      'To get to know somebody or something for the first time. Also to recognise someone you know already.',
    ],
    [
      ['*poznać* nowych ludzi', 'познакомиться с новыми людьми', 'to meet new people'],
      ['*poznałam* ją w pracy', 'я познакомилась с ней на работе', 'I met her at work'],
      ['nie *poznaję* cię', 'я тебя не узнаю', 'I don’t recognise you'],
      [
        'chętnie *poznam* twoją siostrę',
        'с удовольствием познакомлюсь с твоей сестрой',
        'I’d love to meet your sister',
      ],
      [
        '*poznajemy* miasto pieszo',
        'мы знакомимся с городом пешком',
        'we’re getting to know the city on foot',
      ],
    ],
    [
      ['Miło mi panią *poznać*.', 'Приятно с вами познакомиться.', 'Nice to meet you.'],
      [
        'Gdzie *poznali* się twoi rodzice?',
        'Где познакомились твои родители?',
        'Where did your parents meet?',
      ],
      [
        'Bocianę *poznasz* po kapeluszu i po tym, że drżą szyby.',
        'Бочану узнаешь по шляпе и по тому, что дрожат стёкла.',
        'You’ll recognise Bociana by her hat, and by the windows rattling.',
      ],
    ],
    [
      ['*poznać* kogoś bliżej', 'узнать кого-то поближе', 'to get to know somebody better'],
      ['*poznać* po głosie', 'узнать по голосу', 'to recognise by the voice'],
    ],
    [
      'Познакомиться с ней – poznać ją, без z. А узнать новость – dowiedzieć się.',
      'Poznać is only for the first meeting. Meeting a friend for coffee is spotkać się z kimś.',
    ]
  ),
  'bać się': page(
    [
      'Czuć strach, że stanie się coś złego.',
      'Чувствовать страх перед чем-то или за кого-то.',
      'To feel fear that something bad will happen.',
    ],
    [
      ['*boję się* pająków', 'я боюсь пауков', 'I’m afraid of spiders'],
      ['nie *bój się*, nie gryzie', 'не бойся, он не кусается', 'don’t be scared, he doesn’t bite'],
      ['*bała się* latać', 'она боялась летать', 'she was afraid of flying'],
      ['*boimy się* o ciebie', 'мы за тебя боимся', 'we’re worried about you'],
      ['czego *się boisz*?', 'чего ты боишься?', 'what are you afraid of?'],
    ],
    [
      [
        '*Boję się*, że nie zdążymy na pociąg.',
        'Боюсь, мы не успеем на поезд.',
        'I’m afraid we won’t catch the train.',
      ],
      [
        'Kiedyś *bałam się* mówić po polsku, a teraz trudno mi przerwać.',
        'Раньше я боялась говорить по-польски, а теперь меня не остановить.',
        'I used to be afraid to speak Polish, now it’s hard to stop me.',
      ],
      [
        'Duży pies *boi się* małego, bo mały mieszka tu dłużej.',
        'Большой пёс боится маленького, потому что маленький живёт здесь дольше.',
        'The big dog is afraid of the little one, because the little one has lived here longer.',
      ],
    ],
    [
      ['*bać się* o dziecko', 'бояться за ребёнка', 'to fear for your child'],
      ['*bać się* własnego cienia', 'бояться собственной тени', 'to be afraid of your own shadow'],
    ],
    [
      'Бояться за кого-то – bać się o и винительный: boję się o ciebie, а не „za ciebie”.',
      'What you fear is in the genitive: boję się psów. Fearing for somebody is o with the accusative: boję się o ciebie.',
    ]
  ),
  jutro: page(
    [
      'Dzień po dzisiejszym.',
      'Следующий день после сегодняшнего. Прощаясь до завтра, говорят do jutra!',
      'The day after today. If that’s when you’ll meet again, you say do jutra!',
    ],
    [
      ['*jutro* rano', 'завтра утром', 'tomorrow morning'],
      ['*jutro* jest sobota', 'завтра суббота', 'tomorrow is Saturday'],
      ['na *jutro*', 'на завтра', 'for tomorrow'],
      ['może *jutro*?', 'может, завтра?', 'how about tomorrow?'],
    ],
    [
      [
        '*Jutro* mam wolne, więc możemy iść na śniadanie.',
        'Завтра у меня выходной, так что можем пойти позавтракать.',
        'I’m off tomorrow, so we can go out for breakfast.',
      ],
      [
        'Prognoza mówi, że *jutro* będzie mróz.',
        'По прогнозу завтра будет мороз.',
        'The forecast says it’ll be freezing tomorrow.',
      ],
      [
        'Pracę oddajemy *jutro*, więc dziś nagle mam czas umyć okna.',
        'Сдавать работу завтра, поэтому сегодня у меня вдруг нашлось время помыть окна.',
        'The essay is due tomorrow, so today I’ve suddenly found time to wash the windows.',
      ],
    ],
    [
      ['do *jutra*', 'до завтра', 'see you tomorrow'],
      ['*jutro* po południu', 'завтра после обеда', 'tomorrow afternoon'],
    ],
    [
      'Jutro – это «завтра», а не «утро». Утро – rano или poranek, а завтра утром – jutro rano.',
      '“Tomorrow morning” is jutro rano, and “tomorrow’s” is jutrzejszy: jutrzejszy egzamin.',
    ]
  ),
  przecież: page(
    [
      'Przypominasz komuś coś, co on wie albo powinien wiedzieć.',
      'Напоминаешь о том, что собеседник и сам знает или должен знать.',
      'You remind somebody of something they know or should know.',
    ],
    [
      ['*przecież* wiesz', 'ты же знаешь', 'you know that'],
      ['*przecież* to proste', 'это же просто', 'but it’s simple'],
      ['*przecież* ci mówiłam', 'я же тебе говорила', 'I did tell you'],
      ['to *przecież* nie twoja wina', 'это ведь не твоя вина', 'it’s not your fault, after all'],
    ],
    [
      [
        'Nie spiesz się, *przecież* mamy jeszcze godzinę.',
        'Не спеши, у нас ведь ещё час.',
        'Don’t rush, we’ve still got an hour.',
      ],
      [
        '*Przecież* podpisaliśmy umowę, nie może pan teraz zmienić ceny.',
        'Мы же подписали договор, вы не можете теперь менять цену.',
        'But we’ve signed a contract, you can’t change the price now.',
      ],
      [
        'Nie jestem głodny, *przecież* jadłem godzinę temu. Co tak pachnie?',
        'Я не голоден, я же ел час назад. А чем это так пахнет?',
        'I’m not hungry, I ate an hour ago, after all. What’s that lovely smell?',
      ],
    ],
    [
      ['ale *przecież*', 'но ведь', 'but surely'],
      ['no *przecież*!', 'ну конечно же!', 'of course!'],
    ]
  ),
  sądzić: page(
    [
      'Mieć o czymś zdanie, ale bez stuprocentowej pewności.',
      'Иметь мнение, но без полной уверенности. В суде то же слово значит «судить».',
      'To have an opinion without being completely sure. In court the same word means “to try” somebody.',
    ],
    [
      ['*sądzę*, że to prawda', 'полагаю, что это правда', 'I believe it’s true'],
      ['nie *sądzę*', 'не думаю', 'I don’t think so'],
      ['co o tym *sądzisz*?', 'что ты об этом думаешь?', 'what do you think about it?'],
      ['*sądził*, że to żart', 'он думал, что это шутка', 'he thought it was a joke'],
      ['*sądzą*, że wygrają', 'они думают, что выиграют', 'they think they’ll win'],
    ],
    [
      [
        'Lekarz *sądzi*, że za tydzień zdejmą mi gips.',
        'Врач считает, что через неделю мне снимут гипс.',
        'The doctor thinks they’ll take my cast off in a week.',
      ],
      [
        'Nie *sądzę*, żeby to kosztowało więcej niż sto złotych.',
        'Не думаю, что это стоит больше ста злотых.',
        'I don’t think it costs more than a hundred zlotys.',
      ],
      [
        '*Sądziliśmy*, że to koniec koncertu, ale Bociana tylko brała oddech.',
        'Мы думали, что концерт окончен, но Бочана просто набирала воздух.',
        'We thought the concert was over, but Bociana was only taking a breath.',
      ],
    ],
    [
      ['*sądzić* po pozorach', 'судить по внешнему виду', 'to judge by appearances'],
      ['tak *sądzę*', 'я так думаю', 'I think so'],
    ],
    [
      'После nie sądzę обычно żeby и прошедшая форма: nie sądzę, żeby to był błąd.',
      'After nie sądzę Poles usually use żeby with the past form: nie sądzę, żeby to był błąd.',
    ]
  ),
  oba: page(
    [
      'I jeden, i drugi, kiedy są tylko dwa.',
      'И тот и другой, когда их всего два.',
      'The one and the other, when there are only two.',
    ],
    [
      ['*oba* okna', 'оба окна', 'both windows'],
      ['*obie* siostry', 'обе сестры', 'both sisters'],
      ['znam *obu* braci', 'я знаю обоих братьев', 'I know both brothers'],
      ['trzymaj *obiema* rękami', 'держи обеими руками', 'hold it with both hands'],
      ['po *obu* stronach ulicy', 'по обеим сторонам улицы', 'on both sides of the street'],
    ],
    [
      [
        '*Oba* rozwiązania są dobre, proszę wybrać tańsze.',
        'Оба решения хорошие, выбирайте то, что дешевле.',
        'Both solutions are good, just choose the cheaper one.',
      ],
      [
        'Kupiłam dwie pary butów, bo *obie* były ostatnie.',
        'Я купила две пары обуви, потому что обе были последние.',
        'I bought two pairs of shoes because both were the last ones left.',
      ],
      [
        'Pan Rudek słyszy remont z *obu* stron i z góry.',
        'Рудек слышит ремонт с обеих сторон и сверху.',
        'Rudek can hear building work on both sides and from above.',
      ],
    ],
    [
      ['w *obu* przypadkach', 'в обоих случаях', 'in both cases'],
      ['*obie* strony umowy', 'обе стороны договора', 'both parties to the contract'],
    ],
    [
      'Обе книги – obie książki, оба окна – oba okna. О двух мужчинах – obaj, о паре «он и она» – oboje.',
      'Oba is for neuter words and for masculine things and animals, obie for feminine words, obaj for two men, oboje for a man and a woman.',
    ]
  ),
  nazwać: page(
    [
      'Dać komuś albo czemuś imię. Albo powiedzieć, czym ktoś lub coś jest.',
      'Дать имя или сказать о ком-то, кто он такой.',
      'To give something a name, or to say what somebody is.',
    ],
    [
      ['jak *nazwać* psa?', 'как назвать собаку?', 'what shall we call the dog?'],
      ['*nazwała* to cudem', 'она назвала это чудом', 'she called it a miracle'],
      ['jak się *nazywasz*?', 'как твоё имя и фамилия?', 'what’s your name?'],
      [
        'wszyscy *nazywają* go mistrzem',
        'все называют его мастером',
        'everybody calls him a master',
      ],
      [
        '*nazwij* ten plik inaczej',
        'назови этот файл по-другому',
        'give this file a different name',
      ],
    ],
    [
      ['Jak *nazywa* się ta ulica?', 'Как называется эта улица?', 'What’s this street called?'],
      [
        '*Nazywam* się tak samo jak szef i dostaję jego pocztę, niestety bez premii.',
        'У меня такая же фамилия, как у начальника, и мне приходит его почта, увы, без премий.',
        'I have the same name as the boss, so I get his mail, though sadly not his bonuses.',
      ],
      [
        'Szarlotka *nazwała* nowe ciasto „Cisza”, bo po pierwszym kęsie nikt nic nie mówi.',
        'Шарлотка назвала новый торт «Тишина»: после первого кусочка никто не говорит ни слова.',
        'Szarlotka named her new cake “Silence”, because after the first bite nobody says a word.',
      ],
    ],
    [
      ['*nazywać* rzeczy po imieniu', 'называть вещи своими именами', 'to call a spade a spade'],
      ['*nazwać* kogoś kłamcą', 'назвать кого-то лжецом', 'to call somebody a liar'],
    ],
    [
      'Имя спрашивают jak masz na imię?, а jak się nazywasz? – это и о фамилии. «Назвать чудом» – творительный: nazwać cudem.',
      'Jak masz na imię? asks for your first name, jak się nazywasz? for the full one. What you call something goes in the instrumental: nazwać cudem.',
    ]
  ),
  środek: page(
    [
      'Miejsce tak samo daleko od każdego brzegu. Także coś, co pomaga: środek na komary.',
      'Точка посередине, а ещё то, чем пользуются для дела: моющее средство, средство от комаров.',
      'The point halfway between the edges. Also a thing that does a job: a cleaning product, a mosquito spray.',
    ],
    [
      ['*środek* tygodnia', 'середина недели', 'the middle of the week'],
      ['wejdź do *środka*', 'заходи внутрь', 'come inside'],
      ['w *środku* miasta', 'в центре города', 'in the middle of town'],
      ['*środki* przeciwbólowe', 'обезболивающие', 'painkillers'],
      [
        'brak *środków* na koncie',
        'на счёте недостаточно средств',
        'insufficient funds in the account',
      ],
    ],
    [
      [
        'Poproszę jakiś *środek* na komary.',
        'Дайте, пожалуйста, какое-нибудь средство от комаров.',
        'I’d like something for mosquitoes, please.',
      ],
      [
        'Usiądźmy w *środku*, na zewnątrz zaraz będzie padać.',
        'Давай сядем внутри, на улице сейчас пойдёт дождь.',
        'Let’s sit inside, it’s about to rain.',
      ],
      [
        'Gołąb idzie *środkiem* chodnika i to ludzie go omijają.',
        'Голубь идёт прямо посреди тротуара, и обходят его люди.',
        'A pigeon is walking down the middle of the pavement, and it’s people who step aside.',
      ],
    ],
    [
      ['*środek* transportu', 'вид транспорта', 'a means of transport'],
      ['*środki* czystości', 'чистящие средства', 'cleaning products'],
      ['złoty *środek*', 'золотая середина', 'a happy medium'],
    ],
    [
      'Средство от чего-то – środek na и винительный: środek na komary, na kaszel.',
      'A remedy is “on” the trouble, na with the accusative: środek na komary, mosquito repellent.',
    ]
  ),
  znowu: page(
    [
      'Jeszcze raz, kolejny raz. Często słychać w tym trochę zmęczenia.',
      'Ещё раз. Часто с ноткой усталости: ну вот, опять.',
      'One more time. There’s often a sigh in it: here we go again.',
    ],
    [
      ['*znowu* się spóźnił', 'он опять опоздал', 'he was late again'],
      ['*znowu* to samo', 'опять одно и то же', 'the same thing again'],
      ['jutro *znowu* przyjdę', 'завтра я снова приду', 'I’ll come again tomorrow'],
      ['*znowu* ty?', 'опять ты?', 'you again?'],
      ['to nie jest *znowu* takie drogie', 'это не так уж и дорого', 'it’s not all that expensive'],
    ],
    [
      [
        'Drukarka *znowu* nie działa, trzeba zadzwonić do serwisu.',
        'Принтер опять не работает, надо звонить в сервис.',
        'The printer has stopped working again, we have to call the service.',
      ],
      [
        'Miło cię *znowu* widzieć!',
        'Как приятно снова тебя видеть!',
        'It’s good to see you again!',
      ],
      [
        'Reklamy się skończyły i na chwilę *znowu* jest film.',
        'Реклама кончилась, и на минутку снова идёт фильм.',
        'The adverts are over, and for a moment the film is back.',
      ],
    ],
    [
      ['*znowu* razem', 'снова вместе', 'together again'],
      ['i *znowu* od początku', 'и снова всё сначала', 'and all over again'],
    ]
  ),
  chłopak: page(
    [
      'Młody mężczyzna albo chłopiec. „Mój chłopak” to ten, z którym jestem w związku.',
      'Мальчик или молодой мужчина. А mój chłopak – это тот, с кем встречаются.',
      'A boy or a young man. Mój chłopak means “my boyfriend”.',
    ],
    [
      ['miły *chłopak*', 'приятный парень', 'a nice lad'],
      ['mieć *chłopaka*', 'встречаться с парнем', 'to have a boyfriend'],
      [
        'pokłóciła się z *chłopakiem*',
        'она поссорилась со своим парнем',
        'she had a row with her boyfriend',
      ],
      ['kilku *chłopaków* z klasy', 'несколько ребят из класса', 'a few boys from the class'],
    ],
    [
      [
        'Ten *chłopak* z pierwszego piętra po szkole roznosi ulotki.',
        'Этот парень со второго этажа после школы разносит листовки.',
        'The boy from the first floor delivers leaflets after school.',
      ],
      [
        'Babcia zobaczyła mojego *chłopaka* i od razu ukroiła mu drugi kawałek ciasta.',
        'Бабушка увидела моего парня и сразу отрезала ему второй кусок пирога.',
        'Grandma took one look at my boyfriend and cut him a second slice of cake.',
      ],
      [
        '*Chłopacy* z mojej klasy grają po lekcjach w kosza.',
        'Мальчики из моего класса после уроков играют в баскетбол.',
        'The boys in my class play basketball after school.',
      ],
    ],
    [
      ['były *chłopak*', 'бывший парень', 'an ex-boyfriend'],
      ['*chłopak* z sąsiedztwa', 'соседский парень', 'the boy next door'],
    ],
    [
      'Во множественном числе в разговоре чаще услышишь chłopaki: chłopaki grają w piłkę.',
      'In conversation the plural you’ll hear most is chłopaki: chłopaki grają w piłkę.',
    ]
  ),
  płacić: page(
    [
      'Dawać pieniądze za to, co się kupuje albo z czego się korzysta.',
      'Отдавать деньги за покупку или услугу.',
      'To give money for what you buy or use.',
    ],
    [
      ['*płacić* kartą', 'платить картой', 'to pay by card'],
      ['*zapłaciłam* za kawę', 'я заплатила за кофе', 'I paid for the coffee'],
      [
        'ile *płacisz* za pokój?',
        'сколько ты платишь за комнату?',
        'how much do you pay for the room?',
      ],
      ['*zapłacę* BLIK-iem', 'я заплачу через BLIK', 'I’ll pay with BLIK'],
      ['dziś ja *płacę*', 'сегодня плачу я', 'it’s on me today'],
    ],
    [
      [
        'Czy można *zapłacić* gotówką, czy tylko kartą?',
        'Можно заплатить наличными или только картой?',
        'Can I pay in cash, or is it card only?',
      ],
      [
        'Czynsz *płacimy* do dziesiątego każdego miesiąca.',
        'Квартплату мы вносим до десятого числа каждого месяца.',
        'We pay the rent by the tenth of every month.',
      ],
      [
        '*Zapłaciliśmy* za hotel z widokiem na morze. Morze widać, kiedy nie ma mgły i hotelu obok.',
        'Мы заплатили за гостиницу с видом на море. Море видно, когда нет тумана и соседней гостиницы.',
        'We paid for a hotel with a sea view. You can see the sea when there’s no fog and no hotel next door.',
      ],
    ],
    [
      ['*płacić* rachunki', 'оплачивать счета', 'to pay the bills'],
      ['*zapłacić* mandat', 'заплатить штраф', 'to pay a fine'],
    ],
    [
      'Płacę – от «платить», а płaczę – от «плакать» (płakać). Счёт и штраф оплачивают без za: zapłacić mandat.',
      'You pay za the thing you buy, but a bill or a fine directly: zapłacić rachunek. And płaczę means “I’m crying”.',
    ]
  ),
  gra: page(
    [
      'Zabawa według zasad: na planszy, na boisku albo na ekranie.',
      'Развлечение по правилам: на доске, на поле или на экране.',
      'Fun with rules: on a board, on a pitch or on a screen.',
    ],
    [
      ['zasady *gry*', 'правила игры', 'the rules of the game'],
      ['*gra* na gitarze', 'игра на гитаре', 'guitar playing'],
      ['przerwać *grę*', 'прервать игру', 'to stop the game'],
      ['być w *grze*', 'быть в игре', 'to be in the game'],
      ['sklep z *grami*', 'магазин игр', 'a games shop'],
    ],
    [
      [
        'Weźmy na wyjazd jakąś *grę*, na wypadek deszczu.',
        'Давай возьмём в поездку какую-нибудь игру на случай дождя.',
        'Let’s take a game on the trip in case it rains.',
      ],
      [
        'W tej *grze* wygrywa ten, kto pierwszy pozbędzie się kart.',
        'В этой игре выигрывает тот, кто первым избавится от карт.',
        'In this game the first to get rid of all their cards wins.',
      ],
      [
        '*Gra* na trąbce wymaga ćwiczeń i wyrozumiałych sąsiadów.',
        'Игра на трубе требует практики и понимающих соседей.',
        'Playing the trumpet takes practice and understanding neighbours.',
      ],
    ],
    [
      ['*gra* komputerowa', 'компьютерная игра', 'a computer game'],
      ['*gra* słów', 'игра слов', 'a play on words'],
    ],
    [
      'Дети просто играют – bawią się: dzieci bawią się na podwórku. Grać – по правилам или на инструменте.',
      'Children at play bawią się. Grać is for games with rules and for instruments: grać w szachy, grać na gitarze.',
    ]
  ),
  system: page(
    [
      'Wiele części, które działają razem. W urzędzie albo w banku to często po prostu program.',
      'Части, которые работают вместе по правилам. В учреждении это часто просто программа в компьютере.',
      'Many parts working together by rules. In an office it often just means the computer.',
    ],
    [
      ['*system* nie działa', 'система не работает', 'the system is down'],
      ['nie ma pana w *systemie*', 'вас нет в системе', 'you’re not in the system'],
      ['zalogować się do *systemu*', 'войти в систему', 'to log in to the system'],
      ['różne *systemy* szkolne', 'разные школьные системы', 'different school systems'],
    ],
    [
      [
        'W szkolnym *systemie* ocen szóstka jest najlepsza, a jedynka najgorsza.',
        'В польской школьной системе оценок шестёрка – лучшая, а единица – худшая.',
        'In the Polish school grading system a six is the best mark and a one is the worst.',
      ],
      [
        'Po aktualizacji *systemu* komputer działa dużo szybciej.',
        'После обновления системы компьютер работает намного быстрее.',
        'Since the system update the computer has been much faster.',
      ],
      [
        'Szarlotka piecze bez przepisu, ale ma *system*: próbuje, aż nic nie zostanie.',
        'Шарлотка печёт без рецепта, но у неё своя система: она пробует, пока ничего не останется.',
        'Szarlotka bakes without a recipe, but she has a system: she keeps tasting until there’s nothing left.',
      ],
    ],
    [
      ['*system* operacyjny', 'операционная система', 'an operating system'],
      ['*system* grzewczy', 'система отопления', 'a heating system'],
    ],
    [
      'Это мужской род: nowy system. А Солнечная и нервная системы – это układ: Układ Słoneczny, układ nerwowy.',
      'The solar system and the systems of the body are układ: Układ Słoneczny, układ nerwowy.',
    ]
  ),
  skąd: page(
    [
      'Pytasz o miejsce, z którego ktoś jest albo przychodzi. Także o źródło: skąd to wiesz?',
      'Вопрос о месте, из которого кто-то пришёл, или об источнике: skąd to wiesz?',
      'You ask where somebody comes from, or what the source is: skąd to wiesz? How do you know?',
    ],
    [
      ['*skąd* jesteś?', 'откуда ты?', 'where are you from?'],
      ['*skąd* wiesz?', 'откуда ты знаешь?', 'how do you know?'],
      ['*skąd* odjeżdża autobus?', 'откуда отходит автобус?', 'where does the bus leave from?'],
      [
        'nie wiem, *skąd* to się wzięło',
        'не знаю, откуда это взялось',
        'I don’t know where it came from',
      ],
      ['ależ *skąd*!', 'да нет, что вы!', 'not at all!'],
    ],
    [
      [
        '*Skąd* mam wziąć ten formularz? Na stronie go nie ma.',
        'Где мне взять этот бланк? На сайте его нет.',
        'Where do I get this form? It’s not on the website.',
      ],
      [
        'Zapytała mnie, *skąd* pochodzi moja rodzina.',
        'Она спросила, откуда родом моя семья.',
        'She asked me where my family comes from.',
      ],
      [
        '*Skąd* dziecko zna to słowo? Wszyscy patrzą na wujka.',
        'Откуда ребёнок знает это слово? Все смотрят на дядю.',
        'Where did the child learn that word? Everybody is looking at Uncle.',
      ],
    ],
    [
      ['*skąd* ten pomysł?', 'откуда такая идея?', 'what gave you that idea?'],
      ['nie wiadomo *skąd*', 'неизвестно откуда', 'out of nowhere'],
    ],
    [
      '«Где взять?» – skąd wziąć, дословно «откуда взять». А «где купить?» – gdzie kupić.',
      'With “to know” it does the job of “how”: skąd wiesz? is “how do you know?”',
    ]
  ),
  często: page(
    [
      'Wiele razy, w krótkich odstępach czasu.',
      'Много раз и с короткими перерывами. «Чаще» – częściej.',
      'Many times and at short intervals. “More often” is częściej.',
    ],
    [
      ['jak *często*?', 'как часто?', 'how often?'],
      ['*często* się mylę', 'я часто ошибаюсь', 'I’m often wrong'],
      ['niezbyt *często*', 'не слишком часто', 'not very often'],
      ['*często* bywa tu tłoczno', 'здесь часто бывает многолюдно', 'it’s often crowded here'],
      ['za *często* jem na mieście', 'я слишком часто ем вне дома', 'I eat out too often'],
    ],
    [
      [
        'Jak *często* trzeba brać te tabletki?',
        'Как часто нужно принимать эти таблетки?',
        'How often do I have to take these tablets?',
      ],
      [
        '*Często* pada tu właśnie w sierpniu, kiedy wszyscy mają urlop.',
        'Дождь тут часто идёт именно в августе, когда все в отпуске.',
        'It often rains here in August, just when everybody’s on holiday.',
      ],
      [
        'Klienci *często* proszą Dzejsona, żeby obciął krótko, ale zostawił długie.',
        'Клиенты часто просят Джейсона подстричь коротко, но чтобы осталось длинно.',
        'Customers often ask Dzejson to cut it short but leave it long.',
      ],
    ],
    [
      ['bardzo *często*', 'очень часто', 'very often'],
      ['*często* zadawane pytania', 'часто задаваемые вопросы', 'frequently asked questions'],
    ]
  ),
  mieszkać: page(
    [
      'Mieć gdzieś swój dom: w mieście, na ulicy, z kimś.',
      'Жить по какому-то адресу. «Жить» вообще, быть живым – это żyć.',
      'To have your home somewhere. To live as in “to be alive” is żyć.',
    ],
    [
      ['*mieszkam* w Poznaniu', 'я живу в Познани', 'I live in Poznań'],
      ['*mieszka* sama', 'она живёт одна', 'she lives alone'],
      [
        'kiedyś *mieszkali* na wsi',
        'раньше они жили в деревне',
        'they used to live in the country',
      ],
      ['gdzie *mieszkacie*?', 'где вы живёте?', 'where do you live?'],
      [
        'chcę *mieszkać* blisko pracy',
        'я хочу жить рядом с работой',
        'I want to live close to work',
      ],
    ],
    [
      [
        '*Mieszkamy* na trzecim piętrze, domofon nie działa, proszę zadzwonić.',
        'Мы живём на четвёртом этаже, домофон не работает, позвоните по телефону.',
        'We live on the third floor and the intercom is broken, so please call.',
      ],
      [
        'Jak długo *mieszka* pan już w Polsce?',
        'Как давно вы живёте в Польше?',
        'How long have you lived in Poland?',
      ],
      [
        'Profesor *mieszka* pod piątką, ale z kluczem zwykle idzie najpierw pod trójkę.',
        'Профессор живёт в пятой квартире, но с ключом обычно идёт сначала к третьей.',
        'The professor lives at number five but usually takes his key to number three first.',
      ],
    ],
    [
      ['*mieszkać* z rodzicami', 'жить с родителями', 'to live with your parents'],
      ['*mieszkać* na stałe', 'жить постоянно', 'to live permanently'],
    ]
  ),
  spotkanie: page(
    [
      'Kilka osób widzi się w umówionym miejscu i czasie.',
      'Когда люди видятся в условленном месте и в условленное время, по работе или просто так.',
      'When people see each other at an agreed place and time, for work or for pleasure.',
    ],
    [
      ['*spotkanie* ze znajomymi', 'встреча с друзьями', 'meeting up with friends'],
      ['jestem na *spotkaniu*', 'я на встрече', 'I’m in a meeting'],
      ['przed *spotkaniem*', 'перед встречей', 'before the meeting'],
      ['miejsce *spotkania*', 'место встречи', 'the meeting place'],
      ['mam dziś dużo *spotkań*', 'у меня сегодня много встреч', 'I have a lot of meetings today'],
    ],
    [
      [
        'Przepraszam, czy możemy przełożyć *spotkanie* na czwartek?',
        'Извините, можно перенести встречу на четверг?',
        'Sorry, could we move the meeting to Thursday?',
      ],
      [
        'Po trzecim *spotkaniu* tego dnia zapomniałam, gdzie pracuję.',
        'После третьей встречи за день я забыла, где работаю.',
        'After the third meeting of the day I forgot where I work.',
      ],
      [
        'Na *spotkaniu* z pisarką było tyle osób, że staliśmy w drzwiach.',
        'На встречу с писательницей пришло столько людей, что мы стояли в дверях.',
        'There were so many people at the talk with the writer that we stood in the doorway.',
      ],
    ],
    [
      ['umówić się na *spotkanie*', 'договориться о встрече', 'to arrange a meeting'],
      ['*spotkanie* rodzinne', 'семейная встреча', 'a family gathering'],
    ]
  ),
  siedzieć: page(
    [
      'Być na krześle albo na kanapie, a nie stać ani leżeć.',
      'Не стоять и не лежать. В разговоре ещё и «торчать где-то»: siedzę w pracy do ósmej.',
      'Not standing and not lying down. In casual speech also to be stuck somewhere: siedzę w pracy do ósmej.',
    ],
    [
      ['*siedzieć* przy stole', 'сидеть за столом', 'to sit at the table'],
      ['*siedzę* w domu', 'я сижу дома', 'I’m staying in'],
      ['*siedź* spokojnie', 'сиди спокойно', 'sit still'],
      ['*siedzieliśmy* obok siebie', 'мы сидели рядом', 'we sat next to each other'],
      [
        '*siedzą* w ostatnim rzędzie',
        'они сидят в последнем ряду',
        'they’re sitting in the back row',
      ],
    ],
    [
      [
        'Przepraszam, czy ktoś tu *siedzi*?',
        'Простите, здесь кто-нибудь сидит?',
        'Excuse me, is anyone sitting here?',
      ],
      [
        'Cały dzień *siedzę* przy komputerze, więc wieczorem chodzę na basen.',
        'Я весь день сижу за компьютером, поэтому вечером хожу в бассейн.',
        'I sit at a computer all day, so in the evening I go swimming.',
      ],
      [
        'W kinie *siedziałam* za koszykarzem, więc film znam głównie z dźwięku.',
        'В кино я сидела за баскетболистом, поэтому фильм знаю в основном по звуку.',
        'At the cinema I sat behind a basketball player, so I know the film mainly by its sound.',
      ],
    ],
    [
      ['*siedzieć* cicho', 'сидеть тихо', 'to keep quiet'],
      ['*siedzieć* do późna', 'сидеть допоздна', 'to stay up late'],
    ],
    [
      'За столом, за компьютером – przy stole, przy komputerze: предлог przy, а не za.',
      'At the table is przy stole, at the computer przy komputerze. Mind the past forms: siedział, siedziała, but siedzieli.',
    ]
  ),
  niektóry: page(
    [
      'Nie wszyscy i nie wszystko, tylko część.',
      'Не все, а только часть. Почти всегда во множественном числе.',
      'Not all, just a part. Almost always in the plural.',
    ],
    [
      ['*niektórzy* ludzie', 'некоторые люди', 'some people'],
      ['*niektóre* słowa', 'некоторые слова', 'some words'],
      ['w *niektórych* miastach', 'в некоторых городах', 'in some cities'],
      ['*niektórym* to się podoba', 'некоторым это нравится', 'some people like it'],
      [
        'z *niektórymi* trudno się dogadać',
        'с некоторыми трудно договориться',
        'some people are hard to get on with',
      ],
    ],
    [
      [
        '*Niektóre* banki otwierają się dopiero o dziesiątej.',
        'Некоторые банки открываются только в десять.',
        'Some banks don’t open until ten.',
      ],
      [
        '*Niektórzy* goście przyjadą już w piątek.',
        'Некоторые гости приедут уже в пятницу.',
        'Some of the guests are arriving on Friday.',
      ],
      [
        'W *niektórych* domach klucze mają swoje miejsce. W naszym mają swoje życie.',
        'В некоторых домах у ключей есть своё место. В нашем у них своя жизнь.',
        'In some homes the keys have their own place. In ours they have a life of their own.',
      ],
    ],
    [
      ['*niektórzy* z nas', 'некоторые из нас', 'some of us'],
      ['w *niektórych* przypadkach', 'в некоторых случаях', 'in some cases'],
    ],
    [
      'Niektórzy – только о группе людей, где есть мужчина. Остальное – niektóre: niektóre kobiety, niektóre dzieci, niektóre sklepy.',
      'Niektórzy is for groups of people with a man among them. For women, children and things use niektóre.',
    ]
  ),
  istnieć: page(
    [
      'Być naprawdę, a nie tylko w bajce albo w czyjejś głowie.',
      'Быть на самом деле, а не только в сказке или в чьей-то голове.',
      'To be real, not only in a fairy tale or in somebody’s head.',
    ],
    [
      ['*istnieje* taka możliwość', 'такая возможность существует', 'it is possible'],
      ['duchy nie *istnieją*', 'привидений не бывает', 'ghosts don’t exist'],
      [
        'to kino *istniało* do zeszłego roku',
        'этот кинотеатр существовал до прошлого года',
        'this cinema was open until last year',
      ],
      ['to musi gdzieś *istnieć*', 'это должно где-то быть', 'it must exist somewhere'],
    ],
    [
      [
        'Nasza szkoła *istnieje* od ponad stu lat.',
        'Наша школа существует больше ста лет.',
        'Our school has existed for over a hundred years.',
      ],
      [
        'Strona o tym adresie nie *istnieje*, proszę sprawdzić pisownię.',
        'Страницы с таким адресом не существует, проверьте, как он написан.',
        'There is no page at this address, please check the spelling.',
      ],
      [
        'Teodor uważa, że spontaniczny urlop *istnieje* tylko w reklamach.',
        'Теодор считает, что спонтанный отпуск существует только в рекламе.',
        'Teodor believes that spontaneous holidays exist only in adverts.',
      ],
    ],
    [
      ['*istnieje* ryzyko', 'есть риск', 'there is a risk'],
      ['*istnieć* naprawdę', 'существовать на самом деле', 'to really exist'],
    ]
  ),
  witać: page(
    [
      'Mówić komuś „dzień dobry”, kiedy przychodzi.',
      'Говорить гостю «здравствуйте», встречать того, кто пришёл.',
      'To say hello to somebody who has just come in.',
    ],
    [
      ['*witamy* w Krakowie', 'добро пожаловать в Краков', 'welcome to Kraków'],
      ['*witaj* w domu', 'с возвращением домой', 'welcome home'],
      ['*przywitaj* się z ciocią', 'поздоровайся с тётей', 'say hello to your aunt'],
      [
        '*przywitali* nas chlebem i solą',
        'нас встретили хлебом-солью',
        'they welcomed us with bread and salt',
      ],
      [
        'szef *wita* każdego osobiście',
        'начальник здоровается с каждым лично',
        'the boss greets everyone in person',
      ],
    ],
    [
      [
        '*Witam* państwa na naszym spotkaniu.',
        'Приветствую вас на нашей встрече.',
        'Welcome to our meeting, everyone.',
      ],
      [
        'Zawsze *witam* się z kierowcą autobusu.',
        'Я всегда здороваюсь с водителем автобуса.',
        'I always say hello to the bus driver.',
      ],
      [
        'Nowy sąsiad *przywitał* się i od razu pożyczył od nas wiertarkę.',
        'Новый сосед поздоровался и тут же взял у нас взаймы дрель.',
        'The new neighbour said hello and immediately borrowed our drill.',
      ],
    ],
    [
      ['serdecznie *witamy*', 'сердечно приветствуем', 'a warm welcome'],
      ['*witać* gości', 'встречать гостей', 'to welcome guests'],
    ],
    [
      'Здороваться с кем-то – witać się z и творительный. Начинать письмо словом Witam многие считают неудачным: лучше Dzień dobry.',
      'Many Poles dislike Witam at the start of an e-mail, it sounds bossy to them. Dzień dobry is always safe.',
    ]
  ),
  twarz: page(
    [
      'Przód głowy: oczy, nos, usta, policzki.',
      'Передняя часть головы: глаза, нос, рот, щёки.',
      'The front of your head: eyes, nose, mouth, cheeks.',
    ],
    [
      ['znajoma *twarz*', 'знакомое лицо', 'a familiar face'],
      ['krem do *twarzy*', 'крем для лица', 'face cream'],
      ['stać *twarzą* do okna', 'стоять лицом к окну', 'to stand facing the window'],
      ['wyraz *twarzy*', 'выражение лица', 'a facial expression'],
      ['uśmiechnięte *twarze*', 'улыбающиеся лица', 'smiling faces'],
    ],
    [
      [
        'Nie pamiętam nazwisk, ale *twarze* zawsze rozpoznaję.',
        'Фамилий я не помню, но лица всегда узнаю.',
        'I can’t remember names, but I always recognise faces.',
      ],
      [
        'Do dowodu potrzebne jest zdjęcie, na którym widać całą *twarz*.',
        'Для удостоверения нужна фотография, на которой видно всё лицо.',
        'For an ID card you need a photo that shows your whole face.',
      ],
      [
        'Po nocy w pociągu miałam na *twarzy* wzór z siedzenia.',
        'После ночи в поезде у меня на лице отпечатался узор сиденья.',
        'After a night on the train I had the pattern of the seat on my face.',
      ],
    ],
    [
      ['*twarzą* w twarz', 'лицом к лицу', 'face to face'],
      ['zachować kamienną *twarz*', 'сохранять каменное лицо', 'to keep a straight face'],
    ],
    [
      'Это женский род: ta twarz, ładna twarz. А do twarzy ci w niebieskim – «тебе идёт синий».',
      'It’s feminine: ta twarz. And do twarzy ci w niebieskim isn’t about a cream: it means “blue suits you”.',
    ]
  ),
  odpowiedzieć: page(
    [
      'Powiedzieć coś, kiedy ktoś pyta.',
      'Сказать что-то на вопрос. Odpowiadać – ещё и «отвечать за что-то», и «подходить».',
      'To say something back when somebody asks. Odpowiadać can also mean to be responsible or to suit.',
    ],
    [
      ['*odpowiedz* na pytanie', 'ответь на вопрос', 'answer the question'],
      ['nie *odpowiedziała* mi', 'она мне не ответила', 'she didn’t answer me'],
      ['*odpowiem* jutro', 'я отвечу завтра', 'I’ll reply tomorrow'],
      ['*odpowiadam* za zakupy', 'я отвечаю за покупки', 'I’m responsible for the shopping'],
      ['czy ta godzina panu *odpowiada*?', 'вам подходит это время?', 'does this time suit you?'],
    ],
    [
      [
        'Urząd *odpowie* na pani wniosek w ciągu trzydziestu dni.',
        'Ведомство ответит на ваше заявление в течение тридцати дней.',
        'The office will reply to your application within thirty days.',
      ],
      [
        'Nie musisz *odpowiadać* od razu, zastanów się spokojnie.',
        'Не обязательно отвечать сразу, спокойно подумай.',
        'You don’t have to answer right away, take your time to think.',
      ],
      [
        'Zapytałem, gdzie tort, i nikt nie *odpowiedział*, bo wszyscy mieli pełne usta.',
        'Я спросил, где торт, и никто не ответил: у всех был полный рот.',
        'I asked where the cake was, and nobody answered, because their mouths were full.',
      ],
    ],
    [
      ['*odpowiedzieć* na list', 'ответить на письмо', 'to answer a letter'],
      ['*odpowiadać* za coś', 'отвечать за что-то', 'to be responsible for something'],
    ],
    [
      'Ответить на звонок – odebrać telefon, а не „odpowiedzieć na telefon”. «Они ответят» – odpowiedzą.',
      'You answer “on” a question: odpowiedzieć na pytanie. But to answer the phone is odebrać telefon.',
    ]
  ),
  początek: page(
    [
      'Pierwsza część czegoś: filmu, dnia, roku. Potem jest środek i koniec.',
      'Первая часть чего-то: фильма, дня, года. Дальше идут środek и koniec.',
      'The first part of a film, a day, a year. Then come środek and koniec.',
    ],
    [
      ['*początek* roku', 'начало года', 'the beginning of the year'],
      ['na *początku* maja', 'в начале мая', 'at the beginning of May'],
      ['z *początkiem* miesiąca', 'с начала месяца', 'from the beginning of the month'],
      ['*początki* są trudne', 'начинать всегда трудно', 'beginnings are hard'],
    ],
    [
      [
        'Nowa umowa obowiązuje od *początku* lipca.',
        'Новый договор действует с начала июля.',
        'The new contract is valid from the beginning of July.',
      ],
      [
        'Na *początku* rozumiałem tylko „tak” i „nie”, i nawet je myliłem.',
        'Сначала я понимал только tak и nie, да и те путал.',
        'At first I understood only tak and nie, and I mixed up even those.',
      ],
      [
        '„To dobry *początek*”, mówi Teodor, kiedy z trzystu puzzli pasują dwa.',
        '«Хорошее начало», – говорит Теодор, когда из трёхсот кусочков пазла подошли два.',
        '“It’s a good start,” says Teodor when two of the three hundred puzzle pieces fit.',
      ],
    ],
    [
      ['od samego *początku*', 'с самого начала', 'from the very beginning'],
      ['na *początek*', 'для начала', 'to start with'],
    ],
    [
      '«В начале года» – na początku roku: предлог na, а не w.',
      'At the beginning is na początku, with na: na początku roku. It’s also “at first”.',
    ]
  ),
  cóż: page(
    [
      'Mówisz tak, kiedy nic się nie da zrobić albo kiedy musisz chwilę pomyśleć.',
      'Говорят, когда ничего не поделаешь или нужна секунда подумать.',
      'You say it when nothing can be done, or when you need a second to think.',
    ],
    [
      ['no *cóż*, trudno', 'ну что ж, ничего не поделаешь', 'oh well, never mind'],
      ['*cóż*, spróbujmy', 'что ж, давай попробуем', 'well, let’s try'],
      ['*cóż* mogę powiedzieć?', 'что тут скажешь?', 'what can I say?'],
      ['*cóż* za niespodzianka!', 'какой сюрприз!', 'what a surprise!'],
    ],
    [
      [
        '*Cóż*, nie wszystko da się zaplanować.',
        'Что ж, не всё можно спланировать.',
        'Well, you can’t plan everything.',
      ],
      [
        'Nie ma już wolnych stolików? No *cóż*, zjemy na ławce.',
        'Свободных столиков больше нет? Ну что ж, поедим на лавочке.',
        'No tables left? Oh well, we’ll eat on a bench.',
      ],
      [
        '„*Cóż* za cisza”, westchnął pan Rudek i od razu ją przerwał, bo zaczął chrapać.',
        '«Какая тишина», – вздохнул Рудек и тут же её нарушил: захрапел.',
        '“What silence,” sighed Rudek, and broke it at once by starting to snore.',
      ],
    ],
    [
      ['no *cóż*', 'ну что ж', 'oh well'],
      ['*cóż* z tego?', 'ну и что с того?', 'so what?'],
    ]
  ),
  moment: page(
    [
      'Bardzo krótki czas. Samo „Moment!” znaczy: poczekaj, już kończę.',
      'Очень короткое время. Moment! значит «минутку!».',
      'A very short time. Moment! on its own means “just a second!”.',
    ],
    [
      ['zaczekaj *moment*', 'подожди минутку', 'wait a moment'],
      ['w tym *momencie*', 'в этот момент', 'at this moment'],
      ['od tego *momentu*', 'с этого момента', 'from that moment on'],
      ['przed *momentem* tu był', 'он только что был здесь', 'he was here a moment ago'],
      ['najlepsze *momenty* meczu', 'лучшие моменты матча', 'the best moments of the match'],
    ],
    [
      [
        'Za *moment* zaczynamy, proszę zająć miejsca.',
        'Через минуту начинаем, занимайте места.',
        'We’re starting in a moment, please take your seats.',
      ],
      [
        'W pewnym *momencie* zgasło światło i wszyscy włączyli telefony.',
        'В какой-то момент погас свет, и все включили телефоны.',
        'At one point the lights went out and everybody switched on their phones.',
      ],
      [
        'To nie jest dobry *moment* na rozmowę, właśnie wnoszę pianino.',
        'Сейчас не лучший момент для разговора, я как раз заношу пианино.',
        'This isn’t a good moment to talk, I’m just carrying a piano upstairs.',
      ],
    ],
    [
      ['w ostatnim *momencie*', 'в последний момент', 'at the last moment'],
      ['na *moment*', 'на минутку', 'for a moment'],
    ],
    [
      '«В этот момент» – w tym momencie, предложный, а не винительный. Так же w pewnym momencie, w ostatnim momencie.',
      '“At” a moment is w with the locative: w tym momencie, w ostatnim momencie.',
    ]
  ),
  zamknąć: page(
    [
      'Zrobić tak, żeby coś nie było otwarte: drzwi, sklep, oczy.',
      'Сделать так, чтобы было не открыто. Закрыть можно дверь, магазин, глаза и даже дело.',
      'To make something not open: a door, a shop, your eyes, even a case.',
    ],
    [
      ['*zamknij* drzwi na klucz', 'закрой дверь на ключ', 'lock the door'],
      ['sklep *zamykają* o dziewiątej', 'магазин закрывают в девять', 'the shop closes at nine'],
      ['*zamknęła* oczy', 'она закрыла глаза', 'she closed her eyes'],
      ['*zamknąć* plik', 'закрыть файл', 'to close a file'],
      [
        'nie *zamykaj*, zaraz wracam',
        'не закрывай, я сейчас вернусь',
        'don’t lock up, I’ll be right back',
      ],
    ],
    [
      [
        'W sobotę *zamykamy* wcześniej, o czternastej.',
        'В субботу мы закрываемся раньше, в два.',
        'On Saturday we close early, at two.',
      ],
      [
        'Nie pamiętam, czy *zamknęłam* samochód, sprawdzisz?',
        'Не помню, закрыла ли я машину. Проверишь?',
        'I can’t remember if I locked the car. Could you check?',
      ],
      [
        'Udało się *zamknąć* walizkę, kiedy usiadła na niej cała rodzina.',
        'Чемодан удалось закрыть, когда на него села вся семья.',
        'We managed to close the suitcase once the whole family was sitting on it.',
      ],
    ],
    [
      ['*zamknąć* na klucz', 'запереть на ключ', 'to lock'],
      ['*zamknąć* konto', 'закрыть счёт', 'to close an account'],
    ],
    [
      'Кран и банку «закрывают» словом zakręcić. А zamknij się! – это грубое «заткнись!».',
      'A tap or a jar isn’t zamknąć but zakręcić. And zamknij się! is rude: “shut up!”.',
    ]
  ),
  głos: page(
    [
      'To, czym mówisz i śpiewasz. Także to, co oddajesz w wyborach.',
      'То, чем говорят и поют. И то, что отдают на выборах.',
      'What you speak and sing with. Also what you cast in an election.',
    ],
    [
      ['miły *głos*', 'приятный голос', 'a pleasant voice'],
      ['mówić cichym *głosem*', 'говорить тихим голосом', 'to speak in a quiet voice'],
      ['poznałam go po *głosie*', 'я узнала его по голосу', 'I recognised him by his voice'],
      ['nie mam *głosu*', 'у меня пропал голос', 'I’ve lost my voice'],
      ['liczyć *głosy*', 'считать голоса', 'to count the votes'],
    ],
    [
      [
        'Proszę mówić bliżej mikrofonu, nie słychać pani *głosu*.',
        'Говорите ближе к микрофону, вашего голоса не слышно.',
        'Please speak closer to the microphone, we can’t hear your voice.',
      ],
      [
        'Nawigacja ma tak surowy *głos*, że przepraszam ją za każdą pomyłkę.',
        'У навигатора такой строгий голос, что я извиняюсь перед ним за каждую ошибку.',
        'The satnav has such a stern voice that I apologise to it for every mistake.',
      ],
      [
        'Wniosek przeszedł większością trzech *głosów*.',
        'Предложение прошло большинством в три голоса.',
        'The motion was passed by a majority of three votes.',
      ],
    ],
    [
      ['czytać na *głos*', 'читать вслух', 'to read aloud'],
      ['zabrać *głos*', 'взять слово', 'to take the floor'],
      ['na cały *głos*', 'во весь голос', 'at the top of one’s voice'],
    ],
    [
      'Взять слово на собрании – zabrać głos, хотя похоже на «забрать голос». А «вслух» – na głos.',
      'Zabrać głos isn’t taking a voice away: it’s speaking at a meeting. Aloud is na głos.',
    ]
  ),
  program: page(
    [
      'Coś do obejrzenia w telewizji, coś do pracy na komputerze albo plan koncertu.',
      'Передача по телевизору, программа в компьютере или то, что будет на концерте.',
      'A show on TV, something you use on a computer, or a list of what’s on at a concert.',
    ],
    [
      ['*program* telewizyjny', 'телепередача', 'a TV programme'],
      ['uczestnicy *programu*', 'участники передачи', 'people taking part in the show'],
      ['pracuję w tym *programie*', 'я работаю в этой программе', 'I use this program at work'],
      ['darmowe *programy*', 'бесплатные программы', 'free programs'],
      ['zgodnie z *programem*', 'согласно программе', 'according to the programme'],
    ],
    [
      [
        'Ten *program* nie chce się otworzyć, spróbuj włączyć komputer jeszcze raz.',
        'Эта программа не открывается, попробуй перезагрузить компьютер.',
        'This program won’t open, try restarting the computer.',
      ],
      [
        'W *programie* wycieczki jest zamek, muzeum i czas wolny.',
        'В программе экскурсии замок, музей и свободное время.',
        'The tour programme includes a castle, a museum and some free time.',
      ],
      [
        'Pralka ma dwadzieścia *programów*, a my znamy jeden: ten, na którym stoi pokrętło.',
        'У стиральной машины двадцать программ, а мы знаем одну: ту, на которой стоит ручка.',
        'The washing machine has twenty programmes, and we know one: the one the dial is set to.',
      ],
    ],
    [
      ['*program* komputerowy', 'компьютерная программа', 'a computer program'],
      ['*program* nauczania', 'учебная программа', 'a curriculum'],
    ]
  ),
  walczyć: page(
    [
      'Robić wszystko, żeby pokonać przeciwnika albo problem.',
      'Изо всех сил стараться победить противника или проблему.',
      'To do all you can to beat an opponent or a problem.',
    ],
    [
      [
        '*walczyć* o prawa pracowników',
        'бороться за права работников',
        'to fight for workers’ rights',
      ],
      ['*walczę* ze stresem', 'я борюсь со стрессом', 'I’m struggling with stress'],
      [
        '*walczyli* o pierwsze miejsce',
        'они боролись за первое место',
        'they were fighting for first place',
      ],
      ['*walcz* do końca', 'борись до конца', 'fight to the end'],
      ['*walczyła* ze snem', 'она боролась со сном', 'she was fighting off sleep'],
    ],
    [
      [
        'Miasto *walczy* ze smogiem i wymienia stare piece.',
        'Город борется со смогом и меняет старые печи.',
        'The city is fighting smog by replacing old stoves.',
      ],
      [
        'Nasza drużyna *walczyła* do ostatniej minuty i zremisowała.',
        'Наша команда боролась до последней минуты и сыграла вничью.',
        'Our team fought until the last minute and drew.',
      ],
      [
        'Pan Rudek *walczy* z wiatrem o gazetę, a wiatr już czyta sport.',
        'Рудек сражается с ветром за газету, а ветер уже читает спортивную страницу.',
        'Rudek is fighting the wind for his newspaper, and the wind is already on the sports page.',
      ],
    ],
    [
      ['*walczyć* o swoje', 'добиваться своего', 'to stand up for yourself'],
      ['*walczyć* z czasem', 'бороться со временем', 'to race against time'],
    ],
    [
      'Бороться за что-то – walczyć o и винительный: walczyć o medal, а не „za medal”.',
      'You fight “o” something with the accusative, walczyć o medal, and “z” an opponent or a problem with the instrumental: walczyć z problemem.',
    ]
  ),
  walka: page(
    [
      'Kiedy ktoś chce pokonać przeciwnika albo problem.',
      'Когда кто-то хочет одолеть противника или справиться с проблемой.',
      'When somebody is trying to beat an opponent or a problem.',
    ],
    [
      ['*walka* z hałasem', 'борьба с шумом', 'the fight against noise'],
      ['wygrać *walkę*', 'выиграть бой', 'to win a fight'],
      ['bez *walki*', 'без боя', 'without a fight'],
      ['w *walce* z czasem', 'в борьбе со временем', 'in a race against time'],
      ['trening przed *walką*', 'тренировка перед боем', 'training before a fight'],
    ],
    [
      [
        'Szczepienia pomagają w *walce* z grypą.',
        'Прививки помогают в борьбе с гриппом.',
        'Vaccinations help in the fight against flu.',
      ],
      [
        'W finale czeka nas trudna *walka*, rywale są w świetnej formie.',
        'В финале нас ждёт тяжёлая борьба: соперники в отличной форме.',
        'We’re in for a tough fight in the final, our opponents are in great shape.',
      ],
      [
        'Po godzinnej *walce* z namiotem spaliśmy w samochodzie. Namiot spał na trawie.',
        'После часовой борьбы с палаткой мы спали в машине. Палатка спала на траве.',
        'After an hour’s battle with the tent we slept in the car. The tent slept on the grass.',
      ],
    ],
    [
      ['*walka* o medal', 'борьба за медаль', 'a fight for a medal'],
      ['*walka* na poduszki', 'бой подушками', 'a pillow fight'],
    ]
  ),
  wieczór: page(
    [
      'Pora dnia po zachodzie słońca, przed nocą.',
      'Время между днём и ночью, когда темнеет и все возвращаются домой.',
      'The part of the day between afternoon and night.',
    ],
    [
      ['dobry *wieczór*', 'добрый вечер', 'good evening'],
      ['*wieczorem* jestem w domu', 'вечером я дома', 'I’m at home in the evening'],
      ['tamtego *wieczoru*', 'в тот вечер', 'that evening'],
      ['długie zimowe *wieczory*', 'длинные зимние вечера', 'long winter evenings'],
      ['kilka *wieczorów* z rzędu', 'несколько вечеров подряд', 'several evenings in a row'],
    ],
    [
      [
        'Dziś *wieczorem* nie mogę, może jutro po pracy?',
        'Сегодня вечером не могу, может, завтра после работы?',
        'I can’t make it this evening, how about tomorrow after work?',
      ],
      [
        'Plan na *wieczór*: koc, herbata i serial, przy którym zasnę.',
        'План на вечер: плед, чай и сериал, под который я усну.',
        'The plan for the evening: a blanket, tea and a series to fall asleep to.',
      ],
      [
        'Cały *wieczór* wybieraliśmy film i poszliśmy spać.',
        'Мы весь вечер выбирали фильм и пошли спать.',
        'We spent the whole evening choosing a film and then went to bed.',
      ],
    ],
    [
      ['co *wieczór*', 'каждый вечер', 'every evening'],
      ['*wieczór* kawalerski', 'мальчишник', 'a stag night'],
    ],
    [
      '«Вечером» – wieczorem, без предлога. А «до вечера» – do wieczora, хотя «того вечера» – tamtego wieczoru.',
      'In the evening is one word, wieczorem, with no preposition. Until the evening is do wieczora.',
    ]
  ),
  wolny: page(
    [
      'Taki, którego nikt nie zajmuje, albo taki, który nie musi pracować. Także: nie szybki.',
      'Никем не занятый или не обязанный работать. А ещё «медленный»: wolny internet.',
      'Not taken by anybody, or with no work to do. It also means slow: wolny internet.',
    ],
    [
      ['*wolny* czas', 'свободное время', 'free time'],
      ['*wolne* miejsce', 'свободное место', 'an empty seat'],
      ['*wolna* sobota', 'выходная суббота', 'a Saturday off'],
      ['nie mamy *wolnych* pokoi', 'у нас нет свободных номеров', 'we have no rooms available'],
      ['jutro mam *wolne*', 'завтра у меня выходной', 'I’m off tomorrow'],
    ],
    [
      [
        'Czy są jeszcze *wolne* terminy w tym tygodniu?',
        'На этой неделе ещё можно записаться?',
        'Are there any appointments left this week?',
      ],
      [
        'Internet jest tu tak *wolny*, że zwykły list doszedłby szybciej.',
        'Интернет здесь такой медленный, что обычное письмо дошло бы быстрее.',
        'The internet here is so slow that an ordinary letter would get there faster.',
      ],
      [
        'W *wolnych* chwilach Dzejson haftuje poduszki i prosi, żeby o tym nie mówić.',
        'В свободные минуты Джейсон вышивает подушки и просит об этом не рассказывать.',
        'In his free moments Dzejson embroiders cushions and asks us not to mention it.',
      ],
    ],
    [
      ['dzień *wolny* od pracy', 'нерабочий день', 'a public holiday, a day off'],
      ['*wolny* rynek', 'свободный рынок', 'the free market'],
    ],
    [
      'Бесплатный – darmowy или bezpłatny. Wolny в этом смысле – только в wstęp wolny, «вход свободный».',
      'Free of charge is darmowy or bezpłatny. Only in wstęp wolny, “free entry”, does wolny have that sense.',
    ]
  ),
  tata: page(
    [
      'Tak dzieci mówią do ojca, także te dorosłe.',
      'Так называют отца, причём и взрослые дети тоже.',
      'What people call their father, grown-up children included.',
    ],
    [
      ['mój *tata*', 'мой папа', 'my dad'],
      ['zapytaj *tatę*', 'спроси папу', 'ask Dad'],
      ['kurtka *taty*', 'папина куртка', 'Dad’s jacket'],
      ['pomagać *tacie*', 'помогать папе', 'to help Dad'],
      ['z *tatą* na rybach', 'с папой на рыбалке', 'fishing with Dad'],
    ],
    [
      [
        '*Tata* odbierze cię dziś ze szkoły o piętnastej.',
        'Папа сегодня заберёт тебя из школы в три.',
        'Dad will pick you up from school at three today.',
      ],
      [
        '*Tata* naprawia wszystko taśmą klejącą, więc nasz samochód szeleści.',
        'Папа всё чинит скотчем, поэтому наша машина шуршит.',
        'Dad fixes everything with sticky tape, so our car rustles.',
      ],
      [
        'W sobotę pomagam *tacie* malować płot.',
        'В субботу я помогаю папе красить забор.',
        'On Saturday I’m helping Dad paint the fence.',
      ],
    ],
    [
      ['mama i *tata*', 'мама и папа', 'mum and dad'],
      ['zostać *tatą*', 'стать папой', 'to become a dad'],
    ],
    [
      'Обращаясь к папе, говорят tato! А Папа Римский – papież.',
      'It ends in -a but is masculine: mój tata, mojego taty. When you call him, it’s tato!',
    ]
  ),
  rano: page(
    [
      'Na początku dnia, zaraz po nocy. Mniej więcej do dziesiątej.',
      'В начале дня, сразу после ночи. Примерно до десяти.',
      'At the start of the day, after the night. Roughly until ten o’clock.',
    ],
    [
      ['jutro *rano*', 'завтра утром', 'tomorrow morning'],
      ['o szóstej *rano*', 'в шесть утра', 'at six in the morning'],
      ['*rano* i wieczorem', 'утром и вечером', 'morning and evening'],
      ['wczoraj *rano*', 'вчера утром', 'yesterday morning'],
      ['wcześnie *rano*', 'рано утром', 'early in the morning'],
    ],
    [
      [
        'Tabletkę proszę brać *rano*, przed jedzeniem.',
        'Таблетку принимайте утром, до еды.',
        'Take the tablet in the morning, before food.',
      ],
      [
        '*Rano* pociągi są pełne, lepiej jechać po dziewiątej.',
        'Утром поезда переполнены, лучше ехать после девяти.',
        'The trains are packed in the morning, it’s better to go after nine.',
      ],
      [
        'Kto *rano* wstaje, ten robi kawę wszystkim innym.',
        'Кто рано встаёт, тот варит кофе всем остальным.',
        'Whoever gets up early makes the coffee for everyone else.',
      ],
    ],
    [
      ['dziś *rano*', 'сегодня утром', 'this morning'],
      ['z samego *rana*', 'с самого утра', 'first thing in the morning'],
    ],
    [
      'Rano – это «утром». А русское «рано» – wcześnie: przyszłam za wcześnie.',
      'Rano is “in the morning”. “Early” is wcześnie: przyszłam za wcześnie, I came too early.',
    ]
  ),
};
