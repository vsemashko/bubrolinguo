import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import index from '../../public/word-audio/index.json';
import { load, save } from './store';
import { playClip } from './clip';
import { speaker } from './cues';
import { lessonSounds, pitch, type Cue } from './sounds';
import { wordKey } from './words';

const clips: Record<string, string> = index;
const key = 'bubrolinguo:concert:sounds';

export function useSounds(quiet = false) {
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
        ? speaker.play(clip.cue, pitch(clip.step), ended)
        : playClip(clips[clip.word], clip.word, ended)
    )
  );
  /** A lesson is open, so a cue may be needed at any moment. */
  const open = useRef(false);
  useEffect(() => {
    if (quiet) player.clear();
  }, [quiet, player]);
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        if (open.current) speaker.wake();
        return;
      }
      player.clear();
      speaker.rest();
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
      else speaker.wake();
      setEnabled(!enabled);
      try {
        save(key, enabled ? 'off' : 'on');
      } catch {
        // Keep the setting for this visit when device storage is unavailable.
      }
    },
    word(text: string) {
      if (enabled && !quiet) player.word(wordKey(text));
    },
    cue(cue: Cue, run?: number) {
      if (enabled && !quiet) player.cue(cue, run);
    },
    clear: player.clear,
    /** A lesson begins, or it is over. */
    begin() {
      player.clear();
      open.current = enabled;
      if (enabled) speaker.wake();
    },
    end() {
      player.clear();
      open.current = false;
      speaker.rest();
    },
    setBusy: player.setBusy,
  };
}
