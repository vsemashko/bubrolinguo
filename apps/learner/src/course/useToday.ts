import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { dayOf } from '../concert/memory';

/** The time at which this day was first seen. It changes on a page that stays open over midnight. */
export function useToday() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const look = () => setNow((old) => (dayOf(old) === dayOf(Date.now()) ? old : Date.now()));
    const timer = setInterval(look, 60_000);
    const subscription = AppState.addEventListener('change', look);
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, []);
  return now;
}
