import type { Doing } from '../../mascots/show.ts';
import { waits, type Paused } from '../../concert/pause.ts';
import { bi, type Label, type Lesson } from '../../concert/schema.ts';
import { agree, counted, SOON } from '../album/collection.ts';
import type { Practice } from '../practice.ts';
import { SIZE, WORDS } from '../word-lesson.ts';

/** New words, and words that are due. */
export type Counts = { fresh: number; due: number };

/** What the professor says, and the one thing that is worth doing now. */
export type Advice = {
  /** It gives the page its colour. */
  about: 'mistakes' | 'due' | 'fresh' | 'sound' | 'nothing';
  said: Label;
  action: Label;
  lesson?: Lesson;
  /** What he is busy with meanwhile. The bubble must not hide what he holds. */
  doing: Doing;
};

/** Mistakes first, then words that are due, then new ones. When all is well, there is listening. */
export function advice(sets: Practice[], { fresh, due }: Counts, paused?: Paused): Advice {
  const set = (id: string) => sets.find(({ lesson }) => lesson.id === id)!;
  /** There is something in it, and nothing keeps the learner from it now. */
  const open = ({ tasks, ...l }: Lesson) => tasks.length > 0 && !waits({ tasks, ...l }, paused);
  const { count: wrong, lesson: mistakes } = set('mistakes');
  const words = set(WORDS).lesson;
  if (wrong && open(mistakes))
    return {
      about: 'mistakes',
      said: bi(
        'В моей тетради ' + counted(wrong, 'ошибка', 'ошибки', 'ошибок') + '. Разберём?',
        counted(wrong, 'mistake', 'mistakes', 'mistakes') +
          ' in my notebook. Shall we fix ' +
          (wrong === 1 ? 'it?' : 'them?')
      ),
      action: bi('Разобрать', 'Fix them'),
      lesson: mistakes,
      doing: 'search',
    };
  if (due)
    return {
      about: 'due',
      said: bi(
        counted(due, 'слово', 'слова', 'слов') +
          ` ${SOON} ` +
          agree(due, 'забудется', 'забудутся', 'забудутся') +
          '. Вспомним?',
        counted(due, 'word is', 'words are', 'words are') +
          ' about to slip away. Shall we recall ' +
          (due === 1 ? 'it?' : 'them?')
      ),
      action: bi('Вспомнить', 'Recall'),
      lesson: words,
      doing: 'read',
    };
  if (fresh)
    return {
      about: 'fresh',
      said: bi(
        counted(fresh, 'новое слово ждёт', 'новых слова ждут', 'новых слов ждут') +
          (fresh > SIZE ? '. Начнём с десяти?' : '. Познакомимся?'),
        counted(fresh, 'new word is', 'new words are', 'new words are') +
          ' waiting. ' +
          (fresh > SIZE ? 'Shall we start with ten?' : 'Shall we meet?')
      ),
      action: bi('Учить новые слова', 'Learn new words'),
      lesson: words,
      doing: 'match',
    };
  const listen = set('listen').lesson;
  const speak = set('speak').lesson;
  if (open(listen))
    return {
      about: 'sound',
      said: bi(
        'Ошибок нет, слова на месте. Может, послушаем?',
        'No mistakes, no words waiting. Shall we listen to something?'
      ),
      action: bi('Послушать', 'Listen'),
      lesson: listen,
      doing: 'listen',
    };
  if (open(speak))
    return {
      about: 'sound',
      said: bi(
        'Ошибок нет, слова на месте. Поговорим вслух?',
        'No mistakes, no words waiting. Shall we talk out loud?'
      ),
      action: bi('Сказать вслух', 'Say it aloud'),
      lesson: speak,
      doing: 'mic',
    };
  if (open(words))
    return {
      about: 'sound',
      said: bi(
        'Тихий режим? Тогда повторим слова глазами.',
        'Quiet mode? Then let’s go over the words by eye.'
      ),
      action: bi('Повторить слова', 'Go over words'),
      lesson: words,
      doing: 'read',
    };
  return {
    about: 'nothing',
    said: bi(
      'Здесь пока тихо. Начнём с первого урока?',
      'It’s quiet in here. Shall we start with the first lesson?'
    ),
    action: bi('К первому уроку', 'To the first lesson'),
    doing: 'write',
  };
}

const inside: Record<string, Label> = {
  mistakes: bi('Ещё одна попытка', 'One more try'),
  [WORDS]: bi('Новые и забытые', 'New and half-forgotten'),
  listen: bi('Диктанты и сценки', 'Dictations and scenes'),
  speak: bi('Фразы из уроков', 'Phrases from lessons'),
};
/** Before the first lesson there is nothing to practise. */
export const isAwake = (sets: Practice[]) => sets.some(({ lesson }) => lesson.tasks.length > 0);

/** The line under a kind of practice: what the number on its card counts, or what is inside. */
export function noteOf(
  lesson: Lesson,
  sets: Practice[],
  { fresh, due }: Counts,
  paused?: Paused
): Label {
  const { id, tasks } = lesson;
  if (waits(lesson, paused)) return bi('Пока на паузе', 'Paused for now');
  if (id === 'mistakes' && !tasks.length && isAwake(sets))
    return bi('Ни одной ошибки', 'Not a single one');
  if (id !== WORDS || !tasks.length) return inside[id];
  if (due) return bi('Пора вспомнить', 'Time to recall');
  if (fresh) return bi(counted(fresh, 'новое', 'новых', 'новых'), fresh + '\u00a0new');
  return bi('Все уже знакомы', 'You’ve met them all');
}
