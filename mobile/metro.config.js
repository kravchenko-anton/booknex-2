const { withNativeWind } = require('nativewind/metro')
const { getPostHogExpoConfig } = require('posthog-react-native/metro')

const config = getPostHogExpoConfig(__dirname)
config.transformer.babelTransformerPath = require.resolve(
	'react-native-svg-transformer/expo'
)
config.resolver.assetExts = config.resolver.assetExts.filter(ext => ext !== 'svg')
config.resolver.sourceExts.push('svg')

module.exports = withNativeWind(config, { input: './global.css' })
