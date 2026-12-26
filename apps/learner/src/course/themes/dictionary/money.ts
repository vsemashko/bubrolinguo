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
  koszt: page(
    [
      'Pieniądze, które trzeba wydać, żeby coś mieć albo zrobić.',
      'Во что обходится вещь или дело: деньги, которые придётся на это выложить.',
      'The money you have to spend to get or do something.',
    ],
    [
      ['*koszt* naprawy', 'стоимость ремонта', 'the cost of the repair'],
      ['*koszty* życia', 'расходы на жизнь', 'the cost of living'],
      ['zwrot *kosztów* dojazdu', 'возмещение расходов на дорогу', 'a refund of travel expenses'],
      ['obiad na *koszt* firmy', 'обед за счёт фирмы', 'lunch on the company'],
      [
        'tanio, ale *kosztem* jakości',
        'дёшево, но в ущерб качеству',
        'cheap, but at the expense of quality',
      ],
    ],
    [
      [
        'Ile wynosi *koszt* dostawy za granicę?',
        'Сколько стоит доставка за границу?',
        'How much does delivery abroad cost?',
      ],
      [
        'Teodor wpisał do tabeli wszystkie *koszty* urlopu, nawet lody, których jeszcze nie zjadł.',
        'Теодор внёс в таблицу все расходы на отпуск, даже ещё не съеденное мороженое.',
        'Teodor put every holiday cost into a spreadsheet, even ice creams he hadn’t eaten yet.',
      ],
      [
        'Przy trójce dzieci *koszty* wyjazdu szybko rosną.',
        'С тремя детьми расходы на поездку растут быстро.',
        'With three children the cost of a trip soon adds up.',
      ],
    ],
    [
      ['ponosić *koszty*', 'нести расходы', 'to bear the costs'],
      [
        '*koszty* utrzymania mieszkania',
        'расходы на содержание квартиры',
        'the running costs of a flat',
      ],
      ['obniżyć *koszty*', 'сократить расходы', 'to cut costs'],
    ]
  ),
  wydatek: page(
    [
      'To, na co idą twoje pieniądze: rachunek, zakup, bilet.',
      'То, на что уходят деньги: счёт, покупка, билет.',
      'Something your money goes on: a bill, a purchase, a ticket.',
    ],
    [
      ['duży *wydatek*', 'крупная трата', 'a big expense'],
      [
        'nie stać mnie na taki *wydatek*',
        'такая трата мне не по карману',
        'I can’t afford an expense like that',
      ],
      ['ograniczyć *wydatki*', 'урезать расходы', 'to cut back on spending'],
      ['lista *wydatków*', 'список расходов', 'a list of expenses'],
      ['liczyć się z *wydatkiem*', 'быть готовым к трате', 'to expect to have to pay'],
    ],
    [
      [
        'W grudniu zawsze mamy więcej *wydatków* niż pomysłów na prezenty.',
        'В декабре расходов у нас всегда больше, чем идей для подарков.',
        'In December we always have more expenses than ideas for presents.',
      ],
      [
        'Bociana uważa nowy kapelusz za *wydatek* służbowy, bo śpiewa w nim przed lustrem.',
        'Бочана считает новую шляпу рабочими расходами: она поёт в ней перед зеркалом.',
        'Bociana counts a new hat as a work expense, because she sings in it in front of the mirror.',
      ],
      [
        'Naprawa hamulców to *wydatek* rzędu kilkuset złotych.',
        'Ремонт тормозов обойдётся в несколько сотен злотых.',
        'Fixing the brakes will cost a few hundred zlotys.',
      ],
    ],
    [
      ['nieprzewidziany *wydatek*', 'непредвиденный расход', 'an unexpected expense'],
      ['domowe *wydatki*', 'расходы на хозяйство', 'household expenses'],
      ['pokryć *wydatki*', 'покрыть расходы', 'to cover expenses'],
    ]
  ),
  dochód: page(
    [
      'Pieniądze, które dostajesz z pracy, z wynajmu albo z innego źródła.',
      'Деньги, которые к тебе приходят: с работы, от сдачи жилья и так далее.',
      'Money that comes in to you from work, rent or somewhere else.',
    ],
    [
      ['miesięczny *dochód*', 'ежемесячный доход', 'monthly income'],
      ['zaświadczenie o *dochodach*', 'справка о доходах', 'proof of income'],
      ['podatek od *dochodu*', 'налог с дохода', 'tax on income'],
      ['rodzina z jednym *dochodem*', 'семья с одним доходом', 'a family with one income'],
      ['*dochody* rodziny', 'доходы семьи', 'the family’s income'],
    ],
    [
      [
        'Bank chce zobaczyć twoje *dochody* z ostatnich trzech miesięcy.',
        'Банк хочет увидеть твои доходы за последние три месяца.',
        'The bank wants to see your income for the last three months.',
      ],
      [
        '*Dochód* z kiermaszu pójdzie na nowe ławki przed szkołą.',
        'Выручка с ярмарки пойдёт на новые скамейки перед школой.',
        'The money raised at the fair will go on new benches outside the school.',
      ],
      [
        'Dzejson policzył *dochody* z napiwków i wyszło mu, że połowę dała jedna zadowolona pani.',
        'Джейсон посчитал доход от чаевых: половину дала одна довольная клиентка.',
        'Dzejson added up his income from tips and found that half came from one happy lady.',
      ],
    ],
    [
      ['*dochód* na osobę', 'доход на человека', 'income per person'],
      ['dodatkowe źródło *dochodu*', 'дополнительный источник дохода', 'an extra source of income'],
    ],
    [
      'Ó есть только в словарной форме: dochód, но dochodu, dochody. А przychód – это всё поступившее, ещё до вычета расходов.',
      'Only the basic form has ó: dochód, but dochodu. Przychód is what comes in before costs are taken off.',
    ]
  ),
  oszczędności: page(
    [
      'Pieniądze, których nie wydajesz, tylko odkładasz na później.',
      'Деньги, которые не тратят, а откладывают на потом.',
      'Money you don’t spend but put aside for later.',
    ],
    [
      ['moje *oszczędności*', 'мои сбережения', 'my savings'],
      ['nie mam *oszczędności*', 'у меня нет сбережений', 'I have no savings'],
      ['dzięki *oszczędnościom*', 'благодаря сбережениям', 'thanks to savings'],
      ['rozmawiać o *oszczędnościach*', 'говорить о сбережениях', 'to talk about savings'],
      ['co zrobić z *oszczędnościami*', 'что делать со сбережениями', 'what to do with savings'],
    ],
    [
      [
        'Po remoncie z naszych *oszczędności* zostały wspomnienia i pół worka kleju.',
        'После ремонта от наших сбережений остались воспоминания и полмешка клея.',
        'After the renovation, all that was left of our savings was memories and half a bag of glue.',
      ],
      [
        'Karolina trzyma *oszczędności* na osobnym koncie, żeby ich nie widzieć.',
        'Каролина держит сбережения на отдельном счёте, чтобы они не попадались на глаза.',
        'Karolina keeps her savings in a separate account so that she doesn’t see them.',
      ],
      [
        'Warto mieć *oszczędności* na czarną godzinę.',
        'Хорошо иметь сбережения на чёрный день.',
        'It’s worth having savings for a rainy day.',
      ],
    ],
    [
      ['*oszczędności* życia', 'сбережения всей жизни', 'life savings'],
      ['sięgnąć do *oszczędności*', 'залезть в сбережения', 'to dip into your savings'],
    ],
    [
      'В этом значении только множественное число. Oszczędność в единственном – это бережливость или экономия.',
      'In this sense it is always plural. The singular oszczędność means thrift or a saving.',
    ]
  ),
  rata: page(
    [
      'Jedna z części, na które dzieli się dużą płatność, płacona na przykład co miesiąc.',
      'Одна из частей большой суммы, которую платят, скажем, раз в месяц.',
      'One of the parts a big payment is split into, paid every month, say.',
    ],
    [
      ['miesięczna *rata*', 'ежемесячный платёж', 'a monthly instalment'],
      ['kupić coś na *raty*', 'купить в рассрочку', 'to buy on instalments'],
      ['spóźnić się z *ratą*', 'просрочить платёж', 'to be late with a payment'],
      ['płacić w *ratach*', 'платить частями', 'to pay in instalments'],
      ['zostało dziesięć *rat*', 'осталось десять платежей', 'ten instalments to go'],
    ],
    [
      [
        'Czy można tę opłatę rozłożyć na *raty*?',
        'Можно ли разбить этот платёж на части?',
        'Can this fee be paid in instalments?',
      ],
      [
        'Pan Rudek dostał przypomnienie o *racie* i przez godzinę tłumaczył mu, że nie ma czasu.',
        'Рудек получил напоминание о платеже и час объяснял напоминанию, что ему некогда.',
        'Rudek got a reminder about an instalment and spent an hour telling the reminder that he was busy.',
      ],
      [
        '*Rata* kredytu schodzi z konta piątego każdego miesiąca.',
        'Платёж по кредиту списывается пятого числа каждого месяца.',
        'The loan payment leaves the account on the fifth of every month.',
      ],
    ],
    [
      ['*rata* kredytu', 'платёж по кредиту', 'a loan instalment'],
      ['*raty* zero procent', 'рассрочка без процентов', 'interest-free credit'],
    ]
  ),
  odsetki: page(
    [
      'Pieniądze, które płacisz za pożyczkę albo dostajesz za trzymanie pieniędzy w banku.',
      'Плата за то, что деньгами пользуются: ты платишь банку за кредит, а банк тебе за вклад.',
      'What you pay for borrowing money, or what the bank pays you for keeping it there.',
    ],
    [
      ['wysokie *odsetki*', 'высокие проценты', 'high interest'],
      ['pożyczka bez *odsetek*', 'беспроцентный заём', 'an interest-free loan'],
      ['zarabiać na *odsetkach*', 'зарабатывать на процентах', 'to make money from interest'],
      ['razem z *odsetkami*', 'вместе с процентами', 'with interest'],
      [
        'dzięki *odsetkom* suma rośnie',
        'благодаря процентам сумма растёт',
        'the sum grows with interest',
      ],
    ],
    [
      [
        'Jeśli spóźnisz się z opłatą, naliczą ci *odsetki*.',
        'Если опоздаешь с оплатой, начислят проценты.',
        'If you pay late, they’ll charge you interest.',
      ],
      [
        'Teodor oddał dług koledze razem z *odsetkami*, czyli z dwoma pierogami.',
        'Теодор вернул другу долг с процентами, то есть с двумя варениками.',
        'Teodor paid his friend back with interest, namely two pierogi.',
      ],
      [
        '*Odsetki* od lokaty bank dopisuje po trzech miesiącach.',
        'Проценты по вкладу банк начисляет через три месяца.',
        'The bank adds the interest on a deposit after three months.',
      ],
    ],
    [
      ['*odsetki* od kredytu', 'проценты по кредиту', 'interest on a loan'],
      ['naliczać *odsetki*', 'начислять проценты', 'to charge interest'],
    ],
    [
      'Проценты банка – это odsetki, всегда во множественном. Procent – это доля: pięć procent.',
      'Money interest is odsetki, always plural. Procent is a share: pięć procent.',
    ]
  ),
  procent: page(
    [
      'Jedna setna część. Zapisuje się go znakiem %.',
      'Одна сотая часть чего-нибудь, на письме значок %.',
      'One hundredth part of something, written %.',
    ],
    [
      ['dziesięć *procent* taniej', 'на десять процентов дешевле', 'ten per cent cheaper'],
      [
        'spadek o ułamek *procentu*',
        'снижение на долю процента',
        'a fall of a fraction of a per cent',
      ],
      ['wysoki *procent* mieszkańców', 'высокий процент жителей', 'a high percentage of residents'],
      ['liczyć w *procentach*', 'считать в процентах', 'to count in percentages'],
      [
        'te *procenty* nie sumują się do stu',
        'эти проценты в сумме не дают ста',
        'these percentages don’t add up to a hundred',
      ],
    ],
    [
      [
        'Telefon pokazuje trzy *procent* baterii i jeszcze robi aktualizację.',
        'Телефон показывает три процента заряда и ещё затеял обновление.',
        'The phone shows three per cent battery and has still started an update.',
      ],
      [
        'Sernik Szarlotki to ser, cukier i dziesięć *procent* tajemnicy.',
        'Чизкейк Шарлотки – это творог, сахар и десять процентов тайны.',
        'Szarlotka’s cheesecake is curd cheese, sugar and ten per cent mystery.',
      ],
      [
        'Ceny wzrosły w tym roku o kilka *procent*.',
        'Цены в этом году выросли на несколько процентов.',
        'Prices have gone up a few per cent this year.',
      ],
    ],
    [
      ['na sto *procent*', 'на все сто', 'a hundred per cent'],
      ['o dwadzieścia *procent* więcej', 'на двадцать процентов больше', 'twenty per cent more'],
    ],
    [
      'После числа – procent, без окончания: pięć procent, а не «procentów».',
      'After a number the word has no ending: pięć procent, not “procentów”.',
    ]
  ),
  waluta: page(
    [
      'Pieniądze danego kraju, na przykład złoty, euro albo korona.',
      'Деньги той или иной страны: злотый, евро, крона.',
      'The money a country uses, such as the zloty, the euro or the crown.',
    ],
    [
      ['obca *waluta*', 'иностранная валюта', 'a foreign currency'],
      ['płacić w obcej *walucie*', 'платить в иностранной валюте', 'to pay in a foreign currency'],
      ['wymienić *walutę*', 'поменять валюту', 'to change money'],
      ['kursy *walut*', 'курсы валют', 'exchange rates'],
      ['handel *walutą*', 'торговля валютой', 'currency trading'],
    ],
    [
      [
        'W jakiej *walucie* jest ta cena?',
        'В какой валюте эта цена?',
        'What currency is this price in?',
      ],
      [
        'Złoty to polska *waluta*, a jeden złoty ma sto groszy.',
        'Злотый – польская валюта, в одном злотом сто грошей.',
        'The zloty is the Polish currency, and one zloty is a hundred groszy.',
      ],
      [
        'Na szkolnym jarmarku jedyną *walutą* były żetony z tektury.',
        'На школьной ярмарке единственной валютой были картонные жетоны.',
        'At the school fair the only currency was cardboard tokens.',
      ],
    ],
    [
      ['stabilna *waluta*', 'устойчивая валюта', 'a stable currency'],
      [
        'przeliczyć na inną *walutę*',
        'пересчитать в другую валюту',
        'to convert into another currency',
      ],
    ],
    [
      'Waluta – любая денежная единица, и злотый тоже. Иностранную уточняют: obca waluta.',
      'Waluta is any currency, the zloty included. For a foreign one, say obca waluta.',
    ]
  ),
  kurs: page(
    [
      'Cena jednej waluty w drugiej, a także seria lekcji na jeden temat.',
      'Сколько одна валюта стоит в другой, а ещё цикл занятий по какому-то предмету.',
      'The price of one currency in another, or a series of lessons on one subject.',
    ],
    [
      ['*kurs* euro', 'курс евро', 'the euro rate'],
      ['po korzystnym *kursie*', 'по выгодному курсу', 'at a good rate'],
      ['zapisać się na *kurs*', 'записаться на курсы', 'to sign up for a course'],
      ['koniec *kursu*', 'конец курса', 'the end of the course'],
      ['wahania *kursów*', 'колебания курсов', 'swings in exchange rates'],
    ],
    [
      [
        'Po jakim *kursie* przeliczył pan te pieniądze?',
        'По какому курсу вы пересчитали эти деньги?',
        'What rate did you use to convert that money?',
      ],
      [
        'Na *kursie* tańca Dzejson podniósł partnerkę, choć to był walc.',
        'На курсах танцев Джейсон поднял партнёршу, хотя это был вальс.',
        'At dance classes Dzejson lifted his partner into the air, although it was a waltz.',
      ],
      [
        '*Kurs* polskiego zaczyna się w październiku i trwa do czerwca.',
        'Курсы польского начинаются в октябре и идут до июня.',
        'The Polish course starts in October and runs until June.',
      ],
    ],
    [
      ['*kurs* na prawo jazdy', 'курсы вождения', 'driving lessons'],
      ['*kurs* wymiany', 'обменный курс', 'the exchange rate'],
    ],
    [
      'Курсы – в единственном числе: zapisać się na kurs, na kursie. Kursy во множественном – это несколько разных.',
      'One set of classes is singular: kurs, na kursie. Kursy means several different ones.',
    ]
  ),
  kantor: page(
    [
      'Małe okienko albo sklepik, gdzie wymienia się jedne pieniądze na drugie.',
      'Окошко или маленькая контора, где одни деньги меняют на другие.',
      'A small office or window where you change one currency for another.',
    ],
    [
      ['*kantor* czynny całą dobę', 'круглосуточный обменник', 'a round-the-clock exchange office'],
      ['nie ma tu *kantoru*', 'здесь нет обменника', 'there’s no exchange office here'],
      [
        'wymienić pieniądze w *kantorze*',
        'поменять деньги в обменнике',
        'to change money at an exchange office',
      ],
      [
        'apteka obok *kantoru*',
        'аптека рядом с обменником',
        'the chemist’s next to the exchange office',
      ],
      ['*kantory* na granicy', 'обменники на границе', 'exchange offices at the border'],
    ],
    [
      [
        'W *kantorze* obok rynku kurs jest lepszy niż na lotnisku.',
        'В обменнике у рыночной площади курс лучше, чем в аэропорту.',
        'The rate at the exchange office by the square is better than at the airport.',
      ],
      [
        'Pan Rudek porównał kursy w trzech *kantorach* i zarobił czterdzieści groszy.',
        'Рудек сравнил курсы в трёх обменниках и выиграл сорок грошей.',
        'Rudek compared the rates at three exchange offices and came out forty groszy ahead.',
      ],
      [
        'Czy ten *kantor* przyjmuje karty?',
        'В этом обменнике можно платить картой?',
        'Does this exchange office take cards?',
      ],
    ],
    [
      ['*kantor* wymiany walut', 'пункт обмена валют', 'a currency exchange office'],
      ['*kantor* internetowy', 'онлайн-обменник', 'an online currency exchange'],
    ],
    [
      'Это не «контора». Контора или офис – biuro, а в kantor идут только менять деньги.',
      'A kantor is only for changing money. An ordinary office is a biuro.',
    ]
  ),
  wpłacić: page(
    [
      'Oddać pieniądze do banku albo przesłać je komuś na rachunek.',
      'Положить деньги на счёт, свой или чужой, наличными или переводом.',
      'To put money into an account, your own or somebody else’s.',
    ],
    [
      ['*wpłacę* jutro', 'внесу завтра', 'I’ll pay it in tomorrow'],
      ['*wpłaciła* zaliczkę', 'она внесла аванс', 'she paid a deposit'],
      ['*wpłać* na to konto', 'переведи на этот счёт', 'pay it into this account'],
      [
        '*wpłacam* co miesiąc sto złotych',
        'я вношу по сто злотых в месяц',
        'I pay in a hundred zlotys a month',
      ],
      [
        '*wpłacać* gotówkę we wpłatomacie',
        'вносить наличные через банкомат',
        'to pay in cash at a deposit machine',
      ],
    ],
    [
      [
        'Żeby zarezerwować pokój, trzeba *wpłacić* dwieście złotych zaliczki.',
        'Чтобы забронировать номер, нужно внести предоплату в двести злотых.',
        'To book the room you have to pay a two hundred zloty deposit.',
      ],
      [
        'Teodor od stycznia *wpłaca* pieniądze na wakacyjne konto, więc w lipcu będzie nieznośnie zadowolony.',
        'Теодор с января пополняет отпускной счёт, так что в июле будет невыносимо доволен.',
        'Teodor has been paying into the holiday fund since January, so in July he’ll be unbearably pleased.',
      ],
      [
        'Całą kwotę za wycieczkę *wpłaciliśmy* już w maju.',
        'Мы внесли всю сумму за поездку ещё в мае.',
        'We paid for the trip in full back in May.',
      ],
    ],
    [
      ['*wpłacić* zaliczkę', 'внести аванс', 'to pay a deposit'],
      ['*wpłacić* na konto', 'положить на счёт', 'to pay into an account'],
    ],
    [
      'Всего одна буква: wpłacić – внести на счёт, wypłacić – снять или выдать деньги.',
      'Only one letter apart: wpłacić is to pay in, wypłacić is to take out or pay out.',
    ]
  ),
  spłacić: page(
    [
      'Oddać do końca pożyczone pieniądze, często po kawałku.',
      'Вернуть всё, что взято в долг, нередко по частям.',
      'To give back all the money you borrowed, often bit by bit.',
    ],
    [
      ['*spłacić* dług', 'погасить долг', 'to pay off a debt'],
      ['*spłacę* cię w piątek', 'в пятницу верну тебе долг', 'I’ll pay you back on Friday'],
      ['*spłaciła* całą pożyczkę', 'она выплатила весь заём', 'she paid off the whole loan'],
      [
        '*spłacamy* kredyt od roku',
        'мы уже год выплачиваем кредит',
        'we’ve been repaying the loan for a year',
      ],
      [
        'trudno *spłacać* dwa kredyty naraz',
        'трудно платить два кредита сразу',
        'it’s hard to repay two loans at once',
      ],
    ],
    [
      [
        'Samochód *spłaciliśmy* rok przed terminem.',
        'Кредит за машину мы выплатили на год раньше срока.',
        'We paid off the car a year early.',
      ],
      [
        'Bociana *spłaca* bratu dług koncertami, po jednej arii za każde pięćdziesiąt złotych.',
        'Бочана отдаёт брату долг концертами: по арии за каждые пятьдесят злотых.',
        'Bociana is paying her brother back in recitals, one aria for every fifty zlotys.',
      ],
      [
        'Ile lat będziesz *spłacać* ten kredyt?',
        'Сколько лет ты будешь выплачивать этот кредит?',
        'How many years will you be paying off this loan?',
      ],
    ],
    [
      ['*spłacić* kredyt przed czasem', 'погасить кредит досрочно', 'to repay a loan early'],
      ['*spłacać* w ratach', 'выплачивать частями', 'to repay in instalments'],
    ]
  ),
  zarobić: page(
    [
      'Dostać pieniądze za pracę albo za coś, co się sprzedaje.',
      'Получить деньги за работу или за то, что продаёшь.',
      'To get money for your work or for something you sell.',
    ],
    [
      ['*zarobić* na wakacje', 'заработать на отпуск', 'to earn money for a holiday'],
      ['ile pan *zarabia*?', 'сколько вы зарабатываете?', 'how much do you earn?'],
      [
        '*zarobiłam* trzysta złotych',
        'я заработала триста злотых',
        'I earned three hundred zlotys',
      ],
      ['nieźle na tym *zarobili*', 'они неплохо на этом заработали', 'they made good money on it'],
      [
        '*zarobisz* więcej po szkoleniu',
        'после обучения будешь зарабатывать больше',
        'you’ll earn more after the training',
      ],
    ],
    [
      [
        'Dzejson *zarabia* lepiej w grudniu, bo wszyscy chcą dobrze wyglądać przy świątecznym stole.',
        'В декабре Джейсон зарабатывает больше: всем хочется хорошо выглядеть за праздничным столом.',
        'Dzejson earns more in December, because everyone wants to look good at Christmas dinner.',
      ],
      [
        'Na nadgodzinach można sporo *zarobić*, tylko nie ma kiedy tego wydać.',
        'На сверхурочных можно прилично заработать, вот только тратить некогда.',
        'You can earn a lot from overtime, but there’s no time to spend it.',
      ],
      [
        'Studentka *zarabia* na życie, opiekując się dziećmi.',
        'Студентка зарабатывает на жизнь, сидя с детьми.',
        'The student earns her living by looking after children.',
      ],
    ],
    [
      ['*zarabiać* na życie', 'зарабатывать на жизнь', 'to earn a living'],
      ['dobrze *zarabiać*', 'хорошо зарабатывать', 'to be well paid'],
    ]
  ),
  emerytura: page(
    [
      'Czas, kiedy ze względu na wiek można już nie pracować, i pieniądze wypłacane wtedy co miesiąc.',
      'Время, когда по возрасту уже можно не работать, и деньги, которые тогда платят каждый месяц.',
      'The time when you’re old enough to stop working, and the money you’re paid every month then.',
    ],
    [
      ['niska *emerytura*', 'маленькая пенсия', 'a small pension'],
      ['przejść na *emeryturę*', 'выйти на пенсию', 'to retire'],
      ['być na *emeryturze*', 'быть на пенсии', 'to be retired'],
      ['dorabiać do *emerytury*', 'подрабатывать к пенсии', 'to top up your pension with a job'],
      ['żyć z dwóch *emerytur*', 'жить на две пенсии', 'to live on two pensions'],
    ],
    [
      [
        'Po przejściu na *emeryturę* mama zapisała się na kurs pływania.',
        'Выйдя на пенсию, мама записалась на плавание.',
        'After retiring, Mum signed up for swimming lessons.',
      ],
      [
        'Pan Rudek czeka na *emeryturę*, żeby spokojnie drzemać w godzinach pracy.',
        'Рудек ждёт пенсии, чтобы спокойно дремать в рабочее время.',
        'Rudek is looking forward to retiring so that he can nap in peace during working hours.',
      ],
      [
        '*Emerytura* przychodzi na konto dziesiątego.',
        'Пенсия приходит на счёт десятого числа.',
        'The pension arrives in the account on the tenth.',
      ],
    ],
    [
      ['wcześniejsza *emerytura*', 'досрочная пенсия', 'early retirement'],
      ['odkładać na *emeryturę*', 'копить на пенсию', 'to save for retirement'],
    ],
    [
      'Emerytura – пенсия по возрасту. По инвалидности или по потере кормильца платят rentę.',
      'Emerytura is the old-age pension. A disability or survivor’s pension is a renta.',
    ]
  ),
  zasiłek: page(
    [
      'Pieniądze od państwa dla kogoś, kto na przykład nie ma pracy albo choruje.',
      'Деньги от государства тому, кто, например, остался без работы или сидит на больничном.',
      'Money the state pays to somebody who is out of work or off sick, for example.',
    ],
    [
      ['*zasiłek* dla bezrobotnych', 'пособие по безработице', 'unemployment benefit'],
      ['prawo do *zasiłku*', 'право на пособие', 'the right to a benefit'],
      ['kłopot z *zasiłkiem*', 'проблема с пособием', 'trouble with a benefit'],
      [
        'czekać na decyzję w sprawie *zasiłku*',
        'ждать решения по пособию',
        'to await a decision on a benefit',
      ],
      ['różne rodzaje *zasiłków*', 'разные виды пособий', 'various kinds of benefit'],
    ],
    [
      [
        'Wniosek o ten *zasiłek* można złożyć przez internet.',
        'Заявление на это пособие можно подать через интернет.',
        'You can apply for this benefit online.',
      ],
      [
        'Po operacji kolana tata przez dwa miesiące był na *zasiłku* chorobowym.',
        'После операции на колене папа два месяца получал больничные.',
        'After his knee operation Dad was on sickness benefit for two months.',
      ],
      [
        '*Zasiłek* wystarcza na rachunki i na niewiele więcej.',
        'Пособия хватает на счета и мало на что ещё.',
        'The benefit covers the bills but not much else.',
      ],
    ],
    [
      ['*zasiłek* chorobowy', 'больничные', 'sickness benefit'],
      ['przyznać *zasiłek*', 'назначить пособие', 'to grant a benefit'],
    ]
  ),
  spadek: page(
    [
      'To, co dostaje się po kimś z rodziny, a także zmniejszenie się czegoś.',
      'То, что достаётся от родственника по наследству, а ещё снижение, например цен.',
      'What a relative leaves you, and also a fall in something such as prices.',
    ],
    [
      ['*spadek* po babci', 'наследство от бабушки', 'an inheritance from grandma'],
      ['dostać dom w *spadku*', 'получить дом в наследство', 'to inherit a house'],
      ['podzielić się *spadkiem*', 'поделить наследство', 'to share an inheritance'],
      ['podatek od *spadku*', 'налог на наследство', 'inheritance tax'],
      ['nagłe *spadki* temperatury', 'резкие похолодания', 'sudden drops in temperature'],
    ],
    [
      [
        'Zapowiadają *spadek* temperatury o dziesięć stopni.',
        'Обещают похолодание на десять градусов.',
        'They’re forecasting a ten-degree drop in temperature.',
      ],
      [
        'Profesor dostał w *spadku* zegar, który spóźnia się tak samo jak on.',
        'Профессору достались в наследство часы, которые опаздывают не меньше него.',
        'The professor inherited a clock that runs as late as he does.',
      ],
      [
        'Rodzeństwo podzieliło *spadek* bez kłótni, co zdziwiło całą rodzinę.',
        'Брат с сестрой поделили наследство без ссор, чем удивили всю родню.',
        'The brother and sister split the inheritance without a quarrel, which astonished the family.',
      ],
    ],
    [
      ['otrzymać *spadek*', 'получить наследство', 'to receive an inheritance'],
      ['*spadek* cen', 'снижение цен', 'a fall in prices'],
    ],
    [
      'Дом получают w spadku, а от кого – po и предложный падеж: spadek po dziadku.',
      'You inherit w spadku, and the person takes po: spadek po dziadku.',
    ]
  ),
  skąpy: page(
    [
      'Bardzo nie lubi wydawać pieniędzy, nawet gdy je ma.',
      'Очень не любит тратить деньги, даже когда они есть.',
      'Hates spending money, even when there’s plenty of it.',
    ],
    [
      ['*skąpy* wujek', 'прижимистый дядя', 'a stingy uncle'],
      ['nie bądź taka *skąpa*', 'не жадничай', 'don’t be so stingy'],
      ['*skąpi* ludzie', 'скупые люди', 'stingy people'],
      [
        'nie znoszę *skąpych* szefów',
        'терпеть не могу скупых начальников',
        'I can’t stand stingy bosses',
      ],
      ['*skąpe* informacje', 'скудные сведения', 'scanty information'],
    ],
    [
      [
        'Pan Rudek nie jest *skąpy*, on tylko żegna się z każdą złotówką osobno.',
        'Рудек не жадный, просто он прощается с каждым злотым по отдельности.',
        'Rudek isn’t stingy, he just says goodbye to each zloty individually.',
      ],
      [
        'Nasz sąsiad jest tak *skąpy*, że gości przyjmuje po ciemku, żeby oszczędzać prąd.',
        'Наш сосед такой скупой, что принимает гостей в темноте, чтобы экономить свет.',
        'Our neighbour is so stingy that he has guests round in the dark to save electricity.',
      ],
      [
        'Nie chcę wyjść na *skąpego*, więc zostawię napiwek.',
        'Не хочу показаться жадным, поэтому оставлю чаевые.',
        'I don’t want to look stingy, so I’ll leave a tip.',
      ],
    ],
    [
      ['*skąpy* w słowach', 'немногословный', 'sparing with words'],
      ['*skąpy* napiwek', 'скудные чаевые', 'a mean tip'],
    ]
  ),
  rozrzutny: page(
    [
      'Wydaje pieniądze łatwo i często na niepotrzebne rzeczy.',
      'Легко тратит деньги, нередко на то, без чего можно обойтись.',
      'Spends money freely, often on things nobody needs.',
    ],
    [
      ['*rozrzutny* mąż', 'муж-транжира', 'a spendthrift husband'],
      ['jestem trochę *rozrzutna*', 'я немного транжира', 'I’m a bit free with money'],
      ['*rozrzutne* zakupy', 'расточительные покупки', 'extravagant shopping'],
      [
        'trudno żyć z *rozrzutnym* człowiekiem',
        'трудно жить с транжирой',
        'it’s hard to live with a big spender',
      ],
      ['*rozrzutni* sąsiedzi', 'расточительные соседи', 'extravagant neighbours'],
    ],
    [
      [
        'Bociana jest *rozrzutna* tylko wtedy, gdy chodzi o szaliki, bo gardło to jej praca.',
        'Бочана не жалеет денег только на шарфы: горло – это её работа.',
        'Bociana is only extravagant about scarves, because her throat is her job.',
      ],
      [
        'Im bardziej *rozrzutny* jestem w sobotę, tym skromniej jem w środę.',
        'Чем щедрее я трачу в субботу, тем скромнее ем в среду.',
        'The more I splash out on Saturday, the more modestly I eat on Wednesday.',
      ],
      [
        'Nie jestem *rozrzutny*, po prostu lubię dobre buty.',
        'Я не транжира, просто люблю хорошую обувь.',
        'I’m not wasteful, I just like good shoes.',
      ],
    ],
    [
      ['*rozrzutny* tryb życia', 'жизнь на широкую ногу', 'an extravagant lifestyle'],
      ['zbyt *rozrzutny*', 'слишком расточительный', 'too free with money'],
    ]
  ),
  kwota: page(
    [
      'Konkretna suma pieniędzy, na przykład na rachunku albo w przelewie.',
      'Сколько именно денег: цифра в счёте, в переводе или в договоре.',
      'A particular sum of money, on a bill or a bank transfer.',
    ],
    [
      ['duża *kwota*', 'крупная сумма', 'a large amount'],
      ['chodzi o małą *kwotę*', 'речь о небольшой сумме', 'it’s a small sum'],
      [
        'faktura na *kwotę* stu złotych',
        'счёт на сумму сто злотых',
        'an invoice for a hundred zlotys',
      ],
      ['różnica w *kwocie*', 'расхождение в сумме', 'a difference in the amount'],
      ['suma dwóch *kwot*', 'итог двух сумм', 'the total of two amounts'],
    ],
    [
      ['Jaką *kwotę* mam wypłacić?', 'Какую сумму снять?', 'How much should I take out?'],
      [
        'Profesor przelał za prąd *kwotę* z dwoma dodatkowymi zerami i czuł się bardzo sumienny.',
        'Профессор заплатил за свет сумму с двумя лишними нулями и чувствовал себя очень добросовестным.',
        'The professor paid an electricity bill with two extra noughts and felt very conscientious.',
      ],
      [
        'Do podanej *kwoty* trzeba doliczyć podatek.',
        'К указанной сумме нужно прибавить налог.',
        'Tax has to be added to the amount shown.',
      ],
    ],
    [
      ['łączna *kwota*', 'общая сумма', 'the total amount'],
      ['*kwota* do zapłaty', 'сумма к оплате', 'the amount due'],
    ],
    [
      'Не путай с русской «квотой»: kwota – это просто сумма денег. Квота в значении «лимит» – обычно limit.',
      'It looks like “quota” but means a sum of money. A quota is usually limit.',
    ]
  ),
  skarbonka: page(
    [
      'Pudełko albo figurka z otworem na monety, do zbierania pieniędzy.',
      'Коробочка или фигурка с прорезью, куда бросают монеты, чтобы накопить.',
      'A box or figure with a slot, where you drop coins to save up.',
    ],
    [
      ['pełna *skarbonka*', 'полная копилка', 'a full money box'],
      ['rozbić *skarbonkę*', 'разбить копилку', 'to smash a piggy bank'],
      ['grosze w *skarbonce*', 'мелочь в копилке', 'coppers in the money box'],
      ['potrząsać *skarbonką*', 'трясти копилку', 'to shake a money box'],
      [
        'sklep z zabawnymi *skarbonkami*',
        'магазин с забавными копилками',
        'a shop with funny money boxes',
      ],
    ],
    [
      [
        'Żeby kupić hulajnogę, syn rozbił *skarbonkę* młotkiem.',
        'Чтобы купить самокат, сын разбил копилку молотком.',
        'To buy a scooter, my son smashed his piggy bank with a hammer.',
      ],
      [
        'Teodor ma trzy *skarbonki* z etykietami: wakacje, naprawy i etykiety.',
        'У Теодора три копилки с этикетками: отпуск, ремонт и этикетки.',
        'Teodor has three labelled money boxes: holidays, repairs and labels.',
      ],
      [
        'Wrzuć resztę do *skarbonki*.',
        'Брось сдачу в копилку.',
        'Put the change in the money box.',
      ],
    ],
    [
      ['wrzucać do *skarbonki*', 'бросать в копилку', 'to put into a money box'],
      ['*skarbonka* świnka', 'свинка-копилка', 'a piggy bank'],
    ]
  ),
  zrzutka: page(
    [
      'Kiedy kilka osób daje po trochu pieniędzy na coś wspólnego.',
      'Когда несколько человек скидываются на что-то общее.',
      'When several people chip in for something they’ll share or give.',
    ],
    [
      ['*zrzutka* na prezent', 'сбор на подарок', 'a collection for a present'],
      ['dołożyć się do *zrzutki*', 'скинуться со всеми', 'to chip in'],
      ['prezent ze *zrzutki*', 'подарок вскладчину', 'a present everyone chipped in for'],
      ['ogłosić *zrzutkę*', 'объявить сбор', 'to announce a collection'],
      [
        'trzecia *zrzutka* w tym tygodniu',
        'третий сбор за неделю',
        'the third whip-round this week',
      ],
      ['zapomnieć o *zrzutce*', 'забыть про сбор денег', 'to forget about the collection'],
    ],
    [
      [
        'W klasie syna znowu jest *zrzutka*, tym razem na kwiaty.',
        'В классе сына опять сдают деньги, на этот раз на цветы.',
        'They’re collecting money in my son’s class again, this time for flowers.',
      ],
      [
        'Szarlotka piecze, a na mąkę i masło robimy *zrzutkę*.',
        'Шарлотка печёт, а на муку и масло мы скидываемся.',
        'Szarlotka does the baking and we all chip in for the flour and butter.',
      ],
      [
        'Po *zrzutce* zostało siedem złotych i nikt nie wie, co z nimi zrobić.',
        'После сбора осталось семь злотых, и никто не знает, что с ними делать.',
        'Seven zlotys were left over from the whip-round, and nobody knows what to do with them.',
      ],
    ],
    [
      ['zrobić *zrzutkę*', 'скинуться', 'to have a whip-round'],
      ['*zrzutka* po dziesięć złotych', 'по десять злотых с человека', 'ten zlotys each'],
    ],
    [
      'Слово разговорное. «Мы скинулись» – zrzuciliśmy się.',
      'It is a colloquial word. “We all chipped in” is zrzuciliśmy się.',
    ]
  ),
  płatność: page(
    [
      'Oddanie pieniędzy za towar albo usługę: kartą, przelewem, BLIK-iem.',
      'Передача денег за товар или услугу: картой, переводом, через BLIK. Слово с терминала и из счёта.',
      'Giving money for goods or a service. It’s the word you see on card terminals and invoices.',
    ],
    [
      ['*płatność* kartą', 'оплата картой', 'payment by card'],
      ['termin *płatności*', 'срок оплаты', 'the payment deadline'],
      ['kłopot z *płatnością*', 'проблема с оплатой', 'trouble with a payment'],
      ['potwierdzić *płatność*', 'подтвердить платёж', 'to confirm a payment'],
      ['*płatności* przez internet', 'онлайн-платежи', 'online payments'],
    ],
    [
      [
        'Termin *płatności* minął wczoraj, proszę zrobić przelew jeszcze dziś.',
        'Срок оплаты истёк вчера, сделайте, пожалуйста, перевод ещё сегодня.',
        'The payment was due yesterday, so please make the transfer today.',
      ],
      [
        'Bank prosi, żebym potwierdziła *płatność* w aplikacji, a telefon leży w domu.',
        'Банк просит подтвердить платёж в приложении, а телефон лежит дома.',
        'The bank wants me to confirm the payment in the app, and my phone is at home.',
      ],
      [
        'Przy *płatności* gotówką pani w kiosku robi minę, jakby zobaczyła dinozaura.',
        'Когда платишь наличными, у продавщицы в киоске такое лицо, будто она увидела динозавра.',
        'When you pay in cash, the woman at the kiosk looks as if she’d seen a dinosaur.',
      ],
    ],
    [
      ['*płatność* przy odbiorze', 'оплата при получении', 'payment on delivery'],
      ['*płatność* zbliżeniowa', 'бесконтактная оплата', 'contactless payment'],
      ['*płatność* z góry', 'предоплата', 'payment in advance'],
    ],
    [
      'Сумма, которую берут за услугу, – opłata: opłata za parking. А płatność – сам платёж: płatność kartą.',
      'The amount charged for a service is opłata: opłata za parking. Płatność is the act of paying: płatność kartą.',
    ]
  ),
  abonament: page(
    [
      'Stała opłata, zwykle co miesiąc, za coś, z czego korzystasz bez przerwy: telefon, internet, telewizję.',
      'Постоянная плата, обычно раз в месяц, за то, чем пользуешься всё время: телефон, интернет, телевидение.',
      'A regular payment, usually monthly, for something you use all the time: a phone, the internet, TV.',
    ],
    [
      ['telefon na *abonament*', 'телефон по контракту', 'a phone on contract'],
      ['zrezygnować z *abonamentu*', 'отказаться от подписки', 'to cancel a subscription'],
      ['rozmowy są w *abonamencie*', 'звонки входят в тариф', 'calls are included in the plan'],
      [
        'telefon razem z *abonamentem*',
        'телефон вместе с контрактом',
        'a phone together with a plan',
      ],
      ['porównać *abonamenty*', 'сравнить тарифы', 'to compare plans'],
    ],
    [
      [
        'Chcę przedłużyć *abonament* na kolejny rok, ale taniej niż teraz.',
        'Хочу продлить контракт ещё на год, но дешевле, чем сейчас.',
        'I’d like to renew my plan for another year, but for less than now.',
      ],
      [
        'Umowa na *abonament* kończy się w maju, wcześniej nie zmienię operatora.',
        'Договор на связь заканчивается в мае, раньше я оператора не сменю.',
        'My phone contract ends in May, and until then I won’t be changing operators.',
      ],
      [
        'W *abonamencie* mam tysiąc filmów, a co wieczór oglądam ten sam odcinek.',
        'По подписке у меня тысяча фильмов, а каждый вечер я смотрю одну и ту же серию.',
        'My subscription gives me a thousand films, and every evening I watch the same episode.',
      ],
    ],
    [
      ['przedłużyć *abonament*', 'продлить подписку', 'to renew a subscription'],
      ['miesięczny *abonament*', 'месячная абонентская плата', 'a monthly subscription fee'],
      ['*abonament* na siłownię', 'абонемент в спортзал', 'a gym membership'],
    ],
    [
      'Telefon na abonament – по контракту, telefon na kartę – с предоплатой. Абонемент в бассейн чаще называют karnet.',
      'Telefon na abonament is a phone on contract, telefon na kartę is pay-as-you-go. A pass for a pool is often a karnet.',
    ]
  ),
  nadpłata: page(
    [
      'Kiedy zapłacisz za dużo: za prąd, czynsz albo podatek. Tę różnicę dostajesz z powrotem.',
      'Когда заплатишь больше, чем нужно: за свет, за квартиру или налог. Разницу возвращают.',
      'When you’ve paid more than you had to, for electricity, rent or tax. The difference comes back to you.',
    ],
    [
      ['mam *nadpłatę* za gaz', 'у меня переплата за газ', 'I’ve overpaid for gas'],
      ['zwrot *nadpłaty*', 'возврат переплаты', 'a refund of the overpayment'],
      [
        '*nadpłata* wynosi sto złotych',
        'переплата составляет сто злотых',
        'the overpayment is a hundred zlotys',
      ],
      [
        'co zrobić z *nadpłatą*?',
        'что делать с переплатой?',
        'what should I do with the overpayment?',
      ],
      ['pismo o *nadpłacie*', 'письмо о переплате', 'a letter about an overpayment'],
    ],
    [
      [
        'Urząd skarbowy zwrócił mi *nadpłatę* podatku po trzech tygodniach.',
        'Налоговая вернула мне переплату по налогу через три недели.',
        'The tax office refunded my overpaid tax after three weeks.',
      ],
      [
        'Ma pani *nadpłatę* za wodę, więc następny rachunek będzie niższy.',
        'У вас переплата за воду, поэтому следующий счёт будет меньше.',
        'You’ve overpaid for water, so your next bill will be lower.',
      ],
      [
        'Pan Rudek żyje tak cicho, że co roku ma *nadpłatę* za prąd.',
        'Рудек живёт так тихо, что у него каждый год переплата за электричество.',
        'Rudek lives so quietly that every year it turns out he has overpaid for electricity.',
      ],
    ],
    [
      ['*nadpłata* podatku', 'переплата по налогу', 'overpaid tax'],
      [
        'wniosek o zwrot *nadpłaty*',
        'заявление на возврат переплаты',
        'an application for a refund of an overpayment',
      ],
    ],
    [
      'Nadpłata – деньги сверх счёта, их вернут. А купить слишком дорого – przepłacić, и тут уже никто ничего не вернёт.',
      'A nadpłata comes back to you. To pay too high a price for something is przepłacić, and that money is gone.',
    ]
  ),
  niedopłata: page(
    [
      'Kiedy zapłacisz za mało i trzeba jeszcze coś dopłacić.',
      'Когда заплачено меньше, чем нужно, и придётся внести остальное.',
      'When you’ve paid too little and still owe the rest.',
    ],
    [
      ['*niedopłata* za ogrzewanie', 'недоплата за отопление', 'money still owed for heating'],
      ['mamy *niedopłatę*', 'у нас недоплата', 'we still owe some money'],
      ['kwota *niedopłaty*', 'сумма недоплаты', 'the amount still due'],
      ['rachunek z *niedopłatą*', 'счёт с недоплатой', 'a bill with an amount outstanding'],
      ['informacja o *niedopłacie*', 'сообщение о недоплате', 'a notice of an underpayment'],
    ],
    [
      [
        'Proszę wpłacić *niedopłatę* do końca miesiąca na konto spółdzielni.',
        'Внесите, пожалуйста, недостающую сумму на счёт кооператива до конца месяца.',
        'Please pay the amount outstanding into the housing association’s account by the end of the month.',
      ],
      [
        'Syn śpiewał godzinami pod prysznicem, a my mamy teraz *niedopłatę* za wodę.',
        'Сын часами пел в душе, а у нас теперь недоплата за воду.',
        'Our son sang in the shower for hours on end, and now we owe extra for water.',
      ],
      [
        'Z podatku wyszła mi *niedopłata*, więc muszę zapłacić do trzydziestego kwietnia.',
        'По налогу у меня вышла недоплата, поэтому нужно заплатить до тридцатого апреля.',
        'It turns out that I still owe some tax, so I have to pay by the thirtieth of April.',
      ],
    ],
    [
      ['*niedopłata* podatku', 'недоплата по налогу', 'underpaid tax'],
      ['uregulować *niedopłatę*', 'погасить недоплату', 'to settle the amount due'],
    ],
    [
      'Приставка решает, кто платит: при nadpłata деньги вернут тебе, при niedopłata остаток придётся внести.',
      'The prefix decides who pays: with a nadpłata the money comes back to you, with a niedopłata you pay the rest.',
    ]
  ),
};
