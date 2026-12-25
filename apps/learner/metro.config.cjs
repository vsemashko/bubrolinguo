const { join } = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
// The drawings are outside the npm workspaces.
for (const folder of [
  'assets/mascots/pocket-pals',
  'assets/mascots/places',
  'assets/scenery',
  'assets/words',
  'content/dictionary/media/illustrations',
])
  config.watchFolders.push(join(__dirname, '../..', folder));
module.exports = config;
