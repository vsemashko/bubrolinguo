import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { Concert } from './src/concert/Concert';
import { restore } from './src/concert/engine';
import { load } from './src/concert/store';
import { COURSE, CourseScreen } from './src/course/CourseScreen';
import { useReducedMotion } from './src/mascots/motion';
import { followKeyboard } from './src/ui/keyboard';
import { Rescue } from './src/ui/Rescue';
import { ThemeProvider } from './src/ui/Theme';

/** Signing in needs a store that a browser may refuse, and nobody needs to sign in for the course. */
const AccountApp = lazy(async () => ({ default: (await import('./AccountApp')).AccountApp }));

type Screen = 'course' | 'concert' | 'account';

function requested(): Screen {
  if (Platform.OS !== 'web') return 'course';
  const query = new URLSearchParams(window.location.search);
  if (query.has('account')) return 'account';
  return query.has('concert') ? 'concert' : 'course';
}

/** The language of the interface, when nothing but the saved progress can tell. */
function chosenLanguage() {
  try {
    return restore(load(COURSE + 'guest'), 'ru').lang;
  } catch {
    return 'ru';
  }
}

/** The course opens straight away. Progress stays with the learner's own server, so there is nothing to sign in to. */
export default function App() {
  const [screen, setScreen] = useState(requested);
  const reduced = useReducedMotion();
  useEffect(() => followKeyboard(), []);
  useEffect(() => {
    if (Platform.OS === 'web' && 'serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js').catch(() => {
        /* Development server has no exported offline shell. */
      });
    }
  }, []);
  const shown = useRef(screen);
  /** The address names the open screen, also after a step back in the history. */
  function name() {
    if (shown.current !== 'account')
      window.history.replaceState(window.history.state, '', '/?' + shown.current + '=1');
  }
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    window.addEventListener('popstate', name);
    return () => window.removeEventListener('popstate', name);
  }, []);
  function show(next: 'course' | 'concert') {
    setScreen(next);
    shown.current = next;
    if (Platform.OS === 'web') name();
  }
  if (screen === 'account')
    return (
      <Suspense fallback={null}>
        <AccountApp />
      </Suspense>
    );
  const shared = { owner: 'guest', language: 'ru', reduced } as const;
  return (
    <ThemeProvider>
      <Rescue lang={chosenLanguage}>
        {screen === 'concert' ? (
          <Concert {...shared} onExit={() => show('course')} />
        ) : (
          <CourseScreen {...shared} onConcert={() => show('concert')} />
        )}
      </Rescue>
    </ThemeProvider>
  );
}
