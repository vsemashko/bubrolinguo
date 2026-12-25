import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  skarga: page(
    [
      'Pismo albo słowa o tym, że coś jest nie tak i ktoś powinien to naprawić.',
      'Письмо или слова о том, что что-то не так и это пора исправить.',
      'A letter or a few words saying that something is wrong and should be put right.',
    ],
    [
      ['*skarga* na hałas', 'жалоба на шум', 'a complaint about noise'],
      ['złożyć *skargę*', 'подать жалобу', 'to file a complaint'],
      [
        'mnóstwo *skarg* od lokatorów',
        'множество жалоб от жильцов',
        'lots of complaints from tenants',
      ],
      [
        'nic nie wskórać *skargami*',
        'ничего не добиться жалобами',
        'to get nowhere with complaints',
      ],
    ],
    [
      [
        'Jeśli urząd długo nie odpowiada, można złożyć *skargę*.',
        'Если учреждение долго не отвечает, можно подать жалобу.',
        'If an office takes ages to reply, you can file a complaint.',
      ],
      [
        'Pan Rudek napisał *skargę* na słowika, ale nie wiedział, gdzie ją zanieść.',
        'Рудек написал жалобу на соловья, но не знал, куда её отнести.',
        'Rudek wrote a complaint about a nightingale but didn’t know where to take it.',
      ],
      [
        'Po trzeciej *skardze* kierownik przyszedł osobiście, z drabiną i przeprosinami.',
        'После третьей жалобы управляющий пришёл лично, со стремянкой и извинениями.',
        'After the third complaint the manager came in person, with a ladder and an apology.',
      ],
    ],
    [
      ['wnieść *skargę*', 'подать жалобу', 'to lodge a complaint'],
      ['*skarga* na sąsiada', 'жалоба на соседа', 'a complaint against a neighbour'],
    ],
    [
      '«Подать жалобу» – złożyć skargę, а не podać. А жалоба на бракованный товар в магазине – это reklamacja.',
      'The verb is złożyć skargę, not podać. A complaint about faulty goods in a shop is a reklamacja.',
    ]
  ),
  'skarżyć się': page(
    [
      'Mówić komuś, że coś cię boli albo że ktoś robi ci coś złego.',
      'Рассказывать, что что-то болит или что кто-то тебе мешает, часто в надежде на помощь.',
      'To tell somebody that something hurts or that somebody is making trouble for you.',
    ],
    [
      ['*skarży się* na ból pleców', 'жалуется на боль в спине', 'complains of backache'],
      ['*poskarżę się* kierownikowi', 'я пожалуюсь управляющему', 'I’ll complain to the manager'],
      [
        'dzieci *skarżyły się* na zimno',
        'дети жаловались на холод',
        'the children complained of the cold',
      ],
      ['nie *skarż się*, tylko zadzwoń', 'не жалуйся, а позвони', 'don’t complain, just ring them'],
    ],
    [
      [
        'Lokatorzy *skarżą się*, że od tygodnia nie ma ciepłej wody.',
        'Жильцы жалуются, что уже неделю нет горячей воды.',
        'The tenants are complaining that there has been no hot water for a week.',
      ],
      [
        'Młodszy brat *poskarżył się* mamie, zanim zdążyłam mu oddać czekoladę.',
        'Младший брат нажаловался маме раньше, чем я успела вернуть ему шоколад.',
        'My little brother told Mum before I had a chance to give him his chocolate back.',
      ],
      [
        'Goście nie *skarżyli się* na tłok, bo nie mieli jak nabrać powietrza.',
        'Гости не жаловались на тесноту: им было не вдохнуть.',
        'The guests didn’t complain about the crush: they had no room to draw breath.',
      ],
    ],
    [
      ['*skarżyć się* na sąsiadów', 'жаловаться на соседей', 'to complain about the neighbours'],
      [
        '*poskarżyć się* w administracji',
        'пожаловаться в управляющую компанию',
        'to complain to the building management',
      ],
    ],
    [
      'На кого и на что – na и винительный: na hałas. А кому – без предлога, дательный: poskarżyć się nauczycielce.',
      'About what is na plus the accusative, to whom is the plain dative: poskarżyć się nauczycielce.',
    ]
  ),
  narzekać: page(
    [
      'Ciągle mówić, że coś jest nie tak, często tylko po to, żeby sobie pogadać.',
      'Всё время говорить, что что-то не так, часто просто чтобы поговорить.',
      'To keep saying that something is wrong, often just for the sake of saying it.',
    ],
    [
      ['*narzekam* na pogodę', 'я жалуюсь на погоду', 'I grumble about the weather'],
      ['nie *narzekaj*', 'не ворчи', 'stop grumbling'],
      [
        'wszyscy *narzekali* na ceny',
        'все сетовали на цены',
        'everyone was grumbling about prices',
      ],
      ['nie możemy *narzekać*', 'нам грех жаловаться', 'we can’t complain'],
    ],
    [
      [
        'Na brak pracy nie *narzekam*, raczej na brak weekendów.',
        'На нехватку работы не жалуюсь, скорее на нехватку выходных.',
        'I can’t complain about a lack of work, more about a lack of weekends.',
      ],
      [
        'Karolina *narzekała*, że w radiu jest za cicho, co w radiu jest dość poważne.',
        'Каролина сетовала, что на радио слишком тихо, а для радио это серьёзно.',
        'Karolina grumbled that it was too quiet at the radio station, which for radio is rather serious.',
      ],
      [
        '*Narzekaliśmy* na upał, a teraz narzekamy, że nam zimno.',
        'Мы ворчали из-за жары, а теперь ворчим, что замёрзли.',
        'We grumbled about the heat, and now we’re grumbling that we’re cold.',
      ],
    ],
    [
      ['*narzekać* na zdrowie', 'жаловаться на здоровье', 'to complain about one’s health'],
      ['ciągle *narzekać*', 'вечно ворчать', 'to grumble all the time'],
    ],
    [
      'В отличие от skarżyć się, здесь нет się: narzekam na szefa.',
      'Unlike skarżyć się, this verb has no się: narzekam na szefa.',
    ]
  ),
  awantura: page(
    [
      'Głośna kłótnia, po której cała klatka wie, o co poszło.',
      'Громкая ссора, после которой весь подъезд знает, из-за чего всё началось.',
      'A loud quarrel, after which the whole stairwell knows what it was about.',
    ],
    [
      ['*awantura* o miejsce', 'скандал из-за места', 'a row over a parking space'],
      ['zrobić *awanturę*', 'устроить скандал', 'to make a scene'],
      ['po wczorajszej *awanturze*', 'после вчерашнего скандала', 'after yesterday’s row'],
      ['mieć dość *awantur*', 'быть сытым по горло скандалами', 'to be fed up with rows'],
    ],
    [
      [
        'Nie rób *awantury* w sklepie, zwrot można załatwić spokojnie.',
        'Не устраивай скандал в магазине, возврат можно оформить спокойно.',
        'Don’t make a scene in the shop, a return can be sorted out calmly.',
      ],
      [
        'Bociana zrobiła *awanturę* tak pięknym głosem, że na koniec dostała brawa.',
        'Бочана скандалила таким прекрасным голосом, что под конец ей зааплодировали.',
        'Bociana made a scene in such a beautiful voice that she got applause at the end.',
      ],
      [
        'Po każdej *awanturze* o pilota telewizor zostaje po prostu wyłączony.',
        'После каждого скандала из-за пульта телевизор просто выключают.',
        'After every row over the remote, the TV simply gets switched off.',
      ],
    ],
    [
      ['zrobić komuś *awanturę*', 'устроить кому-то скандал', 'to have a go at somebody'],
      ['domowa *awantura*', 'семейный скандал', 'a family row'],
    ],
    [
      'Ложный друг: awantura – это не авантюра, а скандал. Приключение – przygoda, а рискованная затея – ryzykowny pomysł.',
      'Awantura is a loud row, not an adventure. An adventure is przygoda.',
    ]
  ),
  zakłócać: page(
    [
      'Psuć coś, co szło spokojnie: ciszę, sen, porządek albo sygnał.',
      'Портить то, что шло спокойно: тишину, сон, порядок или сигнал.',
      'To spoil something that was going smoothly: quiet, sleep, order or a signal.',
    ],
    [
      ['*zakłócać* ciszę nocną', 'нарушать ночную тишину', 'to disturb the peace at night'],
      [
        'remont *zakłóca* nam sen',
        'ремонт мешает нам спать',
        'the building work disturbs our sleep',
      ],
      ['coś *zakłóciło* sygnał', 'что-то нарушило сигнал', 'something disrupted the signal'],
      ['nic nie *zakłóci* urlopu', 'ничто не омрачит отпуск', 'nothing will spoil the holiday'],
    ],
    [
      [
        'Przepraszamy, jeśli *zakłócamy* państwu spokój, mamy dzisiaj gości.',
        'Извините, если мы нарушаем ваш покой, у нас сегодня гости.',
        'Sorry if we’re disturbing you, we have guests today.',
      ],
      [
        'Kichnięcie profesora *zakłóciło* egzamin i trzy osoby zapomniały odpowiedzi.',
        'Чих профессора нарушил ход экзамена, и три человека забыли ответ.',
        'The professor’s sneeze disrupted the exam, and three people forgot their answers.',
      ],
      [
        'Zepsuta antena *zakłóca* odbiór i wszyscy w telewizorze są zieloni.',
        'Сломанная антенна портит приём, и все в телевизоре зелёные.',
        'The broken aerial spoils the reception, and everyone on TV is green.',
      ],
    ],
    [
      ['*zakłócić* porządek', 'нарушить порядок', 'to disturb public order'],
      ['*zakłócać* spokój', 'нарушать покой', 'to disturb the peace'],
    ],
    [
      'Тишину и покой zakłócają, а правило, закон или обещание łamią: złamać zasadę.',
      'You zakłócić quiet or order, but you złamać a rule, a law or a promise.',
    ]
  ),
  tupać: page(
    [
      'Mocno uderzać nogami o podłogę, ze złości, z zimna albo dla zabawy.',
      'Сильно стучать ногами по полу: от злости, от холода или для забавы.',
      'To bang your feet hard on the floor, in anger, from cold or for fun.',
    ],
    [
      ['nie *tup* po schodach', 'не топай по лестнице', 'don’t stomp on the stairs'],
      ['*tupnęła* nogą', 'она топнула ногой', 'she stamped her foot'],
      ['*tupiemy* z zimna', 'мы топаем от холода', 'we stamp our feet to keep warm'],
      [
        'ktoś *tupał* mi nad głową',
        'кто-то топал у меня над головой',
        'someone was stomping above my head',
      ],
    ],
    [
      [
        'Przed wejściem mocno *tupnij*, bo wniesiesz do domu pół chodnika śniegu.',
        'Перед входом топни посильнее, а то занесёшь домой полтротуара снега.',
        'Give a good stamp before you come in, or you’ll bring half the snow off the pavement with you.',
      ],
      [
        'Szarlotka *tupnęła* i ciasto, które nie chciało rosnąć, ze strachu urosło.',
        'Шарлотка топнула, и тесто, которое не хотело подниматься, с перепугу поднялось.',
        'Szarlotka stamped her foot, and the dough that had refused to rise rose out of fright.',
      ],
      [
        'Sąsiedzi z dołu mówią, że *tupiemy*, a my chodzimy w skarpetkach.',
        'Соседи снизу говорят, что мы топаем, а мы ходим в носках.',
        'The people downstairs say we stomp, and we walk around in our socks.',
      ],
    ],
    [
      ['*tupnąć* nogą', 'топнуть ногой', 'to stamp one’s foot'],
      ['*tupać* po podłodze', 'топать по полу', 'to stomp across the floor'],
    ],
    [
      'Настоящее время – tupię, tupiesz, tupie, а не «tupam». Как у kąpać: kąpię.',
      'The present is tupię, tupiesz, tupie, not “tupam”.',
    ]
  ),
  szczekać: page(
    [
      'Tak „mówi” pies, kiedy chce ostrzec, przywitać się albo wyjść na spacer.',
      'Так «разговаривает» собака, когда предупреждает, здоровается или просится гулять.',
      'The way a dog “talks” when it warns you, says hello or wants a walk.',
    ],
    [
      ['pies *szczeka*', 'собака лает', 'the dog is barking'],
      ['*szczekały* całą noc', 'они лаяли всю ночь', 'they barked all night'],
      ['*szczeknął* dwa razy', 'он гавкнул два раза', 'he barked twice'],
      ['niech nie *szczekają*', 'пусть не лают', 'tell them not to bark'],
    ],
    [
      [
        'Czy pana pies długo *szczeka*, kiedy zostaje sam w domu?',
        'Ваша собака долго лает, когда остаётся дома одна?',
        'Does your dog bark for long when it’s left at home alone?',
      ],
      [
        'Jamnik *szczeknął* raz na odkurzacz i z godnością poszedł pod łóżko.',
        'Такса разок гавкнула на пылесос и с достоинством ушла под кровать.',
        'The dachshund barked once at the vacuum cleaner and retired under the bed with dignity.',
      ],
      [
        'Dwa psy *szczekały* na siebie przez płot, a przy otwartej bramie nagle zamilkły.',
        'Две собаки лаяли друг на друга через забор, а у открытых ворот вдруг замолчали.',
        'Two dogs were barking at each other through a fence, but at the open gate they suddenly fell silent.',
      ],
    ],
    [
      ['*szczekać* na obcych', 'лаять на чужих', 'to bark at strangers'],
      ['głośno *szczekać*', 'громко лаять', 'to bark loudly'],
    ]
  ),
  trzasnąć: page(
    [
      'Zamknąć albo uderzyć coś tak mocno, że słychać huk.',
      'Закрыть или ударить что-то так сильно, что раздаётся грохот.',
      'To shut or hit something so hard that there is a bang.',
    ],
    [
      ['*trzasnąć* drzwiami', 'хлопнуть дверью', 'to slam the door'],
      [
        '*trzasnęła* klapą bagażnika',
        'она хлопнула крышкой багажника',
        'she slammed the boot shut',
      ],
      [
        'nie *trzaskaj* szafkami',
        'не хлопай дверцами шкафчиков',
        'stop banging the cupboard doors',
      ],
      ['brama *trzaska* na wietrze', 'ворота хлопают на ветру', 'the gate bangs in the wind'],
    ],
    [
      [
        'Proszę nie *trzaskać* drzwiami, na parterze śpi niemowlę.',
        'Пожалуйста, не хлопайте дверью, на первом этаже спит младенец.',
        'Please don’t slam the door, there’s a baby asleep on the ground floor.',
      ],
      [
        'Dzejson chciał zamknąć szafkę delikatnie, a i tak *trzasnęła* na pół salonu.',
        'Джейсон хотел закрыть шкафчик тихонько, а грохнуло всё равно на полсалона.',
        'Dzejson meant to close the cupboard gently, and it still banged loud enough for half the salon.',
      ],
      [
        'Jeśli jeszcze raz *trzaśniesz* bramą, to sama wyleci z zawiasów.',
        'Ещё раз хлопнешь калиткой, и она сама слетит с петель.',
        'Slam that gate once more and it’ll come off its hinges by itself.',
      ],
    ],
    [
      ['wyjść i *trzasnąć* drzwiami', 'уйти, хлопнув дверью', 'to storm out and slam the door'],
      ['mróz *trzaska*', 'мороз трещит', 'it is bitterly cold'],
    ]
  ),
  głośnik: page(
    [
      'Urządzenie, z którego dźwięk leci tak głośno, że słyszą go wszyscy w pokoju.',
      'Устройство, из которого звук слышен всей комнате.',
      'A device that plays sound loud enough for the whole room to hear.',
    ],
    [
      ['bezprzewodowy *głośnik*', 'беспроводная колонка', 'a wireless speaker'],
      ['rozmawiać na *głośniku*', 'говорить по громкой связи', 'to talk on speaker'],
      [
        'komunikat z *głośników*',
        'объявление из динамиков',
        'an announcement over the loudspeakers',
      ],
      ['stać przed *głośnikiem*', 'стоять перед колонкой', 'to stand in front of the speaker'],
    ],
    [
      [
        'Na peronie *głośniki* mówią coś ważnego, ale nikt nie wie co.',
        'На платформе динамики сообщают что-то важное, но никто не понимает что.',
        'On the platform the loudspeakers are saying something important, but nobody knows what.',
      ],
      [
        'Daj telefon na *głośnik*, babcia też chce posłuchać.',
        'Включи громкую связь, бабушка тоже хочет послушать.',
        'Put the phone on speaker, Grandma wants to hear too.',
      ],
      [
        'Pan Rudek przykrył *głośnik* kocem i uznał sprawę za załatwioną.',
        'Рудек накрыл колонку пледом и счёл вопрос решённым.',
        'Rudek covered the speaker with a blanket and considered the matter closed.',
      ],
    ],
    [
      ['włączyć *głośnik*', 'включить колонку', 'to switch on the speaker'],
      ['przenośny *głośnik*', 'переносная колонка', 'a portable speaker'],
    ],
    [
      'Музыкальная колонка – głośnik. Польское kolumna – это обычно колонна, а «громкая связь» в телефоне – tryb głośnomówiący или просто głośnik.',
      'A loudspeaker is głośnik, and the phone’s speaker mode is called the same in everyday talk.',
    ]
  ),
  podsłuchiwać: page(
    [
      'Słuchać po cichu tego, co nie jest przeznaczone dla ciebie.',
      'Тайком слушать то, что сказано не для тебя.',
      'To listen secretly to something that isn’t meant for you.',
    ],
    [
      ['*podsłuchiwać* pod drzwiami', 'подслушивать под дверью', 'to listen at the door'],
      ['nie *podsłuchuj*', 'не подслушивай', 'don’t eavesdrop'],
      [
        '*podsłuchuje* naszą rozmowę',
        'подслушивает наш разговор',
        'is listening in on our conversation',
      ],
      ['ktoś nas *podsłuchał*', 'кто-то нас подслушал', 'someone overheard us'],
    ],
    [
      [
        'Nie *podsłuchuję*, po prostu mamy bardzo cienkie ściany.',
        'Я не подслушиваю, просто у нас очень тонкие стены.',
        'I’m not eavesdropping, we just have very thin walls.',
      ],
      [
        'Karolina *podsłuchała* w windzie temat na całą audycję.',
        'Каролина подслушала в лифте тему для целой передачи.',
        'Karolina overheard enough in the lift for a whole radio programme.',
      ],
      [
        'Mówcie ciszej, bo dzieci *podsłuchują* i już wiedzą o prezentach.',
        'Говорите тише, а то дети подслушивают и уже знают про подарки.',
        'Keep your voices down, the children are listening and already know about the presents.',
      ],
    ],
    [
      ['*podsłuchać* rozmowę', 'подслушать разговор', 'to overhear a conversation'],
      ['*podsłuchiwać* sąsiadów', 'подслушивать соседей', 'to eavesdrop on the neighbours'],
    ]
  ),
  plotka: page(
    [
      'Niesprawdzona wiadomość o kimś, którą ludzie chętnie podają dalej.',
      'Непроверенная новость о ком-то, которую охотно передают дальше.',
      'Unchecked news about somebody that people happily pass on.',
    ],
    [
      ['chodzi *plotka*', 'ходит слух', 'rumour has it'],
      ['nie wierzę w *plotki*', 'я не верю сплетням', 'I don’t believe gossip'],
      ['paść ofiarą *plotek*', 'стать жертвой сплетен', 'to fall victim to gossip'],
      ['zaprzeczyć *plotce*', 'опровергнуть слух', 'to deny a rumour'],
    ],
    [
      [
        'Słyszałam *plotkę*, że od maja czynsz znowu pójdzie w górę.',
        'До меня дошёл слух, что с мая квартплата снова подорожает.',
        'I’ve heard a rumour that the rent is going up again in May.',
      ],
      [
        'Zanim *plotka* wróciła do Szarlotki, jej jeden tort zdążył się zmienić w całą cukiernię.',
        'Пока слух вернулся к Шарлотке, её один торт вырос в целую кондитерскую.',
        'By the time the rumour got back to Szarlotka, her one cake had grown into a whole cake shop.',
      ],
      [
        'Nie zaprzeczaj *plotkom* na klatce, bo zrobią się jeszcze ciekawsze.',
        'Не опровергай сплетни в подъезде, а то они станут ещё интереснее.',
        'Don’t deny the gossip on the stairs, or it will only get more interesting.',
      ],
    ],
    [
      ['rozsiewać *plotki*', 'распускать слухи', 'to spread rumours'],
      ['to tylko *plotka*', 'это всего лишь слух', 'it’s only a rumour'],
    ],
    [
      'Не путай: plotka – сплетня, а płotka с ł – рыбка плотва и ещё «мелкая сошка».',
      'Don’t mix them up: plotka is gossip, płotka with ł is a small fish, or a small fry.',
    ]
  ),
  plotkować: page(
    [
      'Rozmawiać o innych ludziach, kiedy ich przy tym nie ma.',
      'Обсуждать других людей в их отсутствие, порой совсем беззлобно.',
      'To talk about other people when they aren’t there, not always unkindly.',
    ],
    [
      ['*plotkować* o szefie', 'сплетничать о начальнике', 'to gossip about the boss'],
      ['nie *plotkuję*', 'я не сплетничаю', 'I don’t gossip'],
      ['*poplotkujemy* przy herbacie', 'посплетничаем за чаем', 'we’ll have a gossip over tea'],
      ['*plotkowały* godzinę', 'они проболтали целый час', 'they gossiped for an hour'],
    ],
    [
      [
        'Wpadnij w sobotę, *poplotkujemy* i spróbujemy nowego sernika.',
        'Заходи в субботу, посплетничаем и попробуем новый чизкейк.',
        'Pop round on Saturday, we’ll have a gossip and try the new cheesecake.',
      ],
      [
        'Dzejson nie *plotkuje*, on tylko strzyże i bardzo uważnie kiwa głową.',
        'Джейсон не сплетничает: он только стрижёт и очень внимательно кивает.',
        'Dzejson doesn’t gossip, he just cuts hair and nods very attentively.',
      ],
      [
        'W pracy lepiej nie *plotkować* w kuchni, bo drzwi są zawsze otwarte.',
        'На работе лучше не сплетничать на кухне: дверь всегда открыта.',
        'At work it’s better not to gossip in the kitchen, the door is always open.',
      ],
    ],
    [
      [
        '*plotkować* o znajomych',
        'перемывать косточки знакомым',
        'to gossip about people you know',
      ],
      ['*poplotkować* przy kawie', 'посплетничать за кофе', 'to have a gossip over coffee'],
    ]
  ),
  'wtrącać się': page(
    [
      'Zabierać głos albo coś robić w cudzej sprawie, choć nikt cię o to nie prosił.',
      'Лезть со словом или делом туда, куда тебя не звали.',
      'To put in a word or a hand where nobody asked you to.',
    ],
    [
      ['nie *wtrącaj się*', 'не вмешивайся', 'stay out of it'],
      ['*wtrąca się* do rozmowy', 'встревает в разговор', 'butts into the conversation'],
      ['teściowa *się wtrąciła*', 'свекровь вмешалась', 'my mother-in-law stepped in'],
      ['czy mogę *się wtrącić*?', 'можно вмешаться?', 'may I butt in?'],
    ],
    [
      [
        'Przepraszam, że *się wtrącę*, ale ten pociąg dzisiaj nie jeździ.',
        'Простите, что вмешиваюсь, но этот поезд сегодня не ходит.',
        'Sorry to butt in, but that train isn’t running today.',
      ],
      [
        'Teodor nie *wtrąca się* w cudze sprawy, on je tylko porządkuje w tabelce.',
        'Теодор не лезет в чужие дела, он их просто раскладывает по таблице.',
        'Teodor doesn’t meddle in other people’s business, he just sorts it into a spreadsheet.',
      ],
      [
        'Papuga *wtrąciła się* do kłótni i przyznała rację obu stronom.',
        'Попугай вмешался в ссору и признал правоту обеих сторон.',
        'The parrot joined the argument and agreed with both sides.',
      ],
    ],
    [
      [
        '*wtrącać się* w nie swoje sprawy',
        'лезть не в своё дело',
        'to meddle in what isn’t your business',
      ],
      ['*wtrącić się* do dyskusji', 'вмешаться в дискуссию', 'to join in a discussion uninvited'],
    ],
    [
      'В разговор – do rozmowy, предлог do с родительным. О чужих делах говорят и w cudze sprawy.',
      'Into a conversation is do rozmowy, with do and the genitive. With business you can also say w cudze sprawy.',
    ]
  ),
  znosić: page(
    [
      'Wytrzymywać coś niemiłego. Z „nie” na początku: bardzo czegoś nie lubić.',
      'Выдерживать что-то неприятное. С nie – терпеть не мочь.',
      'To put up with something unpleasant. With nie: really hate it.',
    ],
    [
      ['nie *znoszę* hałasu', 'терпеть не могу шум', 'I can’t stand noise'],
      ['dobrze *znosi* mróz', 'хорошо переносит мороз', 'copes well with frost'],
      ['dzielnie *zniosła* podróż', 'она стойко перенесла дорогу', 'she bore the journey bravely'],
      ['jak ty to *znosisz*?', 'как ты это выносишь?', 'how do you put up with it?'],
    ],
    [
      [
        'Mój pies nie *znosi* fajerwerków, więc sylwestra spędzamy w łazience.',
        'Мой пёс не выносит фейерверков, так что Новый год мы встречаем в ванной.',
        'My dog can’t stand fireworks, so we see in the New Year in the bathroom.',
      ],
      [
        'Pan Rudek *zniesie* wszystko oprócz gwizdania na klatce schodowej.',
        'Рудек вытерпит всё, кроме свиста в подъезде.',
        'Rudek will put up with anything except whistling on the stairs.',
      ],
      [
        'Dzieci *zniosły* długą jazdę lepiej niż dorośli.',
        'Дети перенесли долгую дорогу лучше взрослых.',
        'The children coped with the long drive better than the grown-ups.',
      ],
    ],
    [
      ['nie *znosić* spóźnień', 'не выносить опозданий', 'to hate lateness'],
      ['cierpliwie *znosić*', 'терпеливо сносить', 'to bear patiently'],
    ],
    [
      'Nie znoszę требует родительного: nie znoszę hałasu. И znosić bagaż – это «нести вниз», а не «терпеть».',
      'Nie znoszę takes the genitive. Znosić bagaż means to carry luggage down.',
    ]
  ),
  spokój: page(
    [
      'Kiedy nic ci nie przeszkadza i nikt niczego od ciebie nie chce.',
      'Когда ничто не мешает и никому от тебя ничего не нужно.',
      'When nothing disturbs you and nobody wants anything from you.',
    ],
    [
      ['nie ufam temu *spokojowi*', 'не доверяю я этому затишью', 'I don’t trust this calm'],
      ['daj mi *spokój*', 'оставь меня в покое', 'leave me alone'],
      ['potrzebuję *spokoju*', 'мне нужен покой', 'I need some peace'],
      ['przyjąć coś ze *spokojem*', 'принять что-то спокойно', 'to take something calmly'],
    ],
    [
      [
        'Zachowaj *spokój* i najpierw sprawdź, czy nie wyłączyli prądu w całym bloku.',
        'Сохраняй спокойствие и сначала проверь, не отключили ли свет во всём доме.',
        'Keep calm and first check whether the power’s off in the whole building.',
      ],
      [
        'Daj psu *spokój*, on naprawdę nie chce nosić tej czapeczki.',
        'Оставь собаку в покое, она правда не хочет носить эту шапочку.',
        'Leave the dog alone, it really doesn’t want to wear that little hat.',
      ],
      [
        'Profesor szukał *spokoju* w bibliotece i znalazł tam swoją zgubioną teczkę.',
        'Профессор искал покоя в библиотеке и нашёл там свой потерянный портфель.',
        'The professor went to the library for some peace and found his lost briefcase there.',
      ],
    ],
    [
      ['mieć święty *spokój*', 'пожить спокойно', 'to have some peace at last'],
      ['dać sobie *spokój*', 'бросить это дело', 'to give it up'],
    ],
    [
      'Не путай: spokój – покой, а pokój без s – это комната, а также мир без войны.',
      'Don’t mix them up: spokój is calm, pokój is a room, or peace as opposed to war.',
    ]
  ),
  krzyczeć: page(
    [
      'Mówić bardzo głośno, ze złości, ze strachu albo żeby ktoś usłyszał.',
      'Говорить очень громко: от злости, от испуга или чтобы тебя услышали.',
      'To speak very loudly, in anger, in fright or to make yourself heard.',
    ],
    [
      ['*krzyczeć* z radości', 'кричать от радости', 'to shout for joy'],
      ['nie *krzycz* na mnie', 'не кричи на меня', 'don’t shout at me'],
      ['*krzyknęła* „uwaga!”', 'она крикнула «осторожно!»', 'she shouted “look out!”'],
      ['*krzyczeli* do późna', 'они кричали допоздна', 'they shouted until late'],
    ],
    [
      [
        'Jeśli winda utknie, nie *krzycz*, tylko naciśnij przycisk z dzwonkiem.',
        'Если лифт застрянет, не кричи, а нажми кнопку с колокольчиком.',
        'If the lift gets stuck, don’t shout, just press the button with the bell.',
      ],
      [
        'Bociana tylko *krzyknęła* „obiad!”, a przyszło pół ulicy.',
        'Бочана всего лишь крикнула «обедать!», а пришло пол-улицы.',
        'Bociana only shouted “lunch!”, and half the street turned up.',
      ],
      [
        'Kibice *krzyczą* przy każdym golu, więc nie muszę włączać telewizora.',
        'Болельщики кричат при каждом голе, так что телевизор мне включать не нужно.',
        'The fans shout at every goal, so I don’t need to switch the TV on.',
      ],
    ],
    [
      ['*krzyczeć* na dziecko', 'кричать на ребёнка', 'to shout at a child'],
      ['*krzyknąć* ze strachu', 'вскрикнуть от испуга', 'to cry out in fright'],
    ],
    [
      'В прошедшем: on krzyczał, ona krzyczała, но oni krzyczeli, с e.',
      'In the past it is krzyczał and krzyczała, but krzyczeli, with e, for “they”.',
    ]
  ),
  obudzić: page(
    [
      'Sprawić, że ktoś przestaje spać.',
      'Сделать так, чтобы кто-то перестал спать.',
      'To make somebody stop sleeping.',
    ],
    [
      ['*obudź* mnie o siódmej', 'разбуди меня в семь', 'wake me at seven'],
      ['*budzi* mnie słońce', 'меня будит солнце', 'the sun wakes me'],
      ['*obudzili* cały dom', 'они перебудили весь дом', 'they woke the whole house'],
      ['nie chcę nikogo *budzić*', 'не хочу никого будить', 'I don’t want to wake anyone'],
    ],
    [
      [
        'Jeśli zasnę w pociągu, *obudź* mnie przed Krakowem.',
        'Если я усну в поезде, разбуди меня перед Краковом.',
        'If I fall asleep on the train, wake me before Kraków.',
      ],
      [
        'Kto *obudzi* pana Rudka, ten do wieczora słucha o tym, co mu się śniło.',
        'Кто разбудит Рудека, тот до вечера слушает, что ему снилось.',
        'Whoever wakes Rudek has to hear about his dream until evening.',
      ],
      [
        'Codziennie *budzi* nas kogut, chociaż mieszkamy w środku miasta.',
        'Нас каждый день будит петух, хотя мы живём в центре города.',
        'A rooster wakes us every day, although we live in the middle of town.',
      ],
    ],
    [
      ['*obudzić* się w nocy', 'проснуться ночью', 'to wake up in the night'],
      ['*budzić* ciekawość', 'вызывать любопытство', 'to arouse curiosity'],
    ],
    [
      'Obudzić – это разбудить другого. «Проснуться» – obudzić się: obudzę się o szóstej.',
      'Obudzić is to wake somebody else. To wake up yourself is obudzić się.',
    ]
  ),
  hałasować: page(
    [
      'Robić głośne dźwięki, które innym przeszkadzają.',
      'Издавать громкие звуки, которые мешают другим.',
      'To make loud sounds that bother other people.',
    ],
    [
      ['nie *hałasuj*', 'не шуми', 'keep the noise down'],
      [
        '*hałasujemy* tylko do ósmej',
        'мы шумим только до восьми',
        'we only make noise until eight',
      ],
      ['dzieci *hałasowały*', 'дети шумели', 'the children were noisy'],
      [
        'ktoś *hałasuje* na strychu',
        'кто-то шумит на чердаке',
        'someone is making a noise in the attic',
      ],
    ],
    [
      [
        'Przepraszamy, jeśli *hałasujemy*, w sobotę skończymy malować.',
        'Извините, если мы шумим, в субботу закончим красить.',
        'Sorry if we’re noisy, we’ll finish painting on Saturday.',
      ],
      [
        'Chłopcy *hałasowali* cały ranek, a kiedy ucichli, mama naprawdę się zaniepokoiła.',
        'Мальчишки шумели всё утро, а когда стихли, мама по-настоящему забеспокоилась.',
        'The boys were noisy all morning, and when they went quiet, Mum really got worried.',
      ],
      [
        'Nasza pralka *hałasuje*, jakby chciała wyjść z łazienki.',
        'Наша стиральная машина шумит так, будто хочет выйти из ванной.',
        'Our washing machine makes such a racket that you’d think it wanted to leave the bathroom.',
      ],
    ],
    [
      ['*hałasować* po nocach', 'шуметь по ночам', 'to make noise at night'],
      ['strasznie *hałasować*', 'страшно шуметь', 'to make a terrible racket'],
    ]
  ),
  podwórko: page(
    [
      'Miejsce przy domu albo między blokami, gdzie można wyjść i się pobawić.',
      'Участок у дома или между домами, куда можно выйти погулять.',
      'The patch of ground by a house or between blocks where you can go out and play.',
    ],
    [
      ['ciche *podwórko*', 'тихий двор', 'a quiet yard'],
      ['siedzieć na *podwórku*', 'сидеть во дворе', 'to sit out in the yard'],
      ['okna od strony *podwórka*', 'окна во двор', 'windows facing the yard'],
      ['za *podwórkiem* jest sklep', 'за двором есть магазин', 'there’s a shop beyond the yard'],
    ],
    [
      [
        'Wolę mieszkanie z oknami na *podwórko*, bo jest ciszej niż od ulicy.',
        'Лучше квартиру с окнами во двор: там тише, чем с улицы.',
        'I’d rather have a flat facing the yard, it’s quieter than the street side.',
      ],
      [
        'Na starych *podwórkach* trzepak służył do wszystkiego, czasem nawet do dywanów.',
        'В старых дворах перекладина для выбивания ковров годилась для всего, иногда даже для ковров.',
        'In the old yards the carpet-beating frame was used for everything, sometimes even for carpets.',
      ],
      [
        'Dzejson ćwiczy na *podwórku* i pół bloku nagle musi wywiesić pranie.',
        'Джейсон тренируется во дворе, и полдома вдруг срочно идёт вешать бельё.',
        'Dzejson works out in the yard, and half the block suddenly has washing to hang out.',
      ],
    ],
    [
      ['bawić się na *podwórku*', 'играть во дворе', 'to play in the yard'],
      ['wyjść na *podwórko*', 'выйти во двор', 'to go out into the yard'],
    ],
    [
      '«Во дворе» – na podwórku, а не w. А na dworze значит просто «на улице», не дома.',
      'In the yard is na podwórku, not w. Na dworze just means outdoors.',
    ]
  ),
  życzliwy: page(
    [
      'Taki, który dobrze ci życzy i chętnie pomaga.',
      'Тот, кто желает тебе добра и охотно помогает.',
      'Somebody who wishes you well and is glad to help.',
    ],
    [
      ['*życzliwy* uśmiech', 'доброжелательная улыбка', 'a friendly smile'],
      ['*życzliwi* ludzie', 'отзывчивые люди', 'kind people'],
      ['dzięki *życzliwej* osobie', 'благодаря доброму человеку', 'thanks to a kind person'],
      [
        'słuchać z *życzliwą* uwagą',
        'слушать с доброжелательным вниманием',
        'to listen with kind attention',
      ],
    ],
    [
      [
        'W nowym bloku trafiliśmy na bardzo *życzliwych* sąsiadów.',
        'В новом доме нам попались очень доброжелательные соседи.',
        'We’ve landed very friendly neighbours in our new block.',
      ],
      [
        'Ktoś *życzliwy* zostawił mi pod drzwiami parasol, który sama zgubiłam.',
        'Добрая душа оставила у моей двери зонт, который я сама же и потеряла.',
        'Some kind soul left by my door the umbrella I had lost.',
      ],
      [
        'Komisja była *życzliwa*, tylko pytania miała wyjątkowo mało życzliwe.',
        'Комиссия была доброжелательной, вот только вопросы у неё были на редкость недобрые.',
        'The examiners were friendly, only their questions were remarkably unfriendly.',
      ],
    ],
    [
      ['*życzliwa* rada', 'добрый совет', 'a kindly piece of advice'],
      ['być *życzliwym* dla kogoś', 'быть доброжелательным к кому-то', 'to be kind to somebody'],
    ]
  ),
};
