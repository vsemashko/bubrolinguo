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
};
