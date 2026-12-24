import { lessons } from './engine.ts';
import { actors, type Actor, type Lesson, type Task, type Line } from './schema.ts';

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
} satisfies Record<Actor, { pitch: number; rate: number }>;

export const clipKey = (actor: Actor, text: string) => JSON.stringify([actor, text]);

// Reviews and saved sessions can move a task to a different host.
const originalHosts = new Map(
  lessons.flatMap((lesson) => lesson.tasks.map((task) => [task.id, lesson.actor] as const))
);

export function taskActor(task: Task, lesson: Lesson): Actor {
  return task.actor ?? task.lines?.[0]?.[0] ?? originalHosts.get(task.id) ?? lesson.actor;
}

const everyone = Object.keys(actors) as Actor[];
/** Who keeps the learner company in an exercise. It is always the same one. */
export function companion({ id, actor }: { id: string; actor?: Actor }): Actor {
  const sum = [...id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 9973;
  return actor ?? originalHosts.get(id) ?? everyone[sum % everyone.length];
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
