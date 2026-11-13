/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors')
const plugin = require('tailwindcss/plugin')

// NativeWind turns `gap` into rowGap/columnGap. This React Native build
// only lays those out when the `gap` shorthand is set.
const nativeGap = plugin(({ matchUtilities, theme }) => {
	matchUtilities(
		{
			gap: value => ({ '-rn-gap': value }),
			'gap-x': value => ({ '-rn-column-gap': value }),
			'gap-y': value => ({ '-rn-row-gap': value })
		},
		{ values: theme('spacing') }
	)
})

module.exports = {
	content: ['./index.ts', './src/**/*.{js,jsx,ts,tsx}'],
	presets: [require('nativewind/preset')],
	corePlugins: {
		gap: false
	},
	theme: {
		colors: {
			muted: '#1f2123',
			bordered: '#2d2e30',
			background: '#111113',
			foreground: '#18191b',
			primary: '#306A9C',
			black: '#000000',
			gray: '#9F9F9F',
			white: '#F4F3F2',
			danger: '#DC3F41',
			success: '#4CAF50',
			warning: '#f48c06',
			transparent: colors.transparent
		}
	},
	plugins: [nativeGap]
}
