import {
	themePack,
	type ThemePackType
} from '@/screens/reader/components/reader-customization/theme-pack'
import { zustandStorage } from '@/utils/mmkv-wrapper'
import {
	addAnalyticsBreadcrumb,
	registerSuperProperties,
	syncPersonProperties,
	trackEvent
} from '@/utils/posthog'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export const fontSizeSettings = {
	min: 10,
	max: 30
}
export const ReaderFont = [
	{
		title: 'Fira Sans',
		fontFamily: 'FiraSans'
	},
	{
		title: 'Open Sans',
		fontFamily: 'OpenSans'
	},
	{
		title: 'Poppins',
		fontFamily: 'Poppins'
	},
	{
		title: 'PT Serif',
		fontFamily: 'PTSerif'
	},
	{
		title: 'Roboto',
		fontFamily: 'Roboto'
	}
]

export interface CustomizationStoreType {
	colorScheme: ThemePackType
	font: {
		title: string
		fontFamily: string
	}
	fontSize: number
	lineHeight: 1.3 | 1.5 | 1.8
	padding: 14 | 4 | 20
}
export interface CustomizationStoreActionsType {
	changeTheme: (payload: ThemePackType['slug']) => void
	changeLineHeight: (payload: 1.3 | 1.5 | 1.8) => void
	changePadding: (payload: 14 | 4 | 20) => void
	changeFontFamily: (payload: (typeof ReaderFont)[number]) => void
	changeFontSize: (payload: number) => void
}

export const initialState: CustomizationStoreType = {
	colorScheme: themePack[0] as ThemePackType,
	font: {
		title: ReaderFont[0]?.title as string,
		fontFamily: ReaderFont[0]?.fontFamily as string
	},
	fontSize: fontSizeSettings.min * 2,
	lineHeight: 1.3,
	padding: 14
}

const DARK_THEME_SLUGS = new Set([
	'dark',
	'tokyo-night',
	'kanagawa',
	'nord',
	'gruvbox',
	'draculas-castle'
])

export const useCustomizationStore = create<
	CustomizationStoreType & CustomizationStoreActionsType
>()(
	persist(
		(set, get) => ({
			...initialState,
			changeTheme: (payload: ThemePackType['slug']) => {
				const previous = get().colorScheme
				const nextTheme = themePack.find(theme => theme.slug === payload)
				if (!nextTheme) return
				set(state => ({
					...state,
					colorScheme: nextTheme
				}))
				registerSuperProperties({
					reader_theme: nextTheme.slug,
					reader_theme_title: nextTheme.title
				})
				syncPersonProperties({
					reader_theme: nextTheme.slug,
					reader_theme_title: nextTheme.title
				})
				if (previous.slug !== nextTheme.slug) {
					trackEvent('reader_theme_changed', {
						theme_slug: nextTheme.slug,
						theme_title: nextTheme.title,
						previous_theme_slug: previous.slug,
						previous_theme_title: previous.title,
						is_dark_theme: DARK_THEME_SLUGS.has(nextTheme.slug)
					})
					addAnalyticsBreadcrumb(`Changed reader theme to ${nextTheme.title}`, {
						theme_slug: nextTheme.slug
					})
				}
			},
			changeLineHeight: (payload: 1.3 | 1.5 | 1.8) => {
				const previous = get().lineHeight
				set(state => ({ ...state, lineHeight: payload }))
				registerSuperProperties({ reader_line_height: payload })
				syncPersonProperties({ reader_line_height: payload })
				if (previous !== payload) {
					trackEvent('reader_line_height_changed', {
						line_height: payload,
						previous_line_height: previous
					})
				}
			},
			changePadding: (payload: 14 | 4 | 20) => {
				const previous = get().padding
				set(state => ({ ...state, padding: payload }))
				registerSuperProperties({ reader_padding: payload })
				syncPersonProperties({ reader_padding: payload })
				if (previous !== payload) {
					trackEvent('reader_margin_changed', {
						padding: payload,
						previous_padding: previous
					})
				}
			},
			changeFontFamily: (payload: (typeof ReaderFont)[number]) => {
				const previous = get().font
				set(state => ({ ...state, font: payload }))
				registerSuperProperties({
					reader_font: payload.fontFamily,
					reader_font_title: payload.title
				})
				syncPersonProperties({
					reader_font: payload.fontFamily,
					reader_font_title: payload.title
				})
				if (previous.fontFamily !== payload.fontFamily) {
					trackEvent('reader_font_changed', {
						font_family: payload.fontFamily,
						font_title: payload.title,
						previous_font_family: previous.fontFamily,
						previous_font_title: previous.title
					})
					addAnalyticsBreadcrumb(`Changed reader font to ${payload.title}`, {
						font_family: payload.fontFamily
					})
				}
			},
			changeFontSize: (payload: number) => {
				if (payload < fontSizeSettings.min || payload > fontSizeSettings.max)
					return
				const previous = get().fontSize
				set(state => ({ ...state, fontSize: payload }))
				registerSuperProperties({ reader_font_size: payload })
				syncPersonProperties({ reader_font_size: payload })
				if (previous !== payload) {
					trackEvent('reader_font_size_changed', {
						font_size: payload,
						previous_font_size: previous,
						direction: payload > previous ? 'increase' : 'decrease'
					})
				}
			}
		}),
		{
			name: 'customization-store',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)
