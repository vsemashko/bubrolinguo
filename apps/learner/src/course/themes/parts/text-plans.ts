import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'kto wpada',
    'кто заглянет?',
    'who’s coming over?',
    'W sobotę robimy grilla w ogródku. *Kto wpada*?',
    {
      also: [
        'kto wpadnie',
        'kto dziś wpada',
        'kto przychodzi',
        'kto przyjdzie',
        'kto się zjawi',
        'kto wpadnie do nas',
      ],
      like: ['wpaść', 'wbijaj do nas', 'wchodzisz w to'],
    }
  ),
  other(
    'wchodzisz w to',
    'ты в деле?',
    'are you in?',
    'Mam pomysł na wspólny prezent dla Ani. *Wchodzisz w to*?',
    {
      also: [
        'wchodzisz',
        'czy wchodzisz w to',
        'wchodzisz w to ze mną',
        'piszesz się na to',
        'jesteś za',
        'jesteś chętny',
        'jesteś chętna',
      ],
      like: ['piszę się na to', 'kto wpada'],
    }
  ),
  other(
    'piszę się na to',
    'я с вами, я участвую!',
    'count me in',
    '– Kto chce jutro na kajaki? – *Piszę się na to*! Mogę zabrać jeszcze dwie osoby.',
    {
      also: [
        'ja się piszę',
        'piszę się',
        'ja się na to piszę',
        'ja w to wchodzę',
        'wchodzę',
        'wchodzę w to',
        'jestem za',
        'jestem chętny',
        'jestem chętna',
        'możecie mnie dopisać',
        'mnie też zapiszcie',
      ],
      like: ['wchodzisz w to', 'zgadzać się', 'jak najbardziej'],
    }
  ),
  other(
    'pasuje ci jutro',
    'тебе удобно завтра?',
    'does tomorrow work for you?',
    '*Pasuje ci jutro* po pracy? Dzisiaj siedzę w biurze do ósmej.',
    {
      also: [
        'jutro ci pasuje',
        'pasuje ci jutrzejszy dzień',
        'czy pasuje ci jutro',
        'czy jutro ci pasuje',
        'odpowiada ci jutro',
        'jutro ci odpowiada',
        'masz jutro czas',
        'może być jutro',
        'czy jutro ci odpowiada',
      ],
      like: ['jak ci pasuje', 'masz dziś czas', 'może być o szóstej', 'widzimy się jutro'],
    }
  ),
  other(
    'o której się widzimy',
    'во сколько встречаемся?',
    'what time are we meeting?',
    '*O której się widzimy* pod kinem? Film jest o siódmej, ale przedtem miały być lody.',
    {
      also: [
        'o której godzinie się widzimy',
        'o której się spotykamy',
        'o której godzinie się spotykamy',
        'o której się spotkamy',
        'na którą się umawiamy',
        'o której widzimy się',
        'o której spotkanie',
        'o której',
      ],
      like: ['może być o szóstej', 'za ile będziesz', 'gdzie dokładnie'],
    }
  ),
  other(
    'gdzie dokładnie',
    'где именно?',
    'where exactly?',
    '– Czekam na dworcu. – *Gdzie dokładnie*? Przy kasach czy na peronie?',
    {
      also: [
        'a gdzie dokładnie',
        'gdzie konkretnie',
        'gdzie dokładnie to jest',
        'w którym dokładnie miejscu',
        'w którym miejscu',
        'gdzie to dokładnie jest',
        'dokładnie gdzie',
      ],
      like: ['gdzie jesteś', 'wyślij pinezkę', 'o której się widzimy'],
    }
  ),
  other(
    'wyślij pinezkę',
    'пришли точку на карте',
    'send a map pin',
    '*Wyślij pinezkę*, proszę. Na tej ulicy są trzy wejścia do parku.',
    {
      also: [
        'wyślij mi pinezkę',
        'wyślij pineskę',
        'wyślij mi pineskę',
        'podeślij pineskę',
        'podeślij mi pineskę',
        'podeślij pinezkę',
        'podeślij mi pinezkę',
        'wyślij lokalizację',
        'wyślij mi lokalizację',
        'podeślij lokalizację',
        'podeślij mi lokalizację',
        'wyślij mi punkt na mapie',
        'wyślij pinezkę na mapie',
        'udostępnij lokalizację',
      ],
      like: ['gdzie dokładnie', 'lokalizacja'],
    }
  ),
  other(
    'za ile będziesz',
    'через сколько будешь?',
    'how long till you get here?',
    '*Za ile będziesz*? Mogę już wrzucić makaron do wody?',
    {
      also: [
        'za ile minut będziesz',
        'za ile tu będziesz',
        'za ile będziesz na miejscu',
        'za ile dotrzesz',
        'za ile przyjedziesz',
        'za ile dojdziesz',
        'za jak długo będziesz',
        'kiedy będziesz',
        'za ile',
      ],
      like: ['o której się widzimy', 'będę za pięć minut'],
    }
  ),
  other(
    'jestem na miejscu',
    'я на месте',
    'I’ve arrived',
    '*Jestem na miejscu*. Poznasz mnie po żółtym plecaku.',
    {
      also: [
        'już jestem na miejscu',
        'jestem już na miejscu',
        'na miejscu',
        'dotarłem',
        'dotarłam',
        'dojechałem',
        'dojechałam',
        'już jestem',
      ],
      like: ['jestem pod blokiem', 'czekam na ciebie', 'na miejscu', 'jestem w drodze'],
    }
  ),
  other(
    'daj znać, jak dojedziesz',
    'дай знать, когда доедешь',
    'let me know when you get there',
    'Miłej podróży! *Daj znać, jak dojedziesz*, nawet jeśli będzie późno.',
    {
      also: [
        'daj znać, kiedy dojedziesz',
        'daj znać, jak dotrzesz',
        'daj znać, kiedy dotrzesz',
        'daj znać, jak będziesz na miejscu',
        'napisz, jak dojedziesz',
        'odezwij się, jak dojedziesz',
        'jak dojedziesz, daj znać',
        'daj mi znać, jak dojedziesz',
        'daj znać, gdy dojedziesz',
      ],
      like: ['dać znać', 'odezwij się', 'jestem na miejscu'],
    }
  ),
  other(
    'wbijaj do nas',
    'залетай к нам!',
    'come on over to ours!',
    'Mamy pizzę i wolny fotel. *Wbijaj do nas* na mecz!',
    {
      also: [
        'wbijaj',
        'wpadaj do nas',
        'wpadnij do nas',
        'wbij do nas',
        'chodź do nas',
        'przyjdź do nas',
      ],
      like: ['wpaść', 'kto wpada', 'wbić'],
    }
  ),
  other(
    'plan aktualny',
    'план в силе?',
    'is the plan still on?',
    'Hej, *plan aktualny*? Bo jeśli tak, to kupuję bilety na jutro.',
    {
      also: [
        'czy plan jest aktualny',
        'plan nadal aktualny',
        'plan wciąż aktualny',
        'plan dalej aktualny',
        'plan jest aktualny',
        'czy plan aktualny',
        'nadal aktualne',
        'wciąż aktualne',
        'aktualne',
        'wszystko aktualne',
        'czy to nadal aktualne',
        'umowa stoi',
      ],
      like: ['aktualny', 'to jesteśmy umówieni'],
    }
  ),
  other(
    'może być o szóstej',
    'в шесть подойдёт?',
    'would six o’clock work?',
    'Dziś kończę o piątej. *Może być o szóstej* czy wolisz później?',
    {
      also: [
        'o szóstej może być',
        'pasuje ci o szóstej',
        'pasuje o szóstej',
        'o szóstej ci pasuje',
        'może o szóstej',
        'może być o 6',
        'o 6 może być',
        'o szóstej będzie dobrze',
        'może być o osiemnastej',
        'może być o 18',
      ],
      like: ['pasuje ci jutro', 'o której się widzimy', 'może być'],
    }
  ),
  other(
    'zgarnąć cię po drodze',
    'подхватить тебя по дороге?',
    'shall I pick you up on the way?',
    'Jadę przez centrum i mam wolne miejsce. *Zgarnąć cię po drodze*?',
    {
      also: [
        'zabrać cię po drodze',
        'podjechać po ciebie po drodze',
        'mam cię zgarnąć po drodze',
        'zgarnę cię po drodze',
        'mogę cię zgarnąć po drodze',
        'zabiorę cię po drodze',
        'mogę cię zabrać po drodze',
        'mam cię zabrać po drodze',
        'zgarnąć cię',
      ],
      like: ['po drodze', 'podwieźć'],
    }
  ),
  other(
    'będę za pięć minut',
    'буду через пять минут',
    'I’ll be there in five minutes',
    '*Będę za pięć minut*. Zamów mi też herbatę, tę z malinami.',
    {
      also: [
        'za pięć minut będę',
        'będę za 5 minut',
        'za 5 minut będę',
        'będę za pięć minut na miejscu',
        'będę na miejscu za pięć minut',
        'za pięć minut',
        'będę za pięć',
        'za pięć będę',
        'będę za 5 min',
      ],
      like: ['będę za chwilę', 'za ile będziesz', 'trochę się spóźnię'],
    }
  ),
  other(
    'mam obsuwę',
    'я задерживаюсь, выбиваюсь из графика',
    'I’m running behind',
    'Hej, *mam obsuwę*. Poprzednie spotkanie jeszcze się nie skończyło.',
    {
      also: [
        'mam małą obsuwę',
        'mam lekką obsuwę',
        'mam już obsuwę',
        'mam opóźnienie',
        'jestem do tyłu z czasem',
        'mam poślizg',
        'trochę się spóźnię',
      ],
      like: ['trochę się spóźnię', 'opóźnienie', 'spóźnić się'],
    }
  ),
  other(
    'nie czekaj na mnie',
    'не жди меня',
    'don’t wait for me',
    '*Nie czekaj na mnie*, zacznij bez mnie. Zostały mi jeszcze dwie strony.',
    {
      also: ['nie czekaj', 'na mnie nie czekaj', 'nie musisz na mnie czekać', 'nie musisz czekać'],
      like: ['czekam na ciebie', 'czekać'],
    }
  ),
  other(
    'jestem pod blokiem',
    'я внизу, у дома',
    'I’m outside the block of flats',
    '*Jestem pod blokiem*. Zejdź, jak możesz, bo nie mam gdzie zaparkować.',
    {
      also: [
        'już jestem pod blokiem',
        'jestem już pod blokiem',
        'jestem przed blokiem',
        'jestem na dole pod blokiem',
        'jestem na dole',
        'jestem pod domem',
        'stoję pod blokiem',
      ],
      like: ['jestem na miejscu', 'klatka schodowa', 'na dole'],
    }
  ),
  other(
    'czekam na ciebie',
    'жду тебя',
    'I’m waiting for you',
    'Nie biegnij, *czekam na ciebie* w kawiarni obok.',
    {
      also: [
        'czekam tu na ciebie',
        'czekam już na ciebie',
        'już na ciebie czekam',
        'na ciebie czekam',
        'czekam na ciebie tutaj',
      ],
      like: ['nie czekaj na mnie', 'czekać', 'jestem na miejscu'],
    }
  ),
  other(
    'widzimy się jutro',
    'увидимся завтра',
    'see you tomorrow',
    'Bilety mam, adres znam. *Widzimy się jutro*!',
    {
      also: [
        'do jutra',
        'jutro się widzimy',
        'zobaczymy się jutro',
        'spotykamy się jutro',
        'jutro się zobaczymy',
        'do zobaczenia jutro',
        'jutro widzimy się',
      ],
      like: ['do zobaczenia', 'pasuje ci jutro', 'jutro'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'kto wpada': [
    '– W piątek u mnie planszówki. ___? Muszę wiedzieć, ile krzeseł pożyczyć. – Ja i Ola! Będziemy o siódmej.',
    'Kto wpada | Kto pożycza gry | Kto nie może przyjść',
  ],
  'wchodzisz w to': [
    '– Brakuje nam jednej osoby do drużyny. ___? – Jasne, dopisz mnie do listy.',
    'Wchodzisz w to | Wychodzisz już | Wiesz, kto wygrał',
  ],
  'piszę się na to': [
    '– Mamy wolne miejsce w aucie, jedziesz z nami? – ___! O której po mnie podjedziecie?',
    'Piszę się na to | Tym razem odpadam | Jeszcze się zastanowię',
  ],
  'pasuje ci jutro': [
    '– Dziś nie dam rady. ___? – Jasne, jutro po pracy.',
    'Pasuje ci jutro | Pasuje ci za tydzień | Pasuje ci teraz',
  ],
  'o której się widzimy': [
    '– Miejsce już znam. A ___? – O wpół do ósmej, jak zwykle.',
    'o której się widzimy | gdzie się widzimy | z kim się widzimy',
  ],
  'gdzie dokładnie': [
    '– Spotkajmy się w parku. – ___? Park jest spory. – Przy bramie od strony kina.',
    'Gdzie dokładnie | Kiedy dokładnie | Z kim dokładnie',
  ],
  'wyślij pinezkę': [
    '– Nie znam adresu. – Przytrzymaj palec na mapie, aż pojawi się znacznik. Wyślij mi tę ___.',
    'pinezkę | fotkę | wiadomość',
  ],
  'za ile będziesz': [
    '– Wiem, że już jedziesz. ___? – Za jakieś dziesięć minut.',
    'Za ile będziesz | Z kim jedziesz | Na jak długo zostaniesz',
  ],
  'jestem na miejscu': [
    '– Już można wnosić pudła? – Tak, ___, właśnie otwieram wam drzwi.',
    'jestem na miejscu | jeszcze nie dojechałem | utknąłem w korku',
  ],
  'daj znać, jak dojedziesz': [
    '– Mam napisać przed wyjazdem czy dopiero na miejscu? – Na miejscu. Daj znać, ___.',
    'jak dojedziesz | zanim ruszysz | jak będziesz w połowie drogi',
  ],
  'wbijaj do nas': [
    '– Mogę przyjść? – Jasne, ___! Domofon nie działa, więc zapukaj w okno.',
    'wbijaj do nas | zostań u siebie | nie wychodź z domu',
  ],
  'plan aktualny': [
    '– Mieliśmy iść dziś do kina. ___? – Tak, nic się nie zmieniło.',
    'Plan aktualny | Jaki to film | Ile trwa seans',
  ],
  'może być o szóstej': [
    '– O piątej za wcześnie, o siódmej za późno. – To może być o ___? – Idealnie!',
    'szóstej | czwartej | ósmej',
  ],
  'zgarnąć cię po drodze': [
    '– Będę przejeżdżać koło ciebie. ___? – Super, oszczędzisz mi dwóch przesiadek!',
    'Zgarnąć cię po drodze | Zostawić ci klucze | Spotkamy się na miejscu',
  ],
  'będę za pięć minut': [
    '– Jest 11.55. Zdążysz na dwunastą? – Tak, będę za ___ minut.',
    'pięć | dziesięć | dwadzieścia',
  ],
  'mam obsuwę': [
    '– Już jedziesz? – Mam sporą ___. Od godziny próbuję wyjść z biura.',
    'obsuwę | przewagę | rezerwę',
  ],
  'nie czekaj na mnie': [
    '– Zostać tu, aż przyjdziesz? – Nie, ___. Jedź pierwszym autobusem.',
    'nie czekaj na mnie | poczekaj na mnie | daj mi jeszcze godzinę',
  ],
  'jestem pod blokiem': [
    '– Jesteś już na górze? – Nie, ___. Stoję na zewnątrz przy wejściu do klatki.',
    'jestem pod blokiem | jestem w windzie | jestem na piętrze',
  ],
  'czekam na ciebie': [
    '– Nie idź jeszcze beze mnie! – Spokojnie, ___ na ciebie przy wejściu.',
    'czekam | krzyczę | narzekam',
  ],
  'widzimy się jutro': [
    '– Dziś środa, tak? – Tak, a trening mamy w czwartek. – Czyli widzimy się ___!',
    'jutro | dzisiaj | pojutrze',
  ],
};

export const signs: Record<string, Sign> = {};
