import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other('co tam', 'ну как оно?', 'what’s up?', '– Hej, *co tam*? – W końcu mam wolną sobotę!', {
    also: ['jak tam', 'co tam słychać', 'co słychać', 'jak leci', 'co nowego', 'jak się masz'],
    like: ['co słychać', 'jak leci', 'a co u ciebie', 'cześć'],
  }),
  other(
    'dawno się nie widzieliśmy',
    'давно не виделись',
    'long time no see',
    'Ale ten mały urósł! *Dawno się nie widzieliśmy*.',
    {
      also: [
        'dawno się nie widziałyśmy',
        'dawno cię nie widziałam',
        'dawno cię nie widziałem',
        'kopę lat',
      ],
    }
  ),
  other(
    'a co u ciebie',
    'а у тебя как дела?',
    'and how are things with you?',
    'U mnie po staremu. *A co u ciebie*? Nadal mieszkasz w Łodzi?',
    {
      also: [
        'co u ciebie',
        'a u ciebie',
        'a jak u ciebie',
        'a co tam u ciebie',
        'a co u ciebie słychać',
        'a co słychać u ciebie',
      ],
      like: ['co słychać', 'jak leci'],
    }
  ),
  other(
    'masz chwilę',
    'есть минутка?',
    'have you got a minute?',
    'Aniu, *masz chwilę*? Pokażę ci zdjęcia z wesela.',
    {
      also: [
        'czy masz chwilę',
        'masz może chwilę',
        'masz wolną chwilę',
        'masz chwilkę',
        'czy masz minutkę',
        'masz minutkę',
        'masz minutę',
        'masz moment',
        'masz sekundę',
      ],
      like: ['możemy pogadać', 'masz dziś czas'],
    }
  ),
  other(
    'możemy pogadać',
    'можем поговорить?',
    'can we have a chat?',
    '– *Możemy pogadać*? – Jasne, tylko wyjdę z autobusu.',
    {
      also: [
        'czy możemy pogadać',
        'możemy chwilę pogadać',
        'możemy porozmawiać',
        'pogadamy',
        'możemy sobie pogadać',
        'porozmawiamy',
      ],
      like: ['gadać'],
    }
  ),
  other(
    'masz dziś czas',
    'у тебя сегодня есть время?',
    'are you free today?',
    '*Masz dziś czas* po pracy? Mam dwa bilety do kina.',
    {
      also: [
        'masz dzisiaj czas',
        'masz czas dziś',
        'masz czas dzisiaj',
        'czy masz dziś czas',
        'czy masz dzisiaj czas',
        'masz dziś trochę czasu',
        'jesteś dziś wolny',
        'jesteś dziś wolna',
      ],
    }
  ),
  other(
    'wyskoczymy na kawę',
    'сходим на кофе?',
    'shall we pop out for a coffee?',
    'Do pociągu mamy godzinę. *Wyskoczymy na kawę*?',
    {
      also: [
        'skoczymy na kawę',
        'pójdziemy na kawę',
        'idziemy na kawę',
        'może wyskoczymy na kawę',
        'może skoczymy na kawę',
      ],
    }
  ),
  other(
    'jak ci pasuje',
    'как тебе удобнее?',
    'what works best for you?',
    'Mogę podjechać albo poczekać tutaj. *Jak ci pasuje*?',
    {
      also: [
        'jak ci bardziej pasuje',
        'jak ci wygodniej',
        'jak ci wygodnie',
        'jak ci najlepiej pasuje',
        'jak tobie pasuje',
        'co ci bardziej pasuje',
      ],
      like: ['pasuje mi', 'pasować'],
    }
  ),
  other(
    'pasuje mi',
    'мне подходит',
    'that works for me',
    '– Może w piątek o szóstej? – *Pasuje mi*. Zapisuję!',
    {
      also: ['mi pasuje', 'mnie pasuje', 'to mi pasuje', 'odpowiada mi', 'tak mi pasuje'],
      like: ['pasować', 'to jesteśmy umówieni'],
    }
  ),
  other(
    'to jesteśmy umówieni',
    'тогда договорились о встрече',
    'so we’re all set to meet',
    '– W sobotę pod kinem, tak? – Tak. – *To jesteśmy umówieni*!',
    {
      also: [
        'to jesteśmy umówione',
        'jesteśmy umówieni',
        'jesteśmy umówione',
        'no to jesteśmy umówieni',
        'no to jesteśmy umówione',
        'to umówione',
        'umowa stoi',
      ],
      like: ['umówić się', 'jesteśmy w kontakcie'],
    }
  ),
  other(
    'gdzie jesteś',
    'ты где?',
    'where are you?',
    '– *Gdzie jesteś*? – Pod zegarem. – Ale tu są trzy zegary!',
    { also: ['a ty gdzie jesteś', 'gdzie ty jesteś', 'gdzie jesteś teraz', 'gdzie teraz jesteś'] }
  ),
  other('już idę', 'уже иду', 'I’m coming', '– Zupa na stole! – *Już idę*, tylko umyję ręce.', {
    also: ['już lecę', 'idę już', 'już do ciebie idę', 'już przychodzę'],
    like: ['jestem w drodze', 'będę za chwilę', 'dobra, lecę'],
  }),
  other(
    'jestem w drodze',
    'я уже в пути',
    'I’m on my way',
    'Nie czekaj na mnie z kolacją. *Jestem w drodze*, ale na moście jest korek.',
    {
      also: ['już jestem w drodze', 'jestem już w drodze', 'już jadę', 'jestem w trasie'],
      like: ['będę za chwilę'],
    }
  ),
  other(
    'będę za chwilę',
    'буду с минуты на минуту',
    'I’ll be there in a moment',
    '*Będę za chwilę*, już widzę wasz balkon.',
    {
      also: [
        'za chwilę będę',
        'zaraz będę',
        'już zaraz będę',
        'będę za moment',
        'będę za chwilkę',
        'za moment będę',
        'za chwilę tam będę',
        'zaraz tam będę',
      ],
    }
  ),
  other(
    'trochę się spóźnię',
    'я немного опоздаю',
    'I’ll be a little late',
    'Uciekł mi tramwaj. *Trochę się spóźnię*, zamówcie już coś do picia.',
    {
      also: [
        'spóźnię się trochę',
        'troszkę się spóźnię',
        'spóźnię się troszkę',
        'odrobinę się spóźnię',
        'spóźnię się chwilę',
      ],
      like: ['spóźnić się'],
    }
  ),
  other(
    'zaraz oddzwonię',
    'сейчас перезвоню',
    'I’ll ring you straight back',
    'Jestem przy kasie, *zaraz oddzwonię*.',
    {
      also: [
        'oddzwonię za chwilę',
        'oddzwonię zaraz',
        'za moment oddzwonię',
        'za chwilę oddzwonię',
        'zaraz do ciebie oddzwonię',
        'oddzwonię za moment',
        'już oddzwaniam',
      ],
      like: ['oddzwonić', 'odezwij się'],
    }
  ),
  other(
    'odezwij się',
    'дай о себе знать',
    'get in touch',
    '*Odezwij się*, jak dojedziesz. Wystarczy krótki SMS.',
    {
      also: ['daj znać', 'odezwij się do mnie', 'daj o sobie znać', 'skontaktuj się ze mną'],
      like: ['odezwać się', 'dać znać', 'skontaktować się', 'jesteśmy w kontakcie'],
    }
  ),
  other(
    'jesteśmy w kontakcie',
    'остаёмся на связи',
    'we’ll keep in touch',
    '– A co z wyjazdem? – *Jesteśmy w kontakcie*. Jutro napiszę, ile kosztują bilety.',
    {
      also: [
        'będziemy w kontakcie',
        'pozostańmy w kontakcie',
        'zostajemy w kontakcie',
        'zostańmy w kontakcie',
      ],
      like: ['utrzymywać kontakt', 'do usłyszenia'],
    }
  ),
  other(
    'do usłyszenia',
    'до связи (по телефону)',
    'speak to you soon (on the phone)',
    '– Zadzwonię jutro po południu. – Dobrze, *do usłyszenia*!',
    {
      also: ['no to do usłyszenia', 'do usłyszenia wkrótce'],
      like: ['do zobaczenia', 'do widzenia', 'na razie', 'dobra, lecę'],
    }
  ),
  other(
    'dobra, lecę',
    'ладно, я побегу',
    'right, I’m off',
    '*Dobra, lecę*, bo za pięć minut zamykają piekarnię!',
    {
      also: [
        'no dobra, lecę',
        'no dobra, to ja lecę',
        'dobra, to lecę',
        'to ja lecę',
        'no to lecę',
        'dobra, muszę lecieć',
        'dobra, zmykam',
      ],
      like: ['na razie', 'trzymaj się'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'co tam': [
    '– Siema, ___? – Po staremu. Praca, dom i w sobotę rower.',
    'co tam | skąd wiesz | o której',
  ],
  'dawno się nie widzieliśmy': [
    '– To naprawdę ty? Ostatni raz na studiach, a teraz mamy dzieci w tej samej klasie! – No, ___.',
    'dawno się nie widzieliśmy | widzieliśmy się wczoraj | widujemy się codziennie',
  ],
  'a co u ciebie': [
    '– Jak leci? – Zmieniam pracę. ___? – U mnie bez zmian.',
    'A co u ciebie | A gdzie się spotkamy | A kiedy wracasz',
  ],
  'masz chwilę': [
    '– ___? Chcę cię o coś zapytać. – Tak, mam dokładnie dwie minuty.',
    'Masz chwilę | Masz klucze | Masz ochotę na spacer',
  ],
  'możemy pogadać': [
    '– Mam ci coś ważnego do powiedzenia. ___ na osobności? – Jasne. Chodź, tu nikt nas nie usłyszy.',
    'Możemy pogadać | Możemy zjeść | Możemy poćwiczyć',
  ],
  'masz dziś czas': [
    'Jest poniedziałek. – ___ na kino? – Dziś nie, pracuję do nocy. Może jutro?',
    'Masz dziś czas | Masz jutro czas | Masz w weekend czas',
  ],
  'wyskoczymy na kawę': [
    '– Otworzyli nową kawiarnię obok biura. ___? – Chętnie, marzy mi się espresso.',
    'Wyskoczymy na kawę | Wyskoczymy na zakupy | Wyskoczymy na basen',
  ],
  'jak ci pasuje': [
    '– Mnie wszystko jedno, rano czy wieczorem. A ___? – Wolę rano.',
    'jak ci pasuje | skąd to wiesz | kto ci powiedział',
  ],
  'pasuje mi': [
    '– Może jutro w południe? – Tak, ___. Mam wtedy przerwę i chętnie przyjdę.',
    'pasuje mi | nie dam rady | mam inne plany',
  ],
  'to jesteśmy umówieni': [
    '– Piątek, siedemnasta, pod teatrem? – Zgoda, ___. Do piątku!',
    'to jesteśmy umówieni | to odwołujemy spotkanie | to szukamy innego dnia',
  ],
  'gdzie jesteś': [
    '– Nie widzę cię w tym tłumie. ___? – Przy wejściu, obok pana z psem.',
    'Gdzie jesteś | Kiedy wrócisz | Z kim rozmawiasz',
  ],
  'już idę': [
    '– Chodź szybko do okna, widać tęczę! – ___! Tylko odstawię kubek.',
    'Już idę | Nie mogę podejść | Zostanę tutaj',
  ],
  'jestem w drodze': [
    '– Jesteś jeszcze w domu czy już na miejscu? – Ani tu, ani tu. ___ i mijam właśnie park.',
    'Jestem w drodze | Jestem u siebie | Jestem na miejscu',
  ],
  'będę za chwilę': [
    '– Długo jeszcze? – ___, zostało mi tylko kilka kroków do waszej bramy.',
    'Będę za chwilę | Będę za godzinę | Będę jutro',
  ],
  'trochę się spóźnię': [
    'Spotkanie jest o ósmej, a ja dotrę pięć po ósmej. Przepraszam, ___.',
    'trochę się spóźnię | będę przed czasem | nie przyjdę',
  ],
  'zaraz oddzwonię': [
    '– Teraz nie mogę mówić, ___. – Dobrze, poczekam na telefon. Tylko szybko!',
    'zaraz oddzwonię | wyślę ci maila | oddzwonię za tydzień',
  ],
  'odezwij się': [
    '– Mam napisać czy zadzwonić? – Jak chcesz, tylko ___ zaraz po powrocie, żebym wiedział, że wszystko dobrze.',
    'odezwij się | rozłącz się | wyłącz telefon',
  ],
  'jesteśmy w kontakcie': [
    '– Zapisz mój numer. Ja już mam twój. – Super, czyli ___. Będziemy do siebie pisać.',
    'jesteśmy w kontakcie | tracimy kontakt | zrywamy kontakt',
  ],
  'do usłyszenia': [
    '– Dziękuję za rozmowę. W poniedziałek znów do pani zadzwonię. – W takim razie ___!',
    'do usłyszenia | do zobaczenia w biurze | witam serdecznie',
  ],
  'dobra, lecę': [
    '– Zostaniesz jeszcze na herbatę? – Nie, ostatni autobus mam za minutę. ___! Pa!',
    'Dobra, lecę | Dobra, zostaję | Dobra, poczekam',
  ],
};

export const signs: Record<string, Sign> = {};
