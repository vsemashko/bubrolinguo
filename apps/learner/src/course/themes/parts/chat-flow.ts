import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'wiesz co',
    'а знаешь что?',
    'you know what?',
    '– Zamówić nam pizzę? – *Wiesz co*? Chyba wolę pierogi.',
    { also: ['a wiesz co', 'wiecie co'], like: ['słuchaj, mam pytanie', 'wiesz, jak jest'] }
  ),
  other(
    'słuchaj, mam pytanie',
    'слушай, у меня вопрос',
    'hey, can I ask you something?',
    '*Słuchaj, mam pytanie*. Gdzie tu można przypiąć rower?',
    {
      also: [
        'słuchaj, mam do ciebie pytanie',
        'słuchaj, mogę o coś zapytać',
        'słuchaj, mogę cię o coś zapytać',
        'słuchaj, mogę o coś spytać',
        'słuchajcie, mam pytanie',
      ],
    }
  ),
  other(
    'o co chodzi',
    'в чём дело, что происходит?',
    'what’s going on?',
    '*O co chodzi*? Czemu wszyscy stoją przed blokiem?',
    {
      also: ['ale o co chodzi', 'o co tu chodzi', 'co się dzieje', 'co się stało'],
      like: ['w sensie', 'co masz na myśli', 'chodzi o to, że'],
    }
  ),
  other(
    'w sensie',
    'в смысле?',
    'meaning what?',
    '– Będę rano. – *W sensie* o szóstej czy o dziesiątej?',
    {
      also: ['w jakim sensie', 'to znaczy', 'czyli', 'co masz na myśli'],
      like: ['co masz na myśli', 'czyli', 'chodzi mi o'],
    }
  ),
  other(
    'co masz na myśli',
    'что ты имеешь в виду?',
    'what do you mean?',
    '– Trzeba coś zmienić. – *Co masz na myśli*? – Kolor ścian.',
    {
      also: [
        'co dokładnie masz na myśli',
        'w sensie',
        'w jakim sensie',
        'co masz dokładnie na myśli',
        'co przez to rozumiesz',
        'o co ci chodzi',
        'co chcesz przez to powiedzieć',
      ],
      like: ['mieć na myśli', 'chodzi mi o'],
    }
  ),
  other(
    'chodzi o to, że',
    'дело в том, что',
    'the thing is that',
    'Nie chodzi o pieniądze. *Chodzi o to, że* nikt mnie nie zapytał.',
    {
      also: [
        'chodzi mi o to, że',
        'chodzi o to, iż',
        'rzecz w tym, że',
        'sprawa w tym, że',
        'rzecz polega na tym, że',
      ],
      like: ['chodzi mi o', 'tak się składa, że'],
    }
  ),
  other(
    'no tak',
    'а, ну да, точно',
    'oh yes, of course',
    '– Dziś przecież niedziela. – *No tak*, dlatego tu tak cicho!',
    {
      also: [
        'a, no tak',
        'no tak, rzeczywiście',
        'no tak, faktycznie',
        'no faktycznie',
        'no rzeczywiście',
        'a, faktycznie',
      ],
      like: ['no właśnie', 'no raczej', 'oczywiście', 'w sumie', 'coś w tym jest'],
    }
  ),
  other(
    'w sumie',
    'если подумать, в принципе',
    'come to think of it, actually',
    '– Zostajemy jeszcze jeden dzień? – *W sumie* czemu nie?',
    {
      also: ['w zasadzie', 'właściwie', 'jak się tak zastanowić'],
      like: ['właściwie', 'ogólnie', 'w gruncie rzeczy', 'coś w tym jest', 'tak w ogóle'],
    }
  ),
  other(
    'swoją drogą',
    'кстати, раз уж об этом речь',
    'by the way, on a related note',
    'Spotkanie przenieśli na piątek. *Swoją drogą*, kto je prowadzi?',
    {
      also: [
        'a swoją drogą',
        'przy okazji',
        'a tak przy okazji',
        'a propos',
        'tak w ogóle',
        'nawiasem mówiąc',
      ],
      like: ['przy okazji', 'tak w ogóle', 'wracając do tematu'],
    }
  ),
  other(
    'tak w ogóle',
    'а вообще-то, кстати',
    'by the way, incidentally',
    'To ja otworzę salę. A *tak w ogóle* to mam na imię Ola.',
    {
      also: [
        'a tak w ogóle',
        'a tak w ogóle to',
        'tak w ogóle to',
        'a tak przy okazji',
        'swoją drogą',
      ],
      like: ['przy okazji', 'w ogóle', 'ogólnie', 'wracając do tematu'],
    }
  ),
  other(
    'wracając do tematu',
    'возвращаясь к теме',
    'getting back to the point',
    'Ale *wracając do tematu*, proponuję spotkać się w czwartek.',
    {
      also: [
        'a wracając do tematu',
        'ale wracając do tematu',
        'wróćmy do tematu',
        'wracając do rzeczy',
        'wracając do sprawy',
      ],
      like: ['zmienić temat'],
    }
  ),
  other(
    'daj mi dokończyć',
    'дай мне договорить',
    'let me finish speaking',
    '– Ale przecież… – *Daj mi dokończyć*, proszę. Zostało mi jedno zdanie.',
    {
      also: [
        'daj mi skończyć',
        'pozwól mi dokończyć',
        'pozwól mi skończyć',
        'daj mi dokończyć zdanie',
        'daj mi powiedzieć do końca',
      ],
      like: ['wejść w słowo'],
    }
  ),
  other(
    'szczerze mówiąc',
    'честно говоря',
    'to be honest',
    '*Szczerze mówiąc*, przyszłam tu głównie dla sernika.',
    {
      also: [
        'prawdę mówiąc',
        'mówiąc szczerze',
        'szczerze powiedziawszy',
        'prawdę powiedziawszy',
        'tak szczerze',
      ],
      like: ['jak by to powiedzieć', 'krótko mówiąc'],
    }
  ),
  other(
    'jak by to powiedzieć',
    'как бы это сказать…',
    'how shall I put it…',
    '– I jak ci smakuje tort? – *Jak by to powiedzieć*… Ładnie wygląda.',
    {
      also: [
        'jak to powiedzieć',
        'jak by to ująć',
        'jak to ująć',
        'jak by ci to powiedzieć',
        'jak by to delikatnie powiedzieć',
      ],
      like: ['jakby co', 'w sensie'],
    }
  ),
  other(
    'coś w tym jest',
    'что-то в этом есть',
    'there’s something in that',
    '– Może pies boi się odkurzacza? – *Coś w tym jest*. Ucieka na sam widok kabla.',
    {
      also: [
        'coś w tym chyba jest',
        'chyba coś w tym jest',
        'jest w tym coś',
        'coś w tym jednak jest',
      ],
      like: ['mieć rację', 'zgadzać się'],
    }
  ),
  other(
    'tak czy siak',
    'так или иначе, всё равно',
    'either way, in any case',
    'Możesz jechać z nami albo pociągiem. *Tak czy siak* widzimy się nad morzem.',
    {
      also: ['tak czy inaczej', 'tak czy owak', 'tak czy tak', 'w każdym razie'],
      like: ['w każdym razie', 'mimo to', 'wszystko mi jedno'],
    }
  ),
  other(
    'i co z tego',
    'и что с того?',
    'so what?',
    '– Ten rower ma dwadzieścia lat! – *I co z tego*? Jeździ lepiej niż nowy.',
    {
      also: ['co z tego', 'no i co z tego', 'no i co', 'i co w związku z tym'],
      like: ['no i co', 'o co chodzi', 'co masz na myśli'],
    }
  ),
  other(
    'jakby co',
    'если что, если понадобится',
    'if anything comes up, if need be',
    'Klucze są u sąsiadki. *Jakby co*, dzwoń nawet w nocy.',
    {
      also: ['w razie czego', 'gdyby co', 'gdyby coś', 'jakby coś', 'w razie potrzeby'],
      like: ['w razie czego', 'w razie potrzeby', 'na wszelki wypadek'],
    }
  ),
  other(
    'tak się składa, że',
    'так уж вышло, что',
    'it just so happens that',
    '– Znasz tu kogoś? – *Tak się składa, że* ten kelner to mój brat.',
    {
      also: [
        'akurat tak się składa, że',
        'tak się akurat składa, że',
        'tak się złożyło, że',
        'tak wyszło, że',
      ],
    }
  ),
  other(
    'wiesz, jak jest',
    'знаешь, как оно бывает',
    'you know how it is',
    '– Znów nie masz czasu? – *Wiesz, jak jest* przy małym dziecku.',
    {
      also: [
        'sam wiesz, jak jest',
        'sama wiesz, jak jest',
        'wiesz, jak to jest',
        'wiesz, jak to bywa',
        'wiesz, jak bywa',
      ],
      like: ['no tak'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'wiesz co': [
    '– Mamy wolne popołudnie. Co robimy? – Wiesz ___? Chodźmy na lody!',
    'co | gdzie | kiedy',
  ],
  'słuchaj, mam pytanie': [
    'Słuchaj, mam ___. Czy ten autobus staje przy dworcu?',
    'pytanie | odpowiedź | propozycję',
  ],
  'o co chodzi': [
    '– Patrz, wszyscy wybiegają z kina! – ___? – Ktoś włączył alarm.',
    'O co chodzi | Ile to trwa | Którędy wyjść',
  ],
  'w sensie': [
    '– Mam wolne. – W ___ tylko dzisiaj czy przez cały tydzień?',
    'sensie | planie | skrócie',
  ],
  'co masz na myśli': [
    '– Ten projekt jest ryzykowny. – Co masz na ___? – Możemy stracić sporo pieniędzy.',
    'myśli | głowie | oku',
  ],
  'chodzi o to, że': [
    '– Nie lubisz psów? – Lubię. ___ o to, że mam alergię.',
    'Chodzi | Pyta | Prosi',
  ],
  'no tak': [
    '– Gdzie mój telefon? – Właśnie z niego dzwonisz. – ___, faktycznie!',
    'No tak | Nie ma mowy | Ani trochę',
  ],
  'w sumie': [
    '– Może wrócimy pieszo? – W ___ to dobry pomysł. Przyda mi się trochę ruchu.',
    'sumie | cenie | kolejce',
  ],
  'swoją drogą': [
    'Pokazali mi zdjęcia z podróży. Swoją ___, kto wtedy pilnował ich psa?',
    'drogą | kolejką | stroną',
  ],
  'tak w ogóle': ['Gadamy już godzinę. A tak w ___ to jak masz na imię?', 'ogóle | końcu | razie'],
  'wracając do tematu': [
    'Pół godziny o kotach, a mieliśmy ustalić budżet. Wracając do ___, proponuję pięć tysięcy.',
    'tematu | biura | domu',
  ],
  'daj mi dokończyć': [
    '– To nie tak! – ___, proszę. Ciągle mi przerywasz.',
    'Daj mi dokończyć | Powtórz za mną | Zacznij jeszcze raz',
  ],
  'szczerze mówiąc': [
    '– Powiesz mi bez owijania, jak było? – Szczerze ___, po pierwszej piosence chciałem wyjść.',
    'mówiąc | pytając | prosząc',
  ],
  'jak by to powiedzieć': [
    '– Jak oceniasz mój pierwszy obraz? – Jak by to delikatnie ___… Chyba wisi do góry nogami.',
    'powiedzieć | usłyszeć | przeczytać',
  ],
  'coś w tym jest': [
    '– Może kawa nie daje ci spać? – ___. Bez kawy śpię dużo lepiej.',
    'Coś w tym jest | Ani trochę | Nic podobnego',
  ],
  'tak czy siak': [
    'Nie ma znaczenia, czy pada, czy świeci słońce. ___ muszę wyjść z psem.',
    'Tak czy siak | Tylko w deszczu | Wyłącznie w słońcu',
  ],
  'i co z tego': [
    '– Jestem najmłodsza w grupie. – I co z ___? Przecież pływasz najszybciej!',
    'tego | nich | was',
  ],
  'jakby co': [
    '– A jeśli zabłądzę? – ___, zadzwoń do mnie. Wyjdę po ciebie.',
    'Jakby co | Co miesiąc | Jak co rano',
  ],
  'tak się składa, że': [
    '– Kto zna czeski? – ___ studiowałam w Pradze, więc mogę tłumaczyć.',
    'Tak się składa, że | To nieprawda, że | To tylko plotka, że',
  ],
  'wiesz, jak jest': [
    '– Przy bliźniakach mało śpię. – Ja też mam bliźniaki! – No to ___.',
    'wiesz, jak jest | nie masz pojęcia | nie znasz tego',
  ],
};

export const signs: Record<string, Sign> = {};
