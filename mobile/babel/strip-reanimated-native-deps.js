// Reanimated 4 warns on native when a hook is given a dependency array.
// Those arrays are ignored on device. @gorhom/bottom-sheet still passes them.
const HOOKS = new Set([
	'useAnimatedStyle',
	'useAnimatedProps',
	'useDerivedValue',
	'useAnimatedReaction',
	'useAnimatedScrollHandler'
])

module.exports = function stripReanimatedNativeDeps() {
	return {
		name: 'strip-reanimated-native-deps',
		visitor: {
			CallExpression(path) {
				const callee = path.node.callee
				if (callee.type !== 'Identifier' || !HOOKS.has(callee.name)) return
				const args = path.node.arguments
				const last = args[args.length - 1]
				if (!last || last.type !== 'ArrayExpression' || args.length < 2) return
				args.pop()
			}
		}
	}
}
