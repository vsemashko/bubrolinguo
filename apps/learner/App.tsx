import React, { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { AccountApp } from './AccountApp';
import { Concert } from './src/concert/Concert';
import { CourseScreen } from './src/course/CourseScreen';
import { useReducedMotion } from './src/mascots/motion';

type Screen = 'course' | 'concert' | 'account';

function requested(): Screen {
  if (Platform.OS !== 'web') return 'course';
  const query = new URLSearchParams(window.location.search);
  if (query.has('account')) return 'account';
  return query.has('concert') ? 'concert' : 'course';
}

/** The course opens straight away. Progress stays on the device, so there is nothing to sign in to. */
export default function App() {
  const [screen, setScreen] = useState(requested);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (Platform.OS === 'web' && 'serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js').catch(() => {
        /* Development server has no exported offline shell. */
      });
    }
  }, []);
  function show(next: 'course' | 'concert') {
    setScreen(next);
    if (Platform.OS === 'web') window.history.replaceState(null, '', '/?' + next + '=1');
  }
  if (screen === 'account') return <AccountApp />;
  const shared = { owner: 'guest', language: 'ru', reduced } as const;
  return screen === 'concert' ? (
    <Concert {...shared} onExit={() => show('course')} />
  ) : (
    <CourseScreen {...shared} onConcert={() => show('concert')} />
  );
}
