import { lessons } from './engine.ts';
import {
  actors,
  type Actor,
  type Lang,
  type Lesson,
  type Line,
  type Speaker,
  type Task,
} from './schema.ts';
import { canSay, isActor, men } from './tale.ts';

/** The slow key shows the same fraction of normal speed that the two players use. */
export const slowRate = 0.72;
export const slowLabel = (lang: Lang) =>
  (lang === 'ru' ? String(slowRate).replace('.', ',') : String(slowRate)) + '×';

// Only used for browser speech when a recording is unavailable, including new AI replies.
// Pre-recorded dialogue retains its original voice, pitch and delivery.
export const profiles = {
  teodor: { pitch: 0.94, rate: 0.97 },
  karolina: { pitch: 1.03, rate: 1.05 },
  rudek: { pitch: 0.84, rate: 0.9 },
  professor: { pitch: 0.88, rate: 0.93 },
  szarlotka: { pitch: 1.12, rate: 1.09 },
  bociana: { pitch: 0.98, rate: 0.94 },
  dzejson: { pitch: 0.765, rate: 1.07 },
  narrator: { pitch: 1, rate: 0.95 },
  iwona: { pitch: 1.02, rate: 0.98 },
  marek: { pitch: 0.92, rate: 0.98 },
  elzbieta: { pitch: 0.91, rate: 0.95 },
  tomek: { pitch: 1.07, rate: 1.05 },
  zofia: { pitch: 1.06, rate: 1.02 },
  piotr: { pitch: 0.82, rate: 1 },
  kamil: { pitch: 1, rate: 1.06 },
  agnieszka: { pitch: 1.09, rate: 1.02 },
  roman: { pitch: 0.96, rate: 1.09 },
  anka: { pitch: 0.94, rate: 1.08 },
} satisfies Record<Speaker, { pitch: number; rate: number }>;

/** The Polish men among the voices of Apple, Microsoft and others. All the rest are women. */
const manly = /krzysztof|marek|jacek|adam|mężczyzna|(^|[^e])male/i;
/** Voices that were downloaded on purpose sound better than the ones that were there. */
type Device = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService'>;
const rank = ({ name, localService }: Device) =>
  (localService ? 0 : 2) + (/premium|enhanced|neural/i.test(name) ? 0 : 1);

/**
 * Who reads for a character: a Polish voice of the same sex, and another one for the next character
 * if there are several. With a single voice only the pitch tells them apart.
 */
export function voiceOf<Voice extends Device>(
  actor: Speaker,
  voices: Voice[]
): { voice: Voice; pitch: number } | undefined {
  const polish = voices
    .filter((v) => /^pl(?:[-_]|$)/i.test(v.lang))
    .sort((a, b) => rank(a) - rank(b));
  const man = men.includes(actor);
  const own = polish.filter((v) => manly.test(v.name) === man);
  // A voice from the network is better than none, but it needs a moment to begin.
  const near = own.filter((v) => v.localService || !polish.some((x) => x.localService));
  const pool = near.length ? near : polish.slice(0, 1);
  if (!pool.length) return undefined;
  const same = (Object.keys(profiles) as Speaker[]).filter((a) => men.includes(a) === man);
  const voice = pool[same.indexOf(actor) % pool.length];
  const { pitch } = profiles[actor];
  return { voice, pitch: man && manly.test(voice.name) ? Math.min(1.05, pitch + 0.1) : pitch };
}

export const clipKey = (...[who, text]: Line) => JSON.stringify([who, text]);

// Reviews and saved sessions can move a task to a different host.
const originalHosts = new Map(
  lessons.flatMap((lesson) => lesson.tasks.map((task) => [task.id, lesson.actor] as const))
);

export function taskActor(task: Task, lesson: Lesson): Actor {
  const talking = task.lines?.map(([who]) => who).find(isActor);
  return task.actor ?? talking ?? originalHosts.get(task.id) ?? lesson.actor;
}

const everyone = Object.keys(actors) as Actor[];
/**
 * Who keeps the learner company in an exercise and says its sentence. It is always the same one, and
 * the words fit: „zapomniałem” is for a man.
 */
export function companion(t: Task): Actor {
  const sum = [...t.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 9973;
  const said = [t.context ?? '', 'answers' in t ? t.answers[0] : ''];
  const text = said.map((label) => (typeof label === 'string' ? label : label.ru)).join(' ');
  const fit = everyone.filter((actor) => canSay(actor, text));
  const cast = fit.length ? fit : everyone;
  return t.actor ?? originalHosts.get(t.id) ?? cast[sum % cast.length];
}

// Use actual lines from the lessons so the sampler never drifts from playback.
function example(actor: Actor, id: string): Line {
  const turn = lessons
    .flatMap((l) => l.tasks)
    .find((t) => t.id === id)
    ?.lines?.find(([speaker]) => speaker === actor);
  if (!turn) throw Error('Missing voice example in ' + id);
  return turn;
}

export const examples = [
  example('karolina', '01.06'),
  example('teodor', '01.06'),
  example('dzejson', '04.06'),
  example('szarlotka', '09.02'),
  example('rudek', '06.07'),
  example('professor', '08.07'),
  example('bociana', '07.09'),
];

// An ensemble sketch for Practice. Rudek returns for the last line.
export const soundcheck: Line[] = [
  ['karolina', 'Raz, dwa… Panie Rudku, słychać mnie na parterze?'],
  ['rudek', 'Na parterze nie wiem. Mieszkam dwie ulice dalej.'],
  ['teodor', 'Ale… przecież zaprojektowałem podwójną ścianę!'],
  ['dzejson', 'Dajcie mi wiertarkę! Za pięć minut będzie potrójna!'],
  ['szarlotka', 'Czekaj, czekaj! A jak przekręcę to… o, tak?'],
  ['professor', 'Brawo, Szarlotko! Odkryłaś… regulator głośności.'],
  ['bociana', 'Och, kochani! Przecież ja mogę śpiewać bez mikrofonu!'],
  ['rudek', 'Dobra. Dawaj tę wiertarkę.'],
];
