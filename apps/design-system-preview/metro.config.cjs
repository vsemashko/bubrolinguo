const { join } = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.watchFolders.push(join(__dirname, '../../assets/mascots/pocket-pals/studio/learner'));
module.exports = config;
