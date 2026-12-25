import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'hasło',
    'пароль',
    'a password',
    'Ustawiłam tak bezpieczne *hasło*, że sama nie mogę się zalogować.'
  ),
  noun(
    'zasięg',
    'связь, сигнал сети',
    'phone signal',
    'W górach nie mam *zasięgu*, więc szef musi sam o wszystkim decydować.',
    { also: ['sygnał'] }
  ),
  noun(
    'ekran',
    'экран',
    'a screen',
    'Przetarłam *ekran* rękawem i niechcący zadzwoniłam do byłego szefa.'
  ),
  noun(
    'klawiatura',
    'клавиатура',
    'a keyboard',
    'Kot zasnął na *klawiaturze* i wysłał klientowi trzy strony litery „j”.'
  ),
  noun(
    'drukarka',
    'принтер',
    'a printer',
    'Ta *drukarka* wyczuwa, kiedy się spieszysz, i wtedy się zacina.'
  ),
  noun(
    'plik',
    'файл',
    'a file',
    'Ostateczna wersja umowy jest w *pliku* „ostateczna, poprawiona, naprawdę”.'
  ),
  noun(
    'ładowarka',
    'зарядка для телефона',
    'a charger',
    'Mam w domu sześć *ładowarek* i żadna nie pasuje do tego telefonu.'
  ),
  noun(
    'aplikacja',
    'приложение в телефоне',
    'an app',
    '*Aplikacja* przypomina mi, żebym rzadziej patrzyła w telefon. Co dziesięć minut.'
  ),
  noun(
    'powiadomienie',
    'уведомление',
    'a notification',
    'Wyciszyłam wszystkie *powiadomienia* i pierwszy raz od roku usłyszałam ptaki.'
  ),
  verb(
    'zalogować się',
    'войти в аккаунт',
    'to log in',
    'Próbuję *zalogować się* do banku, ale system nie wierzy, że ja to ja.',
    { pair: 'logować się' }
  ),
  verb(
    'pobrać',
    'скачать',
    'to download',
    'Profesor *pobrał* aplikację do ćwiczenia pamięci i od razu o niej zapomniał.',
    { pair: 'pobierać', also: ['ściągnąć'] }
  ),
  verb(
    'usunąć',
    'удалить',
    'to delete, to remove',
    'Miałam *usunąć* stare zdjęcia, a oglądałam je do północy.',
    { pair: 'usuwać', also: ['skasować'] }
  ),
  verb(
    'wyłączyć',
    'выключить',
    'to turn off, to switch off',
    'Przed koncertem proszę *wyłączyć* telefony i obudzić pana Rudka.',
    { pair: 'wyłączać' }
  ),
  verb(
    'nagrać',
    'записать звук или видео',
    'to record',
    'Bociana *nagrała* mi sygnał budzika i teraz razem ze mną wstaje cała ulica.',
    { pair: 'nagrywać' }
  ),
  verb(
    'kliknąć',
    'кликнуть',
    'to click',
    'Żeby się zapisać, wystarczy raz *kliknąć*. Żeby się wypisać, trzeba wysłać list.',
    { pair: 'klikać' }
  ),
  verb(
    'udostępnić',
    'поделиться (файлом, ссылкой)',
    'to share (a file, a link)',
    'Szarlotka *udostępniła* przepis na sernik, ale bez najważniejszego składnika.',
    { pair: 'udostępniać' }
  ),
];

export const gaps: Record<string, Gap> = {
  hasło: [
    'Trzy razy wpisałem złe ___ i bank zablokował mi konto. Słusznie, ja też bym sobie nie zaufał.',
    'hasło | wiadro | pranie',
  ],
  zasięg: [
    'W piwnicy nie ma ___, więc nikt się do mnie nie dodzwoni. Siedzę tu od rana i bardzo mi się podoba.',
    'zasięgu | peronu | mrozu',
  ],
  ekran: [
    'Telefon wypadł mi z ręki. Cały ___ jest popękany i wszyscy na zdjęciach mają zmarszczki.',
    'ekran | nocleg | urlop',
  ],
  klawiatura: [
    'Wylałam kawę na ___ i teraz działa tylko litera „ż”. Piszę bardzo krótkie maile.',
    'klawiaturę | wycieczkę | podwyżkę',
  ],
  drukarka: [
    'Kto włożył do ___ różowy papier? Umowa wygląda jak zaproszenie na urodziny.',
    'drukarki | gorączki | przesiadki',
  ],
  plik: [
    'Nie mogę otworzyć tego ___. Nazywa się „ważne”, więc pewnie to zdjęcie kota.',
    'pliku | kataru | peronu',
  ],
  ładowarka: [
    'Telefon zaraz padnie, a ___ została w hotelu, w gniazdku za łóżkiem. Mają tam już całą kolekcję.',
    'ładowarka | patelnia | przesiadka',
  ],
  aplikacja: [
    'Mam w telefonie ___, która liczy kroki. Dziś naliczyła osiem, wszystkie do lodówki.',
    'aplikację | piwnicę | przesiadkę',
  ],
  powiadomienie: [
    'Telefon piszczy, bo ktoś na drugim końcu Polski zjadł obiad. Jak wyłączyć te ___?',
    'powiadomienia | zaświadczenia | lotniska',
  ],
  'zalogować się': [
    'Nie mogę się ___ na swoje konto. Hasło zna tylko mój stary komputer, a on milczy.',
    'zalogować | wyprowadzić | przeziębić',
  ],
  pobrać: [
    'Formularz można ___ ze strony urzędu, jeśli strona akurat ma dobry dzień.',
    'pobrać | usmażyć | zatrudnić',
  ],
  usunąć: [
    'Przez pomyłkę ___ pół prezentacji. Szef powiedział, że wreszcie jest dobra.',
    'usunęłam | zatrudniłam | ostrzygłam',
  ],
  wyłączyć: [
    '___ wreszcie ten telewizor, bo od godziny nikt go nie ogląda, nawet kot.',
    'Wyłącz | Podlej | Zwiedź',
  ],
  nagrać: [
    'Nie mogę teraz rozmawiać. ___ wiadomość po sygnale, najlepiej w punktach.',
    'Nagraj | Podlej | Usmaż',
  ],
  kliknąć: [
    'Nie ___ w ten link! Bank nigdy nie pisze „kochany kliencie”.',
    'klikaj | skręcaj | parkuj',
  ],
  udostępnić: [
    'Teodor ___ nam swój kalendarz i teraz wszyscy wiedzą, kiedy myje okna.',
    'udostępnił | usmażył | ostrzygł',
  ],
};

export const signs: Record<string, Glyph> = {
  hasło: 'key',
  zasięg: 'cellular',
  ekran: 'phone-portrait',
  klawiatura: 'keypad',
  drukarka: 'print',
  plik: 'document',
  ładowarka: 'battery-charging',
  aplikacja: 'apps',
  powiadomienie: 'notifications',
  'zalogować się': 'log-in',
  pobrać: 'cloud-download',
  usunąć: 'trash',
  wyłączyć: 'power',
  nagrać: 'mic',
  kliknąć: 'navigate',
  udostępnić: 'share-social',
};
