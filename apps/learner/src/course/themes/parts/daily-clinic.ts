import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'umówić się na wizytę',
    'записаться на приём',
    'to book an appointment',
    'Dzień dobry, chciałabym *umówić się na wizytę* u doktora Nowaka.',
    {
      pair: 'umawiać się na wizytę',
      also: ['umówić wizytę', 'zapisać się na wizytę', 'zapisać się do lekarza'],
      like: ['umówić się', 'zapisać się', 'zarezerwować'],
    }
  ),
  other(
    'jaki jest najbliższy wolny termin',
    'на какое ближайшее время можно записаться?',
    'what’s the earliest available appointment?',
    '– *Jaki jest najbliższy wolny termin*? – Za godzinę, jeśli zdąży pan dojechać.',
    {
      also: [
        'jaki jest najbliższy termin',
        'kiedy jest najbliższy wolny termin',
        'kiedy jest najbliższy termin',
      ],
    }
  ),
  noun(
    'lekarz rodzinny',
    'семейный врач',
    'a family doctor',
    'Mój *lekarz rodzinny* pamięta, jak mama przywoziła mnie tu w wózku.',
    { also: ['lekarka rodzinna', 'lekarz pierwszego kontaktu'], like: ['lekarz', 'doktor'] }
  ),
  noun(
    'teleporada',
    'консультация врача по телефону',
    'a phone consultation with a doctor',
    'Przez całą *teleporadę* kot próbował mi powiedzieć coś do drugiego ucha.',
    { also: ['porada telefoniczna', 'konsultacja telefoniczna'] }
  ),
  verb(
    'przełożyć wizytę',
    'перенести приём на другое время',
    'to reschedule an appointment',
    'Muszę *przełożyć wizytę* u dentysty, bo o tej samej porze mam egzamin.',
    {
      pair: 'przekładać wizytę',
      also: ['przesunąć wizytę', 'zmienić termin wizyty', 'przenieść wizytę'],
      like: ['przełożyć'],
    }
  ),
  verb(
    'odwołać wizytę',
    'отменить запись на приём',
    'to cancel an appointment',
    'Ktoś *odwołał wizytę* i nagle znalazło się dla mnie miejsce na dziś.',
    {
      pair: 'odwoływać wizytę',
      also: ['anulować wizytę', 'zrezygnować z wizyty'],
      like: ['odwołać'],
    }
  ),
  other(
    'czy potrzebuję skierowania',
    'мне нужно направление?',
    'do I need a referral?',
    '– *Czy potrzebuję skierowania* na to badanie? – Chwileczkę, już sprawdzam.',
    {
      also: [
        'czy trzeba mieć skierowanie',
        'czy muszę mieć skierowanie',
        'czy potrzebne jest skierowanie',
        'czy jest potrzebne skierowanie',
      ],
    }
  ),
  other(
    'czy mają państwo ten lek',
    'у вас есть это лекарство?',
    'do you have this medicine in stock?',
    'Obracam telefon ekranem do farmaceuty. „*Czy mają państwo ten lek*?”',
    {
      also: [
        'czy macie ten lek',
        'czy ten lek jest dostępny',
        'czy jest ten lek',
        'czy mają państwo to lekarstwo',
      ],
    }
  ),
  verb(
    'zrealizować receptę',
    'получить лекарство по рецепту',
    'to get a prescription filled',
    'Chcę *zrealizować receptę*, a w telefonie zamiast kodu pokazuję zdjęcie kota.',
    {
      pair: 'realizować receptę',
      also: ['wykupić receptę', 'wykupić lek na receptę', 'wykupić leki na receptę'],
    }
  ),
  noun(
    'zamiennik',
    'аналог, заменитель лекарства',
    'an alternative brand of a medicine',
    'Farmaceutka pokazała mi *zamiennik* w prawie takim samym opakowaniu.',
    { also: ['zamiennik leku', 'odpowiednik leku'] }
  ),
  noun(
    'poradnia',
    'амбулаторное отделение, консультация',
    'an outpatient clinic',
    'W tym budynku są trzy *poradnie*. Oczywiście trafiłem najpierw do dwóch pozostałych.',
    { like: ['przychodnia', 'klinika'] }
  ),
  noun(
    'rejestracja telefoniczna',
    'запись по телефону',
    'booking by phone',
    'Na stronie przychodni jest wielki napis „*Rejestracja telefoniczna*”, a pod nim trzy numery.',
    {
      also: ['zapisy telefoniczne', 'zapisy przez telefon', 'rejestracja przez telefon'],
      like: ['rejestracja'],
    }
  ),
  other(
    'mam wizytę na dziesiątą',
    'у меня запись на десять',
    'I have an appointment at ten',
    'Pan Rudek od ósmej powtarza „*Mam wizytę na dziesiątą*” i patrzy na zegarek.',
    {
      also: [
        'mam wizytę o dziesiątej',
        'jestem umówiony na dziesiątą',
        'jestem umówiona na dziesiątą',
        'mam wizytę na 10',
        'mam wizytę o 10',
      ],
    }
  ),
  noun(
    'poczekalnia',
    'зал ожидания',
    'a waiting room',
    'W *poczekalni* stoi akwarium. Ryby już chyba znają wszystkich pacjentów.',
    { like: ['kolejka'] }
  ),
  other(
    'do którego gabinetu mam iść',
    'в какой кабинет мне идти?',
    'which consulting room should I go to?',
    'Znam nazwisko lekarki, ale *do którego gabinetu mam iść*?',
    {
      also: [
        'do którego gabinetu mam pójść',
        'do jakiego gabinetu mam iść',
        'do którego gabinetu mam się udać',
        'do którego gabinetu',
      ],
    }
  ),
  verb(
    'odebrać wyniki badań',
    'забрать результаты анализов',
    'to collect test results',
    'Przyszłam *odebrać wyniki badań*. Już na mnie czekały w podpisanej kopercie.',
    {
      pair: 'odbierać wyniki badań',
      also: ['odebrać wyniki', 'odebrać wyniki analiz'],
      like: ['wynik'],
    }
  ),
  noun(
    'farmaceuta',
    'фармацевт',
    'a pharmacist',
    '*Farmaceuta* rozpoznał nazwę leku po pierwszych trzech literach. Więcej nie pamiętałem.',
    { also: ['farmaceutka', 'aptekarz', 'aptekarka'] }
  ),
  noun(
    'kod e-recepty',
    'код электронного рецепта',
    'an e-prescription code',
    'Przy kasie w aptece szukam *kodu e-recepty* w wiadomościach od lekarza.',
    { also: ['kod do e-recepty', 'kod recepty elektronicznej', 'kod do recepty elektronicznej'] }
  ),
  other(
    'bez recepty',
    'без рецепта',
    'over the counter, without a prescription',
    'Przepraszam, czy te krople są *bez recepty*?',
    { also: ['bez recepty lekarskiej'] }
  ),
  noun(
    'apteka dyżurna',
    'дежурная аптека',
    'a pharmacy on duty',
    'Gdzie jest najbliższa *apteka dyżurna*? Ta przy rynku jest już zamknięta.',
    { also: ['dyżurna apteka', 'apteka dyżurująca'], like: ['apteka'] }
  ),
];

export const gaps: Record<string, Gap> = {
  'umówić się na wizytę': [
    'Nie mam jeszcze żadnego terminu u dentysty. Dzwonię po raz pierwszy, żeby ___.',
    'umówić się na wizytę | odwołać wizytę | przełożyć wizytę',
  ],
  'jaki jest najbliższy wolny termin': [
    'Chcę przyjść jak najszybciej, nawet dziś. Jaki jest ___ wolny termin?',
    'najbliższy | najpóźniejszy | najdroższy',
  ],
  'lekarz rodzinny': [
    'W przychodni i babcią, i jej małym wnukiem opiekuje się ten sam ___, doktor Lis.',
    'lekarz rodzinny | lekarz weterynarii | lekarz sądowy',
  ],
  teleporada: [
    'Lekarka zadzwoni do mnie o trzeciej. Porozmawiamy przez telefon. To będzie ___.',
    'teleporada | wizyta domowa | wizyta w gabinecie',
  ],
  'przełożyć wizytę': [
    'Chcę przyjść w czwartek zamiast we wtorek. Czy mogę ___?',
    'przełożyć wizytę | opłacić wizytę | potwierdzić wizytę',
  ],
  'odwołać wizytę': [
    'Mam już termin w innej przychodni. Tutaj chcę ___ i zwolnić miejsce dla kogoś innego.',
    'odwołać wizytę | zarezerwować wizytę | potwierdzić wizytę',
  ],
  'czy potrzebuję skierowania': [
    'Chcę się zapisać do specjalisty. Czy potrzebuję ___ od lekarza rodzinnego?',
    'skierowania | paragonu | biletu',
  ],
  'czy mają państwo ten lek': [
    'W pierwszej aptece zabrakło tabletek z mojej recepty. W drugiej pytam, czy są na miejscu. „___?”',
    'Czy mają państwo ten lek | Czy przyjmują państwo karty | Czy mają państwo drobne',
  ],
  'zrealizować receptę': [
    'Mam już receptę od lekarza. W której aptece mogę ją ___?',
    'zrealizować | wystawić | przepisać',
  ],
  zamiennik: [
    'Nie ma tej marki. Pytam o taki sam lek innego producenta, czyli o ___.',
    'zamiennik | opatrunek | zastrzyk',
  ],
  poradnia: [
    'Przyjmują tu specjaliści, a po konsultacji pacjent wraca do domu. To ___, nie oddział szpitalny.',
    'poradnia | rejestracja | portiernia',
  ],
  'rejestracja telefoniczna': [
    'Nie zapisujemy przez internet ani na miejscu. Proszę zadzwonić, działa u nas tylko rejestracja ___.',
    'telefoniczna | internetowa | osobista',
  ],
  'mam wizytę na dziesiątą': [
    'Jest za pięć dziesiąta, a lekarz przyjmie mnie za pięć minut. Mam wizytę na ___.',
    'dziesiątą | dziewiątą | jedenastą',
  ],
  poczekalnia: [
    'Przed gabinetem jest sala z krzesłami. Tu pacjenci czekają na swoją kolej. To ___.',
    'poczekalnia | szatnia | sypialnia',
  ],
  'do którego gabinetu mam iść': [
    'Na korytarzu widzę troje drzwi, każde z innym numerem. Pytam w rejestracji o drogę. „___?”',
    'Do którego gabinetu mam iść | O której godzinie mam przyjść | Do kogo mam zadzwonić',
  ],
  'odebrać wyniki badań': [
    'Wczoraj oddałem krew do badania. Dziś w laboratorium chcę ___ i pokazać je lekarzowi.',
    'odebrać wyniki badań | odebrać klucze | odebrać bilety',
  ],
  farmaceuta: [
    'Za ladą w aptece stoi pan w białym fartuchu. Sprawdza recepty i wydaje leki. To ___.',
    'farmaceuta | fizjoterapeuta | ratownik',
  ],
  'kod e-recepty': [
    'Pokazuję w aptece wiadomość od lekarza. Farmaceuta prosi, żebym przeczytał na głos ___.',
    'kod e-recepty | kod pocztowy | kod do domofonu',
  ],
  'bez recepty': [
    'Nie mam żadnego dokumentu od lekarza. Pytam, czy mogę kupić tę maść ___.',
    'bez recepty | bez kolejki | bez torby',
  ],
  'apteka dyżurna': [
    'Na drzwiach jest adres apteki, w której nawet w środku nocy ktoś obsługuje pacjentów. To apteka ___.',
    'dyżurna | internetowa | domowa',
  ],
};

export const signs: Record<string, Sign> = {
  teleporada: 'call-outline',
  zamiennik: 'swap-horizontal-outline',
  poradnia: 'medkit-outline',
  poczekalnia: 'hourglass-outline',
  farmaceuta: 'medical-outline',
};
