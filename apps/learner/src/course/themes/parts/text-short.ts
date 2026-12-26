import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'nwm',
    'не знаю',
    'I don’t know',
    '– O której kończy się film? – Jeszcze *nwm*, dopiero weszliśmy do kina.',
    { expansion: 'nie wiem', also: ['nw'], like: ['nie mam zielonego pojęcia'] }
  ),
  other(
    'dzk',
    'спасибо',
    'thanks',
    '– Masz tu zdjęcie notatek z piątku. – *dzk*, ratujesz mi życie!',
    { expansion: 'dzięki', also: ['thx'], like: ['dzięki', 'wielkie dzięki'] }
  ),
  other(
    'wgl',
    'вообще, совсем',
    'at all, in general',
    'Czemu *wgl* nie odpisujesz? Wszystko okej?',
    { expansion: 'w ogóle', like: ['w ogóle'] }
  ),
  other(
    'spk',
    'окей, без проблем',
    'OK, no worries',
    '– Mogę oddać ci książkę jutro? – *spk*, nie ma pośpiechu.',
    { expansion: 'spoko', like: ['spoko', 'okej', 'nie ma sprawy'] }
  ),
  other('zw', 'сейчас вернусь', 'be right back', '*zw*, tylko otworzę kurierowi.', {
    expansion: 'zaraz wracam',
    like: ['zaraz'],
  }),
  other(
    'jbc',
    'если что, на всякий случай',
    'just in case, if you need anything',
    '*jbc*, mam w aucie dwa wolne miejsca.',
    { expansion: 'jakby co', like: ['jakby co', 'w razie czego'] }
  ),
  other(
    'pw',
    'личное сообщение',
    'a private message',
    'Nie podawaj numeru na grupie. Wyślij mi *PW*.',
    {
      expansion: 'prywatna wiadomość',
      readingInText: 'pe wu',
      like: ['napisz na priv', 'wiadomość'],
    }
  ),
  other(
    'pzdr',
    'привет, всего хорошего',
    'greetings, cheers',
    'Dzięki za wczoraj, *pzdr* z Krakowa!',
    {
      expansion: 'pozdrawiam',
      readingInText: 'pozdrowienia',
      also: ['pozdro'],
      like: ['pozdrawiać'],
    }
  ),
  other(
    'kc',
    'люблю тебя',
    'I love you',
    '– Zostawiłam ci ostatniego pieroga. – *kc*! Jesteś najlepsza.',
    { expansion: 'kocham cię', like: ['kochać'] }
  ),
  other(
    'xd',
    'смеющийся смайлик, ахаха',
    'a laughing face, haha',
    '– Szukam telefonu i świecę sobie latarką w telefonie. – *XD*',
    {
      expansion: 'śmiech',
      readingInText: 'iks de',
      also: ['xdd', 'xddd'],
      like: ['śmiać się', 'ale jaja'],
    }
  ),
  other('cb', 'тебя', 'you (as in “for you”)', 'Mam coś dla *cb*. Zajrzyj do szafki.', {
    expansion: 'ciebie',
    like: ['ty'],
  }),
  other('sb', 'себе', 'to oneself', 'Zrobię *sb* herbatę. Tobie też zrobić?', {
    expansion: 'sobie',
    like: ['siebie'],
  }),
  other(
    'bd',
    'буду, приду',
    'I’ll be, I’ll be there',
    '– Zdążysz przed ósmą? – Tak, *bd* o wpół do ósmej.',
    { expansion: 'będę', like: ['być'] }
  ),
  other(
    'ocb',
    'в чём дело?',
    'what’s going on?',
    'Wychodzę na chwilę, wracam, a tu sto nowych wiadomości. *ocb*?',
    { expansion: 'o co biega', like: ['o co chodzi'] }
  ),
  other(
    'nmzc',
    'не за что',
    'you’re welcome',
    '– Dzięki za podwózkę! – *nmzc*, i tak jechałam w tę stronę.',
    { expansion: 'nie ma za co', like: ['nie ma za co'] }
  ),
  other(
    'imo',
    'по-моему',
    'in my opinion',
    '*IMO* lepiej spotkać się przy wejściu od strony parku.',
    { expansion: 'moim zdaniem', like: ['moim zdaniem'] }
  ),
  other(
    'btw',
    'кстати, между прочим',
    'by the way',
    '– Film zaczyna się o ósmej. – Super! *BTW*, masz jeszcze moją książkę?',
    { expansion: 'swoją drogą', like: ['swoją drogą', 'tak w ogóle', 'przy okazji'] }
  ),
  other(
    'pls',
    'пожалуйста, очень прошу',
    'please',
    'Podeślij adres jeszcze raz, *pls*. Mam rozładowany telefon i piszę z tabletu.',
    { expansion: 'proszę', also: ['plz'], like: ['prosić'] }
  ),
  other('tbh', 'честно говоря', 'to be honest', '*TBH*, wolę zostać dziś w domu i poczytać.', {
    expansion: 'szczerze mówiąc',
    like: ['szczerze mówiąc'],
  }),
  other('omg', 'о боже!', 'oh my God!', '*OMG*, udało mi się kupić bilety na ostatni koncert!', {
    expansion: 'o mój Boże',
    like: ['o kurczę', 'no proszę'],
  }),
];

export const gaps: Record<string, Gap> = {
  nwm: ['– Znasz już wyniki? – ___, jeszcze nie sprawdzałam.', 'nwm | dzk | pzdr'],
  dzk: ['– Wysłałam ci bilet na maila. – ___ za pomoc, stawiam ci kawę!', 'dzk | zw | ocb'],
  wgl: ['Od tygodnia mam nowy numer, a stary już ___ nie działa.', 'wgl | nwm | kc'],
  spk: ['– Przesunę spotkanie o kwadrans, może być? – ___, pasuje mi.', 'spk | zw | ocb'],
  zw: ['– Znikasz na długo? – Nie, ___, tylko pójdę po ładowarkę.', 'zw | kc | pw'],
  jbc: ['– Co mam zrobić, jeśli się zgubię? – ___ dzwoń, będę w pobliżu.', 'jbc | dzk | sb'],
  pw: ['– Podeślesz adres? – Zerknij na ___, już ci wysłałam.', 'pw | kc | pzdr'],
  pzdr: ['Jutro wracamy z wakacji. Do zobaczenia w szkole! ___ znad morza!', 'pzdr | wgl | ocb'],
  kc: ['– Tęsknię za tobą, kochanie. ___! – Ja ciebie też kocham!', 'kc | nwm | pw'],
  xd: ['– Mój kot zasnął w misce psa. – ___ Płaczę ze śmiechu!', 'xd | pzdr | pw'],
  cb: ['– Ta paczka jest dla mnie? – Tak, dla ___. Jest na niej twoje imię.', 'cb | sb | zw'],
  sb: ['– Kupujesz to komuś na prezent? – Nie, kupuję ___, od dawna o tym marzę.', 'sb | cb | kc'],
  bd: [
    '– Wpadniesz dziś na trening? – Tak, ___ na pewno, mam już strój w torbie.',
    'bd | nwm | pw',
  ],
  ocb: [
    '– Wszyscy piszą o jakiejś zmianie. ___? – Przenieśli koncert na niedzielę.',
    'ocb | pzdr | zw',
  ],
  nmzc: ['– Wielkie dzięki za notatki! – ___! Zawsze chętnie pomogę.', 'nmzc | nwm | ocb'],
  imo: ['– Co o tym myślisz? – ___ druga wersja wygląda lepiej.', 'imo | pw | kc'],
  btw: ['– Bilety już mamy. – Super! ___ kto bierze aparat?', 'btw | nmzc | sb'],
  pls: ['– Coś ci przywieźć? – Kup mi wodę, ___! Strasznie chce mi się pić.', 'pls | zw | cb'],
  tbh: ['– Powiedz szczerze, podobało ci się? – ___ trochę się nudziłem.', 'tbh | pzdr | dzk'],
  omg: ['– Zobacz, kto stoi za nami! – ___! To mój ulubiony aktor!', 'omg | zw | pw'],
};

export const signs: Record<string, Sign> = {};
