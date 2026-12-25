import { Platform, StyleSheet, type ViewStyle } from 'react-native';

/** Movements are made by the browser. Elsewhere a thing simply is where it ends up. */
export const web = (style: object) => (Platform.OS === 'web' ? style : {}) as ViewStyle;
export const spring = 'cubic-bezier(0.34,1.5,0.6,1)';
export const gentle = 'cubic-bezier(0.16,1,0.3,1)';

export const motion = StyleSheet.create({
  /** What moves when the screen changes, and what stays above it. See `go`. */
  screen: web({ viewTransitionName: 'screen' }),
  head: web({ viewTransitionName: 'head' }),
  /** A key gives way at once and comes back softly. */
  key: web({
    transitionProperty: 'transform, box-shadow, background-color, border-color, color',
    transitionDuration: '90ms',
  }),
  /** The answer slides in from the lower edge, a little too far and back. */
  rise: web({
    animationKeyframes: { from: { transform: 'translateY(100%)' } },
    animationDuration: '260ms',
    animationTimingFunction: spring,
  }),
  pop: web({
    animationKeyframes: {
      '0%': { transform: 'scale(0)' },
      '55%': { transform: 'scale(1.2)' },
      '80%': { transform: 'scale(0.93)' },
    },
    animationDuration: '420ms',
    animationDelay: '60ms',
    animationFillMode: 'backwards',
  }),
  appear: web({
    animationKeyframes: { from: { opacity: 0, transform: 'translateY(16px)' } },
    animationDuration: '300ms',
    animationTimingFunction: gentle,
    animationFillMode: 'backwards',
  }),
  /** A wrong key shakes its head. */
  shake: web({
    animationKeyframes: {
      '20%': { transform: 'translateX(-7px)' },
      '45%': { transform: 'translateX(6px)' },
      '70%': { transform: 'translateX(-4px)' },
      '88%': { transform: 'translateX(2px)' },
    },
    animationDuration: '380ms',
  }),
  /** A right one jumps for joy. */
  hop: web({
    animationKeyframes: {
      '35%': { transform: 'translateY(-7px) scale(1.015)' },
      '70%': { transform: 'translateY(2px)' },
    },
    animationDuration: '360ms',
    animationTimingFunction: 'ease-out',
  }),
  /** Up from behind an edge, a look around, and down again. */
  peek: web({
    animationKeyframes: {
      '0%': { transform: 'translateY(100%)' },
      '16%': { transform: 'translateY(8%)' },
      '80%': { transform: 'translateY(8%)' },
      '100%': { transform: 'translateY(100%)' },
    },
    animationDuration: '2400ms',
    animationDelay: '250ms',
    animationFillMode: 'both',
    animationTimingFunction: gentle,
  }),
  /** One bar of a voice that is speaking. */
  wave: web({
    animationKeyframes: { from: { transform: 'scaleY(0.3)' }, to: { transform: 'scaleY(1)' } },
    animationDuration: '420ms',
    animationDirection: 'alternate',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  }),
  bob: web({
    animationKeyframes: { to: { transform: 'translateY(-7px)' } },
    animationDuration: '900ms',
    animationDirection: 'alternate',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  }),
  /** A ring that spreads and fades, again and again. */
  ring: web({
    animationKeyframes: {
      from: { opacity: 0.7, transform: 'scale(0.86)' },
      to: { opacity: 0, transform: 'scale(1.4)' },
    },
    animationDuration: '2200ms',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-out',
  }),
  /** Rings that go out from somebody who is calling. */
  spread: web({
    animationKeyframes: {
      '0%': { opacity: 0, transform: 'scale(1)' },
      '12%': { opacity: 0.36 },
      '100%': { opacity: 0, transform: 'scale(1.65)' },
    },
    animationDuration: '3000ms',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'linear',
  }),
  /** A key that wants to be pressed trembles with every ring. */
  trembles: web({
    animationKeyframes: {
      '0%, 26%': { transform: 'none' },
      '4%, 12%, 20%': { transform: 'rotate(-6deg) scale(1.04)' },
      '8%, 16%, 24%': { transform: 'rotate(6deg) scale(1.04)' },
    },
    animationDuration: '3000ms',
    animationIterationCount: 'infinite',
  }),
  /** Whoever has called steps out of the small round portrait. */
  stepOut: web({
    animationKeyframes: { from: { opacity: 0, transform: 'translateY(9vh) scale(0.58)' } },
    animationDuration: '400ms',
    animationTimingFunction: spring,
  }),
  /** A call that ends: a card, a point, nothing. */
  hangUp: web({
    animationKeyframes: {
      '30%': { borderRadius: 60 },
      '90%': { opacity: 1 },
      '100%': { borderRadius: 400, opacity: 0, transform: 'scale(0.01)' },
    },
    animationDuration: '400ms',
    animationTimingFunction: 'cubic-bezier(0.5,0,0.9,0.5)',
    animationFillMode: 'forwards',
  }),
  /** Burns down like a fuse. Who uses it says how long. */
  burn: web({
    transformOrigin: 'left',
    animationKeyframes: { to: { transform: 'scaleX(0)' } },
    animationTimingFunction: 'linear',
    animationFillMode: 'forwards',
  }),
  /** The ring around the next step. */
  breathe: web({
    animationKeyframes: { to: { transform: 'scale(1.05)' } },
    animationDuration: '1300ms',
    animationDirection: 'alternate',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  }),
  /** Somebody walks in from the side, and the one who is there makes room. */
  enter: web({
    animationKeyframes: { from: { flexGrow: 0, opacity: 0 } },
    animationDuration: '420ms',
    animationTimingFunction: gentle,
  }),
  /** Forward when it speaks, back when it listens, and round to whoever speaks now. */
  steps: web({
    transitionProperty: 'transform',
    transitionDuration: '340ms',
    transitionTimingFunction: gentle,
  }),
  /** The next place of a story opens like an eye. */
  unveils: web({
    animationKeyframes: {
      from: { clipPath: 'circle(0% at 50% 62%)' },
      to: { clipPath: 'circle(110% at 50% 62%)' },
    },
    animationDuration: '620ms',
    animationTimingFunction: 'cubic-bezier(0.5,0,0.3,1)',
  }),
  /** The progress bar grows together with the sound of a right answer. */
  grow: web({
    transitionProperty: 'width',
    transitionDuration: '420ms',
    transitionTimingFunction: gentle,
  }),
  /** The picture of a word: a small one in the album turns into the big one of its page. */
  picture: web({ viewTransitionName: 'picture' }),
  /** That page. It comes up over the album, which lies still. */
  page: web({ viewTransitionName: 'page' }),
  /** A light that goes out slowly. */
  dim: web({ transitionProperty: 'opacity', transitionDuration: '260ms' }),
  fadeIn: web({ animationKeyframes: { from: { opacity: 0 } }, animationDuration: '200ms' }),
  /** The pages of the album turn both ways. */
  fromRight: web({
    animationKeyframes: { from: { opacity: 0, transform: 'translateX(56px)' } },
    animationDuration: '300ms',
    animationTimingFunction: gentle,
  }),
  fromLeft: web({
    animationKeyframes: { from: { opacity: 0, transform: 'translateX(-56px)' } },
    animationDuration: '300ms',
    animationTimingFunction: gentle,
  }),
  /** A card is dealt into a hand. */
  dealt: web({
    animationKeyframes: { from: { opacity: 0, transform: 'translateY(60px) scale(0.6)' } },
    animationDuration: '380ms',
    animationTimingFunction: spring,
    animationFillMode: 'backwards',
  }),
  /** Somebody comes up from behind something. */
  popsUp: web({
    animationKeyframes: { from: { transform: 'translateY(100%)' } },
    animationDuration: '400ms',
    animationDelay: '260ms',
    animationTimingFunction: spring,
    animationFillMode: 'backwards',
  }),
});

/** On the road, after a lesson. What belongs to the next step waits for `--late`. */
export const steps = StyleSheet.create({
  /** The stone that was green flies off, and there is gold under it. */
  sheds: web({
    animationKeyframes: {
      from: { opacity: 1, transform: 'none' },
      to: { opacity: 0, transform: 'scale(1.5)' },
    },
    animationDuration: '320ms',
    animationDelay: '380ms',
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
  }),
  /** The next stone wakes up: a small one becomes the big one. */
  wakes: web({
    animationKeyframes: {
      from: { transform: 'scale(0.76)' },
      '60%': { transform: 'scale(1.08)' },
    },
    animationDuration: '340ms',
    animationDelay: 'var(--late, 0ms)',
    animationFillMode: 'backwards',
  }),
  /** Its ring opens around it. */
  opens: web({
    animationKeyframes: { from: { opacity: 0, transform: 'scale(0.6)' } },
    animationDuration: '340ms',
    animationDelay: 'calc(120ms + var(--late, 0ms))',
    animationTimingFunction: spring,
    animationFillMode: 'backwards',
  }),
  /** The next street sign hangs from a crane. */
  swings: web({
    transformOrigin: '50% 0',
    animationKeyframes: {
      from: { transform: 'rotate(-2.5deg)' },
      to: { transform: 'rotate(2.5deg)' },
    },
    animationDuration: '3400ms',
    animationDirection: 'alternate',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  }),
});
/** Everything in it that waits comes so much later. */
export const late = (ms: number) => web({ '--late': `${ms}ms` });

/** The n-th thing in a list comes a moment after the one before it. */
export const after = (n: number, step = 45) => web({ animationDelay: `${n * step}ms` });

/** What happens at the beginning and at the end of a lesson. Everything is over in half a second. */
export const theatre = StyleSheet.create({
  /** Both halves of the curtain start in the middle. Their place is beside the stage. */
  opens: web({
    animationKeyframes: { from: { transform: 'none' } },
    animationDuration: '400ms',
    animationDelay: '80ms',
    animationTimingFunction: 'cubic-bezier(0.5,0,0.3,1)',
    animationFillMode: 'backwards',
  }),
  /** The words of the host grow out of the tail of their bubble. */
  speaks: web({
    transformOrigin: '50% 100%',
    animationKeyframes: { from: { opacity: 0, transform: 'translateY(14px) scale(0.6)' } },
    animationDuration: '340ms',
    animationTimingFunction: spring,
    animationFillMode: 'backwards',
  }),
  /** A ticket comes out of the edge of the stage. */
  issued: web({
    animationKeyframes: {
      from: { opacity: 0, transform: 'translateY(-34px) scale(0.94, 0.8)' },
      '60%': { opacity: 1 },
    },
    animationDuration: '380ms',
    animationTimingFunction: spring,
    animationFillMode: 'backwards',
  }),
  /** A seal comes down hard and settles. */
  stamp: web({
    animationKeyframes: {
      '0%': { opacity: 0, transform: 'scale(2.4) rotate(-30deg)' },
      '55%': { opacity: 1, transform: 'scale(0.9)' },
      '78%': { transform: 'scale(1.05)' },
    },
    animationDuration: '380ms',
    animationTimingFunction: 'ease-in',
    animationFillMode: 'backwards',
  }),
  /** A card that lies face down turns over. This is its back, which ends as a thin line. */
  covers: web({
    animationKeyframes: {
      '0%': { opacity: 1, transform: 'none' },
      '50%': { opacity: 1, transform: 'perspective(700px) rotateY(90deg)' },
      '51%, 100%': { opacity: 0 },
    },
    animationDuration: '400ms',
    animationTimingFunction: 'ease-in',
    animationFillMode: 'backwards',
  }),
  /** And this is the picture, which begins as one. */
  turns: web({
    animationKeyframes: { '0%, 50%': { transform: 'perspective(700px) rotateY(-90deg)' } },
    animationDuration: '400ms',
    animationTimingFunction: 'ease-out',
    animationFillMode: 'backwards',
  }),
  /** Somebody in the hall leans to one side and to the other, to see better. */
  watches: web({
    transformOrigin: '50% 100%',
    animationKeyframes: {
      '0%, 30%': { transform: 'rotate(-3deg)' },
      '55%, 100%': { transform: 'translateY(-3px) rotate(3deg)' },
    },
    animationDuration: '2600ms',
    animationDirection: 'alternate',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  }),
  /** An old lamp has just been switched on. */
  flickers: web({
    animationKeyframes: {
      '0%, 14%': { opacity: 0 },
      '18%, 26%': { opacity: 1 },
      '30%, 48%': { opacity: 0.15 },
      '54%': { opacity: 1 },
      '60%': { opacity: 0.5 },
    },
    animationDuration: '400ms',
    animationDelay: '60ms',
    animationFillMode: 'backwards',
  }),
});
