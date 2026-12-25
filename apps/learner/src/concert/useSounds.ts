import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import index from '../../public/word-audio/index.json';
import { load, save } from './store';
import { playClip } from './clip';
import { lessonSounds, pitch, type Cue } from './sounds';
import { wordKey } from './words';

const clips: Record<string, string> = index;
const key = 'bubrolinguo:concert:sounds';

export function useSounds() {
  const [enabled, setEnabled] = useState(() => {
    try {
      return load(key) !== 'off';
    } catch {
      return true;
    }
  });
  const [player] = useState(() =>
    lessonSounds((clip, ended) =>
      'cue' in clip
        ? playClip('/concert-cues/' + clip.cue + '.wav', undefined, ended, pitch(clip.step))
        : playClip(clips[clip.word], clip.word, ended)
    )
  );
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') player.clear();
    });
    return () => {
      subscription.remove();
      player.clear();
    };
  }, [player]);
  return {
    enabled,
    toggle() {
      if (enabled) player.clear();
      setEnabled(!enabled);
      try {
        save(key, enabled ? 'off' : 'on');
      } catch {
        // Keep the setting for this visit when device storage is unavailable.
      }
    },
    word(text: string) {
      if (enabled) player.word(wordKey(text));
    },
    cue(cue: Cue, run?: number) {
      if (enabled) player.cue(cue, run);
    },
    clear: player.clear,
    setBusy: player.setBusy,
  };
}
