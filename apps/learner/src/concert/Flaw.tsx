import React, { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { c } from '../ui/paint';
import { localServer, log } from './log';
import type { Verdict } from './engine';
import type { Lang } from './schema';

/** Report a bad exercise. The note stays in a file on this computer. */
export function Flaw({
  task,
  answer,
  verdict,
  lang,
}: {
  task: string;
  answer: string;
  verdict: Verdict['verdict'];
  lang: Lang;
}) {
  const [state, setState] = useState<'new' | 'sent' | 'failed'>('new');
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  if (!localServer) return null;
  const labels = {
    new: tr('Ошибка в задании', 'Report a mistake'),
    sent: tr('Записано, спасибо!', 'Noted, thank you!'),
    failed: tr('Не записалось, ещё раз', 'Not saved, try again'),
  };
  const icon = { new: 'flag-outline', sent: 'flag', failed: 'alert-circle-outline' } as const;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={labels[state]}
      accessibilityLiveRegion="polite"
      disabled={state === 'sent'}
      onPress={() => {
        void log({ kind: 'task', task, answer: answer.slice(0, 500), verdict, lang }).then((ok) =>
          setState(ok ? 'sent' : 'failed')
        );
      }}
      style={ui.flag}
    >
      <Ionicons name={icon[state]} size={21} color={c.muted} />
    </Pressable>
  );
}

const ui = StyleSheet.create({
  flag: { width: 40, height: 42, alignItems: 'center', justifyContent: 'center' },
});
