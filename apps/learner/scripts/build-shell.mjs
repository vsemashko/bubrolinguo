import { readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';

/** The app is built beside the folder that the server gives out, and takes its place when it is whole. */
const place = (name) => new URL('../' + name + '/', import.meta.url).pathname;
const root = place('dist-next');
async function files(dir) {
  return (
    await Promise.all(
      (await readdir(dir, { withFileTypes: true })).map((d) =>
        d.isDirectory() ? files(join(dir, d.name)) : [join(dir, d.name)]
      )
    )
  ).flat();
}
// A retuned voice gets new filenames. Only precache takes in the current pack.
const allFiles = await files(root);
const index = join(root, 'concert-audio/index.json');
const voiceFiles = allFiles.includes(index)
  ? new Set(Object.values(JSON.parse(await readFile(index, 'utf8'))))
  : null;
const paths = allFiles.filter((path) => {
  if (path.endsWith('.map') || path.endsWith('/sw.js')) return false;
  const url = '/' + relative(root, path);
  return !voiceFiles || !url.startsWith('/concert-audio/') || path === index || voiceFiles.has(url);
});
const manifest = await Promise.all(
  paths.map(async (path) => ({
    url: '/' + relative(root, path),
    sha256: createHash('sha256')
      .update(await readFile(path))
      .digest('hex'),
  }))
);
const version = createHash('sha256').update(JSON.stringify(manifest)).digest('hex').slice(0, 16);
const worker = await readFile(new URL('./shell-worker.js', import.meta.url), 'utf8');
const script = [
  `const SHELL = 'bubrolinguo-app-${version}';`,
  `const FILES = ${JSON.stringify(manifest)};`,
  worker,
].join('\n');
await writeFile(join(root, 'sw.js'), script);
const sizes = await Promise.all(paths.map(async (path) => (await readFile(path)).length));
await rm(place('dist-old'), { recursive: true, force: true });
await rename(place('dist'), place('dist-old')).catch(() => undefined);
await rename(root, place('dist'));
await rm(place('dist-old'), { recursive: true, force: true });
console.log(
  JSON.stringify({
    shellVersion: version,
    files: manifest.length,
    bytes: sizes.reduce((a, b) => a + b, 0),
  })
);
