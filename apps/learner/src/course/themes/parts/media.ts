import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'czasopismo',
    'журнал (издание)',
    'a magazine',
    'Prenumeruję *czasopismo* o porządkach. Stare numery leżą wszędzie.'
  ),
  noun(
    'artykuł',
    'статья',
    'an article',
    'Napisałem *artykuł* o punktualności i oddałem go po terminie.'
  ),
  noun(
    'nagłówek',
    'заголовок',
    'a headline',
    '*Nagłówek* obiecywał sensację, a w środku zmieniali godziny pracy poczty.'
  ),
  noun(
    'dziennikarz',
    'журналист',
    'a journalist',
    '*Dziennikarz* przyszedł pytać o remont, a wyszedł z przepisem na sernik.'
  ),
  noun(
    'wywiad',
    'интервью',
    'an interview',
    'W *wywiadzie* aktor wyznał, że prywatnie najchętniej śpi.'
  ),
  noun(
    'wydarzenie',
    'событие',
    'an event',
    'Największe *wydarzenie* tygodnia: winda pojechała na samą górę.'
  ),
  noun(
    'źródło',
    'источник',
    'a source, a spring',
    'Moim *źródłem* wiadomości jest pani z kiosku. Działa od szóstej.'
  ),
  noun(
    'odcinek',
    'серия, выпуск',
    'an episode',
    '„Jeszcze jeden *odcinek*”, powiedziałem o dwudziestej drugiej. I o trzeciej.'
  ),
  noun(
    'nagranie',
    'аудио- или видеозапись',
    'a recording',
    'Odsłuchałam swoje *nagranie* i zapytałam, kim jest ta pani z nosowym głosem.'
  ),
  noun(
    'słuchacz',
    'слушатель',
    'a listener',
    'Karolina pozdrowiła wszystkich *słuchaczy*, a o trzeciej w nocy był jeden.'
  ),
  noun(
    'czytelnik',
    'читатель',
    'a reader',
    '*Czytelnik* napisał, że w krzyżówce brakuje jednej kratki. Miał rację.'
  ),
  verb(
    'opublikować',
    'опубликовать',
    'to publish',
    'Gazeta *opublikowała* mój wiersz. Na stronie z ogłoszeniami o sprzedaży mebli.',
    { pair: 'publikować' }
  ),
  noun(
    'komentarz',
    'комментарий',
    'a comment',
    'Pod przepisem na zupę jest sześćset *komentarzy* i żaden o zupie.'
  ),
  other(
    'fałszywy',
    'ложный, поддельный',
    'false, fake',
    '*Fałszywy* alarm: to nie pożar, to Szarlotka otworzyła piekarnik.'
  ),
  other(
    'sławny',
    'знаменитый',
    'famous',
    'Dzejson stał się *sławny*, bo ostrzygł psa burmistrza przed kamerami.',
    { also: ['słynny', 'znany'] }
  ),
  noun(
    'wpis',
    'пост, запись в блоге',
    'a post, an entry',
    'Ostatni *wpis* na blogu o systematyczności jest sprzed dwóch lat.',
    { like: ['ogłoszenie'] }
  ),
  noun(
    'ankieta',
    'опрос, анкета',
    'a survey, a questionnaire',
    '*Ankieta* miała zająć dwie minuty. Jestem przy pytaniu czterdziestym.'
  ),
  verb(
    'ogłosić',
    'объявить во всеуслышание',
    'to announce',
    'Szarlotka *ogłosiła*, że koniec z pieczeniem. Wytrwała do podwieczorku.',
    { pair: 'ogłaszać' }
  ),
  noun(
    'pilot',
    'пульт от телевизора',
    'a remote control',
    'W naszym domu *pilot* ma większą władzę niż ktokolwiek.'
  ),
  other(
    'na bieżąco',
    'в курсе, по ходу дела',
    'up to date',
    'Karolina jest *na bieżąco* ze wszystkim, także z tym, co dopiero planujesz.'
  ),
  verb(
    'zmyślić',
    'выдумать',
    'to make up',
    '*Zmyśliłem* na poczekaniu nazwisko autora, a profesor powiedział, że go zna.',
    { pair: 'zmyślać' }
  ),
  other(
    'wiarygodny',
    'достоверный, надёжный',
    'credible',
    'Twoja wymówka byłaby bardziej *wiarygodna* bez smoka.'
  ),
];

export const gaps: Record<string, Gap> = {
  czasopismo: [
    'W poczekalni leży tylko jedno kolorowe ___ o ogrodach, i to sprzed pięciu lat.',
    'czasopismo | zaproszenie | zaświadczenie',
  ],
  artykuł: [
    'Przeczytałam w gazecie długi ___ o nowym moście i już wiem, czemu go jeszcze nie ma.',
    'artykuł | mandat | rachunek',
  ],
  nagłówek: [
    'Przeczytał tylko ___ artykułu i już się oburza, a o co naprawdę chodzi, napisali niżej.',
    'nagłówek | kanał | paragon',
  ],
  dziennikarz: [
    'Jakiś ___ zadawał burmistrzowi pytania i zapisywał odpowiedzi do artykułu.',
    'dziennikarz | hydraulik | lokator',
  ],
  wywiad: [
    'Aktorka udzieliła gazecie długiego ___, w którym opowiedziała o swoim dzieciństwie.',
    'wywiadu | kredytu | urlopu',
  ],
  wydarzenie: [
    'Otwarcie nowej biblioteki to w naszym miasteczku wielkie ___: przyszła nawet orkiestra.',
    'wydarzenie | nagranie | skierowanie',
  ],
  źródło: [
    'Nie uwierzę w tę plotkę, dopóki nie powiesz, skąd ją masz. Podaj ___!',
    'źródło | rozmiar | rachunek',
  ],
  odcinek: [
    'Serial urwał się w najciekawszym momencie, a następny ___ dopiero za tydzień.',
    'odcinek | przystanek | peron',
  ],
  nagranie: [
    'Nie było mnie na wykładzie, ale kolega przysłał ___, więc wysłuchałam wszystkiego w autobusie.',
    'nagranie | zaświadczenie | skierowanie',
  ],
  słuchacz: [
    'Mój dziadek nie opuścił ani jednej audycji. Jest najwierniejszym ___ tej stacji.',
    'słuchaczem | lokatorem | hydraulikiem',
  ],
  czytelnik: [
    'Jako stały ___ tej gazety od razu widzę, że prognoza pogody jest na innej stronie.',
    'czytelnik | pacjent | pasażer',
  ],
  opublikować: [
    'Redakcja postanowiła ___ mój list w sobotnim numerze, więc kupiłem dziesięć egzemplarzy.',
    'opublikować | wyrzucić | zapomnieć',
  ],
  komentarz: [
    'Pod artykułem napisałem krótki ___, że autor pomylił rzekę z jeziorem.',
    'komentarz | paragon | przelew',
  ],
  fałszywy: [
    'Ten mejl o wygranej jest na pewno ___: w żadnym konkursie nie brałam udziału.',
    'fałszywy | szczery | uprzejmy',
  ],
  sławny: [
    'Jeszcze rok temu nikt go nie znał, a dziś jest ___: obcy ludzie proszą o autograf.',
    'sławny | samotny | nieśmiały',
  ],
  wpis: [
    'Autorka bloga dodała nowy ___ o tym, jak przetrwać remont w kawalerce.',
    'wpis | abonament | mandat',
  ],
  ankieta: [
    'Proszę wypełnić krótką ___: chcemy wiedzieć, co pasażerowie myślą o nowym rozkładzie.',
    'ankietę | receptę | walizkę',
  ],
  ogłosić: [
    'Jutro w południe szkoła ma ___ wyniki konkursu, więc od rana wszyscy czekają.',
    'ogłosić | zapomnieć | wygrać',
  ],
  pilot: [
    'Chcę przełączyć kanał, ale nigdzie nie ma ___. Pewnie znowu wpadł pod poduszkę.',
    'pilota | portfela | parasola',
  ],
  'na bieżąco': [
    'Codziennie rano słucham wiadomości, więc jestem ___ i wiem, co się dzieje w mieście.',
    'na bieżąco | na zapas | na zmianę',
  ],
  zmyślić: [
    'Żadnego krokodyla w stawie nie było. Chłopcy musieli go ___, żeby trafić do gazety.',
    'zmyślić | zapamiętać | wyrzucić',
  ],
  wiarygodny: [
    'Ta gazeta sprawdza każdą informację dwa razy, więc uważam ją za ___.',
    'wiarygodną | nieśmiałą | zazdrosną',
  ],
};

export const signs: Record<string, Sign> = {
  czasopismo: 'mdi:notebook',
  artykuł: 'mdi:newspaper-variant',
  nagłówek: 'mdi:text-short',
  dziennikarz: 'mdi:microphone-message',
  wywiad: 'mdi:chat-question',
  wydarzenie: 'mdi:ticket',
  źródło: 'mdi:fountain',
  odcinek: 'mdi:television-play',
  nagranie: 'mdi:record-circle',
  słuchacz: 'mdi:headphones',
  czytelnik: 'mdi:account-school',
  opublikować: 'mdi:publish',
  komentarz: 'mdi:comment',
  fałszywy: 'mdi:close-circle',
  sławny: 'mdi:star-shooting',
  wpis: 'mdi:post',
  ankieta: 'mdi:poll',
  ogłosić: 'mdi:broadcast',
  pilot: 'mdi:remote-tv',
  'na bieżąco': 'mdi:rss',
  zmyślić: 'mdi:magic-staff',
  wiarygodny: 'mdi:newspaper-check',
};
