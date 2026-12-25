/** To another task, into a lesson and out of it, and a page: up, on to others, and down again. */
export type Way = 'next' | 'open' | 'close' | 'up' | 'forward' | 'back' | 'down';
/** Change the screen. Browsers move from the old one to the new one. */
export const go = (_way: Way, change: () => void) => change();
