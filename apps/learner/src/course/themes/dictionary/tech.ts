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
  strona: page(
    [
      'Jeden bok kartki w książce albo miejsce w internecie pod własnym adresem.',
      'Одна сторона листа или целый сайт со своим адресом.',
      'One side of a sheet of paper, or a whole website with its own address.',
    ],
    [
      ['*strona* internetowa', 'сайт', 'a website'],
      ['na pierwszej *stronie*', 'на первой странице', 'on the first page'],
      [
        'ta książka ma trzysta *stron*',
        'в этой книге триста страниц',
        'this book has three hundred pages',
      ],
      ['otworzyć *stronę* banku', 'открыть сайт банка', 'to open the bank’s website'],
      [
        'między *stronami* leży zakładka',
        'между страницами лежит закладка',
        'there’s a bookmark between the pages',
      ],
    ],
    [
      [
        'Sprawdź godziny otwarcia na *stronie* biblioteki, zanim wyjdziesz.',
        'Перед выходом проверь часы работы на сайте библиотеки.',
        'Check the opening hours on the library’s website before you set off.',
      ],
      [
        'Profesor od tygodnia czyta tę samą *stronę*, bo zakładka wciąż mu wypada.',
        'Профессор уже неделю читает одну и ту же страницу, потому что закладка всё время выпадает.',
        'The professor has been reading the same page for a week because the bookmark keeps falling out.',
      ],
      [
        'Ta *strona* ładuje się tak długo, że już nie pamiętam, czego na niej szukałam.',
        'Этот сайт грузится так долго, что я уже не помню, что там искала.',
        'This site takes so long to load that I’ve forgotten what I was looking for.',
      ],
    ],
    [
      ['odwiedzić *stronę*', 'зайти на сайт', 'to visit a website'],
      ['przewrócić *stronę*', 'перевернуть страницу', 'to turn the page'],
    ],
    [
      'Strona – это и страница, и сайт, и сторона. «На сайте» – na stronie, а «с одной стороны» – z jednej strony.',
      'Strona means a page, a website and also a side: z jednej strony means “on the one hand”.',
    ]
  ),
  wyszukiwarka: page(
    [
      'Strona, która znajduje w internecie to, co wpiszesz.',
      'Сайт, который находит в интернете всё, что ни напишешь, и ещё немного лишнего.',
      'A site that finds whatever you type, plus a lot you didn’t ask for.',
    ],
    [
      ['popularna *wyszukiwarka*', 'популярный поисковик', 'a popular search engine'],
      ['wpisz to w *wyszukiwarce*', 'введи это в поисковике', 'type it into the search engine'],
      ['wyniki z *wyszukiwarki*', 'результаты из поисковика', 'results from a search engine'],
      ['zmienić *wyszukiwarkę*', 'сменить поисковик', 'to change your search engine'],
      [
        'nie korzystam z tej *wyszukiwarki*',
        'я не пользуюсь этим поисковиком',
        'I don’t use that search engine',
      ],
    ],
    [
      [
        'Na hasło „buty zimowe” *wyszukiwarka* sklepu pokazuje mi sandały.',
        'На запрос «зимние ботинки» поиск в интернет-магазине показывает мне сандалии.',
        'I type in “winter boots” and the shop’s search engine shows me sandals.',
      ],
      [
        'Ustaw w telefonie *wyszukiwarkę*, którą najbardziej lubisz.',
        'Выбери в телефоне тот поисковик, который тебе больше нравится.',
        'Set your phone to use the search engine you like best.',
      ],
      [
        'Teodor pyta *wyszukiwarkę* nawet o to, jak się gotuje wodę, żeby mieć źródło.',
        'Теодор спрашивает поисковик даже о том, как вскипятить воду, чтобы иметь источник.',
        'Teodor asks the search engine even how to boil water, so as to have a source.',
      ],
    ],
    [
      ['*wyszukiwarka* połączeń', 'поиск рейсов и маршрутов', 'a journey planner'],
      ['wpisać w *wyszukiwarkę*', 'вбить в поисковик', 'to type into a search engine'],
    ]
  ),
  przeglądarka: page(
    [
      'Program, w którym oglądasz strony internetowe.',
      'Программа, в которой открывают сайты. Без неё интернет есть, а посмотреть не на что.',
      'The program you open websites in. Without it the internet is there, but you can’t see it.',
    ],
    [
      ['nowa *przeglądarka*', 'новый браузер', 'a new browser'],
      [
        'otwórz to w innej *przeglądarce*',
        'открой это в другом браузере',
        'open it in another browser',
      ],
      ['zainstalować *przeglądarkę*', 'установить браузер', 'to install a browser'],
      ['historia *przeglądarki*', 'история браузера', 'the browser history'],
      [
        'zakładki w obu *przeglądarkach*',
        'закладки в обоих браузерах',
        'bookmarks in both browsers',
      ],
    ],
    [
      [
        'Jeśli przelew nie przechodzi, spróbuj w innej *przeglądarce*.',
        'Если перевод не проходит, попробуй в другом браузере.',
        'If the transfer won’t go through, try another browser.',
      ],
      [
        'Dzejson zamknął *przeglądarkę* i razem z nią trzydzieści otwartych fryzur.',
        'Джейсон закрыл браузер, а вместе с ним тридцать открытых причёсок.',
        'Dzejson closed the browser and thirty open hairstyles went with it.',
      ],
      [
        'Moja *przeglądarka* pamięta wszystkie hasła, a ja żadnego.',
        'Мой браузер помнит все пароли, а я ни одного.',
        'My browser remembers all my passwords, and I remember none.',
      ],
    ],
    [
      ['karta w *przeglądarce*', 'вкладка в браузере', 'a browser tab'],
      [
        'wyczyścić historię *przeglądarki*',
        'очистить историю браузера',
        'to clear the browser history',
      ],
    ]
  ),
  wyszukać: page(
    [
      'Znaleźć coś wśród wielu rzeczy, najczęściej w internecie.',
      'Отыскать нужное среди множества всего, чаще всего в интернете.',
      'To dig out the thing you need from a lot of others, usually online.',
    ],
    [
      ['*wyszukaj* to w internecie', 'найди это в интернете', 'look it up online'],
      ['*wyszukałem* tani lot', 'я нашёл дешёвый рейс', 'I’ve found a cheap flight'],
      [
        '*wyszukuję* przepisy po składnikach',
        'ищу рецепты по продуктам',
        'I search for recipes by ingredient',
      ],
      ['zaraz ci to *wyszukam*', 'сейчас я тебе это найду', 'I’ll look it up for you in a second'],
      ['łatwo to *wyszukać*', 'это легко найти', 'it’s easy to look up'],
    ],
    [
      [
        '*Wyszukaj* najbliższą aptekę, a ja poszukam portfela.',
        'Найди ближайшую аптеку, а я пока поищу кошелёк.',
        'Look up the nearest chemist while I look for my wallet.',
      ],
      [
        'Bociana *wyszukuje* w internecie recenzje swoich koncertów, ale czyta tylko te dobre.',
        'Бочана отыскивает в интернете рецензии на свои концерты, но читает только хорошие.',
        'Bociana looks up reviews of her concerts online, but only reads the good ones.',
      ],
      [
        'W archiwum można *wyszukać* stare numery gazety po dacie.',
        'В архиве можно найти старые номера газеты по дате.',
        'In the archive you can search old issues of the paper by date.',
      ],
    ],
    [
      ['*wyszukać* w internecie', 'найти в интернете', 'to look up online'],
      ['*wyszukać* połączenie', 'найти подходящий рейс', 'to find a connection'],
    ],
    [
      'Szukać берёт родительный (szukam numeru), а wyszukać – винительный (wyszukam numer).',
      'Szukać takes the genitive (szukam numeru), wyszukać takes the accusative (wyszukam numer).',
    ]
  ),
  skopiować: page(
    [
      'Zrobić drugi taki sam tekst, plik albo dokument.',
      'Сделать ещё один точно такой же текст, файл или документ.',
      'To make a second, identical text, file or document.',
    ],
    [
      ['*skopiuj* ten link', 'скопируй эту ссылку', 'copy this link'],
      [
        '*skopiowałam* zdjęcia na dysk',
        'я скопировала фотографии на диск',
        'I’ve copied the photos to a drive',
      ],
      ['*kopiuję* plik za plikiem', 'копирую файл за файлом', 'I’m copying file after file'],
      ['zaraz ci to *skopiuję*', 'сейчас я тебе это скопирую', 'I’ll copy it for you in a second'],
      ['nie da się tego *skopiować*', 'это не копируется', 'you can’t copy this'],
    ],
    [
      [
        '*Skopiuj* numer zamówienia, zanim zamkniesz stronę.',
        'Скопируй номер заказа, прежде чем закрыть страницу.',
        'Copy the order number before you close the page.',
      ],
      [
        'Komputer *kopiował* zdjęcia z wakacji całą noc, a rano wyłączyli prąd.',
        'Компьютер всю ночь копировал фотографии из отпуска, а утром отключили свет.',
        'The computer spent all night copying the holiday photos, and in the morning the power was cut.',
      ],
      [
        'Profesor *skopiował* cały plik pięć razy i teraz nie wie, który jest prawdziwy.',
        'Профессор пять раз скопировал весь файл и теперь не знает, какой из них настоящий.',
        'The professor copied the whole file five times and now can’t tell which one is real.',
      ],
    ],
    [
      ['*skopiować* na dysk', 'скопировать на диск', 'to copy to a drive'],
      ['*kopiować* i wklejać', 'копировать и вставлять', 'to copy and paste'],
    ]
  ),
  wkleić: page(
    [
      'Umieścić w tekście to, co przed chwilą skopiowano. Można też dosłownie: klejem do zeszytu.',
      'Вставить то, что скопировано. А можно и буквально: вклеить в тетрадь.',
      'To put in what you’ve just copied. Also literally: to glue into a notebook.',
    ],
    [
      ['*wklej* link tutaj', 'вставь ссылку сюда', 'paste the link here'],
      ['*wkleiłem* nie to, co trzeba', 'я вставил не то', 'I pasted the wrong thing'],
      [
        '*wklejam* adres w wiadomości',
        'вставляю адрес в сообщение',
        'I’m pasting the address into the message',
      ],
      ['jak to *wkleić*', 'как это вставить', 'how to paste this'],
      ['potem *wkleisz* zdjęcie', 'потом вставишь фотографию', 'then you’ll paste the photo in'],
    ],
    [
      [
        '*Wklej* tutaj kod z wiadomości i kliknij „dalej”.',
        'Вставь сюда код из сообщения и нажми «дальше».',
        'Paste the code from the message here and click “next”.',
      ],
      [
        'Babcia *wkleja* do albumu bilety z każdej wycieczki.',
        'Бабушка вклеивает в альбом билеты из каждой поездки.',
        'Granny sticks the tickets from every trip into an album.',
      ],
      [
        'Karolina *wkleiła* do grupy całego mejla, razem z tym, co myśli o szefie.',
        'Каролина вставила в группу всё письмо, вместе с тем, что она думает о начальнике.',
        'Karolina pasted the whole email into the group, including what she thinks of her boss.',
      ],
    ],
    [
      ['*wkleić* link', 'вставить ссылку', 'to paste a link'],
      [
        '*wkleić* zdjęcie do dokumentu',
        'вставить фото в документ',
        'to paste a picture into a document',
      ],
    ]
  ),
  wydrukować: page(
    [
      'Przenieść tekst albo zdjęcie z komputera na papier.',
      'Перенести текст или картинку из компьютера на бумагу.',
      'To get a text or a picture out of the computer and onto paper.',
    ],
    [
      ['*wydrukuj* to, proszę', 'распечатай это, пожалуйста', 'print this, please'],
      ['*wydrukowałam* dwie kopie', 'я распечатала два экземпляра', 'I’ve printed two copies'],
      ['*drukuję* od rana', 'я печатаю с самого утра', 'I’ve been printing since morning'],
      [
        'czy mogę tu coś *wydrukować*?',
        'можно здесь кое-что распечатать?',
        'can I print something here?',
      ],
      [
        'ile stron *wydrukujemy*?',
        'сколько страниц распечатаем?',
        'how many pages shall we print?',
      ],
    ],
    [
      [
        'Czy może mi pani *wydrukować* to potwierdzenie przelewu?',
        'Вы не могли бы распечатать мне это подтверждение перевода?',
        'Could you print this transfer confirmation for me, please?',
      ],
      [
        'Drukarka *drukuje* tylko wtedy, kiedy nikt się nie spieszy.',
        'Принтер печатает только тогда, когда никто не торопится.',
        'The printer only prints when nobody is in a hurry.',
      ],
      [
        'Bociana *wydrukowała* nuty tak drobno, że śpiewa teraz z lupą.',
        'Бочана распечатала ноты так мелко, что теперь поёт с лупой.',
        'Bociana printed the music so small that she now sings with a magnifying glass.',
      ],
    ],
    [
      ['*wydrukować* w kolorze', 'распечатать в цвете', 'to print in colour'],
      ['*drukować* po obu stronach', 'печатать с двух сторон', 'to print double-sided'],
    ]
  ),
  wysłać: page(
    [
      'Sprawić, żeby list, paczka albo wiadomość dotarły do kogoś.',
      'Сделать так, чтобы письмо, посылка или сообщение добрались до адресата.',
      'To get a letter, a parcel or a message on its way to somebody.',
    ],
    [
      ['*wyślij* mi zdjęcie', 'пришли мне фото', 'send me the photo'],
      [
        '*wysłałem* paczkę w poniedziałek',
        'я отправил посылку в понедельник',
        'I sent the parcel on Monday',
      ],
      ['jutro ci to *wyślę*', 'завтра я тебе это пришлю', 'I’ll send it to you tomorrow'],
      [
        '*wysyłam* wniosek przez internet',
        'отправляю заявление через интернет',
        'I’m sending the application online',
      ],
      ['można to *wysłać* pocztą', 'это можно отправить почтой', 'you can send it by post'],
    ],
    [
      [
        '*Wyślę* ci lokalizację, jak tylko znajdę miejsce do zaparkowania.',
        'Пришлю тебе геолокацию, как только найду, где припарковаться.',
        'I’ll send you my location as soon as I’ve found somewhere to park.',
      ],
      [
        'Teodor *wysyła* kartki z urlopu jeszcze przed wyjazdem, żeby zdążyły dojść.',
        'Теодор отправляет открытки из отпуска ещё до отъезда, чтобы они успели дойти.',
        'Teodor sends his holiday postcards before he leaves, so that they arrive in time.',
      ],
      [
        'Proszę *wysłać* skan dowodu i zaświadczenie z pracy.',
        'Пришлите, пожалуйста, скан удостоверения и справку с работы.',
        'Please send a scan of your ID and a certificate from your employer.',
      ],
    ],
    [
      ['*wysłać* przelew', 'отправить перевод', 'to send a transfer'],
      ['*wysłać* SMS-a', 'отправить эсэмэску', 'to send a text'],
    ],
    [
      'Человеку – дательный: wyślę ci, wyślę mamie. В учреждение – do и родительный: wyślę do urzędu.',
      'A person takes the dative: wyślę ci. An office takes do and the genitive: wyślę do urzędu.',
    ]
  ),
  odpisać: page(
    [
      'Odpowiedzieć na list albo wiadomość, pisząc.',
      'Ответить на письмо или сообщение, тоже письменно.',
      'To answer a letter or a message in writing.',
    ],
    [
      [
        '*odpisz* mi w wolnej chwili',
        'ответь мне, когда будет минутка',
        'write back when you have a moment',
      ],
      ['nikt mi nie *odpisał*', 'мне никто не ответил', 'nobody wrote back to me'],
      ['*odpiszę* po pracy', 'отвечу после работы', 'I’ll reply after work'],
      ['zawsze *odpisuję* od razu', 'я всегда отвечаю сразу', 'I always reply straight away'],
      [
        'nie wiem, co jej *odpisać*',
        'не знаю, что ей ответить',
        'I don’t know what to write back to her',
      ],
    ],
    [
      [
        'Przepraszam, że nie *odpisałam*, telefon leżał w drugim pokoju.',
        'Извини, что не ответила: телефон лежал в другой комнате.',
        'Sorry I didn’t reply, my phone was in the other room.',
      ],
      [
        'Urząd *odpisał* po dwóch miesiącach, że potrzebuje dwóch tygodni.',
        'Учреждение ответило через два месяца, что ему нужно две недели.',
        'The office wrote back after two months to say it needed two weeks.',
      ],
      [
        'Jeśli profesor *odpisze* tego samego dnia, to znaczy, że pomylił adresata.',
        'Если профессор ответит в тот же день, значит, он перепутал адресата.',
        'If the professor replies the same day, it means he’s got the wrong person.',
      ],
    ],
    [
      ['*odpisać* na wiadomość', 'ответить на сообщение', 'to reply to a message'],
      ['*odpisać* od razu', 'ответить сразу', 'to reply right away'],
    ],
    [
      'Odpisać komuś – ответить письменно, а odpisać od kogoś – списать у соседа по парте.',
      'Odpisać komuś is to write back; odpisać od kogoś is to copy somebody’s work.',
    ]
  ),
  oddzwonić: page(
    [
      'Zadzwonić do kogoś, kto wcześniej dzwonił do ciebie.',
      'Позвонить тому, кто до этого звонил тебе.',
      'To phone somebody who phoned you first.',
    ],
    [
      ['*oddzwonię* za chwilę', 'я скоро перезвоню', 'I’ll call you back shortly'],
      ['*oddzwoń*, jak będziesz mógł', 'перезвони, когда сможешь', 'call back when you can'],
      ['nikt nie *oddzwonił*', 'никто не перезвонил', 'nobody called back'],
      ['czy mogę do pani *oddzwonić*?', 'можно я вам перезвоню?', 'may I call you back?'],
      ['rzadko *oddzwaniam*', 'я редко перезваниваю', 'I seldom return calls'],
    ],
    [
      [
        'Widziałam nieodebrane połączenie, więc *oddzwaniam*.',
        'Я увидела пропущенный звонок, вот и перезваниваю.',
        'I saw a missed call, so I’m ringing back.',
      ],
      [
        'Recepcja obiecała, że *oddzwoni*, kiedy zwolni się termin.',
        'В регистратуре пообещали перезвонить, когда освободится время.',
        'The front desk promised to call back when a slot comes free.',
      ],
      [
        'Dzejson nie *oddzwonił*, bo obie ręce miał w farbie do włosów.',
        'Джейсон не перезвонил, потому что обе руки у него были в краске для волос.',
        'Dzejson didn’t call back because both his hands were covered in hair dye.',
      ],
    ],
    [
      ['*oddzwonić* do klienta', 'перезвонить клиенту', 'to call a customer back'],
      ['proszę *oddzwonić*', 'перезвоните, пожалуйста', 'please call back'],
    ],
    [
      'Перезвонить кому – oddzwonić do и родительный: oddzwonię do pani. А przedzwonić – это просто «позвонить, звякнуть».',
      'To call somebody back is oddzwonić do with the genitive: oddzwonię do pani.',
    ]
  ),
  aktualizacja: page(
    [
      'Nowsza wersja programu, która coś poprawia, a coś przy okazji przestawia.',
      'Новая версия программы: что-то чинит, а что-то заодно переставляет.',
      'A newer version of a program: it fixes some things and moves others around.',
    ],
    [
      ['jest nowa *aktualizacja*', 'вышло новое обновление', 'there’s a new update'],
      ['zainstalować *aktualizację*', 'установить обновление', 'to install an update'],
      ['po *aktualizacji*', 'после обновления', 'after the update'],
      ['częste *aktualizacje*', 'частые обновления', 'frequent updates'],
      ['telefon bez *aktualizacji*', 'телефон без обновлений', 'a phone without updates'],
    ],
    [
      [
        'Zrób *aktualizację* wieczorem, kiedy nie potrzebujesz komputera.',
        'Запусти обновление вечером, когда компьютер не нужен.',
        'Run the update in the evening, when you don’t need the computer.',
      ],
      [
        '*Aktualizacja* miała trwać pięć minut, więc zdążyłam ugotować zupę.',
        'Обновление должно было занять пять минут, так что я успела сварить суп.',
        'The update was supposed to take five minutes, so I had time to make soup.',
      ],
      [
        'Bez *aktualizacji* ta aplikacja już się nie uruchomi.',
        'Без обновления это приложение больше не запустится.',
        'Without the update this app won’t start any more.',
      ],
    ],
    [
      ['*aktualizacja* systemu', 'обновление системы', 'a system update'],
      ['pobrać *aktualizację*', 'скачать обновление', 'to download an update'],
    ]
  ),
  'zawiesić się': page(
    [
      'Przestać reagować: program stoi i nic nie robi, choć klikasz.',
      'Перестать отзываться: жмёшь, а программе всё равно.',
      'To stop responding: you click, and the program just sits there.',
    ],
    [
      ['telefon *się zawiesił*', 'телефон завис', 'the phone has frozen'],
      [
        'aplikacja ciągle *się zawiesza*',
        'приложение всё время зависает',
        'the app keeps freezing',
      ],
      [
        'jeśli *się zawiesi*, uruchom go ponownie',
        'если зависнет, перезагрузи',
        'if it freezes, restart it',
      ],
      ['komputery *się zawieszają*', 'компьютеры зависают', 'computers freeze'],
      [
        'nie chcę, żeby znów *się zawiesił*',
        'не хочу, чтобы он опять завис',
        'I don’t want it freezing again',
      ],
    ],
    [
      [
        'Jeśli program *się zawiesił*, wyłącz go i włącz jeszcze raz.',
        'Если программа зависла, выключи её и включи снова.',
        'If the program has frozen, close it and open it again.',
      ],
      [
        'Terminal w sklepie *zawiesza się* zawsze przy mojej karcie.',
        'Терминал в магазине всегда зависает именно на моей карте.',
        'The card reader in the shop always freezes on my card.',
      ],
      [
        'Profesor zapytany o godzinę *zawiesza się* na chwilę, a potem mówi o średniowieczu.',
        'Если спросить у профессора, который час, он на миг зависает, а потом говорит о Средневековье.',
        'Ask the professor the time and he freezes for a moment, then talks about the Middle Ages.',
      ],
    ],
    [
      ['program *się zawiesza*', 'программа зависает', 'the program keeps freezing'],
      ['*zawiesić się* na amen', 'зависнуть намертво', 'to freeze for good'],
    ],
    [
      'Зависнуть – только с się. Без się zawiesić – это повесить или приостановить.',
      'With się it means to freeze; without się, zawiesić means to hang something up or to suspend it.',
    ]
  ),
  połączenie: page(
    [
      'Rozmowa przez telefon, kontakt z internetem albo pociąg z miasta do miasta.',
      'Телефонный звонок, связь с интернетом или рейс из города в город.',
      'A phone call, a link to the internet, or a train or bus route between two towns.',
    ],
    [
      ['nieodebrane *połączenie*', 'пропущенный звонок', 'a missed call'],
      ['brak *połączenia* z internetem', 'нет соединения с интернетом', 'no internet connection'],
      ['trzy *połączenia* dziennie', 'три рейса в день', 'three services a day'],
      [
        'coś jest nie tak z *połączeniem*',
        'что-то не так со связью',
        'something’s wrong with the connection',
      ],
      ['nie ma bezpośrednich *połączeń*', 'прямых рейсов нет', 'there are no direct services'],
    ],
    [
      [
        'Nasza wieś ma tylko jedno *połączenie* z miastem, i to o świcie.',
        'Из нашей деревни в город всего один рейс, и тот на рассвете.',
        'Our village has just one service into town, and that’s at dawn.',
      ],
      [
        '*Połączenie* zerwało się akurat w połowie plotki.',
        'Связь оборвалась как раз на середине сплетни.',
        'The call cut out right in the middle of the gossip.',
      ],
      [
        'Sprawdź *połączenie* z internetem i spróbuj jeszcze raz.',
        'Проверь подключение к интернету и попробуй ещё раз.',
        'Check your internet connection and try again.',
      ],
    ],
    [
      ['odrzucić *połączenie*', 'отклонить вызов', 'to decline a call'],
      ['*połączenie* kolejowe', 'железнодорожное сообщение', 'a rail connection'],
    ]
  ),
  urządzenie: page(
    [
      'Rzecz z przyciskami albo silnikiem, która coś za ciebie robi.',
      'Вещь с кнопками или моторчиком, которая что-то делает за тебя.',
      'A thing with buttons or a motor that does a job for you.',
    ],
    [
      ['nowe *urządzenie*', 'новое устройство', 'a new device'],
      [
        'instrukcja obsługi *urządzenia*',
        'инструкция к прибору',
        'the instructions for the device',
      ],
      ['połączyć się z *urządzeniem*', 'подключиться к устройству', 'to connect to a device'],
      ['wyłącz wszystkie *urządzenia*', 'выключи все приборы', 'switch off all the devices'],
      [
        'za dużo *urządzeń* w sieci',
        'слишком много устройств в сети',
        'too many devices on the network',
      ],
    ],
    [
      [
        'Na to konto można zalogować się tylko na dwóch *urządzeniach*.',
        'В этот аккаунт можно войти только с двух устройств.',
        'You can only be logged in to this account on two devices.',
      ],
      [
        'Po burzy żadne *urządzenie* w kuchni nie chciało się włączyć.',
        'После грозы ни один прибор на кухне не хотел включаться.',
        'After the storm not one appliance in the kitchen would switch on.',
      ],
      [
        'Teodor ma w szufladzie *urządzenie*, które przypomina mu, gdzie ma inne urządzenia.',
        'У Теодора в ящике лежит прибор, который напоминает ему, где другие приборы.',
        'Teodor has a device in a drawer that reminds him where his other devices are.',
      ],
    ],
    [
      ['włączyć *urządzenie*', 'включить устройство', 'to switch a device on'],
      ['*urządzenie* mobilne', 'мобильное устройство', 'a mobile device'],
    ]
  ),
  sprzęt: page(
    [
      'Wszystkie urządzenia i narzędzia potrzebne do jakiejś pracy, razem.',
      'Всё, чем пользуются для какого-то дела, одним словом.',
      'All the machines and tools a job needs, in one word.',
    ],
    [
      ['drogi *sprzęt*', 'дорогая техника', 'expensive equipment'],
      ['wypożyczalnia *sprzętu*', 'прокат оборудования', 'equipment hire'],
      [
        'ze *sprzętem* wartym fortunę',
        'с техникой, которая стоит целое состояние',
        'with kit worth a fortune',
      ],
      ['znać się na *sprzęcie*', 'разбираться в технике', 'to know your way around the kit'],
      ['cały *sprzęt* jest w bagażniku', 'вся техника в багажнике', 'all the kit is in the boot'],
    ],
    [
      [
        'Na basenie możesz wypożyczyć cały *sprzęt* za kaucją.',
        'В бассейне можно взять всё снаряжение напрокат под залог.',
        'At the pool you can hire all the gear for a deposit.',
      ],
      [
        'W sklepie ze *sprzętem* AGD pytali mnie o wymiary, a ja znam tylko kolor lodówki.',
        'В магазине бытовой техники меня спросили про размеры, а я знаю только цвет холодильника.',
        'At the appliance shop they asked for measurements, and all I know is the colour of the fridge.',
      ],
      [
        '*Sprzęt* jest, prąd jest, brakuje tylko kogoś, kto umie to włączyć.',
        'Техника есть, свет есть, не хватает только человека, который умеет это включить.',
        'We’ve got the kit and the power; all we need is somebody who can switch it on.',
      ],
    ],
    [
      ['*sprzęt* AGD', 'бытовая техника', 'household appliances'],
      ['*sprzęt* sportowy', 'спортивный инвентарь', 'sports equipment'],
    ],
    [
      '«Бытовая техника» – sprzęt AGD, а не technika: technika – это метод, приём или техника как наука.',
      'Sprzęt is usually singular and uncountable: dobry sprzęt, not one item of it.',
    ]
  ),
  sieć: page(
    [
      'Połączone komputery i telefony, a potocznie internet. Albo sklepy jednej firmy.',
      'Связанные друг с другом компьютеры и телефоны, в разговоре и сам интернет. Или магазины одной фирмы.',
      'Connected computers and phones, often the internet itself. Or a chain of shops.',
    ],
    [
      ['domowa *sieć*', 'домашняя сеть', 'a home network'],
      ['znalazłam to w *sieci*', 'я нашла это в интернете', 'I found it online'],
      ['hasło do *sieci*', 'пароль от сети', 'the network password'],
      ['połącz się z *siecią*', 'подключись к сети', 'connect to the network'],
      ['w wielu *sieciach* sklepów', 'во многих сетях магазинов', 'in many chains of shops'],
    ],
    [
      [
        'Jakie jest hasło do waszej *sieci*?',
        'Какой у вас пароль от вайфая?',
        'What’s your Wi-Fi password?',
      ],
      [
        'W górach nie było *sieci*, więc po raz pierwszy od roku porozmawialiśmy.',
        'В горах не было связи, и мы впервые за год поговорили.',
        'There was no signal in the mountains, so for the first time in a year we talked.',
      ],
      [
        'Pan Rudek szukał w *sieci* ciszy i spokoju, a dostał reklamę wiertarki.',
        'Рудек искал в сети тишину и покой, а получил рекламу дрели.',
        'Rudek searched the web for peace and quiet and got an advert for a drill.',
      ],
    ],
    [
      ['*sieć* Wi-Fi', 'сеть вайфай', 'a Wi-Fi network'],
      ['*sieć* sklepów', 'сеть магазинов', 'a chain of shops'],
    ]
  ),
  wtyczka: page(
    [
      'Końcówka kabla, którą wkłada się do gniazdka.',
      'То, чем заканчивается провод и что вставляют в розетку.',
      'The end of a cable that goes into the socket.',
    ],
    [
      ['płaska *wtyczka*', 'плоская вилка', 'a flat plug'],
      ['wyjmij *wtyczkę* z gniazdka', 'вынь вилку из розетки', 'pull the plug out'],
      ['kabel bez *wtyczki*', 'провод без вилки', 'a cable without a plug'],
      ['dwie *wtyczki*, jedno gniazdko', 'две вилки, одна розетка', 'two plugs, one socket'],
      ['kabel z brytyjską *wtyczką*', 'провод с британской вилкой', 'a cable with a British plug'],
    ],
    [
      [
        'Zanim zaczniesz czyścić toster, wyjmij *wtyczkę* z gniazdka.',
        'Прежде чем чистить тостер, вынь вилку из розетки.',
        'Pull the plug out before you start cleaning the toaster.',
      ],
      [
        'Za szafą żyje pięć *wtyczek* i nikt nie wie, od czego są.',
        'За шкафом живут пять вилок, и никто не знает, от чего они.',
        'Five plugs live behind the wardrobe, and nobody knows what they belong to.',
      ],
      [
        'Ta ładowarka ma inną *wtyczkę* i nie pasuje do mojego telefonu.',
        'У этой зарядки другой штекер, и к моему телефону она не подходит.',
        'This charger has a different plug and doesn’t fit my phone.',
      ],
    ],
    [
      ['włożyć *wtyczkę* do gniazdka', 'вставить вилку в розетку', 'to plug something in'],
      ['*wtyczka* do przeglądarki', 'плагин для браузера', 'a browser plug-in'],
    ],
    [
      'Вилка на проводе – wtyczka, а widelec – та, которой едят. Розетка в стене – gniazdko, не rozetka.',
      'The plug on a cable is wtyczka, the socket in the wall is gniazdko.',
    ]
  ),
  'rozładować się': page(
    [
      'Stracić cały prąd z baterii i zgasnąć.',
      'Израсходовать весь заряд и погаснуть.',
      'To use up all the power in the battery and go dark.',
    ],
    [
      ['laptop *się rozładował*', 'ноутбук разрядился', 'the laptop has run out of battery'],
      [
        'zaraz mi *się rozładuje* telefon',
        'у меня сейчас сядет телефон',
        'my phone’s about to die',
      ],
      [
        'słuchawki szybko *się rozładowują*',
        'наушники быстро садятся',
        'the headphones run down quickly',
      ],
      ['naładuj go, zanim *się rozładuje*', 'заряди его, пока не сел', 'charge it before it dies'],
      ['bateria *się rozładowała*', 'батарейка села', 'the battery’s flat'],
    ],
    [
      [
        'Jeśli nagle zniknę, to znaczy, że *rozładował mi się* telefon.',
        'Если я вдруг пропаду, значит, у меня сел телефон.',
        'If I suddenly vanish, it means my phone has died.',
      ],
      [
        'Hulajnoga *rozładowała się* przed samą górką i to Dzejson niósł ją, a nie ona jego.',
        'Самокат разрядился у самого подъёма, и дальше уже Джейсон нёс его, а не он вёз Джейсона.',
        'The scooter died at the foot of the hill, and Dzejson ended up giving it a ride.',
      ],
      [
        'Mój zegarek *rozładowuje się* co dwa dni.',
        'Мои часы садятся каждые два дня.',
        'My watch runs out every two days.',
      ],
    ],
    [
      ['bateria *się rozładowuje*', 'батарея разряжается', 'the battery is running down'],
      ['*rozładować się* do zera', 'разрядиться в ноль', 'to go completely flat'],
    ],
    [
      'Телефон «сел» – rozładował się или padł. Глагол usiadł тут не годится: сесть он не может.',
      'In speech a dead phone is often: padł mi telefon.',
    ]
  ),
  zablokować: page(
    [
      'Sprawić, że z czegoś nie można korzystać albo że nie da się przejść.',
      'Сделать так, чтобы чем-то было не воспользоваться или нигде не пройти.',
      'To make sure something can’t be used, or that nobody can get through.',
    ],
    [
      ['*zablokuj* ten numer', 'заблокируй этот номер', 'block this number'],
      ['*zablokowałam* kartę', 'я заблокировала карту', 'I’ve blocked my card'],
      ['ciężarówka *blokuje* wjazd', 'грузовик перекрывает въезд', 'a lorry is blocking the drive'],
      ['nie *blokuj* wyjazdu', 'не загораживай выезд', 'don’t block the way out'],
      ['jeśli mnie *zablokujesz*', 'если ты меня заблокируешь', 'if you block me'],
    ],
    [
      [
        'Jeśli ktoś obcy dzwoni pięć razy dziennie, *zablokuj* ten numer.',
        'Если незнакомец звонит пять раз в день, заблокируй этот номер.',
        'If a stranger rings you five times a day, block the number.',
      ],
      [
        'Czyjś rower *blokuje* drzwi do piwnicy.',
        'Чей-то велосипед загораживает дверь в подвал.',
        'Somebody’s bike is blocking the cellar door.',
      ],
      [
        'Pan Rudek *zablokował* wszystkie numery z reklamami, a przez pomyłkę także własną siostrę.',
        'Рудек заблокировал все рекламные номера, а по ошибке и собственную сестру.',
        'Rudek blocked all the cold callers and, by mistake, his own sister too.',
      ],
    ],
    [
      ['*zablokować* kartę', 'заблокировать карту', 'to block a card'],
      ['*blokować* przejście', 'загораживать проход', 'to block the way'],
    ]
  ),
  nadawca: page(
    [
      'Ten, kto wysłał list, paczkę albo mejla.',
      'Тот, кто отправил письмо, посылку или имейл.',
      'Whoever sent the letter, the parcel or the email.',
    ],
    [
      ['*nadawca* listu', 'отправитель письма', 'the sender of the letter'],
      ['adres *nadawcy*', 'адрес отправителя', 'the sender’s address'],
      ['porozmawiać z *nadawcą*', 'поговорить с отправителем', 'to talk to the sender'],
      ['znasz tego *nadawcę*?', 'ты знаешь этого отправителя?', 'do you know this sender?'],
      ['podejrzani *nadawcy*', 'подозрительные отправители', 'suspicious senders'],
    ],
    [
      [
        'Nie klikaj w linki, jeśli nie znasz *nadawcy*.',
        'Не переходи по ссылкам, если не знаешь отправителя.',
        'Don’t click on links if you don’t know the sender.',
      ],
      [
        '*Nadawcą* listu był urząd skarbowy, więc najpierw zrobiłam sobie kawę.',
        'Отправителем письма была налоговая, поэтому сначала я сделала себе кофе.',
        'The letter was from the tax office, so I made myself a coffee first.',
      ],
      [
        'Proszę wpisać imię, nazwisko i adres *nadawcy* w lewym górnym rogu.',
        'Напишите, пожалуйста, имя, фамилию и адрес отправителя в левом верхнем углу.',
        'Please write the sender’s full name and address in the top left corner.',
      ],
    ],
    [
      ['nieznany *nadawca*', 'неизвестный отправитель', 'an unknown sender'],
      ['zwrot do *nadawcy*', 'возврат отправителю', 'return to sender'],
    ],
    [
      'Слово мужского рода, хотя кончается на -a: ten nadawca, а склоняется в единственном числе как женское: znam nadawcę.',
      'It’s masculine despite the -a: ten nadawca, but znam nadawcę.',
    ]
  ),
  odbiorca: page(
    [
      'Ten, do kogo coś wysłano i kto ma to dostać.',
      'Тот, кому что-то отправили и кто должен это получить.',
      'The person something was sent to and who is meant to get it.',
    ],
    [
      ['*odbiorca* przelewu', 'получатель перевода', 'the payee'],
      ['wpisz *odbiorcę*', 'укажи получателя', 'enter the recipient'],
      [
        'skontaktować się z *odbiorcą*',
        'связаться с получателем',
        'to get in touch with the recipient',
      ],
      ['ukryci *odbiorcy*', 'скрытые получатели', 'hidden recipients'],
      [
        'list do wszystkich *odbiorców*',
        'письмо всем получателям',
        'a letter to all the recipients',
      ],
    ],
    [
      [
        'Przed przelewem sprawdź, czy nazwa *odbiorcy* się zgadza.',
        'Перед переводом проверь, правильно ли указан получатель.',
        'Before you send the money, check that the payee’s name is right.',
      ],
      [
        'Karolina dodała do mejla pięćdziesięciu *odbiorców*, a chciała jednego.',
        'Каролина добавила в письмо пятьдесят получателей, а хотела одного.',
        'Karolina added fifty recipients to the email when she meant to add one.',
      ],
      [
        'Kurier czekał, aż *odbiorca* zejdzie z czwartego piętra w szlafroku.',
        'Курьер ждал, пока получатель спустится с пятого этажа в халате.',
        'The courier waited for the recipient to come down from the fourth floor in a dressing gown.',
      ],
    ],
    [
      ['dane *odbiorcy*', 'данные получателя', 'the recipient’s details'],
      [
        'program ma wielu *odbiorców*',
        'у передачи много зрителей',
        'the programme has a big audience',
      ],
    ],
    [
      'Получатель – odbiorca, а радиоприёмник – odbiornik.',
      'Odbiorca is a person who receives; odbiornik is a receiver such as a radio set.',
    ]
  ),
};
