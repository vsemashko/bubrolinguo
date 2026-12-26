import { pictures as course } from '../../../../assets/words/course.mjs';

/** The path needs only its own pictures. The album and recall share the full set once ready. */
export let pictures = course;

export async function loadWordPictures() {
  pictures = (await import('../../../../assets/words/index.mjs')).pictures;
}
