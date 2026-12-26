import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'dodaj mnie do grupy',
    'добавь меня в группу',
    'add me to the group',
    'Hej, *dodaj mnie do grupy* rodziców z naszej klasy.',
    {
      also: [
        'dodaj mnie proszę do grupy',
        'dodaj mnie do grupy proszę',
        'dodajcie mnie do grupy',
        'możesz mnie dodać do grupy',
        'możesz dodać mnie do grupy',
        'dodasz mnie do grupy',
      ],
      like: ['dołączyć', 'dodać', 'wrzuć na grupę'],
    }
  ),
  other(
    'ktoś wie, czy',
    'кто-нибудь знает…? (вопрос с «ли»)',
    'does anyone know if…?',
    'Sąsiedzi, *ktoś wie, czy* winda już działa?',
    {
      also: [
        'czy ktoś wie, czy',
        'wie ktoś, czy',
        'wiecie może, czy',
        'czy ktoś może wie, czy',
        'ktoś może wie, czy',
        'wiecie, czy',
      ],
      like: ['możecie kogoś polecić', 'kto jest za'],
    }
  ),
  other(
    'możecie kogoś polecić',
    'можете кого-нибудь порекомендовать?',
    'can you recommend anyone?',
    'Szukam kogoś do naprawy roweru na Mokotowie. *Możecie kogoś polecić*?',
    {
      also: [
        'polecicie kogoś',
        'kogo polecacie',
        'polecacie kogoś',
        'czy możecie kogoś polecić',
        'może ktoś kogoś poleci',
        'możecie mi kogoś polecić',
        'czy możecie mi kogoś polecić',
        'ktoś kogoś poleci',
        'kogo możecie polecić',
        'kogo byście polecili',
      ],
      like: ['polecić', 'ktoś wie, czy'],
    }
  ),
  other(
    'wrzuć na grupę',
    'скинь в общий чат',
    'post it in the group chat',
    'Masz już nowy grafik? *Wrzuć na grupę*, bo każdy pyta osobno.',
    {
      also: [
        'wrzuć to na grupę',
        'wyślij na grupę',
        'wyślij to na grupę',
        'wrzuć na czat grupowy',
        'wrzuć to na czat grupowy',
        'wrzuć do grupy',
        'wrzuć to do grupy',
        'wyślij na czat grupowy',
        'wrzuć to na wspólny czat',
        'wrzuć na czat',
        'wrzuć to na czat',
        'wyślij na czat',
        'wrzuć na wspólny czat',
      ],
      like: [
        'wrzucić',
        'dodaj mnie do grupy',
        'udostępnij post',
        'podaj dalej',
        'podeślijcie zdjęcia',
        'wrzucę to na relację',
      ],
    }
  ),
  other(
    'kto jest za',
    'кто за?',
    'who’s in favour?',
    'Zamawiamy pizzę zamiast gotować. *Kto jest za*?',
    {
      also: ['kto za', 'kto z was jest za', 'kto się zgadza', 'kto jest za tym', 'kto popiera'],
      like: ['zróbmy ankietę', 'kto wpada', 'kto się pisze'],
    }
  ),
  other(
    'zróbmy ankietę',
    'давайте устроим опрос',
    'let’s run a poll',
    'Każdemu pasuje inny dzień. *Zróbmy ankietę* z trzema terminami.',
    {
      also: [
        'może zrobimy ankietę',
        'zróbmy głosowanie',
        'zorganizujmy ankietę',
        'zorganizujmy głosowanie',
        'utwórzmy ankietę',
        'zróbmy sondę',
        'zróbmy ankietę na grupie',
      ],
      like: ['kto jest za', 'ankieta'],
    }
  ),
  other(
    'przypnij wiadomość',
    'закрепи сообщение',
    'pin the message',
    '*Przypnij wiadomość* z adresem, bo za chwilę zginie wśród zdjęć.',
    {
      also: [
        'przypnij tę wiadomość',
        'przypnij proszę wiadomość',
        'przypnij wiadomość na górze',
        'przypnijcie wiadomość',
        'przypnij to',
      ],
      like: ['wiadomość', 'podbijam'],
    }
  ),
  other(
    'podeślijcie zdjęcia',
    'скиньте фотографии (просьба к группе)',
    'send over the photos, everyone',
    '*Podeślijcie zdjęcia* z wesela, zwłaszcza te z parkietu!',
    {
      also: [
        'podeślijcie mi zdjęcia',
        'wyślijcie zdjęcia',
        'prześlijcie zdjęcia',
        'wyślijcie mi zdjęcia',
        'podeślijcie fotki',
        'podeślijcie mi fotki',
        'prześlijcie mi zdjęcia',
        'wyślijcie fotki',
        'podeślijcie foty',
        'podeślijcie proszę zdjęcia',
        'podeślijcie zdjęcia proszę',
      ],
      like: ['zdjęcie', 'wrzuć na grupę'],
    }
  ),
  other(
    'bez spamu, proszę',
    'без спама, пожалуйста',
    'no spam, please',
    'Tu umawiamy się na wspólne bieganie. *Bez spamu, proszę*.',
    {
      also: [
        'proszę bez spamu',
        'proszę, bez spamu',
        'proszę nie spamować',
        'nie spamujcie, proszę',
        'proszę, nie spamujcie',
        'bez spamu',
      ],
      like: ['trzymajmy się tematu'],
    }
  ),
  other(
    'wyciszam czat',
    'отключаю уведомления в чате',
    'I’m muting the chat',
    '*Wyciszam czat* do rana. Jeśli coś się zmieni, zadzwońcie.',
    {
      also: [
        'wyciszam ten czat',
        'wyciszam powiadomienia na czacie',
        'wyłączam powiadomienia na czacie',
        'wyłączam powiadomienia w czacie',
        'wyciszam rozmowę',
        'wyciszam grupę',
      ],
      like: ['powiadomienie', 'cisza'],
    }
  ),
  other(
    'podbijam',
    'поднимаю тему в обсуждении',
    'bumping this thread',
    '*Podbijam*, bo pies nadal szuka domu. Może ktoś go przygarnie?',
    {
      also: [
        'podbijam temat',
        'podbijam wątek',
        'podbijam post',
        'podbijam pytanie',
        'podbijam dla zasięgu',
      ],
      like: ['przypnij wiadomość', 'udostępnij post', 'podaj dalej'],
    }
  ),
  other(
    'oznacz mnie',
    'отметь меня на фото или в посте',
    'tag me in a photo or post',
    'Jak wrzucisz zdjęcie z biegu, *oznacz mnie*, proszę.',
    {
      also: [
        'oznacz mnie na zdjęciu',
        'oznacz mnie w poście',
        'otaguj mnie',
        'oznacz mnie proszę',
        'oznaczcie mnie',
        'otaguj mnie na zdjęciu',
        'oznacz mnie w komentarzu',
      ],
      like: ['oznaczać', 'podeślijcie zdjęcia'],
    }
  ),
  other(
    'daj lajka',
    'поставь лайк',
    'give it a like',
    'Jeśli podoba ci się mój film, *daj lajka*!',
    {
      also: [
        'zostaw lajka',
        'daj like',
        'daj łapkę w górę',
        'polub',
        'polub to',
        'daj mi lajka',
        'zalajkuj',
        'kliknij lubię to',
        'daj łapkę',
      ],
      like: ['zostaw serduszko', 'zostaw komentarz', 'lubić'],
    }
  ),
  other(
    'link w komentarzu',
    'ссылка в комментарии',
    'link in the comments',
    'Ruszyły zapisy na wycieczkę. *Link w komentarzu* pod tym postem.',
    {
      also: [
        'link jest w komentarzu',
        'link w komentarzach',
        'link jest w komentarzach',
        'link znajdziesz w komentarzu',
        'link w pierwszym komentarzu',
        'link poniżej w komentarzu',
      ],
      like: ['link', 'komentarz', 'zostaw komentarz', 'podeślij link'],
    }
  ),
  other(
    'wrzucę to na relację',
    'выложу это в сторис',
    'I’ll put this on my story',
    'Ale widok! *Wrzucę to na relację*, niech reszta zobaczy, co traci.',
    {
      also: [
        'wrzucę na relację',
        'wrzucę go na relację',
        'wrzucę ją na relację',
        'wrzucę to do relacji',
        'wrzucę to na stories',
        'dodam to do relacji',
        'udostępnię to w relacji',
        'wrzucę to na story',
        'wrzucę na story',
        'wrzucę na stories',
        'wrzucę to na instastory',
      ],
      like: ['relacja', 'wrzuć na grupę', 'udostępnij post'],
    }
  ),
  other(
    'zostaw komentarz',
    'оставь комментарий',
    'leave a comment',
    'Masz inny sposób na chrupiące gofry? *Zostaw komentarz* pod filmem.',
    {
      also: [
        'napisz komentarz',
        'dodaj komentarz',
        'skomentuj',
        'zostaw swój komentarz',
        'skomentuj to',
        'zostaw komentarz pod postem',
      ],
      like: ['komentarz', 'link w komentarzu', 'zostaw serduszko', 'daj lajka'],
    }
  ),
  other(
    'trzymajmy się tematu',
    'давайте не отклоняться от темы',
    'let’s stick to the topic',
    'Kochani, *trzymajmy się tematu*. Ustalamy menu, a nie listę gości.',
    {
      also: [
        'nie odbiegajmy od tematu',
        'trzymajmy się tematu, proszę',
        'proszę, trzymajmy się tematu',
        'nie zbaczajmy z tematu',
        'pozostańmy przy temacie',
        'wróćmy do tematu',
      ],
      like: ['bez spamu, proszę', 'wracając do tematu', 'zmienić temat'],
    }
  ),
  other(
    'podaj dalej',
    'передай дальше',
    'pass it on',
    'Próbę przenieśli na jutro. *Podaj dalej*, bo nie mam numeru do Kasi.',
    {
      also: [
        'przekaż dalej',
        'podeślij dalej',
        'podaj to dalej',
        'przekaż to dalej',
        'wyślij dalej',
        'prześlij dalej',
        'podajcie dalej',
      ],
      like: ['podać', 'podbijam', 'udostępnij post', 'wrzuć na grupę'],
    }
  ),
  other(
    'zostaw serduszko',
    'поставь сердечко',
    'leave a heart reaction',
    'Jeśli też chcesz kalendarz z naszym kotem, *zostaw serduszko*.',
    {
      also: [
        'daj serduszko',
        'zostaw serce',
        'daj serce',
        'kliknij serduszko',
        'zareaguj serduszkiem',
        'dodaj serduszko',
      ],
      like: ['daj lajka', 'zostaw komentarz', 'serce'],
    }
  ),
  other(
    'udostępnij post',
    'поделись публикацией',
    'share the post',
    '*Udostępnij post* o zbiórce, może ktoś z twoich znajomych zechce pomóc.',
    {
      also: [
        'udostępnij ten post',
        'udostępnij wpis',
        'udostępnij ten wpis',
        'podziel się postem',
        'podziel się tym postem',
        'podziel się wpisem',
        'udostępnij posta',
        'udostępnij tę publikację',
        'udostępnij publikację',
      ],
      like: ['post', 'podaj dalej', 'podbijam', 'wrzuć na grupę', 'wrzucę to na relację'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'dodaj mnie do grupy': [
    '– Nie ma mnie jeszcze na liście uczestników. ___, proszę. – Już, witaj wśród nas!',
    'Dodaj mnie do grupy | Usuń mnie z grupy | Wycisz powiadomienia',
  ],
  'ktoś wie, czy': [
    '– ___ jutro też nie będzie wody? – Tak, w całym bloku od ósmej do jedenastej.',
    'Ktoś wie, czy | Ktoś pamięta, dlaczego | Ktoś powie, komu',
  ],
  'możecie kogoś polecić': [
    '– Szukam sprawdzonego elektryka. ___? – Jasne, podam ci numer do pana Marka.',
    'Możecie kogoś polecić | Możecie zmienić termin | Możecie odebrać paczkę',
  ],
  'wrzuć na grupę': [
    '– Plan zajęć wysłać tylko tobie? – Nie, ___, niech wszyscy go mają.',
    'wrzuć na grupę | wyślij tylko do mnie | zostaw u siebie',
  ],
  'kto jest za': [
    '– Proponuję spotkanie w sobotę. ___? – Ja! Sobota mi pasuje.',
    'Kto jest za | Kto jest przeciw | Kto wtedy nie może',
  ],
  'zróbmy ankietę': [
    'Nie możemy wybrać nazwy dla zespołu. ___, każdy odda jeden głos.',
    'Zróbmy ankietę | Zmieńmy hasło | Odwołajmy próbę',
  ],
  'przypnij wiadomość': [
    '– Chcę, żeby adres był zawsze na górze czatu. – To ___ z adresem.',
    'przypnij wiadomość | skasuj wiadomość | ukryj wiadomość',
  ],
  'podeślijcie zdjęcia': [
    '– Dziewczyny, ___ z wyjazdu! – Wszystkie czy tylko te, na których widać morze?',
    'podeślijcie zdjęcia | zmieńcie plany | podajcie daty',
  ],
  'bez spamu, proszę': [
    '– Znowu reklamy pożyczek! – ___. To grupa dla mieszkańców.',
    'Bez spamu, proszę | Szukam pożyczki | Poproszę o cennik',
  ],
  'wyciszam czat': [
    'Telefon ciągle mi pika. ___ na godzinę, potem znów włączę powiadomienia.',
    'Wyciszam czat | Zmieniam zdjęcie | Dodaję kontakty',
  ],
  podbijam: [
    'Od tygodnia nikt nie odpowiedział na ten post. ___, żeby znów był wyżej na liście.',
    'Podbijam | Usuwam | Ukrywam',
  ],
  'oznacz mnie': [
    '– Wrzucę nasze wspólne zdjęcie. – ___ na nim, dobra? Chcę, żeby znajomi mogli wejść na mój profil.',
    'Oznacz mnie | Zakryj twarze | Zmień datę',
  ],
  'daj lajka': [
    '– Mam kliknąć „Lubię to”? – Tak, ___ pod zdjęciem naszego psa.',
    'daj lajka | wklej adres | zmień hasło',
  ],
  'link w komentarzu': [
    '– Gdzie mam kliknąć, żeby się zapisać? – Zostawiłam ___ pod postem.',
    'link w komentarzu | plan w załączniku | zdjęcie na okładce',
  ],
  'wrzucę to na relację': [
    '– Co zrobisz z tym filmikiem? – ___. Chcę, żeby był na moim profilu tylko przez dobę.',
    'Wrzucę go na relację | Zostawię go w telefonie | Wyślę go tylko tobie',
  ],
  'zostaw komentarz': [
    '– Gdzie napisać, co myślę o książce? – ___ pod recenzją, chętnie przeczytam.',
    'Zostaw komentarz | Zostaw serduszko | Pobierz plik',
  ],
  'trzymajmy się tematu': [
    'Zaczęliśmy od naprawy dachu, a teraz piszemy o piłce. ___ i wróćmy do dachu.',
    'Trzymajmy się tematu | Dajmy już spokój z tym dachem | Porozmawiajmy o meczu',
  ],
  'podaj dalej': [
    '– Cała klasa musi wiedzieć o zmianie sali. ___! – Już do nich piszę.',
    'Podaj dalej | Zachowaj to dla siebie | Usuń wiadomość',
  ],
  'zostaw serduszko': [
    '– Jak pokazać, że też jestem za? – ___ pod wiadomością. Policzę czerwone serca.',
    'Zostaw serduszko | Wyślij pytanie | Napisz imię',
  ],
  'udostępnij post': [
    '– Chcę, żeby moi znajomi zobaczyli ten wpis u mnie na profilu. – Kliknij „___”.',
    'Udostępnij post | Zapisz post | Zgłoś post',
  ],
};

export const signs: Record<string, Sign> = {};
