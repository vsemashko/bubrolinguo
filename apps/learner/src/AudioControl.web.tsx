import React, { useRef, useState } from 'react';
import { Text, Pressable } from 'react-native';
export function AudioControl({
  uri,
  label,
  onPlayed,
}: {
  uri: string;
  label: string;
  onPlayed: () => void;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [error, setError] = useState('');
  return (
    <>
      <audio
        ref={audio}
        src={uri}
        preload="auto"
        onEnded={onPlayed}
        onError={() =>
          setError(
            'Audio unavailable. Repair downloads and retry. / Звук недоступен. Повторите загрузку.'
          )
        }
        style={{ display: 'none' }}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => {
          const player = audio.current;
          if (!player) return;
          setError('');
          player.currentTime = 0;
          void player
            .play()
            .catch(() =>
              setError('Audio playback failed. Try again. / Не удалось воспроизвести звук.')
            );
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
