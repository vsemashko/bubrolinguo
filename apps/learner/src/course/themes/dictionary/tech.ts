import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  hasło: page(
    [
      'Tajne słowo do telefonu, poczty i banku. Wszędzie inne, a wszystkie zapisane na jednej kartce.',
      'Секретное слово для телефона, почты и банка. Везде разное, и все записаны на одной бумажке.',
      'A secret word for your phone, email and bank. All different, and all written on one piece of paper.',
    ],
    [
      ['*hasło* do Wi-Fi', 'пароль от вайфая', 'the Wi-Fi password'],
      ['nie pamiętam *hasła*', 'не помню пароль', 'I don’t remember the password'],
      [
        'dokument chroniony *hasłem*',
        'документ, защищённый паролем',
        'a password-protected document',
      ],
      [
        'wszędzie mam te same *hasła*',
        'у меня везде одни и те же пароли',
        'I use the same passwords everywhere',
      ],
      [
        'w *haśle* musi być cyfra',
        'в пароле должна быть цифра',
        'the password must contain a number',
      ],
    ],
    [
      [
        'Karolina poprosiła kelnera najpierw o *hasło* do Wi-Fi, a dopiero potem o kartę.',
        'Каролина попросила у официанта сначала пароль от вайфая и только потом меню.',
        'Karolina asked the waiter for the Wi-Fi password first, and only then for the menu.',
      ],
      [
        'System odrzucił moje nowe *hasło*, bo było zbyt podobne do starego, którego nie pamiętam.',
        'Система не приняла новый пароль: слишком похож на старый, которого я не помню.',
        'The system rejected my new password because it was too similar to the old one, which I can’t remember.',
      ],
      [
        'W krzyżówce zostało mi jedno *hasło*, pionowo: „ma za dużo wolnego czasu”.',
        'В кроссворде осталось одно слово, по вертикали: «у него слишком много свободного времени».',
        'There’s one word left in my crossword, down: “has too much free time”.',
      ],
    ],
    [
      ['zmienić *hasło*', 'сменить пароль', 'to change a password'],
      ['*hasło* reklamowe', 'рекламный слоган', 'an advertising slogan'],
    ],
    [
      'Пароль от чего-то – hasło do czegoś: hasło do poczty, hasło do komputera. А ещё hasło – это лозунг и слово в кроссворде.',
      'A password goes with do: hasło do poczty, hasło do komputera. Hasło is also a slogan and an entry in a crossword.',
    ]
  ),
  zasięg: page(
    [
      'Sygnał sieci. Bez niego telefon to tylko latarka z zegarkiem.',
      'Сигнал мобильной сети. Без него телефон – просто фонарик с часами.',
      'The signal your phone needs. Without it a phone is just a torch with a clock.',
    ],
    [
      ['nie mam *zasięgu*', 'у меня не ловит', 'I’ve got no signal'],
      ['tu jest słaby *zasięg*', 'здесь плохо ловит', 'the signal is weak here'],
      ['być poza *zasięgiem*', 'быть вне зоны доступа', 'to be out of reach'],
      ['w *zasięgu* ręki', 'под рукой, совсем рядом', 'within reach'],
      ['ten post ma duże *zasięgi*', 'у этого поста большой охват', 'this post has a wide reach'],
    ],
    [
      [
        'Domek ma piękny widok i nie ma *zasięgu*, dlatego jest taki drogi.',
        'У домика красивый вид, а связи нет совсем, поэтому он такой дорогой.',
        'The cottage has a lovely view and no signal, which is why it’s so expensive.',
      ],
      [
        'Gdy pociąg wyjechał z tunelu, wrócił *zasięg*, a z nim trzynaście wiadomości od mamy.',
        'Когда поезд выехал из туннеля, вернулась связь, а с ней тринадцать сообщений от мамы.',
        'When the train left the tunnel, the signal came back, and with it thirteen messages from Mum.',
      ],
      [
        'Abonent jest poza *zasięgiem*, czyli pan Rudek znowu schował telefon do szuflady.',
        'Абонент вне зоны доступа, то есть Рудек опять убрал телефон в ящик.',
        'The person you’re calling is unavailable, which means Rudek has put his phone in the drawer again.',
      ],
    ],
    [
      ['złapać *zasięg*', 'поймать сеть', 'to get a signal'],
      ['stracić *zasięg*', 'потерять связь', 'to lose the signal'],
      ['brak *zasięgu*', 'нет сети', 'no signal'],
    ],
    [
      'Телефон не ловит – nie ma zasięgu. Związek похож на «связь», но это отношения или союз, а не сеть.',
      'With no signal it’s the genitive: nie mam zasięgu. People understand sygnał too, but zasięg is what they say.',
    ]
  ),
  ekran: page(
    [
      'Szyba, w którą patrzymy cały dzień, a wieczorem dla odpoczynku w drugą, większą.',
      'Стекло, в которое мы смотрим весь день, а вечером для отдыха – в другое, побольше.',
      'The glass we look at all day, and in the evening, to relax, we look at a bigger one.',
    ],
    [
      ['patrzeć w *ekran*', 'смотреть в экран', 'to stare at a screen'],
      [
        'na *ekranie* nic nie widać',
        'на экране ничего не видно',
        'you can’t see anything on the screen',
      ],
      ['telefon z dużym *ekranem*', 'телефон с большим экраном', 'a phone with a big screen'],
      ['nie odrywać się od *ekranu*', 'не отрываться от экрана', 'to be glued to the screen'],
      ['dwa *ekrany* na biurku', 'два экрана на столе', 'two screens on the desk'],
    ],
    [
      [
        'Na *ekranie* pojawił się napis „proszę czekać” i był to najdłuższy film, jaki widziałam.',
        'На экране появилась надпись «подождите», и это был самый длинный фильм в моей жизни.',
        'The words “please wait” appeared on the screen, and it was the longest film I’ve ever seen.',
      ],
      [
        'Karolina udostępniła *ekran* i cała firma zobaczyła, że szuka nowej pracy.',
        'Каролина включила демонстрацию экрана, и вся фирма увидела, что она ищет новую работу.',
        'Karolina shared her screen, and the whole company saw that she was looking for a new job.',
      ],
      [
        'Siadam metr od *ekranu*, bo w ostatnich rzędach wszyscy głośno jedzą popcorn.',
        'Сажусь в метре от экрана, потому что в последних рядах все громко едят попкорн.',
        'I sit a metre from the screen, because in the back rows everybody eats popcorn loudly.',
      ],
    ],
    [
      ['*ekran* dotykowy', 'сенсорный экран', 'a touch screen'],
      ['zrzut *ekranu*', 'скриншот', 'a screenshot'],
    ],
    [
      'Скриншот – zrzut ekranu, а в разговоре screen: zrób screena. Сам прибор на столе называется monitor.',
      'In spoken Polish a screen is a screenshot. What you look at is ekran, and the device on the desk is monitor.',
    ]
  ),
  klawiatura: page(
    [
      'Służy do pisania na komputerze i do zbierania okruszków.',
      'Нужна, чтобы печатать на компьютере и собирать крошки.',
      'It’s for typing on a computer and for collecting crumbs.',
    ],
    [
      ['pisać na *klawiaturze*', 'печатать на клавиатуре', 'to type on a keyboard'],
      ['nie patrzeć na *klawiaturę*', 'не смотреть на клавиатуру', 'not to look at the keyboard'],
      ['tablet z *klawiaturą*', 'планшет с клавиатурой', 'a tablet with a keyboard'],
      ['komputer bez *klawiatury*', 'компьютер без клавиатуры', 'a computer without a keyboard'],
      ['*klawiatura* nie działa', 'клавиатура не работает', 'the keyboard isn’t working'],
    ],
    [
      [
        'Bociana pisze maile tak, jakby *klawiatura* była fortepianem.',
        'Бочана пишет письма так, как будто клавиатура – это рояль.',
        'Bociana writes emails as if the keyboard were a grand piano.',
      ],
      [
        'Wytrzepałem *klawiaturę* i znalazłem śniadania z całego tygodnia.',
        'Я вытряхнул клавиатуру и нашёл завтраки за всю неделю.',
        'I shook out the keyboard and found a whole week’s breakfasts.',
      ],
      [
        'Na tej *klawiaturze* nie ma polskich znaków, więc napisałam, że idę do sadu, a nie do sądu.',
        'На этой клавиатуре нет польских букв, и вышло, что я иду в сад (sad), а не в суд (sąd).',
        'This keyboard has no Polish letters, so I wrote that I was going to the orchard (sad), not to court (sąd).',
      ],
    ],
    [
      ['*klawiatura* bezprzewodowa', 'беспроводная клавиатура', 'a wireless keyboard'],
      ['podłączyć *klawiaturę*', 'подключить клавиатуру', 'to connect a keyboard'],
    ],
    [
      'Клавиша – klawisz, а klucz – ключ от двери. Польские буквы обычно набирают с правым Alt: Alt + a = ą, но ź – это Alt + x.',
      'A key on it is klawisz; klucz opens a door. Polish letters usually take the right Alt: Alt + a is ą, but ź is Alt + x.',
    ]
  ),
  drukarka: page(
    [
      'Zamienia plik w kartkę papieru, jeśli akurat ma na to ochotę.',
      'Превращает файл в бумажную страницу, если в настроении.',
      'It turns a file into a sheet of paper, if it’s in the mood.',
    ],
    [
      ['włączyć *drukarkę*', 'включить принтер', 'to switch on the printer'],
      ['papier do *drukarki*', 'бумага для принтера', 'printer paper'],
      ['*drukarka* się zacięła', 'принтер заело', 'the printer is jammed'],
      ['w *drukarce* nie ma tuszu', 'в принтере нет краски', 'the printer is out of ink'],
      ['biuro z jedną *drukarką*', 'офис с одним принтером', 'an office with one printer'],
    ],
    [
      [
        'Teodor mówi do *drukarki* „proszę” i „dziękuję”, i tylko jemu nigdy się nie zacina.',
        'Теодор говорит принтеру «пожалуйста» и «спасибо», и только у него никогда не заедает бумагу.',
        'Teodor says “please” and “thank you” to the printer, and he’s the only one it never jams for.',
      ],
      [
        '*Drukarka* kosztowała dwieście złotych, a tusz do niej trzysta.',
        'Принтер стоил двести злотых, а краска к нему – триста.',
        'The printer cost two hundred zlotys, and the ink for it three hundred.',
      ],
      [
        'Wysłałam list miłosny na niewłaściwą *drukarkę* i teraz czyta go cała księgowość.',
        'Моё любовное письмо распечаталось не на том принтере, и теперь его читает вся бухгалтерия.',
        'I sent a love letter to the wrong printer, and now the whole accounts department is reading it.',
      ],
    ],
    [
      ['*drukarka* laserowa', 'лазерный принтер', 'a laser printer'],
      ['tusz do *drukarki*', 'краска для принтера', 'printer ink'],
    ],
    [
      'Печатать на принтере – drukować, а на клавиатуре – pisać. Drukarnia – это типография.',
      'To print is drukować. Drukarnia isn’t a printer but a printing house.',
    ]
  ),
  plik: page(
    [
      'Dokument, zdjęcie albo film w komputerze. Ma nazwę, która nikomu nic nie mówi.',
      'Документ, фото или видео в компьютере. Название у него такое, что никому ничего не говорит.',
      'A document, photo or film on a computer, with a name that means nothing to anybody.',
    ],
    [
      ['otworzyć *plik*', 'открыть файл', 'to open a file'],
      ['nie mogę znaleźć tego *pliku*', 'не могу найти этот файл', 'I can’t find this file'],
      ['wysłać kilka *plików*', 'отправить несколько файлов', 'to send a few files'],
      ['folder z *plikami*', 'папка с файлами', 'a folder with files'],
      ['gdzie są moje *pliki*?', 'где мои файлы?', 'where are my files?'],
    ],
    [
      [
        'Nazwałem *plik* „nie otwierać”, więc oczywiście wszyscy go otworzyli.',
        'Я назвал файл «не открывать», и, конечно, все его открыли.',
        'I named the file “do not open”, so of course everybody opened it.',
      ],
      [
        '*Plik* jest za duży, żeby wysłać go mailem, więc profesor przyniesie cały komputer.',
        'Файл слишком большой, по почте не отправить, поэтому профессор принесёт весь компьютер.',
        'The file is too big to email, so the professor will bring the whole computer.',
      ],
      [
        'Znalazłam w szufladzie *plik* starych listów i na tym skończyło się sprzątanie.',
        'Я нашла в ящике пачку старых писем, и на этом уборка закончилась.',
        'I found a bundle of old letters in the drawer, and that was the end of the tidying.',
      ],
    ],
    [
      ['zapisać *plik*', 'сохранить файл', 'to save a file'],
      ['*plik* dźwiękowy', 'аудиофайл', 'an audio file'],
      ['*plik* banknotów', 'пачка денег', 'a wad of banknotes'],
    ],
    [
      'Прозрачный «файл» для бумаг – это koszulka, то же слово, что и футболка. А сохранить файл – zapisać plik.',
      'A file for papers on a shelf is segregator or teczka. Plik is on a computer, or it’s a bundle of papers.',
    ]
  ),
  ładowarka: page(
    [
      'Mała rzecz z kablem, bez której telefon zasypia. Wszyscy ją pożyczają, nikt nie oddaje.',
      'Маленькая вещь с проводом, без которой телефон засыпает. Все её одалживают, никто не возвращает.',
      'A small thing with a cable that keeps your phone awake. Everybody borrows it, nobody gives it back.',
    ],
    [
      ['gdzie jest moja *ładowarka*?', 'где моя зарядка?', 'where’s my charger?'],
      ['zapomnieć *ładowarki*', 'забыть зарядку', 'to forget one’s charger'],
      ['pożyczyć *ładowarkę*', 'одолжить зарядку', 'to borrow a charger'],
      [
        'telefon z *ładowarką* w zestawie',
        'телефон с зарядкой в комплекте',
        'a phone with a charger included',
      ],
      ['szuflada pełna *ładowarek*', 'ящик, полный зарядок', 'a drawer full of chargers'],
    ],
    [
      [
        'Dzejson spakował na weekend hantle i trzy koszulki, ale zapomniał *ładowarki*.',
        'Джейсон взял на выходные гантели и три футболки, а зарядку забыл.',
        'Dzejson packed dumbbells and three T-shirts for the weekend, but forgot his charger.',
      ],
      [
        'W pociągu zaprzyjaźniłam się z całym przedziałem, bo tylko ja miałam *ładowarkę*.',
        'В поезде я подружилась со всем купе, потому что зарядка была только у меня.',
        'I made friends with the whole train compartment, because I was the only one with a charger.',
      ],
      [
        '*Ładowarka* działa tylko wtedy, gdy kabel leży pod odpowiednim kątem i nikt nie oddycha.',
        'Зарядка работает, только если провод лежит под нужным углом и никто не дышит.',
        'The charger only works when the cable lies at just the right angle and nobody breathes.',
      ],
    ],
    [
      ['*ładowarka* do telefonu', 'зарядка для телефона', 'a phone charger'],
      ['*ładowarka* samochodowa', 'автомобильная зарядка', 'a car charger'],
      ['podłączyć *ładowarkę*', 'включить зарядку в розетку', 'to plug in a charger'],
    ],
    [
      'Зарядка по утрам – это gimnastyka. А заряжать телефон – ładować: ładuję telefon, telefon się ładuje.',
      'To charge a phone is ładować: telefon się ładuje. What a bank charges you is another matter: opłata.',
    ]
  ),
  aplikacja: page(
    [
      'Program w telefonie: do autobusu, do banku, do liczenia szklanek wody.',
      'Программа в телефоне: для автобуса, для банка, для подсчёта стаканов воды.',
      'A program on your phone: for the bus, for the bank, for counting glasses of water.',
    ],
    [
      ['mam taką *aplikację*', 'у меня есть такое приложение', 'I have an app like that'],
      ['bilet w *aplikacji*', 'билет в приложении', 'a ticket in the app'],
      ['*aplikacja* się zawiesiła', 'приложение зависло', 'the app has frozen'],
      ['płacić *aplikacją*', 'платить через приложение', 'to pay with an app'],
      ['zamknąć wszystkie *aplikacje*', 'закрыть все приложения', 'to close all the apps'],
    ],
    [
      [
        'Moja *aplikacja* bankowa uważa, że pączki to osobna kategoria wydatków.',
        'Моё банковское приложение считает, что пончики – это отдельная статья расходов.',
        'My banking app thinks doughnuts are a separate category of expenses.',
      ],
      [
        'Bilet kupisz w *aplikacji*, pod warunkiem że zdążysz przed kontrolerem.',
        'Билет можно купить в приложении, если успеть раньше контролёра.',
        'You can buy a ticket in the app, provided you’re faster than the inspector.',
      ],
      [
        'Według *aplikacji* spałem osiem godzin, a według mnie ona też spała.',
        'По данным приложения, я спал восемь часов. По моим данным, оно тоже спало.',
        'According to the app I slept eight hours. If you ask me, it was asleep too.',
      ],
    ],
    [
      ['ściągnąć *aplikację*', 'скачать приложение', 'to download an app'],
      ['zaktualizować *aplikację*', 'обновить приложение', 'to update an app'],
      ['*aplikacja* mobilna', 'мобильное приложение', 'a mobile app'],
    ],
    [
      'Приложение к письму или договору – załącznik. А aplikować – подавать заявку на работу или стипендию: aplikować o stypendium.',
      'For a job application people mostly say CV or podanie, though recruiters write aplikacja too. At an office it’s wniosek.',
    ]
  ),
  powiadomienie: page(
    [
      'Krótka wiadomość od aplikacji, która nie umie być cicho.',
      'Короткое сообщение от приложения, которое не умеет молчать.',
      'A short message from an app that can’t keep quiet.',
    ],
    [
      ['dostać *powiadomienie*', 'получить уведомление', 'to get a notification'],
      ['wyłączyć *powiadomienia*', 'отключить уведомления', 'to turn off notifications'],
      ['sto nowych *powiadomień*', 'сто новых уведомлений', 'a hundred new notifications'],
      [
        'numer paczki jest w *powiadomieniu*',
        'номер посылки указан в уведомлении',
        'the parcel number is in the notification',
      ],
      [
        'telefon zasypuje mnie *powiadomieniami*',
        'телефон заваливает меня уведомлениями',
        'my phone floods me with notifications',
      ],
    ],
    [
      [
        'O trzeciej w nocy przyszło *powiadomienie* o tym, jak ważny jest sen.',
        'В три часа ночи пришло уведомление о том, как важно высыпаться.',
        'At three in the morning I got a notification about how important sleep is.',
      ],
      [
        'Profesor dostał *powiadomienie* o paczce i próbuje sobie przypomnieć, co zamówił.',
        'Профессор получил уведомление о посылке и пытается вспомнить, что заказал.',
        'The professor got a notification about a parcel and is trying to remember what he ordered.',
      ],
      [
        'Karolina sprawdza *powiadomienia* przed śniadaniem, po śniadaniu i zamiast śniadania.',
        'Каролина проверяет уведомления до завтрака, после завтрака и вместо завтрака.',
        'Karolina checks her notifications before breakfast, after breakfast and instead of breakfast.',
      ],
    ],
    [
      ['włączyć *powiadomienia*', 'включить уведомления', 'to turn on notifications'],
      ['*powiadomienie* o przesyłce', 'уведомление о посылке', 'a delivery notification'],
    ],
    [
      'Официальное извещение из учреждения или суда – zawiadomienie. А powiadomienie чаще всего живёт в телефоне.',
      'An official notice from an office or a court is zawiadomienie. What pops up on your phone is powiadomienie.',
    ]
  ),
  'zalogować się': page(
    [
      'Wpisać login i hasło, żeby strona wiedziała, że to ty.',
      'Ввести логин и пароль, чтобы сайт знал, что это именно ты.',
      'To type in your login and password, so that the site knows it’s you.',
    ],
    [
      ['*zaloguj się* na swoje konto', 'войди в свой аккаунт', 'log in to your account'],
      ['nie mogę *się zalogować*', 'не могу войти', 'I can’t log in'],
      ['*zalogowałam się* do banku', 'я зашла в онлайн-банк', 'I’ve logged in to my bank'],
      ['*loguję się* odciskiem palca', 'вхожу по отпечатку пальца', 'I log in with my fingerprint'],
      ['zanim *się zalogujesz*', 'прежде чем войти в аккаунт', 'before you log in'],
    ],
    [
      [
        'System wylogował mnie dokładnie wtedy, kiedy wreszcie *się zalogowałam*.',
        'Система выкинула меня ровно в тот момент, когда я наконец вошла.',
        'The system logged me out the very moment I finally logged in.',
      ],
      [
        'Pan Rudek *loguje się* raz w roku, sprawdza, że nic się nie zmieniło, i wychodzi.',
        'Рудек заходит в свой аккаунт раз в год, проверяет, что ничего не изменилось, и выходит.',
        'Rudek logs in once a year, checks that nothing has changed, and leaves.',
      ],
      [
        'Na stronie urzędu możesz *się zalogować* przez bank, w kapciach i bez numerka.',
        'На сайт учреждения можно войти через банк: в тапках и без талончика.',
        'You can log in to an office’s website through your bank, in slippers and without a queue number.',
      ],
    ],
    [
      ['*zalogować się* na konto', 'войти в аккаунт', 'to log in to an account'],
      [
        '*zalogować się* kodem z SMS-a',
        'войти по коду из СМС',
        'to log in with a code from a text',
      ],
    ],
    [
      'Войти в аккаунт – zalogować się na konto, в банк – do banku. Выйти – wylogować się, а завести аккаунт – założyć konto.',
      'It’s usually na with an account and do with a bank: na konto, do banku. To log out is wylogować się.',
    ]
  ),
  pobrać: page(
    [
      'Wziąć plik z internetu i zapisać u siebie w miejscu, którego potem nikt nie znajdzie.',
      'Взять файл из интернета и сохранить у себя там, где потом никто не найдёт.',
      'To take a file from the internet and save it somewhere you’ll never find it.',
    ],
    [
      ['*pobrać* plik', 'скачать файл', 'to download a file'],
      ['*pobierz* aplikację', 'скачай приложение', 'download the app'],
      ['*pobrałam* formularz', 'я скачала бланк', 'I’ve downloaded the form'],
      ['film jeszcze się *pobiera*', 'фильм ещё скачивается', 'the film is still downloading'],
      ['*pobiorę* to w domu', 'скачаю это дома', 'I’ll download it at home'],
    ],
    [
      [
        'Dzejson *pobrał* mapę całej Polski, żeby nie zgubić się w naszej piwnicy.',
        'Джейсон скачал карту всей Польши, чтобы не заблудиться в нашем подвале.',
        'Dzejson downloaded a map of all Poland so as not to get lost in our basement.',
      ],
      [
        'Kto *pobiera* trzy sezony serialu tuż przed wyjazdem, ten spóźnia się na pociąg.',
        'Кто скачивает три сезона сериала перед самым отъездом, тот опаздывает на поезд.',
        'If you download three seasons of a series just before leaving, you miss your train.',
      ],
      [
        'Pielęgniarka *pobrała* mi krew tak delikatnie, że zapytałam, kiedy zaczniemy.',
        'Медсестра взяла у меня кровь так осторожно, что я спросила, когда начнём.',
        'The nurse took my blood so gently that I asked when we were going to start.',
      ],
    ],
    [
      ['*pobrać* ze strony', 'скачать с сайта', 'to download from a website'],
      ['*pobrać* krew', 'взять кровь на анализ', 'to take a blood sample'],
      ['*pobrać* opłatę', 'взять плату', 'to charge a fee'],
    ],
    [
      'В разговоре чаще говорят ściągnąć. И осторожно: pobrali się – это не «скачались», а поженились.',
      'In everyday speech it’s often ściągnąć. And mind the się: pobrali się means they got married.',
    ]
  ),
  usunąć: page(
    [
      'Sprawić, żeby czegoś już nie było: zdjęcia, pliku, plamy.',
      'Сделать так, чтобы чего-то больше не было: фотографии, файла, пятна.',
      'To make something disappear: a photo, a file, a stain.',
    ],
    [
      ['*usunąć* zdjęcie', 'удалить фотографию', 'to delete a photo'],
      ['*usuń* ten plik', 'удали этот файл', 'delete this file'],
      ['*usunęłam* aplikację', 'я удалила приложение', 'I’ve deleted the app'],
      ['kto to *usunął*?', 'кто это удалил?', 'who deleted this?'],
      ['nie *usuwaj* tego', 'не удаляй это', 'don’t delete this'],
    ],
    [
      [
        'Dzejson *usunął* byłą dziewczynę ze znajomych, ale jej kota zostawił.',
        'Джейсон удалил бывшую девушку из друзей, а её кота оставил.',
        'Dzejson removed his ex-girlfriend from his friends but kept her cat.',
      ],
      [
        'Telefon radzi mi *usunąć* coś z pamięci, więc zaczęłam od numeru szefa.',
        'Телефон советует удалить что-нибудь из памяти, и я начала с номера начальника.',
        'My phone advises me to delete something from its memory, so I started with my boss’s number.',
      ],
      [
        'Sprzedawca obiecał, że ten płyn *usunie* każdą plamę. Usunął też obrus.',
        'Продавец обещал, что это средство удалит любое пятно. Скатерть оно тоже удалило.',
        'The shop assistant promised that this liquid would remove any stain. It removed the tablecloth too.',
      ],
    ],
    [
      ['*usunąć* konto', 'удалить аккаунт', 'to delete an account'],
      ['*usunąć* usterkę', 'устранить неисправность', 'to fix a fault'],
      ['*usunąć* ząb', 'удалить зуб', 'to take a tooth out'],
    ],
    [
      'Udało się – это не «удалилось», а «получилось». Про файлы в разговоре говорят ещё skasować.',
      'For files people also say skasować. Throwing a real thing into the bin is wyrzucić, not usunąć.',
    ]
  ),
  wyłączyć: page(
    [
      'Sprawić, żeby urządzenie przestało działać. Dla telefonu to prawie urlop.',
      'Сделать так, чтобы прибор перестал работать. Для телефона это почти отпуск.',
      'To make a device stop working. For a phone it’s almost a holiday.',
    ],
    [
      ['*wyłącz* komputer', 'выключи компьютер', 'turn off the computer'],
      ['*wyłączyłaś* żelazko?', 'утюг выключен?', 'did you turn off the iron?'],
      ['*wyłączam* telefon na noc', 'выключаю телефон на ночь', 'I turn my phone off at night'],
      [
        'nie *wyłączaj*, słucham tego',
        'не выключай, я это слушаю',
        'don’t turn it off, I’m listening',
      ],
      ['*wyłączyli* nam prąd', 'нам отключили свет', 'our power has been cut off'],
    ],
    [
      [
        'Wróciłam z przystanku, żeby sprawdzić, czy *wyłączyłam* żelazko. Nie mam żelazka.',
        'Я вернулась с остановки проверить, выключен ли утюг. У меня нет утюга.',
        'I came back from the bus stop to check whether I’d turned off the iron. I don’t have an iron.',
      ],
      [
        'Zamiast *wyłączyć* budzik, profesor przeprosił go i spał dalej.',
        'Вместо того чтобы выключить будильник, профессор извинился перед ним и спал дальше.',
        'Instead of turning off the alarm clock, the professor apologised to it and went on sleeping.',
      ],
      [
        'Dostawca *wyłączył* nam internet na dobę i cała rodzina poznała się na nowo.',
        'Провайдер на сутки отключил нам интернет, и вся семья познакомилась заново.',
        'The provider cut off our internet for a day, and the whole family got to know each other again.',
      ],
    ],
    [
      ['*wyłączyć* światło', 'выключить свет', 'to turn off the light'],
      ['*wyłączyć* dźwięk', 'выключить звук', 'to mute the sound'],
    ],
    [
      'Разница в одной букве: włączyć – включить, wyłączyć – выключить. Про свет говорят ещё zgasić światło.',
      'One letter makes all the difference: włączyć is to turn on, wyłączyć to turn off. With a light it’s also zgasić.',
    ]
  ),
  nagrać: page(
    [
      'Zachować głos albo obraz na później. Własny głos zawsze brzmi wtedy jak cudzy.',
      'Сохранить голос или видео на потом. Собственный голос при этом всегда звучит как чужой.',
      'To save a voice or a video for later. Your own voice always sounds like a stranger’s.',
    ],
    [
      ['*nagrać* film telefonem', 'снять видео на телефон', 'to film something on your phone'],
      ['*nagram* ci wiadomość', 'запишу тебе голосовое', 'I’ll record you a voice message'],
      ['*nagrałam* całą próbę', 'я записала всю репетицию', 'I’ve recorded the whole rehearsal'],
      ['czy to się *nagrywa*?', 'это записывается?', 'is this recording?'],
      ['proszę mnie nie *nagrywać*', 'пожалуйста, не снимайте меня', 'please don’t film me'],
    ],
    [
      [
        'Dzejson *nagrał*, jak pan Rudek chrapie, i sprzedaje to jako szum morza.',
        'Джейсон записал, как храпит Рудек, и продаёт это как шум моря.',
        'Dzejson recorded Rudek snoring and is selling it as the sound of the sea.',
      ],
      [
        'Bank *nagrywa* wszystkie rozmowy, nawet to, co mówię, kiedy czekam na konsultanta.',
        'Банк записывает все разговоры, даже то, что я говорю, пока жду оператора.',
        'The bank records all calls, even what I say while waiting for an adviser.',
      ],
      [
        'Chciałam *nagrać* zachód słońca, a mam dziesięć minut własnego palca.',
        'Я хотела снять закат, а получилось десять минут собственного пальца.',
        'I wanted to film the sunset, and I’ve got ten minutes of my own finger.',
      ],
    ],
    [
      ['*nagrać* płytę', 'записать альбом', 'to record an album'],
      ['*nagrać* filmik', 'снять ролик', 'to shoot a short video'],
      [
        '*nagrać* się na pocztę głosową',
        'оставить сообщение на автоответчике',
        'to leave a voicemail',
      ],
    ],
    [
      'Записать на бумаге – zapisać: zapisz mój numer. Nagrać – только про звук и видео.',
      'To write something down is zapisać. Nagrać is only for sound and video: nagrać rozmowę, but zapisać numer.',
    ]
  ),
  kliknąć: page(
    [
      'Nacisnąć przycisk myszy albo dotknąć linku palcem. Najpierw klikamy, potem czytamy.',
      'Нажать кнопку мыши или ткнуть пальцем в ссылку. Сначала кликаем, потом читаем.',
      'To press a mouse button or tap a link. First we click, then we read.',
    ],
    [
      ['*kliknij* tutaj', 'нажми сюда', 'click here'],
      ['*kliknąć* prawym przyciskiem', 'кликнуть правой кнопкой', 'to right-click'],
      ['*kliknęłam* dwa razy', 'я кликнула дважды', 'I clicked twice'],
      ['nie *klikaj* w reklamy', 'не кликай на рекламу', 'don’t click on the ads'],
      ['jak *klikniesz*, to się otworzy', 'кликнешь – откроется', 'click and it’ll open'],
    ],
    [
      [
        'Profesor *kliknął* „akceptuję” i dopiero wtedy założył okulary.',
        'Профессор нажал «принимаю» и только потом надел очки.',
        'The professor clicked “I agree” and only then put on his glasses.',
      ],
      [
        'Dziecko sąsiadów *kliknęło* „kup teraz” i jutro przyjeżdża do nas koparka.',
        'Ребёнок соседей нажал «купить сейчас», и завтра к нам приедет экскаватор.',
        'The neighbours’ child clicked “buy now”, and tomorrow an excavator is arriving.',
      ],
      [
        'Zawsze kiedy chcę *kliknąć* „anuluj”, strona podsuwa mi przycisk „zapłać”.',
        'Каждый раз, когда я хочу нажать «отменить», сайт подсовывает мне кнопку «оплатить».',
        'Whenever I want to click “cancel”, the site slips me a “pay” button instead.',
      ],
    ],
    [
      ['*kliknąć* w link', 'перейти по ссылке', 'to click on a link'],
      ['*kliknąć* „wyślij”', 'нажать «отправить»', 'to click “send”'],
    ],
    [
      'Можно kliknąć link, w link и na link. А кнопку лифта или звонка нажимают: nacisnąć.',
      'You can kliknąć a link, w link or na link. But a button in a lift you press: nacisnąć.',
    ]
  ),
  udostępnić: page(
    [
      'Dać innym dostęp do pliku albo pokazać coś w internecie.',
      'Открыть другим доступ к файлу или показать что-то у себя в соцсетях.',
      'To give others access to a file, or to post something online for them to see.',
    ],
    [
      ['*udostępnij* mi ten plik', 'открой мне доступ к этому файлу', 'share this file with me'],
      ['*udostępniłam* zdjęcia', 'я выложила фотографии', 'I’ve shared the photos'],
      [
        'nie *udostępniaj* nikomu hasła',
        'никому не сообщай пароль',
        'don’t share your password with anybody',
      ],
      ['*udostępnię* ekran', 'я включу демонстрацию экрана', 'I’ll share my screen'],
      ['kto to *udostępnił*?', 'кто этим поделился?', 'who shared this?'],
    ],
    [
      [
        'Ciocia *udostępnia* wszystko: horoskopy, przepisy i moje zdjęcia z podstawówki.',
        'Тётя делится в сети всем подряд: гороскопами, рецептами и моими школьными фотографиями.',
        'My aunt shares everything: horoscopes, recipes and my photos from primary school.',
      ],
      [
        'Profesor *udostępnił* studentom notatki, ale zapomniał podać, z jakiego przedmiotu.',
        'Профессор открыл студентам свои конспекты, но забыл сказать, по какому предмету.',
        'The professor shared his notes with the students but forgot to say for which subject.',
      ],
      [
        'Właściciel hotelu *udostępnił* nam saunę, grilla i swojego bardzo rozmownego wujka.',
        'Хозяин гостиницы предоставил нам сауну, гриль и своего очень разговорчивого дядю.',
        'The hotel owner let us use the sauna, the barbecue and his very talkative uncle.',
      ],
    ],
    [
      ['*udostępnić* link', 'поделиться ссылкой', 'to share a link'],
      ['*udostępnić* lokalizację', 'поделиться геолокацией', 'to share one’s location'],
    ],
    [
      'Делятся чем, а udostępnić – co: udostępnić zdjęcie, link. Пирогом делятся иначе: podzielić się ciastem.',
      'The person takes the dative: udostępnić koledze plik. A cake is shared another way: podzielić się ciastem.',
    ]
  ),
};
