import { cpSync, copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { archive, hasArchive } from './archive.mjs';
import { exportMascots } from './export-mascots.mjs';
import { exportPocketPals } from './pocket-pals.mjs';
import { standalone } from './trio-player.mjs';

const app = resolve(import.meta.dirname, '..');
const out = join(app, 'dist/mascots');
const pals = join(app, '../../assets/mascots/pocket-pals');
const archived = join(archive, 'assets/mascots');
const require = createRequire(import.meta.url);
const icons =
  require.resolve('@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.ttf');

const briefs = join(app, '../../docs/design/mascots/character-briefs-v02.json');
const { characters } = JSON.parse(readFileSync(briefs, 'utf8'));
exportPocketPals(hasArchive ? exportMascots(out) : characters, out);
if (hasArchive) {
  copyFileSync(join(archived, 'pocket-pals/pocket-pals.mp4'), join(out, 'pocket-pals.mp4'));
  copyFileSync(join(archived, 'pocket-pals/studio/trio.mp4'), join(out, 'trio.mp4'));
  copyFileSync(join(archived, 'pocket-pals/studio/cast.mp4'), join(out, 'cast.mp4'));
}
writeFileSync(join(out, 'trio.html'), standalone('trio'));
writeFileSync(join(out, 'cast.html'), standalone('all'));
cpSync(join(app, 'mascots'), out, { recursive: true });
writeFileSync(join(out, 'archive.mjs'), `export const hasArchive = ${hasArchive};\n`);
// Both web apps use the same actor modules. Preserve the gallery's relative URL.
cpSync(join(pals, 'studio/vector'), join(out, 'studio'), {
  recursive: true,
  filter: (source) => !source.endsWith('.d.mts'),
});
copyFileSync(icons, join(out, 'icons.ttf'));

// Keep the three original vector performances local to this gallery.
if (hasArchive) {
  const vectors = join(out, 'vector');
  mkdirSync(vectors, { recursive: true });
  const rig = join(archived, 'characters/teodor-mostowski/rive-v14');
  const clips = JSON.parse(readFileSync(join(rig, 'clips.json'), 'utf8'));
  for (const clip of clips) {
    copyFileSync(join(rig, 'static', clip.event + '.png'), join(vectors, clip.event + '.png'));
  }
  copyFileSync(join(rig, 'teodor-v14.riv'), join(vectors, 'teodor.riv'));
  cpSync(join(archived, 'characters/teodor-mostowski/rive-v05/vendor'), vectors, {
    recursive: true,
  });
  writeFileSync(
    join(vectors, 'clips.json'),
    JSON.stringify(
      clips.map(({ event, durationMs }) => ({
        event,
        durationMs,
        variant: 'Vector',
        still: 'vector/' + event + '.png',
      }))
    )
  );
}
