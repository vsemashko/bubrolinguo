export type PathStatus = 'completed' | 'current' | 'locked' | 'planned';
export type PathLesson = {
  id: string;
  title: string;
  subtitle?: string;
  status: PathStatus;
  kind: 'practice' | 'conversation' | 'listening' | 'story' | 'words';
};
export type PathChapter = {
  id: string;
  title: string;
  eyebrow: string;
  planned?: boolean;
  lessons: readonly PathLesson[];
};
export type PathRow =
  | { type: 'chapter'; id: string; chapter: PathChapter }
  | {
      type: 'lesson';
      id: string;
      lesson: PathLesson;
      index: number;
      last: boolean;
      chapterPlanned: boolean;
    };
export function pathRows(chapters: readonly PathChapter[]): PathRow[] {
  return chapters.flatMap((chapter) => [
    { type: 'chapter' as const, id: chapter.id, chapter },
    ...chapter.lessons.map((lesson, index) => ({
      type: 'lesson' as const,
      id: lesson.id,
      lesson,
      index,
      last: index === chapter.lessons.length - 1,
      chapterPlanned: !!chapter.planned,
    })),
  ]);
}
export function canOpenLesson(lesson: PathLesson, chapterPlanned = false): boolean {
  return !chapterPlanned && (lesson.status === 'completed' || lesson.status === 'current');
}
