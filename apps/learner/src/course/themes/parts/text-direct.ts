import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'napisz na priv',
    'напиши в личку',
    'send me a private message',
    '– Gdzie mam zostawić klucze? – *Napisz na priv*, podam ci adres.',
    {
      also: [
        'pisz na priv',
        'napisz na prv',
        'napisz do mnie na priv',
        'napisz mi na priv',
        'napisz na priva',
        'pisz na priva',
        'napisz do mnie na priva',
        'napisz prywatnie',
        'napisz do mnie prywatnie',
        'wyślij mi prywatną wiadomość',
        'napisz w wiadomości prywatnej',
      ],
      like: ['pisz śmiało', 'odezwij się', 'wiadomość'],
    }
  ),
  other(
    'podeślij link',
    'скинь ссылку',
    'send me the link',
    '*Podeślij link* do tego ogłoszenia. Chcę sprawdzić, gdzie dokładnie jest mieszkanie.',
    {
      also: [
        'podeślij mi link',
        'wyślij link',
        'wyślij mi link',
        'podeślij linka',
        'podeślij mi linka',
        'prześlij link',
        'prześlij mi link',
        'podeślij odnośnik',
        'wyślij mi linka',
        'podeślesz mi link',
      ],
      like: ['link', 'przesłać', 'wysłać', 'podeślij screena'],
    }
  ),
  other(
    'zaraz odpiszę',
    'сейчас отвечу на сообщение',
    'I’ll text back in a moment',
    'Jestem w kolejce do kasy, *zaraz odpiszę*.',
    {
      also: [
        'odpiszę zaraz',
        'za chwilę odpiszę',
        'odpiszę za chwilę',
        'zaraz ci odpiszę',
        'zaraz odpiszę ci na wiadomość',
        'zaraz odpowiem',
        'odpiszę za moment',
        'już odpisuję',
        'odpiszę za minutę',
      ],
      like: ['odpisać', 'zaraz oddzwonię', 'odezwę się później', 'nie mogę teraz pisać'],
    }
  ),
  other(
    'wyślij mi głosówkę',
    'пришли мне голосовое',
    'send me a voice note',
    '– Nie wiem, jak wymówić tę nazwę. *Wyślij mi głosówkę*. – Jasne, nagram to powoli.',
    {
      also: [
        'wyślij głosówkę',
        'nagraj mi głosówkę',
        'podeślij mi głosówkę',
        'prześlij mi głosówkę',
        'wyślij mi wiadomość głosową',
        'nagraj mi wiadomość głosową',
        'wyślesz mi głosówkę',
        'podeślij głosówkę',
        'nagraj głosówkę',
      ],
      like: ['nagranie', 'wiadomość', 'wyślę ci fotkę'],
    }
  ),
  other(
    'dzięki za info',
    'спасибо за инфу',
    'thanks for the info',
    '– Wejście od podwórka, główne drzwi są zamknięte. – *Dzięki za info*!',
    {
      also: [
        'dzięki za informację',
        'dziękuję za info',
        'dziękuję za informację',
        'dzięki za wiadomość',
        'dzięki za cynk',
        'dzięki za informacje',
        'dzięki za powiadomienie',
      ],
      like: ['dzięki', 'wielkie dzięki', 'dzięki, że', 'dziękować'],
    }
  ),
  other(
    'nie ten czat',
    'ой, не тот чат',
    'oops, wrong chat',
    '– Kto kupi mleko? – Pani Aniu, to grupa rodziców z klasy. – Oj, *nie ten czat*!',
    {
      also: [
        'oj, nie ten czat',
        'ups, nie ten czat',
        'pomyliłem czaty',
        'pomyliłam czaty',
        'pomyliłem okienka',
        'pomyliłam okienka',
        'zły czat',
        'sorki, nie ten czat',
      ],
      like: ['pomylić się', 'to autokorekta', 'sorki za spam'],
    }
  ),
  other(
    'podeślij screena',
    'скинь скриншот',
    'send me a screenshot',
    '*Podeślij screena*, chcę zobaczyć, jaki błąd ci wyskakuje.',
    {
      also: [
        'podeślij mi screena',
        'wyślij screena',
        'wyślij mi screena',
        'podeślij zrzut ekranu',
        'podeślij mi zrzut ekranu',
        'wyślij zrzut ekranu',
        'wyślij mi zrzut ekranu',
        'prześlij zrzut ekranu',
        'prześlij screena',
        'podeślij screen',
        'wyślij screen',
      ],
      like: ['podeślij link', 'zdjęcie', 'wyślę ci fotkę'],
    }
  ),
  other(
    'pisz śmiało',
    'пиши, не стесняйся',
    'feel free to message me',
    'Gdyby coś było niejasne, *pisz śmiało*. I tak siedzę przy komputerze.',
    {
      also: [
        'śmiało pisz',
        'napisz śmiało',
        'śmiało napisz',
        'pisz bez obaw',
        'pisz do mnie śmiało',
        'możesz śmiało pisać',
        'pisz, nie krępuj się',
      ],
      like: ['mów śmiało', 'napisz na priv', 'odezwij się'],
    }
  ),
  other(
    'daj znać, czy doszło',
    'дай знать, дошло ли',
    'let me know if it came through',
    'Wysyłam zdjęcie jeszcze raz. *Daj znać, czy doszło*.',
    {
      also: [
        'daj mi znać, czy doszło',
        'daj znać, czy doszła',
        'daj znać, czy doszedł',
        'daj znać, czy doszły',
        'napisz, czy doszło',
        'daj znać, czy dotarło',
        'daj mi znać, czy dotarło',
        'napisz, czy dotarło',
        'daj znać, czy dostałeś',
        'daj znać, czy dostałaś',
        'potwierdź, czy doszło',
      ],
      like: ['dać znać', 'możesz to wysłać jeszcze raz', 'nie dochodzą mi wiadomości'],
    }
  ),
  other(
    'wyślę ci fotkę',
    'пришлю тебе фотку',
    'I’ll send you a photo',
    '– Który to dom? – Zaraz *wyślę ci fotkę* bramy.',
    {
      also: [
        'wyślę ci zdjęcie',
        'podeślę ci fotkę',
        'podeślę ci zdjęcie',
        'prześlę ci zdjęcie',
        'prześlę ci fotkę',
        'wyślę fotkę',
        'wyślę zdjęcie',
        'podeślę fotkę',
        'wyślę ci fotę',
      ],
      like: ['zdjęcie', 'podeślij screena', 'wyślij mi głosówkę'],
    }
  ),
  other(
    'nie mogę teraz pisać',
    'не могу сейчас переписываться',
    'I can’t text right now',
    'Zaczynam dyżur, *nie mogę teraz pisać*. Do wieczora!',
    {
      also: [
        'teraz nie mogę pisać',
        'nie mogę pisać',
        'nie mogę teraz odpisywać',
        'teraz nie mogę odpisywać',
        'nie mogę teraz odpisać',
        'nie mogę teraz rozmawiać na czacie',
        'nie mogę teraz pisać wiadomości',
        'nie mogę w tej chwili pisać',
      ],
      like: ['odezwę się później', 'zaraz odpiszę', 'nie dam rady'],
    }
  ),
  other(
    'dopiero teraz widzę wiadomość',
    'только сейчас вижу сообщение',
    'I’ve only just seen your message',
    'Ojej, *dopiero teraz widzę wiadomość*. Jesteś jeszcze pod kinem?',
    {
      also: [
        'dopiero teraz widzę twoją wiadomość',
        'dopiero zobaczyłem wiadomość',
        'dopiero zobaczyłam wiadomość',
        'dopiero teraz zobaczyłem wiadomość',
        'dopiero teraz zobaczyłam wiadomość',
        'dopiero teraz czytam wiadomość',
        'właśnie zobaczyłem wiadomość',
        'właśnie zobaczyłam wiadomość',
        'dopiero teraz widzę tę wiadomość',
      ],
      like: ['wyświetlił i nie odpisał', 'nie dochodzą mi wiadomości'],
    }
  ),
  other(
    'sorki za spam',
    'сорри за кучу сообщений',
    'sorry for all the messages',
    '*Sorki za spam*, to już ostatnie zdjęcie kota. Chyba.',
    {
      also: [
        'sorry za spam',
        'sory za spam',
        'przepraszam za spam',
        'przepraszam za tyle wiadomości',
        'sorki za tyle wiadomości',
        'wybacz ten spam',
        'sorki za ten spam',
        'przepraszam za ten spam',
      ],
      like: ['sorki', 'nie ten czat', 'przepraszam, że'],
    }
  ),
  other(
    'możesz to wysłać jeszcze raz',
    'можешь отправить это ещё раз?',
    'could you send it again?',
    'Nie mogę otworzyć nagrania. *Możesz to wysłać jeszcze raz*?',
    {
      also: [
        'możesz wysłać to jeszcze raz',
        'możesz to jeszcze raz wysłać',
        'możesz jeszcze raz to wysłać',
        'czy możesz to wysłać jeszcze raz',
        'możesz to wysłać ponownie',
        'możesz wysłać jeszcze raz',
        'możesz mi to wysłać jeszcze raz',
        'wyślesz to jeszcze raz',
        'czy możesz wysłać to ponownie',
        'wyślij to jeszcze raz',
        'możesz to podesłać jeszcze raz',
      ],
      like: ['wysłać', 'przesłać', 'nie dochodzą mi wiadomości'],
    }
  ),
  other(
    'to autokorekta',
    'это всё автозамена',
    'that was autocorrect',
    '– Co to znaczy „spotkanie z serem”? – Z szefem! *To autokorekta*.',
    {
      also: [
        'to przez autokorektę',
        'to wina autokorekty',
        'to była autokorekta',
        'to tylko autokorekta',
        'to słownik w telefonie',
        'autokorekta mi to zmieniła',
      ],
      like: ['nie ten czat', 'pomylić się'],
    }
  ),
  other(
    'odpisz, jak będziesz mieć chwilę',
    'ответь, когда будет минутка',
    'reply when you get a moment',
    'Bez pośpiechu, *odpisz, jak będziesz mieć chwilę*. Wiem, że jesteś w pracy.',
    {
      also: [
        'odpisz, jak będziesz miał chwilę',
        'odpisz, jak będziesz miała chwilę',
        'odpisz, kiedy będziesz mieć chwilę',
        'odpisz, jak będziesz mieć czas',
        'odpisz, kiedy będziesz miał chwilę',
        'odpisz, kiedy będziesz miała chwilę',
        'odpisz, jak znajdziesz chwilę',
        'odpisz w wolnej chwili',
        'odpisz, jak możesz',
        'odpisz, jak będziesz mógł',
        'odpisz, jak będziesz mogła',
        'odpisz, kiedy znajdziesz chwilę',
      ],
      like: ['masz chwilę', 'odpisać', 'pisz śmiało'],
    }
  ),
  other(
    'nie dochodzą mi wiadomości',
    'мне не приходят сообщения',
    'I’m not getting any messages',
    'Od rana *nie dochodzą mi wiadomości*, a połączenia działają normalnie.',
    {
      also: [
        'nie dochodzą do mnie wiadomości',
        'nie dostaję wiadomości',
        'nie przychodzą mi wiadomości',
        'wiadomości do mnie nie dochodzą',
        'nie otrzymuję wiadomości',
        'nie docierają do mnie wiadomości',
        'wiadomości mi nie dochodzą',
      ],
      like: [
        'wiadomość',
        'możesz to wysłać jeszcze raz',
        'dopiero teraz widzę wiadomość',
        'daj znać, czy doszło',
      ],
    }
  ),
  other(
    'odezwę się później',
    'свяжусь позже',
    'I’ll get back to you later',
    'Wchodzę na spotkanie, *odezwę się później*. Nie wiem jeszcze, o której skończę.',
    {
      also: [
        'później się odezwę',
        'odezwę się potem',
        'potem się odezwę',
        'później się z tobą skontaktuję',
        'skontaktuję się później',
        'skontaktuję się z tobą później',
        'napiszę później',
        'odezwę się do ciebie później',
      ],
      like: ['odezwać się', 'odezwij się', 'zaraz odpiszę', 'nie mogę teraz pisać'],
    }
  ),
  other(
    'wyświetlił i nie odpisał',
    'он прочитал и не ответил',
    'he left me on read',
    'Wysłałam mu plan na weekend. *Wyświetlił i nie odpisał*. Mam kupować te bilety?',
    {
      also: [
        'przeczytał i nie odpisał',
        'odczytał i nie odpisał',
        'wyświetlił i nie odpowiedział',
        'przeczytał i nie odpowiedział',
        'odczytał i nie odpowiedział',
        'wyświetlił, ale nie odpisał',
        'zostawił mnie na wyświetlonym',
        'zostawił mnie na odczytanym',
      ],
      like: ['odpisać', 'dopiero teraz widzę wiadomość'],
    }
  ),
  other(
    'piszę z telefonu',
    'пишу с телефона',
    'I’m typing on my phone',
    '*Piszę z telefonu*, więc tabelę wyślę ci potem z komputera.',
    {
      also: [
        'piszę na telefonie',
        'piszę z komórki',
        'piszę na komórce',
        'piszę ze smartfona',
        'piszę na smartfonie',
        'piszę z mojego telefonu',
      ],
      like: ['telefon', 'komórka', 'nie mogę teraz pisać'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'napisz na priv': [
    '– Podać tu numer telefonu? – Nie, wszyscy go zobaczą. ___, tylko do mnie.',
    'Napisz na priv | Napisz na grupie | Napisz w komentarzu',
  ],
  'podeślij link': [
    '– Zdjęcie czy adres strony? – ___, chcę kliknąć i od razu kupić te buty.',
    'Podeślij link | Podeślij fotkę | Podaj cenę',
  ],
  'zaraz odpiszę': [
    '– Odpiszesz za minutę czy dopiero jutro? – ___, tylko skończę jeść.',
    'Zaraz odpiszę | Odpiszę jutro | Odpiszę za tydzień',
  ],
  'wyślij mi głosówkę': [
    '– Chcesz usłyszeć, jak śpiewa mój kanarek? – Tak! Nagraj go i wyślij mi ___.',
    'głosówkę | fotkę | naklejkę',
  ],
  'dzięki za info': [
    '– Zmiana sali! Dziś mamy zajęcia w ósemce. – ___! Inaczej poszłabym do starej sali.',
    'Dzięki za info | Dzięki za prezent | Dzięki za podwózkę',
  ],
  'nie ten czat': [
    '– Kochanie, kup chleb. – Tu twój szef. – Ojej, przepraszam, ___!',
    'nie ten czat | nie ten chleb | nie ten sklep',
  ],
  'podeślij screena': [
    '– Przepisać cały komunikat z ekranu? – Nie, po prostu ___. Zobaczę też, które przyciski są szare.',
    'podeślij screena | zamknij okno | wyłącz ekran',
  ],
  'pisz śmiało': [
    '– Nie chcę ci przeszkadzać. Mogę czasem o coś zapytać? – Jasne, ___, nawet wieczorem!',
    'pisz śmiało | przestań pisać | skasuj mój numer',
  ],
  'daj znać, czy doszło': [
    'Wysłałem ci zaproszenie. ___, bo jeśli nie, spróbuję jeszcze raz.',
    'Daj znać, czy doszło | Wpisz datę do kalendarza | Podaj adres sali',
  ],
  'wyślę ci fotkę': [
    '– Jak wygląda ta sukienka? – Już robię zdjęcie. Za chwilę ___, zobaczysz ją na mnie.',
    'wyślę ci fotkę | wyślę ci cenę | wyślę ci rozmiar',
  ],
  'nie mogę teraz pisać': [
    '– Porozmawiamy na czacie? – ___, mam obie ręce w cieście. Zadzwoń!',
    'Nie mogę teraz pisać | Piszmy dalej | Wolę pisać',
  ],
  'dopiero teraz widzę wiadomość': [
    '– Czemu nie było cię wczoraj na próbie? – Nie wiedziałem o zmianie godziny, ___.',
    'dopiero teraz widzę wiadomość | przeczytałem wiadomość tydzień temu | od razu potwierdziłem zmianę',
  ],
  'sorki za spam': [
    '– Wysłałam ci właśnie szesnaście wiadomości z rzędu. ___! – Spoko, już czytam.',
    'Sorki za spam | Sorki za ciszę | Sorki za brak odpowiedzi',
  ],
  'możesz to wysłać jeszcze raz': [
    '– Zdjęcie zniknęło, zanim je zapisałam. Możesz mi je wysłać ___? – Jasne, już wysyłam.',
    'jeszcze raz | komuś innemu | za tydzień',
  ],
  'to autokorekta': [
    '– Kupić śrubki czy śliwki? – Śliwki! ___! Telefon sam zmienił słowo.',
    'To autokorekta | To mój podpis | To moje hasło',
  ],
  'odpisz, jak będziesz mieć chwilę': [
    '– Jestem w pracy, nie mogę teraz odpisać. – Spokojnie, odpisz, jak będziesz mieć ___.',
    'chwilę | odwagę | rację',
  ],
  'nie dochodzą mi wiadomości': [
    '– Dostałeś moje wiadomości? – Nie, chyba coś się zepsuło w apce. ___.',
    'Nie dochodzą mi wiadomości | Dostałem wszystkie | Brakuje tylko jednej',
  ],
  'odezwę się później': [
    '– Porozmawiamy teraz? – Teraz nie dam rady, ___. Będę wolna po ósmej.',
    'odezwę się później | już mogę rozmawiać | mam teraz godzinę',
  ],
  'wyświetlił i nie odpisał': [
    '– Co z Kubą? – ___. Od wczoraj cisza, a pod wiadomością widać jego ikonkę.',
    'Wyświetlił i nie odpisał | Odpisał od razu | Jeszcze nie otworzył czatu',
  ],
  'piszę z telefonu': [
    '– Masz teraz dostęp do komputera? – Nie, jestem w tramwaju i piszę z ___.',
    'telefonu | biura | domu',
  ],
};

export const signs: Record<string, Sign> = {};
