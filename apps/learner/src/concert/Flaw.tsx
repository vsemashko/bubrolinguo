import React, { useState } from 'react';
import { Text } from 'react-native';
import { Tap, s } from './design';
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
  if (state === 'sent')
    return <Text style={s.small}>{tr('Записано, спасибо!', 'Noted, thank you!')}</Text>;
  return (
    <Tap
      icon="flag-outline"
      label={
        state === 'failed'
          ? tr('Не записалось, ещё раз', 'Not saved, try again')
          : tr('Ошибка в задании', 'Report a mistake')
      }
      onPress={() => {
        void log({ kind: 'task', task, answer: answer.slice(0, 500), verdict, lang }).then((ok) =>
          setState(ok ? 'sent' : 'failed')
        );
      }}
      style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }}
    />
  );
}
