import React, { useEffect, useState } from 'react';
import { Text, Pressable } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
export function AudioControl({
  uri,
  label,
  onPlayed,
}: {
  uri: string;
  label: string;
  onPlayed: () => void;
}) {
  const player = useAudioPlayer({ uri });
  const status = useAudioPlayerStatus(player);
  const [error, setError] = useState('');
  useEffect(() => {
    if (status.didJustFinish) onPlayed();
  }, [status.didJustFinish, onPlayed]);
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => {
          void (async () => {
            try {
              await player.seekTo(0);
              player.play();
            } catch {
              setError('Audio unavailable / Звук недоступен');
            }
          })();
        }}
        style={{
          padding: 18,
          borderWidth: 2,
          borderColor: '#32695d',
          borderRadius: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#18493e', fontSize: 18, fontWeight: '700' }}>▶ {label}</Text>
      </Pressable>
      {error ? <Text accessibilityRole="alert">{error}</Text> : null}
    </>
  );
}
