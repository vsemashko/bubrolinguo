import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import type { ScrollView, View } from 'react-native';
import { pictures } from '../../../../assets/words/index.mjs';
import { hasKeys } from '../concert/keys';
import { cardId } from './album/collection';

// What is on top moves, and what is under it lies still, so two texts are never read through each
// other. A page comes up over the album, and at the same speed its picture flies from the card to
// the page, or back. A lesson comes up over the page in the same way. From one word to the next, the
// pages of a phone pass side by side. In a book a leaf goes up to the spine, and comes down on the
// other side with the new word on its back.
const [upMs, up] = ['380ms', 'cubic-bezier(0.16, 1, 0.3, 1)'];
const [downMs, down] = ['260ms', 'cubic-bezier(0.5, 0, 0.9, 0.6)'];
const style = document.createElement('style');
style.textContent = `
/* Everything of a page is under a lesson, except when only pages move. These values are not on the
   root, or the browser would look at the style of the whole album again. */
::view-transition { --lift: -5; }
:root:is([data-go='up'], [data-go='down'])::view-transition { --lift: 0; }
:root[data-go='forward']::view-transition { --lift: 0; --side: 1; }
:root[data-go='back']::view-transition { --lift: 0; --side: -1; }
/* On a phone the text slides over the picture. In a book the picture lies on the page. */
::view-transition-group(picture) { z-index: calc(1 + var(--lift)); }
::view-transition-group(page) { z-index: calc(2 + var(--lift)); }
@media (min-width: 900px) {
  ::view-transition-group(picture) { z-index: calc(3 + var(--lift)); }
}
::view-transition-group(page-head) { z-index: calc(4 + var(--lift)); }
:root[data-go='up'] {
  &::view-transition-group(picture) {
    animation-duration: ${upMs};
    animation-timing-function: ${up};
  }
  &::view-transition-new(page) { animation: ${upMs} ${up} both comes-up; }
  &::view-transition-new(page-head) { animation-delay: 160ms; }
}
:root[data-go='down'] {
  &::view-transition-group(picture) {
    animation-duration: ${downMs};
    animation-timing-function: ${down};
  }
  &::view-transition-old(page) { animation: ${downMs} ${down} both goes-down; }
}
:root:is([data-go='up'], [data-go='down']) {
  &::view-transition-old(screen),
  &::view-transition-new(screen) { animation: none; }
}
/* A lesson has no ground of its own. */
:root[data-go='open'] {
  &::view-transition-new(screen):only-child {
    background: var(--page);
    animation: ${upMs} ${up} both comes-up;
  }
  &::view-transition-old(page),
  &::view-transition-old(picture),
  &::view-transition-old(page-head) { animation: none; }
}
:root[data-go='close'] {
  &::view-transition-old(screen):only-child {
    background: var(--page);
    animation: ${downMs} ${down} both goes-down;
  }
  &::view-transition-new(page),
  &::view-transition-new(picture),
  &::view-transition-new(page-head) { animation: none; }
}
/* A page that turns takes its picture along. */
:root:is([data-go='forward'], [data-go='back']) {
  #word-page, #word-picture { view-transition-name: none !important; }
  #leaf { view-transition-name: leaf; }
  #leaf-left { view-transition-name: leaf-left; }
  #leaf-right { view-transition-name: leaf-right; }
}
::view-transition-old(leaf) { animation: ${upMs} ${up} both passes-out; }
::view-transition-new(leaf) { animation: ${upMs} ${up} both passes-in; }
::view-transition-old(leaf-left),
::view-transition-new(leaf-left) {
  --up: 90deg;
  transform-origin: 100% 50%;
  border-radius: 28px 0 0 0;
  animation: none;
}
::view-transition-old(leaf-right),
::view-transition-new(leaf-right) {
  --up: -90deg;
  transform-origin: 0 50%;
  border-radius: 0 28px 28px 0;
  animation: none;
}
:root[data-go='forward']::view-transition-old(leaf-right),
:root[data-go='back']::view-transition-old(leaf-left) {
  z-index: 1;
  animation: 180ms ease-in both goes-up;
}
:root[data-go='forward']::view-transition-new(leaf-left),
:root[data-go='back']::view-transition-new(leaf-right) {
  animation: 220ms 180ms ease-out both comes-down;
}
@keyframes comes-up { from { transform: translateY(100%); } }
@keyframes goes-down { to { transform: translateY(100%); } }
@keyframes passes-out { to { transform: translateX(calc(var(--side) * (-100% - 16px))); } }
@keyframes passes-in { from { transform: translateX(calc(var(--side) * (100% + 16px))); } }
@keyframes goes-up {
  to {
    transform: perspective(1800px) rotateY(var(--up));
    filter: brightness(0.86);
    box-shadow: 0 0 0 2px var(--outline);
  }
}
@keyframes comes-down {
  from {
    transform: perspective(1800px) rotateY(var(--up));
    filter: brightness(0.86);
    box-shadow: 0 0 0 2px var(--outline);
  }
}`;
document.head.append(style);

type Scroller = RefObject<ScrollView | null>;
const boxOf = (scroller: Scroller) =>
  scroller.current?.getScrollableNode() as HTMLElement | undefined;

const app = () => document.getElementById('root')!;
const covered = () => app().style.contentVisibility === 'hidden';
/** A page lies over the whole app, which is not drawn then. It keeps its place for the way back. */
export function useCover() {
  useLayoutEffect(() => {
    app().style.contentVisibility = 'hidden';
    return () => void (app().style.contentVisibility = '');
  }, []);
}

/** Nothing on the page has the keyboard, so Enter is free for its main key. */
export const isIdle = (page: RefObject<View | null>) =>
  [document.body, page.current as unknown].includes(document.activeElement);

/** Back on the album, the eyes and the keyboard are at the card of the page that was open last. */
export function returnTo(name: string) {
  const card = document.querySelector<HTMLElement>(`[data-testid="${cardId(name)}"]`);
  if (!card) return;
  const { top, bottom } = card.getBoundingClientRect();
  // The arrows may have led far away. The head of the app is above the cards, the keys are below.
  if (bottom < 100 || top > innerHeight - 200) card.scrollIntoView({ block: 'center' });
  card.focus({ preventScroll: true });
}

/** Whether a card is on the screen or close to it. A hundred drawings at once are too much. */
export function useNear(view: RefObject<View | null>, scroller: Scroller, first: boolean) {
  const [near, setNear] = useState(first);
  useEffect(() => {
    if (!view.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!covered()) setNear(entry.isIntersecting);
      },
      { root: boxOf(scroller), rootMargin: '600px' }
    );
    observer.observe(view.current as unknown as HTMLElement);
    return () => observer.disconnect();
  }, [view, scroller]);
  return near;
}

/**
 * One picture plays at a time: the one under the pointer. On a touch screen it is the one in the
 * middle, first on the left and then on the right.
 */
export function usePlaying(scroller: Scroller, content: unknown) {
  const [playing, play] = useState<string>();
  useEffect(() => {
    const box = boxOf(scroller);
    if (hasKeys || !box) return;
    function choose() {
      const { left, top, width, height } = box!.getBoundingClientRect();
      const y = top + height * 0.45;
      const card = (x: number) =>
        document
          .elementFromPoint(left + width * x, y)
          ?.closest<HTMLElement>(`[data-testid^="${cardId('')}"]`);
      const one = card(0.27);
      const seat = one?.getBoundingClientRect();
      const other = seat && y > seat.top + seat.height / 2 ? card(0.73) : undefined;
      play((other ?? one)?.dataset.testid?.slice(cardId('').length));
    }
    let timer = setTimeout(choose, 700);
    const rested = () => {
      clearTimeout(timer);
      timer = setTimeout(choose, 160);
    };
    box.addEventListener('scroll', rested, { passive: true });
    return () => {
      clearTimeout(timer);
      box.removeEventListener('scroll', rested);
    };
  }, [scroller, content]);
  return { playing, play };
}

/** How long a picture rests before it tells its story again. */
const REST = 2600;
/**
 * A story that has begun is told to its end, so no picture stops in the middle. Then there is a
 * pause: whoever reads the words beside it is not disturbed all the time.
 */
export function useStory(name: string, wanted: boolean) {
  const [now, setNow] = useState<'still' | 'plays' | 'rests'>('still');
  if (wanted && now === 'still') setNow('plays');
  if (!wanted && now === 'rests') setNow('still');
  useEffect(() => {
    if (now === 'still') return;
    const plays = now === 'plays';
    const timer = setTimeout(
      () => setNow(plays ? 'rests' : 'still'),
      plays ? pictures[name].ms : REST
    );
    return () => clearTimeout(timer);
  }, [name, now]);
  return now === 'plays';
}
