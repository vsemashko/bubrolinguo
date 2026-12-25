import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  urząd: page(
    [
      'Tu załatwia się dowód, meldunek i podatki. Czynny wtedy, kiedy ty pracujesz.',
      'Здесь оформляют документы и прописку и разбираются с налогами. Открыто тогда, когда ты на работе.',
      'Where you sort out documents, registration and taxes. It’s open while you’re at work.',
    ],
    [
      ['*urząd* jest dziś nieczynny', 'учреждение сегодня закрыто', 'the office is closed today'],
      ['iść do *urzędu*', 'идти в госучреждение', 'to go to an office'],
      ['czekać w *urzędzie*', 'ждать в учреждении', 'to wait at an office'],
      [
        'przed *urzędem* nie ma parkingu',
        'перед учреждением нет парковки',
        'there’s no parking outside the office',
      ],
      ['wszystkie *urzędy* w mieście', 'все учреждения города', 'all the offices in town'],
    ],
    [
      [
        'W *urzędzie* poproszono mnie o dokument, po który właśnie przyszłam.',
        'В учреждении у меня попросили документ, за которым я как раз пришла.',
        'At the office they asked me for the very document I had come for.',
      ],
      [
        'Ślub wzięliśmy w *urzędzie*, bo tam przynajmniej była kolejka świadków.',
        'Поженились мы в загсе: там хотя бы была целая очередь свидетелей.',
        'We got married at the register office: at least there was a queue of witnesses.',
      ],
      [
        'Profesor chodzi do *urzędu* z termosem i trzema gazetami, na wszelki wypadek.',
        'Профессор ходит в учреждения с термосом и тремя газетами, на всякий случай.',
        'The professor goes to offices with a flask and three newspapers, just in case.',
      ],
    ],
    [
      ['*urząd* miasta', 'городская администрация', 'the city hall'],
      ['*urząd* skarbowy', 'налоговая', 'the tax office'],
      ['*urząd* stanu cywilnego', 'загс', 'the register office'],
    ],
    [
      'Урядник тут ни при чём, но родня: urzędnik – это чиновник за окошком.',
      'The person behind the counter is urzędnik. A company’s office is biuro, not urząd.',
    ]
  ),
  wniosek: page(
    [
      'Pismo, w którym prosisz urząd o coś. Najlepiej w trzech egzemplarzach.',
      'Бумага, в которой просишь учреждение о чём-нибудь. Лучше сразу в трёх экземплярах.',
      'A form in which you ask an office for something. Bring three copies.',
    ],
    [
      ['*wniosek* o paszport', 'заявление на паспорт', 'a passport application'],
      ['złożyć *wniosek*', 'подать заявление', 'to submit an application'],
      [
        'bez *wniosku* się nie da',
        'без заявления нельзя',
        'it can’t be done without an application',
      ],
      ['przyjść z *wnioskiem*', 'прийти с заявлением', 'to come with an application'],
      ['stos *wniosków*', 'стопка заявлений', 'a pile of applications'],
    ],
    [
      [
        'Pani w okienku przeczytała mój *wniosek* i zapytała, czy piszę też wiersze.',
        'Женщина в окошке прочитала моё заявление и спросила, не пишу ли я ещё и стихи.',
        'The lady at the counter read my application and asked if I also wrote poems.',
      ],
      [
        'Na rozpatrzenie *wniosku* urząd ma trzydzieści dni i wszystkie wykorzystuje.',
        'На рассмотрение заявления у учреждения есть тридцать дней, и оно использует все.',
        'The office has thirty days to consider an application, and it uses them all.',
      ],
      [
        'Z tej historii płynie jeden *wniosek*: nie pożyczaj Dzejsonowi młotka.',
        'Из этой истории один вывод: не давай Джейсону молоток.',
        'There’s one conclusion to draw from this story: don’t lend Dzejson a hammer.',
      ],
    ],
    [
      ['rozpatrzyć *wniosek*', 'рассмотреть заявление', 'to consider an application'],
      ['dojść do *wniosku*', 'прийти к выводу', 'to come to a conclusion'],
      ['wyciągnąć *wnioski*', 'сделать выводы', 'to draw conclusions'],
    ],
    [
      'Второе значение – вывод: dojść do wniosku. А oświadczenie – это заявление «я утверждаю, что…», а не просьба.',
      'It’s also a conclusion: dojść do wniosku. A statement that something is true is oświadczenie.',
    ]
  ),
  wypełnić: page(
    [
      'Wpisać wszystko, o co pyta formularz, i pomylić się w ostatniej rubryce.',
      'Вписать всё, о чём спрашивает бланк, и ошибиться в последней графе.',
      'To write in everything the form asks for, and make a mistake in the last box.',
    ],
    [
      ['*wypełnić* formularz', 'заполнить бланк', 'to fill in a form'],
      ['proszę to *wypełnić*', 'заполните это, пожалуйста', 'please fill this in'],
      ['*wypełniłem* wszystkie rubryki', 'я заполнил все графы', 'I’ve filled in all the boxes'],
      ['kto to *wypełniał*?', 'кто это заполнял?', 'who filled this in?'],
      [
        '*wypełnij* tylko pierwszą stronę',
        'заполни только первую страницу',
        'fill in only the first page',
      ],
    ],
    [
      [
        'Ankietę *wypełniło* sto osób, z tego dwie na poważnie.',
        'Анкету заполнили сто человек, из них двое всерьёз.',
        'A hundred people filled in the questionnaire, two of them seriously.',
      ],
      [
        'Kiedy *wypełniałam* dokumenty, kot podpisał się łapą na trzeciej stronie.',
        'Пока я заполняла документы, кот расписался лапой на третьей странице.',
        'While I was filling in the papers, the cat signed page three with his paw.',
      ],
      [
        'Śpiew Bociany *wypełnił* całą salę i dwie sąsiednie ulice.',
        'Пение Бочаны заполнило весь зал и две соседние улицы.',
        'Bociana’s singing filled the whole hall and two streets nearby.',
      ],
    ],
    [
      ['*wypełnić* ankietę', 'заполнить анкету', 'to fill in a questionnaire'],
      [
        '*wypełnić* drukowanymi literami',
        'заполнить печатными буквами',
        'to fill in in block capitals',
      ],
    ],
    [
      'Выполнить план или просьбу – wykonać, spełnić. Wypełnić – прежде всего заполнить.',
      'To fulfil a wish is spełnić. Wypełnić fills in a form or fills up a room.',
    ]
  ),
  złożyć: page(
    [
      'Oddać dokumenty w urzędzie, tak żeby ktoś przybił pieczątkę.',
      'Отдать документы в учреждение, чтобы кто-нибудь поставил печать. А ещё сложить бумагу или руки и собрать шкаф.',
      'To hand in documents, so that somebody stamps them. It’s also to fold paper or put a wardrobe together.',
    ],
    [
      ['*złożyć* dokumenty', 'подать документы', 'to submit documents'],
      ['*złożyłam* wniosek online', 'я подала заявление онлайн', 'I’ve applied online'],
      [
        'gdzie *składa* się podania?',
        'куда подают заявления?',
        'where does one hand in applications?',
      ],
      ['*złóż* kartkę na pół', 'сложи листок пополам', 'fold the sheet in half'],
      ['jutro *złożę* reklamację', 'завтра подам жалобу', 'I’ll file a complaint tomorrow'],
    ],
    [
      [
        'Podanie trzeba *złożyć* osobiście, w pokoju, który jest akurat remontowany.',
        'Заявление надо подать лично, в кабинете, в котором как раз ремонт.',
        'You have to hand the form in personally, in a room that is just being renovated.',
      ],
      [
        'Teodor *złożył* szafę bez instrukcji i zostało mu tylko czworo drzwi.',
        'Теодор собрал шкаф без инструкции, и лишними остались всего четыре дверцы.',
        'Teodor put the wardrobe together without instructions, with only four doors left over.',
      ],
      [
        'Wszyscy *złożyli* jubilatowi życzenia i czekali na tort.',
        'Все поздравили именинника и ждали торт.',
        'Everybody wished him a happy birthday and waited for the cake.',
      ],
    ],
    [
      ['*złożyć* podpis', 'поставить подпись', 'to sign'],
      ['*złożyć* życzenia', 'поздравить', 'to give one’s best wishes'],
      ['*złożyć* zamówienie', 'сделать заказ', 'to place an order'],
    ],
    [
      'Документы подают именно так: złożyć, а не «podać». Podać – это протянуть: podaj mi sól.',
      'Documents you złożyć. Podać is to pass something: podaj mi sól.',
    ]
  ),
  zaświadczenie: page(
    [
      'Papier z pieczątką, że coś jest prawdą: że się uczysz, zarabiasz albo tu mieszkasz.',
      'Бумага с печатью о том, что это правда: что учишься, зарабатываешь или живёшь здесь.',
      'A stamped paper saying that it’s true: that you study, earn money or live here.',
    ],
    [
      ['*zaświadczenie* o zarobkach', 'справка о доходах', 'a statement of earnings'],
      ['przyjść z *zaświadczeniem*', 'прийти со справкой', 'to come with a certificate'],
      [
        'opłata za wydanie *zaświadczenia*',
        'плата за выдачу справки',
        'a fee for issuing a certificate',
      ],
      ['dwa różne *zaświadczenia*', 'две разные справки', 'two different certificates'],
      ['data na *zaświadczeniu*', 'дата на справке', 'the date on the certificate'],
    ],
    [
      [
        'Lekarz wypisał *zaświadczenie*, że Dzejson może ćwiczyć, ale sala już nie.',
        'Врач написал справку, что Джейсону тренироваться можно, а вот спортзалу уже нет.',
        'The doctor certified that Dzejson is fit to exercise, though the gym no longer is.',
      ],
      [
        '*Zaświadczenie* jest ważne trzy miesiące, a czeka się na nie cztery.',
        'Справка действительна три месяца, а ждать её четыре.',
        'The certificate is valid for three months, and you wait four for it.',
      ],
      [
        'Bez *zaświadczenia* o zarobkach bank nie da ci kredytu, nawet na rower.',
        'Без справки о доходах банк не даст кредит, даже на велосипед.',
        'Without a statement of earnings the bank won’t give you a loan, not even for a bike.',
      ],
    ],
    [
      ['wydać *zaświadczenie*', 'выдать справку', 'to issue a certificate'],
      ['*zaświadczenie* lekarskie', 'медицинская справка', 'a medical certificate'],
    ],
    [
      'Не путай с doświadczenie (опыт) и świadectwo (аттестат, свидетельство). Zaświadczenie – справка с печатью.',
      'Don’t mix it up with doświadczenie, experience, or świadectwo, a school report.',
    ]
  ),
  opłata: page(
    [
      'Pieniądze, które się płaci za usługę albo za pieczątkę.',
      'Деньги, которые берут за услугу или за печать.',
      'Money you pay for a service or for a stamp.',
    ],
    [
      ['*opłata* za parking', 'плата за парковку', 'a parking fee'],
      ['bez żadnych *opłat*', 'без всякой платы', 'without any fees'],
      ['wnieść *opłatę*', 'внести плату', 'to pay a fee'],
      ['za dodatkową *opłatą*', 'за дополнительную плату', 'for an extra charge'],
      [
        'regulować wszystkie *opłaty* na czas',
        'вовремя платить по всем счетам',
        'to pay all the bills on time',
      ],
    ],
    [
      [
        'Za śniadanie jest dodatkowa *opłata*, za widok na parking nie.',
        'За завтрак берут дополнительную плату, за вид на парковку – нет.',
        'There’s an extra charge for breakfast, but not for the view of the car park.',
      ],
      [
        'Potwierdzenie *opłaty* proszę dołączyć do wniosku i nie zgubić po drodze.',
        'Квитанцию об оплате приложите к заявлению и не потеряйте по дороге.',
        'Please attach the proof of payment to the application, and don’t lose it on the way.',
      ],
      [
        'Szarlotka oprowadza po naszej kamienicy za drobną *opłatą* w pączkach.',
        'Шарлотка водит экскурсии по нашему дому за скромную плату в пончиках.',
        'Szarlotka gives tours of our building for a small fee, payable in doughnuts.',
      ],
    ],
    [
      ['*opłata* skarbowa', 'госпошлина', 'stamp duty'],
      ['*opłaty* za mieszkanie', 'коммунальные платежи', 'household bills'],
    ],
    [
      'Оплата картой – это płatność: płatność kartą. Opłata – сама сумма, которую берут.',
      'The act of paying is płatność: płatność kartą. Opłata is the sum they charge.',
    ]
  ),
  odebrać: page(
    [
      'Pójść po coś, co na ciebie czeka: paczkę, dowód, dziecko z przedszkola.',
      'Сходить за тем, что тебя ждёт: за посылкой, документом, ребёнком из садика.',
      'To go and get what’s waiting for you: a parcel, a document, a child from nursery.',
    ],
    [
      ['*odebrać* paczkę', 'забрать посылку', 'to collect a parcel'],
      ['*odbiorę* cię z dworca', 'я заберу тебя с вокзала', 'I’ll pick you up from the station'],
      ['nikt nie *odbiera* telefonu', 'никто не берёт трубку', 'nobody is answering the phone'],
      ['*odebrałaś* dowód?', 'удостоверение уже у тебя?', 'have you collected your ID card?'],
      ['*odbierz* wreszcie!', 'возьми же трубку!', 'pick up, will you!'],
    ],
    [
      [
        'Dzwonię trzeci raz, a pan Rudek nie *odbiera*, choć widzę go przez okno.',
        'Звоню третий раз, а Рудек не берёт трубку, хотя я вижу его в окно.',
        'I’m calling for the third time, and Rudek won’t pick up, though I can see him through the window.',
      ],
      [
        'Kto pierwszy wraca z pracy, ten *odbiera* dzieci i pranie.',
        'Кто первый вернулся с работы, тот забирает детей и бельё.',
        'Whoever gets back from work first picks up the children and the laundry.',
      ],
      [
        'Nagrodę trzeba *odebrać* do jutra, bo tort nie będzie czekał.',
        'Приз надо забрать до завтра: торт ждать не будет.',
        'You have to collect the prize by tomorrow, because the cake won’t wait.',
      ],
    ],
    [
      ['*odebrać* telefon', 'ответить на звонок', 'to answer the phone'],
      ['*odebrać* z lotniska', 'встретить в аэропорту', 'to pick up from the airport'],
      ['*odebrać* komuś mowę', 'лишить кого-то дара речи', 'to leave somebody speechless'],
    ],
    [
      'Отобрать силой – тоже odebrać, но чаще слово мирное: забрать своё или взять трубку.',
      'It can also mean to take away, but mostly it’s friendly: to collect, or to answer the phone.',
    ]
  ),
  załatwić: page(
    [
      'Zrobić tak, żeby sprawa była skończona: w urzędzie, w banku, z sąsiadem.',
      'Сделать так, чтобы вопрос был закрыт: в учреждении, в банке, с соседом.',
      'To make sure a matter is over and done with: at an office, at the bank, with a neighbour.',
    ],
    [
      ['muszę coś *załatwić*', 'мне надо уладить одно дело', 'I have something to sort out'],
      ['*załatw* to dzisiaj', 'уладь это сегодня', 'get it done today'],
      ['*załatwię* to jutro', 'я разберусь с этим завтра', 'I’ll sort it out tomorrow'],
      ['*załatwiłaś* bilety?', 'билеты уже есть?', 'did you get the tickets?'],
      ['*załatwiam* sprawy w banku', 'решаю дела в банке', 'I’m doing some business at the bank'],
    ],
    [
      [
        'Dzejson zna kogoś, kto zna kogoś, kto *załatwi* nam drabinę.',
        'Джейсон знает кого-то, кто знает кого-то, кто достанет нам лестницу.',
        'Dzejson knows somebody who knows somebody who’ll get us a ladder.',
      ],
      [
        'Wszystko można *załatwić* przez internet, tylko strona nie działa od poniedziałku.',
        'Всё можно оформить через интернет, только сайт с понедельника не работает.',
        'You can do it all online, except that the website has been down since Monday.',
      ],
      [
        'Przez trzy godziny *załatwialiśmy* jedną pieczątkę, za to bardzo ładną.',
        'Три часа добывали одну печать, зато очень красивую.',
        'We spent three hours getting one stamp, though a very pretty one.',
      ],
    ],
    [
      ['*załatwić* sprawę', 'уладить дело', 'to settle a matter'],
      ['*załatwić* formalności', 'уладить формальности', 'to deal with the formalities'],
    ],
    [
      'В русском нет одного такого слова: и уладить, и оформить, и достать. Самый полезный глагол в Польше.',
      'English has no single word for it: to arrange, to settle, to get hold of. Very useful in Poland.',
    ]
  ),
  'karta pobytu': page(
    [
      'Plastikowa karta dla cudzoziemca. Pokazuje, że wolno mu mieszkać w Polsce, a razem z paszportem zastępuje wizę.',
      'Пластиковая карточка иностранца. Подтверждает, что ему можно жить в Польше, а вместе с паспортом заменяет визу.',
      'A foreigner’s plastic card. It shows that you may live in Poland and, together with your passport, replaces a visa.',
    ],
    [
      ['mam *kartę pobytu*', 'у меня есть вид на жительство', 'I have a residence card'],
      ['*karta pobytu* jest gotowa', 'вид на жительство готов', 'the residence card is ready'],
      ['numer *karty pobytu*', 'номер вида на жительство', 'the residence card number'],
      [
        'data ważności na *karcie pobytu*',
        'срок действия на карточке',
        'the expiry date on the residence card',
      ],
      [
        'podróżować z *kartą pobytu*',
        'путешествовать с видом на жительство',
        'to travel with a residence card',
      ],
    ],
    [
      [
        '*Kartę pobytu* odbiera się osobiście, nawet jeśli pani w okienku zna cię już z imienia.',
        'Вид на жительство забирают лично, даже если в окошке тебя уже знают по имени.',
        'You collect a residence card in person, even if the lady at the counter knows you by name.',
      ],
      [
        'Przed wyjazdem sprawdź, do kiedy ważna jest *karta pobytu*, a nie tylko jogurt.',
        'Перед поездкой проверь срок годности не только у йогурта, но и у вида на жительство.',
        'Before you travel, check the expiry date on your residence card, not just on your yoghurt.',
      ],
      [
        'Dzień, w którym odebrałam *kartę pobytu*, obchodzimy w domu jak drugie urodziny.',
        'День, когда я получила вид на жительство, мы дома отмечаем как второй день рождения.',
        'At home we celebrate the day I got my residence card like a second birthday.',
      ],
    ],
    [
      [
        'złożyć wniosek o *kartę pobytu*',
        'подать на вид на жительство',
        'to apply for a residence card',
      ],
      ['ważna *karta pobytu*', 'действующий вид на жительство', 'a valid residence card'],
    ],
    [
      'Прописка – это meldunek, другое дело. И паспорт карта не заменяет: за границу нужны оба документа.',
      'It doesn’t replace your passport: abroad you need both. Registering your address is something else: meldunek.',
    ]
  ),
  'dowód osobisty': page(
    [
      'Karta ze zdjęciem, która mówi, kim jesteś. Musi ją mieć każdy dorosły obywatel, który mieszka w Polsce.',
      'Карточка с фотографией, которая говорит, кто её хозяин. Она обязательна для каждого взрослого гражданина, который живёт в Польше.',
      'A card with a photo that says who you are. Every adult citizen living in Poland must have one.',
    ],
    [
      [
        'proszę pokazać *dowód osobisty*',
        'покажите, пожалуйста, удостоверение личности',
        'please show me your ID card',
      ],
      ['zapomnieć *dowodu osobistego*', 'забыть удостоверение личности', 'to forget one’s ID card'],
      ['zdjęcie w *dowodzie osobistym*', 'фотография в удостоверении', 'the photo on an ID card'],
      [
        'lecieć do Włoch z *dowodem osobistym*',
        'лететь в Италию по удостоверению личности',
        'to fly to Italy with an ID card',
      ],
      ['nowe *dowody osobiste*', 'новые удостоверения личности', 'new ID cards'],
    ],
    [
      [
        'Podpis w *dowodzie osobistym* jest tak ładny, że nie umiem go powtórzyć.',
        'Подпись в удостоверении такая красивая, что повторить её у меня не получается.',
        'The signature on my ID card is so nice that I can’t repeat it.',
      ],
      [
        'Profesor zaznaczył *dowodem osobistym* stronę w książce i teraz przeszukuje całą bibliotekę.',
        'Профессор заложил страницу в книге удостоверением и теперь обыскивает всю библиотеку.',
        'The professor used his ID card as a bookmark and is now searching the whole library.',
      ],
      [
        'Nowy *dowód osobisty* jest ważny dziesięć lat, a fryzura na zdjęciu znacznie krócej.',
        'Новое удостоверение действует десять лет, а причёска на фото гораздо меньше.',
        'A new ID card is valid for ten years, and the hairstyle in the photo for much less.',
      ],
    ],
    [
      ['wyrobić *dowód osobisty*', 'оформить удостоверение личности', 'to get an ID card'],
      ['zgubić *dowód osobisty*', 'потерять удостоверение личности', 'to lose one’s ID card'],
      ['numer *dowodu osobistego*', 'номер удостоверения', 'an ID card number'],
    ],
    [
      'Польский dowód osobisty дают только гражданам Польши, карта иностранца – karta pobytu. А dowód сам по себе – ещё и доказательство.',
      'Only Polish citizens can get a Polish one; a foreigner’s card is karta pobytu. On its own, dowód is also proof, evidence.',
    ]
  ),
  podpis: page(
    [
      'Twoje nazwisko na końcu dokumentu, napisane tak, żeby nikt go nie przeczytał.',
      'Фамилия в конце документа, написанная так, чтобы никто не смог прочитать.',
      'Your name at the end of a document, written so that nobody can read it.',
    ],
    [
      ['tu proszę o *podpis*', 'распишитесь здесь, пожалуйста', 'your signature here, please'],
      ['nie ma *podpisu*', 'нет подписи', 'the signature is missing'],
      [
        'pismo z *podpisem* dyrektora',
        'письмо с подписью директора',
        'a letter with the director’s signature',
      ],
      ['data przy *podpisie*', 'дата рядом с подписью', 'the date next to the signature'],
      ['zbierać *podpisy*', 'собирать подписи', 'to collect signatures'],
    ],
    [
      [
        'Zebraliśmy sto *podpisów* pod petycją o cieplejsze kaloryfery, w tym pięć od pana Rudka.',
        'Мы собрали сто подписей под петицией за тёплые батареи, из них пять – Рудека.',
        'We collected a hundred signatures for warmer radiators, five of them from Rudek.',
      ],
      [
        'Po trzydziestu *podpisach* w banku nie wiedziałam już, jak się nazywam.',
        'После тридцати подписей в банке я уже не помнила, как меня зовут.',
        'After thirty signatures at the bank I no longer knew what my name was.',
      ],
      [
        'Kurier przyjął mój *podpis* palcem na ekranie, chociaż wyszła mi żyrafa.',
        'Курьера устроила моя подпись пальцем на экране, хотя вышел у меня жираф.',
        'The courier accepted the signature I made with my finger on the screen, though it came out as a giraffe.',
      ],
    ],
    [
      ['złożyć *podpis*', 'поставить подпись', 'to sign'],
      [
        'czytelny *podpis*',
        'разборчивая подпись: имя и фамилия полностью',
        'a legible signature: your name in full',
      ],
      ['*podpis* elektroniczny', 'электронная подпись', 'an electronic signature'],
    ],
    [
      'Подпись – она, а podpis – он: mój podpis. Официально её ставят так: złożyć podpis.',
      'What a star gives to fans is autograf. Podpis is also the caption under a picture.',
    ]
  ),
  załącznik: page(
    [
      'Plik w mailu albo kartka dołączona do wniosku. Zwykle przypominasz sobie o nim po wysłaniu.',
      'Файл в письме или бумага, приложенная к заявлению. О нём обычно вспоминают уже после отправки.',
      'A file in an email, or a paper that goes with an application. You usually remember it after sending.',
    ],
    [
      ['otworzyć *załącznik*', 'открыть вложение', 'to open an attachment'],
      ['w *załączniku* przesyłam CV', 'во вложении отправляю резюме', 'please find my CV attached'],
      ['mail bez *załącznika*', 'письмо без вложения', 'an email without the attachment'],
      [
        'wniosek z trzema *załącznikami*',
        'заявление с тремя приложениями',
        'an application with three attachments',
      ],
      ['lista *załączników*', 'список приложений', 'a list of attachments'],
    ],
    [
      [
        'Nie otwieraj *załącznika*, jeśli ktoś obcy pisze, że ma dla ciebie lodówkę.',
        'Не открывай вложение, если кто-то незнакомый пишет, что у него есть для тебя холодильник.',
        'Don’t open the attachment if a stranger writes that they have a fridge for you.',
      ],
      [
        'Teodor wysłał mail z jednym zdaniem i jedenastoma *załącznikami*.',
        'Теодор отправил письмо: одно предложение и одиннадцать вложений.',
        'Teodor sent an email with one sentence and eleven attachments.',
      ],
      [
        '*Załącznik* numer cztery zjadł pies, dlatego dołączam zdjęcie psa.',
        'Приложение номер четыре съела собака, поэтому прилагаю фото собаки.',
        'Attachment number four was eaten by the dog, so I’m enclosing a photo of the dog.',
      ],
    ],
    [
      ['dodać *załącznik*', 'прикрепить файл', 'to add an attachment'],
      ['*załącznik* do umowy', 'приложение к договору', 'an appendix to a contract'],
    ],
    [
      'Приложение к письму – załącznik, а приложение в телефоне – aplikacja. К чему – do czego: załącznik do maila.',
      'An attachment to something is do czegoś: załącznik do maila. An attachment to a person is przywiązanie.',
    ]
  ),
  pieczątka: page(
    [
      'Mały przyrząd z tuszem, który zamienia zwykłą kartkę w dokument.',
      'Маленький штамп с чернилами, который превращает простой листок в документ.',
      'A small tool with ink that turns an ordinary sheet of paper into a document.',
    ],
    [
      ['brakuje *pieczątki*', 'не хватает печати', 'the stamp is missing'],
      ['kartka z *pieczątką*', 'бумага с печатью', 'a paper with a stamp'],
      ['data na *pieczątce*', 'дата на печати', 'the date on the stamp'],
      [
        'pięć *pieczątek* i kawa gratis',
        'пять печатей – и кофе в подарок',
        'five stamps and you get a free coffee',
      ],
      ['gdzie jest *pieczątka*?', 'где печать?', 'where’s the stamp?'],
    ],
    [
      [
        'Urzędnik dmuchał na świeżą *pieczątkę* jak na gorący rosół.',
        'Чиновник дул на свежую печать, как на горячий бульон.',
        'The clerk blew on the fresh stamp as if it were hot soup.',
      ],
      [
        'Po dziesięciu *pieczątkach* dostaję darmową kawę, więc piję dziewięć, których nie chcę.',
        'После десяти печатей кофе бесплатный, поэтому девять чашек я пью через силу.',
        'After ten stamps I get a free coffee, so I drink nine that I don’t want.',
      ],
      [
        'Dzieci znalazły *pieczątkę* taty i od wczoraj wszystko w domu jest „zapłacone”.',
        'Дети нашли папину печать, и со вчерашнего дня на всём в доме стоит «оплачено».',
        'The children found their dad’s stamp, and since yesterday everything at home has been “paid”.',
      ],
    ],
    [
      ['przybić *pieczątkę*', 'поставить печать', 'to stamp a document'],
      ['*pieczątka* firmowa', 'печать фирмы', 'a company stamp'],
    ],
    [
      'Печать на принтере – это druk, wydruk. А большая официальная печать с гербом – pieczęć.',
      'The stamp on a letter is znaczek. And a big official seal is pieczęć.',
    ]
  ),
  przedłużyć: page(
    [
      'Zrobić tak, żeby umowa, wiza albo urlop trwały dłużej. Z poniedziałkiem nikt jeszcze nie próbował.',
      'Сделать так, чтобы договор, виза или отпуск длились дольше. С понедельником ещё никто не пробовал.',
      'To make a contract, a visa or a holiday last longer. Nobody has tried it with a Monday yet.',
    ],
    [
      ['*przedłużyć* umowę', 'продлить договор', 'to extend a contract'],
      ['*przedłużyli* mi wizę', 'мне продлили визу', 'they extended my visa'],
      [
        'nie *przedłużam* abonamentu',
        'я не продлеваю подписку',
        'I’m not renewing the subscription',
      ],
      ['czy *przedłuży* pani termin?', 'вы продлите срок?', 'will you extend the deadline?'],
      ['*przedłuż* bilet miesięczny', 'продли проездной', 'renew your monthly ticket'],
    ],
    [
      [
        'Szarlotka *przedłużyła* przerwę na kawę do siedemnastej i nikt nie protestował.',
        'Шарлотка продлила перерыв на кофе до пяти вечера, и никто не возражал.',
        'Szarlotka extended the coffee break until five p.m., and nobody objected.',
      ],
      [
        'Biblioteka co miesiąc *przedłuża* profesorowi tę samą książkę, już szesnasty rok.',
        'Библиотека каждый месяц продлевает профессору одну и ту же книгу, уже шестнадцатый год.',
        'Every month the library renews the same book for the professor, for the sixteenth year now.',
      ],
      [
        'Jeśli chcesz *przedłużyć* kartę pobytu, złóż nowy wniosek, zanim stara straci ważność.',
        'Чтобы продлить вид на жительство, подай новое заявление, пока старый ещё действует.',
        'If you want to extend your residence card, apply again before the old one expires.',
      ],
    ],
    [
      ['*przedłużyć* umowę o rok', 'продлить договор на год', 'to extend a contract by a year'],
      ['*przedłużyć* termin', 'продлить срок', 'to extend a deadline'],
      ['*przedłużyć* ważność', 'продлить срок действия', 'to extend the validity'],
    ],
    [
      'Продолжить – это kontynuować: kontynuuję naukę. Продлить на год или на неделю – przedłużyć o rok, o tydzień.',
      'By how much is o: o rok, o tydzień. An extension lead for your kettle is przedłużacz.',
    ]
  ),
  formularz: page(
    [
      'Kartka albo strona z pustymi polami. Miejsca na nazwisko jest zawsze za mało.',
      'Бумага или страница с пустыми полями. Места для фамилии всегда не хватает.',
      'A paper or a web page with empty boxes. There’s never enough room for your surname.',
    ],
    [
      ['wypełnić *formularz*', 'заполнить бланк', 'to fill in a form'],
      ['puste pole w *formularzu*', 'пустое поле в бланке', 'an empty box in the form'],
      ['druga strona *formularza*', 'вторая страница бланка', 'page two of the form'],
      ['półka z *formularzami*', 'полка с бланками', 'the shelf with the forms'],
      ['gdzie są *formularze*?', 'где взять бланки?', 'where are the forms?'],
    ],
    [
      [
        'W *formularzu* było pytanie o hobby, więc dołączyłem trzy dodatkowe kartki.',
        'В бланке был вопрос о хобби, и я приложил ещё три листа.',
        'The form asked about my hobbies, so I attached three extra sheets.',
      ],
      [
        '*Formularz* online wyczyścił się przy ostatnim pytaniu i życzył mi miłego dnia.',
        'Онлайн-форма очистилась на последнем вопросе и пожелала мне хорошего дня.',
        'The online form cleared itself at the last question and wished me a nice day.',
      ],
      [
        'Teodor ma w domu własne *formularze*: żeby pożyczyć od niego młotek, trzeba wypełnić dwa.',
        'У Теодора дома свои бланки: чтобы взять у него молоток, надо заполнить два.',
        'Teodor has forms of his own at home: to borrow his hammer, you have to fill in two.',
      ],
    ],
    [
      ['*formularz* zgłoszeniowy', 'форма заявки', 'an entry form'],
      ['*formularz* kontaktowy', 'форма обратной связи', 'a contact form'],
    ],
    [
      'Formularz – бланк с полями, а wniosek – сама просьба к учреждению. Часто это один листок: formularz wniosku.',
      'Forma isn’t a form to fill in: it’s a shape, or being fit: być w formie.',
    ]
  ),
  obywatelstwo: page(
    [
      'Kiedy jesteś obywatelem kraju: możesz dostać jego paszport i głosować w wyborach.',
      'Это когда человек – гражданин страны: он может получить её паспорт и голосовать на выборах.',
      'Being a citizen of a country: you can get its passport and vote in its elections.',
    ],
    [
      ['polskie *obywatelstwo*', 'польское гражданство', 'Polish citizenship'],
      ['potwierdzenie *obywatelstwa*', 'подтверждение гражданства', 'proof of citizenship'],
      [
        'osoba z podwójnym *obywatelstwem*',
        'человек с двойным гражданством',
        'a person with dual citizenship',
      ],
      ['decyzja o *obywatelstwie*', 'решение о гражданстве', 'a decision on citizenship'],
      ['starać się o *obywatelstwo*', 'добиваться гражданства', 'to try to get citizenship'],
    ],
    [
      [
        'Na uroczystości nadania *obywatelstwa* Szarlotka płakała głośniej niż wszyscy nowi obywatele.',
        'На церемонии предоставления гражданства Шарлотка плакала громче всех новых граждан.',
        'At the citizenship ceremony Szarlotka cried louder than all the new citizens.',
      ],
      [
        'W rubryce „*obywatelstwo*” kolega wpisał „tak” i właściwie ma rację.',
        'В графе «гражданство» приятель написал «да», и ведь не поспоришь.',
        'In the box marked “citizenship” my friend wrote “yes”, and he’s not exactly wrong.',
      ],
      [
        'O polskie *obywatelstwo* starałam się trzy lata, a hymn znałam już po tygodniu.',
        'Польского гражданства я добивалась три года, а гимн знала уже через неделю.',
        'It took me three years to get Polish citizenship, and a week to learn the anthem.',
      ],
    ],
    [
      ['nadać *obywatelstwo*', 'предоставить гражданство', 'to grant citizenship'],
      ['ubiegać się o *obywatelstwo*', 'подавать на гражданство', 'to apply for citizenship'],
    ],
    [
      'Obywatel – гражданин, а не обыватель. Narodowość – национальность, и в анкете это другая графа.',
      'Narodowość is the nation you feel part of. Obywatelstwo is about the country you are a citizen of.',
    ]
  ),
};
