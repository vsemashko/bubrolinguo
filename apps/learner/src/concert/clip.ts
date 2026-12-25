import { createAudioPlayer } from 'expo-audio';

export function playClip(
  path: string | undefined,
  _word: string | undefined,
  ended: () => void,
  _rate?: number
) {
  const base = process.env.EXPO_PUBLIC_MEDIA_BASE_URL;
  let player: ReturnType<typeof createAudioPlayer> | undefined;
  let subscription: ReturnType<NonNullable<typeof player>['addListener']> | undefined;
  let stopped = false;
  const timer = setTimeout(finish, 6000);
  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(timer);
    subscription?.remove();
    player?.release();
  }
  function finish() {
    if (stopped) return;
    stop();
    ended();
  }
  try {
    if (!path || !base) {
      finish();
      return stop;
    }
    player = createAudioPlayer({ uri: new URL(path, base).href });
    subscription = player.addListener('playbackStatusUpdate', (status) => {
      if (status.didJustFinish || status.playbackState === 'failed') finish();
    });
    player.play();
  } catch {
    finish();
  }
  return stop;
}
