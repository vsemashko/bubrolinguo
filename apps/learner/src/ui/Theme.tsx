import React, {
  createContext,
  useContext,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import { load, save } from '../concert/store';
import { follow, hasThemes, showTheme, systemTheme } from './paint';
import { choice, other, type Theme } from './palette';

const key = 'bubrolinguo:theme';
const Context = createContext<{ theme: Theme; toggle?: () => void }>({ theme: 'light' });
export const useTheme = () => useContext(Context);

function saved(): Theme | undefined {
  try {
    const value = load(key);
    return value === 'light' || value === 'dark' ? value : undefined;
  } catch {
    return undefined;
  }
}

/** The theme of the system, until the learner switches to the other one. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useSyncExternalStore(follow, systemTheme);
  const [chosen, setChosen] = useState(saved);
  const theme = chosen ?? system;
  useLayoutEffect(() => showTheme(theme), [theme]);
  function toggle() {
    const next = choice(other(theme), system);
    setChosen(next);
    try {
      save(key, next ?? 'system');
    } catch {
      // The choice lasts for this visit when the storage is full or closed.
    }
  }
  return (
    <Context.Provider value={{ theme, toggle: hasThemes ? toggle : undefined }}>
      {children}
    </Context.Provider>
  );
}

/**
 * A phone that lies on its side, or a very low window. What stands one above the other elsewhere is
 * side by side there.
 */
export function useFlat() {
  const { width, height } = useWindowDimensions();
  return Platform.OS === 'web' && height < 600 && width > 1.4 * height;
}
/** A window as wide as a laptop's. */
export function useWide() {
  const flat = useFlat();
  return useWindowDimensions().width >= 900 && !flat;
}
/**
 * How much height there is: enough, less than that beside the bars of a phone browser, or only what
 * the keyboard of a phone or a tablet leaves.
 */
export function useRoom(): 'full' | 'low' | 'tight' {
  const { height } = useWindowDimensions();
  if (height < 540) return 'tight';
  return height < 720 ? 'low' : 'full';
}
