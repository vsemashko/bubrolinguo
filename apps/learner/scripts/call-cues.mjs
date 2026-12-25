import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// The sounds of a video call: node scripts/call-cues.mjs writes them to public/concert-cues.
const RATE = 24_000;

/** Overtones of a wooden bar: how high, how loud, how much sooner they fade. */
const wood = [
  [1, 1, 1],
  [2, 0.12, 1.6],
  [4, 0.22, 3.2],
];

/** One soft mallet note. `glide` bends it up or down while it fades. */
const note = (hz, at, { gain = 1, fade = 0.16, glide = 0 } = {}) => ({ hz, at, gain, fade, glide });

function sound(t, { hz, at, gain, fade, glide }) {
  const x = t - at;
  if (x < 0) return 0;
  const attack = Math.min(1, x / 0.005);
  // The phase is the pitch added up over time, so a bent note has no clicks.
  const phase = 2 * Math.PI * hz * (x + glide * (x - fade * (1 - Math.exp(-x / fade))));
  return (
    gain *
    attack *
    wood.reduce(
      (sum, [times, loud, sooner]) =>
        sum + loud * Math.sin(times * phase) * Math.exp((-x * sooner) / fade),
      0
    )
  );
}

/** Mixes the notes into a mono 16 bit file and brings the loudest moment to `peak`. */
function wav(seconds, peak, notes) {
  const length = Math.round(seconds * RATE);
  const mixed = Array.from({ length }, (_, i) => {
    const end = Math.min(1, (length - i) / (0.02 * RATE));
    return end * notes.reduce((sum, n) => sum + sound(i / RATE, n), 0);
  });
  const loudest = mixed.reduce((max, v) => Math.max(max, Math.abs(v)), 0);
  const file = Buffer.alloc(44 + length * 2);
  file.write('RIFF', 0, 'latin1');
  file.writeUInt32LE(file.length - 8, 4);
  file.write('WAVEfmt ', 8, 'latin1');
  file.writeUInt32LE(16, 16);
  file.writeUInt16LE(1, 20);
  file.writeUInt16LE(1, 22);
  file.writeUInt32LE(RATE, 24);
  file.writeUInt32LE(RATE * 2, 28);
  file.writeUInt16LE(2, 32);
  file.writeUInt16LE(16, 34);
  file.write('data', 36, 'latin1');
  file.writeUInt32LE(length * 2, 40);
  mixed.forEach((v, i) => file.writeInt16LE(Math.round((v / loudest) * peak * 32767), 44 + i * 2));
  return file;
}

const [G4, C5, E5, G5, A5, C6, D6] = [392, 523.25, 659.25, 783.99, 880, 1046.5, 1174.66];

export const cues = {
  /** Two hops up, like somebody who cannot wait. The pause before the next ring is in the app. */
  ring: () =>
    wav(1.2, 0.28, [
      note(E5, 0),
      note(G5, 0.12),
      note(C6, 0.24, { fade: 0.2 }),
      note(E5, 0.5),
      note(A5, 0.62),
      note(D6, 0.74, { fade: 0.2 }),
      note(C5, 0, { gain: 0.5, fade: 0.26 }),
      note(G4, 0.5, { gain: 0.5, fade: 0.26 }),
    ]),
  /** A bubble that opens. */
  pickup: () =>
    wav(0.34, 0.22, [
      note(G4, 0, { fade: 0.07, glide: 0.5 }),
      note(C5, 0.09, { fade: 0.11, glide: 0.5 }),
    ]),
  /** The same two steps down. */
  hangup: () =>
    wav(0.5, 0.2, [
      note(C5, 0, { fade: 0.09, glide: -0.25 }),
      note(G4, 0.14, { fade: 0.13, glide: -0.3 }),
    ]),
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href)
  for (const [name, make] of Object.entries(cues))
    writeFileSync(new URL('../public/concert-cues/' + name + '.wav', import.meta.url), make());
