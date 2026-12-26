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
  pogotowie: page(
    [
      'Lekarze i ratownicy, którzy przyjeżdżają, gdy nie można czekać.',
      'Врачи и фельдшеры, которые приезжают, когда ждать нельзя.',
      'Doctors and paramedics who come to you when it can’t wait.',
    ],
    [
      [
        'strażacy przyjechali przed *pogotowiem*',
        'пожарные приехали раньше скорой',
        'the fire brigade got there before the ambulance',
      ],
      ['wezwać *pogotowie*', 'вызвать скорую', 'to call an ambulance'],
      ['lekarz z *pogotowia*', 'врач скорой помощи', 'an ambulance doctor'],
      ['pracować w *pogotowiu*', 'работать на скорой', 'to work for the ambulance service'],
      ['zadzwonić na *pogotowie*', 'позвонить в скорую', 'to phone for an ambulance'],
    ],
    [
      [
        'Jeśli ktoś nie oddycha, dzwoń na *pogotowie* i nie rozłączaj się.',
        'Если человек не дышит, звони в скорую и не вешай трубку.',
        'If someone isn’t breathing, call an ambulance and don’t hang up.',
      ],
      [
        'Teodor ma numer *pogotowia* na lodówce, w telefonie i na kartce w portfelu.',
        'У Теодора номер скорой есть на холодильнике, в телефоне и на бумажке в кошельке.',
        'Teodor has the ambulance number on the fridge, in his phone and on a slip in his wallet.',
      ],
      [
        'Czekamy na *pogotowie* gazowe, więc herbaty na razie nie będzie.',
        'Ждём аварийную газовую службу, так что чая пока не будет.',
        'We’re waiting for the gas emergency team, so there’ll be no tea for now.',
      ],
    ],
    [
      ['*pogotowie* gazowe', 'аварийная газовая служба', 'the gas emergency service'],
      ['być w *pogotowiu*', 'быть наготове', 'to be on standby'],
    ],
    [
      'Pogotowie – это служба, а машина с мигалкой – karetka. Номера: 999 или общий 112.',
      'Pogotowie is the service, karetka is the van with the blue lights. The numbers are 999 or 112.',
    ]
  ),
  zabieg: page(
    [
      'Coś, co lekarz robi pacjentowi, zwykle krótkie i mniejsze niż operacja.',
      'Небольшое лечебное вмешательство или процедура, обычно быстрее и проще операции.',
      'Something a doctor does to treat you, usually quicker and smaller than an operation.',
    ],
    [
      ['drobny *zabieg*', 'небольшая процедура', 'a minor procedure'],
      ['umówić się na *zabieg*', 'записаться на процедуру', 'to book a procedure'],
      ['po *zabiegu*', 'после процедуры', 'after the procedure'],
      ['seria *zabiegów*', 'курс процедур', 'a course of treatments'],
      [
        'przed *zabiegiem* nie wolno jeść',
        'перед процедурой нельзя есть',
        'no eating before the procedure',
      ],
    ],
    [
      [
        '*Zabieg* trwał dziesięć minut, a na wypis czekałam trzy godziny.',
        'Процедура длилась десять минут, а выписку я ждала три часа.',
        'The procedure took ten minutes, and I waited three hours for the discharge papers.',
      ],
      [
        'Lekarz skierował mnie na *zabiegi* rehabilitacyjne.',
        'Врач направил меня на реабилитационные процедуры.',
        'The doctor referred me for physiotherapy.',
      ],
      [
        'Dzejson chodzi na *zabiegi* na twarz i nazywa to konserwacją sprzętu.',
        'Джейсон ходит на процедуры для лица и называет это техобслуживанием.',
        'Dzejson goes for facial treatments and calls it equipment maintenance.',
      ],
    ],
    [
      ['*zabieg* w znieczuleniu', 'процедура под анестезией', 'a procedure under anaesthetic'],
      ['poddać się *zabiegowi*', 'пройти процедуру', 'to undergo a procedure'],
      ['*zabieg* kosmetyczny', 'косметическая процедура', 'a beauty treatment'],
    ],
    [
      'Zabieg – это не «забег». Забег по-польски bieg, а zabieg делают в клинике или в салоне.',
      'Bieg, a run, is hidden in zabieg, but the word means a procedure at a clinic or a beauty salon.',
    ]
  ),
  operacja: page(
    [
      'Poważniejsze leczenie: chirurg coś nacina albo usuwa, a pacjent zwykle śpi.',
      'Когда хирург лечит скальпелем, а пациент обычно спит. Слово годится и для банковских операций.',
      'When a surgeon treats you with a scalpel. The word also covers bank transactions.',
    ],
    [
      ['mieć *operację*', 'перенести операцию', 'to have surgery'],
      ['po *operacji*', 'после операции', 'after surgery'],
      ['czekać na *operację* kolana', 'ждать операции на колене', 'to wait for knee surgery'],
      ['przed *operacją*', 'перед операцией', 'before surgery'],
      ['trzy *operacje* dziennie', 'три операции в день', 'three operations a day'],
      [
        'lista *operacji* na koncie',
        'список операций по счёту',
        'the list of account transactions',
      ],
    ],
    [
      [
        'Na tę *operację* czeka się prawie rok, więc zapisz się od razu.',
        'Этой операции ждут почти год, так что записывайся сразу.',
        'The wait for this operation is almost a year, so put your name down right away.',
      ],
      [
        'Po *operacji* Teodor dostał listę ćwiczeń i od razu zrobił z niej tabelkę.',
        'После операции Теодор получил список упражнений и тут же сделал из него таблицу.',
        'After the surgery Teodor was given a list of exercises and promptly made a spreadsheet of it.',
      ],
      [
        'Bank pisze, że ta *operacja* została odrzucona.',
        'Банк пишет, что операция отклонена.',
        'The bank says the transaction has been declined.',
      ],
    ],
    [
      ['*operacja* plastyczna', 'пластическая операция', 'plastic surgery'],
      ['przejść *operację*', 'перенести операцию', 'to undergo surgery'],
    ],
    [
      '«Мне сделали операцию» – miałem или miałam operację. На чём – родительный: operacja kolana, operacja serca.',
      'On a body part takes the genitive: operacja kolana. “I had surgery” is miałem or miałam operację.',
    ]
  ),
  szczepienie: page(
    [
      'Zastrzyk albo krople, po których organizm uczy się bronić przed chorobą.',
      'Укол или капли, после которых организм учится защищаться от болезни.',
      'A jab or drops that teach your body to fight off a disease.',
    ],
    [
      ['*szczepienie* przeciw grypie', 'прививка от гриппа', 'a flu vaccination'],
      ['po *szczepieniu*', 'после прививки', 'after the vaccination'],
      ['kalendarz *szczepień*', 'календарь прививок', 'the vaccination schedule'],
      ['umówić się na *szczepienie*', 'записаться на прививку', 'to book a vaccination'],
      [
        'przed *szczepieniem* dziecko bada lekarz',
        'перед прививкой ребёнка осматривает врач',
        'a doctor examines the child before the jab',
      ],
    ],
    [
      [
        'W aptece obok robią *szczepienia* przeciw grypie bez kolejki.',
        'В соседней аптеке делают прививки от гриппа без очереди.',
        'The chemist’s next door does flu jabs with no queue.',
      ],
      [
        'Pielęgniarka zapytała, kiedy miałem ostatnie *szczepienie* przeciw tężcowi.',
        'Медсестра спросила, когда у меня была последняя прививка от столбняка.',
        'The nurse asked when I’d had my last tetanus jab.',
      ],
      [
        'Profesor przyszedł na *szczepienie* dwa razy, żeby mieć pewność, że był.',
        'Профессор пришёл на прививку дважды, чтобы быть уверенным, что он там был.',
        'The professor turned up for his jab twice, to be sure he had been.',
      ],
    ],
    [
      ['*szczepienie* ochronne', 'профилактическая прививка', 'a protective vaccination'],
      ['obowiązkowe *szczepienia*', 'обязательные прививки', 'compulsory vaccinations'],
    ],
    [
      'Прививка «от» – przeciw или przeciwko и дательный: przeciw grypie. Сама вакцина – szczepionka.',
      'A vaccination against something is przeciw with the dative: przeciw grypie. The vaccine itself is szczepionka.',
    ]
  ),
  gips: page(
    [
      'Twarda biała skorupa, która trzyma złamaną kość, aż się zrośnie.',
      'Твёрдая белая повязка, которая держит сломанную кость, пока та не срастётся. Это и строительный материал.',
      'A hard white shell that holds a broken bone while it heals. Builders use the material too.',
    ],
    [
      ['mieć rękę w *gipsie*', 'ходить с рукой в гипсе', 'to have your arm in a cast'],
      ['zdjąć *gips*', 'снять гипс', 'to take the cast off'],
      ['chodzić bez *gipsu*', 'ходить без гипса', 'to walk without a cast'],
      ['pod *gipsem* swędzi', 'под гипсом чешется', 'it itches under the cast'],
      ['worek *gipsu*', 'мешок гипса', 'a bag of plaster'],
    ],
    [
      [
        'Pod prysznic wchodzę w worku na śmieci, to znaczy w worku jest tylko ręka w *gipsie*.',
        'В душ я хожу в мусорном пакете, то есть в пакете только рука в гипсе.',
        'I shower in a bin bag – well, only the arm in the cast is in the bag.',
      ],
      [
        '*Gips* zdejmą ci w przyszły czwartek, jeśli zdjęcie będzie dobre.',
        'Гипс тебе снимут в следующий четверг, если снимок будет хороший.',
        'They’ll take your cast off next Thursday if the X-ray looks good.',
      ],
      [
        'Dziurę w ścianie Teodor zalepił *gipsem* i pomalował, zanim ktoś zauważył.',
        'Дыру в стене Теодор заделал гипсом и закрасил, пока никто не заметил.',
        'Teodor filled the hole in the wall with plaster and painted it before anyone noticed.',
      ],
    ],
    [
      ['założyć *gips*', 'наложить гипс', 'to put a cast on'],
      ['noga w *gipsie*', 'нога в гипсе', 'a leg in a cast'],
    ]
  ),
  rana: page(
    [
      'Miejsce, gdzie skóra jest przecięta albo rozerwana i często krwawi.',
      'Место, где кожа порезана или разорвана и часто идёт кровь.',
      'A place where the skin is cut or torn and often bleeds.',
    ],
    [
      ['głęboka *rana*', 'глубокая рана', 'a deep wound'],
      ['przemyć *ranę*', 'промыть рану', 'to clean a wound'],
      ['opatrunek na *ranie*', 'повязка на ране', 'a dressing on the wound'],
      ['ślady po *ranach*', 'следы от ран', 'marks left by wounds'],
      ['z otwartą *raną*', 'с открытой раной', 'with an open wound'],
    ],
    [
      [
        '*Ranę* najpierw przemyj czystą wodą, a potem zaklej plastrem.',
        'Рану сначала промой чистой водой, а потом заклей пластырем.',
        'First rinse the wound with clean water, then put a plaster on it.',
      ],
      [
        'Na szczęście *rana* nie była głęboka i obeszło się bez szycia.',
        'К счастью, рана оказалась неглубокой и обошлось без швов.',
        'Luckily the wound wasn’t deep and no stitches were needed.',
      ],
      [
        '*Rany*, już ósma, a ja jeszcze w piżamie!',
        'Ой, уже восемь, а я ещё в пижаме!',
        'Gosh, it’s eight already and I’m still in my pyjamas!',
      ],
    ],
    [
      ['opatrzyć *ranę*', 'обработать рану', 'to dress a wound'],
      ['*rana* się goi', 'рана заживает', 'the wound is healing'],
      ['*rana* cięta', 'резаная рана', 'a cut'],
    ],
    [
      'Возглас o rany! – это просто «ой!», о порезах речь не идёт.',
      'O rany! is only “oh dear!”; nobody is hurt.',
    ]
  ),
  blizna: page(
    [
      'Ślad na skórze, który zostaje po zagojonej ranie.',
      'След на коже, который остаётся после зажившей раны.',
      'The mark left on your skin after a wound has healed.',
    ],
    [
      ['mała *blizna*', 'маленький шрам', 'a small scar'],
      ['mam *bliznę* na kolanie', 'у меня шрам на колене', 'I have a scar on my knee'],
      [
        'skóra na *bliźnie* jest delikatna',
        'кожа на шраме тонкая',
        'the skin on a scar is delicate',
      ],
      ['ręce pełne *blizn*', 'руки в шрамах', 'hands covered in scars'],
      ['pirat z *blizną*', 'пират со шрамом', 'a pirate with a scar'],
    ],
    [
      [
        'Po tym zabiegu prawie nie będzie *blizny*, obiecała lekarka.',
        'После этой процедуры шрама почти не останется, пообещала врач.',
        'There’ll hardly be any scar after this procedure, the doctor promised.',
      ],
      [
        'Dzejson mówi, że *bliznę* na brwi ma po walce. Walczył z drzwiczkami szafki.',
        'Джейсон говорит, что шрам на брови у него после схватки. Схватка была с дверцей шкафчика.',
        'Dzejson says the scar on his eyebrow is from a fight. His opponent was a cupboard door.',
      ],
      [
        'Świeżą *bliznę* trzeba chronić przed słońcem.',
        'Свежий шрам нужно защищать от солнца.',
        'A fresh scar should be kept out of the sun.',
      ],
    ],
    [
      ['*blizna* po operacji', 'шрам после операции', 'a surgery scar'],
      ['zostawić *bliznę*', 'оставить шрам', 'to leave a scar'],
    ],
    [
      'Шрам по-польски женского рода: ta blizna, mała blizna. Слово szrama тоже есть, но это длинный, бросающийся в глаза рубец.',
      'Blizna is the everyday word; szrama is a long scar that catches the eye.',
    ]
  ),
  złamać: page(
    [
      'Zrobić tak, że coś twardego pęka na części: kość, gałąź, a nawet słowo.',
      'Сделать так, что твёрдое треснет или переломится. А ещё можно нарушить слово или правило.',
      'To make something hard snap. You can also break a rule or your word this way.',
    ],
    [
      ['*złamałam* rękę', 'я сломала руку', 'I broke my arm'],
      [
        'uważaj, bo *złamiesz* nogę',
        'осторожно, а то сломаешь ногу',
        'careful or you’ll break your leg',
      ],
      ['wiatr *łamie* gałęzie', 'ветер ломает ветки', 'the wind is breaking branches'],
      ['nie *łam* sobie głowy', 'не ломай голову', 'don’t rack your brains'],
      ['żeby nie *złamać* przepisów', 'чтобы не нарушить правила', 'so as not to break the rules'],
    ],
    [
      [
        'Na tym lodzie przed klatką ktoś zaraz *złamie* nogę, trzeba tu posypać piaskiem.',
        'На этом льду у подъезда кто-нибудь того и гляди сломает ногу, надо посыпать песком.',
        'Someone’s going to break a leg on this ice by the entrance; it needs sanding.',
      ],
      [
        '*Złamałem* obietnicę i zjadłem kawałek tortu jeszcze przed przyjściem gości.',
        'Я нарушил обещание и съел кусок торта ещё до прихода гостей.',
        'I broke my promise and ate a slice of the cake before the guests arrived.',
      ],
      [
        'Zagadka była tak trudna, że Teodor do północy *łamał* sobie nad nią głowę.',
        'Загадка была такая трудная, что Теодор до полуночи ломал над ней голову.',
        'The puzzle was so hard that Teodor racked his brains over it till midnight.',
      ],
    ],
    [
      ['*złamać* rękę', 'сломать руку', 'to break an arm'],
      ['*złamać* obietnicę', 'нарушить обещание', 'to break a promise'],
      ['*łamać* sobie głowę', 'ломать голову', 'to rack your brains'],
    ],
    [
      'Сломанный телефон или чайник – zepsuć, а не złamać. Złamać – это переломить: кость, карандаш, ветку.',
      'A broken phone or kettle takes zepsuć. Złamać is for snapping a bone, a pencil or a branch.',
    ]
  ),
  'zarazić się': page(
    [
      'Dostać chorobę od kogoś. Zarazić się można też śmiechem albo pasją.',
      'Подхватить болезнь от другого человека. Заразиться можно и смехом, и увлечением.',
      'To catch an illness from somebody. You can also catch laughter or a passion.',
    ],
    [
      ['*zaraziłem się* od kolegi', 'я заразился от коллеги', 'I caught it from a colleague'],
      ['łatwo *się zarazić*', 'легко заразиться', 'it’s easy to catch'],
      ['boję się, że *się zarażę*', 'боюсь, что заражусь', 'I’m afraid I’ll catch it'],
      [
        'dzieci *zarażają się* od siebie',
        'дети заражают друг друга',
        'children catch things off each other',
      ],
      [
        'nie *zarażaj się* jego pesymizmem',
        'не перенимай его пессимизм',
        'don’t catch his pessimism',
      ],
    ],
    [
      [
        'Zostań w domu, bo inaczej wszyscy w pracy się od ciebie *zarażą*.',
        'Оставайся дома, а то все на работе от тебя заразятся.',
        'Stay at home, or everyone at work will catch it from you.',
      ],
      [
        'Nie wiem, gdzie *się zaraziłam*, chyba w zatłoczonym tramwaju.',
        'Не знаю, где я заразилась, наверное, в переполненном трамвае.',
        'I don’t know where I caught it, probably on a packed tram.',
      ],
      [
        'Karolina *zaraziła się* od profesora pasją do szachów i teraz oboje spóźniają się na obiad.',
        'Каролина заразилась от профессора страстью к шахматам, и теперь оба опаздывают на обед.',
        'Karolina caught the chess bug from the professor, and now they’re both late for lunch.',
      ],
    ],
    [
      ['*zarazić się* grypą', 'заразиться гриппом', 'to catch the flu'],
      ['*zarazić się* od kogoś', 'заразиться от кого-то', 'to catch something from someone'],
    ]
  ),
  wysypka: page(
    [
      'Czerwone kropki albo plamki na skórze, które często swędzą.',
      'Красные точки или пятнышки на коже, часто чешутся.',
      'Red spots or patches on your skin, often itchy.',
    ],
    [
      ['swędząca *wysypka*', 'зудящая сыпь', 'an itchy rash'],
      ['mam *wysypkę* na rękach', 'у меня сыпь на руках', 'I have a rash on my arms'],
      ['maść na *wysypkę*', 'мазь от сыпи', 'ointment for a rash'],
      ['przyjść z *wysypką*', 'прийти с сыпью', 'to come in with a rash'],
      ['po *wysypce* nie ma śladu', 'от сыпи не осталось и следа', 'there’s no trace of the rash'],
    ],
    [
      [
        'Jeśli *wysypka* nie zniknie do jutra, idź z dzieckiem do lekarza.',
        'Если сыпь не пройдёт до завтра, сходи с ребёнком к врачу.',
        'If the rash hasn’t gone by tomorrow, take the child to the doctor.',
      ],
      [
        'Farmaceutka obejrzała *wysypkę* i poleciła krem bez recepty.',
        'Фармацевт посмотрела на сыпь и посоветовала крем без рецепта.',
        'The pharmacist looked at the rash and recommended an over-the-counter cream.',
      ],
      [
        'Pan Rudek twierdzi, że dostaje *wysypki* na słowo „remont”.',
        'Рудек уверяет, что от слова «ремонт» у него начинается сыпь.',
        'Rudek claims the word “renovation” brings him out in a rash.',
      ],
    ],
    [
      ['dostać *wysypki*', 'покрыться сыпью', 'to come out in a rash'],
      ['*wysypka* alergiczna', 'аллергическая сыпь', 'an allergic rash'],
    ]
  ),
  zatrucie: page(
    [
      'Choroba po zjedzeniu albo wdychaniu czegoś szkodliwego.',
      'Болезнь после того, как съел или вдохнул что-то вредное.',
      'Being ill because you’ve eaten or breathed something harmful.',
    ],
    [
      ['*zatrucie* pokarmowe', 'пищевое отравление', 'food poisoning'],
      ['objawy *zatrucia*', 'симптомы отравления', 'signs of poisoning'],
      [
        'po *zatruciu* jem sucharki',
        'после отравления я ем сухарики',
        'I eat rusks after food poisoning',
      ],
      ['walczyć z *zatruciem*', 'бороться с отравлением', 'to fight off food poisoning'],
      ['częste *zatrucia* latem', 'частые отравления летом', 'frequent poisoning in summer'],
    ],
    [
      [
        'Przy *zatruciu* trzeba pić dużo wody, małymi łykami.',
        'При отравлении надо много пить, маленькими глотками.',
        'With food poisoning you should drink plenty of water in small sips.',
      ],
      [
        'Czujnik w łazience chroni przed *zatruciem* czadem.',
        'Датчик в ванной защищает от отравления угарным газом.',
        'The detector in the bathroom protects you from carbon monoxide poisoning.',
      ],
      [
        'Szarlotka wyrzuciła cały krem, bo wolała stracić jajka niż ryzykować *zatrucie*.',
        'Шарлотка выбросила весь крем: лучше потерять яйца, чем рискнуть отравлением.',
        'Szarlotka threw out all the cream, preferring to lose the eggs than to risk food poisoning.',
      ],
    ],
    [
      ['*zatrucie* czadem', 'отравление угарным газом', 'carbon monoxide poisoning'],
      ['leczyć *zatrucie*', 'лечить отравление', 'to treat poisoning'],
    ],
    [
      'Zatrucie случается само: от еды или газа. Otrucie – это когда кого-то отравили нарочно, как в детективе.',
      'Zatrucie happens to you. Otrucie is somebody poisoning you on purpose, as in a detective story.',
    ]
  ),
  maść: page(
    [
      'Gęsty lek, którym smaruje się skórę.',
      'Густое лекарство, которое наносят на кожу.',
      'A thick medicine that you rub into your skin.',
    ],
    [
      ['*maść* na ból pleców', 'мазь от боли в спине', 'ointment for back pain'],
      ['tubka *maści*', 'тюбик мази', 'a tube of ointment'],
      ['posmarować *maścią*', 'намазать мазью', 'to put ointment on'],
      ['recepta na dwie *maści*', 'рецепт на две мази', 'a prescription for two ointments'],
      ['półka z *maściami*', 'полка с мазями', 'a shelf of ointments'],
    ],
    [
      [
        'Czy ta *maść* jest na receptę, czy można ją kupić od ręki?',
        'Эта мазь по рецепту или её можно купить так?',
        'Is this ointment on prescription, or can I just buy it?',
      ],
      [
        'Nałóż trochę *maści* i nie zaklejaj tego miejsca plastrem.',
        'Нанеси немного мази и не заклеивай это место пластырем.',
        'Put a little ointment on and don’t cover the spot with a plaster.',
      ],
      [
        'Profesor umył zęby *maścią* i dopiero wtedy poszukał okularów.',
        'Профессор почистил зубы мазью и только после этого пошёл искать очки.',
        'The professor brushed his teeth with ointment and only then went looking for his glasses.',
      ],
    ],
    [
      ['*maść* na oparzenia', 'мазь от ожогов', 'burn ointment'],
      ['smarować *maścią*', 'мазать мазью', 'to rub ointment on'],
    ],
    [
      'Лекарство «от» чего-то – на и винительный: maść na ból. Слово maść ещё значит масть лошади.',
      'A medicine for something takes na: maść na ból. Maść also means the colour of a horse’s coat.',
    ]
  ),
  bandaż: page(
    [
      'Długi pas materiału, którym owija się chore albo zranione miejsce.',
      'Длинная полоса ткани, которой обматывают больное или пораненное место.',
      'A long strip of cloth that you wrap round a hurt part of the body.',
    ],
    [
      ['elastyczny *bandaż*', 'эластичный бинт', 'an elastic bandage'],
      ['owinąć *bandażem*', 'обмотать бинтом', 'to wrap in a bandage'],
      ['chodzić bez *bandaża*', 'ходить без повязки', 'to go without a bandage'],
      ['ręka w *bandażu*', 'забинтованная рука', 'a bandaged hand'],
      ['dwa *bandaże* w apteczce', 'два бинта в аптечке', 'two bandages in the first-aid kit'],
    ],
    [
      [
        'W apteczce samochodowej powinien być *bandaż* i kilka plastrów.',
        'В автомобильной аптечке должны быть бинт и несколько пластырей.',
        'A car first-aid kit should have a bandage and a few plasters.',
      ],
      [
        'Bociana owinęła szyję *bandażem*, bo szalik był w praniu, a próba nie mogła czekać.',
        'Бочана замотала шею бинтом, потому что шарф был в стирке, а репетиция ждать не могла.',
        'Bociana wrapped her neck in a bandage, since her scarf was in the wash and rehearsal couldn’t wait.',
      ],
      [
        'Zdejmij *bandaż* wieczorem, żeby noga odpoczęła.',
        'Сними бинт вечером, чтобы нога отдохнула.',
        'Take the bandage off in the evening so your leg can rest.',
      ],
    ],
    [
      ['założyć *bandaż*', 'наложить бинт', 'to put a bandage on'],
      ['zmienić *bandaż*', 'сменить повязку', 'to change a bandage'],
    ],
    [
      'Bandaż – это обычный бинт, он мужского рода. Русский бандаж, поддерживающий пояс, – это pas ortopedyczny.',
      'Bandaż is the strip you wrap round; a support belt is pas ortopedyczny.',
    ]
  ),
  krople: page(
    [
      'Płynny lek, który odmierza się po kropelce: do nosa, do oczu albo na łyżeczkę.',
      'Жидкое лекарство, которое отмеряют по капле: в нос, в глаза или на ложечку.',
      'Liquid medicine measured drop by drop, for the nose, the eyes or a spoon.',
    ],
    [
      ['*krople* do nosa', 'капли в нос', 'nose drops'],
      ['butelka *kropli*', 'пузырёк капель', 'a bottle of drops'],
      ['recepta na *krople*', 'рецепт на капли', 'a prescription for drops'],
      ['dzięki tym *kroplom*', 'благодаря этим каплям', 'thanks to these drops'],
      ['po *kroplach* piecze', 'после капель щиплет', 'it stings after the drops'],
    ],
    [
      [
        'Te *krople* do oczu trzeba po otwarciu zużyć w ciągu miesiąca.',
        'Эти глазные капли после вскрытия надо использовать за месяц.',
        'These eye drops must be used within a month of opening.',
      ],
      [
        'Proszę zakraplać po dwie *krople* do każdego oka, rano i wieczorem.',
        'Закапывайте по две капли в каждый глаз, утром и вечером.',
        'Put two drops in each eye, morning and evening.',
      ],
      [
        'Karolina nie rozstaje się dziś z *kroplami* do nosa, a za godzinę ma audycję.',
        'Каролина сегодня не расстаётся с каплями для носа, а через час у неё эфир.',
        'Karolina won’t be parted from her nose drops, and she’s on air in an hour.',
      ],
    ],
    [
      ['*krople* do oczu', 'глазные капли', 'eye drops'],
      ['*krople* na kaszel', 'капли от кашля', 'drops for a cough'],
    ],
    [
      'В нос и в глаза – do: krople do nosa, do oczu. А «от кашля» – na: krople na kaszel.',
      'For the nose or eyes use do: krople do nosa. For an ailment use na: krople na kaszel.',
    ]
  ),
  odporność: page(
    [
      'Siła, dzięki której organizm nie daje się chorobie. Można ją mieć też na stres.',
      'Способность организма не поддаваться болезни. Так же говорят о стойкости к стрессу.',
      'Your body’s power to fight off illness. People use it for coping with stress too.',
    ],
    [
      ['wzmacniać *odporność*', 'укреплять иммунитет', 'to boost your immunity'],
      ['spadek *odporności* zimą', 'снижение иммунитета зимой', 'a drop in immunity in winter'],
      ['praca nad *odpornością*', 'работа над стойкостью', 'working on resilience'],
      ['*odporność* na stres', 'стрессоустойчивость', 'resistance to stress'],
      ['sen pomaga *odporności*', 'сон помогает иммунитету', 'sleep helps your immunity'],
    ],
    [
      [
        'Zimą dbam o *odporność*: śpię osiem godzin i jem kiszonki.',
        'Зимой я забочусь об иммунитете: сплю восемь часов и ем квашеные овощи.',
        'In winter I look after my immunity: eight hours of sleep and pickled vegetables.',
      ],
      [
        'W ogłoszeniu o pracę wymagają *odporności* na stres i znajomości angielskiego.',
        'В объявлении о работе требуют стрессоустойчивость и знание английского.',
        'The job advert asks for resistance to stress and a knowledge of English.',
      ],
      [
        'Szarlotka ma ogromną *odporność* na prośby o przepis.',
        'У Шарлотки стойкий иммунитет к просьбам поделиться рецептом.',
        'Szarlotka is completely immune to requests for her recipe.',
      ],
    ],
    [
      ['nabyć *odporność*', 'приобрести иммунитет', 'to acquire immunity'],
      ['*odporność* na zimno', 'устойчивость к холоду', 'resistance to cold'],
    ],
    [
      'Здоровье защищает odporność. Польское immunitet – юридическая неприкосновенность депутата или дипломата.',
      'Your body has odporność. Immunitet is the legal kind that protects an MP or a diplomat.',
    ]
  ),
  pielęgniarka: page(
    [
      'Osoba, która opiekuje się chorymi, robi zastrzyki i pobiera krew.',
      'Та, кто ухаживает за больными, делает уколы и берёт кровь. Мужчина на этой работе – pielęgniarz.',
      'Someone who looks after patients, gives jabs and takes blood. A male one is a pielęgniarz.',
    ],
    [
      ['dyżurna *pielęgniarka*', 'дежурная медсестра', 'the nurse on duty'],
      ['zapytać *pielęgniarkę*', 'спросить медсестру', 'to ask the nurse'],
      ['gabinet *pielęgniarki*', 'кабинет медсестры', 'the nurse’s room'],
      ['podziękować *pielęgniarce*', 'поблагодарить медсестру', 'to thank the nurse'],
      ['brakuje *pielęgniarek*', 'не хватает медсестёр', 'there’s a shortage of nurses'],
    ],
    [
      [
        '*Pielęgniarka* zmierzyła mi ciśnienie i kazała chwilę posiedzieć.',
        'Медсестра измерила мне давление и велела немного посидеть.',
        'The nurse took my blood pressure and told me to sit for a moment.',
      ],
      [
        'Moja siostra pracuje jako *pielęgniarka* i śpi wtedy, kiedy ja pracuję.',
        'Моя сестра работает медсестрой и спит тогда, когда я работаю.',
        'My sister works as a nurse and sleeps while I work.',
      ],
      [
        'Pan Rudek tłumaczył *pielęgniarce*, jak się robi zastrzyk. Słuchała bardzo cierpliwie.',
        'Рудек объяснял медсестре, как делают уколы. Она слушала очень терпеливо.',
        'Rudek explained to the nurse how to give an injection. She listened very patiently.',
      ],
    ],
    [
      ['*pielęgniarka* szkolna', 'школьная медсестра', 'a school nurse'],
      ['pracować jako *pielęgniarka*', 'работать медсестрой', 'to work as a nurse'],
    ],
    [
      'Работать кем-то после jako – именительный: pracuje jako pielęgniarka. Без jako – творительный: jest pielęgniarką.',
      'After jako use the nominative: pracuje jako pielęgniarka. With być use the instrumental: jest pielęgniarką.',
    ]
  ),
  kichać: page(
    [
      'Głośno wyrzucać powietrze nosem, kiedy coś w nim łaskocze. A psik!',
      'Резко и шумно выдыхать носом, когда в нём щекочет. По-польски это звучит «a psik».',
      'To blast air out of your nose when it tickles. In Polish it goes “a psik”.',
    ],
    [
      ['*kicham* od rana', 'я чихаю с утра', 'I’ve been sneezing since morning'],
      ['ktoś *kichnął*', 'кто-то чихнул', 'somebody sneezed'],
      ['*kichnij* w łokieć', 'чихни в локоть', 'sneeze into your elbow'],
      [
        'kotka *kichnęła* mi na notatki',
        'кошка чихнула на мои записи',
        'the cat sneezed on my notes',
      ],
      ['przestać *kichać*', 'перестать чихать', 'to stop sneezing'],
    ],
    [
      [
        'Kiedy ktoś *kichnie*, mówi się „na zdrowie”, a on dziękuje.',
        'Когда кто-то чихнёт, ему говорят «будь здоров», а он благодарит.',
        'When somebody sneezes, you say “na zdrowie”, and they thank you.',
      ],
      [
        'Wiosną, gdy pylą brzozy, *kicham* bez przerwy.',
        'Весной, когда цветут берёзы, я чихаю без остановки.',
        'In spring, when the birches shed pollen, I sneeze non-stop.',
      ],
      [
        'Dzejson *kichnął* przy strzyżeniu i klient wyszedł z bardzo nowoczesną grzywką.',
        'Джейсон чихнул во время стрижки, и клиент ушёл с очень современной чёлкой.',
        'Dzejson sneezed mid-haircut, and the client left with a very modern fringe.',
      ],
    ],
    [
      ['*kichać* od kurzu', 'чихать от пыли', 'to sneeze from dust'],
      ['*kichać* na coś', 'плевать на что-то (разг.)', 'not to give a hoot about something'],
    ],
    [
      'Выражение kicham na to – разговорное «мне плевать». В кабинете начальника лучше его не произносить.',
      'Kicham na to means “I couldn’t care less”. Better not say it to your boss.',
    ]
  ),
  kaszleć: page(
    [
      'Gwałtownie i głośno wyrzucać powietrze z gardła, często kilka razy z rzędu.',
      'Резко и громко выталкивать воздух из горла, часто несколько раз подряд.',
      'To force air noisily out of your throat, often several times in a row.',
    ],
    [
      ['*kaszlę* od tygodnia', 'я кашляю уже неделю', 'I’ve been coughing for a week'],
      ['czy pan *kaszle*?', 'вы кашляете?', 'do you have a cough?'],
      ['całą noc *kaszlała*', 'она кашляла всю ночь', 'she coughed all night'],
      [
        'chłopcy *kaszleli* po kolei',
        'мальчики кашляли по очереди',
        'the boys coughed one after another',
      ],
      ['nie *kaszl* mi do ucha', 'не кашляй мне в ухо', 'don’t cough in my ear'],
    ],
    [
      [
        'Od jak dawna pani tak *kaszle* i czy ma pani gorączkę?',
        'Как давно вы так кашляете и есть ли у вас температура?',
        'How long have you been coughing like this, and do you have a temperature?',
      ],
      [
        'Jeśli dziecko *kaszle* w nocy, otwórz okno i daj mu pić.',
        'Если ребёнок кашляет ночью, открой окно и дай ему попить.',
        'If the child coughs at night, open a window and give them something to drink.',
      ],
      [
        'Profesor znacząco *kaszlał*, a studenci uprzejmie podali mu cukierki na gardło.',
        'Профессор многозначительно покашливал, а студенты вежливо предложили ему леденцы от горла.',
        'The professor coughed meaningfully, and the students politely offered him throat sweets.',
      ],
    ],
    [
      ['*kaszleć* od dymu', 'кашлять от дыма', 'to cough from smoke'],
      ['głośno *kaszleć*', 'громко кашлять', 'to cough loudly'],
    ],
    [
      'Спрягается kaszlę, kaszlesz, kaszle. Кашель – kaszel, а kaszlnąć – кашлянуть один раз.',
      'It goes kaszlę, kaszlesz, kaszle. The noun is kaszel, and kaszlnąć is one single cough.',
    ]
  ),
  leczyć: page(
    [
      'Pomagać choremu wrócić do zdrowia. Lekarz leczy, a pacjent się leczy.',
      'Помогать больному выздороветь. Врач leczy, а пациент się leczy, то есть лечится.',
      'To help a sick person get well. The doctor treats, the patient gets treatment.',
    ],
    [
      ['*leczyć* pacjentów', 'лечить пациентов', 'to treat patients'],
      ['gdzie pan się *leczy*?', 'где вы лечитесь?', 'where are you being treated?'],
      ['ten lekarz mnie *wyleczył*', 'этот врач меня вылечил', 'this doctor cured me'],
      ['czas *leczy* rany', 'время лечит раны', 'time heals all wounds'],
      ['lekarze *leczą* to maścią', 'врачи лечат это мазью', 'doctors treat this with ointment'],
    ],
    [
      [
        'Dentystka *leczyła* mi ząb i przez cały czas o coś pytała.',
        'Стоматолог лечила мне зуб и всё время о чём-то спрашивала.',
        'The dentist was treating my tooth and kept asking me questions.',
      ],
      [
        'Od roku *leczę* się na nadciśnienie i pilnuję tabletek.',
        'Уже год я лечусь от повышенного давления и не забываю про таблетки.',
        'I’ve been treated for high blood pressure for a year and I keep track of my pills.',
      ],
      [
        'Teodor twierdzi, że hałas najlepiej *leczy* dobra uszczelka w oknie.',
        'Теодор утверждает, что от шума лучше всего лечит хороший уплотнитель на окне.',
        'Teodor maintains that the best cure for noise is a good window seal.',
      ],
    ],
    [
      ['*leczyć* się na alergię', 'лечиться от аллергии', 'to be treated for an allergy'],
      ['*leczyć* zęby prywatnie', 'лечить зубы платно', 'to have your teeth treated privately'],
    ],
    [
      '«Лечиться от чего-то» – leczyć się na и винительный: na anemię, а не от.',
      'To be treated for something is leczyć się na with the accusative: na anemię.',
    ]
  ),
  ulotka: page(
    [
      'Kartka z informacjami: w pudełku z lekiem albo rozdawana na ulicy.',
      'Листок с информацией: вкладыш в коробке с лекарством или реклама, которую раздают на улице.',
      'A sheet of information, tucked in a medicine box or handed out in the street.',
    ],
    [
      ['*ulotka* dla pacjenta', 'инструкция для пациента', 'the patient leaflet'],
      ['przeczytać *ulotkę*', 'прочитать инструкцию', 'to read the leaflet'],
      ['napisane w *ulotce*', 'написано в инструкции', 'it says in the leaflet'],
      ['skrzynka pełna *ulotek*', 'ящик, набитый листовками', 'a letterbox full of flyers'],
      ['stać z *ulotkami*', 'стоять с листовками', 'to hand out flyers'],
    ],
    [
      [
        'Przed użyciem przeczytaj *ulotkę* albo zapytaj lekarza lub farmaceutę.',
        'Перед применением прочитайте инструкцию или посоветуйтесь с врачом либо фармацевтом.',
        'Read the leaflet before use, or ask your doctor or pharmacist.',
      ],
      [
        'Chłopak przed metrem rozdaje *ulotki* szkoły językowej.',
        'Парень у метро раздаёт листовки языковой школы.',
        'A boy outside the metro is handing out flyers for a language school.',
      ],
      [
        '*Ulotki* nigdy nie da się złożyć tak, żeby znowu weszła do pudełka.',
        'Инструкцию никогда не удаётся сложить так, чтобы она снова влезла в коробку.',
        'You can never fold the leaflet so that it goes back into the box.',
      ],
    ],
    [
      ['*ulotka* reklamowa', 'рекламная листовка', 'an advertising flyer'],
      ['rozdawać *ulotki*', 'раздавать листовки', 'to hand out flyers'],
    ]
  ),
  przeziębienie: page(
    [
      'Lekka choroba: masz katar, kaszlesz i boli cię gardło.',
      'Лёгкая болезнь с насморком, кашлем и больным горлом.',
      'A mild illness with a runny nose, a cough and a sore throat.',
    ],
    [
      ['zwykłe *przeziębienie*', 'обычная простуда', 'an ordinary cold'],
      ['objawy *przeziębienia*', 'симптомы простуды', 'the symptoms of a cold'],
      ['leżeć z *przeziębieniem*', 'лежать с простудой', 'to be in bed with a cold'],
      [
        'po *przeziębieniu* został mi kaszel',
        'после простуды у меня остался кашель',
        'I still have a cough after my cold',
      ],
      ['jesienne *przeziębienia*', 'осенние простуды', 'autumn colds'],
    ],
    [
      [
        'Poproszę coś na *przeziębienie*, ale bez recepty.',
        'Дайте, пожалуйста, что-нибудь от простуды, но без рецепта.',
        'I’d like something for a cold, please, but without a prescription.',
      ],
      [
        'To tylko *przeziębienie*, za kilka dni wrócę do pracy.',
        'Это просто простуда, через несколько дней я выйду на работу.',
        'It’s only a cold, I’ll be back at work in a few days.',
      ],
      [
        'Na *przeziębienie* babcia poleca miód, czosnek i szalik, najlepiej wszystko naraz.',
        'От простуды бабушка советует мёд, чеснок и шарф, а лучше всё сразу.',
        'For a cold, Grandma recommends honey, garlic and a scarf, preferably all at once.',
      ],
    ],
    [
      ['złapać *przeziębienie*', 'подхватить простуду', 'to catch a cold'],
      ['lek na *przeziębienie*', 'лекарство от простуды', 'a cold remedy'],
    ],
    [
      'Лекарство «от» простуды по-польски «на» простуду: lek na przeziębienie, coś na gardło.',
      'A remedy “for” a cold takes na with the accusative: lek na przeziębienie, coś na gardło.',
    ]
  ),
  grypa: page(
    [
      'Choroba z wysoką gorączką i bólem mięśni, najczęściej zimą.',
      'Болезнь с высокой температурой и ломотой в мышцах. Начинается резко, чаще зимой.',
      'An illness with a high fever and aching muscles. It comes on suddenly, mostly in winter.',
    ],
    [
      ['chorować na *grypę*', 'болеть гриппом', 'to have the flu'],
      ['szczepić się przeciw *grypie*', 'делать прививку от гриппа', 'to get a flu jab'],
      ['objawy *grypy*', 'симптомы гриппа', 'flu symptoms'],
      ['*grypa* żołądkowa', 'кишечный грипп', 'stomach flu'],
      ['leżeć z *grypą*', 'лежать с гриппом', 'to be in bed with the flu'],
    ],
    [
      [
        'Na *grypę* możesz się zaszczepić nawet w aptece.',
        'Прививку от гриппа можно сделать даже в аптеке.',
        'You can even get your flu jab at a pharmacy.',
      ],
      [
        'Połowa biura ma *grypę*, więc zebranie przenosimy na przyszły tydzień.',
        'У половины офиса грипп, поэтому собрание переносим на следующую неделю.',
        'Half the office has the flu, so we’re moving the meeting to next week.',
      ],
      [
        'Po *grypie* długo czułem się słaby i nie miałem siły na sport.',
        'После гриппа я долго чувствовал слабость, и на спорт не было сил.',
        'After the flu I felt weak for a long time and had no energy for sport.',
      ],
    ],
    [
      ['zachorować na *grypę*', 'заболеть гриппом', 'to come down with the flu'],
      ['sezon na *grypę*', 'сезон гриппа', 'flu season'],
    ],
    [
      'Болеть «чем-то» – chorować na и винительный: chorować na grypę. Слово женского рода: ta grypa, ciężka grypa.',
      'It takes na with the accusative: chorować na grypę, zachorować na grypę. Mam grypę is fine too.',
    ]
  ),
  syrop: page(
    [
      'Gęsty, słodki płyn: lekarstwo na kaszel albo dodatek do naleśników.',
      'Густая сладкая жидкость: лекарство от кашля или добавка к блинам.',
      'A thick, sweet liquid: medicine for a cough or something to pour over pancakes.',
    ],
    [
      ['*syrop* na kaszel', 'сироп от кашля', 'cough syrup'],
      ['łyżka *syropu*', 'ложка сиропа', 'a spoonful of syrup'],
      ['naleśniki z *syropem* klonowym', 'блины с кленовым сиропом', 'pancakes with maple syrup'],
      ['witaminy w *syropie*', 'витамины в сиропе', 'vitamins in syrup form'],
      ['*syropy* dla dzieci', 'детские сиропы', 'children’s syrups'],
    ],
    [
      [
        'Ten *syrop* trzeba brać po jedzeniu, a nie na pusty żołądek.',
        'Этот сироп нужно принимать после еды, а не на пустой желудок.',
        'Take this syrup after a meal, not on an empty stomach.',
      ],
      [
        'Po otwarciu trzymaj ten *syrop* w lodówce, najwyżej miesiąc.',
        'После вскрытия храни этот сироп в холодильнике, не дольше месяца.',
        'Once it’s open, keep this syrup in the fridge, for a month at most.',
      ],
      [
        'Szarlotka rozdaje wszystkim *syrop* z malin, ale puste butelki liczy bardzo dokładnie.',
        'Шарлотка раздаёт всем малиновый сироп, но пустые бутылки считает очень тщательно.',
        'Szarlotka gives everyone her raspberry syrup, but she counts the empty bottles very carefully.',
      ],
    ],
    [
      ['*syrop* z cebuli', 'луковый сироп', 'onion syrup, a home remedy'],
      ['*syrop* z czarnego bzu', 'сироп из бузины', 'elderberry syrup'],
    ],
    [
      'Густой малиновый сироп к чаю поляки часто называют sok: herbata z sokiem malinowym. Нальют именно сироп.',
      'The thick raspberry syrup for tea is often called sok: herbata z sokiem malinowym. What you get is syrup, not juice.',
    ]
  ),
  apteka: page(
    [
      'Sklep z lekami. Tylko tutaj zrealizujesz receptę.',
      'Магазин лекарств. Лекарство по рецепту можно получить только здесь.',
      'The shop where you buy medicines and collect prescriptions.',
    ],
    [
      ['*apteka* całodobowa', 'круглосуточная аптека', 'a 24-hour pharmacy'],
      ['iść do *apteki*', 'идти в аптеку', 'to go to the pharmacy'],
      ['kupić coś w *aptece*', 'купить что-то в аптеке', 'to buy something at the chemist’s'],
      [
        'spotkajmy się przed *apteką*',
        'встретимся перед аптекой',
        'let’s meet in front of the pharmacy',
      ],
      [
        'w centrum jest dużo *aptek*',
        'в центре много аптек',
        'there are lots of pharmacies in the centre',
      ],
    ],
    [
      [
        'W *aptece* wystarczy podać kod recepty i PESEL.',
        'В аптеке достаточно назвать код рецепта и PESEL.',
        'At the pharmacy you only need to give the prescription code and your PESEL number.',
      ],
      [
        'Przepraszam, gdzie tu jest najbliższa *apteka*?',
        'Извините, где здесь ближайшая аптека?',
        'Excuse me, where’s the nearest pharmacy?',
      ],
      [
        'Szarlotka mówi „trochę mąki”, a u Teodora musi być jak w *aptece*: dwieście pięćdziesiąt trzy gramy.',
        'Шарлотка говорит «немного муки», а у Теодора всё должно быть как в аптеке: двести пятьдесят три грамма.',
        'Szarlotka says “a bit of flour”, but Teodor needs it exact to the gram: two hundred and fifty-three.',
      ],
    ],
    [
      ['*apteka* dyżurna', 'дежурная аптека', 'the duty pharmacy'],
      ['dokładnie jak w *aptece*', 'точно как в аптеке', 'precise down to the last gram'],
    ],
    [
      'Drogeria – не аптека: там шампунь, косметика и порошок. Лекарства по рецепту продаёт только apteka.',
      'A drogeria isn’t a pharmacy: it sells shampoo, make-up and washing powder. For a prescription you need an apteka.',
    ]
  ),
  dentysta: page(
    [
      'Idziesz do niego, kiedy boli cię ząb, a najlepiej trochę wcześniej.',
      'К нему идут, когда болит зуб, а лучше бы немного раньше.',
      'The person you see when you have toothache, or better still, a bit earlier.',
    ],
    [
      ['iść do *dentysty*', 'идти к стоматологу', 'to go to the dentist'],
      ['dobry *dentysta*', 'хороший стоматолог', 'a good dentist'],
      [
        'polecić komuś *dentystę*',
        'посоветовать кому-то стоматолога',
        'to recommend a dentist to somebody',
      ],
      [
        'porozmawiać z *dentystą* o cenie',
        'обсудить цену со стоматологом',
        'to discuss the price with the dentist',
      ],
      [
        '*dentyści* przyjmują do osiemnastej',
        'стоматологи принимают до шести',
        'the dentists see patients until six',
      ],
    ],
    [
      [
        'Wizyta u *dentysty* kosztuje mniej, jeśli nie odkładasz jej latami.',
        'Визит к стоматологу обойдётся дешевле, если не откладывать его годами.',
        'A visit to the dentist costs less if you don’t put it off for years.',
      ],
      [
        'Czy ten *dentysta* przyjmuje na NFZ, czy tylko prywatnie?',
        'Этот стоматолог принимает по NFZ или только платно?',
        'Does this dentist take NFZ patients or only private ones?',
      ],
      [
        'Bociana mówi „aaa” u *dentysty* tak pięknie, że poczekalnia bije brawo.',
        'Бочана так красиво говорит «ааа» у стоматолога, что в коридоре ей аплодируют.',
        'Bociana says “aaah” at the dentist’s so beautifully that the waiting room applauds.',
      ],
    ],
    [
      ['przegląd u *dentysty*', 'осмотр у стоматолога', 'a dental check-up'],
      ['bać się *dentysty*', 'бояться стоматолога', 'to be afraid of the dentist'],
    ],
    [
      'К стоматологу – do dentysty, у стоматолога – u dentysty. Мужчина, а окончания женские: widzę dobrego dentystę.',
      'He’s a man with feminine endings in the singular: widzę dobrego dentystę, z dobrym dentystą.',
    ]
  ),
  okulista: page(
    [
      'Lekarz od oczu. Bada wzrok i wypisuje receptę na okulary.',
      'Врач, который проверяет зрение и выписывает рецепт на очки.',
      'A doctor who tests your eyesight and prescribes glasses.',
    ],
    [
      ['wizyta u *okulisty*', 'приём у окулиста', 'an eye appointment'],
      ['*okulista* dziecięcy', 'детский окулист', 'a children’s eye doctor'],
      [
        'zapytaj *okulistę* o soczewki',
        'спроси окулиста про линзы',
        'ask the eye doctor about contact lenses',
      ],
      ['rozmowa z *okulistą*', 'разговор с окулистом', 'a talk with the eye doctor'],
      ['kolejki do *okulistów*', 'очереди к окулистам', 'waiting lists for eye doctors'],
    ],
    [
      [
        'Coraz gorzej widzę z daleka, muszę się zapisać do *okulisty*.',
        'Я всё хуже вижу вдаль, надо записаться к окулисту.',
        'My distance vision is getting worse, so I need to make an appointment with an eye doctor.',
      ],
      [
        '*Okulista* powiedział, że oczy mam zdrowe, tylko litery w umowach są za małe.',
        'Окулист сказал, что глаза у меня здоровые, просто буквы в договорах слишком мелкие.',
        'The eye doctor said my eyes are fine, it’s the print in contracts that’s too small.',
      ],
      [
        'Po kroplach od *okulisty* przez kilka godzin nie wolno prowadzić samochodu.',
        'После капель у окулиста несколько часов нельзя водить машину.',
        'After the eye doctor’s drops you mustn’t drive for a few hours.',
      ],
    ],
    [
      ['iść do *okulisty*', 'идти к окулисту', 'to go to the eye doctor'],
      ['kontrola u *okulisty*', 'проверка у окулиста', 'an eye check-up'],
    ],
    [
      'Зрение проверяет okulista, а очки делает optyk. Okularnik – это очкарик.',
      'The okulista examines your eyes, the optyk makes your glasses.',
    ]
  ),
  znieczulenie: page(
    [
      'Zastrzyk albo lek, dzięki któremu zabieg nie boli.',
      'Укол или лекарство, после которого лечат без боли.',
      'A jab or a drug that stops you feeling pain during treatment.',
    ],
    [
      ['*znieczulenie* miejscowe', 'местная анестезия', 'a local anaesthetic'],
      [
        'zabieg w *znieczuleniu* ogólnym',
        'операция под общим наркозом',
        'a procedure under general anaesthetic',
      ],
      [
        'leczyć ząb bez *znieczulenia*',
        'лечить зуб без анестезии',
        'to have a tooth treated without an anaesthetic',
      ],
      [
        'tuż przed *znieczuleniem* trochę się bałam',
        'прямо перед уколом я немного боялась',
        'I was a bit scared just before the jab',
      ],
      [
        'podać pacjentowi *znieczulenie*',
        'сделать пациенту обезболивание',
        'to give a patient an anaesthetic',
      ],
    ],
    [
      [
        'Czy *znieczulenie* jest w cenie, czy trzeba dopłacić?',
        'Анестезия входит в цену или нужно доплатить?',
        'Is the anaesthetic included, or do I have to pay extra?',
      ],
      [
        '*Znieczulenie* przestanie działać za dwie godziny, do tego czasu proszę uważać na język.',
        'Анестезия отойдёт через два часа, а до тех пор осторожнее с языком.',
        'The anaesthetic will wear off in two hours. Until then, be careful not to bite your tongue.',
      ],
      [
        'Szefowa powiedziała bez *znieczulenia*: projekt jest do poprawki, od pierwszej strony.',
        'Начальница сказала прямо, без наркоза: проект надо переделать, с первой страницы.',
        'The boss didn’t sugar-coat it: the project needs redoing, from page one.',
      ],
    ],
    [
      ['*znieczulenie* przestaje działać', 'анестезия отходит', 'the anaesthetic is wearing off'],
      [
        'powiedzieć coś bez *znieczulenia*',
        'сказать что-то напрямик, не смягчая',
        'to say something without sugar-coating it',
      ],
    ],
    [
      'Похожее znieczulica – совсем о другом: это чёрствость, равнодушие людей к чужой беде.',
      'Don’t confuse it with znieczulica: that’s people’s indifference to somebody else’s trouble.',
    ]
  ),
};
