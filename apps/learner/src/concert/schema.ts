import type { MascotId } from '../mascots/assignment';
import type { SetId } from '../mascots/sets';

export type Lang = 'ru' | 'en';
export type Label = string | { ru: string; en: string };
export const bi = (ru: string, en: string) => ({ ru, en });
export const local = (label: Label, lang: Lang) =>
  typeof label === 'string' ? label : label[lang];
export const actors = {
  teodor: 'teodor-mostowski',
  karolina: 'wydra-karolina',
  rudek: 'pan-rudek',
  professor: 'profesor-zubrowski',
  szarlotka: 'szarlotka',
  bociana: 'bociana',
  dzejson: 'dzejson-kabanos',
} as const satisfies Record<string, MascotId>;
export type Actor = keyof typeof actors;
/** People on the radio have a voice and a name, without joining the regular cast. */
export const guestNames = {
  iwona: 'Iwona',
  marek: 'Marek',
  elzbieta: 'Elżbieta',
  tomek: 'Tomek',
  zofia: 'Zofia',
  piotr: 'Piotr',
  kamil: 'Kamil',
  agnieszka: 'Agnieszka',
  roman: 'Roman',
  anka: 'Anka',
} as const;
export type Guest = keyof typeof guestNames;
export const isGuest = (who?: Speaker): who is Guest => !!who && Object.hasOwn(guestNames, who);
export type Picture =
  | 'train'
  | 'bus'
  | 'bike'
  | 'bag'
  | 'chair'
  | 'window'
  | 'door'
  | 'book'
  | 'phone'
  | 'table';
/** Between the lines of the characters somebody tells what happens. */
export type Speaker = Actor | Guest | 'narrator';
/** Where a story goes on: at the home of a character, or in a set of its own. */
export type Where = Actor | SetId;
/** What is seen of a story. It stays like this until a line brings another stage. */
export type Stage = {
  at: Where;
  /** Who is there, from left to right. */
  on: Actor[];
  /** Somebody at the other end of the telephone, or on another floor: the other half of the stage. */
  far?: { at: Where; on: Actor[] };
  /** It is dark outside. In the dark theme it always is. */
  dark?: true;
};
/** `stage`: the line changes what is seen. Only stories have it. */
export type Line = [speaker: Speaker, text: string, stage?: Stage];
/** The recorded line to write, or the one word to restore in it. */
export type Transcription = { line: number; word?: string; meaning: Label };
/** The words to listen for, and what to say to them. call-replies.ts explains how to write them. */
export type Reply = readonly [heard: string, say: string];
export type Tile = Label | { image: Picture } | { audio: string };
/** `shows` is a word of the dictionary. The answer is its living picture. */
export type Option = Tile | { shows: string };
/** What an exercise trains. Course lessons keep the same mix as Duolingo. */
export type Part = 'meaning' | 'tiles' | 'form' | 'context' | 'own';
export type Task = {
  id: string;
  part?: Part;
  /** Easier, as usual, or harder than the lesson. Without it the exercise is as usual. */
  level?: 1 | 2 | 3;
  /** Expressions of the unit that the answer needs. They return at growing intervals. */
  about?: string[];
  actor?: Actor;
  prompt: Label;
  context?: Label;
  noGloss?: string[];
  /** Texting exercises show the written form and keep its reading for dictation. */
  expansion?: string;
  lines?: Line[];
  /** The line after them, with ___ in it. The right option takes its place. */
  fill?: Line;
  listen?: string;
  /** Hear the scene first. The same question can be read during a listening pause. */
  byEar?: true;
  transcribe?: Transcription;
  /** Offer speech first in an ordinary lesson. Typing remains a full answer. */
  byVoice?: true;
  /** The learner's own words that a follow-up asks them to adapt. */
  previous?: { question: string; answer: string };
  /** Source turn when the learner plays both parts together in Practice. */
  follows?: string;
  picture?: Picture;
  /** The word whose living picture stands beside the question. */
  shows?: string;
  hint: Label;
  why: Label;
  /** What a caller makes of the answer when there is no tutor. The first one that fits is said. */
  replies?: readonly Reply[];
  // Conditional variants replace the base task when a previous choice matches.
  branch?: { after: string; choice: number; override: Partial<Task> };
} & (
  | { kind: 'choice' | 'multi' | 'action'; options: Option[]; correct: number[] }
  | { kind: 'pairs'; pairs: [Tile, Tile][] }
  | { kind: 'order'; words: string[]; answers: string[] }
  | { kind: 'type' | 'speak'; answers: string[] }
  | { kind: 'flash'; answers: string[]; spares?: string[] }
  | { kind: 'write' | 'respond' | 'talk'; sample: string; goal: string }
);
export type LessonKind =
  | 'mixed'
  | 'story'
  | 'advanced'
  | 'grammar'
  | 'radio'
  | 'speaking'
  | 'sounds'
  | 'words'
  | 'adventure'
  | 'voiceAdventure'
  | 'review'
  | 'roleplay'
  | 'call'
  | 'guided'
  | 'writing'
  | 'listen'
  | 'challenge';
export type Lesson = {
  id: string;
  title: Label;
  kind: LessonKind;
  actor: Actor;
  goal: Label;
  glossary?: Record<string, { ru: string; en: string }>;
  /** A story or a broadcast. Its mistakes go to reviews instead of the end of the lesson. */
  once?: boolean;
  /** The last words of a call, said after the last answer. */
  bye?: string;
  tasks: Task[];
  /** Other exercises for the place of each task. The lesson picks from them when it opens. */
  variants?: Task[][];
  /** The first performance: one small story from beginning to end. Later rounds use the rest. */
  debut?: Task[];
};
