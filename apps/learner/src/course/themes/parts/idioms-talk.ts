import type { Gap, Word } from '../../vocabulary.ts';
import { verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'znaleźć wspólny język',
    'найти общий язык',
    'to find common ground with someone',
    'Z nowym sąsiadem szybko *znaleźliśmy wspólny język*. Obaj gramy na gitarze.',
    {
      pair: 'znajdować wspólny język',
      also: ['złapać wspólny język', 'odnaleźć wspólny język', 'dogadać się'],
      like: ['nadawać na tych samych falach', 'dogadać się', 'dojść do porozumienia'],
    }
  ),
  other(
    'o wilku mowa',
    'лёгок на помине!',
    'speak of the devil!',
    '– Dawno nie widziałam Kuby. – *O wilku mowa*! Właśnie wysiada z tramwaju.',
    { also: ['o wilku mowa, a wilk tu', 'o wilku mowa, a wilk tuż'] }
  ),
  other(
    'tak między nami',
    'между нами говоря',
    'just between you and me',
    '*Tak między nami*, szef szuka pracy w tej samej firmie co ja.',
    { also: ['między nami', 'między nami mówiąc', 'tak między nami mówiąc', 'tylko między nami'] }
  ),
  other(
    'nie mam zielonego pojęcia',
    'понятия не имею',
    'I haven’t got a clue',
    '– Który pilot jest do telewizora? – *Nie mam zielonego pojęcia*. Spróbuj tym czerwonym.',
    {
      also: [
        'nie mam pojęcia',
        'nie mam bladego pojęcia',
        'zielonego pojęcia nie mam',
        'nie mam najmniejszego pojęcia',
      ],
    }
  ),
  verb(
    'trafić w sedno',
    'попасть в самую точку',
    'to hit the nail on the head',
    '– Brakuje ci ludzi, a nie pieniędzy? – *Trafiłaś w sedno*.',
    {
      pair: 'trafiać w sedno',
      also: ['trafić w samo sedno', 'trafić w punkt'],
      like: ['strzał w dziesiątkę'],
    }
  ),
  verb(
    'czytać między wierszami',
    'читать между строк',
    'to read between the lines',
    'Babcia napisała, że upiekła dwa serniki. Umiem *czytać między wierszami* i już jadę.',
    { also: ['czytać pomiędzy wierszami'], like: ['domyślić się'] }
  ),
  verb(
    'brać na serio',
    'воспринимать всерьёз',
    'to take seriously',
    'Nie *bierz tego na serio*. Dziadek co roku mówi, że sprzeda działkę.',
    {
      pair: 'wziąć na serio',
      also: ['brać na poważnie', 'traktować poważnie', 'traktować na serio', 'brać coś na serio'],
      like: ['serio', 'poważnie', 'wziąć do siebie'],
    }
  ),
  verb(
    'robić sobie jaja',
    'прикалываться, разыгрывать',
    'to have someone on, to mess about',
    '– Ten rower kosztuje więcej niż mój samochód? – No co ty, *robię sobie jaja*!',
    {
      also: ['robić sobie żarty', 'żartować', 'stroić sobie żarty', 'robić jaja'],
      like: ['żartować', 'wkręcić', 'ściemniać', 'nabić w butelkę'],
    }
  ),
  other(
    'słowo daję',
    'честное слово!',
    'I give you my word!',
    '*Słowo daję*, wczoraj ten sam płaszcz kosztował mniej niż dziś w promocji.',
    {
      also: ['daję słowo', 'daję ci słowo', 'słowo honoru', 'przysięgam'],
      like: ['dotrzymać słowa'],
    }
  ),
  other(
    'nie ma dwóch zdań',
    'тут и спорить нечего',
    'there’s no two ways about it',
    '– To najlepsze lody w mieście. – *Nie ma dwóch zdań*. Biorę jeszcze jedną gałkę.',
    {
      also: [
        'co do tego nie ma dwóch zdań',
        'nie ma o czym dyskutować',
        'nie ma co do tego wątpliwości',
      ],
    }
  ),
  verb(
    'nadawać na tych samych falach',
    'быть на одной волне',
    'to be on the same wavelength',
    'Na zebraniu tylko my dwie śmiałyśmy się z tego żartu. Chyba *nadajemy na tych samych falach*.',
    {
      also: ['być na tej samej fali', 'nadawać na tej samej fali'],
      like: ['znaleźć wspólny język', 'dogadać się', 'bratnia dusza'],
    }
  ),
  other(
    'kawa na ławę',
    'всё начистоту, без обиняков',
    'straight out, in plain terms',
    'No to *kawa na ławę*. Ile zapłacimy za cały remont?',
    {
      also: ['prosto z mostu', 'bez ogródek', 'bez owijania w bawełnę'],
      like: ['prosto z mostu', 'szczerze mówiąc'],
    }
  ),
  verb(
    'puścić farbę',
    'расколоться, выдать секрет',
    'to spill the beans',
    'Kto *puścił farbę*? Mama już wie, że kupiliśmy jej rower.',
    {
      pair: 'puszczać farbę',
      also: ['wygadać się', 'zdradzić sekret', 'zdradzić tajemnicę'],
      like: ['wygadać się', 'wyjść na jaw'],
    }
  ),
  verb(
    'puścić mimo uszu',
    'пропустить мимо ушей',
    'to turn a deaf ear to something',
    'Prosiłam, żeby nie karmić psa przy stole. Tata *puścił to mimo uszu* i podał mu kotlet.',
    {
      pair: 'puszczać mimo uszu',
      also: ['puścić to mimo uszu', 'zignorować', 'puścić coś mimo uszu'],
      like: ['zignorować'],
    }
  ),
  other(
    'ni z gruszki, ni z pietruszki',
    'ни с того ни с сего',
    'out of the blue, for no apparent reason',
    'Rozmawiamy o pogodzie, a on *ni z gruszki, ni z pietruszki* pyta, ile zarabiam.',
    {
      also: ['ni z gruchy, ni z pietruchy', 'ni z tego, ni z owego', 'ni stąd, ni zowąd'],
      like: ['jak grom z jasnego nieba', 'nagle'],
    }
  ),
  verb(
    'iść w zaparte',
    'упорно отпираться, стоять на своём',
    'to keep denying it, to dig one’s heels in',
    'Na zdjęciu widać jego samochód, a on *idzie w zaparte*, że go tam nie było.',
    {
      pair: 'pójść w zaparte',
      also: ['uparcie zaprzeczać', 'zapierać się'],
      like: ['postawić na swoim', 'zaprzeczać'],
    }
  ),
  verb(
    'mieć ostatnie słowo',
    'оставлять за собой последнее слово',
    'to have the last word',
    'U nas każdy może wybrać film, ale babcia zawsze *ma ostatnie słowo*.',
    { also: ['mieć decydujący głos'], like: ['postawić na swoim', 'iść w zaparte'] }
  ),
  other(
    'ani mi się śni',
    'даже не подумаю!',
    'not a chance, I wouldn’t dream of it!',
    '– Pożyczysz mi znowu auto? – *Ani mi się śni*! Ostatnio oddałeś je z pustym bakiem.',
    {
      also: ['ani mi to w głowie', 'nawet o tym nie myślę', 'nie ma mowy'],
      like: ['nie ma mowy', 'nie ma opcji'],
    }
  ),
  verb(
    'trzymać się na uboczu',
    'держаться в стороне от других',
    'to keep to oneself',
    'Na weselu wujek *trzymał się na uboczu*, dopóki nie zagrali jego ulubionej piosenki.',
    { also: ['trzymać się z boku', 'pozostawać na uboczu'] }
  ),
  verb(
    'łapać za słówka',
    'цепляться к словам',
    'to pick on someone’s choice of words',
    '– Mówiłaś, że wpadniesz na minutę, a siedzisz już godzinę! – Nie *łap mnie za słówka*.',
    {
      pair: 'złapać za słówka',
      also: ['czepiać się słówek', 'łapać kogoś za słówka', 'czepiać się słów'],
      like: ['szukać dziury w całym'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'znaleźć wspólny język': [
    'Pokłócili się o remont, ale w końcu znaleźli wspólny ___ i ustalili, kto za co płaci.',
    'język | adres | bilet',
  ],
  'o wilku mowa': [
    '– Gdzie jest Bartek? – ___! Właśnie do nas macha.',
    'O wilku mowa | Ani mi się śni | Nie ma za co',
  ],
  'tak między nami': [
    'Nie mów o tym reszcie zespołu. Tak ___, chyba zmienię pracę.',
    'między nami | na zmianę | na pokaz',
  ],
  'nie mam zielonego pojęcia': [
    '– Kto wygrał mecz? – ___. Nie oglądałem i jeszcze nie sprawdzałem wyniku.',
    'Nie mam zielonego pojęcia | Oglądałem do końca | Sam sprawdzałem wynik',
  ],
  'trafić w sedno': [
    '– Boisz się, że nie zdążymy? – Tak! Trafiłaś w ___.',
    'sedno | próżnię | przeszkodę',
  ],
  'czytać między wierszami': [
    'Nie napisał tego wprost, tylko dał nam to do zrozumienia. Trzeba umieć ___.',
    'czytać między wierszami | mówić na głos | zmieniać temat',
  ],
  'brać na serio': ['To tylko żart. Nie bierz tego na ___.', 'serio | próbę | raty'],
  'robić sobie jaja': [
    '– Naprawdę kupiłeś wyspę? – Jasne, że nie! Przecież tylko ___.',
    'robię sobie jaja | mówię całą prawdę | nie żartuję',
  ],
  'słowo daję': [
    '– Naprawdę sam to ugotowałeś? – ___! Nawet chleb sam upiekłem.',
    'Słowo daję | Nie mam pojęcia | O wilku mowa',
  ],
  'nie ma dwóch zdań': [
    'Wszyscy zgadzamy się, że trzeba wymienić dach. Nie ma dwóch ___ w tej sprawie.',
    'zdań | pytań | słów',
  ],
  'nadawać na tych samych falach': [
    '– Jak ci się pracuje z Olą? – Świetnie, ___! Nawet śmieszą nas te same rzeczy.',
    'nadajemy na tych samych falach | żyjemy jak pies z kotem | ciągle drzemy koty',
  ],
  'kawa na ławę': [
    'Dość tych aluzji. No dobra, ___! Kto stłukł szybę?',
    'kawa na ławę | o wilku mowa | ani mi się śni',
  ],
  'puścić farbę': [
    'Mieliśmy trzymać to w tajemnicy, ale ktoś ___ i teraz tata już wie o przyjęciu.',
    'puścił farbę | dotrzymał słowa | trzymał język za zębami',
  ],
  'puścić mimo uszu': [
    'Ostrzegałem ich trzy razy, żeby tam nie jechali. ___ moje rady i znów wjechali w ten sam korek.',
    'Puścili mimo uszu | Wzięli sobie do serca | Zastosowali',
  ],
  'ni z gruszki, ni z pietruszki': [
    'Siedzimy w ciszy, a tu nagle, ni z gruszki, ni z ___, pada pytanie o ślub.',
    'pietruszki | cebuli | marchewki',
  ],
  'iść w zaparte': [
    'Pokazałam mu jego podpis, a on dalej ___ i mówi, że niczego nie podpisywał.',
    'idzie w zaparte | przyznaje mi rację | przeprasza za podpisanie umowy',
  ],
  'mieć ostatnie słowo': [
    'Mogę doradzić, ale decyzja należy do ciebie. To ty masz ostatnie ___.',
    'słowo | zdanie | pytanie',
  ],
  'ani mi się śni': [
    '– Przeprosisz go za mnie? – ___! To ty się z nim pokłóciłeś, więc sam go przeproś.',
    'Ani mi się śni | Jasne, chętnie | Już do niego dzwonię',
  ],
  'trzymać się na uboczu': [
    'Wszyscy tańczyli w kole, a jeden chłopak trzymał się na ___ i tylko patrzył.',
    'uboczu | miejscu | środku',
  ],
  'łapać za słówka': [
    '– Mówiłaś, że będziesz za pięć minut, a minęło już sześć! – Nie łap mnie za ___!',
    'słówka | ręce | ramiona',
  ],
};

export const signs: Record<string, Sign> = {};
