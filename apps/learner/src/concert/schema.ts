import type { MascotId } from '../mascots/assignment';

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
export type Line = [Actor, string];
export type Option = Label | { image: Picture } | { audio: string };
/** What an exercise trains. Course lessons keep the same mix as Duolingo. */
export type Part = 'meaning' | 'tiles' | 'form' | 'context' | 'own';
export type Task = {
  id: string;
  part?: Part;
  /** Expressions of the unit that the answer needs. They return at growing intervals. */
  about?: string[];
  actor?: Actor;
  prompt: Label;
  context?: Label;
  noGloss?: string[];
  lines?: Line[];
  listen?: string;
  picture?: Picture;
  hint: Label;
  why: Label;
  // Conditional variants replace the base task when a previous choice matches.
  branch?: { after: string; choice: number; override: Partial<Task> };
} & (
  | { kind: 'choice' | 'multi' | 'action'; options: Option[]; correct: number[] }
  | { kind: 'pairs'; pairs: [Option, Option][] }
  | { kind: 'order'; words: string[]; answers: string[] }
  | { kind: 'type' | 'speak' | 'flash'; answers: string[] }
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
  tasks: Task[];
};
