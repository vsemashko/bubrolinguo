const { join } = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
// The registered cels and action timings are outside the npm workspaces.
config.watchFolders.push(join(__dirname, '../../assets/mascots/pocket-pals'));
module.exports = config;
