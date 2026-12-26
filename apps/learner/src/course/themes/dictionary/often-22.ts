import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  dziennie: page(
    [
      'Mówi, ile czegoś przypada na jeden dzień.',
      'Показывает, сколько чего-то приходится на один день.',
      'It says how much of something there is in one day.',
    ],
    [
      ['dwa razy *dziennie*', 'два раза в день', 'twice a day'],
      ['osiem godzin *dziennie*', 'по восемь часов в день', 'eight hours a day'],
      ['ile to wychodzi *dziennie*?', 'сколько это выходит в день?', 'how much is that a day?'],
      ['kilka stron *dziennie*', 'несколько страниц в день', 'a few pages a day'],
    ],
    [
      [
        'Te tabletki proszę brać raz *dziennie*, najlepiej rano.',
        'Эти таблетки принимайте раз в день, лучше утром.',
        'Please take these tablets once a day, preferably in the morning.',
      ],
      [
        'Uczę się dziesięciu słów *dziennie* i zapominam najwyżej jedenaście.',
        'Я учу по десять слов в день и забываю не больше одиннадцати.',
        'I learn ten words a day and forget no more than eleven.',
      ],
      [
        'Autobus do naszej wsi jeździ cztery razy *dziennie*.',
        'Автобус в нашу деревню ходит четыре раза в день.',
        'The bus to our village runs four times a day.',
      ],
    ],
    [
      ['średnio *dziennie*', 'в среднем в день', 'on average per day'],
      ['raz *dziennie*', 'раз в день', 'once a day'],
    ],
    [
      '«Раз в день» по-польски без предлога: raz dziennie, а не «raz w dzień». W dzień значит «днём».',
      '“Once a day” takes no preposition: raz dziennie. W dzień means “in the daytime”.',
    ]
  ),
  ćwiczenie: page(
    [
      'Zadanie albo ruch, który powtarzasz, żeby coś umieć lub być w formie.',
      'Задание или движение, которое повторяют, чтобы научиться или быть в форме.',
      'A task or a movement you repeat to learn something or keep fit.',
    ],
    [
      ['zrobić *ćwiczenie* drugie', 'сделать второе упражнение', 'to do exercise two'],
      ['odpowiedzi do *ćwiczenia*', 'ответы к упражнению', 'answers to the exercise'],
      ['zestaw *ćwiczeń*', 'комплекс упражнений', 'a set of exercises'],
      ['zacząć od łatwych *ćwiczeń*', 'начать с лёгких упражнений', 'to start with easy exercises'],
      ['zeszyt z *ćwiczeniami*', 'тетрадь с упражнениями', 'a workbook'],
    ],
    [
      [
        'Proszę otworzyć zeszyty i zrobić *ćwiczenie* na stronie pięć.',
        'Откройте тетради и сделайте упражнение на пятой странице.',
        'Please open your exercise books and do the exercise on page five.',
      ],
      [
        'Po tych *ćwiczeniach* wejście na trzecie piętro zajmuje mi kwadrans.',
        'После этих упражнений подъём на четвёртый этаж занимает у меня четверть часа.',
        'After these exercises it takes me a quarter of an hour to climb to the third floor.',
      ],
      [
        'Rehabilitantka pokazała mi trzy *ćwiczenia* na szyję.',
        'Реабилитолог показала мне три упражнения для шеи.',
        'The physiotherapist showed me three neck exercises.',
      ],
    ],
    [
      ['*ćwiczenia* na brzuch', 'упражнения на пресс', 'stomach exercises'],
      ['*ćwiczenia* z gramatyki', 'упражнения по грамматике', 'grammar exercises'],
    ],
    [
      'Упражнения на спину – ćwiczenia na plecy, по грамматике – z gramatyki. А ćwiczenia в вузе – это семинары и практика.',
      'Exercises for the back are ćwiczenia na plecy. At university ćwiczenia are practical classes.',
    ]
  ),
  jednakże: page(
    [
      'Książkowe „ale”, częste w pismach i przemówieniach.',
      'Книжное «но»: так пишут в официальных письмах и говорят с трибуны.',
      'A bookish “but”, common in formal letters and speeches.',
    ],
    [
      ['*jednakże* nie zawsze', 'однако не всегда', 'however, not always'],
      [
        'należy *jednakże* pamiętać',
        'следует, однако, помнить',
        'it should, however, be remembered',
      ],
      [
        'cieszymy się, *jednakże* mamy pytanie',
        'мы рады, однако у нас есть вопрос',
        'we are glad, yet we have a question',
      ],
      [
        '*jednakże* z pewnymi wyjątkami',
        'однако с некоторыми исключениями',
        'though with certain exceptions',
      ],
    ],
    [
      [
        'Sklep przyjmuje zwroty, *jednakże* tylko z paragonem.',
        'Магазин принимает возвраты, однако только с чеком.',
        'The shop accepts returns, but only with a receipt.',
      ],
      [
        'Profesor zgodził się mówić krótko, *jednakże* nie podał, co to znaczy.',
        'Профессор согласился говорить коротко, однако не уточнил, что это значит.',
        'The professor agreed to be brief, without, however, saying what that meant.',
      ],
      [
        'Dziękujemy za zgłoszenie, *jednakże* wszystkie miejsca są już zajęte.',
        'Благодарим за заявку, однако все места уже заняты.',
        'Thank you for applying; however, all the places are already taken.',
      ],
    ],
    [
      ['nie jest to *jednakże* łatwe', 'это, однако, нелегко', 'this is not easy, however'],
      ['*jednakże* warto dodać', 'однако стоит добавить', 'it is worth adding, though'],
    ]
  ),
  otoczyć: page(
    [
      'Stanąć albo znaleźć się dookoła czegoś ze wszystkich stron.',
      'Встать или оказаться вокруг чего-то со всех сторон.',
      'To stand or be placed all round something.',
    ],
    [
      ['*otoczyć* dom płotem', 'обнести дом забором', 'to put a fence round the house'],
      ['dzieci *otoczyły* klauna', 'дети окружили клоуна', 'the children surrounded the clown'],
      ['jezioro *otaczają* lasy', 'озеро окружено лесами', 'forests surround the lake'],
      ['*otoczyć* kogoś opieką', 'окружить кого-то заботой', 'to look after somebody carefully'],
      ['miasto *otaczał* mur', 'город окружала стена', 'a wall surrounded the town'],
    ],
    [
      [
        'Stary rynek *otaczają* kolorowe kamienice z kawiarniami na parterze.',
        'Старую площадь окружают разноцветные дома с кофейнями на первом этаже.',
        'The old square is surrounded by colourful buildings with cafés on the ground floor.',
      ],
      [
        'Wnuki *otoczyły* babcię i cała szarlotka zniknęła w minutę.',
        'Внуки окружили бабушку, и вся шарлотка исчезла за минуту.',
        'The grandchildren surrounded Grandma, and the whole apple cake was gone in a minute.',
      ],
      [
        'W nowej pracy od pierwszego dnia *otoczyli* mnie życzliwi ludzie.',
        'На новой работе меня с первого дня окружили доброжелательные люди.',
        'At my new job I was surrounded by friendly people from day one.',
      ],
    ],
    [
      ['*otoczyć* murem', 'обнести стеной', 'to wall in'],
      ['*otaczają* nas reklamy', 'нас повсюду окружает реклама', 'we’re surrounded by adverts'],
    ]
  ),
  środa: page(
    [
      'Trzeci dzień tygodnia, między wtorkiem a czwartkiem.',
      'Третий день недели, между вторником и четвергом.',
      'The third day of the week, between Tuesday and Thursday.',
    ],
    [
      ['w przyszłą *środę*', 'в следующую среду', 'next Wednesday'],
      ['od *środy*', 'со среды', 'from Wednesday on'],
      ['przed *środą*', 'до среды', 'before Wednesday'],
      ['chodzę na basen w *środy*', 'я хожу в бассейн по средам', 'I go swimming on Wednesdays'],
      ['zapomnij o *środzie*', 'про среду забудь', 'forget about Wednesday'],
    ],
    [
      [
        'Spotkajmy się w *środę* po pracy.',
        'Давай встретимся в среду после работы.',
        'Let’s meet on Wednesday after work.',
      ],
      [
        'Szarlotka piecze w każdą *środę* i sąsiedzi nagle mają sprawę.',
        'Шарлотка печёт каждую среду, и у соседей вдруг находится к ней дело.',
        'Szarlotka bakes every Wednesday, and the neighbours suddenly have something to ask her.',
      ],
      [
        'Termin oddania formularza minął w zeszłą *środę*.',
        'Срок сдачи бланка истёк в прошлую среду.',
        'The deadline for the form passed last Wednesday.',
      ],
    ],
    [
      ['*Środa* Popielcowa', 'Пепельная среда', 'Ash Wednesday'],
      ['ze *środy* na czwartek', 'в ночь со среды на четверг', 'on Wednesday night'],
    ]
  ),
  rozważyć: page(
    [
      'Dokładnie przemyśleć jakąś możliwość przed decyzją.',
      'Хорошенько обдумать какой-то вариант перед решением.',
      'To think an option through before deciding.',
    ],
    [
      ['*rozważyć* propozycję', 'обдумать предложение', 'to consider a proposal'],
      ['*rozważam* zmianę pracy', 'подумываю сменить работу', 'I’m considering changing jobs'],
      [
        '*rozważyliśmy* każdy wariant',
        'мы рассмотрели каждый вариант',
        'we’ve weighed up every option',
      ],
      ['warto *rozważyć*', 'стоит подумать', 'it’s worth considering'],
      ['*rozważ* to jeszcze raz', 'подумай об этом ещё раз', 'think it over again'],
    ],
    [
      [
        'Teodor *rozważał* zakup roweru tak długo, że przyszła zima.',
        'Теодор так долго обдумывал покупку велосипеда, что пришла зима.',
        'Teodor considered buying a bike for so long that winter arrived.',
      ],
      [
        'Czy mogłaby pani *rozważyć* inny termin?',
        'Не могли бы вы рассмотреть другую дату?',
        'Would you consider a different date?',
      ],
      [
        '*Rozważamy* wyjazd nad morze albo nicnierobienie w domu.',
        'Мы выбираем между поездкой на море и ничегонеделаньем дома.',
        'We’re weighing up a trip to the seaside against doing nothing at home.',
      ],
    ],
    [
      ['poważnie *rozważyć*', 'всерьёз обдумать', 'to give serious thought to'],
      ['*rozważyć* za i przeciw', 'взвесить все за и против', 'to weigh the pros and cons'],
    ],
    [
      'Здесь винительный без предлога: rozważyć propozycję. А zastanowić się требует nad: nad propozycją.',
      'It takes a plain accusative: rozważyć propozycję, unlike zastanowić się nad.',
    ]
  ),
  kuzyn: page(
    [
      'Syn twojej cioci albo twojego wujka.',
      'Сын твоей тёти или твоего дяди.',
      'The son of your aunt or uncle.',
    ],
    [
      ['mam dwóch *kuzynów*', 'у меня два двоюродных брата', 'I have two cousins'],
      ['byłam u *kuzyna*', 'я была у двоюродного брата', 'I was at my cousin’s'],
      ['dać coś *kuzynowi*', 'дать что-то двоюродному брату', 'to give something to your cousin'],
      ['jadę z *kuzynem*', 'еду с двоюродным братом', 'I’m going with my cousin'],
      ['wszyscy *kuzyni*', 'все двоюродные братья', 'all the cousins'],
    ],
    [
      [
        'Na weselu siedziałam obok *kuzyna*, którego ostatnio widziałam w przedszkolu.',
        'На свадьбе я сидела рядом с двоюродным братом, которого в последний раз видела в детском саду.',
        'At the wedding I sat next to a cousin I had last seen at nursery school.',
      ],
      [
        'Mój *kuzyn* mieszka w Gdańsku i pracuje w porcie.',
        'Мой двоюродный брат живёт в Гданьске и работает в порту.',
        'My cousin lives in Gdańsk and works at the port.',
      ],
      [
        'Dzejson strzyże *kuzynów* za darmo, więc nagle ma ich dwudziestu.',
        'Джейсон стрижёт двоюродных братьев бесплатно, так что их у него вдруг стало двадцать.',
        'Dzejson cuts his cousins’ hair for free, so suddenly he has twenty of them.',
      ],
    ],
    [
      ['daleki *kuzyn*', 'дальний родственник', 'a distant cousin'],
      ['*kuzyn* ze strony mamy', 'двоюродный брат со стороны мамы', 'a cousin on my mum’s side'],
    ],
    [
      'Kuzyn – это двоюродный (или дальний) брат, а двоюродная сестра – kuzynka.',
      'A female cousin is kuzynka.',
    ]
  ),
  blok: page(
    [
      'Duży dom z wieloma mieszkaniami, zwykle na osiedlu.',
      'Большой многоквартирный дом, обычно в спальном районе.',
      'A large building with many flats, usually on an estate.',
    ],
    [
      ['mieszkać w *bloku*', 'жить в многоэтажке', 'to live in a block of flats'],
      ['przed *blokiem*', 'перед домом', 'in front of the block'],
      ['nowe *bloki*', 'новые многоэтажки', 'new blocks of flats'],
      ['mieszkańcy dwóch *bloków*', 'жильцы двух домов', 'the residents of two blocks'],
      ['kartki z *bloku*', 'листы из альбома для рисования', 'pages from a sketch pad'],
    ],
    [
      [
        'Między *blokami* jest plac zabaw i dwie ławki.',
        'Между домами есть детская площадка и две скамейки.',
        'Between the blocks there’s a playground and two benches.',
      ],
      [
        'W całym *bloku* nie ma dziś ciepłej wody.',
        'Во всём доме сегодня нет горячей воды.',
        'There’s no hot water in the whole block today.',
      ],
      [
        'Wszystkie *bloki* są takie same, więc pan Rudek raz zdrzemnął się w cudzym fotelu.',
        'Все дома одинаковые, так что Рудек однажды вздремнул в чужом кресле.',
        'All the blocks look alike, so Rudek once had a nap in somebody else’s armchair.',
      ],
    ],
    [
      ['*blok* z wielkiej płyty', 'панельный дом', 'a prefab concrete block'],
      ['*blok* rysunkowy', 'альбом для рисования', 'a drawing pad'],
    ],
    [
      'Дом-многоэтажка – blok; dom чаще всего частный. А «блок сигарет» – karton.',
      'A blok is a block of flats; dom usually suggests a house.',
    ]
  ),
  idea: page(
    [
      'Ogólna myśl, która za czymś stoi i nadaje temu sens.',
      'Общий замысел, который за чем-то стоит и придаёт этому смысл.',
      'The general thought behind something that gives it its point.',
    ],
    [
      ['ciekawa *idea*', 'интересная идея', 'an interesting idea'],
      ['popieram tę *ideę*', 'поддерживаю эту идею', 'I support the idea'],
      ['wierny swoim *ideom*', 'верный своим идеалам', 'true to his ideals'],
      ['ludzie oddani *idei*', 'люди, преданные идее', 'people devoted to an idea'],
      ['za tą *ideą* stoi szkoła', 'за этой идеей стоит школа', 'the school is behind this idea'],
    ],
    [
      [
        '*Idea* wymiany książek na klatce schodowej świetnie się u nas przyjęła.',
        'Идея обмениваться книгами в подъезде у нас отлично прижилась.',
        'The idea of swapping books on the stairs has really caught on here.',
      ],
      [
        'Teodor popiera *ideę* dnia bez telefonu i ustawił sobie o niej przypomnienie.',
        'Теодор поддерживает идею дня без телефона и поставил себе напоминание о нём.',
        'Teodor supports the idea of a phone-free day and has set himself a reminder about it.',
      ],
      [
        'Festiwal powstał z *idei*, że muzyka powinna być dla wszystkich.',
        'Фестиваль вырос из идеи, что музыка должна быть для всех.',
        'The festival grew out of the idea that music should be for everyone.',
      ],
    ],
    [
      ['główna *idea*', 'главная идея', 'the main idea'],
      ['przyświeca nam *idea*', 'нами движет идея', 'we are guided by the idea'],
    ],
    [
      'Бытовая «идея!» (что придумать) – pomysł: mam pomysł. Idea звучит высоко: замысел, принцип.',
      'For a bright idea Poles say pomysł; idea is a principle or a lofty concept.',
    ]
  ),
  gwarantować: page(
    [
      'Obiecać tak, że bierzesz za to odpowiedzialność.',
      'Твёрдо обещать и отвечать за своё обещание.',
      'To promise something and take responsibility for it.',
    ],
    [
      [
        '*gwarantujemy* dostawę w dwa dni',
        'гарантируем доставку за два дня',
        'we guarantee delivery in two days',
      ],
      ['tego ci nie *zagwarantuję*', 'этого я тебе не гарантирую', 'I can’t guarantee you that'],
      ['ustawa *gwarantuje* urlop', 'закон гарантирует отпуск', 'the law guarantees leave'],
      ['nikt nie *gwarantował* pogody', 'погоду никто не обещал', 'nobody guaranteed the weather'],
      ['*zagwarantować* miejsce', 'гарантировать место', 'to secure a place'],
    ],
    [
      [
        'Bilet z miejscówką *gwarantuje* miejsce siedzące w pociągu.',
        'Билет с указанием места гарантирует сидячее место в поезде.',
        'A ticket with a reservation guarantees you a seat on the train.',
      ],
      [
        'Organizatorzy *zagwarantowali* wszystkim nocleg i śniadanie.',
        'Организаторы гарантировали всем ночлег и завтрак.',
        'The organisers guaranteed everyone a bed and breakfast.',
      ],
      [
        'Dzejson *gwarantuje*, że grzywka odrośnie. Nie mówi tylko kiedy.',
        'Джейсон гарантирует, что чёлка отрастёт. Не говорит только когда.',
        'Dzejson guarantees the fringe will grow back. He just doesn’t say when.',
      ],
    ],
    [
      ['*gwarantować* jakość', 'гарантировать качество', 'to guarantee quality'],
      ['*gwarantować* zwrot pieniędzy', 'гарантировать возврат денег', 'to guarantee a refund'],
    ]
  ),
  krzyż: page(
    [
      'Dwie linie albo belki na krzyż. Potocznie też dół pleców.',
      'Две пересекающиеся линии или балки. В разговоре ещё и поясница.',
      'Two crossed lines or beams. In everyday speech also the small of your back.',
    ],
    [
      ['znak *krzyża*', 'крестное знамение', 'the sign of the cross'],
      ['boli mnie w *krzyżu*', 'у меня болит поясница', 'my lower back hurts'],
      ['stare *krzyże* przy drogach', 'старые придорожные кресты', 'old wayside crosses'],
      ['flaga z czerwonym *krzyżem*', 'флаг с красным крестом', 'a flag with a red cross'],
      [
        'taśmy przyklejone na *krzyż*',
        'скотч, наклеенный крест-накрест',
        'strips of tape stuck crosswise',
      ],
    ],
    [
      [
        'Na starej mapie czerwonym *krzyżem* zaznaczono kaplicę.',
        'На старой карте красным крестом отмечена часовня.',
        'A chapel is marked on the old map with a red cross.',
      ],
      [
        'Po całym dniu w ogródku tak mnie boli w *krzyżu*, że podlewam z fotela.',
        'После целого дня в саду поясница болит так, что я поливаю из кресла.',
        'After a whole day in the garden my back hurts so much that I’m watering from an armchair.',
      ],
      [
        'Przy rozstaju dróg stoi drewniany *krzyż*.',
        'На развилке дорог стоит деревянный крест.',
        'A wooden cross stands where the roads fork.',
      ],
    ],
    [
      ['Czerwony *Krzyż*', 'Красный Крест', 'the Red Cross'],
      ['na *krzyż*', 'крест-накрест', 'crosswise'],
    ],
    [
      'Boli mnie w krzyżu – это поясница. «Нести свой крест» – dźwigać swój krzyż.',
      'Boli mnie w krzyżu means “my lower back hurts”.',
    ]
  ),
  departament: page(
    [
      'Duży dział w ministerstwie, banku albo dużym urzędzie.',
      'Крупный отдел в министерстве, банке или большом учреждении.',
      'A large division of a ministry, a bank or a big office.',
    ],
    [
      ['dyrektor *departamentu*', 'директор департамента', 'the head of a department'],
      [
        'pracuję w *departamencie* prawnym',
        'я работаю в юридическом департаменте',
        'I work in the legal department',
      ],
      ['dwa nowe *departamenty*', 'два новых департамента', 'two new departments'],
      [
        'współpraca między *departamentami*',
        'сотрудничество между департаментами',
        'cooperation between departments',
      ],
    ],
    [
      [
        'Karolina zadzwoniła do *departamentu* kultury w sprawie wywiadu o festiwalu.',
        'Каролина позвонила в департамент культуры насчёт интервью о фестивале.',
        'Karolina rang the culture department about an interview on the festival.',
      ],
      [
        'Teodor dostał pracę w *departamencie*, który układa plany pracy innych departamentów.',
        'Теодор получил работу в департаменте, который составляет планы другим департаментам.',
        'Teodor got a job in the department that draws up other departments’ work plans.',
      ],
      [
        'Proszę skierować wniosek do *departamentu* edukacji.',
        'Направьте, пожалуйста, заявление в департамент образования.',
        'Please send your application to the education department.',
      ],
    ],
    [
      ['*Departament* Stanu', 'Госдепартамент США', 'the US State Department'],
      ['szef *departamentu*', 'начальник департамента', 'a department chief'],
    ],
    [
      'Кафедра в вузе – не departament, а katedra; отдел в фирме – dział.',
      'A university department is a wydział or katedra; in a company it’s a dział.',
    ]
  ),
  czyn: page(
    [
      'To, co ktoś naprawdę zrobił, a nie tylko powiedział.',
      'То, что человек действительно сделал, а не просто сказал.',
      'Something a person has actually done, not just talked about.',
    ],
    [
      ['dobry *czyn*', 'добрый поступок', 'a good deed'],
      ['od słów do *czynu*', 'от слов к делу', 'from words to action'],
      ['odważne *czyny*', 'смелые поступки', 'brave deeds'],
      ['sądzić po *czynach*', 'судить по делам', 'to judge by actions'],
      ['udowodnić coś *czynem*', 'доказать делом', 'to prove something by action'],
    ],
    [
      [
        'Sąd uznał, że ten *czyn* nie był przestępstwem.',
        'Суд признал, что это деяние не было преступлением.',
        'The court ruled that the act was not a crime.',
      ],
      [
        'Dobrym *czynem* na dziś było przeprowadzenie jeża przez ulicę.',
        'Добрым делом на сегодня было перевести ежа через дорогу.',
        'Today’s good deed was helping a hedgehog across the road.',
      ],
      [
        'Liczą się *czyny*, a nie piękne słowa.',
        'Важны дела, а не красивые слова.',
        'It’s deeds that count, not fine words.',
      ],
    ],
    [
      ['*czyn* społeczny', 'общественная работа, субботник', 'voluntary community work'],
      ['wprowadzić w *czyn*', 'претворить в жизнь', 'to put into practice'],
    ],
    [
      'Czyn – это поступок. «Чин» (звание) по-польски ranga или stopień.',
      'Czyn is an act; a military rank is stopień.',
    ]
  ),
  ciężarówka: page(
    [
      'Duży samochód do przewożenia towarów.',
      'Большая машина для перевозки грузов.',
      'A big vehicle for carrying goods.',
    ],
    [
      ['kierowca *ciężarówki*', 'водитель грузовика', 'a lorry driver'],
      ['załadować *ciężarówkę*', 'загрузить грузовик', 'to load a lorry'],
      ['jechać za *ciężarówką*', 'ехать за фурой', 'to drive behind a lorry'],
      ['parking dla *ciężarówek*', 'стоянка для грузовиков', 'a lorry park'],
      [
        'meble są już na *ciężarówce*',
        'мебель уже в грузовике',
        'the furniture is on the lorry already',
      ],
    ],
    [
      [
        'Na autostradzie przez godzinę jechaliśmy za *ciężarówką* z kurczakami.',
        'На автостраде мы целый час ехали за грузовиком с курами.',
        'We spent an hour on the motorway behind a lorry full of chickens.',
      ],
      [
        '*Ciężarówki* dowożą towar do sklepu wcześnie rano.',
        'Фуры привозят товар в магазин рано утром.',
        'Lorries deliver goods to the shop early in the morning.',
      ],
      [
        'Mój synek zna już trzy słowa: mama, *ciężarówka* i jeszcze raz ciężarówka.',
        'Мой сынок знает уже три слова: мама, грузовик и ещё раз грузовик.',
        'My little boy knows three words already: mummy, lorry and lorry again.',
      ],
    ],
    [
      ['*ciężarówka* z przyczepą', 'грузовик с прицепом', 'a lorry with a trailer'],
      ['prowadzić *ciężarówkę*', 'водить грузовик', 'to drive a lorry'],
    ]
  ),
  głód: page(
    [
      'Uczucie, że chce ci się jeść. Także brak jedzenia w kraju.',
      'Когда очень хочется есть. А ещё нехватка еды в стране.',
      'The feeling that you need to eat. Also a lack of food in a country.',
    ],
    [
      ['nie czuję *głodu*', 'я не чувствую голода', 'I don’t feel hungry'],
      ['umieram z *głodu*', 'умираю с голоду', 'I’m starving'],
      ['walka z *głodem*', 'борьба с голодом', 'the fight against hunger'],
      ['siedzieć o *głodzie*', 'сидеть голодным', 'to go without food'],
      ['*głód* wiedzy', 'жажда знаний', 'a thirst for knowledge'],
    ],
    [
      [
        'Umieram z *głodu*, czy zostało coś z obiadu?',
        'Умираю с голоду, от обеда что-нибудь осталось?',
        'I’m starving, is there anything left from dinner?',
      ],
      [
        'Na lekcji historii mówiliśmy o wielkim *głodzie* w dawnych wiekach.',
        'На уроке истории мы говорили о великом голоде в прошлые века.',
        'In history class we talked about a great famine in centuries past.',
      ],
      [
        'Z *głodu* profesor zjadł kanapkę i dopiero potem zauważył, że cudzą.',
        'С голоду профессор съел бутерброд и только потом заметил, что чужой.',
        'Starving, the professor ate a sandwich and only then noticed it was somebody else’s.',
      ],
    ],
    [
      ['wilczy *głód*', 'волчий аппетит', 'a ravenous hunger'],
      ['klęska *głodu*', 'массовый голод', 'a famine'],
    ],
    [
      '«Голодный» – głodny, а «голод» – głód: ó появляется только в именительном и винительном, дальше o: głodu.',
      'The vowel changes: głód, but głodu, głodem.',
    ]
  ),
  bezpośredni: page(
    [
      'Bez przesiadek i pośredników po drodze. O człowieku: mówi prosto z mostu.',
      'Без пересадок и посредников. О человеке: говорит прямо, без церемоний.',
      'With no changes or go-betweens. Of a person: plain-spoken.',
    ],
    [
      ['*bezpośredni* lot', 'прямой рейс', 'a direct flight'],
      ['*bezpośrednia* sprzedaż', 'прямые продажи', 'direct selling'],
      ['mój *bezpośredni* szef', 'мой непосредственный начальник', 'my immediate boss'],
      ['w *bezpośrednim* sąsiedztwie', 'в непосредственной близости', 'right next door'],
      ['*bezpośrednie* pytania', 'прямые вопросы', 'direct questions'],
    ],
    [
      [
        'Babcia jest *bezpośrednia*: zamiast „ciekawy obraz” mówi „powieś go w piwnicy”.',
        'Бабушка – человек прямой: вместо «интересная картина» говорит «повесь её в подвале».',
        'Grandma is blunt: instead of “what an interesting picture” she says “hang it in the cellar”.',
      ],
      [
        'W sprawie urlopu proszę pisać do *bezpośredniego* przełożonego.',
        'По поводу отпуска пишите своему непосредственному руководителю.',
        'About leave, please write to your immediate superior.',
      ],
      [
        'Rolnik prowadzi *bezpośrednią* sprzedaż jajek prosto z podwórka.',
        'Фермер продаёт яйца напрямую, прямо со своего двора.',
        'The farmer sells his eggs directly, straight from the yard.',
      ],
    ],
    [
      ['*bezpośredni* kontakt', 'прямой контакт', 'direct contact'],
      ['transmisja *bezpośrednia*', 'прямая трансляция', 'a live broadcast'],
    ]
  ),
  stowarzyszenie: page(
    [
      'Grupa ludzi, którzy oficjalnie działają razem dla wspólnego celu.',
      'Люди, которые официально объединились ради общей цели.',
      'A group of people who have officially joined together for a shared aim.',
    ],
    [
      ['należeć do *stowarzyszenia*', 'состоять в обществе', 'to belong to an association'],
      ['założyć *stowarzyszenie*', 'основать общество', 'to set up an association'],
      ['kierować *stowarzyszeniem*', 'руководить обществом', 'to run an association'],
      [
        'działać w *stowarzyszeniu*',
        'участвовать в работе объединения',
        'to be active in an association',
      ],
      ['lokalne *stowarzyszenia*', 'местные объединения', 'local associations'],
    ],
    [
      [
        '*Stowarzyszenie* mieszkańców zbiera podpisy w sprawie nowych ławek.',
        'Объединение жителей собирает подписи за новые скамейки.',
        'The residents’ association is collecting signatures for new benches.',
      ],
      [
        'Bociana należy do *stowarzyszenia* śpiewaków i płaci składki wysokim C.',
        'Бочана состоит в обществе певцов и платит взносы верхним «до».',
        'Bociana belongs to a singers’ society and pays her dues in top Cs.',
      ],
      [
        'Żeby założyć *stowarzyszenie*, trzeba zebrać grupę ludzi i napisać statut.',
        'Чтобы основать объединение, нужно собрать группу людей и написать устав.',
        'To set up an association you need to gather a group of people and write a charter.',
      ],
    ],
    [
      ['*stowarzyszenie* mieszkańców', 'объединение жителей', 'a residents’ association'],
      ['prezes *stowarzyszenia*', 'председатель общества', 'the chair of an association'],
    ]
  ),
  terrorysta: page(
    [
      'Ktoś, kto przemocą i strachem chce coś wymusić.',
      'Тот, кто насилием и страхом пытается чего-то добиться.',
      'Someone who uses violence and fear to force something.',
    ],
    [
      ['zatrzymać *terrorystę*', 'задержать террориста', 'to arrest a terrorist'],
      ['uzbrojeni *terroryści*', 'вооружённые террористы', 'armed terrorists'],
      ['grupa *terrorystów*', 'группа террористов', 'a group of terrorists'],
      ['negocjacje z *terrorystami*', 'переговоры с террористами', 'talks with terrorists'],
      ['film o *terroryście*', 'фильм о террористе', 'a film about a terrorist'],
    ],
    [
      [
        'W wiadomościach podali, że *terrorysta* został zatrzymany i nikomu nic się nie stało.',
        'В новостях сообщили, что террорист задержан и никто не пострадал.',
        'The news reported that the terrorist had been arrested and nobody was hurt.',
      ],
      [
        'W serialu *terroryści* grożą, że wyłączą prąd w całym mieście.',
        'В сериале террористы грозят отключить свет во всём городе.',
        'In the series the terrorists threaten to cut the power to the whole city.',
      ],
      [
        'Autor powieści długo czytał o *terrorystach*, zanim zaczął pisać.',
        'Автор романа долго читал о террористах, прежде чем начать писать.',
        'The novelist read up on terrorists for a long time before he started writing.',
      ],
    ],
    [
      ['atak *terrorystów*', 'нападение террористов', 'a terrorist attack'],
      ['walka z *terrorystami*', 'борьба с террористами', 'the fight against terrorists'],
    ],
    [
      'Мужское слово на -a: ten terrorysta, но в единственном числе склоняется как женское: terrorysty, terrorystę.',
      'A masculine noun ending in -a: it takes feminine-type endings in the singular.',
    ]
  ),
  śnieg: page(
    [
      'Biały puch, który zimą pada z chmur.',
      'Белый пух, который зимой сыплется из туч.',
      'The white fluff that falls from the clouds in winter.',
    ],
    [
      ['pada *śnieg*', 'идёт снег', 'it’s snowing'],
      ['dużo *śniegu*', 'много снега', 'lots of snow'],
      ['rzucać *śniegiem*', 'кидаться снегом', 'to throw snow'],
      ['ślady na *śniegu*', 'следы на снегу', 'tracks in the snow'],
      ['*śniegi* w górach', 'снега в горах', 'the snows in the mountains'],
    ],
    [
      [
        'Zanim wyjedziemy, muszę zgarnąć *śnieg* z samochodu.',
        'Прежде чем ехать, мне нужно смахнуть снег с машины.',
        'Before we set off I need to brush the snow off the car.',
      ],
      [
        'Pan Rudek lubi *śnieg*, bo tłumi hałas pod oknem.',
        'Рудек любит снег, потому что тот глушит шум под окном.',
        'Rudek likes snow because it muffles the noise under his window.',
      ],
      [
        'Na *śniegu* były ślady: zając, lis i ktoś w kapciach.',
        'На снегу были следы: заяц, лиса и кто-то в тапках.',
        'There were tracks in the snow: a hare, a fox and somebody in slippers.',
      ],
    ],
    [
      ['płatek *śniegu*', 'снежинка', 'a snowflake'],
      ['*śnieg* z deszczem', 'мокрый снег, снег с дождём', 'sleet'],
    ]
  ),
  siedziba: page(
    [
      'Miejsce, gdzie na stałe mieści się firma, urząd albo organizacja.',
      'Место, где постоянно находится фирма, учреждение или организация.',
      'The place where a company, office or organisation is based.',
    ],
    [
      ['firma z *siedzibą* w Łodzi', 'фирма с головным офисом в Лодзи', 'a company based in Łódź'],
      ['przed *siedzibą* radia', 'перед зданием радио', 'outside the radio headquarters'],
      ['zmiana *siedziby*', 'переезд офиса', 'a change of premises'],
      ['spotkanie w naszej *siedzibie*', 'встреча у нас в офисе', 'a meeting at our offices'],
      ['wynająć nową *siedzibę*', 'снять новый офис', 'to rent new premises'],
    ],
    [
      [
        'Muzeum przeniosło *siedzibę* do dawnej fabryki.',
        'Музей переехал в здание бывшей фабрики.',
        'The museum has moved to a former factory.',
      ],
      [
        'Karolina czeka na gościa przed *siedzibą* radia, a gość przed siedzibą telewizji.',
        'Каролина ждёт гостя у здания радио, а гость ждёт у здания телевидения.',
        'Karolina is waiting for her guest outside the radio building, and the guest is outside the television one.',
      ],
      [
        'Dokumenty można złożyć osobiście w *siedzibie* urzędu.',
        'Документы можно подать лично в здании ведомства.',
        'The documents can be handed in in person at the office.',
      ],
    ],
    [
      ['*siedziba* główna', 'головной офис', 'head office'],
      ['*siedziba* władz', 'здание администрации', 'the seat of the authorities'],
    ]
  ),
  rasa: page(
    [
      'Odmiana zwierząt jednego gatunku o wspólnych cechach.',
      'Разновидность животных одного вида с общими признаками.',
      'A kind of animal within one species with shared features.',
    ],
    [
      ['pies nieznanej *rasy*', 'собака неизвестной породы', 'a dog of unknown breed'],
      ['czytać o tej *rasie*', 'читать об этой породе', 'to read about this breed'],
      ['małe *rasy* psów', 'мелкие породы собак', 'small dog breeds'],
      ['dużo różnych *ras*', 'много разных пород', 'many different breeds'],
      ['wybrać *rasę*', 'выбрать породу', 'to choose a breed'],
    ],
    [
      [
        'Ta *rasa* kur znosi zielonkawe jajka.',
        'Эта порода кур несёт зеленоватые яйца.',
        'This breed of hen lays greenish eggs.',
      ],
      [
        'Teodor przeczytał o trzydziestu *rasach* i wziął ze schroniska kundelka.',
        'Теодор прочитал о тридцати породах и взял из приюта дворняжку.',
        'Teodor read about thirty breeds and took home a mongrel from the shelter.',
      ],
      [
        'Prawo zabrania dyskryminacji ze względu na *rasę*.',
        'Закон запрещает дискриминацию по расовому признаку.',
        'The law forbids discrimination on grounds of race.',
      ],
    ],
    [
      ['czystej *rasy*', 'чистокровный, чистопородный', 'pure-bred'],
      ['mieszaniec dwóch *ras*', 'помесь двух пород', 'a cross between two breeds'],
    ],
    ['Порода собаки – rasa psa, не «порода». Порода камня – skała.', 'A dog’s breed is rasa psa.']
  ),
  nisko: page(
    [
      'Blisko ziemi, nie na górze. Także o słabej ocenie albo małej pensji.',
      'Близко к земле. А ещё – ниже, чем хотелось бы: об оценке, оплате.',
      'Close to the ground. Also less than one would like: of marks or pay.',
    ],
    [
      ['lecieć *nisko*', 'лететь низко', 'to fly low'],
      ['*nisko* się ukłonić', 'низко поклониться', 'to bow low'],
      ['powiesić za *nisko*', 'повесить слишком низко', 'to hang too low'],
      ['*nisko* oceniać', 'низко оценивать', 'to rate poorly'],
      ['słońce stoi *nisko*', 'солнце стоит низко', 'the sun is low'],
    ],
    [
      [
        'Powiesiłem lustro tak *nisko*, że widzę w nim tylko guziki.',
        'Я повесил зеркало так низко, что вижу в нём только пуговицы.',
        'I hung the mirror so low that all I can see in it is my buttons.',
      ],
      [
        'Ta półka jest za *nisko*, pies sięga po chleb.',
        'Эта полка висит слишком низко, собака достаёт хлеб.',
        'This shelf is too low: the dog can reach the bread.',
      ],
      [
        'Słońce stoi już *nisko*, pora wracać.',
        'Солнце уже низко, пора возвращаться.',
        'The sun is low already, it’s time to head back.',
      ],
    ],
    [
      ['*nisko* nad ziemią', 'низко над землёй', 'low above the ground'],
      ['*nisko* płatny', 'низкооплачиваемый', 'low-paid'],
    ]
  ),
  zestaw: page(
    [
      'Kilka rzeczy, które do siebie pasują i są razem.',
      'Несколько вещей, которые подходят друг другу и идут вместе.',
      'Several things that belong together and come as one.',
    ],
    [
      ['*zestaw* obiadowy', 'комплексный обед', 'a set meal'],
      ['*zestaw* do szycia', 'швейный набор', 'a sewing kit'],
      ['brakuje w *zestawie*', 'не хватает в комплекте', 'missing from the set'],
      ['z całym *zestawem* kluczy', 'с целым набором ключей', 'with a whole set of keys'],
      ['wybierać z dwóch *zestawów*', 'выбирать из двух наборов', 'to choose between two sets'],
    ],
    [
      [
        'Poproszę *zestaw* numer trzy z kompotem.',
        'Мне, пожалуйста, третий комплексный обед с компотом.',
        'Set meal number three with compote, please.',
      ],
      [
        'Szarlotka ma *zestaw* foremek na każdą okazję, także w kształcie dinozaura.',
        'У Шарлотки есть набор формочек на любой случай, даже в виде динозавра.',
        'Szarlotka has a set of moulds for every occasion, including a dinosaur-shaped one.',
      ],
      [
        'Na egzaminie każdy losuje *zestaw* z trzema pytaniami.',
        'На экзамене каждый тянет билет с тремя вопросами.',
        'At the exam everyone draws a card with three questions.',
      ],
    ],
    [
      ['*zestaw* narzędzi', 'набор инструментов', 'a tool kit'],
      ['*zestaw* pytań', 'список вопросов, билет', 'a set of questions'],
    ]
  ),
  'poruszać się': page(
    [
      'Być w ruchu albo przenosić się z miejsca na miejsce.',
      'Быть в движении или перемещаться с места на место.',
      'To be in motion, or to get from place to place.',
    ],
    [
      ['*poruszać się* pieszo', 'передвигаться пешком', 'to get around on foot'],
      ['*poruszamy się* powoli', 'мы движемся медленно', 'we’re moving slowly'],
      ['firanka *się porusza*', 'занавеска шевелится', 'the curtain is moving'],
      ['proszę się nie *poruszać*', 'не двигайтесь', 'please keep still'],
      ['*poruszał się* jak kot', 'он двигался как кот', 'he moved like a cat'],
    ],
    [
      [
        'Po starym mieście turyści *poruszają się* głównie pieszo.',
        'По старому городу туристы передвигаются в основном пешком.',
        'Tourists mostly get around the old town on foot.',
      ],
      [
        'Profesor tak swobodnie *porusza się* po historii, a tak słabo po własnym mieszkaniu.',
        'Профессор так свободно ориентируется в истории и так плохо в собственной квартире.',
        'The professor finds his way so easily around history and so badly around his own flat.',
      ],
      [
        'W korku *poruszaliśmy się* trzy metry na minutę.',
        'В пробке мы продвигались по три метра в минуту.',
        'In the traffic jam we moved three metres a minute.',
      ],
    ],
    [
      ['*poruszać się* po mieście', 'передвигаться по городу', 'to get around town'],
      ['*poruszać się* o lasce', 'ходить с палочкой', 'to walk with a stick'],
    ],
    [
      'По городу – po mieście, пешком – pieszo, на велосипеде – rowerem, без предлога.',
      'By bike is just rowerem, with no preposition.',
    ]
  ),
  studiować: page(
    [
      'Być studentem albo bardzo dokładnie coś czytać.',
      'Быть студентом. А ещё это значит внимательно изучать что-то, например карту.',
      'To be a student. Also to read something very closely.',
    ],
    [
      ['*studiuję* prawo', 'я учусь на юриста', 'I study law'],
      ['co *studiujesz*?', 'на кого ты учишься?', 'what do you study?'],
      [
        '*studiowali* razem w Toruniu',
        'они вместе учились в Торуни',
        'they were at university together in Toruń',
      ],
      ['ona *studiuje* za granicą', 'она учится за границей', 'she studies abroad'],
      ['długo *studiował* menu', 'он долго изучал меню', 'he pored over the menu for ages'],
    ],
    [
      [
        'Po maturze chcę *studiować* informatykę we Wrocławiu.',
        'После выпускных хочу изучать информатику во Вроцлаве.',
        'After my school exams I want to study computer science in Wrocław.',
      ],
      [
        'Teodor *studiował* instrukcję krzesła przez godzinę i został mu jeden kołek.',
        'Теодор час изучал инструкцию к стулу, и у него остался один лишний колышек.',
        'Teodor studied the chair instructions for an hour and still had one peg left over.',
      ],
      [
        'Córka *studiuje* w Krakowie i przyjeżdża do domu z praniem.',
        'Дочь учится в Кракове и приезжает домой со стиркой.',
        'Our daughter studies in Kraków and comes home with her laundry.',
      ],
    ],
    [
      ['*studiować* dziennie', 'учиться на дневном', 'to study full-time'],
      ['*studiować* zaocznie', 'учиться заочно', 'to study at weekends, part-time'],
    ],
    [
      '«Учить слова» – uczyć się słów, а не studiować: studiować – это учиться в вузе на специальности.',
      'Learning vocabulary is uczyć się słów, not studiować.',
    ]
  ),
  pisanie: page(
    [
      'To, co robisz, kiedy stawiasz słowa na papierze albo ekranie.',
      'Занятие, когда складываешь слова на бумаге или экране.',
      'The activity of putting words on paper or a screen.',
    ],
    [
      ['nauka *pisania*', 'обучение письму', 'learning to write'],
      ['zabrać się do *pisania*', 'взяться писать', 'to get down to writing'],
      ['zajmować się *pisaniem*', 'заниматься писательством', 'to do writing'],
      ['przy *pisaniu* listu', 'когда пишешь письмо', 'while writing a letter'],
      ['*pisanie* na klawiaturze', 'набор на клавиатуре', 'typing on a keyboard'],
    ],
    [
      [
        '*Pisanie* życzeń na święta zajmuje mi cały wieczór.',
        'Подписывать праздничные открытки я сажусь на целый вечер.',
        'Writing holiday greetings takes me a whole evening.',
      ],
      [
        'Profesor przy *pisaniu* zapomina o herbacie, więc pija tylko zimną.',
        'Профессор, когда пишет, забывает про чай, поэтому пьёт только холодный.',
        'When the professor writes he forgets his tea, so he only ever drinks it cold.',
      ],
      [
        'Na egzaminie z *pisania* trzeba napisać list i krótki tekst.',
        'На экзамене по письму нужно написать письмо и короткий текст.',
        'In the writing exam you have to write a letter and a short text.',
      ],
    ],
    [
      ['ćwiczyć *pisanie*', 'тренировать письмо', 'to practise writing'],
      ['sztuka *pisania*', 'искусство письма', 'the art of writing'],
    ],
    [
      'Письмо как навык – pisanie, а письмо в конверте – list.',
      'The skill of writing is pisanie; a letter in an envelope is a list.',
    ]
  ),
  rewolucja: page(
    [
      'Nagła i wielka zmiana w państwie, technice albo życiu.',
      'Резкая и большая перемена в стране, технике или жизни.',
      'A sudden, big change in a country, technology or life.',
    ],
    [
      ['wybuch *rewolucji*', 'начало революции', 'the outbreak of a revolution'],
      [
        'czasy *rewolucji* przemysłowej',
        'эпоха промышленной революции',
        'the age of the industrial revolution',
      ],
      [
        'zrobić *rewolucję* w kuchni',
        'произвести переворот на кухне',
        'to turn the kitchen upside down',
      ],
      ['przed *rewolucją*', 'до революции', 'before the revolution'],
      ['*rewolucje* w nauce', 'революции в науке', 'revolutions in science'],
    ],
    [
      [
        'Na lekcji historii czytaliśmy o *rewolucji* francuskiej.',
        'На уроке истории мы читали о французской революции.',
        'In history class we read about the French Revolution.',
      ],
      [
        'Internet wywołał *rewolucję* w sposobie, w jaki robimy zakupy.',
        'Интернет произвёл революцию в том, как мы делаем покупки.',
        'The internet has revolutionised the way we shop.',
      ],
      [
        'Szarlotka dodała do ciasta gruszkę i ogłosiła *rewolucję*.',
        'Шарлотка добавила в пирог грушу и объявила революцию.',
        'Szarlotka added a pear to the cake and declared a revolution.',
      ],
    ],
    [
      ['*rewolucja* przemysłowa', 'промышленная революция', 'the industrial revolution'],
      ['*rewolucje* żołądkowe', 'бунт в животе', 'an upset stomach'],
    ]
  ),
  mail: page(
    [
      'List, który wysyłasz przez internet.',
      'Письмо, которое отправляют через интернет.',
      'A letter you send over the internet.',
    ],
    [
      ['wysłać *maila*', 'отправить имейл', 'to send an email'],
      ['odpisać na *maila*', 'ответить на письмо', 'to reply to an email'],
      ['skontaktować się *mailem*', 'связаться по электронной почте', 'to get in touch by email'],
      ['czytać stare *maile*', 'читать старые письма', 'to read old emails'],
      ['sto nowych *maili*', 'сто новых писем', 'a hundred new emails'],
    ],
    [
      [
        'Potwierdzenie rezerwacji przyjdzie *mailem* w ciągu godziny.',
        'Подтверждение брони придёт на почту в течение часа.',
        'Confirmation of your booking will arrive by email within an hour.',
      ],
      [
        'Po urlopie czekało na mnie trzysta *maili*, z czego dwieście o cieście w kuchni.',
        'После отпуска меня ждали триста писем, из них двести о пироге на кухне.',
        'Three hundred emails were waiting after my holiday, two hundred of them about cake in the kitchen.',
      ],
      [
        'W *mailu* z urzędu napisali, których dokumentów brakuje.',
        'В письме из учреждения написали, каких документов не хватает.',
        'The email from the office said which documents were missing.',
      ],
    ],
    [
      ['dostać *maila*', 'получить письмо на почту', 'to get an email'],
      ['w załączniku do *maila*', 'во вложении к письму', 'attached to the email'],
    ],
    [
      'Обычно говорят wysłać maila, как будто это одушевлённое; maila и mail оба встречаются. «Почта» (ящик) – skrzynka.',
      'Poles usually say wysłać maila, with the -a ending.',
    ]
  ),
  utrata: page(
    [
      'To, że nie masz już czegoś, co miałeś.',
      'Когда того, что было, больше нет.',
      'The fact that you no longer have something you had.',
    ],
    [
      ['*utrata* dokumentów', 'потеря документов', 'loss of documents'],
      ['w razie *utraty* karty', 'в случае потери карты', 'if the card is lost'],
      ['grozi mu *utrata* pracy', 'ему грозит потеря работы', 'he risks losing his job'],
      ['pogodzić się z *utratą*', 'смириться с утратой', 'to come to terms with a loss'],
      ['ryzykować *utratę* pieniędzy', 'рисковать потерять деньги', 'to risk losing money'],
    ],
    [
      [
        'W razie *utraty* karty należy od razu ją zablokować.',
        'В случае потери карты её нужно сразу заблокировать.',
        'If you lose your card you should block it at once.',
      ],
      [
        '*Utrata* słuchu postępuje powoli, więc warto go badać.',
        'Слух теряется постепенно, поэтому его стоит проверять.',
        'Hearing loss creeps up slowly, so it’s worth having it tested.',
      ],
      [
        'Po *utracie* parasola pan Rudek nie wierzy już w prognozę.',
        'После потери зонта Рудек больше не верит прогнозу.',
        'Since losing his umbrella, Rudek no longer believes the forecast.',
      ],
    ],
    [
      ['*utrata* przytomności', 'потеря сознания', 'loss of consciousness'],
      ['*utrata* wagi', 'потеря веса', 'weight loss'],
    ],
    [
      'Потеря вещи в быту – zgubienie, финансовый убыток – strata. Utrata – про важное: pracy, zdrowia.',
      'Utrata is used for serious losses: of a job, health, sight.',
    ]
  ),
  przewaga: page(
    [
      'To, w czym jesteś lepszy od rywala albo o ile go wyprzedzasz.',
      'То, в чём ты сильнее соперника, или то, насколько ты впереди.',
      'What makes you stronger than a rival, or how far ahead you are.',
    ],
    [
      [
        'mieć *przewagę* nad kimś',
        'иметь преимущество перед кем-то',
        'to have an advantage over somebody',
      ],
      ['stracić *przewagę*', 'потерять перевес', 'to lose the lead'],
      [
        'wygrać z *przewagą* trzech punktów',
        'выиграть с отрывом в три очка',
        'to win by three points',
      ],
      ['trzy minuty *przewagi*', 'три минуты отрыва', 'a three-minute lead'],
      ['w tym *przewaga* roweru', 'в этом преимущество велосипеда', 'that’s where the bike wins'],
    ],
    [
      [
        'Znajomość języków daje dużą *przewagę* na rynku pracy.',
        'Знание языков даёт большое преимущество на рынке труда.',
        'Knowing languages gives you a big advantage on the job market.',
      ],
      [
        'Koty mają w domu *przewagę*: nie płacą czynszu i śpią, gdzie chcą.',
        'У котов дома преимущество: они не платят за жильё и спят где хотят.',
        'Cats have the upper hand at home: they pay no rent and sleep where they like.',
      ],
      [
        'Po remisie w pierwszej połowie nasi szybko zdobyli *przewagę*.',
        'После ничьей в первом тайме наши быстро вышли вперёд.',
        'After a level first half our team quickly took the lead.',
      ],
    ],
    [
      ['zdobyć *przewagę*', 'получить перевес', 'to gain the upper hand'],
      ['*przewaga* liczebna', 'численный перевес', 'superiority in numbers'],
    ],
    [
      'Преимущество над кем-то – przewaga nad и творительный: nad rywalem.',
      'An advantage over somebody is przewaga nad with the instrumental.',
    ]
  ),
  koszula: page(
    [
      'Ubranie na górę ciała, z kołnierzem i guzikami.',
      'Одежда на верхнюю часть тела, с воротником и пуговицами.',
      'A top garment with a collar and buttons.',
    ],
    [
      ['wyprasować *koszulę*', 'погладить рубашку', 'to iron a shirt'],
      ['kołnierz *koszuli*', 'воротник рубашки', 'a shirt collar'],
      ['chodzić w *koszuli*', 'ходить в рубашке', 'to wear a shirt'],
      ['trzy czyste *koszule*', 'три чистые рубашки', 'three clean shirts'],
      ['podkoszulek pod *koszulą*', 'майка под рубашкой', 'a vest under a shirt'],
    ],
    [
      [
        'Na rozmowę o pracę włożyłem swoją jedyną *koszulę* z długim rękawem.',
        'На собеседование я надел свою единственную рубашку с длинным рукавом.',
        'For the job interview I put on my only long-sleeved shirt.',
      ],
      [
        'Babcia śpi w *koszuli* nocnej w drobne kwiatki.',
        'Бабушка спит в ночной сорочке в мелкий цветочек.',
        'Grandma sleeps in a nightdress with tiny flowers.',
      ],
      [
        'Teodor ma na każdy dzień tygodnia inną *koszulę* i ani jednej na zapas.',
        'У Теодора на каждый день недели своя рубашка и ни одной про запас.',
        'Teodor has a different shirt for every day of the week and not one to spare.',
      ],
    ],
    [
      ['*koszula* nocna', 'ночная сорочка', 'a nightdress'],
      ['*koszula* w kratę', 'клетчатая рубашка', 'a checked shirt'],
    ],
    [
      'Футболка – koszulka, а koszula – рубашка с воротником и пуговицами.',
      'A T-shirt is a koszulka; a koszula has a collar and buttons.',
    ]
  ),
  godny: page(
    [
      'Zasługujący na coś albo taki, że nie ma się czego wstydzić.',
      'Заслуживающий чего-то. Или такой, за который не стыдно.',
      'Deserving of something, or decent enough to be proud of.',
    ],
    [
      [
        '*godny* polecenia lokal',
        'заведение, которое стоит посоветовать',
        'a place worth recommending',
      ],
      ['*godne* warunki pracy', 'достойные условия труда', 'decent working conditions'],
      ['żyć na *godnym* poziomie', 'жить достойно', 'to have a decent standard of living'],
      ['człowiek *godny* zaufania', 'человек, заслуживающий доверия', 'a trustworthy person'],
      [
        'szukamy *godnego* następcy',
        'ищем достойного преемника',
        'we’re looking for a worthy successor',
      ],
    ],
    [
      [
        'Ten mechanik jest *godny* zaufania, od razu mówi, ile to będzie kosztować.',
        'Этому механику можно доверять: он сразу называет цену.',
        'This mechanic is trustworthy: he tells you the price straight away.',
      ],
      [
        'Sernik Szarlotki jest *godny* medalu, a przynajmniej drugiej porcji.',
        'Чизкейк Шарлотки достоин медали, ну или хотя бы второй порции.',
        'Szarlotka’s cheesecake deserves a medal, or at least a second helping.',
      ],
      [
        'Każdy ma prawo do *godnej* starości.',
        'Каждый имеет право на достойную старость.',
        'Everyone has a right to a dignified old age.',
      ],
    ],
    [
      ['*godny* uwagi', 'достойный внимания', 'noteworthy'],
      ['*godny* pożałowania', 'достойный сожаления', 'regrettable'],
    ],
    [
      'Достойный чего – родительный без предлога: godny uwagi.',
      'It takes a plain genitive: godny uwagi.',
    ]
  ),
  delikatny: page(
    [
      'Łatwo go uszkodzić albo urazić; o dotyku: lekki i łagodny.',
      'Его легко повредить или обидеть. А прикосновение – лёгкое и мягкое.',
      'Easy to damage or hurt. Of a touch: light and gentle.',
    ],
    [
      ['*delikatny* zapach', 'тонкий запах', 'a faint, delicate smell'],
      ['*delikatna* sprawa', 'деликатное дело', 'a delicate matter'],
      ['*delikatne* tkaniny', 'деликатные ткани', 'delicate fabrics'],
      ['*delikatnym* ruchem', 'осторожным движением', 'with a gentle movement'],
      ['bądź *delikatniejszy*', 'будь помягче', 'be gentler'],
    ],
    [
      [
        'Proszę prać ten szalik w programie do *delikatnych* tkanin.',
        'Стирайте этот шарф на деликатном режиме.',
        'Please wash this scarf on the delicates programme.',
      ],
      [
        'Dzejson ma wielkie dłonie, ale przy strzyżeniu grzywki jest *delikatny* jak motyl.',
        'У Джейсона огромные руки, но с чёлкой он нежен, как мотылёк.',
        'Dzejson has huge hands, but with a fringe he is as gentle as a butterfly.',
      ],
      [
        'To *delikatna* kwestia, porozmawiajmy o niej w cztery oczy.',
        'Это деликатный вопрос, давай обсудим его с глазу на глаз.',
        'It’s a delicate question, let’s talk about it in private.',
      ],
    ],
    [
      ['*delikatna* skóra', 'нежная кожа', 'sensitive skin'],
      ['*delikatny* temat', 'щекотливая тема', 'a touchy subject'],
    ]
  ),
  genialny: page(
    [
      'Niezwykle mądry albo bardzo udany.',
      'Необыкновенно умный или на редкость удачный.',
      'Extraordinarily clever, or remarkably good.',
    ],
    [
      ['*genialny* uczony', 'гениальный учёный', 'a brilliant scholar'],
      ['*genialna* myśl', 'гениальная мысль', 'a stroke of genius'],
      [
        '*genialne* w swojej prostocie',
        'гениально в своей простоте',
        'brilliant in its simplicity',
      ],
      ['film o *genialnym* dziecku', 'фильм о гениальном ребёнке', 'a film about a child genius'],
      ['jesteś *genialna*!', 'ты гений!', 'you’re a genius!'],
    ],
    [
      [
        'Chopin był *genialnym* kompozytorem i pianistą.',
        'Шопен был гениальным композитором и пианистом.',
        'Chopin was a brilliant composer and pianist.',
      ],
      [
        'Teodor wymyślił *genialny* system na skarpetki: wszystkie czarne.',
        'Теодор придумал гениальную систему для носков: все чёрные.',
        'Teodor invented a brilliant sock system: they’re all black.',
      ],
      [
        'Ten przepis jest *genialny*, robi się sam w piekarniku.',
        'Этот рецепт гениален: всё само готовится в духовке.',
        'This recipe is brilliant, it cooks itself in the oven.',
      ],
    ],
    [
      ['*genialny* pomysł', 'гениальная идея', 'a brilliant idea'],
      ['po prostu *genialny*', 'просто гениальный', 'simply brilliant'],
    ]
  ),
  medal: page(
    [
      'Metalowy krążek na wstążce za zwycięstwo albo zasługi.',
      'Металлический кружок на ленте за победу или заслуги.',
      'A metal disc on a ribbon for winning or for service.',
    ],
    [
      ['zdobyć *medal*', 'завоевать медаль', 'to win a medal'],
      ['walczyć o *medale*', 'бороться за медали', 'to compete for medals'],
      ['bez *medalu*', 'без медали', 'without a medal'],
      ['odznaczony *medalem*', 'награждённый медалью', 'awarded a medal'],
      ['osiem *medali*', 'восемь медалей', 'eight medals'],
    ],
    [
      [
        'Nasza sztafeta zdobyła brązowy *medal* na mistrzostwach Europy.',
        'Наша эстафетная команда взяла бронзу на чемпионате Европы.',
        'Our relay team won bronze at the European championships.',
      ],
      [
        'Teodor ma w domu *medal* za punktualność. Sam go sobie przyznał.',
        'У Теодора дома есть медаль за пунктуальность. Он сам себя наградил.',
        'Teodor has a medal for punctuality at home. He awarded it to himself.',
      ],
      [
        'Każdy *medal* ma dwie strony: praca jest blisko domu, ale płacą mniej.',
        'У каждой медали две стороны: работа рядом с домом, но платят меньше.',
        'There are two sides to every coin: the job is close to home, but it pays less.',
      ],
    ],
    [
      ['złoty *medal*', 'золотая медаль', 'a gold medal'],
      ['druga strona *medalu*', 'оборотная сторона медали', 'the other side of the coin'],
    ],
    [
      'Медаль по-польски мужского рода: ten złoty medal.',
      'Medal is masculine in Polish: złoty medal.',
    ]
  ),
  oskarżenie: page(
    [
      'Powiedzenie, że ktoś zrobił coś złego. W sądzie: zarzut przeciw komuś.',
      'Заявление, что кто-то сделал что-то плохое. В суде – обвинение.',
      'Saying that someone did something wrong. In court: the charge against them.',
    ],
    [
      ['bezpodstawne *oskarżenia*', 'безосновательные обвинения', 'groundless accusations'],
      ['akt *oskarżenia*', 'обвинительное заключение', 'an indictment'],
      ['fala *oskarżeń*', 'волна обвинений', 'a wave of accusations'],
      ['odpowiedzieć na *oskarżenie*', 'ответить на обвинение', 'to respond to an accusation'],
      ['wystąpić z *oskarżeniem*', 'выступить с обвинением', 'to make an accusation'],
    ],
    [
      [
        'Świadek odrzucił *oskarżenie*, że zmienił zeznania.',
        'Свидетель отверг обвинение в том, что изменил показания.',
        'The witness rejected the accusation that he had changed his testimony.',
      ],
      [
        'Zanim rzucisz *oskarżenie*, sprawdź, czy klucze nie leżą w twojej kieszeni.',
        'Прежде чем бросаться обвинениями, проверь, не лежат ли ключи у тебя в кармане.',
        'Before you throw accusations around, check whether the keys are in your own pocket.',
      ],
      [
        '*Oskarżenie* okazało się nieprawdziwe i gazeta przeprosiła.',
        'Обвинение оказалось ложным, и газета извинилась.',
        'The accusation turned out to be false and the newspaper apologised.',
      ],
    ],
    [
      ['*oskarżenie* o kradzież', 'обвинение в краже', 'a charge of theft'],
      ['wysunąć *oskarżenie*', 'выдвинуть обвинение', 'to bring a charge'],
    ],
    [
      'Обвинение в чём – oskarżenie o и винительный: o kradzież.',
      'An accusation of something takes o with the accusative: o kradzież.',
    ]
  ),
  telewizor: page(
    [
      'Urządzenie z ekranem, na którym ogląda się programy i filmy.',
      'Прибор с экраном, по которому смотрят передачи и фильмы.',
      'A machine with a screen for watching programmes and films.',
    ],
    [
      ['włączyć *telewizor*', 'включить телевизор', 'to switch on the TV'],
      ['pilot od *telewizora*', 'пульт от телевизора', 'the TV remote'],
      ['siedzieć przed *telewizorem*', 'сидеть перед телевизором', 'to sit in front of the TV'],
      [
        'oglądać mecz na dużym *telewizorze*',
        'смотреть матч на большом телевизоре',
        'to watch the match on a big TV',
      ],
      ['sklep pełen *telewizorów*', 'магазин, полный телевизоров', 'a shop full of TVs'],
    ],
    [
      [
        'Czy możesz ściszyć *telewizor*? Rozmawiam przez telefon.',
        'Можешь сделать телевизор потише? Я разговариваю по телефону.',
        'Can you turn the TV down? I’m on the phone.',
      ],
      [
        'Profesor nie ma *telewizora*, za to ma radio, którego nie umie wyłączyć.',
        'У профессора нет телевизора, зато есть радио, которое он не умеет выключать.',
        'The professor has no television, but he has a radio he doesn’t know how to switch off.',
      ],
      [
        'Na *telewizorze* stoi kwiatek, bo to jeszcze ten gruby model.',
        'На телевизоре стоит цветок: это ещё та старая толстая модель.',
        'There’s a pot plant on top of the TV: it’s one of the old fat ones.',
      ],
    ],
    [
      ['przed *telewizorem*', 'перед телевизором', 'in front of the TV'],
      ['*telewizor* gra', 'телевизор работает', 'the TV is on'],
    ],
    [
      '«По телевизору» обычно w telewizji: w telewizji mówili. А telewizor – сам прибор.',
      '“On TV” is usually w telewizji; a telewizor is the set itself.',
    ]
  ),
  urodzić: page(
    [
      'O matce: wydać dziecko na świat.',
      'О матери: произвести ребёнка на свет.',
      'Of a mother: to bring a child into the world.',
    ],
    [
      ['*urodzić* syna', 'родить сына', 'to give birth to a son'],
      ['ona *urodziła* bliźniaki', 'она родила двойню', 'she had twins'],
      ['kiedy *urodzisz*?', 'когда тебе рожать?', 'when are you due?'],
      ['*rodzi* w szpitalu', 'она рожает в больнице', 'she’s giving birth in hospital'],
      ['ta grusza dobrze *rodzi*', 'эта груша хорошо плодоносит', 'this pear tree bears well'],
    ],
    [
      [
        'Koleżanka z pracy *urodziła* w sobotę chłopca, składamy się na prezent.',
        'Коллега в субботу родила мальчика, мы скидываемся на подарок.',
        'My colleague had a boy on Saturday, we’re chipping in for a present.',
      ],
      [
        'Moja babcia *urodziła* pięcioro dzieci i pamięta imiona prawie wszystkich wnuków.',
        'Моя бабушка родила пятерых детей и помнит имена почти всех внуков.',
        'My grandma had five children and remembers the names of nearly all her grandchildren.',
      ],
      [
        'Ta stara jabłoń *rodzi* co roku tyle jabłek, że rozdajemy je całej ulicy.',
        'Эта старая яблоня каждый год даёт столько яблок, что мы раздаём их всей улице.',
        'This old apple tree bears so many apples every year that we give them away to the whole street.',
      ],
    ],
    [
      ['*urodzić* dziecko', 'родить ребёнка', 'to have a baby'],
      [
        'co się *urodziło*, chłopiec czy dziewczynka?',
        'кто родился, мальчик или девочка?',
        'is it a boy or a girl?',
      ],
    ],
    [
      '«Я родился» – urodziłem się (о женщине – urodziłam się), с się. Без się это «родил кого-то».',
      '“I was born” needs się: urodziłem się. Without it, you gave birth to somebody.',
    ]
  ),
  spojrzenie: page(
    [
      'Chwila, kiedy kierujesz na coś oczy. Także sposób widzenia sprawy.',
      'Миг, когда направляешь на что-то глаза. А ещё точка зрения.',
      'The moment you turn your eyes on something. Also a way of seeing a matter.',
    ],
    [
      ['rzucić *spojrzenie*', 'бросить взгляд', 'to cast a glance'],
      ['unikać czyjegoś *spojrzenia*', 'избегать чьего-то взгляда', 'to avoid somebody’s eyes'],
      ['poznać po *spojrzeniu*', 'узнать по взгляду', 'to tell from a look'],
      ['zmierzyć kogoś *spojrzeniem*', 'смерить кого-то взглядом', 'to look somebody up and down'],
      ['wymienili *spojrzenia*', 'они переглянулись', 'they exchanged glances'],
    ],
    [
      [
        'Wystarczyło jedno *spojrzenie* na rachunek i deser przestał mi smakować.',
        'Хватило одного взгляда на счёт, и десерт перестал казаться вкусным.',
        'One look at the bill and the dessert no longer tasted so good.',
      ],
      [
        'Przyda nam się świeże *spojrzenie* kogoś z zewnątrz.',
        'Нам пригодится свежий взгляд кого-то со стороны.',
        'We could do with a fresh pair of eyes from outside.',
      ],
      [
        'Pod *spojrzeniem* bibliotekarki nawet pan Rudek chrapie ciszej.',
        'Под взглядом библиотекаря даже Рудек храпит тише.',
        'Under the librarian’s gaze even Rudek snores more quietly.',
      ],
    ],
    [
      ['ukradkowe *spojrzenie*', 'взгляд украдкой', 'a furtive glance'],
      ['*spojrzenie* na świat', 'взгляд на мир', 'an outlook on the world'],
    ],
    [
      '«Любовь с первого взгляда» – miłość od pierwszego wejrzenia, а «на первый взгляд» – na pierwszy rzut oka.',
      '“Love at first sight” is miłość od pierwszego wejrzenia; “at first glance” is na pierwszy rzut oka.',
    ]
  ),
  korekta: page(
    [
      'Poprawianie błędów w tekście albo mała zmiana w planie czy liczbach.',
      'Исправление ошибок в тексте или небольшая поправка в планах и цифрах.',
      'Fixing mistakes in a text, or a small change to a plan or figures.',
    ],
    [
      ['oddać tekst do *korekty*', 'отдать текст на корректуру', 'to send a text for proofreading'],
      ['tekst po *korekcie*', 'текст после корректуры', 'a proofread text'],
      [
        'poprosić o *korektę* faktury',
        'попросить исправить счёт',
        'to ask for a corrected invoice',
      ],
      ['drobne *korekty* planu', 'мелкие поправки к плану', 'minor changes to the plan'],
      ['czekamy z *korektą*', 'мы пока не вносим правок', 'we’re holding off on corrections'],
    ],
    [
      [
        'Czy możesz zrobić *korektę* mojego podania przed wysłaniem?',
        'Можешь вычитать моё заявление перед отправкой?',
        'Could you proofread my application before I send it?',
      ],
      [
        'Na fakturze jest zły adres, proszę o *korektę*.',
        'В счёте неправильный адрес, исправьте, пожалуйста.',
        'The address on the invoice is wrong, please send a corrected one.',
      ],
      [
        'Teodor wprowadził do planu urlopu jeszcze dwanaście *korekt*.',
        'Теодор внёс в план отпуска ещё двенадцать поправок.',
        'Teodor made another twelve changes to the holiday plan.',
      ],
    ],
    [
      ['*korekta* tekstu', 'корректура текста', 'proofreading'],
      ['*korekta* cen', 'корректировка цен', 'a price adjustment'],
    ]
  ),
  platforma: page(
    [
      'Serwis w internecie albo płaska podniesiona powierzchnia.',
      'Интернет-сервис или плоская приподнятая площадка.',
      'An online service, or a flat raised surface.',
    ],
    [
      ['zalogować się na *platformę*', 'войти на платформу', 'to log in to a platform'],
      ['nowe *platformy* z filmami', 'новые сервисы с фильмами', 'new streaming services'],
      ['regulamin *platformy*', 'правила платформы', 'the platform’s terms'],
      ['wjechać na *platformie*', 'подняться на подъёмнике', 'to go up on a lift platform'],
      ['kilka różnych *platform*', 'несколько разных сервисов', 'several different platforms'],
    ],
    [
      [
        'Zadanie domowe proszę wysłać przez *platformę* do niedzieli.',
        'Домашнее задание отправьте через платформу до воскресенья.',
        'Please submit your homework through the platform by Sunday.',
      ],
      [
        'Płacimy za trzy *platformy* z serialami, a wieczorem i tak nie ma co oglądać.',
        'Мы платим за три сервиса с сериалами, а вечером всё равно нечего смотреть.',
        'We pay for three streaming services and there’s still nothing to watch in the evening.',
      ],
      [
        'Robotnik stał na *platformie* i mył okna na czwartym piętrze.',
        'Рабочий стоял на подъёмной платформе и мыл окна на пятом этаже.',
        'The workman stood on a platform washing the fourth-floor windows.',
      ],
    ],
    [
      ['*platforma* internetowa', 'интернет-платформа', 'an online platform'],
      ['*platforma* widokowa', 'смотровая площадка', 'a viewing platform'],
    ],
    [
      'Железнодорожная платформа по-польски peron, а не platforma.',
      'A railway platform is a peron, not a platforma.',
    ]
  ),
  ministerstwo: page(
    [
      'Główny urząd w kraju od jednej dziedziny, na przykład zdrowia.',
      'Главное государственное ведомство по одной области, например здравоохранению.',
      'The main government office for one area, such as health.',
    ],
    [
      ['pracować w *ministerstwie*', 'работать в министерстве', 'to work at a ministry'],
      ['rzecznik *ministerstwa*', 'пресс-секретарь министерства', 'a ministry spokesperson'],
      ['pismo do *ministerstwa*', 'письмо в министерство', 'a letter to the ministry'],
      ['przed *ministerstwem*', 'перед министерством', 'outside the ministry'],
      ['budynki *ministerstw*', 'здания министерств', 'ministry buildings'],
    ],
    [
      [
        '*Ministerstwo* Zdrowia przypomina o darmowych badaniach profilaktycznych.',
        'Министерство здравоохранения напоминает о бесплатных профилактических обследованиях.',
        'The health ministry is reminding people about free check-ups.',
      ],
      [
        'Teodor napisał do *ministerstwa* długi list o numeracji peronów.',
        'Теодор написал в министерство длинное письмо о нумерации платформ.',
        'Teodor wrote the ministry a long letter about platform numbering.',
      ],
      [
        'W *ministerstwie* powstaje projekt nowej ustawy o podatkach.',
        'В министерстве готовят проект нового закона о налогах.',
        'A new tax bill is being drafted at the ministry.',
      ],
    ],
    [
      ['*Ministerstwo* Edukacji', 'министерство образования', 'the ministry of education'],
      ['według *ministerstwa*', 'по данным министерства', 'according to the ministry'],
    ]
  ),
  domek: page(
    [
      'Mały dom, często letni albo dla jednej rodziny.',
      'Небольшой дом, часто дачный или на одну семью.',
      'A small house, often a holiday one or for one family.',
    ],
    [
      ['wynająć *domek*', 'снять домик', 'to rent a cabin'],
      ['*domek* na działce', 'дачный домик', 'a summer house on the allotment'],
      ['taras przed *domkiem*', 'терраса перед домиком', 'a terrace in front of the cabin'],
      ['mieszkać w *domku*', 'жить в своём домике', 'to live in a little house'],
      ['rząd *domków*', 'ряд домиков', 'a row of little houses'],
    ],
    [
      [
        'Latem śpimy w *domku* bez prądu i nikomu nie brakuje telewizji.',
        'Летом мы спим в домике без электричества, и никому не нужен телевизор.',
        'In summer we sleep in a cabin with no electricity, and nobody misses TV.',
      ],
      [
        'Rodzice marzą o *domku* z ogródkiem pod miastem.',
        'Родители мечтают о домике с садом за городом.',
        'My parents dream of a little house with a garden just outside town.',
      ],
      [
        'Dzieci zbudowały *domek* z koców i żądają czynszu za wejście.',
        'Дети построили домик из одеял и требуют плату за вход.',
        'The children have built a house out of blankets and are charging rent to get in.',
      ],
    ],
    [
      ['*domek* letniskowy', 'дачный домик', 'a holiday cottage'],
      ['*domek* dla lalek', 'кукольный домик', 'a doll’s house'],
    ],
    [
      'Дача как участок – działka, а домик на нём – domek.',
      'The allotment is a działka; the hut on it is a domek.',
    ]
  ),
  odnośnie: page(
    [
      'Urzędowe „w sprawie”. Łączy się z „do” i dopełniaczem.',
      'Деловое «по поводу»: так пишут в письмах и говорят по телефону.',
      'An official-sounding “about”, used in letters and on the phone.',
    ],
    [
      ['*odnośnie* do umowy', 'что касается договора', 'with regard to the contract'],
      ['pytanie *odnośnie* do ceny', 'вопрос по поводу цены', 'a question about the price'],
      [
        '*odnośnie* do tego mam uwagę',
        'по этому поводу у меня есть замечание',
        'I have a comment on that',
      ],
      [
        'informacje *odnośnie* do terminu',
        'информация относительно срока',
        'information about the date',
      ],
      ['uwagi *odnośnie* do projektu', 'замечания по проекту', 'comments on the project'],
    ],
    [
      [
        'Piszę *odnośnie* do faktury z zeszłego miesiąca.',
        'Пишу по поводу счёта за прошлый месяц.',
        'I’m writing about last month’s invoice.',
      ],
      [
        'Czy są jakieś pytania *odnośnie* do regulaminu?',
        'Есть вопросы по правилам?',
        'Are there any questions about the rules?',
      ],
      [
        '*Odnośnie* do sernika decyzja zapadła: ostatni kawałek dla Szarlotki.',
        'Что касается чизкейка, решение принято: последний кусок – Шарлотке.',
        'As regards the cheesecake, a decision has been made: the last slice goes to Szarlotka.',
      ],
    ],
    [
      ['*odnośnie* do czegoś', 'относительно чего-то', 'with reference to something'],
      ['*odnośnie* do pana pytania', 'по поводу вашего вопроса', 'regarding your question'],
    ],
    [
      'Правильно с do: odnośnie do umowy. Без do (odnośnie umowy) говорят часто, но это считается ошибкой.',
      'The correct form has do: odnośnie do umowy. You will often hear odnośnie umowy, but it counts as a mistake.',
    ]
  ),
  aktywny: page(
    [
      'Dużo robi i chętnie bierze w czymś udział.',
      'Много делает и охотно во всём участвует.',
      'Does a lot and is keen to take part.',
    ],
    [
      ['*aktywny* wypoczynek', 'активный отдых', 'an active holiday'],
      [
        'być *aktywnym* członkiem klubu',
        'быть активным членом клуба',
        'to be an active club member',
      ],
      ['*aktywna* karta', 'действующая карта', 'an activated card'],
      ['*aktywni* mieszkańcy', 'активные жители', 'active residents'],
      ['teraz jest *aktywniejszy*', 'теперь он стал активнее', 'he is more active now'],
    ],
    [
      [
        'Na urlopie wolimy *aktywny* wypoczynek: rowery i kajaki.',
        'В отпуске мы предпочитаем активный отдых: велосипеды и байдарки.',
        'On holiday we prefer to be active: bikes and kayaks.',
      ],
      [
        'Link jest *aktywny* przez dwadzieścia cztery godziny.',
        'Ссылка действует двадцать четыре часа.',
        'The link stays active for twenty-four hours.',
      ],
      [
        'Pan Rudek bywa *aktywny* na forum osiedlowym, głównie o północy.',
        'Рудек бывает активен на форуме нашего района, в основном в полночь.',
        'Rudek can be very active on the estate forum, mostly at midnight.',
      ],
    ],
    [
      ['*aktywny* udział', 'активное участие', 'active participation'],
      ['*aktywny* zawodowo', 'работающий', 'in employment'],
    ]
  ),
  zabronić: page(
    [
      'Powiedzieć, że czegoś nie wolno.',
      'Сказать, что чего-то делать нельзя.',
      'To say that something is not allowed.',
    ],
    [
      ['*zabronić* palenia', 'запретить курить', 'to ban smoking'],
      ['nikt ci nie *zabroni*', 'никто тебе не запретит', 'nobody will stop you'],
      [
        'regulamin *zabrania* grillowania',
        'правила запрещают жарить на гриле',
        'the rules forbid barbecues',
      ],
      ['*zabraniam* ci tego', 'я тебе это запрещаю', 'I forbid you to do it'],
      [
        'mama *zabroniła* psu wchodzić na kanapę',
        'мама запретила псу залезать на диван',
        'Mum banned the dog from the sofa',
      ],
    ],
    [
      [
        'Regulamin basenu *zabrania* skakania do płytkiej wody.',
        'Правила бассейна запрещают прыгать в мелкую воду.',
        'The pool rules forbid jumping into shallow water.',
      ],
      [
        'Nie można *zabronić* sąsiadce śpiewać w dzień.',
        'Нельзя запретить соседке петь днём.',
        'You can’t ban the neighbour from singing during the day.',
      ],
      [
        'Bibliotekarka *zabroniła* profesorowi jeść nad starymi mapami, więc je pod stołem.',
        'Библиотекарша запретила профессору есть над старыми картами, поэтому он ест под столом.',
        'The librarian has forbidden the professor to eat over the old maps, so he eats under the table.',
      ],
    ],
    [
      ['surowo *zabronić*', 'строго запретить', 'to strictly forbid'],
      ['*zabronić* wstępu', 'запретить вход', 'to refuse entry'],
    ],
    [
      'Кому – дательный, чего – родительный или инфинитив: zabronić dziecku słodyczy.',
      'The person is dative, the thing genitive or an infinitive.',
    ]
  ),
  nudny: page(
    [
      'Taki, przy którym nic się nie dzieje i chce się spać.',
      'Такой, что ничего не происходит и тянет в сон.',
      'So dull that nothing seems to happen and you want to sleep.',
    ],
    [
      ['*nudny* jak flaki z olejem', 'скучный до зевоты', 'as dull as ditchwater'],
      ['*nudna* praca', 'скучная работа', 'a boring job'],
      ['*nudne* zebranie', 'скучное собрание', 'a dull meeting'],
      ['nie bądź *nudny*', 'не будь занудой', 'don’t be boring'],
      [
        'odcinek *nudniejszy* niż poprzedni',
        'серия скучнее предыдущей',
        'an episode duller than the last',
      ],
    ],
    [
      [
        'Niedziela bez planów wcale nie jest *nudna*.',
        'Воскресенье без планов вовсе не скучное.',
        'A Sunday with no plans isn’t boring at all.',
      ],
      [
        'Teodor uważa, że urlop bez planu jest *nudny*, więc planuje nawet drzemki.',
        'Теодор считает, что отпуск без плана скучен, поэтому планирует даже дневной сон.',
        'Teodor thinks a holiday without a plan is boring, so he schedules even his naps.',
      ],
      [
        'Przepraszam za *nudne* pytanie: gdzie tu jest toaleta?',
        'Простите за скучный вопрос: где тут туалет?',
        'Sorry for the dull question: where’s the toilet?',
      ],
    ],
    [
      ['śmiertelnie *nudny*', 'смертельно скучный', 'deadly dull'],
      ['*nudny* typ', 'зануда', 'a bore'],
    ],
    [
      '«Мне скучно» – nudzę się или nudzi mi się. Jestem nudny – это «я скучный человек».',
      '“I’m bored” is nudzę się; jestem nudny means “I’m boring”.',
    ]
  ),
  cierpienie: page(
    [
      'Silny ból ciała albo duszy, który długo trwa.',
      'Сильная и долгая боль, телесная или душевная.',
      'Strong, lasting pain of body or mind.',
    ],
    [
      ['ulżyć komuś w *cierpieniu*', 'облегчить чьи-то страдания', 'to ease somebody’s suffering'],
      ['przyczyna *cierpienia*', 'причина страданий', 'the cause of suffering'],
      ['pełne *cierpień* życie', 'жизнь, полная страданий', 'a life full of suffering'],
      ['z *cierpieniem* w oczach', 'со страданием в глазах', 'with pain in one’s eyes'],
      ['oszczędzić komuś *cierpień*', 'избавить кого-то от мучений', 'to spare somebody suffering'],
    ],
    [
      [
        'Ta powieść opowiada o *cierpieniu* po rozstaniu i o powrocie do życia.',
        'Этот роман о страдании после расставания и о возвращении к жизни.',
        'The novel is about the pain of a break-up and coming back to life.',
      ],
      [
        'Ta maść ma zmniejszyć *cierpienie* psa, którego osa użądliła w nos.',
        'Эта мазь должна облегчить мучения пса, которого оса ужалила в нос.',
        'This ointment should ease the misery of a dog that a wasp stung on the nose.',
      ],
      [
        'Dobre lekarstwa potrafią zmniejszyć *cierpienie*.',
        'Хорошие лекарства способны уменьшить страдания.',
        'Good medicines can reduce suffering.',
      ],
    ],
    [
      ['fizyczne *cierpienie*', 'физические страдания', 'physical suffering'],
      ['znosić *cierpienie*', 'переносить страдания', 'to endure suffering'],
    ]
  ),
  poznanie: page(
    [
      'To, że ktoś lub coś staje się ci znane.',
      'Когда кто-то или что-то становится тебе знакомым.',
      'The process of someone or something becoming known to you.',
    ],
    [
      [
        'okazja do *poznania* ludzi',
        'возможность познакомиться с людьми',
        'a chance to meet people',
      ],
      ['przy bliższym *poznaniu*', 'при ближайшем знакомстве', 'on closer acquaintance'],
      ['nie do *poznania*', 'не узнать', 'unrecognisable'],
      ['przed *poznaniem* męża', 'до знакомства с мужем', 'before meeting my husband'],
      ['*poznanie* świata', 'познание мира', 'getting to know the world'],
    ],
    [
      [
        'Po remoncie kuchnia jest nie do *poznania*.',
        'После ремонта кухню не узнать.',
        'After the renovation the kitchen is unrecognisable.',
      ],
      [
        'Przy bliższym *poznaniu* pan Rudek okazuje się miły, byle po drzemce.',
        'При ближайшем знакомстве Рудек оказывается милым, если успел вздремнуть.',
        'On closer acquaintance Rudek turns out to be nice, as long as he’s had his nap.',
      ],
      [
        'Kurs daje szansę na *poznanie* kultury, nie tylko gramatyki.',
        'Курс даёт возможность познакомиться с культурой, а не только с грамматикой.',
        'The course is a chance to get to know the culture, not just the grammar.',
      ],
    ],
    [
      ['*poznanie* samego siebie', 'самопознание', 'self-knowledge'],
      [
        'zmienić się nie do *poznania*',
        'измениться до неузнаваемости',
        'to change beyond recognition',
      ],
    ],
    [
      'Poznań – город, poznanie – знакомство. «Познакомиться с кем-то» чаще всего poznać kogoś.',
      'Poznań is a city; poznanie is getting to know.',
    ]
  ),
  wołać: page(
    [
      'Głośno mówić do kogoś, żeby przyszedł albo zwrócił uwagę.',
      'Громко обращаться к кому-то, чтобы тот подошёл или обратил внимание.',
      'To speak loudly to someone so that they come or take notice.',
    ],
    [
      ['*wołać* o pomoc', 'звать на помощь', 'to call for help'],
      ['*zawołaj* dzieci', 'позови детей', 'call the children'],
      ['*wołali* nas z podwórka', 'нас звали со двора', 'they were calling us from the yard'],
      [
        'pies przybiega, gdy go *wołam*',
        'собака прибегает, когда я её зову',
        'the dog comes when I call it',
      ],
      ['*zawołam* kelnera', 'я позову официанта', 'I’ll call the waiter'],
    ],
    [
      [
        'Kiedy kolacja będzie gotowa, *zawołam* cię z balkonu.',
        'Когда ужин будет готов, я позову тебя с балкона.',
        'When supper’s ready I’ll call you in from the balcony.',
      ],
      [
        'Bociana *woła* kota wysokim sopranem i przybiegają trzy obce.',
        'Бочана зовёт кота высоким сопрано, и прибегают три чужих.',
        'Bociana calls her cat in a high soprano, and three strange ones come running.',
      ],
      [
        'Czy ktoś mnie przed chwilą *wołał*?',
        'Меня кто-то только что звал?',
        'Did somebody call me a moment ago?',
      ],
    ],
    [
      ['*wołać* po imieniu', 'звать по имени', 'to call by name'],
      ['*wołać* na obiad', 'звать обедать', 'to call to dinner'],
    ],
    [
      '«Звать» в смысле имени – nazywać się: jak się nazywasz? А wołać – звать голосом.',
      'To be called something is nazywać się; wołać is to call out to someone.',
    ]
  ),
  obrońca: page(
    [
      'Ktoś, kto broni: w sądzie, w drużynie albo słabszych.',
      'Тот, кто защищает: в суде, в команде или слабых.',
      'Someone who defends: in court, in a team, or the weak.',
    ],
    [
      ['*obrońca* z urzędu', 'адвокат по назначению', 'a court-appointed lawyer'],
      ['rozmawiać z *obrońcą*', 'поговорить с защитником', 'to talk to the defence counsel'],
      ['*obrońcy* przyrody', 'защитники природы', 'nature conservationists'],
      ['protest *obrońców* parku', 'протест защитников парка', 'a protest by the park’s defenders'],
      ['minąć dwóch *obrońców*', 'обойти двух защитников', 'to get past two defenders'],
    ],
    [
      [
        'Sąd wyznaczył mu *obrońcę*, bo nie stać go było na adwokata.',
        'Суд назначил ему защитника, потому что на адвоката у него не было денег.',
        'The court gave him a defence lawyer because he couldn’t afford one.',
      ],
      [
        'Karolina znalazła w domu *obrońcę* zwierząt: córka nie pozwala łapać pająków.',
        'Каролина обнаружила дома защитника животных: дочь не даёт ловить пауков.',
        'Karolina has found an animal rights defender at home: her daughter won’t let anyone catch spiders.',
      ],
      [
        '*Obrońca* podał piłkę do bramkarza.',
        'Защитник отдал мяч вратарю.',
        'The defender passed the ball back to the goalkeeper.',
      ],
    ],
    [
      ['*obrońca* praw zwierząt', 'защитник прав животных', 'an animal rights campaigner'],
      ['lewy *obrońca*', 'левый защитник', 'a left back'],
    ],
    [
      'Мужское слово на -a: ten obrońca, мн. ч. obrońcy, а в единственном склоняется как женское: obrońcę.',
      'Masculine but ending in -a: ten obrońca, accusative obrońcę.',
    ]
  ),
  towarzyszyć: page(
    [
      'Być obok kogoś, iść z nim albo dziać się razem z czymś.',
      'Быть рядом с кем-то, идти вместе или происходить одновременно с чем-то.',
      'To be beside someone, go with them, or happen along with something.',
    ],
    [
      [
        '*towarzyszyć* komuś w podróży',
        'сопровождать кого-то в поездке',
        'to travel with somebody',
      ],
      ['*towarzyszy* mi pies', 'со мной идёт пёс', 'my dog keeps me company'],
      [
        'koncertom *towarzyszą* wystawy',
        'концерты сопровождаются выставками',
        'the concerts come with exhibitions',
      ],
      ['stres mu *towarzyszył*', 'стресс не отпускал его', 'stress went with him'],
      [
        '*towarzyszyłam* jej na koncercie',
        'я составила ей компанию на концерте',
        'I went to the concert with her',
      ],
    ],
    [
      [
        'Na egzaminie *towarzyszyło* mi uczucie, że nie wyłączyłam żelazka.',
        'На экзамене меня не покидало чувство, что я не выключила утюг.',
        'All through the exam I had the feeling I’d left the iron on.',
      ],
      [
        'Czy będzie mi pan *towarzyszył* przy kolacji?',
        'Не составите ли мне компанию за ужином?',
        'Would you join me for dinner?',
      ],
      [
        'Festiwalowi *towarzyszą* warsztaty dla dzieci.',
        'Фестиваль сопровождается мастер-классами для детей.',
        'Workshops for children run alongside the festival.',
      ],
    ],
    [
      ['*towarzyszyć* komuś w drodze', 'быть с кем-то в пути', 'to go along with somebody'],
      ['temu *towarzyszy* ryzyko', 'это сопряжено с риском', 'it carries a risk'],
    ],
    [
      'Кому – дательный: towarzyszyć mamie, а не «с мамой»; сопровождают не кого, а кому.',
      'It takes the dative: towarzyszyć mamie.',
    ]
  ),
  wpuścić: page(
    [
      'Pozwolić komuś wejść do środka.',
      'Позволить кому-то войти внутрь.',
      'To allow someone to come inside.',
    ],
    [
      ['*wpuścić* kota do domu', 'впустить кота в дом', 'to let the cat in'],
      ['ochrona nie *wpuściła* go', 'охрана его не пустила', 'security wouldn’t let him in'],
      ['*wpuść* mnie', 'впусти меня', 'let me in'],
      ['nie *wpuszczamy* po dziesiątej', 'после десяти не впускаем', 'no entry after ten'],
      ['*wpuść* świeżego powietrza', 'впусти свежего воздуха', 'let some fresh air in'],
    ],
    [
      [
        'Proszę nie *wpuszczać* na klatkę obcych osób.',
        'Не впускайте, пожалуйста, посторонних в подъезд.',
        'Please don’t let strangers into the stairwell.',
      ],
      [
        'Portier *wpuścił* nas do sali dopiero wtedy, gdy pokazaliśmy bilety.',
        'Вахтёр впустил нас в зал, только когда мы показали билеты.',
        'The doorman let us into the hall only when we showed our tickets.',
      ],
      [
        'Dzejson *wpuszcza* do salonu psy klientów, ale żaden jeszcze nie chciał strzyżenia.',
        'Джейсон пускает в салон собак клиентов, но ни одна пока не захотела стричься.',
        'Dzejson lets clients’ dogs into the salon, but none has wanted a haircut yet.',
      ],
    ],
    [
      ['*wpuścić* do środka', 'впустить внутрь', 'to let inside'],
      [
        '*wpuścić* kogoś w maliny',
        'подвести, обмануть кого-то',
        'to lead somebody up the garden path',
      ],
    ]
  ),
  niezależny: page(
    [
      'Taki, który sobie radzi i nikt nim nie steruje.',
      'Такой, что справляется сам и никем не управляется.',
      'Someone who manages alone and isn’t controlled by others.',
    ],
    [
      ['*niezależny* finansowo', 'финансово независимый', 'financially independent'],
      ['*niezależna* gazeta', 'независимая газета', 'an independent newspaper'],
      ['*niezależne* sądy', 'независимые суды', 'independent courts'],
      [
        'opinia *niezależnego* eksperta',
        'мнение независимого эксперта',
        'an independent expert’s view',
      ],
      [
        'z przyczyn *niezależnych* od nas',
        'по не зависящим от нас причинам',
        'for reasons beyond our control',
      ],
    ],
    [
      [
        'Pociąg spóźnił się z przyczyn *niezależnych* od przewoźnika.',
        'Поезд опоздал по причинам, не зависящим от перевозчика.',
        'The train was late for reasons beyond the carrier’s control.',
      ],
      [
        'Teodor jest tak *niezależny*, że nie pyta o drogę, tylko chodzi z trzema mapami.',
        'Теодор настолько самостоятелен, что не спрашивает дорогу, а ходит с тремя картами.',
        'Teodor is so independent that he never asks the way but carries three maps.',
      ],
      [
        'Chcę być *niezależna* od rozkładu jazdy, więc kupiłam rower.',
        'Я хочу не зависеть от расписания, поэтому купила велосипед.',
        'I want to be independent of timetables, so I’ve bought a bike.',
      ],
    ],
    [
      ['*niezależny* od pogody', 'не зависящий от погоды', 'weather-independent'],
      ['*niezależne* źródła', 'независимые источники', 'independent sources'],
    ],
    [
      'Независимый от кого – od и родительный: od rodziców. «Независимо от» – niezależnie od.',
      'Independent of is niezależny od with the genitive.',
    ]
  ),
  pasażer: page(
    [
      'Ktoś, kto jedzie albo leci, ale sam nie prowadzi.',
      'Тот, кто едет или летит, но не управляет сам.',
      'Someone who travels in a vehicle without driving it.',
    ],
    [
      ['miejsce dla *pasażera*', 'пассажирское место', 'the passenger seat'],
      [
        '*pasażerowie* proszeni są o zajęcie miejsc',
        'просим пассажиров занять свои места',
        'passengers are asked to take their seats',
      ],
      ['informacja dla *pasażerów*', 'информация для пассажиров', 'passenger information'],
      ['pomóc *pasażerowi*', 'помочь пассажиру', 'to help a passenger'],
      ['z dwoma *pasażerami*', 'с двумя пассажирами', 'with two passengers'],
    ],
    [
      [
        '*Pasażerowie* lotu do Gdańska proszeni są do bramki numer trzy.',
        'Пассажиров рейса в Гданьск просят пройти к выходу номер три.',
        'Passengers for the Gdańsk flight are asked to go to gate three.',
      ],
      [
        'Profesor to idealny *pasażer*: nie narzeka, bo nie zauważa, że minął swoją stację.',
        'Профессор – идеальный пассажир: не жалуется, потому что не замечает, что проехал свою станцию.',
        'The professor is the ideal passenger: he never complains, since he doesn’t notice he’s missed his stop.',
      ],
      [
        'Taksówkarz zna rozwiązanie każdego problemu i opowiada o nim każdemu *pasażerowi*.',
        'Таксист знает решение любой проблемы и рассказывает о нём каждому пассажиру.',
        'The taxi driver knows the solution to every problem and tells every passenger about it.',
      ],
    ],
    [
      ['*pasażer* na gapę', 'безбилетник, заяц', 'a fare dodger'],
      ['prawa *pasażera*', 'права пассажира', 'passenger rights'],
    ],
    [
      'Во множественном – pasażerowie. «Заяц», то есть безбилетник, – pasażer na gapę.',
      'The plural is pasażerowie; a fare dodger is a pasażer na gapę.',
    ]
  ),
  reguła: page(
    [
      'Ustalona zasada albo to, jak coś zazwyczaj bywa.',
      'Установленное правило или то, как обычно бывает.',
      'A set rule, or the way things usually go.',
    ],
    [
      ['*reguły* gry', 'правила игры', 'the rules of the game'],
      ['trzymać się *reguł*', 'придерживаться правил', 'to stick to the rules'],
      ['pamiętać o tej *regule*', 'помнить об этом правиле', 'to remember this rule'],
      ['ustalić jedną *regułę*', 'установить одно правило', 'to set one rule'],
    ],
    [
      [
        'Z *reguły* wstaję o siódmej, także w sobotę, niestety.',
        'Как правило, я встаю в семь, и в субботу тоже, увы.',
        'As a rule I get up at seven, on Saturdays too, sadly.',
      ],
      [
        'Brak kolejki w tej cukierni to nie *reguła*, tylko remont.',
        'Отсутствие очереди в этой кондитерской – не правило, а ремонт.',
        'No queue at this cake shop isn’t the norm, it’s a refit.',
      ],
      [
        'Zanim zaczniemy, wyjaśnię wam *reguły* gry.',
        'Прежде чем начнём, объясню вам правила игры.',
        'Before we start, I’ll explain the rules of the game.',
      ],
    ],
    [
      ['wyjątek od *reguły*', 'исключение из правила', 'an exception to the rule'],
      ['z *reguły*', 'обычно', 'usually'],
    ],
    [
      '«Как правило» – z reguły. Правила на табличке или в законе – чаще przepisy или regulamin.',
      '“As a rule” is z reguły; written regulations are przepisy or a regulamin.',
    ]
  ),
  wyjaśnienie: page(
    [
      'Słowa, które mówią, dlaczego tak jest albo o co chodzi.',
      'Слова, которые объясняют, почему так и в чём дело.',
      'Words that tell why something is so or what it’s about.',
    ],
    [
      ['prosić o *wyjaśnienie*', 'просить объяснений', 'to ask for an explanation'],
      ['bez słowa *wyjaśnienia*', 'без единого объяснения', 'without a word of explanation'],
      ['złożyć *wyjaśnienia*', 'дать объяснения', 'to give a statement'],
      ['po *wyjaśnieniach*', 'после объяснений', 'after the explanations'],
      ['czekać z *wyjaśnieniem*', 'не спешить с объяснением', 'to hold off explaining'],
    ],
    [
      [
        'Po *wyjaśnieniach* pani z okienka wszystko stało się jasne.',
        'После объяснений сотрудницы из окошка всё стало ясно.',
        'Once the woman at the counter explained, it all became clear.',
      ],
      [
        'Profesor ma *wyjaśnienie* na wszystko, także na skarpetkę w zamrażalniku.',
        'У профессора есть объяснение всему, даже носку в морозилке.',
        'The professor has an explanation for everything, even the sock in the freezer.',
      ],
      [
        'Kierownik poprosił mnie o pisemne *wyjaśnienie* spóźnienia.',
        'Начальник попросил меня письменно объяснить опоздание.',
        'My manager asked me for a written explanation of why I was late.',
      ],
    ],
    [
      ['proste *wyjaśnienie*', 'простое объяснение', 'a simple explanation'],
      ['należy mi się *wyjaśnienie*', 'я имею право на объяснение', 'I’m owed an explanation'],
    ]
  ),
  salon: page(
    [
      'Największy pokój w mieszkaniu, w którym siedzi się z gośćmi. Także elegancki sklep albo zakład, np. fryzjerski.',
      'Большая комната, где принимают гостей, или салон с услугами.',
      'The main room for sitting with guests, or a shop offering services.',
    ],
    [
      ['urządzić *salon*', 'обставить гостиную', 'to furnish the living room'],
      ['kanapa do *salonu*', 'диван в гостиную', 'a sofa for the living room'],
      ['*salon* fryzjerski', 'парикмахерская', 'a hairdresser’s'],
      ['przed *salonem*', 'перед салоном', 'outside the salon'],
      ['trzy *salony* samochodowe', 'три автосалона', 'three car showrooms'],
    ],
    [
      [
        'Dzejson otworzył własny *salon* i nad drzwiami powiesił zdjęcie swojego bicepsa.',
        'Джейсон открыл свой салон и повесил над дверью фото своего бицепса.',
        'Dzejson opened his own salon and hung a photo of his biceps over the door.',
      ],
      [
        'Goście siedzą w *salonie*, a ciekawe rzeczy dzieją się w kuchni.',
        'Гости сидят в гостиной, а всё интересное происходит на кухне.',
        'The guests sit in the living room, but the interesting things happen in the kitchen.',
      ],
      [
        'Telefon kupiłem w *salonie* w centrum handlowym.',
        'Телефон я купил в салоне в торговом центре.',
        'I bought the phone at a shop in the shopping centre.',
      ],
    ],
    [
      ['*salon* kosmetyczny', 'салон красоты', 'a beauty salon'],
      ['*salon* z aneksem', 'гостиная с кухонной нишей', 'a living room with a kitchenette'],
    ]
  ),
  miasteczko: page(
    [
      'Małe miasto, gdzie prawie wszyscy się znają.',
      'Маленький город, где почти все друг друга знают.',
      'A small town where almost everybody knows everybody.',
    ],
    [
      ['mieszkać w *miasteczku*', 'жить в городке', 'to live in a small town'],
      ['rynek *miasteczka*', 'площадь городка', 'the town square'],
      ['za *miasteczkiem*', 'за городком', 'beyond the town'],
      ['małe *miasteczka* na południu', 'городки на юге', 'small towns in the south'],
      ['mieszkańcy *miasteczek*', 'жители городков', 'small-town residents'],
    ],
    [
      [
        'Po drodze zatrzymaliśmy się w *miasteczku* na obiad i zostaliśmy do wieczora.',
        'По дороге мы остановились в городке пообедать и остались до вечера.',
        'On the way we stopped in a small town for lunch and stayed till evening.',
      ],
      [
        'Do *miasteczka* przyjechał cyrk, więc Bociana śpiewała do pustej sali.',
        'В городок приехал цирк, так что Бочана пела перед пустым залом.',
        'The circus came to town, so Bociana sang to an empty hall.',
      ],
      [
        '*Miasteczko* studenckie jest dwa przystanki stąd.',
        'Студенческий городок в двух остановках отсюда.',
        'The student campus is two stops from here.',
      ],
    ],
    [
      ['*miasteczko* studenckie', 'студенческий городок', 'a student campus'],
      ['urocze *miasteczko*', 'очаровательный городок', 'a charming little town'],
    ]
  ),
  'różnić się': page(
    [
      'Być innym niż ktoś lub coś.',
      'Быть не таким, как кто-то или что-то другое.',
      'To be unlike someone or something else.',
    ],
    [
      ['*różnić się* od brata', 'отличаться от брата', 'to differ from your brother'],
      ['*różnimy się* charakterem', 'у нас разные характеры', 'we have different characters'],
      [
        'ceny w sklepach *się różnią*',
        'цены в магазинах разные',
        'prices differ from shop to shop',
      ],
      ['czym *się różni*?', 'чем отличается?', 'what’s the difference?'],
      [
        'zawsze *się różnili* w poglądach',
        'они всегда расходились во взглядах',
        'they always disagreed',
      ],
    ],
    [
      [
        'Czym *różni się* kompot od soku?',
        'Чем компот отличается от сока?',
        'How is compote different from juice?',
      ],
      [
        'Szarlotka i Bociana *różnią się* we wszystkim, a jednak codziennie piją razem herbatę.',
        'Шарлотка и Бочана во всём разные, но каждый день вместе пьют чай.',
        'Szarlotka and Bociana differ in everything, yet they have tea together every day.',
      ],
      [
        'Zdjęcie w ofercie *różniło się* od mieszkania oknami i ścianami.',
        'Фото в объявлении отличалось от квартиры окнами и стенами.',
        'The photo in the advert differed from the flat in its windows and walls.',
      ],
    ],
    [
      ['*różnić się* od siebie', 'отличаться друг от друга', 'to differ from each other'],
      ['*różnić się* czymś', 'отличаться чем-то', 'to differ in something'],
    ],
    [
      'Отличаться от чего – od, чем – творительный без предлога: różnią się ceną.',
      'Differ from takes od; differ in takes a plain instrumental: różnią się ceną.',
    ]
  ),
  odbiór: page(
    [
      'Zabranie czegoś, co na ciebie czeka. Też jakość sygnału.',
      'Когда забираешь то, что тебя ждёт. А ещё приём сигнала.',
      'Picking up something that is waiting for you. Also how well a signal comes through.',
    ],
    [
      ['*odbiór* paszportu', 'получение паспорта', 'collecting a passport'],
      ['gotowe do *odbioru*', 'готово к выдаче', 'ready for collection'],
      ['płatność przy *odbiorze*', 'оплата при получении', 'payment on delivery'],
      ['przed *odbiorem*', 'перед получением', 'before collection'],
      ['słaby *odbiór*', 'плохой приём', 'poor reception'],
    ],
    [
      [
        'Paczka czeka na *odbiór* w automacie pod sklepem.',
        'Посылка ждёт в постамате у магазина.',
        'The parcel is waiting in the locker by the shop.',
      ],
      [
        'Przy *odbiorze* mieszkania Teodor sprawdził każde gniazdko i dwa razy drzwi.',
        'При приёмке квартиры Теодор проверил каждую розетку и дважды дверь.',
        'When taking over the flat, Teodor checked every socket and the door twice.',
      ],
      [
        'W piwnicy radio nie ma *odbioru*, więc pan Rudek tam odpoczywa.',
        'В подвале радио не ловит, поэтому Рудек там отдыхает.',
        'The radio gets no reception in the cellar, so Rudek rests there.',
      ],
    ],
    [
      ['*odbiór* osobisty', 'самовывоз', 'collection in person'],
      ['punkt *odbioru*', 'пункт выдачи', 'a pick-up point'],
    ],
    [
      'Самовывоз – odbiór osobisty. «Отбор» (выбор лучших) – wybór или selekcja.',
      'Odbiór is collection, not selection.',
    ]
  ),
  wtorek: page(
    [
      'Drugi dzień tygodnia, po poniedziałku.',
      'Второй день недели, после понедельника.',
      'The second day of the week, after Monday.',
    ],
    [
      ['we *wtorek*', 'во вторник', 'on Tuesday'],
      ['od *wtorku*', 'со вторника', 'from Tuesday on'],
      ['przed *wtorkiem*', 'до вторника', 'before Tuesday'],
      ['w każdy *wtorek*', 'каждый вторник', 'every Tuesday'],
      ['chodzę tam we *wtorki*', 'я хожу туда по вторникам', 'I go there on Tuesdays'],
    ],
    [
      [
        'We *wtorek* mam dentystę, więc w poniedziałek nie jem cukierków, na wszelki wypadek.',
        'Во вторник у меня стоматолог, так что в понедельник я на всякий случай не ем конфет.',
        'I’m seeing the dentist on Tuesday, so on Monday I’m skipping sweets, just in case.',
      ],
      [
        'Śmieci zabierają w każdy *wtorek* rano.',
        'Мусор вывозят каждый вторник утром.',
        'The rubbish is collected every Tuesday morning.',
      ],
      [
        'Karolina ma we *wtorki* audycję o świcie i mówi jeszcze zaspanym głosem.',
        'У Каролины по вторникам эфир на рассвете, и она говорит ещё сонным голосом.',
        'On Tuesdays Karolina is on air at dawn and her voice is still half asleep.',
      ],
    ],
    [
      ['w przyszły *wtorek*', 'в следующий вторник', 'next Tuesday'],
      ['z *wtorku* na środę', 'в ночь со вторника на среду', 'on Tuesday night'],
    ],
    [
      '«Во вторник» – we wtorek. Перед w или f с согласной предлог w превращается в we: we wtorek, we Wrocławiu, we Francji.',
      'Before w or f plus a consonant w becomes we: we wtorek, we Wrocławiu, we Francji.',
    ]
  ),
  dama: page(
    [
      'Elegancka i dobrze wychowana kobieta. Także karta do gry.',
      'Элегантная и воспитанная женщина. А ещё игральная карта.',
      'An elegant, well-mannered woman. Also a playing card.',
    ],
    [
      ['prawdziwa *dama*', 'настоящая дама', 'a real lady'],
      ['*damy* na balu', 'дамы на балу', 'ladies at a ball'],
      ['pierwsza *dama*', 'первая леди', 'the first lady'],
      ['ustąpić miejsca *damie*', 'уступить место даме', 'to give up your seat to a lady'],
      ['taniec z *damą*', 'танец с дамой', 'a dance with a lady'],
    ],
    [
      [
        'Na tym obrazie siedzi *dama* w czerwonej sukni i trzyma małego psa.',
        'На этой картине сидит дама в красном платье и держит маленькую собачку.',
        'In this painting a lady in a red dress sits holding a little dog.',
      ],
      [
        'Bociana wchodzi na scenę jak *dama*, a za kulisami je ogórki ze słoika.',
        'Бочана выходит на сцену как дама, а за кулисами ест огурцы из банки.',
        'Bociana walks on stage like a lady, then eats gherkins from the jar backstage.',
      ],
      [
        'Miałem w ręku *damę* kier i nie wiedziałem, co z nią zrobić.',
        'У меня на руках была дама червей, и я не знал, что с ней делать.',
        'I had the queen of hearts in my hand and didn’t know what to do with it.',
      ],
    ],
    [
      ['*dama* kier', 'дама червей', 'the queen of hearts'],
      ['*dama* serca', 'дама сердца', 'the lady of one’s heart'],
    ],
    [
      '«Дамы и господа!» – panie i panowie или szanowni państwo, а не „damy”.',
      '“Ladies and gentlemen” is panie i panowie or szanowni państwo, not damy.',
    ]
  ),
  byle: page(
    [
      'Mówi, że liczy się jedno, a reszta jest obojętna. Też: niestarannie.',
      'Показывает, что важно одно, а остальное всё равно. Ещё «как попало».',
      'It says only one thing matters and the rest doesn’t. Also “carelessly”.',
    ],
    [
      ['*byle* nie dziś', 'только не сегодня', 'just not today'],
      ['*byle* jak', 'кое-как', 'any old how'],
      ['*byle* co', 'что попало', 'any old thing'],
      ['to nie *byle* kto', 'это не кто попало', 'that’s not just anybody'],
      ['*byle* do piątku', 'дожить бы до пятницы', 'just let it be Friday'],
    ],
    [
      [
        'Ubierz się w cokolwiek, *byle* ciepło.',
        'Надень что угодно, лишь бы тепло.',
        'Put anything on, so long as it’s warm.',
      ],
      [
        'Nie pakuj *byle* jak, bo w walizce nie zmieści się nawet szczoteczka.',
        'Не пакуй как попало, а то в чемодан не влезет даже щётка.',
        'Don’t pack any old how, or not even a toothbrush will fit.',
      ],
      [
        'Zgodzę się na każdy film, *byle* nie o miłości pingwinów, widziałam już trzy.',
        'Согласна на любой фильм, только не про любовь пингвинов: три я уже видела.',
        'I’ll agree to any film except one about penguins in love: I’ve seen three.',
      ],
    ],
    [
      ['*byle* gdzie', 'где попало', 'just anywhere'],
      ['*byle* tylko', 'лишь бы только', 'if only'],
    ],
    [
      'Byle jak – это «кое-как», а не «как угодно»: «как угодно» будет jak chcesz.',
      'Byle jak means sloppily, not “however you like”.',
    ]
  ),
  struktura: page(
    [
      'Sposób, w jaki coś jest zbudowane z części.',
      'То, как что-то устроено из частей.',
      'The way something is built out of its parts.',
    ],
    [
      ['*struktura* firmy', 'структура фирмы', 'the company structure'],
      ['zmiana *struktury*', 'изменение структуры', 'a change in structure'],
      [
        'materiał o ciekawej *strukturze*',
        'ткань с интересной фактурой',
        'a fabric with an interesting texture',
      ],
      ['*struktury* językowe', 'языковые структуры', 'language structures'],
      [
        'powiązany ze *strukturami* państwa',
        'связанный с государственными структурами',
        'linked to state bodies',
      ],
    ],
    [
      [
        'Po fuzji w firmie zmieniła się cała *struktura* działów.',
        'После слияния в фирме изменилась вся структура отделов.',
        'After the merger the whole structure of departments changed.',
      ],
      [
        'Profesor badał *strukturę* płatka śniegu, aż płatek się roztopił.',
        'Профессор изучал строение снежинки, пока она не растаяла.',
        'The professor studied the structure of a snowflake until it melted.',
      ],
      [
        'Na zajęciach ćwiczymy *struktury* z trybem rozkazującym.',
        'На занятиях мы отрабатываем конструкции с повелительным наклонением.',
        'In class we practise structures with the imperative.',
      ],
    ],
    [
      ['*struktura* społeczna', 'социальная структура', 'the social structure'],
      ['*struktura* wydatków', 'структура расходов', 'the breakdown of spending'],
    ]
  ),
  dotąd: page(
    [
      'Do tej chwili albo do tego miejsca.',
      'До этого момента или до этого места.',
      'Up to this moment, or up to this point.',
    ],
    [
      ['*dotąd* wszystko gra', 'пока всё идёт хорошо', 'everything’s fine so far'],
      ['przeczytaj *dotąd*', 'прочитай досюда', 'read up to here'],
      ['nigdy *dotąd*', 'никогда прежде', 'never before'],
      [
        'będę czekać *dotąd*, aż wyjdziesz',
        'буду ждать, пока не выйдешь',
        'I’ll wait till you come out',
      ],
    ],
    [
      [
        'Nigdy *dotąd* nie jechałam pociągiem, który przyjechał przed czasem.',
        'Я ещё никогда не ездила на поезде, который пришёл раньше времени.',
        'I have never before been on a train that arrived early.',
      ],
      [
        '*Dotąd* sięga moja połowa biurka, a twój kubek stoi już po mojej stronie.',
        'Досюда моя половина стола, а твоя кружка стоит уже на моей.',
        'My half of the desk goes up to here, and your mug is on my side.',
      ],
      [
        'Jak *dotąd* nikt nie odpowiedział na nasze ogłoszenie.',
        'Пока на наше объявление никто не откликнулся.',
        'So far nobody has replied to our advert.',
      ],
    ],
    [
      ['jak *dotąd*', 'пока что', 'up to now'],
      ['*dotąd* i ani kroku dalej', 'досюда и ни шагу дальше', 'this far and no further'],
    ],
    [
      '«До сих пор не позвонил» в быту – jeszcze nie zadzwonił; dotąd звучит книжнее.',
      'In everyday speech “still not” is jeszcze nie; dotąd is more formal.',
    ]
  ),
  wyborczy: page(
    [
      'Związany z wyborami, czyli z głosowaniem.',
      'Связанный с выборами, то есть с голосованием.',
      'Connected with elections, that is, with voting.',
    ],
    [
      ['lokal *wyborczy*', 'избирательный участок', 'a polling station'],
      ['kampania *wyborcza*', 'предвыборная кампания', 'an election campaign'],
      ['prawo *wyborcze*', 'избирательное право', 'the right to vote'],
      ['przed ciszą *wyborczą*', 'до дня тишины', 'before the pre-election silence'],
      ['plakaty *wyborcze*', 'предвыборные плакаты', 'election posters'],
    ],
    [
      [
        'W dniu głosowania obowiązuje cisza *wyborcza*.',
        'В день голосования действует «день тишины».',
        'On polling day a campaign blackout applies.',
      ],
      [
        'Karolina przez cały wieczór *wyborczy* siedziała w radiu i czytała liczby.',
        'Каролина весь вечер выборов сидела на радио и читала цифры.',
        'Karolina spent the whole election night at the radio station reading out figures.',
      ],
      [
        'Komisja *wyborcza* liczy głosy do rana.',
        'Избирательная комиссия считает голоса до утра.',
        'The electoral commission counts the votes until morning.',
      ],
    ],
    [
      ['komisja *wyborcza*', 'избирательная комиссия', 'an electoral commission'],
      ['cisza *wyborcza*', 'день тишины', 'a campaign blackout'],
    ],
    [
      'Избирательный участок – lokal wyborczy, а участок земли – działka.',
      'A polling station is a lokal wyborczy.',
    ]
  ),
  wykluczyć: page(
    [
      'Uznać, że coś nie jest możliwe, albo nie przyjąć kogoś do grupy.',
      'Признать, что что-то невозможно, или не принять кого-то в группу.',
      'To decide something isn’t possible, or to leave somebody out of a group.',
    ],
    [
      ['nie *wykluczam* tego', 'я этого не исключаю', 'I don’t rule it out'],
      ['*wykluczyć* z gry', 'исключить из игры', 'to rule out of the game'],
      ['to *wyklucza* urlop', 'это исключает отпуск', 'that rules out a holiday'],
      [
        'policja *wykluczyła* włamanie',
        'полиция исключила взлом',
        'the police ruled out a break-in',
      ],
      ['*wykluczyli* go z klubu', 'его исключили из клуба', 'he was expelled from the club'],
    ],
    [
      [
        'Za bardzo ostry faul sędzia *wykluczył* zawodnika z gry.',
        'За очень грубый фол судья удалил игрока с поля.',
        'For a very rough foul the referee sent the player off.',
      ],
      [
        'Nie można *wykluczyć*, że jutro będzie padać.',
        'Нельзя исключить, что завтра будет дождь.',
        'It can’t be ruled out that it will rain tomorrow.',
      ],
      [
        'Teodor *wykluczył* z planu wakacji wszystko, czego nie ma na mapie, czyli przygody.',
        'Теодор исключил из плана отпуска всё, чего нет на карте, то есть приключения.',
        'Teodor has struck off the holiday plan everything that isn’t on the map, namely adventures.',
      ],
    ],
    [
      ['nie można *wykluczyć*', 'нельзя исключить', 'it can’t be ruled out'],
      ['stanowczo *wykluczyć*', 'решительно исключить', 'to rule out firmly'],
    ],
    [
      '«Это исключено» – to wykluczone. «Выключить» – это wyłączyć, а не wykluczyć.',
      'Wykluczyć is to rule out; to switch off is wyłączyć.',
    ]
  ),
  pozbawić: page(
    [
      'Sprawić, że ktoś czegoś już nie ma.',
      'Сделать так, чтобы у кого-то чего-то больше не было.',
      'To make it so that someone no longer has something.',
    ],
    [
      ['*pozbawić* kogoś pracy', 'лишить кого-то работы', 'to take away somebody’s job'],
      [
        'burza *pozbawiła* nas prądu',
        'гроза оставила нас без света',
        'the storm cut off our power',
      ],
      ['to mnie *pozbawi* urlopu', 'из-за этого я лишусь отпуска', 'that will cost me my holiday'],
      ['*pozbawią* nas premii', 'нас лишат премии', 'they’ll take away our bonus'],
      ['*pozbawili* go prawa jazdy', 'его лишили прав', 'he lost his licence'],
    ],
    [
      [
        'Wiatr zerwał linię i *pozbawił* prądu kilka wsi.',
        'Ветер оборвал линию и оставил без света несколько деревень.',
        'The wind brought down the line and left several villages without power.',
      ],
      [
        'Sąd *pozbawił* kierowcę prawa jazdy na rok.',
        'Суд лишил водителя прав на год.',
        'The court banned the driver for a year.',
      ],
      [
        'Czwarta drzemka *pozbawi* pana Rudka snu w nocy, a winni będą sąsiedzi.',
        'Четвёртый дневной сон лишит Рудека ночного, а виноваты будут соседи.',
        'A fourth nap will cost Rudek his night’s sleep, and the neighbours will get the blame.',
      ],
    ],
    [
      ['*pozbawić* wolności', 'лишить свободы', 'to imprison'],
      ['*pozbawić* złudzeń', 'развеять иллюзии', 'to disillusion'],
    ],
    [
      'Два падежа: кого – винительный, чего – родительный: pozbawić ich pracy.',
      'Person in the accusative, thing in the genitive.',
    ]
  ),
  strategia: page(
    [
      'Przemyślany plan, jak dojść do celu.',
      'Обдуманный план, как добиться цели.',
      'A thought-out plan for reaching a goal.',
    ],
    [
      ['dobra *strategia*', 'хорошая стратегия', 'a good strategy'],
      ['zmienić *strategię*', 'сменить стратегию', 'to change strategy'],
      ['trzymać się *strategii*', 'придерживаться стратегии', 'to stick to the strategy'],
      [
        'nad *strategią* pracuje zespół',
        'над стратегией работает команда',
        'a team is working on the strategy',
      ],
      ['różne *strategie* nauki', 'разные стратегии учёбы', 'different learning strategies'],
    ],
    [
      [
        'Firma ma nową *strategię* sprzedaży w internecie.',
        'У фирмы новая стратегия продаж в интернете.',
        'The firm has a new online sales strategy.',
      ],
      [
        'Dzejson ma *strategię* na trudnych klientów: kawa, komplement, nożyczki.',
        'У Джейсона стратегия для трудных клиентов: кофе, комплимент, ножницы.',
        'Dzejson has a strategy for difficult clients: coffee, a compliment, scissors.',
      ],
      [
        'Na egzaminie lepiej mieć *strategię* niż same dobre chęci.',
        'На экзамене лучше иметь стратегию, чем одни благие намерения.',
        'In an exam a strategy is better than good intentions alone.',
      ],
    ],
    [
      ['*strategia* rozwoju', 'стратегия развития', 'a development strategy'],
      ['obmyślić *strategię*', 'продумать стратегию', 'to work out a strategy'],
    ]
  ),
  republika: page(
    [
      'Państwo, w którym nie ma króla, a władzę wybierają obywatele.',
      'Государство без короля, где власть избирают граждане.',
      'A state with no king, where citizens choose who governs.',
    ],
    [
      ['*republika* parlamentarna', 'парламентская республика', 'a parliamentary republic'],
      ['obywatele *republiki*', 'граждане республики', 'citizens of the republic'],
      ['prezydent *republiki*', 'президент республики', 'the president of the republic'],
      ['rządzić *republiką*', 'управлять республикой', 'to govern a republic'],
      ['o dawnej *republice*', 'о древней республике', 'about an ancient republic'],
    ],
    [
      [
        'Na lekcji mówiliśmy o *republice* w starożytnym Rzymie.',
        'На уроке мы говорили о республике в Древнем Риме.',
        'In class we talked about the republic in ancient Rome.',
      ],
      [
        'Po rewolucji Francja została *republiką*.',
        'После революции Франция стала республикой.',
        'After the revolution France became a republic.',
      ],
      [
        '*Republika* Czeska ma też krótszą nazwę: Czechy.',
        'У Чешской Республики есть и короткое название – Чехия.',
        'The Czech Republic also has a shorter name: Czechia.',
      ],
    ],
    [
      ['*Republika* Czeska', 'Чешская Республика', 'the Czech Republic'],
      ['powstanie *republiki*', 'провозглашение республики', 'the founding of a republic'],
    ],
    [
      'Официальное название Польши – Rzeczpospolita Polska: о ней republika не говорят.',
      'Poland’s official name is Rzeczpospolita Polska, not Republika.',
    ]
  ),
  dodatkowo: page(
    [
      'Jeszcze ponad to, co już jest.',
      'Сверх того, что уже есть.',
      'On top of what there already is.',
    ],
    [
      ['płacić *dodatkowo*', 'доплачивать', 'to pay extra'],
      ['*dodatkowo* ubezpieczyć', 'дополнительно застраховать', 'to insure additionally'],
      ['*dodatkowo* pada', 'вдобавок идёт дождь', 'on top of that it’s raining'],
      ['czy coś *dodatkowo*?', 'что-нибудь ещё?', 'anything else?'],
      ['*dodatkowo* płatne', 'за отдельную плату', 'charged extra'],
    ],
    [
      [
        'Za drugi bagaż trzeba zapłacić *dodatkowo*.',
        'За второй багаж нужно платить отдельно.',
        'You have to pay extra for a second bag.',
      ],
      [
        'Spóźniłem się na autobus, a *dodatkowo* zaczął padać deszcz.',
        'Я опоздал на автобус, да ещё и дождь пошёл.',
        'I missed the bus, and on top of that it started to rain.',
      ],
      [
        'Szarlotka *dodatkowo* posypała ciasto cukrem pudrem, żeby nie było widać przypalenia.',
        'Шарлотка ещё и посыпала пирог сахарной пудрой, чтобы не было видно, что он подгорел.',
        'Szarlotka also dusted the cake with icing sugar to hide the burnt bit.',
      ],
    ],
    [
      ['płatne *dodatkowo*', 'оплачивается отдельно', 'charged separately'],
      ['a *dodatkowo*', 'и вдобавок', 'and what is more'],
    ]
  ),
  ludzkość: page(
    [
      'Wszyscy ludzie na Ziemi razem, jako jedna całość.',
      'Все люди на Земле, вместе взятые.',
      'All the people on Earth taken together.',
    ],
    [
      ['historia *ludzkości*', 'история человечества', 'the history of humankind'],
      ['dla dobra *ludzkości*', 'на благо человечества', 'for the good of humankind'],
      ['cała *ludzkość*', 'всё человечество', 'all of humankind'],
      [
        'przed *ludzkością* stoją wyzwania',
        'перед человечеством стоят задачи',
        'humankind faces challenges',
      ],
      ['przysłużyć się *ludzkości*', 'послужить человечеству', 'to serve humankind'],
    ],
    [
      [
        'Profesor twierdzi, że największym wynalazkiem *ludzkości* są okulary na sznurku.',
        'Профессор утверждает, что величайшее изобретение человечества – очки на шнурке.',
        'The professor claims that humankind’s greatest invention is glasses on a cord.',
      ],
      [
        'Ta wystawa pokazuje, jak *ludzkość* nauczyła się pisać.',
        'Эта выставка показывает, как человечество научилось писать.',
        'The exhibition shows how humankind learned to write.',
      ],
      [
        'Od ochrony klimatu zależy przyszłość *ludzkości*.',
        'От защиты климата зависит будущее человечества.',
        'The future of humankind depends on protecting the climate.',
      ],
    ],
    [
      ['dzieje *ludzkości*', 'история человечества', 'the history of humankind'],
      ['skarb *ludzkości*', 'достояние человечества', 'a treasure of humankind'],
    ]
  ),
  spod: page(
    [
      'Mówi, że coś wychodzi z miejsca pod czymś.',
      'Показывает, что что-то появляется из места, которое под чем-то.',
      'It shows something coming out from underneath something.',
    ],
    [
      ['*spod* stołu', 'из-под стола', 'from under the table'],
      [
        '*spod* śniegu wychodzi trawa',
        'из-под снега показывается трава',
        'grass is coming out from under the snow',
      ],
      ['jestem *spod* znaku Lwa', 'я по знаку зодиака Лев', 'I’m a Leo'],
      ['dom *spod* numeru pięć', 'дом под номером пять', 'the house at number five'],
      ['kolega *spod* Krakowa', 'приятель из-под Кракова', 'a friend from near Kraków'],
    ],
    [
      [
        '*Spod* szafki w kuchni wyjrzał mały pająk i wrócił do siebie.',
        'Из-под кухонного шкафчика выглянул маленький паук и вернулся к себе.',
        'A little spider peeped out from under the kitchen cupboard and went back home.',
      ],
      [
        'Sąsiadka *spod* dziewiątki prosi o ciszę po dwudziestej drugiej.',
        'Соседка из девятой квартиры просит тишины после десяти вечера.',
        'The neighbour from flat nine asks for quiet after ten.',
      ],
      [
        'Dojeżdża codziennie do pracy *spod* Warszawy.',
        'Он каждый день ездит на работу из-под Варшавы.',
        'He commutes to work every day from just outside Warsaw.',
      ],
    ],
    [
      ['jak *spod* ziemi', 'как из-под земли', 'out of nowhere'],
      ['sprzedawać *spod* lady', 'продавать из-под прилавка', 'to sell under the counter'],
    ],
    [
      'Spod требует родительного: spod łóżka. И это из-под чего-то, а не «под»: под – это pod.',
      'Spod takes the genitive and means “from under”; “under” is pod.',
    ]
  ),
  galeria: page(
    [
      'Miejsce, gdzie ogląda się sztukę. Potocznie duże centrum sklepów.',
      'Место, где смотрят искусство. А в быту ещё и большой торговый центр.',
      'A place for looking at art. In everyday speech also a big shopping centre.',
    ],
    [
      ['*galeria* sztuki', 'художественная галерея', 'an art gallery'],
      ['iść do *galerii*', 'пойти в торговый центр', 'to go to the shopping centre'],
      ['przed *galerią*', 'перед торговым центром', 'outside the shopping centre'],
      ['nowe *galerie*', 'новые галереи', 'new galleries'],
      ['*galeria* zdjęć', 'галерея фотографий', 'a photo gallery'],
    ],
    [
      [
        'W małej *galerii* przy rynku wystawiają obrazy miejscowego malarza.',
        'В маленькой галерее на площади выставлены картины местного художника.',
        'A small gallery on the square is showing a local painter’s work.',
      ],
      [
        'Pan Rudek omija *galerię* szerokim łukiem, chyba że jest tam darmowa kanapa.',
        'Рудек обходит торговый центр за версту, разве что там есть бесплатный диван.',
        'Rudek gives the shopping centre a wide berth, unless there’s a free sofa there.',
      ],
      [
        'Spotkajmy się w *galerii* przy kinie.',
        'Давай встретимся в торговом центре у кинотеатра.',
        'Let’s meet at the shopping centre by the cinema.',
      ],
    ],
    [
      ['*galeria* handlowa', 'торговый центр', 'a shopping centre'],
      ['*galeria* obrazów', 'картинная галерея', 'a picture gallery'],
    ],
    [
      'Поляки часто говорят galeria про обычный торговый центр: idę do galerii – не на выставку.',
      'To Poles galeria often means a shopping mall.',
    ]
  ),
  wieczny: page(
    [
      'Taki, który nie ma końca albo trwa tak długo, że ma się dość.',
      'Бесконечный или такой долгий, что уже надоело.',
      'Without end, or going on so long that you’re fed up.',
    ],
    [
      ['*wieczny* śnieg', 'вечные снега', 'permanent snow'],
      [
        '*wieczny* problem z parkowaniem',
        'вечная проблема с парковкой',
        'the eternal parking problem',
      ],
      ['w *wiecznym* pośpiechu', 'в вечной спешке', 'always in a rush'],
      ['mam dość *wiecznych* kłótni', 'надоели вечные ссоры', 'I’m tired of the endless rows'],
    ],
    [
      [
        'Teodor żyje w *wiecznym* lęku, że gdzieś nie zakręcił wody.',
        'Теодор живёт в вечном страхе, что где-то не выключил воду.',
        'Teodor lives in eternal fear that he has left a tap running somewhere.',
      ],
      [
        'Na szczytach leży *wieczny* śnieg, nawet w sierpniu.',
        'На вершинах лежит вечный снег, даже в августе.',
        'The peaks have permanent snow, even in August.',
      ],
      [
        'Nic nie jest *wieczne*, nawet promocja na kawę.',
        'Ничто не вечно, даже скидка на кофе.',
        'Nothing lasts for ever, not even a coffee offer.',
      ],
    ],
    [
      ['*wieczne* pióro', 'перьевая ручка', 'a fountain pen'],
      ['*wieczny* student', 'вечный студент', 'an eternal student'],
    ]
  ),
  założenie: page(
    [
      'Zakładanie czegoś albo to, co przyjmujesz z góry, zanim zaczniesz.',
      'Создание чего-то или то, что заранее принимают как данность.',
      'Setting something up, or what you take for granted before you start.',
    ],
    [
      ['błędne *założenie*', 'ошибочное предположение', 'a wrong assumption'],
      ['wychodzić z *założenia*', 'исходить из того', 'to start from the assumption'],
      [
        'myśleć o *założeniu* firmy',
        'думать об открытии своей фирмы',
        'to think about starting a company',
      ],
      [
        'główne *założenia* projektu',
        'основные положения проекта',
        'the main principles of a project',
      ],
      ['zgodnie z *założeniami*', 'согласно замыслу', 'as planned'],
    ],
    [
      [
        'Twoje *założenie* jest błędne: w sobotę autobusy jeżdżą rzadziej.',
        'Твоё предположение неверно: по субботам автобусы ходят реже.',
        'Your assumption is wrong: on Saturdays the buses run less often.',
      ],
      [
        '*Założenie* konta w banku przez internet zajęło mi dziesięć minut.',
        'Открытие счёта в банке через интернет заняло у меня десять минут.',
        'Opening a bank account online took me ten minutes.',
      ],
      [
        'Według *założeń* Teodora goście mieli wyjść o dziewiątej. Jedzą jeszcze śniadanie.',
        'По замыслу Теодора гости должны были уйти в девять. Они всё ещё завтракают.',
        'Teodor’s plan had the guests leaving at nine. They’re still having breakfast.',
      ],
    ],
    [
      ['z *założenia*', 'по замыслу', 'by design'],
      ['przyjąć *założenie*', 'принять допущение', 'to make an assumption'],
    ]
  ),
  miliard: page(
    ['Tysiąc milionów.', 'Тысяча миллионов.', 'A thousand million.'],
    [
      ['jeden *miliard* złotych', 'один миллиард злотых', 'one billion zlotys'],
      ['dwa *miliardy* lat', 'два миллиарда лет', 'two billion years'],
      ['pięć *miliardów*', 'пять миллиардов', 'five billion'],
      [
        'kraj z ponad *miliardem* ludzi',
        'страна, где больше миллиарда жителей',
        'a country of over a billion people',
      ],
      ['mowa o *miliardzie*', 'речь о миллиарде', 'we’re talking about a billion'],
    ],
    [
      [
        'Nowa linia metra będzie kosztować kilka *miliardów* złotych.',
        'Новая ветка метро обойдётся в несколько миллиардов злотых.',
        'The new metro line will cost several billion zlotys.',
      ],
      [
        'Ziemia ma ponad cztery *miliardy* lat i nadal nie pamięta, gdzie położyła dinozaury.',
        'Земле больше четырёх миллиардов лет, а она всё ещё не помнит, куда дела динозавров.',
        'The Earth is over four billion years old and still can’t remember where it put the dinosaurs.',
      ],
      [
        'Film zarobił na świecie prawie *miliard* dolarów.',
        'Фильм собрал в мире почти миллиард долларов.',
        'The film earned nearly a billion dollars worldwide.',
      ],
    ],
    [
      ['*miliard* złotych', 'миллиард злотых', 'a billion zlotys'],
      ['setki *miliardów*', 'сотни миллиардов', 'hundreds of billions'],
    ],
    [
      'Ударение в miliard на первый слог: MI-liard. Дальше родительный мн. ч.: miliard złotych.',
      'Stress the first syllable: MI-liard.',
    ]
  ),
  podział: page(
    [
      'Rozdzielenie całości na części.',
      'Разделение целого на части.',
      'Splitting a whole into parts.',
    ],
    [
      ['*podział* ról', 'распределение ролей', 'the division of roles'],
      ['*podział* na grupy', 'деление на группы', 'a split into groups'],
      [
        'mówić o *podziale* pracy',
        'говорить о разделении труда',
        'to talk about the division of labour',
      ],
      ['bez *podziału* na klasy', 'без деления на классы', 'with no division into classes'],
      ['*podziały* w zespole', 'разногласия в команде', 'divisions in the team'],
    ],
    [
      [
        'Trzeba ustalić sprawiedliwy *podział* kosztów.',
        'Нужно договориться о справедливом разделе расходов.',
        'We need to agree a fair split of the costs.',
      ],
      [
        'Przy *podziale* tortu profesor nagle zajął się geometrią i kroił godzinę.',
        'Когда делили торт, профессор вдруг увлёкся геометрией и резал целый час.',
        'When it came to cutting the cake, the professor suddenly took up geometry and spent an hour at it.',
      ],
      [
        '*Podział* na strefy ułatwia parkowanie w centrum.',
        'Деление на зоны облегчает парковку в центре.',
        'Dividing the centre into zones makes parking easier.',
      ],
    ],
    [
      ['*podział* godzin', 'расписание уроков', 'a school timetable'],
      ['*podział* majątku', 'раздел имущества', 'a division of property'],
    ]
  ),
  miara: page(
    [
      'To, czym albo w czym coś się mierzy. Też granica rozsądku.',
      'То, чем или в чём измеряют. А ещё разумный предел.',
      'What or in what something is measured. Also a reasonable limit.',
    ],
    [
      ['szyć na *miarę*', 'шить на заказ по мерке', 'to make to measure'],
      ['*miary* i wagi', 'меры и весы', 'weights and measures'],
      ['w *miarę* możliwości', 'по мере возможности', 'as far as possible'],
      ['w pewnej *mierze*', 'в некоторой степени', 'to some extent'],
      ['być *miarą* sukcesu', 'быть мерилом успеха', 'to be a measure of success'],
    ],
    [
      [
        'W *miarę* jak się uczę, coraz mniej boję się rozmawiać przez telefon.',
        'По мере того как я учусь, мне всё менее страшно говорить по телефону.',
        'The more I learn, the less afraid I am of talking on the phone.',
      ],
      [
        'Teodor ma w domu meble na *miarę*, nawet pudełko na pilota.',
        'У Теодора дома мебель на заказ, даже коробочка для пульта.',
        'Teodor’s furniture is made to measure, down to the box for the remote.',
      ],
      [
        'Dla Szarlotki *miarą* sukcesu jest pusty talerz.',
        'Для Шарлотки мерило успеха – пустая тарелка.',
        'For Szarlotka the measure of success is an empty plate.',
      ],
    ],
    [
      ['w *miarę* dobry', 'довольно хороший', 'fairly good'],
      ['zdjąć *miarę*', 'снять мерку', 'to take measurements'],
    ],
    [
      '«По мере возможности» – w miarę możliwości, а «в меру» – z umiarem. W miarę dobry значит «более-менее хороший».',
      'W miarę dobry means “reasonably good”; “in moderation” is z umiarem.',
    ]
  ),
  papieros: page(
    [
      'Cienka rurka z tytoniem, którą się pali.',
      'Тонкая трубочка с табаком, которую курят.',
      'A thin paper tube of tobacco that people smoke.',
    ],
    [
      ['palić *papierosa*', 'курить сигарету', 'to smoke a cigarette'],
      ['paczka *papierosów*', 'пачка сигарет', 'a packet of cigarettes'],
      ['zapach *papierosów*', 'запах сигарет', 'a smell of cigarettes'],
      ['rzucić *papierosy*', 'бросить курить', 'to give up cigarettes'],
      ['wyjść z *papierosem*', 'выйти с сигаретой', 'to step out with a cigarette'],
    ],
    [
      [
        'W pociągu nie wolno palić *papierosów*.',
        'В поезде курить сигареты запрещено.',
        'Smoking cigarettes is not allowed on the train.',
      ],
      [
        'Dziadek rzucił *papierosy* i teraz bez przerwy łuska słonecznik.',
        'Дедушка бросил курить и теперь без перерыва щёлкает семечки.',
        'Grandpa gave up smoking and now cracks sunflower seeds non-stop.',
      ],
      [
        'W starym filmie detektyw przez cały czas trzyma w ręku *papierosa*.',
        'В старом фильме сыщик всё время держит сигарету.',
        'In the old film the detective has a cigarette in his hand the whole time.',
      ],
    ],
    [
      ['zapalić *papierosa*', 'закурить сигарету', 'to light a cigarette'],
      ['elektroniczny *papieros*', 'электронная сигарета', 'an e-cigarette'],
    ],
    [
      'Papieros – сигарета, мужского рода: jednego papierosa. «Сигара» – cygaro.',
      'A papieros is a cigarette; a cigar is a cygaro.',
    ]
  ),
  zaledwie: page(
    [
      'Mówi, że czegoś jest mało albo minęło mało czasu.',
      'Показывает, что чего-то мало или прошло совсем мало времени.',
      'It stresses how little there is or how little time has passed.',
    ],
    [
      ['*zaledwie* kilka minut', 'всего несколько минут', 'just a few minutes'],
      ['*zaledwie* wczoraj', 'только вчера', 'only yesterday'],
      ['ma *zaledwie* rok', 'ему всего год', 'he is only a year old'],
      [
        '*zaledwie* wyszłam, zadzwonił telefon',
        'едва я вышла, зазвонил телефон',
        'hardly had I left when the phone rang',
      ],
      ['to *zaledwie* początek', 'это только начало', 'this is just the beginning'],
    ],
    [
      [
        'Do morza mamy stąd *zaledwie* dziesięć kilometrów.',
        'До моря отсюда всего десять километров.',
        'It’s only ten kilometres from here to the sea.',
      ],
      [
        'Zjadłam *zaledwie* dwa kawałki, reszta blachy zniknęła sama.',
        'Я съела всего два кусочка, остальное с противня исчезло само.',
        'I only had two pieces; the rest of the tray vanished by itself.',
      ],
      [
        'Mieszkanie ma *zaledwie* trzydzieści metrów, ale dwa balkony.',
        'В квартире всего тридцать метров, зато два балкона.',
        'The flat is a mere thirty square metres but has two balconies.',
      ],
    ],
    [
      ['*zaledwie* garstka', 'всего горстка', 'a mere handful'],
      ['*zaledwie* w zeszłym roku', 'ещё только в прошлом году', 'as recently as last year'],
    ]
  ),
  kółko: page(
    [
      'Małe koło. Też grupa ludzi z tym samym hobby.',
      'Маленький круг или колесо. А ещё кружок по интересам.',
      'A small circle or wheel. Also a club for a hobby.',
    ],
    [
      ['narysować *kółko*', 'нарисовать кружок', 'to draw a circle'],
      ['walizka na *kółkach*', 'чемодан на колёсиках', 'a wheeled suitcase'],
      ['chodzić w *kółko*', 'ходить по кругу', 'to go round in circles'],
      ['należeć do *kółka* szachowego', 'ходить в шахматный кружок', 'to belong to a chess club'],
      ['pęk kluczy na *kółku*', 'связка ключей на кольце', 'a bunch of keys on a ring'],
    ],
    [
      [
        'W *kółko* słucham tej samej piosenki, sąsiedzi znają już refren.',
        'Я по кругу слушаю одну и ту же песню, соседи уже выучили припев.',
        'I keep playing the same song over and over; the neighbours know the chorus by now.',
      ],
      [
        'Proszę zakreślić prawidłową odpowiedź *kółkiem*.',
        'Обведите, пожалуйста, правильный ответ в кружок.',
        'Please circle the correct answer.',
      ],
      [
        'Dzieci stanęły w *kółku* i żadne nie chciało być w środku.',
        'Дети встали в круг, и никто не хотел быть посередине.',
        'The children formed a ring and none of them wanted to be in the middle.',
      ],
    ],
    [
      ['w *kółko*', 'без конца, по кругу', 'over and over'],
      ['cztery *kółka*', 'машина, колёса', 'a set of wheels'],
    ],
    [
      'W kółko значит «снова и снова», а не только «по кругу»: w kółko to samo.',
      'W kółko means “over and over again”.',
    ]
  ),
  cudownie: page(
    [
      'Tak dobrze i pięknie, że aż trudno uwierzyć.',
      'Так хорошо и красиво, что даже не верится.',
      'So good and lovely that it’s hard to believe.',
    ],
    [
      ['*cudownie* pachnie', 'чудесно пахнет', 'it smells wonderful'],
      ['czuję się *cudownie*', 'чувствую себя чудесно', 'I feel wonderful'],
      ['jak *cudownie*!', 'как чудесно!', 'how wonderful!'],
      ['*cudownie* cię widzieć', 'как здорово тебя видеть', 'it’s lovely to see you'],
      ['*cudownie* ocalał', 'он чудом уцелел', 'he survived miraculously'],
    ],
    [
      [
        'W kuchni *cudownie* pachnie świeżym chlebem.',
        'На кухне чудесно пахнет свежим хлебом.',
        'The kitchen smells wonderfully of fresh bread.',
      ],
      [
        'Bociana śpiewała *cudownie*, a pan Rudek pierwszy raz zdjął zatyczki.',
        'Бочана пела чудесно, и Рудек впервые вынул беруши.',
        'Bociana sang wonderfully, and Rudek took out his earplugs for the first time.',
      ],
      [
        'Byłoby *cudownie*, gdyby to pranie samo się złożyło.',
        'Было бы чудесно, если бы это бельё сложилось само.',
        'It would be wonderful if this washing folded itself.',
      ],
    ],
    [
      ['*cudownie* się bawić', 'чудесно проводить время', 'to have a wonderful time'],
      ['*cudownie* odnaleziony', 'чудесным образом найденный', 'miraculously found'],
    ]
  ),
  ominąć: page(
    [
      'Przejść lub przejechać obok czegoś albo czegoś nie dostać.',
      'Пройти или проехать мимо чего-то. Или остаться без чего-то.',
      'To pass round something, or to miss out on it.',
    ],
    [
      ['*ominąć* korek', 'объехать пробку', 'to get round a traffic jam'],
      ['*omiń* tę stronę', 'пропусти эту страницу', 'skip this page'],
      ['nic cię nie *ominęło*', 'без тебя ничего интересного не было', 'you didn’t miss anything'],
      ['kara go nie *ominie*', 'наказания ему не избежать', 'he won’t escape punishment'],
      [
        'codziennie *omijam* cukiernię',
        'я каждый день обхожу кондитерскую стороной',
        'I give the cake shop a wide berth every day',
      ],
    ],
    [
      [
        'Pojechaliśmy przez wieś, żeby *ominąć* remont na głównej drodze.',
        'Мы поехали через деревню, чтобы объехать ремонт на главной дороге.',
        'We went through the village to avoid the roadworks on the main road.',
      ],
      [
        'Profesor *ominął* swoją klatkę i dzwonił do cudzych drzwi.',
        'Профессор прошёл мимо своего подъезда и звонил в чужую дверь.',
        'The professor walked past his own entrance and was ringing somebody else’s bell.',
      ],
      [
        'Jeśli wyjdziesz teraz, *ominie* cię najlepsza część filmu.',
        'Если выйдешь сейчас, пропустишь лучшую часть фильма.',
        'If you leave now you’ll miss the best part of the film.',
      ],
    ],
    [
      ['*ominąć* szerokim łukiem', 'обойти стороной', 'to give a wide berth'],
      ['*ominie* mnie', 'я это пропущу', 'I’ll miss out'],
    ],
    [
      '«Я пропущу вечеринку» – ominie mnie impreza: то, что пропускаешь, стоит подлежащим.',
      '“I’ll miss the party” is ominie mnie impreza: the event is the subject.',
    ]
  ),
  młodzież: page(
    [
      'Młodzi ludzie razem, głównie w wieku szkolnym.',
      'Молодые люди все вместе, в основном школьного возраста.',
      'Young people as a group, mostly of school age.',
    ],
    [
      ['*młodzież* szkolna', 'школьники', 'schoolchildren'],
      ['bilety dla *młodzieży*', 'молодёжные билеты', 'youth tickets'],
      ['pracować z *młodzieżą*', 'работать с молодёжью', 'to work with young people'],
      ['dać szansę *młodzieży*', 'дать шанс молодёжи', 'to give young people a chance'],
      ['książka o *młodzieży*', 'книга о молодёжи', 'a book about young people'],
    ],
    [
      [
        'W bibliotece jest osobny kącik dla *młodzieży*.',
        'В библиотеке есть отдельный уголок для молодёжи.',
        'The library has a separate corner for teenagers.',
      ],
      [
        '*Młodzież* z naszej ulicy zbiera pieniądze na schronisko dla zwierząt.',
        'Молодёжь с нашей улицы собирает деньги на приют для животных.',
        'The young people on our street are raising money for an animal shelter.',
      ],
      [
        'Pan Rudek narzeka na *młodzież*, a potem prosi ją o pomoc z pilotem.',
        'Рудек ворчит на молодёжь, а потом просит её помочь с пультом.',
        'Rudek grumbles about young people and then asks them for help with the remote.',
      ],
    ],
    [
      ['trudna *młodzież*', 'трудные подростки', 'difficult youngsters'],
      ['*młodzież* akademicka', 'студенческая молодёжь', 'university students'],
    ],
    [
      'Młodzież – единственное число женского рода: młodzież była, а не «были».',
      'Młodzież is singular and feminine: młodzież była.',
    ]
  ),
};
