import type { MascotId } from '../../mascots/assignment.ts';
import { friendsOf } from '../../mascots/show.ts';
import type { Session } from '../engine.ts';
import { tracks } from '../radio-tracks.ts';
import { isActor, linesOf } from '../tale.ts';
import { actors, type Actor, type Lang, type Lesson, type LessonKind } from '../schema.ts';

/** What a lesson is, in a word: for a title and for the button that leads to it. */
export const kinds: Record<LessonKind, readonly [ru: string, en: string]> = {
  mixed: ['Урок', 'Lesson'],
  story: ['История', 'Story'],
  advanced: ['Чтение', 'Reading'],
  grammar: ['Грамматика', 'Grammar'],
  radio: ['Радио', 'Radio'],
  speaking: ['Вслух', 'Speaking'],
  sounds: ['Звуки', 'Sounds'],
  words: ['Слова', 'Words'],
  adventure: ['Приключение', 'Adventure'],
  voiceAdventure: ['Приключение', 'Adventure'],
  review: ['Повторение', 'Review'],
  roleplay: ['Переписка', 'Chat'],
  call: ['Видеозвонок', 'Video call'],
  guided: ['Разговор', 'Talk'],
  writing: ['Письмо', 'Writing'],
  listen: ['На слух', 'Listening'],
  challenge: ['Игра', 'Challenge'],
};
/** The words on the button after a lesson: „Дальше: Радио“. */
export const nextName = ({ kind }: Lesson, lang: Lang) =>
  lang === 'ru' ? 'Дальше: ' + kinds[kind][0] : 'Next: ' + kinds[kind][1];

const lines = (l: Lesson) => l.tasks.flatMap(linesOf);
const voices = (l: Lesson) => lines(l).flatMap(([who]) => (isActor(who) ? who : []));

/** A story and a broadcast are announced before their first line, and not again in the middle. */
export const opens = ({ lesson, log }: Session) =>
  ['story', 'radio'].includes(lesson.kind) && !log.length && lines(lesson).length > 0;

/** A broadcast belongs to the one who opens it, every other lesson to its host. */
export const hostOf = (l: Lesson): Actor =>
  l.kind === 'radio' ? (voices(l)[0] ?? l.actor) : l.actor;

/** Who stands on the stage: the host, then those who speak most. */
export function castOf(l: Lesson, most = 4): Actor[] {
  const said = voices(l);
  const host = hostOf(l);
  const often = (actor: Actor) =>
    said.filter((x) => x === actor).length + (actor === host ? said.length : 0);
  return [...new Set(said)].sort((a, b) => often(b) - often(a)).slice(0, most);
}

/** The three who take a bow: those who have just played, or the host with two friends. */
export function troupeOf(l: Lesson): MascotId[] {
  const host = actors[hostOf(l)];
  const played = ['story', 'radio'].includes(l.kind) ? castOf(l).map((a) => actors[a]) : [];
  return [...new Set([host, ...played, ...friendsOf(host)])].slice(0, 3);
}

/** The others have come to watch. */
export const audience = (l: Lesson) => {
  const cast = castOf(l);
  return (Object.keys(actors) as Actor[]).filter((actor) => !cast.includes(actor));
};

/** Use recorded duration when available, otherwise allow two words per second. */
export function minutesOf(l: Lesson) {
  const seconds = l.tasks.reduce((sum, task) => {
    const track = tracks[task.id];
    const duration = track
      ? track.ms / 1000
      : linesOf(task).reduce((n, [, text]) => n + text.split(/\s+/).length / 2, 0);
    return sum + duration + 13;
  }, 0);
  return Math.max(1, Math.round(seconds / 60));
}
