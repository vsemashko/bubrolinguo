import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  wyjaśnić: page(
    [
      'Powiedzieć coś tak, żeby ktoś zrozumiał, dlaczego albo jak.',
      'Сказать так, чтобы человек понял, почему и как это устроено.',
      'To put something so that the other person sees why or how it works.',
    ],
    [
      ['zaraz ci *wyjaśnię*', 'сейчас я тебе объясню', 'I’ll explain in a moment'],
      ['czy może pan to *wyjaśnić*?', 'вы не могли бы это объяснить?', 'could you explain that?'],
      [
        'profesor cierpliwie *wyjaśnia*',
        'профессор терпеливо объясняет',
        'the professor explains patiently',
      ],
      ['sprawa się *wyjaśniła*', 'всё прояснилось', 'the matter has been cleared up'],
      [
        '*wyjaśnijmy* sobie jedno',
        'давай сразу проясним одну вещь',
        'let’s get one thing straight',
      ],
      [
        'nikt mi tego nie *wyjaśniał*',
        'мне этого никто не объяснял',
        'nobody ever explained that to me',
      ],
    ],
    [
      [
        'Pani w okienku *wyjaśniła* mi, którego załącznika brakuje we wniosku.',
        'Сотрудница в окошке объяснила мне, какого приложения не хватает в заявлении.',
        'The woman at the counter explained which attachment my application was missing.',
      ],
      [
        'Profesor *wyjaśniał* to przez godzinę i na końcu sam się zdziwił.',
        'Профессор объяснял это целый час и под конец сам удивился.',
        'The professor spent an hour explaining it and was surprised himself by the end.',
      ],
      [
        '*Wyjaśnij* mi, dlaczego w lodówce stoi twój but.',
        'Объясни мне, почему в холодильнике стоит твой ботинок.',
        'Explain to me why your shoe is in the fridge.',
      ],
    ],
    [
      ['*wyjaśnić* nieporozumienie', 'уладить недоразумение', 'to clear up a misunderstanding'],
      ['trudno to *wyjaśnić*', 'это трудно объяснить', 'it’s hard to explain'],
      ['*wyjaśnić* na przykładzie', 'объяснить на примере', 'to explain with an example'],
    ],
    [
      'Звучит как «выяснить», но wyjaśnij mi – это «объясни мне». А «пойду выясню» – sprawdzę или dowiem się.',
      'Explaining to somebody takes the dative: wyjaśnić komuś, as in wyjaśnij mi.',
    ]
  ),
  opowiadać: page(
    [
      'Mówić komuś po kolei, co się działo, albo przedstawiać jakąś historię.',
      'Говорить по порядку, что случилось, или излагать целую историю.',
      'To tell somebody what happened, or a whole story, from start to end.',
    ],
    [
      ['*opowiedz* coś o sobie', 'расскажи что-нибудь о себе', 'tell me something about yourself'],
      [
        '*opowiadam* dzieciom bajkę',
        'рассказываю детям сказку',
        'I’m telling the children a story',
      ],
      [
        'zaraz ci wszystko *opowiem*',
        'сейчас всё тебе расскажу',
        'I’ll tell you everything in a moment',
      ],
      ['*opowiedziała* mi o pracy', 'она рассказала мне о работе', 'she told me about her job'],
      ['lubi *opowiadać* dowcipy', 'любит рассказывать анекдоты', 'likes telling jokes'],
    ],
    [
      [
        'Karolina *opowiada* w radiu o książkach, a w domu o kolegach z radia.',
        'Каролина на радио рассказывает о книгах, а дома – о коллегах с радио.',
        'On the radio Karolina talks about books, and at home about her colleagues there.',
      ],
      [
        'Na rozmowie kwalifikacyjnej *opowiedz* krótko o swoim doświadczeniu.',
        'На собеседовании коротко расскажи о своём опыте.',
        'At a job interview, talk briefly about your experience.',
      ],
      [
        'Dzieci chciały krótkiej bajki, a dziadek *opowiedział* im całe swoje życie.',
        'Дети хотели короткую сказку, а дедушка рассказал им всю свою жизнь.',
        'The children wanted a short story, and grandpa told them his entire life.',
      ],
    ],
    [
      [
        '*opowiadać* bajki',
        'рассказывать сказки, плести небылицы',
        'to tell fairy tales, to tell fibs',
      ],
      ['*opowiadać* ze szczegółami', 'рассказывать в подробностях', 'to tell in detail'],
    ],
    [
      'Будущее и прошедшее у opowiedzieć – как у wiedzieć: opowiem, opowiesz, oni opowiedzą; opowiedział, opowiedzieli.',
      'To tell a story about something is opowiadać o with the locative: o wakacjach, o pracy.',
    ]
  ),
  opisać: page(
    [
      'Powiedzieć albo napisać, jak coś wygląda i jakie jest.',
      'Словами или письменно передать, как что-то выглядит и какое оно.',
      'To say or write what something looks like and what it is like.',
    ],
    [
      ['*opisz* swój pokój', 'опиши свою комнату', 'describe your room'],
      ['trudno to *opisać*', 'это трудно описать', 'it’s hard to describe'],
      [
        'dokładnie *opisała* objawy',
        'она подробно описала симптомы',
        'she described the symptoms in detail',
      ],
      [
        'w mailu *opisuję* problem',
        'в письме я описываю проблему',
        'I describe the problem in the email',
      ],
      [
        'ten przewodnik *opisuje* szlaki',
        'этот путеводитель описывает маршруты',
        'this guidebook describes the trails',
      ],
    ],
    [
      [
        'W reklamacji trzeba *opisać*, co się zepsuło i kiedy.',
        'В претензии нужно описать, что сломалось и когда.',
        'In a complaint you have to describe what broke and when.',
      ],
      [
        'Szarlotka *opisuje* sernik tak, że po minucie wszyscy są głodni.',
        'Шарлотка описывает чизкейк так, что через минуту все хотят есть.',
        'Szarlotka describes a cheesecake in such a way that everyone is hungry within a minute.',
      ],
      [
        '*Opisz* lekarzowi, gdzie cię boli i od kiedy.',
        'Опиши врачу, где болит и с каких пор.',
        'Tell the doctor where it hurts and since when.',
      ],
    ],
    [
      ['*opisać* objawy', 'описать симптомы', 'to describe the symptoms'],
      ['nie da się tego *opisać*', 'словами не передать', 'words can’t describe it'],
    ],
    [
      'Opis – это «описание», а не «опись». Опись, то есть перечень вещей, – spis.',
      'The noun is opis, a description. A list of things is a different word: spis.',
    ]
  ),
  przeprosić: page(
    [
      'Powiedzieć komuś, że jest ci przykro z powodu błędu albo kłopotu.',
      'Сказать, что тебе жаль, что вышло неудобно, обидно или неправильно.',
      'To say you are sorry because you have done something wrong.',
    ],
    [
      ['*przepraszam* za spóźnienie', 'извините за опоздание', 'sorry I’m late'],
      ['*przeproś* siostrę', 'извинись перед сестрой', 'apologise to your sister'],
      [
        '*przeprosiła* nas za hałas',
        'она извинилась перед нами за шум',
        'she apologised to us for the noise',
      ],
      ['nie musisz *przepraszać*', 'не нужно извиняться', 'there’s no need to apologise'],
      ['*przeproszę* go jutro', 'завтра я перед ним извинюсь', 'I’ll apologise to him tomorrow'],
    ],
    [
      [
        '*Przepraszam*, czy to miejsce jest wolne?',
        'Извините, это место свободно?',
        'Excuse me, is this seat free?',
      ],
      [
        'Kurier *przeprosił* za opóźnienie i obiecał, że jutro spóźni się trochę mniej.',
        'Курьер извинился за задержку и пообещал, что завтра опоздает чуть меньше.',
        'The courier apologised for the delay and promised to be a bit less late tomorrow.',
      ],
      [
        'Kierownik *przeprosił* zespół za zebranie, o którym sam zapomniał.',
        'Начальник извинился перед командой за собрание, о котором сам забыл.',
        'The manager apologised to the team for a meeting he had forgotten about himself.',
      ],
    ],
    [
      ['*przeprosić* za błąd', 'извиниться за ошибку', 'to apologise for a mistake'],
      ['*przepraszam* bardzo', 'прошу прощения', 'I’m very sorry'],
      ['*przepraszam* na chwilę', 'я на минутку отойду', 'excuse me for a moment'],
    ],
    [
      'По-русски «извиниться перед кем-то», по-польски без предлога: przeprosić kogoś. Przeproś mamę, przepraszam cię.',
      'The person is a direct object: przeprosić kogoś za coś. No “to” as in “apologise to somebody”.',
    ]
  ),
  zaproponować: page(
    [
      'Podać pomysł, a druga osoba może powiedzieć „tak” albo „nie”.',
      'Выдвинуть идею, на которую можно ответить «да» или «нет».',
      'To put forward an idea that the other person can accept or turn down.',
    ],
    [
      ['*zaproponuj* inny termin', 'предложи другое время', 'suggest another date'],
      ['*zaproponował* mi kawę', 'он предложил мне кофе', 'he offered me a coffee'],
      ['*proponuję* zrobić przerwę', 'предлагаю сделать перерыв', 'I suggest we take a break'],
      ['co pani *proponuje*?', 'что вы предлагаете?', 'what do you suggest?'],
      ['możemy *zaproponować* zwrot', 'мы можем предложить возврат', 'we can offer a refund'],
    ],
    [
      [
        'Teodor *zaproponował*, żebyśmy każde zakupy zapisywali w tabelce.',
        'Теодор предложил записывать все покупки в таблицу.',
        'Teodor suggested that we log every purchase in a spreadsheet.',
      ],
      [
        'Kelner *zaproponował* nam stolik przy oknie, tuż obok remontu.',
        'Официант предложил нам столик у окна, прямо рядом с ремонтом.',
        'The waiter offered us a table by the window, right next to the building work.',
      ],
      [
        'Jeśli ci nie pasuje sobota, *zaproponuj* inny dzień.',
        'Если суббота не подходит, предложи другой день.',
        'If Saturday doesn’t suit you, suggest another day.',
      ],
    ],
    [
      ['*zaproponować* spotkanie', 'предложить встретиться', 'to suggest a meeting'],
      ['*zaproponować* pomoc', 'предложить помощь', 'to offer help'],
      ['*proponować* układ', 'предлагать сделку', 'to propose a deal'],
    ],
    [
      '«Предложение» как фраза в грамматике – zdanie. То, что предлагают, – propozycja.',
      'To suggest that somebody does something, use żeby with a past form: zaproponował, żebyśmy poszli.',
    ]
  ),
  ustalić: page(
    [
      'Zdecydować o czymś razem albo sprawdzić, jak jest naprawdę.',
      'Вместе что-то решить и закрепить или выяснить, как было на самом деле.',
      'To settle something together, or to find out what really happened.',
    ],
    [
      ['*ustalmy* jedną zasadę', 'давайте договоримся об одном правиле', 'let’s agree on one rule'],
      ['*ustaliliśmy* termin', 'мы договорились о дате', 'we’ve fixed a date'],
      [
        'policja *ustala* przyczyny',
        'полиция устанавливает причины',
        'the police are establishing the causes',
      ],
      ['trzeba *ustalić* cenę', 'нужно определиться с ценой', 'we need to agree on a price'],
      ['sami *ustalcie* godzinę', 'выберите время сами', 'decide on the time yourselves'],
    ],
    [
      [
        '*Ustaliliśmy*, że zmywamy na zmianę, i zaczęła się dyskusja, kto pierwszy.',
        'Мы договорились мыть посуду по очереди, и начался спор, кто первый.',
        'We agreed to take turns washing up, and then the argument began about who goes first.',
      ],
      [
        'Zadzwoń do fachowca i *ustal*, o której przyjdzie w czwartek.',
        'Позвони мастеру и договорись, во сколько он придёт в четверг.',
        'Ring the repair man and agree on what time he’s coming on Thursday.',
      ],
      [
        'Hydraulik długo nie mógł *ustalić*, skąd kapie woda.',
        'Сантехник долго не мог выяснить, откуда капает вода.',
        'It took the plumber ages to find out where the water was dripping from.',
      ],
    ],
    [
      ['*ustalić* termin', 'назначить дату', 'to fix a date'],
      ['*ustalić* szczegóły', 'обговорить подробности', 'to agree on the details'],
      ['z góry *ustalić* cenę', 'заранее оговорить цену', 'to agree a price in advance'],
    ]
  ),
  ostrzec: page(
    [
      'Powiedzieć komuś zawczasu o niebezpieczeństwie albo kłopocie.',
      'Заранее сказать человеку об опасности или неприятности, чтобы он поберёгся.',
      'To tell somebody about a danger or a problem before it gets them.',
    ],
    [
      ['*ostrzegam*, to jest ostre', 'предупреждаю, это остро', 'I warn you, it’s spicy'],
      [
        '*ostrzegł* nas przed korkiem',
        'он предупредил нас о пробке',
        'he warned us about the traffic jam',
      ],
      [
        'prognoza *ostrzega* przed burzą',
        'прогноз предупреждает о грозе',
        'the forecast warns of a storm',
      ],
      [
        'dlaczego nikt mnie nie *ostrzegł*?',
        'почему меня никто не предупредил?',
        'why didn’t anybody warn me?',
      ],
      ['*ostrzeż* ich przed błotem', 'предупреди их о грязи', 'warn them about the mud'],
    ],
    [
      [
        'Bank *ostrzega* przed fałszywymi SMS-ami o dopłacie do paczki.',
        'Банк предупреждает о поддельных СМС про доплату за посылку.',
        'The bank is warning about fake text messages asking for an extra parcel fee.',
      ],
      [
        '*Ostrzegali* mnie, że ten kurs wciąga, ale nie słuchałam.',
        'Меня предупреждали, что этот курс затягивает, но я не слушала.',
        'They warned me that this course was addictive, but I didn’t listen.',
      ],
      [
        'Od razu *ostrzegam*: pan Rudek przed kawą nie odpowiada na „dzień dobry”.',
        'Сразу предупреждаю: до кофе Рудек на «доброе утро» не отвечает.',
        'Fair warning: before his coffee Rudek doesn’t answer “good morning”.',
      ],
    ],
    [
      ['*ostrzec* przed oszustami', 'предупредить о мошенниках', 'to warn about fraudsters'],
      ['*ostrzegać* przed mrozem', 'предупреждать о морозе', 'to warn of frost'],
    ],
    [
      'Об опасности – przed и творительный: przed lodem. Мирное «предупреди, что опоздаешь» – uprzedź или daj znać.',
      'You warn somebody przed czymś, with the instrumental, not “about” with o.',
    ]
  ),
  przekonać: page(
    [
      'Sprawić, że ktoś zacznie myśleć tak jak ty albo zechce zrobić to, co proponujesz.',
      'Добиться, чтобы человек с тобой согласился: в мыслях или на деле.',
      'To get somebody to agree with you, or to do what you want.',
    ],
    [
      ['on mnie *przekonał*', 'он меня убедил', 'he convinced me'],
      ['nie dam się *przekonać*', 'меня не переубедить', 'I won’t be talked round'],
      [
        '*przekonuje* szefa do urlopu',
        'уговаривает шефа дать отпуск',
        'is trying to talk the boss into some leave',
      ],
      ['spróbuję ją *przekonać*', 'попробую её убедить', 'I’ll try to convince her'],
      [
        '*przekonałem* się, że warto',
        'я убедился, что оно того стоит',
        'I’ve found out that it’s worth it',
      ],
    ],
    [
      [
        'Dzejson *przekonywał* mnie, że w grzywce będzie mi do twarzy.',
        'Джейсон убеждал меня, что чёлка мне пойдёт.',
        'Dzejson kept assuring me that a fringe would suit me.',
      ],
      [
        'Ten argument mnie nie *przekonuje*, ale możemy rozmawiać dalej.',
        'Этот довод меня не убеждает, но можно поговорить ещё.',
        'That argument doesn’t convince me, but we can keep talking.',
      ],
      [
        '*Przekonaj* rodziców, że w akademiku też się czasem śpi.',
        'Убеди родителей, что в общежитии тоже иногда спят.',
        'Convince your parents that people do sometimes sleep in a hall of residence.',
      ],
    ],
    [
      ['*przekonać* do pomysłu', 'склонить к идее', 'to win somebody over to an idea'],
      ['łatwo go *przekonać*', 'его легко уговорить', 'he’s easily persuaded'],
    ],
    [
      'Przekonać się – «убедиться самому»: przekonałem się, że to prawda. А склонить к чему-то – przekonać do и родительный.',
      'Przekonać się means to find out for yourself. To win somebody over to something is przekonać do czegoś.',
    ]
  ),
  namówić: page(
    [
      'Mówić tak długo, aż ktoś zgodzi się coś zrobić.',
      'Просить и расписывать, пока человек не согласится что-то сделать.',
      'To keep on until somebody agrees to do something.',
    ],
    [
      ['koleżanka mnie *namówiła*', 'меня уговорила подруга', 'a friend talked me into it'],
      ['*namów* ją na wycieczkę', 'уговори её поехать на экскурсию', 'talk her into the trip'],
      ['nie dam się *namówić*', 'меня не уговорить', 'I won’t be talked into it'],
      [
        '*namawia* nas do zmiany banku',
        'уговаривает нас сменить банк',
        'is urging us to change banks',
      ],
      ['może go *namówimy*?', 'может, уговорим его?', 'shall we try to talk him into it?'],
    ],
    [
      [
        'Pani w sklepie *namawiała* mnie na drugą parę butów.',
        'Продавщица уговаривала меня взять вторую пару обуви.',
        'The shop assistant kept trying to sell me a second pair of shoes.',
      ],
      [
        '*Namówili* mnie na bieganie o szóstej rano. Kto ich teraz namówi, żeby przestali?',
        'Меня уговорили бегать в шесть утра. Кто бы теперь уговорил их перестать?',
        'They talked me into running at six a.m. Now who will talk them into stopping?',
      ],
      [
        'Jeśli *namówisz* brata, pojedziemy jednym samochodem.',
        'Если уговоришь брата, поедем на одной машине.',
        'If you can talk your brother round, we’ll go in one car.',
      ],
    ],
    [
      ['*namówić* na spacer', 'уговорить пойти гулять', 'to talk somebody into a walk'],
      ['*namawiać* do oszczędzania', 'уговаривать копить', 'to urge somebody to save'],
    ],
    [
      '«Уговорить» – namówić, а umówić się – «договориться о встрече». После namówić – na и винительный (na spacer) или do и родительный (do zmiany).',
      'Umówić się is to arrange to meet. Namówić takes na with the accusative, na spacer, or do with the genitive, do zmiany.',
    ]
  ),
  zachęcić: page(
    [
      'Sprawić, że komuś zaczyna się chcieć coś zrobić.',
      'Сделать так, чтобы человеку самому захотелось за что-то взяться.',
      'To make somebody feel like doing something.',
    ],
    [
      [
        '*zachęcam* do zadawania pytań',
        'задавайте вопросы, не стесняйтесь',
        'do feel free to ask questions',
      ],
      ['to mnie nie *zachęciło*', 'меня это не вдохновило', 'that didn’t tempt me'],
      ['*zachęć* go do nauki', 'подбодри его учиться', 'encourage him to study'],
      [
        'nauczycielka *zachęca* dzieci',
        'учительница подбадривает детей',
        'the teacher encourages the children',
      ],
      ['*zachęciliście* mnie', 'вы меня вдохновили', 'you’ve inspired me to try'],
    ],
    [
      [
        'Ładna pogoda *zachęca* do jazdy rowerem, a brak roweru zniechęca.',
        'Хорошая погода так и зовёт на велосипед, а отсутствие велосипеда расхолаживает.',
        'Fine weather tempts you out cycling, and having no bike puts you off.',
      ],
      [
        '*Zachęcamy* wszystkich mieszkańców do udziału w zebraniu.',
        'Приглашаем всех жильцов принять участие в собрании.',
        'We encourage all residents to come to the meeting.',
      ],
      [
        'Trener tak mnie *zachęcił*, że przyszłam również w następnym tygodniu.',
        'Тренер так меня вдохновил, что я пришла и на следующей неделе.',
        'The coach was so encouraging that I turned up the following week too.',
      ],
    ],
    [
      ['*zachęcać* do udziału', 'приглашать участвовать', 'to encourage people to take part'],
      ['*zachęcić* klientów', 'привлечь клиентов', 'to attract customers'],
    ],
    [
      'Действие после zachęcić идёт через do и родительный: do czytania, do udziału.',
      'After zachęcić comes do with the genitive: zachęcać do czytania, not an infinitive.',
    ]
  ),
  zaprzeczyć: page(
    [
      'Powiedzieć, że coś nie jest prawdą.',
      'Заявить, что это неправда. Обычно речь о слухе, обвинении или чужих словах.',
      'To say that something is not true, usually a rumour or an accusation.',
    ],
    [
      ['nie mogę temu *zaprzeczyć*', 'не могу этого отрицать', 'I can’t deny it'],
      [
        'rzecznik *zaprzecza* plotkom',
        'пресс-секретарь опровергает слухи',
        'the spokesperson denies the rumours',
      ],
      ['stanowczo *zaprzeczył*', 'он категорически это отрицал', 'he firmly denied it'],
      ['*zaprzeczam*, to nie ja', 'нет, это неправда, это не я', 'I deny it, it wasn’t me'],
      ['nikt nie *zaprzeczył*', 'никто не стал отрицать', 'nobody denied it'],
    ],
    [
      [
        'Firma *zaprzeczyła*, że podnosi ceny, i pokazała nowy cennik.',
        'Фирма опровергла, что поднимает цены, и показала новый прайс-лист.',
        'The company denied it was raising prices and showed us its new price list.',
      ],
      [
        'Pytany o drzemkę w pracy, pan Rudek *zaprzeczył* i ziewnął.',
        'Когда Рудека спросили, спит ли он на работе, он сказал, что нет, и зевнул.',
        'Asked about napping at work, Rudek denied it and yawned.',
      ],
      [
        'Jedno zdanie w tej umowie *zaprzecza* drugiemu.',
        'Одно предложение в этом договоре противоречит другому.',
        'One sentence in this contract contradicts another.',
      ],
    ],
    [
      ['*zaprzeczyć* plotce', 'опровергнуть слух', 'to deny a rumour'],
      ['trudno *zaprzeczyć*', 'трудно отрицать', 'it’s hard to deny'],
    ],
    [
      'Управляет дательным: zaprzeczyć plotce, temu. «Отрицать это» – temu zaprzeczać, не «to zaprzeczać».',
      'It takes the dative: zaprzeczyć plotce, zaprzeczam temu.',
    ]
  ),
  kłótnia: page(
    [
      'Rozmowa, w której obie strony są złe i mówią coraz głośniej.',
      'Разговор, где обе стороны злятся и говорят всё громче.',
      'A talk in which both sides are cross and get louder and louder.',
    ],
    [
      ['rodzinna *kłótnia*', 'семейная ссора', 'a family quarrel'],
      ['po *kłótni*', 'после ссоры', 'after a quarrel'],
      ['nie chcę *kłótni*', 'я не хочу ссориться', 'I don’t want a quarrel'],
      ['wywołać *kłótnię*', 'затеять ссору', 'to start a quarrel'],
      ['ciągłe *kłótnie*', 'вечные ссоры', 'constant quarrels'],
    ],
    [
      [
        'Po *kłótni* oboje milczeli, aż zabrakło mleka.',
        'После ссоры оба молчали, пока не кончилось молоко.',
        'After the quarrel neither of them said a word until the milk ran out.',
      ],
      [
        'Nie chcę *kłótni*, więc siadaj sobie przy oknie.',
        'Не хочу ссориться, так что садись к окну.',
        'I don’t want a quarrel, so you can have the window seat.',
      ],
      [
        'U nas *kłótnie* zaczynają się od tego, kto ostatni brał masło.',
        'У нас ссоры начинаются с того, кто последним брал масло.',
        'In our house quarrels start with who had the butter last.',
      ],
    ],
    [
      ['*kłótnia* o pieniądze', 'ссора из-за денег', 'a quarrel over money'],
      ['skończyć *kłótnię*', 'прекратить ссору', 'to end a quarrel'],
      ['*kłótnia* z bratem', 'ссора с братом', 'a quarrel with your brother'],
    ],
    [
      '«Ссора из-за чего-то» – kłótnia o и винительный: o pieniądze. «С кем-то» – z и творительный.',
      'A quarrel over something is kłótnia o with the accusative: o miejsce.',
    ]
  ),
  rozmówca: page(
    [
      'Osoba, z którą właśnie rozmawiasz.',
      'Тот, с кем ты сейчас разговариваешь: по телефону, в передаче или за столом.',
      'Whoever you are talking with right now, on the phone, on air or at a table.',
    ],
    [
      ['miły *rozmówca*', 'приятный собеседник', 'pleasant company to talk to'],
      ['słuchać *rozmówcy*', 'слушать собеседника', 'to listen to the other person'],
      ['nie przerywaj *rozmówcy*', 'не перебивай собеседника', 'don’t interrupt the other speaker'],
      ['być dobrym *rozmówcą*', 'быть хорошим собеседником', 'to be good to talk to'],
      [
        'spojrzeć na *rozmówcę*',
        'посмотреть на собеседника',
        'to look at the person you’re talking to',
      ],
      ['wszyscy moi *rozmówcy*', 'все мои собеседники', 'everyone I spoke to'],
    ],
    [
      [
        'Karolina pozwala swoim *rozmówcom* mówić, a potem wycina pół godziny.',
        'Каролина даёт собеседникам выговориться, а потом вырезает полчаса.',
        'Karolina lets the people she interviews talk, then cuts half an hour.',
      ],
      [
        'Na egzaminie ustnym patrz na *rozmówcę*, a nie w sufit.',
        'На устном экзамене смотри на собеседника, а не в потолок.',
        'In an oral exam, look at the person you’re talking to, not at the ceiling.',
      ],
      [
        'Profesor to świetny *rozmówca* pod warunkiem, że tematem jest średniowiecze.',
        'Профессор – прекрасный собеседник, при условии что тема – средневековье.',
        'The professor is great to talk to, provided the subject is the Middle Ages.',
      ],
    ],
    [
      ['ciekawy *rozmówca*', 'интересный собеседник', 'an interesting person to talk to'],
      ['przerywać *rozmówcy*', 'перебивать собеседника', 'to interrupt the speaker'],
    ],
    [
      'Мужское слово на -a: ten miły rozmówca. Женщина – rozmówczyni. А «собеседование» – rozmowa kwalifikacyjna.',
      'A masculine noun ending in -a: ten rozmówca. A woman is rozmówczyni.',
    ]
  ),
  milczeć: page(
    [
      'Nic nie mówić, chociaż można by.',
      'Ничего не говорить, хотя вроде бы и можно. Или не давать о себе знать.',
      'To say nothing although you could, or to send no word.',
    ],
    [
      ['dlaczego *milczysz*?', 'почему ты молчишь?', 'why are you silent?'],
      ['*milczał* całą drogę', 'он молчал всю дорогу', 'he didn’t say a word all the way'],
      ['uparcie *milczą*', 'они упорно молчат', 'they stubbornly say nothing'],
      ['lepiej *milczeć*', 'лучше промолчать', 'better to keep quiet'],
      ['*milczymy* i jemy', 'молчим и едим', 'we eat in silence'],
    ],
    [
      [
        'Urząd *milczy* od miesiąca, więc jutro pójdę tam osobiście.',
        'Учреждение молчит уже месяц, так что завтра пойду туда лично.',
        'The office has been silent for a month, so tomorrow I’ll go in person.',
      ],
      [
        'Kiedy Bociana *milczy*, wszyscy pytają, czy coś się stało.',
        'Когда Бочана молчит, все спрашивают, не случилось ли чего.',
        'When Bociana is silent, everybody asks if something has happened.',
      ],
      [
        'W bibliotece można *milczeć* razem przez cały dzień.',
        'В библиотеке можно молчать вместе целый день.',
        'In a library you can be silent together all day.',
      ],
    ],
    [
      ['wymownie *milczeć*', 'красноречиво молчать', 'to keep a meaningful silence'],
      ['*milczeć* jak grób', 'быть нем как могила', 'to be as silent as the grave'],
    ],
    [
      'В прошедшем времени: on milczał, но oni milczeli, с e. Повелительное – milcz.',
      'In the past it’s on milczał but oni milczeli, with an e.',
    ]
  ),
  wspomnieć: page(
    [
      'Powiedzieć o czymś krótko. „Wspominać” to też wracać myślami do dawnych czasów.',
      'Сказать о чём-то вскользь. А wspominać – ещё и перебирать в памяти прошлое.',
      'To bring something up briefly. Wspominać also means to think back fondly.',
    ],
    [
      ['*wspomniała* o podwyżce', 'она упомянула о прибавке', 'she mentioned a pay rise'],
      ['*wspomnij* o tym szefowi', 'намекни об этом шефу', 'mention it to the boss'],
      [
        'mile *wspominam* studia',
        'с теплом вспоминаю учёбу',
        'I have happy memories of my studies',
      ],
      ['warto o tym *wspomnieć*', 'об этом стоит упомянуть', 'it’s worth mentioning'],
      [
        'często *wspominają* dzieciństwo',
        'они часто вспоминают детство',
        'they often talk about their childhood',
      ],
    ],
    [
      [
        'Jeśli będziesz dzwonić do właściciela, *wspomnij* o kapiącym kranie.',
        'Если будешь звонить хозяину, упомяни про капающий кран.',
        'If you ring the landlord, mention the dripping tap.',
      ],
      [
        'Babcia *wspomina* kolejki z młodości, jakby to były wczasy.',
        'Бабушка вспоминает очереди своей молодости так, будто это был отпуск.',
        'Grandma remembers the queues of her youth as if they were holidays.',
      ],
      [
        'W ogłoszeniu nikt nie *wspomniał*, że mieszkanie jest na piątym piętrze bez windy.',
        'В объявлении никто не упомянул, что квартира на шестом этаже без лифта.',
        'The advert didn’t mention that the flat is on the fifth floor with no lift.',
      ],
    ],
    [
      ['*wspomnieć* mimochodem', 'упомянуть мимоходом', 'to mention in passing'],
      ['miło *wspominać*', 'вспоминать с теплотой', 'to remember fondly'],
    ],
    [
      'Wspomnieć o czymś – «упомянуть». «Вспомнить», то есть извлечь из памяти, – przypomnieć sobie.',
      'Wspomnieć o is to mention. To remember something you had forgotten is przypomnieć sobie.',
    ]
  ),
  'odezwać się': page(
    [
      'Zacząć mówić albo po czasie zadzwonić czy napisać.',
      'Подать голос или после долгого молчания позвонить, написать.',
      'To start speaking, or to call or write after a silence.',
    ],
    [
      ['nikt się nie *odezwał*', 'никто не проронил ни слова', 'nobody said a word'],
      ['*odezwę się* jutro', 'я завтра напишу или позвоню', 'I’ll be in touch tomorrow'],
      [
        'dawno się nie *odzywała*',
        'она давно не давала о себе знать',
        'she hasn’t been in touch for ages',
      ],
      [
        'nie *odzywają się* do siebie',
        'они друг с другом не разговаривают',
        'they’re not speaking to each other',
      ],
      ['*odezwij się* czasem', 'не пропадай', 'don’t be a stranger'],
    ],
    [
      [
        'Firma obiecała, że *się odezwie*, więc nie wyłączam telefonu nawet w kinie.',
        'В фирме обещали связаться, так что я не выключаю телефон даже в кино.',
        'The firm promised to get in touch, so I leave my phone on even at the cinema.',
      ],
      [
        'Na zebraniu pan Rudek *odezwał się* raz, żeby zapytać o godzinę zakończenia.',
        'На собрании Рудек подал голос один раз – спросить, когда конец.',
        'At the meeting Rudek spoke once, to ask what time it would finish.',
      ],
      [
        'Jeśli coś będzie nie tak, *odezwijcie się* od razu.',
        'Если что-то будет не так, сразу дайте знать.',
        'If anything’s wrong, get in touch straight away.',
      ],
    ],
    [
      ['*odezwać się* do sąsiada', 'заговорить с соседом', 'to speak to your neighbour'],
      ['ani słowem się nie *odezwać*', 'не проронить ни слова', 'not to say a single word'],
    ],
    [
      '«Заговорить с кем-то» – odezwać się do и родительный: do mnie. А «отозваться о фильме» – wyrazić się или powiedzieć.',
      'To speak to somebody is odezwać się do with the genitive: nie odzywa się do mnie.',
    ]
  ),
  przedstawić: page(
    [
      'Powiedzieć, kto jest kim, albo pokazać innym plan czy sprawę.',
      'Назвать людей друг другу или выложить перед всеми план, идею, вопрос.',
      'To tell people who somebody is, or to set out a plan or a case.',
    ],
    [
      ['*przedstaw* się, proszę', 'представьтесь, пожалуйста', 'please introduce yourself'],
      [
        '*przedstawię* wam kolegę',
        'я познакомлю вас с коллегой',
        'I’ll introduce you to a colleague',
      ],
      ['*przedstawiła* nowy plan', 'она изложила новый план', 'she presented the new plan'],
      [
        'film *przedstawia* życie na wsi',
        'фильм показывает деревенскую жизнь',
        'the film shows life in the country',
      ],
      ['kto *przedstawiał* raport?', 'кто представлял отчёт?', 'who presented the report?'],
    ],
    [
      [
        'Kiedy dzwonisz do urzędu, najpierw się *przedstaw*, a potem powiedz, o co chodzi.',
        'Когда звонишь в учреждение, сначала представься, а потом скажи, по какому вопросу.',
        'When you ring an office, first give your name and say what it’s about.',
      ],
      [
        'Teodor *przedstawił* plan urlopu na czterdziestu slajdach.',
        'Теодор изложил план отпуска на сорока слайдах.',
        'Teodor presented the holiday plan in forty slides.',
      ],
      [
        'Przy kasie trzeba *przedstawić* dowód zakupu.',
        'На кассе нужно предъявить подтверждение покупки.',
        'At the till you have to show proof of purchase.',
      ],
    ],
    [
      ['*przedstawić* propozycję', 'внести предложение', 'to put forward a proposal'],
      ['*przedstawić* się z imienia i nazwiska', 'назвать имя и фамилию', 'to give your full name'],
    ],
    [
      '«Представить себе» – это wyobrazić sobie. Przedstawić – познакомить, показать, изложить.',
      'To imagine is wyobrazić sobie. Przedstawić is to introduce or present.',
    ]
  ),
  pochwalić: page(
    [
      'Powiedzieć komuś, że coś zrobił dobrze.',
      'Сказать, что человек сделал что-то хорошо.',
      'To tell somebody that they have done well.',
    ],
    [
      ['szef mnie *pochwalił*', 'шеф меня похвалил', 'the boss praised me'],
      ['*pochwal* go za porządek', 'похвали его за порядок', 'praise him for tidying up'],
      ['wszyscy ją *chwalą*', 'все её хвалят', 'everyone speaks well of her'],
      ['nie ma się czym *chwalić*', 'хвастаться тут нечем', 'it’s nothing to boast about'],
      [
        '*pochwalę* się nowym rowerem',
        'похвастаюсь новым велосипедом',
        'I’ll show off my new bike',
      ],
    ],
    [
      [
        'Klienci *chwalą* tę piekarnię za chleb i za cierpliwość.',
        'Покупатели хвалят эту пекарню за хлеб и за терпение.',
        'Customers praise this bakery for its bread and its patience.',
      ],
      [
        '*Pochwal* psa od razu, inaczej nie zrozumie, za co.',
        'Похвали собаку сразу, иначе она не поймёт, за что.',
        'Praise the dog straight away, or it won’t know what for.',
      ],
      [
        'Dzejson *pochwalił* się nową fryzurą klienta, jakby to była jego własna.',
        'Джейсон похвастался новой стрижкой клиента так, будто это его собственная.',
        'Dzejson showed off a client’s new haircut as if it were his own.',
      ],
    ],
    [
      ['*chwalić* za pracę', 'хвалить за работу', 'to praise somebody for their work'],
      ['*pochwalić* się zdjęciami', 'похвастаться фотографиями', 'to show off your photos'],
    ],
    [
      'Pochwalić się – это «похвастаться», причём без упрёка: pochwal się, co kupiłaś – «ну, показывай».',
      'Pochwalić się means to show off or share good news, often quite kindly.',
    ]
  ),
  krytykować: page(
    [
      'Mówić, co w czymś albo w kimś jest złe.',
      'Говорить, что в ком-то или в чём-то плохо.',
      'To say what is wrong with something or somebody.',
    ],
    [
      [
        'nie *krytykuj* mnie ciągle',
        'хватит меня всё время критиковать',
        'stop criticising me all the time',
      ],
      [
        'klienci *krytykują* nową aplikację',
        'клиенты ругают новое приложение',
        'customers criticise the new app',
      ],
      [
        'ostro *skrytykował* projekt',
        'он резко раскритиковал проект',
        'he sharply criticised the project',
      ],
      [
        '*krytykowała* wszystko i wszystkich',
        'она критиковала всё и всех',
        'she criticised everything and everybody',
      ],
      [
        'najpierw pochwal, potem *skrytykuj*',
        'сначала похвали, потом критикуй',
        'praise first, criticise after',
      ],
    ],
    [
      [
        'Mieszkańcy *skrytykowali* nowy rozkład jazdy na zebraniu z urzędnikami.',
        'Жители раскритиковали новое расписание на встрече с чиновниками.',
        'Residents criticised the new timetable at a meeting with officials.',
      ],
      [
        'Teodor *krytykuje* spokojnie, za to z wykresami.',
        'Теодор критикует спокойно, зато с графиками.',
        'Teodor criticises calmly, but with charts.',
      ],
      [
        'Zanim *skrytykujesz* zupę, przypomnij sobie, kto ją gotował.',
        'Прежде чем ругать суп, вспомни, кто его варил.',
        'Before you criticise the soup, remember who made it.',
      ],
    ],
    [
      ['ostro *krytykować*', 'резко критиковать', 'to criticise sharply'],
      ['*krytykować* za decyzję', 'критиковать за решение', 'to criticise somebody for a decision'],
    ]
  ),
  pogratulować: page(
    [
      'Powiedzieć komuś, że się cieszysz z jego sukcesu.',
      'Сказать человеку, что ты рад его успеху или счастливому событию.',
      'To tell somebody you are glad about their success or good news.',
    ],
    [
      ['*gratuluję* awansu', 'поздравляю с повышением', 'congratulations on your promotion'],
      ['*pogratuluj* mu ode mnie', 'поздравь его от меня', 'congratulate him for me'],
      [
        '*pogratulowali* nam ślubu',
        'нас поздравили со свадьбой',
        'they congratulated us on our wedding',
      ],
      ['chcę ci *pogratulować*', 'хочу тебя поздравить', 'I want to congratulate you'],
      ['wszyscy mu *gratulują*', 'все его поздравляют', 'everybody is congratulating him'],
    ],
    [
      [
        '*Gratulujemy*! Pani wniosek został przyjęty.',
        'Поздравляем! Ваше заявление принято.',
        'Congratulations! Your application has been accepted.',
      ],
      [
        'Profesor *pogratulował* studentce dziecka, a to był pies w wózku.',
        'Профессор поздравил студентку с ребёнком, а в коляске оказалась собака.',
        'The professor congratulated a student on her baby, but it was a dog in the pram.',
      ],
      [
        'Bociana *gratulowała* rywalce tak głośno, że słyszał ją cały teatr.',
        'Бочана поздравляла соперницу так громко, что слышал весь театр.',
        'Bociana congratulated her rival so loudly that the whole theatre heard.',
      ],
    ],
    [
      ['serdecznie *gratulować*', 'сердечно поздравлять', 'to congratulate warmly'],
      ['*pogratulować* sukcesu', 'поздравить с успехом', 'to congratulate on a success'],
    ],
    [
      'Кому и чего: gratuluję ci sukcesu, без «с». А с днём рождения и праздниками не gratulują, а składają życzenia.',
      'Dative for the person, genitive for the reason: gratuluję ci awansu. Not used for birthdays.',
    ]
  ),
  życzyć: page(
    [
      'Powiedzieć, że chcesz, żeby komuś się coś dobrego przydarzyło.',
      'Сказать, что ты хочешь, чтобы с человеком случилось хорошее.',
      'To say you hope something good will happen to somebody.',
    ],
    [
      ['*życzę* miłego dnia', 'хорошего дня', 'have a nice day'],
      ['*życzymy* wesołych świąt', 'желаем весёлых праздников', 'we wish you happy holidays'],
      ['czego pani sobie *życzy*?', 'чего изволите?', 'what would you like?'],
      ['*życzyła* mi szczęścia', 'она пожелала мне удачи', 'she wished me luck'],
      [
        'dziadkowie *życzą* wam zdrowia',
        'бабушка с дедушкой желают вам здоровья',
        'your grandparents wish you good health',
      ],
    ],
    [
      [
        'Na koniec rozmowy kasjerka *życzyła* mi udanego weekendu. Był wtorek.',
        'В конце разговора кассирша пожелала мне хороших выходных. Был вторник.',
        'At the end the cashier wished me a good weekend. It was Tuesday.',
      ],
      [
        '*Życz* mi powodzenia, idę do urzędu bez numerka.',
        'Пожелай мне удачи, я иду в учреждение без талончика.',
        'Wish me luck, I’m going to the office without a queue number.',
      ],
      [
        'Wszystkim pasażerom *życzymy* przyjemnej podróży.',
        'Желаем всем пассажирам приятной поездки.',
        'We wish all passengers a pleasant journey.',
      ],
    ],
    [
      ['*życzyć* powodzenia', 'желать удачи', 'to wish good luck'],
      ['*życzyć* smacznego', 'пожелать приятного аппетита', 'to wish somebody a good meal'],
    ],
    [
      'Пожелание – в родительном: życzę ci szczęścia, miłego dnia. Готовые фразы тоже: smacznego, dobrej nocy.',
      'Dative for the person, genitive for the wish: życzę ci szczęścia.',
    ]
  ),
  rada: page(
    [
      'Zdanie o tym, co ktoś powinien zrobić w swojej sytuacji.',
      'Подсказка, как лучше поступить.',
      'A suggestion about what somebody should do.',
    ],
    [
      ['dobra *rada*', 'хороший совет', 'good advice'],
      ['posłuchać *rady*', 'послушаться совета', 'to take advice'],
      ['dać komuś dobrą *radę*', 'дать кому-то хороший совет', 'to give somebody good advice'],
      ['służyć *radą*', 'помочь советом', 'to be there with advice'],
      ['kilka prostych *rad*', 'несколько простых советов', 'a few simple tips'],
    ],
    [
      [
        'Masz dla mnie jakąś *radę* przed rozmową o pracę?',
        'У тебя есть для меня совет перед собеседованием?',
        'Have you got any advice for me before the job interview?',
      ],
      [
        'Ciocia rozdaje *rady* za darmo i często bez pytania.',
        'Тётя раздаёт советы бесплатно и часто без спроса.',
        'My aunt hands out advice for free and often unasked.',
      ],
      [
        'Dzięki twoim *radom* mój sernik wreszcie nie opadł.',
        'Благодаря твоим советам мой чизкейк наконец не опал.',
        'Thanks to your tips my cheesecake finally didn’t sink.',
      ],
    ],
    [
      ['posłuchać czyjejś *rady*', 'последовать чьему-то совету', 'to follow somebody’s advice'],
      ['nie ma *rady*', 'ничего не поделаешь', 'there’s nothing for it'],
    ],
    [
      '«Я рада» – cieszę się, а rada – это совет. И dać radę – «справиться»: dam radę! «Дать совет» – udzielić rady.',
      'Dać radę means to manage: dam radę, “I’ll cope”. To give advice is udzielić rady or dać dobrą radę.',
    ]
  ),
  doradzić: page(
    [
      'Powiedzieć komuś, co twoim zdaniem będzie dla niego najlepsze.',
      'Подсказать, что, по-твоему, лучше выбрать или сделать.',
      'To tell somebody what you think would be best for them.',
    ],
    [
      ['*doradź* mi coś', 'посоветуй мне что-нибудь', 'give me some advice'],
      [
        'sprzedawca *doradził* rozmiar',
        'продавец подсказал размер',
        'the assistant advised on the size',
      ],
      ['*doradzam* cierpliwość', 'советую набраться терпения', 'I’d advise patience'],
      ['ktoś nam źle *doradził*', 'нам дали плохой совет', 'somebody gave us bad advice'],
      ['bank *doradza* klientom', 'банк консультирует клиентов', 'the bank advises its customers'],
    ],
    [
      [
        'W aptece *doradzili* mi syrop i dużo ciepłej herbaty.',
        'В аптеке мне посоветовали сироп и побольше тёплого чая.',
        'At the chemist’s they recommended a syrup and plenty of warm tea.',
      ],
      [
        'Teodor *doradza* wszystkim zapasową ładowarkę i jeszcze jedną, też zapasową.',
        'Теодор всем советует запасную зарядку и ещё одну запасную.',
        'Teodor advises everybody to have a spare charger, and a spare spare.',
      ],
      [
        'Czy może mi pani *doradzić*, który bilet będzie tańszy?',
        'Вы не подскажете, какой билет будет дешевле?',
        'Could you advise me which ticket would be cheaper?',
      ],
    ],
    [
      ['*doradzić* w wyborze', 'помочь с выбором', 'to help somebody choose'],
      ['szczerze *doradzać*', 'честно советовать', 'to give honest advice'],
    ],
    [
      'Кому – дательный: doradź mi, doradzę ci. А doradca – это советник или консультант.',
      'The person goes in the dative: doradzić komuś.',
    ]
  ),
  pocieszyć: page(
    [
      'Powiedzieć lub zrobić coś, żeby komuś było mniej smutno.',
      'Сказать или сделать что-то, чтобы человеку стало не так грустно.',
      'To say or do something so that somebody feels less sad.',
    ],
    [
      ['bardzo mnie to *pocieszyło*', 'меня это очень утешило', 'that cheered me up a lot'],
      ['*pociesza* mnie jedno', 'меня утешает одно', 'one thing consoles me'],
      [
        '*pociesz* brata po meczu',
        'утешь брата после матча',
        'cheer your brother up after the match',
      ],
      [
        'nie wiem, jak go *pocieszyć*',
        'не знаю, как его утешить',
        'I don’t know how to comfort him',
      ],
      [
        '*pocieszali* się lodami',
        'они утешались мороженым',
        'they consoled themselves with ice cream',
      ],
    ],
    [
      [
        '*Pocieszę* cię: następny egzamin jest już za miesiąc.',
        'Могу тебя утешить: следующий экзамен уже через месяц.',
        'Here’s some comfort: the next exam is only a month away.',
      ],
      [
        'Kiedy oblałam egzamin, mama *pocieszała* mnie pierogami.',
        'Когда я завалила экзамен, мама утешала меня варениками.',
        'When I failed my exam, my mum comforted me with pierogi.',
      ],
      [
        '*Pociesza* nas to, że w całym bloku nie ma ciepłej wody.',
        'Нас утешает то, что во всём доме тоже нет горячей воды.',
        'It’s some comfort that nobody else in the block has hot water either.',
      ],
    ],
    [
      ['próbować *pocieszyć*', 'пытаться утешить', 'to try to comfort somebody'],
      ['*pocieszyć* dziecko', 'утешить ребёнка', 'to comfort a child'],
    ],
    [
      'Это не «потешить» и не «рассмешить»: pocieszyć – «утешить». А «радоваться» – cieszyć się.',
      'Pocieszyć is to comfort. To be glad is cieszyć się.',
    ]
  ),
  szczegół: page(
    [
      'Mała część większej całości: jedna informacja albo jeden element.',
      'Маленькая часть целого: одно уточнение, одна мелочь.',
      'A small part of a bigger whole: one fact or one feature.',
    ],
    [
      ['ważny *szczegół*', 'важная деталь', 'an important detail'],
      ['nie pamiętam *szczegółów*', 'не помню подробностей', 'I don’t remember the details'],
      ['wejść w *szczegóły*', 'вдаваться в подробности', 'to go into detail'],
      ['opisać ze *szczegółami*', 'описать в деталях', 'to describe in detail'],
      ['zacznijmy od *szczegółu*', 'начнём с одной мелочи', 'let’s start with one detail'],
    ],
    [
      [
        '*Szczegóły* oferty znajdziesz na naszej stronie.',
        'Подробности предложения ты найдёшь на нашем сайте.',
        'You’ll find the details of the offer on our website.',
      ],
      [
        'Profesor pamięta każdy *szczegół* bitwy, ale nie pamięta, gdzie ma klucze.',
        'Профессор помнит каждую деталь битвы, но не помнит, где ключи.',
        'The professor remembers every detail of the battle, but not where his keys are.',
      ],
      [
        'W tym *szczególe* tkwi cały problem: szafa jest wyższa niż pokój.',
        'В этой детали вся загвоздка: шкаф выше комнаты.',
        'That detail is the whole problem: the wardrobe is taller than the room.',
      ],
    ],
    [
      ['ze *szczegółami*', 'во всех подробностях', 'in full detail'],
      ['*szczegóły* umowy', 'подробности договора', 'the details of a contract'],
    ]
  ),
  dosłownie: page(
    [
      'Słowo w słowo albo naprawdę tak, bez przesady.',
      'Слово в слово. Или «прямо-таки», когда хотят сказать, что не преувеличивают.',
      'Word for word, or really and truly, with no exaggeration.',
    ],
    [
      ['tłumaczyć *dosłownie*', 'переводить дословно', 'to translate word for word'],
      [
        'brać coś zbyt *dosłownie*',
        'понимать слишком буквально',
        'to take something too literally',
      ],
      ['*dosłownie* wszyscy', 'буквально все', 'literally everyone'],
      ['to *dosłownie* dwa kroki', 'это буквально в двух шагах', 'it’s literally a stone’s throw'],
      ['powtórzyć *dosłownie*', 'повторить слово в слово', 'to repeat word for word'],
    ],
    [
      [
        'Czekaj, będę *dosłownie* za pięć minut.',
        'Подожди, я буду буквально через пять минут.',
        'Hang on, I’ll be there in literally five minutes.',
      ],
      [
        'Poprosiłam, żeby miał oko na zupę, a on wziął to *dosłownie* i patrzył, jak kipi.',
        'Я попросила его присмотреть за супом, а он понял это буквально и смотрел, как тот убегает.',
        'I asked him to keep an eye on the soup, and he took it literally: he watched it boil over.',
      ],
      [
        'Po promocji na masło półki były *dosłownie* puste.',
        'После акции на масло полки были буквально пустыми.',
        'After the butter offer the shelves were literally bare.',
      ],
    ],
    [
      ['brać *dosłownie*', 'воспринимать буквально', 'to take literally'],
      ['cytować *dosłownie*', 'цитировать дословно', 'to quote word for word'],
    ]
  ),
  'dać sobie spokój': page(
    [
      'Przestać próbować, bo coś jest za trudne albo nie ma sensu.',
      'Перестать пытаться, потому что это слишком трудно или нет смысла.',
      'To stop trying because something is too hard or there’s no point.',
    ],
    [
      ['*daj sobie spokój*', 'брось, не трать силы', 'just drop it'],
      ['*dałam sobie spokój* z bieganiem', 'я забросила бег', 'I’ve given up on running'],
      ['chyba *dam sobie spokój*', 'пожалуй, я махну на это рукой', 'I think I’ll give it up'],
      [
        '*dajmy sobie spokój* z tym filmem',
        'давай бросим этот фильм',
        'let’s give up on this film',
      ],
      [
        'pora *dać sobie spokój* z tym remontem',
        'пора плюнуть на этот ремонт',
        'it’s time to give up on this renovation',
      ],
    ],
    [
      [
        '*Daj sobie spokój* z kolejką, kup bilety przez internet.',
        'Брось ты эту очередь, купи билеты в интернете.',
        'Forget the queue, buy the tickets online.',
      ],
      [
        'Próbowaliśmy naprawić ten czajnik, ale w końcu *daliśmy sobie spokój* i kupiliśmy nowy.',
        'Мы пробовали починить этот чайник, но в итоге плюнули и купили новый.',
        'We tried to fix the kettle, but in the end we gave up and bought a new one.',
      ],
      [
        'Bociana *dała sobie spokój* z dietą dokładnie wtedy, kiedy Szarlotka wyjęła ciasto z piekarnika.',
        'Бочана бросила диету ровно в ту минуту, когда Шарлотка достала пирог из духовки.',
        'Bociana gave up on her diet at the very moment Szarlotka took the cake out of the oven.',
      ],
    ],
    [
      ['*dać sobie spokój* z dietą', 'бросить диету', 'to give up on a diet'],
      ['*dać sobie spokój* z szukaniem', 'бросить поиски', 'to give up looking'],
    ],
    [
      'Без sobie смысл другой: daj mi spokój – «оставь меня в покое». Бросают – z czymś: z и творительный падеж.',
      'Without sobie it changes: daj mi spokój is “leave me alone”. What you give up on takes z: z dietą.',
    ]
  ),
};
