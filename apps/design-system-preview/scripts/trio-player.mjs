import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const studio = resolve(import.meta.dirname, '../../../assets/mascots/pocket-pals/studio/vector');
const source = (name) => readFileSync(join(studio, name + '.mjs'), 'utf8');

// Package the same renderers as the playground in a standalone player.
// Local file URLs cannot load a graph of ES modules in every browser.
function bundle(file = 'index') {
  // Follow the named imports so the player and gallery share a cast and its timing.
  return source(file)
    .replace(
      /^import\s*\{([^}]+)\}\s*from ['"]\.\/(\w+)\.mjs['"];/gm,
      (_, keys, name) => `const {${keys}}=(()=>{\n${bundle(name)}\nreturn {${keys}}})();`
    )
    .replace(/^export /gm, '');
}

export function standalone(group = 'all') {
  if (!['all', 'four', 'trio'].includes(group)) throw Error('Expected all, four or trio');
  const template = readFileSync(join(import.meta.dirname, 'trio-player.html'), 'utf8');
  return template
    .replace('data-group="all"', `data-group="${group}"`)
    .replace('/* studio */', () => bundle());
}

if (import.meta.main) {
  const path = process.argv[2];
  if (!path) throw Error('Provide a destination for the offline player');
  writeFileSync(path, standalone(process.argv[3]));
}
