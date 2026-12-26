import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  ramię: page(
    [
      'Górna część ręki razem z miejscem, gdzie łączy się ona z tułowiem.',
      'Всё от шеи до локтя: и место, где лежит лямка сумки, и верх руки.',
      'The part from your neck to your elbow, where a bag strap rests.',
    ],
    [
      ['prawe *ramię*', 'правое плечо', 'the right shoulder'],
      ['torba na *ramieniu*', 'сумка на плече', 'a bag on your shoulder'],
      ['wzruszyć *ramionami*', 'пожать плечами', 'to shrug your shoulders'],
      ['nie czuję *ramienia*', 'я не чувствую руку выше локтя', 'my upper arm has gone numb'],
      [
        'ręcznik przerzucony przez *ramię*',
        'полотенце, перекинутое через плечо',
        'a towel thrown over your shoulder',
      ],
    ],
    [
      [
        'Zapytałam, gdzie są klucze, a on tylko wzruszył *ramionami*.',
        'Я спросила, где ключи, а он только пожал плечами.',
        'I asked where the keys were, and he just shrugged.',
      ],
      [
        'Na szczepienie proszę przyjść w bluzce, w której łatwo odsłonić *ramię*.',
        'На прививку приходите в кофте, в которой легко открыть плечо.',
        'For the jab, please wear a top that makes it easy to bare your upper arm.',
      ],
      [
        'Karolina zasnęła w pociągu na *ramieniu* obcego pana i obudziła się już w Gdańsku.',
        'Каролина уснула в поезде на плече у незнакомого мужчины и проснулась уже в Гданьске.',
        'Karolina fell asleep on a stranger’s shoulder on the train and woke up in Gdańsk.',
      ],
    ],
    [
      ['*ramię* w ramię', 'плечом к плечу', 'shoulder to shoulder'],
      ['wzruszyć *ramionami*', 'пожать плечами', 'to shrug'],
    ],
    [
      'Польское plecy – это спина, а не плечи. Плечо, на котором носят сумку, – ramię, а плечевой сустав – bark.',
      'Ramię is the shoulder and upper arm. Plecy is your back.',
    ]
  ),
  łokieć: page(
    [
      'Miejsce, w którym ręka zgina się w połowie.',
      'Сустав посередине руки, где она сгибается.',
      'The joint in the middle of your arm where it bends.',
    ],
    [
      ['lewy *łokieć*', 'левый локоть', 'the left elbow'],
      ['łata na *łokciu*', 'заплатка на локте', 'a patch on the elbow'],
      ['*łokcie* na stole', 'локти на столе', 'elbows on the table'],
      ['uderzyć się *łokciem*', 'удариться локтем', 'to bang your elbow'],
      ['ubłocony po *łokcie*', 'в грязи по локоть', 'muddy up to the elbows'],
    ],
    [
      [
        'Babcia uważa, że przy obiedzie nie trzyma się *łokci* na stole.',
        'Бабушка считает, что за обедом локти на стол не кладут.',
        'Grandma says you don’t put your elbows on the table at dinner.',
      ],
      [
        'Uderzyłam się w *łokieć* i przez chwilę widziałam gwiazdy.',
        'Я ударилась локтем, и на миг у меня из глаз посыпались искры.',
        'I banged my elbow and saw stars for a moment.',
      ],
      [
        'W tłumie na peronie ktoś wbił mi *łokieć* w bok i nawet nie przeprosił.',
        'В толпе на перроне кто-то ткнул меня локтем в бок и даже не извинился.',
        'In the crowd on the platform somebody elbowed me in the ribs and didn’t even apologise.',
      ],
    ],
    [
      ['rozpychać się *łokciami*', 'расталкивать всех локтями', 'to elbow your way through'],
      ['zgiąć rękę w *łokciu*', 'согнуть руку в локте', 'to bend your arm at the elbow'],
    ]
  ),
  kolano: page(
    [
      'Miejsce, w którym zgina się noga. Na kolanach siadają też dzieci i koty.',
      'Сустав, где сгибается нога. А ещё по-польски kolana – это колени, на которых сидят дети и кошки.',
      'The joint where your leg bends. Kolana is also the lap that children and cats sit on.',
    ],
    [
      ['chore *kolano*', 'больное колено', 'a bad knee'],
      ['woda po *kolana*', 'воды по колено', 'knee-deep water'],
      ['ból w *kolanie*', 'боль в колене', 'pain in the knee'],
      ['laptop na *kolanach*', 'ноутбук на коленях', 'a laptop on your lap'],
      ['spodenki do *kolan*', 'шорты до колен', 'knee-length shorts'],
    ],
    [
      [
        'Po ulewie na parkingu było wody po *kolana*, a kalosze zostały w samochodzie.',
        'После ливня на парковке было воды по колено, а резиновые сапоги остались в машине.',
        'After the downpour the car park was knee-deep in water, and my wellies were in the car.',
      ],
      [
        'Dzieci chciały siedzieć Szarlotce na *kolanach*, bo pachniała cynamonem.',
        'Дети хотели сидеть у Шарлотки на коленях, потому что от неё пахло корицей.',
        'The children all wanted to sit on Szarlotka’s lap because she smelled of cinnamon.',
      ],
      [
        'Przy wstawaniu strzela mi w *kolanie*, więc po cichu nie wyjdę.',
        'Когда я встаю, у меня щёлкает колено, так что незаметно не уйти.',
        'My knee clicks when I stand up, so there’s no sneaking out.',
      ],
    ],
    [
      ['zgiąć nogę w *kolanie*', 'согнуть ногу в колене', 'to bend your knee'],
      ['uklęknąć na jedno *kolano*', 'встать на одно колено', 'to go down on one knee'],
    ]
  ),
  paznokieć: page(
    [
      'Twarda płytka na końcu palca. Można go obciąć, pomalować albo niechcący złamać.',
      'Твёрдая пластинка на кончике пальца. Его стригут, красят и нечаянно ломают.',
      'The hard plate at the end of a finger. You cut it, paint it or break it by accident.',
    ],
    [
      ['długi *paznokieć*', 'длинный ноготь', 'a long nail'],
      ['złamać *paznokieć*', 'сломать ноготь', 'to break a nail'],
      ['lakier do *paznokci*', 'лак для ногтей', 'nail varnish'],
      ['zahaczyć *paznokciem*', 'зацепить ногтем', 'to catch with your nail'],
      ['brud za *paznokciami*', 'грязь под ногтями', 'dirt under your nails'],
    ],
    [
      [
        'Po pracy w ogródku mam ziemię pod *paznokciami* jeszcze przez dwa dni.',
        'После работы в саду у меня ещё два дня земля под ногтями.',
        'After gardening I have soil under my nails for another two days.',
      ],
      [
        'Nożyczki do *paznokci* znowu ktoś wziął do cięcia kabli.',
        'Ножницами для ногтей опять кто-то резал провода.',
        'Somebody has borrowed the nail scissors to cut cables again.',
      ],
      [
        'Bociana przed koncertem maluje *paznokcie* na czerwono i nikomu nie podaje ręki.',
        'Перед концертом Бочана красит ногти в красный и никому не подаёт руки.',
        'Before a concert Bociana paints her nails red and won’t shake anyone’s hand.',
      ],
    ],
    [
      ['obciąć *paznokcie*', 'подстричь ногти', 'to cut your nails'],
      ['obgryzać *paznokcie*', 'грызть ногти', 'to bite your nails'],
      ['pomalować *paznokcie*', 'накрасить ногти', 'to paint your nails'],
    ],
    [
      'По норме złamałam paznokieć, но в разговоре чаще говорят как о живом: złamałam paznokcia.',
      'The textbook says złamałam paznokieć, but in speech a nail is usually treated like a living thing: złamałam paznokcia.',
    ]
  ),
  kręgosłup: page(
    [
      'Rząd kości przez całe plecy, dzięki któremu człowiek stoi prosto.',
      'Цепочка позвонков вдоль всей спины, благодаря которой мы держимся прямо.',
      'The row of bones down your back that lets you stand upright.',
    ],
    [
      ['zdrowy *kręgosłup*', 'здоровый позвоночник', 'a healthy spine'],
      ['ćwiczenia na *kręgosłup*', 'упражнения для спины', 'exercises for your back'],
      ['ból *kręgosłupa*', 'боль в позвоночнике', 'back pain'],
      ['problemy z *kręgosłupem*', 'проблемы с позвоночником', 'back trouble'],
      ['ulżyć *kręgosłupowi*', 'разгрузить спину', 'to give your back a rest'],
    ],
    [
      [
        'Nie dźwigaj sam tej pralki, bo szkoda *kręgosłupa*.',
        'Не таскай эту стиральную машину в одиночку, побереги спину.',
        'Don’t lift that washing machine on your own, think of your back.',
      ],
      [
        'Teodor ustawił monitor na trzech słownikach i mówi, że *kręgosłup* mu dziękuje.',
        'Теодор поставил монитор на три словаря и говорит, что позвоночник ему благодарен.',
        'Teodor has propped his monitor on three dictionaries and says his spine is grateful.',
      ],
      [
        'Pływanie jest dobre na *kręgosłup*, a basen mamy dwie ulice stąd.',
        'Плавание полезно для спины, а бассейн у нас в двух кварталах.',
        'Swimming is good for your back, and there’s a pool two streets away.',
      ],
    ],
    [
      ['*kręgosłup* moralny', 'моральный стержень', 'moral backbone'],
      ['skrzywienie *kręgosłupa*', 'искривление позвоночника', 'a curved spine'],
    ]
  ),
  żołądek: page(
    [
      'Miejsce w brzuchu, do którego trafia jedzenie i gdzie zaczyna się trawienie.',
      'Орган в животе, куда попадает еда. Живот целиком по-польски – brzuch.',
      'The organ your food goes into. The belly as a whole is brzuch.',
    ],
    [
      ['pusty *żołądek*', 'пустой желудок', 'an empty stomach'],
      ['ciężko mi na *żołądku*', 'у меня тяжесть в желудке', 'my stomach feels heavy'],
      ['lek na *żołądek*', 'лекарство для желудка', 'something for your stomach'],
      ['gulasz z *żołądków*', 'рагу из куриных желудков', 'chicken gizzard stew'],
      ['kłopoty z *żołądkiem*', 'проблемы с желудком', 'stomach trouble'],
    ],
    [
      [
        'Te tabletki bierze się na pusty *żołądek*, pół godziny przed jedzeniem.',
        'Эти таблетки принимают натощак, за полчаса до еды.',
        'You take these pills on an empty stomach, half an hour before food.',
      ],
      [
        'Po trzech porcjach pierogów coś mi leży na *żołądku*, chyba czwarta.',
        'После трёх порций вареников что-то лежит тяжестью в желудке, наверное, четвёртая.',
        'After three helpings of pierogi something is lying heavy on my stomach, probably the fourth.',
      ],
      [
        'Burczy mi w brzuchu, bo *żołądek* przypomina, że minęła druga.',
        'У меня урчит в животе: желудок напоминает, что уже третий час.',
        'My tummy’s rumbling: my stomach is reminding me it’s gone two.',
      ],
    ],
    [
      ['na pusty *żołądek*', 'натощак', 'on an empty stomach'],
      ['mieć mocny *żołądek*', 'иметь крепкий желудок', 'to have a strong stomach'],
    ],
    [
      'Не путать с żołądź – это жёлудь. А «живот болит» говорят boli mnie brzuch.',
      'Żołądź, which looks similar, is an acorn. For a tummy ache say boli mnie brzuch.',
    ]
  ),
  mózg: page(
    [
      'To, czym człowiek myśli i pamięta. Siedzi w głowie.',
      'То, чем мы думаем и запоминаем. А о человеке так говорят, когда он придумывает всё за остальных.',
      'What you think and remember with. It’s also the person who does the planning for everyone.',
    ],
    [
      ['ludzki *mózg*', 'человеческий мозг', 'the human brain'],
      ['praca *mózgu*', 'работа мозга', 'how the brain works'],
      ['ryby są dobre dla *mózgu*', 'рыба полезна для мозга', 'fish is good for your brain'],
      ['zagadka dla tęgich *mózgów*', 'загадка для светлых голов', 'a puzzle for great brains'],
      ['ruszyć *mózgiem*', 'пораскинуть мозгами', 'to use your brain'],
    ],
    [
      [
        'Sen jest potrzebny, żeby *mózg* poukładał to, czego się nauczył.',
        'Сон нужен, чтобы мозг разложил по полочкам всё, что выучил.',
        'You need sleep so your brain can sort out what it has learned.',
      ],
      [
        'Teodor to *mózg* całej przeprowadzki: ma listę pudeł i plan, co gdzie ma stać.',
        'Теодор – мозг всего переезда: у него есть список коробок и план, где что будет стоять.',
        'Teodor is the brains behind the move: he has a list of boxes and a plan of where everything goes.',
      ],
      [
        'Po angielsku rozmawiałem godzinę i teraz *mózg* mi paruje.',
        'Я час разговаривал по-английски, и теперь у меня мозги кипят.',
        'I talked English for an hour and now my brain is steaming.',
      ],
    ],
    [
      ['burza *mózgów*', 'мозговой штурм', 'a brainstorm'],
      ['wysilić *mózg*', 'напрячь мозги', 'to rack your brain'],
    ]
  ),
  kość: page(
    [
      'Twarda część w środku ciała. Wszystkie kości razem tworzą szkielet.',
      'Твёрдая часть внутри тела. Вместе они образуют скелет.',
      'A hard part inside your body. Together they make the skeleton.',
    ],
    [
      ['złamana *kość*', 'сломанная кость', 'a broken bone'],
      [
        'nie dawaj psu *kości* z kurczaka',
        'не давай собаке куриные кости',
        'don’t give the dog chicken bones',
      ],
      ['pies biega z *kością*', 'пёс бегает с костью', 'the dog runs about with a bone'],
      ['zupa na *kościach*', 'суп на костях', 'a soup made on bones'],
      ['grać w *kości*', 'играть в кости', 'to play dice'],
    ],
    [
      [
        'Z tych *kości* i włoszczyzny będzie rosół na niedzielę.',
        'Из этих косточек и овощей выйдет бульон на воскресенье.',
        'These bones and some soup vegetables will make Sunday’s broth.',
      ],
      [
        'Czekałem na tramwaj pół godziny i przemarzłem do szpiku *kości*.',
        'Я полчаса ждал трамвай и промёрз до костей.',
        'I waited half an hour for the tram and got chilled to the bone.',
      ],
      [
        '*Kością* niezgody między sąsiadami stała się jedna wspólna grusza.',
        'Яблоком раздора между соседями стала одна общая груша.',
        'One shared pear tree became the bone of contention between the neighbours.',
      ],
    ],
    [
      ['*kość* niezgody', 'яблоко раздора', 'a bone of contention'],
      ['zmarznąć na *kość*', 'продрогнуть до костей', 'to be chilled to the bone'],
    ],
    [
      'Во множественном – kośćmi, а grać w kości – это играть в кости. Слоновая кость – kość słoniowa.',
      'The instrumental plural is kośćmi. Grać w kości means to play dice.',
    ]
  ),
  mięsień: page(
    [
      'To, co się napina, kiedy się ruszasz albo coś podnosisz.',
      'То, что напрягается, когда двигаешься или что-то поднимаешь.',
      'What tightens when you move or lift something.',
    ],
    [
      ['naciągnięty *mięsień*', 'потянутая мышца', 'a pulled muscle'],
      ['ból *mięśni*', 'боль в мышцах', 'muscle pain'],
      ['ćwiczenia na *mięśnie* brzucha', 'упражнения на пресс', 'stomach muscle exercises'],
      ['praca nad *mięśniami*', 'работа над мышцами', 'working on your muscles'],
      ['maść na ból w *mięśniu*', 'мазь от боли в мышце', 'ointment for a sore muscle'],
    ],
    [
      [
        'Przed biegiem trzeba rozgrzać *mięśnie*, nawet jeśli biegniesz tylko na autobus.',
        'Перед бегом нужно разогреть мышцы, даже если бежишь за автобусом.',
        'Warm your muscles up before running, even if it’s only for the bus.',
      ],
      [
        'Po przenoszeniu kartonów bolały mnie *mięśnie*, o których istnieniu nie wiedziałem.',
        'После перетаскивания коробок у меня болели мышцы, о которых я и не знал.',
        'After carrying boxes I ached in muscles I didn’t know I had.',
      ],
      [
        'Fizjoterapeutka mówi, że ten *mięsień* jest spięty od siedzenia.',
        'Физиотерапевт говорит, что эта мышца зажата от сидения.',
        'The physiotherapist says this muscle is tight from sitting.',
      ],
    ],
    [
      ['rozluźnić *mięśnie*', 'расслабить мышцы', 'to relax your muscles'],
      ['naciągnąć *mięsień*', 'потянуть мышцу', 'to pull a muscle'],
    ],
    [
      'Русская «мышца» женского рода, а mięsień – мужского: ten mięsień, jeden mięsień.',
      'Mięsień is masculine: ten mięsień, mój mięsień.',
    ]
  ),
  skóra: page(
    [
      'To, czym człowiek jest pokryty z zewnątrz. Także materiał na buty i kurtki.',
      'Наружный покров тела. И материал, из которого шьют обувь и куртки.',
      'The outer covering of your body. Also what shoes and jackets are made of.',
    ],
    [
      ['sucha *skóra*', 'сухая кожа', 'dry skin'],
      ['krem do *skóry* wrażliwej', 'крем для чувствительной кожи', 'cream for sensitive skin'],
      ['dbać o *skórę*', 'ухаживать за кожей', 'to look after your skin'],
      ['kurtka ze *skóry*', 'кожаная куртка', 'a leather jacket'],
      ['plamy na *skórze*', 'пятна на коже', 'marks on the skin'],
    ],
    [
      [
        'Zimą od kaloryferów mam suchą *skórę* na dłoniach.',
        'Зимой от батарей у меня сохнет кожа на руках.',
        'In winter the radiators leave the skin on my hands dry.',
      ],
      [
        'Ta torba jest z prawdziwej *skóry*, dlatego kosztuje tyle co rower.',
        'Эта сумка из натуральной кожи, поэтому стоит как велосипед.',
        'This bag is real leather, which is why it costs as much as a bicycle.',
      ],
      [
        'Karolina usłyszała, że *skóra* lubi wodę, i od rana pije szklankę za szklanką.',
        'Каролина услышала, что кожа любит воду, и с утра пьёт стакан за стаканом.',
        'Karolina heard that skin loves water and has been drinking glass after glass since morning.',
      ],
    ],
    [
      ['sama *skóra* i kości', 'кожа да кости', 'nothing but skin and bone'],
      ['ze *skóry* naturalnej', 'из натуральной кожи', 'made of real leather'],
    ]
  ),
  gardło: page(
    [
      'Droga z ust w dół, przez którą się połyka i z której wychodzi głos.',
      'Проход от рта вниз: через него глотают, а из него идёт голос.',
      'The passage down from your mouth: you swallow through it and your voice comes out of it.',
    ],
    [
      ['ból *gardła*', 'боль в горле', 'a sore throat'],
      [
        'z chorym *gardłem* nie śpiewaj',
        'с больным горлом не пой',
        'don’t sing with a sore throat',
      ],
      ['drapie mnie w *gardle*', 'у меня першит в горле', 'my throat is scratchy'],
      [
        'kurtka zapięta pod samo *gardło*',
        'куртка, застёгнутая под самое горло',
        'a jacket zipped right up to the chin',
      ],
      ['śpiewać na całe *gardło*', 'петь во всё горло', 'to sing at the top of your voice'],
    ],
    [
      [
        'Od rana drapie mnie w *gardle*, więc piję herbatę z miodem.',
        'С утра першит в горле, так что пью чай с мёдом.',
        'My throat has been scratchy since morning, so I’m drinking tea with honey.',
      ],
      [
        'Proszę szeroko otworzyć usta, zajrzę panu do *gardła*.',
        'Откройте рот пошире, я посмотрю горло.',
        'Open wide, please, I’ll have a look at your throat.',
      ],
      [
        'Kibice krzyczeli na całe *gardło*, a w poniedziałek w biurze panowała cisza.',
        'Болельщики орали во всё горло, а в понедельник в офисе стояла тишина.',
        'The fans yelled their heads off, and on Monday the office was silent.',
      ],
    ],
    [
      ['płukać *gardło*', 'полоскать горло', 'to gargle'],
      ['wąskie *gardło*', 'узкое место', 'a bottleneck'],
    ]
  ),
  policzek: page(
    [
      'Miękka część twarzy z boku, między nosem a uchem.',
      'Мягкая часть лица сбоку, между носом и ухом.',
      'The soft side of your face, between your nose and your ear.',
    ],
    [
      ['lewy *policzek*', 'левая щека', 'the left cheek'],
      ['buziak w *policzek*', 'поцелуй в щёку', 'a kiss on the cheek'],
      ['rumieńce na *policzkach*', 'румянец на щеках', 'rosy cheeks'],
      ['łza na *policzku*', 'слеза на щеке', 'a tear on your cheek'],
      ['nadmuchać *policzki*', 'надуть щёки', 'to puff out your cheeks'],
    ],
    [
      [
        'Na mrozie dzieci miały *policzki* czerwone jak jabłka.',
        'На морозе у детей щёки были красные, как яблоки.',
        'Out in the frost the children’s cheeks were as red as apples.',
      ],
      [
        'Po wizycie u dentysty nie czuję prawego *policzka* i piję kawę przez słomkę.',
        'После стоматолога я не чувствую правую щёку и пью кофе через трубочку.',
        'After the dentist I can’t feel my right cheek and I’m drinking coffee through a straw.',
      ],
      [
        'Ten fotel zostawia mi na *policzku* wzorek, więc wszyscy wiedzą, że spałem.',
        'Это кресло оставляет у меня на щеке узор, так что все знают, что я спал.',
        'This armchair leaves a pattern on my cheek, so everyone knows I’ve been asleep.',
      ],
    ],
    [
      ['całować w *policzek*', 'целовать в щёку', 'to kiss on the cheek'],
      ['nadstawić drugi *policzek*', 'подставить другую щёку', 'to turn the other cheek'],
    ],
    [
      'Wymierzyć komuś policzek – это дать пощёчину, а не показать щёку.',
      'Policzek is also a slap: wymierzyć komuś policzek.',
    ]
  ),
  czoło: page(
    [
      'Górna część twarzy, od brwi do włosów. Czoło pochodu to jego przód.',
      'Часть лица от бровей до волос. А ещё так называют голову колонны.',
      'The part of your face from your eyebrows to your hair. Also the front of a procession.',
    ],
    [
      ['wysokie *czoło*', 'высокий лоб', 'a high forehead'],
      ['zmarszczyć *czoło*', 'наморщить лоб', 'to frown'],
      ['pot na *czole*', 'пот на лбу', 'sweat on your forehead'],
      ['puknąć się w *czoło*', 'постучать себя по лбу', 'to tap your forehead'],
      ['stawić *czoła* problemom', 'справиться с трудностями', 'to face up to problems'],
      [
        'uderzyć *czołem* o szafkę',
        'удариться лбом о шкафчик',
        'to bang your forehead on a cupboard',
      ],
    ],
    [
      [
        'Kiedy usłyszał cenę naprawy, puknął się w *czoło* i pojechał rowerem.',
        'Услышав цену ремонта, он покрутил пальцем у виска и поехал на велосипеде.',
        'When he heard the price of the repair, he tapped his forehead and took his bike.',
      ],
      [
        'Po biegu otarła pot z *czoła* i zapytała o wynik.',
        'После забега она вытерла пот со лба и спросила про результат.',
        'After the run she wiped the sweat from her forehead and asked for her time.',
      ],
      [
        'Grzywka zasłania mu pół *czoła* i jedno oko, pora iść do fryzjera.',
        'Чёлка закрывает ему пол-лба и один глаз, пора к парикмахеру.',
        'His fringe covers half his forehead and one eye, so it’s time for a haircut.',
      ],
    ],
    [
      ['zmarszczyć *czoło*', 'наморщить лоб', 'to knit your brow'],
      ['*czoło* pochodu', 'голова колонны', 'the head of a procession'],
    ],
    [
      'Puknij się w czoło! – это «ты в своём уме?». Приветствие Czołem! – бодрое «здорово!».',
      'Puknij się w czoło! means “are you mad?”, and Czołem! is a hearty hello.',
    ]
  ),
  szyja: page(
    [
      'To, co łączy głowę z resztą ciała. Nosi się na niej szalik albo naszyjnik.',
      'То, что соединяет голову с туловищем. На ней носят шарф или цепочку.',
      'What joins your head to your body. You wear a scarf or a necklace round it.',
    ],
    [
      ['długa *szyja*', 'длинная шея', 'a long neck'],
      ['łańcuszek na *szyi*', 'цепочка на шее', 'a chain round your neck'],
      ['wyciągać *szyję*', 'вытягивать шею', 'to crane your neck'],
      ['apaszka zawiązana pod *szyją*', 'платочек на шее', 'a little scarf at your throat'],
      [
        'rzucić się komuś na *szyję*',
        'броситься кому-то на шею',
        'to fling your arms round somebody',
      ],
    ],
    [
      [
        'Kiedy siostra wyszła z hali przylotów, rzuciłam się jej na *szyję*.',
        'Когда сестра вышла из зоны прилёта, я бросилась ей на шею.',
        'When my sister came through arrivals, I flung my arms round her neck.',
      ],
      [
        'Przez niewygodną poduszkę boli mnie *szyja* i patrzę tylko w lewo.',
        'Из-за неудобной подушки у меня болит шея, и я смотрю только влево.',
        'A bad pillow has given me a sore neck, and I can only look left.',
      ],
      [
        'Żyrafa ma najdłuższą *szyję*, ale szalika nie nosi.',
        'У жирафа самая длинная шея, а шарфа он не носит.',
        'A giraffe has the longest neck, yet it doesn’t wear a scarf.',
      ],
    ],
    [
      ['po *szyję*', 'по шею', 'up to your neck'],
      ['na łeb, na *szyję*', 'сломя голову', 'headlong'],
    ],
    [
      'Na łeb, na szyję значит «сломя голову»: biec na łeb, na szyję. Заднюю часть шеи называют kark.',
      'Na łeb, na szyję means headlong. The back of the neck is kark.',
    ]
  ),
  dłoń: page(
    [
      'Ręka od nadgarstka po końce palców. Ręka to całość, razem z ramieniem.',
      'Часть руки от запястья до кончиков пальцев. А ręka – это вся рука целиком.',
      'Your hand, from the wrist to the fingertips. Ręka can mean the whole arm.',
    ],
    [
      ['ciepła *dłoń*', 'тёплая ладонь', 'a warm hand'],
      ['uścisk *dłoni*', 'рукопожатие', 'a handshake'],
      ['trzymać coś w *dłoni*', 'держать что-то в руке', 'to hold something in your hand'],
      ['zasłonić usta *dłonią*', 'прикрыть рот ладонью', 'to cover your mouth with your hand'],
      ['ogrzać *dłonie*', 'согреть руки', 'to warm your hands'],
    ],
    [
      [
        'Na przystanku chuchałam w *dłonie*, bo rękawiczki zostały w domu.',
        'На остановке я дышала на руки, потому что перчатки остались дома.',
        'At the stop I blew on my hands because I’d left my gloves at home.',
      ],
      [
        'Nowy szef ma mocny uścisk *dłoni* i słabą pamięć do imion.',
        'У нового начальника крепкое рукопожатие и слабая память на имена.',
        'The new boss has a firm handshake and a poor memory for names.',
      ],
      [
        'Pod tym krzakiem rosną grzyby wielkości *dłoni*, ale wolę ich nie ruszać.',
        'Под этим кустом растут грибы с ладонь, но лучше их не трогать.',
        'Mushrooms the size of your hand grow under that bush, but I’d rather leave them alone.',
      ],
    ],
    [
      ['uścisnąć *dłoń*', 'пожать руку', 'to shake hands'],
      ['widać jak na *dłoni*', 'видно как на ладони', 'plain to see'],
    ],
    [
      'Dłoń – это не только ладонь, но и вся кисть: trzymać w dłoni – держать в руке. Пожать руку – uścisnąć dłoń, протянуть – podać rękę.',
      'Dłoń is the whole hand, not only the palm, and ręka can be the whole arm. To shake hands is uścisnąć dłoń.',
    ]
  ),
  oddech: page(
    [
      'Powietrze, które wciągasz i wypuszczasz. Mówi się też o krótkiej przerwie od pracy.',
      'Воздух, который вдыхаешь и выдыхаешь. Так говорят и о передышке от дел.',
      'The air you take in and let out. It also means a short break from work.',
    ],
    [
      ['głęboki *oddech*', 'глубокий вдох', 'a deep breath'],
      ['wstrzymać *oddech*', 'задержать дыхание', 'to hold your breath'],
      ['brakuje mi *oddechu*', 'мне не хватает дыхания', 'I’m out of breath'],
      ['praca z *oddechem*', 'упражнения на дыхание', 'breathing exercises'],
      ['kilka spokojnych *oddechów*', 'несколько спокойных вдохов', 'a few calm breaths'],
    ],
    [
      [
        'Zanim odpiszesz na tego maila, zrób trzy spokojne *oddechy*.',
        'Прежде чем отвечать на это письмо, сделай три спокойных вдоха.',
        'Before you answer that email, take three slow breaths.',
      ],
      [
        'Cała sala wstrzymała *oddech*, gdy Bociana sięgała po najwyższy dźwięk.',
        'Весь зал затаил дыхание, когда Бочана брала самую высокую ноту.',
        'The whole hall held its breath as Bociana reached for the top note.',
      ],
      [
        'Weekend nad jeziorem to był dla mnie *oddech* po ciężkim miesiącu.',
        'Выходные на озере стали для меня передышкой после тяжёлого месяца.',
        'A weekend by the lake gave me a breather after a hard month.',
      ],
    ],
    [
      ['wstrzymać *oddech*', 'затаить дыхание', 'to hold your breath'],
      ['złapać *oddech*', 'перевести дух', 'to catch your breath'],
    ]
  ),
  oddychać: page(
    [
      'Wciągać powietrze i je wypuszczać. Robisz to cały czas, także we śnie.',
      'Вдыхать и выдыхать воздух. Это происходит постоянно, даже во сне.',
      'To take air in and let it out. You do it all the time, even asleep.',
    ],
    [
      ['*oddychaj* spokojnie', 'дыши спокойно', 'breathe slowly'],
      ['*oddycham* świeżym powietrzem', 'я дышу свежим воздухом', 'I’m breathing fresh air'],
      ['proszę nie *oddychać*', 'не дышите', 'hold your breath, please'],
      ['ryby *oddychają* skrzelami', 'рыбы дышат жабрами', 'fish breathe through gills'],
      ['ledwo *oddychał*', 'он еле дышал', 'he could barely breathe'],
    ],
    [
      [
        'Proszę głęboko *oddychać*, a teraz na chwilę przestać.',
        'Дышите глубже, а теперь ненадолго задержите дыхание.',
        'Breathe deeply, and now stop for a moment.',
      ],
      [
        'Ta koszulka jest z bawełny, więc skóra w niej *oddycha*.',
        'Эта футболка из хлопка, так что кожа в ней дышит.',
        'This T-shirt is cotton, so your skin can breathe in it.',
      ],
      [
        'Zdałem ostatni egzamin i wreszcie *oddycham* swobodnie.',
        'Я сдал последний экзамен и наконец дышу свободно.',
        'I’ve passed my last exam and I can finally breathe easy.',
      ],
    ],
    [
      ['głęboko *oddychać*', 'глубоко дышать', 'to breathe deeply'],
      ['*oddychać* przez nos', 'дышать носом', 'to breathe through your nose'],
    ],
    [
      '«Дышать носом» – oddychać przez nos. А «вздохнуть с облегчением» – odetchnąć z ulgą.',
      'Through your nose is przez nos. To breathe a sigh of relief is odetchnąć z ulgą.',
    ]
  ),
  ziewać: page(
    [
      'Szeroko otwierać usta i nabierać powietrza, bo chce ci się spać albo się nudzisz.',
      'Широко открывать рот и вдыхать, когда хочется спать или скучно.',
      'To open your mouth wide and take in air because you’re sleepy or bored.',
    ],
    [
      ['*ziewam* od rana', 'я зеваю с самого утра', 'I’ve been yawning all morning'],
      ['nie *ziewaj* tak', 'не зевай так', 'stop yawning like that'],
      ['ktoś *ziewnął*', 'кто-то зевнул', 'somebody yawned'],
      ['oboje *ziewali*', 'они оба зевали', 'they were both yawning'],
      [
        'zasłoń usta, jak *ziewasz*',
        'прикрывай рот, когда зеваешь',
        'cover your mouth when you yawn',
      ],
    ],
    [
      [
        'Kiedy ktoś *ziewa* w tramwaju, zaraz ziewa pół wagonu.',
        'Стоит кому-то зевнуть в трамвае, как зевает уже полвагона.',
        'When one person yawns on a tram, half the carriage follows.',
      ],
      [
        'Starałam się nie *ziewać* na zebraniu i prawie mi się udało.',
        'Я старалась не зевать на собрании, и у меня почти получилось.',
        'I tried not to yawn in the meeting and very nearly managed it.',
      ],
      [
        'Profesor *ziewnął* w połowie własnego wykładu i szybko go skończył.',
        'Профессор зевнул посреди собственной лекции и быстро её закончил.',
        'The professor yawned halfway through his own lecture and soon wrapped it up.',
      ],
    ],
    [
      ['*ziewać* z nudów', 'зевать от скуки', 'to yawn with boredom'],
      ['*ziewać* ze zmęczenia', 'зевать от усталости', 'to yawn with tiredness'],
    ],
    [
      'Русское «не зевай!» (не упусти случай) по-польски nie przegap okazji, а не nie ziewaj.',
      'Ziewać is only the yawn itself. To let a chance slip by is przegapić okazję.',
    ]
  ),
  'drapać się': page(
    [
      'Trzeć skórę paznokciami, bo swędzi.',
      'Тереть кожу ногтями, потому что зудит. Так же говорят о тех, кто карабкается в гору.',
      'To rub your skin with your nails because it itches.',
    ],
    [
      ['*drapię się* po głowie', 'я чешу в затылке', 'I’m scratching my head'],
      ['nie *drap się*!', 'не чешись!', 'don’t scratch!'],
      ['*podrapał się* w nos', 'он почесал нос', 'he scratched his nose'],
      [
        'całą noc *drapali się* przez komary',
        'они всю ночь чесались из-за комаров',
        'they scratched all night because of the mosquitoes',
      ],
      ['kot *się drapie*', 'кошка чешется', 'the cat is scratching itself'],
    ],
    [
      [
        'Teodor *podrapał się* po brodzie i powiedział, że to się da naprawić.',
        'Теодор почесал подбородок и сказал, что это можно починить.',
        'Teodor scratched his chin and said it could be fixed.',
      ],
      [
        'Jeśli będziesz *się drapać*, ślad zostanie na długo.',
        'Если будешь расчёсывать, след останется надолго.',
        'If you keep scratching, the mark will last a long time.',
      ],
      [
        'Po nocy w namiocie wszyscy siedzieli przy śniadaniu i *drapali się* bez słowa.',
        'После ночи в палатке все сидели за завтраком и молча чесались.',
        'After a night in the tent everyone sat at breakfast scratching in silence.',
      ],
    ],
    [
      ['*drapać się* po głowie', 'чесать в затылке', 'to scratch your head'],
      ['*drapać się* pod górę', 'карабкаться в гору', 'to clamber uphill'],
    ],
    [
      '«У меня чешется» – swędzi mnie. А drapać się – это уже действие: чесать себя.',
      'An itch is swędzi mnie; drapać się is what you then do about it.',
    ]
  ),
  'trząść się': page(
    [
      'Ruszać się szybko tam i z powrotem, na przykład z zimna albo ze strachu.',
      'Мелко и быстро дрожать, например от холода или от страха.',
      'To move quickly to and fro, for example from cold or fear.',
    ],
    [
      ['*trzęsę się* z zimna', 'меня трясёт от холода', 'I’m shivering with cold'],
      ['ręce *mi się trzęsły*', 'у меня дрожали руки', 'my hands were shaking'],
      ['szyby *się zatrzęsły*', 'стёкла задрожали', 'the window panes rattled'],
      ['nie *trząś się* tak', 'не трясись так', 'stop shaking like that'],
      ['cały dom *się trzęsie*', 'весь дом трясётся', 'the whole house is shaking'],
    ],
    [
      [
        'Kiedy przejeżdża tramwaj, filiżanki w kredensie *się trzęsą*.',
        'Когда проезжает трамвай, чашки в буфете дребезжат.',
        'When a tram goes by, the cups in the dresser rattle.',
      ],
      [
        'Przed pierwszym występem tak *się trzęsłam*, że zapomniałam zdjąć płaszcz.',
        'Перед первым выступлением меня так трясло, что я забыла снять пальто.',
        'Before my first performance I was shaking so much that I forgot to take my coat off.',
      ],
      [
        'Szarlotka *trzęsie się* nad swoją formą do babki i nikomu jej nie pożycza.',
        'Шарлотка трясётся над своей формой для кекса и никому её не даёт.',
        'Szarlotka guards her cake tin jealously and lends it to no one.',
      ],
    ],
    [
      ['*trząść się* ze strachu', 'дрожать от страха', 'to tremble with fear'],
      ['*trząść się* nad czymś', 'трястись над чем-то', 'to fuss over something'],
    ],
    [
      '«Дрожать от холода» – trząść się z zimna: причина с z и родительным, а не с od.',
      'Shaking from cold is z zimna, with z and the genitive.',
    ]
  ),
  drzemka: page(
    [
      'Krótki sen w ciągu dnia. W telefonie to też przycisk, który przesuwa budzik.',
      'Недолгий сон среди дня. А в телефоне это кнопка, которая откладывает будильник.',
      'A short sleep in the daytime. On a phone it’s also the snooze button.',
    ],
    [
      ['popołudniowa *drzemka*', 'дневной сон', 'an afternoon nap'],
      ['uciąć sobie *drzemkę*', 'вздремнуть', 'to take a nap'],
      ['po *drzemce*', 'после дневного сна', 'after a nap'],
      ['przed *drzemką*', 'перед тем как вздремнуть', 'before a nap'],
      ['pięć *drzemek* z rzędu', 'пять отложенных будильников подряд', 'five snoozes in a row'],
    ],
    [
      [
        'Dziecko po *drzemce* jest jak nowe, a rodzice niekoniecznie.',
        'Ребёнок после дневного сна как новенький, а родители не обязательно.',
        'After a nap the child is as good as new, the parents not necessarily.',
      ],
      [
        'Ustawiłam budzik na szóstą i trzy razy włączyłam *drzemkę*.',
        'Я поставила будильник на шесть и трижды его отложила.',
        'I set the alarm for six and hit snooze three times.',
      ],
      [
        'W sobotę utnę sobie *drzemkę* i nie będę odbierać telefonu.',
        'В субботу вздремну и не буду брать трубку.',
        'On Saturday I’m having a nap and not answering the phone.',
      ],
    ],
    [
      ['uciąć sobie *drzemkę*', 'вздремнуть', 'to have a nap'],
      ['włączyć *drzemkę*', 'отложить будильник', 'to hit snooze'],
    ]
  ),
  nadgarstek: page(
    [
      'Miejsce między dłonią a resztą ręki. Tu nosi się zegarek.',
      'Место, где кисть соединяется с рукой. Там носят часы и браслеты.',
      'The joint between your hand and your arm, where a watch goes.',
    ],
    [
      ['boli mnie *nadgarstek*', 'у меня болит запястье', 'my wrist hurts'],
      ['ruch *nadgarstka*', 'движение запястья', 'a flick of the wrist'],
      ['tatuaż na *nadgarstku*', 'татуировка на запястье', 'a tattoo on your wrist'],
      [
        'złapać kogoś za *nadgarstek*',
        'схватить кого-то за запястье',
        'to grab somebody by the wrist',
      ],
      [
        'rozgrzać *nadgarstki* przed treningiem',
        'размять запястья перед тренировкой',
        'to warm up your wrists before training',
      ],
    ],
    [
      [
        'Przy komputerze trzymaj *nadgarstki* prosto, to nie będą cię bolały.',
        'За компьютером держи запястья прямо, тогда они не будут болеть.',
        'Keep your wrists straight at the computer and they won’t hurt.',
      ],
      [
        'Upadłam na lodzie i mam spuchnięty *nadgarstek*, trzeba zrobić prześwietlenie.',
        'Я упала на льду, и у меня распухло запястье, надо сделать рентген.',
        'I fell on the ice and my wrist is swollen, so I need an X-ray.',
      ],
      [
        'Po festiwalu przez miesiąc nosiła na *nadgarstku* opaskę, żeby ktoś wreszcie zapytał, jak było.',
        'После фестиваля она целый месяц носила на запястье браслет, чтобы кто-нибудь наконец спросил, как всё прошло.',
        'For a month after the festival she kept the band on her wrist, hoping somebody would finally ask what it was like.',
      ],
    ],
    [
      ['skręcić *nadgarstek*', 'растянуть запястье', 'to sprain your wrist'],
      ['opaska na *nadgarstek*', 'напульсник', 'a wristband'],
    ],
    [
      'Такое же место у стопы, щиколотка, – это kostka: skręcić kostkę. На приёме у врача их лучше не путать.',
      'The ankle is kostka: skręcić kostkę is to sprain your ankle. Best not to mix the two up at the doctor’s.',
    ]
  ),
  pięta: page(
    [
      'Tył stopy. Kiedy idziesz, najpierw stajesz właśnie na niej.',
      'Задняя часть стопы. При ходьбе первой земли касается именно она.',
      'The back part of your foot, the first to touch the ground when you walk.',
    ],
    [
      ['boli mnie *pięta*', 'у меня болит пятка', 'my heel hurts'],
      ['krem do *pięt*', 'крем для пяток', 'heel cream'],
      ['obetrzeć sobie *piętę*', 'натереть пятку', 'to rub your heel sore'],
      ['dziura na *pięcie*', 'дырка на пятке', 'a hole in the heel'],
      ['stanąć na *piętach*', 'встать на пятки', 'to stand on your heels'],
    ],
    [
      [
        'Przyklej plaster na *piętę*, zanim założysz te buty.',
        'Заклей пятку пластырем, прежде чем надевать эти туфли.',
        'Put a plaster on your heel before you wear those shoes.',
      ],
      [
        'Piasek był tak gorący, że biegliśmy do wody na samych *piętach*.',
        'Песок был такой горячий, что мы бежали к воде на одних пятках.',
        'The sand was so hot that we ran to the water on our heels.',
      ],
      [
        'Konkurencja depcze nam po *piętach*, więc nowy sklep musimy otworzyć przed świętami.',
        'Конкуренты наступают нам на пятки, так что новый магазин надо открыть до праздников.',
        'The competition is hot on our heels, so we have to open the new shop before Christmas.',
      ],
    ],
    [
      ['deptać komuś po *piętach*', 'наступать кому-то на пятки', 'to be hot on somebody’s heels'],
      [
        'nie dorastać komuś do *pięt*',
        'в подмётки кому-то не годиться',
        'not to be a patch on somebody',
      ],
      ['*pięta* achillesowa', 'ахиллесова пята', 'an Achilles heel'],
    ],
    [
      'Pięta – пятка, а piąta – «пятая»: piąta rano. «С головы до пят» по-польски od stóp do głów.',
      'Don’t mix up pięta and piąta, “the fifth”: piąta rano is five in the morning.',
    ]
  ),
  warga: page(
    [
      'Jedna z dwóch części ust: górna albo dolna.',
      'Верхний или нижний край рта. Если речь о рте и губах вообще, чаще говорят usta.',
      'The upper or the lower edge of your mouth. For the mouth as a whole Poles say usta.',
    ],
    [
      ['dolna *warga*', 'нижняя губа', 'the lower lip'],
      ['przygryźć *wargę*', 'прикусить губу', 'to bite your lip'],
      ['oblizać *wargi*', 'облизать губы', 'to lick your lips'],
      ['czytać z ruchu *warg*', 'читать по губам', 'to lip-read'],
      ['ranka na *wardze*', 'ранка на губе', 'a small cut on your lip'],
    ],
    [
      [
        'Górna *warga* będzie zdrętwiała jeszcze przez dwie godziny, proszę nic nie jeść.',
        'Верхняя губа будет онемевшей ещё два часа, ничего пока не ешьте.',
        'Your upper lip will stay numb for another two hours, so please don’t eat anything.',
      ],
      [
        'Profesor porusza *wargami*, kiedy czyta, więc cały tramwaj zna już zakończenie.',
        'Профессор шевелит губами, когда читает, так что весь трамвай уже знает, чем всё кончится.',
        'The professor moves his lips when he reads, so the whole tram knows the ending by now.',
      ],
      [
        'Kiedy kłamie, drży mu dolna *warga*, dlatego tak lubimy grać z nim w pokera.',
        'Когда он врёт, у него дрожит нижняя губа, поэтому мы так любим играть с ним в покер.',
        'When he lies, his lower lip trembles, which is why we love playing poker with him.',
      ],
    ],
    [
      ['zacisnąć *wargi*', 'сжать губы', 'to press your lips together'],
      ['spierzchnięte *wargi*', 'обветренные губы', 'chapped lips'],
    ],
    [
      'Губы, которые красят или целуют, – обычно usta: pomalować usta. Usta – это и рот. А warga – одна губа: dolna warga.',
      'The lips you paint or kiss are usually usta, and so is the mouth: pomalować usta. Warga is one lip: dolna warga.',
    ]
  ),
  wątroba: page(
    [
      'Duży organ po prawej stronie brzucha. Czyści krew.',
      'Большой орган справа, под рёбрами. Он очищает кровь.',
      'A large organ on the right, under your ribs, which cleans your blood.',
    ],
    [
      ['zdrowa *wątroba*', 'здоровая печень', 'a healthy liver'],
      ['badanie *wątroby*', 'обследование печени', 'a liver check'],
      ['dbać o *wątrobę*', 'беречь печень', 'to look after your liver'],
      ['problemy z *wątrobą*', 'проблемы с печенью', 'liver trouble'],
      [
        'tran robi się z *wątroby* dorsza',
        'рыбий жир делают из печени трески',
        'cod liver oil is made from cod’s liver',
      ],
    ],
    [
      [
        'Ten lek obciąża *wątrobę*, więc nie łącz go z alkoholem.',
        'Это лекарство даёт нагрузку на печень, так что не сочетай его с алкоголем.',
        'This medicine is hard on the liver, so don’t mix it with alcohol.',
      ],
      [
        'Lekarka zleciła mi badanie krwi, żeby sprawdzić *wątrobę*.',
        'Врач направила меня на анализ крови, чтобы проверить печень.',
        'The doctor has ordered a blood test to check my liver.',
      ],
      [
        'Powiedz wreszcie, co ci leży na *wątrobie*, bo od godziny myjesz jeden talerz.',
        'Скажи наконец, что у тебя на душе, а то ты уже час моешь одну тарелку.',
        'Come on, tell me what’s bothering you. You’ve been washing the same plate for an hour.',
      ],
    ],
    [
      ['leżeć komuś na *wątrobie*', 'не давать кому-то покоя', 'to weigh on somebody’s mind'],
      ['przeszczep *wątroby*', 'пересадка печени', 'a liver transplant'],
    ],
    [
      'Польская pieczeń – это жаркое, а не печень. Печень на тарелке – wątróbka: wątróbka z cebulą.',
      'On a plate it’s wątróbka: wątróbka z cebulą. Wątroba is the organ in the body.',
    ]
  ),
  nerka: page(
    [
      'Jeden z dwóch organów, które filtrują krew. Także mała torebka na pasku.',
      'Один из двух органов, которые фильтруют кровь. А ещё небольшая сумка на поясе.',
      'One of the two organs that filter your blood. Also a small bag worn on a belt.',
    ],
    [
      ['zdrowa *nerka*', 'здоровая почка', 'a healthy kidney'],
      ['kamienie w *nerkach*', 'камни в почках', 'kidney stones'],
      ['przeszczep *nerki*', 'пересадка почки', 'a kidney transplant'],
      ['telefon noszę w *nerce*', 'телефон ношу в сумке на поясе', 'I keep my phone in a bum bag'],
      [
        'przewiesić *nerkę* przez ramię',
        'повесить бананку через плечо',
        'to sling a bum bag over your shoulder',
      ],
    ],
    [
      [
        'Jeśli bolą cię *nerki*, idź do lekarza, a nie na forum internetowe.',
        'Если болят почки, иди к врачу, а не на форум в интернете.',
        'If your kidneys hurt, go to a doctor, not to an internet forum.',
      ],
      [
        'Na targu trzymaj portfel w *nerce*, a nie w tylnej kieszeni.',
        'На рынке держи кошелёк в сумке на поясе, а не в заднем кармане.',
        'At the market keep your wallet in a bum bag, not in your back pocket.',
      ],
      [
        'Teodor ma w *nerce* plaster, latarkę i listę rzeczy, które ma w nerce.',
        'У Теодора в бананке пластырь, фонарик и список вещей, которые лежат в бананке.',
        'In his bum bag Teodor keeps a plaster, a torch and a list of the things in his bum bag.',
      ],
    ],
    [
      ['zapalenie *nerek*', 'воспаление почек', 'a kidney infection'],
      ['dawca *nerki*', 'донор почки', 'a kidney donor'],
    ],
    [
      'Почка на ветке – pąk, а не nerka. Зато orzechy nerkowca – это кешью: по форме они и правда как почки.',
      'The bag got its name from its shape, and so did the cashew nut: orzech nerkowca.',
    ]
  ),
  klęczeć: page(
    [
      'Opierać się na kolanach, na przykład przy myciu podłogi albo w kościele.',
      'Опираться на колени: например, когда моют пол или молятся.',
      'To be down on your knees, for example to scrub a floor or to pray.',
    ],
    [
      ['*klęczę* na podłodze', 'стою на коленях на полу', 'I’m kneeling on the floor'],
      [
        '*klęczała* przy łóżku dziecka',
        'она стояла на коленях у кровати ребёнка',
        'she was kneeling by the child’s bed',
      ],
      ['*uklęknąć* przed ołtarzem', 'встать на колени перед алтарём', 'to kneel before the altar'],
      [
        '*uklęknij* i zajrzyj pod łóżko',
        'встань на колени и загляни под кровать',
        'kneel down and look under the bed',
      ],
      ['*uklęknął* na jedno kolano', 'он опустился на одно колено', 'he went down on one knee'],
    ],
    [
      [
        'Weź poduszkę pod kolana, jeśli chcesz *klęczeć* na tych kafelkach.',
        'Подложи под колени подушку, если собираешься стоять на коленях на этой плитке.',
        'Put a cushion under your knees if you’re going to kneel on these tiles.',
      ],
      [
        '*Uklęknął* przed nią na środku dworca, a ona myślała, że wiąże sznurowadło.',
        'Он встал перед ней на колено посреди вокзала, а она решила, что он завязывает шнурок.',
        'He went down on one knee in the middle of the station, and she thought he was tying his shoelace.',
      ],
      [
        'W kościele jedni *klęczeli*, inni stali, ale wszyscy milczeli.',
        'В костёле одни стояли на коленях, другие просто стояли, но все молчали.',
        'In the church some people were kneeling and others standing, but everyone was silent.',
      ],
    ],
    [
      ['*uklęknąć* do modlitwy', 'встать на колени для молитвы', 'to kneel down to pray'],
      ['*klęczeć* przy grządce', 'стоять на коленях у грядки', 'to kneel by a vegetable bed'],
    ],
    [
      'Klęczeć – на коленях, kucać – на корточках. Оба прошедших времени верны: uklęknął и ukląkł, uklęknęła и uklękła.',
      'Klęczeć is on your knees, kucać is squatting. Both past forms are correct: uklęknął or ukląkł, uklęknęła or uklękła.',
    ]
  ),
  kucać: page(
    [
      'Siedzieć nisko na zgiętych nogach, bez krzesła. Kolana nie dotykają ziemi.',
      'Сидеть низко на согнутых ногах, без стула. Колени не касаются земли.',
      'To sit low on bent legs without a chair. Your knees don’t touch the ground.',
    ],
    [
      ['*kucać* za krzakiem', 'сидеть на корточках за кустом', 'to crouch behind a bush'],
      ['*kucnij*, bo cię widać', 'пригнись, тебя видно', 'get down, they can see you'],
      [
        '*kucnęła* obok dziecka',
        'она присела рядом с ребёнком',
        'she crouched down next to the child',
      ],
      ['nie *kucaj* tak długo', 'не сиди так долго на корточках', 'don’t squat for so long'],
      [
        '*kucnę* i zajrzę pod szafę',
        'я присяду и загляну под шкаф',
        'I’ll crouch down and look under the wardrobe',
      ],
    ],
    [
      [
        'Wysocy stają z tyłu, niscy *kucają* z przodu i robimy zdjęcie.',
        'Высокие встают сзади, невысокие присаживаются впереди, и фотографируемся.',
        'Tall people stand at the back, short ones squat in front, and we take the photo.',
      ],
      [
        '*Kucnął*, żeby pogłaskać psa, i wtedy pękły mu spodnie.',
        'Он присел погладить собаку, и тут у него лопнули брюки.',
        'He squatted down to pat the dog, and that was when his trousers split.',
      ],
      [
        'Kiedy mówisz do małego dziecka, *kucnij*, żeby widziało twoją twarz.',
        'Когда говоришь с маленьким ребёнком, присядь, чтобы он видел твоё лицо.',
        'When you talk to a small child, crouch down so that they can see your face.',
      ],
    ],
    [
      ['*kucnąć* przy wózku', 'присесть на корточки у коляски', 'to crouch by the pram'],
      ['*kucać* w kącie', 'сидеть на корточках в углу', 'to crouch in the corner'],
    ],
    [
      'Kucnąć – присесть на корточки. А «присесть на минутку» на стул – usiąść na chwilę.',
      'Kucać is on your feet with your knees bent. Once your knees are on the floor, it’s klęczeć.',
    ]
  ),
  połykać: page(
    [
      'Przesuwać jedzenie, tabletkę albo ślinę z ust do gardła i dalej.',
      'Отправлять еду, таблетку или слюну изо рта в горло и дальше.',
      'To send food, a pill or saliva down your throat.',
    ],
    [
      ['boli mnie, kiedy *połykam*', 'мне больно глотать', 'it hurts when I swallow'],
      ['*połknąć* tabletkę', 'проглотить таблетку', 'to swallow a pill'],
      ['nie *połykaj* pestek', 'не глотай косточки', 'don’t swallow the stones'],
      ['ryba *połknęła* haczyk', 'рыба проглотила крючок', 'the fish swallowed the hook'],
      [
        'ona *połyka* książki jedną po drugiej',
        'она глотает книги одну за другой',
        'she devours one book after another',
      ],
    ],
    [
      [
        'Dziecko *połknęło* guzik, więc od razu pojechaliśmy do szpitala.',
        'Ребёнок проглотил пуговицу, и мы сразу поехали в больницу.',
        'The child swallowed a button, so we went straight to the hospital.',
      ],
      [
        'Nie *połykaj* końcówek, bo po polsku to one mówią, kto komu co zrobił.',
        'Не глотай окончания: в польском именно они говорят, кто кому что сделал.',
        'Don’t swallow the endings: in Polish they’re what tells you who did what to whom.',
      ],
      [
        'Siedział na zebraniu tak sztywno, jakby kij *połknął*.',
        'Он сидел на собрании, будто аршин проглотил.',
        'He sat through the meeting as stiffly as if he’d swallowed a poker.',
      ],
    ],
    [
      ['*połknąć* haczyk', 'попасться на удочку', 'to take the bait'],
      ['*połykać* łzy', 'глотать слёзы', 'to choke back your tears'],
    ],
    [
      'В прошедшем времени ą – только в мужском роде единственного числа: połknąłem, połknął. Дальше ę: połknęła, połknęli. Так же krzyknął, но krzyknęła.',
      'In the past tense ą is only for the masculine singular: połknąłem, połknął. Everywhere else it’s ę: połknęła, połknęli. In the same way: krzyknął, but krzyknęła.',
    ]
  ),
  żuć: page(
    [
      'Długo pracować zębami nad jedzeniem. Gumę żujesz, ale jej nie połykasz.',
      'Долго работать зубами, прежде чем проглотить. Жвачку, правда, не глотают вовсе.',
      'To keep working on something with your teeth. Gum is the one thing you never swallow.',
    ],
    [
      ['*żuć* gumę', 'жевать жвачку', 'to chew gum'],
      ['*żuję* powoli', 'я жую медленно', 'I chew slowly'],
      ['koń *żuje* siano', 'лошадь жуёт сено', 'the horse is chewing hay'],
      ['nie *żuj* z otwartymi ustami', 'не жуй с открытым ртом', 'don’t chew with your mouth open'],
      [
        '*żuł* ołówek i myślał',
        'он жевал карандаш и думал',
        'he was chewing his pencil and thinking',
      ],
    ],
    [
      [
        'Na rozmowie o pracę nie *żuj* gumy, nawet miętowej.',
        'На собеседовании не жуй жвачку, даже мятную.',
        'Don’t chew gum at a job interview, not even mint.',
      ],
      [
        'Mięso było tak twarde, że *żuliśmy* je aż do deseru.',
        'Мясо было такое жёсткое, что мы жевали его до самого десерта.',
        'The meat was so tough that we were still chewing it when dessert came.',
      ],
      [
        'Po wizycie u dentysty przez kilka godzin *żuj* tylko po drugiej stronie.',
        'После стоматолога несколько часов жуй только на другой стороне.',
        'After the dentist, chew only on the other side for a few hours.',
      ],
    ],
    [
      ['długo *żuć* każdy kęs', 'тщательно пережёвывать каждый кусок', 'to chew every bite well'],
      ['*żuć* tytoń', 'жевать табак', 'to chew tobacco'],
    ],
    [
      'Одна буква меняет всё: żuję – жую, а żyję – живу. Жвачка – guma do żucia, в разговоре просто guma.',
      'One letter changes everything: żuję is “I’m chewing”, żyję is “I’m alive”. Chewing gum is guma do żucia, or just guma.',
    ]
  ),
  'czesać się': page(
    [
      'Układać sobie włosy grzebieniem albo szczotką.',
      'Приводить свои волосы в порядок расчёской или щёткой.',
      'To make your hair tidy with a comb or a brush.',
    ],
    [
      [
        '*czeszę się* przed lustrem',
        'я причёсываюсь перед зеркалом',
        'I do my hair in front of the mirror',
      ],
      ['muszę *się uczesać*', 'мне надо причесаться', 'I need to comb my hair'],
      ['*uczesz się*, wychodzimy!', 'причешись, мы выходим!', 'comb your hair, we’re leaving!'],
      ['ładnie *się uczesała*', 'она красиво причесалась', 'she’s done her hair nicely'],
      [
        'babcia *czesała się* w kok',
        'бабушка убирала волосы в пучок',
        'Grandma wore her hair in a bun',
      ],
    ],
    [
      [
        '*Uczesz się* do zdjęcia, bo z tym dowodem będziesz chodzić dziesięć lat.',
        'Причешись перед фото, ведь с этим удостоверением ходить десять лет.',
        'Comb your hair for the photo, because you’ll be carrying this ID around for ten years.',
      ],
      [
        'Dzejson *czesze się* dłużej niż wszystkie jego klientki razem.',
        'Джейсон причёсывается дольше, чем все его клиентки вместе.',
        'Dzejson takes longer over his hair than all his clients put together.',
      ],
      [
        'Daj mi dwie minuty, tylko *się uczeszę* i możemy iść.',
        'Дай мне две минуты, только причешусь, и можем идти.',
        'Give me two minutes. I’ll just comb my hair and we can go.',
      ],
    ],
    [
      [
        '*czesać się* z przedziałkiem',
        'носить причёску с пробором',
        'to wear your hair with a parting',
      ],
      [
        '*czesać się* u fryzjera',
        'делать причёску в парикмахерской',
        'to have your hair done at the hairdresser’s',
      ],
    ],
    [
      'Чесаться – это drapać się, а «у меня чешется нос» – swędzi mnie nos. Czesać się – только про причёску.',
      'With się it’s your own hair. Somebody else’s goes without się, in the accusative: czesać córkę, czesać lalkę.',
    ]
  ),
  drzemać: page(
    [
      'Spać lekko i krótko, często na siedząco.',
      'Спать недолго и неглубоко, часто сидя.',
      'To sleep lightly for a short while, often in a chair.',
    ],
    [
      ['*drzemię* po obiedzie', 'я дремлю после обеда', 'I have a nap after lunch'],
      ['*drzemać* w fotelu', 'дремать в кресле', 'to doze in an armchair'],
      ['pies *drzemie* pod stołem', 'пёс дремлет под столом', 'the dog is dozing under the table'],
      ['*drzemał* na wykładzie', 'он дремал на лекции', 'he was dozing in the lecture'],
      ['pasażerowie *drzemią*', 'пассажиры дремлют', 'the passengers are dozing'],
    ],
    [
      [
        'W nocnym pociągu trochę *drzemałam*, ale porządnie się nie wyspałam.',
        'В ночном поезде я немного подремала, но толком не выспалась.',
        'I dozed a little on the night train but didn’t get any proper sleep.',
      ],
      [
        'Jeśli *drzemiesz* przy komputerze, to znak, że czas na przerwę.',
        'Если дремлешь за компьютером, значит, пора сделать перерыв.',
        'If you’re dozing at your computer, it’s time for a break.',
      ],
      [
        'Studenci sądzą, że profesor myśli, a on po prostu *drzemie*.',
        'Студенты считают, что профессор думает, а он просто дремлет.',
        'The students believe the professor is thinking, but he’s simply dozing.',
      ],
    ],
    [
      ['*drzemać* przed telewizorem', 'дремать перед телевизором', 'to doze in front of the TV'],
      [
        'talent, który w kimś *drzemie*',
        'талант, который в ком-то дремлет',
        'a talent lying dormant in somebody',
      ],
    ],
    [
      'Drzemać – само состояние. Вздремнуть – zdrzemnąć się или uciąć sobie drzemkę.',
      'Drzemać is the state of dozing. “To take a nap” is zdrzemnąć się or uciąć sobie drzemkę.',
    ]
  ),
  chrapać: page(
    [
      'Głośno oddychać przez sen, tak że słyszą to wszyscy oprócz ciebie.',
      'Громко дышать во сне, так что слышно всем, кроме самого спящего.',
      'To breathe so noisily in your sleep that everyone hears it except you.',
    ],
    [
      ['czy ja *chrapię*?', 'я храплю?', 'do I snore?'],
      ['głośno *chrapiesz*', 'ты громко храпишь', 'you snore loudly'],
      ['*chrapać* przez całą noc', 'храпеть всю ночь', 'to snore all night'],
      ['nie *chrap*!', 'не храпи!', 'stop snoring!'],
      ['ktoś *chrapał* za ścianą', 'за стеной кто-то храпел', 'somebody was snoring next door'],
    ],
    [
      [
        'Połóż się na boku, wtedy mniej *chrapiesz*.',
        'Ляг на бок, так ты меньше храпишь.',
        'Lie on your side, you snore less that way.',
      ],
      [
        'W schronisku *chrapała* cała sala, ale rano nikt się nie przyznał.',
        'В горном приюте храпела вся комната, но утром никто не признался.',
        'The whole dormitory in the mountain hut was snoring, but in the morning nobody owned up.',
      ],
      [
        'Jeśli ktoś często *chrapie* i budzi się zmęczony, powinien iść do lekarza.',
        'Если человек часто храпит и просыпается уставшим, ему стоит сходить к врачу.',
        'Anyone who often snores and wakes up tired should see a doctor.',
      ],
    ],
    [
      ['*chrapać* w najlepsze', 'преспокойно храпеть', 'to snore away happily'],
      ['strasznie *chrapać*', 'ужасно храпеть', 'to snore terribly'],
    ],
    [
      'Храп – это chrapanie. А mieć chrapkę na coś – очень хотеть чего-то: mam chrapkę na sernik.',
      'Mieć chrapkę na coś has nothing to do with sleep. It means you fancy something: mam chrapkę na sernik.',
    ]
  ),
};
