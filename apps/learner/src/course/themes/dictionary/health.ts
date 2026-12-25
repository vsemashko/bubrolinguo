import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  przychodnia: page(
    [
      'Miejsce, gdzie przyjmują lekarze i skąd tego samego dnia wraca się do domu.',
      'Сюда приходят к врачу и в тот же день уходят домой. Останавливаться на ночь здесь негде, для этого есть szpital.',
      'You come here to see a doctor and go home the same day. If you have to stay the night, it’s szpital.',
    ],
    [
      [
        '*przychodnia* jest czynna od ósmej',
        'поликлиника открыта с восьми',
        'the clinic opens at eight',
      ],
      ['zapisać się do *przychodni*', 'прикрепиться к поликлинике', 'to register with a clinic'],
      [
        'mamy tu dobrą *przychodnię*',
        'у нас тут хорошая поликлиника',
        'there’s a good clinic here',
      ],
      ['apteka za *przychodnią*', 'аптека за поликлиникой', 'the chemist’s behind the clinic'],
    ],
    [
      [
        'Rejestracja w *przychodni* otwiera się o siódmej, a kolejka ustawia się od szóstej.',
        'Регистратура в поликлинике открывается в семь, а очередь выстраивается с шести.',
        'The clinic’s front desk opens at seven, and the queue forms from six.',
      ],
      [
        'Naszą *przychodnię* przenieśli na trzecie piętro, akurat kiedy zepsuła się winda.',
        'Нашу поликлинику перенесли на четвёртый этаж, как раз когда сломался лифт.',
        'They moved our clinic to the third floor just when the lift broke down.',
      ],
      [
        'W tej *przychodni* pracuje tylko jeden okulista, ale za to świetny.',
        'В этой поликлинике всего один окулист, зато отличный.',
        'This clinic has only one eye doctor, but a brilliant one.',
      ],
    ],
    [
      ['*przychodnia* rejonowa', 'районная поликлиника', 'the local clinic'],
      ['*przychodnia* dla zwierząt', 'ветклиника', 'an animal clinic'],
    ],
    [
      'Klinika в польском – это обычно больница при университете или частный центр. К участковому врачу идут do przychodni.',
      'Klinika is usually a university hospital or a private centre. Your family doctor works in a przychodnia.',
    ]
  ),
  skierowanie: page(
    [
      'Kartka albo kod od lekarza. Bez niego specjalista nie przyjmie cię za darmo.',
      'Бумага или код от врача. Без него специалист бесплатно не примет.',
      'A slip or a code from your doctor. Without it a specialist won’t see you for free.',
    ],
    [
      ['*skierowanie* do okulisty', 'направление к окулисту', 'a referral to an eye doctor'],
      ['nie mam *skierowania*', 'у меня нет направления', 'I don’t have a referral'],
      ['przyjść ze *skierowaniem*', 'прийти с направлением', 'to come with a referral'],
      [
        'kilka *skierowań* na badania',
        'несколько направлений на анализы',
        'several referrals for tests',
      ],
      ['co jest na *skierowaniu*?', 'что написано в направлении?', 'what does the referral say?'],
    ],
    [
      [
        'Poszłam po *skierowanie* na prześwietlenie, a wyszłam z zaproszeniem na kawę.',
        'Ходила за направлением на рентген, а вернулась с приглашением на кофе.',
        'I went for an X-ray referral and came out with an invitation for coffee.',
      ],
      [
        'Do dentysty nie potrzeba *skierowania*, tylko odwagi.',
        'К стоматологу направление не нужно, нужна только смелость.',
        'You don’t need a referral to see a dentist, only courage.',
      ],
      [
        'Bez *skierowania* zapłaci pani za tę wizytę dwieście złotych.',
        'Без направления этот приём обойдётся вам в двести злотых.',
        'Without a referral this appointment will cost you two hundred zlotys.',
      ],
    ],
    [
      ['wypisać *skierowanie*', 'выписать направление', 'to write a referral'],
      ['*skierowanie* na operację', 'направление на операцию', 'a referral for surgery'],
    ],
    [
      'К врачу – do lekarza, на обследование – na badanie: skierowanie do kardiologa, но skierowanie na badanie krwi.',
      'To a doctor it’s do, for a test it’s na: skierowanie do kardiologa, but skierowanie na badanie krwi.',
    ]
  ),
  badanie: page(
    [
      'Lekarz albo maszyna sprawdza, czy jesteś zdrowy.',
      'Врач или прибор проверяет, всё ли в порядке. Так называют и анализ крови, и осмотр, и рентген.',
      'A doctor or a machine checks whether all is well: a blood test, an examination, an X-ray.',
    ],
    [
      ['jutro mam *badanie*', 'завтра у меня обследование', 'I have a test tomorrow'],
      ['wyniki *badań*', 'результаты анализов', 'test results'],
      [
        'przed *badaniem* nic nie jeść',
        'перед анализом ничего не есть',
        'don’t eat before the test',
      ],
      ['iść na *badania*', 'идти сдавать анализы', 'to go for some tests'],
      ['po *badaniu* można jeść', 'после анализа можно есть', 'you may eat after the test'],
    ],
    [
      [
        'Wyniki *badań* będą w piątek, więc do piątku proszę się nie martwić.',
        'Результаты анализов будут в пятницу, так что до пятницы просьба не волноваться.',
        'The test results come on Friday, so please don’t worry until then.',
      ],
      [
        'Według najnowszych *badań* kawa jest zdrowa. Według wczorajszych nie była.',
        'По новейшим исследованиям, кофе полезен. По вчерашним – нет.',
        'According to the latest research, coffee is healthy. According to yesterday’s, it wasn’t.',
      ],
      [
        'Przed *badaniem* wzroku profesor zapytał, gdzie właściwie jest tablica z literami.',
        'Перед проверкой зрения профессор спросил, а где, собственно, таблица с буквами.',
        'Before the eye test the professor asked where exactly the letter chart was.',
      ],
    ],
    [
      ['*badanie* krwi', 'анализ крови', 'a blood test'],
      ['*badanie* wzroku', 'проверка зрения', 'an eye test'],
      ['*badania* naukowe', 'научные исследования', 'scientific research'],
    ],
    [
      'Analiza – чаще разбор текста или данных. Анализ крови обычно называют badanie krwi, хотя analiza krwi тоже встречается.',
      'Analiza is mostly for texts and data. A blood test is usually badanie krwi, though you may meet analiza krwi too.',
    ]
  ),
  recepta: page(
    [
      'Od lekarza do apteki. Dziś to najczęściej cztery cyfry w telefonie.',
      'С ним идут от врача в аптеку. Сегодня это чаще всего четыре цифры в телефоне.',
      'It takes you from the doctor to the chemist’s. These days it’s mostly four digits on your phone.',
    ],
    [
      ['*recepta* na antybiotyk', 'рецепт на антибиотик', 'a prescription for an antibiotic'],
      ['tylko na *receptę*', 'только по рецепту', 'prescription only'],
      ['bez *recepty*', 'без рецепта', 'without a prescription'],
      ['kod jest na *recepcie*', 'код указан в рецепте', 'the code is on the prescription'],
      [
        'iść z *receptą* do apteki',
        'идти с рецептом в аптеку',
        'to take a prescription to the chemist’s',
      ],
    ],
    [
      [
        'Te krople są bez *recepty*, ale poprawiają głównie humor.',
        'Эти капли продаются без рецепта, но улучшают в основном настроение.',
        'You don’t need a prescription for these drops, but they mostly help your mood.',
      ],
      [
        'Zgubiłam *receptę*, a pamiętam tylko, że lek był na literę „a”.',
        'Рецепт потерялся, а помню только, что лекарство на букву «а».',
        'I’ve lost the prescription, and all I remember is that the medicine starts with an “a”.',
      ],
      [
        'Nikt nie ma *recepty* na szczęście, choć pan Rudek poleca drzemkę.',
        'Рецепта счастья нет ни у кого, хотя Рудек советует вздремнуть.',
        'Nobody has a recipe for happiness, though Rudek recommends a nap.',
      ],
    ],
    [
      ['wypisać *receptę*', 'выписать рецепт', 'to write a prescription'],
      ['*recepta* na sukces', 'рецепт успеха', 'a recipe for success'],
    ],
    [
      'Рецепт пирога – это przepis. С receptą идут не на кухню, а в аптеку.',
      'A recipe for a cake is przepis. A recepta takes you to the chemist’s, not to the kitchen.',
    ]
  ),
  lek: page(
    [
      'Bierze się go, żeby wyzdrowieć: tabletka, syrop, krople.',
      'Его принимают, чтобы поправиться: таблетка, сироп, капли.',
      'You take it to get well: a pill, a syrup, some drops.',
    ],
    [
      ['*lek* na kaszel', 'лекарство от кашля', 'a cough medicine'],
      ['bierze dużo *leków*', 'принимает много лекарств', 'takes a lot of medicines'],
      ['uczulenie na ten *lek*', 'аллергия на это лекарство', 'an allergy to this medicine'],
      ['zapomnieć o *leku*', 'забыть про лекарство', 'to forget one’s medicine'],
      ['popić *leki* wodą', 'запить лекарства водой', 'to take medicines with water'],
    ],
    [
      [
        'Po tym *leku* nie wolno prowadzić samochodu ani dzwonić do szefa.',
        'После этого лекарства нельзя водить машину и звонить начальнику.',
        'After this medicine you mustn’t drive or phone your boss.',
      ],
      [
        'Babcia trzyma *leki* w puszce po ciastkach i co wieczór kogoś to rozczarowuje.',
        'Бабушка хранит лекарства в банке из-под печенья, и каждый вечер кого-то ждёт разочарование.',
        'Grandma keeps her medicines in a biscuit tin, and every evening somebody is disappointed.',
      ],
      [
        'Najlepszym *lekiem* na nudę jest awaria prądu.',
        'Лучшее лекарство от скуки – отключение электричества.',
        'The best cure for boredom is a power cut.',
      ],
    ],
    [
      ['wziąć *lek*', 'принять лекарство', 'to take a medicine'],
      ['*lek* przeciwbólowy', 'обезболивающее', 'a painkiller'],
      ['*leki* na sen', 'снотворное', 'sleeping pills'],
    ],
    [
      'Лекарство от чего-то – lek na coś: lek na kaszel. И не lęk: это страх.',
      'A medicine for something is lek na coś: lek na kaszel. And mind the tail: lęk is fear.',
    ]
  ),
  objaw: page(
    [
      'Znak, że ktoś jest chory: gorączka, ból, kaszel.',
      'Знак, что человек болен: температура, боль, кашель.',
      'A sign that somebody is ill: a fever, pain, a cough.',
    ],
    [
      ['pierwszy *objaw* grypy', 'первый симптом гриппа', 'the first symptom of flu'],
      ['jakie ma pani *objawy*?', 'какие у вас симптомы?', 'what are your symptoms?'],
      ['choroba bez *objawów*', 'болезнь без симптомов', 'an illness without symptoms'],
      ['mówić o *objawach*', 'рассказывать о симптомах', 'to talk about one’s symptoms'],
    ],
    [
      [
        '*Objawy* zniknęły dokładnie w chwili, kiedy profesor wszedł do gabinetu.',
        'Симптомы исчезли ровно в тот момент, когда профессор вошёл в кабинет.',
        'The symptoms vanished the very moment the professor walked into the surgery.',
      ],
      [
        'Kaszel i katar to typowe *objawy* przeziębienia.',
        'Кашель и насморк – типичные симптомы простуды.',
        'A cough and a runny nose are typical symptoms of a cold.',
      ],
      [
        'Mam wszystkie *objawy* zmęczenia: ziewam, narzekam i włożyłam telefon do lodówki.',
        'У меня все симптомы усталости: зеваю, жалуюсь, а телефон лежит в холодильнике.',
        'I have every symptom of tiredness: I yawn, I complain, and I’ve put my phone in the fridge.',
      ],
    ],
    [
      ['typowy *objaw*', 'типичный симптом', 'a typical symptom'],
      ['*objawy* alergii', 'симптомы аллергии', 'symptoms of an allergy'],
    ],
    [
      'Symptom тоже поймут, но у врача и в аптеке чаще скажут objaw.',
      'People understand symptom too, but doctors and chemists mostly say objaw.',
    ]
  ),
  kaszel: page(
    [
      'Kiedy drapie w gardle i robisz „khe, khe”.',
      'Когда в горле першит и выходит «кхе-кхе».',
      'When your throat tickles and you go “ahem, ahem”.',
    ],
    [
      ['suchy *kaszel*', 'сухой кашель', 'a dry cough'],
      ['syrop na *kaszel*', 'сироп от кашля', 'cough syrup'],
      ['nie spać z powodu *kaszlu*', 'не спать из-за кашля', 'to lie awake coughing'],
      [
        'obudzić wszystkich *kaszlem*',
        'разбудить всех кашлем',
        'to wake everybody with one’s cough',
      ],
      [
        'dzięki *kaszlowi* mam wolne',
        'благодаря кашлю у меня выходной',
        'thanks to my cough I have a day off',
      ],
    ],
    [
      [
        'Ten syrop na *kaszel* jest tak smaczny, że Szarlotka zaczęła kasłać.',
        'Этот сироп от кашля такой вкусный, что Шарлотка начала кашлять.',
        'This cough syrup is so tasty that Szarlotka has started coughing.',
      ],
      [
        'Od trzech tygodni męczy mnie *kaszel*, zwłaszcza kiedy trzeba odkurzać.',
        'Третью неделю мучает кашель, особенно когда надо пылесосить.',
        'I’ve had this cough for three weeks, especially when there’s hoovering to do.',
      ],
      [
        'Bociana przerwała arię, bo z trzeciego rzędu dobiegał głośny *kaszel*.',
        'Бочана прервала арию, потому что из третьего ряда доносился громкий кашель.',
        'Bociana broke off her aria because of a loud cough from the third row.',
      ],
    ],
    [
      ['mieć *kaszel*', 'кашлять, мучиться кашлем', 'to have a cough'],
      ['atak *kaszlu*', 'приступ кашля', 'a coughing fit'],
    ],
    [
      'Лекарство от кашля – syrop na kaszel, а не «od kaszlu».',
      'Something for a cough is na kaszel: syrop na kaszel.',
    ]
  ),
  katar: page(
    [
      'Z nosa leci, chusteczki się kończą, a wszystko smakuje tak samo.',
      'Из носа течёт, платки кончаются, а у еды нет вкуса.',
      'Your nose runs, you’re out of tissues, and all food tastes the same.',
    ],
    [
      ['mam *katar*', 'у меня насморк', 'I have a runny nose'],
      ['krople na *katar*', 'капли от насморка', 'drops for a runny nose'],
      [
        'nie czuć zapachów z powodu *kataru*',
        'не чувствовать запахов из-за насморка',
        'to smell nothing because of a cold',
      ],
      [
        'chodzić z *katarem* do pracy',
        'ходить с насморком на работу',
        'to go to work with a runny nose',
      ],
      [
        'przy *katarze* pij dużo wody',
        'при насморке пей побольше воды',
        'with a cold, drink plenty of water',
      ],
    ],
    [
      [
        'Leczony *katar* trwa tydzień, a nieleczony siedem dni.',
        'Если насморк лечить, он проходит за неделю, а если не лечить – за семь дней.',
        'A cold lasts a week if you treat it, and seven days if you don’t.',
      ],
      [
        'Z takim *katarem* nie mogę wystąpić, bo zamiast „mama” śpiewam „baba”.',
        'С таким насморком выступать нельзя: вместо «мама» выходит «баба».',
        'I can’t perform with a nose like this: instead of “mama” I sing “baba”.',
      ],
      [
        'Kto ma *katar*, ten nie zauważy, że zupa się przypaliła.',
        'У кого насморк, тот не заметит, что суп пригорел.',
        'If your nose is blocked, you won’t notice that the soup is burnt.',
      ],
    ],
    [
      ['*katar* sienny', 'сенная лихорадка, аллергия на пыльцу', 'hay fever'],
      ['dostać *kataru*', 'подхватить насморк', 'to get a runny nose'],
    ],
    [
      'Kataru или katar? У врача: mam katar. А заболеть им – dostać kataru.',
      'You have it with katar, but you get it with kataru: mam katar, but dostałem kataru.',
    ]
  ),
  'przeziębić się': page(
    [
      'Zmarznąć albo zmoknąć, a potem mieć katar i kaszel.',
      'Замёрзнуть или промокнуть, а потом сидеть с насморком и кашлем.',
      'To get cold or wet, and then sit there with a cough and a runny nose.',
    ],
    [
      ['łatwo *się przeziębić*', 'легко простудиться', 'it’s easy to catch a cold'],
      ['*przeziębisz się*!', 'простудишься!', 'you’ll catch a cold!'],
      [
        'cała rodzina *się przeziębiła*',
        'вся семья простудилась',
        'the whole family has caught a cold',
      ],
      ['*przeziębiam się* co roku', 'простужаюсь каждый год', 'I catch a cold every year'],
    ],
    [
      [
        'Wyszedł bez czapki na pięć minut i *przeziębił się* na dwa tygodnie.',
        'Вышел без шапки на пять минут и простудился на две недели.',
        'He went out without a hat for five minutes and caught a cold for two weeks.',
      ],
      [
        'Zamknij okno, zanim wszyscy *się przeziębimy*.',
        'Закрой окно, пока мы все не простудились.',
        'Shut the window before we all catch a cold.',
      ],
      [
        'Profesor nosi szalik nawet na basenie, bo boi się *przeziębić*.',
        'Профессор носит шарф даже в бассейне, потому что боится простудиться.',
        'The professor wears a scarf even at the pool, for fear of catching a cold.',
      ],
    ],
    [
      ['jestem *przeziębiony*', 'я простужен', 'I have a cold'],
      ['lekko *się przeziębić*', 'немного простудиться', 'to catch a slight cold'],
    ],
    [
      'Сама простуда – przeziębienie. А «быть простуженным» – być przeziębionym: jestem przeziębiony, jestem przeziębiona.',
      'The cold itself is przeziębienie: mam przeziębienie, or jestem przeziębiony, przeziębiona.',
    ]
  ),
  zwolnienie: page(
    [
      'Lekarz pisze, że jesteś chory, i nie musisz iść do pracy.',
      'Врач пишет, что ты болеешь, и на работу идти не надо. В разговоре его зовут L4, «эль-чтэры».',
      'The doctor writes that you’re ill, and you don’t have to go to work. People also call it L4.',
    ],
    [
      ['być na *zwolnieniu*', 'быть на больничном', 'to be on sick leave'],
      ['iść na *zwolnienie*', 'уйти на больничный', 'to go on sick leave'],
      ['przynieść *zwolnienie*', 'принести больничный', 'to bring a sick note'],
      ['koniec *zwolnienia*', 'конец больничного', 'the end of sick leave'],
      [
        'dużo *zwolnień* w grudniu',
        'много больничных в декабре',
        'a lot of sick leave in December',
      ],
    ],
    [
      [
        'Na *zwolnieniu* wolno leżeć, a nie malować kuchnię.',
        'На больничном можно лежать, а не красить кухню.',
        'On sick leave you may lie in bed, not paint the kitchen.',
      ],
      [
        'Pół biura jest na *zwolnieniu*, więc drugie pół odbiera wszystkie telefony.',
        'Пол-офиса на больничном, поэтому вторая половина отвечает на все звонки.',
        'Half the office is on sick leave, so the other half answers all the phones.',
      ],
      [
        'Szef nie wierzył w moją grypę, dopóki nie dostał *zwolnienia*. I grypy.',
        'Начальник не верил в мой грипп, пока не получил больничный. А потом и сам грипп.',
        'My boss didn’t believe in my flu until he got the sick note. And the flu.',
      ],
    ],
    [
      ['*zwolnienie* lekarskie', 'больничный лист', 'a sick note'],
      ['*zwolnienie* z WF-u', 'освобождение от физкультуры', 'a note excusing you from PE'],
    ],
    [
      'Zwolnienie z pracy – это увольнение. Болеть – być na zwolnieniu, а получить уведомление об увольнении – dostać wypowiedzenie.',
      'Zwolnienie z pracy is getting the sack. When you’re ill, you’re na zwolnieniu.',
    ]
  ),
  wyzdrowieć: page(
    [
      'Być chorym, a potem już nie.',
      'Болеть-болеть и наконец поправиться.',
      'To be ill, and then not any more.',
    ],
    [
      ['żebyś szybko *wyzdrowiała*!', 'скорее выздоравливай!', 'get well soon!'],
      [
        'kiedy *wyzdrowieję*, pojadę nad morze',
        'поправлюсь – поеду на море',
        'when I’m well, I’ll go to the seaside',
      ],
      [
        'nie *wyzdrowieje* bez leków',
        'без лекарств не поправится',
        'he won’t recover without medicine',
      ],
      ['chora już *zdrowieje*', 'больная уже поправляется', 'the patient is getting better'],
      [
        'żeby *wyzdrowieć*, trzeba spać',
        'чтобы выздороветь, надо спать',
        'to recover, you have to sleep',
      ],
    ],
    [
      [
        'Dzieci *wyzdrowiały* w pierwszy dzień ferii, w ostatni zachorowały znowu.',
        'Дети выздоровели в первый день каникул, а в последний опять заболели.',
        'The children recovered on the first day of the holidays and fell ill again on the last.',
      ],
      [
        'Zanim *wyzdrowiejesz*, przeczytasz wszystkie książki w tym domu, nawet książkę telefoniczną.',
        'Пока поправишься, прочитаешь все книги в доме, даже телефонную.',
        'By the time you recover, you’ll have read every book here, even the phone book.',
      ],
      [
        'Pacjent całkowicie *wyzdrowiał*, ale rosołu nadal domaga się do łóżka.',
        'Пациент полностью выздоровел, но бульон по-прежнему требует в постель.',
        'The patient has fully recovered but still demands his chicken soup in bed.',
      ],
    ],
    [
      ['całkowicie *wyzdrowieć*', 'полностью выздороветь', 'to make a full recovery'],
      ['szybko *wyzdrowieć*', 'быстро поправиться', 'to recover quickly'],
    ],
    [
      'Поправиться в смысле «потолстеть» – przytyć. А Wracaj do zdrowia! говорят больному.',
      'To somebody who is ill, people say: Wracaj do zdrowia! – get well soon!',
    ]
  ),
  ból: page(
    [
      'Sygnał od ciała, że coś jest nie tak: z zębem, głową albo kolanem.',
      'Так тело сообщает, что что-то не в порядке: зуб, голова или колено.',
      'Your body’s way of saying that something’s wrong: a tooth, your head, a knee.',
    ],
    [
      ['*ból* głowy', 'головная боль', 'a headache'],
      ['płakać z *bólu*', 'плакать от боли', 'to cry with pain'],
      ['pacjent z *bólem* ucha', 'пациент с болью в ухе', 'a patient with earache'],
      ['*bóle* mięśni', 'боли в мышцах', 'muscle pains'],
      ['coś na *ból* gardła', 'что-нибудь от боли в горле', 'something for a sore throat'],
    ],
    [
      [
        'Po pierwszej lekcji jogi poczułem *ból* w mięśniach, o których istnieniu nie wiedziałem.',
        'После первого занятия йогой заболели мышцы, о которых я даже не знал.',
        'After my first yoga class I felt pain in muscles I didn’t know I had.',
      ],
      [
        'Tabletka działa po kwadransie, a *ból* zęba wraca zwykle w sobotę wieczorem.',
        'Таблетка действует через четверть часа, а зубная боль возвращается обычно в субботу вечером.',
        'The pill works in fifteen minutes, and the toothache usually comes back on Saturday evening.',
      ],
      [
        'Gdzie dokładnie czuje pani *ból* i od kiedy?',
        'Где именно вы чувствуете боль и с какого времени?',
        'Where exactly do you feel the pain, and since when?',
      ],
    ],
    [
      ['silny *ból*', 'сильная боль', 'a severe pain'],
      ['*ból* brzucha', 'боль в животе', 'a stomach ache'],
      ['z *bólem* serca', 'с тяжёлым сердцем', 'with a heavy heart'],
    ],
    [
      'У меня болит голова – boli mnie głowa, без «u». А само слово мужского рода: silny ból.',
      'With a verb it’s boli mnie głowa: literally, the head hurts me. If more than one thing hurts, it’s bolą mnie plecy.',
    ]
  ),
  karetka: page(
    [
      'Samochód z syreną, który wozi chorych do szpitala. Wzywa się go pod numerem 112 albo 999.',
      'Машина с сиреной, которая отвозит больных в больницу. Вызывают её по номеру 112 или 999.',
      'The vehicle with a siren that takes people to hospital. You call one on 112 or 999.',
    ],
    [
      ['wezwać *karetkę*', 'вызвать скорую', 'to call an ambulance'],
      ['jechać *karetką*', 'ехать на скорой', 'to go by ambulance'],
      ['kierowca *karetki*', 'водитель скорой', 'an ambulance driver'],
      ['ustąpić drogi *karetce*', 'уступить дорогу скорой', 'to give way to an ambulance'],
    ],
    [
      [
        '*Karetka* przyjechała po ośmiu minutach, chociaż całe miasto stało w korku.',
        'Скорая приехала через восемь минут, хотя весь город стоял в пробке.',
        'The ambulance came in eight minutes, though the whole city was stuck in traffic.',
      ],
      [
        'Kiedy słyszysz *karetkę*, zjedź na bok i zostaw jej wolny środek.',
        'Услышишь скорую – прими в сторону и оставь ей проезд посередине.',
        'When you hear an ambulance, pull over and leave the middle free.',
      ],
      [
        'Syn narysował *karetkę* z czterema syrenami, żeby nikt nie mówił, że nie słyszał.',
        'Сын нарисовал скорую с четырьмя сиренами, чтобы никто не говорил, что не слышал.',
        'My son drew an ambulance with four sirens, so nobody could say they hadn’t heard it.',
      ],
    ],
    [
      ['*karetka* pogotowia', 'машина скорой помощи', 'an ambulance'],
      ['*karetka* na sygnale', 'скорая с сиреной', 'an ambulance with its siren on'],
      ['zadzwonić po *karetkę*', 'вызвать скорую по телефону', 'to ring for an ambulance'],
    ],
    [
      'Kareta – это карета, на такой Золушка ехала на бал. Скорая – karetka, а сама служба – pogotowie.',
      'Don’t mix it up with kareta: that’s a horse-drawn carriage, like Cinderella’s. The service itself is pogotowie.',
    ]
  ),
  uczulenie: page(
    [
      'Kiedy ciało źle reaguje na zwykłą rzecz: na kota, orzechy albo wiosnę.',
      'Когда тело плохо переносит самые обычные вещи: кошку, орехи или весну.',
      'When your body reacts badly to something ordinary: a cat, nuts or the spring.',
    ],
    [
      ['mam *uczulenie* na kurz', 'у меня аллергия на пыль', 'I’m allergic to dust'],
      ['objawy *uczulenia*', 'симптомы аллергии', 'symptoms of an allergy'],
      [
        'dziecko z *uczuleniem* na mleko',
        'ребёнок с аллергией на молоко',
        'a child with a milk allergy',
      ],
      [
        'powiedzieć lekarzowi o *uczuleniu*',
        'сказать врачу об аллергии',
        'to tell the doctor about an allergy',
      ],
    ],
    [
      [
        'Czy ma pani *uczulenie* na jakieś leki?',
        'У вас есть аллергия на какие-нибудь лекарства?',
        'Are you allergic to any medicines?',
      ],
      [
        'Kot zawsze wybiera gościa z *uczuleniem* i siada mu na kolanach.',
        'Кот всегда выбирает гостя с аллергией и садится ему на колени.',
        'The cat always picks the guest with the allergy and sits on their lap.',
      ],
      [
        'Po nowym proszku do prania dostałam *uczulenia*, więc wróciłam do starego.',
        'От нового стирального порошка у меня началась аллергия, и я вернулась к старому.',
        'The new washing powder gave me an allergy, so I went back to the old one.',
      ],
    ],
    [
      ['silne *uczulenie*', 'сильная аллергия', 'a severe allergy'],
      ['*uczulenie* na pyłki', 'аллергия на пыльцу', 'a pollen allergy'],
      ['mam *uczulenie* na kłamstwo', 'не выношу вранья', 'I can’t stand lying'],
    ],
    [
      'Можно и так: jestem uczulony na koty, а о женщине – uczulona. Не спутай с uczucie: это чувство.',
      'You can also say jestem uczulony na koty, or uczulona for a woman. Allergic to is always na.',
    ]
  ),
  ciśnienie: page(
    [
      'Nacisk krwi albo powietrza. Ten pierwszy mierzy lekarz, o drugim mówią w prognozie pogody.',
      'Давление крови или воздуха. Первое измеряет врач, второе называют в прогнозе погоды.',
      'The pressure of blood or of air. A doctor measures the first, and the weather forecast gives you the second.',
    ],
    [
      ['wysokie *ciśnienie*', 'высокое давление', 'high blood pressure'],
      ['skok *ciśnienia*', 'скачок давления', 'a jump in blood pressure'],
      ['problemy z *ciśnieniem*', 'проблемы с давлением', 'blood pressure problems'],
      [
        'przy takim *ciśnieniu* chce się spać',
        'при таком давлении хочется спать',
        'with air pressure like this you feel sleepy',
      ],
    ],
    [
      [
        'Kawa podnosi *ciśnienie*, a rachunek za tę kawę jeszcze bardziej.',
        'Кофе поднимает давление, а счёт за этот кофе – ещё сильнее.',
        'Coffee raises your blood pressure, and the bill for it raises it even more.',
      ],
      [
        'Sprawdź *ciśnienie* w oponach przed wyjazdem na wakacje.',
        'Проверь давление в шинах перед поездкой в отпуск.',
        'Check your tyre pressure before you go on holiday.',
      ],
      [
        'Przy niskim *ciśnieniu* pół biura śpi, a drugie pół udaje, że pracuje.',
        'При низком давлении пол-офиса спит, а вторая половина делает вид, что работает.',
        'When the air pressure is low, half the office sleeps and the other half pretends to work.',
      ],
    ],
    [
      ['zmierzyć *ciśnienie*', 'измерить давление', 'to take somebody’s blood pressure'],
      ['*ciśnienie* skacze', 'давление скачет', 'the blood pressure goes up and down'],
      ['tabletki na *ciśnienie*', 'таблетки от давления', 'blood pressure tablets'],
    ],
    [
      'Давление на человека – это presja: szef wywiera presję. Ciśnienie бывает у крови, воды и воздуха.',
      'Pressure from your boss is presja. Ciśnienie belongs to blood, water and air.',
    ]
  ),
  zastrzyk: page(
    [
      'Lek podany igłą. Trwa to sekundę, a bać się można cały dzień.',
      'Лекарство вводят иглой. Дело одной секунды, а бояться можно весь день.',
      'Medicine given with a needle. It takes a second, but you can dread it all day.',
    ],
    [
      ['zrobić *zastrzyk*', 'сделать укол', 'to give an injection'],
      ['bać się *zastrzyków*', 'бояться уколов', 'to be afraid of injections'],
      ['po *zastrzyku* boli ręka', 'после укола болит рука', 'your arm hurts after the injection'],
      ['lek w *zastrzykach*', 'лекарство в уколах', 'a medicine given by injection'],
    ],
    [
      [
        'Syn zniósł *zastrzyk* bez słowa, a tata musiał usiąść.',
        'Сын перенёс укол без единого слова, а папе пришлось сесть.',
        'The boy took his injection without a word, and his dad had to sit down.',
      ],
      [
        'Po *zastrzyku* u dentysty zamówiłem w barze „fufę” i dostałem zupę.',
        'После укола у стоматолога я заказал в кафе «фуф», и мне принесли суп.',
        'After an injection at the dentist’s I ordered “thoup” at the café, and I got my soup.',
      ],
      [
        'Pielęgniarka robi *zastrzyki* od siódmej do dziewiątej, a potem jedzie do pacjentów.',
        'Медсестра делает уколы с семи до девяти, а потом едет к пациентам.',
        'The nurse gives injections from seven to nine, and then goes out to see patients.',
      ],
    ],
    [
      ['*zastrzyk* przeciwbólowy', 'обезболивающий укол', 'a painkilling injection'],
      ['dostać *zastrzyk*', 'получить укол', 'to get an injection'],
      ['*zastrzyk* energii', 'заряд энергии', 'a boost of energy'],
    ],
    [
      'Прививка – это szczepienie: iść na szczepienie. А укол иголкой или шипом – ukłucie.',
      'If it’s a vaccine, people say szczepienie. And a prick from a pin or a thorn is ukłucie.',
    ]
  ),
  plaster: page(
    [
      'Mały pasek, który nakleja się na skaleczenie. Dobrze mieć kilka w torbie.',
      'Полоска, которую клеят на порез. Хорошо, когда в сумке есть несколько.',
      'A sticky strip that you put on a cut. It’s good to keep a few in your bag.',
    ],
    [
      ['nakleić *plaster*', 'наклеить пластырь', 'to put a plaster on'],
      ['paczka *plastrów*', 'упаковка пластырей', 'a pack of plasters'],
      ['palec z *plastrem*', 'палец с пластырем', 'a finger with a plaster on it'],
      ['*plastry* na odciski', 'пластыри от мозолей', 'corn plasters'],
    ],
    [
      [
        'Wypróbowałam nowe buty na spacerze. Do sklepu i z powrotem to dokładnie cztery *plastry*.',
        'Я испытала новые туфли на прогулке. До магазина и обратно – ровно четыре пластыря.',
        'I tried out my new shoes on a walk. To the shop and back is exactly four plasters.',
      ],
      [
        'Przemyj ranę wodą i dopiero potem przyklej *plaster*.',
        'Промой рану водой и только потом наклей пластырь.',
        'Wash the cut with water, and only then put a plaster on.',
      ],
      [
        'Poproszę pięć *plastrów* sera, ale takich, przez które nic nie widać.',
        'Мне, пожалуйста, пять ломтиков сыра, но таких, чтобы сквозь них ничего не было видно.',
        'Five slices of cheese, please, but the kind you can’t see through.',
      ],
    ],
    [
      ['wodoodporny *plaster*', 'водостойкий пластырь', 'a waterproof plaster'],
      ['*plaster* sera', 'ломтик сыра', 'a slice of cheese'],
      ['*plaster* miodu', 'медовые соты', 'a honeycomb'],
    ],
    [
      'В магазине plaster – это ломтик: plaster sera, dziesięć plastrów szynki. А клеить на палец лучше тот, что из аптеки.',
      'Plaster on a wall is tynk, and on a broken leg it’s gips. At the cheese counter a plaster is a slice: plaster sera.',
    ]
  ),
  siniak: page(
    [
      'Fioletowy ślad na skórze po uderzeniu. Potem jest zielony, a na końcu żółty.',
      'Фиолетовый след на коже после удара. Потом он зелёный, а под конец жёлтый.',
      'A purple mark on your skin after a knock. Then it goes green, and finally yellow.',
    ],
    [
      ['żółty *siniak*', 'жёлтый синяк', 'a yellow bruise'],
      ['mam *siniaka* na kolanie', 'у меня синяк на колене', 'I have a bruise on my knee'],
      ['wrócić bez *siniaków*', 'вернуться без синяков', 'to come back without a bruise'],
      ['nogi w *siniakach*', 'ноги в синяках', 'legs covered in bruises'],
      ['maść na *siniaki*', 'мазь от синяков', 'bruise cream'],
    ],
    [
      [
        'Po przeprowadzce policzyliśmy pudła i *siniaki*. Pudeł było mniej.',
        'После переезда мы посчитали коробки и синяки. Коробок оказалось меньше.',
        'After the move we counted the boxes and the bruises. There were fewer boxes.',
      ],
      [
        'Łatwo robią mi się *siniaki*, wystarczy ciężka torba z zakupami.',
        'У меня легко появляются синяки, хватит и тяжёлой сумки с продуктами.',
        'I bruise easily: one heavy shopping bag is enough.',
      ],
      [
        'Przyłóż do kolana mrożony groszek, to nie będzie *siniaka*. Groszek się nie obrazi.',
        'Приложи к колену замороженный горошек, и синяка не будет. Горошек не обидится.',
        'Hold some frozen peas to your knee and there’ll be no bruise. The peas won’t mind.',
      ],
    ],
    [
      ['nabić sobie *siniaka*', 'набить себе синяк', 'to give oneself a bruise'],
      ['wielki *siniak*', 'огромный синяк', 'a huge bruise'],
    ],
    [
      'У меня синяк – обычно mam siniaka, с окончанием -a. А синие круги под глазами от недосыпа – sińce.',
      'When you have one, it usually ends in -a: mam siniaka. The dark circles you get from too little sleep are sińce pod oczami.',
    ]
  ),
  'skaleczyć się': page(
    [
      'Zrobić sobie małą ranę, na przykład nożem albo szkłem.',
      'Слегка порезаться или пораниться: ножом, стеклом, краем бумаги.',
      'To get a small cut, from a knife, some glass or the edge of a sheet of paper.',
    ],
    [
      ['*skaleczyłem się* w palec', 'я порезал палец', 'I’ve cut my finger'],
      ['uważaj, *skaleczysz się*!', 'осторожно, порежешься!', 'careful, you’ll cut yourself!'],
      ['*skaleczyła się* szkłem', 'она порезалась стеклом', 'she cut herself on some glass'],
      ['kucharze często *się kaleczą*', 'повара часто режутся', 'cooks often cut themselves'],
    ],
    [
      [
        '*Skaleczyłam się* przy otwieraniu paczki plastrów.',
        'Я порезалась, когда открывала упаковку пластырей.',
        'I cut myself opening a pack of plasters.',
      ],
      [
        'Nie zbieraj szkła rękami, bo *się skaleczysz*. Weź szczotkę.',
        'Не собирай стекло руками, порежешься. Возьми щётку.',
        'Don’t pick up the glass with your hands, you’ll cut yourself. Take a brush.',
      ],
      [
        'Dzejson strzyże od dziesięciu lat i tylko raz *się skaleczył*. Grzebieniem.',
        'Джейсон стрижёт уже десять лет и поранился всего один раз. Расчёской.',
        'Dzejson has been cutting hair for ten years and has hurt himself only once. With a comb.',
      ],
    ],
    [
      ['*skaleczyć się* w rękę', 'поранить руку', 'to cut one’s hand'],
      ['*skaleczyć się* nożem', 'порезаться ножом', 'to cut oneself with a knife'],
    ],
    [
      'Звучит страшнее, чем есть: никто не покалечился, это маленькая ранка. Порезать палец – skaleczyć się w palec.',
      'It’s always a small wound. The place goes with w and the accusative: skaleczyć się w palec, w rękę.',
    ]
  ),
  zemdleć: page(
    [
      'Stracić na chwilę przytomność, na przykład z gorąca albo z głodu.',
      'Ненадолго потерять сознание, например от жары или от голода.',
      'To lose consciousness for a moment, for example from heat or hunger.',
    ],
    [
      ['*zemdleć* z gorąca', 'упасть в обморок от жары', 'to faint from the heat'],
      ['*zemdlała* w autobusie', 'она упала в обморок в автобусе', 'she fainted on the bus'],
      ['chyba zaraz *zemdleję*', 'кажется, я сейчас упаду в обморок', 'I think I’m going to faint'],
      ['*mdleje* na widok krwi', 'падает в обморок при виде крови', 'faints at the sight of blood'],
    ],
    [
      [
        'Jeśli ktoś *zemdleje*, połóż go na plecach i unieś mu nogi.',
        'Если кто-то упадёт в обморок, уложи его на спину и подними ему ноги.',
        'If somebody faints, lay them on their back and raise their legs.',
      ],
      [
        'Pan młody prawie *zemdlał* przed ołtarzem, podobno z powodu ciasnych butów.',
        'Жених чуть не упал в обморок перед алтарём, говорят, из-за тесных туфель.',
        'The groom nearly fainted at the altar, because of his tight shoes, they say.',
      ],
      [
        'Nic nie jadłam od rana i bałam się, że *zemdleję* w kolejce.',
        'Я с утра ничего не ела и боялась, что упаду в обморок прямо в очереди.',
        'I hadn’t eaten since morning and was afraid I’d faint in the queue.',
      ],
    ],
    [
      ['*zemdleć* z głodu', 'упасть в обморок от голода', 'to faint from hunger'],
      [
        'prawie *zemdleć* z wrażenia',
        'чуть не упасть в обморок от волнения',
        'to nearly faint with excitement',
      ],
    ],
    [
      'Mdli mnie – это не обморок, а «меня тошнит». Тошнота – mdłości.',
      'Similar words, different trouble: mdli mnie means “I feel sick”, and mdłości is nausea.',
    ]
  ),
  schudnąć: page(
    [
      'Ważyć mniej niż przedtem. Stare spodnie nagle znowu pasują.',
      'Весить меньше, чем раньше. Старые брюки вдруг снова впору.',
      'To weigh less than before. Your old trousers suddenly fit again.',
    ],
    [
      ['*schudnąć* pięć kilo', 'похудеть на пять кило', 'to lose five kilos'],
      ['*schudł* przez lato', 'он похудел за лето', 'he lost weight over the summer'],
      ['na tej diecie *schudniesz*', 'на этой диете похудеешь', 'you’ll lose weight on this diet'],
      ['*chudnę* bardzo powoli', 'я худею очень медленно', 'I’m losing weight very slowly'],
    ],
    [
      [
        'Pies *schudł* trzy kilo, odkąd babcia wyjechała do sanatorium.',
        'С тех пор как бабушка уехала в санаторий, пёс похудел на три кило.',
        'The dog has lost three kilos since Grandma went away to a health resort.',
      ],
      [
        'Karolina chciała *schudnąć* do wesela, ale łatwiej było zmienić sukienkę.',
        'Каролина хотела похудеть к свадьбе, но проще оказалось сменить платье.',
        'Karolina wanted to lose weight for the wedding, but changing the dress was easier.',
      ],
      [
        'Mój portfel *schudł* po świętach, a ja niestety nie.',
        'Мой кошелёк после праздников похудел, а я, к сожалению, нет.',
        'My wallet lost weight over Christmas. Sadly, I didn’t.',
      ],
    ],
    [
      ['szybko *schudnąć*', 'быстро похудеть', 'to lose weight fast'],
      ['*schudnąć* w pasie', 'похудеть в талии', 'to lose weight round the waist'],
    ],
    [
      'Похудеть на три кило – schudnąć trzy kilo, без na. А растолстеть – przytyć.',
      'The kilos need no preposition: schudnąć trzy kilo. The opposite is przytyć.',
    ]
  ),
};
