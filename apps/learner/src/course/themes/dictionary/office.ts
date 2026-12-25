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
};
