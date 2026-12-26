import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  korytarz: page(
    [
      'Długie, wąskie miejsce, z którego wchodzi się do pokoi.',
      'Длинный узкий проход, из которого двери ведут в комнаты.',
      'A long narrow space with doors leading off it into rooms.',
    ],
    [
      ['wąski *korytarz*', 'узкий коридор', 'a narrow corridor'],
      ['koniec *korytarza*', 'конец коридора', 'the end of the corridor'],
      ['czekać na *korytarzu*', 'ждать в коридоре', 'to wait in the corridor'],
      ['iść *korytarzem*', 'идти по коридору', 'to walk along the corridor'],
      ['szkolne *korytarze*', 'школьные коридоры', 'school corridors'],
    ],
    [
      [
        'Toaleta jest na końcu *korytarza*, po lewej stronie.',
        'Туалет в конце коридора, слева.',
        'The toilet is at the end of the corridor, on the left.',
      ],
      [
        'W naszym *korytarzu* mieszkają trzy kurtki na jedną osobę.',
        'У нас в коридоре на каждого человека приходится по три куртки.',
        'In our hallway there are three jackets living there for every person.',
      ],
      [
        'Pan Rudek przeszedł *korytarzem* na palcach, żeby nikt go o nic nie poprosił.',
        'Рудек прошёл по коридору на цыпочках, чтобы никто ни о чём его не попросил.',
        'Rudek tiptoed down the corridor so that nobody would ask him for anything.',
      ],
    ],
    [
      ['*korytarz* życia', 'коридор для скорой на дороге', 'a clear lane for an ambulance'],
      ['na końcu *korytarza*', 'в конце коридора', 'at the end of the corridor'],
    ],
    [
      'Идти по коридору – творительный без предлога: idę korytarzem. А «в коридоре» чаще всего na korytarzu, особенно в школе, на работе и в учреждении.',
      'To walk along a corridor is iść korytarzem. In schools and offices, waiting in the corridor is na korytarzu.',
    ]
  ),
  przestępca: page(
    [
      'Ktoś, kto poważnie łamie prawo.',
      'Человек, который серьёзно нарушил закон.',
      'Somebody who has seriously broken the law.',
    ],
    [
      ['groźny *przestępca*', 'опасный преступник', 'a dangerous criminal'],
      ['ślady *przestępcy*', 'следы преступника', 'the criminal’s traces'],
      ['rozpoznać *przestępcę*', 'опознать преступника', 'to identify the criminal'],
      ['okazał się *przestępcą*', 'он оказался преступником', 'he turned out to be a criminal'],
      [
        '*przestępcy* działają w sieci',
        'преступники действуют в интернете',
        'criminals operate online',
      ],
    ],
    [
      [
        'Sąd skazał *przestępcę* na pięć lat więzienia.',
        'Суд приговорил преступника к пяти годам тюрьмы.',
        'The court sentenced the criminal to five years in prison.',
      ],
      [
        'Internetowi *przestępcy* często udają pracowników banku.',
        'Интернет-преступники часто выдают себя за сотрудников банка.',
        'Online criminals often pretend to be bank staff.',
      ],
      [
        'W tym serialu *przestępcą* zawsze okazuje się ten najmilszy.',
        'В этом сериале преступником всегда оказывается самый милый.',
        'In this series the criminal always turns out to be the nicest one.',
      ],
    ],
    [
      ['ścigać *przestępcę*', 'преследовать преступника', 'to pursue a criminal'],
      ['złapać *przestępcę*', 'поймать преступника', 'to catch a criminal'],
    ],
    [
      'Во множественном числе – przestępcy, а в родительном и винительном przestępców. «Преступление» – przestępstwo, не путай с przestępcą.',
      'The person is przestępca, the crime is przestępstwo.',
    ]
  ),
  eksperyment: page(
    [
      'Robisz coś na próbę, żeby zobaczyć, co z tego wyjdzie.',
      'Когда делаешь что-то на пробу, чтобы посмотреть, что получится.',
      'Doing something as a test, to see what comes of it.',
    ],
    [
      ['ciekawy *eksperyment*', 'интересный эксперимент', 'an interesting experiment'],
      ['wyniki *eksperymentu*', 'результаты эксперимента', 'the results of the experiment'],
      ['udział w *eksperymencie*', 'участие в эксперименте', 'taking part in an experiment'],
      ['przed *eksperymentem*', 'перед экспериментом', 'before the experiment'],
      ['*eksperymenty* w kuchni', 'эксперименты на кухне', 'experiments in the kitchen'],
    ],
    [
      [
        'Profesor powtórzył *eksperyment* trzy razy i za każdym razem spalił tost.',
        'Профессор повторил эксперимент трижды и каждый раз сжёг гренку.',
        'The professor repeated the experiment three times and burnt the toast every time.',
      ],
      [
        'Po udanym *eksperymencie* dzieci chciały od razu zrobić drugi.',
        'После удачного опыта дети сразу захотели провести второй.',
        'After the successful experiment the children wanted to do another one straight away.',
      ],
      [
        'Praca z domu miała być tylko *eksperymentem* na miesiąc.',
        'Работа из дома должна была быть всего лишь экспериментом на месяц.',
        'Working from home was only supposed to be a month’s experiment.',
      ],
    ],
    [
      ['przeprowadzić *eksperyment*', 'провести эксперимент', 'to carry out an experiment'],
      ['*eksperyment* naukowy', 'научный эксперимент', 'a scientific experiment'],
    ],
    [
      '«Ставить опыт» по-польски robić или przeprowadzać eksperyment, не stawiać. А «опыт» как знания и навыки – doświadczenie.',
      'Experience as skill is doświadczenie, not eksperyment.',
    ]
  ),
  wówczas: page(
    [
      'To bardziej książkowe „wtedy”: w tamtym czasie albo w takim przypadku.',
      'Книжный вариант слова wtedy: в то время или в таком случае.',
      'A more formal word for wtedy: at that time, or in that case.',
    ],
    [
      ['*wówczas* jeszcze studiowałem', 'тогда я ещё учился', 'I was still a student then'],
      ['już *wówczas* było jasne', 'уже тогда было ясно', 'it was clear even then'],
      [
        '*wówczas* należy zadzwonić',
        'в этом случае следует позвонить',
        'in that case one should call',
      ],
      ['*wówczas* mniej się zarabiało', 'тогда меньше зарабатывали', 'people earned less then'],
    ],
    [
      [
        'Internet był *wówczas* wolny, ale cierpliwości mieliśmy więcej.',
        'Интернет тогда был медленный, зато терпения у нас было больше.',
        'The internet was slow back then, but we had more patience.',
      ],
      [
        'Jeśli włączy się alarm, *wówczas* należy wyjść schodami.',
        'Если сработает сигнализация, следует выходить по лестнице.',
        'If the alarm goes off, you should leave by the stairs.',
      ],
      [
        'Kupiłem to mieszkanie dziesięć lat temu, *wówczas* wydawało się ogromne.',
        'Я купил эту квартиру десять лет назад, тогда она казалась огромной.',
        'I bought this flat ten years ago, and at the time it seemed enormous.',
      ],
    ],
    [
      ['już *wówczas*', 'уже тогда', 'even then'],
      ['dopiero *wówczas*', 'только тогда', 'only then'],
    ],
    [
      'Wówczas звучит книжно: в разговоре поляки говорят wtedy.',
      'Wówczas is bookish; in everyday talk say wtedy.',
    ]
  ),
  wsadzić: page(
    [
      'Włożyć coś głęboko do środka, często szybko i bez ceremonii.',
      'Засунуть что-то внутрь, часто быстро и без церемоний.',
      'To push something right inside, often quickly and without much care.',
    ],
    [
      [
        '*wsadzić* nos w cudze sprawy',
        'сунуть нос в чужие дела',
        'to poke your nose into other people’s business',
      ],
      [
        '*wsadzę* ciasto do piekarnika',
        'я поставлю пирог в духовку',
        'I’ll put the cake in the oven',
      ],
      [
        '*wsadziła* list do kieszeni',
        'она сунула письмо в карман',
        'she stuck the letter in her pocket',
      ],
      ['*wsadź* to do torby', 'сунь это в сумку', 'stick it in your bag'],
      ['*wsadzili* go do więzienia', 'его посадили в тюрьму', 'they put him in prison'],
    ],
    [
      [
        '*Wsadź* kwiaty do wody, bo zaraz zwiędną.',
        'Поставь цветы в воду, а то завянут.',
        'Put the flowers in water or they’ll wilt.',
      ],
      [
        'Dzejson *wsadził* głowę przez drzwi i zapytał, czy ktoś chce grzywkę.',
        'Джейсон просунул голову в дверь и спросил, не хочет ли кто-нибудь чёлку.',
        'Dzejson stuck his head round the door and asked if anyone wanted a fringe.',
      ],
      [
        'Babcia *wsadziła* wnuka do pociągu i od razu zadzwoniła do jego mamy.',
        'Бабушка посадила внука в поезд и сразу позвонила его маме.',
        'Gran put her grandson on the train and rang his mum at once.',
      ],
    ],
    [
      ['*wsadzić* rękę do kieszeni', 'сунуть руку в карман', 'to put your hand in your pocket'],
      ['*wsadzić* kogoś do pociągu', 'посадить кого-то на поезд', 'to put somebody on a train'],
    ],
    [
      'Wsadzić – это и «засунуть», и «посадить» в поезд или в тюрьму. А посадить дерево – posadzić.',
      'Planting a tree is posadzić; wsadzić is to stick something inside.',
    ]
  ),
  trójka: page(
    [
      'Cyfra 3, trzy osoby razem, szkolna ocena albo tramwaj numer 3.',
      'Цифра 3, трое вместе, школьная оценка или трамвай номер 3.',
      'The digit 3, three people together, a school mark or tram number 3.',
    ],
    [
      ['nasza *trójka*', 'наша тройка', 'the three of us'],
      ['mają *trójkę* dzieci', 'у них трое детей', 'they have three children'],
      ['jechać *trójką*', 'ехать на тройке', 'to take the number 3'],
      ['dwie *trójki* z matematyki', 'две тройки по математике', 'two threes in maths'],
      ['pracować w *trójkach*', 'работать по трое', 'to work in threes'],
    ],
    [
      [
        'Do centrum najszybciej dojedziesz *trójką*.',
        'До центра быстрее всего доехать на тройке.',
        'The quickest way into town is on the number three.',
      ],
      [
        'Karolina ma w redakcji *trójkę* stażystów i jeden czajnik.',
        'У Каролины в редакции трое стажёров и один чайник.',
        'Karolina has three trainees in the newsroom and one kettle.',
      ],
      [
        'Napisz tu *trójkę*, a nie ósemkę, bo to mój numer mieszkania.',
        'Напиши здесь тройку, а не восьмёрку: это номер моей квартиры.',
        'Write a three here, not an eight: it’s my flat number.',
      ],
    ],
    [
      ['*trójka* przyjaciół', 'трое друзей', 'three friends'],
      ['dostać *trójkę*', 'получить тройку', 'to get a three'],
    ],
    [
      'Польская trójka в школе – это dostateczny, средняя оценка: лучшая – szóstka.',
      'Polish school marks run up to six, so a three is only “satisfactory”.',
    ]
  ),
  studio: page(
    [
      'Miejsce, w którym nagrywa się programy albo muzykę, albo pracownia artysty.',
      'Место, где записывают передачи и музыку, или мастерская художника.',
      'A place where programmes or music are recorded, or an artist’s workshop.',
    ],
    [
      ['nowe *studio*', 'новая студия', 'a new studio'],
      ['drzwi do *studia*', 'дверь в студию', 'the studio door'],
      ['być w *studiu*', 'быть в студии', 'to be in the studio'],
      ['radio ma sześć *studiów*', 'у радио шесть студий', 'the station has six studios'],
      ['dwa *studia* nagrań', 'две студии звукозаписи', 'two recording studios'],
    ],
    [
      [
        'Zespół wynajął *studio* na dwa dni, żeby nagrać trzy piosenki.',
        'Группа сняла студию на два дня, чтобы записать три песни.',
        'The band booked a studio for two days to record three songs.',
      ],
      [
        'W *studiu* panuje cisza, tylko komuś burczy w brzuchu.',
        'В студии тишина, только у кого-то урчит в животе.',
        'The studio is silent, except for somebody’s rumbling stomach.',
      ],
      [
        'Bociana śpiewa tak głośno, że w *studiu* staje trzy metry od mikrofonu.',
        'Бочана поёт так громко, что в студии встаёт за три метра от микрофона.',
        'Bociana sings so loudly that in the studio she stands three metres from the microphone.',
      ],
    ],
    [
      ['*studio* nagrań', 'студия звукозаписи', 'a recording studio'],
      ['gość w *studiu*', 'гость в студии', 'a studio guest'],
    ],
    [
      'Studia во множественном – это ещё и «учёба в вузе»: jestem na studiach. А квартира-студия – чаще kawalerka.',
      'Studia in the plural usually means university studies.',
    ]
  ),
  płeć: page(
    [
      'To, czy ktoś jest kobietą, czy mężczyzną.',
      'То, женщина человек или мужчина.',
      'Whether somebody is female or male.',
    ],
    [
      ['*płeć* dziecka', 'пол ребёнка', 'the baby’s sex'],
      ['bez względu na *płeć*', 'независимо от пола', 'regardless of sex'],
      ['osoba tej samej *płci*', 'человек того же пола', 'a person of the same sex'],
      ['równość *płci*', 'равенство полов', 'gender equality'],
      ['obie *płcie*', 'оба пола', 'both sexes'],
    ],
    [
      [
        'Proszę podać imię, nazwisko, datę urodzenia i *płeć*.',
        'Укажите имя, фамилию, дату рождения и пол.',
        'Please give your first name, surname, date of birth and sex.',
      ],
      [
        'W tym konkursie mogą startować wszyscy, bez względu na *płeć* i wiek.',
        'В этом конкурсе могут участвовать все, независимо от пола и возраста.',
        'Everyone can enter this contest, whatever their sex and age.',
      ],
      [
        'Rodzice nie chcą znać *płci* dziecka przed porodem.',
        'Родители не хотят знать пол ребёнка до родов.',
        'The parents don’t want to know the baby’s sex before the birth.',
      ],
    ],
    [
      ['równouprawnienie *płci*', 'равноправие полов', 'equal rights of the sexes'],
      ['*płeć* piękna', 'прекрасный пол', 'the fair sex'],
    ],
    [
      'Płeć женского рода: ta płeć, родительный płci. «Пол» в комнате – podłoga.',
      'Płeć is feminine; a floor in a room is podłoga.',
    ]
  ),
  ser: page(
    [
      'Jedzenie z mleka: biały, miękki, albo żółty, twardy.',
      'Еда из молока: белый творог или твёрдый «жёлтый» сыр.',
      'Food made from milk: soft white curd cheese or hard yellow cheese.',
    ],
    [
      ['żółty *ser*', 'твёрдый сыр', 'hard cheese'],
      ['kanapka z *serem*', 'бутерброд с сыром', 'a cheese sandwich'],
      ['kawałek *sera*', 'кусок сыра', 'a piece of cheese'],
      ['pierogi z *serem*', 'вареники с творогом', 'dumplings with curd cheese'],
      ['francuskie *sery*', 'французские сыры', 'French cheeses'],
    ],
    [
      [
        'Na śniadanie jem chleb z *serem* i pomidorem.',
        'На завтрак я ем хлеб с сыром и помидором.',
        'For breakfast I have bread with cheese and tomato.',
      ],
      [
        'Szarlotka dała do ciasta tyle *sera*, że wyszedł sernik.',
        'Шарлотка положила в тесто столько творога, что получился чизкейк.',
        'Szarlotka put so much curd cheese in the dough that it came out as a cheesecake.',
      ],
      [
        'W lodówce został tylko *ser* i on już ma swoje plany.',
        'В холодильнике остался только сыр, и у него уже свои планы на жизнь.',
        'The only thing left in the fridge is some cheese, and it has plans of its own.',
      ],
    ],
    [
      ['biały *ser*', 'творог', 'curd cheese'],
      ['tarty *ser*', 'тёртый сыр', 'grated cheese'],
    ],
    [
      'Biały ser – это не брынза, а творог (twaróg). Родительный – sera, не „seru”.',
      'Biały ser is curd cheese. The genitive is sera.',
    ]
  ),
  śmiech: page(
    [
      'Głos, który wydajemy, kiedy coś nas bawi.',
      'Звуки, которые мы издаём, когда нам смешно.',
      'The sound we make when something amuses us.',
    ],
    [
      ['głośny *śmiech*', 'громкий смех', 'loud laughter'],
      ['nie mogę wytrzymać ze *śmiechu*', 'сил нет, как смешно', 'I can’t stop laughing'],
      ['wybuchnąć *śmiechem*', 'расхохотаться', 'to burst out laughing'],
      [
        'mówić o czymś ze *śmiechem*',
        'говорить о чём-то со смехом',
        'to talk about something laughingly',
      ],
      ['słychać *śmiechy*', 'слышны смешки', 'laughter can be heard'],
    ],
    [
      [
        'Dzejson ma taki *śmiech*, że klienci przychodzą także po to, żeby go posłuchać.',
        'У Джейсона такой смех, что клиенты приходят и затем, чтобы его послушать.',
        'Dzejson has such a laugh that clients come partly to hear it.',
      ],
      [
        'Umieraliśmy ze *śmiechu*, kiedy tata próbował tańczyć jak młodzież.',
        'Мы умирали со смеху, когда папа пытался танцевать как молодёжь.',
        'We were dying of laughter when Dad tried to dance like the young ones.',
      ],
      [
        'Na zebraniu ktoś zasnął i *śmiech* obudził go szybciej niż budzik.',
        'На собрании кто-то уснул, и смех разбудил его быстрее будильника.',
        'Somebody dozed off at the meeting, and the laughter woke them faster than an alarm clock.',
      ],
    ],
    [
      ['pękać ze *śmiechu*', 'лопаться со смеху', 'to split your sides laughing'],
      ['wybuch *śmiechu*', 'взрыв смеха', 'a burst of laughter'],
    ],
    [
      '«Со смеху» – ze śmiechu, а «расхохотаться» – wybuchnąć śmiechem, без предлога.',
      'It is ze śmiechu for “with laughter”, and wybuchnąć śmiechem for “to burst out laughing”.',
    ]
  ),
  zabawka: page(
    [
      'Rzecz, którą bawi się dziecko, a czasem i dorosły.',
      'Вещь, с которой играет ребёнок, а иногда и взрослый.',
      'A thing a child plays with, and sometimes a grown-up too.',
    ],
    [
      ['pluszowa *zabawka*', 'плюшевая игрушка', 'a soft toy'],
      ['część *zabawki*', 'деталь игрушки', 'a part of a toy'],
      ['bawić się *zabawkami*', 'играть в игрушки', 'to play with toys'],
      ['sklep z *zabawkami*', 'магазин игрушек', 'a toy shop'],
      ['pudło *zabawek*', 'коробка игрушек', 'a box of toys'],
    ],
    [
      [
        'Przed snem trzeba pozbierać wszystkie *zabawki* z podłogi.',
        'Перед сном нужно собрать все игрушки с пола.',
        'All the toys have to be picked up off the floor before bed.',
      ],
      [
        'Teodor kupił *zabawkę* dla bratanka i przez pół wieczoru sam ją testował.',
        'Теодор купил игрушку племяннику и полвечера сам её испытывал.',
        'Teodor bought a toy for his nephew and spent half the evening testing it himself.',
      ],
      [
        'Ta *zabawka* gra melodię, której nie da się wyłączyć.',
        'Эта игрушка играет мелодию, которую невозможно выключить.',
        'This toy plays a tune that can’t be switched off.',
      ],
    ],
    [
      ['*zabawka* dla psa', 'игрушка для собаки', 'a dog toy'],
      ['elektroniczna *zabawka*', 'электронная игрушка', 'an electronic toy'],
    ]
  ),
  dwadzieścia: page(
    ['Liczba 20: dwa razy po dziesięć.', 'Число 20: две десятки.', 'The number 20: two tens.'],
    [
      ['*dwadzieścia* złotych', 'двадцать злотых', 'twenty zlotys'],
      ['po *dwudziestu* minutach', 'через двадцать минут', 'after twenty minutes'],
      ['z *dwudziestoma* osobami', 'с двадцатью людьми', 'with twenty people'],
      ['*dwadzieścia* pięć lat', 'двадцать пять лет', 'twenty-five years'],
      ['około *dwudziestu* stopni', 'около двадцати градусов', 'about twenty degrees'],
    ],
    [
      [
        'Autobus spóźnił się o *dwadzieścia* minut, a ja o dwadzieścia jeden.',
        'Автобус опоздал на двадцать минут, а я на двадцать одну.',
        'The bus was twenty minutes late, and I was twenty-one.',
      ],
      [
        'Poproszę *dwadzieścia* deko szynki.',
        'Мне, пожалуйста, двести граммов ветчины.',
        'Twenty decagrams of ham, please.',
      ],
      [
        'Na urodziny przyszło *dwudziestu* gości, a krzeseł było sześć.',
        'На день рождения пришло двадцать гостей, а стульев было шесть.',
        'Twenty guests came to the birthday and there were six chairs.',
      ],
    ],
    [
      ['*dwadzieścia* kilka', 'двадцать с небольшим', 'twenty-odd'],
      ['za *dwadzieścia* ósma', 'без двадцати восемь', 'twenty to eight'],
    ],
    [
      'С мужчинами и смешанной компанией – dwudziestu, а глагол в среднем роде единственного числа: przyszło dwudziestu gości.',
      'With men or mixed groups use dwudziestu with a neuter singular verb: przyszło dwudziestu gości.',
    ]
  ),
  śliczny: page(
    [
      'Bardzo ładny, zwykle mały i miły.',
      'Очень красивый, обычно что-то милое и небольшое.',
      'Very pretty, usually something small and sweet.',
    ],
    [
      ['*śliczny* domek', 'прелестный домик', 'a lovely little house'],
      ['*śliczna* sukienka', 'прелестное платье', 'a lovely dress'],
      ['*śliczne* dziecko', 'прелестный ребёнок', 'a lovely child'],
      ['w *ślicznej* okolicy', 'в прелестной местности', 'in a lovely area'],
      [
        'balkon ze *ślicznymi* kwiatami',
        'балкон с чудесными цветами',
        'a balcony with lovely flowers',
      ],
    ],
    [
      [
        'Dziękuję za kwiaty, są naprawdę *śliczne*.',
        'Спасибо за цветы, они правда прелестные.',
        'Thank you for the flowers, they’re really lovely.',
      ],
      [
        'Szarlotka upiekła *śliczny* tort, którego nikt nie miał odwagi pokroić.',
        'Шарлотка испекла такой прелестный торт, что никто не решался его разрезать.',
        'Szarlotka baked such a lovely cake that nobody dared to cut it.',
      ],
      [
        'Wynajęliśmy pokój ze *ślicznym* widokiem na parking.',
        'Мы сняли комнату с прелестным видом на парковку.',
        'We rented a room with a lovely view of the car park.',
      ],
    ],
    [
      ['*śliczny* uśmiech', 'чудесная улыбка', 'a lovely smile'],
      ['*śliczna* pogoda', 'чудесная погода', 'lovely weather'],
    ]
  ),
  oby: page(
    [
      'Tak mówisz, kiedy bardzo czegoś chcesz i nic więcej nie możesz zrobić.',
      'Говорят, когда очень чего-то хочется, а сделать больше ничего нельзя.',
      'Said when you badly want something and can do nothing more about it.',
    ],
    [
      ['*oby* jak najszybciej', 'поскорее бы', 'the sooner the better'],
      ['*oby* nie!', 'только бы нет!', 'I hope not'],
      ['*oby* tak dalej', 'так держать', 'keep it up'],
      ['*oby* ci się udało', 'пусть у тебя получится', 'may you succeed'],
      [
        '*oby* to był ostatni raz',
        'пусть это будет в последний раз',
        'let’s hope it was the last time',
      ],
    ],
    [
      [
        '*Oby* pociąg się nie spóźnił, bo mam tylko sześć minut na przesiadkę.',
        'Только бы поезд не опоздал: у меня всего шесть минут на пересадку.',
        'Let’s hope the train isn’t late: I only have six minutes to change.',
      ],
      [
        'Wyniki były dobre. *Oby* tak dalej!',
        'Результаты были хорошие. Так держать!',
        'The results were good. Keep it up!',
      ],
      [
        'Pan Rudek usłyszał wiertarkę i westchnął: *oby* to był tylko sen.',
        'Рудек услышал дрель и вздохнул: хоть бы это был всего лишь сон.',
        'Rudek heard a drill and sighed: let it be only a dream.',
      ],
    ],
    [
      ['*oby* jak najlepiej', 'пусть всё будет как можно лучше', 'let’s hope for the best'],
      ['*oby* tylko', 'только бы', 'if only'],
    ],
    [
      'После oby глагол обычно в прошедшем времени, даже о будущем: oby się udało. Русское «лишь бы» передаётся через oby или byle.',
      'After oby the verb is usually in the past form, even about the future: oby się udało.',
    ]
  ),
  zewnętrzny: page(
    [
      'Ten, który jest na zewnątrz albo przychodzi z zewnątrz.',
      'Тот, что снаружи или приходит извне.',
      'On the outside, or coming from outside.',
    ],
    [
      ['*zewnętrzny* dysk', 'внешний диск', 'an external drive'],
      ['*zewnętrzna* strona okna', 'внешняя сторона окна', 'the outer side of a window'],
      ['*zewnętrzne* drzwi', 'наружная дверь', 'the outside door'],
      ['firma *zewnętrzna*', 'сторонняя фирма', 'an outside company'],
      ['od *zewnętrznej* strony', 'с внешней стороны', 'from the outside'],
    ],
    [
      [
        'Zdjęcia zapisuję na *zewnętrznym* dysku, na wszelki wypadek.',
        'Фотографии я сохраняю на внешнем диске, на всякий случай.',
        'I save the photos on an external drive, just in case.',
      ],
      [
        'Okna od *zewnętrznej* strony myje Teodor, bo tylko on ma długi kij.',
        'Окна снаружи моет Теодор: только у него есть длинная палка.',
        'Teodor washes the outsides of the windows because only he has a long pole.',
      ],
      [
        'Szkolenie prowadziła *zewnętrzna* firma, a kawę przynieśliśmy sami.',
        'Обучение вела сторонняя фирма, а кофе мы принесли сами.',
        'The training was run by an outside company, and we brought our own coffee.',
      ],
    ],
    [
      ['do użytku *zewnętrznego*', 'для наружного применения', 'for external use only'],
      ['*zewnętrzny* wygląd', 'внешний вид', 'outward appearance'],
    ]
  ),
  świadomy: page(
    [
      'Ktoś, kto wie, co robi i co z tego może wyniknąć.',
      'Тот, кто знает, что делает и чем это может кончиться.',
      'Somebody who knows what they are doing and what may come of it.',
    ],
    [
      ['*świadomy* wybór', 'осознанный выбор', 'a conscious choice'],
      ['jestem *świadoma* ryzyka', 'я осознаю риск', 'I am aware of the risk'],
      ['*świadome* zakupy', 'осознанные покупки', 'mindful shopping'],
      ['*świadomi* klienci', 'сознательные клиенты', 'well-informed customers'],
      ['to była *świadoma* decyzja', 'это было осознанное решение', 'it was a deliberate decision'],
    ],
    [
      [
        'Czy jest pani *świadoma*, że umowa trwa dwa lata?',
        'Вы отдаёте себе отчёт, что договор заключён на два года?',
        'Are you aware that the contract runs for two years?',
      ],
      [
        'To był mój *świadomy* wybór: mniej pieniędzy, więcej czasu.',
        'Это был мой осознанный выбор: меньше денег, больше времени.',
        'It was a conscious choice: less money, more time.',
      ],
      [
        'Profesor nie był *świadomy*, że od godziny ma dwa różne buty.',
        'Профессор не осознавал, что уже час ходит в разных ботинках.',
        'The professor wasn’t aware that he had had odd shoes on for an hour.',
      ],
    ],
    [
      ['być *świadomym* czegoś', 'осознавать что-то', 'to be aware of something'],
      ['*świadomy* konsument', 'сознательный потребитель', 'a conscious consumer'],
    ],
    [
      'Осознавать что – świadomy czego, родительный: świadomy ryzyka. «Сознательный» в смысле «дисциплинированный» – sumienny.',
      'Świadomy takes the genitive: świadomy ryzyka.',
    ]
  ),
  ogólny: page(
    [
      'Dotyczy całości, bez wchodzenia w drobiazgi.',
      'Касается всего в целом, без мелочей.',
      'About the whole thing, without going into small details.',
    ],
    [
      ['*ogólny* obraz', 'общая картина', 'the general picture'],
      ['*ogólna* zasada', 'общее правило', 'a general rule'],
      ['w *ogólnym* rozrachunku', 'в конечном счёте', 'all things considered'],
      ['*ogólne* wrażenie', 'общее впечатление', 'overall impression'],
      ['wiedza *ogólna*', 'общие знания', 'general knowledge'],
    ],
    [
      [
        '*Ogólne* wrażenie z wyjazdu mamy dobre, mimo deszczu.',
        'Общее впечатление от поездки у нас хорошее, несмотря на дождь.',
        'Our overall impression of the trip is good despite the rain.',
      ],
      [
        'Teodor woli liczby od *ogólnych* obietnic typu „będzie dobrze”.',
        'Теодор предпочитает цифры общим обещаниям вроде «всё будет хорошо».',
        'Teodor prefers figures to vague promises like “it’ll be fine”.',
      ],
      [
        'To *ogólna* zasada, ale w naszym biurze są wyjątki.',
        'Это общее правило, но в нашем офисе есть исключения.',
        'It’s a general rule, but our office has exceptions.',
      ],
    ],
    [
      ['*ogólne* pojęcie', 'общее представление', 'a general idea'],
      ['*ogólny* stan', 'общее состояние', 'the general condition'],
    ],
    [
      '«Общий» в смысле «совместный» – wspólny: wspólna kuchnia. Ogólny – это «в целом».',
      'A shared kitchen is wspólna; ogólny means general.',
    ]
  ),
  piękno: page(
    [
      'To, co zachwyca, kiedy się na to patrzy albo tego słucha.',
      'То, чем восхищаешься, когда смотришь или слушаешь.',
      'What delights you when you look at it or listen to it.',
    ],
    [
      ['*piękno* przyrody', 'красота природы', 'the beauty of nature'],
      ['poczucie *piękna*', 'чувство прекрасного', 'a sense of beauty'],
      ['zachwycać się *pięknem*', 'восхищаться красотой', 'to admire the beauty'],
      [
        'opowiadać o *pięknie* gór',
        'рассказывать о красоте гор',
        'to talk about the beauty of the mountains',
      ],
    ],
    [
      [
        'Turyści przyjeżdżają tu dla *piękna* krajobrazu i domowych pierogów.',
        'Туристы приезжают сюда ради красоты пейзажа и домашних вареников.',
        'Tourists come here for the beauty of the landscape and the home-made dumplings.',
      ],
      [
        'Bociana śpiewała o *pięknie* wiosny, a za oknem padał śnieg.',
        'Бочана пела о красоте весны, а за окном шёл снег.',
        'Bociana sang of the beauty of spring while it snowed outside.',
      ],
      [
        'Stare kamienice mają swoje *piękno*, choć windy w nich nie ma.',
        'У старых домов своя красота, хотя лифта в них нет.',
        'Old tenement houses have a beauty of their own, though they have no lift.',
      ],
    ],
    [
      ['*piękno* krajobrazu', 'красота пейзажа', 'the beauty of the landscape'],
      ['docenić *piękno*', 'оценить красоту', 'to appreciate the beauty'],
    ],
    [
      'О внешности человека говорят uroda, а не piękno: «она славится красотой» – słynie z urody.',
      'A person’s good looks are uroda; piękno is beauty in general.',
    ]
  ),
  toaleta: page(
    [
      'Pomieszczenie z sedesem i zwykle umywalką.',
      'Помещение с унитазом и обычно раковиной.',
      'A room with a lavatory and usually a washbasin.',
    ],
    [
      ['publiczna *toaleta*', 'общественный туалет', 'a public toilet'],
      ['kolejka do *toalety*', 'очередь в туалет', 'the queue for the toilet'],
      ['zamknąć *toaletę*', 'закрыть туалет', 'to lock the toilet'],
      ['być w *toalecie*', 'быть в туалете', 'to be in the toilet'],
      ['płatne *toalety*', 'платные туалеты', 'pay toilets'],
    ],
    [
      [
        '*Toaleta* dla klientów jest na dole, klucz u kelnera.',
        'Туалет для клиентов внизу, ключ у официанта.',
        'The customers’ toilet is downstairs; the waiter has the key.',
      ],
      [
        'Na dworcu za *toaletę* trzeba czasem zapłacić monetami.',
        'На вокзале за туалет иногда приходится платить монетами.',
        'At the station you sometimes have to pay for the toilet in coins.',
      ],
      [
        'W nowym mieszkaniu *toaleta* jest osobno, co ratuje poranki.',
        'В новой квартире туалет отдельный, и это спасает утро.',
        'In the new flat the toilet is separate, which saves the mornings.',
      ],
    ],
    [
      ['iść do *toalety*', 'идти в туалет', 'to go to the toilet'],
      ['skorzystać z *toalety*', 'воспользоваться туалетом', 'to use the toilet'],
    ]
  ),
  marsz: page(
    [
      'Szybkie, równe chodzenie, a także muzyka do takiego chodzenia.',
      'Быстрая ровная ходьба, а ещё музыка для такого шага.',
      'Brisk, even walking, and also the music to march to.',
    ],
    [
      ['długi *marsz*', 'долгий поход', 'a long march'],
      ['tempo *marszu*', 'темп ходьбы', 'walking pace'],
      ['ruszyć *marszem*', 'двинуться маршем', 'to set off marching'],
      ['*marsze* po górach', 'походы по горам', 'hikes in the mountains'],
      ['po *marszu* bolą nogi', 'после похода болят ноги', 'your legs ache after a march'],
    ],
    [
      [
        'Lekarz zalecił Teodorowi pół godziny *marszu* dziennie, więc Teodor kupił stoper.',
        'Врач посоветовал Теодору полчаса быстрой ходьбы в день, и Теодор купил секундомер.',
        'The doctor advised Teodor to walk briskly for half an hour a day, so Teodor bought a stopwatch.',
      ],
      [
        'Orkiestra gra *marsz*, a dzieci maszerują dookoła stołu.',
        'Оркестр играет марш, а дети маршируют вокруг стола.',
        'The band plays a march and the children parade round the table.',
      ],
      [
        'Po godzinie *marszu* doszliśmy do schroniska i od razu zamówiliśmy zupę.',
        'Через час пути мы дошли до приюта и сразу заказали суп.',
        'After an hour’s march we reached the mountain hut and ordered soup straight away.',
      ],
    ],
    [
      ['*marsz* weselny', 'свадебный марш', 'a wedding march'],
      ['*marsz* do łóżka!', 'марш в кровать!', 'off to bed!'],
    ]
  ),
  uczestnik: page(
    [
      'Ktoś, kto bierze w czymś udział.',
      'Тот, кто в чём-то участвует.',
      'Somebody who takes part in something.',
    ],
    [
      ['*uczestnik* konkursu', 'участник конкурса', 'a contestant'],
      ['lista *uczestników*', 'список участников', 'the list of participants'],
      [
        'rozdać *uczestnikom* długopisy',
        'раздать участникам ручки',
        'to hand out pens to the participants',
      ],
      [
        'rozmowa z *uczestnikiem* kursu',
        'разговор с участником курсов',
        'a talk with someone on the course',
      ],
      ['*uczestnicy* wycieczki', 'участники экскурсии', 'the people on the trip'],
    ],
    [
      [
        '*Uczestników* wycieczki prosimy o powrót do autokaru na czternastą.',
        'Участников экскурсии просим вернуться в автобус к четырнадцати часам.',
        'Would the people on the trip please be back at the coach by two.',
      ],
      [
        'Wszyscy *uczestnicy* ruchu muszą uważać na pieszych na przejściu.',
        'Все участники движения должны следить за пешеходами на переходе.',
        'All road users must watch out for pedestrians at crossings.',
      ],
      [
        'Dzejson był *uczestnikiem* turnieju szachowego, bo pomylił sale.',
        'Джейсон участвовал в шахматном турнире, потому что перепутал залы.',
        'Dzejson took part in a chess tournament because he got the wrong room.',
      ],
    ],
    [
      ['*uczestnik* wypadku', 'участник аварии', 'a person involved in an accident'],
      ['*uczestnicy* ruchu drogowego', 'участники дорожного движения', 'road users'],
    ],
    [
      'В винительном и родительном мн. числа одна форма: uczestników. «Участвовать» – brać udział w czymś, книжнее – uczestniczyć w czymś.',
      'To take part is brać udział w czymś or, more formally, uczestniczyć w czymś.',
    ]
  ),
  łapa: page(
    [
      'Noga zwierzęcia, a żartobliwie też ludzka ręka.',
      'Нога зверя, а в шутку и человеческая рука.',
      'An animal’s paw, and jokingly a human hand too.',
    ],
    [
      ['psia *łapa*', 'собачья лапа', 'a dog’s paw'],
      ['ślady *łap*', 'следы лап', 'paw prints'],
      ['daj *łapę*!', 'дай лапу!', 'give me your paw!'],
      ['z kością w *łapach*', 'с костью в лапах', 'with a bone in its paws'],
      ['cztery *łapy*', 'четыре лапы', 'four paws'],
    ],
    [
      [
        'Po spacerze trzeba wytrzeć psu *łapy*, zanim wejdzie na kanapę.',
        'После прогулки надо вытереть собаке лапы, пока она не залезла на диван.',
        'After a walk you have to wipe the dog’s paws before it gets on the sofa.',
      ],
      [
        'Na śniegu były ślady małych *łap*, pewnie lisa.',
        'На снегу были следы маленьких лап, наверное лисьих.',
        'There were small paw prints in the snow, probably a fox’s.',
      ],
      [
        'Niedźwiedź z zoo pomachał nam *łapą* i poszedł spać.',
        'Медведь в зоопарке помахал нам лапой и пошёл спать.',
        'The bear at the zoo waved its paw at us and went to sleep.',
      ],
    ],
    [
      ['*łapy* przy sobie!', 'руки прочь!', 'hands off!'],
      ['dać *łapę*', 'дать лапу', 'to give a paw'],
    ]
  ),
  krótko: page(
    [
      'Mało czasu, mało słów albo blisko przy głowie (o włosach).',
      'Мало времени, мало слов или коротко о стрижке.',
      'Little time, few words, or close-cropped hair.',
    ],
    [
      ['*krótko* mówiąc', 'короче говоря', 'in short'],
      ['ostrzyc się *krótko*', 'коротко постричься', 'to have your hair cut short'],
      ['byliśmy tam *krótko*', 'мы были там недолго', 'we weren’t there long'],
      ['na *krótko*', 'ненадолго', 'for a short while'],
      ['*krótko* po obiedzie', 'вскоре после обеда', 'shortly after lunch'],
    ],
    [
      [
        'Poproszę *krótko* po bokach, a na górze bez szaleństw.',
        'Покороче по бокам, пожалуйста, а сверху без излишеств.',
        'Short at the sides, please, and nothing wild on top.',
      ],
      [
        'Wyszłam z pracy *krótko* przed czwartą i od razu utknęłam w korku.',
        'Я вышла с работы незадолго до четырёх и сразу застряла в пробке.',
        'I left work shortly before four and got stuck in traffic straight away.',
      ],
      [
        '*Krótko* mówiąc, nie mamy ani biletów, ani noclegu.',
        'Короче говоря, у нас нет ни билетов, ни ночлега.',
        'In short, we have neither tickets nor a room.',
      ],
    ],
    [
      ['*krótko* i na temat', 'коротко и по делу', 'short and to the point'],
      ['trzymać kogoś *krótko*', 'держать кого-то в строгости', 'to keep somebody on a tight rein'],
    ],
    [
      '«Недолго» – krótko: byliśmy tam krótko. А niedługo чаще всего значит «скоро»: niedługo wrócę.',
      '“Not for long” is krótko: byliśmy tam krótko. Niedługo usually means “soon”: niedługo wrócę.',
    ]
  ),
  klasyczny: page(
    [
      'Tradycyjny, sprawdzony albo typowy dla czegoś.',
      'Традиционный, проверенный временем или типичный.',
      'Traditional, time-tested, or typical of something.',
    ],
    [
      ['*klasyczny* garnitur', 'классический костюм', 'a classic suit'],
      ['*klasyczna* sukienka', 'классическое платье', 'a classic dress'],
      ['*klasyczne* cięcie', 'классическая стрижка', 'a classic cut'],
      [
        'fan *klasycznej* literatury',
        'любитель классической литературы',
        'a fan of classic literature',
      ],
      ['w *klasycznym* stylu', 'в классическом стиле', 'in a classic style'],
    ],
    [
      [
        'Na rozmowę o pracę lepiej włożyć coś *klasycznego*.',
        'На собеседование лучше надеть что-нибудь классическое.',
        'For a job interview it’s better to wear something classic.',
      ],
      [
        'Teodor lubi *klasyczne* rozwiązania, czyli takie z instrukcją.',
        'Теодор любит классические решения, то есть такие, к которым есть инструкция.',
        'Teodor likes classic solutions, meaning ones that come with instructions.',
      ],
      [
        'To *klasyczny* błąd: wysłać wiadomość i zapomnieć o załączniku.',
        'Это классическая ошибка: отправить письмо и забыть про вложение.',
        'It’s the classic mistake: sending the message and forgetting the attachment.',
      ],
    ],
    [
      ['muzyka *klasyczna*', 'классическая музыка', 'classical music'],
      ['*klasyczny* przykład', 'классический пример', 'a classic example'],
    ]
  ),
  sądowy: page(
    [
      'Związany z sądem, który rozstrzyga spory i wydaje wyroki.',
      'Связанный с судом, где решают споры и выносят приговоры.',
      'To do with a court of law, which settles disputes and passes sentences.',
    ],
    [
      ['nakaz *sądowy*', 'судебный приказ', 'a court order'],
      ['rozprawa *sądowa*', 'судебное заседание', 'a court hearing'],
      ['koszty *sądowe*', 'судебные издержки', 'legal costs'],
      ['droga *sądowa*', 'судебный порядок', 'legal proceedings'],
      ['na sali *sądowej*', 'в зале суда', 'in the courtroom'],
    ],
    [
      [
        'Sprawa trafiła na drogę *sądową* i potrwa pewnie rok.',
        'Дело дошло до суда и, наверное, продлится год.',
        'The matter has gone to court and will probably take a year.',
      ],
      [
        'Karolina robi reportaż o tłumaczach *sądowych*.',
        'Каролина делает репортаж о судебных переводчиках.',
        'Karolina is doing a report on court interpreters.',
      ],
      [
        'W tym serialu każdy odcinek kończy się w sali *sądowej* i wszyscy płaczą.',
        'В этом сериале каждая серия заканчивается в зале суда, и все плачут.',
        'Every episode of this series ends in a courtroom with everyone in tears.',
      ],
    ],
    [
      ['wyrok *sądowy*', 'приговор, решение суда', 'a court judgment'],
      ['biegły *sądowy*', 'судебный эксперт', 'a court expert'],
    ]
  ),
  wciągnąć: page(
    [
      'Pociągnąć coś do środka albo sprawić, że ktoś nie może się oderwać.',
      'Втянуть что-то внутрь или так увлечь, что не оторваться.',
      'To pull something in, or to grip somebody so they can’t stop.',
    ],
    [
      ['*wciągnąć* brzuch', 'втянуть живот', 'to pull your stomach in'],
      [
        '*wciągnąć* rower na balkon',
        'затащить велосипед на балкон',
        'to haul a bike onto the balcony',
      ],
      ['ta gra *wciąga*', 'эта игра затягивает', 'this game is addictive'],
      ['nie *wciągaj* mnie w to', 'не втягивай меня в это', 'don’t drag me into it'],
      [
        '*wciągnęli* go do rozmowy',
        'его втянули в разговор',
        'they drew him into the conversation',
      ],
    ],
    [
      [
        'Kanapę *wciągaliśmy* na czwarte piętro całe popołudnie.',
        'Мы полдня затаскивали диван на пятый этаж.',
        'We spent the whole afternoon hauling the sofa up to the fourth floor.',
      ],
      [
        'Teodor *wciągnął* wszystkich do sprzątania piwnicy, zanim zdążyli uciec.',
        'Теодор втянул всех в уборку подвала, пока они не успели сбежать.',
        'Teodor roped everyone into cleaning the cellar before they could escape.',
      ],
      [
        'Odkurzacz *wciągnął* kolczyk i teraz dziwnie brzęczy.',
        'Пылесос засосал серёжку и теперь странно дребезжит.',
        'The vacuum cleaner has sucked up an earring and now makes an odd rattle.',
      ],
    ],
    [
      ['*wciągnąć* kogoś w kłótnię', 'втянуть кого-то в ссору', 'to drag somebody into a quarrel'],
      ['*wciągać* powietrze', 'вдыхать воздух', 'to draw in air'],
    ],
    [
      '«Увлечься чем-то» самому – wciągnąć się w coś: wciągnąłem się w szachy.',
      'To get hooked on something yourself is wciągnąć się w coś.',
    ]
  ),
  kurde: page(
    [
      'Mówisz tak, gdy coś się nie udało. Potocznie, nie przy szefie.',
      'Говорят, когда что-то пошло не так. Разговорное, не при начальстве.',
      'Said when something goes wrong. Casual, not in front of the boss.',
    ],
    [
      ['*kurde*, nie zdążę', 'блин, не успею', 'darn, I won’t make it'],
      ['*kurde*, gdzie są klucze?', 'блин, где ключи?', 'darn, where are the keys?'],
      ['*kurde*, ale zimno', 'блин, ну и холод', 'blimey, it’s cold'],
      ['no *kurde*, mówiłam', 'ну блин, я же говорила', 'oh come on, I told you'],
    ],
    [
      [
        '*Kurde*, wysłałem tę wiadomość do szefa zamiast do mamy.',
        'Блин, я отправил это сообщение начальнику вместо мамы.',
        'Darn, I sent that message to my boss instead of my mum.',
      ],
      [
        'O *kurde*, to już piątek, a ja myślałem, że środa.',
        'Вот это да, уже пятница, а я думал, что среда.',
        'Blimey, it’s Friday already and I thought it was Wednesday.',
      ],
      [
        'Pan Rudek mruknął „*kurde*” i przewrócił się na drugi bok.',
        'Рудек буркнул «блин» и перевернулся на другой бок.',
        'Rudek muttered “darn” and rolled over.',
      ],
    ],
    [
      ['o *kurde*', 'вот это да', 'oh blimey'],
      ['no *kurde*', 'ну блин', 'oh come on'],
    ],
    [
      'Это мягкая замена грубого слова: с друзьями можно, на работе и в учреждении – лучше не надо.',
      'It is a mild stand-in for a swear word: fine with friends, not in an office.',
    ]
  ),
  akta: page(
    [
      'Zebrane dokumenty o jakiejś sprawie albo osobie, np. w urzędzie czy sądzie.',
      'Собранные документы по делу или о человеке, например в суде.',
      'A collection of documents about a case or a person, for instance in a court.',
    ],
    [
      ['*akta* sprawy', 'материалы дела', 'the case file'],
      ['teczka z *aktami*', 'папка с делом', 'a folder of files'],
      ['szukać czegoś w *aktach*', 'искать что-то в деле', 'to look something up in the files'],
      ['zajrzeć do *akt*', 'заглянуть в дело', 'to look into the file'],
    ],
    [
      [
        'Urzędniczka przyniosła grube *akta* i westchnęła.',
        'Служащая принесла толстое дело и вздохнула.',
        'The clerk brought a thick file and sighed.',
      ],
      [
        'W *aktach* nie ma pana zaświadczenia, proszę je donieść.',
        'В вашем деле нет справки, донесите, пожалуйста.',
        'Your certificate isn’t in the file; please bring it in.',
      ],
      [
        'Profesor zamknął *akta* osobowe w szafie i schował klucz tak dobrze, że do dziś go szuka.',
        'Профессор запер личное дело в шкафу и спрятал ключ так хорошо, что ищет его до сих пор.',
        'The professor locked the personal file in a cupboard and hid the key so well that he is still looking for it.',
      ],
    ],
    [
      ['*akta* osobowe', 'личное дело', 'personnel records'],
      ['*akta* sądowe', 'судебное дело', 'court records'],
    ],
    [
      'Только множественное число: te akta. А «акт о рождении» – akt urodzenia, это другое слово.',
      'Akta is always plural; a birth certificate is akt urodzenia.',
    ]
  ),
  komitet: page(
    [
      'Grupa osób wybranych, żeby wspólnie coś załatwić.',
      'Группа людей, которых выбрали, чтобы вместе что-то решать.',
      'A group of people chosen to get something done together.',
    ],
    [
      ['*komitet* rodzicielski', 'родительский комитет', 'a parents’ committee'],
      ['członek *komitetu*', 'член комитета', 'a committee member'],
      ['kierować *komitetem*', 'возглавлять комитет', 'to chair a committee'],
      ['zasiadać w *komitecie*', 'заседать в комитете', 'to sit on a committee'],
      ['lokalne *komitety*', 'местные комитеты', 'local committees'],
    ],
    [
      [
        '*Komitet* organizacyjny prosi o zgłoszenia do piątku.',
        'Оргкомитет просит подавать заявки до пятницы.',
        'The organising committee asks for entries by Friday.',
      ],
      [
        'Teodor został przewodniczącym *komitetu*, bo jako jedyny przyniósł długopis.',
        'Теодор стал председателем комитета, потому что один принёс ручку.',
        'Teodor became chairman of the committee because he was the only one to bring a pen.',
      ],
      [
        'O budżecie decyduje specjalny *komitet*, nie jedna osoba.',
        'Бюджетом занимается специальный комитет, а не один человек.',
        'A special committee decides the budget, not one person.',
      ],
    ],
    [
      ['*komitet* organizacyjny', 'организационный комитет', 'an organising committee'],
      ['powołać *komitet*', 'создать комитет', 'to set up a committee'],
    ]
  ),
  kopia: page(
    [
      'Drugi taki sam dokument, plik albo obraz, nie oryginał.',
      'Второй такой же документ, файл или картина, но не оригинал.',
      'A second identical document, file or picture, not the original.',
    ],
    [
      ['*kopia* paszportu', 'копия паспорта', 'a copy of a passport'],
      ['zrobić *kopię*', 'сделать копию', 'to make a copy'],
      ['brak *kopii*', 'нет копии', 'there is no copy'],
      ['wysłać *kopię* mailem', 'отправить копию по электронной почте', 'to email a copy'],
      ['dwie *kopie* umowy', 'две копии договора', 'two copies of the contract'],
    ],
    [
      [
        'Zawsze robię *kopię* zdjęć, od kiedy telefon wylądował w zupie.',
        'Я всегда делаю копию фотографий с тех пор, как телефон упал в суп.',
        'I’ve always backed up my photos since my phone landed in the soup.',
      ],
      [
        'Potrzebne są dwie *kopie* umowy, jedna dla ciebie, druga dla właściciela.',
        'Нужны две копии договора: одна тебе, другая хозяину.',
        'Two copies of the contract are needed, one for you and one for the landlord.',
      ],
      [
        'Ta *kopia* obrazu wygląda lepiej niż oryginał w książce.',
        'Эта копия картины выглядит лучше, чем оригинал в книге.',
        'This copy of the painting looks better than the original in the book.',
      ],
    ],
    [
      ['*kopia* zapasowa', 'резервная копия', 'a backup copy'],
      ['*kopia* dokumentu', 'копия документа', 'a copy of a document'],
    ]
  ),
  koszmar: page(
    [
      'Bardzo zły sen albo sytuacja, która jest okropna.',
      'Очень плохой сон или ужасная ситуация.',
      'A very bad dream, or an awful situation.',
    ],
    [
      ['nocny *koszmar*', 'ночной кошмар', 'a nightmare'],
      ['śni mi się *koszmar*', 'мне снится кошмар', 'I’m having a nightmare'],
      ['obudzić się z *koszmaru*', 'очнуться от кошмара', 'to wake from a nightmare'],
      ['jak w *koszmarze*', 'как в кошмарном сне', 'like in a nightmare'],
      ['miewać *koszmary*', 'видеть кошмары', 'to have nightmares'],
    ],
    [
      [
        'Przeprowadzka w lipcu to *koszmar*, szczególnie na czwarte piętro.',
        'Переезд в июле – кошмар, особенно на пятый этаж.',
        'Moving house in July is a nightmare, especially to the fourth floor.',
      ],
      [
        'Dziecko obudziło się z *koszmaru* i poprosiło o kakao.',
        'Ребёнок проснулся от кошмара и попросил какао.',
        'The child woke from a nightmare and asked for cocoa.',
      ],
      [
        'Po trzech dniach bez internetu dom zamienił się w *koszmar* dla nastolatka.',
        'После трёх дней без интернета дом стал для подростка кошмаром.',
        'After three days without the internet the house became a nightmare for the teenager.',
      ],
    ],
    [
      ['prawdziwy *koszmar*', 'настоящий кошмар', 'a real nightmare'],
      ['*koszmar* senny', 'страшный сон', 'a bad dream'],
    ]
  ),
  słoneczny: page(
    [
      'Pełen słońca, jasny i zwykle ciepły.',
      'Полный солнца, светлый и обычно тёплый.',
      'Full of sun, bright and usually warm.',
    ],
    [
      ['*słoneczny* kwiecień', 'солнечный апрель', 'a sunny April'],
      ['*słoneczna* pogoda', 'солнечная погода', 'sunny weather'],
      ['*słoneczne* popołudnie', 'солнечный день после обеда', 'a sunny afternoon'],
      ['na *słonecznym* balkonie', 'на солнечном балконе', 'on a sunny balcony'],
      ['*słoneczniejszy* pokój', 'комната посолнечнее', 'a sunnier room'],
    ],
    [
      [
        'Kwiaty rosną lepiej na *słonecznym* parapecie niż w kącie.',
        'Цветы растут лучше на солнечном подоконнике, чем в углу.',
        'Flowers grow better on a sunny windowsill than in a corner.',
      ],
      [
        'Na weekend zapowiadają *słoneczną* pogodę, więc wreszcie pojedziemy na działkę.',
        'На выходные обещают солнечную погоду, и мы наконец поедем на дачу.',
        'Sunny weather is forecast for the weekend, so at last we’ll go to the allotment.',
      ],
      [
        'Pan Rudek przeniósł leżak w *słoneczne* miejsce i już się nie ruszył.',
        'Рудек перенёс шезлонг на солнечное местечко и больше не двигался.',
        'Rudek moved his deckchair to a sunny spot and did not stir again.',
      ],
    ],
    [
      ['*słoneczna* strona ulicy', 'солнечная сторона улицы', 'the sunny side of the street'],
      ['energia *słoneczna*', 'солнечная энергия', 'solar energy'],
    ]
  ),
  czyj: page(
    [
      'Pytasz tak, kiedy chcesz wiedzieć, do kogo coś należy.',
      'Так спрашивают, когда хотят узнать, кому что-то принадлежит.',
      'You ask this to find out who something belongs to.',
    ],
    [
      ['*czyj* to plecak?', 'чей это рюкзак?', 'whose rucksack is this?'],
      ['*czyja* to kolej?', 'чья сейчас очередь?', 'whose turn is it?'],
      ['*czyje* to dzieci?', 'чьи это дети?', 'whose children are these?'],
      ['w *czyim* mieszkaniu?', 'в чьей квартире?', 'in whose flat?'],
      ['*czyją* kawę piję?', 'чей это кофе я пью?', 'whose coffee am I drinking?'],
    ],
    [
      [
        '*Czyja* jest ta miotła przy drzwiach?',
        'Чья это метла у двери?',
        'Whose is that broom by the door?',
      ],
      [
        'Nie wiem, *czyje* okulary mam na nosie, ale widzę przez nie świetnie.',
        'Не знаю, чьи очки у меня на носу, но вижу в них прекрасно.',
        'I don’t know whose glasses I’m wearing, but I can see beautifully through them.',
      ],
      [
        '*Czyim* samochodem jedziemy na wesele?',
        'На чьей машине мы поедем на свадьбу?',
        'Whose car are we taking to the wedding?',
      ],
    ],
    [
      ['nie wiadomo *czyj*', 'непонятно чей', 'nobody knows whose'],
      ['*czyj* to pomysł?', 'чья это идея?', 'whose idea was that?'],
    ]
  ),
  rządowy: page(
    [
      'Związany z rządem, czyli z tymi, którzy kierują państwem.',
      'Связанный с правительством, то есть с теми, кто управляет страной.',
      'Belonging to the government that runs the country.',
    ],
    [
      ['*rządowa* strona', 'правительственный сайт', 'a government website'],
      ['*rządowy* program', 'государственная программа', 'a government programme'],
      ['budynek *rządowy*', 'правительственное здание', 'a government building'],
      ['w *rządowych* dokumentach', 'в правительственных документах', 'in government documents'],
      [
        'według *rządowego* raportu',
        'согласно правительственному отчёту',
        'according to a government report',
      ],
    ],
    [
      [
        'Na *rządowej* stronie można sprawdzić, jakie dokumenty są potrzebne.',
        'На правительственном сайте можно узнать, какие нужны документы.',
        'You can check on the government website which documents are needed.',
      ],
      [
        'Mieszkanie dostali dzięki *rządowemu* programowi dla młodych.',
        'Квартиру они получили благодаря государственной программе для молодёжи.',
        'They got the flat through a government programme for young people.',
      ],
      [
        'W wiadomościach mówili o nowym *rządowym* raporcie na temat kolei.',
        'В новостях говорили о новом правительственном отчёте о железной дороге.',
        'The news mentioned a new government report on the railways.',
      ],
    ],
    [
      ['delegacja *rządowa*', 'правительственная делегация', 'a government delegation'],
      ['kryzys *rządowy*', 'правительственный кризис', 'a government crisis'],
    ]
  ),
  tajemniczy: page(
    [
      'Taki, o którym niewiele wiadomo i który dlatego ciekawi.',
      'Такой, о котором мало известно и поэтому интересно.',
      'Little is known about it, which makes it intriguing.',
    ],
    [
      ['*tajemniczy* uśmiech', 'загадочная улыбка', 'a mysterious smile'],
      ['*tajemnicza* historia', 'загадочная история', 'a mysterious story'],
      ['*tajemnicze* dźwięki', 'таинственные звуки', 'mysterious sounds'],
      ['w *tajemniczy* sposób', 'загадочным образом', 'in a mysterious way'],
      ['z *tajemniczą* miną', 'с таинственным видом', 'with a mysterious look'],
    ],
    [
      [
        'Łyżeczki znikają z naszej kuchni w *tajemniczy* sposób, widelce zostają.',
        'Чайные ложки исчезают с нашей кухни загадочным образом, а вилки остаются.',
        'Teaspoons vanish from our kitchen in a mysterious way, while the forks stay put.',
      ],
      [
        'Kolega przyszedł z *tajemniczą* miną, a w torbie miał po prostu pierogi.',
        'Приятель пришёл с таинственным видом, а в сумке у него были просто вареники.',
        'My friend arrived looking mysterious, and all he had in the bag was dumplings.',
      ],
      [
        'Karolina opowiada w radiu *tajemnicze* historie z małych miasteczek.',
        'Каролина рассказывает по радио загадочные истории из маленьких городков.',
        'Karolina tells mysterious stories from small towns on the radio.',
      ],
    ],
    [
      ['*tajemniczy* nieznajomy', 'таинственный незнакомец', 'a mysterious stranger'],
      ['*tajemnicze* zniknięcie', 'загадочное исчезновение', 'a mysterious disappearance'],
    ]
  ),
  znalezienie: page(
    [
      'To, że się coś odszukało albo trafiło na to, czego się szukało.',
      'Когда что-то нашли, то, что искали.',
      'The act of finding something you were looking for.',
    ],
    [
      ['*znalezienie* pracy', 'поиск работы (успешный)', 'finding a job'],
      ['po *znalezieniu* kluczy', 'после того как нашлись ключи', 'after finding the keys'],
      [
        'trudności ze *znalezieniem* mieszkania',
        'трудности с поиском квартиры',
        'difficulty finding a flat',
      ],
      [
        'liczę na *znalezienie* rozwiązania',
        'я надеюсь, что решение найдётся',
        'I hope a solution is found',
      ],
      [
        'nagroda za *znalezienie* psa',
        'вознаграждение за найденную собаку',
        'a reward for finding the dog',
      ],
      ['łatwy do *znalezienia*', 'такой, что легко найти', 'easy to find'],
    ],
    [
      [
        '*Znalezienie* taniego pokoju w Warszawie wymaga cierpliwości.',
        'Чтобы найти дешёвую комнату в Варшаве, нужно терпение.',
        'Finding a cheap room in Warsaw takes patience.',
      ],
      [
        'Po *znalezieniu* okularów profesor przez chwilę szukał jeszcze telefonu, który miał w ręce.',
        'Найдя очки, профессор ещё некоторое время искал телефон, который держал в руке.',
        'After finding his glasses the professor went on looking for the phone in his hand.',
      ],
      [
        'Bociana obiecała tort za *znalezienie* ulubionej spinki do włosów.',
        'Бочана пообещала торт тому, кто найдёт её любимую заколку.',
        'Bociana promised a cake to whoever found her favourite hair clip.',
      ],
    ],
    [
      ['szanse na *znalezienie* pracy', 'шансы найти работу', 'the chances of finding a job'],
      ['*znalezienie* rozwiązania', 'нахождение решения', 'finding a solution'],
    ]
  ),
  centralny: page(
    [
      'Ten w samym środku albo najważniejszy, który obsługuje całość.',
      'Находящийся в самой середине или главный, обслуживающий всё.',
      'In the very middle, or the main one that serves everything.',
    ],
    [
      ['*centralny* plac', 'центральная площадь', 'the central square'],
      ['*centralna* Polska', 'центральная Польша', 'central Poland'],
      ['dworzec *centralny*', 'центральный вокзал', 'the central station'],
      ['w *centralnej* części miasta', 'в центральной части города', 'in the central part of town'],
      ['na *centralnym* miejscu', 'на центральном месте', 'in pride of place'],
    ],
    [
      [
        'Pociąg do Krakowa odjeżdża z Dworca *Centralnego* o siódmej.',
        'Поезд в Краков отходит с Центрального вокзала в семь.',
        'The train to Kraków leaves from the Central Station at seven.',
      ],
      [
        'Zdjęcie kota stoi na *centralnym* miejscu w salonie.',
        'Фото кота стоит на самом видном месте в гостиной.',
        'The cat’s photo has pride of place in the living room.',
      ],
      [
        'Kamienica ma *centralne* ogrzewanie, a to duża zaleta.',
        'В этом доме центральное отопление, и это большой плюс.',
        'The building has central heating, which is a big advantage.',
      ],
    ],
    [
      ['*centralne* ogrzewanie', 'центральное отопление', 'central heating'],
      ['*centralny* zamek', 'центральный замок', 'central locking'],
    ],
    [
      'Отопление – ogrzewanie. Центральное отопление в объявлениях о квартирах сокращают до c.o.',
      'In flat ads central heating is often shortened to c.o.',
    ]
  ),
  demon: page(
    [
      'Zły duch z bajek i legend, a potocznie ktoś pełen energii.',
      'Злой дух из сказок и легенд, а разговорно – очень энергичный человек.',
      'An evil spirit from tales and legends, or somebody full of energy.',
    ],
    [
      ['zły *demon*', 'злой демон', 'an evil demon'],
      ['moc *demona*', 'сила демона', 'the demon’s power'],
      ['bać się *demonów*', 'бояться демонов', 'to be afraid of demons'],
      ['opowieść o *demonach*', 'рассказ о демонах', 'a story about demons'],
      ['prawdziwy *demon* pracy', 'настоящий трудоголик', 'a real demon for work'],
    ],
    [
      [
        'Dzieci przebrały się za *demony*, ale bały się własnych masek.',
        'Дети нарядились демонами, но боялись собственных масок.',
        'The children dressed up as demons but were scared of their own masks.',
      ],
      [
        'Teodor to *demon* porządku: nawet śrubki ma ułożone według wielkości.',
        'Теодор – демон порядка: даже шурупы у него разложены по размеру.',
        'Teodor is a demon for tidiness: even his screws are sorted by size.',
      ],
      [
        'W tym filmie *demon* jest sympatyczniejszy niż główny bohater.',
        'В этом фильме демон симпатичнее главного героя.',
        'In this film the demon is nicer than the hero.',
      ],
    ],
    [
      ['*demon* prędkości', 'любитель бешеной скорости', 'a speed demon'],
      ['walka z własnymi *demonami*', 'борьба со своими демонами', 'fighting your own demons'],
    ]
  ),
  alarm: page(
    [
      'Głośny sygnał o niebezpieczeństwie albo dźwięk w telefonie, który budzi rano.',
      'Громкий сигнал об опасности или звук будильника в телефоне.',
      'A loud warning signal, or the sound that wakes you on your phone.',
    ],
    [
      ['włączyć *alarm*', 'включить сигнализацию', 'to set the alarm'],
      ['fałszywy *alarm*', 'ложная тревога', 'a false alarm'],
      ['dźwięk *alarmu*', 'звук сирены', 'the sound of an alarm'],
      ['przed *alarmem*', 'до сигнала будильника', 'before the alarm goes off'],
      ['ustawić dwa *alarmy*', 'поставить два будильника', 'to set two alarms'],
    ],
    [
      [
        'Ustawiłem *alarm* na siódmą, a potem na siódmą pięć, na wszelki wypadek.',
        'Я поставил будильник на семь, а потом на семь пять, на всякий случай.',
        'I set the alarm for seven, then for five past seven, just in case.',
      ],
      [
        'To był fałszywy *alarm*, ktoś przypalił grzankę.',
        'Это была ложная тревога, кто-то спалил гренку.',
        'It was a false alarm: somebody had burnt the toast.',
      ],
      [
        'Przed wyjściem z biura nie zapomnij włączyć *alarmu*.',
        'Перед уходом из офиса не забудь включить сигнализацию.',
        'Don’t forget to set the alarm before you leave the office.',
      ],
    ],
    [
      ['*alarm* przeciwpożarowy', 'пожарная сигнализация', 'a fire alarm'],
      ['podnieść *alarm*', 'поднять тревогу', 'to raise the alarm'],
    ]
  ),
  nakaz: page(
    [
      'Polecenie od władzy, które trzeba wykonać.',
      'Распоряжение властей, которое нужно выполнить.',
      'An order from an authority which you have to carry out.',
    ],
    [
      ['*nakaz* sądowy', 'судебное предписание', 'a court order'],
      ['dostać *nakaz*', 'получить предписание', 'to receive an order'],
      ['znak *nakazu*', 'предписывающий знак', 'a mandatory sign'],
      ['zgodnie z *nakazem*', 'по предписанию', 'as ordered'],
      ['zakazy i *nakazy*', 'запреты и предписания', 'rules of do and don’t'],
    ],
    [
      [
        'Niebieski okrągły znak to zwykle *nakaz*, a czerwony – zakaz.',
        'Синий круглый знак – это обычно предписание, а красный – запрет.',
        'A round blue sign usually means you must, a red one that you must not.',
      ],
      [
        'Sąd wydał *nakaz* zapłaty, a list leżał dwa tygodnie na poczcie.',
        'Суд выдал приказ о взыскании долга, а письмо две недели лежало на почте.',
        'The court issued a payment order, and the letter sat at the post office for two weeks.',
      ],
      [
        'W domu Teodora obowiązuje *nakaz* odkładania kluczy na haczyk.',
        'В доме у Теодора действует приказ: ключи вешать на крючок.',
        'In Teodor’s home there is an order to hang your keys on the hook.',
      ],
    ],
    [
      ['*nakaz* zapłaty', 'судебный приказ о взыскании', 'an order to pay'],
      ['*nakaz* aresztowania', 'ордер на арест', 'an arrest warrant'],
    ],
    [
      'Nakaz – «нужно», zakaz – «нельзя». Одна буква, а смысл противоположный.',
      'Nakaz means you must, zakaz means you mustn’t.',
    ]
  ),
  długość: page(
    [
      'To, jak coś jest długie, od końca do końca, albo jak długo trwa.',
      'То, насколько что-то длинное, от края до края, или сколько длится.',
      'How long something is, from end to end, or how long it lasts.',
    ],
    [
      ['*długość* stołu', 'длина стола', 'the length of the table'],
      ['różnią się *długością*', 'отличаются длиной', 'they differ in length'],
      ['film o *długości* dwóch godzin', 'фильм длиной два часа', 'a two-hour film'],
      ['różnej *długości* włosy', 'волосы разной длины', 'hair of different lengths'],
      ['na całej *długości*', 'по всей длине', 'along the whole length'],
    ],
    [
      [
        'Zmierz *długość* ściany, zanim zamówisz szafę.',
        'Измерь длину стены, прежде чем заказывать шкаф.',
        'Measure the length of the wall before you order a wardrobe.',
      ],
      [
        'Droga na całej *długości* jest w remoncie, więc jedźmy objazdem.',
        'Дорогу ремонтируют по всей длине, поедем в объезд.',
        'The road is being repaired along its whole length, so let’s take the diversion.',
      ],
      [
        'Dzejson dobiera *długość* grzywki do humoru klienta.',
        'Джейсон подбирает длину чёлки под настроение клиента.',
        'Dzejson matches the length of a fringe to the client’s mood.',
      ],
    ],
    [
      ['*długość* fali', 'длина волны', 'wavelength'],
      ['*długość* geograficzna', 'географическая долгота', 'longitude'],
    ]
  ),
  zemsta: page(
    [
      'Robienie komuś przykrości za to, co ten ktoś wcześniej zrobił.',
      'Когда кому-то платят злом за то, что он сделал раньше.',
      'Paying somebody back for something they did to you.',
    ],
    [
      ['słodka *zemsta*', 'сладкая месть', 'sweet revenge'],
      ['plan *zemsty*', 'план мести', 'a revenge plan'],
      ['planować *zemstę*', 'замышлять месть', 'to plot revenge'],
      ['to było z *zemsty*', 'это было из мести', 'it was out of revenge'],
      ['myśleć o *zemście*', 'думать о мести', 'to think about revenge'],
    ],
    [
      [
        'Z *zemsty* za głośną muzykę śpiewał pod prysznicem o szóstej rano.',
        'В отместку за громкую музыку он пел в душе в шесть утра.',
        'In revenge for the loud music he sang in the shower at six in the morning.',
      ],
      [
        '„*Zemsta*” to też tytuł komedii, którą czytają w polskich szkołach.',
        '«Месть» – это ещё и название комедии, которую читают в польских школах.',
        '“Zemsta” is also the title of a comedy read in Polish schools.',
      ],
      [
        'Kot długo planuje *zemstę* za obcinanie pazurów.',
        'Кот долго замышляет месть за стрижку когтей.',
        'The cat spends a long time plotting revenge for having its claws clipped.',
      ],
    ],
    [
      ['akt *zemsty*', 'акт мести', 'an act of revenge'],
      ['szukać *zemsty*', 'искать мести', 'to seek revenge'],
    ]
  ),
  telewizyjny: page(
    [
      'Związany z telewizją, pokazywany w telewizorze.',
      'Связанный с телевидением, показанный по телевизору.',
      'To do with television, shown on TV.',
    ],
    [
      ['*telewizyjny* serial', 'телесериал', 'a TV series'],
      ['*telewizyjna* prognoza pogody', 'прогноз погоды по телевизору', 'the TV weather forecast'],
      ['w *telewizyjnym* studiu', 'в телестудии', 'in a TV studio'],
      ['*telewizyjne* wiadomości', 'телевизионные новости', 'TV news'],
      ['program *telewizyjny*', 'телепрограмма', 'a TV programme'],
    ],
    [
      [
        'Gwiazda *telewizyjnego* serialu kupuje u nas bułki.',
        'Звезда телесериала покупает у нас булочки.',
        'The star of a TV series buys bread rolls at our shop.',
      ],
      [
        'Pan Rudek zna cały program *telewizyjny*, choć zawsze zasypia po reklamach.',
        'Рудек знает всю телепрограмму, хотя всегда засыпает после рекламы.',
        'Rudek knows the whole TV guide, although he always dozes off after the adverts.',
      ],
      [
        'Transmisja *telewizyjna* meczu zaczyna się o dwudziestej.',
        'Телетрансляция матча начинается в двадцать часов.',
        'The TV broadcast of the match starts at eight in the evening.',
      ],
    ],
    [
      ['reklama *telewizyjna*', 'телереклама', 'a TV commercial'],
      ['wieża *telewizyjna*', 'телебашня', 'a TV tower'],
    ]
  ),
  dziedzina: page(
    [
      'Jedna z części nauki, pracy albo wiedzy, którą ktoś się zajmuje.',
      'Отдельная часть науки, работы или знаний, которой кто-то занимается.',
      'One branch of science, work or knowledge that somebody deals with.',
    ],
    [
      ['*dziedzina* nauki', 'область науки', 'a field of science'],
      ['w *dziedzinie* prawa', 'в области права', 'in the field of law'],
      ['nie moja *dziedzina*', 'не моя сфера', 'not my area'],
      ['różne *dziedziny* życia', 'разные сферы жизни', 'various areas of life'],
      ['z wielu *dziedzin*', 'из многих областей', 'from many fields'],
    ],
    [
      [
        'Informatyka to *dziedzina*, w której trzeba się ciągle uczyć.',
        'Информатика – область, в которой нужно всё время учиться.',
        'IT is a field where you have to keep learning.',
      ],
      [
        'Naprawa kranów to nie moja *dziedzina*, ale mogę przytrzymać latarkę.',
        'Чинить краны – не моя сфера, но фонарик подержать могу.',
        'Fixing taps isn’t my field, but I can hold the torch.',
      ],
      [
        'Teleturniej ma pytania z różnych *dziedzin*, od historii po gotowanie.',
        'В телевикторине вопросы из разных областей, от истории до кулинарии.',
        'The quiz show asks questions from all sorts of fields, from history to cooking.',
      ],
    ],
    [
      ['*dziedzina* wiedzy', 'область знаний', 'a branch of knowledge'],
      ['ekspert w *dziedzinie* finansów', 'эксперт в области финансов', 'an expert in finance'],
    ],
    [
      '«В области чего-то» – w dziedzinie и родительный. Область на карте – obwód или województwo, не dziedzina.',
      'A region on a map is województwo; dziedzina is a field of knowledge.',
    ]
  ),
  ponadto: page(
    [
      'Dodajesz coś jeszcze do tego, co już powiedziałeś. Brzmi urzędowo.',
      'Добавляешь ещё что-то к сказанному. Звучит официально.',
      'You add one more point to what you have said. It sounds formal.',
    ],
    [
      ['*ponadto* należy pamiętać', 'кроме того, следует помнить', 'moreover, one should remember'],
      ['a *ponadto*', 'а кроме того', 'and besides'],
      ['oferujemy *ponadto* kawę', 'кроме того, предлагаем кофе', 'we also offer coffee'],
      [
        '*ponadto* proszę dołączyć zdjęcie',
        'также приложите фотографию',
        'please also attach a photo',
      ],
      ['mieszkanie jest *ponadto* jasne', 'к тому же квартира светлая', 'the flat is also bright'],
    ],
    [
      [
        'Wniosek trzeba podpisać; *ponadto* należy dołączyć kopię dowodu.',
        'Заявление нужно подписать; кроме того, приложить копию удостоверения.',
        'The application must be signed; in addition, attach a copy of your ID.',
      ],
      [
        'Autobus się spóźnił, a *ponadto* nie działało w nim ogrzewanie.',
        'Автобус опоздал, а к тому же в нём не работало отопление.',
        'The bus was late and, on top of that, its heating didn’t work.',
      ],
      [
        'Nowy sąsiad gra na trąbce; *ponadto* ma psa, który śpiewa.',
        'Новый сосед играет на трубе; кроме того, у него есть поющая собака.',
        'The new neighbour plays the trumpet; moreover, he has a dog that sings.',
      ],
    ],
    [
      ['*ponadto* informujemy, że', 'кроме того, сообщаем, что', 'we also wish to inform you that'],
      ['*ponadto* prosimy o', 'кроме того, просим', 'we also ask for'],
    ]
  ),
  czyjś: page(
    [
      'Należy do kogoś, ale nie mówisz albo nie wiesz do kogo.',
      'Принадлежит кому-то, но не говорят или не знают, кому.',
      'Belongs to somebody, but you don’t say or don’t know who.',
    ],
    [
      ['*czyjś* parasol', 'чей-то зонт', 'somebody’s umbrella'],
      ['*czyjaś* torebka', 'чья-то сумочка', 'somebody’s handbag'],
      ['*czyjeś* klucze', 'чьи-то ключи', 'somebody’s keys'],
      ['w *czyimś* domu', 'в чьём-то доме', 'in somebody’s house'],
      ['za *czyimiś* plecami', 'за чьей-то спиной', 'behind somebody’s back'],
    ],
    [
      [
        '*Czyjś* pies biega po naszym ogródku i wcale się nie wstydzi.',
        'Чья-то собака бегает по нашему садику и нисколько не стесняется.',
        'Somebody’s dog is running round our garden, not at all ashamed.',
      ],
      [
        'Nie czytaj *czyjejś* korespondencji, nawet z ciekawości.',
        'Не читай чужую переписку, даже из любопытства.',
        'Don’t read somebody else’s post, even out of curiosity.',
      ],
      [
        'Znalazłam w pralce *czyjeś* dokumenty, na szczęście suche.',
        'Я нашла в стиральной машине чьи-то документы, к счастью сухие.',
        'I found somebody’s documents in the washing machine, luckily dry.',
      ],
    ],
    [
      ['na *czyjąś* prośbę', 'по чьей-то просьбе', 'at somebody’s request'],
      ['*czyjaś* wina', 'чья-то вина', 'somebody’s fault'],
    ],
    [
      'Не путай: czyj – чей, czyjś – чей-то, niczyj – ничей.',
      'Czyj asks whose, czyjś is somebody’s, niczyj is nobody’s.',
    ]
  ),
  moda: page(
    [
      'To, co w danym czasie dużo ludzi nosi albo lubi.',
      'То, что в данное время носят или любят многие.',
      'What lots of people wear or like at a given time.',
    ],
    [
      ['nowa *moda*', 'новая мода', 'a new fashion'],
      ['pokaz *mody*', 'показ мод', 'a fashion show'],
      ['wyjść z *mody*', 'выйти из моды', 'to go out of fashion'],
      ['*moda* na zdrowe jedzenie', 'мода на здоровую еду', 'a trend for healthy eating'],
      ['być w *modzie*', 'быть в моде', 'to be in fashion'],
      ['podążać za *modą*', 'следить за модой', 'to follow fashion'],
    ],
    [
      [
        'Kapelusze wróciły do *mody*, a pan Rudek swojego nigdy nie zdjął.',
        'Шляпы снова в моде, а Рудек свою никогда и не снимал.',
        'Hats are back in fashion, and Rudek has never taken his off.',
      ],
      [
        'Teraz jest *moda* na chleb na zakwasie, piecze go nawet Teodor.',
        'Сейчас мода на хлеб на закваске, его печёт даже Теодор.',
        'Sourdough bread is in fashion now; even Teodor bakes it.',
      ],
      [
        'Nie śledzę *mody*, noszę to, w czym mi ciepło.',
        'Я не слежу за модой, ношу то, в чём мне тепло.',
        'I don’t follow fashion; I wear what keeps me warm.',
      ],
    ],
    [
      ['ostatni krzyk *mody*', 'последний писк моды', 'the latest fashion'],
      ['tydzień *mody*', 'неделя моды', 'fashion week'],
    ]
  ),
  zrozumienie: page(
    [
      'To, że ktoś rozumie, o co chodzi, albo potrafi wczuć się w drugiego.',
      'Когда понимают, в чём дело, или могут войти в чужое положение.',
      'Grasping what something means, or seeing things from another’s side.',
    ],
    [
      [
        'przyjąć coś ze *zrozumieniem*',
        'отнестись с пониманием',
        'to take something with understanding',
      ],
      ['liczę na *zrozumienie*', 'надеюсь на понимание', 'I’m counting on your understanding'],
      ['brak *zrozumienia*', 'отсутствие понимания', 'lack of understanding'],
      ['trudny do *zrozumienia*', 'трудный для понимания', 'hard to understand'],
      [
        'dzięki *zrozumieniu* szefa',
        'благодаря пониманию начальника',
        'thanks to the boss’s understanding',
      ],
    ],
    [
      [
        'Przepraszamy za utrudnienia i dziękujemy za *zrozumienie*.',
        'Приносим извинения за неудобства и благодарим за понимание.',
        'We apologise for the disruption and thank you for your understanding.',
      ],
      [
        'Instrukcja jest trudna do *zrozumienia*, choć po polsku.',
        'Инструкцию трудно понять, хоть она и по-польски.',
        'The instructions are hard to understand, though they are in Polish.',
      ],
      [
        'Mama ma dla mnie dużo *zrozumienia*, dopóki nie chodzi o mój pokój.',
        'Мама меня очень понимает, пока речь не о моей комнате.',
        'Mum is very understanding with me, as long as it isn’t about my room.',
      ],
    ],
    [
      ['okazać *zrozumienie*', 'проявить понимание', 'to show understanding'],
      ['czytać ze *zrozumieniem*', 'читать с пониманием', 'to read with comprehension'],
    ]
  ),
  niezwykle: page(
    [
      'Bardzo, bardziej niż zwykle. Wzmacnia inne słowo.',
      'Очень, больше обычного. Усиливает другое слово.',
      'Very, more than usual. It strengthens another word.',
    ],
    [
      ['*niezwykle* ważny', 'чрезвычайно важный', 'extremely important'],
      ['*niezwykle* miło', 'необычайно приятно', 'very pleasant indeed'],
      ['*niezwykle* rzadko', 'крайне редко', 'extremely rarely'],
      ['*niezwykle* trudne zadanie', 'на редкость трудная задача', 'an unusually hard task'],
      [
        'pracuje *niezwykle* dokładnie',
        'работает на редкость тщательно',
        'works with unusual care',
      ],
    ],
    [
      [
        'Pani w urzędzie była *niezwykle* uprzejma i nawet dała mi długopis.',
        'Женщина в учреждении была на редкость любезна и даже дала мне ручку.',
        'The woman at the office was remarkably kind and even gave me a pen.',
      ],
      [
        'Ten kurs jest *niezwykle* przydatny, polecam go wszystkim.',
        'Этот курс чрезвычайно полезен, всем советую.',
        'This course is extremely useful, I recommend it to everyone.',
      ],
      [
        'Dzejson czesze *niezwykle* szybko, ale fryzura i tak stoi.',
        'Джейсон причёсывает необычайно быстро, и всё равно причёска держится.',
        'Dzejson does hair extraordinarily fast, and the style still holds.',
      ],
    ],
    [
      ['*niezwykle* skromny', 'на редкость скромный', 'remarkably modest'],
      ['*niezwykle* uprzejmy', 'на редкость вежливый', 'exceptionally polite'],
    ]
  ),
  przekonanie: page(
    [
      'To, w co ktoś mocno wierzy, nawet bez dowodów.',
      'То, во что человек твёрдо верит, даже без доказательств.',
      'Something you firmly believe, even without proof.',
    ],
    [
      ['mocne *przekonanie*', 'твёрдое убеждение', 'a firm belief'],
      ['mieć *przekonanie*, że', 'быть убеждённым, что', 'to be convinced that'],
      ['wbrew *przekonaniu*', 'вопреки убеждению', 'contrary to the belief'],
      ['z *przekonaniem*', 'убеждённо', 'with conviction'],
      ['żyć w *przekonaniu*', 'жить в уверенности', 'to live in the belief'],
      [
        'szanować cudze *przekonania*',
        'уважать чужие убеждения',
        'to respect other people’s convictions',
      ],
    ],
    [
      [
        'Mówił o diecie z wielkim *przekonaniem* i jadł przy tym kiełbasę.',
        'Он с большой убеждённостью говорил о диете и при этом ел колбасу.',
        'He talked about dieting with great conviction while eating a sausage.',
      ],
      [
        'Wbrew powszechnemu *przekonaniu* bociany jedzą nie tylko żaby.',
        'Вопреки распространённому мнению, аисты едят не только лягушек.',
        'Contrary to popular belief, storks don’t eat only frogs.',
      ],
      [
        'Każdy ma prawo do własnych *przekonań*.',
        'У каждого есть право на собственные убеждения.',
        'Everyone has a right to their own convictions.',
      ],
    ],
    [
      ['w *przekonaniu*, że', 'в уверенности, что', 'believing that'],
      ['siła *przekonania*', 'сила убеждения', 'strength of conviction'],
    ],
    [
      '«Убедить» – przekonać, а «убедиться» – przekonać się: przekonałem się, że miał rację.',
      'To convince is przekonać; to find out for yourself is przekonać się.',
    ]
  ),
  rock: page(
    [
      'Głośna muzyka z gitarami i perkusją.',
      'Громкая музыка с гитарами и ударными.',
      'Loud music with guitars and drums.',
    ],
    [
      ['polski *rock*', 'польский рок', 'Polish rock'],
      ['historia *rocka*', 'история рока', 'the history of rock'],
      ['fan *rocka*', 'фанат рока', 'a rock fan'],
      ['żyć *rockiem*', 'жить рок-музыкой', 'to live for rock'],
      ['piosenka o *rocku*', 'песня о роке', 'a song about rock'],
    ],
    [
      [
        'Mój tata słucha *rocka* z lat osiemdziesiątych i udaje, że gra na gitarze.',
        'Мой папа слушает рок восьмидесятых и делает вид, что играет на гитаре.',
        'My dad listens to eighties rock and pretends to play the guitar.',
      ],
      [
        'W radiu puszczają wieczorem sam *rock*, więc pan Rudek wyłącza radio.',
        'Вечером по радио крутят один рок, и Рудек выключает радио.',
        'In the evenings the radio plays nothing but rock, so Rudek switches it off.',
      ],
      [
        'Festiwal *rocka* trwa trzy dni i kończy się deszczem.',
        'Рок-фестиваль длится три дня и кончается дождём.',
        'The rock festival lasts three days and ends in rain.',
      ],
    ],
    [
      ['koncert *rocka*', 'рок-концерт', 'a rock concert'],
      ['gwiazda *rocka*', 'рок-звезда', 'a rock star'],
    ],
    [
      'Польское rock – только музыка: «злой рок» по-польски zły los. А rok – это «год».',
      'Rock is only the music; rok means year.',
    ]
  ),
  zajęcie: page(
    [
      'To, czym ktoś się zajmuje: praca, hobby albo lekcje na uczelni.',
      'То, чем человек занят: работа, хобби или занятия в вузе.',
      'What somebody does: a job, a hobby, or classes at university.',
    ],
    [
      ['ciekawe *zajęcie*', 'интересное занятие', 'an interesting occupation'],
      ['szukać *zajęcia*', 'искать себе занятие', 'to look for something to do'],
      ['jutro mam *zajęcia*', 'у меня завтра занятия', 'I have classes tomorrow'],
      ['być na *zajęciach*', 'быть на занятиях', 'to be in class'],
      ['przed *zajęciami*', 'перед занятиями', 'before class'],
    ],
    [
      [
        'W deszczowy dzień dzieci szukają *zajęcia*, a my szukamy ciszy.',
        'В дождливый день дети ищут, чем заняться, а мы ищем тишину.',
        'On a rainy day the children look for something to do, and we look for quiet.',
      ],
      [
        'Po *zajęciach* idziemy na pierogi.',
        'После занятий идём есть вареники.',
        'After class we’re going for dumplings.',
      ],
      [
        'Liczenie owiec to *zajęcie* na długie noce, ale profesor zawsze się myli.',
        'Считать овец – занятие на долгие ночи, но профессор всегда сбивается.',
        'Counting sheep is a job for long nights, but the professor always loses count.',
      ],
    ],
    [
      ['*zajęcia* z polskiego', 'занятия по польскому', 'Polish classes'],
      ['ulubione *zajęcie*', 'любимое занятие', 'a favourite pastime'],
    ]
  ),
  przeciwieństwo: page(
    [
      'Coś całkiem odwrotnego niż coś innego.',
      'Что-то совсем обратное другому.',
      'Something completely the reverse of something else.',
    ],
    [
      ['zupełne *przeciwieństwo*', 'полная противоположность', 'the complete opposite'],
      ['w *przeciwieństwie* do', 'в отличие от', 'unlike'],
      ['być *przeciwieństwem*', 'быть противоположностью', 'to be the opposite of'],
      ['przyciągają się *przeciwieństwa*', 'противоположности притягиваются', 'opposites attract'],
    ],
    [
      [
        'W *przeciwieństwie* do brata lubię poranki.',
        'В отличие от брата я люблю утро.',
        'Unlike my brother, I like mornings.',
      ],
      [
        'Znajdź w tekście *przeciwieństwo* słowa „cichy”.',
        'Найди в тексте антоним слова «тихий».',
        'Find the opposite of the word “quiet” in the text.',
      ],
      [
        'Mój pies to *przeciwieństwo* psa obronnego: każdego złodzieja przywita ogonem.',
        'Мой пёс – полная противоположность сторожевому: любого вора встретит хвостом.',
        'My dog is the opposite of a guard dog: he would greet any burglar with a wagging tail.',
      ],
    ],
    [
      ['w *przeciwieństwie* do mnie', 'в отличие от меня', 'unlike me'],
      ['dokładne *przeciwieństwo*', 'прямая противоположность', 'the exact opposite'],
    ],
    [
      '«В отличие от» – w przeciwieństwie do и родительный. Для слов-антонимов можно также antonim.',
      '“Unlike” is w przeciwieństwie do with the genitive.',
    ]
  ),
  przemysł: page(
    [
      'Zakłady i fabryki, które produkują rzeczy na dużą skalę.',
      'Заводы и фабрики, которые производят вещи в большом количестве.',
      'The factories that make things on a large scale.',
    ],
    [
      ['*przemysł* spożywczy', 'пищевая промышленность', 'the food industry'],
      ['rozwój *przemysłu*', 'развитие промышленности', 'the growth of industry'],
      ['pracować w *przemyśle*', 'работать в промышленности', 'to work in industry'],
      [
        'uczelnia współpracuje z *przemysłem*',
        'вуз сотрудничает с промышленностью',
        'the university works with industry',
      ],
      ['*przemysł* samochodowy', 'автомобильная промышленность', 'the car industry'],
    ],
    [
      [
        '*Przemysł* turystyczny daje tu pracę połowie miasteczka.',
        'Туризм даёт здесь работу половине городка.',
        'The tourist industry gives half the town work.',
      ],
      [
        'Teodor pracuje w *przemyśle* samochodowym i jeździ rowerem.',
        'Теодор работает в автомобильной промышленности и ездит на велосипеде.',
        'Teodor works in the car industry and rides a bicycle.',
      ],
      [
        'Dawniej to miasto żyło z *przemysłu* włókienniczego.',
        'Раньше этот город жил текстильной промышленностью.',
        'This town once lived on the textile industry.',
      ],
    ],
    [
      ['*przemysł* ciężki', 'тяжёлая промышленность', 'heavy industry'],
      ['*przemysł* filmowy', 'киноиндустрия', 'the film industry'],
    ],
    [
      'Przemysł – это вся промышленность, а «промысел», работа мастера руками, – rzemiosło.',
      'Przemysł is industry as a whole; a craft done by hand is rzemiosło.',
    ]
  ),
  wskazówka: page(
    [
      'Pomocna informacja, która prowadzi do rozwiązania. Także strzałka na zegarze.',
      'Полезная подсказка, ведущая к решению. А ещё стрелка часов.',
      'A helpful clue leading to a solution. Also the hand of a clock.',
    ],
    [
      ['cenna *wskazówka*', 'ценная подсказка', 'a valuable hint'],
      ['kartka ze *wskazówkami*', 'листок с подсказками', 'a sheet of tips'],
      ['dać *wskazówkę*', 'дать подсказку', 'to give a hint'],
      ['według *wskazówek*', 'по указаниям', 'following the instructions'],
      ['zgodnie z ruchem *wskazówek* zegara', 'по часовой стрелке', 'clockwise'],
    ],
    [
      [
        'Instrukcja zawiera jedną *wskazówkę*: „czytaj instrukcję”.',
        'В инструкции есть одна подсказка: «читайте инструкцию».',
        'The manual contains one tip: “read the manual”.',
      ],
      [
        'Przekręć zawór zgodnie z ruchem *wskazówek* zegara.',
        'Поверни вентиль по часовой стрелке.',
        'Turn the valve clockwise.',
      ],
      [
        'Szarlotka dała mi *wskazówki*, jak upiec biszkopt, i kazała nie otwierać piekarnika.',
        'Шарлотка дала мне советы, как испечь бисквит, и велела не открывать духовку.',
        'Szarlotka gave me tips on baking a sponge and told me not to open the oven.',
      ],
    ],
    [
      ['*wskazówka* zegara', 'стрелка часов', 'a clock hand'],
      ['praktyczne *wskazówki*', 'практические советы', 'practical tips'],
    ],
    [
      '«По часовой стрелке» – zgodnie z ruchem wskazówek zegara, «против» – przeciwnie do ruchu wskazówek zegara.',
      'Clockwise is zgodnie z ruchem wskazówek zegara, anticlockwise – przeciwnie do ruchu wskazówek zegara.',
    ]
  ),
  medycyna: page(
    [
      'Nauka o zdrowiu i leczeniu ludzi.',
      'Наука о здоровье и о том, как лечить людей.',
      'The science of health and of treating people.',
    ],
    [
      ['studiować *medycynę*', 'изучать медицину', 'to study medicine'],
      ['wydział *medycyny*', 'медицинский факультет', 'the faculty of medicine'],
      ['pracować w *medycynie*', 'работать в медицине', 'to work in medicine'],
      ['zajmować się *medycyną*', 'заниматься медициной', 'to practise medicine'],
      ['nowoczesna *medycyna*', 'современная медицина', 'modern medicine'],
    ],
    [
      [
        'Dzięki nowoczesnej *medycynie* wiele badań trwa tylko kilka minut.',
        'Благодаря современной медицине многие обследования занимают всего несколько минут.',
        'Thanks to modern medicine many tests take only a few minutes.',
      ],
      [
        'Lekarz *medycyny* pracy zbadał mnie i kazał częściej wstawać od biurka.',
        'Врач на медосмотре осмотрел меня и велел чаще вставать из-за стола.',
        'The occupational health doctor examined me and told me to get up from my desk more often.',
      ],
      [
        'Profesor czyta o *medycynie* i po każdym rozdziale mierzy sobie temperaturę.',
        'Профессор читает о медицине и после каждой главы меряет себе температуру.',
        'The professor reads about medicine and takes his temperature after every chapter.',
      ],
    ],
    [
      ['*medycyna* pracy', 'профосмотр, медицина труда', 'occupational health'],
      ['studia na *medycynie*', 'учёба на медицинском', 'medical studies'],
    ],
    [
      'Medycyna – это наука; лекарство – lek. «Пойти на медицинский» – iść na medycynę.',
      'A medicine you take is lek; medycyna is the field.',
    ]
  ),
  wideo: page(
    [
      'Film lub nagranie z obrazem, często z telefonu. Słowo się nie odmienia.',
      'Фильм или запись с картинкой, часто с телефона. Слово не склоняется.',
      'A film or recording with pictures, often from a phone. It never changes.',
    ],
    [
      ['nagrać *wideo*', 'записать видео', 'to record a video'],
      ['rozmowa *wideo*', 'видеозвонок', 'a video call'],
      ['wysłać *wideo*', 'отправить видео', 'to send a video'],
      ['kamera *wideo*', 'видеокамера', 'a video camera'],
      ['gry *wideo*', 'видеоигры', 'video games'],
    ],
    [
      [
        'Ciocia wysłała mi *wideo* z imienin. Trwa czterdzieści minut.',
        'Тётя прислала мне видео с именин, оно идёт сорок минут.',
        'My aunt sent me a video of her name day; it runs for forty minutes.',
      ],
      [
        'Dzejson nagrał *wideo*, jak strzyże kolegę z zamkniętymi oczami.',
        'Джейсон снял видео, как стрижёт приятеля с закрытыми глазами.',
        'Dzejson made a video of himself cutting a friend’s hair with his eyes shut.',
      ],
      [
        'Zamiast pisać długi list, zadzwoń do mnie na *wideo*.',
        'Вместо длинного письма позвони мне по видео.',
        'Instead of writing a long letter, give me a video call.',
      ],
    ],
    [
      ['gra *wideo*', 'видеоигра', 'a video game'],
      ['czat *wideo*', 'видеочат', 'a video chat'],
    ],
    [
      'Не склоняется и пишется после слова: rozmowa wideo, gra wideo. Но слитно: wideokonferencja.',
      'It never changes and follows the noun: gra wideo.',
    ]
  ),
  troszkę: page(
    [
      'Bardzo mała ilość, mówione łagodnie i miło.',
      'Очень маленькое количество, сказано мягко и по-доброму.',
      'A very small amount, said in a gentle, friendly way.',
    ],
    [
      ['*troszkę* mleka', 'чуть-чуть молока', 'a drop of milk'],
      ['*troszkę* później', 'чуть позже', 'a little later'],
      ['posuń się *troszkę*', 'чуть-чуть подвинься', 'move over a little'],
      ['jeszcze *troszkę*', 'ещё чуть-чуть', 'just a little more'],
      ['ani *troszkę*', 'ни капельки', 'not the least bit'],
    ],
    [
      [
        'Proszę mówić *troszkę* wolniej, dopiero się uczę.',
        'Говорите, пожалуйста, чуть медленнее, я только учусь.',
        'Please speak a little more slowly, I’m still learning.',
      ],
      [
        'Posunąłbym się *troszkę*, ale kot śpi na mnie.',
        'Я бы чуть подвинулся, но на мне спит кот.',
        'I would move over a bit, but the cat is asleep on me.',
      ],
      [
        'Bociana zjadła *troszkę* tortu, a potem jeszcze troszkę i nagle nie było tortu.',
        'Бочана съела чуточку торта, потом ещё чуточку, и торт внезапно закончился.',
        'Bociana had a tiny bit of cake, then a tiny bit more, and suddenly there was no cake.',
      ],
    ],
    [
      ['*troszkę* za dużo', 'чуть многовато', 'a bit too much'],
      ['*troszkę* ciszej, proszę', 'чуть потише, пожалуйста', 'a little quieter, please'],
    ]
  ),
  sms: page(
    [
      'Krótka wiadomość wysyłana z telefonu na telefon.',
      'Короткое сообщение с телефона на телефон.',
      'A short message sent from one phone to another.',
    ],
    [
      ['napisać *sms-a*', 'написать эсэмэску', 'to write a text'],
      ['nie ma *sms-ów*', 'эсэмэсок нет', 'there are no texts'],
      ['potwierdzić *sms-em*', 'подтвердить по СМС', 'to confirm by text'],
      ['w *sms-ie*', 'в эсэмэске', 'in the text'],
      ['kod z *sms-a*', 'код из СМС', 'the code from the text'],
    ],
    [
      [
        'Kod do banku przyjdzie *sms-em* za chwilę.',
        'Код для банка придёт по СМС через минуту.',
        'The bank code will arrive by text in a moment.',
      ],
      [
        'W *sms-ie* było tylko „ok”, więc przez godzinę zastanawiałam się, co to znaczy.',
        'В эсэмэске было только «ок», и я целый час думала, что это значит.',
        'The text just said “ok”, so I spent an hour wondering what it meant.',
      ],
      [
        'Przychodnia wysyła *sms-y* z przypomnieniem o wizycie.',
        'Поликлиника присылает СМС с напоминанием о визите.',
        'The clinic sends text reminders about appointments.',
      ],
    ],
    [
      ['wysłać *sms-a*', 'отправить эсэмэску', 'to send a text'],
      ['dostać *sms-a*', 'получить эсэмэску', 'to get a text'],
    ],
    [
      'Читается «эсэмЭс», при склонении – «эсэмЭса». Говорят wysłać sms-a. Можно писать и заглавными, тогда с дефисом: SMS-a.',
      'Say “es-em-ES”. People say wysłać sms-a. Capitals are fine too, but then with a hyphen: SMS-a.',
    ]
  ),
  spółka: page(
    [
      'Firma, którą prowadzi razem kilka osób i dzieli się zyskiem.',
      'Фирма, которую ведут вместе несколько человек и делят прибыль.',
      'A business that several people run together, sharing the profit.',
    ],
    [
      ['założyć *spółkę*', 'основать компанию', 'to set up a company'],
      ['udziały w *spółce*', 'доли в компании', 'shares in a company'],
      ['zarząd *spółki*', 'правление компании', 'the company board'],
      ['umowa ze *spółką*', 'договор с компанией', 'a contract with the company'],
      ['dwie małe *spółki*', 'две маленькие компании', 'two small companies'],
    ],
    [
      [
        'Teodor i kolega mają *spółkę*, która naprawia rowery.',
        'У Теодора с приятелем есть фирма, которая чинит велосипеды.',
        'Teodor and a friend have a company that repairs bicycles.',
      ],
      [
        'W tej *spółce* pracują głównie programiści i jeden kot.',
        'В этой компании работают в основном программисты и один кот.',
        'The company employs mainly programmers and one cat.',
      ],
      [
        'Robimy to na *spółkę*: ja kupuję pizzę, ty ją kroisz.',
        'Делаем это вскладчину: я покупаю пиццу, ты режешь.',
        'We’re going halves: I buy the pizza, you cut it.',
      ],
    ],
    [
      ['na *spółkę*', 'вместе, вскладчину', 'going halves'],
      [
        '*spółka* z ograniczoną odpowiedzialnością',
        'общество с ограниченной ответственностью',
        'a limited company',
      ],
    ],
    [
      '«Компания» друзей по-польски – paczka или towarzystwo, не spółka.',
      'A group of friends is paczka or towarzystwo; spółka is a business.',
    ]
  ),
  inteligentny: page(
    [
      'Szybko rozumie i umie sobie radzić z trudnymi sprawami.',
      'Быстро соображает и умеет разбираться в сложном.',
      'Quick to understand and good at handling difficult things.',
    ],
    [
      ['*inteligentny* człowiek', 'умный человек', 'an intelligent person'],
      ['*inteligentna* odpowiedź', 'умный ответ', 'a clever answer'],
      ['*inteligentne* urządzenie', 'умное устройство', 'a smart device'],
      ['*inteligentni* ludzie', 'умные люди', 'clever people'],
      ['z *inteligentnym* uśmiechem', 'с понимающей улыбкой', 'with a knowing smile'],
    ],
    [
      [
        'Nasz pies jest bardzo *inteligentny*, udaje, że nie słyszy komendy.',
        'Наш пёс очень умный: делает вид, что не слышит команду.',
        'Our dog is very clever: he pretends not to hear the command.',
      ],
      [
        'W nowym domu mamy *inteligentne* gniazdka, które włączam z telefonu.',
        'В новом доме у нас умные розетки, которые я включаю с телефона.',
        'In the new house we have smart sockets that I switch on from my phone.',
      ],
      [
        'Karolina zadaje *inteligentne* pytania nawet tym, którzy nie mają nic do powiedzenia.',
        'Каролина задаёт умные вопросы даже тем, кому нечего сказать.',
        'Karolina asks clever questions even of people who have nothing to say.',
      ],
    ],
    [
      ['*inteligentny* dom', 'умный дом', 'a smart home'],
      ['*inteligentny* zegarek', 'умные часы', 'a smartwatch'],
    ],
    [
      'Это «умный», а не «интеллигентный». Культурный, воспитанный человек – kulturalny.',
      'It means clever. For “cultured, well-mannered” say kulturalny.',
    ]
  ),
  policyjny: page(
    [
      'Należący do policji albo z nią związany.',
      'Принадлежащий полиции или связанный с ней.',
      'Belonging to or connected with the police.',
    ],
    [
      ['samochód *policyjny*', 'полицейская машина', 'a police car'],
      ['*policyjna* odznaka', 'полицейский значок', 'a police badge'],
      ['*policyjne* śledztwo', 'полицейское расследование', 'a police investigation'],
      ['według *policyjnego* raportu', 'по полицейскому рапорту', 'according to a police report'],
      ['w *policyjnych* aktach', 'в полицейских делах', 'in police files'],
    ],
    [
      [
        'Przy szkole stoi *policyjny* patrol i pilnuje przejścia dla pieszych.',
        'У школы стоит полицейский патруль и следит за пешеходным переходом.',
        'A police patrol stands by the school, watching over the crossing.',
      ],
      [
        'W tym serialu *policyjnym* detektyw nie śpi już trzecią noc.',
        'В этом полицейском сериале детектив не спит уже третью ночь.',
        'In this police drama the detective hasn’t slept for three nights.',
      ],
      [
        'Sprawę zamknięto po *policyjnym* śledztwie.',
        'Дело закрыли после полицейского расследования.',
        'The case was closed after the police investigation.',
      ],
    ],
    [
      ['pies *policyjny*', 'служебная собака', 'a police dog'],
      ['kontrola *policyjna*', 'полицейская проверка', 'a police check'],
    ],
    [
      'Полицейский как человек – policjant, а policyjny – только прилагательное.',
      'A police officer is policjant; policyjny is the adjective.',
    ]
  ),
  zakres: page(
    [
      'To, co obejmuje czyjaś praca, wiedza albo prawo: od czego do czego.',
      'То, что входит в чью-то работу или знания: от чего и до чего.',
      'What somebody’s job, knowledge or rights cover: from where to where.',
    ],
    [
      ['*zakres* obowiązków', 'круг обязанностей', 'the scope of duties'],
      ['w *zakresie* prawa', 'в области права', 'in matters of law'],
      ['poza *zakresem*', 'за рамками', 'outside the scope'],
      ['szeroki *zakres* cen', 'широкий диапазон цен', 'a wide range of prices'],
      ['pytania z *zakresu* biologii', 'вопросы по биологии', 'questions on biology'],
    ],
    [
      [
        'W umowie jest opisany *zakres* prac i termin remontu.',
        'В договоре описаны объём работ и срок ремонта.',
        'The contract sets out the scope of the work and the date of the renovation.',
      ],
      [
        'Materiał na sprawdzian ma szeroki *zakres*, a wieczór jest jeden.',
        'Материал для контрольной обширный, а вечер всего один.',
        'The test covers a wide range, and there is only one evening.',
      ],
      [
        'To wykracza poza *zakres* naszej usługi, ale chętnie podpowiem.',
        'Это выходит за рамки нашей услуги, но я охотно подскажу.',
        'That goes beyond our service, but I’ll gladly give you a tip.',
      ],
    ],
    [
      ['*zakres* temperatur', 'диапазон температур', 'a temperature range'],
      ['we własnym *zakresie*', 'своими силами', 'by one’s own means'],
    ],
    [
      '«Dojazd we własnym zakresie» в приглашении значит, что добираться надо самостоятельно.',
      '“Dojazd we własnym zakresie” in an invitation means you arrange your own transport.',
    ]
  ),
  fundacja: page(
    [
      'Organizacja, która zbiera pieniądze na jakiś dobry cel.',
      'Организация, которая собирает деньги на доброе дело.',
      'An organisation that raises money for a good cause.',
    ],
    [
      ['założyć *fundację*', 'основать фонд', 'to set up a foundation'],
      ['pracować dla *fundacji*', 'работать на фонд', 'to work for a foundation'],
      ['w *fundacji*', 'в фонде', 'at the foundation'],
      ['współpracować z *fundacją*', 'сотрудничать с фондом', 'to work with a charity'],
      ['dwie *fundacje*', 'два фонда', 'two foundations'],
    ],
    [
      [
        '*Fundacja* szuka wolontariuszy na sobotę, przynieście rękawiczki.',
        'Фонд ищет волонтёров на субботу, принесите перчатки.',
        'The foundation is looking for volunteers on Saturday; bring gloves.',
      ],
      [
        'Możesz przekazać część podatku na *fundację* przy rozliczeniu PIT.',
        'Часть налога можно перечислить в фонд при подаче декларации.',
        'You can give part of your tax to a foundation when you file your return.',
      ],
      [
        'Szarlotka piecze ciasta na kiermasz *fundacji* i zawsze jedno zostaje w domu.',
        'Шарлотка печёт пироги на ярмарку фонда, и один всегда остаётся дома.',
        'Szarlotka bakes cakes for the foundation’s sale, and one always stays at home.',
      ],
    ],
    [
      ['*fundacja* charytatywna', 'благотворительный фонд', 'a charity'],
      ['wpłata na *fundację*', 'взнос в фонд', 'a donation to a foundation'],
    ],
    [
      'Fundacja – это организация; «фонд» денег – fundusz: fundusz emerytalny.',
      'Fundacja is a charity; a pot of money is fundusz.',
    ]
  ),
  serwis: page(
    [
      'Punkt, który naprawia sprzęt, albo duża strona w internecie.',
      'Мастерская, где чинят технику, или большой сайт.',
      'A place that repairs equipment, or a large website.',
    ],
    [
      ['oddać do *serwisu*', 'сдать в сервис', 'to hand in for repair'],
      ['*serwis* informacyjny', 'новостной сайт', 'a news website'],
      ['w *serwisie* pogodowym', 'на сайте погоды', 'on a weather site'],
      ['konto w *serwisie*', 'аккаунт на сайте', 'an account on a site'],
      ['*serwisy* z ogłoszeniami', 'сайты объявлений', 'classified ad sites'],
    ],
    [
      [
        'Pralka jest jeszcze na gwarancji, więc dzwoń do *serwisu*.',
        'Стиральная машина ещё на гарантии, так что звони в сервис.',
        'The washing machine is still under warranty, so ring the service centre.',
      ],
      [
        'Karolina przegląda rano *serwisy* informacyjne i jeszcze przed kawą wie wszystko.',
        'Каролина с утра просматривает новостные сайты и ещё до кофе всё знает.',
        'Karolina skims the news sites in the morning and knows everything before her coffee.',
      ],
      [
        'W tym *serwisie* można sprzedać stary rower w jeden wieczór.',
        'На этом сайте старый велосипед можно продать за один вечер.',
        'On this site you can sell an old bike in one evening.',
      ],
    ],
    [
      ['*serwis* kawowy', 'кофейный сервиз', 'a coffee set'],
      ['*serwis* rowerowy', 'веломастерская', 'a bike repair shop'],
    ],
    [
      'Serwis – это ещё и «сервиз»: serwis kawowy. А «обслуживание» в кафе – obsługa.',
      'Serwis can also be a tea or coffee set; service in a café is obsługa.',
    ]
  ),
  niezależnie: page(
    [
      'Bez względu na coś, albo samodzielnie, bez pomocy.',
      'Несмотря ни на что, или самостоятельно, без помощи.',
      'Regardless of something, or on your own, without help.',
    ],
    [
      ['*niezależnie* od pogody', 'независимо от погоды', 'whatever the weather'],
      ['*niezależnie* od wieku', 'независимо от возраста', 'regardless of age'],
      ['*niezależnie* od tego, co powiesz', 'что бы ты ни говорил', 'whatever you say'],
      ['żyć *niezależnie*', 'жить независимо', 'to live independently'],
      ['działać *niezależnie*', 'действовать самостоятельно', 'to act on your own'],
    ],
    [
      [
        'Pan Rudek śpi *niezależnie* od pory dnia i od wszystkich próśb.',
        'Рудек спит независимо от времени суток и от любых просьб.',
        'Rudek sleeps whatever the time of day and whatever anyone asks.',
      ],
      [
        'Bilet miesięczny kosztuje tyle samo *niezależnie* od tego, ile jeździsz.',
        'Проездной стоит одинаково, сколько бы ты ни ездил.',
        'The monthly ticket costs the same however much you travel.',
      ],
      [
        'Chcę wreszcie zarabiać i mieszkać *niezależnie* od rodziców.',
        'Хочется наконец зарабатывать и жить независимо от родителей.',
        'I want at last to earn and live independently of my parents.',
      ],
    ],
    [
      ['*niezależnie* od siebie', 'независимо друг от друга', 'independently of each other'],
      ['*niezależnie* od wyniku', 'независимо от результата', 'whatever the result'],
    ]
  ),
  określenie: page(
    [
      'Słowo albo wyrażenie, którym coś nazywamy lub opisujemy.',
      'Слово или выражение, которым что-то называют или описывают.',
      'A word or phrase used to name or describe something.',
    ],
    [
      ['trafne *określenie*', 'меткое определение', 'a fitting description'],
      ['szukać *określenia*', 'подбирать слово', 'to look for the right term'],
      ['posłużyć się *określeniem*', 'употребить выражение', 'to use an expression'],
      ['dziwne *określenia*', 'странные выражения', 'odd expressions'],
      ['kilka ostrych *określeń*', 'несколько резких выражений', 'a few harsh words'],
    ],
    [
      [
        'Nie podoba mi się *określenie* „babski wieczór”, mówię „wieczór dziewczyn”.',
        'Мне не нравится выражение «бабский вечер», я говорю «девичник».',
        'I don’t like the term “babski wieczór”, I say a girls’ night.',
      ],
      [
        'Profesor szukał *określenia* na swój bałagan i wybrał „system”.',
        'Профессор искал название для своего беспорядка и выбрал «система».',
        'The professor looked for a word for his mess and chose “system”.',
      ],
      [
        'To dobre *określenie* na kogoś, kto wszystko zostawia na ostatnią chwilę.',
        'Это хорошее определение для того, кто всё откладывает на последний момент.',
        'It’s a good word for somebody who leaves everything to the last minute.',
      ],
    ],
    [
      ['*określenie* potoczne', 'разговорное выражение', 'a colloquial expression'],
      ['bez bliższego *określenia*', 'без уточнения', 'without further detail'],
    ],
    [
      '«Определение» в словаре или науке – definicja. Określenie – это слово, которым кого-то или что-то называют.',
      'A dictionary definition is definicja.',
    ]
  ),
  pochodzenie: page(
    [
      'Skąd ktoś albo coś jest: z jakiego kraju, miejsca albo rodziny.',
      'Откуда кто-то или что-то, из какой семьи и где начало.',
      'Where somebody or something comes from, their family and beginnings.',
    ],
    [
      ['kraj *pochodzenia*', 'страна происхождения', 'the country of origin'],
      ['z *pochodzenia* Polak', 'поляк по происхождению', 'a Pole by origin'],
      ['zapytać o *pochodzenie*', 'спросить о происхождении', 'to ask about the origin'],
      ['informacja o *pochodzeniu*', 'информация о происхождении', 'information about the origin'],
      [
        'interesować się *pochodzeniem* nazwisk',
        'интересоваться происхождением фамилий',
        'to be interested in the origin of surnames',
      ],
    ],
    [
      [
        'Dziadek jest góralem z *pochodzenia*, a mieszka nad samym morzem.',
        'Дед родом из горцев, а живёт у самого моря.',
        'Grandad is a highlander by birth and lives right by the sea.',
      ],
      [
        'Na opakowaniu jest kraj *pochodzenia* pomidorów.',
        'На упаковке указана страна происхождения помидоров.',
        'The packaging shows which country the tomatoes come from.',
      ],
      [
        'Profesor bada *pochodzenie* nazw ulic i dlatego zawsze się gubi.',
        'Профессор изучает происхождение названий улиц и поэтому всегда теряется.',
        'The professor studies the origin of street names, which is why he always gets lost.',
      ],
    ],
    [
      ['miejsce *pochodzenia*', 'место происхождения', 'the place of origin'],
      ['szlacheckie *pochodzenie*', 'дворянское происхождение', 'noble birth'],
    ]
  ),
  czytanie: page(
    [
      'To, że się patrzy na tekst i go rozumie.',
      'Когда смотрят на текст и понимают его.',
      'The activity of looking at a text and understanding it.',
    ],
    [
      ['lubię *czytanie*', 'люблю чтение', 'I like reading'],
      ['podczas *czytania*', 'во время чтения', 'while reading'],
      ['poświęcić czas *czytaniu*', 'посвятить время чтению', 'to devote time to reading'],
      ['okulary do *czytania*', 'очки для чтения', 'reading glasses'],
      ['przed *czytaniem* bajki', 'перед чтением сказки', 'before reading a story'],
    ],
    [
      [
        '*Czytanie* po polsku idzie mi coraz lepiej, już nie tłumaczę każdego słowa.',
        'Читать по-польски получается всё лучше: я уже не перевожу каждое слово.',
        'My reading in Polish is getting better: I no longer translate every word.',
      ],
      [
        'Do *czytania* w pociągu biorę dwie książki, a potem patrzę przez okno.',
        'Почитать в поезде я беру две книги, а потом смотрю в окно.',
        'I take two books to read on the train and then look out of the window.',
      ],
      [
        'Dzieci nie chcą spać, więc *czytaniu* bajek nie ma końca.',
        'Дети не хотят спать, и чтению сказок нет конца.',
        'The children won’t sleep, so there is no end to the reading of stories.',
      ],
    ],
    [
      ['*czytanie* ze zrozumieniem', 'чтение с пониманием', 'reading comprehension'],
      ['głośne *czytanie*', 'чтение вслух', 'reading aloud'],
    ]
  ),
  śmierdzieć: page(
    [
      'Mieć bardzo nieprzyjemny zapach.',
      'Очень неприятно пахнуть.',
      'To have a very unpleasant smell.',
    ],
    [
      ['*śmierdzi* dymem', 'воняет дымом', 'it stinks of smoke'],
      ['ręce *śmierdzą* mi czosnkiem', 'руки у меня воняют чесноком', 'my hands reek of garlic'],
      ['*śmierdziało* w kuchni', 'на кухне воняло', 'it stank in the kitchen'],
      ['nie chcę *śmierdzieć* cebulą', 'не хочу пахнуть луком', 'I don’t want to reek of onion'],
      ['to mi *śmierdzi* oszustwem', 'это пахнет обманом', 'it smells like a scam'],
    ],
    [
      [
        'Coś tu *śmierdzi*, sprawdź, czy nie zostawiliśmy mleka na stole.',
        'Тут чем-то воняет, проверь, не оставили ли мы молоко на столе.',
        'Something stinks here; check we haven’t left the milk out.',
      ],
      [
        'Po grillu kurtka *śmierdziała* dymem przez tydzień.',
        'После гриля куртка неделю воняла дымом.',
        'After the barbecue the jacket stank of smoke for a week.',
      ],
      [
        'Pies wytarzał się w czymś i teraz *śmierdzi* na całe mieszkanie.',
        'Пёс в чём-то вывалялся и теперь воняет на всю квартиру.',
        'The dog has rolled in something and now he stinks out the whole flat.',
      ],
    ],
    [
      ['strasznie *śmierdzieć*', 'ужасно вонять', 'to stink terribly'],
      ['*śmierdzieć* na kilometr', 'вонять за версту', 'to stink to high heaven'],
    ],
    [
      'Чем воняет – творительный: śmierdzi dymem. А когда пахнет приятно – pachnie.',
      'The smell goes in the instrumental: śmierdzi dymem. A good smell is pachnieć.',
    ]
  ),
  inwestycja: page(
    [
      'Wydajesz pieniądze teraz, żeby później coś z tego mieć. Także duża budowa w mieście.',
      'Тратишь деньги сейчас, чтобы потом что-то получить. Ещё стройка.',
      'Spending money now to get something from it later. Also a building project.',
    ],
    [
      ['dobra *inwestycja*', 'удачное вложение', 'a good investment'],
      ['koszt *inwestycji*', 'стоимость проекта', 'the cost of the project'],
      ['planować *inwestycję*', 'планировать вложение', 'to plan an investment'],
      ['pracować nad *inwestycją*', 'работать над проектом', 'to work on the project'],
      ['miejskie *inwestycje*', 'городские стройки', 'city building projects'],
    ],
    [
      [
        'Kurs polskiego to moja najlepsza *inwestycja* w tym roku.',
        'Курс польского – моё лучшее вложение в этом году.',
        'The Polish course is my best investment this year.',
      ],
      [
        'Przy ratuszu rusza nowa *inwestycja*, więc znowu będzie objazd.',
        'У ратуши начинается новая стройка, так что опять будет объезд.',
        'A new building project is starting by the town hall, so there will be another diversion.',
      ],
      [
        'Teodor liczy, czy *inwestycja* w panele na dachu się opłaca.',
        'Теодор считает, окупится ли вложение в панели на крыше.',
        'Teodor is working out whether investing in roof panels pays off.',
      ],
    ],
    [
      ['*inwestycja* w przyszłość', 'вложение в будущее', 'an investment in the future'],
      ['zwrot z *inwestycji*', 'окупаемость вложений', 'return on investment'],
    ],
    [
      '«Вкладывать» – inwestować w и винительный: w mieszkanie. «Вклад» в банке – lokata.',
      'Invest in is inwestować w; a bank deposit is lokata.',
    ]
  ),
  ograniczenie: page(
    [
      'Granica, której nie wolno przekroczyć, albo coś, co coś utrudnia.',
      'Черта, за которую нельзя заходить, или то, что мешает.',
      'A line you may not cross, or something that holds you back.',
    ],
    [
      ['*ograniczenie* prędkości', 'ограничение скорости', 'a speed limit'],
      ['bez *ograniczeń*', 'без ограничений', 'without limits'],
      ['z *ograniczeniem* wiekowym', 'с возрастным ограничением', 'with an age restriction'],
      ['mówić o *ograniczeniach*', 'говорить об ограничениях', 'to talk about restrictions'],
      ['wprowadzić *ograniczenia*', 'ввести ограничения', 'to introduce restrictions'],
    ],
    [
      [
        'Przez remont są *ograniczenia* w ruchu, więc wyjdź wcześniej.',
        'Из-за ремонта движение ограничено, так что выходи пораньше.',
        'There are traffic restrictions because of the works, so leave earlier.',
      ],
      [
        'Film ma *ograniczenie* wiekowe i kasjer poprosił dziadka o dowód.',
        'У фильма возрастное ограничение, и кассир попросил у дедушки паспорт.',
        'The film has an age limit, and the cashier asked Grandad for his ID.',
      ],
      [
        'Internet w pakiecie działa bez *ograniczeń*, chyba że śpisz w piwnicy.',
        'Интернет в тарифе без ограничений, разве что ты спишь в подвале.',
        'The internet in the package is unlimited, unless you sleep in the cellar.',
      ],
    ],
    [
      ['*ograniczenie* kosztów', 'сокращение расходов', 'cutting costs'],
      ['*ograniczenia* w ruchu', 'ограничения движения', 'traffic restrictions'],
    ]
  ),
  uczciwy: page(
    [
      'Nie oszukuje, nie kradnie i dotrzymuje słowa.',
      'Не обманывает, не ворует и держит слово.',
      'Somebody who doesn’t cheat or steal and keeps their word.',
    ],
    [
      ['*uczciwy* człowiek', 'честный человек', 'an honest person'],
      ['*uczciwa* cena', 'честная цена', 'a fair price'],
      ['*uczciwe* warunki', 'честные условия', 'fair terms'],
      ['bądźmy *uczciwi*', 'будем честны', 'let’s be honest'],
    ],
    [
      [
        'Ten mechanik jest *uczciwy*, powiedział, że nic nie trzeba wymieniać.',
        'Этот механик честный: сказал, что ничего менять не нужно.',
        'This mechanic is honest: he said nothing needed replacing.',
      ],
      [
        '*Uczciwy* podział to taki, przy którym ten, kto kroił, bierze ostatni kawałek.',
        'Честный делёж – это когда тот, кто резал, берёт последний кусок.',
        'A fair split is one where the person who cut takes the last piece.',
      ],
      [
        'Muszę być *uczciwa*: nie przeczytałam tej umowy.',
        'Честно говоря, я не читала этот договор.',
        'I have to be honest: I haven’t read that contract.',
      ],
    ],
    [
      ['*uczciwa* konkurencja', 'честная конкуренция', 'fair competition'],
      ['*uczciwy* układ', 'честная сделка', 'a fair deal'],
    ],
    [
      '«Честный» о человеке, который не обманывает – uczciwy. А откровенный, искренний – szczery.',
      'Uczciwy is honest in deeds; szczery is frank or sincere.',
    ]
  ),
  nieść: page(
    [
      'Trzymać coś i iść z tym w jakieś miejsce.',
      'Держать что-то и идти с этим куда-то.',
      'To hold something and walk somewhere with it.',
    ],
    [
      ['*niosę* zakupy', 'несу покупки', 'I’m carrying the shopping'],
      ['co *niesiesz*?', 'что ты несёшь?', 'what are you carrying?'],
      ['*niósł* walizkę', 'он нёс чемодан', 'he was carrying a suitcase'],
      ['*nieśli* kanapę', 'они несли диван', 'they were carrying a sofa'],
      ['*nieś* ostrożnie', 'неси осторожно', 'carry it carefully'],
    ],
    [
      [
        'Dzejson *niesie* cztery krzesła naraz i jeszcze się uśmiecha.',
        'Джейсон несёт четыре стула сразу и ещё улыбается.',
        'Dzejson is carrying four chairs at once and still smiling.',
      ],
      [
        'Kelnerka *niosła* zupę przez całą salę i nie rozlała ani kropli.',
        'Официантка несла суп через весь зал и не пролила ни капли.',
        'The waitress carried the soup across the whole room without spilling a drop.',
      ],
      [
        'Czy może mi pan pomóc *nieść* ten wózek po schodach?',
        'Вы не поможете мне отнести эту коляску по лестнице?',
        'Could you help me carry this pram up the stairs?',
      ],
    ],
    [
      ['*nieść* pomoc', 'оказывать помощь', 'to bring help'],
      ['wiatr *niesie* liście', 'ветер несёт листья', 'the wind carries the leaves'],
    ],
    [
      'Нести в руках – nieść, а носить регулярно или носить одежду – nosić. «Везти» – wieźć.',
      'Nieść is to carry now; nosić is to carry often or to wear.',
    ]
  ),
  krąg: page(
    [
      'Okrąg z ludzi albo rzeczy, a także grupa ludzi z tym samym zainteresowaniem.',
      'Круг из людей или вещей, а также компания с общими интересами.',
      'A ring of people or things, or a group who share an interest.',
    ],
    [
      ['usiąść w *krąg*', 'сесть в круг', 'to sit in a circle'],
      ['*krąg* znajomych', 'круг знакомых', 'a circle of friends'],
      ['stać w *kręgu*', 'стоять в кругу', 'to stand in a circle'],
      ['szerokie *kręgi* czytelników', 'широкие круги читателей', 'wide circles of readers'],
      ['poza *kręgiem* rodziny', 'вне семейного круга', 'outside the family circle'],
    ],
    [
      [
        'W *kręgu* moich znajomych prawie każdy ma rower i żaden nie jeździ.',
        'В кругу моих знакомых почти у всех есть велосипед, и никто не ездит.',
        'In my circle of friends almost everyone has a bike and nobody rides it.',
      ],
      [
        'Na wodzie rozeszły się *kręgi*, bo żaba skoczyła.',
        'По воде пошли круги, потому что прыгнула лягушка.',
        'Rings spread over the water because a frog jumped in.',
      ],
      [
        'O tym pomyśle wie tylko wąski *krąg* osób.',
        'Об этой идее знает лишь узкий круг людей.',
        'Only a small circle of people knows about the idea.',
      ],
    ],
    [
      ['w *kręgu* rodziny', 'в кругу семьи', 'within the family'],
      ['w wąskim *kręgu*', 'в узком кругу', 'in a small circle'],
    ],
    [
      'Koło – круг как фигура, а ещё колесо. Krąg – люди или вещи, стоящие по кругу. Kręgi – ещё и «позвонки».',
      'Koło is the shape, or a wheel; krąg is a ring of people or things. Kręgi can also mean vertebrae.',
    ]
  ),
  przewodniczący: page(
    [
      'Osoba, która kieruje komitetem, komisją albo zebraniem.',
      'Человек, который возглавляет комитет, комиссию или ведёт собрание.',
      'The person who heads a committee or chairs a meeting.',
    ],
    [
      ['nowy *przewodniczący*', 'новый председатель', 'a new chairperson'],
      ['wybrać *przewodniczącego*', 'выбрать председателя', 'to elect a chairperson'],
      ['podziękować *przewodniczącemu*', 'поблагодарить председателя', 'to thank the chairperson'],
      ['być *przewodniczącym*', 'быть председателем', 'to be the chairperson'],
      ['zebranie *przewodniczących* klas', 'собрание старост', 'a meeting of class presidents'],
    ],
    [
      [
        '*Przewodniczącym* klasy został chłopiec, który obiecał dłuższe przerwy.',
        'Старостой класса стал мальчик, пообещавший перемены подлиннее.',
        'The class president is now the boy who promised longer breaks.',
      ],
      [
        '*Przewodniczący* rady osiedla odpowiada na pytania w każdy czwartek.',
        'Председатель совета района отвечает на вопросы по четвергам.',
        'The chair of the estate council takes questions on Thursdays.',
      ],
      [
        'Teodor został *przewodniczącym* i od razu przygotował porządek obrad na dwie strony.',
        'Теодор стал председателем и сразу подготовил повестку на две страницы.',
        'Teodor became chairman and at once drew up a two-page agenda.',
      ],
    ],
    [
      ['*przewodniczący* komisji', 'председатель комиссии', 'the committee chair'],
      ['*przewodniczący* klasy', 'староста класса', 'the class president'],
    ],
    [
      'Przewodniczący – председатель, а przewodnik – экскурсовод или путеводитель.',
      'Przewodniczący chairs; przewodnik is a guide.',
    ]
  ),
  akademia: page(
    [
      'Wyższa uczelnia albo uroczysty program w szkole z wierszami i piosenkami.',
      'Вуз или торжественный школьный концерт со стихами и песнями.',
      'A college, or a school celebration with poems and songs.',
    ],
    [
      ['uroczysta *akademia*', 'торжественный концерт', 'a formal ceremony'],
      ['*akademia* sztuk pięknych', 'академия художеств', 'an academy of fine arts'],
      ['studiować na *akademii*', 'учиться в академии', 'to study at an academy'],
      ['występ na *akademię*', 'выступление к утреннику', 'a performance for the ceremony'],
      ['rektor *akademii*', 'ректор академии', 'the rector of the academy'],
      [
        'mamy trzy *akademie* w roku',
        'у нас три праздничных концерта в год',
        'we have three ceremonies a year',
      ],
    ],
    [
      [
        'Córka gra drzewo w szkolnej *akademii* i traktuje to bardzo poważnie.',
        'Дочка играет дерево на школьном утреннике и относится к этому очень серьёзно.',
        'My daughter is playing a tree in the school show and takes it very seriously.',
      ],
      [
        'Bociana skończyła *akademię* muzyczną i do dziś śpiewa gamy w windzie.',
        'Бочана окончила музыкальную академию и до сих пор поёт гаммы в лифте.',
        'Bociana graduated from a music academy and still sings scales in the lift.',
      ],
      [
        '*Akademia* z okazji końca roku zaczyna się o dziewiątej.',
        'Праздник по случаю конца года начинается в девять.',
        'The end-of-year ceremony starts at nine.',
      ],
    ],
    [
      ['*akademia* muzyczna', 'музыкальная академия', 'a music academy'],
      ['*akademia* szkolna', 'школьный праздничный концерт', 'a school assembly'],
    ],
    [
      'В польской школе akademia – это ещё и праздничный концерт ко Дню учителя или к празднику.',
      'In Polish schools akademia is also a ceremonial show.',
    ]
  ),
  zaginąć: page(
    [
      'Zniknąć tak, że nikt nie wie, gdzie ktoś albo coś jest.',
      'Перестать быть на месте так, что никто не знает, где это.',
      'To stop being where it was so that nobody knows where it is.',
    ],
    [
      ['*zaginął* kot', 'пропал кот', 'a cat has gone missing'],
      ['*zaginęła* paczka', 'пропала посылка', 'a parcel has gone missing'],
      ['*zaginęło* pismo', 'пропало письмо', 'a letter went missing'],
      [
        'nie chcę, żeby klucze *zaginęły*',
        'не хочу, чтобы ключи пропали',
        'I don’t want the keys to go missing',
      ],
      ['ślad po nim *zaginął*', 'его и след простыл', 'he vanished without trace'],
    ],
    [
      [
        'Na słupie wisi ogłoszenie, że *zaginął* rudy kot.',
        'На столбе висит объявление, что пропал рыжий кот.',
        'A notice on the post says a ginger cat is missing.',
      ],
      [
        'Paczka *zaginęła* po drodze i sklep wysłał nową.',
        'Посылка пропала в пути, и магазин отправил новую.',
        'The parcel went missing on the way, and the shop sent a new one.',
      ],
      [
        'Jeśli dokumenty *zaginą*, trzeba to od razu zgłosić w urzędzie.',
        'Если документы пропадут, нужно сразу сообщить об этом в учреждение.',
        'If the documents go missing, you must report it to the office at once.',
      ],
    ],
    [
      ['*zaginąć* bez śladu', 'пропасть без следа', 'to vanish without trace'],
      ['*zaginąć* w drodze', 'потеряться в пути', 'to go missing on the way'],
    ],
    [
      '«Я потерял» – zgubiłem: zgubiłem klucze. Zaginąć – «пропасть», без виновника: klucze zaginęły.',
      'You lose things with zgubić: zgubiłem klucze. They go missing with zaginąć: klucze zaginęły.',
    ]
  ),
  sektor: page(
    [
      'Wydzielona część stadionu, sali albo gospodarki.',
      'Отдельная часть стадиона, зала или экономики.',
      'A separate part of a stadium, a hall or the economy.',
    ],
    [
      ['*sektor* dla kibiców', 'сектор для болельщиков', 'the fans’ section'],
      ['numer *sektora*', 'номер сектора', 'the section number'],
      ['praca w *sektorze* publicznym', 'работа в госсекторе', 'work in the public sector'],
      ['kibice w *sektorach*', 'болельщики в секторах', 'fans in the stands'],
      ['inwestować w *sektor* usług', 'вкладываться в сферу услуг', 'to invest in services'],
    ],
    [
      [
        'Nasz *sektor* jest po drugiej stronie stadionu, więc biegniemy.',
        'Наш сектор на другой стороне стадиона, так что бежим.',
        'Our section is on the other side of the stadium, so we’re running.',
      ],
      [
        'W *sektorze* usług pracuje dużo młodych ludzi.',
        'В сфере услуг работает много молодёжи.',
        'Lots of young people work in services.',
      ],
      [
        'Szukałam swojego *sektora* tak długo, że przegapiłam pierwszą bramkę.',
        'Я так долго искала свой сектор, что пропустила первый гол.',
        'I spent so long looking for my section that I missed the first goal.',
      ],
    ],
    [
      ['*sektor* prywatny', 'частный сектор', 'the private sector'],
      ['*sektor* publiczny', 'государственный сектор', 'the public sector'],
    ],
    ['Родительный sektora, не „sektoru”.', 'The genitive is sektora.']
  ),
  widocznie: page(
    [
      'Tak wnioskujesz z tego, co widzisz, choć nie jesteś pewny.',
      'Делаешь вывод из того, что видишь, хотя не уверен.',
      'You draw a conclusion from what you see, without being certain.',
    ],
    [
      ['*widocznie* zapomniał', 'видимо, он забыл', 'evidently he forgot'],
      [
        '*widocznie* tak miało być',
        'видимо, так и должно было быть',
        'apparently it was meant to be',
      ],
      [
        'nie odbiera, *widocznie* śpi',
        'не берёт трубку, видимо спит',
        'no answer, apparently asleep',
      ],
      ['*widocznie* coś się stało', 'видимо, что-то случилось', 'something must have happened'],
      ['*widocznie* nie było miejsc', 'видимо, мест не было', 'apparently there were no seats'],
    ],
    [
      [
        'Kwiaty zwiędły, *widocznie* nikt ich nie podlewał w czasie naszego urlopu.',
        'Цветы завяли: видимо, пока мы были в отпуске, их никто не поливал.',
        'The flowers have wilted; evidently nobody watered them while we were on holiday.',
      ],
      [
        'Nie przyszła na spotkanie, *widocznie* coś jej wypadło.',
        'Она не пришла на встречу, видимо, у неё что-то случилось.',
        'She didn’t come to the meeting; something must have come up.',
      ],
      [
        'Pies patrzy na lodówkę, *widocznie* pora na kolację.',
        'Пёс смотрит на холодильник: видимо, пора ужинать.',
        'The dog is staring at the fridge; it must be supper time.',
      ],
    ],
    [
      ['*widocznie* tak', 'видимо, да', 'apparently so'],
      ['*widocznie* nie', 'видимо, нет', 'apparently not'],
    ],
    [
      '«Видно» в смысле «заметно» – widać. Widocznie – вывод, догадка.',
      'For “you can see” use widać; widocznie is a guess from evidence.',
    ]
  ),
  sumienie: page(
    [
      'Głos w środku, który mówi, czy dobrze postępujesz.',
      'Внутренний голос, который говорит, хорошо ли ты поступаешь.',
      'The inner voice telling you whether you are acting rightly.',
    ],
    [
      ['czyste *sumienie*', 'чистая совесть', 'a clear conscience'],
      ['wyrzuty *sumienia*', 'угрызения совести', 'pangs of conscience'],
      ['z czystym *sumieniem*', 'с чистой совестью', 'with a clear conscience'],
      ['ciążyć na *sumieniu*', 'лежать на совести', 'to weigh on your conscience'],
      ['wbrew *sumieniu*', 'против совести', 'against one’s conscience'],
    ],
    [
      [
        'Mogę z czystym *sumieniem* polecić tę przychodnię.',
        'Могу с чистой совестью порекомендовать эту поликлинику.',
        'I can recommend this clinic with a clear conscience.',
      ],
      [
        'Mam wyrzuty *sumienia*, bo od tygodnia nie dzwoniłam do babci.',
        'Меня мучает совесть: я неделю не звонила бабушке.',
        'I feel guilty: I haven’t rung Gran for a week.',
      ],
      [
        'Dzejson ściął klientowi za dużo włosów i ma to teraz na *sumieniu*.',
        'Джейсон отрезал клиенту слишком много волос, и теперь это на его совести.',
        'Dzejson has cut too much off a client’s hair and it is now on his conscience.',
      ],
    ],
    [
      ['gryzie mnie *sumienie*', 'меня мучает совесть', 'my conscience is pricking me'],
      ['człowiek bez *sumienia*', 'человек без совести', 'a person with no conscience'],
    ],
    [
      '«Совесть мучает» – mam wyrzuty sumienia или gryzie mnie sumienie.',
      'To feel guilty is mieć wyrzuty sumienia.',
    ]
  ),
  pudełko: page(
    [
      'Małe opakowanie z kartonu, metalu lub plastiku, do którego coś się wkłada.',
      'Небольшая ёмкость из картона, металла или пластика, куда что-то кладут.',
      'A small container of card, metal or plastic that you put things in.',
    ],
    [
      ['*pudełko* po butach', 'коробка из-под обуви', 'a shoebox'],
      ['otworzyć *pudełko*', 'открыть коробочку', 'to open a box'],
      ['w *pudełku*', 'в коробке', 'in the box'],
      ['dwa *pudełka* zapałek', 'два коробка спичек', 'two boxes of matches'],
      ['wieża z *pudełek*', 'башня из коробок', 'a tower of boxes'],
    ],
    [
      [
        'Zostawiłam kolację w *pudełku* w lodówce, podgrzej ją sobie.',
        'Я оставила ужин в контейнере в холодильнике, разогрей себе.',
        'I’ve left your supper in a box in the fridge; heat it up.',
      ],
      [
        'Teodor trzyma każdy kabel w osobnym *pudełku* z etykietą.',
        'Теодор держит каждый кабель в отдельной коробке с этикеткой.',
        'Teodor keeps every cable in a separate labelled box.',
      ],
      [
        'Pod choinką leżało ogromne *pudełko*, a w nim tylko drugie, mniejsze.',
        'Под ёлкой лежала огромная коробка, а в ней только другая, поменьше.',
        'Under the tree was an enormous box containing only another, smaller one.',
      ],
    ],
    [
      ['*pudełko* czekoladek', 'коробка конфет', 'a box of chocolates'],
      ['*pudełko* na lunch', 'ланчбокс', 'a lunch box'],
    ],
    [
      'Большая картонная коробка, например для переезда, – karton; pudełko обычно поменьше. Родительный мн. – pudełek.',
      'A big cardboard box for moving house is a karton; pudełko is usually smaller. The genitive plural is pudełek.',
    ]
  ),
  status: page(
    [
      'Informacja, na jakim etapie coś jest, albo pozycja kogoś w grupie.',
      'Сведения о том, на каком этапе что-то, или положение кого-то в обществе.',
      'Where something stands in a process, or somebody’s standing.',
    ],
    [
      ['*status* zamówienia', 'статус заказа', 'the order status'],
      ['zmiana *statusu*', 'изменение статуса', 'a change of status'],
      ['ze *statusem* studenta', 'со статусом студента', 'with student status'],
      ['informacja o *statusie*', 'информация о статусе', 'information about the status'],
      ['różne *statusy* wiadomości', 'разные статусы сообщений', 'different message statuses'],
    ],
    [
      [
        '*Status* wniosku można sprawdzić w internecie po numerze.',
        'Статус заявления можно проверить в интернете по номеру.',
        'You can check the status of the application online by number.',
      ],
      [
        'Legitymacja potwierdza *status* studenta i daje zniżkę na pociąg.',
        'Студенческий билет подтверждает статус студента и даёт скидку на поезд.',
        'The student card confirms your status and gets you a train discount.',
      ],
      [
        'Ustawiła *status* „nie przeszkadzać” i od razu dostała dziesięć pytań.',
        'Она поставила статус «не беспокоить» и сразу получила десять вопросов.',
        'She set her status to “do not disturb” and immediately got ten questions.',
      ],
    ],
    [
      ['*status* prawny', 'правовой статус', 'legal status'],
      ['*status* społeczny', 'общественное положение', 'social status'],
    ]
  ),
  aha: page(
    [
      'Mówisz tak, gdy właśnie coś zrozumiałeś albo sobie przypomniałeś.',
      'Так говорят, когда только что что-то поняли или вспомнили.',
      'Said when you have just understood or remembered something.',
    ],
    [
      ['*aha*, rozumiem', 'ага, понимаю', 'oh, I see'],
      ['*aha*, to ty!', 'а, это ты!', 'oh, it’s you!'],
      ['*aha*, jeszcze jedno', 'да, и ещё одно', 'oh, one more thing'],
      ['*aha*, więc to tak', 'а, вот оно что', 'so that’s how it is'],
    ],
    [
      [
        '*Aha*, więc ten czerwony przycisk wyłącza cały prąd.',
        'Ага, значит, эта красная кнопка отключает всё электричество.',
        'Oh, so that red button turns off all the power.',
      ],
      [
        '*Aha*, i weź po drodze mleko.',
        'Да, и захвати по дороге молоко.',
        'Oh, and get some milk on the way.',
      ],
      [
        'Profesor powiedział „*aha*”, pokiwał głową i nadal nic nie rozumiał.',
        'Профессор сказал «ага», покивал головой и всё равно ничего не понял.',
        'The professor said “I see”, nodded and still understood nothing.',
      ],
    ],
    [
      ['*aha*, jasne', 'а, понятно', 'oh, right'],
      ['*aha*, no tak', 'а, ну да', 'oh, of course'],
    ]
  ),
};
