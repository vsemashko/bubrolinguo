import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'no raczej',
    'ещё бы!',
    'you bet!',
    '– Zostajesz na sernik? – *No raczej*! Przecież po to tu jestem.',
    {
      also: ['a jak', 'no pewnie', 'jasne że tak', 'no jasne', 'oczywiście'],
      like: [
        'raczej',
        'oczywiście',
        'pewnie',
        'jeszcze jak',
        'jak najbardziej',
        'a jak myślisz',
        'no dobra',
        'na bank',
      ],
    }
  ),
  other(
    'no proszę',
    'надо же!',
    'well, well!',
    '*No proszę*, kogo ja tu widzę! Co robisz w Gdańsku?',
    {
      also: ['no proszę proszę', 'proszę proszę', 'a to ci dopiero'],
      like: ['o kurczę', 'ale jaja', 'nie do wiary', 'co ty mówisz', 'kto by pomyślał', 'no co ty'],
    }
  ),
  other(
    'jak najbardziej',
    'да, безусловно!',
    'yes, absolutely!',
    '– Czy można tu płacić kartą? – *Jak najbardziej*.',
    {
      also: [
        'tak jak najbardziej',
        'oczywiście',
        'zdecydowanie tak',
        'naturalnie',
        'bez wątpienia',
      ],
      like: ['oczywiście', 'pewnie', 'spoko', 'okej', 'zgoda', 'zdecydowanie'],
    }
  ),
  other(
    'chyba żartujesz',
    'ты, наверное, шутишь!',
    'you must be joking!',
    '– Parking kosztuje więcej niż bilet na koncert. – *Chyba żartujesz*!',
    {
      also: [
        'żartujesz',
        'chyba sobie żartujesz',
        'chyba żartujecie',
        'ty chyba żartujesz',
        'chyba sobie żarty robisz',
      ],
      like: [
        'żartować',
        'no co ty',
        'co ty mówisz',
        'bez jaj',
        'nie do wiary',
        'ale jaja',
        'nie ma opcji',
        'no weź',
      ],
    }
  ),
  other(
    'wielkie dzięki',
    'огромное спасибо!',
    'thanks a lot!',
    '*Wielkie dzięki* za podwózkę! Dzięki tobie zdążę na pociąg.',
    {
      also: ['dzięki wielkie', 'bardzo dziękuję', 'dziękuję bardzo', 'ogromne dzięki'],
      like: ['dzięki', 'dziękować', 'dzięki, że', 'z góry dziękuję'],
    }
  ),
  other(
    'nie ma za co',
    'не за что!',
    'you’re welcome!',
    '– Dziękuję za pomoc z wózkiem. – *Nie ma za co*!',
    {
      also: ['nie ma sprawy', 'proszę bardzo', 'nie ma problemu', 'nie ma za co dziękować'],
      like: ['nie ma sprawy', 'spoko', 'proszę'],
    }
  ),
  other(
    'a jak myślisz',
    'а ты как думаешь?',
    'what do you reckon?',
    '– Wolisz góry czy morze? – *A jak myślisz*? Narty już w aucie.',
    {
      also: ['jak myślisz', 'a ty jak myślisz', 'jak sądzisz', 'a jak sądzisz', 'a jak myślicie'],
      like: ['myśleć', 'jak sądzisz'],
    }
  ),
  other('o kurczę', 'ой, блин!', 'oh heck!', '*O kurczę*, klucze zostały w drzwiach od zewnątrz!', {
    also: ['kurczę', 'o kurczę blade', 'o rany', 'ojej', 'o rety'],
    like: ['kurczak', 'ale jaja', 'nie do wiary', 'co ty mówisz', 'kto by pomyślał'],
  }),
  other(
    'nie bardzo',
    'не особо, не очень',
    'not really',
    '– Masz teraz chwilę? – *Nie bardzo*, wsiadam do tramwaju. Oddzwonię.',
    {
      also: ['nie za bardzo', 'niespecjalnie', 'niezbyt', 'tak nie bardzo'],
      like: ['niezbyt', 'raczej', 'nie ma opcji', 'nie ma mowy', 'może być'],
    }
  ),
  other(
    'bez jaj',
    'да ладно, хватит прикалываться!',
    'come off it!',
    '– Na wycieczkę ruszamy o trzeciej rano. – *Bez jaj*, o tej porze ja jeszcze śpię!',
    {
      also: ['no bez jaj', 'bez żartów', 'nie rób sobie jaj', 'nie róbcie sobie jaj', 'nie żartuj'],
      like: ['no co ty', 'daj spokój', 'no weź', 'bez przesady', 'żartować', 'żart', 'o kurczę'],
    }
  ),
  other(
    'co ty mówisz',
    'да ты что, правда?',
    'really? You’re kidding!',
    '– Pamiętasz ten stary dworzec? Teraz jest tam kino. – *Co ty mówisz*?',
    {
      also: [
        'no co ty mówisz',
        'co ty gadasz',
        'no co ty',
        'co ty opowiadasz',
        'poważnie',
        'żartujesz',
        'naprawdę',
        'serio',
      ],
      like: [
        'no co ty',
        'bez jaj',
        'naprawdę',
        'żartujesz',
        'nie do wiary',
        'poważnie',
        'serio',
        'ale jaja',
        'kto by pomyślał',
      ],
    }
  ),
  other(
    'może być',
    'сойдёт, меня устраивает',
    'that’ll do, fine by me',
    '– Został tylko stolik przy drzwiach. – *Może być*, byle nie wiało.',
    {
      also: ['może być i tak', 'pasuje mi', 'w porządku', 'niech będzie'],
      like: ['może', 'spoko', 'okej', 'pasować', 'jak najbardziej', 'no raczej'],
    }
  ),
  other(
    'ale jaja',
    'вот прикол!',
    'what a laugh!',
    '*Ale jaja*! Oboje kupiliśmy sobie na urodziny tę samą książkę.',
    {
      also: ['ale heca', 'ale numer', 'ale cyrk'],
      like: ['bez jaj', 'nie do wiary', 'kto by pomyślał', 'żart', 'no co ty', 'śmieszny'],
    }
  ),
  other(
    'nie ma opcji',
    'без шансов, это исключено',
    'no chance, that’s out of the question',
    '– Wstaniesz w niedzielę o piątej? – *Nie ma opcji*. Nawet nie dzwoń.',
    {
      also: [
        'nie ma takiej opcji',
        'nie ma szans',
        'nie ma mowy',
        'wykluczone',
        'nie ma możliwości',
        'w życiu',
      ],
      like: ['nie ma mowy', 'wykluczone', 'bez jaj', 'niemożliwy'],
    }
  ),
  other(
    'kto by pomyślał',
    'кто бы мог подумать!',
    'who would have thought it!',
    '*Kto by pomyślał*, że poznam sąsiadkę z Warszawy na plaży w Hiszpanii!',
    {
      also: [
        'kto by to pomyślał',
        'kto by się spodziewał',
        'kto by przypuszczał',
        'kto by mógł pomyśleć',
      ],
      like: ['nie do wiary', 'chyba żartujesz', 'dziwić się'],
    }
  ),
  other(
    'no i co dalej',
    'ну и что дальше?',
    'so what happened next?',
    '– Wtedy ktoś zapukał do drzwi. – *No i co dalej*? Kto to był?',
    {
      also: [
        'co dalej',
        'no i co',
        'i co dalej',
        'a co dalej',
        'co było dalej',
        'no i co było dalej',
        'i co było dalej',
        'co się stało potem',
        'co potem',
      ],
      like: ['i co z tego', 'a jak myślisz', 'o co chodzi'],
    }
  ),
  other(
    'nie do wiary',
    'невероятно, не верится!',
    'unbelievable!',
    '*Nie do wiary*! Po trzech latach ktoś oddał mi zgubiony portfel.',
    {
      also: [
        'to nie do wiary',
        'nie mogę uwierzyć',
        'aż trudno uwierzyć',
        'niewiarygodne',
        'nie wierzę',
      ],
      like: ['bez jaj', 'no co ty', 'dziwić się', 'niesamowity', 'niewiarygodny', 'szok'],
    }
  ),
  other(
    'no dobra',
    'ну ладно, уговорили',
    'oh, all right then',
    '*No dobra*, jeszcze jeden odcinek i idziemy spać.',
    {
      also: ['dobra', 'no dobrze', 'no okej', 'no dobra niech będzie', 'niech będzie'],
      like: ['okej', 'spoko', 'zgoda', 'może być', 'jak najbardziej'],
    }
  ),
  other(
    'też mi coś',
    'подумаешь, тоже мне событие!',
    'big deal!',
    '– Mój brat umie zrobić naleśniki. – *Też mi coś*! Ja umiem je nawet podrzucać.',
    {
      also: ['wielkie mi coś', 'wielka mi rzecz', 'też mi wielka rzecz', 'też mi wyczyn'],
      like: ['bez przesady', 'daj spokój', 'no weź', 'bez jaj'],
    }
  ),
  other(
    'jeszcze jak',
    'ещё как!',
    'very much so!',
    '– Tęsknisz za domem? – *Jeszcze jak*! Nawet za pianinem sąsiada.',
    {
      also: ['i to jak', 'i jeszcze jak', 'a jakże', 'i to bardzo'],
      like: ['bardzo', 'jak najbardziej', 'oczywiście', 'pewnie', 'a jak myślisz'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'no raczej': [
    '– Idziesz dziś na mecz? – ___! Od tygodnia mam bilet i już stoję pod stadionem.',
    'No raczej | Raczej nie | Nie tym razem',
  ],
  'no proszę': [
    '– Sama naprawiłam pralkę. – ___, a ja już miałam dzwonić po fachowca! Jak ci się udało?',
    'No proszę | Nie ma za co | Bardzo mi przykro',
  ],
  'jak najbardziej': [
    '– Czy mogę przyjść z psem? – ___, mamy nawet miski z wodą dla psów.',
    'Jak najbardziej | Niestety nie | Tylko bez psa',
  ],
  'chyba żartujesz': [
    '– Za tę kawę zapłaciłem czterdzieści złotych. – ___! – Mówię serio, mam paragon.',
    'Chyba żartujesz | Masz rację | Nie szkodzi',
  ],
  'wielkie dzięki': [
    '– Odebrałam też twoją paczkę. – ___, już nie muszę iść na pocztę! – Nie ma za co.',
    'Wielkie dzięki | Nie tym razem | Do jutra',
  ],
  'nie ma za co': [
    '– Bardzo panu dziękuję za wniesienie walizki. – ___, i tak szedłem na górę.',
    'Nie ma za co | Wzajemnie | Przepraszam za kłopot',
  ],
  'a jak myślisz': [
    '– Który kolor wybierzesz? – ___? Zgadnij! – Zielony, jak zawsze.',
    'A jak myślisz | A ile kosztuje | A gdzie go kupię',
  ],
  'o kurczę': [
    '___! Już dziewiąta? Budzik nie zadzwonił, a od godziny powinnam być w pracy!',
    'O kurczę | Całe szczęście | W samą porę',
  ],
  'nie bardzo': [
    '– Rozumiesz już, jak to działa? – ___. Pokażesz mi jeszcze raz, trochę wolniej?',
    'Nie bardzo | Doskonale | Wszystko jasne',
  ],
  'bez jaj': [
    '– Za bagaż zapłacisz więcej niż za lot. – ___, powiedz, że żartujesz!',
    'Bez jaj | Tak wolę | Nie ma problemu',
  ],
  'co ty mówisz': [
    '– Nasza szkoła ma teraz basen. – ___? Naprawdę? – Tak, otworzyli go wczoraj.',
    'Co ty mówisz | A czemu go zamknęli | A kiedy go zbudują',
  ],
  'może być': [
    '– Zamiast piątku proponuję wtorek o szóstej. – ___, zapisuję sobie wtorek.',
    'Może być | Wolę piątek | To za wcześnie',
  ],
  'ale jaja': [
    '– Zobacz, znowu mamy na sobie takie same koszule! – ___! Wyglądamy jak bliźniacy!',
    'Ale jaja | Zupełnie inne | Nie widzę podobieństwa',
  ],
  'nie ma opcji': [
    '– Zdążymy na ostatni autobus? – ___, już odjechał. Wracamy pieszo.',
    'Nie ma opcji | Bez problemu | Na pewno',
  ],
  'kto by pomyślał': [
    'Bałam się wody, a teraz uczę dzieci pływać. ___, że tak będzie! Nikt tego nie przewidział.',
    'Kto by pomyślał | Od początku wiedziałam | To było oczywiste',
  ],
  'no i co dalej': [
    '– I nagle w środku lasu zadzwonił telefon… – ___? Opowiadaj, nie przerywaj w takim momencie!',
    'No i co dalej | Która godzina | Ile kosztuje bilet',
  ],
  'nie do wiary': [
    '___! Przecież to ten sam rower, który ukradli mi dziesięć lat temu! Wciąż mam kluczyk.',
    'Nie do wiary | Jak co dzień | Wszystko po staremu',
  ],
  'no dobra': [
    '– Mamo, mogę zostać jeszcze pięć minut? Proszę! – ___, ale potem od razu do domu.',
    'No dobra | Ani minuty | Nie ma mowy',
  ],
  'też mi coś': [
    '– Pokonałem brata w szachy! – ___! Przecież on dopiero uczy się grać, to żaden wyczyn.',
    'Też mi coś | Trudno mi odmówić | Nie spiesz się',
  ],
  'jeszcze jak': [
    '– Smakowała ci zupa? – ___! Wziąłem dwie dokładki i poprosiłem o przepis.',
    'Jeszcze jak | Tak sobie | Nie za bardzo',
  ],
};

export const signs: Record<string, Sign> = {};
