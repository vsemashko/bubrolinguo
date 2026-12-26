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
  urzędnik: page(
    [
      'Człowiek, który pracuje w urzędzie i zajmuje się twoimi dokumentami.',
      'Тот, кто работает в учреждении и занимается вашими бумагами.',
      'Somebody who works at a public office and deals with your papers.',
    ],
    [
      ['miły *urzędnik*', 'приветливый сотрудник', 'a friendly official'],
      ['zapytać *urzędnika*', 'спросить у сотрудника', 'to ask the official'],
      ['rozmawiać z *urzędnikiem*', 'разговаривать с чиновником', 'to talk to an official'],
      ['*urzędnicy* mają przerwę', 'у сотрудников перерыв', 'the officials are on a break'],
      ['praca *urzędników*', 'работа чиновников', 'the work of officials'],
    ],
    [
      [
        '*Urzędnik* wytłumaczył mi, który formularz mam wypełnić.',
        'Сотрудник объяснил мне, какой бланк заполнить.',
        'The official explained which form I had to fill in.',
      ],
      [
        'Pan Rudek tak długo tłumaczył coś *urzędnikowi*, że obaj zgłodnieli.',
        'Рудек так долго что-то объяснял чиновнику, что оба проголодались.',
        'Rudek spent so long explaining something to the official that they both got hungry.',
      ],
      [
        '*Urzędnik* w okienku znalazł błąd, zanim zdążyłam usiąść.',
        'Сотрудник в окошке нашёл ошибку раньше, чем я успела сесть.',
        'The clerk at the counter spotted a mistake before I had time to sit down.',
      ],
    ],
    [
      ['*urzędnik* państwowy', 'государственный служащий', 'a civil servant'],
      ['*urzędnik* w okienku', 'сотрудник в окошке', 'the clerk at the counter'],
    ],
    [
      'Слово нейтральное, без насмешки, которая бывает в русском «чиновник»: так зовут любого сотрудника в окошке. Женщина – urzędniczka.',
      'Urzędnik is a neutral word, and a woman in the job is an urzędniczka.',
    ]
  ),
  decyzja: page(
    [
      'To, co ktoś postanowił. W urzędzie to często pismo z odpowiedzią na wniosek.',
      'Что-то решённое. В учреждении это часто письменный ответ на заявление.',
      'Something that has been decided. At an office it is often the written answer to an application.',
    ],
    [
      ['trudna *decyzja*', 'трудное решение', 'a hard decision'],
      ['podjąć *decyzję*', 'принять решение', 'to make a decision'],
      ['nie zmienię *decyzji*', 'я не изменю решения', 'I won’t change my decision'],
      [
        'zastanowić się przed *decyzją*',
        'подумать, прежде чем решать',
        'to think before making a decision',
      ],
      ['dwie różne *decyzje*', 'два разных решения', 'two different decisions'],
    ],
    [
      [
        '*Decyzję* dostaniesz pocztą albo odbierzesz osobiście.',
        'Решение придёт по почте, или его можно забрать лично.',
        'The decision will come by post, or you can collect it in person.',
      ],
      [
        'Karolina podejmuje *decyzje* szybko, a potem długo je zmienia.',
        'Каролина принимает решения быстро, а потом долго их меняет.',
        'Karolina makes decisions fast and then spends ages changing them.',
      ],
      [
        'Nie jestem zadowolony z tej *decyzji* i chcę się od niej odwołać.',
        'Я недоволен этим решением и хочу его обжаловать.',
        'I’m not happy with this decision and I want to appeal against it.',
      ],
    ],
    [
      ['ostateczna *decyzja*', 'окончательное решение', 'the final decision'],
      ['*decyzja* odmowna', 'отказ', 'a refusal'],
      ['wydać *decyzję*', 'вынести решение', 'to issue a decision'],
    ],
    [
      'Принять решение – podjąć decyzję, а не przyjąć. Przyjąć decyzję – это согласиться с чужой.',
      'You make a decision with podjąć. Przyjąć decyzję means to accept somebody else’s.',
    ]
  ),
  zgoda: page(
    [
      '„Tak” na to, o co ktoś pyta. Także spokój między ludźmi, którzy się nie kłócą.',
      'Это «да» в ответ на просьбу. А ещё мир между людьми, когда никто не ссорится.',
      'A yes to what somebody asks for. Also peace between people who aren’t quarrelling.',
    ],
    [
      ['pisemna *zgoda*', 'письменное согласие', 'written consent'],
      ['dać *zgodę*', 'дать согласие', 'to give your consent'],
      ['bez *zgody* właściciela', 'без согласия хозяина', 'without the owner’s permission'],
      ['żyć w *zgodzie*', 'жить в ладу', 'to live in harmony'],
      ['za twoją *zgodą*', 'с твоего согласия', 'with your consent'],
    ],
    [
      [
        'Potrzebna jest *zgoda* obojga rodziców.',
        'Нужно согласие обоих родителей.',
        'Both parents have to agree.',
      ],
      [
        'Teodor żyje w *zgodzie* z całym blokiem, bo ma wiertarkę i ją pożycza.',
        'Теодор в ладу со всем домом: у него есть дрель, и он её одалживает.',
        'Teodor gets on with the whole building, because he has a drill and lends it.',
      ],
      [
        'Nie publikuj moich zdjęć bez mojej *zgody*.',
        'Не выкладывай мои фотографии без моего согласия.',
        'Don’t post my photos without my permission.',
      ],
    ],
    [
      ['wyrazić *zgodę*', 'дать согласие', 'to give consent'],
      ['za *zgodą* rodziców', 'с согласия родителей', 'with the parents’ consent'],
    ],
    [
      'Zgoda! как ответ – это «Идёт!», «Договорились!».',
      'On its own, Zgoda! means “Agreed!” or “Deal!”.',
    ]
  ),
  zezwolenie: page(
    [
      'Oficjalny dokument, który pozwala coś zrobić, na przykład pracować albo budować.',
      'Официальная бумага, которая позволяет что-то делать, например работать или строить.',
      'An official paper that allows you to do something, such as work or build.',
    ],
    [
      ['*zezwolenie* na pracę', 'разрешение на работу', 'a work permit'],
      ['wydać *zezwolenie*', 'выдать разрешение', 'to issue a permit'],
      ['handel bez *zezwolenia*', 'торговля без разрешения', 'trading without a permit'],
      [
        'pracować na podstawie *zezwolenia*',
        'работать на основании разрешения',
        'to work under a permit',
      ],
      ['data w *zezwoleniu*', 'дата в разрешении', 'the date on the permit'],
      ['kopie *zezwoleń*', 'копии разрешений', 'copies of the permits'],
    ],
    [
      [
        'Czy na ten stragan trzeba mieć *zezwolenie*?',
        'Нужно ли разрешение на такой лоток?',
        'Do you need a permit for a stall like this?',
      ],
      [
        'Bez *zezwolenia* nie można tu parkować, nawet na chwilkę.',
        'Без разрешения здесь нельзя парковаться, даже на минуточку.',
        'You can’t park here without a permit, not even for a tiny moment.',
      ],
      [
        'Bociana dostała *zezwolenie* na koncert w parku, a kaczek nikt nie pytał.',
        'Бочане выдали разрешение на концерт в парке, а уток никто не спросил.',
        'Bociana got a permit for a concert in the park; nobody asked the ducks.',
      ],
    ],
    [
      ['*zezwolenie* na pobyt', 'разрешение на проживание', 'a residence permit'],
      ['uzyskać *zezwolenie*', 'получить разрешение', 'to obtain a permit'],
    ],
    [
      '«Разрешение» на бумаге – zezwolenie или pozwolenie, а не rozwiązanie: rozwiązanie – это решение задачи.',
      'A permit is zezwolenie or pozwolenie. Rozwiązanie is the solution to a problem.',
    ]
  ),
  meldunek: page(
    [
      'Zgłoszenie w urzędzie, pod jakim adresem mieszkasz.',
      'Сообщение властям, по какому адресу вы живёте, по-нашему регистрация или прописка.',
      'Telling the authorities which address you live at.',
    ],
    [
      ['*meldunek* stały', 'постоянная регистрация', 'permanent registration'],
      ['termin na *meldunek*', 'срок для регистрации', 'the deadline for registering'],
      ['potwierdzenie *meldunku*', 'подтверждение регистрации', 'proof of registration'],
      ['mieszkać bez *meldunku*', 'жить без регистрации', 'to live without being registered'],
      ['kłopoty z *meldunkiem*', 'трудности с регистрацией', 'trouble with registration'],
      [
        'dwa *meldunki*, stały i czasowy',
        'две регистрации, постоянная и временная',
        'two registrations, a permanent one and a temporary one',
      ],
    ],
    [
      [
        'Czy do tej sprawy potrzebny jest *meldunek*?',
        'Нужна ли для этого дела регистрация?',
        'Do you need to be registered for this?',
      ],
      [
        '*Meldunek* możesz załatwić w urzędzie, a czasem także przez internet.',
        'Зарегистрироваться можно в учреждении, а иногда и через интернет.',
        'You can register at the office, and sometimes online too.',
      ],
      [
        'Karolina załatwiła *meldunek* w przerwie obiadowej i zdążyła jeszcze zjeść zupę.',
        'Каролина оформила регистрацию в обеденный перерыв и ещё успела съесть суп.',
        'Karolina got registered in her lunch break and still had time for soup.',
      ],
    ],
    [
      ['*meldunek* czasowy', 'временная регистрация', 'temporary registration'],
      ['załatwić *meldunek*', 'оформить регистрацию', 'to get registered'],
    ],
    [
      'Meldunek не даёт права на квартиру: это лишь запись о том, где человек живёт.',
      'Being registered at an address gives you no right to the flat.',
    ]
  ),
  'akt urodzenia': page(
    [
      'Dokument z urzędu o tym, kto, gdzie i kiedy się urodził.',
      'Документ о том, кто, где и когда родился и кто его родители.',
      'The document that says who was born, where, when and to whom.',
    ],
    [
      ['mój *akt urodzenia*', 'моё свидетельство о рождении', 'my birth certificate'],
      ['odpis *aktu urodzenia*', 'копия свидетельства о рождении', 'a copy of a birth certificate'],
      [
        'przyjść z *aktem urodzenia*',
        'прийти со свидетельством о рождении',
        'to bring a birth certificate',
      ],
      [
        'błąd w *akcie urodzenia*',
        'ошибка в свидетельстве о рождении',
        'a mistake on a birth certificate',
      ],
      [
        'tłumaczenia *aktów urodzenia*',
        'переводы свидетельств о рождении',
        'translations of birth certificates',
      ],
    ],
    [
      [
        'Odpis *aktu urodzenia* wydaje urząd stanu cywilnego.',
        'Копию свидетельства о рождении выдают в загсе.',
        'The registry office issues copies of birth certificates.',
      ],
      [
        'Zagraniczny *akt urodzenia* zwykle trzeba przetłumaczyć u tłumacza przysięgłego.',
        'Иностранное свидетельство о рождении обычно нужно переводить у присяжного переводчика.',
        'A foreign birth certificate usually needs a sworn translation.',
      ],
      [
        'Profesor szukał *aktu urodzenia* cały dzień, a ten leżał w książce jako zakładka.',
        'Профессор весь день искал свидетельство о рождении, а оно служило закладкой в книге.',
        'The professor hunted for his birth certificate all day, and it was marking his place in a book.',
      ],
    ],
    [
      [
        'odpis skrócony *aktu urodzenia*',
        'краткий вариант свидетельства о рождении',
        'a short-form birth certificate',
      ],
      [
        'odpis zupełny *aktu urodzenia*',
        'полный вариант свидетельства о рождении',
        'a full birth certificate',
      ],
    ],
    [
      'Сама запись хранится в загсе, а на руки выдают odpis: skrócony (краткий) или zupełny (полный).',
      'The record itself stays at the registry office. What you are given is an odpis: skrócony (short) or zupełny (full).',
    ]
  ),
  tożsamość: page(
    [
      'To, kim ktoś jest. W urzędzie sprawdza się ją z dokumentu ze zdjęciem.',
      'То, кем человек является. В учреждении это проверяют по документу с фотографией.',
      'Who somebody is. At an office it is checked against a document with a photo.',
    ],
    [
      ['moja *tożsamość*', 'моя личность', 'my identity'],
      ['sprawdzić *tożsamość*', 'проверить личность', 'to check somebody’s identity'],
      ['dowód *tożsamości*', 'удостоверение личности', 'proof of identity'],
      [
        'posługiwać się cudzą *tożsamością*',
        'выдавать себя за другого человека',
        'to use somebody else’s identity',
      ],
      [
        'ustalić *tożsamość* kierowcy',
        'установить личность водителя',
        'to establish the driver’s identity',
      ],
    ],
    [
      [
        'Proszę przynieść dokument ze zdjęciem, który potwierdza *tożsamość*.',
        'Принесите документ с фотографией, удостоверяющий личность.',
        'Please bring a photo document that proves who you are.',
      ],
      [
        'Autor anonimowej kartki nie zdradził swojej *tożsamości*, ale kartka pachniała drożdżami.',
        'Автор анонимной записки не раскрыл своей личности, но записка пахла дрожжевым тестом.',
        'The writer of the anonymous note didn’t reveal their identity, but the note smelled of yeast dough.',
      ],
      [
        'Nie wysyłaj nikomu skanu dowodu, bo łatwo o kradzież *tożsamości*.',
        'Не отправляй никому скан удостоверения: личные данные легко украсть.',
        'Don’t send anyone a scan of your ID card: identity theft is easy.',
      ],
    ],
    [
      ['potwierdzić *tożsamość*', 'подтвердить личность', 'to confirm your identity'],
      ['kradzież *tożsamości*', 'кража личных данных', 'identity theft'],
    ],
    [
      'Это «личность» только по документам. Яркая личность как человек – osobowość или postać.',
      'Tożsamość is identity. A strong personality is osobowość.',
    ]
  ),
  cudzoziemiec: page(
    [
      'Ktoś, kto mieszka w danym kraju albo go odwiedza, a nie ma jego obywatelstwa.',
      'Тот, кто живёт в стране или приехал в неё, не имея её гражданства.',
      'Somebody in a country who is not one of its citizens.',
    ],
    [
      ['każdy *cudzoziemiec*', 'каждый иностранец', 'every foreigner'],
      ['pomóc *cudzoziemcowi*', 'помочь иностранцу', 'to help a foreigner'],
      ['wniosek *cudzoziemca*', 'заявление иностранца', 'a foreigner’s application'],
      ['*cudzoziemcy* w Polsce', 'иностранцы в Польше', 'foreigners in Poland'],
      ['kurs dla *cudzoziemców*', 'курс для иностранцев', 'a course for foreigners'],
    ],
    [
      [
        'Wydział do spraw *cudzoziemców* jest w urzędzie wojewódzkim.',
        'Отдел по делам иностранцев находится в воеводском управлении.',
        'The foreigners’ department is at the voivodeship office.',
      ],
      [
        'Jako *cudzoziemiec* muszę pilnować daty na karcie pobytu.',
        'Как иностранцу мне нужно следить за датой на карте побыта.',
        'As a foreigner I have to watch the date on my residence card.',
      ],
      [
        'Dzejson uczy *cudzoziemców* mówić „grzywka”, a potem i tak dogadują się na migi.',
        'Джейсон учит иностранцев говорить «чёлка», но в итоге всё равно объясняются жестами.',
        'Dzejson teaches foreigners to say “fringe” in Polish, and then they end up talking with their hands anyway.',
      ],
    ],
    [
      [
        'wydział do spraw *cudzoziemców*',
        'отдел по делам иностранцев',
        'the foreigners’ department',
      ],
      ['obsługa *cudzoziemców*', 'приём иностранцев', 'services for foreigners'],
    ],
    [
      'Cudzy – чужой, но cudzoziemiec – не «чужестранец» из сказки, а обычное слово в документах.',
      'Cudzoziemiec is the usual word in official papers; obcokrajowiec is its everyday twin.',
    ]
  ),
  pełnomocnictwo: page(
    [
      'Pismo, które pozwala innej osobie załatwić coś w twoim imieniu.',
      'Бумага, по которой другой человек может действовать от вашего имени.',
      'A paper that lets another person act on your behalf.',
    ],
    [
      ['pisemne *pełnomocnictwo*', 'письменная доверенность', 'a written power of attorney'],
      ['nie mam *pełnomocnictwa*', 'у меня нет доверенности', 'I have no power of attorney'],
      ['przyjść z *pełnomocnictwem*', 'прийти с доверенностью', 'to come with a power of attorney'],
      [
        'podpis na *pełnomocnictwie*',
        'подпись на доверенности',
        'the signature on the power of attorney',
      ],
      ['wzory *pełnomocnictw*', 'образцы доверенностей', 'sample powers of attorney'],
    ],
    [
      [
        'Czy paczkę może odebrać mąż, jeśli ma *pełnomocnictwo*?',
        'Может ли муж получить посылку, если у него есть доверенность?',
        'Can my husband collect the parcel if he has a power of attorney?',
      ],
      [
        'Teodor przyniósł *pełnomocnictwo*, kopię, drugą kopię i kopię na wszelki wypadek.',
        'Теодор принёс доверенность, копию, вторую копию и копию на всякий случай.',
        'Teodor brought the power of attorney, a copy, a second copy and a copy just in case.',
      ],
      [
        'Za złożenie *pełnomocnictwa* czasem trzeba wnieść opłatę.',
        'За подачу доверенности иногда нужно платить пошлину.',
        'Submitting a power of attorney sometimes costs a fee.',
      ],
    ],
    [
      ['udzielić *pełnomocnictwa*', 'выдать доверенность', 'to grant a power of attorney'],
      [
        'działać na podstawie *pełnomocnictwa*',
        'действовать по доверенности',
        'to act under a power of attorney',
      ],
    ],
    [
      'Выдать доверенность – udzielić pełnomocnictwa, в родительном, или просто dać komuś pełnomocnictwo.',
      'You grant one with udzielić plus the genitive, or simply dać.',
    ]
  ),
  potwierdzić: page(
    [
      'Powiedzieć albo pokazać, że coś jest prawdą lub nadal obowiązuje.',
      'Сказать или показать, что это правда или что всё остаётся в силе.',
      'To say or show that something is true or still stands.',
    ],
    [
      ['*potwierdzić* termin', 'подтвердить дату', 'to confirm the date'],
      ['*potwierdzam* odbiór', 'подтверждаю получение', 'I confirm receipt'],
      ['bank *potwierdził* przelew', 'банк подтвердил перевод', 'the bank confirmed the transfer'],
      ['*potwierdź* hasło', 'подтверди пароль', 'confirm your password'],
      ['to *potwierdza* moje słowa', 'это подтверждает мои слова', 'this bears out what I said'],
    ],
    [
      [
        'Czy może pan *potwierdzić*, że mój wniosek dotarł?',
        'Вы можете подтвердить, что моё заявление дошло?',
        'Can you confirm that my application has arrived?',
      ],
      [
        'Świadek *potwierdził*, że pan Rudek śpi, a pan Rudek potwierdził to chrapaniem.',
        'Свидетель подтвердил, что Рудек спит, а Рудек подтвердил это храпом.',
        'A witness confirmed that Rudek was asleep, and Rudek confirmed it by snoring.',
      ],
      [
        'Rezerwację trzeba *potwierdzać* dzień wcześniej.',
        'Бронь нужно подтверждать за день.',
        'Bookings have to be confirmed a day in advance.',
      ],
    ],
    [
      ['*potwierdzić* obecność', 'подтвердить участие', 'to confirm you’ll attend'],
      ['*potwierdzić* tożsamość', 'подтвердить личность', 'to confirm your identity'],
    ]
  ),
  koperta: page(
    [
      'Papierowe opakowanie na list, z adresem na wierzchu.',
      'Бумажная обёртка для письма, с адресом снаружи.',
      'A paper cover for a letter, with the address on the front.',
    ],
    [
      ['biała *koperta*', 'белый конверт', 'a white envelope'],
      ['otworzyć *kopertę*', 'вскрыть конверт', 'to open an envelope'],
      ['adres na *kopercie*', 'адрес на конверте', 'the address on the envelope'],
      ['paczka *kopert*', 'пачка конвертов', 'a pack of envelopes'],
      ['szuflada z *kopertami*', 'ящик с конвертами', 'a drawer of envelopes'],
    ],
    [
      [
        'Napisz adres na *kopercie* dużymi literami.',
        'Напиши адрес на конверте крупными буквами.',
        'Write the address on the envelope in big letters.',
      ],
      [
        'Szarlotka schowała przepis do *koperty* i napisała na niej „rachunki”, żeby nikt nie zajrzał.',
        'Шарлотка спрятала рецепт в конверт и написала «счета», чтобы никто не заглянул.',
        'Szarlotka put the recipe in an envelope and wrote “bills” on it so that nobody would look.',
      ],
      [
        'Poproszę *kopertę* i znaczek na list do Hiszpanii.',
        'Дайте, пожалуйста, конверт и марку для письма в Испанию.',
        'An envelope and a stamp for a letter to Spain, please.',
      ],
    ],
    [
      ['zakleić *kopertę*', 'заклеить конверт', 'to seal an envelope'],
      ['*koperta* z okienkiem', 'конверт с окошком', 'a window envelope'],
    ],
    [
      'На парковке koperta – это зарезервированное место, размеченное на асфальте крест-накрест. Просто так там не встанешь.',
      'In a car park a koperta is a reserved space marked with a cross on the ground. Don’t just park there.',
    ]
  ),
  'list polecony': page(
    [
      'List, który dostaje numer, a adresat zwykle musi podpisać, że go odebrał.',
      'Письмо с номером: его можно отследить, а получатель обычно расписывается.',
      'A tracked letter that the person receiving it usually has to sign for.',
    ],
    [
      [
        'awizowany *list polecony*',
        'заказное письмо с извещением',
        'a registered letter waiting at the post office',
      ],
      ['nadać *list polecony*', 'отправить заказное письмо', 'to send a registered letter'],
      ['odbiór *listu poleconego*', 'получение заказного письма', 'collecting a registered letter'],
      [
        'pójść na pocztę z *listem poleconym*',
        'пойти на почту с заказным письмом',
        'to go to the post office with a registered letter',
      ],
      ['dwa *listy polecone*', 'два заказных письма', 'two registered letters'],
    ],
    [
      [
        'Ile kosztuje *list polecony* za granicę?',
        'Сколько стоит заказное письмо за границу?',
        'How much is a registered letter abroad?',
      ],
      [
        'Potwierdzenie nadania *listu poleconego* lepiej zachować.',
        'Квитанцию об отправке заказного письма лучше сохранить.',
        'Keep the proof of posting for a registered letter.',
      ],
      [
        'Profesor wysłał *list polecony* sam do siebie i bardzo się ucieszył, kiedy doszedł.',
        'Профессор отправил заказное письмо самому себе и очень обрадовался, когда оно дошло.',
        'The professor sent himself a registered letter and was delighted when it arrived.',
      ],
    ],
    [
      ['wysłać *listem poleconym*', 'отправить заказным письмом', 'to send by registered post'],
      ['odebrać *list polecony*', 'получить заказное письмо', 'to collect a registered letter'],
    ],
    [
      '«Заказное письмо» – list polecony, а не zamówiony. Склоняются оба слова: listu poleconego, listem poleconym.',
      'Both words change: list polecony, listu poleconego, listem poleconym.',
    ]
  ),
  awizo: page(
    [
      'Kartka z informacją, że list albo paczka czeka na poczcie.',
      'Листок о том, что письмо или посылка ждёт на почте.',
      'A slip telling you that a letter or parcel is waiting at the post office.',
    ],
    [
      ['*awizo* w skrzynce', 'извещение в ящике', 'a slip in the letterbox'],
      ['termin z *awiza*', 'срок, указанный в извещении', 'the date on the slip'],
      [
        'pójść na pocztę z *awizem*',
        'пойти на почту с извещением',
        'to go to the post office with the slip',
      ],
      ['kod na *awizie*', 'код на извещении', 'the code on the slip'],
      ['stos starych *awiz*', 'стопка старых извещений', 'a pile of old slips'],
    ],
    [
      [
        'Weź *awizo* i dowód, to wydadzą ci przesyłkę.',
        'Возьми извещение и удостоверение, и тебе выдадут отправление.',
        'Take the slip and your ID and they’ll hand it over.',
      ],
      [
        'Nie wyrzucaj *awiza*, nawet jeśli nie czekasz na żaden list.',
        'Не выбрасывай извещение, даже если не ждёшь никаких писем.',
        'Don’t throw the slip away, even if you aren’t expecting any letters.',
      ],
      [
        'Pies Dzejsona zjadł *awizo*, więc na poczcie trzeba było długo tłumaczyć.',
        'Пёс Джейсона съел извещение, так что на почте пришлось долго объясняться.',
        'Dzejson’s dog ate the slip, so there was a lot of explaining to do at the post office.',
      ],
    ],
    [
      ['zostawić *awizo*', 'оставить извещение', 'to leave a slip'],
      ['powtórne *awizo*', 'повторное извещение', 'a second notice'],
    ],
    [
      'Если официальное письмо не забрать вовремя, его всё равно могут считать вручённым.',
      'An official letter you fail to collect in time may still count as delivered.',
    ]
  ),
  numerek: page(
    [
      'Mała kartka z numerem, który mówi, kiedy będzie twoja kolej.',
      'Бумажка с номером, по которой понятно, когда подойдёт твоя очередь.',
      'A slip with a number that tells you when it is your turn.',
    ],
    [
      ['mój *numerek*', 'мой талончик', 'my ticket'],
      ['nie mam *numerka*', 'у меня нет талончика', 'I haven’t got a ticket'],
      ['stać z *numerkiem*', 'стоять с талончиком', 'to stand holding a ticket'],
      ['godzina na *numerku*', 'время на талончике', 'the time on the ticket'],
      ['brakuje *numerków*', 'талончиков не хватает', 'the tickets have run out'],
    ],
    [
      [
        'Który *numerek* jest teraz obsługiwany?',
        'Какой номер сейчас обслуживают?',
        'Which number is being served now?',
      ],
      [
        'Karolina wzięła *numerek*, poszła na kawę, wróciła i okazało się, że jej kolej minęła.',
        'Каролина взяла талончик, сходила за кофе, вернулась, а её очередь уже прошла.',
        'Karolina took a ticket, went for coffee, came back and found she had missed her turn.',
      ],
      [
        '*Numerki* do tego okienka kończą się już przed południem.',
        'Талончики в это окно заканчиваются ещё до полудня.',
        'Tickets for this counter run out before noon.',
      ],
    ],
    [
      ['wziąć *numerek*', 'взять талончик', 'to take a ticket'],
      ['*numerek* do lekarza', 'талон к врачу', 'a doctor’s appointment slot'],
    ],
    [
      'Польское talon – это купон на скидку или товар. В очереди берут numerek.',
      'In a queue you take a numerek. A talon is a voucher.',
    ]
  ),
  odrzucić: page(
    [
      'Nie zgodzić się na coś: na prośbę, pomysł albo wniosek.',
      'Не согласиться на что-то: на просьбу, идею или заявление.',
      'To say no to something: a request, an idea or an application.',
    ],
    [
      ['*odrzucić* propozycję', 'отклонить предложение', 'to turn down a proposal'],
      ['*odrzucili* mój wniosek', 'мне отклонили заявление', 'they rejected my application'],
      ['bank *odrzuca* kartę', 'банк отклоняет карту', 'the bank declines the card'],
      ['nie *odrzucaj* połączenia', 'не сбрасывай звонок', 'don’t decline the call'],
      ['*odrzucę* tę ofertę', 'я отвергну это предложение', 'I’ll reject this offer'],
    ],
    [
      [
        'Urząd może *odrzucić* wniosek i musi wtedy wyjaśnić dlaczego.',
        'Учреждение может отклонить заявление и тогда должно объяснить почему.',
        'An office may reject an application, and then it has to explain why.',
      ],
      [
        'Bociana *odrzuciła* rolę żaby, choć kostium był bardzo twarzowy.',
        'Бочана отказалась от роли лягушки, хотя костюм ей очень шёл.',
        'Bociana turned down the part of a frog, though the costume really suited her.',
      ],
      [
        'Jeśli system *odrzuca* hasło, sprawdź, czy nie masz włączonych wielkich liter.',
        'Если система не принимает пароль, проверь, не включены ли заглавные буквы.',
        'If the system rejects your password, check whether caps lock is on.',
      ],
    ],
    [
      ['*odrzucić* wniosek', 'отклонить заявление', 'to reject an application'],
      ['*odrzucić* zaproszenie', 'отклонить приглашение', 'to decline an invitation'],
    ]
  ),
  wymagać: page(
    [
      'Coś jest potrzebne, żeby się udało. Albo ktoś chce, żebyś to zrobił.',
      'Без этого не получится. Или кто-то настаивает, чтобы это было сделано.',
      'It can’t be done without this, or somebody insists on it.',
    ],
    [
      ['to *wymaga* czasu', 'это требует времени', 'this takes time'],
      ['przepisy *wymagają* zgody', 'правила требуют согласия', 'the rules require consent'],
      ['szef dużo *wymaga*', 'начальник многого требует', 'the boss is very demanding'],
      ['nigdy tego nie *wymagałam*', 'я этого никогда не требовала', 'I never asked for that'],
      ['*wymagamy* zaliczki', 'мы требуем предоплату', 'we require an advance payment'],
      ['czego pani ode mnie *wymaga*?', 'чего вы от меня требуете?', 'what do you expect of me?'],
    ],
    [
      [
        'Ta sprawa *wymaga* osobistej wizyty w urzędzie.',
        'Это дело требует личного визита в учреждение.',
        'This matter requires a visit to the office in person.',
      ],
      [
        'Teodor *wymaga* od siebie tak dużo, że nawet listę zakupów poprawia dwa razy.',
        'Теодор так требователен к себе, что даже список покупок переписывает дважды.',
        'Teodor is so hard on himself that he revises even his shopping list twice.',
      ],
      [
        'Nauka języka *wymaga* cierpliwości.',
        'Изучение языка требует терпения.',
        'Learning a language takes patience.',
      ],
    ],
    [
      ['*wymagać* cierpliwości', 'требовать терпения', 'to call for patience'],
      ['*wymagać* naprawy', 'нуждаться в ремонте', 'to need repair'],
    ],
    [
      'После wymagać – родительный: wymaga podpisu. Потребовать деньги назад – это уже żądać zwrotu.',
      'Wymagać takes the genitive: wymaga podpisu.',
    ]
  ),
  niezbędny: page(
    [
      'Taki, bez którego nie da się czegoś zrobić.',
      'Такой, без которого дело не сделать.',
      'Something you cannot do without.',
    ],
    [
      ['*niezbędny* dokument', 'необходимый документ', 'an essential document'],
      ['*niezbędne* załączniki', 'необходимые приложения', 'the required enclosures'],
      ['brak *niezbędnych* danych', 'нехватка необходимых данных', 'a lack of necessary details'],
      ['zebrać *niezbędną* kwotę', 'собрать необходимую сумму', 'to raise the amount needed'],
    ],
    [
      [
        'Do złożenia wniosku *niezbędny* jest podpis.',
        'Для подачи заявления необходима подпись.',
        'A signature is essential when you submit the application.',
      ],
      [
        'Profesor spakował tylko *niezbędne* rzeczy: dziewięć książek i jedną skarpetkę.',
        'Профессор взял только самое необходимое: девять книг и один носок.',
        'The professor packed only the essentials: nine books and one sock.',
      ],
      [
        'Czy okulary są *niezbędne* do tego badania?',
        'Очки обязательно нужны для этого обследования?',
        'Are glasses essential for this examination?',
      ],
    ],
    [
      ['*niezbędne* minimum', 'необходимый минимум', 'the bare minimum'],
      ['okazać się *niezbędnym*', 'оказаться необходимым', 'to prove essential'],
    ],
    [
      'Слово состоит из nie и zbędny, «лишний»: то, что niezbędne, лишним не бывает.',
      'Zbędny means superfluous, so niezbędny is what you can’t do without.',
    ]
  ),
  pobyt: page(
    [
      'Czas, który ktoś spędza w jakimś miejscu albo kraju.',
      'Время, которое человек проводит где-то: в гостинице, городе или стране.',
      'The time somebody spends in a place or a country.',
    ],
    [
      ['miły *pobyt*', 'приятное пребывание', 'a pleasant stay'],
      ['cel *pobytu*', 'цель пребывания', 'the purpose of your stay'],
      ['karta *pobytu*', 'карта побыта, вид на жительство', 'a residence card'],
      ['rachunek za *pobyt*', 'счёт за проживание', 'the bill for the stay'],
      ['przed *pobytem* w szpitalu', 'перед тем как лечь в больницу', 'before a stay in hospital'],
      ['po *pobycie* w górach', 'после отдыха в горах', 'after a stay in the mountains'],
    ],
    [
      [
        'Życzymy państwu miłego *pobytu*!',
        'Желаем вам приятного отдыха!',
        'We wish you a pleasant stay!',
      ],
      [
        'Po tygodniu *pobytu* u babci Dzejson nie dopiął kurtki.',
        'После недели у бабушки Джейсон не смог застегнуть куртку.',
        'After a week at his grandmother’s, Dzejson couldn’t zip up his jacket.',
      ],
      [
        'Wniosek o *pobyt* czasowy trzeba złożyć, zanim skończy się obecny.',
        'Заявление на временное пребывание нужно подать до окончания нынешнего.',
        'You must apply for temporary residence before your current one runs out.',
      ],
    ],
    [
      ['przedłużyć *pobyt*', 'продлить пребывание', 'to extend your stay'],
      ['*pobyt* czasowy', 'временное пребывание', 'temporary residence'],
    ]
  ),
  odwołanie: page(
    [
      'Pismo, w którym prosisz wyższy urząd, żeby jeszcze raz sprawdził decyzję. Też: odwołanie lotu.',
      'Просьба к вышестоящей инстанции пересмотреть решение. А ещё отмена, например рейса.',
      'A request for a higher body to look at a decision again. Also a cancellation.',
    ],
    [
      ['moje *odwołanie*', 'моя апелляция', 'my appeal'],
      ['termin na *odwołanie*', 'срок для обжалования', 'the deadline for appealing'],
      ['wzór *odwołania*', 'образец апелляции', 'a sample appeal'],
      ['czekać z *odwołaniem*', 'тянуть с апелляцией', 'to put off appealing'],
      ['informacja o *odwołaniu*', 'сообщение об отмене', 'a notice of cancellation'],
      ['*odwołanie* lotu', 'отмена рейса', 'the cancellation of a flight'],
    ],
    [
      [
        '*Odwołanie* od decyzji trzeba złożyć w terminie, który jest w niej podany.',
        'Обжаловать решение нужно в срок, который в нём указан.',
        'An appeal has to be lodged within the time stated in the decision.',
      ],
      [
        'Karolina ogłosiła *odwołanie* koncertu i przez godzinę odbierała telefony.',
        'Каролина объявила об отмене концерта и потом час отвечала на звонки.',
        'Karolina announced that the concert was off and then answered the phone for an hour.',
      ],
      [
        'Po moim *odwołaniu* urząd zmienił zdanie.',
        'После моей апелляции учреждение изменило решение.',
        'After my appeal the office changed its mind.',
      ],
    ],
    [
      ['złożyć *odwołanie*', 'подать апелляцию', 'to lodge an appeal'],
      ['*odwołanie* od decyzji', 'обжалование решения', 'an appeal against a decision'],
    ],
    [
      '«Обжалование чего-то» – odwołanie od с родительным: od decyzji, а не na decyzję.',
      'You appeal with od: odwołanie od decyzji.',
    ]
  ),
  nieważny: page(
    [
      'Taki, który już nie działa, bo minął termin. Albo taki, który się nie liczy.',
      'Тот, что больше не действует, потому что вышел срок. Или тот, что не имеет значения.',
      'No longer valid because its time is up, or simply not mattering.',
    ],
    [
      ['*nieważny* bilet', 'недействительный билет', 'an invalid ticket'],
      ['*nieważna* karta', 'недействующая карта', 'an expired card'],
      ['z *nieważnym* dowodem', 'с просроченным удостоверением', 'with an expired ID card'],
      [
        'oddać *nieważne* dokumenty',
        'сдать недействительные документы',
        'to hand in invalid documents',
      ],
      ['to już *nieważne*', 'это уже неважно', 'it doesn’t matter any more'],
    ],
    [
      [
        'Podpis pod takim pismem może być *nieważny*.',
        'Подпись под таким письмом может оказаться недействительной.',
        'A signature on a paper like that may not be valid.',
      ],
      [
        'Kupon z cukierni jest *nieważny* od wtorku, a Teodor zauważył to w środę.',
        'Купон из кондитерской недействителен со вторника, а Теодор заметил это в среду.',
        'The cake shop voucher expired on Tuesday, and Teodor noticed on Wednesday.',
      ],
      [
        '*Nieważne*, kto zaczął, ważne, kto posprząta.',
        'Неважно, кто начал, важно, кто уберёт.',
        'Never mind who started it; what matters is who tidies up.',
      ],
    ],
    [
      ['*nieważny* paszport', 'недействительный паспорт', 'an invalid passport'],
      ['*nieważne*, co mówią', 'неважно, что говорят', 'never mind what people say'],
    ],
    [
      'Ważny bilet – не «важный», а действительный. Поэтому nieważny – и «недействительный», и «неважный».',
      'Ważny bilet is a valid ticket, so nieważny can mean both invalid and unimportant.',
    ]
  ),
  rejestracja: page(
    [
      'Okienko w przychodni, gdzie zapisują do lekarza. Także numer samochodu na tablicy.',
      'Окошко в поликлинике, где записывают к врачу. А ещё номер машины на табличке.',
      'The desk at a clinic where they book you in to see a doctor. Also the number on a car’s plate.',
    ],
    [
      ['zadzwonić do *rejestracji*', 'позвонить в регистратуру', 'to ring the clinic’s front desk'],
      [
        '*rejestracja* czynna od siódmej',
        'регистратура работает с семи',
        'the registration desk is open from seven',
      ],
      [
        'samochód z warszawską *rejestracją*',
        'машина с варшавскими номерами',
        'a car with Warsaw plates',
      ],
      [
        'zapisz *rejestrację* tego auta',
        'запиши номер этой машины',
        'write down that car’s number',
      ],
      [
        'po *rejestracji* przyjdzie mail',
        'после регистрации придёт письмо',
        'you’ll get an email once you’ve registered',
      ],
    ],
    [
      [
        '*Rejestracja* jest na parterze, a gabinety na pierwszym piętrze.',
        'Регистратура на первом этаже, а кабинеты на втором.',
        'The registration desk is on the ground floor and the doctors’ rooms are on the first.',
      ],
      [
        'Po *rejestracji* widać, że są z Krakowa, a po parkowaniu, że się spieszyli.',
        'По номерам видно, что они из Кракова, а по парковке – что спешили.',
        'You can tell from the plates that they’re from Kraków, and from the parking that they were in a hurry.',
      ],
      [
        'W *rejestracji* zapytali Teodora o wiek, a on podał go co do dnia.',
        'В регистратуре Теодора спросили, сколько ему лет, и он ответил с точностью до дня.',
        'At the registration desk they asked Teodor his age, and he gave it to them to the day.',
      ],
    ],
    [
      ['*rejestracja* samochodu', 'регистрация автомобиля', 'car registration'],
      ['*rejestracja* do lekarza', 'запись к врачу', 'booking a doctor’s appointment'],
    ],
    [
      'Не всякая «регистрация» – rejestracja: по адресу – zameldowanie, на рейс – odprawa.',
      'Registering your address is zameldowanie, and checking in for a flight is odprawa.',
    ]
  ),
  zameldowanie: page(
    [
      'Urzędowa informacja, pod jakim adresem mieszkasz: na stałe albo na pewien czas.',
      'Официальная запись о том, по какому адресу человек живёт: постоянно или временно.',
      'The official record of the address where you live, permanently or for a time.',
    ],
    [
      ['*zameldowanie* na pobyt stały', 'постоянная регистрация', 'permanent registration'],
      [
        'zaświadczenie o *zameldowaniu*',
        'справка о регистрации',
        'proof of your registered address',
      ],
      [
        'mieszkać bez *zameldowania*',
        'жить без прописки',
        'to live somewhere without being registered',
      ],
      ['poczekać z *zameldowaniem*', 'подождать с регистрацией', 'to put off registering'],
      [
        '*zameldowanie* w hotelu od czternastej',
        'заселение в отель с двух часов',
        'hotel check-in from two o’clock',
      ],
    ],
    [
      [
        'We wniosku trzeba podać adres *zameldowania* i adres do korespondencji.',
        'В заявлении нужно указать адрес регистрации и адрес для переписки.',
        'On the form you have to give your registered address and your mailing address.',
      ],
      [
        'Samo *zameldowanie* nic nie kosztuje, płaci się tylko za niektóre zaświadczenia.',
        'Сама регистрация бесплатная, платить нужно только за некоторые справки.',
        'Registering itself is free, you only pay for some of the certificates.',
      ],
      [
        'Brat ma *zameldowanie* u rodziców, ale odwiedza tam już tylko lodówkę.',
        'Брат прописан у родителей, но навещает там уже только холодильник.',
        'My brother is still registered at our parents’ place, but the only one he visits there is the fridge.',
      ],
    ],
    [
      ['*zameldowanie* na pobyt czasowy', 'временная регистрация', 'temporary registration'],
      ['adres *zameldowania*', 'адрес регистрации', 'your registered address'],
    ],
    [
      'В разговоре чаще meldunek. И это не право жить в стране: «вид на жительство» – karta pobytu.',
      'In everyday speech it’s often meldunek. And it isn’t a residence permit: that is karta pobytu.',
    ]
  ),
  przesyłka: page(
    [
      'Wszystko, co wysyłamy pocztą albo przez kuriera: list, paczka, dokumenty.',
      'Всё, что отправляют почтой или с курьером: письмо, посылка, документы.',
      'Anything sent by post or courier: a letter, a parcel, documents.',
    ],
    [
      ['*przesyłka* polecona', 'заказное отправление', 'registered mail'],
      ['numer *przesyłki*', 'номер отправления', 'a tracking number'],
      ['nadać *przesyłkę*', 'отправить посылку', 'to send a parcel'],
      [
        'co się stało z moją *przesyłką*?',
        'что случилось с моей посылкой?',
        'what has happened to my parcel?',
      ],
      ['dwie *przesyłki* do odbioru', 'две посылки ждут получения', 'two parcels to collect'],
    ],
    [
      [
        'Gdzie mogę odebrać *przesyłkę*, jeśli kuriera nie było?',
        'Где можно забрать посылку, если курьер не приехал?',
        'Where can I collect my parcel if the courier didn’t come?',
      ],
      [
        'Bez numeru *przesyłki* na poczcie nic nie znajdą.',
        'Без номера отправления на почте ничего не найдут.',
        'Without a tracking number they won’t find anything at the post office.',
      ],
      [
        'Sąsiadka odbiera *przesyłki* dla całego piętra i zna już wszystkich kurierów po imieniu.',
        'Соседка получает посылки за весь этаж и уже знает всех курьеров по имени.',
        'My neighbour takes in parcels for the whole floor and is on first-name terms with every courier.',
      ],
    ],
    [
      ['śledzić *przesyłkę*', 'отслеживать посылку', 'to track a parcel'],
      ['*przesyłka* kurierska', 'курьерская доставка, отправление с курьером', 'a courier parcel'],
    ],
    [
      'Paczka – это коробка или пакет, а przesyłka – любое отправление, даже письмо. «Бандероль», banderola, – акцизная марка.',
      'A paczka is a box; a przesyłka is anything you send, even a letter. Banderola is the excise stamp on a bottle.',
    ]
  ),
  kurier: page(
    [
      'Ktoś, kto przywozi paczki do domu albo do firmy.',
      'Человек, который привозит посылки домой или в офис.',
      'Somebody who brings parcels to your home or your office.',
    ],
    [
      ['czekam na *kuriera*', 'жду курьера', 'I’m waiting for a courier'],
      ['wysłać paczkę *kurierem*', 'отправить посылку курьером', 'to send a parcel by courier'],
      ['podaj *kurierowi* kod', 'назови курьеру код', 'give the courier the code'],
      [
        '*kurier* będzie po południu',
        'курьер будет после обеда',
        'the courier will come in the afternoon',
      ],
      [
        '*kurierzy* mają przed świętami dużo pracy',
        'перед праздниками у курьеров много работы',
        'couriers are very busy before Christmas',
      ],
    ],
    [
      [
        'Proszę zostawić paczkę w sekretariacie, *kurier* odbierze ją przed trzecią.',
        'Оставьте посылку в секретариате, курьер заберёт её до трёх.',
        'Please leave the parcel in the secretary’s office, the courier will pick it up before three.',
      ],
      [
        'Zapłaciłam *kurierowi* kartą przy odbiorze.',
        'Я заплатила курьеру картой при получении.',
        'I paid the courier by card on delivery.',
      ],
      [
        '*Kurier* przyjeżdża do nas tak często, że pies wita go jak członka rodziny.',
        'Курьер приезжает к нам так часто, что собака встречает его как члена семьи.',
        'The courier comes so often that our dog greets him like one of the family.',
      ],
    ],
    [
      ['zamówić *kuriera*', 'вызвать курьера', 'to book a courier'],
      [
        'przesłać dokumenty *kurierem*',
        'отправить документы курьером',
        'to send documents by courier',
      ],
    ],
    [
      'Письма приносит listonosz, еду из ресторана чаще привозит dostawca. Kurier – это прежде всего посылки.',
      'Letters come with the listonosz, a takeaway usually with a dostawca. A kurier mostly brings parcels.',
    ]
  ),
  paczkomat: page(
    [
      'Metalowa szafa z wieloma skrytkami. Wpisujesz kod, skrytka się otwiera, a w środku jest paczka.',
      'Металлический шкаф со множеством ячеек: вводишь код, ячейка открывается, внутри посылка.',
      'A big metal cabinet full of little lockers. You type in a code, one opens, and your parcel is inside.',
    ],
    [
      [
        'odebrać paczkę z *paczkomatu*',
        'забрать посылку из постамата',
        'to pick up a parcel from the locker',
      ],
      [
        'paczka czeka w *paczkomacie*',
        'посылка ждёт в постамате',
        'the parcel is waiting in the locker',
      ],
      ['*paczkomat* przy stacji', 'постамат у станции', 'the parcel locker by the station'],
      [
        '*paczkomaty* są czynne całą dobę',
        'постаматы работают круглосуточно',
        'parcel lockers are open day and night',
      ],
      [
        'spotkajmy się przed *paczkomatem*',
        'давай встретимся у постамата',
        'let’s meet by the parcel locker',
      ],
    ],
    [
      [
        'Kod do *paczkomatu* przyszedł SMS-em, na odbiór mamy dwa dni.',
        'Код от постамата пришёл в эсэмэске, забрать посылку нужно в течение двух дней.',
        'The code for the parcel locker came by text, and we have two days to pick the parcel up.',
      ],
      [
        'Wybierz dostawę do *paczkomatu*, będzie taniej niż kurierem.',
        'Выбери доставку в постамат, это выйдет дешевле, чем курьером.',
        'Choose delivery to a parcel locker, it’ll be cheaper than a courier.',
      ],
      [
        'Moja skrytka w *paczkomacie* jest zawsze albo przy samej ziemi, albo pod niebem.',
        'Моя ячейка в постамате всегда или у самой земли, или под небесами.',
        'My box in the parcel locker is always either right by the ground or up in the clouds.',
      ],
    ],
    [
      [
        'nadać paczkę w *paczkomacie*',
        'отправить посылку через постамат',
        'to send a parcel from a locker',
      ],
      ['dostawa do *paczkomatu*', 'доставка в постамат', 'delivery to a parcel locker'],
    ]
  ),
  kalendarz: page(
    [
      'Kartki albo aplikacja ze wszystkimi dniami roku. Zapisujesz tam spotkania, żeby o nich pamiętać.',
      'Листки или приложение со всеми днями года. Туда записывают встречи, чтобы о них не забыть.',
      'Pages or an app with all the days of the year, where you write down appointments so as not to forget them.',
    ],
    [
      ['zapisać w *kalendarzu*', 'записать в календарь', 'to write it in your diary'],
      ['zajrzeć do *kalendarza*', 'заглянуть в календарь', 'to check your calendar'],
      ['*kalendarz* na nowy rok', 'календарь на новый год', 'a calendar for the new year'],
      [
        'pod *kalendarzem* wisi klucz',
        'под календарём висит ключ',
        'the key is hanging under the calendar',
      ],
      ['firmy rozdają *kalendarze*', 'фирмы раздают календари', 'companies give away calendars'],
    ],
    [
      [
        'Zajrzę do *kalendarza* i podam panu dwa wolne terminy.',
        'Я посмотрю в календарь и предложу вам два свободных дня.',
        'I’ll check my calendar and give you two dates that are free.',
      ],
      [
        'Według *kalendarza* jest już wiosna, a według termometru pora kupić łopatę do śniegu.',
        'По календарю уже весна, а по термометру пора покупать лопату для снега.',
        'According to the calendar it’s spring, and according to the thermometer it’s time to buy a snow shovel.',
      ],
      [
        'Teodor ma w *kalendarzu* wpisany odpoczynek: czwartek, od 17:10 do 17:25.',
        'У Теодора в календарь вписан отдых: четверг, с 17:10 до 17:25.',
        'Teodor has rest written in his calendar: Thursday, from 5:10 to 5:25 p.m.',
      ],
    ],
    [
      ['wpisać do *kalendarza*', 'внести в календарь', 'to put in the calendar'],
      ['*kalendarz* ścienny', 'настенный календарь', 'a wall calendar'],
      ['*kalendarz* adwentowy', 'адвент-календарь', 'an Advent calendar'],
    ],
    [
      '«Записать в календарь» – zapisać w kalendarzu (предложный падеж) или wpisać do kalendarza (родительный).',
      'The diary where you write about your day is a pamiętnik. Kalendarz is for dates and appointments.',
    ]
  ),
};
