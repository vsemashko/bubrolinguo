import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'wyjaśnić',
    'объяснить, растолковать',
    'to explain',
    'Teodor *wyjaśnił* mi działanie pralki tak dokładnie, że pranie zdążyło wyschnąć.',
    { also: ['wytłumaczyć'], pair: 'wyjaśniać' }
  ),
  verb(
    'opowiadać',
    'рассказывать',
    'to tell a story',
    'Pan Rudek *opowiada* o dawnych zimach tak długo, że zaczyna się wiosna.',
    { pair: 'opowiedzieć' }
  ),
  verb(
    'opisać',
    'описать',
    'to describe',
    'Świadek tak dokładnie *opisał* złodzieja, że policjant spojrzał na swojego szefa.',
    { pair: 'opisywać' }
  ),
  verb(
    'przeprosić',
    'извиниться',
    'to apologise',
    'Dzejson wpadł w sklepie na manekina i grzecznie go *przeprosił*.',
    { pair: 'przepraszać' }
  ),
  verb(
    'zaproponować',
    'предложить (идею, помощь)',
    'to suggest, to offer',
    'Profesor *zaproponował* przerwę, zanim w ogóle zaczął wykład.',
    { pair: 'proponować' }
  ),
  verb(
    'ustalić',
    'договориться о чём-то; установить',
    'to agree on, to establish',
    'W końcu *ustaliliśmy* datę spotkania: nikomu nie pasuje, więc jest sprawiedliwie.',
    { pair: 'ustalać' }
  ),
  verb(
    'ostrzec',
    'предупредить об опасности',
    'to warn',
    'Bociana *ostrzegła* nas, że zaraz będzie ćwiczyć wysokie dźwięki.',
    { pair: 'ostrzegać' }
  ),
  verb(
    'przekonać',
    'убедить',
    'to convince',
    'Szarlotka *przekonała* mnie do sernika z rodzynkami trzecim kawałkiem.',
    { pair: 'przekonywać' }
  ),
  verb(
    'namówić',
    'уговорить',
    'to talk into',
    'Karolina *namówiła* nieśmiałego Teodora na karaoke i teraz nie można mu zabrać mikrofonu.',
    { like: ['przekonać'], pair: 'namawiać' }
  ),
  verb(
    'zachęcić',
    'побудить, подбодрить',
    'to encourage',
    'Zapach z cukierni *zachęcił* pana Rudka do spaceru, co nie udało się nawet lekarzowi.',
    { pair: 'zachęcać' }
  ),
  verb(
    'zaprzeczyć',
    'отрицать, опровергнуть',
    'to deny',
    'Kot nie *zaprzeczył*, że zjadł rybę, ale też niczego nie podpisał.',
    { pair: 'zaprzeczać' }
  ),
  noun(
    'kłótnia',
    'ссора',
    'a quarrel',
    '*Kłótnia* o pilota trwała dłużej niż film, o który poszło.'
  ),
  noun(
    'rozmówca',
    'собеседник',
    'the person you talk to',
    'Mój *rozmówca* zgadzał się ze wszystkim, bo dawno przestał słuchać.'
  ),
  verb(
    'milczeć',
    'молчать',
    'to be silent',
    'Telefon *milczy* od rana, więc sprawdzam co pięć minut, czy działa.'
  ),
  verb(
    'wspomnieć',
    'упомянуть; вспоминать былое',
    'to mention, to recall',
    'Profesor *wspomniał* mimochodem, że egzamin jest jutro.',
    { pair: 'wspominać' }
  ),
  verb(
    'odezwać się',
    'заговорить; дать о себе знать',
    'to speak up, to get in touch',
    '*Odezwij się*, jak dojedziesz, choćby jednym słowem.',
    { pair: 'odzywać się' }
  ),
  verb(
    'przedstawić',
    'представить, познакомить; изложить',
    'to introduce, to present',
    'Karolina *przedstawiła* mnie rodzicom jako osobę, która umie naprawić router.',
    { pair: 'przedstawiać' }
  ),
  verb(
    'pochwalić',
    'похвалить',
    'to praise',
    'Szarlotka *pochwaliła* moje ciasto i delikatnie zapytała, czy to chleb.',
    { pair: 'chwalić' }
  ),
  verb(
    'krytykować',
    'критиковать',
    'to criticise',
    'Pan Rudek *krytykuje* każdy nowy film, a zwłaszcza ten, którego nie widział.',
    { pair: 'skrytykować' }
  ),
  verb(
    'pogratulować',
    'поздравить с успехом',
    'to congratulate',
    '*Pogratulowałem* koleżance awansu, a ona zapytała, skąd o nim wiem.',
    { pair: 'gratulować' }
  ),
  verb(
    'życzyć',
    'желать кому-то',
    'to wish',
    '*Życzę* ci spokojnej nocy, o ile remont za ścianą na to pozwoli.'
  ),
  noun(
    'rada',
    'совет (как поступить)',
    'a piece of advice',
    'Moja *rada*: nie pytaj pana Rudka o drogę, kiedy drzemie.'
  ),
  verb(
    'doradzić',
    'посоветовать, подсказать',
    'to advise',
    'Dzejson *doradził* mi fryzurę, do której nie potrzeba ani talentu, ani czasu.',
    { pair: 'doradzać' }
  ),
  verb(
    'pocieszyć',
    'утешить',
    'to comfort, to cheer up',
    'Chciałem ją *pocieszyć*, więc powiedziałem, że druga połowa włosów wygląda dobrze.',
    { pair: 'pocieszać' }
  ),
  noun(
    'szczegół',
    'подробность, деталь',
    'a detail',
    'Plan jest świetny, został tylko jeden *szczegół*: skąd wziąć pieniądze.'
  ),
  other(
    'dosłownie',
    'буквально',
    'literally',
    'Spóźniłam się *dosłownie* minutę i zobaczyłam tył autobusu.'
  ),
  verb(
    'dać sobie spokój',
    'махнуть рукой, отступиться',
    'to give up on it, to drop it',
    'Po trzech godzinach *dałem sobie spokój* z instrukcją. Szafa stoi, ale otwiera się do tyłu.',
    {
      also: ['odpuścić', 'odpuścić sobie', 'zrezygnować'],
      like: ['odpuścić', 'zrezygnować', 'poddać się', 'porzucić', 'daj spokój'],
      pair: 'dawać sobie spokój',
    }
  ),
];

export const gaps: Record<string, Gap> = {
  wyjaśnić: [
    'Nie wiem, skąd się wzięła ta opłata na rachunku. Proszę mi ją ___.',
    'wyjaśnić | doliczyć | pożyczyć',
  ],
  opowiadać: [
    'Siadaj i ___ mi, jak było na weselu. Chcę znać każdy szczegół!',
    'opowiedz | doradź | obiecaj',
  ],
  opisać: [
    'Zgubiłam parasol, więc w biurze rzeczy znalezionych kazali mi go dokładnie ___: jaki ma kolor, rozmiar i wzór.',
    'opisać | otworzyć | wysuszyć',
  ],
  przeprosić: [
    'Nadepnąłem komuś w tramwaju na nogę, więc od razu go ___.',
    'przeprosiłem | pochwaliłem | zatrudniłem',
  ],
  zaproponować: [
    'Widząc, że ledwo niosę walizkę, ktoś ___, że mi pomoże.',
    'zaproponował | podziękował | sprawdził',
  ],
  ustalić: [
    'Zanim kupimy farbę, musimy ___, na jaki kolor malujemy pokój. Ty chcesz zielony, a ja żółty.',
    'ustalić | ukryć | ogłosić',
  ],
  ostrzec: [
    'Muszę cię ___ przed tym psem. Wygląda jak pluszowy miś, a łapie zębami za nogawki.',
    'ostrzec | pochwalić | pocieszyć',
  ],
  przekonać: [
    'Długo nie chciał jechać nad morze, ale w końcu go ___: obiecałam mu codziennie świeżą rybę.',
    'przekonałam | zniechęciłam | pożegnałam',
  ],
  namówić: [
    'Nie miałem ochoty wychodzić, ale koledzy mnie ___ na jedną partię kręgli.',
    'namówili | pocieszyli | przywitali',
  ],
  zachęcić: [
    'Niska cena i darmowa pierwsza lekcja mają ___ ludzi do zapisania się na kurs.',
    'zachęcić | zniechęcić | przyzwyczaić',
  ],
  zaprzeczyć: [
    'Po co ___, że to ty zjadłeś ciastka? Masz okruchy nawet na okularach i nikt ci nie uwierzy.',
    'zaprzeczać | obiecywać | zapominać',
  ],
  kłótnia: [
    'Sąsiedzi mówili tak głośno, że słyszałem całą ___: kto miał wynieść śmieci i dlaczego nie wyniósł.',
    'kłótnię | pochwałę | kołysankę',
  ],
  rozmówca: [
    'Zanim się rozłączysz, podziękuj swojemu ___ i powiedz „do usłyszenia”.',
    'rozmówcy | czytelnikowi | przechodniowi',
  ],
  milczeć: [
    'Zapytałem, kto zjadł tort, i przez minutę wszyscy ___. Było słychać tylko lodówkę.',
    'milczeli | śpiewali | klaskali',
  ],
  wspomnieć: [
    'Teodor tylko raz ___ o swoich urodzinach, i to przy okazji, więc prawie nikt tego nie usłyszał.',
    'wspomniał | zapomniał | marzył',
  ],
  'odezwać się': [
    'Kuzynka nie dawała znaku życia przez rok, aż tu nagle się ___: przysłała długą wiadomość.',
    'odezwała | rozłączyła | schowała',
  ],
  przedstawić: [
    'Jeszcze się nie znacie? Pozwólcie, że was sobie ___: to Dzejson, mój fryzjer, a to Karolina z radia.',
    'przedstawię | wyobrażę | wymyślę',
  ],
  pochwalić: [
    'Świetnie ci dziś poszło! Trenerka na pewno cię ___ przed całą grupą.',
    'pochwali | skrytykuje | przeprosi',
  ],
  krytykować: [
    'Sam od roku nic nie ugotował, ale cudzy obiad umie ___ jak juror w telewizji.',
    'krytykować | zamawiać | podgrzewać',
  ],
  pogratulować: [
    'Zdałaś egzamin na prawo jazdy za pierwszym razem? Muszę ci ___ świetnego wyniku!',
    'pogratulować | odmówić | życzyć',
  ],
  życzyć: [
    'Jutro masz egzamin, więc ___ ci powodzenia i porządnego śniadania.',
    'życzę | zazdroszczę | zabraniam',
  ],
  rada: [
    'Posłuchałam twojej ___ i najpierw przeczytałam instrukcję. Szafa stoi i nawet się zamyka.',
    'rady | wymówki | plotki',
  ],
  doradzić: [
    'Nie wiem, który telefon wybrać. Możesz mi coś ___? Ty się na tym znasz.',
    'doradzić | zarzucić | wybaczyć',
  ],
  pocieszyć: [
    'Mała płacze, bo balon poleciał w niebo. Spróbuj ją jakoś ___.',
    'pocieszyć | obudzić | zmartwić',
  ],
  szczegół: [
    'Opowiedz mi o imieninach cioci ze wszystkimi ___: co było na stole, kto się spóźnił i kto wyszedł pierwszy.',
    'szczegółami | wyjątkami | błędami',
  ],
  dosłownie: [
    'Nie tłumacz przysłów ___, słowo po słowie, bo wyjdzie coś bardzo dziwnego.',
    'dosłownie | swobodnie | ogólnie',
  ],
  'dać sobie spokój': [
    'Po dwóch latach lekcji nie umiem zagrać nawet kolędy, więc ___ i sprzedaję skrzypce.',
    'daję sobie spokój | daję sobie radę | daję sobie czas',
  ],
};

export const signs: Record<string, Sign> = {
  wyjaśnić: 'mdi:human-male-board-poll',
  opowiadać: 'mdi:book-open',
  opisać: 'mdi:text-box',
  przeprosić: 'mdi:emoticon-sad',
  zaproponować: 'mdi:lightbulb-on',
  ustalić: 'mdi:calendar-check',
  ostrzec: 'mdi:sign-caution',
  przekonać: 'mdi:comment-quote',
  namówić: 'mdi:comment-arrow-right',
  zachęcić: 'mdi:hand-clap',
  zaprzeczyć: 'mdi:cancel',
  kłótnia: 'mdi:emoticon-angry',
  rozmówca: 'mdi:face-woman-profile',
  milczeć: 'mdi:volume-mute',
  wspomnieć: 'mdi:comment-text',
  'odezwać się': 'mdi:phone-ring',
  przedstawić: 'mdi:presentation-play',
  pochwalić: 'mdi:star-circle',
  krytykować: 'mdi:lead-pencil',
  pogratulować: 'mdi:party-popper',
  życzyć: 'mdi:horseshoe',
  rada: 'mdi:owl',
  doradzić: 'mdi:lectern',
  pocieszyć: 'fa:hand-holding-heart',
  szczegół: 'mdi:loupe',
  dosłownie: 'mdi:text-account',
  'dać sobie spokój': 'fa:peace',
};
