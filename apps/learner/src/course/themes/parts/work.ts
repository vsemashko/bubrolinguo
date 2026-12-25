import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'rozmowa kwalifikacyjna',
    'собеседование',
    'a job interview',
    'Na *rozmowie kwalifikacyjnej* Dzejson naprawił im drzwi i od razu dostał pracę.'
  ),
  noun('doświadczenie', 'опыт', 'experience', 'Mam dziesięć lat *doświadczenia* w szukaniu pracy.'),
  verb(
    'zatrudnić',
    'взять на работу',
    'to hire',
    'Opera *zatrudniła* pana Rudka jako stróża. Śpi bardzo czujnie.',
    { pair: 'zatrudniać' }
  ),
  noun(
    'szkolenie',
    'обучение, тренинг',
    'a training course',
    'Po *szkoleniu* „Jak odmawiać” nikt nie chciał posprzątać sali.'
  ),
  noun(
    'obowiązek',
    'обязанность',
    'a duty',
    'Do moich *obowiązków* należy podlewanie kwiatów i chwalenie szefa.'
  ),
  noun('nadgodziny', 'сверхурочные', 'overtime', 'Za *nadgodziny* płacą nam tu pizzą.'),
  noun(
    'podwyżka',
    'прибавка к зарплате',
    'a pay rise',
    'Poprosiłem o *podwyżkę*, a dostałem nowe krzesło.'
  ),
  noun(
    'współpracownik',
    'коллега по работе',
    'a co-worker',
    'Moi *współpracownicy* zjadają mi jogurt, ale zawsze ładnie przepraszają.',
    { also: ['kolega z pracy'] }
  ),
  noun(
    'wypłata',
    'зарплата, выплата',
    'pay, wages',
    'Do *wypłaty* zostały trzy dni i jedna puszka groszku.',
    { also: ['pensja', 'wynagrodzenie'] }
  ),
  noun(
    'awans',
    'повышение в должности',
    'a promotion at work',
    'Po *awansie* siedzę przy tym samym biurku, tylko maili jest dwa razy więcej.',
    { like: ['podwyżka'] }
  ),
  noun(
    'przerwa',
    'перерыв',
    'a break',
    'Mamy piętnaście minut *przerwy*, z czego dziesięć stoimy w kolejce po kawę.'
  ),
  noun(
    'umiejętność',
    'умение, навык',
    'a skill',
    'Spanie z otwartymi oczami to *umiejętność*, którą zdobywa się na zebraniach.',
    { like: ['doświadczenie'] }
  ),
  noun(
    'zespół',
    'команда, коллектив',
    'a team',
    'Jesteśmy zgranym *zespołem*: nikt nic nie robi i nikt o tym nie mówi.',
    { like: ['współpracownik'] }
  ),
  other(
    'odpowiedzialny',
    'ответственный',
    'responsible',
    'Kto jest *odpowiedzialny* za tort? Nikt się nie przyznaje, a wszyscy mają krem na nosie.'
  ),
  verb(
    'zwolnić',
    'уволить',
    'to dismiss, to sack',
    'Opera chciała *zwolnić* pana Rudka, ale nikt nie miał odwagi go obudzić.',
    { pair: 'zwalniać' }
  ),
];

export const gaps: Record<string, Gap> = {
  'rozmowa kwalifikacyjna': [
    'Na ___ zapytali, gdzie się widzę za pięć lat. Powiedziałem, że na emeryturze.',
    'rozmowie kwalifikacyjnej | złotej rączce | ciszy nocnej',
  ],
  doświadczenie: [
    'Szukają kogoś, kto ma dwadzieścia lat i trzydzieści lat ___.',
    'doświadczenia | zaświadczenia | zwolnienia',
  ],
  zatrudnić: [
    'Kawiarnia chce ___ kelnera, który nie zjada ciastek. Szarlotka się nie zgłosiła.',
    'zatrudnić | odebrać | przymierzyć',
  ],
  szkolenie: [
    'Firma wysłała nas na dwudniowe ___ z obsługi nowej drukarki. Wygrała drukarka.',
    'szkolenie | zaświadczenie | lotnisko',
  ],
  obowiązek: [
    'Mój jedyny ___ w tym domu to karmienie kota. Kot twierdzi, że go zaniedbuję.',
    'obowiązek | paragon | peron',
  ],
  nadgodziny: [
    'Szef płaci podwójnie za ___, więc wracam do domu, kiedy dzieci już śpią.',
    'nadgodziny | słuchawki | kapcie',
  ],
  podwyżka: [
    'Pracuję tu od siedmiu lat za te same pieniądze. Czas poprosić szefa o ___!',
    'podwyżkę | przesiadkę | pamiątkę',
  ],
  współpracownik: [
    'Siedzę w biurze z pięcioma ___ i jedną drukarką. Najmilsza jest drukarka.',
    'współpracownikami | kwadransami | peronami',
  ],
  wypłata: [
    'Rano na moim koncie pojawiła się ___. Wieczorem zabrał ją czynsz.',
    'wypłata | mgła | kolejka',
  ],
  awans: [
    'Karolina dostała ___ na kierowniczkę działu. Pierwsza decyzja: żadnych zebrań przed dziesiątą.',
    'awans | kaszel | peron',
  ],
  przerwa: [
    'Zróbmy krótką ___, bo od pół godziny nikt mnie nie słucha, nawet ja.',
    'przerwę | przychodnię | piwnicę',
  ],
  umiejętność: [
    'Do CV wpisałam tylko jedną ___: umiem zakończyć rozmowę z ciocią w pięć minut.',
    'umiejętność | kolejkę | walizkę',
  ],
  zespół: [
    'W naszym ___ każdy ma swoją rolę: Teodor planuje, a reszta kiwa głową.',
    'zespole | bagażu | kaszlu',
  ],
  odpowiedzialny: [
    'Szukamy ___ osoby do opieki nad kotem. Kot osobiście sprawdzi referencje.',
    'odpowiedzialnej | nieczynnej | umeblowanej',
  ],
  zwolnić: [
    'Firma ___ pół działu, a potem dziwiła się, że nikt nie odbiera telefonu.',
    'zwolniła | zakręciła | przymierzyła',
  ],
};

export const signs: Record<string, Glyph> = {
  'rozmowa kwalifikacyjna': 'chatbubbles',
  doświadczenie: 'ribbon',
  zatrudnić: 'person-add',
  szkolenie: 'school',
  obowiązek: 'checkbox',
  nadgodziny: 'hourglass',
  podwyżka: 'trending-up',
  współpracownik: 'people',
  wypłata: 'mail-open',
  awans: 'podium',
  przerwa: 'pause',
  umiejętność: 'build',
  zespół: 'extension-puzzle',
  odpowiedzialny: 'briefcase',
  zwolnić: 'person-remove',
};
