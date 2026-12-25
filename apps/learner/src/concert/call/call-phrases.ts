import type { Actor } from '../schema.ts';
import type { Words } from '../words.ts';

export const unheard = 'Halo? Nic nie słyszę!';

type Own = {
  reactions: string[];
  bye: string;
  /** The learner is back after a break. */
  back: string;
  /** Somebody taps on the picture, again and again. */
  tickled: string;
};
/**
 * What a character has to say of its own. A reaction stands between any answer and any next line,
 * so it takes no side and asks nothing. It is only heard where a call has no replies of its own.
 */
const own: Record<Actor, Own> = {
  karolina: {
    reactions: ['No dobra, zapisuję!', 'Mhm, słucham cię, słucham!', 'Aha, czyli tak to wygląda!'],
    bye: 'No to pa! Do usłyszenia!',
    back: 'O, jesteś! Plotka nie może czekać!',
    tickled: 'Hej, to łaskocze!',
  },
  teodor: {
    reactions: [
      'Dobrze, notuję.',
      'Rozumiem. Chwileczkę… tak, mam to.',
      'Hm, to trzeba przemyśleć.',
    ],
    bye: 'Dziękuję, wszystko mam zapisane. Do zobaczenia!',
    back: 'O, jesteś! Wszystko mam zapisane.',
    tickled: 'Uwaga, świeżo malowane!',
  },
  rudek: {
    reactions: ['Aha. No tak.', 'Hm. Można i tak.', 'Rozumiem. Chyba.'],
    bye: 'No to na razie. Kawa mi stygnie.',
    back: 'O, jesteś. Zdążyłem się zdrzemnąć.',
    tickled: 'Nie stukaj. I tak nie otworzę.',
  },
  professor: {
    reactions: ['Rozumiem, rozumiem.', 'Otóż to!', 'Dobrze, zapamiętam.'],
    bye: 'Dziękuję za rozmowę. Do widzenia!',
    back: 'O, obraz wrócił! Cudowna technika!',
    tickled: 'Proszę nie pukać w szybę!',
  },
  szarlotka: {
    reactions: ['Dobra, dobra, już wiem!', 'Ojej! No dobrze!', 'Aha, aha! Słucham dalej!'],
    bye: 'To pa, pa! Już biegnę!',
    back: 'Jesteś, jesteś! Hurra!',
    tickled: 'Hihi, łaskocze! Jeszcze raz!',
  },
  bociana: {
    reactions: [
      'Ach, doskonale cię rozumiem!',
      'No proszę! Tego się nie spodziewałam.',
      'Och! Zapamiętam to do końca życia!',
    ],
    bye: 'Całusy! Do zobaczenia!',
    back: 'Jesteś! Już myślałam, że to koniec!',
    tickled: 'Ostrożnie! To pióra, nie pianino!',
  },
  dzejson: {
    reactions: ['Dobra, kumam!', 'Spoko, luz!', 'Jasna sprawa!'],
    bye: 'No to siema! Trzymaj się!',
    back: 'O, jesteś! Akurat skończyłem pompki.',
    tickled: 'Ej, uważaj na fryzurę!',
  },
};

export const reaction = (actor: Actor, turn: number) =>
  own[actor].reactions[turn % own[actor].reactions.length];
export const goodbye = (actor: Actor) => own[actor].bye;
export const greeting = (actor: Actor) => own[actor].back;
export const tickled = (actor: Actor) => own[actor].tickled;

export const everyPhrase = [
  unheard,
  ...Object.values(own).flatMap((o) => [...o.reactions, o.bye, o.back, o.tickled]),
];

/** The course translates its own words. These are only for what is said above. */
export const callWords: Words = {
  ach: ['ах', 'ah'],
  aha: ['ага', 'aha'],
  akurat: ['как раз', 'just'],
  biegnę: ['бегу', 'I’m on my way'],
  całusy: ['целую', 'kisses'],
  chwileczkę: ['минуточку', 'just a moment'],
  chyba: ['наверное', 'I think'],
  cię: ['тебя', 'you'],
  'cudowna technika': ['чудо техники', 'what marvellous technology'],
  czekać: ['ждать', 'wait'],
  czyli: ['то есть, значит', 'so, in other words'],
  dalej: ['дальше', 'go on'],
  'do końca życia': ['до конца жизни', 'till the end of my life'],
  'do usłyszenia': ['до связи', 'talk to you soon'],
  'do widzenia': ['до свидания', 'goodbye'],
  'do zobaczenia': ['до встречи', 'see you'],
  dobra: ['ладно', 'okay'],
  dobrze: ['хорошо', 'all right'],
  doskonale: ['прекрасно', 'perfectly'],
  dziękuję: ['спасибо', 'thank you'],
  ej: ['эй', 'hey'],
  fryzurę: ['причёску', 'the hair'],
  halo: ['алло', 'hello'],
  hej: ['эй', 'hey'],
  hihi: ['хи-хи', 'hee-hee'],
  hm: ['хм', 'hm'],
  hurra: ['ура', 'hooray'],
  'i tak': ['всё равно', 'anyway'],
  'jasna sprawa': ['ясное дело', 'sure thing'],
  jesteś: ['ты здесь', 'you’re here'],
  'jeszcze raz': ['ещё раз', 'once more'],
  już: ['уже', 'already'],
  kawa: ['кофе', 'coffee'],
  koniec: ['конец', 'the end'],
  kumam: ['понимаю (разг.)', 'got it (informal)'],
  luz: ['без проблем (разг.)', 'no stress (informal)'],
  łaskocze: ['щекотно', 'tickles'],
  mam: ['у меня есть', 'I have'],
  'mam to': ['есть, записано', 'got it'],
  mhm: ['угу', 'uh-huh'],
  mi: ['у меня', 'my'],
  może: ['может', 'can'],
  'można i tak': ['можно и так', 'that’s one way to do it'],
  myślałam: ['я думала', 'I thought'],
  'na razie': ['пока', 'see you'],
  'nic nie słyszę': ['ничего не слышу', 'I can’t hear a thing'],
  nie: ['не', 'not'],
  'no dobra': ['ну ладно', 'all right then'],
  'no dobrze': ['ну хорошо', 'well, all right'],
  'no proszę': ['вот это да', 'well, well'],
  'no tak': ['ну да', 'right'],
  'no to': ['ну', 'well then'],
  notuję: ['записываю', 'I’m making a note'],
  'o, jesteś': ['о, это ты', 'oh, there you are'],
  'o, obraz wrócił': ['о, картинка вернулась', 'oh, the picture’s back'],
  och: ['ох', 'oh'],
  ojej: ['ой', 'oh dear'],
  ostrożnie: ['осторожно', 'careful'],
  'otóż to': ['вот именно', 'exactly'],
  otworzę: ['открою', 'I’ll open'],
  pa: ['пока', 'bye'],
  pianino: ['пианино', 'a piano'],
  pióra: ['перья', 'feathers'],
  plotka: ['сплетня', 'gossip'],
  pompki: ['отжимания', 'push-ups'],
  proszę: ['прошу', 'please'],
  przemyśleć: ['обдумать', 'think over'],
  'pukać w szybę': ['стучать в стекло', 'knock on the glass'],
  rozumiem: ['понимаю', 'I understand'],
  siema: ['бывай (разг.)', 'see ya (informal)'],
  'się nie spodziewałam': ['я не ожидала', 'I didn’t expect'],
  skończyłem: ['я закончил', 'I’ve finished'],
  słucham: ['слушаю', 'I’m listening'],
  słyszę: ['слышу', 'I hear'],
  spoko: ['спокойно, нормально (разг.)', 'cool (informal)'],
  stukaj: ['стучи', 'knock'],
  stygnie: ['остывает', 'is getting cold'],
  'świeżo malowane': ['окрашено', 'wet paint'],
  tak: ['да', 'yes'],
  'tak to wygląda': ['вот как обстоит дело', 'that’s how it is'],
  tego: ['этого', 'that'],
  to: ['это; тогда', 'this; then'],
  trzeba: ['надо', 'one has to'],
  'trzymaj się': ['счастливо, держись', 'take care'],
  uwaga: ['внимание', 'watch out'],
  'uważaj na': ['осторожнее с', 'mind'],
  wiem: ['знаю', 'I know'],
  wszystko: ['всё', 'everything'],
  'za rozmowę': ['за разговор', 'for the talk'],
  zapamiętam: ['запомню', 'I’ll remember'],
  zapisane: ['записано', 'written down'],
  zapisuję: ['записываю', 'I’m writing it down'],
  'zdążyłem się zdrzemnąć': ['я успел вздремнуть', 'I managed to have a nap'],
  że: ['что', 'that'],
};
