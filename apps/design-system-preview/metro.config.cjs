const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
const runtime = process.env.BUBRO_RUNTIME_ROOT;
config.watchFolders = [path.resolve(__dirname, '../../packages/design-system')];
if (runtime) {
  config.watchFolders.push(runtime);
  config.resolver.nodeModulesPaths = [path.join(runtime, 'apps/learner/node_modules'), path.join(runtime, 'node_modules')];
  config.resolver.extraNodeModules = Object.fromEntries(['react','react-dom','react-native','expo','expo-font','@expo/vector-icons'].map(name => [name, path.join(runtime, 'apps/learner/node_modules', name)]));
}
module.exports = config;
