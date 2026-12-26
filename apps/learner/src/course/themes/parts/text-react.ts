import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'rel',
    'жиза, у меня так же',
    'so relatable',
    '– Mam w telefonie sto zdjęć kota i ani jednego swojego. – *Rel*. U mnie tylko pies zamiast kota.',
    {
      also: [
        'totalny rel',
        'mam tak samo',
        'też tak mam',
        'ja też tak mam',
        'tak bardzo rel',
        'relówa',
        'znam to',
        'też tak robię',
      ],
      like: ['cała ja', 'samo życie', 'w punkt', 'tak samo', 'zgadzać się'],
    }
  ),
  other(
    'ale cringe',
    'вот это кринж, как неловко',
    'that’s so cringe',
    'Ktoś wrzucił film, na którym śpiewam na szkolnym apelu. *Ale cringe*, nie mogę na to patrzeć.',
    {
      also: [
        'ale krindż',
        'cringe',
        'krindż',
        'co za cringe',
        'co za krindż',
        'ale żenada',
        'co za żenada',
        'jaki cringe',
        'jaki krindż',
      ],
      like: ['żenada', 'obciach', 'przypał', 'zrobiło mi się głupio', 'no ja nie mogę'],
    }
  ),
  other(
    'to jest złoto',
    'это просто шедевр!',
    'this is absolute gold!',
    'Ten kot, który sam sobie otwiera lodówkę… *To jest złoto*!',
    {
      also: [
        'to złoto',
        'to jest czyste złoto',
        'czyste złoto',
        'złoto',
        'to jest mistrzostwo',
        'to jest genialne',
        'to jest hit',
      ],
      like: [
        'złoto',
        'sztos',
        'petarda',
        'ale jaja',
        'padłam ze śmiechu',
        'to mi zrobiło dzień',
        'robi robotę',
      ],
    }
  ),
  other(
    'w punkt',
    'в самую точку',
    'spot on',
    '– To spotkanie spokojnie mogło być mailem. – *W punkt*. Właśnie z takiego wracam.',
    {
      also: [
        'idealnie w punkt',
        'dokładnie w punkt',
        'w samo sedno',
        'trafione w punkt',
        'trafiasz w sedno',
        'trafione w sedno',
        'w dziesiątkę',
      ],
      like: ['trafić w sedno', 'strzał w dziesiątkę', 'rel', 'zgadzać się', 'mieć rację'],
    }
  ),
  other(
    'bez spiny',
    'без напряга, расслабься',
    'no stress, take it easy',
    '– Dopiero zaczynam grać. – *Bez spiny*, tu wszyscy się uczymy.',
    {
      also: [
        'na luzie',
        'bez stresu',
        'bez napinki',
        'bez ciśnienia',
        'wyluzuj',
        'nie spinaj się',
        'zero spiny',
      ],
      like: [
        'na luzie',
        'spina',
        'luz',
        'spoko',
        'nie przejmuj się',
        'nic na siłę',
        'na spokojnie',
      ],
    }
  ),
  other(
    'co ja czytam',
    'что я сейчас читаю?!',
    'what am I even reading?',
    '*Co ja czytam*? Ktoś chce sprzedać karton po telefonie za trzysta złotych?',
    {
      also: [
        'co ja właśnie czytam',
        'co ja właśnie przeczytałem',
        'co ja właśnie przeczytałam',
        'co ja teraz czytam',
        'co ja przeczytałam',
        'co ja przeczytałem',
        'co ja tu czytam',
      ],
      like: ['no ja nie mogę', 'nie ogarniam', 'nie do wiary', 'chyba żartujesz', 'o co chodzi'],
    }
  ),
  other(
    'robi robotę',
    'даёт классный эффект',
    'it makes all the difference',
    '– Co zmieniłeś na zdjęciu? – Tylko światło. – I to światło *robi robotę*!',
    {
      also: [
        'to robi robotę',
        'robi różnicę',
        'robi dużą różnicę',
        'daje świetny efekt',
        'daje super efekt',
        'robi całą robotę',
      ],
      like: ['robić', 'praca', 'robota', 'zrobić wrażenie', 'to jest złoto', 'ale klimat'],
    }
  ),
  other(
    'samo życie',
    'жизненно, такое бывает',
    'that’s life for you',
    '– Cały tydzień czekam na wolne, a w sobotę łapie mnie katar. – *Samo życie*.',
    {
      also: [
        'takie życie',
        'takie jest życie',
        'ot życie',
        'tak to już jest',
        'no cóż takie życie',
        'tak bywa',
      ],
      like: ['rel', 'cała ja', 'trudno się mówi', 'co za pech', 'życie'],
    }
  ),
  other(
    'nie ogarniam',
    'я не врубаюсь, не могу разобраться',
    'I can’t get my head round it',
    'W grupie są już trzy wersje planu zajęć. *Nie ogarniam*, o której mam być.',
    {
      also: [
        'nie rozumiem',
        'nie czaję',
        'nie łapię',
        'nie kumam',
        'nie kminię',
        'nie kminię tego',
        'nie ogarniam tego',
        'nie mogę tego ogarnąć',
        'nic nie ogarniam',
      ],
      like: ['ogarnąć', 'czaić', 'w sensie', 'nie mam zielonego pojęcia', 'co ja czytam'],
    }
  ),
  other(
    'czapki z głów',
    'снимаю шляпу!',
    'hats off to you!',
    'Cała trasa z Gdańska na Hel na rowerze? *Czapki z głów*!',
    {
      also: [
        'chylę czoła',
        'wielki szacunek',
        'szacun',
        'zdejmuję kapelusz',
        'pełen szacunek',
        'chylę przed tobą czoła',
      ],
      like: ['to szanuję', 'szacunek', 'dobra robota', 'tak trzymaj', 'zrobić wrażenie'],
    }
  ),
  other(
    'cała ja',
    'это же вылитая я!',
    'that’s me all over!',
    'Ten pies, który chce wyjść i od razu wraca do łóżka, to *cała ja*.',
    {
      also: [
        'cały ja',
        'to cała ja',
        'to cały ja',
        'to ja',
        'to przecież ja',
        'to o mnie',
        'wypisz wymaluj ja',
        'dosłownie ja',
      ],
      like: ['rel', 'samo życie', 'jak dwie krople wody', 'w punkt'],
    }
  ),
  other(
    'bez kitu',
    'без шуток, честное слово',
    'no kidding, honestly',
    '– Serio spotkałeś go w tramwaju? – *Bez kitu*, mam nawet wspólne zdjęcie.',
    {
      also: [
        'serio',
        'naprawdę',
        'bez żartów',
        'bez ściemy',
        'nie żartuję',
        'mówię serio',
        'słowo daję',
        'no bez kitu',
      ],
      like: ['serio', 'bez jaj', 'słowo daję', 'ściemniać', 'ściema', 'na bank'],
    }
  ),
  other(
    'to mi zrobiło dzień',
    'это подняло мне настроение на весь день',
    'that made my day',
    'Otwieram rano czat, a tam zdjęcie dziadka z moim psem na sankach. *To mi zrobiło dzień*!',
    {
      also: [
        'to zrobiło mi dzień',
        'zrobiło mi to dzień',
        'zrobiło mi dzień',
        'to mi poprawiło humor',
        'to poprawiło mi humor',
        'to mi poprawiło nastrój',
        'to mi zrobiło cały dzień',
      ],
      like: ['poprawić humor', 'to jest złoto', 'skakać z radości', 'być w siódmym niebie'],
    }
  ),
  other(
    'co za akcja',
    'вот это заварушка!',
    'what a scene!',
    'W połowie meczu na boisko wbiegły trzy psy. *Co za akcja*!',
    {
      also: [
        'ale akcja',
        'niezła akcja',
        'co za historia',
        'ale się działo',
        'co tu się wydarzyło',
        'co za zamieszanie',
      ],
      like: ['ale jaja', 'masakra', 'przygoda', 'zamieszanie', 'no ja nie mogę', 'akcja'],
    }
  ),
  other(
    'ale klimat',
    'вот это атмосфера!',
    'what a vibe!',
    'Tyle światełek nad ulicą i jeszcze ten śnieg. *Ale klimat*!',
    {
      also: [
        'jaki klimat',
        'co za klimat',
        'ależ klimat',
        'ale tu klimat',
        'ale tu jest klimat',
        'co za atmosfera',
        'ale atmosfera',
      ],
      like: ['atmosfera', 'klimat', 'robi robotę', 'sztos', 'pięknie'],
    }
  ),
  other(
    'no ja nie mogę',
    'да что ж такое, ну надо же!',
    'oh, for goodness’ sake!',
    '*No ja nie mogę*! Trzeci raz wpisuję kod i znowu jest nieaktualny.',
    {
      also: ['ja nie mogę', 'no nie mogę', 'no nie', 'no ludzie', 'o matko', 'ja cię kręcę'],
      like: [
        'co ja czytam',
        'o kurczę',
        'ręce mi opadają',
        'no weź',
        'co za akcja',
        'krew mnie zalewa',
      ],
    }
  ),
  other(
    'padłam ze śmiechu',
    'я чуть не умерла со смеху',
    'I nearly died laughing',
    'Oglądam nagranie z wesela. Jak wujek złapał bukiet, *padłam ze śmiechu*.',
    {
      also: [
        'padłem ze śmiechu',
        'umarłam ze śmiechu',
        'umarłem ze śmiechu',
        'pękłam ze śmiechu',
        'pękłem ze śmiechu',
        'prawie umarłam ze śmiechu',
        'prawie umarłem ze śmiechu',
        'mało nie umarłam ze śmiechu',
        'mało nie umarłem ze śmiechu',
      ],
      like: ['pękać ze śmiechu', 'to jest złoto', 'ale jaja', 'beka', 'śmiać się'],
    }
  ),
  other(
    'to szanuję',
    'вот за это уважаю',
    'now that I respect',
    '– Oddałem znaleziony portfel właścicielowi. – I *to szanuję*!',
    {
      also: [
        'i to szanuję',
        'za to szanuję',
        'to akurat szanuję',
        'szanuję to',
        'za to cię szanuję',
        'za to szacunek',
        'szacun za to',
      ],
      like: ['czapki z głów', 'szacunek', 'szanować', 'dobra robota', 'mieć szacunek'],
    }
  ),
  other(
    'jak żyć',
    'и как теперь жить?',
    'how am I supposed to cope?',
    'Zamknęli piekarnię pod moim blokiem. Kto mi teraz sprzeda ciepłe bułki o szóstej? *Jak żyć*?',
    {
      also: [
        'jak tu żyć',
        'jak teraz żyć',
        'i jak żyć',
        'jak ja mam żyć',
        'no i jak żyć',
        'jak mam teraz żyć',
      ],
      like: ['samo życie', 'co za pech', 'no ja nie mogę', 'i po co mi to było'],
    }
  ),
  other(
    'i po co mi to było',
    'и зачем мне это было нужно?',
    'why did I get myself into this?',
    'Zgłosiłem się do organizacji wyjazdu. Mam już sto wiadomości. *I po co mi to było*?',
    {
      also: [
        'po co mi to było',
        'i na co mi to było',
        'na co mi to było',
        'po co się w to pakowałem',
        'po co się w to pakowałam',
        'po co mi to wszystko było',
      ],
      like: ['żałować', 'jak żyć', 'co za pech', 'no ja nie mogę'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  rel: [
    '– Też ustawiasz pięć budzików i śpisz dalej? – ___, robię dokładnie to samo.',
    'Rel | Pierwsze słyszę | Nigdy w życiu',
  ],
  'ale cringe': [
    '– Oglądasz swoje stare filmiki? – ___! Ze wstydu zakrywam oczy.',
    'Ale cringe | Kamień z serca | Czysta przyjemność',
  ],
  'to jest złoto': [
    '– Zobacz, co babcia odpisała pod memem. – ___! Zapisuję. Lepszego komentarza nie widziałam.',
    'To jest złoto | To nic zabawnego | Wolę nie czytać',
  ],
  'w punkt': [
    'Lepiej bym tego nie ujęła. Twój komentarz trafia dokładnie w ___!',
    'punkt | ekran | kalendarz',
  ],
  'bez spiny': [
    '– Boję się, że zepsuję mecz. – Bez ___, nie liczymy nawet punktów.',
    'spiny | przerwy | piłki',
  ],
  'co ja czytam': [
    '– Czytasz już ten wątek? – Tak. Co ja ___?! Przecież te dwa zdania sobie przeczą.',
    'czytam | zamawiam | pakuję',
  ],
  'robi robotę': [
    'Na starym zdjęciu nic nie było widać. Teraz ta jedna lampka robi ___, widać każdy szczegół.',
    'robotę | przerwę | wywiad',
  ],
  'samo życie': [
    'W sobotę budzę się bez budzika o szóstej, a w poniedziałek nie mogę wstać. Samo ___!',
    'życie | zdrowie | szczęście',
  ],
  'nie ogarniam': [
    '– Już wiesz, jak działa ta gra? – Nadal nie ___. Możesz mi jeszcze raz wyjaśnić zasady?',
    'ogarniam | odpisuję | zamawiam',
  ],
  'czapki z głów': [
    '– Samodzielnie odnowili cały plac zabaw. – Podziwiam ich. Czapki z ___!',
    'głów | półek | dachów',
  ],
  'cała ja': [
    'Ola widzi mem o dziewczynie z książką w każdej torbie. „To przecież ___! Nawet w plecaku mam dwie”.',
    'cała ja | mój brat | nasz dziadek',
  ],
  'bez kitu': [
    '– Wkręcasz mnie z tą wygraną? – ___, naprawdę wygrałam. Sprawdź listę wyników.',
    'Bez kitu | To był żart | Zmyśliłam to',
  ],
  'to mi zrobiło dzień': [
    '– Widzę, że się uśmiechasz. – Dostałam od córki rysunek. To mi zrobiło ___!',
    'dzień | krzywdę | kłopot',
  ],
  'co za akcja': [
    'Zwykły spacer, a tu nagle pościg za kozą przez cały rynek. Co za ___!',
    'akcja | cisza | rutyna',
  ],
  'ale klimat': [
    '– Zobacz, jak tu przytulnie. Świece, stare płyty, zapach kawy. – Ale ___! Gdzie to jest?',
    'klimat | bałagan | hałas',
  ],
  'no ja nie mogę': [
    '– Strona znowu się zawiesiła? – ___! Ile razy mam wypełniać ten sam formularz?',
    'No ja nie mogę | Wszystko działa | Pierwszy raz go widzę',
  ],
  'padłam ze śmiechu': [
    'Kiedy zobaczyłam, jak mój kot próbuje schować się za kubkiem, padłam ze ___. Do teraz chichoczę.',
    'śmiechu | zmęczenia | strachu',
  ],
  'to szanuję': [
    '– Przyznała się do błędu i sama go naprawiła. – I to ___! Cenię taką uczciwość.',
    'szanuję | ukrywam | odwołuję',
  ],
  'jak żyć': [
    '– W naszej kawiarni zabrakło sernika! – Koniec świata. Jak ___ bez sernika do kawy?',
    'żyć | płacić | zamawiać',
  ],
  'i po co mi to było': [
    '– Sam chciałeś składać te meble. – Teraz żałuję. ___? Trzeba było zamówić montaż.',
    'I po co mi to było | Co u ciebie | Komu pożyczysz wiertarkę',
  ],
};

export const signs: Record<string, Sign> = {};
