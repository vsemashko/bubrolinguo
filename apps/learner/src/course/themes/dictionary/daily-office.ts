import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'urząd skarbowy': page(
    [
      'Urząd, który zajmuje się podatkami. Potocznie mówi się też „skarbówka”.',
      'Учреждение, которое занимается налогами. В разговоре его ещё называют skarbówka.',
      'A public office that deals with taxes. In everyday Polish people also call it skarbówka.',
    ],
    [
      ['iść do *urzędu skarbowego*', 'идти в налоговую', 'to go to the tax office'],
      ['pismo z *urzędu skarbowego*', 'письмо из налоговой', 'a letter from the tax office'],
      ['pracować w *urzędzie skarbowym*', 'работать в налоговой', 'to work at the tax office'],
      [
        'przystanek przed *urzędem skarbowym*',
        'остановка перед налоговой',
        'the stop outside the tax office',
      ],
      ['dwa *urzędy skarbowe*', 'две налоговые инспекции', 'two tax offices'],
    ],
    [
      [
        'Przepraszam, czy ten autobus jedzie pod *urząd skarbowy*?',
        'Извините, этот автобус идёт к налоговой?',
        'Excuse me, does this bus go to the tax office?',
      ],
      [
        'Dzwonię do *urzędu skarbowego* w sprawie zwrotu podatku.',
        'Я звоню в налоговую по поводу возврата налога.',
        'I’m calling the tax office about a tax refund.',
      ],
      [
        'Spotkajmy się przed *urzędem skarbowym*. Obok jest świetna cukiernia.',
        'Встретимся перед налоговой. Рядом отличная кондитерская.',
        'Let’s meet outside the tax office. There’s a great cake shop next door.',
      ],
    ],
    [
      [
        'właściwy *urząd skarbowy*',
        'соответствующая налоговая инспекция',
        'the relevant tax office',
      ],
      ['adres *urzędu skarbowego*', 'адрес налоговой', 'the address of the tax office'],
    ],
    [
      'Куда идём? Do urzędu skarbowego. Где мы? W urzędzie skarbowym. Падеж меняется у обоих слов.',
      'Use do urzędu skarbowego for the destination and w urzędzie skarbowym for the location. Both words change their endings.',
    ]
  ),
  'pobrać numerek': page(
    [
      'Wziąć z automatu bilet z numerem, żeby wiedzieć, kiedy przyjdzie nasza kolej.',
      'Взять в автомате талончик с номером, чтобы узнать, когда подойдёт очередь.',
      'To take a numbered ticket from a machine so you know when it’s your turn.',
    ],
    [
      [
        'gdzie można *pobrać numerek*?',
        'где можно взять талончик?',
        'where can I get a queue ticket?',
      ],
      [
        '*pobieram numerek* z automatu',
        'беру талончик в автомате',
        'I’m taking a ticket from the machine',
      ],
      ['już *pobrałem numerek*', 'я уже взял талончик', 'I’ve already taken a ticket'],
      ['*pobierzemy numerek* na dole', 'возьмём талончик внизу', 'we’ll get a ticket downstairs'],
      ['proszę *pobrać numerek*', 'возьмите, пожалуйста, талончик', 'please take a ticket'],
    ],
    [
      [
        'Czy do odbioru dokumentów też trzeba *pobrać numerek*?',
        'Чтобы забрать документы, тоже нужно взять талончик?',
        'Do I need a ticket to collect documents too?',
      ],
      [
        '*Pobrałam numerek*, a automat wydrukował mi trzy takie same bilety.',
        'Я взяла талончик, а автомат выдал три одинаковых.',
        'I took a number and the machine printed three identical tickets.',
      ],
      [
        'Ja *pobiorę numerek*, a ty poszukaj dwóch wolnych miejsc.',
        'Я возьму талончик, а ты поищи два свободных места.',
        'I’ll take a number and you can look for two free seats.',
      ],
    ],
    [
      [
        '*pobrać numerek* przy wejściu',
        'взять талончик у входа',
        'to take a ticket by the entrance',
      ],
      [
        '*pobrać numerek* do kasy',
        'взять талончик в очередь в кассу',
        'to take a ticket for the cashier’s queue',
      ],
    ],
    [
      'На экране автомата часто пишут „Pobierz numerek”. В разговоре естественно и wziąć numerek.',
      'A ticket machine may say „Pobierz numerek”. In conversation, wziąć numerek is common too.',
    ]
  ),
  'kto jest ostatni': page(
    [
      'Pytasz, za kim stanąć, gdy nie widać końca kolejki.',
      'Так спрашивают, за кем занять очередь, если непонятно, где она заканчивается.',
      'You ask this to find out who to stand behind when you can’t see the end of the queue.',
    ],
    [
      ['przepraszam, *kto jest ostatni*?', 'извините, кто последний?', 'excuse me, who’s last?'],
      ['*kto jest ostatni* w kolejce?', 'кто последний в очереди?', 'who’s last in the queue?'],
      [
        '*kto jest ostatni* do kasy?',
        'кто последний в кассу?',
        'who’s last in line for the cashier?',
      ],
      [
        '*kto jest ostatni* do lekarza?',
        'кто последний к врачу?',
        'who’s last in the queue to see the doctor?',
      ],
    ],
    [
      [
        '*Kto jest ostatni*? – Ja. – Dziękuję, to ja za panem.',
        'Кто последний? — Я. — Спасибо, тогда я за вами.',
        'Who’s last? – I am. – Thanks, I’ll stand behind you.',
      ],
      [
        'Wszyscy siedzą pod ścianą, więc pytam, *kto jest ostatni*.',
        'Все сидят у стены, поэтому я спрашиваю, кто последний.',
        'Everyone is sitting along the wall, so I ask who’s last.',
      ],
      [
        'Karolina zapytała, *kto jest ostatni*, i trzy osoby podniosły ręce.',
        'Каролина спросила, кто последний, и трое подняли руки.',
        'Karolina asked who was last and three people raised their hands.',
      ],
    ],
    [
      [
        'a *kto jest ostatni* do tego okienka?',
        'а кто последний к этому окошку?',
        'and who’s last in line for this counter?',
      ],
      ['zapytać, *kto jest ostatni*', 'спросить, кто последний', 'to ask who’s last'],
    ],
    [
      'Чтобы вежливо обозначить своё место в очереди, скажи „To ja za panią” женщине или „To ja za panem” мужчине.',
      'To say you’re next after somebody, use „To ja za panią” to a woman or „To ja za panem” to a man.',
    ]
  ),
  'do którego okienka mam podejść': page(
    [
      'Pytasz, przy którym okienku ktoś zajmie się twoją sprawą.',
      'Так спрашивают, к какому окошку подойти со своим вопросом.',
      'You ask which counter handles the matter you’ve come about.',
    ],
    [
      [
        '*do którego okienka mam podejść* z wnioskiem?',
        'к какому окошку мне подойти с заявлением?',
        'which counter should I take my application to?',
      ],
      [
        '*do którego okienka mam podejść* po odbiór?',
        'к какому окошку мне подойти за документом?',
        'which counter should I go to for collection?',
      ],
      [
        '*do którego okienka mamy podejść*?',
        'к какому окошку нам подойти?',
        'which counter should we go to?',
      ],
      [
        '*do którego okienka podejść* z tym pismem?',
        'к какому окошку подойти с этим письмом?',
        'which counter do I go to with this letter?',
      ],
    ],
    [
      [
        'Dzień dobry, *do którego okienka mam podejść* w sprawie meldunku?',
        'Здравствуйте, к какому окошку мне подойти по поводу регистрации по месту жительства?',
        'Hello, which counter should I go to about registering my address?',
      ],
      [
        'Nie wiem, *do którego okienka mam podejść*. Mój numer zniknął z tablicy.',
        'Не знаю, к какому окошку подойти. Мой номер исчез с табло.',
        'I don’t know which counter to go to. My number has disappeared from the display.',
      ],
      [
        '*Do którego okienka mam podejść*? – Do tego z zieloną lampką.',
        'К какому окошку мне подойти? — К тому, где горит зелёная лампочка.',
        'Which counter should I go to? – The one with the green light.',
      ],
    ],
    [
      [
        'przepraszam, *do którego okienka mam podejść*?',
        'извините, к какому окошку мне подойти?',
        'excuse me, which counter should I go to?',
      ],
      [
        '*do którego okienka mam podejść* z numerkiem?',
        'к какому окошку подойти с талончиком?',
        'which counter do I go to with my ticket?',
      ],
    ],
    [
      'К окошку идут do okienka, а у окошка стоят przy okienku. Слово mam здесь означает «мне следует».',
      'You go do okienka and stand przy okienku. Here mam means “should I” in a question about what to do.',
    ]
  ),
  'wypełnić wniosek': page(
    [
      'Wpisać w formularzu dane, których potrzebuje osoba rozpatrująca prośbę.',
      'Вписать в бланк заявления сведения, нужные для рассмотрения просьбы.',
      'To fill in an application with the details needed to consider a request.',
    ],
    [
      ['pomóc *wypełnić wniosek*', 'помочь заполнить заявление', 'to help fill in an application'],
      [
        '*wypełniam wniosek* online',
        'заполняю заявление онлайн',
        'I’m filling in an application online',
      ],
      [
        '*wypełniła wniosek* ręcznie',
        'она заполнила заявление от руки',
        'she filled in the application by hand',
      ],
      [
        '*wypełniliśmy wniosek* razem',
        'мы вместе заполнили заявление',
        'we filled in the application together',
      ],
      ['*wypełnię wniosek* w domu', 'заполню заявление дома', 'I’ll fill in the form at home'],
    ],
    [
      [
        'Czy mogę *wypełnić wniosek* na komputerze i go wydrukować?',
        'Можно заполнить заявление на компьютере и распечатать его?',
        'Can I fill in the application on a computer and print it out?',
      ],
      [
        'Babcia *wypełniła wniosek* bez okularów. Zamiast adresu wpisała datę urodzenia.',
        'Бабушка заполнила заявление без очков. Вместо адреса написала дату рождения.',
        'Grandma filled in the form without her glasses. She put her date of birth instead of her address.',
      ],
      [
        'Kiedy *wypełniałem wniosek*, urzędnik pokazał mi, gdzie znaleźć numer dokumentu.',
        'Пока я заполнял заявление, сотрудник показал, где найти номер документа.',
        'While I was filling in the form, the official showed me where to find the document number.',
      ],
    ],
    [
      [
        '*wypełnić wniosek* o wydanie paszportu',
        'заполнить заявление на выдачу паспорта',
        'to fill in a passport application',
      ],
      [
        'poprawnie *wypełnić wniosek*',
        'правильно заполнить заявление',
        'to fill in an application correctly',
      ],
    ],
    [
      'Wypełnić wniosek — заполнить заявление, złożyć wniosek — подать его. Сначала вписываешь данные, потом передаёшь бланк.',
      'Wypełnić wniosek means filling in the form. Złożyć wniosek means submitting it.',
    ]
  ),
  rubryka: page(
    [
      'Miejsce w formularzu lub tabeli na jedną informację, na przykład datę.',
      'Поле в бланке или таблице, куда вписывают что-то одно, например дату.',
      'A space on a form or in a table for one piece of information, such as a date.',
    ],
    [
      ['pusta *rubryka*', 'пустая графа', 'a blank field'],
      ['numer *rubryki*', 'номер графы', 'the field number'],
      ['wypełnić *rubrykę*', 'заполнить графу', 'to fill in a field'],
      ['w ostatniej *rubryce*', 'в последней графе', 'in the last field'],
      ['kilka *rubryk*', 'несколько граф', 'several fields'],
    ],
    [
      [
        'Co mam wpisać w tej *rubryce*, jeśli nie mam drugiego imienia?',
        'Что мне вписать в эту графу, если у меня нет второго имени?',
        'What should I put in this field if I don’t have a middle name?',
      ],
      [
        'Proszę zostawić ostatnią *rubrykę* pustą, ja ją wypełnię.',
        'Оставьте последнюю графу пустой, я её заполню.',
        'Please leave the last field blank. I’ll fill it in.',
      ],
      [
        'W tej *rubryce* zmieściła się tylko połowa mojego adresu.',
        'В эту графу поместилась только половина моего адреса.',
        'Only half of my address fitted in this field.',
      ],
    ],
    [
      ['*rubryka* na podpis', 'поле для подписи', 'a space for a signature'],
      ['zaznaczyć właściwą *rubrykę*', 'отметить нужную графу', 'to tick the appropriate box'],
    ],
    [
      'В бумажном бланке часто говорят rubryka, в форме на сайте чаще увидишь pole. У rubryka есть и значение «рубрика в газете».',
      'Rubryka is common on paper forms. Online you’ll often see pole. Rubryka can also mean a newspaper column.',
    ]
  ),
  'drukowanymi literami': page(
    [
      'Każdą literę piszesz osobno, jak w druku. Litery nie łączą się ze sobą.',
      'Каждую букву пишут отдельно, как в печатном тексте. Буквы не соединяют.',
      'Each letter is written separately, as in print, with no joins between letters.',
    ],
    [
      ['pisać *drukowanymi literami*', 'писать печатными буквами', 'to write in block letters'],
      ['imię *drukowanymi literami*', 'имя печатными буквами', 'first name in block letters'],
      [
        'proszę *drukowanymi literami*',
        'печатными буквами, пожалуйста',
        'in block letters, please',
      ],
      [
        'wpisać adres *drukowanymi literami*',
        'вписать адрес печатными буквами',
        'to enter an address in block letters',
      ],
    ],
    [
      [
        'Czy nazwę firmy też wpisać *drukowanymi literami*?',
        'Название компании тоже вписать печатными буквами?',
        'Should I write the company name in block letters too?',
      ],
      [
        'Pani w okienku poprosiła mnie, żebym napisał adres *drukowanymi literami*.',
        'Сотрудница в окошке попросила меня написать адрес печатными буквами.',
        'The woman at the counter asked me to write the address in block letters.',
      ],
      [
        'Tata podpisał pudełko *drukowanymi literami*, żeby każdy mógł przeczytać, co jest w środku.',
        'Папа подписал коробку печатными буквами, чтобы все могли прочитать, что внутри.',
        'Dad labelled the box in block letters so everyone could read what was inside.',
      ],
    ],
    [
      [
        'wypełnić formularz *drukowanymi literami*',
        'заполнить бланк печатными буквами',
        'to complete a form in block letters',
      ],
      [
        'czytelnie, *drukowanymi literami*',
        'разборчиво, печатными буквами',
        'clearly, in block letters',
      ],
    ],
    [
      'Drukowanymi literami значит «печатными буквами». Если нужны именно заглавные, часто пишут wielkimi literami.',
      'Drukowanymi literami describes the style of writing. A request for capitals often says wielkimi literami.',
    ]
  ),
  'gdzie mam się podpisać': page(
    [
      'Chcesz wiedzieć, w którym miejscu dokumentu złożyć podpis.',
      'Так спрашивают, где именно на документе поставить подпись.',
      'You’re asking exactly where on the document to put your signature.',
    ],
    [
      [
        '*gdzie mam się podpisać* na tej stronie?',
        'где мне расписаться на этой странице?',
        'where should I sign on this page?',
      ],
      [
        'a tutaj *gdzie mam się podpisać*?',
        'а здесь где мне расписаться?',
        'and where should I sign here?',
      ],
      ['*gdzie mamy się podpisać*?', 'где нам расписаться?', 'where should we sign?'],
      ['*gdzie się podpisać*?', 'где расписаться?', 'where do I sign?'],
    ],
    [
      [
        'Czy pokaże mi pani, *gdzie mam się podpisać*?',
        'Вы не покажете, где мне расписаться?',
        'Could you show me where I should sign?',
      ],
      [
        'Na umowie są trzy kreski. *Gdzie mam się podpisać*?',
        'На договоре три линии. Где мне расписаться?',
        'There are three lines on the contract. Where should I sign?',
      ],
      [
        '*Gdzie mam się podpisać*, żeby potwierdzić odbiór kluczy?',
        'Где расписаться за получение ключей?',
        'Where do I sign to confirm I’ve received the keys?',
      ],
    ],
    [
      [
        'proszę pokazać, *gdzie mam się podpisać*',
        'покажите, где мне расписаться',
        'please show me where to sign',
      ],
      [
        'nie wiem, *gdzie mam się podpisać*',
        'не знаю, где мне расписаться',
        'I don’t know where to sign',
      ],
    ],
    [
      'Podpisać umowę — подписать договор. Podpisać się — расписаться, поставить свою подпись.',
      'Podpisać umowę means to sign a contract. Podpisać się means to put your signature down.',
    ]
  ),
  oryginał: page(
    [
      'Pierwszy, właściwy dokument, z którego można zrobić kopię.',
      'Подлинный документ, с которого можно сделать копию.',
      'The original document from which a copy can be made.',
    ],
    [
      ['pokazać *oryginał*', 'показать оригинал', 'to show the original'],
      ['kopia *oryginału*', 'копия с оригинала', 'a copy of the original'],
      ['porównać z *oryginałem*', 'сравнить с оригиналом', 'to compare with the original'],
      ['podpis na *oryginale*', 'подпись на оригинале', 'a signature on the original'],
      ['przynieść *oryginały*', 'принести оригиналы', 'to bring the originals'],
    ],
    [
      [
        'Czy mogę pokazać *oryginał* i zostawić państwu kopię?',
        'Можно показать оригинал, а у вас оставить копию?',
        'Can I show you the original and leave a copy with you?',
      ],
      [
        'Na *oryginale* dobrze widać pieczątkę, ale na skanie już nie.',
        'На оригинале печать хорошо видна, а на скане уже нет.',
        'You can clearly see the stamp on the original but not on the scan.',
      ],
      [
        'Tłumacz prosi o zdjęcie *oryginału* z obu stron.',
        'Переводчик просит сфотографировать оригинал с обеих сторон.',
        'The translator has asked for a photo of both sides of the original.',
      ],
    ],
    [
      ['*oryginał* do wglądu', 'оригинал для ознакомления', 'the original for inspection'],
      ['zgodność z *oryginałem*', 'соответствие оригиналу', 'conformity with the original'],
    ],
    [
      'Обрати внимание на написание oryginał. После r стоит y, на конце — ł.',
      'The Polish spelling has y after r and ends in ł. A copy is a kopia.',
    ]
  ),
  'czy wystarczy kopia': page(
    [
      'Pytasz, czy można przynieść lub przesłać kopię zamiast oryginału.',
      'Так уточняют, можно ли принести или отправить копию вместо оригинала.',
      'You’re asking whether you can bring or send a copy instead of the original.',
    ],
    [
      [
        '*czy wystarczy kopia* umowy?',
        'достаточно ли копии договора?',
        'will a copy of the contract do?',
      ],
      [
        '*czy wystarczy kopia* paszportu?',
        'хватит ли копии паспорта?',
        'will a copy of the passport do?',
      ],
      [
        '*czy wystarczy kopia* w telefonie?',
        'достаточно копии на телефоне?',
        'will a copy on my phone do?',
      ],
      ['*czy wystarczą kopie*?', 'копий будет достаточно?', 'will copies be enough?'],
    ],
    [
      [
        '*Czy wystarczy kopia* dyplomu, czy potrzebny jest też oryginał?',
        'Достаточно копии диплома или нужен ещё и оригинал?',
        'Will a copy of the diploma do, or do you need the original too?',
      ],
      [
        'Zapytam w szkole, *czy wystarczy kopia* zaświadczenia.',
        'Спрошу в школе, достаточно ли копии справки.',
        'I’ll ask the school whether a copy of the certificate is enough.',
      ],
      [
        'Mam zdjęcie rachunku. *Czy wystarczy kopia* w takiej formie?',
        'У меня есть фотография счёта. Подойдёт копия в таком виде?',
        'I have a photo of the bill. Will a copy in this format do?',
      ],
    ],
    [
      [
        '*czy wystarczy kopia* dokumentu?',
        'достаточно ли копии документа?',
        'will a copy of the document do?',
      ],
      [
        '*czy wystarczy kopia* w pliku PDF?',
        'подойдёт копия в формате PDF?',
        'will a PDF copy do?',
      ],
    ],
    [
      'Одна копия — wystarczy kopia, несколько — wystarczą kopie. Можно спросить короче, с вопросительной интонацией — „Wystarczy kopia?”.',
      'With one copy, say wystarczy kopia. With several, say wystarczą kopie. You can also ask „Wystarczy kopia?” with a rising tone.',
    ]
  ),
  'urząd stanu cywilnego': page(
    [
      'Urząd, w którym rejestruje się urodzenia, małżeństwa i zgony. W skrócie USC.',
      'Учреждение, где регистрируют рождения, браки и смерти. Сокращённо USC.',
      'The office that registers births, marriages and deaths. Its Polish abbreviation is USC.',
    ],
    [
      ['iść do *urzędu stanu cywilnego*', 'идти в загс', 'to go to the registry office'],
      ['ślub w *urzędzie stanu cywilnego*', 'свадьба в загсе', 'a wedding at the registry office'],
      ['pismo z *urzędu stanu cywilnego*', 'письмо из загса', 'a letter from the registry office'],
      ['przed *urzędem stanu cywilnego*', 'перед загсом', 'outside the registry office'],
    ],
    [
      [
        'Czy to jest numer do *urzędu stanu cywilnego*?',
        'Это телефон загса?',
        'Is this the number for the registry office?',
      ],
      [
        'Zapytam w *urzędzie stanu cywilnego* o odpis aktu urodzenia.',
        'Спрошу в загсе об официальной копии свидетельства о рождении.',
        'I’ll ask the registry office about an official copy of the birth certificate.',
      ],
      [
        'W drodze do *urzędu stanu cywilnego* świadek przypomniał sobie, że obrączki zostały w domu.',
        'По дороге в загс свидетель вспомнил, что кольца остались дома.',
        'On the way to the registry office, the witness remembered the rings were still at home.',
      ],
    ],
    [
      [
        'kierownik *urzędu stanu cywilnego*',
        'заведующий загсом',
        'the head of the registry office',
      ],
      ['wizyta w *urzędzie stanu cywilnego*', 'визит в загс', 'a visit to the registry office'],
    ],
    [
      'В этом названии меняется только первое слово. Сочетание stanu cywilnego остаётся неизменным.',
      'Only the first word changes when you decline the name. Stanu cywilnego stays the same.',
    ]
  ),
  odpis: page(
    [
      'Oficjalna kopia sporządzona na podstawie dokumentu lub wpisu w rejestrze.',
      'Официальная копия, составленная по документу или записи в реестре.',
      'An official copy made from a document or an entry in a register.',
    ],
    [
      ['zamówić *odpis*', 'заказать официальную копию', 'to order an official copy'],
      ['wydanie *odpisu*', 'выдача официальной копии', 'issuing an official copy'],
      ['błąd w *odpisie*', 'ошибка в официальной копии', 'an error in the official copy'],
      ['przyjść z *odpisem*', 'прийти с официальной копией', 'to bring an official copy along'],
      ['dwa *odpisy* aktu', 'две копии актовой записи', 'two official copies of a record'],
    ],
    [
      [
        'Dzień dobry, chcę zamówić *odpis* aktu małżeństwa.',
        'Здравствуйте, я хочу заказать официальную копию записи о браке.',
        'Hello, I’d like to order an official copy of my marriage record.',
      ],
      [
        'Czy w tym *odpisie* jest też nazwisko rodowe mamy?',
        'В этой копии указана и девичья фамилия мамы?',
        'Does this copy also show my mother’s maiden name?',
      ],
      [
        'W rodzinie krążą trzy wersje daty urodzenia dziadka. Sprawdzimy w *odpisie*.',
        'В семье ходят три версии даты рождения дедушки. Сверимся с выпиской.',
        'Our family has three different dates for Grandpa’s birthday. We’ll check the official copy.',
      ],
    ],
    [
      ['*odpis* skrócony', 'краткая выписка', 'a short-form copy'],
      ['*odpis* zupełny', 'полная копия записи', 'a full copy of the record'],
      [
        '*odpis* aktu urodzenia',
        'выписка из записи о рождении',
        'an official copy of a birth record',
      ],
    ],
    [
      'В загсе odpis — официальная копия записи. Обычная ксерокопия называется kserokopia или просто ksero.',
      'At the registry office, odpis is an official copy of a record. A photocopy is a kserokopia or simply ksero.',
    ]
  ),
  wnioskodawca: page(
    [
      'Osoba lub instytucja, która składa wniosek w jakiejś sprawie.',
      'Человек или организация, которые подают заявление.',
      'A person or organisation that submits an application.',
    ],
    [
      [
        '*wnioskodawca* podaje adres',
        'заявитель указывает адрес',
        'the applicant gives an address',
      ],
      ['dane *wnioskodawcy*', 'данные заявителя', 'the applicant’s details'],
      ['zapytać *wnioskodawcę*', 'спросить заявителя', 'to ask the applicant'],
      ['rozmowa z *wnioskodawcą*', 'разговор с заявителем', 'a conversation with the applicant'],
      ['lista *wnioskodawców*', 'список заявителей', 'a list of applicants'],
    ],
    [
      [
        'W polu „adres *wnioskodawcy*” mam wpisać swój adres czy adres firmy?',
        'В поле «адрес заявителя» мне указать свой адрес или адрес фирмы?',
        'Should I put my address or the company’s address in the applicant’s address field?',
      ],
      [
        'Urząd poprosił *wnioskodawcę* o nowe zdjęcie.',
        'Учреждение попросило заявителя принести новую фотографию.',
        'The office asked the applicant for a new photo.',
      ],
      [
        'O dotację stara się nasz klub. To on jest *wnioskodawcą*.',
        'На грант претендует наш клуб. Он и есть заявитель.',
        'Our club is applying for a grant. The club is the applicant.',
      ],
    ],
    [
      ['podpis *wnioskodawcy*', 'подпись заявителя', 'the applicant’s signature'],
      [
        'imię i nazwisko *wnioskodawcy*',
        'имя и фамилия заявителя',
        'the applicant’s first name and surname',
      ],
    ],
    [
      'Хотя wnioskodawca оканчивается на a, это слово мужского рода. О женщине можно сказать wnioskodawczyni.',
      'Wnioskodawca is masculine despite the final a. Wnioskodawczyni refers specifically to a female applicant.',
    ]
  ),
  pełnomocnik: page(
    [
      'Ktoś, komu inna osoba pozwoliła działać w jej imieniu.',
      'Человек, которому доверили действовать от имени другого человека или организации.',
      'Someone authorised to act on another person’s behalf.',
    ],
    [
      ['mój *pełnomocnik*', 'мой представитель по доверенности', 'my authorised representative'],
      ['dane *pełnomocnika*', 'данные представителя', 'the representative’s details'],
      [
        'przekazać *pełnomocnikowi* dokumenty',
        'передать документы представителю',
        'to hand the documents to the representative',
      ],
      [
        'zostać *pełnomocnikiem*',
        'стать доверенным лицом',
        'to become an authorised representative',
      ],
      [
        'informacje o *pełnomocniku*',
        'сведения о представителе',
        'information about the representative',
      ],
    ],
    [
      [
        'Czy mój *pełnomocnik* może odebrać pismo za mnie?',
        'Может ли мой представитель получить письмо за меня?',
        'Can my authorised representative collect the letter for me?',
      ],
      [
        'Pani w okienku pyta, czy jestem *pełnomocnikiem* właścicielki mieszkania.',
        'Сотрудница в окошке спрашивает, представляю ли я хозяйку квартиры по доверенности.',
        'The woman at the counter asks whether I’m the flat owner’s authorised representative.',
      ],
      [
        'Przed wyjazdem zostawiłam *pełnomocnikowi* klucze i teczkę z umowami.',
        'Перед отъездом я оставила представителю ключи и папку с договорами.',
        'Before leaving, I gave my representative the keys and a folder of contracts.',
      ],
    ],
    [
      [
        'działać przez *pełnomocnika*',
        'действовать через представителя',
        'to act through a representative',
      ],
      ['ustanowić *pełnomocnika*', 'назначить представителя', 'to appoint a representative'],
    ],
    [
      'Pełnomocnik — человек, а pełnomocnictwo — доверенность. О женщине говорят также pełnomocniczka.',
      'Pełnomocnik refers to the person. Pełnomocnictwo is the authorisation. A woman can be called a pełnomocniczka.',
    ]
  ),
  'dołączyć do wniosku': page(
    [
      'Dodać do wniosku coś jeszcze, na przykład zdjęcie lub kopię umowy.',
      'Добавить к заявлению что-то ещё, например фотографию или копию договора.',
      'To include something with an application, such as a photo or a copy of a contract.',
    ],
    [
      [
        'co *dołączyć do wniosku*?',
        'что приложить к заявлению?',
        'what should I attach to the application?',
      ],
      [
        '*dołączam do wniosku* skan',
        'прилагаю к заявлению скан',
        'I’m attaching a scan to the application',
      ],
      [
        '*dołączyła do wniosku* zdjęcie',
        'она приложила к заявлению фотографию',
        'she attached a photo to her application',
      ],
      [
        '*dołączymy do wniosku* umowę',
        'приложим к заявлению договор',
        'we’ll attach the contract to the application',
      ],
      [
        '*dołączali do wniosku* kopie',
        'они прилагали к заявлению копии',
        'they used to include copies with the application',
      ],
    ],
    [
      [
        'Czy mogę *dołączyć do wniosku* plik z telefonu?',
        'Можно приложить к заявлению файл с телефона?',
        'Can I attach a file from my phone to the application?',
      ],
      [
        'Pytam w urzędzie, jakie zdjęcie *dołączyć do wniosku* o paszport.',
        'Уточняю в учреждении, какую фотографию приложить к заявлению на паспорт.',
        'I’m asking at the office what photo to include with my passport application.',
      ],
      [
        '*Dołączyliśmy do wniosku* plan ogrodu, żeby było widać, gdzie stanie ławka.',
        'Мы приложили к заявлению план сада, чтобы было видно, где будет стоять скамейка.',
        'We attached a garden plan to the application to show where the bench would go.',
      ],
    ],
    [
      [
        '*dołączyć do wniosku* zaświadczenie',
        'приложить к заявлению справку',
        'to attach a certificate to an application',
      ],
      [
        '*dołączyć do wniosku* potwierdzenie wpłaty',
        'приложить к заявлению подтверждение оплаты',
        'to include proof of payment with an application',
      ],
    ],
    [
      'Что прикладывают? Zdjęcie. К чему? Do wniosku. Можно сказать и dołączyć zdjęcie do wniosku.',
      'What do you attach? Zdjęcie. What do you attach it to? Do wniosku. You can also say dołączyć zdjęcie do wniosku.',
    ]
  ),
  'uzupełnić braki': page(
    [
      'Dodać informacje albo dokumenty, których zabrakło przy składaniu wniosku.',
      'Добавить сведения или документы, которых не хватало при подаче заявления.',
      'To provide the details or documents missing from an application.',
    ],
    [
      [
        'muszę *uzupełnić braki*',
        'мне нужно добавить недостающие данные',
        'I have to supply the missing information',
      ],
      [
        '*uzupełniam braki* we wniosku',
        'дополняю заявление недостающими сведениями',
        'I’m filling in the missing details on the application',
      ],
      [
        '*uzupełniliśmy braki* w dokumentach',
        'мы донесли недостающие документы',
        'we provided the missing documents',
      ],
      [
        '*uzupełnię braki* jutro',
        'добавлю недостающее завтра',
        'I’ll supply what’s missing tomorrow',
      ],
    ],
    [
      [
        'Czy mogę *uzupełnić braki* przez internet?',
        'Можно дослать недостающие данные через интернет?',
        'Can I provide the missing details online?',
      ],
      [
        'W liście proszą, żebyśmy *uzupełnili braki*. Chodzi o podpis na drugiej stronie.',
        'В письме просят дополнить заявление. Не хватает подписи на второй странице.',
        'The letter asks us to supply what’s missing. It’s a signature on the second page.',
      ],
      [
        'Kadry dzwoniły w sprawie dyplomu. *Uzupełnię braki* po powrocie z urlopu.',
        'Из отдела кадров звонили насчёт диплома. Донесу недостающие документы после отпуска.',
        'HR called about my diploma. I’ll bring in the missing paperwork after my holiday.',
      ],
    ],
    [
      [
        '*uzupełnić braki* formalne',
        'устранить формальные недочёты',
        'to put the paperwork in order',
      ],
      [
        '*uzupełnić braki* w terminie',
        'добавить недостающее в срок',
        'to supply what’s missing by the deadline',
      ],
    ],
    [
      'В письме из учреждения встречается wezwanie do uzupełnienia braków — просьба предоставить недостающие сведения или документы.',
      'In an official letter, wezwanie do uzupełnienia braków is a request for missing information or documents.',
    ]
  ),
  'opłata skarbowa': page(
    [
      'Opłata za niektóre czynności urzędowe, na przykład za wydanie dokumentu.',
      'Государственная пошлина за некоторые действия учреждения, например за выдачу документа.',
      'A fee for certain official services, such as issuing a document.',
    ],
    [
      ['ile wynosi *opłata skarbowa*?', 'каков размер госпошлины?', 'how much is the stamp duty?'],
      ['wysokość *opłaty skarbowej*', 'размер госпошлины', 'the amount of stamp duty'],
      ['wnieść *opłatę skarbową*', 'уплатить госпошлину', 'to pay stamp duty'],
      ['pytanie o *opłatę skarbową*', 'вопрос о госпошлине', 'a question about stamp duty'],
    ],
    [
      [
        'Czy za to zaświadczenie trzeba wnieść *opłatę skarbową*?',
        'За эту справку взимается госпошлина?',
        'Is there a stamp duty charge for this certificate?',
      ],
      [
        'Na wydruku brakuje kwoty *opłaty skarbowej*.',
        'На распечатке не указана сумма госпошлины.',
        'The printout doesn’t show the amount of stamp duty.',
      ],
      [
        'Chcę zapłacić *opłatę skarbową* przelewem. Gdzie znajdę numer konta?',
        'Я хочу уплатить госпошлину банковским переводом. Где найти номер счёта?',
        'I’d like to pay the fee by bank transfer. Where can I find the account number?',
      ],
    ],
    [
      [
        'potwierdzenie wniesienia *opłaty skarbowej*',
        'подтверждение уплаты госпошлины',
        'proof of payment of stamp duty',
      ],
      ['zwrot *opłaty skarbowej*', 'возврат госпошлины', 'a stamp duty refund'],
    ],
    [
      'Официальное wnieść opłatę значит «внести плату». В обычной беседе можно спросить проще — „Ile mam zapłacić?”.',
      'Wnieść opłatę is the formal way to say “pay a fee”. In conversation you can ask „Ile mam zapłacić?” — “How much do I pay?”',
    ]
  ),
  'numer sprawy': page(
    [
      'Numer, po którym można znaleźć konkretną sprawę w urzędzie.',
      'Номер, по которому в учреждении можно найти конкретное дело или обращение.',
      'The reference number an office uses to look up a particular case.',
    ],
    [
      ['podać *numer sprawy*', 'назвать номер дела', 'to give the case reference number'],
      ['szukać *numeru sprawy*', 'искать номер обращения', 'to look for the case reference'],
      ['pismo z *numerem sprawy*', 'письмо с номером дела', 'a letter with the case reference'],
      ['po *numerze sprawy*', 'по номеру обращения', 'by the case reference number'],
    ],
    [
      [
        'Gdzie na tym piśmie znajdę *numer sprawy*?',
        'Где на этом письме найти номер дела?',
        'Where can I find the case reference on this letter?',
      ],
      [
        'Proszę powtórzyć *numer sprawy* trochę wolniej. Nie nadążam z pisaniem.',
        'Повторите, пожалуйста, номер дела чуть медленнее. Я не успеваю записывать.',
        'Could you repeat the case reference a little more slowly? I can’t write that fast.',
      ],
      [
        'Bez *numeru sprawy* pomyliłem dwie odpowiedzi z tego samego urzędu.',
        'Без номера дела я перепутал два ответа из одного учреждения.',
        'Without the reference number, I mixed up two replies from the same office.',
      ],
    ],
    [
      ['zapisać *numer sprawy*', 'записать номер обращения', 'to note down the case reference'],
      [
        '*numer sprawy* w temacie wiadomości',
        'номер обращения в теме письма',
        'the case reference in the subject line',
      ],
    ],
    [
      'На письме рядом с номером может стоять надпись „Znak sprawy”. Numerek относится к очереди, а numer sprawy — к делу.',
      'The reference may be labelled „Znak sprawy” on a letter. Numerek identifies your turn in the queue, while numer sprawy identifies the case.',
    ]
  ),
  'czy muszę przyjść osobiście': page(
    [
      'Chcesz wiedzieć, czy trzeba być na miejscu, czy da się coś załatwić na odległość lub przez inną osobę.',
      'Так уточняют, обязателен ли личный визит или вопрос можно решить дистанционно либо через представителя.',
      'You ask if you have to be there yourself or if you can deal with it remotely or through somebody else.',
    ],
    [
      [
        '*czy muszę przyjść osobiście* po odbiór?',
        'за документом нужно прийти лично?',
        'do I have to collect it in person?',
      ],
      [
        '*czy muszę przyjść osobiście* do urzędu?',
        'мне нужно лично прийти в учреждение?',
        'do I have to come to the office in person?',
      ],
      [
        '*czy musimy przyjść osobiście*?',
        'нам обязательно приходить лично?',
        'do we have to come in person?',
      ],
      [
        '*czy trzeba przyjść osobiście*?',
        'обязательно приходить лично?',
        'is it necessary to come in person?',
      ],
    ],
    [
      [
        '*Czy muszę przyjść osobiście*, czy mogę wysłać brata?',
        'Мне обязательно приходить лично или можно отправить брата?',
        'Do I have to come in person or can I send my brother?',
      ],
      [
        'Dzwonię z pytaniem, *czy muszę przyjść osobiście* na pierwsze spotkanie.',
        'Я звоню, чтобы уточнить, нужно ли лично приходить на первую встречу.',
        'I’m calling to ask whether I have to attend the first meeting in person.',
      ],
      [
        '*Czy muszę przyjść osobiście*, jeśli mam już konto w systemie?',
        'Мне надо приходить лично, если у меня уже есть учётная запись в системе?',
        'Do I have to come in person if I already have an account in the system?',
      ],
    ],
    [
      [
        '*czy muszę przyjść osobiście* z dokumentami?',
        'мне нужно принести документы лично?',
        'do I have to bring the documents in person?',
      ],
      [
        '*czy muszę przyjść osobiście* jeszcze raz?',
        'мне нужно прийти лично ещё раз?',
        'do I have to come back in person?',
      ],
    ],
    [
      'Przyjść osobiście означает «прийти лично». Przyjść sam может значить и «прийти одному, без компании».',
      'Przyjść osobiście means “come in person”. Przyjść sam can also mean “come alone”.',
    ]
  ),
  'kiedy mogę odebrać dokument': page(
    [
      'Pytasz, od kiedy dokument będzie gotowy i można po niego przyjść.',
      'Так спрашивают, с какого момента документ будет готов и за ним можно будет прийти.',
      'You ask when a document will be ready for you to pick up.',
    ],
    [
      [
        '*kiedy mogę odebrać dokument* w urzędzie?',
        'когда я могу забрать документ в учреждении?',
        'when can I collect the document at the office?',
      ],
      [
        '*kiedy mogę odebrać paszport*?',
        'когда я могу забрать паспорт?',
        'when can I collect my passport?',
      ],
      [
        '*kiedy możemy odebrać dokumenty*?',
        'когда мы можем забрать документы?',
        'when can we collect the documents?',
      ],
      [
        '*kiedy można odebrać dokument*?',
        'когда можно забрать документ?',
        'when can the document be collected?',
      ],
    ],
    [
      [
        '*Kiedy mogę odebrać dokument*? – Od jutra, po godzinie dziesiątej.',
        'Когда я могу забрать документ? — С завтрашнего дня, после десяти.',
        'When can I collect the document? – From tomorrow, after ten.',
      ],
      [
        'Czy ktoś mi powie, *kiedy mogę odebrać dokument*?',
        'Мне кто-нибудь подскажет, когда я смогу забрать документ?',
        'Can someone tell me when I can collect the document?',
      ],
      [
        'Pracuję na zmiany. *Kiedy mogę odebrać dokument* po południu?',
        'Я работаю посменно. Когда я могу забрать документ во второй половине дня?',
        'I work shifts. When can I collect the document in the afternoon?',
      ],
    ],
    [
      [
        'od *kiedy mogę odebrać dokument*?',
        'с какого дня я могу забрать документ?',
        'from what date can I collect the document?',
      ],
      [
        'do *kiedy mogę odebrać dokument*?',
        'до какого числа я могу забрать документ?',
        'what’s the latest I can collect the document?',
      ],
    ],
    [
      'Od kiedy спрашивает о начале срока, do kiedy — о его конце. Без предлога kiedy просто значит «когда».',
      'Od kiedy asks for the first possible date, do kiedy for the last. Kiedy on its own means “when”.',
    ]
  ),
};
