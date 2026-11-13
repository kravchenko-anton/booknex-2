import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'

const normalizeHex = (hex: string): string | null => {
	const cleaned = hex.trim().replace(/^#/, '')
	if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
		return cleaned
			.split('')
			.map(ch => ch + ch)
			.join('')
	}
	if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
		return cleaned
	}
	return null
}

const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
	const norm = normalizeHex(hex)
	if (!norm) return null
	return {
		r: parseInt(norm.slice(0, 2), 16),
		g: parseInt(norm.slice(2, 4), 16),
		b: parseInt(norm.slice(4, 6), 16)
	}
}

export const withHexAlpha = (hex: string, alpha: number): string => {
	const rgb = hexToRgb(hex)
	const safeAlpha = Math.min(1, Math.max(0, alpha))
	if (!rgb) return `rgba(128, 128, 128, ${safeAlpha})`
	return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${safeAlpha})`
}

const channelLuminance = (channel: number): number => {
	const c = channel / 255
	return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

export const getRelativeLuminance = (hex: string): number => {
	const rgb = hexToRgb(hex)
	if (!rgb) return 0.5
	return (
		0.2126 * channelLuminance(rgb.r) +
		0.7152 * channelLuminance(rgb.g) +
		0.0722 * channelLuminance(rgb.b)
	)
}

export const getContrastRatio = (hexA: string, hexB: string): number => {
	const l1 = getRelativeLuminance(hexA)
	const l2 = getRelativeLuminance(hexB)
	const lighter = Math.max(l1, l2)
	const darker = Math.min(l1, l2)
	return (lighter + 0.05) / (darker + 0.05)
}

export const pickContrastForeground = (bgHex: string): string => {
	const whiteRatio = getContrastRatio('#FFFFFF', bgHex)
	const darkRatio = getContrastRatio('#16161A', bgHex)
	return whiteRatio >= darkRatio ? '#FFFFFF' : '#16161A'
}

export interface ReaderThemeTokens {
	isDark: boolean
	pageBg: string
	surfaceBg: string
	surfaceElevated: string
	surfaceBorder: string
	textPrimary: string
	textMuted: string
	accentBg: string
	accentFg: string
	accentSoftBg: string
	chipBg: string
	trackBg: string
	activeDotColor: string
	tooltipBg: string
	tooltipFg: string
}

export const getReaderThemeTokens = (
	colorScheme: ThemePackType
): ReaderThemeTokens => {
	const palette = colorScheme.colorPalette
	const pageBg = palette.background.normal
	const surfaceBg = palette.background.darker
	const isDark = getRelativeLuminance(pageBg) < 0.35

	const primaryRatio = getContrastRatio(palette.primary, surfaceBg)
	const secondaryRatio = getContrastRatio(palette.secondary, surfaceBg)

	let accentBg = palette.primary
	if (primaryRatio < 2.15 && secondaryRatio > primaryRatio) {
		accentBg = palette.secondary
	}
	if (getContrastRatio(accentBg, surfaceBg) < 1.9) {
		accentBg = isDark ? '#60A5FA' : '#1D4ED8'
	}

	const accentFg = pickContrastForeground(accentBg)
	const activeDotColor = isDark ? '#34D399' : '#059669'

	return {
		isDark,
		pageBg,
		surfaceBg,
		surfaceElevated: isDark
			? withHexAlpha(surfaceBg, 0.96)
			: withHexAlpha(surfaceBg, 0.97),
		surfaceBorder: withHexAlpha(palette.text, isDark ? 0.14 : 0.1),
		textPrimary: palette.text,
		textMuted: withHexAlpha(palette.text, isDark ? 0.68 : 0.62),
		accentBg,
		accentFg,
		accentSoftBg: withHexAlpha(accentBg, isDark ? 0.2 : 0.14),
		chipBg: withHexAlpha(palette.text, isDark ? 0.1 : 0.07),
		trackBg: withHexAlpha(palette.text, isDark ? 0.18 : 0.13),
		activeDotColor,
		tooltipBg: palette.text,
		tooltipFg: getRelativeLuminance(palette.text) < 0.45 ? '#FFFFFF' : '#141418'
	}
}
