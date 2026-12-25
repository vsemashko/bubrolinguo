import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  oszczędzać: page(
    [
      'Nie wydawać i nie zużywać wszystkiego od razu: ani pieniędzy, ani prądu, ani sił.',
      'Не тратить всё сразу: деньги, электричество, силы. Копить на что-то – тоже oszczędzać.',
      'Not to use everything up at once: money, electricity, energy. Saving up for something is oszczędzać too.',
    ],
    [
      ['*oszczędzam* na rower', 'коплю на велосипед', 'I’m saving up for a bike'],
      ['*oszczędza* na jedzeniu', 'экономит на еде', 'he cuts down on food'],
      ['*oszczędzaj* wodę', 'экономь воду', 'save water'],
      ['zaczęli *oszczędzać*', 'они начали экономить', 'they’ve started saving'],
      [
        '*zaoszczędziliśmy* sto złotych',
        'мы сэкономили сто злотых',
        'we’ve saved a hundred zlotys',
      ],
    ],
    [
      [
        'Teodor *zaoszczędził* godzinę i przez dwie zastanawiał się, co z nią zrobić.',
        'Теодор сэкономил час и два часа думал, что с ним делать.',
        'Teodor saved an hour and spent two wondering what to do with it.',
      ],
      [
        '*Oszczędzaliśmy* na remont, ale najpierw zepsuła się pralka, a potem samochód.',
        'Мы копили на ремонт, но сначала сломалась стиралка, а потом автомобиль.',
        'We were saving up for the renovation, but first the washing machine broke down, and then the car.',
      ],
      [
        'Bociana *oszczędza* głos przed premierą i kłóci się z sąsiadem na piśmie.',
        'Перед премьерой Бочана бережёт голос и ругается с соседом письменно.',
        'Bociana is saving her voice for the premiere, so she argues with the neighbour in writing.',
      ],
    ],
    [
      ['*oszczędzać* pieniądze', 'экономить деньги', 'to save money'],
      ['*oszczędzać* na emeryturę', 'копить на пенсию', 'to save for retirement'],
      ['*zaoszczędzić* czas', 'сэкономить время', 'to save time'],
    ],
    [
      'После na всё решает падеж: oszczędzam na rower – коплю на велосипед, oszczędzam na jedzeniu – экономлю на еде. Собирать марки – zbierać.',
      'Mind the case after na: oszczędzam na rower is saving up for a bike, oszczędzam na jedzeniu is spending less on food.',
    ]
  ),
  pożyczyć: page(
    [
      'Dać komuś coś na jakiś czas albo wziąć od kogoś. Potem trzeba to oddać.',
      'И дать на время, и взять на время: по-польски это один глагол. Кто кому, видно по словам komuś и od kogoś.',
      'Both to lend and to borrow: Polish has one verb. You can tell which by komuś (to) and od kogoś (from).',
    ],
    [
      ['*pożycz* mi długopis', 'одолжи мне ручку', 'lend me your pen'],
      ['*pożyczę* ci parasol', 'я одолжу тебе зонт', 'I’ll lend you an umbrella'],
      ['*pożyczyć* od siostry', 'взять взаймы у сестры', 'to borrow from one’s sister'],
      [
        '*pożyczyła* suszarkę od sąsiadki',
        'она взяла на время фен у соседки',
        'she borrowed a hairdryer from her neighbour',
      ],
      ['nie *pożyczam* pieniędzy', 'денег в долг не даю', 'I don’t lend money'],
    ],
    [
      [
        'Sąsiad *pożyczył* ode mnie wiertarkę w maju i od tamtej pory słyszę ją codziennie.',
        'Сосед взял у меня дрель в мае, и с тех пор я слышу её каждый день.',
        'My neighbour borrowed my drill in May, and I’ve heard it every day since.',
      ],
      [
        'Nie *pożyczaj* profesorowi książek, bo odda ci cudze.',
        'Не давай профессору книги: вернёт он чужие.',
        'Don’t lend the professor any books: the ones you get back will be somebody else’s.',
      ],
      [
        'Osobę, która *pożyczyła* moją drabinę, proszę o szybki zwrot. Jestem na dachu.',
        'Того, кто взял мою лестницу, прошу срочно её вернуть. Я на крыше.',
        'Would whoever borrowed my ladder please return it soon. I’m on the roof.',
      ],
    ],
    [
      ['*pożyczyć* pieniądze', 'дать или взять деньги в долг', 'to lend or borrow money'],
      ['*pożyczyć* na chwilę', 'взять на минутку', 'to borrow for a moment'],
    ],
    [
      'Взять у кого-то – od kogoś, а не «u kogoś»: pożyczyć od brata. В прокате и в библиотеке – wypożyczyć.',
      'The little words matter: pożyczyć bratu is to lend to your brother, pożyczyć od brata is to borrow from him.',
    ]
  ),
  dług: page(
    [
      'Pieniądze, które trzeba komuś oddać. Ten ktoś zwykle pamięta o nich lepiej.',
      'Деньги, которые надо вернуть. Тот, кому их должны, обычно помнит о них лучше.',
      'Money you have to give back. The other person usually remembers it better.',
    ],
    [
      ['mam *dług* u brata', 'у меня долг перед братом', 'I owe my brother money'],
      ['spłacić *długi*', 'выплатить долги', 'to pay off one’s debts'],
      ['życie bez *długów*', 'жизнь без долгов', 'life without debts'],
      ['przypomnieć o *długu*', 'напомнить о долге', 'to remind somebody of a debt'],
      ['tonąć w *długach*', 'сидеть по уши в долгах', 'to be up to one’s ears in debt'],
    ],
    [
      [
        'Dzejson nie ma pieniędzy, więc spłaca *dług* fryzurami.',
        'Денег у Джейсона нет, поэтому долг он отдаёт стрижками.',
        'Dzejson has no money, so he’s paying off his debt in haircuts.',
      ],
      [
        'Na liście moich *długów* na pierwszym miejscu jest bank, a na drugim własna córka.',
        'В списке моих долгов на первом месте банк, а на втором – собственная дочь.',
        'On the list of my debts the bank comes first, and my own daughter second.',
      ],
      [
        'Z *długiem* jest jak z praniem: im dłużej leży, tym gorzej wygląda.',
        'Долг – как бельё для стирки: чем дольше лежит, тем хуже выглядит.',
        'A debt is like laundry: the longer you leave it, the worse it looks.',
      ],
    ],
    [
      ['spłacić *dług*', 'выплатить долг', 'to pay off a debt'],
      ['*dług* wdzięczności', 'долг благодарности', 'a debt of gratitude'],
    ],
    [
      'Долг как обязанность – obowiązek. А «я должен сто злотых» – jestem winien sto złotych, «я должна» – jestem winna.',
      'To owe is być winnym: jestem winien sto złotych, and a woman says jestem winna. A moral duty is obowiązek.',
    ]
  ),
  rachunek: page(
    [
      'Kartka z kwotą do zapłaty: za prąd, za telefon, za kolację.',
      'Бумага, где написано, сколько надо заплатить: за свет, за телефон, за ужин.',
      'It says how much you have to pay: for electricity, for the phone, for dinner.',
    ],
    [
      ['*rachunek* za prąd', 'счёт за электричество', 'an electricity bill'],
      ['zapłacić *rachunki*', 'оплатить счета', 'to pay the bills'],
      ['kwota na *rachunku*', 'сумма в счёте', 'the amount on the bill'],
      ['pięć *rachunków* miesięcznie', 'пять счетов в месяц', 'five bills a month'],
      ['kelner z *rachunkiem*', 'официант со счётом', 'a waiter with the bill'],
    ],
    [
      [
        'Czy można podzielić *rachunek*? Kolega zjadł trzy desery.',
        'Можно разделить счёт? Мой приятель съел три десерта.',
        'Could you split the bill? My friend has had three desserts.',
      ],
      [
        'Po ostatnim *rachunku* za ogrzewanie cała rodzina polubiła swetry.',
        'После последнего счёта за отопление вся семья полюбила свитера.',
        'After the last heating bill the whole family took a liking to jumpers.',
      ],
      [
        'Pierwszego płacę *rachunki*, a potem chodzę na spacery, bo są za darmo.',
        'Первого числа я плачу по счетам, а потом хожу гулять, потому что это бесплатно.',
        'On the first I pay the bills, and then I go for walks, because they’re free.',
      ],
    ],
    [
      ['poprosić o *rachunek*', 'попросить счёт', 'to ask for the bill'],
      ['wystawić *rachunek*', 'выставить счёт', 'to issue a bill'],
      ['*rachunek* bankowy', 'банковский счёт', 'a bank account'],
    ],
    [
      'Счёт в банке в разговоре – konto, а rachunek bankowy пишут в документах. Счёт в матче – wynik. В магазине дают paragon.',
      'In a shop you get a paragon, in a restaurant you ask for the rachunek. In documents rachunek bankowy is a bank account.',
    ]
  ),
  przelew: page(
    [
      'Pieniądze idą z konta na konto, a ty siedzisz na kanapie.',
      'Деньги идут со счёта на счёт, а вставать с дивана не нужно.',
      'Money goes from one account to another, and you don’t have to leave the sofa.',
    ],
    [
      ['zrobić *przelew*', 'сделать перевод', 'to make a transfer'],
      ['zapłacić *przelewem*', 'заплатить переводом', 'to pay by bank transfer'],
      ['potwierdzenie *przelewu*', 'подтверждение перевода', 'proof of a transfer'],
      ['błąd w *przelewie*', 'ошибка в переводе', 'a mistake in a transfer'],
      ['kilka *przelewów* dziennie', 'несколько переводов в день', 'a few transfers a day'],
    ],
    [
      [
        'W tytule *przelewu* Karolina napisała „za wszystko” i księgowa dzwoni do dziś.',
        'В назначении перевода Каролина написала «за всё», и бухгалтер звонит до сих пор.',
        'Karolina put “for everything” as the payment reference, and the accountant is still ringing her.',
      ],
      [
        '*Przelew* natychmiastowy trwa kilka sekund, a szukanie okularów pół godziny.',
        'Мгновенный перевод занимает несколько секунд, а поиск очков – полчаса.',
        'An instant transfer takes a few seconds, and finding your glasses takes half an hour.',
      ],
      [
        'Proszę zapłacić *przelewem*, bo terminal ma dzisiaj wolne.',
        'Заплатите, пожалуйста, переводом: у терминала сегодня выходной.',
        'Please pay by transfer: the card terminal has the day off.',
      ],
    ],
    [
      ['tytuł *przelewu*', 'назначение перевода', 'a payment reference'],
      ['*przelew* natychmiastowy', 'мгновенный перевод', 'an instant transfer'],
      ['*przelew* na konto', 'перевод на счёт', 'a transfer to an account'],
    ],
    [
      'Перевод текста – tłumaczenie. А перевести деньги – zrobić przelew или przelać: Przelej mi sto złotych.',
      'There’s a verb too, the same as for pouring: Przelej mi sto złotych. Or simply zrobić przelew.',
    ]
  ),
  wypłacić: page(
    [
      'Wziąć swoje pieniądze z konta i mieć je w ręku.',
      'Взять свои деньги со счёта и держать их в руках. А ещё – выплатить: так говорят о зарплате.',
      'To take your own money out of the bank and hold it in your hand. A firm does it too when it pays wages.',
    ],
    [
      ['*wypłacić* sto złotych', 'снять сто злотых', 'to withdraw a hundred zlotys'],
      ['*wypłaciła* wszystko', 'она сняла всё', 'she withdrew everything'],
      ['*wypłać* mi stówę', 'сними мне сотню', 'get me a hundred out'],
      ['szef *wypłaci* premię', 'начальник выплатит премию', 'the boss will pay a bonus'],
      [
        '*wypłacam* pieniądze raz w miesiącu',
        'снимаю деньги раз в месяц',
        'I withdraw money once a month',
      ],
    ],
    [
      [
        'W wielu sklepach można *wypłacić* pieniądze przy kasie, ale trzeba też coś kupić.',
        'Во многих магазинах можно снять деньги на кассе, но надо ещё что-нибудь купить.',
        'In many shops you can get cash at the till, but you have to buy something too.',
      ],
      [
        'Dzejson *wypłacił* oszczędności i kupił fotel fryzjerski, w którym teraz śpi.',
        'Джейсон снял все сбережения и купил парикмахерское кресло, в котором теперь спит.',
        'Dzejson withdrew his savings and bought a barber’s chair, and now he sleeps in it.',
      ],
      [
        'Firma *wypłaca* pensje dziesiątego, więc jedenastego w biurze jest tort.',
        'Фирма выплачивает зарплату десятого, поэтому одиннадцатого в офисе торт.',
        'The company pays the wages on the tenth, so on the eleventh there’s cake at the office.',
      ],
    ],
    [
      ['*wypłacić* z bankomatu', 'снять в банкомате', 'to withdraw from a cash machine'],
      ['*wypłacić* gotówkę', 'снять наличные', 'to withdraw cash'],
      ['*wypłacić* odszkodowanie', 'выплатить компенсацию', 'to pay out compensation'],
    ],
    [
      'Снять деньги – не «zdjąć», а wypłacić z konta. Положить на счёт – wpłacić: вся разница в одной букве.',
      'One letter changes everything: wypłacić is to take money out, wpłacić is to pay it in.',
    ]
  ),
  gotówka: page(
    [
      'Banknoty i monety, a nie karta ani telefon.',
      'Живые деньги: банкноты и монеты, а не карта и не телефон.',
      'Money you can touch: notes and coins, not a card or a phone.',
    ],
    [
      ['płacić *gotówką*', 'платить наличными', 'to pay cash'],
      ['nie mam *gotówki*', 'у меня нет наличных', 'I have no cash on me'],
      ['tylko *gotówka*', 'только наличные', 'cash only'],
      ['wziąć *gotówkę* na drogę', 'взять в дорогу наличные', 'to take some cash for the journey'],
    ],
    [
      [
        'Pan Rudek nosi *gotówkę* w skarpecie i dlatego tak długo płaci.',
        'Рудек носит наличные в носке, поэтому и расплачивается так долго.',
        'Rudek keeps his cash in his sock, which is why it takes him so long to pay.',
      ],
      [
        '„Kartą czy *gotówką*?” – pyta kasjerka. „Chętnie” – odpowiada profesor.',
        '«Картой или наличными?» – спрашивает кассирша. «С удовольствием», – отвечает профессор.',
        '“Card or cash?” asks the cashier. “Yes, please,” says the professor.',
      ],
      [
        'Nie przyjmują tu kart, więc Karolina pobiegła po *gotówkę* i wróciła z lodami.',
        'Карты тут не принимают, поэтому Каролина побежала за наличными, а вернулась с мороженым.',
        'They don’t take cards, so Karolina ran to get some cash and came back with ice cream.',
      ],
    ],
    [
      ['płatność *gotówką*', 'оплата наличными', 'payment in cash'],
      ['wypłata *gotówki*', 'снятие наличных', 'a cash withdrawal'],
    ],
    [
      'Наличные – слово множественного числа, а gotówka – единственного: mam gotówkę, płacę gotówką.',
      'Paying takes no preposition: płacę gotówką, płacę kartą.',
    ]
  ),
  konto: page(
    [
      'Twoje miejsce w banku albo w internecie. Ma numer, hasło i właściciela.',
      'Твоё место в банке или в интернете: и счёт, и аккаунт.',
      'Your place at a bank or on a website, with a number or a password.',
    ],
    [
      ['założyć *konto*', 'открыть счёт, завести аккаунт', 'to open an account'],
      ['numer *konta*', 'номер счёта', 'an account number'],
      ['pieniądze na *koncie*', 'деньги на счёте', 'money in an account'],
      ['co się dzieje z moim *kontem*?', 'что с моим счётом?', 'what’s going on with my account?'],
      [
        'kilka *kont* w różnych bankach',
        'несколько счетов в разных банках',
        'several accounts with different banks',
      ],
    ],
    [
      [
        'Pan Rudek codziennie sprawdza stan *konta*, ale od samego sprawdzania pieniędzy nie przybywa.',
        'Рудек каждый день проверяет счёт, но от одних проверок денег не прибавляется.',
        'Rudek checks his balance every day, but checking alone doesn’t bring in any money.',
      ],
      [
        'Nie pamiętam hasła do *konta*, na które przychodzi nowe hasło.',
        'Не помню пароль от аккаунта, на который приходит новый пароль.',
        'I’ve forgotten the password to the account where they send the new password.',
      ],
      [
        'Na wspólnym *koncie* od razu widać, kto kupił czwartą parę butów.',
        'На общем счёте сразу видно, кто купил четвёртую пару обуви.',
        'With a joint account you can see at once who bought the fourth pair of shoes.',
      ],
    ],
    [
      ['stan *konta*', 'баланс счёта', 'an account balance'],
      ['wspólne *konto*', 'общий счёт', 'a joint account'],
      ['zalogować się na *konto*', 'войти в аккаунт', 'to log in to an account'],
    ],
    [
      'Счёт, который приносит официант, – rachunek. Konto – это счёт в банке или аккаунт.',
      'Money is na koncie, not “w koncie”. And what the waiter brings is rachunek.',
    ]
  ),
  kredyt: page(
    [
      'Bank daje pieniądze teraz, a ty oddajesz je latami, z odsetkami.',
      'Банк даёт деньги сейчас, а возвращать их надо годами и с процентами.',
      'The bank gives you money now, and you give it back for years, with interest.',
    ],
    [
      ['*kredyt* na mieszkanie', 'кредит на квартиру', 'a loan for a flat'],
      ['spłata *kredytu*', 'выплата кредита', 'the repayment of a loan'],
      ['dom z *kredytem*', 'дом с невыплаченным кредитом', 'a house with a mortgage on it'],
      ['dwa *kredyty* naraz', 'два кредита сразу', 'two loans at once'],
      ['kupić na *kredyt*', 'купить в кредит', 'to buy on credit'],
    ],
    [
      [
        'Po spłacie *kredytu* urządzili przyjęcie i zaprosili na nie panią z banku.',
        'Выплатив кредит, они устроили праздник и пригласили на него сотрудницу банка.',
        'When they had paid off the loan, they threw a party and invited the lady from the bank.',
      ],
      [
        'Doradca tak długo mówił o *kredycie*, że zdążyliśmy zaoszczędzić na mieszkanie.',
        'Консультант так долго рассказывал о кредите, что мы успели накопить на квартиру.',
        'The adviser talked about the loan for so long that we managed to save up for the flat.',
      ],
      [
        'Z *kredytem* na dwadzieścia pięć lat człowiek nagle zaczyna jeść warzywa.',
        'С кредитом на двадцать пять лет человек вдруг начинает есть овощи.',
        'With a twenty-five-year loan you suddenly start eating vegetables.',
      ],
    ],
    [
      ['wziąć *kredyt*', 'взять кредит', 'to take out a loan'],
      ['rata *kredytu*', 'платёж по кредиту', 'a loan instalment'],
      ['*kredyt* hipoteczny', 'ипотека', 'a mortgage'],
    ],
    [
      '«Взять ипотеку» – wziąć kredyt hipoteczny. Польское hipoteka – это залог, запись о долге на квартире.',
      'A mortgage is kredyt hipoteczny. Money from a friend isn’t kredyt but pożyczka.',
    ]
  ),
  reszta: page(
    [
      'Pieniądze, które kasjer oddaje, kiedy dasz za dużo. I wszystko, co zostało.',
      'Деньги, которые возвращает кассир. И вообще всё, что осталось.',
      'The money the cashier gives you back. And everything that’s left over.',
    ],
    [
      ['nie mam jak wydać *reszty*', 'у меня нет сдачи', 'I can’t give you change'],
      ['*reszta* dla pana', 'сдачи не надо', 'keep the change'],
      ['zapomnieć o *reszcie*', 'забыть про сдачу', 'to forget one’s change'],
      ['oddam *resztę* jutro', 'остальное верну завтра', 'I’ll give back the rest tomorrow'],
      ['co z *resztą* grupy?', 'а что с остальной группой?', 'what about the rest of the group?'],
    ],
    [
      [
        'Wieczorem zjadłam tylko jeden kawałek tortu, a *resztę* dopiero po północy.',
        'Вечером я съела только один кусок торта, а остальное – уже после полуночи.',
        'In the evening I ate only one slice of the cake. The rest had to wait until after midnight.',
      ],
      [
        'Proszę od razu przeliczyć *resztę*, bo później nikt pani nie uwierzy.',
        'Пересчитайте сдачу сразу, потом вам никто не поверит.',
        'Please count your change right away: later nobody will believe you.',
      ],
      [
        'Teodor przyszedł punktualnie, a *reszta* gości zgodnie z tradycją.',
        'Теодор пришёл вовремя, а остальные гости – как велит традиция.',
        'Teodor came on time, and the rest of the guests came as tradition requires.',
      ],
    ],
    [
      ['wydać *resztę*', 'дать сдачу', 'to give change'],
      ['*reszta* świata', 'остальной мир', 'the rest of the world'],
      ['bez *reszty*', 'полностью, без остатка', 'completely'],
    ],
    [
      '«Остальные» – это reszta, и глагол стоит в единственном числе: reszta gości przyszła później.',
      'Reszta takes a singular verb: reszta gości przyszła później. Small coins as such are drobne.',
    ]
  ),
  podatek: page(
    [
      'Część pieniędzy, którą zabiera państwo: od pensji, od mieszkania, nawet od bułki.',
      'Часть денег, которую забирает государство: с зарплаты, с квартиры и даже с булочки.',
      'The part of your money that goes to the state: from your pay, your flat, even a bread roll.',
    ],
    [
      ['zapłacić *podatek*', 'заплатить налог', 'to pay a tax'],
      ['zwrot *podatku*', 'возврат налога', 'a tax refund'],
      ['cena z *podatkiem*', 'цена с налогом', 'the price including tax'],
      ['wysokie *podatki*', 'высокие налоги', 'high taxes'],
      ['znać się na *podatkach*', 'разбираться в налогах', 'to know about taxes'],
    ],
    [
      [
        'Teodor rozlicza *podatki* w lutym i do kwietnia pyta wszystkich, czy już to zrobili.',
        'Теодор подаёт налоговую декларацию в феврале и до апреля спрашивает всех, подали ли они свою.',
        'Teodor files his taxes in February and until April asks everyone if they’ve done theirs.',
      ],
      [
        'Od dużej wygranej płaci się *podatek*, więc pan Rudek na wszelki wypadek nie gra.',
        'С крупного выигрыша платят налог, поэтому Рудек на всякий случай не играет.',
        'You pay tax on a big lottery win, so Rudek doesn’t play, just in case.',
      ],
      [
        'Za zwrot *podatku* kupiliśmy toster, bo na wakacje nie starczyło.',
        'На возврат налога мы купили тостер: на отпуск не хватило.',
        'We bought a toaster with our tax refund, because it wasn’t enough for a holiday.',
      ],
    ],
    [
      ['*podatek* dochodowy', 'подоходный налог', 'income tax'],
      ['*podatek* od nieruchomości', 'налог на недвижимость', 'property tax'],
      ['rozliczyć *podatek*', 'подать налоговую декларацию', 'to file a tax return'],
    ],
    [
      'Налог на что-то – podatek od czegoś, а не «na coś»: podatek od nieruchomości. НДС по-польски – VAT.',
      'A tax on something is podatek od czegoś: podatek od nieruchomości. The one in shop prices is VAT, said as one word.',
    ]
  ),
  wydać: page(
    [
      'Zapłacić za coś i nie mieć już tych pieniędzy.',
      'Заплатить за что-то и остаться без этих денег.',
      'To pay for something and no longer have the money.',
    ],
    [
      ['*wydać* na głupoty', 'потратить на ерунду', 'to spend on silly things'],
      [
        'ile *wydajesz* na jedzenie?',
        'сколько ты тратишь на еду?',
        'how much do you spend on food?',
      ],
      ['nie *wydawaj* wszystkiego', 'не трать всё', 'don’t spend it all'],
      ['*wydaliśmy* za dużo', 'мы потратили слишком много', 'we’ve spent too much'],
      ['kasjerka *wyda* resztę', 'кассирша даст сдачу', 'the cashier will give you change'],
    ],
    [
      [
        'Bociana *wydała* na suknię fortunę, więc chodzi w niej nawet do warzywniaka.',
        'Бочана потратила на платье целое состояние, поэтому ходит в нём даже за картошкой.',
        'Bociana spent a fortune on the dress, so she wears it even to the greengrocer’s.',
      ],
      [
        '*Wydaję* więcej, kiedy jestem głodny, dlatego chodzę na zakupy po obiedzie.',
        'На голодный желудок я трачу больше, поэтому хожу за покупками после обеда.',
        'I spend more when I’m hungry, so I do my shopping after lunch.',
      ],
      [
        'Jeśli dziś *wydamy* ostatnie sto złotych, jutro jemy obiad u teściowej.',
        'Если сегодня потратим последние сто злотых, завтра обедаем у тёщи.',
        'If we spend our last hundred zlotys today, tomorrow we’re having lunch at my mother-in-law’s.',
      ],
    ],
    [
      ['*wydać* pieniądze na coś', 'потратить деньги на что-то', 'to spend money on something'],
      ['*wydać* fortunę', 'потратить целое состояние', 'to spend a fortune'],
      ['*wydać* książkę', 'издать книгу', 'to publish a book'],
    ],
    [
      'Wydać – о деньгах, а время проводят: spędzić dzień nad morzem. Wydaje mi się значит «мне кажется».',
      'You spend money with wydać, but time with spędzić: spędzić dzień nad morzem. And wydaje mi się means “it seems to me”.',
    ]
  ),
  portfel: page(
    [
      'Nosi się w nim pieniądze, karty i stare paragony.',
      'В нём носят деньги, карты и старые чеки.',
      'You carry money, cards and old receipts in it.',
    ],
    [
      ['gdzie jest mój *portfel*?', 'где мой кошелёк?', 'where’s my wallet?'],
      ['wyjąć z *portfela*', 'достать из кошелька', 'to take out of one’s wallet'],
      ['pusto w *portfelu*', 'в кошельке пусто', 'the wallet is empty'],
      [
        'co zrobić ze starym *portfelem*?',
        'что делать со старым кошельком?',
        'what to do with an old wallet?',
      ],
      ['półka z *portfelami*', 'полка с кошельками', 'a shelf of wallets'],
    ],
    [
      [
        'Sąsiad nosi w *portfelu* zdjęcie psa, a żona udaje, że tego nie widzi.',
        'Сосед носит в бумажнике фотографию собаки, а жена делает вид, что не замечает.',
        'My neighbour carries a photo of the dog in his wallet, and his wife pretends not to notice.',
      ],
      [
        'Zostawiłam *portfel* w domu i musiałam odłożyć na półkę osiem serów.',
        'Я оставила кошелёк дома, и восемь сыров пришлось вернуть на полку.',
        'I’d left my wallet at home and had to put eight cheeses back on the shelf.',
      ],
      [
        'Złodziej ukradł Dzejsonowi *portfel*, ale po chwili oddał go i dorzucił dwadzieścia złotych.',
        'Вор украл у Джейсона кошелёк, но тут же вернул и добавил двадцать злотых.',
        'A thief stole Dzejson’s wallet, but a moment later he gave it back and added twenty zlotys.',
      ],
    ],
    [
      ['zgubić *portfel*', 'потерять кошелёк', 'to lose one’s wallet'],
      ['skórzany *portfel*', 'кожаный бумажник', 'a leather wallet'],
    ],
    [
      'Портфель для бумаг – teczka или aktówka, школьный – tornister. А portfel помещается в кармане.',
      'A small purse for coins is portmonetka, and a handbag is torebka. Portfel fits inside it.',
    ]
  ),
  bankomat: page(
    [
      'Maszyna w ścianie, która daje pieniądze. Niestety twoje własne.',
      'Машина в стене, которая выдаёт деньги. К сожалению, твои собственные.',
      'A machine in the wall that gives you money. Unfortunately, it’s your own.',
    ],
    [
      ['gdzie tu jest *bankomat*?', 'где здесь банкомат?', 'where’s the cash machine here?'],
      ['kolejka do *bankomatu*', 'очередь к банкомату', 'a queue for the cash machine'],
      ['spotkać się przy *bankomacie*', 'встретиться у банкомата', 'to meet by the cash machine'],
      [
        'stać przed *bankomatem*',
        'стоять перед банкоматом',
        'to stand in front of the cash machine',
      ],
      ['mało *bankomatów* na wsi', 'мало банкоматов в деревне', 'few cash machines in the country'],
    ],
    [
      [
        'Profesor wpisał w *bankomacie* rok bitwy pod Grunwaldem i to naprawdę był jego PIN.',
        'Профессор набрал в банкомате год Грюнвальдской битвы, и это действительно был его PIN-код.',
        'The professor typed the year of the Battle of Grunwald into the cash machine, and it really was his PIN.',
      ],
      [
        'Najbliższy *bankomat* jest na stacji benzynowej, dziesięć minut stąd rowerem.',
        'Ближайший банкомат на заправке, десять минут на велосипеде.',
        'The nearest cash machine is at the petrol station, ten minutes away by bike.',
      ],
      [
        '*Bankomat* pyta, czy pokazać stan konta. Wolę nie wiedzieć.',
        'Банкомат спрашивает, показать ли баланс. Лучше не знать.',
        'The cash machine asks whether to show my balance. I’d rather not know.',
      ],
    ],
    [
      ['wypłacić z *bankomatu*', 'снять в банкомате', 'to withdraw from a cash machine'],
      ['karta do *bankomatu*', 'карта для банкомата', 'a cash card'],
    ],
    [
      'Деньги снимают z bankomatu: wypłacić z bankomatu. А чтобы положить их на счёт, ищут wpłatomat.',
      'You take money out z bankomatu. To pay it in, look for a wpłatomat.',
    ]
  ),
  ubezpieczenie: page(
    [
      'Płacisz co roku i masz nadzieję, że się nie przyda.',
      'Платишь каждый год и надеешься, что не пригодится.',
      'You pay every year and hope you’ll never need it.',
    ],
    [
      ['*ubezpieczenie* samochodu', 'страховка на машину', 'car insurance'],
      ['jeździć bez *ubezpieczenia*', 'ездить без страховки', 'to drive without insurance'],
      ['wycieczka z *ubezpieczeniem*', 'поездка со страховкой', 'a trip with insurance included'],
      [
        'w *ubezpieczeniu* tego nie ma',
        'в страховку это не входит',
        'the insurance doesn’t cover it',
      ],
      ['kilka *ubezpieczeń* naraz', 'несколько страховок сразу', 'several policies at once'],
    ],
    [
      [
        'W umowie *ubezpieczenia* najciekawsze rzeczy są napisane najmniejszymi literami.',
        'В договоре страхования самое интересное написано самыми мелкими буквами.',
        'In an insurance contract the most interesting things are in the smallest print.',
      ],
      [
        'Teodor ma *ubezpieczenie* od wszystkiego, nawet od niespodzianek na urodziny.',
        'У Теодора страховка от всего, даже от сюрпризов на день рождения.',
        'Teodor has insurance against everything, even against birthday surprises.',
      ],
      [
        'Czy to *ubezpieczenie* działa też za granicą, czy tylko do Zakopanego?',
        'Эта страховка действует и за границей или только до Закопане?',
        'Does this insurance work abroad too, or only as far as Zakopane?',
      ],
    ],
    [
      ['wykupić *ubezpieczenie*', 'оформить страховку', 'to take out insurance'],
      ['*ubezpieczenie* zdrowotne', 'медицинская страховка', 'health insurance'],
      ['*ubezpieczenie* społeczne', 'социальное страхование', 'social insurance'],
    ],
    [
      'Три похожих слова: ubezpieczenie – страховка, zabezpieczenie – защита, bezpieczeństwo – безопасность.',
      'Three words that look alike: ubezpieczenie is insurance, zabezpieczenie is protection, bezpieczeństwo is safety.',
    ]
  ),
  'stać mnie na': page(
    [
      'Mam na to dość pieniędzy. Najczęściej słychać to z „nie” na początku.',
      'На это хватает денег. Чаще всего фраза начинается с nie.',
      'I have enough money for it. Mostly you hear it with nie in front.',
    ],
    [
      ['nie *stać mnie na* taksówkę', 'такси мне не по карману', 'I can’t afford a taxi'],
      ['*stać go na* to', 'он может себе это позволить', 'he can afford it'],
      ['czy *stać nas na* remont?', 'потянем ли мы ремонт?', 'can we afford the renovation?'],
      [
        'nie *było mnie stać* na kino',
        'на кино у меня не хватало денег',
        'I couldn’t afford the cinema',
      ],
      [
        'kiedyś *będzie nas stać* na dom',
        'когда-нибудь мы сможем позволить себе дом',
        'one day we’ll be able to afford a house',
      ],
    ],
    [
      [
        'Na studiach *było mnie stać* tylko na makaron, za to w pięciu kształtach.',
        'В студенческие годы денег хватало только на макароны, зато пяти видов.',
        'As a student I could only afford pasta, but in five shapes.',
      ],
      [
        'Pana Rudka *stać na* nowy telewizor, ale do starego już się przyzwyczaił.',
        'Рудек может позволить себе новый телевизор, но к старому он уже привык.',
        'Rudek can afford a new TV, but he’s used to the old one.',
      ],
      [
        'Jeśli nie *stać cię na* hotel, śpij u Szarlotki. Rano będą bułeczki.',
        'Если отель не по карману, ночуй у Шарлотки. Утром будут булочки.',
        'If you can’t afford a hotel, stay at Szarlotka’s. There’ll be rolls in the morning.',
      ],
    ],
    [
      ['nie *stać mnie* na to', 'мне это не по карману', 'I can’t afford it'],
      ['*stać cię* na więcej', 'тебе по силам большее', 'you can do better'],
    ],
    [
      'Stać здесь не «стоять» и не меняется, а человек – в винительном: stać mnie, stać ją, stać Karolinę. В прошлом: było mnie stać.',
      'Stać never changes here, and the person is in the accusative: stać mnie, stać ją, stać Karolinę. In the past: było mnie stać.',
    ]
  ),
};
