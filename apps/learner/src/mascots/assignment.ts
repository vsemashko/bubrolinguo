import type { ActiveSession } from '@bubrolinguo/content-contracts';

export const mascotIds = [
  'teodor-mostowski',
  'pan-rudek',
  'wydra-karolina',
  'dzejson-kabanos',
  'profesor-zubrowski',
  'szarlotka',
  'bociana',
] as const;
export type MascotId = (typeof mascotIds)[number];

const [teodor, rudek, karolina, dzejson, profesor, szarlotka, bociana] = mascotIds;
type Pair = readonly [MascotId, MascotId];

// Scene partners from the Introductions draft. General lessons have no fixed pair.
const partners = new Map<string, Pair>([
  ['lesson.pl.a1.introductions.01', [karolina, profesor]],
  ['lesson.pl.a1.introductions.05', [rudek, szarlotka]],
  ['lesson.pl.a1.introductions.06', [bociana, teodor]],
  ['lesson.pl.a1.introductions.07', [dzejson, profesor]],
  ['lesson.pl.a1.introductions.08', [karolina, rudek]],
]);

// These two moments also occur independently in Words and mistake review.
const moments = new Map<string, Pair>([
  ['fixture.typed.greeting', [karolina, szarlotka]],
  ['fixture.choice.house', [teodor, dzejson]],
]);

/** Use the random session ID already saved with the lesson, including offline. */
export function shuffledCast(seed: string): MascotId[] {
  let value = 0;
  for (const c of seed) value = (Math.imul(value, 31) + c.charCodeAt(0)) >>> 0;
  const pool = [...mascotIds];
  return mascotIds.map(() => {
    const index = value % pool.length;
    value = Math.floor(value / pool.length);
    return pool.splice(index, 1)[0];
  });
}

/** Give retries their original place in the scene. */
export function exerciseIndex({ bundle, cursor, retryIds }: ActiveSession) {
  return cursor < bundle.exercises.length
    ? cursor
    : bundle.exercises.findIndex((e) => e.exerciseId === retryIds[0]);
}

// Bring the same three characters back in a different order for longer lessons.
const turns = [0, 1, 2, 1, 0, 2];

export function mascotFor(session: ActiveSession): MascotId {
  const { sessionId, lessonId, exercises } = session.bundle;
  const order = shuffledCast(sessionId);
  // The opening character comes back for the celebration.
  const index = session.completion ? 0 : exerciseIndex(session);
  const turn = turns[index % turns.length] ?? 0;
  const pair = lessonId && partners.get(lessonId);
  if (pair) {
    const leads = order.filter((actor) => pair.includes(actor));
    return leads[turn] ?? order.find((actor) => !pair.includes(actor))!;
  }

  // Reserve the actors in a mixed scene before filling the remaining turns.
  const roles = exercises.map(({ exerciseId }) => {
    const candidates = moments.get(exerciseId);
    return candidates && order.find((actor) => candidates.includes(actor));
  });
  if (!roles.some(Boolean)) return order[turn];
  if (roles[index]) return roles[index];
  const guests = order.filter((actor) => !roles.includes(actor));
  const guestTurn = roles.slice(0, index).filter((actor) => !actor).length;
  return guests[turns[guestTurn % turns.length]] ?? order[turn];
}
