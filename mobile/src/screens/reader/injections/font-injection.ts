import {
	FiraSans_300Light,
	FiraSans_400Regular,
	FiraSans_700Bold
} from '@expo-google-fonts/fira-sans'
import {
	OpenSans_300Light,
	OpenSans_400Regular,
	OpenSans_700Bold
} from '@expo-google-fonts/open-sans'
import {
	Poppins_300Light,
	Poppins_400Regular,
	Poppins_700Bold
} from '@expo-google-fonts/poppins'
import {
	PTSerif_400Regular,
	PTSerif_700Bold
} from '@expo-google-fonts/pt-serif'
import {
	Roboto_300Light,
	Roboto_400Regular,
	Roboto_700Bold
} from '@expo-google-fonts/roboto'
import { Asset } from 'expo-asset'
import { loadAsync as loadFontsAsync } from 'expo-font'
import { EncodingType, readAsStringAsync } from 'expo-file-system/legacy'

type FontWeight = 'Light' | 'Regular' | 'Bold'

const readerFontModules: Record<string, Record<FontWeight, number>> = {
	FiraSans: {
		Light: FiraSans_300Light,
		Regular: FiraSans_400Regular,
		Bold: FiraSans_700Bold
	},
	OpenSans: {
		Light: OpenSans_300Light,
		Regular: OpenSans_400Regular,
		Bold: OpenSans_700Bold
	},
	Poppins: {
		Light: Poppins_300Light,
		Regular: Poppins_400Regular,
		Bold: Poppins_700Bold
	},
	PTSerif: {
		// PT Serif has no Light cut — Regular is the closest fallback.
		Light: PTSerif_400Regular,
		Regular: PTSerif_400Regular,
		Bold: PTSerif_700Bold
	},
	Roboto: {
		Light: Roboto_300Light,
		Regular: Roboto_400Regular,
		Bold: Roboto_700Bold
	}
}

const fontWeightValue: Record<FontWeight, number> = {
	Light: 300,
	Regular: 400,
	Bold: 700
}

let fontFacesCssPromise: Promise<string> | null = null
let cachedFontFacesCss: string | null = null

export const getCachedReaderFontFacesCss = () => cachedFontFacesCss

const fontFace = (family: string, src: string, weight: number) => `
@font-face {
	font-family: '${family}';
	src: url('${src}') format('truetype');
	font-weight: ${weight};
	font-style: normal;
	font-display: swap;
}
`

const fontDataUri = async (moduleId: number) => {
	const asset = Asset.fromModule(moduleId)
	await asset.downloadAsync()
	const uri = asset.localUri ?? asset.uri
	if (!uri) return null
	if (uri.startsWith('data:')) return uri
	const base64 = await readAsStringAsync(uri, {
		encoding: EncodingType.Base64
	})
	return `data:font/ttf;base64,${base64}`
}

export const loadReaderFontFacesCss = async () => {
	if (!fontFacesCssPromise) {
		fontFacesCssPromise = (async () => {
			const nativeFontMap: Record<string, number> = {}
			const faces: string[] = []

			for (const [family, weights] of Object.entries(readerFontModules)) {
				for (const weight of Object.keys(weights) as FontWeight[]) {
					const moduleId = weights[weight]
					const src = await fontDataUri(moduleId)
					if (!src) continue

					const faceName = `${family}-${weight}`
					nativeFontMap[faceName] = moduleId
					if (weight === 'Regular') nativeFontMap[family] = moduleId

					faces.push(fontFace(family, src, fontWeightValue[weight]))
				}
			}

			await loadFontsAsync(nativeFontMap)
			const css = faces.join('\n')
			cachedFontFacesCss = css
			return css
		})().catch(error => {
			fontFacesCssPromise = null
			throw error
		})
	}

	return fontFacesCssPromise
}

export const warmReaderFonts = () => {
	if (cachedFontFacesCss !== null || fontFacesCssPromise !== null) return
	void loadReaderFontFacesCss().catch(() => {
		// Pre-warming must stay silent; ReaderViewer reports errors if opening fails.
	})
}
